// 2D karakter katmanı: 3D mekânın (canvas) üstünde, kameraya hizalı DOM katmanı.
// Her karakter için ifade başına hazır görüntüler (normal, göz kırpma, dört konuşma ağzı) üretilir; <img> olarak
// üst üste durur, yalnızca biri görünür. Böylece animasyon sırasında SVG yeniden çizilmez (telefonda akıcı).
import { karakterSVG, AGIZ_SAYISI } from './ciz.js';
import { agizBilgi, ara } from './konusma.js';
import { okumaKonumu } from '../audio/anlatici.js';
import { bolumEsle } from './eslem.js';
import { ifadeTahmin, anlaticiIfade } from './ifade.js';
import { S } from '../engine/state.js';

const kok = document.getElementById('kadro2d');
let params = {}, adlar = {}, dunya = '';
const kutular = {};            // anahtar -> { el, ic, ifade, setler: { ifade: { el, hazir } }, durum, kirpT, agizT, x, gor }
let sahnede = [], konusan = null, oyuncuP = null, sonKonusan = null, rim = undefined;
let konusMetin = '', konusBasladi = false;

// Görüntü durumları: 0 normal, 1 göz kırpma, 2.. konuşma ağızları (ciz.js AGIZ_SAYISI: yarı, geniş, yuvarlak, kapalı)
const DURUMLAR = [{ k: 0, a: 0 }, { k: 1, a: 0 }];
for (let a = 1; a < AGIZ_SAYISI; a++) DURUMLAR.push({ k: 0, a });
function varyant(svg, d) {
  const g = (sinif, acik) => `.${sinif}{display:${acik ? 'inline' : 'none'}}`;
  let stil = g('k2-goz-acik', !d.k) + g('k2-goz-kapali', d.k);
  for (let a = 0; a < AGIZ_SAYISI; a++) stil += g('k2-agiz-' + a, d.a === a);
  return svg.replace('<defs>', '<style>' + stil + '</style><defs>');
}
function urlOf(s) { return URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' })); }

function kutuOlustur(k) {
  const el = document.createElement('div'); el.className = 'k2kutu gizli'; el.dataset.k = k;
  const ic = document.createElement('div'); ic.className = 'k2ic'; el.appendChild(ic);
  kok.appendChild(el);
  return { el, ic, ifade: null, setler: {}, durum: 0, kirpT: 1 + Math.random() * 3, kirpBit: 0, agizT: 0, agiz: 0, hece: -1, x: 0, gor: false, _bekle: 0 };
}
// Bir ifadenin dört görüntüsünü hazırlar (önbellekli)
function setHazirla(k, kutu, ifade) {
  if (kutu.setler[ifade]) return kutu.setler[ifade];
  const svg = karakterSVG(k === '__oyuncu' ? oyuncuP : params[k], { ifade, rim: k === '__oyuncu' ? undefined : rim });
  const el = document.createElement('div'); el.className = 'k2set';
  const imgs = DURUMLAR.map((d, i) => { const im = new Image(); im.className = 'v' + i; im.alt = ''; im.draggable = false; im.src = urlOf(varyant(svg, d)); el.appendChild(im); return im; });
  const set = { el, imgs, hazir: Promise.all(imgs.map(im => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}))) };
  el._set = set; kutu.setler[ifade] = set;
  return set;
}
function ifadeAyarla(k, ifade) {
  const kutu = kutular[k]; if (!kutu || kutu.ifade === ifade) return;
  const set = setHazirla(k, kutu, ifade), once = kutu.ifade && kutu.setler[kutu.ifade];
  kutu.ifade = ifade;
  if (!set.el.parentNode) kutu.ic.appendChild(set.el);
  set.hazir.then(() => {
    if (kutu.ifade !== ifade) return;
    for (const s of Object.values(kutu.setler)) s.el.classList.toggle('on', s === set);
    // ışık değişince eskiyen görüntüler: yenisi hazır olunca kaldırılır
    const gecerli = new Set(Object.values(kutu.setler).map(s => s.el));
    for (const e of [...kutu.ic.children]) if (!gecerli.has(e)) { if (e._set) for (const im of e._set.imgs) URL.revokeObjectURL(im.src); e.remove(); }
    void once;
  });
}
function temizle(kutu) {
  for (const s of Object.values(kutu.setler)) { for (const im of s.imgs) URL.revokeObjectURL(im.src); s.el.remove(); }
  kutu.el.remove();
}

