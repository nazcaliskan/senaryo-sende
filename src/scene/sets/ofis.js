import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli, cam } from './_ortak.js';
import { manzaraMat, sehir, ekranMat, kitaplar, fincan, bardak, kablo, cerceve, kagitlar, saksi, kumasMat, levha } from './_prosedur.js';
import { rnd } from '../prims.js';
import { pencereHuzmesi, toz, huzmeAnim, kir } from './_sinema.js';

// Açık ofis (Levent/Maslak'ta bir plaza katı): cilalı beton zemin, açık tavan (havalandırma kanalları, sarkıt LED
// lineer armatürler), boydan boya cam cephe ve şehir manzarası. Solda dörtlü çalışma masası adaları (monitörler,
// klavyeler, kupalar, kablolar, yapışkan notlar), sağda cam duvarlı toplantı odası (buzlu bant, masa, ekranda grafik),
// sağ önde kahve köşesi (tezgâh, kahve makinesi, su sebili, kupalar), beyaz tahta, saksı bitkileri.
// Cam cepheden giren güneş havada hüzme ve toz olarak görünür; cilalı zemin yansıma probuyla ortamı yansıtır;
// masa altlarında ve duvar diplerinde hafif aşınma. Gece ruh hâlinde manzara gece sürümüne döner, hüzme söner.

const siyah = mat(0x1a1b1e, 0.4, 0.3), krom = mat(0xb8bcc2, 0.25, 0.9);
function sandalye(g, x, z, ry = 0, renk = 0x2a2c30) {
  const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = ry; g.add(s);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const k = kutu(s, 0.3, 0.03, 0.04, siyah, Math.cos(a) * 0.15, 0.07, Math.sin(a) * 0.15); k.rotation.y = -a; kure(s, 0.025, siyah, Math.cos(a) * 0.3, 0.025, Math.sin(a) * 0.3); }
  silindir(s, 0.025, 0.025, 0.36, krom, 0, 0.26, 0, 10);
  const kum = kumasMat(renk);
  kutu(s, 0.48, 0.07, 0.46, kum, 0, 0.47, 0);
  const sirt = kutu(s, 0.44, 0.52, 0.05, kum, 0, 0.8, -0.24); sirt.rotation.x = -0.12;
  kutu(s, 0.05, 0.3, 0.04, siyah, 0, 0.56, -0.24);
  for (const sx of [-1, 1]) { kutu(s, 0.04, 0.2, 0.04, siyah, sx * 0.24, 0.6, -0.02); kutu(s, 0.05, 0.03, 0.26, siyah, sx * 0.24, 0.71, 0.02); }
  return s;
}
function monitor(g, x, y, z, ry, tur, tohum) {
  const m = new THREE.Group(); m.position.set(x, y, z); m.rotation.y = ry; g.add(m);
  silindir(m, 0.1, 0.11, 0.012, siyah, 0, 0.006, 0, 20); kutu(m, 0.04, 0.3, 0.03, siyah, 0, 0.16, -0.03);
  kutu(m, 0.62, 0.37, 0.025, mat(0x111214, 0.3), 0, 0.42, 0);
  const e = levha(m, 0.6, 0.35, ekranMat(tur, tohum, 0.9), 0, 0.42, 0.0135); e.userData.golgesiz = true;
  return m;
}

