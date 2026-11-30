import * as THREE from 'three';
import { box, cyl, sph, rnd } from '../prims.js';

// Gece sokağı: binalar, ekip minibüsü, kuyumcu vitrini, konteynerler.
// Mekânı verilen gruba kurar; animasyon gerekiyorsa (t => ...) döndürür.
export default function sokak(g) {
  box(g, 30, 0.1, 40, 0x24262c, 0, -0.05, -8);
  for (const x of [-3.6, 3.6]) box(g, 1.6, 0.16, 40, 0x6a6a70, x, 0.08, -8);
  for (let i = 0; i < 8; i++) box(g, 0.14, 0.02, 1.2, 0xe9e2cf, 0, 0.01, -1 - i * 2.6);
  const R = rnd(11);
  for (const side of [-1, 1]) for (let i = 0; i < 7; i++) {
    const h = 4 + R() * 4, z = 1 - i * 3.2, col = [0x6a4a3a, 0x4a4f5e, 0x7a6a52, 0x54423a][(R() * 4) | 0];
    box(g, 3, h, 3, col, side * 5.9, h / 2, z);
    for (let k = 0; k < 6; k++) if (R() < 0.55) box(g, 0.05, 0.55, 0.45, 0xffd070, side * 4.38, 1.6 + ((k / 2) | 0) * 1.3, z - 0.8 + (k % 2) * 1.4, 0xffb030);
  }
  box(g, 12, 9, 2, 0x3a3f4e, 0, 4.5, -22);
  const v = new THREE.Group(); g.add(v); v.position.set(-2.1, 0, -4.2); v.rotation.y = 0.25;      // ekip minibüsü
  box(v, 1.9, 1.5, 4, 0xf4f4f0, 0, 1.15, 0); box(v, 1.92, 0.3, 4.02, 0x1f4fa8, 0, 0.95, 0); box(v, 1.94, 0.5, 2.6, 0x1a2230, 0, 1.55, 0.3);
  for (const [x, z] of [[-0.95, 1.3], [0.95, 1.3], [-0.95, -1.3], [0.95, -1.3]]) { const w = cyl(v, 0.36, 0.36, 0.25, 0x111111, x, 0.36, z); w.rotation.z = Math.PI / 2; }
  const lr = box(v, 0.5, 0.16, 0.3, 0xff2020, -0.35, 1.98, 0.6, 0xff0000), lb = box(v, 0.5, 0.16, 0.3, 0x2040ff, 0.35, 1.98, 0.6, 0x0020ff);
  box(g, 2.2, 1.6, 0.12, 0xffe2a0, 4.35, 1.5, -1.6, 0xd09a30).rotation.y = Math.PI / 2;                 // kuyumcu vitrini
  box(g, 2.6, 0.5, 0.2, 0x8a2020, 4.3, 2.75, -1.6).rotation.y = Math.PI / 2;
  cyl(g, 0.06, 0.08, 4.4, 0x2a2a2e, 3.0, 2.2, -5.5); sph(g, 0.22, 0xffe0a0, 2.6, 4.3, -5.5, 0xffc060); box(g, 0.7, 0.06, 0.06, 0x2a2a2e, 2.8, 4.4, -5.5);
  box(g, 1.3, 1.1, 0.9, 0x2f6a3a, -3.5, 0.7, -9); box(g, 1.3, 1.1, 0.9, 0x2f6a3a, -3.5, 0.7, -10.2);     // konteynerler
  return t => { const on = Math.floor(t * 4) % 2; lr.material.emissive.setHex(on ? 0xff0000 : 0x220000); lb.material.emissive.setHex(on ? 0x000022 : 0x0030ff); };
}
