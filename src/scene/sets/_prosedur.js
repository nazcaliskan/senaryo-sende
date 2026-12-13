import * as THREE from 'three';
import { rnd } from '../prims.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Kodla üretilen dokular ve dağınıklık (dosya indirmez, mobilde hafiftir):
// kilim/halı, kumaş dokusu, soyut tablolar, pencere dışı şehir manzarası (gündüz/gece), ekran içerikleri,
// ayrıca kitap sıraları, fincanlar, kablolar, çerçeveler gibi küçük nesneler.

const onbellek = new Map();
function tuval(anahtar, w, h, ciz, { srgb = true, tekrar = false } = {}) {
  if (onbellek.has(anahtar)) return onbellek.get(anahtar);
  const c = document.createElement('canvas'); c.width = w; c.height = h; ciz(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4;
  if (tekrar) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  onbellek.set(anahtar, t); return t;
}
const hex = n => '#' + (n >>> 0).toString(16).padStart(6, '0');

// Kilim / halı: geometrik desenli, kenar şeritli, hafif lekeli. Renkler: [zemin, desen1, desen2, kenar]
export function kilim(renkler = [0x8a2a24, 0xe8d8b8, 0x2a3a5a, 0x3a1a14], tohum = 3) {
  return tuval('kilim' + renkler.join() + tohum, 512, 320, (k, w, h) => {
    const r = rnd(tohum);
    k.fillStyle = hex(renkler[0]); k.fillRect(0, 0, w, h);
    k.fillStyle = hex(renkler[3]); k.fillRect(0, 0, w, 26); k.fillRect(0, h - 26, w, 26); k.fillRect(0, 0, 22, h); k.fillRect(w - 22, 0, 22, h);
    k.strokeStyle = hex(renkler[1]); k.lineWidth = 4; k.strokeRect(34, 36, w - 68, h - 72);
    // ortada baklava sırası
    for (let i = 0; i < 4; i++) {
      const cx = 100 + i * 104, cy = h / 2;
      for (const [s, c] of [[60, renkler[1]], [42, renkler[2]], [24, renkler[1]], [10, renkler[3]]]) {
        k.fillStyle = hex(c); k.beginPath(); k.moveTo(cx, cy - s); k.lineTo(cx + s * 0.7, cy); k.lineTo(cx, cy + s); k.lineTo(cx - s * 0.7, cy); k.closePath(); k.fill();
      }
    }
    // kenar motifleri
    k.fillStyle = hex(renkler[2]);
    for (let x = 40; x < w - 40; x += 18) { k.fillRect(x, 48, 8, 8); k.fillRect(x, h - 56, 8, 8); }
    // dokuma çizgileri, yıpranma, el boyası iplik partilerinin yatay renk kuşakları (abraş) ve solmuş/aşınmış lekeler
    const img = k.getImageData(0, 0, w, h), d = img.data;
    const kusak = new Float32Array(w); for (let x = 0, v = 1; x < w; x++) { if (r() < 0.04) v = 0.88 + r() * 0.17; kusak[x] = v; }
    const leke = Array.from({ length: 5 }, () => [r() * w, r() * h, 40 + r() * 90, 0.08 + r() * 0.1]);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, n = ((x % 3 === 0) ? -10 : 0) + ((y % 2) ? -6 : 4) + (r() - 0.5) * 22;
      let f = kusak[x]; for (const [lx, ly, lr, lg] of leke) { const q = ((x - lx) ** 2 + (y - ly) ** 2) / (lr * lr); if (q < 1) f += lg * (1 - q); }
      for (let c = 0; c < 3; c++) d[i + c] = Math.min(255, (d[i + c] + n) * f + (f > 1 ? (f - 1) * 120 : 0));
    }
    k.putImageData(img, 0, 0);
  });
}

// Kumaş dokusu (döşeme, perde): renk ve dokuma; tekrar edilebilir.
export function kumas(renk, tohum = 7, olcek = 1) {
  const t = tuval('kumas' + renk + tohum, 256, 256, (k, w, h) => {
    const r = rnd(tohum); k.fillStyle = hex(renk); k.fillRect(0, 0, w, h);
    const img = k.getImageData(0, 0, w, h), d = img.data;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, weave = ((x + (y >> 1)) % 4 < 2 ? 7 : -7) + ((y % 2) ? 3 : -3), n = weave + (r() - 0.5) * 18;
      d[i] = Math.max(0, Math.min(255, d[i] + n)); d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n)); d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    }
    k.putImageData(img, 0, 0);
  }, { tekrar: true });
  const c = t.clone(); c.repeat.set(4 * olcek, 4 * olcek); c.needsUpdate = true; return c;
}
export const kumasMat = (renk, ek = {}) => new THREE.MeshStandardMaterial(Object.assign({ map: kumas(renk), roughness: 0.95, color: 0xffffff }, ek));

