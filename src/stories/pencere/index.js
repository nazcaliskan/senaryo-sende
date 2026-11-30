import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { sonlar } from './sonlar.js';

export default { id: 'pencere', ad: 'Karşı Pencere', tur: 'Romantik dram', sure: 'sezonluk dizi · 3 bölüm', renk: '#f08aa8', set: 'apartman',
  ozet: 'Yeni dairenin karşı penceresinden her gece aynı şarkı çalıyor ve hep aynı notada susuyor; üçüncü gece, iki pencere arasındaki çamaşır ipinde sana yazılmış bir not asılı.',
  cast: {
    aras: { ad: 'Aras', renk: 0x2c3e5a, sac: 0x1c1410, ek: ['ceket'] },
    deniz: { ad: 'Deniz', renk: 0x8a5a3a, sac: 0x5a2d16, ek: ['onluk'] },
    ege: { ad: 'Ege', renk: 0x1c1c22, sac: 0x2a1c14, ek: ['ceket', 'pantolon'] },
    nermin: { ad: 'Nermin Hanım', renk: 0x7a3f6a, sac: 0xd9d6d0, ek: ['topuz'] }
  },
  guven: { aras: 2, deniz: 2, ege: 2, nermin: 2 },
  iliskiler: { aras: { ad: 'Aras' }, deniz: { ad: 'Deniz' }, ege: { ad: 'Ege' } },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Yeni Daire', ...bolum1, cast: cast1 },
    { ad: 'Yanlış Anlama', ...bolum2, cast: cast2 },
    { ad: 'Son Şarkı', ...bolum3, cast: cast3 }
  ] }] };
