import * as THREE from 'three';
import { MOODS } from './moods.js';
import { setModulu } from './sets/index.js';
import { makeChar } from './character.js';
import { doku, model, hdri, varlikDinle } from './varlik.js';
import { CizimBayragi, BASAMAKLAR, sonrakiBasamak, siyahMi, sinamaGecti, zamanAsimi, floatCizilir } from './guvenlik.js';
import { postKur } from './post.js';
import { profil } from '../avatar/profil.js';
import { S, azHareket } from '../engine/state.js';
import { k2Aktif } from '../karakter2d/ayar2d.js';
import { kadro2dYukle, kadro2dSahne, kadro2dGizle, kadro2dGorunen, kadro2dSatir, kadro2dTon, kadro2dOyuncu } from '../karakter2d/sahne2d.js';
import { oyuncu2d } from '../karakter2d/profil2d.js';

// three.js sahnesi: ışıklar, mekân, karakterler, kamera.
// Gerçekçi boru hattı: renk yönetimi açık, HDRI ortam ışığı (mekâna göre), yumuşak (VSM) gölgeler,
// mekâna yerleştirilen tek seferlik yansıma probu (CubeCamera; parlak zemin, cam, metal, ıslak asfalt yerel ortamı yansıtır),
// post.js: AgX ton eşleme + renk derecelendirme, bloom, alan derinliği, AO. Mekânlar ayrı dosyalardadır ve ilk kullanıldıklarında yüklenir.

// Performans: kalite iki kademelidir. 'yuksek' (güçlü masaüstü): VSM gölgeler, GTAO, alan derinliği, MSAA x4, düzlemsel yansımalar,
// yansıma probları. 'dusuk' (telefon, zayıf GPU): PCF gölge, yalnızca bloom + son geçiş, prob/yansıma yok, düşük piksel yoğunluğu.
// Sahne yalnızca bir şey değiştiğinde çizilir (ruh hâli geçişi, kamera hareketi, mekân yüklenmesi); mekânın kendi küçük
// animasyonları (su, alev, toz) sınırlı kare hızıyla (ORTAM_FPS; hafifte yalnızca yağmur/toz/alev) çizilir; ekran tamamen
// örtülüyken hiç çizilmez.
let renderer = null, scene, camera, amb, key, pt, parts, post = null, kalite = 'yuksek';
const ORTAM_FPS = { yuksek: 30, dusuk: 15 };
const PIKSEL_SINIRI = { yuksek: 4.2e6, dusuk: 1.0e6 };   // çizilen piksel sayısının üst sınırı (devicePixelRatio buna göre kısılır)
let sonCizim = -1, birikenDt = 0, cizimSayisi = 0;
// Yeniden çizim bayrağı (guvenlik.js): yükleme, ruh hâli, kalite ve boyut değişimi kaldırır; çizilen her kare azaltır.
// Güvenlik ağı devreye girerse (bayrak.surekli) sahne her kare çizilir.
const bayrak = new CizimBayragi(3);
let dogrudan = false;          // güvenlik basamağı 'dogrudan': post-processing yok, sahne doğrudan ekrana
let siyahIzle = 0, siyahSon = 0, hatAdi = 'normal';   // ilk saniyelerde ekranın gerçekten çizildiğini denetleme
let setGroup = null, setName = null, setAnim = null, setBilgi = {}, setKayit = null;
const chars = {};                // key -> {g, x, show, s}
let curMood = MOODS.yali, curSet = 'yali', me = null;
const cv = document.getElementById('gl'), stage = document.getElementById('stage');
const tmpC = new THREE.Color(), tmpV = new THREE.Vector3();

export const has3d = () => !!renderer;

export function init3d() {
  try {
    // Kenar yumuşatma post.js'in MSAA hedefinde yapılır; ekran tamponunda ayrıca MSAA gereksiz (boşa bellek ve bant genişliği).
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, stencil: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(pikselOrani());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = true;
    kalite = cihazGucu(); S.kalite = kalite;
    scene = new THREE.Scene(); scene.background = new THREE.Color(MOODS.yali.bg); scene.fog = new THREE.Fog(MOODS.yali.bg, 18, 60);
    camera = new THREE.PerspectiveCamera(46, 1, 0.1, 5000);
    // ortam ışığı: yarımküre (üstten gök rengi, alttan koyu zemin yansıması) düz ambient'ten daha doğal gölgelenir
    amb = new THREE.HemisphereLight(0xffffff, 0x2a2420, 0.2); scene.add(amb);
    key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(4, 8, 6); scene.add(key); key.target.position.set(0, 0, -3); scene.add(key.target);
    key.castShadow = true; key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02; key.shadow.radius = 6; key.shadow.blurSamples = 12;
    golgeAyarla();
    const sc = key.shadow.camera; sc.left = -10; sc.right = 10; sc.top = 10; sc.bottom = -10; sc.near = 1; sc.far = 30;
    pt = new THREE.PointLight(0xffb060, 8, 0, 2); pt.position.set(0, 2.9, 1.2); scene.add(pt);
    const n = 220, arr = new Float32Array(n * 3); for (let i = 0; i < n; i++) { arr[i * 3] = (Math.random() - 0.5) * 11; arr[i * 3 + 1] = Math.random() * 4.5; arr[i * 3 + 2] = -6 + Math.random() * 8; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    parts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffd86a, size: 0.05, transparent: true, opacity: 0, depthWrite: false })); scene.add(parts);
    post = postKur(renderer, scene, camera); post.kalite(kalite);
    resize(); hattiDogrula(); setMood();
    varlikDinle(() => yenidenCiz(2));                       // geç gelen doku/model/HDRI mutlaka ekrana yansısın
    cv.addEventListener('webglcontextrestored', () => { if (post) post.kalite(kalite); resize(); hattiDogrula(); yenidenCiz(5); });
    return true;
  } catch (e) { console.warn(e); renderer = null; return false; }
}

