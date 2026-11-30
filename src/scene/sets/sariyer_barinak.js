import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar } from '../dis.js';

// Sarıyer balıkçı barınağı (gece): beton mendirek, kayalık, demir halkalar, ağ yığınları, bağlı balıkçı tekneleri
// (biri Yaşar'ın "Ümit"i), kulübe ve tek ampul, uzakta Karadeniz'e açılan karanlık.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [18, 160] },
  async kur(g, { doku, kalite }) {
    const [beton, tas, ahsap] = await Promise.all([doku('stone_tiles', 0.5, 0.5, { color: 0x8a8a84 }), doku('castle_brick_07', 0.6, 0.6, { color: 0x6a6660 }), doku('weathered_planks', 1, 1)]);
    const suAnim = kalite === 'dusuk' ? (() => { duzlem(g, 400, 400, mat(0x0a1a2e, 0.12, 0.3), 0, -0.5, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: -0.5, z: -60, boyut: 260, renk: 0x081a2a, gunes: new THREE.Vector3(0.4, 0.12, -1), gunesRenk: 0x505868, bozulma: 3.5 });
    const kiyi = karsiKiyi(g, { z: -120, genislik: 200, sayi: 120 }); yildizlar(g, 700);
    kutu(g, 6, 0.5, 18, beton, -1, -0.25, -3);                                            // mendirek
    for (let i = 0; i < 10; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5 + Math.random() * 0.6, 0), tas); r.position.set(2.6 + Math.random() * 1.5, -0.3 + Math.random() * 0.3, 2 - i * 1.6); r.rotation.set(Math.random(), Math.random(), Math.random()); g.add(r); }
    // demir halkalar, biri atkılı
    for (const z of [-1, -4, -7]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.015, 8, 16), mat(0x3a2a20, 0.6, 0.7)); h.position.set(1.95, 0.05, z); h.rotation.y = Math.PI / 2; g.add(h); }
    const atki = kutu(g, 0.08, 0.02, 0.5, mat(0x8a2a2a, 0.9), 2.05, -0.1, -4.2); atki.rotation.z = -0.8;
    // ağ yığınları ve kasalar
    for (const [x, z] of [[-2.8, -0.5], [-3.2, -2.4]]) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), mat(0x2a5a4a, 1)); a.scale.y = 0.35; a.position.set(x, 0.12, z); g.add(a); }
    kutu(g, 0.6, 0.35, 0.4, mat(0x4a7aa8, 0.6), -2.4, 0.18, -4.2); kutu(g, 0.6, 0.35, 0.4, mat(0xc8a03a, 0.6), -2.5, 0.53, -4.1);
    // tekneler
    const tekne = (x, z, r, renk) => { const t = new THREE.Group(); t.position.set(x, -0.45, z); t.rotation.y = r; g.add(t);
      const k = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.6, 5, 16, 1, true, Math.PI * 0.5, Math.PI), mat(renk, 0.6, 0, { side: THREE.DoubleSide })); k.rotation.x = Math.PI / 2; k.scale.set(1, 1, 0.6); t.add(k);
      kutu(t, 1.4, 0.05, 4.8, ahsap, 0, -0.04, 0); kutu(t, 1.0, 0.9, 1.2, mat(0xe8e2d4, 0.6), 0, 0.45, -0.6); return t; };
    const t1 = tekne(4.8, -5, 0.15, 0xe8e2d8), t2 = tekne(-4.6, -8, -0.2, 0x2a5a8a);
    // kulübe ve ampul
    kutu(g, 2.4, 2.4, 2.0, ahsap, -3.0, 1.2, 3.2); kutu(g, 2.6, 0.1, 2.2, mat(0x5a4a3a, 0.7), -3.0, 2.45, 3.2);
    kure(g, 0.07, isikli(0xffd090, 5), -1.75, 2.2, 2.4).userData.golgesiz = true;
    const amp = isik(g, 0xffc080, 18, -1.6, 2.1, 2.2, 0);
    return t => { suAnim(t); kiyi(t); t1.position.y = -0.45 + Math.sin(t * 1.1) * 0.06; t2.position.y = -0.45 + Math.sin(t * 0.9 + 1) * 0.06; amp.intensity = 18 * (Math.sin(t * 31) > -0.97 ? 1 : 0.3); };
  }
};
