import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { Water } from 'three/examples/jsm/objects/Water.js';

// Dış mekân parçaları: gökyüzü, su (yansımalı), yıldızlar, ay, uzakta karşı kıyı ışıkları.

// Su için kodla üretilen, döşenebilir dalga normal haritası.
let suNormal = null;
function suNormalHaritasi() {
  if (suNormal) return suNormal;
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), id = x.createImageData(N, N);
  const h = (i, j) => { let v = 0; for (const [a, b, f, p] of [[1, 2, 0.5, 0.3], [3, 1, 0.3, 1.7], [2, 5, 0.2, 2.9], [7, 3, 0.12, 0.4], [5, 9, 0.08, 4.1]]) v += f * Math.sin((a * i + b * j) / N * Math.PI * 2 + p); return v; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const dx = h(i + 1, j) - h(i - 1, j), dy = h(i, j + 1) - h(i, j - 1), n = new THREE.Vector3(-dx * 6, -dy * 6, 1).normalize(), k = (j * N + i) * 4;
    id.data[k] = (n.x * 0.5 + 0.5) * 255; id.data[k + 1] = (n.y * 0.5 + 0.5) * 255; id.data[k + 2] = (n.z * 0.5 + 0.5) * 255; id.data[k + 3] = 255;
  }
  x.putImageData(id, 0, 0);
  suNormal = new THREE.CanvasTexture(c); suNormal.wrapS = suNormal.wrapT = THREE.RepeatWrapping; return suNormal;
}

export function su(g, { boyut = 200, y = -0.4, z = -40, renk = 0x0a2238, gunes = new THREE.Vector3(0.3, 0.4, -1), gunesRenk = 0xffffff, bozulma = 2.2 } = {}) {
  const w = new Water(new THREE.PlaneGeometry(boyut, boyut), { textureWidth: 512, textureHeight: 512, waterNormals: suNormalHaritasi(), sunDirection: gunes.clone().normalize(),
    sunColor: gunesRenk, waterColor: renk, distortionScale: bozulma, fog: true });
  w.rotation.x = -Math.PI / 2; w.position.set(0, y, z); w.userData.golgesiz = true; g.add(w);
  return t => { w.material.uniforms.time.value = t * 0.5; };
}

export function gokyuzu(g, { yukseklik = 12, yon = 150, bulanik = 3, rayleigh = 1.6 } = {}) {
  const s = new Sky(); s.scale.setScalar(4000); s.userData.golgesiz = true;
  const u = s.material.uniforms; u.turbidity.value = bulanik; u.rayleigh.value = rayleigh; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.8;
  const phi = THREE.MathUtils.degToRad(90 - yukseklik), th = THREE.MathUtils.degToRad(yon); u.sunPosition.value.setFromSphericalCoords(1, phi, th);
  g.add(s); return u.sunPosition.value.clone();
}

export function yildizlar(g, n = 700) {
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const th = Math.random() * Math.PI * 2, ph = Math.random() * 0.45; p[i * 3] = Math.sin(ph) * Math.cos(th) * 300; p[i * 3 + 1] = Math.cos(ph) * 300 * 0.6 + 10; p[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * 300 - 100; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const s = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xdfe6ff, size: 1.1, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85 })); g.add(s);
}

export function ay(g, x = -20, y = 26, z = -120, r = 3) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff6dd, fog: false }));
  m.position.set(x, y, z); g.add(m);
  const hale = new THREE.Mesh(new THREE.SphereGeometry(r * 1.8, 24, 16), new THREE.MeshBasicMaterial({ color: 0x8090b0, transparent: true, opacity: 0.08, fog: false, depthWrite: false }));
  hale.position.copy(m.position); g.add(hale);
}

// Karşı kıyı: tepelerin silueti, pencere ve sokak ışıkları (bloom ile parlar, hafifçe titrer).
export function karsiKiyi(g, { z = -110, genislik = 260, renk = 0x0b1220, isik = 0xffc46a, sayi = 420, gece = true } = {}) {
  const R = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();
  const tepe = new THREE.Shape(); tepe.moveTo(-genislik / 2, -2);
  for (let i = 0; i <= 40; i++) { const x = -genislik / 2 + genislik * i / 40; tepe.lineTo(x, 4 + Math.sin(i * 0.7) * 2.5 + Math.sin(i * 0.23) * 4 + R() * 1.5); }
  tepe.lineTo(genislik / 2, -2);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(tepe), new THREE.MeshBasicMaterial({ color: renk, fog: false })); m.position.z = z; g.add(m);
  if (!gece) return () => {};
  const geo = new THREE.SphereGeometry(0.16, 6, 4), mat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
  const inst = new THREE.InstancedMesh(geo, mat, sayi), mt = new THREE.Matrix4(), c = new THREE.Color(), baz = [];
  for (let i = 0; i < sayi; i++) {
    const x = -genislik / 2 + R() * genislik, y = R() < 0.25 ? 0.3 + R() * 0.6 : 0.8 + R() * (6 + Math.sin(x * 0.05) * 3);
    mt.makeScale(1, 1, 1).setPosition(x, y, z + 0.5); inst.setMatrixAt(i, mt);
    const k = R(); c.set(k < 0.7 ? isik : k < 0.85 ? 0xfff2d8 : 0x9fc8ff).multiplyScalar(0.9 + R() * 1.4); inst.setColorAt(i, c); baz.push(c.clone());
  }
  g.add(inst);
  return t => { for (let i = 0; i < 24; i++) { const j = (i * 97 + Math.floor(t * 3) * 13) % sayi; c.copy(baz[j]).multiplyScalar(0.7 + 0.3 * Math.sin(t * 5 + j)); inst.setColorAt(j, c); } inst.instanceColor.needsUpdate = true; };
}
