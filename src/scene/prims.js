import * as THREE from 'three';

// Basit geometri yardımcıları: mekânlar ve karakterler bunlarla kurulur.
export function L(c, e) { return new THREE.MeshLambertMaterial({ color: c, emissive: e || 0 }); }
export function box(g, w, h, d, c, x, y, z, e) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), L(c, e)); m.position.set(x, y, z); g.add(m); return m; }
export function cyl(g, rt, rb, h, c, x, y, z, e, seg) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 20), L(c, e)); m.position.set(x, y, z); g.add(m); return m; }
export function sph(g, r, c, x, y, z, e) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), L(c, e)); m.position.set(x, y, z); g.add(m); return m; }
// Tohumlu rastgele sayı üreteci: mekânlar her açılışta aynı görünsün.
export function rnd(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
