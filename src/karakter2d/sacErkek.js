// Erkek saç modelleri: tutam tutam çizilir. Her model bir ana kütle (koyu taban), yanlarda kısa saç/fade bölgesi
// ve arkadan öne sıralanmış tutam katmanlarından oluşur. Tutam = kökten uca incelen, kıvrılan şerit; her katman
// alttakine hafif gölge düşürür, üst kısımlar parlaklık bandı alır. Böylece kask gibi düz bir kalıp yerine hacimli,
// kırıklı bir saç çizgisi ve gerçek saç dokusu çıkar.
import { P, pt, lg, klip, yol, cizgi, egri, serit, tohum } from './temel.js';
import { mix } from './renk.js';
import { isikBandi, sacGolge } from './sac.js';

// Tutam tanımı: { k: kök [x,y], u: uç [x,y], w: kök genişliği, b: birinci kıvrım (px, sol normal yönünde), s: ikinci kıvrım, z: uç sivriliği }
function tutamYol(t) {
  const [x0, y0] = t.k, [x3, y3] = t.u, dx = x3 - x0, dy = y3 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const b1 = t.b || 0, b2 = t.s !== undefined ? t.s : b1;
  const p1 = [x0 + dx * 0.33 + nx * b1, y0 + dy * 0.33 + ny * b1], p2 = [x0 + dx * 0.68 + nx * b2, y0 + dy * 0.68 + ny * b2];
  const z = t.z || 0.9;
  const d = serit(t.k, p1, p2, t.u, tt => t.w * (tt < 0.1 ? 0.7 + tt * 3 : Math.pow(Math.max(0, 1 - (tt - 0.1) / 0.9), z)), 7);
  return { d, p1, p2 };
}

// Sıra üretici: n tutam; kok(t) ve uc(t) U-koordinat fonksiyonları; R: tohumlu rastgele; j: uç dağınıklığı (px)
function sira(n, kok, uc, w, b, R, j = 3, s) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1), u = uc(t), k = kok(t);
    out.push({ k, u: [u[0] + (R() - 0.5) * j, u[1] + (R() - 0.5) * j], w: w * (0.82 + R() * 0.36), b: (typeof b === 'function' ? b(t) : b) * (0.7 + R() * 0.6), s: s !== undefined ? (typeof s === 'function' ? s(t) : s) : undefined });
  }
  return out;
}
// Katman özellikleri: kirp = ana kütlenin içine kırpılır (uçlar kafanın arkasına dönüyormuş gibi), kor = uç yuvarlaklığı
const kirp = tl => Object.assign(tl, { kirp: true });
const kor = (tl, z) => { for (const t of tl) t.z = z; return tl; };
const ayna = (cx, tl) => Object.assign(tl.map(t => ({ ...t, k: [2 * cx - t.k[0], t.k[1]], u: [2 * cx - t.u[0], t.u[1]], b: -(t.b || 0), s: t.s !== undefined ? -t.s : undefined })), { kirp: tl.kirp });

