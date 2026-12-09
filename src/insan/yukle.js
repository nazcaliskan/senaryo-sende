// 3D insan varlıklarının yüklenmesi: bildirim (insan.json), GLB'ler ve dokular. Hepsi önbelleğe alınır ve
// karakterler arasında paylaşılır (aynı beden ağı, aynı saç dokusu bir kez iner, bir kez GPU'ya yüklenir).
// Varlıklar scripts/insan/ ile MakeHuman CC0 paketlerinden üretilir (bkz. ASSETS.md).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export const KOK = './insan/';
const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const texLoader = new THREE.TextureLoader();
const onbellek = new Map();
const bir = (k, f) => { if (!onbellek.has(k)) { const p = f(); onbellek.set(k, p); p.catch(e => { onbellek.delete(k); console.warn('Yüklenemedi:', k, e && e.message); }); } return onbellek.get(k); };

let bildirim = null;
export const bildirimHazir = () => !!bildirim;
export const B = () => bildirim;
export function bildirimYukle() {
  return bir('bildirim', () => fetch(KOK + 'insan.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => { bildirim = j; return j; }));
}

// GLB: ilk sahne düğümü ve deri bağlı ağlar
export function glb(cins, ad) {
  return bir('g:' + cins + ':' + ad, () => gltfLoader.loadAsync(KOK + cins + '/' + ad + '.glb'));
}

// Doku. renk: sRGB (renk dokusu), değilse doğrusal (normal, maske)
let anizotropi = 4;
export const anizotropiAyarla = n => { anizotropi = n; };
export function doku(ad, renk = true) {
  if (!ad) return Promise.resolve(null);
  return bir('t:' + ad, () => texLoader.loadAsync(KOK + 'doku/' + ad).then(t => {
    t.flipY = false; t.colorSpace = renk ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = anizotropi;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }));
}

// Yüklemeler bitince haber (sahne yalnızca değişince çizildiği için)
const dinleyiciler = new Set();
export const yuklemeDinle = f => { dinleyiciler.add(f); return () => dinleyiciler.delete(f); };
export const haberVer = () => { for (const f of dinleyiciler) try { f(); } catch (e) { /* */ } };
// Testler için: önbellekteki kayıt sayısı
export const onbellekBoyu = () => onbellek.size;
