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

export default { id: 'evarkadasi', ad: 'Duvar İnce, Kira Kalın', tur: 'Gündelik dram', sure: 'sezonluk dizi · 10 bölüm', renk: '#e0a33c', set: 'ev',
  ozet: 'Kadıköy’de kapısını iki kez kilitleyen bir yabancıyla ev paylaşıyorsun: duvar ince, kira artıyor, dolaptakiler her gece biraz daha azalıyor.',
  cast: {
    ece: { ad: 'Ece', renk: 0xd9a441, sac: 0x2a1a10, ek: ['uzun'] },
    umut: { ad: 'Umut', renk: 0x3a5a7a, sac: 0x1c1410, ek: ['ceket'] },
    ege: { ad: 'Ege', renk: 0xc85a3a, sac: 0x6a3a1a, ek: ['onluk'] },
    nevzat: { ad: 'Nevzat Bey', renk: 0x5a5048, sac: 0xd0ccc4, ek: ['biyik', 'sapka'] },
    tolga: { ad: 'Tolga', renk: 0x2a2a30, sac: 0x1a1410, ek: ['kravat', 'ceket'] },
    saniye: { ad: 'Saniye Teyze', renk: 0x8a5a8a, sac: 0xd8d4cc, ek: ['topuz'] },
    anne: { ad: 'Annen', renk: 0x4a7a5a, sac: 0x3a2a20, ek: ['topuz'] },
    kaan: { ad: 'Kaan', renk: 0x7a7a80, sac: 0x1a1210, ek: ['pantolon'] },
    hulya: { ad: 'Hülya Hanım', renk: 0x9a3a4a, sac: 0x4a2a1a, ek: ['topuz'] }
  },
  iliskiler: { umut: { ad: 'Umut' }, ege: { ad: 'Ege' }, ece: { ad: 'Ece', tur: 'guven' }, nevzat: { ad: 'Nevzat Bey', tur: 'guven' }, kaan: { ad: 'Kaan', tur: 'guven' } },
  deliller: {
    kavanoz: { ad: 'Yıkanmış kavanoz', t: 'Kaybolan vişne reçelinin kavanozu gece dörtte yıkanıp geri kondu. Dibinde unlu bir parmak izi, kapağında “Teşekkür ederim.” Kapı dışarıdan yalnızca bir kez kilitliydi; Ece hep iki kez kilitler.' },
    koku: { ad: 'Merdivendeki koku', t: 'Nane sakızı ve keskin, biberli bir parfüm. Merdivenden senin kapına, oradan gardırobunun önüne kadar. Ne Ece’nin ne Nevzat Bey’in kokusu.' },
    kayit: { ad: 'Duvar_1', t: 'Umut’un mikrofonu salı sabahı 11.12’de senin evinden bir erkek sesi kaydetti: “Perdeler eski, atarız. Kız gece yok, öbürü okulda. Salı ve perşembe ev boş.” Arkada deklanşör sesleri.' },
    makosen: { ad: 'Islak makosen izi', t: 'Banyonun ıslak fayansında uzun, sivri burunlu bir makosen izi; topuğunda küçük bir çentik. Kombi bakımı günü Tolga’nın ayağından kaldı.' },
    kapusonlu: { ad: 'Kapüşonlu genç', t: 'İskelede, senin gri fakülte kapüşonlunu giymiş on yedi yaşlarında bir genç; simidinin yarısını cebine koydu. Ayağında eski beyaz spor ayakkabılar var, makosen değil.' },
    anahtar: { ad: 'Boş kırmızı ip', t: 'Nevzat Bey’in anahtarlığında altı numaranın yedeği kırmızı ipe bağlıydı. İp duruyor, halka açık, anahtar yok. Anahtarlığı her hafta “posta kutusuna bakmak için” alan tek kişi Tolga.' },
    defter: { ad: 'Saniye Teyze’nin defteri', t: 'Salı: “11.05: T. Tık tık. Sakız. Yukarı. 11.38: T. aşağı. Hızlı. Çok hızlı. Kapıyı açık bıraktı.” Ev o saatte boştu; Kaan Umut’la vapurdaydı. Kira zarfı o gün kayboldu.' },
    ilan: { ad: 'Günlük kiralık ilan', t: '“Moda’ya 5 dakika, tarihi Lale Apartmanı.” Ev sahibi: Tolga. Fotoğraflar salı sabahı çekilmiş: tezgâhta annenin folyolu börek tepsisi, köşede beyaz kira zarfı. Akşam zarf yoktu.' },
    tanik: { ad: 'Kaan’ın tanıklığı', t: 'Kaan çatı kapısının aralığından gördü: kırmızı ipli anahtar, gümüş yüzük kapıya “tık”, Ece’nin kapı kolu, “Kız uyuyor, hiçbir şey duymaz.” Annesinin izniyle yazıya ya da sese geçirildi.' }
  },
  // Sonlar 10. bölümde (sonlar.js): e_balkon, e_firin, e_yonetici, e_bavul, e_imza, e_onluk, e_kaan. Karar omurgası: docs/EVARKADASI_KANON.md
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Yeni Anahtar', ...bolum1, cast: cast1 },
    { ad: 'Yabancı El Yazısı', ...bolum2, cast: cast2 },
    { ad: 'Kapıdaki Yabancı', ...bolum3, cast: cast3 },
    { ad: 'Çatıdaki Misafir', ...bolum4, cast: cast4 },
    { ad: 'Kırmızı Damga', ...bolum5, cast: cast5 },
    { ad: 'Otogardan Gelen', ...bolum6, cast: cast6 },
    { ad: 'Gecelik Kiralık', ...bolum7, cast: cast7 },
    { ad: 'Yarım Kalan Önlük', ...bolum8, cast: cast8 },
    { ad: 'Dolaptaki İmza', ...bolum9, cast: cast9 },
    { ad: 'Masanın İki Ucu', ...bolum10, cast: cast10 }
  ] }] };
