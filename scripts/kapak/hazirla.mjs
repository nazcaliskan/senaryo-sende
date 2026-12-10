// Kapak üretiminin node tarafı: plan.json'daki her hikâyenin kapak karakterlerini oyundaki 3D eşlemeyle (esle3d.js
// gorunum3d: hikâye kadrosu -> yüz, ten, saç, kıyafet) çözer ve Blender'ın okuyacağı tarifleri yazar.
// Her karakter için oyundaki GLB'lerden (meshopt + nicemli; parçalar bedenin iskeletine adla bağlanır) tek, düz bir GLB
// kurulur: bütün ağlar beden uzayında, tek iskelet ve tek deri; kıyafetin örttüğü beden üçgenleri silinmiş; yüz bölge
// maskeleri (saç derisi, sakal, dudak, allık / üst göz kapağı) COLOR_0 ve TEXCOORD_1'de; parçalarda dinlenme yüksekliği
// (birleşik takımlarda bel çizgisinin altını ayrı boyamak için) TEXCOORD_1.x'te. Böylece kapaktaki kişi oyundakiyle aynı
// ağlardan, aynı dokulardan, aynı renklerden kurulur.
//
//   node scripts/kapak/hazirla.mjs <çıkış klasörü> [hikâye kimlikleri...]
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize } from '@gltf-transform/functions';
import { MeshoptDecoder } from 'meshoptimizer';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS } from '../../src/stories/index.js';
import { hikayeEsle } from '../../src/karakter2d/eslem.js';
import { gorunum3d } from '../../src/insan/esle3d.js';
import { IFADE3D } from '../../src/insan/insan3d.js';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const OUT = path.resolve(process.argv[2] || '/tmp/kapak_uret');
const SADECE = new Set(process.argv.slice(3));
const PLAN = JSON.parse(fs.readFileSync(path.join(KOK, 'scripts/kapak/plan.json'), 'utf8'));
const B = JSON.parse(fs.readFileSync(path.join(KOK, 'public/insan/insan.json'), 'utf8'));
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });

// sRGB hex -> doğrusal RGB (three.js Color ile aynı)
const lin = h => { const s = String(h || '#888888').replace('#', ''); return [0, 2, 4].map(i => { const c = parseInt(s.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }); };

// ---------------------------------------------------------------- 4x4 (sütun öncelikli)
const carp = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
function ters(m) {
  const [a00, a01, a02, a03, a10, a11, a12, a13, a20, a21, a22, a23, a30, a31, a32, a33] = m;
  const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
  const d = 1 / (b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06);
  return [(a11 * b11 - a12 * b10 + a13 * b09) * d, (a02 * b10 - a01 * b11 - a03 * b09) * d, (a31 * b05 - a32 * b04 + a33 * b03) * d, (a22 * b04 - a21 * b05 - a23 * b03) * d,
    (a12 * b08 - a10 * b11 - a13 * b07) * d, (a00 * b11 - a02 * b08 + a03 * b07) * d, (a32 * b02 - a30 * b05 - a33 * b01) * d, (a20 * b05 - a22 * b02 + a23 * b01) * d,
    (a10 * b10 - a11 * b08 + a13 * b06) * d, (a01 * b08 - a00 * b10 - a03 * b06) * d, (a30 * b04 - a31 * b02 + a33 * b00) * d, (a21 * b02 - a20 * b04 - a23 * b00) * d,
    (a11 * b07 - a10 * b09 - a12 * b06) * d, (a00 * b09 - a01 * b07 + a02 * b06) * d, (a31 * b01 - a30 * b03 - a32 * b00) * d, (a20 * b03 - a21 * b01 + a22 * b00) * d];
}
const nokta = (m, v) => [m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14]];
const yon = (m, v) => [m[0] * v[0] + m[4] * v[1] + m[8] * v[2], m[1] * v[0] + m[5] * v[1] + m[9] * v[2], m[2] * v[0] + m[6] * v[1] + m[10] * v[2]];
function normalMat(m) { const t = ters(m); return [t[0], t[4], t[8], 0, t[1], t[5], t[9], 0, t[2], t[6], t[10], 0, 0, 0, 0, 1]; }   // (M^-1)^T
const birim = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };

async function duzOku(dosya) {
  const doc = await io.read(dosya);
  await doc.transform(dequantize());
  for (const e of doc.getRoot().listExtensionsUsed()) if (/meshopt|quantization/i.test(e.extensionName)) e.dispose();
  return doc;
}

