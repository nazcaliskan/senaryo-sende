import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { rnd } from '../prims.js';

// Sinematik gerçekçilik parçaları (kodla üretilir, dosya indirmez):
//   huzme()          : lamba/spot ışığının havadaki konisi (sahte hacimsel ışık; toplamalı, ucuz)
//   pencereHuzmesi() : pencereden giren güneş/ay ışığı kütlesi (dikdörtgen prizma)
//   toz()            : ışık hüzmesinde süzülen toz zerreleri
//   islakZemin()     : ıslak zemin/su birikintileri: yüksek kalitede düzlemsel yansıma (Reflector, yarım çözünürlük,
//                      dikey çizgisel bulanıklık: ıslak asfalttaki neon/lamba izleri), düşük kalitede parlak saydam
//                      katman (yansıma probu + nokta ışıkların parlaması)
//   neon()           : neon tabela (HDR parlak yazı + renkli nokta ışık, isteğe bağlı titreme)
//   kir()            : kir/aşınma çıkartmaları: duvar dibi kiri, yağmur akıntısı, zemin lekesi, köşe isi
const onbellek = new Map();
function tuval(anahtar, w, h, ciz, { srgb = false, tekrar = false } = {}) {
  if (onbellek.has(anahtar)) return onbellek.get(anahtar);
  const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (tekrar) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  onbellek.set(anahtar, t); return t;
}
const golgesiz = o => { o.userData.golgesiz = true; o.castShadow = false; return o; };

// Döşenebilir değer gürültüsü (fbm), 0..1
function gurultuAlani(N, tohum, oktav = 5, taban = 4) {
  const r = rnd(tohum), out = new Float32Array(N * N);
  let genlik = 1, top = 0;
  for (let o = 0; o < oktav; o++) {
    const n = taban << o, izgara = new Float32Array(n * n); for (let i = 0; i < n * n; i++) izgara[i] = r();
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / N * n, fy = y / N * n, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty), a = izgara[(y0 % n) * n + x0 % n], b = izgara[(y0 % n) * n + (x0 + 1) % n];
      const c = izgara[((y0 + 1) % n) * n + x0 % n], d = izgara[((y0 + 1) % n) * n + (x0 + 1) % n];
      out[y * N + x] += genlik * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
    }
    top += genlik; genlik *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= top;
  return out;
}

// Su birikintisi maskesi (R: birikinti 0..1, G/B: dalgacık bozulması)
function birikintiDoku(tohum = 3, oran = 0.5) {
  return tuval('birikinti' + tohum + oran, 256, 256, (k, w, h) => {
    const a = gurultuAlani(w, tohum), b = gurultuAlani(w, tohum + 17, 3, 16), img = k.createImageData(w, h);
    const esik = 0.62 - oran * 0.2;
    for (let i = 0; i < w * h; i++) {
      const v = Math.max(0, Math.min(1, (a[i] - esik) / 0.06));
      img.data[i * 4] = v * 255; img.data[i * 4 + 1] = b[i] * 255; img.data[i * 4 + 2] = b[(i + 37) % (w * h)] * 255; img.data[i * 4 + 3] = 255;
    }
    k.putImageData(img, 0, 0);
  }, { tekrar: true });
}

// ---------------------------------------------------------------- hacimsel ışık

