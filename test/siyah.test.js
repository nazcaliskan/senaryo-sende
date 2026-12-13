// Siyah ekran düzeltmesi (Aralık 2026): sahne hedefi cihazın desteklediği biçimle seçilir, hat sınaması başarısızsa
// güvenli basamaklara inilir, her yüklemeden sonra yeniden çizim bayrağı kalkar, siyah ekran algılanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hedefAyari, BASAMAKLAR, sonrakiBasamak, siyahMi, sinamaGecti, CizimBayragi, onbellekliYukleyici, zamanAsimi, floatCizilir } from '../src/scene/guvenlik.js';

const bekle = ms => new Promise(r => setTimeout(r, ms));

test('kayan noktalı hedefe çizemeyen cihazda sahne hedefi 8 bit olur', () => {
  assert.equal(hedefAyari({ floatRT: false, ornekDestek: [4], istenen: 4 }).tur, 'byte');
  assert.equal(hedefAyari({ floatRT: true, ornekDestek: [4], istenen: 4 }).tur, 'half');
  assert.equal(floatCizilir({ extensions: { has: () => false } }), false);
  assert.equal(floatCizilir({ extensions: { has: n => n === 'EXT_color_buffer_half_float' } }), true);
});

test('MSAA örnek sayısı cihazın RGBA16F için desteklediklerinden seçilir', () => {
  assert.equal(hedefAyari({ ornekDestek: [8, 4, 2], istenen: 4 }).ornek, 4);
  assert.equal(hedefAyari({ ornekDestek: [8, 4], istenen: 2 }).ornek, 4);      // 2 yoksa sürücünün de seçeceği en yakın
  assert.equal(hedefAyari({ ornekDestek: [], istenen: 4 }).ornek, 0);           // biçim çoklu örneklenemiyor
  assert.equal(hedefAyari({ ornekDestek: null, istenen: 2 }).ornek, 2);         // bilinmiyor: denenir, sınama yakalar
});

test('güvenlik basamakları: MSAA kapat -> 8 bit -> post-processing yok; son basamakta kalınır', () => {
  assert.deepEqual(BASAMAKLAR, ['normal', 'ornekYok', 'sekizBit', 'dogrudan']);
  let b = 0; const yol = [];
  while (true) { const a = hedefAyari({ floatRT: true, ornekDestek: [4], istenen: 4, basamak: b }); yol.push([a.tur, a.ornek, a.dogrudan]); if (b === sonrakiBasamak(b)) break; b = sonrakiBasamak(b); }
  assert.deepEqual(yol, [['half', 4, false], ['half', 0, false], ['byte', 0, false], ['byte', 0, true]]);
});

test('siyah ekran algısı: bozuk hattın çıktısı siyah, en karanlık gerçek sahne değil', () => {
  const px = (...renkler) => Uint8Array.from(renkler.flat());
  assert.equal(siyahMi(px([3, 3, 3, 255], [2, 4, 3, 255], [0, 0, 0, 255])), true);   // son geçiş siyahı hafif kaldırır
  assert.equal(siyahMi(px([3, 3, 3, 255], [9, 12, 20, 255])), false);                // bir piksel bile aydınlıksa sahne var
  assert.equal(siyahMi(new Uint8Array(0)), false);
  assert.equal(sinamaGecti(px([150, 150, 150, 255], [140, 140, 140, 255])), true);
  assert.equal(sinamaGecti(px([3, 3, 3, 255], [3, 3, 3, 255])), false);
});

test('yükleme bittiğinde (başarısız olsa da) yeniden çizim bayrağı kalkar', async () => {
  const bayrak = new CizimBayragi(3);
  for (let i = 0; i < 5; i++) bayrak.cizildi();
  assert.equal(bayrak.gerekli, false, 'sahne oturunca çizim durur');
  const uyarilar = [], bir = onbellekliYukleyici((k) => uyarilar.push(k));
  bir.dinle(() => bayrak.iste(2));
  const doku = bir('t:a', () => bekle(10).then(() => 'doku'));
  assert.equal(bayrak.gerekli, false);
  assert.equal(await doku, 'doku');
  assert.equal(bayrak.gerekli, true, 'doku gelince sahne yeniden çizilmeli (ilk kare mekân hazır olmadan çizilmiş olabilir)');
  bayrak.cizildi(); bayrak.cizildi(); assert.equal(bayrak.gerekli, false);
  assert.equal(await bir('t:yok', () => Promise.reject(new Error('404'))), null);
  assert.equal(bayrak.gerekli, true, 'başarısız yükleme de yeniden çizdirir (yedek renk görünsün)');
  assert.deepEqual(uyarilar, ['t:yok']);
  assert.equal(await bir('t:a', () => { throw new Error('ikinci kez yüklenmemeli'); }), 'doku');
  bayrak.surekli = true; for (let i = 0; i < 9; i++) bayrak.cizildi(); assert.equal(bayrak.gerekli, true, 'sürekli çizim modu');
});

