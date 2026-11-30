import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, isikli } from './_ortak.js';

// Eski gazino: eskimiş ahşap zemin, kadife sahne perdeleri, sahne ve mikrofon, örtülü yuvarlak masalar,
// avize, bar ve şişeler, pembe neon, papağan kafesi. Işıklar sıcak ve loş.
export default {
  hdri: 'billiard_hall',
  bilgi: { sis: [12, 40] },
  async kur(g, { doku, model }) {
    const [zemin, kadife, duvar] = await Promise.all([doku('wood_floor_worn', 0.5, 0.5), doku('velour_velvet', 0.8, 0.8, { color: 0x9a1828 }), doku('plastered_wall', 0.5, 0.5, { color: 0x6a2a2a })]);
    kutu(g, 30, 0.1, 30, zemin, 0, -0.05, -5);
    for (const x of [-9, 9]) kutu(g, 0.3, 6, 20, duvar, x, 3, -5);
    kutu(g, 9, 0.5, 3, mat(0x2a1810, 0.6), 0, 0.25, -7.5);                                            // sahne
    for (let i = 0; i < 15; i++) kutu(g, 0.75, 6, 0.3 + (i % 2) * 0.15, kadife, -5.3 + i * 0.75, 3, -9);
    kutu(g, 12, 0.8, 0.6, kadife, 0, 5.8, -8.6);
    const sahneIsik = [];
    for (const x of [-2.2, 0, 2.2]) { kure(g, 0.12, isikli(0xfff0c0, 4), x, 5.2, -7.2).userData.golgesiz = true; sahneIsik.push(isik(g, 0xffd8a0, 6, x, 4.6, -6.8, 8)); }
    silindir(g, 0.02, 0.02, 1.4, mat(0xc0c0c0, 0.2, 1), 0, 1.2, -7.2); kure(g, 0.07, mat(0x222222, 0.5, 0.5), 0, 1.95, -7.2);
    // masalar
    const [masa, avize] = await Promise.all([model('round_wooden_table_01', { boy: 1.3, eksen: 'x' }), model('Chandelier_02', { boy: 1.2 })]);
    const mumlar = [];
    for (const [x, z, s] of [[0, -2.3, 1.4], [-3.6, -4.2, 1], [3.6, -4.2, 1], [-5.6, -1.6, 1], [5.6, -1.6, 1]]) {
      const m = masa.clone(); m.scale.multiplyScalar(s); m.position.set(x, 0, z); g.add(m);
      const b = new THREE.Box3().setFromObject(m), y = b.max.y;
      silindir(g, 0.66 * s, 0.7 * s, 0.03, mat(0xf4efe6, 0.85), x, y + 0.012, z, 32);
      kure(g, 0.04, isikli(0xffb050, 2), x, y + 0.12, z).userData.golgesiz = true; mumlar.push(isik(g, 0xffa050, 1.2, x, y + 0.3, z, 3));
    }
    avize.position.set(0, 3.4, -3); g.add(avize); isik(g, 0xffd0a0, 10, 0, 3.4, -3, 12);
    // bar
    kutu(g, 0.6, 1.1, 5, mat(0x3a2014, 0.4), 8, 0.55, -4); kutu(g, 0.7, 0.06, 5.1, mat(0x8a6a4a, 0.25, 0.3), 8, 1.12, -4); kutu(g, 0.3, 3, 5, mat(0x1a0c08, 0.7), 8.75, 1.5, -4);
    const sise = [0x3fa060, 0xc09030, 0x9a3030].map(c => mat(c, 0.1, 0, { transparent: true, opacity: 0.85 }));
    for (let i = 0; i < 12; i++) silindir(g, 0.05, 0.06, 0.32, sise[i % 3], 8.6, 1.85 + (i % 2) * 0.7, -6.2 + i * 0.4, 10);
    isik(g, 0xffb070, 3, 7.6, 2.2, -4, 6);
    // neon
    const neon = kutu(g, 3.2, 0.12, 0.06, new THREE.MeshStandardMaterial({ color: 0x200010, emissive: 0xff3a9a, emissiveIntensity: 4 }), -6.5, 3.6, -8.7); neon.userData.golgesiz = true;
    isik(g, 0xff3a9a, 3, -6.5, 3.4, -8.2, 6);
    // papağan kafesi
    const kf = new THREE.Group(); g.add(kf); kf.position.set(3.6, 0.5, -6.9);
    silindir(kf, 0.03, 0.03, 1.5, mat(0xc9a84a, 0.3, 1), 0, 0.75, 0);
    const kafes = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 1, roughness: 0.3, wireframe: true })); kafes.position.y = 1.9; kf.add(kafes);
    const kus = kure(kf, 0.15, mat(0x2fb050, 0.6), 0, 1.75, 0); kure(kf, 0.1, mat(0x3fc060, 0.6), 0.02, 1.95, 0.05);
    const gaga = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 8), mat(0xffb020, 0.5)); gaga.position.set(0.02, 1.94, 0.17); gaga.rotation.x = Math.PI / 2; kf.add(gaga);
    const taban = mumlar.map(l => l.intensity);
    return t => { kus.position.y = 1.75 + Math.abs(Math.sin(t * 2.2)) * 0.04; mumlar.forEach((l, i) => { l.intensity = taban[i] * (0.85 + 0.15 * Math.sin(t * 10 + i * 2)); }); neon.material.emissiveIntensity = 4 * (Math.sin(t * 37) > -0.95 ? 1 : 0.3); void sahneIsik; };
  }
};
