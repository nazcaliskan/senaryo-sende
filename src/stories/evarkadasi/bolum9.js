import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 9: "Vekâletname"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Cuma sabahı İzmir otobüsü ve Burak'ın mülakatı. Hastanede Nevzat Bey: Tolga'ya verdiği vekâletnamenin kopyası ve el yazısı notu
// ("Bu vekâleti geri alıyorum. Benim evim, benim kiracılarım."); Tolga'nın borçları. Leyla'yla arabuluculuk hazırlığı; deliller.
// Kaan tanık olmayı kabul eder mi? Fincan'da Ege'nin, sahanlıkta Umut'un itirafı; Umut'un Duvar_2'den Duvar_7'ye kayıtları. Ece'nin
// geleceği. Gece yarısı kapıda Tolga'nın son teklifi. Bölüm, arabuluculuktan önceki gecenin sonunda biter.
//
// Mekânlar: ev (ev içi; Leyla bu kez eve gelir), hastane (Nevzat Bey'in odası), kafe (Fincan), apartman (sahanlık, kapı önü).
// Önceki bölümlerden okunan bayraklar: izmir_evet, izmir_hayir, izmir_belki, saniye_tanik, saniye_oku, ilan_kaydet, kaan_inan,
//   cati_umut, cati_ege, cati_yalniz, sardunya, defter_goster, iz_foto, kayit_iste, proje_ev, ege_ret, anne_para_al, anne_borc.
// Bu bölümün bayrakları:
//   izmir_online / izmir_iptal / izmir_erte   cuma sabahı otobüs (izmir_online: 10. bölüm okur)
//   noter_hastane / nevzat_gel / saglik       vekâletname notu karşısında
//   ifade_kayit / helva_soz / af_sor          Nevzat Bey'le
//   strateji_hepsi / strateji_uzlas / strateji_tuzak   Leyla'yla strateji
//   kaan_tanik / kaan_ses / kaan_disari       Kaan tanık olacak mı (kaan_tanik, kaan_ses: delil tanik)
//   ege_ask / ege_bekle / ege_dost            Ege'nin itirafı
//   umut_ask / umut_bekle / umut_dost         Umut'un itirafı
//   ece_fakulte / ece_firin / ece_karar       Ece'nin geleceği (10. bölüm okur)
//   teklif_ret / teklif_dusun / teklif_kayit  Tolga'nın gece yarısı teklifi (teklif_dusun ve teklif_kayit: 10. bölüm okur)
// Delil: tanik (karar).

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 9 · Vekâletname', on: ['ece', 'hulya'], lines: [
      [N, 'Cuma sabahı yedi buçuk. Telefonunda annenin mesajı: “Otobüs dokuzda. Koltuk on yedi. Burak ikide bekliyor.” Ve bir saat önce Nevzat Bey’in kızından: “Babam uyandı. Sizi istiyor.”'],
      [N, 'Çatıdan inmişsin, gece birde. Uyumamışsın. Mutfakta Hülya Hanım, sabahlığıyla, çay demliyor. Ece fırından gelmiş, unlu, yeşil hırkalı. Kaan kanepede, ağzı açık, uyuyor. Bir ev, bir cuma sabahı.'],
      [N, 'Annen sana bir bilet vermişti. Cuma, sabah dokuz, Harem. Bilet çantanda, katlanmamış. Annen bileti katlamaz; katlarsan geçersiz olur sanır.', 'izmir_evet'],
      [N, 'Annene “Gitmeyeceğim” demiştin. Annen bileti yine de almış; kendi çantasında. Sabah mesajı yine de gelmiş. Annenin vazgeçmesi bir mesaj daha atmasıdır.', 'izmir_hayir'],
      [N, 'Annene “Perşembe akşamı cevap vereceğim” demiştin. Perşembe akşamı bir hastane telefonuyla geçti. Cevap vermedin. Annen bekledi. Sabah yeniden yazdı.', 'izmir_belki'],
      [N, 'Annene on bin borçlandın, bir kâğıtla, küçük bir kalple. Her ay bin. İzmir’deki bir banka maaşıyla bu borç bir ayda kapanır. Kadıköy’deki bir kafe maaşıyla on ayda.', 'anne_borc'],
      [N, 'Annenin on binini almıştın. Kirada, Nevzat Bey’in hiç almadığı kirada. Para hâlâ masanın çekmecesinde. Nevzat Bey hastanede. Kira kimseye ödenmedi.', 'anne_para_al'],
      [N, 'Çatıda Umut’la bir battaniyenin altında, şehre bakarak bir gece. Umut “Bunu ben dinleyeceğim. Bir kere” demişti. Sonra bir telefon. Umut seni hastaneye götürmek için sabah sekizde kapıda olacak.', 'cati_umut'],
      [N, 'Çatıda Ege’yle bir gece, bir defter, bir gofret. Ege gece üçte bisikletiyle gitti. Defter sende kaldı. İlk sayfada sen, pencerenin önünde. Altında: “Asıl harita.”', 'cati_ege'],
      [N, 'Çatıda yalnız bir gece. Kirişe bir satır yazdın. Ne yazdığını hatırlamıyorsun. Ama sabah çatıdan inerken bir kez daha baktın. Okumadın. Orada kalsın.', 'cati_yalniz'],
      [N, 'Ece bonesini katlıyor, açıyor, yeniden katlıyor. Fırından getirdiği ekmekleri tezgâha diziyor. Bir tanesini Saniye Teyze için ayırıyor. Bir tanesini Nevzat Bey için. “Hastaneye götür” diyor. “Hastane ekmeği ekmek değil.”'],
      [N, 'Hülya Hanım sana bir bardak çay uzatıyor. Bir şey sormuyor. Telefonunun ekranına bakıyor; annenin mesajına. Bir anne başka bir annenin mesajını okur. “Bilet” diyor. “Gidiyor musun?”'],
      [N, 'Hülya Hanım üç gündür bu mutfakta. Çay bardaklarının yerini öğrendi. Çekmecedeki Ev Defteri’ni okudu; Melahat Hanım’ın tariflerini. Dün akşam irmik helvası yaptı, yalnız yapılmaz yazısına rağmen. Tek başına yemedi; herkese dağıttı.'],
      ['hulya', 'Bir oğlum kaçtı, bir kızım bir buçuk yıl yalan söyledi. İkisi de istemediği bir hayattan kaçıyordu. Sen de bir şeyden mi kaçıyorsun, gidiyorsan? Yoksa bir şeye mi gidiyorsun?'],
      [N, 'Ece mutfak tezgâhına yaslanmış. Sana bakıyor. Bir şey söylemiyor. Ama bonesini cebinden çıkarıp tezgâha koyuyor; bir karar verirken yaptığı şey. Bir buçuk aydır bunu her sabah görüyorsun.'],
      [N, 'Kaan kanepede bir gözünü açıyor. “Gidecek misin?” diyor uykulu sesiyle. “Giderseniz kim sulayacak?” Sonra gözünü kapatıyor. Cevabı beklemiyor. Soruyu sormuş olmak ona yetiyor.'],
      [N, 'Otobüs dokuzda. Hastane sekiz buçukta. İkisi aynı anda olmaz. Bir de üçüncü yol var: Burak’a yazmak. Görüntülü bir mülakat. İzmir’e gitmeden İzmir’e gitmek.']],
      ipucu: 'Bir mülakatı ekrandan yapmak iki şehri bir an aynı odaya koyar. İptal etmek bir kapıyı kapatır. Ertelemek ise kararı bir gün daha cebinde taşımaktır.',
      choices: [
        { t: 'Burak’a yaz: “Görüntülü yapabilir miyiz? Bugün İstanbul’dan ayrılamam.”', to: 'i1', set: 'izmir_online' },
        { t: 'Annene yaz: “Gelmiyorum anne. Burada kalıyorum.”', to: 'i1', set: 'izmir_iptal', guven: { ece: +1 } },
        { t: 'Bileti cebine koy. “Önce hastane. Sonra bakarım.”', to: 'i1', set: 'izmir_erte' }] },

    i1: { set: 'hastane', mood: G, on: ['nevzat'], lines: [
      [N, 'Burak iki dakikada cevap veriyor: “Tabii. Saat ikide link atarım. Teyzem hiç bilmesin ama, kızar.” Bir gülme emojisi. Burak’ı hiç bu kadar insan görmemiştin.', 'izmir_online'],
      [N, 'Annen beş dakika cevap vermiyor. Sonra tek bir kelime: “Peki.” Bir dakika sonra: “Baban da peki diyor.” Bir dakika sonra: “Ama Burak üzülür.” Bir dakika sonra: “Ben üzülmem. Biraz üzülürüm.”', 'izmir_iptal'],
      [N, 'Bilet cebinde. Otobüs dokuzda kalkacak, koltuk on yedi boş gidecek. Ya da birisi son dakika alacak; o zaman koltuğunda bir başkası, pencereden İzmir’i izleyecek.', 'izmir_erte'],
      [N, 'Umut sabah sekizde kapıda. Bir arabası yok; bir taksi çağırmış, kapıda bekletiyor. “Kozyatağı” diyor taksiciye. Taksici “Köprü trafiği” diyor. Umut “Köprüye gerek yok” diyor. “Bu yaka.” Taksici utanıyor.'],
      [N, 'Taksi Kadıköy’den çıkıyor. Bağdat Caddesi’nin ağaçları, sonra yokuşlar, sonra yüksek binalar. Umut pencereden dışarı bakıyor, bir şey söylemiyor. Bir ara kulaklığını çıkarıp sana uzatıyor. İçinde Kaan’ın vapurda kaydettiği yirmi üç martı.'],
      [N, 'Hülya Hanım’ın dün yaptığı helvadan bir kâse, folyoya sarılı, kucağında. Nevzat Bey için. Ece’nin ekmeği, Hülya Hanım’ın helvası. İki kadının iki hediyesi, bir taksinin arka koltuğunda.'],
      [N, 'Kozyatağı’nda bir özel hastane. Üçüncü kat, kardiyoloji. Koridor parlak, sessiz. Bir hemşire önünden geçiyor, terlikleri hiç ses çıkarmıyor. Umut kulaklığını çıkarmış, boynunda; hastanelerde bile ses dinliyor.'],
      [N, 'Kapının önünde bir kadın. Kırklarında, Nevzat Bey’in burnu, Melahat Hanım’ın olabilecek gözleri. Şule. Nevzat Bey’in kızı. Seni görünce bir an duruyor. “Sardunya” diyor. Gülüyor; yorgun. “Gir. Bekliyor.”'],
      [N, 'Ece’nin ekmeği koltuğunun altında. Hâlâ ılık. Kâğıdın içinden sıcak bir koku hastanenin dezenfektan kokusunu bir anlığına bastırıyor. Koridordan geçen bir hemşire burnunu kaldırıyor, gülümsüyor.'],
      [N, 'Oda tek kişilik. Pencereden bir otopark, bir ağaç, uzakta bir minare. Nevzat Bey yatakta, göğsünde kablolar, bir monitör yanında bip bip ediyor. Bıyığı dağınık. Gözleri açık. Seni görüyor.'],
      ['nevzat', 'Geldin. Gel evladım. Otur. Sardunyalar? Suladın mı? Sabah. Sabah suladın mı?'],
      [N, 'Sabah suladın. Saat yedide, kahveni içerken, Melahat Hanım gibi. Fincanı korkuluğa koydun. Nevzat Bey’in gözleri bunu duyunca kapanıyor. Monitörün bip sesi bir an yavaşlıyor.', 'sardunya'],
      [N, 'Sabah sulamayı unuttun. Bir aydır ilk kez. Ama Kaan sulamış; balkondan giderken toprağın nemini gördün. Bunu söylüyorsun. Nevzat Bey “Kaan kim?” diye soruyor. “Bir gün tanıştırırım” diyorsun.', '!sardunya'],
      [N, 'Nevzat Bey yatağın yanındaki dolabı gösteriyor. Şule dolabı açıyor. İçinde bir dosya, bir gözlük kılıfı, bir tespih. Dosyayı Nevzat Bey’e uzatıyor. Nevzat Bey sana uzatıyor.'],
      [N, 'Şule babasının yastığını düzeltiyor. Nevzat Bey itiraz ediyor; “Ben düzeltirim.” Düzeltemiyor. Şule düzeltiyor. Bir kız babasına bakıyor; bir baba kızına bakmamaya çalışıyor. Bir aile, bir hastane odasında, aynı şeyi yapıyor.'],
      [N, 'Dosyada bir vekâletname kopyası. Noter onaylı. İki yıl önce, Melahat Hanım’ın ölümünden üç ay sonra. “Nevzat Ersoy, yeğeni Tolga Ersoy’a, Kadıköy’deki dairesinin kiraya verilmesi, kira bedellerinin tahsili ve her türlü işlem için...”'],
      [N, '“Her türlü işlem.” Leyla’nın sözü aklına geliyor: “Bazen bütün dosya bir vekâletnamenin bir satırında saklıdır.” Bu satır o satır. Her türlü işlem. Satış dahil mi? Kira dahil, belli.'],
      [N, 'Vekâletnamenin altında, aynı kâğıda, el yazısıyla, mavi tükenmezle eklenmiş bir not. Nevzat Bey’in yazısı. Titrek ama okunaklı. Gümrükte otuz yıl form dolduran bir elin yazısı.'],
      [N, '“Bu vekâleti geri alıyorum. Tolga, sen benim evimi benden habersiz ilana koydun. Kiracılarımın evine girdin. Benim evim, benim kiracılarım. Noterde iptal ettireceğim. Nevzat Ersoy.” Bir tarih: dün.'],
      [N, 'Nevzat Bey notu okurken dudaklarını kıpırdatıyor. Kendi yazısını, kendi sesine çeviriyor. “Benim evim, benim kiracılarım.” Bir yerde duruyor, kâğıda bakıyor, sonra sana. “Benim kiracılarım” diyor bir daha. Sahiplenir gibi değil. Korur gibi.'],
      ['nevzat', 'Dün akşam yazdım. Telefonda bağırdıktan sonra. Sonra göğsüm sıkıştı. Şule beni buraya getirdi. Noter... noter nasıl gelir buraya? Ben bu yataktan kalkamam. Arabulucuya da gidemem. Tolga gider. Benim adıma. Hâlâ benim adıma.']],
      ipucu: 'Bir noteri hastaneye getirmek mümkündür ve bir vekâleti bugün bitirir. Nevzat Bey’i masaya taşımak riskli ama güçlü. Sağlığını önce koymak ise bir adamı korur, bir dosyayı bekletir.',
      choices: [
        { t: '“Noter hastaneye gelebilir. Leyla ayarlar. Bugün iptal ederiz.”', to: 'i2', set: 'noter_hastane', guven: { nevzat: +1 } },
        { t: '“Pazartesi sizi arabulucuya ben götürürüm. Tekerlekli sandalyeyle bile.”', to: 'i2', set: 'nevzat_gel', guven: { nevzat: +1 } },
        { t: '“Önce sağlığınız. Gerisini biz hallederiz.”', to: 'i2', set: 'saglik' }] },

    i2: { set: 'hastane', mood: G, on: ['nevzat'], lines: [
      [N, 'Leyla’yı arıyorsun. Leyla “Hastaneye noter mi?” diyor. “Tabii. Ben bir tane bilirim, Moda’da, eski müvekkilim. Kaktüsün sahibi. Öğleden sonra üçte orada oluruz.” Nevzat Bey bunu duyunca gözlerini kapatıyor. Rahatlıyor.', 'noter_hastane'],
      [N, 'Nevzat Bey güldüğünde bıyığı titriyor. “Tekerlekli sandalye” diyor. “Melahat beni öyle görse güler. Ama gelirim. Gelirim. Şule, doktora sor. Pazartesi bir saat izin. Bir saat. Bir arabulucu bir saat sürer mi?”', 'nevzat_gel'],
      [N, 'Şule doktora gidiyor. Doktor kaşlarını kaldırıyor. Sonra başını sallıyor: bir saat, bir hemşireyle. Nevzat Bey bunu duyunca monitörün bip sesi biraz hızlanıyor. Heyecan.', 'nevzat_gel'],
      [N, 'Nevzat Bey başını sallıyor. “Haklısın” diyor. “Melahat de öyle derdi. ‘Önce sen.’ Ben hiç dinlemezdim.” Sonra gözlerini açıyor. “Ama ben artık dinliyorum. Siz halledin. Ben buradan dua ederim.”', 'saglik'],
      [N, 'Şule pencerenin önünde, kollarını kavuşturmuş. Babasına bakıyor. Sonra sana. “Tolga” diyor alçak sesle. “Kuzenim. Çocukken beraber büyüdük. Babası erken öldü. Babam ona baba oldu. Sonra Tolga büyüdü ve bir şeye dönüştü.”'],
      ['nevzat', 'Borcu var. Çok. Bir yere para koymuş, bir uygulama, bir dijital para. Batmış. Bana söylemedi. Kozyatağı’na her gelişinde “Amca, vergi” dedi. Ben verdim. Kiranın çoğunu. Yeğenim diye.'],
      [N, 'Nevzat Bey bunu yatakta, kablolar göğsünde, monitörün bip sesiyle anlatıyor. Bir itiraf gibi değil. Bir rapor gibi. Gümrük memurunun raporu: “Kaçak eşya tespit edilmiştir. Sahibi: yeğenim.”'],
      [N, 'Şule başını eğiyor. “Ben bilmiyordum” diyor. “Babamın kirasını Tolga’nın aldığını. İki yıldır. Ben kendi derdimdeydim. Kozyatağı’nda, iki çocuk, bir iş. Babam her pazar ‘İyiyim’ derdi. Herkes iyiyim der.”'],
      ['nevzat', 'Melahat sağken Tolga her bayram el öperdi. Melahat ona harçlık verirdi. Sonra Melahat gitti. Tolga’nın elleri değişti. El öpen eller, anahtar alan ellere döndü. Ben görmedim. Gözlüğüm yoktu.'],
      [N, 'Şule pencereden bakıyor. “Tolga dün gece buraya geldi” diyor. “Babamı görmeye. Doktor izin vermedi. Koridorda bekledi. Yarım saat. Sonra gitti. Bir şey bırakmadı. Ne çiçek, ne bir not.”'],
      [N, 'Nevzat Bey bunu duymamış gibi. Ama monitörün bip sesi bir an hızlanıyor. Kimse bir şey söylemiyor. Bip, bip. Bir yeğen koridorda yarım saat bekledi. Bir şey bırakmadı.'],
      [N, 'Telefonun cebinde. İçinde Duvar_1, ilan ekran görüntüleri, makosen izi, Saniye Teyze’nin defter sayfası. Leyla “Tarih, saat, kim, nasıl” demişti. Nevzat Bey’in sözü bunlardan biri değil; ama belki hepsinden ağır.'],
      [N, 'Ev Defteri’ni bir kez ona göstermiştin. Melahat Hanım’ın yazısı: “Nevzat’a verme, kaybeder.” Nevzat Bey bunu hatırlıyor. “Kaybettim” diyor. “Anahtarı değil. Yeğenimi.”', 'defter_goster'],
      [N, 'Ece’nin ekmeğini çıkarıp komodinin üstüne koyuyorsun. Nevzat Bey kokluyor. “Fırın ekmeği” diyor. “Gece fırını. Melahat’in sevdiği fırın. Yeldeğirmeni’nde. Hâlâ açık mı?” Açık, diyorsun. Ece orada çalışıyor. Nevzat Bey bir şey anlamaya çalışıyor.'],
      [N, 'Helvayı da komodine koyuyorsun. Nevzat Bey folyoyu kaldırıyor. Kokluyor. Bir an gözleri kapanıyor. “Bu Melahat’in tarifi” diyor. “Kim yaptı?” Bir annenin, diyorsun. Başka bir annenin. Nevzat Bey bir kaşık alıyor. Doktor görmesin diye hızlı.'],
      [N, 'Nevzat Bey sana bakıyor. Yorgun. Bir şey bekliyor gibi değil; bir şey vermek istiyor gibi. Ama ne vereceğini bilmiyor. Monitör bip ediyor. Şule su bardağını uzatıyor; babası içmiyor.']],
      ipucu: 'Bir yaşlı adamın sözünü kaydetmek onu arabulucunun masasına getirir. Ona bir helva sözü vermek onu hayata bağlar. Affı sormak ise bir yarayı açar ama belki iyileştirir.',
      choices: [
        { t: '“Bunu kaydedebilir miyim? Sizin sesinizle, arabulucuya.”', to: 'i3', set: 'ifade_kayit' },
        { t: '“Taburcu olunca size irmik helvası yapacağım. Melahat Hanım’ın tarifiyle. Yalnız yapılmaz.”', to: 'i3', set: 'helva_soz', guven: { nevzat: +1 }, toast: 'Nevzat Bey bıyığını düzeltti. Gözleri doldu.' },
        { t: '“Tolga’yı affedecek misiniz?”', to: 'i3', set: 'af_sor' }] },

    i3: { set: 'ev', mood: G, on: ['ece', 'hulya'], lines: [
      [N, 'Telefonu kaldırıyorsun. Kayıt. Nevzat Bey gözlüğünü takıyor, sanki kamera varmış gibi. “Ben Nevzat Ersoy. Lale Apartmanı altı numaranın sahibiyim. Kiracılarımdan memnunum. Tolga benim adıma kimseyi çıkaramaz.” Durup bir şey daha ekliyor: “Sardunyalar kalacak.”', 'ifade_kayit'],
      [N, 'Nevzat Bey’in gözleri doluyor. “İrmik helvası” diyor. “Melahat’in tarifi. Defterde. Son sayfada.” Sonra Şule’ye dönüyor. “Duydun mu? Helva yapacaklar. Bana. Taburcu olayım diye.” Şule gülüyor; bir buçuk yıldır ilk kez, gözlerinden belli.', 'helva_soz'],
      [N, 'Nevzat Bey uzun süre bir şey söylemiyor. Sonra “Affetmek” diyor. “Melahat affederdi. Ben gümrükçüyüm. Kaçak eşyayı affetmem. Ama yeğenimi... yeğenimi bilmiyorum. Önce anahtarı geri versin. Sonra bakarım.”', 'af_sor'],
      [N, 'Öğleden sonra. Leyla bu kez kendisi geliyor; Lale Apartmanı’na, kırk iki basamağa. Elinde bir dosya çantası, öbür elinde bir kedi taşıma çantası. Turuncu kedi içeride, homurdanıyor. “Yalnız kalamıyor” diyor Leyla. “Avukat kedisi.”'],
      [N, 'Mutfak masası bir büroya dönüyor. Dosyalar, kalemler, Leyla’nın kupası; çantasından çıkıyor, “Dünyanın en iyi teyzesi.” Hülya Hanım masanın başında. Ece yanında. Kedi taşıma çantasından çıkıp doğruca Kaan’ın kucağına gidiyor.'],
      [N, 'Leyla önce Nevzat Bey’i soruyor. Vekâletname kopyasına bakıyor; notun fotoğrafına. “Her türlü işlem” diyor. “Tahmin ettiğim gibi.” Sonra el yazısı notu okuyor. Gözlüğünü çıkarıyor. “Bu adam bir şeyi doğru yapmış” diyor. “Tarih atmış.”'],
      [N, 'Leyla bir kâğıda listeyi yazıyor. Büyük harflerle. “Deliller.” Altında, tek tek: Duvar_1. Merdivendeki koku. Makosen izi. Boş kırmızı ip. Saniye Teyze’nin defteri. İlan ve börek tepsisi. Her satırın yanına bir tik.'],
      [N, 'Islak makosen izinin fotoğrafı. Topuktaki çentik. Leyla fotoğrafı yakınlaştırıyor. “Bu ayakkabıyı arabulucuya giyip gelirse” diyor, “işimiz kolaylaşır. Genelde giyerler. İnsanlar ayakkabılarını değiştirmez.”', 'iz_foto'],
      [N, 'Duvar_1. Umut’un kaydı. Leyla bir kez daha dinliyor. “Bu ses kaydı tek başına bir şey kanıtlamaz” diyor. “Ama ilanla, defterle, bir tanıkla birlikte bir hikâye anlatır. Arabulucu bir hikâye dinler. Hâkim değil, arabulucu.”', 'kayit_iste'],
      [N, 'Saniye Teyze “Gelirim” demişti. “Bir hâkimin karşısında da yazdığımı okurum.” Leyla bunu yazıyor: “Tanık: Saniye Erkan, emekli terzi, 2 numara.” Altına küçük bir not: “Gözlüğünü takacak.”', 'saniye_tanik'],
      [N, 'Saniye Teyze merdivende, Tolga’nın yüzüne, defterini okumuştu. Yüksek sesle. Leyla bunu duyunca gülüyor. “Bir prova yapmış yani” diyor. “İyi. Arabulucunun masası bir merdivenden daha kolay.”', 'saniye_oku'],
      [N, 'İlanın on iki ekran görüntüsü, tarih ve saatle. Leyla hepsini yazdırmış; bir dosyada, plastik kılıflarda. Dördüncü fotoğraf en üstte. Börek tepsisi, zarf. “Bu bizim saatimiz” diyor Leyla. “Bu tepsi bizim tanığımız.”', 'ilan_kaydet'],
      [N, 'Saniye Teyze kapıyı çalıyor; listeyi duymuş olmalı, merdivenden. Elinde defter. “Ben de buradayım” diyor. Leyla ona bir sandalye çekiyor. Saniye Teyze oturuyor, defterini masaya koyuyor, delillerin yanına.'],
      [N, 'Leyla Nevzat Bey’in vekâletname notunun fotoğrafını listeye ekliyor. Sonra boş kırmızı ipin fotoğrafını. “Bu ikisi yan yana bir hikâye anlatıyor” diyor. “Bir amca, bir yeğen, bir anahtar. Masaya koyunca herkes anlar.”'],
      [N, 'Leyla kalemi bırakıyor. “Bir eksik var” diyor. “Anahtar. Kırmızı ip boş. Ama kim aldı? Tolga’nın yüzüğü, kırmızı ipli anahtar, kapı. Biri bunu görmüş mü? Gözüyle?” Ece’ye bakıyor. Hülya Hanım’a bakıyor.'],
      [N, 'Kaan. Çatı kapısının aralığından. Kırmızı ipli anahtar, gümüş yüzük, tık. “Kız uyuyor, hiçbir şey duymaz.” Kaan gördü. Ama Kaan on yedi yaşında. Bir arabulucunun masasında bir kayıp ilanındaki çocuk.'],
      ['hulya', 'Oğlumu bu işe sokmak istemiyorum. Bir ay sakladınız onu. Şimdi bir masaya oturtup bir adamın karşısında konuşturacaksınız. Ben annesiyim. Ben izin verirsem olur. Vermezsem olmaz.'],
      [N, 'Kaan kedinin başını okşamayı bırakıyor. Annesine bakıyor. Bir ay sonra annesinin “ben izin verirsem” demesi. Bir ay önce babası telefonunu almıştı. Şimdi annesi izin vermekten bahsediyor. Fark büyük. Kaan bunu biliyor.'],
      [N, 'Leyla başını sallıyor. “Haklısınız” diyor. “Tanıklık zorunlu değil. Bir arabulucu masasında, bir veli izniyle, yazılı bir beyan da olur. Kaan gelmek zorunda değil. Ama bir şey söylemesi her şeyi değiştirir.”'],
      [N, 'Kedi Kaan’ın kucağından kalkıyor, dosyaların üstüne geçiyor, Leyla’nın kucağına. Leyla kediyi okşuyor, sana bakıyor. Strateji. Pazartesi masada ne söyleyeceksiniz? Her şeyi mi, bir uzlaşmayı mı, yoksa önce Tolga’yı mı konuşturacaksınız?']],
      ipucu: 'Her şeyi masaya koymak güçlüdür ama karşı tarafı köşeye sıkıştırır. Uzlaşma önermek bir kapı açık bırakır. Önce onu konuşturmak ise kendi tuzağına düşürür.',
      choices: [
        { t: '“Her şeyi masaya koyalım. Hepsini. Baştan.”', to: 'i4', set: 'strateji_hepsi' },
        { t: '“Bir uzlaşma önerelim: TÜFE artışı, zarfın iadesi, Tolga’nın vekâletten çekilmesi.”', to: 'i4', set: 'strateji_uzlas', guven: { nevzat: +1 } },
        { t: '“Önce Tolga konuşsun. Kendi hikâyesini anlatsın. Sonra biz.”', to: 'i4', set: 'strateji_tuzak' }] },

    i4: { set: 'ev', mood: G, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Leyla gülümsüyor. “Kartları açık oynamak” diyor. “Bazen en iyi blöf hiç blöf yapmamaktır. Tolga sizi çocuk sanıyor. Bir dosya görünce büyüdüğünüzü anlar.”', 'strateji_hepsi'],
      [N, 'Leyla başını sallıyor, bir kâğıda yazıyor. “Arabulucular uzlaşma sever” diyor. “Teklifi ilk yapan masayı yönetir. Ama Tolga’nın bunu kabul etmesi için önce elinde bir şey kalmadığını görmesi lazım.”', 'strateji_uzlas'],
      [N, 'Leyla gözlüğünü kafasının üstüne kaldırıyor. “Klasik” diyor. “Bırak anlatsın. Yalan söyleyen biri konuştukça kendi ayakkabısının izini bırakır. Sonra biz iz fotoğrafını koyarız masaya.”', 'strateji_tuzak'],
      [N, 'Leyla gidiyor. Kedi gitmek istemiyor; Kaan’ın kucağından zor ayrılıyor. Leyla kapıda Hülya Hanım’la el sıkışıyor. İki kadın, bir avukat ve bir öğretmen olacakken olmamış biri. “Pazartesi” diyor Leyla. “Siz de gelin. Kefil olarak. Bir anne olarak.”'],
      [N, 'Akşamüstü. Ev. Kaan balkonda, sardunyaların yanında oturuyor; kucağında Umut’un ona verdiği eski kayıt cihazı. Martıları kaydetmiyor. Sardunyaların yapraklarını rüzgârda kaydediyor. Hışırtı.'],
      [N, 'Hülya Hanım balkon kapısında duruyor. Oğluna bakıyor. Sonra sana. “Sen sor” diyor. “Ben sorarsam evet der. Bana hayır demeyi hiç öğrenmedi. Sen sorarsan doğrusunu söyler.”'],
      [N, 'Balkona çıkıyorsun. Kaan kayıt cihazını kapatmıyor; kırmızı ışık yanmaya devam ediyor. Yanına oturuyorsun. Sardunyaların kokusu. Aşağıda bakkal, karşıda ütücü teyzenin penceresi.'],
      [N, 'Kaan’ın kucağında kayıt cihazı. Sardunyaların hışırtısı. Bir yapraktan bir yaprağa rüzgâr. “Melahat teyze bunları duymuş mudur?” diye soruyor. “Her sabah. Otuz bir yıl.” Bir cevap beklemiyor.'],
      [N, 'Kaan’a merdivende “İnanıyorum” demiştin. Kanıttan önce. Kaan bunu unutmadı. Sana bakarken bunu hatırladığını görüyorsun. Bir borç gibi değil. Bir hediye gibi.', 'kaan_inan'],
      [N, 'Ona soruyorsun. Arabulucu. Pazartesi. Bir masa. Tolga. Kırmızı ip, yüzük, “Kız uyuyor.” Kaan kayıt cihazına bakıyor. Kırmızı ışık. Bir süre bir şey söylemiyor.'],
      ['kaan', 'Bir ay saklandım. Çatıda. Kimse beni görmesin diye. Şimdi beni görsünler mi istiyorsunuz? O adamın karşısında? O adam beni kapının eşiğinde fotoğrafladı. Yüzümü bir ilan gibi gönderdi.'],
      ['kaan', 'Ama ben onu gördüm. O beni görmeden önce. Çatı kapısının aralığından. Yüzüğü kapıya çarptı. Tık. Ben bunu söylemezsem kim söyler? Saniye teyze görmedi. Umut abi duydu. Ben gördüm.'],
      [N, 'Kaan’ın sesi bir an kırılıyor. Sonra devam ediyor. “Ben o gün nefesimi tuttum. Bir dakika. İki. Ablam içeride uyuyordu. Ben yukarıdaydım. Hiçbir şey yapamadım. Yapamamak. Bunu kimse bilmiyor.”'],
      [N, 'Kaan kayıt cihazını kapatıyor. Kırmızı ışık sönüyor. Annesine bakıyor; balkon kapısında. Hülya Hanım bir şey söylemiyor. Ama başını bir kez sallıyor. Bir izin. Bir öğretmenin “devam et”i.'],
      [N, 'Leyla üç yol saymıştı. Kaan masaya gelir, konuşur. Ya da yazılı bir beyan; annesinin imzasıyla, Kaan’ın kendi el yazısıyla. Ya da hiçbir şey. Kaan bu işin dışında kalır; bir çocuk olarak.']],
      ipucu: 'Bir çocuğun tanıklığı bir masada her şeyi değiştirebilir. Bir kâğıt onu masadan uzak tutar ama sesini taşır. Onu dışarıda tutmak ise onu korur, dosyayı zayıflatır.',
      choices: [
        { t: '“Kaan, kendi el yazınla yaz. Ne gördüysen. Annen imzalasın.”', to: 'i5', set: 'kaan_tanik', delil: 'tanik', guven: { kaan: +1 } },
        { t: '“Kayıt cihazını aç. Ne gördüysen anlat. Senin sesin.”', to: 'i5', set: 'kaan_ses', delil: 'tanik', guven: { kaan: +1 }, toast: 'Kırmızı ışık yeniden yandı.' },
        { t: '“Hayır. Sen bu işin dışında kal. Biz hallederiz.”', to: 'i5', set: 'kaan_disari', guven: { kaan: -1 } }] },

    i5: { set: 'kafe', mood: G, on: ['ege'], lines: [
      [N, 'Kaan bir kâğıt alıyor. Büyük, yuvarlak, eğri harflerle yazıyor. Uzun. Bir yerde duruyor, siliyor, yeniden yazıyor. Sonunda kâğıdı annesine uzatıyor. Hülya Hanım okuyor. Kırmızı kalemle bir virgül düzeltiyor. Sonra imzalıyor.', 'kaan_tanik'],
      [N, 'Kırmızı ışık yanıyor. Kaan konuşuyor. Sesi titremiyor. Tarih, saat, kapı aralığı, kırmızı ip, gümüş yüzük, tık, “Kız uyuyor, hiçbir şey duymaz.” Sonra bir şey daha: “Bu adam ablamın kapı koluna dokundu. Ben gördüm.”', 'kaan_ses'],
      [N, 'Kaan başını sallıyor. Bir şey söylemiyor. Kayıt cihazını yeniden açıyor; sardunyaların hışırtısını kaydetmeye devam ediyor. Hülya Hanım balkon kapısından çekiliyor. Bir şey anlamış gibi. Rahatlamış gibi değil.', 'kaan_disari'],
      [N, 'Yeldeğirmeni’nden Moda’ya yürüyorsun. Akşam iniyor. Duvar resmindeki kadının gözleri kapalı. Balina gökyüzünde. “Burada da biri yaşıyor.” Bir ay önce bu cümleye gülümsemiştin. Şimdi o cümle senin adresin gibi.'],
      [N, 'Gece Fırını’nın önünden geçerken Cemal Abi kepengi kaldırıyor. Seni görünce bir somun uzatıyor. “Yarın büyük gün” diyor. Nereden biliyor? Kadıköy’de herkes her şeyi bilir. “Ekmek reddedilmez.”'],
      [N, 'Akşam altı. Fincan. Sevim Abla kapanışa hazırlanıyor. Ege tezgâhta. Laptop açık, kulaklık boynunda. Yarın jüri. Saat ikide. Arabuluculuktan dört saat sonra. Ege bunu sana bir haftadır söylüyor.'],
      [N, 'Lale Apartmanı’nın sesleri. Kırk iki basamak, bir terzi makinesi, bir buzdolabı, bir duvar. Ege projeyi neredeyse bitirmiş. Laptopta bir harita; her daire bir renk. Altı numara turuncu. “Senin renk” diyor.', 'proje_ev'],
      [N, 'Ege’nin projesi “Kadıköy’ün sesleri.” Tek başına yaptı. Ama dün gece çatıda çizdiği bir şey projenin son sayfasında: bir pencere, bir battaniye, bir insan. “Asıl harita.”', 'ege_ret'],
      [N, 'Kafede başka kimse yok. Sevim Abla kapıya “Kapalı” yazmış ama kilitlememiş. Dede, kahve makinesi, son bir hırıltıyla soğuyor. Ege makinenin üstüne elini koyuyor. “Dede de jüriye gelsin isterdim” diyor. “Bu projenin ilk sesi onun.”'],
      [N, 'Ege laptopu kapatıyor. Tezgâhın üstüne iki fincan koyuyor. Süt köpürtüyor. Uzun süre. Çok dikkatli. Sevim Abla mutfaktan başını uzatıyor, bakıyor, bir şey söylemeden geri giriyor.'],
      [N, 'Ege fincanı önüne koyuyor. Köpüğün üstünde bir kalp. Gerçekten bir kalp. Patates değil. İki yarısı eşit, ucu sivri. Ege fincana bakıyor, sonra sana. “İlk kalbim” diyor. “Dört yıl sürdü.”'],
      [N, 'Ege kalbe bakarken sesi yumuşuyor. “Sevim Abla bana bir hafta gece kalıp çalıştırdı” diyor. “Her gün yüz fincan. Doksan dokuzu patates. Yüzüncüsü bu.” Fincanı biraz daha sana doğru itiyor.'],
      ['ege', 'Babamı aradım bu sabah. Dedim ki gelmiyorum. Dükkânın köşesine masa koymayın. Kızdı. Sonra sustu. Sonra “Ne var orada?” dedi. Ben de söyledim. “Bir proje” dedim. Yalan söyledim. Proje değil.'],
      ['ege', 'Sen varsın orada. İlk günden beri. Sen kahve yaparken ben latteye patates çiziyordum. Sen düzenliydin, ben dağınıktım. Bir ortak lazımdı bana. Sonra ortaktan fazlası lazım oldu. Bunu söylemem lazımdı. Arabulucudan önce. Bir masaya oturmadan önce.'],
      [N, 'Ege bunu söylerken sana bakmıyor. Fincana bakıyor. Kalbe. Bir şeyin dağılmasını izliyor; bir şeyin dağılmadan önce söylenmesi gerekiyormuş gibi. Sonra başını kaldırıyor. Gözleri, bir şey istediğinde büyüyen o gözler.'],
      [N, 'Ege’nin elleri tezgâhın üstünde. Bir parmak ötede. Umut’un korkuluktaki eli gibi, ama değil; Ege’nin elleri kahve ve kurşun kalem kokuyor. Köpükteki kalp yavaşça dağılıyor. Ege onu izliyor.']],
      ipucu: 'Bir itirafa cevap vermek bir kapıyı açar ya da kapatır. Beklemesini istemek dürüsttür ama bir kalbi askıda bırakır.',
      choices: [
        { t: 'Elini onun elinin üstüne koy. “Ben de.”', to: 'i6', set: 'ege_ask', guven: { ege: +2 }, toast: 'Ege kalbin dağılmasına izin verdi.' },
        { t: '“Pazartesiden sonra konuşalım mı? Kafam şimdi çok dolu.”', to: 'i6', set: 'ege_bekle' },
        { t: '“Ege, sen benim en iyi ortağımsın. Bunu bozmak istemiyorum.”', to: 'i6', set: 'ege_dost', guven: { ege: -1 } }] },

    i6: { set: 'apartman', mood: 'gece', on: ['umut'], lines: [
      [N, 'Elini onun elinin üstüne koyuyorsun. Ege kıpırdamıyor. Sonra elini çeviriyor, avucu yukarı. Parmakların birbirine geçiyor. Sevim Abla mutfakta bir tavayı düşürüyor. İkiniz de gülüyorsunuz. Elini bırakmıyor.', 'ege_ask'],
      [N, 'Ege başını sallıyor. “Pazartesi” diyor. “Tamam. Pazartesi. Ben pazartesiye kadar latte sanatı çalışırım. İkinci kalp için.” Gülüyor. Ama fincanı kaldırırken eli biraz titriyor.', 'ege_bekle'],
      [N, 'Ege bir an hiçbir şey söylemiyor. Sonra gülümsüyor. Gerçekten. “Ortak” diyor. “En iyi ortak. Tamam. Bunu da çizerim.” Kalbi kaşıkla karıştırıyor. Köpük kayboluyor. Ama Ege seni kapıya kadar geçiriyor, her zaman olduğu gibi.', 'ege_dost'],
      [N, 'Fincan’dan çıkıyorsun. Moda’dan Yeldeğirmeni’ne yirmi dakika. İlk gün yürüdüğün yol. Sokak lambaları; biri yanıyor, biri yanmıyor, biri yanıp sönüyor. Hepsi aynı yerde. Değişen sensin.'],
      [N, 'Gece dokuz. Lale Apartmanı. Üçüncü katın sahanlığı. İki kapı karşı karşıya; beş ve altı. Aralarında saksı. İki dondurma çubuğu. Ve topraktan çıkmış, minicik, iki yapraklı bir yeşillik. Fesleğen. Annenin tohumları.'],
      [N, 'Fesleğenin yanındaki iki dondurma çubuğu. “Lütfen koparmayın. Bu bir deney.” “Ben de koparmadım.” Biri üçüncü bir çubuk eklemiş. Annenin yazısıyla: “Sulayın.” Annen gitmeden önce eklemiş olmalı. Sessizce.'],
      [N, 'Umut kapısının önünde, saksının yanında çömelmiş. Elinde bir su bardağı. Fesleğene su veriyor; damla damla. Seni görünce bardağı bırakıyor. “Bak” diyor. “Biri koparmadı. Deney başarılı.”'],
      [N, 'Merdivenin aşağısında Saniye Teyze’nin kapısı aralık. Bir makine sesi; gece yarısına kadar dikecek bir perde. Paşa sahanlığa çıkmış, fesleğenin saksısını kokluyor. Umut kediye bir parmak sallıyor. Kedi geri çekilmiyor.'],
      [N, 'Umut’un yanında bir kutu. Ayakkabı kutusu. İçinde USB bellekler, her birinin üstünde bir etiket. Duvar_1. Duvar_2. Duvar_3. Duvar_7’ye kadar. Umut kutuyu sana uzatıyor.'],
      ['umut', 'Duvar_1’den sonra kaydı açık bıraktım. Her salı, her perşembe. Sabah on, öğlen on iki. Yedi kayıt. Hepsinde aynı ayak sesi. Tık tık. Aynı sakız. Bir kere aynı cümle: “Kız uyuyor.” Bir kere de bir zarfın yırtılma sesi. Salı. On biri yirmi.'],
      [N, 'Umut bir belleği alıp sana uzatıyor. Duvar_5. “Bunu dinle” diyor. Kulaklığını takıyorsun. Bir mikrofonun arka planı, bir podcast konuğunun sesi. Ve uzakta, duvarın öbür tarafında, bir zarfın yırtılması. Kâğıt. Sonra bir ıslık. Sonra kapı.'],
      [N, 'Bir zarfın yırtılma sesi. Salı. Kira zarfı. Umut bunu bir haftadır biliyormuş. Sana söylememiş. Neden? Umut kutunun kenarına bakıyor. “Montajını yapıyordum” diyor. “Temiz olsun istedim. Bir arabulucunun duyabileceği kadar temiz.”'],
      [N, 'Kutunun dibinde bir şey daha. Bir kupa. “En iyi baba.” Umut kupayı çıkarıp elinde çeviriyor. “Babam ses teknisyeniydi” diyor. “Radyoda. Bana her sesin bir izi olduğunu öğretti. Sonra gitti. Kupası kaldı.”'],
      [N, 'Çatıda bir battaniyenin altında, şehre bakarak, “Bunu ben dinleyeceğim. Bir kere” demişti. Şimdi sahanlıkta, bir kutunun başında, ilk kez bir şey söylemek istiyor ve kaydetmek istemiyor.', 'cati_umut'],
      ['umut', 'Ben bütün gün insanların sesindeki boşlukları silerim. Ama seninle tanıştığımdan beri bir boşluk var, silemiyorum. Duvarın öbür tarafında. Sen yokken. Bunu söylemek için arabulucuyu bekleyemezdim. Bir masaya oturmadan önce. Senin tarafında olduğumu bil.'],
      [N, 'Bir an kupayı sana uzatıyor. “En iyi baba.” Sonra geri çekiyor. Gülüyor. “Pardon. Babamın kupasını ikram ediyorum.” Çatı gecesindeki gibi, ilk sabahki gibi. Ama bu sefer kupayı bırakmıyor; ikinizin arasında tutuyor.'],
      [N, 'Umut’un sesi titremiyor ama alçak. Bir mikrofona konuşur gibi değil; bir kulağa. Kulaklığı boynunda değil. Cebinde. İki kulağı da boş. Fesleğenin iki yaprağı sahanlığın ışığında titriyor.']],
      ipucu: 'Bir sahanlıkta söylenen bir cümle, bir duvarın iki tarafını birleştirebilir. Beklemek dürüsttür. Dostluk ise bazen en uzun dilektir.',
      choices: [
        { t: 'Duvara değil, ona dokun. Elini yanağına koy.', to: 'i7', set: 'umut_ask', guven: { umut: +2 }, toast: 'Merdiven ışığı söndü. Kimse yakmadı.' },
        { t: '“Pazartesiden sonra. Sana bir şey söyleyeceğim. Söz.”', to: 'i7', set: 'umut_bekle' },
        { t: '“Sen benim duvar komşumsun. En iyisi. Bunu kaybetmek istemem.”', to: 'i7', set: 'umut_dost', guven: { umut: -1 } }] },

    i7: { set: 'ev', mood: 'gece', on: ['ece', 'hulya'], lines: [
      [N, 'Elini yanağına koyuyorsun. Umut gözlerini kapatıyor. Merdiven ışığı sönüyor. Karanlıkta bir nefes; senin mi onun mu, ayırt edemiyorsun. Duvar dilinde bir kelime yok bunun için. Gerek de yok.', 'umut_ask'],
      [N, 'Umut başını sallıyor. “Söz” diyor. “Bu evde verilen kaçıncı söz bu?” Sayıyorsunuz. Ece’nin sözü. Kaan’ın sözü. Seninki. Umut gülüyor. Kutuyu sana veriyor. Kapısına giriyor. Duvardan bir tık geliyor. Bir kez.', 'umut_bekle'],
      [N, 'Umut gülümsüyor. Biraz yavaş. “Duvar komşusu” diyor. “En iyisi. Tamam. Bir ödül gibi.” Kutuyu sana uzatıyor. “Bunlar senin. Kayıtlar. Komşuluk hediyesi.” Kapısına giriyor. Duvardan iki tık. Tamam.', 'umut_dost'],
      [N, 'Kendi kapını açıyorsun. Kutu elinde. Duvar_1’den Duvar_7’ye. Kapının arkasında, bir buçuk ay önce kutuların açıldığı koridor. Bir yabancının girip çıktığı koridor. Şimdi senin koridorun.'],
      [N, 'Gece on bir. Mutfak. Ece ve Hülya Hanım masada. Ece’nin önünde iki şey var. Bir zarf, dekanlıktan; Selim getirmiş, “Kayıt yenileme formu.” Ve bir kâğıt, Cemal Abi’den: “Usta hamurcu. Sabah vardiyası şefliği. Maaş artışı.”'],
      [N, 'Masanın üstünde bir de Hülya Hanım’ın mavi defteri. Kapalı. Hülya Hanım onu masaya bırakmış, kızına göstermemiş. Ama orada. Bir annenin yarım kalmış bir dersi, bir kızın iki yolunun yanında.'],
      [N, 'Ece ikisine bakıyor. Hülya Hanım ikisine de bakmıyor. Kızına bakıyor. Elleri çay bardağının etrafında. Bir şey söylememek için bardağı tutuyor.'],
      ['ece', 'Selim dedi ki bir dönem kaldı. Bir dönem ve staj. Bir yıl. Sonra doktor olurum. Gerçekten. Annemin dediği gibi değil, kendi istediğim gibi. Belki acil. Belki aile hekimi. Ameliyathane değil.'],
      ['ece', 'Cemal Abi de dedi ki fırın benim olabilir bir gün. Kendisinin çocuğu yok. Perşembeleri Arka Oda. Gündüz uyurum, gece yoğururum. Ellerim titremez. Ben burada iyiyim. Burada iyi olduğumu ilk kez söylüyorum.'],
      [N, 'Hülya Hanım hâlâ bir şey söylemiyor. Hastane bahçesinde söylemişti: “Ben artık o kapıyı ona göstermeyeceğim. Kendisi bulursa bulsun.” Sözünü tutuyor. Zor tutuyor; bardağı sıkıyor.'],
      [N, 'Kaan kanepeden kalkıp mutfağın kapısına geliyor. Bir şey söylemiyor. Ablasının iki kâğıdına bakıyor. Sonra kendi cebinden bir kâğıt çıkarıyor; gitaristin numarası. “Kahon” diyor. “Perşembe.” Kâğıdı ablasının kâğıtlarının yanına koyuyor.'],
      [N, 'Ece sana bakıyor. Bir buçuk ay önce sana bir liste yazmıştı. Kural 1, Kural 2. Şimdi bir karar listesi var önünde ve sana bakıyor. Ev arkadaşına. Bir yabancıya, bir buçuk ay önce.'],
      [N, 'Mutfağın penceresinden sokak lambası giriyor. Yanıp sönüyor. Ece’nin yüzü bir aydınlık, bir karanlık. İki kâğıt, iki yüz. Hülya Hanım lambaya bakıyor. “Bunu belediyeye söylemediniz mi?” diyor. Kimse söylememiş. Bir buçuk aydır.'],
      ['ece', 'Sen ne dersin? Sana soruyorum çünkü sen beni hiç doktor olarak tanımadın. Ne fırıncı olarak. Sen beni ev arkadaşı olarak tanıdın. Bir menemen, bir çay, bir çatı. Sen ne görüyorsun?']],
      ipucu: 'Bir arkadaşa bir yol göstermek ona destek olmaktır, ama yükünü de taşımaktır. Kararı ona geri vermek ise belki en zor destektir.',
      choices: [
        { t: '“Fakülteye dön. Bir dönem. Bu sefer kendin için.”', to: 'i8', set: 'ece_fakulte', guven: { ece: +1 } },
        { t: '“Fırında kal. Şarkını söyle. Ellerin titremiyor orada.”', to: 'i8', set: 'ece_firin', guven: { ece: +1 } },
        { t: '“Ben ne görürsem göreyim, sen ne görüyorsun? O önemli.”', to: 'i8', set: 'ece_karar', guven: { ece: +1 } }] },

    i8: { set: 'apartman', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Ece dekanlık zarfına bakıyor. Uzun. Sonra Cemal Abi’nin kâğıdına. Sonra zarfı açıyor. Formu çıkarıyor. Bir kalem. Adını yazıyor. Durmuyor. Hülya Hanım bardağı bırakıyor. Elini ağzına götürüyor. Ağlamıyor.', 'ece_fakulte'],
      [N, 'Ece Cemal Abi’nin kâğıdını alıyor. Katlıyor. Hırkasının cebine koyuyor. Dekanlık zarfını açmadan masanın kenarına itiyor. Hülya Hanım zarfa bakıyor. Sonra kızına. “Sabah vardiyası” diyor. “Gündüz uyanık olacaksın. Seni görebileceğim.”', 'ece_firin'],
      [N, 'Ece bir süre bir şey söylemiyor. Sonra iki kâğıdı da alıp buzdolabının kapağına yapıştırıyor. Yan yana. Kuralların, yıldızın, ilaç saatlerinin yanına. “Ben” diyor. “Ben ikisini de görüyorum. Bir süre ikisini de göreceğim.”', 'ece_karar'],
      [N, 'Hülya Hanım kalkıp çaydanlığa su koyuyor. Bir kez daha. Bu evde her kararın ardından bir çay demleniyor. Bunu kim başlattı? İlk sabah, sen, iki bardak, yaldızlı. Ece hatırlıyor. Sana bakıyor.'],
      [N, 'Gece yarısı. Kapı çalıyor. Zil değil; tıklatma. Üç kez. Umut değil; Umut duvara vurur. Kapı deliğinden bakıyorsun. Sahanlıkta Tolga. Takım değil; kot, bir mont. Ayakkabılar yine makosen.'],
      [N, 'Kaan kanepede doğruluyor. Kapı deliğinden bakmasına gerek yok; ayakkabı sesini tanıyor. Ablasına bakıyor. Ece mutfaktan çıkmıyor. Hülya Hanım çıkmak istiyor; Ece onu kolundan tutuyor. “Bırak” diyor. “Bu sefer ev arkadaşım açsın.”'],
      [N, 'Kapının arkasında, kendi koridorunda, bir an duruyorsun. Elini kilide koyuyorsun. Bir buçuk ay önce bu kilidi ilk kez çevirdin. Bir kez. Sonra Ece’den öğrendin; iki kez. Şimdi bir zincir de var.'],
      [N, 'Kapıyı açıyorsun. Zinciri takarak. Tolga zincire bakıyor, gülümsüyor; bu sefer gülümsemesi geniş değil. Yorgun. Elinde bir dosya yok. Yalnızca bir telefon. Ağzında sakız yok.'],
      [N, 'Tolga’nın elinde bir şey daha var, fark ediyorsun. Bir anahtar. Kırmızı bir ip. Ucunda eski, aşınmış dişli bir anahtar. Tolga onu parmaklarının arasında çeviriyor. Bilerek mi gösteriyor, bilmeden mi?'],
      ['tolga', 'Merhaba. Geç oldu, biliyorum. Amcam hastanede. Biliyorsunuz. Konuşmak istedim. Arabulucudan önce. İkimiz. Avukatsız, terzisiz, annesiz. Bir teklif.'],
      ['tolga', 'Ocak, şubat, mart bedava. Kira yok. Nisan’dan sonra yirmi iki bin. Yasal. TÜFE. Yazılı. Bir şartla: pazartesi masaya gelmeyin. Başvuruyu geri çekeyim, siz de bir şey getirmeyin. Ve...'],
      [N, 'Tolga telefonunu gösteriyor. Bir tablo. Gecelik kiralar, doluluk oranı, bir rakam. “Yazın Moda’da gecelik dört bin” diyor. “Ben bu binada iki daire daha alacağım. Sen yönetirsin. Anahtar teslim, temizlik, misafir. Gelirin yüzde on beşi senin.”'],
      [N, 'Tolga’nın gözlerinin altı mor. Bir haftadır uyumamış biri gibi. Amcası hastanede. Borçları. Bir ilanı silinmiş. Bir arabulucunun masası. Bir an Tolga’yı bir insan olarak görüyorsun. Bir an.'],
      [N, 'Yüzde on beş. Kafede bir ayda kazandığının üç katı, belki. Ücretsiz bir kira. Bir iş. Bir koltuk on yedi değil, bir koltuk Kadıköy’de. Tolga’nın gözleri yorgun ama hesapları yorgun değil.'],
      [N, 'Kırmızı ipli anahtar hâlâ Tolga’nın parmaklarında. Teklifini anlatırken bir kez bile bırakmıyor. Bir tespih gibi. Bir koz gibi. Ya da yalnızca bir sinir alışkanlığı.'],
      ['tolga', 'Ece Hanım ve kardeşi gider. Annesi götürür zaten. Sen kalırsın. Bu ev senin olur, yani benim, yani senin. Sardunyaları da kaldırmayız. Söz. Amcam üzülmesin. Ne dersin?'],
      [N, 'Telefonun cebinde. Ses kaydı tuşu bir dokunuş uzakta. Arkanda mutfakta Ece ile Hülya Hanım’ın sesleri; alçak. Duvarın öbür tarafında Umut. Ve Tolga’nın elinde, bir telefonun ekranında, bir hayat.']],
      ipucu: 'Bir kapıyı kapatmak net bir cevaptır. Düşüneceğini söylemek bir kapıyı aralık bırakır; bazen yanlış kişiye. Kaydetmek ise sessizce bir delil daha toplamaktır.',
      choices: [
        { t: 'Kapıyı kapat. Bir şey söyleme.', to: 'i9', set: 'teklif_ret' },
        { t: '“Düşüneceğim.”', to: 'i9', set: 'teklif_dusun', toast: 'Tolga zincirin arasından bir kartvizit uzattı.' },
        { t: 'Cebindeki telefonda kaydı aç. “Bir daha anlatır mısın? Yüzde kaç demiştin?”', to: 'i9', set: 'teklif_kayit' }] },

    i9: { set: 'ev', mood: 'gece', son: true, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Kapıyı kapatıyorsun. Zincir hâlâ takılı. Kapının öbür tarafında Tolga bir süre duruyor; sessizlikten anlıyorsun. Sonra makosenler. Tık tık. Otuz dokuzuncu basamak gıcırdıyor. Tolga bilmiyor.', 'teklif_ret'],
      [N, '“Düşüneceğim.” Tolga gülümsüyor. Zincirin arasından bir kartvizit uzatıyor. “Pazartesi sabah dokuza kadar” diyor. Kartviziti alıyorsun. Bir anahtar, bir ev, bir yukarı ok. Kapıyı kapatıyorsun. Kartvizit avucunda sıcak.', 'teklif_dusun'],
      [N, 'Kayıt kırmızı. Tolga bir daha anlatıyor; yavaşça, gururla. Yüzde on beş. İki daire. Bedava üç ay. “Ece Hanım gider.” Kayıt her kelimeyi alıyor. Tolga bitirince sen “Teşekkürler” diyorsun ve kapıyı kapatıyorsun. Kayıt hâlâ açık.', 'teklif_kayit'],
      [N, 'Kırmızı ipli anahtar. Kapı kapanırken Tolga’nın elinde. Amcası “Getir” demişti. Getirmedi. Bu gece bile senin kapında, elinde tuttu, getirmedi.'],
      [N, 'Mutfağa dönüyorsun. Hülya Hanım sana bakıyor. Bir şey duymuş. Ne kadarını? Bir annenin duyduğu kadarını. “Kimdi?” Tolga, diyorsun. Hülya Hanım başını sallıyor. Bir şey sormuyor.'],
      [N, 'Kaan kanepede, uyuyor gibi yapıyor. Gözleri açık. Bir şey duymuş. Ama yalnızca sana bakıyor. Sonra gözlerini kapatıyor. Gerçekten uyuyor. Bir aydır ilk kez kanepede, annesinin evinden değil, ablasının evinden.'],
      [N, 'Buzdolabının kapağı. Kurallar. Yıldız. İlaç saatleri. Gülen kavanoz. Üç annenin numarası. Saniye Teyze’nin “sola”sı. Nevzat Bey’in “Saksılar burada kalacak” notu. Ece’nin iki kâğıdı ya da biri.'],
      [N, 'Masanın üstünde Umut’un ayakkabı kutusu. Duvar_1’den Duvar_7’ye. Leyla’nın dosyası, plastik kılıflı. Saniye Teyze’nin defter sayfasının fotoğrafı. Bir kırmızı ip, boş. Bir börek tepsisinin fotoğrafı.'],
      [N, 'Ve Nevzat Bey’in sesi, bir telefonda ya da yalnızca bir notta. “Benim evim, benim kiracılarım.” İki yıllık bir vekâletin sonu, mavi tükenmezle.'],
      [N, 'Kaan’ın el yazısıyla bir sayfa, annesinin kırmızı kalemiyle düzeltilmiş bir virgül ve bir imza. Bir arabulucunun masasına gidecek en tuhaf belge. En dürüstü.', 'kaan_tanik'],
      [N, 'Kaan’ın sesi bir kayıt cihazında. Kırmızı ışık sönmüş. İçinde bir çocuğun gördüğü her şey; tarihli, saatli, titremeden.', 'kaan_ses'],
      [N, 'Burak’ın mülakatı öğleden sonra ikide oldu. Bir ekran, bir banka, bir kravat. Akşam Burak mesaj attı: “Teklif var. Pazartesiye kadar cevap. Teyzem çok sevindi. Sen?”', 'izmir_online'],
      [N, 'Saat bir. Ece kalkıyor, bonesini alıyor. İşe gidiyor; son gece vardiyası belki, belki değil. Kapıda duruyor. Dönüp bakıyor. “Pazartesi” diyor. “Saat on. Ben de geleceğim. Fırından doğruca. Unlu.”'],
      [N, 'Hülya Hanım kızını kapıya kadar geçiriyor. Ece’nin bonesini düzeltiyor, eğri durmuyor ama düzeltiyor. Ece izin veriyor. Hülya Hanım “Unlu gel” diyor. “Pazartesi. Unlu gel. Gurur duyarım.”'],
      [N, 'Merdivende Ece’nin adımları. Hızlı, hep hızlı. Otuz dokuzuncu basamağa basmadan. Saniye Teyze’nin defterinde bir satır daha. Belki son satırlardan biri. Ya da ilklerden biri.'],
      [N, 'Kapı kapanıyor. İki kez kilit. Duvardan bir ses; Umut, tık. Bir kez. Telefonda Ege’den bir çizim: bir masa, etrafında bir sürü insan, ortada bir kalp. Altında: “Pazartesi. Ben de oradayım. Jüriye dört saat var.”'],
      [N, 'Telefonun ekranında arabulucunun davet yazısı. 12 Aralık, saat 10.00, Kadıköy Adliyesi’nin yanında, Arabuluculuk Bürosu, oda 4. Taraflar: Nevzat Ersoy, vekili Tolga Ersoy. Ve iki kiracı. Ve bir kefil.'],
      [N, 'Kartvizit ya da bir kayıt ya da yalnızca kapalı bir kapı. Tolga’nın teklifinden geriye ne kaldıysa masanın üstünde, delillerin yanında duruyor. Bir koz mu, bir tuzak mı? Pazartesi belli olacak.'],
      [N, 'Kaan’ın nefesi. Hülya Hanım’ın çay bardağının şıngırtısı.'],
      [N, 'Telefonuna annenden bir mesaj. Gece biri. “Uyudun mu? Yarın değil, pazartesi büyük gün. Biliyorum. Saniye Hanım söyledi. Benim aklım sende. Babanın da.” Altında bir fotoğraf: senin odan, mavi. Boş.'],
      [N, 'Işığı kapatıyorsun. Karanlıkta evin sesleri. Buzdolabının uğultusu. Kombinin tıkırtısı. Bir çocuğun nefesi. Bir sardunyanın rüzgârda hışırtısı. Kırk iki basamağın en üstünde, Lale Apartmanı’nın altı numarası, son gecesini yaşıyor olabilir.']],
      gelecek: 'Pazartesi sabah onda arabulucunun masasında Tolga yalnız değil: yanında bir avukat ve masanın üstünde senin adınla bir dosya. İlk cümlesi “Kiracı, kira zarfını kendisi kaybetmiş ve ev sahibini suçlamaktadır.” Sonra kapı açılıyor ve içeri tekerlekli bir sandalye giriyor.' }
  }
};
