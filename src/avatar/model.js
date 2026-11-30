import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { RUJ, FAR } from './faceTex.js';

// Gerçekçi insan modeli (Quaternius Universal Base Characters, CC0; bkz. ASSETS.md).
//
// - Modeller public/models/{yuksek,dusuk}/ altında GLB olarak durur ve GLTFLoader ile yüklenir.
// - Yüz biçimi morph target'larla ayarlanır. Paket morph target içermediği için hedefler yüklemeden sonra
//   modelin kendi geometrisinden üretilir: yuzGen, cene, burun, gozAra, dudak; animasyon için agiz, kirp.
// - Ten rengi ve makyaj (göz, kirpik, eyeliner, far, ruj, allık) modelin UV haritasındaki yüz dokusunun
//   üstüne tuvalle katman olarak çizilir. Yüzdeki noktaların UV'si geometriden bulunur.
// - Kıyafet, ten dokusunun üstüne shader'da bölgelere göre boyanır (üst, alt/etek, ayakkabı, kravat, önlük).
// - Saçlar ayrı GLB'lerdir ve aynı iskelete bağlanır; kaş ve sakal da öyle.

export const SACLAR = {
  uzun: ['sac_long'], kisa: ['sac_simpleparted'], kut: ['sac_buzzedfemale'], topuz: ['sac_simpleparted', 'topuz'],
  cifttopuz: ['sac_buns'], kazinmis: ['sac_buzzed'], atkuyrugu: ['sac_buzzedfemale', 'atkuyrugu']
};
const DOSYALAR = ['kadin', 'erkek', 'sac_long', 'sac_simpleparted', 'sac_buns', 'sac_buzzed', 'sac_buzzedfemale', 'sac_beard', 'kas_female', 'kas_regular'];
export const MORPHLAR = ['yuzGen', 'cene', 'burun', 'gozAra', 'dudak', 'elmacik', 'gozBuyuk', 'kasYuksek', 'yanak'];
// Vücut ayarları (-1..1): boy, kilo, omuz, kalca, gogus
export const VUCUT = ['boy', 'kilo', 'omuz', 'kalca', 'gogus'];

const lib = {}, base = {};
let kaliteYuklu = null, yukleniyor = null;
export const modelKalitesi = () => kaliteYuklu;
export const modelHazir = () => !!(base.kadin && base.erkek);

export function modelleriYukle(kalite) {
  if (kaliteYuklu === kalite && modelHazir()) return Promise.resolve(true);
  const loader = new GLTFLoader(), kok = './models/' + kalite + '/';
  yukleniyor = Promise.all(DOSYALAR.map(n => loader.loadAsync(kok + n + '.glb').then(g => [n, g])))
    .then(list => {
      for (const k in lib) delete lib[k]; for (const k in base) delete base[k];
      for (const [n, g] of list) lib[n] = g;
      hazirla('kadin'); hazirla('erkek'); kaliteYuklu = kalite; return true;
    })
    .catch(e => { console.warn('Modeller yüklenemedi, basit karakterler kullanılacak.', e); return false; });
  return yukleniyor;
}

// ---------------------------------------------------------------- hazırlık

const bul = (root, f) => { let r = null; root.traverse(o => { if (!r && f(o)) r = o; }); return r; };
// renk dokuları sRGB, diğerleri (normal, pürüz) veri
const hamDokuya = m => { if (m.map) m.map.colorSpace = THREE.SRGBColorSpace; for (const k of ['normalMap', 'roughnessMap', 'metalnessMap']) if (m[k]) m[k].colorSpace = THREE.NoColorSpace; };

function hazirla(ad) {
  const g = lib[ad], sahne = g.scene;
  const meshes = []; sahne.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
  const body = meshes.reduce((a, b) => (b.geometry.attributes.position.count > a.geometry.attributes.position.count ? b : a));
  const eyes = meshes.find(m => /eye/i.test(m.material.name));
  const brows = meshes.find(m => m !== body && m !== eyes);
  if (brows) brows.visible = false;           // kaşlar ayrıca, seçime göre takılır
  for (const m of meshes) hamDokuya(m.material);
  // iskeletin bağlanma (bind) pozundaki kemik konumları
  const kemik = {}, inv = new THREE.Matrix4();
  body.skeleton.bones.forEach((b, i) => { inv.copy(body.skeleton.boneInverses[i]).invert(); kemik[b.name] = new THREE.Vector3().setFromMatrixPosition(inv); });
  const L = yuzNoktalari(body.geometry, eyes.geometry);
  morphUret(body.geometry, eyes.geometry, L);
  const uv = uvNoktalari(body.geometry, L);
  base[ad] = { sahne, kemik, L, uv, ortTen: ortalamaTen(body.material.map.image, uv) };
}

