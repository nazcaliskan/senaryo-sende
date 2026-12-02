// Telefon mesajlaşma ekranı (yalnızca görsel). Düğümde `tel: { ad, tur: 'grup' | 'dm' }` varsa o düğümün
// karakter satırları telefonda mesaj balonu olarak görünür; anlatıcı satırları anlatı kutusunda kalır, ama
// anlatıcının aktardığı mesajlar (Ad: “…”, Ad yazıyor: “…”, bir mesaj: “…”) telefona da düşer.
// Motor ve kurallar bu alanı okumaz; karar/bayrak/akış değişmez.
import { $ } from './dom.js';
import { sesMesaj } from '../audio/ses.js';

const el = { play: $('play'), tel: $('tel'), akis: $('telAkis'), ad: $('telAd'), alt: $('telAlt'), av: $('telAv'), saat: $('telSaat'), dlg: $('dlg') };

let aktif = null;        // { ad, tur } — şu anki telefon düğümü
let gorunur = false;     // telefon ekranda mı (ilk mesaj ipucunda açılır)
let kadro = {};          // oynanan bölümün kadrosu
let saat = 0;            // sohbetteki sahte saat (dakika)
let uyeler = [];         // grupta yazanlar (alt başlık için)
let kuyruk = [], kuyrukT = null, yaziyorEl = null, sonGonderen = null, sonKisi = null;

// Üst çubuk (başlık ve düğmeler) telefonda iki satıra sarabilir: telefon onun altından başlasın.
function ustBosluk() { const t = document.getElementById('top'); if (t) el.play.style.setProperty('--telUst', Math.round(t.getBoundingClientRect().bottom + 6) + 'px'); }
window.addEventListener('resize', () => { if (aktif) ustBosluk(); });
// Telefon küçülünce (seçimler açılınca) son mesajlar görünür kalsın.
if (window.ResizeObserver) new ResizeObserver(() => asagi()).observe(el.akis);
const TETIK = /mesaj|yazıyor|yazdı|titriyor|bildirim|grup|sesli|özelden|ekranında|telefonun|gönder/i;
const IPUCU = /mesaj|yazıyor|yazdı(?!ğ)|bildirim|özelden|gönderen|grupta|gruba|grubun|sesli|önizleme|mavi tik|gri tik|titriyor/i;
const ATLA = /(Gönderen|Adı|adı|yazılmış|yazan|etiketi|başlığı|kayıtlı|Madde \d+|Kural \d+):\s*$/;
const OYUNCU = /yazıyorsun|yazdın|cevap yazıyorsun|gönderiyorsun|^\s*gönder/i;
const DURAK = new Set(['Adı', 'Altında', 'Ardından', 'Sonra', 'Mesaj', 'Mesajı', 'Not', 'Gönderen', 'Konu', 'Gündem', 'Madde', 'Kural', 'Yalnızca', 'Bir', 'Ve', 'Ama', 'Önizleme', 'Başlık', 'Dosya', 'Saat', 'Biri', 'Birisi', 'Kimse', 'Herkes', 'Hepsi', 'Yorumlar', 'Grupta', 'Grubun', 'Telefonunda', 'Ekranda', 'Ekranında']);
const BUYUK = 'A-ZÇĞİÖŞÜ', KUCUK = 'a-zçğıöşüâîû';
const AD_SON = new RegExp(`((?:[${BUYUK}][${KUCUK}]+ ){0,1}[${BUYUK}][${KUCUK}]+)(?:’(?:[${KUCUK}]+)(?: yazısı)?| yazıyor| yazdı|, özelden| özelden)?:\\s*$`);
const hx = c => '#' + (typeof c === 'number' ? c.toString(16).padStart(6, '0') : String(c || '888').replace('#', ''));
// Koyu karakter renklerini koyu balon üstünde okunur yapar.
function okunur(c) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c || ''); if (!m) return c;
  const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, l = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  if (l >= 0.55) return '#' + m[1];
  const t = Math.min(0.75, 0.62 - l + 0.2), k = v => Math.round(v + (255 - v) * t);
  return `rgb(${k(r)}, ${k(g)}, ${k(b)})`;
}
function hashRenk(s) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return `hsl(${h % 360} 55% 62%)`; }
const ikiHane = n => String(n).padStart(2, '0');
const saatYaz = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return ikiHane(Math.floor(m / 60)) + ':' + ikiHane(m % 60); };

