import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

// Hafif post-processing: bloom (lambalar, mum), vinyet, renk düzeltme (sıcaklık, doygunluk).
// Değerler ruh hâline göre yumuşakça değişir (moods.js: bloom, vinyet, sicaklik, doygunluk).
const RenkVinyet = {
  uniforms: { tDiffuse: { value: null }, vinyet: { value: 0.35 }, sicaklik: { value: 0 }, doygunluk: { value: 1 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vinyet, sicaklik, doygunluk; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = mix(vec3(l), c.rgb, doygunluk);
      c.rgb *= vec3(1.0 + sicaklik * 0.08, 1.0, 1.0 - sicaklik * 0.08);
      vec2 d = vUv - 0.5; c.rgb *= 1.0 - vinyet * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = c;
    }`
};

export function postKur(renderer, scene, camera) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.35, 0.92);
  composer.addPass(bloom);
  const out = new OutputPass(); composer.addPass(out);          // ton eşleme ve sRGB burada
  const renk = new ShaderPass(RenkVinyet); composer.addPass(renk);
  const ayar = { bloom: 0.5, vinyet: 0.35, sicaklik: 0, doygunluk: 1 };
  return {
    boyut(w, h, pr) { composer.setPixelRatio(pr); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); },
    ciz(m, k) {
      for (const key in ayar) { const hedef = m[key] !== undefined ? m[key] : ({ bloom: 0.5, vinyet: 0.35, sicaklik: 0, doygunluk: 1 })[key]; ayar[key] += (hedef - ayar[key]) * k; }
      bloom.strength = ayar.bloom; renk.uniforms.vinyet.value = ayar.vinyet;
      renk.uniforms.sicaklik.value = ayar.sicaklik; renk.uniforms.doygunluk.value = ayar.doygunluk;
      composer.render();
    }
  };
}
