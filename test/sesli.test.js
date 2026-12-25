// 🎧 Sesli rozeti: bölüm dizini (src/audio/sesli_dizin.js) manifestlerle eşzamanlı mı.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sesliDizin } from '../scripts/sesli-dizin.mjs';
import { SESLI } from '../src/audio/sesli_dizin.js';
import { sesliMi } from '../src/audio/sesli.js';

test('sesli bölüm dizini manifestlerden üretilenle aynı (node scripts/sesli-dizin.mjs)', () => {
  assert.deepEqual(SESLI, sesliDizin());
  // Sesli bölüm sayısı için sabit alt sınır yok: hikâyeler yeniden yazıldıkça eski ses kayıtları metne uymaz ve o bölüm
  // dizinden düşer (yeni ses ancak kullanıcı ElevenLabs'a onay verince üretilir). Dizin her zaman gerçek kapsamla aynı olmalı (üstteki satır).
});

test('sesliMi: seslendirilmiş bölüm true, diğerleri false', () => {
  const ilk = Object.keys(SESLI)[0];
  if (ilk) {
    const bol = Number(Object.keys(SESLI[ilk])[0] ?? 0);
    assert.equal(sesliMi(ilk, bol), true);
    assert.equal(sesliMi({ id: ilk }, bol), true);
  }
  assert.equal(sesliMi('yok', 0), false);
});
