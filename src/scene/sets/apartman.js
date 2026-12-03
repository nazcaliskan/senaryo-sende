import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { kilim, kumasMat, pencereMat, levha, cerceve, kitaplar, kablo, saksi, fincan, bardak } from './_prosedur.js';
import { pencereHuzmesi, toz, huzmeAnim, kir } from './_sinema.js';

// Eski apartman dairesi (Moda/Cihangir): yüksek tavan, kartonpiyer, eski parke, koliler (yeni taşınılmış),
// büyük pencere ve tam karşıda öbür apartmanın ışıklı penceresi (içinde piyano ve bir silüet), saksılar, ip ışıklar.
// Pencereden içeri sokağın ışığı hüzme olarak düşer; gerçek karton koliler, duvara dayalı yaldızlı ayna; eski parke
// cilasıyla yerel ortamı yansıtır; duvar diplerinde ve tavan köşelerinde eski evin izleri.
export default {
  hdri: 'old_room',
  bilgi: { sis: [10, 40] },
  async kur(g, { doku, model }) {
    const [zemin, duvar, karsi] = await Promise.all([doku('herringbone_parquet', 0.5, 0.5, { color: 0xc8a888, roughness: 1 }), doku('plastered_wall', 0.5, 0.5, { color: 0xe8dccc }), doku('yellow_plaster', 0.5, 0.5, { color: 0xc8b898 })]);
    zemin.roughnessMap = null; zemin.roughness = 0.62;   // dokunun aşınmış cila lekeleri ortam ışığında ıslak su birikintisi gibi parlıyordu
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
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const acik = r === 0 && c === 1; const p = acik ? kutu(g, 1.1, 1.5, 0.05, isikli(0xffd8a0, 1.4), -4.5 + c * 3, 1.5 + r * 2.8, -10.7) : levha(g, 1.1, 1.5, pencereMat((r * 4 + c) % 5 === 3, r * 4 + c + 7), -4.5 + c * 3, 1.5 + r * 2.8, -10.72); kutu(g, 1.3, 0.08, 0.25, mat(0xd8ccb0, 0.7), -4.5 + c * 3, 0.71 + r * 2.8, -10.6); p.userData.golgesiz = true; if (acik) pencereler.push(p); }
    const silu = kutu(g, 0.35, 0.8, 0.02, mat(0x1a120c, 1), -1.3, 1.45, -10.66); silu.userData.golgesiz = true;
    kutu(g, 0.7, 0.35, 0.02, mat(0x0a0a0c, 0.3), -1.65, 0.95, -10.66).userData.golgesiz = true;  // piyano silüeti
    duzlem(g, 14, 6, mat(0x1a1e24, 0.9), 0, -2, -8, -Math.PI / 2);
    // eşyalar: koliler, kanepe, sehpa, saksı
    const koli = mat(0xb8905a, 0.9);
    const koliM = await model('cardboard_box_01', { boy: 0.55, eksen: 'x' }).catch(() => null);
    for (const [x, z, h, r] of [[3.4, -3.6, 0.5, 0.1], [3.95, -3.1, 0.4, -0.3], [3.6, -3.4, 0.9, 0.5]]) { if (koliM) { const k = koliM.clone(); k.position.set(x, h - 0.42, z); k.rotation.y = r; g.add(k); } else kutu(g, 0.55, 0.42, 0.45, koli, x, h - 0.2, z); }
    const [kanepe, bitki] = await Promise.all([model('Sofa_01', { boy: 2.0, eksen: 'x' }).catch(() => null), model('potted_plant_04', { boy: 0.7, eksen: 'y' }).catch(() => null)]);
    if (kanepe) { kanepe.position.set(-3.6, 0, -1.6); kanepe.rotation.y = Math.PI / 2; g.add(kanepe); }
    if (bitki) { bitki.position.set(1.4, 0.86, -4.8); g.add(bitki); }
    levha(g, 2.6, 1.6, mat(0xffffff, 0.98, 0, { map: kilim([0x7a3a5a, 0xe8d8c0, 0x2a4a5a, 0x4a1a2a], 13) }), -1.6, 0.012, -1.6, -Math.PI / 2).userData.golgesiz = true;      // kilim
    // yeni taşınılmış: duvara dayalı çerçeveler, açık koli ve kitap yığınları, yerde lamba, sarılı halı, perdeler
    for (const [x, t, w, h] of [[4.7, 2, 0.7, 0.9], [4.62, 5, 0.55, 0.7]]) { const c = cerceve(g, w, h, x, h / 2 + 0.02, -2.6 + t * 0.12, { tohum: t, ry: -Math.PI / 2, renk: 0x3a2a1a }); c.rotation.z = 0; c.rotation.x = 0; c.rotateX(-0.12); }
    kutu(g, 0.55, 0.42, 0.45, mat(0xb8905a, 0.9), 2.6, 0.21, -3.7); for (const s of [-1, 1]) { const k = kutu(g, 0.55, 0.01, 0.28, mat(0xa8804a, 0.9), 2.6, 0.48, -3.7 + s * 0.33); k.rotation.x = s * 0.9; }
    kitaplar(g, 2.4, 0.42, -3.7, 0.4, { tohum: 4, derinlik: 0.2 });
    for (let i = 0; i < 5; i++) kutu(g, 0.24, 0.04, 0.17, mat([0x7a2a2a, 0x2a4a6a, 0xd8c8a0, 0x3a5a3a, 0x1a1a1a][i], 0.7), 1.7, 0.02 + i * 0.04, -3.9, i * 0.15);
    const silindirHali = silindir(g, 0.14, 0.14, 2.0, kumasMat(0x8a3a2a), -4.4, 0.14, -3.4, 16); silindirHali.rotation.x = Math.PI / 2; silindirHali.rotation.z = 0.2;
    silindir(g, 0.12, 0.12, 0.03, mat(0x2a2a2a, 0.4, 0.5), 0.9, 0.015, -1.0, 20); kutu(g, 0.03, 1.4, 0.03, mat(0x2a2a2a, 0.4, 0.5), 0.9, 0.72, -1.0);
    const abajur = silindir(g, 0.14, 0.2, 0.25, mat(0xf2e6cc, 0.9, 0, { emissive: 0x6a4a20 }), 0.9, 1.5, -1.0, 20); abajur.userData.golgesiz = true; isik(g, 0xffc888, 1.6, 0.9, 1.35, -1.0, 4);
    kablo(g, [[0.9, 0.03, -1.0], [1.4, 0.01, -1.6], [2.2, 0.01, -3.0], [3.2, 0.3, -4.85]], 0x111111, 0.005);
    fincan(g, -0.5, 0.0, -0.5, 0xf2eee6, false); bardak(g, -0.3, 0.0, -0.6, 0.4);
    for (const sx of [-1, 1]) { const pr = kutu(g, 0.35, 2.8, 0.05, kumasMat(0xe8dcc4), sx * 2.1, 2.05, -4.82); pr.userData.golgesiz = true; }
    kutu(g, 4.6, 0.03, 0.03, mat(0x2a2a2a, 0.4, 0.6), 0, 3.45, -4.82).userData.golgesiz = true;
    for (const x of [-5, 5]) kutu(g, 0.03, 0.1, 10, mat(0xf2ede4, 0.6), x * 0.978, 0.05, -1.5);
    // kartonpiyer
    kutu(g, 10, 0.12, 0.12, mat(0xf2ede4, 0.6), 0, 3.52, -4.86).userData.golgesiz = true;
    // ip ışıklar
    const amp = []; for (let i = 0; i < 12; i++) { const a = kure(g, 0.035, isikli(0xffd080, 3), -2 + i * 0.35, 3.0 - Math.sin(i / 11 * Math.PI) * 0.25, -4.85); a.userData.golgesiz = true; amp.push(a); }
    isik(g, 0xffc080, 5, 0, 2.6, -3.8, 0); isik(g, 0xffd8a0, 3, -1.3, 1.6, -9.5, 0);
    pencereHuzmesi(g, [0, 2.0, -4.9], 3.4, 2.3, new THREE.Vector3(0.2, -0.45, 1).normalize().toArray(), { uzunluk: 4.5, renk: 0xffc890, guc: 0.1 });
    const tozAnim = toz(g, [0, 1.5, -2.8], [3.6, 2.4, 3], { sayi: 140, renk: 0xffe0c0, boy: 0.012, guc: 0.6, tohum: 33 });
    const ayna = await model('ornate_mirror_01', { boy: 1.2, eksen: 'y' }).catch(() => null);
    if (ayna) { ayna.position.set(-4.8, 0.02, 0.3); ayna.rotation.y = Math.PI / 2; g.add(ayna); }
    for (const s of [-1, 1]) { kir(g, 'dip', 10, 0.5, s * 4.89, 0.25, -1.5, { ry: -s * Math.PI / 2, renk: 0x3a2e22, guc: 0.3, tohum: 50 + s }); kir(g, 'is', 10, 1.0, s * 4.89, 3.0, -1.5, { ry: -s * Math.PI / 2, renk: 0x2a2018, guc: 0.25, tohum: 52 + s }); }
    return t => { tozAnim(t); huzmeAnim(t); amp.forEach((a, i) => { a.material.emissiveIntensity = 2.5 + Math.sin(t * 1.5 + i) * 0.6; }); silu.position.x = -1.3 + Math.sin(t * 0.4) * 0.08; };
  }
};
