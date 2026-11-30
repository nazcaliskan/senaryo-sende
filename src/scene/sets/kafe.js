import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, isikli } from './_ortak.js';

// Mahalle kafesi: tuğla duvar, ahşap tezgâh ve espresso makinesi, tebeşir tahtası menü, küçük yuvarlak masalar,
// sarkıt ampuller, raflarda kavanozlar, vitrinde yağmurlu sokak.
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [10, 30] },
  async kur(g, { doku, model }) {
    const [zemin, tugla, ahsap] = await Promise.all([doku('wood_floor', 0.5, 0.5), doku('red_brick', 0.6, 0.6, { color: 0xc8a090 }), doku('dark_wooden_planks', 0.8, 0.8, { color: 0xa07a5a })]);
    kutu(g, 11, 0.1, 10, zemin, 0, -0.05, -1.5);
    kutu(g, 11, 3.4, 0.2, tugla, 0, 1.7, -5); for (const x of [-5.5, 5.5]) kutu(g, 0.2, 3.4, 10, tugla, x, 1.7, -1.5);
    kutu(g, 11, 0.12, 10, mat(0x3a3430, 0.9), 0, 3.4, -1.5).userData.golgesiz = true;
    // tezgâh
    kutu(g, 4.2, 1.05, 0.8, ahsap, 1.8, 0.525, -3.8); kutu(g, 4.3, 0.06, 0.9, mat(0xe8e2d4, 0.3), 1.8, 1.08, -3.8);
    kutu(g, 0.7, 0.55, 0.5, mat(0xb8bcc0, 0.25, 1), 2.6, 1.38, -3.9); kutu(g, 0.3, 0.12, 0.3, mat(0x222222, 0.4), 2.6, 1.2, -3.6);
    for (let i = 0; i < 5; i++) silindir(g, 0.05, 0.04, 0.09, mat([0xffffff, 0xd8c8a8, 0x9ab8c8][i % 3], 0.4), 0.6 + i * 0.2, 1.16, -3.6);
    // raflar ve kavanozlar
    for (const y of [1.6, 2.2]) { kutu(g, 3, 0.05, 0.3, ahsap, 1.8, y, -4.8); for (let i = 0; i < 9; i++) silindir(g, 0.07, 0.07, 0.22, mat(0xcfe0e8, 0.1, 0, { transparent: true, opacity: 0.55 }), 0.6 + i * 0.3, y + 0.14, -4.8); }
    // tebeşir tahtası menü
    const c = document.createElement('canvas'); c.width = 512; c.height = 384; const k = c.getContext('2d');
    k.fillStyle = '#1e2420'; k.fillRect(0, 0, 512, 384); k.fillStyle = '#f2efe6'; k.font = '700 44px Georgia'; k.textAlign = 'center'; k.fillText('BUGÜN', 256, 66);
    k.font = '30px Georgia'; ['Türk kahvesi', 'Filtre kahve', 'Demleme çay', 'Havuçlu kek', 'Limonata'].forEach((s, i) => k.fillText(s, 256, 130 + i * 50));
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.95 })); m.position.set(-1.6, 2.1, -4.88); g.add(m);
    // masalar
    const masa = await model('round_wooden_table_01', { boy: 0.75, eksen: 'x' }).catch(() => null);
    const sandalye = await model('dining_chair_02', { boy: 0.95, eksen: 'y' }).catch(() => null);
    for (const [x, z] of [[-3.2, -1.5], [-3.2, 0.8], [3.6, -0.6]]) {
      if (masa) { const t = masa.clone(); t.position.set(x, 0, z); g.add(t); }
      if (sandalye) for (const s of [-1, 1]) { const ch = sandalye.clone(); ch.position.set(x + s * 0.65, 0, z); ch.rotation.y = -s * Math.PI / 2; g.add(ch); }
      silindir(g, 0.045, 0.035, 0.09, mat(0xffffff, 0.4), x + 0.1, 0.8, z);
    }
    // vitrin: yağmurlu sokak
    kutu(g, 0.05, 2.0, 3.4, isikli(0x2a3a4a, 0.5), -5.38, 1.5, -1.4).userData.golgesiz = true;
    // sarkıt ampuller
    const amp = [];
    for (let i = 0; i < 6; i++) { const x = -3.5 + i * 1.4; silindir(g, 0.004, 0.004, 0.9, mat(0x111111), x, 2.95, -1.4); amp.push(kure(g, 0.06, isikli(0xffc870, 4), x, 2.5, -1.4)); amp[i].userData.golgesiz = true; }
    isik(g, 0xffc070, 8, -1.5, 2.3, -1.4, 0); isik(g, 0xffc070, 8, 2.5, 2.3, -1.4, 0);
    return t => { amp.forEach((a, i) => { a.material.emissiveIntensity = 4 * (0.95 + 0.05 * Math.sin(t * 3 + i)); }); };
  }
};
