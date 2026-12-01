import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Ev Arkadaşı · Bölüm 10 (sezon finali): "Arabuluculuk"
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
    j0: { set: 'resmi_daire', mood: G, bolum: 'Bölüm 10 · Arabuluculuk', on: ['tolga', 'ece', 'hulya'], lines: [
      [N, '“Kiracı, kira zarfını kendisi kaybetmiş ve ev sahibini suçlamaktadır.” Tolga’nın avukatı bunu okurken kapı açılıyor. Herkes kapıya dönüyor.'],
      [N, 'Arabuluculuk Bürosu, oda 4. Pencereleri buzlu bir oda; bir oval masa, sekiz sandalye, köşede bir su sebili. Duvarda bir saat, on biri beş geçeyi değil, onu iki geçeyi gösteriyor. Masanın başında arabulucu Gülten Hanım; gri saçlı, sakin, önünde tek bir kâğıt.'],
      [N, 'Sabah sekizde Lale Apartmanı’ndan hep birlikte çıktınız. Otuz dokuzuncu basamağa kimse basmadı. Saniye Teyze kapısının önündeydi, Paşa kucağında; “Gidin” dedi, “ben arkadan gelirim, dizlerim yavaş.” Bakkal kepengini açarken başıyla selam verdi.'],
      [N, 'Kadıköy’ün içinden yürüdünüz. Gece Fırını’nın önünde Cemal Abi bir poşet uzattı: “Aç arabuluculuk olmaz.” Duvardaki kadının gözleri kapalıydı. Ece bir an durup baktı. Sonra yürüdü.'],
      [N, 'Masanın bir tarafında Tolga. Lacivert takım, bu sabah traşlı, gümüş yüzük. Ayağında kahverengi makosenler. Yanında genç bir avukat, dosyası kalın. Tolga sakız çiğnemiyor. Ama odanın havasında nane kokusu var.'],
      [N, 'Masanın öbür tarafında sen. Yanında Ece; unlu, yeşil hırkalı, fırından doğruca. Yanında Hülya Hanım, kahverengi mantosuyla, kefil olarak. Leyla en uçta, plastik kılıflı dosyası önünde, gözlüğü kafasının üstünde.'],
      [N, 'Umut koridorda bekliyor; tanık değil, taraf değil, yalnızca bir komşu. Kulaklığı boynunda. Ayakkabı kutusu kucağında. Ege de koridorda; jüriden önce uğramış, elinde iki simit. Kapı kapanırken ikisi de sana başını sallıyor.'],
      [N, 'Kapıda bir hemşire ve bir tekerlekli sandalye. Sandalyede Nevzat Bey; yeleği, şapkası, dizlerinde bir battaniye. Şule arkasında. Nevzat Bey şapkasını çıkarıyor. “Günaydın” diyor. “Ben ev sahibiyim. Geç kaldım. Kalbim yüzünden.”', 'nevzat_gel'],
      [N, 'Tolga amcasını görünce yerinden kalkıyor. Sonra oturuyor. Sonra yeniden kalkıyor. Nevzat Bey ona bakmıyor. Hemşire sandalyeyi masanın senin tarafına itiyor. Nevzat Bey Gülten Hanım’a dönüyor. “Benim kiracılarımın tarafındayım” diyor.', 'nevzat_gel'],
      [N, 'Kapıda Şule. Elinde bir zarf. Noter mührü. Gülten Hanım’a uzatıyor. “Babamın azilnamesi” diyor. “Cuma günü hastanede düzenlendi. Tolga Ersoy’un vekâleti sona erdi.” Tolga’nın avukatı dosyasını yavaşça kapatıyor.', 'noter_hastane'],
      [N, 'Tolga zarfa bakıyor. Yüzü bir an bembeyaz. Sonra toparlanıyor. “Amcam hasta” diyor. “Ne imzaladığını bilmiyor.” Şule ona bakıyor. Uzun. “Bu sefer gözlüğü vardı” diyor. “Ben taktım.”', 'noter_hastane'],
      [N, 'Kapıdan Leyla’nın getirdiği bir kurye giriyor; elinde Nevzat Bey’in el yazısı notunun aslı. Mavi tükenmez. “Bu vekâleti geri alıyorum.” Gülten Hanım notu okuyor. Tolga’nın avukatı bir şey fısıldıyor: “Henüz noterde değil.” Ama oda notu duydu.', 'saglik'],
      [N, 'Gülten Hanım kâğıdına bir şey yazıyor. Sonra sana bakıyor. “Karşı taraf zarfı sizin kaybettiğinizi söylüyor” diyor. “Siz ne diyorsunuz? Buyurun. Acele yok. Ama burada her söz kayda geçer.”'],
      [N, 'Leyla’yla konuşmuştunuz: her şeyi masaya koymak. Kartları açık oynamak. Dosya önünde, plastik kılıflarda, sıralı.', 'strateji_hepsi'],
      [N, 'Leyla’yla bir uzlaşma metni hazırlamıştınız. TÜFE, zarfın iadesi, Tolga’nın vekâletten çekilmesi. Kâğıt Leyla’nın dosyasının en üstünde.', 'strateji_uzlas'],
      [N, 'Leyla’yla konuşmuştunuz: önce Tolga konuşsun. Kendi hikâyesini anlatsın. Avukatı ilk cümleyi okudu bile. Tuzak kuruldu.', 'strateji_tuzak'],
      [N, 'Gülten Hanım tarafları tanıtıyor; adlar, sıfatlar, bir tutanağın ilk satırları. “Kiracılar.” “Kefil.” “Malik.” “Malikin vekili.” Tolga “vekil” kelimesinde gülümsüyor. Henüz.'],
      [N, 'Ece masanın altında elini dizine koyuyor. Bir saniye. Sonra çekiyor. Hülya Hanım gözlüğünü takıyor. Leyla kalemini açıyor. Saat onu üç geçiyor. Söz sende.']],
      ipucu: 'Delilleri sırayla koymak bir hikâye anlatır. Bir soru sormak karşı tarafı konuşturur. Uzlaşmayla başlamak masayı yönetir ama elindekini erken gösterir.',
      choices: [
        { t: '“Delilleri sırayla koyacağım. Duvar_1’den başlayarak.”', to: 'j1', set: 'sirala' },
        { t: 'Tolga’ya dön: “Salı sabahı on biri beş geçe neredeydiniz?”', to: 'j1', set: 'soru' },
        { t: '“Önce bir uzlaşma teklifimiz var. Sonra delillerimiz.”', to: 'j1', set: 'uzlas_oku', guven: { nevzat: +1 } }] },

    j1: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya', 'saniye?saniye_tanik', 'umut', 'kaan?delil_tanik'], lines: [
      [N, 'Telefonunu masanın ortasına koyuyorsun. Duvar_1. Gülten Hanım dinliyor. “Perdeler eski, atarız. Salı ve perşembe ev boş.” Tolga’nın avukatı Tolga’ya bakıyor. Tolga pencereye bakıyor.', 'sirala'],
      [N, 'Tolga sana bakıyor. “Ataşehir’deydim” diyor. “Üç tapu, iki sözleşme.” Gülten Hanım “Hangi tapu dairesi?” diye soruyor, sakin. Tolga bir an duruyor. “Takvimime bakmam lazım.” Takvimi telefonunda; açmıyor.', 'soru'],
      [N, 'Leyla uzlaşma metnini okuyor. TÜFE kadar artış, zarfın iadesi, vekâletin sona ermesi. Tolga’nın avukatı gülüyor: “Zarfın iadesi mi? Hangi zarfın?” Leyla kâğıdı bırakıyor. “O halde delillere geçelim.”', 'uzlas_oku'],
      [N, 'Kapı yeniden açılıyor. Saniye Teyze. Gözlüğü burnunda, defteri elinde, en güzel hırkası üstünde. “Ben tanığım” diyor. “Lale Apartmanı, iki numara. Terziyim. Defterimi getirdim.” Gülten Hanım bir sandalye gösteriyor.', 'saniye_tanik'],
      [N, 'Saniye Teyze okuyor. Bir merdivende okuduğu gibi; ama bu sefer bir masada. “Salı, on biri beş. T. Tık tık. Sakız. Yukarı. On biri otuz sekiz. Aşağı. Hızlı. Kapıyı açık bıraktı.” Sayfayı çeviriyor. Bir önceki salı. Bir önceki perşembe.', 'saniye_oku'],
      [N, 'Saniye Teyze gelmedi; dizleri. Ama Leyla’nın dosyasında defter sayfasının fotoğrafı var. Gülten Hanım okuyor. “Kapıyı açık bıraktı.” Kendi kendine tekrarlıyor.', '!saniye_tanik'],
      [N, 'İlanın on iki ekran görüntüsü, tarihli. Dördüncüsü masanın ortasında. Annenin börek tepsisi, folyolu. Ve köşede beyaz bir zarf. Leyla parmağıyla tepsiyi gösteriyor. “Salı sabahı on ile on iki arası” diyor. “Bu tepsi bir saat.”', 'ilan_kaydet'],
      [N, 'İlanın görüntüleri Ege’nin arşivinden. Ege bunları proje için kaydetmişti. Dördüncüsü masada. Börek tepsisi. Zarf. Leyla “Salı sabahı” diyor. “Bu tepsi bir saat.”', '!ilan_kaydet'],
      [N, 'Kapı bir kez daha açılıyor. Umut. Elinde ayakkabı kutusu. Gülten Hanım’a bir bellek uzatıyor: Duvar_5. Kulaklığı masaya koyuyor. Gülten Hanım takıyor. Bir zarfın yırtılma sesi. Bir ıslık. Salı, on biri yirmi.'],
      [N, 'Ve bir kayıt daha; senin telefonunda. Cuma gecesi, bir kapının zincirinin arasından. “Ocak, şubat, mart bedava. Yüzde on beş. Ece Hanım ve kardeşi gider.” Tolga’nın avukatı dosyasını kapatıyor. Tolga’nın elleri masanın altında.', 'teklif_kayit'],
      [N, 'Tolga’nın avukatı bir şey not ediyor, hızlı. Sonra kalemini bırakıyor. Genç bir avukat; belki bu sabah müvekkilinin hikâyesini ilk kez bütünüyle duyuyor. Bir kez Tolga’ya bakıyor; uzun.'],
      [N, 'Leyla kılıfları tek tek masaya diziyor. Kırmızı ipin fotoğrafı. Nevzat Bey’in anahtarlığı, renk renk. Boş halka. “Altı numaranın yedeği” diyor. “Bu anahtarı malikten her hafta ‘posta kutusu’ için kim alıyordu?” Kimse cevap vermiyor. Herkes biliyor.'],
      [N, 'Tolga konuşuyor. Avukatının fısıltısına rağmen. “Bu bir komplo” diyor. “Bir kiracı, bir terzi, bir ses adamı. Zarfı kiracı kaybetti. Bir de evde kaçak bir çocuk vardı; belki o aldı. Kayıp ilanı olan bir çocuk.”'],
      [N, 'Kaan. Masanın ucunda, annesinin yanında, bir sandalyede. Bugün gelmek istedi. Elinde bir kâğıt; kendi yazısıyla, annesinin kırmızı kalemiyle düzeltilmiş. Ya da bir kayıt cihazı. Tolga’nın sesini duyunca başını kaldırıyor.', 'delil_tanik'],
      [N, 'Tolga’nın ayakkabıları masanın altında. Kahverengi makosenler. Leyla haklıydı; insanlar ayakkabılarını değiştirmez. Telefonunda bir banyo fayansının fotoğrafı; topuğunda bir çentik.', 'delil_makosen'],
      [N, 'Hülya Hanım gözlüğünü çıkarıyor. Bir öğretmenin sınav kâğıdına bakışı. Sonra Tolga’ya dönüyor. “Siz beni gece aradınız” diyor sakin bir sesle. “Kefil diye. Oğlum kaçak, dediniz. Oğlum burada. Kaçak değil. Benim oğlum.”'],
      [N, 'Gülten Hanım kalemini bırakıyor. Sana bakıyor. “Karşı taraf zarfı ya sizin kaybettiğinizi ya da evdeki genç misafirin aldığını söylüyor. Siz kimin aldığını düşünüyorsunuz? Ve neye dayanarak?”'],
      [N, 'Umut’un kayıtları, Saniye Teyze’nin defteri, Ege’nin ekran görüntüleri, Kaan’ın gözleri, annenin böreği. Bir aylık bir ev, bir masada. Hiçbiri tek başına bir şey kanıtlamıyor. Hepsi birlikte bir hikâye anlatıyor.'],
      [N, 'Oda susuyor. Su sebili bir kez fokurduyor. Nevzat Bey’in battaniyesinin üstündeki elleri. Ece’nin unlu tırnakları. Hülya Hanım’ın gözlüğü. Kaan’ın kâğıdı. Bir masada, bir aylık bir hikâye. Bir isim söylemelisin.']],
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
      [N, 'Telefonu Gülten Hanım’a uzatıyorsun. Islak fayans, sivri bir burun, topukta bir çentik. Gülten Hanım fotoğrafa bakıyor, sonra masanın altına eğiliyor. Tolga ayaklarını çekiyor. Geç. Gülten Hanım doğruluyor. “Aynı” diyor. Yalnızca bu.', 'suc_makosen'],
      [N, 'Kaan kalkıyor. Sesi titremiyor. “Çatı kapısının aralığından gördüm” diyor. “Kırmızı ipli anahtar. Gümüş yüzük. Kapıya çarptı, tık. Ablamın kapı kolunu indirdi. ‘Kız uyuyor’ dedi. Ben nefesimi tuttum.” Oturuyor. Hülya Hanım elini sırtına koyuyor.', 'suc_tanik'],
      [N, 'Bir bir sayıyorsun. Duvar_1, Duvar_5, ilan, börek tepsisi, defter, boş kırmızı ip. Her birini masaya bir kâğıt gibi koyuyorsun. Leyla her birine bir kılıf uzatıyor. Sonunda masa doluyor. Tolga’nın önünde boş bir alan kalıyor.', 'suc_kayit'],
      [N, 'Kaan bir an kalkmak istiyor. Annesi onu tutuyor. Kaan yine de konuşuyor, oturduğu yerden: “Yüzüğü kapıya çarptı. Tık.” Gülten Hanım Tolga’nın yüzüğüne bakıyor. Bir anahtar kabartması.', 'delil_tanik'],
      [N, 'Gülten Hanım hiçbir şey söylemiyor. Kâğıdına bir çizgi çekiyor. Bir yanına bir şey, öbür yanına bir şey. Sonra kalemini bırakıp Tolga’ya bakıyor. “Söz sizde” diyor. “Bu sefer kendi adınıza.”'],
      [N, 'Tolga’nın avukatı Tolga’nın kulağına bir şey fısıldıyor. Uzun. Tolga başını sallıyor, sonra sallamıyor. Sonra ceketinin iç cebine elini sokuyor. Herkes donuyor.'],
      [N, 'Tolga cebinden bir zarf çıkarıyor. Beyaz. Kenarı yırtık. İçinde yüzlükler, düzgün sayılmış, bir kısmı eksik. Zarfı masanın ortasına bırakıyor. Börek tepsisinin fotoğrafının yanına.'],
      ['tolga', 'Güvende dursun diye aldım. Kapı açıktı, ev boştu. Kiracılar dikkatsiz. Amcamın parası. Ben amcamın parasını korurum. Hep korudum. Sonra... sonra bir borç ödedim. Biraz. Geri koyacaktım.'],
      [N, '“Bir borç ödedim.” Nevzat Bey bunu duyunca gözlerini kapatıyor. Kripto, uygulama, “Amca, vergi.” İki yıl. Bir vekâlet. Gümrükte otuz yıl kaçak eşya yakalamış bir adam, kendi evinde yakalayamadı.'],
      [N, 'Kimse bir şey söylemiyor. Ece zarfa bakıyor. Bir buçuk aylık gece vardiyası. Yüzlüklerin arasında, bir köşede, unlu bir parmak izi. Ece’nin parmak izi. Zarfı sayarken bırakmış.'],
      [N, 'Nevzat Bey sandalyesinde kıpırdıyor. Yeğenine bakıyor. Uzun. Sonra elini uzatıyor; avucu yukarı. Bir şey istiyor. Tolga anlamıyor. Sonra anlıyor. Cebinden bir anahtar çıkarıyor. Kırmızı ipli. Amcasının avucuna koyuyor.', 'nevzat_gel'],
      [N, 'Tolga cebinden bir anahtar çıkarıp masaya bırakıyor. Kırmızı ipli. Şule anahtarı alıyor, babasına götürecek. Gülten Hanım anahtarı da tutanağa yazıyor. “Kırmızı ipli bir anahtar, iade edildi.”', '!nevzat_gel'],
      [N, 'Tolga’nın avukatı kalkıyor. “Müvekkilimle beş dakika” diyor. Koridora çıkıyorlar. Kapı aralık kalıyor. Koridordan bir ses: “Bunu bana neden söylemedin?” Tolga’nın sesi gelmiyor. Beş dakika sonra yalnızca avukat dönüyor; Tolga arkasından, başı önde.'],
      [N, 'Gülten Hanım bir tutanak hazırlıyor. Kira artışı yasal sınırda: on dokuz bin iki yüz. İhtarname geri alınıyor. İlan kalıcı olarak kaldırılıyor. Vekâlet sona eriyor. Zarf, eksik kısmıyla birlikte, bir hafta içinde iade edilecek.'],
      [N, 'Ece zarfı açmıyor. Yalnızca parmağını unlu izin üstüne koyuyor. Kendi izine. Bir buçuk aylık gece vardiyası geri döndü. Eksik ama geri döndü. Ece’nin yüzünde bir şey yumuşuyor; bir hamur gibi.'],
      [N, 'Leyla masanın altından sana bir kâğıt uzatıyor. Kendi el yazısıyla: “İyi iş.” Altında küçük bir kedi çizimi. Leyla çizemiyor. Kedi bir patatese benziyor.'],
      [N, 'Gülten Hanım kalemini kaldırıyor. “Tarafların eklemek istediği bir şey var mı?” diye soruyor. “Tutanağa bir madde daha girebilir. Bir tane.” Leyla sana bakıyor. Nevzat Bey sana bakıyor. Bir madde.']],
      ipucu: 'Bir özür bir aileyi onarabilir; bir anahtar bir yaşlı adamın elini doldurur. Bir sardunya maddesi ise bu masaya gelmiş en tuhaf, belki en doğru cümle olur.',
      choices: [
        { t: '“Tolga Bey amcasından özür dilesin. Burada. Tutanağa geçsin.”', to: 'j3', set: 'ozur', guven: { nevzat: +1 } },
        { t: '“Altı numaranın bütün yedek anahtarları Nevzat Bey’de kalsın. Başka kimsede değil.”', to: 'j3', set: 'anahtar_nevzat', guven: { nevzat: +1 } },
        { t: '“Balkondaki sardunyalar hiçbir kiracı döneminde kaldırılamaz.”', to: 'j3', set: 'sardunya_madde', guven: { nevzat: +1, umut: +1 }, toast: 'Gülten Hanım gülümsedi. Yazdı.' }] },

    j3: { set: 'apartman', mood: G, on: ['ece', 'kaan', 'hulya', 'saniye'], lines: [
      [N, 'Tolga bir an kıpırdamıyor. Sonra amcasına dönüyor. “Amca” diyor. Sesi küçük. Çocukken camı kırdığı gün gibi. “Özür dilerim.” Nevzat Bey bir şey söylemiyor. Ama elini uzatıp yeğeninin kolunu bir kez sıkıyor. Gülten Hanım yazıyor.', 'ozur'],
      [N, 'Gülten Hanım yazıyor. “Daireye ait bütün anahtarlar malikte kalır.” Nevzat Bey kırmızı ipli anahtarı avucunda sıkıyor. Melahat’in sistemi geri döndü. Kırmızı: altı numara, yedek. Tam.', 'anahtar_nevzat'],
      [N, 'Gülten Hanım gülümsüyor. Yazıyor: “Balkondaki sardunyalar kaldırılamaz.” Tolga’nın avukatı itiraz etmiyor; ne itiraz edeceğini bilmiyor. Nevzat Bey şapkasını çıkarıp göğsüne bastırıyor. Melahat’in sardunyaları bir resmî belgede.', 'sardunya_madde'],
      [N, 'Öğle. Lale Apartmanı. Kapının önündeki mermer; kırık lale, tükenmez kalemle çizilmiş yeni lale. Kapı ardına kadar açık. Bakkal sandalyesini çıkarmış, çay dağıtıyor. Kimin için? Herkes için.'],
      [N, 'Merdivenin girişinde bir kâğıt yok, bir terlik yok; kapı ardına kadar açık, kendiliğinden. Kaan kapının mermerindeki lalenin önünde duruyor. Cebinden bir tükenmez çıkarıyor. Lalenin yanına küçük bir ikinci lale çiziyor.'],
      [N, 'Merdivende insanlar. Kırk iki basamağın her birinde biri. Saniye Teyze ikinci katta, Paşa kucağında. Umut üçüncü katın sahanlığında, fesleğenin yanında. Ege merdivenin ortasında, bisiklet kaskı elinde; jüriye dört saat var.'],
      [N, 'Leyla bakkalın sandalyesinde, kedisiz. Telefonuyla tutanağın fotoğrafını Umut’a gönderiyor. Umut sahanlıkta mesajı okuyor, gülümsüyor, telefonunu cebine koyuyor. “Kuzenim” diyor yukarıdan. “Papağan davasından sonra en iyi işi.”'],
      [N, 'Ece zarfı kucağında tutuyor; Gülten Hanım ona geçici olarak teslim etti. İçinde yüzlükler, unlu bir parmak izi. Ece merdivenin ilk basamağına oturuyor. Zarfı açmıyor. Yalnızca tutuyor.'],
      [N, 'Ece dekanlığın formunu cuma gecesi doldurmuştu. Bugün öğleden sonra teslim edecek. Selim kapıda bekliyormuş; Ece’ye bir mesaj atmış: “Önlüğün hazır. Senin adınla.” Ece mesajı sana gösteriyor. Gülüyor.', 'ece_fakulte'],
      [N, 'Ece Cemal Abi’nin kâğıdını hırkasının cebinde taşıyor. Sabah vardiyası şefliği. Bu akşam ilk gece vardiyasız gecesi. “Gündüz uyanık olacağım” diyor. “Bir buçuk yıl sonra güneşi göreceğim.”', 'ece_firin'],
      [N, 'Ece’nin iki kâğıdı da hâlâ buzdolabında, yan yana. Ece “Bir süre ikisini de göreceğim” demişti. Bugün ikisine de bakmıyor. Bugün yalnızca zarfa bakıyor. Bir karar bir gün daha bekleyebilir.', 'ece_karar'],
      [N, 'Ege merdivenin ortasında defterini açmış, çiziyor. Basamaklar, insanlar, bir kedi, bir zarf. Bir harita. Jüriye dört saat var ve Ege projenin son sayfasını şimdi, burada, merdivenin ortasında yapıyor.'],
      [N, 'Bakkalın radyosu açık. Eski bir şarkı. Hülya Hanım başını kaldırıyor; Cemal Abi’nin fırınında da çalan şarkı. Düğün şarkısı. Gülümsüyor. Kimseye söylemeden, kendi kendine mırıldanıyor.'],
      [N, 'Paşa bir basamaktan ötekine atlıyor, herkesin ayağının dibinden geçerek. Bir kedi bütün apartmanı tek tek, acele etmeden ziyaret ediyor.'],
      [N, 'Umut aşağı bakıp ilk kez kulaklıksız bir merdiveni dinliyor. Bir buçuk aydır bu sesleri bir duvarın arkasından duydu. Şimdi hepsinin ortasında.'],
      [N, 'Hülya Hanım Kaan’ın yanına oturuyor. Merdivende. Bir öğretmen olacakken olmamış bir kadın, bir doktor olacakken olmamış bir kızın yanında, bir müzisyen olmak isteyen bir oğlanın yanında.'],
      ['hulya', 'Baban aradı. Dedi ki... dedi ki dershanenin parasını geri almış. Gitarın parasıyla. Gitarı satın almak istemiş, adam satmamış, satılmış. Yenisini alacakmış. Kaan, eve dön, demedi. Bunu da söyleyeyim. Dönmek istersen dön, dedi.'],
      [N, 'Hülya Hanım bunu söylerken mavi defterini çantasından çıkarıyor. Bir sayfa açıyor; boş. Otuz yıldır boş kalmış bir sayfa. Kalemini alıyor. Bir şey yazıyor. Kimse göremiyor. Defteri kapatıyor.'],
      [N, 'Kaan bir süre bir şey söylemiyor. Merdivenin otuz dokuzuncu basamağına bakıyor. Sonra sana. Sonra ablasına. Sonra annesine. Bir ay. Bir çatı arası. Bir vapur. Bir kavanoz. Bir masa.'],
      ['kaan', 'Burada bir okul var. Müzik lisesi. Umut abi baktı. Sınavı mart’ta. Ablamın yanında kalabilirim. Ya da annemle dönerim. Bursa’da da gitar var. Ama Bursa’da kırk iki basamak yok.']],
      ipucu: 'Kaan’a kalmasını söylemek ona bir ev verir. Dönmesini söylemek ona bir aile. Seçimi ona bırakmak ise bir aylık hikâyenin en doğru sonu olabilir.',
      choices: [
        { t: '“Kal. Ablanın yanında. Sınava çalış. Biz buradayız.”', to: 'j4', set: 'kaan_kal', guven: { kaan: +1, ece: +1 } },
        { t: '“Annenle dön. Babanla konuş. Kapı açık. Her zaman.”', to: 'j4', set: 'kaan_don', guven: { kaan: +1 } },
        { t: '“Sen seç. Bu sefer kimse senin yerine seçmeyecek.”', to: 'j4', set: 'kaan_secer', guven: { kaan: +1 } }] },

    j4: { set: 'apartman', mood: G, on: ['kaan', 'umut', 'ege', 'saniye'], lines: [
      [N, 'Kaan başını sallıyor. Hülya Hanım gözlerini kapatıyor. Sonra açıyor. “Bir yıl” diyor. “Bir yıl. Her ay ben gelirim. Börekle.” Kaan annesine sarılıyor. Hülya Hanım iki kez sırtına vuruyor. Annenden öğrenmiş olmalı.', 'kaan_kal'],
      [N, 'Kaan başını sallıyor. “Döneceğim” diyor. “Babamla konuşacağım. Sonra gelirim. Mart’ta. Sınava.” Ece kardeşinin saçını karıştırıyor. Hülya Hanım hiçbir şey söylemiyor; ama mantosunun cebinden mendilini çıkarıyor.', 'kaan_don'],
      [N, 'Kaan uzun süre düşünüyor. Sonra kalkıyor. Otuz dokuzuncu basamağa basıyor. Gıcırdıyor. “Kalıyorum” diyor. “Mart’a kadar. Sonra bakarım. Ben bakarım.” Hülya Hanım gülüyor. Ağlamadan.', 'kaan_secer'],
      [N, 'Ece kardeşine bakıyor. Bir şey söylemiyor; ama yeşil hırkasının cebinden bir şey çıkarıp Kaan’a uzatıyor. Gitaristin kâğıdı. “Perşembe” diyor. “Kahon.” Kaan kâğıdı alıyor. Cebine değil, kapüşonlunun cebine koyuyor. Senin kapüşonlunun.'],
      [N, 'Umut sahanlıktan iniyor. Elinde bir tepsi; çay. Bakkalın değil, kendi çaydanlığından. Herkese bir bardak uzatıyor; kenarı yaldızlı değil, “En iyi baba” kupası değil. Sıradan bardaklar. Seninkini en son veriyor.'],
      [N, 'Bakkal elinde çay tepsisiyle merdivenin dibinde duruyor. Kimseye bir şey sormuyor; bir aydır karşıdaki siyah arabayı o da görmüş, Saniye Teyze’ye o da söylemiş. Şimdi yalnızca çay dağıtıyor. Kadıköy böyle bir yer.'],
      [N, 'Ege merdivenin ortasından aşağı iniyor. Elinde bir defter. Lale Apartmanı’nın ses haritası; jüriye dört saat var. “Bir son sayfa eksik” diyor. “Bu merdiven. Şimdi. Herkes burada. Kaydetmem lazım. Ya da çizmem.”'],
      [N, 'Saniye Teyze defterini açıyor. Bugünün sayfası. Yazmıyor. Kalemi topuzunda kalıyor. “Bugün yazmayacağım” diyor. “Bugün herkes burada. Yazacak bir şey yok. Herkes burada olunca defter tutulmaz.”'],
      [N, 'Nevzat Bey tekerlekli sandalyesiyle değil, Şule’nin koluna girerek geliyor; hastaneye dönmeden önce bir saat. Apartmanın kapısında duruyor. Kırk iki basamağa bakıyor. Çıkamayacak. Ama bakıyor. Kırmızı ipli anahtar avucunda.'],
      [N, 'Paşa Saniye Teyze’nin kucağından iniyor. Basamakları teker teker çıkıyor. Kaan’ın ayağına, Umut’un ayağına, Ege’nin ayağına sürtünüyor. Sonra senin ayağına. Üçüncü kez. Paşa bu apartmanda kimseye üç kez sürtünmez.'],
      [N, 'Kaan ağzıyla bir ritim tutmaya başlıyor. Kırk İki Basamak. Merdivendeki herkes susuyor. Otuz dokuzuncu notada Kaan duruyor ve bir basamak aşağıdaki Saniye Teyze ayağını o basamağa vuruyor. Gıcırtı. Herkes gülüyor. Şarkı tamamlanıyor.'],
      [N, 'Umut çay bardağını uzatırken eli bir an elinde kalıyor. Bir şey söylemiyor; çatı gecesinden beri ikiniz de bazı şeyleri söylememeyi öğrendiniz. Ege bunu görüyor. Defterine bir şey çiziyor. Hızlı.'],
      [N, 'Ege defterini kapatıp sana dönüyor. “Jüriye gel” diyor. “Saat ikide. Bu sefer ortak olarak değil. Seyirci olarak. En ön sırada.” Gülüyor. Önlüğünü bu sefer düz bağlamış; çünkü önlük giymemiş.'],
      [N, 'Merdiven boşluğunda sesler: bakkalın çay bardakları, Paşa’nın mırlaması, Kaan’ın ağızla bir ritmi, Saniye Teyze’nin makinesi, Umut’un nefesi, Ege’nin kaleminin cızırtısı. Lale Apartmanı’nın sesleri. Bir harita.'],
      [N, 'Umut bir yanında, Ege bir yanında, Saniye Teyze bir basamak yukarıda. Hepsi bir şey bekliyor gibi değil. Ama hepsi oradalar. Bir merdivende, bir pazartesi öğlesi.']],
      ipucu: 'Bir merdivende kimin yanına oturduğun, akşamın nerede biteceğini belirleyebilir. Ya da yalnızca bir apartmanın en yaşlısına yardım edersin.',
      choices: [
        { t: 'Umut’un yanına otur. Çayını onunla iç.', to: 'j5', set: 'umut_cay2', guven: { umut: +1 } },
        { t: 'Ege’ye: “İkide en ön sırada olacağım.”', to: 'j5', set: 'ege_kahve', guven: { ege: +1 } },
        { t: 'Saniye Teyze’nin koluna gir, merdivenden inmesine yardım et.', to: 'j5', set: 'saniye_yardim', toast: 'Saniye Teyze kalemini topuzundan çıkardı. Bir şey yazdı.' }] },

    j5: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Umut’un yanına oturuyorsun. Basamak dar; omuzlarınız değiyor. Umut çayını içmiyor. Bardağı iki eliyle tutuyor. “Bugün bir şey kesmedim” diyor. “Hiçbir öksürüğü, hiçbir boşluğu. Her şey olduğu gibi kaldı.”', 'umut_cay2'],
      [N, 'Ege gülümsüyor. Defterini kaskının içine koyuyor. “En ön sıra” diyor. “Nuran Hanım gözlüğünü takarsa, sen takma. Anlaştık?” Bisikletine binip gidiyor; jüriye dört saat var, ama Ege erken gidecek. İlk kez.', 'ege_kahve'],
      [N, 'Saniye Teyze’nin koluna giriyorsun. İkinci kata kadar iniyorsunuz. Kapısında duruyor. Defterini açıyor, bir satır yazıyor, sayfayı sana göstermeden kapatıyor. “Bunu sonra okursun” diyor. “Bir gün. Yönetici olunca.”', 'saniye_yardim'],
      [N, 'Akşam. Ev. Ece işte değil; ilk gece vardiyasız gecesi ya da ilk fakülte gecesi, ya da yalnızca bir gece. Kaan salonda, Umut’un eski kayıt cihazıyla, sardunyaların gece sesini kaydediyor. Hülya Hanım mutfakta helva yapıyor; yine, yalnız yapılmaz.'],
      [N, 'Ece mutfağa geliyor. Buzdolabını açıyor. Alt raf, üst raf. Ortada annenin kavanozu, “Bunu ev arkadaşınla ye.” Ece iki kaşık çıkarıyor. Bir tabak. Kavanoza kaşık sokmuyor; annesi öyle yapardı. Tabağa koyuyor. İkinizin arasına.'],
      [N, 'Telefonun çalıyor. Annen. Sesli değil, görüntülü. Annen görüntülü aramayı sevmez; ekranda hep yalnızca alnı görünür. Bu sefer bütün yüzü görünüyor. Arkasında mavi bir duvar. Senin odan.'],
      ['anne', 'Saniye Hanım aradı. Her şeyi anlattı. Bir terzi bir öğretmenden iyi anlatır, bilirsin. Arabulucu, zarf, sardunya maddesi. Ben dedim ki benim çocuğum. Ben dedim ki ben biliyordum.'],
      [N, 'Annen paranı sormuyor. Sana on binini vermişti; Ece’nin zarfı geri döndü. Annen bunu biliyor. “Kalsın” diyor sormadan. “O para ev arkadaşının mutfağına. Bir tencere al. Büyük. Herkes sığsın.”', 'anne_para_al'],
      [N, 'Annen parasını geri almıştı. “Siz çözün” demişti. Çözdünüz. Annen bunu söylemiyor ama yüzünde. Gururun annedeki karşılığı bir kaş kaldırmaktır. Annen kaşını kaldırıyor.', 'anne_para_ret'],
      [N, 'Annene bir borç yazmıştın. On bin, her ay bin, küçük bir kalp. Annen “Borcun duruyor” diyor. “Ama faizini değiştirdim. Her ay bir fotoğraf. Mutfağın. Masanın. Kimin oturduğunun.”', 'anne_borc'],
      [N, 'Annen ekrana yaklaşıyor. “Ece kız nerede?” Telefonu çeviriyorsun. Ece mutfaktan el sallıyor, unlu. Annen “Hırkayı giymiş” diyor. Gözleri doluyor. “Tam olmuş.”'],
      [N, 'Ve bir şey daha. Burak’ın teklifi. Pazartesiye kadar cevap. Bugün pazartesi. Annen bunu biliyor. Burak teyzene söylemiş, teyzen annene. Bütün Türkiye bir apartman. Annen bir şey sormuyor ama bekliyor.', 'izmir_online'],
      ['anne', 'Dön demiyorum. Kal da demiyorum. Bir şey diyeceğim, sen karar ver. Ben senin odanı maviye boyadım. Boya kurudu. Oda bekliyor. Ama oda beklemeyi bilir. Bir oda için kimse bir hayatı bekletmez.'],
      [N, 'Annen ekranda. Arkasında mavi duvar. Senin arkanda sardunyalar, Kaan’ın kırmızı kayıt ışığı, mutfaktan gelen helva kokusu. İki oda, bir telefon ekranında.']],
      ipucu: 'Bir teklifi kabul etmek bir kapıyı açar ve bir başkasını kapatır. Reddetmek kalmayı seçmektir. Annene “Gel” demek ise iki odayı bir masada birleştirmek.',
      choices: [
        { t: '“Anne, Burak’a evet diyeceğim. Mart’ta geliyorum.”', to: 'j6', if: 'izmir_online', set: 'izmir_kabul' },
        { t: '“Anne, ben burada kalıyorum. Burak’a teşekkür ederim de.”', to: 'j6', set: 'izmir_ret' },
        { t: '“Anne, gel. Bir hafta. Babamı da getir. Odamı göstereyim sana.”', to: 'j6', set: 'anne_gel' }] },

    j6: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Annen bir an hiçbir şey söylemiyor. Sonra “Mart” diyor. “Peki. Mart.” Ekranın dışına bakıyor; babana. “Mart’ta geliyor” diyor. Babanın sesi, uzaktan: “Duydum.” Annen ekrana dönüyor. Gözleri dolu. Ama gülümsüyor.', 'izmir_kabul'],
      [N, 'Annen başını sallıyor. “Peki” diyor. “Burak’a söylerim. Teyzen kızar. Ben kızmam. Biraz kızarım.” Sonra ekrana yaklaşıyor. “Sardunyaları sabah suluyor musun?” Suluyorum, diyorsun. Annen “İyi” diyor. Bu bir onay.', 'izmir_ret'],
      [N, 'Annen gülüyor. Gerçekten, sesli. “Babanı mı? Baban İstanbul’a gelmez. Gelir mi?” Ekranın dışına bakıyor. Babanın sesi, uzaktan: “Gelirim.” Annen ekrana dönüyor. Hiçbir şey söyleyemiyor. Bir anne bazen hiçbir şey söyleyemez.', 'anne_gel'],
      [N, 'Telefonu kapatıyorsun. Ekran kararıyor. Bir an kendi yüzünü görüyorsun camda; bir buçuk ay öncekinden başka bir yüz mü? Annen olsa “Zayıflamışsın, yok kilo almışsın” derdi. İkisi de doğru olurdu.'],
      [N, 'Gece yarısı. Ev uyuyor. Ya da uyumuyor; her oda kendi sesinde. Ece’nin odasından bir kitap sayfası. Salondan Kaan’ın nefesi. Mutfaktan Hülya Hanım’ın son bulaşık sesi.'],
      [N, 'Hülya Hanım mutfaktan sesleniyor: “Helva hazır.” Kimse kalkmıyor; sonra herkes kalkıyor. Bir kâse, dört kaşık. Kaan ilk kaşığı alıp sana uzatıyor. “Yalnız yenmez” diyor. Melahat Hanım’ın defterinin son sayfası.'],
      [N, 'Balkona çıkıyorsun. Sardunyalar. Kırmızı, pembe, neredeyse beyaz. En büyük saksı yerinde; toprağın dairesinin tam içinde. Bir tutanağa geçmiş olsun ya da olmasın, yerinde.'],
      [N, 'Sardunyaların toprağı nemli. Sabah suladın. Bir buçuk aydır her sabah. Melahat Hanım gibi. Bir fincanı korkuluğa koyarak. Fincan hâlâ orada; içi boş, kenarında kahve izi.', 'sardunya'],
      [N, 'Karşı apartmanda ütücü teyzenin penceresi yanık. Ütü gidip geliyor. Bir an duruyor. Sonra yeniden. Bu gece ütücü teyzeye el sallıyorsun. Ütü bir an duruyor. Sonra devam ediyor. Bir selamlaşma.'],
      [N, 'Yan balkonda bir ışık yanıyor. Umut. Kulaklıksız. Elinde iki bardak çay. Bir karış boşluk. Duvardan değil, balkondan bir ses: dört tık. Korkuluğa. “Buradayım.”'],
      [N, 'Telefonunda Ege’nin mesajı: “Jüri bitti. Nuran Hanım gözlüğünü takmadı. Bir kere başını salladı. Sonra bir şey dedi: ‘Bu merdivende yaşamak isterdim.’ Fincan’dayım. Kapattım ama ışık yanık. Kalp çiziyorum. Gelir misin?”'],
      [N, 'Umut çay bardağını boşluğun üstünden uzatıyor. Dökülmüyor. Bir buçuk ay önce kendi kahvesini ikram etmiş, sonra geri çekmişti. Bu sefer geri çekmiyor.', 'umut>=3'],
      [N, 'Kapının altından bir kâğıt kayıyor. Saniye Teyze’nin yazısı. “Yarın sabah onda apartman toplantısı. Gündem: merdiven ışığı, otuz dokuzuncu basamak, kapı, yönetici seçimi. Herkes gelsin. Sen özellikle.”'],
      [N, 'Ve bir şey daha. Buzdolabının kapağında, kuralların, yıldızların, numaraların arasında. Burak’ın teklif mektubunun çıktısı; annen göndermiş, Hülya Hanım yazdırmış, Ece yapıştırmış. Mart. İzmir. Koltuk on yedi.', 'izmir_kabul'],
      [N, 'Mutfağa dönüp buzdolabının kapağına bakıyorsun. Nevzat Bey’in listesi. Ece’nin kuralları. Senin yıldızın, Ece’nin yıldızı. İlaç saatleri, artık gerekmiyor ama kimse sökmedi. Gülen kavanoz. Üç annenin numarası. “Saksılar burada kalacak.”'],
      [N, 'Bir buçuk ay önce kırk iki basamak çıktın, üçüncü kutuda bir kavanoz yuvarlandı. Şimdi aynı evin balkonundasın. Bir karış ötede bir çay. Moda’da yanık bir kafe ışığı. Kapının altında bir toplantı daveti. Gece seni nereye götürecek?']],
      ipucu: 'Son gecenin nerede geçtiği, bu evin hikâyesinin nasıl anlatılacağını belirler. Bir karışlık boşluk, bir kafe ışığı, bir merdiven toplantısı ya da bir koltuk numarası.',
      choices: [
        { t: 'Yan balkona uzan. Çayı al. Dört kez tıkla.', to: 'e_balkon', if: 'umut>=4', set: 'son_umut' },
        { t: 'Montunu al. Moda’ya, Fincan’a yürü.', to: 'e_firin', if: 'ege>=4', set: 'son_ege' },
        { t: 'Davetiyeyi buzdolabına yapıştır. Yarın sabah onda merdivende ol.', to: 'e_yonetici', set: 'son_toplanti' },
        { t: 'Valizi dolaptan çıkar. Mart için değil; şimdi bakmak için.', to: 'jb2', if: 'izmir_kabul', set: 'son_izmir' }] },

    jb: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece', 'hulya', 'kaan'], lines: [
      [N, 'Kaan’ın adı masada. Kaan’ın yüzü bembeyaz. Hülya Hanım ayağa kalkıyor; sandalyesi geriye devriliyor. Ece sana bakıyor. Bir buçuk ay. Bir menemen, bir çatı, bir hastane. Ece’nin yüzünde bir şey kapanıyor. İki kez kilitlenir gibi.', 'suc_kaan'],
      [N, 'Kaan bir şey söylemiyor. Merdivende “Bana inanıyor musun?” diye sormuştu. Bugün bir masada cevabını aldı. Kalkıyor. Kapıya yürüyor. Annesi arkasından. Ece arkasından değil; sana bakarak kalıyor. Sonra o da kalkıyor.', 'suc_kaan'],
      [N, 'Kaan’a merdivende “İnanıyorum” demiştin. Kanıttan önce. Bugün bir masada, kanıtlar önündeyken, bunu geri aldın. Kaan kapıda duruyor, dönüp bakıyor. “Tık tık etmez” diyor. “Benim ayakkabılarım.” Gidiyor.', 'kaan_inan'],
      [N, '“Zarfı ben kaybettim.” Ece kolunu tutuyor. “Hayır” diyor. Leyla kalemini bırakıyor. Tolga gülümsüyor; geniş, fazla geniş. Avukatı bir şey yazıyor. Gülten Hanım sana uzun uzun bakıyor. “Emin misiniz?” Başını sallıyorsun.', 'suc_kendim'],
      [N, 'Leyla gözlüğünü kafasının üstünden indiriyor ve bir daha kaldırmıyor. Plastik kılıflar masada; Duvar_1, ilan, defter. Kimse onlara bakmıyor artık. Bir hikâye, anlatılmadan kapanıyor.'],
      [N, 'Kimseyi suçlamamak. Herkesi korumak. Kaan’ı, Ece’yi, Nevzat Bey’i, belki Tolga’yı bile. Ama masada bir boşluk açılıyor. Tolga o boşluğu hemen dolduruyor: “O halde tahliye ve borç.”', 'suc_kendim'],
      [N, 'Tolga’nın gülümsemesi bu sefer geniş değil; rahat. Ceketinin iç cebi şişkin; bir zarf mı, bir telefon mu, kimse sormuyor. Kimsenin sormadığı bir soru, bir masada en ağır şeydir.'],
      [N, 'Gülten Hanım tutanağı yazıyor. Uyuşmazlık sürüyor; anlaşma yok. Tolga’nın avukatı dava açacak. Leyla “Kazanabiliriz” diyor, alçak sesle. “Ama aylar sürer. Ve bu masada bir şey kırıldı.”'],
      [N, 'Nevzat Bey sandalyesinde ya da hastanesinde ya da bir telefonun ucunda. Bir şey söylemiyor. Ama kırmızı ipli anahtarı bu masada kimse istemedi. Tolga’nın cebinde kalıyor.'],
      [N, 'Saniye Teyze merdivende, defteri elinde. Seni görünce defterini açmıyor. Bugün yazacak bir şey var ama yazmıyor. Paşa ayağına sürtünmüyor. Kediler bilir.'],
      [N, 'Akşam. Ev. Ece’nin kapısı kapalı. İki kez kilitli. Kaan salonda değil, çatıda değil; annesinin otel odasında ya da bir otobüste. Buzdolabının kapağında kurallar. Biri yıldızını silmiş.'],
      [N, 'Dolabın üstünde valizin. Bir buçuk ay önce indirdiğin. Kırk iki basamak. Otuz dokuzuncu gıcırdar. Bir sözleşmenin son günü otuz bir Aralık. Ya da bir otobüsün koltuk numarası.']],
      ipucu: 'Bir evden ayrılmanın iki yolu var: hemen, ya da son güne kadar bekleyerek. İkisi de aynı kapıdan çıkar.',
      choices: [
        { t: 'Valizi indir. Topla. Şimdi.', to: 'e_bavul', set: 'bavul_topla' },
        { t: 'Valizi dolabın üstünde bırak. Otuz bir Aralık’a kadar bekle.', to: 'e_bavul', set: 'bavul_bekle', guven: { ece: +1 } }] },

    jb2: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Valizi dolabın üstünden indiriyorsun. İçi boş. Bir buçuk ay önce içinde dört yıl vardı. Şimdi bir buçuk ay sığdırmaya çalışacaksın: bir kavanoz kapağı, bir post-it, bir ayakkabı kutusu bellek, bir çizim.'],
      [N, 'Ece kapında duruyor. Valizi görüyor. Bir şey söylemiyor. Sonra içeri giriyor, yere, valizin yanına oturuyor. Kural 2: Kapım kapalıysa çalma. Senin kapın açıktı.'],
      ['ece', 'Mart. Üç ay var. Üç ayda çok şey olur. Pazar kahvaltıları. Kaan’ın sınavı. Bir perşembe, iki perşembe, on iki perşembe. Ben sayarım. Sen saymazsın, ben sayarım.'],
      [N, 'Kaan kapıda beliriyor. Valizi görüyor. Bir şey söylemiyor. Gidip kendi kayıt cihazını getiriyor; valizin içine koyuyor. “Martta geri ver” diyor. “Mart’ta ben sınavdayım. İzmir’in martılarını kaydet. Hangi notada olduklarını söylersin.”'],
      [N, 'Ece valizin içine bir şey koyuyor. Bir kâğıt. Buzdolabından sökülmüş. Kuralların listesi. Altında senin cümlen: “Kural 5: Pazar kahvaltısı ortak.” Yanında iki yıldız; biri eğri, biri düz.'],
      [N, 'Balkondan dört tık geliyor. Moda’dan bir mesaj. Kapının altında bir davetiye. Hepsi bu gece burada. Ama valizin kapağı açık ve içinde bir liste var.']],
      ipucu: 'Bir valizi bu gece kapatmak bir kararı kapatmaktır. Açık bırakmak ise üç ayı açık bırakmak.',
      choices: [
        { t: 'Valizi kapat. Fermuarı çek.', to: 'e_bavul', set: 'bavul_topla' },
        { t: 'Valizi açık bırak. Ece’nin yanına, yere otur.', to: 'e_bavul', set: 'bavul_bekle', guven: { ece: +1 } }] },

    ji: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece', 'hulya'], lines: [
      [N, 'Kartvizit masanın altında. Bir anahtar, bir ev, bir yukarı ok. Tolga görüyor. Gülümsemesi bu sefer geniş değil; tam. Avukatına bir şey fısıldıyor. Avukat kalkıyor, Gülten Hanım’a bir kâğıt uzatıyor.', 'imza_kart'],
      [N, 'Kâğıt masanın üstünden Tolga’ya kayıyor. “Teklifiniz hâlâ geçerli mi?” Tolga okuyor. Bir an şaşırıyor. Sonra kâğıdın arkasına bir şey yazıp geri kaydırıyor: “Yüzde on. On beş değil. Geç kaldın.”', 'imza_not'],
      [N, 'Gülten Hanım kâğıdı okuyor. Kaşlarını kaldırıyor. “Taraflardan biri uzlaşmak istiyor” diyor. “Başvurunun geri çekilmesi ve kiracılardan birinin kendi adına yeni bir sözleşme imzalaması.” Leyla kalemini düşürüyor.'],
      [N, 'Ece sana bakıyor. Anlamıyor. Sonra anlıyor. Yüzünde bir şey ağır ağır kapanıyor; bir kepenk gibi. Hülya Hanım kızının elini tutuyor. Kaan kapıda; bugün gelmişti. Duruyor.'],
      [N, 'Nevzat Bey sandalyesinde ya da bir notun ucunda. Bir şey söylemiyor. Şule babasının elini tutuyor. Nevzat Bey sana bakıyor; ilk gün kapı eşiğinde baktığı gibi. Bir şey isteyecek de istemekten utanıyor gibi.'],
      [N, 'Tolga’nın altın renkli kalemi masada. Ağır. Bir sözleşme. Üç ay bedava. Yüzde on ya da on beş. Senin odan sende. Ece’nin odası bir misafir odası.'],
      [N, 'Koridordan Umut’un sesi gelmiyor. Ege’nin simitleri bir sandalyenin üstünde, soğuyor. Saniye Teyze defterini kapatmış, kucağında tutuyor. Bir terzi bir dikişin söküldüğünü sesinden bilir.'],
      [N, 'Leyla eğilip kulağına bir şey fısıldıyor: “Bunu imzalarsan ben bu masadan kalkarım.” Kalkmıyor henüz. Bekliyor. Herkes bekliyor.']],
      ipucu: 'Bir imza bir evi senin yapar ve bir evi kaybettirir. Kime bakarak imzaladığın, sonra neyi hatırlayacağını belirler.',
      choices: [
        { t: 'Kalemi al. İmzala.', to: 'e_imza', set: 'imza_at' },
        { t: 'Kimseye bakma. Gözlerin kâğıtta. İmzala.', to: 'e_imza', set: 'imza_bakma' }] },

    ...sonlar
  }
};
