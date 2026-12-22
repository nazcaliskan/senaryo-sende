// Yönetmen: her altyazı satırı için bir çekim seçer (fotogerçekçi sahnede kamera; src/scene/fotograf/sahne.js uygular).
// Saf kurallar (node testlerinde de çalışır); rastgelelik yok: aynı satır her oynanışta aynı çekimi alır.
//   yakin  konuşan orta-yakın planda (varsayılan konuşma)
//   tepki  anlatıcı sahnedeki bir karakterden söz ediyor: o karakter yakın planda, ağzı oynamaz (tepki çekimi)
//   genis  anlatıcı, kimse öne çıkmaz: geniş plan, herkes görünür
//   ara    ara plan (B-roll): kamera mekânda gezinir, karakterler kadrajda değil (salt betim, sahnede kimse yoksa ya da
//          art arda anlatıcı satırında arada bir)
// kesme: konuşan değişince çoğu kez yumuşak kayma yerine sert kesme (karşı çekim), kadraj boyu da değişir.
import { N } from '../stories/_ortak.js';
import { cumleler, saltBetim, cumlePuani } from './cumle.js';

export function ozet(t) { let h = 2166136261; for (const ch of String(t || '')) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

// satir: [konuşan, metin]; o: { sahnede: [anahtar], adlar: { anahtar: 'küçük harf ad' }, onceki: { tur, odak } | null,
//   anlatiSayac: art arda kaçıncı anlatıcı satırı (0'dan), ilk: düğümün ilk satırı mı }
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
  const kucuk = String(metin || '').toLocaleLowerCase('tr');
  // adlar[x]: ad ya da adlar listesi (hitap: "annen", "babaannen")
  const anilan = sahnede.filter(x => adlar[x] && [].concat(adlar[x]).some(a => a && kucuk.includes(a)));
  if (!sahnede.length) return { tur: 'ara', odak: null, kesme: false };
  if (anilan.length === 1) return { tur: 'tepki', odak: anilan[0], kesme: !!onceki && onceki.odak !== anilan[0] && h % 2 === 0 };
  const C = cumleler(metin), A = Object.values(adlar).flat(), betim = C.length > 0 && saltBetim(C[0], A);
  // ara plan: betimle açılan anlatı ya da art arda üçüncü anlatıcı satırı (sahne boşluğu: kamera mekânda gezinir);
  // oyuncunun ya da birinin eylemini anlatan satırda değil (karakterler kadrajda kalsın)
  const eylemsiz = C.length > 0 && C.every(c => cumlePuani(c, 1, A) < 2);
  if (!o.ilk && (betim || ((o.anlatiSayac || 0) >= 2 && eylemsiz)) && h % 2 === 0) return { tur: 'ara', odak: null, kesme: false };
  return { tur: 'genis', odak: null, kesme: false };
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
export function karakterAdlari(anahtar, ad) {
  const L = [], ilk = String(ad || '').split(/\s+/)[0].toLocaleLowerCase('tr');
  if (ilk.length >= 3) L.push(ilk);
  if (HITAP[anahtar] && !L.includes(HITAP[anahtar])) L.push(HITAP[anahtar]);
  return L;
}
