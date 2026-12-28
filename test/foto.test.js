// Fotogerçekçi biçim (src/scene/fotograf/): bildirimlerin bütünlüğü. Hikâyelerde kullanılan her karakterin görüntüsü,
// her mekân + ruh hâli ikilisinin plakası (doğrudan ya da eşleme tablosuyla) var mı; dosyalar yerinde ve boyutları
// telefona uygun mu; saf yardımcılar doğru mu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { WORLDS } from '../src/stories/index.js';
import { PARCA3D, KIY_ESKI } from '../src/insan/kiyafet3d.js';
import { hikayeEsle } from '../src/karakter2d/eslem.js';
import { AVATARLAR } from '../src/insan/katalog3d.js';
import { plakaRuh, plakaAnahtari, plakaBul, kisiBul, plakaAdresi, kisiAdresi, plakaAilesi, GUN_MEKAN, GECE_MEKAN, DIS_MEKAN, IFADELER, DURUMLAR, BOYLAR } from '../src/scene/fotograf/bildirim.js';
import { sonrakiMekanlar, sonrakiDugumler } from '../src/scene/fotograf/sonraki.js';
import { plakaIkilileri } from '../scripts/foto/plaka-liste.mjs';
import { RENDER_BEKLEYEN } from '../src/stories/render_bekleyen.js';

