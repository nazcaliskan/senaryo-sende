import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';

// Eski apartman dairesi (Moda/Cihangir): yüksek tavan, kartonpiyer, eski parke, koliler (yeni taşınılmış),
// büyük pencere ve tam karşıda öbür apartmanın ışıklı penceresi (içinde piyano ve bir silüet), saksılar, ip ışıklar.
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [10, 40] },
  async kur(g, { doku, model }) {
    const [zemin, duvar, karsi] = await Promise.all([doku('herringbone_parquet', 0.5, 0.5, { color: 0xc8a888 }), doku('plastered_wall', 0.5, 0.5, { color: 0xe8dccc }), doku('yellow_plaster', 0.5, 0.5, { color: 0xc8b898 })]);
    kutu(g, 10, 0.1, 10, zemin, 0, -0.05, -1.5);
    for (const x of [-5, 5]) kutu(g, 0.2, 3.6, 10, duvar, x, 1.8, -1.5);
    // pencereli arka duvar
    kutu(g, 3.2, 3.6, 0.2, duvar, -3.4, 1.8, -5); kutu(g, 3.2, 3.6, 0.2, duvar, 3.4, 1.8, -5); kutu(g, 3.6, 0.8, 0.2, duvar, 0, 0.4, -5); kutu(g, 3.6, 0.6, 0.2, duvar, 0, 3.3, -5);
    kutu(g, 10, 0.12, 10, mat(0xf2ede4, 0.9), 0, 3.6, -1.5).userData.golgesiz = true;
    for (const dx of [-1.8, 0, 1.8]) kutu(g, 0.08, 2.2, 0.1, mat(0xf2ede4, 0.5), dx, 1.9, -4.92);
    kutu(g, 3.7, 0.08, 0.35, mat(0xf2ede4, 0.5), 0, 0.82, -4.8);
    // karşı apartman ve onun penceresi
    kutu(g, 14, 12, 0.5, karsi, 0, 4, -11);
    const pencereler = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const acik = r === 0 && c === 1; const p = kutu(g, 1.1, 1.5, 0.05, acik ? isikli(0xffd8a0, 1.4) : isikli(0x101820, 0.3), -4.5 + c * 3, 1.5 + r * 2.8, -10.7); p.userData.golgesiz = true; if (acik) pencereler.push(p); }
    const silu = kutu(g, 0.35, 0.8, 0.02, mat(0x1a120c, 1), -1.3, 1.45, -10.66); silu.userData.golgesiz = true;
    kutu(g, 0.7, 0.35, 0.02, mat(0x0a0a0c, 0.3), -1.65, 0.95, -10.66).userData.golgesiz = true;  // piyano silüeti
    duzlem(g, 14, 6, mat(0x1a1e24, 0.9), 0, -2, -8, -Math.PI / 2);
    // eşyalar: koliler, kanepe, sehpa, saksı
    const koli = mat(0xb8905a, 0.9);
    for (const [x, z, h] of [[3.4, -3.6, 0.5], [3.9, -3.2, 0.4], [3.6, -3.4, 0.9]]) kutu(g, 0.55, 0.42, 0.45, koli, x, h - 0.2, z);
    const [kanepe, bitki] = await Promise.all([model('Sofa_01', { boy: 2.0, eksen: 'x' }).catch(() => null), model('potted_plant_04', { boy: 0.7, eksen: 'y' }).catch(() => null)]);
    if (kanepe) { kanepe.position.set(-3.6, 0, -1.6); kanepe.rotation.y = Math.PI / 2; g.add(kanepe); }
    if (bitki) { bitki.position.set(1.4, 0.86, -4.8); g.add(bitki); }
    kutu(g, 2.4, 0.04, 1.4, mat(0x7a5a8a, 0.95), -1.6, 0.01, -1.6).userData.golgesiz = true;      // kilim
    // ip ışıklar
    const amp = []; for (let i = 0; i < 12; i++) { const a = kure(g, 0.035, isikli(0xffd080, 3), -2 + i * 0.35, 3.0 - Math.sin(i / 11 * Math.PI) * 0.25, -4.85); a.userData.golgesiz = true; amp.push(a); }
    isik(g, 0xffc080, 5, 0, 2.6, -3.8, 0); isik(g, 0xffd8a0, 3, -1.3, 1.6, -9.5, 0);
    return t => { amp.forEach((a, i) => { a.material.emissiveIntensity = 2.5 + Math.sin(t * 1.5 + i) * 0.6; }); silu.position.x = -1.3 + Math.sin(t * 0.4) * 0.08; };
  }
};
