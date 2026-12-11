// Hikâye kadrolarındaki (3D avatar parametreli) karakter tanımlarını 2D çizim parametrelerine eşler.
// Hikâye dosyalarına dokunmadan: cinsiyet, yaş, ten, saç, kıyafet ve aksesuar tahmini + kadro içinde ayırt edilebilirlik.
// Elle ince ayar gerekirse: kadro2d.js (dünya.anahtar -> parametre).
import { hx, rgb, lum, mix, TENLER, GOZ_RENK, RUJ_RENK } from './renk.js';
import { tohum } from './temel.js';
import { OZEL } from './kadro2d.js';
import { episodesOf } from '../engine/episodes.js';
import { avatarSec } from '../insan/esle3d.js';

const KADIN_AD = new Set(('müzeyyen hatice aylin nadide perihan nurten ece saniye hülya selin sevim defne selma feride sevgi su gülay nazlı fehime lale nermin zeynep leyla ' +
  'şükran melahat nurhan lâl lal mualla ceren ezgi saadet nazan aslı elif ayşe fatma emine zehra merve büşra esra özge pınar gizem ilknur sibel neslihan meltem tuğba ' +
  'canan dilek gül gülşen hande hale handan jale kader leman mine nalan oya reyhan seda serap sinem songül şule tülin yasemin zerrin ayten aysel ayla bahar berna cemile').split(' '));
const KADIN_UNVAN = /(hanım|teyze|abla|anne|anneanne|babaanne|nine|kalfa|hala|yenge|bacı|kız)\b/i;
const ERKEK_UNVAN = /(bey|amca|dayı|baba|dede|ağa|efendi|usta|reis|abi|oğlu)\b/i;
const YASLI_UNVAN = /(anneanne|babaanne|nine|dede|teyze|amca|efendi|reis)\b/i;
const ORTA_UNVAN = /(annen|baban|dayı|hanım|bey|usta|hoca|komiser|müdür|amir|noter|kaptan|av\.|avukat|kuyumcu|emlakçı|bekçi|kapıcı|halıcı|gazinocu|krupiye|memur|eksper)/i;

const kucuk = s => String(s || '').toLocaleLowerCase('tr-TR');
const ilkAd = ad => kucuk(ad).replace(/^(av\.|dr\.|komiser|kaptan|bekçi|kapıcı|simitçi|kuyumcu|eczacı|emlakçı|hurdacı|eksper|tapu memuru|müdür|avukat|bereli|gazeteci|noter|taşçı|balıkçı|amir|krupiye|vestiyerci|gazinocu|halıcı|mimar|komşu)\s+/g, '').split(/\s+/)[0];

function cinsTahmin(def) {
  if (def.fem !== undefined) return def.fem ? 'k' : 'e';
  const ek = def.ek || [];
  if (ek.includes('topuz') || ek.includes('uzun')) return 'k';
  const ad = kucuk(def.ad);
  if (KADIN_UNVAN.test(ad)) return 'k';
  if (ERKEK_UNVAN.test(ad)) return 'e';
  if (KADIN_AD.has(ilkAd(def.ad))) return 'k';
  return 'e';
}
// Saç rengi gri/beyaz mı (düşük doygunluk + açıklık)
function griMi(c) { const [r, g, b] = rgb(c), mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx - mn < 34 && lum(c) > 0.33; }
function yasTahmin(def) {
  if (def.yas !== undefined && typeof def.yas === 'string') return def.yas;
  const ad = kucuk(def.ad), sac = hx(def.sac || 0x2a1c14);
  if (griMi(sac)) return lum(sac) > 0.56 ? 'yasli' : 'orta';
  if (YASLI_UNVAN.test(ad)) return 'yasli';
  if (ORTA_UNVAN.test(ad)) return 'orta';
  return 'genc';
}
const sec = (R, list) => list[Math.floor(R() * list.length) % list.length];

