import { bolum1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3, sonlar } from './bolum3.js';

// Barış Masası · mini dizi (3 bölüm). Eski kısa hikâye src/stories/racon.js'ten büyüdü; sonlar (e1-e4) aynı anahtarla korunur.
//
// Gizem: Hüsnü Reis'in kehribar tespihini kim aldı?
//   Gerçek: Tahsin (Şahin Reis'in kardeşi, ailenin kâtibi) ışıklar söndüğünde tespihin ipini gümüş puro makasıyla kesti,
//   lavabo koridorunda Rüstem'e (Kadir Baba'nın yeğeni) verdi. Rüstem tespihi Cevdet'in yem kabına gömdü ("Sus kuzum"),
//   bir tanesini alıp vestiyerden oyuncunun ceketini çekti ve tanenin cebine koydu. Cevdet parlak tespihi perdenin
//   karnişindeki yuvasına taşıdı. Asıl ihanet: ikisi, iki ailenin ortak Eski Ambar'ını sahte imzalarla Mavi Körfez'e sattı;
//   barış senedi imzalanırsa ambarın kâğıtları açılacaktı.
//   Şalteri indiren Nejat'tır ama "sürpriz plak" sanmıştır (Tahsin'e borçlu). Leyla tespihin ipini geçen hafta dizmiştir.
// Kilit deliller (e1 için üçü birden): vestiyer_defteri, puro_makasi, ambar_sozlesmesi.
// Ölçerler: kadir (Kadir Baba'nın güveni / sadakatin), sahin (Şahin Reis'in güveni), leyla (kalp).
//
// YENİ KARAKTERLER: leyla (Leyla, Şahin Reis'in kızı), tahsin (Tahsin, Şahin'in kardeşi), rustem (Rüstem, Kadir'in yeğeni);
//   2. bölümde saniye (Vestiyerci Saniye). Papağan Cevdet bir kafes/aksesuar olarak anlatılır, konuşan karakter değildir.
// YENİ MEKÂN YOK: gazino (salon), gazino_ust (Nejat'ın üst kattaki odası), mahzen (gazinonun bodrumu), sokak (arka sokak),
//   iskele (Eski Ambar'ın iskelesi).
export default { id: 'racon', ad: 'Barış Masası', tur: 'Mafya draması', sure: 'mini dizi · 3 bölüm', renk: '#e0584f', set: 'gazino',
  ozet: 'Eski bir gazino, yirmi yıllık kavgayı bitirecek bir masa ve ışıklar söndüğünde kaybolan kehribar bir tespih. Sen Kadir Baba’nın sağ kolusun. Sabah ezanına kadar hırsızı bulamazsan, hırsız sen olacaksın.',
  cast: {
    kadir: { ad: 'Kadir Baba', renk: 0x16161c, sac: 0xb9b6b0, ek: ['biyik', 'kravat'] },
    sahin: { ad: 'Şahin Reis', renk: 0x6e1f2c, sac: 0x1c1410, ek: ['biyik'] },
    nejat: { ad: 'Gazinocu Nejat', renk: 0xe9e4d6, sac: 0x4a3524, ek: ['kravat'] },
    leyla: { ad: 'Leyla', renk: 0x1d2236, sac: 0x2a1810, ek: ['uzun'] },
    tahsin: { ad: 'Tahsin', renk: 0x4a3c2e, sac: 0x8a8480, ek: ['kravat', 'ceket'] },
    rustem: { ad: 'Rüstem', renk: 0x2f3440, sac: 0x1c1410, ek: ['ceket', 'pantolon'] }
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
    leyla_kupe: { ad: 'Kayıp küpe', t: 'Leyla’nın geçen hafta kaybettiği gümüş küpe, Cevdet’in perde karnişindeki yuvasında.' }
  },
  sonlar,
  sezonlar: [{ ad: 'Mini Sezon', bolumler: [
    { ad: 'Masa', ...bolum1 },
    { ad: 'Racon', ...bolum2, cast: cast2 },
    { ad: 'Sabah Ezanı', ...bolum3, cast: cast3 }
  ] }] };
