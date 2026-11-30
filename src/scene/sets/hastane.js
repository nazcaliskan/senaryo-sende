import * as THREE from 'three';
import { mat, kutu, isik, isikli, cam } from './_ortak.js';

// Hastane: gece yoğun bakım koridoru. Uzun koridor, linolyum zemin, floresan tavan lambaları (biri titrer),
// mavi bekleme sandalyeleri, hemşire bankosu ve monitör, ucunda otomatik cam kapı, solda büyük pencere.
// Pencere camının ışığı ruh hâlinin `win` rengine döner (şafakta soğuk maviden sıcak sarıya).

function tabela(g, yazi, w, h, x, y, z, renk, zemin) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const k = c.getContext('2d');
  k.fillStyle = zemin; k.fillRect(0, 0, c.width, c.height);
  k.fillStyle = renk; k.font = '700 ' + Math.round(c.height * 0.5) + 'px "Segoe UI", system-ui, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle';
  k.fillText(yazi, c.width / 2, c.height / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.6 }));
  m.position.set(x, y, z); g.add(m); return m;
}

export default {
  hdri: 'hospital_room',
  bilgi: { sis: [14, 40] },
  async kur(g, { doku, model }) {
    const [lino, duvar] = await Promise.all([doku('old_linoleum_flooring_01', 0.5, 0.5, { color: 0xcfd8d2 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xeef0ea })]);
    const W = 3.5, H = 3.4, golgesiz = m => { m.userData.golgesiz = true; return m; };
    kutu(g, 2 * W, 0.1, 34, lino, 0, -0.05, -9);
    golgesiz(kutu(g, 0.35, 0.012, 34, mat(0x2f7a7a, 0.5), 1.2, 0.006, -9));
    for (const s of [-1, 1]) {
      kutu(g, 0.2, H, 34, duvar, s * (W + 0.1), H / 2, -9);
      kutu(g, 0.05, 1.1, 34, mat(0x8fb0a8, 0.6), s * (W - 0.01), 0.55, -9);
      kutu(g, 0.08, 0.06, 34, mat(0xd9dcd6, 0.3, 0.6), s * (W - 0.06), 0.95, -9);
    }
    golgesiz(kutu(g, 2 * W + 0.4, 0.12, 34, mat(0xf2f2ee, 0.9), 0, H + 0.06, -9));
    // floresan paneller ve ışıkları
    const paneller = [], panelIsik = [];
    for (let i = 0; i < 9; i++) { const p = golgesiz(kutu(g, 0.5, 0.04, 1.5, isikli(0xeaf4ff, 1.1), 0, H - 0.02, 3 - i * 3)); paneller.push(p); }
    for (const z of [1.5, -3, -7.5, -12]) panelIsik.push(isik(g, 0xe0eeff, 4, 0, H - 0.3, z, 8));
    // pencere
    const camP = golgesiz(kutu(g, 0.03, 1.6, 3.2, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0x0d1a33, emissiveIntensity: 1 }), -W + 0.02, 1.85, -6.5));
    for (const z of [-4.9, -6.5, -8.1]) kutu(g, 0.06, 1.7, 0.08, mat(0xd9dcd6, 0.4), -W + 0.04, 1.85, z);
    for (const y of [1.02, 2.68]) kutu(g, 0.12, 0.08, 3.3, mat(0xd9dcd6, 0.4), -W + 0.05, y, -6.5);
    for (const [z, h] of [[-5.4, 0.5], [-6.1, 0.8], [-7.0, 0.35], [-7.6, 0.65]]) golgesiz(kutu(g, 0.02, h, 0.5, mat(0x0a0f1c, 1), -W + 0.035, 1.05 + h / 2, z));
    const pIsik = isik(g, 0x4060a0, 1.5, -W + 0.8, 1.9, -6.5, 6);
    // bekleme sandalyeleri
    const plastik = mat(0x2f5f8a, 0.45), krom = mat(0xb8bec4, 0.25, 1);
    const sandalye = (x, z) => { kutu(g, 0.48, 0.05, 0.46, plastik, x, 0.46, z); kutu(g, 0.06, 0.48, 0.46, plastik, x - 0.23, 0.74, z); for (const dz of [-0.2, 0.2]) kutu(g, 0.035, 0.44, 0.035, krom, x + 0.1, 0.22, z + dz); };
    for (const z of [-2.4, -2.95, -3.5, -9.6, -10.15]) sandalye(-W + 0.45, z);
    kutu(g, 0.05, 0.05, 1.8, krom, -W + 0.55, 0.42, -2.95);
    // hemşire bankosu
    kutu(g, 0.9, 1.05, 3.0, mat(0xe9e4da, 0.6), W - 0.65, 0.525, -5.6); kutu(g, 1.0, 0.05, 3.1, mat(0x6a7a7e, 0.3, 0.2), W - 0.65, 1.08, -5.6);
    kutu(g, 0.04, 0.5, 2.9, mat(0x3f8a8a, 0.5), W - 1.12, 0.6, -5.6);
    const ekran = kutu(g, 0.04, 0.32, 0.45, new THREE.MeshStandardMaterial({ color: 0x050808, emissive: 0x1a8a6a, emissiveIntensity: 1.2 }), W - 0.5, 1.32, -5.0); kutu(g, 0.08, 0.16, 0.08, mat(0x2a2e33, 0.5), W - 0.45, 1.16, -5.0);
    kutu(g, 0.25, 0.06, 0.35, mat(0xf5f5f0, 0.8), W - 0.55, 1.13, -6.2);
    const bitki = await model('potted_plant_04', { boy: 0.5, eksen: 'y' }); bitki.position.set(W - 0.5, 1.1, -6.8); g.add(bitki);
    for (const z of [-2.2, -9.8]) { kutu(g, 0.06, 2.2, 1.1, mat(0xc9d6dc, 0.5), W - 0.03, 1.1, z); kutu(g, 0.08, 0.04, 0.2, krom, W - 0.08, 1.0, z - 0.35); }
    // koridorun ucu: otomatik cam kapı
    const uc = -15.5;
    kutu(g, 2 * W, H, 0.2, duvar, 0, H / 2, uc - 0.1);
    kutu(g, 2.6, 2.5, 0.12, krom, 0, 1.25, uc + 0.02);
    const camM = cam(); camM.opacity = 0.3;
    const kapilar = [-1, 1].map(s => golgesiz(kutu(g, 1.15, 2.35, 0.04, camM, s * 0.6, 1.2, uc + 0.12)));
    golgesiz(kutu(g, 2.4, 2.3, 0.02, isikli(0xdfefff, 0.5), 0, 1.2, uc + 0.03));
    tabela(g, 'YOĞUN BAKIM', 2.2, 0.36, 0, 2.85, uc + 0.12, '#ffffff', '#2f5f8a');
    tabela(g, 'ÇIKIŞ', 0.6, 0.22, -2.6, 2.95, uc + 0.12, '#ffffff', '#1f8a4a');
    const tmp = new THREE.Color();
    return (t, m, dt) => {
      const k = Math.min(1, (dt || 0.016) * (m && m.hiz ? m.hiz : 2.5));
      camP.material.emissive.lerp(tmp.setHex(m && m.win !== undefined ? m.win : 0x0d1a33), k);
      pIsik.color.lerp(tmp.setHex(m && m.win !== undefined ? m.win : 0x0d1a33), k); pIsik.intensity += ((m && m.win === 0xffb860 ? 6 : 1.5) - pIsik.intensity) * k;
      const on = Math.sin(t * 23) + Math.sin(t * 7.3) > -1.6;
      paneller[4].material = on ? paneller[0].material : paneller[4].userData.sonuk || (paneller[4].userData.sonuk = isikli(0x506070, 0.6));
      panelIsik[2].intensity = on ? 4 : 1.5;
      ekran.material.emissiveIntensity = 1.1 + 0.15 * Math.sin(t * 2);
      const a = Math.max(0, Math.sin(t * 0.35)) ** 3 * 0.55;
      kapilar[0].position.x = -0.6 - a; kapilar[1].position.x = 0.6 + a;
    };
  }
};
