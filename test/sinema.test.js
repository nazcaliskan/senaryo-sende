// "Dizi gibi" akış: cümle yardımcıları (engine/cumle.js), altyazı parçaları (engine/altyazi.js), yönetmen (engine/yonetmen.js),
// araya girme (engine/tepki.js). Saf kurallar; tarayıcıdaki akış test/akis_tarayici.test.js'de.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cumleler, saltBetim } from '../src/engine/cumle.js';
import { altyaziParcalari, parcaZamanlari, okumaSuresi, PARCA_UZUN } from '../src/engine/altyazi.js';
import { cekimSec, zamanYazisi, karakterAdlari } from '../src/engine/yonetmen.js';
import { tepkiSec, tepkiTuru, tepkiEtkisi, yazarTepkisi, TEPKILER, TEPKI_ARALIK } from '../src/engine/tepki.js';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';

test('cümlelere bölme: tırnak, kısaltma, sıra sayısı bölünmez; birleşince metin aynı', () => {
  assert.deepEqual(cumleler('Kim demişti? Soruyu sormana gerek yok. Saadet “Sabah” diyor.'), ['Kim demişti?', 'Soruyu sormana gerek yok.', 'Saadet “Sabah” diyor.']);
  assert.deepEqual(cumleler('Dr. Ali 3. kata çıkıyor. Kapı açık.'), ['Dr. Ali 3. kata çıkıyor.', 'Kapı açık.']);
  assert.deepEqual(cumleler('“Gel buraya.” Sonra susuyor.'), ['“Gel buraya.”', 'Sonra susuyor.']);
  assert.deepEqual(cumleler(''), []);
  for (const w of WORLDS.slice(0, 4)) for (const n of Object.values(episodesOf(w)[0].nodes)) for (const l of n.lines || [])
    assert.equal(cumleler(l[1]).join(' ').replace(/\s+/g, ' '), l[1].trim().replace(/\s+/g, ' '));
});

test('salt betim: yalnızca mekân/ışık/koku anlatan cümle; ad, eylem, benzetme taşıyan değil', () => {
  assert.ok(saltBetim('Perdelerden loş bir ışık sızıyor, duvarlar nemli.'));
  assert.ok(!saltBetim('Kenan perdeyi çekiyor, ışık yüzüne vuruyor.', ['kenan']));
  assert.ok(!saltBetim('Martılar korkuluğa dizilmiş, toplantıya gelmiş memurlar gibi.'), 'benzetme (mizah) betim sayılmaz');
  assert.ok(!saltBetim('Kapı açılıyor.'));
});

test('metin yazıldığı gibi oynar: hikâye satırları değiştirilmez (kısaltma yok)', async () => {
  const src = await import('node:fs').then(f => f.readFileSync(new URL('../src/engine/dialog.js', import.meta.url), 'utf8'));
  assert.ok(!/akisSatirlari|satirKisalt/.test(src));
});

test('altyazı parçaları: metni sırayla ve eksiksiz kaplar, parça başına ~2 satır', () => {
  const t = 'Saat dört yirmi. Saadet Hanım kapıyı zinciri takılıyken açıyor. Sabahlığının üstüne bir hırka almış, elinde o çatlak ekranlı telefon. Pamuk kucağına atlıyor.';
  const P = altyaziParcalari(t);
  assert.ok(P.length >= 2);
  assert.equal(P.map(p => p.t).join(' '), t);
  for (let i = 1; i < P.length; i++) assert.ok(P[i].bas >= P[i - 1].son);
  assert.equal(P[P.length - 1].son, t.length);
  for (const p of P) assert.ok(p.t.length <= PARCA_UZUN * 1.4, p.t);
  assert.equal(altyaziParcalari('Kısa satır.').length, 1);
  const Z = parcaZamanlari(P, okumaSuresi(t));
  assert.ok(Z.every((z, i) => i === 0 || z > Z[i - 1]));
  assert.ok(Math.abs(Z[Z.length - 1] - okumaSuresi(t)) < 1.2);
  for (const w of WORLDS.slice(0, 3)) for (const n of Object.values(episodesOf(w)[0].nodes)) for (const l of n.lines || []) {
    const Q = altyaziParcalari(l[1]); assert.equal(Q.map(p => p.t).join(' ').replace(/\s+/g, ' '), l[1].trim().replace(/\s+/g, ' '));
  }
});

