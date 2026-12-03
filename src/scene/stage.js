import * as THREE from 'three';
import { MOODS } from './moods.js';
import { setModulu } from './sets/index.js';
import { makeChar } from './character.js';
import { doku, model, hdri } from './varlik.js';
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

let renderer = null, scene, camera, amb, key, pt, parts, post = null, kalite = 'yuksek';
let setGroup = null, setName = null, setAnim = null, setBilgi = {}, setKayit = null;
const chars = {};                // key -> {g, x, show, s}
let curMood = MOODS.yali, curSet = 'yali', me = null;
const cv = document.getElementById('gl'), stage = document.getElementById('stage');
const tmpC = new THREE.Color(), tmpV = new THREE.Vector3();

export const has3d = () => !!renderer;

export function init3d() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
    scene = new THREE.Scene(); scene.background = new THREE.Color(MOODS.yali.bg); scene.fog = new THREE.Fog(MOODS.yali.bg, 18, 60);
    camera = new THREE.PerspectiveCamera(46, 1, 0.1, 5000);
    // ortam ışığı: yarımküre (üstten gök rengi, alttan koyu zemin yansıması) düz ambient'ten daha doğal gölgelenir
    amb = new THREE.HemisphereLight(0xffffff, 0x2a2420, 0.2); scene.add(amb);
    key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(4, 8, 6); scene.add(key); key.target.position.set(0, 0, -3); scene.add(key.target);
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02; key.shadow.radius = 6; key.shadow.blurSamples = 12;
    const sc = key.shadow.camera; sc.left = -10; sc.right = 10; sc.top = 10; sc.bottom = -10; sc.near = 1; sc.far = 30;
    pt = new THREE.PointLight(0xffb060, 8, 0, 2); pt.position.set(0, 2.9, 1.2); scene.add(pt);
    const n = 220, arr = new Float32Array(n * 3); for (let i = 0; i < n; i++) { arr[i * 3] = (Math.random() - 0.5) * 11; arr[i * 3 + 1] = Math.random() * 4.5; arr[i * 3 + 2] = -6 + Math.random() * 8; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    parts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffd86a, size: 0.05, transparent: true, opacity: 0, depthWrite: false })); scene.add(parts);
    post = postKur(renderer, scene, camera); post.kalite(kalite);
    resize(); return true;
  } catch (e) { console.warn(e); renderer = null; return false; }
}

export function resize() {
  if (!renderer) return; const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.8 ? 60 : 44; camera.updateProjectionMatrix();
  if (post) { post.boyut(w, h, renderer.getPixelRatio()); post.ao(kalite !== 'dusuk' && Math.min(w, h) >= 560); }   // telefonda AO kapalı
}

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
// Mekânı arka planda kurar (sahneye eklemeden). Aynı mekân ikinci kez kurulmaz.
export function setHazirla(name) {
  if (!renderer) return Promise.resolve(null);
  if (!kurulu.has(name)) kurulu.set(name, (async () => {
    const mod = (await setModulu(name)).default, grup = new THREE.Group();
    const ctx = { doku, model, kalite, renderer, scene };
    const [anim, env] = await Promise.all([mod.kur(grup, ctx), mod.hdri ? hdri(mod.hdri, renderer) : null]);
    grup.traverse(m => { if (m.isMesh) { m.receiveShadow = true; if (m.castShadow === undefined || m.castShadow === false) { const e = m.material && m.material.emissive; m.castShadow = !m.userData.golgesiz && !(e && e.r + e.g + e.b > 0.6); } if (m.userData.golgesiz) m.castShadow = false; } });
    return { grup, anim: typeof anim === 'function' ? anim : null, bilgi: Object.assign({ env }, mod.bilgi || {}) };
  })().catch(e => { console.warn('Mekân kurulamadı:', name, e); kurulu.delete(name); return null; }));
  return kurulu.get(name);
}

