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
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    bolum1,
    { ad: 'Söz Verilmişti', ...bolum2, cast: cast2 },
    { ad: 'Dedenin Defteri', ...bolum3, cast: cast3 }, { ad: 'Vadesi Gelen', ...bolum4, cast: cast4 }, { ad: 'Kumdaki İzler', ...bolum5, cast: cast5 }, { ad: 'Tanıdık İmza', ...bolum6, cast: cast6 },
    { ad: 'Alev Gecesi', ...bolum7, cast: cast7 }, { ad: 'Kırk Yıllık İtiraf', ...bolum8, cast: cast8 }, { ad: 'Eşikteki Misafir', ...bolum9, cast: cast9 }, { ad: 'Mühür Kalkınca', ...bolum10, cast: cast10 }
  ] }] };