function yuzNoktalari(gb, ge) {
  const P = gb.attributes.position, E = ge.attributes.position, v = new THREE.Vector3();
  const gozler = [new THREE.Vector3(), new THREE.Vector3()], say = [0, 0]; let gozZ = -1;
  for (let i = 0; i < E.count; i++) { v.fromBufferAttribute(E, i); const k = v.x > 0 ? 0 : 1; gozler[k].add(v); say[k]++; gozZ = Math.max(gozZ, v.z); }
  gozler[0].divideScalar(say[0]); gozler[1].divideScalar(say[1]);
  const gozY = (gozler[0].y + gozler[1].y) / 2;
  let burun = null;
  for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (Math.abs(v.x) < 0.008 && v.y > gozY - 0.075 && v.y < gozY - 0.015 && (!burun || v.z > burun.z)) burun = v.clone(); }
  const agizY = burun.y - (gozY - burun.y) * 0.75;
  let agizZ = 0;
  for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (Math.abs(v.x) < 0.008 && Math.abs(v.y - agizY) < 0.007) agizZ = Math.max(agizZ, v.z); }
  return { gozL: gozler[0], gozR: gozler[1], gozY, gozZ, burun, agiz: new THREE.Vector3(0, agizY, agizZ), ceneY: agizY - 0.042 };
}

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function morphUret(gb, ge, L) {
  const P = gb.attributes.position, n = P.count, v = new THREE.Vector3();
  const T = {}; for (const k of [...MORPHLAR, 'agiz', 'kirp']) T[k] = new Float32Array(n * 3);
  const set = (k, i, x, y, z) => { T[k][i * 3] = x; T[k][i * 3 + 1] = y; T[k][i * 3 + 2] = z; };
  const gozAraX = Math.abs(L.gozL.x);
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(P, i);
    if (v.y < L.ceneY - 0.06 || Math.abs(v.x) > 0.13) continue;          // yalnızca baş
    const on = ss(-0.02, 0.05, v.z);                                       // yüzün ön tarafı
    const yuzBand = ss(L.ceneY - 0.02, L.ceneY + 0.02, v.y) * (1 - ss(L.gozY + 0.02, L.gozY + 0.06, v.y));
    set('yuzGen', i, v.x * 0.14 * yuzBand * (0.4 + 0.6 * on), 0, 0);
    const alt = ss(L.agiz.y, L.ceneY - 0.005, v.y) * ss(L.ceneY - 0.06, L.ceneY - 0.02, v.y);
    set('cene', i, v.x * 0.22 * alt, -0.01 * alt * on * (1 - ss(0, 0.05, Math.abs(v.x))), 0.004 * alt * on);
    const db = v.distanceTo(L.burun), wb = 1 - ss(0.008, 0.032, db);
    set('burun', i, v.x * 0.25 * wb, 0, 0.012 * wb * on);
    for (const g of [L.gozL, L.gozR]) {
      const d = Math.hypot(v.x - g.x, (v.y - g.y) * 1.2), w = (1 - ss(0.012, 0.03, d)) * on;
      if (w > 0) {
        set('gozAra', i, Math.sign(g.x) * 0.006 * w + T.gozAra[i * 3], 0, 0);
        // göz kırpma: üst kapak aşağı iner ve göz küresinin önüne geçer
        const ust = ss(-0.002, 0.004, v.y - g.y) * (1 - ss(0.011, 0.02, Math.abs(v.x - g.x) * 0.9 + Math.max(0, v.y - g.y) * 0.4));
        if (ust > 0) set('kirp', i, 0, -(v.y - g.y + 0.002) * 0.95 * ust, 0.006 * ust);
      }
    }
    const dx = v.x / 0.03, dy = (v.y - L.agiz.y) / 0.013, wd = (1 - ss(0.6, 1.25, Math.hypot(dx, dy))) * on;
    if (wd > 0) set('dudak', i, 0, (v.y - L.agiz.y) * 0.4 * wd, 0.005 * wd);
    // elmacık kemiği: gözün altında, yanlarda dışarı ve öne
    const ex = Math.abs(v.x), we = (1 - ss(0.012, 0.028, Math.hypot((ex - Math.abs(L.gozL.x) - 0.012) * 1.2, v.y - (L.gozY - 0.03)))) * on;
    if (we > 0) set('elmacik', i, Math.sign(v.x) * 0.005 * we, 0.002 * we, 0.004 * we);
    // yanak dolgunluğu: ağız hizasında yanlar
    const wy = (1 - ss(0.015, 0.035, Math.hypot(ex - 0.045, v.y - (L.agiz.y + 0.008)))) * ss(0.02, 0.035, ex);
    if (wy > 0) set('yanak', i, Math.sign(v.x) * 0.007 * wy, 0, 0.003 * wy);
    // kaş yüksekliği: kaş kemeri yukarı
    const wk = (1 - ss(0.0, 0.016, Math.abs(v.y - (L.gozY + 0.022)))) * (1 - ss(0.035, 0.06, ex)) * on;
    if (wk > 0) set('kasYuksek', i, 0, 0.006 * wk, 0);
    // göz büyüklüğü: göz kapakları göz merkezinden uzaklaşır
    for (const g of [L.gozL, L.gozR]) {
      const dx2 = v.x - g.x, dy2 = v.y - g.y, d = Math.hypot(dx2, dy2 * 1.3), w = (1 - ss(0.008, 0.022, d)) * on;
      if (w > 0 && d > 0.002) set('gozBuyuk', i, dx2 / d * 0.0025 * w, dy2 / d * 0.0025 * w, 0);
    }
    // ağız açma: alt dudak ve çene aşağı
    const wa = ss(L.agiz.y + 0.002, L.agiz.y - 0.006, v.y) * (1 - ss(0.025, 0.055, Math.abs(v.x))) * ss(L.ceneY - 0.05, L.ceneY, v.y) * on;
    if (wa > 0) set('agiz', i, 0, -0.011 * wa, -0.002 * wa);
  }
  gb.morphAttributes.position = Object.keys(T).map(k => { const a = new THREE.Float32BufferAttribute(T[k], 3); a.name = k; return a; });
  gb.morphTargetsRelative = true;
  // göz küreleri de göz aralığıyla kayar
  const E = ge.attributes.position, te = new Float32Array(E.count * 3), tk = new Float32Array(E.count * 3), tb = new Float32Array(E.count * 3);
  for (let i = 0; i < E.count; i++) { te[i * 3] = Math.sign(E.getX(i)) * 0.006; const g = E.getX(i) > 0 ? L.gozL : L.gozR;
    tb[i * 3] = (E.getX(i) - g.x) * 0.12; tb[i * 3 + 1] = (E.getY(i) - g.y) * 0.12; tb[i * 3 + 2] = (E.getZ(i) - g.z) * 0.12; }
  const A = [new THREE.Float32BufferAttribute(te, 3), new THREE.Float32BufferAttribute(tk, 3), new THREE.Float32BufferAttribute(tb, 3)]; A[0].name = 'gozAra'; A[1].name = 'kirp'; A[2].name = 'gozBuyuk';
  ge.morphAttributes.position = A; ge.morphTargetsRelative = true;
  void gozAraX;
}

