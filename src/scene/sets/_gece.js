import * as THREE from 'three';
import { rnd } from '../prims.js';

// Gece ve dış mekân yardımcıları (kodla üretilir, dosya indirmez):
// gök kubbesi, ışık havuzu ve hale, yakın kıyı silueti, Boğaz köprüsü, balıkçı teknesi gövdesi, tabela/afiş dokuları.

const onbellek = new Map();
const buyukEkran = () => typeof window !== 'undefined' && Math.min(window.innerWidth, window.innerHeight) >= 560;
function tuval(anahtar, w, h, ciz, srgb = true) {
  if (onbellek.has(anahtar)) return onbellek.get(anahtar);
  const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4;
  onbellek.set(anahtar, t); return t;
}
const golgesiz = m => { m.userData.golgesiz = true; return m; };

// Gece gök kubbesi: tepede koyu lacivert, ufukta şehir ışığının turuncu-mor parıltısı, ince bulut şeritleri.
// ay: [x, y] (doku üzerinde 0..1) verilirse ayın çevresindeki bulutlar aydınlanır.
export function gokKubbe(g, { ust = '#02040c', orta = '#0a1430', ufuk = '#3a3346', alt = '#05080f', bulut = 0.5, tohum = 5 } = {}) {
  const t = tuval('gok' + ust + orta + ufuk + bulut + tohum, 1024, 512, (k, w, h) => {
    const r = rnd(tohum);
    const gr = k.createLinearGradient(0, 0, 0, h / 2); gr.addColorStop(0, ust); gr.addColorStop(0.55, orta); gr.addColorStop(0.92, ufuk); gr.addColorStop(1, ufuk);
    k.fillStyle = gr; k.fillRect(0, 0, w, h / 2);
    k.fillStyle = alt; k.fillRect(0, h / 2, w, h / 2);
    // bulut şeritleri (ufka yakın, yatay, yumuşak)
    for (let i = 0; i < 60 * bulut; i++) {
      const y = h * (0.3 + r() * 0.19), x = r() * w, rw = 60 + r() * 220, rh = 4 + r() * 12;
      const gg = k.createRadialGradient(x, y, 0, x, y, rw); gg.addColorStop(0, `rgba(120,110,140,${0.05 + r() * 0.08})`); gg.addColorStop(1, 'rgba(120,110,140,0)');
      k.save(); k.translate(x, y); k.scale(1, rh / rw); k.translate(-x, -y); k.fillStyle = gg; k.beginPath(); k.arc(x, y, rw, 0, 7); k.fill(); k.restore();
    }
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(420, 48, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, fog: false, depthWrite: false }));
  m.renderOrder = -10; golgesiz(m); g.add(m); return m;
}

// Işık havuzu ve hale için yumuşak, ortası parlak dairesel doku
function radyal() {
  return tuval('radyal', 128, 128, (k, w) => {
    const gg = k.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    gg.addColorStop(0, 'rgba(255,255,255,1)'); gg.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gg.addColorStop(0.6, 'rgba(255,255,255,0.15)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
    k.fillStyle = gg; k.fillRect(0, 0, w, w);
  }, false);
}
// Zemine düşen ışık havuzu (toplamalı karışım: gerçek ışığa ek, ucuz). guc: 0..1+
export function isikHavuzu(g, x, z, r, renk = 0xffc080, guc = 0.35, y = 0.012) {
  const m = new THREE.MeshBasicMaterial({ map: radyal(), color: new THREE.Color(renk).multiplyScalar(guc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const o = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), m)); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); g.add(o); return o;
}
// Lamba çevresinde hale (bakışa dönük, toplamalı)
export function hale(g, x, y, z, boyut = 0.8, renk = 0xffc080, guc = 0.5) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: radyal(), color: new THREE.Color(renk).multiplyScalar(guc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.set(boyut, boyut, 1); s.position.set(x, y, z); golgesiz(s); g.add(s); return s;
}

