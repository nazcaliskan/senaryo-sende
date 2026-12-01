import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { RUJ, FAR } from './faceTex.js';

// Gerçekçi insan modeli (Quaternius Universal Base Characters, CC0; bkz. ASSETS.md).
//
// - Modeller public/models/{yuksek,dusuk}/ altında GLB olarak durur ve GLTFLoader ile yüklenir.
// - Yüz biçimi morph target'larla ayarlanır. Paket morph target içermediği için hedefler yüklemeden sonra
//   modelin kendi geometrisinden üretilir: yuzGen, cene, burun, gozAra, dudak...; animasyon için agiz, kirp, gulumse.
//   Saç, kaş ve sakal bu morph'ları en yakın baş köşelerinden devralır (yüz genişleyince saç da genişler).
// - Cilt, ışığı sarmalayan (wrap) ve kırmızıyı daha geniş dağıtan yumuşak bir shading ile çizilir (subsurface taklidi).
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
const ANIM_MORPH = ['agiz', 'kirp', 'gulumse'];
// Saç/kaş/sakala aktarılan morph'lar (göz kırpma aktarılmaz)
const EK_MORPH = [...MORPHLAR, 'agiz', 'gulumse'];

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
  kasYumusat(body.geometry, kemik, ad === 'kadin' ? 0.75 : 1);
  const L = yuzNoktalari(body.geometry, eyes.geometry);
  morphUret(body.geometry, eyes.geometry, L);
  const uv = uvNoktalari(body.geometry, L);
  base[ad] = { sahne, kemik, L, uv, ortTen: ortalamaTen(body.material.map.image, uv), bas: basVerisi(body.geometry, L), geo: body.geometry, ekGeo: new Map(), ortu: {} };
}

// "Süper kahraman" kas hatlarını (karın, göğüs kası, pazı, sırt) yumuşatır: gövde ve uzuvlar Taubin yöntemiyle
// düzleştirilir (hacim korunur, kas kabarıklıkları söner). Baş, eller ve ayaklar olduğu gibi kalır.
// Kıyafet kabukları bu yumuşatılmış gövdeden üretildiği için kıyafetin üstünde kas çizgileri görünmez.
function kasYumusat(geo, k, guc) {
  const P = geo.attributes.position, I = geo.index.array, n = P.count;
  const harita = new Map(), kaynak = new Int32Array(n), tek = [];
  for (let i = 0; i < n; i++) { const key = Math.round(P.getX(i) * 1e4) + ',' + Math.round(P.getY(i) * 1e4) + ',' + Math.round(P.getZ(i) * 1e4); let u = harita.get(key); if (u === undefined) { u = tek.length; harita.set(key, u); tek.push(i); } kaynak[i] = u; }
  const m = tek.length, kom = Array.from({ length: m }, () => new Set());
  for (let t = 0; t < I.length; t += 3) for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) if (a !== c) kom[kaynak[I[t + a]]].add(kaynak[I[t + c]]);
  const kl = kom.map(s => [...s]);
  let cur = new Float32Array(m * 3), nxt = new Float32Array(m * 3); tek.forEach((i, u) => { cur[u * 3] = P.getX(i); cur[u * 3 + 1] = P.getY(i); cur[u * 3 + 2] = P.getZ(i); });
  const orj = cur.slice(), boyun = k.neck_01.y, el = Math.abs(k.hand_l.x) - 0.06, bilek = k.foot_l.y + 0.06;
  const w = new Float32Array(m); for (let u = 0; u < m; u++) { const x = Math.abs(orj[u * 3]), y = orj[u * 3 + 1];
    w[u] = (1 - ss(boyun - 0.06, boyun + 0.01, y)) * (1 - ss(el - 0.08, el, x)) * ss(bilek, bilek + 0.12, y) * guc; }
  for (let it = 0; it < 60; it++) { const f = it % 2 ? -0.53 : 0.5;
    for (let u = 0; u < m; u++) { const L = kl[u], c = L.length; if (!c || !w[u]) { nxt[u * 3] = cur[u * 3]; nxt[u * 3 + 1] = cur[u * 3 + 1]; nxt[u * 3 + 2] = cur[u * 3 + 2]; continue; }
      let sx = 0, sy = 0, sz = 0; for (const q of L) { sx += cur[q * 3]; sy += cur[q * 3 + 1]; sz += cur[q * 3 + 2]; }
      const ff = f * w[u]; nxt[u * 3] = cur[u * 3] + (sx / c - cur[u * 3]) * ff; nxt[u * 3 + 1] = cur[u * 3 + 1] + (sy / c - cur[u * 3 + 1]) * ff; nxt[u * 3 + 2] = cur[u * 3 + 2] + (sz / c - cur[u * 3 + 2]) * ff; }
    [cur, nxt] = [nxt, cur]; }
  for (let i = 0; i < n; i++) { const u = kaynak[i]; P.setXYZ(i, cur[u * 3], cur[u * 3 + 1], cur[u * 3 + 2]); }
  P.needsUpdate = true;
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
  const T = {}; for (const k of [...MORPHLAR, ...ANIM_MORPH]) T[k] = new Float32Array(n * 3);
  const add = (k, i, x, y, z) => { T[k][i * 3] += x; T[k][i * 3 + 1] += y; T[k][i * 3 + 2] += z; };
  const set = (k, i, x, y, z) => { T[k][i * 3] = x; T[k][i * 3 + 1] = y; T[k][i * 3 + 2] = z; };
  const gozAraX = Math.abs(L.gozL.x);
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(P, i);
    if (v.y < L.ceneY - 0.06 || Math.abs(v.x) > 0.13) continue;          // yalnızca baş
    const on = ss(-0.02, 0.05, v.z);                                       // yüzün ön tarafı
    const yuzBand = ss(L.ceneY - 0.02, L.ceneY + 0.02, v.y) * (1 - ss(L.gozY + 0.02, L.gozY + 0.06, v.y));
    set('yuzGen', i, v.x * 0.085 * yuzBand * (0.4 + 0.6 * on), 0, 0);
    const alt = ss(L.agiz.y, L.ceneY - 0.005, v.y) * ss(L.ceneY - 0.06, L.ceneY - 0.02, v.y);
    set('cene', i, v.x * 0.13 * alt, -0.006 * alt * on * (1 - ss(0, 0.05, Math.abs(v.x))), 0.004 * alt * on);
    const db = v.distanceTo(L.burun), wb = 1 - ss(0.008, 0.032, db);
    set('burun', i, v.x * 0.16 * wb, 0, 0.007 * wb * on);
    for (const g of [L.gozL, L.gozR]) {
      const d = Math.hypot(v.x - g.x, (v.y - g.y) * 1.2), w = (1 - ss(0.012, 0.03, d)) * on;
      if (w > 0) {
        set('gozAra', i, Math.sign(g.x) * 0.0035 * w + T.gozAra[i * 3], 0, 0);
        // göz kırpma: üst kapak aşağı iner ve göz küresinin önüne geçer
        const ust = ss(-0.002, 0.004, v.y - g.y) * (1 - ss(0.011, 0.02, Math.abs(v.x - g.x) * 0.9 + Math.max(0, v.y - g.y) * 0.4));
        if (ust > 0) set('kirp', i, 0, -(v.y - g.y + 0.002) * 0.95 * ust, 0.006 * ust);
      }
    }
    const dx = v.x / 0.03, dy = (v.y - L.agiz.y) / 0.013, wd = (1 - ss(0.6, 1.25, Math.hypot(dx, dy))) * on;
    if (wd > 0) set('dudak', i, 0, (v.y - L.agiz.y) * 0.22 * wd, 0.003 * wd);
    // elmacık kemiği: gözün altında, yanlarda dışarı ve öne
    const ex = Math.abs(v.x), we = (1 - ss(0.012, 0.028, Math.hypot((ex - Math.abs(L.gozL.x) - 0.012) * 1.2, v.y - (L.gozY - 0.03)))) * on;
    if (we > 0) set('elmacik', i, Math.sign(v.x) * 0.0035 * we, 0.0015 * we, 0.003 * we);
    // yanak dolgunluğu: ağız hizasında yanlar
    const wy = (1 - ss(0.015, 0.035, Math.hypot(ex - 0.045, v.y - (L.agiz.y + 0.008)))) * ss(0.02, 0.035, ex);
    if (wy > 0) set('yanak', i, Math.sign(v.x) * 0.0045 * wy, 0, 0.002 * wy);
    // kaş yüksekliği: kaş kemeri yukarı
    const wk = (1 - ss(0.0, 0.016, Math.abs(v.y - (L.gozY + 0.022)))) * (1 - ss(0.035, 0.06, ex)) * on;
    if (wk > 0) set('kasYuksek', i, 0, 0.004 * wk, 0);
    // göz büyüklüğü: göz kapakları göz merkezinden uzaklaşır
    for (const g of [L.gozL, L.gozR]) {
      const dx2 = v.x - g.x, dy2 = v.y - g.y, d = Math.hypot(dx2, dy2 * 1.3), w = (1 - ss(0.008, 0.022, d)) * on;
      if (w > 0 && d > 0.002) set('gozBuyuk', i, dx2 / d * 0.0016 * w, dy2 / d * 0.0016 * w, 0);
    }
    // ağız açma: alt dudak ve çene aşağı
    const wa = ss(L.agiz.y + 0.002, L.agiz.y - 0.006, v.y) * (1 - ss(0.025, 0.055, Math.abs(v.x))) * ss(L.ceneY - 0.05, L.ceneY, v.y) * on;
    if (wa > 0) set('agiz', i, 0, -0.008 * wa, -0.0015 * wa);
    // gülümseme: ağız köşeleri yukarı ve dışarı, yanaklar hafifçe kalkar
    const wc = (1 - ss(0.004, 0.017, Math.hypot(ex - 0.021, (v.y - L.agiz.y) * 1.2))) * on;
    if (wc > 0) add('gulumse', i, Math.sign(v.x) * 0.0016 * wc, 0.0026 * wc, -0.0012 * wc);
    const wch = (1 - ss(0.008, 0.024, Math.hypot(ex - 0.036, v.y - (L.agiz.y + 0.02)))) * on;
    if (wch > 0) add('gulumse', i, Math.sign(v.x) * 0.0006 * wch, 0.0016 * wch, 0.0016 * wch);
  }
  gb.morphAttributes.position = Object.keys(T).map(k => { const a = new THREE.Float32BufferAttribute(T[k], 3); a.name = k; return a; });
  gb.morphTargetsRelative = true;
  // göz küreleri de göz aralığıyla kayar
  const E = ge.attributes.position, te = new Float32Array(E.count * 3), tk = new Float32Array(E.count * 3), tb = new Float32Array(E.count * 3);
  for (let i = 0; i < E.count; i++) { te[i * 3] = Math.sign(E.getX(i)) * 0.0035; const g = E.getX(i) > 0 ? L.gozL : L.gozR;
    tb[i * 3] = (E.getX(i) - g.x) * 0.07; tb[i * 3 + 1] = (E.getY(i) - g.y) * 0.07; tb[i * 3 + 2] = (E.getZ(i) - g.z) * 0.07; }
  const A = [new THREE.Float32BufferAttribute(te, 3), new THREE.Float32BufferAttribute(tk, 3), new THREE.Float32BufferAttribute(tb, 3)]; A[0].name = 'gozAra'; A[1].name = 'kirp'; A[2].name = 'gozBuyuk';
  ge.morphAttributes.position = A; ge.morphTargetsRelative = true;
  void gozAraX;
}

