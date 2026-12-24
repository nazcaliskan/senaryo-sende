// Oyuncunun 2D avatarı: profil.k2 içinde saklanır. Yoksa (ya da bozuksa) eski 3D seçimlerinden türetilir.
import { KIYAFET3D, PARCA3D } from '../insan/kiyafet3d.js';
import { profil, profilVar, saveProfil } from '../avatar/profil.js';
import { VARSAYILAN, VUCUTLAR } from './ciz.js';
import { profildenEski } from './eslem.js';
import { YUZ_BICIM, GOZ_BICIM, BURUN_BICIM, DUDAK_BICIM, KAS_BICIM, CENE_BICIM } from './yuz.js';
import { SAC_KADIN, SAC_ERKEK } from './sac.js';
import { KIYAFETLER, DURUSLAR } from './govde.js';
import { GOZLUKLER, KUPELER, SAPKALAR } from './aksesuar.js';
import { AVATARLAR } from '../insan/katalog3d.js';

const renkMi = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
const IZIN = {
  cins: ['k', 'e'], vucut: Object.keys(VUCUTLAR), yuz: Object.keys(YUZ_BICIM), gozTip: Object.keys(GOZ_BICIM), burunTip: Object.keys(BURUN_BICIM), dudakTip: Object.keys(DUDAK_BICIM),
  kasTip: Object.keys(KAS_BICIM), ceneTip: Object.keys(CENE_BICIM), poz: Object.keys(DURUSLAR), yas: ['genc', 'orta', 'yasli'], kiyafet: Object.keys(KIYAFETLER), alt: ['pantolon', 'etek'],
  sakal: [null, 'biyik', 'kirli', 'sakal', 'keci'], gozluk: [null, ...Object.keys(GOZLUKLER)], kupe: [null, ...Object.keys(KUPELER)], sapka: [null, ...Object.keys(SAPKALAR)], liner: [true, false], kirpik: [0, 1, 2], aci: [0, 1, -1]
};
const RENKLER = ['ten', 'gozRenk', 'sacRenk', 'ustRenk', 'altRenk', 'icRenk', 'vurgu'], BOS_RENK = ['ruj', 'far', 'sapkaRenk', 'ten3', 'sac3', 'ust3', 'alt3'];
// Gerçekçi 3D avatar seçimi (düzenleyicinin 3D sekmeleri): av3 avatar kimliği; ten3/sac3/ust3/alt3 renk değiştirme (null: özgün)
// Yüz ince ayarları (-1..1): kayıtta korunur (düzenleyici ya da eski kayıt koymuşsa çizim değişmesin)
const INCE = ['burunBoy', 'gozAra', 'gozBoy', 'kasYuk', 'kasAci', 'agizEn', 'yuzEn'];
// Düzenleyicinin renk örnekleri (karakter2d/duzenleyici.js; testler de bunları dener)
export const FAR_RENK = [null, '#8a5a3a', '#7a4a8a', '#3a5a8a', '#b8903a'];
export const ALT_RENK = ['#1c1c22', '#2c3446', '#3a3430', '#4a4038', '#5a5048', '#2a3a52', '#6b5a48', '#c8b89a', '#f2ece0', '#8a2f4f'];
export const IC_RENK = ['#f2efe8', '#dfe8f2', '#f2e8de', '#c9d8e8', '#22222a', '#e98aa8'];
export const KRAVAT_RENK = ['#8a2030', '#2a3a6a', '#3a5a3a', '#6a4a20', '#5a2a5a', '#111111'];
export const ALANLAR = { IZIN, RENKLER, BOS_RENK, INCE };

// Kayıtlı ya da eski veriden geçerli bir 2D parametre seti
export function dogrula(ham, yedek) {
  const p = Object.assign({}, VARSAYILAN, yedek || {});
  if (ham && typeof ham === 'object') {
    for (const [k, liste] of Object.entries(IZIN)) if (liste.includes(ham[k])) p[k] = ham[k];
    for (const k of RENKLER) if (renkMi(ham[k])) p[k] = ham[k];
    for (const k of BOS_RENK) if (renkMi(ham[k]) || ham[k] === null) p[k] = ham[k];
    if (typeof ham.sac === 'string' && (SAC_KADIN[ham.sac] || SAC_ERKEK[ham.sac])) p.sac = ham.sac;
    if (+ham.boy >= -1 && +ham.boy <= 1) p.boy = +ham.boy;
    if (+ham.allik >= 0 && +ham.allik <= 1) p.allik = +ham.allik;
    for (const k of INCE) if (typeof ham[k] === 'number' && ham[k] >= -1 && ham[k] <= 1) p[k] = ham[k];
  }
  if (ham && typeof ham.av3 === 'string' && AVATARLAR[ham.av3]) p.av3 = ham.av3;
  if (p.av3 && (!AVATARLAR[p.av3] || AVATARLAR[p.av3].cins !== p.cins)) delete p.av3;
  // kıyafet (fotogerçekçi biçim, src/insan/kiyafet3d.js); yoksa avatarın kendi kıyafeti
  if (ham && typeof ham.kiy3 === 'string' && KIYAFET3D[p.cins] && KIYAFET3D[p.cins][ham.kiy3]) p.kiy3 = ham.kiy3;
  // üst ve alt giysi parçası (4. tur, ikinci sürüm)
  if (ham && PARCA3D[p.cins] && PARCA3D[p.cins].ust[ham.ustK]) p.ustK = ham.ustK;
  if (ham && PARCA3D[p.cins] && PARCA3D[p.cins].alt[ham.altK]) p.altK = ham.altK;
  // cinsiyete uymayan saç modeli
  const liste = p.cins === 'k' ? SAC_KADIN : SAC_ERKEK;
  if (!liste[p.sac]) p.sac = p.cins === 'k' ? 'uzun' : 'kisa';
  if (p.cins === 'k') p.sakal = null;
  return p;
}

// Oyuncunun 2D görünümü: her yerde (düzenleyici önizlemesi, menü, hikâyedeki karar anları) aynı nesne kullanılır.
// Kayıtlı görünüm yalnızca hiç yoksa (ya da sürümü eskiyse) eski 3D seçimlerinden bir kez türetilir; sonra 3D
// seçimleri ya da hitap değişse de ezilmez. Doğrulama nesneyi değiştirmeden yerinde yapılır: düzenleyicinin ve
// sahnenin elindeki başvurular hep güncel görünümü gösterir.
export function oyuncu2d() {
  const k2 = profil.k2 && typeof profil.k2 === 'object' && !Array.isArray(profil.k2) ? profil.k2 : null;
  const yeni = !k2 || k2._v !== 1;
  const p = Object.assign(dogrula(k2, yeni ? profildenEski(profil) : null), { _v: 1 });
  if (k2) { for (const k of Object.keys(k2)) delete k2[k]; Object.assign(k2, p); } else profil.k2 = p;
  // Türetilen görünüm hemen kaydedilir: sonra hitap ya da eski 3D seçimleri değişse de avatar kendiliğinden değişmez.
  if (yeni && profilVar()) saveProfil();
  return profil.k2;
}
