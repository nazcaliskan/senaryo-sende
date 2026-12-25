// Hikâye grafiği testleri. Çalıştırma: npm test
// Her bölümde her düğüm bir bölüm sonuna (`son: true`) ya da bir sona (`end`) ulaşmalı;
// bayraklar ve güven değerleriyle oynanan her karar dizisi de öyle. Sezonlu hikâyelerde bir bölümün
// bütün olası çıkış durumları sonraki bölüme giriş olarak verilir.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS } from '../src/stories/index.js';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { edges } from '../src/engine/graph.js';
import { episodesOf, playable, isSeason } from '../src/engine/episodes.js';
import { exploreEpisode, usedFlags, stateKey } from '../src/engine/sim.js';
import { SET_ADLARI } from '../src/scene/sets/index.js';
import { MOODS } from '../src/scene/moods.js';
import { N } from '../src/stories/_ortak.js';

const bitis = n => !!(n.end || n.son);
const AZAMI_GIRIS = 120;
const ZIYARET_BUTCESI = 4_000_000, EN_AZ_GIRIS = 12, GIRIS_BASI_CIKIS = 400;

test('hikâyeler yüklü', () => {
  for (const id of ['yali', 'vapur', 'pencere', 'ekip', 'fal', 'racon', 'masa', 'gece']) assert.ok(WORLDS.some(w => w.id === id), id);
});

// Henüz listeye eklenmemiş (yazılmakta olan) hikâyeler: EK_HIKAYE=src/stories/x/index.js,src/stories/y/index.js npm test
const EK = (process.env.EK_HIKAYE || '').split(',').filter(Boolean);
const ekler = await Promise.all(EK.map(p => import(pathToFileURL(path.resolve(p)).href).then(m => m.default)));
const SADECE = process.env.SADECE_HIKAYE;   // yalnızca bu hikâyeyi test et (paralel yazarken)
const HEPSI = [...WORLDS.filter(w => !ekler.some(e => e.id === w.id)), ...ekler].filter(w => !SADECE || w.id === SADECE);