// ---------------------------------------------------------------- dışa açık

// Bölümün kadrosu yüklenince
export function kadro2dYukle(cast, dunyaId) {
  for (const k in kutular) if (k !== '__oyuncu') { temizle(kutular[k]); delete kutular[k]; }
  dunya = dunyaId || '';
  // Görünüş hikâye düzeyinde tek kaynaktan gelir (bütün bölümlerde aynı); bölüm kadrosu yalnızca kimin olduğunu söyler.
  params = bolumEsle(S.world && S.world.id === dunya ? S.world : null, cast || {}, dunya);
  adlar = {};
  for (const k in cast || {}) adlar[k] = cast[k].ad || k;
  sahnede = []; konusan = null; sonKonusan = null;
}
// Sahnede görünecek karakterler (sıra korunur)
export function kadro2dSahne(on) {
  sahnede = (on || []).filter(k => params[k]);
  for (const k of sahnede) { if (!kutular[k]) kutular[k] = kutuOlustur(k); if (!kutular[k].ifade) ifadeAyarla(k, 'notr'); }
  yerlestir();
}
export function kadro2dGizle() { sahnede = []; konusan = null; konusMetin = ''; yerlestir(); }
export const kadro2dGorunen = () => sahnede.slice();
export const kadro2dParam = k => params[k];

// Satır gösterilince: konuşanın (ya da anlatıcının sözünü ettiği karakterlerin) ifadesi
export function kadro2dSatir(k, metin, mood) {
  // sahnede olmayan biri konuşuyorsa (ses dışarıdan) kimse karartılmaz
  konusan = k && params[k] && sahnede.includes(k) ? k : null;
  // ağız: yalnızca konuşan karakterin satırı; anlatıcı satırında ve telefon mesajında (k = null) kimsenin ağzı oynamaz
  konusMetin = konusan ? String(metin || '') : ''; konusBasladi = false;
  if (konusan) sonKonusan = konusan;
  if (konusan) {
    const once = kutular[k] && kutular[k].ifade;
    ifadeAyarla(k, ifadeTahmin(metin, mood, once));
    for (const d of sahnede) if (d !== k && kutular[d] && kutular[d]._bekle-- <= 0) ifadeAyarla(d, varsayilan(mood));
    if (kutular[k]) kutular[k]._bekle = 1;
  } else {
    const anl = anlaticiIfade(metin, adlar);
    for (const d of sahnede) { if (anl[d]) { ifadeAyarla(d, anl[d]); if (kutular[d]) kutular[d]._bekle = 1; } }
  }
  yerlestir();
}
const varsayilan = mood => (mood === 'gergin' || mood === 'yangin' || mood === 'hastane') ? 'endiseli' : 'notr';

// Ruh hâline göre renk tonu (mekânın ışığına uyum)
const TON = { gece: 'brightness(.86) saturate(.88)', gergin: 'brightness(.9) saturate(.9) sepia(.08)', yangin: 'brightness(.95) sepia(.22) saturate(1.15)', hastane: 'brightness(.92) saturate(.82)',
  safak: 'sepia(.1) saturate(1.05)', yagmur: 'brightness(.86) saturate(.8)', sihir: 'saturate(1.1) hue-rotate(-8deg)', disko: 'saturate(1.2)', mahzen: 'brightness(.78) sepia(.2)', sualti: 'hue-rotate(10deg) saturate(.85)' };