const huzmeVert = `varying vec3 vN, vV; varying vec2 vUv; varying vec3 vP;
  void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
const huzmeFrag = `uniform vec3 renk; uniform float guc, zaman, kenar; varying vec3 vN, vV; varying vec2 vUv; varying vec3 vP;
  float h(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
  void main() {
    float yuz = pow(abs(dot(normalize(vN), normalize(vV))), kenar);
    float boy = pow(1.0 - vUv.y, 1.4) * smoothstep(0.0, 0.08, vUv.y);
    float t = 0.75 + 0.5 * n3(vP * 1.7 + vec3(0.0, -zaman * 0.15, zaman * 0.05));
    gl_FragColor = vec4(renk, yuz * boy * t * guc);
  }`;
const huzmeler = new Set();
function huzmeMat(renk, guc, kenar = 1.6) {
  const m = new THREE.ShaderMaterial({ uniforms: { renk: { value: new THREE.Color(renk) }, guc: { value: guc }, zaman: { value: 0 }, kenar: { value: kenar } },
    vertexShader: huzmeVert, fragmentShader: huzmeFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  huzmeler.add(m); return m;
}
// Hüzmeleri canlandırır (mekân anim'inden çağrılır)
export function huzmeAnim(t) { for (const m of huzmeler) m.uniforms.zaman.value = t; }

// Koni: bas (ışığın çıktığı nokta) -> son (zemindeki merkez). r0: kaynakta yarıçap, r1: sonda.
export function huzme(g, bas, son, { r0 = 0.08, r1 = 1.2, renk = 0xffd7a0, guc = 0.12, kenar = 1.6 } = {}) {
  const a = new THREE.Vector3(...bas), b = new THREE.Vector3(...son), L = a.distanceTo(b);
  const geo = new THREE.CylinderGeometry(r0, r1, L, 28, 1, true); geo.translate(0, -L / 2, 0);
  const o = golgesiz(new THREE.Mesh(geo, huzmeMat(renk, guc, kenar)));
  o.position.copy(a); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), b.clone().sub(a).normalize()); o.renderOrder = 5;
  g.add(o); return o;
}

// Pencere hüzmesi: merkez (pencere ortası), en/boy, pencerenin baktığı düzlem yönleri (sag, yukari) ve ışık yönü (içeri doğru).
export function pencereHuzmesi(g, merkez, en, boy, yon, { sag = [1, 0, 0], yukari = [0, 1, 0], uzunluk = 5, renk = 0xfff0d0, guc = 0.08, yayilma = 1.15 } = {}) {
  const c = new THREE.Vector3(...merkez), R = new THREE.Vector3(...sag).multiplyScalar(en / 2), U = new THREE.Vector3(...yukari).multiplyScalar(boy / 2), D = new THREE.Vector3(...yon).normalize().multiplyScalar(uzunluk);
  const k = [c.clone().sub(R).sub(U), c.clone().add(R).sub(U), c.clone().add(R).add(U), c.clone().sub(R).add(U)];
  const s = k.map(p => p.clone().sub(c).multiplyScalar(yayilma).add(c).add(D));
  const pos = [], uv = [];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; for (const [p, u, v] of [[k[i], 0, 0], [k[j], 1, 0], [s[j], 1, 1], [k[i], 0, 0], [s[j], 1, 1], [s[i], 0, 1]]) { pos.push(p.x, p.y, p.z); uv.push(u, v); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeVertexNormals();
  const m = new THREE.ShaderMaterial({ uniforms: { renk: { value: new THREE.Color(renk) }, guc: { value: guc }, zaman: { value: 0 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 renk; uniform float guc, zaman; varying vec2 vUv; varying vec3 vP;
      void main() { float e = pow(sin(3.14159 * vUv.x), 1.5); float b = pow(1.0 - vUv.y, 1.6) * smoothstep(0.0, 0.05, vUv.y);
        float d = 0.85 + 0.15 * sin(vP.x * 3.1 + vP.y * 2.3 + zaman * 0.3) * sin(vP.z * 2.7 - zaman * 0.2);
        gl_FragColor = vec4(renk, e * b * d * guc); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  huzmeler.add(m);
  const o = golgesiz(new THREE.Mesh(geo, m)); o.renderOrder = 5; g.add(o); return o;
}

// Toz zerreleri: kutu içinde (merkez, boyut) yavaşça süzülür. Döndürdüğü fonksiyon anim'de çağrılır.
export function toz(g, merkez, boyut, { sayi = 160, renk = 0xfff2d8, boy = 0.012, guc = 0.8, tohum = 5 } = {}) {
  const r = rnd(tohum), p = new Float32Array(sayi * 3), baz = new Float32Array(sayi * 3);
  for (let i = 0; i < sayi; i++) for (let a = 0; a < 3; a++) { baz[i * 3 + a] = merkez[a] + (r() - 0.5) * boyut[a]; p[i * 3 + a] = baz[i * 3 + a]; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const nok = golgesiz(new THREE.Points(geo, new THREE.PointsMaterial({ color: new THREE.Color(renk).multiplyScalar(guc), size: boy, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, map: yuvarlakDoku() })));
  g.add(nok);
  return t => {
    const at = geo.attributes.position;
    for (let i = 0; i < sayi; i++) { at.array[i * 3] = baz[i * 3] + Math.sin(t * 0.13 + i) * 0.12; at.array[i * 3 + 1] = merkez[1] - boyut[1] / 2 + ((baz[i * 3 + 1] - merkez[1] + boyut[1] / 2 + t * 0.02 * (0.3 + (i % 7) / 7)) % boyut[1]); at.array[i * 3 + 2] = baz[i * 3 + 2] + Math.cos(t * 0.11 + i * 1.3) * 0.12; }
    at.needsUpdate = true;
  };
}
function yuvarlakDoku() {
  return tuval('yuvarlak', 32, 32, (k, w) => { const gg = k.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(0.5, 'rgba(255,255,255,0.4)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = gg; k.fillRect(0, 0, w, w); }, { srgb: true });
}

// ---------------------------------------------------------------- ıslak zemin

const islakVert = `uniform mat4 textureMatrix; varying vec4 vR; varying vec2 vUv; varying vec3 vP;
  void main() { vUv = uv; vR = textureMatrix * vec4(position, 1.0); vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const islakFrag = `uniform sampler2D tDiffuse, maske; uniform vec3 color; uniform float guc, islaklik, koyu; uniform vec2 tekrar; varying vec4 vR; varying vec2 vUv; varying vec3 vP;
  void main() {
    vec3 mk = texture2D(maske, vUv * tekrar).rgb;
    float m = mk.r, wet = mix(islaklik, 1.0, m);
    vec2 bozul = (mk.gb - 0.5) * mix(0.05, 0.004, m);
    vec2 uv = vR.xy / vR.w + bozul;
    float sp = mix(0.016, 0.0025, m);
    vec3 r = vec3(0.0);
    for (int i = -3; i <= 3; i++) r += texture2D(tDiffuse, uv + vec2(0.0, float(i) * sp)).rgb * (1.0 - abs(float(i)) / 4.0);
    r *= 0.25;
    vec3 V = normalize(cameraPosition - vP);
    float fres = 0.02 + 0.98 * pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
    float k = wet * (0.12 + fres * 1.6) * guc;
    gl_FragColor = vec4(r * color * k, wet * koyu);
  }`;

// w x d alan, merkez (x, y, z). oran: birikinti oranı (0..1), islaklik: birikinti dışındaki ıslaklık (0..1).
export function islakZemin(g, w, d, x, y, z, { kalite = 'yuksek', oran = 0.5, islaklik = 0.35, guc = 1, koyu = 0.45, tohum = 3, olcek = 4 } = {}) {
  const maske = birikintiDoku(tohum, oran), tekrar = new THREE.Vector2(w / olcek, d / olcek);
  if (kalite !== 'dusuk' && typeof window !== 'undefined') {
    const pr = Math.min(window.devicePixelRatio || 1, 2), tw = Math.round(Math.min(1280, window.innerWidth * pr * 0.5)), th = Math.round(Math.min(900, window.innerHeight * pr * 0.5));
    const shader = { name: 'IslakZemin', uniforms: { color: { value: new THREE.Color(1, 1, 1) }, tDiffuse: { value: null }, textureMatrix: { value: null },
      maske: { value: maske }, guc: { value: guc }, islaklik: { value: islaklik }, koyu: { value: koyu }, tekrar: { value: tekrar } }, vertexShader: islakVert, fragmentShader: islakFrag };
    const r = new Reflector(new THREE.PlaneGeometry(w, d), { shader, textureWidth: tw, textureHeight: th, clipBias: 0.003, multisample: 0 });
    Object.assign(r.material, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, fog: false });
    r.material.uniforms.maske.value = maske; r.material.uniforms.tekrar.value = tekrar;
    r.rotation.x = -Math.PI / 2; r.position.set(x, y, z); golgesiz(r); r.renderOrder = 1; g.add(r); return r;
  }
  // düşük kalite: birikintiler parlak, koyu, saydam bir katman (yansıma probu ve ışıkların parlaması ile)
  const am = tuval('birikintiAlfa' + tohum + oran, 256, 256, (k, W, H) => {
    const src = maske.image.getContext('2d').getImageData(0, 0, W, H), img = k.createImageData(W, H);
    for (let i = 0; i < W * H; i++) { const v = Math.min(255, src.data[i * 4] * (1 - islaklik) + islaklik * 255 * 0.5); img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
    k.putImageData(img, 0, 0);
  }, { tekrar: true });
  const a = am.clone(); a.repeat.copy(tekrar); a.needsUpdate = true;
  const m = new THREE.MeshStandardMaterial({ color: 0x07080a, roughness: 0.06, metalness: 0, transparent: true, alphaMap: a, opacity: Math.min(1, koyu * 1.6), depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  m.userData.prob = true; m.userData.probGuc = 1.4 * guc;
  const o = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(w, d), m)); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); o.renderOrder = 1; g.add(o); return o;
}

// ---------------------------------------------------------------- neon

// neon tüpün çekirdeği: rengin açık tonu (saf beyaz değil, yoksa yazı beyaz kutu gibi patlar)
function cekirdek(css) { const c = new THREE.Color(css); c.lerp(new THREE.Color(1, 1, 1), 0.45); return '#' + c.getHexString(); }
export function neonDoku(yazi, { renk = '#ff3a6a', font = '700 92px "Segoe Script", "Brush Script MT", cursive', w = 512, h = 160, cerceve = true } = {}) {
  return tuval('neon' + yazi + renk + font + cerceve, w, h, (k) => {
    k.clearRect(0, 0, w, h); k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = font;
    for (const [blur, alfa, kal] of [[28, 0.55, 10], [12, 0.8, 6], [0, 1, 3]]) {
      k.shadowColor = renk; k.shadowBlur = blur; k.strokeStyle = blur ? renk : cekirdek(renk); k.globalAlpha = alfa; k.lineWidth = kal;
      k.strokeText(yazi, w / 2, h / 2 + 4);
      if (cerceve && k.roundRect) { k.beginPath(); k.roundRect(10, 10, w - 20, h - 20, 22); k.stroke(); }
    }
  }, { srgb: true });
}
// Neon tabela: (x, y, z) merkez, ry duvar yönü, en x boy metre. Döner: { grup, isik, anim(t) }
export function neon(g, yazi, x, y, z, { ry = 0, en = 1.6, boy = 0.5, renk = 0xff3a6a, guc = 3.2, isik = 2.5, menzil = 6, titreme = false, ...ayar } = {}) {
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry; g.add(grp);
  const css = '#' + new THREE.Color(renk).getHexString();
  const m = new THREE.MeshBasicMaterial({ map: neonDoku(yazi, { renk: css, ...ayar }), color: new THREE.Color(1, 1, 1).multiplyScalar(guc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: true });
  const p = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(en, boy), m)); p.position.z = 0.04; grp.add(p);
  const arka = golgesiz(new THREE.Mesh(new THREE.BoxGeometry(en * 1.02, boy * 1.04, 0.03), new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.4, metalness: 0.3 }))); arka.position.z = 0.012; grp.add(arka);
  let l = null;
  if (isik > 0) { l = new THREE.PointLight(renk, isik, menzil, 2); l.position.set(0, 0, 0.35); grp.add(l); }
  const taban = guc, tabanI = isik;
  return { grup: grp, isik: l, anim: t => {
    if (!titreme) return;
    const k = Math.sin(t * 37) > 0.94 || (Math.floor(t * 3) % 17 === 0 && Math.sin(t * 61) > 0) ? 0.25 : 1;
    m.color.setScalar(taban * k); if (l) l.intensity = tabanI * k;
  } };
}