// Yakın kıyı silueti: tepeler, ağaç kümeleri, ışıklı pencereli yapılar, cami, sahil yolu lambaları (saydam doku).
// Büyük bir düzlem olarak uzağa konur; ışıklar parlak olduğundan bloom'a değer.
export function siluet(g, { x = 0, y = -0.6, z = -60, en = 160, boy = 26, ry = 0, tohum = 3, cami = true, yogunluk = 1, renk = '#0b0f18', sahilLamba = true, guc = 1.25 } = {}) {
  const kat = buyukEkran() ? 2 : 1;
  const t = tuval('siluet' + tohum + cami + yogunluk + renk + sahilLamba + kat, 1024 * kat, 256 * kat, (k) => {
    k.scale(kat, kat); const w = 1024, h = 256, r = rnd(tohum), taban = h - 14;
    // tepe çizgisi
    const tepe = []; for (let i = 0; i <= 64; i++) tepe.push(taban - 70 - Math.sin(i * 0.21 + tohum) * 38 - Math.sin(i * 0.57) * 14 - r() * 6);
    k.fillStyle = '#080b12'; k.beginPath(); k.moveTo(0, h); for (let i = 0; i <= 64; i++) k.lineTo(i * w / 64, tepe[i]); k.lineTo(w, h); k.fill();
    // tepedeki ağaç kümeleri ve seyrek ışıklar
    for (let i = 0; i < 160; i++) { const xx = r() * w, ty = tepe[Math.round(xx / w * 64)]; k.fillStyle = r() < 0.5 ? '#070a10' : '#0a0e16'; k.beginPath(); k.arc(xx, ty + 4 + r() * 10, 5 + r() * 9, 0, 7); k.fill(); }
    for (let i = 0; i < 90 * yogunluk; i++) { const xx = r() * w, ty = tepe[Math.round(xx / w * 64)]; k.fillStyle = r() < 0.8 ? '#ffd08a' : '#e8f0ff'; k.globalAlpha = 0.5 + r() * 0.5; k.fillRect(xx, ty + 8 + r() * (taban - ty - 30), 1.5, 1.5); }
    k.globalAlpha = 1;
    // kıyıdaki yapılar (yalı/apartman sırası)
    let xx = -10;
    while (xx < w) {
      const bw = 14 + r() * 34, bh = 18 + r() * 52 * yogunluk, top = taban - bh;
      k.fillStyle = renk; k.fillRect(xx, top, bw, bh + 14);
      if (r() < 0.4) { k.beginPath(); k.moveTo(xx - 2, top); k.lineTo(xx + bw / 2, top - 8); k.lineTo(xx + bw + 2, top); k.fill(); }   // çatı
      for (let yy = top + 5; yy < taban - 5; yy += 8) for (let px = xx + 3; px < xx + bw - 4; px += 6) {
        if (r() < 0.36) { k.fillStyle = r() < 0.75 ? '#ffcf85' : '#cfe0ff'; k.globalAlpha = 0.65 + r() * 0.35; k.fillRect(px, yy, 3, 4); }
      }
      k.globalAlpha = 1; xx += bw + (r() < 0.25 ? 10 + r() * 30 : 1);
    }
    if (cami) {   // cami: kubbe, yarım kubbeler, iki minare (minare şerefelerinde ışık)
      const cx = w * (0.62 + (tohum % 3) * 0.08), cy = taban - 46; k.fillStyle = '#0d1220';
      k.beginPath(); k.arc(cx, cy, 20, Math.PI, 0); k.fill(); k.fillRect(cx - 32, cy, 64, 46);
      for (const d of [-22, 22]) { k.beginPath(); k.arc(cx + d, cy + 8, 11, Math.PI, 0); k.fill(); }
      for (const d of [-42, 42]) { k.fillRect(cx + d - 2.5, cy - 58, 5, 104); k.beginPath(); k.moveTo(cx + d - 3, cy - 58); k.lineTo(cx + d, cy - 74); k.lineTo(cx + d + 3, cy - 58); k.fill(); k.fillStyle = '#ffe2a8'; k.fillRect(cx + d - 4, cy - 34, 8, 2); k.fillStyle = '#0d1220'; }
      k.fillStyle = '#ffd9a0'; k.globalAlpha = 0.5; k.fillRect(cx - 26, cy + 18, 52, 3); k.globalAlpha = 1;
    }
    // sahil yolu: lamba dizisi ve yol çizgisi
    k.fillStyle = '#05070c'; k.fillRect(0, taban, w, 14);
    if (sahilLamba) for (let lx = 6; lx < w; lx += 22 + r() * 8) { const gg = k.createRadialGradient(lx, taban - 4, 0, lx, taban - 4, 7); gg.addColorStop(0, 'rgba(255,214,150,1)'); gg.addColorStop(1, 'rgba(255,190,120,0)'); k.fillStyle = gg; k.fillRect(lx - 7, taban - 11, 14, 14); }
  });
  const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.02, fog: false, color: new THREE.Color(guc, guc, guc) });
  const o = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(en, en / 4), m)); o.position.set(x, y + en / 8 - boy * 0, z); o.rotation.y = ry; g.add(o);
  void boy; return o;
}

