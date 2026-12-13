// Tarayıcıda (vite geliştirme sunucusu, oyunun ana sayfası) çalışır: mekânı oyundaki gibi kurar ve Blender'a gidecek
// sahneyi malzemeleriyle birlikte GLB olarak döndürür (bkz. scripts/foto/plaka-cek.mjs, plaka.py).
// - Poly Haven dokulu malzemeler adlandırılır ("PH|kimlik|tekrarX|tekrarY"): Blender 2K özgün dokuları koyar.
// - Poly Haven modelleri adlandırılır ("PHM|kimlik").
// - Gerçek zamanlı hileler çıkarılır: ışık konisi gölgelendiricileri (huzme), sahte ışık havuzları, toz/parçacık
//   noktaları, hale sprite'ları, ıslak zemin katmanı. Bunların yerini Cycles'ta gerçek ışık, hacim ve yansıma alır.
// - Cam ve neon gibi özel malzemeler adla işaretlenir ("CAM", "NEON"); ışıklar ayrıca JSON olarak döner.
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { setModulu } from '../../src/scene/sets/index.js';
import { doku as dokuAsil, model as modelAsil } from '../../src/scene/varlik.js';
import { MOODS } from '../../src/scene/moods.js';

const dokular = new Set(), modeller = new Set();
async function doku(id, rx = 1, ry = rx, ek = {}) {
  const m = await dokuAsil(id, rx, ry, ek);
  m.name = 'PH|' + id + '|' + rx + '|' + ry; dokular.add(id);
  return m;
}
async function model(id, ayar = {}) {
  const o = await modelAsil(id, ayar);
  o.name = 'PHM|' + id; o.userData.phm = id; modeller.add(id);
  return o;
}

