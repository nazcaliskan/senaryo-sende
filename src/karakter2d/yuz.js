// Baş ve yüz: kulaklar, yüz biçimi, ten gölgelendirmesi, gözler, kaşlar, burun, dudaklar, yaş çizgileri, sakal.
import { P, pt, lg, rg, klip, yol, cizgi, elips, bz, serit, simetrik, egri } from './temel.js';
import { mix, acik, koyu, lum } from './renk.js';

// Yüz biçimleri: w genişlik, jw çene köşesi genişliği, jy çene köşesinin yüksekliği (göz-çene arası oran), cw çene ucu, uz uzunluk
export const YUZ_BICIM = {
  oval: { ad: 'Oval', w: 1, jw: 0.74, jy: 0.6, cw: 12, uz: 1 },
  yuvarlak: { ad: 'Yuvarlak', w: 1.06, jw: 0.86, jy: 0.56, cw: 17, uz: 0.96 },
  kare: { ad: 'Kare', w: 1.04, jw: 0.9, jy: 0.7, cw: 21, uz: 1 },
  kalp: { ad: 'Kalp', w: 1.03, jw: 0.62, jy: 0.56, cw: 8, uz: 0.98 },
  uzun: { ad: 'Uzun', w: 0.95, jw: 0.76, jy: 0.64, cw: 13, uz: 1.06 },
  elmas: { ad: 'Elmas', w: 1.02, jw: 0.66, jy: 0.62, cw: 9, uz: 1.02 }
};
export const GOZ_BICIM = { badem: 'Badem', yuvarlak: 'Yuvarlak', cekik: 'Çekik', dusuk: 'Düşük uçlu', iri: 'İri' };
export const BURUN_BICIM = { kucuk: 'Küçük', duz: 'Düz', kemerli: 'Kemerli', genis: 'Geniş', kalkik: 'Kalkık' };
export const DUDAK_BICIM = { ince: 'İnce', orta: 'Orta', dolgun: 'Dolgun' };
export const KAS_BICIM = { ince: 'İnce', orta: 'Orta', kalin: 'Kalın', duz: 'Düz', kavisli: 'Kavisli' };

// Yüz dış çizgisi (alın dahil). g: geometri
export function yuzYolu(g) {
  const { cx, y0, cy, ey, hw, jw, jy, cw } = g;
  const tY = ey - 44;
  return simetrik(cx, [cx, y0], [
    [[cx - hw * 0.62, y0], [cx - hw * 0.99, y0 + 26], [cx - hw * 0.99, tY]],
    [[cx - hw * 1.0, ey - 24], [cx - hw * 1.03, ey - 4], [cx - hw * 1.0, ey + 12]],
    [[cx - hw * 0.97, ey + 32], [cx - hw * jw - 7, jy - 16], [cx - hw * jw, jy]],
    [[cx - hw * jw + 8, jy + 15], [cx - cw - 16, cy - 3], [cx - cw, cy - 0.5]],
    [[cx - cw * 0.55, cy + 1.6], [cx - cw * 0.2, cy + 2], [cx, cy + 2]]
  ], false);
}
// Çene altı (boyna düşen gölge için)
function ceneAlti(g, dy) {
  const { cx, cy, ey, hw, jw, jy, cw } = g;
  return simetrik(cx, [cx, cy + 2 + dy], [
    [[cx - cw * 0.4, cy + 2 + dy], [cx - cw - 10, cy - 1 + dy], [cx - cw - 4, cy + dy]],
    [[cx - cw - 16, cy - 3 + dy * 0.8], [cx - hw * jw + 8, jy + 15 + dy * 0.6], [cx - hw * jw, jy + dy * 0.3]],
    [[cx - hw * jw - 2, jy - 8], [cx - hw * 0.8, jy - 20], [cx - hw * 0.7, jy - 24]]
  ], true);
}

export function kulaklar(c, g, t) {
  const { cx, ey, hw } = g; let s = '';
  for (const k of [-1, 1]) {
    const x = v => cx + k * v;
    const d = `M${P(x(hw - 7), ey - 6)} C${P(x(hw + 6), ey - 16)} ${P(x(hw + 12), ey - 2)} ${P(x(hw + 10), ey + 12)} C${P(x(hw + 9), ey + 26)} ${P(x(hw + 3), ey + 35)} ${P(x(hw - 5), ey + 31)} Z`;
    s += yol(d, k < 0 ? t.ana : mix(t.ana, t.golge, 0.35), `stroke="${t.cizgi}" stroke-width="1.5" stroke-opacity=".7"`);
    s += cizgi(`M${P(x(hw - 1), ey - 4)} C${P(x(hw + 7), ey - 8)} ${P(x(hw + 8), ey + 8)} ${P(x(hw + 4), ey + 16)} C${P(x(hw + 2), ey + 20)} ${P(x(hw + 3), ey + 24)} ${P(x(hw + 1), ey + 27)}`, t.derin, 1.6, 0.55);
    s += elips(x(hw + 2), ey + 10, 3, 7, t.golge, 0.5);
  }
  return s;
}

