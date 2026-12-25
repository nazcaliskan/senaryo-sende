import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 5: "Adressiz Zarf"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev o5_kayit, yan o5_yan. e3b süreli karar (varsayılan su_not).
//   e2 bölündü: vakıf kararı e2’de, kantin e2k’de. Arada g5ara (ara): bekleme salonunda Haydar Bey’in dosyası yere saçılmış; birinci sınıf karnesi
//     ve “Profesör” çizimi -> g5_dosya_topla / g5_dosya_eksik (e2k’de Haydar Bey anar)
//   e3 bölündü: Gülay Hoca e3’te, çimler e3b’de. Arada g5sohbet (sohbet): annen kuzenin attığı fırın fotoğrafını görmüş ->
//     g5_anne_dogru / g5_anne_yalan (e7b’de Su’nun teyzesiyle yan yana anılır)
export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['03:17’de Fısıltı Kutusu bir fotoğraf attı: fırın kapısında, bankta sen.'],
    ['Haydar Bey’e doğruyu söyledin: Ekin bir haftadır yurtta değil.', 'haydar_dogru'],
    ['Haydar Bey’e Ekin’in hastanede stajda olduğunu söyledin.', 'haydar_yalan'],
    ['Ekin’in kitabının arasına bir not bıraktın: “214.”', 'not_birakti'],
    ['Gece yarısı pastaya tek bir mum diktiniz.', 'g4_mum'],
    ['Pazartesi sabahı Haydar Bey aradı: Öğrenci İşleri “söyleyemem” demiş.']],
  gorevler: [
    { id: 'o5_kayit', ad: 'Ekin’in kaydı', alt: 'Öğrenci İşleri bir şey söylemiyor, vakıf belge istiyor. Ocak sonuna kadar bir kapı var.',
      adimlar: [{ id: 'vakif', ad: 'Vakfa zaman kazan' }, { id: 'dosya', ad: 'Haydar Bey’in dosyasını topla' }, { id: 'haydar', ad: 'Haydar Bey’e bir gerçeği söyle' }, { id: 'gulay', ad: 'Gülay Hoca’dan yolu öğren' }], gerek: 3,
      odul: { set: 'o5_kayit', guven: { ekin: +1 }, not: 'Gülay Hoca bir kâğıdın kenarına küçük bir E yazdı. Ocak sonu. Komisyon.' } },
    { id: 'o5_yan', ad: 'Kimse yalnız eve dönmesin', yan: true, alt: 'Gece çimlerde, stüdyoda, durakta. Herkesin bir otobüsü var.',
      adimlar: [{ id: 'anne', ad: 'Annene doğruyu yaz' }, { id: 'sarp', ad: 'Stüdyoda Sarp’ın yanında kal' }, { id: 'su', ad: 'Su’yu durağa kadar bırakma' }], gerek: 2,
      odul: { not: 'Su gece yarısı tek kelime yazacak: “Vardım.” Kimseye yazmadığı bir kelime.' } }],
  nodes: {
    g5soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Gece dört. Bir fırının kapısında bir adam. Ceketli, bıyıklı, dizlerinin arasında kareli bir çanta.'],
      [N, 'İçeride bir telefon çalıyor. Fırıncı ahizeyi eliyle kapatıyor, fısıldıyor.'],
      [N, 'Tezgâhın üstünde bir zarf. Üstünde üç rakam: 214.'],
      [N, 'Bu zarftan önce bir sıra numarası yanacak: kırk yedi. Pazartesi sabahı, Öğrenci İşleri.']],
      next: 'e0' },

    e0: { set: 'resmi_daire', bolum: 'Bölüm 5 · Adressiz Zarf', on: ['haydar', 'sarp'], lines: [
      [N, 'Pazartesi sabahı Öğrenci İşleri. Ekranda kırmızı rakamlar: “47, Banko 3.” Altında insanın sabrını ölçen tabela: “Lütfen sıranızı bekleyiniz.”'],
      [N, 'Ve en arka sırada Haydar Bey. Ekin’in babası, dosya kucağında, buraya kızının izini sürmeye gelmiş.'],
      [N, 'Kareli yol çantası dizlerinin arasında, dosyanın üstünde “Ekin, belgeler.” Seni görünce kalkmıyor, kalkacak hâli yok. Sadece elini kaldırıyor.'],
      [N, 'Ceketinin düğmeleri yanlış iliklenmiş, biri boşta kalmış. Ya bu sabah aceleyle giyinmiş ya da gece hiç çıkarmamış.'],
      ['haydar', 'Geldin. Gel otur. Bu sandalyeler insanı yer. Bir saattir oturuyorum, bir saattir kalkamıyorum.'],
      [N, 'Banko üçte Sarp oturuyor. Lacivert ceket yok. Gri hırka ve yakasında “Öğrenci Asistanı” kartı. Ekrana bakıyor ama tuşlara dokunmuyor.'],
      [N, 'Seni görünce gözlerini bir saniye kapatıyor. Rahatlama mı korku mu, belli değil. Sonra sıradakinin dekontunu damgalıyor. Damga sesi salonda tokat gibi.'],
      [N, 'Dün gece Sarp sana biri sistemde bir kaydı sormuş, kimin olduğunu biliyorum diye yazmıştı. Şimdi o biri, düğmeleri yanlış iliklenmiş bir ceketle, plastik bir sandalyede oturuyor.', 'sarp_mesaj'],
      [N, 'Haydar Bey’e Ekin’in hastanede gece stajı yaptığını söylemiştin. Şimdi buraya o stajın belgesini aramaya mı gelmiş?', 'haydar_yalan'],
      [N, 'Haydar Bey’e gerçeği söylemiştin: Ekin bir haftadır yurtta yok. O da belgeler bir insanı bulurmuş gibi buraya gelmiş.', 'haydar_dogru'],
      [N, 'Ona bu hafta getireceğim diye söz vermiştin. Haydar Bey sana bakarken o sözün hâlâ ayakta durup durmadığını tartıyor.', 'soz_verdi'],
      ['haydar', 'Vakıf bir belge istemiş. Öğrenci belgesi. Ben getiriyim dedim. Kız bilgisayara baktı, sonra o çocuğu çağırdı. O çocuk da baktı. Bana “Amca, size bir şey söyleyemem” dedi. Kibar. Radyodaki gibi.'],
      [N, 'Dosyayı açıyor. İçinde Ekin’in bütün hayatı: nüfus kaydı, lise diploması, yerleştirme belgesi, Yıldız Vakfı burs sözleşmesi. Bir de küçük Ekin’in bir kargaya ekmek verdiği bir fotoğraf.'],
      ['haydar', 'Kaydı, dedi. Kaydı ne? Kayıt bir şey değil mi? Ya vardır ya yoktur. Bir şey söylemiyor. Ben de bir şey anlamıyorum. Ben okumadım, yavrum. Ekin okudu. Bizim evde bir okuyan var.'],
      [N, 'Sarp bir dekontu damgalarken damgayı yanlış yere vuruyor, öğrenci itiraz ediyor, Sarp özür dileyip yeni bir dekont istiyor. Kemirilmiş tırnaklı elleri bir kalemi alıp bırakıyor, sonra yeniden alıyor.'],
      [N, 'Ekrandaki numara “48, Banko 3” oluyor. Sarp başını kaldırıyor ama sıradaki öğrenciye değil, sana bakıyor. Bir şey istiyor, neyi istediğini sen de bilmiyorsun.'],
      [N, 'Dosyadan nisan tarihli bir hastane çıkış belgesi taşıyor, annenin adıyla. Neden getirdi, kendisi de bilmiyordur. Dosya dediğin ne olur ne olmaz her şeyi taşır.'],
      [N, 'Salonun kapısı açılıp kapanınca soğuk bir hava giriyor. Haydar Bey ceketinin yakasını kaldırıyor. Yanlış iliklenmiş düğme yerinden oynuyor ama düzelmiyor.'],
      [N, 'Haydar Bey’in elleri dosyanın üstünde, kargaya ekmek veren Ekin’in fotoğrafının üstünde duruyor. Karga ekmeği alıyor, Ekin gülüyor. Ne yapacaksın?']],
      ipucu: 'Sarp’ın elleri bağlı, Haydar Bey’in kalbi açık. Kimi koruyacağın, bugün kimin ne öğreneceğini belirler.',
      choices: [
        { t: 'Bankoya git: “Sarp. Söyle ona. Babası o.”', to: 'e1', set: 'sarp_soyle', guven: { sarp: -1 } },
        { t: 'Haydar Bey’in koluna gir: “Hadi bir çay içelim. Belgeler bekler.”', to: 'e1', set: 'haydar_cay', guven: { ekin: +1 } },
        { t: '“Haydar Bey, bunu Ekin’in kendisi anlatmalı. Biraz daha bekleyin.”', to: 'e1', set: 'haydar_bekle' }] },

    e1: { set: 'resmi_daire', on: ['sarp'], delil: 'kayit_dondurma', lines: [
      [N, 'Bankoya yürüyorsun. Sıradaki öğrenci itiraz edecek oluyor, yüzüne bakıp vazgeçiyor. Sarp dudakları bir çizgi: “Söyleyemem. Ama gösterebilirim. Ne yapacağına sen karar verirsin. Bu benim korkaklığım, biliyorum.”', 'sarp_soyle'],
      [N, 'Haydar Bey’in koluna giriyorsun, kalkarken dizleri çıtırdıyor. “Çay iyi olur.” Kapıda Sarp arka kapıdan seni işaretle çağırıyor. Haydar Bey’i koridordaki banka oturtup gidiyorsun.', 'haydar_cay'],
      [N, 'Haydar Bey yavaşça başını sallıyor. “Kendisi anlatsın. Doğru. Ben de babama hiçbir şey anlatmadım. Kendi öğrendi.” Gözlerini kapatıyor. Sarp bankodan sana bakıp başıyla arka kapıyı işaret ediyor.', 'haydar_bekle'],
      [N, 'Arka koridorda dosya dolapları, bir fotokopi makinesi, bir su sebili ve duvarda “Personel dışında girilmez” yazısı var. Sarp kapıyı arkasından kapatıyor. Elinde bir tablet.'],
      ['sarp', 'Bunu gösterdiğim an işimi kaybedebilirim. Gösteriyorum. Çünkü o adam bir saattir orada oturuyor ve ben bir saattir dekont damgalıyorum. Ben de bir babanın oğluyum.'],
      [N, 'Tableti çeviriyor: öğrenci bilgi sistemi. İsim Ekin Aydemir, Fen Fakültesi, Moleküler Biyoloji ve Genetik, ikinci sınıf.'],
      [N, 'Ve en altta, kırmızı bir kutucuğun içinde: “Kayıt durumu: Donduruldu. Bahar yarıyılı. Gerekçe: Ailevi ve maddi zorunluluk. Dilekçe tarihi: 27 Nisan.”'],
      [N, 'Kırmızı kutucuğun altında bir satır daha var: “Güz yarıyılı: Kayıt yenilenmedi.”'],
      ['sarp', 'Okulda değil. Bahar döneminden beri. Dondurma bir dönemlik. Güzde kaydını yenilemesi lazımdı. Yenilemedi. Teknik olarak şu an öğrenci değil. Ama bir dönem daha dondurabilir. Ya da ocakta başvurursa geri dönebilir. Kapı kapalı değil. Aralık.'],
      [N, 'Remzi Usta’nın fırınındaki listede yazan cümle geliyor aklına, “Dekan, ilkbahar başvurusu, son tarih: ocak.” Ekin kapıyı biliyor ve o kapıya doğru tek başına yürüyor.'],
      [N, 'Fısıltı Kutusu yalan söylememişti, 214’te okumayan biri yatıyordu. Ama hikâyenin yalnızca yarısını söylemişti. Gece vardiyasını, battaniyeyi, hastaneden çıkan anneyi söylememişti.'],
      [N, 'Sarp ekranı kaydırınca gelen evrakta antetli bir yazı beliriyor: “Yıldız Eğitim Vakfı. Konu: Bursiyerimiz Ekin Aydemir’in öğrencilik durumu hakkında bilgi talebi.” Tarihi geçen salı.'],
      ['sarp', 'Vakıf geçen hafta yazdı. Ekin gittiğinin ertesi günü. Biri vakfa bir şey söylemiş olmalı. Ya da vakıf her dönem sorar. Bilmiyorum. Bu yazıya bu hafta cevap verilecek. Cevabı ben yazmıyorum. Ama ben sisteme giriyorum. Ne zaman gireceğimi ben seçiyorum.'],
      [N, 'Sesi de, tableti tutan eli de titriyor. Radyodaki ses hiç titremezdi. Bu koridorda, gri bir hırkayla Sarp bambaşka biri.'],
      [N, 'Vakıf, bursu kesilen bir öğrenciden ne ister? Geri ödeme. Mavi defterdeki sütun geliyor aklına, Yıldız, her ay, “Dokunulmadı.” Ekin o parayı hiç harcamamış olabilir mi?'],
      [N, 'Sarp tabletteki kayıt fotoğrafına bakıyor. “Bunu çekerlerken yanındaydım. Fotoğrafçıya gülümseyeyim mi diye sordu, adam siz bilirsiniz dedi. Gülümsedi. Bütün yıl o gülümsemeyle dolaştı.”'],
      [N, 'Kapının dışından Haydar Bey’in kuru, uzun öksürüğü geliyor. Sarp tableti göğsüne bastırıyor. Ne yapacaksın?']],
      ipucu: 'Vakfa gidecek cevap Ekin’in borcunu, belki geleceğini belirleyecek. Sarp sana bir yetki verdi. Onu nasıl kullandığın, Sarp’ı da etkiler.',
      choices: [
        { t: '“Girişi birkaç gün geciktir. Ekin’e zaman lazım. Sadece birkaç gün.”', to: 'e2', set: 'vakif_geciktir', guven: { ekin: +1, sarp: +1 }, adim: 'o5_kayit.vakif' },
        { t: '“Doğrusunu gir. Ne zaman gerekiyorsa. Senin işin seni korusun.”', to: 'e2', set: 'vakif_dogru', guven: { sarp: +1 } },
        { t: '“Vakfa Ekin’i kim söyledi? Yazıda bir isim var mı?”', to: 'e2', set: 'vakif_kim' }] },

    e2: { set: 'kafe', on: ['haydar'], lines: [
      [N, 'Sarp tableti indiriyor, uzun bir nefes. “Birkaç gün. Cumaya kadar. Sonra sistem kendi düşürür.” Başını kaldırıyor: “Bu artık ikimizin cürmü. Ortak.” Gülümsemeye çalışıyor, neredeyse beceriyor.', 'vakif_geciktir'],
      [N, 'Sarp sana uzun uzun bakıyor. “Senin işin seni korusun. Bunu bana kimse söylemedi” diyor ve tableti kapatıyor. “Doğrusunu gireceğim. Ama ne zaman gireceğimi sana söylemeyeceğim. O kadarı benim.”', 'vakif_dogru'],
      [N, 'Sarp yazıyı büyütüyor. İsim yok ama altta bir not var: “Vakfımıza ulaşan bir ihbar üzerine.” Tarih, Ekin’in gittiği sabah. “Biri Fısıltı’yla aynı gece vakfa da yazmış” diyor Sarp. “Aynı kişi olabilir.”', 'vakif_kim'],
      ], next: 'g5ara' },

    // Mini oyun (ara): bekleme salonunda Haydar Bey’in dosyası yere saçılmış.
    g5ara: { set: 'resmi_daire', lines: [
      [N, 'Bekleme salonuna dönüyorsun. Haydar Bey öksürük nöbetiyle su içmeye gitmiş. Dosyası sandalyeden kaymış, kâğıtlar yerde.'],
      [N, 'Numaratör kırk dokuzu gösteriyor. Haydar Bey dönmeden topla. “Ekin, belgeler.” Her şey burada, Ekin hariç.']],
      ipucu: 'Bir dosyadan düşen kâğıt yere yakın bir şeyin dibinde kalır. En değerlisi de en çok katlanmış olandır.',
      oyun: { tur: 'ara', soru: 'Haydar Bey dönmeden dosyanın kâğıtlarını topla.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'sira', ad: 'Sıra makinesi', t: 'Makinenin dibinde bir karne. Birinci sınıf. “Ekin okumayı çok sever.” Öğretmen kırmızıyla altını çizmiş.' },
          { yer: 'zemin', ad: 'Parlak zemin', t: 'Zeminde dört kere katlanmış bir çocuk çizimi. Gözlüklü bir karga. Altında yamuk harflerle: “Profesör.”' },
          { yer: 'islak', ad: 'Islak zemin levhası', bos: true, t: 'Levhanın yanında biri zaten kaymış, kalkıyor. Levha geç kalmış.' },
          { yer: 'tabela', ad: 'Yön tabelası', bos: true, t: '“Öğrenci İşleri, sağ.” Sağda duvar var.' },
          { yer: 'panjur', ad: 'Vezne panjuru', bos: true, t: 'Panjur iniyor. Saat on iki, öğle arası. Kırk yedi numara hâlâ bekliyor.' }],
        sonucMetni: { tamam: 'Karne de çizim de dosyada, en üstte. Haydar Bey koridorun ucunda, mendiliyle ağzını siliyor.', eksik: 'Haydar Bey koridorun ucunda beliriyor. Elinde boş bir su bardağı.' } },
      choices: [
        { t: 'Dosyayı Haydar Bey dönmeden topladın.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_dosya_topla', adim: 'o5_kayit.dosya' },
        { t: 'Dosya eksik kaldı.', to: 'g5ara_kotu', set: 'g5_dosya_eksik' }] },

    g5ara_iyi: { set: 'resmi_daire', on: ['haydar'], lines: [
      ['haydar', 'Karnesini buldun mu? Birinci sınıf. Hep yanımda taşırım. Okumayı çok sever, yazıyor orada.'],
      [N, 'Haydar Bey karneyi dosyanın en üstüne, çizimin üstüne koyuyor. Bir karga, bir karne. Kızı bu kadar.']],
      next: 'e2k' },

    g5ara_kotu: { set: 'resmi_daire', on: ['haydar'], lines: [
      ['haydar', 'Bir şey düştü galiba. Neyse. Ekin bulur. Ekin her şeyi bulur.'],
      [N, 'Haydar Bey dosyayı kapatıp kucağına alıyor. Sıra makinesinin dibinde katlanmış bir kâğıt kalıyor. Görmüyor.']],
      next: 'e2k' },

    e2k: { set: 'kafe', on: ['haydar'], lines: [
      [N, 'Öğle saatinde kantin kalabalık, semaverin önünde kuyruk var. Haydar Bey’i köşedeki masaya oturtmuşsun. Önünde bir çay ve ikiye bölüp yarısını sana ittiği bir poğaça duruyor, kendisi yemiyor.'],
      [N, 'Haydar Bey dosyayı açıp karneyi bir kere daha düzeltiyor. “Ekin okumayı çok sever” satırı en üstte.', 'g5_dosya_topla'],
      [N, 'Haydar Bey dosyayı karıştırıyor. “Karnesi yok. Birinci sınıf karnesi.” Sonra kapatıyor. “Ekin bulur.”', 'g5_dosya_eksik'],
      [N, 'Kantinin televizyonunda sesi kısık bir yemek programı oynuyor ve Haydar Bey bir şefin hamur yoğurmasını izliyor. “Ekin hamuru iyi yoğurur” diyor birden, “Annesinden öğrendi. Pide. Bayramlarda.”'],
      [N, 'Remzi Usta’nın sesi kafanda yankılanıyor: hamuru benden iyi yoğurur, bunu ona söylemedim, şımarmasın. Haydar Bey hiçbir şey bilmeden doğruyu söylüyor.'],
      [N, 'Yandan geçen bir öğrenci telefonundaki fırın fotoğrafını arkadaşına gösteriyor. Bankta sen. Seni tanıyınca telefonu hemen indiriyor. Haydar Bey fark etmiyor.'],
      [N, 'Kopardığı parçayı çay tabağının kenarına koyuyor, bir parça daha koparıp onu da koyuyor. Tabağın kenarında küçük bir poğaça çiti yükseliyor. Bu yemek değil, ellerini meşgul etmek.'],
      [N, 'Nurten Abla elinde sefer tasıyla geliyor. “Mercimek. Evden. Otelde ne yersiniz bilmem.” Haydar Bey kalkıp eğiliyor. Nurten Abla “Oturun” deyip gidiyor.'],
      ['haydar', 'Bak yavrum. Ben okumadım ama aptal değilim. O çocuk bana bir şey söyleyemedi. Sen bana çay içirdin. Ekin bir haftadır telefonunu açmıyor. Sen biliyorsun.'],
      [N, 'Sana Ekin’in gözleriyle, sonuna kadar açık, hiçbir şey saklamayan gözlerle bakıyor.'],
      ['haydar', 'Ben babamdan bir şey sakladım bir kere. Askerde. Bir arkadaşım öldü, yazmadım. Babam öğrendi, iki yıl benimle konuşmadı. Saklanana değil, saklayana kızdı. Ben Ekin’e kızmam. Ama sana kızarım belki. Belki de kızmam. Bilmiyorum.'],
      [N, 'Fırına bıraktığın notu düşünüyorsun, “Baban burada. Ben de buradayım.” Ekin o notu okudu mu, okuduysa şu an ne yapıyor?', 'not_birakti'],
      [N, 'Telefonunda üç fotoğraf duruyor. Battaniye, kitap, defter. Haydar Bey’e gösterebilirsin, göstermemek için cebindeki elini telefondan çekiyorsun.', 'foto_cekti'],
      [N, 'Tabletin ekranı kafanın içinde hâlâ yanıyor. Kırmızı kutucuk, “Donduruldu. Ailevi ve maddi zorunluluk.” Ailevi, yani bu adamın karısının hastalığı ve bu adamın işsizliği. Hepsi şu anda bu masada.'],
      [N, 'Haydar Bey çay bardağını iki eliyle tutup bekliyor. Kantinin gürültüsü bir an çekiliyor, sanki bütün masalar bu masaya kulak vermiş. Ne yapacaksın?']],
      ipucu: 'Bir babaya ne kadar söylersen o kadar ağır taşır. Ne kadar saklarsan, Ekin o kadar yalnız kalır. Ekin’in kendi ağzından duyması mümkün mü?',
      choices: [
        { t: '“Ekin geceleri Moda’da bir fırında çalışıyor. Size para yollamak için.”', to: 'e2b', set: 'haydar_firin', guven: { ekin: -1 }, adim: 'o5_kayit.haydar' },
        { t: '“Ekin baharda kaydını dondurmuş. Annesi hastalandığında. Kimseye söyleyememiş.”', to: 'e2b', set: 'haydar_kayit', guven: { ekin: -1 }, adim: 'o5_kayit.haydar' },
        { t: '“Biliyorum. Ama Ekin’e söz verdim. Size Ekin’in kendisini getireceğim. Bana iki gün verin.”', to: 'e2b', set: 'haydar_sustu', guven: { ekin: +1 } }] },

    e2b: { set: 'bahce', on: ['gulay'], lines: [
      [N, 'Haydar Bey bir şey demiyor. Çatlak, toprak rengi ellerine bakıyor. “Fırın. Benim çocuğum gece hamur yoğuruyor. Benim için.” Çantasını alıyor: “Moda neresi?” Cevap vermiyorsun. Gidiyor.', 'haydar_firin'],
      [N, 'Haydar Bey’in gözleri dolmuyor, kuruyor. “Annesi hastalanınca. Ben işten çıkarılınca.” Susuyor. “O aylar eve iki kat para geldi. Ben Hacı rahmetlinin vakfı ikramiye yolladı sandım.” Gözlerini kapatıyor: “Ekin gece çalışıyormuş.”', 'haydar_kayit'],
      [N, 'Haydar Bey seni uzun uzun süzüyor. “İki gün. Perşembe akşamına kadar. Sonra otobüse biner köye dönerim, hiçbir şey sormam. Ya da sorarım. Bilmiyorum.” Poğaçanın yarısını sana bırakıp gidiyor.', 'haydar_sustu'],
      [N, 'Öğleden sonra kampüsün arka tarafında, fen fakültesine giden yoldasın. Yolun iki yanındaki çınarların yaprakları sararmış, yarısı yerde ve her adımında ayakkabılarının altında çıtırdıyor.'],
      [N, 'Yolun kenarındaki bankta gri ceketli, topuzunu kalemle tutturmuş biri oturuyor. Dizlerinde bir yığın sınav kâğıdı, elinde kırmızı kalem. Gülay Hoca kâğıt okumuyor, ağaçlara bakıyor.'],
      [N, 'Fısıltı Kutusu’nun fotoğrafı geliyor aklına. Otopark, bir araba, direksiyona dayanmış bir baş. Bu kadın o fotoğraftaki kadın ve şimdi bir bankta oturup ağaçlara bakıyor.'],
      [N, 'Seni görüyor, kaçmak için geç. Yanındaki boşluğu gösteriyor, oturuyorsun. En üstteki kâğıtta başka bir isim, altında kırk iki. Birinin günü seninkinden de kötü geçecek.'],
      ['gulay', 'Kaktüslü öğrenci. Kâğıdın ortalarda bir yerde. Ne iyi ne kötü. Eğrinin tam ortası. Bu bazen en zor yerdir. Kimse sana bakmaz.'],
      [N, 'Kırmızı kalemi kâğıdın kenarına bırakıyor. Kalemin kapağı yok ve ucu kâğıtta küçük, kırmızı bir nokta bırakıyor.'],
      ['gulay', 'Fotoğrafı gördün. Herkes gördü. Biliyorum. Ben de gördüm. İlk kez kendimi dışarıdan gördüm. Arabanın camından. Yirmi iki yıldır bu kampüsteyim, kimse beni ağlarken görmemişti. Şimdi altı bin kişi gördü.'],
      [N, 'Sesi sınıftaki ses değil, daha alçak ve daha yavaş. Bir kelimeyi bitirdikten sonra bir sonrakine geçmeden önce bekliyor.'],
      ['gulay', 'Fen fakültesinin yönetim kurulundayım bu yıl. Kayıt komisyonu. Her ocak masama bir sürü dilekçe gelir. Kaydını donduran, dönemeyen, geri dönmek isteyen çocuklar. Bazılarının dilekçesi bir sayfa. Bazılarınınki tek bir cümle.'],
      [N, 'Sana bakmıyor. Bunu kime anlattığını biliyor mu, 214’ü biliyor mu? Ağaçlardan düşen bir yaprak sınav kâğıtlarının üstüne konuyor ve Gülay Hoca onu almıyor.'],
      ['gulay', 'Bir öğrenci geçen bahar bana bir soru sordu. Moleküler biyolojiden. İktisatla ilgisi yoktu. Koridorda yakaladı. Kaydını dondurursa sınav haklarının ne olacağını sordu. Ben de anlattım. Adını sormadım. Sorsam keşke.'],
      [N, 'Fırının arka odasındaki notlar geliyor aklına, “Hocaya sor.” Hangi hocaya? Ekin’in iktisat hocasıyla ne işi olabilir. Kayıt komisyonu, ocak.'],
      [N, 'Gülay Hoca kırmızı kalemi yeniden alıp bir kâğıda dönüyor, ama gözü kâğıtta değil. Ne yapacaksın?']],
      ipucu: 'Gülay Hoca yalnızca bir hoca değil. Bir kapının anahtarı olabilir. Ona ne sorduğun, o kapının kime açılacağını belirler.',
      choices: [
        { t: '“Bir arkadaşım için soruyorum. Ocakta dönmek isteyen biri ne yapmalı?”', to: 'e3', set: 'gulay_sor', guven: { ekin: +1 }, adim: 'o5_kayit.gulay' },
        { t: '“O fotoğraf için üzgünüm. Kimse onu görmemeliydi.”', to: 'e3', set: 'gulay_teselli' },
        { t: '“O öğrencinin adı Ekin. Bir fırında çalışıyor. Hâlâ ders çalışıyor.”', to: 'e3', set: 'gulay_ekin', guven: { ekin: -1 }, adim: 'o5_kayit.gulay' }] },

    e3: { set: 'bahce', on: ['su', 'baris'], lines: [
      [N, 'Gülay Hoca kalemi bırakıyor. “Dilekçe. Tek sayfa. Gerekçe açık. Belge varsa iyi: hastane, iş, ne varsa. Ocak sonuna kadar. Komisyona gelir, ben okurum.” Bir an duruyor: “İyi bir dilekçe yazsın. Kötülerini de okurum ama.”', 'gulay_sor'],
      [N, 'Gülay Hoca bir şey söylemiyor. Koluna bir kez, çok hafif dokunup çekiyor. “Kaktüsü sulamayı unutma.” İlk kâğıda kırmızıyla yazıyor: elli sekiz.', 'gulay_teselli'],
      [N, 'Gülay Hoca’nın yüzü kıpırdamıyor. “Ekin” diyor, kâğıdın kenarına küçük bir E yazıyor. “Dilekçesi gelirse, önüme geldiğini fark etmeyecek kadar dikkatli okurum.” Ne demek? Belki o da tam bilmiyor.', 'gulay_ekin'],
      ], next: 'g5sohbet' },

    // Mini oyun (sohbet): çime yürürken annen yazıyor. Kuzenin fırın fotoğrafını görmüş.
    g5sohbet: { set: 'bahce', lines: [
      [N, 'Çime yürürken telefonun titriyor. Annen. Sivas’tan. Annen yazmaz, arar. Bugün yazıyor, büyük harfle başlıyor.']],
      ipucu: 'Annen ensenden tanır. Ona ne kadar doğru söylersen, bu hafta Sivas’tan o kadar az telefon gelir.',
      oyun: { tur: 'sohbet', kim: 'annen', soru: 'Annen fırın fotoğrafını görmüş.', akis: [
        ['annen', 'kuzenin bir fotoğraf attı. fırının önünde sen'],
        ['annen', 'sabah yedide fırında ne işin var. okul nerede'],
        { secenek: [
          { t: 'Anne, bir arkadaşımı arıyordum. Kayıp gibi.', y: 1, cevap: [['annen', 'kayıp mı? polise gittiniz mi? ben şimdi otobüse binerim']] },
          { t: 'Fotoğraftaki ben değilim.', y: 0, cevap: [['annen', 'ben senin enseni tanırım. o ense senin']] },
          { t: 'Simit aldım anne. Sadece simit.', y: -1, cevap: [['annen', 'yedide simit. sen dokuzdan önce kalkmazdın']] }] },
        ['annen', 'bak. bir şey olursa önce bana söyle. haberden duymayayım'],
        { secenek: [
          { t: 'Söz anne. Önce sana.', y: 1, sonuc: 'dogru', cevap: [['annen', 'tamam. atkını tak. boynun açık geziyorsun']] },
          { t: 'Haberlik bir şey yok anne.', y: -1, sonuc: 'yalan', cevap: [['annen', 'haberlik bir şey olmayınca ben zaten haberden duyuyorum']] }] }],
        sonucMetni: { dogru: 'Annen bir dua yazıyor, uzun. Sonunda bir kalp. Annen kalp atmaz.', yalan: 'Annen “tamam” yazıyor. Annenin “tamam”ı hiçbir zaman tamam değildir.' } },
      choices: [
        { t: 'Annene doğruyu söyledin.', to: 'g5sohbet_iyi', sonuc: 'dogru', set: 'g5_anne_dogru', adim: 'o5_yan.anne' },
        { t: 'Annene geçiştirdin.', to: 'g5sohbet_kotu', set: 'g5_anne_yalan' }] },

    g5sohbet_iyi: { set: 'bahce', lines: [
      [N, 'Telefonu cebine koyuyorsun. Boynun gerçekten açık. Yakanı kaldırıyorsun.'],
      [N, 'Ekin de babasına bir kere böyle bir söz verebilseydi. Belki bu çimlere hiç gelmezdin.']],
      next: 'e3b' },

    g5sohbet_kotu: { set: 'bahce', lines: [
      [N, 'Telefonu cebine koyuyorsun. Ekin’in babasına söylediği “burs” ile senin “simit”in arasında ne fark var?'],
      [N, 'Bir frizbi ayağının dibine düşüyor. Atan kişi özür dilemiyor. Bu kampüste kimse özür dilemiyor.']],
      next: 'e3b' },

    e3b: { set: 'bahce', on: ['su', 'baris'], sure: 10, lines: [
      [N, 'Akşamüstü büyük çim. Kasım güneşi alçak, turuncu. Battaniyeler, kitaplar, termoslar. Bir frizbi inatla hep bir çantanın üstüne düşüyor.'],
      [N, 'Grubun battaniyesi her zamanki ağacın altında serili. Su sırtını ağaca yaslamış, telefonu elinde. Barış yanında sırtüstü yatmış, beresi gözlerinin üstünde. Ilgaz derste.'],
      [N, 'Su seni görünce telefonunu hemen ters çeviriyor ve kılıfı görünüyor: soluk pembe, kenarları biraz aşınmış, köşesinde küçük bir taş eksik.'],
      [N, 'Fırın fotoğrafının sol alt köşesindeki pembe bulanıklık geliyor aklına. Bir kılıf kenarı, bir kol ucu. Kampüste kaç pembe kılıf var, yüz mü, iki yüz mü?'],
      [N, 'Su’nun profilindeki öne çıkan hikâyeyi hatırlıyorsun, “Sabah Rutini”, kapağında deniz kenarında bir gün doğumu.', 'su_hikaye'],
      [N, 'Moda’dan Su’yu sabahın yedisinde aramıştın. Sesi uyanıktı ve “Hiç gitmedim” derken fazlasıyla hızlıydı.', 'su_aradi'],
      [N, 'Kütüphanede Su’yu Moda’ya davet etmiştin, o da “Moda çok erken için fazla uzak” demişti. Uzak, ama nereden uzak, Esenyurt’tan mı?', 'su_davet'],
      [N, 'Battaniyenin üstünde Barış’ın sarı kılıflı telefonu ekranı açık, şarj oluyor. Pembe bir powerbanka, yani Su’nun powerbankına bağlı. Bu ikisi kavgalı ama kabloları barışık.'],
      ['su', 'Gel otur. Ne oldu? Yüzün bembeyaz. Ekin’in babası mı? Herkes konuşuyor. Öğrenci işlerinde bir amca ağlamış diyorlar.'],
      ['baris', 'Ağlamamış. Ben gördüm. Ağlamadı. Oturuyordu. Bazı insanlar oturarak ağlar. Annem öyle.'],
      [N, 'Barış beresini gözünden kaldırmadan, her zamankinden kısık bir sesle konuşuyor. Kantindeki kavgadan beri Su’yla arası soğuk, ama şimdi aynı ağacın altında, aynı battaniyenin iki ucundalar.'],
      [N, 'Su telefonu bir eliyle tutuyor, öbür elinin başparmağı pembe kılıfın kenarında, eksik taşın yerinde dolaşıp duruyor.'],
      ['su', 'Fırın fotoğrafı çok kötü. Senin için çok kötü. Ben yorum yazdım, “Bu kişi sadece simit alıyordu” diye. Yüz beğeni aldı. Bu gerçekten çok kritik, insanlar hemen yargılıyor.'],
      [N, 'Bunu söylerken sana değil, frizbiye bakıyor. Frizbi yine bir çantaya düşüyor. Ne yapacaksın?']],
      ipucu: 'Bir renk, bir sabah, bir telaş. Su’ya şimdi yüklenmek de, susup not almak da, ondan yardım istemek de. Su’nun sana ne kadar yakın kalacağını belirler.',
      choices: [
        { t: '“Su, o fotoğrafın köşesinde pembe bir şey var. Senin kılıfın gibi.”', to: 'e4', set: 'su_yuzles', guven: { su: -1 } },
        { t: 'Hiçbir şey deme. Kılıfın rengini, eksik taşı, Su’nun parmağını aklına yaz.', to: 'e4', set: 'su_not', varsayilan: true },
        { t: '“Remzi Usta’nın fırınına kötü yorumlar yağıyor. Bana yardım et, düzeltelim.”', to: 'e4', set: 'su_yardim', guven: { su: +1 }, toast: 'Su telefonunu hemen açtı.' }] },

    e4: { set: 'okul', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Su’nun başparmağı duruyor. “Pembe. Kampüsün yarısının kılıfı pembe.” Telefonu çantaya atıp kalkıyor: “Senin için yorum yazdım, sen bana bunu mu diyorsun?” Gidiyor. Barış beresini kaldırıp “Vay” diyor sadece.', 'su_yuzles'],
      [N, 'Bir şey demiyorsun. Pembe kılıf, eksik taş, durmayan başparmak, hepsini aklına yazıyorsun. Biraz sonra Su bir hikâye atıyor, konum: “Nişantaşı.” Kampüsün çiminde otururken.', 'su_not'],
      [N, 'Su fırının sayfasını açıyor, kötü yorumları okurken kızarıyor. Yazmaya başlıyor, “Bu fırın elli yıldır bu sokakta. Ben her sabah...”, duruyor, siliyor. Sadece: “Bu fırın elli yıldır bu sokakta.” Beş yıldız. Sonra başka bir hesaptan bir tane daha.', 'su_yardim'],
      [N, 'Gece yarısı Radyo Kuzey’desin, iletişim fakültesinin bodrum katında. Koridor boyunca kablolar, eski afişler, bir kahve makinesi var. Kapının üstündeki kırmızı “Yayında” ışığı sönük.'],
      [N, 'Stüdyo küçük: iki mikrofon, bir mikser, duvarda süngerler. Masada iki kupa, bisküvi, kenarları kabarmış bir istatistik kitabı. Çok açılıp kapanmış. Biraz da azar yemiş.'],
      [N, 'Sarp kulaklığı boynunda mikserin başında oturuyor. Gri hırkası sandalyenin arkasında, gömleğinin kolları yine dirseğe kadar sıvalı. Seni görünce kulaklığı çıkarıp masaya koyuyor.'],
      ['sarp', 'Program kayıttan yayında bu gece. Ben canlı olamıyorum. Bugünden sonra olamıyorum. O adamın yüzünü gördükten sonra mikrofona “Bu bir ders değil” diyemem.'],
      [N, 'Kafede ona radyoda, gece yarısından sonra istatistik çalışacağınızı söylemiştin. İki kupa da dolu ve biri senin için.', 'sarp_radyo'],
      [N, 'Kafede söylenen her şeyin orada kalacağını söylemiştin. Sarp’ın bu gece seni buraya çağırması o sözün karşılığı.', 'sarp_sir'],
      [N, 'Kafede ona işini Ekin’den önemli mi tuttuğunu sormuştun. Sarp bunu unutmamış ve bugün o soruya bir tabletle cevap verdi.', 'sarp_bask'],
      [N, 'Kitabı açıp normal dağılım sayfasını gösteriyor: bir çan eğrisi ve altına kalemle çizilmiş, eğrinin en sağ ucunda tek başına duran küçük bir adam.'],
      ['sarp', 'Ekin çizdi bunu. Geçen yıl. Bu benim, dedi. Herkes ortada, sen en uçta. Ortalamadan üç standart sapma uzakta. İyi anlamda mı kötü anlamda mı diye sordum. “İkisi de” dedi.'],
      [N, 'Kitabın kenarlarında iki el yazısı birbirine cevap veriyor: biri düzgün, eğik ve üç renkli, Ekin. Öbürü dağınık, sert ve hep aynı mavi tükenmezle, Sarp. Sayfalar boyunca süren sessiz bir yazışma bu.'],
      ['sarp', 'Final altı hafta sonra. Geçersem şubatta bir şirkette başlıyorum. Babamın arkadaşının şirketi. Babam beni radyoda hiç dinlemedi. Ama o şirkette çalıştığımı herkese anlatacak. Geçemezsem... Geçemezsem ben de Ekin gibi bir yerde, bir şeyi saklayarak yaşarım.'],
      [N, 'Köşede zımbalı bir yığın dinleyici mesajı. En üstteki geçen yıldan: “Gece Yarısı Treni lütfen. Neden: makinist uyanık.” İmza yok. Her kelime ayrı renk kalemle yazılmış. Üç renk.'],
      [N, 'Sarp senin kâğıdı gördüğünü görüyor ama onu yığının altına itmiyor, olduğu yerde bırakıyor. “Hepsini saklıyorum” diyor, “Ekin’in bütün istekleri bu yığında. Yüz yetmiş iki gece.”'],
      [N, 'Kupayı sana uzatıyor. Bu sefer köpük yok, sade ve acı bir kahve. Parmakları kupanın sapında seninkilere değiyor ve çekmiyor.'],
      [N, 'Mikserde ışıklar yanıp sönüyor, kayıttan yayın akıyor. Dünkü Sarp bütün kampüse “bu bir ders değil” diyor. Bugünkü Sarp aynı odada, sadece sana konuşuyor.'],
      [N, 'Kitabın son sayfasında üç renkle bir not: “Sarp, geçeceksin. Ben söylüyorum. Ortalamadan üç sapma uzakta olan, isterse ortalamaya da gelir. E.” Sarp o sayfayı açmıyor. Ama kitabı her kapattığında eli bir an orada kalıyor.'],
      [N, 'Stüdyonun camından koridorun karanlığı görünüyor, saat yarımı geçiyor. Bir kitap, iki kupa ve bir çan eğrisi. Ne yapacaksın?']],
      ipucu: 'Sarp ilk kez yalnızca yorgun. Ona yaklaşmak, onu güldürmek ya da buradan çıkmak. Her biri onunla aranızdaki eğriyi kaydırır.',
      choices: [
        { t: 'Sandalyeni ona yaklaştır, kitabı aranıza koy: “En uçtakiyle başlayalım.”', to: 'e5', set: 'radyo_yakin', guven: { sarp: +1 }, adim: 'o5_yan.sarp' },
        { t: '“İddiaya girelim. Finalden yetmiş alırsan bana bütün dönem kahve. Alamazsan ben sana.”', to: 'e5', set: 'radyo_iddia', guven: { sarp: +1 }, toast: 'Sarp elini uzattı. Sıkıştınız.', adim: 'o5_yan.sarp' },
        { t: 'Kupayı bırak: “Geç oldu. Ilgaz’a söz verdim, yarın sabah erken kalkacağım.”', to: 'e5', set: 'radyo_ayril', guven: { ilgaz: +1, sarp: -1 } }] },

    e5: { set: 'okul', mood: 'gece', on: ['sarp?!radyo_ayril'], lines: [
      [N, 'Sandalyeni yaklaştırıyorsun, kitap ikinizin dizinde. Önce o anlatıyor sen soruyorsun, sonra tersi. Omuzlarınız değiyor, kimse çekmiyor. Saat üçte kahve soğumuş, çan eğrisi anlaşılmış. Mucize valla.', 'radyo_yakin'],
      [N, 'Sarp gülüyor. “Yetmiş mi? Ben dört yıldır elli beşi göremedim.” Ama elini uzatıyor, sıkışıyorsunuz. Eli sıcak. Kitabı ilk sayfadan açıyor. Saat üçte ikinci bölümdesiniz.', 'radyo_iddia'],
      [N, 'Sarp başını sallıyor, “Tabii” diyor ve kupayı geri alıp kendi kupasının yanına koyuyor. Kapıda arkandan radyo sesiyle “Ilgaz şanslı” diyor. Yurda yürürken saat üçe geliyor, telefonun elinde.', 'radyo_ayril'],
      [N, 'Saat 03:17. Sarp’ın telefonu masada, seninki cebinde, kampüsün bütün telefonları aynı anda titriyor.'],
      [N, 'Fısıltı bu sefer bir fotoğraf atmış: bantlı eski bir ayakkabı kutusu, kapağı aralık, içinde onlarca zarf. Hepsinin üstünde aynı el yazısıyla aynı isim. İsim bulanık.'],
      [N, '“D Blok’ta biri sekiz yıldır aynı kişiye mektup yazıyor ve hiçbirini göndermiyor. Sekizinci sınıftan beri. İpucu: ikisi de Sivaslı, biri bu yıl geldi. Herkez tahmin etsin, biz söylemeyelim.”'],
      [N, 'Ekrandaki yazı bulanıklaşıyor. Gözlerin değil, elin titriyor.'],
      [N, 'Ilgaz’ın cebindeki kâğıt geliyor aklına, kenarı yıpranmış, bantlanmış, “Bunu başka bir gün vereceğim.” Sekiz yıl.'],
      [N, 'O kâğıdı hemen görmek istemiştin ve Ilgaz şimdi değil, lütfen, bunun bir zamanı var demişti. Zamanı Fısıltı Kutusu seçti.', 'kagit_sordu'],
      [N, 'Ilgaz’a beklerim demiştin. O da o günü sekiz yıl beklemişti. Ama bekleyemeyen biri çıktı.', 'kagit_bekle'],
      [N, 'Ilgaz’ın elini tutup D Blok’un kapısına kadar yürümüştün, o kapıda bırakmıştı. Şimdi o kapının arkasındaki bir odadan bir ayakkabı kutusu altı bin kişinin ekranında.', 'el_tuttu'],
      [N, 'Yorumlar: “Sivaslı biri bu yıl geldi... 214 değil mi?” “Pencereye çakıl atan çocuk!” “Kantinde gördüm, el eleydiler.” “Sekiz yıl, ölüyorum.”'],
      [N, 'Fotoğraf bir odanın içinden, bir yatağın altından çekilmiş. Kutunun arkasında bir yatak ayağı ve yanında bir terlik görünüyor. Sarı bir terlik.'],
      [N, 'Sarı terlik, sarı bere, sarı kılıf.'],
      [N, 'D Blok, 108. Ilgaz ve Barış. Bu kutuyu kim görebilir, Ilgaz’ın yatağının altını kim bilir?'],
      [N, 'Ilgaz’dan ses yok. Annenden sabahın üçünde mesaj: “Uyuyor musun? Ilgaz’ın annesi aradı. Bir şey olmuş. Ne olmuş?” Annelerin istihbaratı yine senden hızlı.'],
      [N, 'Fotoğrafı büyütüyorsun. İsim bulanık ama harf sayısı belli. Senin adının harf sayısı. Bir zarfın köşesinde yapıştırılmamış bir pul. Gönderilecekken vazgeçilmiş.'],
      [N, 'Yatağın ayağının yanında ucu kopuk, sarı bantla sarılmış bir şarj kablosu da var. Barış’ın mı, Ilgaz’ın mı? Bu kampüste herkesin kablosu kopuk, bu bir kanıt değil, bir yaşam biçimi.'],
      [N, 'Saat 03:21 ve Ilgaz’ın çevrimiçi göstergesi yeşil yanıyor. Yazmıyor, sadece orada. Ne yapacaksın?']],
      ipucu: 'Ilgaz’ın sırrı şimdi herkesin. Ona nasıl ulaştığın, o sırrın neye dönüşeceğini belirler: bir utanca mı, başka bir şeye mi.',
      choices: [
        { t: 'Ilgaz’ı ara. Açmazsa bir daha ara.', to: 'e6', set: 'ilgaz_ara5', guven: { ilgaz: +1 } },
        { t: 'D Blok’a git. Şimdi. Kapı kapalıysa pencereye çakıl at.', to: 'e6', set: 'dblok_git', guven: { ilgaz: +1, nurten: -1 } },
        { t: 'Gönderinin altına kendi adınla yaz: “Sekiz yıl bir şey saklamak suç değil. Onu çalmak suç.”', to: 'e6', set: 'yorum_yazdi', guven: { baris: -1 } }] },

    e6: { set: 'bahce', mood: 'safak', on: ['ilgaz'], lines: [
      [N, 'Arıyorsun. Çalıyor, açılmıyor. Dördüncüde açılıyor, sadece nefes. Sonra: “Çimlerdeyim. Büyük ağaç. Gelme.” Kapatıyor. Gidiyorsun tabii.', 'ilgaz_ara5'],
      [N, 'Kapı kilitli, gece görevlisi bırakmıyor. Arka merdivenin yangın kapısından çıkıyorsun, alarm bozuk. D Blok’ta Ilgaz’ın penceresi karanlık. Yerden çakıl alıyorsun, atmadan telefon titriyor: “Penceremde değilim. Çimlerdeyim.”', 'dblok_git'],
      [N, 'Kendi adınla yorum yazıyorsun. Bir dakikada yüz beğeni, yüz cevap. Biri: “Sen o kişisin zaten!” Ilgaz yazıyor: “Okudum. Sağ ol. Ama keşke yazmasaydın.” Sonra: “Çimlerdeyim.”', 'yorum_yazdi'],
      [N, 'Sabahın beşinde kampüsün büyük çimi çiy içinde, gökyüzü griden morluğa dönüyor. Grubun ağacının altında biri battaniyesiz, çiyin içinde oturuyor.'],
      [N, 'Ilgaz, montunun fermuarı çenesine kadar çekili, kucağında fotoğraftaki kenarları bantlı ayakkabı kutusu. Kapağı kapalı ve onu iki eliyle, tıpkı Haydar Bey’in pastayı tuttuğu gibi tutuyor.'],
      [N, 'Yanına oturuyorsun, ıslak çimen kotunun içine geçiyor. Ilgaz sana değil, kutunun kapağına bakıyor.'],
      ['ilgaz', 'Barış biliyordu. Bir tek Barış. Geçen ay yatağın altından şarj aleti ararken buldu. “Bu ne kanka” dedi. Ben “Eski ödevler” dedim. Güldü. Bir daha sormadı. Bir daha sormadı sandım.'],
      [N, 'Sesi dümdüz, hiç yükselmiyor. Bu Ilgaz’ın en kızgın sesi. Sekizinci sınıfta da böyleydi, bağırmazdı, düzleşirdi.'],
      ['ilgaz', 'Bir de annem biliyor. Annem görmüş, bir kere, yazın. Senin annene söylemiş olabilir. Annelerin de bir Fısıltı Kutusu var. Telefonda. Her akşam.'],
      [N, 'Kendi şakasına gülmüyor. Kutunun kapağındaki bandı tırnağıyla kaldırıp yeniden bastırıyor. Kaldırıyor, bastırıyor.'],
      [N, 'Uzakta yemekhaneden gece çalışanları çıkıp sigara yakıyor. Biri Ilgaz’ı tanıyıp telefonunu çıkarıyor, yanındaki bir şey deyince geri koyuyor. Ilgaz kutuyu göğsüne çekiyor.'],
      ['ilgaz', 'Bunları sana hiç vermeyecektim belki. Belki verecektim. Mezuniyette. Ya da düğününde. Ya da hiç. Bunu ben seçecektim. Bir tek bunu ben seçecektim.'],
      [N, 'Kutuyu dizlerinin üstünde çeviriyor ve yan tarafında, sekizinci sınıfın çocuk el yazısıyla yazılmış iki kelime beliriyor: “Açma. Ciddiyim.”'],
      [N, 'Ilgaz’ın atkısı, kafeden döndüğünüz o akşamdan beri hâlâ boynunda. Ilgaz fark edip bir an atkıya bakıyor, sonra gözlerini kaçırıyor.', 'kapi_ilgaz'],
      [N, 'Bir gece önce Sarp’ın stüdyosundaydın. Ilgaz bunu bilmiyorsa bile yüzünden okuyor gibi. Uykusuz bir gece, başka bir kahvenin kokusu.', '!radyo_ayril'],
      [N, 'Bir güvenlik görevlisi fenerini size tutup indiriyor, yürüyüp gidiyor. Sabahın beşinde çimde iki öğrenci ve bir ayakkabı kutusu. Güvenlik sorunu sayılmıyor.'],
      [N, 'Ilgaz’ın cebindeki telefon durmadan titriyor. Bir kez bakıyor, annesi, açmıyor. Telefonu ters çevirip çimenin üstüne koyuyor ve ekranı çiyle ıslanıyor.'],
      [N, 'Gökyüzü bir ton daha açılıyor, ilk kuş ötüyor. Kutu Ilgaz’ın dizlerinde. Ne yapacaksın?']],
      ipucu: 'Sekiz yıllık bir kutu, bir sabah, bir soru. Bu an aranızdaki her şeyi değiştirebilir. Ya da her şeyi olduğu gibi bırakabilir.',
      choices: [
        { t: '“Bir tanesini okuyabilir miyim? Sen seç hangisi.”', to: 'e7', set: 'mektup_oku', guven: { ilgaz: +1 } },
        { t: '“Boş ver Ilgaz. Bir hafta sonra kimse hatırlamaz. Önemli değil.”', to: 'e7', set: 'mektup_onemsiz', guven: { ilgaz: -1 } },
        { t: 'Atkının ucunu ellerinin arasında tut: “Ben de sana hiç söylemediğim bir şey yazdım. Bir kere. Göndermedim.”', to: 'e7', set: 'mektup_itiraf', guven: { ilgaz: +1 }, toast: 'Ilgaz kutunun bandını bıraktı.' }] },

    e7: { set: 'kafe', on: ['ilgaz', 'baris'], lines: [
      [N, 'Ilgaz bandı kaldırıp en eski, en sarı zarfı çekiyor. Kendisi açıp düz bir sesle okuyor: “Bugün bisikletten düştüm. Sen güldün. Ben de güldüm. Dizim kanıyordu ama sen güldüğün için acımadı.” Sesi kırılıyor. Zarfı geri koyuyor.', 'mektup_oku'],
      [N, 'Ilgaz sana uzun uzun bakıyor. “Önemli değil. Tamam.” Kutuyu koltuğunun altına alıp kalkıyor, üstünden çiy dökülüyor. “Sekiz yıl önemli değil.” Yürüyor. Arkasından gidiyorsun.', 'mektup_onemsiz'],
      [N, 'Ilgaz’ın elleri bandın üstünde. “Ne yazdın?” Sesi artık düz değil. Cevap vermiyorsun, o da üstelemiyor. Kutuyu aranıza, çimene koyuyor. İkiniz de kutuya bakıyorsunuz. Güneş doğuyor.', 'mektup_itiraf'],
      [N, 'Sabah dokuzda kantindesiniz. Ilgaz kahvaltı istemedi ama onu buraya sen sürükledin. Masada iki çay, iki simit var, kutu ise fermuarı sonuna kadar çekili çantasında.'],
      [N, 'Kantinde herkes başını çevirip fısıldıyor: “O mu?” “O.” “Sivaslı olan.” “Öbürü de o.” Ilgaz çayından başını kaldırmıyor, sen de kaldırmıyorsun.'],
      [N, 'Kapı açılıyor, sarı bere. Barış elinde iki poğaça iki çay, yüzünde kocaman gülümseme, masaya geliyor. İki adım kala gülümseme donuyor.'],
      ['baris', 'Kanka. Kanka, bak. Ben değilim. Yemin ederim ben değilim. Kutuyu bir kere gördüm, o kadar. Bir kere. Kimseye söylemedim. Herkeze yemin ederim.'],
      [N, 'Tepsiyi masaya bırakınca çaylar sallanıyor, biri devriliyor. Barış devrilen çayı peçeteyle silmeye çalışıyor ve daha çok yayıyor.'],
      [N, 'Ilgaz başını kaldırıyor. Yüzü düz, en kızgın hâlinde.'],
      ['ilgaz', 'Fotoğraf benim yatağımın altından çekilmiş. Yanında senin terliğin var. Sarı terlik. Kampüste kaç sarı terlik var Barış?'],
      ['baris', 'Ben her yere terlik bırakırım! Odada benim terliğim her yerde! Senin yatağının altında da var, banyoda da var, bir tane de koridorda kayıp! Bu bir kanıt değil!'],
      [N, 'Barış’ın gözleri kıpkırmızı, gece uyumamış. Saçı alnına yapışmış. İlk kez yüzünde şaka yok. Şaka olmayınca çok genç görünüyor.'],
      [N, 'Semaverin başındaki kadın çay doldurmayı bırakmış, kasadaki çocuk zili çalmıyor. Tavandaki televizyonda yemek programının şefi sessizce bir hamuru ikiye bölüyor.'],
      [N, 'Kantin susmuş, biri telefonunu kaldırıyor. Kapıdan Su’nun sesi: “İndir onu!” Koşup telefonu indiriyor, masaya dönüyor. Onun da gözleri kırmızı.'],
      [N, 'Barış’ın gruba atıp sildiği o mesajı hatırlıyorsun, 03:19, “Uyuyamıyorum. Herkez uyuyor mu?”', 'baris_cevrimici'],
      [N, 'Ilgaz’ın kantinde masaya serdiği kâğıtlar geliyor aklına. Kırk iki gönderi, kırmızı daireler, herkez. Telefonunda o kâğıtların fotoğrafları duruyor.', 'herkez_buldu'],
      [N, 'Ilgaz’la kâğıtların üstünde el ele tutmuş, bu ikimizin arasında demiştiniz, şimdilik. O şimdilik bitiyor.', 'herkez_sir'],
      ['baris', 'Ben herkezi... herkesi... Ya ben bunu yapmam! Ilgaz benim kankam! Ben onun laptopunda yaşıyorum! Ben onun... Ya ben pilav yapıyorum gece üçte, o kadar!'],
      [N, 'Sesi çatlıyor ve kantinin bütün gözleri onun üstünde. Elini sarı kılıflı telefonun durduğu cebine götürüp çekiyor, götürüp çekiyor. Ilgaz ayağa kalkmış ve sen ikisinin arasındasın. Ne yapacaksın?']],
      ipucu: 'İki arkadaş, bir kanıt gibi duran bir terlik. Kimin yanında durduğun bu grubun ne olacağını belirler. Bir telefon her şeyi gösterebilir ya da hiçbir şeyi.',
      choices: [
        { t: 'Ilgaz’ın yanına geç: “Barış, git. Şimdi. Sonra konuşuruz.”', to: 'e7b', set: 'kavga_ilgaz', guven: { ilgaz: +1, baris: -1 } },
        { t: 'Barış’ın omzuna elini koy: “Terlik kanıt değil. Oturun. İkiniz de.”', to: 'e7b', set: 'kavga_baris', guven: { baris: +1, ilgaz: -1 } },
        { t: 'Elini uzat: “Barış. Telefonunu ver. Sadece bak, sonra geri vereyim.”', to: 'e7b', set: 'telefon_iste', guven: { baris: -1 }, toast: 'Barış bir adım geri attı.' }] },

    e7b: { set: 'bahce', mood: 'gece', on: ['su'], lines: [
      [N, 'Barış bereyi çıkarıp elinde buruşturuyor. “Tamam” diyor, çocuk sesiyle. Tepsiyi bırakıp gidiyor. Masada iki poğaça, devrik bir çay. Ilgaz poğaçanın birini neden yediğini bilmeden yiyor.', 'kavga_ilgaz'],
      [N, 'Barış oturuyor, Ilgaz oturmuyor. Çantasını alıp kapıda dönüyor: “Sen hep herkesi korursun. Ben de herkesin içindeyim galiba.” Gidiyor. Barış başını masaya koyuyor.', 'kavga_baris'],
      [N, 'Barış telefonunu göğsüne bastırıp geri çekiliyor. “Hayır. Benim telefonum. Annem var içinde. Hayır.” Koşarak çıkıyor, sarı bere masada kalıyor. Ilgaz: “Gördün mü?” Ne gördünüz, ikiniz de bilmiyorsunuz.', 'telefon_iste'],
      [N, 'Akşam kampüsün çimleri karanlık, lambaların altında sarı halkalar var. Grubun ağacının altında biri dizlerini göğsüne çekmiş oturuyor: Su.'],
      [N, 'Telefonu yanında, çimenin üstünde, ekranı aşağı ve pembe kılıfı yukarı bakıyor. Ağlamış, ağlamayı bitirmiş. Gözlerinin altındaki rimeli silmeye çalışırken yaymış.'],
      [N, 'Seni görünce bu sefer silmeye çalışmıyor, yalnızca yer açıyor ve yanına oturuyorsun.'],
      ['su', 'Ilgaz’ın kutusu. Barış’ın yüzü. Gülay Hoca’nın arabası. Ekin’in babası. Hepsi bir ayda. Bu hesap bir ayda bu kampüsü yaktı. Ve ben her gece açıp okudum. Her gece. Bir tek gece bile kapatmadım.'],
      [N, 'Elini çimenin üstünde gezdirip bir çimen yaprağını koparıyor ve parmaklarının arasında yuvarlıyor.'],
      ['su', 'Ben bir şey yaptım. Kötü bir şey. Ekin’le ilgili. Ben... Ben sadece korktum. Ekin beni bir yerde gördü ve ben korktum ki...'],
      [N, 'Duruyor ve ağzını kapatıyor. Çimen yaprağı parmaklarının arasında ezilmiş, yeşil bir leke bırakmış. Su o lekeye bakıyor.'],
      ['su', 'Hiçbir şey. Unut. Gerçekten. Çok kritik değil. Yorgunum sadece. Teyzem bekliyor. Uzak oturuyor, gitmem lazım. İki otobüs, bir metrobüs.'],
      [N, 'İki otobüs, bir metrobüs. Oysa Nişantaşı yürüme mesafesi. Su bunu söylediğini fark ediyor ve bu sefer düzeltmiyor, düzeltmeye gücü yok.'],
      [N, 'Annenin öğleden sonraki mesajı aklına geliyor: “Önce bana söyle.” Su’nun teyzesi bu gece ne biliyor?', 'g5_anne_dogru'],
      [N, 'Annene “sadece simit” demiştin. Su da teyzesine her akşam bir şey diyor olmalı. İki otobüs, bir metrobüs boyunca.', 'g5_anne_yalan'],
      [N, 'Telefonunu çimenden alıyor, başparmağı yine eksik taşın yerinde. Kalkmak için dizlerini bırakıyor ama kalkmıyor. Ne yapacaksın?']],
      ipucu: 'Su bir şey itiraf etmenin eşiğinde. Onu tutmak, zorlamak ya da bırakmak. O itirafın ne zaman ve kime yapılacağını değiştirir.',
      choices: [
        { t: 'Ona sarıl. Hiçbir şey sorma.', to: 'e8', set: 'su_sarildi', guven: { su: +1 } },
        { t: '“Ne yaptın Su? Ekin’e ne yaptın? Söyle.”', to: 'e8', set: 'su_bastir', guven: { su: -1 } },
        { t: '“Hazır olduğunda. Ben buradayım. Otobüse kadar yürüyelim.”', to: 'e8', set: 'su_zaman', guven: { su: +1 }, adim: 'o5_yan.su' }] },

    e8: { set: 'kafe', mood: 'gece', on: ['remzi'], son: true, lines: [
      [N, 'Su’ya sarılıyorsun. Önce kaskatı, sonra bütün ağırlığıyla omzuna çöküyor. Ağlamıyor, uzun uzun nefes alıyor. “Teşekkür ederim. Bunu kimse yapmadı.” Hangisini kastediyor, söylemiyor.', 'su_sarildi'],
      [N, 'Su’nun yüzü kapanıyor. “Hiçbir şey.” Sert. Telefonu çantaya atıyor. “Sen de onlar gibisin. Herkes bir şey öğrenmek istiyor, kimse bilmek istemiyor.” Gidiyor. Karanlıkta pembe kılıf bir an parlıyor.', 'su_bastir'],
      [N, 'Su başını sallıyor, durağa kadar konuşmadan yürüyorsunuz. Binmeden: “Teyzem Esenyurt’ta oturuyor. Kimseye söyleme.” Kapı kapanıyor. Buğulu camın arkasından el sallıyor.', 'su_zaman'],
      [N, 'Gün uzun geçiyor, grup susuyor. Son mesaj Barış’ın sabah attığı bir fotoğraf: başında kimse olmayan bir tencere pilav. Kimse cevap vermiyor.'],
      [N, 'Akşam Haydar Bey’den bir mesaj geliyor: “Pansiyondayım. Bugün çok yürüdüm. Ekin aramadı. Ben bekliyorum.” Bu sefer bir martı fotoğrafı bile yok.'],
      [N, 'Haydar Bey’e fırını söylemiştin ve Moda neresi diye sormuştu. Bütün gün Moda’da mı yürüdü, fırının önünden geçip camdan baktı mı, Remzi Usta’yı gördü mü?', 'haydar_firin'],
      [N, 'Haydar Bey’e kaydı söylemiştin. İki kere geldi çünkü Ekin iki iş yapıyordu. Bütün gün o cümleyle yürüdü, ki o cümle bir yol çantasından çok daha ağır.', 'haydar_kayit'],
      [N, 'Haydar Bey’den perşembe akşamına kadar iki gün istemiştin. Bir gün geçti, bir gün kaldı.', 'haydar_sustu'],
      [N, 'Akşam Ilgaz’dan bir mesaj geliyor: “Kutuyu Barış’ın göremeyeceği bir yere koydum. Senin bilmeni istedim. Nereye koyduğumu değil. Koyduğumu.” Altında her zamanki nokta. Okudum, ya da buradayım.'],
      [N, 'Gece yarısına doğru Sarp: “Bu gece yayın yok. Hayatımda ilk kez program iptal ettim. Herkes bir gece sessizliği hak ediyor.” Radyoyu açıyorsun. Doksan sekiz nokta dört. Sadece cızırtı.'],
      [N, 'Gece 214’te Profesör’ü suluyorsun, bir bardak, fazla değil. Mavi defter masada, lastiği takılı. Üçüncü madde hâlâ yürürlükte.'],
      [N, 'Saat 03:17 ve bu gece de hiçbir şey gelmiyor, ikinci kez. Belki biri telefonunu kimseye vermemek için kaçtı, belki biri bir kutunun fotoğrafını çektiği için uyuyamıyor.'],
      [N, 'Gece ikide Ilgaz yazmış: “Barış odaya gelmedi. Yatağı boş. Terliği de yok. Kantinde bıraktığı bereyi masasına koydum.” Bir dakika sonra: “Ben hâlâ kızgınım. Ama yatağı boş olunca oda çok sessiz.”'],
      [N, 'Saat 04:02’de telefonun çalıyor. Bilinmeyen bir sabit hat, bir kere çalıp susuyor, sonra bir daha. Açıyorsun.'],
      [N, 'Arkada bir hamur makinesinin uğultusu ve radyoda doksan sekiz nokta dördün gece tekrarı var. Sonra kalın, uykulu bir ses.'],
      ['remzi', 'Profesör’ün sahibi misin? Remzi. Fırından. Numaranı Ekin’in kitabının arasındaki kâğıttan aldım. Kusura bakma, saat geç.'],
      [N, 'Kitabın arasına bıraktığın notun altına numaranı yazmıştın. Yazmıştın ve unutmuşsun.', 'not_birakti'],
      [N, 'Numaranı nereden bulduğunu söylemiyor. Bir fırıncının her şeyi bilen bir yanı var, belki Nurten Abla’nın da öyle. Bu şehirde gece çalışanlar birbirini tanıyor.', '!not_birakti'],
      [N, 'Remzi Usta’nın sesinde bir gecikme var, bir şeyi söylemeden önce iki kez düşünüyor. Elli yıl hamur yoğurmuş bir adamın kelimeleri de yavaş kabarıyor.'],
      ['remzi', 'Zarf geldi. Bir saat önce. Ekin gelmedi, biri getirdi, kapıya bıraktı, gitti. Ben arkadaydım, görmedim kim. Zarfın üstünde 214 yazıyor. Başka bir şey yok.'],
      [N, 'Uğultu bir an kesiliyor ve ahizede Remzi Usta’nın nefesi duyuluyor. Arkada bir adamın sesi bir şey soruyor. Remzi Usta ahizeyi eliyle kapatıyor, ama tam kapatamıyor.'],
      ['remzi', 'Bir de... Bir adam var burada. Kapıda. Gece üçten beri. Ceketli, bıyıklı. Elinde kareli bir çanta. Bana Ekin’i soruyor. Hiçbir şey demedim. Ama zarfı gördü. Üstündeki 214’ü gördü. Şimdi oturmuş, zarfa bakıyor. Ben ne yapayım, evlat? Zarfı ona mı vereyim, sana mı saklayayım?']],
      gelecek: 'Bir zarf, üstünde 214. Fırının kapısında Ekin’in babası. O zarfta ne var ve kime yazıldı?' }
  }
};
