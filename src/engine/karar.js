// Büyük kararlar ("bunu hatırlayacak") ve hikâye sonundaki "Senin hikâyen" ekranının verisi.
// DOM'dan bağımsız; motor (dialog.js), arayüz (ui/end.js, ui/bolum.js) ve testler kullanır.
//
// Yazım: seçeneğe `buyuk: 'Deniz bunu unutmayacak.'` yazılır ve kararı kalıcı kılan bir bayrak (`set`) konur.
// Seçilince ekranda bir bildirim çıkar; karar, verilen kararlar listesine (S.k) ek alanlarla kaydedilir:
//   { t, not, o, buyuk, soru?, dugum, ei, hikaye }
// Sezonlu hikâyelerde bu liste bölüm bitince kayıtta `kararlar[ei]` altında durur (engine/sezon.js), kısa hikâyelerde
// kaldığın yer kaydında `k` alanındadır. Eski kayıtlarda bu alanlar yoktur: büyük karar yok sayılır.
// Son düğümü (ya da hikâyenin `sonlar` sözlüğündeki son) isteğe bağlı `ipucu` taşır: kilitli sonun altında görünen,
// oraya ne tür bir kararın götürdüğünü sezdiren bir cümle.
import { normChoice } from './graph.js';
import { episodesOf, allEnds, isSeason, playable } from './episodes.js';

export const buyukMu = c => !!c && typeof c.buyuk === 'string' && c.buyuk.trim() !== '';

// Karar düğümünün sorusu: ekranda görünen son satır soru işaretiyle bitiyorsa o (en çok ~140 harf).
export function soruOf(satirlar) {
  const l = satirlar && satirlar[satirlar.length - 1], t = l && typeof l[1] === 'string' ? l[1].trim() : '';
  if (!/\?[”"’']?$/.test(t)) return '';
  return t.length > 140 ? t.slice(0, 136).replace(/\s+\S*$/, '') + '…' : t;
}

// S.k'ye eklenecek kayıt. metin: ekranda görünen seçenek metni; fmt: {ad} gibi yer tutucuları dolduran işlev.
export function kararKaydi({ c, metin, agirlik = 0, oyun = null, w = null, ei = 0, dugum = null, soru = '', fmt = x => x }) {
  const k = { t: metin, not: c.toast || '', o: agirlik };
  if (oyun) k.oyun = oyun;
  if (buyukMu(c)) {
    k.buyuk = fmt(c.buyuk.trim()); k.ei = ei;
    if (w) k.hikaye = w.id;
    if (dugum) k.dugum = dugum;
    if (soru) k.soru = fmt(soru);
  }
  return k;
}

// Oyuncunun bu hikâyedeki büyük kararları, bölüm sırasıyla: [{ ei, no, bolum, t, buyuk, soru }]
// kayit: saves[w.id] (sezonlu: kararlar { ei: [...] }; kısa: k), simdiki: oynanan bölümün kararları (S.k), simdikiEi: S.ei.
export function hikayeKararlari(w, kayit, simdiki = null, simdikiEi = 0) {
  const eps = episodesOf(w), byEi = {};
  if (isSeason(w) && kayit && kayit.kararlar) for (const ei in kayit.kararlar) byEi[+ei] = kayit.kararlar[ei];
  else if (!isSeason(w) && kayit && Array.isArray(kayit.k)) byEi[0] = kayit.k;
  if (Array.isArray(simdiki)) byEi[simdikiEi] = simdiki;
  const out = [];
  for (const ei of Object.keys(byEi).map(Number).sort((a, b) => a - b)) {
    const ep = eps[ei];
    for (const k of byEi[ei] || []) if (k && typeof k.buyuk === 'string' && k.buyuk)
      out.push({ ei, no: ep ? ep.no : ei + 1, bolum: ep ? ep.ad : '', t: k.t, buyuk: k.buyuk, soru: k.soru || '' });
  }
  return out;
}

// Yazarın ipucu yazmadığı kilitli sonlar için türüne göre belirsiz bir ipucu.
export const TUR_IPUCU = {
  klasik: 'Doğru bildiğin yoldan şaşmazsan açılıyor.',
  karanlik: 'Birine sırtını dönersen açılıyor.',
  sapma: 'Kimsenin beklemediği bir şey yaparsan açılıyor.',
  komik: 'İşleri fazla ciddiye almazsan açılıyor.',
  buruk: 'Bir şeyden vazgeçmeyi göze alırsan açılıyor.'
};
export const sonIpucu = (w, e) => {
  const n = e.node || {}, s = w.sonlar && w.sonlar[e.id];
  const t = n.ipucu || (s && s.ipucu) || '';
  return typeof t === 'string' && t.trim() ? t.trim() : (TUR_IPUCU[n.end] || TUR_IPUCU.klasik);
};

// Son ekranının verisi. bulunan: oyuncunun bulduğu son anahtarları, key: şimdi ulaşılan son.
// Dönen: { sonlar: [{ key, ad, end, odul, bulundu, bu, ipucu }], bulunan, toplam, yuzde }
export function sonEkrani(w, bulunan, key) {
  const has = new Set(bulunan || []), all = allEnds(w);
  const sonlar = all.map(e => {
    const bulundu = has.has(e.key) || e.key === key;
    return { key: e.key, ad: e.node.ad || 'Son', end: e.node.end || 'klasik', odul: e.node.odul || null, bulundu, bu: e.key === key, ipucu: bulundu ? '' : sonIpucu(w, e) };
  });
  const got = sonlar.filter(s => s.bulundu).length, toplam = sonlar.length;
  return { sonlar, bulunan: got, toplam, yuzde: toplam ? Math.round(got / toplam * 100) : 0 };
}

// ------------------------------------------------------------------ doğrulama (testler)

// Biçim hataları: buyuk boş olmayan bir metin olmalı ve kararı kalıcı kılan bir bayrak (set) koymalı.
export function buyukHatalari(w) {
  const hatalar = [];
  for (const ep of episodesOf(w)) if (ep.nodes) for (const id in ep.nodes) for (const c0 of ep.nodes[id].choices || []) {
    const c = normChoice(c0); if (!('buyuk' in c)) continue;
    const yer = `${w.id} / ${ep.no}. bölüm / ${id}`;
    if (typeof c.buyuk !== 'string' || !c.buyuk.trim()) hatalar.push(`${yer}: buyuk boş olmayan bir metin olmalı`);
    if (![].concat(c.set || []).filter(f => typeof f === 'string' && f).length) hatalar.push(`${yer}: buyuk seçeneğinin kalıcı bayrağı (set) yok: "${String(c.t).slice(0, 40)}"`);
  }
  return hatalar;
}
// Bölüm başına büyük karar düğümü sayısı (en az bir seçeneği buyuk olan düğüm): [{ ei, no, sayi }]
export function buyukSayim(w) {
  return episodesOf(w).filter(playable).map(ep => ({ ei: ep.ei, no: ep.no,
    sayi: Object.values(ep.nodes).filter(n => (n.choices || []).some(c => buyukMu(normChoice(c)))).length }));
}
export const buyukKullaniyor = w => buyukSayim(w).some(x => x.sayi > 0);