// Baş köşeleri ve morph kaymaları: saç, kaş ve sakala aktarmak ve saç altını boyamak için.
function basVerisi(gb, L) {
  const P = gb.attributes.position, idx = [];
  for (let i = 0; i < P.count; i++) if (P.getY(i) > L.ceneY - 0.07) idx.push(i);
  const pos = new Float32Array(idx.length * 3); idx.forEach((i, j) => { pos[j * 3] = P.getX(i); pos[j * 3 + 1] = P.getY(i); pos[j * 3 + 2] = P.getZ(i); });
  const del = {}; for (const a of gb.morphAttributes.position) if (EK_MORPH.includes(a.name)) { const d = new Float32Array(idx.length * 3); idx.forEach((i, j) => { d[j * 3] = a.getX(i); d[j * 3 + 1] = a.getY(i); d[j * 3 + 2] = a.getZ(i); }); del[a.name] = d; }
  const jOf = new Int32Array(P.count).fill(-1); idx.forEach((i, j) => { jOf[i] = j; });
  return { idx, pos, del, jOf };
}
// En yakın 4 baş köşesi (ters uzaklık ağırlıklı). Dönüş: [indeksler, ağırlıklar, en kısa uzaklık]
function yakinlar(bas, x, y, z) {
  const n = bas.idx.length, bi = [-1, -1, -1, -1], bd = [1e9, 1e9, 1e9, 1e9], p = bas.pos;
  for (let j = 0; j < n; j++) { const dx = p[j * 3] - x, dy = p[j * 3 + 1] - y, dz = p[j * 3 + 2] - z, d = dx * dx + dy * dy + dz * dz;
    if (d < bd[3]) { let k = 3; while (k > 0 && bd[k - 1] > d) { bd[k] = bd[k - 1]; bi[k] = bi[k - 1]; k--; } bd[k] = d; bi[k] = j; } }
  const w = bd.map(d => 1 / (Math.sqrt(d) + 0.002)), s = w.reduce((a, b) => a + b, 0);
  return [bi, w.map(v => v / s), Math.sqrt(bd[0])];
}
// Saç/kaş/sakal geometrisinin, bu tabana göre morph'lu kopyası (bir kez hesaplanır).
function ekGeometri(b, geo) {
  if (b.ekGeo.has(geo)) return b.ekGeo.get(geo);
  const P = geo.attributes.position, n = P.count, A = {};
  for (const k in b.bas.del) A[k] = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const [bi, w, dmin] = yakinlar(b.bas, P.getX(i), P.getY(i), P.getZ(i)), f = 1 - ss(0.025, 0.07, dmin);
    if (f <= 0) continue;
    for (const k in A) { const d = b.bas.del[k]; for (let a = 0; a < 3; a++) { let t = 0; for (let q = 0; q < 4; q++) t += d[bi[q] * 3 + a] * w[q]; A[k][i * 3 + a] = t * f; } }
  }
  const g = geo.clone();
  g.morphAttributes.position = Object.keys(A).map(k => { const a = new THREE.Float32BufferAttribute(A[k], 3); a.name = k; return a; });
  g.morphTargetsRelative = true;
  b.ekGeo.set(geo, g); return g;
}
// Saçın örttüğü baş köşeleri (0..1): saç altındaki derinin saç rengine boyanması için.
function sacOrtusu(b, adlar) {
  const key = adlar.join('+'); if (b.ortu[key]) return b.ortu[key];
  const pts = []; for (const ad of adlar) { const g = lib[ad]; if (!g) continue; g.scene.traverse(o => { if (o.isSkinnedMesh) { const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) pts.push(P.getX(i), P.getY(i), P.getZ(i)); } }); }
  const bas = b.bas, n = bas.idx.length, ortu = new Float32Array(n), m = pts.length / 3;
  for (let j = 0; j < n; j++) { const x = bas.pos[j * 3], y = bas.pos[j * 3 + 1], z = bas.pos[j * 3 + 2]; if (y < b.L.gozY - 0.01) continue;
    let bd = 1e9; for (let i = 0; i < m; i++) { const dx = pts[i * 3] - x, dy = pts[i * 3 + 1] - y, dz = pts[i * 3 + 2] - z, d = dx * dx + dy * dy + dz * dz; if (d < bd) bd = d; }
    // alın ve şakaklarda yalnızca saç çizgisinin üstü (perçem alnın önünden geçse de alın boyanmaz)
    const yuzde = z > 0.02 ? ss(b.L.gozY + 0.04, b.L.gozY + 0.07, y) : ss(b.L.gozY - 0.0, b.L.gozY + 0.03, y);
    const tepe = ss(b.L.gozY + 0.09, b.L.gozY + 0.115, y);          // kafa tepesi her saç modelinde örtülü
    const d0 = z > 0.03 && y < b.L.gozY + 0.085 ? 0.002 : 0.005;
    ortu[j] = Math.max(tepe, (1 - ss(d0, d0 * 2.5, Math.sqrt(bd))) * yuzde); }
  return (b.ortu[key] = ortu);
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

