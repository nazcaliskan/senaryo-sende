// 2D karakter katmanı: 3D mekânın (canvas) üstünde, kameraya hizalı DOM katmanı.
// Her karakter için ifade (ve baş açısı) başına görüntüler bir kez üretilir: tam boy çizim bir kez <canvas>'a
// rasterlanır (SVG bir daha çizilmez); göz kırpma ve dört konuşma ağzı yalnızca yüz bölgesini kapsayan küçük
// canvas katmanlarıdır, üst üste durur ve yalnızca biri görünür. Böylece animasyon sırasında telefonda akıcıdır.
import { karakterSVG, yuzKutusu, AGIZ_SAYISI } from './ciz.js';
import { agizBilgi, ara } from './konusma.js';
import { okumaKonumu } from '../audio/anlatici.js';
import { bolumEsle } from './eslem.js';
import { ifadeTahmin, anlaticiIfade } from './ifade.js';
import { S } from '../engine/state.js';

const kok = document.getElementById('kadro2d');
let params = {}, adlar = {}, dunya = '';
const kutular = {};            // anahtar -> { el, ic, ifade, yon, anahtar, setler: { 'ifade|yon': set }, durum, kirpT, agizT, x, gor }
let sahnede = [], konusan = null, oyuncuP = null, oyuncuImza = '', sonKonusan = null, isik = null, sonMood = null;
let konusMetin = '', konusBasladi = false;
const SET_SINIRI = 4;          // karakter başına bellekte tutulan görüntü seti (en son kullanılanlar)

// Karakter katmanına ait stil (canvas katmanları); genel stil dosyasına dokunmadan buradan eklenir
if (typeof document !== 'undefined' && !document.getElementById('k2stil')) {
  const st = document.createElement('style'); st.id = 'k2stil';
  st.textContent = '.k2set canvas{position:absolute;pointer-events:none;visibility:hidden}.k2set canvas.k2taban{left:0;top:0;width:100%;height:100%;visibility:visible}';
  document.head.appendChild(st);
}

// Görüntü durumları: 0 normal, 1 göz kırpma, 2.. konuşma ağızları (ciz.js AGIZ_SAYISI: yarı, geniş, yuvarlak, kapalı)
const DURUMLAR = [{ k: 0, a: 0 }, { k: 1, a: 0 }];
for (let a = 1; a < AGIZ_SAYISI; a++) DURUMLAR.push({ k: 0, a });
function varyant(svg, d, vb, w, h) {
  const g = (sinif, acik) => `.${sinif}{display:${acik ? 'inline' : 'none'}}`;
  let stil = g('k2-goz-acik', !d.k) + g('k2-goz-kapali', d.k);
  for (let a = 0; a < AGIZ_SAYISI; a++) stil += g('k2-agiz-' + a, d.a === a);
  return svg.replace(/viewBox="[^"]*"/, `viewBox="${vb}" width="${w}" height="${h}"`).replace(/preserveAspectRatio="[^"]*"/, 'preserveAspectRatio="none"').replace('<defs>', '<style>' + stil + '</style><defs>');
}
// SVG metnini verilen piksel boyutunda bir canvas'a çizer
function rasterle(svg, w, h, cv) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })), im = new Image();
  im.src = url;
  return (im.decode ? im.decode() : new Promise((ok, no) => { im.onload = ok; im.onerror = no; }))
    .then(() => { cv.width = w; cv.height = h; cv.getContext('2d').drawImage(im, 0, 0, w, h); })
    .catch(() => {}).finally(() => URL.revokeObjectURL(url));
}

