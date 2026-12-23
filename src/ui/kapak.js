// Hikâye kapakları. Asıl kapak: Blender Cycles ile oyundaki 3D karakterlerden üretilmiş sinematik görüntü
// (scripts/kapak/: public/kapak/<id>.webp dikey 2:3 ve <id>_genis.webp yatay 16:9). Başlık görsele gömülmez; HTML
// üstüne yazar. Görüntü yüklenemezse (dosya yok, ağ yok) aşağıdaki 2D kapak yedek olarak kurulur.
//
// Yedek kapak: hikâyenin 1-2 baş karakteri 2D karakter çiziciyle, mekâna göre fotoğrafımsı (bokeh) bir
// arka planın önünde. Karakter çizimi src/karakter2d'nin dışa açık fonksiyonlarıyla yapılır; her kapak bir kez
// üretilip önbelleğe alınır (SVG -> blob URL -> <img>).
import { karakterSVG } from '../karakter2d/ciz.js';
import { hikayeEsle } from '../karakter2d/eslem.js';
import './kapak.css';

// Sinematik kapak görüntüsünün adresi (dikey: menü kartı, genis: hikâye ayrıntısı)
export const kapakResmi = (w, gorunum = 'dikey') => './kapak/' + w.id + (gorunum === 'genis' ? '_genis' : '') + '.webp';

// Kapakta görünecek karakterler (kadro anahtarı, ifade). Tanımlı değilse ilişki listesinden ya da kadrodan ilk ikisi.
const BAS = {
  yali: [['muzeyyen', 'notr'], ['kenan', 'endiseli']],
  evarkadasi: [['ece', 'endiseli'], ['umut', 'gulumse']],
  ailegrubu: [['selin', 'gulumse'], ['ege', 'utangac']],
  ilkmaas: [['defne', 'gulumse'], ['kaan', 'notr']],
  oda214: [['ekin', 'endiseli'], ['sarp', 'gulumse']],
  vapur: [['nazli', 'notr'], ['metin', 'endiseli']],
  pencere: [['deniz', 'utangac'], ['aras', 'gulumse']],
  ekip: [['zeynep', 'kizgin'], ['cemil', 'notr']],
  fal: [['ece', 'saskin'], ['kaan', 'gulumse']],
  racon: [['leyla', 'notr'], ['kadir', 'kizgin']],
  masa: [['deniz', 'gulumse'], ['toprak', 'utangac']],
  gece: [['feride', 'endiseli'], ['kerem', 'notr']],
  firar: [['nebahat', 'gulumse'], ['husnu', 'gulumse']],
  aidat: [['gulseren', 'saskin'], ['ferruh', 'notr']],
  dukkan: [['riza', 'gulumse'], ['tuncay', 'kahkaha']],
  kombi: [['ceren', 'gulumse'], ['arda', 'saskin']],
  sandik: [['tahsin', 'kahkaha'], ['nuran', 'gulumse']],
  kedi: [['nihat', 'saskin'], ['begum', 'gulumse']],
  canta: [['kuzey', 'saskin'], ['sabahat', 'gulumse']],
  ekmek: [['doruk', 'kahkaha'], ['gamze', 'gulumse']]
};

// Mekân ışıkları: [üst, orta, alt, bokeh renkleri]
const MEKAN = {
  ev: ['#f6c27a', '#a5532c', '#2a1410', ['#ffd9a0', '#ffb35c', '#fff1d6']],
  oda: ['#7d8fd8', '#3a2f6e', '#120d24', ['#ffd88a', '#b3c4ff', '#ff9fd0']],
  ofis: ['#bfe0f0', '#3f6f8f', '#10202c', ['#e8f6ff', '#9fd7ff', '#ffe7b0']],
  kafe: ['#f0b98a', '#7a3f2a', '#1c0f0c', ['#ffcf8a', '#ff9a5a', '#fff0c8']],
  sokak: ['#ffb46a', '#45346a', '#0d0c1c', ['#ffbf6a', '#ff6a5a', '#7ad0ff']],
  yali: ['#9fc7d8', '#2f4f6a', '#0b1420', ['#ffe0a0', '#bfe8ff', '#ffd27a']],
  iskele: ['#f5a07a', '#4a4f8a', '#0e1424', ['#ffd08a', '#9fc8ff', '#ff9a7a']],
  apartman: ['#f2a6b8', '#5a3a6a', '#160e1c', ['#ffd0a0', '#ffa0c0', '#fff0d8']],
  gazino: ['#e8584f', '#5a1420', '#14060a', ['#ffcf6a', '#ff5a5a', '#ffe0a0']],
  bahce: ['#c8e8a0', '#4a7a4a', '#0f1c10', ['#fff6c0', '#ffd0e0', '#d0ffb0']],
  okul: ['#d8e0f0', '#4a5a7a', '#121826', ['#fff0c0', '#c0d8ff', '#ffe0a0']]
};

function tohum(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) ^ 0x9e3779b9) >>> 0) / 4294967296; }

