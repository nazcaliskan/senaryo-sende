// Ses arşivi: ElevenLabs'e ödenmiş her kayıt (public/ses/<hikâye>/<kimlik>.mp3) başka satırlarda da kullanılır.
// Arşiv (scripts/ses_arsivi.json, scripts/ses-arsivi.mjs kurar) her kaydın sesini (voice_id), türünü (anlatıcı /
// karakter), metnini, süresini ve cümlelerinin dosya içindeki başlangıç-bitiş saniyesini tutar. Oyun, ses başına bir
// dizin indirir (public/ses/dizin/<a|k>_<voice_id>.json) ve satırı şöyle seslendirir:
//   1. satır düzeyi: aynı sesle, normalleştirilmiş metni satırın tamamıyla aynı bir kayıt varsa o dosya baştan sona,
//   2. cümle düzeyi: yoksa satırın HER cümlesi için aynı sesle aynı cümle aranır; hepsi bulunursa cümleler sırayla
//      (aralarında doğal kısa duraklamayla) çalınır. Tek bir cümle bile eksikse satır sessiz kalır (yarım seslendirme
//      kırık duyulur); kelime birleştirilmez, yalnızca bütün cümleler.
// Ses tutarlılığı: anlatıcı kaydı yalnızca anlatıcısı aynı voice_id olan hikâyelerde, karakter kaydı yalnızca aynı
// voice_id verilmiş karakterlerde kullanılır (anlatıcı ve karakter dizinleri ayrıdır).
// Bu dosya hem oyunda hem betiklerde (Node) çalışır; DOM kullanmaz.
import { ttsTemizle, cumleler } from './anlatici.js';

export const DIZIN_KLASOR = 'ses/dizin';
// Dizin anahtarı: anlatıcı 'a', karakter 'k' + voice_id. Özel ayarla (OZEL_AYAR, ör. fısıltı) üretilmiş karakter
// sesleri kendi anahtarındadır (başka karakterle paylaşılmaz).
export const sesAnahtari = (tur, ses, ozel) => (tur === 'a' ? 'a' : 'k') + '_' + ses + (ozel ? '~' + ozel : '');
export const OZEL_SES = { 'gece.ses': 'fisilti' };
export const YER_TUTUCU = /\{[a-zA-Z]+\}/;
const YT_GENEL = /\{[a-zA-Z]+\}/g, YT_IZ = 'qyertutucuq';

// Cümle anahtarı (eşleşme için normalleştirme): Türkçe küçük harf, â/î/û düz, kıvrık/düz tırnak ve kesme işareti,
// noktalama ve boşluk farkı yok sayılır. Cümle sonu sınıfı korunur: soru (?), ünlem (!) ve düz (. … ya da hiçbiri)
// farklı tonlamayla okunduğu için ayrı sayılır. Yer tutuculu ({ad}, {kh} …) cümle hiçbir kayda eşleşmez (null).
export function cumleAnahtari(c) {
  let s = String(c || '').normalize('NFC');
  if (YER_TUTUCU.test(s) || s.includes(YT_IZ)) return null;
  const son = /\?[^\p{L}\p{N}]*$/u.test(s) ? '?' : /![^\p{L}\p{N}]*$/u.test(s) ? '!' : '.';
  s = s.toLocaleLowerCase('tr-TR').replace(/[âàá]/g, 'a').replace(/[îìí]/g, 'i').replace(/[ûùú]/g, 'u')
    .replace(/[’'‘`´ʼ]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  return s ? s + son : null;
}
// Satırın konuşulan cümleleri (seslendirme betiğinin ElevenLabs'e gönderdiği metinle aynı temizlik: ttsTemizle, sonra
// cümlelere bölme; tırnak içindeki cümleler de ayrı cümledir). Yer tutucu cümlede iz bırakır, o cümlenin anahtarı null olur.
export function satirCumleleri(metin) {
  const t = ttsTemizle(String(metin || '').replace(YT_GENEL, ' ' + YT_IZ + ' '));
  return t ? cumleler(t).filter(c => /[\p{L}\p{N}]/u.test(c)) : [];
}
// Satır anahtarı: cümle anahtarlarının birleşimi (yer tutuculu satırda null).
export function satirAnahtar(metin) {
  const cs = satirCumleleri(metin).map(cumleAnahtari);
  return cs.length && cs.every(Boolean) ? cs.join(' / ') : null;
}

// Satır için çalma planı. dizin: { d: [dosya yolu, …], s: { satır anahtarı: dosya sırası }, c: { cümle anahtarı:
// [dosya sırası, baş, son] } }. Dönen: { tur: 'satir' | 'cumle', parcalar: [{ dosya, bas, son }] } ya da null.
// 'satir' planında parça bütün dosyadır (bas 0, son null).
export function planBul(dizin, metin) {
  if (!dizin || !metin) return null;
  const cs = satirCumleleri(metin); if (!cs.length) return null;
  const an = cs.map(cumleAnahtari); if (!an.every(Boolean)) return null;
  const s = dizin.s && dizin.s[an.join(' / ')];
  if (s !== undefined) return { tur: 'satir', parcalar: [{ dosya: dizin.d[s], bas: 0, son: null }] };
  const parcalar = [];
  for (const a of an) {
    const c = dizin.c && dizin.c[a]; if (!c) return null;   // bir cümle bile eksikse satır sessiz
    parcalar.push({ dosya: dizin.d[c[0]], bas: c[1], son: c[2] });
  }
  return { tur: 'cumle', parcalar };
}
// Cümle parçaları arasında bırakılan duraklama (sn): ElevenLabs okumasında cümle arası ~0,3-0,6 sn.
export const CUMLE_ARASI = 0.3;
// Planın süresi (sn, hız 1): parça süreleri + cümle araları. sureler: dosya -> süre (satır planı için).
export const planSuresi = (plan, sure = () => 0) => !plan ? 0 : plan.parcalar.reduce((t, p, i) =>
  t + (p.son === null ? sure(p.dosya) : p.son - p.bas) + (i ? CUMLE_ARASI : 0), 0);