// Tek karakter. dunya: dünya kimliği (tohum için), anahtar: kadro anahtarı
export function tanimdan2d(def, anahtar, dunya) {
  def = def || {}; const ek = def.ek || [];
  const R = tohum((dunya || '') + ':' + (anahtar || def.ad || '?'));
  const cins = cinsTahmin(def), k = cins === 'k', yas = yasTahmin(def), ad = kucuk(def.ad);
  const sacRenk = hx(def.sac !== undefined ? def.sac : 0x2a1c14);
  const p = { cins, yas, sacRenk, ustRenk: hx(def.renk !== undefined ? def.renk : 0x2f5fa8) };
  // ten: Türkiye'de açık-buğday ağırlıklı, ama geniş aralık
  p.ten = def.ten !== undefined ? hx(def.ten) : TENLER[sec(R, [1, 2, 2, 3, 3, 3, 4, 4, 5, 6, 7])];
  p.yuz = sec(R, k ? ['oval', 'oval', 'kalp', 'yuvarlak', 'elmas', 'uzun'] : ['oval', 'kare', 'kare', 'uzun', 'yuvarlak', 'elmas']);
  p.gozTip = sec(R, ['badem', 'badem', 'yuvarlak', 'cekik', 'dusuk', 'iri']);
  p.gozRenk = sec(R, [GOZ_RENK[0], GOZ_RENK[0], GOZ_RENK[1], GOZ_RENK[1], GOZ_RENK[2], GOZ_RENK[3], GOZ_RENK[4], GOZ_RENK[5], GOZ_RENK[6]]);
  p.burunTip = sec(R, k ? ['kucuk', 'duz', 'duz', 'kalkik', 'kemerli'] : ['duz', 'duz', 'kemerli', 'genis', 'kucuk']);
  p.dudakTip = sec(R, k ? ['orta', 'dolgun', 'dolgun', 'ince'] : ['orta', 'ince', 'orta', 'dolgun']);
  p.kasTip = sec(R, k ? ['ince', 'orta', 'kavisli', 'duz'] : ['orta', 'kalin', 'duz', 'kalin']);
  // vücut
  const kilo = def.vucut && +def.vucut.kilo || 0;
  p.vucut = kilo > 0.3 ? 'dolgun' : kilo < -0.3 ? 'ince' : sec(R, k ? ['orta', 'ince', 'orta', 'dolgun'] : ['orta', 'atletik', 'orta', 'ince', 'dolgun']);
  p.boy = def.vucut && def.vucut.boy !== undefined ? +def.vucut.boy : (R() - 0.5) * 0.8;
  p.poz = sec(R, ['serbest', 'serbest', 'onde', 'bel', 'onde', 'serbest', 'bel']);
  // saç modeli
  if (k) {
    if (ek.includes('topuz')) p.sac = yas === 'yasli' ? sec(R, ['topuz', 'yantopuz', 'topuz']) : sec(R, ['topuz', 'yantopuz', 'atkuyrugu']);
    else if (ek.includes('uzun')) p.sac = sec(R, ['uzun', 'dalgali', 'kakul', 'dalgali', 'orgu', 'uzun']);
    else p.sac = sec(R, ['kut', 'kisa', 'kut', 'atkuyrugu']);
  } else {
    p.sac = yas === 'yasli' ? sec(R, ['kel', 'geri', 'kisa', 'kel']) : yas === 'orta' ? sec(R, ['geri', 'kisa', 'yana', 'dalgali', 'kel']) : sec(R, ['kisa', 'dalgali', 'yana', 'kivircik', 'fade', 'kazinmis', 'geri', 'yukari']);
  }
  // sakal
  if (!k) p.sakal = ek.includes('biyik') ? (yas === 'genc' ? sec(R, ['biyik', 'sakal', 'keci']) : sec(R, ['biyik', 'biyik', 'sakal'])) : (R() < 0.22 ? sec(R, ['kirli', 'kirli', 'keci']) : null);
  // kıyafet
  const polis = /komiser|amir|bekçi|polis|ekip/.test(ad), kaptan = /kaptan|reis/.test(ad), doktor = /^dr\.|doktor/.test(ad), itfaiye = /itfaiye|amir necmi/.test(ad);
  const kravat = ek.includes('kravat'), ceket = ek.includes('ceket'), onluk = ek.includes('onluk');
  if (doktor) p.kiyafet = 'doktor';
  else if (polis && (ek.includes('sapka') || /komiser/.test(ad))) p.kiyafet = ceket ? 'ceket' : 'polis';
  else if (kaptan && !k) p.kiyafet = 'kaptan';
  else if (onluk) p.kiyafet = 'onluk';
  else if (kravat && ceket) p.kiyafet = 'takim';
  else if (kravat) p.kiyafet = sec(R, ['takim', 'yelek', 'takim']);
  else if (ceket) p.kiyafet = sec(R, k ? ['ceket', 'ceket', 'mont'] : ['ceket', 'ceket', 'mont']);
  else if (k) p.kiyafet = yas === 'yasli' ? sec(R, ['hirka', 'elbise', 'hirka', 'balikci']) : sec(R, ['bluz', 'elbise', 'kazak', 'tisort', 'gomlek', 'balikci', 'bluz']);
  else p.kiyafet = yas === 'yasli' ? sec(R, ['yelek', 'hirka', 'kazak', 'gomlek']) : sec(R, ['gomlek', 'kazak', 'tisort', 'mont', 'balikci', 'gomlek']);
  if (itfaiye) { p.kiyafet = 'mont'; }
  // Modern kıyafetler ve karizmatik duruşlar, baş açısı: ayrı tohumdan (yukarıdaki seçimlerin sırasını bozmaz)
  const R2 = tohum((dunya || '') + ':' + (anahtar || def.ad || '?') + ':stil');
  if (yas === 'genc' && !polis && !doktor && !onluk && !kravat) {
    if (p.kiyafet === 'mont' && !itfaiye && R2() < 0.7) p.kiyafet = 'deri';
    else if (['tisort', 'kazak'].includes(p.kiyafet) && R2() < 0.45) p.kiyafet = 'kapusonlu';
    else if (p.kiyafet === 'elbise' && R2() < 0.5) p.kiyafet = 'yazlik';
    else if (ceket && R2() < 0.35) p.kiyafet = 'deri';
  }
  const pz = R2();
  if (p.poz === 'serbest' || p.poz === 'onde') p.poz = pz < 0.25 ? 'kavus' : pz < 0.45 ? 'cep' : pz < 0.55 ? 'telefon' : p.poz;
  if (yas === 'yasli' && p.poz === 'telefon') p.poz = 'onde';
  p.aci = sec(R2, [1, -1, 0, 1, -1]);
  // renkler
  const L = lum(p.ustRenk);
  p.altRenk = sec(R, ['#24242c', '#2c3446', '#3a3430', '#1c1c22', '#4a4038', '#2a3a52']);
  if (L < 0.18 && lum(p.altRenk) < 0.2) p.altRenk = sec(R, ['#3a3a44', '#5a5048', '#46505e']);
  p.icRenk = L > 0.75 ? sec(R, ['#c9d8e8', '#e8d8c8', '#d8e0d0']) : sec(R, ['#f2efe8', '#f4f2ee', '#dfe8f2', '#f2e8de']);
  p.vurgu = sec(R, ['#8a2030', '#2a3a6a', '#3a5a3a', '#6a4a20', '#5a2a5a']);
  if (k) p.alt = p.kiyafet === 'elbise' ? 'elbise' : (ek.includes('pantolon') ? 'pantolon' : sec(R, ['pantolon', 'etek', 'pantolon']));
  else p.alt = 'pantolon';
  if (p.kiyafet === 'onluk') p.vurgu = sec(R, ['#f4f0e6', '#ece6da', '#f6f4ee', '#dfe6ea']);
  if (onluk && L > 0.8) { p.kiyafet = 'onluk'; p.ustRenk = '#f2efe8'; p.vurgu = '#f6f4ee'; }
  // şapka ve aksesuar
  if (def.aks) p.sapka = def.aks === 'polis' ? 'polis' : def.aks;
  else if (ek.includes('sapka')) p.sapka = polis ? 'polis' : kaptan ? 'kaptan' : /bereli/.test(ad) ? 'bere' : itfaiye ? 'kasket' : 'kasket';
  if (ek.includes('orkide')) p.rozet = 'orkide';
  const gozlukluMeslek = /av\.|avukat|noter|müdür|hoca|eczacı|gazeteci|mimar|memur|eksper|kuyumcu|tapu/.test(ad);
  if ((gozlukluMeslek && R() < 0.6) || (yas === 'yasli' && R() < 0.45) || R() < 0.08) p.gozluk = sec(R, k ? ['kedi', 'ince', 'yuvarlak', 'kare'] : ['kare', 'ince', 'yuvarlak', 'kare']);
  if (k && R() < 0.6) p.kupe = sec(R, ['halka', 'inci', 'damla', 'cubuk', 'inci']);
  // makyaj
  if (k) {
    p.ruj = def.ruj ? RUJ_RENK[def.ruj] || null : (yas !== 'yasli' && R() < 0.35 ? sec(R, [RUJ_RENK[1], RUJ_RENK[4]]) : null);
    p.far = def.far ? ['', '#8a5a3a', '#7a4a8a', '#3a5a8a', '#b8903a'][def.far] || null : null;
    p.liner = R() < 0.3;
    p.kirpik = 1 + (R() < 0.3 ? 1 : 0);
  }
  // Yüz yapısı çeşitliliği (çene, burun boyu, göz arası/iriliği, kaş yüksekliği): ayrı tohumdan, yukarıdaki seçimleri bozmaz
  const R3 = tohum((dunya || '') + ':' + (anahtar || def.ad || '?') + ':yuz');
  p.ceneTip = k ? sec(R3, ['zarif', 'zarif', 'zarif', 'sivri', 'yuvarlak']) : sec(R3, ['duz', 'kare', 'sivri', 'yuvarlak', 'yarik', 'kare', 'duz', 'sivri']);
  const ayar = () => Math.round((R3() * 2 - 1) * 100) / 100;
  p.burunBoy = ayar(); p.gozAra = ayar(); p.gozBoy = ayar(); p.kasYuk = ayar(); p.agizEn = ayar(); p.kasAci = ayar(); p.yuzEn = ayar();
  return p;
}

