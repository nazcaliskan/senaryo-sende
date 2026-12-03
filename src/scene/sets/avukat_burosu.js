import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { kitaplar, kagitlar, kilim, cerceve, bardak, fincan, saksi, kablo, manzaraMat, sehir, kumasMat } from './_prosedur.js';
import { tabela, isikHavuzu, hale } from './_gece.js';
import { rnd } from '../prims.js';
import { pencereHuzmesi, huzme, toz, huzmeAnim } from './_sinema.js';


// Avukat bürosu (Nişantaşı, eski bir apartmanın üçüncü katı): balıksırtı parke ve kilim, yüksek tavan, kartonpiyer
// ve tavan göbeği (avize), lambri çerçeveli duvarlar, tavana kadar ceviz kitaplık (kanun külliyatı, klasörler),
// sağda tül ve kadife perdeli iki uzun pencere (karşı apartmanlar), ceviz masa (yeşil banker lambası, dosya yığınları,
// dizüstü, telefon, isimlik, kalemlik), deri koltuk ve iki misafir koltuğu, solda Chesterfield kanepe ve sehpa,
// diplomalar, adalet terazisi, yerde dosya kolileri, duvar saati, saksı bitkisi.
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [12, 40] },
  async kur(g, { doku, model }) {
    const [parke, duvar, ceviz] = await Promise.all([doku('herringbone_parquet', 0.6, 0.6), doku('painted_plaster_wall', 0.6, 0.6, { color: 0xe6ddc8 }), doku('dark_wooden_planks', 1, 1, { color: 0x8a5a3a })]);
    const r = rnd(113), golgesiz = m => { m.userData.golgesiz = true; return m; };
    const W = 5.2, H = 3.6, ARKA = -4.6;
    const pirinc = mat(0xc9a24a, 0.3, 1), krem = mat(0xf2ede2, 0.7), deri = mat(0x3a1a12, 0.45);
    kutu(g, 2 * W, 0.1, 11, parke, 0, -0.05, 0);
    kutu(g, 2 * W, H, 0.2, duvar, 0, H / 2, ARKA); kutu(g, 0.2, H, 11, duvar, -W, H / 2, 0);
    // sağ duvar: iki uzun pencere boşluğu
    const PZ = [-3.55, -1.25], PW = 1.3, PY0 = 0.75, PY1 = 3.0;
    const sag = [[ARKA, PZ[0] - PW / 2], [PZ[0] + PW / 2, PZ[1] - PW / 2], [PZ[1] + PW / 2, 5.5]];
    for (const [a, b] of sag) kutu(g, 0.2, H, b - a, duvar, W, H / 2, (a + b) / 2);
    for (const z of PZ) { kutu(g, 0.2, PY0, PW, duvar, W, PY0 / 2, z); kutu(g, 0.2, H - PY1, PW, duvar, W, (H + PY1) / 2, z); }
    // tavan, kartonpiyer, göbek
    golgesiz(kutu(g, 2 * W, 0.12, 11, krem, 0, H + 0.06, 0));
    kutu(g, 2 * W, 0.16, 0.16, krem, 0, H - 0.08, ARKA + 0.16); for (const x of [-W, W]) kutu(g, 0.16, 0.16, 11, krem, x - Math.sign(x) * 0.16, H - 0.08, 0);
    kutu(g, 2 * W, 0.04, 0.06, krem, 0, H - 0.22, ARKA + 0.12);
    const gobek = golgesiz(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.06, 32), krem)); gobek.position.set(0.3, H - 0.03, -1.4); g.add(gobek);
    // lambri çerçeveleri (alt duvar)
    for (let x = -W + 0.5; x < W - 0.4; x += 1.0) { if (x > -4 && x < 0.5) continue; for (const [w, h, y] of [[0.8, 0.6, 0.5]]) { const c = golgesiz(kutu(g, w, 0.03, 0.02, krem, x + 0.4, y + h / 2, ARKA + 0.11)); void c; golgesiz(kutu(g, w, 0.03, 0.02, krem, x + 0.4, y - h / 2, ARKA + 0.11)); golgesiz(kutu(g, 0.03, h, 0.02, krem, x, y, ARKA + 0.11)); golgesiz(kutu(g, 0.03, h, 0.02, krem, x + 0.8, y, ARKA + 0.11)); } }
    kutu(g, 2 * W, 0.05, 0.05, krem, 0, 0.95, ARKA + 0.12); kutu(g, 2 * W, 0.14, 0.03, mat(0x5a3a26, 0.6), 0, 0.07, ARKA + 0.11);
    kutu(g, 0.03, 0.14, 11, mat(0x5a3a26, 0.6), -W + 0.11, 0.07, 0); kutu(g, 0.03, 0.14, 11, mat(0x5a3a26, 0.6), W - 0.11, 0.07, 0);

    // ---- pencereler: karşı apartmanlar (gündüz), tül ve kadife perde
    const disM = manzaraMat({ gece: false, tohum: 66, bogaz: false }, 1.05);
    const dis = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(40, 20), disM)); dis.position.set(W + 8, 3, -1); dis.rotation.y = -Math.PI / 2; g.add(dis);
    const tul = new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.9, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false, emissive: 0xf0ece0, emissiveIntensity: 0.25 });
    const kadife = kumasMat(0x5a1a1e, { roughness: 0.85 });
    for (const z of PZ) {
      for (const dz of [-PW / 2, 0, PW / 2]) kutu(g, 0.12, PY1 - PY0, 0.06, krem, W - 0.04, (PY0 + PY1) / 2, z + dz);
      for (const y of [PY0, 1.85, PY1]) kutu(g, 0.12, 0.06, PW, krem, W - 0.04, y, z);
      kutu(g, 0.3, 0.05, PW + 0.2, krem, W - 0.12, PY0 - 0.03, z);
      const tg = new THREE.PlaneGeometry(PW * 0.9, PY1 - PY0 + 0.3, 20, 1), tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) tp.setZ(i, Math.sin(tp.getX(i) * 22) * 0.025); tg.computeVertexNormals();
      const t = golgesiz(new THREE.Mesh(tg, tul)); t.position.set(W - 0.22, (PY0 + PY1) / 2 + 0.1, z); t.rotation.y = -Math.PI / 2; g.add(t);
      for (const s of [-1, 1]) { const pg = new THREE.PlaneGeometry(0.42, 3.2, 12, 1), pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 30) * 0.04); pg.computeVertexNormals(); const p = new THREE.Mesh(pg, kadife); p.position.set(W - 0.3, 1.65, z + s * (PW / 2 + 0.12)); p.rotation.y = -Math.PI / 2; g.add(p); }
      silindir(g, 0.02, 0.02, PW + 1.0, pirinc, W - 0.32, 3.28, z, 8).rotation.x = Math.PI / 2;
      const gun = new THREE.SpotLight(0xfff0d8, 22, 12, 0.6, 0.7, 1.4); gun.position.set(W + 1.5, 3.4, z); gun.target.position.set(1.5, 0, z - 0.6); gun.castShadow = z === PZ[0]; gun.shadow.mapSize.set(1024, 1024); g.add(gun, gun.target);
      isikHavuzu(g, W - 1.6, z - 0.4, 1.8, 0xfff0d8, 0.12);
    }
    isik(g, 0xe8eeff, 4, W - 1.2, 2.2, -1.1, 7);

    // ---- kitaplık (arka duvarın sol yarısı, tavana kadar)
    const KX = -2.0, KW = 3.8, raflar = 7, rafH = 0.46;
    const kit = new THREE.Group(); kit.position.set(KX, 0, ARKA + 0.32); g.add(kit);
    kutu(kit, KW, 0.08, 0.42, ceviz, 0, 0.04, 0);
    for (let i = 0; i < raflar; i++) kutu(kit, KW, 0.035, 0.4, ceviz, 0, 0.32 + i * rafH, 0);
    for (const x of [-KW / 2, -KW / 6, KW / 6, KW / 2]) kutu(kit, 0.05, 0.32 + raflar * rafH, 0.42, ceviz, x, (0.32 + raflar * rafH) / 2, 0);
    kutu(kit, KW + 0.12, 0.12, 0.48, ceviz, 0, 0.32 + raflar * rafH, 0); kutu(kit, KW, 0.32, 0.02, ceviz, 0, 0.16, 0.2);
    for (let i = 0; i < raflar - 1; i++) for (let b = 0; b < 3; b++) {
      const x0 = -KW / 2 + b * KW / 3 + 0.05, y = 0.34 + i * rafH, uz = KW / 3 - 0.1;
      if ((i + b) % 4 === 1) { for (let k = 0; k < 9; k++) kutu(kit, 0.07, 0.32, 0.28, mat([0x1a3a6a, 0x1a3a6a, 0x6a1a1a][k % 3], 0.6), x0 + 0.05 + k * 0.08, y + 0.16, 0); }      // klasörler
      else kitaplar(kit, x0, y, 0, (i + b) % 3 === 0 ? uz * 0.65 : uz, { tohum: i * 3 + b + 1, derinlik: 0.24 });
    }
    // kitaplıkta kanun külliyatı sırtları (koyu bordo, altın yaldızlı) ve küçük biblolar
    for (let k = 0; k < 10; k++) { kutu(kit, 0.06, 0.3, 0.24, mat(0x4a1414, 0.5), -KW / 2 + 0.1 + k * 0.065, 0.34 + 6 * rafH - rafH + 0.15, 0); golgesiz(kutu(kit, 0.04, 0.02, 0.005, pirinc, -KW / 2 + 0.1 + k * 0.065, 0.34 + 5 * rafH + 0.25, 0.121)); }
    // ---- masa (arka sağ), koltuk, misafir koltukları
    const masa = new THREE.Group(); masa.position.set(1.6, 0, -2.7); masa.rotation.y = -0.12; g.add(masa);
    kutu(masa, 2.0, 0.06, 0.95, ceviz, 0, 0.76, 0); kutu(masa, 0.5, 0.72, 0.9, ceviz, -0.72, 0.36, 0); kutu(masa, 0.5, 0.72, 0.9, ceviz, 0.72, 0.36, 0); kutu(masa, 0.95, 0.5, 0.04, ceviz, 0, 0.47, -0.42);
    for (const x of [-0.72, 0.72]) for (const y of [0.18, 0.4, 0.62]) golgesiz(kutu(masa, 0.08, 0.02, 0.02, pirinc, x, y, 0.462));
    kutu(masa, 0.75, 0.006, 0.48, mat(0x1f3a26, 0.9), 0.1, 0.793, 0.1);                       // deri sumen
    for (let i = 0; i < 5; i++) kutu(masa, 0.32, 0.045, 0.24, mat([0xece6d6, 0xd8c8a0, 0x8aa8c8][i % 3], 0.8), -0.65, 0.81 + i * 0.045, -0.15 + (r() - 0.5) * 0.05).rotation.y = (r() - 0.5) * 0.3;
    kagitlar(masa, 0.05, 0.796, 0.12, 3, 7);
    silindir(masa, 0.008, 0.008, 0.14, mat(0x1a1a1a, 0.3, 0.5), 0.3, 0.8, 0.2, 6).rotation.z = Math.PI / 2 - 0.3;   // dolma kalem
    // banker lambası
    silindir(masa, 0.07, 0.08, 0.02, pirinc, 0.72, 0.8, -0.25, 16); silindir(masa, 0.012, 0.012, 0.32, pirinc, 0.72, 0.96, -0.25, 8);
    const abj = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.36, 20, 1, true, 0, Math.PI), mat(0x1a6a2a, 0.15, 0, { side: THREE.DoubleSide, emissive: 0x0a3a14, emissiveIntensity: 0.6 })); abj.rotation.z = Math.PI / 2; abj.rotation.x = Math.PI; abj.position.set(0.72, 1.12, -0.2); masa.add(abj);
    golgesiz(kure(masa, 0.035, isikli(0xffe0a0, 3), 0.72, 1.08, -0.2));
    const bl = new THREE.Vector3(0.72, 1.0, -0.1); masa.localToWorld(bl); isik(g, 0xffd8a0, 2.5, bl.x, bl.y, bl.z, 4); hale(g, bl.x, bl.y + 0.05, bl.z, 0.5, 0xffc070, 0.35);
    // dizüstü, telefon, isimlik, kalemlik, kahve
    const lap = new THREE.Group(); lap.position.set(0.15, 0.796, -0.05); lap.rotation.y = 0.25; masa.add(lap);
    kutu(lap, 0.34, 0.015, 0.24, mat(0x2a2c30, 0.35, 0.6), 0, 0.008, 0);
    const ekr = new THREE.Group(); ekr.position.set(0, 0.015, -0.12); ekr.rotation.x = -0.35; lap.add(ekr); kutu(ekr, 0.34, 0.22, 0.008, mat(0x2a2c30, 0.35, 0.6), 0, 0.11, 0);
    golgesiz(duzlem(ekr, 0.31, 0.19, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xdde4f0, emissiveIntensity: 0.8 }), 0, 0.11, 0.005));
    kutu(masa, 0.2, 0.06, 0.18, mat(0x1a1a1a, 0.4), 0.55, 0.825, 0.25); kutu(masa, 0.05, 0.04, 0.18, mat(0x1a1a1a, 0.4), 0.55, 0.875, 0.25);
    tabela(masa, 'AVUKAT', 0.32, 0.07, -0.25, 0.85, 0.43, { zemin: '#2a1a10', yazi: '#d8b860', isik: 0.1, aile: 'Georgia, serif' });
    silindir(masa, 0.04, 0.035, 0.1, mat(0x2a1a10, 0.5), -0.5, 0.85, 0.3, 12); for (let i = 0; i < 3; i++) silindir(masa, 0.004, 0.004, 0.14, mat([0x1a1a1a, 0x2a4aa8, 0xa82a2a][i], 0.4), -0.5 + (i - 1) * 0.012, 0.9, 0.3, 4);
    fincan(masa, -0.1, 0.796, 0.3, 0xf4f0ea, true);
    const [koltuk, kanepe, saat, bitki, sehpa] = await Promise.all([model('ArmChair_01', { boy: 1.0, eksen: 'y' }).catch(() => null), model('Sofa_01', { boy: 2.0, eksen: 'x' }).catch(() => null), model('mantel_clock_01', { boy: 0.3, eksen: 'y' }).catch(() => null), model('potted_plant_02', { boy: 1.4, eksen: 'y' }).catch(() => null), model('coffee_table_round_01', { boy: 0.8, eksen: 'x' }).catch(() => null)]);
    // masa arkasında deri koltuk (sırtı yüksek, kapitone)
    const mk = new THREE.Group(); mk.position.set(1.65, 0, -3.55); mk.rotation.y = -0.1; g.add(mk);
    kutu(mk, 0.7, 0.14, 0.62, deri, 0, 0.5, 0); kutu(mk, 0.68, 0.85, 0.16, deri, 0, 0.98, -0.25); for (const s of [-1, 1]) kutu(mk, 0.12, 0.3, 0.6, deri, s * 0.37, 0.65, 0);
    silindir(mk, 0.03, 0.03, 0.4, mat(0x2a2a2a, 0.4, 0.8), 0, 0.23, 0, 8); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; kutu(mk, 0.3, 0.03, 0.04, mat(0x2a2a2a, 0.4, 0.8), Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15).rotation.y = -a; }
    for (let i = 0; i < 8; i++) golgesiz(kure(mk, 0.012, mat(0x1a0a06, 0.4), -0.24 + (i % 4) * 0.16, 0.8 + Math.floor(i / 4) * 0.25, -0.165));
    if (koltuk) for (const [x, z, ry] of [[0.9, -1.4, 2.7], [2.4, -1.5, -2.8]]) { const k = koltuk.clone(); k.position.set(x, 0, z); k.rotation.y = ry; g.add(k); }
    // ---- sol: kanepe köşesi, sehpa, kilim
    if (kanepe) { kanepe.position.set(-W + 0.9, 0, -1.2); kanepe.rotation.y = Math.PI / 2 - 0.25; g.add(kanepe); }
    if (sehpa) { sehpa.position.set(-W + 2.0, 0, -0.9); g.add(sehpa); }
    const sb = sehpa ? new THREE.Box3().setFromObject(sehpa).max.y : 0.45;
    bardak(g, -W + 1.9, sb, -1.05, 0.6); kagitlar(g, -W + 2.1, sb, -0.75, 2, 19); fincan(g, -W + 2.15, sb, -1.1, 0xf4f0ea, true);
    const kil = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.5), mat(0xffffff, 0.95, 0, { map: kilim([0x7a1e1a, 0xe8d8b8, 0x1a2a4a, 0x3a120e], 5) }))); kil.rotation.x = -Math.PI / 2; kil.position.set(1.3, 0.004, -1.8); g.add(kil);
    silindir(g, 0.15, 0.17, 0.03, pirinc, -W + 0.6, 0.015, 0.2, 16); silindir(g, 0.012, 0.012, 1.5, pirinc, -W + 0.6, 0.77, 0.2, 8);
    const lmb = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.3, 20, 1, true), mat(0xf2e6cc, 0.8, 0, { side: THREE.DoubleSide, emissive: 0xffc880, emissiveIntensity: 0.8 })); lmb.position.set(-W + 0.6, 1.6, 0.2); golgesiz(lmb); g.add(lmb);
    isik(g, 0xffd0a0, 3, -W + 0.7, 1.5, 0.1, 5); hale(g, -W + 0.6, 1.6, 0.2, 0.9, 0xffc070, 0.3);
    // ---- duvarda: diplomalar, tablo, terazi, saat, bitki, koliler
    for (const [y, z] of [[2.2, -2.3], [2.2, -1.5], [1.55, -1.9]]) { const c = cerceve(g, 0.5, 0.38, -W + 0.12, y, z, { ry: Math.PI / 2, tohum: 3, renk: 0x2a1a10 }); c.children[c.children.length - 1].material = mat(0xf2ecd8, 0.8); }
    cerceve(g, 1.1, 0.8, 1.6, 2.2, ARKA + 0.12, { tohum: 2, tur: 'manzara', renk: 0x6a4a1a });
    const terazi = new THREE.Group(); terazi.position.set(2.4, 0.796, -2.95); masa.parent.add(terazi); void terazi;
    const tz = new THREE.Group(); tz.position.set(-0.35, 0.796, -0.3); masa.add(tz);
    silindir(tz, 0.06, 0.07, 0.02, pirinc, 0, 0.01, 0, 14); silindir(tz, 0.008, 0.008, 0.3, pirinc, 0, 0.16, 0, 6); kutu(tz, 0.3, 0.01, 0.01, pirinc, 0, 0.3, 0);
    for (const s of [-1, 1]) { kablo(tz, [[s * 0.15, 0.3, 0], [s * 0.15, 0.2, 0]], 0xc9a24a, 0.002); silindir(tz, 0.05, 0.03, 0.015, pirinc, s * 0.15, 0.19, 0, 14); }
    if (saat) { saat.position.set(KX + KW / 2 - 0.4, 0.32 + raflar * rafH + 0.06, ARKA + 0.32); g.add(saat); }
    if (bitki) { bitki.position.set(3.4, 0, -4.15); g.add(bitki); }
    saksi(g, W - 0.35, PY0, PZ[1] + 0.3, { boy: 0.25, renk: 0xe8e4dc, tohum: 9 });
    for (const [x, z, ry] of [[-0.6, -3.9, 0.2], [-0.15, -3.95, -0.1]]) { kutu(g, 0.42, 0.3, 0.32, mat(0xb8946a, 0.9), x, 0.15, z).rotation.y = ry; golgesiz(kutu(g, 0.3, 0.1, 0.002, mat(0xf2f2ee, 0.9), x, 0.2, z + 0.161)); }
    kutu(g, 0.42, 0.3, 0.32, mat(0xb8946a, 0.9), -0.4, 0.45, -3.92).rotation.y = 0.05;
    // avize (tavan göbeğinden)
    const avize = await model('Chandelier_02', { boy: 0.8, eksen: 'x' }).catch(() => null);
    if (avize) { const b = new THREE.Box3().setFromObject(avize); avize.position.set(0.3, H - 0.06 - b.max.y, -1.4); g.add(avize); }
    isik(g, 0xffe0b8, 5, 0.3, H - 0.8, -1.4, 8); hale(g, 0.3, H - 0.7, -1.4, 1.3, 0xffd8a0, 0.2);
    const gy = new THREE.Vector3(-1.5 - W + 1.5, -3.4, -0.6).normalize();
    for (const z of PZ) pencereHuzmesi(g, [W - 0.05, (PY0 + PY1) / 2, z], PW, PY1 - PY0, gy.toArray(), { sag: [0, 0, 1], uzunluk: 4.5, renk: 0xfff0d8, guc: 0.14 });
    const tozAnim = toz(g, [W - 2, 1.6, (PZ[0] + PZ[1]) / 2], [3, 2.4, 3.6], { sayi: 160, renk: 0xfff0d8, boy: 0.012, guc: 0.8, tohum: 43 });
    return t => { tozAnim(t); huzmeAnim(t); };
  }
};
