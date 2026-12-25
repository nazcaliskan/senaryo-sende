// Görevler ve mini oyunlar: görev durumu ve kaydı, mini oyun kuralları, bütün hikâyelerdeki tanımların doğrulaması
// ve kilitlenmezlik (her olası oyun sonucu her durumda bir seçeneğe gider; benzetim görev adımlarını uygular).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf, playable } from '../src/engine/episodes.js';
import { applyChoice, applyNode, evalCond } from '../src/engine/rules.js';
import { adimBayragi, tamamBayragi, gorevDurumu, gorevleriIsle, gorevDogrula, adimBasvurulari, adimCoz } from '../src/engine/gorev.js';
import { olasiSonuclar, sonucSecimi, araBaslat, araDokun, araGerek, sohbetSonucu, kanitEsyalari, siraKaristir, siraBaslat, siraDokun, siraTamam, oyunDogrula, yaziyorSure, sonucSuresi } from '../src/engine/oyun.js';
import { exploreEpisode, usedFlags } from '../src/engine/sim.js';
import { normChoice } from '../src/engine/graph.js';
import { beginEpisode, saveAt, completeEpisode, sezonKaydi } from '../src/engine/sezon.js';
import { saves } from '../src/engine/progress.js';

const SADECE = process.env.SADECE_HIKAYE;
const HEPSI = WORLDS.filter(w => !SADECE || w.id === SADECE);
const G = [{ id: 'g1', ad: 'Delilleri topla', adimlar: [{ id: 'a', ad: 'A' }, { id: 'b', ad: 'B' }, { id: 'c', ad: 'C' }], gerek: 2, odul: { set: 'bonus', guven: { eda: 1 }, not: 'Bonus' } },
  { id: 'yan1', ad: 'Yan', yan: true, adimlar: [{ id: 'x', ad: 'X' }] }];

test('görev: adım bayrağı, ilerleme, gerek, ödül bir kez', () => {
  assert.deepEqual(adimCoz('g1.a'), ['g1', 'a']); assert.deepEqual(adimCoz('bozuk'), [null, null]);
  const f = new Set(), g = { eda: 2 };
  applyChoice({ adim: 'g1.a' }, f, g);
  assert.ok(f.has(adimBayragi('g1', 'a')));
  assert.deepEqual(gorevleriIsle(G, f, g), []);
  let d = gorevDurumu(G[0], f); assert.equal(d.sayi, 1); assert.equal(d.gerek, 2); assert.equal(d.bitti, false);
  applyNode({ adim: ['g1.c', 'yan1.x'] }, f);
  const yeni = gorevleriIsle(G, f, g);
  assert.deepEqual(yeni.map(x => x.id), ['g1', 'yan1']);
  assert.ok(f.has(tamamBayragi('g1')) && f.has('bonus')); assert.equal(g.eda, 3);
  // ödül ikinci kez uygulanmaz; bitmiş görev koşulda kullanılabilir
  applyChoice({ adim: 'g1.b' }, f, g); assert.deepEqual(gorevleriIsle(G, f, g), []); assert.equal(g.eda, 3);
  assert.ok(evalCond('gorev_g1', f, g)); assert.ok(!evalCond('!gorev_g1', f, g));
  d = gorevDurumu(G[0], f); assert.equal(d.sayi, 3); assert.ok(d.bitti);
  // güven ödülü 0-5 içinde kalır
  const f2 = new Set(['gorev_g1_a', 'gorev_g1_b']), g2 = { eda: 5 }; gorevleriIsle(G, f2, g2); assert.equal(g2.eda, 5);
});

test('görev: kayıtla birlikte saklanır (yalnızca bayrak), eski kayıt bozulmaz', () => {
  const w = { id: '__gorev_kayit', guven: { eda: 2 }, sezonlar: [{ bolumler: [{ ad: 'B1', start: 'a', nodes: { a: { lines: [['*', 'x']], son: true } } }, { ad: 'B2', start: 'a', nodes: { a: { lines: [['*', 'y']], son: true } } }] }] };
  try {
    // eski biçimde bir kayıt (görev alanı yok) olduğu gibi açılır
    saves[w.id] = { b: 0, n: 'a', f: ['eski_bayrak'], g: { eda: 3 }, k: [] };
    let b = beginEpisode(w, 0, 'devam'); assert.equal(b.n, 'a'); assert.deepEqual(b.f, ['eski_bayrak']);
    const f = new Set(b.f), g = { ...b.g };
    applyChoice({ adim: 'g1.a' }, f, g); applyChoice({ adim: 'g1.b' }, f, g); gorevleriIsle(G, f, g);
    saveAt(w, 0, 'a', f, g, []);
    const s = sezonKaydi(w); assert.ok(s.f.includes('gorev_g1') && s.f.includes('gorev_g1_a') && s.f.includes('eski_bayrak'));
    assert.deepEqual(Object.keys(s).sort(), ['acilir', 'b', 'basla', 'f', 'g', 'k', 'kararlar', 'n', 'tamam']);
    // bölüm bitince sonraki bölüme taşınır
    completeEpisode(w, 0, f, g, []); b = beginEpisode(w, 1, 'yeni'); assert.ok(b.f.includes('gorev_g1'));
  } finally { delete saves[w.id]; }
});

