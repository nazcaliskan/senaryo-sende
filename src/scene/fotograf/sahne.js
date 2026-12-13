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
import { bildirimler, kisiBildirim, plakaBildirim, plakaBul, plakaAdresi, kisiBul, kisiKimligi, kisiAdresi, plakaAilesi, DURUMLAR, IFADELER } from './bildirim.js';
import { sonrakiMekanlar } from './sonraki.js';
import { boyaTarifi, boya, maskeIstatistik } from './boya.js';
import { AVATARLAR } from '../../insan/katalog3d.js';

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
  kok.append(plakaK, kadroK, gren);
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
const hazirPlakalar = new Map();   // adres -> Promise<Image>
function plakaYukle(url) {
  if (!hazirPlakalar.has(url)) {
    const im = new Image(); im.decoding = 'async';
    const p = new Promise((ok, no) => { im.onload = () => ok(im); im.onerror = no; });
    im.src = url;
    hazirPlakalar.set(url, p.then(() => (im.decode ? im.decode().catch(() => {}) : null)).then(() => im).catch(e => { hazirPlakalar.delete(url); throw e; }));
    // bellek: en çok 5 plaka tutulur (iPhone: çözülmüş görüntü başına ~7 MB) (en eskiler bırakılır)
    if (hazirPlakalar.size > 5) hazirPlakalar.delete(hazirPlakalar.keys().next().value);
  }
  return hazirPlakalar.get(url);
}
const yonAdi = () => (dikey ? 'd' : 'y');
function plakaBilgi(set, mood) {
  const B = plakaBildirim(); if (!B) return null;
  const a = plakaBul(B, set, mood); if (!a) return null;
  const yon = yonAdi(), b = B[a], boyut = b[yon] || b.y || b.d;
  return { anahtar: a, yon: b[yon] ? yon : (b.y ? 'y' : 'd'), url: plakaAdresi(a, b[yon] ? yon : (b.y ? 'y' : 'd'), b.v), pw: boyut[0], ph: boyut[1], ufuk: (b.ufuk && b.ufuk[yon]) || 0.34, ton: b.ton || null, isik: b.isik || 1 };
}
// Mekânın plakasını hazırlar (dialog.js setHazirla: geçişten önce en çok ~350 ms beklenir)
export function fotoSetHazirla(set, mood) {
  return bildirimler().then(() => { const p = plakaBilgi(set, mood); return p ? plakaYukle(p.url).catch(() => null) : null; });
}
function plakaYenile() {
  const p = plakaBilgi(curSet, curMood); if (!p) return;
  if (plaka && plaka.anahtar === p.anahtar && plaka.yon === p.yon) return;
  const istek = ++plakaIstek;
  plakaYukle(p.url).then(im => {
    if (istek !== plakaIstek) return;
    const el = doc.createElement('div'); el.className = 'fplaka yeni';
    const img = im.cloneNode(); img.alt = ''; img.draggable = false; el.appendChild(img);
    plakaK.appendChild(el);
    const eski = plaka;
    plaka = Object.assign(p, { el, img, t0: performance.now() / 1000, yonX: Math.random() < 0.5 ? -1 : 1 });
    tonUygula();
    plakaKonum(performance.now() / 1000, true);
    yerlestir(true);
    void el.offsetWidth; el.classList.remove('yeni');
    if (eski) { eski.el.classList.add('giden'); setTimeout(() => eski.el.remove(), 1200); }
  }, () => {});
}
// Ken Burns: plaka 40 sn'de %4'ten %9'a yaklaşır ve hafifçe kayar; konuşan varsa ona doğru biraz itilir (paralaks)
let itme = 0, itmeX = 0;
function plakaKonum(t, hemen) {
  if (!plaka) return;
  const az = azHareket(), g = az ? 0 : Math.min(1, (t - plaka.t0) / 40), e = g * g * (3 - 2 * g);
  const s0 = Math.max(W / plaka.pw, H / plaka.ph);
  // ufku alçak (tavanı geniş) plakalar yakınlaştırılıp alta yaslanır: ufuk ekranın en çok %47'sine iner (tavan dar,
  // karakterlerin durduğu zemin geniş görünür)
  const ek = plaka.ufuk > 0.47 ? Math.min(1.22, Math.max(1, (0.53 * H / ((1 - plaka.ufuk) * plaka.ph)) / s0)) : 1, alta = ek > 1 ? 0.9 : 0.5;
  const s = s0 * ek * (1.04 + 0.05 * e + itme * 0.025);
  const fazlaX = plaka.pw * s - W, fazlaY = plaka.ph * s - H;
  const x = -fazlaX / 2 + fazlaX * 0.25 * e * plaka.yonX - itmeX * fazlaX * 0.35;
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
// sıçrayan ışığın rengi: plakanın baskın tonu neredeyse beyaz; beyazla 'screen' yalnızca sis gibi soldurur, bu yüzden
// tonun beyazdan sapması büyütülür (sıcak plaka -> doygun sıcak yansıma)
const doygun = a => '#' + [1, 3, 5].map(i => Math.max(0, Math.round(255 - (255 - parseInt(a.slice(i, i + 2), 16)) * 4)).toString(16).padStart(2, '0')).join('');
const karis = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
function tonUygula() {
  if (!kok || !plaka) return;
  let r = RUH_TON[curMood] || [1, null, 0];
  // iç mekânda gece/yağmur: plaka zaten sıcak lamba ışığıyla çizildi; mavi gece tonu sıcak giysi ve teni griye çeker
  if ((curMood === 'gece' || curMood === 'yagmur') && plakaAilesi(curSet, curMood) === 'sicak') r = [r[0], null, 0];
  if (plaka.ton0 === undefined) plaka.ton0 = plaka.ton;
  plaka.ton = r[1] ? karis(plaka.ton0 || '#ffffff', r[1], r[2]) : plaka.ton0;
  const isik = Math.max(0.72, Math.min(1.08, (plaka.isik || 1) * r[0]));
  kok.style.setProperty('--fparlak', isik.toFixed(3));
  for (const k in kutular) { kutular[k].kirli = true; }
}

// Şu anki plakanın ışık ailesi (karakter görüntüsü buna göre)
const simdikiAile = () => plakaAilesi(curSet, curMood);
// Duruş: her sahnede (düğümde) karakter başına A ya da B (aynı sahnede sabit; satırdan satıra değişmez)
function pozSec(k) { let h = 2166136261; for (const ch of String((S.node && S.node.id) || sahneNo) + k) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) % 3 === 0 ? 'B' : 'A'; }
let sahneNo = 0;

