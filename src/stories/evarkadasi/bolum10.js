import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Çifte Kilit · Bölüm 10 (sezon finali): "Masanın İki Ucu"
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

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'resmi_daire', mood: G, bolum: 'Bölüm 10 · Masanın İki Ucu', on: ['tolga', 'ece', 'hulya'], lines: [
      [N, '“Kiracı, kira zarfını kendisi kaybetmiş ve ev sahibini suçlamaktadır.” Tolga’nın avukatı bu cümleyi okurken kapı açılıyor ve herkes başını kapıya çeviriyor.'],
      [N, 'Arabuluculuk Bürosu, oda 4: buzlu pencereler, oval bir masa, sekiz sandalye ve köşede bir su sebili. Duvardaki saat neyse ki on biri beşi değil, onu iki geçeyi gösteriyor; masanın başında gri saçlı, sakin, önünde tek bir kâğıt olan arabulucu Gülten Hanım oturuyor.'],
      [N, 'Sabah sekizde Lale Apartmanı’ndan hep birlikte çıktınız ve otuz dokuzuncu basamağa kimse basmadı. Saniye Teyze kucağında Paşa’yla kapısının önündeydi, “Gidin, ben arkadan gelirim, dizlerim yavaş” dedi; bakkal da kepengini açarken başıyla selam verdi.'],
      [N, 'Kadıköy’ün içinden yürürken Gece Fırını’nın önünde Cemal Abi bir poşet uzattı: “Aç arabuluculuk olmaz.” Duvardaki kadının gözleri kapalıydı; Ece bir an durup baktı, sonra yürümeye devam etti.'],
      [N, 'Masanın bir tarafında lacivert takımı, bu sabah tıraşlı yüzü ve gümüş yüzüğüyle Tolga, ayağında kahverengi makosenler. Yanında kalın dosyalı genç bir avukat var; Tolga sakız çiğnemiyor, ama odanın havasında yine de nane kokusu dolaşıyor.'],
      [N, 'Masanın öbür tarafında sen varsın; yanında fırından doğruca gelmiş, unlu ve yeşil hırkalı Ece, onun yanında kahverengi mantosuyla, kefil olarak Hülya Hanım. En uçta Leyla, plastik kılıflı dosyası önünde, gözlüğü kafasının üstünde.'],
      [N, 'Umut koridorda bekliyor; ne tanık ne taraf, yalnızca bir komşu, kulaklığı boynunda, ayakkabı kutusu kucağında. Ege de jüriden önce uğramış, elinde iki simit; kapı kapanırken ikisi de sana başını sallıyor.'],
      [N, 'Kapıda bir hemşire ve bir tekerlekli sandalye beliriyor; sandalyede yeleği, şapkası ve dizlerinde battaniyesiyle Nevzat Bey, arkasında Şule. Nevzat Bey şapkasını çıkarıyor: “Günaydın. Ben ev sahibiyim. Geç kaldım, kalbim yüzünden.”', 'nevzat_gel'],
      [N, 'Tolga amcasını görünce kalkıyor, oturuyor, yeniden kalkıyor; Nevzat Bey ona bakmıyor bile. Hemşire sandalyeyi masanın senin tarafına itiyor ve Nevzat Bey Gülten Hanım’a dönüyor: “Ben kiracılarımın tarafındayım.”', 'nevzat_gel'],
      [N, 'Kapıda elinde noter mühürlü bir zarfla Şule duruyor ve zarfı Gülten Hanım’a uzatıyor: “Babamın azilnamesi. Cuma günü hastanede düzenlendi. Tolga Ersoy’un vekâleti sona erdi.” Tolga’nın avukatı dosyasını yavaşça kapatıyor.', 'noter_hastane'],
      [N, 'Tolga zarfa bakarken yüzü bir an bembeyaz oluyor, sonra toparlanıyor: “Amcam hasta, ne imzaladığını bilmiyor.” Şule ona uzun uzun bakıyor: “Bu sefer gözlüğü vardı. Ben taktım.”', 'noter_hastane'],
      [N, 'Leyla’nın gönderdiği bir kurye içeri girip Nevzat Bey’in mavi tükenmezle yazdığı notun aslını getiriyor: “Bu vekâleti geri alıyorum.” Gülten Hanım okurken Tolga’nın avukatı “Henüz noterde değil” diye fısıldıyor; ama oda notu çoktan duydu.', 'saglik'],
      [N, 'Gülten Hanım kâğıdına bir şey not edip sana bakıyor: “Karşı taraf zarfı sizin kaybettiğinizi söylüyor. Siz ne diyorsunuz? Buyurun, acele yok. Ama burada her söz kayda geçer.”'],
      [N, 'Leyla’yla her şeyi masaya koymaya, kartları açık oynamaya karar vermiştiniz. Dosya önünde, plastik kılıflarda, sırayla dizili.', 'strateji_hepsi'],
      [N, 'Leyla’yla bir uzlaşma metni hazırlamıştınız: TÜFE, zarfın iadesi, Tolga’nın vekâletten çekilmesi. Kâğıt Leyla’nın dosyasının en üstünde bekliyor.', 'strateji_uzlas'],
      [N, 'Leyla’yla önce Tolga’yı konuşturmaya, kendi hikâyesini anlatmasına izin vermeye karar vermiştiniz. Avukatı ilk cümleyi okudu bile; tuzak kuruldu.', 'strateji_tuzak'],
      [N, 'Gülten Hanım tarafları tanıtıyor; adlar, sıfatlar, bir tutanağın ilk satırları: kiracılar, kefil, malik, malikin vekili. Tolga “vekil” kelimesinde gülümsüyor; henüz.'],
      [N, 'Ece masanın altında elini bir saniyeliğine dizine koyup çekiyor. Hülya Hanım gözlüğünü takıyor, Leyla kalemini açıyor, saat onu üç geçiyor. Söz sende.']],
      ipucu: 'Delilleri sırayla koymak bir hikâye anlatır. Bir soru sormak karşı tarafı konuşturur. Uzlaşmayla başlamak masayı yönetir ama elindekini erken gösterir.',
      choices: [
        { t: '“Delilleri sırayla koyacağım. Duvar_1’den başlayarak.”', to: 'j1', set: 'sirala' },
        { t: 'Tolga’ya dön: “Salı sabahı on biri beş geçe neredeydiniz?”', to: 'j1', set: 'soru' },
        { t: '“Önce bir uzlaşma teklifimiz var. Sonra delillerimiz.”', to: 'j1', set: 'uzlas_oku', guven: { nevzat: +1 } }] },

    j1: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya', 'saniye?saniye_tanik', 'umut', 'kaan?delil_tanik'], lines: [
      [N, 'Telefonunu masanın ortasına koyup Duvar_1’i açıyorsun ve Gülten Hanım dinliyor: “Perdeler eski, atarız. Salı ve perşembe ev boş.” Tolga’nın avukatı Tolga’ya bakıyor, Tolga pencereye.', 'sirala'],
      [N, 'Tolga sana bakıyor: “Ataşehir’deydim. Üç tapu, iki sözleşme.” Gülten Hanım sakince “Hangi tapu dairesi?” diye soruyor; Tolga bir an duraksıyor, “Takvimime bakmam lazım” diyor, ama telefonundaki takvimi açmıyor.', 'soru'],
      [N, 'Leyla uzlaşma metnini okuyor: TÜFE kadar artış, zarfın iadesi, vekâletin sona ermesi. Tolga’nın avukatı gülüyor, “Zarfın iadesi mi? Hangi zarfın?” Leyla kâğıdı bırakıyor: “O halde delillere geçelim.”', 'uzlas_oku'],
      [N, 'Kapı yeniden açılıyor ve gözlüğü burnunda, defteri elinde, en güzel hırkasıyla Saniye Teyze giriyor: “Ben tanığım. Lale Apartmanı, iki numara. Terziyim. Defterimi getirdim.” Gülten Hanım ona bir sandalye gösteriyor.', 'saniye_tanik'],
      [N, 'Saniye Teyze merdivende okuduğu gibi, ama bu kez bir masada okuyor: “Salı, on biri beş. T. Tık tık. Sakız. Yukarı. On biri otuz sekiz. Aşağı. Hızlı. Kapıyı açık bıraktı.” Sayfayı çeviriyor; bir önceki salı, bir önceki perşembe.', 'saniye_oku'],
      [N, 'Saniye Teyze dizleri yüzünden gelemedi, ama Leyla’nın dosyasında defter sayfasının fotoğrafı var. Gülten Hanım okuyor ve son satırı kendi kendine tekrarlıyor: “Kapıyı açık bıraktı.”', '!saniye_tanik'],
      [N, 'İlanın tarihli on iki ekran görüntüsünden dördüncüsü masanın ortasında: annenin folyolu börek tepsisi ve köşede beyaz bir zarf. Leyla parmağıyla tepsiyi gösteriyor: “Salı sabahı on ile on iki arası. Bu tepsi bir saat.”', 'ilan_kaydet'],
      [N, 'İlanın görüntüleri Ege’nin proje için tuttuğu arşivden geliyor ve dördüncüsü masada: börek tepsisi ve zarf. Leyla “Salı sabahı” diyor, “bu tepsi bir saat.”', '!ilan_kaydet'],
      [N, 'Kapı bir kez daha açılıyor ve elinde ayakkabı kutusuyla Umut giriyor. Gülten Hanım’a Duvar_5’i uzatıp kulaklığını masaya koyuyor; Gülten Hanım takıyor ve bir zarfın yırtılma sesini, bir ıslığı duyuyor. Salı, on biri yirmi.'],
      [N, 'Bir kayıt daha var, senin telefonunda; cuma gecesi, kapı zincirinin arasından: “Ocak, şubat, mart bedava. Yüzde on beş. Ece Hanım ve kardeşi gider.” Tolga’nın avukatı dosyasını kapatıyor, Tolga’nın elleri masanın altında kayboluyor.', 'teklif_kayit'],
      [N, 'Tolga’nın genç avukatı hızlı hızlı bir şey not ediyor, sonra kalemini bırakıyor; belki müvekkilinin hikâyesini bu sabah ilk kez bütünüyle duyuyor. Tolga’ya bir kez, uzun uzun bakıyor.'],
      [N, 'Leyla kılıfları tek tek diziyor: kırmızı ipin fotoğrafı, Nevzat Bey’in renk renk anahtarlığı, boş halka. “Altı numaranın yedeği” diyor, “bu anahtarı malikten her hafta posta kutusu için kim alıyordu?” Kimse cevap vermiyor; herkes biliyor.'],
      [N, 'Tolga avukatının fısıltısına rağmen konuşuyor: “Bu bir komplo. Bir kiracı, bir terzi, bir ses adamı. Zarfı kiracı kaybetti. Bir de evde kaçak bir çocuk vardı; belki o aldı. Kayıp ilanı olan bir çocuk.”'],
      [N, 'Kaan masanın ucunda, annesinin yanında oturuyor; bugün gelmek istedi. Elinde kendi yazısıyla, annesinin kırmızı kalemiyle düzeltilmiş bir kâğıt, ya da bir kayıt cihazı var; Tolga’nın sesini duyunca başını kaldırıyor.', 'delil_tanik'],
      [N, 'Tolga’nın masanın altındaki ayakkabıları kahverengi makosenler; Leyla haklıydı, insanlar ayakkabılarını değiştirmez. Telefonunda ise bir banyo fayansında, topuğunda çentik olan bir iz var.', 'delil_makosen'],
      [N, 'Hülya Hanım gözlüğünü çıkarıp bir öğretmenin sınav kâğıdına baktığı gibi bakıyor, sonra Tolga’ya dönüyor ve sakin bir sesle konuşuyor: “Siz beni gece aradınız, kefil diye. Oğlum kaçak dediniz. Oğlum burada. Kaçak değil. Benim oğlum.”'],
      [N, 'Gülten Hanım kalemini bırakıp sana bakıyor: “Karşı taraf zarfı ya sizin kaybettiğinizi ya da evdeki genç misafirin aldığını söylüyor. Siz kimin aldığını düşünüyorsunuz? Ve neye dayanarak?”'],
      [N, 'Umut’un kayıtları, Saniye Teyze’nin defteri, Ege’nin ekran görüntüleri, Kaan’ın gözleri ve annenin böreği; bir aylık bir ev bir masaya sığmış. Hiçbiri tek başına bir şey kanıtlamıyor, ama hepsi birlikte bir hikâye anlatıyor.'],
      [N, 'Oda susuyor ve su sebili bir kez fokurduyor. Nevzat Bey’in battaniyesinin üstündeki elleri, Ece’nin unlu tırnakları, Hülya Hanım’ın gözlüğü, Kaan’ın kâğıdı; bir masada bir aylık bir hikâye. Bir isim söylemelisin.']],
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
      [N, 'Telefonu Gülten Hanım’a uzatıyorsun: ıslak fayans, sivri bir burun, topukta bir çentik. Gülten Hanım fotoğrafa bakıp masanın altına eğiliyor, Tolga ayaklarını çekiyor ama geç kalıyor. Gülten Hanım doğruluyor ve yalnızca “Aynı” diyor.', 'suc_makosen'],
      [N, 'Kaan kalkıyor ve sesi titremeden konuşuyor: “Çatı kapısının aralığından gördüm. Kırmızı ipli anahtar. Gümüş yüzük. Kapıya çarptı, tık. Ablamın kapı kolunu indirdi. Kız uyuyor dedi. Ben nefesimi tuttum.” Oturunca Hülya Hanım elini sırtına koyuyor.', 'suc_tanik'],
      [N, 'Tek tek sayıyorsun: Duvar_1, Duvar_5, ilan, börek tepsisi, defter, boş kırmızı ip. Her birini masaya bir kâğıt gibi koyuyorsun, Leyla da her birine bir kılıf uzatıyor; sonunda masa doluyor ve Tolga’nın önünde yalnızca boş bir alan kalıyor.', 'suc_kayit'],
      [N, 'Kaan kalkmak istiyor ama annesi onu tutuyor; Kaan yine de oturduğu yerden konuşuyor: “Yüzüğü kapıya çarptı. Tık.” Gülten Hanım Tolga’nın anahtar kabartmalı yüzüğüne bakıyor.', 'delil_tanik'],
      [N, 'Gülten Hanım hiçbir şey söylemeden kâğıdına bir çizgi çekiyor, bir yanına bir şey, öbür yanına bir şey yazıyor. Sonra kalemini bırakıp Tolga’ya bakıyor: “Söz sizde. Bu sefer kendi adınıza.”'],
      [N, 'Tolga’nın avukatı uzun uzun Tolga’nın kulağına bir şey fısıldıyor; Tolga başını sallıyor, sonra sallamıyor. Sonra elini ceketinin iç cebine sokuyor ve herkes donup kalıyor.'],
      [N, 'Tolga cebinden kenarı yırtık beyaz bir zarf çıkarıyor; içinde düzgün sayılmış, bir kısmı eksik yüzlükler var. Zarfı masanın ortasına, börek tepsisinin fotoğrafının yanına bırakıyor.'],
      ['tolga', 'Güvende dursun diye aldım. Kapı açıktı, ev boştu. Kiracılar dikkatsiz. Amcamın parası. Ben amcamın parasını korurum. Hep korudum. Sonra... sonra bir borç ödedim. Biraz. Geri koyacaktım.'],
      [N, '“Bir borç ödedim.” Nevzat Bey bunu duyunca gözlerini kapatıyor: kripto, bir uygulama, “Amca, vergi”, iki yıl ve bir vekâlet. Gümrükte otuz yıl kaçak eşya yakalamış bir adam, kendi evindekini yakalayamamış.'],
      [N, 'Kimse konuşmuyor. Ece zarfa, bir buçuk aylık gece vardiyasına bakıyor; yüzlüklerin arasında, bir köşede unlu bir parmak izi var. Ece’nin parmak izi; zarfı sayarken bırakmış.'],
      [N, 'Nevzat Bey sandalyesinde kıpırdanıp yeğenine uzun uzun bakıyor, sonra avucu yukarıda elini uzatıyor. Tolga önce anlamıyor, sonra anlıyor; cebinden kırmızı ipli bir anahtar çıkarıp amcasının avucuna koyuyor.', 'nevzat_gel'],
      [N, 'Tolga cebinden kırmızı ipli bir anahtar çıkarıp masaya bırakıyor; Şule anahtarı babasına götürmek için alıyor. Gülten Hanım onu da tutanağa geçiriyor: “Kırmızı ipli bir anahtar, iade edildi.”', '!nevzat_gel'],
      [N, 'Tolga’nın avukatı kalkıyor: “Müvekkilimle beş dakika.” Koridora çıkıyorlar ve aralık kalan kapıdan bir ses geliyor: “Bunu bana neden söylemedin?” Tolga’nın sesi gelmiyor; beş dakika sonra avukat önde, Tolga arkada, başı önünde dönüyorlar.'],
      [N, 'Gülten Hanım tutanağı hazırlıyor: kira artışı yasal sınırda, on dokuz bin iki yüz; ihtarname geri alınıyor, ilan kalıcı olarak kaldırılıyor, vekâlet sona eriyor. Zarf da eksik kısmıyla birlikte bir hafta içinde iade edilecek.'],
      [N, 'Ece zarfı açmıyor, yalnızca parmağını kendi unlu izinin üstüne koyuyor. Bir buçuk aylık gece vardiyası eksik de olsa geri döndü ve Ece’nin yüzünde bir şey, bir hamur gibi yumuşuyor.'],
      [N, 'Leyla masanın altından sana kendi el yazısıyla bir kâğıt uzatıyor: “İyi iş.” Altında küçük bir kedi çizimi var; Leyla çizemiyor ve kedi düpedüz bir patatese benziyor, Ege bunu görse gururlanır.'],
      [N, 'Gülten Hanım kalemini kaldırıyor: “Tarafların eklemek istediği bir şey var mı? Tutanağa bir madde daha girebilir, bir tane.” Leyla da Nevzat Bey de sana bakıyor; tek bir madde.']],
      ipucu: 'Bir özür bir aileyi onarabilir; bir anahtar bir yaşlı adamın elini doldurur. Bir sardunya maddesi ise bu masaya gelmiş en tuhaf, belki en doğru cümle olur.',
      choices: [
        { t: '“Tolga Bey amcasından özür dilesin. Burada. Tutanağa geçsin.”', to: 'j3', set: 'ozur', guven: { nevzat: +1 } },
        { t: '“Altı numaranın bütün yedek anahtarları Nevzat Bey’de kalsın. Başka kimsede değil.”', to: 'j3', set: 'anahtar_nevzat', guven: { nevzat: +1 } },
        { t: '“Balkondaki sardunyalar hiçbir kiracı döneminde kaldırılamaz.”', to: 'j3', set: 'sardunya_madde', guven: { nevzat: +1, umut: +1 }, toast: 'Gülten Hanım gülümsedi. Yazdı.' }] },

    j3: { set: 'apartman', mood: G, on: ['ece', 'kaan', 'hulya', 'saniye'], lines: [
      [N, 'Tolga bir an kıpırdamıyor, sonra amcasına dönüyor; sesi küçük, çocukken camı kırdığı günkü gibi: “Amca. Özür dilerim.” Nevzat Bey bir şey söylemiyor ama elini uzatıp yeğeninin kolunu bir kez sıkıyor; Gülten Hanım yazıyor.', 'ozur'],
      [N, 'Gülten Hanım yazıyor: “Daireye ait bütün anahtarlar malikte kalır.” Nevzat Bey kırmızı ipli anahtarı avucunda sıkıyor; Melahat’in sistemi geri döndü, kırmızı altı numaranın yedeği ve tam.', 'anahtar_nevzat'],
      [N, 'Gülten Hanım gülümseyerek yazıyor: “Balkondaki sardunyalar kaldırılamaz.” Tolga’nın avukatı ne itiraz edeceğini bilemediği için itiraz etmiyor. Nevzat Bey şapkasını çıkarıp göğsüne bastırıyor; Melahat’in sardunyaları artık resmî bir belgede.', 'sardunya_madde'],
      [N, 'Öğlen Lale Apartmanı’nın kapısı ardına kadar açık; mermerde kırık lale ve tükenmez kalemle çizilmiş yenisi. Bakkal sandalyesini çıkarmış, çay dağıtıyor. Kimin için? Herkes için.'],
      [N, 'Merdivenin girişinde ne kâğıt var ne terlik; kapı kendiliğinden, ardına kadar açık. Kaan mermerdeki lalenin önünde durup cebinden bir tükenmez çıkarıyor ve yanına küçük bir ikinci lale çiziyor.'],
      [N, 'Merdiven insan dolu, kırk iki basamağın neredeyse her birinde biri var. Saniye Teyze ikinci katta, kucağında Paşa; Umut üçüncü katın sahanlığında, fesleğenin yanında; Ege merdivenin ortasında, kaskı elinde, jüriye dört saat var.'],
      [N, 'Leyla bu kez kedisiz, bakkalın sandalyesinde oturup tutanağın fotoğrafını Umut’a gönderiyor. Umut sahanlıkta mesajı okuyup gülümsüyor ve yukarıdan sesleniyor: “Kuzenim! Papağan davasından sonraki en iyi işi.”'],
      [N, 'Gülten Hanım zarfı Ece’ye geçici olarak teslim etti ve Ece onu kucağında tutuyor; içinde yüzlükler ve unlu bir parmak izi. Merdivenin ilk basamağına oturup zarfı açmadan, yalnızca tutuyor.'],
      [N, 'Ece dekanlık formunu cuma gecesi doldurmuştu ve bugün öğleden sonra teslim edecek. Selim kapıda beklediğini yazmış: “Önlüğün hazır. Senin adınla.” Ece mesajı sana gösterip gülüyor.', 'ece_fakulte'],
      [N, 'Ece Cemal Abi’nin kâğıdını hırkasının cebinde taşıyor: sabah vardiyası şefliği. Bu akşam ilk vardiyasız gecesi: “Gündüz uyanık olacağım. Bir buçuk yıl sonra güneşi göreceğim.”', 'ece_firin'],
      [N, 'Ece’nin iki kâğıdı da hâlâ buzdolabında yan yana duruyor; bir süre ikisini de göreceğini söylemişti. Bugün ikisine de bakmıyor, yalnızca zarfa bakıyor; bir karar bir gün daha bekleyebilir.', 'ece_karar'],
      [N, 'Ege merdivenin ortasında defterini açmış çiziyor: basamaklar, insanlar, bir kedi, bir zarf, yani bir harita. Jüriye dört saat var ve Ege projenin son sayfasını şimdi, burada, merdivenin ortasında yapıyor; Ege tarzı son dakika.'],
      [N, 'Bakkalın radyosunda eski bir şarkı çalıyor ve Hülya Hanım başını kaldırıyor; Cemal Abi’nin fırınında da çalan düğün şarkısı. Kimseye söylemeden gülümsüyor ve kendi kendine mırıldanıyor.'],
      [N, 'Paşa herkesin ayaklarının dibinden geçerek bir basamaktan ötekine atlıyor; bir kedi bütün apartmanı tek tek, hiç acele etmeden, bir müfettiş gibi ziyaret ediyor.'],
      [N, 'Umut aşağı bakıyor ve ilk kez kulaklıksız bir merdiveni dinliyor. Bir buçuk aydır bu sesleri bir duvarın arkasından duydu; şimdi hepsinin tam ortasında.'],
      [N, 'Hülya Hanım merdivende Kaan’ın yanına oturuyor: öğretmen olacakken olmamış bir kadın, doktor olacakken olmamış bir kızın yanında, müzisyen olmak isteyen bir oğlanın yanında.'],
      ['hulya', 'Baban aradı. Dedi ki... dedi ki dershanenin parasını geri almış. Gitarın parasıyla. Gitarı satın almak istemiş, adam satmamış, satılmış. Yenisini alacakmış. Kaan, eve dön, demedi. Bunu da söyleyeyim. Dönmek istersen dön, dedi.'],
      [N, 'Hülya Hanım bunu söylerken çantasından mavi defterini çıkarıyor ve otuz yıldır boş kalmış bir sayfa açıyor. Kalemini alıp bir şey yazıyor, kimse göremiyor, sonra defteri kapatıyor.'],
      [N, 'Kaan bir süre susup merdivenin otuz dokuzuncu basamağına, sonra sana, ablasına ve annesine bakıyor. Bir ay, bir çatı arası, bir vapur, bir kavanoz, bir masa.'],
      ['kaan', 'Burada bir okul var. Müzik lisesi. Umut abi baktı. Sınavı mart’ta. Ablamın yanında kalabilirim. Ya da annemle dönerim. Bursa’da da gitar var. Ama Bursa’da kırk iki basamak yok.']],
      ipucu: 'Kaan’a kalmasını söylemek ona bir ev verir. Dönmesini söylemek ona bir aile. Seçimi ona bırakmak ise bir aylık hikâyenin en doğru sonu olabilir.',
      choices: [
        { t: '“Kal. Ablanın yanında. Sınava çalış. Biz buradayız.”', to: 'j4', set: 'kaan_kal', guven: { kaan: +1, ece: +1 } },
        { t: '“Annenle dön. Babanla konuş. Kapı açık. Her zaman.”', to: 'j4', set: 'kaan_don', guven: { kaan: +1 } },
        { t: '“Sen seç. Bu sefer kimse senin yerine seçmeyecek.”', to: 'j4', set: 'kaan_secer', guven: { kaan: +1 } }] },

    j4: { set: 'apartman', mood: G, on: ['kaan', 'umut', 'ege', 'saniye'], lines: [
      [N, 'Kaan başını sallıyor; Hülya Hanım gözlerini kapatıp açıyor. “Bir yıl” diyor, “bir yıl. Her ay ben gelirim, börekle.” Kaan annesine sarılıyor ve Hülya Hanım sırtına iki kez vuruyor; bunu annenden öğrenmiş olmalı.', 'kaan_kal'],
      [N, 'Kaan başını sallıyor: “Döneceğim. Babamla konuşacağım. Sonra mart’ta gelirim, sınava.” Ece kardeşinin saçını karıştırıyor, Hülya Hanım hiçbir şey söylemiyor ama mantosunun cebinden mendilini çıkarıyor.', 'kaan_don'],
      [N, 'Kaan uzun süre düşünüyor, sonra kalkıp otuz dokuzuncu basamağa basıyor ve basamak gıcırdıyor. “Kalıyorum” diyor, “mart’a kadar. Sonra bakarım. Ben bakarım.” Hülya Hanım ağlamadan gülüyor.', 'kaan_secer'],
      [N, 'Ece hiçbir şey söylemeden yeşil hırkasının cebinden gitaristin kâğıdını çıkarıp Kaan’a uzatıyor: “Perşembe. Kahon.” Kaan kâğıdı alıp kapüşonlunun, yani senin kapüşonlunun cebine koyuyor.'],
      [N, 'Umut elinde kendi çaydanlığından doldurduğu bir tepsi çayla sahanlıktan iniyor ve herkese bir bardak uzatıyor; ne yaldızlı ne “En iyi baba” kupası, sıradan bardaklar. Seninkini en son veriyor.'],
      [N, 'Bakkal elinde çay tepsisiyle merdivenin dibinde duruyor; bir aydır karşıdaki siyah arabayı o da görmüş, Saniye Teyze’ye o da söylemiş. Şimdi hiçbir şey sormadan yalnızca çay dağıtıyor; Kadıköy böyle bir yer.'],
      [N, 'Ege elinde Lale Apartmanı’nın ses haritasıyla merdivenin ortasından iniyor: “Bir son sayfa eksik. Bu merdiven, şimdi, herkes burada. Kaydetmem lazım. Ya da çizmem.” Jüriye dört saat var ve Ege hiç panik yapmıyor, ki bu da yeni.'],
      [N, 'Saniye Teyze defterinin bugünkü sayfasını açıyor ama yazmıyor, kalem topuzunda kalıyor. “Bugün yazmayacağım” diyor, “bugün herkes burada. Herkes burada olunca defter tutulmaz.”'],
      [N, 'Nevzat Bey hastaneye dönmeden önceki bir saatinde tekerlekli sandalyeyle değil, Şule’nin koluna girerek geliyor. Apartmanın kapısında durup kırk iki basamağa bakıyor; çıkamayacak, ama bakıyor, avucunda kırmızı ipli anahtar.'],
      [N, 'Paşa Saniye Teyze’nin kucağından inip basamakları tek tek çıkıyor ve Kaan’ın, Umut’un, Ege’nin ayaklarına sürtünüyor, sonra seninkine; üçüncü kez. Paşa bu apartmanda kimseye üç kez sürtünmez, bu bir nişan töreni sayılır.'],
      [N, 'Kaan ağzıyla “Kırk İki Basamak”ın ritmini tutmaya başlıyor ve merdivendeki herkes susuyor. Otuz dokuzuncu notada Kaan duruyor, bir basamak aşağıdaki Saniye Teyze ayağını o basamağa vuruyor; gıcırtı geliyor, herkes gülüyor ve şarkı tamamlanıyor.'],
      [N, 'Umut çay bardağını uzatırken eli bir an elinde kalıyor; çatı gecesinden beri ikiniz de bazı şeyleri söylememeyi öğrendiniz. Ege bunu görüp defterine hızla bir şey çiziyor.'],
      [N, 'Ege defterini kapatıp sana dönüyor: “Jüriye gel. Saat ikide. Bu sefer ortak olarak değil, seyirci olarak, en ön sırada.” Gülüyor; önlüğünü bu sefer düz bağlamış, çünkü hiç önlük giymemiş.'],
      [N, 'Merdiven boşluğunda sesler birbirine karışıyor: bakkalın çay bardakları, Paşa’nın mırlaması, Kaan’ın ritmi, Saniye Teyze’nin makinesi, Umut’un nefesi, Ege’nin kaleminin cızırtısı. Lale Apartmanı’nın sesleri; bir harita.'],
      [N, 'Umut bir yanında, Ege öbür yanında, Saniye Teyze bir basamak yukarıda. Hiçbiri bir şey bekler gibi değil, ama hepsi orada; bir pazartesi öğlesi, bir merdivende.']],
      ipucu: 'Bir merdivende kimin yanına oturduğun, akşamın nerede biteceğini belirleyebilir. Ya da yalnızca bir apartmanın en yaşlısına yardım edersin.',
      choices: [
        { t: 'Umut’un yanına otur. Çayını onunla iç.', to: 'j5', set: 'umut_cay2', guven: { umut: +1 } },
        { t: 'Ege’ye: “İkide en ön sırada olacağım.”', to: 'j5', set: 'ege_kahve', guven: { ege: +1 } },
        { t: 'Saniye Teyze’nin koluna gir, merdivenden inmesine yardım et.', to: 'j5', set: 'saniye_yardim', toast: 'Saniye Teyze kalemini topuzundan çıkardı. Bir şey yazdı.' }] },

    j5: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Umut’un yanına, dar basamağa oturuyorsun ve omuzlarınız değiyor. Umut çayını içmeden bardağı iki eliyle tutuyor: “Bugün hiçbir şey kesmedim. Ne bir öksürüğü ne bir boşluğu. Her şey olduğu gibi kaldı.”', 'umut_cay2'],
      [N, 'Ege gülümseyip defterini kaskının içine koyuyor: “En ön sıra. Nuran Hanım gözlüğünü takarsa sen takma, anlaştık mı?” Bisikletine binip gidiyor; jüriye dört saat var, ama Ege hayatında ilk kez erken gidecek.', 'ege_kahve'],
      [N, 'Saniye Teyze’nin koluna girip ikinci kata kadar iniyorsunuz. Kapısında durup defterini açıyor, bir satır yazıyor ve sayfayı sana göstermeden kapatıyor: “Bunu sonra okursun. Bir gün. Yönetici olunca.”', 'saniye_yardim'],
      [N, 'Akşam evde Ece işte değil; ilk vardiyasız gecesi, ya da ilk fakülte gecesi, ya da yalnızca bir gece. Kaan salonda Umut’un eski kayıt cihazıyla sardunyaların gece sesini kaydediyor, Hülya Hanım mutfakta yine helva yapıyor; yalnız yapılmaz.'],
      [N, 'Ece mutfağa gelip buzdolabını açıyor; alt raf, üst raf ve ortada annenin “Bunu ev arkadaşınla ye” kavanozu. İki kaşık ve bir tabak çıkarıyor; kavanoza kaşık sokmuyor, annesi öyle yapardı, tabağa koyup ikinizin arasına bırakıyor.'],
      [N, 'Telefonun çalıyor; annen, hem de görüntülü. Annen görüntülü aramayı sevmez, ekranda hep yalnızca alnı görünür; bu sefer bütün yüzü görünüyor ve arkasında mavi bir duvar var, senin odan.'],
      ['anne', 'Saniye Hanım aradı. Her şeyi anlattı. Bir terzi bir öğretmenden iyi anlatır, bilirsin. Arabulucu, zarf, sardunya maddesi. Ben dedim ki benim çocuğum. Ben dedim ki ben biliyordum.'],
      [N, 'Annen paranı sormuyor; sana on bin vermişti ve Ece’nin zarfı geri döndü, bunu biliyor. Sormadan “Kalsın” diyor, “o para ev arkadaşının mutfağına. Bir tencere al, büyük, herkes sığsın.”', 'anne_para_al'],
      [N, 'Annen parasını geri almış, “Siz çözün” demişti; çözdünüz. Bunu söylemiyor ama yüzünden okunuyor; gururun annedeki karşılığı bir kaş kaldırmaktır ve annen kaşını kaldırıyor.', 'anne_para_ret'],
      [N, 'Annene küçük bir kalpli bir kâğıtla her ay bin olmak üzere on bin borç yazmıştın. Annen “Borcun duruyor” diyor, “ama faizini değiştirdim: her ay bir fotoğraf. Mutfağın, masanın, kimin oturduğunun.”', 'anne_borc'],
      [N, 'Annen ekrana yaklaşıyor: “Ece kız nerede?” Telefonu çeviriyorsun, Ece mutfaktan unlu elini sallıyor. Annen “Hırkayı giymiş” diyor ve gözleri doluyor: “Tam olmuş.”'],
      [N, 'Bir de Burak’ın teklifi var; cevap için son gün pazartesiydi ve bugün pazartesi. Burak teyzene, teyzen annene söylemiş; bütün Türkiye bir apartman. Annen bir şey sormuyor ama bekliyor.', 'izmir_online'],
      ['anne', 'Dön demiyorum. Kal da demiyorum. Bir şey diyeceğim, sen karar ver. Ben senin odanı maviye boyadım. Boya kurudu. Oda bekliyor. Ama oda beklemeyi bilir. Bir oda için kimse bir hayatı bekletmez.'],
      [N, 'Ekranda arkasında mavi duvarla annen, senin arkanda sardunyalar, Kaan’ın kırmızı kayıt ışığı ve mutfaktan gelen helva kokusu. İki oda, bir telefon ekranında yan yana.']],
      ipucu: 'Bir teklifi kabul etmek bir kapıyı açar ve bir başkasını kapatır. Reddetmek kalmayı seçmektir. Annene “Gel” demek ise iki odayı bir masada birleştirmek.',
      choices: [
        { t: '“Anne, Burak’a evet diyeceğim. Mart’ta geliyorum.”', to: 'j6', if: 'izmir_online', set: 'izmir_kabul' },
        { t: '“Anne, ben burada kalıyorum. Burak’a teşekkür ederim de.”', to: 'j6', set: 'izmir_ret' },
        { t: '“Anne, gel. Bir hafta. Babamı da getir. Odamı göstereyim sana.”', to: 'j6', set: 'anne_gel' }] },

    j6: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Annen bir an hiçbir şey söylemiyor, sonra “Mart” diyor, “peki, mart.” Ekranın dışına, babana bakıyor: “Mart’ta geliyor.” Uzaktan babanın sesi geliyor, “Duydum.” Annen ekrana dönüyor; gözleri dolu, ama gülümsüyor.', 'izmir_kabul'],
      [N, 'Annen başını sallıyor: “Peki. Burak’a söylerim. Teyzen kızar, ben kızmam. Biraz kızarım.” Sonra ekrana yaklaşıyor: “Sardunyaları sabah suluyor musun?” Suluyorum, diyorsun; annen “İyi” diyor, bu bir onay.', 'izmir_ret'],
      [N, 'Annen gerçekten, sesli sesli gülüyor: “Babanı mı? Baban İstanbul’a gelmez. Gelir mi?” Ekranın dışına bakıyor ve uzaktan babanın sesi geliyor: “Gelirim.” Annen ekrana dönüyor ve hiçbir şey söyleyemiyor; bir anne bazen hiçbir şey söyleyemez.', 'anne_gel'],
      [N, 'Telefonu kapatınca ekran kararıyor ve camda bir an kendi yüzünü görüyorsun; bir buçuk ay öncekinden başka bir yüz mü? Annen olsa zayıflamışsın, yok kilo almışsın derdi; ikisi de doğru olurdu.'],
      [N, 'Gece yarısı ev uyuyor, ya da uyumuyor; her oda kendi sesinde. Ece’nin odasından bir kitap sayfasının hışırtısı, salondan Kaan’ın nefesi, mutfaktan Hülya Hanım’ın son bulaşık şıngırtısı geliyor.'],
      [N, 'Hülya Hanım mutfaktan “Helva hazır” diye sesleniyor; önce kimse kalkmıyor, sonra herkes kalkıyor. Bir kâse, dört kaşık; Kaan ilk kaşığı alıp sana uzatıyor: “Yalnız yenmez.” Melahat Hanım’ın defterinin son sayfası.'],
      [N, 'Balkona çıkıyorsun; kırmızı, pembe ve neredeyse beyaz sardunyalar. En büyük saksı toprağın dairesinin tam içinde, yerinde; bir tutanağa geçmiş olsun ya da olmasın.'],
      [N, 'Sardunyaların toprağı nemli, çünkü sabah suladın, bir buçuk aydır her sabah olduğu gibi, Melahat Hanım gibi, fincanı korkuluğa koyarak. Fincan hâlâ orada; boş, kenarında kahve izi.', 'sardunya'],
      [N, 'Karşı apartmanda ütücü teyzenin penceresi yanık, ütü gidip geliyor. Bu gece ona el sallıyorsun; ütü bir an duruyor, sonra devam ediyor. Bir selamlaşma; sonunda sen de bu mahallenin gece kulübüne kabul edildin.'],
      [N, 'Yan balkonda bir ışık yanıyor: Umut, kulaklıksız, elinde iki bardak çay. Aranızda bir karış boşluk ve duvardan değil, korkuluktan gelen dört tık: buradayım.'],
      [N, 'Telefonunda Ege’nin mesajı: “Jüri bitti. Nuran Hanım gözlüğünü takmadı. Bir kere başını salladı. Sonra bir şey dedi: ‘Bu merdivende yaşamak isterdim.’ Fincan’dayım. Kapattım ama ışık yanık. Kalp çiziyorum. Gelir misin?”'],
      [N, 'Umut çay bardağını boşluğun üstünden uzatıyor ve bir damla bile dökülmüyor. Bir buçuk ay önce kendi kahvesini ikram edip geri çekmişti; bu sefer çekmiyor.', 'umut>=3'],
      [N, 'Kapının altından Saniye Teyze’nin yazısıyla bir kâğıt kayıyor: “Yarın sabah onda apartman toplantısı. Gündem: merdiven ışığı, otuz dokuzuncu basamak, kapı, yönetici seçimi. Herkes gelsin. Sen özellikle.”'],
      [N, 'Bir şey daha var: buzdolabının kapağında, kuralların, yıldızların ve numaraların arasında Burak’ın teklif mektubunun çıktısı. Annen göndermiş, Hülya Hanım yazdırmış, Ece yapıştırmış: mart, İzmir, koltuk on yedi.', 'izmir_kabul'],
      [N, 'Mutfağa dönüp buzdolabının kapağına bakıyorsun: Nevzat Bey’in listesi, Ece’nin kuralları, senin yıldızın ve Ece’ninki, artık gerekmeyen ama kimsenin sökmediği ilaç saatleri, gülen kavanoz, üç annenin numarası ve “Saksılar burada kalacak.”'],
      [N, 'Bir buçuk ay önce kırk iki basamak çıkmıştın ve üçüncü kutudan bir kavanoz yuvarlanmıştı. Şimdi aynı evin balkonundasın; bir karış ötede bir çay, Moda’da yanık bir kafe ışığı, kapının altında bir toplantı daveti. Gece seni nereye götürecek?']],
      ipucu: 'Son gecenin nerede geçtiği, bu evin hikâyesinin nasıl anlatılacağını belirler. Bir karışlık boşluk, bir kafe ışığı, bir merdiven toplantısı ya da bir koltuk numarası.',
      choices: [
        { t: 'Yan balkona uzan. Çayı al. Dört kez tıkla.', to: 'e_balkon', if: 'umut>=4', set: 'son_umut' },
        { t: 'Montunu al. Moda’ya, Fincan’a yürü.', to: 'e_firin', if: 'ege>=4', set: 'son_ege' },
        { t: 'Davetiyeyi buzdolabına yapıştır. Yarın sabah onda merdivende ol.', to: 'e_yonetici', set: 'son_toplanti' },
        { t: 'Valizi dolaptan çıkar. Mart için değil; şimdi bakmak için.', to: 'jb2', if: 'izmir_kabul', set: 'son_izmir' }] },

    jb: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece', 'hulya', 'kaan'], lines: [
      [N, 'Kaan’ın adı masada ve Kaan’ın yüzü bembeyaz. Hülya Hanım ayağa kalkarken sandalyesi geriye devriliyor. Ece sana bakıyor; bir buçuk ay, bir menemen, bir çatı, bir hastane. Ece’nin yüzünde bir şey kapanıyor, iki kez kilitlenen bir kapı gibi.', 'suc_kaan'],
      [N, 'Kaan bir şey söylemiyor; merdivende “Bana inanıyor musun?” diye sormuştu ve bugün bir masada cevabını aldı. Kalkıp kapıya yürüyor, annesi peşinden gidiyor. Ece önce sana bakarak kalıyor, sonra o da kalkıyor.', 'suc_kaan'],
      [N, 'Kaan’a merdivende, kanıttan önce inandığını söylemiştin; bugün bir masada, kanıtlar önündeyken bunu geri aldın. Kaan kapıda durup dönüyor: “Tık tık etmez. Benim ayakkabılarım.” Sonra gidiyor.', 'kaan_inan'],
      [N, '“Zarfı ben kaybettim.” Ece kolunu tutuyor: “Hayır.” Leyla kalemini bırakıyor, Tolga geniş, fazlasıyla geniş gülümsüyor, avukatı bir şey yazıyor. Gülten Hanım sana uzun uzun bakıyor: “Emin misiniz?” Başını sallıyorsun.', 'suc_kendim'],
      [N, 'Leyla gözlüğünü kafasından indiriyor ve bir daha kaldırmıyor. Plastik kılıflar masada, Duvar_1, ilan, defter, ama kimse artık onlara bakmıyor; bir hikâye, anlatılmadan kapanıyor.'],
      [N, 'Kimseyi suçlamamak, herkesi korumak istedin; Kaan’ı, Ece’yi, Nevzat Bey’i, belki Tolga’yı bile. Ama masada bir boşluk açılıyor ve Tolga onu hemen dolduruyor: “O halde tahliye ve borç.”', 'suc_kendim'],
      [N, 'Tolga’nın gülümsemesi bu sefer geniş değil, rahat. Ceketinin iç cebi şişkin; bir zarf mı, bir telefon mu, kimse sormuyor. Kimsenin sormadığı bir soru, bir masadaki en ağır şeydir.'],
      [N, 'Gülten Hanım tutanağı yazıyor: uyuşmazlık sürüyor, anlaşma yok, Tolga’nın avukatı dava açacak. Leyla alçak sesle “Kazanabiliriz” diyor, “ama aylar sürer. Ve bu masada bir şey kırıldı.”'],
      [N, 'Nevzat Bey sandalyesinde ya da hastanesinde ya da bir telefonun ucunda; bir şey söylemiyor. Ama bu masada kırmızı ipli anahtarı kimse istemedi ve anahtar Tolga’nın cebinde kalıyor.'],
      [N, 'Saniye Teyze merdivende, defteri elinde; seni görünce açmıyor. Bugün yazacak bir şey var ama yazmıyor. Paşa da ayağına sürtünmüyor; kediler bilir.'],
      [N, 'Akşam evde Ece’nin kapısı kapalı, iki kez kilitli. Kaan salonda da çatıda da değil, annesiyle bir otel odasında ya da bir otobüste. Buzdolabının kapağında kurallar duruyor, biri yıldızını silmiş.'],
      [N, 'Dolabın üstünde bir buçuk ay önce indirdiğin valiz duruyor. Kırk iki basamak, gıcırdayan otuz dokuzuncu, otuz bir Aralık’ta biten bir sözleşme; ya da bir otobüsün koltuk numarası.']],
      ipucu: 'Bir evden ayrılmanın iki yolu var: hemen, ya da son güne kadar bekleyerek. İkisi de aynı kapıdan çıkar.',
      choices: [
        { t: 'Valizi indir. Topla. Şimdi.', to: 'e_bavul', set: 'bavul_topla' },
        { t: 'Valizi dolabın üstünde bırak. Otuz bir Aralık’a kadar bekle.', to: 'e_bavul', set: 'bavul_bekle', guven: { ece: +1 } }] },

    jb2: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Valizi dolabın üstünden indiriyorsun, içi boş. Bir buçuk ay önce içinde dört yıl vardı; şimdi bir buçuk ayı sığdırmaya çalışacaksın: bir kavanoz kapağı, bir post-it, bir kutu bellek, bir çizim.'],
      [N, 'Ece kapında durup valizi görüyor ve hiçbir şey söylemeden içeri girip yere, valizin yanına oturuyor. Kural 2: Kapım kapalıysa çalma. Senin kapın açıktı.'],
      ['ece', 'Mart. Üç ay var. Üç ayda çok şey olur. Pazar kahvaltıları. Kaan’ın sınavı. Bir perşembe, iki perşembe, on iki perşembe. Ben sayarım. Sen saymazsın, ben sayarım.'],
      [N, 'Kaan kapıda beliriyor, valizi görüyor ve hiçbir şey söylemeden gidip kendi kayıt cihazını getirip valizin içine koyuyor: “Mart’ta geri ver. Ben mart’ta sınavdayım. İzmir’in martılarını kaydet, hangi notada olduklarını söylersin.”'],
      [N, 'Ece valizin içine buzdolabından söktüğü bir kâğıt koyuyor: kuralların listesi, altında senin cümlenle, “Kural 5: Pazar kahvaltısı ortak.” Yanında iki yıldız, biri eğri, biri düz.'],
      [N, 'Balkondan dört tık, Moda’dan bir mesaj, kapının altında bir davetiye; hepsi bu gece burada. Ama valizin kapağı açık ve içinde bir liste var.']],
      ipucu: 'Bir valizi bu gece kapatmak bir kararı kapatmaktır. Açık bırakmak ise üç ayı açık bırakmak.',
      choices: [
        { t: 'Valizi kapat. Fermuarı çek.', to: 'e_bavul', set: 'bavul_topla' },
        { t: 'Valizi açık bırak. Ece’nin yanına, yere otur.', to: 'e_bavul', set: 'bavul_bekle', guven: { ece: +1 } }] },

    ji: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece', 'hulya'], lines: [
      [N, 'Kartvizit masanın altında duruyor: bir anahtar, bir ev, yukarı bir ok. Tolga görüyor ve gülümsemesi bu sefer geniş değil, tam. Avukatına bir şey fısıldıyor; avukat kalkıp Gülten Hanım’a bir kâğıt uzatıyor.', 'imza_kart'],
      [N, 'Bir kâğıt masanın üstünden Tolga’ya kayıyor: “Teklifiniz hâlâ geçerli mi?” Tolga okuyup bir an şaşırıyor, sonra kâğıdın arkasına bir şey yazıp geri kaydırıyor: “Yüzde on. On beş değil. Geç kaldın.”', 'imza_not'],
      [N, 'Gülten Hanım kâğıdı okuyup kaşlarını kaldırıyor: “Taraflardan biri uzlaşmak istiyor. Başvurunun geri çekilmesi ve kiracılardan birinin kendi adına yeni bir sözleşme imzalaması.” Leyla kalemini düşürüyor.'],
      [N, 'Ece sana bakıyor, önce anlamıyor, sonra anlıyor; yüzünde bir şey ağır ağır, bir kepenk gibi iniyor. Hülya Hanım kızının elini tutuyor, bugün gelmiş olan Kaan kapıda olduğu yerde kalıyor.'],
      [N, 'Nevzat Bey sandalyesinde ya da bir notun ucunda bir şey söylemiyor; Şule babasının elini tutuyor. Nevzat Bey sana ilk gün kapı eşiğinde baktığı gibi bakıyor; bir şey isteyecek de istemekten utanıyor gibi.'],
      [N, 'Tolga’nın altın renkli, ağır kalemi masada duruyor. Bir sözleşme: üç ay bedava, yüzde on ya da on beş, senin odan sende, Ece’nin odası ise bir misafir odası.'],
      [N, 'Koridordan Umut’un sesi gelmiyor, Ege’nin simitleri bir sandalyenin üstünde soğuyor. Saniye Teyze defterini kapatmış, kucağında tutuyor; bir terzi bir dikişin söküldüğünü sesinden bilir.'],
      [N, 'Leyla eğilip kulağına fısıldıyor: “Bunu imzalarsan ben bu masadan kalkarım.” Henüz kalkmıyor, bekliyor; herkes bekliyor.']],
      ipucu: 'Bir imza bir evi senin yapar ve bir evi kaybettirir. Kime bakarak imzaladığın, sonra neyi hatırlayacağını belirler.',
      choices: [
        { t: 'Kalemi al. İmzala.', to: 'e_imza', set: 'imza_at' },
        { t: 'Kimseye bakma. Gözlerin kâğıtta. İmzala.', to: 'e_imza', set: 'imza_bakma' }] },

    ...sonlar
  }
};
