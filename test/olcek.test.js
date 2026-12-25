// Karakter tuvalinin ekran boyuna göre boyutlanması (src/scene/fotograf/olcek.js)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tuvalOlcu, dikdortgenOlc, resimAnahtari, seritOlcu, plakaOlcu, EN_COK_ORAN, ADIM, PAY } from '../src/scene/fotograf/olcek.js';

test('tuvalOlcu: ekranda gereken boy (piksel oranı x pay), adıma yukarı yuvarlanır, kaynağı aşmaz', () => {
  // iPhone 13 kadrajı, piksel oranı 1: yakın planda ~1060 CSS px
  const o = tuvalOlcu(1060, 1472, 2048, 1);
  assert.equal(o.h % ADIM, 0);
  assert.ok(o.h >= 1060 * PAY && o.h < 1060 * PAY + ADIM, 'boy ' + o.h);
  assert.equal(o.w, Math.round(1472 * o.h / 2048));
  assert.equal(o.k, o.h / 2048);
  // oran korunur
  assert.ok(Math.abs(o.w / o.h - 1472 / 2048) < 0.002);
});

test('tuvalOlcu: gereken boy kaynaktan büyükse kaynak olduğu gibi (k = 1)', () => {
  assert.deepEqual(tuvalOlcu(1060, 1472, 2048, 3), { w: 1472, h: 2048, k: 1 });   // iPhone 13 (3x) yakın plan
  assert.deepEqual(tuvalOlcu(1990, 1472, 2048, 1), { w: 1472, h: 2048, k: 1 });   // yuvarlanınca kaynağa eşit ya da büyük
  assert.deepEqual(tuvalOlcu(5000, 1472, 2048, 1), { w: 1472, h: 2048, k: 1 });
});

test('tuvalOlcu: piksel oranı en çok EN_COK_ORAN, en az 1 sayılır', () => {
  assert.equal(EN_COK_ORAN, 2);
  assert.deepEqual(tuvalOlcu(500, 1472, 2048, 3), tuvalOlcu(500, 1472, 2048, 2));
  assert.deepEqual(tuvalOlcu(500, 1472, 2048, 0.5), tuvalOlcu(500, 1472, 2048, 1));
  assert.deepEqual(tuvalOlcu(500, 1472, 2048, undefined), tuvalOlcu(500, 1472, 2048, 1));
  const iki = tuvalOlcu(500, 1472, 2048, 2);
  assert.ok(iki.h >= 1000 * PAY && iki.h <= 2048);
});

test('tuvalOlcu: ekranda gerekenden hiçbir zaman küçük değil (görüntü kalitesi düşmez)', () => {
  for (let e = 50; e <= 2100; e += 37) for (const dpr of [1, 1.5, 2, 2.625, 3]) {
    const o = tuvalOlcu(e, 1472, 2048, dpr), gerek = e * Math.min(2, dpr);
    assert.ok(o.h >= Math.min(2048, gerek), `${e} px x ${dpr}: ${o.h}`);
    assert.ok(o.h <= 2048 && o.w <= 1472 && o.k <= 1 && o.k > 0);
  }
});

test('tuvalOlcu: küçük pencere değişimi aynı boyu verir (yeniden çözme olmaz)', () => {
  assert.deepEqual(tuvalOlcu(1000, 1472, 2048, 1), tuvalOlcu(1010, 1472, 2048, 1));
});

test('tuvalOlcu: geçersiz girdide tutarlı', () => {
  const o = tuvalOlcu(0, 1472, 2048, 1);
  assert.ok(o.h >= 1 && o.w >= 1);
  assert.deepEqual(tuvalOlcu(NaN, 1472, 2048, 1), o);
});

test('dikdortgenOlc: kaynak dikdörtgenini tamamen kaplayan tam piksel dikdörtgeni, tuvalin içinde', () => {
  assert.deepEqual(dikdortgenOlc([532, 260, 484, 408], 1, 1472, 2048), [532, 260, 484, 408]);
  const k = 1088 / 2048, r = dikdortgenOlc([532, 260, 484, 408], k, 782, 1088);
  for (const v of r) assert.ok(Number.isInteger(v));
  assert.ok(r[0] <= 532 * k && r[1] <= 260 * k);
  assert.ok(r[0] + r[2] >= (532 + 484) * k && r[1] + r[3] >= (260 + 408) * k);
  assert.ok(r[2] <= 484 * k + 2 && r[3] <= 408 * k + 2);
  assert.deepEqual(dikdortgenOlc([-10, -10, 100, 100], 1, 50, 50), [0, 0, 50, 50]);
});

