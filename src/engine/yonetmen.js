// Yönetmen: her altyazı satırı için bir çekim seçer (fotogerçekçi sahnede kamera; src/scene/fotograf/sahne.js uygular).
// Saf kurallar (node testlerinde de çalışır); rastgelelik yok: aynı satır her oynanışta aynı çekimi alır.
// Dizi kuralı: karakterler çoğu an kadrajda kalır. Boş mekân (ara plan) yalnızca sahnede kimse yokken ya da satır baştan
// sona salt mekân betimiyken (art arda iki kez değil); mekâna giriş ayrıca kuruluş planıyla açılır (dialog.js).
//   yakin  konuşan orta-yakın planda (varsayılan konuşma)
//   tepki  anlatıcı sahnedeki bir karakterden söz ediyor: o karakter yakın planda, ağzı oynamaz (tepki çekimi)
//   iki    ikili çekim: iki karakter (anlatının andığı iki kişi ya da son konuşan ikisi) kadrajın ortasında, diğerleri kenarda
//   orta   anlatıcı kimseyi anmıyor: son konuşan orta planda (dinliyor, ağzı oynamaz)
//   genis  grup çekimi: herkes görünür
//   ara    ara plan (B-roll): kamera mekânda gezinir, karakterler kadrajda değil
// Kimseyi anmayan anlatıcı satırlarında grup / orta / ikili sırayla döner (aynı çekim art arda gelmez).
// kesme: konuşan değişince çoğu kez yumuşak kayma yerine sert kesme (karşı çekim), kadraj boyu da değişir.
import { N } from '../stories/_ortak.js';
import { cumleler, saltBetim } from './cumle.js';

