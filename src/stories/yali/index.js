import { bolum1 } from './bolum1.js';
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

// Yalı mı Yâr mı? · 1. sezon planı: SEZON1_YALIDAKI_SIR.md
// Düğümü olmayan bölümler menüde "yakında" görünür.
export default { id: 'yali', ad: 'Yalı mı Yâr mı?', tur: 'Yalı draması', sure: 'sezonluk dizi', renk: '#e0a04a', set: 'yali',
  ozet: 'Babaannen yalının kime kalacağını açıklayacağı gece kapı çalıyor ve içeri, seni düğüne bir hafta kala terk eden adam giriyor.',
  cast: { muzeyyen: { ad: 'Müzeyyen Hanım', renk: 0x6b3f8f, sac: 0xd9d6d0, ek: ['topuz'] }, kenan: { ad: 'Kenan', renk: 0x22355e, sac: 0x2a1c14, ek: ['kravat'] },
    hatice: { ad: 'Hatice Kalfa', renk: 0x3f7a5a, sac: 0x9a948c, ek: ['topuz', 'onluk'] }, selim: { ad: 'Selim', renk: 0x4a4f5c, sac: 0x1c1410, ek: ['kravat'] } },
  sonlar,
  // 2026-12: deliller (defterde görünür). g_* olanlar 10. bölümde açılan sonların işaretleri.
  deliller: {
    senet_satir: { ad: 'Senedin satırı', t: '1984 senedinin imza boşluğuna sonradan yazılmış öncelik satırı.' },
    vekalet: { ad: 'Ölü adamın vekâleti', t: 'İpotek, 2004’te ölen Rıfat Efendi’nin vekâletiyle, Perihan Sayar’ın imzasıyla verilmiş.' },
    sumen: { ad: 'Kurutma kâğıdı', t: 'Tarabya’daki gazinoda bulundu. Aynada senedin satırı okunuyor.' },
    dekont: { ad: 'P.S. Danışmanlık dekontları', t: 'Arslan Otelleri on bir ay boyunca Perihan Sayar’a para ödemiş. İlki ipotekten bir ay önce.' },
    mor_mektup: { ad: 'Mor mektuplar', t: 'Babaannenin kırk yıl boyunca Nevzat’a yazdığı lavanta kokulu mektuplar.' },
    cakmak: { ad: 'Kırmızı çakmak', t: 'Yangın gecesi iskelede, ışıksız bir motor gittikten sonra bulundu.' },
    iz43: { ad: 'Kırk üç numara iz', t: 'Yangın gecesi mutfak kapısında. Sarıyer’deki izle aynı numara.' },
    g_kalfa: { ad: 'Hatice’nin kâğıdı', t: 'Hatice’nin kim olduğunu söyleyen bir kâğıt hâlâ duruyor ve Hatice sana güveniyor.' },
    g_hala: { ad: 'Kurulabilir sofra', t: 'Kenan kendi hesabını verdi, babaannen sana güveniyor. Herkes aynı sofraya oturabilir.' },
    g_imza: { ad: 'Selim’in tanığı', t: 'Selim sana güveniyor ve elinizde Arslan’ı savcılığa götürecek kâğıt var.' },
    g_kuller: { ad: 'Satılık yalı', t: 'Bu evde biri satmaya hazır. Kibrit de hazır.' }
  },
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    bolum1,
    { ad: 'Söz Verilmişti', ...bolum2, cast: cast2 },
    { ad: 'Dedenin Defteri', ...bolum3, cast: cast3 }, { ad: 'Vadesi Gelen', ...bolum4, cast: cast4 }, { ad: 'Kumdaki İzler', ...bolum5, cast: cast5 }, { ad: 'Tanıdık İmza', ...bolum6, cast: cast6 },
    { ad: 'Alev Gecesi', ...bolum7, cast: cast7 }, { ad: 'Kırk Yıllık İtiraf', ...bolum8, cast: cast8 }, { ad: 'Eşikteki Misafir', ...bolum9, cast: cast9 }, { ad: 'Mühür Kalkınca', ...bolum10, cast: cast10 }
  ] }] };
