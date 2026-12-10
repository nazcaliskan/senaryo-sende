import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, mum, titret } from './_ortak.js';
import { ortu, kablo } from './_prosedur.js';
import { orumcekAgi, hale, isikHavuzu, dumanDoku } from './_gece.js';
import { rnd } from '../prims.js';
import { pencereHuzmesi, huzme, toz, huzmeAnim } from './_sinema.js';


// Mahzen: kesme taş beşik tonoz ve kemer kuşakları, taş döşeme, iki yanda kızaklar üstünde istif fıçılar,
// duvar boyunca petek şarap rafları (tozlu şişeler), arkada derinliğe uzanan kemerli geçit ve ucunda soluk fener,
// solda paslı demir kapı, ortada pirinç kuşaklı sandık, çarşafla örtülü eski mobilyalar, sandıklar, kafesli lamba,
// mumlar, köşelerde örümcek ağları, havada toz, tavandan düşen damla ve zeminde su birikintisi.
export default {
  hdri: 'castle_zavelstein_cellar',
  bilgi: { sis: [9, 34] },
  async kur(g, { doku, model }) {
    const [tas, zemin, kiris, ahsap] = await Promise.all([doku('castle_brick_07', 0.7, 0.7), doku('stone_tiles', 0.6, 0.6, { color: 0x9a948a }), doku('dark_wooden_planks', 1, 1), doku('weathered_planks', 1, 1, { color: 0x9a7a5a })]);
    const r = rnd(97), golgesiz = m => { m.userData.golgesiz = true; return m; };
    const W = 4.6, DUZ = 2.2, ARKA = -6, Z0 = 6, L = Z0 - ARKA, ZM = (Z0 + ARKA) / 2;
    kutu(g, 2 * W + 1, 0.1, L, zemin, 0, -0.05, ZM);
    // yan duvarlar (düz kısım) ve beşik tonoz
    for (const s of [-1, 1]) kutu(g, 0.4, DUZ, L, tas, s * (W + 0.2), DUZ / 2, ZM);
    const tonozGeo = new THREE.CylinderGeometry(W, W, L, 36, 1, true, -Math.PI / 2, Math.PI);
    const uv = tonozGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.PI * W, uv.getY(i) * L);
    const tonoz = golgesiz(new THREE.Mesh(tonozGeo, tas.clone())); tonoz.material.side = THREE.BackSide; tonoz.rotation.x = Math.PI / 2; tonoz.rotation.y = 0; tonoz.position.set(0, DUZ, ZM);
    tonoz.rotation.set(Math.PI / 2, 0, 0); g.add(tonoz);
    tonoz.rotation.set(-Math.PI / 2, 0, 0);
    // kemer kuşakları (tonoz boyunca)
    for (let z = Z0 - 1; z > ARKA; z -= 2.2) {
      const k = new THREE.Mesh(new THREE.TorusGeometry(W - 0.12, 0.2, 6, 28, Math.PI), tas); k.position.set(0, DUZ, z); k.scale.z = 1.6; g.add(k);
      for (const s of [-1, 1]) kutu(g, 0.32, DUZ, 0.5, tas, s * (W - 0.12), DUZ / 2, z);
    }
    // arka duvar ve kemerli geçit (derinlikte soluk ışık)
    const arka = new THREE.Shape(); arka.moveTo(-W - 0.5, 0); arka.lineTo(W + 0.5, 0); arka.lineTo(W + 0.5, DUZ + W + 0.5); arka.lineTo(-W - 0.5, DUZ + W + 0.5); arka.lineTo(-W - 0.5, 0);
    const delik = new THREE.Path(); delik.moveTo(-0.9, 0); delik.lineTo(0.9, 0); delik.lineTo(0.9, 1.9); delik.absarc(0, 1.9, 0.9, 0, Math.PI, false); delik.lineTo(-0.9, 0); arka.holes.push(delik);
    const arkaGeo = new THREE.ExtrudeGeometry(arka, { depth: 0.5, bevelEnabled: false }); const au = arkaGeo.attributes.uv; for (let i = 0; i < au.count; i++) au.setXY(i, au.getX(i), au.getY(i));
    const arkaM = new THREE.Mesh(arkaGeo, tas); arkaM.position.set(0, 0, ARKA - 0.5); g.add(arkaM);
    const kemer = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.12, 6, 20, Math.PI), mat(0x7a6a5a, 0.9)); kemer.position.set(0, 1.9, ARKA + 0.02); g.add(kemer);
    // geçidin ardında dar koridor
    kutu(g, 2.2, 0.1, 6, zemin, 0, -0.05, ARKA - 3.5); for (const s of [-1, 1]) kutu(g, 0.3, 3, 6, tas, s * 1.05, 1.5, ARKA - 3.5); kutu(g, 2.4, 0.3, 6, tas, 0, 2.85, ARKA - 3.5); kutu(g, 2.4, 3, 0.3, tas, 0, 1.5, ARKA - 6.4);
    const uzakFener = await model('Lantern_01', { boy: 0.4, eksen: 'y' }).catch(() => null);
    if (uzakFener) { uzakFener.position.set(0.5, 0, ARKA - 5.6); g.add(uzakFener); }
    const uzakIsik = isik(g, 0xff9a40, 4, 0.5, 0.5, ARKA - 5.3, 6); hale(g, 0.5, 0.2, ARKA - 5.5, 1.2, 0xff9040, 0.5);

    // ---- fıçılar: şişkin gövde ve demir çemberler; iki yanda kızaklar üstünde ikişer kat
    const fici = new THREE.Group(), cember = mat(0x2a2a2c, 0.5, 0.8);
    const profil = []; for (let i = 0; i <= 12; i++) { const t = i / 12; profil.push(new THREE.Vector2(0.36 + Math.sin(t * Math.PI) * 0.07, t * 1.0)); }
    fici.add(new THREE.Mesh(new THREE.LatheGeometry(profil, 28), kiris));
    for (const y of [0.1, 0.32, 0.68, 0.9]) { const rr = 0.36 + Math.sin(y * Math.PI) * 0.07 + 0.006; const c = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr, 0.04, 28, 1, true), cember); c.position.y = y; fici.add(c); }
    for (const y of [0.0, 1.0]) { const k = new THREE.Mesh(new THREE.CircleGeometry(0.36, 28), kiris); k.rotation.x = y ? -Math.PI / 2 : Math.PI / 2; k.position.y = y; fici.add(k); }
    const yatik = (x, y, z, ry = 0) => { const f = fici.clone(); f.rotation.set(0, ry, Math.PI / 2); f.position.set(x + 0.5, y + 0.43, z); g.add(f); return f; };
    for (const s of [-1, 1]) {
      const x0 = s * (W - 1.15);
      for (const dz of [-0.6, 0.6]) kutu(g, 1.4, 0.14, 0.12, kiris, x0, 0.07, -3.2 + dz);      // kızak
      for (const z of [-3.2]) { yatik(x0 - 0.5, 0.14, z - 0.43); yatik(x0 - 0.5, 0.14, z + 0.43); yatik(x0 - 0.5, 0.86, z); }
      const tapa = kure(g, 0.04, mat(0x5a3a20, 0.7), x0 + 0.02 * s, 0.57, -3.63); void tapa;
    }
    // ayakta fıçılar
    for (const [x, z, ry] of [[-W + 0.7, -0.6, 0.3], [W - 0.6, 0.8, 0.9], [W - 1.35, 1.1, 0.2]]) { const f = fici.clone(); f.position.set(x, 0, z); f.rotation.y = ry; g.add(f); }
    // ---- şarap rafları (petek), arka duvarın iki yanında
    const sise = await model('wine_bottles_01').catch(() => null);
    for (const s of [-1, 1]) {
      const raf = new THREE.Group(); raf.position.set(s * 2.4, 0, ARKA + 0.25); g.add(raf);
      kutu(raf, 2.4, 2.1, 0.06, kiris, 0, 1.05, -0.18);
      for (let i = 0; i <= 6; i++) kutu(raf, 0.04, 2.1, 0.4, kiris, -1.2 + i * 0.4, 1.05, 0);
      for (let j = 0; j <= 5; j++) kutu(raf, 2.4, 0.04, 0.4, kiris, 0, 0.05 + j * 0.4, 0);
      if (sise) for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { if (r() < 0.2) continue; const b = sise.clone(); b.rotation.y = Math.PI / 2; b.position.set(-1.0 + i * 0.4 + (r() - 0.5) * 0.05, 0.08 + j * 0.4, 0.16); b.scale.setScalar(0.85); raf.add(b); }
    }
    // ---- sol: demir kapı (yan duvarda)
    const KZ = 1.4, demir = mat(0x2a2c30, 0.55, 0.85), pas = mat(0x5a3220, 0.9, 0.3);
    const kapi = new THREE.Group(); kapi.position.set(-W - 0.02, 0, KZ); kapi.rotation.y = Math.PI / 2; g.add(kapi);
    kutu(kapi, 1.6, 2.3, 0.1, mat(0x1a1c20, 0.8, 0.5), 0, 1.15, 0); kutu(kapi, 1.3, 2.1, 0.1, demir, 0, 1.05, 0.05);
    for (const y of [0.4, 1.05, 1.7]) kutu(kapi, 1.32, 0.1, 0.03, pas, 0, y, 0.12);
    for (const x of [-0.5, 0.5]) for (const y of [0.4, 1.05, 1.7]) silindir(kapi, 0.03, 0.03, 0.03, demir, x, y, 0.13).rotation.x = Math.PI / 2;
    const capa = silindir(kapi, 0.08, 0.08, 0.03, mat(0xb08a3a, 0.35, 1), 0.45, 1.0, 0.13); capa.rotation.x = Math.PI / 2;
    // ---- ortada (arkada) pirinç kuşaklı sandık
    const sandik = new THREE.Group(); sandik.position.set(0.2, 0, -3.4); sandik.rotation.y = -0.15; g.add(sandik);
    const pirinc = mat(0xc9a24a, 0.3, 1);
    kutu(sandik, 1.3, 0.6, 0.75, ahsap, 0, 0.3, 0);
    const kapak = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.375, 1.3, 20, 1, false, 0, Math.PI), ahsap); kapak.rotation.z = Math.PI / 2; kapak.scale.set(0.45, 1, 1); kapak.position.y = 0.6; sandik.add(kapak);
    for (const x of [-0.45, 0.45]) kutu(sandik, 0.07, 0.62, 0.77, pirinc, x, 0.31, 0);
    kutu(sandik, 0.14, 0.18, 0.05, pirinc, 0, 0.5, 0.39);
    // ---- örtülü mobilyalar ve sandıklar (sağ ön, sol orta)
    const carsaf = mat(0x9a948a, 0.95);
    ortu(g, 1.0, 1.1, 0.9, W - 1.0, -1.0, carsaf, { tohum: 3, ry: -0.3, sirt: 0.5 });
    ortu(g, 0.8, 1.7, 0.5, -W + 0.9, -2.0, carsaf, { tohum: 5, ry: 0.2 });
    const kasa = await model('wooden_crate_01').catch(() => null);
    if (kasa) for (const [x, y, z, ry] of [[-2.4, 0, -1.2, 0.3], [-2.5, 0.35, -1.25, 0.1], [2.6, 0, -1.9, -0.2]]) { const k = kasa.clone(); k.position.set(x, y, z); k.rotation.y = ry; g.add(k); }
    const askeri = await model('old_military_crate', { boy: 0.8, eksen: 'x' }).catch(() => null);
    if (askeri) { askeri.position.set(-1.8, 0, 0.9); askeri.rotation.y = 0.5; g.add(askeri); }
    // ---- kafesli tavan lambası (zincirle sarkan) ve mumlar, fener
    const kafes = await model('caged_hanging_light').catch(() => null);
    kablo(g, [[0, DUZ + W - 0.05, -1.6], [0, 3.6, -1.6]], 0x1a1a1a, 0.01);
    if (kafes) { kafes.position.set(0, 3.6, -1.6); kafes.scale.setScalar(0.5); g.add(kafes); }
    golgesiz(kure(g, 0.04, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffa040, emissiveIntensity: 5 }), 0, 3.3, -1.6)); hale(g, 0, 3.3, -1.6, 1.2, 0xff9a40, 0.4);
    const alevler = [], isiklar = [];
    isiklar.push(isik(g, 0xffa050, 5, 0, 3.1, -1.6, 9));
    kutu(g, 0.6, 0.6, 0.6, ahsap, -W + 1.0, 0.3, 0.2);
    alevler.push(mum(g, -W + 0.95, 0.6, 0.2, 0.24, false), mum(g, -W + 1.12, 0.6, 0.28, 0.16, false));
    isiklar.push(isik(g, 0xff9a40, 5, -W + 1.0, 1.05, 0.35, 8));
    alevler.push(mum(sandik, 0.45, 0.78, 0, 0.12, false)); isiklar.push(isik(g, 0xff9030, 2.5, 0.65, 1.05, -3.3, 5));
    const fener = await model('Lantern_01', { boy: 0.45, eksen: 'y' }).catch(() => null);
    if (fener) { fener.position.set(W - 1.4, 0, -1.9); g.add(fener); }
    isiklar.push(isik(g, 0xffa050, 3.5, W - 1.4, 0.45, -1.7, 6)); hale(g, W - 1.4, 0.2, -1.9, 0.6, 0xff9040, 0.4);
    // duvar şamdanı (sağ duvar)
    alevler.push(mum(g, W - 0.25, 1.55, -0.2, 0.2, true)); kutu(g, 0.2, 0.04, 0.12, mat(0x2a2a2c, 0.5, 0.8), W - 0.15, 1.55, -0.2); isiklar.push(isik(g, 0xff9a40, 3, W - 0.5, 1.9, -0.2, 6));
    isikHavuzu(g, -W + 1.0, 0.4, 1.8, 0xff9a40, 0.18); isikHavuzu(g, 0, -1.8, 2.6, 0xff9a40, 0.12);
    const taban = isiklar.map(l => l.intensity);
    // örümcek ağları (köşeler)
    const agM = new THREE.MeshBasicMaterial({ map: orumcekAgi(), transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.5, color: 0x9a948a });
    for (const [x, y, z, ry, rz] of [[-W + 0.05, DUZ + 0.4, ARKA + 0.1, Math.PI / 2, 0], [W - 0.05, DUZ + 0.4, ARKA + 0.1, -Math.PI / 2, 0], [-1.2, 0.6, ARKA + 0.5, 0, 0], [2.6, 2.1, ARKA + 0.32, 0, Math.PI / 2]]) { const a = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), agM)); a.position.set(x, y, z); a.rotation.set(0, ry, rz); g.add(a); }
    // toz katmanı (ışık hüzmesinde) ve su birikintisi
    const tozM = new THREE.MeshBasicMaterial({ map: dumanDoku(), color: 0x8a6a4a, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
    const tozlar = []; for (let i = 0; i < 3; i++) { const d = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(3, 1.6), tozM)); d.position.set(-0.5 + i * 0.6, 1.6 + i * 0.4, -2.5 - i * 0.6); g.add(d); tozlar.push(d); }
    const birikinti = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), mat(0x1a1612, 0.03, 0, { transparent: true, opacity: 0.6, depthWrite: false }))); birikinti.rotation.x = -Math.PI / 2; birikinti.scale.set(1.4, 0.8, 1); birikinti.position.set(2.0, 0.004, -0.6); g.add(birikinti);
    const damla = golgesiz(new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), mat(0x9ab0c0, 0.05, 0, { transparent: true, opacity: 0.7 }))); g.add(damla);
    const halka = golgesiz(new THREE.Mesh(new THREE.RingGeometry(0.02, 0.03, 20), new THREE.MeshBasicMaterial({ color: 0x9ab0c0, transparent: true, opacity: 0.5, depthWrite: false }))); halka.rotation.x = -Math.PI / 2; halka.position.set(2.0, 0.008, -0.6); g.add(halka);
    const yTavan = DUZ + Math.sqrt(W * W - 4) - 0.1;
    const tozAnim = toz(g, [0, 1.2, 0], [4, 2.2, 8], { sayi: 160, renk: 0xffc890, boy: 0.012, guc: 0.6, tohum: 47 });
    return t => {
      titret(alevler, isiklar, t, taban); tozAnim(t);
      const d = (t % 3.1) / 3.1; damla.position.set(2.0, yTavan - d * d * yTavan, -0.6); damla.visible = d < 0.98;
      const h = ((t % 3.1) / 3.1 + 0.02) % 1; halka.scale.setScalar(1 + h * 8); halka.material.opacity = 0.22 * (1 - h);
      tozlar.forEach((p, i) => { p.position.x = -0.5 + i * 0.6 + Math.sin(t * 0.1 + i) * 0.3; p.material.opacity = 0.35; });
      uzakIsik.intensity = 4 * (0.85 + 0.15 * Math.sin(t * 8) * Math.sin(t * 2.9));
    };
  }
};