// ---------------------------------------------------------------- karakter kutuları
// kutu: { k, kimlik, bilgi, boy, el, ic, cv, ctx, govde, seritler{ifade: Image|Promise}, ifade, istek, durum, ... }
function kutuOlustur(k) {
  const el = doc.createElement('div'); el.className = 'fk gizli'; el.dataset.k = k;
  const ic = doc.createElement('div'); ic.className = 'fic';
  const cv = doc.createElement('canvas'); cv.className = 'fcv';
  const gol = doc.createElement('i'); gol.className = 'fgolge';   // ayak altında temas gölgesi
  ic.appendChild(cv); el.append(gol, ic); kadroK.appendChild(el);
  const kutu = { k, el, ic, cv, ctx: null, kimlik: null, bilgi: null, boy: 0, govde: null, seritler: {}, ifade: 'notr', istek: 'notr', durum: '0', cizDurum: '',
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
// Görüntü boyu: ekrandaki boy × piksel oranı 1000'i geçerse 1400'lük, yoksa 900'lük
const boySec = hs => (hs * Math.min(3, devicePixelRatio || 1) > 1150 ? 1600 : 1000);
function kutuKimlik(kutu) {
  const B = kisiBildirim(); if (!B) return;
  const kb = kimlikBul(kutu.k); if (!kb) return;
  const kim = kisiBul(B, kb.kimlik, kb.avatar);
  if (!kim) { kutu.kimlik = null; return; }
  const boy = boySec(Hs()), bil = B[kim];
  const aileler = bil.aileler || [''], aile = aileler.includes(simdikiAile()) ? simdikiAile() : aileler[0];
  const poz = (bil.pozlar || ['A']).includes(kutu.poz) ? kutu.poz : 'A';
  if (kutu.kimlik === kim && kutu.boy === boy && kutu.aile === aile && kutu.pozY === poz) return;
  const ayniKisi = kutu.kimlik === kim && kutu.boy === boy;
  if (bil.ayak) kutu.el.style.setProperty('--fayak', (bil.ayak[1] / bil.h * 100).toFixed(2) + '%');
  kutu.kimlik = kim; kutu.bilgi = bil; kutu.boy = boy; kutu.aile = aile; kutu.pozY = poz; kutu.seritler = {}; kutu.cizDurum = '';
  if (!ayniKisi) kutu.hazir = false;   // aynı kişinin ışık/duruş değişiminde eski görüntü yenisi gelene kadar kalır
  const s = boy / kutu.bilgi.h;
  kutu.cv.width = Math.round(kutu.bilgi.w * s); kutu.cv.height = boy;
  kutu.ctx = kutu.cv.getContext('2d');
  const im = new Image(); im.decoding = 'async'; im.src = kisiAdresi(kim, aile, poz === 'B' ? 'gB' : 'g', boy, kutu.bilgi.v);
  const bekle = im.decode ? im.decode() : new Promise((ok, no) => { im.onload = ok; im.onerror = no; });
  kutu.govdeP = bekle.then(() => { if (kutu.kimlik !== kim || kutu.aile !== aile || kutu.pozY !== poz) return; kutu.govde = im; kutu.hazir = true; kutu.kirli = true; seritAl(kutu, kutu.istek || 'notr'); seritAl(kutu, 'notr'); }, () => {});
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
function seritAl(kutu, ifade) {
  if (!kutu.bilgi) return null;
  if (!kutu.bilgi.ifade.includes(ifade)) ifade = 'notr';
  const v = kutu.seritler[ifade];
  if (v) return v instanceof Image ? v : null;
  const im = new Image(); im.decoding = 'async'; im.src = kisiAdresi(kutu.kimlik, kutu.aile, ifade, kutu.boy, kutu.bilgi.v);
  const kim = kutu.kimlik, aile = kutu.aile, liste = kutu.seritler;
  liste[ifade] = (im.decode ? im.decode() : new Promise((ok, no) => { im.onload = ok; im.onerror = no; }))
    .then(() => { if (kutu.kimlik === kim && kutu.aile === aile && kutu.seritler === liste) { liste[ifade] = im; kutu.kirli = true; } }, () => { delete liste[ifade]; });
  return null;
}

// Kutunun tuvaline çizim: gövde + ifade karesi + (göz kırpma ya da ağız) karesi, ardından ton.
function ciz(kutu) {
  if (!kutu.hazir || !kutu.ctx) return;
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
  const [bx, by, bw, bh] = d[0];
  c.globalCompositeOperation = 'source-over';
  if (tam) { c.clearRect(0, 0, cw, ch); c.drawImage(kutu.govde, 0, 0, cw, ch); }
  else { c.clearRect(bx, by, bw, bh); c.drawImage(kutu.govde, bx, by, bw, bh, bx, by, bw, bh); }
  if (serit) {
    let ox = 0;
    for (let i = 0; i < DURUMLAR.length; i++) {
      const [x, y, w, h] = d[i];
      if ((i === 0 && kutu.ifade !== 'notr') || (i > 0 && DURUMLAR[i] === durum)) c.drawImage(serit, ox, 0, w, h, x, y, w, h);
      ox += w;
    }
  }
  // oyuncunun seçtiği ten / saç / giysi renkleri (boya.js)
  if (by_) {
    const [rx, ry, rw, rh] = tam ? [0, 0, cw, ch] : [bx, by, bw, bh];
    try { const v = c.getImageData(rx, ry, rw, rh); boya(v, kutu.maskeV.data, kutu.maskeV.width, rx, ry, by_); c.putImageData(v, rx, ry); } catch (e) { /* tuval okunamıyor */ }
  }
  // ton: plakanın rengiyle çarpım (yalnızca karakterin piksellerinde)
  if (kutu.k === '__oyuncu') { kutu.kirli = false; kutu.cizDurum = imza.replace('K', ''); return; }
  const ton = plaka && plaka.ton;
  if (ton) {
    const [rx, ry, rw, rh] = tam ? [0, 0, cw, ch] : [bx, by, bw, bh];
    c.save(); c.beginPath(); c.rect(rx, ry, rw, rh); c.clip();
    // mekân ışığı yukarıdan gelir: baştan dizlere doğru hafifçe kararan bir çarpan (stüdyo ışığının düzlüğünü kırar)
    if (!kutu.tonG || kutu.tonG.ton !== ton || kutu.tonG.h !== ch) {
      // açık bir ton (beyazlar %85-90 parlaklıkta kalsın), aşağıya doğru en çok %12 kararma
      const acik = karis(ton, '#ffffff', 0.45), g = c.createLinearGradient(0, 0, 0, ch), k = koyu(acik, 0.88);
      g.addColorStop(0, acik); g.addColorStop(0.35, acik); g.addColorStop(1, k);
      kutu.tonG = { ton, h: ch, g };
    }
    c.globalCompositeOperation = 'multiply'; c.fillStyle = kutu.tonG.g; c.fillRect(rx, ry, rw, rh);
    // plakanın baskın renginden hafif yansıyan ışık (zemin ve duvarlardan sıçrayan): 'screen' ile %8
    c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.06; c.fillStyle = doygun(plaka.ton0 || ton); c.fillRect(rx, ry, rw, rh); c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-in'; c.drawImage(kutu.govde, 0, 0, cw, ch);
    c.restore(); c.globalCompositeOperation = 'source-over';
  }
  kutu.kirli = false;
  kutu.cizDurum = imza.replace('K', '');
}

const koyu = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- yerleşim
const kamera = () => (kisiBildirim() && kisiBildirim()._kamera) || { kameraY: 1.6, kadraj: [-0.06, 2.0] };
const ufukOran = () => { const k = kamera(); return (k.kadraj[1] - k.kameraY) / (k.kadraj[1] - k.kadraj[0]); };
const ufukY = () => (plaka && plaka.ufukY !== undefined ? plaka.ufukY : H * 0.34);
// Karakter görüntüsünün ekrandaki boyu: ufuk çizgisi plakanınkiyle aynı satırda; görüntünün alt kenarı (diz hizası,
// yumuşakça solar) dikey ekranda altyazı şeridinin arkasında (%84), yatayda ekranın altında kalır.
// Uzun bir kişinin başı (görüntünün üstten %15'i) ekranın üstünden en az %6 aşağıda kalacak kadar küçültülebilir.
// Karakter görüntüsünün ekrandaki boyu ve yeri: ekran kadrajına göre (görsel roman düzeni) — başın üstü ekranın
// %20'sinde, ayak tabanı %86'sında (altyazının hemen üstü). Karakter ve plaka aynı göz hizası kamerasıyla çizildiği
// için perspektif uyumludur; boy karakterin yakınlığını belirler.
const BAS_ORAN = 0.07;   // görüntüde başın üstü (2 m'lik kadrajda ~1,85 m)
const ayakOran = () => { const k = kamera(); return k.kadraj[1] / (k.kadraj[1] - k.kadraj[0]); };
function Hs() { return H * ((dikey ? 0.86 : 0.87) - (dikey ? 0.2 : 0.17)) / (ayakOran() - BAS_ORAN); }
const ustY = () => H * (dikey ? 0.2 : 0.17) - BAS_ORAN * Hs();

// Yerleşim planı (karakter2d/sahne2d.js ile aynı mantık): yatay ofset (px), ölçek, katman sırası
function plan() {
  const n = sahnede.length, out = {};
  if (!n) return out;
  const odak = konusan || (sonKonusan && sahnede.includes(sonKonusan) ? sonKonusan : null);
  const bw = Hs() * 0.36;   // bir insanın omuz genişliği kadar (görüntü genişliğinin ~%60'ı)
  if (dikey && n >= 3) {
    if (odak) {
      const digerleri = sahnede.filter(k => k !== odak), m = digerleri.length, solN = Math.ceil(m / 2);
      const sol = digerleri.slice(0, solN).reverse(), sag = digerleri.slice(solN);
      out[odak] = { x: 0, s: konusan ? 1.02 : 0.99, z: 10 };
      for (const [liste, yon] of [[sol, -1], [sag, 1]]) liste.forEach((k, j) => { out[k] = { x: yon * W * (0.4 + j * 0.14), s: 0.95 - j * 0.02, z: 6 - j }; });
    } else {
      const ara = W * 0.8 / (n - 1);
      sahnede.forEach((k, i) => { out[k] = { x: (i - (n - 1) / 2) * ara, s: 0.96, z: 5 - Math.abs(i - (n - 1) / 2) }; });
    }
    return out;
  }
  const ara = dikey ? W * (n <= 2 ? 0.6 : 0.36) : Math.min(bw * (n <= 2 ? 1.6 : 1.2), W * 0.82 / Math.max(1, n));
  sahnede.forEach((k, i) => {
    const ben = konusan === k;
    out[k] = { x: (i - (n - 1) / 2) * ara, s: ben ? 1.03 : konusan ? 0.97 : 1, z: ben ? 10 : 5 - Math.abs(i - (n - 1) / 2) };
  });
  return out;
}
function yerlestir(boyutDegisti) {
  if (!kok) return;
  const hs = Hs(), ws = hs * 0.6, u = ufukOran(), uy = ufukY();
  kadroK.style.setProperty('--fh', hs.toFixed(1) + 'px'); kadroK.style.setProperty('--fw', ws.toFixed(1) + 'px');
  kadroK.style.setProperty('--fu', (u * 100).toFixed(2) + '%');
  const yer = plan();
  for (const [k, kutu] of Object.entries(kutular)) {
    if (k === '__oyuncu') continue;
    if (boyutDegisti) kutuKimlik(kutu);
    const y = yer[k], gor = !!y && !!kutu.kimlik, el = kutu.el;
    if (gor) {
      const ben = konusan === k;
      const tf = `translate3d(${(W / 2 + y.x - ws / 2).toFixed(1)}px,${ustY().toFixed(1)}px,0) scale(${y.s.toFixed(3)})`;
      girCik(kutu, tf, y.x, true);
      el.style.zIndex = y.z;
      // kenardakiler ortaya bakar: görüntü sağa bakar; sağda duran aynalanır
      const ayna = y.x > W * 0.04;
      if (ayna !== kutu.ayna) { kutu.ayna = ayna; kutu.ic.classList.toggle('ayna', ayna); }
      el.classList.toggle('konusan', ben); el.classList.toggle('sessiz', !!konusan && !ben);
      kutu.x = y.x;
    } else if (kutu.gor) { girCik(kutu, null, kutu.x, false); el.classList.remove('konusan', 'sessiz'); }
    el.classList.toggle('gizli', !gor); kutu.gor = gor;
  }
  const o = kutular.__oyuncu;
  if (o) {
    if (boyutDegisti) kutuKimlik(o);
    const gor = !!oyuncuMod && !!o.kimlik;
    if (gor && oyuncuMod === 'duzenle') {
      // avatar düzenleyicisi: kişi, panelin kapatmadığı alana (dikeyde üstü, yatayda solu) baştan dize sığdırılır
      const kart = doc.querySelector('#profil .pcard'), r = kart ? kart.getBoundingClientRect() : null;
      const alan = r && r.width ? (dikey || W <= 820 ? { x: 0, y: 54, w: W, h: Math.max(H * 0.28, r.top - 58) } : { x: 0, y: 56, w: Math.max(W * 0.4, r.left - 10), h: H - 60 }) : { x: 0, y: 0, w: W, h: H };
      const he = alan.h / 0.96, we = he * 0.6, sc = he / hs;
      o.el.style.transformOrigin = '0 0';
      girCik(o, `translate3d(${(alan.x + alan.w / 2 - we / 2).toFixed(1)}px,${(alan.y - 0.03 * he).toFixed(1)}px,0) scale(${sc.toFixed(4)})`, 0, true);
      o.el.style.zIndex = 30;
    } else if (gor) {
      o.el.style.transformOrigin = '';
      const karar = oyuncuMod === 'karar', x = karar ? -W / 2 + ws * (dikey ? 0.2 : 0.42) : 0, s = karar ? 0.97 : 1;
      girCik(o, `translate3d(${(W / 2 + x - ws / 2).toFixed(1)}px,${ustY().toFixed(1)}px,0) scale(${s})`, karar ? -1 : 0, true);
      o.el.style.zIndex = karar ? 20 : '';
      o.istek = karar ? varsayilan(curMood) : oyuncuIfadeAd;
    } else if (o.gor) girCik(o, null, -1, false);
    o.el.classList.toggle('gizli', !gor); o.gor = gor;
  }
}
function girCik(kutu, tf, x, gir) {
  const el = kutu.el;
  el.style.setProperty('--fgx', (x < -4 ? -7 : x > 4 ? 7 : 0) + 'vw');
  if (!gir) return;
  if (!kutu.gor) { el.classList.add('anlik'); el.style.transform = tf; void el.offsetWidth; el.classList.remove('anlik'); }
  else el.style.transform = tf;
}

// ---------------------------------------------------------------- dışa açık (stage.js aynı adlı işlevleri buraya yönlendirir)
export function fotoMekan(set) { curSet = set || curSet; plakaYenile(); for (const k in kutular) kutuKimlik(kutular[k]); }
export function fotoRuh(mood) {
  curMood = mood || null; plakaYenile(); tonUygula();
  for (const k in kutular) kutuKimlik(kutular[k]);   // ışık ailesi değişmiş olabilir
  onYukle();
}
export const fotoCurrentSet = () => curSet;

export function fotoKadro(cast, dunyaId) {
  for (const k in kutular) if (k !== '__oyuncu') { kutular[k].el.remove(); delete kutular[k]; }
  dunya = dunyaId || '';
  kadro = bolumEsle(S.world && S.world.id === dunya ? S.world : null, cast || {}, dunya);
  adlar = {}; for (const k in cast || {}) adlar[k] = cast[k].ad || k;
  sahnede = []; konusan = null; sonKonusan = null;
}
export function fotoSahne(on) {
  if (!kok) return;
  sahnede = (on || []).filter(k => kadro[k]); sahneNo++;
  for (const k of sahnede) { if (!kutular[k]) kutular[k] = kutuOlustur(k); kutular[k].poz = pozSec(k); kutuKimlik(kutular[k]); }
  yerlestir();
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
  const yeni = oyuncuGor && o && o.ist && o.kimlik === 'oyuncu.' + oyuncuGor.avatar ? boyaTarifi(oyuncuGor, (AVATARLAR[oyuncuGor.avatar] || {}).ref, o.ist) : null;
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
export function fotoOyuncuIfade(ad) { oyuncuIfadeAd = ad || 'gulumse'; if (kutular.__oyuncu && oyuncuMod !== 'karar') kutular.__oyuncu.istek = oyuncuIfadeAd; }
// Aynı mekânda yeni sahne: plaka hafifçe yana kayar (kamera kayması yerine)
export function fotoKameraKay() { if (plaka && !azHareket()) { plaka.yonX = -plaka.yonX; plaka.t0 = performance.now() / 1000 - 6; } }

// Sonraki düğümlerin plakaları arka planda indirilir (geçişte bekleme olmasın)
function onYukle() {
  const sonraki = sonrakiMekanlar(S.node, S.ep);
  let gecikme = 600;
  for (const [set, mood] of sonraki) {
    if (set === curSet && (mood || null) === curMood) continue;
    setTimeout(() => { const p = plakaBilgi(set, mood); if (p) plakaYukle(p.url).catch(() => {}); }, gecikme); gecikme += 400;
  }
}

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
  const hedefItme = konusan ? 1 : 0, hedefX = konusan && kutular[konusan] ? kutular[konusan].x / W : 0;
  itme += (hedefItme - itme) * Math.min(1, dt * 0.8); itmeX += (hedefX - itmeX) * Math.min(1, dt * 0.8);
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
  kutular: Object.fromEntries(Object.entries(kutular).map(([k, v]) => [k, { kimlik: v.kimlik, ifade: v.ifade, istek: v.istek, durum: v.durum, gor: v.gor, hazir: v.hazir, boy: v.boy, ayna: v.ayna }])) });
export { IFADELER };
