// Cümle yardımcıları (altyazı parçaları ve yönetmen için): cümlelere bölme, cümle puanı, salt betim.
//
// Not (Aralık 2026, "bunlar çok konuşuyor, basıyorsun" bildirimi): metni oynarken kendiliğinden kısaltmak denendi ve
// bırakıldı. Salt betim cümlelerini/satırlarını atmak metni yalnızca ~%2-3 kısaltıyor ama gizem hikâyelerinde ipucu
// taşıyan cümleleri de götürüyordu ("Tanık: Hayri Kaya.", "Sol üst köşede … aynı ince çizgi.", "Kırk yedi. Elindeki
// kâğıtta altmış üç.") ve geride bağlamsız cümle bırakıyordu ("Gözleri çerçevenin dışında bir yere bakıyor.").
// Akıcılık bunun yerine sunumla sağlanır: altyazı parçaları (altyazi.js), kamera ve ara planlar (yonetmen.js), araya
// girme (tepki.js), biraz daha çevik altyazı ve seslendirme hızı. Metin yazıldığı gibi kalır.

// ---------------------------------------------------------------- cümleler
// Cümlelere böler: . ! ? … sonrası boşluk ve büyük harf / tırnak; tırnak içi bölünmez. Noktalama cümlede kalır.
export function cumleler(metin) {
  const t = String(metin || '').trim(); if (!t) return [];
  const out = []; let bas = 0, tirnak = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    let kapanis = false;
    if (c === '“') tirnak++; else if (c === '”') { tirnak = Math.max(0, tirnak - 1); kapanis = /[.!?…]/.test(t[i - 1] || ''); }
    else if (c === '"') { kapanis = tirnak && /[.!?…]/.test(t[i - 1] || ''); tirnak = tirnak ? 0 : 1; }
    if (tirnak) continue;
    if (c === '.' || c === '!' || c === '?' || c === '…' || kapanis) {
      let j = i + 1;
      while (j < t.length && /[.!?…”"’)]/.test(t[j])) j++;
      if (j >= t.length) break;
      if (t[j] !== ' ') continue;
      let k = j; while (k < t.length && t[k] === ' ') k++;
      // sonraki cümle büyük harf, rakam, tırnak ya da yer tutucu ({ad}) ile başlamalı (kısaltma, "3. kat" bölünmez)
      if (k < t.length && /[\p{Lu}\d“"‘{(—–-]/u.test(t[k]) && !/\b(?:Dr|Av|Prof|Sn|No|vb|vs|bkz)\.$/u.test(t.slice(bas, j))) {
        if (/\d\.$/.test(t.slice(bas, j)) && /\d/.test(t[k])) continue;
        out.push(t.slice(bas, j).trim()); bas = k; i = k - 1;
      }
    }
  }
  const son = t.slice(bas).trim(); if (son) out.push(son);
  return out;
}

const kelime = s => (String(s).match(/[\p{L}\p{N}]+/gu) || []).length;
const SOL = '(?<![\\p{L}])', SAG = '(?![\\p{L}])';
const BETIM = new RegExp(SOL + '(?:ışı[kğ]|ışıl|gölge|rüzgâr|rüzgar|koku|kokuyor|kokusu|gökyüzü|bulut|dalga|sis|duvar|perde|tavan|lamba|avize|halı|zemin|parke|gıcırd|uğulda|vızılt|tıkırt|hışırt|yansı|parıl|loş|karanlık|serin|sıcak|nem|toz|buğu|çiseli|ufuk)', 'iu');
const OLAY = /(?:para|polis|mesaj|telefon|arıyor|aradı|anahtar|zarf|mektup|ölü|öldü|kan|silah|yalan|sır|gizli|söz|karar|imza|kayıp|kayboldu|kaçıyor|kaçtı|çalıyor|bağır|ağlı|vur|düş|kapıyı|açıyor|kapatıyor|bakıyor|uzatıyor|fısıld|gülüyor|susuyor)/iu;
const SEN = new RegExp(SOL + '(?:sen|sana|seni|senin|sende|senden|kendin)' + SAG + '|[ıiuü]yorsun' + SAG + '|(?:sın|sin|sun|sün|dın|din|dun|dün|tın|tin|tun|tün)' + SAG, 'iu');

// Cümle puanı: yüksek olan kalır. adlar: düğümdeki karakter adları (küçük harf).
export function cumlePuani(s, i, adlar = []) {
  let p = 0; const k = kelime(s), kucuk = s.toLocaleLowerCase('tr');
  if (/[“”"]/.test(s)) p += 3;
  if (/\?/.test(s)) p += 2;
  if (/\{ad\}|\{Kh\}|\{kh\}|\{evlat\}/.test(s) || adlar.some(a => a && kucuk.includes(a))) p += 3;
  if (SEN.test(s)) p += 2;
  if (OLAY.test(s)) p += 1.5;
  if (/\d/.test(s) || /(?<![\p{L}])saat(?![\p{L}])/iu.test(s)) p += 1;
  if (BETIM.test(s)) p -= 1.5;
  if (k <= 4) p += 1;           // kısa vurucu cümle ucuzdur
  if (k >= 18) p -= 1;
  if (i === 0) p += 1.5;        // konu cümlesi
  return p;
}

// Salt betim cümlesi: mekânı/ışığı/sesi/kokuyu anlatır, başka bir şey taşımaz (alıntı, soru, ad, oyuncunun eylemi,
// olay sözcüğü, sayı, benzetme yok). Yönetmen bu cümleyle açılan anlatıda kamerayı mekânda gezdirir (ara plan).
const BENZETME = new RegExp(SOL + '(?:gibi|sanki|meğer|herhalde|galiba)' + SAG, 'iu');
export function saltBetim(s, adlar = []) { return BETIM.test(s) && !BENZETME.test(s) && cumlePuani(s, 1, adlar) + 1.5 < 1.5; }