// Soyut / manzara tablo
export function tablo(tohum = 1, tur = 'soyut') {
  return tuval('tablo' + tohum + tur, 256, 320, (k, w, h) => {
    const r = rnd(tohum * 97 + 5);
    const paletler = [[0xe8dcc4, 0xc8553d, 0x2d4a6a, 0xf2a541, 0x1b1b1e], [0xf4efe6, 0x5a7d6a, 0xd9a05b, 0x2b3a42, 0xb44b3a], [0xeae2d6, 0x4a6fa5, 0xe9c46a, 0x264653, 0xe76f51], [0x1e2a38, 0xd8b26e, 0x9a3b3b, 0xe8e0d0, 0x5c7c8a]];
    const p = paletler[tohum % paletler.length];
    if (tur === 'manzara') {
      const g = k.createLinearGradient(0, 0, 0, h * 0.6); g.addColorStop(0, hex(p[2])); g.addColorStop(1, hex(p[0])); k.fillStyle = g; k.fillRect(0, 0, w, h);
      k.fillStyle = hex(p[3]); k.beginPath(); k.moveTo(0, h * 0.62); for (let x = 0; x <= w; x += 16) k.lineTo(x, h * (0.5 + r() * 0.1)); k.lineTo(w, h); k.lineTo(0, h); k.fill();
      k.fillStyle = hex(p[1]); k.globalAlpha = 0.8; k.fillRect(0, h * 0.72, w, h * 0.28); k.globalAlpha = 1;
      k.fillStyle = hex(p[3]); k.beginPath(); k.arc(w * 0.72, h * 0.25, 22, 0, 7); k.fill();
    } else {
      k.fillStyle = hex(p[0]); k.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) {
        k.fillStyle = hex(p[1 + (i % 4)]); k.globalAlpha = 0.75 + r() * 0.25;
        if (r() < 0.5) { k.beginPath(); k.arc(r() * w, r() * h, 20 + r() * 70, 0, 7); k.fill(); }
        else k.fillRect(r() * w * 0.8, r() * h * 0.8, 30 + r() * 120, 10 + r() * 90);
      }
      k.globalAlpha = 1; k.strokeStyle = hex(p[4]); k.lineWidth = 3; k.beginPath(); k.moveTo(r() * w, 0); k.bezierCurveTo(r() * w, h * 0.3, r() * w, h * 0.7, r() * w, h); k.stroke();
    }
    // tuval dokusu
    const img = k.getImageData(0, 0, w, h), d = img.data; for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n; } k.putImageData(img, 0, 0);
  });
}

