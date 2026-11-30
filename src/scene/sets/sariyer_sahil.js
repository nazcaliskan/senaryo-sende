import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar } from '../dis.js';

// Sarıyer sahili (gece / şafak öncesi): kumsal ve iz, sahil otoparkının asfaltı, tek sokak lambası,
// kapısı açık bırakılmış koyu renk araba, polis şeridi, balıkçı kayıkları, karşıda Anadolu yakasının ışıkları.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [20, 180] },
  async kur(g, { doku, model, kalite }) {
    const [asfalt] = await Promise.all([doku('cobblestone_01', 0.5, 0.5, { color: 0x5a5a60 })]);
    const suAnim = kalite === 'dusuk' ? (() => { duzlem(g, 400, 400, mat(0x0a1a2e, 0.12, 0.3), 0, -0.3, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: -0.3, z: -70, boyut: 260, renk: 0x0a1c2e, gunes: new THREE.Vector3(0.3, 0.12, -1), gunesRenk: 0x5a5a6a, bozulma: 3 });
    const kiyi = karsiKiyi(g, { z: -100, genislik: 260, sayi: 300 }); yildizlar(g, 600);
    // kum ve ayak izleri
    const kum = new THREE.MeshStandardMaterial({ color: 0x8a7e6a, roughness: 1 });
    duzlem(g, 40, 9, kum, 0, -0.02, -4.5, -Math.PI / 2 + 0.05);
    const iz = mat(0x5a5040, 1);
    for (let i = 0; i < 12; i++) { duzlem(g, 0.11, 0.26, iz, 1.2 + (i % 2) * 0.25, 0.0 + i * 0.002, -1 - i * 0.55, -Math.PI / 2 + 0.05, 0.1).userData.golgesiz = true; }
    for (let i = 0; i < 8; i++) { duzlem(g, 0.1, 0.24, iz, -0.8 + (i % 2) * 0.22, 0.0, -1.5 - i * 0.6, -Math.PI / 2 + 0.05, -0.1).userData.golgesiz = true; }
    // otopark
    kutu(g, 40, 0.1, 6, asfalt, 0, 0.0, 3.2);
    for (let i = 0; i < 6; i++) kutu(g, 0.08, 0.012, 2.2, mat(0xe8e4d8, 0.6), -6 + i * 2.6, 0.06, 3.0).userData.golgesiz = true;
    // araba: kapısı açık
    const araba = new THREE.Group(); araba.position.set(-3.2, 0.05, 2.6); araba.rotation.y = 0.15; g.add(araba);
    const boya = new THREE.MeshPhysicalMaterial({ color: 0x1a222c, roughness: 0.3, clearcoat: 1, metalness: 0.4 });
    kutu(araba, 1.8, 0.6, 4.4, boya, 0, 0.55, 0); kutu(araba, 1.6, 0.5, 2.2, boya, 0, 1.08, -0.2);
    kutu(araba, 1.62, 0.42, 2.0, mat(0x0a1016, 0.05, 0.6), 0, 1.1, -0.2);
    for (const [x, z] of [[-0.9, 1.4], [0.9, 1.4], [-0.9, -1.4], [0.9, -1.4]]) { const w = silindir(araba, 0.34, 0.34, 0.22, mat(0x111111, 0.8), x, 0.34, z); w.rotation.z = Math.PI / 2; }
    const kapi = kutu(araba, 0.06, 0.7, 1.1, boya, 0.95, 0.75, 0.3); kapi.rotation.y = -0.9; kapi.position.x = 1.3; kapi.position.z = 0.75;
    kure(araba, 0.06, isikli(0xffe8c0, 1), 0, 1.25, -0.2).userData.golgesiz = true;       // tavan lambası açık kalmış
    isik(araba, 0xffe8c0, 1.2, 0, 1.2, -0.2, 3);
    for (const x of [-0.6, 0.6]) kure(araba, 0.08, isikli(0x601010, 1.5), x, 0.65, -2.21);
    // polis şeridi
    const serit = mat(0xf0c020, 0.6);
    for (const [x, z] of [[-6, 0.4], [-1, 0.4], [3, -0.2]]) silindir(g, 0.03, 0.03, 1.0, mat(0x222222, 0.5), x, 0.5, z);
    kutu(g, 5, 0.06, 0.01, serit, -3.5, 0.85, 0.4); kutu(g, 4.05, 0.06, 0.01, serit, 1, 0.85, 0.1).rotation.y = 0.15;
    // sokak lambası
    const lamba = await model('street_lamp_02', { boy: 4.2, eksen: 'y' }); lamba.position.set(2.6, 0, 4.4); lamba.rotation.y = Math.PI; g.add(lamba);
    const b = new THREE.Box3().setFromObject(lamba); kure(g, 0.12, isikli(0xffc080, 5), (b.min.x + b.max.x) / 2, b.max.y - 0.4, (b.min.z + b.max.z) / 2).userData.golgesiz = true;
    const l = isik(g, 0xffb070, 10, (b.min.x + b.max.x) / 2, b.max.y - 0.6, (b.min.z + b.max.z) / 2, 14);
    // balıkçı kayıkları
    for (const [x, z, r] of [[6, -6, 0.4], [9, -7.5, -0.2]]) { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.45, 3.2, 14, 1, true, Math.PI * 0.5, Math.PI), mat(0x2a5a8a, 0.7, 0, { side: THREE.DoubleSide })); k.rotation.set(Math.PI / 2, 0, 0); k.scale.set(1, 1, 0.6); k.position.set(x, -0.25, z); k.rotation.y = r; g.add(k); }
    return t => { suAnim(t); kiyi(t); l.intensity = 10 * (0.97 + 0.03 * Math.sin(t * 60)); };
  }
};
