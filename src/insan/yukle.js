// 3D insan varlıklarının yüklenmesi: her avatarın GLB'si (iskelet + ağ + yüz şekil anahtarları) ve WebP dokuları.
// Hepsi önbelleğe alınır ve aynı avatarı kullanan karakterler arasında paylaşılır (bir kez iner, bir kez GPU'ya yüklenir).
// Bir karakterin varlıkları yalnızca o karakter sahneye geldiğinde iner (geç yükleme).
// Varlıklar scripts/insan-rb/ ile Microsoft Rocketbox avatarlarından (MIT) üretilir (bkz. ASSETS.md).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { AVATARLAR } from './katalog3d.js';

export const KOK = './insan/';
const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const texLoader = new THREE.TextureLoader();
const onbellek = new Map();
const bir = (k, f) => { if (!onbellek.has(k)) { const p = f(); onbellek.set(k, p); p.catch(e => { onbellek.delete(k); console.warn('Yüklenemedi:', k, e && e.message); }); } return onbellek.get(k); };

// Katalog koda gömülüdür (katalog3d.js); bildirimYukle eski arayüz için hemen çözülür.
export const bildirimHazir = () => true;
export const B = () => ({ avatarlar: AVATARLAR });
export function bildirimYukle() { return Promise.resolve(B()); }

// GLB: avatarın iskeleti, ağları ve şekil anahtarları
export function glb(id) {
  return bir('g:' + id, () => gltfLoader.loadAsync(KOK + id + '/model.glb'));
}

// Doku. renk: sRGB (renk dokusu), değilse doğrusal (normal, maske)
let anizotropi = 4;
export const anizotropiAyarla = n => { anizotropi = n; };
export function doku(id, ad, renk = true) {
  if (!ad) return Promise.resolve(null);
  return bir('t:' + id + '/' + ad, () => texLoader.loadAsync(KOK + id + '/' + ad + '.webp').then(t => {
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