// Bütün kadro: ayırt edilebilirlik için aynı cinsiyette aynı saç modeli + benzer saç rengi çakışmalarını çözer.
const KADIN_SAC = ['uzun', 'dalgali', 'kakul', 'kut', 'atkuyrugu', 'kisa', 'orgu', 'kivircik'], ERKEK_SAC = ['kisa', 'fade', 'yana', 'dalgali', 'geri', 'yukari', 'kivircik', 'kazinmis', 'uzun'];
const renkFark = (a, b) => { const A = rgb(a), B = rgb(b); return Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) + Math.abs(A[2] - B[2]); };
export function kadroEsle(cast, dunya) {
  const out = {}, kullanilan = [], avlar = new Set();
  for (const [k, def] of Object.entries(cast || {})) {
    let p = tanimdan2d(def, k, dunya);
    // çakışma: aynı cins + aynı saç modeli + benzer saç rengi + benzer ten
    const R = tohum(dunya + '/' + k + '/c');
    for (let deneme = 0; deneme < 6; deneme++) {
      const cak = kullanilan.find(q => q.cins === p.cins && q.sac === p.sac && renkFark(q.sacRenk, p.sacRenk) < 90 && q.yas === p.yas);
      if (!cak) break;
      if (p.yas === 'yasli') { p.gozluk = p.gozluk || 'ince'; p.yuz = p.yuz === 'uzun' ? 'yuvarlak' : 'uzun'; break; }
      const havuz = p.cins === 'k' ? (p.sac === 'topuz' || p.sac === 'yantopuz' ? ['topuz', 'yantopuz', 'atkuyrugu'] : KADIN_SAC) : ERKEK_SAC;
      p.sac = havuz[Math.floor(R() * havuz.length)];
    }
    const oz = OZEL[dunya + '.' + k] || OZEL['*.' + k + ':' + kucuk(def && def.ad)];
    if (oz) p = Object.assign(p, oz);
    // gerçekçi 3D avatar: kadroda her karaktere ayrı bir avatar (insan/esle3d.js avatarSec)
    if (!p.av3) p.av3 = avatarSec(p, dunya + '.' + k, avlar);
    avlar.add(p.av3);
    out[k] = p; kullanilan.push(p);
  }
  return out;
}