export const currentSet = () => curSet;
let setIstek = 0;
export function loadSet(name) {
  const same = setName === name; curSet = name;
  if (!renderer || same) return Promise.resolve();
  const istek = ++setIstek;
  return setHazirla(name).then(k => {
    if (!k || istek !== setIstek) return;
    if (setGroup) scene.remove(setGroup);
    setGroup = k.grup; setAnim = k.anim; setBilgi = k.bilgi; scene.add(setGroup); setName = name; setKayit = k;
    scene.environment = k.bilgi.env || null;
    if (!k.prob) k.probZaman = performance.now() + 600;          // ışıklar yeni ruh hâline otursun, sonra prob çekilir (bkz. renderFrame)
    scene.background = k.bilgi.gok ? null : new THREE.Color(curMood.bg);
    const sis = k.bilgi.sis || [18, 60]; scene.fog.near = sis[0]; scene.fog.far = sis[1];
    key.position.fromArray(k.bilgi.isikYon || [4, 8, 6]);
  });
}

// Yansıma probu: mekânın ortasından bir kez küp harita çekilir (PMREM ile pürüzlülüğe göre bulanıklaşır) ve parlak
// malzemelere (roughness < 0.45, metal ya da userData.prob) yerel ortam haritası olarak verilir. Model malzemeleri
// mekânlar arasında paylaşıldığı için kopyalanır; mekânın kendi malzemeleri yerinde değiştirilir.
function probCek(k) {
  const boy = kalite === 'dusuk' ? 128 : 256;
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
  k.prob = rt;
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
  kalite = k; if (!renderer) return;
  renderer.setPixelRatio(k === 'dusuk' ? 1 : Math.min(window.devicePixelRatio || 1, 2)); if (post) post.kalite(k);
  const sz = k === 'dusuk' ? 1024 : 2048; key.shadow.mapSize.set(sz, sz); if (key.shadow.map) { key.shadow.map.dispose(); key.shadow.map = null; }
  resize();
}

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
  if (!renderer) stage.style.background = 'linear-gradient(#' + curMood.bg.toString(16).padStart(6, '0') + ', #0b0a0f)';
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

