// Görsel anlatım: satır metninden "insert" (ekranda beliren küçük illüstrasyon) seçen kurallar.
// Saf modül (DOM yok): hem oyunda (src/gorsel/index.js) hem testte (test/gorsel.test.js) hem de kapsam
// betiğinde (scripts/gorsel-kapsam.mjs) kullanılır.
//
// Yeni kural eklemek: KURALLAR dizisine { tur, re, w, ek?, ekW?, engel? } ekle.
//   tur   : TURLER'deki bir insert türü
//   re    : tetikleyici kalıp (R`` ile yazılır: ⟨ sözcük başı, ⟩ sözcük sonu; Türkçe harfleri doğru tanır)
//   w     : ağırlık. 3 = tek başına yeter (karakter satırında bile), 2 = anlatıcı satırında yeter, 1 = bağlam ister
//   ek    : bağlam kalıbı; satırda varsa ağırlığa ekW (varsayılan 1) eklenir
//   engel : satırda varsa bu kural hiç sayılmaz (deyimler, yanlış pozitifler)
// Eşik: anlatıcı satırı ESIK.anlatici, karakter satırı ESIK.karakter. Eşit puanda listede önce gelen kazanır.

const HARF = 'A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû';
// R`...`: ⟨ ve ⟩ sözcük sınırı (JS'nin \b'si Türkçe harfleri tanımaz).
export const R = (s, ...v) => new RegExp(String.raw(s, ...v).replace(/⟨/g, `(?<![${HARF}])`).replace(/⟩/g, `(?![${HARF}])`), 'i');

// Insert türleri. cerceve: 'ekran' (telefon/ekran), 'polaroid' (fotoğraf), 'kart' (koyu kart). telefon: telefon ekranı türü
// (düğümde `tel` varsa gösterilmez; telefon ekranı zaten açık). etiket: kartın üst yazısı.
export const TURLER = {
  bildirim:   { cerceve: 'ekran', telefon: true, etiket: 'Yeni mesaj' },
  grup:       { cerceve: 'ekran', telefon: true, etiket: 'Grup' },
  arama:      { cerceve: 'ekran', telefon: true, etiket: 'Gelen arama' },
  sosyal:     { cerceve: 'ekran', telefon: true, etiket: 'Paylaşım' },
  kayit:      { cerceve: 'ekran', telefon: true, etiket: 'Ses kaydı' },
  eposta:     { cerceve: 'kart', etiket: 'E-posta' },
  bilgisayar: { cerceve: 'kart', etiket: 'Ekran' },
  foto:       { cerceve: 'polaroid', etiket: 'Fotoğraf' },
  cerceve:    { cerceve: 'kart', etiket: 'Çerçeve' },
  mektup:     { cerceve: 'kart', etiket: 'Mektup' },
  not:        { cerceve: 'kart', etiket: 'Not' },
  zarf:       { cerceve: 'kart', etiket: 'Zarf' },
  gazete:     { cerceve: 'kart', etiket: 'Gazete' },
  anahtar:    { cerceve: 'kart', etiket: 'Anahtar' },
  kapi:       { cerceve: 'kart', etiket: 'Kapı' },
  para:       { cerceve: 'kart', etiket: 'Para' },
  bordro:     { cerceve: 'kart', etiket: 'Maaş' },
  davet:      { cerceve: 'kart', etiket: 'Davet' },
  takvim:     { cerceve: 'kart', etiket: 'Takvim' },
  saat:       { cerceve: 'kart', etiket: 'Saat' },
  harita:     { cerceve: 'kart', etiket: 'Adres' },
  ilac:       { cerceve: 'kart', etiket: 'İlaç' },
  bileklik:   { cerceve: 'kart', etiket: 'Hastane' },
  kahve:      { cerceve: 'kart', etiket: 'Kahve' },
  cay:        { cerceve: 'kart', etiket: 'Çay' },
  fal:        { cerceve: 'kart', etiket: 'Fal' },
  yagmur:     { cerceve: 'polaroid', etiket: 'Yağmur' },
  simsek:     { cerceve: 'polaroid', etiket: 'Fırtına' },
  araba:      { cerceve: 'polaroid', etiket: 'Araba' },
  vapur:      { cerceve: 'polaroid', etiket: 'Vapur' },
  bilet:      { cerceve: 'kart', etiket: 'Bilet' },
  koli:       { cerceve: 'kart', etiket: 'Koli' },
  yuzuk:      { cerceve: 'kart', etiket: 'Yüzük' },
  kan:        { cerceve: 'kart', etiket: 'İz' },
  iz:         { cerceve: 'kart', etiket: 'İz' },
  delil:      { cerceve: 'kart', etiket: 'Delil' },
  belge:      { cerceve: 'kart', etiket: 'Belge' },
  kamera:     { cerceve: 'kart', etiket: 'Kamera kaydı' },
  cicek:      { cerceve: 'kart', etiket: 'Çiçek' },
};