// Ağın köşelerini (ve şekil anahtarı farklarını) M ile dönüştürür; JOINTS_0 indekslerini eşler.
function pisir(prim, M, eslem) {
  const N = normalMat(M), e = [];
  const P = prim.getAttribute('POSITION'), Nr = prim.getAttribute('NORMAL');
  for (let i = 0; i < P.getCount(); i++) { P.getElement(i, e); P.setElement(i, nokta(M, e)); }
  if (Nr) for (let i = 0; i < Nr.getCount(); i++) { Nr.getElement(i, e); Nr.setElement(i, birim(yon(N, e))); }
  for (const t of prim.listTargets()) {
    const tp = t.getAttribute('POSITION'); if (tp) for (let i = 0; i < tp.getCount(); i++) { tp.getElement(i, e); tp.setElement(i, yon(M, e)); }
    const tn = t.getAttribute('NORMAL'); if (tn) for (let i = 0; i < tn.getCount(); i++) { tn.getElement(i, e); tn.setElement(i, yon(N, e)); }
  }
  const J = prim.getAttribute('JOINTS_0');
  if (J && eslem) { const a = J.getArray(), o = new Uint16Array(a.length); for (let i = 0; i < a.length; i++) o[i] = eslem[a[i]]; J.setArray(o); }
}

// Karakter GLB'si: beden + parçalar, tek iskelet
async function karakterYaz(cins, parcalar, sil, hedef) {
  const doc = await duzOku(path.join(KOK, 'public/insan', cins, 'govde.glb'));
  const root = doc.getRoot(), buf = root.listBuffers()[0], sahne = root.listScenes()[0];
  const nodes = root.listNodes();
  const ilk = nodes.find(n => n.getSkin() && n.getMesh() && n.getMesh().getName() !== 'x');
  const joints = ilk.getSkin().listJoints(), adNo = new Map(joints.map((j, i) => [j.getName(), i]));
  const dunya = new Map(joints.map(j => [j.getName(), j.getWorldMatrix()]));
  // kanonik deri: ters bağ matrisi = dinlenmedeki kemik dünyasının tersi
  const ibm = new Float32Array(joints.length * 16); joints.forEach((j, i) => ibm.set(ters(dunya.get(j.getName())), i * 16));
  const deri = doc.createSkin('iskelet').setInverseBindMatrices(doc.createAccessor().setType('MAT4').setArray(ibm).setBuffer(buf));
  joints.forEach(j => deri.addJoint(j));
  const tmp = [];
  for (const n of nodes) {
    const sk = n.getSkin(), m = n.getMesh(); if (!sk || !m) continue;
    const j0 = sk.listJoints()[0]; sk.getInverseBindMatrices().getElement(0, tmp);
    const M = carp(dunya.get(j0.getName()), tmp);
    const eslem = sk.listJoints().map(j => adNo.get(j.getName()));
    for (const p of m.listPrimitives()) {
      pisir(p, M, eslem);
      const mhv = p.getAttribute('_MHV');
      if (mhv) {
        // kıyafetin örttüğü beden üçgenleri ve yüz maskeleri
        const idx = p.getIndices(), a = idx.getArray(), yeni = [];
        for (let i = 0; i < a.length; i += 3) {
          if (sil.has(Math.round(mhv.getScalar(a[i]))) && sil.has(Math.round(mhv.getScalar(a[i + 1]))) && sil.has(Math.round(mhv.getScalar(a[i + 2])))) continue;
          yeni.push(a[i], a[i + 1], a[i + 2]);
        }
        idx.setArray(new Uint32Array(yeni));
        const m1 = p.getAttribute('_MASKE'), m2 = p.getAttribute('_MASKE2'), c = m1.getCount();
        const renk = new Float32Array(c * 4), uv1 = new Float32Array(c * 2), e1 = [], e2 = [];
        for (let i = 0; i < c; i++) { m1.getElement(i, e1); m2.getElement(i, e2); renk.set([e1[0], e1[1], e1[2], e2[0]], i * 4); uv1.set([e2[1], 0], i * 2); }
        p.setAttribute('COLOR_0', doc.createAccessor().setType('VEC4').setArray(renk).setBuffer(buf));
        p.setAttribute('TEXCOORD_1', doc.createAccessor().setType('VEC2').setArray(uv1).setBuffer(buf));
        for (const s of ['_MHV', '_MASKE', '_MASKE2']) p.setAttribute(s, null);
      }
    }
    n.setSkin(deri);
  }
  // parçalar
  for (const pr of parcalar) {
    const pd = await duzOku(path.join(KOK, 'public/insan', cins, pr.id + '.glb'));
    const pn = pd.getRoot().listNodes().find(n => n.getSkin() && n.getMesh());
    const sk = pn.getSkin(), pj = sk.listJoints();
    sk.getInverseBindMatrices().getElement(0, tmp);
    const M = carp(dunya.get(pj[0].getName()) || dunya.get('head'), tmp);
    const eslem = pj.map(j => (adNo.has(j.getName()) ? adNo.get(j.getName()) : adNo.get('head')));
    const kaynak = pn.getMesh(), mesh = doc.createMesh(pr.id).setExtras(kaynak.getExtras());
    for (const p of kaynak.listPrimitives()) {
      pisir(p, M, eslem);
      const yeni = doc.createPrimitive();
      const kopya = a => doc.createAccessor().setType(a.getType()).setArray(a.getArray().slice()).setNormalized(a.getNormalized()).setBuffer(buf);
      for (const s of p.listSemantics()) if (/^(POSITION|NORMAL|TEXCOORD_0|JOINTS_0|WEIGHTS_0)$/.test(s)) yeni.setAttribute(s, kopya(p.getAttribute(s)));
      // dinlenme yüksekliği (glTF Y yukarı)
      const P = p.getAttribute('POSITION'), c = P.getCount(), uv1 = new Float32Array(c * 2), e = [];
      for (let i = 0; i < c; i++) { P.getElement(i, e); uv1[i * 2] = e[1]; }
      yeni.setAttribute('TEXCOORD_1', doc.createAccessor().setType('VEC2').setArray(uv1).setBuffer(buf));
      yeni.setIndices(kopya(p.getIndices()));
      for (const t of p.listTargets()) {
        const yt = doc.createPrimitiveTarget(t.getName());   // ad şart: yazarken targetNames hedef adlarından üretilir
        for (const s of t.listSemantics()) if (s === 'POSITION') yt.setAttribute(s, kopya(t.getAttribute(s)));
        yeni.addTarget(yt);
      }
      mesh.addPrimitive(yeni);
    }
    if (kaynak.getWeights().length) mesh.setWeights(kaynak.getWeights().map(() => 0));
    sahne.addChild(doc.createNode(pr.id).setMesh(mesh).setSkin(deri));
  }
  // eski deriler
  for (const s of root.listSkins()) if (s !== deri) s.dispose();
  await io.write(hedef, doc);
}