// Yüzdeki noktaların UV karşılıkları (en yakın ön yüz köşesi) ve UV ölçeği.
function uvNoktalari(gb, L) {
  const P = gb.attributes.position, U = gb.attributes.uv, v = new THREE.Vector3();
  const near = p => { let bi = 0, bd = 1e9; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (v.z < p.z - 0.03) continue; const d = v.distanceToSquared(p); if (d < bd) { bd = d; bi = i; } } return new THREE.Vector2(U.getX(bi), U.getY(bi)); };
  const gL = near(new THREE.Vector3(L.gozL.x, L.gozY, L.gozZ)), gR = near(new THREE.Vector3(L.gozR.x, L.gozY, L.gozZ));
  const agiz = near(L.agiz), burun = near(L.burun);
  const s = gL.distanceTo(gR) / Math.abs(L.gozL.x - L.gozR.x);          // UV birimi / metre
  const sx = Math.sign((gL.x - gR.x) / (L.gozL.x - L.gozR.x));          // +x yönünde u artıyor mu
  return { gL, gR, agiz, burun, s, sx, orta: (gL.x + gR.x) / 2 };
}

function ortalamaTen(img, uv) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.drawImage(img, 0, 0, 64, 64);
  const d = x.getImageData(Math.round(uv.burun.x * 64) - 6, Math.round(uv.burun.y * 64) - 2, 12, 6).data; const s = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; }
  return s.map(t => t / (d.length / 4) / 255);
}

// ---------------------------------------------------------------- dokular

// Dokunun kendi ten rengi bu tona karşılık sayılır; seçilen ten buna göre açılır ya da koyulaşır.
const REF_TEN = [0xe8 / 255, 0xb4 / 255, 0x8e / 255];
const hexRGB = c => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
const css = c => '#' + c.toString(16).padStart(6, '0');

function yuzDokusu(b, o) {
  const img = b.sahne.getObjectByProperty('isSkinnedMesh', true) && bul(b.sahne, m => m.isSkinnedMesh && !/eye|hair/i.test(m.material.name)).material.map.image;
  const W = img.width, H = img.height, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  // ten rengi: dokunun ortalama ten rengini seçilen tene çevir
  const id = x.getImageData(0, 0, W, H), d = id.data, t = hexRGB(o.ten), k = t.map((v, i) => 1 + (v / REF_TEN[i] - 1) * 0.9);
  for (let i = 0; i < d.length; i += 4) { d[i] = Math.min(255, d[i] * k[0]); d[i + 1] = Math.min(255, d[i + 1] * k[1]); d[i + 2] = Math.min(255, d[i + 2] * k[2]); }
  x.putImageData(id, 0, 0);
  const u = b.uv, S = u.s * W, P = (p, dx, dy) => [p.x * W + dx * S * u.sx, p.y * H - dy * S];   // metre cinsinden kaydırma
  const gozler = [[u.gL, Math.sign(b.L.gozL.x)], [u.gR, Math.sign(b.L.gozR.x)]];
  x.lineCap = 'round'; x.lineJoin = 'round';
  // allık
  if (o.allik) for (const [g, s] of gozler) { const [cx, cy] = P(g, s * 0.012, -0.028); const r = 0.017 * S, gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, 'rgba(225,90,100,' + 0.22 * o.allik + ')'); gr.addColorStop(1, 'rgba(225,90,100,0)'); x.fillStyle = gr; x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0, 0, 7); x.fill(); }
  for (const [g, s] of gozler) {
    const [cx, cy] = P(g, 0, 0), rx = 0.0125 * S, ry = 0.006 * S;
    if (FAR[o.far]) { x.globalAlpha = 0.45; const gr = x.createRadialGradient(cx, cy - ry, 0, cx, cy - ry, rx * 1.3); gr.addColorStop(0, FAR[o.far]); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.beginPath(); x.ellipse(cx, cy - ry * 1.2, rx * 1.25, ry * 1.8, 0, 0, 7); x.fill(); x.globalAlpha = 1; }
    x.strokeStyle = 'rgba(25,14,10,.9)';
    if (o.liner) { x.lineWidth = Math.max(1.5, 0.0013 * S); x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
      const sx2 = s * u.sx; x.beginPath(); x.moveTo(cx + sx2 * rx * 0.95, cy - ry * 0.3); x.lineTo(cx + sx2 * rx * 1.45, cy - ry * 1.1); x.stroke(); }
    if (o.kirpik) { x.lineWidth = Math.max(1, 0.0006 * S); x.globalAlpha = 0.85;
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 + 0.8 * i / 8), px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry, l = (0.0016 + 0.0012 * o.kirpik) * S;
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l * 0.6, py + Math.sin(a) * l); x.stroke(); } x.globalAlpha = 1; }
  }
  if (o.ruj) { const [cx, cy] = P(u.agiz, 0, 0); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.75; x.fillStyle = RUJ[o.ruj];
    x.beginPath(); x.ellipse(cx, cy, 0.0205 * S, 0.0085 * S, 0, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; }
  // yaş: alın çizgileri, kaz ayağı, burun-dudak kıvrımı
  if (o.yas > 0.05) {
    x.strokeStyle = 'rgba(90,55,40,' + (0.28 * o.yas) + ')'; x.lineWidth = Math.max(1, 0.0012 * S);
    const orta = { x: (u.gL.x + u.gR.x) / 2, y: (u.gL.y + u.gR.y) / 2 };
    for (let i = 0; i < 3; i++) { const [a1, b1] = P(orta, -0.03, 0.045 + i * 0.009), [a2, b2] = P(orta, 0, 0.049 + i * 0.009), [a3, b3] = P(orta, 0.03, 0.045 + i * 0.009); x.beginPath(); x.moveTo(a1, b1); x.quadraticCurveTo(a2, b2, a3, b3); x.stroke(); }
    for (const [g, s] of gozler) for (let i = -1; i <= 1; i++) { const [a1, b1] = P(g, s * 0.016, i * 0.004), [a2, b2] = P(g, s * 0.024, i * 0.007); x.beginPath(); x.moveTo(a1, b1); x.lineTo(a2, b2); x.stroke(); }
    for (const s of [-1, 1]) { const [a1, b1] = P(u.burun, s * 0.012, 0.0), [a2, b2] = P(u.agiz, s * 0.026, 0.004), [a3, b3] = P(u.agiz, s * 0.028, -0.01); x.lineWidth = Math.max(1.2, 0.0018 * S); x.beginPath(); x.moveTo(a1, b1); x.quadraticCurveTo(a2, b2, a3, b3); x.stroke(); }
  }
  if (o.biyikGolge) { const [cx, cy] = P(u.agiz, 0, 0.01); x.fillStyle = 'rgba(60,40,30,.18)'; x.beginPath(); x.ellipse(cx, cy + 0.02 * S, 0.035 * S, 0.03 * S, 0, 0, 7); x.fill(); }
  const tx = new THREE.CanvasTexture(c); tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return tx;
}

