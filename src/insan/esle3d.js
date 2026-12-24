// 2D karakter parametrelerinden (karakter2d: hikâye kadrolarının eşlemesi eslem.js ve oyuncunun düzenleyici seçimleri
// profil2d.js) gerçekçi 3D görünüş: hangi avatar (Microsoft Rocketbox, katalog3d.js), hangi renk değiştirmeleri (ten,
// saç, üst/alt giysi), boy, kilo ve duruş. Saf ve deterministiktir: aynı parametreler her zaman aynı 3D karakteri verir
// (aynı hikâye karakteri hep aynı görünür; oyuncunun düzenleyicide gördüğü önizleme oyundakiyle birebir aynıdır).
// Tarayıcı API'si kullanmaz (testler node'da çalıştırır).
//
// Avatar seçimi (avatarSec): cinsiyet zorunlu; yaş bandı, kıyafet türü (meslek kıyafeti öncelikli), ten rengi
// yakınlığı, saç (kel, gri), sakal/bıyık ve deterministik bir tohumla puanlanır. Hikâye kadrosu içinde aynı avatar iki
// karaktere verilmez (eslem.js kadroEsle, `av3` alanı). Oyuncu düzenleyicide avatarı kendisi seçer (`av3`); eski
// kayıtlarda seçim yoksa aynı puanlamayla en uygun avatar bulunur.
import { PARCA3D, KIY_ESKI } from './kiyafet3d.js';
import { AVATARLAR } from './katalog3d.js';