export function resize() {
  if (!renderer) return;
  // iOS ana ekran uygulaması açılırken innerWidth/innerHeight bir an 0 olabilir: 0 boyutlu hedef "incomplete" kalır.
  const w = Math.max(1, window.innerWidth || cv.clientWidth || screen.width || 1), h = Math.max(1, window.innerHeight || cv.clientHeight || screen.height || 1);
  sonBoyut = w + 'x' + h;
  renderer.setPixelRatio(pikselOrani());
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.8 ? 60 : 44; camera.updateProjectionMatrix();
  if (post) { post.boyut(w, h, renderer.getPixelRatio()); post.ao(kalite !== 'dusuk' && Math.min(w, h) >= 560); }   // telefonda AO kapalı
  yenidenCiz(3);
}
let sonBoyut = '';

// ---------------------------------------------------------------- siyah ekran güvenlik ağı (bkz. guvenlik.js)

// Sahneyi o anki hatla çizer: post-processing zinciri ya da (güvenli basamakta) doğrudan ekrana.
function cizSahne(poz) {
  if (post && !dogrudan) post.ciz(poz); else renderer.render(scene, camera);
}
// Ekran tamponundan (çizimden hemen sonra, aynı görevde) ortadaki bölgeden 3x3 piksel okur.
function pikselOku() {
  const gl = renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(4 * 9), p = new Uint8Array(4);
  renderer.setRenderTarget(null);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    gl.readPixels(Math.floor(w * (0.25 + i * 0.25)), Math.floor(h * (0.25 + j * 0.25)), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); px.set(p, (i * 3 + j) * 4);
  }
  return px;
}
// Hat sınaması: sahne boş ve gri arka planla çizilir, ekranın ortası aydınlık mı bakılır. Hemen ardından gerçek sahne
// yeniden çizilir (tarayıcı yalnızca görevin son karesini gösterir; gri kare görünmez).
const SINAMA = new THREE.Color(0.5, 0.5, 0.5);
function hatSina() {
  const gizli = []; for (const o of scene.children) if (o.visible) { o.visible = false; gizli.push(o); }
  const bg = scene.background, env = scene.environment; let px = null;
  try { scene.background = SINAMA; scene.environment = null; cizSahne(1); px = pikselOku(); }
  catch (e) { console.warn('Hat sınaması:', e); }
  finally { scene.background = bg; scene.environment = env; for (const o of gizli) o.visible = true; }
  try { cizSahne(renderer.toneMappingExposure); } catch (e) { /* bir sonraki karede yeniden denenir */ }
  return sinamaGecti(px);
}
// Hat çalışmıyorsa (ör. RGBA16F/MSAA hedefi desteklenmiyor) çalışana kadar bir basamak iner.
function hattiDogrula() {
  if (!renderer) return true;
  if (!post) { dogrudan = true; return hatSina(); }
  for (let i = 0; i < BASAMAKLAR.length; i++) {
    dogrudan = post.durum().dogrudan;
    if ((dogrudan || post.tamamMi()) && hatSina()) { hatAdi = BASAMAKLAR[post.basamak()]; return true; }
    const b = post.basamak(); if (b >= BASAMAKLAR.length - 1) break;
    console.warn('Çizim hattı çalışmıyor (' + BASAMAKLAR[b] + '), daha güvenli hatta geçiliyor:', BASAMAKLAR[sonrakiBasamak(b)], post.durum());
    post.basamak(sonrakiBasamak(b));
  }
  dogrudan = post.durum().dogrudan; hatAdi = BASAMAKLAR[post.basamak()]; yenidenCiz(3);
  return false;
}
// Son çare: yeni mekân gösterildikten 3 sn sonra ekran hâlâ simsiyahsa hat yeniden sınanır (bozuksa çalışana kadar
// inilir), hafif kaliteye geçilir ve sahne her kare çizilir.
function siyahaKarsi(px) {
  siyahIzle = 0;
  if (!siyahMi(px)) return;
  console.warn('Ekran 3 sn sonra hâlâ siyah: güvenli kalite ve sürekli çizim.', post && post.durum());
  hattiDogrula();
  if (kalite !== 'dusuk') setKalite('dusuk');
  bayrak.surekli = true; yenidenCiz(5);
}
// Yeni mekân ekrana gelince 3 sn sonra bir kez okunur.
function siyahIzlemeBaslat() { siyahIzle = performance.now(); siyahSon = siyahIzle + 3000; }
// Testler ve hata ayıklama için: çizim hattının durumu.
export const hatDurumu = () => Object.assign({ hat: hatAdi, dogrudan, surekli: bayrak.surekli }, post ? post.durum() : {});

