import * as THREE from 'three';
import { MOODS } from './moods.js';
import { SETS } from './sets/index.js';
import { makeChar } from './character.js';
import { profil } from '../avatar/profil.js';
import { S } from '../engine/state.js';

// three.js sahnesi: ışıklar, mekân, karakterler, kamera.
//
// Oyun ilk olarak three.js r128 ile yazıldı. Yeni sürümlerde renk yönetimi açık geliyor ve ışıklar
// fiziksel birimlerle hesaplanıyor; eski görünümü korumak için renk yönetimi kapatılır ve ışık
// yoğunlukları eski ölçeğe çevrilir; nokta ışığı da eski mesafe zayıflamasını kullanır.
THREE.ColorManagement.enabled = false;
const LEGACY = Math.PI, PT_LEGACY = Math.PI;   // eski sürüm ışıkları PI ile çarpıyordu
THREE.ShaderChunk.lights_pars_begin = THREE.ShaderChunk.lights_pars_begin.replace(
  /float getDistanceAttenuation\(([^)]*)\) \{/,
  'float getDistanceAttenuation($1) {\n\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\treturn 1.0;'
);

let renderer = null, scene, camera, amb, key, pt, parts, setGroup = null, setName = null, setAnim = null;
const chars = {};                // key -> {g, x, show, s}
let curMood = MOODS.yali, curSet = 'yali', me = null;
const cv = document.getElementById('gl'), stage = document.getElementById('stage');
const tmpC = new THREE.Color();

export const has3d = () => !!renderer;

export function init3d() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
    scene = new THREE.Scene(); scene.background = new THREE.Color(MOODS.yali.bg); scene.fog = new THREE.Fog(MOODS.yali.bg, 14, 46);
    camera = new THREE.PerspectiveCamera(46, 1, 0.1, 120);
    amb = new THREE.AmbientLight(0xffffff, 0.6 * LEGACY); scene.add(amb);
    key = new THREE.DirectionalLight(0xffffff, 0.7 * LEGACY); key.position.set(4, 8, 6); scene.add(key); key.target.position.set(0, 0, -3); scene.add(key.target);
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.04; const sc = key.shadow.camera; sc.left = -12; sc.right = 12; sc.top = 12; sc.bottom = -12; sc.near = 1; sc.far = 40;
    scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3020, 0.12 * LEGACY));
    pt = new THREE.PointLight(0xffb060, 1.1 * PT_LEGACY, 14, 1.6); pt.position.set(0, 3.2, 1.2); scene.add(pt);
    const n = 220, arr = new Float32Array(n * 3); for (let i = 0; i < n; i++) { arr[i * 3] = (Math.random() - 0.5) * 11; arr[i * 3 + 1] = Math.random() * 4.5; arr[i * 3 + 2] = -6 + Math.random() * 8; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    parts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffd86a, size: 0.09, transparent: true, opacity: 0 })); scene.add(parts);
    resize(); return true;
  } catch (e) { renderer = null; return false; }
}

export function resize() {
  if (!renderer) return; const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.8 ? 62 : 46; camera.updateProjectionMatrix();
}

// Oyuncunun kendi avatarı (menüde ve avatar ekranında görünür).
export function buildMe() {
  if (!renderer) return; const keep = me ? me.userData.s : 0.001; if (me) scene.remove(me);
  me = makeChar({ renk: profil.renk, sac: profil.sac, fem: profil.hitap === 'h', ten: profil.ten, goz: profil.goz, sacModel: profil.sacModel, kas: profil.kas, kirpik: profil.kirpik, ruj: profil.ruj, far: profil.far, allik: profil.allik, liner: profil.liner, aks: profil.aks, yasli: false, ek: [] });
  me.position.set(0, 0, 0.2); scene.add(me); me.userData.s = keep; me.scale.setScalar(keep); me.visible = keep > 0.02;
}

export const currentSet = () => curSet;
export function loadSet(name) {
  const same = setName === name; curSet = name;
  if (!renderer || same) return;
  if (setGroup) scene.remove(setGroup);
  setGroup = new THREE.Group(); setAnim = SETS[name](setGroup) || null; scene.add(setGroup); setName = name;
  setGroup.traverse(m => { if (m.isMesh && m.material.isMeshLambertMaterial) { m.receiveShadow = true; const e = m.material.emissive; m.castShadow = !m.userData.golgesiz && (e.r + e.g + e.b) < 0.2; } });
}

// cast: { anahtar: karakter tanımı } (bölümün karakterleri)
export function loadCast(cast) {
  if (!renderer) return;
  for (const k in chars) { scene.remove(chars[k].g); delete chars[k]; }
  for (const k in cast) { const g = makeChar(cast[k]); scene.add(g); chars[k] = { g, x: 0, show: false, s: 0.001 }; }
}

