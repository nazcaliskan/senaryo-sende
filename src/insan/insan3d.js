// 3D insan: görünüş tanımından (esle3d.js) karakteri kurar ve canlandırır.
// Yapı: cinsiyete göre temel beden (oyun motoru iskeleti + şekil anahtarları) + aynı iskelete bağlanan saç, kaş, kirpik,
// sakal, kıyafet, ayakkabı, gözlük ağları. Bütün ağlar aynı şekil anahtarlarını taşır: beden kilo/kas/yaş ya da yüz
// biçimi değişince kıyafet de uyar. Kıyafetin örttüğü beden üçgenleri gizlenir (içinden beden çıkmaz).
// Canlandırma (prosedürel): rahat duruş, nefes, ağırlık aktarma, baş ve göz bakışı, göz kırpma, konuşurken hece hece
// ağız (karakter2d/konusma.js eşlemesi), el hareketleri, ifadeler (şekil anahtarlarıyla).
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { glb, doku, B, bildirimYukle, haberVer } from './yukle.js';
import { deriMalzeme, deriAyarla, boyaliMalzeme, ozgunMalzeme, gozMalzeme, disMalzeme, dilMalzeme, renkAyarla } from './malzeme.js';
import { AGIZ } from '../karakter2d/konusma.js';

// ---------------------------------------------------------------- ifadeler ve ağız şekilleri (şekil anahtarı ağırlıkları)
export const IFADE3D = {
  notr: {},
  gulumse: { smile: 0.8, cheekSquint: 0.45, eyeSquint: 0.18 },
  kahkaha: { smile: 1, jawOpen: 0.38, cheekSquint: 0.8, eyeSquint: 0.55, browOuterUp: 0.2, upperUp: 0.25 },
  uzgun: { frown: 0.85, browInnerUp: 1, eyeLookDown: 0.3, press: 0.25, blink: 0.15 },
  kizgin: { browDown: 1, noseSneer: 0.6, press: 0.55, eyeSquint: 0.45, frown: 0.35 },
  saskin: { browInnerUp: 0.85, browOuterUp: 1, eyeWide: 1, jawOpen: 0.3, mouthFunnel: 0.3 },
  endiseli: { browInnerUp: 1, stretch: 0.45, eyeWide: 0.4, frown: 0.3 },
  utangac: { smileL: 0.55, smile: 0.2, eyeLookDown: 0.5, press: 0.2 }
};
// Baş duruşu (eğim, dönüş, yan yatış) ve göz yönü ifadeye göre
const IFADE_BAS = { uzgun: [0.12, 0, 0.03], utangac: [0.14, -0.18, 0.08], kizgin: [0.05, 0, 0], saskin: [-0.05, 0, 0], endiseli: [0.03, 0, -0.04], kahkaha: [-0.08, 0, 0.04] };
const AGIZ3D = {
  [AGIZ.DINLEN]: {}, [AGIZ.YARI]: { jawOpen: 0.2, stretch: 0.12 }, [AGIZ.GENIS]: { jawOpen: 0.4, stretch: 0.25, upperUp: 0.12 },
  [AGIZ.YUVARLAK]: { jawOpen: 0.24, mouthFunnel: 0.6, mouthPucker: 0.35 }, [AGIZ.KAPALI]: { press: 0.4 }
};