export default {
  hdri: 'unfinished_office',
  bilgi: { sis: [18, 80], isikYon: [-7, 6.5, -15] },
  async kur(g, { doku, model }) {
    const [zemin, duvar, hali] = await Promise.all([
      doku('terrazzo_tiles', 0.7, 0.7, { roughness: 0.38, color: 0xb4c0cc }), doku('white_plaster_02', 0.4, 0.4, { color: 0xf0f0ee }),
      doku('dirty_carpet', 0.5, 0.5, { color: 0xd0d8e4 })]);
    const r = rnd(41), W = 12, H = 3.1, ARKA = -5, golgesiz = m => { m.userData.golgesiz = true; return m; };
    const beyazMasa = mat(0xf2f2f0, 0.35), alu = mat(0x2a2c30, 0.35, 0.7);

    // ---- kabuk
    kutu(g, W, 0.1, 11, zemin, 0, -0.05, -0.5);
    kutu(g, W, 0.15, 11, mat(0x3a3c40, 0.9), 0, H + 0.6, -0.5);                                      // açık tavan (koyu)
    for (const s of [-1, 1]) kutu(g, 0.2, H + 0.6, 11, duvar, s * (W / 2 + 0.1), (H + 0.6) / 2, -0.5);
    // cam cephe (sol yarı): ince alüminyum kayıtlar
    const CX0 = -W / 2, CX1 = 0.4;
    kutu(g, W / 2 - CX1, H + 0.6, 0.2, duvar, (CX1 + W / 2) / 2, (H + 0.6) / 2, ARKA - 0.1);
    kutu(g, CX1 - CX0, 0.15, 0.25, mat(0x6a6c70, 0.6), (CX0 + CX1) / 2, 0.075, ARKA - 0.1);
    golgesiz(duzlem(g, CX1 - CX0, H + 0.45, cam(), (CX0 + CX1) / 2, (H + 0.75) / 2, ARKA - 0.1));
    for (let x = CX0 + 0.05; x <= CX1; x += 1.6) kutu(g, 0.06, H + 0.45, 0.12, alu, x, (H + 0.75) / 2, ARKA - 0.1);
    kutu(g, CX1 - CX0, 0.06, 0.12, alu, (CX0 + CX1) / 2, 2.4, ARKA - 0.1);
    // dışarıda şehir
    const gunduz = sehir({ gece: false, tohum: 23 }); let gece = null;
    const manzara = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(64, 32), manzaraMat({ gece: false, tohum: 23 }))); manzara.position.set(-4, 0.5, -28); g.add(manzara);
    // tavan: havalandırma kanalları ve lineer LED armatürler
    for (const z of [-3.6, 0.2]) { const k = golgesiz(silindir(g, 0.22, 0.22, W, mat(0xb8bcc0, 0.4, 0.8), 0, H + 0.3, z, 20)); k.rotation.z = Math.PI / 2; }
    const armatur = [];
    for (const [x, z] of [[-4, -2.8], [-4, -1.0], [-1, -2.0], [-1, 0.4], [3.2, -3.9]]) {
      golgesiz(kutu(g, 1.8, 0.06, 0.1, mat(0x1e1e20, 0.4, 0.5), x, H - 0.05, z));
      armatur.push(golgesiz(kutu(g, 1.76, 0.008, 0.07, isikli(0xf4f8ff, 2.2), x, H - 0.085, z)));
      for (const dx of [-0.8, 0.8]) golgesiz(silindir(g, 0.003, 0.003, 0.7, siyah, x + dx, H + 0.3, z, 4));
    }
    for (const [x, z] of [[-4, -1.9], [-1, -0.8]]) isik(g, 0xf0f4ff, 6, x, H - 0.4, z, 8);

    // ---- çalışma adaları (sol)
    const ada = (cx, cz) => {
      const A = new THREE.Group(); A.position.set(cx, 0, cz); g.add(A);
      kutu(A, 3.2, 0.035, 1.6, beyazMasa, 0, 0.74, 0);
      for (const sx of [-1.55, 0, 1.55]) for (const sz of [-0.75, 0.75]) kutu(A, 0.05, 0.72, 0.05, alu, sx, 0.36, sz);
      kutu(A, 3.2, 0.38, 0.025, kumasMat(0x5a6a7a), 0, 0.95, 0);                                       // ses perdesi (paravan)
      for (let i = 0; i < 4; i++) {
        const sx = i % 2 ? 0.78 : -0.78, ön = i < 2 ? 1 : -1, tur = ['kod', 'tablo', 'grafik', 'mesaj'][(i + Math.floor(cx)) & 3];
        monitor(A, sx, 0.757, ön * 0.2, ön > 0 ? 0 : Math.PI, tur, i + cz * 3);
        kutu(A, 0.42, 0.018, 0.13, mat(0x2a2a2c, 0.5), sx, 0.767, ön * 0.47);                                // klavye
        kutu(A, 0.06, 0.02, 0.1, mat(0x2a2a2c, 0.4), sx + 0.32, 0.767, ön * 0.48);                           // fare
        if (r() < 0.8) fincan(A, sx - 0.42, 0.757, ön * 0.4, [0xf2eee6, 0x3a6a8a, 0xc8503a, 0x2a2a2a][i], false);
        if (r() < 0.6) kagitlar(A, sx + 0.1, 0.757, ön * 0.62, 3, i + 9);
        for (let k = 0; k < 3; k++) golgesiz(kutu(A, 0.06, 0.06, 0.002, mat([0xffe066, 0xff9ab0, 0x9ae0ff][k], 0.9), sx - 0.45 + k * 0.08 + (k === 1 ? 0.02 : 0), 1.0 + (k % 2) * 0.07, ön * 0.0135, ön > 0 ? 0 : Math.PI));   // yapışkan notlar
        sandalye(A, sx + (r() - 0.5) * 0.2, ön * (1.0 + r() * 0.15), (ön > 0 ? Math.PI : 0) + (r() - 0.5) * 0.6, [0x2a2c30, 0x3a4a5a][i & 1]);
        kablo(A, [[sx, 0.76, ön * 0.12], [sx + 0.1, 0.5, ön * 0.05], [sx + 0.05, 0.12, ön * 0.04], [sx + 0.4, 0.01, ön * 0.25]], 0x111111, 0.006);
      }
      kitaplar(A, -0.3, 0.757, 0.02, 0.25, { tohum: Math.round(cx * 7), derinlik: 0.22, yatik: true });
      saksi(A, 1.4, 0.757, 0.0, { boy: 0.2, renk: 0xe8e6e0, tohum: Math.round(cz * 5) });
      return A;
    };
    ada(-4.0, -2.0);
    const notlar = await model('office_notepads', { boy: 0.25, eksen: 'x' }).catch(() => null);
    if (notlar) { notlar.position.set(-2.8, 0.757, -1.6); g.add(notlar); }
    const lamba = await model('desk_lamp_arm_01', { boy: 0.5, eksen: 'y' }).catch(() => null);
    if (lamba) { lamba.position.set(-5.4, 0.757, -2.2); lamba.rotation.y = 0.8; g.add(lamba); }

    // ---- toplantı odası (sağ arka): cam duvarlar, buzlu bant, masa, ekran
    const TX0 = 0.9, TZ = -2.7;
    const camD = cam(), buzlu = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.6, transparent: true, opacity: 0.55, depthWrite: false });
    golgesiz(duzlem(g, W / 2 - TX0, H, camD, (TX0 + W / 2) / 2, H / 2, TZ));
    golgesiz(duzlem(g, TZ - ARKA, H, camD, TX0, H / 2, (TZ + ARKA) / 2, 0, Math.PI / 2));
    golgesiz(duzlem(g, W / 2 - TX0, 0.3, buzlu, (TX0 + W / 2) / 2, 1.25, TZ + 0.005)); golgesiz(duzlem(g, TZ - ARKA, 0.3, buzlu, TX0 + 0.005, 1.25, (TZ + ARKA) / 2, 0, Math.PI / 2));
    for (const x of [TX0, 2.5, 4.1, W / 2 - 0.05]) kutu(g, 0.05, H, 0.05, alu, x, H / 2, TZ);
    kutu(g, W / 2 - TX0, 0.08, 0.06, alu, (TX0 + W / 2) / 2, H - 0.04, TZ); kutu(g, W / 2 - TX0, 0.04, 0.06, alu, (TX0 + W / 2) / 2, 0.02, TZ);
    kutu(g, 0.05, H, 0.05, alu, TX0, H / 2, ARKA + 0.03); kutu(g, 0.03, 0.5, 0.03, krom, 2.42, 1.05, TZ + 0.04);          // kapı kolu
    // içi
    duzlem(g, W / 2 - TX0 - 0.1, TZ - ARKA - 0.1, hali, (TX0 + W / 2) / 2, 0.006, (TZ + ARKA) / 2, -Math.PI / 2).userData.golgesiz = true;
    kutu(g, 2.6, 0.05, 1.05, mat(0x6a4a34, 0.45), 3.4, 0.74, -3.9); for (const sx of [-0.9, 0.9]) kutu(g, 0.08, 0.72, 0.6, alu, 3.4 + sx, 0.36, -3.9);
    for (const sx of [-0.85, 0, 0.85]) { sandalye(g, 3.4 + sx, -3.15, Math.PI, 0x6a2a2a); sandalye(g, 3.4 + sx, -4.65, 0, 0x6a2a2a); }
    kutu(g, 1.5, 0.86, 0.05, mat(0x0c0c0e, 0.3), 3.4, 1.65, ARKA + 0.03);
    golgesiz(levha(g, 1.44, 0.8, ekranMat('grafik', 4, 1.0), 3.4, 1.65, ARKA + 0.06));
    kagitlar(g, 3.0, 0.765, -3.8, 3, 21); bardak(g, 2.6, 0.765, -3.6, 0.7); bardak(g, 4.1, 0.765, -4.1, 0.4); fincan(g, 3.8, 0.765, -3.7, 0xf2eee6, true);
    const lap = new THREE.Group(); lap.position.set(3.4, 0.765, -3.6); g.add(lap);
    kutu(lap, 0.34, 0.015, 0.24, mat(0xa8acb2, 0.35, 0.8), 0, 0.008, 0);
    const ekr = new THREE.Group(); ekr.position.set(0, 0.015, -0.12); ekr.rotation.x = -0.3; lap.add(ekr);
    kutu(ekr, 0.34, 0.22, 0.008, mat(0xa8acb2, 0.35, 0.8), 0, 0.11, 0); golgesiz(levha(ekr, 0.31, 0.19, ekranMat('grafik', 6, 0.9), 0, 0.11, 0.005));
    kablo(g, [[3.4, 0.77, -3.75], [3.6, 0.76, -3.9], [3.5, 0.5, -3.95], [3.6, 0.01, -4.0]], 0x1a1a1a, 0.005);

    // ortada halıfleks bölge (çalışma alanını ayırır)
    duzlem(g, 5.5, 3.6, hali, -0.6, 0.005, -1.0, -Math.PI / 2).userData.golgesiz = true;
    // ---- cam cephe önünde alçak dolap (kitaplar, klasörler, bitkiler)
    kutu(g, 5.6, 0.62, 0.42, mat(0xe8e6e2, 0.45), -3.0, 0.31, ARKA + 0.32);
    for (let x = -5.7; x < -0.3; x += 0.7) kutu(g, 0.005, 0.56, 0.4, mat(0xc8c6c2, 0.5), x, 0.31, ARKA + 0.53);
    kitaplar(g, -5.6, 0.62, ARKA + 0.32, 0.8, { tohum: 3, derinlik: 0.26 }); kitaplar(g, -2.2, 0.62, ARKA + 0.32, 0.5, { tohum: 8, derinlik: 0.26 });
    for (let i = 0; i < 5; i++) kutu(g, 0.07, 0.3, 0.25, mat([0x2a5a9a, 0xc83a3a, 0x2a2a2a, 0xe8c040, 0x2a5a9a][i], 0.5), -4.2 + i * 0.08, 0.77, ARKA + 0.32);
    saksi(g, -1.0, 0.62, ARKA + 0.32, { boy: 0.3, renk: 0x2a2a2a, tohum: 12 }); saksi(g, -3.4, 0.62, ARKA + 0.32, { boy: 0.25, renk: 0xe8e6e0, tohum: 13 });
    bardak(g, -2.8, 0.62, ARKA + 0.3, 0.3);

    // ---- beyaz tahta (sol duvar)
    const tahta = document.createElement('canvas'); tahta.width = 512; tahta.height = 320; const k = tahta.getContext('2d');
    k.fillStyle = '#f8f8f6'; k.fillRect(0, 0, 512, 320); k.strokeStyle = '#2a4aa0'; k.lineWidth = 3; k.font = '26px "Comic Sans MS", cursive'; k.fillStyle = '#2a4aa0';
    k.fillText('Q3 hedefler', 24, 42); k.beginPath(); k.moveTo(24, 50); k.lineTo(190, 50); k.stroke();
    ['• lansman 15 Ekim', '• müşteri anketi', '• yeni sürüm?'].forEach((s, i) => k.fillText(s, 30, 92 + i * 36));
    k.strokeStyle = '#c83a3a'; k.beginPath(); k.arc(390, 120, 60, 0, 7); k.stroke(); k.beginPath(); k.moveTo(330, 200); k.lineTo(460, 270); k.stroke();
    for (let i = 0; i < 6; i++) { k.fillStyle = ['#ffe066', '#ff9ab0', '#9ae0ff'][i % 3]; k.fillRect(270 + (i % 3) * 70, 220 + Math.floor(i / 3) * 50, 56, 40); }
    const tt = new THREE.CanvasTexture(tahta); tt.colorSpace = THREE.SRGBColorSpace;
    const th = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.25), new THREE.MeshStandardMaterial({ map: tt, roughness: 0.25 })); th.position.set(-W / 2 + 0.03, 1.55, 0.3); th.rotation.y = Math.PI / 2; g.add(th);
    kutu(g, 0.03, 1.3, 2.05, alu, -W / 2 + 0.015, 1.55, 0.3); kutu(g, 0.08, 0.02, 1.0, alu, -W / 2 + 0.05, 0.92, 0.3);

    // ---- kahve köşesi (sağ ön, sağ duvar)
    const KX = W / 2 - 0.02;
    kutu(g, 0.62, 0.88, 2.4, mat(0x2e3238, 0.5), KX - 0.31, 0.44, -0.6);
    kutu(g, 0.66, 0.04, 2.44, mat(0xe8e6e2, 0.3), KX - 0.33, 0.9, -0.6);
    for (let z = -1.75; z < 0.6; z += 0.6) kutu(g, 0.01, 0.8, 0.58, mat(0x3a3e46, 0.45), KX - 0.625, 0.44, z + 0.3);
    golgesiz(duzlem(g, 2.4, 0.7, mat(0x4a6a5a, 0.4), KX - 0.005, 1.3, -0.6, 0, -Math.PI / 2));   // yeşil fayans gibi panel
    kutu(g, 0.3, 0.03, 2.2, mat(0x8a6a4a, 0.5), KX - 0.15, 1.85, -0.6);                               // raf
    for (let i = 0; i < 6; i++) fincan(g, KX - 0.15, 1.865, -1.5 + i * 0.25, [0xf2eee6, 0x3a6a8a, 0xc8503a][i % 3], false);
    for (let i = 0; i < 3; i++) { silindir(g, 0.06, 0.06, 0.2, mat(0xe8f0f0, 0.1, 0, { transparent: true, opacity: 0.5 }), KX - 0.15, 1.97, 0.0 + i * 0.16, 14); silindir(g, 0.05, 0.05, 0.12, mat([0x5a3a20, 0xd8c8a8, 0x2a1a10][i], 0.8), KX - 0.15, 1.93, 0.0 + i * 0.16, 14); }
    // kahve makinesi
    const km = new THREE.Group(); km.position.set(KX - 0.3, 0.92, -1.3); km.rotation.y = -Math.PI / 2; g.add(km);
    kutu(km, 0.4, 0.42, 0.35, mat(0x1a1a1c, 0.35, 0.4), 0, 0.21, 0); kutu(km, 0.36, 0.1, 0.05, krom, 0, 0.32, 0.18);
    kutu(km, 0.06, 0.08, 0.06, krom, 0, 0.2, 0.17); golgesiz(kure(km, 0.012, isikli(0x40c0ff, 3), 0.12, 0.33, 0.21)); fincan(km, 0, 0.04, 0.12, 0xffffff, false);
    // su sebili ve buzdolabı
    const sebil = new THREE.Group(); sebil.position.set(KX - 0.3, 0, 1.0); g.add(sebil);
    kutu(sebil, 0.32, 1.0, 0.32, mat(0xf2f2f2, 0.4), 0, 0.5, 0); silindir(sebil, 0.14, 0.14, 0.42, mat(0x9ad0f0, 0.05, 0, { transparent: true, opacity: 0.55 }), 0, 1.22, 0, 20);
    kutu(sebil, 0.02, 0.06, 0.04, mat(0x3a7ac8, 0.4), -0.17, 0.8, -0.06); kutu(sebil, 0.02, 0.06, 0.04, mat(0xc83a3a, 0.4), -0.17, 0.8, 0.06);
    // kahve köşesinde bar taburesi ve bitki
    for (const dz of [-1.2, -0.2]) { silindir(g, 0.17, 0.17, 0.04, mat(0xb86a3a, 0.5), KX - 1.0, 0.72, dz, 18); silindir(g, 0.02, 0.02, 0.7, alu, KX - 1.0, 0.36, dz, 8); silindir(g, 0.18, 0.2, 0.02, alu, KX - 1.0, 0.01, dz, 18); }
    const [bitki, bitki2] = await Promise.all([model('pachira_aquatica_01', { boy: 1.6, eksen: 'y' }).catch(() => null), model('potted_plant_04', { boy: 0.9, eksen: 'y' }).catch(() => null)]);
    if (bitki) { bitki.position.set(-5.5, 0, -3.95); g.add(bitki); const b2 = bitki.clone(); b2.position.set(0.3, 0, -4.4); b2.rotation.y = 1.3; g.add(b2); }
    if (bitki2) { bitki2.position.set(KX - 0.4, 0, -2.3); g.add(bitki2); }
    // duvar saati, yangın dolabı tabelası, çerçeveli afişler
    const saat = await model('wall_clock', { boy: 0.4, eksen: 'y' }).catch(() => null);
    if (saat) { saat.position.set(-W / 2 + 0.04, 2.6, -2.2); saat.rotation.y = Math.PI / 2; g.add(saat); }
    cerceve(g, 0.7, 0.5, KX - 0.02, 2.4, -0.6, { ry: -Math.PI / 2, tohum: 11, renk: 0xf2f2f2 });
    // yazıcı
    kutu(g, 0.5, 0.65, 0.5, mat(0x3a3c40, 0.5), -5.5, 0.325, 1.4); kutu(g, 0.55, 0.35, 0.5, mat(0xe8e8e6, 0.4), -5.5, 0.82, 1.4); kagitlar(g, -5.5, 1.0, 1.42, 2, 31);

    const pencereIsik = isik(g, 0xe8f0ff, 7, -3, 2.2, ARKA + 0.8, 10);
    // cam cepheden giren güneş (bilgi.isikYon'un tersi), havada toz; dosya dolabı, klasörler; duvar dibi aşınması
    const gy = new THREE.Vector3(7, -6.5, 15).normalize();
    const huz = pencereHuzmesi(g, [(CX0 + CX1) / 2, (H + 0.75) / 2, ARKA - 0.05], CX1 - CX0, H + 0.4, gy.toArray(), { uzunluk: 6.5, renk: 0xfff0d8, guc: 0.13 });
    const tozAnim = toz(g, [-3, 1.4, -2.2], [5.5, 2.4, 4], { sayi: 240, renk: 0xfff2e0, boy: 0.013, guc: 0.8, tohum: 9 });
    const [dolap, klasor] = await Promise.all([model('drawer_cabinet', { boy: 1.25, eksen: 'y' }).catch(() => null), model('binder_notebook', { boy: 0.34, eksen: 'x' }).catch(() => null)]);
    if (dolap) { dolap.position.set(W / 2 - 0.35, 0, 1.6); dolap.rotation.y = -Math.PI / 2; g.add(dolap); }
    if (klasor) { klasor.position.set(-5.5, 1.0, 1.1); klasor.rotation.y = 0.3; g.add(klasor); }
    for (const [x, z, ry, w] of [[(CX1 + W / 2) / 2, ARKA + 0.012, 0, W / 2 - CX1], [-W / 2 + 0.012, -0.5, Math.PI / 2, 11], [W / 2 - 0.012, -0.5, -Math.PI / 2, 11]]) kir(g, 'dip', w, 0.3, x, 0.2, z, { ry, renk: 0x3a3a3a, guc: 0.22, tohum: 4 });
    for (const [x, z] of [[-4, -1.9], [-1, -0.8], [-2.5, 0.6]]) kir(g, 'leke', 1.6, 1.4, x, 0.003, z, { rx: -Math.PI / 2, renk: 0x2a2a30, guc: 0.14, tohum: Math.round(x * 3 + 20) });
    let geceMi = null;
    return (t, m) => {
      const c = new THREE.Color(m.bg), l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11, karanlik = l < 0.12;
      if (karanlik !== geceMi) { geceMi = karanlik; manzara.material.map = karanlik ? (gece = gece || sehir({ gece: true, tohum: 23 })) : gunduz; manzara.material.needsUpdate = true; pencereIsik.intensity = karanlik ? 0.3 : 7; huz.visible = !karanlik; }
      if (!geceMi) tozAnim(t); huzmeAnim(t);
      armatur.forEach((a, i) => { a.material.emissiveIntensity = 2.2 + (i === 3 && Math.sin(t * 31) > 0.97 ? -1.4 : 0); });
    };
  }
};
