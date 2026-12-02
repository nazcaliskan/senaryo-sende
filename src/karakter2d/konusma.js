// Konuşma ağzı (viseme): metnin hecelerine göre ağız şekli.
// Türkçede her hecede tek ünlü vardır; hece, ünlüden hemen önceki ünsüzle başlar (ka-lem, an-ne, ilk-baş-ta).
// Şekil hecenin ünlüsünden gelir: a/e geniş, o/ö/u/ü yuvarlak, ı/i yarı açık. Hece dudak ünsüzüyle (m, b, p) başlıyorsa
// ünlüden önce ağız kapanır. Noktalama işaretlerinde ağız kapanır (duraklama).
export const AGIZ = { DINLEN: 0, YARI: 1, GENIS: 2, YUVARLAK: 3, KAPALI: 4 };

const SESLI = 'aeıioöuüâîûê';
const HARF = /[a-zçğıöşüâîûê]/;
const DUDAK = 'mbp';
const kucukHarf = c => c.toLocaleLowerCase('tr-TR');
const unluSekli = c => ('aeâê'.includes(c) ? AGIZ.GENIS : 'oöuüû'.includes(c) ? AGIZ.YUVARLAK : AGIZ.YARI);

// Metnin karakter karakter ağız şekli (null: boşluk, önceki şekil sürer) ve hece sırası. Sonuç önbelleklenir.
const onbellek = new Map();
export function agizDizisi(metin) {
  metin = String(metin || '');
  const hazir = onbellek.get(metin); if (hazir) return hazir;
  const n = metin.length, out = new Array(n).fill(null), hece = new Array(n).fill(-1);
  let hn = 0;
  const t = [...metin].length === n ? kucukHarf(metin) : metin.toLowerCase();
  let i = 0;
  while (i < n) {
    const c = t[i];
    if (!HARF.test(c)) {
      if (/[.,!?;:…—–]/.test(c)) { out[i] = AGIZ.KAPALI; hece[i] = hn++; }
      i++; continue;
    }
    // kelime sınırları
    let j = i; while (j < n && HARF.test(t[j])) j++;
    const unluler = []; for (let x = i; x < j; x++) if (SESLI.includes(t[x])) unluler.push(x);
    if (!unluler.length) { for (let x = i; x < j; x++) { out[x] = DUDAK.includes(t[x]) ? AGIZ.KAPALI : AGIZ.YARI; hece[x] = hn; } hn++; i = j; continue; }
    // hece başlangıçları
    const bas = unluler.map((v, h) => (h === 0 ? i : (v - 1 > unluler[h - 1] ? v - 1 : v)));
    for (let h = 0; h < unluler.length; h++) {
      const s = bas[h], e = h + 1 < bas.length ? bas[h + 1] : j, v = unluler[h], sekil = unluSekli(t[v]);
      for (let x = s; x < e; x++) { out[x] = x !== v && DUDAK.includes(t[x]) ? AGIZ.KAPALI : sekil; hece[x] = hn; }
      hn++;
    }
    i = j;
  }
  const sonuc = { sekil: out, hece };
  if (onbellek.size > 400) onbellek.clear();
  onbellek.set(metin, sonuc);
  return sonuc;
}

// Metnin i. karakterindeki ağız şekli ve hece sırası (boşlukta bir önceki harfinki; metnin başında yarı açık).
export function agizBilgi(metin, i) {
  const { sekil, hece } = agizDizisi(metin);
  if (!sekil.length) return { sekil: AGIZ.DINLEN, hece: -1 };
  i = Math.max(0, Math.min(sekil.length - 1, Math.floor(i)));
  for (let x = i; x >= 0; x--) if (sekil[x] !== null) return { sekil: sekil[x], hece: hece[x] };
  return { sekil: AGIZ.YARI, hece: -1 };
}
export const agizSekli = (metin, i) => agizBilgi(metin, i).sekil;
// Aynı şekilli iki hece arka arkaya gelince araya girecek geçiş şekli (ağız bir an kapanıp yeniden açılsın).
export const ara = sekil => (sekil === AGIZ.YARI ? AGIZ.KAPALI : sekil === AGIZ.KAPALI ? AGIZ.YARI : AGIZ.YARI);