// Kapalı göz ve konuşma ağızlarını gizleyen stil (karakterSVG bütün varyantları birlikte üretir).
const SABIT = '<style>.k2-goz-kapali,.k2-agiz-1,.k2-agiz-2,.k2-agiz-3,.k2-agiz-4{display:none}</style>';
const onbellek = {};

function secilenler(w) {
  if (BAS[w.id]) return BAS[w.id].filter(([k]) => w.cast && w.cast[k]);
  const keys = Object.keys(w.iliskiler || {}).filter(k => w.cast && w.cast[k]);
  return (keys.length ? keys : Object.keys(w.cast || {})).slice(0, 2).map(k => [k, 'gulumse']);
}

// Kapaktaki karakter görüntüleri: SVG çizimi pahalıdır (karakter başına ~120 KB, çizmesi de rasterlemesi de ana iş
// parçacığını tutar). Bu yüzden görüntüler kart ekrana gelince, boşta, tek tek üretilir; bir kez rasterlanıp (WebP/PNG)
// tarayıcı önbelleğinde (Cache Storage) saklanır, sonraki açılışlarda doğrudan oradan gelir.
const ONBELLEK = 'senaryo-kapak-v1', KAPAK_BOY = 640, KAPAK_EN = 430;
function ozet(t) { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
const bosta = f => (typeof requestIdleCallback === 'function' ? requestIdleCallback(f, { timeout: 600 }) : setTimeout(f, 30));
let sira = Promise.resolve();
const tek = is => (sira = sira.then(() => new Promise(r => bosta(() => Promise.resolve().then(is).then(r, r)))));

async function rasterle(svg) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const im = new Image(); im.src = url; await im.decode();
    const cv = document.createElement('canvas'); cv.width = KAPAK_EN; cv.height = KAPAK_BOY;
    cv.getContext('2d').drawImage(im, 0, 0, KAPAK_EN, KAPAK_BOY);
    return await new Promise(r => cv.toBlob(b => r(b), 'image/webp', 0.86));
  } finally { URL.revokeObjectURL(url); }
}
async function kisiGorseli(w, k, ifade, p) {
  const anahtar = './kapak/' + w.id + '/' + k + '-' + ozet(JSON.stringify(p) + ifade) + '.img';
  let cache = null;
  try { cache = typeof caches !== 'undefined' ? await caches.open(ONBELLEK) : null; } catch (e) { cache = null; }
  if (cache) { const h = await cache.match(anahtar).catch(() => null); if (h) return URL.createObjectURL(await h.blob()); }
  // Tam boy çizim, kapak için baştan kalçaya kırpılır (yalnızca viewBox değişir).
  const svg = karakterSVG(p, { ifade }).replace(/viewBox="[^"]*"/, 'viewBox="35 8 430 640"').replace('<defs>', SABIT + '<defs>');
  const blob = await rasterle(svg).catch(() => null);
  if (!blob) return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  if (cache) cache.put(anahtar, new Response(blob, { headers: { 'Content-Type': blob.type } })).catch(() => {});
  return URL.createObjectURL(blob);
}

// { arka: CSS arka plan, kisiler: [{ i, n, src: Promise<url> }] } — görüntüler istenince (yukle) üretilir.
export function kapak(w) {
  if (onbellek[w.id]) return onbellek[w.id];
  const m = MEKAN[w.set] || MEKAN.ev, R = tohum(w.id);
  // Fotoğrafımsı arka plan: ışık kaynağı, derinlik bulanıklığında bokeh, zemin gölgesi.
  const bokeh = [];
  for (let i = 0; i < 9; i++) {
    const x = Math.round(R() * 100), y = Math.round(8 + R() * 48), r = Math.round(4 + R() * 10), c = m[3][i % m[3].length], a = (0.25 + R() * 0.45).toFixed(2);
    bokeh.push(`radial-gradient(circle at ${x}% ${y}%, ${c} 0 ${r * 0.55}px, color-mix(in srgb, ${c} ${Math.round(a * 100)}%, transparent) ${r}px, transparent ${r + 1}px)`);
  }
  const arka = [
    ...bokeh,
    `radial-gradient(120% 70% at ${30 + Math.round(R() * 40)}% 18%, color-mix(in srgb, ${m[0]} 85%, transparent), transparent 62%)`,
    `radial-gradient(90% 40% at 50% 100%, rgba(0,0,0,.55), transparent 70%)`,
    `linear-gradient(170deg, ${m[1]} 0%, color-mix(in srgb, ${m[1]} 55%, ${m[2]}) 55%, ${m[2]} 100%)`
  ].join(', ');
  const sec = secilenler(w);
  let params = null, sozler = null;
  const kisiler = sec.map(([k, ifade], i) => ({ i, n: sec.length, k, ifade }));
  // Görüntüleri sırayla (boşta) üretir; aynı kapak için bir kez.
  const yukle = () => sozler || (sozler = kisiler.map(x => tek(() => { params = params || hikayeEsle(w); return kisiGorseli(w, x.k, x.ifade, params[x.k]); })));
  return (onbellek[w.id] = { arka, kisiler, yukle, vurgu: w.renk || '#f0b54a' });
}
