// Bölüm akışı yardımcıları: karar önemi, "Önceki bölümde" seçimi, ilk anlatı cümlesi, bölüm sonu farkı.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kararAgirligi, onemliKarar, enOnemliler, ilkAnlati, bolumFarki, yolBayraklari } from '../src/engine/onem.js';
import { saves } from '../src/engine/progress.js';
import { beginEpisode, completeEpisode, bolumBasi } from '../src/engine/sezon.js';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';

const W = {
  id: 'akis_deneme', ad: 'Deneme', tur: 'Dram', guven: { kenan: 2 },
  cast: { kenan: { ad: 'Kenan', renk: 0 } },
  iliskiler: { kenan: { ad: 'Kenan', tur: 'guven' } },
  deliller: { kimlik: { ad: 'Kimlik kartı' }, mektup: { ad: 'Mektup' } },
  sezonlar: [{ bolumler: [
    { ad: 'Bir', start: 'r', nodes: {
      r: { route: [['gizli', 'b'], ['', 'a']] },
      a: { lines: [['*', 'Sabah. Boğaz sisli. Kapı çalıyor ve kimse açmıyor; evde yalnızsın.'], ['kenan', 'Merhaba.']], choices: [{ t: 'Aç', to: 'son', set: 'gizli' }, { t: 'Bekle', to: 'son', set: 'bekle', guven: { kenan: -2 } }] },
      b: { lines: [['*', 'Başka bir yol.']], next: 'son' },
      son: { son: true, lines: [['*', 'Son.']], gelecek: 'Gelecek bölümde: duman.' } } },
    { ad: 'İki', start: 'a', nodes: { a: { lines: [['*', 'İkinci.']], next: 'e' }, e: { end: 'klasik', ad: 'Bitti', t: '.' } } }
  ] }]
};

test('karar ağırlığı: yolu değiştiren bayrak ve büyük güven etkisi önemlidir', () => {
  assert.ok(yolBayraklari(W).has('gizli'));
  assert.equal(kararAgirligi(W, { set: 'bekle', guven: { kenan: 1 } }), 1);
  assert.ok(!onemliKarar(W, { set: 'bekle', guven: { kenan: 1 } }), 'tek bayrak + küçük güven sıradan');
  assert.ok(onemliKarar(W, { set: 'gizli' }), 'route koşulundaki bayrak');
  assert.ok(onemliKarar(W, { set: 'bekle', guven: { kenan: -2 } }), 'büyük güven değişimi');
  assert.ok(onemliKarar(W, { set: ['x', 'y'], guven: { kenan: 1 } }), 'birden çok bayrak');
  assert.equal(kararAgirligi(W, ['Dizi biçimi', 'a']), 0);
});

test('önceki bölüm özeti: en ağır üç karar, oynandığı sırayla', () => {
  const k = [{ t: 'A', o: 0 }, { t: 'B', o: 3 }, { t: 'C', o: 1 }, { t: 'D', o: 2 }, { t: 'E' }];
  assert.deepEqual(enOnemliler(k, 3).map(x => x.t), ['B', 'C', 'D']);
  assert.deepEqual(enOnemliler([{ t: 'A' }, { t: 'B' }, { t: 'C' }, { t: 'D' }], 2).map(x => x.t), ['C', 'D'], 'eşitlikte sonrakiler');
  assert.deepEqual(enOnemliler(null), []);
});

test('ilk anlatı cümlesi: route izlenir, bir iki cümle alınır', () => {
  const ep = episodesOf(W)[0];
  assert.equal(ilkAnlati(ep), 'Sabah. Boğaz sisli. Kapı çalıyor ve kimse açmıyor; evde yalnızsın.');
  assert.equal(ilkAnlati(ep, new Set(['gizli'])), 'Başka bir yol.');
  for (const w of WORLDS) for (const e of episodesOf(w)) if (e.nodes) {
    const t = ilkAnlati(e); assert.ok(t.length > 0 && t.length <= 190, w.id + ' ' + e.no + ': ' + t);
  }
});

test('bölüm sonu farkı: değişen güven ve yeni deliller', () => {
  delete saves[W.id];
  beginEpisode(W, 0, 'yeni');
  const basla = bolumBasi(W, 0);
  assert.deepEqual(basla, { f: [], g: { kenan: 2 } });
  const f = new Set(['bekle', 'delil_kimlik']), g = { kenan: 0 };
  completeEpisode(W, 0, f, g, [{ t: 'Bekle', o: 2 }]);
  assert.deepEqual(bolumBasi(W, 0), basla, 'bölüm bitince başlangıç durumu korunur');
  const fark = bolumFarki(W, bolumBasi(W, 0), f, g);
  assert.deepEqual(fark.iliski, [{ k: 'kenan', ad: 'Kenan', tur: 'guven', once: 2, simdi: 0 }]);
  assert.deepEqual(fark.deliller, [{ k: 'kimlik', ad: 'Kimlik kartı' }]);
  const b = beginEpisode(W, 1, 'devam');
  assert.deepEqual(b.oncekiTum.map(x => x.t), ['Bekle']);
  assert.deepEqual(bolumFarki(W, null, new Set(), {}), { iliski: [], deliller: [] });
  delete saves[W.id];
});
