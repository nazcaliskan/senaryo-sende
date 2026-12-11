// Fırınlanmış ışık atlası (src/scene/firin.js): yerleşim çakışmasız ve atlasın içinde; anahtarlar sabit; bildirimler geçerli.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import * as THREE from 'three';
import { adaylar, yuzler, yerlestir, uv1Yaz } from '../src/scene/firin.js';
import { SET_ADLARI } from '../src/scene/sets/index.js';

const mat = () => new THREE.MeshStandardMaterial({ color: 0xffffff });
function sahne() {
  const g = new THREE.Group();
  const zemin = new THREE.Mesh(new THREE.BoxGeometry(10, 0.1, 8), mat()); zemin.position.set(0, -0.05, -1); g.add(zemin);
  const duvar = new THREE.Mesh(new THREE.BoxGeometry(10, 3, 0.2), mat()); duvar.position.set(0, 1.5, -5); g.add(duvar);
  const ikiz = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat()); g.add(ikiz); g.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat()));
  const levha = new THREE.Mesh(new THREE.PlaneGeometry(2, 1), mat()); levha.position.set(1, 1, -4.8); g.add(levha);
  g.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.5 })));   // cam: aday değil
  g.add(new THREE.Mesh(new THREE.SphereGeometry(1), mat()));                                                                  // küre: aday değil
  g.updateMatrixWorld(true);
  return g;
}

test('adaylar: yalnızca opak kutu/düzlemler, aynı yerdeki ikizler ayrı anahtar alır', () => {
  const a = adaylar(sahne());
  assert.equal(a.length, 5);
  assert.equal(new Set(a.map(x => x.key)).size, 5);
  assert.ok(a.some(x => x.key.endsWith('#1')));
  assert.deepEqual(adaylar(sahne()).map(x => x.key), a.map(x => x.key), 'anahtarlar her kurulumda aynı');
});

test('yerleşim: dikdörtgenler atlasın içinde ve çakışmasız; uv1 kendi dikdörtgeninde', () => {
  const a = adaylar(sahne()).map(x => Object.assign(x, { yuzler: yuzler(x.mesh) }));
  const S = 512, man = yerlestir(a, S);
  const r = Object.values(man.yuz).flat();
  assert.equal(r.length, a.reduce((s, x) => s + x.yuzler.length, 0));
  for (const [x, y, w, h] of r) assert.ok(x >= 0 && y >= 0 && x + w <= S && y + h <= S);
  for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) {
    const [a1, b1, c1, d1] = r[i], [a2, b2, c2, d2] = r[j];
    assert.ok(a1 + c1 <= a2 || a2 + c2 <= a1 || b1 + d1 <= b2 || b2 + d2 <= b1, 'çakışma');
  }
  for (const x of a) {
    const uv = uv1Yaz(x.mesh, x.yuzler, man.yuz[x.key], S);
    x.yuzler.forEach((y, j) => { const [rx, ry, rw, rh] = man.yuz[x.key][j];
      for (const i of y.v) { const u = uv.getX(i) * S, v = uv.getY(i) * S; assert.ok(u >= rx - 1e-6 && u <= rx + rw + 1e-6 && v >= ry - 1e-6 && v <= ry + rh + 1e-6); } });
  }
});

test('mekân atlasları: bildirim ve görüntü birlikte, dikdörtgenler atlasın içinde', () => {
  const kok = new URL('../public/sahne/firin/', import.meta.url);
  const dosyalar = existsSync(kok) ? readdirSync(kok) : [];
  for (const f of dosyalar.filter(f => f.endsWith('.json'))) {
    const ad = f.slice(0, -5);
    assert.ok(SET_ADLARI.includes(ad), 'bilinmeyen mekân: ' + ad);
    assert.ok(dosyalar.includes(ad + '.webp'), 'atlas görüntüsü yok: ' + ad);
    const m = JSON.parse(readFileSync(new URL(f, kok), 'utf8'));
    assert.equal(m.surum, 1); assert.ok(m.boyut >= 256);
    for (const rs of Object.values(m.yuz)) for (const [x, y, w, h] of rs) assert.ok(x >= 0 && y >= 0 && x + w <= m.boyut && y + h <= m.boyut, ad);
  }
});