// Piksel yoğunluğu: kaliteye göre üst sınır (yüksek 2, hafif 1,25) ve toplam piksel sınırı (4K ekranlarda da akıcı).
function pikselOrani() {
  const dpr = window.devicePixelRatio || 1, w = window.innerWidth, h = window.innerHeight;
  const ust = Math.min(dpr, kalite === 'dusuk' ? 1.25 : 2), sinir = Math.sqrt(PIKSEL_SINIRI[kalite] / Math.max(1, w * h));
  return Math.max(0.6, Math.min(ust, sinir));
}

// Cihazın gücü (Otomatik kalite): yazılım GPU'su, telefon/tablet, az bellek ya da zayıf tümleşik GPU -> 'dusuk'.
export function cihazGucu() {
  let gpu = '';
  try { const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); gpu = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''); } catch (e) { /* bilinmiyor */ }
  const nav = navigator, ua = nav.userAgent || '';
  const dokunmatik = (nav.maxTouchPoints || 0) > 1 && !!window.matchMedia && matchMedia('(pointer: coarse)').matches;
  const mobil = /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(ua) || dokunmatik;
  const bellek = nav.deviceMemory || 8, cekirdek = nav.hardwareConcurrency || 8;
  if (/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i.test(gpu)) return 'dusuk';
  if (mobil || bellek < 4 || cekirdek <= 2) return 'dusuk';
  if (/mali|adreno|powervr|videocore|intel.*(hd graphics|uhd graphics 6\d\d|hd \d{3,4}\b)/i.test(gpu)) return 'dusuk';
  return 'yuksek';
}
// Gölge: yüksekte yumuşak VSM 2048, hafifte PCF 1024 ve yalnızca sahne değişince güncellenir.
function golgeAyarla() {
  const dusuk = kalite === 'dusuk';
  renderer.shadowMap.type = dusuk ? THREE.PCFShadowMap : THREE.VSMShadowMap;
  renderer.shadowMap.autoUpdate = !dusuk; renderer.shadowMap.needsUpdate = true;
  const sz = dusuk ? 1024 : 2048; key.shadow.mapSize.set(sz, sz); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; }
}
// Sahnenin yeniden çizilmesini ister (n kare).
export function yenidenCiz(n = 2) { bayrak.iste(n); if (renderer && !renderer.shadowMap.autoUpdate) renderer.shadowMap.needsUpdate = true; }
export const cizimSayaci = () => cizimSayisi;

// Oyuncunun kendi avatarı (menüde ve avatar ekranında görünür).
export function buildMe() {
  if (k2Aktif()) { kadro2dOyuncu(oyuncu2d()); return; }
  if (!renderer) return; const keep = me ? me.userData.s : 0.001; if (me) scene.remove(me);
  me = makeChar({ anahtar: 'oyuncu', renk: profil.renk, sac: profil.sac, fem: profil.hitap === 'h', ten: profil.ten, goz: profil.goz, sacModel: profil.sacModel, kas: profil.kas, kirpik: profil.kirpik, ruj: profil.ruj, far: profil.far, allik: profil.allik, liner: profil.liner, aks: profil.aks, yasli: false,
    yuz: profil.yuz, vucut: profil.vucut, yas: profil.yas, sakal: profil.sakal, ek: profil.hitap === 'b' ? ['ceket'] : [] });
  me.position.set(0, 0, 0.2); scene.add(me); me.userData.s = keep; me.scale.setScalar(keep); me.visible = keep > 0.02;
}

// ---------------------------------------------------------------- mekânlar (geç yükleme)

