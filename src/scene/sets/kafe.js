import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, isikli, cam } from './_ortak.js';
import { manzara } from '../varlik.js';
import { levha, cerceve, kitaplar, fincan, bardak, saksi, kagitlar, kablo } from './_prosedur.js';
import { huzme, huzmeAnim, neon, kir, toz } from './_sinema.js';

// Mahalle kafesi: tuğla duvar, ahşap tezgâh ve espresso makinesi, tebeşir tahtası menü, küçük yuvarlak masalar,
// sarkıt ampuller, raflarda kavanozlar, vitrinde yağmurlu sokak. Endüstriyel sarkıt lambaların altında ışık konileri,
// tuğla duvarda sıcak neon, tezgâhta yazar kasa, eskimiş cilalı ahşap zemin (yerel yansıma), duvar diplerinde kir.
export default {
  hdri: 'comfy_cafe',
  bilgi: { sis: [10, 30] },
  async kur(g, { doku, model }) {
    const [zemin, tugla, ahsap] = await Promise.all([doku('old_wood_floor', 0.45, 0.45, { color: 0xc89a70, roughness: 0.6 }), doku('red_brick', 0.6, 0.6, { color: 0xc8a090 }), doku('dark_wooden_planks', 0.8, 0.8, { color: 0xa07a5a })]);
    kutu(g, 11, 0.1, 10, zemin, 0, -0.05, -1.5);
    kutu(g, 11, 3.4, 0.2, tugla, 0, 1.7, -5); kutu(g, 0.2, 3.4, 10, tugla, 5.5, 1.7, -1.5);
    // sol duvarda gerçek vitrin boşluğu (z -3.1..0.3, y 0.47..2.53): duvar dört parça, ardında yağmurlu sokağın fotoğrafı
    kutu(g, 0.2, 3.4, 3.4, tugla, -5.5, 1.7, -4.8); kutu(g, 0.2, 3.4, 3.2, tugla, -5.5, 1.7, 1.9);
    kutu(g, 0.2, 0.47, 3.4, tugla, -5.5, 0.235, -1.4); kutu(g, 0.2, 0.87, 3.4, tugla, -5.5, 2.965, -1.4);
    // ahşap kirişli tavan
    const tavan = await doku('dark_wooden_planks', 0.6, 0.6, { color: 0x8a6a50 });
    kutu(g, 11, 0.12, 10, tavan, 0, 3.46, -1.5).userData.golgesiz = true;
    for (let i = 0; i < 6; i++) kutu(g, 0.18, 0.22, 10, ahsap, -4.6 + i * 1.84, 3.29, -1.5).userData.golgesiz = true;
    // tezgâh
    kutu(g, 4.2, 1.05, 0.8, ahsap, 1.8, 0.525, -3.8); kutu(g, 4.3, 0.06, 0.9, mat(0xe8e2d4, 0.3), 1.8, 1.08, -3.8);
    kutu(g, 0.7, 0.55, 0.5, mat(0xb8bcc0, 0.25, 1), 2.6, 1.38, -3.9); kutu(g, 0.3, 0.12, 0.3, mat(0x222222, 0.4), 2.6, 1.2, -3.6);
    for (let i = 0; i < 5; i++) silindir(g, 0.05, 0.04, 0.09, mat([0xffffff, 0xd8c8a8, 0x9ab8c8][i % 3], 0.4), 0.6 + i * 0.2, 1.16, -3.6);
    // raflar ve kavanozlar
    for (const y of [1.6, 2.2]) { kutu(g, 3, 0.05, 0.3, ahsap, 1.8, y, -4.8); for (let i = 0; i < 9; i++) silindir(g, 0.07, 0.07, 0.22, mat(0xcfe0e8, 0.1, 0, { transparent: true, opacity: 0.55 }), 0.6 + i * 0.3, y + 0.14, -4.8); }
    // tebeşir tahtası menü
    const c = document.createElement('canvas'); c.width = 512; c.height = 384; const k = c.getContext('2d');
    k.fillStyle = '#1e2420'; k.fillRect(0, 0, 512, 384); k.fillStyle = '#f2efe6'; k.font = '700 44px Georgia'; k.textAlign = 'center'; k.fillText('BUGÜN', 256, 66);
    k.font = '30px Georgia'; ['Türk kahvesi', 'Filtre kahve', 'Demleme çay', 'Havuçlu kek', 'Limonata'].forEach((s, i) => k.fillText(s, 256, 130 + i * 50));
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.95 })); m.position.set(-1.6, 2.1, -4.88); g.add(m);
    // masalar
    const masa = await model('round_wooden_table_01', { boy: 0.75, eksen: 'x' }).catch(() => null);
    const sandalye = await model('dining_chair_02', { boy: 0.95, eksen: 'y' }).catch(() => null);
    for (const [x, z] of [[-3.2, -1.5], [-3.2, 0.8], [3.6, -0.6], [3.9, 1.7]]) {
      if (masa) { const t = masa.clone(); t.position.set(x, 0, z); g.add(t); }
      if (sandalye) for (const s of [-1, 1]) { const ch = sandalye.clone(); ch.position.set(x + s * 0.65, 0, z); ch.rotation.y = -s * Math.PI / 2; g.add(ch); }
      fincan(g, x + 0.12, 0.755, z + 0.08, 0xf4f0ea, true); if (x > 0) { fincan(g, x - 0.15, 0.755, z - 0.1, 0xf4f0ea, true); bardak(g, x, 0.755, z - 0.2, 0.7); } else saksi(g, x - 0.05, 0.755, z - 0.12, { boy: 0.08, renk: 0xf2f2f2, tohum: Math.round(z * 10) });
    }
    // vitrin: yağmurlu sokak
    // gerçek fotoğraf (Poly Haven 'vignaioli_night' HDRI'sından kırpım, CC0): ıslak taş meydan, sarı sokak lambaları
    const disF = await manzara('kafe_dis');
    levha(g, 8, 5, new THREE.MeshBasicMaterial({ map: disF, color: disF ? 0x9a9aa4 : 0x0c1018, fog: false }), -9.5, 1.9, -1.4, 0, Math.PI / 2).userData.golgesiz = true;
    levha(g, 3.4, 2.06, cam(), -5.47, 1.5, -1.4, 0, Math.PI / 2).userData.golgesiz = true;
    isik(g, 0xffd8a0, 2.5, -7.5, 2.2, -1.4, 9);       // sokağın ışığı vitrinden içeri
    for (const z of [-3.1, -1.4, 0.3]) kutu(g, 0.08, 2.1, 0.08, mat(0x2a201a, 0.5), -5.36, 1.5, z); for (const y of [0.47, 2.53]) kutu(g, 0.1, 0.08, 3.5, mat(0x2a201a, 0.5), -5.35, y, -1.4);
    // tezgâhta kek fanusu, şeker, peçetelik; duvarda çerçeveler, raf kitapları, köşede bitki
    silindir(g, 0.16, 0.16, 0.02, mat(0xe8e2d4, 0.3), 0.4, 1.11, -3.7, 24);
    const fanus = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xeef4f8, 0.05, 0, { transparent: true, opacity: 0.25, depthWrite: false })); fanus.position.set(0.4, 1.12, -3.7); fanus.scale.y = 1.2; fanus.userData.golgesiz = true; g.add(fanus);
    kutu(g, 0.12, 0.1, 0.06, mat(0xd8d8d8, 0.3, 0.8), 3.4, 1.16, -3.5); kagitlar(g, 3.6, 1.11, -3.6, 2, 8);
    cerceve(g, 0.5, 0.65, -3.6, 2.2, -4.89, { tohum: 4 }); cerceve(g, 0.45, 0.35, -0.2, 2.4, -4.89, { tohum: 9, tur: 'manzara', renk: 0x6a4a2a });
    cerceve(g, 0.7, 0.5, 5.39, 2.0, -1.0, { tohum: 6, ry: -Math.PI / 2 });
    kutu(g, 0.25, 0.03, 1.4, mat(0x6a4a30, 0.6), 5.27, 1.5, -2.6); kitaplar(g, 5.27, 1.515, -2.0, 1.2, { tohum: 6, ry: Math.PI / 2, derinlik: 0.18 });
    saksi(g, 4.8, 0, -4.4, { boy: 0.7, renk: 0x6a6a6a, tohum: 3 }); 
    // sarkıt ampuller
    const amp = [];
    for (let i = 0; i < 6; i++) { const x = -3.5 + i * 1.4; silindir(g, 0.004, 0.004, 0.9, mat(0x111111), x, 2.95, -1.4); amp.push(kure(g, 0.06, isikli(0xffc870, 4), x, 2.5, -1.4)); amp[i].userData.golgesiz = true; }
    isik(g, 0xffc070, 8, -1.5, 2.3, -1.4, 0); isik(g, 0xffc070, 8, 2.5, 2.3, -1.4, 0);
    // masaların üstünde endüstriyel sarkıt lambalar ve havadaki ışık konileri, tezgâhta yazar kasa, duvarda neon
    const [sarkit, kasa] = await Promise.all([model('hanging_industrial_lamp', { boy: 0.42, eksen: 'x' }).catch(() => null), model('CashRegister_01', { boy: 0.42, eksen: 'x' }).catch(() => null)]);
    for (const [x, z] of [[-3.2, -1.5], [-3.2, 0.8], [3.6, -0.6], [3.9, 1.7]]) {
      if (sarkit) { const s = sarkit.clone(); const b = new THREE.Box3().setFromObject(s); s.position.set(x, 1.98 - b.min.y, z); s.traverse(m => { if (m.isMesh) m.castShadow = false; }); g.add(s); const ust = 1.98 + b.max.y - b.min.y; if (ust < 3.34) silindir(g, 0.004, 0.004, 3.34 - ust, mat(0x111111), x, (3.34 + ust) / 2, z, 4); }
      kure(g, 0.045, isikli(0xffd090, 6), x, 2.02, z).userData.golgesiz = true;
      isik(g, 0xffc880, 3.5, x, 1.9, z, 4.5);
      huzme(g, [x, 2.05, z], [x, 0.76, z], { r0: 0.17, r1: 0.75, renk: 0xffd8a8, guc: 0.14 });
    }
    if (kasa) { kasa.position.set(3.3, 1.11, -3.75); kasa.rotation.y = -0.35; g.add(kasa); }
    // tezgâh önünde bar tabureleri, tezgâhta pastalar ve kruvasanlar, vitrinin yanında büyük yapraklı bitki
    const [tabure, havuclu, cilekli, kruvasan, bitkiB] = await Promise.all([model('bar_chair_round_01', { boy: 0.78, eksen: 'y' }), model('carrot_cake', { boy: 0.2, eksen: 'x' }),
      model('strawberry_chocolate_cake', { boy: 0.22, eksen: 'x' }), model('croissant', { boy: 0.12, eksen: 'x' }), model('calathea_orbifolia_01', { boy: 0.9, eksen: 'y' })].map(p => p.catch(() => null)));
    if (tabure) for (const [x, r] of [[0.7, 0.3], [1.7, -0.2], [2.7, 0.5]]) { const t = tabure.clone(); t.position.set(x, 0, -2.85); t.rotation.y = r; g.add(t); }
    if (havuclu) { havuclu.position.set(0.4, 1.12, -3.7); g.add(havuclu); }
    if (cilekli) { silindir(g, 0.15, 0.15, 0.015, mat(0xf2efe8, 0.2), 1.05, 1.118, -3.75, 24); silindir(g, 0.02, 0.05, 0.12, mat(0xf2efe8, 0.2), 1.05, 1.17, -3.75, 12); silindir(g, 0.17, 0.17, 0.012, mat(0xf2efe8, 0.2), 1.05, 1.236, -3.75, 24); cilekli.position.set(1.05, 1.242, -3.75); g.add(cilekli); }
    if (kruvasan) for (const [dx, r] of [[0, 0.2], [0.11, -0.6], [0.05, 1.4]]) { const k = kruvasan.clone(); k.position.set(1.6 + dx, 1.125, -3.6 + (r > 1 ? 0.08 : 0)); k.rotation.y = r; g.add(k); }
    if (kruvasan) silindir(g, 0.14, 0.12, 0.012, mat(0xe8e2d4, 0.3), 1.65, 1.114, -3.58, 24);
    if (bitkiB) { bitkiB.position.set(-4.9, 0, 0.9); g.add(bitkiB); }
    const [bitkiM, dizustu] = await Promise.all([model('potted_plant_01', { boy: 1.1, eksen: 'y' }).catch(() => null), model('classic_laptop', { boy: 0.34, eksen: 'x' }).catch(() => null)]);
    if (bitkiM) { bitkiM.position.set(-4.75, 0, -4.3); g.add(bitkiM); }
    if (dizustu) { dizustu.position.set(3.4, 0.755, -0.32); dizustu.rotation.y = -2.2; g.add(dizustu); }
    const n = neon(g, 'kahve', 0.6, 2.75, -4.88, { en: 1.3, boy: 0.42, renk: 0xffa040, guc: 1.6, isik: 1.6, menzil: 4, cerceve: false });
    kir(g, 'dip', 11, 0.6, 0, 0.3, -4.89, { renk: 0x2a1a10, guc: 0.4, tohum: 3 });
    for (const x of [-5.39, 5.39]) kir(g, 'dip', 10, 0.6, x, 0.3, -1.5, { ry: -Math.sign(x) * Math.PI / 2, renk: 0x2a1a10, guc: 0.4, tohum: 4 });
    kir(g, 'akinti', 3.3, 1.9, -5.37, 1.5, -1.4, { ry: Math.PI / 2, renk: 0xb8c8d8, guc: 0.18, tohum: 12 });          // camda yağmur izleri
    const tozAnim = toz(g, [0, 1.6, -1.4], [9, 1.8, 4], { sayi: 140, renk: 0xffe0b0, boy: 0.012, guc: 0.7, tohum: 21 });
    void n;
    return t => { amp.forEach((a, i) => { a.material.emissiveIntensity = 4 * (0.95 + 0.05 * Math.sin(t * 3 + i)); }); tozAnim(t); huzmeAnim(t); };
  }
};
