// Tarayıcıda (vite geliştirme sunucusu, oyunun ana sayfası) çalışır: mekânı kurar, fırınlanacak ağları seçer, atlas
// yerleşimini yapar ve Blender'a gidecek sahneyi GLB olarak döndürür. Bkz. scripts/firin/firinla.mjs.
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { setModulu } from '../../src/scene/sets/index.js';
import { doku, model } from '../../src/scene/varlik.js';
import { adaylar, yuzler, yerlestir, uv1Yaz } from '../../src/scene/firin.js';
import { MOODS } from '../../src/scene/moods.js';

const ENGEL_MAT = m => m && !Array.isArray(m) && !m.isShaderMaterial && !m.isRawShaderMaterial && !m.transparent && (m.opacity === undefined || m.opacity >= 1) && m.blending === THREE.NormalBlending && !m.alphaMap;

// nicemlenmiş/iç içe öznitelikleri düz Float32'ye çevirir (dönüşüm uygulanabilsin)
const _v = new THREE.Vector3();
function yuzer(a) { const o = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) _v.fromBufferAttribute(a, i).toArray(o, i * 3); return new THREE.BufferAttribute(o, 3); }

// Gölge düşürür mü: stage.js'in kuralıyla aynı (golgesiz işaretli ya da parlak ışıklı yüzeyler düşürmez)
const golgeli = o => { const e = o.material && o.material.emissive; return !o.userData.golgesiz && !(e && e.r + e.g + e.b > 0.6); };

export async function hazirla(ad, S = 2048) {
  const renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas') });
  const grup = new THREE.Group(), scene = new THREE.Scene(); scene.add(grup);
  const mod = (await setModulu(ad)).default;
  await mod.kur(grup, { doku, model, kalite: 'yuksek', renderer, scene });
  grup.updateMatrixWorld(true);

  const aday = adaylar(grup).map(a => Object.assign(a, { yuzler: yuzler(a.mesh) }))
    .filter(a => a.yuzler.every(y => y.u1 > y.u0 && y.v1 > y.v0 && Math.max(y.lu, y.lv) < 60) && a.yuzler.reduce((s, y) => s + y.lu * y.lv, 0) > 0.004);   // dev zemin/gök düzlemleri atlasa girmez
  const man = yerlestir(aday, S);
  const adaySet = new Set(aday.map(a => a.mesh));

  // Blender sahnesi: adaylar ayrı nesneler (dünya uzayında, uv = atlas), engeller tek birleşik ağ.
  const cikis = new THREE.Scene(), engeller = [], FMat = new THREE.MeshStandardMaterial({ color: 0xffffff, name: 'FIRIN' }), EMat = new THREE.MeshStandardMaterial({ color: 0x808080, name: 'ENGEL' });
  aday.forEach((a, i) => {
    const uv = uv1Yaz(a.mesh, a.yuzler, man.yuz[a.key], S);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', yuzer(a.mesh.geometry.attributes.position)); geo.setAttribute('normal', yuzer(a.mesh.geometry.attributes.normal));
    geo.setAttribute('uv', uv); if (a.mesh.geometry.index) geo.setIndex(a.mesh.geometry.index.clone());
    geo.applyMatrix4(a.mesh.matrixWorld);
    const m = new THREE.Mesh(geo, FMat); m.name = 'F' + i + (golgeli(a.mesh) ? '' : 'g'); cikis.add(m);
  });
  const m4 = new THREE.Matrix4(), boy = new THREE.Vector3(), engelG = [];
  const ekle = (geo, mat, gol = true) => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', yuzer(geo.attributes.position));
    if (geo.index) g.setIndex(Array.from(geo.index.array));
    g.applyMatrix4(mat); g.computeBoundingBox(); g.boundingBox.getSize(boy);
    if (Math.max(boy.x, boy.y, boy.z) > 150) return;         // gökyüzü, deniz düzlemi
    (gol ? engeller : engelG).push(g.index ? g.toNonIndexed() : g);
  };
  grup.traverseVisible(o => {
    if (!o.isMesh || o.isSkinnedMesh || adaySet.has(o) || !ENGEL_MAT(o.material) || !o.geometry.attributes.position) return;
    const gol = golgeli(o);
    if (o.isInstancedMesh) { for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); ekle(o.geometry, m4.premultiply(o.matrixWorld), gol); } }
    else ekle(o.geometry, o.matrixWorld, gol);
  });
  for (const [liste, ad] of [[engeller, 'ENGEL'], [engelG, 'ENGELg']]) if (liste.length) { const e = new THREE.Mesh(mergeGeometries(liste, false), EMat); e.name = ad; e.geometry.computeVertexNormals(); cikis.add(e); }
  // Işıklar: mekânın kendi ışıkları + sahnenin ruh hâli ışıkları (stage.js: anahtar yönlü ışık, kamera yanı noktası, yarımküre)
  const isiklar = [], v = new THREE.Vector3(), lum = c => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
  grup.traverseVisible(o => {
    if (!o.isLight || !(o.intensity > 0)) return;
    const p = o.getWorldPosition(new THREE.Vector3()).toArray(), I = o.intensity * lum(o.color);
    if (o.isSpotLight) isiklar.push({ tur: 'spot', p, I, hedef: o.target.getWorldPosition(v).toArray(), aci: o.angle, yari: o.penumbra });
    else if (o.isPointLight) isiklar.push({ tur: 'nokta', p, I });
    else if (o.isDirectionalLight) isiklar.push({ tur: 'gunes', p, I, hedef: o.target.getWorldPosition(v).toArray() });
  });
  const md = MOODS[ad] || MOODS.yali, c = new THREE.Color();
  isiklar.push({ tur: 'gunes', p: (mod.bilgi && mod.bilgi.isikYon) || [4, 8, 6], hedef: [0, 0, -3], I: md.key[1] * lum(c.setHex(md.key[0])) });
  isiklar.push({ tur: 'nokta', p: [0, 2.9, 1.2], I: md.pt[1] * lum(c.setHex(md.pt[0])) });
  const dunya = md.amb[1] * 1.6 * lum(c.setHex(md.amb[0])) * 0.675;
  const glb = await new GLTFExporter().parseAsync(cikis, { binary: true });
  let s = ''; const b = new Uint8Array(glb); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return { man, glb: btoa(s), aday: aday.length, engel: engeller.length + engelG.length, isik: { isiklar, dunya } };
}

// Denetim: mekân yeniden kurulup atlas uygulanır; bildirimdeki ve bulunan anahtarlar karşılaştırılır.
export async function dene(ad) {
  const { firinUygula } = await import('../../src/scene/firin.js');
  const renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas') });
  const grup = new THREE.Group(), scene = new THREE.Scene(); scene.add(grup);
  const mod = (await setModulu(ad)).default;
  await mod.kur(grup, { doku, model, kalite: 'yuksek', renderer, scene });
  const n = await firinUygula(ad, grup);
  const man = await (await fetch('./sahne/firin/' + ad + '.json')).json();
  grup.updateMatrixWorld(true);
  const bulunan = adaylar(grup).map(a => a.key), mk = Object.keys(man.yuz);
  return { n, aday: bulunan.length, bildirim: mk.length, eksik: mk.filter(k => !bulunan.includes(k)).slice(0, 5), fazla: bulunan.filter(k => !man.yuz[k]).slice(0, 5) };
}
