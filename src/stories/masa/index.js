import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3, sonlar } from './bolum3.js';

export default { id: 'masa', ad: 'Yanlış Masa', tur: 'Romantik komedi', sure: 'mini dizi · 3 bölüm', renk: '#f07aa0', set: 'bahce',
  ozet: 'Kuzeninin nişan kahvaltısında seni “Bekârlar” masasına oturttular. Sağdıç seni organizatör sanıyor, yüzükleri bir martı kaptı ve düğüne bir ay var.',
  cast: {
    deniz: { ad: 'Deniz', renk: 0x2f5fa8, sac: 0x2a1c14, ek: ['kravat'] },
    nermin: { ad: 'Nermin Teyze', renk: 0xb0567a, sac: 0x8a2a2a, ek: ['topuz'], ruj: 2, far: 2 },
    toprak: { ad: 'Toprak', renk: 0x6b5a48, sac: 0x3a2a1c, ek: ['ceket'], aks: 'fotr' },
    ceren: { ad: 'Ceren', renk: 0xc8384a, sac: 0x9a4a22, ek: ['uzun'], ruj: 2 },
    ezgi: { ad: 'Ezgi', renk: 0xf4eee6, sac: 0x3a2214, ek: ['topuz'] }
  },
  iliskiler: { deniz: { ad: 'Deniz' }, toprak: { ad: 'Toprak' } },
  // Sonlar 3. bölümde; eski kısa hikâyenin sonları (e_dans, e_itiraf, e_liste, e_kac) aynı anahtarla korunur.
  sonlar,
  sezonlar: [{ ad: 'Mini Dizi', bolumler: [
    { ad: 'Nişan Kahvaltısı', ...bolum1, cast: cast1 },
    { ad: 'Kına Gecesi', ...bolum2, cast: cast2 },
    { ad: 'Düğün', ...bolum3, cast: cast3 }
  ] }] };
