import { N } from '../_ortak.js';

// Oda 214 · Bölüm 5: "Mektup Kutusu"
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
    e0: { set: 'resmi_daire', bolum: 'Bölüm 5 · Mektup Kutusu', on: ['haydar', 'sarp'], lines: [
      [N, 'Öğrenci İşleri Daire Başkanlığı. Zemin kat. Uzun bir salon, bir sıra banko, bankoların üstünde numaralar. Duvarda kırmızı rakamlarla bir ekran: “47 · Banko 3.” Ekranın altında bir tabela: “Lütfen sıranızı bekleyiniz.”'],
      [N, 'Salon kalabalık. Harç dekontu uzatan öğrenciler, transkript bekleyen öğrenciler, bir annesiyle gelmiş, annesinin elini bırakmayan bir birinci sınıf. Herkes elinde bir kâğıt tutuyor. Herkesin kâğıdı bir şeyin kanıtı.'],
      [N, 'Haydar Bey en arka sıradaki plastik sandalyelerin birinde. Kareli yol çantası dizlerinin arasında. Plastik dosya kucağında: “Ekin, belgeler.” Seni görünce doğrulmuyor. Doğrulacak gücü yok gibi. Sadece elini kaldırıyor.'],
      [N, 'Ceketinin düğmeleri yanlış iliklenmiş. Bir düğme boşta. Bu sabah aceleyle giyinmiş. Ya da gece hiç çıkarmamış.'],
      ['haydar', 'Geldin. Gel otur. Bu sandalyeler insanı yer. Bir saattir oturuyorum, bir saattir kalkamıyorum.'],
      [N, 'Banko üçün arkasında Sarp. Lacivert ceket yok bugün; gri bir hırka, yakasında bir kimlik kartı: “Öğrenci Asistanı.” Radyo sesinin bir kimlik kartı var. Önündeki ekrana bakıyor ama tuşlara dokunmuyor.'],
      [N, 'Seni görünce gözleri bir saniye kapanıyor. Rahatlama ile korku arasında bir yerde. Sonra sıradaki öğrenciye dönüyor, dekontunu damgalıyor. Damga sesi salonda bir tokat gibi.'],
      [N, 'Dün gece Sarp sana yazmıştı. “Biri sistemde bir kaydı sormuş. Kimin olduğunu biliyorum.” Şimdi o biri, plastik bir sandalyede, ceketinin düğmeleri yanlış.', 'sarp_mesaj'],
      [N, 'Haydar Bey’e Ekin’in hastanede staj yaptığını söylemiştin. Gece nöbeti. Haydar Bey bu salonda bir hastane stajının belgesini aramaya gelmiş olabilir mi?', 'haydar_yalan'],
      [N, 'Haydar Bey’e gerçeği söylemiştin. Bir haftadır yurtta yok. O yüzden buraya gelmiş; belgeler bir insanı bulmanın tek yoluymuş gibi.', 'haydar_dogru'],
      [N, 'Ona söz vermiştin. Bu hafta. Getireceğim. Haydar Bey sana bakarken o sözün hâlâ ayakta olup olmadığını tartıyor.', 'soz_verdi'],
      ['haydar', 'Vakıf bir belge istemiş. Öğrenci belgesi. Ben getiriyim dedim. Kız bilgisayara baktı, sonra o çocuğu çağırdı. O çocuk da baktı. Bana “Amca, size bir şey söyleyemem” dedi. Kibar. Radyodaki gibi.'],
      [N, 'Dosyanın kapağını açıyor. İçinde Ekin’in bütün hayatı. Nüfus kayıt örneği. Lise diploması. Üniversite yerleştirme belgesi. Yıldız Vakfı’nın burs sözleşmesi, imzalı. Bir de bir fotoğraf: Ekin, küçük, bir kargaya ekmek veriyor.'],
      ['haydar', 'Kaydı, dedi. Kaydı ne? Kayıt bir şey değil mi? Ya vardır ya yoktur. Bir şey söylemiyor. Ben de bir şey anlamıyorum. Ben okumadım, yavrum. Ekin okudu. Bizim evde bir okuyan var.'],
      [N, 'Yanındaki sandalyede oturan birinci sınıf annesine fısıldıyor: “Anne, sesini alçalt.” Annesi alçaltmıyor. “Bu ne biçim sıra?” diyor. “Benim çocuğum burada sabahtan beri bekliyor.” Haydar Bey kadına bakıyor, başını sallıyor. İki veli, iki sandalye.'],
      [N, 'Sarp bir dekontu damgalarken damgayı yanlış yere vuruyor. Öğrenci itiraz ediyor. Sarp özür diliyor, yeni bir dekont istiyor. Elleri. Kemirilmiş tırnaklar. Bir kalem alıyor, bırakıyor, tekrar alıyor.'],
      [N, 'Ekrandaki numara değişiyor. “48 · Banko 3.” Sarp başını kaldırıyor. Sıradaki öğrenciye bakmıyor. Sana bakıyor. Bir şey istiyor. Ne istediğini sen de bilmiyorsun.'],
      [N, 'Dosyanın kenarından bir kâğıt daha taşıyor. Bir hastane çıkışı. Annenin adı. Tarih: nisan. Haydar Bey bunu da getirmiş; neden getirdiğini kendisi de bilmiyor olabilir. Bir dosya, ne olur ne olmaz diye her şeyi taşır.'],
      [N, 'Salonun kapısı açılıp kapanıyor. Soğuk bir hava giriyor. Haydar Bey ceketinin yakasını kaldırıyor. Yanlış iliklenmiş düğme yerinden oynuyor ama düzelmiyor.'],
      [N, 'Haydar Bey’in elleri dosyanın üstünde. Fotoğrafın üstünde. Karga ekmeği alıyor, Ekin gülüyor. Ne yapacaksın?']],
      ipucu: 'Sarp’ın elleri bağlı, Haydar Bey’in kalbi açık. Kimi koruyacağın, bugün kimin ne öğreneceğini belirler.',
      choices: [
        { t: 'Bankoya git: “Sarp. Söyle ona. Babası o.”', to: 'e1', set: 'sarp_soyle', guven: { sarp: -1 } },
        { t: 'Haydar Bey’in koluna gir: “Hadi bir çay içelim. Belgeler bekler.”', to: 'e1', set: 'haydar_cay', guven: { ekin: +1 } },
        { t: '“Haydar Bey, bunu Ekin’in kendisi anlatmalı. Biraz daha bekleyin.”', to: 'e1', set: 'haydar_bekle' }] },

    e1: { set: 'resmi_daire', on: ['sarp'], delil: 'kayit_dondurma', lines: [
      [N, 'Bankoya yürüyorsun. Sıradaki öğrenci itiraz edecek gibi oluyor, sonra yüzüne bakıp vazgeçiyor. Sarp seni dinliyor. Dudakları bir çizgi. “Söyleyemem” diyor. “Ama sana gösterebilirim. Ve sen ne yapacağına karar verirsin. Bu benim korkaklığım. Biliyorum.”', 'sarp_soyle'],
      [N, 'Haydar Bey’in koluna giriyorsun. Kolu hafif. Kalkarken dizleri çıtırdıyor. “Çay” diyor, “iyi olur.” Kapıya yürürken Sarp bankodan kalkıp bir iş arkadaşına bir şey söylüyor ve arka kapıdan seni işaretle çağırıyor. Haydar Bey’i koridordaki bankta oturtup gidiyorsun.', 'haydar_cay'],
      [N, 'Haydar Bey başını sallıyor, yavaşça. “Kendisi anlatsın” diyor. “Doğru. Ben de babama hiçbir şey anlatmadım. Kendi öğrendi.” Gözlerini kapatıyor. Sarp bankodan sana bakıp başıyla arka kapıyı işaret ediyor.', 'haydar_bekle'],
      [N, 'Arka koridor. Dosya dolapları, bir fotokopi makinesi, bir su sebili. Duvarda “Personel dışında girilmez” yazısı. Sarp kapıyı arkasından kapatıyor. Elinde bir tablet.'],
      ['sarp', 'Bunu gösterdiğim an işimi kaybedebilirim. Gösteriyorum. Çünkü o adam bir saattir orada oturuyor ve ben bir saattir dekont damgalıyorum. Ben de bir babanın oğluyum.'],
      [N, 'Tableti çeviriyor. Öğrenci bilgi sistemi. Bir isim. Ekin Aydemir. Fakülte: Fen. Bölüm: Moleküler Biyoloji ve Genetik. Sınıf: 2.'],
      [N, 'Ve en altta, kırmızı bir kutucuk içinde: “Kayıt durumu: Donduruldu. Bahar yarıyılı. Gerekçe: Ailevi ve maddi zorunluluk. Dilekçe tarihi: 27 Nisan.”'],
      [N, 'Kırmızı kutucuğun altında bir satır daha: “Güz yarıyılı: Kayıt yenilenmedi.”'],
      ['sarp', 'Okulda değil. Bahar döneminden beri. Dondurma bir dönemlik. Güzde kaydını yenilemesi lazımdı. Yenilemedi. Teknik olarak şu an öğrenci değil. Ama bir dönem daha dondurabilir. Ya da ocakta başvurursa geri dönebilir. Kapı kapalı değil. Aralık.'],
      [N, 'Remzi Usta’nın fırınındaki listede yazan cümle aklına geliyor: “Dekan, ilkbahar başvurusu, son tarih: ocak.” Ekin kapıyı biliyor. Kapıya doğru yürüyor. Tek başına.'],
      [N, 'Fısıltı Kutusu yalan söylememişti. “214’te okumayan biri yatıyor.” Ama yalnızca yarısını söylemişti. Gece vardiyasını söylememişti. Battaniyeyi. Hastaneden çıkan anneyi.'],
      [N, 'Sarp ekranı kaydırıyor. Bir sayfa daha. Gelen evrak. Bir yazı. Antetli. “Yıldız Eğitim Vakfı. Konu: Bursiyerimiz Ekin Aydemir’in öğrencilik durumu hakkında bilgi talebi.” Tarihi: geçen salı.'],
      ['sarp', 'Vakıf geçen hafta yazdı. Ekin gittiğinin ertesi günü. Biri vakfa bir şey söylemiş olmalı. Ya da vakıf her dönem sorar. Bilmiyorum. Bu yazıya bu hafta cevap verilecek. Cevabı ben yazmıyorum. Ama ben sisteme giriyorum. Ne zaman gireceğimi ben seçiyorum.'],
      [N, 'Sesi titriyor. Tableti tutan eli titriyor. Radyodaki ses hiçbir zaman titremezdi. Bu salonda, bu koridorda, gri bir hırkayla, Sarp başka biri.'],
      [N, 'Vakıf bursu kesilen bir öğrenciden ne ister? Geri ödeme. Mavi defterdeki sütun. “Yıldız.” Her ay. “Dokunulmadı.” Ekin parayı hiç harcamamış olabilir mi?'],
      [N, 'Sarp tableti bir an kendine çeviriyor. Ekin’in fotoğrafına bakıyor. Kayıt fotoğrafı. “Bu fotoğrafı çekerken yanındaydım” diyor. “Kayıt haftası. Önümüzde sırada. Fotoğrafçıya ‘Gülümseyeyim mi?’ diye sordu. Adam ‘Siz bilirsiniz’ dedi. Ekin gülümsedi. Bütün yıl o gülümsemeyle dolaştı kartında.”'],
      [N, 'Fotokopi makinesi kendi kendine bir sayfa basıyor. Kimsenin istemediği bir sayfa. Boş. Sarp sayfayı alıp katlıyor, cebine koyuyor. Bir alışkanlık. Belki hep boş sayfaları katlayıp saklıyor.'],
      [N, 'Kapının dışından Haydar Bey’in öksürüğü geliyor. Kuru, uzun. Sarp tableti göğsüne bastırıyor. Ne yapacaksın?']],
      ipucu: 'Vakfa gidecek cevap Ekin’in borcunu, belki geleceğini belirleyecek. Sarp sana bir yetki verdi; onu nasıl kullandığın, Sarp’ı da etkiler.',
      choices: [
        { t: '“Girişi birkaç gün geciktir. Ekin’e zaman lazım. Sadece birkaç gün.”', to: 'e2', set: 'vakif_geciktir', guven: { ekin: +1, sarp: +1 } },
        { t: '“Doğrusunu gir. Ne zaman gerekiyorsa. Senin işin seni korusun.”', to: 'e2', set: 'vakif_dogru', guven: { sarp: +1 } },
        { t: '“Vakfa Ekin’i kim söyledi? Yazıda bir isim var mı?”', to: 'e2', set: 'vakif_kim' }] },

    e2: { set: 'kafe', on: ['haydar'], lines: [
      [N, 'Sarp tableti indiriyor. Uzun bir nefes. “Birkaç gün” diyor. “Cuma. Cumadan sonra giremem, sistem kendiliğinden düşürür.” Başını kaldırıp sana bakıyor. “Bu ikimizin cürmü artık. Ortak.” Bunu söylerken gülümsemeye çalışıyor ve neredeyse başarıyor.', 'vakif_geciktir'],
      [N, 'Sarp sana bakıyor. Uzun. “Senin işin seni korusun” diye tekrar ediyor. “Bunu bana kimse söylemedi.” Tableti kapatıyor. “Doğrusunu gireceğim. Ama ne zaman gireceğimi sana söylemeyeceğim. O kadarı benim.”', 'vakif_dogru'],
      [N, 'Sarp yazıyı büyütüyor. İsim yok. Ama bir ayrıntı var: yazının altında “Bilgi notu: Vakfımıza ulaşan bir ihbar üzerine.” Tarih: Ekin gittiği gün. Sabah. “Biri Fısıltı’dan önce ya da hemen sonra vakfa da yazmış” diyor Sarp. “Aynı gece. Aynı kişi olabilir.”', 'vakif_kim'],
      [N, 'Kantin. Öğle saati. Kalabalık. Semaverin önünde kuyruk. Haydar Bey’i köşedeki masaya oturtmuşsun. Önünde bir çay, bir poğaça. Poğaçayı ikiye bölmüş, yarısını sana itmiş. Yemiyor.'],
      [N, 'Kantinin televizyonunda bir yemek programı. Sesi kısık. Haydar Bey ekrana bakıyor, bir şefin hamur yoğurduğunu izliyor. “Ekin hamuru iyi yoğurur” diyor birden. “Annesinden öğrendi. Pide. Bayramlarda.”'],
      [N, 'Hamuru Remzi Usta’dan iyi yoğurur. Bunu ona söylemedim, şımarmasın. Remzi Usta’nın sesi kafanda. Haydar Bey hiçbir şey bilmeden, doğruyu söylüyor.'],
      [N, 'Masanın yanından iki öğrenci geçiyor. Biri telefonundaki bir şeyi ötekine gösteriyor. Fırının fotoğrafı. Sen, bankta. Öğrenci seni tanıyor, telefonu hemen indiriyor. Haydar Bey fark etmiyor. Poğaçanın kenarını kopartıyor.'],
      [N, 'Haydar Bey poğaçanın kopardığı parçasını çay tabağının kenarına koyuyor. Bir parça daha koparıyor, onu da koyuyor. Tabağın kenarında küçük bir poğaça çiti. Yemek değil bu; ellerini meşgul etmek.'],
      [N, 'Kantinin kapısından Nurten Abla giriyor. Öğle arası. Elinde bir sefer tası. Haydar Bey’i görünce yönünü değiştirip masanıza geliyor, sefer tasını masaya bırakıyor. “Mercimek” diyor. “Evden. Siz otelde ne yersiniz bilmem.” Haydar Bey ayağa kalkıyor, eğiliyor. Nurten Abla “Oturun” diyor ve gidiyor.'],
      ['haydar', 'Bak yavrum. Ben okumadım ama aptal değilim. O çocuk bana bir şey söyleyemedi. Sen bana çay içirdin. Ekin bir haftadır telefonunu açmıyor. Sen biliyorsun.'],
      [N, 'Sana bakıyor. Ekin’in gözleri. Sonuna kadar açık. Hiçbir şey saklamayan.'],
      ['haydar', 'Ben babamdan bir şey sakladım bir kere. Askerde. Bir arkadaşım öldü, yazmadım. Babam öğrendi, iki yıl benimle konuşmadı. Saklanana değil, saklayana kızdı. Ben Ekin’e kızmam. Ama sana kızarım belki. Belki de kızmam. Bilmiyorum.'],
      [N, 'Fırına bıraktığın not. “Baban burada. Ben de buradayım.” Ekin o notu okudu mu? Okuduysa şu an ne yapıyor?', 'not_birakti'],
      [N, 'Telefonunda üç fotoğraf. Battaniye, kitap, defter. Haydar Bey’e gösterebilirsin. Göstermemek için cebindeki elini telefondan çekiyorsun.', 'foto_cekti'],
      [N, 'Elindeki tablet ekranı kafanın içinde hâlâ yanıyor. Kırmızı kutucuk. “Donduruldu. Ailevi ve maddi zorunluluk.” Ailevi. Bu adamın karısının hastalığı. Bu adamın işsizliği. Bu masada.'],
      [N, 'Haydar Bey çay bardağını iki eliyle tutuyor. Bekliyor. Kantinin gürültüsü bir an çekiliyor, sanki bütün masalar bu masaya kulak vermiş gibi. Ne yapacaksın?']],
      ipucu: 'Bir babaya ne kadar söylersen o kadar ağır taşır; ne kadar saklarsan, Ekin o kadar yalnız kalır. Ekin’in kendi ağzından duyması mümkün mü?',
      choices: [
        { t: '“Ekin geceleri Moda’da bir fırında çalışıyor. Size para yollamak için.”', to: 'e2b', set: 'haydar_firin', guven: { ekin: -1 } },
        { t: '“Ekin baharda kaydını dondurmuş. Annesi hastalandığında. Kimseye söyleyememiş.”', to: 'e2b', set: 'haydar_kayit', guven: { ekin: -1 } },
        { t: '“Biliyorum. Ama Ekin’e söz verdim. Size Ekin’in kendisini getireceğim. Bana iki gün verin.”', to: 'e2b', set: 'haydar_sustu', guven: { ekin: +1 } }] },

    e2b: { set: 'bahce', on: ['gulay'], lines: [
      [N, 'Haydar Bey bir şey demiyor. Bardağı masaya bırakıyor. Ellerine bakıyor. Kalın, çatlak, toprak rengi. “Fırın” diyor. “Benim çocuğum gece hamur yoğuruyor. Benim için.” Kalkıyor. Çantasını alıyor. “Moda neresi?” diye soruyor. Cevap vermiyorsun. Gidiyor.', 'haydar_firin'],
      [N, 'Haydar Bey’in gözleri dolmuyor. Kuruyor. “Annesi hastalanınca” diyor. “Ben işten çıkarılınca.” Bir süre sessiz. “O ay burs iki kere geldi. Ben sevindim. Hacı rahmetli bayram ikramiyesi yolladı sandım.” Gözlerini kapatıyor. “İki kere geldi çünkü Ekin iki iş yapıyordu.”', 'haydar_kayit'],
      [N, 'Haydar Bey seni uzun uzun süzüyor. Sonra başını sallıyor. “İki gün” diyor. “Perşembe akşamı. Sonra otobüse biner, köye dönerim ve hiçbir şey sormam. Ya da sorarım. Bilmiyorum.” Poğaçanın yarısını sana bırakıp gidiyor.', 'haydar_sustu'],
      [N, 'Öğleden sonra. Kampüsün arka tarafı. Fen fakültesine giden yol. Yolun iki yanında çınarlar, yaprakları sararmış, yarısı yerde. Yürürken yapraklar ayakkabılarının altında çıtırdıyor.'],
      [N, 'Yolun kenarındaki bankta biri oturuyor. Gri ceket, kalemle tutturulmuş topuz, dizlerinin üstünde bir yığın sınav kâğıdı. Bir elinde kırmızı kalem. Gülay Hoca. Kâğıt okumuyor. Ağaçlara bakıyor.'],
      [N, 'Fısıltı Kutusu’nun fotoğrafı aklına geliyor. Otopark. Bir araba. Direksiyona dayanmış bir baş. Bu kadın o fotoğraftaki kadın. Şimdi bir bankta, ağaçlara bakıyor.'],
      [N, 'Seni görüyor. Kaçmak için çok geç. Başıyla yanındaki boşluğu gösteriyor. Oturuyorsun. Sınav kâğıtlarının en üstünde bir isim görüyorsun. Seninki değil. Ama altındaki not kırk iki.'],
      ['gulay', 'Kaktüslü öğrenci. Kâğıdın ortalarda bir yerde. Ne iyi ne kötü. Eğrinin tam ortası. Bu bazen en zor yerdir. Kimse sana bakmaz.'],
      [N, 'Kırmızı kalemi kâğıdın kenarına bırakıyor. Kalemin kapağı yok. Ucu kâğıda küçük bir kırmızı nokta bırakıyor.'],
      ['gulay', 'Fotoğrafı gördün. Herkes gördü. Biliyorum. Ben de gördüm. İlk kez kendimi dışarıdan gördüm. Arabanın camından. Yirmi iki yıldır bu kampüsteyim, kimse beni ağlarken görmemişti. Şimdi altı bin kişi gördü.'],
      [N, 'Sesi sınıftaki ses değil. Daha alçak, daha yavaş. Bir kelimeyi bitirdikten sonra bir sonrakine geçmeden bekliyor.'],
      ['gulay', 'Fen fakültesinin yönetim kurulundayım bu yıl. Kayıt komisyonu. Her ocak masama bir sürü dilekçe gelir. Kaydını donduran, dönemeyen, geri dönmek isteyen çocuklar. Bazılarının dilekçesi bir sayfa. Bazılarınınki tek bir cümle.'],
      [N, 'Sana bakmıyor. Bunu kime anlattığını biliyor mu? 214’ü biliyor mu? Ağaçlardan bir yaprak düşüyor, sınav kâğıtlarının üstüne konuyor. Gülay Hoca onu almıyor.'],
      ['gulay', 'Bir öğrenci geçen bahar bana bir soru sordu. Moleküler biyolojiden. İktisatla ilgisi yoktu. Koridorda yakaladı. Kaydını dondurursa sınav haklarının ne olacağını sordu. Ben de anlattım. Adını sormadım. Sorsam keşke.'],
      [N, 'Fırının arka odasındaki notlar. “Hocaya sor.” Hangi hocaya? Ekin’in iktisat hocasıyla ne işi olabilir? Kayıt komisyonu. Ocak.'],
      [N, 'Gülay Hoca kırmızı kalemi tekrar eline alıyor. Bir kâğıda dönüyor. Ama gözü kâğıtta değil. Ne yapacaksın?']],
      ipucu: 'Gülay Hoca yalnızca bir hoca değil; bir kapının anahtarı olabilir. Ona ne sorduğun, o kapının kime açılacağını belirler.',
      choices: [
        { t: '“Bir arkadaşım için soruyorum. Ocakta dönmek isteyen biri ne yapmalı?”', to: 'e3', set: 'gulay_sor', guven: { ekin: +1 } },
        { t: '“O fotoğraf için üzgünüm. Kimse onu görmemeliydi.”', to: 'e3', set: 'gulay_teselli' },
        { t: '“O öğrencinin adı Ekin. Bir fırında çalışıyor. Hâlâ ders çalışıyor.”', to: 'e3', set: 'gulay_ekin', guven: { ekin: -1 } }] },

    e3: { set: 'bahce', on: ['su', 'baris'], lines: [
      [N, 'Gülay Hoca kalemi bırakıyor. “Bir dilekçe” diyor. “Tek sayfa. Gerekçesi açık. Belge olursa iyi olur: hastane, iş, ne varsa. Ocak sonuna kadar. Komisyona gelir. Ben okurum.” Bir an duruyor. “Arkadaşın iyi bir dilekçe yazsın. Kötü dilekçeleri de okurum ama.”', 'gulay_sor'],
      [N, 'Gülay Hoca sana dönüyor. Bir şey söylemiyor. Sonra elini uzatıp koluna bir kez, çok hafifçe dokunuyor. Hemen çekiyor. “Kaktüsü sulamayı unutma” diyor. Kırmızı kalemi alıp ilk kâğıda bir not yazıyor: elli sekiz.', 'gulay_teselli'],
      [N, 'Gülay Hoca’nın yüzü kıpırdamıyor. “Ekin” diyor. Kalemiyle sınav kâğıdının kenarına küçük bir harf yazıyor: E. “Dilekçesi gelirse” diyor, “önüme geldiğini fark etmeyeceğim kadar dikkatli okurum.” Ne demek istediğini anlamıyorsun. Belki o da tam anlamıyor.', 'gulay_ekin'],
      [N, 'Akşamüstü. Kampüsün büyük çimi. Kasım güneşi alçak ve turuncu. Çimlerin üstünde battaniyeler, kitaplar, termoslar. Birileri frizbi atıyor; frizbi her seferinde bir çantanın üstüne düşüyor.'],
      [N, 'Grubun battaniyesi her zamanki ağacın altında. Su oturmuş, sırtı ağaca yaslı, telefonu elinde. Barış yanında, sırtüstü yatmış, beresi gözlerinin üstünde. Ilgaz yok. Derste.'],
      [N, 'Su seni görünce telefonunu hemen ters çeviriyor. Kılıfı görünüyor. Pembe. Soluk pembe, kenarları biraz aşınmış, köşesinde küçük bir taş eksik.'],
      [N, 'Fırın fotoğrafının sol alt köşesindeki pembe bulanıklık. Bir kılıf kenarı olabilir. Bir kol ucu olabilir. Kampüste kaç pembe kılıf var? Yüz? İki yüz?'],
      [N, 'Su’nun profilinde gördüğün öne çıkan hikâye: “Sabah Rutini.” Kapak fotoğrafı bir deniz kenarında bir gün doğumu.', 'su_hikaye'],
      [N, 'Moda’dan Su’yu aramıştın, sabahın yedisinde. Sesi uyanıktı. “Hiç gitmedim” demişti. Çok hızlı.', 'su_aradi'],
      [N, 'Kütüphanede Su’yu Moda’ya davet etmiştin. “Moda çok erken için fazla uzak” demişti. Uzak. Esenyurt’tan mı?', 'su_davet'],
      [N, 'Battaniyenin üstünde Barış’ın sarı kılıflı telefonu duruyor. Ekranı açık, şarj oluyor; bir powerbanka bağlı. Pembe bir powerbank. Su’nun powerbankı. Bu ikisi kavgalı ama kablolar barışık.'],
      ['su', 'Gel otur. Ne oldu? Yüzün bembeyaz. Ekin’in babası mı? Herkes konuşuyor. Öğrenci işlerinde bir amca ağlamış diyorlar.'],
      ['baris', 'Ağlamamış. Ben gördüm. Ağlamadı. Oturuyordu. Bazı insanlar oturarak ağlar. Annem öyle.'],
      [N, 'Barış beresini gözünden kaldırmadan konuşuyor. Sesi her zamankinden kısık. Kantindeki kavgadan beri Su’yla arası soğuk; ama şimdi aynı battaniyede, aynı ağacın altında. Battaniyenin iki ucunda.'],
      [N, 'Su telefonunu bir eliyle tutuyor, öbür elinin başparmağı pembe kılıfın kenarında, eksik taşın yerinde dolaşıyor. Dolaşıyor. Dolaşıyor.'],
      ['su', 'Fırın fotoğrafı çok kötü. Senin için çok kötü. Ben yorum yazdım, “Bu kişi sadece simit alıyordu” diye. Yüz beğeni aldı. Bu gerçekten çok kritik, insanlar hemen yargılıyor.'],
      [N, 'Bunu söylerken sana bakmıyor. Frizbiye bakıyor. Frizbi yine bir çantaya düşüyor. Ne yapacaksın?']],
      ipucu: 'Bir renk, bir sabah, bir telaş. Su’ya şimdi yüklenmek de, susup not almak da, ondan yardım istemek de; Su’nun sana ne kadar yakın kalacağını belirler.',
      choices: [
        { t: '“Su, o fotoğrafın köşesinde pembe bir şey var. Senin kılıfın gibi.”', to: 'e4', set: 'su_yuzles', guven: { su: -1 } },
        { t: 'Hiçbir şey deme. Kılıfın rengini, eksik taşı, Su’nun parmağını aklına yaz.', to: 'e4', set: 'su_not' },
        { t: '“Remzi Usta’nın fırınına kötü yorumlar yağıyor. Bana yardım et, düzeltelim.”', to: 'e4', set: 'su_yardim', guven: { su: +1 }, toast: 'Su telefonunu hemen açtı.' }] },

    e4: { set: 'okul', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Su’nun başparmağı duruyor. “Pembe” diyor. “Kampüsün yarısının kılıfı pembe.” Telefonu çantasına sokuyor. Kalkıyor. “Senin için yorum yazdım” diyor, sesi yükselerek. “Sen bana bunu mu diyorsun?” Gidiyor. Barış beresini kaldırıp onun arkasından bakıyor. Sonra sana. “Vay” diyor sadece.', 'su_yuzles'],
      [N, 'Bir şey demiyorsun. Pembe kılıf. Eksik taş. Dolaşan başparmak. Su bir süre sonra telefonunu açıp bir hikâye çekiyor: güneş, çimen, kendi yüzü. Konum etiketine “Nişantaşı” yazıyor. Çimenin üstünde, kampüste otururken.', 'su_not'],
      [N, 'Su telefonunu açıyor. Fırının sayfasına giriyor. Kötü yorumları okuyor; yüzü kızarıyor. Sonra yazmaya başlıyor. Uzun bir yorum. “Bu fırın elli yıldır bu sokakta. Ben her sabah...” Duruyor. Siliyor. Baştan yazıyor: “Bu fırın elli yıldır bu sokakta.” Beş yıldız. Sonra sessizce bir tane daha, başka bir hesaptan.', 'su_yardim'],
      [N, 'Gece yarısı. Radyo Kuzey. Kampüsün iletişim fakültesinin bodrum katı. Koridor boyunca kablolar, eski afişler, bir kahve makinesi. Kapının üstünde kırmızı bir ışık: “Yayında.” Işık sönük.'],
      [N, 'Stüdyo küçük. İki mikrofon, bir mikser, duvarlarda süngerler. Masada iki kupa, bir paket bisküvi ve bir İstatistik kitabı. Kitabın sayfaları kenarlarından kabarmış; çok açılıp kapanmış.'],
      [N, 'Sarp mikserin başında, kulaklığı boynunda. Gri hırkası sandalyenin arkasında. Gömleğinin kolları yine dirseğe kadar sıvanmış. Seni görünce kulaklığını çıkarıyor, masaya koyuyor.'],
      ['sarp', 'Program kayıttan yayında bu gece. Ben canlı olamıyorum. Bugünden sonra olamıyorum. O adamın yüzünü gördükten sonra mikrofona “Bu bir ders değil” diyemem.'],
      [N, 'Kafede ona İstatistik çalışacağınızı söylemiştin, radyoda, gece yarısından sonra. Kupaların ikisi de dolu. Biri senin için.', 'sarp_radyo'],
      [N, 'Kafedeki her şeyin o kafede kalacağını söylemiştin. Sarp’ın bu gece seni buraya çağırması, o sözün karşılığı.', 'sarp_sir'],
      [N, 'Kafede ona işini Ekin’den önemli mi tuttuğunu sormuştun. Sarp bunu unutmamış. Bugün o soruya bir tabletle cevap verdi.', 'sarp_bask'],
      [N, 'Kitabı açıyor. Bir sayfa. Normal dağılım. Bir çan eğrisi. Eğrinin altına kalemle çizilmiş küçük bir adam. Eğrinin en ucunda, en sağda, tek başına duruyor.'],
      ['sarp', 'Ekin çizdi bunu. Geçen yıl. Bu benim, dedi. Herkes ortada, sen en uçta. Ortalamadan üç standart sapma uzakta. İyi anlamda mı kötü anlamda mı diye sordum. “İkisi de” dedi.'],
      [N, 'Kitabın kenarlarında iki el yazısı. Biri düzgün, eğik, üç renkli: Ekin. Biri dağınık, sert, hep aynı mavi tükenmez: Sarp. Sayfalar boyunca birbirine cevap veriyorlar.'],
      ['sarp', 'Final altı hafta sonra. Geçersem şubatta bir şirkette başlıyorum. Babamın arkadaşının şirketi. Babam beni radyoda hiç dinlemedi. Ama o şirkette çalıştığımı herkese anlatacak. Geçemezsem... Geçemezsem ben de Ekin gibi bir yerde, bir şeyi saklayarak yaşarım.'],
      [N, 'Masanın köşesinde bir yığın dinleyici mesajı. Kâğıda basılmış, zımbalanmış. En üstteki: “Gece Yarısı Treni lütfen. Neden: makinist uyanık.” Tarih: geçen yıl. Altında bir imza yok. Ama el yazısı üç renk kalemle; her kelime ayrı renk.'],
      [N, 'Sarp kâğıdı görüyor, senin gördüğünü görüyor. Kâğıdı yığının altına itmiyor. Olduğu yerde bırakıyor. “Hepsini saklıyorum” diyor. “Ekin’in bütün istekleri bu yığında. Yüz yetmiş iki gece.”'],
      [N, 'Kupayı sana uzatıyor. Kahve. Üstünde süt köpüğü yok bu sefer. Sade. Acı. Parmakları kupanın sapında seninkilere değiyor. Çekmiyor.'],
      [N, 'Mikserin üstündeki ışıklar yeşil ve kırmızı yanıp sönüyor. Kayıttan yayın akıyor. Sarp’ın dünkü sesi şu anda bütün kampüse “Bu bir ders değil” diyor. Bugünkü Sarp, aynı odada, sesini alçaltmış, sadece sana konuşuyor.'],
      [N, 'Kitabın son sayfasına biri bir şey yazmış. Üç renk. “Sarp, geçeceksin. Ben söylüyorum. Ortalamadan üç sapma uzakta olan, isterse ortalamaya da gelir. E.” Sarp bu sayfayı açmıyor. Ama kitabı her kapattığında eli o sayfanın üstünde bir an duruyor.'],
      [N, 'Stüdyonun camından koridorun karanlığı görünüyor. Saat yarımı geçiyor. Bir kitap, iki kupa, bir çan eğrisi. Ne yapacaksın?']],
      ipucu: 'Sarp ilk kez yalnızca yorgun. Ona yaklaşmak, onu güldürmek ya da buradan çıkmak; her biri onunla aranızdaki eğriyi kaydırır.',
      choices: [
        { t: 'Sandalyeni ona yaklaştır, kitabı aranıza koy: “En uçtakiyle başlayalım.”', to: 'e5', set: 'radyo_yakin', guven: { sarp: +1 } },
        { t: '“İddiaya girelim. Finalden yetmiş alırsan bana bütün dönem kahve. Alamazsan ben sana.”', to: 'e5', set: 'radyo_iddia', guven: { sarp: +1 }, toast: 'Sarp elini uzattı. Sıkıştınız.' },
        { t: 'Kupayı bırak: “Geç oldu. Ilgaz’a söz verdim, yarın sabah erken kalkacağım.”', to: 'e5', set: 'radyo_ayril', guven: { ilgaz: +1, sarp: -1 } }] },

    e5: { set: 'okul', mood: 'gece', on: ['sarp?!radyo_ayril'], lines: [
      [N, 'Sandalyeni yaklaştırıyorsun. Kitap ikinizin dizlerinin üstünde. Sarp anlatıyor, sen soruyorsun; sonra sen anlatıyorsun, o soruyor. Bir ara omzu omzuna değiyor ve ikiniz de çekmiyorsunuz. Saat üçe geliyor. Kahve soğuyor. Çan eğrisi yavaş yavaş anlaşılıyor.', 'radyo_yakin'],
      [N, 'Sarp gülüyor. “Yetmiş mi? Ben dört yıldır elli beşi göremedim.” Ama elini uzatıyor. Sıkışıyorsunuz. Eli sıcak. Sonra kitabı açıp ilk sayfadan başlıyor, sana anlatır gibi kendine anlatıyor. Saat üç olduğunda ikinci bölümdesiniz.', 'radyo_iddia'],
      [N, 'Sarp başını sallıyor. “Tabii” diyor. Kupayı geri alıyor, kendi kupasının yanına koyuyor. Kapıda “Ilgaz şanslı” diyor arkandan. Sesi radyo sesi. Yurda yürürken saat üçe geliyor. Telefonun elinde.', 'radyo_ayril'],
      [N, 'Saat 03:17. Sarp’ın telefonu masada titriyor. Seninki cebinde. Aynı anda. Kampüsün bütün telefonları aynı anda.'],
      [N, 'Fısıltı Kutusu. Siyah zemin, beyaz harfler. Bu sefer bir fotoğraf var. Bir ayakkabı kutusu. Eski, kenarları bantlanmış. Kapağı aralık. İçinde zarflar. Onlarca zarf. Hepsinin üstünde aynı el yazısıyla aynı isim. İsim bulanıklaştırılmış.'],
      [N, '“D Blok’ta biri sekiz yıldır aynı kişiye mektup yazıyor ve hiçbirini göndermiyor. Sekizinci sınıftan beri. İpucu: ikisi de Sivaslı, biri bu yıl geldi. Herkez tahmin etsin, biz söylemeyelim.”'],
      [N, 'Telefonun ekranında yazı bulanıklaşıyor. Gözlerin değil; elin titriyor.'],
      [N, 'Ilgaz’ın cebindeki kâğıt. Kenarı yıpranmış, bantlanmış. “Bunu başka bir gün vereceğim.” Sekiz yıl.'],
      [N, 'O kâğıdı şimdi görmek istemiştin. Ilgaz “Şimdi değil, lütfen” demişti. “Bunun bir zamanı var.” Zamanı Fısıltı Kutusu seçti.', 'kagit_sordu'],
      [N, 'Ilgaz’a beklerim demiştin. Başka bir gün. Ilgaz o günü sekiz yıl beklemişti. Bekleyemeyen biri çıktı.', 'kagit_bekle'],
      [N, 'Ilgaz’ın elini tutmuştun, D Blok’un kapısına kadar. Kapıda bırakmıştı. Şimdi o kapının arkasında, bir odada, bir ayakkabı kutusu altı bin kişinin ekranında.', 'el_tuttu'],
      [N, 'Yorumlar akıyor. “Sivaslı biri bu yıl geldi... 214 değil mi?” “Pencereye çakıl atan çocuk!” “Ben onları kantinde gördüm, el eleydiler.” “Sekiz yıl, ölüyorum.” Biri bir kalp atıyor. Biri bir kusma emojisi.'],
      [N, 'Fotoğraf bir odanın içinden çekilmiş. Bir yatağın altından. Kutunun arkasında bir yatak ayağı, yatak ayağının yanında bir terlik. Sarı bir terlik.'],
      [N, 'Sarı terlik. Sarı bere. Sarı kılıf.'],
      [N, 'D Blok, 108. Ilgaz ve Barış. Bu kutuyu kim görebilir? Ilgaz’ın yatağının altını kim bilir?'],
      [N, 'Telefonun yine titriyor. Ilgaz değil. Ilgaz’dan hiçbir şey yok. Annenden bir mesaj, sabahın üçünde: “Uyuyor musun? Ilgaz’ın annesi aradı. Bir şey olmuş. Ne olmuş?” Annen bile biliyor.'],
      [N, 'Kutunun fotoğrafını büyütüyorsun. Zarfların üstündeki isim bulanık ama harf sayısı belli. Senin adının harf sayısı. Bir zarfın köşesinde bir pul var. Hiç yapıştırılmamış, sadece üstüne konmuş. Gönderilmek üzereyken vazgeçilmiş bir zarf.'],
      [N, 'Fotoğrafın arkasında, yatağın ayağının yanında, bir şarj kablosu. Ucu kopuk. Sarı bant sarılmış. Barış’ın kablosu mu, Ilgaz’ın mı? İkisinin de kablosu kopuk olabilir. Bu kampüste herkesin kablosu kopuk.'],
      [N, 'Saat 03:21. Ilgaz’ın çevrimiçi göstergesi yeşil. Yazmıyor. Sadece orada. Ne yapacaksın?']],
      ipucu: 'Ilgaz’ın sırrı şimdi herkesin. Ona nasıl ulaştığın, o sırrın neye dönüşeceğini belirler: bir utanca mı, başka bir şeye mi.',
      choices: [
        { t: 'Ilgaz’ı ara. Açmazsa bir daha ara.', to: 'e6', set: 'ilgaz_ara5', guven: { ilgaz: +1 } },
        { t: 'D Blok’a git. Şimdi. Kapı kapalıysa pencereye çakıl at.', to: 'e6', set: 'dblok_git', guven: { ilgaz: +1, nurten: -1 } },
        { t: 'Gönderinin altına kendi adınla yaz: “Sekiz yıl bir şey saklamak suç değil. Onu çalmak suç.”', to: 'e6', set: 'yorum_yazdi', guven: { baris: -1 } }] },

    e6: { set: 'bahce', mood: 'safak', on: ['ilgaz'], lines: [
      [N, 'Arıyorsun. Çalıyor. Çalıyor. Açılmıyor. Bir daha. Dördüncüde açılıyor. Hiçbir şey söylemiyor. Nefesini duyuyorsun. Sonra: “Çimlerdeyim. Büyük ağaç. Gelme.” Kapatıyor. Gidiyorsun.', 'ilgaz_ara5'],
      [N, 'Yurdun kapısı kapalı. Nurten Abla nöbette değil; gece görevlisi seni bırakmıyor. Arka merdivenden, yangın kapısından çıkıyorsun; alarm çalmıyor, bozuk. D Blok’un önüne varıyorsun. Ilgaz’ın penceresi karanlık. Yerden bir çakıl alıyorsun. Atmadan önce telefonun titriyor: “Penceremde değilim. Çimlerdeyim.”', 'dblok_git'],
      [N, 'Yazıyorsun. Gönderiyorsun. Adınla. Yorumun bir dakikada yüz beğeni alıyor, sonra yüz tane cevap. Bir tanesi: “Sen o kişisin zaten!” Telefonun titriyor. Ilgaz: “Okudum. Teşekkür ederim. Ama keşke yazmasaydın.” Sonra: “Çimlerdeyim.”', 'yorum_yazdi'],
      [N, 'Sabahın beşi. Kampüsün büyük çimi. Çiy her yerde. Gökyüzü griden morluğa dönüyor. Grubun ağacının altında, battaniyesiz, çiyin içinde biri oturuyor.'],
      [N, 'Ilgaz. Montunun fermuarı çenesine kadar. Kucağında bir ayakkabı kutusu. Fotoğraftaki kutu. Kenarları bantlı. Kapağı kapalı. İki eliyle tutuyor, Haydar Bey’in pastayı tuttuğu gibi.'],
      [N, 'Yanına oturuyorsun. Çimen ıslak, kotunun içine geçiyor. Ilgaz sana bakmıyor. Kutunun kapağına bakıyor.'],
      ['ilgaz', 'Barış biliyordu. Bir tek Barış. Geçen ay yatağın altından şarj aleti ararken buldu. “Bu ne kanka” dedi. Ben “Eski ödevler” dedim. Güldü. Bir daha sormadı. Bir daha sormadı sandım.'],
      [N, 'Sesi düz. Hiç yükselmiyor. Ilgaz’ın en kızgın sesi bu; sekizinci sınıfta da öyleydi. Bağırmazdı. Düzleşirdi.'],
      ['ilgaz', 'Bir de annem biliyor. Annem görmüş, bir kere, yazın. Senin annene söylemiş olabilir. Annelerin de bir Fısıltı Kutusu var. Telefonda. Her akşam.'],
      [N, 'Kendi şakasına gülmüyor. Kutunun kapağındaki bantı tırnağıyla kaldırıyor, sonra tekrar bastırıyor. Kaldırıyor, bastırıyor.'],
      [N, 'Uzakta bir kapı açılıyor. Yemekhane. Gece çalışanları çıkıyor, sigara yakıyor. Biri Ilgaz’ı tanıyor, telefonunu çıkarıyor, sonra yanındaki bir şey söylüyor ve telefon cebe geri giriyor. Ilgaz bunu görüyor. Kutuyu biraz daha göğsüne çekiyor.'],
      ['ilgaz', 'Bunları sana hiç vermeyecektim belki. Belki verecektim. Mezuniyette. Ya da düğününde. Ya da hiç. Bunu ben seçecektim. Bir tek bunu ben seçecektim.'],
      [N, 'Kutuyu dizlerinin üstünde çeviriyor. Kutunun yan tarafında, kalemle, çocuk el yazısıyla bir şey yazılı. Sekizinci sınıfın el yazısı: “Açma. Ciddiyim.”'],
      [N, 'Ilgaz’ın atkısı hâlâ sende. Kafeden döndüğünüz o akşamdan beri. Boynunda. Fark edip bir an atkıya bakıyor, sonra gözlerini kaçırıyor.', 'kapi_ilgaz'],
      [N, 'Bir gece önce Sarp’ın stüdyosundaydın. Ilgaz bunu biliyor mu? Bilmiyorsa bile yüzünden okuyabiliyor gibi. Uykusuz bir gece. Başka bir kahvenin kokusu.', '!radyo_ayril'],
      [N, 'Bir güvenlik görevlisi uzaktan feneriyle size bakıyor. Sonra fenerini indiriyor, yürüyüp gidiyor. Sabahın beşinde çimenin üstünde iki öğrenci ve bir ayakkabı kutusu; bu kampüste bu bir güvenlik sorunu değil.'],
      [N, 'Ilgaz’ın telefonu cebinde durmadan titriyor. Bakmıyor. Bir kez bakıyor, annesi. Açmıyor. Telefonu ters çevirip çimenin üstüne koyuyor. Ekranı çiyle ıslanıyor.'],
      [N, 'Gökyüzü bir ton daha açılıyor. İlk kuş. Kutu Ilgaz’ın dizlerinde. Ne yapacaksın?']],
      ipucu: 'Sekiz yıllık bir kutu, bir sabah, bir soru. Bu an aranızdaki her şeyi değiştirebilir; ya da her şeyi olduğu gibi bırakabilir.',
      choices: [
        { t: '“Bir tanesini okuyabilir miyim? Sen seç hangisi.”', to: 'e7', set: 'mektup_oku', guven: { ilgaz: +1 } },
        { t: '“Boş ver Ilgaz. Bir hafta sonra kimse hatırlamaz. Önemli değil.”', to: 'e7', set: 'mektup_onemsiz', guven: { ilgaz: -1 } },
        { t: 'Atkının ucunu ellerinin arasında tut: “Ben de sana hiç söylemediğim bir şey yazdım. Bir kere. Göndermedim.”', to: 'e7', set: 'mektup_itiraf', guven: { ilgaz: +1 }, toast: 'Ilgaz kutunun bandını bıraktı.' }] },

    e7: { set: 'kafe', on: ['ilgaz', 'baris'], lines: [
      [N, 'Ilgaz bir süre hiçbir şey demiyor. Sonra bandı kaldırıyor, kapağı açıyor. Zarfların arasından en eskisini, en sarısını çekiyor. Sana uzatmıyor. Kendisi açıp okuyor, yüksek sesle, düz bir sesle: “Bugün bisikletten düştüm. Sen güldün. Ben de güldüm. Dizim kanıyordu ama sen güldüğün için acımadı.” Sesi kırılıyor. Zarfı geri koyuyor.', 'mektup_oku'],
      [N, 'Ilgaz başını çeviriyor. Sana bakıyor. Uzun. “Önemli değil” diye tekrar ediyor. “Tamam.” Kutuyu koltuğunun altına alıp kalkıyor. Çimenden çiy dökülüyor. “Sekiz yıl önemli değil.” Yürümeye başlıyor. Arkasından gidiyorsun.', 'mektup_onemsiz'],
      [N, 'Ilgaz’ın elleri bandın üstünde duruyor. Sana dönüyor. “Ne yazdın?” diye soruyor. Sesi artık düz değil. Cevap vermiyorsun. O da üstelemiyor. Sadece kutuyu ikinizin arasına, çimenin üstüne koyuyor. Bir süre ikiniz de kutuya bakıyorsunuz. Sonra güneş doğuyor.', 'mektup_itiraf'],
      [N, 'Sabah dokuz. Kantin. Ilgaz kahvaltı istemedi ama sen onu kantine sürükledin. Masada iki çay, iki simit. Kutu Ilgaz’ın çantasında. Çantanın fermuarı sonuna kadar çekili.'],
      [N, 'Kantinde herkes başını çeviriyor. Fısıldar gibi. “O mu?” “O.” “Sivaslı olan.” “Öbürü de o.” Ilgaz çayından başını kaldırmıyor. Sen de kaldırmıyorsun.'],
      [N, 'Kapı açılıyor. Sarı bere. Barış. Elinde bir tepsi, tepside iki poğaça, iki çay. Doğruca masanıza geliyor, yüzünde her zamanki kocaman gülümseme. Ama gülümseme masaya iki adım kala donuyor.'],
      ['baris', 'Kanka. Kanka, bak. Ben değilim. Yemin ederim ben değilim. Kutuyu bir kere gördüm, o kadar. Bir kere. Kimseye söylemedim. Herkeze yemin ederim.'],
      [N, 'Tepsiyi masaya bırakıyor. Çaylar sallanıyor, biri devriliyor. Barış devrilen çayı peçeteyle silmeye çalışıyor, daha çok yayıyor.'],
      [N, 'Ilgaz başını kaldırıyor. Yüzü düz. En kızgın hâli.'],
      ['ilgaz', 'Fotoğraf benim yatağımın altından çekilmiş. Yanında senin terliğin var. Sarı terlik. Kampüste kaç sarı terlik var Barış?'],
      ['baris', 'Ben her yere terlik bırakırım! Odada benim terliğim her yerde! Senin yatağının altında da var, banyoda da var, bir tane de koridorda kayıp! Bu bir kanıt değil!'],
      [N, 'Barış’ın gözleri kızarmış. Gece uyumamış. Mor halkalar her zamankinden koyu. Beresinin altından terlemiş saçları alnına yapışmış. Bu kantinde ilk kez Barış’ın yüzünde bir şaka yok. Olmayınca yüzü çok genç görünüyor.'],
      [N, 'Semaverin başındaki kadın çay doldurmayı bırakmış. Kasadaki çocuk zili çalmıyor. Tavandaki televizyonda yemek programının şefi bir hamuru ikiye bölüyor, sessizce.'],
      [N, 'Kantin susmuş. Herkes dinliyor. Birisi telefonunu kaldırıyor. Su’nun sesi kapının oradan: “İndir onu!” Su koşarak geliyor, telefonu kaldıranın elini indiriyor, sonra masaya dönüyor. Gözleri kızarmış. Gece uyumamış.'],
      [N, 'Barış’ın grubunda attığı o mesajı hatırlıyorsun. Silinmiş. 03:19. “Uyuyamıyorum. Herkez uyuyor mu?”', 'baris_cevrimici'],
      [N, 'Ilgaz’ın kantinde masaya serdiği kâğıtlar. Kırk iki gönderi. Kırmızı daireler. Herkez. Telefonunda o kâğıtların fotoğrafları var.', 'herkez_buldu'],
      [N, 'Ilgaz’la kâğıtların üstünde el ele tutmuştun. “Bu ikimizin arasında. Şimdilik.” Şimdilik bitiyor.', 'herkez_sir'],
      ['baris', 'Ben herkezi... herkesi... Ya ben bunu yapmam! Ilgaz benim kankam! Ben onun laptopunda yaşıyorum! Ben onun... Ya ben pilav yapıyorum gece üçte, o kadar!'],
      [N, 'Sesi çatlıyor. Kantinin bütün gözleri üstünde. Sarı kılıflı telefonu cebinde. Elini cebine götürüyor, sonra çekiyor. Götürüyor, çekiyor. Ilgaz ayağa kalkmış. Sen ikisinin arasındasın. Ne yapacaksın?']],
      ipucu: 'İki arkadaş, bir kanıt gibi duran bir terlik. Kimin yanında durduğun bu grubun ne olacağını belirler; bir telefon her şeyi gösterebilir ya da hiçbir şeyi.',
      choices: [
        { t: 'Ilgaz’ın yanına geç: “Barış, git. Şimdi. Sonra konuşuruz.”', to: 'e7b', set: 'kavga_ilgaz', guven: { ilgaz: +1, baris: -1 } },
        { t: 'Barış’ın omzuna elini koy: “Terlik kanıt değil. Oturun. İkiniz de.”', to: 'e7b', set: 'kavga_baris', guven: { baris: +1, ilgaz: -1 } },
        { t: 'Elini uzat: “Barış. Telefonunu ver. Sadece bak, sonra geri vereyim.”', to: 'e7b', set: 'telefon_iste', guven: { baris: -1 }, toast: 'Barış bir adım geri attı.' }] },

    e7b: { set: 'bahce', mood: 'gece', on: ['su'], lines: [
      [N, 'Barış sana bakıyor. Sonra Ilgaz’a. Sonra tepsiye. Beresini çıkarıyor, elinde buruşturuyor. “Tamam” diyor. Sesi bir çocuk sesi. Gidiyor. Tepsiyi bırakıyor. İki poğaça, devrilmiş bir çay. Ilgaz poğaçalara bakıyor. Birini yiyor. Neden yediğini bilmiyor.', 'kavga_ilgaz'],
      [N, 'Barış oturuyor. Ilgaz oturmuyor. Bir süre ayakta kalıyor, sonra çantasını alıp çıkıyor. Kapıda duruyor, sana dönüyor: “Sen hep herkesi korursun. Ben de herkesin içindeyim galiba.” Gidiyor. Barış başını masaya koyuyor. Beresi yerde.', 'kavga_baris'],
      [N, 'Barış bir adım geri atıyor. Telefonunu göğsüne bastırıyor. “Hayır” diyor. Çok net. “Bu benim telefonum. Benim annem var içinde. Benim... Hayır.” Arkasını dönüp kantinden çıkıyor, koşar adım. Sarı bere masanın kenarında kalıyor. Ilgaz bereye bakıyor, sonra sana. “Gördün mü?” diyor. Ne gördüğünüzü ikiniz de bilmiyorsunuz.', 'telefon_iste'],
      [N, 'Akşam. Kampüsün çimleri karanlık. Lambaların altında sarı halkalar. Grubun ağacının altında biri oturuyor, dizlerini göğsüne çekmiş. Su.'],
      [N, 'Telefonu yanında, çimenin üstünde, ekranı aşağı. Pembe kılıf yukarıda. Ağlamış. Ağlamayı bitirmiş. Gözlerinin altında rimelin izi; silmeye çalışmış, yaymış.'],
      [N, 'Seni görünce silmeye çalışmıyor bu sefer. Sadece yer açıyor. Yanına oturuyorsun.'],
      ['su', 'Ilgaz’ın kutusu. Barış’ın yüzü. Gülay Hoca’nın arabası. Ekin’in babası. Hepsi bir ayda. Bu hesap bir ayda bu kampüsü yaktı. Ve ben her gece açıp okudum. Her gece. Bir tek gece bile kapatmadım.'],
      [N, 'Elini çimenin üstünde gezdiriyor. Bir çimen yaprağını koparıp parmaklarının arasında yuvarlıyor.'],
      ['su', 'Ben bir şey yaptım. Kötü bir şey. Ekin’le ilgili. Ben... Ben sadece korktum. Ekin beni bir yerde gördü ve ben korktum ki...'],
      [N, 'Duruyor. Ağzını kapatıyor. Çimen yaprağı parmaklarının arasında ezilmiş, yeşil bir leke bırakmış. Su o lekeye bakıyor.'],
      ['su', 'Hiçbir şey. Unut. Gerçekten. Çok kritik değil. Yorgunum sadece. Teyzem bekliyor. Uzak oturuyor, gitmem lazım. İki otobüs, bir metrobüs.'],
      [N, 'İki otobüs, bir metrobüs. Nişantaşı yürüme mesafesi. Su bunu söylediğini fark ediyor. Bu sefer düzeltmiyor. Düzeltmeye gücü yok.'],
      [N, 'Telefonunu çimenden alıyor. Kılıf parmaklarının arasında. Eksik taşın yerinde başparmağı. Kalkmak için dizlerini bırakıyor ama kalkmıyor. Ne yapacaksın?']],
      ipucu: 'Su bir şey itiraf etmenin eşiğinde. Onu tutmak, zorlamak ya da bırakmak; o itirafın ne zaman ve kime yapılacağını değiştirir.',
      choices: [
        { t: 'Ona sarıl. Hiçbir şey sorma.', to: 'e8', set: 'su_sarildi', guven: { su: +1 } },
        { t: '“Ne yaptın Su? Ekin’e ne yaptın? Söyle.”', to: 'e8', set: 'su_bastir', guven: { su: -1 } },
        { t: '“Hazır olduğunda. Ben buradayım. Otobüse kadar yürüyelim.”', to: 'e8', set: 'su_zaman', guven: { su: +1 } }] },

    e8: { set: 'kafe', mood: 'gece', on: ['remzi'], son: true, lines: [
      [N, 'Su’ya sarılıyorsun. Su önce kaskatı kalıyor. Sonra bütün ağırlığıyla omzuna çöküyor. Ağlamıyor. Sadece nefes alıyor, uzun uzun. Bir süre sonra ayrılıyor, “Teşekkür ederim” diyor, “bunu hiç kimse yapmadı” diyor. Hangisini, söylemiyor.', 'su_sarildi'],
      [N, 'Su’nun yüzü kapanıyor. “Hiçbir şey” diyor, bu sefer sert. Kalkıyor. Telefonunu çantasına atıyor. “Sen de onlar gibisin” diyor. “Herkes bir şey öğrenmek istiyor. Kimse bir şey bilmek istemiyor.” Gidiyor. Karanlıkta pembe kılıf bir an parlıyor.', 'su_bastir'],
      [N, 'Su başını sallıyor. Otobüs durağına kadar yürüyorsunuz. Hiç konuşmuyorsunuz. Durakta Su “Teyzem Esenyurt’ta oturuyor” diyor, otobüse binmeden. “Kimseye söyleme.” Kapı kapanıyor. Cam buğulu. Su camın arkasından el sallıyor.', 'su_zaman'],
      [N, 'Gün çok uzun geçiyor. Grup susuyor. İktisat’ın Kayıp Çocukları’nda son mesaj Barış’ın sabah attığı bir fotoğraf: bir tencere pilav, başında kimse yok. Altında hiçbir şey yazmıyor. Kimse cevap vermiyor.'],
      [N, 'Haydar Bey’den akşam bir mesaj: “Pansiyondayım. Bugün çok yürüdüm. Ekin aramadı. Ben bekliyorum.” Sadece bu. Bir martı fotoğrafı yok bu sefer.'],
      [N, 'Haydar Bey’e fırını söylemiştin. “Moda neresi?” diye sormuştu. Bütün gün Moda’da mı yürüdü? Fırının önünden geçti mi? Camdan baktı mı? Remzi Usta’yı gördü mü?', 'haydar_firin'],
      [N, 'Haydar Bey’e kaydı söylemiştin. “İki kere geldi çünkü Ekin iki iş yapıyordu.” Bütün gün o cümleyle yürüdü. Ne kadar ağır bir cümle.', 'haydar_kayit'],
      [N, 'Haydar Bey’den iki gün istemiştin. Perşembe akşamı. Bir gün geçti. Bir gün kaldı.', 'haydar_sustu'],
      [N, 'Ilgaz’dan bir mesaj, akşam: “Kutuyu Barış’ın göremeyeceği bir yere koydum. Senin bilmeni istedim. Nereye koyduğumu değil. Koyduğumu.” Altında bir nokta. Okudum demek. Ya da buradayım.'],
      [N, 'Sarp’tan bir mesaj, gece yarısına doğru: “Bu gece yayın yok. Hayatımda ilk kez program iptal ettim. Kayıttan bile değil. Herkes bir gece sessizliği hak ediyor.” Radyoyu açıyorsun. Doksan sekiz nokta dört. Cızırtı. Sadece cızırtı.'],
      [N, 'Gece. 214. Profesör’ü suluyorsun. Bir bardak. Fazla değil. Mavi defter masada. Lastiği takılı. Üçüncü madde.'],
      [N, 'Saat 03:17. Bu gece hiçbir şey gelmiyor. İkinci kez. Fısıltı Kutusu susuyor. Belki biri telefonunu kimseye vermemek için kaçtı. Belki biri bir kutunun fotoğrafını çektiği için uyuyamıyor.'],
      [N, 'Ilgaz’dan bir mesaj, gece ikide: “Barış odaya gelmedi. Yatağı boş. Terliği de yok. Kantinde bıraktığı bereyi masasına koydum.” Bir dakika sonra: “Ben hâlâ kızgınım. Ama yatağı boş olunca oda çok sessiz.”'],
      [N, 'Saat 04:02. Telefonun çalıyor. Bilinmeyen bir numara. Sabit hat. Bir kere çalıyor, susuyor. Sonra bir daha. Açıyorsun.'],
      [N, 'Arkada bir hamur makinesinin uğultusu. Radyo. Doksan sekiz nokta dört. Gece programının tekrarı. Kalın, uykulu bir ses.'],
      ['remzi', 'Profesör’ün sahibi misin? Remzi. Fırından. Numaranı Ekin’in kitabının arasındaki kâğıttan aldım. Kusura bakma, saat geç.'],
      [N, 'Kitabın arasına bıraktığın not. Numaran altında yazılı mıydı? Yazmıştın. Unutmuşsun.', 'not_birakti'],
      [N, 'Numaranı nereden bulduğunu söylemiyor. Bir fırıncının her şeyi bilen bir yanı var. Belki Nurten Abla’nın da öyle.', '!not_birakti'],
      [N, 'Remzi Usta’nın sesinde bir gecikme var. Bir şeyi söylemeden önce iki kez düşünüyor. Elli yıl hamur yoğurmuş bir adamın kelimeleri de yavaş kabarıyor.'],
      ['remzi', 'Zarf geldi. Bir saat önce. Ekin gelmedi, biri getirdi, kapıya bıraktı, gitti. Ben arkadaydım, görmedim kim. Zarfın üstünde 214 yazıyor. Başka bir şey yok.'],
      [N, 'Uğultu bir an kesiliyor. Remzi Usta’nın nefesi ahizede. Arkada başka bir ses. Bir adamın sesi. Bir şey soruyor. Remzi Usta ahizeyi eliyle kapatıyor, ama tam kapatamıyor.'],
      ['remzi', 'Bir de... Bir adam var burada. Kapıda. Gece üçten beri. Ceketli, bıyıklı. Elinde kareli bir çanta. Bana Ekin’i soruyor. Hiçbir şey demedim. Ama zarfı gördü. Üstündeki 214’ü gördü. Şimdi oturmuş, zarfa bakıyor. Ben ne yapayım, evlat? Zarfı ona mı vereyim, sana mı saklayayım?']],
      gelecek: 'Bir zarf, üstünde 214. Fırının kapısında Ekin’in babası. O zarfta ne var ve kime yazıldı?' }
  }
};