test('yönetmen: konuşan yakın planda, anılan karakter tepki çekimi, betim ara plan, konuşan değişince kesme', () => {
  const o = { sahnede: ['kenan', 'selim'], adlar: { kenan: 'kenan', selim: 'selim' } };
  assert.equal(cekimSec(['kenan', 'Merhaba.'], o).tur, 'yakin');
  assert.equal(cekimSec(['kenan', 'Merhaba.'], o).odak, 'kenan');
  assert.equal(cekimSec([N, 'Kenan kravatını gevşetiyor.'], o).tur, 'tepki');
  assert.equal(cekimSec([N, 'Kenan kravatını gevşetiyor.'], o).odak, 'kenan');
  assert.equal(cekimSec([N, 'Bir şey oluyor.'], { ...o, sahnede: [] }).tur, 'ara');
  assert.equal(cekimSec(['kenan', 'Merhaba.'], { ...o, sahnede: [] }).tur, 'genis', 'sahnede olmayan konuşan');
  // deterministik ve çeşitli: konuşan değişince kesmelerin çoğu sert
  let kes = 0, ara = 0;
  for (let i = 0; i < 60; i++) {
    if (cekimSec(['selim', 'Satır ' + i + ' burada.'], { ...o, onceki: { odak: 'kenan' } }).kesme) kes++;
    if (cekimSec([N, 'Duvarlarda loş bir ışık, tavanda gölge ' + i + '.'], o).tur === 'ara') ara++;
  }
  assert.ok(kes > 25 && kes < 60, 'kesme ' + kes); assert.ok(ara > 15 && ara < 60, 'ara ' + ara);
  assert.deepEqual(cekimSec(['selim', 'Aynı satır.'], { ...o, onceki: { odak: 'kenan' } }), cekimSec(['selim', 'Aynı satır.'], { ...o, onceki: { odak: 'kenan' } }));
  assert.notEqual(cekimSec([N, 'Duvarlarda loş bir ışık, tavanda gölge 2.'], { ...o, ilk: true }).tur, 'ara', 'düğümün ilk satırı ara plan olmaz');
  // hitapla anılan karakter ("annen") de tepki çekimi alır
  assert.deepEqual(karakterAdlari('anne', 'Annen'), ['annen']);
  assert.deepEqual(karakterAdlari('kenan', 'Kenan Bey'), ['kenan']);
  const a = cekimSec([N, 'Annen telefonu kapatıyor.'], { sahnede: ['anne'], adlar: { anne: karakterAdlari('anne', 'Annen') } });
  assert.equal(a.tur, 'tepki'); assert.equal(a.odak, 'anne');
});

test('kuruluş planının alt yazısı: zaman bildiren ilk anlatıcı cümlesi', () => {
  assert.equal(zamanYazisi([[N, 'Saat dört yirmi. Saadet Hanım kapıyı açıyor.']]), 'Saat dört yirmi');
  assert.equal(zamanYazisi([['kenan', 'Sabah oldu.'], [N, 'Sabah sekiz. Üç saat uyudun.']]), 'Sabah sekiz');
  assert.equal(zamanYazisi([[N, 'Kapı çalıyor.']]), '');
  assert.equal(zamanYazisi([[N, 'Sabah olduğunda herkes çoktan kalkmış, kahvaltı sofrası kurulmuş, çay demlenmiş.']]), '');
});

test('araya girme: tonlar, aralık, ilk/son satır, telefon ve anlatıcı satırında yok', () => {
  assert.equal(tepkiTuru('Hahaha, sen ciddi misin bu kılıkla?'), 'neseli');
  assert.equal(tepkiTuru('Bugün dersin var mı, yoksa yine mi kaçacaksın?'), 'soru');
  assert.equal(tepkiTuru('Kısa.'), null);
  const ok = { aralik: 99, dugumde: 0, i: 2, n: 6, sahnede: true };
  const s = tepkiSec(['kenan', 'Bugün dersin var mı, yoksa yine mi kaçacaksın?'], ok);
  assert.ok(s && s.secenekler.length === 3 && s.k === 'kenan');
  assert.deepEqual(s.secenekler.map(x => x.y), [1, 0, -1]);
  for (const x of s.secenekler) assert.ok(x.t.length <= 20, x.t);
  assert.equal(tepkiSec([N, 'Bugün dersin var mı, yoksa yine mi?'], ok), null);
  assert.equal(tepkiSec(['kenan', 'Bugün dersin var mı, yoksa yine mi?'], { ...ok, aralik: TEPKI_ARALIK - 1 }), null);
  assert.equal(tepkiSec(['kenan', 'Bugün dersin var mı, yoksa yine mi?'], { ...ok, i: 0 }), null);
  assert.equal(tepkiSec(['kenan', 'Bugün dersin var mı, yoksa yine mi?'], { ...ok, i: 5 }), null, 'karardan hemen önce yok');
  assert.equal(tepkiSec(['kenan', 'Bugün dersin var mı, yoksa yine mi?'], { ...ok, tel: true }), null);
  assert.equal(tepkiSec(['kenan', 'Bugün dersin var mı, yoksa yine mi?'], { ...ok, sahnede: false }), null);
  assert.equal(tepkiSec(['kenan', 'Bugün dersin var mı, yoksa yine mi?'], { ...ok, dugumde: 2 }), null);
  for (const L of Object.values(TEPKILER)) for (const set of L) assert.equal(set.length, 3);
});