// Kenar ışığının (rim light) rengi: mekânın ışığına göre
const RIM = { gece: '#9cc0ff', yagmur: '#b4cdf0', gergin: '#ffd6aa', yangin: '#ff9a50', hastane: '#e2f2ff', safak: '#ffc98e', sihir: '#d2a8ff', disko: '#ff94dc', mahzen: '#ffb870', sualti: '#8cecff' };
export function kadro2dTon(mood) {
  kok.style.setProperty('--k2ton', TON[mood] || 'brightness(1)');
  const yeni = RIM[mood] || '#fff0dc';
  if (yeni === rim) return;
  const ilk = rim === undefined; rim = yeni;
  if (ilk) return;
  // görünenler yeni ışıkla yeniden hazırlanır (eskisi yenisi hazır olana kadar durur); gizliler gösterilince hazırlanır
  for (const [k, kutu] of Object.entries(kutular)) {
    if (k === '__oyuncu') continue;
    const ifade = kutu.ifade; kutu.setler = {}; kutu.ifade = null;
    if (kutu.gor && ifade) ifadeAyarla(k, ifade);
    else for (const e of [...kutu.ic.children]) { if (e._set) for (const im of e._set.imgs) URL.revokeObjectURL(im.src); e.remove(); }
  }
}

// Oyuncunun avatarı (menüde arka planda)
export function kadro2dOyuncu(p) {
  oyuncuP = p;
  if (kutular.__oyuncu) { temizle(kutular.__oyuncu); delete kutular.__oyuncu; }
  if (p) { kutular.__oyuncu = kutuOlustur('__oyuncu'); ifadeAyarla('__oyuncu', 'gulumse'); }
  yerlestir();
}

// ---------------------------------------------------------------- yerleşim

let oyuncuGor = false;
// Yerleşim planı: her karakter için yatay ofset (ekran merkezine göre, px), ölçek ve katman sırası.
// Dikey ekranda (telefon) 3+ karakterde konuşan ortaya ve öne alınır; diğerleri küçülüp iki kenara, yarı görünür dizilir.
function plan(W, Hb, dikey) {
  const n = sahnede.length, out = {};
  if (!n) return out;
  const odak = konusan || (sonKonusan && sahnede.includes(sonKonusan) ? sonKonusan : null);
  if (dikey && n >= 3) {
    if (odak) {
      const digerleri = sahnede.filter(k => k !== odak), m = digerleri.length, solN = Math.ceil(m / 2);
      const sol = digerleri.slice(0, solN).reverse(), sag = digerleri.slice(solN);
      out[odak] = { x: 0, s: konusan ? 1 : 0.94, z: 10 };
      for (const [liste, yon] of [[sol, -1], [sag, 1]]) liste.forEach((k, j) => { out[k] = { x: yon * W * (0.37 + j * 0.13), s: 0.8 - j * 0.07, z: 6 - j }; });
    } else {
      // konuşan yok: hepsi küçük, eşit aralıklı
      const ara = W * 0.74 / (n - 1);
      sahnede.forEach((k, i) => { out[k] = { x: (i - (n - 1) / 2) * ara, s: n >= 5 ? 0.74 : 0.8, z: 5 - Math.abs(i - (n - 1) / 2) }; });
    }
    return out;
  }
  const ara = dikey ? W * (n <= 2 ? 0.48 : 0.34) : Math.min(Hb * (n <= 2 ? 0.46 : 0.38), W * 0.8 / Math.max(1, n));
  const kucult = dikey ? 1 : (n >= 4 ? 0.9 : 1);
  sahnede.forEach((k, i) => {
    const ben = konusan === k;
    out[k] = { x: (i - (n - 1) / 2) * ara, s: kucult * (ben ? 1.03 : konusan ? (dikey ? 0.93 : 0.97) : 1), z: ben ? 10 : 5 - Math.abs(i - (n - 1) / 2) };
  });
  return out;
}
function yerlestir() {
  if (!kok) return;
  const W = innerWidth, H = innerHeight, dikey = W / H < 0.8;
  const Hb = Math.round(H * (dikey ? 0.86 : 0.97)), Wb = Math.round(Hb * 500 / 1030);
  kok.style.setProperty('--k2h', Hb + 'px'); kok.style.setProperty('--k2w', Wb + 'px');
  const yer = plan(W, Hb, dikey);
  for (const [k, kutu] of Object.entries(kutular)) {
    if (k === '__oyuncu') continue;
    const y = yer[k], gor = !!y, el = kutu.el;
    if (gor) {
      const tf = `translateX(${(W / 2 + y.x - Wb / 2).toFixed(1)}px) scale(${y.s.toFixed(3)})`, ben = konusan === k;
      if (!kutu.gor) {
        // giriş: yeni yerine anında konur, bulunduğu yandan kayarak ve belirerek gelir
        const yon = y.x < -4 ? -1 : y.x > 4 ? 1 : 0;
        el.classList.add('anlik'); el.style.setProperty('--k2gx', (yon * 9) + 'vw'); el.style.transform = tf;
        void el.offsetWidth; el.classList.remove('anlik');
      } else el.style.transform = tf;
      el.style.zIndex = y.z;
      el.classList.toggle('konusan', ben); el.classList.toggle('sessiz', !!konusan && !ben);
      kutu.x = y.x;
    } else if (kutu.gor) {
      // çıkış: bulunduğu yandan dışarı kayarak solar
      const yon = kutu.x < -4 ? -1 : kutu.x > 4 ? 1 : 0;
      el.style.setProperty('--k2gx', (yon * 9) + 'vw'); el.classList.remove('konusan', 'sessiz');
    }
    el.classList.toggle('gizli', !gor); kutu.gor = gor;
  }
  const o = kutular.__oyuncu;
  if (o) { o.el.style.transform = `translateX(${(W / 2 - Wb / 2).toFixed(1)}px)`; o.el.classList.toggle('gizli', !oyuncuGor); o.gor = oyuncuGor; }
}
window.addEventListener('resize', yerlestir);