// Baş: yüz derisi + gölgeler. Özellikler (göz, ağız) ayrı.
export function bas(c, g, p, t, e) {
  const { cx, y0, cy, ey, hw, Hh } = g;
  const d = yuzYolu(g); g.yuzD = d;
  const yk = klip(c, 'yk', d);
  let s = '';
  // boyna düşen çene gölgesi (yüzün arkasında)
  s += yol(ceneAlti(g, 15), t.derin, 'opacity=".5"');
  // yüz tabanı: sol üstten ışık
  const taban = rg(c, 'yt', cx - hw * 0.28, ey - 18, hw * 1.55, [[0, t.isik], [0.42, t.ana], [0.86, mix(t.ana, t.golge, 0.45)], [1, t.golge]], cx - hw * 0.32, ey - 24);
  s += yol(d, taban, `stroke="${t.cizgi}" stroke-width="1.8"`);
  let ic = '';
  // yan gölge (sağ) ve kenar
  ic += `<rect x="${cx - hw - 4}" y="${y0}" width="${hw * 2 + 8}" height="${Hh + 6}" fill="${lg(c, 'yy', cx - hw, 0, cx + hw, 0, [[0, t.golge, 0.32], [0.16, t.golge, 0], [0.6, t.golge, 0], [1, t.derin, 0.42]])}"/>`;
  // saç çizgisi altında alın gölgesi
  ic += `<rect x="${cx - hw - 4}" y="${y0}" width="${hw * 2 + 8}" height="${Hh * 0.42}" fill="${lg(c, 'ya', 0, y0, 0, y0 + Hh * 0.42, [[0, t.derin, 0.45], [0.55, t.golge, 0.18], [1, t.golge, 0]])}"/>`;
  // göz çukurları
  for (const k of [-1, 1]) ic += elips(cx + k * g.ex + k * 1, ey - 6, g.ew * 1.25, 10, rg(c, 'gc' + (k < 0 ? 'l' : 'r'), cx + k * g.ex, ey - 6, g.ew * 1.3, [[0, t.golge, 0.32], [1, t.golge, 0]]));
  // elmacık ışığı, allık
  const tenL = lum(p.ten || '#c08a62'), allik = ((p.allik !== undefined && p.allik !== null ? p.allik : (g.k ? 0.3 : 0.07)) + (e.allik || 0) * (g.k ? 1 : 0.8)) * (tenL < 0.3 ? 0.5 : tenL < 0.45 ? 0.75 : 1);
  for (const k of [-1, 1]) {
    if (allik > 0.01) ic += elips(cx + k * hw * 0.56, ey + 27, hw * 0.33, 15, rg(c, 'al' + k, cx + k * hw * 0.56, ey + 27, hw * 0.33, [[0, t.allik, Math.min(0.85, allik)], [0.6, t.allik, Math.min(0.85, allik) * 0.45], [1, t.allik, 0]]));
  }
  // gülerken elmacıklar kalkar: yuvarlak ışık
  if (e.yanak) for (const k of [-1, 1]) ic += elips(cx + k * hw * 0.5, ey + 22, hw * 0.24, 10, rg(c, 'ym' + k, cx + k * hw * 0.5 - 3, ey + 18, hw * 0.26, [[0, '#fff6ee', 0.3 * e.yanak], [1, '#fff6ee', 0]]));
  // çene ışığı, alt dudak gölgesi
  ic += elips(cx - 2, cy - 12, 12, 7, rg(c, 'ci', cx - 2, cy - 12, 12, [[0, '#fff6ee', 0.14], [1, '#fff6ee', 0]]));
  ic += elips(cx + 1, g.my + 15, 13, 5, rg(c, 'dg', cx + 1, g.my + 15, 13, [[0, t.golge, 0.4], [1, t.golge, 0]]));
  // yaş
  ic += yasCizgileri(g, p, t, e);
  s += `<g clip-path="${yk}">${ic}</g>`;
  return s;
}