const kurulu = new Map();          // ad -> Promise<{ grup, anim, bilgi }>
const hazirlar = new Set();        // kurulumu bitmiş mekânlar
const bekle = ms => new Promise(r => setTimeout(r, ms));
// Mekânı arka planda kurar (sahneye eklemeden). Aynı mekân ikinci kez kurulmaz.
// HDRI ortam ışığı beklenmez (en çok 250 ms): geç gelirse mekân ekrandayken eklenir. Gölgelendiriciler, sahne çizilmeden
// önce paralel derlenir (compileAsync; KHR_parallel_shader_compile) ki mekân ilk göründüğünde takılma olmasın.
export function setHazirla(name) {
  if (!renderer) return Promise.resolve(null);
  if (!kurulu.has(name)) kurulu.set(name, (async () => {
    const mod = (await setModulu(name)).default, grup = new THREE.Group(), k0 = kalite;
    const ctx = { doku, model, kalite, renderer, scene };
    const envP = mod.hdri ? hdri(mod.hdri, renderer) : Promise.resolve(null);
    const anim = await mod.kur(grup, ctx);
    grup.traverse(m => { if (m.isMesh) { m.receiveShadow = true; if (m.castShadow === undefined || m.castShadow === false) { const e = m.material && m.material.emissive; m.castShadow = !m.userData.golgesiz && !(e && e.r + e.g + e.b > 0.6); } if (m.userData.golgesiz) m.castShadow = false; } });
    const k = { grup, anim: typeof anim === 'function' ? anim : null, bilgi: Object.assign({ env: null }, mod.bilgi || {}), kalite: k0 };
    const env = await Promise.race([envP, bekle(250).then(() => undefined)]);
    if (env !== undefined) k.bilgi.env = env;
    else envP.then(e => { k.bilgi.env = e; if (setKayit === k) { scene.environment = e; yenidenCiz(); } });
    await derle(grup, k.bilgi.env);
    hazirlar.add(name);
    return k;
  })().catch(e => { console.warn('Mekân kurulamadı:', name, e); kurulu.delete(name); return null; }));
  return kurulu.get(name);
}
// Gölgelendiricileri sahnenin gerçek çizim koşullarıyla (post.js'in HDR hedefi, ortam haritası, ışıklar) önceden derler.
async function derle(grup, env) {
  if (!renderer.compileAsync || !post) return;
  const oncekiEnv = scene.environment, onceki = renderer.getRenderTarget();
  try {
    scene.environment = env || null; renderer.setRenderTarget(dogrudan ? null : post.hedef());
    const p = renderer.compileAsync(grup, camera, scene);
    renderer.setRenderTarget(onceki); scene.environment = oncekiEnv;
    await zamanAsimi(p, 2500);                 // bazı sürücülerde söz hiç çözülmez: mekân yine de gösterilir
  } catch (e) { renderer.setRenderTarget(onceki); scene.environment = oncekiEnv; }
}

export const currentSet = () => curSet;
let setIstek = 0;
// İlk açılışta menünün arkasındaki mekân: menü çizildikten sonra, başka bir mekân istenmemişse yüklenir.
export function ilkMekan(name) { if (renderer && !setIstek && !setName) loadSet(name); }
export function loadSet(name) {
  const same = setName === name; curSet = name;
  if (!renderer) return Promise.resolve();
  // Ekrandaki mekân yeniden istendi: bekleyen başka bir yükleme iptal edilir, tuval gizli kalmaz.
  if (same) { if (cv.classList.contains('bekliyor')) { setIstek++; cv.classList.remove('bekliyor'); goster = false; } yenidenCiz(); return Promise.resolve(); }
  const istek = ++setIstek;
  // Mekân hazır değilse tuval gizlenir (arkada ruh hâlinin rengi görünür); hazır olunca yumuşakça belirir.
  // Yükleme takılsa ya da başarısız olsa da tuval en geç 4 sn sonra yeniden görünür.
  if (!hazirlar.has(name)) { cv.classList.add('bekliyor'); setTimeout(() => { if (istek === setIstek) { cv.classList.remove('bekliyor'); yenidenCiz(); } }, 4000); }
  return setHazirla(name).then(k => {
    if (istek !== setIstek) return;
    if (!k) { cv.classList.remove('bekliyor'); yenidenCiz(); return; }
    if (setGroup) scene.remove(setGroup);
    setGroup = k.grup; setAnim = k.anim; setBilgi = k.bilgi; scene.add(setGroup); setName = name; setKayit = k;
    scene.environment = k.bilgi.env || null;
    if (!k.prob) k.probZaman = performance.now() + 600;          // ışıklar yeni ruh hâline otursun, sonra prob çekilir (bkz. renderFrame)
    scene.background = k.bilgi.gok ? null : new THREE.Color(curMood.bg);
    const sis = k.bilgi.sis || [18, 60]; scene.fog.near = sis[0]; scene.fog.far = sis[1];
    key.position.fromArray(k.bilgi.isikYon || [4, 8, 6]);
    yenidenCiz(3); goster = true; siyahIzlemeBaslat();
  }, e => { console.warn(e); if (istek === setIstek) { cv.classList.remove('bekliyor'); yenidenCiz(); } });
}
let goster = false;   // yeni mekânın ilk karesi çizilince tuval görünür olur

