import * as THREE from 'three';
import { mat, kutu, silindir, isik, isikli } from './_ortak.js';
import { pencereMat, kablo, levha } from './_prosedur.js';
import { gokKubbe, isikHavuzu, hale } from './_gece.js';
import { huzme, huzmeAnim, islakZemin, neon, kir, vitrinDoku } from './_sinema.js';
import { rnd } from '../prims.js';

// Gece sokağı (yağmur yeni dinmiş): ıslak asfalt (yüksek kalitede gerçek yansıma, neon ve lamba izleri), su birikintili
// kaldırımlar, yıpranmış sıva ve tuğla cepheler, cumbalar, kepenkli ve ışıklı dükkânlar, neon tabelalar, duvar fenerleri
// (havadaki ışık konileriyle), klima dış üniteleri, üstten geçen kablolar ve çamaşır ipi, ekip minibüsü (dönen tepe
// lambaları), örtülü park etmiş araba, çöp kovaları, rögar kapağı, elektrik dağıtım kutusu, kir ve yağmur akıntıları.
export default {
  hdri: 'cobblestone_street_night',
  bilgi: { sis: [14, 55], gok: true, prob: [0, 1.2, -6] },
  async kur(g, { doku, model, kalite }) {
    const dusuk = kalite === 'dusuk';
    const [asfalt, kaldirim, tugla, siva, eskiTugla, kepenkD, tas] = await Promise.all([
      doku('asphalt_02', 0.35, 0.35, { color: 0x8a8a8c, roughness: 0.62, normalGuc: 0.8 }), doku('pavement_02', 0.6, 0.6, { roughness: 0.85 }),
      doku('red_brick', 0.5, 0.5, { color: 0xb8a8a0 }), doku('worn_plaster_wall', 0.35, 0.35), doku('painted_worn_brick', 0.4, 0.4, { color: 0xd8d0c4 }),
      doku('painted_metal_shutter', 0.6, 0.6, { color: 0xb8bcc0, metalness: 0.4, roughness: 0.8 }), doku('concrete_wall_004', 0.6, 0.6, { color: 0x9a968e })]);
    const R = rnd(11);
    gokKubbe(g, { ust: '#020308', orta: '#0a1226', ufuk: '#3a2a30', bulut: 0.8, tohum: 8 });

    // yol, kaldırımlar, bordür taşları
    kutu(g, 5.6, 0.1, 44, asfalt, 0, -0.05, -10);
    for (const s of [-1, 1]) {
      kutu(g, 1.6, 0.16, 44, kaldirim, s * 3.6, 0.08, -10);
      kutu(g, 0.16, 0.17, 44, tas, s * 2.86, 0.085, -10);
    }
    islakZemin(g, 5.56, 40, 0, 0.004, -9, { kalite, oran: 0.55, islaklik: 0.45, guc: 1.1, tohum: 4 });
    for (const s of [-1, 1]) islakZemin(g, 1.5, 40, s * 3.6, 0.165, -9, { kalite: 'dusuk', oran: 0.35, islaklik: 0.2, koyu: 0.35, tohum: 6 + s });
    // asfalt yamaları ve kenarda biriken kir
    for (let i = 0; i < 6; i++) kir(g, 'leke', 1.2 + R() * 1.6, 1 + R() * 2, (R() - 0.5) * 4, 0.003, -2 - i * 5, { rx: -Math.PI / 2, renk: 0x0e0e10, guc: 0.5, tohum: i + 3 });
    for (const s of [-1, 1]) kir(g, 'dip', 40, 0.5, s * 2.76, 0.0035, -9, { rx: -Math.PI / 2, ry: 0, renk: 0x15120e, guc: 0.55, tohum: 9 }).rotation.set(-Math.PI / 2, 0, s > 0 ? Math.PI / 2 : -Math.PI / 2);

    // cepheler
    const yanik = [1, 2, 3, 4].map(i => pencereMat(true, i)), koyu = [1, 2].map(i => pencereMat(false, i)), cerceveM = mat(0xd8d0c0, 0.6), kornis = mat(0x8a8274, 0.8);
    const sivaRenk = [0xd8c8a8, 0xc8b8a8, 0xb8c0b8, 0xd8b8a0, 0xe0d8c8];
    const cepheMat = i => { const k = i % 4; if (k === 0) return tugla; if (k === 2) return eskiTugla; const m = siva.clone(); m.color = new THREE.Color(sivaRenk[i % 5]); return m; };
    const [kepenk, klima, sokakFeneri] = await Promise.all([model('rollershutter_door', { sec: /graffiti/, boy: 2.6, eksen: 'y' }), model('exterior_aircon_unit', { sec: /rusted/, boy: 0.8, eksen: 'x' }), model('street_lamp_02', { boy: 1.3, eksen: 'y' })]);
    const kepenkTemiz = await model('rollershutter_door', { sec: /^rollershutter_door$/, boy: 2.6, eksen: 'y' });
    const dukkanlar = [
      { side: 1, i: 0, tur: 'bufe', neon: ['BÜFE', 0xff2a5a, true] }, { side: -1, i: 1, tur: 'kuyumcu', tabela: 'KUYUMCU' }, { side: 1, i: 2, tur: 'eczane', neon: ['ECZANE', 0x20ff8a, false] },
      { side: -1, i: 3, tur: 'lokanta', neon: ['Lokanta', 0x3aa8ff, false] }, { side: 1, i: 4, tur: 'manav' }];
    const isiklar = [], neonlar = [];
    for (const side of [-1, 1]) for (let i = 0; i < 8; i++) {
      const h = 8 + R() * 5, z = 1.2 - i * 3.3, m = cepheMat(i * 2 + (side > 0 ? 1 : 0)), fx = side * 4.4;
      kutu(g, 3, h, 3.25, m, side * 5.9, h / 2, z);
      kutu(g, 3.2, 0.3, 3.4, kornis, side * 5.9, h + 0.15, z);
      for (const y of [3.1, 3.1 + 2.9]) if (y < h - 1) kutu(g, 0.12, 0.14, 3.25, kornis, fx - side * 0.05, y, z);            // kat silmeleri
      kir(g, 'dip', 3.25, 1.4, fx - side * 0.012, 0.85, z, { ry: -side * Math.PI / 2, guc: 0.7, tohum: i + (side > 0 ? 20 : 0) });
      kir(g, 'akinti', 3.25, 2.4, fx - side * 0.012, h - 1.2, z, { ry: -side * Math.PI / 2, guc: 0.55, tohum: i + 40 });
      // zemin kat: dükkân
      const d = dukkanlar.find(o => o.side === side && o.i === i);
      if (d) {
        const vm = new THREE.MeshStandardMaterial({ color: 0x050505, emissive: 0xffffff, emissiveMap: vitrinDoku(d.tur, i + 1), emissiveIntensity: 1.6, roughness: 0.1 });
        levha(g, 2.4, 1.9, vm, fx - side * 0.03, 1.35, z, 0, -side * Math.PI / 2).userData.golgesiz = true;
        const camM = new THREE.MeshPhysicalMaterial({ color: 0x8a9aa8, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.22, depthWrite: false }); camM.userData.prob = true;
        levha(g, 2.4, 1.9, camM, fx - side * 0.1, 1.35, z, 0, -side * Math.PI / 2).userData.golgesiz = true;
        for (const dz of [-1.22, 0, 1.22]) kutu(g, 0.08, 1.95, 0.06, mat(0x1a1a1c, 0.4, 0.6), fx - side * 0.1, 1.35, z + dz);
        kutu(g, 0.1, 0.08, 2.5, mat(0x1a1a1c, 0.4, 0.6), fx - side * 0.1, 2.33, z);
        if (!dusuk) isiklar.push(isik(g, d.tur === 'eczane' ? 0xe8f4ff : 0xffd8a0, 3.2, fx - side * 0.9, 1.6, z, 5.5));
        isikHavuzu(g, fx - side * 1.0, z, 1.4, d.tur === 'eczane' ? 0xd8f0ff : 0xffd090, 0.22, 0.17);
        if (d.neon) { const n = neon(g, d.neon[0], fx - side * 0.06, 2.75, z, { ry: -side * Math.PI / 2, en: 1.9, boy: 0.55, renk: d.neon[1], titreme: d.neon[2], isik: dusuk ? 0 : 2.2, font: d.neon[0] === 'Lokanta' ? undefined : '800 86px system-ui, "Segoe UI", sans-serif' }); neonlar.push(n); }
        else if (d.tabela) { const t = neon(g, d.tabela, fx - side * 0.06, 2.75, z, { ry: -side * Math.PI / 2, en: 1.9, boy: 0.45, renk: 0xffc040, guc: 2.2, isik: dusuk ? 0 : 1.6, font: '600 76px Georgia, serif', cerceve: false }); neonlar.push(t); }
      } else {
        const k = (i + (side > 0 ? 1 : 0)) % 3 === 0 ? kepenk.clone() : kepenkTemiz.clone();
        k.position.set(fx - side * 0.12, 0.16, z); k.rotation.y = -side * Math.PI / 2; g.add(k);
        kutu(g, 0.06, 0.8, 3.2, kepenkD, fx - side * 0.03, 2.95, z);
      }
      // üst katlar: pencereler, cumba, klimalar
      const cumba = (i + side) % 3 === 0 && h > 9;
      for (let k = 0; k < 6; k++) {
        const y = 4.3 + ((k / 2) | 0) * 2.9; if (y > h - 1) continue;
        const pz = z - 0.8 + (k % 2) * 1.6, pm = R() < 0.45 ? yanik[(R() * 4) | 0] : koyu[(R() * 2) | 0];
        if (cumba && y < 8) continue;
        levha(g, 0.75, 1.35, pm, fx - side * 0.01, y, pz, 0, -side * Math.PI / 2).userData.golgesiz = true;
        kutu(g, 0.14, 0.07, 0.95, cerceveM, fx - side * 0.06, y - 0.72, pz); kutu(g, 0.06, 0.12, 0.88, cerceveM, fx - side * 0.03, y + 0.72, pz);
        kir(g, 'akinti', 0.9, 1.1, fx - side * 0.015, y - 1.25, pz, { ry: -side * Math.PI / 2, guc: 0.6, tohum: k + i * 6 });
        if (R() < 0.22 && y < 9) { const c = klima.clone(); c.position.set(fx - side * 0.25, y - 1.0, pz + 0.55); c.rotation.y = -side * Math.PI / 2; g.add(c); }
        else if (R() < 0.25) for (let c = 0; c < 3; c++) silindir(g, 0.06, 0.045, 0.12, mat(0xb8603a, 0.85), fx - side * 0.16, y - 0.62, pz - 0.25 + c * 0.25, 10);
      }
      if (cumba) {                                     // ahşap cumba (İstanbul evleri)
        const cm = mat(0x7a5a3e, 0.7), cx = fx - side * 0.45;
        kutu(g, 0.9, 4.6, 2.6, cm, cx, 6.2, z);
        for (const y of [5.2, 7.4]) for (const dz of [-0.7, 0.7]) levha(g, 0.7, 1.2, yanik[(i + dz > 0 ? 1 : 2) % 4], cx - side * 0.451, y, z + dz, 0, -side * Math.PI / 2).userData.golgesiz = true;
        kutu(g, 1.0, 0.12, 2.7, mat(0x5a3e2a, 0.7), cx, 3.88, z); kutu(g, 1.0, 0.14, 2.7, mat(0x5a3e2a, 0.7), cx, 8.55, z);
      }
    }
    // sokağın sonu: karşı yapı ve uzakta bir minare silueti
    kutu(g, 12, 11, 2, eskiTugla, 0, 5.5, -26);
    for (let i = 0; i < 12; i++) levha(g, 0.7, 1.2, i % 3 ? koyu[i % 2] : yanik[i % 4], -4.2 + (i % 4) * 2.8, 4 + Math.floor(i / 4) * 2.8, -24.99).userData.golgesiz = true;
    const minare = new THREE.Group(); minare.position.set(5.5, 0, -60); g.add(minare);
    const sm = mat(0x0c0f18, 1); silindir(minare, 0.9, 1.0, 26, sm, 0, 13, 0, 12); silindir(minare, 1.3, 1.3, 0.5, sm, 0, 20, 0, 12); const kulah = new THREE.Mesh(new THREE.ConeGeometry(0.95, 4, 12), sm); kulah.position.y = 28; minare.add(kulah);
    kutu(minare, 3, 0.05, 0.05, isikli(0xfff0c8, 2.5), 0, 20.3, 1.32).userData.golgesiz = true;

    // sokağın üstünden geçen elektrik kabloları ve çamaşır ipi
    for (const [z, y] of [[-3, 6.8], [-8.5, 6.2], [-14, 7.2], [-19, 6.5]]) kablo(g, [[-4.4, y, z], [0, y - 0.7, z + 0.3], [4.4, y + 0.2, z + 0.6]], 0x111111, 0.012);
    kablo(g, [[-4.4, 5.6, -11.4], [0, 5.0, -11.6], [4.4, 5.5, -11.8]], 0xd8d8d8, 0.006);
    for (let i = 0; i < 6; i++) kutu(g, 0.4, 0.5 + (i % 3) * 0.1, 0.01, mat([0xd84a4a, 0xe8e8e8, 0x4a7ad8, 0xe8c84a][i % 4], 0.9), -3 + i * 1.1, 4.9 - Math.abs(i - 2.5) * 0.08, -11.5 - i * 0.07).userData.golgesiz = true;

    // duvar fenerleri (cepheye monte), ışık konisi, hale ve zemindeki ışık havuzu
    for (const [side, z] of [[1, -4.0], [-1, -9.5], [1, -15.0], [-1, -20.5]]) {
      const l = sokakFeneri.clone(); l.rotation.y = -side * Math.PI / 2; l.position.set(0, 3.5, z); g.add(l);
      const b0 = new THREE.Box3().setFromObject(l); l.position.x += side * 4.4 - (side > 0 ? b0.max.x : b0.min.x);   // arka plakası duvara değsin
      const b = new THREE.Box3().setFromObject(l), lx = side > 0 ? b.min.x + 0.25 : b.max.x - 0.25, ly = b.max.y - 0.42;
      const a = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), isikli(0xffd090, 8)); a.position.set(lx, ly, z); a.userData.golgesiz = true; g.add(a);
      isiklar.push(isik(g, 0xffb868, 10, lx, ly - 0.15, z, 12));
      hale(g, lx, ly, z, 1.6, 0xffb060, 0.45);
      huzme(g, [lx, ly, z], [lx - side * 0.6, 0, z], { r0: 0.12, r1: 2.0, renk: 0xffc080, guc: dusuk ? 0.12 : 0.18 });
      isikHavuzu(g, lx - side * 0.6, z, 2.6, 0xffb060, 0.18, 0.006);
    }

    // ekip minibüsü: yuvarlatılmış gövde, camlar, şerit ve yazı, farlar, tepe lambaları
    const v = new THREE.Group(); v.name = 'ekip_minibusu'; g.add(v); v.position.set(-1.75, 0, -5.2); v.rotation.y = 0.12;
    const boya = new THREE.MeshPhysicalMaterial({ color: 0xf2f2ee, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 }); boya.userData.prob = true;
    const camK = new THREE.MeshPhysicalMaterial({ color: 0x0a0e14, roughness: 0.05, metalness: 0.2, clearcoat: 1 }); camK.userData.prob = true;
    // yan profil (z, y) yuvarlatılmış kenarlarla x boyunca uzatılır: eğik ön cam, kısa kaput
    const prof = new THREE.Shape([[-2.3, 0.32], [2.22, 0.32], [2.3, 0.62], [2.26, 0.98], [2.02, 1.12], [1.32, 2.0], [1.1, 2.12], [-2.3, 2.12]].map(([z, y]) => new THREE.Vector2(z, y)));
    const gg = new THREE.ExtrudeGeometry(prof, { depth: 1.84, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 4 });
    gg.rotateY(-Math.PI / 2); gg.translate(0.92, 0, 0); gg.computeVertexNormals();   // profil x -> dünya z (ön +z), uzatma -> genişlik (x)
    v.add(new THREE.Mesh(gg, boya));
    const on = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 1.12), camK); on.position.set(0, 1.56 + 0.06, 1.69 + 0.05); on.rotation.x = -Math.atan2(0.7, 0.88); v.add(on);
    for (const s of [-1, 1]) { const yan = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.55), camK); yan.position.set(s * 1.0, 1.66, -0.55); yan.rotation.y = s * Math.PI / 2; v.add(yan);
      const ay = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), camK); ay.position.set(s * 1.0, 1.62, 0.95); ay.rotation.y = s * Math.PI / 2; v.add(ay);
      kutu(v, 0.18, 0.14, 0.06, mat(0x111214, 0.4), s * 1.1, 1.55, 1.55); }                                     // yan aynalar
    kutu(v, 1.5, 0.3, 0.04, mat(0x15171a, 0.5, 0.3), 0, 0.8, 2.37);                                            // ızgara
    const serit = mat(0x1f4fa8, 0.35); serit.userData.prob = true;
    for (const s of [-1, 1]) { kutu(v, 0.02, 0.2, 4.4, serit, s * 1.0, 1.08, -0.05); }
    const yaziM = new THREE.MeshStandardMaterial({ map: polisDoku(), transparent: true, roughness: 0.4 });
    for (const s of [-1, 1]) { const p = levha(v, 1.6, 0.26, yaziM, s * 1.0, 0.66, -0.4, 0, s * Math.PI / 2); p.userData.golgesiz = true; }
    const lastik = mat(0x0c0c0c, 0.85), jant = mat(0x9a9ea4, 0.3, 1);
    for (const [x, z] of [[-0.9, 1.55], [0.9, 1.55], [-0.9, -1.55], [0.9, -1.55]]) { const w = silindir(v, 0.37, 0.37, 0.26, lastik, x, 0.37, z, 24); w.rotation.z = Math.PI / 2; const j = silindir(v, 0.22, 0.22, 0.27, jant, x, 0.37, z, 16); j.rotation.z = Math.PI / 2; }
    kutu(v, 2.0, 0.24, 0.14, mat(0x1a1a1c, 0.6, 0.2), 0, 0.42, 2.38); kutu(v, 1.96, 0.24, 0.12, mat(0x1a1a1c, 0.6, 0.2), 0, 0.42, -2.36);
    const far = isikli(0xfff4e0, 3.5), stop = isikli(0xff2010, 2.2);
    for (const s of [-1, 1]) { kutu(v, 0.3, 0.13, 0.05, far, s * 0.7, 0.86, 2.37).userData.golgesiz = true; kutu(v, 0.12, 0.3, 0.05, stop, s * 0.88, 1.0, -2.31).userData.golgesiz = true; }
    if (!dusuk) for (const s of [-1, 1]) { const sl = new THREE.SpotLight(0xfff0dc, 5, 14, 0.4, 0.7, 2); sl.position.set(s * 0.7, 0.86, 2.35); sl.target.position.set(s * 0.9, 0, 9); v.add(sl); v.add(sl.target); }
    huzme(v, [-0.7, 0.86, 2.35], [-0.9, 0.0, 8.5], { r0: 0.08, r1: 1.4, renk: 0xfff2e0, guc: 0.1 }); huzme(v, [0.7, 0.86, 2.35], [0.9, 0.0, 8.5], { r0: 0.08, r1: 1.4, renk: 0xfff2e0, guc: 0.1 });
    const kirmizi = new THREE.MeshStandardMaterial({ color: 0x200000, emissive: 0xff0000, emissiveIntensity: 3 }), mavi = new THREE.MeshStandardMaterial({ color: 0x000020, emissive: 0x0030ff, emissiveIntensity: 3 });
    kutu(v, 1.4, 0.08, 0.32, mat(0x1a1a1a, 0.4), 0, 2.2, 0.7);
    kutu(v, 0.6, 0.14, 0.28, kirmizi, -0.36, 2.3, 0.7).userData.golgesiz = true; kutu(v, 0.6, 0.14, 0.28, mavi, 0.36, 2.3, 0.7).userData.golgesiz = true;
    const ir = isik(g, 0xff2020, 0, -2.1, 2.7, -4.5, 9), ib = isik(g, 0x2040ff, 0, -1.4, 2.7, -4.5, 9);
    kir(g, 'leke', 2.4, 5, -1.75, 0.0045, -5.2, { rx: -Math.PI / 2, renk: 0x000000, guc: 0.55, tohum: 31 });      // aracın altı (temas gölgesi)

    // örtülü park etmiş araba, rögar kapağı, çöp kovaları, poşetler, dağıtım kutusu
    const [araba, rogar, kova, posetM, dagitim] = await Promise.all([model('covered_car', { boy: 4.3, eksen: 'z' }), model('water_manhole_cover', { boy: 0.7, eksen: 'x' }),
      model('metal_trash_can', { sec: /^metal_trash_can(_lid|_handle_left|_handle_right)?$/, boy: 0.75, eksen: 'y' }), model('trashbag', { boy: 0.6, eksen: 'y' }), model('utility_box_01', { boy: 1.2, eksen: 'y' })]);
    araba.position.set(1.95, 0, -12.5); araba.rotation.y = Math.PI + 0.03; g.add(araba);
    kir(g, 'leke', 2.2, 4.6, 1.95, 0.0045, -12.5, { rx: -Math.PI / 2, renk: 0x000000, guc: 0.5, tohum: 32 });
    rogar.position.set(0.6, 0.006, -2.4); g.add(rogar);
    for (const [x, z, r] of [[-3.95, -8.8, 0.3], [-3.95, -9.6, -0.5]]) { const k = kova.clone(); k.position.set(x, 0.16, z); k.rotation.y = r; g.add(k); }
    for (const [x, z, r] of [[-3.5, -10.3, 0.2], [-3.8, -10.7, 1.4], [-3.3, -10.9, 2.5]]) { const p = posetM.clone(); p.position.set(x, 0.16, z); p.rotation.y = r; g.add(p); }
    dagitim.position.set(4.05, 0.16, -7.0); dagitim.rotation.y = -Math.PI / 2; g.add(dagitim);
    for (const z of [-17.5, -18.8]) { kutu(g, 1.3, 1.1, 1.0, mat(0x2f5a3a, 0.55, 0.1), 3.6, 0.72, z); kutu(g, 1.35, 0.08, 1.05, mat(0x1f4a2a, 0.5), 3.6, 1.3, z); }

    return (t, m, dt) => {
      const on = Math.floor(t * 4) % 2, yan = Math.sin(t * 25) > 0 ? 1 : 0.3;
      kirmizi.emissiveIntensity = on ? 5 * yan : 0.2; mavi.emissiveIntensity = on ? 0.2 : 5 * yan; ir.intensity = on ? 7 : 0; ib.intensity = on ? 0 : 9;
      neonlar.forEach(n => n.anim(t)); huzmeAnim(t); void dt; void isiklar;
    };
  }
};

function polisDoku() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 84; const k = c.getContext('2d');
  k.clearRect(0, 0, 512, 84); k.fillStyle = '#1f4fa8'; k.font = '800 64px system-ui, "Segoe UI", sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('POLİS', 256, 46);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
