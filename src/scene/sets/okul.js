import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, isikli } from './_ortak.js';
import { sehir, levha, cerceve, kagitlar, saksi, kitaplar } from './_prosedur.js';
import { pencereHuzmesi, toz, huzmeAnim, kir } from './_sinema.js';

// Lise koridoru ve sınıf kapıları: linolyum zemin, iki renkli boyalı duvarlar, dolaplar, ilan panosu,
// pencereden giren sabah ışığı (havada görünen ışık kütleleri ve toz), ucunda okul salonunun kapısı. Cilalı linolyum
// pencereleri yansıtır; duvar diplerinde ayakkabı izleri, dolapların altında kir; salon kapısı önünde ayaklı yazı tahtası ve sandalyeler.
function ilanMat(i) {
  const c = document.createElement('canvas'); c.width = 88; c.height = 112; const k = c.getContext('2d');
  k.fillStyle = ['#ffffff', '#ffe08a', '#a8e0ff'][i % 3]; k.fillRect(0, 0, 88, 112); k.fillStyle = '#c83a3a'; k.fillRect(8, 8, 72, 12);
  k.fillStyle = '#444'; for (let y = 28; y < 104; y += 8) k.fillRect(8, y, 30 + ((i * 7 + y) % 40), 3);
  k.fillStyle = '#d83030'; k.beginPath(); k.arc(44, 4, 3, 0, 7); k.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
}