const KOK = join(import.meta.dirname, '..');
const PUB = join(KOK, 'public');
const oku = y => JSON.parse(readFileSync(join(PUB, 'foto', y), 'utf8'));
const KISI = oku('kisi.json'), PLAKA = oku('plaka.json');
const dosya = url => join(PUB, url.replace(/^\.\//, '').replace(/\?.*$/, ''));
// 2. tur görüntülerinde boylar karakterin bildiriminde (yüksek çözünürlüklü tek boy); eskilerde BOYLAR
const boylar = b => b.boylar || BOYLAR;

test('plaka anahtarı: ruh hâli yoksa, normal ya da mekânın adıysa mekânın kendi ışığı', () => {
  assert.equal(plakaRuh('kafe', undefined), '_');
  assert.equal(plakaRuh('kafe', 'normal'), '_');
  assert.equal(plakaRuh('kafe', 'kafe'), '_');
  assert.equal(plakaRuh('kafe', 'bilinmeyen'), '_');
  assert.equal(plakaRuh('kafe', 'gece'), 'gece');
  assert.equal(plakaAnahtari('sokak', 'yagmur'), 'sokak/yagmur');
  assert.equal(plakaAdresi('sokak/_', 'd', 'ab'), './foto/plaka/sokak/varsayilan_d.webp?v=ab');
  assert.equal(kisiAdresi('kurye.tuba', 'sicak', 'g', 1000), './foto/kisi/kurye.tuba/sicak/g1000.webp');
  assert.equal(kisiAdresi('oyuncu.k02', '', 'm', 1600, 'x'), './foto/kisi/oyuncu.k02/m1600.webp?v=x');
  // ışık ailesi: plakayla karakterin ışığı aynı aileden
  assert.equal(plakaAilesi('kafe', null), 'sicak'); assert.equal(plakaAilesi('kafe', 'gece'), 'sicak'); assert.equal(plakaAilesi('sokak', 'yagmur'), 'soguk');
  assert.equal(plakaAilesi('ofis', null), 'gun'); assert.equal(plakaAilesi('sokak', null), 'gun'); assert.equal(plakaAilesi('yali', null), 'gun'); assert.equal(plakaAilesi('vapur_guverte', null), 'soguk'); assert.equal(plakaAilesi('apartman', 'bahce'), 'gun');
  const Z = JSON.parse(readFileSync(join(KOK, 'scripts/foto/plaka.json'), 'utf8'))._zaman;
  assert.deepEqual(GUN_MEKAN, Z.gun); assert.deepEqual(GECE_MEKAN, Z.gece); assert.deepEqual(DIS_MEKAN, Z.dis);
  // eşleme: çizilmemiş ikili eşleme tablosundaki plakaya, o da yoksa mekânın kendi ışığına düşer
  const B = { 'kafe/_': {}, 'kafe/gece': {}, _esle: { 'kafe/disko': 'kafe/gece' } };
  assert.equal(plakaBul(B, 'kafe', 'disko'), 'kafe/gece');
  assert.equal(plakaBul(B, 'kafe', 'safak'), 'kafe/_');
  assert.equal(kisiBul({ 'oyuncu.e01': {} }, 'x.y', 'e01'), 'oyuncu.e01');
});

test('sonraki düğümlerin mekânları (önden yükleme)', () => {
  const ep = { set: 'kafe', nodes: { a: { set: 'sokak', next: 'b' }, b: { route: [[null, 'c']] }, c: { set: 'ev', mood: 'gece', lines: [] }, d: { lines: [] } } };
  assert.deepEqual(sonrakiMekanlar(ep.nodes.a, ep), [['ev', 'gece']]);
  assert.deepEqual(sonrakiMekanlar({ choices: [{ to: 'd' }, { to: 'c' }] }, ep), [['kafe', null], ['ev', 'gece']]);
});

test('sonraki düğümler (plaka ve karakterleri önden yüklemek için): yönlendirme izlenir, dizi biçimli seçenek, tekrarsız, en çok 4', () => {
  const ep = { set: 'kafe', nodes: { a: { next: 'b' }, b: { route: [['x', 'c'], ['', 'd']] }, c: { lines: [['*', 'C']], on: ['eda'] }, d: { lines: [] }, e: { lines: [] } } };
  assert.deepEqual(sonrakiDugumler(ep.nodes.a, ep).map(x => x.id), ['c'], 'satırsız route ilk dalıyla izlenir');
  assert.equal(sonrakiDugumler(ep.nodes.a, ep)[0].n, ep.nodes.c);
  assert.deepEqual(sonrakiDugumler({ choices: [['Git', 'd'], { t: 'Kal', to: 'e' }, { t: 'Yine', to: 'd' }] }, ep).map(x => x.id), ['d', 'e']);
  const cok = { nodes: Object.fromEntries('abcdefg'.split('').map(k => [k, { lines: [] }])) };
  assert.equal(sonrakiDugumler({ choices: 'abcdefg'.split('').map(k => ({ to: k })) }, cok).length, 4);
  assert.deepEqual(sonrakiDugumler(null, ep), []);
});

test('hikâyelerdeki her karakterin fotogerçekçi görüntüsü var (bütün ifadeler, dosyalar yerinde)', () => {
  const eksik = [];
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) if (!KISI[w.id + '.' + k]) {
    // Görüntüsü henüz üretilmemiş hikâye (src/stories/render_bekleyen.js): karakter, avatarının oyuncu görüntüsüyle görünür.
    if (RENDER_BEKLEYEN.includes(w.id) && kisiBul(KISI, w.id + '.' + k, p.av3) === 'oyuncu.' + p.av3) continue;
    eksik.push(w.id + '.' + k);
  }
  assert.deepEqual(eksik, [], 'görüntüsü olmayan karakterler');
  for (const [kim, b] of Object.entries(KISI)) {
    if (kim.startsWith('_')) continue;
    const beklenen = kim.startsWith('oyuncu.') ? ['notr', 'gulumse', 'endiseli'] : IFADELER;
    for (const i of beklenen) assert.ok(b.ifade.includes(i), kim + ' ifadesi yok: ' + i);
    assert.deepEqual([...b.aileler].sort(), ['gun', 'sicak', 'soguk'], kim + ' ışık aileleri');
    if (!kim.startsWith('oyuncu.')) assert.deepEqual(b.pozlar, ['A', 'B'], kim + ' iki duruş');
    for (const boy of boylar(b)) {
      assert.equal(b.dik[boy].length, DURUMLAR.length, kim + ' dikdörtgenleri');
      for (const aile of b.aileler) for (const ad of dosyalar(b)) assert.ok(existsSync(dosya(kisiAdresi(kim, aile, ad, boy))), kim + ' dosyası yok: ' + aile + '/' + ad + boy);
    }
  }
});

test('görüntüsü bekleyen hikâyeler: liste geçerli, yedek görüntüler kadro içinde birbirinden farklı', () => {
  for (const id of RENDER_BEKLEYEN) {
    const w = WORLDS.find(x => x.id === id);
    assert.ok(w, id + ' hikâyesi yok');
    const yedek = Object.entries(hikayeEsle(w)).filter(([k]) => !KISI[id + '.' + k]).map(([, p]) => p.av3);
    assert.equal(new Set(yedek).size, yedek.length, id + ': iki karakter aynı yedek görüntüyü paylaşıyor');
  }
});

// kıyafet görüntüleri (oyuncu.<avatar>_<kıyafet>) ifade şeritlerini avatarınkiyle paylaşır (b.serit): yalnızca gövde
const dosyalar = b => ['g', ...(b.pozlar && b.pozlar.includes('B') ? ['gB'] : []), ...(b.serit ? [] : b.ifade)];
test('karakter görüntüleri telefona uygun boyutta (karakter ve ışık ailesi başına, en küçük boyda en çok 850 KB)', () => {
  const buyuk = [];
  for (const [kim, b] of Object.entries(KISI)) {
    if (kim.startsWith('_')) continue;
    for (const aile of b.aileler) {
      let t = 0; for (const ad of dosyalar(b)) t += statSync(dosya(kisiAdresi(kim, aile, ad, Math.min(...boylar(b))))).size;
      if (t > 850 * 1024) buyuk.push(kim + '/' + aile + ' ' + Math.round(t / 1024) + ' KB');
    }
  }
  assert.deepEqual(buyuk, []);
});

test('oyuncunun seçebileceği her avatarın görüntüsü var', () => {
  const eksik = Object.keys(AVATARLAR).filter(a => !KISI['oyuncu.' + a]);
  assert.deepEqual(eksik, []);
});

test('oyuncu kıyafeti: her üst/alt giysi parçasının katmanları ve her avatarın baş katmanları var', () => {
  const P = KISI._parca || {}, eksik = [];
  const var_ = y => existsSync(dosya(y.split('?')[0]));
  for (const [cins, yerler] of Object.entries(PARCA3D)) for (const [yer, turler] of Object.entries(yerler)) for (const tur of Object.keys(turler)) {
    const pid = cins + '_' + yer + '_' + tur;
    if (!P[pid]) { eksik.push(pid); continue; }
    if (!existsSync(join(KOK, 'public/foto/kisi/_parca', pid, 'm2048.webp'))) eksik.push(pid + '/m');
    for (const aile of ['sicak', 'soguk', 'gun']) if (!existsSync(join(KOK, 'public/foto/kisi/_parca', pid, aile, 'p2048.webp'))) eksik.push(pid + '/' + aile);
  }
  for (const a of Object.keys(AVATARLAR)) {
    const kim = 'oyuncu.' + a;
    if (!P['bas:' + kim]) { eksik.push('bas:' + kim); continue; }
    if (!existsSync(join(KOK, 'public/foto/kisi', kim, 'hm2048.webp'))) eksik.push(kim + '/hm');
    for (const aile of ['sicak', 'soguk', 'gun']) for (const k of ['h', 's']) if (!existsSync(join(KOK, 'public/foto/kisi', kim, aile, k + '2048.webp'))) eksik.push(kim + '/' + aile + '/' + k);
  }
  assert.deepEqual(eksik, []);
  // eski tek parça kayıtlar (kiy3) geçerli üst + alta çevrilir
  for (const [cins, m] of Object.entries(KIY_ESKI)) for (const [u, a] of Object.values(m)) { assert.ok(PARCA3D[cins].ust[u], u); assert.ok(PARCA3D[cins].alt[a], a); }
});

test('hikâyelerdeki her mekân + ruh hâli ikilisinin plakası var (ya da eşlemesi); dosyalar 450 KB altında', () => {
  const eksik = [];
  for (const [k] of plakaIkilileri()) {
    const [set, mood] = k.split('/');
    const a = plakaBul(PLAKA, set, mood === '_' ? null : mood);
    if (!a || (a !== k && !(PLAKA._esle && PLAKA._esle[k] === a))) { eksik.push(k); continue; }
  }
  assert.deepEqual(eksik, [], 'plakası olmayan ikililer');
  for (const [a, b] of Object.entries(PLAKA)) {
    if (a.startsWith('_')) continue;
    for (const yon of ['y', 'd']) {
      const y = dosya(plakaAdresi(a, yon));
      assert.ok(existsSync(y), 'plaka yok: ' + y);
      assert.ok(statSync(y).size < 450 * 1024, 'plaka çok büyük: ' + y);
    }
    assert.ok(b.ufuk.y > 0.2 && b.ufuk.y < 0.6 && b.ufuk.d > 0.2 && b.ufuk.d < 0.6, a + ' ufuk');
    assert.match(b.ton, /^#[0-9a-f]{6}$/);
  }
  for (const [k, v] of Object.entries(PLAKA._esle || {})) assert.ok(PLAKA[v], 'eşleme hedefi yok: ' + k + ' -> ' + v);
});

test('fotogerçekçi görüntülerin toplam boyutu sitenin sınırları içinde (< 520 MB; site < 800 MB)', () => {
  let t = 0;
  for (const [kim, b] of Object.entries(KISI)) if (!kim.startsWith('_')) for (const aile of b.aileler) for (const boy of boylar(b)) for (const ad of dosyalar(b)) t += statSync(dosya(kisiAdresi(kim, aile, ad, boy))).size;
  for (const a of Object.keys(PLAKA)) if (!a.startsWith('_')) for (const yon of ['y', 'd']) t += statSync(dosya(plakaAdresi(a, yon))).size;
  assert.ok(t < 520 * 1024 * 1024, Math.round(t / 1024 / 1024) + ' MB');
});

// Tarayıcı: iPhone kadrajında, WebGL kapalıyken fotogerçekçi biçim varsayılan; plaka ve karakter görüntüleri yüklenir,
// konuşanın ağzı oynar, sayfa hatası yok. Playwright/chromium yoksa atlanır.
test('iPhone (WebGL kapalı): fotogerçekçi sahne plaka + karakterlerle çizilir, ağız oynar', async t => {
  const { tarayiciAc, sunucuAc, sayfaAc } = await import('./yardim/tarayici.js');
  const { bolumBaslat } = await import('./yardim/oynat.js');
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const s = await sayfaAc(tarayici, 'telefon', { ayar: { muzik: 0, efekt: 0, oto: false } });
    await s.goto(sv.adres); await bolumBaslat(s, 'kurye', 0);
    await s.evaluate(() => window.__senaryo.goNode('a1'));
    let d, t0 = Date.now();
    const oku = () => s.evaluate(() => ({ foto: document.documentElement.classList.contains('foto'), d: window.__senaryo.fotoDurum(), img: [...document.querySelectorAll('#foto .fplaka img')].map(i => i.complete && i.naturalWidth) }));
    while (Date.now() - t0 < 60000) { d = await oku(); if (d.d.plaka && Object.values(d.d.kutular).filter(k => k.gor && k.hazir).length >= 2) break; await s.waitForTimeout(500); }
    assert.equal(d.foto, true, 'fotogerçekçi biçim varsayılan');
    assert.ok(d.d.plaka && d.d.plaka.anahtar.startsWith('kafe/'), 'kafe plakası: ' + JSON.stringify(d.d.plaka));
    assert.equal(d.d.plaka.yon, 'd', 'telefonda dikey plaka');
    assert.deepEqual(d.d.sahnede.sort(), ['nazmi', 'tuba']);
    for (const k of ['nazmi', 'tuba']) assert.ok(d.d.kutular[k].hazir && d.d.kutular[k].kimlik === 'kurye.' + k, k + ' görüntüsü: ' + JSON.stringify(d.d.kutular[k]));
    // konuşan karakterin satırına gelinir: ağız durumları değişir
    const durumlar = new Set();
    for (let i = 0; i < 12 && durumlar.size < 2; i++) {
      await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(120);
      for (let j = 0; j < 10; j++) { const k = await s.evaluate(() => { const f = window.__senaryo.fotoDurum(); return f.konusan ? f.kutular[f.konusan].durum : null; }); if (k) durumlar.add(k); await s.waitForTimeout(60); }
    }
    assert.ok(durumlar.size >= 2, 'konuşurken ağız durumu değişir: ' + [...durumlar]);
    assert.deepEqual(s.hatalar, []);
  } finally { await tarayici.close(); await sv.kapat(); }
});
