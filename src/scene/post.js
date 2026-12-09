import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { CopyShader } from 'three/examples/jsm/shaders/CopyShader.js';
import { hedefAyari, floatCizilir } from './guvenlik.js';

// Görüntü hattı (sinematik): sahne MSAA'lı, derinlik dokulu bir HDR hedefe çizilir; sonra
//   yüksek kalite: GTAO (ortam kapatma) -> alan derinliği (bokeh, arka plan hafif flu) -> bloom -> son geçiş
//   düşük kalite (telefon): bloom (çeyrek çözünürlük) -> son geçiş
// Son geçiş: pozlama, beyaz dengesi, fiziksel vinyet, kromatik sapma (yalnızca yüksek kalitede), AgX ton eşleme
// ("punchy" görünüm), film benzeri renk derecelendirme (S eğrisi, doygunluk, gölgeler soğuk / ışıklar sıcak bölünmüş ton,
// hafif kalkık siyahlar), parlaklığa bağlı ince film greni ve sRGB çıkışı.
// Değerler ruh hâline göre yumuşakça değişir (moods.js: bloom, vinyet, sicaklik, doygunluk, ao, kontrast, tonlama, dof, ca, gren).

// AgX (Blender/Filament; three.js'teki uygulamanın aynısı) + görünüm (power/saturation) parametreleri.
const AGX = `
  const mat3 LIN_SRGB_TO_REC2020 = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
  const mat3 LIN_REC2020_TO_SRGB = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  vec3 agxSigmoid(vec3 x) {
    vec3 x2 = x * x, x4 = x2 * x2;
    return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
  }
  vec3 agx(vec3 color, float guc, float doy) {
    const mat3 ins = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
    const mat3 outs = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
    const float minEv = -12.47393, maxEv = 4.026069;
    color = LIN_SRGB_TO_REC2020 * color;
    color = ins * color;
    color = clamp((log2(max(color, 1e-10)) - minEv) / (maxEv - minEv), 0.0, 1.0);
    color = agxSigmoid(color);
    // görünüm: "punchy" benzeri (kontrast ve doygunluk)
    float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = pow(max(color, 0.0), vec3(guc));
    color = l + doy * (color - l);
    color = outs * color;
    color = pow(max(vec3(0.0), color), vec3(2.2));
    color = LIN_REC2020_TO_SRGB * color;
    return clamp(color, 0.0, 1.0);
  }
`;