for (const w of HEPSI) {
  const eps = episodesOf(w).filter(playable);
  test(`${w.id}: en az bir oynanabilir bölüm var`, () => assert.ok(eps.length > 0));

  for (const ep of eps) {
    const ad = `${w.id} / ${ep.no}. bölüm`;

    test(`${ad}: başlangıç ve bütün hedefler var`, () => {
      assert.ok(ep.nodes[ep.start], 'start düğümü yok');
      for (const [id, n] of Object.entries(ep.nodes)) {
        for (const to of edges(n)) assert.ok(ep.nodes[to], `${id} -> ${to} düğümü yok`);
        if (!bitis(n)) assert.ok(n.route || n.next || (n.choices && n.choices.length), `${id} çıkmaz: next/choices/route yok`);
        if (n.route) assert.ok(n.route.some(r => !r[0]), `${id}: route'ta varsayılan ('') dal yok`);
        if (n.son) assert.ok(!n.choices && !n.next && !n.end, `${id}: son: true düğümünden çıkış olmamalı`);
      }
    });

    test(`${ad}: karakterler, mekânlar ve ruh hâlleri tanımlı`, () => {
      const sets = new Set(SET_ADLARI);
      assert.ok(sets.has(ep.set), `mekân ${ep.set} yok`);
      for (const [id, n] of Object.entries(ep.nodes)) {
        if (n.set) assert.ok(sets.has(n.set), `${id}: mekân ${n.set} yok`);
        if (n.mood && n.mood !== 'normal') assert.ok(MOODS[n.mood], `${id}: mood ${n.mood} yok`);
        for (const k of n.on || []) assert.ok(ep.cast[k.split('?')[0]], `${id}: sahnedeki ${k} cast'ta yok`);
        for (const l of n.lines || []) assert.ok(l[0] === N || ep.cast[l[0]], `${id}: konuşan ${l[0]} cast'ta yok`);
        if (n.end) assert.ok(n.ad && n.t, `${id}: sonun adı ya da metni yok`);
        for (const d of [].concat(n.delil || [], ...(n.choices || []).map(c => (Array.isArray(c) ? [] : [].concat(c.delil || [])))))
          assert.ok(w.deliller && w.deliller[d], `${id}: delil '${d}' hikâyenin deliller listesinde yok`);
      }
    });

    test(`${ad}: her düğüm bölüm sonuna ya da bir sona ulaşabiliyor`, () => {
      const back = {};
      for (const [id, n] of Object.entries(ep.nodes)) for (const to of edges(n)) (back[to] = back[to] || []).push(id);
      const ok = new Set(Object.keys(ep.nodes).filter(id => bitis(ep.nodes[id])));
      const q = [...ok];
      while (q.length) { const id = q.pop(); for (const p of back[id] || []) if (!ok.has(p)) { ok.add(p); q.push(p); } }
      assert.deepEqual(Object.keys(ep.nodes).filter(id => !ok.has(id)), [], 'ulaşamayan düğümler');
    });
  }

  test(`${w.id}: bayraklar ve güvenle oynanan her karar dizisi bölüm sonunda ya da bir sonda bitiyor`, () => {
    // Bölümden bölüme çıkış durumlarını taşır. Durumlar, sonraki bölümlerde koşul olarak geçmeyen bayraklar
    // ayıklanarak birleştirilir; çok fazlaysa örneklenir. Bölüm içindeki arama her giriş durumu için eksiksizdir.
    const all = episodesOf(w).filter(playable);
    let girisler = [{ f: new Set(), g: Object.assign({}, w.guven) }];
    const ulasilan = new Set();
    for (const ep of all) {
      const keep = usedFlags(all.filter(e => e.ei > ep.ei));
      const cikis = new Map();
      for (let i = 0; i < girisler.length; i++) {
        const { exits, err, ziyaret } = exploreEpisode(ep, girisler[i], keep);
        assert.deepEqual(err, [], `${ep.no}. bölüm`);
        assert.ok(exits.length > 0, `${ep.no}. bölüm: hiçbir yol bitmiyor`);
        // Çok dallanan bir bölümde (ör. bağımsız on üçlü karar = 59 bin çıkış) her girişi aramak belleği taşırır.
        // İlk girişin maliyetine göre giriş sayısı ZIYARET_BUTCESI'ne sığacak kadar (en az EN_AZ_GIRIS) eşit aralıklı seçilir.
        if (i === 0 && girisler.length > EN_AZ_GIRIS && ziyaret * girisler.length > ZIYARET_BUTCESI) {
          const k = Math.max(EN_AZ_GIRIS, Math.floor(ZIYARET_BUTCESI / Math.max(1, ziyaret))), a = girisler.length / k;
          girisler = [girisler[0], ...Array.from({ length: k - 1 }, (_, j) => girisler[Math.floor((j + 1) * a)])];
        }
        // Bitişlerin hepsi ulaşıldı sayılır; sonraki bölüme taşınacak durumlar ise girişten en çok GIRIS_BASI_CIKIS tane, eşit aralıklı alınır.
        const sonlar = [];
        for (const o of exits) { ulasilan.add(ep.ei + '/' + o.id); if (o.tip === 'son') sonlar.push(o); }
        const ad = Math.max(1, sonlar.length / GIRIS_BASI_CIKIS);
        for (let j = 0; j < Math.min(GIRIS_BASI_CIKIS, sonlar.length); j++) { const o = sonlar[Math.floor(j * ad)]; cikis.set(stateKey(o), { f: o.f, g: o.g }); }
      }
      girisler = [...cikis.values()];
      if (!girisler.length) break;
      // Bölümler ilerledikçe giriş durumları katlanarak çoğalır; en çok AZAMI_GIRIS tanesi eşit aralıklarla seçilir.
      if (girisler.length > AZAMI_GIRIS) { const adim = girisler.length / AZAMI_GIRIS; girisler = Array.from({ length: AZAMI_GIRIS }, (_, i) => girisler[Math.floor(i * adim)]); }
    }
    const tum = all.flatMap(ep => Object.keys(ep.nodes).filter(id => bitis(ep.nodes[id])).map(id => ep.ei + '/' + id));
    assert.deepEqual(tum.filter(x => !ulasilan.has(x)), [], 'oynanarak ulaşılamayan bitişler');
  });

  if (isSeason(w)) test(`${w.id}: sezon biçimi`, () => {
    for (const s of w.sezonlar) for (const b of s.bolumler) assert.ok(b.ad, 'bölüm adı yok');
  });
}

// Telefon mesajlaşma ekranı: `tel` yalnızca görsel bir alan; biçimi { ad: yazı, tur: 'grup' | 'dm' }.
test('tel alanı (telefon ekranı) doğru biçimde', () => {
  let sayi = 0;
  for (const w of HEPSI) for (const ep of episodesOf(w).filter(playable)) for (const [id, n] of Object.entries(ep.nodes)) {
    if (n.tel === undefined) continue;
    sayi++;
    const yer = `${w.id} / ${ep.no}. bölüm / ${id}`;
    assert.ok(n.tel && typeof n.tel === 'object' && !Array.isArray(n.tel), `${yer}: tel bir nesne olmalı`);
    assert.deepEqual(Object.keys(n.tel).filter(k => k !== 'ad' && k !== 'tur'), [], `${yer}: tel yalnızca ad ve tur alır`);
    assert.ok(typeof n.tel.ad === 'string' && n.tel.ad.trim().length > 0 && n.tel.ad.length <= 40, `${yer}: tel.ad boş olmayan kısa bir yazı olmalı`);
    assert.ok(n.tel.tur === 'grup' || n.tel.tur === 'dm', `${yer}: tel.tur 'grup' ya da 'dm' olmalı`);
    assert.ok(n.lines && n.lines.length, `${yer}: telefon ekranı satırı olan düğümde kullanılır`);
  }
  if (!SADECE && !EK.length) assert.ok(sayi > 0, 'hiçbir düğümde tel alanı yok');
});