// Uzakta asma köprü: iki kule, sarkan ana kablo ve tabliye üzerinde ışık dizileri (Boğaz'a kimlik verir).
export function kopru(g, { x = 0, z = -160, y = -0.5, aciklik = 120, kule = 22, renkler = [0x8ab0ff, 0xc080ff, 0xffffff], ry = 0 } = {}) {
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry; g.add(grp);
  const koyu = new THREE.MeshBasicMaterial({ color: 0x0a0e18, fog: false });
  const tab = 8;
  for (const s of [-1, 1]) {
    const k = new THREE.Mesh(new THREE.BoxGeometry(1.2, kule, 1.2), koyu); k.position.set(s * aciklik / 2, kule / 2, 0); grp.add(k);
    const kl = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.4, 1.25), new THREE.MeshBasicMaterial({ color: 0xff3a2a, fog: false })); kl.position.set(s * aciklik / 2, kule + 0.3, 0); grp.add(kl);
  }
  const tabliye = new THREE.Mesh(new THREE.BoxGeometry(aciklik * 1.6, 0.9, 1.4), koyu); tabliye.position.y = tab; grp.add(tabliye);
  // ışıklı kablolar (renk değiştiren LED'ler): nokta dizisi
  const n = 180, p = new Float32Array(n * 3), c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), xx = (u - 0.5) * aciklik * 1.6, ic = Math.abs(xx) <= aciklik / 2;
    const yy = ic ? tab + 1.2 + (kule - tab - 1.2) * Math.pow(xx / (aciklik / 2), 2) : kule - (Math.abs(xx) - aciklik / 2) / (aciklik * 0.3) * (kule - tab);
    p[i * 3] = xx; p[i * 3 + 1] = yy; p[i * 3 + 2] = 0;
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const kablo = new THREE.Points(geo, new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, fog: false }));
  grp.add(kablo);
  // tabliye ışıkları (sarı yol lambaları)
  const n2 = 70, p2 = new Float32Array(n2 * 3);
  for (let i = 0; i < n2; i++) { p2[i * 3] = (i / (n2 - 1) - 0.5) * aciklik * 1.6; p2[i * 3 + 1] = tab + 0.6; }
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(p2, 3));
  grp.add(new THREE.Points(g2, new THREE.PointsMaterial({ color: 0xffc070, size: 1.6, sizeAttenuation: false, fog: false })));
  const tmp = new THREE.Color(), a = new THREE.Color(), b = new THREE.Color();
  return t => {
    const i0 = Math.floor(t / 6) % renkler.length, f = (t / 6) % 1;
    a.setHex(renkler[i0]); b.setHex(renkler[(i0 + 1) % renkler.length]);
    for (let i = 0; i < n; i++) { tmp.copy(a).lerp(b, Math.min(1, Math.max(0, f * 3 - (i / n)))).multiplyScalar(1.6); c[i * 3] = tmp.r; c[i * 3 + 1] = tmp.g; c[i * 3 + 2] = tmp.b; }
    geo.attributes.color.needsUpdate = true;
  };
}

