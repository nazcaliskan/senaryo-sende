import * as THREE from 'three';
import { L, box, cyl, sph } from '../prims.js';

// Eski gazino: sahne, perdeler, masalar, bar, papağan kafesi.
// Mekânı verilen gruba kurar; animasyon gerekiyorsa (t => ...) döndürür.
export default function gazino(g) {
  box(g, 30, 0.1, 30, 0x4a1420, 0, -0.05, -5);
  box(g, 9, 0.5, 3, 0x2a1810, 0, 0.25, -7.5);                                                          // sahne
  for (let i = 0; i < 15; i++) box(g, 0.75, 6, 0.3 + (i % 2) * 0.15, i % 2 ? 0x8a1424 : 0xa01a2c, -5.3 + i * 0.75, 3, -9);
  box(g, 12, 0.8, 0.6, 0x6a0f1c, 0, 5.8, -8.6);
  for (const x of [-2.2, 0, 2.2]) sph(g, 0.16, 0xfff0c0, x, 5.2, -7.2, 0xffd080);
  cyl(g, 0.03, 0.03, 1.4, 0xc0c0c0, 0, 1.2, -7.2); sph(g, 0.09, 0x333333, 0, 1.95, -7.2);                // mikrofon
  const tb = (x, z, r) => { cyl(g, r, r, 0.06, 0xf7f2e8, x, 0.78, z, 0, 28); cyl(g, 0.07, 0.25, 0.75, 0x2a1810, x, 0.38, z); sph(g, 0.07, 0xffd080, x, 0.9, z, 0xffa030); };
  tb(0, -2.3, 1.15); tb(-3.6, -4.2, 0.7); tb(3.6, -4.2, 0.7); tb(-5.6, -1.6, 0.7); tb(5.6, -1.6, 0.7);
  box(g, 0.6, 1.1, 5, 0x2a1810, 8, 0.55, -4); box(g, 0.3, 3, 5, 0x1a0c08, 8.6, 1.5, -4);                 // bar
  for (let i = 0; i < 9; i++) cyl(g, 0.06, 0.07, 0.35, [0x3fa060, 0xc09030, 0x9a3030][i % 3], 8.4, 1.9 + (i % 2) * 0.7, -6 + i * 0.5, 0x101010);
  box(g, 3.2, 0.5, 0.08, 0xff4a9a, -6.5, 3.6, -8.7, 0xff2080);                                          // neon
  const kf = new THREE.Group(); g.add(kf); kf.position.set(3.6, 0.5, -6.9);                             // papağan kafesi
  cyl(kf, 0.03, 0.03, 1.5, 0xc9a84a, 0, 0.75, 0);
  const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xd9b45a, wireframe: true })); cage.position.y = 1.9; kf.add(cage);
  const bird = sph(kf, 0.15, 0x2fb050, 0, 1.75, 0); sph(kf, 0.1, 0x3fc060, 0.02, 1.95, 0.05); const bk = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 8), L(0xffb020)); bk.position.set(0.02, 1.94, 0.17); bk.rotation.x = Math.PI / 2; kf.add(bk);
  return t => { bird.position.y = 1.75 + Math.abs(Math.sin(t * 2.2)) * 0.04; };
}