const gozCache = {};
function gozDokusu(img, renk) {
  const key = img.width + ':' + renk; if (gozCache[key]) return gozCache[key];
  const W = img.width, c = document.createElement('canvas'); c.width = c.height = W; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const id = x.getImageData(0, 0, W, W), d = id.data, t = hexRGB(renk), m = W / 2, r = W * 0.105;
  for (let yy = 0; yy < W; yy++) for (let xx = 0; xx < W; xx++) {
    const dd = Math.hypot(xx - m, yy - m); if (dd > r) continue; const i = (yy * W + xx) * 4;
    const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255; if (l < 0.12 || l > 0.85) continue;       // gözbebeği ve parıltı kalsın
    const w = 1 - ss(r * 0.8, r, dd); for (let j = 0; j < 3; j++) d[i + j] = d[i + j] * (1 - w) + Math.min(255, t[j] * 255 * (0.35 + l * 1.6)) * w;
  }
  x.putImageData(id, 0, 0);
  const tx = new THREE.CanvasTexture(c); tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; return (gozCache[key] = tx);
}

// ---------------------------------------------------------------- kıyafet

// Bölge sınırları (bind pozunda, metre). Hem kabuk seçimi hem shader aynı sınırları kullanır.
function sinirlar(b) {
  const k = b.kemik;
  return { boyun: k.neck_01.y, kalca: k.pelvis.y, diz: k.calf_l.y, bilek: k.foot_l.y, el: Math.abs(k.hand_l.x) - 0.035, omuz: Math.abs(k.upperarm_l.x) };
}
// tip 'ust': gövde ve kollar (bilekte biter); 'alt': bacaklar (pantolon)
function bolgede(tip, v, S, pay) {
  const ax = Math.abs(v.x), y = v.y;
  if (tip === 'ust') { if (ax > S.el + pay) return false; if (ax > S.omuz) return true; return y > S.kalca - 0.07 - pay && y < S.boyun - 0.004 + pay; }
  return ax < S.omuz && y < S.kalca - 0.03 + pay && y > S.bilek + 0.035 - pay;
}