// Balıkçı teknesi: kesitlerden örülen gövde (kıçta ayna, başta yükselen pruva), boyalı şeritler (köşe renkleri),
// küpeşte, güverte, isteğe bağlı kamara (camları yanık/sönük), direk ve direk feneri, lastik usturmaçalar.
// Gövde -z yönüne (pruva) bakar. Grup yüksekliği: omurga 0; su hattı yaklaşık 0.35*derinlik.
const govdeOnbellek = new Map();
function govdeGeo(L, W, D) {
  const anahtar = [L, W, D].join();
  if (govdeOnbellek.has(anahtar)) return govdeOnbellek.get(anahtar);
  const N = 28, M = 14, pos = [], renk = [], idx = [];
  const gen = t => W / 2 * (t < 0.45 ? 0.78 + 0.22 * Math.sin(t / 0.45 * Math.PI / 2) : Math.pow(Math.cos((t - 0.45) / 0.55 * Math.PI / 2), 0.75));
  const omurga = t => D * 0.35 * Math.pow(Math.max(0, (t - 0.65) / 0.35), 2);
  const kupeste = t => D * (1 + 0.28 * Math.pow(t, 2.2));
  for (let i = 0; i <= N; i++) {
    const t = i / N, w = Math.max(0.004, gen(t)), k = omurga(t), s = kupeste(t), z = -(t - 0.5) * L;
    for (let j = 0; j <= M; j++) {
      const u = j / M * 2 - 1, y = k + (s - k) * Math.pow(Math.abs(u), 2.4);
      pos.push(u * w, y, z);
      const h = (y - k) / (s - k);
      renk.push(...(y > s - 0.16 ? [1, 0, 0] : y < D * 0.36 ? [0, 0, 1] : [0, 1, 0]));   // r: şerit, g: gövde, b: karina (sonradan boyanır)
      void h;
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  // kıç aynası
  const o = pos.length / 3; const t0w = gen(0), s0 = kupeste(0);
  pos.push(0, s0 * 0.5, L / 2); renk.push(0, 1, 0);
  for (let j = 0; j <= M; j++) { const u = j / M * 2 - 1; pos.push(u * t0w, s0 * Math.pow(Math.abs(u), 2.4), L / 2); renk.push(0, 1, 0); }
  for (let j = 0; j < M; j++) idx.push(o, o + 1 + j, o + 2 + j);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('renkSinif', new THREE.Float32BufferAttribute(renk, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const sonuc = { geo, gen, kupeste }; govdeOnbellek.set(anahtar, sonuc); return sonuc;
}
export function tekne(g, { L = 6, W = 2, D = 1, govde = 0xeeeae0, serit = 0x2a5a9a, karina = 0x8a2a20, kamara = true, isikli = false, direk = true, ad = '', tohum = 1 } = {}) {
  const r = rnd(tohum), grp = new THREE.Group(); g.add(grp);
  const { geo, gen, kupeste } = govdeGeo(L, W, D), cls = geo.attributes.renkSinif, renkler = new Float32Array(cls.count * 3), c = new THREE.Color();
  const kirli = (h) => c.setHex(h).multiplyScalar(0.85 + r() * 0.2);
  const cs = [new THREE.Color(serit), new THREE.Color(govde), new THREE.Color(karina)];
  for (let i = 0; i < cls.count; i++) { const k = cls.getX(i) ? 0 : cls.getY(i) ? 1 : 2; const v = cs[k].clone().multiplyScalar(0.88 + r() * 0.14); renkler[i * 3] = v.r; renkler[i * 3 + 1] = v.g; renkler[i * 3 + 2] = v.b; }
  void kirli;
  const g2 = geo.clone(); g2.setAttribute('color', new THREE.BufferAttribute(renkler, 3));
  const gm = new THREE.Mesh(g2, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide })); gm.castShadow = true; grp.add(gm);
  const ahsap = new THREE.MeshStandardMaterial({ color: 0x8a6a48, roughness: 0.8 }), koyu = new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: 0.7 });
  // küpeşte (iki yanda ahşap tırabzan)
  for (const s of [-1, 1]) {
    const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(new THREE.Vector3(s * gen(t) * 0.99, kupeste(t) + 0.03, -(t - 0.5) * L)); }
    grp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.045, 6), ahsap));
  }
  // güverte
  const dy = D * 0.82, gv = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.86, L * 0.78), new THREE.MeshStandardMaterial({ color: 0x7a6a58, roughness: 0.9 }));
  gv.rotation.x = -Math.PI / 2; gv.position.set(0, dy, L * 0.08); grp.add(gv);
  if (kamara) {
    const kz = L * 0.12, kw = W * 0.5, kh = 0.82, kd = L * 0.17;
    const ka = new THREE.Mesh(new THREE.BoxGeometry(kw, kh, kd), new THREE.MeshStandardMaterial({ color: 0xf0ece4, roughness: 0.6 })); ka.position.set(0, dy + kh / 2, kz); ka.castShadow = true; grp.add(ka);
    const cati = new THREE.Mesh(new THREE.BoxGeometry(kw + 0.12, 0.06, kd + 0.25), new THREE.MeshStandardMaterial({ color: serit, roughness: 0.5 })); cati.position.set(0, dy + kh + 0.03, kz); grp.add(cati);
    const camM = isikli ? new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffc070, emissiveIntensity: 1.6 }) : new THREE.MeshStandardMaterial({ color: 0x0a1018, roughness: 0.1, metalness: 0.4 });
    for (const s of [-1, 1]) { const p = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(kd * 0.75, kh * 0.38), camM)); p.position.set(s * (kw / 2 + 0.005), dy + kh * 0.66, kz); p.rotation.y = s * Math.PI / 2; grp.add(p); }
    const on = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(kw * 0.8, kh * 0.36), camM)); on.position.set(0, dy + kh * 0.68, kz - kd / 2 - 0.005); on.rotation.y = Math.PI; grp.add(on);
    if (isikli) { const l = new THREE.PointLight(0xffb060, 2.5, 5, 2); l.position.set(0, dy + kh + 0.5, kz); grp.add(l); }
  }
  if (direk) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 3.2, 8), koyu); d.position.set(0, dy + 1.6, -L * 0.16); grp.add(d);
    const f = golgesiz(new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xfff2d8, emissiveIntensity: 4 }))); f.position.set(0, dy + 3.22, -L * 0.16); grp.add(f);
    const baston = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.6, 6), koyu); baston.position.set(0, dy + 2.4, -L * 0.16 + 0.5); baston.rotation.x = 0.9; grp.add(baston);
  }
  // usturmaça lastikleri
  const lastik = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.9 });
  for (const s of [-1, 1]) for (const t of [0.3, 0.55]) { const tr = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.07, 6, 12), lastik); tr.position.set(s * (gen(t) + 0.05), kupeste(t) - 0.35, -(t - 0.5) * L); tr.rotation.y = Math.PI / 2; grp.add(tr); }
  if (ad) {
    const tx = tabelaDoku(ad, { zemin: 'rgba(0,0,0,0)', yazi: '#1a2a4a', font: 'italic 700 ', w: 512, h: 128 });
    for (const s of [-1, 1]) { const p = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.27), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.6 }))); const t = 0.82; p.position.set(s * (gen(t) + 0.02), kupeste(t) - 0.3, -(t - 0.5) * L); p.rotation.y = s * Math.PI / 2 + s * 0.25; grp.add(p); }
  }
  void ahsap;
  return grp;
}