test('resimAnahtari: boy verilince adrese eklenir', () => {
  assert.equal(resimAnahtari('a.webp?v=1'), 'a.webp?v=1');
  assert.equal(resimAnahtari('a.webp?v=1', 0, 0), 'a.webp?v=1');
  assert.equal(resimAnahtari('a.webp?v=1', 782, 1088), 'a.webp?v=1#782x1088');
});

test('seritOlcu: şerit gövdeyle aynı oranda küçülür; küçültme yoksa kaynak boyu', () => {
  const d = [[532, 260, 484, 408], [636, 360, 272, 112], [624, 476, 296, 184], [624, 476, 296, 184]];
  assert.deepEqual(seritOlcu(d, 1), [0, 0]);
  assert.deepEqual(seritOlcu(d, undefined), [0, 0]);
  assert.deepEqual(seritOlcu(null, 0.5), [0, 0]);
  const k = 1152 / 2048, [w, h] = seritOlcu(d, k);
  assert.equal(w, Math.round(1348 * k)); assert.equal(h, Math.round(408 * k));   // 484 + 272 + 296 + 296 = 1348
});

test('plakaOlcu: Ken Burns payıyla ekranı kaplar; gerekmedikçe kaynak boyu', () => {
  // iPhone 13 dikey, piksel oranı 1: dikey plaka (888x1920) küçülür ama en büyük ölçekte bile ekranda gereken kadar
  const o = plakaOlcu(888, 1920, 390, 844, 1);
  const s0 = Math.max(390 / 888, 844 / 1920);
  assert.ok(o.k < 1 && o.h >= 1920 * s0 * 1.5 && o.w >= 888 * s0 * 1.5, JSON.stringify(o));
  // 3x ekranda kaynak boyu
  assert.deepEqual(plakaOlcu(888, 1920, 390, 844, 3), { w: 888, h: 1920, k: 1 });
  // dikey ekranda geniş (yatay) plaka: zaten ekrandan büyük ölçekte çizilir, kaynak boyu
  assert.equal(plakaOlcu(1920, 1080, 390, 844, 1).k, 1);
  // masaüstü 1440x900, 1x: yatay plaka kaynak boyu (pay x ölçek > 1)
  assert.equal(plakaOlcu(1920, 1080, 1440, 900, 1).k, 1);
});

// Şerit küçültülerek çözülür (seritOlcu): karelerin birbirine değen kenarları saydam olmalı, yoksa komşu karenin kenarı
// sızar. Birkaç karakterin şeridinde kare sınırlarındaki sütunlar denetlenir.
test('ifade şeritlerinde kare sınırları saydam (küçültmede komşu kare sızmaz)', async t => {
  let sharp; try { sharp = (await import('sharp')).default; } catch (e) { t.skip('sharp yok'); return; }
  const { readFileSync, existsSync } = await import('node:fs');
  const B = JSON.parse(readFileSync(new URL('../public/foto/kisi.json', import.meta.url)));
  const kimlikler = Object.keys(B).filter(k => !k.startsWith('_') && B[k].dik && B[k].ifade && !B[k].serit);
  const sec = [0, 0.2, 0.4, 0.6, 0.8, 0.99].map(f => kimlikler[Math.floor(f * (kimlikler.length - 1))]);
  let denetlenen = 0;
  for (const kim of sec) {
    const b = B[kim], boy = (b.boylar || [2048])[0], d = b.dik[boy], aile = (b.aileler || [''])[0];
    const yol = new URL(`../public/foto/kisi/${kim}/${aile ? aile + '/' : ''}${b.ifade.includes('gulumse') ? 'gulumse' : b.ifade[0]}${boy}.webp`, import.meta.url);
    if (!existsSync(yol)) continue;
    const { data, info } = await sharp(yol.pathname).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    let x = 0;
    for (let i = 0; i < d.length - 1; i++) {
      x += d[i][2];
      for (const sx of [x - 1, x]) {
        let enCok = 0;
        for (let y = 0; y < info.height; y++) enCok = Math.max(enCok, data[(y * info.width + sx) * info.channels + 3]);
        assert.ok(enCok <= 8, `${kim}: ${sx}. sütun saydam değil (alfa ${enCok})`);
      }
    }
    denetlenen++;
  }
  assert.ok(denetlenen >= 3, 'denetlenen şerit: ' + denetlenen);
});
