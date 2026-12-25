// Motor kuralları: koşullar, güven ölçeri, sezon kaydı ve "günde bir bölüm" kilidi.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evalCond, applyChoice, GUVEN_VARSAYILAN } from '../src/engine/rules.js';
import { saves, ayar } from '../src/engine/progress.js';
import { status, beginEpisode, completeEpisode, saveAt, finishSeason, replayLosesProgress, nextMidnight } from '../src/engine/sezon.js';
import { playEpisode } from '../src/engine/sim.js';
import { endKey } from '../src/engine/episodes.js';

test('koşullar: bayrak, değil, güven karşılaştırmaları', () => {
  const f = new Set(['selim']), g = { hatice: 1, selim: 4 };
  assert.ok(evalCond('', f, g)); assert.ok(evalCond(undefined, f, g));
  assert.ok(evalCond('selim', f, g)); assert.ok(!evalCond('!selim', f, g)); assert.ok(evalCond('!acik', f, g));
  assert.ok(evalCond('selim>=3', f, g)); assert.ok(!evalCond('selim>=5', f, g));
  assert.ok(evalCond('hatice<2', f, g)); assert.ok(!evalCond('hatice>1', f, g));
  assert.ok(evalCond('hatice==1', f, g)); assert.ok(evalCond('hatice!=2', f, g)); assert.ok(evalCond('selim <= 4', f, g));
  assert.ok(evalCond(`kenan==${GUVEN_VARSAYILAN}`, f, g), 'değişmemiş ölçer varsayılan değerde');
});

test('güven 0-5 arasında kalır, bayrak konur', () => {
  const f = new Set(), g = {};
  applyChoice({ set: 'kagit_kul', guven: { kenan: +2, hatice: -2 } }, f, g);
  assert.ok(f.has('kagit_kul')); assert.equal(g.kenan, GUVEN_VARSAYILAN + 2); assert.equal(g.hatice, Math.max(0, GUVEN_VARSAYILAN - 2));
  for (let i = 0; i < 10; i++) applyChoice({ guven: { kenan: +1, hatice: -1 } }, f, g);
  assert.equal(g.kenan, 5); assert.equal(g.hatice, 0);
});

// Üç bölümlük deneme hikâyesi.
const bolum = (gelecek, extra = {}) => ({ start: 'a', nodes: {
  a: { lines: [['*', 'x']], choices: [{ t: 'İyi', to: 'b', guven: { kenan: +1 }, toast: 'Kenan gülümsedi.' }, { t: 'Kötü', to: 'b', set: 'kotu', guven: { kenan: -1 } }] },
  b: { route: [['kenan>=3', 'c'], ['', 'd']] },
  c: { lines: [['*', 'iyi']], next: 'e' }, d: { lines: [['*', 'kötü']], next: 'e' },
  e: { lines: [['*', 'son']], son: true, gelecek }, ...extra } });
const W = { id: 'deneme', ad: 'Deneme', tur: 't', set: 'yali', cast: {}, guven: { kenan: 2 },
  sezonlar: [{ bolumler: [{ ad: 'Bir', ...bolum('İki geliyor.') }, { ad: 'İki', ...bolum('Üç geliyor.') }, { ad: 'Üç' }] }] };
const ep0 = { ...W.sezonlar[0].bolumler[0], ei: 0 };

test('benzetim: güven koşulu dalı değiştirir', () => {
  const { out, err } = playEpisode(ep0, { f: new Set(), g: { kenan: 2 } });
  assert.deepEqual(err, []);
  assert.deepEqual(out.map(o => o.yol.join(' ')), ['a#0 c e', 'a#1 d e']);
  assert.ok(out[1].f.has('kotu')); assert.equal(out[0].g.kenan, 3);
});

test('sezon kaydı: bölüm sırası, önceki bölüm özeti, günlük kilit', () => {
  delete saves.deneme; ayar.gunluk = false;
  assert.equal(status(W, 0).tip, 'siradaki'); assert.equal(status(W, 1).tip, 'kilitli'); assert.equal(status(W, 2).tip, 'yakinda');
  let b = beginEpisode(W, 0, 'yeni');
  assert.deepEqual(b.g, { kenan: 2 }); assert.equal(b.onceki, null);
  saveAt(W, 0, 'c', new Set(['x']), { kenan: 3 }, [{ t: 'İyi', not: 'Kenan gülümsedi.' }]);
  assert.equal(status(W, 0).tip, 'devam');
  b = beginEpisode(W, 0, 'devam'); assert.equal(b.n, 'c'); assert.deepEqual(b.f, ['x']); assert.equal(b.g.kenan, 3);

  const now = new Date(2026, 10, 30, 21, 0).getTime();
  const k = [{ t: 'A', not: '' }, { t: 'B', not: 'b' }, { t: 'C', not: '' }, { t: 'D', not: 'd' }];
  completeEpisode(W, 0, new Set(['x']), { kenan: 3 }, k, now);
  assert.equal(status(W, 0).tip, 'oynandi'); assert.equal(status(W, 1).tip, 'siradaki');
  ayar.gunluk = true;
  const kilit = status(W, 1, now + 1000);
  assert.equal(kilit.tip, 'kilitli'); assert.equal(kilit.acilir, nextMidnight(now));
  assert.equal(status(W, 1, nextMidnight(now) + 1).tip, 'siradaki', 'ertesi gün açılır');
  ayar.gunluk = false;

  b = beginEpisode(W, 1, 'devam');
  assert.equal(b.n, null); assert.deepEqual(b.f, ['x']); assert.equal(b.g.kenan, 3, 'güven bölümden bölüme taşınır');
  assert.deepEqual(b.onceki.map(x => x.t), ['B', 'C', 'D'], 'önceki bölümün son üç kararı');

  completeEpisode(W, 1, new Set(['x', 'y']), { kenan: 4 }, [], now);
  assert.ok(replayLosesProgress(W, 0));
  b = beginEpisode(W, 0, 'yeni');
  assert.deepEqual(b.f, []); assert.equal(b.g.kenan, 2);
  assert.equal(status(W, 1).tip, 'kilitli', 'yeniden oynanan bölümden sonrası sıfırlanır');

  finishSeason(W, 0, []);
  assert.equal(status(W, 0).tip, 'oynandi');
  delete saves.deneme;
});

test('son anahtarları: ilk bölüm eski kayıtlarla uyumlu', () => {
  assert.equal(endKey(0, 's_hala'), 's_hala'); assert.equal(endKey(9, 'f1'), '9/f1');
});

test('koşul: & ile VE (bayrak, değil, ölçer birlikte)', async () => {
  const { evalCond } = await import('../src/engine/rules.js');
  const f = new Set(['a', 'b']);
  assert.equal(evalCond('a&b', f, {}), true);
  assert.equal(evalCond('a&!b', f, {}), false);
  assert.equal(evalCond('a & selim>=3', f, { selim: 4 }), true);
  assert.equal(evalCond('a&selim>=3', f, { selim: 1 }), false);
  const { usedFlags } = await import('../src/engine/sim.js');
  const u = usedFlags([{ nodes: { x: { lines: [['*', 't', 'p&!q&selim>=2']] } } }]);
  assert.deepEqual([...u].sort(), ['p', 'q']);
});
