// Hikâye grafiği testleri: her hikâyede her düğüm bir sona ulaşmalı, hiçbir yol çıkmaza girmemeli.
// Çalıştırma: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS } from '../src/stories/index.js';
import { edges, normChoice } from '../src/engine/graph.js';
import { SETS } from '../src/scene/sets/index.js';
import { MOODS } from '../src/scene/moods.js';
import { N } from '../src/stories/_ortak.js';

const condOk = (flags, c) => !c || (c[0] === '!' ? !flags.has(c.slice(1)) : flags.has(c));
const isEnd = n => !!n.end;

test('altı hikâye yüklü', () => {
  assert.deepEqual(WORLDS.map(w => w.id), ['yali', 'ekip', 'fal', 'racon', 'masa', 'gece']);
});

for (const w of WORLDS) {
  test(`${w.id}: başlangıç ve bütün hedefler var`, () => {
    assert.ok(w.nodes[w.start], 'start düğümü yok');
    for (const [id, n] of Object.entries(w.nodes)) {
      for (const to of edges(n)) assert.ok(w.nodes[to], `${id} -> ${to} düğümü yok`);
      if (!isEnd(n)) assert.ok(n.route || n.next || (n.choices && n.choices.length), `${id} çıkmaz: next/choices/route yok`);
      if (n.route) assert.ok(n.route.some(r => !r[0]), `${id}: route'ta varsayılan ('') dal yok`);
    }
  });

  test(`${w.id}: karakterler, mekânlar ve ruh hâlleri tanımlı`, () => {
    const sets = new Set(Object.keys(SETS));
    assert.ok(sets.has(w.set), `hikâye mekânı ${w.set} yok`);
    for (const [id, n] of Object.entries(w.nodes)) {
      if (n.set) assert.ok(sets.has(n.set), `${id}: mekân ${n.set} yok`);
      if (n.mood && n.mood !== 'normal') assert.ok(MOODS[n.mood], `${id}: mood ${n.mood} yok`);
      for (const k of n.on || []) assert.ok(w.cast[k.split('?')[0]], `${id}: sahnedeki ${k} cast'ta yok`);
      for (const l of n.lines || []) assert.ok(l[0] === N || w.cast[l[0]], `${id}: konuşan ${l[0]} cast'ta yok`);
      if (n.end) assert.ok(n.ad && n.t, `${id}: sonun adı ya da metni yok`);
    }
  });

  test(`${w.id}: her düğüm bir sona ulaşabiliyor`, () => {
    // Sonlardan geriye doğru arama.
    const back = {};
    for (const [id, n] of Object.entries(w.nodes)) for (const to of edges(n)) (back[to] = back[to] || []).push(id);
    const ok = new Set(Object.keys(w.nodes).filter(id => isEnd(w.nodes[id])));
    const q = [...ok];
    while (q.length) { const id = q.pop(); for (const p of back[id] || []) if (!ok.has(p)) { ok.add(p); q.push(p); } }
    const stuck = Object.keys(w.nodes).filter(id => !ok.has(id));
    assert.deepEqual(stuck, [], 'sona ulaşamayan düğümler');
  });

  test(`${w.id}: bayraklarla oynanan her karar dizisi bir sonda bitiyor`, () => {
    // Oyunu motorun kurallarıyla (bayraklar, koşullu kararlar, route) bütün yollarda oynar.
    let paths = 0;
    const ends = new Set();
    const walk = (id, flags, depth, trail) => {
      assert.ok(depth < 200, `sonsuz döngü: ${trail.join(' > ')}`);
      let n = w.nodes[id];
      while (n.route) { const r = n.route.find(r => condOk(flags, r[0])); assert.ok(r, `${id}: route eşleşmedi`); id = r[1]; n = w.nodes[id]; }
      if (isEnd(n)) { paths++; ends.add(id); return; }
      if (!n.choices) { walk(n.next, flags, depth + 1, [...trail, id]); return; }
      const cs = n.choices.map(normChoice).filter(c => condOk(flags, c.if));
      assert.ok(cs.length > 0, `${id}: gösterilecek karar yok`);
      for (const c of cs) { const f = new Set(flags); if (c.set) f.add(c.set); walk(c.to, f, depth + 1, [...trail, id]); }
    };
    walk(w.start, new Set(), 0, []);
    assert.ok(paths > 0);
    const all = Object.keys(w.nodes).filter(id => isEnd(w.nodes[id]));
    assert.deepEqual([...ends].sort(), all.sort(), 'oynanarak ulaşılamayan sonlar var');
  });
}