function kutuOlustur(k) {
  const el = document.createElement('div'); el.className = 'k2kutu gizli'; el.dataset.k = k;
  const ic = document.createElement('div'); ic.className = 'k2ic'; el.appendChild(ic);
  kok.appendChild(el);
  return { el, ic, ifade: null, yon: 0, anahtar: null, setler: {}, durum: 0, kirpT: 1 + Math.random() * 3, kirpBit: 0, agizT: 0, agiz: 0, hece: -1, x: 0, gor: false, _bekle: 0 };
}
const pOf = k => (k === '__oyuncu' ? oyuncuP : params[k]);
// Çizim çözünürlüğü: kutunun ekrandaki boyu × cihaz piksel oranı (yüksek kalitede en çok 2, hafifte 1,5; çok büyük ekranda sınırlı).
// Rasterleme ana iş parçacığında yapıldığı için hafif kalitede (telefon) daha küçük tuval, satır geçişlerinde takılmayı azaltır.
function pikselBoyu() {
  const W = innerWidth, H = innerHeight, dikey = W / H < 0.8, Hb = H * (dikey ? 0.86 : 0.97);
  const ph = Math.min(S.kalite === 'dusuk' ? 1400 : 1800, Math.round(Hb * Math.min(S.kalite === 'dusuk' ? 1.5 : 2, devicePixelRatio || 1)));
  return { ph, pw: Math.round(ph * 500 / 1030) };
}
// Bir ifadenin görüntülerini hazırlar (önbellekli): taban canvas + yüz bölgesi katmanları
function setHazirla(k, kutu, ifade, yon) {
  const anahtar = ifade + '|' + yon;
  if (kutu.setler[anahtar]) { kutu.setler[anahtar].t = performance.now(); return kutu.setler[anahtar]; }
  const p = pOf(k), opt = { ifade, yon };
  if (k !== '__oyuncu' && isik) Object.assign(opt, isik);
  const svg = karakterSVG(p, opt);
  const { pw, ph } = pikselBoyu(), sx = pw / 500, sy = ph / 1030;
  const el = document.createElement('div'); el.className = 'k2set';
  const taban = document.createElement('canvas'); taban.className = 'k2taban'; el.appendChild(taban);
  const isler = [rasterle(varyant(svg, DURUMLAR[0], '0 -30 500 1030', pw, ph), pw, ph, taban)];
  // yüz bölgesi: taban canvas'ın piksel ızgarasına hizalı
  const yk = yuzKutusu(p, { yon });
  const px0 = Math.max(0, Math.floor(yk.x * sx)), px1 = Math.min(pw, Math.ceil((yk.x + yk.w) * sx)), py0 = Math.max(0, Math.floor((yk.y + 30) * sy)), py1 = Math.min(ph, Math.ceil((yk.y + 30 + yk.h) * sy));
  const vb = `${(px0 / sx).toFixed(3)} ${(py0 / sy - 30).toFixed(3)} ${((px1 - px0) / sx).toFixed(3)} ${((py1 - py0) / sy).toFixed(3)}`;
  for (let i = 1; i < DURUMLAR.length; i++) {
    const cv = document.createElement('canvas'); cv.className = 'v' + i;
    Object.assign(cv.style, { left: (px0 / pw * 100) + '%', top: (py0 / ph * 100) + '%', width: ((px1 - px0) / pw * 100) + '%', height: ((py1 - py0) / ph * 100) + '%' });
    el.appendChild(cv);
    isler.push(rasterle(varyant(svg, DURUMLAR[i], vb, px1 - px0, py1 - py0), px1 - px0, py1 - py0, cv));
  }
  const set = { el, hazir: Promise.all(isler), t: performance.now(), ph };
  el._set = set; kutu.setler[anahtar] = set;
  // bellek: en eski kullanılan setler atılır (görünen hariç)
  const anahtarlar = Object.keys(kutu.setler);
  if (anahtarlar.length > SET_SINIRI) {
    anahtarlar.filter(a => a !== anahtar && a !== kutu.anahtar).sort((a, b) => kutu.setler[a].t - kutu.setler[b].t).slice(0, anahtarlar.length - SET_SINIRI)
      .forEach(a => { kutu.setler[a].el.remove(); delete kutu.setler[a]; });
  }
  return set;
}
// İfade isteği: görüntü, yerleşim (baş açısı) belli olunca yerlestir() içinde hazırlanır
function ifadeAyarla(k, ifade) { if (kutular[k]) kutular[k].istek = ifade; }
function uygula(k, ifade, yon) {
  const kutu = kutular[k]; if (!kutu) return;
  const anahtar = ifade + '|' + yon;
  if (kutu.anahtar === anahtar) return;
  const set = setHazirla(k, kutu, ifade, yon);
  kutu.ifade = ifade; kutu.yon = yon; kutu.anahtar = anahtar;
  if (!set.el.parentNode) kutu.ic.appendChild(set.el);
  set.hazir.then(() => {
    if (kutu.anahtar !== anahtar) return;
    for (const s of Object.values(kutu.setler)) s.el.classList.toggle('on', s === set);
    // ışık değişince eskiyen görüntüler: yenisi hazır olunca kaldırılır
    const gecerli = new Set(Object.values(kutu.setler).map(s => s.el));
    for (const e of [...kutu.ic.children]) if (!gecerli.has(e)) e.remove();
  });
}
function temizle(kutu) {
  for (const s of Object.values(kutu.setler)) s.el.remove();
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
  sahnede = []; konusan = null; sonKonusan = null; sonMood = null;
}
// Sahnede görünecek karakterler (sıra korunur)
export function kadro2dSahne(on) {
  sahnede = (on || []).filter(k => params[k]);
  for (const k of sahnede) if (!kutular[k]) kutular[k] = kutuOlustur(k);
  yerlestir();
}
export function kadro2dGizle() { sahnede = []; konusan = null; konusMetin = ''; yerlestir(); }
export const kadro2dGorunen = () => sahnede.slice();
export const kadro2dParam = k => params[k];

