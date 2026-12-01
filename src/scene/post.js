import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';

// Post-processing: ortam kapatma (GTAO; köşeler, mobilya altları, nesne temasları koyulaşır), bloom (lambalar, mum),
// vinyet, renk düzeltme (sıcaklık, doygunluk, hafif S eğrisi) ve çok ince film greni (renk bantlaşmasını kırar).
// Değerler ruh hâline göre yumuşakça değişir (moods.js: bloom, vinyet, sicaklik, doygunluk, ao).
// AO yalnızca yüksek kalitede ve büyük ekranda açıktır (telefonda kapalı: ao(false)); düşük kalitede post hiç çalışmaz.
const RenkVinyet = {
  uniforms: { tDiffuse: { value: null }, vinyet: { value: 0.35 }, sicaklik: { value: 0 }, doygunluk: { value: 1 }, zaman: { value: 0 }, gren: { value: 0.025 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vinyet, sicaklik, doygunluk, zaman, gren; varying vec2 vUv;
    float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = mix(vec3(l), c.rgb, doygunluk);
      c.rgb *= vec3(1.0 + sicaklik * 0.08, 1.0, 1.0 - sicaklik * 0.08);
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.12);          // hafif kontrast (S eğrisi)
      vec2 d = vUv - 0.5; c.rgb *= 1.0 - vinyet * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      c.rgb += (h(vUv * 1000.0 + zaman) - 0.5) * gren;
      gl_FragColor = c;
    }`
};

export function postKur(renderer, scene, camera) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  // GTAO: yarım çözünürlükte, az örnekle; sonuç sahne rengiyle çarpılır.
  const ao = new GTAOPass(scene, camera, 256, 256);
  ao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.5, thickness: 1.2, scale: 1.0, samples: 12, distanceFallOff: 1.0 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 12 });
  ao.blendIntensity = 0.85; composer.addPass(ao);
  // saydam nesneler (cam, tül, bardak) AO derinliğine yazılmasın: arkalarındaki eşyalar doğru kararsın
  ao._overrideVisibility = function () {
    const cache = this._visibilityCache;
    this.scene.traverse(o => { const m = o.material; if (o.visible && (o.isPoints || o.isLine || o.isLine2 || (o.isMesh && m && !Array.isArray(m) && m.transparent))) { o.visible = false; cache.push(o); } });
  };
  let aoAcik = true;
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.35, 0.92);
  composer.addPass(bloom);
  const out = new OutputPass(); composer.addPass(out);          // ton eşleme ve sRGB burada
  const renk = new ShaderPass(RenkVinyet); composer.addPass(renk);
  const VARSAYILAN = { bloom: 0.5, vinyet: 0.35, sicaklik: 0, doygunluk: 1, ao: 0.85 };
  const ayar = Object.assign({}, VARSAYILAN);
  return {
    boyut(w, h, pr) { composer.setPixelRatio(pr); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); ao.setSize(Math.round(w * pr / 2), Math.round(h * pr / 2)); },
    // AO aç/kapat (telefonda kapalı)
    ao(v) { aoAcik = !!v; ao.enabled = aoAcik; },
    ciz(m, k) {
      for (const key in ayar) { const hedef = m[key] !== undefined ? m[key] : VARSAYILAN[key]; ayar[key] += (hedef - ayar[key]) * k; }
      bloom.strength = ayar.bloom; renk.uniforms.vinyet.value = ayar.vinyet;
      renk.uniforms.sicaklik.value = ayar.sicaklik; renk.uniforms.doygunluk.value = ayar.doygunluk;
      renk.uniforms.zaman.value = (renk.uniforms.zaman.value + 0.37) % 100;
      ao.blendIntensity = ayar.ao; ao.enabled = aoAcik && ayar.ao > 0.02;
      composer.render();
    }
  };
}
