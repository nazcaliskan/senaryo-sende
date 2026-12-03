import * as THREE from 'three';
import { mat, kutu, silindir, kure, duzlem, isik, isikli } from './_ortak.js';
import { su, karsiKiyi, yildizlar, ay } from '../dis.js';
import { kablo } from './_prosedur.js';
import { gokKubbe, isikHavuzu, hale, siluet, tekne, tabela, agDoku } from './_gece.js';
import { rnd } from '../prims.js';
import { pencereHuzmesi, huzme, toz, huzmeAnim } from './_sinema.js';


// Sarıyer balıkçı barınağı (gece): beton rıhtım ve taş kenar, babalar, demir halkalar, rıhtıma kıçtan bağlı balıkçı
// tekneleri (biri Yaşar'ın "Ümit"i, kamarası yanık), rıhtımda ağ yığınları ve kurumaya asılmış ağ, istif balık kasaları,
// usturmaça lastikler, can simidi, balıkçı kulübesi (pencere ve kapı üstü ampul), projektör direği ve ışık havuzları,
// arkada mendirek ve yanıp sönen kırmızı liman feneri, tepelerde Sarıyer'in ışıkları, ay.
export default {
  hdri: 'moonlit_golf',
  bilgi: { sis: [26, 200] },
  async kur(g, { doku, model, kalite }) {
    const dusuk = kalite === 'dusuk';
    const [beton, tas, ahsap] = await Promise.all([doku('stone_tiles', 0.4, 0.4, { color: 0x8a8a84 }), doku('castle_brick_07', 0.6, 0.6, { color: 0x6a6660 }), doku('weathered_planks', 1, 1)]);
    const r = rnd(23), golgesiz = m => { m.userData.golgesiz = true; return m; };
    gokKubbe(g, { orta: '#0a1228', ufuk: '#2a2a3e', tohum: 8 }); yildizlar(g, 600); ay(g, 30, 24, -150, 2.8);
    const SU = -0.9;
    const suAnim = dusuk ? (() => { duzlem(g, 400, 400, mat(0x081a2a, 0.12, 0.3), 0, SU, -100, -Math.PI / 2); return () => {}; })()
      : su(g, { y: SU, z: -80, boyut: 280, renk: 0x081a2a, gunes: new THREE.Vector3(0.2, 0.15, -1), gunesRenk: 0x9a9890, bozulma: 3.2 });
    const kiyi = karsiKiyi(g, { z: -140, genislik: 300, sayi: 260 });
    siluet(g, { x: -40, z: -70, en: 130, ry: 0.35, tohum: 21, cami: true, y: SU + 0.3 });
    siluet(g, { x: 70, z: -60, en: 90, ry: -0.8, tohum: 4, cami: false, yogunluk: 0.7, y: SU + 0.3 });

    // ---- rıhtım: beton zemin, taş kenar şeridi, kenar boyunca su lekesi
    const KENAR = -3.2;
    kutu(g, 30, 1.2, 10, beton, 0, -0.6, KENAR + 5);
    kutu(g, 30, 0.3, 0.5, tas, 0, -0.1, KENAR + 0.25);
    golgesiz(kutu(g, 30, 0.012, 0.08, mat(0xd8c040, 0.7), 0, 0.006, KENAR + 0.7));     // sarı kenar çizgisi
    for (let i = 0; i < 18; i++) { const p = golgesiz(new THREE.Mesh(new THREE.CircleGeometry(0.4 + r() * 0.6, 18), mat(0x2a2a28, 0.15, 0, { transparent: true, opacity: 0.45, depthWrite: false }))); p.rotation.x = -Math.PI / 2; p.scale.set(1 + r(), 0.6, 1); p.position.set(-13 + r() * 26, 0.004, KENAR + 0.8 + r() * 4); g.add(p); }
    // rıhtım yüzü (suya bakan duvar) ve alttaki yosun
    kutu(g, 30, 1.0, 0.3, tas, 0, -0.75, KENAR - 0.05); golgesiz(kutu(g, 30, 0.2, 0.32, mat(0x1e2a1a, 1), 0, SU + 0.08, KENAR - 0.05));
    // babalar ve demir halkalar
    const demir = mat(0x2a2624, 0.6, 0.7);
    for (const x of [-6.5, -2.6, 2.6, 6.5]) { silindir(g, 0.15, 0.18, 0.45, demir, x, 0.22, KENAR + 0.35, 14); kure(g, 0.19, demir, x, 0.45, KENAR + 0.35); }
    for (const x of [-4.5, 0, 4.5]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.016, 8, 16), demir); h.position.set(x, 0.02, KENAR + 0.4); h.rotation.x = Math.PI / 2; g.add(h); }
    // usturmaça lastikler rıhtım yüzünde
    const lastik = await model('old_tyre').catch(() => null);
    if (lastik) for (const x of [-8, -4.4, 4.4, 8.4]) { const l = lastik.clone(); l.position.set(x, -0.55, KENAR - 0.25); g.add(l); kablo(g, [[x, 0.05, KENAR + 0.1], [x, -0.1, KENAR - 0.22], [x, -0.28, KENAR - 0.25]], 0x8a7a5a, 0.012); }

    // ---- tekneler: kıçtan rıhtıma bağlı, pruvaları açığa bakıyor
    const tekneler = [];
    const ekle = (x, ayar, ry = 0) => { const t = tekne(g, ayar); t.position.set(x, SU - 0.32, KENAR - ayar.L / 2 - 0.5); t.rotation.y = ry; tekneler.push(t); return t; };
    ekle(-6.2, { L: 7, W: 2.4, D: 1.1, govde: 0xeeeae0, serit: 0x2a5a9a, tohum: 2, ad: 'Ümit', isikli: true }, 0.05);
    ekle(-2.7, { L: 6, W: 2.1, D: 1.0, govde: 0x2a5a8a, serit: 0xf0ece4, karina: 0x5a2a1e, tohum: 5, ad: 'Yıldız' }, -0.06);
    ekle(3.0, { L: 6.5, W: 2.2, D: 1.0, govde: 0xe8e0d0, serit: 0xc83a2a, tohum: 9, ad: 'Kaptan Hasan' }, 0.04);
    ekle(6.6, { L: 7.5, W: 2.5, D: 1.15, govde: 0xd8e2e8, serit: 0x2a8a6a, tohum: 11, isikli: false }, -0.03);
    for (const t of tekneler) { const x = t.position.x; for (const s of [-1, 1]) kablo(g, [[x + s * 0.7, SU - 0.32 + 1.1, KENAR - 0.55], [x + s * 1.3, -0.25, KENAR - 0.2], [x + s * 1.6 + (s > 0 ? 0.3 : -0.3), 0.42, KENAR + 0.35]], 0xb8a27a, 0.014); }
    // açıkta demirli tekne ve sandal
    const uzak = tekne(g, { L: 9, W: 3, D: 1.3, tohum: 17, isikli: true }); uzak.position.set(-1, SU - 0.4, -26); uzak.rotation.y = 1.3; tekneler.push(uzak);

    // ---- arkada mendirek (taş dalgakıran) ve kırmızı liman feneri
    kutu(g, 60, 1.6, 3, tas, 18, SU + 0.4, -40); kutu(g, 3, 1.6, 30, tas, -12, SU + 0.4, -50);
    const fen = new THREE.Group(); fen.position.set(-12, SU + 1.2, -35.5); g.add(fen);
    silindir(fen, 0.6, 0.75, 4, mat(0xd8d4cc, 0.6), 0, 2, 0, 16); for (const y of [0.8, 2.2]) silindir(fen, 0.66, 0.7, 0.4, mat(0xb83020, 0.6), 0, y, 0, 16);
    const fenIsik = golgesiz(kure(fen, 0.35, isikli(0xff3020, 6), 0, 4.3, 0)); const fenHale = hale(fen, 0, 4.3, 0, 5, 0xff4030, 0.5);
    const yesil = golgesiz(kure(g, 0.3, isikli(0x30ff60, 5), 16, SU + 3.4, -38.5)); silindir(g, 0.5, 0.6, 3, mat(0xd8d4cc, 0.6), 16, SU + 1.8, -38.5, 14); hale(g, 16, SU + 3.4, -38.5, 4, 0x30ff60, 0.35);

    // ---- sol: balıkçı kulübesi (ahşap, oluklu sac çatı), yanık pencere, kapı üstü ampul
    const kul = new THREE.Group(); kul.position.set(-6.6, 0, 0.3); kul.rotation.y = 0.35; g.add(kul);
    kutu(kul, 3.0, 2.4, 2.4, ahsap, 0, 1.2, 0);
    const cati = kutu(kul, 3.4, 0.08, 2.9, mat(0x6a6a6a, 0.5, 0.6), 0, 2.55, 0); cati.rotation.x = 0.12;
    golgesiz(kutu(kul, 0.9, 0.6, 0.04, isikli(0xffc070, 1.4), 0.6, 1.5, 1.22)); kutu(kul, 1.0, 0.06, 0.08, mat(0x3a2a1a, 0.7), 0.6, 1.17, 1.24);
    kutu(kul, 0.8, 1.9, 0.05, mat(0x2a4a6a, 0.7), -0.8, 0.95, 1.22);
    golgesiz(kure(kul, 0.06, isikli(0xffd090, 6), -0.8, 2.15, 1.35)); hale(kul, -0.8, 2.15, 1.35, 1.2, 0xffb060, 0.4);
    const amp = isik(kul, 0xffc080, 9, -0.8, 2.05, 1.6, 10);
    tabela(kul, 'S.S. SARIYER BALIKÇILAR\nKOOPERATİFİ', 2.2, 0.4, 0.1, 2.25, 1.23, { zemin: '#e8e2d4', yazi: '#1a3a6a', isik: 0.2 });
    isikHavuzu(g, -5.8, 2.0, 2.6, 0xffb060, 0.25);
    // ağ yığınları, kurumaya asılmış ağ, şamandıralar
    const ag = new THREE.MeshStandardMaterial({ map: agDoku(), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.9 });
    ag.map.repeat.set(6, 3);
    for (const x of [-4.2, -2.0]) silindir(g, 0.04, 0.04, 2.2, mat(0x5a4a3a, 0.8), x, 1.1, -1.4, 6);
    kutu(g, 2.3, 0.05, 0.05, mat(0x5a4a3a, 0.8), -3.1, 2.15, -1.4);
    const asili = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.8, 12, 8), ag)); asili.position.set(-3.1, 1.25, -1.4); g.add(asili);
    const pa = asili.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 4) * 0.06 + Math.sin(pa.getY(i) * 3) * 0.04); asili.geometry.computeVertexNormals();
    for (let i = 0; i < 7; i++) golgesiz(kure(g, 0.05, mat([0xe8501a, 0xf2c41a][i % 2], 0.5), -4.0 + i * 0.3, 2.08, -1.36));
    const agYigin = new THREE.MeshStandardMaterial({ color: 0x1e4a3e, roughness: 1, map: agDoku('rgba(120,190,160,0.9)') }); agYigin.map.repeat.set(3, 3);
    for (const [x, z, s, c] of [[-4.6, -1.9, 0.7, 0x2a6a5a], [-1.4, -2.3, 0.5, 0x3a5a7a], [5.0, -1.9, 0.6, 0x2a6a5a]]) { void c; for (let j = 0; j < 4; j++) { const a = new THREE.Mesh(new THREE.IcosahedronGeometry(s * (0.55 + r() * 0.3), 2), agYigin); a.scale.set(1.3, 0.42, 1.0); a.rotation.y = r() * 3; a.position.set(x + (r() - 0.5) * s, s * 0.18 + j * 0.03, z + (r() - 0.5) * s * 0.6); g.add(a); } for (let i = 0; i < 6; i++) golgesiz(kure(g, 0.07, mat(0xe8501a, 0.5), x - s + r() * s * 2, s * 0.38, z - s * 0.5 + r() * s)); }
    // balık kasaları (istif) ve kalas
    const kasa = await model('plastic_crate_01').catch(() => null);
    if (kasa) for (const [x, z, n, ry] of [[4.2, -1.0, 3, 0.1], [4.6, -0.4, 2, -0.2], [3.7, -0.5, 1, 0.5], [-1.8, 0.9, 2, 0.3]]) for (let i = 0; i < n; i++) { const k = kasa.clone(); k.position.set(x, i * 0.255, z); k.rotation.y = ry + (r() - 0.5) * 0.2; g.add(k); }
    kutu(g, 0.25, 0.05, 2.4, ahsap, 6.1, 0.03, 0.2).rotation.y = 0.4;
    // halat kangalları
    for (const [x, z] of [[1.6, -2.2], [-0.6, -2.5]]) for (let i = 0; i < 4; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.28 - i * 0.03, 0.025, 6, 20), mat(0xc8b088, 0.95)); h.rotation.x = Math.PI / 2; h.position.set(x, 0.03 + i * 0.045, z); g.add(h); }
    // can simidi
    const simit = await model('lifebuoy').catch(() => null);
    silindir(g, 0.05, 0.05, 1.7, mat(0xd8d8d8, 0.4, 0.5), 1.0, 0.85, -2.7, 8); if (simit) { simit.position.set(1.0, 1.45, -2.6); g.add(simit); }
    // varil (yakıt) ve bidon
    for (const [x, z, c] of [[5.6, 0.9, 0x2a4a8a], [6.1, 1.4, 0x8a2a1e]]) { silindir(g, 0.3, 0.3, 0.88, mat(c, 0.5, 0.4), x, 0.44, z, 18); for (const y of [0.2, 0.68]) silindir(g, 0.31, 0.31, 0.03, mat(0x1a1a1a, 0.5, 0.6), x, y, z, 18); }

    // ---- projektör direği (sağ) ve kafesli lamba (sol direk)
    silindir(g, 0.08, 0.1, 5.5, mat(0x5a5e62, 0.5, 0.6), 4.4, 2.75, -2.4, 10);
    kutu(g, 0.5, 0.32, 0.2, mat(0x2a2c30, 0.4, 0.6), 4.4, 5.3, -2.15).rotation.x = 0.5;
    golgesiz(kutu(g, 0.42, 0.24, 0.02, isikli(0xf4f8ff, 5), 4.4, 5.25, -2.04)).rotation.x = 0.5; hale(g, 4.4, 5.25, -2.0, 2.6, 0xdde8ff, 0.4);
    const proj = new THREE.SpotLight(0xe8f0ff, 60, 22, 0.7, 0.6, 1.5); proj.position.set(4.4, 5.2, -2.0); proj.target.position.set(1.0, 0, 0.5); proj.castShadow = !dusuk; proj.shadow.mapSize.set(1024, 1024); g.add(proj, proj.target);
    isikHavuzu(g, 1.8, 0.0, 4.2, 0xdde8ff, 0.16);
    const kafes = await model('caged_hanging_light').catch(() => null);
    silindir(g, 0.06, 0.08, 3.6, mat(0x3a2e24, 0.8), -1.3, 1.8, -2.6, 8); kutu(g, 0.8, 0.06, 0.06, mat(0x3a2e24, 0.8), -1.0, 3.5, -2.6);
    if (kafes) { kafes.position.set(-0.75, 3.48, -2.6); kafes.scale.setScalar(0.6); g.add(kafes); }
    golgesiz(kure(g, 0.05, isikli(0xffd090, 5), -0.75, 3.15, -2.6)); hale(g, -0.75, 3.15, -2.6, 1.4, 0xffb060, 0.4);
    const kafesIsik = isik(g, 0xffc080, 6, -0.75, 3.0, -2.4, 9); isikHavuzu(g, -0.7, -1.9, 2.4, 0xffb060, 0.22);
    huzme(g, [-0.75, 3.15, -2.6], [-0.7, 0, -2.0], { r0: 0.1, r1: 2.0, renk: 0xffc890, guc: dusuk ? 0.1 : 0.15 });

    return t => {
      suAnim(t); kiyi(t); huzmeAnim(t);
      tekneler.forEach((b, i) => { b.position.y = (i === tekneler.length - 1 ? SU - 0.4 : SU - 0.32) + Math.sin(t * 1.0 + i * 1.7) * 0.06; b.rotation.z = Math.sin(t * 0.8 + i) * 0.025; });
      amp.intensity = 9 * (Math.sin(t * 31) > -0.97 ? 1 : 0.3);
      kafesIsik.intensity = 6 * (0.95 + 0.05 * Math.sin(t * 2.1));
      const on = (t % 4) < 1.2; fenIsik.visible = on; fenHale.visible = on; yesil.visible = ((t + 2) % 3) < 0.8;
    };
  }
};
