import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { bolum4, cast as cast4 } from './bolum4.js';
import { bolum5, cast as cast5 } from './bolum5.js';
import { bolum6, cast as cast6 } from './bolum6.js';
import { bolum7, cast as cast7 } from './bolum7.js';
import { bolum8, cast as cast8 } from './bolum8.js';
import { bolum9, cast as cast9 } from './bolum9.js';
import { bolum10, cast as cast10 } from './bolum10.js';
import { sonlar } from './sonlar.js';

// Biz de Riskliyiz · Gündelik hayat dizisi. Kanon: docs/DONUSUM_KANON.md
// Feriköy'de 1971 yapımı Nilüfer Apartmanı'na kentsel dönüşüm kararı çıkar. Oyuncu annesinden kalan 5 numarada oturur.
export default { id: 'donusum', ad: 'Biz de Riskliyiz', kategori: 'gundelik', tur: 'Gündelik dram · komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#d9a441', set: 'apartman',
  ozet: 'Annenden kalan daireye riskli yapı kararı geliyor: yönetici imza topluyor, müteahhit baklava dağıtıyor, çatı katındaki kiracı her sabah kapına poğaça bırakıyor.',
  cast: {
    baran: { ad: 'Baran', renk: 0x3a6e5a, sac: 0x2a1a10, ek: ['onluk'] },
    hayriye: { ad: 'Hayriye Teyze', renk: 0x8a4a6a, sac: 0xe0dcd4, ek: ['topuz'] },
    necati: { ad: 'Necati Bey', renk: 0x4a5560, sac: 0xb0aca4, ek: ['biyik', 'ceket'] },
    gulsen: { ad: 'Gülşen', renk: 0xc0507a, sac: 0x8a2a1a, ek: ['uzun'] },
    haldun: { ad: 'Haldun', renk: 0x6a5a3a, sac: 0x2a2018, ek: ['biyik', 'pantolon'] },
    tuncay: { ad: 'Tuncay Bey', renk: 0x1a2430, sac: 0x3a3430, ek: ['ceket', 'kravat'] },
    tulay: { ad: 'Tülay', renk: 0x6a5a9a, sac: 0x4a2a1a, ek: ['topuz'] },
    ipek: { ad: 'Avukat İpek', renk: 0x2a3a6a, sac: 0x1a1210, ek: ['ceket', 'uzun'] },
    dogan: { ad: 'Doğan Bey', renk: 0xa07a30, sac: 0xd0ccc4, ek: ['sapka'] },
    hakan: { ad: 'Hakan', renk: 0x3a3a3a, sac: 0x1a1a1a, ek: ['ceket'] }
  },
  guven: { baran: 2, tulay: 2, komsu: 2 },
  iliskiler: { baran: { ad: 'Baran' }, tulay: { ad: 'Tülay', tur: 'guven' }, komsu: { ad: 'Komşular', tur: 'guven' } },
  deliller: {
    brut: { ad: 'Brüt metrekare', t: 'Taslak sözleşmenin yedinci maddesi yeni daireyi brüt doksan beş metrekare, ortak alan payı dahil diye yazıyor. Bugünkü dairenin neti doksan bir.' },
    ruhsat: { ad: 'Ruhsattan başlayan süre', t: 'Otuz aylık teslim süresi yıkımdan değil, yapı ruhsatının alındığı günden başlıyor. Ruhsat için hiçbir tarih yazılmamış.' },
    kira18: { ad: 'On sekiz ay', t: 'Müteahhidin kira yardımı on sekiz ayla sınırlı. Gecikme cezası maddesi yok, teminat da yok.' },
    protokol: { ad: 'Ek protokol', t: 'Necati Bey ile Tuncer Yapı arasında bir sayfa: yeni binanın zemin katındaki dükkân, yönetim hizmetleri karşılığı Necati Bey’e verilecek.' },
    tapu7: { ad: 'Yedi numaranın tapusu', t: 'Çatı katındaki yedi numara Hayriye Hacıoğlu adına kayıtlı. Hayriye Teyze’nin elinde iki daire, yani iki oy var.' },
    s1971: { ad: '1971 sözleşmesi', t: 'Hayriye Teyze’nin babasının, bostanı için imzaladığı ilk kat karşılığı sözleşme: üç daire sözü verilmiş, iki daire teslim edilmiş.' },
    bahcelievler: { ad: 'Bahçelievler şantiyesi', t: 'Tuncer Yapı’nın 2021’de yıktığı bir binanın sakinleri beş yıldır kirada. İnşaat dördüncü katta durmuş.' },
    banka: { ad: 'Banka yazısı', t: 'Tuncer Yapı’nın teminat mektubu talebini banka reddetmiş. Şirketin üç projesi durmuş.' },
    kayit: { ad: 'Kapıdaki kayıt', t: 'Tuncay Bey’in gece kapında sana kurasız güneye bakan daire ve yirmi dört ay kira yardımı teklif ettiği iki dakika kırk saniyelik kayıt.' }
  },
  // Sonlar 10. bölümde (sonlar.js).
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Kat Malikleri Kurulu', ...bolum1, cast: cast1 },
    { ad: 'Numune Daire', ...bolum2, cast: cast2 },
    { ad: 'Dört Dakikalık Sesli Mesaj', ...bolum3, cast: cast3 },
    { ad: 'Küçük Puntolar', ...bolum4, cast: cast4 },
    { ad: 'Müteahhidin Oğlu', ...bolum5, cast: cast5 },
    { ad: 'Noterde Saat On', ...bolum6, cast: cast6 },
    { ad: 'Yarım Hisse', ...bolum7, cast: cast7 },
    { ad: 'Üçte İki', ...bolum8, cast: cast8 },
    { ad: 'Boşaltma Gecesi', ...bolum9, cast: cast9 },
    { ad: 'Temel Atma', ...bolum10, cast: cast10 }
  ] }] };
