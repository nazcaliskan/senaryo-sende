// Aksesuarlar: gözlük, küpe, şapkalar, yaka çiçeği.
import { P, pt, lg, yol, cizgi, elips, egri } from './temel.js';
import { mix, koyu } from './renk.js';

export const GOZLUKLER = { yuvarlak: 'Yuvarlak', kare: 'Kare', kedi: 'Kedi göz', ince: 'İnce metal' };
export const KUPELER = { halka: 'Halka', damla: 'Damla', inci: 'İnci', cubuk: 'Uzun' };
export const SAPKALAR = { kasket: 'Kasket', polis: 'Polis şapkası', kaptan: 'Kaptan şapkası', fotr: 'Fötr', tac: 'Taç', bere: 'Bere' };

export function gozluk(c, g, tip, renk) {
  if (!tip) return '';
  const { cx, ey, ex, ew, hw } = g, r = renk || (tip === 'ince' ? '#b8a070' : '#2a1e1a');
  const w = tip === 'ince' ? 1.6 : 3;
  let s = '', camlar = '';
  for (const k of [-1, 1]) {
    const x = cx + k * ex;
    let d;
    if (tip === 'yuvarlak') d = `M${P(x - ew - 3, ey + 1)} A${ew + 3} ${ew + 1} 0 1 0 ${P(x + ew + 3, ey + 1)} A${ew + 3} ${ew + 1} 0 1 0 ${P(x - ew - 3, ey + 1)} Z`;
    else if (tip === 'kedi') d = `M${P(x - k * (ew + 2), ey - 4)} C${P(x - k * ew * 0.3, ey - 12)} ${P(x + k * ew, ey - 14)} ${P(x + k * (ew + 7), ey - 12)} C${P(x + k * (ew + 5), ey + 6)} ${P(x + k * ew * 0.6, ey + 13)} ${P(x, ey + 13)} C${P(x - k * ew * 0.7, ey + 13)} ${P(x - k * (ew + 3), ey + 6)} ${P(x - k * (ew + 2), ey - 4)} Z`;
    else d = `M${P(x - ew - 4, ey - 9)} L${P(x + ew + 4, ey - 9)} Q${P(x + ew + 5, ey + 12)} ${P(x + ew - 2, ey + 13)} L${P(x - ew + 2, ey + 13)} Q${P(x - ew - 5, ey + 12)} ${P(x - ew - 4, ey - 9)} Z`;
    camlar += yol(d, lg(c, 'cam' + k, 0, ey - 12, 0, ey + 14, [[0, '#dfe8f0', 0.28], [1, '#dfe8f0', 0.05]]), `stroke="${r}" stroke-width="${w}"`);
    camlar += cizgi(`M${P(x - ew * 0.6, ey - 5)} l${P(ew * 0.5, -2)}`, '#fff', 2, 0.5);
    // sap
    camlar += cizgi(`M${P(x + k * (ew + 4), ey - 4)} L${P(cx + k * (hw + 2), ey - 1)}`, r, w);
  }
  s += camlar;
  s += cizgi(`M${P(cx - ex + ew + 2, ey - 2)} Q${P(cx, ey - 7)} ${P(cx + ex - ew - 2, ey - 2)}`, r, w);
  return s;
}

export function kupe(c, g, tip) {
  if (!tip) return '';
  const { cx, ey, hw } = g; let s = '';
  for (const k of [-1, 1]) {
    const x = cx + k * (hw + 3), y = ey + 34;
    if (tip === 'halka') s += `<circle cx="${P(x, y + 9).split(' ')[0]}" cy="${y + 9}" r="9" fill="none" stroke="#e0be5a" stroke-width="2.6"/>` + cizgi(`M${P(x - 6, y + 4)} A9 9 0 0 1 ${P(x + 3, y + 1)}`, '#fff6c8', 1.2, 0.7);
    else if (tip === 'damla') s += `<circle cx="${x}" cy="${y + 1}" r="2.4" fill="#e0be5a"/>` + yol(`M${P(x, y + 4)} C${P(x - 6, y + 14)} ${P(x - 5, y + 20)} ${P(x, y + 20)} C${P(x + 5, y + 20)} ${P(x + 6, y + 14)} ${P(x, y + 4)} Z`, '#3a8ac0', 'stroke="#1a4a70" stroke-width="1"') + elips(x - 1.5, y + 14, 1.5, 2.4, '#fff', 0.7);
    else if (tip === 'cubuk') s += cizgi(`M${P(x, y)} L${P(x, y + 24)}`, '#e0be5a', 2) + `<circle cx="${x}" cy="${y + 26}" r="3.4" fill="#e0be5a"/>`;
    else s += `<circle cx="${x}" cy="${y + 3}" r="4.4" fill="#f4f0ea" stroke="#c8beb0" stroke-width="1"/>` + elips(x - 1.4, y + 1.6, 1.5, 1.2, '#fff', 0.9);
  }
  return s;
}

