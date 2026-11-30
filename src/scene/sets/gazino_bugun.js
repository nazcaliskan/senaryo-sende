import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { karsiKiyi } from '../dis.js';

// Gazinonun bugünkü hâli (Tarabya, terk edilmiş üst kat): tozlu döşeme, kabaran duvar kâğıdı, çarşaf örtülü masa
// ve sandalyeler, kırık avize, kirli camlı pencereden karşı kıyı, el fenerinin ışık konisi, havada toz.
export default {
  hdri: 'billiard_hall',
  bilgi: { sis: [8, 40] },
  async kur(g, { doku }) {
    const [zemin, duvar, ahsap] = await Promise.all([doku('wood_floor_worn', 0.5, 0.5, { color: 0x6a5a48 }), doku('plastered_wall', 0.5, 0.5, { color: 0x5a5040 }), doku('dark_wooden_planks', 0.7, 0.7)]);
    kutu(g, 12, 0.1, 12, zemin, 0, -0.05, -1.5);
    kutu(g, 12, 3.6, 0.2, duvar, 0, 1.8, -5); for (const x of [-5.5, 5.5]) kutu(g, 0.2, 3.6, 12, duvar, x, 1.8, -1.5);
    kutu(g, 12, 1.1, 0.06, ahsap, 0, 0.55, -4.88);
    kutu(g, 12, 0.15, 12, mat(0x1a1410, 0.9), 0, 3.6, -1.5).userData.golgesiz = true;
    // kabaran duvar kâğıdı parçaları
    for (let i = 0; i < 7; i++) { const p = duzlem(g, 0.5, 0.9, mat(0x7a6a4a, 0.95, 0, { side: THREE.DoubleSide }), -4 + i * 1.3, 2.4, -4.85); p.rotation.x = 0.25 + (i % 3) * 0.1; p.userData.golgesiz = true; }
    // pencere ve dışarısı
    const dis = new THREE.Group(); g.add(dis); const kiyi = karsiKiyi(dis, { z: -70, genislik: 160, sayi: 220 });
    duzlem(dis, 200, 120, mat(0x07101c, 0.2, 0.2), 0, -1, -40, -Math.PI / 2);
    kutu(g, 2.2, 1.7, 0.05, mat(0x3a4048, 0.4, 0, { transparent: true, opacity: 0.55 }), 3, 1.9, -4.95).userData.golgesiz = true;
    for (const dx of [-1.1, 0, 1.1]) kutu(g, 0.06, 1.8, 0.1, mat(0x2a1e14, 0.7), 3 + dx, 1.9, -4.9);
    // çarşaf örtülü masa (1984'teki masa) ve sandalyeler
    const carsaf = mat(0xcfc8b8, 0.95);
    const masa = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.15, 0.85, 28, 1, false), carsaf); masa.position.set(0, 0.425, -2.3); g.add(masa);
    const ust = new THREE.Mesh(new THREE.SphereGeometry(1.0, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2), carsaf); ust.scale.y = 0.08; ust.position.set(0, 0.85, -2.3); g.add(ust);
    for (const [a, r] of [[Math.PI * 0.5, 1.4], [Math.PI * 1.17, 1.4], [Math.PI * 1.83, 1.6]]) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), carsaf); s.scale.set(0.3, 0.55, 0.3); s.position.set(Math.cos(a) * r, 0.5, -2.3 + Math.sin(a) * r); g.add(s); }
    // kırık avize
    silindir(g, 0.006, 0.006, 0.9, mat(0x222222, 0.5), 0, 3.15, -2.3);
    const avize = new THREE.Group(); avize.position.set(0, 2.6, -2.3); avize.rotation.z = 0.25; g.add(avize);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, kol = silindir(avize, 0.01, 0.01, 0.4, mat(0x6a5a3a, 0.4, 0.8), Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2); kol.rotation.z = Math.PI / 2; kol.rotation.y = -a; if (i % 2) kure(avize, 0.04, mat(0xd8d0c0, 0.2, 0, { transparent: true, opacity: 0.6 }), Math.cos(a) * 0.4, -0.05, Math.sin(a) * 0.4); }
    // döşemede kırık cam
    for (let i = 0; i < 14; i++) duzlem(g, 0.05 + Math.random() * 0.06, 0.04, mat(0xd8e0e8, 0.05, 0, { transparent: true, opacity: 0.7 }), (Math.random() - 0.5) * 1.6, 0.005, -1.6 + (Math.random() - 0.5) * 1.2, -Math.PI / 2, Math.random() * 3).userData.golgesiz = true;
    // el feneri ışığı (kamera tarafından) ve ay ışığı
    const fener = new THREE.SpotLight(0xfff0d8, 40, 12, 0.32, 0.5, 1.6); fener.position.set(-0.8, 1.6, 2.5); fener.target.position.set(0, 0.6, -2.3); fener.castShadow = true; g.add(fener, fener.target);
    isik(g, 0x9fb4e0, 3, 3, 2, -4.2, 6);
    const toz = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 1500 }, (_, i) => i % 3 === 0 ? (Math.random() - 0.5) * 5 : i % 3 === 1 ? Math.random() * 3 : -4 + Math.random() * 5), 3)),
      new THREE.PointsMaterial({ color: 0xfff2d0, size: 0.01, transparent: true, opacity: 0.5, depthWrite: false })); g.add(toz);
    return t => { kiyi(t); fener.target.position.x = Math.sin(t * 0.4) * 0.8; fener.target.position.y = 0.6 + Math.sin(t * 0.7) * 0.2; toz.rotation.y = t * 0.01; avize.rotation.y = Math.sin(t * 0.3) * 0.05; };
  }
};