// Kadrodaki adlar: "Turgut Dayı", "Turgut", "Annen" ...
const AKRABA = /^(Annen|Baban|Anneanne|Anneannen|Annem|Babam|Ablan|Abin|Kardeşin)$/;
function adlar() {
  const out = [];
  for (const [k, c] of Object.entries(kadro)) {
    const ad = c.ad || k; out.push({ k, ad, ad0: ad });
    const ilk = ad.split(' ')[0]; if (ilk !== ad && ilk.length > 2 && !/^(Komiser|Kaptan|Emlakçı|Eczacı|Kuyumcu|Simitçi|Komşu|Bekçi|Halıcı|Mimar|Gazinocu|Vestiyerci|Dr\.?)$/.test(ilk)) out.push({ k, ad: ilk, ad0: ad });
  }
  return out.sort((a, b) => b.ad.length - a.ad.length);
}
const kisi = (k, ad) => ({ k, ad, renk: hx(kadro[k].renk) });
function kimdir(ad) {
  if (!ad) return null;
  for (const a of adlar()) if (a.ad.toLocaleLowerCase('tr') === ad.toLocaleLowerCase('tr')) return kisi(a.k, a.ad0);
  return { k: null, ad, renk: hashRenk(ad) };
}
const kacis = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Metinde geçen son kadro adı; yönelme eki (’a, ’e, ’ya, ’ye: alıcı) olanlar sayılmaz.
function metindekiAd(m) {
  let en = null, enI = -1;
  for (const a of adlar()) {
    const bas = AKRABA.test(a.ad) ? `[${a.ad[0]}${a.ad[0].toLocaleLowerCase('tr')}]` + kacis(a.ad.slice(1)) : kacis(a.ad);
    const re = new RegExp(`(^|[^${KUCUK}${BUYUK}])(${bas})(’?[${KUCUK}]*)`, 'g'); let r;
    while ((r = re.exec(m))) {
      const ek = (r[3] || '').replace('’', '');
      if (/^(y?a|y?e|n?la|n?le|yla|yle)$/.test(ek)) continue;
      if (ek && !r[3].startsWith('’') && !AKRABA.test(a.ad)) continue;   // "Sudan", "Egemen" gibi başka sözcükler
      const i = r.index + r[1].length;
      if (i > enI) { enI = i; en = Object.assign(kisi(a.k, a.ad0), { cikma: /^n?(d|t)(a|e)n$/.test(ek) }); }
    }
  }
  return en;
}
const YAZAN = new RegExp(`^\\s*([${BUYUK}][${KUCUK}]+(?: [${BUYUK}][${KUCUK}]+)?)(?:’[${KUCUK}]+)? (?:bir mesaj|mesaj|hemen yazıyor|yazıyor|cevap yazıyor)`);
const UNVAN = /\s(Teyze|Dayı|Hanım|Bey|Abla|Abi|Amca|Usta|Efendi|Hoca|Yenge|Enişte)$/;
const FIIL = /(yor|sun|sın|sün|sun|dı|di|du|dü|tı|ti|tu|tü|mış|miş|muş|müş|ken|ca|ce)$/;