// ---------------------------------------------------------------- kir ve aşınma

// tur: 'dip' (duvar dibi: alttan yükselen kir/rutubet), 'akinti' (yukarıdan aşağı yağmur izleri), 'leke' (zemin/duvar lekesi), 'is' (köşe/tavan isi)
function kirDoku(tur, tohum) {
  return tuval('kir' + tur + tohum, 256, 256, (k, w, h) => {
    const n = gurultuAlani(w, tohum * 7 + 1, 5, 4), ince = gurultuAlani(w, tohum * 7 + 2, 3, 32), img = k.createImageData(w, h), r = rnd(tohum);
    const akinti = new Float32Array(w); if (tur === 'akinti') for (let x = 0; x < w; x++) akinti[x] = r() < 0.12 ? 0.4 + r() * 0.6 : 0;
    for (let x = 1; x < w; x++) akinti[x] = Math.max(akinti[x], akinti[x - 1] * 0.55);
    for (let x = w - 2; x >= 0; x--) akinti[x] = Math.max(akinti[x], akinti[x + 1] * 0.55);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, v = y / (h - 1), u = x / (w - 1), kenarU = Math.min(1, Math.min(u, 1 - u) * 6);
      let a = 0;
      if (tur === 'dip') a = Math.pow(v, 2.2) * (0.55 + 0.9 * n[i]) * (0.8 + 0.4 * ince[i]);
      else if (tur === 'akinti') a = akinti[x] * Math.pow(1 - v, 0.6) * Math.max(0, 1 - v * (0.7 + n[i])) * (0.6 + 0.6 * ince[i]) + 0.15 * Math.pow(1 - v, 3) * n[i];
      else if (tur === 'is') a = Math.pow(1 - v, 2.5) * (0.5 + n[i]) * kenarU;
      else { const dx = u - 0.5, dy = v - 0.5; a = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) * 2.1) * (n[i] * 1.6 - 0.25) * (0.7 + 0.5 * ince[i]); }
      if (tur !== 'leke' && tur !== 'is') a *= kenarU;
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = 255; img.data[i * 4 + 3] = Math.max(0, Math.min(255, a * 255));
    }
    k.putImageData(img, 0, 0);
  }, { srgb: true });
}
// Kir çıkartması: w x h düzlem; varsayılan olarak +z'ye bakar (duvara yapıştırmak için ry, zemine için rx = -PI/2).
export function kir(g, tur, w, h, x, y, z, { ry = 0, rx = 0, renk = 0x2a2018, guc = 0.6, tohum = 1 } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: renk, map: kirDoku(tur, tohum), transparent: true, opacity: guc, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 });
  const o = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(w, h), m)); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); g.add(o); return o;
}

