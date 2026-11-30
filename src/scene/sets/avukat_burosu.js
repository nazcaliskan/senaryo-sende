import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';

// Avukat bürosu (Nişantaşı, eski bir apartmanın üçüncü katı): balıksırtı parke, yüksek tavan ve kartonpiyer,
// ceviz masa ve deri koltuk, tavana kadar kitaplık, dosya yığınları, yeşil banker lambası, perdeli pencere.
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [10, 30] },
  async kur(g, { doku, model }) {
    const [parke, duvar, ceviz] = await Promise.all([doku('herringbone_parquet', 0.6, 0.6), doku('painted_plaster_wall', 0.6, 0.6, { color: 0xe6ddc8 }), doku('dark_wooden_planks', 1, 1, { color: 0x8a5a3a })]);
    kutu(g, 10, 0.1, 10, parke, 0, -0.05, -1.5);
    kutu(g, 10, 3.6, 0.2, duvar, 0, 1.8, -4.6); for (const x of [-5, 5]) kutu(g, 0.2, 3.6, 10, duvar, x, 1.8, -1.5);
    kutu(g, 10, 0.12, 10, mat(0xf2ede2, 0.9), 0, 3.62, -1.5).userData.golgesiz = true;
    kutu(g, 10, 0.16, 0.16, mat(0xece4d2, 0.6), 0, 3.48, -4.45);
    // kitaplık
    const kitaplik = new THREE.Group(); kitaplik.position.set(-2.2, 0, -4.3); g.add(kitaplik);
    for (let r = 0; r < 6; r++) kutu(kitaplik, 3.6, 0.05, 0.4, ceviz, 0, 0.05 + r * 0.6, 0);
    for (const x of [-1.8, 0, 1.8]) kutu(kitaplik, 0.05, 3.3, 0.4, ceviz, x, 1.65, 0);
    const renkler = [0x6a1a1a, 0x1a3a5a, 0x2a4a2a, 0x5a4a2a, 0x3a2a4a, 0x8a6a3a];
    for (let r = 0; r < 5; r++) for (let i = 0; i < 30; i++) { if (Math.random() < 0.12) continue; const h = 0.38 + Math.random() * 0.16; kutu(kitaplik, 0.05 + Math.random() * 0.03, h, 0.3, mat(renkler[(i + r) % 6], 0.7), -1.72 + i * 0.116, 0.08 + r * 0.6 + h / 2, 0.02); }
    // masa
    const masa = new THREE.Group(); masa.position.set(1.4, 0, -2.6); g.add(masa);
    kutu(masa, 2.0, 0.06, 0.95, ceviz, 0, 0.76, 0); kutu(masa, 0.5, 0.72, 0.9, ceviz, -0.72, 0.36, 0); kutu(masa, 0.5, 0.72, 0.9, ceviz, 0.72, 0.36, 0);
    kutu(masa, 0.7, 0.012, 0.45, mat(0x2a4a2a, 0.9), 0.2, 0.795, 0.1);
    for (let i = 0; i < 4; i++) kutu(masa, 0.32, 0.04 + i * 0.002, 0.24, mat(0xece6d6, 0.8), -0.6, 0.8 + i * 0.04, -0.15 + i * 0.01).rotation.y = i * 0.07;
    silindir(masa, 0.04, 0.05, 0.3, mat(0xc9a24a, 0.3, 1), 0.7, 0.94, -0.25); const abajur = kutu(masa, 0.36, 0.08, 0.14, mat(0x1a5a2a, 0.15, 0, { transparent: true, opacity: 0.85 }), 0.7, 1.12, -0.18);
    kure(masa, 0.04, isikli(0xffe0a0, 3), 0.7, 1.07, -0.18).userData.golgesiz = true; isik(masa, 0xffd8a0, 2.5, 0.7, 1.0, 0.0, 4); void abajur;
    const [koltuk, saksi] = await Promise.all([model('ArmChair_01', { boy: 1.0, eksen: 'y' }), model('potted_plant_02', { boy: 1.3, eksen: 'y' })]);
    koltuk.position.set(1.4, 0, -3.5); g.add(koltuk);
    const k2 = koltuk.clone(); k2.position.set(-3.6, 0, -1.0); k2.rotation.y = 1.2; g.add(k2);
    saksi.position.set(4.3, 0, -4.0); g.add(saksi);
    // pencere ve perde
    kutu(g, 0.05, 2.2, 1.6, isikli(0xb8c8d8, 1.2), 4.88, 1.9, -1.4).userData.golgesiz = true;
    for (const z of [-2.4, -0.4]) kutu(g, 0.12, 3.2, 0.6, mat(0x6a5a44, 0.95), 4.8, 1.75, z);
    isik(g, 0xdde8ff, 4, 3.8, 2.2, -1.4, 7);
    // duvarda diploma çerçeveleri
    for (const z of [-3.2, -2.4]) { kutu(g, 0.03, 0.5, 0.65, mat(0x2a1a10, 0.4), -4.88, 2.1, z); kutu(g, 0.02, 0.42, 0.55, mat(0xf2ede0, 0.8), -4.86, 2.1, z); }
    return () => {};
  }
};
