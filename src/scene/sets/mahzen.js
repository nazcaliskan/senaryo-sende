import * as THREE from 'three';
import { mat, kutu, silindir, isik, mum, titret } from './_ortak.js';

// Mahzen: kesme taş duvarlar, taş döşeme, ahşap kirişler, şarap fıçıları ve raflar, eski sandıklar,
// paslı demir kapı, pirinç kuşaklı sandık, mumlar ve fener. Işık yalnızca mum ve fenerden gelir.
export default {
  hdri: 'castle_zavelstein_cellar',
  bilgi: { sis: [8, 30] },
  async kur(g, { doku, model }) {
    const [tas, zemin, kiris, ahsap] = await Promise.all([doku('castle_brick_07', 0.7, 0.7), doku('stone_tiles', 0.6, 0.6), doku('dark_wooden_planks', 1, 1), doku('weathered_planks', 1, 1, { color: 0x9a7a5a })]);
    kutu(g, 12, 0.1, 12, zemin, 0, -0.05, -2);
    kutu(g, 12, 4.4, 0.4, tas, 0, 2.2, -5.2);
    for (const x of [-5, 5]) kutu(g, 0.4, 4.4, 12, tas, x, 2.2, -2);
    const tavan = kutu(g, 12, 0.3, 12, tas, 0, 4.3, -2); tavan.userData.golgesiz = true;
    for (const z of [-4, -2, 0, 2]) kutu(g, 10, 0.28, 0.32, kiris, 0, 4.0, z).userData.golgesiz = true;
    // fıçılar
    // ahşap fıçı: şişkin gövde (döner yüzey) ve demir çemberler
    const fici = new THREE.Group(), cember = mat(0x2a2a2c, 0.5, 0.8);
    const profil = []; for (let i = 0; i <= 12; i++) { const t = i / 12; profil.push(new THREE.Vector2(0.36 + Math.sin(t * Math.PI) * 0.07, t * 1.0)); }
    const govde = new THREE.Mesh(new THREE.LatheGeometry(profil, 28), kiris); fici.add(govde);
    for (const y of [0.1, 0.32, 0.68, 0.9]) { const r = 0.36 + Math.sin(y * Math.PI) * 0.07 + 0.006; const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.04, 28, 1, true), cember); c.position.y = y; fici.add(c); }
    for (const y of [0.0, 1.0]) { const k = new THREE.Mesh(new THREE.CircleGeometry(0.36, 28), kiris); k.rotation.x = y ? -Math.PI / 2 : Math.PI / 2; k.position.y = y; fici.add(k); }
    for (const [x, z, r] of [[-3.9, -4.3, 0.3], [-3.9, -3.1, -0.2], [-4.0, -1.9, 0.9], [3.9, -1.2, 0.4]]) { const f = fici.clone(); f.position.set(x, 0, z); f.rotation.y = r; g.add(f); }
    const yatik = fici.clone(); yatik.rotation.z = Math.PI / 2; yatik.position.set(-3.1, 1.48, -3.7); g.add(yatik);
    // şarap rafı
    const raf = new THREE.Group(); raf.position.set(3.6, 0, -4.75); g.add(raf);
    for (const y of [0.05, 0.75, 1.45, 2.15]) kutu(raf, 2.2, 0.06, 0.45, ahsap, 0, y, 0);
    for (const x of [-1.08, 1.08]) kutu(raf, 0.06, 2.3, 0.45, ahsap, x, 1.15, 0);
    const sise = mat(0x1d3a24, 0.15, 0, { transparent: true, opacity: 0.9 });
    for (let k = 0; k < 3; k++) for (let i = 0; i < 9; i++) { const b = silindir(raf, 0.04, 0.04, 0.32, sise, -0.9 + i * 0.225, 0.3 + k * 0.7, 0, 10); b.rotation.x = Math.PI / 2; }
    // sandıklar
    const kasa = await model('old_military_crate', { boy: 0.8, eksen: 'x' }); kasa.position.set(-1.8, 0, -2.4); kasa.rotation.y = 0.3; g.add(kasa);
    // demir kapı
    const demir = mat(0x2a2c30, 0.55, 0.85), pas = mat(0x5a3220, 0.9, 0.3);
    kutu(g, 1.9, 2.8, 0.15, mat(0x1a1c20, 0.8, 0.5), 0, 1.4, -4.95); kutu(g, 1.5, 2.5, 0.12, demir, 0, 1.25, -4.88);
    for (const y of [0.4, 1.25, 2.1]) kutu(g, 1.52, 0.1, 0.03, pas, 0, y, -4.81);
    for (const x of [-0.6, 0.6]) for (const y of [0.4, 1.25, 2.1]) silindir(g, 0.03, 0.03, 0.03, demir, x, y, -4.8).rotation.x = Math.PI / 2;
    const capa = silindir(g, 0.08, 0.08, 0.03, mat(0xb08a3a, 0.35, 1), 0.5, 1.2, -4.8); capa.rotation.x = Math.PI / 2;
    // sandık: ahşap, pirinç kuşak ve kilit
    const sandik = new THREE.Group(); sandik.position.set(0, 0, -2.9); g.add(sandik);
    const pirinc = mat(0xc9a24a, 0.3, 1);
    kutu(sandik, 1.4, 0.62, 0.8, ahsap, 0, 0.31, 0);
    const kapak = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.4, 20, 1, false, 0, Math.PI), ahsap); kapak.rotation.z = Math.PI / 2; kapak.scale.set(0.45, 1, 1); kapak.position.y = 0.62; sandik.add(kapak);
    for (const x of [-0.5, 0.5]) { kutu(sandik, 0.07, 0.64, 0.82, pirinc, x, 0.31, 0); }
    kutu(sandik, 0.14, 0.18, 0.05, pirinc, 0, 0.52, 0.42);
    // mumlar ve fener
    const alevler = [], isiklar = [];
    kutu(g, 0.6, 0.6, 0.6, ahsap, -1.7, 0.3, -1.2);
    alevler.push(mum(g, -1.65, 0.6, -1.2, 0.24, false), mum(g, -1.82, 0.6, -1.12, 0.16, false));
    isiklar.push(isik(g, 0xff9a40, 6, -1.7, 1.05, -1.1, 9));
    alevler.push(mum(sandik, 0.45, 0.8, 0, 0.12, false)); isiklar.push(isik(g, 0xff9030, 2.5, 0.45, 1.05, -2.8, 5));
    const fener = await model('Lantern_01', { boy: 0.45, eksen: 'y' }); fener.position.set(1.6, 0, -4.2); g.add(fener);
    isiklar.push(isik(g, 0xffa050, 3.5, 1.6, 0.4, -4.0, 6));
    const taban = isiklar.map(l => l.intensity);
    // damla: tavandan düşen tek damla
    const damla = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), mat(0x9ab0c0, 0.05, 0, { transparent: true, opacity: 0.7 })); damla.userData.golgesiz = true; g.add(damla);
    return t => {
      titret(alevler, isiklar, t, taban);
      const d = (t % 3.1) / 3.1; damla.position.set(2.6, 4.1 - d * d * 4.1, -0.8); damla.visible = d < 0.98;
    };
  }
};