// Pencere dışı İstanbul manzarası: gökyüzü, katman katman apartmanlar (ışıklı pencereler), uzakta cami silueti ve Boğaz.
// gece: true ise karanlık gök, yanan pencereler. Emissive düzlem olarak kullanılır (ışık hesabı gerektirmez).
export function sehir({ gece = false, tohum = 11, bogaz = true } = {}) {
  // büyük ekranda iki kat çözünürlük; telefonda 1024x512 (bellek ve üretim süresi)
  const kat = typeof window !== 'undefined' && Math.min(window.innerWidth, window.innerHeight) >= 560 ? 2 : 1;
  return tuval('sehir' + gece + tohum + bogaz + kat, 1024 * kat, 512 * kat, (k) => {
    k.scale(kat, kat); const w = 1024, h = 512;   // çizim 1024x512 mantığında
    const r = rnd(tohum);
    const g = k.createLinearGradient(0, 0, 0, h * 0.7);
    if (gece) { g.addColorStop(0, '#060a18'); g.addColorStop(0.7, '#18223a'); g.addColorStop(1, '#3a3446'); }
    else { g.addColorStop(0, '#7fa8d8'); g.addColorStop(0.65, '#c4d8ea'); g.addColorStop(1, '#efe6d6'); }
    k.fillStyle = g; k.fillRect(0, 0, w, h);
    if (!gece) { k.fillStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 9; i++) { const x = r() * w, y = 30 + r() * 120; for (let j = 0; j < 5; j++) { k.beginPath(); k.ellipse(x + j * 22, y + (j % 2) * 6, 40, 14, 0, 0, 7); k.fill(); } } }
    else { k.fillStyle = '#fff'; for (let i = 0; i < 80; i++) { k.globalAlpha = r() * 0.8; k.fillRect(r() * w, r() * h * 0.45, 1.5, 1.5); } k.globalAlpha = 1; }
    const ufuk = h * 0.56;
    if (bogaz) {   // uzak kıyı + Boğaz
      k.fillStyle = gece ? '#141a28' : '#8a9aa8'; k.beginPath(); k.moveTo(0, ufuk); for (let x = 0; x <= w; x += 20) k.lineTo(x, ufuk - 18 - Math.sin(x / 140) * 10 - r() * 4); k.lineTo(w, ufuk + 6); k.lineTo(0, ufuk + 6); k.fill();
      // cami silueti
      const cx = w * 0.32, cy = ufuk - 22; k.beginPath(); k.arc(cx, cy, 20, Math.PI, 0); k.fill(); k.fillRect(cx - 34, cy, 68, 10);
      for (const dx of [-40, 40]) k.fillRect(cx + dx - 2, cy - 44, 4, 54);
      if (gece) { k.fillStyle = '#ffd890'; for (let i = 0; i < 70; i++) k.fillRect(r() * w, ufuk - 4 - r() * 18, 2, 2); }
      const s = k.createLinearGradient(0, ufuk, 0, ufuk + 70); s.addColorStop(0, gece ? '#121c30' : '#5f8aa8'); s.addColorStop(1, gece ? '#0a1220' : '#3e6a88');
      k.fillStyle = s; k.fillRect(0, ufuk + 4, w, 70);
      if (gece) { k.fillStyle = 'rgba(255,210,140,0.35)'; for (let i = 0; i < 40; i++) k.fillRect(r() * w, ufuk + 8 + r() * 60, 10 + r() * 20, 1); }
    }
    // yakın apartman katmanları
    for (let kat = 0; kat < 3; kat++) {
      const taban = h, ton = gece ? [0x1a1c26, 0x14161e, 0x0e1016][kat] : [0xb8aa98, 0xa89480, 0x8a7a6a][kat];
      let x = -20;
      while (x < w) {
        const bw = 50 + r() * 90, bh = (kat + 1) * 40 + r() * 90, top = ufuk + 40 + kat * 34 - bh * 0.5;
        k.fillStyle = hex(ton + Math.floor(r() * 3) * 0x060504); k.fillRect(x, top, bw, taban - top);
        k.fillStyle = gece ? '#0a0b10' : hex(ton - 0x1a1a1a); k.fillRect(x - 2, top - 4, bw + 4, 5);   // çatı kenarı
        // pencereler
        for (let yy = top + 10; yy < taban - 10; yy += 16) for (let xx = x + 7; xx < x + bw - 10; xx += 14) {
          if (gece) { const on = r() < 0.32; k.fillStyle = on ? (r() < 0.7 ? '#ffcf88' : '#cfe0ff') : '#1c1e28'; }
          else k.fillStyle = r() < 0.5 ? '#5a6878' : '#7a8898';
          k.fillRect(xx, yy, 7, 9);
        }
        x += bw + 2 + r() * 6;
      }
    }
  });
}

