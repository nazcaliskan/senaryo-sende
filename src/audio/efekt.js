// Kayıtlı ses efektleri: public/efekt/*.webm (ElevenLabs ses efekti modeliyle üretildi, -18 LUFS, Opus/WebM; ASSETS.md).
// Dosyalar küçüktür (toplam ~320 KB); ses bağlamı kurulunca arka planda indirilip çözülür. Dosya yoksa, tarayıcı
// Opus/WebM çözemiyorsa ya da henüz yüklenmemişse efektCal false döner ve çağıran sentez yedeğini çalar (ses.js).
// Olay sesleri (kapı çaldı → kapı sesi ...): metindeki anahtar sözcüklerle tetiklenir (OLAY_KURALLARI, olayEfekti).

export const EFEKT_KLASOR = 'efekt/';
export const EFEKT_UZANTI = '.webm';
// ad -> [açıklama, kazanç]
export const EFEKTLER = {
  mesaj_gelen: ['Telefon bildirimi (gelen mesaj)', 0.8],
  mesaj_sohbet: ['Sohbet uygulaması: gelen mesaj balonu', 0.75],
  mesaj_giden: ['Mesaj gönderildi', 0.7],
  kapi_cal: ['Kapı çalınıyor', 0.9],
  kapi_ac_kapa: ['Kapı açılıp kapanıyor', 0.8],
  ayak: ['Ayak sesleri', 0.7],
  kalp: ['Kalp atışı (gerilim)', 0.8],
  delil: ['Delil bulundu: zil', 0.7],
  karar: ['Önemli karar: sinematik vuruş', 0.75],
  cliffhanger: ['Bölüm sonu vuruşu', 0.85],
  whoosh: ['Bölüm açılışı: whoosh', 0.7],
  kalabalik: ['Kahkaha / kalabalık mırıltısı', 0.6],
  motosiklet: ['Motosiklet geçişi', 0.6],
  yagmur_trafik: ['Yağmurda trafik', 0.55],
  odeme_bip: ['Kart ödeme bip', 0.6],
  klavye: ['Ofis klavyesi', 0.55],
  cay_kasik: ['Çay bardağı, kaşık şıngırtısı', 0.7],
  cam_kirilma: ['Cam kırılması', 0.75],
  ciglik: ['Uzaktan çığlık', 0.6],
  fren: ['Araba freni', 0.7]
};

// Metin olayı -> efekt. Sıra önemli: ilk eşleşen kazanır. Yalnızca anlatıcı satırlarında aranır (dialog.js).
export const OLAY_KURALLARI = [
  [/kapı(?:yı|ya|n)?\s+(?:çal(?:ın|dı|ıyor|ar)|vur(?:ul|du|uyor))|kapıya\s+vur|kapı\s+zili|zil\s+çal/i, 'kapi_cal'],
  [/(?:uzaktan|dışarıdan|aşağıdan|yukarıdan|bir\s+kadın(?:ın)?|biri)\s+(?:bir\s+)?çığlık|çığlık\s+(?:sesi|duyul|yüksel|kopar)/i, 'ciglik'],
  [/cam(?:lar)?\s+(?:kırıl|patla|tuzla)|kırılan\s+cam|şangır/i, 'cam_kirilma'],
  [/fren\s+(?:yap|sesi|patlat)|frene\s+bas|lastik(?:ler)?\s+(?:cayırda|bağır)|cayırtı/i, 'fren'],
  [/kalb(?:in|im)\s+(?:hızlan|çarp|küt|güm|deli\s+gibi)|kalp\s+atış|nabz(?:ın|ım)\s+(?:hızlan|kulak)/i, 'kalp'],
  [/telefon(?:un)?\s+(?:titr|öt|çal|bip)|bildirim\s+(?:düş|gel|sesi)|ekrana\s+bir\s+mesaj\s+düş/i, 'mesaj_gelen'],
  [/kapı(?:yı)?\s+(?:aç(?:ıyor|tı|ıl)|kapa(?:t|n|dı)|çarp)|kapı\s+açıl|kapı\s+kapan/i, 'kapi_ac_kapa'],
  [/ayak\s+ses|adım\s+ses|topuk\s+ses/i, 'ayak'],
  [/kahkahalar|kahkaha\s+(?:sesi|patla|tufanı)|herkes\s+gül|gülüşme|kalabalık\s+(?:uğulda|gül|bağır)|masalardan\s+(?:kahkaha|gülüş)/i, 'kalabalik'],
  [/motosiklet|motor(?:un)?\s+(?:sesi|kükre|homurd)|motoru\s+(?:çalıştır|ateşle)/i, 'motosiklet'],
  [/(?:yağmur[^.]*(?:trafik|korna|arabalar))|(?:(?:trafik|korna)[^.]*yağmur)/i, 'yagmur_trafik'],
  [/temassız|kart(?:ı|ını)?\s+(?:okut|uzat)|pos\s+(?:cihaz|makine)|ödeme\s+(?:geçti|onaylan|reddedil)/i, 'odeme_bip'],
  [/klavye/i, 'klavye'],
  [/kaşı(?:k|ğ)[^.]{0,20}(?:şıngır|tıngır|bardağ|karıştır)|çay(?:ını|ı)?\s+karıştır|bardaklar\s+şıngırda/i, 'cay_kasik']
];
export function olayEfekti(metin) {
  const t = String(metin || '');
  for (const [re, ad] of OLAY_KURALLARI) if (re.test(t)) return ad;
  return null;
}

const tampon = {};   // ad -> AudioBuffer | Promise | false
let yuklendi = null, destek = null;
function desteklenir() {
  if (destek === null) {
    try { const a = document.createElement('audio'); destek = !!(a.canPlayType && a.canPlayType('audio/webm; codecs="opus"')) && typeof fetch === 'function'; } catch (e) { destek = false; }
  }
  return destek;
}
const coz = (ctx, ab) => new Promise((ok, red) => { const p = ctx.decodeAudioData(ab, ok, red); if (p && p.then) p.then(ok, red); });
// Bütün efektleri arka planda indirir ve çözer (bir kez). Hata olan efekt sentez yedeğinde kalır.
export function efektleriYukle(ctx) {
  if (yuklendi || !ctx || !desteklenir()) return yuklendi;
  yuklendi = Promise.all(Object.keys(EFEKTLER).map(ad => {
    const url = new URL(EFEKT_KLASOR + ad + EFEKT_UZANTI, document.baseURI).href;
    return (tampon[ad] = fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(ab => coz(ctx, ab)).then(b => (tampon[ad] = b)).catch(() => (tampon[ad] = false)));
  }));
  return yuklendi;
}
export const efektHazir = ad => !!(tampon[ad] && typeof tampon[ad].duration === 'number');
// t anında çalar; hazır değilse false (çağıran sentezi çalar).
export function efektCal(ctx, out, t, ad, kazanc = 1) {
  const b = tampon[ad];
  if (!ctx || !b || typeof b.duration !== 'number') return false;
  const s = ctx.createBufferSource(), g = ctx.createGain();
  g.gain.value = (EFEKTLER[ad] ? EFEKTLER[ad][1] : 1) * kazanc;
  s.buffer = b; s.connect(g); g.connect(out); s.start(t);
  s.onended = () => { try { g.disconnect(); } catch (e) { /* kopmuş */ } };
  return true;
}
