import { N } from '../_ortak.js';

// Yanlış Masa · Sezon uzatması · Bölüm 9: "Kadrajın Arkası"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Törenden bir gün önce. Sabah Kuzguncuk'ta boş duvar ve son otoportre denemesi; Toprak'ın İzmir uçağı tören sabahı.
// Öğleden sonra Nermin Teyze'nin evinde defter, tören masa planı ve Hilmi Bey'in sorusu. Akşam sahil yolundaki kafe-galeride
// "Kadrajın Arkası" sergisinin açılışı: herkes orada. Saadet Hanım'ın telefonu düşer (delil bantli_lens). Şükran Hanım
// bahsi kaybettiğini anlar. Gece sahil yolunda Deniz. Bölüm, yüzüklerin ortadan kaybolmasıyla ve yerlerinde Nermin
// Teyze'nin el yazısıyla bir not bulunmasıyla biter.
//
// Mekânlar: kuzguncuk (Toprak'ın sokağı, sabah; 'kuzguncuk' ışığı), apartman (Nermin Teyze'nin dairesi), kafe (sahil yolundaki
//   kafe, bu gece sergi salonu), sokak (sahil yolu, gece).
// Önceki bölümlerden okunan bayraklar: deklansor_sen, kadraja_gir, karanlikta_kal, sergi_evet, sergi_kendin, sergi_sus,
//   kahve_gercek, defter_al, defter_geri, defter_ac2, organizator_ol, teyze_ikna, ezgi_kendi, hilmi_toren, hilmi_yavas,
//   hilmi_simdi, sandalye_cek, sira_numara, kalem_ver, imza_git, imza_kal, imza_sart, sokak_dans, el_tut, sukran_hikaye,
//   yuzuk_sen, yuzuk_deniz, yuzuk_cebe, izmir_sor.
// Bu bölümün bayrakları:
//   oto_ayna / oto_sen / oto_bos                 otoportre (10. bölüm okur)
//   izmir_git / izmir_kal / izmir_telefon        Toprak'ın uçağı
//   son_sayfa / defter_teyze / defter_ezgi       teyzenin defterinin son sayfası
//   masa_yedi / masa_deniz / masa_toprak         tören masa planında oyuncunun yeri (10. bölüm okur)
//   nermin_evet / nermin_bekle / nermin_kendi    teyzenin Hilmi Bey'e cevabı (10. bölüm okur)
//   bora_guvercin / bora_kartsiz / bora_prova    Bora'nın yarınki cümlesi (10. bölüm okur)
//   perde_sen / perde_toprak / perde_ceren       boş duvarın örtüsünü kim açar
//   tel_al / tel_ver / tel_deniz                 Saadet Hanım'ın düşen telefonu (tel_al ve tel_deniz: delil bantli_lens)
//   sukran_teselli / sukran_dans / sukran_defter Şükran Hanım bahsi kaybeder
//   rulo_al / rulo_birak / rulo_sor              Toprak'ın film rulosu
//   simit_ver / simit_sakla / simit_bol          gece sahil yolunda Deniz ve yarım simit (10. bölüm okur)

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum9 = {
  start: 'g0',
  nodes: {
    g0: { set: 'kuzguncuk', bolum: 'Bölüm 9 · Kadrajın Arkası', on: ['toprak'], lines: [
      [N, 'Törenden bir gün önce. Sabah yedi. Kuzguncuk’ta martılar bile uyuyor. Toprak’ın stüdyosunun kapısı açık ve kapının önünde, yere bırakılmış, boş bir çerçeve duruyor.'],
      [N, 'Çerçeve büyük, ahşap, ceviz rengi. Camı yok. İçi boş. Galerinin istediği ölçüde. Bu akşam o çerçeve bir duvara asılacak ve içinde bir yüz olacak. Ya da olmayacak.'],
      [N, 'Sokak sessiz. Bir fırının kepengi yarıya kadar açık; içeriden sıcak ekmek kokusu. Bir kedi çerçevenin önünden geçerken duruyor, çerçevenin içinden sana bakıyor, sonra yoluna devam ediyor. Bir otoportre adayı.'],
      [N, 'Toprak eşikte oturuyor. Fötr dizinde, makine yanında. Bütün gece uyumamış; gözleri kırmızı ışığın rengini hâlâ taşıyor. Seni görünce kalkmıyor. Yanındaki basamağa vuruyor.'],
      [N, 'Basamağa oturuyorsun. Taş serin. Karşı evin balkonunda yaşlı bir kadın sardunyalarını suluyor; size bakıp gülümsüyor. Toprak ona el sallıyor. “Komşum” diyor. “Her sabah beni çekmemi ister. Hiç çekmedim.”'],
      ['toprak', 'Bütün gece denedim. Dokuz kez. Dokuz kez dokuzuncu saniyede kaçtım. Bir kere tuvalete gitmiş gibi yaptım. Kendime. Kendi makineme. Rezil bir durum.'],
      [N, 'Karanlık odada deklanşöre sen basmıştın. O kare banyo edilmiş, ipte kurumuş. Ama karanlık; kırmızı ışık yetmemiş. Toprak onu çerçevenin yanına koymuş. Bir taslak gibi.', 'deklansor_sen'],
      [N, 'Karanlık odada on saniye birlikte durmuştunuz. O karede iki siluet var, elleri birbirine değen. Toprak onu cüzdanına koymuş. Çerçeveye değil. “O kare galerinin değil” diyor.', 'kadraja_gir'],
      [N, 'Karanlık odanın dışında beklemiştin. Toprak o gece kendini çekebilmişti; ama kare karanlık çıkmıştı. Sonra kapının önünde oturan seni çekmişti. O kare çerçevenin yanında duruyor; sen, bir merdivenin dibinde.', 'karanlikta_kal'],
      [N, 'Kafede o duvar seni bekliyor demiştin. Toprak çerçeveye bakıp gülüyor. “Bekledi” diyor. “Bir ay. Ben gelmedim.”', 'sergi_evet'],
      [N, 'Kafede birlikte gireriz demiştin kadraja. Toprak çerçeveyi kaldırıp yüzünün önüne tutuyor; sonra senin yüzünün önüne. “Bir kişilik” diyor. “Ama içine iki kişi sığar sanki.”', 'sergi_kendin'],
      [N, 'Kafede duvar boş kalsın demiştin. Toprak çerçevenin içinden sokağa bakıyor; kediler, evler, sardunyalar. “Belki haklıydın” diyor. “Ama galerici haklı olmanı satın almıyor.”', 'sergi_sus'],
      [N, 'Stüdyonun penceresinde babasının makinesi duruyor. Kayışında “Kemeraltı, 1987.” Yanında bir uçak bileti, katlanmış. Yarın sabah yedi. İzmir.'],
      ['toprak', 'Babam derdi ki: kendini çekemiyorsan aynayı çek. Aynada senden başka bir şey de vardır. Ben aynaya hiç bakmadım. Babam da bakmadı. Ama bunu söylerdi. Çelişki.'],
      [N, 'Sokağın karşısındaki ahşap evin camında Toprak’ın yansıması var. Çerçeveyi tutan bir adam, bir eşikte. Toprak yansımayı görmüyor. Sen görüyorsun.'],
      [N, 'Camın içinde, Toprak’ın yansımasının arkasında, sen de varsın. Biraz bulanık, biraz eğri. İki kişi bir camın içinde. Toprak’ın babası bunu görse ne derdi?'],
      ['toprak', 'Galerici dün akşam yine aradı. Ceren konuştu onunla. Ceren çok iyi konuşuyor. Galerici sonunda dedi ki, “Boş bir çerçeve asmayın sakın. O bir otoportre sayılmaz.” Ceren “Neden?” dedi. Galerici cevap veremedi.'],
      [N, 'Saat yedi buçuk. Açılış akşam sekizde. Çerçeve boş. Ne önereceksin?']],
      ipucu: 'Bir otoportrenin üç yolu var: bir ayna, bir yanındaki ya da boşluğun kendisi. Hangisini seçersen, bu akşam duvarda o asılı olacak.',
      choices: [
        { t: 'Karşıdaki camı göster: “Kendini değil, yansımanı çek. Babanın aynası.”', to: 'g0b', set: 'oto_ayna', guven: { toprak: +1 } },
        { t: 'Çerçevenin içine gir: “Ben buradayım. Sen de gel. Bu sefer gündüz.”', to: 'g0b', set: 'oto_sen', guven: { toprak: +2, deniz: -1 }, toast: 'Toprak zamanlayıcıyı kurdu. Kaçmadı.' },
        { t: '“Boş çerçeveyi as. Altına adını yaz. Kadrajın arkası budur.”', to: 'g0b', set: 'oto_bos', guven: { nermin: +1 } }] },

    g0b: { set: 'kuzguncuk', on: ['toprak'], lines: [
      [N, 'Toprak camı görüyor. Yansımasını. Bir süre bakıyor. Sonra makineyi kaldırıyor ve camı çekiyor. Kendini değil; camın içindeki adamı. Deklanşör bir kez tıklıyor. Toprak makineyi indiriyor. Kaçmadı. Kaçacak bir şey yoktu.', 'oto_ayna'],
      [N, 'Çerçevenin içine giriyorsun. Toprak zamanlayıcıyı kuruyor; makineyi bir saksının üstüne koyuyor. On saniye. Yanına geliyor. Çerçeve ikinizin önünde, kenarları omuzlarınıza değiyor. Dokuz. Sekiz. Toprak kıpırdamıyor. Tık.', 'oto_sen'],
      [N, 'Toprak çerçeveye bakıyor. Sonra bir kalem alıp çerçevenin alt kenarına, ahşabın üstüne yazıyor: “Toprak. Kadrajın arkası.” Boş çerçeveyi duvara yaslıyor. İçinden sokak görünüyor. Bir kedi tam o anda içinden geçiyor.', 'oto_bos'],
      [N, 'Toprak gülüyor. Uzun zamandır görmediğin bir gülüş; fötrün altında değil, açıkta. Sonra pencerenin kenarındaki uçak biletine bakıyor ve gülüşü yarıda kalıyor.'],
      ['toprak', 'Ev sahibi yüz yüze görmek istiyor. Yarın sabah onda. Stüdyonun önünde. Uçağım yedide. Törene akşam sekizde dönerim belki. Belki dönemem. Belki dönmem.'],
      [N, 'Belki dönmem. Toprak bunu söylerken çerçeveye bakıyor. Bir dükkân, bir vitrin, bir kırk yıllık gelin fotoğrafı. İzmir’de kalmak bir fotoğrafçı için bir stüdyo demek. Bir şehir demek. Burası değil.'],
      ['toprak', 'Deniz’in haritası cebimde. Hanın koruma kararı, pasajın planı, saatçinin adresi. Hepsi doğru. Bir haritacı yanlış çizmez. Ama haritada yazmayan bir şey var: ben orada ne yapacağım?'],
      [N, 'Toprak haritayı cebinden çıkarıp açıyor. Kenar notları sabah ışığında okunuyor: simitçi, akan çatı, saatçi. En altta yeni bir not var, Deniz’in harfleriyle: “Bu yolun sonunda vitrin. Vitrinden sonrası senin.”'],
      ['toprak', 'Bunu dün gece eklemiş. Kapımın altından attı. Gece ikide. Bir haritacının gece ikide bir fotoğrafçının kapısına harita atması. Ne demek bu, biliyor musun?'],
      [N, 'Bilmiyorsun. Ya da biliyorsun ama söylemiyorsun. Toprak haritayı katlıyor; doğru katlıyor, Deniz’in katladığı gibi. Bir aydır birbirlerinden bir şey öğreniyorlar.'],
      [N, 'Kemeraltı’nı adada ona sormuştun. O soruyla başladı her şey. Toprak bunu söylemiyor ama bileti sana uzatırken bir an duraksıyor; ilk soran kişiye bileti göstermek gibi.', 'izmir_sor'],
      [N, 'Kafede o kahveye buluşma demiştin. Toprak biletin arkasına kurşun kalemle bir şey yazmış: “Üçüncü bölüm?” Bileti çeviriyor; yazıyı görmeni istiyor. Görüyorsun.', 'kahve_gercek'],
      [N, 'Sokağın başından bir simitçi geçiyor. Toprak iki simit alıyor. Birini sana veriyor. İkisi de sıcak. Bir aydır cebinde yarım, bayat simitler taşıdın. Bu bütün ve sıcak.'],
      [N, 'Toprak bileti tutuyor. Yarın sabah yedi. Yarın akşam sekiz. Arada bir şehir, bir dükkân, bir ev sahibi ve bir tören. Toprak sana bakıyor. Ne diyeceksin?']],
      ipucu: 'Toprak gitmek ile kalmak arasında. Ne dersen de törene gelecek; ama hangi Toprak olarak geleceğini sen belirleyeceksin.',
      choices: [
        { t: '“Git. Babanın vitrinini kurtar. Akşama dön.”', to: 'g1', set: 'izmir_git', guven: { toprak: +1 } },
        { t: '“Kal. Ev sahibine bir mektup yaz. Bu sefer sen bekle, o gelsin.”', to: 'g1', set: 'izmir_kal', guven: { nermin: +1 } },
        { t: '“Deniz’i ara. Haritayla birlikte ev sahibini telefonda ikna edin.”', to: 'g1', set: 'izmir_telefon', guven: { deniz: +1, toprak: +1 } }] },

    g1: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Toprak bileti göğüs cebine koyuyor. “Akşama dönerim” diyor. “Altıda bir uçak var. Sekize yetişirim. Martı beklerse.” Fötrünü takıyor. Biraz yamuk; düzeltmiyor.', 'izmir_git'],
      [N, 'Toprak bileti katlayıp penceredeki makinenin altına koyuyor. “Bir mektup” diyor. “Babam mektup yazardı. Müşterilere. Fotoğraflarını teslim ederken. Ben bir ev sahibine yazacağım. Babamın vitrini hakkında.”', 'izmir_kal'],
      [N, 'Toprak Deniz’i arıyor. Hoparlörü açıyor. Deniz’in uykulu sesi: “Ev sahibi mi? Hanın tapu kaydı bende. Bana on dakika ver.” Toprak telefonu kapatıp sana bakıyor. “Bir haritacı ve bir fotoğrafçı” diyor. “Kötü bir şaka gibi.”', 'izmir_telefon'],
      [N, 'Öğleden sonra. Teyzenin dairesi. Bu sefer avize yanıyor, perdeler açık, Masa 7 Kulübü’nün masası toplanmış. Yerinde yalnızca yemek masası; üstünde bir oturma planı. Kocaman, kartondan.'],
      [N, 'Teyzen önlüklü. Mutfaktan börek kokusu geliyor. Yarın için. Kırk tepsi. Teyzen tören gecesinin böreğini kimseye bırakmaz; nişanda da, düğünde de kendisi açmıştı yufkaları. Bu sefer de.'],
      ['nermin', 'Gel yavrum. Bir saat sonra kına yakar gibi börek açacağız. Ama önce masalar. Masalar böreği bekler, börek masaları beklemez.'],
      [N, 'Gazinonun planı. Otuz masa. Her masanın yanında numara. Nikâh masasının yerinde bu sefer bir yüzük masası; yanında küçük bir kürsü ve bir mikrofon. Teyzenin mikrofonu.'],
      [N, 'Planın kenarında teyzenin el yazısıyla küçük notlar. “Teras kapısı kapalı tutulacak.” “Simit yasak.” “Martı görülürse ses yapılmayacak.” Son satırın altında: “Ya da yapılacak. Bakarız.”'],
      [N, 'Masanın bir köşesinde teyzenin telefonu duruyor. Ekranı açık. Aile grubu. Martı Hesabı’nın son mesajı hâlâ en üstte: tören gecesi her şey yerine oturur. Teyzen o mesaja bir kalp atmış. Kırk yılda ilk kez bir şeye kalp atıyor.'],
      [N, 'Defteri sen almıştın; bir gece, fiyonklu. Bugün öğlen teyzene geri getirdin. Teyzen defteri masanın üstüne koymuş ama kurdeleye dokunmamış. Fiyonk hâlâ duruyor.', 'defter_al'],
      [N, 'Defteri teyzenin kucağına geri koymuştun. Defter bugün masanın üstünde. Fiyonk hâlâ duruyor ama biraz gevşemiş; teyzen geceleri ona dokunmuş olmalı.', 'defter_geri'],
      [N, 'Fiyonkun ucunu birlikte tutmuştunuz. Bugün kurdele çözülmüş, masanın kenarında. Defter kapalı ama bağlı değil. Teyzen bunu kimin çözdüğünü söylemiyor.', 'defter_ac2'],
      [N, 'Ezgi’ye organizatör olacağını söylemiştin. Masa planının köşesinde senin el yazınla başlıklar var: “Masa düzeni. Yüzük. Mikrofon. Martı önlemi.” Teyzen “Martı önlemi” satırının altını iki kez çizmiş.', 'organizator_ol'],
      [N, 'Teyzeni ikna etmeye çalışacaktın; iskele onu senden önce ikna etti. Yine de plan masanın üstünde ve teyzen kalemi sana uzatıyor. “Sen ikna ettin” diyor. “Bırak öyle sanayım.”', 'teyze_ikna'],
      [N, 'Ezgi töreni kendisi kuracaktı. Planın köşesinde Ezgi’nin yuvarlak, süslü harfleri var. Teyzen o harflere bakıyor; kendi harflerine. Gözleri bir an parlıyor.', 'ezgi_kendi'],
      ['nermin', 'Herkes yerini buldu. Gelin ile damat yüzük masasında. Masa 7’de mimar ile Ceren, dişçi ile Melis. Şükran’ı Saadet Hanım’ın yanına koydum. Kırk yıllık bir şey var aralarında. Sen bilirsin artık.'],
      [N, 'Planın bir köşesinde küçük bir masa daha var. Numarasız. Teras kapısının hemen dışında, iskelenin merdiveninin başında. Üstünde teyzenin el yazısı: “Martı.” Yanında bir kare: bir simit.'],
      ['nermin', 'Ona da bir masa kurdum. Martıya. Kırk yıldır her düğünde bir yeri boş bıraktım, biri gelir diye. Bu sefer kimin geleceğini biliyorum. Simidini de koyacağım. Bir pazarlık masası.'],
      [N, 'Teyzen bunu söylerken sana bakmıyor; plana bakıyor. Sen ise bir şeyi fark ediyorsun: Şükran ile Saadet. Kırk yıllık bir şey. Teyzen söz verdiği bir şeyi söylemeden söylüyor olabilir mi?'],
      ['nermin', 'Bir tek senin yerin boş. Kırk yıl herkesi oturttum. Seni de oturttum. Masa 7’ye. Yanlış masaya. Bu sefer sen seç yavrum. Ben karışmam. Gerçekten.'],
      [N, 'Kartondan masaların arasında küçük bir kart, üstünde senin adın. Teyzen kartı sana uzatıyor. Hangi masaya koyacaksın?']],
      ipucu: 'Teyzen ilk kez yerini sana bırakıyor. Kartı nereye koyarsan, tören gecesi orada oturacaksın; ve oradan herkes görünecek.',
      choices: [
        { t: 'Kartı Masa 7’ye koy: “Benim masam belli teyze.”', to: 'g1b', set: 'masa_yedi', guven: { nermin: +1 } },
        { t: 'Kartı yüzük masasının yanına, sağdıcın sandalyesinin yanına koy', to: 'g1b', set: 'masa_deniz', guven: { deniz: +1 } },
        { t: 'Kartı fotoğrafçının yerine, terasa açılan kapının yanına koy', to: 'g1b', set: 'masa_toprak', guven: { toprak: +1 } }] },

    g1b: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Kartı Masa 7’ye koyuyorsun. Teyzen başını sallıyor. “Kalp aranjmanını yine aynı çiçekçiden aldım” diyor. “Üçüncü kez. Çiçekçi artık bana indirim yapıyor.”', 'masa_yedi'],
      [N, 'Kartı sağdıcın sandalyesinin yanına koyuyorsun. Teyzen kartın yerine bakıyor; uzun. “Plan A” diyor sonra, kendi kendine, sanki defterinden bir satır okuyormuş gibi. Kalemini almıyor.', 'masa_deniz'],
      [N, 'Kartı fotoğrafçının yerine koyuyorsun. Teras kapısının yanı. Teyzen kartın yerine bakıyor. “Plan B diye bir şey yoktur” diyor. “Her plan A’dır.” Kalemini alıp kartın yanına küçük bir yıldız çiziyor.', 'masa_toprak'],
      [N, 'Teyzen masadan kalkıp pencereye gidiyor. Pencerenin pervazında bir vazo. İçinde kır çiçekleri; papatya, gelincik, bir dal lavanta. Gelinciklerin yaprakları dökülmüş. Atmamış.'],
      [N, 'Vazonun yanında, pervazın üstünde, kırmızı kadife küçük bir kese. Hilmi Bey’in tokası onun içinde gelmişti. Kese şimdi boş değil; içinde bir şey var. Teyzen keseye bakmıyor. Bakmamak için bütün gücünü kullanıyor.'],
      [N, 'Kesenin ağzından bir şeyin ucu görünüyor. Altın. İnce. Bir yüzük mü, bir zincir mi, bir toka mı? Teyzen elini keseye koyup kapatıyor. Gülümsüyor.'],
      [N, 'Pencerenin dışında bir martı, karşı apartmanın çatısında. Teyzen ona bakıyor. Martı da teyzene. Teyzen perdeyi kapatmıyor. “Yarın akşam” diyor martıya. “Hazır ol.”'],
      [N, 'Hilmi Bey’e tören gecesi sormasını söylemiştin. Teyzen bunu bilmiyor; ama vazodaki çiçeklere bakarken biliyormuş gibi. “Yarın akşam bir soru soracakmış” diyor. “Kafede herkese söylemiş. Bütün şehir biliyor. Bir ben bilmiyormuşum.”', 'hilmi_toren'],
      [N, 'Hilmi Bey’e önce bir kahve, sonra bir yemek demiştin. Hilmi Bey dün bir kahve getirmiş. Kapının önüne. Termosla. Teyzen termosu açmış; içinde sade bir kahve ve bir not: “Yemek gelecek hafta. Soru ondan sonra.”', 'hilmi_yavas'],
      [N, 'Hilmi Bey’e o akşam kapısını çalmasını söylemiştin. Çalmış. Teyzen açmamış. Hilmi Bey kapının önünde bir saat beklemiş. Sonra teyzen açmış. Ne konuştuklarını kimse bilmiyor. Vazo o geceden.', 'hilmi_simdi'],
      [N, 'Dairede şahit sandalyesini teyzene sen çekmiştin. Teyzen pencerenin önünde, o sandalyeyi hatırlıyor gibi; bir elini sandalyenin sırtına koyuyor.', 'sandalye_cek'],
      [N, 'Sıra numarası 12’ydi. Teyzen onu atmamış. Vazonun yanında, katlanmış, duruyor. Kırk yıllık bir masa numarası bir kâğıt parçasında yeniden.', 'sira_numara'],
      [N, 'Kalemi sen vermiştin; teyzen formun ilk satırını o kalemle yazmıştı. Kalem şimdi defterin üstünde. Hilmi Bey’in kalemi. Teyzen geri vermemiş.', 'kalem_ver'],
      ['nermin', 'Kırk yıl herkese evet dedirttim yavrum. Evet de, evet de, evet de. Kimse bana sormadı. Rahmetli bile sormadı. Peçetesini çatalla tabağa tutturdum, o kadar. Soru olmadı aramızda.'],
      ['nermin', 'Şimdi biri soracak. Yarın akşam. Bütün şehrin önünde. Ben ne diyeceğim? Söyle bana. Ben herkese ne diyeceğini söylerdim. Şimdi sen söyle.'],
      [N, 'Teyzen bunu söylerken defterin kapağına dokunuyor. Bordo deri, kırk yıllık. Kendi sayfası var mı o defterde? Hiç bakmadın. Belki kimse bakmadı. Belki teyze kendi sayfasını hiç yazmadı.'],
      [N, 'Mutfaktan börek kokusu yanığa dönmek üzere. Teyzen fark etmiyor. Kırk yıl hiçbir böreği yakmamış bir kadın, bir soru yüzünden bir tepsiyi unutuyor.'],
      [N, 'Teyzen sana dönüyor. Elinde bir gelincik; vazodan çekmiş. Yaprakları dökülüyor. Kırk yıllık çöpçatan, bir gelinciğin önünde, yeğeninden bir cevap bekliyor. Ne diyeceksin?']],
      ipucu: 'Teyzenin cevabını sen veremezsin. Ama ona bir cümle verebilirsin; o cümleyi yarın akşam mikrofonun önüne kadar taşıyacak.',
      choices: [
        { t: '“Evet de teyze. Kırk yıl başkalarına dedirttin. Bir kere de sen de.”', to: 'g1c', set: 'nermin_evet', guven: { nermin: +1 } },
        { t: '“Bekle de. Bir kahve, bir yemek. Acele etme. Sen acele etmezsin.”', to: 'g1c', set: 'nermin_bekle', guven: { deniz: +1 } },
        { t: '“Ben söylemem teyze. Bu sefer cevap senin. Ben sadece sandalyeni çekerim.”', to: 'g1c', set: 'nermin_kendi', guven: { nermin: +1, toprak: +1 } }] },

    g1c: { set: 'apartman', on: ['ezgi', 'bora'], lines: [
      [N, 'Teyzen gelinciği vazoya geri koyuyor. “Evet” diyor, deneme gibi. Sonra bir daha: “Evet.” Kızarıyor. Kırk yıldır kimsenin görmediği bir kızarma. “Peki” diyor. “Ama önce o sorsun.”', 'nermin_evet'],
      [N, 'Teyzen gülüyor. “Bekle” diyor. “Benim en kötü yaptığım şey. Kırk yıldır her şeyi hemen yaptım.” Sonra vazodaki çiçekleri düzeltiyor; acele etmeden, tek tek.', 'nermin_bekle'],
      [N, 'Teyzen sana uzun uzun bakıyor. “Sandalyemi çekersin” diye tekrarlıyor. “Kırk yıl kimse çekmedi.” Gözleri doluyor ama gülüyor. “Tamam. Cevap benim. Bunu da ilk kez duyuyorum.”', 'nermin_kendi'],
      [N, 'Kapı açılıyor. Çalınmadan. Ezgi. Arkasında Bora, kollarında iki askılı kılıf. Biri bir elbise, biri bir takım. Yarının kıyafetleri. Ezgi annesinin evine kendi anahtarıyla giriyor; kapıları çalmamayı annesinden öğrenmiş.'],
      [N, 'Ezgi masanın üstündeki plana bakıyor. Gözleri hemen yüzük masasını buluyor, sonra senin kartını. Kartın nerede olduğunu görüyor. Bir şey demiyor. Ama kaşlarından biri bir milim kalkıyor.'],
      ['ezgi', 'Prova. Yarın bütün şehir bakacak. Bora yüzüğü takarken titrerse martı fark eder. Martılar titremeyi sever. Bir kere de doğru yapalım.'],
      [N, 'Bora takımı bir sandalyenin sırtına asıyor. Cebinden bir kâğıt çıkarıyor. Katlanmış, terden yumuşamış. Konuşma kartı. Kenarları, bir ay önce Deniz’in kartları gibi.'],
      ['bora', 'Bir şey söylemek istiyorum yarın. Yüzüğü takarken. Nikâhta bir şey söyleyemedim, martı yüzünden. Balayında söyleyemedim, güvercinler yüzünden. Yarın söyleyeceğim. Ama kâğıda yazınca hepsi tuhaf oluyor.'],
      [N, 'Kâğıdı sana uzatıyor. Okuyorsun. “Ezgi, sen benim pusulamsın.” Üstü çizilmiş. “Ezgi, haritam sensin.” Üstü çizilmiş. “Ezgi, bir parkta üç hafta güvercinlerle konuştum ve hepsine senden bahsettim.” Bu çizilmemiş.'],
      [N, 'Ezgi mutfağa gidiyor; annesinin çaydanlığını ocağa koymak için. Bora sesini alçaltıyor. “Güvercin cümlesi” diyor. “Çok mu saçma? Deniz’e sordum, ‘haritaya koy’ dedi. Bu ne demek?”'],
      [N, 'Teyzen pencerenin önünde, sırtı size dönük. Dinliyor; kırk yıldır her şeyi dinlediği gibi. Ama bu sefer dönüp bir şey söylemiyor. Damadının konuşmasını kızının yeğenine bırakıyor.'],
      [N, 'Mutfaktan çaydanlığın ilk ıslığı geliyor. Ezgi birazdan dönecek. Kâğıt elinde. Ne diyeceksin?']],
      ipucu: 'Bora’nın yarınki cümlesi bir yüzüğün içine yazılacak gibi. Ona nasıl yardım edersen, yarın gelinin yüzünde o görünecek.',
      choices: [
        { t: '“Güvercin cümlesini söyle. Yalnızca onu. Gerisini sil.”', to: 'g2', set: 'bora_guvercin', guven: { nermin: +1 } },
        { t: 'Kâğıdı katlayıp cebine koy: “Kartsız söyle. Deniz nişanda kartsız konuştu.”', to: 'g2', set: 'bora_kartsiz', guven: { deniz: +1 } },
        { t: '“Bunu Ezgi’ye şimdi söyle. Provada. Yarın martı varken değil.”', to: 'g2', set: 'bora_prova', guven: { toprak: +1 } }] },

    g2: { set: 'kafe', mood: 'gece', on: ['toprak', 'ceren', 'nermin'], lines: [
      [N, 'Bora başını sallıyor. Kâğıdın üstündeki bütün satırları çiziyor, yalnızca bir tanesini bırakıyor. Ezgi çayla dönünce kâğıdı arkasına saklıyor. Ezgi görüyor. Bir şey demiyor. Kırk yıllık bir aileden gelen bir sabır.', 'bora_guvercin'],
      [N, 'Kâğıdı cebine koyuyorsun. Bora boş ellerine bakıyor. “Kartsız” diyor. “Deniz yaptı, ben de yaparım.” Sonra bir an düşünüyor. “Deniz’in kartları vardı ama, cebinde. Ya ben de...” Gülüyor. Kâğıt sende kalıyor.', 'bora_kartsiz'],
      [N, 'Ezgi çayla dönüyor. Bora ayağa kalkıyor, ellerini ceplerine sokuyor, çıkarıyor. “Ezgi” diyor. “Bir parkta üç hafta güvercinlerle konuştum. Hepsine senden bahsettim.” Ezgi tepsiyi bırakıyor. Teyzen pencereden dönmüyor ama omuzları sarsılıyor.', 'bora_prova'],
      [N, 'Akşam sekiz. Sahil yolundaki kafe bu gece bir galeri. Masalar kenara çekilmiş, hasır sandalyeler duvar diplerine dizilmiş. Duvarlarda Toprak’ın fotoğrafları; siyah beyaz, kenarları beyaz, çerçevesiz.'],
      [N, 'Üç yüz düğünün kenarları. Bir gelinin annesinin elleri. Bir damadın çözülmüş ayakkabı bağı. Masanın altında uyuyan bir çocuk. Bir sağdıcın cebinden düşen konuşma kartı. Bir martı, bir pastanın üstünde.'],
      [N, 'Bir fotoğrafın önünde duruyorsun. Nişan sabahı. Masaların arasında, iki dizinin üstünde, bir şey arayan bir adam. Deniz. Teyzenin defterine yapıştırılmış fotoğrafın aynısı. Ama bu kare Toprak’ın. Demek o kareyi iki kişi çekmiş.'],
      [N, 'Yan duvarda bir kare daha: bir iskele, bir kayık, peçeteden. Kına gecesi. Suyun üstünde, karanlıkta, küçük beyaz bir nokta. Altında Toprak’ın el yazısıyla: “Nereye gittiğini kimse bilmiyor.”'],
      [N, 'Kalabalık. Masa 7’nin hepsi burada. Mimar bir fotoğrafın statiğini anlatıyor. Dişçi bir gelinin dişlerini puanlıyor; Melis koluna girmiş. Ceren siyah bir elbiseyle, elinde bir liste, her şeyin yerinde olup olmadığına bakıyor.'],
      [N, 'Dayı oğlu bile gelmiş. Bir tabak kanapenin başında, hepsini tek tek deniyor. Mama sandalyesindeki bebek de burada; artık yürüyor. Kalabalığın arasında düşe kalka bir fotoğraftan öbürüne gidiyor ve her fotoğrafa el sallıyor.'],
      [N, 'Ezgi ile Bora bir fotoğrafın önünde duruyor. Kendi düğünlerinden bir kare: nikâh masası, teras kapısı, pervazda bir martı. Ezgi gülüyor. Bora gülmüyor; kendi yüzüne bakıyor. Kendi yüzünün o andaki hâline.'],
      [N, 'Deniz bir köşede, bir fotoğrafın önünde duruyor. Kendi fotoğrafı: nişan sabahı, masaların altında, dizlerinin üstünde. Uzun süre bakıyor. Sonra Toprak’a dönüyor ve başını sallıyor. Toprak da sallıyor. Bir ay önce bu iki adam aynı odada duramazdı.'],
      [N, 'Teyzen kapıda. Rugan çanta, topuz, ruj, bir de yakasında yeni bir şey: küçük, gümüş bir broş. Bir kuğu biçiminde. Kimin verdiğini kimse sormuyor. Herkes biliyor.'],
      [N, 'Teyzenin arkasından Hilmi Bey giriyor. Gri ceket, beyaz bıyık, kravat. Teyzenin bir adım arkasında; ne yanında, ne uzağında. Kapıda teyzenin paltosunu alıyor. Teyzen itiraz etmiyor.'],
      [N, 'Şükran Hanım bir köşede. Açık yeşil bir elbise, inci zincir, yeşil defter kolunun altında. Saadet Hanım yanında. İkisi bir fotoğrafın önünde, konuşmadan duruyor. Fotoğrafta bir düğün masası, peçeteler, bir kuğu.'],
      [N, 'Ve kafenin giriş kapısının tam karşısında, bir duvar. Duvarın ortasında beyaz bir örtü. Örtünün altında bir çerçeve. Altında bir etiket: “Otoportre.”'],
      [N, 'Toprak duvarın önünde. Lacivert bir ceket, beyaz bir gömlek, fötr başında. Bu gece makinesi yok. Elleri ne yapacağını bilmiyor; bir cebine giriyor, bir öbürüne.'],
      [N, 'Gözleri kalabalığın içinde birini arıyor. Seni buluyor. Bir an duruyor. Sonra başka bir yere bakıyor; ama bakışı geri dönüyor. Babasının öğüdü: arada bir makineyi indir ve kimin sana baktığına bak.'],
      [N, 'Ceren mikrofonu alıyor. Bir kafede, bir sergide, bir mikrofon. Kına gecesindeki mikrofon. Ceren bunu biliyor; elleri bir an duruyor. Sonra konuşuyor.'],
      ['ceren', 'Bir ay önce bir gösteri hazırladım. Kötü bir gösteriydi. Bu gece bir sergi hazırladım. Fotoğrafçı kendini hiç çekmedi diyorlardı. Bu gece çekti. Ya da çekmedi. Örtüyü açınca göreceğiz.'],
      ['ceren', 'Örtüyü fotoğrafçı açmayacak. Fotoğrafçılar kendi fotoğraflarını açamaz. Biri açacak. Kim?'],
      [N, 'Ceren mikrofonu indirip sana bakıyor. Toprak da. Bütün kafe sana dönüyor. Ne yapacaksın?']],
      ipucu: 'Bir örtüyü kaldırmak bir kareyi dünyaya vermektir. Kimin elinden açılırsa, o kare biraz da onun olacak.',
      choices: [
        { t: 'Duvara yürü, örtüyü kendin kaldır', to: 'g2b', set: 'perde_sen', guven: { toprak: +1 } },
        { t: 'Toprak’ın elini örtüye götür: “Bu sefer sen. Kaçma.”', to: 'g2b', set: 'perde_toprak', guven: { toprak: +1 } },
        { t: '“Ceren açsın. Bu sergiyi o kurdu.”', to: 'g2b', set: 'perde_ceren', guven: { nermin: +1, deniz: +1 }, toast: 'Ceren mikrofonu bıraktı. Elleri titredi.' }] },

    g2b: { set: 'kafe', mood: 'gece', on: ['toprak', 'saadet'], lines: [
      [N, 'Duvara yürüyorsun. Örtünün ucunu tutuyorsun. Toprak bir adım geri çekiliyor; sonra kendini durdurup yanına geliyor. Örtüyü çekiyorsun. Beyaz kumaş yere dökülüyor.', 'perde_sen'],
      [N, 'Toprak’ın elini tutup örtüye götürüyorsun. Eli bir an direniyor. Sonra kumaşı kavrıyor. “Kaçmıyorum” diyor, kimseye duyurmadan. Örtüyü çekiyor. Beyaz kumaş yere dökülüyor.', 'perde_toprak'],
      [N, 'Ceren mikrofonu bırakıp duvara yürüyor. Örtünün ucunu tutuyor, bir an duruyor, Toprak’a bakıyor. Toprak başını sallıyor. Ceren örtüyü çekiyor. Beyaz kumaş yere dökülüyor. Ceren’in gözleri dolu.', 'perde_ceren'],
      [N, 'Çerçevede bir cam. Sokağın karşısındaki ahşap evin camı. Camın içinde bir adam; elinde bir çerçeve, bir eşikte, gözleri camın öbür yanına bakıyor. Toprak. Kendine değil, kendine bakan birine bakıyor.', 'oto_ayna'],
      [N, 'Çerçevede iki kişi. Bir boş çerçevenin içinde, Kuzguncuk’un sabah ışığında, omuz omuza. Toprak ve sen. Toprak kameraya bakmıyor; sana bakıyor. Sen kameraya bakıyorsun. Hiç aynı anda değil. Ama aynı karede.', 'oto_sen'],
      [N, 'Çerçeve boş. İçinden kafenin duvarı görünüyor. Alt kenarında, ahşabın üstünde kurşun kalemle: “Toprak. Kadrajın arkası.” Bir sessizlik. Sonra biri alkışlamaya başlıyor. Mimar. Sonra herkes.', 'oto_bos'],
      [N, 'Ceren bir şey fark ediyor ve sana fısıldıyor: çerçevenin içinden bakınca karşı duvar görünüyor, karşı duvarda da Toprak’ın üç yüz düğünü. “Bütün fotoğraflar onun otoportresi” diyor. “Galerici bunu anlayacak mı?”', 'oto_bos'],
      [N, 'Kafe alkışlıyor. Toprak bir an kıpırdamıyor. Sonra fötrünü çıkarıyor. Saçları dağınık. Fötrün içinde, astarda, bir kâğıt. Herkese değil, sana gösteriyor. Babasının öğüdü.'],
      [N, 'Galerici kalabalığın arkasından çıkıyor. İnce, kel, kibar bir adam. Çerçevenin önünde duruyor. Uzun. Sonra Ceren’e dönüp başını sallıyor. “Satıldı” diyor. Ceren “Neyi?” diye soruyor. “Hepsini” diyor galerici.'],
      [N, 'Toprak bunu duyuyor. Kemeraltı. Vitrin. Kırk yıllık gelin fotoğrafı. Bir an fötrü elinden düşecek gibi oluyor. Tutuyor. Sana bakıyor. Bir şey söyleyemiyor.'],
      [N, 'Kalabalık çerçeveye yaklaşıyor. İtişme, kakışma. Biri birinin ayağına basıyor. Bir kadın “Pardon” diyor. Bir şey yere düşüyor; tok bir ses, mermerin üstünde.'],
      [N, 'Kalabalığın içinde bir an teyzenin rugan çantası yanından geçiyor. Bir el çantanın içine bir şey bırakıyor ya da bir şey alıyor; göremiyorsun. Teyzen dönüp sana gülümsüyor. Çok masum bir gülümseme.'],
      [N, 'Bir telefon. Kapaklı, eski, kalın. Mermerin üstünde açılmış, kapağı yukarıda, kamerası yukarı bakıyor. Saadet Hanım’ın telefonu. Saadet Hanım eğilmek için bir adım atıyor ama kalabalık arada.'],
      [N, 'Telefon senin ayağının dibinde. Kapağın arkasında küçük bir kamera camı. Işık camın üstünde garip bir şekilde kırılıyor. Camın üstünde bir şey var; şeffaf, parlak, köşeleri kalkmış.'],
      [N, 'Telefonun yanında bir şey daha düşmüş. Katlanmış bir peçete. Yarım bir kuğu; boynu henüz kalkmamış. İskelenin bankındaki gibi. Ya da çatıdaki gibi. Kuğular bu şehirde her yerde. Ama hep aynı elden mi?'],
      [N, 'Saadet Hanım kalabalığın arasından sana bakıyor. Gözlüğü zincirinde sallanıyor. Zincir metal; avizenin ışığını yakalıyor. Yüzünde bir şey var. Korku değil. Bir annenin, bir çocuğu bir yanlışlık yaparken yakaladığında değil, kendisi yakalandığında yaptığı yüz.']],
      ipucu: 'Yerde bir telefon var. Ona bakmak bir sırrı çözer; bakmamak bir sırrı korur. İkisi de sevgidir.',
      choices: [
        { t: 'Telefonu yerden al, kamerasına bak', to: 'g2c', set: 'tel_al', delil: 'bantli_lens' },
        { t: 'Telefonu bakmadan alıp Saadet Hanım’a uzat', to: 'g2c', set: 'tel_ver', guven: { deniz: +1 } },
        { t: 'Deniz’e seslen: “Annenin telefonu düştü.” Onun almasını bekle.', to: 'g2c', set: 'tel_deniz', delil: 'bantli_lens', guven: { deniz: +1 } }] },

    g2c: { set: 'kafe', mood: 'gece', on: ['sukran', 'saadet'], lines: [
      [N, 'Telefonu alıyorsun. Kameranın camı çatlak. Çapraz, ince bir çatlak. Üstüne şeffaf bir bant yapıştırılmış; köşeleri kalkmış, kenarları sararmış. Çatlak sol üst köşeden başlıyor. Bir kalem çizgisi kadar ince.', 'tel_al'],
      [N, 'Saadet Hanım yanına geliyor. Telefonu elinden alıyor; nazikçe, bir kuğuyu alır gibi. Kapağını kapatıyor. Bir şey söylemiyor. Yalnızca gözlüğünü takıyor ve sana bakıyor. Sonra çıkarıyor.', 'tel_al'],
      [N, 'Telefonu bakmadan alıyorsun. Saadet Hanım’a uzatıyorsun. Saadet Hanım alıyor. Bir an elin elinde kalıyor. “Teşekkür ederim” diyor. “Bakmadığın için.” Bunu söylerken gülümsüyor. Bakmadığını nereden biliyor?', 'tel_ver'],
      [N, 'Deniz kalabalığın arasından geliyor. Eğilip telefonu alıyor. Ters çeviriyor. Kamerasının üstündeki bandı görüyor. Bir an duruyor. “Anne” diyor. “Bu ne zaman çatladı?” Saadet Hanım “Düğün sabahı” diyor. Deniz annesine telefonu veriyor. Bir şey anlamıyor. Henüz.', 'tel_deniz'],
      [N, 'Şükran Hanım bütün bunları izliyor. İnci zinciri parmaklarının arasında. Sonra gözlerini başka bir şeye çeviriyor: kafenin ortasında, kalabalığın açtığı boşlukta, el ele duran iki kişi. Melis ve dişçi.'],
      [N, 'Melis teyzesine bakıyor. Dişçinin elini bırakmıyor. Şükran Hanım bir an kıpırdamıyor. Sonra çok yavaş, kırk yıllık bir çöpçatanın yavaşlığıyla, yeşil defterini kolunun altından alıyor.'],
      [N, 'Teyzen de bunu görüyor. Kafenin öbür ucundan. Elindeki bardağı bırakıyor. İki çöpçatan, bir kafenin iki ucunda, aynı anda aynı çifte bakıyor. Bahis bir dans istiyordu. Dans yok. Ama el var.'],
      [N, 'Mimar Ceren’in kulağına bir şey fısıldıyor. Ceren gülüyor. Masa 7’nin bütün çiftleri bu kafede, bir sergide, birbirine bakıyor. Kimse kimseyi oturtmadı. Herkes kendi masasını bulmuş gibi.'],
      ['sukran', 'Yanlış masa. Kırk yıl doğru masaya oturttum. Yeğenim yanlış masaya oturdu. Nermin’in kuralı. Nermin kazandı. Yarın gece dansı bile beklemeye gerek yok.'],
      [N, 'Saadet Hanım, Şükran Hanım’ın koluna dokunuyor. İkisi birbirine bakıyor. Kırk yıllık iki kuzen. Saadet Hanım bir şey fısıldıyor. Şükran Hanım başını sallıyor. “Yarın” diyor. “Yarın sen söyle. Ben kırk yıl sustum.”'],
      [N, 'Melis teyzesine doğru bir adım atıyor. Şükran Hanım elini kaldırıyor; durdurmak için değil. Yeğeninin yanağına dokunmak için. “Doğru masa” diyor. “Senin doğru masan.” Melis ağlamaya başlıyor. Dişçi bir peçete uzatıyor.'],
      [N, 'Şükran Hanım defteri sana uzatıyor. Teyzene değil. Sana. “Bunu ona sen ver” diyor. “Ben veremem. Kırk yıl bir kere bile yanına gitmedim. Bir bankın üstünden izledim hep.”'],
      [N, 'Adada Masa 12’nin hikâyesini teyzene anlatmak için izin istemiştin. Şükran Hanım şimdi sana bakıyor; hikâyenin sonunu biliyor musun diye. “Kuzenim” diyor. “Masa 12’nin kızı. Bu gece burada.” Başka bir şey demiyor.', 'sukran_hikaye'],
      [N, 'Defterin ilk sayfasında iki genç kızın fotoğrafı var; birinin topuzu gür, öbürünün elinde bir makine. Makineli kızın yüzü yarı dönük, yarı bulanık. Ama boynunda bir şey parlıyor. İnce, metal bir zincir.'],
      [N, 'Yeşil defter elinde. Ağır. Kırk yıllık. Kafenin öbür ucunda teyzen sana bakıyor. Saadet Hanım ile Şükran Hanım yan yana, bir fotoğrafın önünde. Ne yapacaksın?']],
      ipucu: 'Bir rakibin defterini taşımak bir köprü kurmaktır. Onu nasıl taşırsan, iki çöpçatanın kırk yılı o köprüden geçecek.',
      choices: [
        { t: 'Defteri Şükran Hanım’a geri ver: “Bahis yoktu. Teyzem de öyle diyecek.”', to: 'g3', set: 'sukran_teselli', guven: { nermin: +1 } },
        { t: 'Şükran Hanım’ın koluna gir, onu teyzenin yanına götür', to: 'g3', set: 'sukran_dans', guven: { nermin: +2 } },
        { t: 'Defteri teyzene götür, iki defteri yan yana koy', to: 'g3', set: 'sukran_defter', guven: { nermin: +1, toprak: +1 } }] },

    g3: { set: 'kafe', mood: 'gece', on: ['toprak'], lines: [
      [N, 'Defteri Şükran Hanım’a geri veriyorsun. Şükran Hanım defteri alıyor, sana bakıyor. “Bahis yoktu” diye tekrarlıyor. “Kırk yıldır olmayan bir bahsi kaybettim. Ne güzel.” Gülüyor; teyzeninkine çok benzeyen bir gülüşle.', 'sukran_teselli'],
      [N, 'Şükran Hanım’ın koluna giriyorsun. Kafenin ortasından teyzene doğru yürüyorsunuz. Yirmi adım. Adadaki yirmi adım. Teyzen kıpırdamıyor. Şükran Hanım teyzenin önünde duruyor. “Nermin” diyor. Teyzen “Şükran” diyor. Başka bir şey söylemiyorlar. Teyzen elini uzatıyor.', 'sukran_dans'],
      [N, 'Yeşil defteri teyzenin önüne, bordo defterin yanına koyuyorsun. Teyzen bakıyor. Kırk yıl önce tek bir defterdi. Teyzen yeşil defterin kapağını açıyor, ilk sayfaya bakıyor. İki el yazısı, iç içe. Teyzenin parmağı o sayfanın üstünde duruyor.', 'sukran_defter'],
      [N, 'Kalabalık dağılıyor. Bir garson şampanya yerine ayran dağıtıyor; teyzenin isteği. Ceren mimara bir şey anlatıyor, mimar gülüyor. Ezgi ile Bora bir fotoğrafın önünde öpüşüyor. Dişçi alkışlıyor.'],
      [N, 'Saadet Hanım bir köşede tek başına. Telefonu çantasında. Toprak’ın fotoğraflarından birinin önünde duruyor: bir düğün masası, kenarda bir el, bir peçeteyi katlayan bir el. Kimin eli olduğu görünmüyor. Saadet Hanım uzun uzun bakıyor.'],
      [N, 'Deniz annesinin yanına gidiyor. Bir şey soruyor; duymuyorsun. Saadet Hanım oğlunun yanağına dokunuyor. Gözlüğünü takıyor. Çıkarıyor. Sonra oğluna bir kuğu veriyor. Deniz kuğuyu cebine koyuyor; peçetenin olmadığı cebe.'],
      [N, 'Toprak kafenin arka kapısında. Kapının dışında sahil yolu, karanlık, deniz. Sana başıyla işaret ediyor. Çıkıyorsun. Kapı arkanızdan kapanıyor; kafenin sesi bir anda kesiliyor.'],
      [N, 'Toprak’ın elinde küçük, siyah, plastik bir kutu. Bir film rulosu. Kutuyu iki parmağının arasında çeviriyor. Bir fotoğrafçının en kıymetli şeyi; çekilmiş ama görülmemiş kareler.'],
      [N, 'Kutunun kapağında babasının el yazısıyla bir etiket: bir tarih ve tek kelime, “Vitrin.” Etiketin kenarı sararmış, yapışkanı kurumuş. Toprak etiketi başparmağıyla bastırıyor, yerinden kalkmasın diye.'],
      ['toprak', 'Bu rulonun içinde bir kare var. Kemeraltı’nın vitrininden. Babamın son çektiği kare. Ben hiç banyo etmedim. Kimseyi çekti mi, kimi çekti, bilmiyorum. Yirmi yıldır cebimde.'],
      ['toprak', 'Yarın ne olacak bilmiyorum. Tören, martı, İzmir. Ama bu ruloyu birine vermek istiyorum. Banyo etsin ya da etmesin. Bir şey görsün ya da görmesin. Sana.'],
      [N, 'Sahil yolunda bir balıkçı oltasını topluyor. Kovasında iki balık. Bir martı korkuluğun üstünde, kovaya bakıyor. Balıkçı martıya bir balık atıyor. “Alışırlar” diyor kimseye. Toprak gülüyor. Bu şehirde herkes aynı cümleyi kuruyor.'],
      [N, 'Galerici hepsini satın aldı. Stüdyo kurtuldu belki. Toprak bunu henüz söylemedi; belki kendisi de henüz inanmadı. Ama elindeki rulo bir vedaya değil, bir başlangıca benziyor.'],
      [N, 'Fötrün kenarı rüzgârda kıpırdıyor. Toprak bunu söylerken gözlerini kaçırmıyor. Babasının öğüdü: kadraja bak, ama kadrajda kalma. Toprak kadrajın dışında. Sana bakıyor.']],
      ipucu: 'Bir fotoğrafçının en eski rulosu bir sözdür. Onu almak, bırakmak ya da içinde ne olduğunu sormak; Toprak bunu bir cevap sayacak.',
      choices: [
        { t: 'Ruloyu al, avucunda kapat', to: 'g4', set: 'rulo_al', guven: { toprak: +1 } },
        { t: 'Ruloyu onun avucuna geri kapat: “Babanın karesi senin vitrinin.”', to: 'g4', set: 'rulo_birak', guven: { nermin: +1 } },
        { t: '“Birlikte banyo edelim mi? Yarından sonra.”', to: 'g4', set: 'rulo_sor', guven: { toprak: +1 } }] },

    g4: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Ruloyu alıyorsun. Küçük, hafif, soğuk. Avucunda kapatıyorsun. Toprak avucuna bakıyor; kapanmış bir avuca. “Tamam” diyor. Başka bir şey demiyor. Ama omuzları bir karış iniyor.', 'rulo_al'],
      [N, 'Ruloyu onun avucuna geri kapatıyorsun. Toprak avucuna bakıyor. Sonra gülümsüyor. “Babamın vitrini” diye tekrarlıyor. “Haklısın. Oraya ait.” Ruloyu göğüs cebine, biletin yanına koyuyor.', 'rulo_birak'],
      [N, 'Toprak bir an susuyor. “Birlikte” diyor. “Karanlık odada. Kırmızı ışıkta. Yarından sonra.” Ruloyu cebine koyuyor. “Söz” diyor. Bu kelimeyi Toprak’ın ağzından ilk kez duyuyorsun.', 'rulo_sor'],
      [N, 'Gece yarısına bir saat. Sahil yolu. Kafenin ışıkları arkanda kalıyor. Gazino ileride, sönük. Çatısında baca, bacanın ağzında rüzgârda kıpırdayan beyaz bir şey.'],
      [N, 'Avucuna bakıyorsun. Kınadan hiçbir şey kalmamış. Bir ay. Turuncu iz gitmiş; yerinde yalnızca avucunun kendi çizgileri. Bir harita gibi. Kimin çizdiği belli değil.'],
      [N, 'Arkandan kafenin kapısı bir kez daha açılıp kapanıyor. Bir kahkaha, bir bardak sesi, bir şarkı. Sonra sessizlik. Sahil yolunun sesi: dalga, rüzgâr, uzakta bir vapur. Yarın bu yolda bir tören olacak.'],
      [N, 'Deniz bir lambanın altında bekliyor. Lacivert takım bu gece. Yarının provası gibi. Kravatı yok; martıda. Elinde bir kâğıt torba. Seni görünce torbayı kaldırıyor.'],
      [N, 'Ayakkabıları yeni. Islak değil. Gıcırdamıyor. Çorapları yine yeşil. Deniz değişiyor ama her şeyi değil. Bazı şeyler bir haritanın sabit noktaları gibi; kuzey, deniz seviyesi, yeşil çorap.'],
      ['deniz', 'Simit. Son simitçiden aldım. İki tane. Biri senin. Yarın akşam cebinde yarım bir simit olsun. Martılar pazarlığa açıktır. Bir aydır bunu öğrendim.'],
      [N, 'Deniz’in ceketinin cebinde annesinin bu akşam verdiği kuğu. Kenarı dışarı taşmış. Deniz bunu fark etmiyor. Cebinden bir kuğu, bir simit torbası, bir de kulağının arkasında kurşun kalem. Bir aylık bir adam.'],
      ['deniz', 'Annem bu akşam tuhaftı. Bana bir kuğu verdi ve dedi ki, “Yarın bir şey söyleyeceğim oğlum. Kızma.” Annem bana hiçbir şey için kızma demedi. Hiç. Ne söyleyecek?'],
      [N, 'Deniz’in cebinde imzalı bir sözleşme var. Bir yıl. Ege. Deniz cebine dokunuyor. “Tören bitince” diyor. “Pazartesi.” Yine bir pazartesi.', 'imza_git'],
      [N, 'Deniz’in cebinde imza yok. Çekmecede bir kâğıt, imzasız. “Kaptan başka birini bulmuş” diyor. “Melis bulmuş aslında. Dişçinin kuzeni. O da haritacıymış. Bu şehirde herkes haritacı.”', 'imza_kal'],
      [N, 'Kaptan bir ay vermişti. Deniz parmaklarıyla sayıyor: tören, sonra bir hafta, sonra gemi. “Bir ayın içine çok şey sığdı” diyor. “Bir tane daha sığar mı?”', 'imza_sart'],
      [N, 'Sahil yolunda bir gece onunla dans etmiştin. Beceriksizce, bir lambanın altında. Deniz o lambayı gösteriyor. “Orası” diyor. “Haritama koydum.”', 'sokak_dans'],
      [N, 'Sahil yolunda bir gece elini tutmuştun. Deniz elini cebinden çıkarıyor, bir an havada tutuyor, sonra yeniden cebine koyuyor. “Yarın” diyor. “Yarın her şey yerine oturur. Bir bankta öyle yazıyordu.”', 'el_tut'],
      [N, 'Yüzük kutusu Deniz’in göğüs cebinde. Bir aydır her ceketten her cebe. Deniz kutuya dokunuyor; alışkanlık. “Yarın Bora’ya vereceğim” diyor. “Sonra da Madde 4’ü almaya gideceğim. Çatıya.”', 'yuzuk_deniz'],
      [N, 'Yüzükler sende; çekmecede bir çorabın içinde. Deniz bunu hatırlatıyor: “Yarın getirmeyi unutma.” Sonra gülüyor. “Bunu ben söylüyorum. Ben. Her şeyi unutan.”', 'yuzuk_sen'],
      [N, 'Yüzüklerin biri sende, biri Deniz’de. Deniz cebine dokunuyor. “Yarın ikisi bir araya gelecek” diyor. “Bir aydır ayrı ayrı yaşadılar. Bizim gibi.”', 'yuzuk_cebe'],
      [N, 'Deniz simidi uzatıyor. Torbanın içinde iki simit; sıcak. Gazinonun çatısından bir martı sesi. Ne yapacaksın?']],
      ipucu: 'Yarın bir martıyla pazarlık edilecek. Cebindeki simit o pazarlığın ilk taksidi. Kimin cebinde olduğu yarın önemli olacak.',
      choices: [
        { t: 'Simidi al, ikiye böl, yarısını ona ver: “Yarın iki yarım lazım.”', to: 'g5', set: 'simit_bol', guven: { deniz: +1 } },
        { t: 'Simidi al, cebine koy: “Yarın martıya ben uzatırım.”', to: 'g5', set: 'simit_sakla', guven: { nermin: +1 } },
        { t: 'Simidi ona geri ver: “Sen sakla. Sen pazarlık et. Bu senin martın.”', to: 'g5', set: 'simit_ver', guven: { toprak: +1 } }] },

    g5: { set: 'sokak', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Simidi ikiye bölüyorsun. Susamlar lambanın ışığında dökülüyor. Yarısını Deniz’e veriyorsun. Deniz yarım simidi cebine, yüzüklerin olduğu cebin yanına koyuyor. “İki yarım” diyor. “Bir bütün etmez ama bir pazarlık eder.”', 'simit_bol'],
      [N, 'Simidi cebine koyuyorsun. Deniz cebine bakıyor; bir aydır hep orada yarım bir simit olan cebe. “Bir bütün simit” diyor. “İlk kez. Martı şaşıracak.”', 'simit_sakla'],
      [N, 'Simidi geri veriyorsun. Deniz simide bakıyor, sonra sana. “Benim martım” diyor. “Doğru. İlk günden benim martım.” Simidi göğüs cebine koyuyor; sanki bir sözleşmeymiş gibi.', 'simit_ver'],
      [N, 'Telefonun çalıyor. Gece yarısı. Ezgi. Sesi ağlamakla gülmek arasında bir yerde.'],
      [N, 'Deniz telefonun ekranında Ezgi’nin adını görünce bir adım yaklaşıyor. Gece yarısı gelinin araması; bir sağdıç için iyi bir şey değil. Bunu bir ay önce bir merdivende öğrenmişti.'],
      ['ezgi', 'Yüzükler yok. Bora’nın cebinde değil, Deniz’in cebinde değil, senin çekmecende değil. Hiçbir yerde. Yarın akşam tören. Yüzükler yok.'],
      [N, 'Ezgi’nin arkasından Bora’nın sesi: “Belki martı aldı!” Ezgi: “Martı çekmece açamaz Bora!” Bora: “Bu martı açar!” Bir sessizlik. Sonra ikisi birden gülmeye başlıyor. Yorgun, sinirli, mutlu bir gülüş.'],
      [N, 'Deniz göğüs cebine dokunuyor. Bir kez. İki kez. Ceketini çıkarıp silkeliyor. Yarım simit düşüyor, bir peçete düşüyor. Kutu düşmüyor. Deniz’in yüzü kravatının olmayan renginin rengini alıyor.', 'yuzuk_deniz'],
      [N, 'Cebine dokunuyorsun. Boş. Deniz de kendi cebine dokunuyor. Boş. İkiniz de birbirinize bakıyorsunuz. Bir yüzük bir aydır sende, bir yüzük bir aydır onda. Şimdi ikisi de yok.', 'yuzuk_cebe'],
      [N, 'Telefonda Ezgi’ye çekmeceye bakmasını söylüyorsun; anahtarın onda. Ezgi bakmış. Çorabın içi boş. Deniz sana bakıyor. Bir ay önceki bakışın aynısı; ama bu sefer kaybeden o değil.', 'yuzuk_sen'],
      ['ezgi', 'Yerlerinde bir şey var. Bir peçete. Katlanmış. Kuğu değil, kayık değil. Bir zarf gibi katlanmış. Üstünde annemin el yazısı.'],
      [N, 'Peçetenin bir köşesine menekşe parfümü sıkılmış. Ezgi bunu söylemiyor ama telefondan nefesini burnundan çekişini duyuyorsun. Kızının odasına kırk yıldır aynı kokuyla giren bir anne.'],
      [N, 'Ezgi okuyor. Sesi bir an titriyor, sonra gülmeye dönüyor. Telefondan gelen gülüş gecenin içinde, sahil yolunda yankılanıyor.'],
      ['ezgi', '“Yüzükler bende. Merak etmeyin. Yarın akşam yerlerinde olacaklar. Kırk yıl önce de böyle yapmıştım. Ben karışmam. N.”'],
      [N, 'Kırk yıl önce de böyle yapmıştım. Kırk yıl önce, Masa 12, bir düğün. Teyzen o gece de bir şeyi bir yerden alıp bir yere koymuştu. Bir peçeteyi bir tabağa. Bir kızı bir sandalyeye.'],
      [N, 'Deniz bir an hiçbir şey söylemiyor. Sonra gülmeye başlıyor; kısa, burnundan, sonra uzun. Gülüşü bir haritanın bütün yollarına yayılıyor. “Teyzen” diyor. “Nişanda yüzükleri o almıştı. Kutuyu iskeleye o koymuştu. Martıyı hesaba katmamıştı.”'],
      [N, 'Ve o anda, tepede, gazinonun çatısında, bir kanat sesi. Martı yuvasından havalanıyor. Ay ışığında bir tur atıyor. Gagasında beyaz bir şey. Madde 4 mü? Yoksa bir şey daha mı?'],
      [N, 'Deniz’in telefonu titriyor. Saat on ikiyi bir geçe. Bir mesaj, bir peçete fotoğrafı değil. Annesinden: “Uyu oğlum. Yarın uzun bir gün. Bir şey söyleyeceğim. Kızma.” Deniz ekrana bakıyor. Bir şey anlamıyor.'],
      [N, 'Martı sahil yolunun üstünden geçiyor, teyzenin apartmanının olduğu yöne doğru süzülüyor. Kırk yıllık bir çöpçatanın penceresine. Teyzen bu sefer martıyı hesaba kattı mı?']],
      gelecek: 'Gelecek bölüm, sezon finali: Yüzük Töreni. Bir gazino, bir mikrofon, bir martı, bir madde ve kırk yıllık bir fotoğraf. Herkesin bir yeri var; seninki neresi?' }
  }
};
