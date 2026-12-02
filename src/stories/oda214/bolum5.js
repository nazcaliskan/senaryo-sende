import { N } from '../_ortak.js';

// Fısıltı Kutusu · Bölüm 5: "Adressiz Zarf"
// Pazartesi. Öğrenci işlerinde Haydar Bey ve bankonun arkasında Sarp. Arka koridorda Sarp ekranı gösterir: Ekin'in kaydı baharda
// donduruldu (düğüm delil: kayit_dondurma); geçen hafta Yıldız Vakfı öğrenci belgesi istemiş. Kantinde Haydar Bey "Sen biliyorsun"
// der. Çimlerde Su'nun pembe kılıfı. Gece radyo stüdyosunda Sarp'la İstatistik. 03:17'de Fısıltı Kutusu Ilgaz'ı yazar: sekiz
// yıldır gönderilmeyen mektuplar. Sabah çimlerde Ilgaz ve ayakkabı kutusu; kantinde Ilgaz ile Barış'ın kavgası. Gece dörtte Remzi
// Usta arar: zarf geldi, üstünde 214 yazıyor; kapıda Ekin'in babası.
//
// Mekânlar: resmi_daire (öğrenci işleri), kafe (kantin), bahce (kampüs çimleri), okul (Radyo Kuzey stüdyosu).
// Önceki bölümlerden okunan bayraklar: haydar_yalan, haydar_dogru, haydar_erken, soz_verdi, numara_verdi, sarp_mesaj, su_hikaye,
//   baris_cevrimici, foto_cekti, not_birakti, kagit_sordu, kagit_bekle, el_tuttu, sarp_radyo, sarp_sir, sarp_bask, kapi_sarp,
//   kapi_ilgaz, ilgaz_sir, herkez_buldu, herkez_sir, grup_soru, istek_sarp, su_aradi, su_davet, saklandi, bekledi.
// Bu bölümün bayrakları:
//   sarp_soyle / haydar_cay / haydar_bekle        bankoda
//   vakif_geciktir / vakif_dogru / vakif_kim      vakfın belge isteği (vakif_kim: Su'nun adı değil, vakfın tarihi)
//   haydar_firin / haydar_kayit / haydar_sustu    kantinde Haydar Bey'e ne söylendiği
//   su_yuzles / su_not / su_yardim                çimlerde Su'nun pembe kılıfı
//   radyo_yakin / radyo_iddia / radyo_ayril       stüdyoda Sarp'la
//   ilgaz_ara5 / dblok_git / yorum_yazdi          03:17 Ilgaz gönderisinden sonra
//   mektup_oku / mektup_onemsiz / mektup_itiraf   sabah çimlerde Ilgaz'ın kutusu
//   kavga_ilgaz / kavga_baris / telefon_iste      kantinde Ilgaz ile Barış
//   gulay_sor / gulay_teselli / gulay_ekin        Gülay Hoca bankta (kayıt komisyonu; ocakta dilekçe)
//   su_sarildi / su_bastir / su_zaman             gece çimlerde Su'nun yarım itirafı

export const cast = {};