// Ekran içerikleri: 'kod', 'tablo' (hesap tablosu), 'grafik', 'tv', 'mesaj'
export function ekran(tur = 'kod', tohum = 1) {
  return tuval('ekran' + tur + tohum, 512, 320, (k, w, h) => {
    const r = rnd(tohum * 31 + 7);
    if (tur === 'kod') {
      k.fillStyle = '#1e1f26'; k.fillRect(0, 0, w, h); k.fillStyle = '#2a2c36'; k.fillRect(0, 0, 90, h); k.fillRect(0, 0, w, 18);
      const renk = ['#c792ea', '#82aaff', '#c3e88d', '#f78c6c', '#89ddff', '#d0d0d0'];
      for (let y = 30; y < h - 8; y += 13) { let x = 100 + Math.floor(r() * 4) * 16; const n = 1 + Math.floor(r() * 5); for (let i = 0; i < n; i++) { const ww = 14 + r() * 70; k.fillStyle = renk[Math.floor(r() * renk.length)]; k.fillRect(x, y, ww, 6); x += ww + 8; } }
      k.fillStyle = '#5a5c6a'; for (let y = 30; y < h; y += 13) k.fillRect(12, y, 50 + r() * 20, 5);
    } else if (tur === 'tablo') {
      k.fillStyle = '#ffffff'; k.fillRect(0, 0, w, h); k.fillStyle = '#1d6f42'; k.fillRect(0, 0, w, 24); k.fillStyle = '#f2f2f2'; k.fillRect(0, 24, w, 18);
      k.strokeStyle = '#d8d8d8'; k.lineWidth = 1; for (let x = 0; x < w; x += 64) { k.beginPath(); k.moveTo(x, 42); k.lineTo(x, h); k.stroke(); } for (let y = 42; y < h; y += 14) { k.beginPath(); k.moveTo(0, y); k.lineTo(w, y); k.stroke(); }
      k.fillStyle = '#444'; for (let y = 46; y < h; y += 14) for (let x = 6; x < w; x += 64) if (r() < 0.8) k.fillRect(x, y, 14 + r() * 40, 5);
      k.fillStyle = '#ffe48a'; k.fillRect(128, 102, 64, 14);
    } else if (tur === 'grafik') {
      k.fillStyle = '#f6f7fb'; k.fillRect(0, 0, w, h); k.fillStyle = '#3b4b6b'; k.fillRect(0, 0, w, 26); k.fillStyle = '#e2e6ef'; k.fillRect(0, 26, 80, h);
      for (let i = 0; i < 3; i++) { k.fillStyle = '#ffffff'; k.fillRect(96 + i * 136, 40, 124, 56); k.fillStyle = ['#4a7bd0', '#3aa876', '#e07a3a'][i]; k.fillRect(106 + i * 136, 52, 60, 14); k.fillStyle = '#9aa'; k.fillRect(106 + i * 136, 74, 90, 6); }
      k.fillStyle = '#fff'; k.fillRect(96, 110, 400, 196);
      for (let i = 0; i < 12; i++) { const bh = 30 + r() * 140; k.fillStyle = i % 2 ? '#4a7bd0' : '#8fb0e8'; k.fillRect(112 + i * 31, 296 - bh, 20, bh); }
      k.strokeStyle = '#e07a3a'; k.lineWidth = 3; k.beginPath(); for (let i = 0; i < 12; i++) k.lineTo(122 + i * 31, 200 - r() * 70); k.stroke();
    } else if (tur === 'tv') {
      const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2a4f7a'); g.addColorStop(1, '#0d1626'); k.fillStyle = g; k.fillRect(0, 0, w, h);
      k.fillStyle = '#c9a77a'; k.beginPath(); k.ellipse(w * 0.36, h * 0.42, 52, 64, 0, 0, 7); k.fill();               // spiker silüeti
      k.fillStyle = '#20232c'; k.beginPath(); k.ellipse(w * 0.36, h * 0.95, 110, 90, 0, 0, 7); k.fill();
      k.fillStyle = '#c62828'; k.fillRect(0, h * 0.74, w, 40); k.fillStyle = '#fff'; k.font = '700 22px sans-serif'; k.fillText('SON DAKİKA', 14, h * 0.74 + 28);
      k.fillStyle = '#f2f2f2'; k.fillRect(0, h * 0.74 + 40, w, 26); k.fillStyle = '#222'; k.font = '16px sans-serif'; k.fillText('İstanbul’da hava yarın parçalı bulutlu, akşam saatlerinde sağanak bekleniyor', 10, h * 0.74 + 59);
      k.fillStyle = 'rgba(255,255,255,0.85)'; k.font = '700 18px sans-serif'; k.fillText('20:47', w - 70, 30);
    } else {
      k.fillStyle = '#ece5dd'; k.fillRect(0, 0, w, h); k.fillStyle = '#075e54'; k.fillRect(0, 0, w, 34);
      for (let y = 46, i = 0; y < h - 30; y += 34, i++) { const sag = r() < 0.5, ww = 120 + r() * 200; k.fillStyle = sag ? '#dcf8c6' : '#ffffff'; k.fillRect(sag ? w - ww - 12 : 12, y, ww, 24); }
    }
    // tarama çizgisi / parlama
    k.fillStyle = 'rgba(255,255,255,0.04)'; k.fillRect(0, 0, w, h * 0.45);
  });
}
// Ekran malzemesi: kendi ışığıyla parlar (bloom'a hafifçe değer).
export const ekranMat = (tur, tohum, guc = 1.1) => { const t = ekran(tur, tohum); return new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: guc, roughness: 0.25 }); };
export const manzaraMat = (ayar, guc = 1) => new THREE.MeshBasicMaterial({ map: sehir(ayar), toneMapped: true, color: new THREE.Color(guc, guc, guc), fog: false });

// ---------------------------------------------------------------- dağınıklık