// Anlatıcı satırındaki mesaj alıntıları: [{ kim: {ad, renk} | 'ben', t, saat? }]
export function alintilar(metin, onceki = '') {
  const out = []; const re = /“([^”]+)”/g; let r, son = 0, sonKim = null, konusma = false;
  while ((r = re.exec(metin))) {
    const once = metin.slice(son, r.index), sonra = metin.slice(r.index + r[0].length, r.index + r[0].length + 14);
    son = r.index + r[0].length;
    const t = r[1].trim();
    if (/^\s*(diyor|diye|der\b|dedi|demişti|deyip|deyince|yazan|yazıyor\.|sorusu|cümlesi|sözü)/i.test(sonra)) { konusma = true; sonKim = null; continue; }
    if (ATLA.test(once) || /^(\S+ )?yazıyor[.…]*$/i.test(t) || (aktif && t.replace(/[.!]$/, '') === aktif.ad.replace(/[^\p{L}\p{N} ]/gu, '').trim())) { sonKim = null; continue; }
    const cumle = once.split(/[.!?…]\s+/).pop();
    const basta = once.trim().length < 3;          // satır alıntıyla başlıyor
    const ipucu = IPUCU.test(once) || (basta && !out.length && IPUCU.test(onceki));
    const saatM = once.match(/(\d{2})[.:](\d{2})/);
    let kim = null;
    const m = once.match(AD_SON);
    if (m) {
      let ad = m[1]; const p = ad.split(' '); if (p.length === 2 && DURAK.has(p[0])) ad = p[1];
      const bilinen = kimdir(ad);
      if (!DURAK.has(ad) && (bilinen.k || UNVAN.test(' ' + ad) || (ipucu && !FIIL.test(ad)))) kim = bilinen;
    }
    if (!kim && (OYUNCU.test(cumle) || /^\s*(gönderiyorsun|yazıyorsun|yazdın|diye yazıyorsun)/i.test(sonra))) kim = 'ben';
    if (!kim) { const y = cumle.match(YAZAN); if (y && !DURAK.has(y[1])) kim = kimdir(y[1]); }
    if (!kim && !konusma) { const a = metindekiAd(once); if (a && a.cikma) kim = a; }
    if (!kim && basta && t.split(/\s+/).length < 2) continue;
    if (!kim && ipucu && !konusma) {
      const varsayilan = aktif && aktif.tur === 'dm' ? (aktif.ad === 'Mesajlar' ? sonKisi : kimdir(aktif.ad)) : sonKisi;
      const sonraAd = sonra.match(new RegExp(`^\\s*([${BUYUK}][${KUCUK}]+)\\.`)), sk = sonraAd && kimdir(sonraAd[1]);
      kim = (sk && sk.k ? sk : null) || (basta ? ((/yazıyor|yazmaya|basıyor|’(d|t)(a|e)n/.test(onceki) && metindekiAd(onceki)) || (aktif && aktif.tur === 'dm' && aktif.ad !== 'Mesajlar' ? varsayilan : (IPUCU.test(onceki) && metindekiAd(onceki)) || varsayilan)) : (metindekiAd(once) || varsayilan));
    }
    if (!kim && sonKim && once.trim().length < 40) kim = sonKim;
    if (!kim) continue;
    sonKim = kim; if (kim !== 'ben') sonKisi = kim;
    out.push({ kim, t, saat: saatM ? (+saatM[1]) * 60 + (+saatM[2]) : null, silindi: /^Bu mesaj silindi\.?$/.test(t) });
  }
  return out;
}

function altBaslik() {
  if (!aktif) return;
  if (yaziyorEl) { el.alt.textContent = (yaziyorEl.dataset.kim || 'Biri') + ' yazıyor…'; el.alt.classList.add('yaz'); return; }
  el.alt.classList.remove('yaz');
  el.alt.textContent = aktif.ad === 'Mesajlar' ? (uyeler.length ? uyeler.slice(-3).join(', ') : 'yeni mesajlar') : aktif.tur === 'grup' ? (uyeler.length ? uyeler.slice(-4).join(', ') + (uyeler.length > 4 ? ' …' : '') : 'grup') : 'çevrimiçi';
}
function asagi() { el.akis.scrollTop = el.akis.scrollHeight; }