const hexRGB = c => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
const lum = c => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;

function yuzDokusu(b, o) {
  const img = bul(b.sahne, m => m.isSkinnedMesh && !/eye|hair/i.test(m.material.name)).material.map.image;
  const W = img.width, H = img.height, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  // ten rengi: dokunun yüzdeki ortalama tonu (burun çevresi) seçilen tene eşlenir. Doku turuncuya çalan koyu bir
  // tendir; önce kısmen kendi parlaklığına göre nötrlenir (ayrıntı kalır, renk sapması gider), sonra tene çarpılır.
  const id = x.getImageData(0, 0, W, H), d = id.data, t = hexRGB(o.ten), ref = b.ortTen, lr = lum(ref);
  const k = t.map((v, i) => v / ref[i] * 0.88), NOTR = 0.4;          // 0.88: gerçek ten yansıtması seçilen renkten biraz koyudur
  for (let i = 0; i < d.length; i += 4) {
    const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / lr;
    for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, (d[i + j] * (1 - NOTR) + ref[j] * l * NOTR) * k[j]);
  }
  x.putImageData(id, 0, 0);
  // saç altı: saçın örttüğü deri saç rengine boyanır (saç arasından kel kafa görünmesin, saç çizgisi yumuşak olsun)
  if (o.sacParca && o.sacParca.length) {
    const ortu = sacOrtusu(b, o.sacParca), G = b.bas, I = b.geo.index.array, U = b.geo.attributes.uv;
    const kat = document.createElement('canvas'); kat.width = W; kat.height = H; const kx = kat.getContext('2d');
    const sr = hexRGB(o.sacRenk); kx.fillStyle = 'rgb(' + sr.map(v => Math.round(v * 255 * 0.42 + 6)).join(',') + ')';
    for (let q = 0; q < I.length; q += 3) {
      const ja = G.jOf[I[q]], jb = G.jOf[I[q + 1]], jc = G.jOf[I[q + 2]]; if (ja < 0 || jb < 0 || jc < 0) continue;
      const a = (ortu[ja] + ortu[jb] + ortu[jc]) / 3; if (a < 0.02) continue;
      kx.globalAlpha = Math.min(1, a * 1.1); kx.beginPath();
      kx.moveTo(U.getX(I[q]) * W, U.getY(I[q]) * H); kx.lineTo(U.getX(I[q + 1]) * W, U.getY(I[q + 1]) * H); kx.lineTo(U.getX(I[q + 2]) * W, U.getY(I[q + 2]) * H);
      kx.closePath(); kx.fill(); kx.lineWidth = 1.5; kx.strokeStyle = kx.fillStyle; kx.stroke();
    }
    x.save(); x.filter = 'blur(' + Math.max(1, W / 400) + 'px)'; x.drawImage(kat, 0, 0); x.restore();
  }
  const u = b.uv, S = u.s * W, P = (p, dx, dy) => [p.x * W + dx * S * u.sx, p.y * H - dy * S];   // metre cinsinden kaydırma
  const gozler = [[u.gL, Math.sign(b.L.gozL.x)], [u.gR, Math.sign(b.L.gozR.x)]];
  x.lineCap = 'round'; x.lineJoin = 'round';
  // dokuda göz çevresi koyu kahve/kırmızı boyalı ("rakun" gibi sert bakış): tene doğru açılır
  const tenCss = a => 'rgba(' + t.map(v => Math.round(Math.min(255, v * 255 * 0.86))).join(',') + ',' + a + ')';
  for (const [g] of gozler) { const [cx, cy] = P(g, 0, 0.001), r = 0.022 * S, gr = x.createRadialGradient(cx, cy, r * 0.3, cx, cy, r);
    gr.addColorStop(0, tenCss(0.5)); gr.addColorStop(1, tenCss(0)); x.save(); x.translate(cx, cy); x.scale(1, 0.75); x.translate(-cx, -cy); x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.restore(); }
  // allık
  if (o.allik) for (const [g, s] of gozler) { const [cx, cy] = P(g, s * 0.012, -0.028); const r = 0.017 * S, gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, 'rgba(225,95,105,' + 0.16 * o.allik + ')'); gr.addColorStop(0.6, 'rgba(225,95,105,' + 0.07 * o.allik + ')'); gr.addColorStop(1, 'rgba(225,95,105,0)'); x.fillStyle = gr; x.beginPath(); x.ellipse(cx, cy, r, r * 0.75, 0, 0, 7); x.fill(); }
  for (const [g, s] of gozler) {
    const [cx, cy] = P(g, 0, -0.0008), rx = 0.0118 * S, ry = 0.0046 * S;
    if (FAR[o.far]) { x.globalAlpha = 0.45; const gr = x.createRadialGradient(cx, cy - ry, 0, cx, cy - ry, rx * 1.3); gr.addColorStop(0, FAR[o.far]); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.beginPath(); x.ellipse(cx, cy - ry * 1.2, rx * 1.25, ry * 1.8, 0, 0, 7); x.fill(); x.globalAlpha = 1; }
    x.strokeStyle = 'rgba(25,14,10,.9)';
    if (o.liner) { x.lineWidth = Math.max(1.5, 0.0013 * S); x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
      const sx2 = s * u.sx; x.beginPath(); x.moveTo(cx + sx2 * rx * 0.95, cy - ry * 0.3); x.lineTo(cx + sx2 * rx * 1.45, cy - ry * 1.1); x.stroke(); }
    if (o.kirpik) { x.lineWidth = Math.max(1, 0.0006 * S); x.globalAlpha = 0.85;
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 + 0.8 * i / 8), px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry, l = (0.0011 + 0.0009 * o.kirpik) * S;
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l * 0.6, py + Math.sin(a) * l); x.stroke(); } x.globalAlpha = 1; }
  }
  // dudaklara doğal pembe ton; gözaltına çok hafif gölge, burun ucuna ve yanaklara sıcaklık
  { const [cx, cy] = P(u.agiz, 0, 0), gr = x.createRadialGradient(cx, cy, 0, cx, cy, 0.022 * S);
    gr.addColorStop(0, 'rgba(200,80,90,' + (o.erkek ? 0.12 : 0.2) + ')'); gr.addColorStop(1, 'rgba(200,80,90,0)');
    x.save(); x.translate(cx, cy); x.scale(1, 0.45); x.translate(-cx, -cy); x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, 0.022 * S, 0, 7); x.fill(); x.restore();
    const [nx, ny] = P(u.burun, 0, 0), gn = x.createRadialGradient(nx, ny, 0, nx, ny, 0.012 * S); gn.addColorStop(0, 'rgba(210,90,80,.10)'); gn.addColorStop(1, 'rgba(210,90,80,0)');
    x.fillStyle = gn; x.beginPath(); x.arc(nx, ny, 0.012 * S, 0, 7); x.fill(); }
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
  // göz akı daha temiz ve parlak; irisin çevresine ince koyu halka (limbus) gözü canlı gösterir
  for (let yy = 0; yy < W; yy++) for (let xx = 0; xx < W; xx++) {
    const dd = Math.hypot(xx - m, yy - m), i = (yy * W + xx) * 4;
    if (dd > r * 0.9 && dd < r * 1.25) { const w = 1 - Math.abs(dd - r * 1.03) / (r * 0.2); if (w > 0) for (let j = 0; j < 3; j++) d[i + j] *= 1 - 0.45 * w; }
    else if (dd >= r * 1.25 && dd < W * 0.32) {
      const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
      if (mx > 120 && mx - mn < 60) { const w = 0.55 * ss(120, 170, mx); d[i] += (246 - d[i]) * w; d[i + 1] += (242 - d[i + 1]) * w; d[i + 2] += (236 - d[i + 2]) * w; }
    }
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
  if (tip === 'ust') { if (ax > S.el + pay) return false; if (ax > S.omuz) return true; return y > S.kalca - 0.045 - pay && (y < S.boyun - 0.004 + pay || (ax > 0.07 - pay && y < S.boyun + 0.04)); }   // trapez kası boyun kemiğinden yüksekte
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
  if (tip === 'ust') dokumSark(cur, n, kom, S, ad === 'kadin');
  // geometri: her tekil köşe bir kez; deri ağırlıkları kaynak köşeden
  const SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  // ağırlıklar, kabuk köşesinin yumuşatmadan sonra üstünde durduğu en yakın gövde köşesinden alınır: köşenin kendi
  // eski ağırlıkları kullanılırsa kollar inince kabuk omuzda deri altına kayar (ten kıyafetin üstüne çıkar)
  const tp = new Float32Array(tekil.length * 3); tekil.forEach((i, u) => { tp[u * 3] = P.getX(i); tp[u * 3 + 1] = P.getY(i); tp[u * 3 + 2] = P.getZ(i); });
  for (const [u, j] of secili) {
    const x = cur[j * 3], y = cur[j * 3 + 1], z = cur[j * 3 + 2]; let bi = u, bd = 1e9;
    for (let q = 0; q < tekil.length; q++) { const dx = tp[q * 3] - x, dy = tp[q * 3 + 1] - y, dz = tp[q * 3 + 2] - z, d = dx * dx + dy * dy + dz * dz; if (d < bd) { bd = d; bi = q; } }
    const i = tekil[bi]; for (let a = 0; a < 4; a++) { si[j * 4 + a] = SI.getComponent(i, a); sw[j * 4 + a] = SW.getComponent(i, a); } }
  const idx = new Uint32Array(tri.length); for (let t = 0; t < tri.length; t++) idx[t] = secili.get(kaynak[tri[t]]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(cur, 3)); geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  return (kabukCache[key] = geo);
}

