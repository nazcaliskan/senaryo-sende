import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { karsiKiyi, yildizlar } from '../dis.js';

// 1984 · Tarabya'da bir gazinonun üst katı: koyu ahşap lambri, yeşil çuhalı tek oyun masası, üç sandalye,
// masanın üstünde tek sarkıt lamba ve duman, köşede portmanto (kadın trençkotu), Boğaz'a bakan pencere.
export default {
  hdri: 'billiard_hall',
  bilgi: { sis: [10, 60] },
  async kur(g, { doku, model }) {
    const [zemin, lambri, duvar] = await Promise.all([doku('wood_floor_worn', 0.5, 0.5, { color: 0x8a6a50 }), doku('dark_wooden_planks', 0.7, 0.7), doku('plastered_wall', 0.5, 0.5, { color: 0x6a5a44 })]);
    kutu(g, 12, 0.1, 12, zemin, 0, -0.05, -1.5);
    kutu(g, 12, 3.6, 0.2, duvar, 0, 1.8, -5); for (const x of [-5.5, 5.5]) kutu(g, 0.2, 3.6, 12, duvar, x, 1.8, -1.5);
    kutu(g, 12, 1.1, 0.06, lambri, 0, 0.55, -4.88); for (const x of [-5.38, 5.38]) kutu(g, 0.06, 1.1, 12, lambri, x, 0.55, -1.5);
    kutu(g, 12, 0.15, 12, mat(0x2a2018, 0.9), 0, 3.6, -1.5).userData.golgesiz = true;
    // pencere: gece Boğaz'ı
    const dis = new THREE.Group(); g.add(dis); yildizlar(dis, 300); const kiyi = karsiKiyi(dis, { z: -70, genislik: 160, sayi: 160, isik: 0xffb860 });
    duzlem(dis, 200, 120, mat(0x07101c, 0.2, 0.2), 0, -1, -40, -Math.PI / 2);
    kutu(g, 2.2, 1.7, 0.05, mat(0x0a1420, 0.1, 0, { transparent: true, opacity: 0.25 }), 3, 1.9, -4.95).userData.golgesiz = true;
    for (const dx of [-1.1, 0, 1.1]) kutu(g, 0.06, 1.8, 0.1, mat(0x3a2a1a, 0.6), 3 + dx, 1.9, -4.9);
    for (const y of [1.0, 2.8]) kutu(g, 2.3, 0.08, 0.14, mat(0x3a2a1a, 0.6), 3, y, -4.9);
    // oyun masası: yeşil çuha, maun kenar
    const masa = new THREE.Group(); masa.position.set(0, 0, -2.3); g.add(masa);
    silindir(masa, 0.95, 0.95, 0.05, mat(0x5a2a14, 0.35), 0, 0.78, 0, 40); silindir(masa, 0.86, 0.86, 0.02, mat(0x1f5a32, 0.95), 0, 0.81, 0, 40);
    silindir(masa, 0.12, 0.35, 0.75, mat(0x3a1a0c, 0.4), 0, 0.38, 0);
    const kart = mat(0xf6f2e8, 0.6);
    for (let i = 0; i < 7; i++) { const k = kutu(masa, 0.06, 0.004, 0.09, kart, -0.3 + i * 0.1, 0.825, 0.25 + (i % 2) * 0.02); k.rotation.y = (i - 3) * 0.12; }
    for (let i = 0; i < 9; i++) silindir(masa, 0.022, 0.022, 0.008, mat([0xb02020, 0x202020, 0xe8e0d0][i % 3], 0.4), 0.35 + (i % 3) * 0.05, 0.825 + Math.floor(i / 3) * 0.008, -0.2, 16);
    silindir(masa, 0.06, 0.05, 0.03, mat(0x9a9a9a, 0.2, 0.9), -0.45, 0.83, -0.3, 16);                 // kül tablası
    // üç sandalye (üçüncüsü boş, biraz geri çekilmiş)
    const sandalye = await model('dining_chair_02', { boy: 1.0, eksen: 'y' });
    for (const [a, r] of [[Math.PI * 0.5, 1.15], [Math.PI * 1.17, 1.15], [Math.PI * 1.83, 1.35]]) { const c = sandalye.clone(); c.position.set(Math.cos(a) * r, 0, -2.3 + Math.sin(a) * r); c.rotation.y = -a - Math.PI / 2; g.add(c); }
    // sarkıt lamba (duman kaldırıldı: küreler kabarcık gibi görünüyordu)
    silindir(g, 0.006, 0.006, 1.2, mat(0x111111, 0.5), 0, 3.0, -2.3);
    const abajur = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.28, 24, 1, true), mat(0x1f3a24, 0.5, 0.2, { side: THREE.DoubleSide })); abajur.position.set(0, 2.3, -2.3); g.add(abajur);
    kure(g, 0.06, isikli(0xffe0a0, 6), 0, 2.2, -2.3).userData.golgesiz = true;
    const lamba = new THREE.SpotLight(0xffd8a0, 30, 6, 0.75, 0.6, 2); lamba.position.set(0, 2.2, -2.3); lamba.target.position.set(0, 0, -2.3); lamba.castShadow = true; lamba.shadow.mapSize.set(1024, 1024); g.add(lamba, lamba.target);
    const duman = []; const dm = new THREE.MeshBasicMaterial({ color: 0xbfb8a8, transparent: true, opacity: 0.06, depthWrite: false });
    for (let i = 0; i < 0; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.4 + i * 0.05, 12, 8), dm); d.position.set(Math.sin(i) * 0.3, 1.5 + i * 0.12, -2.3 + Math.cos(i) * 0.3); d.userData.golgesiz = true; g.add(d); duman.push(d); }
    // portmanto ve trençkot
    silindir(g, 0.025, 0.04, 1.8, mat(0x2a1a10, 0.5), -4.6, 0.9, -4.3);
    for (let i = 0; i < 4; i++) { const k = silindir(g, 0.01, 0.01, 0.2, mat(0x2a1a10, 0.5), -4.6 + Math.cos(i * 1.57) * 0.1, 1.75, -4.3 + Math.sin(i * 1.57) * 0.1); k.rotation.z = 0.6; }
    const trenc = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.26, 1.05, 16, 1, true), mat(0xb89a6a, 0.85, 0, { side: THREE.DoubleSide })); trenc.position.set(-4.5, 1.2, -4.2); g.add(trenc);
    isik(g, 0xffb070, 1.5, 3, 2.2, -4.0, 5);
    return t => { kiyi(t); duman.forEach((d, i) => { d.position.y = 1.5 + i * 0.12 + Math.sin(t * 0.3 + i) * 0.05; d.rotation.y = t * 0.05 * (i % 2 ? 1 : -1); }); lamba.intensity = 30 * (0.98 + 0.02 * Math.sin(t * 40)); };
  }
};