function yasCizgileri(g, p, t, e) {
  const { cx, ey, hw, ny, my, mw, y0, Hh } = g; let s = '';
  const yas = p.yas === 'yasli' ? 2 : p.yas === 'orta' ? 1 : 0;
  const c = e.agiz.c || 0;
  // gülerken her yaşta hafif yanak çizgisi
  const naz = yas === 2 ? 0.5 : yas === 1 ? 0.32 : c > 6.3 ? 0.14 : 0;
  for (const k of [-1, 1]) {
    if (naz) s += cizgi(`M${P(cx + k * (g.nw + 5), ny - 3)} C${P(cx + k * (g.nw + 13), ny + 6)} ${P(cx + k * (mw + 9), my - 6 - c * 0.5)} ${P(cx + k * (mw + 6 + c * 0.3), my + 3 - c * 0.6)}`, t.derin, 1.6, naz);
    if (yas >= 1) s += cizgi(`M${P(cx + k * (g.ex - g.ew * 0.6), ey + 11)} Q${P(cx + k * g.ex, ey + 15)} ${P(cx + k * (g.ex + g.ew * 0.75), ey + 9)}`, t.derin, 1.1, yas === 2 ? 0.45 : 0.25);
    if (yas === 2) {
      for (let i = 0; i < 3; i++) s += cizgi(`M${P(cx + k * (g.ex + g.ew + 3), ey - 3 + i * 5)} l${P(k * (8 - i), -2 + i * 3)}`, t.derin, 1, 0.4);
      s += cizgi(`M${P(cx + k * (mw + 3), my + 4)} q${P(k * 3, 8)} ${P(k * 2, 16)}`, t.derin, 1.3, 0.35);
      s += cizgi(`M${P(cx + k * (g.ex - g.ew * 0.4), ey + 19)} Q${P(cx + k * g.ex, ey + 24)} ${P(cx + k * (g.ex + g.ew * 0.6), ey + 18)}`, t.derin, 1, 0.3);
    }
  }
  if (yas === 2) for (let i = 0; i < 2; i++) s += cizgi(`M${P(cx - hw * 0.4, y0 + Hh * 0.25 + i * 7)} Q${P(cx, y0 + Hh * 0.23 + i * 7 - 3)} ${P(cx + hw * 0.4, y0 + Hh * 0.25 + i * 7)}`, t.derin, 1, 0.18);
  return s;
}

// ---------------------------------------------------------------- gözler

function gozNoktalari(g, k, p, e, acik) {
  const { cx, ey, ex, ew, eh } = g;
  const tip = p.gozTip || 'badem';
  const tilt = tip === 'cekik' ? 3.6 : tip === 'dusuk' ? -2.2 : tip === 'yuvarlak' ? 0.3 : 1.3;
  const tepe = tip === 'yuvarlak' || tip === 'iri' ? 0 : tip === 'cekik' ? 0.18 : 0.1;
  const h = eh * (tip === 'iri' ? 1.15 : tip === 'yuvarlak' ? 1.1 : tip === 'cekik' ? 0.88 : 1);
  const ecx = cx + k * ex, I = [ecx - k * ew, ey + 1.6], O = [ecx + k * ew, ey - tilt];
  const kiz = (e.kizgin || 0) * 4.5, uz = (e.uzgun || 0) * 3.2;
  const u1 = [ecx - k * ew * (0.5 - tepe), ey - h * 1.5 * acik + kiz - uz * 0.6], u2 = [ecx + k * ew * (0.42 + tepe), ey - h * 1.52 * acik - tilt * 0.5 + uz * 0.9 + kiz * 0.2];
  const alt = e.alt || 0;
  const l1 = [ecx + k * ew * 0.4, ey + h * 1.02 * (1 - alt * 0.75) - tilt * 0.4], l2 = [ecx - k * ew * 0.42, ey + h * 1.0 * (1 - alt * 0.6)];
  return { ecx, I, O, u1, u2, l1, l2, h };
}