test('araya girme: iki aynı yönlü tepki ilişkiyi bir puan oynatır, bölümde karakter başına bir kez, 0-5 arası', () => {
  const g = { kenan: 2, selim: 5 }, puan = {}, et = new Set();
  assert.equal(tepkiEtkisi('kenan', 1, puan, et, g), 0); assert.equal(g.kenan, 2);
  assert.equal(tepkiEtkisi('kenan', 1, puan, et, g), 1); assert.equal(g.kenan, 3);
  assert.equal(tepkiEtkisi('kenan', 1, puan, et, g), 0); assert.equal(tepkiEtkisi('kenan', 1, puan, et, g), 0); assert.equal(g.kenan, 3, 'bir kez');
  tepkiEtkisi('selim', 1, puan, et, g); assert.equal(tepkiEtkisi('selim', 1, puan, et, g), 0); assert.equal(g.selim, 5, 'üst sınır');
  assert.equal(tepkiEtkisi('yok', 1, puan, et, g), 0); assert.equal(tepkiEtkisi('kenan', 0, puan, et, g), 0);
  // yazarın düğüme koyduğu tepki
  const d = { tepki: [{ satir: 1, secenekler: [{ t: 'Ha!', y: 1, cevap: 'Gülme.' }, { t: 'Hı.' }] }] };
  assert.equal(yazarTepkisi(d, 0, 'kenan'), null);
  assert.equal(yazarTepkisi(d, 1, 'kenan').secenekler[0].cevap, 'Gülme.');
});

test('her bölümde araya girme fırsatı var ama seyrek (birkaç satırda bir)', () => {
  for (const w of WORLDS) {
    const e = episodesOf(w)[0]; let say = 0, satir = 0, aralik = 99;
    for (const n of Object.values(e.nodes)) {
      const L = (n.lines || []).filter(l => !l[2]); let dug = 0;
      L.forEach((l, i) => { satir++; aralik++; const s = tepkiSec(l, { aralik, dugumde: dug, i, n: L.length, sahnede: (n.on || []).some(x => x.split('?')[0] === l[0]), tel: !!n.tel, mood: n.mood }); if (s) { say++; dug++; aralik = 0; } });
    }
    assert.ok(say >= 3, w.id + ': ' + say); assert.ok(say <= satir / TEPKI_ARALIK + 1, w.id + ': ' + say + '/' + satir);
  }
});

test('seslendirme hızı: akıcı anlatımda <audio> yolunda 1,25x (perde korunur), Ayarlar > Akıcı anlatım kapalıyken 1x', async () => {
  const { sesHizi, SES_HIZI } = await import('../src/audio/anlatici.js');
  const { ayar } = await import('../src/engine/progress.js');
  const once = ayar.anlatim;
  try {
    ayar.anlatim = 'akici'; assert.equal(sesHizi(), SES_HIZI); assert.ok(SES_HIZI > 1 && SES_HIZI <= 1.3);
    ayar.anlatim = 'tam'; assert.equal(sesHizi(), 1);
  } finally { ayar.anlatim = once; }
});

test('yazarın düğüme koyduğu tepkiler geçerli: satır bir karakter satırı, 2-3 kısa seçenek, öncesinde koşullu satır yok', () => {
  let say = 0;
  for (const w of WORLDS) for (const e of episodesOf(w)) for (const [id, n] of Object.entries(e.nodes || {})) {
    if (!n.tepki) continue;
    assert.ok(Array.isArray(n.tepki), w.id + ' ' + id);
    for (const t of n.tepki) {
      say++;
      const yer = w.id + ' ' + e.no + '. bölüm ' + id + ' satır ' + t.satir;
      assert.ok(Number.isInteger(t.satir) && t.satir >= 0 && t.satir < n.lines.length, yer);
      assert.ok(n.lines.slice(0, t.satir + 1).every(l => !l[2]), yer + ': öncesinde koşullu satır var (sıra kayar)');
      assert.notEqual(n.lines[t.satir][0], N, yer + ': anlatıcı satırı');
      assert.ok((n.on || []).some(x => x.split('?')[0] === n.lines[t.satir][0]), yer + ': konuşan sahnede değil');
      assert.ok(t.secenekler.length >= 2 && t.secenekler.length <= 3, yer);
      for (const s of t.secenekler) { assert.ok(s.t && s.t.length <= 24, yer + ': ' + s.t); assert.ok([1, 0, -1, undefined].includes(s.y), yer); }
    }
  }
  assert.ok(say >= 3, 'örnek yazar tepkileri: ' + say);
});