export const ESIK = { anlatici: 2, karakter: 3 };
const TELEFON = R`telefon|ekran(ı|ında|da)?⟩|bildirim|titri|yazıyor|mesaj`;

export const KURALLAR = [
  // --- telefon
  { tur: 'grup', re: R`(⟨(aile|mahalle|okul|apartman|site|sınıf|iş|ekip|kuzen)\S* grub)|whatsapp grub`, w: 2, ek: R`mesaj|yaz(ıyor|mış|dı)|bildirim|titri|“`, engel: R`⟨bir grup⟩|grup arkadaş|ders notları grubu` },
  { tur: 'grup', re: R`⟨grup(ta|a|tan|un)⟩|⟨grubu(n|na|nda|ndan)?⟩`, w: 1, ek: R`mesaj|yaz(ıyor|mış|dı)|bildirim|titri|telefon`, engel: R`⟨bir grup⟩|grup arkadaş|ders notları grubu` },
  { tur: 'bildirim', re: R`⟨(kısa )?mesaj(ı|ın|ını|lar|ları|larını)?⟩|⟨sms⟩|whatsapp|bildirim|telefon(un|u)? (bir kez |iki kez |yeniden |tekrar )?titri|ekranı yanıyor|mavi tik|gri tik|⟨tek tik`, w: 2, ek: R`“|: *$`, engel: R`mesaj(ı)? ver|mesajı aldım|mesajı alındı|bırakılmış bir mesaj` },
  { tur: 'bildirim', re: R`⟨[A-ZÇĞİÖŞÜ]\S+ (yazmış|yazıyor|yazdı)⟩ *: *“`, w: 1, ek: TELEFON },
  { tur: 'arama', re: R`cevapsız (çağrı|arama)|telefon(un|u)? (çalıyor|çaldı)|gelen arama|sesli arama|görüntülü arama|(arıyorsun|arıyor)[^.]{0,30}(çalıyor|açılmıyor|açmıyor|meşgul|kapalı)|numara(sı)? kapalı`, w: 2 },
  { tur: 'sosyal', re: R`instagram|⟨story⟩|takipçi|beğeni(ler|si)?⟩|⟨paylaşım(ı|ın|ını)?⟩|⟨gönderi(si|yi|sinin)?⟩|izlenme|⟨video(yu|nun)?⟩.{0,30}(paylaş|izlen|bağlantı)|etiketle(miş|nmiş)`, w: 2, engel: R`kargo gönderi|ödeme gönderi` },
  { tur: 'kayit', re: R`ses kayd|sesli mesaj|ses kaydını|kayıt cihaz|teyp|kaset(i|in|te)?⟩|dinlet(iyor|eyim|ir)|kayda alıyor`, w: 2 },
  { tur: 'eposta', re: R`e-?posta|⟨mail(i|ini|e)?⟩|gelen kutusu|konu satırı|⟨cc⟩`, w: 3 },
  { tur: 'bilgisayar', re: R`bilgisayar|laptop|dizüstü|⟨excel|tablo(yu|da|ya)? (açıyor|açık)|ekrandaki (dosya|tablo|klasör)|⟨klasör`, w: 2 },
  // --- kâğıt
  { tur: 'mektup', re: R`⟨mektu(p|bu|bun|ba|bunu|plar)`, w: 3 },
  { tur: 'zarf', re: R`⟨zarf`, w: 3 },
  { tur: 'not', re: R`⟨bir not⟩|⟨not(u|unu)⟩ |not kâğıd|post-?it|yapışkan not|kâğıt parçası|peçeteye|el yazısıyla`, w: 2, engel: R`not ediyor|ders not|notu (yüksek|düşük)` },
  { tur: 'gazete', re: R`gazete|manşet|köşe yazısı|haber sitesi`, w: 3 },
  { tur: 'bordro', re: R`bordro|⟨maaş(ı|ın|ını|lar|ım)?⟩|ikramiye|hesabına yat|⟨ıban⟩`, w: 2, ek: R`yatt|lira|⟨tl⟩|hesab|ilk` },
  { tur: 'belge', re: R`⟨tapu|⟨icra|vekâlet|sözleşme|dilekçe|tebligat|⟨senet|ihtarname|vasiyet|⟨noter|tutanağ|evrak`, w: 2 },
  { tur: 'davet', re: R`toplantı davet|takvim davet|davetiye|davet(i)? (geliyor|düşüyor)|toplantıya (çağır|davet)`, w: 3 },
  { tur: 'takvim', re: R`takvim|⟨vade(si)?⟩|⟨randevu|⟨\S+ gün kal(dı|ıyor|mış)|son gün⟩|ayın [0-9]+`, w: 2, engel: R`takvim davet` },
  { tur: 'saat', re: R`saate bakıyor|duvar saati|kol saati|saatin tik|saat (gece )?(yarım|biri|ikiyi|üçü|dördü|beşi|altıyı|yediyi|sekizi|dokuzu|onu|on biri|on ikiyi)|saat [0-9]{1,2}[.:][0-9]{2}|gece yarısı(nı|na)?⟩`, w: 2 },
  { tur: 'harita', re: R`⟨harita|⟨adres(i|ini|e)?⟩|⟨konum(u|unu)?⟩|navigasyon|⟨sokak no|⟨cadde(si)? no`, w: 2, engel: R`adres(i)? (şaşır|yanlış)` },
  // --- nesne
  { tur: 'anahtar', re: R`⟨anahtar(ı|ın|ını|lar|ları|lık|lığ)?⟩`, w: 2, engel: R`anahtar (kelime|soru|isim|tanık)|kilit nokta` },
  { tur: 'kapi', re: R`kapı (çalıyor|çalınıyor|vuruluyor|zili)|kapının zili|⟨zil (çalıyor|çalınıyor|sesi)|kapıyı (çalıyor|vuruyor|tıklatıyor)|kapıya vur`, w: 3 },
  { tur: 'para', re: R`[0-9.]+ ?(lira|⟨tl⟩)|⟨(bin|yüz|milyon) lira|banknot|nakit|⟨para(yı|sı|sını|lar|yla)?⟩|⟨deste`, w: 2, engel: R`paramparça|para etmez|para(sı)? yok` },
  { tur: 'ilac', re: R`⟨ilaç|⟨ilac|⟨hap(lar|ı|ını)?⟩|şurup|reçete|⟨serum|tansiyon aleti`, w: 2 },
  { tur: 'bileklik', re: R`bileklik|bilekliğ`, w: 3 },
  { tur: 'bileklik', re: R`yoğun bakım|acil servis|⟨hastane(ye|de|nin|den)?⟩`, w: 1, ek: R`yatıyor|doktor|hemşire|servis|koridor|oda` },
  { tur: 'fal', re: R`⟨fal(ı|ın|ına|cı|ını)?⟩|⟨telve|fincanı kapat|fincanın dib|fincan(ı)? ters`, w: 3 },
  { tur: 'kahve', re: R`⟨kahve|⟨fincan|espresso|⟨latte`, w: 2, engel: R`kahverengi` },
  { tur: 'cay', re: R`⟨çay(ı|ın|ını|lar|dan)?⟩|ince belli|⟨demlik|semaver`, w: 2, engel: R`çay bahçesi` },
  { tur: 'yagmur', re: R`yağmur|sağanak|çiseli|camlara vuran damla`, w: 2 },
  { tur: 'simsek', re: R`şimşek|gök gürül|yıldırım|⟨fırtına`, w: 3 },
  { tur: 'araba', re: R`⟨taksi|⟨dolmuş|direksiyon|⟨plaka|⟨araba(ya|nın|sı|sını|dan|da)?⟩|arabanın`, w: 2, engel: R`araba vapuru` },
  { tur: 'vapur', re: R`⟨vapur|feribot|araba vapuru|istanbulkart|⟨akbil`, w: 2 },
  { tur: 'bilet', re: R`⟨bilet|biniş kartı|⟨uçak`, w: 2 },
  { tur: 'koli', re: R`⟨koli|⟨kargo|⟨paket(i|in|ini)?⟩|⟨kutu(yu|su|nun|suna|da)?⟩`, w: 2, engel: R`ilaç kutusu|kutu kutu|sigara paketi|ayakkabı kutusu gibi` },
  { tur: 'yuzuk', re: R`⟨yüzü(k|ğü|ğün)|⟨alyans|tek taş|nişan yüzü`, w: 3 },
  { tur: 'kan', re: R`kan lekesi|⟨kan(lı)?⟩ (izi|damla|lekesi)|⟨kana bulan|⟨kanı⟩ (kurumuş|sızıyor|damlıyor)|kanlı`, w: 2, engel: R`kanı (donuyor|çekiliyor|ısınıyor|kaynıyor)|kan bağı|kan kardeş|aynı kan|kanlı canlı` },
  { tur: 'iz', re: R`ayak izi|parmak izi|çamurlu iz|lastik izi|sürüklenme izi|⟨iz(ler)?(i)? (var|kalmış|bırak)`, w: 2 },
  { tur: 'delil', re: R`⟨delil|⟨kanıt|olay yeri|torbaya|poşetliyor`, w: 2, engel: R`delil yok|kanıtla(yacak|mak)` },
  { tur: 'kamera', re: R`güvenlik kamera|kamera kayd|kamera görüntü|kayıtları (geri|izli)|kamerası (var|kaydetmiş)`, w: 3 },
  { tur: 'foto', re: R`fotoğraf|⟨selfie|ekran görüntüsü|⟨fotoyu|polaroid`, w: 2, engel: R`profil fotoğraf|fotoğrafçı` },
  { tur: 'cerceve', re: R`çerçeve(li|de|si|nin)?⟩|duvardaki (fotoğraf|resim)|(siyah beyaz|eski|aile) (bir )?fotoğraf`, w: 3 },
  { tur: 'cicek', re: R`⟨çiçek|⟨buket|⟨orkide|⟨(bir|kırmızı|beyaz) gül⟩|⟨güller⟩`, w: 2, engel: R`çiçek gibi` },
];