export function gozler(c, g, p, t, e) {
  const { ey, ew } = g;
  const iris = p.gozRenk || '#5a3a22', lash = mix(p.sacRenk && lum(p.sacRenk) < 0.35 ? p.sacRenk : '#2a1a14', '#140c0a', 0.5);
  const kirpik = p.kirpik !== undefined ? p.kirpik : (g.k ? 1 : 0);
  let acikG = '', kapali = '';
  for (const k of [-1, 1]) {
    const n = gozNoktalari(g, k, p, e, e.mutlu ? 0.2 : (e.goz !== undefined ? e.goz : 1));
    const { ecx, I, O, u1, u2, l1, l2 } = n;
    const sekil = `M${pt(I)} C${pt(u1)} ${pt(u2)} ${pt(O)} C${pt(l1)} ${pt(l2)} ${pt(I)} Z`;
    const kid = klip(c, 'gk' + k, sekil);
    let s = '';
    // göz kapağı/far: kapağın üstünde makyaj
    if (p.far) s += yol(`M${P(I[0] - k * 1, I[1] - 1)} C${P(u1[0], u1[1] - 9)} ${P(u2[0], u2[1] - 10)} ${P(O[0] + k * 4, O[1] - 2)} C${pt(u2)} ${pt(u1)} ${pt(I)} Z`, p.far, 'opacity=".4"');
    // akı
    s += yol(sekil, rg(c, 'gs' + k, ecx, ey + 2, ew * 1.05, [[0, '#fbf7f4'], [0.6, '#efe7e4'], [1, '#c9b8b4']]));
    const bx = (e.bak ? e.bak[0] : 0) * 2.6 * (k === 1 ? 1 : 1), by = (e.bak ? e.bak[1] : 0) * 2.2;
    const ix = ecx + bx + k * 0.4, iy = ey + 1.4 + by, ir = g.ir;
    let gi = '';
    gi += `<circle cx="${ix}" cy="${iy}" r="${ir}" fill="${rg(c, 'ir' + k, ix, iy + 1.5, ir, [[0, mix(iris, '#000', 0.55)], [0.32, iris], [0.7, mix(iris, '#fff', 0.32)], [0.86, mix(iris, '#000', 0.3)], [1, mix(iris, '#000', 0.75)]], ix - 1, iy + 4)}"/>`;
    // iris dokusu (ince ışınsal çizgiler)
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; gi += cizgi(`M${P(ix + Math.cos(a) * ir * 0.45, iy + Math.sin(a) * ir * 0.45)} L${P(ix + Math.cos(a) * ir * 0.85, iy + Math.sin(a) * ir * 0.85)}`, mix(iris, '#000', 0.4), 0.6, 0.35); }
    gi += `<circle cx="${ix}" cy="${iy}" r="${ir * 0.43}" fill="#0c0808"/>`;
    // üst kapağın gölgesi
    gi += yol(`M${P(I[0], I[1] - 14)} L${P(O[0], O[1] - 14)} L${P(O[0], O[1] - 0.5)} C${P(u2[0], u2[1] + 5)} ${P(u1[0], u1[1] + 5)} ${P(I[0], I[1] + 0.5)} Z`, '#3a1e1a', 'opacity=".28"');
    // ışık parlamaları
    gi += elips(ix - ir * 0.36, iy - ir * 0.4, ir * 0.34, ir * 0.3, '#fff', 0.97);
    gi += elips(ix + ir * 0.42, iy + ir * 0.38, ir * 0.15, ir * 0.15, '#fff', 0.8);
    if (e.islak) gi += elips(ix + ir * 0.1, iy + ir * 0.62, ir * 0.7, ir * 0.16, '#fff', 0.55);
    s += `<g clip-path="${kid}">${gi}</g>`;
    // alt kapak: ince açık ten çıkıntısı ve soluk kirpik hattı
    s += cizgi(`M${P(O[0] - k * 2, O[1] + 1.5)} C${P(l1[0], l1[1] + 1.2)} ${P(l2[0], l2[1] + 1.2)} ${P(I[0] + k * 2.5, I[1] + 1.2)}`, t.isik, 1.6, 0.6);
    s += cizgi(`M${P(O[0] - k * 1.5, O[1] + 0.8)} C${pt(l1)} ${pt(l2)} ${P(I[0] + k * 3, I[1] + 0.4)}`, t.cizgi, 1.1, 0.5);
    // göz kapağı: kıvrım ile kirpik hattı arası hafif gölge, sonra kıvrım çizgisi
    const kv = e.kizgin ? 2.5 : 0, kh = p.yas === 'yasli' ? 6.5 : 8;
    const kivrimD = `M${P(I[0] + k * 2, I[1] - 4)} C${P(u1[0], u1[1] - kh + kv)} ${P(u2[0], u2[1] - kh + 1)} ${P(O[0] + k * 1, O[1] - 3.5)}`;
    s += yol(`${kivrimD} C${P(u2[0], u2[1] - 1)} ${P(u1[0], u1[1] - 1)} ${P(I[0] + k * 1, I[1] - 1)} Z`, t.golge, 'opacity=".45"');
    s += cizgi(kivrimD, t.cizgi, 1.3, p.yas === 'yasli' ? 0.65 : 0.5);
    // üst kapak çizgisi (kirpik hattı): kalın, dış köşeye doğru kalınlaşır
    const w = g.k ? 3.6 : 2.8;
    s += yol(serit([I[0] + k * 0.5, I[1] - 0.5], u1, u2, [O[0] + k * 1.2, O[1] + 0.3], tt => (0.3 + Math.min(1, tt * 1.6) * 0.85 - Math.max(0, tt - 0.9) * 2.5) * w, 16), lash);
    // eyeliner kuyruğu
    if (e.islak) s += cizgi(`M${P(O[0] - k * 3, O[1] + 2.6)} C${P(l1[0], l1[1] + 2)} ${P(l2[0], l2[1] + 2)} ${P(I[0] + k * 3, I[1] + 2)}`, '#e8f4ff', 1.4, 0.6);
    if (p.liner) s += yol(serit(O, [O[0] + k * 3, O[1] - 1], [O[0] + k * 6, O[1] - 3], [O[0] + k * 9, O[1] - 5.5], tt => 3 * (1 - tt), 6), lash);
    // kirpikler: dış yarıda kısa, kıvrık
    if (kirpik) {
      const sayi = kirpik >= 2 ? 6 : 4;
      for (let i = 0; i < sayi; i++) {
        const tt = 0.62 + i * (0.38 / (sayi - 1)), a = bz(I, u1, u2, O, tt), L = (2.4 + tt * 4.4) * (kirpik >= 2 ? 1.3 : 1);
        const ax = k * (0.35 + tt * 1.0);
        s += yol(serit([a[0], a[1] + 0.5], [a[0] + ax * L * 0.15, a[1] - L * 0.5], [a[0] + ax * L * 0.55, a[1] - L * 0.85], [a[0] + ax * L * 1.05, a[1] - L * 0.8], tt2 => 1.25 * (1 - tt2 * 0.92), 6), lash);
      }
    } else s += cizgi(`M${P(O[0] - k * 3, O[1] - 1.5)} l${P(k * 4, -1.2)}`, lash, 1.6, 0.8);
    acikG += s;
    // kapalı göz
    const kp = e.mutlu
      ? `M${pt(I)} C${P(I[0] + k * ew * 0.4, ey - 7.5)} ${P(O[0] - k * ew * 0.4, ey - 8)} ${P(O[0], O[1] + 1)}`
      : `M${pt(I)} C${P(I[0] + k * ew * 0.5, ey + 5.5)} ${P(O[0] - k * ew * 0.45, ey + 5)} ${pt(O)}`;
    let ks = cizgi(kp, lash, g.k ? 2.6 : 2.2);
    ks += cizgi(`M${P(I[0] + k * 3, I[1] - 5)} C${P(u1[0], ey - 9)} ${P(u2[0], ey - 9)} ${P(O[0] - k * 0.5, O[1] - 4)}`, t.cizgi, 1.2, 0.35);
    if (kirpik && !e.mutlu) for (let i = 0; i < 3; i++) { const tt = 0.55 + i * 0.17, a = bz(I, [I[0] + k * ew * 0.5, ey + 5.5], [O[0] - k * ew * 0.45, ey + 5], O, tt); ks += cizgi(`M${pt(a)} l${P(k * (1.5 + i), 3 + i * 0.6)}`, lash, 1.2); }
    kapali += ks;
  }
  return `<g class="k2-goz-acik">${acikG}</g><g class="k2-goz-kapali">${kapali}</g>`;
}