// ---------------------------------------------------------------- yardımcılar
const hexRgb = h => { const s = String(h || '#888888').replace('#', ''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) / 255); };
export const parlaklik = h => { const [r, g, b] = hexRgb(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const renkFark = (a, b) => { const A = hexRgb(a), Bc = hexRgb(b); return Math.abs(A[0] - Bc[0]) + Math.abs(A[1] - Bc[1]) + Math.abs(A[2] - Bc[2]); };
const doygunluk = h => { const c = hexRgb(h); return Math.max(...c) - Math.min(...c); };
const renkMi = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
function tohum(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } let x = h >>> 0 || 1; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
const griSac = c => renkMi(c) && doygunluk(c) < 0.14 && parlaklik(c) > 0.33;
// boyalı / belirgin saç rengi (4. tur): kızıl-bakır (doygun, kırmızı-turuncu) ya da sarı, avatarın saçından belirgin farklıysa
// istenen renk verilir (Gönül Hala'nın kızılı, Sevim'in sarısı); kahvenin tonları doğal saçta kalır
const tonu = c => { const [r, g, b] = hexRgb(c), mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx === mn) return 0; const h = mx === r ? ((g - b) / (mx - mn) + 6) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4; return h * 60; };
const boyaliSac = (c, oz) => renkMi(c) && (
  (doygunluk(c) > 0.35 && (tonu(c) < 30 || tonu(c) > 340) && Math.abs(tonu(c) - tonu(oz)) + Math.abs(doygunluk(c) - doygunluk(oz)) * 60 > 25) ||
  (doygunluk(c) > 0.3 && parlaklik(c) > 0.45 && parlaklik(c) - parlaklik(oz) > 0.18));

// Avatarların görünüş özellikleri (katalogda olmayan, önizlemelere bakılarak işaretlenmiş)
export const KEL = new Set(['e13', 'e14', 'e24', 'e27', 'e31']);
export const SAKALLI = new Set(['e05', 'e17', 'e28', 'e29', 'e31', 'e32', 'e34']);
// Türkiye'deki hikâye kadrosuna uzak görünüşlü (Doğu Asyalı, Afrikalı) avatarlar: kadroda yalnızca başka seçenek kalmazsa (oyuncu hepsini seçebilir)
export const UZAK = new Set(['e10', 'e22', 'e04', 'e12', 'e18', 'k21']);
export const SAPKALI = new Set(['e17', 'e28', 'e32', 'e33', 'e35', 'e36', 'e37', 'k25', 'k28']);
// Meslek kıyafetleri: bu türler yalnızca kıyafeti uyan avatarla eşlenir (polis -> üniformalı ...)
const MESLEK = new Set(['polis', 'kaptan', 'doktor', 'hasta', 'onluk']);
// 2D duruş -> 3D duruş (insan3d.js: serbest, onde, arka; IK ile cep, kalca, kavus)
export const POZ3D = { serbest: 'serbest', onde: 'onde', telefon: 'onde', kavus: 'kavus', cep: 'cep', omuz: 'cep', bel: 'kalca' };
const EN3D = { ince: 0.95, orta: 1, atletik: 1.03, dolgun: 1.08 };
const YASLAR = ['genc', 'orta', 'yasli'];

export const avatarListesi = (cins, yas) => Object.keys(AVATARLAR).filter(id => (!cins || AVATARLAR[id].cins === cins) && (!yas || AVATARLAR[id].yaslar.includes(yas)));

// Bir 2D parametre setine en uygun avatar. haric: kadroda kullanılmış avatarlar (mümkünse verilmez).
export function avatarSec(p, anahtar = '', haric = null) {
  p = p || {};
  const cins = p.cins === 'e' ? 'e' : 'k', yas = YASLAR.includes(p.yas) ? p.yas : 'genc';
  const R = tohum('av:' + anahtar);
  const ten = renkMi(p.ten) ? p.ten : '#d9a581';
  let en = null, enP = -1e9;
  for (const id of Object.keys(AVATARLAR).sort()) {
    const A = AVATARLAR[id]; if (A.cins !== cins) continue;
    let puan = R() * 1.2;
    if (haric && haric.has(id)) puan -= 40;
    const yi = A.yaslar.indexOf(yas);
    puan += yi === 0 ? 6 : yi > 0 ? 4 : (yas === 'yasli' ? -9 : -3);
    const gi = A.giysi.indexOf(p.kiyafet);
    const meslekAv = A.giysi.some(g => MESLEK.has(g));
    if (MESLEK.has(p.kiyafet)) puan += gi >= 0 ? 16 : -8;   // meslek kıyafeti yaştan önce gelir
    else { puan += gi === 0 ? 5 : gi > 0 ? 3.5 : 0; if (meslekAv) puan -= 8; }
    // ten: hikâye kadrosu Türkiye ten yelpazesinde; avatarın özgün teni istenen tene yakın olmalı
    puan -= renkFark(A.ref.ten, ten) * 5;
    if (cins === 'e') {
      const kel = p.sac === 'kel' || p.sac === 'kazinmis';
      puan += KEL.has(id) ? (kel ? 4 : yas === 'genc' ? -4 : -1) : (kel ? -1 : 0);
      if (p.sakal && p.sakal !== 'kirli') puan += SAKALLI.has(id) ? 2.5 : 0; else if (!p.sakal) puan -= SAKALLI.has(id) ? 1.5 : 0;
    }
    if (SAPKALI.has(id) && !MESLEK.has(p.kiyafet) && !p.sapka) puan -= 2;
    if (UZAK.has(id)) puan -= 6;
    // saç: gri saç istenen yaşlıda özgün saçı açık/gri olan avatar
    if (griSac(p.sacRenk) && A.ref.sac) puan += parlaklik(A.ref.sac) > 0.3 ? 2 : 0;
    if (cins === 'k' && p.alt === 'etek' && A.alt === 'etek') puan += 1.5;
    if (puan > enP) { enP = puan; en = id; }
  }
  return en;
}

// ---------------------------------------------------------------- ana eşleme
// p: 2D parametreleri (karakter2d VARSAYILAN alanları; hikâye kadrosunda eslem.js `av3` ekler), anahtar: tohum (dünya.karakter)
// Oyuncu (anahtar 'oyuncu' ya da boş): düzenleyicinin 3D alanları av3 (avatar), ten3, sac3, ust3, alt3 (renk ya da null = özgün).
export function gorunum3d(p, anahtar = '') {
  p = p || {};
  const cins = p.cins === 'e' ? 'e' : 'k';
  const oyuncu = !anahtar || anahtar === 'oyuncu';
  const av = AVATARLAR[p.av3] && AVATARLAR[p.av3].cins === cins ? p.av3 : avatarSec(p, anahtar);
  const A = AVATARLAR[av];
  const yas = YASLAR.includes(p.yas) ? p.yas : 'genc';
  let ten = null, sac = null, ust = null, alt = null;
  if (oyuncu) {
    ten = renkMi(p.ten3) ? p.ten3 : null; sac = renkMi(p.sac3) ? p.sac3 : null;
    ust = renkMi(p.ust3) ? p.ust3 : null; alt = renkMi(p.alt3) ? p.alt3 : null;
  }
  // Saç rengi: hikâye karakterinde gri/beyaz istenen yaşlıya ya da sarı saçlı avatarda koyu saç istenen karaktere
  // istenen saç rengi verilir; diğerlerinde özgün saç dokusu olduğu gibi kalır (en doğal görünüm).
  // Yalnızca hikâye kadrosunda: oyuncunun saçı düzenleyicide seçmedikçe özgün rengindedir.
  const ozSac = A.ref.sac || A.ref.sacBas;
  if (!oyuncu && renkMi(p.sacRenk) && ozSac) {
    if ((griSac(p.sacRenk) && yas !== 'genc') || (parlaklik(ozSac) > 0.25 && parlaklik(p.sacRenk) < 0.15) || boyaliSac(p.sacRenk, ozSac)) sac = p.sacRenk;
  }
  // göz (iris) rengi: hikâye kadrosunda Türkiye dağılımı (çoğunluk koyu/açık kahve, bir kısmı ela; Rocketbox irisleri
  // çoğunlukla açık mavi/gri olduğundan kalanlar da kahveye boyanır); oyuncu düzenleyicide seçtiği göz rengini alır
  let goz;
  if (oyuncu) goz = renkMi(p.gozRenk) ? p.gozRenk : '#4a2c18';
  else { const r = tohum('goz:' + anahtar)(); goz = r < 0.5 ? '#3a2214' : r < 0.78 ? '#5a3a1e' : r < 0.9 ? '#6a5a2a' : r < 0.95 ? '#4a5a3a' : '#5a6a74'; }
  // boy: 2D boy -1..1 -> ±%4 (avatarın kendi boyu üzerine); kilo: vücut tipine göre yatay ölçek
  const olcek = Math.round((1 + (+p.boy || 0) * 0.04) * 1000) / 1000;
  const en = EN3D[p.vucut] || 1;
  // kıyafet (yalnızca oyuncu, fotogerçekçi biçim; src/insan/kiyafet3d.js): üst ve alt giysi parçası; eski tek parça
  // kayıtlar (kiy3) üst + alta çevrilir
  let ustK = null, altK = null;
  if (oyuncu && PARCA3D[cins]) {
    ustK = PARCA3D[cins].ust[p.ustK] ? p.ustK : null; altK = PARCA3D[cins].alt[p.altK] ? p.altK : null;
    if (!ustK && KIY_ESKI[cins][p.kiy3]) [ustK, altK] = KIY_ESKI[cins][p.kiy3];
  }
  return { cins, avatar: av, olcek, en, ten, sac, ust, alt, goz, poz: POZ3D[p.poz] || 'serbest', tohum: anahtar || 'oyuncu', yas, ustK, altK };
}
