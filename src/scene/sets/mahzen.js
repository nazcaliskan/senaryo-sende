import { box, cyl, sph, rnd } from '../prims.js';

// Mahzen: taş duvarlar, fıçılar, demir kapı, sandık, mum.
// Mekânı verilen gruba kurar; animasyon gerekiyorsa (t => ...) döndürür.
export default function mahzen(g) {
  box(g, 14, 0.1, 14, 0x4a4640, 0, -0.05, -2); box(g, 14, 5, 0.4, 0x3a3632, 0, 2.5, -5.2);
  for (const x of [-5, 5]) box(g, 0.4, 5, 14, 0x34302c, x, 2.5, -2);
  box(g, 14, 0.3, 14, 0x2a2622, 0, 4.3, -2); for (const z of [-4, -2, 0]) box(g, 10, 0.25, 0.3, 0x3a2a1c, 0, 4.05, z);
  const R = rnd(3); for (let i = 0; i < 22; i++) box(g, 0.7 + R() * 0.6, 0.35, 0.05, 0x46423c, -4.4 + R() * 8.8, 0.4 + R() * 3.4, -4.98);
  for (let i = 0; i < 3; i++) { const b = cyl(g, 0.55, 0.55, 1.3, 0x6a4426, -3.7, 0.55, -4 + i * 1.25); b.rotation.x = Math.PI / 2; const r1 = cyl(g, 0.57, 0.57, 0.08, 0x2a2a2a, -3.7, 0.55, -4.35 + i * 1.25); r1.rotation.x = Math.PI / 2; }
  const b2 = cyl(g, 0.55, 0.55, 1.3, 0x5a3a20, -3.7, 1.5, -3.4); b2.rotation.x = Math.PI / 2;
  box(g, 2.2, 2.4, 0.4, 0x3a2a1c, 3.7, 1.2, -4.8); for (let i = 0; i < 10; i++) cyl(g, 0.06, 0.07, 0.36, 0x2f5a3a, 2.9 + (i % 5) * 0.4, 0.9 + ((i / 5) | 0) * 0.9, -4.6, 0x061008);
  box(g, 1.7, 2.7, 0.1, 0x1c1f24, 0, 1.35, -4.97); box(g, 1.4, 2.4, 0.12, 0x2f353d, 0, 1.2, -4.93, 0x0a0c10);            // demir kapı
  for (const x of [-0.5, 0.5]) for (const y of [0.4, 1.2, 2.0]) sph(g, 0.05, 0x8a8f96, x, y, -4.86); sph(g, 0.09, 0x9a7a3a, 0.5, 1.2, -4.84);
  box(g, 1.5, 0.7, 0.9, 0x6a4424, 0, 0.35, -2.9); box(g, 1.54, 0.26, 0.94, 0x7a5230, 0, 0.83, -2.9);                       // sandık
  for (const x of [-0.5, 0.5]) box(g, 0.1, 0.98, 0.96, 0xc9a84a, x, 0.49, -2.9); sph(g, 0.08, 0xd9b45a, 0, 0.62, -2.43, 0x4a3a10);
  box(g, 0.6, 0.6, 0.6, 0x5a4028, -1.7, 0.3, -2.3); cyl(g, 0.045, 0.045, 0.26, 0xf5f0e0, -1.7, 0.73, -2.3);
  const fl = sph(g, 0.06, 0xffc040, -1.7, 0.92, -2.3, 0xff9020);
  return t => { fl.scale.setScalar(1 + Math.sin(t * 13) * 0.22); fl.position.y = 0.92 + Math.sin(t * 17) * 0.008; };
}
