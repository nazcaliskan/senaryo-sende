// "Dizi gibi" akış, tarayıcıda (iPhone kadrajı, WebGL kapalı, fotogerçekçi biçim): mekâna girişte kuruluş planı
// (geniş plaka kayarak gezilir, alt yazıda zaman), ilk altyazı plan bitmeden gelir, dokunuş planı geçer; uzun satır
// parça parça akar; konuşan değişince kamera keser; araya girme çipleri belirir, seçilince "Sen" balonu ve sayaç,
// dokunulmazsa kendiliğinden kaybolur ve akış hiç durmaz. Playwright/chromium yoksa atlanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarayiciAc, sunucuAc, sayfaAc } from './yardim/tarayici.js';
import { bolumBaslat } from './yardim/oynat.js';

const durumOku = () => { const x = window.__senaryo, st = x.state(), f = x.fotoDurum();
  return { gezi: f.gezi && f.gezi.tur, baslik: f.baslik, kurulus: st.kurulus, lineI: st.lineI, pI: st.pI, parcaN: st.parcaN, node: st.node && Object.keys(x.S.ep.nodes).find(k => x.S.ep.nodes[k] === st.node),
    metin: document.getElementById('text').textContent, tepki: !!document.querySelector('#tepki.on'), secildi: !!document.querySelector('#tepki.secildi'), tepkiler: st.tepkiler, aci: f.cekim.aci, waiting: st.waitingChoice }; };
const durum = s => s.evaluate(durumOku);
// Kısa süren bir anı (1,5 sn'lik kuruluş planı, ilk altyazı parçası) sayfanın içinde her karede arar ve o anki durumu
// döndürür: yüklü makinede her CDP gidiş-dönüşü saniyeler sürebildiğinden dışarıdan yoklama anı kaçırabilir.
// Bulunamazsa son durum döner (iddia raporlar).
const anBekle = async (s, kosul, sure) => {
  const h = await s.waitForFunction(`(() => { const d = (${durumOku})(); return (${kosul})(d) ? d : false; })()`, null, { polling: 'raf', timeout: sure }).catch(() => null);
  return h ? h.jsonValue() : durum(s);
};

test('iPhone: kuruluş planı, altyazı parçaları, kesme ve araya girme çipleri; akış durmaz', async t => {
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const s = await sayfaAc(tarayici, 'telefon', { ayar: { muzik: 0, efekt: 0, seslendirme: false, hiz: 'hizli' } });
    await s.goto(sv.adres); await bolumBaslat(s, 'kurye', 1);
    // 2. bölüm soğuk açılışla (g2soguk) ve "Önceki bölümde" kartıyla başlar; kuruluş planı asıl ilk düğümde (b0) sınanır
    await s.waitForFunction(() => window.__senaryo.S.playing, null, { timeout: 30000 });
    // Oyunda b0'ın geniş plakası önceki düğümde önden yüklenir (sonraki.js); plaka 0,7 sn'de hazır değilse kuruluş planı
    // bilerek atlanır. Yüklü makinede çözme saniyeler sürebildiğinden doğrudan atlanan b0 için plaka önce hazırlanır.
    await s.evaluate(async () => { const m = await import('/src/scene/stage.js'); await m.kurulusHazirla('apartman', 'gece'); });
    await s.evaluate(() => window.__senaryo.goNode('b0'));
    // 1) kuruluş planı: geniş plaka gezilir, alt yazı "Saat dört yirmi", ilk altyazı biraz bekler
    let d = await anBekle(s, d => d.gezi === 'kurulus' && d.node === 'b0', 20000), t0;
    assert.ok(d.gezi === 'kurulus' && d.node === 'b0', 'kuruluş planı görünmedi: ' + JSON.stringify(d));
    assert.equal(d.baslik, 'Saat dört yirmi');
    assert.equal(d.metin, '', 'kuruluş planında altyazı henüz yok');
    // 2) ilk altyazı plan sürerken gelir (bindirme), ilk satır iki parça
    d = await anBekle(s, d => d.metin.length >= 20, 6000);
    assert.ok(d.metin.startsWith('Saat dört yirmi.') && d.parcaN === 2 && d.pI === 0, JSON.stringify(d));
    // parça kendiliğinden ilerler (dokunmadan)
    t0 = Date.now(); while (Date.now() - t0 < 8000) { d = await durum(s); if (d.pI === 1 || d.lineI > 0) break; await s.waitForTimeout(150); }
    assert.ok(d.pI === 1 || d.lineI > 0, 'ikinci parça kendiliğinden gelmedi');
    // 3) dokunmadan akış: çip görünür, kendiliğinden kaybolur; sonra bir çip seçilir
    let goruldu = 0, secilen = false, kayboldu = false, oncekiTepki = false, adim = new Set();
    t0 = Date.now();
    while (Date.now() - t0 < 120000 && !(secilen && kayboldu)) {
      d = await durum(s); adim.add(d.node + ':' + d.lineI);
      if (d.waiting) { await s.evaluate(() => { const b = document.querySelector('#choices button') || document.querySelector('#oyun.on .oy-gec, #oyun.on .oy-devam'); if (b) b.click(); }); await s.waitForTimeout(500); continue; }   // mini oyun: Geç
      if (d.tepki && !oncekiTepki) goruldu++;
      if (!d.tepki && oncekiTepki && !secilen) kayboldu = true;           // ilki dokunulmadan söndü
      if (d.tepki && kayboldu && !secilen && !d.secildi) {
        const once = d.tepkiler;
        await s.evaluate(() => document.querySelector('#tepki .tp').click()); await s.waitForTimeout(200);
        d = await durum(s); assert.ok(d.secildi && d.tepkiler === once + 1, 'seçim: ' + JSON.stringify(d));
        assert.ok(await s.evaluate(() => /^Sen /.test(document.querySelector('#tepki .tp-sen').textContent)));
        secilen = true;
      }
      oncekiTepki = d.tepki; await s.waitForTimeout(150);
    }
    assert.ok(goruldu >= 2 && kayboldu && secilen, `çipler: görüldü ${goruldu}, söndü ${kayboldu}, seçildi ${secilen}`);
    assert.ok(adim.size > 8, 'akış durmadan ilerledi: ' + adim.size);
    // 4) bir sonraki mekâna geçişte dokunuş kuruluş planını geçer
    await s.evaluate(() => { const x = window.__senaryo; x.goNode('b1'); });
    t0 = Date.now(); while (Date.now() - t0 < 8000) { d = await durum(s); if (d.kurulus) break; await s.waitForTimeout(80); }
    if (d.kurulus) { await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(150); d = await durum(s); assert.ok(!d.kurulus && d.metin.length > 0 || d.lineI === 0, 'dokunuş planı geçmedi: ' + JSON.stringify(d)); }
    assert.deepEqual(s.hatalar, []);
  } finally { await tarayici.close(); await sv.kapat(); }
});

