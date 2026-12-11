import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { onbellekliYukleyici, floatCizilir } from './guvenlik.js';

// Mekân varlıkları (Poly Haven, CC0; bkz. ASSETS.md): PBR dokular, HDRI ortam ışığı, modeller.
// Hepsi önbelleğe alınır; yüklenemeyen varlık mekânı bozmaz, yerine düz renk/boş grup kullanılır.

const KOK = './sahne/';
const texLoader = new THREE.TextureLoader();
// Dokular mümkünse ana iş parçacığının dışında çözülür (createImageBitmap): yükleme sırasında takılma olmaz.
// Safari'nin eski sürümleri ve Firefox seçenekleri tam desteklemez: onlarda klasik yükleyici.
const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
const bitmapVar = typeof createImageBitmap === 'function' && !/^((?!chrome|android).)*safari/i.test(ua) && !/firefox/i.test(ua);
let bmpLoader = bitmapVar ? new THREE.ImageBitmapLoader().setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }) : null;
// createImageBitmap seçenekleri reddederse (eski motorlar) o dosya ve sonrakiler klasik yükleyiciyle alınır.
function resimYukle(url) {
  if (!bmpLoader) return texLoader.loadAsync(url);
  return bmpLoader.loadAsync(url).then(b => { const t = new THREE.Texture(b); t.flipY = false; t.needsUpdate = true; return t; },
    () => { bmpLoader = null; return texLoader.loadAsync(url); });
}
const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const hdrLoader = new HDRLoader();
// Her yükleme bitince (başarısız olsa da) dinleyicilere haber verilir: sahne yalnızca değişince çizildiği için stage.js
// burada yeniden çizim ister (varlikDinle). Böylece geç gelen doku/model/HDRI ekrana mutlaka yansır.
const bir = onbellekliYukleyici((key, e) => console.warn('Yüklenemedi:', key, e && e.message));
export const varlikDinle = fn => bir.dinle(fn);

// Yüksek kalitede (masaüstü) renk ve normal haritaları 1024 px; telefonda (hafif) 512 px. Bkz. stage.js setKalite.
let dokuBuyuk = false;
export const dokuKalite = k => { dokuBuyuk = k === 'yuksek'; };
function resim(id, ad, srgb) {
  if (dokuBuyuk && (ad === 'renk' || ad === 'normal')) ad += '_1k';
  return bir('t:' + id + ad, () => resimYukle(KOK + 'doku/' + id + '_' + ad + '.webp').then(t => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; return t; }));
}