// Satır gösterilince: konuşanın (ya da anlatıcının sözünü ettiği karakterlerin) ifadesi
export function kadro2dSatir(k, metin, mood) {
  sonMood = mood || null;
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
// Karakter katmanı zemine göre hafif kontrast ve doygunluk alır (KONTRAST), mood tonu bunun üstüne eklenir.
const KONTRAST = 'contrast(1.12) saturate(1.06)';
const TON = { gece: 'brightness(.92) saturate(.95)', gergin: 'brightness(.94) saturate(.95) sepia(.06)', yangin: 'brightness(.98) sepia(.18) saturate(1.15)', hastane: 'brightness(.96) saturate(.85)',
  safak: 'sepia(.12) saturate(1.08)', yagmur: 'brightness(.9) saturate(.85)', sihir: 'saturate(1.1) hue-rotate(-8deg)', disko: 'saturate(1.2)', mahzen: 'brightness(.84) sepia(.2)', sualti: 'hue-rotate(10deg) saturate(.85)' };
// Sinematik ışık: kenar ışığı (rim, sağ/üst) ve karşı ışık (sol kenar). Gece mavi/mor neon, gün batımı turuncu,
// iç mekân sıcak, gerilimde turuncu-mavi zıtlığı.
const ISIK = {
  gece: { rim: '#52c8ff', rimGuc: 0.95, rim2: '#c25cff', rim2Guc: 0.7 },
  yagmur: { rim: '#8cc4ff', rimGuc: 0.85, rim2: '#4a64c8', rim2Guc: 0.55 },
  gergin: { rim: '#ff9248', rimGuc: 0.9, rim2: '#4f7cff', rim2Guc: 0.6 },
  yangin: { rim: '#ff7a28', rimGuc: 1, rim2: '#ffcf5a', rim2Guc: 0.55 },
  safak: { rim: '#ffa040', rimGuc: 0.95, rim2: '#ff5c8a', rim2Guc: 0.5 },
  sokak: { rim: '#ff9a4a', rimGuc: 0.9, rim2: '#5ab0ff', rim2Guc: 0.55 },
  hastane: { rim: '#d8f2ff', rimGuc: 0.75, rim2: '#7ad8c8', rim2Guc: 0.35 },
  sihir: { rim: '#c58aff', rimGuc: 0.95, rim2: '#4fffd8', rim2Guc: 0.55 },
  disko: { rim: '#ff4fc8', rimGuc: 1, rim2: '#4fd8ff', rim2Guc: 0.75 },
  gazino: { rim: '#ff5a5a', rimGuc: 0.9, rim2: '#ffcf6a', rim2Guc: 0.5 },
  mahzen: { rim: '#ffae5a', rimGuc: 0.85, rim2: null },
  sualti: { rim: '#6cf0ff', rimGuc: 0.9, rim2: '#3a8aff', rim2Guc: 0.5 },
  bahce: { rim: '#fff0a8', rimGuc: 0.8, rim2: null }
};
const IC_MEKAN = { rim: '#ffc27a', rimGuc: 0.85, rim2: '#ff8a5a', rim2Guc: 0.25 };
export function kadro2dTon(mood) {
  kok.style.setProperty('--k2ton', KONTRAST + (TON[mood] ? ' ' + TON[mood] : ''));
  const yeni = ISIK[mood] || IC_MEKAN;
  if (yeni === isik) return;
  const ilk = isik === null; isik = yeni;
  if (ilk) return;
  // görünenler yeni ışıkla yeniden hazırlanır (eskisi yenisi hazır olana kadar durur); gizliler gösterilince hazırlanır
  for (const [k, kutu] of Object.entries(kutular)) {
    if (k === '__oyuncu') continue;
    kutu.setler = {}; kutu.anahtar = null;
    if (!kutu.gor) for (const e of [...kutu.ic.children]) e.remove();
  }
  yerlestir();
}

// Oyuncunun avatarı: menüde arka planda (gülümser) ve hikâyede karar anlarında solda ("sen").
// p, profildeki kayıtlı 2D görünümün kendisidir (profil.k2; profil2d.js nesneyi değiştirmeden yerinde doğrular):
// düzenleyicideki her değişiklik, görünür olduğunda imza karşılaştırmasıyla yeniden çizilir. Oyuncuya mekân ışığı ve
// ruh hâli tonu uygulanmaz; düzenleyicideki önizlemeyle birebir aynı çizimdir, yalnızca ifade ve yer değişir.
export function kadro2dOyuncu(p) {
  oyuncuP = p; oyuncuImza = p ? JSON.stringify(p) : '';
  if (kutular.__oyuncu) { temizle(kutular.__oyuncu); delete kutular.__oyuncu; }
  if (p) { const o = kutular.__oyuncu = kutuOlustur('__oyuncu'); o.ic.style.filter = 'none'; uygula('__oyuncu', 'gulumse', +p.aci || 0); }
  yerlestir();
}
// Oyuncunun o anki çizim parametreleri (testler ve hata ayıklama için)
export const kadro2dOyuncuParam = () => oyuncuP;

// ---------------------------------------------------------------- yerleşim

let oyuncuMod = null;   // null: gizli, 'menu': menüde ortada, 'karar': hikâyede karar anında solda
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
  const yer = plan(W, Hb, dikey), ph = pikselBoyu().ph;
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
      // baş açısı: kenardakiler ortaya (konuşana) döner; ortadaki kendi açısıyla durur
      const yon = y.x < -W * 0.06 ? 1 : y.x > W * 0.06 ? -1 : (+(params[k] && params[k].aci) || 0);
      const set = kutu.anahtar && kutu.setler[kutu.anahtar];
      if (set && Math.abs(set.ph - ph) / set.ph > 0.3) { kutu.setler = {}; kutu.anahtar = null; }
      uygula(k, kutu.istek || kutu.ifade || 'notr', yon);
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
  if (o) {
    const gor = !!oyuncuMod && !!oyuncuP, el = o.el;
    if (gor) {
      // düzenleyicide değişen görünüm: eski görüntü yenisi hazır olana kadar durur
      const imza = JSON.stringify(oyuncuP), set = o.anahtar && o.setler[o.anahtar];
      if (imza !== oyuncuImza || (set && Math.abs(set.ph - ph) / set.ph > 0.3)) { oyuncuImza = imza; o.setler = {}; o.anahtar = null; }
      const karar = oyuncuMod === 'karar', x = karar ? -W / 2 + Wb * (dikey ? 0.16 : 0.34) : 0, s = karar && dikey ? 0.8 : 1;
      const tf = `translateX(${(W / 2 + x - Wb / 2).toFixed(1)}px) scale(${s})`;
      if (!o.gor) { el.classList.add('anlik'); el.style.setProperty('--k2gx', (karar ? -9 : 0) + 'vw'); el.style.transform = tf; void el.offsetWidth; el.classList.remove('anlik'); }
      else el.style.transform = tf;
      el.style.zIndex = karar ? 20 : '';
      uygula('__oyuncu', karar ? varsayilan(sonMood) : 'gulumse', +oyuncuP.aci || 0);
    }
    el.classList.toggle('gizli', !gor); o.gor = gor;
  }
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
  const om = !oyuncuP || S.creating ? null : !S.playing ? 'menu' : S.kararAni ? 'karar' : null;
  if (om !== oyuncuMod) { oyuncuMod = om; yerlestir(); }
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
