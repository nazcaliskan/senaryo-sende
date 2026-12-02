import { N } from '../_ortak.js';

// Sessize Al · Bölüm 1: "Arife Mesajı"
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
    a0: { tel: { ad: 'Karacalar Resmi 👨‍👩‍👧‍👦', tur: 'grup' }, set: 'ev', bolum: 'Bölüm 1 · Arife Mesajı', on: [], lines: [
      [N, 'Arife sabahı, yediyi on iki geçe, telefonun yastığın altında önce üç kez titriyor, sonra on kez, sonra da susmayı tamamen unutuyor.'],
      [N, 'Yarı uykuda elini yastığın altına sokuyorsun; telefon avucunda sıcacık, titreşimden neredeyse kaçacak. Gözünü açmana gerek yok, biliyorsun: bu evde bir şey oldu ve herkes senden önce öğrendi.'],
      [N, 'Ekranda tek bir isim var: Karacalar Resmi, otuz dört kişilik aile grubu. Bu saatte burada yalnızca günaydın çiçekleri açar, ama bu sabah bahçede tek bir çiçek yok.'],
      [N, 'En üstte babanın mesajı duruyor. Evet, babanın; bu grupta yılda iki kez yazan, biri bayram, biri de maç kazanınca olan babanın.'],
      [N, 'Mesaj aynen şöyle: “Rıza Usta, hamur yine oturdu. İkramiyenin yarısı fırına gitti zaten. Gülten duymasın. Sabah dörtte oradayım.” Gülten’in duymaması için otuz dört kişiye yazılmış, ne yalan söyleyeyim, sağlam bir plan.'],
      [N, 'Altında küçük, gri bir yazı var: “Bu mesaj silindi.” Ama yalnızca babanın telefonundan silinmiş; geri kalan herkesin ekranında bütün harfleriyle, gururla duruyor.'],
      [N, 'Ardından kırk yedi yeni mesaj. Nurten Teyze “Hangi fırın Nihat?” diye soruyor, Turgut Dayı “İkramiye mi? Bana borç verirsin o zaman” diye fırsatı kaçırmıyor, bir kuzen üç gülen yüz, bir başkası da durumu özetleyen bir ekmek resmi atmış.'],
      [N, 'Yorganı itiyorsun. Ev sessiz, çünkü arife sabahı bu evde kimse yediden önce kalkmaz; annen hariç. Annen bu saatte mutfakta, baklava yufkasının başında, dünyadan habersiz.'],
      [N, 'Mutfaktan oklavanın tak, tak, tak sesi geliyor, bir de radyo. Annen şarkıya eşlik ediyor ve sesi gayet neşeli; demek ki henüz hiçbir şey görmedi.'],
      [N, 'Koridora çıkıyorsun, parke seni ele vermek için gıcırdıyor. Annenin telefonu her zamanki yerinde, koridordaki komodinin üstünde şarjda, ekranı da tabii ki yukarı bakıyor.'],
      [N, 'Ekran yanıp sönüyor, sonra yine yanıyor ve her yanışında kilit ekranına yeni bir satır düşüyor: “Nurten: Gülten sen biliyor muydun?”'],
      [N, 'Babanın kapısı açık, yatak askerî disiplinle toplanmış. Terlikleri yerinde ama ayakkabıları yok; annen olsa “sabah yürüyüşü” derdi, son iki aydır her sabah çıkılan o meşhur yürüyüş.'],
      [N, 'Buzdolabının kapağında annenin mıknatısla astığı kâğıt sallanıyor: “Düğüne doksan bir gün.” Altında Selin’in el yazısıyla, üç kez çizilmiş bir “Panik yok” var; üç kez çizilen bir panik yok, panik var demektir.'],
      [N, 'Oklava sesi kesiliyor ve annenin sesi mutfaktan geliyor: “Kim kalktı? Telefonumu getirin, ellerim unlu!”'],
      [N, 'Telefon elinin altında, ekran bir kez daha yanıyor. Aile tarihinin en uzun sabahı şu an senin başparmağına bakıyor. Ne yapacaksın?']],
      ipucu: 'Bu sabah bir sırrın kimden önce kime ulaşacağını sen belirliyorsun. Kimin elinde olduğu, kahvaltıda kimin susacağını değiştirir.',
      choices: [
        { t: 'Bildirimleri sessize al, telefonu ekranı aşağı bakacak şekilde bırak', to: 'a1', set: 'sessize_al', toast: 'Ekran karardı. Şimdilik.' },
        { t: 'Önce babanı ara', to: 'a1', set: 'babayi_ara', toast: 'Baban ikinci çalışta açtı. Arkada bir fırın sesi vardı.' },
        { t: 'Telefonu mutfağa götür, annene göster', to: 'a1', set: 'anneye_goster', guven: { selin: -1 }, toast: 'Oklava yere düştü.' }] },

    a1: { set: 'ev', on: ['anne', 'selin', 'onur'], lines: [
      [N, 'Telefonu ters çeviriyorsun; ekranın ışığı komodinin cilasında son bir kez parlayıp sönüyor. Mutfağa eli boş, yüzü masum giriyorsun.', 'sessize_al'],
      [N, 'Annen başını kaldırmadan “Telefonum?” diye soruyor, sen de “Şarjda” diyorsun. Doğru söylüyorsun; doğrunun tamamını söylemiyorsun, o kadar.', 'sessize_al'],
      [N, 'Babanı arıyorsun, ikinci çalışta açıyor. Arkada metal bir kapak sesi, bir de yaşlı bir adamın öksürüğü var. “Ben yürüyüşteyim” diye fısıldıyor baban; oysa dünyada fısıldayarak yürüyüş yapan tek bir insan yok.', 'babayi_ara'],
      [N, '“Baba, gruba yazmışsın” diyorsun. Uzun bir sessizlik, ardından “Hangi gruba?”, ardından daha da uzun bir sessizlik ve sonunda telefon, babanın yerine kararını verip kapanıyor.', 'babayi_ara'],
      [N, 'Telefonu mutfağa götürüyorsun. Annen ellerini önlüğüne silip ekranı bir kez, sonra bir kez daha okuyor; oklava elinden kayıyor, yerde yuvarlanıyor ve utanmış gibi gidip buzdolabının altına saklanıyor.', 'anneye_goster'],
      [N, 'Annen tek kelime etmiyor. Bu evde annenin hiçbir şey söylemediği an, deprem öncesinde kuşların sustuğu o andır.', 'anneye_goster'],
      [N, 'Sekizi çeyrek geçe kapı çalıyor, çünkü Selin her zaman çeyrek geçe gelir; tam saatte gelmek ona göre aceleciliktir. Yanında elinde iki poşet simit, burnunda kâğıt mendille Onur var.'],
      [N, 'Selin’in koltuğunun altında dizüstü bilgisayarı, ekranında da daha mutfağa girmeden açılmış bir tablo duruyor: Düğün son son üç. Satırlar rengârenk, ama kırmızılar açık ara önde.'],
      [N, 'Selin seni yanağından öperken kulağına “Grubu gördün mü?” diye fısıldıyor. Başını sallıyorsun; “Annem?” diye soruyor, omuz silkiyorsun. Derin bir nefes alıp tabloya yeni bir satır ekliyor: Kriz bir.'],
      ['selin', 'Günaydın. Doksan bir gün. Panik yok. Kimse grubu açmasın, ben açtım, okudum, kapattım. Önce kahvaltı. Sonra kriz.'],
      ['onur', 'Günaydın efendim. Ben simit aldım efendim. Babanız fırıncı mı oldu efendim?'],
      [N, 'Selin Onur’un ayağına basıyor ve Onur mendilini burnuna götürüp susuyor. Onur veteriner, üstelik kedilere alerjisi var; bunu kimseye söylemedi ama cebinden bir paket mendil hiç eksik olmuyor.'],
      [N, 'Masa kuruluyor. Annen beyaz peyniri jilet gibi kesiyor, zeytini kâseye, domatesi tabağa diziyor, çay demlikte usul usul kararıyor. Herkes oturuyor; babanın sandalyesi ise boş, ve boşluğu bütün masadan büyük.'],
      [N, 'Masanın ortasında annenin bayram için yaptığı ayva reçeli duruyor; kapağına bez bağlanmış, beze tükenmezle tarih yazılmış. Annen her şeye tarih yazar. Arda bir keresinde bir kavanozun üstüne “bitti” yazmıştı, bir hafta kimse onunla konuşmamıştı.'],
      [N, 'Onur kavanoza eğilip tarihi okuyor ve “Çok güzel efendim, ekim” diyor. Bunun iltifat olduğunu kimse anlamıyor ama annen gülümsüyor; Onur bu kadının kalbini sekiz ay önce tek bir “efendim” ile fethetmişti.'],
      [N, 'Arda en son geliyor; saçı yastığın biçimini almış, kulaklığı boynunda, belli ki gece yine sabaha kadar oyundaymış. Telefonunu masaya ters koyuyor. Bu sabah bu evde herkes telefonunu ters koyuyor, sanki yeni bir aile geleneği başlamış gibi.'],
      [N, 'Sonra kapı açılıyor ve baban giriyor, elindeki kese kâğıdından buhar tütüyor. Bıyığı tertemiz, ama sol kaşının üstünde ince, bembeyaz, inkâr edilemez bir un izi var.'],
      ['baba', 'Günaydın. Yürüyüşten döndüm. Fırının önünden geçiyordum, sıcak ekmek aldım.'],
      [N, 'Kimse ekmeğe uzanmıyor. Annen babanın kaşına bakıyor, Selin babanın kaşına bakıyor, Onur bile mendilinin arkasından babanın kaşına bakıyor. O kaş şu an bu evin en çok izlenen yayını.'],
      ['anne', 'Nihat. Hangi fırın?'],
      [N, 'Baban sandalyesini çekiyor ama oturamıyor. Gözleri bir an sana kayıyor ve o bakışı tanıyorsun: ehliyetten kaldığın gün “anneme söyleme” diye sen ona böyle bakmıştın. Şimdi aynı bakış, ters yönden geliyor. Ne diyeceksin?']],
      ipucu: 'Kahvaltı masasında bir yalan, bir suçlu ya da bir sessizlik. Hangisini koyarsan, bu evde birinin sana bakışı değişecek.',
      choices: [
        { t: '“Rıza Usta babamın tavla arkadaşı. Fırını var, babam yardım ediyor sadece.”', to: 'a1b', set: 'ort_bas', toast: 'Babanın omuzları bir parmak indi.' },
        { t: '“Arda’nın şakası o. Gece babamın telefonunu almış.”', to: 'a1b', set: 'arda_suclu', toast: 'Arda’nın çatalı havada kaldı.' },
        { t: 'Hiçbir şey söyleme. Babana bak; o anlatsın.', to: 'a1b', set: 'baba_konussun', guven: { selin: +1 }, toast: 'Selin masanın altından elini sıktı.' }] },

    a1b: { set: 'ev', on: ['anne', 'baba', 'arda'], lines: [
      [N, 'Annen sana dönüp “Tavla arkadaşı” diye tekrarlıyor, kelimenin tadına bakar gibi. Baban hemen başını sallıyor; fazla hızlı, fazla hevesli, yakalanmış bir öğrenci gibi.', 'ort_bas'],
      ['baba', 'Rıza. Evet. Rıza Usta. Çok iyi tavla oynar. Fırında da oynuyoruz. Hamur mayalanırken. Mayalanması uzun sürüyor çünkü.', 'ort_bas'],
      [N, 'Annen bir şey demeden peynirden bir dilim daha kesiyor ve o dilim ötekilerin iki katı kalınlıkta çıkıyor. Bu evde annen sinirlenince peynir kalınlaşır; bunu bilmeyen bu masada yaşamaz.', 'ort_bas'],
      [N, 'Arda’nın çatalı havada kalıyor. Bir sana, bir babana bakıyor, sonra çatalı bırakıp kollarını kavuşturuyor; avukatını istemek üzere olan bir sanık gibi.', 'arda_suclu'],
      ['arda', 'Ben mi? Ben sabaha kadar oyundaydım. Kanıtı var, kırk iki kişi gördü beni. Babamın telefonunun şifresini bile bilmem.', 'arda_suclu'],
      [N, 'Baban elini Arda’nın omzuna koyup “Çocuğu karıştırma” diyor, sana bakmadan. Kurtardığın adam seni yarı yolda bırakıyor, ama gözlerinin kenarı sessizce teşekkür ediyor.', 'arda_suclu'],
      [N, 'Kimse konuşmuyor; sessizlik masanın ortasında ikinci bir demlik gibi duruyor. Baban sonunda oturup kese kâğıdını açıyor. İçinden kenarları yanmış, ortası çökmüş, ekmekten çok bir itirafa benzeyen bir şey çıkıyor.', 'baba_konussun'],
      ['baba', 'Gülten. Dedemin fırını. Karaca Fırını. Kırk yıldır kapalıydı ya. Kiraladım. İkramiyeyle. Bir de makine aldım. Hamur hep oturuyor. Henüz söyleyecektim. Bayramdan sonra.', 'baba_konussun'],
      [N, 'Annen ekmeğe bakıyor, ekmek de sanki annene bakıyor. Sonra annen kalkıp mutfak camını silmeye başlıyor; cam zaten pırıl pırıl, ama bu evde camın temiz olması silinmemesi için bir sebep değildir.', 'baba_konussun'],
      [N, 'Selin masanın altından elini bir kez, kısa ve sıkı sıkıyor. Bu, Selin’in on yaşından beri “iyi yaptın” deme biçimi; kelimeleri tabloya saklıyor çünkü.', 'baba_konussun'],
      [N, 'Annen telefonu koridordan alıp geliyor ve ekranı açıyor. Sessize alınmış kırk yedi mesajın tepesinde Nurten Teyze’nin son satırı parlıyor: “Gülten, bayramda ekmek sizden.”', 'sessize_al'],
      [N, 'Annen telefonu masaya koyuyor. Baban kendi telefonunun hâlâ elinde olduğunu fark edip onu yavaşça cebine sokuyor; az önce yüzüne kapattığı telefonun ağırlığı omuzlarında.', 'babayi_ara'],
      [N, 'Annen oklavayı buzdolabının altından süpürge sapıyla çıkarmış, yıkamış, masanın kenarına bırakmış. Kahvaltı boyunca orada, mahkemede ifade vermeyi bekleyen bir tanık gibi duruyor.', 'anneye_goster'],
      ['selin', 'Tamam. Herkes nefes alsın. Fırın konusu bayramdan sonra. Benim bugün üç fotoğrafçı görüşmem var ve {ad} benimle geliyor. Çünkü {ad}’in zevki var. Ve çünkü Onur’un zevki yok.'],
      ['onur', 'Doğru efendim. Benim zevkim yok efendim.'],
      [N, 'Annen yerine dönüp çayları dolduruyor; babanınkine iki şeker atıp karıştırıyor ve bardağı önüne koyuyor. Ama tabağın üstüne değil, yanına, tam bir karış uzağa.'],
      [N, 'Baban bardağa uzanıyor. O bir karışı kimse görmüyor; sen görüyorsun, Arda da görüyor. Arda’yla göz göze geliyorsunuz ve Arda bu sabah ilk kez gözlerini kaçırıyor, çünkü onun da cebinde bir şey titriyor.']],
      next: 'a2' },

    a2: { set: 'oda', on: ['arda'], lines: [
      [N, 'Kahvaltıdan sonra Arda’nın odasına giriyorsun. Kapıda kâğıttan bir levha asılı: “Rahatsız etmeyin. Turnuva var.” Turnuva yok; levha üç yaşında ve artık odanın emektarı.'],
      [N, 'Oda leylak rengi; Arda on yaşında seçmiş, ertesi gün pişman olmuş, ama boyatmaya üşendiği için on yıldır pişmanlığın içinde uyuyor. Masada soğumuş bir çay, yatağın üstünde ters dönmüş bir telefon.'],
      [N, 'Arda sırtını sana dönmüş, pencereden üst kata bakıyor. Üst kat Kayalar’ın; babanla Kemal Bey on iki yıldır selamlaşmıyor. Sebep, Kayalar’ın saksısından babanın çamaşırına damlayan su, bir de otoparktaki bir park yeri. Uluslararası krizler daha azıyla başlamıştır.'],
      ['arda', 'Kahvaltıda beni harcadın. Saygı duyuyorum. Ama harcadın.', 'arda_suclu'],
      ['arda', 'Baba fırın açmış. Fırın! Bu ev ne zaman bu kadar ilginç oldu? Ben burada yıllardır çürüyorum.', '!arda_suclu'],
      [N, 'Kalorifer borusundan bir ses geliyor: tık, tık, tık, üç kez, yukarıdan. Arda irkilip boruya, sonra sana, sonra da hiçbir şey olmamış gibi pencereye dönüyor. Oyunculuk hocası olsa sınıfta bırakırdı.'],
      [N, 'Yataktaki telefon titreyip yorganı kıpırdatıyor. Arda telefonu kapıp ekranını göğsüne bastırıyor, ama sen o bir saniyede ekranı görmeye yetişiyorsun.'],
      [N, 'Gönderenin adı “Defter”, yanında da küçük bir kalp. Arda’nın hayatında tek bir defteri olmadı; ödevlerini bile telefonuna sesli kaydeder. Demek ki bu defter, çok özel bir defter.'],
      ['arda', 'Okulun ders notları grubu o. Defter. Ders notları. Bayram ödevleri çok.'],
      [N, 'Boru bir kez daha vuruyor, tık, tık, tık, ve Arda’nın kulakları domates rengine dönüyor. Kalkıp balkon kapısının tülünü düzeltiyor; tül zaten dümdüz, ama Arda’nın elleri bir iş arıyor.'],
      [N, 'Üst kattaki açık pencereden bir pikabın iğnesi plağa değiyor ve eski bir şarkı başlıyor. Arda farkında olmadan ıslıkla eşlik ediyor, sonra kendini yakalayıp ıslığı yarıda yutuyor.'],
      [N, 'Masada yarım kalmış, el yapımı bir bayram kartı duruyor. Kartona kurşun kalemle bir balkon çizilmiş, demirlerinde bir saksı, saksıdan aşağı üç damla. Arda resmi ilkokulda bıraktığını söylemişti; demek ki yalan söylemiş, hem de güzel çiziyor.'],
      [N, 'Kartı gördüğünü görüyor ve kitabını üstüne kapatıyor. Kitap bir fizik kitabı; ters tutulmuş, ki bu da bu odada fiziğin ne kadar okunduğunu anlatıyor.'],
      ['arda', 'Bak. Sana bir şey söylersem anneme söyler misin? Söylersin. Selin’e söylersin. O da Excel’e yazar.'],
      [N, 'Arda’nın elleri telefonun üstünde, savunma pozisyonunda. Bu çocuk sekiz yaşındayken bir kedi yavrusunu bir hafta dolabında saklamıştı ve kediyi de sonunda sen bulmuştun. Kedinin adı Defter değildi. Ne yapacaksın?']],
      ipucu: 'Kardeşinin sırrını ister ondan duyarsın, ister bilmezden gelirsin, ister bir gün kullanmak üzere cebine koyarsın. Bu evde her sır bir gün birine lazım olur.',
      choices: [
        { t: '“Söylemem. Defter kim?”', to: 'a2b', set: 'arda_sir', toast: 'Arda kapıyı kilitledi.' },
        { t: 'Sorma. “Ders notların bol olsun” de ve çık.', to: 'a2b', set: 'arda_sus', toast: 'Arda arkandan bir şey söyleyecekti, demedi.' },
        { t: '“Kahvaltıda seni kurtarmadım ama şimdi kurtarırım. Bir şartla: borçlusun.”', to: 'a2b', set: 'koz_arda', toast: 'Arda telefonu yastığın altına soktu.' }] },

    a2b: { set: 'oda', on: ['arda'], lines: [
      [N, 'Arda önce kapıyı kilitliyor, sonra perdeyi çekiyor, sonra da üst kat duvarın içinde oturup dinliyormuş gibi sesini alçaltıyor. Gizli servisler bu kadar özen göstermez.', 'arda_sir'],
      ['arda', 'Defne. Kayalar’ın kızı. Yukarıdaki. Altı aydır. Boruya üç kez vurmak “balkona çık” demek. İki kez “babam evde.” Babam öğrenirse beni fırına atar. Artık bir fırını da var.', 'arda_sir'],
      [N, 'Gülmemeye çalışıyorsun ve fena hâlde beceremiyorsun. Arda bir yastık fırlatıyor, sonra kendisi de gülmeye başlıyor; ama gülerken gözü kalorifer borusunda, borunun öbür ucunda onu bekleyen birinde.', 'arda_sir'],
      [N, 'Kapıyı arkandan kapatıp koridorda bir süre dinliyorsun. Arda’nın odasından boruya çok alçak sesle üç vuruş gidiyor. Kimin kime cevap verdiğini öğrenmiyorsun; şimdilik.', 'arda_sus'],
      [N, 'Arda telefonu yastığın altına sokup sana uzun uzun bakıyor. Kardeşinin yüzünde ilk kez bir hesap görüyorsun; senin hesabına karşı tutulmuş, faiziyle birlikte bir hesap.', 'koz_arda'],
      ['arda', 'Tamam. Borçluyum. Ama bil ki ben de bu evde bir şeyler görüyorum. Sen de bir gün bana borçlanacaksın.', 'koz_arda'],
      [N, 'Telefonuna Selin’den bir bildirim düşüyor: “On dakikaya aşağıdayım. Kafede birinci adayla görüşme on birde. Kıyafetini ben seçmedim ama lütfen o tişörtü giyme.”'],
      [N, 'Hangi tişörtü kastettiğini çok iyi biliyorsun: üstünde bir kaset resmi olan, solmuş, siyah, liseden kalma tişört. Çekmecenin en dibinde yatıyor. Selin’in onu en son ne zaman gördüğünü merak ediyorsun, çünkü sen bile en son ne zaman baktığını hatırlamıyorsun.'],
      [N, 'O tişörtü giymiyorsun. Ama çekmeceyi açıp ona bir kez, eski bir arkadaşa selam verir gibi bakıyorsun, sonra çekmeceyi kapatıyorsun.']],
      next: 'a2c' },

    a2c: { set: 'ev', on: ['anne'], lines: [
      [N, 'Salondan geçerken annenin sesi duyuluyor. Annen kanepenin ucuna ilişmiş, telefonu ağzına bir karış yaklaştırmış, başparmağıyla kayıt tuşuna basıyor: otuz dört kişiye sesli mesaj. Basın açıklaması başlıyor.'],
      ['anne', 'Herkese günaydın. Bayramınız şimdiden mübarek olsun. Sabahki mesajla ilgili bir açıklama yapmak istiyorum. Nihat’ın telefonu bozuk. Kendi kendine yazıyor. Fırın diye bir şey yok. Ekmeği biz bakkaldan alırız, herkes bilir.'],
      [N, 'Annen kaydı bırakmıyor, dördüncü dakikaya giriyor. Sıra önce bayram menüsüne, sonra Nurten Teyze’nin geçen yılki sarmasının fazla limonlu olduğuna, en sonunda da Selin’in düğününe geliyor. Fırın meselesi bu arada sarmanın arkasında kayboluyor.'],
      ['anne', 'Bir de düğünle ilgili herkes Selin’e değil bana yazsın. Selin’in işi çok. Ben de bu grubun yöneticisiyim. Yöneticiliği kimse benden almadı, ben de bırakmadım. Hadi öptüm.'],
      [N, 'Mesaj gidiyor ve annen telefonu dizine koyup bekliyor. On saniye içinde Turgut Dayı yazıyor: “Abla, telefonun bozuksa benim tanıdık var, ucuz yapar. Ayrıca ikramiye konusunu sonra konuşalım.” Turgut Dayı hiçbir konuyu kapatmaz, yalnızca sonraya erteler.'],
      [N, 'Ardından Nurten Teyze: “Sarmam limonlu değildi Gülten.” Ardından bir kuzen “Hayırlı bayramlar” yazılı bir çiçek, bir başkası da aynı çiçeği yeniden atıyor. Grup sabahki fırını unutmaya hazır, ama çiçeklerin arasından hâlâ ekmek kokusu geliyor.'],
      [N, 'Annen ekrana bakıp dudaklarını büzüyor, sonra sana dönüyor. Annen kimseye bakmadan saatlerce konuşabilir; ama sana baktığı an bir şey isteyecek demektir.'],
      ['anne', 'Sen de bugün Selin’le gidiyorsun ya. Fotoğrafçıya bak. Ucuz olsun ama ucuz görünmesin. Bir de güzel olsun. Babanın düğününde fotoğrafçı hep gözlerini kapalı çekti. Bütün albüm uyuyor.'],
      [N, 'Aşağıdan iki kısa, bir uzun korna geliyor; Selin kornayı bile tabloya göre çalar. Annen pencereden el sallayıp mutfağa koşuyor ve yağlı kâğıda sarılmış iki kurabiyeyle dönüyor: “Yolda yersiniz.” Kimse yolda kurabiye yemez, ama herkes alır.']],
      next: 'a3' },

    a3: { set: 'kafe', on: ['selin', 'onur'], lines: [
      [N, 'Moda’da, bir ara sokakta küçük bir kafe: tuğla duvar, ahşap tezgâh, tavandan sarkan ampuller. Arife olduğu için yarı boş. Vitrinin camına biri parmağıyla bir kalp çizmiş; buğu çoktan gitmiş ama kalp inatla kalmış.'],
      [N, 'Selin kapıyı gören köşe masayı seçiyor, çünkü Selin her girişi kontrol altında tutar. Dizüstünü açıyor, yanına bir defter, defterin yanına üç renk kalem diziyor; kalemlerden birinin kapağı çoktan çiğnenmiş.'],
      ['selin', 'Üç aday. Birinci aday: on bir. İkinci: on bir buçuk. Üçüncü: on iki. Her birine yirmi dakika. Gülümsemeyin, pazarlıkta zayıflık sayılır.'],
      [N, 'Birinci aday on biri iki geçe geliyor. Telefonu elinden bırakmadan oturuyor, kamerası açık, ve Selin’e “Bu masanın ışığı çok iyi” deyip masanın fotoğrafını çekiyor. Sizi değil, masayı; belli ki masayla evlenmek istiyor.'],
      [N, 'Yirmi dakika boyunca kendi takipçi sayısını üç kez söylüyor, kalkarken de Selin’in kahvesinin fotoğrafını çekiyor. Selin tablosuna tek bir kelime yazıyor: “Hayır.” Büyük harfle.'],
      [N, 'İkinci aday tam on bir buçukta, saniyesi saniyesine geliyor. Yetmişini geçmiş, gri takım elbiseli, ceket cebinde mendili olan bir beyefendi bu: Fethi Bey. Elinde eski, deri kaplı bir albüm var.'],
      [N, 'Albümü Selin’in önüne koyup açıyor. Siyah beyaz bir düğün: saçları kabarık, çok genç bir kadın ve bıyığı ince, çok genç bir adam. Hayatında ilk kez Selin’in sözü tablodan önce bitiyor.'],
      ['selin', 'Bunlar annemle babam.'],
      [N, 'Fethi Bey başını sallıyor: “Otuz iki yıl önce. Babanız her karede gözlerini kapattı. Bir tanesinde açık, onda da annenize değil, pastaya bakıyor.” Albümü çeviriyor ve evet, baban pastaya âşık gibi bakıyor.'],
      [N, 'Fethi Bey’in elleri sayfayı çevirirken de, fincanı tutarken de titriyor. Onur başka bir yere bakıyor, sen de; ama Selin bakıyor, çünkü Selin her şeye bakar.'],
      [N, 'Son sayfada bir kare daha var: pastanın başında, beyaz bir eteğe yapışmış, iki örgülü, dişleri eksik bir kız çocuğu. Annenin küçük kuzeni olmalı, ama Selin parmağını fotoğrafa koyup “Bu ben olacaktım” diyor. “Doğmadan önce. Hep böyle düşünürdüm.”'],
      [N, 'Fethi Bey gülümsüyor: “Herkes anne babasının düğününde kendine bir yer arar, bulamaz, sonra kendi düğününü yapar.” Selin kalemini masaya bırakıyor ve tam bir dakika boyunca hiçbir şey yazmıyor; bu, Selin için neredeyse bir rekor.'],
      [N, 'Üçüncü aday on ikiyi yedi geçe geliyor. Kapı rüzgârla açılıyor ve içeri önce bir sırt çantası, sonra bir fotoğraf makinesi, en son da durmadan özür dileyen bir ses giriyor.'],
      [N, 'Çantanın fermuarından bir simit sarkıyor. Ceketin omuzları yağmurlu, saçları rüzgârda bir yöne yatmış ve öbür yöne dönüp dönmemeye hâlâ karar verememiş.'],
      ['alaz', 'Kusura bakmayın! Minibüs Kurbağalıdere’de durdu, şoför simit aldı, ben de aldım, ayıp olmasın diye. Alaz ben. Fotoğrafçı. Rize. Çay içmem, sormayın.'],
      [N, 'Alaz’ın boynunda iki makine asılı. Biri büyük, siyah ve ciddi; öbürü küçük, krem rengi, oyuncak gibi. Anlık fotoğraf makinesi bu, çektiğin anda kâğıdı ağzından dil gibi çıkaran cinsten.'],
      [N, 'Alaz oturmadan küçük makineyi kaldırıp Selin’i çekiyor. Flaş patlıyor, makine vızıldayıp bir kâğıt tükürüyor ve Alaz kâğıdı sallaya sallaya Selin’e uzatıyor.'],
      ['alaz', 'Bakın. Henüz bir şey yok. Bekleyin. Gelin hanım ortaya çıkıyor. Ve gelin hanım hiç gülmüyor. Ben güldürürüm. Tarifem bu.'],
      [N, 'Kâğıdın üstünde yavaş yavaş Selin beliriyor: kaşları çatık, kalem kapağı ağzında, tam bir denetim raporu gibi. Onur kahkahasını mendiline gömüyor. Selin fotoğrafı ters çevirip masaya koyuyor; ama dikkat et, atmıyor.'],
      [N, 'Selin bilgisayarını Alaz’a çeviriyor. Ekranda sözleşme taslağı var ve on dördüncü madde kıpkırmızı: “Fotoğrafçı, aile bireyleriyle duygusal ilişkiye girmez.”'],
      ['alaz', 'On dört. Hah. Hiç girmem. Ben makineyle evliyim. İki makineyle. Çok eşlilik ama yasal.'],
      [N, 'Alaz bunu söylerken sana bakıyor; tam bir saniye. Sonra gözlerini Selin’e çeviriyor, ama gözünün ucu masada unutulmuş bir şemsiye gibi sende kalıyor. Selin bilgisayarı kapatıp sana dönüyor.'],
      ['selin', 'Karar senin. Ben iki gecedir uyumadım, benim kararım güvenilmez. Kimi alayım?']],
      ipucu: 'Bu düğünün bütün karelerini kimin çekeceğini seçiyorsun. Ama bir oy, oy verdiğin kişiden çok, seni dinleyeni değiştirir.',
      choices: [
        { t: '“Alaz. Seni güldürecek biri lazım.”', to: 'a4', set: 'oy_alaz', guven: { alaz: +1 }, toast: 'Alaz makinesinin kapağını takmayı unuttu.' },
        { t: '“Fethi Bey. Annemle babamı o çekti, sizi de o çeksin.”', to: 'a4', set: 'oy_fethi', toast: 'Fethi Bey albümü kapattı.' },
        { t: '“Sen biliyorsun abla. Hep biliyorsun.”', to: 'a4', set: 'oy_selin', guven: { selin: +1 }, toast: 'Selin kalem kapağını bıraktı.' }] },

    a4: { set: 'kafe', on: ['alaz', 'selin', 'onur'], lines: [
      [N, 'Selin Alaz’ın satırını yeşile boyuyor. Alaz bunu görünce masaya iki kez vuruyor, sonra kendini toplayıp ciddi bir yüz takınıyor; ciddi yüz üç saniye dayanıyor, bu da onun kişisel rekoru olabilir.', 'oy_alaz'],
      [N, 'Fethi Bey kalkmadan Selin’in elini tutuyor: “Kızım, ben artık düğün çekemem, ellerim titriyor, görüyorsunuz. Ama o çocuk iyi. Geçen ay bir cenazede çekti, ağlayan herkese bir fotoğraf verdi.” Ve eliyle Alaz’ı gösteriyor.', 'oy_fethi'],
      [N, 'Fethi Bey albümü masada bırakıyor: “Annenize verin, bende başka nüshası var.” Kapıda dönüp Alaz’a el sallıyor, Alaz da ayağa kalkıp eğiliyor. Selin, kaybettiği oylamayı kazanılmış sayarak Alaz’ın satırını yeşile boyuyor.', 'oy_fethi'],
      [N, 'Selin bir sana, bir Alaz’a bakıyor, sonra gözünü kapatıp “Alaz” diyor. “Çünkü bana gelin gibi bakmayan tek kişi o. Bana fotoğraf gibi baktı.” Satır yeşile boyanıyor ve Selin bunu yaparken neredeyse gülümsüyor.', 'oy_selin'],
      [N, 'Onur kasaya gidiyor, Selin de annenizle konuşmak için dışarı çıkıp kafenin önünde eli havada volta atmaya başlıyor. Masada sen, Alaz ve ters duran, gülmeyen bir gelin fotoğrafı kalıyorsunuz.'],
      [N, 'Alaz çantadan simidi çıkarıp ikiye bölüyor ve yarısını sana uzatıyor: “Minibüs şoförünün simidi, bereketlidir. Bunu yiyen düğün çeker.” Gülüyorsun. Simit taş gibi bayat, ama ikiniz de sonuna kadar yiyorsunuz.'],
      [N, 'Alaz küçük makineyi masaya koyuyor ve hiç sormadan seni çekiyor. Flaş, vızıltı, ve makine bir kâğıt daha tükürüyor. Alaz bu sefer kâğıdı sallamadan sana uzatıyor.'],
      ['alaz', 'Sallamayın. Bu bir efsane. Sallamak işe yaramaz. Sadece beklemek işe yarar. Hayattaki her şey gibi. Bunu bir çay ustası söylemişti, ben çay içmiyorum ama sözü aldım.'],
      [N, 'Kâğıdın üstünde yavaş yavaş sen beliriyorsun ve gülüyorsun. Neye güldüğünü hatırlamıyorsun bile; kenarda bulanık bir ampul, bir tuğla, bir de Alaz’ın kadraja kaçmış parmak ucu var.'],
      ['alaz', 'Ben bu fotoğrafları insanlara veririm. Hiç saklamam. Saklarsam bir gün dolabı açarım, yüzlerce insan bana bakar. Kendi düğünümde bile oturacak yer kalmaz.'],
      [N, 'Ona neden fotoğrafçı olduğunu soruyorsun. Alaz omuz silkip anlatıyor: altı yıl bankada kredi dosyası doldurmuş, sonra bir gün bir müşteri, kredi çektiği düğünün fotoğraflarını masasına koyup “bunlar için borçlandım, bakın değdi mi” demiş.'],
      ['alaz', 'Baktım. Değmişti. Ertesi gün istifa ettim. Annem hâlâ komşulara bankada çalıştığımı söylüyor. Ben de düzeltmiyorum. Bazı yalanlar annelerin hakkıdır.'],
      [N, 'Banka lafını duyunca aklın sabahki kahvaltıya, babanın kaşındaki una kayıyor. Alaz yüzünden bir şeyin geçtiğini görüyor, ama ne olduğunu sormuyor; yalnızca küçük makinenin kapağını bir açıp bir kapatıyor, nazikçe.'],
      [N, 'Ama kâğıdı uzatırken parmakları kenarda biraz fazla oyalanıyor. Sen tutuyorsun, o bırakmıyor; yarım saniye. Sonra bırakıp tavandaki ampule bakıyor, sanki dünyanın en ilginç ampulü oymuş gibi.'],
      [N, 'Selin camın arkasından sana bakıyor, telefon kulağında, eli havada donmuş. On dördüncü madde Selin’in yüzünde kırmızı kırmızı yanıp sönüyor. Bu fotoğrafı ne yapacaksın?']],
      ipucu: 'Bir anlık fotoğraf küçük bir kâğıttır. Kimin cebine girerse, o kişinin bir sonraki bakışı değişir.',
      choices: [
        { t: 'Fotoğrafı cüzdanına koy', to: 'a5', set: 'polaroid_al', guven: { alaz: +1 }, toast: 'Alaz ampule bakmaya devam etti. Gülümseyerek.' },
        { t: 'Selin’in ters fotoğrafının yanına koy: “Bunlar albüme.”', to: 'a5', set: 'polaroid_selin', guven: { selin: +1 }, toast: 'Camın arkasında Selin’in eli indi.' },
        { t: 'Ona geri uzat: “Bunu sen sakla. Bir kere de sen sakla.”', to: 'a5', set: 'polaroid_alaz', guven: { alaz: +1 }, toast: 'Alaz fotoğrafı ceketinin iç cebine koydu.' }] },

    a5: { set: 'kafe', on: ['onur', 'selin', 'alaz'], lines: [
      [N, 'Fotoğrafı cüzdanının şeffaf bölmesine, kimlik kartının önüne yerleştiriyorsun. Kimlikteki asık suratlı sen, artık gülen bir senin arkasında, biraz kıskanç biçimde bekliyor.', 'polaroid_al'],
      [N, 'İki fotoğraf masada yan yana duruyor: gülmeyen bir gelin, gülen bir kardeş. Selin içeri girince ikisine birden bakıyor, sonra ikisini birden çantasına koyup “Albüme” diyor. Sesi bir anlığına yumuşuyor, sonra hemen eski ayarına dönüyor.', 'polaroid_selin'],
      [N, 'Alaz fotoğrafı alıp bir süre bakıyor. Sonra ceketinin iç cebine koyup cebin üstüne bir kez bastırıyor, içindekinin oradan kaçmayacağından emin olmak ister gibi.', 'polaroid_alaz'],
      ['alaz', 'İlk defa bir tane sakladım. Bunu sözleşmeye yazmayın. On beşinci madde olur.', 'polaroid_alaz'],
      [N, 'Onur elinde dört kahve, burnunda mendille kasadan dönüyor. Kahveleri dağıtırken, hava durumunu okuyan bir spiker sakinliğiyle, bir cümle söylüyor.'],
      ['onur', 'Bu arada efendim, iyi haber. Kardeşim Ege dönüyor. Berlin’den. Yarın sabah iniyor. Düğünde müzik onda. Biliyorsunuz değil mi, Ege’yi? Sizinle aynı lisedeydi galiba.'],
      [N, 'Kahve elinde ılık. Sonra ılık bile değil; fincanın kulpu parmağında birden bir ton ağırlaşıyor.'],
      [N, 'Ege. Lise. Okul bahçesinin en arkasındaki bank, bir kaset ve kasetin üstünde Ege’nin el yazısı: Yan Yana, Taraf B. Sonra Berlin, sonra bir mesaj, sonra da o mesajın altında yedi yıldır kımıldamadan duran tek kelime: Görüldü.'],
      [N, 'O bankın tahtasına bir pergelle iki harf kazınmıştı, biri seninki. Okul her yaz bankları boyatırdı ama o iki harf boyanın altından hep inatla belli olurdu. Yedi yıldır o okulun önünden geçmemek için yol uzatıyorsun.'],
      [N, 'Kaset hâlâ bir yerde; çekmecenin dibinde, solmuş siyah tişörtün altında. Teyp yok artık, dinleyemezsin. Ama atamazsın da; bazı eşyalar çalmaz, sadece yer kaplar ve bunu çok iyi yapar.'],
      [N, 'Selin birden çok meşgul oluyor: bilgisayarı açıyor, kapatıyor, kalem kapağını ağzına götürüyor. Selin her şeye bakar, ama şu an, dikkatle, sana bakmıyor.'],
      [N, 'Alaz bir sana, bir Selin’e, bir Onur’a bakıyor. Fotoğrafçıdır; odadaki ışığın nereden değiştiğini herkesten önce görür. Elini makinesine uzatıyor, sonra yavaşça geri çekiyor.'],
      ['onur', 'Efendim? İyi misiniz efendim? Kahve sıcak mı efendim?'],
      [N, 'Onur’un yüzü o kadar iyi niyetli ki ona sert bir şey söylemek, bir yavru köpeği azarlamaya benziyor. Kahvenin kulpu hâlâ parmağında asılı. Ne diyeceksin?']],
      ipucu: 'Yedi yıllık bir “Görüldü”ye bugün ilk cevabını veriyorsun. Ama kime verdiğine dikkat et: bu masada onu dinleyen üç kişi var.',
      choices: [
        { t: '“Ne zaman iniyor?”', to: 'a6', set: 'ege_sor', guven: { ege: +1 }, toast: 'Onur saati söyledi. Sen ezberledin.' },
        { t: '“Güzel. Sevindim.” Kahveni iç, konuyu değiştir.', to: 'a6', set: 'ege_umursama', guven: { alaz: +1 }, toast: 'Alaz sana bir peçete uzattı. Kahve dökülmüştü.' },
        { t: 'Selin’e bak ve bekle. Bir şey biliyor.', to: 'a6', set: 'selin_bak', toast: 'Selin kalem kapağını ısırıp kırdı.' }] },

    a6: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, '“On birde” diyor Onur. “Sabah. Annem havalimanına gidecek, canlı yayın yapacak; kendisi her şeyi canlı yayınlar.” Saati ezberliyorsun, ezberlediğin için de kendine ayrıca kızıyorsun.', 'ege_sor'],
      [N, 'Kahvenin yarısı fincan tabağına dökülmüş, sen fark etmemişsin bile. Alaz sana bakmadan bir peçeteyi katlayıp tabağın altına sıkıştırıyor. “Fincan titriyordu” diyor. “Masa değil.”', 'ege_umursama'],
      [N, 'Selin kalem kapağını ısırıp kırıyor, yarısı masaya düşüyor. Sen hiçbir şey sormadan “Ben bir şey bilmiyorum” diyor; sonra kalkıp lavaboya gidiyor ve on dakika boyunca, kimseye hesap vermeden, dönmüyor.', 'selin_bak'],
      [N, 'Akşam oluyor. Arife akşamı bu ev baklava kokar ve bu akşam da kokuyor; annen sabah yarım bıraktığı yufkaları bitirmiş. Ama tepsi fırına gitmemiş, tezgâhın üstünde çiğ çiğ bekliyor.'],
      [N, 'Annen her yıl baklavayı mahalle fırınına götürür, bu yıl götürmüyor; hangi fırına götüreceğini artık bilmiyor çünkü. Tepsinin üstüne temiz bir bez örtmüş, bezin üstüne de ağırlık olsun diye bir tahta kaşık koymuş.'],
      [N, 'Baban salonda, kapalı televizyonun karşısında gazete okuyor; gazete ters. Annen mutfakta camı siliyor; cam bu akşam üçüncü kez siliniyor ve artık neredeyse görünmez olmuş.'],
      [N, 'Arda odasından çıkıp salonun ortasında duruyor, iki ebeveynine bakıyor, sonra tek kelime etmeden buzdolabından bir yoğurt alıp, kaşıksız, odasına geri dönüyor. Bu evin en akıllısı belki de o.'],
      ['anne', 'Nihat. Baklavayı nereye götüreyim? Sen söyle. Sen fırın bilirsin artık.'],
      ['baba', 'Gülten. Yarın bayram. Bayramdan sonra konuşalım. Söz.'],
      [N, 'Annen cevap vermiyor. Bu evde cevap verilmeyen her cümle, ertesi sabah kırk kişiye dört dakikalık bir sesli mesaj olarak geri döner; faiziyle.'],
      [N, 'Gece yarısına doğru herkes odasına çekiliyor, kapıların altındaki ışıklar birer birer sönüyor. Arda’nın odasından boruya hafifçe iki vuruş gidiyor: “Babam evde.”'],
      [N, 'Yatmadan önce Selin’den bir ekran görüntüsü geliyor. Bugünün satırı “Fotoğrafçı: Alaz. Durum: tamam.” Altında yeni, sarı bir satır: “Müzik: Ege. Durum: ?” Soru işaretini kimin koyduğunu ikiniz de biliyorsunuz.'],
      [N, 'Görüntünün altında Selin’in tek cümlesi var: “Bunu yanlışlıkla attım. Sil.” Silmiyorsun, çünkü Selin’in hayatında yanlışlıkla yaptığı tek bir şey görülmemiştir.'],
      [N, 'Su içmek için mutfağa iniyorsun. Koridorun ucunda, kapının önünde babanın kahverengi ayakkabıları duruyor; burunları kapıya dönük, bağcıkları gevşetilmiş, içlerine çorap konmuş. Startı bekleyen iki koşucu gibi.'],
      [N, 'Tabanlarında beyaz bir toz var; parmağını sürüyorsun: un, ince, yumuşak, kokusuz. Ayakkabıların yanında babanın eski, kareli kaşkolü katlanmış duruyor. Sabah dört için hazırlanmış, sessiz bir teçhizat.'],
      [N, 'Saat bire on var, dörde üç saat kaldı. Babanın kapısının altından sakin, düzenli, otuz yıllık bir horultu geliyor; sırrı olan bir adamın horultusu hiç bu kadar rahat olmamıştı. Ne yapacaksın?']],
      ipucu: 'Bir sırrın içine kendi ayağınla da girebilirsin, birini de sokabilirsin. Ya da sabahı bekleyip sırrın kendi gelmesini.',
      choices: [
        { t: 'Alarmı üç buçuğa kur. Sabah onu takip edeceksin.', to: 'a7', set: 'takip', toast: 'Alarm kuruldu. Uykun kaçtı.' },
        { t: 'Annenin kapısını tıklat: “Uyuyor musun?”', to: 'a7', set: 'anne_iz', toast: 'Annen ilk tıklamada açtı. Uyumuyordu.' },
        { t: 'Ayakkabıları olduğu gibi bırak. Yat, uyu.', to: 'a7', set: 'uyu', toast: 'Uyumadın. Ama yattın.' }] },

    a7: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Alarmı üç buçuğa kurup telefonu yastığın altına sokuyorsun. Sonra çıkarıp saate bakıyor, yine sokuyorsun. Uyku bir kere kaçınca, iade kabul etmeyen bir mağaza gibi, geri gelmiyor.', 'takip'],
      [N, 'Annenin kapısını tıklatıyorsun ve kapı ilk tıklamada açılıyor, çünkü annen uyumuyor. Yatağın kenarında oturmuş, grubun mesajlarını en baştan, tek tek, bir dedektif titizliğiyle okuyor.', 'anne_iz'],
      ['anne', 'Ayakkabılarına un bulaşmış, değil mi? Biliyorum. İki aydır biliyorum. Saçı fırın kokuyor. Sen ne sandın, otuz iki yıllık kocamın kokusunu bilmez miyim?', 'anne_iz'],
      [N, 'Annen telefonu kapatıyor. “Ben kızmadım” diyor, “bana söylemedi diye kırıldım. Aynı şey değil, sen de bir gün anlarsın.” Sonra ışığı kapatıyor; sen kapıda karanlığa bakarak bir süre daha duruyorsun.', 'anne_iz'],
      [N, 'Yatıyorsun ama uyumuyorsun; tavandaki çatlağı izliyorsun. Çocukken ona nehir derdin; nehrin bir kolu kapıya, bir kolu pencereye akar, ikisi de bu gece bir yere varmıyor.', 'uyu'],
      [N, 'Gece yarısını kırk geçe telefon bir kez titriyor: Karacalar Resmi. Bu saatte bu grupta hiçbir şey olmaz, ama bu gün zaten hiçbir şeyin olmadığı bir gün değil.'],
      [N, 'Bir sesli mesaj, bir dakika on iki saniye, gönderen Anneanne. Anneannen yazı yazmaz, yalnızca konuşur ve hep yanlış kişiye konuşur; çünkü kendi deyişiyle, isimleri okumaya üşenir.'],
      [N, 'Kulaklığını takıp mesajı açıyorsun. Önce bir televizyon sesi, sonra uzun bir boğaz temizleme, sonra da anneannenin, telefonu ağzına yapıştırmış gibi kocaman çıkan sesi.'],
      ['anneanne', 'Cemil Bey oğlum. Emlakçı Cemil Bey, sen misin? Evi bayramdan sonra gösterelim. Pazartesi. Ama çocuklar bilmesin. Bayramdan sonra söylerim. Benim gözüm artık o merdivenleri görmüyor oğlum. Bir de Turgut sıkıştırıyor. Tamam mı? Tamam. Allaha emanet.'],
      [N, 'Mesaj bitiyor ve altında kimse yok. Henüz. Grubun geri kalanı uyuyor; mesajın yanındaki iki gri tik, maviye dönmek için sabahı bekliyor.'],
      [N, 'Kuzguncuk’taki ev: yokuşun tepesinde mavi, ahşap, iki katlı. Merdivenleri gıcırdar, alt katı çarşaflarla örtülüdür. Her bayram, her yaz ve her kötü gününde oradaydın.'],
      [N, 'Yedi yaşındayken o evin merdiveninde dizini yarmıştın. Anneannen yarayı kolonyayla silip üstüne bir parça lokum koymuş, “Tatlı olsun diye” demişti. İzi hâlâ duruyor, lokum ise çoktan sindirildi.'],
      [N, 'Bahçede bir erik ağacı vardı; anneannen her yaz erikleri tuzla yedirir, ekşilikten yüzün buruşunca kahkaha atardı. Gövdesinde dedenin çaktığı bir çivi, çivide bir kova asılıydı. Kova hâlâ orada mı, bilmiyorsun; son bayramda bakmamıştın.'],
      [N, 'Mesajı bir kez daha dinliyorsun; bu kez arkadaki televizyonu değil, anneannenin nefesini. “Gözüm görmüyor” derken sesi bir an kırılıyor, sonra hemen “Turgut sıkıştırıyor” diye toparlanıyor. Anneannen kırılmaz; kırılınca başka birinin adını söyler.'],
      [N, 'Ekranın ışığı tavana vuruyor. Arda’nın odasından boruya tek bir vuruş geliyor; kimseye değil, uykuda kayan bir elden. Mesajı ilk duyan sensin. Ne yapacaksın?']],
      ipucu: 'Bir sesli mesaj sabaha kadar sessiz kalabilir. Ya da şimdi birine ulaşır. Kimin ilk duyacağı, bayram sabahı kimin kime nasıl bakacağını değiştirir.',
      choices: [
        { t: 'Anneanneni hemen ara', to: 'a7c', set: 'anneanne_ara', toast: 'Anneannen ilk çalışta açtı: “Kim bu saatte?”' },
        { t: 'Selin’e yaz: “Uyuyor musun? Gruba bak.”', to: 'a7c', set: 'selin_yaz', guven: { selin: +1 }, toast: 'Selin üç saniyede yazmaya başladı.' },
        { t: 'Telefonu kapat. Sabah herkesle birlikte duyarsın.', to: 'a7c', set: 'sabahi_bekle', toast: 'İki gri tik orada kaldı.' }] },

    a7c: { set: 'oda', route: [['takip', 'a8'], ['', 'a8b']] },

    a8: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Anneannenle konuşmanın sesi hâlâ kulağında: “Yarın gelin, konuşuruz. Baklava getirin. Bir de şunu sil, annen duymasın.” Grup mesajlarının silinmediğini ona anlatmayı denemiştin, ama anneannen teknolojiye değil, kendi kararlarına inanır.', 'anneanne_ara'],
      [N, 'Selin’in gece yarısı mesajı hâlâ ekranında: “Excel’e yazıyorum: Anneanne. Kriz iki. Bir de, Ege yarın gelince garip davranma. Lütfen. Benim için.”', 'selin_yaz'],
      [N, 'Telefonu kapatmadan hemen önce gri tiklerden birinin maviye döndüğünü görmüştün. Biri duydu; kim olduğunu bilmiyorsun ve bu bilmemek, uykunu ayrıca kaçırdı.', 'sabahi_bekle'],
      [N, 'Dördü yedi geçe kapı tık diye kapanıyor. Üç dakika sayıp montunu alıyorsun, merdivende ışık yakmadan iniyorsun. Üst kattan horultu geliyor; Kemal Bey de uyuyor, düşmanlar bile uykuda barışık.'],
      [N, 'Sokak bomboş, lambalar turuncu. Kaldırımda bir kedi var, bir de iki sokak ileride köşeyi dönen, babanın kaşkolünün tanıdık kareleri.'],
      [N, 'Peşinden gidiyorsun. Baban hızlı yürüyor; yürüyüş yapan biri gibi değil, işe geç kalmış biri gibi. Bir kez durup arkasına bakıyor, sen bir kapı aralığına dalıyorsun. Kalbin babandan hızlı yürüyor.'],
      [N, 'Üçüncü sokakta, eski bir binanın altında bir dükkânın kepengi yarıya kadar açık. Üstünde solmuş harfler: Karaca Fırını. Altında daha küçük harflerle: Kuruluş bin dokuz yüz elli sekiz.'],
      [N, 'Bu dükkânı tanıyorsun. Çocukken önünden geçerken baban hep yavaşlardı; bir kez “burada büyüdüm” demiş, sonra konuyu hemen, sanki yanlışlıkla söylemiş gibi değiştirmişti.'],
      [N, 'Şimdi camlar silinmiş, içeride ışık var. Bir taş fırının ağzı turuncu parlıyor; cama yaklaştığında sıcaklık camın içinden geçip yüzüne çarpıyor.'],
      [N, 'İçeride baban: gömleğinin kolları sıvalı, belinde beyaz bir önlük, önlüğün üstünde dedenin adı nakışlı: Zafer. Kollarında un, bıyığında un, kaşında yine o un. Bu adam undan yapılmış neredeyse.'],
      [N, 'Yanında yaşlı, kambur, gülümseyen bir adam var; Rıza Usta olmalı. Elleri babanınkilerin iki katı. Babanın hamuru yoğurmasını izliyor ve her hareketinde başını, sabırlı bir öğretmen gibi, iki yana sallıyor.'],
      [N, 'Baban hamuru tezgâha vuruyor; hamur yayılıyor, sonra oturuyor. Baban dirseklerini tezgâha dayayıp başını ellerinin arasına alıyor. Rıza Usta elini omzuna koyunca baban gülüyor; annenin yanında son iki aydır hiç gülmediği gibi.'],
      [N, 'Tezgâhın kenarında, un çuvallarının üstünde bir defter açık duruyor. Sayıların çoğu kırmızı. En altta büyük bir rakam ve yanında babanın el yazısı: “Selin’in salon kaporası. Dokunma.”'],
      [N, 'Çuvalların üstünde de bir firma adı basılı: Kayalar Un. Üst kat, Kemal Bey’in dükkânı. Baban on iki yıldır selam vermediği adamın ununu yoğuruyor; savaşta bile ticaret sürer, derler.'],
      [N, 'Baban başını kaldırıp cama bakıyor. Bir an göz göze geliyorsunuz; sonra fırının ışığı camda parlıyor ve seni görüp görmediğini anlayamıyorsun. Ne yapacaksın?']],
      ipucu: 'Babanın en gizli yerine geldin. Oraya girmek bir şey, oradan bir şey alıp çıkmak başka bir şey. Bu fırın seni hatırlayacak.',
      choices: [
        { t: 'Kapıyı aç, içeri gir: “Hamuru ben de yoğurayım mı?”', to: 'a8c', set: 'firin', toast: 'Rıza Usta sana bir önlük attı.' },
        { t: 'İçeri gir ama hesap sor: “İkramiye nerede baba?”', to: 'a8c', set: 'baba_kizgin', guven: { selin: +1 }, toast: 'Babanın elinden hamur düştü.' },
        { t: 'Hiçbir şey yapma. Geri dön, sırrı onunla bırak.', to: 'a8c', set: 'firin_sir', toast: 'Fırının ışığı sırtında kaldı.' }] },

    a8b: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Anneannenle konuşmanın sesi hâlâ kulağında: “Yarın gelin, konuşuruz. Baklava getirin. Bir de şunu sil, annen duymasın.” Grup mesajlarının silinmediğini ona anlatmayı denemiştin, ama anneannen teknolojiye değil, kendi kararlarına inanır.', 'anneanne_ara'],
      [N, 'Selin’in gece yarısı mesajı hâlâ ekranında: “Excel’e yazıyorum: Anneanne. Kriz iki. Bir de, Ege yarın gelince garip davranma. Lütfen. Benim için.”', 'selin_yaz'],
      [N, 'Telefonu kapatmadan hemen önce gri tiklerden birinin maviye döndüğünü görmüştün. Biri duydu; kim olduğunu bilmiyorsun ve bu bilmemek, uykunu ayrıca kaçırdı.', 'sabahi_bekle'],
      [N, 'Dörde on var. Kapın iki kez, çok hafifçe tıklanıyor. Açıyorsun: baban, kaşkolü boynunda, ayakkabıları elinde, çoraplarıyla koridorda duruyor. Gizli görevlerin en sessiz ajanı.'],
      ['baba', 'Işığın yanıyordu. Uyumadığını biliyorum. Annene söyleme. Giyin. Sana bir şey göstereceğim.'],
      [N, 'Merdivenleri çoraplarınızla iniyorsunuz, ayakkabıları apartman kapısında giyiyorsunuz. Baban bunu aylardır yapıyor olmalı; gıcırdayan basamağı hiç düşünmeden atlıyor. Sen de atlıyorsun, genetik bir yetenek bu.'],
      [N, 'Sokak boş, lambalar turuncu. Baban ellerini cebine sokmuş, yol boyunca hiç konuşmuyor. Bir köşede durup cebinden bir kediye ekmek parçası atıyor; kedi onu tanıyor, demek ki bu sırrı mahallede bilmeyen bir tek ev halkı kalmış.'],
      [N, 'Bir ara “Dedeni hatırlıyor musun?” diye soruyor. Hatırlamıyorsun, sen doğmadan ölmüş. “Ben de az hatırlıyorum” diyor baban. “Ellerini hatırlıyorum, bir de sabah dörtte uyandırdığını. Hamur bekler derdi. Hamur kimseyi beklemez aslında. Biz hamuru bekleriz.”'],
      [N, 'Üçüncü sokakta bir dükkânın kepengi yarıya kadar açık; üstünde solmuş harfler: Karaca Fırını, kuruluş bin dokuz yüz elli sekiz. Baban kepengin altından eğilip giriyor, sen de arkasından.'],
      [N, 'İçerisi sıcacık. Taş fırının ağzı turuncu, duvarlar yeni badanalı ama köşelerde eski is inatla duruyor. Askıda beyaz bir önlük asılı; üstünde dedenin adı nakışlı: Zafer.'],
      [N, 'Tezgâhın başında yaşlı, kambur bir adam var: Rıza Usta. Seni görünce gözleri kısılıyor, sonra kocaman açılıyor. “Bu Zafer Abi’nin torunu” diyor. “Burnu aynı.” İltifat mı, değil mi, karar veremiyorsun.'],
      [N, 'Baban önlüğü bağlayıp hamuru tezgâha vuruyor; hamur yayılıyor, sonra oturuyor. Baban hamura bakıp gülüyor, annenin yanında son iki aydır hiç gülmediği gibi.'],
      [N, 'Tezgâhın kenarında bir defter açık, sayıların çoğu kırmızı. En altta babanın el yazısı: “Selin’in salon kaporası. Dokunma.” Un çuvallarında da bir ad: Kayalar Un. Üst kat, Kemal Bey. Bu fırında düşmanlık bile undan yapılmış.'],
      ['baba', 'Annene söyleyecektim. Bayramdan sonra. Sana önce söylüyorum çünkü sen de benim gibisin. Bir şeyi bitirmeden kimseye göstermezsin.'],
      [N, 'Baban hamurun yarısını sana doğru itiyor; elleri unlu, gözleri seninkilerde. Ne yapacaksın?']],
      ipucu: 'Babanın en gizli yerine seni o getirdi. Hamura el atmak bir şey, hesap sormak başka bir şey. Bu fırın seni hatırlayacak.',
      choices: [
        { t: 'Kollarını sıva: “Hamuru ben de yoğurayım.”', to: 'a8c', set: 'firin', toast: 'Rıza Usta sana bir önlük attı.' },
        { t: '“Önce söyle: ikramiye nerede baba?”', to: 'a8c', set: 'baba_kizgin', guven: { selin: +1 }, toast: 'Babanın elinden hamur düştü.' },
        { t: '“Bu senin fırının baba. Ben sadece izleyeyim.”', to: 'a8c', set: 'firin_sir', toast: 'Baban başını salladı. Biraz bozuldu.' }] },

    a8c: { set: 'sokak', mood: 'safak', on: ['baba'], son: true, lines: [
      [N, 'Rıza Usta sana bir önlük atıyor; önlük o kadar büyük ki dizlerine iniyor. Hamur sıcak, yumuşak, canlı. Rıza Usta elini seninkinin üstüne koyup hızını yavaşlatıyor: “Kızma hamura. Hamur kızgın eli bilir, oturur.”', 'firin'],
      [N, 'O sabah fırından ilk kez kabarmış bir ekmek çıkıyor, kenarları altın rengi. Baban ekmeği iki eliyle sana uzatıyor ve hiçbir şey söylemiyor; ama bıyığının altında bir şey titriyor.', 'firin'],
      [N, 'Babanın elinden hamur kayıp düşüyor. Un havaya kalkıp ikinizin arasında ince bir bulut oluyor ve ağır ağır, bir itiraf gibi, yere iniyor.', 'baba_kizgin'],
      ['baba', 'Yarısı burada. Yarısı Selin’in salon kaporasında. Kendi babam bu fırında öldü, biliyor musun? Ben de bankada ölmek istemedim. Hepsi bu. Bunu annene ben söyleyeceğim. Senden önce.', 'baba_kizgin'],
      [N, 'Baban önlüğünü çıkarıp sana uzatıyor: “Al. Hesap soran yoğurur.” Yoğuruyorsun, hem de kızgın kızgın; hamur tabii ki oturuyor. Baban gülüyor, sonra ikiniz birden gülüyorsunuz.', 'baba_kizgin'],
      [N, 'Fırının önünde, kaldırımda duruyorsun; kepengin altından ışık sızıyor. Baban seni ya görmedi ya da görmezden geldi, bunu hiçbir zaman sormayacaksın. Sır onun; sen yalnızca kokusunu taşıyorsun.', 'firin_sir'],
      [N, 'Gökyüzü griden maviye dönüyor; bayram sabahı geldi. Uzaktan bir caminin hoparlöründen tekbir sesi yükseliyor. Rıza Usta başını kaldırıp dinliyor, ellerini önlüğüne silip yalnızca “Bayram” diyor.'],
      [N, 'Sokağın başında ilk simitçi tablasını kuruyor, bir pencereden biri halı silkeliyor. Bayram sabahının ilk sesi bir halı oluyor, ikincisi bir kapı, üçüncüsü de ayakkabısını bulamayan bir çocuğun feryadı.'],
      [N, 'Rıza Usta tezgâhın altından küçük bir kâğıt torba çıkarıp sana uzatıyor; içinde iki tane susamlı, sıcacık, minicik çörek var. “Zafer Abi bayram sabahları bunları dağıtırdı” diyor. “Mahalleye. Kim olursa.”'],
      [N, 'Baban fırından ilk tepsiyi çıkarıp kapının önüne koyuyor: annenin çiğ bıraktığı baklava. Kimse fark etmeden gece getirmiş olmalı. Şerbet bekleyen, altın rengi, kırk dilim gizli operasyon.'],
      ['baba', 'Annen bunu benim pişirdiğimi bilmeyecek. Ya da bilecek. Bilmiyorum. Bu evde kim neyi biliyor, ben artık onu bilmiyorum.'],
      [N, 'Telefonun titriyor. Bu kez gruptan değil; kayıtlı olmayan, yurt dışından bir numara. Ama profil fotoğrafını tanıyorsun: üstünde el yazısı olan bir kaset.'],
      [N, 'Mesaj tek satır: “Uçağa biniyorum. Annem hepimizi anneannene bayram ziyaretine götürüyormuş. Dünürler büyükleri ziyaret edermiş. Görüşürüz.”'],
      [N, 'Ekran söndü sanıyorsun ama sönmüyor; “yazıyor” yazısı üç kez gelip gidiyor, sonra bir satır daha düşüyor.'],
      [N, '“Hâlâ Görüldü mü atıyorsun?”'],
      [N, 'Telefonu unlu elinle göğsüne bastırıyorsun; ekranda beyaz bir parmak izi kalıyor. Yedi yıl önce bir mesajı açıp cevapsız bırakmıştın. Şimdi aynı soru, bayram sabahının ilk ışığında, bir kez daha kapını çalıyor.'],
      [N, 'Baban fırının kapısından sana bakıyor; telefonuna değil, yüzüne. “Kimden?” diye sormuyor, yalnızca başını sallayıp içeri dönüyor. Bu sabah bu evde herkes birbirinin sırrını gördü ve kimse hiçbirini sormadı; Karacalar usulü.'],
      [N, '“Yazıyor” yazısı bir kez daha beliriyor, sonra kayboluyor; Ege de yazıp siliyor. Yedi yıl sonra ikiniz, iki ayrı şehirde, aynı anda aynı ekrana bakıyorsunuz. Parmağın klavyenin üstünde asılı; henüz tek harf yok.']],
      gelecek: 'Bayram öğleden sonrası Kuzguncuk’ta: anneannenin satılık evi, kapıdaki emlakçı, iki aile bir salonda ve yedi yıl sonra ilk kez aynı kapının eşiğinde Ege.' }
  }
};