// Kumaş, vücudun her kıvrımına yapışmaz: göğüs arası köprülenir, kumaş göğüsten ve karından aşağı sarkar.
// (Kas ve göğüs hatlarının kıyafetin üstünden "boyalı" gibi görünmesini önler.)
function dokumSark(cur, n, kom, S, fem) {
  const ofs = new Float32Array(n), ust = S.boyun - 0.05, alt = S.kalca - 0.08, BIN = 0.012;
  const on = []; for (let j = 0; j < n; j++) { const x = cur[j * 3], y = cur[j * 3 + 1], z = cur[j * 3 + 2]; if (z > 0 && y < ust && y > alt && Math.abs(x) < S.omuz - 0.02) on.push(j); }
  // göğüs ve göğüs kasları kumaşın altında daha az çıkıntılı görünür: orta hattın önündeki taşma kısılır
  const orta = new Map();
  for (const j of on) { if (Math.abs(cur[j * 3]) > 0.015) continue; const r = Math.round(cur[j * 3 + 1] / BIN); orta.set(r, Math.max(orta.has(r) ? orta.get(r) : -1, cur[j * 3 + 2])); }
  for (const j of on) { const y = cur[j * 3 + 1], zc = orta.get(Math.round(y / BIN)); if (zc === undefined) continue;
    const w = ss(S.boyun - 0.32, S.boyun - 0.22, y) * (1 - ss(S.boyun - 0.1, S.boyun - 0.05, y)), fazla = cur[j * 3 + 2] - zc;
    if (fazla > 0) cur[j * 3 + 2] -= fazla * w * (fem ? 0.42 : 0.45); }
  // göğüs arası: her yükseklik satırında sol ve sağ tepe arasındaki çukur doldurulur
  const satir = new Map();
  for (const j of on) { const r = Math.round(cur[j * 3 + 1] / BIN), x = cur[j * 3], z = cur[j * 3 + 2]; let o = satir.get(r); if (!o) satir.set(r, o = { L: -1, R: -1, xL: 0, xR: 0 });
    if (x > 0.015 && z > o.L) { o.L = z; o.xL = x; } if (x < -0.015 && z > o.R) { o.R = z; o.xR = x; } }
  for (const j of on) { const o = satir.get(Math.round(cur[j * 3 + 1] / BIN)), x = cur[j * 3]; if (!o || o.L < 0 || o.R < 0 || x > o.xL || x < o.xR) continue;
    ofs[j] = Math.max(0, Math.min(o.L, o.R) - (fem ? 0.006 : 0.004) - cur[j * 3 + 2]); }
  // aşağı sarkma: üstteki çıkıntılardan eğimle inen yüzeyin altında kalan köşeler öne alınır
  const egim = fem ? 0.28 : 0.6, sut = new Map();
  on.sort((a, b) => cur[b * 3 + 1] - cur[a * 3 + 1]);
  for (const j of on) { const c = Math.round(cur[j * 3] / BIN), y = cur[j * 3 + 1], z = cur[j * 3 + 2] + ofs[j];
    const m = sut.has(c) ? sut.get(c) : -1e9, hedef = m + egim * y; if (hedef > z) ofs[j] += hedef - z;
    sut.set(c, Math.max(m, cur[j * 3 + 2] + ofs[j] - egim * y)); }
  // kaymaları komşularla yumuşat (kutu kutu görünmesin)
  let a = ofs, b2 = new Float32Array(n);
  for (let it = 0; it < 8; it++) { for (let j = 0; j < n; j++) { let t = a[j], c = 1; for (const q of kom[j]) { t += a[q]; c++; } b2[j] = it < 3 ? Math.max(a[j], t / c) : t / c; } [a, b2] = [b2, a]; }
  for (let j = 0; j < n; j++) cur[j * 3 + 2] += a[j];
}

