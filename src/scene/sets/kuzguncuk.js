import * as THREE from 'three';
import { mat, kutu, silindir, duzlem, isik, isikli } from './_ortak.js';
import { gokyuzu } from '../dis.js';
import { agac, saksi, cicekTarhi, kablo } from './_prosedur.js';

// Kuzguncuk: yokuş üstünde iki katlı, boyası dökülmüş mavi ahşap ev; arnavut kaldırımlı dar yokuş,
// sokağa sarkan incir ağacı, kapağı kilitli taş kuyu, yan bahçede komşunun semaveri ve tahta masası.
export default {
  hdri: 'qwantani_morning_puresky',
  bilgi: { gok: true, sis: [30, 160], isikYon: [6, 9, 4] },
  async kur(g, { doku, model }) {
    const [tas, cakil, ahsap, kiremit, tugla] = await Promise.all([doku('cobblestone_01', 0.7, 0.7), doku('gravel_floor', 0.6, 0.6, { color: 0x9a9080 }),
      doku('weathered_planks', 0.6, 0.6, { color: 0x6f94b8 }), doku('clay_roof_tiles', 0.6, 0.6), doku('stone_tiles', 0.6, 0.6, { color: 0xb0a898 })]);
    ahsap.map = null; ahsap.color.set(0x5f88b4); ahsap.roughness = 0.85; ahsap.needsUpdate = true;   // boyalı tahta: doku yalnızca kabartma (normal) olarak
    gokyuzu(g, { yukseklik: 28, yon: 120, bulanik: 4 });
    // yokuş: hafif eğimli kaldırım
    const yol = duzlem(g, 6, 40, tas, 3.5, 0.2, -8, -Math.PI / 2 + 0.06); void yol;
    duzlem(g, 30, 30, cakil, -6, 0, -6, -Math.PI / 2);
    // mavi ahşap ev
    const ev = new THREE.Group(); ev.position.set(-1.5, 0, -7.5); g.add(ev);
    kutu(ev, 7, 6, 5, ahsap, 0, 3, 0);
    kutu(ev, 7.2, 0.15, 5.2, mat(0xe8e2d6, 0.8), 0, 3, 0);
    const cati = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 5.2, 2.2, 4, 1), kiremit); cati.rotation.y = Math.PI / 4; cati.scale.set(1, 1, 0.75); cati.position.y = 7.1; ev.add(cati);
    const pencere = (x, y, acik) => { kutu(ev, 1.0, 1.4, 0.08, acik ? isikli(0x302820, 0.2) : mat(0x1c242c, 0.15, 0.3), x, y, 2.53); kutu(ev, 1.2, 0.08, 0.2, mat(0xe8e2d6, 0.7), x, y - 0.74, 2.6); kutu(ev, 1.2, 0.08, 0.12, mat(0xe8e2d6, 0.7), x, y + 0.74, 2.56); };
    for (const x of [-2.2, 2.2]) { pencere(x, 1.9); pencere(x, 4.6); } pencere(0, 4.6, true);
    kutu(ev, 1.2, 2.3, 0.1, mat(0x3a2a1c, 0.7), 0, 1.15, 2.55); kutu(ev, 1.6, 0.2, 0.8, tugla, 0, 0.1, 2.9);
    silindir(ev, 0.03, 0.03, 0.4, mat(0x8a7a3a, 0.3, 1), 0.4, 1.1, 2.62).rotation.x = Math.PI / 2;  // sürgü kolu
    // dökülmüş boya lekeleri
    for (let i = 0; i < 14; i++) { const s = duzlem(ev, 0.2 + Math.random() * 0.4, 0.1 + Math.random() * 0.3, mat(0xc8bca8, 0.95), -3.3 + Math.random() * 6.6, 0.4 + Math.random() * 5.2, 2.52 + i * 0.0005); s.userData.golgesiz = true; }
    // incir ağacı (sokağa sarkar)
    agac(g, 3.0, -4.2, 1.25, 7);
    // pencere önlerinde saksılar (sardunya), kapı önünde çiçekler, evden direğe elektrik kabloları
    for (const x of [-2.2, 2.2]) for (let i = 0; i < 3; i++) saksi(g, -1.5 + x - 0.35 + i * 0.35, 3.9, -7.5 + 2.62, { boy: 0.18, renk: 0xb8603a, tohum: i + (x > 0 ? 5 : 1) });
    cicekTarhi(g, -3.2, -4.4, 2.2, 0.6, { tohum: 8, renkler: [0xe83a4a, 0xff6a8a, 0xffffff] });
    silindir(g, 0.08, 0.1, 7, mat(0x5a4a3a, 0.9), 5.8, 3.5, -2, 8);
    kablo(g, [[-2.2, 5.6, -5.0], [1.5, 5.0, -3.6], [5.8, 6.6, -2]], 0x151515, 0.012); kablo(g, [[-2.4, 5.3, -5.0], [1.6, 4.7, -3.5], [5.8, 6.3, -2]], 0x151515, 0.01);
    // taş kuyu, kilitli kapak
    silindir(g, 0.7, 0.75, 0.8, tugla, -4.6, 0.4, -2.8, 20); silindir(g, 0.74, 0.74, 0.06, mat(0x4a3a2a, 0.7), -4.6, 0.83, -2.8, 20);
    kutu(g, 0.12, 0.1, 0.04, mat(0x3a3a3a, 0.5, 0.8), -4.6, 0.86, -2.07);
    // komşu bahçesi: tahta masa, semaver
    kutu(g, 1.2, 0.05, 0.7, mat(0x7a5a3a, 0.7), -5.2, 0.72, 0.4); for (const [x, z] of [[-5.7, 0.15], [-4.7, 0.15], [-5.7, 0.65], [-4.7, 0.65]]) kutu(g, 0.05, 0.7, 0.05, mat(0x5a4030, 0.7), x, 0.35, z);
    silindir(g, 0.13, 0.16, 0.42, mat(0xd8b060, 0.25, 1), -5.3, 0.96, 0.4, 20); silindir(g, 0.06, 0.08, 0.12, mat(0xd8b060, 0.25, 1), -5.3, 1.24, 0.4, 16);
    for (const x of [-4.95, -4.75]) silindir(g, 0.03, 0.025, 0.08, mat(0xb03020, 0.2, 0, { transparent: true, opacity: 0.85 }), x, 0.79, 0.45, 10);
    kutu(g, 0.06, 1.0, 6, mat(0x5a4a3a, 0.8), -3.6, 0.5, 0.8);                                     // çit
    const pencereIsik = isik(g, 0xffd8a0, 1.5, -1.5, 4.6, -4.6, 4);
    return t => { pencereIsik.intensity = 1.5 + Math.sin(t * 0.7) * 0.2; };
  }
};
