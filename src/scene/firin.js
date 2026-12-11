import * as THREE from 'three';

// Fırınlanmış ortam kapatma (baked AO). Mekânların sabit mimarisi (duvar, zemin, tavan, tezgâh, raf... kodla kurulan
// kutu ve düzlemler) için Blender Cycles'ta ışın izlenerek hesaplanmış bir ortam kapatma atlası yüklenir
// (scripts/firin/: tarayıcıdan dışa aktarma -> Blender'da fırınlama -> public/sahne/firin/<mekân>.{webp,json}).
// Atlas, köşeleri, duvar diplerini, eşyaların (modeller dahil) zemine ve duvara bıraktığı yumuşak gölgeyi taşır; ruh hâlinden
// bağımsızdır (ışığın rengi/yönü değil, geometrinin kendisi), bu yüzden gece, gergin, şafak... her ruh hâlinde doğrudur.
// Telefonda (post-processing ve ekran-uzayı AO yokken) gerçekçiliğin en büyük kaynağı budur.
//
// Eşleme: her aday ağ, geometri türü + ölçüleri + mekân içindeki dönüşümüyle anahtarlanır; atlasın bildirimi (json) her
// anahtarın her yüzü için atlastaki dikdörtgeni verir. Bildirimde olmayan (sonradan eklenmiş, değişmiş) ağlar atlası almaz;
// mekân bozulmaz. Atlas lightMap yuvasında taşınır (ikinci UV kanalı, katkısı 0) ve gölgelendiricide kapatma olarak uygulanır:
// dolaylı ışığın tamamı, doğrudan ışığın bir kısmı (temas gölgesi; dinamik gölge haritası telefonda kabadır).

export const FIRIN = { direkt: { value: 0.55 }, dolayli: { value: 1.0 }, goster: { value: 0 } };   // goster: hata ayıklama (yalnızca atlas)
const ADAY = new Set(['BoxGeometry', 'PlaneGeometry']);
const yuvarla = (x, n) => { const v = Number(x.toFixed(n)); return Object.is(v, -0) ? 0 : v; };

// Aday ağlar (derinlik öncelikli, sabit sıra) ve anahtarları. grup.updateMatrixWorld(true) çağrılmış olmalı.
export function adaylar(grup) {
  const out = [], say = new Map();
  const gez = (o, gorunur) => {
    gorunur = gorunur && o.visible;
    if (gorunur && o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && uygun(o)) {
      const p = o.geometry.parameters || {}, e = o.matrixWorld.elements;
      const k0 = o.geometry.type + '|' + [p.width, p.height, p.depth, p.widthSegments, p.heightSegments, p.depthSegments].filter(v => v !== undefined).map(v => yuvarla(v, 3)).join(',') +
        '|' + [0, 1, 2, 4, 5, 6, 8, 9, 10].map(i => yuvarla(e[i], 2)).join(',') + '|' + [12, 13, 14].map(i => yuvarla(e[i], 2)).join(',');
      const n = say.get(k0) || 0; say.set(k0, n + 1);
      out.push({ mesh: o, key: n ? k0 + '#' + n : k0 });
    }
    for (const c of o.children) gez(c, gorunur);
  };
  gez(grup, true);
  return out;
}
function uygun(o) {
  if (!ADAY.has(o.geometry.type) || !o.geometry.attributes.uv || o.userData.firinYok) return false;
  const m = o.material;
  if (!m || Array.isArray(m) || !m.isMeshStandardMaterial || m.transparent || m.opacity < 1 || m.alphaMap || m.alphaTest > 0) return false;
  if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) * (m.emissiveIntensity || 1) > 0.6 && m.color.r + m.color.g + m.color.b < 0.1) return false;
  return true;
}

// Ağın yüzleri: geometri grupları (kutu: 6 yüz) ya da tek yüz (düzlem). Her yüz: köşe indisleri, uv0 aralığı, dünya ölçüsü.
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
export function yuzler(mesh) {
  const geo = mesh.geometry, idx = geo.index, pos = geo.attributes.position, uv = geo.attributes.uv;
  const gruplar = geo.groups.length ? geo.groups : [{ start: 0, count: idx ? idx.count : pos.count }];
  return gruplar.map(gr => {
    const s = new Set(); for (let i = gr.start; i < gr.start + gr.count; i++) s.add(idx ? idx.getX(i) : i);
    const v = [...s]; let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (const i of v) { const a = uv.getX(i), b = uv.getY(i); u0 = Math.min(u0, a); u1 = Math.max(u1, a); v0 = Math.min(v0, b); v1 = Math.max(v1, b); }
    // dünya ölçüsü: uv'si en küçük köşeden u ve v yönündeki uç köşelere
    let iA = v[0], iU = v[0], iV = v[0];
    for (const i of v) { const a = uv.getX(i), b = uv.getY(i);
      if (Math.abs(a - u0) < 1e-6 && Math.abs(b - v0) < 1e-6) iA = i;
      if (Math.abs(a - u1) < 1e-6 && Math.abs(b - v0) < 1e-6) iU = i;
      if (Math.abs(a - u0) < 1e-6 && Math.abs(b - v1) < 1e-6) iV = i; }
    const w = mesh.matrixWorld, P = i => new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(w);
    const A = P(iA); const lu = _a.copy(P(iU)).sub(A).length(), lv = _b.copy(P(iV)).sub(A).length();
    return { v, u0, u1, v0, v1, lu, lv };
  });
}

