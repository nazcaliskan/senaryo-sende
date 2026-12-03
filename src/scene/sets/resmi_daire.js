import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { sehir, kagitlar, saksi, kablo, bardak } from './_prosedur.js';
import { tabela, tabelaDoku, tavanKaro, isikHavuzu } from './_gece.js';
import { rnd } from '../prims.js';
import { pencereHuzmesi, huzme, toz, huzmeAnim } from './_sinema.js';


// Resmî daire (icra dairesi / tapu müdürlüğü): uzun bekleme holü. Granit karo zemin, yarıya kadar yağlı boya
// (açık yeşil) duvarlar ve ahşap süpürgelik, asma tavan karoları ve gömme floresanlar (biri titrer), sağda camlı
// gişeler (numaralı, konuşma delikli, arkalarında memur masaları, monitörler, dosya rafları), gişe üstünde kırmızı
// sıra numarası panosu, ortada sıramatik, solda birbirine bağlı metal bekleme koltukları, duyuru panosu, oda kapıları
// (buzlu camlı, numara levhalı), su sebili, saksıda fikus, yangın tüpü, ıslak zemin uyarısı, koridor sonunda jaluzili
// büyük pencere ve gündüz şehir.
export default {
  hdri: 'hospital_room',
  bilgi: { sis: [16, 50] },
  async kur(g, { doku, model }) {
    const [zemin, duvar, ahsap] = await Promise.all([doku('terrazzo_tiles', 0.6, 0.6, { color: 0xb8b8b0, roughness: 0.35 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xeeeadc }), doku('dark_wooden_planks', 0.8, 0.8, { color: 0x9a7050 })]);
    const r = rnd(71), golgesiz = m => { m.userData.golgesiz = true; return m; };
    const W = 4.2, H = 3.1, UC = -13, Z0 = 5, L = Z0 - UC, ZM = (Z0 + UC) / 2;
    const yagliBoya = mat(0x9fb8a4, 0.45), metal = mat(0x8a9098, 0.35, 0.7), krom = mat(0xc0c4c8, 0.25, 0.9), koyu = mat(0x2a2c30, 0.5);
    kutu(g, 2 * W, 0.1, L, zemin, 0, -0.05, ZM);
    for (const s of [-1, 1]) {
      kutu(g, 0.2, H, L, duvar, s * (W + 0.1), H / 2, ZM);
      kutu(g, 0.03, 1.4, L, yagliBoya, s * (W - 0.005), 0.7, ZM);                    // yağlı boya alt yarı
      kutu(g, 0.04, 0.04, L, mat(0x6a8a72, 0.5), s * (W - 0.01), 1.41, ZM);            // boya sınırı çizgisi
      kutu(g, 0.05, 0.12, L, ahsap, s * (W - 0.02), 0.06, ZM);                         // süpürgelik
    }
    // asma tavan ve gömme floresanlar
    const tk = tavanKaro(); const tkm = tk.clone(); tkm.repeat.set(2 * W / 0.6, L / 0.6); tkm.needsUpdate = true;
    const tavan = golgesiz(duzlem(g, 2 * W, L, mat(0xffffff, 0.9, 0, { map: tkm }), 0, H, ZM, Math.PI / 2)); tavan.geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = i % 2 ? v / L : v / (2 * W); }); tavan.geometry.attributes.uv.needsUpdate = true;
    const paneller = [];
    for (let z = Z0 - 1.5; z > UC + 1; z -= 2.4) for (const x of [-1.5, 1.5]) { kutu(g, 0.62, 0.02, 1.22, mat(0xd8d8d4, 0.4, 0.4), x, H - 0.005, z); paneller.push(golgesiz(kutu(g, 0.56, 0.012, 1.16, isikli(0xf2f6ff, 1.3), x, H - 0.012, z))); }
    for (const z of [2.5, -3.5, -9]) isik(g, 0xeef2ff, 6, 0, H - 0.4, z, 10);
    // koridor sonu: jaluzili pencere ve gündüz şehir
    kutu(g, 2 * W, H, 0.2, duvar, 0, H / 2, UC - 0.1);
    const pm = new THREE.MeshBasicMaterial({ map: sehir({ gece: false, tohum: 77, bogaz: false }).clone(), color: 0xd8dce0, fog: false }); pm.map.repeat.set(0.4, 0.55); pm.map.offset.set(0.3, 0.2); pm.map.needsUpdate = true;
    golgesiz(duzlem(g, 3.6, 1.7, pm, 0, 1.75, UC + 0.005));
    for (let i = 0; i < 22; i++) golgesiz(kutu(g, 3.6, 0.045, 0.02, mat(0xe8e8e2, 0.5), 0, 0.95 + i * 0.077, UC + 0.04)).rotation.x = 0.6;
    for (const x of [-1.85, 0, 1.85]) kutu(g, 0.08, 1.8, 0.1, mat(0xd8d8d4, 0.4, 0.4), x, 1.75, UC + 0.05); for (const y of [0.85, 2.65]) kutu(g, 3.8, 0.08, 0.14, mat(0xd8d8d4, 0.4, 0.4), 0, y, UC + 0.06);
    isik(g, 0xf4f8ff, 8, 0, 1.8, UC + 1.2, 8); isikHavuzu(g, 0, UC + 2, 3, 0xf4f8ff, 0.12);
    pencereHuzmesi(g, [0, 1.75, UC + 0.08], 3.6, 1.7, new THREE.Vector3(0.15, -0.4, 1).normalize().toArray(), { uzunluk: 5, renk: 0xf4f6ff, guc: 0.12 });
    const tozAnim = toz(g, [0, 1.4, UC + 2.5], [3.6, 2.2, 4], { sayi: 140, renk: 0xf4f6ff, boy: 0.012, guc: 0.7, tohum: 41 });
    // pencere önünde bayrak direği ve saksı
    silindir(g, 0.02, 0.02, 2.4, mat(0xd8d0b0, 0.3, 0.8), -2.6, 1.2, UC + 0.5, 8); kure(g, 0.05, mat(0xd8b040, 0.3, 1), -2.6, 2.43, UC + 0.5);
    const bayrak = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6, 10, 2), mat(0xd01818, 0.8, 0, { side: THREE.DoubleSide })); bayrak.position.set(-2.12, 2.0, UC + 0.5); g.add(bayrak);
    const bp = bayrak.geometry.attributes.position; for (let i = 0; i < bp.count; i++) bp.setZ(i, Math.sin(bp.getX(i) * 5) * 0.05 * (bp.getX(i) + 0.45)); bayrak.geometry.computeVertexNormals();
    const bayrakM = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), mat(0xffffff, 0.8, 0, { side: THREE.DoubleSide }))); bayrakM.position.set(-2.25, 2.0, UC + 0.53); g.add(bayrakM);
    const ay2 = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), mat(0xd01818, 0.8, 0, { side: THREE.DoubleSide }))); ay2.position.set(-2.22, 2.0, UC + 0.535); g.add(ay2);
    const yildiz = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.05, 5), mat(0xffffff, 0.8, 0, { side: THREE.DoubleSide }))); yildiz.position.set(-2.06, 2.0, UC + 0.54); g.add(yildiz);
    const fikus = await model('potted_plant_02', { boy: 1.5, eksen: 'y' }).catch(() => null);
    if (fikus) { fikus.position.set(2.8, 0, UC + 0.6); g.add(fikus); }

    // ---- sağ: gişeler
    const GX = W - 1.15;
    const ekran = (tur) => { const c = document.createElement('canvas'); c.width = 128; c.height = 96; const k = c.getContext('2d'); k.fillStyle = '#f4f6f8'; k.fillRect(0, 0, 128, 96); k.fillStyle = '#1f4a8a'; k.fillRect(0, 0, 128, 12); k.fillStyle = '#9aa'; for (let y = 18; y < 92; y += 8) k.fillRect(6, y, 30 + (y * 7 + tur * 13) % 80, 4); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.9 }); };
    const gise = (z, no) => {
      const G = new THREE.Group(); G.position.set(GX, 0, z); g.add(G);
      kutu(G, 0.7, 1.05, 2.3, ahsap, 0, 0.525, 0); kutu(G, 0.8, 0.04, 2.4, mat(0xd8d0c4, 0.3), 0, 1.07, 0);
      golgesiz(kutu(G, 0.02, 0.9, 2.2, mat(0xcfe0ea, 0.05, 0, { transparent: true, opacity: 0.22, depthWrite: false }), -0.32, 1.55, 0));
      for (const dz of [-1.15, 1.15]) kutu(G, 0.06, 1.0, 0.06, metal, -0.32, 1.55, dz); kutu(G, 0.06, 0.06, 2.36, metal, -0.32, 2.03, 0);
      const delik = golgesiz(new THREE.Mesh(new THREE.RingGeometry(0.06, 0.09, 20), metal)); delik.position.set(-0.335, 1.4, 0); delik.rotation.y = -Math.PI / 2; G.add(delik);
      kutu(G, 0.1, 0.02, 0.6, metal, -0.36, 1.1, 0);                                       // evrak geçirme aralığı
      tabela(G, 'GİŞE ' + no, 0.6, 0.2, -0.33, 2.25, 0, { ry: -Math.PI / 2, zemin: '#1f3a5a', isik: 0.8 });
      // arkada memur masası, monitör, dosyalar, sandalye
      kutu(G, 0.7, 0.04, 1.5, mat(0xe8e4dc, 0.5), 0.75, 0.74, 0); kutu(G, 0.7, 0.7, 0.04, metal, 0.75, 0.37, -0.73);
      const mon = new THREE.Group(); mon.position.set(0.9, 0.76, 0.3); mon.rotation.y = -Math.PI / 2 - 0.3; G.add(mon);
      kutu(mon, 0.42, 0.3, 0.04, koyu, 0, 0.3, 0); golgesiz(duzlem(mon, 0.38, 0.26, ekran(no), 0, 0.3, 0.021)); kutu(mon, 0.05, 0.15, 0.05, koyu, 0, 0.08, -0.02);
      for (let i = 0; i < 6; i++) kutu(G, 0.3, 0.04, 0.24, mat([0xe8dcb8, 0x9ab8d8, 0xe8c8a8][i % 3], 0.8), 0.7, 0.78 + i * 0.045, -0.45 + (r() - 0.5) * 0.04).rotation.y = (r() - 0.5) * 0.2;
      kagitlar(G, -0.15, 1.09, -0.3, 3, no * 3);
      kutu(G, 0.12, 0.08, 0.06, mat(0x2a2a2a, 0.5), -0.2, 1.13, 0.6);                      // ıstampa
      return G;
    };
    gise(-1.2, 1); gise(-4.0, 2); gise(-6.8, 3);
    // gişe arka duvarında dosya rafları (dolu klasörler)
    for (const z of [-2.6, -5.4]) { const raf = new THREE.Group(); raf.position.set(W - 0.2, 0, z); g.add(raf); for (let y = 0; y < 4; y++) { kutu(raf, 0.35, 0.03, 1.0, metal, 0, 0.5 + y * 0.42, 0); for (let i = 0; i < 12; i++) kutu(raf, 0.28, 0.32, 0.065, mat([0x2a5a9a, 0xc83a3a, 0xe8c040, 0x3a7a4a, 0x8a8a8a][(i + y) % 5], 0.6), -0.02, 0.68 + y * 0.42, -0.42 + i * 0.075); } }
    // sıra numarası panosu (kırmızı LED) ve sıramatik
    const noTx = document.createElement('canvas'); noTx.width = 256; noTx.height = 96; const nk = noTx.getContext('2d');
    const noCiz = (n, gs) => { nk.fillStyle = '#100404'; nk.fillRect(0, 0, 256, 96); nk.fillStyle = '#ff3a20'; nk.font = '700 58px "Courier New", monospace'; nk.textBaseline = 'middle'; nk.fillText(String(n).padStart(3, '0'), 12, 50); nk.font = '700 30px "Courier New", monospace'; nk.fillText('→' + gs, 150, 52); };
    noCiz(47, 2); const noT = new THREE.CanvasTexture(noTx); noT.colorSpace = THREE.SRGBColorSpace;
    const pano = golgesiz(duzlem(g, 1.0, 0.38, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: noT, emissiveIntensity: 1.8 }), W - 0.03, 2.55, -4.0, 0, -Math.PI / 2));
    kutu(g, 0.06, 0.46, 1.1, koyu, W - 0.06, 2.55, -4.0);
    const sm = new THREE.Group(); sm.position.set(-1.6, 0, -9.2); sm.rotation.y = 0.5; g.add(sm);
    kutu(sm, 0.4, 1.3, 0.32, mat(0xe8e8e4, 0.4), 0, 0.65, 0); kutu(sm, 0.42, 0.3, 0.34, mat(0xc83a2a, 0.5), 0, 1.45, 0);
    golgesiz(duzlem(sm, 0.3, 0.22, ekran(9), 0, 1.1, 0.161)); kutu(sm, 0.14, 0.02, 0.06, koyu, 0, 0.82, 0.17);
    tabela(sm, 'SIRA NUMARANIZI\nALINIZ', 0.38, 0.22, 0, 1.45, 0.172, { zemin: '#c83a2a', isik: 0.6 });
    // ---- sol: bağlı metal bekleme koltukları (delikli), duyuru panosu, kapılar
    const oturak = (x, z, n) => {
      const S = new THREE.Group(); S.position.set(x, 0, z); g.add(S);
      kutu(S, 0.08, 0.06, n * 0.55, metal, 0, 0.36, 0);
      for (const dz of [-(n * 0.55) / 2 + 0.1, (n * 0.55) / 2 - 0.1]) { kutu(S, 0.5, 0.04, 0.05, metal, 0, 0.02, dz); kutu(S, 0.05, 0.36, 0.05, metal, 0, 0.2, dz); }
      for (let i = 0; i < n; i++) { const dz = -(n * 0.55) / 2 + 0.275 + i * 0.55; kutu(S, 0.46, 0.03, 0.48, metal, 0.02, 0.44, dz); const s = kutu(S, 0.03, 0.42, 0.48, metal, -0.22, 0.68, dz); s.rotation.z = 0.12; kutu(S, 0.36, 0.03, 0.05, koyu, 0.05, 0.62, dz + 0.26); }
      return S;
    };
    oturak(-W + 0.45, -0.8, 4); oturak(-W + 0.45, -4.2, 4); oturak(-W + 0.45, -7.4, 3);
    kagitlar(g, -W + 0.45, 0.46, -3.6, 2, 12); bardak(g, -W + 0.45, 0.46, -4.8, 0.2);
    // duyuru panosu (mantar, iğneli kâğıtlar)
    const dp = new THREE.Group(); dp.position.set(-W + 0.02, 1.85, -2.6); dp.rotation.y = Math.PI / 2; g.add(dp);
    kutu(dp, 1.6, 0.95, 0.03, mat(0xb88a5a, 0.95), 0, 0, 0); kutu(dp, 1.68, 1.03, 0.02, ahsap, 0, 0, -0.01);
    for (let i = 0; i < 9; i++) { const p = kutu(dp, 0.21 + r() * 0.1, 0.28, 0.004, mat([0xf6f4ee, 0xfff2a0, 0xe8f0ff][i % 3], 0.9), -0.6 + (i % 4) * 0.4 + r() * 0.05, 0.25 - Math.floor(i / 4) * 0.35, 0.02); p.rotation.z = (r() - 0.5) * 0.15; golgesiz(p); }
    tabela(dp, 'DUYURULAR', 0.6, 0.12, 0, 0.56, 0.02, { zemin: '#1f3a5a', isik: 0.3 });
    // kapılar (buzlu camlı) ve numara levhaları
    const kapi = (z, yazi) => {
      const K = new THREE.Group(); K.position.set(-W + 0.03, 0, z); K.rotation.y = Math.PI / 2; g.add(K);
      kutu(K, 1.05, 2.2, 0.06, mat(0x7a5a3a, 0.5), 0, 1.1, 0); kutu(K, 1.2, 2.3, 0.04, mat(0xd8d4c8, 0.6), 0, 1.15, -0.02);
      golgesiz(kutu(K, 0.6, 0.7, 0.02, mat(0xe8eef0, 0.3, 0, { emissive: 0xc8d8e0, emissiveIntensity: 0.25 }), 0, 1.55, 0.03));
      kutu(K, 0.14, 0.04, 0.06, krom, 0.38, 1.05, 0.06);
      tabela(K, yazi, 0.7, 0.2, 0, 2.45, 0.02, { zemin: '#f4f0e6', yazi: '#1f3a5a', isik: 0.2 });
    };
    kapi(-5.6, 'ODA 12\nMÜDÜR YRD.'); kapi(-9.6, 'ODA 14\nARŞİV');
    // tabelalar (yön levhaları)
    tabela(g, 'İCRA DAİRESİ →', 1.6, 0.28, W - 0.02, 2.75, -1.2, { ry: -Math.PI / 2, isik: 0.6 });
    tabela(g, 'TAPU MÜDÜRLÜĞÜ', 1.6, 0.28, W - 0.02, 2.75, -6.8, { ry: -Math.PI / 2, isik: 0.6 });
    const asili = tabela(g, '← BEKLEME SALONU      VEZNE →', 2.4, 0.26, 0, 2.6, -7.8, { zemin: '#1f3a5a', isik: 0.8 }); for (const dx of [-1, 1]) silindir(g, 0.004, 0.004, 0.37, krom, dx, 2.9, -7.8, 4); void asili;
    // su sebili, çöp kovası, yangın tüpü, ıslak zemin uyarısı, duvar saati
    const sebil = new THREE.Group(); sebil.position.set(-W + 0.35, 0, -10.8); g.add(sebil);
    kutu(sebil, 0.32, 1.0, 0.32, mat(0xf2f2f2, 0.4), 0, 0.5, 0); silindir(sebil, 0.14, 0.14, 0.42, mat(0x9ad0f0, 0.05, 0, { transparent: true, opacity: 0.55 }), 0, 1.22, 0, 20);
    for (let i = 0; i < 6; i++) silindir(sebil, 0.035, 0.03, 0.09, mat(0xf6f6f6, 0.6), 0.22, 0.65 + i * 0.02, 0, 10);
    silindir(g, 0.15, 0.13, 0.38, mat(0x5a6a5a, 0.5, 0.4), -W + 0.4, 0.19, -2.0, 14);
    const [tup, uyari, saat] = await Promise.all([model('korean_fire_extinguisher_01').catch(() => null), model('WetFloorSign_01').catch(() => null), model('wall_clock', { boy: 0.38, eksen: 'y' }).catch(() => null)]);
    if (tup) { tup.position.set(-W + 0.2, 0.0, -8.6); tup.rotation.y = Math.PI / 2; g.add(tup); }
    if (uyari) { uyari.position.set(1.2, 0, -6.0); uyari.rotation.y = -0.5; g.add(uyari); }
    if (saat) { saat.position.set(0, 2.5, UC + 0.02); g.add(saat); }
    // zeminde yansıma için hafif ıslaklık izi
    const iz = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), mat(0x6a6a66, 0.05, 0, { transparent: true, opacity: 0.25, depthWrite: false }))); iz.rotation.x = -Math.PI / 2; iz.scale.set(1.6, 0.8, 1); iz.position.set(1.0, 0.003, -5.6); g.add(iz);
    kablo(g, [[W - 0.02, 2.2, -1.2], [W - 0.05, 1.6, -1.6], [W - 0.05, 1.1, -1.9]], 0xe8e8e8, 0.008);
    void tabelaDoku;

    let sira = 47;
    return t => {
      tozAnim(t); huzmeAnim(t);
      const yeni = 47 + Math.floor(t / 9) % 30; if (yeni !== sira) { sira = yeni; noCiz(sira, 1 + sira % 3); noT.needsUpdate = true; }
      pano.material.emissiveIntensity = (t % 9) < 0.6 && Math.sin(t * 20) > 0 ? 0.4 : 1.8;
      paneller[5].material = Math.sin(t * 19) + Math.sin(t * 7) > -1.6 ? paneller[0].material : (paneller[5].userData.sonuk = paneller[5].userData.sonuk || isikli(0x50606a, 0.5));
      bayrak.rotation.y = Math.sin(t * 0.5) * 0.05;
    };
  }
};