// ---------------------------------------------------------------- vitrin

// Dükkân vitrini içi (ışıklı): arka duvar ışığı, raflarda renkli ürünler, tezgâh. tur: 'bufe' | 'kuyumcu' | 'eczane' | 'lokanta' | 'manav'
export function vitrinDoku(tur = 'bufe', tohum = 1) {
  return tuval('vitrin' + tur + tohum, 256, 192, (k, w, h) => {
    const r = rnd(tohum * 31 + 7);
    const taban = { bufe: ['#fff2d0', '#c88a3a'], kuyumcu: ['#fff4d8', '#a87a2a'], eczane: ['#f4fbff', '#a8c8d8'], lokanta: ['#ffe0b0', '#8a4a22'], manav: ['#fff6d8', '#9a7a3a'] }[tur] || ['#fff2d0', '#c88a3a'];
    const gr = k.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, taban[0]); gr.addColorStop(1, taban[1]); k.fillStyle = gr; k.fillRect(0, 0, w, h);
    const raf = tur === 'lokanta' ? 1 : 4;
    for (let s = 0; s < raf; s++) {
      const y = 18 + s * 36; k.fillStyle = 'rgba(60,40,24,0.75)'; k.fillRect(0, y + 28, w, 4);
      for (let x = 4; x < w - 8;) {
        const bw = tur === 'kuyumcu' ? 10 + r() * 8 : 6 + r() * 14, bh = 10 + r() * 18;
        const renk = tur === 'kuyumcu' ? `hsl(${40 + r() * 12},${70 + r() * 20}%,${45 + r() * 25}%)` : tur === 'eczane' ? `hsl(${r() < 0.5 ? 200 : 350},${30 + r() * 40}%,${60 + r() * 30}%)` : `hsl(${r() * 360},${50 + r() * 40}%,${35 + r() * 30}%)`;
        k.fillStyle = renk; k.fillRect(x, y + 28 - bh, bw, bh); k.fillStyle = 'rgba(255,255,255,0.25)'; k.fillRect(x + 1, y + 28 - bh, 2, bh);
        x += bw + 1 + (r() < 0.1 ? 8 : 0);
      }
    }
    if (tur === 'lokanta') for (let i = 0; i < 3; i++) { k.fillStyle = 'rgba(60,30,16,0.85)'; k.fillRect(20 + i * 80, 120, 50, 8); k.fillRect(40 + i * 80, 128, 8, 40); k.fillStyle = 'rgba(255,255,255,0.7)'; k.fillRect(22 + i * 80, 114, 46, 6); }
    k.fillStyle = 'rgba(40,26,16,0.85)'; k.fillRect(0, h - 40, w, 40);                    // tezgâh
    if (r() < 0.7) { k.fillStyle = 'rgba(30,20,14,0.85)'; const x = 60 + r() * 120; k.beginPath(); k.ellipse(x, h - 74, 11, 13, 0, 0, 7); k.fill(); k.fillRect(x - 15, h - 62, 30, 30); }   // içerideki kişi
  }, { srgb: true });
}
