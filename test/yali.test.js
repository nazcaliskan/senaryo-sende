// Yalı mı Yâr mı? (yali): 1. bölümden 2. bölüme geçiş ve 2. bölümdeki karar birleşimleri.
import { test as asil } from 'node:test';
const test = (ad, f) => asil(ad, { skip: !!process.env.SADECE_HIKAYE && process.env.SADECE_HIKAYE !== 'yali' }, f);
import assert from 'node:assert/strict';
import yali from '../src/stories/yali/index.js';
import { sonlar } from '../src/stories/yali/sonlar.js';
import { episodesOf, allEnds } from '../src/engine/episodes.js';
import { playEpisode, stateKey } from '../src/engine/sim.js';
import { evalCond } from '../src/engine/rules.js';

const [b1, b2] = episodesOf(yali);
const bir = (f, list) => list.filter(x => f.has(x));

test('1. bölüm sandık açılıp Kenan merdivende belirince biter; sonu yok', () => {
  assert.equal(b1.ad, 'Boş Sandalye'); assert.equal(b2.ad, 'Söz Verilmişti');
  const ids = Object.keys(b1.nodes);
  assert.ok(ids.every(id => !b1.nodes[id].end), '1. bölümde end düğümü kalmamalı');
  const son = ids.filter(id => b1.nodes[id].son);
  assert.deepEqual(son, ['b3b']);
  const lines = b1.nodes.b3b.lines.map(l => l[1]).join(' ');
  assert.match(lines, /Hatice benim kızımdır/); assert.match(lines, /Merdivenlerde bir gölge beliriyor\. Kenan/);
  assert.ok(b1.nodes.b3b.gelecek);
});

test('demir kapı sandığa döner ve demir_kapi bayrağını koyar', () => {
  const c = b1.nodes.b3.choices.find(c => c.set === 'demir_kapi');
  assert.ok(c); assert.equal(b1.nodes[c.to].next, 'b3b');
  const { out } = playEpisode(b1, { f: new Set(), g: {} });
  assert.equal(out.length, 768, '1. bölümde 2 x 2 x 2 x 2 x (2 + 1) x 2 x 2 x 2 x 2 karar dizisi (b1f yalnızca zarf açıkken)');
  assert.ok(out.every(o => o.tip === 'son' && o.id === 'b3b'));
  assert.equal(out.filter(o => o.f.has('demir_kapi')).length, 384);
});

test('altı son sonlar.js içinde, koleksiyonda düz anahtarlarla duruyor (eski kayıtlar korunur)', () => {
  const alti = ['s_deniz', 's_hala', 's_imza', 's_kalfa', 's_kuller', 's_varis'];
  assert.deepEqual(Object.keys(sonlar).sort(), alti);
  assert.deepEqual(allEnds(yali).map(e => e.key).sort(), alti);
  assert.ok(allEnds(yali).every(e => e.ep && e.ep.no === 10), 'bütün sonlar 10. bölümde');
  assert.equal(sonlar.s_deniz.odul.aks, 'kaptan');
});

test('2. bölüm: yeni mekân ve karakterler', () => {
  assert.ok(b2.cast.nevzat && b2.cast.doktor, 'nevzat ve doktor cast\'ta');
  assert.ok(b2.cast.kenan && b2.cast.hatice, 'hikâyenin karakterleri de bölümde');
  assert.ok(Object.values(b2.nodes).some(n => n.set === 'hastane'));
});

test('1 -> 2 geçişi: her çıkış durumunda 3 x 2 x 3 x 2 x 2 x 2 x 4 x 2 birleşimin hepsi bölüm sonuna ulaşır', () => {
  const cikis = new Map();
  for (const o of playEpisode(b1, { f: new Set(), g: Object.assign({}, yali.guven) }).out) cikis.set(stateKey(o), o);
  assert.ok(cikis.size >= 8);
  for (const giris of cikis.values()) {
    const { out, err } = playEpisode(b2, giris);
    assert.deepEqual(err, []);
    assert.equal(out.length, 1152, 'k1 x k2b x k3 x (k5d | k5e) x k5c x k5m x k6 (k6c yalnızca nevzat_sordu ile) x k7 = 3 x 2 x 3 x 2 x 2 x 2 x (1 + 1 + 2) x 2');
    const birlesim = new Set();
    for (const o of out) {
      assert.equal(o.tip, 'son'); assert.equal(o.id, 'k8');
      // 1. bölümün bayrakları korunur
      for (const f of giris.f) assert.ok(o.f.has(f), f + ' kayboldu');
      // kâğıt ve "kim duydu" bayraklarından tam birer tane
      assert.equal(bir(o.f, ['kagit_sende', 'kagit_haticede', 'kagit_kul']).length, 1);
      assert.equal(bir(o.f, ['duydu_sen', 'duydu_hatice', 'duydu_kenan']).length, 1);
      assert.equal(bir(o.f, ['nevzat_red', 'nevzat_oyala', 'nevzat_sordu']).length, 1);
      // Selim'e inanıldıysa hastaneye gelir, kovulduysa mesaj atar
      // doktorun konuştuğu k4 atlanmaz (satırı olan route düğümü)
      assert.ok(o.yol.indexOf('k4') >= 0 && o.yol.indexOf('k4') < o.yol.indexOf(giris.f.has('selim') ? 'k5a' : 'k5b'));
      assert.ok(o.yol.includes(giris.f.has('selim') ? 'k5a' : 'k5b'));
      for (const k in o.g) assert.ok(o.g[k] >= 0 && o.g[k] <= 5, k + ' güveni 0-5 dışında');
      birlesim.add(o.yol.filter(s => s.includes('#')).join(' '));
    }
    assert.equal(birlesim.size, 1152, 'birleşimler birbirinden farklı');
  }
});

test('2. bölümün güven etkileri', () => {
  const { out } = playEpisode(b2, { f: new Set(), g: { kenan: 2, hatice: 2, muzeyyen: 2 } });
  const kul = out.find(o => o.f.has('kagit_kul') && o.f.has('duydu_kenan') && !o.f.has('anahtar'));
  assert.equal(kul.g.kenan, 5); assert.equal(kul.g.hatice, 1);   // +2+1 / -2+1 (anahtarı bırakmak)
  const hat = out.find(o => o.f.has('kagit_haticede') && o.f.has('duydu_hatice') && !o.f.has('anahtar'));
  assert.equal(hat.g.hatice, 5);
  assert.ok(evalCond('hatice>=5', hat.f, hat.g));
});
