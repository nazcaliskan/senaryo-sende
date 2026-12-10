// 🎧 Sesli rozeti: bölüm dizini (src/audio/sesli_dizin.js) manifestlerle eşzamanlı mı.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sesliDizin } from '../scripts/sesli-dizin.mjs';
import { SESLI } from '../src/audio/sesli_dizin.js';
import { sesliMi } from '../src/audio/sesli.js';

test('sesli bölüm dizini manifestlerden üretilenle aynı (node scripts/sesli-dizin.mjs)', () => {
  assert.deepEqual(SESLI, sesliDizin());
  assert.ok(Object.keys(SESLI).length >= 14, 'en az 14 hikâyenin 1. bölümü seslendirildi');
});

test('sesliMi: seslendirilmiş bölüm true, diğerleri false', () => {
  assert.equal(sesliMi('yali', 0), true);
  assert.equal(sesliMi('yali', 5), false);
  assert.equal(sesliMi('yok', 0), false);
  assert.equal(sesliMi({ id: 'masa' }, 0), true);
});
