import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 1: "Yanlış Grup"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Arife sabahı, düğüne doksan bir gün. Baban aile grubuna, fırının ustasına yazdığı mesajı atar: ikramiye, fırın, "Gülten duymasın".
// Kahvaltı, Arda'nın odası, öğlen kafede fotoğrafçı görüşmesi (Alaz), gece fırının önü, gece yarısı anneannenin yanlış sesli mesajı.
//
// EV SAHNESİ NOTU: Karacaların salonu ve mutfağı 'ev' mekânıyla; yatak odaları 'oda'.
// FIRIN NOTU: Karaca Fırını için ayrı mekân yok; fırının önü ve camından görünen içi 'sokak' (şafak) ile anlatılıyor.
// Mekânlar: ev, oda, kafe, sokak.
// Akış: a0 telefon > a1 kahvaltı > a2 Arda > a3-a5 kafe > a6 ayakkabılar > a7 anneannenin mesajı > a8/a8b fırın > a8c son.
// Bayraklar (sonraki bölümler okur):
//   sessize_al / babayi_ara / anneye_goster      annenin telefonundaki bildirim
//   ort_bas / arda_suclu / baba_konussun         kahvaltıda "hangi fırın?" sorusu
//   arda_sir / arda_sus / koz_arda               Arda'nın sırrı (koz_arda: karanlık son yolunun ilk kozu)
//   oy_alaz / oy_fethi / oy_selin                fotoğrafçı oylaması
//   polaroid_al / polaroid_selin / polaroid_alaz Alaz'ın ilk anlık fotoğrafı
//   ege_sor / ege_umursama / selin_bak           Ege'nin döndüğünü duyunca
//   takip / anne_iz / uyu                        gece babanın ayakkabıları
//   firin / baba_kizgin / firin_sir              fırında (takip: gizlice izledin; diğerleri: baban seni götürdü)
//   anneanne_ara / selin_yaz / sabahi_bekle      anneannenin sesli mesajı

export const cast = {};

