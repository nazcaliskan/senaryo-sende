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

// Kedi Gitti, Fidye Geldi · sezonluk dizi. Kanon: docs/KEDI_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_sultan, e_ali, e_tolga (klasik), e_viral (komik), e_sokak (sapma), e_kayip (buruk), e_fidye (karanlık).
export default { id: 'kedi', ad: 'Kedi Gitti, Fidye Geldi', kategori: ['Gizem', 'Romantik'], tur: 'Polisiye komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#c87a2a', set: 'yali',
  ozet: 'Bir hafta sonu için İstanbul’un en ünlü kedisine bakıcı oldun; sabah yalıda bir açık pencere, bir kedi tüyü ve kapının altında bir not: “Sultan bizde. İki milyon. Yetmiş iki saat. Polis yok.”',
  cast: {
    begum: { ad: 'Begüm Hanım', renk: 0xc8a0c0, sac: 0xd8c8a0, ek: ['topuz'], ruj: 2, fem: true, yas: 'orta' },
    nihat: { ad: 'Uşak Nihat Bey', renk: 0x1a1a24, sac: 0xd0ccc4, ek: ['kravat', 'ceket'], yas: 'yasli' },
    ali: { ad: 'Dr. Ali', renk: 0x4a8a8a, sac: 0x2a1c14, ek: [], yas: 'genc' },
    tolga: { ad: 'Komiser Yardımcısı Tolga', renk: 0x2a2a34, sac: 0x1a1410, ek: ['ceket'], yas: 'genc' },
    fikriye: { ad: 'Fikriye Teyze', renk: 0x6a3a5a, sac: 0xc8c4be, ek: ['topuz'], fem: true, yas: 'yasli' },
    can: { ad: 'Can', renk: 0xe0e0e0, sac: 0xb08a4a, ek: [], yas: 'genc' },
    lara: { ad: 'Lara', renk: 0xe86aa0, sac: 0xe0c070, ek: ['uzun'], fem: true, yas: 'genc' },
    necmi: { ad: 'Pire Necmi', renk: 0x5a4a3a, sac: 0x3a3a3a, ek: ['biyik', 'sapka'], yas: 'orta' }
  },
  iliskiler: {
    ali: { ad: 'Dr. Ali' }, tolga: { ad: 'Tolga' },
    begum: { ad: 'Begüm Hanım', tur: 'guven' }, nihat: { ad: 'Nihat Bey', tur: 'guven' }, fikriye: { ad: 'Fikriye Teyze', tur: 'guven' }, takip: { ad: 'Sultan’ın Takipçileri', tur: 'guven' }
  },
  deliller: {
    fidye: { ad: 'Fidye notu', t: 'Yalının kendi kâğıdına basılmış fidye notu: ışığa tutunca köşede Begüm Hanım’ın arması, filigran. Not içeriden yazılmış.' },
    kamera: { ad: 'Sahil kamerası', t: 'Sarıyer sahilindeki bir balıkçının kamerası, gece 03.12: yalının iskelesinden bir botla ayrılan iki kişi, birinin kucağında bir taşıma çantası, öbürünün kolunda pahalı bir saat.' },
    cip: { ad: 'Çip kaydı', t: 'Barınağın çip okuyucusu: Sultan’ın çipi pazartesi gece Rumelifeneri yolunda bir kez okunmuş. Okutan cihaz bir veteriner kliniğine değil, bir “evcil hayvan ithalat” firmasına kayıtlı.' },
    sigorta: { ad: 'Sigorta poliçesi', t: 'Sultan Mahmut adına iki hafta önce yapılmış beş milyonluk hayat ve kaçırılma sigortası. Lehdar: Begüm Hanım. Başvuruyu yapan ve imzalayan: yeğeni Can, vekâleten.' },
    mama: { ad: 'Japon maması', t: 'Nişantaşı’nda tek bir dükkânda satılan Japon ton balıklı mama. Sultan’ın tek yediği. Kaybolduktan sonraki gün Nihat Bey nakit ödeyerek altı kutu almış.' },
    tuy: { ad: 'Beyaz tüy', t: 'Can’ın arabasının arka koltuğunda, bir taşıma çantasının fermuarına takılmış uzun, beyaz bir tüy. Dr. Ali’nin büyütecinde: Van kedisi.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Açık Pencere', ...bolum1, cast: cast1 },
    { ad: 'Polis Yok', ...bolum2, cast: cast2 },
    { ad: 'Mama Teyzeler', ...bolum3, cast: cast3 },
    { ad: 'Barınak', ...bolum4, cast: cast4 },
    { ad: 'Pire Necmi', ...bolum5, cast: cast5 },
    { ad: 'Beş Milyonluk Kedi', ...bolum6, cast: cast6 },
    { ad: 'Güzellik Yarışması', ...bolum7, cast: cast7 },
    { ad: 'Uşağın Sırrı', ...bolum8, cast: cast8 },
    { ad: 'Son Vapur', ...bolum9, cast: cast9 },
    { ad: 'Sultan', ...bolum10, cast: cast10 }
  ] }] };