const mt = (color, roughness = 0.7, metalness = 0, ek) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness, metalness }, ek));
const KITAP_RENK = [0x7a2a2a, 0x2a4a6a, 0xd8c8a0, 0x3a5a3a, 0x1a1a1a, 0xc89a40, 0x8a5a7a, 0xe8e0d0, 0x4a6a8a, 0xa84a2a, 0x5a4030];
let kitapMat = null;
// Raf üstüne kitap sırası (tek InstancedMesh: ucuz). x0'dan +x yönünde `uzunluk` boyunca dizer; ry ile döndürülebilir.
export function kitaplar(g, x0, y, z, uzunluk, { tohum = 1, ry = 0, derinlik = 0.2, yatik = true } = {}) {
  const r = rnd(tohum * 13 + 1), boylar = [];
  let x = 0; while (x < uzunluk) { const kal = 0.025 + r() * 0.035; if (x + kal > uzunluk) break; boylar.push([x + kal / 2, kal, 0.17 + r() * 0.1]); x += kal + (r() < 0.08 ? 0.06 : 0.002); }
  if (!kitapMat) kitapMat = mt(0xffffff, 0.75);
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), kitapMat, boylar.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  boylar.forEach(([bx, kal, boy], i) => {
    const egik = yatik && i === boylar.length - 1 && r() < 0.6 ? 0.25 : 0;
    e.set(0, 0, egik); q.setFromEuler(e);
    m4.compose(new THREE.Vector3(bx, boy / 2, (r() - 0.5) * 0.02), q, new THREE.Vector3(kal, boy, derinlik * (0.8 + r() * 0.2)));
    im.setMatrixAt(i, m4); im.setColorAt(i, c.setHex(KITAP_RENK[Math.floor(r() * KITAP_RENK.length)]).multiplyScalar(0.7 + r() * 0.4));
  });
  const grp = new THREE.Group(); grp.position.set(x0, y, z); grp.rotation.y = ry; grp.add(im); g.add(grp); im.castShadow = true; im.receiveShadow = true;
  return grp;
}

// Fincan/kupa (tabaklı ya da değil)
export function fincan(g, x, y, z, renk = 0xf4f0ea, tabak = true) {
  const m = mt(renk, 0.35);
  const f = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.085, 18, 1, true), m); f.material = m.clone(); f.material.side = THREE.DoubleSide; f.position.set(x, y + 0.045 + (tabak ? 0.01 : 0), z); g.add(f);
  const ic = new THREE.Mesh(new THREE.CircleGeometry(0.039, 16), mt(0x3a2416, 0.2)); ic.rotation.x = -Math.PI / 2; ic.position.set(x, y + 0.07 + (tabak ? 0.01 : 0), z); g.add(ic);
  const kulp = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 12, Math.PI), m); kulp.position.set(x + 0.045, y + 0.05 + (tabak ? 0.01 : 0), z); kulp.rotation.z = -Math.PI / 2; g.add(kulp);
  if (tabak) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.012, 20), m); t.position.set(x, y + 0.006, z); g.add(t); }
  return f;
}
// Su bardağı (cam)
export function bardak(g, x, y, z, dolu = 0.6) {
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.11, 16, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xeef6ff, roughness: 0.05, transmission: 0, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
  b.position.set(x, y + 0.055, z); b.userData.golgesiz = true; g.add(b);
  if (dolu > 0) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.03, 0.1 * dolu, 14), new THREE.MeshPhysicalMaterial({ color: 0xc8d8e0, roughness: 0.1, transparent: true, opacity: 0.35, depthWrite: false })); s.position.set(x, y + 0.004 + 0.05 * dolu, z); s.userData.golgesiz = true; g.add(s); }
  return b;
}
// Kablo: noktalardan geçen yumuşak boru (sarkma için orta noktaları aşağıda verin)
export function kablo(g, noktalar, renk = 0x111111, kalinlik = 0.006) {
  const egri = new THREE.CatmullRomCurve3(noktalar.map(p => new THREE.Vector3(...p)));
  const m = new THREE.Mesh(new THREE.TubeGeometry(egri, noktalar.length * 8, kalinlik, 5), mt(renk, 0.6)); m.userData.golgesiz = true; g.add(m); return m;
}
// Çerçeveli tablo (duvara): ince çerçeve + paspartu + resim. ry: duvar yönü
export function cerceve(g, w, h, x, y, z, { ry = 0, tohum = 1, tur = 'soyut', renk = 0x1a1a1a, paspartu = true } = {}) {
  const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry; g.add(grp);
  const cm = mt(renk, 0.5), t = 0.03;
  for (const [cw, ch, cx, cy] of [[w, t, 0, h / 2], [w, t, 0, -h / 2], [t, h, -w / 2, 0], [t, h, w / 2, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(cw + t, ch, 0.03), cm); b.position.set(cx, cy, 0.015); grp.add(b); }
  const p = paspartu ? 0.82 : 1;
  if (paspartu) { const pp = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mt(0xf4f0e8, 0.9)); pp.position.z = 0.005; grp.add(pp); }
  const res = new THREE.Mesh(new THREE.PlaneGeometry(w * p, h * p), mt(0xffffff, 0.8, 0, { map: tablo(tohum, tur) })); res.position.z = 0.008; grp.add(res);
  return grp;
}
// Kâğıt yığını / dağınık kâğıtlar
export function kagitlar(g, x, y, z, adet = 4, tohum = 2) {
  const r = rnd(tohum), m = mt(0xf6f4ee, 0.9);
  for (let i = 0; i < adet; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.002, 0.297), m); p.position.set(x + (r() - 0.5) * 0.12, y + 0.001 + i * 0.002, z + (r() - 0.5) * 0.1); p.rotation.y = (r() - 0.5) * 0.8; p.userData.golgesiz = true; g.add(p); }
}
// Basit saksı bitkisi (yaprak kümeleri) — model yoksa ya da küçük bitkiler için
export function saksi(g, x, y, z, { boy = 0.35, renk = 0xc8704a, tohum = 4 } = {}) {
  const r = rnd(tohum), grp = new THREE.Group(); grp.position.set(x, y, z); g.add(grp);
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.16, 16), mt(renk, 0.8)); s.position.y = 0.08; grp.add(s);
  const yaprak = mt(0x3e6b34, 0.6, 0, { side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), yaprak); l.scale.set(0.5, 1.6, 0.15); const a = i / 9 * Math.PI * 2; l.position.set(Math.cos(a) * 0.06, 0.16 + boy * (0.3 + r() * 0.5), Math.sin(a) * 0.06); l.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6); grp.add(l); }
  return grp;
}