export const bolum1 = {
  start: 'a0',
  nodes: {
    a0: { tel: { ad: 'Karacalar Resmi 👨‍👩‍👧‍👦', tur: 'grup' }, set: 'ev', bolum: 'Bölüm 1 · Yanlış Grup', on: [], lines: [
      [N, 'Arife sabahı, yediyi on iki geçe, telefonun yastığın altında üç kez titriyor. Sonra on kez. Sonra susmuyor.'],
      [N, 'Yarı uykuda elini yastığın altına sokuyorsun. Telefon avucunda sıcak, titreşimden neredeyse kayıyor. Gözünü açmadan bile biliyorsun: bu evde bir şey oldu.'],
      [N, 'Ekranda aynı isim: Karacalar Resmi. Otuz dört kişilik aile grubu. Bu saatte bu grupta yalnızca günaydın çiçekleri olur. Bu sabah çiçek yok.'],
      [N, 'En üstte babanın mesajı duruyor. Babanın, ki bu grupta yılda iki kez yazar: bayramlarda ve maç kazanınca.'],
      [N, 'Mesaj şöyle: “Rıza Usta, hamur yine oturdu. İkramiyenin yarısı fırına gitti zaten. Gülten duymasın. Sabah dörtte oradayım.”'],
      [N, 'Altında küçük, gri bir yazı: “Bu mesaj silindi.” Ama yalnızca babanın telefonundan. Herkesin ekranında mesaj hâlâ, bütün harfleriyle orada.'],
      [N, 'Altında kırk yedi yeni mesaj. Nurten Teyze: “Hangi fırın Nihat?” Turgut Dayı: “İkramiye mi? Bana borç verirsin o zaman.” Bir kuzen: üç tane gülen yüz. Bir başka kuzen: bir ekmek resmi.'],
      [N, 'Yorganı itiyorsun. Ev sessiz. Arife sabahı bu evde kimse yediden önce kalkmaz; annen hariç. Annen bu saatte mutfakta, baklava yufkasının başında.'],
      [N, 'Mutfaktan oklava sesi geliyor. Tak, tak, tak. Bir de radyo. Annen şarkıya eşlik ediyor; demek ki daha hiçbir şey görmedi.'],
      [N, 'Koridora çıkıyorsun. Parke gıcırdıyor. Annenin telefonu her zamanki yerinde: koridordaki komodinin üstünde, şarjda, ekranı yukarı bakacak şekilde.'],
      [N, 'Ekran yanıyor. Sönüyor. Yine yanıyor. Her yanışında kilit ekranında yeni bir satır: “Nurten: Gülten sen biliyor muydun?”'],
      [N, 'Babanın odasının kapısı açık. Yatak toplanmış, kenarları gergin. Babanın terlikleri yerinde; ayakkabıları yok. Annen olsa “sabah yürüyüşü” derdi. Son iki aydır her sabah.'],
      [N, 'Buzdolabının kapağında annenin mıknatısla astığı kâğıt sallanıyor: “Düğüne doksan bir gün.” Altında Selin’in el yazısı: “Panik yok.” Altı çizili, üç kez.'],
      [N, 'Oklava sesi kesiliyor. Annen mutfaktan sesleniyor: “Kim kalktı? Telefonumu getirin, ellerim unlu!”'],
      [N, 'Telefon elinin altında. Ekran yine yanıyor. Ne yapacaksın?']],
      ipucu: 'Bu sabah bir sırrın kimden önce kime ulaşacağını sen belirliyorsun. Kimin elinde olduğu, kahvaltıda kimin susacağını değiştirir.',
      choices: [
        { t: 'Bildirimleri sessize al, telefonu ekranı aşağı bakacak şekilde bırak', to: 'a1', set: 'sessize_al', toast: 'Ekran karardı. Şimdilik.' },
        { t: 'Önce babanı ara', to: 'a1', set: 'babayi_ara', toast: 'Baban ikinci çalışta açtı. Arkada bir fırın sesi vardı.' },
        { t: 'Telefonu mutfağa götür, annene göster', to: 'a1', set: 'anneye_goster', guven: { selin: -1 }, toast: 'Oklava yere düştü.' }] },

    a1: { set: 'ev', on: ['anne', 'selin', 'onur'], lines: [
      [N, 'Telefonu ters çeviriyorsun. Ekranın ışığı komodinin cilasında bir kez parlıyor, sonra sönüyor. Mutfağa eli boş giriyorsun.', 'sessize_al'],
      [N, 'Annen başını kaldırmadan “Telefonum?” diyor. “Şarjda” diyorsun. Bu doğru. Doğrunun tamamı değil ama doğru.', 'sessize_al'],
      [N, 'Babanı arıyorsun. İkinci çalışta açıyor. Arkada metal bir kapak sesi, bir de yaşlı bir adamın öksürüğü. “Ben yürüyüşteyim” diyor baban. Fısıldayarak. Yürüyüşte kimse fısıldamaz.', 'babayi_ara'],
      [N, '“Baba, gruba yazmışsın” diyorsun. Uzun bir sessizlik. Sonra: “Hangi gruba?” Sonra daha uzun bir sessizlik. Sonra telefon kapanıyor.', 'babayi_ara'],
      [N, 'Telefonu mutfağa götürüyorsun. Annen ellerini önlüğüne siliyor, ekranı okuyor. Bir kez okuyor. İki kez okuyor. Oklava elinden kayıp yere düşüyor ve yuvarlanıp buzdolabının altına giriyor.', 'anneye_goster'],
      [N, 'Annen hiçbir şey söylemiyor. Bu evde annenin hiçbir şey söylemediği an, deprem öncesi kuşların sustuğu andır.', 'anneye_goster'],
      [N, 'Sekizi çeyrek geçe kapı çalıyor. Selin her zaman çeyrek geçe gelir; tam saatte gelmek ona göre aceleciliktir. Yanında Onur, elinde iki poşet simit, burnunda kâğıt mendil.'],
      [N, 'Selin’in kolunun altında dizüstü bilgisayarı var. Ekranında, mutfağa daha girmeden açılmış bir tablo: Düğün son son üç. Satırlar renkli. Kırmızı satırlar çok.'],
      [N, 'Selin seni görünce yanağından öpüyor ve kulağına fısıldıyor: “Grubu gördün mü?” Başını sallıyorsun. “Annem?” Omuz silkiyorsun. Selin derin bir nefes alıp tabloya bir satır ekliyor. Satırın adı: Kriz bir.'],
      ['selin', 'Günaydın. Doksan bir gün. Panik yok. Kimse grubu açmasın, ben açtım, okudum, kapattım. Önce kahvaltı. Sonra kriz.'],
      ['onur', 'Günaydın efendim. Ben simit aldım efendim. Babanız fırıncı mı oldu efendim?'],
      [N, 'Selin Onur’un ayağına basıyor. Onur mendilini burnuna götürüp susuyor. Onur veteriner ve kedilere alerjisi var; kimseye söylemedi, ama cebinde her zaman bir paket mendil taşıyor.'],
      [N, 'Masa kuruluyor. Annen beyaz peyniri ince ince kesiyor, zeytini kâseye, domatesi tabağa diziyor. Çay demliğin içinde kararıyor. Herkes oturuyor. Babanın sandalyesi boş.'],
      [N, 'Masanın ortasında annenin bayram için yaptığı ayva reçeli var; kavanozun kapağına bir bez bağlanmış, bezin üstüne tükenmezle tarih yazılmış. Annen her şeye tarih yazar. Arda bir kere bir kavanozun üstüne “bitti” yazmıştı ve bir hafta konuşulmamıştı.'],
      [N, 'Onur reçel kavanozunu görünce eğilip tarihi okuyor ve “Çok güzel efendim, ekim” diyor. Bunun bir iltifat olduğunu kimse anlamıyor ama annen gülümsüyor. Onur bu evde annene bir kez “efendim” deyip kalbini kazanmıştı. Sekiz ay önce.'],
      [N, 'Arda en son geliyor. Saçı yastığın biçiminde, kulaklığı boynunda. Gece yine sabaha kadar oyun oynamış. Telefonunu masaya ters koyuyor. Bu evde herkes bu sabah telefonunu ters koyuyor.'],
      [N, 'Sonra kapı açılıyor. Baban giriyor. Elinde bir kese kâğıdı, kâğıdın içinden buhar çıkıyor. Bıyığında bir şey yok. Ama sol kaşının üstünde, beyaz, ince bir un izi var.'],
      ['baba', 'Günaydın. Yürüyüşten döndüm. Fırının önünden geçiyordum, sıcak ekmek aldım.'],
      [N, 'Kimse ekmeğe uzanmıyor. Annen babanın kaşına bakıyor. Selin babanın kaşına bakıyor. Onur bile, mendilin arkasından, babanın kaşına bakıyor.'],
      ['anne', 'Nihat. Hangi fırın?'],
      [N, 'Baban sandalyesini çekiyor ve oturmadan duruyor. Gözleri bir an sana kayıyor. O bakışı tanıyorsun. Ehliyet sınavından kaldığın gün anneme söyleme diye sana bakmıştı. Şimdi aynı bakış, ters yönde. Ne diyeceksin?']],
      ipucu: 'Kahvaltı masasında bir yalan, bir suçlu ya da bir sessizlik. Hangisini koyarsan, bu evde birinin sana bakışı değişecek.',
      choices: [
        { t: '“Rıza Usta babamın tavla arkadaşı. Fırını var, babam yardım ediyor sadece.”', to: 'a1b', set: 'ort_bas', toast: 'Babanın omuzları bir parmak indi.' },
        { t: '“Arda’nın şakası o. Gece babamın telefonunu almış.”', to: 'a1b', set: 'arda_suclu', toast: 'Arda’nın çatalı havada kaldı.' },
        { t: 'Hiçbir şey söyleme. Babana bak; o anlatsın.', to: 'a1b', set: 'baba_konussun', guven: { selin: +1 }, toast: 'Selin masanın altından elini sıktı.' }] },

    a1b: { set: 'ev', on: ['anne', 'baba', 'arda'], lines: [
      [N, 'Annen sana dönüyor. “Tavla arkadaşı” diye tekrarlıyor, kelimeyi tadına bakar gibi. Baban hemen başını sallıyor. Fazla hızlı sallıyor.', 'ort_bas'],
      ['baba', 'Rıza. Evet. Rıza Usta. Çok iyi tavla oynar. Fırında da oynuyoruz. Hamur mayalanırken. Mayalanması uzun sürüyor çünkü.', 'ort_bas'],
      [N, 'Annen bir şey demiyor. Peynirin bir dilimini daha kesiyor. O dilim diğerlerinden kalın. Annen sinirlenince peynir kalınlaşır.', 'ort_bas'],
      [N, 'Arda’nın çatalı havada duruyor. Bir sana, bir babana bakıyor. Sonra çatalı bırakıp kollarını kavuşturuyor.', 'arda_suclu'],
      ['arda', 'Ben mi? Ben sabaha kadar oyundaydım. Kanıtı var, kırk iki kişi gördü beni. Babamın telefonunun şifresini bile bilmem.', 'arda_suclu'],
      [N, 'Baban Arda’nın omzuna elini koyuyor. “Çocuğu karıştırma” diyor. Sana bakmıyor. Kurtardığın adam seni yarı yolda bırakıyor; ama gözlerinin kenarı teşekkür ediyor.', 'arda_suclu'],
      [N, 'Kimse konuşmuyor. Sessizlik masanın üstünde demlik gibi duruyor. Baban sonunda oturuyor. Kese kâğıdını açıyor. İçinde kenarları yanmış, ortası çökmüş, garip biçimli bir ekmek var.', 'baba_konussun'],
      ['baba', 'Gülten. Dedemin fırını. Karaca Fırını. Kırk yıldır kapalıydı ya. Kiraladım. İkramiyeyle. Bir de makine aldım. Hamur hep oturuyor. Henüz söyleyecektim. Bayramdan sonra.', 'baba_konussun'],
      [N, 'Annen ekmeğe bakıyor. Ekmek de annene bakıyor gibi. Sonra annen kalkıp mutfak camını silmeye başlıyor. Cam zaten temiz.', 'baba_konussun'],
      [N, 'Selin masanın altından elini sıkıyor. Tek bir kez, kısa. Bu Selin’in “iyi yaptın” deme biçimi. On yaşından beri.', 'baba_konussun'],
      [N, 'Annen telefonu koridordan alıp geliyor. Ekranı açıyor. Kilit ekranında, sessize alınmış kırk yedi mesajın üstünde Nurten Teyze’nin son satırı: “Gülten, bayramda ekmek sizden.”', 'sessize_al'],
      [N, 'Annen telefonu masaya koyuyor. Baban, telefonunun hâlâ elinde olduğunu fark edip yavaşça cebine sokuyor. Az önce sana telefonu kapattığı için utanıyor.', 'babayi_ara'],
      [N, 'Annen oklavayı buzdolabının altından süpürgenin sapıyla çıkarmış, yıkamış, masanın kenarına koymuş. Oklava orada, bütün kahvaltı boyunca, bir tanık gibi duruyor.', 'anneye_goster'],
      ['selin', 'Tamam. Herkes nefes alsın. Fırın konusu bayramdan sonra. Benim bugün üç fotoğrafçı görüşmem var ve {ad} benimle geliyor. Çünkü {ad}’in zevki var. Ve çünkü Onur’un zevki yok.'],
      ['onur', 'Doğru efendim. Benim zevkim yok efendim.'],
      [N, 'Annen sandalyesine dönüyor. Çayları dolduruyor, babanınkine iki şeker atıyor, karıştırıyor ve bardağı babanın önüne koyuyor. Ama tabağın üstüne değil. Tabağın yanına. Bir karış uzağa.'],
      [N, 'Baban bardağa uzanıyor. O bir karışı kimse görmüyor. Sen görüyorsun. Arda da görüyor. Arda’yla göz göze geliyorsunuz ve Arda ilk kez bu sabah gözlerini kaçırıyor; çünkü onun da cebinde bir şey titriyor.']],
      next: 'a2' },

    a2: { set: 'oda', on: ['arda'], lines: [
      [N, 'Kahvaltıdan sonra Arda’nın odasına giriyorsun. Kapıda kâğıttan bir levha: “Rahatsız etmeyin. Turnuva var.” Turnuva yok. Levha üç yaşında.'],
      [N, 'Oda leylak boyalı; Arda on yaşındayken seçmiş, sonra pişman olmuş ama boyatmaya üşenmiş. Duvarda posterler, masada soğumuş bir bardak çay, yatağın üstünde ters dönmüş bir telefon.'],
      [N, 'Arda sırtını sana dönmüş, pencereden üst kata bakıyor. Üst kat Kayalar’ın. On iki yıldır babanla Kemal Bey birbirine selam vermiyor. Sebep, Kayalar’ın balkon saksılarından damlayan suyun babanın çamaşırına düşmesi. Ve otoparktaki bir park yeri.'],
      ['arda', 'Kahvaltıda beni harcadın. Saygı duyuyorum. Ama harcadın.', 'arda_suclu'],
      ['arda', 'Baba fırın açmış. Fırın! Bu ev ne zaman bu kadar ilginç oldu? Ben burada yıllardır çürüyorum.', '!arda_suclu'],
      [N, 'Kalorifer borusundan bir ses geliyor. Tık. Tık. Tık. Üç kez. Yukarıdan. Arda irkilip boruya dönüyor, sonra sana dönüyor, sonra sanki hiçbir şey olmamış gibi pencereye dönüyor.'],
      [N, 'Yataktaki telefon titriyor. Ekran yukarı bakmıyor ama titreşim yorganı kıpırdatıyor. Arda telefonu kapıp ekranını göğsüne bastırıyor. Ama sen ekranı bir saniye görüyorsun.'],
      [N, 'Gelen mesajın gönderen adı: “Defter.” Yanında küçük bir kalp. Arda’nın hiçbir defteri yok. Arda hayatında defter tutmadı. Ödevleri bile telefonuna sesli kaydeder.'],
      ['arda', 'Okulun ders notları grubu o. Defter. Ders notları. Bayram ödevleri çok.'],
      [N, 'Boru bir kez daha vuruyor. Tık, tık, tık. Arda’nın kulakları kızarıyor. Kalkıp balkon kapısının tülünü düzeltiyor. Tül zaten düz.'],
      [N, 'Üst kattan, açık bir pencereden, bir pikabın iğnesi plağa değiyor. Eski bir şarkı başlıyor. Arda o şarkıyı ıslıkla çalmaya başlıyor, kendini yakalayıp susuyor.'],
      [N, 'Masanın üstünde yarım kalmış bir bayram kartı duruyor. El yapımı. Kartonun üstüne kurşun kalemle bir balkon çizilmiş, balkonun demirlerine bir saksı, saksıdan aşağı damlayan üç damla. Arda resim yapmayı ilkokulda bırakmıştı. Demek bırakmamış.'],
      [N, 'Kartı gördüğünü görüyor. Kitabını kartın üstüne kapatıyor. Kitap bir fizik kitabı, ters tutulmuş.'],
      ['arda', 'Bak. Sana bir şey söylersem anneme söyler misin? Söylersin. Selin’e söylersin. O da Excel’e yazar.'],
      [N, 'Arda’nın elleri telefonun üstünde. Bu çocuk sekiz yaşında bir kedi yavrusunu bir hafta dolabında saklamıştı ve en son kediyi sen bulmuştun. Kedinin adı Defter değildi. Ne yapacaksın?']],
      ipucu: 'Kardeşinin sırrını ister ondan duyarsın, ister bilmezden gelirsin, ister bir gün kullanmak üzere cebine koyarsın. Bu evde her sır bir gün birine lazım olur.',
      choices: [
        { t: '“Söylemem. Defter kim?”', to: 'a2b', set: 'arda_sir', toast: 'Arda kapıyı kilitledi.' },
        { t: 'Sorma. “Ders notların bol olsun” de ve çık.', to: 'a2b', set: 'arda_sus', toast: 'Arda arkandan bir şey söyleyecekti, demedi.' },
        { t: '“Kahvaltıda seni kurtarmadım ama şimdi kurtarırım. Bir şartla: borçlusun.”', to: 'a2b', set: 'koz_arda', toast: 'Arda telefonu yastığın altına soktu.' }] },

    a2b: { set: 'oda', on: ['arda'], lines: [
      [N, 'Arda kapıyı kilitliyor. Sonra pencereye gidip perdeyi çekiyor. Sonra sesini alçaltıyor, sanki üst kat duvarın içinde oturuyormuş gibi.', 'arda_sir'],
      ['arda', 'Defne. Kayalar’ın kızı. Yukarıdaki. Altı aydır. Boruya üç kez vurmak “balkona çık” demek. İki kez “babam evde.” Babam öğrenirse beni fırına atar. Artık bir fırını da var.', 'arda_sir'],
      [N, 'Gülmemeye çalışıyorsun. Beceremiyorsun. Arda bir yastık fırlatıyor, sonra kendisi de gülüyor. Gülerken kalorifer borusuna bakıyor; borunun öbür ucunda biri onu bekliyor.', 'arda_sir'],
      [N, 'Kapıyı arkandan kapatıyorsun. Koridorda durup dinliyorsun. Arda’nın odasından, çok alçak sesle, boruya üç kez vurulan bir cevap geliyor. Kimin kime cevap verdiğini öğrenmiyorsun. Şimdilik.', 'arda_sus'],
      [N, 'Arda telefonu yastığın altına sokuyor. Sana uzun uzun bakıyor. Kardeşinin yüzünde ilk kez bir hesap görüyorsun; senin hesabına karşı kendi hesabını.', 'koz_arda'],
      ['arda', 'Tamam. Borçluyum. Ama bil ki ben de bu evde bir şeyler görüyorum. Sen de bir gün bana borçlanacaksın.', 'koz_arda'],
      [N, 'Telefonuna bir bildirim düşüyor. Selin: “On dakikaya aşağıdayım. Kafede birinci adayla görüşme on birde. Kıyafetini ben seçmedim ama lütfen o tişörtü giyme.”'],
      [N, 'Hangi tişörtü kastettiğini biliyorsun. Üstünde bir kasetin resmi olan, solmuş, siyah tişört. Lise yıllarından. Çekmecenin en dibinde. Selin’in onu en son ne zaman gördüğünü merak ediyorsun.'],
      [N, 'O tişörtü giymiyorsun. Ama çekmeceyi açıp ona bir kez bakıyorsun. Sonra kapatıyorsun.']],
      next: 'a2c' },

    a2c: { set: 'ev', on: ['anne'], lines: [
      [N, 'Salondan geçerken annenin sesi duyuluyor. Annen kanepenin ucunda, telefonu ağzına bir karış yakın tutmuş, başparmağıyla kayıt tuşuna basıyor. Sesli mesaj. Otuz dört kişiye.'],
      ['anne', 'Herkese günaydın. Bayramınız şimdiden mübarek olsun. Sabahki mesajla ilgili bir açıklama yapmak istiyorum. Nihat’ın telefonu bozuk. Kendi kendine yazıyor. Fırın diye bir şey yok. Ekmeği biz bakkaldan alırız, herkes bilir.'],
      [N, 'Annen kaydı bırakmıyor. Dördüncü dakikaya giriyor. Sıra bayram menüsüne, sonra Nurten Teyze’nin geçen yılki sarmasının fazla limonlu olduğuna, sonra Selin’in düğününe geliyor.'],
      ['anne', 'Bir de düğünle ilgili herkes Selin’e değil bana yazsın. Selin’in işi çok. Ben de bu grubun yöneticisiyim. Yöneticiliği kimse benden almadı, ben de bırakmadım. Hadi öptüm.'],
      [N, 'Mesaj gidiyor. Annen telefonu dizine koyup bekliyor. On saniye içinde Turgut Dayı yazıyor: “Abla, telefonun bozuksa benim tanıdık var, ucuz yapar. Ayrıca ikramiye konusunu sonra konuşalım.”'],
      [N, 'Ardından Nurten Teyze: “Sarmam limonlu değildi Gülten.” Ardından bir kuzen, bir çiçek resmi. Altında yazı: “Hayırlı bayramlar.” Bir başka kuzen aynı çiçeği tekrar atıyor. Grup sabahki fırını unutmaya hazır; ama çiçeklerin arasından ekmek kokusu geliyor.'],
      [N, 'Annen ekrana bakıp dudaklarını büzüyor. Sonra sana dönüyor. Annen kimseye bakmadan konuşabilir; ama sana baktığında bir şey isteyecektir.'],
      ['anne', 'Sen de bugün Selin’le gidiyorsun ya. Fotoğrafçıya bak. Ucuz olsun ama ucuz görünmesin. Bir de güzel olsun. Babanın düğününde fotoğrafçı hep gözlerini kapalı çekti. Bütün albüm uyuyor.'],
      [N, 'Aşağıdan korna sesi geliyor. İki kısa, bir uzun. Selin. Selin kornayı da tabloya göre çalar. Annen pencereden bakıp el sallıyor, sonra mutfağa gidip bir şey sarmaya başlıyor; bir poşette, ayçiçeği yağı kâğıdına sarılmış iki tane kurabiye. “Yolda yersiniz” diyor. Kimse yolda kurabiye yemez. Herkes alır.']],
      next: 'a3' },

    a3: { set: 'kafe', on: ['selin', 'onur'], lines: [
      [N, 'Moda’da, ara sokakta küçük bir kafe. Tuğla duvar, ahşap tezgâh, tavandan sarkan ampuller. Arife olduğu için kafe yarı boş. Vitrinin camına biri parmağıyla bir kalp çizmiş; buğu çoktan gitmiş, kalp kalmış.'],
      [N, 'Selin köşedeki masayı seçiyor. Kapıyı gören masa. Dizüstünü açıyor, yanına bir defter, defterin yanına üç renk kalem koyuyor. Kalemlerin kapaklarından biri çiğnenmiş.'],
      ['selin', 'Üç aday. Birinci aday: on bir. İkinci: on bir buçuk. Üçüncü: on iki. Her birine yirmi dakika. Gülümsemeyin, pazarlıkta zayıflık sayılır.'],
      [N, 'Birinci aday on biri iki geçe geliyor. Telefonunu masaya koymadan oturuyor; telefon elinde, kamerası açık. Selin’e “Bu masanın ışığı çok iyi” diyor ve masayı çekiyor. Sizi değil. Masayı.'],
      [N, 'Yirmi dakika boyunca kendi takipçi sayısını üç kez söylüyor. Kalkarken Selin’in kahvesinin fotoğrafını çekiyor. Selin tablosuna bir şey yazıyor. Yazdığı tek kelime: “Hayır.”'],
      [N, 'İkinci aday tam on bir buçukta geliyor. Yetmişini geçmiş, gri takım elbiseli, ceketinin cebinde bir mendil. Adı Fethi Bey. Elinde eski, deri kaplı bir albüm var.'],
      [N, 'Albümü Selin’in önüne koyup açıyor. Siyah beyaz bir düğün. Çok genç bir kadın, çok genç bir adam. Kadının saçları kabarık, adamın bıyığı ince. Selin bir süre konuşamıyor.'],
      ['selin', 'Bunlar annemle babam.'],
      [N, 'Fethi Bey başını sallıyor. “Otuz iki yıl önce” diyor. “Babanız her karede gözlerini kapattı. Bir tanesinde açık. Onu da anneniz değil, pastayı izliyor.” Albümü çeviriyor. Gerçekten de.'],
      [N, 'Fethi Bey’in elleri titriyor. Albümün sayfasını çevirirken titriyor, kahve fincanını tutarken titriyor. Onur başka yere bakıyor. Sen de. Selin bakıyor; Selin her şeye bakar.'],
      [N, 'Albümün son sayfasında bir kare daha var. Pastanın başında, beyaz bir elbisenin eteğine yapışmış, iki örgülü, dişleri eksik bir kız çocuğu. Annenin küçük kuzeni olmalı. Ama Selin parmağını fotoğrafa koyup “Bu ben olacaktım” diyor. “Doğmadan önce. Hep böyle düşünürdüm.”'],
      [N, 'Fethi Bey gülümsüyor. “Herkes kendi anne babasının düğününde bir yer arar” diyor. “Bulamaz. Sonra kendi düğününü yapar.” Selin kalemini masaya bırakıyor. Bir dakika boyunca hiçbir şey yazmıyor.'],
      [N, 'Üçüncü aday on ikiyi yedi geçe geliyor. Kafenin kapısı rüzgârla açılıyor ve içeri önce bir sırt çantası, sonra bir makine, sonra özür dileyen bir ses giriyor.'],
      [N, 'Sırt çantasının fermuarından bir simit sarkıyor. Ceketin omuzlarında yağmur damlaları var, saçları rüzgârda bir yöne yatmış, öbür yöne dönmeye karar verememiş.'],
      ['alaz', 'Kusura bakmayın! Minibüs Kurbağalıdere’de durdu, şoför simit aldı, ben de aldım, ayıp olmasın diye. Alaz ben. Fotoğrafçı. Rize. Çay içmem, sormayın.'],
      [N, 'Alaz’ın boynunda iki makine var. Biri büyük, siyah, ciddi. Öbürü küçük, krem rengi, oyuncak gibi. Anlık fotoğraf makinesi; çektiğin anda kâğıdı ağzından çıkaran cinsten.'],
      [N, 'Alaz oturmadan önce küçük makineyi kaldırıp Selin’i çekiyor. Flaş patlıyor. Makine vızıldayıp bir kâğıt tükürüyor. Alaz kâğıdı sallayarak Selin’e uzatıyor.'],
      ['alaz', 'Bakın. Henüz bir şey yok. Bekleyin. Gelin hanım ortaya çıkıyor. Ve gelin hanım hiç gülmüyor. Ben güldürürüm. Tarifem bu.'],
      [N, 'Kâğıdın üstünde yavaş yavaş Selin beliriyor: kaşları çatık, kalem kapağı ağzında. Onur kahkahayı mendilinin içine gömüyor. Selin fotoğrafı ters çevirip masaya koyuyor ama atmıyor.'],
      [N, 'Selin bilgisayarını Alaz’a çeviriyor. Ekranda sözleşme taslağı. On dördüncü madde kırmızı: “Fotoğrafçı, aile bireyleriyle duygusal ilişkiye girmez.”'],
      ['alaz', 'On dört. Hah. Hiç girmem. Ben makineyle evliyim. İki makineyle. Çok eşlilik ama yasal.'],
      [N, 'Alaz bunu söylerken sana bakıyor. Bir saniye. Sonra gözlerini Selin’e döndürüyor ama gözünün ucu sende kalıyor. Selin bilgisayarı kapatıp sana dönüyor.'],
      ['selin', 'Karar senin. Ben iki gecedir uyumadım, benim kararım güvenilmez. Kimi alayım?']],
      ipucu: 'Bu düğünün bütün karelerini kimin çekeceğini seçiyorsun. Ama bir oy, oy verdiğin kişiden çok, seni dinleyeni değiştirir.',
      choices: [
        { t: '“Alaz. Seni güldürecek biri lazım.”', to: 'a4', set: 'oy_alaz', guven: { alaz: +1 }, toast: 'Alaz makinesinin kapağını takmayı unuttu.' },
        { t: '“Fethi Bey. Annemle babamı o çekti, sizi de o çeksin.”', to: 'a4', set: 'oy_fethi', toast: 'Fethi Bey albümü kapattı.' },
        { t: '“Sen biliyorsun abla. Hep biliyorsun.”', to: 'a4', set: 'oy_selin', guven: { selin: +1 }, toast: 'Selin kalem kapağını bıraktı.' }] },

    a4: { set: 'kafe', on: ['alaz', 'selin', 'onur'], lines: [
      [N, 'Selin tablosunda Alaz’ın satırını yeşile boyuyor. Alaz bunu görünce masaya iki kez vuruyor, sonra kendini tutup ciddi bir yüz takınıyor. Ciddi yüzü üç saniye sürüyor.', 'oy_alaz'],
      [N, 'Fethi Bey kalkmadan önce Selin’in elini tutuyor. “Kızım” diyor. “Ben artık düğün çekemem. Ellerim titriyor, görüyorsunuz. Ama o çocuk iyi. Geçen ay bir cenazede çekti. Ağlayan herkese bir fotoğraf verdi.” Ve Alaz’ı gösteriyor.', 'oy_fethi'],
      [N, 'Fethi Bey albümü masada bırakıp gidiyor. “Annenize verin. Benim başka nüshası var.” Kapıda dönüp Alaz’a el sallıyor. Alaz ayağa kalkıp eğiliyor. Selin tabloda Alaz’ın satırını yeşile boyuyor.', 'oy_fethi'],
      [N, 'Selin bir sana bakıyor, bir Alaz’a. Sonra gözünü kapatıp “Alaz” diyor. “Çünkü bana hiç bakmayan tek kişi o. Herkes bana gelin gibi bakıyor. O bana fotoğraf gibi baktı.” Satırı yeşile boyuyor.', 'oy_selin'],
      [N, 'Onur kasaya gidiyor. Selin telefonla annenizle konuşmaya çıkıyor; kafenin önünde volta atıyor, eli havada. Masada sen ve Alaz kalıyorsunuz. Bir de ters duran, gülmeyen bir gelin fotoğrafı.'],
      [N, 'Alaz sırt çantasından simidi çıkarıp ikiye bölüyor, yarısını sana uzatıyor. “Minibüs şoförünün simidi” diyor. “Bereketli. Bunu yiyen düğün çeker.” Sen gülüyorsun. Simit bayat. İkiniz de yiyorsunuz.'],
      [N, 'Alaz küçük makineyi masaya koyuyor. Sonra hiç sormadan seni çekiyor. Flaş. Vızıltı. Makine bir kâğıt daha tükürüyor. Alaz kâğıdı sallamadan sana uzatıyor.'],
      ['alaz', 'Sallamayın. Bu bir efsane. Sallamak işe yaramaz. Sadece beklemek işe yarar. Hayattaki her şey gibi. Bunu bir çay ustası söylemişti, ben çay içmiyorum ama sözü aldım.'],
      [N, 'Kâğıdın üstünde yavaş yavaş sen beliriyorsun. Gülüyorsun. Neye güldüğünü hatırlamıyorsun. Kenarda bulanık bir ampul, bir tuğla, bir de Alaz’ın parmağının ucu.'],
      ['alaz', 'Ben bu fotoğrafları insanlara veririm. Hiç saklamam. Saklarsam bir gün dolabı açarım, yüzlerce insan bana bakar. Kendi düğünümde bile oturacak yer kalmaz.'],
      [N, 'Ona neden fotoğrafçı olduğunu soruyorsun. Alaz omuz silkiyor. Altı yıl bir bankada kredi dosyası doldurmuş. Bir gün bir müşteri, kredi çektiği düğünün fotoğraflarını getirip masasına koymuş, “bunlar için borçlandım, bakın değdi mi” demiş.'],
      ['alaz', 'Baktım. Değmişti. Ertesi gün istifa ettim. Annem hâlâ komşulara bankada çalıştığımı söylüyor. Ben de düzeltmiyorum. Bazı yalanlar annelerin hakkıdır.'],
      [N, 'Banka lafını duyunca aklın sabahki kahvaltıya, babanın kaşındaki una gidiyor. Alaz bunu görüyor; yüzünden bir şey geçtiğini görüyor ama ne olduğunu sormuyor. Yalnızca küçük makinenin kapağını bir açıp bir kapatıyor.'],
      [N, 'Ama bu kâğıdı uzatırken parmakları biraz fazla kalıyor kenarında. Sen tutuyorsun, o bırakmıyor. Yarım saniye. Sonra bırakıyor. Sonra tavandaki ampule bakıyor, sanki ampul çok ilginçmiş gibi.'],
      [N, 'Selin camın arkasından sana bakıyor. Telefon kulağında. Eli havada durmuş. On dördüncü madde, Selin’in yüzünde kırmızı yanıp sönüyor. Fotoğrafı ne yapacaksın?']],
      ipucu: 'Bir anlık fotoğraf küçük bir kâğıttır. Kimin cebine girerse, o kişinin bir sonraki bakışı değişir.',
      choices: [
        { t: 'Fotoğrafı cüzdanına koy', to: 'a5', set: 'polaroid_al', guven: { alaz: +1 }, toast: 'Alaz ampule bakmaya devam etti. Gülümseyerek.' },
        { t: 'Selin’in ters fotoğrafının yanına koy: “Bunlar albüme.”', to: 'a5', set: 'polaroid_selin', guven: { selin: +1 }, toast: 'Camın arkasında Selin’in eli indi.' },
        { t: 'Ona geri uzat: “Bunu sen sakla. Bir kere de sen sakla.”', to: 'a5', set: 'polaroid_alaz', guven: { alaz: +1 }, toast: 'Alaz fotoğrafı ceketinin iç cebine koydu.' }] },

    a5: { set: 'kafe', on: ['onur', 'selin', 'alaz'], lines: [
      [N, 'Fotoğrafı cüzdanının şeffaf bölmesine koyuyorsun. Kimlik kartının önüne. Kimlikteki asık suratlı sen, şimdi gülen bir senin arkasında kalıyor.', 'polaroid_al'],
      [N, 'İki fotoğraf masada yan yana. Gülmeyen bir gelin, gülen bir kardeş. Selin içeri girince ikisine birden bakıyor. Sonra ikisini birden çantasına koyuyor. “Albüme” diyor. Sesi bir an yumuşuyor.', 'polaroid_selin'],
      [N, 'Alaz fotoğrafı alıyor. Bir süre bakıyor. Sonra ceketinin iç cebine koyuyor ve cebin üstüne elini bir kez bastırıyor; içindekinin oradan kaçmayacağından emin olmak ister gibi.', 'polaroid_alaz'],
      ['alaz', 'İlk defa bir tane sakladım. Bunu sözleşmeye yazmayın. On beşinci madde olur.', 'polaroid_alaz'],
      [N, 'Onur kasadan dönüyor. Elinde dört kahve, burnunda mendil. Kahveleri dağıtırken, hava durumunu söyler gibi, bir cümle söylüyor.'],
      ['onur', 'Bu arada efendim, iyi haber. Kardeşim Ege dönüyor. Berlin’den. Yarın sabah iniyor. Düğünde müzik onda. Biliyorsunuz değil mi, Ege’yi? Sizinle aynı lisedeydi galiba.'],
      [N, 'Kahve elinde ılık. Sonra ılık değil. Fincanın kulpu parmağında birden çok ağır.'],
      [N, 'Ege. Lise. Okul bahçesinin en arkasındaki bank. Bir kaset. Kasetin üstünde Ege’nin el yazısı: Yan Yana, Taraf B. Sonra Berlin. Sonra bir mesaj. Sonra o mesajın altında yedi yıldır duran tek kelime: Görüldü.'],
      [N, 'O bankın tahtasına bir pergelle iki harf kazınmıştı. Biri seninki. Okul her yaz bankları boyatırdı ama o iki harf boyanın altından hep belli olurdu. Yedi yıldır o okulun önünden geçmiyorsun.'],
      [N, 'Kaset hâlâ bir yerde. Çekmecenin en dibinde, solmuş siyah tişörtün altında. Teyp yok artık. Dinleyemezsin. Ama atamazsın da.'],
      [N, 'Selin bir anda çok meşgul oluyor. Bilgisayarını açıyor, kapatıyor, kalem kapağını ağzına götürüyor. Sana bakmıyor. Selin her şeye bakar. Ama şu an sana bakmıyor.'],
      [N, 'Alaz bir sana, bir Selin’e, bir Onur’a bakıyor. Fotoğrafçıdır; odadaki ışığın nereden değiştiğini herkesten önce görür. Makinesine uzanıp sonra elini geri çekiyor.'],
      ['onur', 'Efendim? İyi misiniz efendim? Kahve sıcak mı efendim?'],
      [N, 'Onur’un yüzü öyle iyi niyetli ki ona bir şey söylemek, bir yavru köpeği azarlamak gibi. Kahvenin kulpu parmağında. Ne diyeceksin?']],
      ipucu: 'Yedi yıllık bir “Görüldü”ye bugün ilk cevabını veriyorsun. Ama kime verdiğine dikkat et: bu masada onu dinleyen üç kişi var.',
      choices: [
        { t: '“Ne zaman iniyor?”', to: 'a6', set: 'ege_sor', guven: { ege: +1 }, toast: 'Onur saati söyledi. Sen ezberledin.' },
        { t: '“Güzel. Sevindim.” Kahveni iç, konuyu değiştir.', to: 'a6', set: 'ege_umursama', guven: { alaz: +1 }, toast: 'Alaz sana bir peçete uzattı. Kahve dökülmüştü.' },
        { t: 'Selin’e bak ve bekle. Bir şey biliyor.', to: 'a6', set: 'selin_bak', toast: 'Selin kalem kapağını ısırıp kırdı.' }] },

    a6: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, '“On birde” diyor Onur. “Sabah. Annem havalimanına gidecek. Canlı yayın yapacak. Kendisi her şeyi canlı yayınlar.” Saati ezberliyorsun ve ezberlediğin için kendine kızıyorsun.', 'ege_sor'],
      [N, 'Kahvenin yarısı fincan tabağına dökülmüş. Fark etmemişsin. Alaz bir peçeteyi katlayıp tabağın altına sıkıştırıyor, sana bakmadan. “Fincan titriyordu” diyor. “Masa değil.”', 'ege_umursama'],
      [N, 'Selin kalem kapağını ısırıp kırıyor. Kapağın yarısı masaya düşüyor. “Ben bir şey bilmiyorum” diyor, sen hiçbir şey sormadan. Sonra kalkıp lavaboya gidiyor ve on dakika dönmüyor.', 'selin_bak'],
      [N, 'Akşam. Arife akşamı bu evde baklava kokar. Bu akşam da kokuyor; annen sabah yarım bıraktığı yufkaları tamamlamış. Ama fırına sürmemiş. Tepsi tezgâhın üstünde, çiğ, bekliyor.'],
      [N, 'Annen her yıl baklavayı mahalle fırınına götürür. Bu yıl götürmüyor. Hangi fırına götüreceğini bilmiyor çünkü. Tepsinin üstüne bir temiz bez örtmüş, bezin üstüne de tahta kaşık koymuş. Ağırlık olsun diye.'],
      [N, 'Baban salonda, televizyonun karşısında. Televizyon kapalı. Baban gazete okuyor. Gazete ters. Annen mutfakta cam siliyor. Cam bu akşam üçüncü kez siliniyor.'],
      [N, 'Arda odasından çıkıp salonun ortasında duruyor, iki ebeveynine bakıyor, sonra hiçbir şey söylemeden buzdolabını açıp bir yoğurt alıyor. Kaşıksız. Yoğurtla birlikte odasına geri dönüyor. Bu evin en akıllısı belki de o.'],
      ['anne', 'Nihat. Baklavayı nereye götüreyim? Sen söyle. Sen fırın bilirsin artık.'],
      ['baba', 'Gülten. Yarın bayram. Bayramdan sonra konuşalım. Söz.'],
      [N, 'Annen cevap vermiyor. Bu evde cevap verilmeyen her cümle, ertesi sabah sesli mesaj olarak geri döner. Dört dakikalık. Kırk kişiye.'],
      [N, 'Gece yarısına doğru herkes odasına çekiliyor. Kapıların altından ışıklar sönüyor. Arda’nın odasından boruya hafif bir vuruş geliyor; iki kez. “Babam evde.”'],
      [N, 'Yatmadan önce Selin’den bir mesaj geliyor. Bir tablo ekran görüntüsü. Bugünün satırı: “Fotoğrafçı: Alaz. Durum: tamam.” Altında yeni bir satır, sarı: “Müzik: Ege. Durum: ?” Soru işaretini kimin koyduğunu biliyorsun.'],
      [N, 'Ekran görüntüsünün altında Selin’in tek cümlesi: “Bunu yanlışlıkla attım. Sil.” Silmiyorsun. Selin’in yanlışlıkla bir şey yaptığı hiç görülmedi.'],
      [N, 'Su içmek için mutfağa iniyorsun. Koridorun ucunda, kapının önünde, babanın ayakkabıları duruyor. Sabah giydiği kahverengi ayakkabılar. Burunları kapıya dönük. Hazır. Bağcıkları gevşetilmiş, içine çorap konmuş.'],
      [N, 'Ayakkabıların tabanında beyaz bir toz. Parmağını sürüyorsun. Un. İnce, yumuşak, kokusuz. Ayakkabının yanında da, kapının önünde, babanın eski, kareli kaşkolü katlanmış duruyor. Sabah dört için.'],
      [N, 'Saat bire on var. Saat dörde üç saat. Babanın kapısının altından horultu geliyor; sakin, düzenli, otuz yıllık bir horultu. Ne yapacaksın?']],
      ipucu: 'Bir sırrın içine kendi ayağınla da girebilirsin, birini de sokabilirsin. Ya da sabahı bekleyip sırrın kendi gelmesini.',
      choices: [
        { t: 'Alarmı üç buçuğa kur. Sabah onu takip edeceksin.', to: 'a7', set: 'takip', toast: 'Alarm kuruldu. Uykun kaçtı.' },
        { t: 'Annenin kapısını tıklat: “Uyuyor musun?”', to: 'a7', set: 'anne_iz', toast: 'Annen ilk tıklamada açtı. Uyumuyordu.' },
        { t: 'Ayakkabıları olduğu gibi bırak. Yat, uyu.', to: 'a7', set: 'uyu', toast: 'Uyumadın. Ama yattın.' }] },

    a7: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Alarmı üç buçuğa kuruyorsun. Telefonu yastığın altına sokuyorsun. Sonra çıkarıp saate bakıyorsun. Sonra yine sokuyorsun. Uykun bir kere kaçınca geri gelmiyor.', 'takip'],
      [N, 'Annenin kapısını tıklatıyorsun. Kapı ilk tıklamada açılıyor. Annen uyumuyor. Yatağın kenarında oturmuş, telefonunda grubun mesajlarını en baştan, tek tek okuyor.', 'anne_iz'],
      ['anne', 'Ayakkabılarına un bulaşmış, değil mi? Biliyorum. İki aydır biliyorum. Saçı fırın kokuyor. Sen ne sandın, otuz iki yıllık kocamın kokusunu bilmez miyim?', 'anne_iz'],
      [N, 'Annen telefonu kapatıyor. “Ben kızmadım” diyor. “Bana söylemedi diye kırıldım. Aynı şey değil. Sen de bir gün anlarsın.” Sonra ışığı kapatıyor. Sen kapıda bir süre daha duruyorsun.', 'anne_iz'],
      [N, 'Yatıyorsun. Uyumuyorsun. Tavandaki çatlağı sayıyorsun; çocukken ona nehir derdin. Nehrin bir kolu kapıya, bir kolu pencereye gidiyor.', 'uyu'],
      [N, 'Gece yarısını kırk geçe telefon bir kez titriyor. Karacalar Resmi. Bu saatte bu grupta hiçbir şey olmaz.'],
      [N, 'Bir sesli mesaj. Bir dakika on iki saniye. Gönderen: Anneanne. Anneannen yazı yazmaz. Yalnızca konuşur. Ve hep yanlış kişiye konuşur, çünkü isimleri okumaya üşenir; öyle der.'],
      [N, 'Kulaklığını takıp mesajı açıyorsun. Önce bir televizyon sesi. Sonra anneannenin boğazını temizlemesi. Sonra sesi, her zamanki gibi telefonu ağzına çok yakın tutmuş, kocaman.'],
      ['anneanne', 'Cemil Bey oğlum. Emlakçı Cemil Bey, sen misin? Evi bayramdan sonra gösterelim. Pazartesi. Ama çocuklar bilmesin. Bayramdan sonra söylerim. Benim gözüm artık o merdivenleri görmüyor oğlum. Bir de Turgut sıkıştırıyor. Tamam mı? Tamam. Allaha emanet.'],
      [N, 'Mesaj bitiyor. Altında kimse yok. Henüz. Grubun geri kalanı uyuyor. Mesajın yanındaki iki gri tik, maviye dönmek için sabahı bekliyor.'],
      [N, 'Kuzguncuk’taki ev. Yokuşun üstünde, mavi, ahşap, iki katlı. Merdivenleri gıcırdar. Alt katı çarşaflarla örtülü. Her bayram oradaydın. Her yaz. Her kötü gününde.'],
      [N, 'Yedi yaşındayken o evin merdiveninde dizini yarmıştın. Anneannen yarayı kolonyayla silip üstüne bir parça lokum koymuştu. “Tatlı olsun diye” demişti. Hâlâ izi var.'],
      [N, 'Bahçede bir erik ağacı vardı. Her yaz anneannen erikleri tuzla yedirirdi; ekşiliğinden yüzün buruşurdu, o gülerdi. Ağacın gövdesinde dedenin çaktığı bir çivi, çivide bir kova. Kova hâlâ orada mı, bilmiyorsun. Son bayramda bakmamıştın.'],
      [N, 'Mesajı bir kez daha dinliyorsun. Bu sefer arkadaki televizyonu değil, anneannenin nefesini dinliyorsun. “Gözüm görmüyor” derken sesi bir an kırılıyor. Sonra hemen “Turgut sıkıştırıyor” diye toparlıyor. Anneannen kırılmaz; kırılınca başka birinin adını söyler.'],
      [N, 'Ekranın ışığı tavana vuruyor. Arda’nın odasından boruya tek bir vuruş geliyor; kimseye değil, uykuda bir el. Mesajı ilk duyan sensin. Ne yapacaksın?']],
      ipucu: 'Bir sesli mesaj sabaha kadar sessiz kalabilir. Ya da şimdi birine ulaşır. Kimin ilk duyacağı, bayram sabahı kimin kime nasıl bakacağını değiştirir.',
      choices: [
        { t: 'Anneanneni hemen ara', to: 'a7c', set: 'anneanne_ara', toast: 'Anneannen ilk çalışta açtı: “Kim bu saatte?”' },
        { t: 'Selin’e yaz: “Uyuyor musun? Gruba bak.”', to: 'a7c', set: 'selin_yaz', guven: { selin: +1 }, toast: 'Selin üç saniyede yazmaya başladı.' },
        { t: 'Telefonu kapat. Sabah herkesle birlikte duyarsın.', to: 'a7c', set: 'sabahi_bekle', toast: 'İki gri tik orada kaldı.' }] },

    a7c: { set: 'oda', route: [['takip', 'a8'], ['', 'a8b']] },

    a8: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Anneannenle konuşmanın sesi hâlâ kulağında: “Yarın gelin, konuşuruz. Baklava getirin. Bir de şunu sil, annen duymasın.” Silemeyeceğini ona anlatamamıştın.', 'anneanne_ara'],
      [N, 'Selin’in gece yarısı mesajı hâlâ ekranında: “Excel’e yazıyorum: Anneanne. Kriz iki. Bir de, Ege yarın gelince garip davranma. Lütfen. Benim için.”', 'selin_yaz'],
      [N, 'Telefonu kapatmadan önce gri tiklerden birinin maviye döndüğünü görmüştün. Biri duydu. Kim olduğunu bilmiyorsun.', 'sabahi_bekle'],
      [N, 'Dördü yedi geçe kapı tık diye kapanıyor. Üç dakika sayıp montunu alıyorsun. Merdivenlerde ışık yakmıyorsun. Üst kattan horultu geliyor. Kemal Bey de uyuyor.'],
      [N, 'Sokak boş. Sokak lambaları turuncu. Kaldırımda bir kedi, bir de babanın kaşkolünün kareleri, iki sokak ileride, köşeyi dönüyor.'],
      [N, 'Peşinden gidiyorsun. Baban hızlı yürüyor; yürüyüş yapan biri gibi değil, işe geç kalan biri gibi. Bir kez durup arkasına bakıyor. Sen bir kapı aralığına giriyorsun. Kalbin yürüyüşten hızlı.'],
      [N, 'Üçüncü sokakta, eski bir binanın altında, bir dükkânın kepengi yarıya kadar açık. Kepengin üstünde solmuş harfler: Karaca Fırını. Altında daha küçük harflerle: Kuruluş bin dokuz yüz elli sekiz.'],
      [N, 'Bu dükkânı biliyorsun. Çocukken önünden geçerken baban hep yavaşlardı. Baban bir kez “burada büyüdüm” demişti, sonra konuyu değiştirmişti.'],
      [N, 'Şimdi camlar silinmiş. İçeride ışık var. Bir taş fırının ağzı turuncu parlıyor. Cama yaklaşıyorsun. Sıcaklık camın içinden yüzüne vuruyor.'],
      [N, 'İçeride baban. Gömleğinin kollarını sıvamış, beline beyaz bir önlük bağlamış. Önlüğün üstünde dedenin adı nakışlı: Zafer. Babanın kollarında un, bıyığında un, kaşında yine un.'],
      [N, 'Yanında yaşlı, kambur, gülümseyen bir adam. Rıza Usta olmalı. Elleri babanınkilerin iki katı. Babanın hamuru yoğurmasını izliyor ve her seferinde başını iki yana sallıyor.'],
      [N, 'Baban hamuru tezgâha vuruyor. Hamur yayılıyor, sonra oturuyor. Baban dirseklerini tezgâha dayayıp başını ellerinin arasına alıyor. Rıza Usta elini babanın omzuna koyuyor ve baban gülüyor. Annenin yanında son iki aydır hiç gülmediği gibi.'],
      [N, 'Tezgâhın kenarında, un çuvallarının üstünde, bir defter açık. Sayılar. Sayıların çoğu kırmızı. En altta büyük bir rakam ve yanında babanın el yazısı: “Selin’in salon kaporası. Dokunma.”'],
      [N, 'Çuvalların üstünde bir firmanın adı basılı: Kayalar Un. Üst kat. Kemal Bey’in dükkânı. Baban on iki yıldır selam vermediği adamın ununu yoğuruyor.'],
      [N, 'Baban başını kaldırıyor. Cama bakıyor. Bir an göz göze geliyorsunuz; sonra fırının ışığı camda parlıyor ve seni görüp görmediğini bilmiyorsun. Ne yapacaksın?']],
      ipucu: 'Babanın en gizli yerine geldin. Oraya girmek bir şey, oradan bir şey alıp çıkmak başka bir şey. Bu fırın seni hatırlayacak.',
      choices: [
        { t: 'Kapıyı aç, içeri gir: “Hamuru ben de yoğurayım mı?”', to: 'a8c', set: 'firin', toast: 'Rıza Usta sana bir önlük attı.' },
        { t: 'İçeri gir ama hesap sor: “İkramiye nerede baba?”', to: 'a8c', set: 'baba_kizgin', guven: { selin: +1 }, toast: 'Babanın elinden hamur düştü.' },
        { t: 'Hiçbir şey yapma. Geri dön, sırrı onunla bırak.', to: 'a8c', set: 'firin_sir', toast: 'Fırının ışığı sırtında kaldı.' }] },

    a8b: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Anneannenle konuşmanın sesi hâlâ kulağında: “Yarın gelin, konuşuruz. Baklava getirin. Bir de şunu sil, annen duymasın.” Silemeyeceğini ona anlatamamıştın.', 'anneanne_ara'],
      [N, 'Selin’in gece yarısı mesajı hâlâ ekranında: “Excel’e yazıyorum: Anneanne. Kriz iki. Bir de, Ege yarın gelince garip davranma. Lütfen. Benim için.”', 'selin_yaz'],
      [N, 'Telefonu kapatmadan önce gri tiklerden birinin maviye döndüğünü görmüştün. Biri duydu. Kim olduğunu bilmiyorsun.', 'sabahi_bekle'],
      [N, 'Dörde on var. Kapın iki kez, çok hafif tıklanıyor. Kapıyı açıyorsun. Baban. Kaşkolü boynunda, ayakkabıları elinde, çoraplarıyla koridorda duruyor.'],
      ['baba', 'Işığın yanıyordu. Uyumadığını biliyorum. Annene söyleme. Giyin. Sana bir şey göstereceğim.'],
      [N, 'Merdivenlerden çoraplarınızla iniyorsunuz; ayakkabıları apartmanın kapısında giyiyorsunuz. Baban bunu yıllardır yapıyor olmalı. Bir basamağı, gıcırdayanı, atlıyor. Sen de atlıyorsun.'],
      [N, 'Sokak boş. Lambalar turuncu. Baban ellerini cebine sokmuş yürüyor. Yolda hiç konuşmuyor. Yalnızca bir köşede durup bir kediye cebinden bir parça ekmek atıyor. Kedi onu tanıyor.'],
      [N, 'Bir ara “Dedeni hatırlıyor musun?” diye soruyor. Hatırlamıyorsun; sen doğmadan ölmüş. Baban başını sallıyor. “Ben de az hatırlıyorum” diyor. “Ellerini hatırlıyorum. Bir de sabah dörtte uyandırdığını. Hamur bekler derdi. Hamur kimseyi beklemez aslında. Biz hamuru bekleriz.”'],
      [N, 'Üçüncü sokakta bir dükkânın kepengi yarıya kadar açık. Üstünde solmuş harfler: Karaca Fırını. Kuruluş bin dokuz yüz elli sekiz. Baban kepengin altından eğilip giriyor. Sen de.'],
      [N, 'İçerisi sıcak. Taş fırının ağzı turuncu. Duvarlar yeni badanalı ama köşelerde eski is duruyor. Bir askıda beyaz bir önlük; üstünde dedenin adı nakışlı: Zafer.'],
      [N, 'Tezgâhın başında yaşlı, kambur bir adam. Rıza Usta. Seni görünce gözleri kısılıyor, sonra açılıyor. “Bu Zafer Abi’nin torunu” diyor. “Burnu aynı.”'],
      [N, 'Baban önlüğü bağlıyor. Hamuru tezgâha vuruyor. Hamur yayılıyor, sonra oturuyor. Baban hamura bakıp gülüyor. Annenin yanında son iki aydır hiç gülmediği gibi.'],
      [N, 'Tezgâhın kenarında bir defter açık. Sayıların çoğu kırmızı. En altta babanın el yazısı: “Selin’in salon kaporası. Dokunma.” Un çuvallarının üstünde de bir ad: Kayalar Un. Üst kat. Kemal Bey.'],
      ['baba', 'Annene söyleyecektim. Bayramdan sonra. Sana önce söylüyorum çünkü sen de benim gibisin. Bir şeyi bitirmeden kimseye göstermezsin.'],
      [N, 'Baban hamurun yarısını sana doğru itiyor. Elleri unlu, gözleri seninkilerde. Ne yapacaksın?']],
      ipucu: 'Babanın en gizli yerine seni o getirdi. Hamura el atmak bir şey, hesap sormak başka bir şey. Bu fırın seni hatırlayacak.',
      choices: [
        { t: 'Kollarını sıva: “Hamuru ben de yoğurayım.”', to: 'a8c', set: 'firin', toast: 'Rıza Usta sana bir önlük attı.' },
        { t: '“Önce söyle: ikramiye nerede baba?”', to: 'a8c', set: 'baba_kizgin', guven: { selin: +1 }, toast: 'Babanın elinden hamur düştü.' },
        { t: '“Bu senin fırının baba. Ben sadece izleyeyim.”', to: 'a8c', set: 'firin_sir', toast: 'Baban başını salladı. Biraz bozuldu.' }] },

    a8c: { set: 'sokak', mood: 'safak', on: ['baba'], son: true, lines: [
      [N, 'Rıza Usta sana bir önlük atıyor. Önlük kocaman; dizlerine iniyor. Hamur sıcak, yumuşak, canlı. Rıza Usta elini seninkinin üstüne koyup hızını yavaşlatıyor. “Kızma hamura” diyor. “Hamur kızgın eli bilir. Oturur.”', 'firin'],
      [N, 'O sabah fırından ilk kez kabarmış bir ekmek çıkıyor. Kenarları altın. Baban ekmeği iki eliyle tutup sana uzatıyor. Hiçbir şey söylemiyor. Bıyığının altında bir şey titriyor.', 'firin'],
      [N, 'Babanın elinden hamur kayıp düşüyor. Un havaya kalkıyor ve ikinizin arasında ince bir bulut olup yavaşça iniyor.', 'baba_kizgin'],
      ['baba', 'Yarısı burada. Yarısı Selin’in salon kaporasında. Kendi babam bu fırında öldü, biliyor musun? Ben de bankada ölmek istemedim. Hepsi bu. Bunu annene ben söyleyeceğim. Senden önce.', 'baba_kizgin'],
      [N, 'Baban önlüğünü çıkarıp sana uzatıyor. “Al” diyor. “Hesap soran yoğurur.” Yoğuruyorsun. Kızgın yoğuruyorsun. Hamur oturuyor. Baban gülüyor. İkiniz birden gülüyorsunuz.', 'baba_kizgin'],
      [N, 'Fırının önünde, kaldırımda duruyorsun. Kepengin altından ışık sızıyor. Baban seni görmedi ya da görmezden geldi; bunu hiçbir zaman sormayacaksın. Sır onun. Sen yalnızca kokusunu taşıyorsun.', 'firin_sir'],
      [N, 'Gökyüzü griden maviye dönüyor. Bayram sabahı. Uzaktan bir caminin hoparlöründen tekbir sesi geliyor. Rıza Usta başını kaldırıp dinliyor, sonra ellerini önlüğüne silip “Bayram” diyor. Yalnızca bu kadar.'],
      [N, 'Sokağın başında ilk simitçi tablasını kuruyor. Bir apartmanın penceresinden biri halı silkeliyor. Bayram sabahının ilk sesi bir halı sesi oluyor; ikincisi bir kapı, üçüncüsü bir çocuğun ayakkabısını arayan sesi.'],
      [N, 'Rıza Usta tezgâhın altından küçük bir kâğıt torba çıkarıp sana uzatıyor. İçinde iki tane susamlı, sıcak, minicik çörek. “Zafer Abi bayram sabahları bunları dağıtırdı” diyor. “Mahalleye. Kim olursa.”'],
      [N, 'Baban fırından ilk tepsiyi çıkarıp kapının önüne koyuyor. Annenin çiğ bıraktığı baklava. Kimse fark etmeden gece getirmiş olmalı. Şerbet bekleyen, altın rengi, kırk dilim.'],
      ['baba', 'Annen bunu benim pişirdiğimi bilmeyecek. Ya da bilecek. Bilmiyorum. Bu evde kim neyi biliyor, ben artık onu bilmiyorum.'],
      [N, 'Telefonun titriyor. Gruptan değil. Kayıtlı olmayan, yurt dışından bir numara. Ama o profil fotoğrafını tanıyorsun: bir kaset. Üstünde el yazısı.'],
      [N, 'Mesaj tek satır. “Uçağa biniyorum. Annem hepimizi anneannene bayram ziyaretine götürüyormuş. Dünürler büyükleri ziyaret edermiş. Görüşürüz.”'],
      [N, 'Ekran söndü sanıyorsun. Sönmüyor. “Yazıyor” yazısı üç kez gidip geliyor. Sonra bir satır daha.'],
      [N, '“Hâlâ Görüldü mü atıyorsun?”'],
      [N, 'Telefonu unlu elinle göğsüne bastırıyorsun. Ekranda beyaz bir parmak izi kalıyor. Yedi yıl önce bir mesajı açıp cevap vermeden bırakmıştın. Şimdi aynı soru, bayram sabahının ilk ışığında, bir kez daha bekliyor.'],
      [N, 'Baban fırının kapısından sana bakıyor. Telefonuna değil, yüzüne. “Kimden?” diye sormuyor. Yalnızca başını sallayıp içeri dönüyor. Bu evde herkes bu sabah birbirinin sırrını gördü ve hiçbirini sormadı.'],
      [N, 'Ekranda “yazıyor” yazısı bir kez daha beliriyor, sonra kayboluyor. Ege de yazıp siliyor. Yedi yıl sonra ikiniz aynı anda, iki ayrı şehirde, aynı ekrana bakıyorsunuz. Parmağın klavyenin üstünde. Henüz hiçbir şey yazmıyorsun.']],
      gelecek: 'Bayram öğleden sonrası Kuzguncuk’ta: anneannenin satılık evi, kapıdaki emlakçı, iki aile bir salonda ve yedi yıl sonra ilk kez aynı kapının eşiğinde Ege.' }
  }
};