// ------------------------------------------------------------- metin ayıklama

const BUYUK = 'A-ZÇĞİÖŞÜ', KUCUK = 'a-zçğıöşüâîû';
const AD = `[${BUYUK}][${KUCUK}]+(?: [${BUYUK}][${KUCUK}]+)?`;
const ALINTI = /“([^”]{1,220})”/g;
const KONUSMA_SONU = /^\s*(diye|diyor|diyorsun|dedi|demiş|diyerek|sorusu|soruyor|fısıldıyor|bağırıyor)/;
const trBuyuk = s => s ? s[0].toLocaleUpperCase('tr') + s.slice(1) : s;

// Satırdaki (konuşma olmayan) ilk alıntı; `sonra` verilirse o konumdan sonraki.
export function alinti(metin, sonra = 0) {
  ALINTI.lastIndex = 0; let m;
  while ((m = ALINTI.exec(metin))) {
    if (m.index < sonra) continue;
    if (KONUSMA_SONU.test(metin.slice(m.index + m[0].length))) continue;
    return m[1].trim();
  }
  return null;
}
// Mesajı gönderen: "Selim’den bir mesaj", "Hatice’nin son mesajı", "bankadan bir mesaj", "Ad: “...”".
export function gonderen(metin) {
  let m;
  if ((m = new RegExp(`(${AD})’(?:dan|den|tan|ten)\\s+(?:[${KUCUK}]+\\s+){0,4}(?:mesaj|bildirim|arama|e-?posta|ses)`).exec(metin))) return m[1];
  if ((m = new RegExp(`(${AD})’(?:ın|in|un|ün|nın|nin|nun|nün)\\s+(?:[${KUCUK}0-9.]+\\s+){0,4}(?:mesajı|bildirimi|e-?postası|sesli mesajı)`).exec(metin))) return m[1];
  if ((m = new RegExp(`(?:^|[^${KUCUK}${BUYUK}])((?:[${KUCUK}]+ )?[${KUCUK}]+?)n?(?:dan|den|tan|ten) (?:yeni |kısa |bir |bir mesaj daha|mesaj)`).exec(metin)) && /(banka|icra|kargo|okul|operatör|hastane|belediye|müdürlüğ|şirket|noter|avukat|ajans)/.test(m[1])) return trBuyuk(m[1].replace(/n$/, ''));
  if ((m = /(?:^|[^a-zçğıöşü])((?:anne|baba|abla|abi|kardeş|anneanne|babaanne|dede|nine|dayı|teyze|hala|amca|patron|hoca|ev sahibi)(?:n|m|niz)?)n?(?:dan|den|tan|ten) (?:yeni |kısa |uzun |bir |bir mesaj|mesaj|sesli)/i.exec(metin))) return trBuyuk(m[1].toLocaleLowerCase('tr'));
  if (/kayıtlı olmayan|bilinmeyen (bir )?numara|gizli numara/i.test(metin)) return 'Bilinmeyen numara';
  if ((m = new RegExp(`(?:^|[.;:!?] )(${AD})(?: (?:yazmış|yazıyor|yazdı))? *: *“`).exec(metin)) && !/^(Mesaj|Not|Konu|Gönderen|Ardından|Sonra|Altında)$/.test(m[1])) return m[1];
  if (/mesaj (atıyorsun|yazıyorsun|gönderiyorsun)|yazıp gönderiyorsun|(yazıyorsun|gönderiyorsun)[^“]{0,12}“/.test(metin)) return 'Sen';
  return null;
}
// Grup adı: "Karacalar Resmi grubu", "aile grubu", "titriyor: Karacalar Resmi."
export function grupAdi(metin) {
  let m;
  if ((m = new RegExp(`((?:[${BUYUK}][${KUCUK}]+ ?){1,3}) grubu`).exec(metin))) return m[1].trim();
  if ((m = new RegExp(`(aile|mahalle|okul|apartman|site|sınıf|ekip|kuzen)[${KUCUK}]* grub`, 'i').exec(metin))) return trBuyuk(m[1].toLocaleLowerCase('tr')) + ' grubu';
  return null;
}
const SAAT_AD = { biri: 1, ikiyi: 2, 'üçü': 3, 'dördü': 4, 'beşi': 5, 'altıyı': 6, yediyi: 7, sekizi: 8, dokuzu: 9, onu: 10, 'on biri': 11, 'on ikiyi': 12, 'yarım': 0.5 };
// Saat: "07.02", "saat dokuzu elli iki geçe" (yalnızca saat), "gece yarısı" → [s, d]
export function saatAyikla(metin) {
  let m;
  if ((m = /(?:^|[^0-9])([01]?[0-9]|2[0-3])[.:]([0-5][0-9])(?![0-9])/.exec(metin))) return [+m[1], +m[2]];
  if ((m = /saat (?:gece |sabah |akşam )?(on biri|on ikiyi|biri|ikiyi|üçü|dördü|beşi|altıyı|yediyi|sekizi|dokuzu|onu|yarım)/i.exec(metin))) {
    const s = SAAT_AD[m[1].toLocaleLowerCase('tr')]; if (s !== undefined) return s === 0.5 ? [0, 30] : [s, /buçuk|otuz/.test(metin) ? 30 : 0];
  }
  if (/gece yarısı/i.test(metin)) return [0, 0];
  return null;
}
export function tutarAyikla(metin) {
  const m = /((?:[0-9][0-9.]*)|(?:(?:bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|yirmi|otuz|kırk|elli|yüz)\s?)+)\s?(bin |milyon )?(lira|TL)/i.exec(metin);
  return m ? (m[1].trim() + ' ' + (m[2] || '') + 'TL').replace(/\s+/g, ' ') : null;
}
export function gunAyikla(metin) {
  const m = /(?:^|[^a-zçğıöşü])((?:[0-9]+)|bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|on bir|on iki|on dört|yirmi|otuz) gün/i.exec(metin);
  if (m) return { sayi: /^[0-9]+$/.test(m[1]) ? +m[1] : m[1].toLocaleUpperCase('tr'), alt: 'gün' };
  const a = /ayın ([0-9]+)/.exec(metin); if (a) return { sayi: +a[1], alt: '' };
  return null;
}
const BELGE = [[/tapu/i, 'TAPU'], [/icra/i, 'İCRA'], [/sözleşme/i, 'SÖZLEŞME'], [/vekâlet/i, 'VEKÂLETNAME'], [/vasiyet/i, 'VASİYETNAME'], [/tutanağ|tutanak/i, 'TUTANAK'], [/tebligat/i, 'TEBLİGAT'], [/senet/i, 'SENET'], [/dilekçe/i, 'DİLEKÇE'], [/noter/i, 'NOTER']];