export function kaslar(c, g, p, t, e) {
  const { cx, ey, ex, ew } = g;
  const tip = p.kasTip || 'orta';
  const kalin = (tip === 'kalin' ? 5.6 : tip === 'ince' ? 2.6 : 3.9) + (g.k ? 0 : 1.3);
  const kavis = tip === 'kavisli' ? 3.2 : tip === 'duz' ? -2.2 : 0;
  const renk = p.kasRenk || mix(p.sacRenk || '#2a1a14', '#140c08', lum(p.sacRenk || '#000') > 0.6 ? 0.15 : 0.35);
  const [ki, kd, ku] = e.kas || [0, 0, 0];
  let s = '';
  for (const k of [-1, 1]) {
    const ecx = cx + k * ex;
    const Bi = [ecx - k * ew * 0.98, ey - 20 - ki - ku], Bo = [ecx + k * ew * 1.28, ey - 20.5 - kd - ku * 0.7];
    const c1 = [ecx - k * ew * 0.35, ey - 27.5 - kavis - ku - ki * 0.5], c2 = [ecx + k * ew * 0.55, ey - 29 - kavis - ku - kd * 0.6];
    const d = serit(Bi, c1, c2, Bo, tt => kalin * (tt < 0.15 ? 0.7 + tt * 2 : 1 - Math.pow((tt - 0.15) / 0.85, 1.6) * 0.78), 14);
    s += yol(d, lg(c, 'kb' + k, Bi[0], 0, Bo[0], 0, [[0, mix(renk, p.ten || '#c08a62', 0.25)], [0.3, renk], [1, renk]]), 'opacity=".95"');
    // kaş çatılınca burun kökünde dikey kırışıklar
    if (e.catik) s += cizgi(`M${P(cx + k * 4.5, ey - 24)} q${P(k * 1.5, 6)} ${P(k * 0.5, 12)}`, t.derin, 1.4, 0.5);
    // kaşlar kalkınca alında ince çizgiler
    if (e.alin && ki > 4) s += cizgi(`M${P(cx + k * 2, ey - 42 - ku)} q${P(k * ew * 0.6, -3)} ${P(k * ew * 1.2, 0)}`, t.derin, 1.1, 0.22 * e.alin);
  }
  return s;
}

