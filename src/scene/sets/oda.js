import { box, cyl, sph } from '../prims.js';

// Genç odası: yatak, çalışma masası, sehpada bakır cezve.
// Mekânı verilen gruba kurar; animasyon gerekiyorsa (t => ...) döndürür.
export default function oda(g) {
  box(g, 12, 0.1, 12, 0xcaa678, 0, -0.05, -1);
  box(g, 12, 5, 0.2, 0xcbb8e6, 0, 2.5, -4); box(g, 0.2, 5, 12, 0xbfa9de, -5.2, 2.5, -1); box(g, 0.2, 5, 12, 0xbfa9de, 5.2, 2.5, -1);
  cyl(g, 1.9, 1.9, 0.03, 0xe98aa8, 0, 0.02, -0.9, 0, 32);                                              // halı
  box(g, 2.2, 2.0, 0.06, 0x101a3a, 0.3, 2.6, -3.88, 0x0a1230); box(g, 2.4, 0.12, 0.14, 0xf5f0e6, 0.3, 1.55, -3.85); box(g, 0.1, 2.0, 0.1, 0xf5f0e6, 0.3, 2.6, -3.84);
  sph(g, 0.22, 0xfff3c8, 0.9, 3.1, -3.8, 0xfff3c8);
  box(g, 2.3, 0.5, 3.4, 0xf5f0e6, -3.8, 0.35, -2); box(g, 2.3, 0.2, 3.4, 0x7a9be0, -3.8, 0.68, -1.8); box(g, 1.6, 0.25, 0.7, 0xffffff, -3.8, 0.85, -3.3); box(g, 2.4, 1.3, 0.15, 0xe9dcc8, -3.8, 0.75, -3.85);
  box(g, 2.0, 0.08, 0.9, 0xe9dcc8, 3.6, 1.0, -3.3); for (const x of [2.7, 4.5]) box(g, 0.08, 1.0, 0.8, 0xe9dcc8, x, 0.5, -3.3);
  cyl(g, 0.05, 0.12, 0.5, 0x33333a, 4.2, 1.3, -3.4); sph(g, 0.16, 0xffe6a0, 4.2, 1.62, -3.4, 0xffc860);
  for (const [x, y, c] of [[-1.9, 3.0, 0xf2a03a], [-2.9, 2.2, 0x4ac0b0], [2.6, 3.1, 0xe0507a]]) box(g, 0.8, 1.0, 0.03, c, x, y, -3.88);
  for (let i = 0; i < 16; i++) sph(g, 0.06, [0xffd86a, 0xff8ab0, 0x8ad8ff][i % 3], -4.6 + i * 0.6, 4.3 + Math.sin(i * 1.3) * 0.12, -3.85, [0xffb020, 0xff4a80, 0x40b0ff][i % 3]);
  cyl(g, 0.5, 0.5, 0.06, 0xf5f0e6, 0, 0.5, -1.6, 0, 24); cyl(g, 0.06, 0.2, 0.47, 0xe9dcc8, 0, 0.25, -1.6);   // sehpa
  const cz = cyl(g, 0.1, 0.13, 0.2, 0xc8783a, 0, 0.64, -1.6, 0x301000); box(g, 0.3, 0.03, 0.03, 0x5a3a22, 0.24, 0.72, -1.6);
  cyl(g, 0.07, 0.05, 0.08, 0xffffff, -0.25, 0.57, -1.5); cyl(g, 0.11, 0.11, 0.015, 0xffffff, -0.25, 0.535, -1.5);
  return t => { cz.material.emissive.setRGB(0.25 + 0.2 * Math.sin(t * 3), 0.08, 0); };
}