function goster() {
  if (gorunur || !aktif) return;
  gorunur = true; el.play.classList.add('telgor'); el.tel.classList.remove('kapan');
}
function balon(m) {
  const ben = m.kim === 'ben';
  if (m.saat != null) saat = m.saat; else saat += 1 + (m.t.length > 90 ? 1 : 0);
  const b = document.createElement('div'); b.className = 'tel-mb ' + (ben ? 'ben' : 'o') + (m.ses ? ' ses' : '') + (m.silindi ? ' silindi' : '');
  const kimAd = ben ? null : m.kim.ad;
  if (!ben && (aktif.tur === 'grup' || (kimAd && kimAd !== aktif.ad)) && kimAd !== sonGonderen) {
    const n = document.createElement('b'); n.className = 'tel-kim'; n.textContent = kimAd; n.style.color = okunur(m.kim.renk); b.appendChild(n);
  }
  if (m.ses) {
    const s = document.createElement('div'); s.className = 'tel-ses'; s.innerHTML = '<i class="oynat"></i><span class="dalga"></span>';
    const d = document.createElement('small'); d.textContent = '0:' + ikiHane(Math.min(59, 4 + Math.round(m.t.length / 14))); s.appendChild(d); b.appendChild(s);
  }
  const t = document.createElement('span'); t.className = 'tel-t'; t.textContent = m.t; b.appendChild(t);
  const z = document.createElement('small'); z.className = 'tel-z'; z.textContent = saatYaz(saat) + (ben ? ' ✓✓' : ''); b.appendChild(z);
  sonGonderen = ben ? '__ben' : kimAd;
  if (!ben && kimAd && !uyeler.includes(kimAd)) uyeler.push(kimAd);
  el.akis.appendChild(b); sesMesaj(ben);
  while (el.akis.children.length > 40) el.akis.firstChild.remove();
  el.saat.textContent = saatYaz(saat);
  asagi(); altBaslik();
}
function yaziyorGoster(m) {
  yaziyorBitir();
  const y = document.createElement('div'); y.className = 'tel-mb o tel-yaziyor'; y.dataset.kim = m.kim === 'ben' ? 'Sen' : m.kim.ad;
  y.innerHTML = '<i></i><i></i><i></i>'; el.akis.appendChild(y); yaziyorEl = y; asagi(); altBaslik();
}
function yaziyorBitir() { if (yaziyorEl) { yaziyorEl.remove(); yaziyorEl = null; altBaslik(); } }

function siradaki() {
  kuyrukT = null;
  if (!kuyruk.length) { yaziyorBitir(); return; }
  const m = kuyruk[0];
  if (m.kim !== 'ben' && !m._yazdi) { m._yazdi = true; yaziyorGoster(m); kuyrukT = setTimeout(siradaki, Math.min(1100, 380 + m.t.length * 6)); return; }
  kuyruk.shift(); yaziyorBitir(); balon(m);
  kuyrukT = setTimeout(siradaki, 160);
}
function ekle(list) { if (!list.length) return; goster(); kuyruk.push(...list); if (!kuyrukT) siradaki(); }
// Bekleyen bütün mesajları hemen gösterir (oyuncu dokunarak geçince).
export function telBitir() {
  if (kuyrukT) { clearTimeout(kuyrukT); kuyrukT = null; }
  yaziyorBitir(); const l = kuyruk; kuyruk = []; for (const m of l) balon(m);
}
export const telMesgul = () => kuyruk.length > 0;

