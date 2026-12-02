import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 7: "Gecelik Kiralık"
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
    g0: { set: 'ev', mood: G, bolum: 'Bölüm 7 · Gecelik Kiralık', on: ['nevzat', 'ece', 'anne'], lines: [
      [N, 'Nevzat Bey kapıda, elinde simit torbasıyla “Günaydın” diyor. Tam o anda telefonunda Ege’nin mesajı açılıyor: kendi evinin fotoğrafları, bir ilanda.'],
      [N, 'Sabah sekiz ve Kaan’ın notu hâlâ mutfak masasında, büyük, yuvarlak, eğri harfleriyle: “Otuz dokuzuncu basamağa basmayın.” Ece fırından gelip hiç uyumadan yeşil hırkasıyla notun başına oturmuş.'],
      [N, 'Annen mutfakta bir tava sucuklu yumurtanın başında. Nevzat Bey’i görünce spatulayı bırakıp Ece’nin önlüğünü düzeltiyor: “Buyurun beyefendi. Siz ev sahibisiniz, ben anneyim. Çay?”'],
      [N, 'Nevzat Bey şapkasını çıkarıp annene gümrükte otuz yıl çalışmış bir adamın kibarlığıyla başını eğiyor ve simit torbasını uzatıyor. Annen torbaya bakıp “Taze” diyor; bu, annenin dilinde resmi bir onay; Nevzat Bey sınavın ilk aşamasını geçti, haberi yok.'],
      [N, 'Masada annenin lastikle tutturulmuş on bini, Ece’nin cüzdanından çıkan son dört bin ve teyzenin havalesinden kalanlar var. Toplam on sekiz; kenarlarında annenin parmak izleri.', 'anne_para_al'],
      [N, 'Masada yalnızca Ece’nin cüzdanından çıkan son dört bin ve senin hesabından kalan üç bin var; annenin parasını geri vermiştin. Yedi bin, on sekizin yanında küçük ve mahcup bir yığın.', 'anne_para_ret'],
      [N, 'Masada annenin parası ve yanında bir kâğıt: “Borç. On bin. Her ay bin.” Köşede annenin çizdiği küçük kalp, sonra Ece’nin dört bini ve teyzenin havalesi; on sekiz. Borç senedi gibi bir kira.', 'anne_borc'],
      [N, 'Nevzat Bey annene Melahat’i iki cümlede anlatıyor, annen de ona babanı iki cümlede. İki yabancı, dört cümle, otuz yıllık iki evlilik; bir çay bardağının etrafında anlaşıyorlar.'],
      [N, 'Ece Kaan’ın notunu katlayıp hırkasının cebine koyuyor. Nevzat Bey notu görüyor ama sormuyor; kiracının evine girilmez, kiracının kâğıtlarına da bakılmaz.'],
      [N, 'Telefonun titriyor, Ege: “Bunu gördün mü? Proje için Kadıköy’de eski binaların fotoğraflarını arıyordum. Bu ilan çıktı. Bu senin evin değil mi? Bu senin balkonun.”'],
      [N, 'Bağlantı bir günlük kiralık ev sitesine açılıyor. Başlık: “Moda’ya 5 dakika! Tarihi Lale Apartmanı’nda yüksek tavanlı, nostaljik, şirin daire.” Gecelik iki bin beş yüz, “Ocak’tan itibaren müsait.”'],
      [N, 'Ev sahibi: Tolga; profil fotoğrafında güneş gözlüğü ve havuz başı, altında küçük bir “Süper Ev Sahibi” rozeti. Tam kırk iki değerlendirme; demek başka evleri de var.'],
      [N, 'Fotoğrafları kaydırıyorsun: kendi evin, bir yabancının vitrininde. Salonun ışığı hiç görmediğin bir açıdan; fotoğrafçı iyiymiş, evin en güzel halini yakalamış, yani senin olmadığın halini.'],
      [N, 'Nevzat Bey çay bardağını alıp oturuyor ve sana bakıyor. “Ne oldu evladım?” diyor, “yüzün değişti. Sardunyalar mı? Kurudu mu?”'],
      [N, 'Kirayı her ay olduğu gibi elden almayı bekliyor; kâğıda ve ele inanan bir adam. Telefonundaki ekran ise onun hiç inanmadığı bir şey: ekran.'],
      [N, 'Ece ne olduğunu bilmiyor ama yüzünden okuyor. Annen yumurta yanmasın diye spatulayı yeniden alıyor, Nevzat Bey çay bardağını iki eliyle tutmuş, bekliyor.']],
      ipucu: 'Bir yaşlı adama bir kaybı söylemek dürüstlüktür. Ertelemek zaman kazandırır. Ona kendi evinin ilanını göstermek ise bir yeğeni bir anda bir yabancıya dönüştürebilir.',
      choices: [
        { t: '“Nevzat Bey, salı günü kira zarfı kayboldu. Size söylemem lazım.”', to: 'g1', set: 'nevzat_zarf', guven: { nevzat: +1 } },
        { t: '“Kirayı bir hafta sonra versek olur mu?”', to: 'g1', set: 'erteleme' },
        { t: 'Telefonu ona uzat: “Bu sizin eviniz. Bu ilanı siz mi verdiniz?”', to: 'g1', set: 'ilan_nevzat' }] },

    g1: { set: 'ev', mood: G, on: ['nevzat', 'ece', 'anne'], delil: 'ilan', lines: [
      ['nevzat', 'Kayboldu mu? Nasıl kayboldu? Burada mı kayboldu? Bu evde mi? Bu evde hiçbir şey kaybolmazdı. Melahat bir iğneyi bile bulurdu. Ne zaman? Salı mı? Saat kaçta?', 'nevzat_zarf'],
      [N, 'Nevzat Bey’in sorusu bir gümrük memurunun sorusu: saat kaçta? Annen Saniye Teyze’nin defterini ezberlemiş: “On biri beş geçe. Saniye Hanım yazmış.” Nevzat Bey annene bakıyor ve bir şey anlıyor.', 'nevzat_zarf'],
      ['nevzat', 'Bir hafta mı? Tabii. Tabii evladım. İki hafta. Bir ay. Benim acelem yok. Benim kimseye borcum yok. Kira bana mı lazım? Tolga’ya lazım. Ona veriyorum zaten çoğunu. Vergi diyor.', 'erteleme'],
      [N, '“Ona veriyorum zaten çoğunu.” Nevzat Bey bunu bir sır gibi değil, olağan bir şey gibi söylüyor; kendi kirasının çoğunu yeğenine veren bir ev sahibi. Annen spatulayı bırakıyor.', 'erteleme'],
      [N, 'Telefonu uzatıyorsun. Nevzat Bey bugün yanında olan gözlüğünü cebinden çıkarıp takıyor ve ekrana bakıyor; bir fotoğraf, bir fotoğraf daha. Titrek parmağı yanlış yere basıyor, geri dönüyor.', 'ilan_nevzat'],
      [N, 'Telefonu herkesin göreceği şekilde masanın ortasına koyuyorsun: bir, iki, üç. Perdeleri aralık, sabah ışıklı salonun; ayaklı küvetiyle “nostaljik” banyon; balkonun.'],
      [N, 'Balkon fotoğrafında sardunyalar yok; kadrajın dışına itilmişler. Yerlerinde Tolga’nın getirdiği iki katlanır sandalye ve küçük bir masa var. Duvar_1: “Saksıları kaldırırız, yerine iki sandalye.”'],
      [N, 'Nevzat Bey sardunyaların olmadığı balkona uzun uzun bakıyor. Otuz bir yıl ve Melahat’in kahve fincanını koyduğu korkuluk; fotoğrafta o korkulukta bir şampanya kadehi duruyor.'],
      [N, 'Dördüncü fotoğraf mutfak, geniş açı, iyi ışık; tezgâhın köşesinde folyoya sarılı bir tepsi var. Annenin böreği, salı sabahı otobüsten inip iskeleden taşınan börek.'],
      [N, 'Fotoğrafın sağ alt köşesinde, Ev Defteri’nin yanında, yarı açık çekmecede beyaz bir zarf görünüyor: kira zarfı. Fotoğrafçı çekmeceyi açmış, zarfı görmüş ve fotoğrafı çekmiş.', 'zarf_cekmece'],
      [N, 'Fotoğrafın üst köşesinde, buzdolabının tepesinde, Kuşadası 1998 mıknatısının altından bir parmak taşan beyaz bir zarf var: kira zarfı. Kadrajın tam kenarında; fotoğrafçı onu görmüş olmalı.', 'zarf_dolap'],
      [N, 'Beşinci fotoğraf senin odan, “çalışma odası olarak da kullanılabilir.” Kitaplığındaki kitaplar dışarı çekilip ters dizilmiş, arkalarında beyaz bir zarfın köşesi görünüyor: kira zarfı, salı sabahı.', 'zarf_oda'],
      [N, 'Annen fotoğrafa eğilip alçak sesle “Benim böreğim” diyor. “Benim tepsim. Salı, saat ondan sonra. Biz on birde çıktık. Börek oradaydı, zarf oradaydı, bu adam oradaydı.”'],
      [N, 'Altıncı fotoğraf koridor: Ece’nin kapısı kapalı, kolunda mavi havlu. Fotoğrafçı Ece’nin uyuduğu kapının önünde durup onu çekmiş; Ece fotoğrafa bakıyor ve bir adım geri çekiliyor.'],
      [N, 'İlan metninde bir cümle var: “Ev sahibi aynı binada oturuyor, her türlü ihtiyacınızda yanınızda.” Nevzat Bey iki kez okuyor. “Ben Kozyatağı’nda oturuyorum” diyor, “ben kimsenin yanında değilim.”'],
      [N, 'Böreğin tepsisi bir saat gibi işliyor: salı sabahı, on ile on iki arası. Saniye Teyze’nin defterinde on biri beş, on biri otuz sekiz. Zarf fotoğrafta var; akşam yoktu.'],
      [N, 'Nevzat Bey gözlüğünü çıkarıp siliyor, yeniden takıyor ve ekranın altındaki ismi okuyor: “Ev sahibi: Tolga.” Elleri masanın üstünde, bir süre hiçbir şey söylemiyor; sonra yalnızca “Benim evim” diyor.'],
      [N, 'Sonra cebinden anahtarlığı çıkarıyor ve kırmızı ipin ucundaki boş halkayı parmaklarının arasında uzun uzun çeviriyor.']],
      ipucu: 'Bir ilan bir gece içinde silinebilir. Kaydetmek sessizdir. Şikâyet etmek hızlıdır ama sahibini uyarır. Aramak ise savaşı açar.',
      choices: [
        { t: 'Her fotoğrafın ekran görüntüsünü al. Tarihli. Ege’ye ve Leyla’ya gönder.', to: 'g2', set: 'ilan_kaydet', toast: 'On iki ekran görüntüsü. Üç ayrı yere.' },
        { t: 'Siteye şikâyet et: “Bu ev kiracılı. Bu ilan sahte.”', to: 'g2', set: 'ilan_sikayet' },
        { t: 'Tolga’yı ara. Şimdi.', to: 'g2', set: 'tolga_ara', guven: { nevzat: -1 } }] },

    g2: { set: 'kafe', mood: G, on: ['ege', 'umut', 'ece'], lines: [
      [N, 'Ekran görüntüleri alıyorsun, bir, iki, on iki, hepsi tarih ve saatle; Ege’ye, Leyla’ya ve kendine e-postayla yolluyorsun. Leyla bir dakikada cevap veriyor: “Mükemmel. Silmesinden önce. Bu işte zamanlama her şey.”', 'ilan_kaydet'],
      [N, 'Şikâyet formunu doldurup “Kiracılı ev” yazıyor ve gönderiyorsun; otomatik cevap geliyor, “Bildiriminiz alındı.” Ekran görüntüsü almayı unutuyorsun; Ege sonra “Ben almıştım, proje için, her şeyi kaydederim biliyorsun” diyor.', 'ilan_sikayet'],
      [N, 'Tolga’yı arıyorsun ve ikinci çalışta Duvar_1’in sesiyle açıyor: “Günaydın. İlan mı? Hangi ilan? Ha, o. Portföy çalışması, Ocak’tan sonrası için. Siz zaten çıkmış olacaksınız. Bir sorun mu var?” Telefonu sen kapatıyorsun.', 'tolga_ara'],
      [N, 'Nevzat Bey arkandan “Tolga mı? Ver bana” diye sesleniyor, ama sen çoktan kapatmışsın. Uzattığı el havada kalıyor; bir an sana kırgın bakıyor, sonra elini indiriyor.', 'tolga_ara'],
      [N, 'Nevzat Bey bir süre konuşmuyor, sonra kalkıp balkona yürüyor. En büyük saksının toprağına dokunuyor; nemli, biri sabah sulamış.'],
      [N, 'Kimseye dönmeden konuşuyor: “Bu saksılar bu balkonda kalacak, kim gelirse gelsin. Bunu bir yere yazın. Ben söyledim.” Annen bir kâğıda yazıyor ve Nevzat Bey gözlüğüyle imzalıyor.'],
      [N, 'Nevzat Bey kirayı almadan gidiyor. Kapıda annene “Hanımefendi” deyip şapkasını takıyor, Ece’ye “Kızım” diyor, sana bir şey diyecek ama diyemiyor; bastonu her basamakta üç kez vuruyor ve bu sefer vuruşlar her zamankinden daha sert.'],
      [N, 'Saat on, Fincan. Sevim Abla, Ege istedi diye kapıya “özel toplantı” yazıp kafeyi kapatmış ve iki masa birleştirilmiş. Bir masada laptopuyla Ege, yanında kulaklığı boynunda Umut; Ece sana bakıyor.'],
      [N, 'Sevim Abla kafeyi kapatmış ama kendisi gitmemiş, bir tepsi poğaça yapmış. “Arama ekibine” diyor, “aç arama yapılmaz.” Tepsiyi ortaya koyuyor ve dede, kahve makinesi, bir hırıltıyla onaylıyor.'],
      [N, 'Ege laptopta kırmızı noktalarla dolu bir Kadıköy haritası açmış. “Kaan’ın gidebileceği yerler” diyor: “fırın, iskele, çarşı, Arka Oda, Moda sahili. Bir de vapurlar.” Bir de vapurlar; Umut başını sallıyor.'],
      [N, 'Umut kulaklığını çıkarıp masaya bırakıyor: “Ben dün gece bir şey duydum. Gece üçte çatı kapısı, sonra çok uzaktan, sokaktan bir şarkı. Kırk İki Basamak. Gidiyordu ve söylüyordu.”'],
      [N, 'Ege mahalle grubundan dün gece saat on birde çekilmiş bir video açıyor: Karaköy vapurunun salonunda kapüşonlu bir çocuk ağzıyla gitar çalıyor. Önünde ters bir kapüşon değil, içinde bozukluklar olan bir bere var.'],
      [N, 'Altında yorumlar: “Bu çocuk efsane.” “Kırk İki Basamak mı bu şarkının adı?” “Sabah yine çalıyordu, yedi buçuk vapurunda.” Bu sabah, yedi buçukta; Kaan yediklerini geri ödemek için para kazanıyor.'],
      [N, 'Dün gece Arka Oda’da çekilen videolar onu ünlü yaptı; kırk bin derken şimdi yüz yirmi bin. Ama bu, Kaan’ın kendi seçtiği sahne: bir vapur salonu, bir bere ve kimsenin kayıp ilanına bakmadığı bir kalabalık.', 'kaan_sahne'],
      [N, 'Kaan gitmeden önce merdivende “Bana inanıyor musun?” diye sormuştu ve sen “İnanıyorum” demiştin, “senin ayakkabıların tık tık etmez.” Şimdi inandığın o ayakkabılar bir vapurun salonunda bir şarkının ritmini tutuyor.', 'kaan_inan'],
      [N, 'Kaan gitmeden önce merdivende sormuştu ve sen “Bilmiyorum” demiştin. Şimdi biliyorsun: ilandaki zarf, böreğin tepsisi, on biri beş. Kaan vapurdaydı ve bunu ona yüzüne karşı söylemen gerek.', 'kaan_bilmem'],
      [N, 'Kaan gitmeden önce merdivende başını omzuna koymuştu ve sen hiçbir şey söylememiştin. Şimdi söyleyecek çok şeyin var, ama önce onu bulmalısın.', 'kaan_sus'],
      [N, 'Ece önce videoya bakmıyor, ellerine bakıyor; sonra bakıyor. Kardeşi bir vapur salonunda, gözleri kapalı, bütün bedeniyle çalıyor. “O hep böyle çalardı” diyor, “gitarı varken, odasında, kapıyı kapatıp. Ben kapının önünde otururdum.”'],
      [N, 'Sevim Abla hiçbir şey söylemeden Ece’nin omzuna bir el koyuyor, sonra önüne bir poğaça daha bırakıyor. Ece poğaçayı yemiyor ama tutuyor; avucunda sıcak bir şey olsun diye.'],
      [N, 'Umut ayağa kalkıyor: “Ben vapurları bilirim, her düdüğü; hangi vapur hangi saatte hangi iskeleye.” Ege de kalkıyor, biraz geç kaldığını fark ederek: “Ben Kaan’ın şarkısını bilirim, haritasını çizdim.” Ece kalkmıyor, ellerine bakıyor.'],
      [N, 'Ece’nin ellerinde Kaan’ın notu: “Parayı ben almadım.” Ece Kaan’a inanmamıştı, ya da inanmış ama yüzüne bakamamıştı. Şimdi ona kim bakacak? Kiminle gideceksin?']],
      ipucu: 'Kiminle aradığın, Kaan’ı bulduğunda yanında kimin olacağıdır. Ve o anın kimin hatırasına yazılacağı.',
      choices: [
        { t: '“Umut, sen vapurları biliyorsun. Benimle gel.”', to: 'g3', set: 'ara_umut', guven: { umut: +1 } },
        { t: '“Ece, benimle gel. Onu sen bulmalısın.”', to: 'g3', set: 'ara_ece', guven: { ece: +1 } },
        { t: '“Ege, şarkının haritası sende. Gidelim.”', to: 'g3', set: 'ara_ege', guven: { ege: +1 } }] },

    g3: { set: 'iskele', mood: G, on: ['umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Umut kulaklığını müzik açmadan takıyor: “Düdükleri dinleyeceğim.” Ege ile Ece fırına ve çarşıya gidiyor, Ege giderken sana bakıyor ama bir şey söylemiyor. Umut yanında, adımları seninkine uyuyor.', 'ara_umut'],
      [N, 'Ece yeşil hırkasının üstüne montunu giyiyor; Umut ile Ege fırına ve çarşıya gidiyor. Ece kapıda durup sana bakıyor: “Ya bulamazsak?” Cevap beklemeden yürüyor.', 'ara_ece'],
      [N, 'Ege laptopunu kapatıp çantasına sokuyor: “Harita bende.” Umut ile Ece fırına ve çarşıya, Ege seninle. Kapıdan çıkarken ters bağlı önlüğünü çıkarmayı unutuyor; sen çözüyorsun ve Ege heykel gibi kıpırdamadan duruyor.', 'ara_ege'],
      [N, 'Kadıköy’ün içinden iskeleye yürüyorsunuz. Gece Fırını’nın yarı inik kepenginde Cemal Abi’nin kalın, unlu el yazısıyla bir kâğıt asılı: “Kaan’ı gören Cemal’e söylesin.”'],
      [N, 'Duvar resmindeki kadının gözleri kapalı ve bugün kimse ona bakmıyor; herkes bir çocuğu arıyor, bir kayıp ilanında değil, bir vapurun salonunda.'],
      [N, 'Kadıköy iskelesi, sabah on bir. Bir hafta önce burada annenle buluştun, dört poşet ve bir tepsiyle; bir ay önce de simidini ikiye bölen bir kapüşonlu gördün.'],
      [N, 'İskelenin girişindeki çiçekçinin kovalarında sarı ve kırmızı karanfiller var. Çiçekçi kadın Kaan’ın fotoğrafına bakıp başını sallıyor: “Sabah bana bir şarkı söyledi. Bir karanfil verdim, kulağının arkasına taktı.”'],
      [N, 'Aynı simitçi, aynı tezgâh, aynı martılar. Simitçi seni tanımıyor ama Kaan’ın fotoğrafını tanıyor; başını sallayıp bir simidi ikiye bölüyor ve yarısını kendi ağzına atıyor, düşünürken yemek lazım.'],
      [N, '“Bu çocuk” diyor simitçi, “sabah yediden beri vapurda. Biniyor, iniyor, biniyor, ağzıyla çalıyor. Bana iki simit borcu var dedi, öderim dedi. Ödedi, bozuk parayla. Saydım, tam.”'],
      [N, 'Simitçi tezgâhın altından eski, mavi bir bere çıkarıyor: “Dün bunu unuttu, bugün yenisini almış. Sen ona ver. Ben vapura binmem, denizden korkarım.” Kadıköy’de denizden korkan bir simitçi; dünya ne kadar ilginç.'],
      [N, 'Simitçinin yanında pirinç süslemeli sandığıyla yaşlı bir ayakkabı boyacısı oturuyor. Fotoğrafa bakıp gülümsüyor: “O çocuk sabah ayakkabısını boyatmak istedi. Dedim bu ayakkabı boyanmaz, bu ayakkabı emekli. Güldü.”'],
      [N, 'Bereyi alıyorsun ve içinden Kaan’ın yazısıyla bir liste çıkıyor: “Simitçi abi: 2 simit, ödendi. Cemal abi: ekmek, ödenecek. Saniye teyze: kazak, ödenecek. Paşa: mama, 1 tane, ödenecek. Reçel: ödenecek.” Her şey tek tek.'],
      [N, 'Listenin en altında, daha büyük harflerle: “Zarf: almadım. Ödenmeyecek. Çünkü almadım.” Altı iki kez çizilmiş, tıpkı annenin “Bunu tek başına yeme” yazısı gibi.'],
      [N, 'Kâğıdı katlayıp cebine koyuyorsun; bir çocuğun hesap defteri. Kayıp ilanında yazmayan her şey burada yazıyor, kime ne borçlu olduğu, neyi almadığı; bu kâğıt bir kimlik kartından çok daha fazlasını söylüyor.'],
      [N, 'Yanındaki kişi kâğıdı omzunun üstünden okuyor ve hiçbir şey söylemiyor, ama elini bir an omzunda tutuyor.'],
      [N, 'Karaköy vapuru yanaşırken düdüğünü çalıyor; Umut haklıydı, re bemol. Yolcular bir dalga gibi iskeleden sokağa akıyor, ama Kaan aralarında değil. Bir sonraki on dakika sonra.'],
      [N, 'Yanındaki kişi saati gösteriyor; bir sonraki vapur ya da bir öncekinin dönüşü, Kaan hangisinde? Simitçi “Yirmi dakikada bir dönüyor” diyor, “bir oraya, bir buraya, martı gibi.”'],
      [N, 'Vapur kalkmak üzere, görevli zincirin başında, turnikeler önünde. İskelede beklemek bir sonraki vapuru beklemek demek, binmek ise Kaan’ı denizin ortasında bulmak; ya da simitçinin telefonu var.']],
      ipucu: 'Beklemek sabır ister ama iskele bir buluşma yeridir. Binmek hızlıdır. Simitçinin gözü ise bütün gün burada.',
      choices: [
        { t: 'İskelede bekle. Kaan buraya dönecek.', to: 'g4', set: 'bekle' },
        { t: 'Koş, zincir kapanmadan vapura bin.', to: 'g4', set: 'bin' },
        { t: 'Simitçiye numaranı ver: “Görürseniz arayın.” Sonra bin.', to: 'g4', set: 'simitci', guven: { kaan: +1 } }] },

    g4: { set: 'vapur', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Bekliyorsun. On dakika sonra Beşiktaş’tan bir vapur yanaşıyor, Kaan yok; yirmi dakika sonra Karaköy’den biri, yine yok. Sonra telefonun çalıyor; simitçi değil, ekipten biri bir vapurun adını söylüyor ve biniyorsunuz.', 'bekle'],
      [N, 'Koşuyorsun; turnike, rampa, görevli zinciri çekerken atlıyorsun, yanındaki kişi de arkandan. Vapur iskeleden ayrılırken nefes nefese güverteye çıkıyorsunuz; görevli başını sallıyor, Kadıköy’de herkes bir vapuru son anda yakalar.', 'bin'],
      [N, 'Simitçi numaranı bir simit kâğıdına yazıp tezgâha bantlıyor ve binmeden önce bir şey daha söylüyor: “Kızma ona. Çocuk dürüst. Bozuk parayı saydım.” Vapura biniyorsun.', 'simitci'],
      [N, 'Pencere kenarındaki bir adam gazetesini indirip dışarı bakıyor; bir martı camın hemen dışında, vapurla aynı hızda, havada asılı gibi uçuyor. Adam martıya bir şey söylüyor, martı dinlemiyor.'],
      [N, 'Vapur iskeleden ayrılırken Kadıköy geriye kayıyor: Haydarpaşa’nın kuleleri, Moda’nın burnu, bir apartmanın çatısında küçük bir pencere. Çok uzak, ama oradan bakan biri bu vapuru görebilir.'],
      [N, 'Vapurun salonunda ahşap sıralar, pirinç tutamaklar ve çay ocağının buharı var; bir çaycı “Çay, çay!” diye geçiyor. Yolcular gazete okuyor, telefona bakıyor, uyukluyor; pencerede gri ve geniş bir deniz.'],
      [N, 'Salonun öbür ucundan ağızla yapılmış bir gitar sesi geliyor: tıs, tık, tıs. Kırk iki notalık bir merdiven gibi bir melodi ve otuz dokuzuncu notada, bilerek konmuş bir gıcırtı.'],
      [N, 'Yolcular dönüp bakıyor, birkaçı gülümsüyor; bir teyze çantasında bozuk para arıyor, bir çocuk babasının kucağından eğilip dinliyor. Salonun ortasında, sıraların arasında, Kaan.'],
      [N, 'Senin kapüşonlun, Saniye Teyze’nin kazağı ve kulaklarına kadar inmiş kırmızı, ucuz, yeni bir bere. Önünde yerde etiketi sökülmüş boş bir kavanoz duruyor; ama tanıyorsun, annenin kavanozlarından biri.'],
      [N, 'Kaan gözlerini kapatmış, bütün bedeniyle çalıyor; elleri havada bir gitarın tellerine basıyor gibi, ayağı yerde ritim tutuyor. Eski, beyaz, tutkallı ayakkabı tık etmiyor; gıcırdıyor.'],
      [N, 'Bir öğrenci kız telefonunu kaldırmış çekiyor, bir başkası da; kırmızı kayıt ışıkları yanıyor. Kaan ya görmüyor ya da umursamıyor; kendi sahnesini seçmiş biri artık kameralardan kaçmaz.'],
      [N, 'Çaycı tepsisiyle yanından geçerken durup Kaan’ı dinliyor ve kavanozun yanına para almadan bir bardak çay bırakıyor. Sonra yoluna devam ediyor: “Çay, çay!”'],
      [N, 'Kavanozda bozukluklar ve birkaç kâğıt para var, bir yirmilik, bir ellilik. Kim ellilik bırakmış, bir teyze mi, bir öğrenci mi? Kaan’ın şarkısı bir ellilik etmiş, fena değil; Kadıköy’de bazı konserlerin bileti bundan ucuz.'],
      [N, 'Yanındaki kişi koluna dokunuyor, gözleri Kaan’da; ikiniz de bir şey söylemiyorsunuz. Şarkının ortasında Kaan bir notada duruyor, sonra gözlerini açmadan devam ediyor.'],
      [N, 'Kaan gözlerini açarsa seni görecek; kaçacak mı? Bir vapurdan nereye kaçılır ki? Ama insan bir vapurun içinde de kaçabilir, kendi içine; babası telefonunu almadan önce yaptığı gibi.']],
      ipucu: 'Bir şarkının ortasında birine yaklaşmak şarkıyı keser. Sonunu beklemek ona şarkıyı bitirtir. Kavanoza para atmak ise seni seyircisi yapar; yargıcı değil.',
      choices: [
        { t: 'Yavaşça yaklaş. Adını söyle.', to: 'g5', set: 'yaklas' },
        { t: 'Bekle. Şarkı bitsin.', to: 'g5', set: 'sarki_bitsin', guven: { kaan: +1 } },
        { t: 'Kavanoza bozuk para at ve en öndeki sıraya otur.', to: 'g5', set: 'bozuk_para', guven: { kaan: +1 }, toast: 'Kaan gözlerini açmadan gülümsedi.' }] },

    g5: { set: 'vapur', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, '“Kaan.” Şarkı duruyor ve Kaan gözlerini açıp seni görüyor; bir saniyeliğine kaçmak için gerilen bir yüz, sonra inen omuzlar. “Bulmuşsunuz” diyor. Yolcular sana kötü kötü bakıyor; şarkıyı kestin.', 'yaklas'],
      [N, 'Şarkı otuz dokuzuncu basamağın gıcırtısıyla, son notasıyla bitiyor ve yolcular alkışlıyor. Kaan gözlerini açıp eğiliyor, seni görüyor ve bir an eğilmiş haliyle kalıyor. Doğrulunca “Sonuna kadar dinledin” diyor.', 'sarki_bitsin'],
      [N, 'Kavanoza bir bozuk para düşüyor, şıngırtıyı duyan Kaan gözlerini açmadan gülümsüyor; bir seyirci. Şarkı bitince gözlerini açıp ön sırada seni görüyor ve ağzından kahkahaya benzer bir şey kaçıyor: “Bu senin annenin kavanozu. Biliyorsun.”', 'bozuk_para'],
      [N, 'Yolcular dağılırken bir teyze kavanoza bir şey daha bırakıyor, para değil, bir mandalina. Kaan mandalinayı alıp kokluyor; teyze “Annen ne yapıyor?” diye soruyor, Kaan “Bilmiyorum” diyor, teyze başını sallayıp gidiyor.'],
      [N, 'Kaan kavanozu kucağına alıp sıranın ucuna, pencerenin dibine, yanına oturuyor. Vapur Haydarpaşa’nın önünden geçiyor, martılar vapurun kıçında; Kaan bozuklukları ses çıkarmadan, parmaklarıyla sayıyor.'],
      ['kaan', 'Üç yüz kırk. Bir sabahta. Akşama kadar bin olur. Bir haftada beş bin. Bir ayda... Bir ayda kiranın yarısı. Ben ödemeye çalışmıyorum. Ben almadım çünkü. Ama yediklerimi ödeyeceğim.'],
      [N, 'Telefonundan ilanı açıp dördüncü fotoğrafı buluyorsun: folyoya sarılı börek ve köşede zarf. Ekranı Kaan’a gösteriyorsun; Kaan önce zarfa, sonra böreğe yakınlaştırıyor.'],
      [N, 'Kaan, ablası gibi, çok hızlı anlıyor. “Salı” diyor, “börek salı geldi. Ben salı dokuzda Umut abiyle çıktım. Bu fotoğraf ondan sonra.” Gözleri doluyor ama sesi dolmuyor: “Ben almadım. Bak. Kanıt.”'],
      [N, 'Merdivende ona “İnanıyorum” demiştin, şimdi bir kez daha söylemene gerek yok. Kaan ekrandan sana dönüyor: “Sen önceden inandın, kanıttan önce.” Bunu bir hediye verir gibi söylüyor.', 'kaan_inan'],
      [N, 'Merdivende ona “Bilmiyorum” demiştin ve Kaan bunu hatırlıyor, yüzünden belli. Ama şimdi ekrana bakıp “Artık biliyorsun” diyor; kızgın değil, rahatlamış, bir sınavın sonucunu öğrenmiş gibi.', 'kaan_bilmem'],
      [N, 'Merdivende kolunu omzuna koymuş, hiçbir şey söylememiştin; Kaan şimdi o kolu hatırlıyor. Ekranı geri verirken başını bir saniyeliğine omzuna değdiriyor, sonra doğruluyor.', 'kaan_sus'],
      ['kaan', 'Bu adamı ben gördüm. Salıları. Çatı kapısının aralığından. Bir kere yüzünü gördüm. Elinde bir anahtar vardı, kırmızı ipli. Parmağında gümüş bir yüzük. Kapıyı açarken yüzüğü kapıya çarptı. Tık.'],
      [N, 'Kaan bunu anlatırken sesini hiç alçaltmıyor; bir vapur salonunda, yabancıların arasında, yüksek sesle. Yanındaki teyze dinleyip başını sallıyor; Kaan’ın tanıkları artık yalnızca martılar değil.'],
      [N, 'Kırmızı ipli bir anahtar ve Nevzat Bey’in boş halkası; anahtar kabartmalı gümüş bir yüzük. Kaan bunu üç haftadır biliyordu ve söyleyecek kimsesi olmadığı için kimseye söylemedi; bir kayıp ilanındaki çocuk kimi arar ki?'],
      [N, 'Yanındaki kişi Kaan’ın öbür yanına oturmuş; Kaan iki yetişkinin arasında, bir vapur salonunun ortasında. Bunu fark edip kavanozu biraz daha sıkı tutuyor.'],
      [N, 'Telefonuna Leyla’dan bir mesaj düşüyor: “Ekran görüntülerine baktım. Börek tepsisi dahiyane bir saat. Tolga’nın bu fotoğrafları çektiğini kanıtlarsak, zarfın o saatte orada olduğunu da kanıtlarız. Gerisi arabulucunun masası.”'],
      [N, 'Kaan bir şey daha hatırlıyor: “Bir kere ablamın kapısını açmaya çalıştı, kolu indirdi, kilitliydi. Ben nefesimi tuttum. Sonra telefonla konuştu, kız uyuyor dedi, hiçbir şey duymaz. Sonra güldü.”'],
      [N, 'Vapur düdüğünü çalarak Karaköy’e yanaşıyor ve yolcular kalkıyor, ama Kaan kalkmıyor. Kavanozu kucağında tutup bekliyor; ne yapacağını değil, senin ne söyleyeceğini.']],
      ipucu: 'Eve çağırmak bir kapıyı açar. Annesini aratmak bir köprüyü yakar ya da kurar. Seçimi ona bırakmak ise bir vapurun dönüş biletini onun eline vermektir.',
      choices: [
        { t: '“Eve gel. Ablan seni bekliyor. Hepimiz.”', to: 'g6', set: 'eve_gel', guven: { kaan: +1 } },
        { t: '“Anneni ara. Şimdi. Burada. Ben yanındayım.”', to: 'g6', set: 'anneyi_ara' },
        { t: '“Dönüş vapuru yirmi dakika sonra. Binmek de, binmemek de senin kararın.”', to: 'g6', set: 'kaan_sec', guven: { kaan: +1 } }] },

    g6: { set: 'iskele', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      ['kaan', 'Eve. Hepiniz. Annen de mi? Annen beni gördü. Böreğe dokunmadım. Bunu söylemem lazım ona. Böreği yemedim çünkü utandım. Aç değildim. Utandım.', 'eve_gel'],
      [N, 'Kaan telefonunu çıkarıp buzdolabının kapağına yapıştırdığı, kendi yuvarlak, eğri harfleriyle yazdığı numarayı arıyor; ezbere biliyor. Karaköy iskelesinde, martıların ortasında basıyor.', 'anneyi_ara'],
      [N, 'İki çalıştan sonra ağlayan bir kadın sesi: “Kaan?” Kaan bir süre hiçbir şey söyleyemiyor, sonra yalnızca “Anne” diyor. Telefondaki ses bir çığlık mı, bir dua mı, ayırt edemiyorsun; Kaan gözlerini kapatıp dinliyor.', 'anneyi_ara'],
      [N, 'Kaan bir süre denize bakıyor, sonra kavanozu kapatıp kalkıyor. “Dönüş vapuru” diyor, “biniyorum. Ama ben bindiğim için, sen dediğin için değil.” Kararını vermiş birinin gülümsemesiyle gülümsüyor.', 'kaan_sec'],
      [N, 'Karaköy iskelesinde dönüş vapuruna yirmi dakika var ve bir bankta oturuyorsunuz; bir yanında kavanozuyla Kaan, öbür yanında sana eşlik eden kişi. Önünüzde deniz, rüzgâr serin.'],
      [N, 'Karaköy iskelesi Kadıköy’ünkünden başka; daha dar, daha telaşlı, arkasında yokuşlar, kafeler ve bir yerden gelen çekiç sesi. Vapur yanaşırken herkes bir adım öne, kalkarken bir adım geri; dalga gibi.'],
      [N, 'Kaan biraz ötede, iskelenin ucunda martılara simit atıyor, ödenmiş simitler. Martılar etrafında dönerken bir an kayıp ilanındaki çocuk değil; bir iskelede, martılarla oynayan bir çocuk.'],
      [N, 'Umut yanında, kulaklığıyla iskelenin seslerini dinliyor, sonra bir tekini sana uzatıyor. İçinde yalnızca martılar, rüzgâr ve Kaan’ın uzaktan gelen gülüşü var; kaydetmiyor, yalnızca dinliyor.', 'ara_umut'],
      ['umut', 'Bütün gün ses kesiyorum. Öksürük, nefes, “ııı.” İnsanların konuşmasındaki boşlukları siliyorum. Ama seninle konuşurken boşlukları seviyorum. Hiçbirini silmek istemiyorum.', 'ara_umut'],
      [N, 'Ece yanında, yeşil hırkasının kollarını avuçlarına çekmiş, gözlerini Kaan’dan ayırmıyor. “Ben ona inanmadım” diyor, “dün akşam. Bir saniye bile. Ama o bir saniye...”', 'ara_ece'],
      ['ece', 'Ben yalan söylerken herkes bana inandı. Bir buçuk yıl. Kaan doğru söylerken ben ona inanmadım. Bir saniye. Hangisi daha kötü, bilmiyorum.', 'ara_ece'],
      [N, 'Ege yanında, defterine martıların arasındaki Kaan’ı çiziyor; çizim hızlı, rüzgâr sayfayı kaldırıyor, Ege eliyle tutuyor. Sonra kalemi bırakıp sana bakıyor ve rüzgâr saçlarını gözlerine savuruyor.', 'ara_ege'],
      ['ege', 'Babam bu sabah yine aradı. Dükkânın köşesine masa koymuşlar bile. Ben ona “Burada çizecek bir şeyim var” dedim. Ne olduğunu sordu. Söylemedim. Ama şimdi biliyorum.', 'ara_ege'],
      [N, 'Karaköy’ün balıkçıları ekmek arası satıyor, tavaların cızırtısı ve yağ kokusu her yerde. Bir adamın oltasının misinası rüzgârda ıslık çalıyor; Kaan dönüp aynı ıslığı ağzıyla yapıyor ve adam gülüyor.'],
      [N, 'Kaan bir ara rüzgârın içinden sana bağırıyor: “Bu martılar re bemol!” Umut’un öğrettiği kelimeyi, dünyada ilk kez kendisi icat etmiş gibi gururla tekrarlıyor, “Re bemol!”, martılar ise hiç umursamıyor.'],
      [N, 'Rüzgâr ve uzaktan dönüş vapurunun düdüğü. Kaan iskelenin ucunda vapura el sallıyor. Yanındaki kişi henüz bir şey söylemedi, ya da söyledi ve sen cevap vermedin; bir saniyen var.']],
      ipucu: 'Bir iskelede rüzgârın içinde yapılan küçük bir hareket, büyük bir cümleden daha uzun hatırlanır. Uzaktaki birine yazmak da bir harekettir.',
      choices: [
        { t: 'Umut’un elini tut.', to: 'g7', set: 'umut_yakin', if: 'ara_umut', guven: { umut: +1 }, toast: 'Umut kulaklığı çıkardı. İki kulağı da boştaydı.' },
        { t: 'Ece’ye sarıl. Uzun.', to: 'g7', set: 'ece_saril', if: 'ara_ece', guven: { ece: +1 } },
        { t: 'Ege’nin gözüne kaçan saçı kulağının arkasına it.', to: 'g7', set: 'ege_yakin', if: 'ara_ege', guven: { ege: +1 }, toast: 'Ege kalemi düşürdü. Rüzgâr defteri kapattı.' },
        { t: 'Umut’a yaz: “Kaan’ı bulduk. Seni düşündüm.”', to: 'g7', set: 'umut_mesaj', if: '!ara_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Haritan doğru çıktı. Teşekkür ederim.”', to: 'g7', set: 'ege_mesaj', if: '!ara_ege', guven: { ege: +1 } },
        { t: 'Hiçbir şey yapma. Denize bak.', to: 'g7', set: 'denize_bak' }] },

    g7: { set: 'ev', mood: 'gece', on: ['ece', 'kaan', 'anne'], lines: [
      [N, 'Umut’un elini tutuyorsun. Umut kulaklığını boynundan çıkarıp cebine koyuyor; iki kulağı ilk kez boş. Dönüş vapuru yanaşırken eli elinde kalıyor; Kaan dönüp bakıyor, gülümsüyor ve martılara dönüyor.', 'umut_yakin'],
      [N, 'Ece’ye sarılıyorsun; önce kıpırdamıyor, sonra kollarını sana dolayıp yüzünü omzuna gömüyor ve yeşil hırka rüzgârda dalgalanıyor. “Teşekkür ederim” diyor; kavanozun kapağındaki iki kelime.', 'ece_saril'],
      [N, 'Ege’nin saçını kulağının arkasına itiyorsun ve Ege nefes almıyormuş gibi kıpırdamadan duruyor. Kalem elinden düşüp tahtaların arasından denize gidiyor, Ege bakmıyor bile: “Bir kalemim daha var” diyor, sesi kısık; bir martı kalemin peşinden dalıyor, ama o da vazgeçiyor.', 'ege_yakin'],
      [N, 'Mesaj gidiyor ve bir dakika sonra Umut’tan iki saniyelik bir ses kaydı geliyor: duvara bir tık, bir kez daha, sessizlik, sonra bir tık daha. Yeni bir kelime mi? Sen çözersin.', 'umut_mesaj'],
      [N, 'Mesaj gidiyor ve cevap bir çizim: bir iskele, bir martı ve üstünde iki göz olan bir patates. Altında: “Kalp. Kabul et.” Kabul etmek zor, çünkü patates hâlâ patates; ama gözler gerçekten tatlı.', 'ege_mesaj'],
      [N, 'Denize bakıyorsun: rüzgâr, martılar, Kaan’ın gülüşü. Yanındaki kişi de denize bakıyor ve ikiniz de bir şey söylemiyorsunuz; bazen en iyi cümle söylenmeyendir. Dönüş vapuru yanaşıyor.', 'denize_bak'],
      [N, 'Dönüş vapurunda Kaan pencerenin dibinde, kavanozu kucağında uyuyakalmış; bir aydır ilk kez birilerinin arasında, korkmadan uyuyor. Ağzı hafif açık; bir çocuk işte.'],
      [N, 'Çaycı yine geçiyor ve Kaan’ı görünce sesini alçaltıp fısıltıyla “Çay” diyor, bir bardak bırakıyor. Kaan uyanmıyor, çay soğuyor, kimse içmiyor; ama orada duruyor, bir ikram gibi.'],
      [N, 'Kadıköy iskelesinde simitçi tezgâhının başında; Kaan’ı görünce yüzü aydınlanıyor. Kaan kavanozdan iki bozuk para daha uzatıyor, simitçi “Mavi bere sende mi?” diyor; bereyi Kaan’a veriyorsun, o da kırmızının üstüne takıyor. İki bere, bir kafa; moda dünyası bunu henüz keşfetmedi.'],
      [N, 'Akşam evde Ece kapının önünde bekliyor, kollarını açmış değil, yalnızca orada. Kaan duruyor, ablasına bakıyor, sonra ayakkabılarını çıkarıp topukları aynı hizada ayakkabılığa diziyor.'],
      [N, 'Ece’nin elleri Kaan’ın omuzlarında; bir doktorun değil, bir ablanın elleri. Montunun yakasını düzeltiyor, bereleri çıkarıyor, saçını eliyle tarıyor ve Kaan buna izin veriyor.'],
      [N, 'Ece eğilip zaten düzgün olan ayakkabıları düzeltiyor, sonra doğrulup Kaan’ın yüzüne bakıyor: “Ben sana inanmadım. Bir saniye. Özür dilerim.” Kaan “Biliyorum” diyor, “ben de bir buçuk yıl sana inandım. Ödeştik.”'],
      [N, 'Kaan cebinden vapurdaki teyzenin mandalinasını çıkarıp soyuyor, ikiye bölüyor ve yarısını ablasına veriyor. Ece bir dilimi ağzına atıyor, ekşi, yüzünü buruşturuyor ve Kaan gülüyor.'],
      [N, 'Annen mutfaktan çıkıp Kaan’ı görüyor, tek kelime etmeden mutfağa geri dönüyor. Bir dakika sonra elinde ısıtılmış, sıcak bir tabak börekle geliyor ve Kaan’ın önüne koyuyor; Kaan bakıyor ve bütün dilimi yiyor.'],
      [N, 'Saniye Teyze Paşa’yla kapıyı çalıyor. Kaan’ı görünce hiçbir şey söylemeden defterini açıp bugünün sayfasına “Döndü.” yazıyor, sonra Kaan’a bir kurabiye uzatıyor: “Kazağın borcu ödendi. Gel, bir dahaki sefere makineme eşlik et.”'],
      [N, 'Paşa doğruca Kaan’ın ayaklarına gidiyor ve Kaan onu kucaklıyor. Paşa bu apartmanda kimsenin kucağına girmez, ama Kaan’ın kucağında bir kral gibi yayılıyor; Saniye Teyze bunu defterine yazmak isteyip, gururuna yediremiyor.'],
      [N, 'Annen başını sallıyor; bir sınav daha geçildi. Bileti cumaydı ama yarın sabah dokuzda, bir gün erken İzmir’e dönecek. “Baban yalnız kaldı” diyor; asıl sebep bu değil, seni burada bırakmayı öğreniyor.'],
      [N, 'Umut mercimekle, Ege poğaçayla kapıyı çalıyor ve kapıda karşılaşıyorlar. Umut tencereyi, Ege tepsiyi biraz kaldırıyor; bir selamlaşma, bir ateşkes.'],
      [N, 'Masa yine dar, yine bir tabure, ama bu sefer altı kişisiniz: sen, Ece, Kaan, annen, Umut ve Ege. Annen herkese aynı anda yemek koyuyor ve kimse kimseye kim olduğunu sormuyor; annen artık hepsini tanıyor.'],
      [N, 'Gece dokuzda Ece’nin telefonu çalıyor, annesi. Ece hoparlörü açmıyor ama ses yine de taşıyor; Hülya Hanım’ın sesi bir mutfağı doldurmak için yapılmış.'],
      ['hulya', 'Ece. Kaan beni aradı bugün. Senin yanındaymış. Bir aydır. Sen bana “Bende değil” dedin. Ben yarın sabah Kadıköy’deyim. Otobüsteyim. Babana söylemedim. Hastanene geleceğim. Seni beyaz önlükle görmek istiyorum. Bir kere. Sonra konuşuruz.', 'anneyi_ara'],
      ['hulya', 'Ece. Videoyu gördüm. Kaan’ı. Bir barda. Senin yanında. Sen bana “Bende değil” dedin. Ben yarın sabah Kadıköy’deyim. Otobüsteyim. Babana söylemedim. Hastanene geleceğim. Seni beyaz önlükle görmek istiyorum. Sonra konuşuruz.', '!anneyi_ara'],
      [N, '“Hastanene geleceğim.” Ama Ece’nin hastanesi yok; fırını var, Cemal Abi’si var, Arka Oda’sı var. Annesinin görmek istediği beyaz önlük bir başkasının dolabında asılı.'],
      [N, 'Annen Ece’ye bakıyor; bir şey söylemiyor ama elini masanın üstünden uzatıp Ece’nin elinin yanına, dokunmadan, bir karış öteye koyuyor.'],
      [N, 'Ece telefonu kapatıyor; elleri titremiyor ama yüzü bembeyaz. “Hastaneme” diyor, “beyaz önlükle.” Kaan börek tabağını, annen spatulayı bırakıyor ve herkes yine sana bakıyor.']],
      ipucu: 'Bir annenin yarın sabahki gelişine hazırlanmak üç biçimde olur: gerçekle, bir oyunla ya da birinin önüne geçerek.',
      choices: [
        { t: '“Ece. Hastane yok. Önlük yok. Yarın ona gerçeği söyle.”', to: 'g8', set: 'gercek_plan', guven: { ece: +1 } },
        { t: '“Selim’i ara. Bir gün. Bir önlük. Sonra gerçeği söylersin, kendi zamanında.”', to: 'g8', set: 'selim_plan' },
        { t: '“Onu ben karşılarım. İskelede. Sen hazırlan; ne söyleyeceksen.”', to: 'g8', set: 'karsila_plan', guven: { ece: +1, kaan: +1 } }] },

    g8: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      ['ece', 'Gerçeği. Yarın. Önlüksüz. Bir buçuk yıl, sonra bir sabah. Tamam. Ben... tamam. Biri bana söyletsin. Sen söyletirsin. Yanımda dur.', 'gercek_plan'],
      [N, 'Ece Selim’in numarasına uzun uzun bakıp arıyor ve Selim açıyor. Ece kısa, alçak sesle konuşuyor; Selim bir şey söyleyince gözlerini kapatıp “Tamam” diyor, “sabah dokuzda, acilin kapısında. Önlüğünü getir.”', 'selim_plan'],
      [N, 'Ece sana bakıyor: “Sen mi? Annemi sen mi karşılayacaksın?” Sonra yorgun, kırık bir sesle gülüyor: “Annem seni sever. Annem herkesi sever. Bir tek beni... beni de sever. Yanlış beni.”', 'karsila_plan'],
      [N, 'Ece mutfaktan kalkıp odasına gidiyor ve kapıyı açık bırakıyor. Tıp kitaplarını, tozlarını silmeden yatağın üstüne diziyor: anatomi, fizyoloji ve solmuş “Son bir sınav” post-it’i. Kitaplara uzun uzun bakıyor.'],
      [N, 'Kaan eşikten ablasının odasına bakıyor: “Bunları yarın annem görecek mi?” Ece “Bilmiyorum” diyor; bir buçuk yıl sonra ilk kez. Kaan gülümsüyor, tanıdık bir kelime bu.'],
      [N, 'Gece on birde ilan silinmiş. Ege yazıyor: “İlan gitti. Profil de gitti. Süper Ev Sahibi kayboldu. Ama bende her şey var. Proje için. Her pikseli.”'],
      [N, 'On iki ekran görüntüsü, tarih ve saatle, üç ayrı yerde. Leyla’dan bir mesaj daha: “Silmesi iyi. Silmek bir şey bildiğini gösterir. Arabulucuya bunu da söyleriz.”', 'ilan_kaydet'],
      [N, 'Şikâyetin işe yaramış ya da Tolga korkmuş, hangisi bilmiyorsun. Ama Ege her şeyi kaydetmiş, proje için; bir ses haritası olarak başlayan şey şimdi bir delil arşivi.', 'ilan_sikayet'],
      [N, 'Tolga’yı aradığın için silmiş olmalı, uyarılmıştı. Ama Ege her şeyi kaydetmişti; bunu ilk gün söylemişti, Ege her şeyi kaydeder.', 'tolga_ara'],
      [N, 'Kaan Ege’nin ekran görüntülerine telefonunda tek tek bakıyor ve dördüncüde, börekte ve zarfta duruyor. “Teyzenin böreği” diyor, “beni kurtaran börek.” Ece bir buçuk aydır en uzun gülüşüyle gülüyor.'],
      [N, 'Sonra Tolga’dan bir mesaj daha geliyor: “Merhaba. Bilgilendirme: kira uyuşmazlığı için arabuluculuk başvurusu yapılmıştır. Toplantı tarihi 12 Aralık, saat 10.00. Davet yazısı adresinize iletilecektir. İyi geceler.”'],
      [N, 'Ece mesajı omzunun üstünden okuyor: “Arabulucu. Benim annem yarın geliyor, arabulucuya da o gelsin; o her şeyi çözer, bir kişi hariç.” Gülmeye çalışıyor, olmuyor.'],
      [N, 'Kaan da okuyor: “Arabulucu ne?” Ece anlatıyor, Kaan dinliyor ve sonra soruyor: “Ben de gelebilir miyim? Ben gördüm onu. Kırmızı ip. Yüzük.” Ece bir şey söylemeden Kaan’ın saçını karıştırıyor.'],
      [N, '12 Aralık, bir hafta sonra: bir masa, bir arabulucu, iki taraf. Leyla’nın dediği gibi, hazırlıklı gelen kazanır.'],
      [N, 'Kaan kavanozdaki parayı masaya döküp sayıyor: bin iki yüz on, bir günlük kazanç. Üç yığın yapıp birini Ece’ye itiyor, “Reçel ve yoğurt”; birini sana, “Kapüşonlunun kirası”; üçüncüsünü kendine, “Bilet. Bursa’ya değil. Bir yere. Bilmiyorum.”'],
      [N, 'Ece yığını geri itiyor, Kaan yeniden itiyor, Ece yeniden; sonunda yığın masanın ortasında, kimsenin değil, hepsinin olarak kalıyor. Bir pazar kahvaltısının bütçesi gibi; kimse dokunmuyor, ama herkes orada olduğunu biliyor.'],
      [N, 'Kaan kanepede ya da yukarıda ya da Umut’un sessiz odasında, ama bu gece kimse uyumuyor. Ece mutfakta yeşil hırkasıyla oturuyor; bir buçuk yıldır her gece gittiği yere bu gece gitmiyor.'],
      [N, 'Bu evde herkesin uyanık olduğu bu gece, senin de bir yerde olman gerekiyor: mutfakta, bir duvarın dibinde ya da bir telefonun ucunda.']],
      ipucu: 'Bir gecenin nerede geçtiği, sabahın kimin yanında başlayacağını söyler.',
      choices: [
        { t: 'Mutfakta, Ece’nin yanında otur. Sabaha kadar.', to: 'g9', set: 'gece_ece', guven: { ece: +1 } },
        { t: 'Duvara bir kez vur. Sonra bir kez daha. Umut’un cevabını bekle.', to: 'g9', set: 'gece_umut', guven: { umut: +1 } },
        { t: 'Ege’yi ara. Proje için değil.', to: 'g9', set: 'gece_ege', guven: { ege: +1 } }] },

    g9: { set: 'ev', mood: 'safak', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Mutfakta, çay ve Ece; bir buçuk aylık bir ev arkadaşlığı bir masaya sığmış. Ece annesini, bayram sofralarını, “Bizim doktorumuz”u anlatıyor; sabaha karşı dörtte susup başını masaya koyuyor ve uyuyakalıyor.', 'gece_ece'],
      [N, 'Bir tık atıp bekliyorsun; duvarın öbür yanından önce iki, sonra üç tık geliyor. Sonra yeni bir şey, kısa ve hızlı dört tık, sözlükte yok. Telefonuna bir mesaj düşüyor: “Dört tık: buradayım. Yeni kelime. Sana.”', 'gece_umut'],
      [N, 'Ege ilk çalışta açıyor: “Proje mi?” “Hayır” diyorsun. Bir sessizlik, sonra Ege uykulu ve sıcak bir sesle gülüyor: “İyi. Ben de proje konuşmak istemiyordum.” Saat üçe kadar hiçbir şey hakkında konuşuyorsunuz.', 'gece_ege'],
      [N, 'Dört tık, bir telefon ya da bir mutfak masası; gece bir yerde bitiyor. Pencereden şafak giriyor, sokak lambası sönüyor, bakkalın kepengi kalkıyor; bir buçuk aydır ilk kez bu evde herkes aynı anda uyanık.'],
      [N, 'Şafakta annen valizini kapatıp kapının önüne koymuş; saat yedi buçuk. Ece hırkasını bir kez, iki kez düzeltiyor, Kaan ayakkabılarını giymiş, bağcıklarını bağlıyor, çözüyor, yeniden bağlıyor.'],
      [N, 'Kaan pencereden sokağa bakıyor; bakkal açık ve karşı kaldırımda bu sabah siyah bir araba yok, Saniye Teyze’nin defterinde de yok. Kaan bunu iyiye yoruyor; Ece yormuyor.'],
      [N, 'Ece’nin üstünde Selim’in kolları biraz uzun gelen beyaz önlüğü var. Ece aynaya bakmıyor; Kaan bakıyor, ama hiçbir şey söylemiyor.', 'selim_plan'],
      [N, 'Ece’nin üstünde kolları unlu yeşil hırka, bonesi cebinde; fırından geldiği gibi. Annesinin karşısına böyle çıkacak ve ellerine bakıyor; titremiyor.', 'gercek_plan'],
      [N, 'Ece’nin üstünde siyah bir tişört ve hırka, sen de montunu giymişsin; iskeleye, Hülya Hanım’ı karşılamaya gideceksin. Ece kapıda annesinin bir fotoğrafını uzatıyor: “Tanıyasın diye.”', 'karsila_plan'],
      [N, 'Annen mutfakta son kontrolleri yapıyor: ocak kapalı, iki kez; buzdolabı kapalı; pencere. Sonra buzdolabının kapağındaki kâğıtlara, kurallara, yıldıza, ilaç saatlerine, gülen kavanoza, numaraya, “sola”ya bakıyor ve kendi numarasını ekliyor.'],
      [N, 'Annen çantasını omzuna alıp bir an evin içine, salona, balkona, sardunyalara bakıyor; ezberliyor.'],
      [N, 'Annen kapıda sana sarılıyor, iki vuruş: “Telefonum yanımda.” Sonra Ece’ye, iki vuruş; sonra şaşıran Kaan’a, yine iki vuruş. Merdivenden otuz dokuzuncu basamağa basmadan iniyor.'],
      [N, 'Annen gidince ev bir an çok büyük geliyor. Mutfakta unuttuğu bir kavanoz var, üstünde annenin yazısı: “Bunu ev arkadaşınla ye.” Ece okuyup buzdolabına koyuyor; kendi rafına değil, tam ortaya.'],
      [N, 'Saat sekizde kapı çalıyor; annen bir şey mi unuttu? Ece kapıya yürüyor, Kaan arkasında, sen koridorda.'],
      [N, 'Ece kapıyı açıyor ve karşısında orta yaşlı, şık, saçları topuz, kocaman çantalı bir kadın duruyor; gözleri Ece’ninkiler, aynı kahverengi. Yanında bir valiz, elinde folyoya sarılı bir tepsi.'],
      [N, 'Kadının arkasında merdiven boşluğu. Otuz dokuzuncu basamaktan az önce bir gıcırtı geldi mi? Hatırlamıyorsun; bir şey geldi, bir valiz tekerleği, bir topuk sesi. Aşağıda Saniye Teyze’nin kapısı aralanıyor.'],
      [N, 'Tepsi ve folyo. Ece tepsiye bakıp sesi çıkmadan, yalnızca dudaklarıyla “Börek” diyor. Her anne bir tepsiyle gelir, bu bir doğa kanunu; yerçekiminden bile eski.'],
      [N, 'Hülya Hanım iskeleye gelmesi gerekirken doğrudan kapıya gelmiş; adres kefalet sözleşmesinde yazıyor. Kızının yüzüne, sonra omzunun üstünden, arkasında duran oğluna bakıyor ve tepsi elinde titriyor.']],
      gelecek: 'Hülya Hanım tepsiyi bırakmıyor. Kızına bakıyor, oğluna bakıyor, sonra sana. Ve sorduğu ilk soru ne Kaan’la ne Ece’yle ilgili: “Siz kimsiniz? Bu evin kirası kaç?”' }
  }
};