// Vücut yüzeyinden kıyafet kabuğu üretir: bölgedeki üçgenler kopyalanır, kaslar silinecek kadar yumuşatılır
// ve vücudun dışında kalacak kadar dışarı itilir. Aynı iskelete bağlı kalır.
const kabukCache = {};
function kabukGeometri(ad, b, body, tip, kalinlik) {
  const key = ad + ':' + tip; if (kabukCache[key]) return kabukCache[key];
  const g = body.geometry, P = g.attributes.position, N = g.attributes.normal, I = g.index.array, S = sinirlar(b), v = new THREE.Vector3();
  // aynı konumdaki köşeleri (UV dikişleri) birleştir
  const kaynak = new Int32Array(P.count), harita = new Map(), tekil = [];
  for (let i = 0; i < P.count; i++) { const k = Math.round(P.getX(i) * 1e4) + ',' + Math.round(P.getY(i) * 1e4) + ',' + Math.round(P.getZ(i) * 1e4); let u = harita.get(k); if (u === undefined) { u = tekil.length; harita.set(k, u); tekil.push(i); } kaynak[i] = u; }
  const ic = new Uint8Array(P.count); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); ic[i] = bolgede(tip, v, S, 0) ? 1 : 0; }
  const tri = []; for (let t = 0; t < I.length; t += 3) if (ic[I[t]] || ic[I[t + 1]] || ic[I[t + 2]]) tri.push(I[t], I[t + 1], I[t + 2]);
  // seçili tekil köşeler, komşuluk
  const secili = new Map(); for (const i of tri) { const u = kaynak[i]; if (!secili.has(u)) secili.set(u, secili.size); }
  const n = secili.size, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), kom = Array.from({ length: n }, () => new Set());
  for (const [u, j] of secili) { const i = tekil[u]; pos[j * 3] = P.getX(i); pos[j * 3 + 1] = P.getY(i); pos[j * 3 + 2] = P.getZ(i); }
  for (let i = 0; i < P.count; i++) { const j = secili.get(kaynak[i]); if (j === undefined) continue; nor[j * 3] += N.getX(i); nor[j * 3 + 1] += N.getY(i); nor[j * 3 + 2] += N.getZ(i); }
  for (let j = 0; j < n; j++) { const l = Math.hypot(nor[j * 3], nor[j * 3 + 1], nor[j * 3 + 2]) || 1; nor[j * 3] /= l; nor[j * 3 + 1] /= l; nor[j * 3 + 2] /= l; }
  for (let t = 0; t < tri.length; t += 3) for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) if (a !== c) kom[secili.get(kaynak[tri[t + a]])].add(secili.get(kaynak[tri[t + c]]));
  // kenar köşeleri (bölgenin dışında kalanlar) sabit: kabuk bileklerde ve belde kısalmasın
  const sabit = new Uint8Array(n); for (const [u, j] of secili) { v.fromBufferAttribute(P, tekil[u]); if (!bolgede(tip, v, S, -0.012)) sabit[j] = 1; }
  const orj = pos.slice(); let cur = pos.slice(), nxt = new Float32Array(n * 3);
  for (let it = 0; it < 45; it++) {
    for (let j = 0; j < n; j++) { if (sabit[j]) { nxt[j * 3] = cur[j * 3]; nxt[j * 3 + 1] = cur[j * 3 + 1]; nxt[j * 3 + 2] = cur[j * 3 + 2]; continue; } let sx = 0, sy = 0, sz = 0; for (const q of kom[j]) { sx += cur[q * 3]; sy += cur[q * 3 + 1]; sz += cur[q * 3 + 2]; } const c = kom[j].size || 1;
      nxt[j * 3] = cur[j * 3] * 0.5 + sx / c * 0.5; nxt[j * 3 + 1] = cur[j * 3 + 1] * 0.5 + sy / c * 0.5; nxt[j * 3 + 2] = cur[j * 3 + 2] * 0.5 + sz / c * 0.5; }
    [cur, nxt] = [nxt, cur];
  }
  // dışarıda kalsın: normal yönündeki uzaklık en az kalınlık kadar olmalı
  for (let j = 0; j < n; j++) { const d = (cur[j * 3] - orj[j * 3]) * nor[j * 3] + (cur[j * 3 + 1] - orj[j * 3 + 1]) * nor[j * 3 + 1] + (cur[j * 3 + 2] - orj[j * 3 + 2]) * nor[j * 3 + 2];
    const ek = Math.max(0, kalinlik - d); for (let a = 0; a < 3; a++) cur[j * 3 + a] += nor[j * 3 + a] * ek; }
  // geometri: her tekil köşe bir kez; deri ağırlıkları kaynak köşeden
  const SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (const [u, j] of secili) { const i = tekil[u]; for (let a = 0; a < 4; a++) { si[j * 4 + a] = SI.getComponent(i, a); sw[j * 4 + a] = SW.getComponent(i, a); } }
  const idx = new Uint32Array(tri.length); for (let t = 0; t < tri.length; t++) idx[t] = secili.get(kaynak[tri[t]]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(cur, 3)); geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  return (kabukCache[key] = geo);
}

// Etek: kalça kemiğine bağlı, aşağı doğru genişleyen eliptik koni.
function etekGeometri(b, body) {
  const S = sinirlar(b), P = body.geometry.attributes.position; let gen = 0;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i), x = Math.abs(P.getX(i)); if (Math.abs(y - (S.kalca - 0.04)) < 0.02 && x < S.omuz) gen = Math.max(gen, x); }
  const ust = S.kalca + 0.02, alt = S.diz - 0.07, pts = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(new THREE.Vector2(gen + 0.012 + t * t * 0.03 + t * 0.045, ust - (ust - alt) * t)); }
  const geo = new THREE.LatheGeometry(pts.reverse(), 40); geo.scale(1, 1, 0.78); geo.translate(0, 0, -0.02);
  return geo;
}

