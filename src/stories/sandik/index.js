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

// Sandıktan Babam Çıktı · sezonluk dizi. Kanon: docs/SANDIK_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_muhtar, e_deniz, e_oguz (klasik), e_kura (komik), e_aza (sapma), e_bostan, e_vapur (buruk), e_rezidans (karanlık).
// Gizli ölçerler: sehir (Levent'e dönüş isteği), cevdet (Cevdet'in vicdanı). Karar omurgası: docs/SANDIK_KANON.md
export default { id: 'sandik', ad: 'Sandıktan Babam Çıktı', kategori: 'gundelik', tur: 'Gündelik hayat · mahalle seçimi komedisi', sure: 'sezonluk dizi · 10 bölüm', renk: '#2e8b57', set: 'kuzguncuk',
  ozet: 'Kira üç katına çıkınca Kuzguncuk’taki baba evine dönüyorsun; ilk akşam emekli postacı baban balkondan bütün mahalleye bağırıyor: “Muhtar adayıyım!” Seçime otuz gün var, kampanya müdürü sensin.',
  cast: {
    tahsin: { ad: 'Baban Tahsin', renk: 0x6a5a3a, sac: 0x9a968e, ek: ['biyik'], yas: 'yasli' },
    nuran: { ad: 'Annen Nuran', renk: 0x8a3a4a, sac: 0x4a2a1a, ek: ['topuz'], yas: 'orta' },
    cevdet: { ad: 'Muhtar Cevdet', renk: 0x2a2a34, sac: 0x3a3a3a, ek: ['biyik', 'ceket'], yas: 'orta' },
    deniz: { ad: 'Deniz', renk: 0xd8a03a, sac: 0x2a1810, ek: ['uzun'], fem: true, yas: 'genc' },
    oguz: { ad: 'Oğuz', renk: 0x3a5a3a, sac: 0x2a1c14, ek: ['sakal'], yas: 'genc' },
    hayriye: { ad: 'Hayriye Teyze', renk: 0x4a3a6a, sac: 0xe8e4de, ek: ['topuz'], yas: 'yasli' },
    semih: { ad: 'Semih', renk: 0x1a1a24, sac: 0x1a1410, ek: [], yas: 'genc' },
    murat: { ad: 'Müteahhit Murat', renk: 0x1e2a4a, sac: 0x1a1410, ek: ['kravat', 'ceket'], yas: 'orta' },
    aysen: { ad: 'Ayşen Hanım', renk: 0x3a4a5a, sac: 0x5a3a1c, ek: ['topuz', 'ceket'], fem: true, yas: 'orta' }
  },
  iliskiler: {
    deniz: { ad: 'Deniz' }, oguz: { ad: 'Oğuz' },
    baba: { ad: 'Baban', tur: 'guven' }, anne: { ad: 'Annen', tur: 'guven' }, oy: { ad: 'Oylar', tur: 'guven' }
  },
  deliller: {
    zarf: { ad: 'Tapu Müdürlüğü zarfı', t: 'Babanın yirmi yıl önce dağıttığı mektupları hatırladığı defteri: 2019’dan beri Muhtar Cevdet’e her ay aynı inşaat şirketinden, “Kuzguncuk Yapı”dan zarf gelmiş. Bir postacı her zarfı hatırlar.' },
    hayalet: { ad: 'Hayalet seçmenler', t: 'Seçmen listesinde bakkalın adresine kayıtlı kırk bir kişi. Bakkalın üstünde tek bir oda var. Kırk bir kişi tek odada oturmuyor.' },
    plan: { ad: 'Rezidans planı', t: 'Murat Bey’in ofisinden çıkan imar taslağı: Kuzguncuk Bostanı’nın yerine “Kuzguncuk Rezidans · 48 daire · otopark.” Onay kutusunda muhtarlık kaşesi için boş bir yer.' },
    ses: { ad: 'Murat’ın sesli mesajı', t: 'Murat Bey’in Cevdet’e sesli mesajı: “Seçimden sonra bostan bizim. Postacıyı kafaya takma, emekli adam, iki afiş asar, yorulur.”' },
    foto: { ad: 'Gece ölçümü', t: 'Gece yarısı bostanda iki adam, bir ölçüm aleti, bir fener. Biri Cevdet’in tespihini sallıyor. Fotoğrafı Hayriye Teyze’nin kedisinin tasması kamerasından.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Kirayla Gelen Felaket', ...bolum1, cast: cast1 },
    { ad: 'Bir Vesikalık, İki İmza', ...bolum2, cast: cast2 },
    { ad: 'Afiş Gecesi', ...bolum3, cast: cast3 },
    { ad: 'Kahvehane Münazarası', ...bolum4, cast: cast4 },
    { ad: 'Bostan', ...bolum5, cast: cast5 },
    { ad: 'Kırk Bir Hayalet', ...bolum6, cast: cast6 },
    { ad: 'Vapurda Miting', ...bolum7, cast: cast7 },
    { ad: 'Tansiyon', ...bolum8, cast: cast8 },
    { ad: 'Yasak Başladı', ...bolum9, cast: cast9 },
    { ad: 'Sandık', ...bolum10, cast: cast10 }
  ] }] };
