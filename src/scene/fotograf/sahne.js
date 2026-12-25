// Fotogerçekçi sahne (varsayılan görüntü biçimi): önceden Blender Cycles ile çizilmiş mekân plakası (mekân + ruh hâli)
// ve karakter görüntüleri, sade DOM + karakter başına küçük bir <canvas> ile üst üste konur. WebGL kullanılmaz:
// iPhone'da siyah ekran riski yoktur, pil ve bellek dostudur.
//
// Yerleşim fiziksel bir kurala dayanır: plakalar ve karakterler aynı kamera yüksekliğinden (1,38 m), yatay bakışla
// çizildi; ufuk çizgisi plakada ve karakterde aynı ekran satırına oturtulur. Böylece karakter, mekânın önünde (kameraya
// daha yakın) duruyormuş gibi doğru perspektifle görünür; ölçeği kadraja göre seçilir (diz hizası ekranın altında).
//
// Canlılık: nefes (ölçek %1,2), rastgele göz kırpma (baş bölgesi karesi), konuşurken ağız (ses genliği ya da hece
// zamanlaması; konusma.js), satırın metninden ifade (ifade.js), konuşan bir adım öne ve aydınlık, dinleyenler hafif
// karanlık; plakada yavaş Ken Burns kayması ve konuşana doğru hafif itme; plakalar arasında yumuşak geçiş.
import { S, azHareket } from '../../engine/state.js';
import { ifadeTahmin, anlaticiIfade } from '../../karakter2d/ifade.js';
import { agizBilgi, ara as agizAra, AGIZ } from '../../karakter2d/konusma.js';
import { okumaKonumu, konusmaGenligi } from '../../audio/anlatici.js';
import { bolumEsle } from '../../karakter2d/eslem.js';
import { gorunum3d } from '../../insan/esle3d.js';
import { parcaSecimi, parcaGovde } from './parca.js';
import { YAZILI_AVATAR, bildirimler, kisiBildirim, plakaBildirim, plakaBul, plakaAdresi, kisiBul, kisiKimligi, kisiAdresi, plakaAilesi, DURUMLAR, IFADELER, BOYLAR } from './bildirim.js';
import { sonrakiDugumler } from './sonraki.js';
import { boyaTarifi, boya, maskeIstatistik } from './boya.js';
import { AVATARLAR } from '../../insan/katalog3d.js';
import { tuvalOlcu, dikdortgenOlc, resimAnahtari, seritOlcu as seritOlcusu, plakaOlcu as plakaOlcusu } from './olcek.js';

const doc = typeof document !== 'undefined' ? document : null;
let kok = null, plakaK = null, kadroK = null;
const kutular = {};          // anahtar -> kutu (bkz. kutuOlustur)
let sahnede = [], konusan = null, sonKonusan = null, adlar = {}, kadro = {}, dunya = '', curSet = 'yali', curMood = null;
let konusMetin = '', konusBasladi = false;
let oyuncuGor = null, oyuncuMod = null, oyuncuIfadeAd = 'gulumse';
let W = 1, H = 1, dikey = true;

// ---------------------------------------------------------------- kurulum
export function fotoBaslat() {
  if (kok || !doc) return;
  doc.documentElement.classList.add('foto');
  kok = doc.createElement('div'); kok.id = 'foto'; kok.setAttribute('aria-hidden', 'true');
  plakaK = doc.createElement('div'); plakaK.className = 'fplakalar';
  kadroK = doc.createElement('div'); kadroK.className = 'fkadro';
  const gren = doc.createElement('div'); gren.className = 'fgren';
  const vinyet = doc.createElement('div'); vinyet.className = 'fvinyet';   // hafif objektif vinyeti (plaka + karakterler)
  kok.append(plakaK, kadroK, vinyet, gren);
  // film greni: plaka ve karakterlerin üstünde aynı gren (ikisi aynı fotoğrafın parçası gibi görünsün)
  try {
    const c = doc.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d'), d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (Math.random() + Math.random() + Math.random() - 1.5) * 70; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); gren.style.backgroundImage = 'url(' + c.toDataURL() + ')';
  } catch (e) { /* gren yok */ }
  const stage = doc.getElementById('stage');
  (stage || doc.body).appendChild(kok);
  boyut();
  window.addEventListener('resize', () => { boyut(); plakaYenile(); yerlestir(true); });
  bildirimler().then(() => { plakaYenile(); for (const k in kutular) kutuKimlik(kutular[k]); yerlestir(true); });
}
function boyut() { W = Math.max(1, innerWidth); H = Math.max(1, innerHeight); dikey = W / H < 0.8; }

