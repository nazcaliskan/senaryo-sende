import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3, sonlar } from './bolum3.js';

// Fincandaki Büyü · mini dizi (3 bölüm). Eski kısa hikâye src/stories/fal.js'te duruyor; onun dört sonu
// (e1, e2, e3, e4) aynı kimlik, ad, ödül ve türle 3. bölümde ve `sonlar` sözlüğündedir.
export default { id: 'fal', ad: 'Fincandaki Büyü', tur: 'Fantastik gençlik', sure: 'mini dizi · 3 bölüm', renk: '#b98cf0', set: 'oda',
  ozet: 'On altıncı yaş günün. Anneannenden kalan bakır cezvede pişen kahvenin falı çıkmıyor, gerçek oluyor. Kelimesi kelimesine.',
  cast: {
    anne: { ad: 'Anneannen', renk: 0xb0567a, sac: 0xdcd8d2, ek: ['topuz'] },
    ece: { ad: 'Ece', renk: 0xe2b33c, sac: 0x3a2416, ek: ['uzun'] },
    kaan: { ad: 'Kaan', renk: 0x2f4a6b, sac: 0x1a1410, ek: ['ceket', 'pantolon'] },
    defne: { ad: 'Defne', renk: 0x8a2f4f, sac: 0x5a2e1a, ek: ['uzun'] }
  },
  sonlar,
  iliskiler: { kaan: { ad: 'Kaan' }, ece: { ad: 'Ece' } },
  deliller: {
    harfler: { ad: 'Saptaki harfler', t: 'Cezvenin sapında S ve N harfleri, aralarında ortasından çizilmiş küçük bir kalp.' },
    ikiz_fincan: { ad: 'İkiz fincan', t: 'Defne’nin mineli fincanı, kesendeki fincanın ikizi. Biri ne duyarsa öteki de duyar.' },
    eski_fotograf: { ad: '1974 fotoğrafı', t: 'Saniye ve Nermin, okul gösterisi, 1974. Birinin elinde cezve, ötekinin elinde fincan.' }
  },
  sezonlar: [{ ad: 'Mini dizi', bolumler: [
    { ad: 'On Altı', ...bolum1, cast: cast1 },
    { ad: 'Kelimesi Kelimesine', ...bolum2, cast: cast2 },
    { ad: 'Okul Gösterisi', ...bolum3, cast: cast3 }
  ] }] };
