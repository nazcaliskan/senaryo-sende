// 2D çizim karakterler: kadro eşlemesi, SVG üretimi ve ifade tahmini.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { kadroEsle, profildenEski, hikayeEsle, hikayeKadrosu, bolumEsle } from '../src/karakter2d/eslem.js';
import { agizSekli, agizBilgi, AGIZ } from '../src/karakter2d/konusma.js';
import { karakterSVG } from '../src/karakter2d/ciz.js';
import { ifadeTahmin, anlaticiIfade, IFADE_ADLARI } from '../src/karakter2d/ifade.js';
import { SAC_KADIN, SAC_ERKEK } from '../src/karakter2d/sac.js';
import { KIYAFETLER } from '../src/karakter2d/govde.js';

const tekrarId = svg => { const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(m => m[1]); return ids.filter((v, i) => ids.indexOf(v) !== i); };

test('her hikâyenin her karakteri geçerli 2D parametrelere eşlenir ve çizilir', () => {
  for (const w of WORLDS) {
    const cast = {}; for (const ep of episodesOf(w)) Object.assign(cast, ep.cast || {}); Object.assign(cast, w.cast || {});
    const m = kadroEsle(cast, w.id);
    for (const [k, p] of Object.entries(m)) {
      assert.ok(['k', 'e'].includes(p.cins), w.id + '.' + k);
      assert.ok((p.cins === 'k' ? SAC_KADIN : SAC_ERKEK)[p.sac], w.id + '.' + k + ' saç: ' + p.sac);
      assert.ok(KIYAFETLER[p.kiyafet], w.id + '.' + k + ' kıyafet: ' + p.kiyafet);
      const svg = karakterSVG(p, { ifade: 'gulumse' });
      assert.match(svg, /^<svg [^>]*viewBox/);
      assert.deepEqual(tekrarId(svg), [], w.id + '.' + k + ' yinelenen id');
      assert.ok(!/NaN|undefined/.test(svg), w.id + '.' + k + ' bozuk sayı');
    }
  }
});

test('aynı kadroda aynı cinsiyetteki gençler birbirinden ayırt edilir (saç modeli ya da rengi farklı)', () => {
  const yali = WORLDS.find(w => w.id === 'yali'), cast = {};
  for (const ep of episodesOf(yali)) Object.assign(cast, ep.cast || {});
  const m = Object.values(kadroEsle(cast, 'yali')).filter(p => p.yas !== 'yasli');
  for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) {
    const a = m[i], b = m[j];
    if (a.cins === b.cins && a.yas === b.yas) assert.ok(a.sac !== b.sac || a.sacRenk !== b.sacRenk || a.kiyafet !== b.kiyafet);
  }
});

test('bütün ifadeler ve saç modelleri çizilir', () => {
  for (const ifade of IFADE_ADLARI) assert.deepEqual(tekrarId(karakterSVG({ cins: 'k' }, { ifade })), []);
  for (const sac of Object.keys(SAC_KADIN)) assert.ok(!/NaN/.test(karakterSVG({ cins: 'k', sac })), sac);
  for (const sac of Object.keys(SAC_ERKEK)) assert.ok(!/NaN/.test(karakterSVG({ cins: 'e', sac })), sac);
  for (const kiyafet of Object.keys(KIYAFETLER)) for (const poz of ['serbest', 'bel', 'onde']) assert.ok(!/NaN/.test(karakterSVG({ cins: 'e', kiyafet, poz })), kiyafet + '/' + poz);
});

test('satırdan ifade tahmini', () => {
  assert.equal(ifadeTahmin('Hahaha, olmaz öyle şey!'), 'kahkaha');
  assert.equal(ifadeTahmin('Defol buradan! Yeter artık!'), 'kizgin');
  assert.equal(ifadeTahmin('Gözleri doldu, sustu.'), 'uzgun');
  assert.equal(ifadeTahmin('Ne?! Nasıl yani?'), 'saskin');
  assert.equal(ifadeTahmin('Hoş geldin canım.'), 'gulumse');
  assert.equal(ifadeTahmin('Bir şey diyeceğim.'), 'notr');
  assert.equal(ifadeTahmin('Bir şey diyeceğim.', 'gergin'), 'endiseli');
  assert.deepEqual(anlaticiIfade('Kenan gülümsüyor. Hatice susuyor.', { kenan: 'Kenan', hatice: 'Hatice Kalfa' }), { kenan: 'gulumse' });
});

