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

// Yanlış Çanta, Doğru Durak · sezonluk dizi. Kanon: docs/CANTA_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_kuzey, e_duru, e_altin (klasik), e_hat (komik), e_ses (sapma), e_terfi (buruk), e_dokuzuncu (karanlık).
export default { id: 'canta', ad: 'Yanlış Çanta, Doğru Durak', kategori: ['Gerilim / Korku', 'Romantik'], tur: 'Gerilim · romantik komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#c8902a', set: 'sokak',
  ozet: 'Akşam metrobüsünde çantan karışıyor; eve gelip açtığında içinde bir altın günü kasası, titrek bir yazıyla “SAVCI BEY ARARSA AÇ” notu ve çalmaya başlayan eski bir telefon var.',
  cast: {
    kuzey: { ad: 'Kuzey', renk: 0x2e3e30, sac: 0x2a1a10, ek: ['ceket', 'pantolon'], yas: 'genc' },
    duru: { ad: 'Duru', renk: 0xd8703a, sac: 0x7a2c16, ek: ['uzun'], fem: true, yas: 'genc', ruj: 1 },
    sabahat: { ad: 'Sabahat Teyze', renk: 0x7a4a6a, sac: 0xe2ded8, ek: ['topuz'], yas: 'yasli' },
    fusun: { ad: 'Füsun Hanım', renk: 0x2a5a7a, sac: 0xc8a060, ek: ['topuz'], yas: 'yasli', ruj: 2 },
    rustem: { ad: 'Başkomiser Rüstem', renk: 0x4a4a40, sac: 0x8a8680, ek: ['biyik', 'ceket'], yas: 'orta' },
    serkan: { ad: 'Serkan Bey', renk: 0x223a5a, sac: 0x1a1410, ek: ['kravat'], yas: 'genc' },
    tayfun: { ad: 'Tayfun', renk: 0x3a3a3e, sac: 0x141010, ek: [], yas: 'genc' },
    cuneyt: { ad: 'Savcı Bey', renk: 0x1a1a24, sac: 0x4a4640, ek: ['kravat', 'ceket'], yas: 'orta' }
  },
  iliskiler: {
    kuzey: { ad: 'Kuzey' }, duru: { ad: 'Duru' },
    sabahat: { ad: 'Sabahat Teyze', tur: 'guven' }, rustem: { ad: 'Başkomiser', tur: 'guven' }, tayfun: { ad: 'Tayfun', tur: 'guven' }
  },
  deliller: {
    script: { ad: 'Arama metni', t: 'Savcı Bey’in konuşmaları bir çağrı merkezi metni gibi kurulmuş: karşılama, “görüşmemiz kayıt altındadır”, itiraz karşılama. “Polise giderim” diyene hazır cevap: “Polis de bizim ekipte, hanımefendi.”' },
    muzik: { ad: 'Bekleme müziği', t: 'Savcı Bey’in hattını beklemeye alınca çalan müzik Kargoyol’un bekleme müziğinin aynısı. On dördüncü saniyedeki cızırtı dahil. O kayıt yalnızca aynı santral sağlayıcısının müşterilerinde var.' },
    kart: { ad: 'Kişiye özel İstanbulkart', t: 'Kadıköy iskelesinde kuryenin düşürdüğü öğrenci İstanbulkart’ı. Fotoğraflı. “Tayfun K.” Son on dolum: Mecidiyeköy metrobüs durağı, hep sabah dokuzu çeyrek geçe.' },
    kayit: { ad: 'Sabahat Teyze’nin çağrı kaydı', t: 'Kargoyol sisteminde 14 Kasım’da Sabahat Teyze’yle senin yaptığın görüşmenin kaydı. Altında bir not: ertesi gün “ssezer” kullanıcısı bu kaydı ve kırk bir başka kaydı dışarı aktarmış.' },
    liste: { ad: '65 yaş üstü listesi', t: 'Dokuzuncu kattaki bir masada bulunan çıktı: “Kargoyol · 65+ · telefonla iletişim tercihli.” Altı yüz isim. Sütun başlıkları Kargoyol’un kendi sisteminin başlıkları. Sabahat Teyze otuz yedinci satırda.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Söğütlüçeşme’ye Kadar Ayakta', ...bolum1, cast: cast1 },
    { ad: 'Savcı Bey Hatta', ...bolum2, cast: cast2 },
    { ad: 'Teslimat Noktası', ...bolum3, cast: cast3 },
    { ad: 'Bekleme Müziği', ...bolum4, cast: cast4 },
    { ad: 'Altın Günü', ...bolum5, cast: cast5 },
    { ad: 'Dokuzuncu Kat', ...bolum6, cast: cast6 },
    { ad: 'Ortalama Görüşme Süresi', ...bolum7, cast: cast7 },
    { ad: 'Emekli Maaşı Günü', ...bolum8, cast: cast8 },
    { ad: 'Savcı Bey Sahnede', ...bolum9, cast: cast9 },
    { ad: 'Son Durak', ...bolum10, cast: cast10 }
  ] }] };