// ---------------------------------------------------------------- plaka
let plaka = null;             // { anahtar, yon, el, img, pw, ph, ufuk, t0, yonX }
let plakaIstek = 0;
const hazirPlakalar = new Map();   // anahtar (adres + boy) -> { p: Promise<ImageBitmap|Image>, im }
// Plakalar da createImageBitmap ile, ekranda gereken boyda (olcek.js: en büyük Ken Burns / açı / gezinti ölçeği x piksel
// oranı) çözülür ve sahnede bir <canvas>a bir kez çizilir. <img> ile tarayıcı çözülmüş plakaları kendi önbelleklerinde
// (görüntü kaynağı + birleştiricinin çözme önbelleği) JS'in bıraktığından çok daha uzun tutuyordu (ölçüm: iPhone
// kimliğinde ~20 çözülmüş plaka, ~140 MB). Önbellekte en çok PLAKA_EN_COK çözülmüş plaka tutulur; en eski kullanılan
// kapatılır (close). Sahneden kalkan plakanın tuvali hemen boşaltılır.
const PLAKA_EN_COK = 4, PLAKA_PAY = 1.5;   // pay: s0 x ek (1,22) x Ken Burns + itme (1,115) x açı (1,1) ~ 1,5
const plakaOlcu = p => plakaOlcusu(p.pw, p.ph, W, H, typeof devicePixelRatio === 'number' ? devicePixelRatio : 1, PLAKA_PAY);
// p: plakaBilgi / plakaBilgiYon sonucu ({ url, pw, ph })
function plakaYukle(p) {
  const o = plakaOlcu(p), w = o.k < 1 ? o.w : 0, h = o.k < 1 ? o.h : 0, a = resimAnahtari(p.url, w, h);
  const v = hazirPlakalar.get(a);
  if (v) { hazirPlakalar.delete(a); hazirPlakalar.set(a, v); return v.p; }   // en son kullanılan sona
  const x = { im: null, p: null };
  x.p = coz(p.url, w, h).then(im => { x.im = im; return im; }, e => { if (hazirPlakalar.get(a) === x) hazirPlakalar.delete(a); throw e; });
  hazirPlakalar.set(a, x);
  // çözülmekte olan (birinin beklediği) plaka atılmaz; sınır geçici olarak aşılabilir
  for (const [u0, x0] of [...hazirPlakalar]) {
    if (hazirPlakalar.size <= PLAKA_EN_COK) break;
    if (!x0.im || u0 === a) continue;
    hazirPlakalar.delete(u0); resimBirak(x0.im);
  }
  return x.p;
}
// Sahneye konacak plaka: önbellekten çıkıp kapatılmışsa (aynı anda gelen önden yüklemeler) yeniden çözülür
const plakaAl = p => plakaYukle(p).then(im => (resimGen(im) ? im : plakaYukle(p)));
// Sahneye konan plaka: kendi tuvali (çözülmüş görüntü önbellekte kalabilir; tuval sahneden kalkınca boşaltılır)
function plakaTuvali(im, p) {
  const cv = doc.createElement('canvas'); cv.width = resimGen(im); cv.height = resimYuk(im);
  try { cv.getContext('2d').drawImage(im, 0, 0); } catch (e) { /* çizilemedi: boş kalır */ }
  cv.style.width = p.pw + 'px'; cv.style.height = p.ph + 'px';
  return cv;
}
const tuvalBosalt = cv => { try { cv.width = 0; cv.height = 0; } catch (e) { /* yok */ } };
const yonAdi = () => (dikey ? 'd' : 'y');
function plakaBilgi(set, mood) {
  const B = plakaBildirim(); if (!B) return null;
  const a = plakaBul(B, set, mood); if (!a) return null;
  const yon = yonAdi(), b = B[a], boyut = b[yon] || b.y || b.d;
  return { anahtar: a, yon: b[yon] ? yon : (b.y ? 'y' : 'd'), url: plakaAdresi(a, b[yon] ? yon : (b.y ? 'y' : 'd'), b.v), pw: boyut[0], ph: boyut[1], ufuk: (b.ufuk && b.ufuk[yon]) || 0.34, ton: b.ton || null, isik: b.isik || 1 };
}
// Mekânın plakasını hazırlar (dialog.js setHazirla: geçişten önce en çok ~350 ms beklenir)
export function fotoSetHazirla(set, mood) {
  return bildirimler().then(() => { const p = plakaBilgi(set, mood); return p ? plakaYukle(p).catch(() => null) : null; });
}
function plakaYenile() {
  const p = plakaBilgi(curSet, curMood); if (!p) return;
  if (plaka && plaka.anahtar === p.anahtar && plaka.yon === p.yon) return;
  const istek = ++plakaIstek;
  plakaAl(p).then(im => {
    if (istek !== plakaIstek) return;
    const el = doc.createElement('div'); el.className = 'fplaka yeni';
    const img = plakaTuvali(im, p); el.appendChild(img);
    plakaK.appendChild(el);
    const eski = plaka;
    plaka = Object.assign(p, { el, img, t0: performance.now() / 1000, yonX: Math.random() < 0.5 ? -1 : 1, isikK: plakaIsik(im, p.url) });
    tonUygula();
    plakaKonum(performance.now() / 1000, true);
    yerlestir(true);
    void el.offsetWidth; el.classList.remove('yeni');
    if (eski) { eski.el.classList.add('giden'); setTimeout(() => { eski.el.remove(); tuvalBosalt(eski.img); }, 1200); }
  }, () => {});
}
// (3. tur) Plakanın ışığı: karakterin kenar ışığı (rim) için en parlak bölgenin yanı, rengi ve gücü. Küçük bir
// örnekten (48x27) ölçülür: göz hizasının üstündeki en parlak %8 pikselin ortalaması ve yatay ağırlık merkezi.
const isikOnbellek = new Map();
function plakaIsik(im, url) {
  if (isikOnbellek.has(url)) return isikOnbellek.get(url);
  let o = null;
  try {
    const c = doc.createElement('canvas'); c.width = 48; c.height = 27; const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0, 48, 27); const d = x.getImageData(0, 0, 48, 18).data, L = [];
    for (let i = 0; i < d.length; i += 4) L.push([0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2], (i / 4) % 48, d[i], d[i + 1], d[i + 2]]);
    const ort = L.reduce((a, v) => a + v[0], 0) / L.length;
    L.sort((a, b) => b[0] - a[0]); const ust = L.slice(0, Math.max(1, Math.round(L.length * 0.08)));
    const n = ust.length, lu = ust.reduce((a, v) => a + v[0], 0) / n, cx = ust.reduce((a, v) => a + v[1], 0) / n / 47;
    const rgb = [2, 3, 4].map(k => Math.round(ust.reduce((a, v) => a + v[k], 0) / n));
    // güç: ışık kaynağı ortamdan ne kadar parlaksa (pencere önü, lamba) o kadar belirgin; yanı: -1 sol, +1 sağ
    o = { yan: cx < 0.5 ? -1 : 1, merkez: Math.abs(cx - 0.5) * 2, renk: rgb, guc: Math.max(0, Math.min(1, (lu - ort) / 120)) };
  } catch (e) { o = null; }
  isikOnbellek.set(url, o); return o;
}
// Ken Burns: plaka 40 sn'de %4'ten %9'a yaklaşır ve hafifçe kayar; konuşan varsa ona doğru biraz itilir (paralaks)
let itme = 0, itmeX = 0;
// açı: sert kesmede plaka biraz yakınlaşır ve yana kayar (aynı mekânda başka kamera açısı duygusu); yavaşça söner
const aci = { s: 0, x: 0, hs: 0, hx: 0 };
function plakaKonum(t, hemen) {
  if (!plaka) return;
  const az = azHareket(), g = az ? 0 : Math.min(1, (t - plaka.t0) / 40), e = g * g * (3 - 2 * g);
  const s0 = Math.max(W / plaka.pw, H / plaka.ph);
  // ufku alçak (tavanı geniş) plakalar yakınlaştırılıp alta yaslanır: ufuk ekranın en çok %47'sine iner (tavan dar,
  // karakterlerin durduğu zemin geniş görünür)
  const ek = plaka.ufuk > 0.47 ? Math.min(1.22, Math.max(1, (0.53 * H / ((1 - plaka.ufuk) * plaka.ph)) / s0)) : 1, alta = ek > 1 ? 0.9 : 0.5;
  const s = s0 * ek * (1.04 + 0.05 * e + itme * 0.025) * (1 + aci.s);
  const fazlaX = plaka.pw * s - W, fazlaY = plaka.ph * s - H;
  const x = -fazlaX / 2 + fazlaX * 0.25 * e * plaka.yonX - itmeX * fazlaX * 0.35 + aci.x * fazlaX * 0.4;
  const y = -fazlaY * alta - fazlaY * 0.08 * e * (1 - alta);
  plaka.img.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(s).toFixed(5)})`;
  plaka.img.style.width = plaka.pw + 'px'; plaka.img.style.height = plaka.ph + 'px';
  plaka.ufukY = y + plaka.ufuk * plaka.ph * s;
  void hemen;
}
// Karakterlerin renk tonu: plakanın ortalama rengi ve ışığına göre (çarpımsal ton + parlaklık)
// Ruh hâlinin karakterlere ek etkisi: [parlaklık çarpanı, ton rengi, ton karışımı] (gece/yağmur soğuk ve karanlık)
const RUH_TON = { gece: [0.9, '#c4d2ff', 0.18], yagmur: [0.88, '#c8d6f0', 0.18], gergin: [0.92, '#ffc8b4', 0.18], yangin: [0.95, '#ffb070', 0.3],
  hastane: [0.95, '#dceeff', 0.25], sihir: [0.92, '#e0c8ff', 0.3], disko: [0.95, '#ffc8f0', 0.25], safak: [1, '#ffd8b0', 0.25] };
const karis = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
function tonUygula() {
  if (!kok || !plaka) return;
  let r = RUH_TON[curMood] || [1, null, 0];
  // iç mekânda gece/yağmur: plaka zaten sıcak lamba ışığıyla çizildi; mavi gece tonu sıcak giysi ve teni griye çeker
  if ((curMood === 'gece' || curMood === 'yagmur') && plakaAilesi(curSet, curMood) === 'sicak') r = [r[0], null, 0];
  if (plaka.ton0 === undefined) plaka.ton0 = plaka.ton;
  plaka.ton = r[1] ? karis(plaka.ton0 || '#ffffff', r[1], r[2]) : plaka.ton0;
  // gece dış mekânda (soğuk aile) karakterler karanlık plakanın önünde parlak kalıyordu: alt sınır daha düşük
  const karanlik = (curMood === 'gece' || curMood === 'yagmur') && plakaAilesi(curSet, curMood) === 'soguk';
  const isik = Math.max(karanlik ? 0.6 : 0.72, Math.min(1.08, (plaka.isik || 1) * r[0] * (karanlik ? 0.92 : 1)));
  kok.style.setProperty('--fparlak', isik.toFixed(3));
  for (const k in kutular) { kutular[k].kirli = true; }
}

// Şu anki plakanın ışık ailesi (karakter görüntüsü buna göre)
const simdikiAile = () => plakaAilesi(curSet, curMood);
// Duruş: her sahnede (düğümde) karakter başına A ya da B (aynı sahnede sabit; satırdan satıra değişmez)
// (düğüm kimliğinden: önceden yükleme aynı duruşun görüntüsünü indirebilsin)
function pozAnahtari(id, k) { let h = 2166136261; for (const ch of String(id) + k) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) % 3 === 0 ? 'B' : 'A'; }
const pozSec = k => pozAnahtari(S.dugum || (S.node && S.node.id) || sahneNo, k);
let sahneNo = 0;

// ---------------------------------------------------------------- görüntü önbelleği (karakter gövdesi ve ifade şeritleri)
// Aynı adres bir kez indirilip çözülür; önceden yükleme (onYukle) ile kutular aynı sözü paylaşır: sahneye giren
// karakterin görüntüsü çoğu kez hazırdır, geçişte boş kare görünmez.
// Çözme createImageBitmap ile (ana iş parçacığının dışında): gövde, tuvalin boyuna küçültülerek çözülür (olcek.js) ve
// görüntünün tek bir çözülmüş kopyası olur (<img> + decode() ile tarayıcı aynı görüntüyü kendi önbelleğinde ve tuvale
// çizerken birleştiricinin çözme önbelleğinde ayrıca tutuyordu). createImageBitmap yoksa ya da çözemezse <img>.
// Bellek: önbellek görüntü sayısıyla değil çözülmüş boyutla sınırlıdır. Ekranda kullanılan (bir kutunun gövdesi ya da
// ifade şeridi) görüntüler sayılmaz ve atılmaz; kullanılmayanlar en çok resimButce() bayt ve RESIM_EN_COK adet tutulur, en
// eski kullanılan önce bırakılır. Bırakılan görüntü kapatılır (ImageBitmap.close) ya da adresi boşaltılır: çözülmüş
// verisi çöp toplamayı beklemeden serbest kalır.
// Bütçe: ekran boyundaki ~6 gövde (kaynak boyunda 6 x 12 MB = 72 MB; iPhone 1x / masaüstünde gövde küçük, bütçe de
// küçülür), en az 24 MB (ifade şeridi kaynak boyunda ~2,3 MB; gövdeyle aynı oranda küçülür).
const resimler = new Map(), RESIM_EN_COK = 24, RESIM_ALT = 24 * 1048576;
let govdeBayt = 1472 * 2048 * 4;
const resimButce = () => Math.max(RESIM_ALT, 6 * govdeBayt);
function kullanilanResimler() {
  const s = new Set();
  for (const k in kutular) { const u = kutular[k]; if (u.govde) s.add(u.govde); for (const f in u.seritler) s.add(u.seritler[f]); }
  return s;
}
function resimBirak(im) {
  try { if (typeof im.close === 'function') im.close(); else im.removeAttribute('src'); } catch (e) { /* yok */ }
}
function resimBuda(haric) {
  const kul = kullanilanResimler(), L = [];
  let top = 0;
  for (const [u, x] of resimler) if (x.im && !kul.has(x.im)) { top += x.b; if (u !== haric) L.push([u, x]); }
  const butce = resimButce();
  if (top <= butce && resimler.size <= RESIM_EN_COK) return;
  L.sort((a, b) => a[1].t - b[1].t);
  for (const [u, x] of L) {
    if (top <= butce && resimler.size <= RESIM_EN_COK) break;
    resimler.delete(u); top -= x.b;
    resimBirak(x.im);
  }
}
const resimGen = im => (im ? im.naturalWidth || im.width || 0 : 0);
const resimYuk = im => (im ? im.naturalHeight || im.height || 0 : 0);
function imgYukle(url) {
  const im = new Image(); im.decoding = 'async';
  return new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = url; })
    .then(() => (im.decode ? im.decode().catch(() => {}) : null)).then(() => im);
}
// w, h: istenen çözülmüş boyut (verilmezse kaynağın kendi boyu)
const bitmapVar = () => typeof createImageBitmap === 'function' && typeof fetch === 'function' && typeof Blob === 'function';
function coz(url, w, h) {
  if (!bitmapVar()) return imgYukle(url);
  const sec = w && h ? { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' } : undefined;
  return fetch(url).then(r => { if (!r.ok) throw new Error('foto ' + r.status); return r.blob(); })
    .then(b => createImageBitmap(b, sec))
    .catch(() => imgYukle(url).then(im => {
      // createImageBitmap bloba (ya da boyut seçeneğiyle) çalışmadı: görüntüden küçültülür, olmazsa görüntünün kendisi
      if (!sec || (im.naturalWidth === w && im.naturalHeight === h)) return im;
      return createImageBitmap(im, sec).then(bm => { im.removeAttribute('src'); return bm; }, () => im);
    }));
}
// sira: önden yükleme sırasındaki yeri (0 = şimdi gerekiyor). Sırada geride olan daha önce bırakılır (daha uzak bir
// olasılık); böylece bütçe dolarken bir sonraki düğümün görüntüleri, sonrakilerin önden yüklemesine kurban gitmez.
function resimAl(url, sira = 0, w = 0, h = 0) {
  const t = performance.now() - sira * 1000, a = resimAnahtari(url, w, h);
  const v = resimler.get(a); if (v) { v.t = Math.max(v.t, t); return v.p; }
  const x = { p: null, t, im: null, b: 0 };
  x.p = coz(url, w, h).then(im => {
    x.im = im; x.b = resimGen(im) * resimYuk(im) * 4; if (resimler.get(a) === x) resimBuda(a); return im;
  });
  resimler.set(a, x);
  x.p.catch(() => { if (resimler.get(a) === x) resimler.delete(a); });
  return x.p;
}
// Sahneden çıkan karakterin tuvali (gövde boyunda: ~12 MB, birleştirmede kopyalarıyla birkaç katı) ve görüntü
// başvuruları KUTU_BIRAK ms sonra bırakılır (sonraki düğümlerde yine sahnede olacaksa tutulur). Geri gelirse
// görüntüleri önbellekten (çoğu kez hazır) yeniden çizilir.
const KUTU_BIRAK = 2500;
function kutuBirak(kutu) {
  if (kutu.k === '__oyuncu' || kutu.gor || sahnede.includes(kutu.k)) return;
  kutu.birakildi = true;
  tuvalBosalt(kutu.cv); tuvalBosalt(kutu.yz);
  Object.assign(kutu, { ctx: null, yctx: null, yR: null, govde: null, govdeP: null, seritler: {}, hazir: false, kimlik: null, bilgi: null, boy: 0, olcu: null, aile: null, pozY: null, cizDurum: '', rim: null, maskeV: null, kirli: true });
  resimBuda();
}
function kutulariBirak() {
  const yakin = new Set();
  try { for (const d of sonrakiDugumler(S.node, S.ep)) for (const k of d.n.on || []) yakin.add(String(k).split('?')[0]); } catch (e) { /* yok */ }
  for (const k in kutular) {
    const u = kutular[k];
    if (k === '__oyuncu' || sahnede.includes(k)) { clearTimeout(u.birakT); u.birakT = 0; continue; }
    if (u.birakildi || u.birakT || yakin.has(k)) continue;
    u.birakT = setTimeout(() => { u.birakT = 0; if (kutular[k] === u) kutuBirak(u); }, KUTU_BIRAK);
  }
}

// ---------------------------------------------------------------- karakter kutuları
// kutu: { k, kimlik, bilgi, boy, el, ic, cv, ctx, govde, seritler{ifade: Image|Promise}, ifade, istek, durum, ... }
function kutuOlustur(k) {
  const el = doc.createElement('div'); el.className = 'fk gizli'; el.dataset.k = k;
  const ic = doc.createElement('div'); ic.className = 'fic';
  // gövde tuvali (ışık, kişi ya da yön değişince çizilir) ve üstünde baş bölgesinin küçük tuvali (ifade, göz kırpma,
  // ağız: her karede bu çizilir). Bellek: her karede değişen tuval birleştiricide birkaç kopya tutulur; büyük gövde
  // tuvali artık durgun, kopyaları yalnızca küçük baş tuvalinde. İkisi aynı sarmalayıcıda: nefes ve ışık süzgeci ortak.
  const sar = doc.createElement('div'); sar.className = 'fcv';
  const cv = doc.createElement('canvas'); cv.className = 'fgv';
  const yz = doc.createElement('canvas'); yz.className = 'fyuz';
  const gol = doc.createElement('i'); gol.className = 'fgolge';   // ayak altında temas gölgesi
  sar.append(cv, yz); ic.appendChild(sar); el.append(gol, ic); kadroK.appendChild(el);
  const kutu = { k, el, ic, cv, yz, ctx: null, yctx: null, yR: null, kimlik: null, bilgi: null, boy: 0, govde: null, seritler: {}, ifade: 'notr', istek: 'notr', durum: '0', cizDurum: '',
    kirpT: 1 + Math.random() * 3, kirpBit: 0, agiz: 0, agizT: 0, hece: -1, gor: false, x: 0, ayna: false, _bekle: 0, kirli: true, hazir: false, faz: Math.random() * 6 };
  el.style.setProperty('--fnefes', (4 + Math.random() * 1.2).toFixed(2) + 's');
  el.style.setProperty('--fgecik', (-Math.random() * 4).toFixed(2) + 's');
  return kutu;
}
function kimlikBul(k) {
  if (k === '__oyuncu') return oyuncuGor ? { kimlik: 'oyuncu.' + oyuncuGor.avatar, avatar: oyuncuGor.avatar } : null;
  const p = kadro[k]; if (!p) return null;
  const g = gorunum3d(p, dunya + '.' + k);
  return { kimlik: kisiKimligi(dunya, k), avatar: g.avatar };
}
// Görüntü boyu: karakterin bildirimindeki boylardan, yakın planda ekranda gereken piksel boyunu (piksel oranı en çok 2)
// karşılayan en küçüğü; yoksa en büyüğü
function boySec(bil) {
  const L = (bil.boylar || BOYLAR).slice().sort((a, b) => a - b), kk = kadrajOf(bil);
  const gerek = Pyakin() * (kk.Z1 - kk.Z0) * Math.min(2, devicePixelRatio || 1) * 0.85;
  return L.find(b => b >= gerek) || L[L.length - 1];
}
// Tuvalin (ve çözülmüş gövdenin) boyu: karakterin bu ekranda alabileceği en büyük boy (konuşanın yakın planı, tek
// karakterin geniş planı, alt kenarın ekranın altında kalması için gereken en küçük ölçek) x piksel oranı (olcek.js).
// Oyuncu kaynak boyunda kalır (düzenleyicide yüze yaklaşılır).
function govdeOlcu(bil, boy, oyuncu) {
  const kw = Math.round(bil.w * boy / bil.h);
  if (oyuncu) return { w: kw, h: boy, k: 1 };
  const kk = kadrajOf(bil), P = Math.max(Pyakin(), Pgenis() * 1.25, H * 0.63 / Math.max(0.3, kk.KY - kk.Z0));
  const o = tuvalOlcu(P * (kk.Z1 - kk.Z0), kw, boy, typeof devicePixelRatio === 'number' ? devicePixelRatio : 1);
  govdeBayt = o.w * o.h * 4;   // önbellek bütçesi buna göre (resimButce)
  return o;
}
function kutuKimlik(kutu) {
  if (kutu.birakildi) return;   // sahneye dönünce (fotoSahne) yeniden kurulur
  const B = kisiBildirim(); if (!B) return;
  const kb = kimlikBul(kutu.k); if (!kb) return;
  kutu.yazili = YAZILI_AVATAR.includes(kb.avatar);
  const kim = kisiBul(B, kb.kimlik, kb.avatar);
  if (!kim) { kutu.kimlik = null; return; }
  const bil = B[kim], boy = boySec(bil), olcu = govdeOlcu(bil, boy, kutu.k === '__oyuncu');
  const aileler = bil.aileler || [''], aile = aileler.includes(simdikiAile()) ? simdikiAile() : aileler[0];
  const poz = (bil.pozlar || ['A']).includes(kutu.poz) ? kutu.poz : 'A';
  // oyuncu: üst + alt giysi parçaları (parca.js); imza değişince gövde yeniden birleştirilir
  const secim = kutu.k === '__oyuncu' && oyuncuGor && B._parca ? parcaSecimi(oyuncuGor.cins, oyuncuGor.ustK, oyuncuGor.altK) : null;
  const pimza = secim ? secim.imza : '';
  const ayniOlcu = !!kutu.olcu && kutu.olcu.w === olcu.w && kutu.olcu.h === olcu.h;
  if (kutu.kimlik === kim && kutu.boy === boy && ayniOlcu && kutu.aile === aile && kutu.pozY === poz && (kutu.pimza || '') === pimza) return;
  const ayniKisi = kutu.kimlik === kim && kutu.boy === boy && (kutu.pimza || '') === pimza;
  kutu.pimza = pimza;
  // ayak görüntünün içindeyse (eski tam boy görüntüler) temas gölgesi; yeni kadrajda ayak ekranın altında
  const ayakIc = bil.ayak && bil.ayak[1] < bil.h * 0.99;
  kutu.el.classList.toggle('ayaksiz', !ayakIc);
  if (ayakIc) kutu.el.style.setProperty('--fayak', (bil.ayak[1] / bil.h * 100).toFixed(2) + '%');
  kutu.kimlik = kim; kutu.bilgi = bil; kutu.boy = boy; kutu.olcu = olcu; kutu.aile = aile; kutu.pozY = poz; kutu.seritler = {}; kutu.cizDurum = ''; kutu.kirli = true;
  if (!ayniKisi) kutu.hazir = false;   // aynı kişinin ışık/duruş değişiminde eski görüntü yenisi gelene kadar kalır
  // tuval ekranda gereken boyda (olcek.js); oyuncunun tuvali kaynak boyunda (düzenleyicide yüze yaklaşılır, boyanır)
  if (!kutu.bos && (kutu.cv.width !== olcu.w || kutu.cv.height !== olcu.h)) { kutu.cv.width = olcu.w; kutu.cv.height = olcu.h; }
  kutu.ctx = kutu.cv.getContext('2d');
  if (secim) {
    // parçalı gövde: katmanlar birleştirilir; maske ve sınıf ortalamaları birleşik görüntüden
    kutu.maskeV = null; kutu.parcaRef = null;
    kutu.govdeP = parcaGovde(doc, B, oyuncuGor.avatar, oyuncuGor.cins, secim, aile, boy, kutu.cv.width, kutu.cv.height).then(r => {
      if (!r || kutu.kimlik !== kim || kutu.aile !== aile || kutu.pimza !== pimza) return;
      kutu.govde = r.cv; kutu.maskeV = r.maske; kutu.parcaRef = r.ref; kutu.hazir = true; kutu.kirli = true;
      kutu.ist = maskeIstatistik(r.cv.getContext('2d').getImageData(0, 0, r.cv.width, r.cv.height), r.maske); oyuncuBoyaGuncelle();
      seritAl(kutu, kutu.istek || 'notr'); seritAl(kutu, 'notr');
    }, () => {});
    return;
  }
  kutu.parcaRef = null;
  kutu.govdeP = resimAl(kisiAdresi(kim, aile, poz === 'B' ? 'gB' : 'g', boy, kutu.bilgi.v), 0, olcu.k < 1 ? olcu.w : 0, olcu.k < 1 ? olcu.h : 0).then(im => { if (kutu.kimlik !== kim || kutu.aile !== aile || kutu.pozY !== poz) return; kutu.govde = im; kutu.hazir = true; kutu.kirli = true; seritAl(kutu, kutu.istek || 'notr'); seritAl(kutu, 'notr'); }, () => {});
  // oyuncu: boyama maskesi (düzenleyicide renk değişince tuvalde boyanır)
  if (!ayniKisi) kutu.maskeV = null;
  if (kutu.k === '__oyuncu' && kutu.bilgi.maske && !ayniKisi) {
    const m = new Image(); m.decoding = 'async'; m.src = kisiAdresi(kim, '', 'm', boy, kutu.bilgi.v);
    (m.decode ? m.decode() : new Promise((ok, no) => { m.onload = ok; m.onerror = no; })).then(() => {
      if (kutu.kimlik !== kim) return;
      const c = doc.createElement('canvas'); c.width = kutu.cv.width; c.height = kutu.cv.height;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(m, 0, 0, c.width, c.height);
      kutu.maskeV = x.getImageData(0, 0, c.width, c.height); kutu.kirli = true;
      // görüntünün sınıf ortalamaları (gövde yüklendikten sonra)
      kutu.govdeP.then(() => {
        if (!kutu.govde) return;
        x.clearRect(0, 0, c.width, c.height); x.drawImage(kutu.govde, 0, 0, c.width, c.height);
        kutu.ist = maskeIstatistik(x.getImageData(0, 0, c.width, c.height), kutu.maskeV); oyuncuBoyaGuncelle(); kutu.kirli = true;
      });
    }, () => {});
  }
}
// İfade şeridinin çözülmüş boyu: gövdeyle aynı oranda küçültülür (olcek.js seritOlcu)
const seritOlcu = (bil, boy, k) => seritOlcusu(bil && bil.dik && bil.dik[boy], k);
function seritAl(kutu, ifade) {
  if (!kutu.bilgi) return null;
  if (!kutu.bilgi.ifade.includes(ifade)) ifade = 'notr';
  const v = kutu.seritler[ifade];
  // (kapatılmış görüntü: önbellekten atılırken başka bir yerden alınmıştı; yeniden istenir)
  if (v && typeof v.then !== 'function' && !resimGen(v)) delete kutu.seritler[ifade];
  else if (v) return typeof v.then !== 'function' ? v : null;
  // kıyafet görüntüleri ifade şeritlerini avatarın kendisiyle paylaşır (bildirimde 'serit')
  const sk = kutu.bilgi.serit, sb = sk && kisiBildirim() && kisiBildirim()[sk];
  const url = sb ? kisiAdresi(sk, kutu.aile, ifade, kutu.boy, sb.v) : kisiAdresi(kutu.kimlik, kutu.aile, ifade, kutu.boy, kutu.bilgi.v);
  const kim = kutu.kimlik, aile = kutu.aile, liste = kutu.seritler;
  const [sw, sh] = seritOlcu(kutu.bilgi, kutu.boy, kutu.olcu && kutu.olcu.k);
  liste[ifade] = resimAl(url, 0, sw, sh)
    .then(im => { if (kutu.kimlik === kim && kutu.aile === aile && kutu.seritler === liste) { liste[ifade] = im; kutu.kirli = true; } }, () => { delete liste[ifade]; });
  return null;
}

// Kutunun tuvaline çizim: gövde + ifade karesi + (göz kırpma ya da ağız) karesi, ardından ton.
function ciz(kutu) {
  if (!kutu.hazir || !kutu.ctx) return;
  // gövde önbellekten atılıp kapatıldıysa (yarış: başka bir istekle aynı anda) yeniden yüklenir; o sırada tuval kalır
  if (!resimGen(kutu.govde)) { if (kutu.govde && kutu.k !== '__oyuncu') { kutu.govde = null; kutu.olcu = null; kutuKimlik(kutu); } return; }
  // istenen ifadenin şeridi hazır değilse önceki ifade (ya da nötr) gösterilmeye devam eder
  const istek = kutu.istek || 'notr';
  if (istek !== kutu.ifade && seritAl(kutu, istek)) kutu.ifade = istek;
  const serit = seritAl(kutu, kutu.ifade);
  const durum = serit ? kutu.durum : '0';
  const by_ = kutu.k === '__oyuncu' && kutu.maskeV ? oyuncuBoya : null;
  const imza = kutu.ifade + durum + (serit ? 1 : 0) + (kutu.kirli ? 'K' : '') + (by_ ? by_.imza : '');
  if (imza === kutu.cizDurum) return;
  const c = kutu.ctx, B = kutu.bilgi, d = B.dik[kutu.boy], cw = kutu.cv.width, ch = kutu.cv.height;
  const tam = kutu.kirli;
  // k: tuval pikseli / kaynak pikseli (ekran boyunda tuval, olcek.js); sg: gövde görüntüsünün tuvale oranı (çoğu kez 1:
  // gövde tuval boyunda çözülür; eski boyda bir görüntü yenisi gelene kadar ölçeklenerek çizilir)
  const k = cw / Math.round(B.w * kutu.boy / B.h), sg = resimGen(kutu.govde) / cw;
  const R = dikdortgenOlc(d[0], k, cw, ch);
  const g = { kutu, k, sg, cw, ch, d, by_ };
  // gövde tuvali: yalnızca ışık / kişi / yön değişince (baş bölgesi nötr; üstünü baş tuvali kaplar)
  if (tam) bolgeCiz(c, g, [0, 0, cw, ch], null, '0', 0, 0);
  // baş tuvali: gövde tuvalinin R dikdörtgeninin tam üstünde, aynı çözünürlükte; gövde koordinatlarında çizilir
  if (R[2] > 0 && R[3] > 0) {
    const yc = yuzKur(kutu, R, cw, ch);
    yc.setTransform(1, 0, 0, 1, -R[0], -R[1]);
    bolgeCiz(yc, g, R, serit, durum, R[0], R[1]);
    yc.setTransform(1, 0, 0, 1, 0, 0);
  }
  kutu.kirli = false;
  kutu.cizDurum = imza.replace('K', '');
}
function yuzKur(kutu, R, cw, ch) {
  const y = kutu.yR;
  if (!y || y[0] !== R[0] || y[1] !== R[1] || y[2] !== R[2] || y[3] !== R[3] || y[4] !== cw || y[5] !== ch || !kutu.yctx) {
    const yz = kutu.yz; yz.width = R[2]; yz.height = R[3];
    const st = yz.style, yuz = v => (v * 100).toFixed(4) + '%';
    st.left = yuz(R[0] / cw); st.top = yuz(R[1] / ch); st.width = yuz(R[2] / cw); st.height = yuz(R[3] / ch);
    kutu.yctx = yz.getContext('2d'); kutu.yR = [R[0], R[1], R[2], R[3], cw, ch];
  }
  return kutu.yctx;
}
// Bir bölgeyi (gövde koordinatlarında r = [x, y, w, h]) çizer: gövde + ifade karesi + (göz kırpma ya da ağız) karesi,
// oyuncunun renkleri, ton, kenar ışığı. c gövde koordinatlarına çevrilmiş olabilir (baş tuvali: ox, oy kadar kayık).
function bolgeCiz(c, g, r, serit, durum, ox, oy) {
  const { kutu, k, sg, cw, ch, d, by_ } = g, [rx, ry, rw, rh] = r;
  c.globalCompositeOperation = 'source-over';
  c.clearRect(rx, ry, rw, rh); c.drawImage(kutu.govde, rx * sg, ry * sg, rw * sg, rh * sg, rx, ry, rw, rh);
  if (serit) {
    // şerit gövdeyle aynı oranda çözülür (seritOlcu); kx, ky: şeridin kaynak boyuna oranı
    const sw = d.reduce((a, q) => a + q[2], 0), sh = Math.max(...d.map(q => q[3])), kx = resimGen(serit) / sw, ky = resimYuk(serit) / sh;
    let sx = 0;
    for (let i = 0; i < DURUMLAR.length; i++) {
      const [x, y, w, h] = d[i];
      if ((i === 0 && kutu.ifade !== 'notr') || (i > 0 && DURUMLAR[i] === durum)) c.drawImage(serit, sx * kx, 0, w * kx, h * ky, x * k, y * k, w * k, h * k);
      sx += w;
    }
  }
  // oyuncunun seçtiği ten / saç / giysi renkleri (boya.js); getImageData dönüşümden etkilenmez: tuvalin kendi pikseli
  if (by_) {
    try { const v = c.getImageData(rx - ox, ry - oy, rw, rh); boya(v, kutu.maskeV.data, kutu.maskeV.width, rx, ry, by_); c.putImageData(v, rx - ox, ry - oy); } catch (e) { /* tuval okunamıyor */ }
  }
  // ton: plakanın rengiyle çarpım (yalnızca karakterin piksellerinde)
  if (kutu.k === '__oyuncu') return;
  const ton = plaka && plaka.ton;
  if (!ton) return;
  c.save(); c.beginPath(); c.rect(rx, ry, rw, rh); c.clip();
  // mekân ışığı yukarıdan gelir: baştan dizlere doğru hafifçe kararan bir çarpan (stüdyo ışığının düzlüğünü kırar)
  // açık bir ton (beyazlar %85-90 parlaklıkta kalsın), aşağıya doğru en çok %12 kararma
  const acik = karis(ton, '#ffffff', 0.55), gr = c.createLinearGradient(0, 0, 0, ch);
  gr.addColorStop(0, acik); gr.addColorStop(0.3, acik); gr.addColorStop(1, koyu(acik, 0.9));
  c.globalCompositeOperation = 'multiply'; c.fillStyle = gr; c.fillRect(rx, ry, rw, rh);
  // kenar ışığı: mekânın parlak yanından gelen ince, yumuşak ışık şeridi (karakteri mekâna oturtur)
  const rim = rimAl(kutu);
  if (rim) { c.globalCompositeOperation = 'screen'; c.globalAlpha = rim.a; c.drawImage(rim.cv, 0, 0, rim.cv.width, rim.cv.height, 0, 0, cw, ch); c.globalAlpha = 1; }
  // (2. tur) plakanın renginden 'screen' ile eklenen yansıma kaldırıldı: siyahları griye açıyordu
  c.globalCompositeOperation = 'destination-in'; c.drawImage(kutu.govde, 0, 0, cw, ch);
  c.restore(); c.globalCompositeOperation = 'source-over';
}

// Kenar ışığı katmanı (kutu başına, gövde ve ışık değişince yeniden): siluetin ışığa bakan kenarında içe doğru ince
// bir şerit; çeyrek çözünürlükte çizilip büyütülerek yumuşar, sonra karakterin alfasıyla kırpılır (ciz: destination-in).
function rimAl(kutu) {
  const I = plaka && plaka.isikK;
  if (!I || I.guc < 0.08 || !kutu.govde || kutu.k === '__oyuncu') return null;
  const yan = (kutu.ayna ? -1 : 1) * I.yan, imza = kutu.kimlik + kutu.aile + kutu.pozY + yan + I.renk.join(',') + kutu.boy;
  if (kutu.rim && kutu.rim.imza === imza) return kutu.rim;
  const w = Math.max(8, Math.round(kutu.cv.width / 4)), h = Math.max(8, Math.round(kutu.cv.height / 4));
  const r = kutu.rim && kutu.rim.cv ? kutu.rim.cv : doc.createElement('canvas'); r.width = w; r.height = h;
  const x = r.getContext('2d'), d = Math.max(1.5, w * 0.007);
  x.clearRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; x.drawImage(kutu.govde, 0, 0, w, h);
  // ışığın tersine kaydırılmış siluet çıkarılır: ışığa bakan kenar şeridi kalır (biraz da yukarıdan)
  x.globalCompositeOperation = 'destination-out'; x.drawImage(kutu.govde, -yan * d, d * 0.6, w, h);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = 'rgb(' + I.renk.map(v => Math.round(v * 0.5 + 128 * 0.5 + 40)).join(',') + ')'; x.fillRect(0, 0, w, h);
  x.globalCompositeOperation = 'source-over';
  kutu.rim = { cv: r, imza, a: Math.min(0.3, 0.08 + I.guc * 0.25) };
  return kutu.rim;
}
const koyu = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- yerleşim (2. tur: sinematik kadraj)
// Fiziksel kural: plaka ve karakter aynı göz hizası kamerasıyla (kameraY) çizildi; karakterin göz hizası satırı her
// zaman plakanın ufkuna oturur. Karakter kameraya yaklaştıkça yalnızca ölçeği büyür (ufuk satırının çevresinde):
// P = ekranda metre başına piksel. Konuşan orta-yakın planda (bel üstü, yüz büyük), dinleyenler daha geniş planda
// yanlarda, biraz karanlık ve odak dışı (alan derinliği). Görüntünün alt kenarı (uyluk) hep ekranın altında kalır.
const kamera = () => (kisiBildirim() && kisiBildirim()._kamera) || { kameraY: 1.6, kadraj: [-0.06, 2.0] };
function kadrajOf(b) {
  const k = kamera();
  const kd = (b && b.kadraj) || k.kadraj, ky = (b && b.kameraY) || k.kameraY;
  return { Z0: kd[0], Z1: kd[1], KY: ky, fu: (kd[1] - ky) / (kd[1] - kd[0]), oran: b && b.w && b.h ? b.w / b.h : 0.6 };
}
const ufukY = () => (plaka && plaka.ufukY !== undefined ? plaka.ufukY : H * 0.4);
// ölçekler (px/m): geniş plan, konuşanın yakın planı
const Pgenis = () => (dikey ? H * 0.56 : H * 0.6);
const Pyakin = () => (dikey ? Math.min(H * 0.86, W * 1.95) : H * 0.9);
const P0 = () => Pgenis();   // kutunun CSS boyu bu ölçekte; diğer ölçekler transform ile
// görüntünün alt kenarı (yumuşakça solar, style.css .ayaksiz) en az ekranın %93'ünde: altyazı karartmasının içinde
const Penaz = kk => (H * 0.93 - ufukY()) / Math.max(0.3, kk.KY - kk.Z0);

function plan() {
  const n = sahnede.length, out = {};
  if (!n) return out;
  // ikili çekim (anlatıcı satırı): iki karakter ortada, biraz yakın; diğerleri kenarlarda, odak dışı
  const ik = !konusan && cekimTur === 'iki' && ikili && ikili.every(k => sahnede.includes(k)) ? ikili.slice().sort((a, b) => sahnede.indexOf(a) - sahnede.indexOf(b)) : null;
  if (ik) {
    const yakin = n === 2 ? 1.12 : 1.1, ara2 = W * (dikey ? 0.23 : 0.17);
    ik.forEach((k, i) => { out[k] = { x: (i ? 1 : -1) * ara2, P: Pgenis() * yakin, z: 9 - i, rol: '' }; });
    const sol = [], sag = [], i0 = sahnede.indexOf(ik[0]), i1 = sahnede.indexOf(ik[1]);
    sahnede.forEach((k, i) => { if (ik.includes(k)) return; (i < i0 || (i < i1 && i - i0 < i1 - i) ? sol : sag).push(k); });
    sol.reverse();
    for (const [liste, y] of [[sol, -1], [sag, 1]]) liste.forEach((k, j) => {
      out[k] = { x: y * W * (dikey ? 0.52 + j * 0.12 : 0.36 + j * 0.12), P: Pgenis() * (0.96 - j * 0.04), z: 5 - j, rol: 'sessiz' };
    });
    return out;
  }
  const odak = konusan || (tepkiOdak && sahnede.includes(tepkiOdak) ? tepkiOdak : null) ||
    (cekimTur !== 'genis' && cekimTur !== 'iki' && sonKonusan && sahnede.includes(sonKonusan) ? sonKonusan : null);
  const yan = i => (n === 1 ? 0 : i < (n - 1) / 2 ? -1 : i > (n - 1) / 2 ? 1 : 0);
  if (odak) {
    const oi = sahnede.indexOf(odak), oy = yan(oi) || (n > 1 ? -1 : 0);
    const P = (konusan ? Pyakin() : Pyakin() * 0.9) * (konusan || tepkiOdak ? planBoy : 1);
    out[odak] = { x: oy * W * (dikey ? 0.1 : 0.12), P, z: 10, rol: konusan ? 'konusan' : '' };
    const sol = [], sag = [];
    sahnede.forEach((k, i) => { if (k === odak) return; (yan(i) < 0 || (yan(i) === 0 && oy > 0) ? sol : sag).push(k); });
    if (oy < 0 && !sag.length && sol.length) sag.push(sol.pop());
    if (oy > 0 && !sol.length && sag.length) sol.push(sag.shift());
    sol.reverse();
    for (const [liste, y] of [[sol, -1], [sag, 1]]) liste.forEach((k, j) => {
      out[k] = { x: y * W * (dikey ? 0.4 + j * 0.13 : 0.3 + j * 0.14), P: Pgenis() * (1 - j * 0.04), z: 6 - j, rol: konusan ? 'sessiz' : '' };
    });
    return out;
  }
  const ara = n === 1 ? 0 : dikey ? (n === 2 ? W * 0.5 : W * 0.72 / (n - 1)) : Math.min(W * 0.26, W * 0.8 / (n - 1));
  const Pk = Pgenis() * (n === 1 ? 1.25 : n === 2 ? 1.02 : dikey ? 0.9 - Math.min(0.12, (n - 3) * 0.04) : 0.98);
  sahnede.forEach((k, i) => { out[k] = { x: (i - (n - 1) / 2) * ara, P: Pk * (1 - Math.abs(i - (n - 1) / 2) * (dikey && n >= 3 ? 0.04 : 0)), z: 5 - Math.abs(i - (n - 1) / 2), rol: '' }; });
  return out;
}
// Kutunun boyutu (CSS px, P0 ölçeğinde) ve dönüşümü: göz hizası satırı ufukta, ölçek P/P0
function kutuBoyut(kutu) {
  const kk = kadrajOf(kutu.bilgi), h = (kk.Z1 - kk.Z0) * P0(), w = h * kk.oran;
  if (kutu._bh !== h || kutu._bw !== w) {
    kutu._bh = h; kutu._bw = w;
    kutu.el.style.width = w.toFixed(1) + 'px'; kutu.el.style.height = h.toFixed(1) + 'px';
    kutu.el.style.setProperty('--fu', (kk.fu * 100).toFixed(2) + '%');
  }
  return { kk, h, w };
}
function donusum(kutu, x, P) {
  const { kk, h, w } = kutuBoyut(kutu);
  P = Math.max(P, Penaz(kk));
  return `translate3d(${(W / 2 + x - w / 2).toFixed(1)}px,${(ufukY() - kk.fu * h).toFixed(1)}px,0) scale(${(P / P0()).toFixed(4)})`;
}
let kesmeAn = false;
function yerlestir(boyutDegisti) {
  if (!kok) return;
  const yer = plan();
  kesmeAn = kesmeBekle; kesmeBekle = false;
  for (const [k, kutu] of Object.entries(kutular)) {
    if (k === '__oyuncu') continue;
    if (boyutDegisti) kutuKimlik(kutu);
    const y = yer[k], gor = !!y && !!kutu.kimlik && !!kutu.bilgi, el = kutu.el;
    if (gor) {
      el.style.transformOrigin = '';
      girCik(kutu, donusum(kutu, y.x, y.P), y.x, true);
      el.style.zIndex = y.z;
      // kenardakiler ortaya bakar: görüntü sağa bakar; sağda duran aynalanır
      // (3. tur) üstünde yazı olan giysiler (POLICE, SECURITY) aynalanmaz: ters yazı gerçeklik duygusunu bozar
      const ayna = y.x > W * 0.04 && !kutu.yazili;
      if (ayna !== kutu.ayna) { kutu.ayna = ayna; kutu.ic.classList.toggle('ayna', ayna); kutu.kirli = true; }
      el.classList.toggle('konusan', y.rol === 'konusan'); el.classList.toggle('sessiz', y.rol === 'sessiz');
      kutu.x = y.x;
    } else if (kutu.gor) { girCik(kutu, null, kutu.x, false); el.classList.remove('konusan', 'sessiz'); }
    el.classList.toggle('gizli', !gor); kutu.gor = gor;
  }
  const o = kutular.__oyuncu;
  if (o) {
    if (boyutDegisti) kutuKimlik(o);
    const gor = !!oyuncuMod && !!o.kimlik && !!o.bilgi;
    if (gor && oyuncuMod === 'duzenle') {
      // avatar düzenleyicisi: kişi, panelin kapatmadığı alana (dikeyde üstü, yatayda solu) baştan uyluğa sığdırılır
      const kart = doc.querySelector('#profil .pcard'), r = kart ? kart.getBoundingClientRect() : null;
      const alan = r && r.width ? (dikey || W <= 820 ? { x: 0, y: 54, w: W, h: Math.max(H * 0.28, r.top - 58) } : { x: 0, y: 56, w: Math.max(W * 0.4, r.left - 10), h: H - 60 }) : { x: 0, y: 0, w: W, h: H };
      const { kk, h, w } = kutuBoyut(o);
      // başın üstü (kadrajın üstünden ~6 cm aşağı) alanın üstüne, alt kenar alanın altına; "Yüze yaklaş": baş ve
      // omuzlar (göz hizasının 22 cm üstünden 30 cm altına) alana sığar
      const B = o.bilgi, ppm = B.h / (kk.Z1 - kk.Z0), gy = B.goz ? B.goz[1] / B.h : kk.fu;
      const ust = oyuncuYakin ? Math.max(0, gy - 0.24 * ppm / B.h) : Math.max(0, kk.Z1 - 1.92) / (kk.Z1 - kk.Z0);
      const alt = oyuncuYakin ? Math.min(1, gy + 0.3 * ppm / B.h) : 1;
      const sc = Math.min(alan.h / (h * (alt - ust)), oyuncuYakin ? 99 : alan.w * 0.98 / w);
      const gx = oyuncuYakin && B.goz ? B.goz[0] / B.w : 0.5;
      o.el.style.transformOrigin = '0 0';
      girCik(o, `translate3d(${(alan.x + alan.w / 2 - w * sc * gx).toFixed(1)}px,${(alan.y - ust * h * sc).toFixed(1)}px,0) scale(${sc.toFixed(4)})`, 0, true);
      o.el.style.zIndex = 30;
    } else if (gor) {
      o.el.style.transformOrigin = '';
      const karar = oyuncuMod === 'karar', x = karar ? -W * (dikey ? 0.3 : 0.3) : 0;
      girCik(o, donusum(o, x, karar ? Pgenis() * 1.02 : Pgenis() * 1.2), karar ? -1 : 0, true);
      o.el.style.zIndex = karar ? 20 : '';
      o.istek = karar ? varsayilan(curMood) : oyuncuIfadeAd;
    } else if (o.gor) girCik(o, null, -1, false);
    // bellek: oynarken oyuncu çoğu zaman görünmez (yalnızca karar anında); tuvali (kaynak boyunda, ~12 MB ve
    // birleştirme kopyaları) KUTU_BIRAK ms sonra boşaltılır. Gövde ve boyama maskesi tutulur: görünce yeniden çizilir.
    if (gor) {
      clearTimeout(o.birakT); o.birakT = 0;
      if (o.bos) { o.bos = false; if (o.olcu) { o.cv.width = o.olcu.w; o.cv.height = o.olcu.h; } o.ctx = o.cv.getContext('2d'); o.kirli = true; o.cizDurum = ''; }
    } else if (!o.bos && !o.birakT) o.birakT = setTimeout(() => { o.birakT = 0; if (!o.gor) { o.bos = true; tuvalBosalt(o.cv); tuvalBosalt(o.yz); o.yR = null; o.cizDurum = ''; } }, KUTU_BIRAK);
    o.el.classList.toggle('gizli', !gor); o.gor = gor;
  }
}
function girCik(kutu, tf, x, gir) {
  const el = kutu.el;
  el.style.setProperty('--fgx', (x < -4 ? -7 : x > 4 ? 7 : 0) + 'vw');
  if (!gir) return;
  if (!kutu.gor || kesmeAn) { el.classList.add('anlik'); el.style.transform = tf; void el.offsetWidth; el.classList.remove('anlik'); }
  else el.style.transform = tf;
}

// ---------------------------------------------------------------- dışa açık (stage.js aynı adlı işlevleri buraya yönlendirir)
export function fotoMekan(set) { curSet = set || curSet; plakaYenile(); for (const k in kutular) kutuKimlik(kutular[k]); }
export function fotoRuh(mood) {
  // ruh hâli aynıysa karakter tuvalleri yeniden boyanmaz (her düğümde bütün kadroyu baştan çizmek iPhone'da kare kaçırtır);
  // plaka değişirse plakaYenile yeni plaka gelince tonu kendisi uygular
  const ayni = (mood || null) === curMood && !!plaka;
  curMood = mood || null; plakaYenile(); if (!ayni) tonUygula();
  for (const k in kutular) kutuKimlik(kutular[k]);   // ışık ailesi değişmiş olabilir
  onYukle();
}
export const fotoCurrentSet = () => curSet;

export function fotoKadro(cast, dunyaId) {
  for (const k in kutular) if (k !== '__oyuncu') { const u = kutular[k]; clearTimeout(u.birakT); u.el.remove(); tuvalBosalt(u.cv); tuvalBosalt(u.yz); delete kutular[k]; }
  dunya = dunyaId || '';
  kadro = bolumEsle(S.world && S.world.id === dunya ? S.world : null, cast || {}, dunya);
  adlar = {}; for (const k in cast || {}) adlar[k] = cast[k].ad || k;
  sahnede = []; konusan = null; sonKonusan = null; tepkiOdak = null; ikili = null; cekimTur = 'yakin'; aci.s = aci.x = aci.hs = aci.hx = 0;
}
export function fotoSahne(on) {
  if (!kok) return;
  sahnede = (on || []).filter(k => kadro[k]); sahneNo++;
  for (const k of sahnede) { if (!kutular[k]) kutular[k] = kutuOlustur(k); const u = kutular[k]; u.birakildi = false; u.poz = pozSec(k); kutuKimlik(u); }
  yerlestir();
  kutulariBirak();
}
export function fotoGizle() { sahnede = []; konusan = null; konusMetin = ''; yerlestir(); }
export const fotoGorunen = () => sahnede.filter(k => kutular[k] && kutular[k].kimlik);
const varsayilan = mood => (mood === 'gergin' || mood === 'yangin' || mood === 'hastane') ? 'endiseli' : 'notr';
export function fotoSatir(k, metin, mood) {
  konusan = k && kadro[k] && sahnede.includes(k) ? k : null;
  konusMetin = konusan ? String(metin || '') : ''; konusBasladi = false;
  if (konusan) sonKonusan = konusan;
  if (konusan) {
    const ku = kutular[k];
    if (ku) { ku.istek = ifadeTahmin(metin, mood, ku.istek); ku._bekle = 1; }
    for (const d of sahnede) if (d !== k && kutular[d] && kutular[d]._bekle-- <= 0) kutular[d].istek = varsayilan(mood);
  } else {
    const anl = anlaticiIfade(metin, adlar);
    for (const d of sahnede) if (anl[d] && kutular[d]) { kutular[d].istek = anl[d]; kutular[d]._bekle = 1; }
  }
  yerlestir();
}
// Oyuncunun görüntüsü: menüde ortada (gülümser), hikâyede karar anında solda
let oyuncuBoya = null;
function oyuncuBoyaGuncelle() {
  const o = kutular.__oyuncu;
  // kıyafet görüntüsünde giysi renklerinin özgün değeri gövdesi alınan avatarınki (bildirim: govdeAvatar)
  const pr = o && o.parcaRef, A = AVATARLAR[oyuncuGor && oyuncuGor.avatar] || {};
  // parçalı gövdede giysi renklerinin özgün değeri parçaların kaynak avatarlarınınki
  const ref = pr && A.ref ? { ...A.ref, ust: AVATARLAR[pr.ust].ref.ust, alt: AVATARLAR[pr.alt].ref.alt } : A.ref;
  const yeni = oyuncuGor && o && o.ist && o.kimlik && o.kimlik.startsWith('oyuncu.' + oyuncuGor.avatar) ? boyaTarifi(oyuncuGor, ref, o.ist) : null;
  if ((yeni && yeni.imza) !== (oyuncuBoya && oyuncuBoya.imza) && o) o.kirli = true;
  oyuncuBoya = yeni;
}
export function fotoOyuncu(p) {
  oyuncuGor = p ? gorunum3d(p, 'oyuncu') : null;
  oyuncuBoyaGuncelle();
  if (!kok) return;
  if (!kutular.__oyuncu) kutular.__oyuncu = kutuOlustur('__oyuncu');
  // oyuncunun boyu ve kilosu (düzenleyici): görüntü ölçeklenir (avatarın kendi boyuna göre ±%4, genişlik ±%8)
  const o_ = kutular.__oyuncu.el;
  o_.style.setProperty('--fboy', oyuncuGor ? String(oyuncuGor.olcek || 1) : '1'); o_.style.setProperty('--fen', oyuncuGor ? String(oyuncuGor.en || 1) : '1');
  kutuKimlik(kutular.__oyuncu); yerlestir();
}
let oyuncuYakin = false;
export function fotoYakin(v) { oyuncuYakin = !!v; yerlestir(); }
export function fotoOyuncuIfade(ad) { oyuncuIfadeAd = ad || 'gulumse'; if (kutular.__oyuncu && oyuncuMod !== 'karar') kutular.__oyuncu.istek = oyuncuIfadeAd; }
// Aynı mekânda yeni sahne: plaka hafifçe yana kayar (kamera kayması yerine)
export function fotoKameraKay() { if (plaka && !azHareket()) { plaka.yonX = -plaka.yonX; plaka.t0 = performance.now() / 1000 - 6; } }

// Önceden yükleme: sonraki düğümlerin plakaları ve karakterleri (gövde + o düğümde büyük olasılıkla gereken ifadeler) ve
// bu düğümün kalan satırlarının ifadeleri arka planda indirilip çözülür (geçişte ve yeni karakter girişinde bekleme olmasın).
// İstekler küçük aralıklarla sıraya konur: şu an ekrandaki görüntülerin çözülmesiyle yarışmasın.
let onYukleNo = 0;
function sirayaKoy(isler, ilk = 120, ara = 90) {
  const no = ++onYukleNo; let i = 0;
  const adim = () => { if (no !== onYukleNo || i >= isler.length) return; try { isler[i](i + 1); } catch (e) { /* yok say */ } i++; setTimeout(adim, ara); };
  setTimeout(adim, ilk);
}
// Bir düğümde sahnede olacak karakterlerin görüntüleri: gövde (duruş düğüm kimliğinden) ve satırlarından tahmin edilen ifadeler.
// d: { n: düğüm, id: düğüm kimliği, bas: kaçıncı satırdan }, kd: karakter eşlemesi (bolumEsle)
function dugumKisileri(d, ep, kd, isler) {
  const B = kisiBildirim(); if (!B || !d || !d.n) return;
  const n = d.n, set = n.set || ep.set, mood = n.mood || null, ai = plakaAilesi(set, mood);
  const on = (n.on || []).map(x => String(x).split('?')[0]).filter(k => kd[k]);
  if (!on.length) return;
  const ifade = {}; for (const k of on) ifade[k] = new Set(['notr', varsayilan(mood)]);
  const ad = {}; for (const k in ep.cast || {}) ad[k] = ep.cast[k].ad || k;
  for (const l of (n.lines || []).slice(d.bas || 0, (d.bas || 0) + 8)) {
    if (!Array.isArray(l)) continue;
    if (ifade[l[0]]) ifade[l[0]].add(ifadeTahmin(String(l[1] || ''), mood, 'notr'));
    else if (l[0] === '*') { const a = anlaticiIfade(String(l[1] || ''), ad); for (const k in a) if (ifade[k]) ifade[k].add(a[k]); }
  }
  for (const k of on) {
    const g = gorunum3d(kd[k], dunya + '.' + k), kim = kisiBul(B, kisiKimligi(dunya, k), g.avatar); if (!kim) continue;
    const bil = B[kim], boy = boySec(bil), aileler = bil.aileler || [''], aile = aileler.includes(ai) ? ai : aileler[0];
    const p0 = pozAnahtari(d.id, k), poz = (bil.pozlar || ['A']).includes(p0) ? p0 : 'A', sk = bil.serit, sb = sk && B[sk];
    const o = govdeOlcu(bil, boy, false);
    isler.push(n => resimAl(kisiAdresi(kim, aile, poz === 'B' ? 'gB' : 'g', boy, bil.v), n, o.k < 1 ? o.w : 0, o.k < 1 ? o.h : 0).catch(() => {}));
    const [sw, sh] = seritOlcu(bil, boy, o.k);
    for (const f of [...ifade[k]].slice(0, 4)) if ((bil.ifade || []).includes(f))
      isler.push(n => resimAl(sb ? kisiAdresi(sk, aile, f, boy, sb.v) : kisiAdresi(kim, aile, f, boy, bil.v), n, sw, sh).catch(() => {}));
  }
}
function plakaIsi(set, mood, isler, genisDe) {
  isler.push(() => { const p = plakaBilgi(set, mood); if (p) plakaYukle(p).catch(() => {}); });
  // dikey ekranda mekân değişince kuruluş planının geniş (yatay) plakası da gerekir
  if (genisDe && dikey) isler.push(() => { const p = plakaBilgiYon(set, mood, 'y'); if (p) plakaYukle(p).catch(() => {}); });
}
function onYukle() {
  const ep = S.ep, n = S.node; if (!ep || !n || !doc) return;
  const isler = [];
  dugumKisileri({ n, id: S.dugum, bas: 1 }, ep, kadro, isler);
  for (const d of sonrakiDugumler(n, ep)) {
    const set = d.n.set || ep.set, mood = d.n.mood || null;
    if (!(set === curSet && mood === curMood)) plakaIsi(set, mood, isler, set !== curSet);
    dugumKisileri(d, ep, kadro, isler);
  }
  // bu mekânın geniş plakası (ara plan)
  if (dikey) isler.push(() => { const p = plakaBilgiYon(curSet, curMood, 'y'); if (p) plakaYukle(p).catch(() => {}); });
  sirayaKoy(isler);
}
// Bölüm sonunda sıradaki bölümün başı (açılış düğümü ve soğuk açılıştan sonraki düğüm) önceden yüklenir.
export function fotoBolumOnYukle(w, ep) {
  if (!doc || !w || !ep || !ep.nodes || !ep.start) return;
  bildirimler().then(() => {
    const kd = bolumEsle(w, ep.cast || {}, w.id || dunya), isler = [];
    let id = ep.start, n = ep.nodes[id];
    for (let adim = 0; n && adim < 2; adim++) {
      for (let r = 0; n && n.route && !n.lines && r < 4; r++) { id = n.route[n.route.length - 1][1]; n = ep.nodes[id]; }
      if (!n) break;
      plakaIsi(n.set || ep.set, n.mood || null, isler, true);
      dugumKisileri({ n, id, bas: 0 }, ep, kd, isler);
      if (!n.soguk) break;   // soğuk açılıştan sonra asıl ilk düğüm de
      const c = n.choices && n.choices[0];
      id = n.next || (n.route && n.route[n.route.length - 1][1]) || (c && (c.to || c[1])); n = id && ep.nodes[id];
    }
    sirayaKoy(isler, 200, 110);
  });
}


// ---------------------------------------------------------------- sinema: çekimler, kuruluş planı, ara plan
// Yönetmen (src/engine/yonetmen.js) her altyazı satırı için bir çekim seçer, burada uygulanır:
//   yakin / tepki  odaktaki karakter yakın planda (tepki: ağzı oynamaz; boy: 'orta' biraz daha geniş)
//   orta           anlatıcı satırında son konuşan orta planda (tepki gibi, biraz daha geniş)
//   iki            ikili çekim: odak ve ikinci kadrajın ortasında, diğerleri kenarda
//   genis          grup çekimi: kimse öne çıkmaz, herkes görünür
//   kesme          geçiş animasyonu olmadan (sert kesme); plaka yakınlaşıp yana kayar: aynı mekânda başka açı
//   ara / kurulus  mekânın geniş (yatay) plakası karakterlerin üstünde belirir ve kamera mekânda yavaşça gezinir
//                  (dikey ekranda yatay plaka ekrandan ~4 kat geniştir: gerçek bir kaydırma). Kuruluş planı mekâna
//                  girişte birkaç saniye, alt yazıyla ("Sabah sekiz"); ara plan bir anlatıcı satırı boyunca.
let cekimTur = 'yakin', tepkiOdak = null, ikili = null, planBoy = 1, kesmeBekle = false, kesmeItme = false, aciSira = 0;
let gezi = null, geziIstek = 0, baslikEl = null, baslikT = null;

export function fotoCekim(c) {
  if (!kok || !c) return;
  if (c.tur === 'ara') { if (!gezi || gezi.tur !== 'ara') fotoGezinti(curSet, curMood, { tur: 'ara' }); }
  else if (gezi && gezi.tur === 'ara') geziBitir();
  cekimTur = c.tur === 'ara' ? 'genis' : c.tur;
  tepkiOdak = (c.tur === 'tepki' || c.tur === 'orta') && c.odak ? c.odak : null;
  ikili = c.tur === 'iki' && c.odak && c.ikinci ? [c.odak, c.ikinci] : null;
  planBoy = c.boy === 'orta' ? 0.84 : 1;
  if (c.kesme && !azHareket()) {
    kesmeBekle = true; kesmeItme = true;
    // sıradaki açı: sağa/sola kayık, biraz yakın; sıra dönerek tekrarlanır
    const A = [[0.07, 0.6], [0.03, -0.55], [0.1, -0.2], [0.05, 0.35]], a = A[aciSira++ % A.length];
    aci.s = aci.hs = a[0]; aci.x = aci.hx = a[1];
    if (plaka) { plaka.yonX = -plaka.yonX; plaka.t0 = performance.now() / 1000 - 3 - (aciSira % 3) * 5; }
  } else { aci.hs = 0; aci.hx = 0; }
}

function plakaBilgiYon(set, mood, yon) {
  const B = plakaBildirim(); if (!B) return null;
  const a = plakaBul(B, set, mood); if (!a) return null;
  const b = B[a], y = b[yon] ? yon : (b.y ? 'y' : 'd'), boyut = b[y];
  return { anahtar: a, yon: y, url: plakaAdresi(a, y, b.v), pw: boyut[0], ph: boyut[1], ufuk: (b.ufuk && b.ufuk[y]) || 0.34 };
}
// Mekânın geniş plakası (kuruluş planı için önceden indirilir)
export function fotoGeziHazirla(set, mood) {
  return bildirimler().then(() => { const p = plakaBilgiYon(set, mood, 'y'); return p ? plakaYukle(p).catch(() => null) : null; });
}
let geziSayac = 0;
// Kuruluş planı kısa tutulur (dizi gibi akış: mekânı tanıtır, bekletmez); ilk altyazı planın ortasında gelir (dialog.js).
export const KURULUS_SURE = 1.5;
// o: { tur: 'kurulus' | 'ara', sure (sn), baslik }. Dönen: süre (sn); plaka yoksa 0.
export function fotoGezinti(set, mood, o = {}) {
  if (!kok || !doc) return 0;
  const p = plakaBilgiYon(set, mood, 'y'); if (!p) return 0;
  // kuruluş planı ekran açılırken hazır olmalı: plaka 0,7 sn içinde gelmezse plan atlanır (sahnenin ortasında belirmesin)
  if (o.tur === 'kurulus' && azHareket()) return 0;
  const istek = ++geziIstek, tur = o.tur || 'ara', sure = o.sure || (tur === 'kurulus' ? KURULUS_SURE : 10), no = geziSayac++, bas0 = performance.now();
  if (gezi) geziBitir();
  plakaAl(p).then(im => {
    if (istek !== geziIstek || !S.playing) return;
    if (tur === 'kurulus' && performance.now() - bas0 > 700) return;
    // kuruluş planı ekran açılırken hazırsa birden, biraz geç geldiyse yumuşakça belirir
    const el = doc.createElement('div'); el.className = 'fgezi' + (tur === 'kurulus' && performance.now() - bas0 < 150 ? ' hemen' : '');
    const img = plakaTuvali(im, p); el.appendChild(img);
    kok.insertBefore(el, kadroK.nextSibling);
    // yön ve başlangıç: dönüşümlü (bir soldan, bir sağdan); ara planda rastgele bir köşe
    const yon = no % 2 ? -1 : 1, bas = tur === 'kurulus' ? (yon > 0 ? 0.12 : 0.88) : 0.2 + Math.random() * 0.6;
    gezi = { el, img, anahtar: p.url.split('/plaka/')[1], pw: p.pw, ph: p.ph, ufuk: p.ufuk, t0: performance.now() / 1000, sure, tur, yon, bas };
    geziKonum(gezi.t0);
    void el.offsetWidth; el.classList.add('on');
  }, () => {});
  if (o.baslik) baslikGoster(o.baslik, sure);
  return sure;
}
function geziBitir() {
  geziIstek++;
  const g = gezi; gezi = null; if (!g) return;
  g.el.classList.remove('hemen', 'on');
  setTimeout(() => { g.el.remove(); tuvalBosalt(g.img); }, 700);
}
export const fotoGeziBitir = () => { geziBitir(); baslikGizle(); };
const yumusak = g => g * g * (3 - 2 * g);
function geziKonum(t) {
  const g = gezi; if (!g) return;
  const az = azHareket(), oran = Math.min(1, Math.max(0, (t - g.t0) / g.sure)), e = az ? 0 : g.tur === 'kurulus' ? yumusak(oran) : oran;
  const s0 = Math.max(W / g.pw, H / g.ph);
  let s, fx;   // fx: yatay konum oranı (0 sol kenar, 1 sağ kenar)
  if (dikey) {
    // dikey ekran: geniş plaka boyunca kayma (kuruluşta kenardan ortaya, ara planda yavaş sürüklenme)
    s = s0 * (g.tur === 'kurulus' ? 1.06 - 0.02 * e : 1.08 + 0.05 * e);
    fx = g.tur === 'kurulus' ? g.bas + (0.5 - g.bas) * e : g.bas + 0.16 * e * g.yon;
  } else {
    // yatay ekran: kuruluşta geriye çekilen kamera (1,24 -> 1,04), ara planda yavaş itme
    s = s0 * (g.tur === 'kurulus' ? 1.24 - 0.2 * e : 1.1 + 0.08 * e);
    fx = g.tur === 'kurulus' ? 0.5 + (g.bas - 0.5) * 0.5 * (1 - e) : g.bas + 0.12 * e * g.yon;
  }
  fx = Math.min(1, Math.max(0, fx));
  const fazlaX = g.pw * s - W, fazlaY = g.ph * s - H;
  // ufuk ekranın ~%42'sinde (göz hizası), plakanın dışına taşmadan
  const y = Math.min(0, Math.max(-fazlaY, H * 0.42 - g.ufuk * g.ph * s));
  g.img.style.width = g.pw + 'px'; g.img.style.height = g.ph + 'px';
  g.img.style.transform = `translate3d(${(-fazlaX * fx).toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(5)})`;
  if (g.tur === 'kurulus' && oran >= 1) geziBitir();
}
function baslikGoster(metin, sure) {
  if (!baslikEl) { baslikEl = doc.createElement('div'); baslikEl.className = 'fbaslik'; baslikEl.append(doc.createElement('i'), doc.createElement('span')); kok.appendChild(baslikEl); }
  baslikEl.lastChild.textContent = metin; clearTimeout(baslikT);
  void baslikEl.offsetWidth; baslikEl.classList.add('on');
  baslikT = setTimeout(baslikGizle, Math.max(1600, sure * 1000 + 400));
}
function baslikGizle() { clearTimeout(baslikT); if (baslikEl) baslikEl.classList.remove('on'); }
// Araya girme tepkisi: konuşanın yüz ifadesi bir satırlığına değişir
export function fotoTepkiIfade(k, ifade) { const ku = kutular[k]; if (ku && ifade) { ku.istek = ifade; ku._bekle = 2; } }

// ---------------------------------------------------------------- kare
function agizKonumu() {
  if (!konusMetin) return null;
  if (S.yaziyor && typeof S.yaziKonum === 'number') { konusBasladi = true; return S.yaziKonum < konusMetin.length ? S.yaziKonum : null; }
  const o = okumaKonumu();
  if (o && o.metin === konusMetin) return o.oran < 1 ? o.oran * konusMetin.length : null;
  return konusBasladi ? null : 0;
}
const AGIZ_SURE = 0.085;
const AGIZ_DURUM = { [AGIZ.DINLEN]: '0', [AGIZ.YARI]: 'y', [AGIZ.GENIS]: 'a', [AGIZ.YUVARLAK]: 'y', [AGIZ.KAPALI]: '0' };
export function fotoKare(t, dt) {
  if (!kok) return;
  const om = !oyuncuGor ? null : S.creating ? 'duzenle' : !S.playing ? 'menu' : S.kararAni ? 'karar' : null;
  if (om !== oyuncuMod) { oyuncuMod = om; if (om && !kutular.__oyuncu) { kutular.__oyuncu = kutuOlustur('__oyuncu'); kutuKimlik(kutular.__oyuncu); } yerlestir(); }
  kok.classList.toggle('oyun', !!S.playing); kok.classList.toggle('karar', !!S.kararAni);
  // plaka: Ken Burns ve konuşana itme
  // ikili çekimde plaka ikisinin ortasına hafifçe iter; grup çekiminde biraz geri çekilir (eskisi kadar değil: mekân boş görünmesin)
  const odakK = konusan || tepkiOdak, ikiK = !odakK && cekimTur === 'iki' && ikili && ikili.every(k => kutular[k] && kutular[k].gor) ? ikili : null;
  const hedefItme = odakK ? (konusan ? 1 : cekimTur === 'orta' ? 0.45 : 0.7) : ikiK ? 0.35 : cekimTur === 'genis' ? -0.5 : 0;
  const hedefX = odakK && kutular[odakK] ? kutular[odakK].x / W : ikiK ? (kutular[ikiK[0]].x + kutular[ikiK[1]].x) / 2 / W : 0;
  if (kesmeItme) { itme = hedefItme; itmeX = hedefX; kesmeItme = false; }
  itme += (hedefItme - itme) * Math.min(1, dt * 0.8); itmeX += (hedefX - itmeX) * Math.min(1, dt * 0.8);
  aci.s += (aci.hs - aci.s) * Math.min(1, dt * 0.25); aci.x += (aci.hx - aci.x) * Math.min(1, dt * 0.25);
  if (gezi) { if (!S.playing || S.kararAni) geziBitir(); else geziKonum(t); }
  if (!S.playing && baslikEl && baslikEl.classList.contains('on')) baslikGizle();
  plakaKonum(t);
  const uy = ufukY();
  if (Math.abs(uy - (yerlestir._uy || 0)) > 0.75 || (oyuncuMod === 'duzenle' && (fotoKare._n = (fotoKare._n || 0) + 1) % 12 === 0)) { yerlestir._uy = uy; yerlestir(); }
  for (const [k, kutu] of Object.entries(kutular)) {
    if (!kutu.gor) continue;
    let d = '0';
    kutu.kirpT -= dt;
    if (kutu.kirpT <= 0) { kutu.kirpBit = 0.12; kutu.kirpT = 2.4 + Math.random() * 3.8; if (Math.random() < 0.15) kutu.kirpT = 0.28; }
    if (kutu.kirpBit > 0) { kutu.kirpBit -= dt; d = 'k'; }
    if (k === konusan) {
      const konum = agizKonumu();
      if (konum === null) { kutu.agiz = 0; kutu.agizT = 0; kutu.hece = -1; }
      else {
        kutu.agizT -= dt;
        if (kutu.agizT <= 0) {
          const b = agizBilgi(konusMetin, konum);
          if (b.sekil !== kutu.agiz) { kutu.agiz = b.sekil; kutu.agizT = AGIZ_SURE; kutu.hece = b.hece; }
          else if (b.hece !== kutu.hece) { kutu.agiz = agizAra(b.sekil); kutu.agizT = AGIZ_SURE * 0.7; kutu.hece = b.hece; }
        }
      }
      let ad = AGIZ_DURUM[kutu.agiz] || '0';
      // ses dosyası çalıyorsa genlik: sessizlikte ağız kapanır, yüksek seste açılır
      const g = konusmaGenligi();
      if (g > 0) { if (g < 0.05) ad = '0'; else if (g > 0.5 && ad === 'y') ad = 'a'; else if (ad === '0' && g > 0.2) ad = 'y'; }
      if (ad !== '0') d = ad;
    } else if (kutu.agiz) { kutu.agiz = 0; kutu.agizT = 0; kutu.hece = -1; }
    kutu.durum = d;
    ciz(kutu);
  }
}

// Testler ve hata ayıklama
export const fotoDurum = () => ({ plaka: plaka && { anahtar: plaka.anahtar, yon: plaka.yon, ufukY: plaka.ufukY }, sahnede: sahnede.slice(), konusan,
  cekim: { tur: cekimTur, odak: tepkiOdak, ikili: ikili && ikili.slice(), aci: +aci.s.toFixed(3) }, gezi: gezi && { tur: gezi.tur, anahtar: gezi.anahtar }, baslik: !!(baslikEl && baslikEl.classList.contains('on')) && baslikEl.textContent,
  kutular: Object.fromEntries(Object.entries(kutular).map(([k, v]) => [k, { kimlik: v.kimlik, ifade: v.ifade, istek: v.istek, durum: v.durum, gor: v.gor, hazir: v.hazir, boy: v.boy, ayna: v.ayna }])) });
export { IFADELER };
