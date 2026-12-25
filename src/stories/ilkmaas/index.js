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

// Annem Hâlâ KPSS Diyor · sezonluk dizi. Kanon: docs/ILKMAAS_KANON.md
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
export default { id: 'ilkmaas', ad: 'Annem Hâlâ KPSS Diyor', tur: 'Ofis dramı · romantik komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#e8a23a', set: 'ofis',
  ozet: 'Reklam ajansındaki ilk gününde çantanda annenin koyduğu KPSS kitabı, karşında aynı kadroyu isteyen bir stajyer, aşağıdaki kafede de eski sevgilin var.',
  cast: {
    kaan: { ad: 'Kaan', renk: 0x1e1e24, sac: 0x1a1410, ek: ['ceket'] },
    defne: { ad: 'Defne', renk: 0x3a7a8a, sac: 0x6a3a1c, ek: ['uzun'], ruj: 1 },
    nurten: { ad: 'Nurten Abla', renk: 0xb0303a, sac: 0x8a5a3a, ek: ['topuz'], ruj: 2, far: 1 },
    tolga: { ad: 'Tolga', renk: 0x6a7a4a, sac: 0x3a2a1c, ek: ['biyik'] },
    arda: { ad: 'Arda', renk: 0x3a6a4a, sac: 0x2a1c14, ek: ['onluk'] },
    anne: { ad: 'Annen', renk: 0x7a4a6a, sac: 0x4a2a1c, ek: ['topuz'] },
    baba: { ad: 'Baban', renk: 0x5a5a6a, sac: 0xaaa6a0, ek: ['biyik'] },
    selma: { ad: 'Selma Hanım', renk: 0xd8d0c8, sac: 0xd9d6d0, ek: ['topuz'], ruj: 1 },
    feride: { ad: 'Feride Hanım', renk: 0x2a4a6a, sac: 0x2a1c14, ek: ['ceket'], ruj: 2 },
    cem: { ad: 'Cem Parlak', renk: 0xc8c8d0, sac: 0x3a3a3a, ek: ['kravat'] },
    dayi: { ad: 'Dayın', renk: 0x6a5a48, sac: 0x9a9690, ek: ['biyik', 'kravat'] },
    sevgi: { ad: 'Sevgi', renk: 0xc87a9a, sac: 0x3a2214, ek: ['uzun'] }
  },
  iliskiler: { kaan: { ad: 'Kaan' }, arda: { ad: 'Arda' }, defne: { ad: 'Defne', tur: 'guven' }, anne: { ad: 'Annen', tur: 'guven' } },
  deliller: {
    yazim_hatasi: { ad: 'Yalnıkat', t: 'Parlak’a sızan sunumda marka adı “Yalnıkat” diye yanlış yazılmış. Bu hata yalnızca basılı üçüncü sürümde vardı; sızıntı kâğıttan.' },
    yazici_kaydi: { ad: 'Yazıcı kaydı', t: 'Perşembe 19.42: “misafir” kullanıcısı v3’ü beş kopya bastı. Dört istenmişti. Kayıtta kâğıt sıkışması yok.' },
    turnike: { ad: 'Turnike', t: 'Tolga baskı gecesi 19.50’de turnikeden çıktı ama puantaja 19.00-22.00 mesai yazdı. Basılı kopyalar 19.42’de çıkmıştı.' },
    kupa: { ad: 'Kulpu yapışık kupa', t: 'Parlak’ın “Kaynak_K” klasöründeki on sekizinci fotoğrafta, sızan sayfaların yanında beyaz bir kupa: “...EN İYİ ABİSİ”, kulpunun dibinde yapıştırıcı izi.' },
    gazoz: { ad: 'Eski sızıntı', t: 'Mezarlık’taki kâğıt: Tolga’nın geçen mart bir maden suyu için yazdığı “Her yudum bir mola.” Kavanoz müşteriyi kaybetti, üç ay sonra Parlak aynı cümleyle bir gazoz reklamı yaptı.' },
    cem_kaydi: { ad: 'Cem’in sesi', t: 'Köşe Kahve’de Cem Parlak’ın teklifini telefonunla kaydettin: “Tolga ucuzdur. Bir okul taksiti, bir bilet, on yıllık bir sessizlik.”' },
    kanarya: { ad: 'Kanarya', t: 'Dört kapanış karesinden C (“Beşinci dakika senin”) yalnızca Tolga’ya verildi. Parlak’ın güncellenmiş final sunumunun son karesi C.' }
  },
  // Sonlar 10. bölümde (sonlar.js): e_sahne, e_kalem, e_kose, e_memur, e_cay, e_yanlis, e_parlak.
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Seksen Altı Basamak', ...bolum1, cast: cast1 },
    { ad: 'Üçüncü Fikir', ...bolum2, cast: cast2 },
    { ad: 'Yedinci Sayfa', ...bolum3, cast: cast3 },
    { ad: 'Yazıcıdaki İz', ...bolum4, cast: cast4 },
    { ad: 'Turnikedeki Saat', ...bolum5, cast: cast5 },
   
    { ad: 'Ödünç Bardaklar', ...bolum6, cast: cast6 },
    { ad: 'Gömülü Fikirler', ...bolum7, cast: cast7 },
    { ad: 'Kanarya Susunca', ...bolum8, cast: cast8 },
    { ad: 'Kavanozun Dibi', ...bolum9, cast: cast9 },
    { ad: 'Kim Önce Söylerse', ...bolum10, cast: cast10 }
  ] }] };
