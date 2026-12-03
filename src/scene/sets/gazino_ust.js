import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { karsiKiyi, yildizlar, ay } from '../dis.js';
import { kilim, cerceve, bardak, kumasMat, kablo } from './_prosedur.js';
import { gokKubbe, hale, isikHavuzu, duvarKagidi, dumanDoku, tabela, kopru } from './_gece.js';
import { rnd } from '../prims.js';
import { pencereHuzmesi, huzme, toz, huzmeAnim } from './_sinema.js';


// 1984 · Tarabya'da bir gazinonun üst katı (kumar odası): bordo damask duvar kâğıdı, koyu ahşap lambri ve
// kartonpiyer, yeşil çuhalı oyun masası ve üstünde sarkıt lamba (sigara dumanı katmanları), kâğıtlar ve fişler,
// arkada kadife perdeli büyük pencere ve gece Boğaz'ı (karşı kıyı, ay, köprü), yanda içki dolabı (arkadan ışıklı
// şişeler), kapı aralığından sızan sahne ışığı, Chesterfield kanepe, tüplü televizyon, aplikler, portmanto ve
// kadın trençkotu, eski gazino afişleri, kül tabakları, kilim.
export default {
  hdri: 'billiard_hall',
  bilgi: { sis: [14, 80] },
  async kur(g, { doku, model }) {
    const [zemin, lambri, kadife] = await Promise.all([doku('wood_floor_worn', 0.5, 0.5, { color: 0x7a5a40 }), doku('dark_wooden_planks', 0.7, 0.7, { color: 0x8a6448 }), doku('velour_velvet', 0.8, 0.8, { color: 0x7a1a20 })]);
    const r = rnd(43), golgesiz = m => { m.userData.golgesiz = true; return m; };
    const W = 10, H = 3.5, ARKA = -4.6;
    const dk = duvarKagidi('#3e1a1a', '#5a2622'); const dk2 = dk.clone(); dk2.repeat.set(1.5, 1.5); dk2.needsUpdate = true;
    const duvar = new THREE.MeshStandardMaterial({ map: dk2, roughness: 0.85 });
    kutu(g, W, 0.1, 10, zemin, 0, -0.05, 0);
    // duvarlar: arka (pencere boşluklu), yanlar
    const PX0 = -0.6, PX1 = 2.6, PY0 = 0.9, PY1 = 2.9;
    kutu(g, PX0 + W / 2, H, 0.2, duvar, (-W / 2 + PX0) / 2, H / 2, ARKA); kutu(g, W / 2 - PX1, H, 0.2, duvar, (PX1 + W / 2) / 2, H / 2, ARKA);
    kutu(g, PX1 - PX0, PY0, 0.2, duvar, (PX0 + PX1) / 2, PY0 / 2, ARKA); kutu(g, PX1 - PX0, H - PY1, 0.2, duvar, (PX0 + PX1) / 2, (H + PY1) / 2, ARKA);
    for (const s of [-1, 1]) kutu(g, 0.2, H, 10, duvar, s * W / 2, H / 2, 0);
    // lambri (alt kısım) ve kartonpiyer
    kutu(g, W, 0.95, 0.05, lambri, 0, 0.475, ARKA + 0.12); for (const s of [-1, 1]) kutu(g, 0.05, 0.95, 10, lambri, s * (W / 2 - 0.12), 0.475, 0);
    kutu(g, W, 0.06, 0.09, mat(0x3a2414, 0.5), 0, 0.97, ARKA + 0.14); for (const s of [-1, 1]) kutu(g, 0.09, 0.06, 10, mat(0x3a2414, 0.5), s * (W / 2 - 0.14), 0.97, 0);
    for (let x = -W / 2 + 0.6; x < W / 2; x += 1.2) if (x < PX0 - 0.2 || x > PX1 + 0.2) golgesiz(kutu(g, 0.9, 0.55, 0.02, mat(0x5a3a26, 0.5), x, 0.48, ARKA + 0.155));
    kutu(g, W, 0.18, 0.18, mat(0xc8b89a, 0.6), 0, H - 0.09, ARKA + 0.18); for (const s of [-1, 1]) kutu(g, 0.18, 0.18, 10, mat(0xc8b89a, 0.6), s * (W / 2 - 0.18), H - 0.09, 0);
    golgesiz(kutu(g, W, 0.12, 10, mat(0x2a1e18, 0.9), 0, H + 0.06, 0));

    // ---- pencere: gece Boğaz'ı
    const dis = new THREE.Group(); g.add(dis);
    gokKubbe(dis, { orta: '#0a1430', ufuk: '#2a2a44', tohum: 6 }); yildizlar(dis, 300); ay(dis, 18, 16, -120, 2.5);
    const kiyi = karsiKiyi(dis, { z: -80, genislik: 180, sayi: 220, isik: 0xffb860 });
    const kopruAnim = kopru(dis, { x: 40, z: -150, y: -4, aciklik: 90, ry: -0.3 });
    golgesiz(duzlem(dis, 260, 200, mat(0x050c18, 0.15, 0.3), 0, -4, -100, -Math.PI / 2));
    for (let i = 0; i < 40; i++) golgesiz(kutu(dis, 0.6 + r() * 2.5, 0.01, 0.06, isikli(0xffc070, 0.5 + r()), -60 + r() * 120, -3.98, -50 - r() * 30));   // su üstünde ışık yansımaları
    // pencere kasası, kayıtlar ve cam
    const kasa = mat(0x2a1a10, 0.5);
    for (const x of [PX0, (PX0 + PX1) / 2, PX1]) kutu(g, 0.1, PY1 - PY0 + 0.1, 0.18, kasa, x, (PY0 + PY1) / 2, ARKA);
    for (const y of [PY0, 2.25, PY1]) kutu(g, PX1 - PX0 + 0.1, 0.08, 0.18, kasa, (PX0 + PX1) / 2, y, ARKA);
    kutu(g, PX1 - PX0 + 0.4, 0.06, 0.3, mat(0x3a2414, 0.5), (PX0 + PX1) / 2, PY0 - 0.02, ARKA + 0.12);
    golgesiz(duzlem(g, PX1 - PX0, PY1 - PY0, new THREE.MeshPhysicalMaterial({ color: 0x9ab0c8, roughness: 0.05, transparent: true, opacity: 0.1, depthWrite: false }), (PX0 + PX1) / 2, (PY0 + PY1) / 2, ARKA + 0.02));
    // kadife perdeler (dalgalı) ve korniş
    const perde = (x, w) => { const geo = new THREE.PlaneGeometry(w, 3.1, 24, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 18) * 0.05); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, kadife); m.position.set(x, 1.6, ARKA + 0.25); g.add(m); };
    perde(PX0 - 0.35, 0.9); perde(PX1 + 0.35, 0.9);
    silindir(g, 0.025, 0.025, PX1 - PX0 + 2, mat(0xb8903a, 0.3, 1), (PX0 + PX1) / 2, 3.18, ARKA + 0.28, 8).rotation.z = Math.PI / 2;
    const ayIsik = new THREE.SpotLight(0x8aa0d8, 8, 12, 0.6, 0.8, 1.5); ayIsik.position.set(1, 3, ARKA - 1.5); ayIsik.target.position.set(0.4, 0, -1.5); g.add(ayIsik, ayIsik.target);

    // ---- oyun masası: yeşil çuha, maun kenar, kâğıtlar ve fişler
    const masa = new THREE.Group(); masa.position.set(-0.2, 0, -1.9); g.add(masa);
    silindir(masa, 0.98, 0.98, 0.06, mat(0x4a1e0c, 0.3), 0, 0.78, 0, 48); silindir(masa, 0.86, 0.86, 0.02, kumasMat(0x1f5a32, { roughness: 1 }), 0, 0.815, 0, 48);
    silindir(masa, 0.12, 0.35, 0.75, mat(0x3a1a0c, 0.4), 0, 0.38, 0); silindir(masa, 0.5, 0.55, 0.06, mat(0x3a1a0c, 0.4), 0, 0.03, 0, 24);
    const kart = mat(0xf6f2e8, 0.6), sirt = mat(0x8a1a1a, 0.6);
    for (let i = 0; i < 5; i++) { const k = kutu(masa, 0.06, 0.003, 0.09, kart, -0.15 + i * 0.075, 0.828, 0.0); k.rotation.y = (r() - 0.5) * 0.2; }
    for (let i = 0; i < 7; i++) { const a = i * 0.9; const k = kutu(masa, 0.06, 0.003, 0.09, sirt, Math.cos(a) * 0.55, 0.828, Math.sin(a) * 0.55); k.rotation.y = a + 0.6; }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6 + j * 2; i++) silindir(masa, 0.022, 0.022, 0.008, mat([0xb02020, 0x202020, 0xe8e0d0, 0x2050a0][j], 0.4), -0.4 + j * 0.25 + (i % 2) * 0.01, 0.825 + i * 0.008, 0.45 - j * 0.05, 16);
    silindir(masa, 0.07, 0.055, 0.03, mat(0x9a9a9a, 0.2, 0.9), 0.45, 0.835, -0.3, 16); for (let i = 0; i < 3; i++) { const s = silindir(masa, 0.004, 0.004, 0.06, mat(0xe8e0d0, 0.8), 0.45 + (i - 1) * 0.02, 0.86, -0.3, 6); s.rotation.z = 1.3; }
    bardak(masa, -0.5, 0.815, -0.35, 0.4); bardak(masa, 0.6, 0.815, 0.2, 0.2);
    const sandalye = await model('dining_chair_02', { boy: 1.0, eksen: 'y' }).catch(() => null);
    if (sandalye) for (const [a, rr] of [[Math.PI * 0.85, 1.2], [Math.PI * 0.15, 1.25], [Math.PI * 1.5, 1.2], [Math.PI * 1.12, 1.4]]) { const c = sandalye.clone(); c.position.set(-0.2 + Math.cos(a) * rr, 0, -1.9 + Math.sin(a) * rr); c.rotation.y = -a - Math.PI / 2 + (r() - 0.5) * 0.4; g.add(c); }
    // sarkıt lamba ve duman katmanları
    silindir(g, 0.006, 0.006, 1.2, mat(0x111111, 0.5), -0.2, 2.95, -1.9);
    const abajur = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.3, 32, 1, true), mat(0x1f4a2a, 0.4, 0.2, { side: THREE.DoubleSide })); abajur.position.set(-0.2, 2.3, -1.9); g.add(abajur);
    golgesiz(kure(g, 0.07, isikli(0xffe0a0, 6), -0.2, 2.2, -1.9));
    const lamba = new THREE.SpotLight(0xffd8a0, 40, 7, 0.8, 0.55, 2); lamba.position.set(-0.2, 2.2, -1.9); lamba.target.position.set(-0.2, 0, -1.9); lamba.castShadow = true; lamba.shadow.mapSize.set(1024, 1024); g.add(lamba, lamba.target);
    isikHavuzu(g, -0.2, -1.9, 2.0, 0xffc080, 0.2, 0.01);
    const dumanM = new THREE.MeshBasicMaterial({ map: dumanDoku(), color: 0xc8bca8, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
    const dumanlar = [];
    for (let i = 0; i < 4; i++) { const d = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.0), dumanM)); d.position.set(-0.2 + (r() - 0.5) * 0.5, 1.7 + i * 0.18, -1.9 + (r() - 0.5) * 0.4); d.rotation.y = i * 0.8; g.add(d); dumanlar.push(d); }

    // ---- sol: içki dolabı (arkadan ışıklı şişeler) ve tüplü televizyon
    const dolap = new THREE.Group(); dolap.position.set(-W / 2 + 0.35, 0, -2.4); dolap.rotation.y = Math.PI / 2; g.add(dolap);
    kutu(dolap, 2.0, 2.3, 0.5, lambri, 0, 1.15, 0); golgesiz(kutu(dolap, 1.8, 1.1, 0.02, isikli(0xffb060, 0.9), 0, 1.65, 0.2));
    for (const y of [1.2, 1.65]) kutu(dolap, 1.8, 0.03, 0.4, mat(0xd8e4e8, 0.05, 0, { transparent: true, opacity: 0.5 }), 0, y, 0.05);
    for (const y of [1.215, 1.665]) for (let i = 0; i < 9; i++) { const c = [0x2a5a2a, 0x6a3a14, 0xe8e0d0, 0x8a2a1a, 0x1a2a1a][i % 5]; silindir(dolap, 0.035, 0.035, 0.24, mat(c, 0.1, 0, { transparent: true, opacity: 0.85 }), -0.8 + i * 0.2, y + 0.12, 0.05, 10); silindir(dolap, 0.012, 0.016, 0.08, mat(c, 0.1), -0.8 + i * 0.2, y + 0.28, 0.05, 8); }
    kutu(dolap, 2.04, 0.06, 0.55, mat(0x2a1a10, 0.4), 0, 2.33, 0); isik(g, 0xffb060, 3, -W / 2 + 0.9, 1.7, -2.4, 4);
    const tv = await model('Television_01').catch(() => null);
    kutu(g, 0.9, 0.6, 0.5, lambri, -W / 2 + 0.4, 0.3, 0.2);
    if (tv) { tv.position.set(-W / 2 + 0.45, 0.6, 0.2); tv.rotation.y = Math.PI / 2; g.add(tv); }
    const kar = golgesiz(kutu(g, 0.02, 0.28, 0.36, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0x9aa8c0, emissiveIntensity: 0.8 }), -W / 2 + 0.68, 0.84, 0.2));
    const tvIsik = isik(g, 0x9ab0e0, 1.5, -W / 2 + 1.2, 0.9, 0.2, 4);

    // ---- sağ: Chesterfield kanepe, sehpa, aplikler, afişler, aralık kapı
    const kanepe = await model('Sofa_01', { boy: 2.1, eksen: 'x' }).catch(() => null);
    if (kanepe) { kanepe.position.set(W / 2 - 0.55, 0, -1.0); kanepe.rotation.y = -Math.PI / 2; g.add(kanepe); }
    kutu(g, 0.5, 0.45, 0.9, lambri, W / 2 - 1.5, 0.225, -1.0); bardak(g, W / 2 - 1.45, 0.45, -1.2, 0.3); silindir(g, 0.07, 0.055, 0.03, mat(0x9a9a9a, 0.2, 0.9), W / 2 - 1.55, 0.465, -0.8, 16);
    const aplikler = [];
    for (const [x, z, ry] of [[-2.6, ARKA + 0.12, 0], [4.0, ARKA + 0.12, 0], [W / 2 - 0.12, 1.0, -Math.PI / 2], [-W / 2 + 0.12, -0.8, Math.PI / 2]]) {
      const a = new THREE.Group(); a.position.set(x, 2.25, z); a.rotation.y = ry; g.add(a);
      kutu(a, 0.1, 0.18, 0.04, mat(0xb8903a, 0.3, 1), 0, 0, 0.02); silindir(a, 0.012, 0.012, 0.16, mat(0xb8903a, 0.3, 1), 0, 0.05, 0.1, 6).rotation.x = Math.PI / 2;
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.16, 16, 1, true), mat(0xf2e0c0, 0.8, 0, { side: THREE.DoubleSide, emissive: 0xffb060, emissiveIntensity: 0.9 })); s.position.set(0, 0.12, 0.18); a.add(s);
      const wp = new THREE.Vector3(); s.getWorldPosition(wp); golgesiz(s); aplikler.push(isik(g, 0xffb878, 2.6, wp.x, wp.y, wp.z, 4)); hale(g, wp.x, wp.y, wp.z, 0.9, 0xffa050, 0.3);
    }
    // gazino afişleri ve fotoğraflar
    const afis = (yazi, x, y, z, ry, zeminR) => { const a = tabela(g, yazi, 0.62, 0.86, x, y, z, { ry, zemin: zeminR, yazi: '#f6e8c8', font: '700 ', isik: 0.08, kenar: '#e8c870', aile: 'Georgia, serif' }); kutu(g, 0.68, 0.92, 0.03, mat(0x1a1210, 0.4), x - Math.sin(ry) * 0.016, y, z - Math.cos(ry) * 0.016, ry); return a; };
    afis('TARABYA\nGAZİNOSU\n\nBU AKŞAM\nBÜYÜK\nPROGRAM', -3.9, 1.9, ARKA + 0.13, 0, '#7a1a1a');
    afis('YILBAŞI\nGALASI\n\n1984', -1.9, 1.95, ARKA + 0.13, 0, '#1a2a4a');
    cerceve(g, 0.5, 0.38, 3.6, 1.75, ARKA + 0.12, { tohum: 2, tur: 'manzara', renk: 0x6a4a2a }); cerceve(g, 0.34, 0.44, 4.3, 1.8, ARKA + 0.12, { tohum: 7, renk: 0x6a4a2a });
    // aralık kapı (sağ duvar, ön): koridordan gelen sıcak ışık şeridi
    golgesiz(kutu(g, 0.03, 2.2, 0.16, isikli(0xffb060, 2.5), W / 2 - 0.1, 1.1, 2.6)); kutu(g, 0.06, 2.25, 0.95, lambri, W / 2 - 0.4, 1.12, 2.15).rotation.y = 0.7;
    // portmanto ve trençkot (sol ön)
    const pX = -W / 2 + 0.6, pZ = 2.3;
    silindir(g, 0.025, 0.04, 1.8, mat(0x2a1a10, 0.5), pX, 0.9, pZ); silindir(g, 0.2, 0.22, 0.04, mat(0x2a1a10, 0.5), pX, 0.02, pZ, 16);
    for (let i = 0; i < 4; i++) { const k = silindir(g, 0.01, 0.01, 0.2, mat(0x2a1a10, 0.5), pX + Math.cos(i * 1.57) * 0.1, 1.75, pZ + Math.sin(i * 1.57) * 0.1); k.rotation.z = 0.6; }
    const trenc = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 1.05, 18, 1, true), mat(0xb89a6a, 0.85, 0, { side: THREE.DoubleSide })); trenc.position.set(pX + 0.1, 1.2, pZ + 0.05); g.add(trenc);
    silindir(g, 0.11, 0.12, 0.1, mat(0x2a1a14, 0.7), pX - 0.05, 1.84, pZ, 16);   // şapka
    // kilim (masanın altında)
    const kil = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.8), mat(0xffffff, 0.95, 0, { map: kilim([0x5a1a1a, 0xd8c8a0, 0x1a2a3a, 0x2a1210], 8) }))); kil.rotation.x = -Math.PI / 2; kil.position.set(-0.2, 0.004, -1.6); g.add(kil);
    // tavan vantilatörü (yavaş döner)
    const pervane = new THREE.Group(); pervane.position.set(2.6, H - 0.35, 0.6); g.add(pervane); silindir(g, 0.012, 0.012, 0.3, mat(0x3a2a1a, 0.5), 2.6, H - 0.16, 0.6, 6);
    silindir(pervane, 0.1, 0.1, 0.12, mat(0x8a6a3a, 0.35, 0.8), 0, 0, 0, 16);
    for (let i = 0; i < 4; i++) { const k = kutu(pervane, 0.7, 0.012, 0.14, mat(0x4a2a14, 0.5), Math.cos(i * Math.PI / 2) * 0.42, -0.02, Math.sin(i * Math.PI / 2) * 0.42); k.rotation.y = -i * Math.PI / 2; }
    // genel dolgu (oda tamamen kararmasın)
    isik(g, 0xffb878, 6, 0, 2.8, 1.5, 9);
    kablo(g, [[-0.2, H, -1.9], [-0.2, H - 0.05, -1.9]], 0x111111, 0.004);

    const taban = aplikler.map(l => l.intensity);
    pencereHuzmesi(g, [(PX0 + PX1) / 2, (PY0 + PY1) / 2, ARKA + 0.12], PX1 - PX0, PY1 - PY0, new THREE.Vector3(-0.3, -0.5, 1).normalize().toArray(), { uzunluk: 4.5, renk: 0x9ab0ff, guc: 0.08 });
    return t => {
      kiyi(t); kopruAnim(t); huzmeAnim(t);
      lamba.intensity = 40 * (0.98 + 0.02 * Math.sin(t * 40));
      dumanlar.forEach((d, i) => { d.rotation.y = i * 0.8 + t * 0.04 * (i % 2 ? 1 : -1); d.position.y = 1.7 + i * 0.18 + Math.sin(t * 0.3 + i) * 0.05; });
      aplikler.forEach((l, i) => { l.intensity = taban[i] * (0.96 + 0.04 * Math.sin(t * 3 + i)); });
      const k = 0.6 + 0.4 * Math.abs(Math.sin(t * 7) * Math.sin(t * 2.3)); kar.material.emissiveIntensity = k; tvIsik.intensity = 1.5 * k;
      pervane.rotation.y = t * 1.2;
    };
  }
};
