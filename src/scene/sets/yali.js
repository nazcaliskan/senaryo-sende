import { box, cyl, sph, rnd } from '../prims.js';

// Yalı salonu: parke, sütunlar, Boğaz, yemek masası, piyano, avize.
// Mekânı verilen gruba kurar; animasyon gerekiyorsa (t => ...) döndürür.
export default function yali(g) {
  box(g, 30, 0.1, 30, 0x7a4c2e, 0, -0.05, -4);                       // parke
  box(g, 6.4, 0.02, 3.2, 0x8a2c34, 0, 0.01, -1.2);                   // halı
  for (const x of [-7, -3.5, 0, 3.5, 7]) box(g, 0.55, 4.2, 0.4, 0xf0e6d2, x, 2.1, -5);   // sütunlar
  box(g, 16, 0.7, 0.4, 0xf0e6d2, 0, 0.35, -5); box(g, 16, 0.6, 0.4, 0xf0e6d2, 0, 4.1, -5);
  for (const x of [-7.6, 7.6]) box(g, 1.0, 4.2, 0.3, 0x7a1f2a, x, 2.1, -4.8);            // perdeler
  box(g, 60, 0.1, 30, 0x1f4f86, 0, -0.4, -24, 0x0a2040);                                 // Boğaz
  const R = rnd(7); for (let i = 0; i < 26; i++) { const w = 1 + R() * 1.6, h = 0.8 + R() * 2.2; box(g, w, h, 1, 0x1a2438, -24 + i * 1.9, h / 2 - 0.3, -34, R() < 0.6 ? 0x554420 : 0); }
  sph(g, 0.9, 0xfff3c8, 7, 9, -36, 0xfff3c8);                                            // ay
  box(g, 4.6, 0.08, 1.3, 0xf7f2e8, 0, 0.8, -2.6); box(g, 4.4, 0.75, 1.1, 0x5a3a22, 0, 0.38, -2.6);   // masa
  for (const x of [-1.5, 0, 1.5]) { cyl(g, 0.03, 0.05, 0.3, 0xd9b45a, x, 0.99, -2.6); sph(g, 0.05, 0xffd070, x, 1.2, -2.6, 0xffb040); }
  for (const x of [-1.8, -0.6, 0.6, 1.8]) box(g, 0.45, 1.1, 0.1, 0x6a4326, x, 0.75, -3.4);          // sandalyeler
  box(g, 1.7, 1.0, 1.1, 0x111114, 4.4, 0.5, -3.2); box(g, 1.7, 0.06, 0.35, 0xf5f5f0, 4.4, 0.86, -2.55);   // piyano
  for (let i = 0; i < 7; i++) sph(g, 0.09, 0xffe0a0, Math.cos(i) * 0.5, 3.5 + Math.sin(i * 2) * 0.12, -1.6 + Math.sin(i) * 0.5, 0xffc060);   // avize
  cyl(g, 0.02, 0.02, 0.8, 0xd9b45a, 0, 4.0, -1.6);
  box(g, 0.9, 1.3, 0.06, 0xd9b45a, -4.6, 2.2, -4.75); box(g, 0.75, 1.15, 0.07, 0x3a4a5a, -4.6, 2.2, -4.72);   // portre
}