// Modeller: (U, R, cx) => { kutle, katman: [[tutam]], fade: { ust, alt, guc }, arka, parla, ayrik, kivir }
const M = {
  // Kısa, dokulu: yanlar kısa, üst tutamlar öne ve hafif sola dökülür
  kisa_e: (U, R, cx) => ({
    kutle: [U(-1.03, 0.38), U(-1.08, 0.18), U(-1.0, -0.0), U(-0.78, -0.13), U(-0.32, -0.23), U(0.22, -0.25), U(0.68, -0.16), U(0.98, -0.02), U(1.08, 0.16), U(1.03, 0.38),
      U(0.97, 0.36, 1), U(0.92, 0.24), U(0.62, 0.17), U(0.2, 0.16), U(-0.2, 0.17), U(-0.6, 0.18), U(-0.9, 0.25), U(-0.97, 0.36, 1)],
    fade: { ust: 0.14, alt: 0.52, guc: 0.7 },
    katman: [
      sira(5, t => U(-0.95 + t * 0.12, -0.02 + t * 0.12), t => U(-1.07 + t * 0.02, 0.16 + t * 0.2), 15, 3, R, 3),
      ayna(cx, sira(5, t => U(-0.95 + t * 0.12, -0.02 + t * 0.12), t => U(-1.07 + t * 0.02, 0.16 + t * 0.2), 15, 3, R, 3)),
      kor(sira(7, t => U(-0.74 + t * 1.48, -0.02 - Math.sin(t * Math.PI) * 0.06), t => U(-0.9 + t * 1.84, -0.06 - Math.sin(t * Math.PI) * 0.22), 26, t => (t - 0.5) * 12, R, 4), 0.55),
      kor(sira(8, t => U(-0.62 + t * 1.3, -0.16 - Math.sin(t * Math.PI) * 0.05), t => U(-0.96 + t * 1.86, 0.14 + Math.sin(t * Math.PI * 3) * 0.035), 24, t => 8 - t * 6, R, 5), 0.7),
      kor(sira(4, t => U(-0.3 + t * 0.9, -0.06), t => U(-0.62 + t * 1.15, 0.2 + (t % 0.5) * 0.04), 17, 5, R, 5), 0.75)
    ],
    parla: [[U(-0.6, -0.1), U(-0.15, -0.19), U(0.35, -0.18)]]
  }),
  // Fade: yanlar ve ense sıfıra yakın, üstte yukarı ve sağa kıvrılan hacim (quiff)
  fade: (U, R, cx) => ({
    kutle: [U(-0.96, 0.22), U(-0.98, 0.04), U(-0.82, -0.14), U(-0.45, -0.28), U(0.05, -0.36), U(0.55, -0.3), U(0.88, -0.14), U(0.98, 0.04), U(0.96, 0.22),
      U(0.9, 0.2, 1), U(0.84, 0.13), U(0.55, 0.12), U(0.15, 0.14), U(-0.25, 0.13), U(-0.62, 0.14), U(-0.86, 0.15), U(-0.92, 0.2, 1)],
    fade: { ust: 0.02, alt: 0.55, guc: 0.95, yuksek: 1 },
    katman: [
      sira(6, t => U(-0.82 + t * 1.6, 0.02), t => U(-0.92 + t * 1.9, -0.16 - Math.sin(t * Math.PI) * 0.12), 20, t => -4 + t * 8, R, 4),
      sira(7, t => U(-0.75 + t * 1.35, 0.12), t => U(-0.45 + t * 1.3, -0.3 - Math.sin(t * Math.PI) * 0.1), 22, -9, R, 6, 4),
      sira(5, t => U(-0.66 + t * 1.0, 0.15), t => U(-0.2 + t * 1.0, -0.14 - Math.sin(t * Math.PI) * 0.06), 16, -8, R, 5, 6)
    ],
    parla: [[U(-0.5, -0.17), U(0.0, -0.28), U(0.45, -0.24)]]
  }),
  // Geriye taralı: tutamlar alından tepeye uzanır, tarak izleri, belirgin parlaklık
  geri: (U, R, cx) => ({
    kutle: [U(-1.0, 0.36), U(-1.05, 0.18), U(-0.96, -0.02), U(-0.68, -0.2), U(-0.2, -0.27), U(0.3, -0.27), U(0.75, -0.18), U(0.98, 0.0), U(1.05, 0.18), U(1.0, 0.36),
      U(0.96, 0.36, 1), U(0.94, 0.24), U(0.75, 0.15), U(0.4, 0.12), U(0.08, 0.16), U(-0.25, 0.11), U(-0.62, 0.13), U(-0.9, 0.22), U(-0.96, 0.36, 1)],
    fade: { ust: 0.2, alt: 0.55, guc: 0.6 },
    katman: [
      kor(sira(4, t => U(-0.5 + t * 1.0, -0.1 - Math.sin(t * Math.PI) * 0.06), t => U(-0.68 + t * 1.36, -0.24 - Math.sin(t * Math.PI) * 0.06), 38, t => (t - 0.5) * 14, R, 3), 0.4),
      kirp(sira(3, t => U(-1.0, 0.42 - t * 0.1), t => U(-0.8 + t * 0.1, -0.3), 22, -5, R, 3)),
      kirp(ayna(cx, sira(3, t => U(-1.0, 0.42 - t * 0.1), t => U(-0.8 + t * 0.1, -0.3), 22, -5, R, 3))),
      kirp(kor(sira(7, t => U(-0.84 + t * 1.68, 0.18 - Math.sin(t * Math.PI) * 0.05), t => U(-1.0 + t * 2.0, -0.42), 30, t => (t - 0.5) * -16, R, 3), 0.6)),
      kirp(kor(sira(5, t => U(-0.6 + t * 1.2, 0.15), t => U(-0.5 + t * 1.0, -0.4), 18, t => (t - 0.5) * -10, R, 3), 0.6))
    ],
    tarak: true,
    parla: [[U(-0.55, -0.08), U(-0.1, -0.18), U(0.4, -0.16)], [U(-0.75, 0.06), U(-0.4, -0.04)]]
  }),
  // Yana taralı: solda ayrık, tutamlar sağa ve aşağı süpürülür, alna bir perçem düşer
  yana: (U, R, cx) => ({
    kutle: [U(-1.03, 0.4), U(-1.08, 0.2), U(-1.0, -0.02), U(-0.72, -0.2), U(-0.42, -0.26), U(0.1, -0.28), U(0.62, -0.22), U(0.98, -0.04), U(1.1, 0.18), U(1.05, 0.4),
      U(0.98, 0.38, 1), U(0.92, 0.26), U(0.7, 0.2), U(0.45, 0.24), U(0.2, 0.18), U(-0.15, 0.15), U(-0.5, 0.14), U(-0.88, 0.22), U(-0.97, 0.38, 1)],
    fade: { ust: 0.18, alt: 0.52, guc: 0.65 },
    katman: [
      sira(4, t => U(-0.5, -0.14 + t * 0.2), t => U(-1.07, 0.06 + t * 0.26), 15, 4, R, 3),
      sira(5, t => U(0.6 + t * 0.2, -0.1 + t * 0.1), t => U(1.06 + t * 0.02, 0.12 + t * 0.24), 15, -3, R, 3),
      sira(7, t => U(-0.42, -0.24 + t * 0.34), t => U(0.3 + t * 0.75, -0.24 + t * 0.4), 22, t => -10 + t * 4, R, 5, t => -6 + t * 3),
      sira(5, t => U(-0.4, -0.06 + t * 0.18), t => U(0.05 + t * 0.6, 0.16 + t * 0.1), 18, -7, R, 5, 3)
    ],
    ayrik: [U(-0.44, 0.13), U(-0.42, -0.06), U(-0.4, -0.26)],
    parla: [[U(-0.25, -0.17), U(0.2, -0.2), U(0.65, -0.12)]]
  }),
  // Dalgalı, orta boy: kulakların üstüne iner, S kıvrımlı tutamlar
  dalgali_e: (U, R, cx) => ({
    arka: [U(-1.16, 0.7), U(-1.22, 0.3), U(-1.05, -0.06), U(-0.6, -0.26), U(0.1, -0.3), U(0.7, -0.24), U(1.08, -0.04), U(1.24, 0.3), U(1.2, 0.72), U(0.9, 0.66), U(-0.9, 0.66)],
    kutle: [U(-1.04, 0.48), U(-1.12, 0.26), U(-1.03, -0.04), U(-0.7, -0.24), U(-0.1, -0.3), U(0.5, -0.27), U(0.95, -0.1), U(1.1, 0.2), U(1.06, 0.48),
      U(1.0, 0.5, 1), U(0.96, 0.4), U(0.82, 0.3), U(0.55, 0.26), U(0.25, 0.22), U(-0.05, 0.2), U(-0.35, 0.22), U(-0.68, 0.26), U(-0.92, 0.36), U(-1.0, 0.5, 1)],
    fade: null, kulakKapali: true,
    katman: [
      kor(sira(5, t => U(-0.9, -0.04 + t * 0.2), t => U(-1.2 - t * 0.12, 0.34 + t * 0.24 * (t % 0.5 ? 0.7 : 1)), 20, 9, R, 10, -15), 0.7),
      kor(ayna(cx, sira(5, t => U(-0.9, -0.04 + t * 0.2), t => U(-1.2 - t * 0.12, 0.34 + t * 0.24 * (t % 0.5 ? 0.7 : 1)), 20, 9, R, 10, -15)), 0.7),
      sira(7, t => U(-0.75 + t * 1.5, -0.12 - Math.sin(t * Math.PI) * 0.08), t => U(-0.9 + t * 1.8, -0.1 - Math.sin(t * Math.PI) * 0.2), 22, t => (t - 0.5) * 12, R, 5),
      sira(6, t => U(-0.1 - t * 0.55, -0.2 + t * 0.06), t => U(-0.35 - t * 0.68, 0.22 + t * 0.12), 21, 7, R, 5, -7),
      sira(6, t => U(0.0 + t * 0.6, -0.22 + t * 0.06), t => U(0.15 + t * 0.85, 0.2 + t * 0.14), 21, -8, R, 5, 6)
    ],
    parla: [[U(-0.6, -0.12), U(-0.1, -0.22), U(0.45, -0.18)]]
  }),
  // Dikleştirilmiş: sivri, yukarı kalkan tutamlar
  yukari: (U, R, cx) => ({
    kutle: [U(-1.03, 0.36), U(-1.06, 0.12), U(-0.9, -0.08), U(-0.5, -0.2), U(0, -0.24), U(0.5, -0.2), U(0.9, -0.08), U(1.06, 0.12), U(1.03, 0.36),
      U(0.97, 0.34, 1), U(0.92, 0.22), U(0.6, 0.16), U(0.2, 0.15), U(-0.2, 0.16), U(-0.6, 0.17), U(-0.92, 0.22), U(-0.97, 0.34, 1)],
    fade: { ust: 0.1, alt: 0.52, guc: 0.8 },
    katman: [
      sira(7, t => U(-0.86 + t * 1.72, 0.0), t => U(-1.08 + t * 2.16, -0.24 - Math.sin(t * Math.PI) * 0.1), 24, t => (t - 0.5) * 10, R, 12),
      sira(6, t => U(-0.7 + t * 1.4, 0.13), t => U(-0.82 + t * 1.7, -0.16 - Math.sin(t * Math.PI) * 0.12), 22, t => (0.5 - t) * 8, R, 10),
      sira(5, t => U(-0.5 + t * 1.0, 0.16), t => U(-0.62 + t * 1.3, -0.02 - Math.sin(t * Math.PI) * 0.06), 14, 3, R, 5)
    ],
    parla: [[U(-0.5, -0.06), U(0, -0.12), U(0.5, -0.07)]]
  }),
  // Kıvırcık: düşük fade, üstte sık bukleler
  kivircik_e: (U, R, cx) => ({
    kutle: [U(-1.04, 0.36), U(-1.1, 0.12), U(-0.98, -0.1), U(-0.62, -0.26), U(0, -0.32), U(0.62, -0.26), U(0.98, -0.1), U(1.1, 0.12), U(1.04, 0.36),
      U(0.97, 0.34, 1), U(0.92, 0.22), U(0.6, 0.16), U(0.2, 0.15), U(-0.2, 0.16), U(-0.6, 0.17), U(-0.92, 0.22), U(-0.97, 0.34, 1)],
    fade: { ust: 0.12, alt: 0.52, guc: 0.85 },
    katman: [], kivir: { v0: -0.3, v1: 0.16, uw: 1.06 }
  }),
  // Uzun: omuza inen, ortadan ayrık, uçları dışa kıvrılan
  uzun_e: (U, R, cx) => ({
    arka: [U(-1.2, 1.3), U(-1.28, 0.8), U(-1.22, 0.3), U(-1.04, -0.08), U(-0.55, -0.26), U(0.05, -0.3), U(0.6, -0.26), U(1.06, -0.08), U(1.24, 0.3), U(1.3, 0.8), U(1.22, 1.3), U(0.95, 1.4), U(-0.95, 1.4)],
    kutle: [U(-1.1, 0.7), U(-1.17, 0.3), U(-1.03, -0.05), U(-0.6, -0.24), U(0.05, -0.29), U(0.62, -0.24), U(1.05, -0.05), U(1.18, 0.3), U(1.12, 0.7),
      U(1.0, 0.66, 1), U(0.98, 0.42), U(0.84, 0.24), U(0.48, 0.14), U(0.08, 0.07, 1), U(-0.4, 0.14), U(-0.8, 0.24), U(-0.97, 0.42), U(-1.0, 0.66, 1)],
    fade: null, kulakKapali: true,
    katman: [
      sira(5, t => U(-1.0 + t * 0.06, 0.1 + t * 0.2), t => U(-1.28 - t * 0.04, 0.95 + t * 0.35), 20, 6, R, 6, -8),
      ayna(cx, sira(5, t => U(-1.0 + t * 0.06, 0.1 + t * 0.2), t => U(-1.28 - t * 0.04, 0.95 + t * 0.35), 20, 6, R, 6, -8)),
      kor(sira(5, t => U(-0.05 - t * 0.2, -0.24 + t * 0.06), t => U(-1.14 - t * 0.1, 0.55 + t * 0.6), 24, t => 14 + t * 6, R, 8, -4), 0.7),
      kor(ayna(cx, sira(5, t => U(-0.05 - t * 0.2, -0.24 + t * 0.06), t => U(-1.14 - t * 0.1, 0.55 + t * 0.6), 24, t => 14 + t * 6, R, 8, -4)), 0.7),
      kor(sira(3, t => U(-0.08, 0.02), t => U(-0.72 - t * 0.28, 0.2 + t * 0.12), 17, 6, R, 4), 0.7),
      kor(ayna(cx, sira(3, t => U(-0.08, 0.02), t => U(-0.72 - t * 0.28, 0.2 + t * 0.12), 17, 6, R, 4)), 0.7)
    ],
    ayrik: [U(0.06, 0.07), U(0.05, -0.1), U(0.04, -0.28)],
    parla: [[U(-0.7, -0.04), U(-0.3, -0.18)], [U(0.35, -0.18), U(0.75, -0.04)]]
  }),
  // Kazınmış: kafa derisine yakın, yalnızca doku
  kazinmis: (U, R, cx) => ({
    kutle: [U(-1.0, 0.44), U(-1.04, 0.2), U(-0.9, -0.02), U(-0.45, -0.1), U(0.45, -0.1), U(0.9, -0.02), U(1.04, 0.2), U(1.0, 0.44),
      U(0.97, 0.42, 1), U(0.93, 0.28), U(0.72, 0.2), U(0.35, 0.18), U(0, 0.19), U(-0.35, 0.18), U(-0.72, 0.2), U(-0.93, 0.28), U(-0.97, 0.42, 1)],
    fade: { ust: 0.25, alt: 0.55, guc: 0.5 }, kazima: true, katman: []
  }),
  // Açılmış (kel): yanlarda ve ensede kalan saç
  kel: (U, R, cx) => {
    const yan = kor(sira(3, t => U(-0.93, 0.28 + t * 0.14), t => U(-1.04, 0.36 + t * 0.22), 12, 2, R, 2), 0.6);
    return {
      kutle: null,
      yanKutle: [[U(-0.98, 0.6), U(-1.04, 0.42), U(-1.0, 0.28), U(-0.93, 0.25), U(-0.92, 0.38), U(-0.95, 0.6, 1)], [U(0.98, 0.6), U(1.04, 0.42), U(1.0, 0.28), U(0.93, 0.25), U(0.92, 0.38), U(0.95, 0.6, 1)]],
      fade: { ust: 0.16, alt: 0.58, guc: 0.45 }, kel: true,
      katman: [yan, ayna(cx, yan)]
    };
  }
};
export const ERKEK_MODELLER = M;