// PBR malzeme: doku kimliği, tekrar sayısı (x, y), isteğe bağlı renk çarpanı ve malzeme ayarları.
export async function doku(id, rx = 1, ry = rx, ek = {}) {
  const [renk, normal, arm, puruz] = await Promise.all([resim(id, 'renk', true), resim(id, 'normal'), resim(id, 'arm'), resim(id, 'puruz')]);
  const kopya = t => { if (!t) return null; const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
  const { yedek, normalGuc, ...malzeme } = ek;              // yedek, normalGuc: bizim ayarlarımız (malzeme özelliği değil)
  const m = new THREE.MeshStandardMaterial(Object.assign({ color: 0xffffff, roughness: 1, metalness: 0 }, malzeme));
  if (renk) m.map = kopya(renk); else m.color.set(yedek || 0x888888);
  if (normal) { m.normalMap = kopya(normal); m.normalScale.set(normalGuc || 1, normalGuc || 1); }
  if (arm) { const a = kopya(arm); m.roughnessMap = a; m.aoMap = a; m.aoMapIntensity = 0.8; }
  else if (puruz) m.roughnessMap = kopya(puruz);
  return m;
}

// Model: her çağrıda yeni bir kopya döner. boy verilirse en büyük boyutu (ya da eksen boyutu) ona ölçeklenir.
export async function model(id, ayar = {}) {
  const g = await bir('m:' + id, () => gltfLoader.loadAsync(KOK + 'model/' + id + '.glb'));
  if (!g) return new THREE.Group();
  const o = g.scene.clone(true);
  // sec: bazı dosyalarda birden çok varyant yan yana durur (ör. paslı/temiz); yalnızca adı eşleşen üst düğümler kalır
  // ve kalanlar yatayda ortalanır.
  if (ayar.sec) {
    for (const c of [...o.children]) if (!ayar.sec.test(c.name)) o.remove(c);
    const b = new THREE.Box3().setFromObject(o), m = b.getCenter(new THREE.Vector3());
    for (const c of o.children) { c.position.x -= m.x; c.position.z -= m.z; }
  }
  o.traverse(m => { if (m.isMesh) { m.castShadow = ayar.golge !== false; m.receiveShadow = true; if (m.material && m.material.userData) m.material.userData.model = true; } });
  if (ayar.boy) { const b = new THREE.Box3().setFromObject(o), s = b.getSize(new THREE.Vector3()); o.scale.setScalar(ayar.boy / (ayar.eksen ? s[ayar.eksen] : Math.max(s.x, s.y, s.z))); }
  return o;
}

// HDRI: PMREM ortam haritası.
let pmrem = null, hdriYok = false;
// iOS'ta (ve güvenli hatta) HDRI/PMREM kullanılmaz: yarım kayan noktalı doku + hedef ister.
export const hdriKapat = () => { hdriYok = true; };
// PMREM kayan noktalı hedeflere çizer: cihaz bunu desteklemiyorsa ortam haritası kullanılmaz (sahne ışıklarla aydınlanır).
export function hdri(id, renderer) {
  if (hdriYok || !floatCizilir(renderer)) return kup(id);
  if (!pmrem) { pmrem = new THREE.PMREMGenerator(renderer); }
  return bir('h:' + id, () => hdrLoader.loadAsync(KOK + 'hdri/' + id + '.hdr').then(t => { t.mapping = THREE.EquirectangularReflectionMapping; const env = pmrem.fromEquirectangular(t).texture; t.dispose(); return env; }));
}

// iPhone (güvenli hat) ve kayan noktalı hedefi olmayan cihazlar: HDRI'nın çevrimdışı süzülmüş 8 bit küp haritası
// (scripts/firin/pmrem.py). Kayan noktalı hedef ya da PMREM üreticisi gerekmez; three.js bunu hazır PMREM olarak örnekler
// (isPMREMTexture). Atlas: satır başına bir pürüz düzeyi, her satırda 6 yüz. Değerler ölçekli: userData.olcek ile geri çevrilir.
let kupOlcek = null;
function kup(id) {
  return bir('k:' + id, async () => {
    if (!kupOlcek) kupOlcek = fetch(KOK + 'hdri/kup.json').then(r => r.json());
    const olcek = (await kupOlcek)[id]; if (!olcek) return null;
    const img = await new THREE.ImageLoader().loadAsync(KOK + 'hdri/' + id + '_kup.webp');
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(img, 0, 0);
    const boylar = [128, 64, 32, 16, 8, 4]; let y = 0;
    const duzeyler = boylar.map(N => { const yuzler = []; for (let f = 0; f < 6; f++) {
      const d = new THREE.DataTexture(new Uint8Array(k.getImageData(f * N, y, N, N).data.buffer), N, N); yuzler.push(d); } y += N; return yuzler; });
    const t = new THREE.CubeTexture(duzeyler[0]);
    t.mipmaps = duzeyler.slice(1).map(yz => ({ image: yz }));
    t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.SRGBColorSpace;
    t.generateMipmaps = false; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.isPMREMTexture = true; t.userData.olcek = 1 / olcek; t.needsUpdate = true;
    return t;
  });
}

// Pencere manzarası: gerçek fotoğraf (HDRI'dan düz perspektif kırpım, bkz. scripts/firin/manzara.py, ASSETS.md).
export function manzara(id) {
  return bir('z:' + id, () => resimYukle(KOK + 'manzara/' + id + '.jpg').then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }));
}