const SonGecis = {
  uniforms: {
    tDiffuse: { value: null }, poz: { value: 1 }, vinyet: { value: 0.35 }, sicaklik: { value: 0 }, doygunluk: { value: 1 },
    zaman: { value: 0 }, gren: { value: 0.035 }, ca: { value: 0 }, kontrast: { value: 1 }, tonlama: { value: 1 },
    agxGuc: { value: 1.4 }, agxDoy: { value: 1.18 }, oran: { value: 1 }, cozunurluk: { value: new THREE.Vector2(1, 1) }
  },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float poz, vinyet, sicaklik, doygunluk, zaman, gren, ca, kontrast, tonlama, agxGuc, agxDoy, oran;
    uniform vec2 cozunurluk; varying vec2 vUv;
    ${AGX}
    float h(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
    vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    void main() {
      vec2 d = vUv - 0.5;
      vec3 c;
      if (ca > 0.0) {                      // kromatik sapma: kenarlara doğru artan, çok ince
        vec2 o = d * dot(d, d) * ca * 0.007;
        c = vec3(texture2D(tDiffuse, vUv - o).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + o).b);
      } else c = texture2D(tDiffuse, vUv).rgb;
      c *= poz;
      c *= vec3(1.0 + sicaklik * 0.12, 1.0 + sicaklik * 0.015, 1.0 - sicaklik * 0.12);         // beyaz dengesi
      vec2 dv = d * vec2(oran, 1.0) / max(oran, 1.0);
      c *= mix(1.0, smoothstep(1.05, 0.15, length(dv) * 1.35), vinyet);                     // fiziksel (doğrusal) vinyet
      c = agx(c, agxGuc, agxDoy);
      vec3 s = srgb(c);
      s = mix(s, s * s * (3.0 - 2.0 * s), 0.35 * kontrast);                                  // film S eğrisi
      float l = dot(s, vec3(0.2126, 0.7152, 0.0722));
      s = mix(vec3(l), s, doygunluk);
      s += tonlama * (vec3(-0.018, 0.004, 0.026) * (1.0 - l) * (1.0 - l) + vec3(0.022, 0.008, -0.022) * l * l);   // bölünmüş ton
      s = s * 0.994 + 0.005;                                                                   // hafif kalkık siyahlar
      float g = h(vUv * cozunurluk + fract(zaman) * 811.0) + h(vUv * cozunurluk * 1.31 - fract(zaman * 1.7) * 613.0) - 1.0;
      s += g * gren * (0.35 + 0.65 * (1.0 - abs(l * 2.0 - 1.0)));                            // gren orta tonlarda belirgin
      gl_FragColor = vec4(clamp(s, 0.0, 1.0), 1.0);
    }`
};

// Alan derinliği: derinlik dokusundan bulanıklık çemberi (CoC); Vogel diski üzerinde 20 örnek.
// Bir örnek ancak kendi CoC'si o uzaklığı kapsıyorsa sayılır: netteki öndeki nesneler arkaya hale olarak taşmaz.
const AlanDerinligi = {
  uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, yakin: { value: 0.1 }, uzak: { value: 5000 }, odak: { value: 5 }, aralik: { value: 7 },
    azami: { value: 3 }, piksel: { value: new THREE.Vector2(1, 1) } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `#include <packing>
    uniform sampler2D tDiffuse, tDepth; uniform float yakin, uzak, odak, aralik, azami; uniform vec2 piksel; varying vec2 vUv;
    float z(vec2 uv) { return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, yakin, uzak); }
    float coc(float d) { return azami * (smoothstep(0.0, 1.0, (d - odak) / aralik) + 0.6 * smoothstep(0.0, 1.0, (odak * 0.45 - d) / (odak * 0.35))); }
    void main() {
      vec4 c0 = texture2D(tDiffuse, vUv);
      float r0 = coc(z(vUv));
      if (r0 < 0.35) { gl_FragColor = c0; return; }
      vec3 acc = c0.rgb; float top = 1.0;
      for (int i = 0; i < 20; i++) {
        float fi = float(i);
        float r = sqrt((fi + 0.5) / 20.0) * r0, a = fi * 2.39996;
        vec2 uv = vUv + vec2(cos(a), sin(a)) * r * piksel;
        float rs = coc(z(uv));
        float w = smoothstep(r - 1.0, r + 0.5, rs);
        vec3 s = texture2D(tDiffuse, uv).rgb;
        w *= 1.0 + 1.5 * smoothstep(1.0, 4.0, dot(s, vec3(0.3, 0.6, 0.1)));     // parlak noktalar bokeh diski olur
        acc += s * w; top += w;
      }
      gl_FragColor = vec4(acc / top, c0.a);
    }`
};

// Sahneyi MSAA'lı, derinlik dokulu HDR hedefe çizer, sonra rengi zincire kopyalar.
class SahnePass extends Pass {
  constructor(scene, camera) {
    super(); this.scene = scene; this.camera = camera;
    this.rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(1, 1) });
    this.kopya = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(CopyShader.uniforms), vertexShader: CopyShader.vertexShader, fragmentShader: CopyShader.fragmentShader, depthTest: false, depthWrite: false }));
  }
  setSize(w, h) { this.rt.setSize(w, h); }
  render(renderer, writeBuffer) {
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(this.scene, this.camera);
    this.kopya.material.uniforms.tDiffuse.value = this.rt.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.kopya.render(renderer);
  }
}

const VARSAYILAN = { bloom: 0.5, vinyet: 0.35, sicaklik: 0, doygunluk: 1, ao: 0.85, kontrast: 1, tonlama: 1, dof: 1, ca: 1, gren: 1 };

export function postKur(renderer, scene, camera) {
  const composer = new EffectComposer(renderer);
  const sahne = new SahnePass(scene, camera); composer.addPass(sahne);
  // GTAO: yarım çözünürlükte, az örnekle; sonuç sahne rengiyle çarpılır.
  const ao = new GTAOPass(scene, camera, 256, 256);
  ao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.5, thickness: 1.2, scale: 1.0, samples: 12, distanceFallOff: 1.0 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 12 });
  ao.blendIntensity = 0.85; composer.addPass(ao);
  // saydam nesneler (cam, tül, bardak, ışık hüzmeleri, hale sprite'ları) AO derinliğine yazılmasın: arkalarındaki eşyalar
  // doğru kararsın (sprite'lar yazılırsa gökyüzünde lamba çevresinde siyah kareler oluşur)
  ao._overrideVisibility = function () {
    const cache = this._visibilityCache;
    this.scene.traverse(o => { const m = o.material; if (o.visible && (o.isPoints || o.isSprite || o.isLine || o.isLine2 || (o.isMesh && m && !Array.isArray(m) && m.transparent))) { o.visible = false; cache.push(o); } });
  };
  const dof = new ShaderPass(AlanDerinligi); dof.uniforms.tDepth.value = sahne.rt.depthTexture; composer.addPass(dof);
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.45, 1.0);
  composer.addPass(bloom);
  const son = new ShaderPass(SonGecis); composer.addPass(son);
  let aoAcik = true, mod = 'yuksek', W = 1, H = 1, PR = 1, basamak = 0;
  const ayar = Object.assign({}, VARSAYILAN);

  // Cihazın hedef desteği (bkz. guvenlik.js): kayan noktalı hedefe çizebiliyor mu, RGBA16F için hangi MSAA örnek
  // sayıları destekleniyor. Desteklenmeyen biçim/örnek sayısı çerçeve tamponunu "incomplete" bırakır: ekran simsiyah olur.
  const gl = renderer.getContext();
  const floatRT = floatCizilir(renderer);
  let ornekDestek = null;
  try { const v = gl.getInternalformatParameter(gl.RENDERBUFFER, floatRT ? gl.RGBA16F : gl.RGBA8, gl.SAMPLES); if (v && v.length !== undefined) ornekDestek = Array.from(v); } catch (e) { /* bilinmiyor: sınama yakalar */ }
  // Zincirdeki bütün ara hedefler (sahne, composer, bloom, AO): biçimleri birlikte değişir.
  function hedefler() {
    const l = [];
    for (const o of [sahne, composer, ao, bloom]) for (const k in o) { const v = o[k];
      if (v && v.isRenderTarget) l.push(v); else if (Array.isArray(v)) for (const x of v) if (x && x.isRenderTarget) l.push(x); }
    return [...new Set(l)];
  }
  let secim = null;
  function uygula() {
    secim = hedefAyari({ floatRT, ornekDestek, istenen: mod === 'dusuk' ? 2 : 4, basamak });
    const tur = secim.tur === 'half' ? THREE.HalfFloatType : THREE.UnsignedByteType;
    for (const rt of hedefler()) { let d = false;
      for (const t of rt.textures || [rt.texture]) if (t.type !== tur) { t.type = tur; d = true; }
      if (rt === sahne.rt && rt.samples !== secim.ornek) { rt.samples = secim.ornek; d = true; }
      if (d) rt.dispose(); }
  }
  // UnrealBloomPass kendi içinde yarıya indirir: düşük kalitede çeyrek çözünürlük için yarım boyut verilir
  function bloomBoyut() { const b = mod === 'dusuk' ? 2 : 1; bloom.setSize(Math.max(2, Math.round(W * PR / b)), Math.max(2, Math.round(H * PR / b))); }
  return {
    boyut(w, h, pr) {
      W = w; H = h; PR = pr; composer.setPixelRatio(pr); composer.setSize(w, h); bloomBoyut();
      ao.setSize(Math.round(w * pr / 2), Math.round(h * pr / 2));
      son.uniforms.cozunurluk.value.set(w * pr, h * pr); son.uniforms.oran.value = w / h;
      dof.uniforms.piksel.value.set(1 / (w * pr), 1 / (h * pr));
    },
    // kalite: 'yuksek' (AO, alan derinliği, kromatik sapma, yarım çözünürlük bloom) | 'dusuk' (yalnızca çeyrek bloom + son geçiş)
    kalite(k) { mod = k === 'dusuk' ? 'dusuk' : 'yuksek'; uygula(); bloomBoyut(); },
    // güvenlik basamağı (guvenlik.js BASAMAKLAR): sınama başarısızsa stage.js bir basamak iner
    basamak(b) { if (b !== undefined && b !== basamak) { basamak = b; uygula(); } return basamak; },
    durum() { return Object.assign({ basamak, floatRT, ornekDestek }, secim); },
    // sahne hedefi gerçekten kurulabiliyor mu (çerçeve tamponu tamam mı)
    tamamMi() {
      const onceki = renderer.getRenderTarget();
      try { renderer.setRenderTarget(sahne.rt); return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; }
      catch (e) { return false; } finally { renderer.setRenderTarget(onceki); }
    },
    // AO aç/kapat (telefonda kapalı)
    ao(v) { aoAcik = !!v; ao.enabled = aoAcik; },
    // odak uzaklığı (metre): karakterlerin durduğu düzlem
    odak(d) { dof.uniforms.odak.value += (d - dof.uniforms.odak.value) * 0.1; },
    // sahnenin çizildiği HDR hedef (gölgelendiricileri gerçek koşullarla önceden derlemek için)
    hedef() { return sahne.rt; },
    // ruh hâline göre görüntü ayarları yumuşakça hedefe gider; toplam değişimi döner (sahne oturdu mu?)
    guncelle(m, k) {
      let fark = 0;
      for (const key in ayar) { const hedef = m[key] !== undefined ? m[key] : VARSAYILAN[key]; fark += Math.abs(hedef - ayar[key]); ayar[key] += (hedef - ayar[key]) * k; }
      return fark * 0.2;
    },
    ciz(poz) {
      const yuksek = mod !== 'dusuk';
      bloom.strength = ayar.bloom * (yuksek ? 1 : 0.85);
      const u = son.uniforms;
      u.poz.value = poz * 1.55;                         // AgX, ACES'e göre ~1,6 kat daha koyu: eski ayarlarla aynı orta ton
      u.vinyet.value = ayar.vinyet; u.sicaklik.value = ayar.sicaklik; u.doygunluk.value = ayar.doygunluk;
      u.kontrast.value = ayar.kontrast; u.tonlama.value = ayar.tonlama; u.gren.value = 0.013 * ayar.gren;
      u.ca.value = yuksek ? ayar.ca : 0;
      u.zaman.value = (u.zaman.value + 0.618) % 1000;
      ao.blendIntensity = ayar.ao; ao.enabled = yuksek && aoAcik && ayar.ao > 0.02;
      dof.enabled = yuksek && ayar.dof > 0.02;
      dof.uniforms.azami.value = 3.2 * ayar.dof * H * PR / 720;
      dof.uniforms.yakin.value = camera.near; dof.uniforms.uzak.value = camera.far;
      composer.render();
    }
  };
}