export default {
  hdri: 'school_hall',
  bilgi: { sis: [14, 40], isikYon: [-6, 8, 2] },
  async kur(g, { doku, model }) {
    const [zemin, duvar] = await Promise.all([doku('old_linoleum_flooring_01', 0.5, 0.5, { color: 0xc8c0d0, roughness: 0.35 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xeee8dc })]);
    const W = 3.6, H = 3.3;
    kutu(g, 2 * W, 0.1, 26, zemin, 0, -0.05, -8);
    for (const s of [-1, 1]) { kutu(g, 0.2, H, 26, duvar, s * (W + 0.1), H / 2, -8); kutu(g, 0.05, 1.1, 26, mat(0x6a8ab8, 0.6), s * (W - 0.01), 0.55, -8); }
    kutu(g, 2 * W + 0.4, 0.12, 26, mat(0xf2f0ea, 0.9), 0, H + 0.06, -8).userData.golgesiz = true;
    for (let i = 0; i < 6; i++) { kutu(g, 0.4, 0.04, 1.3, isikli(0xf4f8ff, 1.0), 0, H - 0.02, 3 - i * 3.5).userData.golgesiz = true; }
    for (const z of [1.5, -5, -11]) isik(g, 0xf0f4ff, 4, 0, H - 0.3, z, 0);
    // sağda dolaplar
    const renk = [0xd84a4a, 0x4a8ad8, 0xe0b040, 0x5ab06a];
    for (let i = 0; i < 18; i++) { kutu(g, 0.45, 1.8, 0.5, mat(renk[(i / 6 | 0) % 4], 0.5, 0.3), W - 0.28, 0.9, 1.5 - i * 0.48); kutu(g, 0.02, 0.1, 0.04, mat(0x888888, 0.3, 1), W - 0.52, 1.0, 1.5 - i * 0.48 + 0.15); }
    // solda sınıf kapıları ve pencereler
    for (const z of [0, -6, -12]) { kutu(g, 0.08, 2.2, 1.0, mat(0x8a6a4a, 0.6), -W + 0.02, 1.1, z); kutu(g, 0.09, 0.4, 0.5, mat(0xcfe0e8, 0.1, 0, { transparent: true, opacity: 0.6 }), -W + 0.03, 1.6, z).userData.golgesiz = true; }
    const dm = new THREE.MeshBasicMaterial({ map: sehir({ gece: false, tohum: 9, bogaz: false }).clone(), color: 0xe8e8e8 }); dm.map.repeat.set(0.3, 0.35); dm.map.offset.set(0.3, 0.25); dm.map.needsUpdate = true;
    for (const z of [-3, -9]) { levha(g, 2.2, 1.4, dm, -W + 0.02, 1.9, z, 0, Math.PI / 2).userData.golgesiz = true; kutu(g, 0.06, 1.5, 0.06, mat(0xf2f0ea, 0.5), -W + 0.04, 1.9, z); kutu(g, 0.06, 0.06, 2.3, mat(0xf2f0ea, 0.5), -W + 0.04, 1.9, z); kutu(g, 0.2, 0.05, 2.4, mat(0xf2f0ea, 0.5), -W + 0.1, 1.17, z);
      for (let i = 0; i < 10; i++) kutu(g, 0.08, 0.5, 0.05, mat(0xf2f0ea, 0.4), -W + 0.08, 0.5, z - 0.5 + i * 0.11); }   // pencere altı petek
    // dolaplarda havalandırma yarıkları ve numaralar
    for (let i = 0; i < 18; i++) for (let k = 0; k < 4; k++) kutu(g, 0.005, 0.015, 0.3, mat(0x1a1a1a, 0.6), W - 0.525, 1.6 + k * 0.04, 1.5 - i * 0.48);
    // ilan panosuna asılı kâğıtlar (yazılı), posterler, yangın tüpü, çöp kutusu, saksı, kupa dolabı
    [[-W + 0.03, 2.4, -0.4, 1], [-W + 0.03, 2.3, -6.4, 2], [-W + 0.03, 2.35, -12.5, 3]].forEach(([x, y, z, t]) => cerceve(g, 0.6, 0.8, x, y, z, { ry: Math.PI / 2, tohum: t + 20, paspartu: false, renk: 0xe8e8e8 }));
    silindir(g, 0.08, 0.08, 0.5, mat(0xc81a1a, 0.35, 0.2), W - 0.62, 0.35, -8.9, 16); kutu(g, 0.06, 0.08, 0.06, mat(0x1a1a1a, 0.5), W - 0.62, 0.64, -8.9);
    silindir(g, 0.2, 0.17, 0.5, mat(0x3a6aa8, 0.5), -W + 0.3, 0.25, -1.4, 18); saksi(g, -W + 0.3, 0, -4.6, { boy: 0.6, renk: 0xb8603a, tohum: 4 });
    kutu(g, 0.4, 1.9, 1.6, mat(0x6a4a30, 0.5), -W + 0.22, 0.95, -15.5); kutu(g, 0.02, 1.7, 1.5, mat(0xd8e8f0, 0.05, 0, { transparent: true, opacity: 0.3 }), -W + 0.43, 1.0, -15.5);
    for (let i = 0; i < 4; i++) { silindir(g, 0.05, 0.07, 0.25, mat(0xd8b040, 0.25, 1), -W + 0.22, 1.25, -16.0 + i * 0.32, 12); kure(g, 0.06, mat(0xd8b040, 0.25, 1), -W + 0.22, 1.42, -16.0 + i * 0.32); }
    kitaplar(g, -W + 0.22, 0.6, -14.9, 1.2, { tohum: 2, ry: Math.PI / 2, derinlik: 0.25 });
    // ilan panosu
    kutu(g, 0.04, 1.0, 1.8, mat(0xb89060, 0.9), -W + 0.03, 1.6, 2.6);
    for (let i = 0; i < 6; i++) levha(g, 0.22, 0.28, ilanMat(i), -W + 0.06, 1.4 + (i % 2) * 0.4, 2.0 + (i / 2 | 0) * 0.5, 0, Math.PI / 2);
    // uçta salon kapısı
    kutu(g, 2 * W, H, 0.2, duvar, 0, H / 2, -21); kutu(g, 2.2, 2.4, 0.1, mat(0x6a3a2a, 0.5), 0, 1.2, -20.88);
    // sabah güneşi: sol duvardaki pencerelerden içeri ve aşağı (bilgi.isikYon'un tersi)
    const gy = new THREE.Vector3(6, -8, -2).normalize();
    for (const z of [-3, -9]) pencereHuzmesi(g, [-W + 0.05, 1.9, z], 2.2, 1.4, gy.toArray(), { sag: [0, 0, 1], uzunluk: 4.2, renk: 0xfff0d0, guc: 0.2 });
    const tozAnim = toz(g, [-1.2, 1.3, -6], [3, 2.2, 9], { sayi: 220, renk: 0xfff2d8, boy: 0.013, guc: 0.85, tohum: 17 });
    for (const s of [-1, 1]) kir(g, 'dip', 26, 0.45, s * (W - 0.035), 0.24, -8, { ry: -s * Math.PI / 2, renk: 0x2a2630, guc: 0.3, tohum: 5 + s });
    for (let i = 0; i < 4; i++) kir(g, 'leke', 1.8, 2.2, -0.6 + (i % 2) * 1.0, 0.003, -1 - i * 4.5, { rx: -Math.PI / 2, renk: 0x3a3440, guc: 0.16, tohum: 20 + i });
    const [tahta, sira] = await Promise.all([model('standing_chalkboard_01', { boy: 1.5, eksen: 'y' }).catch(() => null), model('SchoolChair_01', { boy: 0.85, eksen: 'y' }).catch(() => null)]);
    if (tahta) { tahta.position.set(1.6, 0, -18.6); tahta.rotation.y = -0.4; g.add(tahta); }
    if (sira) for (const [x, z, r] of [[-2.6, -17.8, 0.3], [-1.9, -18.4, -0.2], [2.7, -14.0, -1.4]]) { const c = sira.clone(); c.position.set(x, 0, z); c.rotation.y = r; g.add(c); }
    return t => { tozAnim(t); huzmeAnim(t); };
  }
};
