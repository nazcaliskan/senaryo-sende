import * as THREE from 'three';
import { box, cyl } from '../prims.js';

// Hastane: gece yoğun bakım koridoru. Uzun koridor, floresan tavan lambaları, bekleme sandalyeleri,
// hemşire bankosu, ucunda otomatik cam kapı, solda büyük pencere.
// Pencere camının ışığı ruh hâlinin `win` rengine döner (şafakta soğuk maviden sıcak sarıya).

function tabela(g, yazi, w, h, x, y, z, renk, zemin) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const k = c.getContext('2d');
  k.fillStyle = zemin; k.fillRect(0, 0, c.width, c.height);
  k.fillStyle = renk; k.font = '700 ' + Math.round(c.height * 0.5) + 'px "Segoe UI", system-ui, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle';
  k.fillText(yazi, c.width / 2, c.height / 2 + 2);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) }));
  m.position.set(x, y, z); g.add(m); return m;
}

export default function hastane(g) {
  const W = 3.5, H = 3.4, golgesiz = m => { m.userData.golgesiz = true; return m; };
  // zemin: açık gri linolyum, ortasında renkli yön şeridi
  box(g, 2 * W, 0.1, 34, 0xb8c2bc, 0, -0.05, -9);
  box(g, 0.35, 0.012, 34, 0x3f8a8a, 1.2, 0.006, -9);
  for (let i = 0; i < 17; i++) box(g, 2 * W, 0.011, 0.02, 0x9aa49e, 0, 0.006, 7 - i * 2);
  // duvarlar: alt yarısı yeşil-gri, üstü kırık beyaz, aralarında tutunma barı
  for (const s of [-1, 1]) {
    box(g, 0.2, H, 34, 0xe6e8e2, s * (W + 0.1), H / 2, -9);
    box(g, 0.05, 1.1, 34, 0x8fb0a8, s * (W - 0.01), 0.55, -9);
    box(g, 0.08, 0.06, 34, 0xd9dcd6, s * (W - 0.06), 0.95, -9);
  }
  golgesiz(box(g, 2 * W + 0.4, 0.12, 34, 0xf2f2ee, 0, H + 0.06, -9));                  // tavan
  // floresan paneller (biri titreşir)
  const paneller = [];
  for (let i = 0; i < 9; i++) { const p = golgesiz(box(g, 0.5, 0.04, 1.5, 0xf6fbff, 0, H - 0.02, 3 - i * 3, 0xdfefff)); paneller.push(p); }
  // pencere (sol duvar): çerçeve, cam, dışarıda karşı binaların silueti
  const cam = golgesiz(box(g, 0.03, 1.6, 3.2, 0x1a2a4a, -W + 0.02, 1.85, -6.5, 0x0d1a33));
  for (const z of [-4.9, -6.5, -8.1]) box(g, 0.06, 1.7, 0.08, 0xd9dcd6, -W + 0.04, 1.85, z);
  for (const y of [1.02, 2.68]) box(g, 0.12, 0.08, 3.3, 0xd9dcd6, -W + 0.05, y, -6.5);
  for (const [z, h] of [[-5.4, 0.5], [-6.1, 0.8], [-7.0, 0.35], [-7.6, 0.65]]) golgesiz(box(g, 0.02, h, 0.5, 0x0a0f1c, -W + 0.035, 1.05 + h / 2, z));
  // bekleme sandalyeleri (sol duvar, pencerenin önü ve gerisi)
  const sandalye = (x, z) => {
    box(g, 0.5, 0.06, 0.48, 0x2f5f8a, x, 0.46, z); box(g, 0.06, 0.5, 0.48, 0x2f5f8a, x - 0.24, 0.74, z);
    for (const dz of [-0.2, 0.2]) box(g, 0.04, 0.44, 0.04, 0x9aa0a6, x + 0.1, 0.22, z + dz);
  };
  for (const z of [-2.4, -3.0, -3.6, -9.6, -10.2]) sandalye(-W + 0.45, z);
  box(g, 0.05, 0.05, 1.8, 0x9aa0a6, -W + 0.55, 0.42, -3.0);
  // hemşire bankosu (sağ)
  box(g, 0.9, 1.05, 3.0, 0xe9e4da, W - 0.65, 0.525, -5.6); box(g, 1.0, 0.06, 3.1, 0x7a8a8e, W - 0.65, 1.08, -5.6);
  box(g, 0.04, 0.5, 2.9, 0x3f8a8a, W - 1.12, 0.6, -5.6);
  const ekran = box(g, 0.05, 0.32, 0.45, 0x101418, W - 0.5, 1.32, -5.0, 0x1a6a5a); box(g, 0.08, 0.16, 0.08, 0x2a2e33, W - 0.45, 1.16, -5.0);
  box(g, 0.25, 0.08, 0.35, 0xf5f5f0, W - 0.55, 1.15, -6.2);                                  // dosyalar
  cyl(g, 0.07, 0.06, 0.16, 0xf0f0ea, W - 0.5, 1.19, -6.7); box(g, 0.02, 0.3, 0.02, 0x4a7a3a, W - 0.5, 1.4, -6.7);  // saksı
  // sağ duvarda oda kapıları
  for (const z of [-2.2, -9.8]) { box(g, 0.06, 2.2, 1.1, 0xc9d6dc, W - 0.03, 1.1, z); box(g, 0.08, 0.04, 0.2, 0x9aa0a6, W - 0.08, 1.0, z - 0.35); }
  // koridorun ucu: otomatik cam kapı ve "YOĞUN BAKIM" tabelası
  const uc = -15.5;
  box(g, 2 * W, H, 0.2, 0xe6e8e2, 0, H / 2, uc - 0.1);
  box(g, 2.6, 2.5, 0.12, 0x9aa0a6, 0, 1.25, uc + 0.02);
  const camMat = new THREE.MeshLambertMaterial({ color: 0xa8c8d4, transparent: true, opacity: 0.4, emissive: 0x203038 });
  const kapilar = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.35, 0.04), camMat); m.position.set(s * 0.6, 1.2, uc + 0.1); m.userData.golgesiz = true; g.add(m); return m; });
  golgesiz(box(g, 2.4, 2.3, 0.02, 0xdfefff, 0, 1.2, uc + 0.03, 0x8fa8b8));                // kapının ardındaki aydınlık
  tabela(g, 'YOĞUN BAKIM', 2.2, 0.36, 0, 2.85, uc + 0.12, '#ffffff', '#2f5f8a');
  tabela(g, 'ÇIKIŞ', 0.6, 0.22, -2.6, 2.95, uc + 0.12, '#ffffff', '#1f8a4a');

  const tmp = new THREE.Color();
  return (t, m, dt) => {
    // şafakta pencere ışığı yavaşça değişir
    const k = Math.min(1, (dt || 0.016) * (m && m.hiz ? m.hiz : 2.5));
    cam.material.emissive.lerp(tmp.setHex(m && m.win !== undefined ? m.win : 0x0d1a33), k);
    cam.material.color.copy(cam.material.emissive);
    // bir floresan titrer
    const on = Math.sin(t * 23) + Math.sin(t * 7.3) > -1.6;
    paneller[4].material.emissive.setHex(on ? 0xdfefff : 0x506070);
    ekran.material.emissive.setRGB(0.08, 0.35 + 0.06 * Math.sin(t * 2), 0.3);
    // otomatik kapı ara ara açılıp kapanır
    const a = Math.max(0, Math.sin(t * 0.35)) ** 3 * 0.55;
    kapilar[0].position.x = -0.6 - a; kapilar[1].position.x = 0.6 + a;
  };
}
