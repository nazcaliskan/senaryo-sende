import * as THREE from 'three';
import { mat, kutu, silindir, duzlem } from './_ortak.js';
import { su, gokyuzu, karsiKiyi } from '../dis.js';

// Bahçe (sabah): gökyüzü, çimen ve çakıl yol, beyaz badanalı yalı cephesi (kiremit çatı, panjurlu pencereler),
// kahvaltı masası, bank, saksılar, ağaçlar ve çiçekler; sağda Boğaz ve karşı kıyının sabah silueti.
export default {
  hdri: 'qwantani_morning_puresky',
  bilgi: { gok: true, sis: [40, 260], isikYon: [-6, 9, 5] },
  async kur(g, { doku, model, kalite }) {
    const [cim, cakil, badana, kiremit, ahsap] = await Promise.all([doku('leafy_grass', 0.35, 0.35), doku('gravel_floor', 0.6, 0.6), doku('white_plaster_02', 0.5, 0.5, { color: 0xf6f0e4 }),
      doku('clay_roof_tiles', 0.6, 0.6), doku('weathered_planks', 1, 1, { color: 0x6a8a7a })]);
    const gunes = gokyuzu(g, { yukseklik: 18, yon: 220, bulanik: 2.5 });
    duzlem(g, 70, 70, cim, -12, 0, -12, -Math.PI / 2);
    duzlem(g, 2.6, 24, cakil, 0, 0.01, -5, -Math.PI / 2);
    const suAnim = kalite === 'dusuk' ? (() => { duzlem(g, 400, 400, mat(0x3a7aa8, 0.1, 0.1), 160, -0.4, -60, -Math.PI / 2); return () => {}; })()
      : su(g, { y: -0.4, z: -60, boyut: 400, renk: 0x1f5a7a, gunes, gunesRenk: 0xfff4e0, bozulma: 3 });
    const kiyi = karsiKiyi(g, { z: -160, genislik: 400, renk: 0x6a8aa0, gece: false });
    kutu(g, 0.6, 0.5, 70, mat(0xd8d0c0, 0.9), 9.5, 0.0, -12);                                        // rıhtım duvarı
    // yalı cephesi
    const yali = new THREE.Group(); yali.position.set(0, 0, -13); g.add(yali);
    kutu(yali, 18, 7.2, 3, badana, 0, 3.6, 0);
    kutu(yali, 19, 0.3, 4, mat(0xe6ded0, 0.8), 0, 3.6, 0.3);
    const cati = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 11, 2.6, 4, 1), kiremit); cati.rotation.y = Math.PI / 4; cati.scale.set(1, 1, 0.32); cati.position.set(0, 8.5, 0); yali.add(cati);
    const pencere = (x, y) => { kutu(yali, 1.3, 1.8, 0.1, mat(0x2a3a4a, 0.1, 0.4), x, y, 1.52); for (const s of [-1, 1]) kutu(yali, 0.62, 1.8, 0.08, ahsap, x + s * 0.98, y, 1.56); kutu(yali, 1.5, 0.1, 0.25, mat(0xf2ede4, 0.7), x, y - 0.95, 1.6); };
    for (const y of [1.9, 5.3]) for (let i = 0; i < 5; i++) { if (y < 3 && i === 2) continue; pencere(-6 + i * 3, y); }
    kutu(yali, 1.7, 2.7, 0.12, mat(0x5a3a22, 0.6), 0, 1.35, 1.52); kutu(yali, 3, 0.2, 1.2, mat(0xe8e0d2, 0.8), 0, 0.1, 2.0);
    // ağaçlar: gövde + yaprak kümeleri
    const yaprak = new THREE.MeshStandardMaterial({ color: 0x4c7a3c, roughness: 0.9 }), yaprak2 = new THREE.MeshStandardMaterial({ color: 0x6a9a4a, roughness: 0.9 });
    const R = (() => { let s = 9; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();
    for (const [x, z, s] of [[-6.5, -5, 1.3], [6.2, -7, 1.5], [-9, -10, 1.8], [-4.8, -10, 1.0], [12, -16, 2]]) {
      silindir(g, 0.14 * s, 0.22 * s, 2.6 * s, mat(0x5a4230, 0.9), x, 1.3 * s, z, 10);
      for (let i = 0; i < 9; i++) { const k = new THREE.Mesh(new THREE.IcosahedronGeometry((0.6 + R() * 0.5) * s, 1), R() < 0.5 ? yaprak : yaprak2); k.position.set(x + (R() - 0.5) * 1.6 * s, (2.6 + R() * 1.6) * s, z + (R() - 0.5) * 1.4 * s); k.scale.y = 0.8; g.add(k); }
    }
    // çiçek tarhları
    const cicekRenk = [0xff6a8a, 0xffd04a, 0xffffff, 0xc080ff, 0xff8a3a].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }));
    const cg = new THREE.SphereGeometry(0.06, 8, 6);
    for (let i = 0; i < 90; i++) { const s = R() < 0.5 ? -1 : 1, c = new THREE.Mesh(cg, cicekRenk[i % 5]); c.position.set(s * (1.6 + R() * 1.1), 0.1 + R() * 0.12, 2 - R() * 13); c.userData.golgesiz = true; g.add(c); }
    // kahvaltı masası ve bank
    const [takim, bank, saksi] = await Promise.all([model('outdoor_table_chair_set_01', { boy: 1.9, eksen: 'x' }), model('painted_wooden_bench', { boy: 1.6, eksen: 'x' }), model('potted_plant_04', { boy: 0.9, eksen: 'y' })]);
    g.add(takim); const tb0 = new THREE.Box3().setFromObject(takim), mer = tb0.getCenter(new THREE.Vector3());
    takim.position.set(-mer.x + 2.6, -tb0.min.y, -mer.z - 4.2);
    const tb = new THREE.Box3().setFromObject(takim), my = 0.76, mx = (tb.min.x + tb.max.x) / 2, mz = (tb.min.z + tb.max.z) / 2;
    kutu(g, 1.1, 0.02, 0.8, mat(0xffffff, 0.85), mx, my, mz);
    silindir(g, 0.1, 0.13, 0.22, mat(0xd8b45a, 0.3, 0.9), mx + 0.25, my + 0.12, mz); silindir(g, 0.07, 0.09, 0.14, mat(0xd8b45a, 0.3, 0.9), mx + 0.25, my + 0.3, mz);
    for (const x of [-0.35, 0, -0.15]) { silindir(g, 0.11, 0.11, 0.012, mat(0xffffff, 0.3), mx + x, my + 0.02, mz + 0.15 + x * 0.3); silindir(g, 0.025, 0.02, 0.07, mat(0xb03020, 0.2, 0, { transparent: true, opacity: 0.85 }), mx + x + 0.15, my + 0.05, mz - 0.1); }
    bank.position.set(-4.5, 0, -1.2); bank.rotation.y = Math.PI / 2.4; g.add(bank);
    for (const [x, z] of [[-1.4, -11], [1.4, -11], [3.8, -1.5]]) { const s = saksi.clone(); s.position.set(x, 0, z); g.add(s); }
    return t => { suAnim(t); kiyi(t); };
  }
};
