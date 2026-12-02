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

export default { id: 'pencere', ad: 'Aşk-ı Nâtamam', tur: 'Romantik dram', sure: 'sezonluk dizi · 10 bölüm', renk: '#f08aa8', set: 'apartman',
  ozet: 'Yeni dairenin karşı penceresinden her gece aynı şarkı çalıyor ve hep aynı notada susuyor; üçüncü gece, iki pencere arasındaki çamaşır ipinde sana yazılmış bir not asılı.',
  cast: {
    aras: { ad: 'Aras', renk: 0x2c3e5a, sac: 0x1c1410, ek: ['ceket'] },
    deniz: { ad: 'Deniz', renk: 0x8a5a3a, sac: 0x5a2d16, ek: ['onluk'] },
    ege: { ad: 'Ege', renk: 0x1c1c22, sac: 0x2a1c14, ek: ['ceket', 'pantolon'] },
    nermin: { ad: 'Nermin Hanım', renk: 0x7a3f6a, sac: 0xd9d6d0, ek: ['topuz'] }
  },
  guven: { aras: 2, deniz: 2, ege: 2, nermin: 2 },
  iliskiler: { aras: { ad: 'Aras' }, deniz: { ad: 'Deniz' }, ege: { ad: 'Ege' } },
  deliller: {
    dilekce: { ad: 'Başvuru formu', t: 'Riskli yapı başvurusu fırtınanın ertesi sabahı yedi kırkta, bir malik tarafından, elden ve bütün bina için yapılmış; ekinde bodrumun dibinden çekilmiş bir kolon fotoğrafı var.' },
    catlak: { ad: 'Bodrumdaki çatlak', t: 'Bodrumdaki kolonun çatlağı tebeşirle işaretlenmiş; yanında bir tarih ve küçük bir çapa çizimi var.' },
    vekalet: { ad: 'Kâmil Bey’in vekâleti', t: 'Yedi numaranın sahibi Kâmil Bey, yıllar önce bütün işleri için Nermin Hanım’a vekâlet vermiş.' },
    defne_listesi: { ad: 'Defne’nin listesi', t: 'Defne’nin fiyat listesi başvurudan iki gün sonra hazırlanmış; şirket haberi herkesle aynı anda, kapıdaki mühürden öğrenmiş.' },
    basvuru_no: { ad: 'Kapı numarası', t: 'Başvuru formunun gri bandın altında kalmayan köşesinde, başvuranın adresinde tek bir rakam okunuyor: daire bir.' },
    seyir_defteri: { ad: 'Seyir defteri', t: 'Bayram Bey’in seyir defterinde fırtına gecesi: Bodrum su aldı. Kolon. Çocuklar uyuyor. Haber verilecek. Kaptan en son iner.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'İpteki Not', ...bolum1, cast: cast1 },
    { ad: 'Yanlış Pencere', ...bolum2, cast: cast2 },
    { ad: 'Şarkının Sonu', ...bolum3, cast: cast3 },
    { ad: 'Açılmamış Mektuplar', ...bolum4, cast: cast4 },
    { ad: 'Kasım Ayazı', ...bolum5, cast: cast5 },
    { ad: 'Susan Pencere', ...bolum6, cast: cast6 },
    { ad: 'Piyanodaki Zarf', ...bolum7, cast: cast7 },
    { ad: 'Üç Davet', ...bolum8, cast: cast8 },
    { ad: 'Erguvanlar Açarken', ...bolum9, cast: cast9 },
    { ad: 'Gül Ağacına Dilek', ...bolum10, cast: cast10 }
  ] }] };
