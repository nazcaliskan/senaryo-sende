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

export default { id: 'masa', ad: 'Yüzüğü Martı Kaptı', tur: 'Romantik komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#f07aa0', set: 'bahce',
  ozet: 'Kuzeninin nişanında seni Bekârlar masasına oturtuyorlar, sağdıç seni organizatör sanıyor, yüzükleri de bir martı kapıp gidiyor.',
  cast: {
    deniz: { ad: 'Deniz', renk: 0x2f5fa8, sac: 0x2a1c14, ek: ['kravat'] },
    nermin: { ad: 'Nermin Teyze', renk: 0xb0567a, sac: 0x8a2a2a, ek: ['topuz'], ruj: 2, far: 2 },
    toprak: { ad: 'Toprak', renk: 0x6b5a48, sac: 0x3a2a1c, ek: ['ceket'], aks: 'fotr' },
    ceren: { ad: 'Ceren', renk: 0xc8384a, sac: 0x9a4a22, ek: ['uzun'], ruj: 2 },
    ezgi: { ad: 'Ezgi', renk: 0xf4eee6, sac: 0x3a2214, ek: ['topuz'] },
    // Sezon uzatmasında (4-10) eklenen karakterler:
    bora: { ad: 'Bora', renk: 0x3a6a4a, sac: 0x1c1410, ek: ['kravat'] },
    saadet: { ad: 'Saadet Hanım', renk: 0x8a7aa8, sac: 0xcfcac4, ek: ['topuz'] },
    hilmi: { ad: 'Hilmi Bey', renk: 0x4a4f5c, sac: 0xd9d6d0, ek: ['biyik', 'ceket'] },
    sukran: { ad: 'Şükran Hanım', renk: 0x2a8a7a, sac: 0x3a1a3a, ek: ['topuz'], ruj: 2 }
  },
  iliskiler: { deniz: { ad: 'Deniz' }, toprak: { ad: 'Toprak' } },
  // Sezonun gizemi: aile grubuna "Martı Hesabı"ndan düşen gizli fotoğraflar (çözüm 10. bölümde).
  deliller: {
    ust_guverte: { ad: 'Üst güverte', t: 'Vapurdaki gizli fotoğraf yukarıdan, üst güvertenin kıçından çekildi. O sırada orada Bora ve Saadet Hanım vardı; bir de Toprak’ın boş kahve bardağı.' },
    parlama: { ad: 'Köşedeki parlama', t: 'Martı Hesabı’nın bütün fotoğraflarının sol üst köşesinde aynı ince ışık çizgisi var. Çatlak bir mercek bırakır bunu. Toprak’ın objektifleri temiz.' },
    cati_kugu: { ad: 'Çatıdaki kuğu', t: 'Gazinonun çatısında, bacanın dibinde nemli bir peçete kuğu. Yuvayı ilk fotoğraflayan oraya bizden önce çıktı ve bunu düşürdü.' },
    gozluk: { ad: 'Camdaki yansıma', t: 'Çatı gecesinin karesinde, sahil yolundaki otobüs durağının camına çekenin yansıması düşmüş: ufak tefek biri, boynunda zincirli bir gözlük parlıyor.' },
    zarf_koku: { ad: 'Zarftaki koku', t: 'Yastıktaki bej zarf naftalin ve kuru lavanta kokuyordu. Bir çekmecenin, bir örgü çantasının kokusu.' },
    bantli_lens: { ad: 'Bantlı telefon', t: 'Eski bir telefon: kamerasının camı çatlak, üstüne şeffaf bant yapıştırılmış.' }
  },
  // Sonlar 10. bölümde (sonlar.js); eski kısa hikâyenin sonları (e_dans, e_itiraf, e_liste, e_kac) ve 3. bölümün sonları
  // (e_kare, e_tac) aynı anahtarla korunur.
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Bekârlar Masası', ...bolum1, cast: cast1 },
    { ad: 'Kına Tepsisi', ...bolum2, cast: cast2 },
    { ad: 'Madde Dört', ...bolum3, cast: cast3 },
    { ad: 'Ada Vapuru', ...bolum4, cast: cast4 },
    { ad: 'İki Kişilik Süit', ...bolum5, cast: cast5 },
    { ad: 'Kuruluş Yemeği', ...bolum6, cast: cast6 },
    { ad: 'Kırmızı Işık', ...bolum7, cast: cast7 },
    { ad: 'Martının Yuvası', ...bolum8, cast: cast8 },
    { ad: 'Boş Çerçeve', ...bolum9, cast: cast9 },
    { ad: 'Herkesin Bir Yeri', ...bolum10, cast: cast10 }
  ] }] };