// Tabela/afiş dokusu: düz zemin üzerine ortalanmış yazı (çok satır '\n').
export function tabelaDoku(yazi, { zemin = '#1f3a5a', yazi: renk = '#ffffff', font = '700 ', w = 512, h = 128, kenar = null, aile = 'system-ui, "Segoe UI", sans-serif' } = {}) {
  return tuval('tabela' + yazi + zemin + renk + font + w + h + kenar, w, h, (k) => {
    k.fillStyle = zemin; k.fillRect(0, 0, w, h);
    if (kenar) { k.strokeStyle = kenar; k.lineWidth = Math.max(3, h * 0.05); k.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12); }
    const satir = yazi.split('\n'), fs = Math.min(h * 0.62 / satir.length, w * 1.6 / Math.max(...satir.map(s => s.length)));
    k.fillStyle = renk; k.font = font + Math.round(fs) + 'px ' + aile; k.textAlign = 'center'; k.textBaseline = 'middle';
    satir.forEach((s, i) => k.fillText(s, w / 2, h / 2 + (i - (satir.length - 1) / 2) * fs * 1.15));
  });
}
// Tabela levhası (kendi ışığıyla hafif parlar)
export function tabela(g, yazi, w, h, x, y, z, { ry = 0, isik = 0.5, ...ayar } = {}) {
  const t = tabelaDoku(yazi, Object.assign({ w: 512, h: Math.max(64, Math.round(512 * h / w)) }, ayar));
  const m = golgesiz(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: isik, roughness: 0.5 })));
  m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m;
}

