// Oyuncunun 2D avatarı: profil.k2 içinde saklanır. Yoksa (ya da bozuksa) eski 3D seçimlerinden türetilir.
import { profil, profilVar, saveProfil } from '../avatar/profil.js';
import { VARSAYILAN, VUCUTLAR } from './ciz.js';
import { profildenEski } from './eslem.js';
import { YUZ_BICIM, GOZ_BICIM, BURUN_BICIM, DUDAK_BICIM, KAS_BICIM, CENE_BICIM } from './yuz.js';
import { SAC_KADIN, SAC_ERKEK } from './sac.js';
import { KIYAFETLER, DURUSLAR } from './govde.js';
import { GOZLUKLER, KUPELER, SAPKALAR } from './aksesuar.js';

const renkMi = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
const IZIN = {
  cins: ['k', 'e'], vucut: Object.keys(VUCUTLAR), yuz: Object.keys(YUZ_BICIM), gozTip: Object.keys(GOZ_BICIM), burunTip: Object.keys(BURUN_BICIM), dudakTip: Object.keys(DUDAK_BICIM),
  kasTip: Object.keys(KAS_BICIM), ceneTip: Object.keys(CENE_BICIM), poz: Object.keys(DURUSLAR), yas: ['genc', 'orta', 'yasli'], kiyafet: Object.keys(KIYAFETLER), alt: ['pantolon', 'etek'],
  sakal: [null, 'biyik', 'kirli', 'sakal', 'keci'], gozluk: [null, ...Object.keys(GOZLUKLER)], kupe: [null, ...Object.keys(KUPELER)], sapka: [null, ...Object.keys(SAPKALAR)], liner: [true, false], kirpik: [0, 1, 2], aci: [0, 1, -1]
};
const RENKLER = ['ten', 'gozRenk', 'sacRenk', 'ustRenk', 'altRenk', 'icRenk', 'vurgu'], BOS_RENK = ['ruj', 'far', 'sapkaRenk'];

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
  }
  // cinsiyete uymayan saç modeli
  const liste = p.cins === 'k' ? SAC_KADIN : SAC_ERKEK;
  if (!liste[p.sac]) p.sac = p.cins === 'k' ? 'uzun' : 'kisa';
  if (p.cins === 'k') p.sakal = null;
  return p;
}

export function oyuncu2d() {
  if (!profil.k2 || typeof profil.k2 !== 'object' || profil.k2._v !== 1) {
    const eski = profildenEski(profil);
    profil.k2 = Object.assign(dogrula(profil.k2 && typeof profil.k2 === 'object' ? profil.k2 : null, eski), { _v: 1 });
    // Türetilen görünüm hemen kaydedilir: sonra hitap ya da eski 3D seçimleri değişse de avatar kendiliğinden değişmez.
    if (profilVar()) saveProfil();
  } else profil.k2 = Object.assign(dogrula(profil.k2), { _v: 1 });
  return profil.k2;
}
