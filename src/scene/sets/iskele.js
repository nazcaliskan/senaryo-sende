import * as THREE from 'three';
import { box, cyl, sph, rnd } from '../prims.js';

// Gece iskelesi: ahşap iskele, fener, karşı kıyı ışıkları, sandal.
// Mekânı verilen gruba kurar; animasyon gerekiyorsa (t => ...) döndürür.
export default function iskele(g) {
  box(g, 90, 0.1, 90, 0x10305a, 0, -0.6, -25, 0x061630);
  box(g, 5.6, 0.2, 18, 0x7a5636, 0, -0.1, -4);
  for (let i = 0; i < 18; i++) box(g, 5.6, 0.02, 0.05, 0x553a22, 0, 0.01, 4.5 - i);
  for (const x of [-2.65, 2.65]) for (const z of [3, -1, -5, -9, -12.8]) { cyl(g, 0.11, 0.13, 1.3, 0x4a321e, x, 0.45, z); if (z > -12) box(g, 0.04, 0.04, 4, 0xc9b48a, x, 0.95, z - 2); }
  cyl(g, 0.06, 0.08, 3.6, 0x22242a, 2.5, 1.9, -3.2); sph(g, 0.2, 0xffe0a0, 2.5, 3.75, -3.2, 0xffc060);
  const R = rnd(5); for (let i = 0; i < 34; i++) { const w = 1 + R() * 1.8, hh = 0.8 + R() * 2.6; box(g, w, hh, 1, 0x141c30, -32 + i * 1.95, hh / 2 - 0.5, -52, R() < 0.65 ? 0x66501e : 0); }
  sph(g, 1.3, 0xfff3c8, -9, 12, -56, 0xfff3c8);
  const boat = new THREE.Group(); g.add(boat); boat.position.set(-4.4, -0.42, -3.5); boat.rotation.y = 0.15;
  box(boat, 1.25, 0.42, 3.6, 0x8a3020, 0, 0, 0); box(boat, 0.95, 0.1, 3.2, 0xc9a070, 0, 0.2, 0); box(boat, 1.0, 0.06, 0.25, 0x6a4426, 0, 0.26, 0.4);
  return t => { boat.position.y = -0.42 + Math.sin(t * 1.1) * 0.05; boat.rotation.z = Math.sin(t * 0.8) * 0.05; };
}
