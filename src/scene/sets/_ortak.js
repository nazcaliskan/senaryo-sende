import * as THREE from 'three';

// Mekânların ortak parçaları.
export const mat = (color, roughness = 0.8, metalness = 0, ek = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness, metalness }, ek));
export const isikli = (color, guc = 2) => new THREE.MeshStandardMaterial({ color: 0x000000, emissive: color, emissiveIntensity: guc });

export function kutu(g, w, h, d, m, x, y, z, ry = 0) {
  const geo = new THREE.BoxGeometry(w, h, d);
  // dokular boyutla orantılı tekrarlansın: UV'leri metre cinsine çevir
  const uv = geo.attributes.uv, n = geo.attributes.normal;
  for (let i = 0; i < uv.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); const [a, b] = ax > 0.5 ? [d, h] : ay > 0.5 ? [w, d] : [w, h]; uv.setXY(i, uv.getX(i) * a, uv.getY(i) * b); }
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o;
}
export function silindir(g, rt, rb, h, m, x, y, z, seg = 24) { const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); o.position.set(x, y, z); g.add(o); return o; }
export function kure(g, r, m, x, y, z) { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), m); o.position.set(x, y, z); g.add(o); return o; }
export function duzlem(g, w, h, m, x, y, z, rx = 0, ry = 0) {
  const geo = new THREE.PlaneGeometry(w, h); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w, uv.getY(i) * h);
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); g.add(o); return o;
}
export function isik(g, renk, guc, x, y, z, menzil = 0) { const l = new THREE.PointLight(renk, guc, menzil, 2); l.position.set(x, y, z); g.add(l); return l; }

// Mum: şamdan, mum, alev (bloom ile parlar). Titreme için alev nesnesi döner.
const alevMat = isikli(0xffa040, 6);
export function mum(g, x, y, z, boy = 0.22, sam = true) {
  if (sam) { silindir(g, 0.035, 0.05, 0.04, mat(0xc9a24a, 0.3, 1), x, y + 0.02, z); silindir(g, 0.012, 0.012, 0.1, mat(0xc9a24a, 0.3, 1), x, y + 0.09, z); }
  const by = y + (sam ? 0.14 : 0);
  silindir(g, 0.018, 0.018, boy, mat(0xf4ecd8, 0.6), x, by + boy / 2, z, 12);
  const a = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), alevMat); a.scale.set(1, 2.2, 1); a.position.set(x, by + boy + 0.03, z); a.userData.golgesiz = true; g.add(a);
  return a;
}
export function titret(alevler, isiklar, t, taban) {
  alevler.forEach((a, i) => { a.scale.y = 2.2 + Math.sin(t * 13 + i * 2) * 0.3 + Math.sin(t * 29 + i) * 0.15; });
  isiklar.forEach((l, i) => { l.intensity = taban[i] * (0.88 + 0.08 * Math.sin(t * 11 + i * 3) + 0.04 * Math.sin(t * 27 + i)); });
}

// Cam: hafif yansıyan, saydam.
export const cam = () => new THREE.MeshPhysicalMaterial({ color: 0xbfd6e6, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.18, depthWrite: false });
