import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 7: "İlan"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Çarşamba sabahı Nevzat Bey kirayı almaya gelir. Ege'nin bulduğu ilan: "Moda'ya 5 dakika, tarihi Lale Apartmanı", ev sahibi Tolga.
// Fotoğraflar salı sabahı çekilmiş: tezgâhta annenin folyolu börek tepsisi, köşede beyaz kira zarfı. Nevzat Bey evinin ilanını ilk kez
// görür. Fincan'da arama planı. İskelede simitçi; Karaköy vapurunda Kaan ağzıyla gitar çalıp para topluyor. Kaan'la güvertede konuşma;
// gümüş yüzüklü adam. Karaköy iskelesinde bekleyiş. Akşam Hülya Hanım'ın mesajı: "Yarın sabah Kadıköy'deyim." Gece ilan silinir.
// Bölüm, sabah sekizde kapının çalınmasıyla biter.
//
// Mekânlar: ev (ev içi), kafe (Fincan), iskele (Kadıköy ve Karaköy iskeleleri), vapur (Kadıköy-Karaköy vapuru, salon).
// Önceki bölümlerden okunan bayraklar: anne_para_al, anne_para_ret, anne_borc, zarf_cekmece, zarf_dolap, zarf_oda, kaan_inan,
//   kaan_bilmem, kaan_sus, kaan_sahne, tolga_foto, sardunya, salon_kal, cati_kal, umut_sor, iz_foto, saniye_tanik.
// Bu bölümün bayrakları:
//   nevzat_zarf / erteleme / ilan_nevzat       Nevzat Bey kapıdayken
//   ilan_kaydet / ilan_sikayet / tolga_ara     ilanla ne yapılır (ilan_kaydet: 10. bölüm okur)
//   ara_umut / ara_ece / ara_ege               Kaan'ı kiminle aramaya
//   bekle / bin / simitci                      iskelede
//   yaklas / sarki_bitsin / bozuk_para         vapurda Kaan'ı görünce
//   eve_gel / anneyi_ara / kaan_sec            güvertede (anneyi_ara: 8. bölüm okur)
//   umut_yakin / ege_yakin / ece_saril / umut_mesaj / ege_mesaj / denize_bak   Karaköy iskelesinde
//   gercek_plan / selim_plan / karsila_plan    Hülya Hanım'ın gelişine hazırlık (8. bölüm okur)
//   gece_ece / gece_umut / gece_ege            son gece
// Delil: ilan (g1).

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'ev', mood: G, bolum: 'Bölüm 7 · İlan', on: ['nevzat', 'ece', 'anne'], lines: [
      [N, 'Nevzat Bey kapıda, elinde simit torbası, “Günaydın” diyor. Aynı anda telefonunda Ege’nin mesajı açılıyor: kendi evinin fotoğrafları, bir ilanda.'],
      [N, 'Sabah sekiz. Kaan’ın notu hâlâ mutfak masasında. Büyük, yuvarlak, eğri harfler. “Otuz dokuzuncu basamağa basmayın.” Ece gece hiç uyumamış; fırından gelmiş, notun başında oturmuş, yeşil hırkasıyla.'],
      [N, 'Annen mutfakta, bir tava sucuklu yumurtanın başında. Nevzat Bey’i görünce spatulayı bırakıyor, önlüğünü düzeltiyor; önlük Ece’nin. “Buyurun beyefendi” diyor. “Siz ev sahibisiniz. Ben anneyim. Çay?”'],
      [N, 'Nevzat Bey şapkasını çıkarıyor. Annene bakıyor, kibarca başını eğiyor. Gümrükte otuz yıl çalışmış bir adamın selamı. Simit torbasını annene uzatıyor. Annen torbayı alıyor, içine bakıyor, “Taze” diyor. Bir onay.'],
      [N, 'Masanın üstünde annenin parası. On bin. Lastikle tutturulmuş, kenarlarında annenin parmak izleri. Yanında Ece’nin cüzdanından çıkan son dört bin. Kalanı teyzenin havalesinden. On sekiz.', 'anne_para_al'],
      [N, 'Masanın üstünde yalnızca Ece’nin cüzdanından çıkan son dört bin ve senin hesabında kalan üç bin. Annenin parasını geri vermiştin. Yedi bin. On sekizin yanında küçük bir yığın.', 'anne_para_ret'],
      [N, 'Masanın üstünde annenin parası ve yanında bir kâğıt. “Borç. On bin. Her ay bin.” Annenin çizdiği küçük kalp. Ece’nin dört bini. Teyzenin havalesi. On sekiz. Bir borç senedi gibi bir kira.', 'anne_borc'],
      [N, 'Nevzat Bey annene Melahat’i anlatıyor; iki cümlede. Annen ona babanı anlatıyor; iki cümlede. İki yabancı, iki cümle, otuz yıllık iki evlilik. Bir çay bardağının etrafında anlaşıyorlar.'],
      [N, 'Ece Kaan’ın notunu katlayıp hırkasının cebine koyuyor. Nevzat Bey notu görüyor ama sormuyor. Kiracının evine girilmez; kiracının kâğıtlarına da bakılmaz.'],
      [N, 'Telefonun titriyor. Ege: “Bunu gördün mü? Proje için Kadıköy’de eski binaların fotoğraflarını arıyordum. Bu ilan çıktı. Bu senin evin değil mi? Bu senin balkonun.”'],
      [N, 'Bağlantıyı açıyorsun. Bir günlük kiralık ev sitesi. Başlık: “Moda’ya 5 dakika! Tarihi Lale Apartmanı’nda yüksek tavanlı, nostaljik, şirin daire.” Gecelik iki bin beş yüz. “Ocak’tan itibaren müsait.”'],
      [N, 'Ev sahibi: Tolga. Profil fotoğrafı: güneş gözlüğü, havuz başı. Altında küçük bir rozet: “Süper Ev Sahibi.” Değerlendirmeler: kırk iki. Kırk iki tane. Başka evleri de var demek.'],
      [N, 'Fotoğrafları kaydırıyorsun. Bir. İki. Kendi evin, bir yabancının vitrininde. Salonun ışığı, kendi görmediğin bir açıdan. Fotoğrafçı iyiymiş. Evin en güzel halini yakalamış. Senin olmadığın halini.'],
      [N, 'Nevzat Bey çay bardağını alıyor, oturuyor. Sana bakıyor. Elinde telefon, yüzünde bir şey. “Ne oldu evladım?” diyor. “Yüzün değişti. Sardunyalar mı? Kurudu mu?”'],
      [N, 'Kirayı vermeyi bekliyor. Bir buçuk aydır her ay olduğu gibi. Elden. Kâğıda ve ele inanan bir adam. Telefonundaki ekran ise onun hiç inanmadığı bir şey: ekran.'],
      [N, 'Ece sana bakıyor. Ne olduğunu bilmiyor, ama yüzünden okuyor. Annen spatulayı yeniden alıyor; yumurta yanmasın. Nevzat Bey çay bardağını iki eliyle tutmuş, bekliyor.']],
      ipucu: 'Bir yaşlı adama bir kaybı söylemek dürüstlüktür. Ertelemek zaman kazandırır. Ona kendi evinin ilanını göstermek ise bir yeğeni bir anda bir yabancıya dönüştürebilir.',
      choices: [
        { t: '“Nevzat Bey, salı günü kira zarfı kayboldu. Size söylemem lazım.”', to: 'g1', set: 'nevzat_zarf', guven: { nevzat: +1 } },
        { t: '“Kirayı bir hafta sonra versek olur mu?”', to: 'g1', set: 'erteleme' },
        { t: 'Telefonu ona uzat: “Bu sizin eviniz. Bu ilanı siz mi verdiniz?”', to: 'g1', set: 'ilan_nevzat' }] },

    g1: { set: 'ev', mood: G, on: ['nevzat', 'ece', 'anne'], delil: 'ilan', lines: [
      ['nevzat', 'Kayboldu mu? Nasıl kayboldu? Burada mı kayboldu? Bu evde mi? Bu evde hiçbir şey kaybolmazdı. Melahat bir iğneyi bile bulurdu. Ne zaman? Salı mı? Saat kaçta?', 'nevzat_zarf'],
      [N, 'Nevzat Bey’in sorusu bir gümrük memurunun sorusu. Saat kaçta. Annen Saniye Teyze’nin defterini ezberlemiş: “On biri beş geçe” diyor. “Saniye Hanım yazmış.” Nevzat Bey annene bakıyor. Bir şey anlıyor.', 'nevzat_zarf'],
      ['nevzat', 'Bir hafta mı? Tabii. Tabii evladım. İki hafta. Bir ay. Benim acelem yok. Benim kimseye borcum yok. Kira bana mı lazım? Tolga’ya lazım. Ona veriyorum zaten çoğunu. Vergi diyor.', 'erteleme'],
      [N, '“Ona veriyorum zaten çoğunu.” Nevzat Bey bunu bir sır gibi değil, olağan bir şey gibi söylüyor. Kendi kirasının çoğunu yeğenine veren bir ev sahibi. Annen spatulayı bırakıyor.', 'erteleme'],
      [N, 'Telefonu uzatıyorsun. Nevzat Bey gözlüğünü cebinden çıkarıyor. Bugün yanında. Takıyor. Ekrana bakıyor. Bir fotoğraf. Bir fotoğraf daha. Parmağı titrek, ekranı kaydırıyor; yanlış yere basıyor, geri dönüyor.', 'ilan_nevzat'],
      [N, 'Telefonu herkesin görebileceği yere, masanın ortasına koyuyorsun. Fotoğraflar. Bir, iki, üç. Senin salonun, perdeler aralık, sabah ışığı. Senin banyon, ayaklı küvet, “nostaljik.” Senin balkonun.'],
      [N, 'Balkon fotoğrafında sardunyalar yok. Kenara çekilmiş, kadrajın dışına itilmişler. Yerlerinde iki katlanır sandalye ve küçük bir masa; Tolga’nın getirdiği eşyalar. Duvar_1: “Saksıları kaldırırız, yerine iki sandalye.”'],
      [N, 'Nevzat Bey balkon fotoğrafına bakıyor. Uzun. Sardunyaların olmadığı bir balkona. Otuz bir yıl. Melahat’in kahve fincanını koyduğu korkuluk. Fotoğrafta korkulukta bir şampanya kadehi var.'],
      [N, 'Dördüncü fotoğraf. Mutfak. Geniş açı, iyi ışık. Tezgâhın üstünde, köşede, folyoya sarılı bir tepsi. Annenin böreği. Salı sabahı otobüsten inen, iskeleden taşınan börek.'],
      [N, 'Ve fotoğrafın sağ alt köşesinde, Ev Defteri’nin yanında, çekmece yarı açık, içinde beyaz bir zarf. Kira zarfı. Fotoğrafçı çekmeceyi açmış, zarfı görmüş, fotoğrafı çekmiş.', 'zarf_cekmece'],
      [N, 'Ve fotoğrafın üst köşesinde, buzdolabının tepesinde, Kuşadası 1998 mıknatısının altından bir parmak taşan beyaz bir zarf. Kira zarfı. Fotoğrafçı onu görmüş olmalı; kadrajın tam kenarında.', 'zarf_dolap'],
      [N, 'Beşinci fotoğraf. Senin odan. “Çalışma odası olarak da kullanılabilir.” Kitaplığın. Kitaplar dışarı çekilmiş, ters dizilmiş; arkalarında, beyaz bir zarfın köşesi görünüyor. Kira zarfı. Salı sabahı.', 'zarf_oda'],
      [N, 'Annen fotoğrafa eğiliyor. “Benim böreğim” diyor. Sesi alçak. “Benim tepsim. Salı. Saat ondan sonra. Biz on birde çıktık. Börek oradaydı. Zarf oradaydı. Bu adam oradaydı.”'],
      [N, 'Altıncı fotoğraf. Koridor. Ece’nin kapısı kapalı; kolunda mavi havlu. Fotoğrafçı o kapının önünde durmuş, kapalı kapıyı çekmiş. Ece’nin uyuduğu bir kapıyı. Ece fotoğrafa bakıyor ve bir adım geri çekiliyor.'],
      [N, 'İlan metninde bir cümle: “Ev sahibi aynı binada oturuyor, her türlü ihtiyacınızda yanınızda.” Nevzat Bey bu cümleyi iki kez okuyor. “Ben Kozyatağı’nda oturuyorum” diyor. “Ben kimsenin yanında değilim.”'],
      [N, 'Böreğin tepsisi bir saat gibi. Salı sabahı on ile on iki arası. Saniye Teyze’nin defteri: on biri beş, on biri otuz sekiz. Zarf fotoğrafta var. Akşam yoktu.'],
      [N, 'Nevzat Bey gözlüğünü çıkarıyor. Bir kez siliyor. Yeniden takıyor. Ekranın altındaki ismi okuyor: “Ev sahibi: Tolga.” Elleri masanın üstünde. Bir süre hiçbir şey söylemiyor. Sonra yalnızca “Benim evim” diyor.'],
      [N, 'Sonra Nevzat Bey bir şey yapıyor. Cebinden anahtarlığı çıkarıyor. Kırmızı ipin ucundaki boş halkayı, parmaklarının arasında, uzun uzun çeviriyor.']],
      ipucu: 'Bir ilan bir gece içinde silinebilir. Kaydetmek sessizdir. Şikâyet etmek hızlıdır ama sahibini uyarır. Aramak ise savaşı açar.',
      choices: [
        { t: 'Her fotoğrafın ekran görüntüsünü al. Tarihli. Ege’ye ve Leyla’ya gönder.', to: 'g2', set: 'ilan_kaydet', toast: 'On iki ekran görüntüsü. Üç ayrı yere.' },
        { t: 'Siteye şikâyet et: “Bu ev kiracılı. Bu ilan sahte.”', to: 'g2', set: 'ilan_sikayet' },
        { t: 'Tolga’yı ara. Şimdi.', to: 'g2', set: 'tolga_ara', guven: { nevzat: -1 } }] },

    g2: { set: 'kafe', mood: G, on: ['ege', 'umut', 'ece'], lines: [
      [N, 'Ekran görüntüleri. Bir, iki, on iki. Telefonunun galerisinde tarih ve saatle. Ege’ye, Leyla’ya, kendine e-postayla. Leyla bir dakika içinde cevap veriyor: “Mükemmel. Silmesinden önce. Bu işte zamanlama her şey.”', 'ilan_kaydet'],
      [N, 'Şikâyet formunu dolduruyorsun. “Kiracılı ev.” Gönder. Bir otomatik cevap: “Bildiriminiz alındı.” Ekran görüntüsü almayı unutuyorsun. Ege sonra “Ben almıştım” diyor. “Proje için. Her şeyi kaydederim, biliyorsun.”', 'ilan_sikayet'],
      [N, 'Tolga’yı arıyorsun. İkinci çalışta açıyor. “Günaydın” diyor; Duvar_1’in sesi. “İlan mı? Hangi ilan? Ha, o. Portföy çalışması. Ocak’tan sonrası için. Siz zaten çıkmış olacaksınız. Bir sorun mu var?” Telefonu sen kapatıyorsun.', 'tolga_ara'],
      [N, 'Nevzat Bey arkandan sesleniyor: “Tolga mı? Ver bana.” Ama sen kapatmışsın. Nevzat Bey elini uzatmış, havada kalıyor. Bir an sana kırgın bakıyor. Sonra elini indiriyor.', 'tolga_ara'],
      [N, 'Nevzat Bey bir süre hiçbir şey söylemiyor. Sonra kalkıyor. Balkona yürüyor. Sardunyaların yanında duruyor. En büyük saksıya dokunuyor, toprağına. Nemli. Biri sabah sulamış.'],
      [N, '“Bunlar burada kalacak” diyor, kimseye dönmeden. “Bu saksılar. Bu balkonda. Kim gelirse gelsin. Bunu yazın bir yere. Ben söyledim.” Annen bir kâğıt alıp yazıyor. Nevzat Bey imzalıyor. Gözlüğüyle.'],
      [N, 'Nevzat Bey kirayı almadan gidiyor. Kapıda annene “Hanımefendi” diyor, şapkasını takıyor. Ece’ye “Kızım” diyor. Sana bakıyor, bir şey diyecek, diyemiyor. Bastonu her basamakta üç kez.'],
      [N, 'Saat on. Fincan. Sevim Abla bugün kafeyi kapattı; “özel toplantı” yazdı kapıya. Ege böyle istedi. Masaların ikisi birleştirilmiş. Bir masada Ege, laptop açık. Yanında Umut, kulaklık boynunda. Ece sana bakıyor.'],
      [N, 'Sevim Abla mutfakta. Kafeyi kapattı ama kendisi gitmedi. Bir tepsi poğaça yapmış. “Arama ekibine” diyor. “Aç arama yapılmaz.” Tepsiyi masanın ortasına koyuyor. Dede, kahve makinesi, bir hırıltıyla onaylıyor.'],
      [N, 'Ege laptopta bir harita açmış. Kadıköy. Kırmızı noktalar. “Kaan’ın gidebileceği yerler” diyor. “Fırın, iskele, çarşı, Arka Oda, Moda sahili. Bir de vapurlar.” Bir de vapurlar. Umut başını sallıyor.'],
      [N, 'Umut kulaklığını çıkarıp masaya koyuyor. “Ben dün gece bir şey duydum” diyor. “Gece üçte. Çatı kapısı. Sonra bir şarkı, çok uzaktan, sokaktan. Kırk İki Basamak. Gidiyordu ve söylüyordu.”'],
      [N, 'Ege bir video açıyor. Mahalle grubundan. Dün gece, saat on bir. Karaköy vapurunun salonu. Bir çocuk, kapüşonlu, ağzıyla bir gitar çalıyor. Önünde ters çevrilmiş bir kapüşon değil, bir bere; içinde bozukluklar.'],
      [N, 'Videonun altında yorumlar. “Bu çocuk efsane.” “Kırk İki Basamak mı bu şarkının adı?” “Sabah yine çalıyordu, yedi buçuk vapurunda.” Bu sabah. Yedi buçuk. Kaan para kazanıyor. Yediklerini geri ödemek için.'],
      [N, 'Dün gece Arka Oda’da çekilen videolar onu ünlü yaptı. Kırk bin, şimdi yüz yirmi bin. Kaan’ın kendi seçtiği sahne bu: bir vapurun salonu, bir bere, ve kimsenin kayıp ilanına bakmadığı bir kalabalık.', 'kaan_sahne'],
      [N, 'Kaan gitmeden önce merdivende sana sormuştu: “Bana inanıyor musun?” Sen “İnanıyorum” demiştin. “Senin ayakkabıların tık tık etmez.” Şimdi Kaan’ın inandığın ayakkabıları bir vapurun salonunda, bir şarkının ritmini tutuyor.', 'kaan_inan'],
      [N, 'Kaan gitmeden önce merdivende sana sormuştu. Sen “Bilmiyorum” demiştin. Şimdi biliyorsun. İlandaki zarf, böreğin tepsisi, on biri beş. Kaan vapurdaydı. Ona bunu söylemen gerek. Yüzüne.', 'kaan_bilmem'],
      [N, 'Kaan gitmeden önce merdivende başını omzuna koymuştu. Sen hiçbir şey söylememiştin. Şimdi söyleyecek çok şeyin var. Ama önce onu bulmalısın.', 'kaan_sus'],
      [N, 'Ece videoya bakmıyor. Ellerine bakıyor. Sonra bakıyor. Kardeşinin yüzü, bir vapurun salonunda, gözleri kapalı, bütün bedeniyle çalıyor. “O hep böyle çalardı” diyor. “Gitarı varken. Odasında. Kapıyı kapatırdı. Ben kapının önünde otururdum.”'],
      [N, 'Sevim Abla Ece’nin omzuna bir el koyuyor. Bir şey söylemeden. Sonra bir poğaça daha koyuyor önüne. Ece poğaçayı yemiyor ama tutuyor; avucunda sıcak bir şey.'],
      [N, 'Umut ayağa kalkıyor. “Ben vapurları bilirim” diyor. “Her düdüğü. Hangi vapur hangi saatte, hangi iskeleye.” Ege ayağa kalkıyor. “Ben Kaan’ın şarkısını bilirim. Haritasını çizdim.” Ece ayağa kalkmıyor. Ellerine bakıyor.'],
      [N, 'Ece’nin ellerinde Kaan’ın notu. “Parayı ben almadım.” Ece Kaan’a inanmamıştı. Ya da inanmıştı ama bakamamıştı. Şimdi kim bakacak ona? Kiminle gideceksin?']],
      ipucu: 'Kiminle aradığın, Kaan’ı bulduğunda yanında kimin olacağıdır. Ve o anın kimin hatırasına yazılacağı.',
      choices: [
        { t: '“Umut, sen vapurları biliyorsun. Benimle gel.”', to: 'g3', set: 'ara_umut', guven: { umut: +1 } },
        { t: '“Ece, benimle gel. Onu sen bulmalısın.”', to: 'g3', set: 'ara_ece', guven: { ece: +1 } },
        { t: '“Ege, şarkının haritası sende. Gidelim.”', to: 'g3', set: 'ara_ege', guven: { ege: +1 } }] },

    g3: { set: 'iskele', mood: G, on: ['umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Umut kulaklığını takıyor ama müzik açmıyor. “Düdükleri dinleyeceğim” diyor. Ege ile Ece fırına ve çarşıya gidiyor. Ege giderken sana bakıyor; bir şey söylemiyor. Umut senin yanında, adımları seninkine uyuyor.', 'ara_umut'],
      [N, 'Ece montunu alıyor. Yeşil hırka montun altında. Umut ile Ege fırına ve çarşıya gidiyorlar. Ece kapıda duruyor, sana bakıyor. “Ya bulamazsak?” diyor. Bir cevap beklemiyor. Yürüyor.', 'ara_ece'],
      [N, 'Ege laptopunu kapatıp çantasına sokuyor. “Harita bende” diyor. Umut ile Ece fırına ve çarşıya. Ege seninle. Kapıdan çıkarken önlüğünü çıkarmayı unutuyor. Ters bağlı. Sen çözüyorsun. Ege kıpırdamıyor.', 'ara_ege'],
      [N, 'Kadıköy’ün içinden iskeleye yürüyorsunuz. Gece Fırını’nın önünden geçerken Cemal Abi’nin kepengi yarı inik. Bir kâğıt asılı: “Kaan’ı gören Cemal’e söylesin.” Cemal Abi’nin el yazısı, kalın, unlu.'],
      [N, 'Duvar resmindeki kadının gözleri kapalı. Bugün kimse ona bakmıyor. Herkes bir çocuğu arıyor; bir kayıp ilanında değil, bir vapurun salonunda.'],
      [N, 'Kadıköy iskelesi, sabah on bir. Bir hafta önce burada annenle buluştun; dört poşet, bir tepsi. Bir ay önce burada bir kapüşonlu gördün; simidini ikiye bölüyordu.'],
      [N, 'İskelenin girişinde bir çiçekçi. Kovalarda karanfiller, sarı, kırmızı. Çiçekçi kadın Kaan’ın fotoğrafına bakıyor, başını sallıyor. “Sabah bana bir şarkı söyledi” diyor. “Bir karanfil verdim. Kulağının arkasına taktı.”'],
      [N, 'Simitçi aynı simitçi. Aynı tezgâh, aynı martılar. Simitçi seni tanımıyor ama Kaan’ın fotoğrafını tanıyor. Telefonu gösteriyorsun. Simitçi başını sallıyor, bir simidi ikiye bölüyor, yarısını kendi ağzına atıyor.'],
      [N, '“Bu çocuk” diyor simitçi. “Sabah yediden beri vapurda. Her vapura biniyor, iniyor, biniyor. Çalıyor. Ağzıyla. Bana iki simit borcu var, dedi öderim. Ödedi. Bozuk parayla. Saydım. Tam.”'],
      [N, 'Simitçi tezgâhın altından bir bere çıkarıyor. Eski, mavi. “Bunu unuttu” diyor. “Dün. Bugün yeni bir bere almış. Bunu sana vereyim, sen ona ver. Ben vapura binmem. Denizden korkarım.” Kadıköy’de denizden korkan bir simitçi.'],
      [N, 'Simitçinin yanında bir ayakkabı boyacısı oturuyor. Yaşlı, sandığı pirinç süslemeli. Kaan’ın fotoğrafına bakıyor. “O çocuk” diyor. “Sabah ayakkabısını boyamak istedi. Dedim bu ayakkabı boyanmaz, bu ayakkabı emekli. Güldü.”'],
      [N, 'Bereyi alıyorsun. İçinde bir kâğıt. Kaan’ın yazısı. Bir liste: “Simitçi abi: 2 simit, ödendi. Cemal abi: ekmek, ödenecek. Saniye teyze: kazak, ödenecek. Paşa: mama, 1 tane, ödenecek. Reçel: ödenecek.” Hepsi tek tek.'],
      [N, 'Ve listenin en altında, daha büyük harflerle: “Zarf: almadım. Ödenmeyecek. Çünkü almadım.” Altı iki kez çizilmiş. Annenin “Bunu tek başına yeme” yazısı gibi.'],
      [N, 'Kâğıdı katlayıp cebine koyuyorsun. Bir çocuğun hesap defteri. Bir kayıp ilanında yazmayan her şey burada yazıyor: kime ne borçlu, neyi almadı. Bu kâğıt bir kimlik kartından daha çok şey söylüyor.'],
      [N, 'Yanındaki kişi kâğıdı omzunun üstünden okuyor. Bir şey söylemiyor. Ama elini bir an omzunda tutuyor.'],
      [N, 'İskelede bir vapur yanaşıyor. Karaköy vapuru. Düdük. Umut haklıydı, re bemol. Yolcular iniyor; bir dalga gibi, iskeleden sokağa. Kaan aralarında değil. Bu vapurda değil. Bir sonraki on dakika sonra.'],
      [N, 'Yanındaki kişi saati gösteriyor. Bir sonraki vapur. Ya da bir öncekinin dönüşü. Kaan hangisinde? Simitçi “Yirmi dakikada bir dönüyor” diyor. “Bir oraya, bir buraya. Martı gibi.”'],
      [N, 'Vapur kalkmak üzere. Görevli zincirin başında. Turnikeler. İskelede beklemek, bir sonraki vapuru beklemek demek. Binmek, Kaan’ı denizin ortasında bulmak demek. Ya da simitçinin telefonu var.']],
      ipucu: 'Beklemek sabır ister ama iskele bir buluşma yeridir. Binmek hızlıdır. Simitçinin gözü ise bütün gün burada.',
      choices: [
        { t: 'İskelede bekle. Kaan buraya dönecek.', to: 'g4', set: 'bekle' },
        { t: 'Koş, zincir kapanmadan vapura bin.', to: 'g4', set: 'bin' },
        { t: 'Simitçiye numaranı ver: “Görürseniz arayın.” Sonra bin.', to: 'g4', set: 'simitci', guven: { kaan: +1 } }] },

    g4: { set: 'vapur', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Bekliyorsun. On dakika. Bir vapur yanaşıyor; Beşiktaş’tan. Kaan yok. Yirmi dakika. Bir vapur; Karaköy’den. İniyorlar. Kaan yok. Sonra telefonun çalıyor. Simitçi değil. Umut, Ege ya da Ece; biri bir vapurun numarasını söylüyor. Biniyorsunuz.', 'bekle'],
      [N, 'Koşuyorsun. Turnike, rampa. Görevli zinciri çekerken atlıyorsun. Yanındaki kişi arkandan. Vapur iskeleden ayrılıyor. Nefes nefese güverteye çıkıyorsunuz. Görevli başını sallıyor. Kadıköy’de herkes bir vapuru son anda yakalar.', 'bin'],
      [N, 'Simitçi numaranı bir simit kâğıdına yazıyor, tezgâhın üstüne bantlıyor. Sonra binmeden önce bir şey daha söylüyor: “Kızma ona. Çocuk dürüst. Bozuk parayı saydım.” Vapura biniyorsun.', 'simitci'],
      [N, 'Pencere kenarında oturan bir adam gazetesini indiriyor. Dışarıya bakıyor. Bir martı vapurla aynı hızda uçuyor, camın hemen dışında; havada asılı gibi. Adam martıya bir şey söylüyor. Martı dinlemiyor.'],
      [N, 'Vapur iskeleden ayrılıyor. Kadıköy geriye kayıyor; Haydarpaşa’nın kuleleri, Moda’nın burnu, bir apartmanın çatısında küçük bir pencere. Çok uzak. Ama oradan bakan biri bu vapuru görebilir.'],
      [N, 'Vapurun salonu. Ahşap sıralar, pirinç tutamaklar, çay ocağının buharı. Bir çaycı “Çay, çay!” diye geçiyor. Yolcular gazete okuyor, telefona bakıyor, uyukluyor. Pencereden deniz, gri ve geniş.'],
      [N, 'Salonun öbür ucundan bir ses. Ağızla yapılmış bir gitar. Tıs, tık, tıs. Bir melodi; kırk iki notalık bir merdiven. Otuz dokuzuncu notada bir gıcırtı. Bilerek.'],
      [N, 'Yolcular dönüp bakıyor. Birkaçı gülümsüyor. Bir teyze çantasını açıp bozuk para arıyor. Bir çocuk babasının kucağından eğilip dinliyor. Salonun ortasında, sıraların arasında, Kaan.'],
      [N, 'Senin kapüşonlun. Saniye Teyze’nin kazağı. Yeni bir bere; kırmızı, ucuz, kulaklarına kadar inmiş. Önünde yerde mavi bir bere değil, bir kavanoz. Boş bir kavanoz. Etiketi sökülmüş ama tanıyorsun. Annenin kavanozlarından biri.'],
      [N, 'Kaan gözlerini kapatmış. Çalıyor. Bütün bedeniyle. Elleri havada bir gitarın tellerine basıyor gibi, ayağı yere ritim tutuyor. Eski, beyaz, tutkallı ayakkabı. Tık etmiyor. Gıcırdıyor.'],
      [N, 'Bir öğrenci kızı telefonunu kaldırmış, çekiyor. Bir başkası da. Kırmızı kayıt ışıkları. Kaan görmüyor. Ya da görüyor ve umursamıyor. Bir sahneyi kendi seçmiş biri artık kameralardan kaçmaz.'],
      [N, 'Çaycı tepsisiyle yanından geçerken duruyor. Kaan’ı dinliyor. Bir bardak çayı Kaan’ın kavanozunun yanına bırakıyor. Para almadan. Sonra yürüyor. “Çay, çay!”'],
      [N, 'Kavanozun içinde bozuk paralar, birkaç kâğıt para. Bir yirmilik. Bir ellilik. Kim ellilik bırakmış? Bir teyze mi, bir öğrenci mi? Kaan’ın şarkısı bir ellilik etmiş.'],
      [N, 'Yanındaki kişi koluna dokunuyor. Gözleri Kaan’da. Bir şey söylemiyor. İkiniz de söylemiyorsunuz. Şarkının ortası. Kaan bir notada duruyor, sonra devam ediyor. Gözlerini açmıyor.'],
      [N, 'Kaan gözlerini açarsa seni görecek. Kaçacak mı? Bir vapurdan nereye kaçılır? Ama bir insan, bir vapurun içinde de kaçabilir; kendi içine. Babasının telefonunu almadan önce yaptığı gibi.']],
      ipucu: 'Bir şarkının ortasında birine yaklaşmak şarkıyı keser. Sonunu beklemek ona şarkıyı bitirtir. Kavanoza para atmak ise seni seyircisi yapar; yargıcı değil.',
      choices: [
        { t: 'Yavaşça yaklaş. Adını söyle.', to: 'g5', set: 'yaklas' },
        { t: 'Bekle. Şarkı bitsin.', to: 'g5', set: 'sarki_bitsin', guven: { kaan: +1 } },
        { t: 'Kavanoza bozuk para at ve en öndeki sıraya otur.', to: 'g5', set: 'bozuk_para', guven: { kaan: +1 }, toast: 'Kaan gözlerini açmadan gülümsedi.' }] },

    g5: { set: 'vapur', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, '“Kaan.” Şarkı duruyor. Kaan gözlerini açıyor. Seni görüyor. Bir saniye; kaçmak için gerilen bir yüz. Sonra omuzları iniyor. “Bulmuşsunuz” diyor. Yolcular sana kötü bakıyor; şarkıyı kestin.', 'yaklas'],
      [N, 'Şarkı bitiyor. Otuz dokuzuncu basamağın gıcırtısı, son nota. Yolcular alkışlıyor. Kaan gözlerini açıyor, eğiliyor, seni görüyor. Eğilmiş haliyle kalıyor bir an. Sonra doğruluyor. “Sonuna kadar dinledin” diyor.', 'sarki_bitsin'],
      [N, 'Bozuk para kavanoza düşüyor. Şıngırtı. Kaan gözlerini açmadan gülümsüyor; bir seyirci. Şarkı bitiyor. Gözlerini açıyor. Ön sırada seni görüyor. Kahkahaya benzer bir şey kaçıyor ağzından. “Bu senin annenin kavanozu” diyor. “Biliyorsun.”', 'bozuk_para'],
      [N, 'Yolcular dağılıyor. Bir teyze Kaan’ın kavanozuna bir şey daha bırakıyor; para değil, bir mandalina. Kaan mandalinayı alıyor, kokluyor. Teyze “Annen ne yapıyor?” diye soruyor. Kaan “Bilmiyorum” diyor. Teyze başını sallıyor, gidiyor.'],
      [N, 'Kaan kavanozu kucağına alıp yanına oturuyor. Sıranın ucunda, pencerenin dibinde. Vapur Haydarpaşa’nın önünden geçiyor. Martılar vapurun kıçında. Kaan bozuk paraları sayıyor; ses çıkarmadan, parmaklarıyla.'],
      ['kaan', 'Üç yüz kırk. Bir sabahta. Akşama kadar bin olur. Bir haftada beş bin. Bir ayda... Bir ayda kiranın yarısı. Ben ödemeye çalışmıyorum. Ben almadım çünkü. Ama yediklerimi ödeyeceğim.'],
      [N, 'Telefonunu çıkarıyorsun. İlanı açıyorsun. Dördüncü fotoğraf. Annenin böreği, folyoya sarılı. Ve köşede zarf. Ekranı Kaan’a gösteriyorsun. Kaan bakıyor. Yakınlaştırıyor. Zarfa. Böreğe.'],
      [N, 'Kaan anlıyor. Çok hızlı anlıyor; ablası gibi. “Salı” diyor. “Börek salı geldi. Ben salı dokuzda Umut abiyle çıktım. Bu fotoğraf ondan sonra.” Gözleri doluyor. Sesi dolmuyor. “Ben almadım. Bak. Kanıt.”'],
      [N, 'Kaan’a merdivende “İnanıyorum” demiştin. Şimdi bunu ona bir kez daha söylemene gerek yok. Kaan ekrana bakıyor, sonra sana. “Sen önceden inandın” diyor. “Kanıttan önce.” Bunu bir hediye gibi söylüyor.', 'kaan_inan'],
      [N, 'Kaan’a merdivende “Bilmiyorum” demiştin. Kaan bunu hatırlıyor; yüzünden belli. Ama şimdi ekrana bakıyor ve “Artık biliyorsun” diyor. Kızgın değil. Rahatlamış. Bir sınavın sonucu gibi.', 'kaan_bilmem'],
      [N, 'Merdivende kolunu omzuna koymuştun, bir şey söylememiştin. Kaan şimdi o kolu hatırlıyor. Ekranı geri verirken başını bir an omzuna değdiriyor. Bir saniye. Sonra doğruluyor.', 'kaan_sus'],
      ['kaan', 'Bu adamı ben gördüm. Salıları. Çatı kapısının aralığından. Bir kere yüzünü gördüm. Elinde bir anahtar vardı, kırmızı ipli. Parmağında gümüş bir yüzük. Kapıyı açarken yüzüğü kapıya çarptı. Tık.'],
      [N, 'Kaan bunu anlatırken sesini alçaltmıyor. Bir vapurun salonunda, yabancıların arasında, yüksek sesle. Yanındaki teyze dinliyor, başını sallıyor. Kaan’ın tanıkları artık yalnızca martılar değil.'],
      [N, 'Kırmızı ipli bir anahtar. Nevzat Bey’in boş halkası. Gümüş yüzük, anahtar kabartmalı. Kaan bunu üç haftadır biliyordu ve kimseye söylemedi. Söyleyecek kimsesi yoktu. Bir kayıp ilanındaki çocuk kimi arar?'],
      [N, 'Yanındaki kişi Kaan’ın öbür yanına oturmuş. Kaan iki kişinin arasında. Bir kayıp ilanının, bir vapur salonunun ortasında, iki yetişkinin arasında. Kaan bunu fark ediyor. Kavanozu biraz daha sıkı tutuyor.'],
      [N, 'Telefonuna bir mesaj düşüyor. Leyla. “Ekran görüntülerine baktım. Börek tepsisi dahiyane bir saat. Tolga’nın bu fotoğrafları çektiğini kanıtlarsak, zarfın o saatte orada olduğunu da kanıtlarız. Gerisi arabulucunun masası.”'],
      [N, 'Kaan bir şey daha hatırlıyor. “Bir kere ablamın kapısını açmaya çalıştı” diyor. “Kolu indirdi. Kilitliydi. Ben nefesimi tuttum. Sonra telefonla konuştu. ‘Kız uyuyor’ dedi. ‘Hiçbir şey duymaz.’ Sonra güldü.”'],
      [N, 'Vapur Karaköy’e yanaşıyor. Düdük. Yolcular kalkıyor. Kaan kalkmıyor. Kavanozu kucağında tutuyor. Bir şey bekliyor. Ne yapacağını değil; senin ne söyleyeceğini.']],
      ipucu: 'Eve çağırmak bir kapıyı açar. Annesini aratmak bir köprüyü yakar ya da kurar. Seçimi ona bırakmak ise bir vapurun dönüş biletini onun eline vermektir.',
      choices: [
        { t: '“Eve gel. Ablan seni bekliyor. Hepimiz.”', to: 'g6', set: 'eve_gel', guven: { kaan: +1 } },
        { t: '“Anneni ara. Şimdi. Burada. Ben yanındayım.”', to: 'g6', set: 'anneyi_ara' },
        { t: '“Dönüş vapuru yirmi dakika sonra. Binmek de, binmemek de senin kararın.”', to: 'g6', set: 'kaan_sec', guven: { kaan: +1 } }] },

    g6: { set: 'iskele', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      ['kaan', 'Eve. Hepiniz. Annen de mi? Annen beni gördü. Böreğe dokunmadım. Bunu söylemem lazım ona. Böreği yemedim çünkü utandım. Aç değildim. Utandım.', 'eve_gel'],
      [N, 'Kaan telefonunu çıkarıyor. Annesinin numarası. Buzdolabının kapağına yapıştırdığı, kendi yuvarlak eğri harfleriyle yazdığı numara. Ezbere biliyor. Basıyor. Karaköy iskelesinde, martıların ortasında.', 'anneyi_ara'],
      [N, 'İki çalış. Bir kadın sesi, ağlayarak, “Kaan?” Kaan bir şey söyleyemiyor. Sonra “Anne” diyor. Sadece bu. Telefondaki ses bir çığlık mı, bir dua mı, ayırt edemiyorsun. Kaan gözlerini kapatıyor. Dinliyor.', 'anneyi_ara'],
      [N, 'Kaan bir süre denize bakıyor. Sonra kavanozu kapatıyor. Kalkıyor. “Dönüş vapuru” diyor. “Biniyorum. Ama ben bindiğim için. Sen dediğin için değil.” Gülümsüyor. Bir karar vermiş birinin gülümsemesi.', 'kaan_sec'],
      [N, 'Karaköy iskelesi. Dönüş vapuru yirmi dakika sonra. Bir bankta oturuyorsunuz. Kaan bir tarafta, kavanozuyla. Öbür tarafında yanına gelen kişi. Deniz önünde, rüzgâr serin.'],
      [N, 'Karaköy iskelesi Kadıköy’den başka. Daha dar, daha telaşlı. Arkasında yokuşlar, kafeler, bir yerde bir çekiç sesi. Bir vapur yanaşırken herkes bir adım öne çıkıyor. Bir vapur kalkarken herkes bir adım geri çekiliyor. Dalga gibi.'],
      [N, 'Kaan biraz ötede, iskelenin ucunda, martılara simit atıyor. Ödenmiş simitler. Martılar onun etrafında dönüyor. Bir an kayıp ilanındaki çocuk değil; bir çocuk, bir iskelede, martılarla.'],
      [N, 'Umut yanında. Kulaklığını takmış, iskelenin seslerini dinliyor. Sonra kulaklığın bir tekini sana uzatıyor. İçinde bir şey yok. Yalnızca martılar, rüzgâr ve Kaan’ın uzaktaki gülüşü. Kaydetmiyor. Yalnızca dinliyor.', 'ara_umut'],
      ['umut', 'Bütün gün ses kesiyorum. Öksürük, nefes, “ııı.” İnsanların konuşmasındaki boşlukları siliyorum. Ama seninle konuşurken boşlukları seviyorum. Hiçbirini silmek istemiyorum.', 'ara_umut'],
      [N, 'Ece yanında. Kaan’a bakıyor. Gözlerini ayırmıyor. Yeşil hırkanın kollarını avuçlarının içine çekmiş. “Ben ona inanmadım” diyor. “Dün akşam. Bir saniye bile. Ama o bir saniye...”', 'ara_ece'],
      ['ece', 'Ben yalan söylerken herkes bana inandı. Bir buçuk yıl. Kaan doğru söylerken ben ona inanmadım. Bir saniye. Hangisi daha kötü, bilmiyorum.', 'ara_ece'],
      [N, 'Ege yanında. Defterini açmış, Kaan’ı çiziyor; martıların arasında. Çizim hızlı, rüzgârdan sayfası kalkıyor. Ege sayfayı eliyle tutuyor. Sonra kalemi bırakıp sana bakıyor. Rüzgâr saçlarını gözlerine savuruyor.', 'ara_ege'],
      ['ege', 'Babam bu sabah yine aradı. Dükkânın köşesine masa koymuşlar bile. Ben ona “Burada çizecek bir şeyim var” dedim. Ne olduğunu sordu. Söylemedim. Ama şimdi biliyorum.', 'ara_ege'],
      [N, 'Karaköy’ün balıkçıları ekmek arası satıyor; tavaların sesi, yağın kokusu. Bir adam olta atıyor; misinası rüzgârda bir şarkı gibi ıslık çalıyor. Kaan dönüp misinaya bakıyor. Ağzıyla aynı ıslığı yapıyor. Adam gülüyor.'],
      [N, 'Kaan bir ara dönüp sana bağırıyor, rüzgârın içinden: “Bu martılar re bemol!” Sonra Umut’un öğrettiği bir kelimeyi kendi icat etmiş gibi gururla tekrar ediyor. “Re bemol!” Martılar umursamıyor.'],
      [N, 'Rüzgâr. Vapurun düdüğü uzaktan, yanaşan dönüş vapuru. Kaan iskelenin ucunda el sallıyor; vapura. Yanındaki kişi bir şey söylemedi daha, ya da söyledi ve sen cevap vermedin. Bir saniye var.']],
      ipucu: 'Bir iskelede rüzgârın içinde yapılan küçük bir hareket, büyük bir cümleden daha uzun hatırlanır. Uzaktaki birine yazmak da bir harekettir.',
      choices: [
        { t: 'Umut’un elini tut.', to: 'g7', set: 'umut_yakin', if: 'ara_umut', guven: { umut: +1 }, toast: 'Umut kulaklığı çıkardı. İki kulağı da boştaydı.' },
        { t: 'Ece’ye sarıl. Uzun.', to: 'g7', set: 'ece_saril', if: 'ara_ece', guven: { ece: +1 } },
        { t: 'Ege’nin gözüne kaçan saçı kulağının arkasına it.', to: 'g7', set: 'ege_yakin', if: 'ara_ege', guven: { ege: +1 }, toast: 'Ege kalemi düşürdü. Rüzgâr defteri kapattı.' },
        { t: 'Umut’a yaz: “Kaan’ı bulduk. Seni düşündüm.”', to: 'g7', set: 'umut_mesaj', if: '!ara_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Haritan doğru çıktı. Teşekkür ederim.”', to: 'g7', set: 'ege_mesaj', if: '!ara_ege', guven: { ege: +1 } },
        { t: 'Hiçbir şey yapma. Denize bak.', to: 'g7', set: 'denize_bak' }] },

    g7: { set: 'ev', mood: 'gece', on: ['ece', 'kaan', 'anne'], lines: [
      [N, 'Umut’un elini tutuyorsun. Umut kulaklığı boynundan çıkarıyor, cebine koyuyor. İlk kez iki kulağı da boş. Dönüş vapuru yanaşıyor. Eli elinde kalıyor. Kaan dönüp bakıyor, gülümsüyor, martılara dönüyor.', 'umut_yakin'],
      [N, 'Ece’ye sarılıyorsun. Ece kıpırdamıyor; sonra kollarını sana dolayıp yüzünü omzuna gömüyor. Yeşil hırka rüzgârda dalgalanıyor. “Teşekkür ederim” diyor. Kavanozun kapağındaki iki kelime.', 'ece_saril'],
      [N, 'Ege’nin saçını kulağının arkasına itiyorsun. Ege kıpırdamıyor. Nefes almıyor gibi. Kalem elinden düşüyor, iskelenin tahtalarının arasından denize. Ege bakmıyor bile. “Bir kalemim daha var” diyor. Sesi kısık.', 'ege_yakin'],
      [N, 'Mesaj gidiyor. Bir dakika sonra cevap: Umut’tan bir ses kaydı. İki saniye. Bir duvara bir tık. Bir kez. Sonra bir kez daha. Sonra sessizlik. Sonra bir tık daha. Bir yeni kelime mi? Sen çözersin.', 'umut_mesaj'],
      [N, 'Mesaj gidiyor. Cevap bir çizim: bir iskele, bir martı, bir patates. Patatesin üstünde iki göz. Altında: “Kalp. Kabul et.”', 'ege_mesaj'],
      [N, 'Denize bakıyorsun. Rüzgâr. Martılar. Kaan’ın gülüşü. Yanındaki kişi de denize bakıyor. Bir şey söylemiyorsunuz. Bazen en iyi cümle söylenmeyendir. Dönüş vapuru yanaşıyor.', 'denize_bak'],
      [N, 'Dönüş vapuru. Kaan pencerenin dibinde, kavanozu kucağında, uyuyakalmış. Bir aydır ilk kez bir yerde, birilerinin arasında, korkmadan uyuyor. Ağzı hafif açık. Bir çocuk.'],
      [N, 'Çaycı yine geçiyor. Kaan’ı görüyor, sesini alçaltıyor. “Çay” diyor, fısıltıyla. Bir bardak bırakıyor. Kaan uyanmıyor. Çay soğuyor. Kimse içmiyor. Ama orada duruyor; bir ikram gibi.'],
      [N, 'Kadıköy iskelesinde simitçi tezgâhının başında. Kaan’ı görünce yüzü aydınlanıyor. Kaan kavanozdan iki bozuk para daha çıkarıp uzatıyor. “Mavi bere” diyor simitçi, “sende mi?” Bereyi Kaan’a veriyorsun. Kaan bereyi takıyor. Kırmızının üstüne.'],
      [N, 'Akşam. Ev. Kaan kapıdan giriyor. Ece kapının önünde bekliyor; kollarını açmış değil, yalnızca orada. Kaan duruyor. Ablasına bakıyor. Sonra ayakkabılarını çıkarıyor, ayakkabılığa diziyor. Topuklar aynı hizada.'],
      [N, 'Ece’nin elleri Kaan’ın omuzlarında. Bir doktor bir hastanın omuzlarını tuttuğu gibi değil; bir abla. Kaan’ın montunun yakasını düzeltiyor. Bereyi çıkarıyor. Saçını eliyle tarıyor. Kaan buna izin veriyor.'],
      [N, 'Ece eğilip Kaan’ın ayakkabılarını düzeltiyor; zaten düzgünler. Sonra doğruluyor ve Kaan’ın yüzüne bakıyor. “Ben sana inanmadım” diyor. “Bir saniye. Özür dilerim.” Kaan “Biliyorum” diyor. “Ben de bir buçuk yıl sana inandım. Ödeştik.”'],
      [N, 'Kaan cebinden mandalinayı çıkarıyor. Vapurdaki teyzenin mandalinası. Soyuyor, ikiye bölüyor. Yarısını ablasına veriyor. Ece mandalinayı alıyor. Bir dilimini ağzına atıyor. Ekşi. Yüzünü buruşturuyor. Kaan gülüyor.'],
      [N, 'Annen mutfaktan çıkıyor. Kaan’ı görüyor. Bir şey söylemiyor. Mutfağa geri dönüyor. Bir dakika sonra elinde bir tabak börek; ısıtılmış, sıcak. Kaan’ın önüne koyuyor. Kaan bakıyor. Yiyor. Bütün dilimi.'],
      [N, 'Saniye Teyze kapıyı çalıyor. Paşa’yla. Kaan’ı görünce bir şey söylemiyor; defterini açıyor, bugünün sayfasına yazıyor: “Döndü.” Sonra Kaan’a bir kurabiye uzatıyor. “Kazağın borcu ödendi” diyor. “Gel, bir dahaki sefere makineme eşlik et.”'],
      [N, 'Paşa doğruca Kaan’ın ayaklarına gidiyor. Kaan eğilip kediyi kucaklıyor. Paşa bu apartmanda kimsenin kucağına girmez. Kaan’ın kucağında bir kral gibi yatıyor.'],
      [N, 'Annen başını sallıyor. Bir sınav geçilmiş. Annen yarın sabah dokuzda İzmir otobüsüne binecek; bileti cumaydı ama bir gün erken gidiyor. “Baban yalnız kaldı” diyor. Asıl sebebi bu değil. Seni burada bırakmayı öğreniyor.'],
      [N, 'Umut kapıyı çalıyor, mercimekle. Ege kapıyı çalıyor, poğaçayla. İkisi kapıda karşılaşıyor. Birbirlerine bakıyorlar. Umut tencereyi biraz kaldırıyor. Ege tepsiyi biraz kaldırıyor. Bir selamlaşma. Bir ateşkes.'],
      [N, 'Masa yine dar. Yine bir tabure. Ama bu sefer altı kişi: sen, Ece, Kaan, annen, Umut, Ege. Annen herkese aynı anda yemek koyuyor. Kimse kimseye “Sen kimsin?” diye sormuyor. Annen hepsini tanıyor artık.'],
      [N, 'Gece dokuz. Ece’nin telefonu çalıyor. Annesi. Ece açıyor. Hoparlörde değil, ama ses yine de taşıyor; Hülya Hanım’ın sesi bir mutfağı doldurmak için yapılmış.'],
      ['hulya', 'Ece. Kaan beni aradı bugün. Senin yanındaymış. Bir aydır. Sen bana “Bende değil” dedin. Ben yarın sabah Kadıköy’deyim. Otobüsteyim. Babana söylemedim. Hastanene geleceğim. Seni beyaz önlükle görmek istiyorum. Bir kere. Sonra konuşuruz.', 'anneyi_ara'],
      ['hulya', 'Ece. Videoyu gördüm. Kaan’ı. Bir barda. Senin yanında. Sen bana “Bende değil” dedin. Ben yarın sabah Kadıköy’deyim. Otobüsteyim. Babana söylemedim. Hastanene geleceğim. Seni beyaz önlükle görmek istiyorum. Sonra konuşuruz.', '!anneyi_ara'],
      [N, '“Hastanene geleceğim.” Ece’nin hastanesi yok. Ece’nin fırını var. Bir Cemal Abi’si var. Bir Arka Oda’sı var. Annesinin görmek istediği beyaz önlük bir başkasının dolabında asılı.'],
      [N, 'Annen Ece’ye bakıyor. Bir şey söylemiyor ama elini masanın üstünden uzatıp Ece’nin elinin yanına koyuyor. Dokunmadan. Bir karış.'],
      [N, 'Ece telefonu kapatıyor. Elleri titremiyor. Ama yüzü bembeyaz. “Hastaneme” diyor. “Beyaz önlükle.” Kaan börek tabağını bırakıyor. Annen spatulayı. Herkes sana bakıyor; yine.']],
      ipucu: 'Bir annenin yarın sabahki gelişine hazırlanmak üç biçimde olur: gerçekle, bir oyunla ya da birinin önüne geçerek.',
      choices: [
        { t: '“Ece. Hastane yok. Önlük yok. Yarın ona gerçeği söyle.”', to: 'g8', set: 'gercek_plan', guven: { ece: +1 } },
        { t: '“Selim’i ara. Bir gün. Bir önlük. Sonra gerçeği söylersin, kendi zamanında.”', to: 'g8', set: 'selim_plan' },
        { t: '“Onu ben karşılarım. İskelede. Sen hazırlan; ne söyleyeceksen.”', to: 'g8', set: 'karsila_plan', guven: { ece: +1, kaan: +1 } }] },

    g8: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      ['ece', 'Gerçeği. Yarın. Önlüksüz. Bir buçuk yıl, sonra bir sabah. Tamam. Ben... tamam. Biri bana söyletsin. Sen söyletirsin. Yanımda dur.', 'gercek_plan'],
      [N, 'Ece Selim’in numarasına uzun uzun bakıyor. Arıyor. Selim açıyor. Ece konuşuyor; kısa, alçak. Selim bir şey söylüyor. Ece gözlerini kapatıyor. “Tamam” diyor. “Sabah dokuzda. Acilin kapısında. Önlüğünü getir.”', 'selim_plan'],
      [N, 'Ece sana bakıyor. “Sen mi?” diyor. “Annemi sen mi karşılayacaksın?” Sonra gülüyor; yorgun, kırık. “Annem seni sever. Annem herkesi sever. Bir tek beni... beni de sever. Yanlış beni.”', 'karsila_plan'],
      [N, 'Ece mutfaktan kalkıp odasına gidiyor. Kapıyı açık bırakıyor. İçeride yatağının üstüne tıp kitaplarını diziyor; tozlarını silmeden. Anatomi, fizyoloji. “Son bir sınav” yazan solmuş post-it. Ece kitaplara uzun uzun bakıyor.'],
      [N, 'Kaan kapının eşiğinde, ablasının odasına bakıyor. “Bunları yarın annem görecek mi?” diye soruyor. Ece “Bilmiyorum” diyor. Bir buçuk yıl sonra ilk kez “Bilmiyorum” diyor. Kaan gülümsüyor; tanıdık bir kelime.'],
      [N, 'Gece on bir. İlan silinmiş. Ege yazıyor: “İlan gitti. Profil de gitti. Süper Ev Sahibi kayboldu. Ama bende her şey var. Proje için. Her pikseli.”'],
      [N, 'On iki ekran görüntüsü, tarih ve saatle, üç ayrı yerde. Leyla bir mesaj daha atıyor: “Silmesi iyi. Silmek bir şey bildiğini gösterir. Arabulucuya bunu da söyleriz.”', 'ilan_kaydet'],
      [N, 'Şikâyetin işe yaramış; ya da Tolga korkmuş. Hangisi olduğunu bilmiyorsun. Ama Ege her şeyi kaydetmiş. Proje için. Bir ses haritası, şimdi bir delil arşivi.', 'ilan_sikayet'],
      [N, 'Tolga’yı aradığın için silmiş olmalı. Uyarılmıştı. Ama Ege her şeyi kaydetmişti; proje için. Ege her şeyi kaydeder. Bunu ilk gün söylemişti. Kayıtlar onundu.', 'tolga_ara'],
      [N, 'Kaan Ege’nin ekran görüntülerine bakıyor; telefonunda, tek tek. Dördüncüde duruyor. Böreğe. Zarfa. “Teyzenin böreği” diyor. “Beni kurtaran börek.” Ece gülüyor. Bir buçuk aydır en uzun gülüşü.'],
      [N, 'Sonra bir mesaj daha. Tolga’dan. “Merhaba. Bilgilendirme: kira uyuşmazlığı için arabuluculuk başvurusu yapılmıştır. Toplantı tarihi 12 Aralık, saat 10.00. Davet yazısı adresinize iletilecektir. İyi geceler.”'],
      [N, 'Ece mesajı okuyor, omzunun üstünden. “Arabulucu” diyor. “Benim annem yarın geliyor, arabulucuya da o gelsin. O her şeyi çözer. Bir kişiyi hariç.” Gülmeye çalışıyor. Olmuyor.'],
      [N, 'Kaan mesajı okuyor. “Arabulucu ne?” diyor. Ece anlatıyor. Kaan dinliyor. Sonra “Ben de gelebilir miyim?” diyor. “Ben gördüm onu. Kırmızı ip. Yüzük.” Ece bir şey söylemiyor. Kaan’ın saçını karıştırıyor.'],
      [N, '12 Aralık. Bir hafta sonra. Bir masa, bir arabulucu, iki taraf. Leyla’nın dediği gibi. Hazırlıklı gelen kazanır.'],
      [N, 'Kaan kavanozdaki parayı masaya döküyor. Sayıyor. Bin iki yüz on. Bir günlük. Üç yığın yapıyor. Birini Ece’ye itiyor. “Reçel ve yoğurt” diyor. Birini sana. “Kapüşonlunun kirası.” Üçüncüsünü kendine. “Bilet. Bursa’ya değil. Bir yere. Bilmiyorum.”'],
      [N, 'Ece yığını geri itiyor. Kaan yeniden itiyor. Ece yeniden. Sonunda yığın masanın ortasında kalıyor; kimsenin değil, hepsinin. Bir pazar kahvaltısının fonu gibi.'],
      [N, 'Kaan kanepede ya da yukarıda ya da Umut’un sessiz odasında, ama bu gece kimse uyumuyor. Ece mutfakta, yeşil hırkasıyla, bir buçuk yıldır her gece gittiği yere bu gece gitmiyor.'],
      [N, 'Ve bu evde herkesin uyanık olduğu bir gece, senin de bir yerde olman gerekiyor. Mutfakta. Bir duvarın dibinde. Ya da bir telefonun ucunda.']],
      ipucu: 'Bir gecenin nerede geçtiği, sabahın kimin yanında başlayacağını söyler.',
      choices: [
        { t: 'Mutfakta, Ece’nin yanında otur. Sabaha kadar.', to: 'g9', set: 'gece_ece', guven: { ece: +1 } },
        { t: 'Duvara bir kez vur. Sonra bir kez daha. Umut’un cevabını bekle.', to: 'g9', set: 'gece_umut', guven: { umut: +1 } },
        { t: 'Ege’yi ara. Proje için değil.', to: 'g9', set: 'gece_ege', guven: { ege: +1 } }] },

    g9: { set: 'ev', mood: 'safak', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Mutfak. Çay. Ece ve sen. Bir buçuk aylık bir ev arkadaşlığı, bir masada. Ece konuşuyor; annesini anlatıyor. Bayram masalarını. “Bizim doktorumuz.” Sabah dörtte susuyor. Başını masaya koyuyor. Uyuyor.', 'gece_ece'],
      [N, 'Bir tık. Bekliyorsun. Bir tık. Duvarın öbür tarafından iki tık geliyor. Sonra üç. Sonra bir şey yeni: dört tık, kısa, hızlı. Sözlükte yok. Telefonuna bir mesaj: “Dört tık: buradayım. Yeni kelime. Sana.”', 'gece_umut'],
      [N, 'Ege ilk çalışta açıyor. “Proje mi?” diyor. “Hayır” diyorsun. Bir sessizlik. Sonra Ege gülüyor; uykulu, sıcak. “İyi” diyor. “Ben de proje konuşmak istemiyordum.” Saat üçe kadar konuşuyorsunuz. Hiçbir şey hakkında.', 'gece_ege'],
      [N, 'Dört tık ya da bir telefon ya da bir mutfak masası; gece bir yerde bitiyor. Pencereden şafak giriyor. Sokak lambası sönüyor. Bakkalın kepengi kalkıyor. Bir buçuk aydır ilk kez bu evde herkes aynı anda uyanık.'],
      [N, 'Şafak. Annen valizini kapatmış. Kapının önünde. Saat yedi buçuk. Ece hırkasını düzeltiyor, bir kez, iki kez. Kaan ayakkabılarını giymiş, bağcıklarını bağlıyor; açıyor; yeniden bağlıyor.'],
      [N, 'Kaan pencereye gidiyor. Aşağıya bakıyor. Sokak. Bakkal. Karşı kaldırımda siyah bir araba yok bu sabah. Saniye Teyze’nin defterinde de yok. Kaan bunu bir iyi işaret sayıyor. Ece saymıyor.'],
      [N, 'Ece’nin üstünde beyaz bir şey var. Selim’in önlüğü. Kollar biraz uzun. Ece aynaya bakmıyor. Kaan bakıyor. Bir şey söylemiyor.', 'selim_plan'],
      [N, 'Ece’nin üstünde yeşil hırka. Unlu kollar. Bonesi cebinde. Fırından geldiği gibi. Annesinin karşısına böyle çıkacak. Ellerine bakıyor. Titremiyor.', 'gercek_plan'],
      [N, 'Ece’nin üstünde siyah bir tişört ve hırka. Sen montunu giymişsin. İskeleye gideceksin, Hülya Hanım’ı karşılamaya. Ece kapıda sana bir kâğıt uzatıyor. Annesinin bir fotoğrafı. “Tanıyasın diye” diyor.', 'karsila_plan'],
      [N, 'Annen mutfakta son kez her şeyi kontrol ediyor. Ocak kapalı. İki kez. Buzdolabı kapalı. Pencere. Sonra buzdolabının kapağındaki kâğıtlara bakıyor: kurallar, yıldız, ilaç saatleri, gülen kavanoz, Kaan’ın annesinin numarası, Saniye Teyze’nin “sola.” Bir şey ekliyor: kendi numarası.'],
      [N, 'Annen çantasını omzuna alıyor. Bir an durup evin içine bakıyor; salon, balkon, sardunyalar. Ezberliyor.'],
      [N, 'Annen kapıda sana sarılıyor. İki vuruş. “Telefonum yanımda” diyor. Sonra Ece’ye sarılıyor. İki vuruş. Sonra Kaan’a. Kaan şaşırıyor. İki vuruş. Annen merdivenden iniyor. Otuz dokuzuncu basamağa basmadan.'],
      [N, 'Annen gittikten sonra ev bir an çok büyük geliyor. Mutfakta annenin unuttuğu bir şey: bir kavanoz, üstünde annenin yazısı. “Bunu ev arkadaşınla ye.” Ece kavanozu okuyor. Bir şey söylemiyor. Buzdolabına koyuyor; kendi rafına değil, ortaya.'],
      [N, 'Saat sekiz. Kapı çalıyor. Annen bir şey mi unuttu? Ece kapıya yürüyor. Kaan arkasında. Sen koridorda.'],
      [N, 'Ece kapıyı açıyor. Kapıda bir kadın. Orta yaşlı, şık, saçları topuz, kocaman bir çanta. Gözleri Ece’ninkiler; aynı kahverengi. Yanında bir valiz. Ve elinde bir tepsi. Folyoya sarılı.'],
      [N, 'Kadının arkasında merdiven boşluğu. Otuz dokuzuncu basamaktan bir gıcırtı geldi mi az önce? Hatırlamıyorsun. Bir şey geldi. Bir valiz tekerleği, bir topuk sesi. Saniye Teyze’nin kapısı aşağıda aralanıyor.'],
      [N, 'Tepsi. Folyo. Ece tepsiye bakıyor. “Börek” diyor; sesi çıkmıyor, yalnızca dudakları. Her anne bir tepsiyle gelir.'],
      [N, 'Hülya Hanım. İskeleye gelmesi gerekirken, doğrudan kapıya gelmiş. Adres kefalet sözleşmesinde. Kızının yüzüne bakıyor. Sonra omzunun üstünden, arkasında duran oğluna. Tepsi elinde titriyor.']],
      gelecek: 'Hülya Hanım tepsiyi bırakmıyor. Kızına bakıyor, oğluna bakıyor, sonra sana. Ve sorduğu ilk soru ne Kaan’la ne Ece’yle ilgili: “Siz kimsiniz? Bu evin kirası kaç?”' }
  }
};