export const bolum5 = {
  start: 'e0',
  nodes: {
    e0: { set: 'resmi_daire', bolum: 'Bölüm 5 · Adressiz Zarf', on: ['haydar', 'sarp'], lines: [
      [N, 'Öğrenci İşleri Daire Başkanlığı’nın zemin katında uzun bir salon ve bir sıra numaralı banko var. Duvardaki ekranda kırmızı rakamlar yanıyor, “47, Banko 3”, altında da insanın sabrını ölçen o tabela: “Lütfen sıranızı bekleyiniz.”'],
      [N, 'Salon harç dekontu uzatan, transkript bekleyen öğrencilerle dolu; annesiyle gelmiş bir birinci sınıf annesinin elini hiç bırakmıyor. Herkes elinde bir kâğıt tutuyor ve herkesin kâğıdı bir şeyin kanıtı.'],
      [N, 'Haydar Bey en arka sıradaki plastik sandalyelerden birinde oturuyor; kareli yol çantası dizlerinin arasında, “Ekin, belgeler” dosyası kucağında. Seni görünce doğrulmuyor, doğrulacak gücü yokmuş gibi yalnızca elini kaldırıyor.'],
      [N, 'Ceketinin düğmeleri yanlış iliklenmiş, biri boşta kalmış. Ya bu sabah aceleyle giyinmiş ya da gece hiç çıkarmamış.'],
      ['haydar', 'Geldin. Gel otur. Bu sandalyeler insanı yer. Bir saattir oturuyorum, bir saattir kalkamıyorum.'],
      [N, 'Banko üçün arkasında Sarp oturuyor, ama lacivert ceket yok; gri bir hırka ve yakasında “Öğrenci Asistanı” yazan bir kimlik kartı var. Radyo sesinin bir kimlik kartı varmış; önündeki ekrana bakıyor ama tuşlara dokunmuyor.'],
      [N, 'Seni görünce gözleri bir saniyeliğine kapanıyor, rahatlamayla korkunun arasında bir yerde. Sonra sıradaki öğrenciye dönüp dekontunu damgalıyor ve damga sesi salonda bir tokat gibi yankılanıyor.'],
      [N, 'Dün gece Sarp sana biri sistemde bir kaydı sormuş, kimin olduğunu biliyorum diye yazmıştı. Şimdi o biri, düğmeleri yanlış iliklenmiş bir ceketle, plastik bir sandalyede oturuyor.', 'sarp_mesaj'],
      [N, 'Haydar Bey’e Ekin’in hastanede gece nöbetinde staj yaptığını söylemiştin. Bu salona bir hastane stajının belgesini aramaya gelmiş olabilir mi?', 'haydar_yalan'],
      [N, 'Haydar Bey’e gerçeği, bir haftadır yurtta olmadığını söylemiştin; o yüzden buraya gelmiş, sanki belgeler bir insanı bulmanın tek yoluymuş gibi.', 'haydar_dogru'],
      [N, 'Ona bu hafta getireceğim diye söz vermiştin. Haydar Bey sana bakarken o sözün hâlâ ayakta durup durmadığını tartıyor.', 'soz_verdi'],
      ['haydar', 'Vakıf bir belge istemiş. Öğrenci belgesi. Ben getiriyim dedim. Kız bilgisayara baktı, sonra o çocuğu çağırdı. O çocuk da baktı. Bana “Amca, size bir şey söyleyemem” dedi. Kibar. Radyodaki gibi.'],
      [N, 'Dosyanın kapağını açıyor ve içinde Ekin’in bütün hayatı duruyor: nüfus kayıt örneği, lise diploması, yerleştirme belgesi, imzalı Yıldız Vakfı burs sözleşmesi. Bir de küçük Ekin’in bir kargaya ekmek verdiği bir fotoğraf.'],
      ['haydar', 'Kaydı, dedi. Kaydı ne? Kayıt bir şey değil mi? Ya vardır ya yoktur. Bir şey söylemiyor. Ben de bir şey anlamıyorum. Ben okumadım, yavrum. Ekin okudu. Bizim evde bir okuyan var.'],
      [N, 'Yan sandalyedeki birinci sınıf annesine “Anne, sesini alçalt” diye fısıldıyor ama annesi hiç alçaltmıyor: “Bu ne biçim sıra? Benim çocuğum burada sabahtan beri bekliyor.” Haydar Bey kadına bakıp başını sallıyor; iki veli, iki sandalye, tek bir dert.'],
      [N, 'Sarp bir dekontu damgalarken damgayı yanlış yere vuruyor, öğrenci itiraz ediyor, Sarp özür dileyip yeni bir dekont istiyor. Kemirilmiş tırnaklı elleri bir kalemi alıp bırakıyor, sonra yeniden alıyor.'],
      [N, 'Ekrandaki numara “48, Banko 3” oluyor. Sarp başını kaldırıyor ama sıradaki öğrenciye değil, sana bakıyor; bir şey istiyor, neyi istediğini sen de bilmiyorsun.'],
      [N, 'Dosyanın kenarından nisan tarihli bir hastane çıkış belgesi taşıyor, üstünde annenin adı var. Haydar Bey onu neden getirdiğini kendisi de bilmiyor olabilir; bir dosya ne olur ne olmaz diye her şeyi taşır.'],
      [N, 'Salonun kapısı açılıp kapanınca soğuk bir hava giriyor. Haydar Bey ceketinin yakasını kaldırıyor; yanlış iliklenmiş düğme yerinden oynuyor ama düzelmiyor.'],
      [N, 'Haydar Bey’in elleri dosyanın üstünde, kargaya ekmek veren Ekin’in fotoğrafının üstünde duruyor; karga ekmeği alıyor, Ekin gülüyor. Ne yapacaksın?']],
      ipucu: 'Sarp’ın elleri bağlı, Haydar Bey’in kalbi açık. Kimi koruyacağın, bugün kimin ne öğreneceğini belirler.',
      choices: [
        { t: 'Bankoya git: “Sarp. Söyle ona. Babası o.”', to: 'e1', set: 'sarp_soyle', guven: { sarp: -1 } },
        { t: 'Haydar Bey’in koluna gir: “Hadi bir çay içelim. Belgeler bekler.”', to: 'e1', set: 'haydar_cay', guven: { ekin: +1 } },
        { t: '“Haydar Bey, bunu Ekin’in kendisi anlatmalı. Biraz daha bekleyin.”', to: 'e1', set: 'haydar_bekle' }] },

    e1: { set: 'resmi_daire', on: ['sarp'], delil: 'kayit_dondurma', lines: [
      [N, 'Bankoya yürüyorsun. Sıradaki öğrenci itiraz edecek gibi oluyor ama yüzüne bakıp vazgeçiyor. Sarp dudakları bir çizgi hâlinde seni dinliyor: “Söyleyemem. Ama sana gösterebilirim. Ve sen ne yapacağına karar verirsin. Bu benim korkaklığım. Biliyorum.”', 'sarp_soyle'],
      [N, 'Haydar Bey’in koluna giriyorsun, kolu hafif, kalkarken dizleri çıtırdıyor. “Çay iyi olur” diyor. Kapıya yürürken Sarp bir iş arkadaşına bir şey söyleyip arka kapıdan seni işaretle çağırıyor; Haydar Bey’i koridordaki banka oturtup gidiyorsun.', 'haydar_cay'],
      [N, 'Haydar Bey yavaşça başını sallıyor. “Kendisi anlatsın. Doğru. Ben de babama hiçbir şey anlatmadım. Kendi öğrendi.” Gözlerini kapatıyor; Sarp bankodan sana bakıp başıyla arka kapıyı işaret ediyor.', 'haydar_bekle'],
      [N, 'Arka koridorda dosya dolapları, bir fotokopi makinesi, bir su sebili ve duvarda “Personel dışında girilmez” yazısı var. Sarp kapıyı arkasından kapatıyor; elinde bir tablet.'],
      ['sarp', 'Bunu gösterdiğim an işimi kaybedebilirim. Gösteriyorum. Çünkü o adam bir saattir orada oturuyor ve ben bir saattir dekont damgalıyorum. Ben de bir babanın oğluyum.'],
      [N, 'Tableti çeviriyor: öğrenci bilgi sistemi. İsim Ekin Aydemir, Fen Fakültesi, Moleküler Biyoloji ve Genetik, ikinci sınıf.'],
      [N, 'Ve en altta, kırmızı bir kutucuğun içinde: “Kayıt durumu: Donduruldu. Bahar yarıyılı. Gerekçe: Ailevi ve maddi zorunluluk. Dilekçe tarihi: 27 Nisan.”'],
      [N, 'Kırmızı kutucuğun altında bir satır daha var: “Güz yarıyılı: Kayıt yenilenmedi.”'],
      ['sarp', 'Okulda değil. Bahar döneminden beri. Dondurma bir dönemlik. Güzde kaydını yenilemesi lazımdı. Yenilemedi. Teknik olarak şu an öğrenci değil. Ama bir dönem daha dondurabilir. Ya da ocakta başvurursa geri dönebilir. Kapı kapalı değil. Aralık.'],
      [N, 'Remzi Usta’nın fırınındaki listede yazan cümle geliyor aklına, “Dekan, ilkbahar başvurusu, son tarih: ocak.” Ekin kapıyı biliyor ve o kapıya doğru tek başına yürüyor.'],
      [N, 'Fısıltı Kutusu yalan söylememişti, 214’te okumayan biri yatıyordu. Ama hikâyenin yalnızca yarısını söylemişti; gece vardiyasını, battaniyeyi, hastaneden çıkan anneyi söylememişti.'],
      [N, 'Sarp ekranı kaydırınca gelen evrakta antetli bir yazı beliriyor: “Yıldız Eğitim Vakfı. Konu: Bursiyerimiz Ekin Aydemir’in öğrencilik durumu hakkında bilgi talebi.” Tarihi geçen salı.'],
      ['sarp', 'Vakıf geçen hafta yazdı. Ekin gittiğinin ertesi günü. Biri vakfa bir şey söylemiş olmalı. Ya da vakıf her dönem sorar. Bilmiyorum. Bu yazıya bu hafta cevap verilecek. Cevabı ben yazmıyorum. Ama ben sisteme giriyorum. Ne zaman gireceğimi ben seçiyorum.'],
      [N, 'Sesi de, tableti tutan eli de titriyor. Radyodaki ses hiç titremezdi; bu koridorda, gri bir hırkayla Sarp bambaşka biri.'],
      [N, 'Vakıf, bursu kesilen bir öğrenciden ne ister? Geri ödeme. Mavi defterdeki sütun geliyor aklına, Yıldız, her ay, “Dokunulmadı.” Ekin o parayı hiç harcamamış olabilir mi?'],
      [N, 'Sarp tableti bir an kendine çevirip Ekin’in kayıt fotoğrafına bakıyor. “Bu fotoğrafı çekerken yanındaydım. Kayıt haftası, önümüzde sırada. Fotoğrafçıya gülümseyeyim mi diye sordu, adam siz bilirsiniz dedi. Ekin gülümsedi. Bütün yıl o gülümsemeyle dolaştı kartında.”'],
      [N, 'Fotokopi makinesi kendi kendine, kimsenin istemediği boş bir sayfa basıyor. Sarp sayfayı alıp katlıyor ve cebine koyuyor; belki hep boş sayfaları katlayıp saklıyordur, insanın tuhaf alışkanlıkları en zor günlerde ortaya çıkar.'],
      [N, 'Kapının dışından Haydar Bey’in kuru, uzun öksürüğü geliyor. Sarp tableti göğsüne bastırıyor. Ne yapacaksın?']],
      ipucu: 'Vakfa gidecek cevap Ekin’in borcunu, belki geleceğini belirleyecek. Sarp sana bir yetki verdi; onu nasıl kullandığın, Sarp’ı da etkiler.',
      choices: [
        { t: '“Girişi birkaç gün geciktir. Ekin’e zaman lazım. Sadece birkaç gün.”', to: 'e2', set: 'vakif_geciktir', guven: { ekin: +1, sarp: +1 } },
        { t: '“Doğrusunu gir. Ne zaman gerekiyorsa. Senin işin seni korusun.”', to: 'e2', set: 'vakif_dogru', guven: { sarp: +1 } },
        { t: '“Vakfa Ekin’i kim söyledi? Yazıda bir isim var mı?”', to: 'e2', set: 'vakif_kim' }] },

    e2: { set: 'kafe', on: ['haydar'], lines: [
      [N, 'Sarp tableti indirip uzun bir nefes veriyor. “Birkaç gün. Cuma. Cumadan sonra giremem, sistem kendiliğinden düşürür.” Başını kaldırıyor: “Bu ikimizin cürmü artık. Ortak.” Bunu söylerken gülümsemeye çalışıyor ve neredeyse başarıyor.', 'vakif_geciktir'],
      [N, 'Sarp sana uzun uzun bakıyor. “Senin işin seni korusun. Bunu bana kimse söylemedi” diyor ve tableti kapatıyor. “Doğrusunu gireceğim. Ama ne zaman gireceğimi sana söylemeyeceğim. O kadarı benim.”', 'vakif_dogru'],
      [N, 'Sarp yazıyı büyütüyor; isim yok, ama altta bir ayrıntı var: “Bilgi notu: Vakfımıza ulaşan bir ihbar üzerine.” Tarihi Ekin’in gittiği günün sabahı. “Biri Fısıltı’dan önce ya da hemen sonra vakfa da yazmış” diyor Sarp, “Aynı gece. Aynı kişi olabilir.”', 'vakif_kim'],
      [N, 'Öğle saatinde kantin kalabalık, semaverin önünde kuyruk var. Haydar Bey’i köşedeki masaya oturtmuşsun; önünde bir çay ve ikiye bölüp yarısını sana ittiği bir poğaça duruyor, kendisi yemiyor.'],
      [N, 'Kantinin televizyonunda sesi kısık bir yemek programı oynuyor ve Haydar Bey bir şefin hamur yoğurmasını izliyor. “Ekin hamuru iyi yoğurur” diyor birden, “Annesinden öğrendi. Pide. Bayramlarda.”'],
      [N, 'Remzi Usta’nın sesi kafanda yankılanıyor: hamuru benden iyi yoğurur, bunu ona söylemedim, şımarmasın. Haydar Bey hiçbir şey bilmeden doğruyu söylüyor.'],
      [N, 'Masanın yanından geçen iki öğrenciden biri telefonundaki fırın fotoğrafını ötekine gösteriyor; bankta sen. Seni tanıyınca telefonu hemen indiriyor. Haydar Bey fark etmeden poğaçanın kenarını koparıyor.'],
      [N, 'Kopardığı parçayı çay tabağının kenarına koyuyor, bir parça daha koparıp onu da koyuyor; tabağın kenarında küçük bir poğaça çiti yükseliyor. Bu yemek değil, ellerini meşgul etmek.'],
      [N, 'Kapıdan öğle arasına çıkmış Nurten Abla elinde bir sefer tasıyla giriyor ve Haydar Bey’i görünce yön değiştirip masanıza geliyor. “Mercimek. Evden. Siz otelde ne yersiniz bilmem” diyerek tası bırakıyor; Haydar Bey kalkıp eğiliyor, Nurten Abla “Oturun” deyip gidiyor.'],
      ['haydar', 'Bak yavrum. Ben okumadım ama aptal değilim. O çocuk bana bir şey söyleyemedi. Sen bana çay içirdin. Ekin bir haftadır telefonunu açmıyor. Sen biliyorsun.'],
      [N, 'Sana Ekin’in gözleriyle, sonuna kadar açık, hiçbir şey saklamayan gözlerle bakıyor.'],
      ['haydar', 'Ben babamdan bir şey sakladım bir kere. Askerde. Bir arkadaşım öldü, yazmadım. Babam öğrendi, iki yıl benimle konuşmadı. Saklanana değil, saklayana kızdı. Ben Ekin’e kızmam. Ama sana kızarım belki. Belki de kızmam. Bilmiyorum.'],
      [N, 'Fırına bıraktığın notu düşünüyorsun, “Baban burada. Ben de buradayım.” Ekin o notu okudu mu, okuduysa şu an ne yapıyor?', 'not_birakti'],
      [N, 'Telefonunda üç fotoğraf duruyor; battaniye, kitap, defter. Haydar Bey’e gösterebilirsin, göstermemek için cebindeki elini telefondan çekiyorsun.', 'foto_cekti'],
      [N, 'Tabletin ekranı kafanın içinde hâlâ yanıyor; kırmızı kutucuk, “Donduruldu. Ailevi ve maddi zorunluluk.” Ailevi, yani bu adamın karısının hastalığı ve bu adamın işsizliği; hepsi şu anda bu masada.'],
      [N, 'Haydar Bey çay bardağını iki eliyle tutup bekliyor. Kantinin gürültüsü bir an çekiliyor, sanki bütün masalar bu masaya kulak vermiş. Ne yapacaksın?']],
      ipucu: 'Bir babaya ne kadar söylersen o kadar ağır taşır; ne kadar saklarsan, Ekin o kadar yalnız kalır. Ekin’in kendi ağzından duyması mümkün mü?',
      choices: [
        { t: '“Ekin geceleri Moda’da bir fırında çalışıyor. Size para yollamak için.”', to: 'e2b', set: 'haydar_firin', guven: { ekin: -1 } },
        { t: '“Ekin baharda kaydını dondurmuş. Annesi hastalandığında. Kimseye söyleyememiş.”', to: 'e2b', set: 'haydar_kayit', guven: { ekin: -1 } },
        { t: '“Biliyorum. Ama Ekin’e söz verdim. Size Ekin’in kendisini getireceğim. Bana iki gün verin.”', to: 'e2b', set: 'haydar_sustu', guven: { ekin: +1 } }] },

    e2b: { set: 'bahce', on: ['gulay'], lines: [
      [N, 'Haydar Bey bir şey demiyor; bardağı bırakıp kalın, çatlak, toprak rengi ellerine bakıyor. “Fırın. Benim çocuğum gece hamur yoğuruyor. Benim için.” Kalkıp çantasını alıyor ve “Moda neresi?” diye soruyor. Cevap vermiyorsun, gidiyor.', 'haydar_firin'],
      [N, 'Haydar Bey’in gözleri dolmuyor, kuruyor. “Annesi hastalanınca. Ben işten çıkarılınca” diyor ve bir süre susuyor. “O ay burs iki kere geldi. Ben sevindim. Hacı rahmetli bayram ikramiyesi yolladı sandım.” Gözlerini kapatıyor: “İki kere geldi çünkü Ekin iki iş yapıyordu.”', 'haydar_kayit'],
      [N, 'Haydar Bey seni uzun uzun süzüp başını sallıyor. “İki gün. Perşembe akşamı. Sonra otobüse biner, köye dönerim ve hiçbir şey sormam. Ya da sorarım. Bilmiyorum.” Poğaçanın yarısını sana bırakıp gidiyor.', 'haydar_sustu'],
      [N, 'Öğleden sonra kampüsün arka tarafında, fen fakültesine giden yoldasın. Yolun iki yanındaki çınarların yaprakları sararmış, yarısı yerde ve her adımında ayakkabılarının altında çıtırdıyor.'],
      [N, 'Yolun kenarındaki bankta gri ceketli, topuzunu kalemle tutturmuş biri oturuyor; dizlerinde bir yığın sınav kâğıdı, elinde kırmızı kalem. Gülay Hoca kâğıt okumuyor, ağaçlara bakıyor.'],
      [N, 'Fısıltı Kutusu’nun fotoğrafı geliyor aklına; otopark, bir araba, direksiyona dayanmış bir baş. Bu kadın o fotoğraftaki kadın ve şimdi bir bankta oturup ağaçlara bakıyor.'],
      [N, 'Seni görüyor ve kaçmak için artık çok geç. Başıyla yanındaki boşluğu gösteriyor, oturuyorsun. En üstteki kâğıtta seninki olmayan bir isim ve altında kırk iki yazıyor; birinin bugünü senden de kötü geçecek.'],
      ['gulay', 'Kaktüslü öğrenci. Kâğıdın ortalarda bir yerde. Ne iyi ne kötü. Eğrinin tam ortası. Bu bazen en zor yerdir. Kimse sana bakmaz.'],
      [N, 'Kırmızı kalemi kâğıdın kenarına bırakıyor; kalemin kapağı yok ve ucu kâğıtta küçük, kırmızı bir nokta bırakıyor.'],
      ['gulay', 'Fotoğrafı gördün. Herkes gördü. Biliyorum. Ben de gördüm. İlk kez kendimi dışarıdan gördüm. Arabanın camından. Yirmi iki yıldır bu kampüsteyim, kimse beni ağlarken görmemişti. Şimdi altı bin kişi gördü.'],
      [N, 'Sesi sınıftaki ses değil, daha alçak ve daha yavaş; bir kelimeyi bitirdikten sonra bir sonrakine geçmeden önce bekliyor.'],
      ['gulay', 'Fen fakültesinin yönetim kurulundayım bu yıl. Kayıt komisyonu. Her ocak masama bir sürü dilekçe gelir. Kaydını donduran, dönemeyen, geri dönmek isteyen çocuklar. Bazılarının dilekçesi bir sayfa. Bazılarınınki tek bir cümle.'],
      [N, 'Sana bakmıyor. Bunu kime anlattığını biliyor mu, 214’ü biliyor mu? Ağaçlardan düşen bir yaprak sınav kâğıtlarının üstüne konuyor ve Gülay Hoca onu almıyor.'],
      ['gulay', 'Bir öğrenci geçen bahar bana bir soru sordu. Moleküler biyolojiden. İktisatla ilgisi yoktu. Koridorda yakaladı. Kaydını dondurursa sınav haklarının ne olacağını sordu. Ben de anlattım. Adını sormadım. Sorsam keşke.'],
      [N, 'Fırının arka odasındaki notlar geliyor aklına, “Hocaya sor.” Hangi hocaya? Ekin’in iktisat hocasıyla ne işi olabilir; kayıt komisyonu, ocak.'],
      [N, 'Gülay Hoca kırmızı kalemi yeniden alıp bir kâğıda dönüyor, ama gözü kâğıtta değil. Ne yapacaksın?']],
      ipucu: 'Gülay Hoca yalnızca bir hoca değil; bir kapının anahtarı olabilir. Ona ne sorduğun, o kapının kime açılacağını belirler.',
      choices: [
        { t: '“Bir arkadaşım için soruyorum. Ocakta dönmek isteyen biri ne yapmalı?”', to: 'e3', set: 'gulay_sor', guven: { ekin: +1 } },
        { t: '“O fotoğraf için üzgünüm. Kimse onu görmemeliydi.”', to: 'e3', set: 'gulay_teselli' },
        { t: '“O öğrencinin adı Ekin. Bir fırında çalışıyor. Hâlâ ders çalışıyor.”', to: 'e3', set: 'gulay_ekin', guven: { ekin: -1 } }] },

    e3: { set: 'bahce', on: ['su', 'baris'], lines: [
      [N, 'Gülay Hoca kalemi bırakıyor. “Bir dilekçe. Tek sayfa. Gerekçesi açık. Belge olursa iyi olur: hastane, iş, ne varsa. Ocak sonuna kadar. Komisyona gelir. Ben okurum.” Bir an duruyor: “Arkadaşın iyi bir dilekçe yazsın. Kötü dilekçeleri de okurum ama.”', 'gulay_sor'],
      [N, 'Gülay Hoca sana dönüyor, bir şey söylemiyor. Sonra elini uzatıp koluna çok hafifçe bir kez dokunuyor ve hemen çekiyor. “Kaktüsü sulamayı unutma” diyor ve kırmızı kalemle ilk kâğıda bir not yazıyor: elli sekiz.', 'gulay_teselli'],
      [N, 'Gülay Hoca’nın yüzü kıpırdamıyor. “Ekin” diyor ve sınav kâğıdının kenarına küçük bir E yazıyor. “Dilekçesi gelirse, önüme geldiğini fark etmeyeceğim kadar dikkatli okurum.” Ne demek istediğini anlamıyorsun; belki o da tam anlamıyor.', 'gulay_ekin'],
      [N, 'Akşamüstü kampüsün büyük çiminde kasım güneşi alçak ve turuncu. Çimlerin üstü battaniyeler, kitaplar, termoslarla dolu; birileri frizbi atıyor ve frizbi her seferinde inatla bir çantanın üstüne düşüyor.'],
      [N, 'Grubun battaniyesi her zamanki ağacın altında serili. Su sırtını ağaca yaslamış, telefonu elinde; Barış yanında sırtüstü yatmış, beresi gözlerinin üstünde. Ilgaz derste.'],
      [N, 'Su seni görünce telefonunu hemen ters çeviriyor ve kılıfı görünüyor: soluk pembe, kenarları biraz aşınmış, köşesinde küçük bir taş eksik.'],
      [N, 'Fırın fotoğrafının sol alt köşesindeki pembe bulanıklık geliyor aklına; bir kılıf kenarı, bir kol ucu. Kampüste kaç pembe kılıf var, yüz mü, iki yüz mü?'],
      [N, 'Su’nun profilindeki öne çıkan hikâyeyi hatırlıyorsun, “Sabah Rutini”, kapağında deniz kenarında bir gün doğumu.', 'su_hikaye'],
      [N, 'Moda’dan Su’yu sabahın yedisinde aramıştın; sesi uyanıktı ve “Hiç gitmedim” derken fazlasıyla hızlıydı.', 'su_aradi'],
      [N, 'Kütüphanede Su’yu Moda’ya davet etmiştin, o da “Moda çok erken için fazla uzak” demişti. Uzak, ama nereden uzak, Esenyurt’tan mı?', 'su_davet'],
      [N, 'Battaniyenin üstünde Barış’ın sarı kılıflı telefonu ekranı açık, şarj oluyor; pembe bir powerbanka, yani Su’nun powerbankına bağlı. Bu ikisi kavgalı ama kabloları barışık.'],
      ['su', 'Gel otur. Ne oldu? Yüzün bembeyaz. Ekin’in babası mı? Herkes konuşuyor. Öğrenci işlerinde bir amca ağlamış diyorlar.'],
      ['baris', 'Ağlamamış. Ben gördüm. Ağlamadı. Oturuyordu. Bazı insanlar oturarak ağlar. Annem öyle.'],
      [N, 'Barış beresini gözünden kaldırmadan, her zamankinden kısık bir sesle konuşuyor. Kantindeki kavgadan beri Su’yla arası soğuk, ama şimdi aynı ağacın altında, aynı battaniyenin iki ucundalar.'],
      [N, 'Su telefonu bir eliyle tutuyor, öbür elinin başparmağı pembe kılıfın kenarında, eksik taşın yerinde dolaşıp duruyor.'],
      ['su', 'Fırın fotoğrafı çok kötü. Senin için çok kötü. Ben yorum yazdım, “Bu kişi sadece simit alıyordu” diye. Yüz beğeni aldı. Bu gerçekten çok kritik, insanlar hemen yargılıyor.'],
      [N, 'Bunu söylerken sana değil, frizbiye bakıyor; frizbi yine bir çantaya düşüyor. Ne yapacaksın?']],
      ipucu: 'Bir renk, bir sabah, bir telaş. Su’ya şimdi yüklenmek de, susup not almak da, ondan yardım istemek de; Su’nun sana ne kadar yakın kalacağını belirler.',
      choices: [
        { t: '“Su, o fotoğrafın köşesinde pembe bir şey var. Senin kılıfın gibi.”', to: 'e4', set: 'su_yuzles', guven: { su: -1 } },
        { t: 'Hiçbir şey deme. Kılıfın rengini, eksik taşı, Su’nun parmağını aklına yaz.', to: 'e4', set: 'su_not' },
        { t: '“Remzi Usta’nın fırınına kötü yorumlar yağıyor. Bana yardım et, düzeltelim.”', to: 'e4', set: 'su_yardim', guven: { su: +1 }, toast: 'Su telefonunu hemen açtı.' }] },

    e4: { set: 'okul', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Su’nun başparmağı duruyor. “Pembe. Kampüsün yarısının kılıfı pembe” diyor ve telefonu çantasına sokup kalkıyor. Sesi yükseliyor: “Senin için yorum yazdım. Sen bana bunu mu diyorsun?” Gidiyor. Barış beresini kaldırıp önce onun arkasından, sonra sana bakıyor ve yalnızca “Vay” diyor.', 'su_yuzles'],
      [N, 'Bir şey demiyorsun; pembe kılıf, eksik taş, dolaşan başparmak, hepsini aklına yazıyorsun. Bir süre sonra Su güneşi, çimeni ve kendi yüzünü çeken bir hikâye paylaşıyor ve konum olarak “Nişantaşı” yazıyor, kampüsün çiminde otururken.', 'su_not'],
      [N, 'Su telefonunu açıp fırının sayfasına giriyor ve kötü yorumları okurken yüzü kızarıyor. Uzun bir yorum yazmaya başlıyor, “Bu fırın elli yıldır bu sokakta. Ben her sabah...”, duruyor, siliyor ve kısaca yazıyor: “Bu fırın elli yıldır bu sokakta.” Beş yıldız; sonra sessizce bir tane daha, başka bir hesaptan.', 'su_yardim'],
      [N, 'Gece yarısı Radyo Kuzey’desin, iletişim fakültesinin bodrum katında. Koridor boyunca kablolar, eski afişler, bir kahve makinesi var; kapının üstündeki kırmızı “Yayında” ışığı sönük.'],
      [N, 'Stüdyo küçük: iki mikrofon, bir mikser, duvarlarda ses yalıtım süngerleri. Masada iki kupa, bir paket bisküvi ve sayfaları kenarlarından kabarmış bir istatistik kitabı var; çok açılıp kapanmış, belki biraz da azarlanmış.'],
      [N, 'Sarp kulaklığı boynunda mikserin başında oturuyor; gri hırkası sandalyenin arkasında, gömleğinin kolları yine dirseğe kadar sıvalı. Seni görünce kulaklığı çıkarıp masaya koyuyor.'],
      ['sarp', 'Program kayıttan yayında bu gece. Ben canlı olamıyorum. Bugünden sonra olamıyorum. O adamın yüzünü gördükten sonra mikrofona “Bu bir ders değil” diyemem.'],
      [N, 'Kafede ona radyoda, gece yarısından sonra istatistik çalışacağınızı söylemiştin. İki kupa da dolu ve biri senin için.', 'sarp_radyo'],
      [N, 'Kafede söylenen her şeyin orada kalacağını söylemiştin; Sarp’ın bu gece seni buraya çağırması o sözün karşılığı.', 'sarp_sir'],
      [N, 'Kafede ona işini Ekin’den önemli mi tuttuğunu sormuştun. Sarp bunu unutmamış ve bugün o soruya bir tabletle cevap verdi.', 'sarp_bask'],
      [N, 'Kitabı açıp normal dağılım sayfasını gösteriyor: bir çan eğrisi ve altına kalemle çizilmiş, eğrinin en sağ ucunda tek başına duran küçük bir adam.'],
      ['sarp', 'Ekin çizdi bunu. Geçen yıl. Bu benim, dedi. Herkes ortada, sen en uçta. Ortalamadan üç standart sapma uzakta. İyi anlamda mı kötü anlamda mı diye sordum. “İkisi de” dedi.'],
      [N, 'Kitabın kenarlarında iki el yazısı birbirine cevap veriyor: biri düzgün, eğik ve üç renkli, Ekin; öbürü dağınık, sert ve hep aynı mavi tükenmezle, Sarp. Sayfalar boyunca süren sessiz bir yazışma bu.'],
      ['sarp', 'Final altı hafta sonra. Geçersem şubatta bir şirkette başlıyorum. Babamın arkadaşının şirketi. Babam beni radyoda hiç dinlemedi. Ama o şirkette çalıştığımı herkese anlatacak. Geçemezsem... Geçemezsem ben de Ekin gibi bir yerde, bir şeyi saklayarak yaşarım.'],
      [N, 'Masanın köşesinde kâğıda basılıp zımbalanmış bir yığın dinleyici mesajı var. En üstteki geçen yıldan: “Gece Yarısı Treni lütfen. Neden: makinist uyanık.” İmza yok ama el yazısı üç renk kalemle, her kelime ayrı bir renkte.'],
      [N, 'Sarp senin kâğıdı gördüğünü görüyor ama onu yığının altına itmiyor, olduğu yerde bırakıyor. “Hepsini saklıyorum” diyor, “Ekin’in bütün istekleri bu yığında. Yüz yetmiş iki gece.”'],
      [N, 'Kupayı sana uzatıyor; bu sefer köpük yok, sade ve acı bir kahve. Parmakları kupanın sapında seninkilere değiyor ve çekmiyor.'],
      [N, 'Mikserin üstündeki ışıklar yeşil ve kırmızı yanıp sönüyor, kayıttan yayın akıyor. Sarp’ın dünkü sesi şu an bütün kampüse bu bir ders değil diyor; bugünkü Sarp ise aynı odada, sesini alçaltmış, yalnızca sana konuşuyor.'],
      [N, 'Kitabın son sayfasında üç renkle yazılmış bir not var: “Sarp, geçeceksin. Ben söylüyorum. Ortalamadan üç sapma uzakta olan, isterse ortalamaya da gelir. E.” Sarp bu sayfayı açmıyor, ama kitabı her kapattığında eli bir an o sayfanın üstünde duruyor.'],
      [N, 'Stüdyonun camından koridorun karanlığı görünüyor, saat yarımı geçiyor. Bir kitap, iki kupa ve bir çan eğrisi. Ne yapacaksın?']],
      ipucu: 'Sarp ilk kez yalnızca yorgun. Ona yaklaşmak, onu güldürmek ya da buradan çıkmak; her biri onunla aranızdaki eğriyi kaydırır.',
      choices: [
        { t: 'Sandalyeni ona yaklaştır, kitabı aranıza koy: “En uçtakiyle başlayalım.”', to: 'e5', set: 'radyo_yakin', guven: { sarp: +1 } },
        { t: '“İddiaya girelim. Finalden yetmiş alırsan bana bütün dönem kahve. Alamazsan ben sana.”', to: 'e5', set: 'radyo_iddia', guven: { sarp: +1 }, toast: 'Sarp elini uzattı. Sıkıştınız.' },
        { t: 'Kupayı bırak: “Geç oldu. Ilgaz’a söz verdim, yarın sabah erken kalkacağım.”', to: 'e5', set: 'radyo_ayril', guven: { ilgaz: +1, sarp: -1 } }] },

    e5: { set: 'okul', mood: 'gece', on: ['sarp?!radyo_ayril'], lines: [
      [N, 'Sandalyeni yaklaştırıyorsun ve kitap ikinizin dizlerinin üstüne yerleşiyor. Önce Sarp anlatıp sen soruyorsun, sonra tam tersi; bir ara omzu omzuna değiyor ve ikiniz de çekmiyorsunuz. Saat üçe gelirken kahve soğuyor ve çan eğrisi yavaş yavaş anlaşılıyor, ki bu da başlı başına bir mucize.', 'radyo_yakin'],
      [N, 'Sarp gülüyor. “Yetmiş mi? Ben dört yıldır elli beşi göremedim.” Ama elini uzatıyor ve sıkışıyorsunuz; eli sıcak. Sonra kitabı açıp ilk sayfadan başlıyor, sana anlatır gibi kendine anlatıyor ve saat üç olduğunda ikinci bölüme varmış oluyorsunuz.', 'radyo_iddia'],
      [N, 'Sarp başını sallıyor, “Tabii” diyor ve kupayı geri alıp kendi kupasının yanına koyuyor. Kapıda arkandan radyo sesiyle “Ilgaz şanslı” diyor. Yurda yürürken saat üçe geliyor, telefonun elinde.', 'radyo_ayril'],
      [N, 'Saat 03:17; Sarp’ın telefonu masada, seninki cebinde, kampüsün bütün telefonları aynı anda titriyor.'],
      [N, 'Fısıltı Kutusu bu sefer bir fotoğraf paylaşmış: kenarları bantlanmış eski bir ayakkabı kutusu, kapağı aralık, içinde onlarca zarf. Hepsinin üstünde aynı el yazısıyla aynı isim yazılı, ama isim bulanıklaştırılmış.'],
      [N, '“D Blok’ta biri sekiz yıldır aynı kişiye mektup yazıyor ve hiçbirini göndermiyor. Sekizinci sınıftan beri. İpucu: ikisi de Sivaslı, biri bu yıl geldi. Herkez tahmin etsin, biz söylemeyelim.”'],
      [N, 'Ekrandaki yazı bulanıklaşıyor; gözlerin değil, elin titriyor.'],
      [N, 'Ilgaz’ın cebindeki kâğıt geliyor aklına, kenarı yıpranmış, bantlanmış, “Bunu başka bir gün vereceğim.” Sekiz yıl.'],
      [N, 'O kâğıdı hemen görmek istemiştin ve Ilgaz şimdi değil, lütfen, bunun bir zamanı var demişti. Zamanı Fısıltı Kutusu seçti.', 'kagit_sordu'],
      [N, 'Ilgaz’a beklerim demiştin; o da o günü sekiz yıl beklemişti. Ama bekleyemeyen biri çıktı.', 'kagit_bekle'],
      [N, 'Ilgaz’ın elini tutup D Blok’un kapısına kadar yürümüştün, o kapıda bırakmıştı. Şimdi o kapının arkasındaki bir odadan bir ayakkabı kutusu altı bin kişinin ekranında.', 'el_tuttu'],
      [N, 'Yorumlar akıyor: “Sivaslı biri bu yıl geldi... 214 değil mi?” “Pencereye çakıl atan çocuk!” “Ben onları kantinde gördüm, el eleydiler.” “Sekiz yıl, ölüyorum.” Biri bir kalp atıyor, biri kusan bir surat.'],
      [N, 'Fotoğraf bir odanın içinden, bir yatağın altından çekilmiş; kutunun arkasında bir yatak ayağı ve yanında bir terlik görünüyor. Sarı bir terlik.'],
      [N, 'Sarı terlik, sarı bere, sarı kılıf.'],
      [N, 'D Blok, 108; Ilgaz ve Barış. Bu kutuyu kim görebilir, Ilgaz’ın yatağının altını kim bilir?'],
      [N, 'Telefonun yine titriyor ama Ilgaz’dan hiçbir şey yok. Annenden sabahın üçünde bir mesaj: “Uyuyor musun? Ilgaz’ın annesi aradı. Bir şey olmuş. Ne olmuş?” Annen bile biliyor; annelerin istihbarat ağı yine haberi senden önce almış.'],
      [N, 'Fotoğrafı büyütüyorsun. Zarfların üstündeki isim bulanık ama harf sayısı belli, senin adının harf sayısı. Bir zarfın köşesinde yapıştırılmamış, yalnızca üstüne konmuş bir pul var; gönderilmek üzereyken vazgeçilmiş bir zarf.'],
      [N, 'Yatağın ayağının yanında ucu kopuk, sarı bantla sarılmış bir şarj kablosu da var. Barış’ın mı, Ilgaz’ın mı? Bu kampüste herkesin kablosu kopuk, bu bir kanıt değil, bir yaşam biçimi.'],
      [N, 'Saat 03:21 ve Ilgaz’ın çevrimiçi göstergesi yeşil yanıyor. Yazmıyor, sadece orada. Ne yapacaksın?']],
      ipucu: 'Ilgaz’ın sırrı şimdi herkesin. Ona nasıl ulaştığın, o sırrın neye dönüşeceğini belirler: bir utanca mı, başka bir şeye mi.',
      choices: [
        { t: 'Ilgaz’ı ara. Açmazsa bir daha ara.', to: 'e6', set: 'ilgaz_ara5', guven: { ilgaz: +1 } },
        { t: 'D Blok’a git. Şimdi. Kapı kapalıysa pencereye çakıl at.', to: 'e6', set: 'dblok_git', guven: { ilgaz: +1, nurten: -1 } },
        { t: 'Gönderinin altına kendi adınla yaz: “Sekiz yıl bir şey saklamak suç değil. Onu çalmak suç.”', to: 'e6', set: 'yorum_yazdi', guven: { baris: -1 } }] },

    e6: { set: 'bahce', mood: 'safak', on: ['ilgaz'], lines: [
      [N, 'Arıyorsun; çalıyor, çalıyor, açılmıyor. Bir daha arıyorsun ve dördüncüde açılıyor ama hiçbir şey söylemiyor, yalnızca nefesini duyuyorsun. Sonra: “Çimlerdeyim. Büyük ağaç. Gelme.” Kapatıyor; sen gidiyorsun.', 'ilgaz_ara5'],
      [N, 'Yurdun kapısı kapalı, Nurten Abla nöbette değil ve gece görevlisi seni bırakmıyor. Arka merdivendeki yangın kapısından çıkıyorsun, alarm bozuk olduğu için çalmıyor. D Blok’un önüne vardığında Ilgaz’ın penceresi karanlık; yerden bir çakıl alıyorsun ama atmadan telefonun titriyor: “Penceremde değilim. Çimlerdeyim.”', 'dblok_git'],
      [N, 'Yorumunu kendi adınla yazıp gönderiyorsun ve bir dakikada yüz beğeni, ardından yüz cevap geliyor; birinde “Sen o kişisin zaten!” yazıyor. Telefonun titriyor, Ilgaz: “Okudum. Teşekkür ederim. Ama keşke yazmasaydın.” Sonra: “Çimlerdeyim.”', 'yorum_yazdi'],
      [N, 'Sabahın beşinde kampüsün büyük çimi çiy içinde, gökyüzü griden morluğa dönüyor. Grubun ağacının altında biri battaniyesiz, çiyin içinde oturuyor.'],
      [N, 'Ilgaz, montunun fermuarı çenesine kadar çekili, kucağında fotoğraftaki kenarları bantlı ayakkabı kutusu. Kapağı kapalı ve onu iki eliyle, tıpkı Haydar Bey’in pastayı tuttuğu gibi tutuyor.'],
      [N, 'Yanına oturuyorsun, ıslak çimen kotunun içine geçiyor. Ilgaz sana değil, kutunun kapağına bakıyor.'],
      ['ilgaz', 'Barış biliyordu. Bir tek Barış. Geçen ay yatağın altından şarj aleti ararken buldu. “Bu ne kanka” dedi. Ben “Eski ödevler” dedim. Güldü. Bir daha sormadı. Bir daha sormadı sandım.'],
      [N, 'Sesi dümdüz, hiç yükselmiyor; bu Ilgaz’ın en kızgın sesi. Sekizinci sınıfta da böyleydi, bağırmazdı, düzleşirdi.'],
      ['ilgaz', 'Bir de annem biliyor. Annem görmüş, bir kere, yazın. Senin annene söylemiş olabilir. Annelerin de bir Fısıltı Kutusu var. Telefonda. Her akşam.'],
      [N, 'Kendi şakasına gülmüyor. Kutunun kapağındaki bandı tırnağıyla kaldırıp yeniden bastırıyor; kaldırıyor, bastırıyor.'],
      [N, 'Uzakta yemekhanenin kapısı açılıyor ve gece çalışanları çıkıp sigara yakıyor. Biri Ilgaz’ı tanıyıp telefonunu çıkarıyor, yanındaki bir şey söyleyince telefon cebe geri giriyor. Ilgaz bunu görüp kutuyu biraz daha göğsüne çekiyor.'],
      ['ilgaz', 'Bunları sana hiç vermeyecektim belki. Belki verecektim. Mezuniyette. Ya da düğününde. Ya da hiç. Bunu ben seçecektim. Bir tek bunu ben seçecektim.'],
      [N, 'Kutuyu dizlerinin üstünde çeviriyor ve yan tarafında, sekizinci sınıfın çocuk el yazısıyla yazılmış iki kelime beliriyor: “Açma. Ciddiyim.”'],
      [N, 'Ilgaz’ın atkısı, kafeden döndüğünüz o akşamdan beri hâlâ boynunda. Ilgaz fark edip bir an atkıya bakıyor, sonra gözlerini kaçırıyor.', 'kapi_ilgaz'],
      [N, 'Bir gece önce Sarp’ın stüdyosundaydın. Ilgaz bunu bilmiyorsa bile yüzünden okuyor gibi; uykusuz bir gece, başka bir kahvenin kokusu.', '!radyo_ayril'],
      [N, 'Uzaktan bir güvenlik görevlisi feneriyle size bakıp fenerini indiriyor ve yürüyüp gidiyor. Sabahın beşinde çimenin üstünde iki öğrenci ve bir ayakkabı kutusu; bu kampüste bu bir güvenlik sorunu sayılmıyor.'],
      [N, 'Ilgaz’ın cebindeki telefon durmadan titriyor; bir kez bakıyor, annesi, açmıyor. Telefonu ters çevirip çimenin üstüne koyuyor ve ekranı çiyle ıslanıyor.'],
      [N, 'Gökyüzü bir ton daha açılıyor, ilk kuş ötüyor. Kutu Ilgaz’ın dizlerinde. Ne yapacaksın?']],
      ipucu: 'Sekiz yıllık bir kutu, bir sabah, bir soru. Bu an aranızdaki her şeyi değiştirebilir; ya da her şeyi olduğu gibi bırakabilir.',
      choices: [
        { t: '“Bir tanesini okuyabilir miyim? Sen seç hangisi.”', to: 'e7', set: 'mektup_oku', guven: { ilgaz: +1 } },
        { t: '“Boş ver Ilgaz. Bir hafta sonra kimse hatırlamaz. Önemli değil.”', to: 'e7', set: 'mektup_onemsiz', guven: { ilgaz: -1 } },
        { t: 'Atkının ucunu ellerinin arasında tut: “Ben de sana hiç söylemediğim bir şey yazdım. Bir kere. Göndermedim.”', to: 'e7', set: 'mektup_itiraf', guven: { ilgaz: +1 }, toast: 'Ilgaz kutunun bandını bıraktı.' }] },

    e7: { set: 'kafe', on: ['ilgaz', 'baris'], lines: [
      [N, 'Ilgaz bir süre hiçbir şey demiyor, sonra bandı kaldırıp kapağı açıyor ve zarfların arasından en eskisini, en sarısını çekiyor. Sana uzatmıyor, kendisi açıp düz bir sesle okuyor: “Bugün bisikletten düştüm. Sen güldün. Ben de güldüm. Dizim kanıyordu ama sen güldüğün için acımadı.” Sesi kırılıyor; zarfı geri koyuyor.', 'mektup_oku'],
      [N, 'Ilgaz başını çevirip sana uzun uzun bakıyor. “Önemli değil. Tamam” diyor, kutuyu koltuğunun altına alıp kalkıyor, üstünden çiy dökülüyor. “Sekiz yıl önemli değil.” Yürümeye başlıyor, sen de arkasından gidiyorsun.', 'mektup_onemsiz'],
      [N, 'Ilgaz’ın elleri bandın üstünde duruyor. Sana dönüp “Ne yazdın?” diye soruyor ve sesi artık düz değil. Cevap vermiyorsun, o da üstelemiyor; kutuyu ikinizin arasına, çimenin üstüne koyuyor. Bir süre ikiniz de kutuya bakıyorsunuz, sonra güneş doğuyor.', 'mektup_itiraf'],
      [N, 'Sabah dokuzda kantindesiniz; Ilgaz kahvaltı istemedi ama onu buraya sen sürükledin. Masada iki çay, iki simit var, kutu ise fermuarı sonuna kadar çekili çantasında.'],
      [N, 'Kantinde herkes başını çevirip fısıldıyor: “O mu?” “O.” “Sivaslı olan.” “Öbürü de o.” Ilgaz çayından başını kaldırmıyor, sen de kaldırmıyorsun.'],
      [N, 'Kapı açılıyor ve sarı bere beliriyor; Barış elinde iki poğaça ve iki çaylık bir tepsiyle, yüzünde her zamanki kocaman gülümsemeyle doğruca masanıza geliyor. Ama gülümseme masaya iki adım kala donuyor.'],
      ['baris', 'Kanka. Kanka, bak. Ben değilim. Yemin ederim ben değilim. Kutuyu bir kere gördüm, o kadar. Bir kere. Kimseye söylemedim. Herkeze yemin ederim.'],
      [N, 'Tepsiyi masaya bırakınca çaylar sallanıyor, biri devriliyor. Barış devrilen çayı peçeteyle silmeye çalışıyor ve daha çok yayıyor.'],
      [N, 'Ilgaz başını kaldırıyor; yüzü düz, en kızgın hâlinde.'],
      ['ilgaz', 'Fotoğraf benim yatağımın altından çekilmiş. Yanında senin terliğin var. Sarı terlik. Kampüste kaç sarı terlik var Barış?'],
      ['baris', 'Ben her yere terlik bırakırım! Odada benim terliğim her yerde! Senin yatağının altında da var, banyoda da var, bir tane de koridorda kayıp! Bu bir kanıt değil!'],
      [N, 'Barış’ın gözleri kızarmış, gece uyumamış; mor halkalar her zamankinden koyu, terlemiş saçları beresinin altından alnına yapışmış. Bu kantinde ilk kez Barış’ın yüzünde bir şaka yok ve şaka olmayınca yüzü çok genç görünüyor.'],
      [N, 'Semaverin başındaki kadın çay doldurmayı bırakmış, kasadaki çocuk zili çalmıyor; tavandaki televizyonda yemek programının şefi sessizce bir hamuru ikiye bölüyor.'],
      [N, 'Kantin susmuş, herkes dinliyor ve biri telefonunu kaldırıyor. Kapının oradan Su’nun sesi geliyor, “İndir onu!”; koşarak gelip telefonu kaldıranın elini indiriyor, sonra masaya dönüyor. Gözleri kızarmış, o da gece uyumamış.'],
      [N, 'Barış’ın gruba atıp sildiği o mesajı hatırlıyorsun, 03:19, “Uyuyamıyorum. Herkez uyuyor mu?”', 'baris_cevrimici'],
      [N, 'Ilgaz’ın kantinde masaya serdiği kâğıtlar geliyor aklına; kırk iki gönderi, kırmızı daireler, herkez. Telefonunda o kâğıtların fotoğrafları duruyor.', 'herkez_buldu'],
      [N, 'Ilgaz’la kâğıtların üstünde el ele tutmuş, bu ikimizin arasında demiştiniz, şimdilik. O şimdilik bitiyor.', 'herkez_sir'],
      ['baris', 'Ben herkezi... herkesi... Ya ben bunu yapmam! Ilgaz benim kankam! Ben onun laptopunda yaşıyorum! Ben onun... Ya ben pilav yapıyorum gece üçte, o kadar!'],
      [N, 'Sesi çatlıyor ve kantinin bütün gözleri onun üstünde. Elini sarı kılıflı telefonun durduğu cebine götürüp çekiyor, götürüp çekiyor. Ilgaz ayağa kalkmış ve sen ikisinin arasındasın. Ne yapacaksın?']],
      ipucu: 'İki arkadaş, bir kanıt gibi duran bir terlik. Kimin yanında durduğun bu grubun ne olacağını belirler; bir telefon her şeyi gösterebilir ya da hiçbir şeyi.',
      choices: [
        { t: 'Ilgaz’ın yanına geç: “Barış, git. Şimdi. Sonra konuşuruz.”', to: 'e7b', set: 'kavga_ilgaz', guven: { ilgaz: +1, baris: -1 } },
        { t: 'Barış’ın omzuna elini koy: “Terlik kanıt değil. Oturun. İkiniz de.”', to: 'e7b', set: 'kavga_baris', guven: { baris: +1, ilgaz: -1 } },
        { t: 'Elini uzat: “Barış. Telefonunu ver. Sadece bak, sonra geri vereyim.”', to: 'e7b', set: 'telefon_iste', guven: { baris: -1 }, toast: 'Barış bir adım geri attı.' }] },

    e7b: { set: 'bahce', mood: 'gece', on: ['su'], lines: [
      [N, 'Barış önce sana, sonra Ilgaz’a, sonra tepsiye bakıyor ve beresini çıkarıp elinde buruşturuyor. “Tamam” diyor, bir çocuk sesiyle, ve tepsiyi bırakıp gidiyor. Masada iki poğaça ve devrilmiş bir çay kalıyor; Ilgaz poğaçalardan birini neden yediğini bilmeden yiyor.', 'kavga_ilgaz'],
      [N, 'Barış oturuyor, Ilgaz oturmuyor; bir süre ayakta kalıp çantasını alıyor ve kapıda sana dönüyor: “Sen hep herkesi korursun. Ben de herkesin içindeyim galiba.” Gidiyor. Barış başını masaya koyuyor, beresi yerde kalıyor.', 'kavga_baris'],
      [N, 'Barış bir adım geri atıp telefonunu göğsüne bastırıyor. “Hayır. Bu benim telefonum. Benim annem var içinde. Benim... Hayır.” Koşar adım kantinden çıkıyor ve sarı bere masanın kenarında kalıyor. Ilgaz önce bereye, sonra sana bakıp “Gördün mü?” diyor; ne gördüğünüzü ikiniz de bilmiyorsunuz.', 'telefon_iste'],
      [N, 'Akşam kampüsün çimleri karanlık, lambaların altında sarı halkalar var. Grubun ağacının altında biri dizlerini göğsüne çekmiş oturuyor: Su.'],
      [N, 'Telefonu yanında, çimenin üstünde, ekranı aşağı ve pembe kılıfı yukarı bakıyor. Ağlamış, ağlamayı bitirmiş; gözlerinin altındaki rimeli silmeye çalışırken yaymış.'],
      [N, 'Seni görünce bu sefer silmeye çalışmıyor, yalnızca yer açıyor ve yanına oturuyorsun.'],
      ['su', 'Ilgaz’ın kutusu. Barış’ın yüzü. Gülay Hoca’nın arabası. Ekin’in babası. Hepsi bir ayda. Bu hesap bir ayda bu kampüsü yaktı. Ve ben her gece açıp okudum. Her gece. Bir tek gece bile kapatmadım.'],
      [N, 'Elini çimenin üstünde gezdirip bir çimen yaprağını koparıyor ve parmaklarının arasında yuvarlıyor.'],
      ['su', 'Ben bir şey yaptım. Kötü bir şey. Ekin’le ilgili. Ben... Ben sadece korktum. Ekin beni bir yerde gördü ve ben korktum ki...'],
      [N, 'Duruyor ve ağzını kapatıyor. Çimen yaprağı parmaklarının arasında ezilmiş, yeşil bir leke bırakmış; Su o lekeye bakıyor.'],
      ['su', 'Hiçbir şey. Unut. Gerçekten. Çok kritik değil. Yorgunum sadece. Teyzem bekliyor. Uzak oturuyor, gitmem lazım. İki otobüs, bir metrobüs.'],
      [N, 'İki otobüs, bir metrobüs; oysa Nişantaşı yürüme mesafesi. Su bunu söylediğini fark ediyor ve bu sefer düzeltmiyor, düzeltmeye gücü yok.'],
      [N, 'Telefonunu çimenden alıyor, başparmağı yine eksik taşın yerinde. Kalkmak için dizlerini bırakıyor ama kalkmıyor. Ne yapacaksın?']],
      ipucu: 'Su bir şey itiraf etmenin eşiğinde. Onu tutmak, zorlamak ya da bırakmak; o itirafın ne zaman ve kime yapılacağını değiştirir.',
      choices: [
        { t: 'Ona sarıl. Hiçbir şey sorma.', to: 'e8', set: 'su_sarildi', guven: { su: +1 } },
        { t: '“Ne yaptın Su? Ekin’e ne yaptın? Söyle.”', to: 'e8', set: 'su_bastir', guven: { su: -1 } },
        { t: '“Hazır olduğunda. Ben buradayım. Otobüse kadar yürüyelim.”', to: 'e8', set: 'su_zaman', guven: { su: +1 } }] },

    e8: { set: 'kafe', mood: 'gece', on: ['remzi'], son: true, lines: [
      [N, 'Su’ya sarılıyorsun. Önce kaskatı kalıyor, sonra bütün ağırlığıyla omzuna çöküyor; ağlamıyor, sadece uzun uzun nefes alıyor. Ayrıldığında “Teşekkür ederim, bunu hiç kimse yapmadı” diyor, ama hangisini kastettiğini söylemiyor.', 'su_sarildi'],
      [N, 'Su’nun yüzü kapanıyor. “Hiçbir şey” diyor, bu sefer sert, ve kalkıp telefonunu çantasına atıyor. “Sen de onlar gibisin. Herkes bir şey öğrenmek istiyor. Kimse bir şey bilmek istemiyor.” Gidiyor; karanlıkta pembe kılıf bir an parlıyor.', 'su_bastir'],
      [N, 'Su başını sallıyor ve otobüs durağına kadar hiç konuşmadan yürüyorsunuz. Otobüse binmeden “Teyzem Esenyurt’ta oturuyor. Kimseye söyleme” diyor. Kapı kapanıyor ve Su buğulu camın arkasından el sallıyor.', 'su_zaman'],
      [N, 'Gün çok uzun geçiyor ve grup susuyor. İktisat’ın Kayıp Çocukları’ndaki son mesaj Barış’ın sabah attığı bir fotoğraf: başında kimse olmayan bir tencere pilav. Altında hiçbir şey yazmıyor, kimse cevap vermiyor.'],
      [N, 'Akşam Haydar Bey’den bir mesaj geliyor: “Pansiyondayım. Bugün çok yürüdüm. Ekin aramadı. Ben bekliyorum.” Bu sefer bir martı fotoğrafı bile yok.'],
      [N, 'Haydar Bey’e fırını söylemiştin ve Moda neresi diye sormuştu. Bütün gün Moda’da mı yürüdü, fırının önünden geçip camdan baktı mı, Remzi Usta’yı gördü mü?', 'haydar_firin'],
      [N, 'Haydar Bey’e kaydı söylemiştin; iki kere geldi çünkü Ekin iki iş yapıyordu. Bütün gün o cümleyle yürüdü, ki o cümle bir yol çantasından çok daha ağır.', 'haydar_kayit'],
      [N, 'Haydar Bey’den perşembe akşamına kadar iki gün istemiştin; bir gün geçti, bir gün kaldı.', 'haydar_sustu'],
      [N, 'Akşam Ilgaz’dan bir mesaj geliyor: “Kutuyu Barış’ın göremeyeceği bir yere koydum. Senin bilmeni istedim. Nereye koyduğumu değil. Koyduğumu.” Altında her zamanki nokta; okudum, ya da buradayım.'],
      [N, 'Gece yarısına doğru Sarp yazıyor: “Bu gece yayın yok. Hayatımda ilk kez program iptal ettim. Kayıttan bile değil. Herkes bir gece sessizliği hak ediyor.” Radyoyu açıyorsun, doksan sekiz nokta dört, yalnızca cızırtı.'],
      [N, 'Gece 214’te Profesör’ü suluyorsun, bir bardak, fazla değil. Mavi defter masada, lastiği takılı; üçüncü madde hâlâ yürürlükte.'],
      [N, 'Saat 03:17 ve bu gece de hiçbir şey gelmiyor, ikinci kez. Belki biri telefonunu kimseye vermemek için kaçtı, belki biri bir kutunun fotoğrafını çektiği için uyuyamıyor.'],
      [N, 'Gece ikide Ilgaz yazmış: “Barış odaya gelmedi. Yatağı boş. Terliği de yok. Kantinde bıraktığı bereyi masasına koydum.” Bir dakika sonra: “Ben hâlâ kızgınım. Ama yatağı boş olunca oda çok sessiz.”'],
      [N, 'Saat 04:02’de telefonun çalıyor; bilinmeyen bir sabit hat, bir kere çalıp susuyor, sonra bir daha. Açıyorsun.'],
      [N, 'Arkada bir hamur makinesinin uğultusu ve radyoda doksan sekiz nokta dördün gece tekrarı var; sonra kalın, uykulu bir ses.'],
      ['remzi', 'Profesör’ün sahibi misin? Remzi. Fırından. Numaranı Ekin’in kitabının arasındaki kâğıttan aldım. Kusura bakma, saat geç.'],
      [N, 'Kitabın arasına bıraktığın notun altına numaranı yazmıştın; yazmıştın ve unutmuşsun.', 'not_birakti'],
      [N, 'Numaranı nereden bulduğunu söylemiyor. Bir fırıncının her şeyi bilen bir yanı var, belki Nurten Abla’nın da öyle; bu şehirde gece çalışanlar birbirini tanıyor.', '!not_birakti'],
      [N, 'Remzi Usta’nın sesinde bir gecikme var, bir şeyi söylemeden önce iki kez düşünüyor; elli yıl hamur yoğurmuş bir adamın kelimeleri de yavaş kabarıyor.'],
      ['remzi', 'Zarf geldi. Bir saat önce. Ekin gelmedi, biri getirdi, kapıya bıraktı, gitti. Ben arkadaydım, görmedim kim. Zarfın üstünde 214 yazıyor. Başka bir şey yok.'],
      [N, 'Uğultu bir an kesiliyor ve ahizede Remzi Usta’nın nefesi duyuluyor. Arkada bir adamın sesi bir şey soruyor; Remzi Usta ahizeyi eliyle kapatıyor, ama tam kapatamıyor.'],
      ['remzi', 'Bir de... Bir adam var burada. Kapıda. Gece üçten beri. Ceketli, bıyıklı. Elinde kareli bir çanta. Bana Ekin’i soruyor. Hiçbir şey demedim. Ama zarfı gördü. Üstündeki 214’ü gördü. Şimdi oturmuş, zarfa bakıyor. Ben ne yapayım, evlat? Zarfı ona mı vereyim, sana mı saklayayım?']],
      gelecek: 'Bir zarf, üstünde 214. Fırının kapısında Ekin’in babası. O zarfta ne var ve kime yazıldı?' }
  }
};
