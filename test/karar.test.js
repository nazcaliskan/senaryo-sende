// Büyük kararlar (buyuk) ve "Senin hikâyen" son ekranı: biçim denetimi, kayıt ve son ekranı verisi.
// Ayrıntı: src/engine/karar.js, docs/YAZIM_REHBERI.md (Veri biçimi).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { WORLDS } from '../src/stories/index.js';
import { buyukMu, kararKaydi, hikayeKararlari, sonEkrani, sonIpucu, soruOf, buyukHatalari, buyukSayim, buyukKullaniyor, TUR_IPUCU } from '../src/engine/karar.js';
import { kararAgirligi, ONEM_ESIK } from '../src/engine/onem.js';
import { saves } from '../src/engine/progress.js';
import { beginEpisode, completeEpisode, finishSeason } from '../src/engine/sezon.js';

const EK = (process.env.EK_HIKAYE || '').split(',').filter(Boolean);
const ekler = await Promise.all(EK.map(p => import(pathToFileURL(path.resolve(p)).href).then(m => m.default)));
const HEPSI = [...WORLDS.filter(w => !ekler.some(e => e.id === w.id)), ...ekler];

// ------------------------------------------------------------------ hikâyelerin denetimi

for (const w of HEPSI) {
  test(`${w.id}: büyük kararlar (buyuk) doğru biçimde: boş olmayan metin ve kalıcı bayrak (set)`, () => {
    const h = buyukHatalari(w);
    assert.deepEqual(h, [], h.join('\n'));
  });
}

// Yumuşak sayım: yalnızca buyuk kullanan hikâyeler. Bir bölümde büyük karar varsa en az iki tane olmalı; hiç olmayan
// bölüm "henüz yeniden yazılmadı" sayılır ve yalnızca not edilir (BUYUK_SIKI=1 ile o da hata olur).
for (const w of HEPSI.filter(buyukKullaniyor)) {
  test(`${w.id}: büyük karar kullanan bölümlerde en az 2 büyük karar düğümü (yumuşak sayım)`, t => {
    const sayim = buyukSayim(w), eksik = [], bos = [];
    for (const x of sayim) { if (x.sayi === 1) eksik.push(`${x.no}. bölüm: 1 büyük karar`); if (x.sayi === 0) bos.push(x.no); }
    if (bos.length) t.diagnostic(`${w.id}: büyük kararı olmayan bölümler: ${bos.join(', ')}`);
    if (process.env.BUYUK_SIKI === '1') for (const no of bos) eksik.push(`${no}. bölüm: büyük karar yok`);
    assert.deepEqual(eksik, [], eksik.join('\n'));
  });
}

// ------------------------------------------------------------------ doğrulayıcının kendisi

const W = {
  id: 'karar_deneme', ad: 'Deneme', tur: 'Dram', guven: {},
  cast: { deniz: { ad: 'Deniz', renk: 0 } },
  sonlar: { s_b: { end: 'karanlik', ad: 'Yalnız', t: '.', ipucu: 'Deniz’e sırtını dönersen.' } },
  sezonlar: [{ bolumler: [
    { ad: 'Bir', start: 'a', nodes: {
      a: { lines: [['*', 'Kapı çalıyor.'], ['deniz', 'Açacak mısın?']],
        choices: [{ t: 'Aç', to: 'b', set: 'k1_kapi_ac', buyuk: 'Deniz bunu unutmayacak.' }, { t: 'Açma', to: 'b', set: 'k1_kapi_acma', buyuk: 'Deniz kapının önünde kaldı.' }] },
      b: { lines: [['*', 'Sabah.']], choices: [{ t: 'Çay koy', to: 'son' }, { t: 'Kahve', to: 'son', set: 'kahve' }] },
      son: { son: true, lines: [['*', 'Son.']], gelecek: 'Gelecek bölümde: duman.' } } },
    { ad: 'İki', start: 'a', nodes: {
      a: { lines: [['*', 'Mektup.']], choices: [{ t: 'Yak', to: 'e', set: 'k2_mektup_yak', buyuk: 'Mektup artık yok.' }, { t: 'Sakla', to: 'f', set: 'k2_mektup_sakla', buyuk: 'Mektup cebinde.' }] },
      e: { end: 'klasik', ad: 'Kül', t: '.', ipucu: 'Geçmişi yakarsan.' },
      f: { end: 'buruk', ad: 'Mektup', t: '.' },
      s_b: { end: 'karanlik', ad: 'Yalnız', t: '.' } } }
  ] }]
};

test('buyuk doğrulayıcı: boş metin ve bayraksız büyük karar yakalanır', () => {
  assert.deepEqual(buyukHatalari(W), []);
  const kotu = { id: 'kotu', ad: 'K', start: 'a', nodes: { a: { lines: [['*', '.']], choices: [
    { t: 'Boş', to: 'e', set: 'x', buyuk: '  ' }, { t: 'Bayraksız', to: 'e', buyuk: 'Bir şey oldu.' }, { t: 'Sayı', to: 'e', set: 'y', buyuk: 3 }] },
    e: { end: 'klasik', ad: 'E', t: '.' } } };
  const h = buyukHatalari(kotu);
  assert.equal(h.length, 3, h.join('\n'));
  assert.ok(h.some(x => /set/.test(x) && /Bayraksız/.test(x)));
  assert.ok(!buyukMu({ buyuk: '' }) && !buyukMu({}) && buyukMu({ buyuk: 'Evet.' }));
});

test('buyuk sayımı: bölüm başına büyük karar düğümü', () => {
  assert.deepEqual(buyukSayim(W).map(x => x.sayi), [1, 1]);
  assert.ok(buyukKullaniyor(W));
  assert.ok(!buyukKullaniyor({ id: 'x', ad: 'x', start: 'a', nodes: { a: { end: 'klasik', ad: 'a', t: '.' } } }));
});

