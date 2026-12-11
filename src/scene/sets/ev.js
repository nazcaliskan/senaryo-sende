import * as THREE from 'three';
import { manzara as manzaraFoto } from '../varlik.js';
import { mat, kutu, silindir, kure, duzlem, isik, isikli, cam } from './_ortak.js';
import { kilim, kumasMat, manzaraMat, sehir, ekranMat, kitaplar, fincan, bardak, kablo, cerceve, kagitlar, saksi, levha } from './_prosedur.js';
import { pencereHuzmesi, toz, huzmeAnim, kir } from './_sinema.js';

// Modern İstanbul apartman dairesi: salon + açık mutfak. Laminat parke, kırık beyaz duvarlar, balkon kapısı ve
// tül perdeler, dışarıda balkon korkuluğu ve şehir/Boğaz manzarası. Mutfakta ahşap dolaplar, terrazzo tezgâh,
// seramik fayans, buzdolabı, ocakta çaydanlık; ada tezgâhı ve bar tabureleri. Salonda kanepe, sehpa, kilim,
// duvara asılı televizyon, kitaplık, çerçeveler, ayaklı lamba, büyük saksı bitkisi, klima.
// Balkon kapısından giren öğleden sonra güneşi havada görünür (ışık kütlesi + toz zerreleri); süpürgelik dibinde ve
// mutfakta hafif kir/is. Ruh hâli kararınca (gece) manzara gece sürümüne döner, güneş hüzmesi söner ve lambalar yanar.
export default {
  hdri: 'hotel_room',
  bilgi: { sis: [16, 70], isikYon: [-3.2, 6.2, -15] },
  async kur(g, { doku, model }) {
    const [parke, duvar, ahsap, tezgah, fayans] = await Promise.all([
      doku('laminate_floor_02', 0.42, 0.42, { color: 0xd8bfa0 }), doku('painted_plaster_wall', 0.5, 0.5, { color: 0xfff0dc, normalGuc: 0.35 }), doku('kitchen_wood', 0.7, 0.7),
      doku('terrazzo_tiles', 0.6, 0.6, { roughness: 0.4, color: 0xf2eee8 }), doku('floor_tiles_06', 3, 3, { color: 0xeef0ec, roughness: 0.3 })]);
    const W = 10, H = 2.85, ARKA = -4.6, golgesiz = m => { m.userData.golgesiz = true; return m; };
    const beyaz = mat(0xf4f2ee, 0.6), siyahAl = mat(0x1e2024, 0.35, 0.6), celik = mat(0xc4c8cc, 0.3, 0.9), koyuAhsap = mat(0x4a3628, 0.55);

    // ---- kabuk: zemin, tavan, duvarlar (arka duvarda balkon kapısı açıklığı)
    kutu(g, W, 0.1, 9.5, parke, 0, -0.05, -0.4);
    kutu(g, W, 0.12, 9.5, mat(0xf7f5f1, 0.95), 0, H + 0.06, -0.4);
    for (const s of [-1, 1]) kutu(g, 0.2, H, 9.5, duvar, s * (W / 2 + 0.1), H / 2, -0.4);
    const AX0 = -2.4, AX1 = 0.8, AY = 2.42;                      // açıklık
    kutu(g, AX0 + W / 2, H, 0.2, duvar, (-W / 2 + AX0) / 2, H / 2, ARKA - 0.1);
    kutu(g, W / 2 - AX1, H, 0.2, duvar, (AX1 + W / 2) / 2, H / 2, ARKA - 0.1);
    kutu(g, AX1 - AX0, H - AY, 0.2, duvar, (AX0 + AX1) / 2, (H + AY) / 2, ARKA - 0.1);
    // süpürgelik ve tavan kornişi
    for (const s of [-1, 1]) { kutu(g, 0.02, 0.08, 9.5, beyaz, s * (W / 2 - 0.01), 0.04, -0.4); golgesiz(kutu(g, 0.06, 0.05, 9.5, beyaz, s * (W / 2 - 0.03), H - 0.03, -0.4)); }
    for (const [x0, x1] of [[-W / 2, AX0], [AX1, W / 2]]) kutu(g, x1 - x0, 0.08, 0.02, beyaz, (x0 + x1) / 2, 0.04, ARKA + 0.01);
    golgesiz(kutu(g, W, 0.05, 0.06, beyaz, 0, H - 0.03, ARKA + 0.03));
    // gömme spotlar
    for (const [x, z] of [[-3, -3.2], [-3, -1.2], [0, -2.4], [2.8, -3.2], [2.8, -1.0], [0, 0.4]]) { const s = golgesiz(silindir(g, 0.05, 0.05, 0.01, isikli(0xfff0dc, 1.2), x, H - 0.005, z, 16)); s.userData.spot = true; }

    // ---- balkon kapısı: alüminyum doğrama, cam, tül perdeler
    const camM = cam();
    golgesiz(duzlem(g, AX1 - AX0, AY, camM, (AX0 + AX1) / 2, AY / 2, ARKA - 0.08));
    for (const x of [AX0 + 0.03, -0.8, AX1 - 0.03]) kutu(g, 0.06, AY, 0.08, siyahAl, x, AY / 2, ARKA - 0.08);
    for (const y of [0.03, 2.0, AY - 0.03]) kutu(g, AX1 - AX0, 0.05, 0.08, siyahAl, (AX0 + AX1) / 2, y, ARKA - 0.08);
    kutu(g, 0.025, 0.18, 0.04, celik, -0.92, 1.05, ARKA - 0.02);                                    // kapı kolu
    kutu(g, AX1 - AX0 + 0.3, 0.04, 0.2, mat(0xd8d4cc, 0.5), (AX0 + AX1) / 2, 0.01, ARKA - 0.1);          // eşik
    // perde rayı ve tüller (dalgalı düzlem)
    golgesiz(kutu(g, 4.4, 0.03, 0.05, mat(0xe8e6e2, 0.4, 0.5), (AX0 + AX1) / 2, AY + 0.25, ARKA + 0.12));
    const tul = new THREE.MeshStandardMaterial({ color: 0xfbf8f2, roughness: 0.95, transparent: true, opacity: 0.62, side: THREE.DoubleSide, emissive: 0x3a3630, depthWrite: false });
    const perde = (x, gen) => {
      const geo = new THREE.PlaneGeometry(gen, AY + 0.2, 40, 1), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 22) * 0.04 + Math.sin(p.getX(i) * 7) * 0.02);
      geo.computeVertexNormals(); const m = new THREE.Mesh(geo, tul); m.position.set(x, (AY + 0.2) / 2 + 0.02, ARKA + 0.12); m.userData.golgesiz = true; g.add(m); return m;
    };
    const perdeler = [perde(AX0 - 0.05, 0.9), perde(AX1 + 0.1, 0.7)];
    // ---- dışarısı: balkon, korkuluk, saksılar, şehir manzarası
    const dis = new THREE.Group(); g.add(dis);
    kutu(dis, 6, 0.15, 1.6, mat(0xb8b0a4, 0.85), (AX0 + AX1) / 2, -0.08, ARKA - 0.95);
    kutu(dis, 6, 0.06, 0.06, siyahAl, (AX0 + AX1) / 2, 1.0, ARKA - 1.7);
    for (let i = 0; i < 25; i++) kutu(dis, 0.025, 1.0, 0.025, siyahAl, (AX0 + AX1) / 2 - 3 + i * 0.25, 0.5, ARKA - 1.7);
    saksi(dis, -1.9, 0, ARKA - 1.35, { boy: 0.45, tohum: 2 }); saksi(dis, 0.3, 0, ARKA - 1.4, { boy: 0.3, renk: 0x9a5a3a, tohum: 5 });
    // karşı apartmanlar: gerçek fotoğraflar (Poly Haven 'urban_courtyard_02' gündüz, 'hansaplatz' gece; CC0). Fotoğraf
    // gelmezse kodla üretilen şehir manzarası.
    const [fGunduz, fGece] = await Promise.all([manzaraFoto('ev_gunduz'), manzaraFoto('ev_gece')]);
    const gunduz = fGunduz || sehir({ gece: false }); let gece = fGece;   // gece manzarası gerekince üretilir
    const manzara = fGunduz ? new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: gunduz, fog: false }))
      : new THREE.Mesh(new THREE.PlaneGeometry(48, 24), manzaraMat({ gece: false }));
    if (fGunduz) manzara.position.set(-3.4, 3.6, -14); else manzara.position.set(-1, 2.6, -22);
    manzara.userData.golgesiz = true; dis.add(manzara);

    // ---- mutfak (sol duvar boyunca)
    const MX = -W / 2 + 0.1;
    const buzdolabi = new THREE.Group(); buzdolabi.position.set(MX + 0.36, 0, -4.1); g.add(buzdolabi);
    kutu(buzdolabi, 0.7, 1.95, 0.68, mat(0xd0d3d6, 0.28, 0.75), 0, 0.975, 0);
    kutu(buzdolabi, 0.02, 0.6, 0.03, celik, 0.36, 1.25, 0.28, 0); kutu(buzdolabi, 0.02, 0.45, 0.03, celik, 0.36, 0.5, 0.28);
    golgesiz(kutu(buzdolabi, 0.705, 0.006, 0.685, mat(0x202020, 0.6), 0, 0.82, 0));
    // alt dolaplar: kapaklar arasında derz, kulplar
    const Z0 = -3.72, Z1 = -0.6, DOL = 0.6;
    kutu(g, DOL, 0.1, Z1 - Z0, mat(0x2a2622, 0.8), MX + DOL / 2 - 0.04, 0.05, (Z0 + Z1) / 2);   // baza
    for (let z = Z0; z < Z1 - 0.05; z += 0.52) {
      const w = Math.min(0.5, Z1 - z - 0.02);
      kutu(g, DOL, 0.76, w, ahsap, MX + DOL / 2, 0.48, z + w / 2 + 0.01);
      kutu(g, 0.02, 0.012, 0.2, celik, MX + DOL + 0.01, 0.8, z + w / 2 + 0.01);
    }
    kutu(g, DOL + 0.04, 0.04, Z1 - Z0 + 0.02, tezgah, MX + DOL / 2 + 0.01, 0.88, (Z0 + Z1) / 2);
    // fayans (tezgâh ile üst dolap arası)
    golgesiz(duzlem(g, Z1 - Z0 + 0.7, 0.6, fayans, MX + 0.005, 1.2, (Z0 + Z1) / 2 + 0.1, 0, Math.PI / 2));
    // üst dolaplar (davlumbaz için boşluk)
    const OCAK = -2.4;
    for (let z = Z0 + 0.6; z < Z1 - 0.05; z += 0.52) {
      if (Math.abs(z + 0.25 - OCAK) < 0.45) continue;
      kutu(g, 0.34, 0.72, 0.5, ahsap, MX + 0.17, 1.88, z + 0.26); kutu(g, 0.012, 0.16, 0.02, celik, MX + 0.345, 1.6, z + 0.45);
    }
    golgesiz(kutu(g, 0.02, 0.02, Z1 - Z0 - 0.7, isikli(0xffe2b8, 2.2), MX + 0.3, 1.51, (Z0 + 0.6 + Z1) / 2));   // dolap altı LED
    const ledIsik = isik(g, 0xffd8a8, 1.2, MX + 0.4, 1.4, -1.6, 3.5);
    // ocak, fırın, davlumbaz
    golgesiz(kutu(g, 0.5, 0.008, 0.58, mat(0x0a0a0c, 0.08, 0.2), MX + 0.32, 0.904, OCAK));
    for (const [dx, dz] of [[-0.11, -0.13], [0.11, -0.13], [-0.11, 0.13], [0.11, 0.13]]) golgesiz(silindir(g, 0.08, 0.08, 0.002, mat(0x2a2a2e, 0.3), MX + 0.32 + dx, 0.909, OCAK + dz, 24));
    kutu(g, 0.02, 0.5, 0.56, mat(0x101012, 0.1, 0.3), MX + DOL + 0.01, 0.48, OCAK); kutu(g, 0.03, 0.02, 0.4, celik, MX + DOL + 0.04, 0.7, OCAK);
    kutu(g, 0.45, 0.12, 0.6, celik, MX + 0.24, 1.94, OCAK); kutu(g, 0.22, 0.75, 0.26, celik, MX + 0.12, 2.42, OCAK);
    // çaydanlık (iki katlı) ocakta
    const cay = new THREE.Group(); cay.position.set(MX + 0.21, 0.91, OCAK - 0.13); g.add(cay);
    silindir(cay, 0.09, 0.1, 0.17, celik, 0, 0.085, 0, 24); silindir(cay, 0.065, 0.075, 0.13, celik, 0, 0.24, 0, 24); kure(cay, 0.02, mat(0x111111, 0.4), 0, 0.32, 0);
    const kulp = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.008, 6, 16, Math.PI), mat(0x111111, 0.4)); kulp.position.set(0, 0.17, 0); kulp.rotation.y = Math.PI / 2; cay.add(kulp);
    // eviye ve batarya
    golgesiz(kutu(g, 0.42, 0.01, 0.55, mat(0x8a8e92, 0.25, 0.9), MX + 0.33, 0.902, -1.3));
    kablo(g, [[MX + 0.08, 0.9, -1.3], [MX + 0.08, 1.2, -1.3], [MX + 0.2, 1.24, -1.3], [MX + 0.3, 1.12, -1.3]], 0xc8ccd0, 0.012);
    // tezgâh üstü: kesme tahtası, meyve kâsesi, kavanozlar, kettle, yağ şişeleri
    kutu(g, 0.32, 0.02, 0.22, mat(0xb88a5a, 0.6), MX + 0.32, 0.91, -0.85, 0.2);
    const kase = silindir(g, 0.14, 0.08, 0.07, mat(0x2f4f5a, 0.4), MX + 0.32, 0.935, -3.15, 24); void kase;
    for (const [dx, dz, c] of [[0, 0, 0xe8a030], [0.06, 0.04, 0xc83a2a], [-0.05, 0.05, 0xe8a030], [0.02, -0.06, 0x8ab040]]) kure(g, 0.045, mat(c, 0.5), MX + 0.32 + dx, 0.99, -3.15 + dz);
    for (let i = 0; i < 3; i++) { silindir(g, 0.045, 0.045, 0.16, mat(0xe8f0f0, 0.1, 0, { transparent: true, opacity: 0.45 }), MX + 0.12, 0.98, -0.78 - i * 0.12, 16); silindir(g, 0.047, 0.047, 0.03, mat(0x6a4a2a, 0.5), MX + 0.12, 1.07, -0.78 - i * 0.12, 16); }
    silindir(g, 0.07, 0.08, 0.2, mat(0x202226, 0.3, 0.5), MX + 0.35, 1.0, -1.85, 20);
    for (const [dz, c] of [[0, 0x5a6a20], [0.07, 0x8a6a20]]) { silindir(g, 0.03, 0.03, 0.24, mat(c, 0.1, 0, { transparent: true, opacity: 0.8 }), MX + 0.14, 1.02, -2.9 + dz, 12); silindir(g, 0.012, 0.012, 0.05, mat(0x111111), MX + 0.14, 1.16, -2.9 + dz, 8); }
    // ada tezgâh ve bar tabureleri
    const ADA = new THREE.Group(); ADA.position.set(-2.75, 0, -2.5); g.add(ADA);
    kutu(ADA, 0.8, 0.86, 1.6, ahsap, 0, 0.43, 0); kutu(ADA, 1.0, 0.04, 1.75, tezgah, 0.08, 0.88, 0);
    for (const dz of [-0.4, 0.4]) {
      const t = new THREE.Group(); t.position.set(0.85, 0, dz); ADA.add(t);
      silindir(t, 0.19, 0.17, 0.05, mat(0x3a3a3c, 0.6), 0, 0.68, 0, 20); silindir(t, 0.025, 0.025, 0.62, siyahAl, 0, 0.35, 0, 8);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.01, 6, 20), siyahAl); ring.rotation.x = Math.PI / 2; ring.position.y = 0.25; t.add(ring);
      silindir(t, 0.18, 0.2, 0.02, siyahAl, 0, 0.01, 0, 20);
    }
    // adada dizüstü bilgisayar, kupalar, kâğıtlar
    const lap = new THREE.Group(); lap.position.set(0.05, 0.9, -0.35); lap.rotation.y = -Math.PI / 2 + 0.25; ADA.add(lap);
    kutu(lap, 0.34, 0.015, 0.24, mat(0xb8bcc2, 0.35, 0.8), 0, 0.008, 0);
    const ekr = new THREE.Group(); ekr.position.set(0, 0.015, -0.12); ekr.rotation.x = -0.32; lap.add(ekr);
    kutu(ekr, 0.34, 0.22, 0.008, mat(0xb8bcc2, 0.35, 0.8), 0, 0.11, 0); const lc = golgesiz(levha(ekr, 0.31, 0.19, ekranMat('mesaj', 3, 0.9), 0, 0.11, 0.005)); void lc;
    fincan(ADA, 0.25, 0.9, 0.35, 0xe8e2d8, false); fincan(ADA, -0.15, 0.9, 0.55, 0x2a4a5a, false); kagitlar(ADA, 0.1, 0.9, 0.1, 3, 5);
    const vazo = await model('ceramic_vase_01', { boy: 0.3, eksen: 'y' }).catch(() => null);
    if (vazo) { vazo.position.set(-0.1, 0.9, -0.05); ADA.add(vazo); }
    // ada üstü sarkıt lambalar
    const sarkit = await model('modern_ceiling_lamp_01', { boy: 0.45, eksen: 'y' }).catch(() => null);
    const sarkitIsik = [];
    for (const dz of [-0.45, 0.45]) {
      if (sarkit) { const s = sarkit.clone(); const b = new THREE.Box3().setFromObject(s); s.position.set(-2.7, H - (b.max.y - b.min.y) - 0.25, -2.5 + dz); g.add(s); s.traverse(m => { if (m.isMesh) m.castShadow = false; }); }
      golgesiz(silindir(g, 0.003, 0.003, 0.3, siyahAl, -2.7, H - 0.15, -2.5 + dz, 4));
      golgesiz(kure(g, 0.05, isikli(0xffd8a0, 3), -2.7, H - 0.62, -2.5 + dz));
      sarkitIsik.push(isik(g, 0xffcf98, 1.5, -2.7, H - 0.75, -2.5 + dz, 5));
    }
    // duvar saati
    const saat = await model('wall_clock', { boy: 0.38, eksen: 'y' }).catch(() => null);
    if (saat) { saat.position.set(-3.2, 2.1, ARKA + 0.04); g.add(saat); }

    // ---- salon (sağ taraf)
    const [kanepe, sehpa, yastik, bitki, puf] = await Promise.all([
      model('sofa_02', { boy: 2.3, eksen: 'x' }).catch(() => null), model('modern_coffee_table_01', { boy: 0.9, eksen: 'x' }).catch(() => null),
      model('throw_pillows_01', { boy: 1.0, eksen: 'x' }).catch(() => null), model('pachira_aquatica_01', { boy: 1.9, eksen: 'y' }).catch(() => null),
      model('Ottoman_01', { boy: 0.55, eksen: 'x' }).catch(() => null)]);
    if (kanepe) { kanepe.position.set(2.9, 0, -3.95); g.add(kanepe); }
    if (yastik) { yastik.position.set(2.9, 0.42, -4.05); g.add(yastik); }
    levha(g, 2.9, 1.9, mat(0xffffff, 0.95, 0, { map: kilim([0x7a3a2c, 0xe6d6b8, 0x2e4058, 0x3a2a20], 9) }), 2.9, 0.008, -2.75, -Math.PI / 2).userData.golgesiz = true;
    if (sehpa) { sehpa.position.set(2.9, 0, -2.75); g.add(sehpa); }
    levha(g, 3.4, 2.3, mat(0xffffff, 0.98, 0, { map: kilim([0x6e747a, 0xa8a49a, 0x3e4650, 0x4e545a], 21) }), -0.4, 0.006, -1.0, -Math.PI / 2).userData.golgesiz = true;   // salon ortasında açık renk halı
    const sb = sehpa ? new THREE.Box3().setFromObject(sehpa).max.y : 0.4;
    fincan(g, 2.6, sb, -2.65, 0xf2eee6); fincan(g, 3.1, sb, -2.85, 0xf2eee6); bardak(g, 3.35, sb, -2.6, 0.5);
    kitaplar(g, 2.45, sb, -2.95, 0.12, { tohum: 4, ry: Math.PI / 2, derinlik: 0.16, yatik: false });
    kutu(g, 0.05, 0.02, 0.16, mat(0x161616, 0.4), 3.2, sb + 0.01, -2.45, 0.4);                        // kumanda
    if (puf) { puf.position.set(4.1, 0, -2.0); g.add(puf); }
    if (bitki) { bitki.position.set(4.55, 0, -4.2); g.add(bitki); }
    // battaniye (kanepe koluna atılmış)
    kutu(g, 0.5, 0.05, 0.7, kumasMat(0xb8784a), 4.05, 0.62, -3.85, 0.1);
    // ayaklı lamba (kavisli)
    const lamba = new THREE.Group(); lamba.position.set(1.35, 0, -4.15); g.add(lamba);
    silindir(lamba, 0.16, 0.18, 0.03, mat(0x2a2a2c, 0.3, 0.5), 0, 0.015, 0, 24);
    kablo(lamba, [[0, 0.02, 0], [0, 1.2, 0.02], [0.15, 1.85, 0.25], [0.5, 1.95, 0.6], [0.75, 1.75, 0.85]], 0x2a2a2c, 0.012);
    const abajur = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x1e1e20, 0.4, 0.5, { side: THREE.DoubleSide })); abajur.position.set(0.75, 1.72, 0.85); lamba.add(abajur);
    golgesiz(kure(lamba, 0.05, isikli(0xffd8a0, 4), 0.75, 1.66, 0.85));
    const lambaIsik = isik(lamba, 0xffc888, 2, 0.75, 1.55, 0.85, 5);
    // duvara asılı televizyon ve TV ünitesi (sağ duvar)
    const TVX = W / 2 - 0.02;
    kutu(g, 0.42, 0.42, 2.0, koyuAhsap, TVX - 0.21, 0.26, -1.4); kutu(g, 0.38, 0.04, 2.0, mat(0x2a2a2a, 0.9), TVX - 0.21, 0.03, -1.4);
    for (const dz of [-0.5, 0.5]) kutu(g, 0.01, 0.3, 0.9, mat(0x5a4232, 0.5), TVX - 0.425, 0.26, -1.4 + dz);
    kutu(g, 0.05, 0.74, 1.3, mat(0x0c0c0e, 0.3), TVX - 0.03, 1.45, -1.4);
    const tvEkran = golgesiz(levha(g, 1.26, 0.7, ekranMat('tv', 1, 1.0), TVX - 0.06, 1.45, -1.4, 0, -Math.PI / 2));
    kablo(g, [[TVX - 0.04, 1.08, -1.25], [TVX - 0.03, 0.8, -1.22], [TVX - 0.03, 0.5, -1.2]], 0x111111, 0.005);
    // TV ünitesinde kitaplar, saksı, modem
    kitaplar(g, TVX - 0.3, 0.47, -2.3, 0.35, { tohum: 7, ry: -Math.PI / 2, derinlik: 0.18 });
    saksi(g, TVX - 0.22, 0.47, -0.65, { boy: 0.22, renk: 0xe8e4dc, tohum: 8 });
    kutu(g, 0.12, 0.03, 0.18, mat(0xf2f2f2, 0.4), TVX - 0.22, 0.485, -0.95); golgesiz(kure(g, 0.006, isikli(0x40ff80, 3), TVX - 0.29, 0.5, -0.92));
    // duvar rafı: kitaplar (sağ duvar, TV'nin arkası tarafı)
    for (const y of [1.35, 1.75]) { kutu(g, 0.24, 0.03, 0.9, mat(0xefece6, 0.6), TVX - 0.12, y, -3.3); kitaplar(g, TVX - 0.13, y + 0.015, -2.9, 0.7, { tohum: Math.round(y * 10), ry: Math.PI / 2, derinlik: 0.18 }); }
    // çerçeveler (kanepenin üstünde galeri duvarı)
    cerceve(g, 0.62, 0.8, 2.35, 1.62, ARKA + 0.01, { tohum: 2 }); cerceve(g, 0.5, 0.36, 3.25, 1.82, ARKA + 0.01, { tohum: 5, tur: 'manzara', renk: 0xc8a878 });
    cerceve(g, 0.5, 0.36, 3.25, 1.38, ARKA + 0.01, { tohum: 7, renk: 0xf2f2f2 }); cerceve(g, 0.42, 0.56, 4.05, 1.6, ARKA + 0.01, { tohum: 3, paspartu: false });
    // klima (sağ duvar üstü), priz ve anahtar
    const klima = new THREE.Group(); klima.position.set(TVX - 0.13, 2.45, -0.2); g.add(klima);
    kutu(klima, 0.24, 0.3, 0.95, mat(0xf6f6f4, 0.35), 0, 0, 0); golgesiz(kutu(klima, 0.01, 0.03, 0.85, mat(0x9a9a9a, 0.5), -0.12, -0.12, 0)); golgesiz(kure(klima, 0.008, isikli(0x60c0ff, 3), -0.125, -0.05, 0.4));
    for (const [x, y, z, ry] of [[-W / 2 + 0.11, 1.05, 0.6, Math.PI / 2], [1.6, 0.3, ARKA + 0.01, 0], [W / 2 - 0.11, 1.05, 0.4, -Math.PI / 2]]) kutu(g, 0.08, 0.08, 0.012, mat(0xf8f8f6, 0.4), x, y, z, ry);
    // pencere dibinde petek (kalorifer)
    const petek = new THREE.Group(); petek.position.set(-3.9, 0.2, ARKA + 0.1); g.add(petek);
    for (let i = 0; i < 12; i++) kutu(petek, 0.06, 0.55, 0.08, mat(0xf2f2f0, 0.45), -0.36 + i * 0.065, 0.28, 0);
    void kagitlar;

    // ---- güneş hüzmesi ve toz (ışık yönü: bilgi.isikYon'un tersi), hafif yaşanmışlık izleri
    const gy = new THREE.Vector3(3.2, -6.2, 15).normalize();
    const huz = pencereHuzmesi(g, [(AX0 + AX1) / 2, AY / 2 + 0.05, ARKA - 0.05], AX1 - AX0 - 0.1, AY - 0.1, gy.toArray(), { uzunluk: 5.5, renk: 0xffe2b0, guc: 0.16 });
    const tozAnim = toz(g, [-0.4, 1.0, -2.6], [3.2, 1.9, 3.2], { sayi: 220, renk: 0xffe8c0, boy: 0.014, guc: 0.9 });
    for (const [x, z, ry, w] of [[0, ARKA + 0.012, 0, W], [-W / 2 + 0.012, -0.4, Math.PI / 2, 9.5], [W / 2 - 0.012, -0.4, -Math.PI / 2, 9.5]]) kir(g, 'dip', w, 0.35, x, 0.25, z, { ry, renk: 0x3a3028, guc: 0.25, tohum: 3 });
    kir(g, 'is', 0.9, 0.7, MX + 0.012, 2.4, OCAK, { ry: Math.PI / 2, renk: 0x2a2420, guc: 0.3, tohum: 5 });                            // davlumbaz arkası
    kir(g, 'leke', 1.2, 1.0, -2.0, 0.003, -1.6, { rx: -Math.PI / 2, renk: 0x3a2a1a, guc: 0.18, tohum: 7 });                            // yürüme izi

    // ---- ışıklar
    const pencereIsik = isik(g, 0xe4ecff, 5, (AX0 + AX1) / 2, 1.8, ARKA + 0.6, 9);                // gökyüzünden dolan ışık
    const tavan = isik(g, 0xfff0dc, 0.6, 1.5, H - 0.6, -1.5, 7);
    const spotlar = []; g.traverse(m => { if (m.userData && m.userData.spot) spotlar.push(m); });
    let geceMi = null;
    return (t, m) => {
      const c = new THREE.Color(m.bg), l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11, karanlik = l < 0.12;
      if (karanlik !== geceMi) {
        geceMi = karanlik; manzara.material.map = karanlik ? (gece = gece || sehir({ gece: true })) : gunduz; manzara.material.color.setScalar(fGunduz ? (karanlik ? 0.9 : 0.78) : (karanlik ? 1.2 : 1)); manzara.material.needsUpdate = true;
        pencereIsik.intensity = karanlik ? 0.4 : 5; lambaIsik.intensity = karanlik ? 4 : 1.2; tavan.intensity = karanlik ? 2.5 : 0.6; ledIsik.intensity = karanlik ? 2 : 1.2;
        sarkitIsik.forEach(s => { s.intensity = karanlik ? 3 : 1.2; }); spotlar.forEach(s => { s.material.emissiveIntensity = karanlik ? 2.4 : 1.0; });
        tul.emissive.setHex(karanlik ? 0x0a0c12 : 0x3a3630); huz.visible = !karanlik;
      }
      if (!geceMi) tozAnim(t); huzmeAnim(t);
      perdeler.forEach((p, i) => { p.rotation.y = Math.sin(t * 0.6 + i) * 0.03; });
      tvEkran.material.emissiveIntensity = 0.95 + Math.sin(t * 2.3) * 0.05 + Math.sin(t * 7.1) * 0.03;
    };
  }
};