test('mini oyun: sonuç seçimi her zaman bir seçenek döndürür', () => {
  const cs = [{ t: 'a', to: 'x', sonuc: 'tamam' }, { t: 'b', to: 'y', sonuc: ['eksik', 'gec'] }];
  assert.equal(sonucSecimi(cs, 'tamam').to, 'x'); assert.equal(sonucSecimi(cs, 'gec').to, 'y'); assert.equal(sonucSecimi(cs, 'eksik').to, 'y');
  assert.equal(sonucSecimi(cs, 'bilinmeyen').to, 'y');                         // eşleşme yok: 'gec' karşılayan
  assert.equal(sonucSecimi([{ t: 'a', to: 'x', sonuc: 'iyi' }, { t: 'genel', to: 'z' }], 'kotu').to, 'z');   // genel seçenek
  assert.equal(sonucSecimi([{ t: 'a', to: 'x', sonuc: 'iyi' }], 'kotu').to, 'x');  // hiçbiri: ilk seçenek
  assert.equal(sonucSecimi([], 'iyi'), null);
});

test('mini oyun ara: bakış hakkı yalnızca boş noktada düşer, gerek kadar bulunca biter', () => {
  const o = { tur: 'ara', noktalar: [{ ad: 'a' }, { ad: 'b' }, { ad: 'c', bos: true }, { ad: 'd', bos: true }, { ad: 'e' }], gerek: 2, hak: 2 };
  assert.equal(araGerek(o), 2);
  let st = araBaslat(o);
  assert.equal(araDokun(st, o, 2).tip, 'bos'); assert.equal(st.hak, 1);
  assert.equal(araDokun(st, o, 2).tip, 'zaten'); assert.equal(st.hak, 1);
  assert.equal(araDokun(st, o, 0).tip, 'bulundu'); assert.equal(st.bitti, null);
  assert.equal(araDokun(st, o, 4).bitti, 'tamam');
  assert.equal(araDokun(st, o, 1).tip, 'bitti');
  st = araBaslat(o); araDokun(st, o, 2); assert.equal(araDokun(st, o, 3).bitti, 'eksik');
  // varsayılan hak: gerek + 2; gerek gerçek nokta sayısını aşamaz
  assert.equal(araBaslat({ noktalar: [{}, {}, { bos: true }] }).hak, 4);
  assert.equal(araGerek({ noktalar: [{}, { bos: true }], gerek: 5 }), 1);
});

test('mini oyun sohbet, kanıt, sıra', () => {
  assert.equal(sohbetSonucu([{ y: 1 }, { y: 0 }]), 'iyi'); assert.equal(sohbetSonucu([{ y: -1 }]), 'kotu'); assert.equal(sohbetSonucu([]), 'orta');
  assert.equal(sohbetSonucu([{ y: 1, sonuc: 'ozel' }, { y: -1 }]), 'ozel');
  assert.ok(yaziyorSure('kısa') >= 550 && yaziyorSure('x'.repeat(500)) <= 1700);
  const w = { deliller: { fis: { ad: 'Fiş', t: 'Market fişi' } } };
  const o = { tur: 'kanit', dogru: 'fis', esyalar: [{ id: 'fis', delil: 'fis' }, { id: 'kaktus', ad: 'Kaktüs' }, { id: 'x', ad: 'X', if: 'yok', sonuc: 'komik' }] };
  const f = new Set();
  let E = kanitEsyalari(o, w, c => evalCond(c, f, {}));
  assert.deepEqual(E.map(e => e.id), ['kaktus']);                // delil bulunmadıysa gösterilmez
  f.add('delil_fis'); f.add('yok'); E = kanitEsyalari(o, w, c => evalCond(c, f, {}));
  assert.deepEqual(E.map(e => [e.id, e.sonuc, e.ad]), [['fis', 'dogru', 'Fiş'], ['kaktus', 'yanlis', 'Kaktüs'], ['x', 'komik', 'X']]);
  assert.deepEqual(olasiSonuclar(o).sort(), ['dogru', 'gec', 'komik', 'yanlis']);
  const K = ['a', 'b', 'c', 'd'], idx = siraKaristir(K, 't');
  assert.deepEqual([...idx].sort(), [0, 1, 2, 3]); assert.notDeepEqual(idx, [0, 1, 2, 3]); assert.deepEqual(siraKaristir(K, 't'), idx);
  let st = siraBaslat({ hata: 2 });
  assert.equal(siraDokun(st, 1).dogru, false); assert.equal(siraDokun(st, 0).dogru, true); assert.equal(siraDokun(st, 0).zaten, true);
  assert.equal(siraDokun(st, 3).bitti, 'yanlis');
  st = siraBaslat({}); for (const k of [0, 1, 2]) siraDokun(st, k); assert.ok(siraTamam(st, 3)); assert.equal(st.bitti, null);
});

