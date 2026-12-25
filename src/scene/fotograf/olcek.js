// Bellek (Aralık 2026): karakter tuvalinin ve çözülmüş gövde görüntüsünün boyu ekranda gereken kadardır.
// Kaynak görüntüler 1472x2048 (çözülmüş 12 MB); iPhone'da piksel oranı 1-2 olan bir ekranda ya da masaüstünde karakter
// en yakın planda bile çoğu kez bunun yarısı boyda görünür. Tuval ve gövde bu boya küçültülür (createImageBitmap ile
// çözerken; bkz. sahne.js resimAl). Piksel oranı en çok 2 sayılır (boySec ile aynı kural); en yakın planda gereken boy
// kaynaktan büyükse kaynak olduğu gibi kullanılır (iPhone 13: 3x, yakın planda ~2100 px gerekir: değişmez).
// Saf işlevler (node testlerinde de kullanılır).

export const EN_COK_ORAN = 2;      // piksel oranı sınırı
export const ADIM = 64;            // boy bu adıma yukarı yuvarlanır (pencere biraz değişince yeniden çözülmesin)
export const PAY = 1.03;           // nefes animasyonu (%1,2) ve konuşanın %3 aydınlığı için pay

// ekranBoy: karakterin ekranda alabileceği en büyük boy (CSS px); w, h: kaynak görüntünün boyutu; dpr: piksel oranı.
// Dönen: { w, h, k } tuvalin boyutu (piksel) ve kaynağa oranı (k <= 1).
export function tuvalOlcu(ekranBoy, w, h, dpr) {
  w = Math.max(1, Math.round(w || 1)); h = Math.max(1, Math.round(h || 1));
  const oran = Math.min(EN_COK_ORAN, Math.max(1, +dpr || 1));
  const gerek = Math.ceil(Math.max(1, +ekranBoy || 0) * oran * PAY / ADIM) * ADIM;
  if (!(gerek < h)) return { w, h, k: 1 };
  const k = gerek / h;
  return { w: Math.max(1, Math.round(w * k)), h: gerek, k };
}

// Kaynak dikdörtgeni [x, y, w, h] (kaynak pikseli) -> tuvalde onu tamamen kaplayan tam piksel dikdörtgeni (k ölçeğinde,
// dışa yuvarlanır, tuvalin içinde kalır). Kısmi yeniden çizimde (baş bölgesi) silinen ve yeniden çizilen alan.
export function dikdortgenOlc(r, k, cw, ch) {
  const x0 = Math.max(0, Math.floor(r[0] * k)), y0 = Math.max(0, Math.floor(r[1] * k));
  const x1 = Math.min(cw, Math.ceil((r[0] + r[2]) * k)), y1 = Math.min(ch, Math.ceil((r[1] + r[3]) * k));
  return [x0, y0, Math.max(0, x1 - x0), Math.max(0, y1 - y0)];
}

// İfade şeridinin çözülmüş boyu: şerit kareleri (d: [[x, y, w, h], ...] baş, göz kırpma, yarım ağız, açık ağız) yan
// yana dizilidir; kaynak boyu genişlikler toplamı x en yüksek kare. Gövdeyle aynı oranda (k) küçültülür (karelerin
// kenarları saydam: küçültmede komşu kare sızmaz). k >= 1 ise [0, 0]: kaynak boyunda çözülür.
export function seritOlcu(d, k) {
  if (!d || !d.length || !(k < 1)) return [0, 0];
  const sw = d.reduce((a, r) => a + r[2], 0), sh = Math.max(...d.map(r => r[3]));
  return [Math.max(1, Math.round(sw * k)), Math.max(1, Math.round(sh * k))];
}

// Plakanın çözülmüş boyu: ekranı kaplayan ölçek (s0) x pay (Ken Burns, itme, açı, gezinti; ~1,5) x piksel oranı.
export function plakaOlcu(pw, ph, W, H, dpr, pay = 1.5) {
  const s0 = Math.max(W / pw, H / ph);
  return tuvalOlcu(ph * s0 * pay, pw, ph, dpr);
}

// Önbellek anahtarı: aynı adres farklı boylarda çözülebilir (ör. pencere döndürülünce)
export const resimAnahtari = (url, w, h) => (w && h ? url + '#' + w + 'x' + h : url);
