import { box, cyl, sph, rnd } from '../prims.js';

// Sabah bahçesi: yalının cephesi, ağaçlar, çiçekler, kahvaltı masası.
// Mekânı verilen gruba kurar; animasyon gerekiyorsa (t => ...) döndürür.
export default function bahce(g) {
  box(g, 80, 0.1, 80, 0x6fae5a, 0, -0.05, -10); box(g, 3, 0.02, 22, 0xd9cfb4, 0, 0.01, -5);
  box(g, 40, 0.06, 80, 0x3b8fd0, 32, -0.03, -10, 0x0a3050);
  box(g, 16, 7, 3, 0xf4efe4, 0, 3.5, -13); box(g, 17, 0.6, 4, 0x8a3a2a, 0, 7.3, -13); box(g, 17, 0.25, 3.6, 0xe4dccb, 0, 3.6, -12.6);
  for (const y of [1.9, 5.3]) for (let i = 0; i < 5; i++) { const x = -6 + i * 3; if (y < 3 && i === 2) continue; box(g, 1.3, 1.8, 0.1, 0x4a6a8a, x, y, -11.45); box(g, 0.32, 1.8, 0.08, 0x5a7a5a, x - 0.85, y, -11.42); box(g, 0.32, 1.8, 0.08, 0x5a7a5a, x + 0.85, y, -11.42); }
  box(g, 1.7, 2.7, 0.1, 0x5a3a22, 0, 1.35, -11.45);
  for (const [x, z, s] of [[-6.5, -5, 1.3], [6.5, -6.5, 1.5], [-9, -10, 1.7], [9.5, -2, 1.2], [-4.5, -9.5, 1.0]]) { cyl(g, 0.18 * s, 0.24 * s, 2.2 * s, 0x6a4a2a, x, 1.1 * s, z); sph(g, 1.3 * s, 0x4f8a4b, x, 2.9 * s, z); sph(g, 0.9 * s, 0x69a35c, x - 0.5 * s, 3.4 * s, z + 0.3); }
  const R = rnd(9); for (let i = 0; i < 26; i++) sph(g, 0.1, [0xff6a8a, 0xffd04a, 0xffffff, 0xc080ff][i % 4], (R() < 0.5 ? -1 : 1) * (1.8 + R() * 0.8), 0.12, 2 - R() * 12);
  box(g, 2.8, 0.06, 1.3, 0xffffff, 0, 0.8, -2.6); box(g, 2.6, 0.74, 1.1, 0xf2ece0, 0, 0.4, -2.6);
  cyl(g, 0.14, 0.16, 0.22, 0xd9b45a, 0.2, 0.95, -2.6); cyl(g, 0.1, 0.12, 0.16, 0xd9b45a, 0.2, 1.14, -2.6);
  for (const x of [-0.9, -0.4, 0.8]) { cyl(g, 0.16, 0.16, 0.02, 0xffffff, x, 0.845, -2.4); cyl(g, 0.05, 0.035, 0.09, 0xc04030, x + 0.2, 0.88, -2.75, 0x200000); }
  for (const x of [-1.1, 0, 1.1]) box(g, 0.45, 1.05, 0.08, 0xf5f0e6, x, 0.72, -3.4);
}