// Bukleler: kıvırcık saç için küçük, gölgeli spiraller
function bukleCiz(c, g, U, kv, r, grad, R) {
  let s = '', isik = '';
  const H = g.Hh, hw = g.hw;
  let n = 0;
  for (let v = kv.v1; v >= kv.v0 - 0.02; v -= 0.095) {
    // tepeye doğru daralan sıra
    const yy = (v - kv.v0) / (kv.v1 - kv.v0), gen = kv.uw * Math.sqrt(Math.max(0.05, 1 - Math.pow(1 - yy, 2) * 0.85));
    const adim = 0.21, kay = (n++ % 2) * adim / 2;
    for (let u = -gen + kay; u <= gen + 0.001; u += adim) {
      const q = U(u + (R() - 0.5) * 0.04, v + (R() - 0.5) * 0.03), rr = (0.12 + R() * 0.035) * hw;
      const a0 = R() * Math.PI * 2;
      s += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${rr.toFixed(1)}" fill="${grad}" stroke="${r.cizgi}" stroke-width="1" stroke-opacity=".35"/>`;
      // spiral içi: kıvrım çizgisi
      const a1 = a0 + 4.2, rx = rr * 0.55;
      s += `<path d="M${P(q[0] + Math.cos(a0) * rx, q[1] + Math.sin(a0) * rx)} A${rx.toFixed(1)} ${rx.toFixed(1)} 0 1 1 ${P(q[0] + Math.cos(a1) * rx * 0.6, q[1] + Math.sin(a1) * rx * 0.6)}" fill="none" stroke="${r.cizgi}" stroke-width="1.1" opacity=".5"/>`;
      if (v < kv.v0 + (kv.v1 - kv.v0) * 0.55 && u < gen * 0.5) isik += `M${P(q[0] - rr * 0.6, q[1] - rr * 0.2)} A${rr.toFixed(1)} ${rr.toFixed(1)} 0 0 1 ${P(q[0] + rr * 0.1, q[1] - rr * 0.7)} `;
    }
    void H;
  }
  return s + cizgi(isik, r.parla, 1.6, 0.55);
}