// Tür için ek bilgi: gönderen, mesaj, grup, saat, tutar, gün, başlık.
export function ayikla(tur, metin) {
  const v = {};
  const tel = TURLER[tur] && TURLER[tur].telefon;
  if (tel || ['mektup', 'not', 'eposta', 'zarf', 'gazete', 'davet', 'harita', 'foto', 'cerceve', 'belge'].includes(tur)) {
    const k = metin.search(/mesaj|yaz|bildirim|grup|grub|not|mektup|manşet|e-?posta|adres|: *“/i);
    const a = alinti(metin, k >= 0 ? k : 0) || (tur === 'gazete' || tur === 'not' || tur === 'mektup' ? alinti(metin) : null);
    if (a) v.mesaj = a;
    if (tel || tur === 'eposta') { const g = gonderen(metin); if (g) v.kim = g; }
    if (tur === 'grup') v.grup = grupAdi(metin) || 'Grup';
    if (tel && !v.mesaj && /: *$/.test(metin.trim())) v.bekle = true;   // mesajın kendisi sonraki satırda
  }
  if (tur === 'saat' || tur === 'kamera') { const s = saatAyikla(metin); if (s) v.saat = s; }
  if (tur === 'para' || tur === 'bordro') { const t = tutarAyikla(metin); if (t) v.tutar = t; }
  if (tur === 'takvim') { const g = gunAyikla(metin); if (g) v.gun = g; }
  if (tur === 'belge') { const b = BELGE.find(b => b[0].test(metin)); v.baslik = b ? b[1] : 'EVRAK'; }
  if (tur === 'araba' && /taksi/i.test(metin)) v.taksi = true;
  if (tur === 'bileklik' && !/bileklik|bilekliğ/i.test(metin)) v.yalin = true;
  return v;
}