test('büyük karar ağırlığı önem eşiğini geçer', () => {
  assert.ok(kararAgirligi(W, { set: 'k1_kapi_ac', buyuk: 'Deniz bunu unutmayacak.' }) >= ONEM_ESIK);
  assert.equal(kararAgirligi(W, { set: 'kahve' }), 0);
});

// ------------------------------------------------------------------ kayıt

test('karar kaydı: büyük kararda hikâye, bölüm, düğüm, soru ve cümle saklanır; sıradanda eski biçim', () => {
  const c = W.sezonlar[0].bolumler[0].nodes.a.choices[0];
  const k = kararKaydi({ c, metin: 'Aç', agirlik: 2, w: W, ei: 0, dugum: 'a', soru: soruOf(W.sezonlar[0].bolumler[0].nodes.a.lines), fmt: s => s.replace('{ad}', 'Ece') });
  assert.deepEqual(k, { t: 'Aç', not: '', o: 2, buyuk: 'Deniz bunu unutmayacak.', ei: 0, hikaye: 'karar_deneme', dugum: 'a', soru: 'Açacak mısın?' });
  assert.deepEqual(kararKaydi({ c: { t: 'Çay', to: 'x', toast: 'Not' }, metin: 'Çay', agirlik: 0 }), { t: 'Çay', not: 'Not', o: 0 });
  assert.equal(kararKaydi({ c: { buyuk: '{ad} kaldı.', set: 'x' }, metin: 'x', fmt: s => s.replace('{ad}', 'Ece') }).buyuk, 'Ece kaldı.');
  assert.equal(soruOf([['*', 'Sabah oldu.']]), '');
  assert.equal(soruOf([['deniz', '“Gelecek misin?”']]), '“Gelecek misin?”');
});

test('büyük kararlar sezon kaydında bölüm sırasıyla toplanır; eski kayıtlar bozulmaz', () => {
  delete saves[W.id];
  beginEpisode(W, 0, 'yeni');
  const k1 = [kararKaydi({ c: { t: 'Çay koy' }, metin: 'Çay koy' }), kararKaydi({ c: W.sezonlar[0].bolumler[0].nodes.a.choices[1], metin: 'Açma', w: W, ei: 0, dugum: 'a' })];
  completeEpisode(W, 0, ['k1_kapi_acma'], {}, k1);
  beginEpisode(W, 1, 'yeni');
  const k2 = [kararKaydi({ c: W.sezonlar[0].bolumler[1].nodes.a.choices[1], metin: 'Sakla', w: W, ei: 1, dugum: 'a' })];
  finishSeason(W, 1, k2);
  const liste = hikayeKararlari(W, saves[W.id]);
  assert.deepEqual(liste.map(x => [x.no, x.t, x.buyuk]), [[1, 'Açma', 'Deniz kapının önünde kaldı.'], [2, 'Sakla', 'Mektup cebinde.']]);
  assert.equal(liste[0].bolum, 'Bir');
  // Oynanan bölümün kararları (S.k) kayıttakinin yerine geçer.
  assert.deepEqual(hikayeKararlari(W, saves[W.id], [], 1).map(x => x.no), [1]);
  // Eski kayıt: kararlar { t, not } biçiminde, buyuk yok
  assert.deepEqual(hikayeKararlari(W, { b: 1, kararlar: { 0: [{ t: 'Eski', not: '' }] } }), []);
  assert.deepEqual(hikayeKararlari(W, null), []);
  assert.deepEqual(hikayeKararlari(W, {}), []);
  // Kısa hikâye: kayıttaki k ya da oynanan liste
  const kisa = { id: 'kisa', ad: 'Kısa', start: 'a', nodes: { a: { end: 'klasik', ad: 'A', t: '.' } } };
  assert.deepEqual(hikayeKararlari(kisa, { n: 'a', f: [], k: [{ t: 'X', buyuk: 'Y.' }] }).map(x => x.buyuk), ['Y.']);
  assert.deepEqual(hikayeKararlari(kisa, { n: 'a', f: [] }), []);
  delete saves[W.id];
});

// ------------------------------------------------------------------ son ekranı

test('son ekranı: ulaşılan son, kilitli sonlar ve ipuçları, yüzde', () => {
  const v = sonEkrani(W, ['1/f'], '1/e');
  assert.deepEqual(v.sonlar.map(s => [s.key, s.bulundu, s.bu]), [['1/e', true, true], ['1/f', true, false], ['s_b', false, false]]);
  assert.equal(v.bulunan, 2); assert.equal(v.toplam, 3); assert.equal(v.yuzde, 67);
  const kilitli = v.sonlar.find(s => s.key === 's_b');
  assert.equal(kilitli.ipucu, 'Deniz’e sırtını dönersen.', 'sonlar sözlüğündeki ipucu');
  assert.equal(v.sonlar[0].ipucu, '', 'bulunan sonun ipucu gösterilmez');
  // ipucu yoksa türüne göre belirsiz bir cümle
  assert.equal(sonIpucu(W, { id: 'f', node: W.sezonlar[0].bolumler[1].nodes.f }), TUR_IPUCU.buruk);
  assert.equal(sonEkrani(W, [], null).yuzde, 0);
  assert.equal(sonEkrani({ id: 'bos', ad: 'b', start: 'a', nodes: { a: { lines: [] } } }, [], null).yuzde, 0);
});

test('hikâyelerin son ipuçları (varsa) boş olmayan metin', () => {
  for (const w of HEPSI) for (const s of sonEkrani(w, [], null).sonlar) assert.ok(typeof s.ipucu === 'string' && s.ipucu.length > 3, `${w.id} / ${s.key}`);
});