// Ana çizim. katman: 'arka' | 'on'. r: saç renk seti (sac.js).
export function erkekSacCiz(c, g, p, katman, anahtar, r, U0) {
  // kafa tepesinin üstündeki hacim bastırılır (saç kafaya oturur, kask/topuz gibi yükselmez)
  const bas = anahtar === 'kazinmis' ? 0.3 : anahtar === 'yukari' || anahtar === 'kivircik_e' ? 0.62 : 0.52;
  const U = (u, v, k) => U0(u, v < 0 ? v * bas : v, k);
  const R = tohum('sac:' + anahtar + ':' + (p.sacRenk || ''));
  const m = M[anahtar](U, R, g.cx);
  const H = g.Hh, cx = g.cx;
  // ortak dolgu: tepede ışıklı, alında koyu
  const dolgu = lg(c, 'eg' + katman[0], 0, g.y0 - H * 0.35, 0, g.y0 + H * 1.3, [[0, mix(r.isik, r.parla, 0.4)], [0.2, mix(r.ana, r.isik, 0.35)], [0.42, mix(r.ana, r.golge, 0.3)], [1, r.golge]]);
  const sapkaKlip = p.sapka ? ` clip-path="${klip(c, 'shk' + katman[0], `M${P(g.cx - g.hw * 3, g.y0 - H * 0.14)} L${P(g.cx + g.hw * 3, g.y0 - H * 0.14)} L${P(g.cx + g.hw * 3, g.y0 + H * 3)} L${P(g.cx - g.hw * 3, g.y0 + H * 3)} Z`)}"` : '';
  if (katman === 'arka') {
    if (!m.arka) return '';
    let s = yol(egri(m.arka, true), dolgu, `stroke="${r.cizgi}" stroke-width="2"`);
    s += yol(egri(m.arka, true), lg(c, 'egb', cx - g.hw * 1.3, 0, cx + g.hw * 1.3, 0, [[0, r.golge, 0.2], [0.3, r.cizgi, 0.55], [0.7, r.cizgi, 0.55], [1, r.golge, 0.3]]));
    return `<g${sapkaKlip}>${s}</g>`;
  }
  const yk = `url(#${c.id}yk)`;
  let s = '';
  // yanlar: kısa saç / fade (kafa derisine yakın, aşağı doğru açılan)
  if (m.fade) {
    const f = m.fade, pid = c.id + 'fd';
    c.defs.push(`<pattern id="${pid}" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="1.3" height="2.4" fill="${r.cizgi}"/></pattern>`);
    const ust = g.y0 + H * f.ust, alt = g.y0 + H * f.alt;
    const fg = lg(c, 'fdg', 0, ust, 0, alt, [[0, r.ana, f.guc * 0.92], [0.55, r.ana, f.guc * 0.45], [1, r.ana, 0]]);
    const fp = lg(c, 'fdp', 0, ust, 0, alt, [[0, '#fff', 1], [1, '#fff', 0.15]]);
    c.defs.push(`<mask id="${c.id}fdm"><rect x="${(cx - g.hw * 2).toFixed(1)}" y="${(g.y0 - H).toFixed(1)}" width="${(g.hw * 4).toFixed(1)}" height="${(H * 3).toFixed(1)}" fill="${fp}"/></mask>`);
    let yan = '';
    for (const k of [-1, 1]) {
      const d = `M${P(cx + k * g.hw * (f.yuksek ? 0.5 : 0.62), g.y0 - H * 0.05)} L${P(cx + k * g.hw * 1.2, g.y0 - H * 0.05)} L${P(cx + k * g.hw * 1.2, alt)} L${P(cx + k * g.hw * 0.86, alt)} C${P(cx + k * g.hw * 0.84, ust + (alt - ust) * 0.5)} ${P(cx + k * g.hw * 0.76, ust)} ${P(cx + k * g.hw * 0.62, ust - H * 0.04)} Z`;
      yan += yol(d, fg) + yol(d, `url(#${pid})`, `opacity="${(f.guc * 0.45).toFixed(2)}" mask="url(#${c.id}fdm)"`);
    }
    s += `<g clip-path="${yk}">${yan}</g>`;
  }
  // yüze düşen gölge
  const golgeKaynak = (m.kutle ? yol(egri(m.kutle, true), r.cizgi) : '') + m.katman.flat().map(t => yol(tutamYol(t).d, r.cizgi)).join('');
  s += `<g clip-path="${yk}" opacity=".26" transform="translate(2 6)">${golgeKaynak}</g>`;
  let ic = '';
  if (m.kazima) {
    const pid = c.id + 'kzp';
    c.defs.push(`<pattern id="${pid}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="1.1" height="1.9" fill="${r.cizgi}"/></pattern>`);
    ic += yol(egri(m.kutle, true), mix(r.ana, p._ten || '#c08a62', 0.38), 'opacity=".9"');
    ic += yol(egri(m.kutle, true), `url(#${pid})`, 'opacity=".55"');
    ic += yol(egri(m.kutle, true), lg(c, 'kzg', 0, g.y0 - H * 0.1, 0, g.y0 + H * 0.4, [[0, '#fff', 0.14], [0.4, '#fff', 0], [1, r.cizgi, 0.25]]));
    // saç çizgisi: hafif tırtıklı
    ic += cizgi(egri(m.kutle.slice(9)), r.cizgi, 1.4, 0.35);
    return s + kubbe(c, g, U0, 0.03, ic);
  }
  if (m.kel) {
    ic += `<ellipse cx="${U(-0.25, 0.06)[0].toFixed(1)}" cy="${U(-0.25, 0.06)[1].toFixed(1)}" rx="${(g.hw * 0.36).toFixed(1)}" ry="${(H * 0.05).toFixed(1)}" fill="#fff" opacity=".3"/>`;
    for (const pts of m.yanKutle) ic += yol(egri(pts, true), dolgu, `stroke="${r.cizgi}" stroke-width="1.1" stroke-opacity=".6"`);
  }
  if (m.kutle) {
    ic += yol(egri(m.kutle, true), dolgu, `stroke="${r.cizgi}" stroke-width="2" stroke-linejoin="round"`);
    // kütlenin iç gölgesi: kenarlar ve alın hattı koyu
    ic += yol(egri(m.kutle, true), lg(c, 'egk', cx - g.hw * 1.2, 0, cx + g.hw * 1.2, 0, [[0, r.cizgi, 0.35], [0.25, r.cizgi, 0.1], [0.7, r.cizgi, 0.12], [1, r.cizgi, 0.5]]));
  }
  if (m.kivir) {
    // objectBoundingBox radyal gradyan: her bukle için ortak
    c.defs.push(`<radialGradient id="${c.id}bkg" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="${r.isik}"/><stop offset=".55" stop-color="${r.ana}"/><stop offset="1" stop-color="${r.cizgi}"/></radialGradient>`);
    ic += bukleCiz(c, g, U, m.kivir, r, `url(#${c.id}bkg)`, R);
  }
  // tutam katmanları: arkadan öne; her katman alttakine gölge düşürür
  m.katman.forEach((tl, i) => {
    let kat = '', gol = '', parla = '';
    for (const t of tl) {
      const ty = tutamYol(t);
      gol += yol(ty.d, r.cizgi);
      kat += yol(ty.d, dolgu, `stroke="${r.cizgi}" stroke-width="1" stroke-opacity=".5"`);
      // tutamın sırtındaki ışık: tepeye yakın olanlar daha parlak
      const yuk = Math.max(0, Math.min(1, (g.y0 + H * 0.25 - Math.min(t.k[1], t.u[1])) / (H * 0.5)));
      const a = [t.k[0] + (ty.p1[0] - t.k[0]) * 0.6, t.k[1] + (ty.p1[1] - t.k[1]) * 0.6];
      parla += cizgi(`M${pt(a)} Q${pt(ty.p1)} ${P((ty.p1[0] + ty.p2[0]) / 2, (ty.p1[1] + ty.p2[1]) / 2)}`, r.parla, Math.max(1.4, t.w * 0.2), 0.26 + yuk * 0.5);
      parla += cizgi(`M${P((ty.p1[0] + ty.p2[0]) / 2, (ty.p1[1] + ty.p2[1]) / 2)} Q${pt(ty.p2)} ${P(ty.p2[0] + (t.u[0] - ty.p2[0]) * 0.6, ty.p2[1] + (t.u[1] - ty.p2[1]) * 0.6)}`, r.cizgi, 0.9, 0.35);
    }
    let parca = (i > 0 ? `<g opacity=".38" transform="translate(1.2 2.6)">${gol}</g>` : '') + kat + parla;
    if (tl.kirp && m.kutle) parca = `<g clip-path="${klip(c, 'egc' + i, egri(m.kutle, true))}">${parca}</g>`;
    ic += parca;
  });
  // parlaklık bandı (kütlenin içine)
  if (m.parla && m.kutle) {
    let pl = '';
    for (const t of m.parla) pl += isikBandi(t, r, g.hw * 0.13);
    pl += sacGolge(g, U, r);
    ic += `<g clip-path="${klip(c, 'egp', egri(m.kutle, true) + ' ' + m.katman.flat().map(t => tutamYol(t).d).join(' '))}">${pl}</g>`;
  }
  if (m.tarak) for (let i = 0; i < 7; i++) { const t = i / 6; ic += cizgi(egri([U(-0.62 + t * 1.24, 0.12), U(-0.55 + t * 1.12, -0.04), U(-0.45 + t * 0.92, -0.2)]), r.cizgi, 1, 0.4); }
  if (m.ayrik) ic += cizgi(egri(m.ayrik), mix(r.cizgi, p._ten || '#c08a62', 0.3), 2, 0.75);
  // kısa modeller kafatasını sarar: kütle, başın biraz genişletilmiş kubbesine kırpılır (köşeli kask görüntüsü olmaz)
  const ek = { kisa_e: 0.1, fade: 0.12, yana: 0.11, geri: 0.1, yukari: 0.24, kivircik_e: 0.2 }[anahtar];
  if (ek !== undefined) ic = kubbe(c, g, U0, ek, ic);
  return s + `<g${sapkaKlip}>${ic}</g>`;
}
function kubbe(c, g, U0, ek, ic) {
  const m0 = U0(0, 0.46), pts = [];
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, ux = Math.cos(a), uy = Math.sin(a); pts.push([m0[0] + ux * g.hw * (1.1 + ek * 0.3), m0[1] + uy * (uy < 0 ? g.Hh * (0.46 + ek) : g.Hh * 0.8)]); }
  return `<g clip-path="${klip(c, 'ekb', egri(pts, true))}">${ic}</g>`;
}
export const ERKEK_KULAK_KAPALI = new Set(['dalgali_e', 'uzun_e']);
