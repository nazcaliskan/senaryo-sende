import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';

// Kuzguncuk evinin alt katı: alçak tavan, kırk yıldır kapalı tek oda. Eşyaların üstünde beyaz çarşaflar,
// sedir, döküm soba, duvarda Ekim 1984'te kalmış takvim, mahzendekinin ikizi pirinç kuşaklı sandık,
// kepenk aralığından sızan tek ışık şeridi ve havada asılı toz.
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [6, 22] },
  async kur(g, { doku }) {
    const [Z, duvar, ahsap] = await Promise.all([doku('wood_floor_worn', 0.6, 0.6, { color: 0x8a6a50 }), doku('plastered_wall', 0.5, 0.5, { color: 0xd8ccb4 }), doku('dark_wooden_planks', 1, 1)]);
    kutu(g, 9, 0.1, 9, Z, 0, -0.05, -1.5);
    kutu(g, 9, 2.6, 0.2, duvar, 0, 1.3, -4.6); for (const x of [-4.5, 4.5]) kutu(g, 0.2, 2.6, 9, duvar, x, 1.3, -1.5);
    kutu(g, 9, 0.12, 9, mat(0xcfc4ae, 0.9), 0, 2.62, -1.5).userData.golgesiz = true;
    for (const z of [-3.6, -1.8, 0]) kutu(g, 9, 0.16, 0.2, ahsap, 0, 2.5, z).userData.golgesiz = true;
    // çarşaflı eşyalar: yumuşak, düzensiz biçimler
    const carsaf = mat(0xe8e4da, 0.95);
    const ortulu = (w, h, d, x, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), carsaf); m.scale.set(w / 2, h, d / 2); m.position.set(x, 0, z); g.add(m); kutu(g, w * 0.95, 0.02, d * 0.95, carsaf, x, 0.01, z); return m; };
    ortulu(2.2, 0.9, 0.9, -3.0, -3.8); ortulu(1.0, 1.4, 0.8, 3.4, -3.9); ortulu(1.3, 0.8, 1.1, 3.2, -1.2);
    // sedir
    kutu(g, 0.8, 0.4, 3.2, mat(0x6a2a2a, 0.9), -3.9, 0.2, -1.4); kutu(g, 0.25, 0.5, 3.2, mat(0x7a3434, 0.9), -4.25, 0.65, -1.4);
    // döküm soba ve borusu
    silindir(g, 0.28, 0.3, 0.75, mat(0x1c1c1e, 0.6, 0.6), 2.2, 0.38, -4.0, 20); silindir(g, 0.06, 0.06, 1.9, mat(0x1c1c1e, 0.6, 0.6), 2.2, 1.7, -4.0);
    // takvim (Ekim 1984)
    const c = document.createElement('canvas'); c.width = 256; c.height = 320; const k = c.getContext('2d');
    k.fillStyle = '#efe6d2'; k.fillRect(0, 0, 256, 320); k.fillStyle = '#9a2020'; k.fillRect(0, 0, 256, 70); k.fillStyle = '#fff'; k.font = '700 34px Georgia'; k.textAlign = 'center'; k.fillText('EKİM', 128, 48);
    k.fillStyle = '#2a2018'; k.font = '700 120px Georgia'; k.fillText('1984', 128, 220); k.font = '22px Georgia'; k.fillText('Kuzguncuk Bakkaliyesi', 128, 290);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    duzlem(g, 0.42, 0.52, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.9 }), -0.8, 1.6, -4.48);
    // ikiz sandık
    const sandik = new THREE.Group(); sandik.position.set(0.3, 0, -2.6); g.add(sandik);
    const pirinc = mat(0xc9a24a, 0.3, 1), sAhsap = mat(0x5a3a24, 0.7);
    kutu(sandik, 1.3, 0.58, 0.75, sAhsap, 0, 0.29, 0);
    const kapak = new THREE.Mesh(new THREE.CylinderGeometry(0.375, 0.375, 1.3, 20, 1, false, 0, Math.PI), sAhsap); kapak.rotation.z = Math.PI / 2; kapak.scale.set(0.42, 1, 1); kapak.position.y = 0.58; sandik.add(kapak);
    for (const x of [-0.45, 0.45]) kutu(sandik, 0.07, 0.6, 0.77, pirinc, x, 0.29, 0);
    kutu(sandik, 0.13, 0.16, 0.05, pirinc, 0, 0.48, 0.39);
    // kepenk aralığından ışık şeridi ve toz
    kutu(g, 0.05, 1.2, 1.4, mat(0x3a2a1c, 0.8), 4.38, 1.4, -1.6);
    duzlem(g, 0.04, 1.1, isikli(0xfff0c8, 3), 4.37, 1.4, -1.6, 0, -Math.PI / 2).userData.golgesiz = true;
    const isikSerit = new THREE.SpotLight(0xffe8c0, 25, 9, 0.12, 0.5, 1.5); isikSerit.position.set(4.3, 1.5, -1.6); isikSerit.target.position.set(0.3, 0.2, -2.4); isikSerit.castShadow = true; g.add(isikSerit, isikSerit.target);
    const toz = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => i % 3 === 0 ? 0.5 + Math.random() * 3.8 : i % 3 === 1 ? 0.2 + Math.random() * 1.4 : -2.6 + Math.random() * 1.6), 3)),
      new THREE.PointsMaterial({ color: 0xfff2d0, size: 0.012, transparent: true, opacity: 0.6, depthWrite: false })); g.add(toz);
    isik(g, 0xffd8a0, 1.2, 0, 2.0, 0.5, 6);
    return t => { toz.rotation.y = Math.sin(t * 0.05) * 0.03; toz.position.y = Math.sin(t * 0.2) * 0.03; };
  }
};