export function sapka(c, g, tip, renk) {
  if (!tip) return '';
  const { cx, y0, Hh, hw } = g, U = (u, v) => [cx + u * hw, y0 + v * Hh];
  let s = '';
  if (tip === 'polis' || tip === 'kaptan') {
    const ana = tip === 'kaptan' ? '#f4f2ee' : (renk || '#1e2a48'), k = koyu(ana, 0.5);
    s += yol(egri([U(-1.18, 0.12), U(-1.36, -0.12), U(-1.1, -0.34), U(0, -0.42), U(1.1, -0.34), U(1.36, -0.12), U(1.18, 0.12)], false) + ` C${pt(U(0.6, 0.04))} ${pt(U(-0.6, 0.04))} ${pt(U(-1.18, 0.12))} Z`, lg(c, 'sp', 0, y0 - 70, 0, y0 + 20, [[0, mix(ana, '#fff', 0.2)], [1, koyu(ana, 0.25)]]), `stroke="${k}" stroke-width="2"`);
    s += yol(`M${pt(U(-1.1, 0.1))} C${pt(U(-0.6, 0.02))} ${pt(U(0.6, 0.02))} ${pt(U(1.1, 0.1))} L${pt(U(1.08, 0.22))} C${pt(U(0.6, 0.16))} ${pt(U(-0.6, 0.16))} ${pt(U(-1.08, 0.22))} Z`, '#14161e', `stroke="#000" stroke-width="1"`);
    s += yol(`M${pt(U(-0.95, 0.2))} C${pt(U(-0.5, 0.18))} ${pt(U(0.5, 0.18))} ${pt(U(0.95, 0.2))} C${pt(U(0.8, 0.36))} ${pt(U(-0.8, 0.36))} ${pt(U(-0.95, 0.2))} Z`, '#0c0c10');
    s += cizgi(`M${pt(U(-0.8, 0.24))} C${pt(U(-0.4, 0.3))} ${pt(U(0.4, 0.3))} ${pt(U(0.8, 0.24))}`, '#fff', 1.5, 0.3);
    s += cizgi(`M${pt(U(-1.08, 0.11))} C${pt(U(-0.6, 0.04))} ${pt(U(0.6, 0.04))} ${pt(U(1.08, 0.11))}`, '#d8b44a', 2.4);
    const a = U(0, -0.02); s += `<circle cx="${a[0]}" cy="${a[1]}" r="9" fill="#e0be5a" stroke="#8a6a20" stroke-width="1.5"/>` + elips(a[0] - 2, a[1] - 3, 3, 2, '#fff8d0', 0.8);
    return s;
  }
  if (tip === 'kasket' || tip === 'bere') {
    const ana = renk || (tip === 'bere' ? '#2a2a34' : '#5a5048'), k = koyu(ana, 0.55);
    if (tip === 'bere') {
      s += yol(egri([U(-1.12, 0.22), U(-1.3, -0.02), U(-0.9, -0.3), U(0.1, -0.36), U(1.15, -0.22), U(1.35, 0.06), U(1.12, 0.22)], false) + ` C${pt(U(0.6, 0.14))} ${pt(U(-0.6, 0.14))} ${pt(U(-1.12, 0.22))} Z`, lg(c, 'br', 0, y0 - 60, 0, y0 + 30, [[0, mix(ana, '#fff', 0.15)], [1, koyu(ana, 0.3)]]), `stroke="${k}" stroke-width="2"`);
      const t = U(0.1, -0.36); s += `<circle cx="${t[0]}" cy="${t[1] - 3}" r="5" fill="${ana}" stroke="${k}"/>`;
      return s;
    }
    s += yol(egri([U(-1.1, 0.2), U(-1.16, -0.04), U(-0.8, -0.24), U(0.1, -0.28), U(1.0, -0.18), U(1.16, 0.04), U(1.1, 0.2)], false) + ` C${pt(U(0.6, 0.12))} ${pt(U(-0.6, 0.12))} ${pt(U(-1.1, 0.2))} Z`, lg(c, 'ks', 0, y0 - 50, 0, y0 + 30, [[0, mix(ana, '#fff', 0.18)], [1, koyu(ana, 0.25)]]), `stroke="${k}" stroke-width="2"`);
    s += yol(`M${pt(U(-1.0, 0.16))} C${pt(U(-0.5, 0.12))} ${pt(U(0.5, 0.12))} ${pt(U(1.0, 0.16))} C${pt(U(0.85, 0.32))} ${pt(U(-0.85, 0.32))} ${pt(U(-1.0, 0.16))} Z`, koyu(ana, 0.35), `stroke="${k}" stroke-width="1.6"`);
    for (const u of [-0.5, 0, 0.5]) s += cizgi(`M${pt(U(u * 0.4, -0.27))} Q${pt(U(u * 1.1, -0.1))} ${pt(U(u * 1.6, 0.14))}`, k, 1.2, 0.4);
    return s;
  }
  if (tip === 'fotr') {
    const ana = renk || '#3a3a42', k = koyu(ana, 0.6);
    s += yol(`M${pt(U(-1.7, 0.12))} C${pt(U(-1.5, 0.0))} ${pt(U(-1.2, -0.02))} ${pt(U(0, -0.02))} C${pt(U(1.2, -0.02))} ${pt(U(1.5, 0.0))} ${pt(U(1.7, 0.12))} C${pt(U(1.2, 0.22))} ${pt(U(-1.2, 0.22))} ${pt(U(-1.7, 0.12))} Z`, koyu(ana, 0.15), `stroke="${k}" stroke-width="2"`);
    s += yol(`M${pt(U(-1.0, 0.06))} C${pt(U(-1.05, -0.2))} ${pt(U(-0.8, -0.44))} ${pt(U(-0.3, -0.42))} Q${pt(U(0, -0.34))} ${pt(U(0.3, -0.42))} C${pt(U(0.8, -0.44))} ${pt(U(1.05, -0.2))} ${pt(U(1.0, 0.06))} Z`, lg(c, 'ft', 0, y0 - 80, 0, y0 + 10, [[0, mix(ana, '#fff', 0.18)], [1, koyu(ana, 0.2)]]), `stroke="${k}" stroke-width="2"`);
    s += yol(`M${pt(U(-1.0, 0.0))} C${pt(U(-0.5, -0.05))} ${pt(U(0.5, -0.05))} ${pt(U(1.0, 0.0))} L${pt(U(1.0, 0.07))} C${pt(U(0.5, 0.02))} ${pt(U(-0.5, 0.02))} ${pt(U(-1.0, 0.07))} Z`, '#18181c');
    s += yol(`M${pt(U(0.7, -0.02))} l14 -40 l6 2 l-12 38 Z`, '#2fb050', 'stroke="#0a3010" stroke-width="1"');
    return s;
  }
  if (tip === 'tac') {
    const a = U(0, -0.08); let d = `M${P(a[0] - 52, a[1] + 8)}`;
    for (let i = 0; i <= 4; i++) d += ` L${P(a[0] - 52 + i * 26 - (i ? 13 : 0), a[1] - (i ? 0 : 0))} L${P(a[0] - 52 + i * 26, a[1] - 26 - (i === 2 ? 8 : 0))}`;
    d = `M${P(a[0] - 52, a[1] + 8)} L${P(a[0] - 52, a[1] - 26)} L${P(a[0] - 34, a[1] - 8)} L${P(a[0] - 18, a[1] - 30)} L${P(a[0], a[1] - 12)} L${P(a[0] + 18, a[1] - 30)} L${P(a[0] + 34, a[1] - 8)} L${P(a[0] + 52, a[1] - 26)} L${P(a[0] + 52, a[1] + 8)} Z`;
    s += yol(d, lg(c, 'tc', 0, a[1] - 30, 0, a[1] + 8, [[0, '#fff0a0'], [1, '#c8962a']]), 'stroke="#7a5a10" stroke-width="1.6"');
    for (const x of [-34, 0, 34]) s += `<circle cx="${a[0] + x}" cy="${a[1] + 1}" r="4" fill="${x ? '#d03050' : '#3060d0'}"/>`;
    return s;
  }
  return s;
}

export function rozet(c, g, tip) {
  if (tip !== 'orkide') return '';
  const x = g.cx + 62, y = 400; let s = '';
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; s += elips(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 7, 4.5, '#f4e8f4', 1, `transform="rotate(${(a * 180 / Math.PI).toFixed(0)} ${(x + Math.cos(a) * 7).toFixed(1)} ${(y + Math.sin(a) * 7).toFixed(1)})" stroke="#c8a0c8" stroke-width=".8"`); }
  s += `<circle cx="${x}" cy="${y}" r="4" fill="#d06aa0"/>`;
  return s;
}
