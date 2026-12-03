// Menü kategorileri: "Gündelik Hayat" kimlik listesiyle ve hikâyenin `kategori` alanıyla eşlenir.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kategorisi, KATEGORILER, GUNDELIK, GUNDELIK_IDLER } from '../src/ui/kategori.js';
import { WORLDS } from '../src/stories/index.js';

test('Gündelik Hayat filtresi var ve listelenen hikâyeler onda', () => {
  assert.ok(KATEGORILER.includes(GUNDELIK));
  for (const id of ['evarkadasi', 'ailegrubu', 'ilkmaas', 'oda214', 'maslak', 'kurye', 'donusum']) {
    assert.ok(GUNDELIK_IDLER.includes(id), id);
    assert.equal(kategorisi({ id })[0], GUNDELIK, id + ' kapakta Gündelik Hayat etiketi');
  }
  for (const w of WORLDS) if (GUNDELIK_IDLER.includes(w.id)) assert.ok(kategorisi(w).includes(GUNDELIK), w.id);
});

test('hikâyenin kategori alanı kullanılır; eski yazım normalleşir', () => {
  assert.deepEqual(kategorisi({ id: 'yeni1', kategori: 'Gündelik' }), [GUNDELIK]);
  assert.deepEqual(kategorisi({ id: 'yeni2', kategori: ['gizem', 'Romantik'] }), ['Gizem', 'Romantik']);
  assert.deepEqual(kategorisi({ id: 'kurye', kategori: 'Gerilim / Korku' }), [GUNDELIK, 'Gerilim / Korku']);
  assert.deepEqual(kategorisi({ id: 'bilinmeyen' }), [GUNDELIK]);
  assert.ok(!kategorisi({ id: 'yali' }).includes(GUNDELIK));
  for (const w of WORLDS) for (const k of kategorisi(w)) assert.ok(KATEGORILER.includes(k), w.id + ': ' + k);
});