// Sahnede görünecek karakterleri dizer.
export function stageCast(on) {
  if (!renderer) return; const n = on.length, portrait = camera.aspect < 0.8, gap = portrait ? 1.0 : 1.5;
  for (const k in chars) chars[k].show = false;
  on.forEach((k, i) => { const c = chars[k]; if (!c) return; c.show = true; c.x = (i - (n - 1) / 2) * gap; c.g.position.z = -0.6 - Math.abs(i - (n - 1) / 2) * 0.25; if (c.s < 0.01) c.g.position.x = c.x; });
}
// Testler için: sahnede görünen karakterler.
export const visibleCast = () => Object.keys(chars).filter(k => chars[k].show);
export function hideCast() { for (const k in chars) chars[k].show = false; }

export function setMood(name) {
  curMood = (name && name !== 'normal' && MOODS[name]) || MOODS[curSet];
  if (!renderer) stage.style.background = 'linear-gradient(#' + curMood.bg.toString(16).padStart(6, '0') + ', #0b0a0f)';
}

// Her karede çağrılır.
export function renderFrame(t, dt) {
  if (!renderer) return;
  const m = curMood, k = Math.min(1, dt * (m.hiz || 2.5));   // hiz: ruh hâli geçişinin hızı
  scene.background.lerp(tmpC.setHex(m.bg), k); scene.fog.color.copy(scene.background);
  amb.color.lerp(tmpC.setHex(m.amb[0]), k); amb.intensity += (m.amb[1] * LEGACY - amb.intensity) * k;
  key.color.lerp(tmpC.setHex(m.key[0]), k); key.intensity += (m.key[1] * LEGACY - key.intensity) * k;
  if (m.disko) pt.color.setHSL((t * 0.35) % 1, 1, 0.6); else pt.color.lerp(tmpC.setHex(m.pt[0]), k);
  pt.intensity += (m.pt[1] * PT_LEGACY - pt.intensity) * k;
  parts.material.opacity += ((m.part ? 0.9 : 0) - parts.material.opacity) * k; if (m.part) parts.material.color.lerp(tmpC.setHex(m.part), k);
  if (parts.material.opacity > 0.02) { const p = parts.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dt * (0.25 + (i % 5) * 0.08); if (y > 4.6) y = 0; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(t + i) * dt * 0.1); } p.needsUpdate = true; }
  if (setAnim) setAnim(t, m, dt);
  let sx = 0;
  for (const id in chars) { const c = chars[id], target = c.show ? 1 : 0.001; c.s += (target - c.s) * Math.min(1, dt * 7); c.g.visible = c.s > 0.02; c.g.scale.setScalar(c.s);
    c.g.position.x += (c.x - c.g.position.x) * Math.min(1, dt * 5);
    const talk = S.speaker === id; if (talk) sx = c.x;
    c.g.position.y = talk ? Math.abs(Math.sin(t * 7)) * 0.05 : Math.sin(t * 1.4 + c.x) * 0.012;
    c.g.rotation.y = Math.sin(t * 0.7 + c.x * 2) * 0.06 - c.x * 0.1;
    c.g.userData.head.rotation.x = talk ? Math.sin(t * 9) * 0.05 : 0; c.g.userData.head.rotation.z = Math.sin(t * 0.9 + c.x) * 0.03; }
  if (me) { const tg = S.playing ? 0.001 : 1; me.userData.s += (tg - me.userData.s) * Math.min(1, dt * 6); me.visible = me.userData.s > 0.02; me.scale.setScalar(me.userData.s); me.rotation.y = Math.sin(t * 0.6) * (S.creating ? 0.38 : 0.25); me.position.y = Math.sin(t * 1.4) * 0.012; }
  S.lookX += (sx * 0.55 - S.lookX) * Math.min(1, dt * 2);
  const portrait = camera.aspect < 0.8, inMenu = !S.playing, lookX = S.lookX;
  const sway = m === MOODS.sualti ? 0.18 : 0.06;
  camera.position.set(Math.sin(t * 0.25) * (inMenu ? 1.6 : 0.25) + lookX * 0.25, (portrait ? 1.75 : 1.6) + Math.sin(t * 0.6) * sway, (portrait ? 4.9 : 4.3) + (inMenu ? 1.2 : 0));
  camera.lookAt(lookX, portrait ? 0.95 : 1.12, -1.2);
  if (S.creating) { if (portrait) { camera.position.set(0, 1.72, 2.5); camera.lookAt(0, 1.0, 0.2); } else { camera.position.set(0.5, 1.7, 2.0); camera.lookAt(0.5, 1.5, 0.2); } }
  renderer.render(scene, camera);
}