// ------------------------------------------------------------- eşleme

// Satırın puanları: [{ tur, skor }] (eşikten bağımsız, yüksekten düşüğe).
export function puanla(metin) {
  const p = {};
  for (let i = 0; i < KURALLAR.length; i++) {
    const r = KURALLAR[i];
    if (r.engel && r.engel.test(metin)) continue;
    if (!r.re.test(metin)) continue;
    const s = r.w + (r.ek && r.ek.test(metin) ? (r.ekW || 1) : 0);
    if (!p[r.tur] || p[r.tur].skor < s) p[r.tur] = { tur: r.tur, skor: s, sira: p[r.tur] ? p[r.tur].sira : i };
  }
  return Object.values(p).sort((a, b) => b.skor - a.skor || a.sira - b.sira);
}

// Satır metninden insert seçer. o: { anlatici: true, tel: false (düğümde telefon ekranı açık) }
export function esle(metin, o = {}) {
  if (!metin) return null;
  const esik = o.anlatici === false ? ESIK.karakter : ESIK.anlatici;
  for (const a of puanla(metin)) {
    if (a.skor < esik) break;
    if (o.tel && TURLER[a.tur].telefon) continue;
    return { tur: a.tur, skor: a.skor, veri: ayikla(a.tur, metin) };
  }
  return null;
}