test('compileAsync sözü hiç çözülmese de bekleme zaman aşımıyla biter', async () => {
  const t0 = Date.now();
  await zamanAsimi(new Promise(() => {}), 30);
  assert.ok(Date.now() - t0 < 1000);
  assert.equal(await zamanAsimi(Promise.reject(new Error('x')), 30), undefined);
});

test('kaynak: sahne her yükleme/ruh hâli değişiminde yeniden çizilir, tuval gizli kalmaz, hat doğrulanır', () => {
  const st = readFileSync(new URL('../src/scene/stage.js', import.meta.url), 'utf8');
  assert.match(st, /varlikDinle\(\(\) => yenidenCiz\(/, 'varlık yüklenince yeniden çiz');
  assert.match(st, /export function setMood[\s\S]*?yenidenCiz\(3\)/, 'ruh hâli değişince yeniden çiz');
  assert.match(st, /if \(!k\) \{ yedegeGec\(/, 'mekân kurulamazsa güvence katmanı (görüntü + 2D karakterler)');
  assert.match(st, /webglcontextlost[\s\S]*?yedegeGec\(/, 'bağlam kaybında güvence katmanı');
  assert.match(st, /resize\(\); hattiDogrula\(\)/, 'açılışta çizim hattı sınanır');
  assert.match(st, /zamanAsimi\(p, \d+\)/, 'compileAsync zaman aşımı');
  const pst = readFileSync(new URL('../src/scene/post.js', import.meta.url), 'utf8');
  assert.doesNotMatch(pst, /sahne\.rt\.samples = mod === 'dusuk' \? 2 : 4/, 'örnek sayısı cihaz desteğine bakılmadan verilmemeli');
  const sw = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
  assert.match(sw, /const SURUM = 'senaryo-v9'/);   // v9: fotogerçekçi görüntüler (foto/ ayrı, sınırlı önbellek; bildirimler ağdan)
  assert.match(sw, /k !== SURUM\)\.map\(k => caches\.delete\(k\)\)/, 'eski önbellekler silinir');
  assert.match(sw, /agdanOnce\(r, url\)/, 'HTML önce ağdan');
  const tr = readFileSync(new URL('../src/engine/transition.js', import.meta.url), 'utf8');
  assert.match(tr, /try \{ r = mid\(\); \}/, 'karartma, mid() hata verse de kalkar');
});

test('iOS algısı: iPhone, iPad ve masaüstü kimlikli iPad (dokunmatik Macintosh)', async () => {
  const { iosMu } = await import('../src/scene/guvenlik.js');
  assert.equal(iosMu('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15', 5), true);
  assert.equal(iosMu('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15', 5), true);
  assert.equal(iosMu('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15', 0), false);
  assert.equal(iosMu('Mozilla/5.0 (Linux; Android 14; Pixel 7) Chrome/131 Mobile', 5), false);
});

test('kaynak: güvence katmanı ve iOS hattı', () => {
  const st = readFileSync(new URL('../src/scene/stage.js', import.meta.url), 'utf8');
  assert.match(st, /if \(iosHat\) \{ post\.basamak\(BASAMAKLAR\.length - 1\); hdriKapat\(\); \}/, 'iOS: post-processing yok, 8 bit doğrudan çizim, HDRI yok');
  assert.match(st, /arkaGoster\(name\)/, 'her mekânda arka plan görüntüsü');
  assert.match(st, /siyahSayisi >= 2\) \{ yedegeGec/, 'kurtarmadan sonra da siyahsa güvence katmanı');
  const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(css, /background-image: var\(--arka, none\)/, 'görüntü tuvalin arkasında');
  assert.match(css, /html\.yedek #gl \{ visibility: hidden; \}/);
  const k2 = readFileSync(new URL('../src/karakter2d/ayar2d.js', import.meta.url), 'utf8');
  assert.match(k2, /getContext\('webgl2'\);/, 'WebGL1 cihazda 2D karakterler (three.js WebGL2 ister)');
});
