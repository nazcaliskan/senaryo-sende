// Siyah ekran güvenlik ağı: saf mantık (DOM ve WebGL'e dokunmaz; node testleriyle sınanır, bkz. test/siyah.test.js).
//
// Kök neden (Aralık 2026): sahne post.js'te MSAA'lı yarım kayan noktalı (RGBA16F) bir hedefe çizilir. Bazı telefon
// GPU'ları (EXT_color_buffer_float/half_float yok ya da RGBA16F için istenen MSAA örnek sayısı desteklenmiyor) bu hedefi
// kuramaz; çerçeve tamponu "incomplete" kalır, sahne hiç çizilmez ve son geçiş ekrana opak siyah basar. Hata sessizdir
// (three.js çerçeve tamponu durumunu denetlemez). Bu modül: hedefin cihazın desteklediği biçimle seçilmesi, çizim hattının
// bilinen bir renkle sınanması, sınama başarısızsa adım adım daha güvenli hatta inilmesi ve yüklemelerden sonra yeniden
// çizim bayrağının mutlaka kalkması için gereken kararları verir.

// Çizim hattının güvenlik basamakları: her basamak bir öncekinden daha az şey ister.
//   0 normal      cihazın desteklediği en iyi hedef (RGBA16F + MSAA)
//   1 ornekYok    MSAA kapalı (bazı GPU'lar RGBA16F'de çoklu örneklemeyi desteklemez)
//   2 sekizBit    bütün ara hedefler 8 bit (kayan noktalı hedef hiç çizilemiyor)
//   3 dogrudan    post-processing yok: sahne doğrudan ekrana (ACES ton eşleme ile) çizilir
export const BASAMAKLAR = ['normal', 'ornekYok', 'sekizBit', 'dogrudan'];
export const sonrakiBasamak = b => Math.min(BASAMAKLAR.length - 1, b + 1);

// Sahne hedefinin biçimi: kayan noktalı hedef ancak cihaz ona çizebiliyorsa; örnek sayısı, o biçim için cihazın
// desteklediği sayılardan seçilir (destek listesi bilinmiyorsa istenen sayı denenir; olmazsa hat sınaması yakalar).
export function hedefAyari({ floatRT = true, ornekDestek = null, istenen = 4, basamak = 0 } = {}) {
  const tur = floatRT && basamak < 2 ? 'half' : 'byte';
  let ornek = basamak >= 1 ? 0 : istenen;
  // Destek listesinde isteneni aşmayan yoksa en küçüğü (sürücüler zaten yukarı yuvarlar); liste boşsa MSAA yok.
  if (ornek > 0 && Array.isArray(ornekDestek)) {
    const alt = ornekDestek.filter(s => s > 0 && s <= ornek), ust = ornekDestek.filter(s => s > ornek);
    ornek = alt.length ? Math.max(...alt) : ust.length ? Math.min(...ust) : 0;
  }
  return { tur, ornek, dogrudan: basamak >= 3 };
}

// Okunan pikseller (RGBA, ardışık) "tamamen siyah" mı: hiçbir pikselin hiçbir kanalı eşiği geçmiyor. Son geçiş siyahları
// hafifçe kaldırdığı (ve gren eklediği) için gerçek bir sahne, en karanlık ruh hâlinde bile bu eşiğin üstünde kalır.
export function siyahMi(px, esik = 6) {
  if (!px || px.length < 4) return false;
  for (let i = 0; i < px.length; i += 4) if (px[i] > esik || px[i + 1] > esik || px[i + 2] > esik) return false;
  return true;
}
// Hat sınaması: sahne gri bir arka planla çizildiğinde ekranın ortası belirgin biçimde aydınlık olmalı.
export function sinamaGecti(px) {
  if (!px || px.length < 4) return false;
  let top = 0, n = 0; for (let i = 0; i < px.length; i += 4) { top += px[i] + px[i + 1] + px[i + 2]; n++; }
  return top / n > 60;
}

// Yeniden çizim bayrağı: kaç kare daha çizilmesi gerektiğini tutar. Yükleme (doku, model, HDRI, mekân), ruh hâli ve
// kalite değişimi bayrağı kaldırır; çizilen her kare bir azaltır. surekli: güvenlik ağı devreye girdiyse her kare çizilir.
export class CizimBayragi {
  constructor(n = 3) { this.kirli = n; this.surekli = false; }
  iste(n = 2) { this.kirli = Math.max(this.kirli, n); return this; }
  get gerekli() { return this.surekli || this.kirli > 0; }
  cizildi() { if (this.kirli > 0) this.kirli--; }
}

// Önbellekli yükleyici: aynı anahtar bir kez yüklenir; yükleme bitince (başarılı ya da başarısız) bütün dinleyicilere
// haber verilir (sahne yeniden çizilsin). Başarısız yükleme null döner, sahneyi bozmaz.
export function onbellekliYukleyici(uyar = () => {}) {
  const cache = new Map(), dinleyiciler = new Set();
  const haber = (key, ok) => { for (const f of dinleyiciler) { try { f(key, ok); } catch (e) { /* dinleyici hatası yüklemeyi bozmasın */ } } };
  function bir(key, f) {
    if (!cache.has(key)) {
      let p; try { p = Promise.resolve(f()); } catch (e) { p = Promise.reject(e); }
      cache.set(key, p.then(v => { haber(key, true); return v; }, e => { uyar(key, e); haber(key, false); return null; }));
    }
    return cache.get(key);
  }
  bir.dinle = fn => { dinleyiciler.add(fn); return () => dinleyiciler.delete(fn); };
  bir.cache = cache;
  return bir;
}

// Söz verilen işi en çok ms kadar bekler (compileAsync bazı sürücülerde hiç çözülmeyebilir).
// Cihaz kayan noktalı (RGBA16F) hedefe çizebiliyor mu: PMREM (HDRI ortam ışığı), yansıma probu ve post hedefleri için.
export const floatCizilir = renderer => !!(renderer && renderer.extensions &&
  (renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float')));

export function zamanAsimi(p, ms) {
  let t; return Promise.race([Promise.resolve(p).catch(() => undefined), new Promise(r => { t = setTimeout(r, ms); })]).finally(() => clearTimeout(t));
}

// iOS / iPadOS (masaüstü kimliğiyle gelen iPad dahil). WebKit'te en güvenli çizim hattı baştan seçilir (stage.js).
export const iosMu = (ua = '', dokunma = 0) => /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && (dokunma || 0) > 1);