// Açık işaretleme. Satırın 4. öğesi ya da düğümün `gorsel` alanı:
//   'mektup'  ·  { tur: 'mektup', t?: 'içindeki yazı', kim?: 'gönderen', baslik?, satir?: düğümde hangi satırda (0'dan) }
//   false (satırda ya da düğümde): otomatik eşlemeyi kapatır.
export function acikGorsel(g) {
  if (!g) return null;
  if (typeof g === 'string') return TURLER[g] ? { tur: g, veri: {}, acik: true } : null;
  if (typeof g === 'object' && TURLER[g.tur]) {
    const veri = {}; if (g.t) veri.mesaj = g.t; if (g.kim) veri.kim = g.kim; if (g.baslik) veri.baslik = g.baslik; if (g.grup) veri.grup = g.grup;
    return { tur: g.tur, veri, acik: true };
  }
  return null;
}

// Düğümün delili (node.delil) satırda adıyla anılıyorsa delil kartı.
export function delilEsle(metin, dugum, dunya) {
  if (!dugum || !dugum.delil || !dunya || !dunya.deliller) return null;
  for (const k of [].concat(dugum.delil)) {
    const d = dunya.deliller[k]; if (!d) continue;
    const kelimeler = (d.ad || '').toLocaleLowerCase('tr').split(/[^a-zçğıöşüâîû0-9]+/).filter(s => s.length >= 4).map(s => s.slice(0, Math.max(4, s.length - 2)));
    const m = metin.toLocaleLowerCase('tr');
    if (kelimeler.length && kelimeler.some(s => m.includes(s))) return { tur: 'delil', skor: 3, veri: { baslik: d.ad, mesaj: d.t || '' }, kimlik: k };
  }
  return null;
}