// Hikâye düzeyinde tek kadro: bölümlerin kadroları (bölüm sırasıyla) ve hikâyenin ortak kadrosu birleştirilir.
// Aynı anahtar birden çok bölümde farklı tanımlanmışsa ilk tanım esas alınır, yalnızca eksik alanlar sonrakilerden tamamlanır.
// Böylece bir karakterin görünüşü (cinsiyet, saç, kıyafet, ten...) bölümden bölüme değişmez; çakışma çözümü de
// her bölümde aynı sırayla, aynı kadro üzerinde yapılır.
export function hikayeKadrosu(w) {
  const out = {};
  const ekle = cast => { for (const [k, def] of Object.entries(cast || {})) {
    if (!def || typeof def !== 'object') continue;
    if (!out[k]) out[k] = Object.assign({}, def);
    else for (const a in def) if (out[k][a] === undefined) out[k][a] = def[a];
  } };
  if (w) { for (const ep of episodesOf(w)) ekle(ep.cast); ekle(w.cast); }
  return out;
}
const hikayeOnbellek = new WeakMap();
// Bir hikâyenin bütün karakterlerinin 2D parametreleri (hikâye id + karakter anahtarına göre deterministik, önbellekli).
// Dönen nesneler paylaşılır: çağıran değiştirmemeli (kopyalayarak kullanmalı).
export function hikayeEsle(w) {
  if (!w || typeof w !== 'object') return {};
  let m = hikayeOnbellek.get(w);
  if (!m) { m = kadroEsle(hikayeKadrosu(w), w.id || ''); for (const p of Object.values(m)) Object.freeze(p); hikayeOnbellek.set(w, m); }
  return m;
}

