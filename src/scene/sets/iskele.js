import * as THREE from 'three';
import { mat, kutu, silindir, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar, ay } from '../dis.js';

// İskele (gece): yıpranmış tahta iskele, babalar ve halat, sokak lambası, ucunda fener, bağlı sandal.
// Boğaz'ın suyu yansımalı; uzakta karşı kıyının ışıkları titrer; ay ve yıldızlar.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [25, 220] },
  async kur(g, { doku, model, kalite }) {
    const [tahta, koyu] = await Promise.all([doku('weathered_planks', 0.6, 0.6), doku('dark_wooden_planks', 1, 1)]);
    const suAnim = kalite === 'dusuk' ? (() => { duzlem(g, 400, 400, mat(0x0a1a2e, 0.12, 0.3), 0, -0.6, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: -0.6, z: -60, boyut: 260, renk: 0x0a1f33, gunes: new THREE.Vector3(-0.25, 0.18, -1), gunesRenk: 0x7a7060, bozulma: 2.4 });
    const kiyi = karsiKiyi(g, { z: -120, genislik: 300, sayi: 380 }); yildizlar(g, 900); ay(g, -26, 26, -150, 3);
    // iskele
    kutu(g, 5.2, 0.16, 20, tahta, 0, -0.08, -4);
    for (let i = 0; i < 40; i++) kutu(g, 5.2, 0.012, 0.012, mat(0x1a120c, 1), 0, 0.002, 6 - i * 0.5).userData.golgesiz = true;
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
      const z = 4.5 - i * 3.4; silindir(g, 0.12, 0.14, 2.2, koyu, s * 2.55, 0.0, z, 12);
      if (i < 5) { const h = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(s * 2.55, 0.95, z), new THREE.Vector3(s * 2.55, 0.8, z - 1.7), new THREE.Vector3(s * 2.55, 0.95, z - 3.4)]), 12, 0.018, 6), mat(0xb8a27a, 0.95)); g.add(h); }
    }
    // sokak lambası
    const lamba = await model('street_lamp_01', { boy: 3.6, eksen: 'y' }); lamba.position.set(2.3, 0, -2.4); lamba.rotation.y = -Math.PI / 2; g.add(lamba);
    const lb = new THREE.Box3().setFromObject(lamba); const ly = lb.max.y - 0.35;
    const ampul = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), isikli(0xffd18a, 6)); ampul.position.set((lb.min.x + lb.max.x) / 2, ly, (lb.min.z + lb.max.z) / 2); ampul.userData.golgesiz = true; g.add(ampul);
    const lIsik = isik(g, 0xffc27a, 9, ampul.position.x, ly - 0.1, ampul.position.z, 14);
    // ucta fener
    const fener = await model('Lantern_01', { boy: 0.45, eksen: 'y' }); fener.position.set(-2.4, 1.05, -12.5); g.add(fener);
    const fIsik = isik(g, 0xffa050, 3, -2.4, 1.3, -12.4, 6);
    // bağlı sandal
    const sandal = new THREE.Group(); sandal.position.set(-4.0, -0.5, -4.5); sandal.rotation.y = 0.12; g.add(sandal);
    const govde = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.55, 3.6, 16, 1, true, Math.PI * 0.5, Math.PI), mat(0x7a2e20, 0.7)); govde.rotation.x = Math.PI / 2; govde.scale.set(1, 1, 0.6); govde.material.side = THREE.DoubleSide; sandal.add(govde);
    kutu(sandal, 1.25, 0.05, 3.4, koyu, 0, -0.05, 0); kutu(sandal, 1.2, 0.05, 0.22, koyu, 0, 0.1, 0.5); kutu(sandal, 1.2, 0.05, 0.22, koyu, 0, 0.1, -0.7);
    return (t, m, dt) => {
      suAnim(t); kiyi(t);
      sandal.position.y = -0.5 + Math.sin(t * 1.1) * 0.05; sandal.rotation.z = Math.sin(t * 0.8) * 0.04;
      fIsik.intensity = 3 * (0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.3)); lIsik.intensity = 9 * (0.98 + 0.02 * Math.sin(t * 50));
      void dt;
    };
  }
};
