// Güvence katmanı: her mekânın önceden alınmış görüntüsü (public/arka) tuvalin arkasında durur; WebGL çizemezse
// (WebGL2 yok, bağlam kaybı) oyuncu yine mekânı ve 2D karakterleri görür. iPhone emülasyonunda (chromium) denenir:
// WebGL2 kapalı, kayan noktalı hedef uzantıları yok, bağlam kaybı. Playwright/chromium yoksa tarayıcı kısmı atlanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { SET_ADLARI } from '../src/scene/sets/index.js';
import { arkaAdresi } from '../src/scene/arka.js';
import { tarayiciAc, sunucuAc, sayfaAc, KOK } from './yardim/tarayici.js';
import { bolumBaslat } from './yardim/oynat.js';

test('her mekânın yatay ve dikey görüntüsü var (scripts/arka-cek.mjs)', () => {
  for (const set of SET_ADLARI) for (const d of [false, true]) {
    const f = join(KOK, 'public', arkaAdresi(set, d));
    assert.ok(existsSync(f), 'eksik: ' + f);
    const kb = statSync(f).size / 1024;
    assert.ok(kb > 15 && kb < 400, f + ' boyutu ' + Math.round(kb) + ' KB');
  }
  assert.equal(arkaAdresi('olmayan', true), './arka/yali_d.webp');
});

// Sayfadaki durum: arka plan görüntüsü yüklendi mi, tuval görünüyor mu, 2D karakterler var mı.
const durum = () => {
  const st = document.getElementById('stage'), gl = document.getElementById('gl');
  const arka = st.style.getPropertyValue('--arka');
  return { arka, yedek: document.documentElement.classList.contains('yedek'), tuvalGorunur: getComputedStyle(gl).visibility !== 'hidden' && !gl.classList.contains('bekliyor'),
    k2: document.querySelectorAll('#kadro2d .k2kutu:not(.gizli)').length, yd: window.__senaryo.yedekDurum(), hat: window.__senaryo.hatDurumu() };
};
const WEBGL2_YOK = () => { const o = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return t === 'webgl2' ? null : o.call(this, t, ...a); }; };
const FLOAT_YOK = () => {
  const yasak = /^(EXT_color_buffer_float|EXT_color_buffer_half_float|OES_texture_float_linear|EXT_float_blend)$/;
  const P = WebGL2RenderingContext.prototype, ge = P.getExtension, gs = P.getSupportedExtensions;
  P.getExtension = function (n) { return yasak.test(n) ? null : ge.call(this, n); };
  P.getSupportedExtensions = function () { return (gs.call(this) || []).filter(n => !yasak.test(n)); };
};

async function bekleDurum(sayfa, kosul, ms = 60000) {
  const t0 = Date.now(); let d;
  while (Date.now() - t0 < ms) { d = await sayfa.evaluate(durum); if (kosul(d)) return d; await sayfa.waitForTimeout(500); }
  throw new Error('beklenen durum gelmedi: ' + JSON.stringify(d));
}

