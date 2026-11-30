import * as THREE from 'three';
import { L, box, cyl, sph } from './prims.js';
import { faceTex } from '../avatar/faceTex.js';
import { makeHuman, modelHazir } from '../avatar/model.js';

// Karakter üretimi. def: { renk, sac, ten, goz, fem, sacModel, kas, kirpik, ruj, far, allik, liner, aks, yasli, ek: [...] }
// ek: 'topuz', 'uzun', 'kravat', 'onluk', 'biyik', 'sapka', 'ceket', 'pantolon', 'baston', 'orkide'
// Şapkalar ve taçlar: kafanın merkezine göre konumlanmış bir grup döndürür.
export function aksesuar(aks) {
  const a = new THREE.Group();
  if (aks === 'polis') { cyl(a, 0.215, 0.225, 0.11, 0x1a2848, 0, 0.2, 0); box(a, 0.28, 0.028, 0.17, 0x10182c, 0, 0.15, 0.22).rotation.x = 0.2; sph(a, 0.028, 0xf0c040, 0, 0.21, 0.215, 0x806010); }
  if (aks === 'kaptan') { cyl(a, 0.2, 0.225, 0.1, 0xffffff, 0, 0.2, 0); cyl(a, 0.23, 0.2, 0.05, 0xffffff, 0, 0.27, 0); box(a, 0.28, 0.028, 0.17, 0x10182c, 0, 0.15, 0.22).rotation.x = 0.2; sph(a, 0.035, 0xf0c040, 0, 0.21, 0.21, 0x806010); }
  if (aks === 'fotr') { cyl(a, 0.165, 0.19, 0.15, 0x3a3a42, 0, 0.24, 0); cyl(a, 0.31, 0.31, 0.016, 0x3a3a42, 0, 0.16, 0); cyl(a, 0.193, 0.193, 0.035, 0x16161a, 0, 0.185, 0); box(a, 0.02, 0.2, 0.06, 0x2fb050, 0.19, 0.28, 0, 0x0a3010).rotation.z = -0.4; }
  if (aks === 'tac') { const tr = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 8, 28), L(0xf0c040, 0x6a4a00)); tr.rotation.x = Math.PI / 2; tr.position.y = 0.2; a.add(tr); for (let i = 0; i < 5; i++) { const an = -0.9 + i * 0.45; sph(a, i === 2 ? 0.04 : 0.028, 0xfff0a0, Math.sin(an) * 0.16, 0.25 + (i === 2 ? 0.02 : 0), Math.cos(an) * 0.16, 0xffc020); } }
  return a;
}

// Karakter üretir: gerçekçi modeller yüklendiyse insan modeli, yüklenmediyse basit (stilize) figür.
export function makeChar(def) {
  if (modelHazir()) {
    const aks = def.aks || ((def.ek || []).includes('sapka') ? 'polis' : null);
    return makeHuman(def, { aksesuar: aks ? aksesuar(aks) : null });
  }
  return makeCharBasit(def);
}

