// Altyazı akışı: satırın ekranda kalma süresi kelime sayısına ve hıza göre.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { okumaSuresi, kelimeSayisi, yazmaHizi, konusmaHizi, HIZLAR } from '../src/engine/altyazi.js';

test('kelime sayısı Türkçe harfleri ve kesme işaretini tanır', () => {
  assert.equal(kelimeSayisi('Kenan’ın gözleri şişmiş, İstanbul’a döndü.'), 5);
  assert.equal(kelimeSayisi(''), 0);
});

test('okuma süresi: uzun satır daha uzun, yavaş > normal > hızlı, sınırlar içinde', () => {
  const kisa = 'Evet.', uzun = 'Ablan Selin üç ay sonra evleniyor ve senin tek derdin bu yazı hiçbir olay çıkmadan, sessizce atlatmak.';
  for (const [h] of HIZLAR) { assert.ok(okumaSuresi(uzun, h) > okumaSuresi(kisa, h)); assert.ok(okumaSuresi(kisa, h) >= 1); assert.ok(okumaSuresi('a '.repeat(500), h) <= 11); }
  assert.ok(okumaSuresi(uzun, 'yavas') > okumaSuresi(uzun, 'normal') && okumaSuresi(uzun, 'normal') > okumaSuresi(uzun, 'hizli'));
  assert.equal(okumaSuresi(uzun, 'bilinmeyen'), okumaSuresi(uzun, 'normal'));
  assert.ok(yazmaHizi('hizli') > yazmaHizi('yavas'));
  // ağız, satır süresi bitmeden sözünü bitirir
  assert.ok(uzun.length / konusmaHizi(uzun, 'normal') < okumaSuresi(uzun, 'normal'));
});