fs.mkdirSync(path.join(OUT, 'kisi'), { recursive: true });
for (const w of WORLDS) {
  const plan = PLAN[w.id];
  if (!plan || (SADECE.size && !SADECE.has(w.id))) continue;
  const esle = hikayeEsle(w), kisiler = [];
  for (const kp of plan.kisiler) {
    const p = esle[kp.k];
    if (!p) { console.error('YOK', w.id, kp.k); continue; }
    const g = gorunum3d(p, w.id + '.' + kp.k);
    const cins = g.cins, deriB = B.deri[g.deri.doku];
    const ten = lin(g.deri.renk), ort = lin(deriB.ort);
    const parcalar = [], sil = new Set();
    for (const pr of g.parcalar) {
      const v = B.varliklar[pr.id]; if (!v || !v.cins.includes(cins)) continue;
      if (kp.gizle && kp.gizle.includes(v.tur)) continue;
      for (const i of (v.sil && v.sil[cins]) || []) sil.add(i);
      const d = f => (f ? path.join(KOK, 'public/insan/doku', f) : null);
      parcalar.push({
        id: pr.id, tur: v.tur, mod: v.renk, alfa: !!v.alfa, cift: !!v.cift, doku: d(v.doku), normal: d(v.normal), maske: d(v.maske),
        renk: lin(pr.renk), alt: lin(pr.alt || pr.renk), ic: lin(pr.ic || '#f2efe8'), vurgu: lin(pr.vurgu || '#8a2030'),
        altZ: pr.altZ != null ? pr.altZ : v.altZ != null ? v.altZ : null,
        puruz: pr.puruz || v.puruz || (v.tur === 'sac' ? 0.7 : v.tur === 'sakal' || v.tur === 'kas' ? 0.8 : 0.82), metal: v.metal || 0
      });
    }
    const dosya = path.join(OUT, 'kisi', w.id + '_' + kp.k + '.glb');
    await karakterYaz(cins, parcalar, sil, dosya);
    const morf = Object.assign({}, g.morf);
    for (const [a, x] of Object.entries(IFADE3D[kp.ifade || 'notr'] || {})) morf[a] = (morf[a] || 0) + x * (kp.ifadeGuc ?? 1);
    for (const [a, x] of Object.entries(kp.morf || {})) morf[a] = (morf[a] || 0) + x;
    const katman = {};
    for (const [ad, [renk, guc]] of Object.entries(g.katman || {})) katman[ad] = [renk ? lin(renk) : null, guc];
    kisiler.push({
      ...kp, ad: (w.cast && w.cast[kp.k] && w.cast[kp.k].ad) || kp.k, cins, olcek: g.olcek, morf, glb: dosya,
      deri: { doku: path.join(KOK, 'public/insan/doku', deriB.doku2k || deriB.doku), carpan: ten.map((x, i) => x / Math.max(ort[i], 0.01)), ten, yasli: g.deri.yasli || 0 },
      katman, goz: path.join(KOK, 'public/insan/doku', (B.goz[g.goz] || B.goz.brown).doku), parcalar, gozMerkez: B.beden[cins].gozMerkez
    });
  }
  const tarif = { id: w.id, ad: w.ad, tur: w.tur, renk: w.renk, ...plan, kisiler };
  fs.writeFileSync(path.join(OUT, w.id + '.json'), JSON.stringify(tarif, null, 1));
  console.log('TARİF', w.id, kisiler.map(k => k.k + '(' + k.parcalar.length + ')').join(' '));
}
