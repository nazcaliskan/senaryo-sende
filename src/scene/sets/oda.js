import * as THREE from 'three';
import { mat, kutu, silindir, kure, isik, isikli } from './_ortak.js';
import { kilim, kumasMat, sehir, levha, cerceve, kitaplar, kablo, saksi, kagitlar, fincan, ortu } from './_prosedur.js';
import { pencereHuzmesi, toz, huzmeAnim, kir } from './_sinema.js';

// Genç odası: ahşap zemin, leylak duvarlar, pencere ve gece göğü, yatak, çalışma masası ve lamba,
// posterler, ip ışıklar, halı, sehpada bakır cezve (ısınınca parlar). Pencereden sokak lambasının soğuk-turuncu
// ışığı içeri hüzme olarak düşer; masada çalar saat ve çerçeveli fotoğraf; zeminde ve duvar diplerinde hafif kir.
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [10, 30] },
  async kur(g, { doku, model }) {
    const [zemin, duvar] = await Promise.all([doku('wood_floor', 0.5, 0.5, { roughness: 0.85 }), doku('plastered_wall', 0.5, 0.5, { color: 0xcbb8e6 })]);
    kutu(g, 12, 0.1, 12, zemin, 0, -0.05, -1);
    kutu(g, 12, 5, 0.2, duvar, 0, 2.5, -4); for (const x of [-5.2, 5.2]) kutu(g, 0.2, 5, 12, duvar, x, 2.5, -1);
    // yuvarlak, halka desenli, tüylü görünümlü halı (tuval dokusu)
    const hc = document.createElement('canvas'); hc.width = hc.height = 512; const hk = hc.getContext('2d');
    [[256, '#d8708a'], [236, '#f0a8b8'], [214, '#e0809a'], [150, '#f6d0d8'], [130, '#e0809a'], [70, '#f0a8b8']].forEach(([r, c]) => { hk.fillStyle = c; hk.beginPath(); hk.arc(256, 256, r, 0, 7); hk.fill(); });
    const hd = hk.getImageData(0, 0, 512, 512); for (let i = 0; i < hd.data.length; i += 4) { const n = (Math.random() - 0.5) * 40; hd.data[i] += n; hd.data[i + 1] += n; hd.data[i + 2] += n; } hk.putImageData(hd, 0, 0);
    const ht = new THREE.CanvasTexture(hc); ht.colorSpace = THREE.SRGBColorSpace;
    const hali = new THREE.Mesh(new THREE.CircleGeometry(1.9, 64), mat(0xffffff, 1, 0, { map: ht })); hali.rotation.x = -Math.PI / 2; hali.position.set(0, 0.012, -0.9); hali.userData.golgesiz = true; g.add(hali);
    // süpürgelik
    kutu(g, 12, 0.1, 0.03, mat(0xf5f0e6, 0.6), 0, 0.05, -3.88); for (const x of [-5.09, 5.09]) kutu(g, 0.03, 0.1, 12, mat(0xf5f0e6, 0.6), x, 0.05, -1);
    // pencere ve gökyüzü
    const gm = new THREE.MeshBasicMaterial({ map: sehir({ gece: true, tohum: 5, bogaz: false }), color: 0xb0b0c0 }); gm.map = gm.map.clone(); gm.map.repeat.set(0.3, 0.5); gm.map.offset.set(0.35, 0.3); gm.map.needsUpdate = true;
    levha(g, 2.2, 2.0, gm, 0.3, 2.6, -3.88).userData.golgesiz = true;
    for (const sx of [-1, 1]) { const pr = kutu(g, 0.45, 2.5, 0.06, kumasMat(0x6a5a9a), 0.3 + sx * 1.35, 2.5, -3.8); pr.userData.golgesiz = true; }
    kutu(g, 3.4, 0.04, 0.04, mat(0x2a2a2a, 0.4, 0.6), 0.3, 3.78, -3.78).userData.golgesiz = true;
    kutu(g, 2.4, 0.12, 0.14, mat(0xf5f0e6, 0.5), 0.3, 1.55, -3.85); kutu(g, 0.1, 2.0, 0.1, mat(0xf5f0e6, 0.5), 0.3, 2.6, -3.84);
    kure(g, 0.14, isikli(0xfff3c8, 1.3), 0.9, 3.1, -3.86);
    // yatak
    kutu(g, 2.3, 0.3, 3.4, mat(0xc8a880, 0.55), -3.8, 0.2, -2); kutu(g, 2.2, 0.2, 3.3, kumasMat(0xf4f2ee), -3.8, 0.45, -2); ortu(g, 2.3, 0.22, 2.7, -3.8, -1.55, kumasMat(0x7a9be0), { tohum: 3 }).position.y = 0.43; ortu(g, 1.2, 0.08, 0.9, -3.3, -0.6, kumasMat(0xf2c84a), { tohum: 4, ry: 0.3 }).position.y = 0.62;
    ortu(g, 0.85, 0.2, 0.45, -4.3, -3.3, kumasMat(0xf6f2ea), { tohum: 5, ry: 0.05 }).position.y = 0.55; ortu(g, 0.85, 0.2, 0.45, -3.3, -3.3, kumasMat(0xf6f2ea), { tohum: 6, ry: -0.08 }).position.y = 0.55; kutu(g, 2.4, 1.3, 0.12, mat(0xc8a880, 0.55), -3.8, 0.8, -3.85);
    // masa ve lamba
    const [masa, lamba] = await Promise.all([model('SchoolDesk_01', { boy: 1.4, eksen: 'x' }), model('desk_lamp_arm_01', { boy: 0.55, eksen: 'y' })]);
    masa.position.set(3.4, 0, -3.3); g.add(masa); const mb = new THREE.Box3().setFromObject(masa);
    lamba.position.set(3.9, mb.max.y, -3.4); lamba.rotation.y = -0.6; g.add(lamba);
    kitaplar(g, 2.75, mb.max.y, -3.55, 0.3, { tohum: 31, derinlik: 0.2 }); kagitlar(g, 3.3, mb.max.y, -3.2, 4, 7); fincan(g, 3.0, mb.max.y, -3.05, 0x2a4a7a, false);
    saksi(g, 2.6, mb.max.y, -3.0, { boy: 0.15, tohum: 3 }); kablo(g, [[3.9, mb.max.y, -3.5], [4.0, mb.max.y - 0.2, -3.75], [4.1, 0.2, -3.8], [4.4, 0.01, -3.7]], 0x111111, 0.005); isik(g, 0xffe0b0, 4, 3.7, mb.max.y + 0.45, -3.2, 5);
    // posterler
    [[-1.9, 3.0, 1], [-2.9, 2.2, 2], [2.6, 3.1, 3]].forEach(([x, y, t]) => cerceve(g, 0.8, 1.0, x, y, -3.89, { tohum: t + 3, paspartu: false, renk: 0xf2f2f2 }));
    // kitaplık (sağ duvar), masada kitap/defter, bilgisayar kablosu, saksı, kupa
    for (const y of [0.4, 0.9, 1.4, 1.9]) { kutu(g, 0.3, 0.03, 1.4, mat(0xf2ede4, 0.5), 4.95, y, -1.4); kitaplar(g, 4.95, y + 0.015, -0.8, 1.15, { tohum: Math.round(y * 10), ry: Math.PI / 2, derinlik: 0.22 }); }
    for (const z of [-2.12, -0.68]) kutu(g, 0.3, 1.9, 0.03, mat(0xf2ede4, 0.5), 4.95, 0.95, z);
    // ip ışıklar
    const ampuller = [];
    for (let i = 0; i < 16; i++) { const c = [0xffb020, 0xff4a80, 0x40b0ff][i % 3]; const a = kure(g, 0.05, isikli(c, 3), -4.6 + i * 0.6, 4.3 + Math.sin(i * 1.3) * 0.12, -3.85); a.userData.golgesiz = true; ampuller.push(a); }
    isik(g, 0xffc080, 3, 0, 4.0, -3.3, 7);
    // sehpa ve cezve
    silindir(g, 0.5, 0.5, 0.05, mat(0xf5f0e6, 0.5), 0, 0.5, -1.6, 32); silindir(g, 0.06, 0.2, 0.47, mat(0xe9dcc8, 0.5), 0, 0.25, -1.6);
    const cezve = silindir(g, 0.1, 0.13, 0.2, new THREE.MeshStandardMaterial({ color: 0xc8783a, metalness: 1, roughness: 0.3, emissive: 0x301000 }), 0, 0.63, -1.6, 24);
    kutu(g, 0.3, 0.03, 0.03, mat(0x5a3a22, 0.6), 0.24, 0.71, -1.6);
    silindir(g, 0.07, 0.05, 0.08, mat(0xffffff, 0.3), -0.25, 0.56, -1.5); silindir(g, 0.11, 0.11, 0.015, mat(0xffffff, 0.3), -0.25, 0.53, -1.5);
    const huz = pencereHuzmesi(g, [0.3, 2.6, -3.86], 2.1, 1.9, new THREE.Vector3(-0.15, -0.6, 1).normalize().toArray(), { uzunluk: 4.5, renk: 0xb8c4ff, guc: 0.11 }); void huz;
    const tozAnim = toz(g, [0.2, 1.6, -2.2], [3, 2.4, 3], { sayi: 120, renk: 0xd8dcff, boy: 0.011, guc: 0.6, tohum: 29 });
    const [saat, foto] = await Promise.all([model('alarm_clock_01', { boy: 0.14, eksen: 'y' }).catch(() => null), model('standing_picture_frame_01', { boy: 0.22, eksen: 'y' }).catch(() => null)]);
    if (saat) { saat.position.set(3.95, mb.max.y, -3.0); saat.rotation.y = -0.5; g.add(saat); }
    if (foto) { foto.position.set(2.75, mb.max.y, -3.25); foto.rotation.y = 0.35; g.add(foto); }
    for (const [x, z, ry, w] of [[0, -3.89, 0, 12], [-5.09, -1, Math.PI / 2, 12], [5.09, -1, -Math.PI / 2, 12]]) kir(g, 'dip', w, 0.35, x, 0.2, z, { ry, renk: 0x3a2a40, guc: 0.25, tohum: 40 });
    return t => { tozAnim(t); huzmeAnim(t); cezve.material.emissive.setRGB(0.25 + 0.2 * Math.sin(t * 3), 0.08, 0); ampuller.forEach((a, i) => { a.material.emissiveIntensity = 2.5 + Math.sin(t * 2 + i) * 0.8; }); };
  }
};