// ------------------------------------------------------------- ruh hâli olayları
// Metindeki olay sahnenin ışığını geçici olarak değiştirir (düğüm bitince düğümün kendi ruh hâline döner).
//   mood: src/scene/moods.js'teki ad · karart: ekranı karartma (0-1) · flas: şimşek çakması
export const RUH_KURALLARI = [
  { etki: 'karanlik', re: R`ışıklar (sönüyor|söndü|gidiyor|gitti|kesiliyor)|elektrik(ler)? (kesil|gidiyor|gitti)|karanlığa gömül|lamba (sönüyor|söndü)|sigortalar at`, mood: 'gece', karart: 0.5 },
  { etki: 'simsek', re: R`şimşek (çakıyor|çaktı|çakınca)|bir şimşek|gök gürlüyor|gök gürledi|yıldırım düş`, flas: true, mood: 'yagmur' },
  { etki: 'yagmur', re: R`yağmur (başlıyor|başladı|bastırıyor|yağmaya başl|hızlanıyor|iniyor)|yağmur yağıyor|sağanak (başl|bastır)|çiselemeye başl|damlalar (düşmeye|vurmaya) başl`, mood: 'yagmur' },
  { etki: 'gece', re: R`(hava|ortalık) karar(ıyor|dı)|gece (çöküyor|oluyor|iniyor)|akşam (çöküyor|iniyor)|güneş batıyor`, mood: 'gece' },
  { etki: 'sabah', re: R`sabah oluyor|güneş doğuyor|şafak (sökü|sök)|gün ağarıyor|ortalık ağarıyor|ilk ışıklar`, mood: 'safak' },
  { etki: 'isik', re: R`ışıklar (yanıyor|geri geliyor|geldi)|elektrik(ler)? geldi|elektrik geri`, mood: null, karart: 0 },
];
export function ruhEsle(metin) {
  if (!metin) return null;
  for (const r of RUH_KURALLARI) if (r.re.test(metin)) return r;
  return null;
}

// ------------------------------------------------------------- satır → aday (oyun ve kapsam betiği aynı yolu kullanır)
// satir: [konuşan, metin, koşul?, gorsel?] · dugum: düğüm · dunya: hikâye · i: satırın düğümdeki sırası
// metin: biçimlenmiş (ad yerleştirilmiş) metin; verilmezse satır metni.
export function satirAday(satir, dugum, dunya, i, metin, anlaticiKodu = '*') {
  const t = metin || satir[1] || '', anlatici = satir[0] === anlaticiKodu, tel = !!(dugum && dugum.tel);
  if (satir[3] === false || (dugum && dugum.gorsel === false)) return null;
  const acik = acikGorsel(satir[3]);
  if (acik) return acik;
  const dg = dugum && dugum.gorsel;
  if (dg) {
    const hedef = typeof dg === 'object' && dg.satir !== undefined ? dg.satir : null;
    if (hedef === i) return acikGorsel(dg);
    if (hedef === null && i === 0) return acikGorsel(dg);
  }
  if (anlatici) { const d = delilEsle(t, dugum, dunya); if (d) return d; }
  return esle(t, { anlatici, tel });
}