// Yansıma probu: mekânın ortasından bir kez küp harita çekilir (PMREM ile pürüzlülüğe göre bulanıklaşır) ve parlak
// malzemelere (roughness < 0.45, metal ya da userData.prob) yerel ortam haritası olarak verilir. Model malzemeleri
// mekânlar arasında paylaşıldığı için kopyalanır; mekânın kendi malzemeleri yerinde değiştirilir.
function probCek(k) {
  if (kalite === 'dusuk' || dogrudan || !floatCizilir(renderer)) { k.prob = true; return; }   // hafif kalitede (ya da güvenli hatta) prob yok
  const boy = 256;
  const rt = new THREE.WebGLCubeRenderTarget(boy, { type: THREE.HalfFloatType });
  const cc = new THREE.CubeCamera(0.05, 300, rt); cc.position.fromArray(k.bilgi.prob || [0, 1.5, -1.5]); cc.updateMatrixWorld(true);
  const pg = parts.visible; parts.visible = false; cc.update(renderer, scene); parts.visible = pg;
  const kopya = new Map();
  k.grup.traverse(o => {
    const m = o.material; if (!o.isMesh || !m || Array.isArray(m) || !m.isMeshStandardMaterial || m.envMap || m.userData.probYok) return;
    if (!(m.userData.prob || m.roughness < 0.45 || m.metalness > 0.6)) return;
    if (!m.userData.model) { m.envMap = rt.texture; m.envMapIntensity = m.userData.probGuc || 1; m.needsUpdate = true; return; }   // mekânın kendi malzemesi: yerinde
    let c = kopya.get(m); if (!c) { c = m.clone(); c.envMap = rt.texture; c.envMapIntensity = 1; kopya.set(m, c); }          // paylaşılan model malzemesi: kopya
    o.material = c;
  });
  k.prob = rt; yenidenCiz();
}

// ---------------------------------------------------------------- karakterler

let curCast = {};
// cast: { anahtar: karakter tanımı } (bölümün karakterleri)
export function loadCast(cast) {
  curCast = cast || {};
  if (k2Aktif()) { kadro2dYukle(curCast, S.world && S.world.id); return; }
  if (!renderer) return;
  for (const k in chars) { scene.remove(chars[k].g); delete chars[k]; }
  for (const k in cast) { const g = makeChar(Object.assign({ anahtar: k }, cast[k])); scene.add(g); chars[k] = { g, x: 0, show: false, s: 0.001 }; }
}

// Modeller (ya da kalite) değişince bütün karakterleri yeniden kurar; sahnedeki yerleri korunur.
export function rebuildChars() {
  if (!renderer || k2Aktif()) return;
  const eski = {}; for (const k in chars) eski[k] = chars[k];
  loadCast(curCast);
  for (const k in chars) if (eski[k]) { const e = eski[k], c = chars[k]; Object.assign(c, { x: e.x, show: e.show, s: e.s }); c.g.position.copy(e.g.position); c.g.scale.setScalar(e.s); c.g.visible = e.g.visible; }
  buildMe();
}

// Avatar ekranı: parmakla döndürme ve yüze yakınlaşma.
let meRot = 0, yakin = false, surukleniyor = false;
export function avatarDondur(dx) { meRot += dx * 0.012; surukleniyor = true; }
export function avatarBirak() { surukleniyor = false; }
export function avatarYakin(v) { yakin = v === undefined ? !yakin : v; return yakin; }

// Kalite: piksel yoğunluğu, gölge çözünürlüğü, post-processing.
export function setKalite(k) {
  const degisti = k !== kalite; kalite = k; S.kalite = k; document.documentElement.classList.toggle('hafif', k === 'dusuk'); if (!renderer) return;
  if (post) post.kalite(k);
  golgeAyarla(); resize(); if (degisti) hattiDogrula();
  // Kurulmuş mekânlar eski kaliteyle (yansıma, su) kurulmuştur: önbellek boşaltılır, ekrandaki mekân yeniden kurulur.
  if (degisti && kurulu.size) {
    kurulu.clear(); hazirlar.clear();
    const ad = setName; setName = null;
    if (ad) loadSet(ad);
  }
}
export const kaliteAdi = () => kalite;

// Sahnede görünecek karakterleri dizer.
export function stageCast(on) {
  if (k2Aktif()) { kadro2dSahne(on); return; }
  if (!renderer) return; const n = on.length, portrait = camera.aspect < 0.8, gap = portrait ? 0.85 : 1.25;
  for (const k in chars) chars[k].show = false;
  on.forEach((k, i) => { const c = chars[k]; if (!c) return; c.show = true; c.x = (i - (n - 1) / 2) * gap; c.g.position.z = -0.6 - Math.abs(i - (n - 1) / 2) * 0.25; if (c.s < 0.01) c.g.position.x = c.x; });
}
// Testler için: sahnede görünen karakterler.
export const visibleCast = () => k2Aktif() ? kadro2dGorunen() : Object.keys(chars).filter(k => chars[k].show);
export function hideCast() { kadro2dGizle(); for (const k in chars) chars[k].show = false; }
// Satır gösterilince (2D karakterlerin ifadesi ve ağız hareketi için)
export function satirGoster(k, metin, mood) { if (k2Aktif()) kadro2dSatir(k, metin, mood); }

