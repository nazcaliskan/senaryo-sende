// Renk yardımcıları ve paletler (2D karakterler).
export const hx = c => typeof c === 'number' ? '#' + c.toString(16).padStart(6, '0') : String(c || '#000000');
export function rgb(c) {
  let h = hx(c).replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join('');
  if (h.length < 6) h = h.padStart(6, '0');
  const n = parseInt(h.slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const toH = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return toH(A.map((v, i) => v + (B[i] - v) * t)); };
export const mul = (a, m) => { const A = rgb(a); return toH(A.map((v, i) => v * m[i])); };
export const lum = c => { const [r, g, b] = rgb(c); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
export const acik = (c, t) => mix(c, '#ffffff', t);
// Gölge: saf siyaha değil, hafif soğuk/mor bir koyuya doğru (çizim gölgesi gibi).
export const koyu = (c, t) => mix(c, mix(mul(c, [0.42, 0.4, 0.52]), '#120c1c', 0.25), Math.min(1, t));
// Doygunluk (HSL'siz basit yaklaşım): gri ile karıştırma.
export const doygun = (c, t) => { const l = lum(c) * 255; return mix(c, toH([l, l, l]), -t); };

// Ten paleti: açıktan koyuya geniş aralık.
export const TENLER = ['#fde7d6', '#f7d6bf', '#f1c7a5', '#e8b48f', '#dba27a', '#c98c62', '#b07650', '#94603f', '#7a4c32', '#5e3a27', '#47291c'];
export const SAC_RENK = ['#141010', '#2a1b13', '#3e2517', '#5a3420', '#7a4a2a', '#9a6436', '#c08a4e', '#dcb77a', '#8a2e1e', '#b4472a', '#6e6a68', '#a8a4a0', '#dcd9d4', '#f2efe9', '#2b2f48', '#6a2a5a'];
export const GOZ_RENK = ['#4a2c18', '#6b3f1f', '#2a1a10', '#8a6a2a', '#5a7a3a', '#3a7a6a', '#3a6aa0', '#6a8ab0', '#7a8a90'];
export const KIYAFET_RENK = ['#b8403a', '#d7684a', '#e2b33c', '#3f7a5a', '#2f7f86', '#2f5fa8', '#22355e', '#6b3f8f', '#e98aa8', '#8a2f4f', '#f2ece0', '#c8b89a', '#6b5a48', '#4a4f5c', '#22222a', '#101014'];
export const RUJ_RENK = [null, '#c9586a', '#b3202e', '#7a1a2e', '#e08a6a'];

// Ten tonundan türetilen renkler (gölge, ışık, çizgi, allık, dudak).
export function tenSeti(ten) {
  const L = lum(ten);
  return {
    ana: ten,
    isik: mix(ten, '#fff6ee', 0.32),
    golge: mix(mul(ten, [0.8, 0.66, 0.62]), '#5a2030', 0.1),
    derin: mix(mul(ten, [0.62, 0.46, 0.42]), '#3a1020', 0.12),
    cizgi: mix(mul(ten, [0.5, 0.34, 0.3]), '#2a0e10', L > 0.5 ? 0.2 : 0.35),
    allik: L > 0.55 ? '#ff7a7a' : L > 0.35 ? '#d8605a' : '#a8443e',
    dudak: mix(ten, L > 0.5 ? '#c4505a' : '#7a2a32', L > 0.5 ? 0.5 : 0.42)
  };
}