export async function hazirla(ad) {
  const renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas') });
  const grup = new THREE.Group(), scene = new THREE.Scene(); scene.add(grup);
  const mod = (await setModulu(ad)).default;
  await mod.kur(grup, { doku, model, kalite: 'yuksek', renderer, scene });
  grup.updateMatrixWorld(true);

  // ---------------------------------------------------------------- ışıklar
  const isiklar = [], v = new THREE.Vector3();
  grup.traverse(o => {
    if (!o.isLight || !(o.intensity > 0)) return;
    const p = o.getWorldPosition(new THREE.Vector3()).toArray(), renk = o.color.toArray();
    const yol = []; for (let a = o.parent; a; a = a.parent) if (a.name) yol.push(a.name);
    const L = { p, renk, I: o.intensity, menzil: o.distance || 0, gorunur: o.visible !== false, yol };
    if (o.isSpotLight) Object.assign(L, { tur: 'spot', hedef: o.target.getWorldPosition(v).toArray(), aci: o.angle, yari: o.penumbra });
    else if (o.isPointLight) L.tur = 'nokta';
    else if (o.isDirectionalLight) Object.assign(L, { tur: 'gunes', hedef: o.target.getWorldPosition(v).toArray() });
    else if (o.isRectAreaLight) Object.assign(L, { tur: 'alan', en: o.width, boy: o.height, q: o.getWorldQuaternion(new THREE.Quaternion()).toArray() });
    else return;
    isiklar.push(L);
  });

  // ---------------------------------------------------------------- kartlı ağaçlar: yerleri kaydedilir, Blender gerçek
  // ağaç modeli (Poly Haven, CC0) koyar
  const agaclar = [], sil = [], koniler = [];
  grup.traverse(o => { if (o.userData.agac) { const p = o.getWorldPosition(new THREE.Vector3()); agaclar.push({ ...o.userData.agac, p: p.toArray() }); sil.push(o); } });
  // ---------------------------------------------------------------- gerçek zamanlı hileleri ayıkla
  grup.traverse(o => {
    const m = o.material;
    if (sil.includes(o) || (o.parent && o.parent.userData.agac)) return;
    if (o.isPoints || o.isSprite || o.isLine) { sil.push(o); return; }
    if (!o.isMesh || !m) return;
    if (Array.isArray(m)) return;
    if (m.isShaderMaterial || m.isRawShaderMaterial) {
      // ışık konisi (huzme): uçlarının konumu Blender'da hacimsel spot ışığına dönüşebilir
      const b = new THREE.Box3().setFromObject(o); koniler.push({ min: b.min.toArray(), max: b.max.toArray(), renk: m.uniforms && m.uniforms.renk ? m.uniforms.renk.value.toArray() : [1, 0.9, 0.7] });
      sil.push(o); return;
    }
    if (m.blending === THREE.AdditiveBlending) {
      // dikey düzlem + doku: neon yazı; yatay düzlem (yerdeki sahte ışık havuzu) ve diğerleri ayıklanır
      const n = new THREE.Vector3(0, 0, 1).transformDirection(o.matrixWorld);
      if (m.map && m.isMeshBasicMaterial && o.geometry && o.geometry.type === 'PlaneGeometry' && Math.abs(n.y) < 0.5 && Math.max(m.color.r, m.color.g, m.color.b) > 1.2) {
        // neon yazı: ışıyan düzlem (renk = doku × parlaklık)
        const c = m.color.clone(); const yeni = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: m.map, emissiveIntensity: Math.max(c.r, c.g, c.b), transparent: true, alphaMap: null });
        yeni.name = 'NEON'; o.material = yeni; return;
      }
      sil.push(o); return;   // sahte ışık havuzu, parlama
    }
    if (m.alphaMap && m.transparent && m.roughness !== undefined && m.roughness < 0.15) { sil.push(o); return; }   // ıslak zemin katmanı
    if (m.isMeshBasicMaterial && m.transparent && m.opacity < 0.6) { sil.push(o); return; }                          // sahte duman/toz düzlemi (Cycles'ta gerçek pus)
    if (m.transparent && (m.isMeshPhysicalMaterial || (m.isMeshStandardMaterial && m.roughness < 0.2 && m.opacity < 0.6 && !m.map))) { m.name = 'CAM|' + m.opacity.toFixed(2); return; }
  });
  for (const o of sil) o.parent && o.parent.remove(o);
  // örneklenmiş ağların örnek renkleri glTF'ye geçmez (beyaz kalır): ortalama renk malzemeye işlenir
  grup.traverse(o => {
    if (!o.isInstancedMesh || !o.instanceColor || !o.material || Array.isArray(o.material)) return;
    const c = new THREE.Color(), t = new THREE.Color(0, 0, 0);
    for (let i = 0; i < o.count; i++) { o.getColorAt(i, c); t.add(c); }
    o.material = o.material.clone(); o.material.color.multiply(t.multiplyScalar(1 / Math.max(1, o.count))); o.instanceColor = null;
  });
  // ışık nesneleri GLB'ye girmesin (JSON'dan kurulur)
  const isikNesneleri = []; grup.traverse(o => { if (o.isLight) isikNesneleri.push(o); });
  for (const o of isikNesneleri) o.parent && o.parent.remove(o);
  // emissive yoğunluğu (glTF KHR_materials_emissive_strength) ve yansıyan/ışıyan küreler: ad ekle
  grup.traverse(o => { if (o.isMesh && o.userData.golgesiz) o.name = (o.name ? o.name + '_' : '') + 'GOLGESIZ'; });

  const md = MOODS[ad] || MOODS.yali;
  const glb = await new GLTFExporter().parseAsync(grup, { binary: true, maxTextureSize: 4096, onlyVisible: true });
  let s = ''; const b = new Uint8Array(glb); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return { glb: btoa(s), isiklar, koniler, agaclar, hdri: mod.hdri || null, bilgi: mod.bilgi || {}, mood: md, dokular: [...dokular], modeller: [...modeller], silinen: sil.length };
}
