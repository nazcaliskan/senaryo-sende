import * as THREE from 'three';
import { mat, kutu, silindir, isik, isikli } from './_ortak.js';
import { yildizlar } from '../dis.js';

// Gece sokağı: arnavut kaldırımı, tuğla ve sıvalı cepheler, ışıklı pencereler, sokak lambaları,
// ekip minibüsü (dönen tepe lambaları), kırık kuyumcu vitrini, çöp konteynerleri.
export default {
  hdri: 'cobblestone_street_night',
  bilgi: { sis: [12, 45] },
  async kur(g, { doku, model }) {
    const [tas, tugla, siva] = await Promise.all([doku('cobblestone_01', 0.6, 0.6), doku('red_brick', 0.5, 0.5), doku('yellow_plaster', 0.5, 0.5, { color: 0xd8c8a8 })]);
    yildizlar(g, 300);
    kutu(g, 30, 0.1, 40, tas, 0, -0.05, -8);
    for (const x of [-3.6, 3.6]) kutu(g, 1.6, 0.16, 40, mat(0x6a6a70, 0.85), x, 0.08, -8);
    const R = (() => { let s = 11; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();
    const pencereIsik = isikli(0xffc070, 1.6), pencereKoyu = mat(0x141a24, 0.2, 0.3);
    for (const side of [-1, 1]) for (let i = 0; i < 7; i++) {
      const h = 4.5 + R() * 4, z = 1 - i * 3.2, m = R() < 0.5 ? tugla : siva;
      kutu(g, 3, h, 3.1, m, side * 5.9, h / 2, z);
      kutu(g, 3.1, 0.25, 3.2, mat(0x8a8274, 0.7), side * 5.9, h, z);
      for (let k = 0; k < 6; k++) { const y = 1.6 + ((k / 2) | 0) * 1.4; if (y > h - 0.8) continue; kutu(g, 0.06, 0.9, 0.6, R() < 0.5 ? pencereIsik : pencereKoyu, side * 4.39, y, z - 0.75 + (k % 2) * 1.4).userData.golgesiz = true; }
    }
    kutu(g, 12, 9, 2, tugla, 0, 4.5, -22);
    // sokak lambaları
    const lamba = await model('street_lamp_02', { boy: 4.2, eksen: 'y' }); const isiklar = [];
    for (const [x, z, r] of [[3.0, -5.5, -Math.PI / 2], [-3.0, -13, Math.PI / 2]]) {
      const l = lamba.clone(); l.position.set(x, 0.16, z); l.rotation.y = r; g.add(l);
      const b = new THREE.Box3().setFromObject(l); const a = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), isikli(0xffd090, 5)); a.position.set((b.min.x + b.max.x) / 2, b.max.y - 0.4, (b.min.z + b.max.z) / 2); a.userData.golgesiz = true; g.add(a);
      isiklar.push(isik(g, 0xffc070, 12, a.position.x, a.position.y - 0.2, a.position.z, 14));
    }
    // ekip minibüsü
    const v = new THREE.Group(); g.add(v); v.position.set(-2.1, 0, -4.2); v.rotation.y = 0.25;
    const boya = new THREE.MeshPhysicalMaterial({ color: 0xf4f4f0, roughness: 0.35, clearcoat: 0.8 });
    kutu(v, 1.9, 1.5, 4, boya, 0, 1.15, 0); kutu(v, 1.92, 0.3, 4.02, mat(0x1f4fa8, 0.4), 0, 0.95, 0); kutu(v, 1.94, 0.5, 2.6, mat(0x0e141c, 0.1, 0.6), 0, 1.55, 0.3);
    for (const [x, z] of [[-0.95, 1.3], [0.95, 1.3], [-0.95, -1.3], [0.95, -1.3]]) { const w = silindir(v, 0.36, 0.36, 0.25, mat(0x111111, 0.8), x, 0.36, z, 20); w.rotation.z = Math.PI / 2; }
    const kirmizi = new THREE.MeshStandardMaterial({ color: 0x200000, emissive: 0xff0000, emissiveIntensity: 3 }), mavi = new THREE.MeshStandardMaterial({ color: 0x000020, emissive: 0x0030ff, emissiveIntensity: 3 });
    const lr = kutu(v, 0.5, 0.16, 0.3, kirmizi, -0.35, 1.98, 0.6), lb = kutu(v, 0.5, 0.16, 0.3, mavi, 0.35, 1.98, 0.6);
    const ir = isik(g, 0xff2020, 0, -2.4, 2.4, -3.6, 9), ib = isik(g, 0x2040ff, 0, -1.8, 2.4, -3.6, 9);
    // kuyumcu vitrini
    golgesiz(kutu(g, 0.12, 1.6, 2.2, new THREE.MeshStandardMaterial({ color: 0x302010, emissive: 0xffd890, emissiveIntensity: 1.4 }), 4.35, 1.5, -1.6));
    kutu(g, 0.2, 0.5, 2.6, mat(0x8a2020, 0.6), 4.3, 2.75, -1.6);
    isiklar.push(isik(g, 0xffd890, 4, 3.6, 1.5, -1.6, 5));
    // konteynerler
    for (const z of [-9, -10.3]) { kutu(g, 1.3, 1.1, 1.0, mat(0x2f6a3a, 0.6, 0.3), -3.5, 0.7, z); kutu(g, 1.35, 0.08, 1.05, mat(0x1f4a2a, 0.6), -3.5, 1.28, z); }
    return t => { const on = Math.floor(t * 4) % 2; kirmizi.emissiveIntensity = on ? 4 : 0.2; mavi.emissiveIntensity = on ? 0.2 : 4; ir.intensity = on ? 10 : 0; ib.intensity = on ? 0 : 10; void lr; void lb; };
  }
};
function golgesiz(m) { m.userData.golgesiz = true; return m; }
