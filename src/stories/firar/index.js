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

// Babaanne Firarda · sezonluk dizi. Kanon: docs/FIRAR_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_zeytin, e_kaptan, e_muhur (klasik), e_midilli (sapma), e_canli (komik), e_bayram_bitti (karanlık), e_bos_sandalye, e_hayir (buruk).
// Gizli ölçerler: kacis, vasi (iliskiler'de yok). Karar omurgası: docs/FIRAR_KANON.md

export default { id: 'firar', ad: 'Babaanne Firarda', kategori: ['gundelik', 'Romantik'], tur: 'Gündelik hayat · yol komedisi', sure: 'sezonluk dizi · 10 bölüm', renk: '#d9608a', set: 'sokak',
  ozet: 'Bayram için ailecek köye yola çıkıyorsunuz; ilk molada babaannen ortadan kayboluyor, camda tek bir not kalıyor: “Evleniyorum. Aramayın.”',
  cast: {
    nebahat: { ad: 'Babaannen', renk: 0x9a7ab8, sac: 0xe2ded8, ek: ['topuz'], ruj: 1, yas: 'yasli' },
    husnu: { ad: 'Hüsnü Kaptan', renk: 0x1e2a4a, sac: 0xe8e6e0, ek: ['biyik', 'ceket', 'sapka'], yas: 'yasli' },
    baba: { ad: 'Baban', renk: 0x5a6070, sac: 0x8a8680, ek: ['biyik'] },
    anne: { ad: 'Annen', renk: 0xb0604a, sac: 0x3a2418, ek: ['topuz'] },
    gonul: { ad: 'Gönül Hala', renk: 0x2a7a6a, sac: 0x9a3a1c, ek: ['uzun'], ruj: 2, yas: 'orta' },
    efe: { ad: 'Efe', renk: 0x2a2a30, sac: 0x1a1410, ek: [] },
    baris: { ad: 'Barış', renk: 0xd8dce4, sac: 0x2a1c14, ek: ['ceket'] },
    nehir: { ad: 'Nehir Muhtar', renk: 0x6a7a3a, sac: 0x4a2a14, ek: ['uzun', 'pantolon'] },
    turan: { ad: 'Turan Amca', renk: 0x6a4a30, sac: 0x9a9690, ek: ['biyik', 'ceket'] },
    haluk: { ad: 'Haluk Bey', renk: 0x3a4a5a, sac: 0x5a5650, ek: ['kravat'] },
    doktor: { ad: 'Dr. Sinan', renk: 0xe8ecf0, sac: 0x2a2018, ek: [] },
    memur: { ad: 'Nikâh Memuru Fikret Bey', renk: 0x4a4a52, sac: 0xb8b4ae, ek: ['kravat', 'ceket'] }
  },
  iliskiler: {
    baris: { ad: 'Barış' }, nehir: { ad: 'Nehir' },
    nebahat: { ad: 'Babaannen', tur: 'guven' }, baba: { ad: 'Baban', tur: 'guven' }, efe: { ad: 'Efe', tur: 'guven' }
  },
  deliller: {
    mektup: { ad: '1965 mektubu', t: 'Hüsnü’nün on dokuz yaşındaki Nebahat’e yazdığı, hiç cevaplanmamış mektup. Zarfın üstünde Nebahat’in annesinin el yazısı: “Verilmeyecek.”' },
    kooperatif: { ad: 'Kooperatif defteri', t: 'Son üç yıl Nebahat Hanım’ın zeytinliğinden gelen bütün zeytin, kooperatife Turan’ın adıyla teslim edilmiş. Parası da onun hesabına yatmış.' },
    banka: { ad: 'İpotek ihtarnamesi', t: 'Bankadan babaanneye gelen yazı: zeytinlik üzerindeki ipotek borcu ödenmezse icra yoluyla satış başlatılacak. Borçlu: Turanoil Zeytinyağları.' },
    vekalet: { ad: 'Vekâletname', t: 'Edremit noterinde 14 Mart 2021 tarihli genel vekâletname. Nebahat Hanım, oğlu Turan’a her türlü tapu, ipotek ve satış yetkisi vermiş.' },
    epikriz: { ad: 'Hastane epikrizi', t: '14 Mart 2021, Balıkesir: Nebahat Hanım’a sabah iki gözden katarakt ameliyatı yapılmış, akşama kadar iki gözü kapalı, bantlı kalmış.' },
    tapu: { ad: 'Tapu kaydı', t: 'Zeytinliğin tapusunda 2022 tarihli ipotek şerhi: alacaklı banka, borçlu Turanoil. Malik Nebahat Hanım hiçbir şey imzaladığını hatırlamıyor.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Sabah Beşte Yola Çıkılır', ...bolum1, cast: cast1 },
    { ad: 'Konum Atmam', ...bolum2, cast: cast2 },
    { ad: 'Oda Yedide Biri Horluyor', ...bolum3, cast: cast3 },
    { ad: 'Cunda’da Kimse Yok', ...bolum4, cast: cast4 },
    { ad: 'Torpidodaki Kimlik', ...bolum5, cast: cast5 },
    { ad: 'Arife Akşamı', ...bolum6, cast: cast6 },
    { ad: 'Bayramlaşma', ...bolum7, cast: cast7 },
    { ad: 'Saat Kaç Babaanne?', ...bolum8, cast: cast8 },
    { ad: 'Kına Gecesi', ...bolum9, cast: cast9 },
    { ad: 'Evet mi, Hayır mı?', ...bolum10, cast: cast10 }
  ] }] };