export function burun(c, g, p, t) {
  const { cx, ey, ny } = g;
  const tip = p.burunTip || 'duz';
  const nw = g.nw + (tip === 'genis' ? 2.6 : tip === 'kucuk' ? -1.4 : 0), uy = ny + (tip === 'kalkik' ? -2 : tip === 'kucuk' ? -1.5 : 0);
  let s = '';
  // sağ yan yüzey: yumuşak gölge şeridi
  s += yol(`M${P(cx + 3, ey + 14)} C${P(cx + 6.5, ey + 22)} ${P(cx + 8.5, uy - 14)} ${P(cx + nw + 1.5, uy - 3)} L${P(cx + nw - 3, uy - 1)} C${P(cx + 4, uy - 12)} ${P(cx + 2.5, ey + 22)} ${P(cx + 1, ey + 14)} Z`,
    lg(c, 'bk', 0, ey + 12, 0, uy, [[0, t.golge, 0], [0.5, t.golge, 0.25], [1, t.golge, 0.5]]));
  if (tip === 'kemerli') s += cizgi(`M${P(cx + 4, ey + 12)} Q${P(cx + 8.5, ey + 21)} ${P(cx + 6, uy - 9)}`, t.cizgi, 1.2, 0.4);
  // köprü ışığı
  s += cizgi(`M${P(cx - 1.2, ey + 20)} L${P(cx - 1.2, uy - 11)}`, '#fff6ee', 2.4, 0.16);
  // uç altı gölgesi (gülümseyen yay)
  s += cizgi(`M${P(cx - nw * 0.75, uy + 1)} Q${P(cx, uy + 6)} ${P(cx + nw * 0.85, uy + 0.5)}`, t.golge, 3.4, 0.5);
  s += elips(cx + 1.5, uy + 7, nw * 0.9, 2.6, rg(c, 'ba', cx + 1.5, uy + 7, nw, [[0, t.golge, 0.5], [1, t.golge, 0]]));
  // kanatlar: kısa yaylar
  for (const k of [-1, 1]) s += cizgi(`M${P(cx + k * (nw - 0.5), uy - 5.5)} C${P(cx + k * (nw + 2), uy - 2.5)} ${P(cx + k * (nw + 0.6), uy + 1.8)} ${P(cx + k * (nw - 2.6), uy + 2.2)}`, t.cizgi, 1.4, k < 0 ? 0.45 : 0.6);
  // delikler
  for (const k of [-1, 1]) s += elips(cx + k * nw * 0.42, uy + 1.6, 2.1, 1.1, t.derin, 0.55, `transform="rotate(${k * 14} ${r(cx + k * nw * 0.42)} ${r(uy + 1.6)})"`);
  // uç ışığı
  s += elips(cx - 1, uy - 4.5, 3, 2.2, '#fff6ee', 0.4);
  return s;
}
const r = n => Math.round(n * 10) / 10;

