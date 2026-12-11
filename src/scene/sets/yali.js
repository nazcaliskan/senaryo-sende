import * as THREE from 'three';
import { mat, kutu, silindir, duzlem, isik, mum, titret, cam, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar, ay } from '../dis.js';
import { pencereHuzmesi, toz, huzmeAnim, kir } from './_sinema.js';

// Yalı salonu (gece): balıksırtı parke, sıvalı duvarlar, mermer sütunlar, Boğaz'a bakan yüksek pencereler,
// uzun yemek masası, avize, şamdanlar, piyano, koltuklar, dedenin portresi. Pencereden su ve karşı kıyı ışıkları.
// Ay ışığı yüksek pencerelerden içeri soğuk hüzmeler hâlinde düşer (toz zerreleriyle); cilalı parke, lake piyano ve
// mermer yerel yansıma probunu yansıtır; köşede duvar saati, duvarda yaldızlı ayna, köşelerde is ve yaş izleri.
export default {
  hdri: 'lythwood_room',
  bilgi: { sis: [30, 160] },
  async kur(g, { doku, model, kalite }) {
    const [parke, siva, mermer, hali, kadife, ahsap] = await Promise.all([
      doku('herringbone_parquet', 0.5, 0.5, { roughness: 0.8 }), doku('painted_plaster_wall', 1, 1, { color: 0xf3ead8 }), doku('marble_01', 1, 1, { roughness: 0.4 }),
      doku('velour_velvet', 1.2, 1.2, { color: 0x9a7a7c }), doku('velour_velvet', 1, 1, { color: 0x6a1622 }), doku('dark_wooden_planks', 1, 1)]);
    const W = 14, D = 10, H = 4.3, arka = -5;
    // zemin, duvarlar, tavan
    kutu(g, W, 0.1, D + 4, parke, 0, -0.05, -1);
    for (const s of [-1, 1]) kutu(g, 0.3, H, D + 4, siva, s * W / 2, H / 2, -1);
    kutu(g, W, 0.25, D + 4, mat(0xf4efe4, 0.9), 0, H, -1).userData.golgesiz = true;
    kutu(g, W, 0.18, 0.18, mat(0xe8dfcc, 0.6), 0, H - 0.12, arka + 0.1);                         // korniş
    // arka duvar: sütunlar arası yüksek pencereler
    const pencereler = [-4.5, -1.5, 1.5, 4.5];
    kutu(g, W, 0.8, 0.3, siva, 0, 0.4, arka); kutu(g, W, 0.7, 0.3, siva, 0, H - 0.35, arka);
    for (const x of [-6.25, -3, 0, 3, 6.25]) { const w = x === -6.25 || x === 6.25 ? 1.2 : 0.9; kutu(g, w, H, 0.34, mermer, x, H / 2, arka); }
    const camM = cam();
    for (const x of pencereler) {
      duzlem(g, 2.1, 2.8, camM, x, 2.2, arka + 0.02).userData.golgesiz = true;
      for (const dx of [-1.05, 0, 1.05]) kutu(g, 0.06, 2.8, 0.08, mat(0xf2ede2, 0.5), x + dx, 2.2, arka + 0.05);
      for (const y of [0.82, 1.75, 2.7, 3.6]) kutu(g, 2.1, 0.05, 0.08, mat(0xf2ede2, 0.5), x, y, arka + 0.05);
      for (const s of [-1, 1]) { const p = kutu(g, 0.45, H - 0.3, 0.12, kadife, x + s * 1.2, (H - 0.3) / 2 + 0.05, arka + 0.25); p.scale.z = 1 + (((x * 7 + s * 3) % 5 + 5) % 5) * 0.07; }   // perdeler: sabit (fırınlanmış ışık eşlemesi için rastgele değil)
    }
    // dışarısı: Boğaz, karşı kıyı, ay, yıldızlar
    const dis = new THREE.Group(); g.add(dis);
    const suAnim = kalite === 'dusuk' ? (() => { duzlem(dis, 400, 300, mat(0x0a1a2e, 0.15, 0.2), 0, -1.6, -150, -Math.PI / 2); return () => {}; })()
      : su(dis, { y: -1.6, z: -105, boyut: 200, renk: 0x081a2c, gunes: new THREE.Vector3(-0.2, 0.15, -1), gunesRenk: 0x6a5a48, bozulma: 1.2 });
    const kiyi = karsiKiyi(dis, { z: -95, genislik: 220, sayi: 300 }); yildizlar(dis); ay(dis, -18, 22, -110, 2.4);
    duzlem(dis, 30, 3, mat(0x2a2620, 0.95), 0, -1.0, arka - 2, -Math.PI / 2);                   // rıhtım
    // halı ve yemek masası
    duzlem(g, 6.4, 3.4, hali, 0, 0.012, -2.4, -Math.PI / 2);
    const masa = new THREE.Group(); masa.position.set(0, 0, -2.6); g.add(masa);
    // uzun ceviz yemek masası (Poly Haven 'dining_table'), üstünde keten runner; model gelmezse kutu masa
    const masaM = await model('dining_table', { boy: 3.6, eksen: 'x', sec: /^dining_table$/ }).catch(() => null);
    let ust = 0.8;
    if (masaM) { const b = new THREE.Box3().setFromObject(masaM); masaM.scale.y *= 0.8 / (b.max.y - b.min.y); masa.add(masaM); ust = 0.8; }
    else { kutu(masa, 3.62, 0.22, 1.22, mat(0xf2ede2, 0.9), 0, 0.66, 0); for (const [x, z] of [[-1.6, -0.45], [1.6, -0.45], [-1.6, 0.45], [1.6, 0.45]]) kutu(masa, 0.08, 0.72, 0.08, ahsap, x, 0.36, z); }
    kutu(masa, 3.2, 0.006, 0.42, mat(0xeee6d4, 0.9), 0, ust + 0.003, 0);                         // keten runner
    const alevler = [], mumIsik = [];
    for (const x of [-1.1, 0, 1.1]) { alevler.push(mum(masa, x, 0.8, 0, 0.2)); }
    for (const x of [-1.4, -0.7, 0, 0.7, 1.4]) { silindir(masa, 0.13, 0.13, 0.012, mat(0xffffff, 0.3), x, 0.81, -0.32); silindir(masa, 0.03, 0.025, 0.09, mat(0xddeeff, 0.05, 0, { transparent: true, opacity: 0.5 }), x + 0.18, 0.85, -0.42); }
    mumIsik.push(isik(masa, 0xffa050, 2.2, 0, 1.15, 0, 6));
    const sandalye = await model('dining_chair_02', { boy: 1.0, eksen: 'y' });
    for (const x of [-1.2, 0, 1.2]) { const c = sandalye.clone(); c.position.set(x, 0, -0.85); masa.add(c); }
    for (const s of [-1, 1]) { const c = sandalye.clone(); c.position.set(s * 2.1, 0, 0); c.rotation.y = -s * Math.PI / 2; masa.add(c); }
    // avize
    const avize = await model('Chandelier_01', { boy: 1.1 }); avize.position.set(0, H - 1.25, -2.6); g.add(avize);
    avize.traverse(m => { if (m.isMesh) m.castShadow = false; });
    const avizeIsik = isik(g, 0xffd7a0, 14, 0, H - 1.0, -2.6, 12);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const k = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), isikli(0xffd090, 5)); k.position.set(Math.cos(a) * 0.38, H - 1.25 + 0.15, -2.6 + Math.sin(a) * 0.38); k.userData.golgesiz = true; g.add(k); }
    // piyano (dik): parlak siyah lake
    const lake = new THREE.MeshPhysicalMaterial({ color: 0x0a0a0c, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }); lake.userData.probGuc = 0.22;
    const piyano = new THREE.Group(); piyano.position.set(4.9, 0, -3.9); piyano.rotation.y = -0.35; g.add(piyano);
    kutu(piyano, 1.55, 1.3, 0.62, lake, 0, 0.65, 0); kutu(piyano, 1.45, 0.05, 0.3, lake, 0, 0.78, 0.42); kutu(piyano, 1.4, 0.03, 0.18, mat(0xf6f3ea, 0.3), 0, 0.81, 0.4);
    for (let i = 0; i < 20; i++) kutu(piyano, 0.03, 0.018, 0.1, lake, -0.65 + i * 0.07, 0.83, 0.37);
    alevler.push(mum(piyano, -0.55, 1.3, 0, 0.18)); mumIsik.push(isik(piyano, 0xffa050, 0.8, -0.55, 1.6, 0.1, 4));
    // oturma köşesi
    const [koltuk, kanepe, sehpa, saat, cerceve, bitki] = await Promise.all([model('ArmChair_01', { boy: 1.0, eksen: 'y' }), model('Sofa_01', { boy: 2.1, eksen: 'x' }),
      model('coffee_table_round_01', { boy: 0.9, eksen: 'x' }), model('mantel_clock_01', { boy: 0.4, eksen: 'y' }), model('fancy_picture_frame_01', { boy: 1.3, eksen: 'y' }), model('potted_plant_02', { boy: 1.4, eksen: 'y' })]);
    koltuk.position.set(-4.6, 0, -1.2); koltuk.rotation.y = 1.0; g.add(koltuk);
    kanepe.position.set(-5.6, 0, -3.4); kanepe.rotation.y = Math.PI / 2; g.add(kanepe);
    sehpa.position.set(-4.4, 0, -2.9); g.add(sehpa);
    const konsolM = await model('ClassicConsole_01', { boy: 1.6, eksen: 'x' }).catch(() => null);
    let konsolUst = 0.86;
    if (konsolM) { konsolM.rotation.y = -Math.PI / 2; konsolM.position.set(6.62, 0, -1.6); g.add(konsolM); konsolUst = new THREE.Box3().setFromObject(konsolM).max.y; }
    else kutu(g, 1.6, 0.85, 0.45, ahsap, 6.6, 0.43, -1.6, -Math.PI / 2);
    saat.position.set(6.6, konsolUst, -1.6); saat.rotation.y = -Math.PI / 2; g.add(saat);
    cerceve.position.set(-6.82, 2.2, -1.8); cerceve.rotation.y = Math.PI / 2; g.add(cerceve);     // dedenin portresi
    bitki.position.set(-6.2, 0, -4.4); g.add(bitki); const b2 = bitki.clone(); b2.position.set(6.2, 0, -4.4); g.add(b2);
    // duvar apliği ışığı
    for (const s of [-1, 1]) { kutu(g, 0.1, 0.25, 0.1, mat(0xc9a24a, 0.3, 1), s * 6.8, 2.6, 0.4); const l = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8), isikli(0xffcc88, 3)); l.position.set(s * 6.68, 2.8, 0.4); l.userData.golgesiz = true; g.add(l); mumIsik.push(isik(g, 0xffc080, 1.6, s * 6.4, 2.8, 0.4, 7)); }
    // ay ışığı hüzmeleri (pencerelerden içeri, aşağı doğru), toz, ayna ve duvar saati, eski evin yaşanmışlığı
    const ayYon = new THREE.Vector3(0.35, -0.55, 1).normalize();
    for (const x of pencereler) pencereHuzmesi(g, [x, 2.2, arka + 0.05], 2.0, 2.7, ayYon.toArray(), { uzunluk: 6, renk: 0x9ab4ff, guc: 0.1 });
    const tozAnim = toz(g, [0, 1.6, -2.6], [10, 2.6, 4], { sayi: 200, renk: 0xc8d8ff, boy: 0.012, guc: 0.6, tohum: 23 });
    const [ayna, buyukSaat] = await Promise.all([model('ornate_mirror_01', { boy: 1.3, eksen: 'y' }).catch(() => null), model('vintage_grandfather_clock_01', { boy: 2.1, eksen: 'y' }).catch(() => null)]);
    if (ayna) { ayna.position.set(6.84, 1.55, -3.2); ayna.rotation.y = -Math.PI / 2; g.add(ayna); }
    if (buyukSaat) { buyukSaat.position.set(-6.45, 0, 0.9); buyukSaat.rotation.y = Math.PI / 2; g.add(buyukSaat); }
    for (const s of [-1, 1]) { kir(g, 'dip', D + 4, 0.7, s * (W / 2 - 0.16), 0.35, -1, { ry: -s * Math.PI / 2, renk: 0x3a2e20, guc: 0.35, tohum: 30 + s }); kir(g, 'is', D + 4, 1.4, s * (W / 2 - 0.16), H - 0.8, -1, { ry: -s * Math.PI / 2, renk: 0x2a2018, guc: 0.3, tohum: 32 + s }); }
    const taban = mumIsik.map(l => l.intensity);
    return (t, m, dt) => { suAnim(t); kiyi(t); titret(alevler, mumIsik, t, taban); avizeIsik.intensity = 14 * (0.97 + 0.03 * Math.sin(t * 3)); tozAnim(t); huzmeAnim(t); void dt; };
  }
};
