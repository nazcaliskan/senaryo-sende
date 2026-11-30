import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar, ay } from '../dis.js';

// 1984 · Gazinonun denize inen arka bahçesi (gece): çakıllı basamaklar, demir bank, sahil duvarı,
// duvara bağlı küçük ahşap motor ("Martı"), arkada gazinonun ışıklı pencereleri, salkım söğüt.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [20, 200] },
  async kur(g, { doku, kalite }) {
    const [cakil, tas, ahsap] = await Promise.all([doku('gravel_floor', 0.6, 0.6, { color: 0x9a948a }), doku('stone_tiles', 0.6, 0.6), doku('weathered_planks', 1, 1)]);
    const suAnim = kalite === 'dusuk' ? (() => { duzlem(g, 400, 400, mat(0x0a1a2e, 0.12, 0.3), 0, -1.2, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: -1.2, z: -70, boyut: 260, renk: 0x0a1f33, gunes: new THREE.Vector3(-0.25, 0.18, -1), gunesRenk: 0x7a7060 });
    const kiyi = karsiKiyi(g, { z: -110, genislik: 260, sayi: 260 }); yildizlar(g, 800); ay(g, -24, 24, -140, 2.8);
    // bahçe zemini ve basamaklar denize doğru iner
    kutu(g, 14, 0.2, 8, cakil, 0, -0.1, 2);
    for (let i = 0; i < 4; i++) kutu(g, 6, 0.2, 0.7, tas, 0, -0.3 - i * 0.2, -2.2 - i * 0.7);
    kutu(g, 14, 0.9, 0.5, tas, 0, -0.75, -5.2);                                              // sahil duvarı
    for (const x of [-6, 6]) kutu(g, 4, 0.2, 3.2, cakil, x, -0.3, -3.5);
    // bank
    const demir = mat(0x1a1a1c, 0.5, 0.7);
    kutu(g, 1.6, 0.05, 0.45, ahsap, -2.6, 0.45, -0.6); kutu(g, 1.6, 0.4, 0.05, ahsap, -2.6, 0.7, -0.82);
    for (const x of [-3.3, -1.9]) { kutu(g, 0.05, 0.45, 0.45, demir, x, 0.22, -0.6); }
    // motor (Martı)
    const motor = new THREE.Group(); motor.position.set(2.8, -1.15, -6.2); motor.rotation.y = 0.2; g.add(motor);
    const govde = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 4.2, 18, 1, true, Math.PI * 0.5, Math.PI), mat(0xe8e2d4, 0.6)); govde.rotation.x = Math.PI / 2; govde.scale.set(1, 1, 0.6); govde.material.side = THREE.DoubleSide; motor.add(govde);
    kutu(motor, 1.3, 0.05, 4.0, ahsap, 0, -0.05, 0); kutu(motor, 1.0, 0.6, 1.0, mat(0x3a5a7a, 0.6), 0, 0.3, 0.6); kutu(motor, 1.38, 0.06, 4.1, mat(0x1f4a7a, 0.5), 0, 0.02, 0);
    kure(motor, 0.05, isikli(0xff3030, 3), -0.65, 0.2, 1.9).userData.golgesiz = true;
    // gazinonun arka cephesi
    kutu(g, 12, 6, 0.4, mat(0xd8cbb0, 0.85), 0, 3, 6.2);
    for (let i = 0; i < 4; i++) { kutu(g, 1.1, 1.4, 0.05, isikli(0xffc070, 1.2), -4.5 + i * 3, 3.6, 5.98).userData.golgesiz = true; }
    isik(g, 0xffb060, 60, 0, 3.2, 5.2, 0); isik(g, 0xffb060, 12, -2.6, 1.8, 0.8, 0);
    // salkım söğüt
    silindir(g, 0.18, 0.28, 3.2, mat(0x4a3a2a, 0.9), 5.2, 1.6, 0.8, 10);
    const yaprak = new THREE.MeshStandardMaterial({ color: 0x2f4a2a, roughness: 0.9 });
    for (let i = 0; i < 14; i++) { const k = new THREE.Mesh(new THREE.ConeGeometry(0.5, 2.2, 8), yaprak); const a = i / 14 * Math.PI * 2; k.position.set(5.2 + Math.cos(a) * 0.9, 2.6, 0.8 + Math.sin(a) * 0.9); k.rotation.x = Math.PI; g.add(k); }
    // fener
    silindir(g, 0.04, 0.05, 2.4, demir, -5, 1.2, -1.5); kure(g, 0.12, isikli(0xffd08a, 4), -5, 2.45, -1.5).userData.golgesiz = true;
    const f = isik(g, 0xffc07a, 14, -5, 2.4, -1.4, 0);
    return t => { suAnim(t); kiyi(t); motor.position.y = -1.15 + Math.sin(t * 1.1) * 0.05; motor.rotation.z = Math.sin(t * 0.8) * 0.03; f.intensity = 14 * (0.96 + 0.04 * Math.sin(t * 13)); };
  }
};