test('doğrulama: kilitlenebilecek oyun yakalanır', () => {
  const kotu = { oyun: { tur: 'ara', noktalar: [{ x: 50, y: 40, ad: 'a', t: 'b' }, { x: 20, y: 40, ad: 'c', t: 'd', bos: true }] }, choices: [{ t: 'x', to: 'y', sonuc: 'tamam' }] };
  assert.ok(oyunDogrula(kotu, {}, {}).some(e => /eksik/.test(e)));
  const kosullu = { oyun: kotu.oyun, choices: [{ t: 'x', to: 'y', sonuc: 'tamam' }, { t: 'z', to: 'y', if: 'bayrak' }] };
  assert.ok(oyunDogrula(kosullu, {}, {}).some(e => /kilitlenebilir/.test(e)));
  const iyi = { oyun: kotu.oyun, choices: [{ t: 'x', to: 'y', sonuc: 'tamam' }, { t: 'z', to: 'y' }] };
  assert.deepEqual(oyunDogrula(iyi, {}, {}), []);
  assert.ok(oyunDogrula({ sure: 2, choices: [{ t: 'a', to: 'b' }, { t: 'c', to: 'd' }] }, {}, {}).length > 0);
  assert.ok(oyunDogrula({ sure: 8, choices: [{ t: 'a', to: 'b' }, { t: 'c', to: 'd', if: 'x' }] }, {}, {}).some(e => /koşulu/.test(e)));
});

// ---------------------------------------------------------------- bütün hikâyeler
let oyunSayi = 0, gorevSayi = 0;
for (const w of HEPSI) for (const ep of episodesOf(w).filter(playable)) {
  const yer = `${w.id} / ${ep.no}. bölüm`;
  const tanimli = (ep.gorevler || []).flatMap(g => (g.adimlar || []).map(a => g.id + '.' + a.id));
  const tumGorevler = new Set(episodesOf(w).flatMap(e => (e.gorevler || []).map(g => g.id)));
  if (!ep.gorevler && !Object.values(ep.nodes).some(n => n.oyun || n.sure || n.adim || n.soguk)) continue;
  test(`${yer}: görevler, mini oyunlar ve süreli kararlar geçerli`, () => {
    assert.deepEqual(gorevDogrula(ep.gorevler, yer), []);
    gorevSayi += (ep.gorevler || []).length;
    for (const r of adimBasvurulari(ep)) assert.ok(tanimli.includes(r.a), `${yer} ${r.yer}: adım '${r.a}' bu bölümün görevlerinde yok`);
    for (const [id, n] of Object.entries(ep.nodes)) {
      if (n.oyun) oyunSayi++;
      assert.deepEqual(oyunDogrula(n, w, ep.cast, `${yer} ${id}`, ep.set), []);
      // ara noktaları mekân plakasındaki gerçek eşyalara oturur (yüzen ekran yüzdesi değil)
      if (n.oyun && n.oyun.tur === 'ara') for (const p of n.oyun.noktalar) assert.ok(p.yer, `${yer} ${id}: ara noktası '${p.ad}' plakadaki bir eşyaya (yer) bağlı değil`);
      // görev bayraklarına bağlı koşullar tanımlı görevlere işaret etmeli
      for (const c of [...(n.route || []).map(r => r[0]), ...(n.lines || []).map(l => l[2]), ...(n.choices || []).map(c => !Array.isArray(c) && c.if)])
        if (c && /^!?gorev_/.test(c)) { const g = c.replace(/^!?gorev_/, ''); assert.ok([...tumGorevler].some(x => g === x || g.startsWith(x + '_')), `${yer} ${id}: koşul ${c} tanımsız göreve bağlı`); }
    }
    if (ep.onceki) for (const x of ep.onceki) assert.ok(Array.isArray(x) && typeof x[0] === 'string' && x[0].length <= 160, `${yer}: onceki satırı`);
    const st = ep.nodes[ep.start];
    if (st && st.soguk) { assert.ok(!st.choices && !st.oyun, `${yer}: soğuk açılışta karar olmaz`); }
  });
}

