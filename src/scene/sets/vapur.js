import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';

// Vapur salonu (gece, fırtına): eski bir şehir hattı vapurunun kapalı salonu. Cilalı ahşap sıralar, pirinç
// tutamaklar, çay ocağı ve semaver, sarı ışıklı aplikler, yağmur damlalı büyük camlar, dışarıda şimşek.
export default {
  hdri: 'billiard_hall',
  bilgi: { sis: [10, 40] },
  async kur(g, { doku }) {
    const [zemin, ahsap, duvar] = await Promise.all([doku('wood_floor_worn', 0.5, 0.5, { color: 0x9a7a5a }), doku('dark_wooden_planks', 0.8, 0.8, { color: 0xa87a50 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xe8e0cc })]);
    kutu(g, 9, 0.1, 18, zemin, 0, -0.05, -3);
    for (const s of [-1, 1]) { kutu(g, 0.2, 3, 18, duvar, s * 4.5, 1.5, -3); kutu(g, 0.06, 0.9, 18, ahsap, s * 4.4, 0.45, -3); }
    kutu(g, 9, 0.15, 18, mat(0xf0ead8, 0.8), 0, 3.0, -3).userData.golgesiz = true;
    for (let i = 0; i < 6; i++) kutu(g, 9, 0.12, 0.12, ahsap, 0, 2.9, 4 - i * 3).userData.golgesiz = true;
    // pencereler: yağmurlu cam, dışarısı karanlık
    const cam = new THREE.MeshPhysicalMaterial({ color: 0x0a1420, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85, emissive: 0x03060c });
    const camlar = [];
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const c = kutu(g, 0.05, 0.9, 1.6, cam, s * 4.37, 1.75, 3 - i * 2.4); c.userData.golgesiz = true; camlar.push(c); kutu(g, 0.08, 0.06, 1.7, mat(0xc9a24a, 0.3, 1), s * 4.36, 1.28, 3 - i * 2.4); }
    // sıralar
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = 2 - i * 2.2; kutu(g, 2.4, 0.08, 0.5, ahsap, s * 2.6, 0.45, z); kutu(g, 2.4, 0.6, 0.06, ahsap, s * 2.6, 0.78, z - 0.25); for (const dx of [-1.1, 1.1]) kutu(g, 0.06, 0.45, 0.45, mat(0x3a2a1a, 0.6), s * 2.6 + dx, 0.22, z); }
    // çay ocağı (arka)
    kutu(g, 3, 1.05, 0.7, ahsap, 0, 0.525, -10.5); kutu(g, 3.1, 0.06, 0.8, mat(0x6a5a44, 0.3, 0.2), 0, 1.08, -10.5);
    silindir(g, 0.2, 0.24, 0.6, mat(0xd8b060, 0.25, 1), -0.8, 1.41, -10.5); silindir(g, 0.08, 0.1, 0.18, mat(0xd8b060, 0.25, 1), -0.8, 1.8, -10.5);
    for (let i = 0; i < 6; i++) silindir(g, 0.03, 0.025, 0.08, mat(0xb03020, 0.2, 0, { transparent: true, opacity: 0.85 }), -0.1 + i * 0.15, 1.15, -10.4);
    kutu(g, 2.2, 1.2, 0.05, mat(0x3a2a1a, 0.6), 0, 2.2, -10.95);
    // aplikler
    const lambalar = [];
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = 2.5 - i * 3.6; kure(g, 0.08, isikli(0xffd090, 3), s * 4.25, 2.45, z).userData.golgesiz = true; lambalar.push(isik(g, 0xffc880, 3, s * 3.9, 2.4, z, 6)); }
    // şimşek ışığı (dışarıdan)
    const simsek = new THREE.PointLight(0xc8d8ff, 0, 0, 2); simsek.position.set(-6, 3, -3); g.add(simsek);
    let sonraki = 4;
    return (t, m, dt) => {
      // sallanma hissi: aplikler hafif titrer, ara sıra şimşek
      lambalar.forEach((l, i) => { l.intensity = 3 * (0.94 + 0.06 * Math.sin(t * 7 + i)); });
      sonraki -= dt || 0.016; if (sonraki < 0) { sonraki = 5 + Math.random() * 8; simsek.userData.c = 0.35; }
      const c = simsek.userData.c || 0; simsek.intensity = c > 0 ? 400 * (Math.sin(c * 60) > 0 ? 1 : 0.3) : 0; simsek.userData.c = Math.max(0, c - (dt || 0.016));
      for (const k of camlar) k.material.emissive.setScalar(c > 0 ? 0.4 : 0.012);
    };
  }
};