test('masaüstü: konuşan değişince kamera keser (açı değişir), ara planda geniş plaka gezilir', async t => {
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const s = await sayfaAc(tarayici, 'masaustu', { ayar: { muzik: 0, efekt: 0, seslendirme: false, hiz: 'hizli', tepki: false } });
    await s.goto(sv.adres); await bolumBaslat(s, 'yali', 0);
    let kesme = 0, ara = 0, son = 0, d, t0 = Date.now(), tepki = false;
    while (Date.now() - t0 < 90000 && (kesme < 1 || ara < 1)) {
      d = await durum(s);
      if (d.aci > son + 0.02) kesme++; son = d.aci;
      if (d.gezi === 'ara') ara++;
      if (d.tepki) tepki = true;
      if (d.waiting) await s.evaluate(() => document.querySelector('#choices button').click());
      await s.waitForTimeout(120);
    }
    assert.ok(kesme >= 1, 'kesme yok'); assert.ok(ara >= 1, 'ara plan yok');
    assert.equal(tepki, false, 'Ayarlar > Araya girme kapalıyken çip çıkmaz');
    assert.deepEqual(s.hatalar, []);
  } finally { await tarayici.close(); await sv.kapat(); }
});

// Bölüm sonu → sonraki bölüm (dizi platformu gibi): cliffhanger ekranında "Sonraki bölüm" düğmesi hemen görünür; otomatik
// akışta düğmede geri sayım işler ve süre dolunca sonraki bölüm kendiliğinden başlar. Dokunarak oynayan (otomatik akış
// kapalı) oyuncuda sayaç yoktur; düğmeye tek dokunuş sonraki bölümü açar.
test('bölüm sonu: sonraki bölüm tek dokunuşla ya da geri sayımla başlar', async t => {
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    for (const oto of [true, false]) {
      const s = await sayfaAc(tarayici, 'telefon', { ayar: { muzik: 0, efekt: 0, seslendirme: false, oto } });
      await s.goto(sv.adres, { timeout: 120000 }); await bolumBaslat(s, 'kurye', 0);
      await s.waitForFunction(() => window.__senaryo.S.playing, null, { timeout: 30000 });
      await s.evaluate(() => window.__senaryo.goNode('a9'));
      for (let i = 0; i < 80 && !(await s.evaluate(() => document.getElementById('bolumSonu').classList.contains('on'))); i++) { await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(100); }
      await s.waitForFunction(() => getComputedStyle(document.getElementById('bsIleri')).display !== 'none', null, { timeout: 5000 });
      const r = await s.evaluate(() => { const b = document.getElementById('bsIleri').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, alt: b.bottom <= innerHeight, ad: document.getElementById('bsIleri').innerText }; });
      assert.ok(r.alt && /2\. Bölüm/.test(r.ad), 'düğme ekranda ve sıradaki bölümün adını gösteriyor: ' + JSON.stringify(r));
      if (oto) {
        await s.waitForFunction(() => document.getElementById('bsIleri').classList.contains('sayiyor'), null, { timeout: 8000 });
        await s.waitForFunction(() => window.__senaryo.S.ei === 1, null, { timeout: 25000 });   // geri sayım bitti
      } else {
        await s.waitForTimeout(3500);
        assert.equal(await s.evaluate(() => document.getElementById('bsIleri').classList.contains('sayiyor')), false, 'dokunma modunda sayaç yok');
        await s.touchscreen.tap(r.x, r.y);
        await s.waitForFunction(() => window.__senaryo.S.ei === 1, null, { timeout: 8000 });
      }
      assert.deepEqual(s.hatalar, []);
      await s.context().close();
    }
  } finally { await tarayici.close(); await sv.kapat(); }
});
