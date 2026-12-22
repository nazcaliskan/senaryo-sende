import { cumleler } from './cumle.js';
// Altyazı akışı: satırların ekranda kalma süresi, yazılma hızı ve 2D ağız hareketinin hızı.
// Satır, okunma süresi kadar (kelime sayısına göre) ekranda kalır, sonra kendiliğinden bir sonrakine geçer.
// hiz: 'yavas' | 'normal' | 'hizli' (Ayarlar > Altyazı hızı).
export const HIZLAR = [['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı']];
const H = {
  //        sn/kelime, taban sn, en az, en çok, yazma (harf/sn)
  yavas:  { kelime: 0.36, taban: 0.9, enAz: 1.7, enCok: 11, yaz: 75 },
  normal: { kelime: 0.25, taban: 0.5, enAz: 1.2, enCok: 8, yaz: 130 },   // (Aralık 2026) biraz daha çevik: "basıyorsun" bildirimi
  hizli:  { kelime: 0.2, taban: 0.4, enAz: 1.0, enCok: 6.5, yaz: 180 }
};
export const hizAyari = hiz => H[hiz] || H.normal;
export const kelimeSayisi = t => (String(t || '').trim().match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?/gu) || []).length;

// Satırın ekranda kalacağı süre (sn), satırın başından itibaren.
export function okumaSuresi(metin, hiz) {
  const h = hizAyari(hiz), n = kelimeSayisi(metin);
  // üç nokta ve soru gibi duraklamalar okumaya biraz zaman ekler
  const dur = (String(metin || '').match(/…|\.\.\.|[?!]/g) || []).length * 0.12;
  return Math.min(h.enCok, Math.max(h.enAz, h.taban + n * h.kelime + dur));
}
// Daktilo hızı (harf/sn): altyazı hızlı belirsin.
export const yazmaHizi = hiz => hizAyari(hiz).yaz;
// Konuşan 2D karakterin ağız hareketi doğal konuşma hızında (≈14 harf/sn) ilerler, ama satır süresinin
// sonuna yetişecek kadar hızlanır (sözünü bitirmeden satır değişmesin).
export const konusmaHizi = (metin, hiz) => Math.max(14, String(metin || '').length / (okumaSuresi(metin, hiz) * 0.85));

// ---------------------------------------------------------------- altyazı parçaları ("dizi gibi")
// Uzun satır ekranda tek seferde değil, gerçek altyazı gibi parça parça (cümle ya da cümle grubu, telefonda en çok ~2
// satır) belirir. Satırın toplam süresi aynı kalır; parçalara uzunlukları oranında bölünür. Ses dosyası çalıyorsa
// parça, sesin ilerleyişine göre değişir. Dokunuş sonraki parçaya geçer.
export const PARCA_UZUN = 82, PARCA_KISA = 30;
export function altyaziParcalari(metin) {
  const t = String(metin || '');
  const C = cumleler(t);
  if (C.length <= 1 || t.length <= PARCA_UZUN) return [{ t, bas: 0, son: t.length }];
  // cümleleri birleştir: kısa parça bir sonrakiyle; toplam en çok PARCA_UZUN
  const gruplar = [];
  for (const c of C) {
    const g = gruplar[gruplar.length - 1];
    if (g && (g.length < PARCA_KISA || (g + ' ' + c).length <= PARCA_UZUN * 0.8)) gruplar[gruplar.length - 1] = g + ' ' + c;
    else gruplar.push(c);
  }
  // son parça çok kısaysa öncekine katılır
  if (gruplar.length > 1 && gruplar[gruplar.length - 1].length < 14 && (gruplar[gruplar.length - 2] + gruplar[gruplar.length - 1]).length <= PARCA_UZUN * 1.25) gruplar.splice(-2, 2, gruplar[gruplar.length - 2] + ' ' + gruplar[gruplar.length - 1]);
  const out = []; let k = 0;
  for (const g of gruplar) {
    const ilk = g.split(' ')[0], bas = Math.max(k, t.indexOf(ilk, k));
    const son = Math.min(t.length, bas + g.length);
    out.push({ t: t.slice(bas, son).trim(), bas, son }); k = son;
  }
  out[out.length - 1].son = t.length;
  return out;
}
// Parçaların bitiş zamanları (satırın başından sn): toplam süre uzunluk oranında bölünür; parça başına en az enAz.
export function parcaZamanlari(parcalar, toplam, enAz = 1.15) {
  const L = parcalar.reduce((a, p) => a + Math.max(8, p.t.length), 0);
  let t = 0; const out = [];
  for (const p of parcalar) { t += Math.max(enAz, toplam * Math.max(8, p.t.length) / L); out.push(t); }
  return out;
}