// Örtülü eşya: üstüne çarşaf atılmış mobilya. Çok bölümlü kutu/silindir; tabanda etek gibi açılır, kenarlarda
// dikey kırışıklar, üst kenarlar yuvarlanır, üst yüzey hafif çöker. sirt: arka yarının ek yüksekliği (koltuk/sandalye).
export function ortu(g, w, h, d, x, z, m, { tohum = 1, ry = 0, sirt = 0, yuvarlak = false } = {}) {
  let geo = yuvarlak ? new THREE.CylinderGeometry(w / 2, w / 2, h, 56, 10, false) : new THREE.BoxGeometry(w, h, d, 18, 10, 18);
  geo.deleteAttribute('normal'); geo.deleteAttribute('uv'); geo = mergeVertices(geo);
  const p = geo.attributes.position, r = rnd(tohum), f1 = r() * 6, f2 = r() * 6, f3 = r() * 6;
  for (let i = 0; i < p.count; i++) {
    let vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i);
    const t = Math.min(1, Math.max(0, (vy + h / 2) / h)), ex = Math.abs(vx) / (w / 2), ez = Math.abs(vz) / ((yuvarlak ? w : d) / 2), kenar = yuvarlak ? Math.hypot(vx, vz) / (w / 2) : Math.max(ex, ez);
    const aci = Math.atan2(vz, vx), yon = Math.hypot(vx, vz) || 1;
    const kat = (Math.sin(aci * 13 + f1) * 0.6 + Math.sin(aci * 29 + f2) * 0.4) * 0.028 * Math.pow(1 - t, 0.7) * (kenar > 0.9 ? 1 : 0);
    const etek = Math.pow(1 - t, 3) * 0.1 * (kenar > 0.9 ? 1 : 0);
    vx += vx / yon * (etek + kat); vz += vz / yon * (etek + kat);
    if (t > 0.7) vy -= Math.pow(Math.max(0, kenar - 0.7) / 0.3, 2) * Math.min(0.12, h * 0.15) * (t - 0.7) / 0.3;     // yuvarlanan üst kenar
    if (t > 0.99 && kenar < 0.9) vy -= (1 - kenar) * 0.03 + Math.sin(vx * 6 + f3) * Math.sin(vz * 5) * 0.012;       // çöken üst yüzey
    if (sirt && vz < 0) vy += sirt * Math.min(1, -vz / (d * 0.3)) * Math.max(0, t - 0.3) / 0.7;
    p.setXYZ(i, vx, vy + h / 2, vz);
  }
  geo.computeVertexNormals();
  const o = new THREE.Mesh(geo, m); o.position.set(x, 0, z); o.rotation.y = ry; g.add(o); return o;
}