// Asma tavan dokusu (60x60 karolar, derz çizgileri; tekrar edilebilir)
export function tavanKaro(renk = '#e8e8e2') {
  const t = tuval('tavan' + renk, 128, 128, (k, w) => {
    k.fillStyle = renk; k.fillRect(0, 0, w, w);
    const r = rnd(9); for (let i = 0; i < 600; i++) { k.fillStyle = `rgba(0,0,0,${r() * 0.06})`; k.fillRect(r() * w, r() * w, 1.5, 1.5); }
    k.fillStyle = '#b8b8b0'; k.fillRect(0, 0, w, 3); k.fillRect(0, 0, 3, w);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// Örümcek ağı (saydam, köşelere)
export function orumcekAgi() {
  return tuval('ag', 256, 256, (k, w) => {
    k.clearRect(0, 0, w, w); k.strokeStyle = 'rgba(220,220,210,0.55)'; k.lineWidth = 1;
    for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI / 2; k.beginPath(); k.moveTo(0, 0); k.lineTo(Math.cos(a) * w, Math.sin(a) * w); k.stroke(); }
    for (let rr = 18; rr < w; rr += 16 + rr * 0.08) { k.beginPath(); for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2, q = rr * (0.92 + 0.08 * Math.sin(i * 3)); i ? k.lineTo(Math.cos(a) * q, Math.sin(a) * q) : k.moveTo(Math.cos(a) * q, Math.sin(a) * q); } k.stroke(); }
  });
}
// Ağ (balık ağı) dokusu: saydam ızgara, yer yer düğüm
export function agDoku(renk = 'rgba(60,120,100,0.9)') {
  const t = tuval('balikagi' + renk, 128, 128, (k, w) => {
    k.clearRect(0, 0, w, w); k.strokeStyle = renk; k.lineWidth = 1.6;
    for (let i = 0; i <= w; i += 16) { k.beginPath(); k.moveTo(i, 0); k.lineTo(i + 8, w); k.stroke(); k.beginPath(); k.moveTo(0, i); k.lineTo(w, i + 6); k.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// Duvar kâğıdı (damask benzeri tekrar eden motif)
export function duvarKagidi(zemin = '#4a2a24', motif = '#6a3a2c', tohum = 2) {
  const t = tuval('dk' + zemin + motif + tohum, 256, 256, (k, w) => {
    k.fillStyle = zemin; k.fillRect(0, 0, w, w); k.fillStyle = motif;
    const sek = (cx, cy, s) => { k.beginPath(); k.moveTo(cx, cy - 40 * s); k.bezierCurveTo(cx + 30 * s, cy - 20 * s, cx + 26 * s, cy + 20 * s, cx, cy + 40 * s); k.bezierCurveTo(cx - 26 * s, cy + 20 * s, cx - 30 * s, cy - 20 * s, cx, cy - 40 * s); k.fill();
      k.fillRect(cx - 2 * s, cy - 56 * s, 4 * s, 112 * s); k.beginPath(); k.arc(cx, cy, 10 * s, 0, 7); k.fillStyle = zemin; k.fill(); k.fillStyle = motif; };
    sek(64, 64, 1); sek(192, 192, 1); sek(192, -64, 1); sek(64, 320, 1); sek(-64, 192, 1); sek(320, 64, 1);
    k.fillRect(0, 126, 6, 4); k.fillRect(128, -2, 4, 6);
    const r = rnd(tohum), img = k.getImageData(0, 0, w, w), d = img.data; for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 12; d[i] += n; d[i + 1] += n; d[i + 2] += n; } k.putImageData(img, 0, 0);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// Duman/sis tabakası dokusu (yumuşak, düzensiz)
export function dumanDoku() {
  return tuval('duman', 256, 128, (k, w, h) => {
    const r = rnd(4); k.clearRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const x = w * (0.25 + r() * 0.5), y = h * (0.42 + r() * 0.16), rr = 14 + r() * 22; const gg = k.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, 'rgba(255,255,255,0.18)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = gg; k.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  });
}