// Kıyafetin renkleri ve ayrıntıları (yaka, gömlek, kravat, önlük) için ortak shader eki.
function kumasShader(mat, U, tip) {
  mat.userData.kiyafet = U;
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vBind;
uniform vec3 uUst, uAlt, uAyak, uGomlek, uKravatR; uniform vec4 uStil, uY; uniform vec2 uX;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
float kumas = 0.0;
{
  float yy = vBind.y, ax = abs(vBind.x), on = step(0.0, vBind.z);
  float boyun = uY.x, kalca = uY.y, diz = uY.z, bilek = uY.w;
  float doku = 1.0;
  ${tip === 'govde' ? `
  // gövde: kabukların altında kalan ten çizilmez; ayakkabı ve (elbisede) çorap boyanır
  bool elde = ax > uX.x, kol = ax > uX.y;
  bool ustte = !elde && ((kol && ax > uX.y + 0.03) || (yy > kalca - 0.04 && yy < boyun - 0.035));
  bool altta = uStil.x < 0.5 && !kol && yy < kalca - 0.06 && yy > bilek + 0.06;
  if (ustte || altta) discard;
  if (yy < bilek + 0.03) { diffuseColor.rgb = uAyak * (0.85 + 0.3 * dot(diffuseColor.rgb, vec3(0.33))); kumas = 1.0; }
  else if (uStil.x > 0.5 && !kol && yy < kalca) { diffuseColor.rgb = mix(diffuseColor.rgb, uAlt * 0.9, 0.5); kumas = 0.5; }
  ` : tip === 'ust' ? `
  vec3 renk = uUst * doku; kumas = 1.0;
  float vYaka = boyun - 0.03 - on * max(0.0, 0.075 - ax) * 1.6;
  if (uStil.w > 0.5 && on > 0.5 && ax < 0.085 && yy > vYaka) renk = uGomlek * doku;
  if (uStil.y > 0.5 && on > 0.5 && ax < 0.011 + 0.006 * (1.0 - smoothstep(kalca + 0.1, boyun - 0.08, yy)) && yy > kalca + 0.06 && yy < boyun - 0.02) renk = uKravatR * doku;
  if (uStil.w > 0.5 && on > 0.5 && ax < 0.004 && yy < vYaka && yy > kalca) renk *= 0.6;          // ceketin önü
  if (uStil.z > 0.5 && on > 0.5 && ax < 0.15 && ax < uX.y && yy < kalca + 0.3) renk = vec3(0.93, 0.91, 0.86) * doku;
  diffuseColor.rgb = renk;
  ` : tip === 'etek' ? `
  diffuseColor.rgb = uUst * doku * (0.9 + 0.1 * sin(atan(vBind.z, vBind.x) * 18.0)); kumas = 1.0;
  if (uStil.z > 0.5 && vBind.z > 0.0 && ax < 0.17) diffuseColor.rgb = vec3(0.93, 0.91, 0.86) * doku;
  ` : `
  diffuseColor.rgb = uAlt * doku; kumas = 1.0;
  if (uStil.z > 0.5 && on > 0.5 && ax < 0.17 && yy > diz + 0.02) diffuseColor.rgb = vec3(0.93, 0.91, 0.86) * doku;
  `}
}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.9, kumas);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, nonPerturbedNormal, kumas));');
  };
  mat.customProgramCacheKey = () => 'kumas-' + tip;
  return mat;
}

function kiyafetGiydir(ad, b, root, body, o) {
  const S = sinirlar(b);
  const U = {
    uUst: { value: new THREE.Color(o.ust) }, uAlt: { value: new THREE.Color(o.alt) }, uAyak: { value: new THREE.Color(o.ayakkabi) },
    uGomlek: { value: new THREE.Color(0xf2efe8) }, uKravatR: { value: new THREE.Color(o.kravatRenk || 0x9a2030) },
    uStil: { value: new THREE.Vector4(o.elbise ? 1 : 0, o.kravat ? 1 : 0, o.onluk ? 1 : 0, o.ceket ? 1 : 0) },
    uY: { value: new THREE.Vector4(S.boyun, S.kalca, S.diz, S.bilek) }, uX: { value: new THREE.Vector2(S.el, S.omuz) }
  };
  kumasShader(body.material, U, 'govde');
  const kumasMat = (tip, ekle) => kumasShader(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, side: ekle ? THREE.DoubleSide : THREE.FrontSide }), U, tip);
  const kabuk = (tip, kal) => { const m = new THREE.SkinnedMesh(kabukGeometri(ad, b, body, tip, kal), kumasMat(tip)); m.bind(body.skeleton, body.bindMatrix); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; body.parent.add(m); return m; };
  kabuk('ust', o.ceket ? 0.016 : 0.01);
  if (!o.elbise) kabuk('alt', 0.009);
  else { const e = new THREE.Mesh(etekGeometri(b, body), kumasMat('etek', true)); e.name = 'etek'; e.castShadow = true; const pel = root.getObjectByName('pelvis'); root.updateMatrixWorld(true); pel.attach(e); }
}

// ---------------------------------------------------------------- iskelet ve poz

const _q = new THREE.Quaternion(), _p = new THREE.Quaternion(), _ax = new THREE.Vector3();
// Kemiği dünya ekseni etrafında döndürür (bind pozuna göre).
function dunyaDondur(bone, ax, aci, bindQ) {
  bone.parent.getWorldQuaternion(_p);
  _ax.copy(ax).applyQuaternion(_p.clone().invert());
  bone.quaternion.copy(_q.setFromAxisAngle(_ax, aci)).multiply(bindQ);
}