test('iPhone: WebGL2 yok / float uzantısı yok / bağlam kaybı -> mekân görüntüsü + 2D karakterler', async t => {
  const tarayici = await tarayiciAc();
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    // 1) WebGL2 hiç yok (three.js çizemez): baştan güvence katmanı
    let s = await sayfaAc(tarayici, 'telefon', { initScript: WEBGL2_YOK, ayar: { muzik: 0, efekt: 0 } });
    await s.goto(sv.adres + '?k3d'); await bolumBaslat(s, 'yali', 0);
    let d = await bekleDurum(s, d => d.k2 > 0 && d.arka);
    assert.equal(d.yedek, true); assert.match(d.arka, /arka\/yali_d\.webp/, 'dikey kadraj görüntüsü');
    assert.deepEqual(s.hatalar, []);
    await s.context().close();

    // 2) WebGL2 var ama kayan noktalı hedef/doku uzantıları yok (bazı iOS sürümleri): 3D çizilir, siyah değil
    s = await sayfaAc(tarayici, 'telefon', { initScript: FLOAT_YOK, ayar: { muzik: 0, efekt: 0 } });
    await s.goto(sv.adres + '?k2d'); await bolumBaslat(s, 'kurye', 0);
    d = await bekleDurum(s, d => d.tuvalGorunur && d.arka, 90000);
    assert.equal(d.yedek, false, 'float uzantısı olmadan da 3D mekân çizilir: ' + JSON.stringify(d.yd));
    assert.equal(d.hat.dogrudan, true, 'iOS: post-processing yok, doğrudan 8 bit çizim');
    assert.equal(d.hat.floatRT, false);
    const px = await s.evaluate(() => new Promise(r => requestAnimationFrame(() => {
      const c = document.createElement('canvas'), g = document.getElementById('gl'); c.width = 32; c.height = 32;
      const x = c.getContext('2d'); x.drawImage(g, 0, 0, 32, 32); const v = x.getImageData(0, 0, 32, 32).data; let m = 0; for (let i = 0; i < v.length; i += 4) m = Math.max(m, v[i], v[i + 1], v[i + 2]); r(m);
    })));
    t.diagnostic('float yok: en parlak piksel ' + px);
    assert.ok(px > 30, 'tuval siyah değil');

    assert.deepEqual(s.hatalar, []);
    await s.context().close();

    // 3) Bağlam kaybı (iOS bellek sınırı) 3D karakterlerle oynarken: güvence katmanına geçilir, karakterler 2D çizilir
    s = await sayfaAc(tarayici, 'telefon', { ayar: { muzik: 0, efekt: 0 } });
    await s.goto(sv.adres + '?k3d'); await bolumBaslat(s, 'yali', 0);
    await bekleDurum(s, d => d.tuvalGorunur, 120000);
    await s.evaluate(() => { const gl = document.getElementById('gl').getContext('webgl2'); gl.getExtension('WEBGL_lose_context').loseContext(); });
    d = await bekleDurum(s, d => d.yedek);
    // sahnede karakter olan satıra kadar dokunarak ilerle
    for (let i = 0; i < 40 && !(d = await s.evaluate(durum)).k2; i++) { await s.touchscreen.tap(195, 500); await s.waitForTimeout(400); }
    assert.ok(d.k2 > 0, 'karakterler 2D katmanda: ' + JSON.stringify(d));
    assert.match(d.yd.neden, /bağlam/i);
    assert.match(d.arka, /arka\/[a-z_]+_d\.webp/);
    assert.deepEqual(s.hatalar, []);
    await s.context().close();

    // 4) Masaüstü, her şey yolunda: görüntü yine arkada hazır, tuval görünür
    s = await sayfaAc(tarayici, 'masaustu', { ayar: { muzik: 0, efekt: 0 } });
    await s.goto(sv.adres + '?k2d'); await bolumBaslat(s, 'maslak', 0);
    d = await bekleDurum(s, d => d.tuvalGorunur && d.arka, 90000);
    assert.equal(d.yedek, false); assert.match(d.arka, /_y\.webp/);
    await s.context().close();
  } finally { await tarayici.close(); await sv.kapat(); }
});

// Önceden mahzen mekânı hiç kurulamıyordu (yerel `toz` dizisi içe aktarılan toz() işlevini gölgeliyordu: "toz is not a
// function"): oyuncu o sahnelerde boş/siyah ekran görüyordu. Her mekân tarayıcıda gerçekten kurulabilmeli.
test('her mekân tarayıcıda hatasız kurulur', async t => {
  const tarayici = await tarayiciAc();
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const s = await sayfaAc(tarayici, 'masaustu', { ayar: { kalite: 'dusuk', muzik: 0, efekt: 0 } });
    const uyari = []; s.on('console', m => { if (/kurulamadı|Yüklenemedi/.test(m.text())) uyari.push(m.text().slice(0, 300)); });
    await s.goto(sv.adres + '?k2d');
    await s.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 60000 });
    const kurulamayan = [];
    for (const set of SET_ADLARI) if (!await s.evaluate(n => import('/src/scene/stage.js').then(m => m.setHazirla(n)).then(k => !!k), set)) kurulamayan.push(set);
    assert.deepEqual(kurulamayan, [], uyari.join('\n'));
    assert.deepEqual(uyari, []);
    await s.context().close();
  } finally { await tarayici.close(); await sv.kapat(); }
});
