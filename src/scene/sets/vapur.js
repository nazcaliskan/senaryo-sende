import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { sehir, kagitlar, bardak } from './_prosedur.js';
import { tabela, hale, isikHavuzu } from './_gece.js';
import { rnd } from '../prims.js';

// Vapur salonu (gece, fırtına): eski bir şehir hattı vapurunun kapalı salonu. Hafif kemerli tavan ve kirişler,
// iki sıra opal glob lamba, ortada koridor, iki yanda çıtalı ahşap sıralar (döküm ayaklar), pencere altı lambri,
// üstte pirinç bagaj rafları, yuvarlak köşeli büyük camlar ve dışarıda yağmurun ardından kayıp giden şehir ışıkları,
// önde çay ocağı (semaver, ince belli bardaklar, simit camekânı), saat, can yeleği dolapları, can simidi,
// sıralarda unutulmuş gazete ve çanta, kapı önünde ıslak zemin. Salon fırtınada hafifçe yalpalar; ara sıra şimşek.
function yagmurDoku() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const k = c.getContext('2d'), r = rnd(5);
  k.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) { const x = r() * 256, y = r() * 256, l = 10 + r() * 30; k.strokeStyle = `rgba(200,215,235,${0.15 + r() * 0.3})`; k.lineWidth = 1 + r(); k.beginPath(); k.moveTo(x, y); k.lineTo(x + 2, y + l); k.stroke(); }
  for (let i = 0; i < 90; i++) { k.fillStyle = `rgba(220,230,245,${0.2 + r() * 0.4})`; k.beginPath(); k.arc(r() * 256, r() * 256, 1 + r() * 2.2, 0, 7); k.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export default {
  hdri: 'billiard_hall',
  bilgi: { sis: [12, 40] },
  async kur(g, { doku, model }) {
    const [zemin, ahsap, duvar] = await Promise.all([doku('wood_floor_worn', 0.5, 0.5, { color: 0x8a6a4a }), doku('dark_wooden_planks', 0.8, 0.8, { color: 0xb08050 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xeae2cc })]);
    const r = rnd(61), golgesiz = m => { m.userData.golgesiz = true; return m; };
    const kabuk = new THREE.Group(); g.add(kabuk);              // yalpalayan salon
    const W = 4.3, H = 2.55, Z0 = 6, Z1 = -11.5, L = Z0 - Z1, ZM = (Z0 + Z1) / 2;
    const pirinc = mat(0xc9a24a, 0.3, 1), dokum = mat(0x1e1e20, 0.5, 0.6), krem = mat(0xf2ead6, 0.6);
    kutu(kabuk, 2 * W, 0.1, L, zemin, 0, -0.05, ZM);
    golgesiz(kutu(kabuk, 1.4, 0.006, L, mat(0x6a2a20, 0.9), 0, 0.003, ZM));                 // koridor yolluğu
    // yan duvarlar: lambri (alt), pencere bandı, üst
    for (const s of [-1, 1]) {
      kutu(kabuk, 0.1, 0.95, L, ahsap, s * W, 0.475, ZM);
      kutu(kabuk, 0.14, 0.06, L, pirinc, s * (W - 0.03), 0.97, ZM);
      kutu(kabuk, 0.1, H - 2.05, L, duvar, s * W, (H + 2.05) / 2, ZM);
    }
    // kemerli tavan: yay kesitli yüzey ve kirişler
    const R = 24, TA = Math.asin(W / R), TEPE = H + 0.35, tavanY = x => TEPE - R + Math.sqrt(R * R - x * x);
    const tavan = golgesiz(new THREE.Mesh(new THREE.CylinderGeometry(R, R, L, 40, 1, true, -TA, 2 * TA), mat(0xf2ead6, 0.6, 0, { side: THREE.DoubleSide })));
    tavan.rotation.x = -Math.PI / 2; tavan.position.set(0, TEPE - R, ZM); kabuk.add(tavan);
    for (let z = Z0 - 0.6; z > Z1; z -= 1.3) {
      const egri = golgesiz(new THREE.Mesh(new THREE.TorusGeometry(R - 0.04, 0.05, 6, 40, 2 * TA), mat(0xd8ccb0, 0.6))); egri.rotation.z = Math.PI / 2 - TA; egri.position.set(0, TEPE - R, z); kabuk.add(egri);
    }
    for (const s of [-1, 1]) kutu(kabuk, 0.1, 0.12, L, mat(0xd8ccb0, 0.6), s * (W - 0.05), H - 0.04, ZM);
    // pencereler: yuvarlak köşeli kasa, buğulu cam ve yağmur, dışarıda kayan şehir
    const disM = new THREE.MeshBasicMaterial({ map: sehir({ gece: true, tohum: 51 }).clone(), color: 0xa8b4d0, fog: false }); disM.map.wrapS = THREE.RepeatWrapping; disM.map.repeat.set(1.2, 1); disM.map.needsUpdate = true;
    const yag = yagmurDoku(), yagM = new THREE.MeshBasicMaterial({ map: yag, transparent: true, depthWrite: false, opacity: 0.8 }); yag.repeat.set(1, 1);
    for (const s of [-1, 1]) {
      const d = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(L + 30, 9), disM)); d.position.set(s * (W + 6), 2.2, ZM); d.rotation.y = -s * Math.PI / 2; kabuk.add(d);
    }
    const camlar = [], camM = new THREE.MeshPhysicalMaterial({ color: 0x1a2a3a, roughness: 0.25, transparent: true, opacity: 0.35, depthWrite: false, emissive: 0x05080c });
    const cerceveSekil = (w, h, rr) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + rr, -h / 2); s.lineTo(w / 2 - rr, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + rr); s.lineTo(w / 2, h / 2 - rr); s.quadraticCurveTo(w / 2, h / 2, w / 2 - rr, h / 2); s.lineTo(-w / 2 + rr, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - rr); s.lineTo(-w / 2, -h / 2 + rr); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + rr, -h / 2); return s; };
    const PW = 1.05, PH = 1.0, dis = cerceveSekil(PW + 0.16, PH + 0.16, 0.2), ic = cerceveSekil(PW, PH, 0.14); dis.holes.push(ic);
    const cerGeo = new THREE.ExtrudeGeometry(dis, { depth: 0.05, bevelEnabled: false }), camGeo = new THREE.ShapeGeometry(cerceveSekil(PW, PH, 0.14));
    const cerM = mat(0xe8e2d0, 0.4, 0.2);
    for (const s of [-1, 1]) for (let z = Z0 - 1.2; z > Z1 + 1.5; z -= 1.3) {
      const c = new THREE.Mesh(cerGeo, cerM); c.position.set(s * (W - 0.06), 1.52, z); c.rotation.y = -s * Math.PI / 2; kabuk.add(c);
      for (const m of [camM, yagM]) { const p = golgesiz(new THREE.Mesh(camGeo, m)); p.position.set(s * (W - 0.03 - (m === yagM ? 0.01 : 0)), 1.52, z); p.rotation.y = -s * Math.PI / 2; kabuk.add(p); }
      camlar.push(z);
      // pencere duvar dilimleri (pencereler arası)
      kutu(kabuk, 0.08, 1.1, 0.13, duvar, s * (W - 0.02), 1.52, z - 0.65);
    }
    for (const s of [-1, 1]) { kutu(kabuk, 0.08, 0.1, L, duvar, s * (W - 0.02), 0.99 + 0.03, ZM); kutu(kabuk, 0.08, 0.06, L, duvar, s * (W - 0.02), 2.07, ZM); }
    // bagaj rafları (pirinç borular) pencerelerin üstünde
    for (const s of [-1, 1]) { for (const dx of [0.15, 0.4]) { const b = silindir(kabuk, 0.015, 0.015, L - 1, pirinc, s * (W - dx), 2.25, ZM, 8); b.rotation.x = Math.PI / 2; } for (let z = Z0 - 1; z > Z1 + 1; z -= 2.6) kutu(kabuk, 0.4, 0.02, 0.02, pirinc, s * (W - 0.25), 2.24, z); }
    kutu(kabuk, 0.3, 0.18, 0.7, mat(0x3a2a1a, 0.7), -(W - 0.25), 2.36, -4.0); kutu(kabuk, 0.36, 0.22, 0.5, mat(0x5a3a2a, 0.7), W - 0.27, 2.37, -1.4);   // rafta çantalar

    // ---- sıralar: çıtalı oturak ve sırt, döküm yanlar
    const cita = new THREE.BoxGeometry(1, 1, 1), sayi = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const sira = [];
    for (const s of [-1, 1]) for (let z = 2.2; z > Z1 + 2.6; z -= 1.3) sira.push([s, z]);
    const citaIM = new THREE.InstancedMesh(cita, ahsap, sira.length * 9); let n = 0;
    const SW = 2.25;
    for (const [s, z] of sira) {
      const cx = s * (0.75 + SW / 2 + 0.05);
      for (let i = 0; i < 5; i++) { m4.compose(new THREE.Vector3(cx, 0.46, z + 0.2 - i * 0.1), q.identity(), new THREE.Vector3(SW, 0.03, 0.075)); citaIM.setMatrixAt(n++, m4); }
      e.set(-0.18, 0, 0); q.setFromEuler(e);
      for (let i = 0; i < 4; i++) { m4.compose(new THREE.Vector3(cx, 0.62 + i * 0.12, z - 0.24 - i * 0.022), q, new THREE.Vector3(SW, 0.085, 0.03)); citaIM.setMatrixAt(n++, m4); }
      for (const dx of [-SW / 2 + 0.05, SW / 2 - 0.05]) { kutu(kabuk, 0.05, 0.44, 0.5, dokum, cx + dx, 0.22, z); const k = kutu(kabuk, 0.05, 0.6, 0.05, dokum, cx + dx, 0.72, z - 0.28); k.rotation.x = -0.18; kutu(kabuk, 0.06, 0.04, 0.42, dokum, cx + dx, 0.66, z - 0.02); }
    }
    citaIM.count = n; citaIM.castShadow = true; citaIM.receiveShadow = true; kabuk.add(citaIM); void sayi;
    // sıralarda unutulmuş eşyalar
    kagitlar(kabuk, -1.6, 0.48, -0.2, 3, 4); kagitlar(kabuk, 2.4, 0.48, -4.1, 2, 8);
    const canta = await model('vintage_suitcase').catch(() => null);
    if (canta) { canta.position.set(2.0, 0.0, 0.75); canta.rotation.y = 0.3; canta.scale.setScalar(0.8); kabuk.add(canta); }
    silindir(kabuk, 0.02, 0.02, 0.85, mat(0x1a1a2a, 0.6), -0.9, 0.42, 1.3, 8).rotation.z = 0.35;    // sıraya dayanmış şemsiye
    const su = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), mat(0x1a1410, 0.03, 0, { transparent: true, opacity: 0.5, depthWrite: false }))); su.rotation.x = -Math.PI / 2; su.scale.set(1.3, 0.8, 1); su.position.set(-0.6, 0.006, 1.6); kabuk.add(su);

    // ---- ön perde: çay ocağı ve kapılar
    const PZ = Z1;
    kutu(kabuk, 2 * W, H, 0.12, ahsap, 0, H / 2, PZ);
    for (const x of [-2.9, 2.9]) { kutu(kabuk, 1.0, 2.05, 0.06, mat(0x6a4a2c, 0.5), x, 1.03, PZ + 0.08); const p = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), new THREE.MeshBasicMaterial({ color: 0x1a2436 }))); p.position.set(x, 1.5, PZ + 0.12); kabuk.add(p); const h = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.025, 6, 20), pirinc); h.position.set(x, 1.5, PZ + 0.12); kabuk.add(h); kutu(kabuk, 0.04, 0.2, 0.04, pirinc, x + 0.35, 1.0, PZ + 0.14); }
    // çay ocağı tezgâhı
    const oc = new THREE.Group(); oc.position.set(0, 0, PZ + 0.5); kabuk.add(oc);
    kutu(oc, 3.0, 1.0, 0.65, ahsap, 0, 0.5, 0); kutu(oc, 3.1, 0.05, 0.75, mat(0xd8d4cc, 0.25, 0.4), 0, 1.02, 0); kutu(oc, 3.0, 0.04, 0.02, pirinc, 0, 0.9, 0.33);
    const semaver = new THREE.Group(); semaver.position.set(-0.9, 1.045, -0.05); oc.add(semaver);
    silindir(semaver, 0.18, 0.22, 0.5, mat(0xc0c4c8, 0.2, 1), 0, 0.3, 0, 24); silindir(semaver, 0.1, 0.16, 0.1, mat(0xc0c4c8, 0.2, 1), 0, 0.6, 0, 20); silindir(semaver, 0.09, 0.07, 0.12, mat(0x8a2a1a, 0.3, 0.2), 0, 0.71, 0, 16);
    silindir(semaver, 0.15, 0.17, 0.06, mat(0xc0c4c8, 0.2, 1), 0, 0.03, 0, 20); kutu(semaver, 0.04, 0.03, 0.12, pirinc, 0, 0.2, 0.22);
    const takim = await model('tea_set_01').catch(() => null);
    if (takim) { takim.position.set(0.4, 1.045, -0.05); oc.add(takim); }
    for (let i = 0; i < 8; i++) { const x = -0.4 + (i % 4) * 0.1, z = 0.15 + Math.floor(i / 4) * 0.1; silindir(oc, 0.026, 0.02, 0.075, mat(0xb83a14, 0.1, 0, { transparent: true, opacity: 0.85 }), x, 1.085, z, 12); silindir(oc, 0.04, 0.035, 0.008, mat(0xe8e8e8, 0.3), x, 1.05, z, 12); }
    // simit camekânı
    kutu(oc, 0.7, 0.4, 0.45, mat(0xd8e8ec, 0.05, 0, { transparent: true, opacity: 0.25, depthWrite: false }), 1.05, 1.25, 0);
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.03, 8, 16), mat(0xb8743a, 0.7)); s.rotation.x = Math.PI / 2 - 0.2; s.position.set(0.85 + (i % 3) * 0.2, 1.1 + Math.floor(i / 3) * 0.07, -0.05 + (i % 2) * 0.08); oc.add(s); }
    // raflar ve bardaklar, fiyat tahtası, saat
    for (const y of [1.55, 1.9]) { kutu(kabuk, 2.4, 0.03, 0.22, ahsap, 0, y, PZ + 0.18); for (let i = 0; i < 12; i++) silindir(kabuk, 0.025, 0.02, 0.075, mat(0xe8f0f4, 0.05, 0, { transparent: true, opacity: 0.5 }), -1.05 + i * 0.19, y + 0.05, PZ + 0.18, 10); }
    tabela(kabuk, 'ÇAY · SİMİT · TOST · SAHLEP', 2.4, 0.26, 0, 2.25, PZ + 0.07, { zemin: '#1e2a24', yazi: '#f2ead0', isik: 0.6, aile: 'Georgia, serif' });
    const saat = new THREE.Group(); saat.position.set(-1.9, 2.15, PZ + 0.08); kabuk.add(saat);
    silindir(saat, 0.18, 0.18, 0.05, pirinc, 0, 0, 0.02, 24).rotation.x = Math.PI / 2; const kad = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.155, 24), mat(0xf4efe0, 0.6))); kad.position.z = 0.05; saat.add(kad);
    const akrep = kutu(saat, 0.012, 0.09, 0.005, dokum, 0, 0.04, 0.055); akrep.rotation.z = -2.1; const yelkovan = kutu(saat, 0.008, 0.13, 0.005, dokum, 0, 0.06, 0.058); yelkovan.rotation.z = 0.6;
    const ocakIsik = isik(kabuk, 0xffc880, 5, 0, 1.9, PZ + 1.2, 6); hale(kabuk, 0, 1.6, PZ + 0.6, 2.2, 0xffb060, 0.15);
    // can yeleği dolabı, can simidi, yangın tüpü, uyarı levhası
    tabela(kabuk, 'CAN YELEKLERİ\nOTURAKLARIN ALTINDADIR', 0.9, 0.36, -(W - 0.06), 2.0, 1.6, { ry: Math.PI / 2, zemin: '#f2c41a', yazi: '#111', isik: 0.3 });
    tabela(kabuk, 'SİGARA İÇMEK YASAKTIR', 0.8, 0.18, W - 0.06, 2.1, -6.2, { ry: -Math.PI / 2, zemin: '#f4f0e6', yazi: '#b02020', isik: 0.3 });
    const simit = await model('lifebuoy').catch(() => null);
    if (simit) { simit.position.set(2.0, 1.45, PZ + 0.1); simit.scale.setScalar(0.85); kabuk.add(simit); }
    const tup = await model('korean_fire_extinguisher_01').catch(() => null);
    if (tup) { tup.position.set(W - 0.2, 0.02, PZ + 0.6); tup.rotation.y = -Math.PI / 2; kabuk.add(tup); }
    const kapIsik = golgesiz(kutu(kabuk, 0.42, 0.14, 0.03, isikli(0x30d060, 1.6), 2.9, 2.2, PZ + 0.09)); void kapIsik;
    tabela(kabuk, 'ÇIKIŞ', 0.4, 0.13, 2.9, 2.2, PZ + 0.1, { zemin: '#1f8a4a', yazi: '#fff', isik: 1.2 });

    // ---- tavan lambaları: opal globlar (iki sıra)
    const lambalar = [], globM = new THREE.MeshStandardMaterial({ color: 0xfff4e0, emissive: 0xffd8a0, emissiveIntensity: 2.2, roughness: 0.4 });
    for (const x of [-1.9, 1.9]) for (let z = Z0 - 1; z > Z1 + 1; z -= 2.6) {
      const y = tavanY(x) - 0.03;
      silindir(kabuk, 0.07, 0.07, 0.03, pirinc, x, y + 0.03, z, 12);
      const k = golgesiz(kure(kabuk, 0.11, globM, x, y - 0.1, z)); k.scale.y = 0.85; lambalar.push(k);
    }
    const isiklar = [];
    for (const x of [-1.9, 1.9]) for (const z of [3.2, -1.9, -7.1]) isiklar.push(isik(kabuk, 0xffd0a0, 3.2, x, 2.4, z, 7));
    isikHavuzu(kabuk, 0, 0, 2.4, 0xffc080, 0.08);
    // şimşek ışığı (dışarıdan)
    const simsek = new THREE.PointLight(0xc8d8ff, 0, 0, 2); simsek.position.set(-7, 3, -3); g.add(simsek);
    let sonraki = 4, c = 0;
    return (t, m, dt) => {
      dt = dt || 0.016;
      kabuk.rotation.z = Math.sin(t * 0.55) * 0.012; kabuk.rotation.x = Math.sin(t * 0.37 + 1) * 0.004; kabuk.position.y = Math.sin(t * 0.7) * 0.015;
      disM.map.offset.x = (t * 0.008) % 1; yag.offset.y = (t * 0.25) % 1; yag.offset.x = Math.sin(t * 0.3) * 0.02;
      isiklar.forEach((l, i) => { l.intensity = 3.2 * (0.94 + 0.06 * Math.sin(t * 7 + i)); });
      ocakIsik.intensity = 5 * (0.97 + 0.03 * Math.sin(t * 5));
      sonraki -= dt; if (sonraki < 0) { sonraki = 5 + Math.random() * 8; c = 0.35; }
      simsek.intensity = c > 0 ? 400 * (Math.sin(c * 60) > 0 ? 1 : 0.3) : 0; c = Math.max(0, c - dt);
      camM.emissive.setScalar(c > 0 ? 0.5 : 0.02); disM.color.setHex(c > 0 ? 0xe0e8ff : 0xa8b4d0);
    };
  }
};
