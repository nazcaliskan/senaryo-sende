// İfadeler ve satır metninden ifade tahmini.
// kas: [iç uç yukarı, dış uç yukarı, genel kalkma]  goz: göz açıklığı  alt: alt kapağın kalkması (gülüşte göz kısılır)
// agiz: { c: köşelerin kalkması (eksi: düşer), a: ağız açıklığı, g: genişlik çarpanı, o: yuvarlak (şaşkın), sik: sıkılmış dudak, dalga: titrek çizgi }
export const IFADELER = {
  notr:     { ad: 'Nötr', kas: [0, 0, 0], goz: 1, alt: 0.05, agiz: { c: 1.2, a: 0, g: 1 }, allik: 0 },
  gulumse:  { ad: 'Gülümseme', kas: [0.5, 1.5, 1], goz: 0.9, alt: 0.4, agiz: { c: 4.2, a: 1.6, g: 1.1, dis: 1 }, allik: 0.12 },
  kahkaha:  { ad: 'Kahkaha', kas: [1, 3, 3], goz: 0, mutlu: true, alt: 0.7, agiz: { c: 5.5, a: 14, g: 1.2 }, allik: 0.3 },
  uzgun:    { ad: 'Üzgün', kas: [6, -3, 0], goz: 0.78, uzgun: 1, alt: 0.1, agiz: { c: -3.4, a: 0, g: 0.9 }, allik: 0.08, bak: [0, 0.6] },
  kizgin:   { ad: 'Kızgın', kas: [-6.5, 2.5, -2], goz: 0.86, kizgin: 1, alt: 0.25, agiz: { c: -2.2, a: 0, g: 0.92, sik: 1 }, allik: 0.05 },
  saskin:   { ad: 'Şaşkın', kas: [6, 5, 6], goz: 1.28, alt: 0, agiz: { c: 0, a: 8, g: 0.56, o: 1 }, allik: 0 },
  endiseli: { ad: 'Endişeli', kas: [6, -1.5, 2.5], goz: 1.06, uzgun: 0.4, alt: 0.05, agiz: { c: -1.6, a: 0, g: 0.86, dalga: 1 }, allik: 0, bak: [0.4, 0] },
  utangac:  { ad: 'Utangaç', kas: [3.5, -0.5, 0.5], goz: 0.82, alt: 0.35, agiz: { c: 2.6, a: 0, g: 0.82 }, allik: 0.75, bak: [-0.6, 0.7] }
};
export const IFADE_ADLARI = Object.keys(IFADELER);

const kucuk = t => t.toLocaleLowerCase('tr-TR');
// Kural sırası önemlidir: ilk tutan kazanır.
const KURALLAR = [
  ['kahkaha', /kahkaha|hahaha|ha ha|haha|kıkır|gülmekten|katıla katıla|güldü de|gülüştü/],
  ['uzgun', /ağla|gözyaş|hıçkır|göz(ler)?i doldu|yutkun|üzgün|üzül|kederl|yazık|maalesef|keşke|özür dilerim|affet|yas |vefat|öldü|kaybettik|boynu bük/],
  ['kizgin', /bağır|kükre|öfke|sinirl|kızgın|hiddet|defol|yeter artık|yeter!|nasıl cüret|cüret|alçak|rezil|şerefsiz|hain|haddini|sus!|kes sesini|dişlerini sık|yumruğ|masaya vur|tehdit/],
  ['saskin', /şaşkın|şaşır|irkil|donakal|ne\?!|ne!|nasıl yani|olamaz|aman allah|aman tanrım|vay be|vay canına|inanamıyorum|yok artık|hayret|ciddi misin|sahi mi|gerçekten mi\?|\?!/],
  ['utangac', /utan|kızar|mahcup|yanakları|bakışlarını kaçır|gözlerini kaçır|sıkıl|çekinerek|kekele/],
  ['endiseli', /endişe|korku|kork|tedirgin|ürk|titre|gergin|kaygı|telaş|acaba|ya .*\?|başımız belada|tehlike|dikkat et|sakın/],
  ['gulumse', /gülüms|güldü|gülüyor|gülerek|tebessüm|sırıt|göz kırp|harika|süper|şahane|bayıldım|teşekkür|sağ ol|hoş geldin|canım|tatlım|aferin|tebrik|müjde|ne güzel|çok güzel|sevindim|mutlu/]
];
// Ruh hâline göre varsayılan (satırda ipucu yoksa)
const MOOD_IFADE = { gergin: 'endiseli', yangin: 'endiseli', hastane: 'endiseli', gece: 'notr', yagmur: 'notr', safak: 'notr', kafe: 'gulumse', disko: 'gulumse', sihir: 'saskin', bahce: 'gulumse', ev: 'gulumse' };

// Satırdan ifade tahmini. Metinde ipucu yoksa: ruh hâli ya da (ünlem/soru) noktalamaya bakılır.
export function ifadeTahmin(metin, mood, onceki) {
  const t = kucuk(metin || '');
  for (const [ad, re] of KURALLAR) if (re.test(t)) return ad;
  if (/\?!|!\?/.test(t)) return 'saskin';
  const unlem = (t.match(/!/g) || []).length;
  if (unlem >= 2) return mood === 'gergin' ? 'kizgin' : 'saskin';
  if (mood && MOOD_IFADE[mood]) {
    const m = MOOD_IFADE[mood];
    if (unlem && m === 'endiseli') return 'kizgin';
    return m;
  }
  if (unlem) return 'gulumse';
  if (/\?\s*$/.test(t)) return onceki === 'gulumse' ? 'gulumse' : 'notr';
  return 'notr';
}

// Anlatıcı satırında adı geçen karakterlerin ifadesi (ör. "Kenan gülümsüyor.")
export function anlaticiIfade(metin, adlar) {
  const t = kucuk(metin || ''), sonuc = {};
  for (const [k, ad] of Object.entries(adlar)) {
    const ilk = kucuk(String(ad).split(/\s+/).filter(w => !/^(av\.|dr\.|komiser|kaptan|hanım|bey|teyze|amca|usta|reis|abla)$/i.test(w))[0] || ad);
    if (ilk.length < 3) continue;
    const i = t.indexOf(ilk); if (i < 0) continue;
    const parca = t.slice(i, i + 90).split(/[.;]/)[0];
    for (const [ad2, re] of KURALLAR) if (re.test(parca)) { sonuc[k] = ad2; break; }
  }
  return sonuc;
}
