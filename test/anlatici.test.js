// Anlatıcı TTS metin hazırlığı: temizleme ve cümlelere bölme.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ttsTemizle, cumleler, okumaParcalari } from '../src/audio/anlatici.js';
import { ttsAyari } from '../src/audio/anlatici_sesleri.js';

test('emoji, tırnak, yer tutucu ve tireler temizlenir; kesme işareti korunur', () => {
  assert.equal(ttsTemizle('“Gel,” dedi Kenan’ın annesi 😊 — {ad} sustu...'), 'Gel, dedi Kenan\'ın annesi, sustu…');
});

test('cümle ortasında kesilmez: kısaltma, ondalık sayı, küçük harfle süren üç nokta', () => {
  assert.deepEqual(cumleler('Av. Selin geldi. Saat 3.15 idi… ve kimse yoktu. Sonra?'), ['Av. Selin geldi.', 'Saat 3.15 idi… ve kimse yoktu.', 'Sonra?']);
});

test('okuma parçaları cümle sonunda biter, kısa cümleler birleşir, uzun cümle virgülden bölünür', () => {
  assert.deepEqual(okumaParcalari('Kapı açıldı. İçeri girdin.'), ['Kapı açıldı. İçeri girdin.']);
  const uzun = 'Bir, iki, üç, dört, beş, altı, yedi, sekiz, dokuz, on, on bir, on iki, on üç, on dört, on beş, on altı, on yedi.';
  const p = okumaParcalari(uzun, 60);
  assert.ok(p.length > 1 && p.every(x => x.length <= 60)); assert.equal(p.join(' '), uzun);
});

test('hız türe göre: korku yavaş, komedi biraz hızlı', () => {
  assert.ok(ttsAyari({ id: 'gece', tur: 'Gerilim' }).rate < 0.9);
  assert.ok(ttsAyari({ id: 'masa', tur: 'Romantik komedi' }).rate > 1);
});