// ---------------------------------------------------------------- bitki örtüsü

// Yaprak kümesi dokusu (saydam zeminde onlarca yaprak): ağaç taçlarında kart olarak kullanılır.
function yaprakDoku(ton) {
  return tuval('yaprak' + ton, 256, 256, (k, w, h) => {
    const r = rnd(ton * 7 + 3); k.clearRect(0, 0, w, h);
    for (let i = 0; i < 170; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 110, x = w / 2 + Math.cos(a) * d, y = h / 2 + Math.sin(a) * d;
      const l = 0.25 + r() * 0.5, hue = 85 + ton * 12 + r() * 25;
      k.fillStyle = `hsl(${hue}, ${38 + r() * 25}%, ${l * 45}%)`;
      k.save(); k.translate(x, y); k.rotate(r() * 6.28); k.beginPath(); k.ellipse(0, 0, 9 + r() * 6, 4 + r() * 2.5, 0, 0, 7); k.fill(); k.restore();
    }
  });
}
const yaprakMatlar = {};
// Ağaç: konik gövde + birkaç dal + kartlardan oluşan, ışığı süzen taç. s: ölçek
export function agac(g, x, z, s = 1, tohum = 1) {
  const r = rnd(tohum * 17 + 5), grp = new THREE.Group(); grp.position.set(x, 0, z); g.add(grp);
  grp.userData.agac = { x, z, s, tohum };   // fotogerçekçi plakada (scripts/foto) gerçek ağaç modeliyle değiştirilir
  const kabuk = mt(0x4a3a2c, 0.95);
  const govde = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.2 * s, 2.8 * s, 9), kabuk); govde.position.y = 1.4 * s; govde.rotation.z = (r() - 0.5) * 0.08; grp.add(govde);
  for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * s, 0.07 * s, 1.3 * s, 6), kabuk); const a = i / 4 * Math.PI * 2 + r(); d.position.set(Math.cos(a) * 0.35 * s, (2.3 + r() * 0.6) * s, Math.sin(a) * 0.35 * s); d.rotation.set(Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8); grp.add(d); }
  const ton = tohum % 3;
  if (!yaprakMatlar[ton]) yaprakMatlar[ton] = new THREE.MeshStandardMaterial({ map: yaprakDoku(ton), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 });
  const kart = new THREE.PlaneGeometry(1.3 * s, 1.3 * s), n = 46;
  const im = new THREE.InstancedMesh(kart, yaprakMatlar[ton], n), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, u = r() * 2 - 1, rr = Math.cbrt(r()) * 1.25 * s;
    v.set(Math.cos(a) * Math.sqrt(1 - u * u) * rr * 1.2, 3.2 * s + u * rr * 0.75, Math.sin(a) * Math.sqrt(1 - u * u) * rr * 1.2);
    e.set(r() * 3, r() * 3, r() * 3); q.setFromEuler(e); m4.compose(v, q, new THREE.Vector3(1, 1, 1).multiplyScalar(0.8 + r() * 0.5)); im.setMatrixAt(i, m4);
    im.setColorAt(i, c.setScalar(0.75 + r() * 0.4));
  }
  im.castShadow = true; im.receiveShadow = true; grp.add(im);
  return grp;
}