export function setMood(name) {
  curMood = (name && name !== 'normal' && MOODS[name]) || MOODS[curSet] || MOODS.yali;
  if (k2Aktif()) kadro2dTon(name && name !== 'normal' ? name : null);
  // Tuvalin arkası: mekân yüklenirken (ya da WebGL yoksa) ruh hâlinin rengi görünür.
  stage.style.background = 'linear-gradient(#' + curMood.bg.toString(16).padStart(6, '0') + ', #0b0a0f)';
  yenidenCiz(3);
}

// ---------------------------------------------------------------- kare

const camP = new THREE.Vector3(0, 1.6, 4), camL = new THREE.Vector3(0, 1.2, -1); let camIlk = true;

// Aynı mekânda yeni sahne: kamera hafifçe yana kayıp yaklaşır, sonra yerine süzülür (kesme ya da sıçrama yok).
const DOLLY_SURE = 3.2;
let dollyT = -1, dollyYon = 1;
export function kameraKay() { if (!renderer || azHareket()) return; dollyYon = -dollyYon; dollyT = 0; }
const yumusak = x => x * x * (3 - 2 * x);
function dollyZarf(dt) {
  if (dollyT < 0) return 0;
  dollyT += dt; const p = dollyT / DOLLY_SURE;
  if (p >= 1) { dollyT = -1; return 0; }
  return p < 0.28 ? yumusak(p / 0.28) : yumusak((1 - p) / 0.72);
}

// Ekran tamamen örtülü mü (siyah karartma, bölüm açılışı, bölüm sonu): o zaman sahne çizilmez.
const ortuler = ['fade', 'acilis', 'bolumSonu'].map(id => document.getElementById(id));
function ortulu() {
  const [f, a, b] = ortuler;
  return (f && f.classList.contains('on') && getComputedStyle(f).opacity === '1') || (a && a.classList.contains('on') && !a.classList.contains('kapan')) ||
    (b && b.classList.contains('on') && !b.classList.contains('ozetli'));
}
const yak = (a, b) => Math.abs(a - b);

