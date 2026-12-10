import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { bolum4, cast as cast4 } from './bolum4.js';
import { bolum5, cast as cast5 } from './bolum5.js';
import { bolum6, cast as cast6 } from './bolum6.js';
import { bolum7, cast as cast7 } from './bolum7.js';
import { bolum8, cast as cast8 } from './bolum8.js';
import { bolum9, cast as cast9 } from './bolum9.js';
import { bolum10, cast as cast10, sonlar } from './bolum10.js';

// Telve Yalan Söylemez · sezonluk dizi (10 bölüm). Kanon ve bayraklar: docs/FAL_KANON.md.
// Eski kısa hikâye src/stories/fal.js'te duruyor; sonları (e1-e6) aynı kimlik, ad, ödül ve türle 10. bölümde ve `sonlar`
// sözlüğünde. e7 (Kelimeye Kelime, buruk) sezonla gelen yeni son.
export default { id: 'fal', ad: 'Telve Yalan Söylemez', tur: 'Fantastik gençlik', sure: 'sezonluk dizi · 10 bölüm', renk: '#b98cf0', set: 'oda',
  ozet: 'On altıncı yaş gününde anneannenden kalan bakır cezvede pişen kahvenin falı çıkmıyor, kelimesi kelimesine gerçek oluyor.',
  cast: {
    anne: { ad: 'Anneannen', renk: 0xb0567a, sac: 0xdcd8d2, ek: ['topuz'] },
    ece: { ad: 'Ece', renk: 0xe2b33c, sac: 0x3a2416, ek: ['uzun'] },
    kaan: { ad: 'Kaan', renk: 0x2f4a6b, sac: 0x1a1410, ek: ['ceket', 'pantolon'] },
    defne: { ad: 'Defne', renk: 0x8a2f4f, sac: 0x5a2e1a, ek: ['uzun'] }
  },
  sonlar,
  iliskiler: { kaan: { ad: 'Kaan' }, ece: { ad: 'Ece' }, arda: { ad: 'Arda' } },
  deliller: {
    harfler: { ad: 'Saptaki harfler', t: 'Cezvenin sapında S ve N harfleri, aralarında ortasından çizilmiş küçük bir kalp.' },
    ikiz_fincan: { ad: 'İkiz fincan', t: 'Defne’nin mineli fincanı, kesendeki fincanın ikizi. Biri ne duyarsa öteki de duyar.' },
    eski_fotograf: { ad: '1974 fotoğrafı', t: 'Saniye ve Nermin, okul gösterisi, 1974. Birinin elinde cezve, ötekinin elinde fincan.' },
    kartvizit: { ad: 'Gümüş Fincan kartı', t: 'Lâl Hanım’ın gazino kartı. Arkasında, cezvenin sapındakinin aynısı, ortasından çizik bir kalp.' },
    sise_ozur: { ad: 'Özür şişesi', t: 'Lâl Hanım’ın kutusunda “özür · S.” etiketli elli yıllık şişe. Etiketlerin gümüş mürekkebi kartın arkasındaki kalbinkiyle aynı.' },
    uc_kiz: { ad: 'Üç kızlı fotoğraf', t: 'Nermin’in dolabından: Saniye, Nermin ve kenarda yarısı kesik üçüncü bir kız. Bileğinde zincir, ucunda minicik gümüş bir cezve. Arkada S, N, L; L’nin üstü çizilip silinmeye çalışılmış.' },
    ocak_defteri: { ad: 'Ocak defteri, 1974', t: 'Saniye’nin kaydının altındaki ikinci kayıt yırtılmış. Yırtığın kenarında gümüş mürekkep ve elli yıllık kahverengi bir saç teli. Kenar notu: Üçüncü kız kuliste ağladı. Fincanı yoktu. Cezvesi vardı.' },
    program_1974: { ad: 'Arşivdeki program', t: 'Okul arşivindeki 1974 programı: Kapanış şarkısı: Saniye ve Nermin. Fotoğraflar: Leman Sarraf. Burada kimsenin adının üstü çizili değil.' },
    negatif: { ad: 'Kulis negatifi', t: 'Leman Sarraf’ın filminden tek kare: kulisteki aynanın önünde ağlayan bir kız, avucunda zincirli küçük bir cezve. Fotoğrafı kendi kendine çekmiş.' },
    leman_kaydi: { ad: 'Yırtık sayfa', t: 'Ocak defterinin eksik yarısı, gümüşün mahzeninde bir fanusun altında: Gümüş · Leman · 1974 · “Saniye ile Nermin hiç barışmasın.” Bedel: Leman.' }
  },
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Bakır Cezve', ...bolum1, cast: cast1 },
    { ad: 'Bedeli Olan Dilek', ...bolum2, cast: cast2 },
    { ad: 'Perde Açılırken', ...bolum3, cast: cast3 },
    { ad: 'Raftaki Şişeler', ...bolum4, cast: cast4 },
    { ad: 'Söylenmeyen Kelime', ...bolum5, cast: cast5 },
    { ad: 'Elli Yıllık Sayfa', ...bolum6, cast: cast6 },
    { ad: 'İlk Hayır', ...bolum7, cast: cast7 },
    { ad: 'İki Sandalye', ...bolum8, cast: cast8 },
    { ad: 'Vedasız Gidilmez', ...bolum9, cast: cast9 },
    { ad: 'Telve Kurumadan', ...bolum10, cast: cast10 }
  ] }] };