// Atlas yerleşimi (yalnızca fırınlarken): yüz dikdörtgenleri raf yöntemiyle S x S atlasa sığdırılır; sığmazsa yoğunluk düşer.
export function yerlestir(liste, S = 2048, P = 3, Dazami = 64) {
  let alan = 0; for (const a of liste) for (const y of a.yuzler) alan += (y.lu + 0.1) * (y.lv + 0.1);
  let D = Math.min(Dazami, Math.sqrt(0.95 * S * S / Math.max(1, alan)));
  for (let deneme = 0; deneme < 60; deneme++, D *= 0.96) {
    const kutular = [];
    for (const a of liste) a.yuzler.forEach((y, j) => kutular.push({ a, j, w: Math.max(2, Math.ceil(y.lu * D)), h: Math.max(2, Math.ceil(y.lv * D)) }));
    kutular.sort((p, q) => q.h - p.h || q.w - p.w);
    let x = 0, y = 0, raf = 0, tasti = false;
    for (const k of kutular) {
      const W = k.w + 2 * P, H = k.h + 2 * P;
      if (W > S) { tasti = true; break; }
      if (x + W > S) { x = 0; y += raf; raf = 0; }
      if (y + H > S) { tasti = true; break; }
      k.r = [x + P, y + P, k.w, k.h]; x += W; raf = Math.max(raf, H);
    }
    if (tasti) continue;
    const yuz = {}; for (const k of kutular) (yuz[k.a.key] = yuz[k.a.key] || [])[k.j] = k.r;
    return { surum: 1, boyut: S, yogunluk: Number(D.toFixed(2)), yuz };
  }
  throw new Error('atlas sığmadı');
}

// uv1: yüzün uv0'ı [0,1]'e indirgenip atlas dikdörtgenine taşınır.
export function uv1Yaz(mesh, fy, rects, S) {
  const geo = mesh.geometry, uv = geo.attributes.uv, n = geo.attributes.position.count, a = new Float32Array(n * 2);
  fy.forEach((y, j) => {
    const [x0, y0, w, h] = rects[j], du = y.u1 - y.u0 || 1, dv = y.v1 - y.v0 || 1;
    for (const i of y.v) { a[i * 2] = (x0 + (uv.getX(i) - y.u0) / du * w) / S; a[i * 2 + 1] = (y0 + (uv.getY(i) - y.v0) / dv * h) / S; }
  });
  return new THREE.BufferAttribute(a, 2);
}

// ---------------------------------------------------------------- çalışma anı

const KOK = './sahne/firin/';
const onbellek = new Map();
function yukle(ad) {
  if (!onbellek.has(ad)) onbellek.set(ad, (async () => {
    const r = await fetch(KOK + ad + '.json'); if (!r.ok) return null;
    const man = await r.json();
    const tex = await new THREE.TextureLoader().loadAsync(KOK + ad + '.webp');
    tex.flipY = false; tex.channel = 1; tex.colorSpace = THREE.NoColorSpace;
    tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
    return { man, tex };
  })().catch(() => null));
  return onbellek.get(ad);
}

function yamala(m, tex) {
  const c = m.clone(), eski = m.onBeforeCompile;
  c.lightMap = tex; c.lightMapIntensity = 0;
  c.onBeforeCompile = (sh, r) => {
    if (eski && eski !== THREE.Material.prototype.onBeforeCompile) eski.call(c, sh, r);
    sh.uniforms.firinDirekt = FIRIN.direkt; sh.uniforms.firinDolayli = FIRIN.dolayli; sh.uniforms.firinGoster = FIRIN.goster;
    sh.fragmentShader = 'uniform float firinDirekt;\nuniform float firinDolayli;\nuniform float firinGoster;\n' + sh.fragmentShader.replace('#include <aomap_fragment>', `#include <aomap_fragment>
	{ float fAO = texture2D( lightMap, vLightMapUv ).r * 2.0;
	  reflectedLight.indirectDiffuse *= mix( 1.0, fAO, firinDolayli );
	  reflectedLight.indirectSpecular *= mix( 1.0, min( fAO, 1.0 ), firinDolayli );
	  reflectedLight.directDiffuse *= mix( 1.0, fAO, firinDirekt );
	  reflectedLight.directSpecular *= mix( 1.0, min( fAO, 1.0 ), firinDirekt * 0.6 );
	  if ( firinGoster > 0.5 ) { reflectedLight.directDiffuse = vec3( fAO * 0.5 ); reflectedLight.indirectDiffuse = vec3( 0.0 ); reflectedLight.directSpecular = vec3( 0.0 ); reflectedLight.indirectSpecular = vec3( 0.0 ); } }`);
  };
  const k0 = m.customProgramCacheKey ? m.customProgramCacheKey.call(m) : '';
  c.customProgramCacheKey = () => k0 + '|firin1';
  c.userData.firin = true;
  return c;
}

// Mekân kurulduktan sonra çağrılır: atlas varsa sabit ağlara uygulanır. Uygulanan ağ sayısını döner.
export async function firinUygula(ad, grup) {
  const v = await yukle(ad); if (!v) return 0;
  const { man, tex } = v, S = man.boyut;
  grup.updateMatrixWorld(true);
  const kopya = new Map(), gorulen = new Set(); let n = 0;
  for (const { mesh, key } of adaylar(grup)) {
    const rects = man.yuz[key]; if (!rects) continue;
    const fy = yuzler(mesh); if (fy.length !== rects.length || rects.some(r => !r)) continue;
    if (gorulen.has(mesh.geometry)) mesh.geometry = mesh.geometry.clone();
    gorulen.add(mesh.geometry);
    mesh.geometry.setAttribute('uv1', uv1Yaz(mesh, fy, rects, S));
    let c = kopya.get(mesh.material); if (!c) { c = yamala(mesh.material, tex); kopya.set(mesh.material, c); }
    mesh.material = c; n++;
  }
  return n;
}