// Ağız. a: açıklık (0 kapalı), c: köşe kalkması. Dudak rengi ten + ruj.
export function agiz(c, g, p, t, e, ac, ad) {
  const { cx, my } = g, A = e.agiz || {};
  const dolgun = p.dudakTip === 'dolgun' ? 1.3 : p.dudakTip === 'ince' ? 0.72 : 1;
  const yasli = p.yas === 'yasli' ? 0.8 : 1;
  const mw = g.mw * (A.g || 1) * (ac > 0 && A.o ? 1.05 : 1) + (ac > 0 && !A.o ? 1 : 0);
  const cc = A.c || 0;
  const ust = (g.k ? 6.6 : 4.6) * dolgun * yasli, alt = (g.k ? 9 : 6.8) * dolgun * yasli;
  const renk = p.ruj || (g.k ? mix(t.dudak, '#d0566a', 0.35) : t.dudak), renkU = mix(renk, '#2a0a10', 0.22), renkA = mix(renk, '#fff', 0.06);
  const a = ac;
  // köşeler ve iç çizgiler
  const L = [cx - mw, my - cc], R = [cx + mw, my - cc + (A.dalga ? 0.8 : 0)];
  const ortaU = my + cc * 0.32 - (A.o ? a * 0.45 : a * 0.18), ortaA = my + cc * 0.32 + a * (A.o ? 0.55 : 0.82);
  const ic1 = `M${pt(L)} C${P(cx - mw * 0.55, ortaU + 0.4)} ${P(cx - mw * 0.2, ortaU)} ${P(cx, ortaU)} C${P(cx + mw * 0.2, ortaU)} ${P(cx + mw * 0.55, ortaU + (A.dalga ? -1.2 : 0.4))} ${pt(R)}`;
  const ic2 = `C${P(cx + mw * 0.6, ortaA + (A.o ? -a * 0.1 : 0))} ${P(cx + mw * 0.25, ortaA)} ${P(cx, ortaA)} C${P(cx - mw * 0.25, ortaA)} ${P(cx - mw * 0.6, ortaA + (A.o ? -a * 0.1 : 0))} ${pt(L)}`;
  let s = '';
  // üst dudak (cupid yayı)
  const yU = ortaU - ust;
  s += yol(`M${pt(L)} C${P(cx - mw * 0.7, yU + ust * 0.55 - cc * 0.2)} ${P(cx - mw * 0.42, yU - 0.4)} ${P(cx - mw * 0.2, yU - 0.6)} Q${P(cx, yU + 1.6)} ${P(cx + mw * 0.2, yU - 0.6)} C${P(cx + mw * 0.42, yU - 0.4)} ${P(cx + mw * 0.7, yU + ust * 0.55 - cc * 0.2)} ${pt(R)} ` +
    `C${P(cx + mw * 0.55, ortaU + 0.4)} ${P(cx + mw * 0.2, ortaU)} ${P(cx, ortaU)} C${P(cx - mw * 0.2, ortaU)} ${P(cx - mw * 0.55, ortaU + 0.4)} ${pt(L)} Z`, lg(c, 'du' + ad, 0, yU, 0, ortaU, [[0, renkU], [1, mix(renkU, '#2a0a10', 0.2)]]), g.k || p.ruj ? '' : 'opacity=".75"');
  // alt dudak
  const yA = ortaA + alt;
  const altYol = `M${pt(R)} C${P(cx + mw * 0.6, ortaA)} ${P(cx + mw * 0.25, ortaA)} ${P(cx, ortaA)} C${P(cx - mw * 0.25, ortaA)} ${P(cx - mw * 0.6, ortaA)} ${pt(L)} C${P(cx - mw * 0.72, yA - alt * 0.15 - cc * 0.25)} ${P(cx - mw * 0.4, yA)} ${P(cx, yA)} C${P(cx + mw * 0.4, yA)} ${P(cx + mw * 0.72, yA - alt * 0.15 - cc * 0.25)} ${pt(R)} Z`;
  s += yol(altYol, lg(c, 'da' + ad, 0, ortaA, 0, yA, [[0, mix(renkA, '#2a0a10', 0.15)], [0.5, renkA], [1, mix(renkA, t.ana, 0.25)]]), g.k || p.ruj ? '' : 'opacity=".72"');
  // alt dudak parlaması
  s += elips(cx - mw * 0.12, ortaA + alt * 0.42, mw * 0.3, alt * 0.16, '#fff', g.k ? 0.22 : 0.12);
  // ağız içi
  if (a > 0.9) {
    const icD = ic1 + ' ' + ic2 + ' Z';
    const kid = klip(c, 'ai' + ad, icD);
    let ic = yol(icD, '#4a1218');
    const disH = A.o ? 0 : Math.min(a * 0.42, 5.2);
    ic += `<rect x="${cx - mw}" y="${ortaU - 3}" width="${mw * 2}" height="${disH + 3}" fill="#f6f0ec"/>`;
    ic += cizgi(`M${P(cx - mw, ortaU + disH)} Q${P(cx, ortaU + disH + 1.6)} ${P(cx + mw, ortaU + disH)}`, '#cbbab6', 1, 0.8);
    if (a > 7) ic += elips(cx + 1, ortaA + 1, mw * 0.55, a * 0.32, '#c0505a');
    s += `<g clip-path="${kid}">${ic}</g>`;
    s += cizgi(ic1, mix(renk, '#1a0408', 0.6), 1.1, 0.7);
  } else {
    // kapalı ağız çizgisi
    s += cizgi(ic1, mix(renk, '#1a0408', 0.62), A.sik ? 1.8 : 1.4, 0.85);
  }
  // köşe gamzeleri
  if (cc > 2) for (const k of [-1, 1]) s += cizgi(`M${P(cx + k * (mw + 0.5), my - cc + 0.5)} q${P(k * 2.5, -1)} ${P(k * 2.8, -4)}`, t.cizgi, 1.1, 0.45);
  if (cc < -1.5) for (const k of [-1, 1]) s += cizgi(`M${P(cx + k * (mw - 0.5), my - cc - 1)} q${P(k * 2, 1)} ${P(k * 2.5, 3.5)}`, t.cizgi, 1, 0.35);
  return s;
}