export function renderFrame(t, dt) {
  if (!renderer) return;
  const m = curMood, k = Math.min(1, dt * (m.hiz || 2.5));   // hiz: ruh hâli geçişinin hızı
  if (scene.background) { scene.background.lerp(tmpC.setHex(m.bg), k); scene.fog.color.copy(scene.background); } else scene.fog.color.lerp(tmpC.setHex(m.sis || m.bg), k);
  amb.color.lerp(tmpC.setHex(m.amb[0]), k); amb.groundColor.copy(amb.color).multiplyScalar(0.35); amb.intensity += (m.amb[1] * 1.6 - amb.intensity) * k;
  key.color.lerp(tmpC.setHex(m.key[0]), k); key.intensity += (m.key[1] - key.intensity) * k;
  if (m.disko) pt.color.setHSL((t * 0.35) % 1, 1, 0.6); else pt.color.lerp(tmpC.setHex(m.pt[0]), k);
  pt.intensity += (m.pt[1] * (m.alev ? 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 23 + 1) : 1) - pt.intensity) * Math.max(k, m.alev ? 0.5 : 0);
  scene.environmentIntensity += ((m.env !== undefined ? m.env : 0.6) - scene.environmentIntensity) * k;
  renderer.toneMappingExposure += ((m.poz || 1) - renderer.toneMappingExposure) * k;
  parts.material.opacity += ((m.part ? 0.9 : 0) - parts.material.opacity) * k; if (m.part) parts.material.color.lerp(tmpC.setHex(m.part), k);
  if (parts.material.opacity > 0.02) { const p = parts.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = m.yagis ? p.getY(i) - dt * (5 + (i % 5)) : p.getY(i) + dt * (0.25 + (i % 5) * 0.08); if (y > 4.6) y = 0; if (y < 0) y = 4.6; p.setY(i, y); p.setX(i, p.getX(i) + (m.yagis ? dt * 0.4 : Math.sin(t + i) * dt * 0.1)); if (p.getX(i) > 5.5) p.setX(i, -5.5); } p.needsUpdate = true; }
  if (setAnim) setAnim(t, m, dt);
  let sx = 0, konusan = false;
  for (const id in chars) { const c = chars[id], target = c.show ? 1 : 0.001; c.s += (target - c.s) * Math.min(1, dt * 7); c.g.visible = c.s > 0.02; c.g.scale.setScalar(c.s);
    c.g.position.x += (c.x - c.g.position.x) * Math.min(1, dt * 5);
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
    if (!S.creating) { meRot *= Math.max(0, 1 - dt * 2); yakin = false; }
    me.rotation.y = meRot + (surukleniyor ? 0 : Math.sin(t * 0.6) * (S.creating ? (yakin ? 0.12 : 0.3) : 0.25));
    if (me.userData.insan) { if (me.visible) me.userData.update(t, dt, false); } else me.position.y = Math.sin(t * 1.4) * 0.012; }
  S.lookX += (sx * 0.55 - S.lookX) * Math.min(1, dt * 2);

  // Kamera: konuşana yumuşak dönüş, konuşurken ve karar anında hafif yaklaşma.
  const portrait = camera.aspect < 0.8, lookX = S.lookX;
  const sway = m === MOODS.sualti ? 0.18 : 0.04;
  const hp = new THREE.Vector3(), hl = new THREE.Vector3();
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
    hp.set(Math.sin(t * 0.25) * 1.4, (portrait ? 1.7 : 1.6) + Math.sin(t * 0.6) * sway, portrait ? 5.6 : 5.0); hl.set(0, portrait ? 0.95 : 1.12, -1.2);
  } else {
    const yak = (konusan ? 0.35 : 0) + (S.kararAni ? 0.7 : 0);
    hp.set(Math.sin(t * 0.25) * 0.2 + lookX * 0.3, (portrait ? 1.7 : 1.58) + Math.sin(t * 0.6) * sway - (S.kararAni ? 0.08 : 0), (portrait ? 4.4 : 3.8) - yak);
    hl.set(lookX, portrait ? 1.05 : 1.22, -1.2);
    const z = dollyZarf(dt);
    if (z > 0) { hp.x += dollyYon * 0.32 * z; hp.z -= 0.38 * z; hl.x += dollyYon * 0.12 * z; }
  }
  if (camIlk) { camP.copy(hp); camL.copy(hl); camIlk = false; }
  const kc = Math.min(1, dt * (S.creating ? 5 : 2.2)); camP.lerp(hp, kc); camL.lerp(hl, kc);
  camera.position.copy(camP); camera.lookAt(camL);
  if (S.debugCam) { camera.position.fromArray(S.debugCam[0]); camera.lookAt(...S.debugCam[1]); }   // testler için

  // prob: ruh hâli geçişi (arka plan, ortam ve ana ışık) oturunca ya da en geç 5 sn sonra bir kez çekilir
  if (setKayit && !setKayit.prob && setKayit.probZaman && performance.now() > setKayit.probZaman && (performance.now() > setKayit.probZaman + 4400 ||
      (Math.abs(amb.intensity - m.amb[1] * 1.6) + Math.abs(key.intensity - m.key[1]) + Math.abs(scene.environmentIntensity - (m.env !== undefined ? m.env : 0.6)) < 0.03 &&
       (!scene.background || Math.abs(scene.background.r - tmpC.setHex(m.bg).r) + Math.abs(scene.background.g - tmpC.g) + Math.abs(scene.background.b - tmpC.b) < 0.01)))) { try { probCek(setKayit); } catch (e) { setKayit.prob = true; console.warn(e); } }
  if (post) { post.odak(camera.position.distanceTo(camL) + 0.6); post.ciz(m, k, renderer.toneMappingExposure); } else renderer.render(scene, camera);
}
void tmpV;