// ---------------------------------------------------------------- kare: göz kırpma, konuşma

const AGIZ_SURE = 0.085;
// Konuşan karakterin satırda nerede olduğu (karakter sırası) ya da null (konuşmuyor: ağız kapalı).
// Önce daktilo efekti (dialog.js S.yaziKonum); yazı bitmişse ve aynı satır sesli okunuyorsa okuma konumu
// (speechSynthesis `boundary` olayları, yoksa okuma hızından tahmin).
function agizKonumu() {
  if (!konusMetin) return null;
  if (S.yaziyor && typeof S.yaziKonum === 'number') { konusBasladi = true; return S.yaziKonum < konusMetin.length ? S.yaziKonum : null; }
  const o = okumaKonumu();
  if (o && o.metin === konusMetin) return o.oran < 1 ? o.oran * konusMetin.length : null;
  // satırın ilk karesinde daktilo henüz başlamamış olabilir
  return konusBasladi ? null : 0;
}

export function kadro2dKare(t, dt) {
  if (!kok) return;
  const og = !S.playing && !S.creating && !!oyuncuP;
  if (og !== oyuncuGor) { oyuncuGor = og; yerlestir(); }
  if (S.playing !== kok.classList.contains('oyun')) kok.classList.toggle('oyun', S.playing);
  kok.classList.toggle('karar', !!S.kararAni);
  for (const [k, kutu] of Object.entries(kutular)) {
    if (!kutu.gor) continue;
    let d = 0;
    // göz kırpma
    kutu.kirpT -= dt;
    if (kutu.kirpT <= 0) { kutu.kirpBit = 0.13; kutu.kirpT = 2.2 + Math.random() * 3.6; if (Math.random() < 0.15) kutu.kirpT = 0.25; }
    if (kutu.kirpBit > 0) { kutu.kirpBit -= dt; d = 1; }
    // konuşurken ağız: hece hece (konusma.js); şekil en az AGIZ_SURE kadar kalır ki hızlı daktiloda titremesin
    if (k === konusan) {
      const konum = agizKonumu();
      if (konum === null) { kutu.agiz = 0; kutu.agizT = 0; kutu.hece = -1; }
      else {
        kutu.agizT -= dt;
        if (kutu.agizT <= 0) {
          const b = agizBilgi(konusMetin, konum);
          if (b.sekil !== kutu.agiz) { kutu.agiz = b.sekil; kutu.agizT = AGIZ_SURE; kutu.hece = b.hece; }
          else if (b.hece !== kutu.hece) { kutu.agiz = ara(b.sekil); kutu.agizT = AGIZ_SURE * 0.7; kutu.hece = b.hece; }
        }
      }
      if (kutu.agiz) d = kutu.agiz + 1;   // konuşurken ağız göz kırpmaya baskın
    } else if (kutu.agiz) { kutu.agiz = 0; kutu.agizT = 0; kutu.hece = -1; }
    if (d !== kutu.durum) { kutu.durum = d; kutu.el.dataset.d = d; }
  }
}