// Etek: kalça kemiğine bağlı, aşağı doğru genişleyen eliptik koni.
function etekGeometri(b, body) {
  // etek üstü kalçayı (önden ve yandan) tamamen örtecek genişlikte başlar, A biçiminde açılır
  const S = sinirlar(b), P = body.geometry.attributes.position; let gen = 0, on = -1, arka = 1;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i), x = Math.abs(P.getX(i)), z = P.getZ(i); if (y > S.kalca - 0.14 && y < S.kalca + 0.02 && x < 0.35) { gen = Math.max(gen, x); on = Math.max(on, z); arka = Math.min(arka, z); } }
  const derin = (on - arka) / 2, zc = (on + arka) / 2;
  const ust = S.kalca + 0.02, alt = S.diz - 0.09, pts = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new THREE.Vector2(gen + 0.02 + t * 0.07 + t * t * 0.02, ust - (ust - alt) * t)); }
  const geo = new THREE.LatheGeometry(pts.reverse(), 48); geo.scale(1, 1, (derin + 0.02) / (gen + 0.02)); geo.translate(0, 0, zc);
  return geo;
}

// Cilt: ışık, gölgeye doğru sarmalanır ve kırmızı kanal daha geniş dağılır (deri altı saçılmanın ucuz taklidi).
// Sert "plastik" geçişler yerine yumuşak, sıcak bir gölge sınırı verir. gCilt kıyafet boyanan yerlerde 0'dır.
const CILT_ISIK = THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );', `
  vec3 sarW = vec3(0.55, 0.28, 0.2);
  vec3 sar = clamp((vec3(dot(geometryNormal, directLight.direction)) + sarW) / (1.0 + sarW), 0.0, 1.0);
  vec3 irrC = mix(irradiance, sar * sar * directLight.color, gCilt);
  reflectedLight.directDiffuse += irrC * diffuseBRDF * ( 1.0 - F );`);

// Kıyafetin renkleri ve ayrıntıları (yaka, gömlek, kravat, önlük) için ortak shader eki.
function kumasShader(mat, U, tip) {
  mat.userData.kiyafet = U;
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = position;');
    if (tip === 'govde') sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_pars_fragment>', CILT_ISIK);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
float gCilt = 0.0;
varying vec3 vBind;
uniform vec3 uUst, uAlt, uAyak, uGomlek, uKravatR; uniform vec4 uStil, uY; uniform vec2 uX; uniform float uYaka, uBoyunZ;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
float kumas = 0.0;
{
  float yy = vBind.y, ax = abs(vBind.x), on = step(0.0, vBind.z);
  float boyun = uY.x, kalca = uY.y, diz = uY.z, bilek = uY.w;
  float doku = 1.0;
  // yaka çizgisi: düz ve yumuşak (kabuk üçgenlerinin tırtıklı kenarı görünmesin); kadında önde hafif oval yaka
  float yaka = boyun - 0.03 - smoothstep(0.0, 0.05, vBind.z - uBoyunZ) * uYaka * max(0.0, 0.08 - ax);
  float boyunR = length(vec2(vBind.x, vBind.z - (uBoyunZ + (yy - boyun) * 0.39)));
  bool yakaUstu = yy > boyun + 0.045 || (boyunR < 0.072 && yy > yaka) || (ax < 0.07 && yy > boyun - 0.006);
  ${tip === 'govde' ? `
  // gövde: kabukların altında kalan ten çizilmez; ayakkabı ve (elbisede) çorap boyanır
  bool elde = ax > uX.x, kol = ax > uX.y;
  bool ustte = !elde && ((kol && ax > uX.y + 0.03) || (yy > kalca - 0.04 && yy < (boyunR < 0.085 ? min(yaka - 0.06, boyun - 0.035) : ax > 0.078 ? boyun + 0.035 : boyun - 0.012)));
  bool altta = uStil.x < 0.5 && !kol && yy < kalca - 0.06 && yy > bilek + 0.06;
  if (ustte || altta) discard;
  if (yy < bilek + 0.03) { diffuseColor.rgb = uAyak * (0.85 + 0.3 * dot(diffuseColor.rgb, vec3(0.33))); kumas = 1.0; }
  else if (uStil.x > 0.5 && !kol && yy < kalca) { diffuseColor.rgb = mix(diffuseColor.rgb, uAlt * 0.9, 0.5); kumas = 0.5; }
  ` : tip === 'ust' ? `
  if ((ax <= uX.y + 0.03 && yakaUstu) || ax > uX.x + 0.003) discard;
  if (ax <= uX.y && yy < kalca - (uStil.x > 0.5 ? 0.01 : 0.04)) discard;                     // düz etek/gömlek ucu
  vec3 renk = uUst * doku; kumas = 1.0;
  renk *= 1.0 - 0.12 * smoothstep(0.008, 0.0, yaka - yy) * step(boyunR, 0.08);      // yaka kenarı (ribana)
  renk *= 1.0 - 0.12 * smoothstep(0.012, 0.0, uX.x - ax);                                // manşet
  float vYaka = boyun - 0.03 - on * max(0.0, 0.075 - ax) * 1.6;
  if (uStil.w > 0.5 && on > 0.5 && ax < 0.085 && yy > vYaka) renk = uGomlek * doku;
  if (uStil.y > 0.5 && on > 0.5 && ax < 0.011 + 0.006 * (1.0 - smoothstep(kalca + 0.1, boyun - 0.08, yy)) && yy > kalca + 0.06 && yy < boyun - 0.02) renk = uKravatR * doku;
  if (uStil.w > 0.5 && on > 0.5 && ax < 0.004 && yy < vYaka && yy > kalca) renk *= 0.6;          // ceketin önü
  if (uStil.z > 0.5 && on > 0.5 && ax < 0.15 && ax < uX.y && yy < kalca + 0.3) renk = vec3(0.93, 0.91, 0.86) * doku;
  diffuseColor.rgb = renk;
  ` : tip === 'etek' ? `
  diffuseColor.rgb = uUst * doku * (0.94 + 0.06 * sin(atan(vBind.z, vBind.x) * 14.0)); kumas = 1.0;
  if (uStil.z > 0.5 && vBind.z > 0.0 && ax < 0.17) diffuseColor.rgb = vec3(0.93, 0.91, 0.86) * doku;
  ` : `
  diffuseColor.rgb = uAlt * doku; kumas = 1.0;
  if (uStil.z > 0.5 && on > 0.5 && ax < 0.17 && yy > diz + 0.02) diffuseColor.rgb = vec3(0.93, 0.91, 0.86) * doku;
  `}
}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.9, kumas);' + (tip === 'govde' ? '\ngCilt = 1.0 - kumas;' : ''))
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
    uY: { value: new THREE.Vector4(S.boyun, S.kalca, S.diz, S.bilek) }, uX: { value: new THREE.Vector2(S.el, S.omuz) }, uYaka: { value: o.erkek ? 0 : 0.6 }, uBoyunZ: { value: b.kemik.neck_01.z }
  };
  kumasShader(body.material, U, 'govde');
  const kumasMat = (tip, ekle) => kumasShader(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, side: ekle ? THREE.DoubleSide : THREE.FrontSide }), U, tip);
  const kabuk = (tip, kal) => { const m = new THREE.SkinnedMesh(kabukGeometri(ad, b, body, tip, kal), kumasMat(tip)); m.bind(body.skeleton, body.bindMatrix); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; body.parent.add(m); return m; };
  kabuk('ust', o.ceket ? 0.016 : 0.01);
  if (!o.elbise) kabuk('alt', 0.009);
  else { const e = new THREE.Mesh(etekGeometri(b, body), kumasMat('etek', true)); e.name = 'etek'; e.castShadow = true; const pel = root.getObjectByName('pelvis'); root.updateMatrixWorld(true); pel.attach(e); }
}

// ---------------------------------------------------------------- iskelet ve poz

const _q = new THREE.Quaternion(), _p = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _ax = new THREE.Vector3();
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
// Kemiği dünya ekseni etrafında döndürür (bind pozuna göre).
function dunyaDondur(bone, ax, aci, bindQ) {
  bone.parent.getWorldQuaternion(_p);
  _ax.copy(ax).applyQuaternion(_p.clone().invert());
  bone.quaternion.copy(_q.setFromAxisAngle(_ax, aci)).multiply(bindQ);
}
// Dünya uzayındaki bir dönüşü (qW) kemiğin devraldığı yönün üstüne uygular.
function dunyaQ(bone, qW, bindQ) {
  bone.parent.getWorldQuaternion(_p);
  bone.quaternion.copy(_p).invert().multiply(qW).multiply(_p).multiply(bindQ);
}
// Eksen-açı çiftlerinden dünya dönüşü: dq([ax, a], [ax2, a2]...) = ilk verilen en son uygulanır
function dq(...l) { const q = new THREE.Quaternion(); for (const [ax, a] of l) q.multiply(_q2.setFromAxisAngle(ax, a)); return q; }

function sacEkle(sahne, b, bones, ad, renk, parlak) {
  const g = lib[ad]; if (!g) return [];
  const out = [], c = new THREE.Color(renk), acik = c.clone().lerp(new THREE.Color(0xffffff), 0.35);
  g.scene.traverse(o => {
    if (!o.isSkinnedMesh) return;
    const m = o.clone(), om = o.material;
    m.geometry = ekGeometri(b, o.geometry);
    // saç: dokudaki gri tutamlar rengi karartmasın diye renk biraz yükseltilir; ipeksi parlaklık (sheen) eklenir
    m.material = new THREE.MeshPhysicalMaterial({ map: om.map, normalMap: om.normalMap, normalScale: new THREE.Vector2(0.8, 0.8), color: c.clone().multiplyScalar(1.35),
      roughness: parlak ? 0.5 : 0.65, metalness: 0, sheen: parlak ? 0.7 : 0.35, sheenRoughness: 0.4, sheenColor: acik, side: THREE.DoubleSide });
    hamDokuya(m.material);
    const yeni = o.skeleton.bones.map(bn => bones[bn.name]);
    m.bind(new THREE.Skeleton(yeni, o.skeleton.boneInverses), o.bindMatrix);
    m.updateMorphTargets();
    m.castShadow = true; m.frustumCulled = false; sahne.add(m); out.push(m);
  });
  return out;
}

function kemigeTak(bone, obj, dunya) {
  obj.position.copy(dunya); bone.updateWorldMatrix(true, false); bone.attach(obj);
}

// ---------------------------------------------------------------- karakter

function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const PARMAK = ['index', 'middle', 'ring', 'pinky'];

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
  const model = def.sacModel || (ek.includes('topuz') ? 'topuz' : ek.includes('uzun') ? 'uzun' : (fem ? 'kut' : 'kisa'));
  const parca = SACLAR[model] || SACLAR.kisa, sakalli = ek.includes('biyik') || def.sakal;
  const o = {
    ten: def.ten || TEN[(R() * TEN.length) | 0], allik: def.allik !== undefined ? def.allik : (fem ? 1 : 0), far: def.far || 0, ruj: def.ruj || 0,
    yas: def.yas !== undefined ? def.yas : ([0xd9d6d0, 0x9a948c, 0xdcd8d2, 0xb9b6b0].includes(def.sac) ? 0.8 : 0),
    liner: !!def.liner, kirpik: def.kirpik !== undefined ? def.kirpik : (fem ? 1 : 0), erkek: !fem,
    ust: def.renk, alt: def.alt || (fem ? 0x2a2a30 : 0x22222a), ayakkabi: 0x1a1a1e, elbise: def.elbise !== undefined ? def.elbise : (fem && !ek.includes('pantolon')),
    kravat: ek.includes('kravat'), onluk: ek.includes('onluk'), ceket: ek.includes('kravat') || ek.includes('ceket'),
    sacParca: parca.filter(p => lib[p]), sacRenk: sac
  };
  // gövde, gözler
  root.traverse(m => {
    if (!m.isSkinnedMesh) return;
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
    if (/eye/i.test(m.material.name)) { m.material = m.material.clone(); m.material.map = gozDokusu(m.material.map.image, def.goz || [0x5a3a22, 0x2a1a10, 0x4a7a4a, 0x3a6aa0, 0x6a4a2a][(R() * 5) | 0]).clone();
      m.material.roughness = 0.12; m.material.metalness = 0; m.material.envMapIntensity = 1.4; m.castShadow = false; m.userData.goz = true; }
    else if (m.visible) { m.material = m.material.clone(); m.material.map = yuzDokusu(b, o); m.userData.govde = true; }
    m.updateMorphTargets && m.updateMorphTargets();
  });
  const govde = bul(root, m => m.userData.govde), gozler = bul(root, m => m.userData.goz);
  kiyafetGiydir(fem ? 'kadin' : 'erkek', b, root, govde, o);
  // yüz biçimi: verilmemişse karaktere özgü (anahtardan) üretilir
  const yuz = Object.assign({}, def.yuz);
  for (const k of MORPHLAR) if (yuz[k] === undefined) yuz[k] = (R() * 2 - 1) * 0.55;
  for (const k of MORPHLAR) yuz[k] = Math.max(-1, Math.min(1, +yuz[k] || 0));
  const morphlu = [govde, gozler];
  const morph = (k, v) => { for (const m of morphlu) { const i = m.morphTargetDictionary && m.morphTargetDictionary[k]; if (i !== undefined) m.morphTargetInfluences[i] = v; } };
  // saç, kaş, sakal (yüz morph'larını izlerler)
  const sacRenk = sac, kasRenk = grey ? 0x8a8680 : sac;
  for (const p of parca) if (lib[p]) morphlu.push(...sacEkle(root, b, bones, p, sacRenk, true));
  const kas = def.kas !== undefined ? def.kas : (fem ? 1 : 2);
  sacEkle(root, b, bones, kas === 2 ? 'kas_regular' : 'kas_female', kasRenk).forEach(m => { m.material.opacity = kas === 0 ? 0.5 : kas === 1 ? 0.72 : 0.95; m.material.transparent = true; m.material.depthWrite = false; m.material.sheen = 0; m.castShadow = false; morphlu.push(m); });
  if (sakalli) morphlu.push(...sacEkle(root, b, bones, 'sac_beard', kasRenk));
  // sevimli-gerçekçi denge: gözler varsayılan olarak biraz daha iri (kaydırıcı bunun üstüne ekler)
  const TABAN = { gozBuyuk: 0.35 };
  for (const k of MORPHLAR) morph(k, yuz[k] + (TABAN[k] || 0));
  // topuz ve at kuyruğu: saç dokulu ek parçalar
  const head = bones.Head, ustY = b.L.gozY + 0.105;
  const sacMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(sacRenk).multiplyScalar(0.75), roughness: 0.55, sheen: 0.6, sheenRoughness: 0.4, sheenColor: new THREE.Color(sacRenk).lerp(new THREE.Color(0xffffff), 0.35) });
  if (parca.includes('topuz')) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.052, 24, 16), sacMat); t.scale.set(1, 0.82, 0.88); kemigeTak(head, t, new THREE.Vector3(0, ustY - 0.025, -0.075)); t.castShadow = true; }
  if (parca.includes('atkuyrugu')) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.008, 0.24, 14, 1), sacMat); t.rotation.x = 0.3; kemigeTak(head, t, new THREE.Vector3(0, ustY - 0.125, -0.105)); t.castShadow = true; }
  // aksesuarlar (şapkalar): eski karakterin parçaları küçültülerek başa takılır
  if (ekstra && ekstra.aksesuar) { const a = ekstra.aksesuar; a.scale.setScalar(0.5); kemigeTak(head, a, new THREE.Vector3(0, ustY - 0.115, -0.01)); }
  const bq = {}; for (const n in bones) bq[n] = bones[n].quaternion.clone();
  // vücut tipi: oyuncu için profilden, öbür karakterler için anahtardan türetilir. Aralıklar, uçlarda bile
  // insan oranlarında kalacak kadar dar tutulur.
  const vu = Object.assign({}, def.vucut);
  for (const k of VUCUT) if (vu[k] === undefined) vu[k] = def.anahtar === 'oyuncu' ? 0 : (R() * 2 - 1) * 0.4;
  for (const k of VUCUT) vu[k] = Math.max(-1, Math.min(1, +vu[k] || 0));
  const kilo = 1 + vu.kilo * 0.11, omuz = 1 + vu.omuz * 0.065, kalca = 1 + vu.kalca * 0.09, gogus = 1 + vu.gogus * (fem ? 0.09 : 0.05);
  // "süper kahraman" oranlarını yumuşat: dar omuz, ince kol ve bacak, biraz büyük baş (sevimli-gerçekçi denge)
  const s3x = (fem ? 0.9 : 0.88) * omuz, s3z = (fem ? 0.87 : 0.88) * gogus;
  bones.spine_01.scale.set(kilo * (1 + (kalca - 1) * 0.6), 1, kilo);
  bones.spine_03.scale.set(s3x, 1, s3z);
  // boyun gövdeyle birlikte incelir/kalınlaşır (yalnızca kısmen geri alınır; yoksa ince gövdede boynun dibi yaka gibi
  // dışarı taşar); başın eni ise baş kemiğinde tam olarak geri alınır. x ekseni bu kemiklerde ortaktır (makaslama olmaz).
  const govX = kilo * (1 + (kalca - 1) * 0.6) * s3x, boyunX = Math.pow(govX, -0.35);
  bones.neck_01.scale.set(boyunX, 1, 1 / (kilo * s3z));
  head.position.multiplyScalar(fem ? 0.72 : 0.8);          // boyun biraz kısalır
  const basO = fem ? 1.06 : 1.07; head.scale.set(basO / (govX * boyunX), basO, basO);
  const kolK = (fem ? 0.86 : 0.88) * kilo, bacK = (fem ? 0.93 : 0.9) * kilo * kalca;
  for (const s of ['l', 'r']) {
    bones['upperarm_' + s].scale.set(kolK, 0.93, kolK); bones['hand_' + s].scale.set(1 / kolK * 0.96, 1, 1 / kolK * 0.96);
    bones['thigh_' + s].scale.set(bacK, 0.95, bacK); bones['foot_' + s].scale.setScalar(1 / bacK);
  }
  const boy = 1 + vu.boy * 0.05; root.scale.setScalar(boy);
  const etek = root.getObjectByName('etek'); if (etek) etek.scale.set(kilo * kalca, 1, kilo * kalca);
  // parmaklar: hafifçe kıvrık, gevşek el (bind pozunda bir kez)
  for (const [s, sg] of [['l', 1], ['r', -1]]) {
    PARMAK.forEach((p, pi) => { for (let j = 1; j <= 3; j++) { const bn = bones[p + '_0' + j + '_' + s]; if (bn) { dunyaDondur(bn, Z, -sg * (0.16 + 0.05 * pi + (j - 1) * 0.1), bn.quaternion.clone()); root.updateMatrixWorld(true); } } });
    const th = bones['thumb_02_' + s]; if (th) { dunyaDondur(th, Y, sg * 0.25, th.quaternion.clone()); root.updateMatrixWorld(true); }
  }
  // karaktere özgü duruş: ağırlık hangi bacakta, eller ne kadar önde
  const agirlik = R() < 0.5 ? 1 : -1, elOn = 0.1 + R() * 0.12, jestEl = R() < 0.5 ? 'r' : 'l', bakisR = R() * 10;
  // dinlenme pozu: omuzlar gevşek, kollar yanlarda, dirsekler hafif bükük, avuçlar bacağa dönük; hafif kontrapposto
  const poz = (t, nefes, jest, egil) => {
    const kay = Math.sin(t * 0.23 + bakisR) * 0.006, tilt = agirlik * 0.022 + kay;
    dunyaQ(bones.pelvis, dq([Z, tilt]), bq.pelvis);
    dunyaQ(bones.spine_01, dq([Z, -tilt * 0.6], [X, 0.015]), bq.spine_01);
    dunyaQ(bones.spine_02, dq([Z, -tilt * 0.4], [X, -egil * 0.5]), bq.spine_02);
    dunyaQ(bones.spine_03, dq([X, -nefes * 0.014 - egil * 0.5]), bq.spine_03);
    for (const [s, sg] of [['l', 1], ['r', -1]]) {
      const rahat = s === (agirlik > 0 ? 'r' : 'l');           // ağırlık verilmeyen bacak
      dunyaQ(bones['thigh_' + s], dq([Z, -tilt + sg * 0.035], [X, rahat ? -0.07 : 0.01]), bq['thigh_' + s]);
      dunyaQ(bones['calf_' + s], dq([X, rahat ? 0.13 : 0]), bq['calf_' + s]);
      dunyaQ(bones['foot_' + s], dq([X, rahat ? -0.06 : -0.01], [Y, sg * 0.12]), bq['foot_' + s]);
      dunyaQ(bones['clavicle_' + s], dq([Z, -sg * (0.045 - nefes * 0.008)]), bq['clavicle_' + s]);
      const j = s === jestEl ? jest : 0;
      dunyaQ(bones['upperarm_' + s], dq([X, -elOn * 0.5 - j * 0.35], [Z, -sg * (1.36 + Math.sin(t * 0.9 + sg) * 0.01 - j * 0.12)]), bq['upperarm_' + s]);
      dunyaQ(bones['lowerarm_' + s], dq([X, -0.2 - elOn - j * (0.95 + Math.sin(t * 2.1) * 0.12)], [Y, -sg * (0.25 + j * 0.6)]), bq['lowerarm_' + s]);
      dunyaQ(bones['hand_' + s], dq([Z, sg * 0.1], [X, 0.08]), bq['hand_' + s]);
    }
  };
  poz(0, 0, 0, 0); root.updateMatrixWorld(true);
  // baston / orkide gibi el eşyaları
  if (ek.includes('baston')) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.86, 8), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.5 }));
    const hp = new THREE.Vector3(); bones.hand_r.getWorldPosition(hp); const ust = new THREE.Vector3(hp.x - 0.02, hp.y - 0.03, hp.z + 0.06);
    c.position.copy(ust).add(new THREE.Vector3(0, -0.43, 0)); bones.hand_r.updateWorldMatrix(true, false); bones.hand_r.attach(c); }
  if (ek.includes('orkide')) { const gr = new THREE.Group(); const sak = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.08, 14), new THREE.MeshStandardMaterial({ color: 0xf4f2ee }));
    gr.add(sak); for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfbf8ff, emissive: 0x202024 })); f.position.set(Math.sin(i * 1.3) * 0.03, 0.14 + i * 0.035, Math.cos(i * 1.3) * 0.02); f.scale.z = 0.4; gr.add(f); }
    const sap = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.22), new THREE.MeshStandardMaterial({ color: 0x3a6a2a })); sap.position.y = 0.14; gr.add(sap);
    const hp = new THREE.Vector3(); bones.hand_l.getWorldPosition(hp); kemigeTak(bones.hand_l, gr, new THREE.Vector3(hp.x - 0.03, hp.y - 0.02, hp.z + 0.12)); }

  // animasyon: nefes, göz kırpma, bakış (baş ve gözler), konuşurken ağız, kaş, baş ve el hareketi
  let kirpT = 1 + R() * 3, kirp = 0, agiz = 0, jest = 0, kasA = 0, ifade = 0;
  const bakis = { yaw: 0, pitch: 0, hy: 0, hp: 0, sure: 0.5 + R() * 2 }, gozMap = gozler.material.map;
  const neckQ = bq.neck_01, headQ = bq.Head, tabanGul = def.gulumse !== undefined ? def.gulumse : 0.12 + R() * 0.18;
  morph('gulumse', tabanGul);
  g.userData.update = (t, dt, talk) => {
    const nefes = Math.sin(t * 1.5 + kirpT * 0.3);
    jest += ((talk ? 0.55 + 0.45 * Math.sin(t * 0.8 + bakisR) : 0) - jest) * Math.min(1, dt * 2.2);
    poz(t, nefes, Math.max(0, jest), talk ? 0.01 : 0);
    // göz kırpma (ara sıra çift kırpma)
    kirpT -= dt; if (kirpT < 0) { kirp = 1; kirpT = R() < 0.15 ? 0.25 : 2.2 + R() * 3.8; }
    const kv = kirp > 0 ? Math.sin(Math.min(1, 1 - kirp) * Math.PI) : 0; kirp = Math.max(0, kirp - dt / 0.15);
    morph('kirp', Math.max(kv, 0.06));
    // konuşma: hece ritminde ağız, cümle vurgusunda kaş kalkar
    const hece = Math.abs(Math.sin(t * 11.5) * Math.sin(t * 4.7 + 1.3)), hedef = talk ? 0.15 + 0.85 * hece * (0.6 + 0.4 * Math.sin(t * 1.7)) : 0;
    agiz += (hedef - agiz) * Math.min(1, dt * 16); morph('agiz', agiz);
    kasA += ((talk ? Math.max(0, Math.sin(t * 1.3 + bakisR)) * 0.6 : 0) - kasA) * Math.min(1, dt * 4);
    morph('kasYuksek', yuz.kasYuksek + kasA);
    ifade += ((talk ? 0.12 * Math.sin(t * 0.7) : 0) - ifade) * Math.min(1, dt * 2); morph('gulumse', tabanGul + ifade);
    // bakış: birkaç saniyede bir yeni bir noktaya bakar; gözler önden gider, baş yumuşakça izler
    bakis.sure -= dt; if (bakis.sure < 0) { bakis.sure = 1.2 + R() * 3; const genis = talk ? 0.12 : 0.28; bakis.yaw = (R() * 2 - 1) * genis; bakis.pitch = (R() * 2 - 1) * 0.06 - 0.01; }
    bakis.hy += (bakis.yaw - bakis.hy) * Math.min(1, dt * 2.2); bakis.hp += (bakis.pitch - bakis.hp) * Math.min(1, dt * 2.2);
    if (gozMap) gozMap.offset.set(-(bakis.yaw - bakis.hy * 0.85) * 0.06, (bakis.pitch - bakis.hp * 0.85) * 0.06);
    const nod = talk ? Math.sin(t * 2.3) * 0.03 + Math.sin(t * 5.1) * 0.008 : Math.sin(t * 0.5) * 0.008;
    dunyaQ(bones.neck_01, dq([Y, bakis.hy * 0.4], [X, bakis.hp * 0.4 + nod * 0.5]), neckQ);
    dunyaQ(head, dq([Y, bakis.hy * 0.6], [X, bakis.hp * 0.6 + nod], [Z, Math.sin(t * 0.31 + bakisR) * 0.03 + (talk ? Math.sin(t * 1.1) * 0.025 : 0)]), headQ);
  };
  g.userData.morph = morph; g.userData.insan = true; g.userData.head = new THREE.Object3D();
  g.userData.update(0, 0, false); root.updateMatrixWorld(true);
  const gp = new THREE.Vector3(); head.getWorldPosition(gp);
  g.userData.yuzY = gp.y + (b.L.gozY - b.kemik.Head.y) * basO * boy;
  return g;
}