test('eski (3D) oyuncu profili 2D parametrelere bozulmadan eşlenir', () => {
  const p = profildenEski({ ad: 'Can', hitap: 'b', sac: 0x1c1410, renk: 0x2f5fa8, ten: 0xc48a5c, sacModel: 'kisa', sakal: true, yas: 0.2, ruj: 0, far: 0, allik: 1, kas: 2 });
  assert.equal(p.cins, 'e'); assert.equal(p.sakal, 'sakal'); assert.equal(p.ten, '#c48a5c'); assert.equal(p.kasTip, 'kalin');
  assert.ok(!/NaN/.test(karakterSVG(p)));
  const k = profildenEski({ ad: 'Nil', hitap: 'h', sacModel: 'cifttopuz' });
  assert.equal(k.cins, 'k'); assert.equal(k.sac, 'topuz');
});

test('bir karakterin görünüşü bütün bölümlerde aynı (hikâye id + karakter anahtarına göre deterministik)', () => {
  for (const w of WORLDS) {
    const ilk = {};
    for (const ep of episodesOf(w)) {
      const m = bolumEsle(w, ep.cast || {}, w.id);
      for (const k of Object.keys(ep.cast || {})) {
        assert.ok(m[k], w.id + ' bölüm ' + ep.no + ': ' + k + ' eşlenmedi');
        const p = JSON.stringify(m[k]);
        if (ilk[k]) assert.equal(p, ilk[k][1], `${w.id}.${k}: bölüm ${ilk[k][0]} ile bölüm ${ep.no} farklı görünüyor`);
        else ilk[k] = [ep.no, p];
      }
    }
    // kapak da aynı kaynaktan
    const h = hikayeEsle(w);
    for (const k in ilk) assert.equal(JSON.stringify(h[k]), ilk[k][1], w.id + '.' + k + ' kapak');
    // yeniden hesaplama (önbelleksiz) aynı sonucu verir; rastgelelik yok
    assert.deepEqual(JSON.parse(JSON.stringify(kadroEsle(hikayeKadrosu(w), w.id))), JSON.parse(JSON.stringify(h)), w.id + ' deterministik');
  }
});

test('bölüm kadrosunun sırası ya da içeriği görünüşü değiştirmez', () => {
  const yali = WORLDS.find(w => w.id === 'yali'), h = hikayeEsle(yali), anahtarlar = Object.keys(h).reverse();
  const ters = {}; for (const k of anahtarlar) ters[k] = hikayeKadrosu(yali)[k];
  const tek = bolumEsle(yali, { kenan: ters.kenan }, 'yali');
  assert.deepEqual(tek.kenan, h.kenan);
  const m = bolumEsle(yali, ters, 'yali');
  for (const k of anahtarlar) assert.deepEqual(m[k], h[k], k);
});

test('konuşma ağzı hecelere göre: a/e geniş, o/u yuvarlak, m/b/p ve noktalamada kapalı', () => {
  const t = 'Bu ev bizim, olmaz!';
  assert.equal(agizSekli(t, 0), AGIZ.KAPALI);     // B
  assert.equal(agizSekli(t, 1), AGIZ.YUVARLAK);   // u
  assert.equal(agizSekli(t, 3), AGIZ.GENIS);      // e
  assert.equal(agizSekli(t, 6), AGIZ.KAPALI);     // b
  assert.equal(agizSekli(t, 7), AGIZ.YARI);       // i
  assert.equal(agizSekli(t, 10), AGIZ.KAPALI);    // m
  assert.equal(agizSekli(t, 11), AGIZ.KAPALI);    // ,
  assert.equal(agizSekli(t, 13), AGIZ.YUVARLAK);  // o
  assert.equal(agizSekli(t, t.length - 1), AGIZ.KAPALI);   // !
  // heceler ayrı sayılır: an-ne
  assert.notEqual(agizBilgi('anne', 0).hece, agizBilgi('anne', 3).hece);
  assert.equal(agizBilgi('anne', 2).hece, agizBilgi('anne', 3).hece);
});

test('konuşma ağızları çizilir (beş ağız, yinelenen id yok)', () => {
  const svg = karakterSVG({ cins: 'e' }, { ifade: 'kahkaha' });
  for (let i = 0; i < 5; i++) assert.ok(svg.includes('k2-agiz-' + i), 'ağız ' + i);
  assert.deepEqual(tekrarId(svg), []);
});