// ---------------------------------------------------------------- yardımcılar
const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rastgele(tohum) { let s = tohum >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// Kıyafetin örttüğü beden üçgenleri gizlenmiş beden geometrisi (öznitelikler paylaşılır, yalnızca indeks yeni)
const gizliOnbellek = new Map();
function gizliGeometri(geo, sil, anahtar) {
  if (!sil || !sil.size) return geo;
  const k = geo.uuid + '|' + anahtar;
  if (gizliOnbellek.has(k)) return gizliOnbellek.get(k);
  const mhv = geo.attributes._mhv, idx = geo.index.array, yeni = [];
  for (let i = 0; i < idx.length; i += 3) {
    const a = mhv.getX(idx[i]), b = mhv.getX(idx[i + 1]), c = mhv.getX(idx[i + 2]);
    if (sil.has(a) && sil.has(b) && sil.has(c)) continue;
    yeni.push(idx[i], idx[i + 1], idx[i + 2]);
  }
  const g = new THREE.BufferGeometry();
  for (const n in geo.attributes) g.setAttribute(n, geo.attributes[n]);
  g.morphAttributes = geo.morphAttributes; g.morphTargetsRelative = geo.morphTargetsRelative;
  g.setIndex(yeni.length > 65535 * 3 || geo.index.array instanceof Uint32Array ? new THREE.Uint32BufferAttribute(yeni, 1) : new THREE.Uint16BufferAttribute(yeni, 1));
  g.boundingBox = geo.boundingBox; g.boundingSphere = geo.boundingSphere;
  if (!g.boundingSphere) { geo.computeBoundingSphere(); g.boundingSphere = geo.boundingSphere; }
  gizliOnbellek.set(k, g);
  return g;
}

// Dinlenme pozunda her köşenin yüksekliği (beden ölçeği 1): birleşik takımlarda bel çizgisinin altını ayrı boyamak için.
// Geometri karakterler arasında paylaşıldığından bir kez hesaplanır.
function yukseklikHesapla(m, kok) {
  const s = kok.scale.x; kok.scale.setScalar(1); kok.updateMatrixWorld(true); m.skeleton.update();
  const n = m.geometry.attributes.position.count, y = new Float32Array(n), v = new THREE.Vector3(), inf = m.morphTargetInfluences;
  const yedek = inf ? inf.slice() : null; if (inf) inf.fill(0);
  for (let i = 0; i < n; i++) { m.getVertexPosition(i, v); y[i] = v.y; }
  if (inf) for (let i = 0; i < inf.length; i++) inf[i] = yedek[i];
  m.geometry.setAttribute('_y', new THREE.BufferAttribute(y, 1));
  kok.scale.setScalar(s);
}

// ---------------------------------------------------------------- karakter
// gorunum: esle3d.js gorunum3d() çıktısı. Dönen grup hemen sahneye eklenebilir; ağlar yüklenince görünür.
export function insan3d(gorunum, ayar = {}) {
  const g = new THREE.Group(); g.name = 'insan3d';
  const d = { gorunum, kuruldu: false, ifade: 'notr', ifadeW: {}, agiz: 0, agizW: {}, konusMetin: '', bak: new THREE.Vector3(0, 1.6, 4), kalite: ayar.kalite || 'yuksek' };
  g.userData.insan = true; g.userData.insan3d = d; g.userData.yuzY = 1.55; g.userData.head = new THREE.Object3D();
  g.userData.update = (t, dt, talk) => { if (d.kuruldu) guncelle(g, d, t, dt, talk); };
  g.userData.ifade = ad => { d.ifade = IFADE3D[ad] ? ad : 'notr'; };
  g.userData.bak = v => d.bak.copy(v);
  g.userData.konus = metin => { d.konusMetin = metin || ''; d.konusT = 0; };
  g.userData.hazir = kur(g, d).then(() => { d.kuruldu = true; haberVer(); return g; }).catch(e => { console.warn('3D insan kurulamadı', e); return null; });
  return g;
}

async function kur(g, d) {
  await bildirimYukle();
  const bl = B(), gor = d.gorunum, cins = gor.cins;
  const govdeGltf = await glb(cins, 'govde');
  const kok = SkeletonUtils.clone(govdeGltf.scene);
  const kemik = {}; kok.traverse(o => { if (o.isBone) kemik[o.name] = o; });
  const parcalar = (gor.parcalar || []).filter(p => bl.varliklar[p.id] && bl.varliklar[p.id].cins.includes(cins));
  // dokular ve GLB'ler paralel
  const deriB = bl.deri[gor.deri.doku] || Object.values(bl.deri)[0];
  const ikiK = d.kalite === 'yuksek' && gor.deri.yakin;
  const gozB = bl.goz[gor.goz] || bl.goz.brown;
  const [deriTex, gozTex, ...parcaVeri] = await Promise.all([
    doku(ikiK ? deriB.doku2k : deriB.doku), doku(gozB.doku),
    ...parcalar.map(p => { const v = bl.varliklar[p.id]; return Promise.all([glb(cins, p.id), doku(v.doku, true), v.normal ? doku(v.normal, false) : null, v.maske ? doku(v.maske, false) : null]); })
  ]);
  // kıyafetin gizlediği beden köşeleri
  const sil = new Set(); const silAd = [];
  parcalar.forEach(p => { const v = bl.varliklar[p.id]; const l = v.sil && v.sil[cins]; if (l && l.length) { for (const i of l) sil.add(i); silAd.push(p.id); } });
  const meshler = [];
  kok.traverse(o => {
    if (!o.isSkinnedMesh) return;
    o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false;
    const ad = o.name;
    if (ad === 'beden' || o.geometry.attributes._mhv) { o.geometry = gizliGeometri(o.geometry, sil, silAd.sort().join(',')); o.material = deriMalzeme(deriTex, gor.deri.renk, deriB.ort, gor.katman, { fiziksel: d.kalite !== 'dusuk', yasli: gor.deri.yasli || 0 }); d.beden = o; d.deriOrt = deriB.ort; }
    else if (ad === 'goz') { o.material = gozMalzeme(gozTex); o.castShadow = false; o.receiveShadow = false; }
    else if (ad === 'dis') { o.material = disMalzeme(); o.castShadow = false; o.receiveShadow = false; }
    else if (ad === 'dil') { o.material = dilMalzeme(); o.castShadow = false; o.receiveShadow = false; }
    meshler.push(o);
  });
  // parçaları karakterin iskeletine bağla
  const a2c = d.kalite === 'yuksek';
  parcalar.forEach((p, i) => {
    const v = bl.varliklar[p.id], [gl, tex, nor, mask] = parcaVeri[i];
    let kaynak = null; gl.scene.traverse(o => { if (o.isSkinnedMesh && !kaynak) kaynak = o; });
    if (!kaynak) return;
    const sk = kaynak.skeleton;
    const kemikler = sk.bones.map(b => kemik[b.name] || kemik.head);
    const m = new THREE.SkinnedMesh(kaynak.geometry, null);
    m.name = p.id; m.morphTargetDictionary = kaynak.morphTargetDictionary; m.morphTargetInfluences = kaynak.morphTargetInfluences ? kaynak.morphTargetInfluences.slice() : undefined;
    m.updateMorphTargets && !m.morphTargetInfluences && m.updateMorphTargets();
    m.bind(new THREE.Skeleton(kemikler, sk.boneInverses), kaynak.bindMatrix);
    if ((p.altZ != null || v.altZ != null) && !m.geometry.attributes._y) yukseklikHesapla(m, kok);
    const ortak = { tex, normal: nor, alfa: v.alfa, cift: v.cift, a2c, yumusak: v.tur === 'kas' || v.tur === 'kirpik' || (v.tur === 'gozluk' && v.alfa), lif: (v.tur === 'sac' || v.tur === 'sakal') && d.kalite !== 'dusuk' };
    if (v.renk === 'tint') m.material = boyaliMalzeme(Object.assign(ortak, { maske: mask, renk: p.renk, alt: p.alt, ic: p.ic, vurgu: p.vurgu, altZ: p.altZ != null ? p.altZ : v.altZ, puruz: p.puruz || v.puruz || (v.tur === 'sac' ? 0.7 : v.tur === 'sakal' || v.tur === 'kas' ? 0.8 : 0.82), metal: v.metal || 0 }));
    else m.material = ozgunMalzeme(Object.assign(ortak, { puruz: v.puruz || 0.5, metal: v.metal || 0 }));
    m.castShadow = !['kas', 'kirpik'].includes(v.tur); m.receiveShadow = true; m.frustumCulled = false;
    // çizim sırası: önce beden, sonra kıyafet (iç → dış), en son saç
    m.renderOrder = v.tur === 'sac' ? 3 : v.tur === 'kas' || v.tur === 'kirpik' || v.tur === 'sakal' ? 2 : 1;
    kok.add(m); meshler.push(m); m.userData.parca = p;
  });
  // şekil anahtarı indeksleri (her ağ için genel anahtar listesine göre)
  const adlar = bl.anahtarlar; d.adlar = adlar; d.adIdx = Object.fromEntries(adlar.map((a, i) => [a, i]));
  d.meshIdx = meshler.filter(m => m.morphTargetDictionary).map(m => ({ m, idx: Int16Array.from(adlar, a => (a in m.morphTargetDictionary ? m.morphTargetDictionary[a] : -1)) }));
  d.statik = new Float32Array(adlar.length); d.w = new Float32Array(adlar.length);
  for (const [a, v] of Object.entries(gor.morf || {})) if (a in d.adIdx) d.statik[d.adIdx[a]] = v;
  d.kemik = kemik; d.meshler = meshler; d.kok = kok;
  // boy
  kok.scale.setScalar(gor.olcek || 1);
  g.add(kok);
  poseHazirla(d, gor);
  // yüz yüksekliği (kamera): baş kemiği + göz hizası
  kok.updateMatrixWorld(true);
  const bas = kemik.head.getWorldPosition(new THREE.Vector3());
  const gm = bl.beden[cins].gozMerkez; g.userData.yuzY = (gm ? (gm.l[2]) : bas.y + 0.08) * (gor.olcek || 1);
  g.userData.head = kemik.head;
  d.R = rastgele(hash(gor.tohum || 'x'));
  d.faz = d.R() * 100; d.kirpT = 1 + d.R() * 3; d.sakT = 0.5; d.gozHedef = new THREE.Vector2(); d.gozSimdi = new THREE.Vector2();
  d.agirlikYan = d.R() < 0.5 ? 1 : -1;
  d.ayar = (typeof window !== 'undefined' && window.__pozAyar) || null;   // geliştirme: duruş ayarı denemesi
  d.jestT = 2 + d.R() * 3; d.jest = 0; d.jestHedef = 0; d.jestKol = d.R() < 0.5 ? 'l' : 'r';
  morfUygula(d);
}

// ---------------------------------------------------------------- duruş (rest pozundaki eksenlere göre)
// Her kemik için dinlenme dörtlüsü ve dünya eksenlerinin kemiğin yerel uzayındaki karşılıkları bir kez hesaplanır.
function poseHazirla(d, gor) {
  const k = d.kemik; d.kok.updateMatrixWorld(true);
  d.dinlenme = {}; d.eksen = {};
  const wq = new THREE.Quaternion();
  for (const [ad, b] of Object.entries(k)) {
    d.dinlenme[ad] = b.quaternion.clone();
    b.getWorldQuaternion(wq); const inv = wq.clone().invert();
    d.eksen[ad] = { x: X.clone().applyQuaternion(inv), y: Y.clone().applyQuaternion(inv), z: Z.clone().applyQuaternion(inv) };
  }
  // uzuv kemikleri: kendi doğrultusu (t: burulma) ve bükme menteşesi (b = doğrultu × ileri; +açı uzvu öne büker)
  const cocuk = { upperarm_l: 'lowerarm_l', lowerarm_l: 'hand_l', hand_l: 'middle_01_l', upperarm_r: 'lowerarm_r', lowerarm_r: 'hand_r', hand_r: 'middle_01_r',
    thigh_l: 'calf_l', calf_l: 'foot_l', thigh_r: 'calf_r', calf_r: 'foot_r', foot_l: 'ball_l', foot_r: 'ball_r' };
  for (const [ad, c] of Object.entries(cocuk)) {
    if (!k[ad] || !k[c]) continue;
    const dir = k[c].getWorldPosition(new THREE.Vector3()).sub(k[ad].getWorldPosition(new THREE.Vector3())).normalize();
    const inv = k[ad].getWorldQuaternion(new THREE.Quaternion()).invert();
    d.eksen[ad].t = dir.clone().applyQuaternion(inv);
    d.eksen[ad].b = new THREE.Vector3().crossVectors(dir, Z).normalize().applyQuaternion(inv);
  }
  d.konumDinlenme = { pelvis: k.pelvis.position.clone() };
  // kolun dinlenme açısı (dikeyden) -> yanlara indirmek için gereken dönüş
  const kolAci = s => { const a = k['upperarm_' + s].getWorldPosition(new THREE.Vector3()), b = k['lowerarm_' + s].getWorldPosition(new THREE.Vector3()); return Math.atan2(Math.abs(b.x - a.x), a.y - b.y); };
  d.kolIndir = { l: kolAci('l'), r: kolAci('r') };
  // parmak kıvrılma eksenleri (avuç normaline göre)
  d.parmakEksen = {};
  for (const s of ['l', 'r']) {
    const p = n => k[n + '_' + s].getWorldPosition(new THREE.Vector3());
    const boy = p('middle_02').sub(p('middle_01')).normalize(), en = p('index_01').sub(p('pinky_01')).normalize();
    let avuc = new THREE.Vector3().crossVectors(boy, en).normalize();
    if (s === 'r') avuc.negate();
    for (const f of ['index', 'middle', 'ring', 'pinky', 'thumb']) for (const n of ['01', '02', '03']) {
      const ad = f + '_' + n + '_' + s; if (!k[ad]) continue;
      const kb = k[ad], wq2 = kb.getWorldQuaternion(new THREE.Quaternion()).invert();
      const ax = new THREE.Vector3().crossVectors(boy, avuc).normalize();
      d.parmakEksen[ad] = ax.applyQuaternion(wq2);
    }
    // parmak aralığı: taban ağında parmaklar açık; kökleri orta parmağa doğru %65 yaklaştırılır
    const orta = p('middle_02').sub(p('middle_01')).normalize();
    for (const f of ['index', 'ring', 'pinky']) {
      const ad = f + '_01_' + s, c = f + '_02_' + s; if (!k[ad] || !k[c]) continue;
      const yon = p(f + '_02').sub(p(f + '_01')).normalize();
      const hedef = yon.clone().lerp(orta, 0.65).normalize();
      const qw = new THREE.Quaternion().setFromUnitVectors(yon, hedef);
      const W = k[ad].getWorldQuaternion(new THREE.Quaternion());
      d.parmakToplama = d.parmakToplama || {};
      d.parmakToplama[ad] = W.clone().invert().multiply(qw).multiply(W);
    }
  }
  // duruş türü
  d.poz = gor.poz || 'serbest';
  d.onKolBurul = -0.65;            // ön kol burulması: avuçlar uyluğa dönük
}

// Kemiği dinlenme pozuna göre, dinlenmedeki dünya eksenleri etrafında döndürür: q = dinlenme × Rz × Ry × Rx
function dondur(d, ad, ax = 0, ay = 0, az = 0) {
  const b = d.kemik[ad]; if (!b) return; const e = d.eksen[ad];
  b.quaternion.copy(d.dinlenme[ad]);
  if (az) b.quaternion.multiply(_q.setFromAxisAngle(e.z, az));
  if (ay) b.quaternion.multiply(_q.setFromAxisAngle(e.y, ay));
  if (ax) b.quaternion.multiply(_q.setFromAxisAngle(e.x, ax));
}
// Uzuv: z = yana açma (dünya Z; + sol kolu yukarı kaldırır), b = öne bükme (menteşe), t = kendi ekseninde burulma
function uzuv(d, ad, z = 0, b = 0, t = 0) {
  const k = d.kemik[ad]; if (!k) return; const e = d.eksen[ad];
  k.quaternion.copy(d.dinlenme[ad]);
  if (z) k.quaternion.multiply(_q.setFromAxisAngle(e.z, z));
  if (b) k.quaternion.multiply(_q.setFromAxisAngle(e.b, b));
  if (t) k.quaternion.multiply(_q.setFromAxisAngle(e.t, t));
}
function parmak(d, s, kivrim, basKivrim) {
  for (const f of ['index', 'middle', 'ring', 'pinky']) {
    const ek = f === 'index' ? -0.12 : f === 'pinky' ? 0.15 : 0;
    for (const [n, c] of [['01', 0.55], ['02', 0.8], ['03', 0.6]]) {
      const ad = f + '_' + n + '_' + s, b = d.kemik[ad]; if (!b) continue;
      b.quaternion.copy(d.dinlenme[ad]);
      if (n === '01' && d.parmakToplama && d.parmakToplama[ad]) b.quaternion.multiply(d.parmakToplama[ad]);
      b.quaternion.multiply(_q.setFromAxisAngle(d.parmakEksen[ad], (kivrim + ek) * c));
    }
  }
  for (const [n, c] of [['01', 0.3], ['02', 0.4], ['03', 0.3]]) {
    const ad = 'thumb_' + n + '_' + s, b = d.kemik[ad]; if (!b) continue;
    b.quaternion.copy(d.dinlenme[ad]).multiply(_q.setFromAxisAngle(d.parmakEksen[ad], basKivrim * c));
  }
}

// ---------------------------------------------------------------- kare
const yumusa = (a, b, k) => a + (b - a) * k;
function guncelle(g, d, t, dt, talk) {
  const T = t + d.faz, R = d.R;
  // --- ifade ve ağız (şekil anahtarları)
  const hedef = IFADE3D[d.ifade] || {};
  const ki = Math.min(1, dt * 6);
  for (const a of new Set([...Object.keys(d.ifadeW), ...Object.keys(hedef)])) d.ifadeW[a] = yumusa(d.ifadeW[a] || 0, hedef[a] || 0, ki);
  // konuşma: daktilo konumu (S.yaziKonum) stage.js tarafından d.agizSekil olarak verilir; yoksa hece döngüsü
  let sekil = 0;
  if (talk) {
    if (typeof d.agizSekil === 'number') sekil = d.agizSekil;
    else { d.konusT = (d.konusT || 0) + dt; const h = Math.floor(d.konusT / 0.13); sekil = [1, 2, 3, 1, 4, 2, 1][h % 7]; }
  }
  const ah = AGIZ3D[sekil] || {};
  const ka = Math.min(1, dt * 18);
  for (const a of new Set([...Object.keys(d.agizW), ...Object.keys(ah)])) d.agizW[a] = yumusa(d.agizW[a] || 0, ah[a] || 0, ka);
  // göz kırpma
  d.kirpT -= dt; let kirp = 0;
  if (d.kirpT < 0) { const p = -d.kirpT / 0.16; kirp = p < 0.5 ? p * 2 : 2 - p * 2; if (p >= 1) { d.kirpT = 1.6 + R() * 3.6; if (R() < 0.15) d.kirpT = 0.25; kirp = 0; } }
  // ağırlıklar
  const w = d.w; w.set(d.statik);
  const ekle = (o, c = 1) => { for (const a in o) { const i = d.adIdx[a]; if (i !== undefined) w[i] += o[a] * c; } };
  ekle(d.ifadeW); ekle(d.agizW);
  if (d.adIdx.blink !== undefined) w[d.adIdx.blink] = Math.min(1, w[d.adIdx.blink] + kirp);
  // nefes: göğüs
  morfUygula(d);
  // --- iskelet
  const nefes = Math.sin(T * 1.35), agirlik = Math.sin(T * 0.31) + 0.4 * Math.sin(T * 0.53 + 1);
  const kb = d.kolIndir, poz = d.poz;
  // kalça ve gövde: ağırlık aktarma
  dondur(d, 'pelvis', 0, agirlik * 0.015, agirlik * 0.018 + d.agirlikYan * 0.035);
  if (d.kemik.pelvis) { d.kemik.pelvis.position.copy(d.konumDinlenme.pelvis); }
  dondur(d, 'spine_01', 0, -agirlik * 0.01, -agirlik * 0.014 - d.agirlikYan * 0.025);
  dondur(d, 'spine_02', nefes * 0.008, 0, 0);
  dondur(d, 'spine_03', -nefes * 0.014 - 0.02, 0, 0);
  // bacaklar: ağırlık aktarmayla hafif diz bükümü
  // bacaklar: taban ağı hafif açık duruşta; dizler biraz içe, ağırlık aktarmayla hafif oynar
  // ağırlık bir bacakta (kontrapost): taşıyan bacak düz, diğer diz hafif bükük; kalça taşıyan tarafa kayar
  const ay = d.agirlikYan;                                           // +1: sol bacak taşır
  uzuv(d, 'thigh_l', -0.035 - agirlik * 0.012 + (ay < 0 ? -0.02 : 0.01), ay < 0 ? -0.06 : 0.01);
  uzuv(d, 'thigh_r', 0.035 - agirlik * 0.012 + (ay > 0 ? 0.02 : -0.01), ay > 0 ? -0.06 : 0.01);
  uzuv(d, 'calf_l', 0, ay < 0 ? 0.14 : 0); uzuv(d, 'calf_r', 0, ay > 0 ? 0.14 : 0);
  uzuv(d, 'foot_l', 0.035, ay < 0 ? -0.08 : 0); uzuv(d, 'foot_r', -0.035, ay > 0 ? -0.08 : 0);
  // jest (konuşurken arada bir el kalkar)
  d.jestT -= dt;
  if (d.jestT < 0) { d.jestHedef = talk && R() < 0.7 ? 0.5 + R() * 0.5 : 0; d.jestKol = R() < 0.5 ? 'l' : 'r'; d.jestT = 1.2 + R() * 2.4; }
  if (!talk) d.jestHedef = 0;
  d.jest = yumusa(d.jest, d.jestHedef, Math.min(1, dt * 3));
  // kollar: z ile yanlara indirilir, b ile öne bükülür (dirsek), t ile burulur. Taban ağının A duruşunda ön kollar
  // zaten ~35° öne bükük: rahat duruşta dirsek biraz açılır (eksi b). Duruşlar: serbest (kollar gövdeye yakın sarkık),
  // onde (eller önde birleşik), arka (eller arkada birleşik).
  const T_ = d.ayar || {};
  for (const s of ['l', 'r']) {
    const sg = s === 'l' ? -1 : 1;                                   // sol kol +X'te: aşağı indirmek için Z etrafında eksi
    const j = d.jestKol === s ? d.jest : 0;
    const onde = poz === 'onde', arka = poz === 'arka';
    const ag = (s === 'l' ? 1 : -1) * d.agirlikYan;                  // ağırlığın bindiği taraf: o kol biraz daha geride
    let indir = kb[s] - (onde ? 0.2 : arka ? 0.12 : 0.085), salla = onde ? 0.3 : arka ? -0.38 : -0.02 + ag * 0.03;
    let burul = onde ? 0.5 : arka ? -0.35 : (T_.ust ?? 0.25);
    let dirsek = onde ? 0.95 : arka ? 0.55 : (T_.dirsek ?? -0.5), kivrim = onde ? 0.55 : arka ? 0.6 : 0.62;
    let onKolB = onde ? 0.6 : arka ? -0.9 : (T_.burul ?? -0.35);   // avuç uyluğa dönük
    indir += nefes * 0.006;
    // jest (konuşurken, ölçülü): kol hafif öne, ön kol kalkar, avuç yarı açılır
    salla += j * 0.22; dirsek += j * 0.7; kivrim -= j * 0.2; onKolB += j * 0.5;
    dondur(d, 'clavicle_' + s, 0, 0, sg * (-nefes * 0.004 + 0.02));
    uzuv(d, 'upperarm_' + s, sg * indir, salla, -sg * burul);
    uzuv(d, 'lowerarm_' + s, 0, dirsek, -sg * onKolB);
    uzuv(d, 'hand_' + s, sg * (T_.el ?? -0.12), arka ? 0 : 0.18, 0);
    parmak(d, s, kivrim, 0.35);
  }
  // baş ve boyun: kameraya/konuşana bakış + ifade duruşu + konuşurken başla vurgu
  const ib = IFADE_BAS[d.ifade] || [0, 0, 0];
  d.basIfade = d.basIfade || [0, 0, 0];
  for (let i = 0; i < 3; i++) d.basIfade[i] = yumusa(d.basIfade[i], ib[i], Math.min(1, dt * 3));
  const basP = d.kemik.head.getWorldPosition(_v2);
  _v.copy(d.bak).sub(basP); g.updateWorldMatrix(true, false);
  const yon = _v.clone().applyQuaternion(g.getWorldQuaternion(_q).invert());
  const yaw = THREE.MathUtils.clamp(Math.atan2(yon.x, yon.z), -0.6, 0.6), pitch = THREE.MathUtils.clamp(-Math.atan2(yon.y, Math.hypot(yon.x, yon.z)), -0.3, 0.3);
  const vurgu = talk ? Math.sin(T * 5.2) * 0.025 + Math.sin(T * 2.3) * 0.02 : 0;
  const salin = Math.sin(T * 0.7) * 0.02;
  d.yaw = yumusa(d.yaw || 0, yaw, Math.min(1, dt * 2.5)); d.pitch = yumusa(d.pitch || 0, pitch, Math.min(1, dt * 2.5));
  dondur(d, 'neck_01', (d.pitch * 0.4 + d.basIfade[0] * 0.4), d.yaw * 0.4 + d.basIfade[1] * 0.4, d.basIfade[2] * 0.4);
  dondur(d, 'head', (d.pitch * 0.6 + d.basIfade[0] * 0.6 + vurgu + salin * 0.3), d.yaw * 0.6 + d.basIfade[1] * 0.6 + salin, d.basIfade[2] * 0.6 + Math.sin(T * 0.43) * 0.015);
  // gözler: kısa sıçramalar (sakkad) + bakış yönü
  d.sakT -= dt;
  if (d.sakT < 0) { d.gozHedef.set((R() - 0.5) * 0.12, (R() - 0.5) * 0.06); d.sakT = 0.6 + R() * 2.2; }
  d.gozSimdi.lerp(d.gozHedef, Math.min(1, dt * 20));
  const gy = d.gozSimdi.x + (yaw - d.yaw) * 0.8, gp = d.gozSimdi.y + (pitch - d.pitch) * 0.6 + (d.ifade === 'uzgun' || d.ifade === 'utangac' ? 0.12 : 0);
  for (const s of ['l', 'r']) {
    const b = d.kemik['eye_' + s]; if (!b) continue;
    dondur(d, 'eye_' + s, gp, gy, 0);
  }
}

function morfUygula(d) {
  const w = d.w;
  for (const { m, idx } of d.meshIdx) {
    const inf = m.morphTargetInfluences;
    for (let i = 0; i < idx.length; i++) { const j = idx[i]; if (j >= 0) inf[j] = w[i]; }
  }
}

// Yeniden kurmayı gerektiren seçimlerin imzası (parçalar, deri dokusu, göz dokusu, cinsiyet)
export const parcaImzasi = gor => [gor.cins, gor.deri.doku, gor.deri.yakin ? 1 : 0, gor.goz, ...(gor.parcalar || []).map(p => p.id)].join('|');

// Düzenleyicide yeniden kurmadan şekil ve renk değişimi
export function canliAyarla(g, gor) {
  const d = g.userData.insan3d; if (!d || !d.kuruldu) return false;
  if (d.beden && d.deriOrt) deriAyarla(d.beden.material, gor.deri.renk, d.deriOrt, gor.katman);
  d.statik.fill(0);
  for (const [a, v] of Object.entries(gor.morf || {})) if (a in d.adIdx) d.statik[d.adIdx[a]] = v;
  d.kok.scale.setScalar(gor.olcek || 1);
  for (const m of d.meshler) { const p = m.userData.parca; if (!p) continue; const yeni = (gor.parcalar || []).find(q => q.id === p.id); if (yeni) renkAyarla(m.material, yeni); }
  d.gorunum = gor; d.poz = gor.poz || 'serbest';
  return true;
}

// Bellek: karakter sahneden kaldırılınca malzemeler bırakılır (geometri ve dokular paylaşılır, önbellekte kalır)
export function insanBirak(g) {
  const d = g && g.userData.insan3d; if (!d || !d.meshler) return;
  for (const m of d.meshler) if (m.material) m.material.dispose();
}