// Sakal ve bıyık (yüzün üstünde, saçın altında)
export function sakal(c, g, p, t) {
  const tip = p.sakal; if (!tip) return '';
  const { cx, cy, ey, hw, jw, jy, my, mw, ny } = g;
  const renk = p.sakalRenk || p.sacRenk || '#2a1a14', ko = mix(renk, '#000', 0.3), ac = mix(renk, '#fff', 0.2);
  let s = '';
  const golgeli = (d, op) => yol(d, lg(c, 'sak' + s.length, 0, ey, 0, cy + 10, [[0, ac, 0.25], [0.35, mix(renk, p.ten || '#c08a62', 0.12), 0.8], [0.6, renk, 0.95], [1, ko, 1]]), `opacity="${op}"`);
  if (tip === 'kirli' || tip === 'sakal' || tip === 'keci' || tip === 'biyiksakal') {
    const op = tip === 'kirli' ? 0.2 : 1;
    if (tip === 'keci') {
      s += golgeli(`M${P(cx - mw - 2, my + 6)} C${P(cx - mw, cy - 4)} ${P(cx - 10, cy + 6)} ${P(cx, cy + 7)} C${P(cx + 10, cy + 6)} ${P(cx + mw, cy - 4)} ${P(cx + mw + 2, my + 6)} C${P(cx + 8, my + 12)} ${P(cx - 8, my + 12)} ${P(cx - mw - 2, my + 6)} Z`, 0.95);
    } else {
      const k = tip === 'kirli' ? 0 : 6;
      const d = `M${P(cx - hw * 0.99, ey + 6)} C${P(cx - hw * 0.97, ey + 34)} ${P(cx - hw * jw - 8, jy - 14)} ${P(cx - hw * jw - 2, jy + 2)} C${P(cx - hw * jw + 6, jy + 20 + k)} ${P(cx - 22, cy + 4 + k)} ${P(cx, cy + 6 + k)} C${P(cx + 22, cy + 4 + k)} ${P(cx + hw * jw - 6, jy + 20 + k)} ${P(cx + hw * jw + 2, jy + 2)} C${P(cx + hw * jw + 8, jy - 14)} ${P(cx + hw * 0.97, ey + 34)} ${P(cx + hw * 0.99, ey + 6)} ` +
        `C${P(cx + hw * 0.9, ey + 26)} ${P(cx + hw * 0.72, ey + 40)} ${P(cx + mw + 9, my - 2)} C${P(cx + mw + 4, my + 12)} ${P(cx - mw - 4, my + 12)} ${P(cx - mw - 9, my - 2)} C${P(cx - hw * 0.72, ey + 40)} ${P(cx - hw * 0.9, ey + 26)} ${P(cx - hw * 0.99, ey + 6)} Z`;
      s += golgeli(d, op);
      if (tip !== 'kirli') for (let i = 0; i < 16; i++) { const x = cx - hw * 0.8 + i * hw * 0.107, y = (Math.abs(x - cx) < mw + 6 ? cy - 4 : jy + 6 - Math.abs(x - cx) * 0.15); s += cizgi(`M${P(x, y)} l${P((x - cx) * 0.03, 7)}`, ko, 1.2, 0.5); }
    }
  }
  if (tip === 'biyik' || tip === 'sakal' || tip === 'keci' || tip === 'biyiksakal' || tip === 'kirli') {
    const op = tip === 'kirli' ? 0.22 : 1;
    const d = `M${P(cx, ny + 4.5)} C${P(cx - 6, ny + 3)} ${P(cx - mw - 4, ny + 6)} ${P(cx - mw - 6, my + 2)} C${P(cx - mw - 7, my + 5)} ${P(cx - mw - 3, my + 4)} ${P(cx - mw + 1, my - 2)} C${P(cx - 8, my - 5)} ${P(cx - 3, my - 5)} ${P(cx, my - 6)} C${P(cx + 3, my - 5)} ${P(cx + 8, my - 5)} ${P(cx + mw - 1, my - 2)} C${P(cx + mw + 3, my + 4)} ${P(cx + mw + 7, my + 5)} ${P(cx + mw + 6, my + 2)} C${P(cx + mw + 4, ny + 6)} ${P(cx + 6, ny + 3)} ${P(cx, ny + 4.5)} Z`;
    s += yol(d, lg(c, 'by', 0, ny + 3, 0, my + 3, [[0, ac], [1, ko]]), `opacity="${op}" stroke="${ko}" stroke-width="${op < 1 ? 0 : 1}"`);
    if (op === 1) for (let i = -3; i <= 3; i++) if (i) s += cizgi(`M${P(cx + i * 4.5, ny + 6)} l${P(i * 0.6, 5)}`, ko, 0.9, 0.5);
  }
  return s;
}