// Çiçek tarhı: toprak şerit, yaprak öbekleri ve beş taç yapraklı çiçekler (hepsi örneklenmiş, ucuz).
export function cicekTarhi(g, x, z, en, boy, { tohum = 1, renkler = [0xff6a8a, 0xffd04a, 0xffffff, 0xb070e8, 0xff8a3a], yogunluk = 1 } = {}) {
  const r = rnd(tohum * 3 + 1), grp = new THREE.Group(); grp.position.set(x, 0, z); g.add(grp);
  const toprak = new THREE.Mesh(new THREE.PlaneGeometry(en, boy), mt(0x3a2a1e, 1)); toprak.rotation.x = -Math.PI / 2; toprak.position.y = 0.012; toprak.userData.golgesiz = true; grp.add(toprak);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  const nO = Math.round(en * boy * 22 * yogunluk), obek = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.09, 1), mt(0xffffff, 0.85), nO);
  for (let i = 0; i < nO; i++) { e.set(0, r() * 6, 0); q.setFromEuler(e); const sc = 0.6 + r() * 0.8; m4.compose(new THREE.Vector3((r() - 0.5) * en, 0.07 * sc, (r() - 0.5) * boy), q, new THREE.Vector3(sc, sc * 1.1, sc)); obek.setMatrixAt(i, m4); obek.setColorAt(i, c.setHSL(0.27 + r() * 0.07, 0.55, 0.07 + r() * 0.07)); }
  obek.castShadow = true; grp.add(obek);
  const nC = Math.round(en * boy * 26 * yogunluk), tac = new THREE.CircleGeometry(0.045, 5); tac.rotateX(-Math.PI / 2);
  const cicek = new THREE.InstancedMesh(tac, mt(0xffffff, 0.6, 0, { side: THREE.DoubleSide }), nC), orta = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 6, 4), mt(0xf0c020, 0.5), nC);
  for (let i = 0; i < nC; i++) {
    const p = new THREE.Vector3((r() - 0.5) * en, 0.12 + r() * 0.16, (r() - 0.5) * boy);
    e.set((r() - 0.5) * 0.7, r() * 6, (r() - 0.5) * 0.7); q.setFromEuler(e); const sc = 0.7 + r() * 0.6;
    m4.compose(p, q, new THREE.Vector3(sc, sc, sc)); cicek.setMatrixAt(i, m4); cicek.setColorAt(i, c.setHex(renkler[Math.floor(r() * renkler.length)]).multiplyScalar(0.8 + r() * 0.3));
    m4.compose(p.add(new THREE.Vector3(0, 0.006, 0)), q, new THREE.Vector3(1, 1, 1)); orta.setMatrixAt(i, m4);
  }
  grp.add(cicek, orta); cicek.userData.golgesiz = orta.userData.golgesiz = true;
  return grp;
}

// Dışarıdan görülen pencere: yanık (sıcak iç mekân, perde, bazen abajur/silüet) ya da karanlık (gök yansıması).
export function pencereMat(yanik = true, tohum = 1) {
  const t = tuval('pencere' + yanik + tohum, 96, 144, (k, w, h) => {
    const r = rnd(tohum * 11 + (yanik ? 1 : 2));
    if (yanik) {
      const g = k.createLinearGradient(0, 0, 0, h); const sicak = r() < 0.75;
      g.addColorStop(0, sicak ? '#ffd9a0' : '#d8e4ff'); g.addColorStop(1, sicak ? '#b8743a' : '#7a8ab8'); k.fillStyle = g; k.fillRect(0, 0, w, h);
      if (r() < 0.5) { k.fillStyle = 'rgba(40,24,12,0.85)'; k.fillRect(w * 0.2, h * 0.55, w * 0.5, h * 0.45); }           // mobilya
      if (r() < 0.35) { k.fillStyle = 'rgba(30,18,10,0.9)'; k.beginPath(); k.ellipse(w * 0.6, h * 0.42, 11, 13, 0, 0, 7); k.fill(); k.fillRect(w * 0.45, h * 0.5, 30, 60); }   // silüet
      k.fillStyle = sicak ? 'rgba(255,240,210,0.75)' : 'rgba(230,235,255,0.7)';
      for (const [x0, ww] of [[0, w * (0.18 + r() * 0.2)], [w * (0.75 - r() * 0.15), w]]) { k.fillRect(x0, 0, ww - x0 > 0 ? ww - x0 : ww, h); }
    } else {
      const g = k.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1c2638'); g.addColorStop(1, '#06080e'); k.fillStyle = g; k.fillRect(0, 0, w, h);
      k.fillStyle = 'rgba(120,140,180,0.12)'; k.beginPath(); k.moveTo(0, h * 0.2); k.lineTo(w * 0.6, 0); k.lineTo(w, 0); k.lineTo(0, h * 0.6); k.fill();
      if (r() < 0.5) { k.fillStyle = 'rgba(200,190,170,0.18)'; k.fillRect(0, 0, w * 0.3, h); k.fillRect(w * 0.7, 0, w * 0.3, h); }
    }
    k.fillStyle = '#e8e2d6'; k.fillRect(0, 0, w, 5); k.fillRect(0, h - 5, w, 5); k.fillRect(0, 0, 5, h); k.fillRect(w - 5, 0, 5, h); k.fillRect(w / 2 - 2, 0, 4, h); k.fillRect(0, h * 0.32, w, 4);
  });
  return new THREE.MeshStandardMaterial({ color: 0x111111, map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: yanik ? 1.25 : 0.25, roughness: 0.2, metalness: 0.1 });
}

// Düz levha (UV'leri 0..1: tuval dokuları için; duzlem() UV'leri metreye çevirir, o PBR dokular içindir)
export function levha(g, w, h, m, x, y, z, rx = 0, ry = 0) {
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); g.add(o); return o;
}
