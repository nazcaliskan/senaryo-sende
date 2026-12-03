import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, isikli } from './_ortak.js';
import { ortu, kumasMat, bardak, cerceve } from './_prosedur.js';
import { duvarKagidi } from './_gece.js';
import { huzme, huzmeAnim, toz, neon as neonTabela, kir } from './_sinema.js';

// Eski gazino: eskimiş ahşap zemin, kadife sahne perdeleri, sahne ve mikrofon, örtülü yuvarlak masalar,
// avize, bar ve şişeler, pembe neon, papağan kafesi. Işıklar sıcak ve loş. Damask duvar kâğıdı ve ahşap lambri,
// cilalı dans pisti (yerel yansıma probu), sahne spotlarının dumanlı havadaki konileri ve süzülen toz, neon tabela.
function golgesiz2(m) { m.userData.golgesiz = true; return m; }

export default {
  hdri: 'warm_bar',
  bilgi: { sis: [12, 40] },
  async kur(g, { doku, model }) {
    const [zemin, kadife, duvar] = await Promise.all([doku('wood_floor_worn', 0.5, 0.5, { roughness: 0.55 }), doku('velour_velvet', 0.8, 0.8, { color: 0x9a1828 }), doku('plastered_wall', 0.5, 0.5, { color: 0x6a2a2a })]);
    kutu(g, 30, 0.1, 30, zemin, 0, -0.05, -5);
    const dk = duvarKagidi('#4a1a1c', '#6a2a26', 3).clone(); dk.repeat.set(0.9, 0.9); dk.needsUpdate = true;
    const kagit = new THREE.MeshStandardMaterial({ map: dk, roughness: 0.85 }), lambri = mat(0x3a1e12, 0.45);
    for (const x of [-9, 9]) { kutu(g, 0.3, 6, 20, kagit, x, 3, -5); const s = Math.sign(x); kutu(g, 0.06, 1.2, 20, lambri, x - s * 0.18, 0.6, -5); kutu(g, 0.1, 0.06, 20, mat(0xc9a24a, 0.35, 0.8), x - s * 0.2, 1.22, -5);
      kir(g, 'dip', 20, 0.8, x - s * 0.22, 0.4, -5, { ry: -s * Math.PI / 2, renk: 0x100806, guc: 0.4, tohum: 5 }); kir(g, 'is', 20, 1.6, x - s * 0.16, 5.2, -5, { ry: -s * Math.PI / 2, renk: 0x0a0604, guc: 0.5, tohum: 6 }); }
    void duvar;
    kutu(g, 9, 0.5, 3, mat(0x2a1810, 0.6), 0, 0.25, -7.5);                                            // sahne
    for (let i = 0; i < 15; i++) kutu(g, 0.75, 6, 0.3 + (i % 2) * 0.15, kadife, -5.3 + i * 0.75, 3, -9);
    kutu(g, 12, 0.8, 0.6, kadife, 0, 5.8, -8.6);
    const sahneIsik = [];
    for (const x of [-2.2, 0, 2.2]) { kure(g, 0.12, isikli(0xfff0c0, 4), x, 5.2, -7.2).userData.golgesiz = true; sahneIsik.push(isik(g, 0xffd8a0, 6, x, 4.6, -6.8, 8));
      huzme(g, [x, 5.2, -7.2], [x * 0.6, 0.5, -7.4], { r0: 0.1, r1: 1.1, renk: 0xffe2b8, guc: 0.2, kenar: 1.3 }); }
    const tozAnim = toz(g, [0, 3, -7.2], [6, 5, 2], { sayi: 200, renk: 0xffe0b0, boy: 0.016, guc: 0.9, tohum: 14 });
    silindir(g, 0.02, 0.02, 1.4, mat(0xc0c0c0, 0.2, 1), 0, 1.2, -7.2); kure(g, 0.07, mat(0x222222, 0.5, 0.5), 0, 1.95, -7.2);
    // masalar
    const [masa, avize, sandalye] = await Promise.all([model('round_wooden_table_01', { boy: 1.3, eksen: 'x' }), model('Chandelier_02', { boy: 1.2 }), model('dining_chair_02', { boy: 0.95, eksen: 'y' }).catch(() => null)]);
    const ortuM = kumasMat(0xf2ece0, { roughness: 0.9 }), rakiM = mat(0xeef4f0, 0.05, 0, { transparent: true, opacity: 0.6 });
    const mumlar = [];
    for (const [x, z, s] of [[0, -2.3, 1.4], [-3.6, -4.2, 1], [3.6, -4.2, 1], [-5.6, -1.6, 1], [5.6, -1.6, 1]]) {
      const m = masa.clone(); m.scale.multiplyScalar(s); m.position.set(x, 0, z); g.add(m);
      const b = new THREE.Box3().setFromObject(m), y = b.max.y;
      const o = ortu(g, 1.45 * s, 0.32, 1.45 * s, x, z, ortuM, { tohum: Math.round(x * 3 + 20), yuvarlak: true }); o.position.y = y - 0.3;
      // masa üstü: rakı şişesi, kadehler, meze tabakları
      silindir(g, 0.04, 0.045, 0.28, rakiM, x + 0.18 * s, y + 0.16, z - 0.1, 12); silindir(g, 0.014, 0.014, 0.06, mat(0x1a1a1a, 0.4), x + 0.18 * s, y + 0.33, z - 0.1, 8);
      for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + 0.4; bardak(g, x + Math.cos(a) * 0.38 * s, y + 0.02, z + Math.sin(a) * 0.38 * s, 0.5); silindir(g, 0.09, 0.07, 0.02, mat(0xf8f6f0, 0.3), x + Math.cos(a + 0.5) * 0.25 * s, y + 0.03, z + Math.sin(a + 0.5) * 0.25 * s, 16); }
      if (sandalye) for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + (x > 0 ? 0.6 : -0.2) + Math.PI / 2; if (z > -2.5 && Math.sin(a) > 0.3) continue; const c = sandalye.clone(); c.position.set(x + Math.cos(a) * 0.95 * s, 0, z + Math.sin(a) * 0.95 * s); c.rotation.y = -a - Math.PI / 2; g.add(c); }
      kure(g, 0.04, isikli(0xffb050, 2), x, y + 0.12, z).userData.golgesiz = true; mumlar.push(isik(g, 0xffa050, 1.2, x, y + 0.3, z, 3));
    }
    avize.position.set(0, 3.4, -3); g.add(avize); isik(g, 0xffd0a0, 10, 0, 3.4, -3, 12);
    // tavan, sahne önü ışıkları, duvarda eski plak ve fotoğraflar
    kutu(g, 18, 0.2, 20, mat(0x140a08, 0.9), 0, 6.1, -5).userData.golgesiz = true;
    for (let i = 0; i < 9; i++) golgesiz2(kure(g, 0.05, isikli(0xffd8a0, 3), -4 + i, 0.52, -6.05));
    for (const [z, t] of [[-6.5, 1], [-4.5, 2], [-2.5, 3]]) cerceve(g, 0.5, 0.65, -8.84, 2.6, z, { ry: Math.PI / 2, tohum: t + 40, tur: t % 2 ? 'soyut' : 'manzara', renk: 0xc9a24a });
    for (const z of [-7, -5, -3]) { silindir(g, 0.2, 0.2, 0.01, mat(0x0a0a0a, 0.3), 8.6 - 0.01, 3.4, z, 32).rotation.z = Math.PI / 2; }
    // bar
    kutu(g, 0.6, 1.1, 5, mat(0x3a2014, 0.4), 8, 0.55, -4); kutu(g, 0.7, 0.06, 5.1, mat(0x8a6a4a, 0.25, 0.3), 8, 1.12, -4); kutu(g, 0.3, 3, 5, mat(0x1a0c08, 0.7), 8.75, 1.5, -4);
    const sise = [0x3fa060, 0xc09030, 0x9a3030].map(c => mat(c, 0.1, 0, { transparent: true, opacity: 0.85 }));
    for (let i = 0; i < 12; i++) silindir(g, 0.05, 0.06, 0.32, sise[i % 3], 8.6, 1.85 + (i % 2) * 0.7, -6.2 + i * 0.4, 10);
    isik(g, 0xffb070, 3, 7.6, 2.2, -4, 6);
    // neon
    const neon = kutu(g, 3.2, 0.06, 0.04, new THREE.MeshStandardMaterial({ color: 0x200010, emissive: 0xff3a9a, emissiveIntensity: 4 }), -6.5, 3.05, -8.7); neon.userData.golgesiz = true;
    const tabelaN = neonTabela(g, 'Gazino', -6.5, 3.7, -8.68, { en: 2.6, boy: 0.85, renk: 0xff3a9a, guc: 2.6, isik: 3, menzil: 7, titreme: true, cerceve: false });
    // papağan kafesi
    const kf = new THREE.Group(); g.add(kf); kf.position.set(3.6, 0.5, -6.9);
    silindir(kf, 0.03, 0.03, 1.5, mat(0xc9a84a, 0.3, 1), 0, 0.75, 0);
    const kafes = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 1, roughness: 0.3, wireframe: true })); kafes.position.y = 1.9; kf.add(kafes);
    const kus = kure(kf, 0.15, mat(0x2fb050, 0.6), 0, 1.75, 0); kure(kf, 0.1, mat(0x3fc060, 0.6), 0.02, 1.95, 0.05);
    const gaga = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 8), mat(0xffb020, 0.5)); gaga.position.set(0.02, 1.94, 0.17); gaga.rotation.x = Math.PI / 2; kf.add(gaga);
    const taban = mumlar.map(l => l.intensity);
    return t => { kus.position.y = 1.75 + Math.abs(Math.sin(t * 2.2)) * 0.04; mumlar.forEach((l, i) => { l.intensity = taban[i] * (0.85 + 0.15 * Math.sin(t * 10 + i * 2)); }); neon.material.emissiveIntensity = 4 * (Math.sin(t * 37) > -0.95 ? 1 : 0.3); tabelaN.anim(t); tozAnim(t); huzmeAnim(t); void sahneIsik; };
  }
};