function sacEkle(sahne, bones, ad, renk) {
  const g = lib[ad]; if (!g) return [];
  const out = [];
  g.scene.traverse(o => {
    if (!o.isSkinnedMesh) return;
    const m = o.clone(); m.material = o.material.clone(); hamDokuya(m.material);
    m.material.color.setHex(renk); m.material.roughness = 0.75; m.material.side = THREE.DoubleSide;
    const yeni = o.skeleton.bones.map(b => bones[b.name]);
    m.bind(new THREE.Skeleton(yeni, o.skeleton.boneInverses), o.bindMatrix);
    m.castShadow = true; m.frustumCulled = false; sahne.add(m); out.push(m);
  });
  return out;
}

function kemigeTak(bone, obj, dunya) {
  obj.position.copy(dunya); bone.updateWorldMatrix(true, false); bone.attach(obj);
}

// ---------------------------------------------------------------- karakter

function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

// def: karakter tanımı (character.js ile aynı alanlar) + yuz: { yuzGen, cene, burun, gozAra, dudak } (-1..1), anahtar
export function makeHuman(def, ekstra) {
  const ek = def.ek || [];
  const fem = def.fem !== undefined ? def.fem : (ek.includes('topuz') || ek.includes('uzun'));
  const b = base[fem ? 'kadin' : 'erkek'];
  const R = (() => { let s = hash(def.anahtar || def.ad || 'x') || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) >>> 0) % 10000) / 10000; })();
  const root = SkeletonUtils.clone(b.sahne), g = new THREE.Group(); g.add(root);
  const bones = {}; root.traverse(o => { if (o.isBone) bones[o.name] = o; });
  const sac = def.sac, grey = [0xd9d6d0, 0x9a948c, 0xdcd8d2, 0xb9b6b0].includes(sac);
  const TEN = [0xfbe0cc, 0xf1c9a5, 0xe0ac80, 0xc48a5c, 0xe8bc94, 0xd9a47a];
  const o = {
    ten: def.ten || TEN[(R() * TEN.length) | 0], allik: def.allik !== undefined ? def.allik : (fem ? 1 : 0), far: def.far || 0, ruj: def.ruj || 0,
    yas: def.yas !== undefined ? def.yas : ([0xd9d6d0, 0x9a948c, 0xdcd8d2, 0xb9b6b0].includes(def.sac) ? 0.8 : 0),
    liner: !!def.liner, kirpik: def.kirpik !== undefined ? def.kirpik : (fem ? 1 : 0),
    ust: def.renk, alt: def.alt || (fem ? 0x2a2a30 : 0x22222a), ayakkabi: 0x1a1a1e, elbise: def.elbise !== undefined ? def.elbise : (fem && !ek.includes('pantolon')),
    kravat: ek.includes('kravat'), onluk: ek.includes('onluk'), ceket: ek.includes('kravat') || ek.includes('ceket')
  };
  // gövde, gözler
  root.traverse(m => {
    if (!m.isSkinnedMesh) return;
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
    if (/eye/i.test(m.material.name)) { m.material = m.material.clone(); m.material.map = gozDokusu(m.material.map.image, def.goz || [0x5a3a22, 0x2a1a10, 0x4a7a4a, 0x3a6aa0, 0x6a4a2a][(R() * 5) | 0]); m.userData.goz = true; }
    else if (m.visible) { m.material = m.material.clone(); m.material.map = yuzDokusu(b, o); m.userData.govde = true; }
    m.updateMorphTargets && m.updateMorphTargets();
  });
  const govde = bul(root, m => m.userData.govde), gozler = bul(root, m => m.userData.goz);
  kiyafetGiydir(fem ? 'kadin' : 'erkek', b, root, govde, o);
  // yüz biçimi: verilmemişse karaktere özgü (anahtardan) üretilir
  const yuz = Object.assign({}, def.yuz);
  for (const k of MORPHLAR) if (yuz[k] === undefined) yuz[k] = (R() * 2 - 1) * 0.7;
  const morph = (k, v) => { for (const m of [govde, gozler]) { const i = m.morphTargetDictionary && m.morphTargetDictionary[k]; if (i !== undefined) m.morphTargetInfluences[i] = v; } };
  for (const k of MORPHLAR) morph(k, yuz[k]);
  // saç, kaş, sakal
  const sacRenk = sac, kasRenk = grey ? 0x8a8680 : sac;
  const model = def.sacModel || (ek.includes('topuz') ? 'topuz' : ek.includes('uzun') ? 'uzun' : (fem ? 'kut' : 'kisa'));
  const parca = SACLAR[model] || SACLAR.kisa;
  for (const p of parca) if (lib[p]) sacEkle(root, bones, p, sacRenk);
  const kas = def.kas !== undefined ? def.kas : (fem ? 1 : 2);
  sacEkle(root, bones, kas === 2 ? 'kas_regular' : 'kas_female', kasRenk).forEach(m => { m.material.opacity = kas === 0 ? 0.55 : kas === 1 ? 0.8 : 1; m.material.transparent = kas < 2; });
  if (ek.includes('biyik') || def.sakal) sacEkle(root, bones, 'sac_beard', kasRenk);
  // topuz ve at kuyruğu: saç dokulu ek parçalar
  const head = bones.Head, ustY = b.L.gozY + 0.105, sacMat = new THREE.MeshStandardMaterial({ color: sacRenk, roughness: 0.8 });
  if (parca.includes('topuz')) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 14), sacMat); t.scale.set(1, 0.85, 0.9); kemigeTak(head, t, new THREE.Vector3(0, ustY - 0.02, -0.075)); t.castShadow = true; }
  if (parca.includes('atkuyrugu')) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.012, 0.22, 12), sacMat); t.rotation.x = 0.35; kemigeTak(head, t, new THREE.Vector3(0, ustY - 0.12, -0.11)); }
  // aksesuarlar (şapkalar): eski karakterin parçaları küçültülerek başa takılır
  if (ekstra && ekstra.aksesuar) { const a = ekstra.aksesuar; a.scale.setScalar(0.5); kemigeTak(head, a, new THREE.Vector3(0, ustY - 0.115, -0.01)); }
  // vücut oranı: "süper kahraman" oranlarını yumuşat
  const bq = {}; for (const n in bones) bq[n] = bones[n].quaternion.clone();
  // vücut tipi: oyuncu için profilden, öbür karakterler için anahtardan türetilir
  const vu = Object.assign({}, def.vucut);
  for (const k of VUCUT) if (vu[k] === undefined) vu[k] = def.anahtar === 'oyuncu' ? 0 : (R() * 2 - 1) * 0.45;
  const kilo = 1 + vu.kilo * 0.16, omuz = 1 + vu.omuz * 0.1, kalca = 1 + vu.kalca * 0.14, gogus = 1 + vu.gogus * (fem ? 0.14 : 0.07);
  const s3x = (fem ? 0.9 : 0.86) * omuz, s3z = (fem ? 0.88 : 0.86) * gogus;
  bones.spine_01.scale.set(kilo * (1 + (kalca - 1) * 0.6), 1, kilo);
  bones.spine_03.scale.set(s3x, 1, s3z);
  bones.neck_01.scale.set(1 / (kilo * s3x), 1, 1 / (kilo * s3z));          // baş büyümesin
  for (const s of ['l', 'r']) { bones['upperarm_' + s].scale.set(1, 0.84 * kilo, 0.84 * kilo); bones['thigh_' + s].scale.set(1, 0.9 * kilo * kalca, 0.9 * kilo * kalca); }
  const boy = 1 + vu.boy * 0.06; root.scale.setScalar(boy);
  const etek = root.getObjectByName('etek'); if (etek) etek.scale.set(kilo * kalca, 1, kilo * kalca);
  // dinlenme pozu: kollar yanlara iner
  const Z = new THREE.Vector3(0, 0, 1), X = new THREE.Vector3(1, 0, 0);
  const poz = (t, nefes) => {
    for (const [s, sg] of [['l', 1], ['r', -1]]) {
      dunyaDondur(bones['upperarm_' + s], Z, -sg * (1.28 + Math.sin(t * 0.9 + sg) * 0.012), bq['upperarm_' + s]);
      root.updateMatrixWorld(true);
      dunyaDondur(bones['lowerarm_' + s], X, -0.12, bq['lowerarm_' + s]);
    }
    dunyaDondur(bones.spine_03, X, -nefes * 0.012, bq.spine_03);
  };
  poz(0, 0); root.updateMatrixWorld(true);
  // baston / orkide gibi el eşyaları
  if (ek.includes('baston')) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.86, 8), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.5 }));
    const hp = new THREE.Vector3(); bones.hand_r.getWorldPosition(hp); kemigeTak(bones.hand_r, c, new THREE.Vector3(hp.x - 0.02, hp.y - 0.43 + 0.04, hp.z + 0.08)); }
  if (ek.includes('orkide')) { const gr = new THREE.Group(); const sak = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.08, 14), new THREE.MeshStandardMaterial({ color: 0xf4f2ee }));
    gr.add(sak); for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfbf8ff, emissive: 0x202024 })); f.position.set(Math.sin(i * 1.3) * 0.03, 0.14 + i * 0.035, Math.cos(i * 1.3) * 0.02); f.scale.z = 0.4; gr.add(f); }
    const sap = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.22), new THREE.MeshStandardMaterial({ color: 0x3a6a2a })); sap.position.y = 0.14; gr.add(sap);
    const hp = new THREE.Vector3(); bones.hand_l.getWorldPosition(hp); kemigeTak(bones.hand_l, gr, new THREE.Vector3(hp.x - 0.03, hp.y - 0.02, hp.z + 0.12)); }

  // animasyon: nefes, göz kırpma, konuşurken ağız ve baş
  let kirpT = 1 + R() * 3, kirp = 0, agiz = 0;
  const headQ = bq.Head, neckQ = bq.neck_01;
  g.userData.update = (t, dt, talk) => {
    const nefes = Math.sin(t * 1.6 + kirpT);
    poz(t, nefes);
    kirpT -= dt; if (kirpT < 0) { kirp = 1; kirpT = 2.5 + R() * 3.5; }
    const kv = kirp > 0 ? Math.sin(Math.min(1, 1 - kirp) * Math.PI) : 0; kirp = Math.max(0, kirp - dt / 0.16);
    morph('kirp', kv);
    const hedef = talk ? (0.35 + 0.65 * Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3 + 1))) : 0;
    agiz += (hedef - agiz) * Math.min(1, dt * 18); morph('agiz', agiz);
    dunyaDondur(bones.neck_01, X, talk ? Math.sin(t * 2.3) * 0.035 : Math.sin(t * 0.5) * 0.01, neckQ);
    root.updateMatrixWorld(true);
    dunyaDondur(head, new THREE.Vector3(0, 1, 0), Math.sin(t * 0.37 + kirpT) * 0.08, headQ);
  };
  g.userData.morph = morph; g.userData.insan = true; g.userData.head = new THREE.Object3D();
  g.userData.yuzY = b.L.gozY * boy;
  return g;
}