// Her karede çağrılır; sahne yalnızca gerektiğinde çizilir. Çizildiyse true döner (kare hızı ölçümü için).
export function renderFrame(t, dt) {
  if (!renderer) return false;
  if (window.innerWidth + 'x' + window.innerHeight !== sonBoyut && window.innerWidth > 0 && window.innerHeight > 0) resize();   // kaçırılan boyut değişimi
  const m = curMood, k = Math.min(1, dt * (m.hiz || 2.5));   // hiz: ruh hâli geçişinin hızı
  // ruh hâli geçişi: hedefe yaklaşırken değişim ölçülür (oturunca çizim durur)
  let fark = 0;
  if (scene.background) { const b = scene.background; fark += yak(b.r, tmpC.setHex(m.bg).r) + yak(b.g, tmpC.g) + yak(b.b, tmpC.b); b.lerp(tmpC, k); scene.fog.color.copy(b); }
  else { const f = scene.fog.color; tmpC.setHex(m.sis || m.bg); fark += yak(f.r, tmpC.r) + yak(f.g, tmpC.g) + yak(f.b, tmpC.b); f.lerp(tmpC, k); }
  tmpC.setHex(m.amb[0]); fark += yak(amb.color.r, tmpC.r) + yak(amb.color.g, tmpC.g) + yak(amb.color.b, tmpC.b);
  amb.color.lerp(tmpC, k); amb.groundColor.copy(amb.color).multiplyScalar(0.35);
  fark += yak(amb.intensity, m.amb[1] * 1.6) + yak(key.intensity, m.key[1]) + yak(renderer.toneMappingExposure, m.poz || 1);
  amb.intensity += (m.amb[1] * 1.6 - amb.intensity) * k;
  tmpC.setHex(m.key[0]); fark += yak(key.color.r, tmpC.r) + yak(key.color.g, tmpC.g) + yak(key.color.b, tmpC.b);
  key.color.lerp(tmpC, k); key.intensity += (m.key[1] - key.intensity) * k;
  if (m.disko) pt.color.setHSL((t * 0.35) % 1, 1, 0.6); else { tmpC.setHex(m.pt[0]); fark += yak(pt.color.r, tmpC.r) + yak(pt.color.g, tmpC.g) + yak(pt.color.b, tmpC.b); pt.color.lerp(tmpC, k); }
  const ptHedef = m.pt[1] * (m.alev ? 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 23 + 1) : 1);
  if (!m.alev) fark += yak(pt.intensity, ptHedef);
  pt.intensity += (ptHedef - pt.intensity) * Math.max(k, m.alev ? 0.5 : 0);
  const envHedef = m.env !== undefined ? m.env : 0.6;
  fark += yak(scene.environmentIntensity, envHedef);
  scene.environmentIntensity += (envHedef - scene.environmentIntensity) * k;
  renderer.toneMappingExposure += ((m.poz || 1) - renderer.toneMappingExposure) * k;
  fark += yak(parts.material.opacity, m.part ? 0.9 : 0);
  parts.material.opacity += ((m.part ? 0.9 : 0) - parts.material.opacity) * k; if (m.part) parts.material.color.lerp(tmpC.setHex(m.part), k);
  if (post) fark += post.guncelle(m, k);

  let sx = 0, konusan = false, canli = false;
  for (const id in chars) { const c = chars[id], target = c.show ? 1 : 0.001; c.s += (target - c.s) * Math.min(1, dt * 7); c.g.visible = c.s > 0.02; c.g.scale.setScalar(c.s);
    c.g.position.x += (c.x - c.g.position.x) * Math.min(1, dt * 5);
    if (c.g.visible) canli = true;
    const talk = S.speaker === id; if (talk) { sx = c.x; konusan = true; }
    if (c.g.userData.insan) {               // gerçekçi model: nefes, göz kırpma, konuşma
      if (c.g.visible) c.g.userData.update(t, dt, talk);
      c.g.rotation.y = Math.sin(t * 0.3 + c.x * 2) * 0.04 - c.x * 0.12;
    } else {
      c.g.position.y = talk ? Math.abs(Math.sin(t * 7)) * 0.05 : Math.sin(t * 1.4 + c.x) * 0.012;
      c.g.rotation.y = Math.sin(t * 0.7 + c.x * 2) * 0.06 - c.x * 0.1;
      c.g.userData.head.rotation.x = talk ? Math.sin(t * 9) * 0.05 : 0; c.g.userData.head.rotation.z = Math.sin(t * 0.9 + c.x) * 0.03;
    } }
  if (me) { const tg = S.playing ? 0.001 : 1; me.userData.s += (tg - me.userData.s) * Math.min(1, dt * 6); me.visible = me.userData.s > 0.02; me.scale.setScalar(me.userData.s);
    if (me.visible) canli = true;
    if (!S.creating) { meRot *= Math.max(0, 1 - dt * 2); yakin = false; }
    me.rotation.y = meRot + (surukleniyor ? 0 : Math.sin(t * 0.6) * (S.creating ? (yakin ? 0.12 : 0.3) : 0.25));
    if (me.userData.insan) { if (me.visible) me.userData.update(t, dt, false); } else me.position.y = Math.sin(t * 1.4) * 0.012; }
  S.lookX += (sx * 0.55 - S.lookX) * Math.min(1, dt * 2);

  // Kamera: konuşana yumuşak dönüş, konuşurken ve karar anında hafif yaklaşma. 2D karakterlerde (DOM katmanı sabit)
  // kamera salınımı yoktur: arka plan karakterlerin altında kaymasın ve sahne oturunca çizim dursun.
  const portrait = camera.aspect < 0.8, lookX = S.lookX, salin = canli ? 1 : 0;
  const sway = (m === MOODS.sualti ? 0.18 : 0.04) * salin;
  const hp = tmpHp, hl = tmpHl;
  if (S.creating) {
    const yY = me && me.userData.yuzY ? me.userData.yuzY : 1.66;
    // Avatar, panelin kapatmadığı alana sığdırılır: dikey ekranda panelin üstüne, yatayda soluna.
    const kart = document.querySelector('#profil .pcard'), r = kart ? kart.getBoundingClientRect() : null, W = innerWidth, H = innerHeight;
    const ustAlan = portrait && r ? Math.max(H * 0.3, r.top) : H, solAlan = !portrait && r ? Math.max(W * 0.4, r.left) : W;
    const tanF = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const hedefBoy = yakin ? 0.42 : 2.05, gorunur = hedefBoy * H / ustAlan, d = gorunur / 2 / tanF;
    const merkezY = yakin ? yY - 0.03 : yY * 0.53;
    camera.setViewOffset(W, H, portrait ? 0 : (W - solAlan) / 2, portrait ? (H - ustAlan) / 2 : 0, W, H);
    hp.set(0, merkezY + (yakin ? 0.02 : 0.15), 0.2 + d); hl.set(0, merkezY, 0.2);
  } else if (camera.view && camera.view.enabled) camera.clearViewOffset();
  if (S.creating) {
  } else if (!S.playing) {
    hp.set(Math.sin(t * 0.25) * 1.4 * salin, (portrait ? 1.7 : 1.6) + Math.sin(t * 0.6) * sway, portrait ? 5.6 : 5.0); hl.set(0, portrait ? 0.95 : 1.12, -1.2);
  } else {
    const yaklas = (konusan ? 0.35 : 0) + (S.kararAni ? 0.7 : 0);
    hp.set(Math.sin(t * 0.25) * 0.2 * salin + lookX * 0.3, (portrait ? 1.7 : 1.58) + Math.sin(t * 0.6) * sway - (S.kararAni ? 0.08 : 0), (portrait ? 4.4 : 3.8) - yaklas);
    hl.set(lookX, portrait ? 1.05 : 1.22, -1.2);
    const z = dollyZarf(dt);
    if (z > 0) { hp.x += dollyYon * 0.32 * z; hp.z -= 0.38 * z; hl.x += dollyYon * 0.12 * z; }
  }
  if (camIlk) { camP.copy(hp); camL.copy(hl); camIlk = false; }
  const kamFark = camP.distanceTo(hp) + camL.distanceTo(hl);
  const kc = Math.min(1, dt * (S.creating ? 5 : 2.2)); camP.lerp(hp, kc); camL.lerp(hl, kc);
  camera.position.copy(camP); camera.lookAt(camL);
  if (S.debugCam) { camera.position.fromArray(S.debugCam[0]); camera.lookAt(...S.debugCam[1]); }   // testler için

  // prob: ruh hâli geçişi (arka plan, ortam ve ana ışık) oturunca ya da en geç 5 sn sonra bir kez çekilir
  if (setKayit && !setKayit.prob && setKayit.probZaman && performance.now() > setKayit.probZaman && (performance.now() > setKayit.probZaman + 4400 || fark < 0.03)) {
    try { probCek(setKayit); } catch (e) { setKayit.prob = true; console.warn(e); } }

  // Çizim kararı: geçiş/kamera hareketi/3D karakter varsa her kare; yalnızca mekânın küçük animasyonları varsa ORTAM_FPS ile.
  birikenDt += dt;
  const siyahSirasi = !!siyahIzle && performance.now() >= siyahSon;   // 3 sn doldu: denetim için bir kare çizilsin
  const hareket = bayrak.gerekli || siyahSirasi || fark > 0.002 || kamFark > 0.0015 || dollyT >= 0 || canli || S.creating || !!S.debugCam;
  // hafif kalitede mekân animasyonu (su, perde, lamba titremesi) için çizilmez: sahne oturunca tamamen durur; yalnızca
  // ruh hâlinin parçası olan yağmur/toz, alev ve disko ışığı düşük kare hızıyla sürer.
  const ortam = (!!setAnim && kalite !== 'dusuk') || parts.material.opacity > 0.02 || !!m.disko || !!m.alev;
  let ciz = hareket || (ortam && t - sonCizim >= 1 / ORTAM_FPS[kalite] - 0.004);
  if (ciz && ortulu()) ciz = false;
  if (!ciz) return false;
  const adt = Math.min(0.25, birikenDt); birikenDt = 0; sonCizim = t;
  if (parts.material.opacity > 0.02) { const p = parts.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = m.yagis ? p.getY(i) - adt * (5 + (i % 5)) : p.getY(i) + adt * (0.25 + (i % 5) * 0.08); if (y > 4.6) y = 0; if (y < 0) y = 4.6; p.setY(i, y); p.setX(i, p.getX(i) + (m.yagis ? adt * 0.4 : Math.sin(t + i) * adt * 0.1)); if (p.getX(i) > 5.5) p.setX(i, -5.5); } p.needsUpdate = true; }
  if (setAnim) setAnim(t, m, adt);
  if (!renderer.shadowMap.autoUpdate && (hareket && (fark > 0.002 || canli))) renderer.shadowMap.needsUpdate = true;
  if (post) post.odak(camera.position.distanceTo(camL) + 0.6);
  try { cizSahne(renderer.toneMappingExposure); }
  catch (e) { console.warn('Çizim hatası:', e); if (post && post.basamak() < BASAMAKLAR.length - 1) { post.basamak(sonrakiBasamak(post.basamak())); dogrudan = post.durum().dogrudan; } yenidenCiz(3); }
  // yeni mekân gösterildikten 3 sn sonra: ekran gerçekten çiziliyor mu (9 piksel, bir kez)
  if (siyahSirasi && setKayit && !goster) { try { siyahaKarsi(pikselOku()); } catch (e) { siyahIzle = 0; } }
  bayrak.cizildi();
  cizimSayisi++;
  if (goster && setName === curSet) { goster = false; cv.classList.remove('bekliyor'); }
  return true;
}
const tmpHp = new THREE.Vector3(), tmpHl = new THREE.Vector3();
void tmpV;