// Bir bölümün kadrosu için 2D parametreler: görünüş hikâye düzeyindeki tek kaynaktan (hikayeEsle) gelir; bölüm kadrosu
// yalnızca kimin sahnede olabileceğini söyler. Hikâyede bulunmayan (beklenmedik) anahtar kendi tanımından eşlenir.
export function bolumEsle(w, cast, dunya) {
  const hikaye = w && (!dunya || w.id === dunya) ? hikayeEsle(w) : {};
  const eksik = {}; for (const k in cast || {}) if (!hikaye[k]) eksik[k] = cast[k];
  const yedek = Object.keys(eksik).length ? kadroEsle(eksik, dunya || (w && w.id) || '') : {};
  const out = {}; for (const k in cast || {}) out[k] = hikaye[k] || yedek[k];
  return out;
}

// Eski (3D) oyuncu profilinden 2D parametreler
const SACMODEL_2D = { uzun: 'uzun', kisa: 'kisa', kut: 'kut', topuz: 'topuz', cifttopuz: 'topuz', atkuyrugu: 'atkuyrugu', kazinmis: 'kazinmis' };
export function profildenEski(pr) {
  const k = pr.hitap !== 'b';
  const vu = pr.vucut || {}, kilo = +vu.kilo || 0;
  return {
    cins: k ? 'k' : 'e', ten: hx(pr.ten !== undefined ? pr.ten : 0xf1c9a5), gozRenk: hx(pr.goz !== undefined ? pr.goz : 0x5a3a22), sacRenk: hx(pr.sac !== undefined ? pr.sac : 0x5a2d16),
    sac: (k ? SACMODEL_2D[pr.sacModel] : ({ uzun: 'uzun', kazinmis: 'kazinmis', kisa: 'kisa' })[pr.sacModel]) || (k ? 'uzun' : 'kisa'),
    ustRenk: hx(pr.renk !== undefined ? pr.renk : 0xb8403a), kiyafet: k ? 'bluz' : 'gomlek', vucut: kilo > 0.4 ? 'dolgun' : kilo < -0.4 ? 'ince' : 'orta', boy: +vu.boy || 0,
    yas: (+pr.yas || 0) > 0.66 ? 'yasli' : (+pr.yas || 0) > 0.33 ? 'orta' : 'genc', sakal: !k && pr.sakal ? 'sakal' : null, sapka: pr.aks || null,
    kasTip: ['ince', 'orta', 'kalin'][pr.kas] || 'orta', kirpik: pr.kirpik, liner: !!pr.liner, ruj: RUJ_RENK[pr.ruj] || null,
    far: ['', '#8a5a3a', '#7a4a8a', '#3a5a8a', '#b8903a'][pr.far] || null, allik: [0.05, 0.3, 0.5][pr.allik] !== undefined ? [0.05, 0.3, 0.5][pr.allik] : undefined
  };
}
