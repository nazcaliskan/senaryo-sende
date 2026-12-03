import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar, ay } from '../dis.js';
import { kablo } from './_prosedur.js';
import { gokKubbe, isikHavuzu, hale, siluet, tekne, kopru, tabela } from './_gece.js';
import { rnd } from '../prims.js';
import { huzme, huzmeAnim, islakZemin, kir } from './_sinema.js';

// İskele (gece): yıpranmış tahta iskele ve aralıklı kalaslar, babalar ve sarkan halatlar, iki yanda fener direkleri
// (ışık havuzları), korkuluğa dayalı olta kamışları ve kovalar, bank, can simidi, ucunda fener ve küçük bekleme kulübesi,
// iki yanda bağlı sandal ve tekne, Boğaz'ın yansımalı suyu, karşı kıyının titreyen ışıkları, uzakta ışıklı köprü,
// yavaşça geçen bir vapur, ay ve yıldızlar. Çiy ve serpintiyle ıslak kalaslar (parlak birikintiler yerel yansıma
// probunu yansıtır), fenerlerin havadaki ışık konileri, paslı demir babalar, suda şamandıra, kulübede can yeleği.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [30, 240] },
  async kur(g, { doku, model, kalite }) {
    const dusuk = kalite === 'dusuk';
    const [tahta, koyu, pas] = await Promise.all([doku('wood_floor_deck', 0.45, 0.45, { color: 0x9a948c, roughness: 0.8 }), doku('dark_wooden_planks', 1, 1), doku('rusty_painted_metal', 0.8, 0.8, { metalness: 0.5 })]);
    const r = rnd(101), golgesiz = m => { m.userData.golgesiz = true; return m; };
    gokKubbe(g, { orta: '#0b1532', ufuk: '#2e3048', tohum: 11 }); yildizlar(g, 800); ay(g, -26, 24, -150, 3);
    const SU = -0.7;
    const suAnim = dusuk ? (() => { duzlem(g, 400, 400, mat(0x0a1a2e, 0.12, 0.3), 0, SU, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: SU, z: -80, boyut: 300, renk: 0x0a1f33, gunes: new THREE.Vector3(-0.17, 0.16, -1), gunesRenk: 0xc8b898, bozulma: 2.4 });
    const kiyi = karsiKiyi(g, { z: -140, genislik: 340, sayi: 460 });
    const kopruAnim = kopru(g, { x: 30, z: -200, y: SU, aciklik: 120, ry: -0.15 });
    siluet(g, { x: -75, z: -55, en: 100, ry: 0.85, tohum: 15, cami: true, y: SU + 0.3 });
    siluet(g, { x: 75, z: -55, en: 100, ry: -0.85, tohum: 6, cami: false, y: SU + 0.3, yogunluk: 0.8 });

    // ---- iskele: kalaslar (aralıklı), kirişler ve kazıklar
    const IW = 4.4, Z0 = 6, Z1 = -14, L = Z0 - Z1;
    kutu(g, IW, 0.12, L, tahta, 0, -0.06, (Z0 + Z1) / 2);
    for (let i = 0; i < L / 0.25; i++) golgesiz(kutu(g, IW, 0.005, 0.014, mat(0x120c08, 1), 0, 0.001, Z0 - i * 0.25));
    for (let i = 0; i < 14; i++) golgesiz(kutu(g, 0.3 + r() * 0.8, 0.004, 0.22, mat(0x3a2e24, 0.9), -1.8 + r() * 3.6, 0.003, Z0 - r() * L));   // yer yer koyu, yeni kalas
    for (const s of [-1, 1]) kutu(g, 0.18, 0.25, L, koyu, s * (IW / 2 + 0.09), -0.1, (Z0 + Z1) / 2);
    for (const s of [-1, 1]) for (let z = Z0 - 0.5; z > Z1; z -= 3.0) {
      silindir(g, 0.14, 0.16, 2.0 - SU, koyu, s * (IW / 2 + 0.1), (0.95 + SU - 1.0) / 2 + 0.05, z, 12);
      kure(g, 0.15, koyu, s * (IW / 2 + 0.1), 0.95, z).scale.y = 0.5;
      if (z - 3 > Z1) kablo(g, [[s * (IW / 2 + 0.1), 0.88, z], [s * (IW / 2 + 0.14), 0.68, z - 1.5], [s * (IW / 2 + 0.1), 0.88, z - 3]], 0xb8a27a, 0.02);
    }
    islakZemin(g, IW - 0.1, L - 0.2, 0, 0.004, (Z0 + Z1) / 2, { kalite: 'dusuk', oran: 0.45, islaklik: 0.25, koyu: 0.4, tohum: 12, olcek: 3 });
    for (let i = 0; i < 5; i++) kir(g, 'leke', 1.4, 1.8, -1.2 + r() * 2.4, 0.005, Z0 - 2 - i * 3.6, { rx: -Math.PI / 2, renk: 0x1a120a, guc: 0.35, tohum: 60 + i });
    // paslı demir babalar (halat bağlama)
    for (const [x, z] of [[IW / 2 - 0.25, -0.2], [-IW / 2 + 0.25, -4.6], [IW / 2 - 0.25, -8.8], [-IW / 2 + 0.25, -12.0]]) { silindir(g, 0.11, 0.14, 0.42, pas, x, 0.21, z, 14); silindir(g, 0.17, 0.17, 0.06, pas, x, 0.44, z, 14); }
    // ---- fener direkleri (iki yanda dönüşümlü) ve ışık havuzları
    const lamba = await model('street_lamp_01').catch(() => null), lambaIsik = [];
    for (const [x, z] of [[IW / 2 - 0.15, -1.6], [-IW / 2 + 0.15, -6.0], [IW / 2 - 0.15, -10.5]]) {
      if (lamba) { const l = lamba.clone(); l.position.set(x, 0, z); g.add(l); }
      golgesiz(kure(g, 0.13, isikli(0xffd18a, 5), x, 3.75, z)); hale(g, x, 3.75, z, 2.2, 0xffb060, 0.35);
      lambaIsik.push(isik(g, 0xffc27a, 10, x, 3.45, z, 12)); isikHavuzu(g, x * 0.6, z, 3.0, 0xffb060, 0.3);
      huzme(g, [x, 3.7, z], [x * 0.75, 0, z], { r0: 0.14, r1: 2.0, renk: 0xffc488, guc: dusuk ? 0.1 : 0.16 });
    }
    // ---- ucta bekleme kulübesi ve fener
    const kul = new THREE.Group(); kul.position.set(-0.8, 0, -12.6); g.add(kul);
    kutu(kul, 2.4, 2.3, 1.8, mat(0xe8e0cc, 0.7), 0, 1.15, 0); kutu(kul, 2.8, 0.1, 2.2, mat(0x8a2a20, 0.6), 0, 2.38, 0);
    golgesiz(kutu(kul, 1.2, 0.7, 0.04, isikli(0xffc070, 1.3), 0.3, 1.5, 0.91)); kutu(kul, 0.7, 1.9, 0.05, mat(0x2a4a6a, 0.6), -0.7, 0.95, 0.92);
    tabela(kul, 'İSKELE', 1.2, 0.3, 0, 2.1, 0.92, { zemin: '#1f3a5a', isik: 0.8 });
    isik(g, 0xffb060, 5, -0.5, 1.6, -11.2, 6);
    const duvarLamba = await model('industrial_wall_lamp', { boy: 0.26, eksen: 'y' }).catch(() => null);
    if (duvarLamba) { duvarLamba.position.set(-1.5, 2.0, -11.68); g.add(duvarLamba); golgesiz(kure(g, 0.04, isikli(0xfff0d0, 5), -1.5, 2.12, -11.6)); huzme(g, [-1.5, 2.1, -11.6], [-1.5, 0, -10.4], { r0: 0.06, r1: 0.9, renk: 0xfff0d0, guc: 0.12 }); }
    const fener = await model('Lantern_01', { boy: 0.45, eksen: 'y' }).catch(() => null);
    if (fener) { fener.position.set(1.6, 0.95, -13.6); g.add(fener); }
    const fIsik = isik(g, 0xffa050, 4, 1.6, 1.3, -13.4, 7); hale(g, 1.6, 1.15, -13.6, 0.9, 0xff9a40, 0.45);
    // ---- balıkçılar: korkuluğa dayalı olta kamışları (oltalar suya sarkıyor), kovalar, tabure
    const kamis = mat(0x2a2a2a, 0.4, 0.3);
    for (const [x, z, a] of [[IW / 2, -3.4, 0.35], [IW / 2, -4.0, 0.25], [-IW / 2, -8.4, -0.3]]) {
      const s = Math.sign(x), k = silindir(g, 0.008, 0.014, 3.2, kamis, x + s * 0.5, 1.25, z, 6); k.rotation.z = -s * (Math.PI / 2 - 0.7 - a);
      kablo(g, [[x + s * 1.65, 2.35, z], [x + s * 1.8, 0.8, z], [x + s * 1.85, SU, z]], 0xe8e8e8, 0.0025);
    }
    for (const [x, z, c] of [[1.5, -3.7, 0xe8e8e2], [1.25, -4.3, 0x2a6aa8], [-1.6, -8.0, 0xe8e8e2]]) { silindir(g, 0.15, 0.12, 0.3, mat(c, 0.5), x, 0.15, z, 14); const h = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.006, 4, 16, Math.PI), mat(0x5a5a5a, 0.4, 0.8)); h.position.set(x, 0.3, z); g.add(h); }
    for (const [x, z] of [[1.0, -4.6]]) { kutu(g, 0.32, 0.03, 0.32, mat(0x4a6a8a, 0.6), x, 0.4, z); for (const [dx, dz] of [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]]) silindir(g, 0.01, 0.01, 0.4, mat(0x8a8a8a, 0.4, 0.8), x + dx, 0.2, z + dz, 4); }
    const bank = await model('painted_wooden_bench').catch(() => null);
    if (bank) { bank.position.set(-IW / 2 + 0.45, 0, -2.6); bank.rotation.y = Math.PI / 2; g.add(bank); }
    const simit = await model('lifebuoy').catch(() => null);
    if (simit) { kutu(g, 0.08, 1.4, 0.08, koyu, -IW / 2 + 0.05, 0.7, -10.0); simit.position.set(-IW / 2 + 0.12, 1.0, -10.0); simit.rotation.y = Math.PI / 2; g.add(simit); }
    const [samandira, yelek] = await Promise.all([model('ocean_buoy', { boy: 1.4, eksen: 'y' }).catch(() => null), model('life_jacket', { boy: 0.6, eksen: 'y' }).catch(() => null)]);
    if (samandira) { samandira.position.set(6.5, SU - 0.35, -16); g.add(samandira); }
    if (yelek) { yelek.position.set(0.44, 1.1, -12.6); yelek.rotation.y = Math.PI / 2; g.add(yelek); }
    // ---- bağlı sandal ve tekne, uzakta geçen vapur
    const sandal = tekne(g, { L: 3.8, W: 1.4, D: 0.65, govde: 0x7a2e20, serit: 0xe8e2d4, karina: 0x2a1a14, kamara: false, direk: false, tohum: 2 });
    sandal.position.set(-3.4, SU - 0.25, -4.2); sandal.rotation.y = 0.1;
    kablo(g, [[-2.3, 0.9, -2.9], [-2.7, 0.0, -2.6], [-3.3, SU + 0.4, -2.4]], 0xb8a27a, 0.012);
    const motor = tekne(g, { L: 6, W: 2.1, D: 1.0, govde: 0xe8e2d4, serit: 0x2a6a9a, tohum: 8, ad: 'Nur' });
    motor.position.set(3.9, SU - 0.32, -9.0); motor.rotation.y = -0.05;
    const vapur = new THREE.Group(); vapur.position.set(-60, SU, -70); g.add(vapur);
    kutu(vapur, 16, 1.6, 4, mat(0x14161c, 0.8), 0, 0.8, 0); kutu(vapur, 13, 1.4, 3.6, mat(0xe8e8e0, 0.6), 0, 2.3, 0); kutu(vapur, 10, 1.0, 3.2, mat(0xe8e8e0, 0.6), 0, 3.5, 0);
    silindir(vapur, 0.5, 0.55, 1.8, mat(0xe8e8e0, 0.6), 0, 4.9, 0, 12); silindir(vapur, 0.52, 0.52, 0.4, mat(0x14161c, 0.6), 0, 5.7, 0, 12);
    for (let i = 0; i < 16; i++) golgesiz(kutu(vapur, 0.5, 0.4, 0.05, isikli(0xffdca0, 2.4), -5.8 + i * 0.78, 2.4, 1.82));
    for (let i = 0; i < 10; i++) golgesiz(kutu(vapur, 0.5, 0.35, 0.05, isikli(0xffdca0, 2.2), -3.8 + i * 0.85, 3.55, 1.62));
    for (const [x, y, c] of [[7.8, 1.8, 0x30ff50], [0, 6.2, 0xffffff]]) golgesiz(kure(vapur, 0.25, isikli(c, 5), x, y, 0));

    return t => {
      suAnim(t); kiyi(t); kopruAnim(t);
      sandal.position.y = SU - 0.25 + Math.sin(t * 1.1) * 0.05; sandal.rotation.z = Math.sin(t * 0.8) * 0.04;
      motor.position.y = SU - 0.32 + Math.sin(t * 0.9 + 1) * 0.05; motor.rotation.z = Math.sin(t * 0.7 + 2) * 0.03;
      vapur.position.x = -60 + ((t * 0.9) % 140); huzmeAnim(t);
      if (samandira) { samandira.position.y = SU - 0.35 + Math.sin(t * 1.3) * 0.08; samandira.rotation.z = Math.sin(t * 0.9) * 0.08; }
      fIsik.intensity = 4 * (0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.3));
      lambaIsik.forEach((l, i) => { l.intensity = 10 * (0.98 + 0.02 * Math.sin(t * 50 + i)); });
    };
  }
};
