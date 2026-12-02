import { bolum1 } from './bolum1.js';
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

// Hesab-ı Kehribar · sezonluk dizi (10 bölüm). Eski kısa hikâye src/stories/racon.js'ten büyüdü; sonlar (e1-e6) aynı
// anahtarla korunur, e7 yeni. Sonlar sonlar.js'te; 10. bölümde ("Tespih Masada") kullanılır. Kanon ve bölüm notları: docs/RACON_KANON.md.
//
// Gizem 1 (tespih): Tahsin (Şahin Reis'in kardeşi, kâtip) ışıklar söndüğünde ipi gümüş puro makasıyla kesti, lavabo
//   koridorunda Rüstem'e (Kadir Baba'nın yeğeni) verdi. Rüstem tespihi Cevdet'in yem kabına gömdü, bir taneyi oyuncunun
//   ceketine koydu; Cevdet tespihi perdenin karnişindeki yuvasına taşıdı. İkisi Eski Ambar'ı sahte imzalarla Mavi Körfez'e
//   sattı. Şalteri indiren Nejat'tır ama "sürpriz plak" sanmıştır.
// Gizem 2 (yangın, 3. bölümün sonunda başlar): Mavi Körfez'in sahibi Ferit, Kara Cemil'in oğlu. Kırk bir yıl önce
//   "kehribar gecesi" Hüsnü Reis ile genç Kadir, Cemil'i kâğıt oyununda yendi (Kadir maça kızını işaretledi; Cemil'in destesi
//   zaten işaretliydi) ve Mualla Hanım'ı özgür bıraktı; ambarın tapusu Mualla'nın adına yazıldı. Saniye (Cemil'in kız
//   kardeşi) Mualla'yı kayıkla Kumru Ada'ya kaçırdı, kırk bir yıl sakladı. Ferit taş dolu sandıkları sigortalattı, barış
//   sabahı 05.35'te vapurunu ambarın iskelesine yanaştırıp ambarı yaktırdı (yağ şişeleri mahzenden, Saniye'nin bilmeden
//   verdiği anahtarla).
// Kilit deliller: e1 için klasik üç (vestiyer_defteri, puro_makasi, ambar_sozlesmesi) + sigorta_policesi, seyir_defteri.
// Ölçerler: kadir (Kadir Baba'nın güveni / sadakatin), sahin (Şahin Reis'in güveni), leyla (kalp).
//
// KARAKTERLER: leyla, tahsin, rustem (1. bölüm), saniye (2. bölüm), ferit ve halit (4. bölüm), mualla (8. bölüm).
//   Papağan Cevdet bir kafes/aksesuar olarak anlatılır, konuşan karakter değildir. Kaptan Rıza, çarkçı Yusuf, şoför Hilmi
//   anlatıcı ağzından.
// YENİ MEKÂN YOK: gazino, gazino_ust, mahzen, sokak, iskele (Eski Ambar'ın içi dahil), vapur, vapur_guverte, hastane,
//   resmi_daire (karakol), bahce ve oda (Kumru Ada'daki köşk), gazino_bahce.
export default { id: 'racon', ad: 'Hesab-ı Kehribar', tur: 'Mafya draması', sure: 'sezonluk dizi · 10 bölüm', renk: '#e0584f', set: 'gazino',
  ozet: 'Eski bir gazino, yirmi yıllık kavgayı bitirecek bir masa ve ışıklar söndüğünde kaybolan kehribar bir tespih. Sen Kadir Baba’nın sağ kolusun. Sabah ezanına kadar hırsızı bulamazsan, hırsız sen olacaksın.',
  cast: {
    kadir: { ad: 'Kadir Baba', renk: 0x16161c, sac: 0xb9b6b0, ek: ['biyik', 'kravat'] },
    sahin: { ad: 'Şahin Reis', renk: 0x6e1f2c, sac: 0x1c1410, ek: ['biyik'] },
    nejat: { ad: 'Gazinocu Nejat', renk: 0xe9e4d6, sac: 0x4a3524, ek: ['kravat'] },
    leyla: { ad: 'Leyla', renk: 0x1d2236, sac: 0x2a1810, ek: ['uzun'] },
    tahsin: { ad: 'Tahsin', renk: 0x4a3c2e, sac: 0x8a8480, ek: ['kravat', 'ceket'] },
    rustem: { ad: 'Rüstem', renk: 0x2f3440, sac: 0x1c1410, ek: ['ceket', 'pantolon'] },
    saniye: { ad: 'Vestiyerci Saniye', renk: 0x5a2a36, sac: 0xa8a29a, ek: ['topuz'] },
    ferit: { ad: 'Ferit', renk: 0xe8e4da, sac: 0x3a2a1e, ek: ['ceket', 'kravat'] },
    halit: { ad: 'Komiser Halit', renk: 0x3a4250, sac: 0x9a948c, ek: ['biyik', 'sapka'] },
    mualla: { ad: 'Mualla Hanım', renk: 0xf0ece4, sac: 0xe6e2da, ek: ['topuz', 'orkide'] }
  },
  iliskiler: { leyla: { ad: 'Leyla' } },
  deliller: {
    kesik_ip: { ad: 'Kesik ipek', t: 'Tespihin gümüş imamesi masanın altında; ipek ipin ucu kopmamış, tek hamlede kesilmiş.' },
    leyla_ip: { ad: 'Leyla’nın ipi', t: 'Leyla tespihi geçen hafta babaannesinin bal rengi ipeğiyle yeniden dizmiş. O ip kendi kendine kopmaz.' },
    sigorta: { ad: 'İndirilmiş şalter', t: 'Işıklar yanmadı, söndürüldü: mahzendeki şalter elle indirilmiş.' },
    plak: { ad: 'Sürpriz plak', t: 'Karanlıkta çalan plak pikaba önceden konmuş. Nejat’tan bunu karşı masadan biri rica etmiş.' },
    papagan_sozu: { ad: 'Cevdet’in sözü', t: 'Papağan Cevdet ışıklar yandıktan sonra yeni bir söz öğrenmiş: “Sus kuzum, sus!”' },
    kafes_tozu: { ad: 'Yem kabındaki kehribar', t: 'Cevdet’in yem kabında kehribar kırıntıları ve bal rengi bir ipek parçası.' },
    arka_sokak: { ad: 'Arka sokaktaki alev', t: 'Tahsin arka sokakta birinin sigarasını yaktı. O kişinin bileğinde eski bir saat parladı.' },
    cepteki_tane: { ad: 'Cebindeki tane', t: 'Ceketinin cebinden kehribar bir tane çıktı. Onu oraya sen koymadın.' },
    nejat_borc: { ad: 'Nejat’ın senetleri', t: 'Nejat, Tahsin’e borçlu; gazinonun tapusu rehinde. Şalteri indirmesini isteyen Tahsin.' },
    vestiyer_defteri: { ad: 'Vestiyer defteri', t: 'On dört numaralı askıdaki ceketini gece yarısını yirmi geçe Rüstem almış, beş dakika sonra geri asmış.' },
    puro_makasi: { ad: 'Puro makası', t: 'Tahsin’in hiç kullanılmayan gümüş puro makasının ağzında bal rengi bir ipek lifi.' },
    ambar_sozlesmesi: { ad: 'Ambar sözleşmesi', t: 'Eski Ambar Mavi Körfez’e satılmış. İki ailenin imzası da sahte; şahit hanesinde Tahsin ve Rüstem.' },
    imza_noktasi: { ad: 'Noktasız K', t: 'Kadir Baba imzasındaki K harfinin içine hep bir nokta koyar. Sözleşmedeki imzada nokta yok.' },
    leyla_kupe: { ad: 'Kayıp küpe', t: 'Leyla’nın geçen hafta kaybettiği gümüş küpe, Cevdet’in perde karnişindeki yuvasında.' },
    yag_sisesi: { ad: 'Yakamoz şişesi', t: 'Yangın yerinde ağzı bezle tıkanmış, yarısı erimiş bir yağ şişesi. Etiketinde Yakamoz yazıyor; gazinonun mahzeninden.' },
    lamba_fitili: { ad: 'Sağlam lamba', t: 'Ambarın gaz lambası yangından sağ çıktı: camı çatlamamış, fitili sonuna kadar kısılmış. Yangın lambadan başlamadı.' },
    senet_devri: { ad: 'Senet devri', t: 'Tahsin, Nejat’ın senetlerini bir ay önce Mavi Körfez’e devretmiş. Gazinonun rehni artık Ferit’te.' },
    seker_kagidi: { ad: 'Şeker kâğıdı', t: 'Saniye Hanım’ın hiç atmadığı kesme şekerin kâğıdında Körfez Vapurları’nın mavi dümen amblemi.' },
    isaretli_kart: { ad: 'Maça kızı', t: 'Kırk bir yıllık bir maça kızı; sağ alt köşesinde tırnakla açılmış bir çentik. Kehribar gecesinin kâğıdı.' },
    sigorta_policesi: { ad: 'Sigorta poliçesi', t: 'Mavi Körfez ambardaki sandıkları yangından altı gün önce yüklü bir bedelle sigortalatmış. Sandıkların içi taştı.' },
    seyir_defteri: { ad: 'Seyir defteri', t: 'Ferit’in Beyaz Körfez vapuru yangın sabahı 05.35’te, tarifede olmadığı hâlde ambarın iskelesine yanaşmış, 05.48’de ayrılmış.' },
    bos_kasa: { ad: 'Boş kasa', t: 'Ambarın zemininde iki anahtarla açılan demir bir kasa. Yangından önce açılmış ve boşaltılmış.' },
    mualla_mektubu: { ad: 'Yanık mektup', t: 'Kasanın dibinde kalan mektup parçası: “...adada, Hüsnü Bey. Kimse bilmesin. M.”' },
    asil_tapu: { ad: 'Asıl tapu', t: 'Eski Ambar’ın kırk bir yıllık tapusu Mualla Hanım’ın adına. Ne Hüsnü’nün ne Kadir’in; satış baştan geçersiz.' },
    saniye_foto: { ad: 'Eski fotoğraf', t: 'Genç Saniye, Kara Cemil’in koluna girmiş. Arkasında onun el yazısı: “Ağabeyimle, iskelede.”' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Yirmi Yıl Sonra', ...bolum1 },
    { ad: 'Ezana Kadar', ...bolum2, cast: cast2 },
    { ad: 'Kırk Dakika', ...bolum3, cast: cast3 },
    { ad: 'Beyaz Vapur', ...bolum4, cast: cast4 },
    { ad: 'Kırk Bir Yıl Önce', ...bolum5, cast: cast5 },
    { ad: 'İşaretli Kart', ...bolum6, cast: cast6 },
    { ad: 'İki Kilit, İki Anahtar', ...bolum7, cast: cast7 },
    { ad: 'Adaya Giden Motor', ...bolum8, cast: cast8 },
    { ad: 'Oyma Sandalye', ...bolum9, cast: cast9 },
    { ad: 'Tespih Masada', ...bolum10, cast: cast10 }
  ] }] };