// Kilitlenmezlik: oyun düğümüne ulaşılan her durumda her olası sonuç görünen bir seçeneğe gider ve o seçenek bölüm
// sonuna ulaşır (stories.test.js her seçeneğin bittiğini zaten denetler; burada oyunun seçeneği bulabildiği sınanır).
test('kilitlenmezlik: ulaşılan her durumda her oyun sonucu bir seçeneğe ve hedefe gider', () => {
  let denenen = 0;
  for (const w of HEPSI) {
    const eps = episodesOf(w).filter(playable), son = Math.max(-1, ...eps.filter(e => e.gorevler || Object.values(e.nodes).some(n => n.oyun || n.sure)).map(e => e.ei));
    if (son < 0) continue;
    let girisler = [{ f: new Set(), g: Object.assign({}, w.guven) }];
    for (const ep of eps) {
      if (ep.ei > son) break;
      const sonraki = [];
      for (const gir of girisler) {
        const yigin = [[ep.start, new Set(gir.f), { ...gir.g }]], gor = new Set();
        while (yigin.length && gor.size < 2500) {
          let [id, f, g] = yigin.pop(); let n = ep.nodes[id];
          while (n.route && !n.lines) { id = n.route.find(r => evalCond(r[0], f, g))[1]; n = ep.nodes[id]; }
          const key = id + '|' + [...f].sort().join(',') + '|' + JSON.stringify(g); if (gor.has(key)) continue; gor.add(key);
          if (n.delil || n.adim) { f = new Set(f); g = { ...g }; applyNode(n, f); gorevleriIsle(ep.gorevler, f, g); }
          if (n.son || n.end) continue;
          if (!n.choices) { yigin.push([n.next || n.route.find(r => evalCond(r[0], f, g))[1], f, g]); continue; }
          const gorunen = n.choices.map(normChoice).filter(c => evalCond(c.if, f, g));
          assert.ok(gorunen.length, `${w.id} ${ep.no} ${id}: görünen seçenek yok`);
          if (n.oyun) for (const r of olasiSonuclar(n.oyun)) { const c = sonucSecimi(gorunen, r); assert.ok(c && ep.nodes[c.to], `${w.id} ${ep.no} ${id}: '${r}' sonucu bir yere gitmiyor`); denenen++; }
          if (n.sure) { const v = gorunen.find(c => c.varsayilan) || gorunen[gorunen.length - 1]; assert.ok(v && ep.nodes[v.to], `${w.id} ${ep.no} ${id}: süre dolunca seçilecek seçenek yok`); denenen++; }
          for (const c of gorunen) { const f2 = new Set(f), g2 = { ...g }; applyChoice(c, f2, g2); gorevleriIsle(ep.gorevler, f2, g2); yigin.push([c.to, f2, g2]); }
        }
        const { exits, err } = exploreEpisode(ep, gir, usedFlags(eps.filter(e => e.ei > ep.ei)));   // stories.test.js gibi: yalnızca sonraki bölümlerde okunan bayraklar taşınır
        assert.deepEqual(err, [], `${w.id} ${ep.no}`);
        // bellek: her girişin binlerce çıkışından yalnızca eşit aralıklı 4 örnek tutulur (sonraki bölüme zaten en çok 4 giriş gider)
        const sonlar = exits.filter(e => e.tip === 'son'), ad = Math.max(1, sonlar.length / 4);
        for (let i = 0; i < Math.min(4, sonlar.length); i++) { const e = sonlar[Math.floor(i * ad)]; sonraki.push({ f: e.f, g: e.g }); }
      }
      // sonraki bölüme en çok 4 giriş durumu (eşit aralıklı örnek)
      const adim = Math.max(1, sonraki.length / 4);
      girisler = Array.from({ length: Math.min(4, sonraki.length) }, (_, i) => sonraki[Math.floor(i * adim)]);
      if (!girisler.length) break;
    }
  }
  if (!SADECE) assert.ok(denenen > 20, 'denenen oyun sonucu: ' + denenen);
});

