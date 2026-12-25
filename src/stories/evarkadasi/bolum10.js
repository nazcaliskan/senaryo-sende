import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Duvar İnce, Kira Kalın · Bölüm 10 (sezon finali): "Masanın İki Ucu"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Pazartesi sabah onda Arabuluculuk Bürosu, oda 4. Arabulucu Gülten Hanım; Tolga ve avukatı; Leyla; kiracılar ve kefil. Nevzat Bey
// tekerlekli sandalyeyle, ya da noterde iptal ettirdiği vekâletle, ya da yalnızca el yazısı notuyla. Deliller sırayla masaya.
// Suçlama: doğru deliller (ilan + makosen izi / Kaan'ın tanıklığı / Umut'un kayıtları) Tolga'yı gösterir. Yanlış suçlama ya da
// kendini suçlamak evi kaybettirir; Tolga'nın teklifini kabul etmek karanlık sona çıkar. Sonra Lale Apartmanı'nda merdiven,
// Kaan'ın kararı, Nevzat Bey'e anahtar, annenin telefonu ve son gece. Sonlar sonlar.js'te.
//
// Mekânlar: resmi_daire (Arabuluculuk Bürosu), apartman (merdiven, sahanlık), ev (ev içi, balkon), kafe (Fincan; e_firin sonu).
// Önceki bölümlerden okunan bayraklar: nevzat_gel, noter_hastane, saglik, strateji_hepsi, strateji_uzlas, strateji_tuzak,
//   saniye_tanik, saniye_oku, ilan_kaydet, teklif_kayit, teklif_dusun, kaan_inan, ece_fakulte, ece_firin, ece_karar, izmir_online,
//   anne_para_al, anne_para_ret, anne_borc, sardunya, iz_foto.
// Deliller (koşul): delil_makosen, delil_tanik (doğru suçlama yolları); delil_ilan ve delil_kayit herkeste var.
// Bu bölümün bayrakları:
//   sirala / soru / uzlas_oku                 masadaki ilk söz
//   suc_makosen / suc_tanik / suc_kayit       doğru suçlama yolları
//   suc_kaan / suc_kendim                     yanlış suçlama / kendini suçlama (e_bavul)
//   imza_kart / imza_not                      Tolga'nın teklifini kabul (e_imza)
//   ozur / anahtar_nevzat / sardunya_madde    tutanağa eklenecek
//   kaan_kal / kaan_don / kaan_secer          Kaan'ın kararı
//   umut_cay2 / ege_kahve / saniye_yardim     merdivende
//   izmir_kabul / izmir_ret / anne_gel        annenin telefonu
//   son_umut / son_ege / son_toplanti / son_izmir   son gece
//   bavul_topla / bavul_bekle                 buruk yol
//   imza_at / imza_bakma                      karanlık yol

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g10soguk (masanın altında bir el); görev e10_masa (ödül: j6'da sonlara dair ipucu satırı), yan e10_yan.
//   j0 bölündü: g10kanit (kanıt, uzun konuşma; arabulucuya zemini göster: kira sözleşmesi ya da Nevzat'ın vekâlet notu; suçlamaya dokunmaz) -> j0b.
//   g10_zemin / g10_zemin_yok (j2'de anılır). j3 süreli karar (varsayılan kaan_secer). g10sohbet (sohbet): Nevzat Bey hastaneye dönerken yazıyor
//   -> g10_nevzat_iyi / g10_nevzat_kotu (j6). j5 bölündü: g10ara (ara, annene görüntülü evi gezdir) -> j5b; g10_ev_tam / g10_ev_yok (j5b). j5'teki annen satırları anlatıcıya alındı.
//   Suçlama düğümüne (j1) ve sonlara dokunulmadı.
export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Salı sabahının saatlerini Leyla’nın dosyasına dizdin.', 'g9_zaman_tam'],
    ['Kaan yazılı beyan verdi. Annesi kırmızı kalemle bir virgül düzeltip imzaladı.', 'kaan_tanik'],
    ['Kaan anlattı, sen kaydettin.', 'kaan_ses'],
    ['Gece yarısı Tolga’nın kapısını yüzüne kapattın.', 'teklif_ret'],
    ['Tolga’ya “düşüneceğim” dedin. Kartviziti cebinde.', 'teklif_dusun'],
    ['Tolga’nın teklifini kaydettin.', 'teklif_kayit'],
    ['Pazartesi, saat on. Arabuluculuk Bürosu, oda dört.']],
  gorevler: [
    { id: 'e10_masa', ad: 'Masanın iki ucu', alt: 'Oda dört. Karşında Tolga. Yanında bir aile, bir terzi, bir duvar komşusu.',
      adimlar: [{ id: 'zemin', ad: 'Arabulucuya zemini göster' }, { id: 'soz', ad: 'Masada ilk sözü al' }, { id: 'nevzat', ad: 'Nevzat Bey’e cevap ver' }, { id: 'ev', ad: 'Annene evi gezdir' }], gerek: 3,
      odul: { set: 'e10_masa', not: 'Kapının altından bir kâğıt girdi. Saniye Teyze’nin el yazısı: “Defter kapandı. Yenisi açıldı.”' } },
    { id: 'e10_yan', ad: 'Merdiven', yan: true, alt: 'Tutanağa bir madde, merdivende bir öğle.',
      adimlar: [{ id: 'madde', ad: 'Tutanağa bir madde ekle' }, { id: 'merdiven', ad: 'Merdivende birinin yanına otur' }],
      odul: { not: 'Sahanlıktaki fesleğenin üçüncü çubuğuna biri yeni bir kâğıt bağladı: “Sulandı.”' } }],
  nodes: {
    g10soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Yuvarlak bir masanın altında bir el bir dizine dokunuyor, sonra çekiliyor.'],
      [N, 'Masanın üstünde bir dosya. Sırtında bir etiket: “Altı numara.”'],
      [N, 'Karşıda biri gülümsüyor. Kırk iki basamak yukarıda bir balkonda sardunyalar bekliyor.']],
      next: 'j0' },

    j0: { set: 'resmi_daire', mood: G, bolum: 'Bölüm 10 · Masanın İki Ucu', on: ['tolga', 'ece', 'hulya'], lines: [
      [N, '“Kiracı, kira zarfını kendisi kaybetmiş ve ev sahibini suçlamaktadır.” Tolga’nın avukatı bu cümleyi okurken kapı açılıyor. Herkes kapıya dönüyor.'],
      [N, 'Arabuluculuk Bürosu, oda 4. Buzlu camlar, oval masa, köşede su sebili. Saat on biri beşi değil, onu iki geçeyi gösteriyor, neyse ki. Masanın başında gri saçlı, sakin arabulucu Gülten Hanım.'],
      [N, 'Sabah sekizde hep birlikte çıktınız. Otuz dokuzuncu basamağa kimse basmadı. Saniye Teyze kapısında, kucağında Paşa: “Gidin, ben arkadan gelirim, dizlerim yavaş.” Bakkal kepengi açarken selam verdi.'],
      [N, 'Gece Fırını’nın önünde Cemal Abi bir poşet uzattı: “Aç arabuluculuk olmaz.” Ece duvardaki kadına bir an baktı, sonra yürüdü.'],
      [N, 'Masanın bir tarafında Tolga: lacivert takım, tıraşlı yüz, gümüş yüzük, makosenler. Yanında kalın dosyalı genç bir avukat. Sakız yok ama odada yine nane kokusu var.'],
      [N, 'Öbür tarafta sen. Yanında fırından doğruca gelmiş, unlu, yeşil hırkalı Ece. Onun yanında kefil olarak Hülya Hanım. En uçta Leyla, dosyası önünde.'],
      [N, 'Umut koridorda, kulaklığı boynunda, ayakkabı kutusu kucağında. Ege de jüriden önce uğramış, elinde iki simit. Kapı kapanırken ikisi de sana başını sallıyor.'],
      [N, 'Kapıda bir hemşire ve tekerlekli sandalye. Yelekli, şapkalı, dizinde battaniyeyle Nevzat Bey, arkasında Şule. Şapkasını çıkarıyor: “Günaydın. Ben ev sahibiyim. Geç kaldım, kalbim yüzünden.”', 'nevzat_gel'],
      [N, 'Tolga amcasını görünce kalkıyor, oturuyor, yine kalkıyor. Nevzat Bey ona bakmıyor bile. Hemşire sandalyeyi senin tarafa itiyor. Nevzat Bey: “Ben kiracılarımın tarafındayım.”', 'nevzat_gel'],
      [N, 'Kapıda noter mühürlü bir zarfla Şule: “Babamın azilnamesi. Cuma hastanede düzenlendi. Tolga Ersoy’un vekâleti sona erdi.” Tolga’nın avukatı dosyasını yavaşça kapatıyor.', 'noter_hastane'],
      [N, 'Tolga bembeyaz, sonra toparlanıyor: “Amcam hasta, ne imzaladığını bilmiyor.” Şule uzun uzun bakıyor: “Bu sefer gözlüğü vardı. Ben taktım.”', 'noter_hastane'],
      [N, 'Bir kurye Nevzat Bey’in mavi tükenmezle yazdığı notun aslını getiriyor: “Bu vekâleti geri alıyorum.” Tolga’nın avukatı “Henüz noterde değil” diye fısıldıyor. Ama oda notu çoktan duydu.', 'saglik'],
      [N, 'Gülten Hanım sana bakıyor: “Karşı taraf zarfı sizin kaybettiğinizi söylüyor. Siz ne diyorsunuz? Acele yok. Ama burada her söz kayda geçer.”'],
      [N, 'Leyla’yla kartları açık oynamaya karar vermiştiniz. Dosya önünde, sırayla dizili.', 'strateji_hepsi'],
      [N, 'Leyla’yla bir uzlaşma metni hazırlamıştınız: TÜFE, zarfın iadesi, vekâletin bitişi. Kâğıt dosyanın en üstünde.', 'strateji_uzlas'],
      [N, 'Önce Tolga’yı konuşturmaya karar vermiştiniz. Avukatı ilk cümleyi okudu bile. Tuzak kuruldu.', 'strateji_tuzak'],
      [N, 'Gülten Hanım tarafları tanıtıyor: kiracılar, kefil, malik, malikin vekili. Tolga “vekil” kelimesinde gülümsüyor. Henüz.']],
      next: 'g10kanit' },

    j0b: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya'], lines: [
      [N, 'Ece masanın altında elini bir saniye dizine koyup çekiyor. Hülya Hanım gözlüğünü takıyor. Saat onu üç geçiyor. Söz sende.']],
      ipucu: 'Delilleri sırayla koymak bir hikâye anlatır. Bir soru sormak karşı tarafı konuşturur. Uzlaşmayla başlamak masayı yönetir ama elindekini erken gösterir.',
      choices: [
        { t: '“Delilleri sırayla koyacağım. Duvar_1’den başlayarak.”', to: 'j1', set: 'sirala', adim: 'e10_masa.soz' },
        { t: 'Tolga’ya dön: “Salı sabahı on biri beş geçe neredeydiniz?”', to: 'j1', set: 'soru', adim: 'e10_masa.soz' },
        { t: '“Önce bir uzlaşma teklifimiz var. Sonra delillerimiz.”', to: 'j1', set: 'uzlas_oku', guven: { nevzat: +1 }, adim: 'e10_masa.soz' }] },

    // Mini oyun (kanıt): arabulucuya önce zemini göster. Bölümün uzun konuşması. Suçlamaya dokunmaz.
    g10kanit: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya'], lines: [
      [N, 'Gülten Hanım gözlüğünü indiriyor. “Önce zemin” diyor. “Bu ev kimin, kira ne, kim imzaladı?”'],
      ['tolga', 'Ev amcamın. Vekâleti bende. Kirayı ben toplarım.'],
      ['hulya', 'Topluyorsunuz. Toplamak başka, almak başka.'],
      ['tolga', 'Hanımefendi, siz kefilsiniz. Taraf değilsiniz.'],
      ['ece', 'Annem taraf. Benim annem her zaman taraf.'],
      [N, 'Tolga’nın avukatı bir şey yazıyor, siliyor. Kalemin ucu kırılıyor.'],
      ['hulya', 'Kızım, sus. Ben konuşuyorum.'],
      ['ece', 'Sen de sus anne. Söz onda.'],
      [N, 'İki kadın aynı anda sana dönüyor. Gülten Hanım bekliyor: “Zemini gösterin.”']],
      ipucu: 'Arabulucu bu adımda suçluyu değil, evin kime ait olduğunu ve kiranın ne olduğunu soruyor. Nevzat Bey cuma günü bir not yazmıştı.',
      oyun: { tur: 'kanit', soru: 'Gülten Hanım’a zemini göster.', esyalar: [
        { id: 'sozlesme', ad: 'Kira sözleşmesi', t: 'On sekiz bin, ikiye bölünmüş. Malik imzası: Nevzat Ersoy.', sonuc: 'dogru', tepki: 'Gülten Hanım sözleşmeyi masaya düz koyuyor. “Malik Nevzat Bey. Kira on sekiz bin. Zemin bu.”' },
        { id: 'not', ad: 'Nevzat Bey’in notu', t: 'Vekâletnamenin altına mavi tükenmezle: “Bu vekâleti geri alıyorum. Benim evim, benim kiracılarım.”', sonuc: 'dogru', tepki: 'Gülten Hanım notu iki kez okuyor. Tolga’nın avukatı yeni bir kalem arıyor.' },
        { id: 'kavanoz', delil: 'kavanoz', sonuc: 'yanlis', tepki: 'Gülten Hanım kaşını kaldırıyor. “Reçel bu masanın konusu değil. Henüz.”' },
        { id: 'pasa', ad: 'Paşa’nın fotoğrafı', t: 'Turuncu kedi, Kaan’ın kucağında.', sonuc: 'komik', tepki: 'Gülten Hanım fotoğrafa bakıp gülümsüyor. “Benim de var. Tekir. Tutanağa yazmayalım.”' }] },
      choices: [
        { t: 'Zemin masada.', to: 'g10kanit_iyi', sonuc: 'dogru', set: 'g10_zemin', adim: 'e10_masa.zemin' },
        { t: 'Zemin karıştı.', to: 'g10kanit_kotu', set: 'g10_zemin_yok' }] },

    g10kanit_iyi: { set: 'resmi_daire', mood: G, on: ['tolga'], lines: [
      [N, 'Tolga sandalyesinde bir milim geri kayıyor. Makosenleri masanın altında görünmüyor.']],
      next: 'j0b' },

    g10kanit_kotu: { set: 'resmi_daire', mood: G, on: ['tolga'], lines: [
      [N, 'Tolga gülümsüyor. Avukatı yeni kalemiyle bir şey yazıyor. Gülten Hanım bekliyor.']],
      next: 'j0b' },

    j1: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya', 'saniye?saniye_tanik', 'umut', 'kaan?delil_tanik'], lines: [
      [N, 'Telefonu masanın ortasına koyup Duvar_1’i açıyorsun: “Perdeler eski, atarız. Salı ve perşembe ev boş.” Tolga’nın avukatı Tolga’ya bakıyor. Tolga pencereye.', 'sirala'],
      [N, 'Tolga: “Ataşehir’deydim. Üç tapu, iki sözleşme.” Gülten Hanım sakince: “Hangi tapu dairesi?” Tolga duraksıyor: “Takvime bakmam lazım.” Ama takvimi açmıyor.', 'soru'],
      [N, 'Leyla metni okuyor: TÜFE, zarfın iadesi, vekâletin sonu. Avukat gülüyor: “Zarfın iadesi mi? Hangi zarf?” Leyla kâğıdı bırakıyor: “O halde delillere geçelim.”', 'uzlas_oku'],
      [N, 'Kapı açılıyor. Gözlüğü burnunda, defteri elinde, en güzel hırkasıyla Saniye Teyze: “Ben tanığım. Lale Apartmanı, iki numara. Terziyim. Defterimi getirdim.”', 'saniye_tanik'],
      [N, 'Merdivende okuduğu gibi, bu sefer masada: “Salı, on biri beş. T. Tık tık. Sakız. Yukarı. On biri otuz sekiz. Aşağı. Hızlı. Kapıyı açık bıraktı.” Önceki salı, önceki perşembe.', 'saniye_oku'],
      [N, 'Saniye Teyze dizleri yüzünden gelemedi. Ama Leyla’nın dosyasında defterin fotoğrafı var. Gülten Hanım son satırı tekrarlıyor: “Kapıyı açık bıraktı.”', '!saniye_tanik'],
      [N, 'İlanın dördüncü ekran görüntüsü masanın ortasında: annenin börek tepsisi ve köşede beyaz zarf. Leyla tepsiyi gösteriyor: “Salı sabahı, on ile on iki arası. Bu tepsi bir saat.”', 'ilan_kaydet'],
      [N, 'İlan görüntüleri Ege’nin arşivinden. Dördüncüsü masada: börek ve zarf. Leyla: “Salı sabahı. Bu tepsi bir saat.”', '!ilan_kaydet'],
      [N, 'Kapı bir daha açılıyor. Umut, elinde ayakkabı kutusu. Duvar_5’i ve kulaklığını uzatıyor. Gülten Hanım dinliyor: bir zarfın yırtılması, bir ıslık. Salı, on biri yirmi.'],
      [N, 'Bir kayıt daha. Cuma gecesi, kapı zincirinin arasından: “Ocak, şubat, mart bedava. Yüzde on beş. Ece Hanım ve kardeşi gider.” Avukat dosyayı kapatıyor. Tolga’nın elleri masanın altında kayboluyor.', 'teklif_kayit'],
      [N, 'Genç avukat hızlı hızlı not alıyor, sonra kalemini bırakıyor. Belki müvekkilinin hikâyesini ilk kez bütün duyuyor. Tolga’ya uzun uzun bakıyor.'],
      [N, 'Leyla kılıfları diziyor: kırmızı ipin fotoğrafı, renk renk anahtarlık, boş halka. “Altı numaranın yedeği. Bu anahtarlığı her hafta posta kutusu için kim alıyordu?” Kimse cevap vermiyor. Herkes biliyor.'],
      [N, 'Tolga avukatına rağmen konuşuyor: “Bu bir komplo. Bir kiracı, bir terzi, bir ses adamı. Zarfı kiracı kaybetti. Evde kaçak bir çocuk da vardı. Belki o aldı.”'],
      [N, 'Kaan masanın ucunda, annesinin yanında. Bugün gelmek istedi. Elinde annesinin kırmızı kalemiyle düzeltilmiş kâğıdı ya da kayıt cihazı. Tolga’nın sesini duyunca başını kaldırıyor.', 'delil_tanik'],
      [N, 'Tolga’nın ayakkabıları masanın altında: kahverengi makosenler. İnsanlar ayakkabısını değiştirmez. Telefonunda ise ıslak fayansta topuğu çentikli bir iz.', 'delil_makosen'],
      [N, 'Hülya Hanım gözlüğünü çıkarıp Tolga’ya dönüyor, sakin: “Siz beni gece aradınız. Oğlum kaçak dediniz. Oğlum burada. Kaçak değil. Benim oğlum.”'],
      [N, 'Gülten Hanım kalemini bırakıyor: “Karşı taraf zarfı ya sizin kaybettiğinizi ya da genç misafirin aldığını söylüyor. Siz kimin aldığını düşünüyorsunuz? Neye dayanarak?”'],
      [N, 'Kayıtlar, defter, ekran görüntüleri, bir börek tepsisi. Hiçbiri tek başına bir şey kanıtlamıyor. Ama hepsi birlikte bir hikâye anlatıyor.'],
      [N, 'Oda susuyor. Su sebili bir kez fokurduyor. Bir isim söylemelisin. Ve o ismin arkasında bir kanıt olmalı.'],
      [N, 'Olay şu: kim girdi, ne zaman, hangi anahtarla? Cevabı biliyorsun. Şimdi kanıtla.']],
      ipucu: 'Doğru isim, doğru delille söylenirse masayı çevirir. Yanlış isim bir aileyi kırar. Kendini suçlamak herkesi korur gibi görünür ama evi kaybettirir. Ve bir kartvizit hâlâ cebinde olabilir.',
      choices: [
        { t: 'Telefonu çevir: “Bu iz, sizin ayakkabınız. Topuktaki çentik. Zarfı siz aldınız.”', to: 'j2', if: 'delil_makosen', set: 'suc_makosen', toast: 'Tolga ayaklarını sandalyenin altına çekti.' },
        { t: 'Kaan’a dön: “Ne gördüğünü anlat.”', to: 'j2', if: 'delil_tanik', set: 'suc_tanik', guven: { kaan: +1 } },
        { t: '“Duvar_5, ilan, defter, boş kırmızı ip. Salı on biri yirmide zarfı Tolga Bey yırttı.”', to: 'j2', set: 'suc_kayit' },
        { t: '“Belki... belki gerçekten Kaan almıştır.”', to: 'jb', set: 'suc_kaan', guven: { kaan: -3, ece: -3 } },
        { t: '“Zarfı ben kaybettim. Kimseyi suçlamıyorum.”', to: 'jb', set: 'suc_kendim', guven: { ece: -1 } },
        { t: 'Cebindeki kartviziti masanın altından Tolga’ya göster. Başınla “tamam” de.', to: 'ji', if: 'teklif_dusun', set: 'imza_kart' },
        { t: 'Bir kâğıda yaz, Tolga’ya kaydır: “Teklifiniz hâlâ geçerli mi?”', to: 'ji', if: '!teklif_dusun', set: 'imza_not' }] },

    j2: { set: 'resmi_daire', mood: G, on: ['tolga', 'nevzat?nevzat_gel', 'ece', 'kaan?delil_tanik'], lines: [
      [N, 'Telefonu Gülten Hanım’a uzatıyorsun: ıslak fayans, sivri burun, topukta çentik. Gülten Hanım masanın altına eğiliyor. Tolga ayaklarını çekiyor, geç. Gülten Hanım doğruluyor: “Aynı.”', 'suc_makosen'],
      [N, 'Kaan kalkıyor, sesi titremiyor: “Çatı kapısının aralığından gördüm. Kırmızı ipli anahtar. Gümüş yüzük. Kapıya çarptı, tık. Ablamın kapı kolunu indirdi. Kız uyuyor dedi.” Oturunca annesi elini sırtına koyuyor.', 'suc_tanik'],
      [N, 'Tek tek sayıyorsun: Duvar_1, Duvar_5, ilan, börek, defter, boş kırmızı ip. Leyla her birine bir kılıf uzatıyor. Masa doluyor. Tolga’nın önünde boş bir alan kalıyor.', 'suc_kayit'],
      [N, 'Kaan oturduğu yerden konuşuyor: “Yüzüğü kapıya çarptı. Tık.” Gülten Hanım Tolga’nın anahtar kabartmalı yüzüğüne bakıyor.', 'delil_tanik'],
      [N, 'Gülten Hanım kâğıdına bir çizgi çekiyor, iki yanına bir şey yazıyor. Tolga’ya bakıyor: “Söz sizde. Bu sefer kendi adınıza.”'],
      [N, 'Avukat Tolga’nın kulağına uzun uzun bir şey fısıldıyor. Tolga başını sallıyor, sonra sallamıyor. Sonra elini ceketinin iç cebine sokuyor. Herkes donuyor.'],
      [N, 'Cebinden kenarı yırtık beyaz bir zarf çıkarıyor. İçinde sayılmış, bir kısmı eksik yüzlükler. Börek fotoğrafının yanına bırakıyor.'],
      ['tolga', 'Güvende dursun diye aldım. Kapı açıktı, ev boştu. Kiracılar dikkatsiz. Amcamın parası. Ben amcamın parasını korurum. Hep korudum. Sonra... sonra bir borç ödedim. Biraz. Geri koyacaktım.'],
      [N, 'Güvende dursun diye. Kapı açıktı. Oysa Saniye Teyze’nin defterine göre kapıyı açık bırakan oydu.'],
      [N, '“Bir borç ödedim.” Nevzat Bey gözlerini kapatıyor. Dijital para, “Amca, vergi”, iki yıl, bir vekâlet. Otuz yıl kaçak yakalamış bir gümrükçü, kendi evindekini yakalayamamış.'],
      [N, 'Kimse konuşmuyor. Ece zarfa bakıyor. Bir buçuk aylık gece vardiyası. Yüzlüklerin köşesinde unlu bir parmak izi. Ece’nin. Sayarken bırakmış.'],
      [N, 'Nevzat Bey yeğenine bakıp avucu yukarı elini uzatıyor. Tolga önce anlamıyor, sonra anlıyor. Cebinden kırmızı ipli anahtarı çıkarıp amcasının avucuna koyuyor.', 'nevzat_gel'],
      [N, 'Tolga kırmızı ipli anahtarı masaya bırakıyor. Şule babasına götürmek için alıyor. Gülten Hanım tutanağa geçiriyor: “Kırmızı ipli anahtar, iade edildi.”', '!nevzat_gel'],
      [N, 'Avukat kalkıyor: “Müvekkilimle beş dakika.” Aralık kapıdan bir ses: “Bunu bana neden söylemedin?” Tolga’dan ses yok. Beş dakika sonra avukat önde, Tolga arkada, başı önde dönüyorlar.'],
      [N, 'Gülten Hanım tutanağı hazırlıyor: kira yasal sınırda, on dokuz bin iki yüz. İhtarname geri alınıyor, ilan kaldırılıyor, vekâlet bitiyor. Zarf eksiğiyle birlikte bir hafta içinde iade edilecek.'],
      [N, 'Ece zarfı açmıyor. Parmağını kendi unlu izinin üstüne koyuyor. Yüzünde bir şey, hamur gibi yumuşuyor.'],
      [N, 'Leyla masanın altından bir kâğıt uzatıyor: “İyi iş.” Altında bir kedi çizimi. Leyla çizemiyor. Kedi düpedüz patates. Ege görse gururlanır.'],
      [N, 'Gülten Hanım sabah masaya düz koyduğu kâğıda dokunuyor. “Malik belli, kira belli” diyor. “Gerisi kolay yazılır.”', 'g10_zemin'],
      [N, 'Gülten Hanım dosyayı baştan karıştırıyor, malikin imzasını arıyor. Buluyor. “Neyse” diyor.', 'g10_zemin_yok'],
      [N, 'Gülten Hanım: “Tutanağa bir madde daha girebilir. Bir tane.” Leyla da Nevzat Bey de sana bakıyor.']],
      ipucu: 'Bir özür bir aileyi onarabilir; bir anahtar bir yaşlı adamın elini doldurur. Bir sardunya maddesi ise bu masaya gelmiş en tuhaf, belki en doğru cümle olur.',
      choices: [
        { t: '“Tolga Bey amcasından özür dilesin. Burada. Tutanağa geçsin.”', to: 'j3', set: 'ozur', guven: { nevzat: +1 }, adim: 'e10_yan.madde' },
        { t: '“Altı numaranın bütün yedek anahtarları Nevzat Bey’de kalsın. Başka kimsede değil.”', to: 'j3', set: 'anahtar_nevzat', guven: { nevzat: +1 }, adim: 'e10_yan.madde' },
        { t: '“Balkondaki sardunyalar hiçbir kiracı döneminde kaldırılamaz.”', to: 'j3', set: 'sardunya_madde', guven: { nevzat: +1, umut: +1 }, toast: 'Gülten Hanım gülümsedi. Yazdı.', adim: 'e10_yan.madde' }] },

    j3: { set: 'apartman', mood: G, on: ['ece', 'kaan', 'hulya', 'saniye'], lines: [
      [N, 'Tolga bir an kıpırdamıyor. Sonra amcasına dönüyor, sesi çocukken camı kırdığı günkü gibi küçük: “Amca. Özür dilerim.” Nevzat Bey yeğeninin kolunu bir kez sıkıyor. Gülten Hanım yazıyor.', 'ozur'],
      [N, 'Gülten Hanım yazıyor: “Daireye ait bütün anahtarlar malikte kalır.” Nevzat Bey kırmızı ipli anahtarı avucunda sıkıyor. Melahat’in sistemi tamam.', 'anahtar_nevzat'],
      [N, 'Gülten Hanım gülümseyerek yazıyor: “Balkondaki sardunyalar kaldırılamaz.” Avukat ne itiraz edeceğini bilemiyor. Nevzat Bey şapkasını göğsüne bastırıyor. Melahat’in sardunyaları resmî belgede.', 'sardunya_madde'],
      [N, 'Öğlen Lale Apartmanı’nın kapısı ardına kadar açık. Bakkal sandalyesini çıkarmış, çay dağıtıyor. Kime? Herkese.'],
      [N, 'Kaan mermerdeki kırık lalenin önünde duruyor, cebinden tükenmez çıkarıp yanına küçük bir ikinci lale çiziyor.'],
      [N, 'Merdiven insan dolu. Saniye Teyze ikinci katta, kucağında Paşa. Umut sahanlıkta, fesleğenin yanında. Ege merdivenin ortasında, kask elinde, jüriye dört saat var.'],
      [N, 'Leyla bakkalın sandalyesinde tutanağın fotoğrafını Umut’a atıyor. Umut yukarıdan sesleniyor: “Kuzenim! Papağan davasından sonraki en iyi işin!”'],
      [N, 'Ece zarfı kucağında tutuyor, ilk basamağa oturmuş. Açmıyor. Sadece tutuyor.'],
      [N, 'Ece dekanlık formunu öğleden sonra teslim edecek. Selim yazmış: “Önlüğün hazır. Senin adınla.” Ece mesajı gösterip gülüyor.', 'ece_fakulte'],
      [N, 'Ece Cemal Abi’nin kâğıdını hırkasının cebinde taşıyor: “Gündüz uyanık olacağım. Bir buçuk yıl sonra güneşi göreceğim.”', 'ece_firin'],
      [N, 'Ece’nin iki kâğıdı hâlâ buzdolabında yan yana. Bugün ikisine de bakmıyor. Sadece zarfa. Bir karar bir gün daha bekleyebilir.', 'ece_karar'],
      [N, 'Ege merdivenin ortasında çiziyor: basamaklar, insanlar, bir kedi, bir zarf. Bir harita. Projenin son sayfası, şimdi, burada. Ege tarzı son dakika.'],
      [N, 'Bakkalın radyosunda o eski düğün şarkısı. Hülya Hanım başını kaldırıp kendi kendine mırıldanıyor.'],
      [N, 'Paşa basamaktan basamağa atlıyor. Bütün apartmanı tek tek, müfettiş gibi ziyaret ediyor.'],
      [N, 'Umut ilk kez kulaklıksız bir merdiveni dinliyor. Bir buçuk aydır bu sesleri duvar arkasından duydu. Şimdi hepsinin ortasında.'],
      [N, 'Hülya Hanım Kaan’ın yanına oturuyor. Öğretmen olacakken olamamış bir kadın, doktor olacakken olmamış bir kızın ve müzisyen olmak isteyen bir oğlanın yanında.'],
      ['hulya', 'Baban aradı. Dedi ki... dedi ki dershanenin parasını geri almış. Gitarın parasıyla. Gitarı satın almak istemiş, adam satmamış, satılmış. Yenisini alacakmış. Kaan, eve dön, demedi. Bunu da söyleyeyim. Dönmek istersen dön, dedi.'],
      [N, 'Hülya Hanım mavi defterini çıkarıp otuz yıldır boş kalan bir sayfayı açıyor. Bir şey yazıyor. Kimse göremiyor. Kapatıyor.'],
      [N, 'Kaan otuz dokuzuncu basamağa, sonra sana, ablasına, annesine bakıyor. Bir ay, bir çatı, bir vapur, bir kavanoz, bir masa.'],
      ['kaan', 'Burada bir okul var. Müzik lisesi. Umut abi baktı. Sınavı mart’ta. Ablamın yanında kalabilirim. Ya da annemle dönerim. Bursa’da da gitar var. Ama Bursa’da kırk iki basamak yok.']],
      sure: 10,
      ipucu: 'Kaan’a kalmasını söylemek ona bir ev verir. Dönmesini söylemek ona bir aile. Seçimi ona bırakmak ise bir aylık hikâyenin en doğru sonu olabilir.',
      choices: [
        { t: '“Kal. Ablanın yanında. Sınava çalış. Biz buradayız.”', to: 'j4', set: 'kaan_kal', guven: { kaan: +1, ece: +1 } },
        { t: '“Annenle dön. Babanla konuş. Kapı açık. Her zaman.”', to: 'j4', set: 'kaan_don', guven: { kaan: +1 } },
        { t: '“Sen seç. Bu sefer kimse senin yerine seçmeyecek.”', to: 'j4', set: 'kaan_secer', guven: { kaan: +1 }, varsayilan: true }] },

    j4: { set: 'apartman', mood: G, on: ['kaan', 'umut', 'ege', 'saniye'], lines: [
      [N, 'Kaan başını sallıyor. Hülya Hanım gözlerini kapatıp açıyor: “Bir yıl. Her ay gelirim, börekle.” Kaan sarılıyor. Hülya Hanım sırtına iki kez vuruyor. Annenden öğrenmiş.', 'kaan_kal'],
      [N, 'Kaan: “Döneceğim. Babamla konuşacağım. Mart’ta gelirim, sınava.” Ece kardeşinin saçını karıştırıyor. Hülya Hanım mendilini çıkarıyor.', 'kaan_don'],
      [N, 'Kaan kalkıp otuz dokuzuncu basamağa basıyor. Gıcırdıyor. “Kalıyorum. Mart’a kadar. Sonra bakarım. Ben bakarım.” Hülya Hanım ağlamadan gülüyor.', 'kaan_secer'],
      [N, 'Ece gitaristin kâğıdını Kaan’a uzatıyor: “Perşembe. Kahon.” Kaan kâğıdı kapüşonlunun, yani senin kapüşonlunun cebine koyuyor.'],
      [N, 'Umut bir tepsi çayla iniyor. Sıradan bardaklar. Herkese dağıtıyor. Seninkini en son veriyor.'],
      [N, 'Bakkal çay tepsisiyle merdivenin dibinde. Bir aydır siyah arabayı o da görmüş. Şimdi hiçbir şey sormadan çay dağıtıyor. Kadıköy böyle.'],
      [N, 'Ege ses haritasıyla iniyor: “Bir son sayfa eksik. Bu merdiven, şimdi, herkes burada.” Jüriye dört saat var ve Ege panik yapmıyor. Bu da yeni.'],
      [N, 'Saniye Teyze defterini açıyor ama yazmıyor: “Bugün yazmayacağım. Herkes burada olunca defter tutulmaz.”'],
      [N, 'Nevzat Bey hastaneye dönmeden önce Şule’nin koluna girip geliyor. Kapıda kırk iki basamağa bakıyor. Çıkamayacak ama bakıyor. Avucunda kırmızı ipli anahtar.'],
      [N, 'Paşa Kaan’ın, Umut’un, Ege’nin ayaklarına sürtünüyor. Sonra seninkine. Üçüncü kez. Bu binada üç sürtünme nişan töreni sayılır.'],
      [N, 'Kaan ağzıyla “Kırk İki Basamak”ı başlatıyor. Herkes susuyor. Otuz dokuzuncu notada Kaan duruyor, Saniye Teyze ayağını basamağa vuruyor. Gıcırtı. Herkes gülüyor. Şarkı tamam.'],
      [N, 'Umut çay bardağını uzatırken eli bir an elinde kalıyor. Ege görüp defterine hızla bir şey çiziyor.'],
      [N, 'Ege defterini kapatıyor: “Jüriye gel. Saat ikide. Bu sefer seyirci olarak, en ön sırada.” Gülüyor. Önlüğü düz, çünkü hiç önlük giymemiş.'],
      [N, 'Merdivende sesler karışıyor: çay bardakları, Paşa’nın mırlaması, Kaan’ın ritmi, Ege’nin kalemi. Lale Apartmanı’nın sesleri. Bir harita.'],
      [N, 'Umut bir yanında, Ege öbür yanında, Saniye Teyze bir basamak yukarıda. Bir pazartesi öğlesi, bir merdivende. Kimin yanında kalacaksın?']],
      ipucu: 'Bir merdivende kimin yanına oturduğun, akşamın nerede biteceğini belirleyebilir. Ya da yalnızca bir apartmanın en yaşlısına yardım edersin.',
      choices: [
        { t: 'Umut’un yanına otur. Çayını onunla iç.', to: 'g10sohbet', set: 'umut_cay2', guven: { umut: +1 }, adim: 'e10_yan.merdiven' },
        { t: 'Ege’ye: “İkide en ön sırada olacağım.”', to: 'g10sohbet', set: 'ege_kahve', guven: { ege: +1 }, adim: 'e10_yan.merdiven' },
        { t: 'Saniye Teyze’nin koluna gir, merdivenden inmesine yardım et.', to: 'g10sohbet', set: 'saniye_yardim', toast: 'Saniye Teyze kalemini topuzundan çıkardı. Bir şey yazdı.', adim: 'e10_yan.merdiven' }] },

    j5: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Umut’un yanına, dar basamağa oturuyorsun, omuzlar değiyor. Umut bardağı iki eliyle tutuyor: “Bugün hiçbir şey kesmedim. Ne öksürük ne boşluk. Her şey olduğu gibi kaldı.”', 'umut_cay2'],
      [N, 'Ege defteri kaskına koyuyor: “En ön sıra. Nuran Hanım gözlüğünü takarsa sen takma, anlaştık mı?” Bisikletine atlıyor. Hayatında ilk kez erken gidecek.', 'ege_kahve'],
      [N, 'Saniye Teyze’nin koluna girip ikinci kata iniyorsunuz. Kapısında defterine bir satır yazıp sana göstermeden kapatıyor: “Bunu sonra okursun. Yönetici olunca.”', 'saniye_yardim'],
      [N, 'Akşam evde Ece işte değil. Kaan salonda sardunyaların gece sesini kaydediyor. Hülya Hanım mutfakta yine helva yapıyor. Yalnız yapılmaz.'],
      [N, 'Ece buzdolabından annenin “Bunu ev arkadaşınla ye” kavanozunu çıkarıyor. Kavanoza kaşık sokmuyor, tabağa koyuyor. İkinizin arasına bırakıyor.'],
      [N, 'Telefon çalıyor. Annen. Görüntülü. Annen görüntülüyü sevmez, ekranda hep sadece alnı görünür. Bu sefer bütün yüzü. Arkasında mavi bir duvar. Senin odan.'],
      [N, 'Annen ekrandan: “Saniye Hanım aradı. Her şeyi anlattı. Bir terzi bir öğretmenden iyi anlatır, bilirsin. Arabulucu, zarf, sardunya maddesi. Ben dedim ki benim çocuğum. Ben dedim ki ben biliyordum.”'],
      [N, 'Annen paranı sormuyor. “Kalsın. O para ev arkadaşının mutfağına. Büyük bir tencere al, herkes sığsın.”', 'anne_para_al'],
      [N, 'Annen parasını geri almıştı, “Siz çözün” demişti. Çözdünüz. Kaşını kaldırıyor. Annede gurur budur.', 'anne_para_ret'],
      [N, 'Annen: “Borcun duruyor. Ama faizini değiştirdim. Her ay bir fotoğraf. Mutfağın, masanın, kimin oturduğunun.”', 'anne_borc'],
      [N, 'Annen ekrana yaklaşıyor: “Ece kız nerede?” Çeviriyorsun, Ece unlu elini sallıyor. Annen: “Hırkayı giymiş. Tam olmuş.” Gözleri doluyor.'],
      [N, 'Bir de Burak’ın teklifi var. Cevap için son gün bugün. Annen bir şey sormuyor ama bekliyor.', 'izmir_online'],
      [N, 'Annen ekrandan: “Dön demiyorum. Kal da demiyorum. Bir şey diyeceğim, sen karar ver. Ben senin odanı maviye boyadım. Boya kurudu. Oda bekliyor. Ama oda beklemeyi bilir. Bir oda için kimse bir hayatı bekletmez.”'],
      [N, 'Ekranda annen ve mavi duvar. Senin arkanda sardunyalar, Kaan’ın kırmızı kayıt ışığı, helva kokusu. İki oda, bir ekranda yan yana. Hangisi?']],
      next: 'g10ara' },

    j5b: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Annen ekranda balkonu, perdeyi, sardunyaları gördü. Bir şey demiyor. Gözlüğünü çıkarıp siliyor.', 'g10_ev_tam'],
      [N, 'Annen evin yarısını gördü, yarısını görmedi. Ekranın kenarından bakmaya çalışıyor, telefonu kendisi eğiyor.', 'g10_ev_yok'],
      [N, 'Annen bekliyor. Ekranın öbür ucunda bir oda, bu ucunda bir hayat.']],
      ipucu: 'Bir teklifi kabul etmek bir kapıyı açar ve bir başkasını kapatır. Reddetmek kalmayı seçmektir. Annene “Gel” demek ise iki odayı bir masada birleştirmek.',
      choices: [
        { t: '“Anne, Burak’a evet diyeceğim. Mart’ta geliyorum.”', to: 'j6', if: 'izmir_online', set: 'izmir_kabul' },
        { t: '“Anne, ben burada kalıyorum. Burak’a teşekkür ederim de.”', to: 'j6', set: 'izmir_ret' },
        { t: '“Anne, gel. Bir hafta. Babamı da getir. Odamı göstereyim sana.”', to: 'j6', set: 'anne_gel' }] },

    // Mini oyun (sohbet): Nevzat Bey hastaneye dönerken yazıyor.
    g10sohbet: { set: 'apartman', lines: [
      [N, 'Merdivenin dibinde telefonun titriyor. Nevzat Bey, Şule’nin arabasından. Harfler büyük küçük karışık.']],
      ipucu: 'Nevzat Bey bir ev sahibi olarak değil, sardunyaları olan bir adam olarak yazıyor. Onun balkonunu sor.',
      oyun: { tur: 'sohbet', kim: 'nevzat', soru: 'Nevzat Bey yazıyor.', akis: [
        ['nevzat', 'evladim'],
        ['nevzat', 'sule arabayi hizli suruyor. ben yavas yaziyorum'],
        ['nevzat', 'sardunyalar tutanakta. melahat duysa gulerdi', 'sardunya_madde'],
        ['nevzat', 'yegenim ozur diledi. kucukken de boyle dilerdi. cam kirardi, ozur dilerdi', 'ozur'],
        { secenek: [
          { t: 'Sardunyalara ben bakarım Nevzat Bey. Her sabah.', y: 1, cevap: [['nevzat', 'sabah degil. aksam. melahat aksam sulardi']] },
          { t: 'Dinlenin artık.', y: 0, cevap: [['nevzat', 'dinlenirim. seksen yildir dinleniyorum']] },
          { t: 'Bitti Nevzat Bey, rahat olun.', y: -1, cevap: [['nevzat', 'ev bitmez evladim. ev devam eder']] }] },
        ['nevzat', 'anahtar bende simdi. kirmizi ip yine dolu'],
        { secenek: [
          { t: 'Taburcu olunca helva yaparız. Hepimiz.', y: 1, cevap: [['nevzat', 'irmik. tereyagli. melahatin tarifi']] },
          { t: 'İyi geceler.', y: 0, cevap: [['nevzat', 'iyi geceler. kapiyi iki tur kilitleyin']] }] }],
      sonucMetni: { iyi: 'Nevzat Bey bir sardunya fotoğrafı atıyor. Çok eski. Melahat Hanım da kadrajda.', orta: 'Nevzat Bey “tamam” yazıyor. Büyük harfle başlamış.', kotu: 'Nevzat Bey yazmayı bırakıyor. Şule’nin arabası köşeyi dönüyor.' } },
      choices: [
        { t: 'Nevzat Bey’e cevap verdin.', to: 'g10sohbet_iyi', sonuc: 'iyi', set: 'g10_nevzat_iyi', adim: 'e10_masa.nevzat' },
        { t: 'Nevzat Bey’le yarım kaldı.', to: 'g10sohbet_kotu', set: 'g10_nevzat_kotu' }] },

    g10sohbet_iyi: { set: 'apartman', lines: [
      [N, 'Telefonu cebine koyuyorsun. Merdivenin üstünden Saniye Teyze sesleniyor: “Kimdi? Nevzat Bey mi? Selam söyle.”']],
      next: 'j5' },

    g10sohbet_kotu: { set: 'apartman', lines: [
      [N, 'Telefonu cebine koyuyorsun. Merdivende kırk iki basamak, bu sefer yalnız çıkıyorsun.']],
      next: 'j5' },

    // Mini oyun (ara): annene görüntülü evi gezdir.
    g10ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Annen ekranda: “Evi göster. Bir buçuk aydır anlatıyorsun, görmedim. Çevir telefonu.”'],
      [N, 'Telefonu çeviriyorsun. Annen her şeyi görmek istiyor ama ekran küçük, salon büyük.']],
      ipucu: 'Annen sardunyaları sordu, Melahat Hanım’ın perdesini sordu. Akşam güneşinin yerini de sorar.',
      oyun: { tur: 'ara', soru: 'Annene evin üç köşesini göster.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'saksi', ad: 'Balkondaki saksı', t: 'Sardunyalar. Annen “bunlar tutanakta mı” diye soruyor. “Tutanakta” diyorsun. Annen gülüyor.' },
          { yer: 'perde', ad: 'Tül perde', t: 'Melahat Hanım’ın perdesi. Annen ekrana yaklaşıyor. “El işi” diyor. “Bunu bir kadın oturup işlemiş.”' },
          { yer: 'gunes', ad: 'Güneşli parke', t: 'Gündüz güneşin vurduğu yer. Annen “sabah kahvaltını orada yap” diyor. “Güneş bedava.”' },
          { yer: 'balkon_kapi', ad: 'Balkon kapısı', bos: true, t: 'Balkon kapısının kolu gevşek. Annen “onu bir tornavidayla sıkarsın” diyor. Tornavidan yok.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda bir kedi tüyü. Turuncu. Annen “kedi mi var” diye bağırıyor. “Misafir” diyorsun.' }],
        sonucMetni: { tamam: 'Sardunya, perde, güneş. Annen ekranda başını sallıyor. “Ev olmuş” diyor.', eksik: 'Annen “bir şey göremedim” diyor. “Işığı aç.” Işık açık.' } },
      choices: [
        { t: 'Annen evi gördü.', to: 'j5b', sonuc: 'tamam', set: 'g10_ev_tam', adim: 'e10_masa.ev' },
        { t: 'Annen evin yarısını gördü.', to: 'j5b', set: 'g10_ev_yok' }] },

    j6: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Annen bir an susuyor: “Mart. Peki. Mart.” Ekranın dışına, babana: “Mart’ta geliyor.” Uzaktan babanın sesi: “Duydum.” Annenin gözleri dolu ama gülümsüyor.', 'izmir_kabul'],
      [N, 'Annen başını sallıyor: “Peki. Burak’a söylerim. Teyzen kızar, ben kızmam. Biraz kızarım.” Sonra: “Sardunyaları sabah suluyor musun?” Suluyorum. “İyi.”', 'izmir_ret'],
      [N, 'Annen gerçekten gülüyor: “Babanı mı? Baban İstanbul’a gelmez. Gelir mi?” Uzaktan babanın sesi: “Gelirim.” Annen hiçbir şey diyemiyor. Bir anne bazen hiçbir şey diyemez.', 'anne_gel'],
      [N, 'Ekran kararıyor. Camda kendi yüzünü görüyorsun. Bir buçuk ay öncekinden başka bir yüz mü? Annen olsa zayıflamışsın, yok kilo almışsın derdi.'],
      [N, 'Gece yarısı her oda kendi sesinde. Ece’den bir sayfa hışırtısı, salondan Kaan’ın nefesi, mutfaktan son bulaşık şıngırtısı.'],
      [N, 'Hülya Hanım: “Helva hazır.” Bir kâse, dört kaşık. Kaan ilk kaşığı sana uzatıyor: “Yalnız yenmez.” Melahat Hanım’ın defterinin son sayfası.'],
      [N, 'Balkona çıkıyorsun. Sardunyalar. En büyük saksı toprağın dairesinin tam içinde. Yerinde.'],
      [N, 'Toprak nemli. Sabah suladın, fincanı korkuluğa koyarak. Fincan hâlâ orada, kenarında kahve izi.', 'sardunya'],
      [N, 'Karşıda ütücü teyze iş başında. Bu gece ona el sallıyorsun. Ütü bir an duruyor. Mahallenin gece kulübüne kabul edildin.'],
      [N, 'Yan balkonda ışık: Umut, kulaklıksız, elinde iki bardak çay. Aranızda bir karış. Korkuluktan dört tık: buradayım.'],
      [N, 'Ege’den mesaj: “Jüri bitti. Nuran Hanım gözlüğünü takmadı. Bir kere başını salladı. Sonra dedi ki: ‘Bu merdivende yaşamak isterdim.’ Fincan’dayım. Kapattım ama ışık yanık. Kalp çiziyorum. Gelir misin?”'],
      [N, 'Umut çayı boşluğun üstünden uzatıyor. Bir damla dökülmüyor. Bir buçuk ay önce kahvesini ikram edip geri çekmişti. Bu sefer çekmiyor.', 'umut>=3'],
      [N, 'Kapının altından Saniye Teyze’nin kâğıdı kayıyor: “Yarın sabah onda apartman toplantısı. Gündem: merdiven ışığı, otuz dokuzuncu basamak, kapı, yönetici seçimi. Herkes gelsin. Sen özellikle.”'],
      [N, 'Buzdolabında yıldızların ve numaraların arasında Burak’ın teklif mektubunun çıktısı. Annen göndermiş, Hülya Hanım yazdırmış, Ece yapıştırmış: mart, İzmir, koltuk on yedi.', 'izmir_kabul'],
      [N, 'Buzdolabı kapağı: Nevzat Bey’in listesi, Ece’nin kuralları, iki yıldız, kimsenin sökmediği ilaç saatleri, gülen kavanoz, annelerin numaraları ve “Saksılar burada kalacak.”'],
      [N, 'Telefonda Nevzat Bey’in son mesajı: “Sardunyalara su verin. Ben bakamıyorum. Siz bakın.” Bir fotoğraf, bulanık: hastane penceresi.', 'g10_nevzat_iyi'],
      [N, 'Nevzat Bey’in mesajı okunmamış bekliyor: “evladim”. Açmıyorsun. Balkondaki sardunyalar karanlıkta da kırmızı.', 'g10_nevzat_kotu'],
      [N, 'Kapının altında Saniye Teyze’nin kâğıdı: “Defter kapandı. Yenisi açıldı.” Hangi kapıyı çalarsan çal, bu bina sana açık. Ama bazı kapılar yalnızca gerçekten yakın olduğun birine açılır.', 'e10_masa'],
      [N, 'Bir buçuk ay önce kırk iki basamak çıkmıştın, bir kavanoz yuvarlanmıştı. Şimdi aynı balkondasın. Bir karış ötede bir çay, Moda’da yanık bir kafe ışığı, kapının altında bir davet. Gece seni nereye götürecek?']],
      ipucu: 'Son gecenin nerede geçtiği, bu evin hikâyesinin nasıl anlatılacağını belirler. Bir karışlık boşluk, bir kafe ışığı, bir merdiven toplantısı ya da bir koltuk numarası.',
      choices: [
        { t: 'Yan balkona uzan. Çayı al. Dört kez tıkla.', to: 'e_balkon', if: 'umut>=4', set: 'son_umut' },
        { t: 'Montunu al. Moda’ya, Fincan’a yürü.', to: 'e_firin', if: 'ege>=4', set: 'son_ege' },
        { t: 'Davetiyeyi buzdolabına yapıştır. Yarın sabah onda merdivende ol.', to: 'e_yonetici', set: 'son_toplanti' },
        { t: 'Valizi dolaptan çıkar. Mart için değil; şimdi bakmak için.', to: 'jb2', if: 'izmir_kabul', set: 'son_izmir' }] },

    jb: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece', 'hulya', 'kaan'], lines: [
      [N, 'Kaan’ın adı masada. Kaan bembeyaz. Hülya Hanım kalkarken sandalyesi devriliyor. Ece sana bakıyor. Yüzünde bir şey kapanıyor. İki kez kilitlenen bir kapı gibi.', 'suc_kaan'],
      [N, 'Kaan merdivende “Bana inanıyor musun?” diye sormuştu. Cevabını bugün bir masada aldı. Kalkıp kapıya yürüyor, annesi peşinden. Ece de kalkıyor.', 'suc_kaan'],
      [N, 'Kaan’a kanıttan önce inandığını söylemiştin. Bugün kanıtlar önündeyken geri aldın. Kaan kapıda dönüyor: “Tık tık etmez. Benim ayakkabılarım.” Gidiyor.', 'kaan_inan'],
      [N, '“Zarfı ben kaybettim.” Ece kolunu tutuyor: “Hayır.” Leyla kalemini bırakıyor. Tolga sırıtıyor. Gülten Hanım: “Emin misiniz?” Başını sallıyorsun.', 'suc_kendim'],
      [N, 'Leyla gözlüğünü indiriyor, bir daha kaldırmıyor. Kılıflar masada ama kimse bakmıyor. Bir hikâye anlatılmadan kapanıyor.'],
      [N, 'Herkesi korumak istedin. Kaan’ı, Ece’yi, Nevzat Bey’i, belki Tolga’yı bile. Ama masada bir boşluk açıldı ve Tolga onu hemen dolduruyor: “O halde tahliye ve borç.”', 'suc_kendim'],
      [N, 'Tolga’nın gülümsemesi bu sefer rahat. Ceketinin iç cebi şişkin. Zarf mı, telefon mu? Kimse sormuyor. Sorulmayan soru masadaki en ağır şeydir.'],
      [N, 'Gülten Hanım yazıyor: anlaşma yok, dava açılacak. Leyla alçak sesle: “Kazanabiliriz. Ama aylar sürer. Ve bu masada bir şey kırıldı.”'],
      [N, 'Nevzat Bey bir şey söylemiyor. Kırmızı ipli anahtarı bu masada kimse istemedi. Anahtar Tolga’nın cebinde kalıyor.'],
      [N, 'Saniye Teyze merdivende, defteri elinde. Seni görünce açmıyor. Bugün yazacak bir şey var ama yazmıyor. Paşa da ayağına sürtünmüyor. Kediler bilir.'],
      [N, 'Akşam Ece’nin kapısı iki kez kilitli. Kaan annesiyle bir otel odasında. Buzdolabında kurallar duruyor. Biri yıldızını silmiş.'],
      [N, 'Dolabın üstünde valiz. Kırk iki basamak, gıcırdayan otuz dokuzuncu, otuz bir Aralık’ta biten bir sözleşme. Ya da bir otobüs koltuğu.'],
      [N, 'Valla bu masada kaybeden sadece sen değilsin. Ama en çok sen.']],
      ipucu: 'Bir evden ayrılmanın iki yolu var: hemen, ya da son güne kadar bekleyerek. İkisi de aynı kapıdan çıkar.',
      choices: [
        { t: 'Valizi indir. Topla. Şimdi.', to: 'e_bavul', set: 'bavul_topla' },
        { t: 'Valizi dolabın üstünde bırak. Otuz bir Aralık’a kadar bekle.', to: 'e_bavul', set: 'bavul_bekle', guven: { ece: +1 } }] },

    jb2: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Valizi indiriyorsun. Bir buçuk ay önce içinde dört yıl vardı. Şimdi bir buçuk ayı sığdırmaya çalışacaksın: bir kavanoz kapağı, bir post-it, bir kutu bellek, bir çizim.'],
      [N, 'Ece kapında. Valizi görüyor. Bir şey demeden içeri girip valizin yanına oturuyor. Kural 2: Kapım kapalıysa çalma. Senin kapın açıktı.'],
      ['ece', 'Mart. Üç ay var. Üç ayda çok şey olur. Pazar kahvaltıları. Kaan’ın sınavı. Bir perşembe, iki perşembe, on iki perşembe. Ben sayarım. Sen saymazsın, ben sayarım.'],
      [N, 'Kaan kapıda. Bir şey demeden kayıt cihazını getirip valize koyuyor: “Mart’ta geri ver. İzmir’in martılarını kaydet. Hangi notada olduklarını söylersin.”'],
      [N, 'Ece valize buzdolabından söktüğü kâğıdı koyuyor: kurallar, altında senin cümlen, “Kural 5: Pazar kahvaltısı ortak.” İki yıldız, biri eğri, biri düz.'],
      [N, 'Balkondan dört tık, Moda’dan bir mesaj, kapının altında bir davet. Hepsi bu gece burada. Ama valizin kapağı açık.']],
      ipucu: 'Bir valizi bu gece kapatmak bir kararı kapatmaktır. Açık bırakmak ise üç ayı açık bırakmak.',
      choices: [
        { t: 'Valizi kapat. Fermuarı çek.', to: 'e_bavul', set: 'bavul_topla' },
        { t: 'Valizi açık bırak. Ece’nin yanına, yere otur.', to: 'e_bavul', set: 'bavul_bekle', guven: { ece: +1 } }] },

    ji: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece', 'hulya'], lines: [
      [N, 'Kartvizit masanın altında: anahtar, ev, yukarı ok. Tolga görüyor. Gülümsemesi tam. Avukatına fısıldıyor, avukat Gülten Hanım’a bir kâğıt uzatıyor.', 'imza_kart'],
      [N, 'Bir kâğıt Tolga’ya kayıyor: “Teklifiniz hâlâ geçerli mi?” Tolga şaşırıyor, arkasına yazıp geri kaydırıyor: “Yüzde on. On beş değil. Geç kaldın.”', 'imza_not'],
      [N, 'Gülten Hanım kaşlarını kaldırıyor: “Taraflardan biri uzlaşmak istiyor. Başvurunun geri çekilmesi ve kiracılardan birinin kendi adına yeni sözleşme imzalaması.” Leyla kalemini düşürüyor.'],
      [N, 'Ece önce anlamıyor, sonra anlıyor. Yüzüne bir kepenk iniyor. Hülya Hanım kızının elini tutuyor. Kaan kapıda donmuş.'],
      [N, 'Nevzat Bey bir şey söylemiyor. Şule babasının elini tutuyor. Nevzat Bey sana ilk gün kapıda baktığı gibi bakıyor. Bir şey isteyecek de utanıyor gibi.'],
      [N, 'Tolga’nın altın kalemi masada. Üç ay bedava, yüzde on, senin odan sende. Ece’nin odası bir misafir odası.'],
      [N, 'Koridordan Umut’un sesi gelmiyor. Ege’nin simitleri bir sandalyede soğuyor. Saniye Teyze defterini kucağında tutuyor. Terzi bir dikişin söküldüğünü sesinden bilir.'],
      [N, 'Leyla eğilip kulağına fısıldıyor: “Bunu imzalarsan ben bu masadan kalkarım.” Henüz kalkmıyor, bekliyor. Herkes bekliyor.']],
      ipucu: 'Bir imza bir evi senin yapar ve bir evi kaybettirir. Kime bakarak imzaladığın, sonra neyi hatırlayacağını belirler.',
      choices: [
        { t: 'Kalemi al. İmzala.', to: 'e_imza', set: 'imza_at' },
        { t: 'Kimseye bakma. Gözlerin kâğıtta. İmzala.', to: 'e_imza', set: 'imza_bakma' }] },

    ...sonlar
  }
};
