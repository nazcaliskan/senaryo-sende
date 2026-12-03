// Altyazı akışı: satırların ekranda kalma süresi, yazılma hızı ve 2D ağız hareketinin hızı.
// Satır, okunma süresi kadar (kelime sayısına göre) ekranda kalır, sonra kendiliğinden bir sonrakine geçer.
// hiz: 'yavas' | 'normal' | 'hizli' (Ayarlar > Altyazı hızı).
export const HIZLAR = [['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı']];
const H = {
  //        sn/kelime, taban sn, en az, en çok, yazma (harf/sn)
  yavas:  { kelime: 0.36, taban: 0.9, enAz: 1.7, enCok: 11, yaz: 75 },
  normal: { kelime: 0.27, taban: 0.6, enAz: 1.3, enCok: 8.5, yaz: 120 },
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
