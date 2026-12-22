// Araya girme ("sen aralarda bir şey diyebil"): büyük kararların dışında, konuşma akarken birkaç saniyeliğine 2-3 kısa
// tepki çipi belirir ("Hahaha!", "Sakin ol.", "(göz devir)"). Akış durmaz; dokunulmazsa çipler kendiliğinden kaybolur
// (varsayılan: susmak, etkisi yok). Seçilen tepki konuşanın yüz ifadesini değiştirir; aynı karaktere art arda sıcak ya
// da soğuk iki tepki, o karakterin güven/ilişki ölçerini bir puan oynatır (bölümde karakter başına en çok bir kez).
// Tepkiler oyuncunun ne söylediğini değil, tavrını taşır: hikâyedeki hiçbir bilgiyle çelişmez.
// Yazar isterse düğüme elle de koyabilir: tepki: [{ satir: 2, secenekler: [{ t, y: 1|0|-1, ifade?, cevap? }] }]
// (satir: düğümün koşulları süzülmüş satırları içindeki sıra; cevap: seçilince konuşanın kısa karşılığı).
import { N } from '../stories/_ortak.js';
import { ifadeTahmin } from '../karakter2d/ifade.js';
import { ozet } from './yonetmen.js';

// [sıcak, nötr, soğuk] — kısa (telefonda tek satır), cinsiyetsiz, gündelik
export const TEPKILER = {
  soru: [['Hı hı.', 'Bilmem ki…', 'Sana ne?'], ['Tabii ki.', 'Emin değilim.', 'Pas.'], ['Aynen.', 'Hmm…', 'Boş ver.'], ['Olur.', 'Düşüneyim.', 'Yok artık.']],
  neseli: [['Hahaha!', '(gülümse)', 'Hiç komik değil.'], ['Gülmekten öldüm.', 'Heh.', 'Espri mi bu?'], ['Sen bir tanesin.', '(göz kırp)', 'Gülmedim.']],
  ofkeli: [['Haklısın.', 'Tamam, tamam.', 'Bağırma!'], ['Ben de kızardım.', 'Sakin ol.', 'Abartma.'], ['Yanındayım.', '(sus)', 'Bana mı kızıyorsun?']],
  uzgun: [['Geçecek.', 'Of…', '(omuz silk)'], ['Yanındayım.', 'Anlıyorum.', 'Abartıyorsun.'], ['Gel buraya.', '(sessizce dinle)', 'Hep aynı hikâye.']],
  saskin: [['Değil mi!', 'Vay be.', 'Bana ne.'], ['İnanılmaz.', 'Hmm.', 'Şaşırmadım.']],
  heyecan: [['Harika!', 'Yavaş ol.', 'Ne heyecan…'], ['İşte bu!', 'Bakalım.', 'Abartma.']],
  genel: [['(başını salla)', '(sessizce dinle)', '(göz devir)'], ['(gözlerine bak)', '(dinle)', '(iç çek)']]
};
// Seçilen tepkiye konuşanın yüz ifadesi: [sıcak, nötr, soğuk]
const IFADE = { soru: ['gulumse', null, 'saskin'], neseli: ['kahkaha', 'gulumse', 'utangac'], ofkeli: ['notr', null, 'kizgin'], uzgun: ['gulumse', null, 'uzgun'],
  saskin: ['gulumse', null, 'kizgin'], heyecan: ['kahkaha', null, 'uzgun'], genel: ['notr', null, 'saskin'] };

// Satırın tonu (konuşanın ifadesinden ve noktalamadan); tepki uygun değilse null.
export function tepkiTuru(metin, mood) {
  const t = String(metin || '').trim(); if (t.length < 12) return null;
  const f = ifadeTahmin(t, null, 'notr'), soru = /\?\s*[”"]?$/.test(t), unlem = /![”"]?$/.test(t);
  if (f === 'kahkaha') return 'neseli';
  if (f === 'kizgin') return 'ofkeli';
  if (f === 'uzgun' || f === 'endiseli') return 'uzgun';
  if (soru) return 'soru';
  if (f === 'saskin') return 'saskin';
  if (unlem) return 'heyecan';
  if (f === 'gulumse') return 'neseli';
  // anahtar sözcük yoksa sahnenin havası: gerginlikte üzgün/endişeli tepkiler
  const m = mood ? ifadeTahmin(t, mood, 'notr') : 'notr';
  if (m === 'endiseli' || m === 'uzgun') return 'uzgun';
  if (m === 'kizgin') return 'ofkeli';
  return 'genel';
}

export const TEPKI_ARALIK = 5;       // iki tepki arasında en az bu kadar satır
export const TEPKI_SURE = 4.2;       // çiplerin ekranda kalma süresi (sn)

// Bu satırda tepki çipi çıksın mı? o: { aralik: son tepkiden beri satır sayısı, dugumde: bu düğümde çıkan tepki sayısı,
//   i: satırın düğümdeki sırası, n: düğümün satır sayısı, sahnede: konuşan sahnede mi, tel: telefon düğümü mü, mood }
// Dönüş: null | { tur, k, secenekler: [{ t, y, ifade }] }
export function tepkiSec(satir, o = {}) {
  const [k, metin] = satir;
  if (k === N || o.tel || !o.sahnede) return null;
  if ((o.aralik ?? 99) < TEPKI_ARALIK || (o.dugumde || 0) >= 2) return null;
  if (o.i === 0 || o.i >= (o.n || 0) - 1) return null;       // düğümün ilk ve son satırı (karar/geçiş öncesi) değil
  const tur = tepkiTuru(metin, o.mood); if (!tur) return null;
  const h = ozet(k + '|' + metin);
  if (tur === 'genel' && h % 3 !== 0) return null;            // düz cümlede seyrek
  const L = TEPKILER[tur], set = L[h % L.length], ifd = IFADE[tur];
  return { tur, k, secenekler: set.map((t, j) => ({ t, y: j === 0 ? 1 : j === 1 ? 0 : -1, ifade: ifd[j] })) };
}

// Yazarın düğüme koyduğu tepki (varsa): bu satır için
export function yazarTepkisi(dugum, i, k) {
  const L = dugum && dugum.tepki; if (!Array.isArray(L)) return null;
  const x = L.find(t => t && t.satir === i); if (!x || !Array.isArray(x.secenekler)) return null;
  return { tur: 'yazar', k, secenekler: x.secenekler.map(s => ({ t: s.t, y: s.y || 0, ifade: s.ifade || null, cevap: s.cevap || null, guven: s.guven || null })) };
}

// Tepkinin ilişkiye etkisi: puan { k: toplam }, etkilenen Set(k); g: güven nesnesi. Dönen: değişim (+1/-1) ya da 0.
export function tepkiEtkisi(k, y, puan, etkilenen, g) {
  if (!y || !(k in g)) return 0;
  puan[k] = (puan[k] || 0) + y;
  if (Math.abs(puan[k]) < 2 || etkilenen.has(k)) return 0;
  const yon = Math.sign(puan[k]), yeni = Math.max(0, Math.min(5, g[k] + yon));
  puan[k] = 0; etkilenen.add(k);
  if (yeni === g[k]) return 0;
  g[k] = yeni; return yon;
}