export function makeCharBasit(def) {
  const g = new THREE.Group(), ek = def.ek || [], sac = def.sac;
  const fem = def.fem !== undefined ? def.fem : (ek.includes('topuz') || ek.includes('uzun'));
  const ten = def.ten || 0xf1c9a5, grey = [0xd9d6d0, 0x9a948c, 0xdcd8d2, 0xb9b6b0].includes(sac), pant = 0x22222a;
  const o = { ten, goz: def.goz || 0x5a3a22, kasRenk: grey ? 0x8a8680 : sac, kas: def.kas !== undefined ? def.kas : (fem ? 0 : 2), kirpik: def.kirpik !== undefined ? def.kirpik : (fem ? 1 : 0),
    ruj: def.ruj || 0, far: def.far || 0, allik: def.allik !== undefined ? def.allik : (fem ? 1 : 0), liner: !!def.liner, erkek: !fem, biyik: ek.includes('biyik'), yasli: grey && def.yasli !== false };
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.4, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.02; g.add(sh);
  if (fem) { cyl(g, 0.19, 0.3, 0.6, def.renk, 0, 0.56, 0).scale.z = 0.8; for (const s of [-1, 1]) { cyl(g, 0.05, 0.045, 0.3, ten, s * 0.09, 0.18, 0); box(g, 0.09, 0.06, 0.2, 0x1a1a1e, s * 0.09, 0.03, 0.04); } }
  else for (const s of [-1, 1]) { cyl(g, 0.1, 0.085, 0.82, pant, s * 0.105, 0.45, 0); box(g, 0.12, 0.07, 0.25, 0x1a1a1e, s * 0.105, 0.035, 0.04); }
  cyl(g, 0.185, 0.2, 0.2, fem ? def.renk : pant, 0, 0.93, 0).scale.z = 0.75;
  cyl(g, 0.225, 0.18, 0.5, def.renk, 0, 1.25, 0).scale.z = 0.7;
  sph(g, 0.235, def.renk, 0, 1.47, 0).scale.set(1.1, 0.4, 0.68);
  for (const s of [-1, 1]) { const u = cyl(g, 0.062, 0.055, 0.36, def.renk, s * 0.285, 1.3, 0); u.rotation.z = s * 0.13; const lo = cyl(g, 0.052, 0.045, 0.32, def.renk, s * 0.325, 0.99, 0.02); lo.rotation.z = s * 0.05; sph(g, 0.052, ten, s * 0.335, 0.8, 0.03); }
  cyl(g, 0.062, 0.072, 0.13, ten, 0, 1.56, 0);
  const head = new THREE.Group(); head.position.y = 1.78; g.add(head);
  const hm = new THREE.Mesh(new THREE.SphereGeometry(0.21, 36, 26), new THREE.MeshLambertMaterial({ map: faceTex(o) })); hm.scale.set(0.93, 1.08, 0.97); head.add(hm);
  for (const s of [-1, 1]) sph(head, 0.04, ten, s * 0.19, -0.01, 0);
  sph(head, 0.017, ten, 0, -0.045, 0.2).scale.set(1, 1.3, 1);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.223, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), L(sac)); cap.rotation.x = -0.34; cap.position.y = 0.025; cap.scale.set(0.95, 1.08, 1); head.add(cap);
  const model = def.sacModel || (ek.includes('topuz') ? 'topuz' : ek.includes('uzun') ? 'uzun' : 'kisa');
  if (model === 'topuz') sph(head, 0.1, sac, 0, 0.2, -0.13);
  if (model === 'kut') { box(head, 0.37, 0.3, 0.12, sac, 0, -0.08, -0.14); for (const s of [-1, 1]) box(head, 0.06, 0.3, 0.2, sac, s * 0.185, -0.08, -0.04); }
  if (model === 'uzun') { box(head, 0.38, 0.62, 0.12, sac, 0, -0.23, -0.15).rotation.x = 0.06; for (const s of [-1, 1]) box(head, 0.065, 0.5, 0.15, sac, s * 0.19, -0.2, -0.03); }
  if (model === 'atkuyrugu') { sph(head, 0.07, sac, 0, 0.1, -0.21); cyl(head, 0.05, 0.022, 0.44, sac, 0, -0.12, -0.27).rotation.x = -0.28; }
  const aks = def.aks || (ek.includes('sapka') ? 'polis' : null);
  if (aks) head.add(aksesuar(aks));
  if (ek.includes('kravat')) { box(g, 0.15, 0.3, 0.015, 0xf5f2ea, 0, 1.32, 0.152); box(g, 0.045, 0.27, 0.015, 0x9a2030, 0, 1.3, 0.162); }
  if (ek.includes('onluk')) { box(g, 0.28, 0.3, 0.015, 0xf5f2ea, 0, 1.2, 0.16); box(g, 0.34, 0.45, 0.015, 0xf5f2ea, 0, 0.72, 0.21).rotation.x = -0.14; }
  g.traverse(m => { if (m.isMesh && m.material.isMeshLambertMaterial) { m.castShadow = true; m.receiveShadow = true; } });
  g.userData.head = head; g.scale.setScalar(0.001); g.visible = false;
  return g;
}