// Sohbetin saati: düğüm metninde açık bir saat (03:17, 08.30) ya da gün vakti sözcüğü varsa ona göre.
function saatTahmin(n) {
  const metin = (n.lines || []).map(l => l[1]).join(' ');
  let h = 0; for (const ch of (n.tel.ad + (n.set || ''))) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  const acik = metin.match(/\b([01]\d|2[0-3])[.:]([0-5]\d)\b/);
  if (acik) return (+acik[1]) * 60 + (+acik[2]) - 2;
  const V = [[/gece yarısı/i, 23 * 60 + 50], [/sabaha karşı|şafak/i, 4 * 60 + 40], [/sabah|kahvaltı/i, 7 * 60 + 20], [/öğle/i, 12 * 60 + 30],
    [/akşamüstü|ikindi/i, 17 * 60 + 10], [/akşam/i, 19 * 60 + 40], [/gece/i, 22 * 60 + 50]];
  for (const [re, m] of V) if (re.test(metin.slice(0, 400))) return m + (h % 25);
  return 10 * 60 + (h % (10 * 60));
}

// ---------------------------------------------------------------- motorun çağırdıkları

// Düğüme girildiğinde. Aynı adlı sohbet sürüyorsa geçmiş korunur.
export function telDugum(n, cast) {
  const t = n && n.tel;
  if (!t) { telKapat(); return; }
  kadro = cast || {};
  const ayni = aktif && aktif.ad === t.ad && gorunur;
  telBitir();
  aktif = { ad: t.ad, tur: t.tur === 'grup' ? 'grup' : 'dm' };
  el.play.classList.add('tel'); ustBosluk();
  el.tel.dataset.tur = aktif.tur;
  if (!ayni) {
    el.akis.textContent = ''; uyeler = []; sonGonderen = null; sonKisi = null; gorunur = false; el.play.classList.remove('telgor');
    saat = saatTahmin(n);
    const gun = document.createElement('div'); gun.className = 'tel-gun'; gun.textContent = 'Bugün'; el.akis.appendChild(gun);
  }
  el.ad.textContent = t.ad;
  const ilk = [...t.ad.replace(/[^\p{L}\p{N} ]/gu, '').trim()][0] || '•';
  const genel = t.ad === 'Mesajlar';   // birden çok kişiden gelen mesajlar: sohbet listesi gibi
  el.av.textContent = aktif.tur === 'grup' || genel ? '' : ilk.toLocaleUpperCase('tr');
  el.av.className = 'tel-av' + (aktif.tur === 'grup' ? ' grup' : genel ? ' genel' : '');
  const k = Object.keys(kadro).find(x => (kadro[x].ad || '') === t.ad);
  el.av.style.backgroundColor = genel ? '#2a3942' : k ? hx(kadro[k].renk) : hashRenk(t.ad);
  el.saat.textContent = saatYaz(saat);
  altBaslik();
}
export const telAcik = () => !!aktif && gorunur;
export const telDugumde = () => !!aktif;

// Anlatıcı satırı: telefonu açabilir, içindeki mesaj alıntılarını telefona düşürür.
export function telAnlati(metin, onceki) {
  if (!aktif) return;
  telBitir();
  const list = alintilar(metin, onceki);
  if (!gorunur && (list.length || TETIK.test(metin))) goster();
  ekle(list);
}
// Karakter satırı: telefon açıksa mesaj balonu olur (true döner).
export function telSatir(k, metin, onceki) {
  if (!aktif) return false;
  if (!gorunur) { if (!TETIK.test(onceki || '')) return false; goster(); }
  telBitir();
  const c = kadro[k] || {};
  ekle([{ kim: { k, ad: c.ad || k, renk: hx(c.renk) }, t: metin, ses: /sesli mesaj|sesi|hoparlör|kayıt/i.test(onceki || '') }]);
  return true;
}
// Seçim "mesaj yaz" tarzındaysa yazılacak metni döner.
export function mesajSecimi(t) {
  if (!aktif) return null;
  const m = t.match(/^([^“]*)“([^”]+)”/);
  if (m && /yaz|gönder|cevap|yanıt|mesaj/i.test(m[1])) return m[2];
  return null;
}
export function telGonder(metin) { goster(); telBitir(); balon({ kim: 'ben', t: metin }); }

export function telKapat() {
  telBitir(); aktif = null; gorunur = false;
  el.play.classList.remove('tel', 'telgor');
}
