import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli, cam } from './_ortak.js';
import { sehir, kagitlar, kablo, bardak } from './_prosedur.js';
import { tabela, tavanKaro, isikHavuzu, hale } from './_gece.js';
import { rnd } from '../prims.js';
import { huzme, huzmeAnim, kir } from './_sinema.js';

// Hastane: gece yoğun bakım koridoru. Linolyum zemin ve yön şeridi, asma tavan ve floresan paneller (biri titrer),
// iki yanda tutunma barları ve çarpma bantları, küçük camlı hasta odası kapıları (içeride monitörlerin mavi ışığı),
// mavi bekleme sandalyeleri, hemşire bankosu (monitörler, dosyalar, telefon, sandalye), yanık içecek otomatı,
// sedye, tekerlekli sandalye, serum askısı, el dezenfektanları, yangın dolabı, ıslak zemin uyarısı,
// ucunda otomatik cam kapı, solda büyük pencere ve gece şehir. Pencere camının ışığı ruh hâlinin `win` rengine döner
// (şafakta soğuk maviden sıcak sarıya). Cilalı linolyum floresanları ve otomatı yerel yansıma probuyla yansıtır;
// panellerin altında hafif ışık hacmi, duvar diplerinde tekerlek izleri ve kir, bankoda ilk yardım çantası.
export default {
  hdri: 'hospital_room',
  bilgi: { sis: [16, 44] },
  async kur(g, { doku, model }) {
    const [lino, duvar] = await Promise.all([doku('old_linoleum_flooring_01', 0.5, 0.5, { color: 0xcfd8d2, roughness: 0.3 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xeef0ea })]);
    const r = rnd(83), golgesiz = m => { m.userData.golgesiz = true; return m; };
    const W = 3.5, H = 3.0, Z0 = 6, UC = -15.5, L = Z0 - UC, ZM = (Z0 + UC) / 2;
    const krom = mat(0xb8bec4, 0.25, 1), plastik = mat(0x2f5f8a, 0.45), koyu = mat(0x2a2e33, 0.5), yesil = mat(0x8fb0a8, 0.55);
    kutu(g, 2 * W, 0.1, L, lino, 0, -0.05, ZM);
    golgesiz(kutu(g, 0.3, 0.008, L, mat(0x2f7a7a, 0.5), 1.0, 0.004, ZM)); golgesiz(kutu(g, 0.12, 0.008, L, mat(0xe8b830, 0.5), 1.35, 0.004, ZM));
    for (const s of [-1, 1]) {
      kutu(g, 0.2, H, L, duvar, s * (W + 0.1), H / 2, ZM);
      kutu(g, 0.04, 1.0, L, yesil, s * (W - 0.01), 0.5, ZM);
      kutu(g, 0.06, 0.18, L, mat(0xd9dcd6, 0.4), s * (W - 0.03), 0.95, ZM);                    // çarpma bandı
      for (let z = Z0 - 1; z > UC + 1; z -= 2) kutu(g, 0.1, 0.06, 0.04, krom, s * (W - 0.06), 0.95, z);
      silindir(g, 0.025, 0.025, L - 1, krom, s * (W - 0.11), 0.95, ZM, 8).rotation.x = Math.PI / 2;  // tutunma barı
      kutu(g, 0.04, 0.1, L, mat(0x6a7a76, 0.6), s * (W - 0.02), 0.05, ZM);
    }
    // asma tavan ve floresan paneller
    const tk = tavanKaro('#eceee8').clone(); tk.repeat.set(2 * W / 0.6, L / 0.6); tk.needsUpdate = true;
    const tavan = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(2 * W, L), mat(0xffffff, 0.9, 0, { map: tk }))); tavan.rotation.x = Math.PI / 2; tavan.position.set(0, H, ZM); g.add(tavan);
    const paneller = [], panelIsik = [];
    for (let z = Z0 - 1.2; z > UC + 1; z -= 2.4) { kutu(g, 0.66, 0.02, 1.26, mat(0xd8dcd8, 0.4, 0.4), 0, H - 0.005, z); paneller.push(golgesiz(kutu(g, 0.6, 0.012, 1.2, isikli(0xeaf4ff, 1.2), 0, H - 0.012, z))); }
    for (const z of [3.5, -1.5, -6.5, -11.5]) panelIsik.push(isik(g, 0xe0eeff, 4.5, 0, H - 0.3, z, 8));
    for (let z = Z0 - 1.2; z > UC + 1; z -= 4.8) huzme(g, [0, H - 0.02, z], [0, 0, z], { r0: 0.45, r1: 1.4, renk: 0xe8f2ff, guc: 0.07, kenar: 1.2 });
    for (const sx of [-1, 1]) { kir(g, 'dip', L, 0.5, sx * (W - 0.045), 0.3, ZM, { ry: -sx * Math.PI / 2, renk: 0x2a3030, guc: 0.3, tohum: 8 }); kir(g, 'leke', 0.9, L, sx * (W - 0.6), 0.003, ZM, { rx: -Math.PI / 2, renk: 0x1a1e1e, guc: 0.25, tohum: 9 }); }
    for (let i = 0; i < 4; i++) kir(g, 'leke', 1.4, 1.2, (r() - 0.5) * 3, 0.0035, Z0 - 3 - i * 5, { rx: -Math.PI / 2, renk: 0x2a2a24, guc: 0.15, tohum: 10 + i });
    // havalandırma ızgaraları ve duman dedektörleri
    for (const z of [0.6, -8.4]) { kutu(g, 0.5, 0.01, 0.5, mat(0xd0d4d0, 0.5, 0.3), -1.6, H - 0.006, z); for (let i = 0; i < 6; i++) golgesiz(kutu(g, 0.46, 0.012, 0.02, koyu, -1.6, H - 0.012, z - 0.2 + i * 0.08)); }
    for (const z of [-3.6, -10.8]) silindir(g, 0.07, 0.07, 0.03, mat(0xf2f2f2, 0.5), 1.6, H - 0.015, z, 16);

    // ---- sol: büyük pencere (gece şehir) ve bekleme sandalyeleri
    const manzara = new THREE.MeshBasicMaterial({ map: sehir({ gece: true, tohum: 91, bogaz: true }).clone(), color: 0x8090b0, fog: false }); manzara.map.repeat.set(0.45, 0.6); manzara.map.offset.set(0.25, 0.25); manzara.map.needsUpdate = true;
    const PZ = -6.5;
    golgesiz(duzlem(g, 3.4, 1.8, manzara, -W - 0.15, 1.85, PZ, 0, Math.PI / 2));
    const camP = golgesiz(kutu(g, 0.02, 1.7, 3.2, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0x0d1a33, emissiveIntensity: 0.25, transparent: true, opacity: 0.35, depthWrite: false }), -W + 0.02, 1.85, PZ));
    for (const z of [PZ + 1.6, PZ, PZ - 1.6]) kutu(g, 0.06, 1.8, 0.08, mat(0xd9dcd6, 0.4), -W + 0.04, 1.85, z);
    for (const y of [1.0, 2.72]) kutu(g, 0.16, 0.08, 3.3, mat(0xd9dcd6, 0.4), -W + 0.06, y, PZ);
    for (let i = 0; i < 10; i++) golgesiz(kutu(g, 0.03, 1.72, 0.1, mat(0xe8e8e0, 0.6), -W + 0.1, 1.85, PZ - 1.55 + i * 0.08)).rotation.y = 0.9;   // toplanmış dikey perde
    const pIsik = isik(g, 0x4060a0, 1.5, -W + 0.8, 1.9, PZ, 6);
    const sandalye = (x, z) => { kutu(g, 0.46, 0.05, 0.46, plastik, x, 0.46, z); const s = kutu(g, 0.06, 0.46, 0.44, plastik, x - 0.22, 0.74, z); s.rotation.z = 0.08; for (const dz of [-0.2, 0.2]) kutu(g, 0.035, 0.44, 0.035, krom, x + 0.1, 0.22, z + dz); };
    for (const z of [-1.6, -2.15, -2.7, -3.25]) sandalye(-W + 0.4, z);
    kutu(g, 0.05, 0.05, 2.0, krom, -W + 0.5, 0.42, -2.42);
    kagitlar(g, -W + 0.42, 0.49, -2.7, 2, 6); bardak(g, -W + 0.42, 0.49, -3.25, 0.2);
    const saksi = await model('potted_plant_04', { boy: 0.9, eksen: 'y' }).catch(() => null);
    if (saksi) { saksi.position.set(-W + 0.4, 0, -4.1); g.add(saksi); }

    // ---- sol ön: içecek otomatı (yanık)
    const oto = new THREE.Group(); oto.position.set(-W + 0.45, 0, 0.6); oto.rotation.y = Math.PI / 2; g.add(oto);
    kutu(oto, 0.95, 1.85, 0.8, mat(0xb82a2a, 0.4, 0.3), 0, 0.925, 0);
    const vc = document.createElement('canvas'); vc.width = 128; vc.height = 192; const vk = vc.getContext('2d');
    vk.fillStyle = '#dfe8f0'; vk.fillRect(0, 0, 128, 192);
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { vk.fillStyle = ['#c83a2a', '#2a6ac8', '#e8c040', '#3aa860', '#f2f2f2'][(x + y) % 5]; vk.fillRect(8 + x * 23, 10 + y * 36, 16, 26); vk.fillStyle = '#8a9098'; vk.fillRect(4, 38 + y * 36, 120, 3); }
    const vt = new THREE.CanvasTexture(vc); vt.colorSpace = THREE.SRGBColorSpace;
    golgesiz(duzlem(oto, 0.6, 1.25, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: vt, emissiveIntensity: 1.1 }), -0.1, 1.1, 0.405));
    kutu(oto, 0.2, 0.5, 0.02, koyu, 0.33, 1.1, 0.41); kutu(oto, 0.6, 0.18, 0.02, koyu, -0.1, 0.28, 0.41);
    const otoIsik = isik(g, 0xd8e8ff, 3.5, -W + 1.3, 1.2, 0.6, 5); isikHavuzu(g, -W + 1.1, 0.6, 1.4, 0xd8e8ff, 0.12);

    // ---- sağ: hasta odası kapıları (küçük camdan mavi monitör ışığı)
    const kapi = (z, no) => {
      const K = new THREE.Group(); K.position.set(W - 0.03, 0, z); K.rotation.y = -Math.PI / 2; g.add(K);
      kutu(K, 1.3, 2.25, 0.06, mat(0xc9d6dc, 0.5), 0, 1.125, 0); kutu(K, 1.42, 2.32, 0.04, mat(0xd9dcd6, 0.5), 0, 1.16, -0.02);
      golgesiz(kutu(K, 0.22, 0.5, 0.02, isikli(0x5a90c8, 0.9), 0.3, 1.55, 0.035)); kutu(K, 0.05, 0.24, 0.07, krom, -0.5, 1.0, 0.05);
      tabela(K, 'ODA ' + no, 0.36, 0.14, 0.45, 2.45, 0.02, { zemin: '#f4f4f0', yazi: '#2f5f8a', isik: 0.3 });
      kutu(K, 0.12, 0.18, 0.06, mat(0xf2f2f2, 0.4), -0.85, 1.25, 0.05);                       // dezenfektan
    };
    kapi(-1.2, 212); kapi(-9.4, 216); kapi(-12.4, 218);
    // ---- sağ: hemşire bankosu
    const B = new THREE.Group(); B.position.set(W - 0.7, 0, -5.4); g.add(B);
    kutu(B, 0.9, 1.05, 3.2, mat(0xe9e4da, 0.6), 0, 0.525, 0); kutu(B, 1.0, 0.05, 3.3, mat(0x6a7a7e, 0.3, 0.2), 0, 1.08, 0);
    kutu(B, 0.04, 0.45, 3.1, mat(0x3f8a8a, 0.5), -0.46, 0.55, 0); kutu(B, 0.5, 0.04, 3.0, mat(0xe8e4dc, 0.5), 0.3, 0.78, 0);
    const monitor = (z, renk) => { const m = new THREE.Group(); m.position.set(0.35, 1.1, z); m.rotation.y = -Math.PI / 2 - 0.25; B.add(m); kutu(m, 0.45, 0.32, 0.04, koyu, 0, 0.26, 0); const e = golgesiz(kutu(m, 0.41, 0.28, 0.01, new THREE.MeshStandardMaterial({ color: 0x000000, emissive: renk, emissiveIntensity: 1.1 }), 0, 0.26, 0.022)); kutu(m, 0.05, 0.12, 0.05, koyu, 0, 0.06, -0.02); return e; };
    const ekran = monitor(0.6, 0x1a8a6a); monitor(-0.4, 0x2a5a9a);
    // monitörde kalp ritmi (kanvas)
    const ec = document.createElement('canvas'); ec.width = 256; ec.height = 160; const ek = ec.getContext('2d'); const et = new THREE.CanvasTexture(ec); et.colorSpace = THREE.SRGBColorSpace;
    ekran.material.emissiveMap = et; ekran.material.emissive.setHex(0xffffff);
    const ritim = t => { ek.fillStyle = '#04100c'; ek.fillRect(0, 0, 256, 160); ek.strokeStyle = '#30ff9a'; ek.lineWidth = 3; ek.beginPath(); for (let x = 0; x < 256; x++) { const f = ((x + t * 80) % 90) / 90, y = 70 - (f > 0.4 && f < 0.45 ? -40 : f > 0.45 && f < 0.5 ? 45 : Math.sin(f * 6) * 4); x ? ek.lineTo(x, y) : ek.moveTo(x, y); } ek.stroke(); ek.fillStyle = '#30ff9a'; ek.font = '700 28px monospace'; ek.fillText('72', 200, 140); ek.fillStyle = '#5ab0ff'; ek.fillText('98%', 10, 140); et.needsUpdate = true; };
    ritim(0);
    for (let i = 0; i < 5; i++) kutu(B, 0.24, 0.035, 0.32, mat([0x3a7ac8, 0xe8e4d8, 0xc83a3a][i % 3], 0.6), 0.1, 1.12 + i * 0.035, -1.1 + (r() - 0.5) * 0.03);
    kagitlar(B, -0.15, 1.105, 0.1, 3, 14); kutu(B, 0.18, 0.06, 0.22, mat(0x2a2a2a, 0.4), 0.1, 1.135, 1.2);    // telefon
    bardak(B, -0.2, 1.105, 1.0, 0.4);
    const bitki = await model('potted_plant_04', { boy: 0.45, eksen: 'y' }).catch(() => null);
    if (bitki) { bitki.position.set(0.1, 1.105, -1.45); B.add(bitki); }
    tabela(g, 'HEMŞİRE BANKOSU', 1.4, 0.24, W - 0.02, 2.5, -5.4, { ry: -Math.PI / 2, zemin: '#2f5f8a', isik: 0.7 });
    isik(g, 0xf0f8ff, 3, W - 1.2, 2.0, -5.4, 5);
    // ---- koridorda: sedye, tekerlekli sandalye, serum askısı, ıslak zemin uyarısı, yangın dolabı
    const sedye = new THREE.Group(); sedye.position.set(W - 0.55, 0, 2.6); g.add(sedye);
    kutu(sedye, 0.62, 0.1, 1.9, mat(0xe8e8e4, 0.6), 0, 0.72, 0); kutu(sedye, 0.6, 0.04, 1.85, mat(0x9ab8d8, 0.8), 0, 0.79, 0);
    const yastik = kutu(sedye, 0.5, 0.08, 0.35, mat(0xf2f2f2, 0.8), 0, 0.85, -0.7); void yastik;
    for (const [dx, dz] of [[-0.25, -0.8], [0.25, -0.8], [-0.25, 0.8], [0.25, 0.8]]) { kutu(sedye, 0.04, 0.6, 0.04, krom, dx, 0.38, dz); silindir(sedye, 0.05, 0.05, 0.04, koyu, dx, 0.05, dz, 10).rotation.z = Math.PI / 2; }
    for (const s of [-1, 1]) kutu(sedye, 0.02, 0.04, 1.6, krom, s * 0.32, 0.92, 0);
    const [tekerlekli, uyari, tup] = await Promise.all([model('wheelchair_01').catch(() => null), model('WetFloorSign_01').catch(() => null), model('korean_fire_extinguisher_01').catch(() => null)]);
    if (tekerlekli) { tekerlekli.position.set(-W + 0.6, 0, -8.6); tekerlekli.rotation.y = 1.2; g.add(tekerlekli); }
    if (uyari) { uyari.position.set(-0.9, 0, -3.8); uyari.rotation.y = 0.4; g.add(uyari); }
    const serum = new THREE.Group(); serum.position.set(W - 0.5, 0, -11.0); g.add(serum);
    silindir(serum, 0.012, 0.012, 1.9, krom, 0, 0.95, 0, 6); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; kutu(serum, 0.3, 0.02, 0.02, krom, Math.cos(a) * 0.15, 0.05, Math.sin(a) * 0.15).rotation.y = -a; }
    kutu(serum, 0.3, 0.012, 0.012, krom, 0, 1.88, 0); kutu(serum, 0.1, 0.18, 0.03, mat(0xe8f4f8, 0.2, 0, { transparent: true, opacity: 0.7 }), 0.12, 1.75, 0);
    kablo(serum, [[0.12, 1.66, 0], [0.16, 1.2, 0.05], [0.1, 0.9, 0.08]], 0xd8e8e8, 0.003);
    const dolap = new THREE.Group(); dolap.position.set(-W + 0.03, 0, -11.6); dolap.rotation.y = Math.PI / 2; g.add(dolap);
    kutu(dolap, 0.7, 0.9, 0.12, mat(0xc82a2a, 0.4, 0.2), 0, 1.4, 0.06); golgesiz(kutu(dolap, 0.55, 0.6, 0.01, mat(0xd8e8ec, 0.1, 0, { transparent: true, opacity: 0.4 }), 0, 1.45, 0.125));
    if (tup) { tup.position.set(0, 0.9, 0.05); tup.scale.setScalar(0.85); dolap.add(tup); }
    tabela(dolap, 'YANGIN DOLABI', 0.6, 0.12, 0, 1.95, 0.02, { zemin: '#c82a2a', isik: 0.5 });

    // ---- koridorun ucu: otomatik cam kapı
    kutu(g, 2 * W, H, 0.2, duvar, 0, H / 2, UC - 0.1);
    kutu(g, 2.6, 2.5, 0.12, krom, 0, 1.25, UC + 0.02);
    const camM = cam(); camM.opacity = 0.3;
    const kapilar = [-1, 1].map(s => golgesiz(kutu(g, 1.15, 2.35, 0.04, camM, s * 0.6, 1.2, UC + 0.12)));
    golgesiz(kutu(g, 2.4, 2.3, 0.02, isikli(0xdfefff, 0.6), 0, 1.2, UC + 0.03)); hale(g, 0, 1.4, UC + 0.4, 3, 0xdfefff, 0.15);
    tabela(g, 'YOĞUN BAKIM', 2.2, 0.36, 0, 2.75, UC + 0.12, { yazi: '#ffffff', zemin: '#2f5f8a', isik: 0.7 });
    tabela(g, 'ÇIKIŞ', 0.6, 0.22, -2.6, 2.75, UC + 0.12, { yazi: '#ffffff', zemin: '#1f8a4a', isik: 1.2 });
    tabela(g, 'ZİYARET SAATLERİ\n13:00 - 14:00 · 19:00 - 20:00', 1.2, 0.36, 2.3, 1.6, UC + 0.12, { yazi: '#2f5f8a', zemin: '#f4f4f0', isik: 0.3 });
    const saat = await model('wall_clock', { boy: 0.34, eksen: 'y' }).catch(() => null);
    if (saat) { saat.position.set(-1.9, 2.5, UC + 0.02); g.add(saat); }
    const canta = await model('medical_box', { boy: 0.4, eksen: 'x' }).catch(() => null);
    if (canta) { canta.position.set(W - 0.45, 0.8, 1.9); canta.rotation.y = -0.4; g.add(canta); }

    const tmp = new THREE.Color(), sonuk = isikli(0x506070, 0.6);
    let rT = 0;
    return (t, m, dt) => {
      const k = Math.min(1, (dt || 0.016) * (m && m.hiz ? m.hiz : 2.5)), win = m && m.win !== undefined ? m.win : 0x0d1a33;
      camP.material.emissive.lerp(tmp.setHex(win), k);
      manzara.color.lerp(tmp.setHex(win === 0xffb860 ? 0xffe0c0 : 0x8090b0), k);
      pIsik.color.lerp(tmp.setHex(win), k); pIsik.intensity += ((win === 0xffb860 ? 6 : 1.5) - pIsik.intensity) * k;
      const on = Math.sin(t * 23) + Math.sin(t * 7.3) > -1.6;
      paneller[4].material = on ? paneller[0].material : sonuk;
      panelIsik[2].intensity = on ? 4.5 : 1.5;
      otoIsik.intensity = 3.5 * (0.97 + 0.03 * Math.sin(t * 50));
      if (t - rT > 0.1) { rT = t; ritim(t); }
      const a = Math.max(0, Math.sin(t * 0.35)) ** 3 * 0.55;
      kapilar[0].position.x = -0.6 - a; kapilar[1].position.x = 0.6 + a; huzmeAnim(t);
    };
  }
};