test('örnek içerik: en az üç hikâyede bölüm görevleri ve dört mini oyun türü var', () => {
  if (SADECE) return;
  const turler = new Set(); let gorevli = 0, sureli = 0;
  for (const w of WORLDS) { let var_ = false; for (const ep of episodesOf(w).filter(playable)) { if (ep.gorevler) var_ = true; for (const n of Object.values(ep.nodes)) { if (n.oyun) turler.add(n.oyun.tur); if (n.sure) sureli++; } } if (var_) gorevli++; }
  assert.ok(gorevli >= 3, 'görevli hikâye: ' + gorevli);
  assert.deepEqual([...turler].sort(), ['ara', 'kanit', 'sira', 'sohbet']);
  assert.ok(sureli >= 3, 'süreli karar: ' + sureli);
});

test('ara: plaka eşya kataloğu iki plakada da ekranın güvenli bölgesinde, mekânın plakası var', async () => {
  const { PLAKA_YERLERI, noktaYeri, plakadanEkrana } = await import('../src/engine/plaka_yerleri.js');
  const { readFileSync } = await import('node:fs');
  const B = JSON.parse(readFileSync(new URL('../public/foto/plaka.json', import.meta.url)));
  for (const [set, L] of Object.entries(PLAKA_YERLERI)) {
    assert.ok(B[set + '/_'], set + ': mekânın plakası yok');
    for (const [id, e] of Object.entries(L)) {
      assert.ok(e.ad && e.ad.length <= 26, `${set}.${id}: ad`);
      for (const yon of ['y', 'd']) { const [x, y] = e[yon]; assert.ok(x >= 5 && x <= 95 && y >= 14 && y <= 90, `${set}.${id} (${yon}): ${x},${y} güvenli bölgede değil`); }
    }
  }
  assert.equal(noktaYeri('ofis', { yer: 'kolon' }).ad, 'Beton kolon');
  assert.equal(noktaYeri('ofis', { yer: 'yok' }), null);
  // plaka dikdörtgeninden ekrana: plaka 2x büyütülüp kaydırılmış; sınırın dışı kırpılır
  const r = { left: -100, top: -50, width: 2000, height: 1000 }, s = { sol: 40, ust: 120, sag: 1240, alt: 760 };
  assert.deepEqual(plakadanEkrana({ y: [50, 50], d: [0, 0] }, 'y', r, s), { x: 900, y: 450, kirpildi: false });
  assert.equal(plakadanEkrana({ y: [1, 1], d: [0, 0] }, 'y', r, s).kirpildi, true);
});

// Konuşma kuralları (görevli, yani dizi biçiminde yazılmış bölümler): karşılıklı konuşma serbest, tek kişilik monolog yok.
//  - bir karakter art arda en çok üç (koşulsuz) satır konuşur
//  (uzun konuşma sahnesi zorunluluğu kullanıcının isteğiyle kaldırıldı: "fazla konuşma var")
//  - anlatıcı yine sahneyi kurar: bölüm satırlarının en az dörtte biri anlatıcı
for (const w of HEPSI) for (const ep of episodesOf(w).filter(playable)) {
  if (!ep.gorevler) continue;
  test(`${w.id} / ${ep.no}. bölüm: monolog yok, anlatıcı sahneyi kuruyor`, () => {
    let anl = 0, top = 0;
    for (const [id, n] of Object.entries(ep.nodes)) {
      const L = n.lines || [];
      let k = null, say = 0;
      for (const l of L) {
        top++; if (l[0] === '*') anl++;
        if (l[2] || n.tel) continue;   // koşullu satırlar seçenektir; telefon ekranındaki mesaj dizisi monolog sayılmaz
        if (l[0] === '*') { k = null; say = 0; continue; }
        say = l[0] === k ? say + 1 : 1; k = l[0];
        assert.ok(say <= 3, `${w.id} ${ep.no} ${id}: ${l[0]} art arda ${say} satır konuşuyor (monolog)`);
      }
    }
    assert.ok(anl / top >= 0.25, `${w.id} ${ep.no}: anlatıcı satırı oranı ${(anl / top).toFixed(2)} (en az 0,25)`);
  });
}

test('mini oyun sonuç kartı okunacak kadar kalır: kısa metin kısa (en az 1,3 sn), uzun metin en çok 3 sn', () => {
  assert.equal(sonucSuresi(''), 1300);
  assert.ok(sonucSuresi('Buldun.') <= 1500);
  const orta = sonucSuresi('Kenan zarfı görünce yüzü değişiyor, bir şey saklıyor.');
  assert.ok(orta > 2000 && orta < 3000, String(orta));
  assert.equal(sonucSuresi('kelime '.repeat(40)), 3000);
});
