// Ortak çizim yardımcıları: sayı biçimi, gradyan kaydı, bezier ve sivrilen şerit (kaş, kirpik, çizgi).
export const r1 = n => Math.round(n * 10) / 10;
export const P = (x, y) => r1(x) + ' ' + r1(y);
export const pt = a => P(a[0], a[1]);

// c: çizim bağlamı { id, defs: [] }
export function lg(c, ad, x1, y1, x2, y2, stops) {
  const id = c.id + ad;
  c.defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}">${durak(stops)}</linearGradient>`);
  return `url(#${id})`;
}
export function rg(c, ad, cx, cy, r, stops, fx, fy, ek = '') {
  const id = c.id + ad;
  c.defs.push(`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}"${fx !== undefined ? ` fx="${r1(fx)}" fy="${r1(fy)}"` : ''}${ek}>${durak(stops)}</radialGradient>`);
  return `url(#${id})`;
}
const durak = stops => stops.map(([o, col, op]) => `<stop offset="${o}" stop-color="${col}"${op !== undefined && op !== 1 ? ` stop-opacity="${op}"` : ''}/>`).join('');
export function klip(c, ad, d) { const id = c.id + ad; c.defs.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`); return `url(#${id})`; }

export const yol = (d, fill, ek = '') => `<path d="${d}" fill="${fill}"${ek ? ' ' + ek : ''}/>`;
export const cizgi = (d, renk, w, op = 1, ek = '') => `<path d="${d}" fill="none" stroke="${renk}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${r1(op * 100) / 100}"` : ''}${ek ? ' ' + ek : ''}/>`;
export const elips = (x, y, rx, ry, fill, op = 1, ek = '') => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}"${op < 1 ? ` opacity="${r1(op * 100) / 100}"` : ''}${ek ? ' ' + ek : ''}/>`;

// Kübik bezier noktası
export function bz(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
}
// Noktalardan yumuşak kapalı/açık yol (Catmull-Rom -> kübik bezier)
export function egri(pts, kapali = false) {
  const n = pts.length; if (n < 2) return '';
  const g = i => kapali ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = 'M' + pt(pts[0]);
  const son = kapali ? n : n - 1;
  for (let i = 0; i < son; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    // köşe noktası (üçüncü öğe true): teğet sıfırlanır, keskin köşe olur
    const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ' C' + pt(c1) + ' ' + pt(c2) + ' ' + pt(p2);
  }
  return d + (kapali ? ' Z' : '');
}
// Sivrilen şerit: bezier boyunca genişliği w(t) olan dolu şekil (kaş, kirpik, kırışıklık).
export function serit(p0, p1, p2, p3, w, n = 12) {
  const sol = [], sag = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = bz(p0, p1, p2, p3, t), b = bz(p0, p1, p2, p3, Math.min(1, t + 0.01)), b0 = bz(p0, p1, p2, p3, Math.max(0, t - 0.01));
    let dx = b[0] - b0[0], dy = b[1] - b0[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
    const h = w(t) / 2; sol.push([a[0] - dy * h, a[1] + dx * h]); sag.push([a[0] + dy * h, a[1] - dx * h]);
  }
  return egri(sol.concat(sag.reverse()), true);
}
// Simetrik kapalı yol: sol yarı (üst ortadan başlayıp alta inen kübik parçalar) verilir, sağ yarı aynalanır.
// segs: [[c1, c2, p], ...] başlangıç `bas`; noktalar mutlak koordinat; aynalama ekseni cx.
export function simetrik(cx, bas, segs, altKapat = true) {
  const m = q => [2 * cx - q[0], q[1]];
  let d = 'M' + pt(bas); let onceki = bas; const noktalar = [bas];
  for (const [c1, c2, p] of segs) { d += ' C' + pt(c1) + ' ' + pt(c2) + ' ' + pt(p); noktalar.push(p); onceki = p; }
  const son = m(onceki); if (altKapat) d += ' L' + pt(son);
  for (let i = segs.length - 1; i >= 0; i--) { const [c1, c2] = segs[i]; d += ' C' + pt(m(c2)) + ' ' + pt(m(c1)) + ' ' + pt(m(noktalar[i])); }
  return d + ' Z';
}
// Basit tohumlu rastgele sayı (karakter anahtarından tutarlı varyasyon)
export function tohum(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h = Math.imul(h ^ (h >>> 15), 2246822519); h = Math.imul(h ^ (h >>> 13), 3266489917); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
