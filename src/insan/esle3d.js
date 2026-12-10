// 2D karakter parametrelerinden (karakter2d: hikâye kadrolarının eşlemesi eslem.js ve oyuncunun düzenleyici seçimleri
// profil2d.js) 3D görünüş: hangi beden, hangi şekil anahtarı ağırlıkları, hangi saç/kıyafet/ayakkabı ağları, hangi
// renkler. Saf ve deterministiktir: aynı parametreler her zaman aynı 3D karakteri verir (aynı hikâye karakteri hep aynı
// görünür; oyuncunun düzenleyicide gördüğü önizleme oyundakiyle birebir aynıdır). Tarayıcı API'si kullanmaz (testler
// node'da çalıştırır).

// ---------------------------------------------------------------- yardımcılar
const hexRgb = h => { const s = String(h || '#888888').replace('#', ''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) / 255); };
const parlaklik = h => { const [r, g, b] = hexRgb(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const karis = (a, b, t) => { const A = hexRgb(a), Bc = hexRgb(b); return '#' + A.map((x, i) => Math.round((x + (Bc[i] - x) * t) * 255).toString(16).padStart(2, '0')).join(''); };
function tohum(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } let x = h >>> 0 || 1; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
const sec = (R, l) => l[Math.floor(R() * l.length) % l.length];
const renkFark = (a, b) => { const A = hexRgb(a), Bc = hexRgb(b); return Math.abs(A[0] - Bc[0]) + Math.abs(A[1] - Bc[1]) + Math.abs(A[2] - Bc[2]); };

// ---------------------------------------------------------------- eşleme tabloları (2D seçenek -> 3D varlık)
export const SAC3D = {
  k: { uzun: 'sac_long01', dalgali: 'sac_cl01', kakul: 'sac_kakul', kut: 'sac_kut', topuz: 'sac_topuz', yantopuz: 'sac_yantopuz', atkuyrugu: 'sac_atkuyrugu', kisa: 'sac_bobcut', kivircik: 'sac_kivrik', orgu: 'sac_orgu' },
  // erkek: gözü örten perçemli (short03) ve dokusu bozuk (cl05, bulut) saçlar kullanılmaz
  e: { kisa: 'sac_short02', fade: 'sac_short04', yana: 'sac_short01', geri: 'sac_cl02', dalgali: 'sac_short01', yukari: 'sac_cl02', kazinmis: null, kivircik: 'sac_short04', uzun: 'sac_long01', kel: null }
};
export const KAS3D = { ince: 'kas02', orta: 'kas08', kalin: 'kas09', duz: 'kas05', kavisli: 'kas03' };
export const SAKAL3D = { biyik: 'sakal_biyik', kirli: null, sakal: 'sakal_scruffy', keci: 'sakal_keci' };   // kirli sakal: deri katmanı
export const GOZLUK3D = { yuvarlak: 'gozluk_yuvarlak', kare: 'gozluk_kare', kedi: 'gozluk_kedi', ince: 'gozluk_yuvarlak' };   // ince: cam dokusu saydam olmayan gözlük yerine yuvarlak
export const SAPKA3D = { kasket: 'sapka_kasket', polis: 'sapka_kasket', kaptan: 'sapka_kasket', bere: 'sapka_kasket', fotr: 'sapka_fotr', tac: null };
// Kıyafet: [üst ya da tek parça, alt ('pantolon' | 'etek' | null = parçanın kendisi), ayakkabı türü]
// Birleşik takımlarda (set) bel çizgisinin altı 'alt' rengini alır (altZ, metre).
// İlk öğe bir dizi ise karakterin tohumuna göre biri seçilir (çeşitlilik; aynı karakter hep aynı).
const KIYAFET3D = {
  tisort: { e: [['ust_tisort_e', 'ust_tisort', 'ust_polo'], 'alt'], k: [['ust_tisort_k', 'ust_tisort'], 'alt'] },
  gomlek: { e: [['set_e_gomlek', 'set_e_cizgili'], null, 0.98], k: ['set_k_bluz', 'etekVeya', 0.98] },
  kazak: { e: ['ust_kazak', 'alt'], k: ['ust_kazak', 'alt'] },
  balikci: { e: ['ust_kazak', 'alt'], k: ['ust_kazak', 'alt'] },
  bluz: { e: ['set_e_uzunkol', null, 0.98], k: [['ust_askili', 'ust_korse', 'ust_atlet'], 'alt'] },
  elbise: { e: ['elbise_tunik', null], k: [['elbise_duz', 'elbise_halter', 'elbise_yaka'], null] },
  hirka: { e: ['ust_kazak', 'alt'], k: ['ust_kazak', 'alt'] },
  ceket: { e: ['takim_e', null, 0.93], k: ['takim_k2', null, 0.93] },
  takim: { e: ['takim_e_kravat', null, 0.93], k: ['takim_k', null, 0.93] },
  yelek: { e: ['set_e_takim', null, 0.93], k: ['takim_k_kruvaze', null, 0.93] },
  doktor: { e: ['takim_e_smokin', null, 0.93], k: ['takim_e_smokin', null, 0.93] },
  hasta: { e: ['elbise_tunik', null], k: ['elbise_tunik', null] },
  polis: { e: ['set_e_gomlek', null, 0.98], k: ['set_k_kot', null, 0.98] },
  kaptan: { e: ['takim_e_kruvaze', null, 0.93], k: ['takim_k_kruvaze', null, 0.93] },
  onluk: { e: ['set_e_tulum', null, 0.9], k: ['set_e_tulum', null, 0.9] },
  mont: { e: ['set_e_mont', null, 0.98], k: ['set_e_mont', null, 0.98] },
  deri: { e: ['set_e_mont', null, 0.98], k: ['set_e_mont', null, 0.98] },
  kapusonlu: { e: [['ust_kazak', 'set_e_uzunkol'], 'alt', 0.98], k: [['ust_kazak', 'set_k_spor'], 'alt', 0.98] },
  yazlik: { e: [['set_e_tisort', 'set_e_beyaz'], null, 0.98], k: [['elbise_yazlik', 'elbise_korse'], null] }
};
// 2D duruş -> 3D duruş (insan3d.js: serbest, onde, arka; IK ile cep, kalca, kavus)
export const POZ3D = { serbest: 'serbest', onde: 'onde', telefon: 'onde', kavus: 'kavus', cep: 'cep', omuz: 'cep', bel: 'kalca' };
const RESMI = new Set(['takim', 'ceket', 'yelek', 'kaptan', 'doktor', 'polis']);
// İrisin renk dokuları (scripts/insan/dokular.py: insan.json goz.*.iris)
const GOZ_IRIS = { brown: '#470e02', brownlight: '#705225', green: '#3a5e35', blue: '#2d5862', lightblue: '#64a1b1', grey: '#87968b', bluegreen: '#73b2a0', deepblue: '#39395b' };
export function gozDokusu(renk) {
  let en = 'brown', ed = 9;
  for (const [ad, c] of Object.entries(GOZ_IRIS)) { const f = renkFark(renk, c) + (ad === 'brown' ? 0.15 : 0); if (f < ed) { ed = f; en = ad; } }
  // çok koyu kahverengi gözler (Türkiye'de en yaygın) koyu kahve dokusu
  if (parlaklik(renk) < 0.2) en = 'brown';
  return en;
}

// ---------------------------------------------------------------- ana eşleme
// p: 2D parametreleri (karakter2d VARSAYILAN alanları), anahtar: deterministik çeşitlilik tohumu (dünya.karakter)
export function gorunum3d(p, anahtar = '') {
  p = p || {};
  const cins = p.cins === 'e' ? 'e' : 'k', k = cins === 'k';
  const R = tohum('3d:' + anahtar);   // yalnızca karakter kimliği: düzenleyicide başka bir seçim değişince kıyafet çeşidi değişmez
  const morf = {}, ekle = (a, v) => { if (a && v) morf[a] = Math.round(((morf[a] || 0) + v) * 1000) / 1000; };
  // yaş
  const yas = p.yas === 'yasli' ? 'yasli' : p.yas === 'orta' ? 'orta' : 'genc';
  ekle('yas', yas === 'yasli' ? 0.95 : yas === 'orta' ? 0.4 : 0);
  // vücut tipi
  const v = p.vucut || 'orta';
  if (v === 'ince') { ekle('kilo_az', 0.55); ekle('kas_az', 0.2); ekle('omuz_az', 0.2); }
  else if (v === 'atletik') { ekle('kas_art', 0.75); ekle('kilo_az', 0.15); ekle('omuz_art', 0.45); if (k) ekle('kalca_art', 0.1); }
  else if (v === 'dolgun') { ekle('kilo_art', 0.7); ekle('gobek', k ? 0.25 : 0.55); ekle('yuz_dolgun', 0.4); if (k) { ekle('kalca_art', 0.35); ekle('gogus_art', 0.35); } }
  if (yas === 'yasli' && v !== 'ince') ekle('gobek', 0.2);
  // ten ve etnik karışım (Türkiye: açık-buğday ağırlıklı geniş aralık)
  let ten = /^#[0-9a-f]{6}$/i.test(p.ten || '') ? p.ten : '#e8b48f';
  const oyuncu = !anahtar || anahtar === 'oyuncu';
  // hikâye kadrosu: Akdeniz/Anadolu ten yelpazesi (açık buğday -> esmer); porselen beyazı tonlar buğdaya çekilir.
  // Oyuncunun seçtiği ten olduğu gibi kalır.
  if (!oyuncu && parlaklik(ten) > 0.5) ten = karis(ten, '#cc976f', 0.6);
  const tL = parlaklik(ten);
  ekle('afrika', tL < 0.2 ? 0.45 : tL < 0.3 ? 0.18 : 0);
  if (p.gozTip === 'cekik') ekle('asya', 0.3);
  // yüz biçimi
  ekle({ yuvarlak: 'yuz_yuvarlak', kare: 'yuz_kare', kalp: 'yuz_kalp', uzun: 'yuz_uzun', elmas: 'yuz_elmas' }[p.yuz], 0.75);
  const cene = { zarif: ['cene_zarif', 0.8], kare: ['cene_kare', 0.75], sivri: ['cene_sivri', 0.7], yuvarlak: ['cene_zarif', 0.3], yarik: ['cene_yarik', 1] }[p.ceneTip];
  if (cene) ekle(cene[0], cene[1]);
  if (p.ceneTip === 'yuvarlak') ekle('yuz_yuvarlak', 0.2);
  ekle({ yuvarlak: 'goz_yuvarlak', cekik: 'goz_cekik', dusuk: 'goz_dusuk', iri: 'goz_iri' }[p.gozTip], p.gozTip === 'cekik' ? 0.5 : 0.75);   // çekik: göz kapağı kapanmasın
  ekle({ kucuk: 'burun_kucuk', kemerli: 'burun_kemerli', genis: 'burun_genis', kalkik: 'burun_kalkik' }[p.burunTip], 0.75);
  ekle({ ince: 'dudak_ince', dolgun: 'dudak_dolgun' }[p.dudakTip], 0.75);
  if (!k) { ekle('cene_kare', 0.15); }
  // ince ayarlar (-1..1)
  const ince = (a, art, az, c = 1) => { const x = +p[a] || 0; if (x > 0) ekle(art, x * c); else if (x < 0) ekle(az, -x * c); };
  ince('burunBoy', 'burunBoy_art', 'burunBoy_az', 0.8); ince('gozAra', 'gozAra_art', 'gozAra_az', 0.8); ince('gozBoy', 'goz_iri', 'goz_kucuk', 0.5);
  ince('kasYuk', 'kasYuk_art', 'kasYuk_az', 0.8); ince('kasAci', 'kasAci_art', 'kasAci_az', 0.8); ince('agizEn', 'agizEn_art', 'agizEn_az', 0.7); ince('yuzEn', 'yuzEn_art', 'yuzEn_az', 0.6);
  // boy: kadın tabanı ~1,63 m, erkek ~1,75 m (taban ağının kendi boyu); 2D boy -1..1 -> ±%5
  const olcek = Math.round((1 + (+p.boy || 0) * 0.05) * 1000) / 1000;
  // deri dokusu: yaş + ton
  const deri = { doku: `deri_${cins}_${yas}_${tL < 0.33 ? 'koyu' : 'acik'}`, renk: ten };
  // parçalar
  const parcalar = [];
  const sacRenk = p.sacRenk || '#2a1b13';
  const kasRenk = parlaklik(sacRenk) > 0.55 && yas !== 'genc' ? karis(sacRenk, '#5a544c', 0.4) : parlaklik(sacRenk) > 0.5 ? karis(sacRenk, '#4a3020', 0.55) : karis(sacRenk, '#100a07', 0.35);
  const sacId = (SAC3D[cins] || {})[p.sac];
  if (sacId) parcalar.push({ id: sacId, renk: sacRenk });
  parcalar.push({ id: KAS3D[p.kasTip] || 'kas01', renk: kasRenk });
  parcalar.push({ id: k ? 'kirpik2' : 'kirpik1', renk: k ? '#0a0706' : '#120d0a' });
  if (!k && p.sakal && SAKAL3D[p.sakal]) parcalar.push({ id: SAKAL3D[p.sakal], renk: karis(sacRenk, '#1a120c', 0.1) });
  // kıyafet
  const kiy = (KIYAFET3D[p.kiyafet] || KIYAFET3D.tisort)[cins];
  let ust = p.ustRenk || '#2f5fa8', altR = p.altRenk || '#2a2a32', ic = p.icRenk || '#f2efe8', vurgu = p.vurgu || '#8a2030';
  if (p.kiyafet === 'hasta') { ust = '#a9c8dc'; altR = '#a9c8dc'; }
  if (p.kiyafet === 'polis') { ust = '#2a3a5c'; altR = '#1e2638'; }
  if (p.kiyafet === 'kaptan') { ust = '#1a2440'; altR = '#1a2440'; vurgu = '#111111'; }
  if (p.kiyafet === 'doktor') { ust = '#f4f4f2'; ic = p.icRenk && p.icRenk !== '#f2efe8' ? p.icRenk : '#9cc8d8'; altR = '#3a4a5a'; }
  if (p.kiyafet === 'deri') { ust = parlaklik(ust) > 0.35 ? '#2a1e18' : ust; }
  if (p.kiyafet === 'takim' || p.kiyafet === 'kaptan') altR = ust;
  const tek = Array.isArray(kiy[0]) ? sec(R, kiy[0]) : kiy[0];
  // set_* parçalar alt giysiyi de içerir
  const altTur = tek.startsWith('set_') && kiy[1] === 'alt' ? null : kiy[1];
  parcalar.push({ id: tek, renk: ust, alt: altR, ic, vurgu, altZ: kiy[2] != null ? kiy[2] : null, puruz: p.kiyafet === 'deri' ? 0.42 : undefined });
  if (altTur) {
    const etek = k && (p.alt === 'etek' || p.alt === 'elbise');
    if (altTur === 'etekVeya' && !etek) parcalar[parcalar.length - 1].id = 'set_k_kot';
    else if (etek) parcalar.push({ id: sec(R, ['alt_etek_uzun', 'alt_etek_uzun', 'alt_etek_kat']), renk: altR });
    else if (altTur === 'alt') parcalar.push({ id: R() < 0.7 ? 'alt_pantolon' : 'alt_kargo', renk: altR });
  }
  // ayakkabı
  const resmi = RESMI.has(p.kiyafet), elb = ['elbise', 'yazlik'].includes(p.kiyafet) || (k && p.alt === 'etek');
  let ayk;
  if (k) ayk = elb ? sec(R, ['ayk_balerin', 'ayk_babet', 'ayk_topuklu']) : resmi ? sec(R, ['ayk_topuklu', 'ayk_bot_k', 'ayk_babet']) : sec(R, ['ayk_beyaz', 'ayk_spor', 'ayk_bot_k', 'ayk_babet']);
  else ayk = resmi ? sec(R, ['ayk_siyah', 'ayk_klasik']) : yas === 'yasli' ? 'ayk_klasik' : ['mont', 'deri'].includes(p.kiyafet) ? sec(R, ['ayk_bot_e', 'ayk_bot']) : sec(R, ['ayk_spor', 'ayk_beyaz', 'ayk_lacivert', 'ayk_klasik']);
  parcalar.push({ id: ayk });
  if (p.gozluk && GOZLUK3D[p.gozluk]) parcalar.push({ id: GOZLUK3D[p.gozluk] });
  if (p.sapka && SAPKA3D[p.sapka] && (!sacId || ['sac_short01', 'sac_short02', 'sac_short03', 'sac_short04', 'sac_cl05', 'sac_cl02', 'sac_bobcut', 'sac_topuz'].includes(sacId)))
    parcalar.push({ id: SAPKA3D[p.sapka], renk: p.sapka === 'kaptan' ? '#f2f2f0' : p.sapka === 'polis' ? '#1a2848' : (p.sapkaRenk || '#3a3a42') });
  // deri üstü katmanlar: kazınmış saç / kel, kirli sakal, makyaj
  const sakalRenk = karis(sacRenk, '#140e0a', 0.35);
  const katman = {};
  if (!k && p.sac === 'kazinmis') katman.sacDerisi = [karis(sacRenk, '#140e0a', 0.2), 1];
  else if (!k && p.sac === 'kel') katman.sacDerisi = [null, 2];
  if (!k && p.sakal) katman.sakal = [sakalRenk, p.sakal === 'kirli' ? 0.62 : 0.4];
  if (p.ruj) katman.ruj = [p.ruj, 0.55];
  // yanak ve burunda doğal kızarıklık herkeste; kadınlarda allık seçimine göre artar
  katman.allik = ['#c9675d', k && +p.allik > 0 ? Math.min(0.4, 0.12 + +p.allik * 0.3) : 0.12];
  if (p.far) katman.far = [p.far, 0.4];
  else if (p.liner) katman.far = ['#1a1414', 0.3];        // eyeliner: üst kapakta koyu gölge
  // göz rengi: hikâye kadrosunda Türkiye dağılımı (çoğunluk koyu/açık kahve, bir kısmı ela-yeşil, mavi nadir);
  // oyuncu düzenleyicide her rengi seçebilir
  let goz = gozDokusu(p.gozRenk || '#4a2c18');
  if (!oyuncu) { const r = tohum('goz:' + anahtar)(); goz = r < 0.5 ? 'brown' : r < 0.76 ? 'brownlight' : r < 0.87 ? 'green' : r < 0.92 ? 'grey' : r < 0.96 ? 'bluegreen' : 'blue'; }
  deri.yasli = yas === 'yasli' ? 1 : yas === 'orta' ? 0.5 : 0;
  return { cins, olcek, morf, deri, katman, goz, parcalar, poz: POZ3D[p.poz] || 'serbest', tohum: anahtar || 'oyuncu', yas };
}
