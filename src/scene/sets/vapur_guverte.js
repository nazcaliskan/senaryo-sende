import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { pencereMat, levha, kablo } from './_prosedur.js';
import { su, karsiKiyi } from '../dis.js';

// Vapurun güvertesi (gece, fırtına): ıslak tahta güverte, korkuluklar, cankurtaran simidi, baca, kaptan köşkünün
// ışıklı camı, rüzgârda sallanan lamba, yağmur, dalgalı su ve uzakta Haydarpaşa'ya doğru silik ışıklar.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [12, 120] },
  async kur(g, { doku, kalite }) {
    const [tahta] = await Promise.all([doku('weathered_planks', 0.6, 0.6, { color: 0x6a5a4a, roughness: 0.35 })]);
    const suAnim = kalite === 'dusuk' ? (() => { duzlem(g, 400, 400, mat(0x0a1420, 0.1, 0.3), 0, -2, -80, -Math.PI / 2); return () => {}; })()
      : su(g, { y: -2.0, z: -60, boyut: 300, renk: 0x081420, gunes: new THREE.Vector3(0.2, 0.1, -1), gunesRenk: 0x303848, bozulma: 6 });
    const kiyi = karsiKiyi(g, { z: -140, genislik: 260, sayi: 140, renk: 0x060a12 });
    kutu(g, 8, 0.15, 16, tahta, 0, -0.08, -3);
    for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) silindir(g, 0.03, 0.03, 1.0, mat(0xe8e4dc, 0.5, 0.3), s * 3.9, 0.5, 4 - i * 2); kutu(g, 0.06, 0.06, 16, mat(0xe8e4dc, 0.5, 0.3), s * 3.9, 1.0, -3); }
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 10, 24), mat(0xe8402a, 0.6)); c.position.set(s * 3.85, 1.3, -1.5); c.rotation.y = Math.PI / 2; g.add(c); }
    silindir(g, 0.6, 0.7, 3.5, mat(0xe8e2d4, 0.6), 0, 1.75, -8); kutu(g, 1.45, 0.25, 1.45, mat(0x1a1a1a, 0.6), 0, 3.4, -8);
    kutu(g, 4, 2.4, 2.5, mat(0xe8e2d4, 0.6), 0, 1.2, -5.2); for (let i = 0; i < 4; i++) { levha(g, 0.62, 0.55, pencereMat(true, 50 + i), -1.2 + i * 0.8, 1.7, -3.94).userData.golgesiz = true; kutu(g, 0.72, 0.06, 0.06, mat(0x3a3a3a, 0.4, 0.6), -1.2 + i * 0.8, 1.41, -3.92); kutu(g, 0.72, 0.06, 0.06, mat(0x3a3a3a, 0.4, 0.6), -1.2 + i * 0.8, 1.99, -3.92); }
    // kamara: panel derzleri, perçin hattı, kapı, üst korkuluk, çatı kenarı, yanında bank ve halat
    for (let i = 0; i < 6; i++) kutu(g, 0.012, 2.4, 0.01, mat(0xc8c2b4, 0.6), -2 + i * 0.8, 1.2, -3.94);
    kutu(g, 4.1, 0.08, 2.6, mat(0x2a2a2a, 0.5, 0.4), 0, 2.44, -5.2); for (let i = 0; i < 9; i++) silindir(g, 0.015, 0.015, 0.45, mat(0xe8e4dc, 0.5, 0.3), -1.9 + i * 0.475, 2.7, -3.98);
    kutu(g, 4.0, 0.03, 0.03, mat(0xe8e4dc, 0.5, 0.3), 0, 2.93, -3.98);
    kutu(g, 0.75, 1.9, 0.04, mat(0x6a4a30, 0.5), 1.65, 0.95, -3.93); kure(g, 0.03, mat(0xc9a24a, 0.3, 1), 1.38, 1.0, -3.9);
    kutu(g, 4.0, 0.12, 0.06, mat(0x2a2a2a, 0.5), 0, 0.06, -3.93);
    for (const x of [-1.6, -0.4]) { kutu(g, 1.1, 0.05, 0.4, mat(0x6a4a30, 0.6), x + 0.55, 0.45, -3.7); for (const dx of [0.1, 1.0]) kutu(g, 0.05, 0.45, 0.35, mat(0x2a2a2a, 0.5, 0.5), x + dx, 0.22, -3.7); }
    for (let i = 0; i < 5; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.28 - i * 0.04, 0.03, 6, 20), mat(0xb89a6a, 0.9)); h.rotation.x = Math.PI / 2; h.position.set(2.9, 0.03 + i * 0.05, -2.5); g.add(h); }
    const lamba = new THREE.Group(); lamba.position.set(1.5, 2.6, -2); g.add(lamba);
    silindir(lamba, 0.005, 0.005, 0.5, mat(0x222222), 0, -0.25, 0); kure(lamba, 0.09, isikli(0xffd090, 4), 0, -0.55, 0).userData.golgesiz = true;
    const lIsik = isik(lamba, 0xffc880, 8, 0, -0.6, 0, 0);
    // yağmur
    const N = 1500, p = new Float32Array(N * 3); for (let i = 0; i < N; i++) { p[i * 3] = (Math.random() - 0.5) * 16; p[i * 3 + 1] = Math.random() * 8; p[i * 3 + 2] = -10 + Math.random() * 14; }
    const yg = new THREE.BufferGeometry(); yg.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const yagmur = new THREE.Points(yg, new THREE.PointsMaterial({ color: 0xa8b8d0, size: 0.03, transparent: true, opacity: 0.6, depthWrite: false })); g.add(yagmur);
    const simsek = new THREE.DirectionalLight(0xd8e4ff, 0); simsek.position.set(-10, 20, -20); g.add(simsek); let sonraki = 3, c = 0;
    return (t, m, dt) => {
      suAnim(t); kiyi(t); dt = dt || 0.016;
      lamba.rotation.z = Math.sin(t * 1.3) * 0.25; lamba.rotation.x = Math.sin(t * 0.9) * 0.12;
      const a = yg.attributes.position; for (let i = 0; i < N; i++) { let y = a.getY(i) - dt * 9; if (y < 0) y = 8; a.setY(i, y); a.setX(i, a.getX(i) + dt * 1.5); if (a.getX(i) > 8) a.setX(i, -8); } a.needsUpdate = true;
      sonraki -= dt; if (sonraki < 0) { sonraki = 4 + Math.random() * 7; c = 0.4; } simsek.intensity = c > 0 ? (Math.sin(c * 50) > 0 ? 6 : 1.5) : 0; c = Math.max(0, c - dt);
      lIsik.intensity = 8 * (0.9 + 0.1 * Math.sin(t * 20));
    };
  }
};