export function ozet(t) { let h = 2166136261; for (const ch of String(t || '')) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

// satir: [konuşan, metin]; o: { sahnede: [anahtar], adlar: { anahtar: 'küçük harf ad' }, onceki: { tur, odak } | null,
//   anlatiSayac: art arda kaçıncı anlatıcı satırı (0'dan), ilk: düğümün ilk satırı mı,
//   sonKonusanlar: sahnede en son konuşanlar, en yenisi başta }
export function cekimSec(satir, o = {}) {
  const [k, metin] = satir, sahnede = o.sahnede || [], adlar = o.adlar || {}, onceki = o.onceki || null;
  const h = ozet(metin);
  if (k !== N) {
    if (!sahnede.includes(k)) return { tur: 'genis', odak: null, kesme: false };
    const degisti = !!onceki && onceki.odak !== k;
    // karşı çekim: konuşan değişince 3'te 2 sert kesme; aynı kişi sürdürüyorsa arada bir açı değişir (yine kesme);
    // kadraj boyu (yakın / orta) satırdan satıra değişebilir
    return { tur: 'yakin', odak: k, kesme: degisti ? h % 3 !== 0 : !!onceki && h % 4 === 1, boy: h % 4 === 0 ? 'orta' : 'yakin' };
  }
  if (!sahnede.length) return { tur: 'ara', odak: null, kesme: false };
  const kucuk = String(metin || '').toLocaleLowerCase('tr');
  // adlar[x]: ad ya da adlar listesi (hitap: "annen", "babaannen"); metindeki ilk geçiş sırasıyla
  const yer = x => Math.min(...[].concat(adlar[x] || []).filter(Boolean).map(a => { const i = kucuk.indexOf(a); return i < 0 ? Infinity : i; }), Infinity);
  const anilan = sahnede.filter(x => yer(x) < Infinity).sort((a, b) => yer(a) - yer(b));
  const kes = odak => !!onceki && !!onceki.odak && onceki.odak !== odak && h % 2 === 0;
  if (anilan.length === 1) return { tur: 'tepki', odak: anilan[0], kesme: kes(anilan[0]) };
  if (anilan.length >= 2) return { tur: 'iki', odak: anilan[0], ikinci: anilan[1], kesme: false };
  // salt betim (her cümlesi mekân/ışık/ses): kamera mekânda gezinir; düğümün ilk satırında ve art arda değil
  const C = cumleler(metin), A = Object.values(adlar).flat();
  if (!o.ilk && C.length > 0 && C.every(c => saltBetim(c, A)) && !(onceki && onceki.tur === 'ara'))
    return { tur: 'ara', odak: null, kesme: false };
  // kimseyi anmayan anlatı: karakterler kadrajda kalır; grup, son konuşanın orta planı, ikili çekim sırayla
  const son = (o.sonKonusanlar || []).filter(x => sahnede.includes(x));
  const S = [];
  if (sahnede.length >= 2) S.push({ tur: 'genis', odak: null, kesme: false });
  if (son.length) S.push({ tur: 'orta', odak: son[0], boy: 'orta', kesme: kes(son[0]) });
  else if (sahnede.length === 1) S.push({ tur: 'orta', odak: sahnede[0], boy: 'orta', kesme: false });
  if (sahnede.length >= 3 && son.length >= 2) S.push({ tur: 'iki', odak: son[0], ikinci: son[1], kesme: false });
  if (sahnede.length === 1) S.push({ tur: 'genis', odak: null, kesme: false });
  const ayni = c => !!onceki && onceki.tur === c.tur && (onceki.odak || null) === (c.odak || null);
  let i = ((o.anlatiSayac || 0) + h) % S.length;
  for (let j = 0; j < S.length && ayni(S[i]); j++) i = (i + 1) % S.length;
  return S[i];
}

// Mekâna girişteki ara yazı (alt üçte bir): düğümün ilk anlatıcı cümlesi bir zaman bildiriyorsa ("Saat dört yirmi.",
// "Sabah sekiz.", "Ertesi gün.") o cümle; yoksa boş.
const ZAMAN = /^(?:saat|sabah|öğle|öğlen|akşam|gece|gece yarısı|ertesi|pazartesi|salı|çarşamba|perşembe|cuma|cumartesi|pazar|şafak|gün|iki gün|üç gün|bir hafta|on dakika|yarım saat|bir saat|aynı gece|aynı gün|o gece|o akşam)(?![\p{L}])/iu;
export function zamanYazisi(satirlar) {
  const l = (satirlar || []).find(x => x[0] === N); if (!l) return '';
  const c = cumleler(l[1])[0] || '';
  if (!ZAMAN.test(c) || c.length > 34 || /[“"?]/.test(c)) return '';
  return c.replace(/[.…]+$/, '');
}

// Karakterin anahtarından hitap ("anne" -> "annen"): anlatıcı ikinci tekil şahısla anlatır.
const HITAP = { anne: 'annen', baba: 'baban', abla: 'ablan', abi: 'ağabeyin', agabey: 'ağabeyin', dede: 'deden', nine: 'ninen',
  babaanne: 'babaannen', anneanne: 'anneannen', teyze: 'teyzen', dayi: 'dayın', amca: 'amcan', hala: 'halan', kardes: 'kardeşin' };
// Ad bir meslek/unvanla başlıyorsa ("Kuyumcu Saffet", "Komiser Yardımcısı Tolga", "Av. Perihan Sayar") asıl ad da eklenir:
// anlatıcı çoğu kez yalnızca adı yazar ("Saffet konuşurken…"). Sondaki unvanlar (Bey, Hanım, Usta…) ad sayılmaz.
const MESLEK = new Set(['komiser', 'başkomiser', 'krupiye', 'amir', 'muhtar', 'zabıta', 'çırak', 'yönetici', 'müteahhit', 'uşak', 'savcı',
  'arabulucu', 'kaptan', 'eksper', 'tapu', 'müdür', 'bereli', 'noter', 'komşu', 'mimar', 'nikâh', 'avukat', 'belediye', 'pire', 'baban',
  'annen', 'memuru', 'yardımcısı']);
const UNVAN = new Set(['hanım', 'bey', 'kalfa', 'efendi', 'hala', 'amca', 'dayı', 'teyze', 'abi', 'abla', 'usta', 'hoca', 'reis', 'baba',
  'memuru', 'yardımcısı']);
export function karakterAdlari(anahtar, ad) {
  const L = [], K = String(ad || '').split(/\s+/).filter(x => x && !x.includes('.')).map(x => x.toLocaleLowerCase('tr'));
  const ilk = K[0] || '';
  if (ilk.length >= 3) L.push(ilk);
  if (MESLEK.has(ilk) || /[cç][ıiuü]$/.test(ilk)) {
    const asil = K.slice(1).find(x => x.length >= 3 && !UNVAN.has(x) && !MESLEK.has(x));
    if (asil) L.push(asil);
  }
  if (HITAP[anahtar] && !L.includes(HITAP[anahtar])) L.push(HITAP[anahtar]);
  return L;
}
