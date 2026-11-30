import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, isikli } from './_ortak.js';

// Genç odası: ahşap zemin, leylak duvarlar, pencere ve gece göğü, yatak, çalışma masası ve lamba,
// posterler, ip ışıklar, halı, sehpada bakır cezve (ısınınca parlar).
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [10, 30] },
  async kur(g, { doku, model }) {
    const [zemin, duvar] = await Promise.all([doku('wood_floor', 0.5, 0.5), doku('plastered_wall', 0.5, 0.5, { color: 0xcbb8e6 })]);
    kutu(g, 12, 0.1, 12, zemin, 0, -0.05, -1);
    kutu(g, 12, 5, 0.2, duvar, 0, 2.5, -4); for (const x of [-5.2, 5.2]) kutu(g, 0.2, 5, 12, duvar, x, 2.5, -1);
    const hali = silindir(g, 1.9, 1.9, 0.02, mat(0xe98aa8, 0.95), 0, 0.012, -0.9, 48); hali.userData.golgesiz = true;
    // pencere ve gökyüzü
    kutu(g, 2.2, 2.0, 0.05, isikli(0x101a3a, 0.8), 0.3, 2.6, -3.88).userData.golgesiz = true;
    kutu(g, 2.4, 0.12, 0.14, mat(0xf5f0e6, 0.5), 0.3, 1.55, -3.85); kutu(g, 0.1, 2.0, 0.1, mat(0xf5f0e6, 0.5), 0.3, 2.6, -3.84);
    kure(g, 0.14, isikli(0xfff3c8, 1.3), 0.9, 3.1, -3.86);
    // yatak
    kutu(g, 2.3, 0.45, 3.4, mat(0xf5f0e6, 0.7), -3.8, 0.3, -2); kutu(g, 2.25, 0.22, 3.2, mat(0x7a9be0, 0.9), -3.8, 0.62, -1.8);
    kutu(g, 1.5, 0.22, 0.6, mat(0xffffff, 0.9), -3.8, 0.82, -3.3); kutu(g, 2.4, 1.3, 0.12, mat(0xe9dcc8, 0.6), -3.8, 0.8, -3.85);
    // masa ve lamba
    const [masa, lamba] = await Promise.all([model('SchoolDesk_01', { boy: 1.4, eksen: 'x' }), model('desk_lamp_arm_01', { boy: 0.55, eksen: 'y' })]);
    masa.position.set(3.4, 0, -3.3); g.add(masa); const mb = new THREE.Box3().setFromObject(masa);
    lamba.position.set(3.9, mb.max.y, -3.4); lamba.rotation.y = -0.6; g.add(lamba); isik(g, 0xffe0b0, 4, 3.7, mb.max.y + 0.45, -3.2, 5);
    // posterler
    for (const [x, y, c] of [[-1.9, 3.0, 0xf2a03a], [-2.9, 2.2, 0x4ac0b0], [2.6, 3.1, 0xe0507a]]) kutu(g, 0.8, 1.0, 0.02, mat(c, 0.8), x, y, -3.88);
    // ip ışıklar
    const ampuller = [];
    for (let i = 0; i < 16; i++) { const c = [0xffb020, 0xff4a80, 0x40b0ff][i % 3]; const a = kure(g, 0.05, isikli(c, 3), -4.6 + i * 0.6, 4.3 + Math.sin(i * 1.3) * 0.12, -3.85); a.userData.golgesiz = true; ampuller.push(a); }
    isik(g, 0xffc080, 3, 0, 4.0, -3.3, 7);
    // sehpa ve cezve
    silindir(g, 0.5, 0.5, 0.05, mat(0xf5f0e6, 0.5), 0, 0.5, -1.6, 32); silindir(g, 0.06, 0.2, 0.47, mat(0xe9dcc8, 0.5), 0, 0.25, -1.6);
    const cezve = silindir(g, 0.1, 0.13, 0.2, new THREE.MeshStandardMaterial({ color: 0xc8783a, metalness: 1, roughness: 0.3, emissive: 0x301000 }), 0, 0.63, -1.6, 24);
    kutu(g, 0.3, 0.03, 0.03, mat(0x5a3a22, 0.6), 0.24, 0.71, -1.6);
    silindir(g, 0.07, 0.05, 0.08, mat(0xffffff, 0.3), -0.25, 0.56, -1.5); silindir(g, 0.11, 0.11, 0.015, mat(0xffffff, 0.3), -0.25, 0.53, -1.5);
    return t => { cezve.material.emissive.setRGB(0.25 + 0.2 * Math.sin(t * 3), 0.08, 0); ampuller.forEach((a, i) => { a.material.emissiveIntensity = 2.5 + Math.sin(t * 2 + i) * 0.8; }); };
  }
};
