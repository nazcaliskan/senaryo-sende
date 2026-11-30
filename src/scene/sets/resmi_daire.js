import * as THREE from 'three';
import { mat, kutu, silindir, isik, isikli } from './_ortak.js';

// Resmî daire (icra dairesi, tapu müdürlüğü): uzun koridor, granit benzeri zemin, yarıya kadar ahşap kaplı
// duvarlar, cam bölmeli memur masaları, numaratör, metal bekleme sıraları, dosya dolapları, floresan ışık.
function tabela(g, yazi, w, h, x, y, z) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const k = c.getContext('2d');
  k.fillStyle = '#1f3a5a'; k.fillRect(0, 0, c.width, c.height); k.fillStyle = '#fff'; k.font = '700 ' + Math.round(c.height * 0.42) + 'px system-ui, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(yazi, c.width / 2, c.height / 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.4 })); m.position.set(x, y, z); g.add(m); return m;
}
export default {
  hdri: 'hospital_room',
  bilgi: { sis: [12, 40] },
  async kur(g, { doku }) {
    const [zemin, duvar, ahsap] = await Promise.all([doku('stone_tiles', 0.5, 0.5, { color: 0xb8b4ac, roughness: 0.5 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xe8e4d8 }), doku('dark_wooden_planks', 0.8, 0.8, { color: 0x9a7050 })]);
    const W = 4, H = 3.4;
    kutu(g, 2 * W, 0.1, 30, zemin, 0, -0.05, -8);
    for (const s of [-1, 1]) { kutu(g, 0.2, H, 30, duvar, s * (W + 0.1), H / 2, -8); kutu(g, 0.05, 1.2, 30, ahsap, s * (W - 0.01), 0.6, -8); }
    kutu(g, 2 * W + 0.4, 0.12, 30, mat(0xf0eee8, 0.9), 0, H + 0.06, -8).userData.golgesiz = true;
    const paneller = [];
    for (let i = 0; i < 8; i++) paneller.push(kutu(g, 0.4, 0.04, 1.4, isikli(0xf0f4ff, 1.0), 0, H - 0.02, 2 - i * 3.2));
    for (const z of [0.5, -5, -10]) isik(g, 0xe8eeff, 4, 0, H - 0.3, z, 9);
    // memur bankoları (sağ duvar) ve cam bölme
    for (const z of [-2.5, -6.5]) {
      kutu(g, 0.9, 1.05, 2.6, ahsap, W - 0.6, 0.525, z); kutu(g, 1.0, 0.05, 2.7, mat(0x5a5a5e, 0.4, 0.2), W - 0.6, 1.07, z);
      kutu(g, 0.02, 0.8, 2.6, mat(0xcfe0ea, 0.05, 0, { transparent: true, opacity: 0.25 }), W - 1.08, 1.5, z).userData.golgesiz = true;
      for (let i = 0; i < 5; i++) kutu(g, 0.28, 0.05 + i * 0.002, 0.36, mat(0xe8e0c8, 0.8), W - 0.5, 1.12 + i * 0.05, z - 0.6 + i * 0.02);
      kutu(g, 0.05, 0.3, 0.42, new THREE.MeshStandardMaterial({ color: 0x050808, emissive: 0x3a6a8a, emissiveIntensity: 0.8 }), W - 0.4, 1.3, z + 0.6);
    }
    tabela(g, 'İCRA DAİRESİ', 1.8, 0.32, W - 0.02, 2.6, -2.5).rotation.y = -Math.PI / 2;
    tabela(g, 'TAPU MÜDÜRLÜĞÜ', 1.8, 0.32, W - 0.02, 2.6, -6.5).rotation.y = -Math.PI / 2;
    // numaratör
    const no = kutu(g, 0.05, 0.3, 0.6, new THREE.MeshStandardMaterial({ color: 0x100404, emissive: 0xff3020, emissiveIntensity: 1.6 }), W - 0.03, 2.2, -4.5); no.userData.golgesiz = true;
    // bekleme sıraları (sol)
    const metal = mat(0x7a8088, 0.35, 0.8);
    for (const z of [-2, -4.6, -7.2]) { kutu(g, 0.42, 0.04, 2.0, metal, -W + 0.5, 0.45, z); kutu(g, 0.04, 0.42, 2.0, metal, -W + 0.3, 0.7, z); for (const dz of [-0.9, 0.9]) kutu(g, 0.04, 0.44, 0.04, metal, -W + 0.5, 0.22, z + dz); }
    // dosya dolapları (ucta)
    for (let i = 0; i < 5; i++) { kutu(g, 0.75, 1.6, 0.6, mat(0x8a9098, 0.4, 0.6), -1.6 + i * 0.8, 0.8, -15.6); for (let d = 0; d < 4; d++) kutu(g, 0.12, 0.03, 0.02, metal, -1.6 + i * 0.8, 0.25 + d * 0.38, -15.29); }
    kutu(g, 2 * W, H, 0.2, duvar, 0, H / 2, -16);
    return t => { no.material.emissiveIntensity = Math.sin(t * 0.6) > 0.97 ? 0.3 : 1.6; paneller[3].material.emissiveIntensity = Math.sin(t * 19) + Math.sin(t * 7) > -1.7 ? 1 : 0.2; };
  }
};
