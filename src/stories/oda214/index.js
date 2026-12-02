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

// Fısıltı Kutusu · sezonluk dizi (10 bölüm). Kanon, bayraklar, çözüm: docs/ODA214_KANON.md.
export default { id: 'oda214', ad: 'Fısıltı Kutusu', tur: 'Kampüs gizemi', sure: 'sezonluk dizi · 10 bölüm', renk: '#5fb3a8', set: 'oda',
  ozet: 'İstanbul’daki ilk dönemin. Yurtta 214 numaralı odadasın. Vizelerden önceki gece oda arkadaşın çantasını alıp gidiyor; aynı saatte kampüsün anonim itiraf hesabı herkesin sırlarını yazmaya başlıyor.',
  cast: {
    ekin: { ad: 'Ekin', renk: 0x6a7686, sac: 0x1a1410, ek: ['ceket', 'pantolon'] },
    sarp: { ad: 'Sarp', renk: 0x1f2f4a, sac: 0x2a1a10, ek: ['ceket'] },
    ilgaz: { ad: 'Ilgaz', renk: 0x7a4a2a, sac: 0x3a2414, ek: ['pantolon'] },
    su: { ad: 'Su', renk: 0xe8a0b8, sac: 0xc89a5a, ek: ['uzun'], ruj: 2 },
    baris: { ad: 'Barış', renk: 0xe0b020, sac: 0x1a1410, ek: ['sapka'] },
    nurten: { ad: 'Nurten Abla', renk: 0x6a4a7a, sac: 0x5a3a2a, ek: ['topuz'] },
    annen: { ad: 'Annen', renk: 0x8a5a4a, sac: 0x3a2a20, ek: ['topuz'] },
    haydar: { ad: 'Haydar Bey', renk: 0x4a4a3a, sac: 0x9a948c, ek: ['biyik', 'ceket'] },
    remzi: { ad: 'Remzi Usta', renk: 0xf0ece4, sac: 0xc8c4bc, ek: ['onluk', 'biyik'] },
    mudur: { ad: 'Cengiz Bey', renk: 0x3a4250, sac: 0x6a6a6a, ek: ['kravat', 'ceket'] },
    gulay: { ad: 'Gülay Hoca', renk: 0x2a3a3a, sac: 0x8a8a8a, ek: ['topuz', 'ceket'] }
  },
  iliskiler: { sarp: { ad: 'Sarp' }, ilgaz: { ad: 'Ilgaz' }, ekin: { ad: 'Ekin', tur: 'guven' }, nurten: { ad: 'Nurten Abla', tur: 'guven' },
    su: { ad: 'Su', tur: 'guven' }, baris: { ad: 'Barış', tur: 'guven' } },
  deliller: {
    not_ayna: { ad: 'Aynadaki not', t: 'Ekin’in sarı notu: “Profesör’ü sula. Kimseye söyleme. Defterime dokunma.” Altında bastırılıp silinmiş bir kelime: “Özür.”' },
    kart_saat: { ad: 'Turnike kaydı', t: 'Ekin’in kartı 03:17 gönderisinden elli beş dakika sonra, 04:12’de çıkış okutmuş. Bir daha giriş yok.' },
    baba_mesaj: { ad: 'Babanın mesajı', t: 'Ekin’in laptopuna düşen mesaj: “Cumartesi geliyorum yavrum. Doğum gününe. Annen pastayı yaptı. Burslu evladımı göreceğim.”' },
    firin_fis: { ad: 'Fırın fişi', t: 'Ekin’in montunun cebinde bir haftalık ücret fişi: “Sabah Fırını, Moda. Gece vardiyası, 00:00-06:00.”' },
    herkez: { ad: '“Herkez”', t: 'Fısıltı Kutusu’nun gönderilerinde “herkes” hep “herkez” diye yazılıyor. Hep aynı hata.' },
    saat_317: { ad: 'Saat 03:17', t: 'Fısıltı Kutusu’nun bütün gönderileri gece tam 03:17’de düşüyor. Zamanlanmış değil: o saatte biri uyanık ve elle atıyor.' },
    kayit_dondurma: { ad: 'Dondurulmuş kayıt', t: 'Sarp’ın öğrenci işlerinde gördüğü ekran: Ekin’in kaydı bahar döneminde donduruldu. Ekin geçen dönemden beri öğrenci değil.' },
    burs_defteri: { ad: 'Mavi defter', t: 'Ekin’in defterinde Yıldız Vakfı’nın yolladığı her burs, tarihiyle yazılı. Hiçbiri harcanmamış. Sayfanın başında: “Geri ödenecek.”' },
    sari_kilif: { ad: 'Sarı yansıma', t: 'Fısıltı Kutusu’nun parti gecesi attığı fotoğrafta, camda çekenin yansıması: sarı bir telefon kılıfı.' },
    su_firin: { ad: 'Sabah rutini', t: 'Su’nun arşivlenmiş bir hikâyesi: “Moda 05:02 #sabahrutini”. Arkada Sabah Fırını’nın vitrini. Ekin oradaydı; Su da.' },
    dm_dil: { ad: 'İhbar mesajı', t: 'Ekin’i ihbar eden asıl mesaj: “Gerçekten çok kritik, herkes bilmeli.” Herkes doğru yazılmış. Bunu hesabın sahibi yazmadı.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Yurtta İlk Gece', ...bolum1, cast: cast1 },
    { ad: 'Saksıdaki Not', ...bolum2, cast: cast2 },
    { ad: 'Kırk İki Gönderi', ...bolum3, cast: cast3 },
    { ad: 'Sabaha Karşı', ...bolum4, cast: cast4 },
    { ad: 'Adressiz Zarf', ...bolum5, cast: cast5 },
    { ad: 'Işıklar Sönmeden', ...bolum6, cast: cast6 },
    { ad: 'Şafak Seferi', ...bolum7, cast: cast7 },
    { ad: 'Yüze Söylenmeyen', ...bolum8, cast: cast8 },
    { ad: 'Üçü On Yedi Geçe', ...bolum9, cast: cast9 },
    { ad: 'Herkesin Önünde', ...bolum10, cast: cast10 }
  ] }] };
