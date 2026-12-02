import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 9: "Dolaptaki İmza"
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
    i0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 9 · Dolaptaki İmza', on: ['ece', 'hulya'], lines: [
      [N, 'Cuma sabahı yedi buçuk ve telefonunda iki mesaj yan yana duruyor. Annenden: “Otobüs dokuzda. Koltuk on yedi. Burak ikide bekliyor.” Bir saat önce Nevzat Bey’in kızından: “Babam uyandı. Sizi istiyor.”'],
      [N, 'Çatıdan gece birde indin ve hiç uyumadın. Mutfakta sabahlığıyla Hülya Hanım çay demliyor, Ece fırından unlu ve yeşil hırkalı gelmiş, Kaan kanepede ağzı açık uyuyor; bir ev, bir cuma sabahı, tam kadro.'],
      [N, 'Annenin verdiği bilet çantanda, katlanmamış: cuma, sabah dokuz, Harem. Annen biletleri asla katlamaz, katlanırsa geçersiz olur sanır; bu inancı hiçbir otogar görevlisi bugüne kadar düzeltmeye cesaret edemedi.', 'izmir_evet'],
      [N, 'Annene gitmeyeceğini söylemiştin, ama annen bileti yine de almış ve kendi çantasında saklıyor. Sabah mesajı da yine gelmiş; annenin vazgeçmesi, bir mesaj daha atmasıdır.', 'izmir_hayir'],
      [N, 'Annene perşembe akşamı cevap vereceğini söylemiştin, ama perşembe akşamı bir hastane telefonuyla geçti ve cevap vermedin. Annen bekledi ve sabah yeniden yazdı.', 'izmir_belki'],
      [N, 'Annene küçük bir kalpli bir kâğıtla on bin borçlandın, her ay bin. İzmir’deki bir banka maaşıyla bu borç bir ayda kapanır, Kadıköy’deki bir kafe maaşıyla on ayda; matematik bazen çok acımasız.', 'anne_borc'],
      [N, 'Annenin on binini almıştın, Nevzat Bey’in hiç almadığı kira için. Para hâlâ masanın çekmecesinde, Nevzat Bey hastanede ve kira kimseye ödenmedi.', 'anne_para_al'],
      [N, 'Çatıda Umut’la bir battaniyenin altında şehre bakarak bir gece geçirdin; “Bunu ben dinleyeceğim, bir kere” demişti. Sonra o telefon geldi ve Umut sabah sekizde seni hastaneye götürmek için kapıda olacak.', 'cati_umut'],
      [N, 'Çatıda Ege’yle bir gece, bir defter ve bir gofret. Ege gece üçte bisikletiyle gitti ama defter sende kaldı; ilk sayfasında pencerenin önündeki sen ve altında “Asıl harita.”', 'cati_ege'],
      [N, 'Çatıda yalnız bir gece geçirdin ve kirişe bir satır yazdın, ne yazdığını hatırlamıyorsun. Sabah inerken bir kez daha baktın ama okumadın; orada kalsın.', 'cati_yalniz'],
      [N, 'Ece bonesini katlayıp açıyor, yeniden katlıyor ve fırından getirdiği ekmekleri tezgâha diziyor. Birini Saniye Teyze’ye, birini Nevzat Bey’e ayırıyor: “Hastaneye götür. Hastane ekmeği ekmek değil.”'],
      [N, 'Hülya Hanım bir şey sormadan sana bir bardak çay uzatıyor ve telefonunun ekranındaki annenin mesajına bakıyor; bir anne, başka bir annenin mesajını okur. “Bilet” diyor, “gidiyor musun?”'],
      [N, 'Hülya Hanım üç gündür bu mutfakta; bardakların yerini öğrendi, çekmecedeki Ev Defteri’nde Melahat Hanım’ın tariflerini okudu. Dün akşam “yalnız yapılmaz” yazısına rağmen irmik helvası yaptı, ama tek başına yemedi, herkese dağıttı.'],
      ['hulya', 'Bir oğlum kaçtı, bir kızım bir buçuk yıl yalan söyledi. İkisi de istemediği bir hayattan kaçıyordu. Sen de bir şeyden mi kaçıyorsun, gidiyorsan? Yoksa bir şeye mi gidiyorsun?'],
      [N, 'Ece tezgâha yaslanmış sana bakıyor ve hiçbir şey söylemiyor, ama bonesini cebinden çıkarıp tezgâha koyuyor. Bu, bir karar verirken yaptığı şey; bir buçuk aydır her sabah görüyorsun.'],
      [N, 'Kaan kanepede bir gözünü açıyor: “Gidecek misin? Giderseniz kim sulayacak?” Sonra gözünü kapatıyor; cevabı beklemiyor, soruyu sormuş olmak ona yetiyor.'],
      [N, 'Otobüs dokuzda, hastane sekiz buçukta; ikisi aynı anda olmaz. Bir de üçüncü yol var: Burak’a yazıp görüntülü bir mülakat istemek, yani İzmir’e gitmeden İzmir’e gitmek.']],
      ipucu: 'Bir mülakatı ekrandan yapmak iki şehri bir an aynı odaya koyar. İptal etmek bir kapıyı kapatır. Ertelemek ise kararı bir gün daha cebinde taşımaktır.',
      choices: [
        { t: 'Burak’a yaz: “Görüntülü yapabilir miyiz? Bugün İstanbul’dan ayrılamam.”', to: 'i1', set: 'izmir_online' },
        { t: 'Annene yaz: “Gelmiyorum anne. Burada kalıyorum.”', to: 'i1', set: 'izmir_iptal', guven: { ece: +1 } },
        { t: 'Bileti cebine koy. “Önce hastane. Sonra bakarım.”', to: 'i1', set: 'izmir_erte' }] },

    i1: { set: 'hastane', mood: G, on: ['nevzat'], lines: [
      [N, 'Burak iki dakikada cevap veriyor: “Tabii. Saat ikide link atarım. Teyzem hiç bilmesin ama, kızar.” Ardından bir gülme emojisi; Burak’ı hiç bu kadar insan görmemiştin.', 'izmir_online'],
      [N, 'Annen beş dakika cevap vermiyor, sonra tek kelime: “Peki.” Bir dakika sonra: “Baban da peki diyor.” Bir dakika sonra: “Ama Burak üzülür.” Bir dakika sonra: “Ben üzülmem. Biraz üzülürüm.”', 'izmir_iptal'],
      [N, 'Bilet cebinde; otobüs dokuzda kalkacak ve koltuk on yedi boş gidecek. Ya da son dakika birisi alacak ve senin koltuğunda başka biri pencereden İzmir yolunu izleyecek.', 'izmir_erte'],
      [N, 'Umut sabah sekizde kapıda; arabası yok, bir taksi çağırıp bekletiyor. Taksiciye “Kozyatağı” diyor, taksici “Köprü trafiği” diye homurdanıyor, Umut “Köprüye gerek yok, bu yaka” diyor ve taksici hafifçe utanıyor.'],
      [N, 'Taksi Kadıköy’den çıkıp Bağdat Caddesi’nin ağaçlarını, sonra yokuşları, sonra yüksek binaları geçiyor. Umut pencereden dışarı bakarken bir ara kulaklığını sana uzatıyor; içinde Kaan’ın vapurda kaydettiği yirmi üç martı var.'],
      [N, 'Kucağında Hülya Hanım’ın dün yaptığı helvadan folyoya sarılı bir kâse var, Nevzat Bey için. Ece’nin ekmeği ve Hülya Hanım’ın helvası; iki kadının iki hediyesi bir taksinin arka koltuğunda yolculuk ediyor.'],
      [N, 'Kozyatağı’nda bir özel hastane, üçüncü kat, kardiyoloji. Koridor parlak ve sessiz, önünüzden geçen hemşirenin terlikleri hiç ses çıkarmıyor; Umut kulaklığını boynuna indirmiş, hastanede bile ses dinliyor.'],
      [N, 'Kapının önünde kırklarında bir kadın duruyor; Nevzat Bey’in burnu, belki Melahat Hanım’ın gözleri. Şule, Nevzat Bey’in kızı. Seni görünce bir an duraksıyor, sonra yorgun bir gülümsemeyle “Sardunya” diyor, “gir, bekliyor.”'],
      [N, 'Ece’nin ekmeği koltuğunun altında, hâlâ ılık; kâğıdından sızan sıcak koku hastanenin dezenfektan kokusunu bir anlığına bastırıyor. Koridordan geçen bir hemşire burnunu kaldırıp gülümsüyor.'],
      [N, 'Oda tek kişilik; pencereden bir otopark, bir ağaç ve uzakta bir minare görünüyor. Nevzat Bey yatakta, göğsünde kablolar, yanında bip bip eden bir monitör, bıyığı dağınık; gözleri açık ve seni görüyor.'],
      ['nevzat', 'Geldin. Gel evladım. Otur. Sardunyalar? Suladın mı? Sabah. Sabah suladın mı?'],
      [N, 'Sabah suladın; saat yedide, kahveni içerken, fincanı korkuluğa koyarak, tıpkı Melahat Hanım gibi. Nevzat Bey bunu duyunca gözlerini kapatıyor ve monitörün bip sesi bir an yavaşlıyor.', 'sardunya'],
      [N, 'Sabah sulamayı bir aydır ilk kez unuttun, ama Kaan sulamış; balkondan çıkarken toprağın nemli olduğunu gördün. Bunu anlatınca Nevzat Bey “Kaan kim?” diye soruyor; “Bir gün tanıştırırım” diyorsun.', '!sardunya'],
      [N, 'Nevzat Bey yatağın yanındaki dolabı gösteriyor; Şule dolaptan bir dosya, bir gözlük kılıfı ve bir tespih çıkarıyor. Dosyayı babasına uzatıyor, Nevzat Bey de sana.'],
      [N, 'Şule babasının yastığını düzeltmeye çalışıyor; Nevzat Bey “Ben düzeltirim” diye itiraz ediyor ama düzeltemiyor, Şule düzeltiyor. Bir kız babasına bakıyor, bir baba kızına bakmamaya çalışıyor; ikisi de aynı şeyi yapıyor.'],
      [N, 'Dosyada noter onaylı bir vekâletname kopyası var, iki yıl önce, Melahat Hanım’ın ölümünden üç ay sonra düzenlenmiş: “Nevzat Ersoy, yeğeni Tolga Ersoy’a, Kadıköy’deki dairesinin kiraya verilmesi, kira bedellerinin tahsili ve her türlü işlem için...”'],
      [N, '“Her türlü işlem.” Leyla’nın sözü aklına geliyor: bazen bütün dosya bir vekâletnamenin tek satırında saklıdır. İşte o satır; kira dahil olduğu belli, satış da dahil mi?'],
      [N, 'Vekâletnamenin altına, aynı kâğıda, mavi tükenmezle el yazısıyla bir not eklenmiş; Nevzat Bey’in yazısı. Titrek ama okunaklı, gümrükte otuz yıl form doldurmuş bir elin yazısı.'],
      [N, '“Bu vekâleti geri alıyorum. Tolga, sen benim evimi benden habersiz ilana koydun. Kiracılarımın evine girdin. Benim evim, benim kiracılarım. Noterde iptal ettireceğim. Nevzat Ersoy.” Tarih: dün.'],
      [N, 'Nevzat Bey notu okurken dudaklarını kıpırdatıyor, kendi yazısını kendi sesine çeviriyor. Bir yerde durup sana bakıyor ve “Benim kiracılarım” diyor bir kez daha; sahiplenir gibi değil, korur gibi.'],
      ['nevzat', 'Dün akşam yazdım. Telefonda bağırdıktan sonra. Sonra göğsüm sıkıştı. Şule beni buraya getirdi. Noter... noter nasıl gelir buraya? Ben bu yataktan kalkamam. Arabulucuya da gidemem. Tolga gider. Benim adıma. Hâlâ benim adıma.']],
      ipucu: 'Bir noteri hastaneye getirmek mümkündür ve bir vekâleti bugün bitirir. Nevzat Bey’i masaya taşımak riskli ama güçlü. Sağlığını önce koymak ise bir adamı korur, bir dosyayı bekletir.',
      choices: [
        { t: '“Noter hastaneye gelebilir. Leyla ayarlar. Bugün iptal ederiz.”', to: 'i2', set: 'noter_hastane', guven: { nevzat: +1 } },
        { t: '“Pazartesi sizi arabulucuya ben götürürüm. Tekerlekli sandalyeyle bile.”', to: 'i2', set: 'nevzat_gel', guven: { nevzat: +1 } },
        { t: '“Önce sağlığınız. Gerisini biz hallederiz.”', to: 'i2', set: 'saglik' }] },

    i2: { set: 'hastane', mood: G, on: ['nevzat'], lines: [
      [N, 'Leyla’yı arıyorsun: “Hastaneye noter mi? Tabii. Ben bir tane bilirim, Moda’da, eski müvekkilim, kaktüsün sahibi. Öğleden sonra üçte orada oluruz.” Nevzat Bey bunu duyunca gözlerini kapatıp rahatlıyor.', 'noter_hastane'],
      [N, 'Nevzat Bey gülünce bıyığı titriyor: “Tekerlekli sandalye. Melahat beni öyle görse güler. Ama gelirim, gelirim. Şule, doktora sor. Pazartesi bir saat izin. Bir arabulucu bir saat sürer mi?”', 'nevzat_gel'],
      [N, 'Şule doktora soruyor; doktor önce kaşlarını kaldırıyor, sonra başını sallıyor: bir saat, bir hemşireyle. Nevzat Bey bunu duyunca monitörün bip sesi heyecandan biraz hızlanıyor; makine bile seviniyor.', 'nevzat_gel'],
      [N, 'Nevzat Bey başını sallıyor: “Haklısın. Melahat de öyle derdi, önce sen. Ben hiç dinlemezdim.” Gözlerini açıyor: “Ama ben artık dinliyorum. Siz halledin, ben buradan dua ederim.”', 'saglik'],
      [N, 'Şule kollarını kavuşturmuş, pencerenin önünden önce babasına, sonra sana bakıyor. Alçak sesle “Tolga” diyor, “kuzenim. Beraber büyüdük. Babası erken öldü, babam ona baba oldu. Sonra Tolga büyüdü ve bir şeye dönüştü.”'],
      ['nevzat', 'Borcu var. Çok. Bir yere para koymuş, bir uygulama, bir dijital para. Batmış. Bana söylemedi. Kozyatağı’na her gelişinde “Amca, vergi” dedi. Ben verdim. Kiranın çoğunu. Yeğenim diye.'],
      [N, 'Nevzat Bey bunu yatakta, göğsünde kablolar ve monitörün bip sesiyle anlatıyor; bir itiraf gibi değil, bir rapor gibi. Gümrük memurunun raporu: “Kaçak eşya tespit edilmiştir. Sahibi: yeğenim.”'],
      [N, 'Şule başını eğiyor: “Ben bilmiyordum. Babamın kirasını iki yıldır Tolga’nın aldığını. Kendi derdimdeydim; Kozyatağı, iki çocuk, bir iş. Babam her pazar iyiyim derdi. Herkes iyiyim der.”'],
      ['nevzat', 'Melahat sağken Tolga her bayram el öperdi. Melahat ona harçlık verirdi. Sonra Melahat gitti. Tolga’nın elleri değişti. El öpen eller, anahtar alan ellere döndü. Ben görmedim. Gözlüğüm yoktu.'],
      [N, 'Şule pencereden dışarı bakıyor: “Tolga dün gece babamı görmeye geldi. Doktor izin vermedi, koridorda yarım saat bekledi, sonra gitti. Hiçbir şey bırakmadı; ne çiçek, ne bir not.”'],
      [N, 'Nevzat Bey duymamış gibi yapıyor, ama monitörün bip sesi bir an hızlanıyor ve kimse bir şey söylemiyor. Bip, bip. Bir yeğen koridorda yarım saat bekledi ve hiçbir şey bırakmadı.'],
      [N, 'Telefonun cebinde; içinde Duvar_1, ilanın ekran görüntüleri, makosen izi ve Saniye Teyze’nin defter sayfası var. Leyla tarih, saat, kim, nasıl demişti; Nevzat Bey’in sözü bunların hiçbiri değil, ama belki hepsinden ağır.'],
      [N, 'Ev Defteri’ni bir kez ona göstermiştin, Melahat Hanım’ın yazısıyla: “Nevzat’a verme, kaybeder.” Nevzat Bey hatırlıyor: “Kaybettim. Anahtarı değil, yeğenimi.”', 'defter_goster'],
      [N, 'Ece’nin ekmeğini komodinin üstüne koyuyorsun ve Nevzat Bey kokluyor: “Fırın ekmeği. Gece Fırını, Melahat’in sevdiği fırın, Yeldeğirmeni’nde. Hâlâ açık mı?” Açık, diyorsun, Ece orada çalışıyor; Nevzat Bey bir şey anlamaya çalışıyor.'],
      [N, 'Helvayı da komodine koyuyorsun; Nevzat Bey folyoyu kaldırıp kokluyor ve gözleri bir an kapanıyor. “Bu Melahat’in tarifi. Kim yaptı?” Bir anne, diyorsun, başka bir anne. Nevzat Bey doktor görmesin diye hızlıca bir kaşık alıyor.'],
      [N, 'Nevzat Bey yorgun gözlerle sana bakıyor; bir şey bekler gibi değil, bir şey vermek ister gibi, ama ne vereceğini bilmiyor. Monitör bip ediyor, Şule su bardağını uzatıyor ve babası içmiyor.']],
      ipucu: 'Bir yaşlı adamın sözünü kaydetmek onu arabulucunun masasına getirir. Ona bir helva sözü vermek onu hayata bağlar. Affı sormak ise bir yarayı açar ama belki iyileştirir.',
      choices: [
        { t: '“Bunu kaydedebilir miyim? Sizin sesinizle, arabulucuya.”', to: 'i3', set: 'ifade_kayit' },
        { t: '“Taburcu olunca size irmik helvası yapacağım. Melahat Hanım’ın tarifiyle. Yalnız yapılmaz.”', to: 'i3', set: 'helva_soz', guven: { nevzat: +1 }, toast: 'Nevzat Bey bıyığını düzeltti. Gözleri doldu.' },
        { t: '“Tolga’yı affedecek misiniz?”', to: 'i3', set: 'af_sor' }] },

    i3: { set: 'ev', mood: G, on: ['ece', 'hulya'], lines: [
      [N, 'Telefonu kaldırıp kayda basıyorsun; Nevzat Bey sanki kamera varmış gibi gözlüğünü takıyor. “Ben Nevzat Ersoy. Lale Apartmanı altı numaranın sahibiyim. Kiracılarımdan memnunum. Tolga benim adıma kimseyi çıkaramaz.” Sonra ekliyor: “Sardunyalar kalacak.”', 'ifade_kayit'],
      [N, 'Nevzat Bey’in gözleri doluyor: “İrmik helvası. Melahat’in tarifi, defterde, son sayfada.” Sonra Şule’ye dönüyor: “Duydun mu? Bana helva yapacaklar, taburcu olayım diye.” Şule gülüyor; uzun zamandır ilk kez, gözlerinden belli.', 'helva_soz'],
      [N, 'Nevzat Bey uzun süre susuyor, sonra “Affetmek” diyor. “Melahat affederdi. Ben gümrükçüyüm, kaçak eşyayı affetmem. Ama yeğenimi... bilmiyorum. Önce anahtarı geri versin, sonra bakarım.”', 'af_sor'],
      [N, 'Öğleden sonra Leyla bu kez kırk iki basamağı bizzat tırmanıp Lale Apartmanı’na geliyor; bir elinde dosya çantası, öbüründe içinde turuncu kedinin homurdandığı bir taşıma çantası. “Yalnız kalamıyor” diyor, “avukat kedisi.”'],
      [N, 'Mutfak masası bir büroya dönüşüyor: dosyalar, kalemler ve çantadan çıkan “Dünyanın en iyi teyzesi” kupası. Hülya Hanım masanın başında, Ece yanında; kedi taşıma çantasından çıkıp doğruca Kaan’ın kucağına yerleşiyor.'],
      [N, 'Leyla önce Nevzat Bey’i soruyor, vekâletname kopyasına ve notun fotoğrafına bakıyor: “Her türlü işlem, tahmin ettiğim gibi.” El yazısı notu okuyup gözlüğünü çıkarıyor: “Bu adam bir şeyi doğru yapmış. Tarih atmış.”'],
      [N, 'Leyla bir kâğıda büyük harflerle “Deliller” yazıyor ve altına tek tek sıralıyor: Duvar_1, merdivendeki koku, makosen izi, boş kırmızı ip, Saniye Teyze’nin defteri, ilan ve börek tepsisi. Her satırın yanına bir tik.'],
      [N, 'Leyla makosen izinin fotoğrafını, topuktaki çentiği yakınlaştırıyor: “Bu ayakkabıyı arabulucuya giyip gelirse işimiz kolaylaşır. Genelde giyerler; insanlar ayakkabılarını değiştirmez.”', 'iz_foto'],
      [N, 'Leyla Umut’un kaydını, Duvar_1’i bir kez daha dinliyor: “Bu kayıt tek başına bir şey kanıtlamaz. Ama ilanla, defterle, bir tanıkla birlikte bir hikâye anlatır. Arabulucu bir hikâye dinler; hâkim değil, arabulucu.”', 'kayit_iste'],
      [N, 'Saniye Teyze gelirim demiş, bir hâkimin karşısında da yazdıklarını okuyacağını söylemişti. Leyla yazıyor: “Tanık: Saniye Erkan, emekli terzi, 2 numara.” Altına küçük bir not: “Gözlüğünü takacak.”', 'saniye_tanik'],
      [N, 'Saniye Teyze defterini merdivende Tolga’nın yüzüne yüksek sesle okumuştu. Leyla bunu duyunca gülüyor: “Prova yapmış yani. İyi. Arabulucunun masası bir merdivenden daha kolaydır.”', 'saniye_oku'],
      [N, 'Leyla ilanın on iki ekran görüntüsünü tarih ve saatleriyle yazdırıp plastik kılıflara koymuş; dördüncü fotoğraf en üstte, börek tepsisi ve zarf. “Bu bizim saatimiz” diyor, “bu tepsi bizim tanığımız.”', 'ilan_kaydet'],
      [N, 'Saniye Teyze kapıyı çalıyor; listeyi merdivenden duymuş olmalı. Elinde defteri, “Ben de buradayım” diyor. Leyla ona bir sandalye çekiyor ve Saniye Teyze defterini delillerin yanına, masaya koyuyor.'],
      [N, 'Leyla Nevzat Bey’in notunun fotoğrafını ve boş kırmızı ipin fotoğrafını listeye yan yana ekliyor. “Bu ikisi birlikte bir hikâye anlatıyor” diyor: “bir amca, bir yeğen, bir anahtar. Masaya koyunca herkes anlar.”'],
      [N, 'Leyla kalemi bırakıyor: “Bir eksik var. Anahtar. Kırmızı ip boş, ama kim aldı? Tolga’nın yüzüğü, kırmızı ipli anahtar, kapı. Bunu biri gözüyle görmüş mü?” Önce Ece’ye, sonra Hülya Hanım’a bakıyor.'],
      [N, 'Kaan. Çatı kapısının aralığından gördüğü kırmızı ipli anahtar, gümüş yüzük, tık, ve “Kız uyuyor, hiçbir şey duymaz.” Kaan gördü; ama Kaan on yedi yaşında, bir arabulucunun masasında bir kayıp ilanındaki çocuk.'],
      ['hulya', 'Oğlumu bu işe sokmak istemiyorum. Bir ay sakladınız onu. Şimdi bir masaya oturtup bir adamın karşısında konuşturacaksınız. Ben annesiyim. Ben izin verirsem olur. Vermezsem olmaz.'],
      [N, 'Kaan kedinin başını okşamayı bırakıp annesine bakıyor. Bir ay önce babası telefonunu almıştı; şimdi annesi “ben izin verirsem” diyor. Aradaki fark büyük ve Kaan bunu biliyor.'],
      [N, 'Leyla başını sallıyor: “Haklısınız. Tanıklık zorunlu değil. Veli izniyle yazılı bir beyan da olur, Kaan gelmek zorunda değil. Ama bir şey söylemesi her şeyi değiştirir.”'],
      [N, 'Kedi Kaan’ın kucağından kalkıp dosyaların üstünden Leyla’nın kucağına geçiyor. Leyla kediyi okşarken sana bakıyor: strateji. Pazartesi masada ne söyleyeceksiniz; her şeyi mi, bir uzlaşmayı mı, yoksa önce Tolga’yı mı konuşturacaksınız?']],
      ipucu: 'Her şeyi masaya koymak güçlüdür ama karşı tarafı köşeye sıkıştırır. Uzlaşma önermek bir kapı açık bırakır. Önce onu konuşturmak ise kendi tuzağına düşürür.',
      choices: [
        { t: '“Her şeyi masaya koyalım. Hepsini. Baştan.”', to: 'i4', set: 'strateji_hepsi' },
        { t: '“Bir uzlaşma önerelim: TÜFE artışı, zarfın iadesi, Tolga’nın vekâletten çekilmesi.”', to: 'i4', set: 'strateji_uzlas', guven: { nevzat: +1 } },
        { t: '“Önce Tolga konuşsun. Kendi hikâyesini anlatsın. Sonra biz.”', to: 'i4', set: 'strateji_tuzak' }] },

    i4: { set: 'ev', mood: G, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Leyla gülümsüyor: “Kartları açık oynamak. Bazen en iyi blöf hiç blöf yapmamaktır. Tolga sizi çocuk sanıyor; bir dosya görünce büyüdüğünüzü anlar.”', 'strateji_hepsi'],
      [N, 'Leyla başını sallayıp bir kâğıda yazıyor: “Arabulucular uzlaşma sever. Teklifi ilk yapan masayı yönetir. Ama Tolga’nın bunu kabul etmesi için önce elinde hiçbir şey kalmadığını görmesi lazım.”', 'strateji_uzlas'],
      [N, 'Leyla gözlüğünü kafasına kaldırıyor: “Klasik. Bırak anlatsın. Yalan söyleyen biri konuştukça kendi ayakkabısının izini bırakır. Sonra biz iz fotoğrafını masaya koyarız.”', 'strateji_tuzak'],
      [N, 'Leyla gidiyor ama kedi gitmek istemiyor, Kaan’ın kucağından zorla ayrılıyor. Leyla kapıda, avukat olan bir kadınla öğretmen olacakken olmamış bir kadın olarak Hülya Hanım’la el sıkışıyor: “Pazartesi siz de gelin. Kefil olarak. Bir anne olarak.”'],
      [N, 'Akşamüstü Kaan balkonda, sardunyaların yanında, kucağında Umut’un ona verdiği eski kayıt cihazıyla oturuyor. Martıları değil, rüzgârda sardunya yapraklarının hışırtısını kaydediyor.'],
      [N, 'Hülya Hanım balkon kapısından oğluna, sonra sana bakıyor. “Sen sor” diyor, “ben sorarsam evet der, bana hayır demeyi hiç öğrenmedi. Sen sorarsan doğrusunu söyler.”'],
      [N, 'Balkona çıkıp yanına oturuyorsun; Kaan kayıt cihazını kapatmıyor, kırmızı ışık yanmaya devam ediyor. Sardunyaların kokusu, aşağıda bakkal, karşıda ütücü teyzenin penceresi.'],
      [N, 'Kaan’ın kucağındaki cihaz sardunyaların hışırtısını, bir yapraktan ötekine geçen rüzgârı kaydediyor. “Melahat teyze bunları duymuş mudur?” diye soruyor, “her sabah, otuz bir yıl.” Cevap beklemiyor.'],
      [N, 'Kaan’a merdivende, kanıttan önce inandığını söylemiştin ve Kaan bunu unutmadı. Sana bakarken hatırladığını görüyorsun; bir borç gibi değil, bir hediye gibi.', 'kaan_inan'],
      [N, 'Ona soruyorsun: arabulucu, pazartesi, bir masa ve Tolga; kırmızı ip, yüzük, “Kız uyuyor.” Kaan kayıt cihazının kırmızı ışığına bakıyor ve bir süre hiçbir şey söylemiyor.'],
      ['kaan', 'Bir ay saklandım. Çatıda. Kimse beni görmesin diye. Şimdi beni görsünler mi istiyorsunuz? O adamın karşısında? O adam beni kapının eşiğinde fotoğrafladı. Yüzümü bir ilan gibi gönderdi.'],
      ['kaan', 'Ama ben onu gördüm. O beni görmeden önce. Çatı kapısının aralığından. Yüzüğü kapıya çarptı. Tık. Ben bunu söylemezsem kim söyler? Saniye teyze görmedi. Umut abi duydu. Ben gördüm.'],
      [N, 'Kaan’ın sesi bir an kırılıyor, sonra devam ediyor: “Ben o gün nefesimi tuttum, bir dakika, iki. Ablam içeride uyuyordu, ben yukarıdaydım ve hiçbir şey yapamadım. Yapamamak. Bunu kimse bilmiyor.”'],
      [N, 'Kaan kayıt cihazını kapatıyor ve kırmızı ışık sönüyor. Balkon kapısındaki annesine bakıyor; Hülya Hanım bir şey söylemiyor ama başını bir kez sallıyor. Bir izin, bir öğretmenin “devam et”i.'],
      [N, 'Leyla üç yol saymıştı: Kaan masaya gelip konuşur; ya da annesinin imzasıyla, kendi el yazısıyla yazılı bir beyan verir; ya da hiçbir şey yapmaz ve bu işin dışında, bir çocuk olarak kalır.']],
      ipucu: 'Bir çocuğun tanıklığı bir masada her şeyi değiştirebilir. Bir kâğıt onu masadan uzak tutar ama sesini taşır. Onu dışarıda tutmak ise onu korur, dosyayı zayıflatır.',
      choices: [
        { t: '“Kaan, kendi el yazınla yaz. Ne gördüysen. Annen imzalasın.”', to: 'i5', set: 'kaan_tanik', delil: 'tanik', guven: { kaan: +1 } },
        { t: '“Kayıt cihazını aç. Ne gördüysen anlat. Senin sesin.”', to: 'i5', set: 'kaan_ses', delil: 'tanik', guven: { kaan: +1 }, toast: 'Kırmızı ışık yeniden yandı.' },
        { t: '“Hayır. Sen bu işin dışında kal. Biz hallederiz.”', to: 'i5', set: 'kaan_disari', guven: { kaan: -1 } }] },

    i5: { set: 'kafe', mood: G, on: ['ege'], lines: [
      [N, 'Kaan bir kâğıt alıp büyük, yuvarlak, eğri harfleriyle uzun uzun yazıyor; bir yerde durup siliyor, yeniden yazıyor. Sonunda kâğıdı annesine uzatıyor; Hülya Hanım okuyup kırmızı kalemle bir virgülü düzeltiyor ve imzalıyor.', 'kaan_tanik'],
      [N, 'Kırmızı ışık yanıyor ve Kaan sesi titremeden konuşuyor: tarih, saat, kapı aralığı, kırmızı ip, gümüş yüzük, tık, “Kız uyuyor, hiçbir şey duymaz.” Sonra bir şey daha: “Bu adam ablamın kapı koluna dokundu. Ben gördüm.”', 'kaan_ses'],
      [N, 'Kaan başını sallıyor ama bir şey söylemiyor; kayıt cihazını yeniden açıp sardunyaların hışırtısını kaydetmeye devam ediyor. Hülya Hanım balkon kapısından çekiliyor, bir şey anlamış gibi, ama rahatlamış gibi değil.', 'kaan_disari'],
      [N, 'Akşam inerken Yeldeğirmeni’nden Moda’ya yürüyorsun: gözleri kapalı kadın, gökyüzündeki balina, “Burada da biri yaşıyor.” Bir ay önce bu cümleye gülümsemiştin, şimdi senin adresin gibi.'],
      [N, 'Gece Fırını’nın önünden geçerken Cemal Abi kepengi kaldırıp sana bir somun uzatıyor: “Yarın büyük gün.” Nereden biliyor? Kadıköy’de herkes her şeyi bilir. “Ekmek reddedilmez.”'],
      [N, 'Akşam altı, Fincan; Sevim Abla kapanışa hazırlanıyor, Ege tezgâhta, laptopu açık, kulaklığı boynunda. Jüri yarın saat ikide, arabuluculuktan dört saat sonra; Ege bunu bir haftadır her fırsatta hatırlatıyor.'],
      [N, 'Lale Apartmanı’nın sesleri: kırk iki basamak, bir terzi makinesi, bir buzdolabı, bir duvar. Ege projeyi neredeyse bitirmiş; laptopta her dairesi ayrı renkte bir harita, altı numara turuncu. “Senin renk” diyor.', 'proje_ev'],
      [N, 'Ege “Kadıköy’ün sesleri” projesini tek başına yaptı. Ama dün gece çatıda çizdiği şey projenin son sayfasında duruyor: bir pencere, bir battaniye, bir insan. “Asıl harita.”', 'ege_ret'],
      [N, 'Kafede başka kimse yok; Sevim Abla kapıya “Kapalı” yazmış ama kilitlememiş. Dede son bir hırıltıyla soğurken Ege elini makinenin üstüne koyuyor: “Dede de jüriye gelsin isterdim. Bu projenin ilk sesi onun.”'],
      [N, 'Ege laptopu kapatıp tezgâha iki fincan koyuyor ve süt köpürtüyor, uzun süre, çok dikkatle. Sevim Abla mutfaktan başını uzatıp bakıyor ve hiçbir şey söylemeden geri giriyor; tarihi bir an yaşanıyor.'],
      [N, 'Ege fincanı önüne koyuyor ve köpüğün üstünde bir kalp var; gerçekten bir kalp, patates değil, iki yarısı eşit, ucu sivri. Ege önce fincana, sonra sana bakıyor: “İlk kalbim. Dört yıl sürdü.”'],
      [N, 'Ege kalbe bakarken sesi yumuşuyor: “Sevim Abla bir hafta beni gece kalıp çalıştırdı. Her gün yüz fincan; doksan dokuzu patates, yüzüncüsü bu.” Fincanı biraz daha sana doğru itiyor.'],
      ['ege', 'Babamı aradım bu sabah. Dedim ki gelmiyorum. Dükkânın köşesine masa koymayın. Kızdı. Sonra sustu. Sonra “Ne var orada?” dedi. Ben de söyledim. “Bir proje” dedim. Yalan söyledim. Proje değil.'],
      ['ege', 'Sen varsın orada. İlk günden beri. Sen kahve yaparken ben latteye patates çiziyordum. Sen düzenliydin, ben dağınıktım. Bir ortak lazımdı bana. Sonra ortaktan fazlası lazım oldu. Bunu söylemem lazımdı. Arabulucudan önce. Bir masaya oturmadan önce.'],
      [N, 'Ege bunu söylerken sana değil, fincana, kalbe bakıyor; bir şey dağılmadan önce söylenmesi gerekiyormuş gibi, dağılmasını izliyor. Sonra başını kaldırıyor ve o gözler, bir şey istediğinde büyüyen gözler, sende.'],
      [N, 'Ege’nin elleri tezgâhın üstünde, bir parmak ötede; Umut’un korkuluktaki eli gibi, ama değil, Ege’nin elleri kahve ve kurşun kalem kokuyor. Köpükteki kalp yavaşça dağılıyor ve Ege onu izliyor.']],
      ipucu: 'Bir itirafa cevap vermek bir kapıyı açar ya da kapatır. Beklemesini istemek dürüsttür ama bir kalbi askıda bırakır.',
      choices: [
        { t: 'Elini onun elinin üstüne koy. “Ben de.”', to: 'i6', set: 'ege_ask', guven: { ege: +2 }, toast: 'Ege kalbin dağılmasına izin verdi.' },
        { t: '“Pazartesiden sonra konuşalım mı? Kafam şimdi çok dolu.”', to: 'i6', set: 'ege_bekle' },
        { t: '“Ege, sen benim en iyi ortağımsın. Bunu bozmak istemiyorum.”', to: 'i6', set: 'ege_dost', guven: { ege: -1 } }] },

    i6: { set: 'apartman', mood: 'gece', on: ['umut'], lines: [
      [N, 'Elini onun elinin üstüne koyuyorsun; Ege önce kıpırdamıyor, sonra elini çevirip avucunu yukarı açıyor ve parmaklarınız birbirine geçiyor. Mutfakta Sevim Abla bir tava düşürüyor, ikiniz birden gülüyorsunuz ve Ege elini bırakmıyor.', 'ege_ask'],
      [N, 'Ege başını sallıyor: “Pazartesi. Tamam, pazartesi. Ben de o zamana kadar latte sanatı çalışırım, ikinci kalp için.” Gülüyor, ama fincanı kaldırırken eli biraz titriyor.', 'ege_bekle'],
      [N, 'Ege bir an susuyor, sonra gerçekten gülümsüyor: “Ortak. En iyi ortak. Tamam, bunu da çizerim.” Kalbi kaşıkla karıştırıyor ve köpük kayboluyor; ama her zaman olduğu gibi seni kapıya kadar geçiriyor.', 'ege_dost'],
      [N, 'Fincan’dan çıkıp ilk gün yürüdüğün yirmi dakikalık yoldan Moda’dan Yeldeğirmeni’ne iniyorsun. Sokak lambaları aynı: biri yanıyor, biri yanmıyor, biri yanıp sönüyor. Hepsi aynı yerde; değişen sensin.'],
      [N, 'Gece dokuzda Lale Apartmanı’nın üçüncü kat sahanlığında beş ve altı karşı karşıya, aralarında saksı ve iki dondurma çubuğu. Topraktan minicik, iki yapraklı bir yeşillik fışkırmış: annenin fesleğeni.'],
      [N, 'Fesleğenin yanında iki dondurma çubuğu var, “Lütfen koparmayın. Bu bir deney.” ve “Ben de koparmadım.” Biri üçüncüsünü eklemiş, annenin yazısıyla: “Sulayın.” Annen gitmeden önce sessizce eklemiş olmalı.'],
      [N, 'Umut kapısının önünde, saksının yanında çömelmiş, elindeki bardaktan fesleğene damla damla su veriyor. Seni görünce bardağı bırakıyor: “Bak. Biri koparmadı. Deney başarılı.”'],
      [N, 'Aşağıda Saniye Teyze’nin kapısı aralık ve gece yarısına kadar dikilecek bir perdenin makine sesi geliyor. Paşa sahanlığa çıkıp fesleğeni kokluyor; Umut kediye parmağını sallıyor, kedi geri çekilmiyor.'],
      [N, 'Umut’un yanında bir ayakkabı kutusu var; içinde Duvar_1’den Duvar_7’ye kadar etiketlenmiş USB bellekler. Kutuyu sana uzatıyor.'],
      ['umut', 'Duvar_1’den sonra kaydı açık bıraktım. Her salı, her perşembe. Sabah on, öğlen on iki. Yedi kayıt. Hepsinde aynı ayak sesi. Tık tık. Aynı sakız. Bir kere aynı cümle: “Kız uyuyor.” Bir kere de bir zarfın yırtılma sesi. Salı. On biri yirmi.'],
      [N, 'Umut bir belleği, Duvar_5’i sana uzatıyor: “Bunu dinle.” Kulaklığı takınca bir podcast konuğunun sesi ve uzakta, duvarın öbür yanında bir zarfın yırtılma sesi geliyor; kâğıt, sonra bir ıslık, sonra kapı.'],
      [N, 'Bir zarfın yırtılma sesi; salı, kira zarfı. Umut bunu bir haftadır biliyormuş ve sana söylememiş; neden? Kutunun kenarına bakıyor: “Montajını yapıyordum. Temiz olsun istedim, bir arabulucunun duyabileceği kadar temiz.”'],
      [N, 'Kutunun dibinde bir şey daha var: “En iyi baba” yazan kupa. Umut onu çıkarıp elinde çeviriyor: “Babam ses teknisyeniydi, radyoda. Bana her sesin bir izi olduğunu öğretti. Sonra gitti, kupası kaldı.”'],
      [N, 'Çatıda bir battaniyenin altında, şehre bakarken “Bunu ben dinleyeceğim, bir kere” demişti. Şimdi sahanlıkta, bir kutunun başında, ilk kez bir şey söylemek istiyor ve kaydetmek istemiyor.', 'cati_umut'],
      ['umut', 'Ben bütün gün insanların sesindeki boşlukları silerim. Ama seninle tanıştığımdan beri bir boşluk var, silemiyorum. Duvarın öbür tarafında. Sen yokken. Bunu söylemek için arabulucuyu bekleyemezdim. Bir masaya oturmadan önce. Senin tarafında olduğumu bil.'],
      [N, 'Kupayı bir an sana uzatıyor, sonra gülerek geri çekiyor: “Pardon. Babamın kupasını ikram ediyorum.” Tıpkı ilk sabahki gibi; ama bu sefer kupayı bırakmıyor, ikinizin arasında tutuyor.'],
      [N, 'Umut’un sesi titremiyor ama alçak; bir mikrofona değil, bir kulağa konuşur gibi. Kulaklığı boynunda değil, cebinde, iki kulağı da boş, ve fesleğenin iki yaprağı sahanlığın ışığında titriyor.']],
      ipucu: 'Bir sahanlıkta söylenen bir cümle, bir duvarın iki tarafını birleştirebilir. Beklemek dürüsttür. Dostluk ise bazen en uzun dilektir.',
      choices: [
        { t: 'Duvara değil, ona dokun. Elini yanağına koy.', to: 'i7', set: 'umut_ask', guven: { umut: +2 }, toast: 'Merdiven ışığı söndü. Kimse yakmadı.' },
        { t: '“Pazartesiden sonra. Sana bir şey söyleyeceğim. Söz.”', to: 'i7', set: 'umut_bekle' },
        { t: '“Sen benim duvar komşumsun. En iyisi. Bunu kaybetmek istemem.”', to: 'i7', set: 'umut_dost', guven: { umut: -1 } }] },

    i7: { set: 'ev', mood: 'gece', on: ['ece', 'hulya'], lines: [
      [N, 'Elini yanağına koyuyorsun ve Umut gözlerini kapatıyor. Merdiven ışığı sönüyor; karanlıkta bir nefes, senin mi onun mu ayırt edemiyorsun. Duvar dilinde bunun için bir kelime yok; gerek de yok.', 'umut_ask'],
      [N, 'Umut başını sallıyor: “Söz. Bu evde verilen kaçıncı söz bu?” Sayıyorsunuz: Ece’nin sözü, Kaan’ın sözü, seninki. Umut gülüp kutuyu sana veriyor ve kapısına giriyor; duvardan tek bir tık geliyor.', 'umut_bekle'],
      [N, 'Umut biraz yavaş gülümsüyor: “Duvar komşusu. En iyisi. Tamam, bir ödül gibi.” Kutuyu uzatıyor: “Bunlar senin. Kayıtlar. Komşuluk hediyesi.” Kapısına giriyor ve duvardan iki tık geliyor; tamam.', 'umut_dost'],
      [N, 'Kendi kapını açıyorsun, kutu elinde, Duvar_1’den Duvar_7’ye. Bir buçuk ay önce kutuların açıldığı, bir yabancının girip çıktığı koridor; şimdi senin koridorun.'],
      [N, 'Gece on birde mutfakta Ece ve Hülya Hanım masada oturuyor ve Ece’nin önünde iki kâğıt var. Biri dekanlıktan, Selim’in getirdiği “Kayıt yenileme formu”; öbürü Cemal Abi’den: “Usta hamurcu. Sabah vardiyası şefliği. Maaş artışı.”'],
      [N, 'Masada Hülya Hanım’ın mavi defteri de kapalı duruyor; Hülya Hanım onu kızına göstermemiş, ama bırakmış. Bir annenin yarım kalmış dersi, bir kızın iki yolunun yanında.'],
      [N, 'Ece iki kâğıda bakıyor, Hülya Hanım ise ikisine de değil, kızına bakıyor. Elleri çay bardağının etrafında; bir şey söylememek için bardağı tutuyor.'],
      ['ece', 'Selim dedi ki bir dönem kaldı. Bir dönem ve staj. Bir yıl. Sonra doktor olurum. Gerçekten. Annemin dediği gibi değil, kendi istediğim gibi. Belki acil. Belki aile hekimi. Ameliyathane değil.'],
      ['ece', 'Cemal Abi de dedi ki fırın benim olabilir bir gün. Kendisinin çocuğu yok. Perşembeleri Arka Oda. Gündüz uyurum, gece yoğururum. Ellerim titremez. Ben burada iyiyim. Burada iyi olduğumu ilk kez söylüyorum.'],
      [N, 'Hülya Hanım hâlâ bir şey söylemiyor; hastane bahçesinde o kapıyı kızına göstermeyeceğini, kendisi bulursa bulsun dediğini hatırlıyor. Sözünü tutuyor, ama zor tutuyor; bardağı sıkıyor.'],
      [N, 'Kaan kanepeden kalkıp mutfak kapısına geliyor ve ablasının iki kâğıdına bakıyor. Sonra kendi cebinden gitaristin numarasını çıkarıyor: “Kahon. Perşembe.” Kâğıdını ablasınınkilerin yanına koyuyor; üçüncü bir seçenek, ritimli.'],
      [N, 'Ece sana bakıyor. Bir buçuk ay önce sana Kural 1, Kural 2 diye bir liste yazmıştı; şimdi önünde bir karar listesi var ve bir buçuk ay önce yabancı olan ev arkadaşına bakıyor.'],
      [N, 'Mutfak penceresinden yanıp sönen sokak lambasının ışığı giriyor ve Ece’nin yüzü bir aydınlanıp bir kararıyor; iki kâğıt, iki yüz. Hülya Hanım lambaya bakıyor: “Bunu belediyeye söylemediniz mi?” Bir buçuk aydır kimse söylememiş.'],
      ['ece', 'Sen ne dersin? Sana soruyorum çünkü sen beni hiç doktor olarak tanımadın. Ne fırıncı olarak. Sen beni ev arkadaşı olarak tanıdın. Bir menemen, bir çay, bir çatı. Sen ne görüyorsun?']],
      ipucu: 'Bir arkadaşa bir yol göstermek ona destek olmaktır, ama yükünü de taşımaktır. Kararı ona geri vermek ise belki en zor destektir.',
      choices: [
        { t: '“Fakülteye dön. Bir dönem. Bu sefer kendin için.”', to: 'i8', set: 'ece_fakulte', guven: { ece: +1 } },
        { t: '“Fırında kal. Şarkını söyle. Ellerin titremiyor orada.”', to: 'i8', set: 'ece_firin', guven: { ece: +1 } },
        { t: '“Ben ne görürsem göreyim, sen ne görüyorsun? O önemli.”', to: 'i8', set: 'ece_karar', guven: { ece: +1 } }] },

    i8: { set: 'apartman', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Ece önce dekanlık zarfına uzun uzun, sonra Cemal Abi’nin kâğıdına bakıyor. Sonra zarfı açıp formu çıkarıyor, bir kalem alıp durmadan adını yazıyor. Hülya Hanım bardağı bırakıp elini ağzına götürüyor; ağlamıyor.', 'ece_fakulte'],
      [N, 'Ece Cemal Abi’nin kâğıdını katlayıp hırkasının cebine koyuyor ve dekanlık zarfını açmadan masanın kenarına itiyor. Hülya Hanım önce zarfa, sonra kızına bakıyor: “Sabah vardiyası. Gündüz uyanık olacaksın. Seni görebileceğim.”', 'ece_firin'],
      [N, 'Ece bir süre susuyor, sonra iki kâğıdı da alıp buzdolabının kapağına, kuralların, yıldızın ve ilaç saatlerinin yanına yan yana yapıştırıyor. “Ben ikisini de görüyorum” diyor, “bir süre ikisini de göreceğim.”', 'ece_karar'],
      [N, 'Hülya Hanım kalkıp çaydanlığa bir kez daha su koyuyor; bu evde her kararın ardından bir çay demleniyor. Bunu kim başlattı? İlk sabah sen, iki yaldızlı bardakla; Ece hatırlıyor ve sana bakıyor.'],
      [N, 'Gece yarısı kapı çalıyor; zille değil, üç kez tıklatarak. Umut olamaz, Umut duvara vurur. Kapı deliğinden bakıyorsun: sahanlıkta Tolga, takım değil kot ve mont giymiş, ama ayağında yine makosenler.'],
      [N, 'Kaan kanepede doğruluyor; kapı deliğine bakmasına gerek yok, ayakkabı sesini tanıyor. Hülya Hanım kalkmak istiyor ama Ece onu kolundan tutuyor: “Bırak. Bu sefer ev arkadaşım açsın.”'],
      [N, 'Kendi koridorunda, kapının arkasında bir an durup elini kilide koyuyorsun. Bir buçuk ay önce bu kilidi ilk kez bir kez çevirmiştin, sonra Ece’den iki kez çevirmeyi öğrendin; şimdi bir de zincir var.'],
      [N, 'Kapıyı zinciri takılı olarak açıyorsun. Tolga zincire bakıp gülümsüyor ama bu sefer gülümsemesi geniş değil, yorgun. Elinde dosya yok, yalnızca bir telefon var; ağzında sakız bile yok.'],
      [N, 'Sonra elindeki bir şeyi daha fark ediyorsun: kırmızı bir ipin ucunda eski, aşınmış dişli bir anahtar. Tolga onu parmaklarının arasında çeviriyor; bilerek mi gösteriyor, bilmeden mi?'],
      ['tolga', 'Merhaba. Geç oldu, biliyorum. Amcam hastanede. Biliyorsunuz. Konuşmak istedim. Arabulucudan önce. İkimiz. Avukatsız, terzisiz, annesiz. Bir teklif.'],
      ['tolga', 'Ocak, şubat, mart bedava. Kira yok. Nisan’dan sonra yirmi iki bin. Yasal. TÜFE. Yazılı. Bir şartla: pazartesi masaya gelmeyin. Başvuruyu geri çekeyim, siz de bir şey getirmeyin. Ve...'],
      [N, 'Tolga telefonunda bir tablo gösteriyor: gecelik kiralar, doluluk oranları, bir rakam. “Yazın Moda’da gecelik dört bin” diyor, “ben bu binada iki daire daha alacağım. Sen yönetirsin; anahtar teslim, temizlik, misafir. Gelirin yüzde on beşi senin.”'],
      [N, 'Tolga’nın gözaltları mor, bir haftadır uyumamış gibi; amcası hastanede, borçları var, ilanı silinmiş ve önünde bir arabulucu masası. Bir an Tolga’yı bir insan olarak görüyorsun, yalnızca bir an.'],
      [N, 'Yüzde on beş; kafede bir ayda kazandığının belki üç katı, bedava bir kira ve bir iş. Koltuk on yedi değil, Kadıköy’de bir koltuk. Tolga’nın gözleri yorgun, ama hesapları hiç yorgun değil.'],
      [N, 'Kırmızı ipli anahtar hâlâ parmaklarında; teklifini anlatırken bir kez bile bırakmıyor. Bir tespih gibi, bir koz gibi, ya da yalnızca bir sinir alışkanlığı.'],
      ['tolga', 'Ece Hanım ve kardeşi gider. Annesi götürür zaten. Sen kalırsın. Bu ev senin olur, yani benim, yani senin. Sardunyaları da kaldırmayız. Söz. Amcam üzülmesin. Ne dersin?'],
      [N, 'Telefonun cebinde ve ses kaydı tuşu bir dokunuş uzakta. Arkanda mutfaktan Ece’yle Hülya Hanım’ın alçak sesleri geliyor, duvarın öbür yanında Umut var, Tolga’nın elinde ise bir telefon ekranına sığdırılmış bir hayat.']],
      ipucu: 'Bir kapıyı kapatmak net bir cevaptır. Düşüneceğini söylemek bir kapıyı aralık bırakır; bazen yanlış kişiye. Kaydetmek ise sessizce bir delil daha toplamaktır.',
      choices: [
        { t: 'Kapıyı kapat. Bir şey söyleme.', to: 'i9', set: 'teklif_ret' },
        { t: '“Düşüneceğim.”', to: 'i9', set: 'teklif_dusun', toast: 'Tolga zincirin arasından bir kartvizit uzattı.' },
        { t: 'Cebindeki telefonda kaydı aç. “Bir daha anlatır mısın? Yüzde kaç demiştin?”', to: 'i9', set: 'teklif_kayit' }] },

    i9: { set: 'ev', mood: 'gece', son: true, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Kapıyı kapatıyorsun, zincir hâlâ takılı. Öbür tarafta Tolga’nın bir süre durduğunu sessizlikten anlıyorsun; sonra makosenler, tık tık, ve otuz dokuzuncu basamak gıcırdıyor. Tolga bilmiyor.', 'teklif_ret'],
      [N, '“Düşüneceğim.” Tolga gülümseyip zincirin arasından bir kartvizit uzatıyor: “Pazartesi sabah dokuza kadar.” Kartvizitte bir anahtar, bir ev ve yukarı bir ok var. Kapıyı kapatıyorsun; kartvizit avucunda sıcak.', 'teklif_dusun'],
      [N, 'Kayıt kırmızı yanarken Tolga her şeyi bir daha anlatıyor, yavaşça ve gururla: yüzde on beş, iki daire, bedava üç ay, “Ece Hanım gider.” Kayıt her kelimeyi alıyor; Tolga bitirince “Teşekkürler” deyip kapıyı kapatıyorsun, kayıt hâlâ açık.', 'teklif_kayit'],
      [N, 'Kapı kapanırken kırmızı ipli anahtar hâlâ Tolga’nın elindeydi. Amcası getir demişti; getirmedi. Bu gece senin kapında bile elinde tuttu ve getirmedi.'],
      [N, 'Mutfağa dönünce Hülya Hanım sana bakıyor; bir şey duymuş, bir annenin duyduğu kadarını. “Kimdi?” Tolga, diyorsun. Hülya Hanım başını sallıyor ve başka bir şey sormuyor.'],
      [N, 'Kaan kanepede uyuyor gibi yapıyor ama gözleri açık; bir şey duymuş, ama yalnızca sana bakıyor. Sonra gözlerini kapatıyor ve gerçekten uyuyor; bir aydır ilk kez kanepede, ablasının evinde.'],
      [N, 'Buzdolabının kapağında kurallar, yıldız, ilaç saatleri, gülen kavanoz, üç annenin numarası, Saniye Teyze’nin “sola”sı, Nevzat Bey’in “Saksılar burada kalacak” notu ve Ece’nin iki kâğıdı, ya da biri.'],
      [N, 'Masanın üstünde Umut’un Duvar_1’den Duvar_7’ye ayakkabı kutusu, Leyla’nın plastik kılıflı dosyası, Saniye Teyze’nin defter sayfasının fotoğrafı, boş bir kırmızı ip ve bir börek tepsisinin fotoğrafı.'],
      [N, 'Bir de Nevzat Bey’in sesi, bir telefonda ya da yalnızca bir notta: “Benim evim, benim kiracılarım.” İki yıllık bir vekâletin sonu, mavi tükenmezle yazılmış.'],
      [N, 'Kaan’ın el yazısıyla bir sayfa, annesinin kırmızı kalemiyle düzeltilmiş bir virgül ve bir imza. Bir arabulucunun masasına gidecek en tuhaf belge, ama en dürüstü.', 'kaan_tanik'],
      [N, 'Kaan’ın sesi bir kayıt cihazında, kırmızı ışığı sönmüş; içinde bir çocuğun gördüğü her şey var, tarihli, saatli ve titremeden.', 'kaan_ses'],
      [N, 'Burak’ın mülakatı öğleden sonra ikide bir ekran, bir banka ve bir kravatla yapıldı. Akşam Burak mesaj attı: “Teklif var. Pazartesiye kadar cevap. Teyzem çok sevindi. Sen?”', 'izmir_online'],
      [N, 'Saat birde Ece kalkıp bonesini alıyor ve işe gidiyor; belki son gece vardiyası, belki değil. Kapıda dönüp bakıyor: “Pazartesi saat on. Ben de geleceğim, fırından doğruca. Unlu.”'],
      [N, 'Hülya Hanım kızını kapıya kadar geçirip hiç eğri durmayan bonesini yine de düzeltiyor ve Ece izin veriyor. “Unlu gel” diyor Hülya Hanım, “pazartesi unlu gel. Gurur duyarım.”'],
      [N, 'Merdivende Ece’nin hızlı, hep hızlı adımları, otuz dokuzuncu basamağa basmadan. Saniye Teyze’nin defterinde bir satır daha; belki son satırlardan biri, belki de ilklerden biri.'],
      [N, 'Kapı iki kez kilitleniyor. Duvardan Umut’un tek bir tık’ı geliyor, telefonuna da Ege’den bir çizim: etrafında bir sürü insan olan bir masa ve ortasında bir kalp. Altında: “Pazartesi. Ben de oradayım. Jüriye dört saat var.”'],
      [N, 'Telefonun ekranında arabulucunun davet yazısı açık: 12 Aralık, saat 10.00, Kadıköy Adliyesi’nin yanındaki Arabuluculuk Bürosu, oda 4. Taraflar: Nevzat Ersoy, vekili Tolga Ersoy; iki kiracı ve bir kefil.'],
      [N, 'Bir kartvizit, bir kayıt ya da yalnızca kapalı bir kapı; Tolga’nın teklifinden geriye ne kaldıysa masada, delillerin yanında duruyor. Bir koz mu, bir tuzak mı? Pazartesi belli olacak.'],
      [N, 'Salondan Kaan’ın düzenli nefesi, mutfaktan Hülya Hanım’ın çay bardağının şıngırtısı geliyor; ev, ertesi günü beklemenin sessiz sesini çıkarıyor.'],
      [N, 'Gece birde annenden bir mesaj geliyor: “Uyudun mu? Yarın değil, pazartesi büyük gün. Biliyorum, Saniye Hanım söyledi. Benim aklım sende. Babanın da.” Altında bir fotoğraf: senin odan, mavi ve boş.'],
      [N, 'Işığı kapatıyorsun ve karanlıkta evin sesleri kalıyor: buzdolabının uğultusu, kombinin tıkırtısı, bir çocuğun nefesi, rüzgârda bir sardunyanın hışırtısı. Kırk iki basamağın tepesinde Lale Apartmanı’nın altı numarası, son gecesini yaşıyor olabilir.']],
      gelecek: 'Pazartesi sabah onda arabulucunun masasında Tolga yalnız değil: yanında bir avukat ve masanın üstünde senin adınla bir dosya. İlk cümlesi “Kiracı, kira zarfını kendisi kaybetmiş ve ev sahibini suçlamaktadır.” Sonra kapı açılıyor ve içeri tekerlekli bir sandalye giriyor.' }
  }
};
