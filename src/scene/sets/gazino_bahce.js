import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar, ay } from '../dis.js';
import { kablo, agac, saksi, bardak } from './_prosedur.js';
import { gokKubbe, isikHavuzu, hale, siluet, tekne, kopru } from './_gece.js';
import { rnd } from '../prims.js';

// 1984 · Gazinonun denize inen arka bahçesi (gece): çakıllı teras, üstünden geçen ampul zincirleri, beyaz örtülü
// masalar ve sandalyeler (rakı şişesi, kadehler), taş korkuluk ve saksılarda sardunyalar, ortada denize inen
// basamaklar ve küçük ahşap iskele, iskeleye bağlı motor ("Martı") ve feneri, solda gazinonun yan cephesi
// (kemerli yanık pencereler, açık kapıdan dökülen ışık, asma), sağda salkım söğüt ve ağaçlar,
// arkada ay, Boğaz, karşı kıyının ışıkları, uzakta köprü ve geçen bir şilep.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [30, 220] },
  async kur(g, { doku, model, kalite }) {
    const dusuk = kalite === 'dusuk';
    const [cakil, tas, ahsap, siva] = await Promise.all([doku('gravel_floor', 0.6, 0.6, { color: 0xa8a092 }), doku('stone_tiles', 0.6, 0.6, { color: 0xc8c0b0 }), doku('weathered_planks', 1, 1), doku('yellow_plaster', 0.5, 0.5, { color: 0xe8dcc0 })]);
    const r = rnd(31), golgesiz = m => { m.userData.golgesiz = true; return m; };
    gokKubbe(g, { orta: '#0b1530', ufuk: '#30304a', tohum: 2 }); yildizlar(g, 700); ay(g, -22, 20, -150, 3);
    const SU = -1.6;
    const suAnim = dusuk ? (() => { duzlem(g, 400, 400, mat(0x0a1a2e, 0.12, 0.3), 0, SU, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: SU, z: -80, boyut: 300, renk: 0x0a1f33, gunes: new THREE.Vector3(-0.14, 0.13, -1), gunesRenk: 0xc8b898, bozulma: 2.4 });
    const kiyi = karsiKiyi(g, { z: -140, genislik: 320, sayi: 380 });
    const kopruAnim = kopru(g, { x: 70, z: -190, y: SU, aciklik: 110, ry: -0.35 });
    siluet(g, { x: 60, z: -60, en: 100, ry: -0.75, tohum: 9, cami: false, y: SU + 0.3 });

    // ---- teras: çakıl zemin, taş kenar
    kutu(g, 24, 0.2, 9, cakil, 0, -0.1, 2.0);
    kutu(g, 24, 0.12, 0.6, tas, 0, 0.01, -2.3);
    // taş korkuluk (ortada basamak boşluğu): babalar, küpeşte, saksılar
    const korkulukM = mat(0x9a9284, 0.85);
    const babaGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.6, 10);
    for (const [x0, x1] of [[-12, -1.4], [1.4, 12]]) {
      kutu(g, x1 - x0, 0.12, 0.34, korkulukM, (x0 + x1) / 2, 0.12, -2.35); kutu(g, x1 - x0, 0.1, 0.4, korkulukM, (x0 + x1) / 2, 0.85, -2.35);
      const n = Math.floor((x1 - x0) / 0.24), im = new THREE.InstancedMesh(babaGeo, korkulukM, n), m4 = new THREE.Matrix4();
      for (let i = 0; i < n; i++) { m4.makeTranslation(x0 + 0.12 + i * 0.24, 0.48, -2.35); im.setMatrixAt(i, m4); } im.castShadow = true; g.add(im);
      for (const x of [x0 + 0.2, x1 - 0.2]) kutu(g, 0.4, 1.0, 0.44, korkulukM, x, 0.5, -2.35);
    }
    for (const x of [-1.6, 1.6]) { saksi(g, x, 1.0, -2.35, { boy: 0.22, renk: 0xb8603a, tohum: x > 0 ? 3 : 5 }); for (let i = 0; i < 6; i++) golgesiz(kure(g, 0.03, mat(0xd82a2a, 0.6), x + (r() - 0.5) * 0.16, 1.32 + r() * 0.1, -2.35 + (r() - 0.5) * 0.14)); }
    for (const x of [-6, -3.6, 4.2, 7]) { saksi(g, x, 0.9, -2.35, { boy: 0.18, renk: 0xb8603a, tohum: Math.abs(x * 3) | 0 }); for (let i = 0; i < 5; i++) golgesiz(kure(g, 0.028, mat([0xd82a2a, 0xf0f0f0][i % 2], 0.6), x + (r() - 0.5) * 0.16, 1.2 + r() * 0.1, -2.35 + (r() - 0.5) * 0.14)); }
    // basamaklar (denize iner) ve sahil duvarı
    for (let i = 0; i < 6; i++) kutu(g, 2.6, 0.22, 0.45, tas, 0, -0.11 - i * 0.22, -2.75 - i * 0.42);
    for (const s of [-1, 1]) kutu(g, 14, -SU + 0.1, 1.4, tas, s * 8.3, (SU - 0.1) / 2, -3.2);
    for (const s of [-1, 1]) kutu(g, 0.3, 1.5, 2.7, korkulukM, s * 1.45, -0.6, -3.9);
    // küçük ahşap iskele ve fener
    kutu(g, 2.2, 0.12, 4, ahsap, 0, SU + 0.35, -7.2);
    for (const x of [-1, 1]) for (const z of [-5.4, -7.2, -9.0]) silindir(g, 0.09, 0.09, 1.6, mat(0x2a2018, 0.9), x, SU - 0.2, z, 8);
    silindir(g, 0.04, 0.05, 1.5, mat(0x1a1a1c, 0.5, 0.7), 0.95, SU + 1.1, -9.0, 8);
    golgesiz(kure(g, 0.1, isikli(0xffd08a, 5), 0.95, SU + 1.9, -9.0)); hale(g, 0.95, SU + 1.9, -9.0, 1.6, 0xffb060, 0.45);
    const iskFener = isik(g, 0xffc07a, 8, 0.95, SU + 1.8, -8.8, 8);
    // motor (Martı): iskeleye yanaşık
    const motor = tekne(g, { L: 5.2, W: 1.8, D: 0.85, govde: 0xeeeae0, serit: 0x1f4a7a, karina: 0x7a2a1e, direk: false, ad: 'Martı', tohum: 4 });
    motor.position.set(2.3, SU - 0.28, -7.6); motor.rotation.y = 0.08;
    golgesiz(kure(motor, 0.05, isikli(0xff3030, 3), -0.7, 1.0, -1.9)); golgesiz(kure(motor, 0.05, isikli(0x30ff50, 3), 0.7, 1.0, -1.9));
    kablo(g, [[1.6, SU + 0.75, -6.0], [1.3, SU + 0.3, -6.0], [1.0, SU + 0.45, -5.6]], 0xb8a27a, 0.012);
    // uzakta geçen şilep
    const silep = new THREE.Group(); silep.position.set(-40, SU, -75); g.add(silep);
    kutu(silep, 22, 2.2, 3.4, mat(0x14161c, 0.8), 0, 1.1, 0); kutu(silep, 4, 3, 3, mat(0x1a1c22, 0.8), -7, 3.6, 0);
    for (let i = 0; i < 6; i++) golgesiz(kutu(silep, 0.4, 0.25, 0.05, isikli(0xffd890, 2.5), -8.4 + i * 0.55, 4.0, 1.53));
    for (const [x, y, c] of [[10.5, 3, 0x30ff50], [-8, 6, 0xffffff], [6, 4.5, 0xffffff]]) golgesiz(kure(silep, 0.25, isikli(c, 5), x, y, 0));

    // ---- sol: gazinonun yan cephesi
    const cephe = new THREE.Group(); cephe.position.set(-6.2, 0, 1.0); cephe.rotation.y = Math.PI / 2 - 0.15; g.add(cephe);
    kutu(cephe, 8, 6.5, 0.4, siva, 0, 3.25, -0.2);
    kutu(cephe, 8.2, 0.25, 0.6, mat(0xc8b890, 0.7), 0, 3.3, 0);
    const pencM = isikli(0xffc070, 1.3);
    for (const x of [-2.6, 0.2, 2.8]) {
      golgesiz(kutu(cephe, 1.1, 1.5, 0.05, pencM, x, 4.6, 0.01)); const k = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20, 0, Math.PI), pencM); k.position.set(x, 5.35, 0.02); golgesiz(k); cephe.add(k);
      kutu(cephe, 1.25, 0.08, 0.2, mat(0xc8b890, 0.7), x, 3.82, 0.08);
      for (const dx of [-0.6, 0.6]) kutu(cephe, 0.42, 1.6, 0.04, mat(0x2a4a3a, 0.7), x + dx * 1.45, 4.6, 0.04);
    }
    // açık kapı: içeriden sıcak ışık, perde
    golgesiz(kutu(cephe, 1.3, 2.4, 0.05, isikli(0xffb060, 2.2), 1.6, 1.2, 0.01));
    kutu(cephe, 0.5, 2.4, 0.06, mat(0x6a1a1a, 0.9), 1.15, 1.2, 0.05);
    const kapiIsik = isik(g, 0xffa850, 14, -5.6, 1.6, -0.5, 10); isikHavuzu(g, -4.6, -0.4, 2.8, 0xffa850, 0.3);
    for (const x of [-2.4, -0.6]) golgesiz(kutu(cephe, 1.1, 1.6, 0.05, pencM, x, 1.4, 0.01));
    // asma (cephe boyunca yaprak öbekleri)
    const asma = mat(0x2a4a24, 0.9);
    for (let i = 0; i < 40; i++) { const k = kure(cephe, 0.18 + r() * 0.2, asma, -3.8 + r() * 7.6, 2.8 + r() * 0.9, 0.2); k.scale.z = 0.5; }
    // ---- ampul zincirleri (teras üstünde, sarkan)
    const ampuller = [], ampGeo = new THREE.SphereGeometry(0.045, 8, 6), ampM = isikli(0xffc870, 4);
    for (const s of [-1, 1]) silindir(g, 0.05, 0.06, 3.6, mat(0x2a2420, 0.7), s * 4.8, 1.8, -1.9, 8);
    const zincir = (a, b, sark) => {
      const pts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * sark, a[2] + (b[2] - a[2]) * u]); }
      kablo(g, pts, 0x111111, 0.008);
      for (let i = 1; i < 16; i += 1) { const m = golgesiz(new THREE.Mesh(ampGeo, ampM)); m.position.set(pts[i][0], pts[i][1] - 0.07, pts[i][2]); g.add(m); ampuller.push(m); }
    };
    zincir([-4.8, 3.55, -1.9], [4.8, 3.55, -1.9], 0.45);
    zincir([-5.7, 3.9, 1.0], [-4.8, 3.55, -1.9], 0.1);
    zincir([-5.7, 3.4, 3.5], [4.8, 3.55, -1.9], 0.5);
    for (const x of [-3, 0, 3]) { hale(g, x, 3.2, -1.9, 1.4, 0xffb060, 0.25); }
    const zIsik = [isik(g, 0xffc070, 10, -2.5, 3.0, -1.6, 10), isik(g, 0xffc070, 10, 2.5, 3.0, -1.6, 10)];
    isikHavuzu(g, 0, -1.2, 4.5, 0xffb060, 0.16);

    // ---- masalar: beyaz örtü, sandalyeler, rakı sofrası
    const sandalye = await model('dining_chair_02', { boy: 0.95, eksen: 'y' }).catch(() => null);
    const ortu = mat(0xf2eee4, 0.9);
    const masa = (x, z, ry, dolu) => {
      const m = new THREE.Group(); m.position.set(x, 0, z); m.rotation.y = ry; g.add(m);
      silindir(m, 0.48, 0.48, 0.03, ortu, 0, 0.74, 0, 28); silindir(m, 0.5, 0.56, 0.3, ortu, 0, 0.6, 0, 28).material = new THREE.MeshStandardMaterial({ color: 0xf2eee4, roughness: 0.9, side: THREE.DoubleSide });
      silindir(m, 0.04, 0.06, 0.74, mat(0x2a2420, 0.5, 0.6), 0, 0.37, 0, 8);
      if (sandalye) for (const a of [0.3, 2.4, 4.4]) { const c = sandalye.clone(); c.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72); c.rotation.y = -a - Math.PI / 2 + (r() - 0.5) * 0.3; m.add(c); }
      if (dolu) {
        silindir(m, 0.035, 0.04, 0.26, mat(0xdfe8e4, 0.05, 0, { transparent: true, opacity: 0.6 }), 0.1, 0.89, 0.05, 12); silindir(m, 0.012, 0.014, 0.06, mat(0xc8302a, 0.5), 0.1, 1.05, 0.05, 8);   // rakı şişesi
        for (const [dx, dz] of [[-0.2, 0.15], [0.25, -0.15], [-0.15, -0.2]]) bardak(m, dx, 0.755, dz, 0.5);
        for (const [dx, dz] of [[0.0, 0.25], [-0.25, -0.02]]) { silindir(m, 0.1, 0.07, 0.025, mat(0xf4f0e8, 0.4), dx, 0.77, dz, 16); }
        golgesiz(kure(m, 0.04, mat(0xd8c048, 0.6), 0.0, 0.8, 0.25)); golgesiz(kure(m, 0.03, mat(0x2a6a2a, 0.6), -0.25, 0.8, -0.02));
        silindir(m, 0.045, 0.045, 0.06, mat(0xe8dcc0, 0.5, 0, { transparent: true, opacity: 0.8 }), 0.32, 0.785, 0.2, 12);   // mum fanusu
        golgesiz(kure(m, 0.012, isikli(0xffa040, 6), 0.32, 0.8, 0.2));
      }
      return m;
    };
    masa(-2.7, -1.1, 0.2, true); masa(2.9, -1.2, -0.3, true); masa(5.4, 1.3, 0.5, false); masa(-4.6, 1.8, 0.8, false);
    isik(g, 0xffa040, 1.5, -2.6, 0.95, -0.9, 3); isik(g, 0xffa040, 1.5, 3.1, 0.95, -1.0, 3);

    // ---- sağ: salkım söğüt ve ağaçlar, sağ köşede bank
    agac(g, 7.4, -1.2, 1.25, 4); agac(g, 10.5, 0.5, 1.0, 7); agac(g, -9.5, -1.5, 1.1, 2);
    const yaprak = new THREE.MeshStandardMaterial({ color: 0x2a4426, roughness: 0.9, side: THREE.DoubleSide });
    for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, rr = 0.9 + r() * 0.5; const p = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(0.4, 1.8 + r()), yaprak)); p.position.set(7.4 + Math.cos(a) * rr, 3.2 - r() * 0.4, -1.2 + Math.sin(a) * rr); p.rotation.y = -a; g.add(p); }
    const bank = await model('painted_wooden_bench').catch(() => null);
    if (bank) { bank.position.set(6.6, 0, 1.6); bank.rotation.y = -Math.PI / 2 - 0.3; g.add(bank); }
    // demir fener direği (sağ ön)
    silindir(g, 0.05, 0.07, 2.6, mat(0x1a1a1c, 0.5, 0.7), 5.2, 1.3, -1.6, 8); kutu(g, 0.24, 0.32, 0.24, mat(0x1a1a1c, 0.5, 0.7), 5.2, 2.75, -1.6);
    golgesiz(kure(g, 0.09, isikli(0xffd08a, 5), 5.2, 2.72, -1.6)); hale(g, 5.2, 2.72, -1.6, 1.4, 0xffb060, 0.4);
    const f = isik(g, 0xffc07a, 9, 5.2, 2.6, -1.4, 9); isikHavuzu(g, 5.0, -1.2, 2.4, 0xffb060, 0.25);

    return t => {
      suAnim(t); kiyi(t); kopruAnim(t);
      motor.position.y = SU - 0.28 + Math.sin(t * 1.1) * 0.05; motor.rotation.z = Math.sin(t * 0.8) * 0.03;
      silep.position.x = -40 + ((t * 0.6) % 120);
      f.intensity = 9 * (0.96 + 0.04 * Math.sin(t * 13)); iskFener.intensity = 8 * (0.9 + 0.1 * Math.sin(t * 9) * Math.sin(t * 3.1));
      ampM.emissiveIntensity = 4 * (0.96 + 0.04 * Math.sin(t * 2.3)); zIsik[0].intensity = 10 * (0.97 + 0.03 * Math.sin(t * 5));
      kapiIsik.intensity = 14 * (0.95 + 0.05 * Math.sin(t * 1.7));
    };
  }
};
