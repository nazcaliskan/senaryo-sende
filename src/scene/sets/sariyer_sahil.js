import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar, ay } from '../dis.js';
import { kablo } from './_prosedur.js';
import { gokKubbe, isikHavuzu, hale, siluet, tekne, tabela } from './_gece.js';
import { rnd } from '../prims.js';

// Sarıyer sahili (gece / şafak öncesi): sahil otoparkının asfaltı ve park çizgileri, taş kaldırım ve bordür,
// denize inen küçük kumsal ve ayak izleri, kapısı açık bırakılmış koyu renk araba (tavan lambası ve farları yanık),
// polis şeridi ve dubalar, sahil boyunca fener direkleri, kapalı büfe, kumsala çekilmiş kayıklar,
// demirli tekneler, uzakta sahil yolu boyunca yapılar ve cami, karşıda Anadolu yakasının ışıkları, ay ve deniz üstünde ay yolu.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [30, 220] },
  async kur(g, { doku, model, kalite }) {
    const dusuk = kalite === 'dusuk';
    const [asfalt, tas, kum] = await Promise.all([doku('cobblestone_01', 0.5, 0.5, { color: 0x3a3a40, roughness: 0.75 }), doku('stone_tiles', 0.5, 0.5, { color: 0x8a8680 }), doku('gravel_floor', 0.4, 0.4, { color: 0xb8a888 })]);
    const r = rnd(17), golgesiz = m => { m.userData.golgesiz = true; return m; };
    gokKubbe(g, { orta: '#0a1430', ufuk: '#2e2c44' }); yildizlar(g, 500); ay(g, -34, 22, -160, 3.2);
    const suAnim = dusuk ? (() => { duzlem(g, 400, 400, mat(0x0a1a2e, 0.12, 0.3), 0, -0.32, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: -0.32, z: -90, boyut: 300, renk: 0x0a1c2e, gunes: new THREE.Vector3(-0.21, 0.13, -1), gunesRenk: 0xb8b0a0, bozulma: 2.6 });
    const kiyi = karsiKiyi(g, { z: -130, genislik: 320, sayi: 420 });
    siluet(g, { x: 70, z: -55, en: 120, ry: -0.9, tohum: 7, cami: true, y: -0.35 });             // sağda kıvrılan Sarıyer kıyısı
    siluet(g, { x: -80, z: -70, en: 110, ry: 0.75, tohum: 12, cami: false, yogunluk: 0.6, y: -0.35 });

    // ---- asfalt otopark ve park çizgileri (ön)
    kutu(g, 40, 0.1, 7, asfalt, 0, -0.05, 3.6);
    for (let i = 0; i < 9; i++) golgesiz(kutu(g, 0.09, 0.012, 2.4, mat(0xd8d4c8, 0.7), -10 + i * 2.6, 0.006, 2.4));
        // bordür ve taş kaldırım (sahil yürüyüş yolu)
    kutu(g, 40, 0.18, 0.22, mat(0x5a5a58, 0.85), 0, 0.04, 0.0);
    kutu(g, 40, 0.14, 2.0, tas, 0, 0.06, -1.1);
    // kumsal: kaldırımdan denize doğru eğimli
    const kumZ = duzlem(g, 40, 9, kum, 0, -0.17, -6.4, -Math.PI / 2 - 0.035); kumZ.receiveShadow = true;
    // kaldırım kenarında alçak duvar ve kumsala inen basamaklar (ortada boşluk)
    for (const [x, w] of [[-11.5, 17], [11.5, 17]]) kutu(g, w, 0.45, 0.3, tas, x, 0.2, -2.15);
    for (let i = 0; i < 3; i++) kutu(g, 6, 0.12, 0.35, mat(0x6a6862, 0.9), 0, 0.02 - i * 0.07, -2.25 - i * 0.35);
    // ayak izleri (kumsala inip suya doğru)
    const iz = mat(0x6a5e4a, 1);
    for (let i = 0; i < 14; i++) golgesiz(duzlem(g, 0.11, 0.26, iz, 0.9 + (i % 2) * 0.24 + i * 0.05, -0.166 + (3 - i * 0.55) * 0.035, -3.4 - i * 0.55, -Math.PI / 2 - 0.035, 0.1));
    // yosun/deniz yosunu ve çakıl şeridi (su kenarı)
    for (let i = 0; i < 40; i++) golgesiz(duzlem(g, 0.3 + r() * 0.6, 0.06 + r() * 0.1, mat(0x2a2a1e, 1), -18 + r() * 36, -0.285, -9.8 + r() * 0.6, -Math.PI / 2 - 0.035, r()));

    // ---- araba: kapısı açık, tavan lambası ve farlar yanık (soldan denize bakıyor)
    const araba = new THREE.Group(); araba.position.set(-3.3, 0.13, -0.6); araba.rotation.y = 0.95; g.add(araba);
    const boya = new THREE.MeshPhysicalMaterial({ color: 0x1c2430, roughness: 0.28, clearcoat: 1, metalness: 0.5 }), camA = mat(0x0a1016, 0.05, 0.6), lastik = mat(0x111111, 0.85), krom = mat(0xc8ccd0, 0.2, 1);
    const govde = new THREE.Mesh(new RoundedBoxGeometry(1.82, 0.62, 4.5, 3, 0.16), boya); govde.position.set(0, 0.6, 0); araba.add(govde);
    const kabin = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.56, 2.3, 3, 0.18), boya); kabin.position.set(0, 1.12, 0.25); araba.add(kabin);
    for (const s of [-1, 1]) golgesiz(kutu(araba, 0.02, 0.38, 1.9, camA, s * 0.8, 1.14, 0.25));
    const onCam = golgesiz(kutu(araba, 1.5, 0.42, 0.02, camA, 0, 1.12, -0.88)); onCam.rotation.x = -0.55; const arkaCam = golgesiz(kutu(araba, 1.5, 0.4, 0.02, camA, 0, 1.12, 1.38)); arkaCam.rotation.x = 0.5;
    for (const [x, z] of [[-0.86, 1.45], [0.86, 1.45], [-0.86, -1.45], [0.86, -1.45]]) { const w = silindir(araba, 0.34, 0.34, 0.24, lastik, x, 0.34, z, 20); w.rotation.z = Math.PI / 2; const j = silindir(araba, 0.2, 0.2, 0.25, krom, x, 0.34, z, 14); j.rotation.z = Math.PI / 2; }
    kutu(araba, 1.84, 0.12, 0.1, krom, 0, 0.42, -2.25); kutu(araba, 1.84, 0.12, 0.1, krom, 0, 0.42, 2.25);
    for (const s of [-1, 1]) { golgesiz(kutu(araba, 0.36, 0.14, 0.04, isikli(0xfff4e0, 3), s * 0.62, 0.7, -2.26)); golgesiz(kutu(araba, 0.34, 0.12, 0.04, isikli(0xa01010, 1.6), s * 0.64, 0.7, 2.26)); }
    // açık sürücü kapısı (sol), iç döşeme ve koltuk
    const kapi = new THREE.Group(); kapi.position.set(-0.9, 0.3, -0.45); kapi.rotation.y = -1.0; araba.add(kapi);
    kutu(kapi, 0.06, 0.62, 1.1, boya, 0, 0.3, 0.55); golgesiz(kutu(kapi, 0.02, 0.36, 0.95, camA, 0, 0.82, 0.55)); kutu(kapi, 0.02, 0.55, 1.0, mat(0x3a3430, 0.9), 0.04, 0.3, 0.55);
    kutu(araba, 0.55, 0.12, 0.55, mat(0x4a4038, 0.9), -0.4, 0.78, -0.1); kutu(araba, 0.55, 0.6, 0.12, mat(0x4a4038, 0.9), -0.4, 1.05, 0.2);
    golgesiz(kure(araba, 0.05, isikli(0xffe8c0, 2.5), 0, 1.38, 0.1));
    const icIsik = isik(araba, 0xffe0b0, 2.2, -0.2, 1.2, 0.0, 4);
    // farlar: kumsala uzanan iki koni ışık
    const farlar = [];
    for (const s of [-1, 1]) { const f = new THREE.SpotLight(0xfff0d8, 26, 18, 0.32, 0.55, 1.6); f.position.set(s * 0.62, 0.72, -2.3); f.target.position.set(s * 0.9, -0.4, -12); araba.add(f, f.target); farlar.push(f); }
    farlar[0].castShadow = !dusuk; farlar[0].shadow.mapSize.set(512, 512);
    isikHavuzu(g, -1.4, -4.2, 2.8, 0xfff0d8, 0.16, -0.05);

    // ---- polis şeridi (dubalar ve direkler arasında sarkan sarı-siyah bant) ve dubalar
    const direkM = mat(0x2a2a2c, 0.5, 0.5);
    const noktalar = [[-6.5, 0.12, -0.6], [-2.2, 0.12, -0.5], [2.6, 0.12, -0.7], [6.5, 0.12, -0.4]];
    for (const [x, y, z] of noktalar) { silindir(g, 0.025, 0.025, 1.0, direkM, x, y + 0.5, z, 8); silindir(g, 0.14, 0.16, 0.05, mat(0x2a2a2c, 0.6), x, y + 0.025, z, 12); }
    for (let i = 0; i < noktalar.length - 1; i++) { const [a, b] = [noktalar[i], noktalar[i + 1]]; kablo(g, [[a[0], 1.0, a[2]], [(a[0] + b[0]) / 2, 0.86, (a[2] + b[2]) / 2], [b[0], 1.0, b[2]]], 0xf0c020, 0.018); }
    for (const [x, z] of [[-1.2, 1.9], [3.0, 1.4]]) { const d = new THREE.Group(); d.position.set(x, 0, z); g.add(d); silindir(d, 0.04, 0.17, 0.55, mat(0xe8501a, 0.6), 0, 0.3, 0, 14); silindir(d, 0.1, 0.13, 0.08, mat(0xf2f2f2, 0.5), 0, 0.32, 0, 14); kutu(d, 0.38, 0.03, 0.38, mat(0x1a1a1a, 0.8), 0, 0.015, 0); }
    // şeritte asılı "GİRİLMEZ" levhası
    tabela(g, 'POLİS · GİRİLMEZ', 0.9, 0.18, 0.2, 0.86, -0.58, { zemin: '#f2c41a', yazi: '#111', isik: 0.15 });

    // ---- sahil fener direkleri (kaldırım boyunca) ve ışık havuzları
    const lamba = await model('street_lamp_01').catch(() => null);
    const lambaIsik = [];
    for (const [x, z] of [[2.2, -1.6], [-7.8, -1.6], [11.5, -1.6], [-17, -1.6]]) {
      if (lamba) { const l = lamba.clone(); l.position.set(x, 0.13, z); g.add(l); }
      const y = 3.75;
      golgesiz(kure(g, 0.13, isikli(0xffd090, 5), x, y, z)); hale(g, x, y, z, 2.2, 0xffb060, 0.35);
      lambaIsik.push(isik(g, 0xffc078, 12, x, y - 0.3, z, 13)); isikHavuzu(g, x, z - 0.3, 3.2, 0xffb060, 0.3, 0.14);
    }

    // ---- sağda kapalı büfe (kepenk inik, tek floresan yanık), istif plastik sandalyeler, çöp kutusu
    const bufe = new THREE.Group(); bufe.position.set(5.2, 0.13, -1.0); bufe.rotation.y = -0.5; g.add(bufe);
    kutu(bufe, 2.6, 2.4, 1.8, mat(0xe8e2d4, 0.7), 0, 1.2, 0); kutu(bufe, 2.9, 0.12, 2.1, mat(0x2a5a8a, 0.6), 0, 2.46, 0);
    const kepenk = kutu(bufe, 2.2, 1.3, 0.04, mat(0xa8acb0, 0.5, 0.6), 0, 1.25, 0.92); void kepenk;
    for (let i = 0; i < 16; i++) golgesiz(kutu(bufe, 2.2, 0.01, 0.01, mat(0x6a6e72, 0.6), 0, 0.62 + i * 0.08, 0.945));
    tabela(bufe, 'SAHİL BÜFE\nÇAY · TOST · MISIR', 2.4, 0.46, 0, 2.15, 0.92, { zemin: '#c8302a', yazi: '#fff6e0', isik: 1.4 });
    golgesiz(kutu(bufe, 1.1, 0.04, 0.06, isikli(0xe8f4ff, 3), 0, 1.97, 1.0)); isik(bufe, 0xe0ecff, 4, 0, 1.8, 1.4, 5);
    for (let i = 0; i < 5; i++) { const s = new THREE.Group(); s.position.set(-1.7, i * 0.08, 0.9); s.rotation.y = 0.2; bufe.add(s); kutu(s, 0.46, 0.04, 0.44, mat(0xf2f2ee, 0.5), 0, 0.44, 0); kutu(s, 0.46, 0.4, 0.04, mat(0xf2f2ee, 0.5), 0, 0.66, -0.2); for (const [dx, dz] of [[-0.2, 0.18], [0.2, 0.18], [-0.2, -0.18], [0.2, -0.18]]) kutu(s, 0.03, 0.44, 0.03, mat(0xf2f2ee, 0.5), dx, 0.22, dz); }
    silindir(g, 0.22, 0.2, 0.75, mat(0x2a6a3a, 0.6, 0.3), 3.3, 0.5, -0.55, 16);
    // bank (kaldırımda, denize dönük)
    const bank = await model('painted_wooden_bench').catch(() => null);
    if (bank) { bank.position.set(-5.2, 0.13, -1.3); bank.rotation.y = Math.PI; g.add(bank); }
    // can simidi direği
    const simit = await model('lifebuoy').catch(() => null);
    silindir(g, 0.04, 0.04, 1.6, mat(0xd8d8d8, 0.4, 0.5), 4.9, 0.9, -2.15, 8);
    if (simit) { simit.position.set(4.9, 1.45, -2.05); g.add(simit); }

    // ---- kumsala çekilmiş kayıklar ve demirli tekneler
    const k1 = tekne(g, { L: 4.2, W: 1.5, D: 0.7, kamara: false, direk: false, govde: 0xe8e2d4, serit: 0x2a6a9a, tohum: 3, ad: 'Deniz' }); k1.position.set(5.6, -0.2, -5.0); k1.rotation.set(0, 0.5, 0.12);
    const k2 = tekne(g, { L: 3.8, W: 1.4, D: 0.65, kamara: false, direk: false, govde: 0x2a5a8a, serit: 0xe8e2d4, karina: 0x5a3a2a, tohum: 5 }); k2.position.set(-7.2, -0.22, -5.6); k2.rotation.set(0, -0.4, -0.1);
    const demirli = [];
    for (const [x, z, ry, s] of [[9, -18, 0.6, 1], [-12, -24, -0.3, 1.1], [3, -30, 1.2, 1]]) { const t = tekne(g, { L: 6.5, W: 2.2, D: 1.0, isikli: s > 1, tohum: x | 0 }); t.position.set(x, -0.65, z); t.rotation.y = ry; demirli.push(t); }
    // uzakta Rumeli Feneri (yanıp söner)
    const fener = golgesiz(kure(g, 0.6, isikli(0xfff0c0, 6), 95, 8, -150)); fener.material.fog = false;

    return t => {
      suAnim(t); kiyi(t);
      demirli.forEach((d, i) => { d.position.y = -0.65 + Math.sin(t * 0.9 + i * 2) * 0.06; d.rotation.z = Math.sin(t * 0.7 + i) * 0.03; });
      lambaIsik.forEach((l, i) => { l.intensity = 12 * (i === 1 && Math.sin(t * 23) + Math.sin(t * 7) > 1.6 ? 0.4 : 1); });
      icIsik.intensity = 2.2 * (0.97 + 0.03 * Math.sin(t * 40));
      fener.visible = (t % 5) < 0.6;
    };
  }
};
