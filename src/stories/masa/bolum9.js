import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Sezon uzatması · Bölüm 9: "Boş Çerçeve"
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
    g0: { set: 'kuzguncuk', bolum: 'Bölüm 9 · Boş Çerçeve', on: ['toprak'], lines: [
      [N, 'Yüzük törenine bir gün var. Toprak’ın sergisi bu akşam sekizde açılıyor. Ve duvardaki otoportre çerçevesi hâlâ bomboş.'],
      [N, 'Galeri şart koştu: otoportre yoksa sergi yok. Sergi yoksa Toprak babasının Kemeraltı’ndaki stüdyosunu kurtaramaz.'],
      [N, 'Sabah yedi, Kuzguncuk. Stüdyonun kapısının önünde ceviz rengi, camsız, içi boş bir çerçeve.'],
      [N, 'Bir kedi önünden geçerken duruyor, çerçevenin içinden sana bakıp yoluna devam ediyor. Otoportre adayı, ama sözleşme imzalamadı.'],
      [N, 'Toprak eşikte oturuyor, fötr dizinde. Gece hiç uyumamış. Seni görünce kalkmıyor, yanındaki basamağa vuruyor.'],
      ['toprak', 'Bütün gece denedim. Dokuz kez. Dokuz kez dokuzuncu saniyede kaçtım. Bir kere tuvalete gitmiş gibi yaptım. Kendime. Kendi makineme. Rezil bir durum.'],
      [N, 'Karanlık odada deklanşöre sen basmıştın. Kare banyodan karanlık çıkmış. Toprak onu taslak gibi çerçevenin yanına koymuş.', 'deklansor_sen'],
      [N, 'Karanlık odada on saniye birlikte durmuştunuz. O karede elleri birbirine değen iki siluet var. Toprak onu cüzdanına koymuş: “O kare galerinin değil.”', 'kadraja_gir'],
      [N, 'Karanlık odanın dışında beklemiştin. Toprak çıkınca merdivenin dibinde oturan seni çekmişti. O kare şimdi çerçevenin yanında.', 'karanlikta_kal'],
      [N, 'Kafede o duvar seni bekliyor demiştin. Toprak çerçeveye bakıp gülüyor: “Bekledi. Üç hafta. Ben gelmedim.”', 'sergi_evet'],
      [N, 'Kafede kadraja birlikte gireriz demiştin. Toprak çerçeveyi önce kendi yüzüne, sonra seninkine tutuyor: “Bir kişilik. Ama iki kişi sığar sanki.”', 'sergi_kendin'],
      [N, 'Kafede duvar boş kalsın demiştin. Toprak çerçevenin içinden sokağa bakıyor: “Belki haklıydın. Ama galerici haklı olmanı satın almıyor.”', 'sergi_sus'],
      [N, 'Pencerede babasının eski makinesi, kayışında “Kemeraltı, 1987”. Yanında bir uçak bileti: yarın sabah yedi, İzmir. Tören sabahı.'],
      ['toprak', 'Babam derdi ki: kendini çekemiyorsan aynayı çek. Aynada senden başka bir şey de vardır. Ben aynaya hiç bakmadım. Babam da bakmadı. Ama bunu söylerdi. Çelişki.'],
      [N, 'Karşı evin camında Toprak’ın yansıması var: eşikte çerçeve tutan bir adam. Toprak görmüyor, sen görüyorsun. Camın içinde, arkasında biraz bulanık sen de varsın.'],
      ['toprak', 'Galerici dün yine aradı. Ceren konuştu. Galerici dedi ki, “Boş çerçeve asmayın sakın. O otoportre sayılmaz.” Ceren “Neden?” dedi. Adam cevap veremedi.'],
      [N, 'Açılışa on iki buçuk saat var, çerçeve boş. Ne öneriyorsun?']],
      ipucu: 'Bir otoportrenin üç yolu var: bir ayna, bir yanındaki ya da boşluğun kendisi. Hangisini seçersen, bu akşam duvarda o asılı olacak.',
      choices: [
        { t: 'Karşıdaki camı göster: “Kendini değil, yansımanı çek. Babanın aynası.”', to: 'g0b', set: 'oto_ayna', guven: { toprak: +1 } },
        { t: 'Çerçevenin içine gir: “Ben buradayım. Sen de gel. Bu sefer gündüz.”', to: 'g0b', set: 'oto_sen', guven: { toprak: +2, deniz: -1 }, toast: 'Toprak zamanlayıcıyı kurdu. Kaçmadı.' },
        { t: '“Boş çerçeveyi as. Altına adını yaz. Kadrajın arkası budur.”', to: 'g0b', set: 'oto_bos', guven: { nermin: +1 } }] },

    g0b: { set: 'kuzguncuk', on: ['toprak'], lines: [
      [N, 'Toprak camdaki yansımasını görüyor, bir süre bakıyor. Sonra kendini değil, camın içindeki adamı çekiyor. Tık. Makineyi indiriyor. Kaçmadı; kaçacak bir şey yoktu.', 'oto_ayna'],
      [N, 'Çerçevenin içine giriyorsun. Toprak makineyi bir saksıya koyup zamanlayıcıyı on saniyeye kuruyor, yanına geliyor. Çerçevenin kenarları omuzlarınıza değiyor. Dokuz, sekiz; Toprak kıpırdamıyor. Tık.', 'oto_sen'],
      [N, 'Toprak çerçevenin alt kenarına kalemle “Toprak. Kadrajın arkası” yazıp duvara yaslıyor. İçinden sokak görünüyor ve tam o anda içinden bir kedi geçiyor. Zamanlamanın da sanatı var.', 'oto_bos'],
      [N, 'Toprak uzun zamandır görmediğin, fötrün altında değil açıkta bir gülüşle gülüyor. Sonra pencerenin kenarındaki uçak biletine bakıyor ve gülüşü yarıda kalıyor.'],
      ['toprak', 'Ev sahibi yüz yüze görmek istiyor. Yarın sabah onda. Stüdyonun önünde. Uçağım yedide. Törene akşam sekizde dönerim belki. Belki dönemem. Belki dönmem.'],
      [N, 'Belki dönmem. Bunu söylerken çerçeveye bakıyor: bir dükkân, bir vitrin, kırk yıllık bir gelin fotoğrafı. İzmir’de kalmak bir stüdyo, bir şehir demek. Burası değil.'],
      ['toprak', 'Deniz’in haritası cebimde. Hanın koruma kararı, pasajın planı, saatçinin adresi. Hepsi doğru. Bir haritacı yanlış çizmez. Ama haritada yazmayan bir şey var: ben orada ne yapacağım?'],
      [N, 'Toprak haritayı açıyor. Kenar notları sabah ışığında: simitçi, akan çatı, saatçi. En altta Deniz’in yazısıyla yeni bir not: “Bu yolun sonunda vitrin. Vitrinden sonrası senin.”'],
      ['toprak', 'Bunu dün gece eklemiş. Kapımın altından attı. Gece ikide. Bir haritacının gece ikide bir fotoğrafçının kapısına harita atması. Ne demek bu, biliyor musun?'],
      [N, 'Bilmiyorsun; ya da biliyorsun ama söylemiyorsun. Toprak haritayı doğru, tam Deniz’in katladığı gibi katlıyor; bir aydır birbirlerinden bir şey öğreniyorlar.'],
      [N, 'Kemeraltı’nı adada ona sen sormuştun; her şey o soruyla başladı. Bileti sana uzatırken bir an duraksıyor.', 'izmir_sor'],
      [N, 'Kafede o kahveye buluşma demiştin. Toprak biletin arkasına kurşun kalemle “Üçüncü bölüm?” yazmış; bileti çeviriyor, görmeni istiyor ve görüyorsun.', 'kahve_gercek'],
      [N, 'Bir simitçiden iki sıcak simit alıp birini sana veriyor. Bir aydır cebinde yarım, bayat simitler taşıdın. Bu bütün ve sıcak. Terfi resmen.'],
      [N, 'Toprak bileti tutuyor: yarın sabah yedi, yarın akşam sekiz ve arada bir şehir, bir dükkân, bir ev sahibi, bir tören. Toprak sana bakıyor; ne diyeceksin?']],
      ipucu: 'Toprak gitmek ile kalmak arasında. Ne dersen de törene gelecek; ama hangi Toprak olarak geleceğini sen belirleyeceksin.',
      choices: [
        { t: '“Git. Babanın vitrinini kurtar. Akşama dön.”', to: 'g1', set: 'izmir_git', guven: { toprak: +1 } },
        { t: '“Kal. Ev sahibine bir mektup yaz. Bu sefer sen bekle, o gelsin.”', to: 'g1', set: 'izmir_kal', guven: { nermin: +1 } },
        { t: '“Deniz’i ara. Haritayla birlikte ev sahibini telefonda ikna edin.”', to: 'g1', set: 'izmir_telefon', guven: { deniz: +1, toprak: +1 } }] },

    g1: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Toprak bileti göğüs cebine koyuyor: “Akşama dönerim. Altıda bir uçak var; sekize yetişirim. Martı beklerse.” Fötrünü biraz yamuk takıyor ve düzeltmiyor.', 'izmir_git'],
      [N, 'Toprak bileti katlayıp penceredeki makinenin altına koyuyor. “Bir mektup” diyor, “babam fotoğrafları teslim ederken müşterilere mektup yazardı. Ben bir ev sahibine yazacağım; babamın vitrini hakkında.”', 'izmir_kal'],
      [N, 'Toprak Deniz’i arayıp hoparlörü açıyor. Uykulu bir ses: “Ev sahibi mi? Hanın tapu kaydı bende. On dakika ver.” Toprak kapatıp sana bakıyor: “Bir haritacı ve bir fotoğrafçı. Kötü bir şaka gibi.”', 'izmir_telefon'],
      [N, 'Öğleden sonra teyzenin dairesi: avize yanık, perdeler açık, kulübün masası toplanmış. Yerinde bir yemek masası ve üstünde kartondan kocaman bir oturma planı.'],
      [N, 'Teyzen önlüklü, mutfaktan yarın için açılan kırk tepsi böreğin kokusu geliyor. Teyzen tören böreğini kimseye bırakmaz.'],
      ['nermin', 'Gel yavrum. Bir saat sonra kına yakar gibi börek açacağız. Ama önce masalar. Masalar böreği bekler, börek masaları beklemez.'],
      [N, 'Planda gazino var: yanlarında numaralarıyla otuz masa. Nikâh masasının yerinde bu sefer bir yüzük masası, yanında küçük bir kürsü ve bir mikrofon; teyzenin mikrofonu.'],
      [N, 'Planın kenarında teyzenin el yazısıyla küçük notlar var: “Teras kapısı kapalı tutulacak.” “Simit yasak.” “Martı görülürse ses yapılmayacak.” Son satırın altında: “Ya da yapılacak. Bakarız.”'],
      [N, 'Teyzenin telefonu açık: aile grubunda Martı Hesabı’nın “tören gecesi her şey yerine oturur” mesajı hâlâ en üstte. Teyzen ona bir kalp atmış. Kırk yılda ilk kez bir şeye kalp atıyor.'],
      [N, 'Fiyonklu defteri bir gece sen almıştın ve bugün öğlen teyzene geri getirdin. Teyzen defteri masanın üstüne koymuş, ama kurdeleye dokunmamış; fiyonk hâlâ duruyor.', 'defter_al'],
      [N, 'Defteri teyzenin kucağına geri koymuştun ve bugün defter masanın üstünde. Fiyonk hâlâ duruyor ama biraz gevşemiş; teyzen geceleri ona dokunmuş olmalı.', 'defter_geri'],
      [N, 'Fiyonkun ucunu birlikte tutmuştunuz ve bugün kurdele çözülmüş, masanın kenarında duruyor. Defter kapalı ama bağlı değil; teyzen bunu kimin çözdüğünü söylemiyor.', 'defter_ac2'],
      [N, 'Planın köşesinde senin yazınla başlıklar: “Masa düzeni. Yüzük. Mikrofon. Martı önlemi.” Teyzen “Martı önlemi”nin altını iki kez çizmiş.', 'organizator_ol'],
      [N, 'Teyzeni ikna edecektin ama iskele senden önce etti. Yine de kalemi sana uzatıyor: “Sen ikna ettin. Bırak öyle sanayım.”', 'teyze_ikna'],
      [N, 'Ezgi töreni kendisi kuracaktı ve planın köşesinde Ezgi’nin yuvarlak, süslü harfleri var. Teyzen o harflere, kendi harflerine bakıyor ve gözleri bir an parlıyor.', 'ezgi_kendi'],
      ['nermin', 'Herkes yerini buldu. Gelin ile damat yüzük masasında. Masa 7’de mimar ile Ceren, dişçi ile Melis. Şükran’ı Saadet Hanım’ın yanına koydum. Kırk yıllık bir şey var aralarında. Sen bilirsin artık.'],
      [N, 'Planın köşesinde numarasız küçük bir masa: teras kapısının dışında, iskele merdiveninin başında. Üstünde teyzenin yazısıyla “Martı” ve bir kare: simit.'],
      ['nermin', 'Ona da bir masa kurdum. Martıya. Kırk yıldır her düğünde bir yeri boş bıraktım, biri gelir diye. Bu sefer kimin geleceğini biliyorum. Simidini de koyacağım. Bir pazarlık masası.'],
      [N, 'Teyzen bunu söylerken plana bakıyor. Sen bir şey fark ediyorsun: Şükran ile Saadet, kırk yıllık bir şey. Teyzen söz verdiği bir şeyi söylemeden söylüyor olabilir mi?'],
      ['nermin', 'Bir tek senin yerin boş. Kırk yıl herkesi oturttum. Seni de oturttum. Masa 7’ye. Yanlış masaya. Bu sefer sen seç yavrum. Ben karışmam. Gerçekten.'],
      [N, 'Kartondan masaların arasında senin adının yazılı olduğu küçük bir kart var ve teyzen onu sana uzatıyor. Hangi masaya koyacaksın?']],
      ipucu: 'Teyzen ilk kez yerini sana bırakıyor. Kartı nereye koyarsan, tören gecesi orada oturacaksın; ve oradan herkes görünecek.',
      choices: [
        { t: 'Kartı Masa 7’ye koy: “Benim masam belli teyze.”', to: 'g1b', set: 'masa_yedi', guven: { nermin: +1 } },
        { t: 'Kartı yüzük masasının yanına, sağdıcın sandalyesinin yanına koy', to: 'g1b', set: 'masa_deniz', guven: { deniz: +1 } },
        { t: 'Kartı fotoğrafçının yerine, terasa açılan kapının yanına koy', to: 'g1b', set: 'masa_toprak', guven: { toprak: +1 } }] },

    g1b: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Kartı Masa 7’ye koyuyorsun. Teyzen başını sallıyor: “Kalp aranjmanını yine aynı çiçekçiden aldım; üçüncü kez. Çiçekçi artık bana indirim yapıyor.”', 'masa_yedi'],
      [N, 'Kartı sağdıcın sandalyesinin yanına koyuyorsun. Teyzen kartın yerine uzun uzun bakıp “Plan A” diyor, sanki defterinden bir satır okuyormuş gibi; kalemini almıyor.', 'masa_deniz'],
      [N, 'Kartı fotoğrafçının yerine, teras kapısının yanına koyuyorsun. Teyzen: “Plan B diye bir şey yoktur. Her plan A’dır.” Kartın yanına küçük bir yıldız çiziyor.', 'masa_toprak'],
      [N, 'Teyzen masadan kalkıp pencereye gidiyor. Pervazdaki vazoda papatya, gelincik ve bir dal lavantadan oluşan kır çiçekleri duruyor; gelinciklerin yaprakları dökülmüş, ama atmamış.'],
      [N, 'Pervazda kırmızı kadife küçük bir kese. Hilmi Bey’in tokası bunun içinde gelmişti. Şimdi içinde başka bir şey var. Teyzen bakmamak için bütün gücünü kullanıyor.'],
      [N, 'Kesenin ağzından altın, ince bir şeyin ucu görünüyor; bir yüzük mü, bir zincir mi, bir toka mı? Teyzen elini keseye koyup kapatıyor ve gülümsüyor.'],
      [N, 'Karşı apartmanın çatısında bir martı teyzene, teyzen de martıya bakıyor. Teyzen perdeyi kapatmıyor: “Yarın akşam. Hazır ol.” İki komutan arasında bir ültimatom.'],
      [N, 'Teyzen vazodaki çiçeklere bakıyor. “Yarın akşam bir soru soracakmış. Kafede herkese söylemiş. Bütün şehir biliyor, bir ben bilmiyormuşum.”', 'hilmi_toren'],
      [N, 'Hilmi Bey dün kapıya bir termos bırakmış. İçinde sade kahve ve bir not: “Yemek gelecek hafta. Soru ondan sonra.”', 'hilmi_yavas'],
      [N, 'Hilmi Bey o akşam kapıyı çalmış. Teyzen açmamış. Hilmi Bey bir saat beklemiş, sonra teyzen açmış. Ne konuştuklarını kimse bilmiyor. Vazo o geceden.', 'hilmi_simdi'],
      [N, 'Dairede şahit sandalyesini teyzene sen çekmiştin. Teyzen pencerenin önünde, o sandalyeyi hatırlıyor gibi, bir elini bir sandalyenin sırtına koyuyor.', 'sandalye_cek'],
      [N, 'Sıra numarası 12’ydi ve teyzen onu atmamış; vazonun yanında katlanmış duruyor. Kırk yıllık bir masa numarası, bir kâğıt parçasında yeniden.', 'sira_numara'],
      [N, 'Kalemi sen vermiştin ve teyzen formun ilk satırını o kalemle yazmıştı. Kalem, Hilmi Bey’in kalemi, şimdi defterin üstünde duruyor; teyzen geri vermemiş.', 'kalem_ver'],
      ['nermin', 'Kırk yıl herkese evet dedirttim yavrum. Evet de, evet de, evet de. Kimse bana sormadı. Rahmetli bile sormadı. Peçetesini çatalla tabağa tutturdum, o kadar. Soru olmadı aramızda.'],
      ['nermin', 'Şimdi biri soracak. Yarın akşam. Bütün şehrin önünde. Ben ne diyeceğim? Söyle bana. Ben herkese ne diyeceğini söylerdim. Şimdi sen söyle.'],
      [N, 'Teyzen bordo, kırk yıllık defterin kapağına dokunuyor. O defterde kendi sayfası var mı? Belki teyzen kendi sayfasını hiç yazmadı.'],
      [N, 'Mutfaktan gelen börek kokusu yanığa dönmek üzere ama teyzen fark etmiyor. Kırk yıl hiçbir böreği yakmamış bir kadın, bir soru yüzünden bir tepsiyi unutuyor.'],
      [N, 'Teyzen elinde vazodan çektiği, yaprakları dökülen bir gelincikle sana dönüyor. Kırk yıllık çöpçatan, bir gelinciğin önünde yeğeninden bir cevap bekliyor; ne diyeceksin?']],
      ipucu: 'Teyzenin cevabını sen veremezsin. Ama ona bir cümle verebilirsin; o cümleyi yarın akşam mikrofonun önüne kadar taşıyacak.',
      choices: [
        { t: '“Evet de teyze. Kırk yıl başkalarına dedirttin. Bir kere de sen de.”', to: 'g1c', set: 'nermin_evet', guven: { nermin: +1 } },
        { t: '“Bekle de. Bir kahve, bir yemek. Acele etme. Sen acele etmezsin.”', to: 'g1c', set: 'nermin_bekle', guven: { deniz: +1 } },
        { t: '“Ben söylemem teyze. Bu sefer cevap senin. Ben sadece sandalyeni çekerim.”', to: 'g1c', set: 'nermin_kendi', guven: { nermin: +1, toprak: +1 } }] },

    g1c: { set: 'apartman', on: ['ezgi', 'bora'], lines: [
      [N, 'Teyzen gelinciği vazoya geri koyup bir deneme gibi “Evet” diyor, sonra bir daha: “Evet.” Kırk yıldır kimsenin görmediği bir şekilde kızarıyor: “Peki. Ama önce o sorsun.”', 'nermin_evet'],
      [N, 'Teyzen gülüyor: “Bekle. Benim en kötü yaptığım şey; kırk yıldır her şeyi hemen yaptım.” Sonra vazodaki çiçekleri acele etmeden, tek tek düzeltiyor.', 'nermin_bekle'],
      [N, 'Teyzen sana uzun uzun bakıp “Sandalyemi çekersin” diye tekrarlıyor, “kırk yıl kimse çekmedi.” Gözleri doluyor ama gülüyor: “Tamam. Cevap benim. Bunu da ilk kez duyuyorum.”', 'nermin_kendi'],
      [N, 'Kapı çalınmadan açılıyor: Ezgi, arkasında kollarında iki askılı kılıfla Bora. Yarının kıyafetleri. Ezgi kendi anahtarıyla giriyor; kapı çalmamayı annesinden öğrenmiş.'],
      [N, 'Ezgi plana bakıyor; gözü yüzük masasını, sonra senin kartını buluyor. Bir şey demiyor ama bir kaşı bir milim kalkıyor.'],
      ['ezgi', 'Prova. Yarın bütün şehir bakacak. Bora yüzüğü takarken titrerse martı fark eder. Martılar titremeyi sever. Bir kere de doğru yapalım.'],
      [N, 'Bora takımı bir sandalyenin sırtına asıp cebinden katlanmış, terden yumuşamış bir kâğıt çıkarıyor; bir konuşma kartı. Kenarları bir ay önceki Deniz’in kartları gibi.'],
      ['bora', 'Bir şey söylemek istiyorum yarın. Yüzüğü takarken. Nikâhta bir şey söyleyemedim, martı yüzünden. Balayında söyleyemedim, güvercinler yüzünden. Yarın söyleyeceğim. Ama kâğıda yazınca hepsi tuhaf oluyor.'],
      [N, 'Kâğıdı sana uzatıyor: “Ezgi, sen benim pusulamsın” çizilmiş. “Ezgi, haritam sensin” çizilmiş. “Ezgi, bir parkta üç hafta güvercinlerle konuştum ve hepsine senden bahsettim.” Bu çizilmemiş.'],
      [N, 'Ezgi annesinin çaydanlığını ocağa koymak için mutfağa gidiyor ve Bora sesini alçaltıyor: “Güvercin cümlesi. Çok mu saçma? Deniz’e sordum, ‘haritaya koy’ dedi. Bu ne demek?”'],
      [N, 'Teyzen pencerenin önünde, sırtı size dönük; kırk yıldır her şeyi dinlediği gibi dinliyor. Ama bu sefer dönüp bir şey söylemiyor; damadının konuşmasını kızının yeğenine bırakıyor.'],
      [N, 'Mutfaktan çaydanlığın ilk ıslığı geliyor ve Ezgi birazdan dönecek. Kâğıt elinde; ne diyeceksin?']],
      ipucu: 'Bora’nın yarınki cümlesi bir yüzüğün içine yazılacak gibi. Ona nasıl yardım edersen, yarın gelinin yüzünde o görünecek.',
      choices: [
        { t: '“Güvercin cümlesini söyle. Yalnızca onu. Gerisini sil.”', to: 'g2', set: 'bora_guvercin', guven: { nermin: +1 } },
        { t: 'Kâğıdı katlayıp cebine koy: “Kartsız söyle. Deniz nişanda kartsız konuştu.”', to: 'g2', set: 'bora_kartsiz', guven: { deniz: +1 } },
        { t: '“Bunu Ezgi’ye şimdi söyle. Provada. Yarın martı varken değil.”', to: 'g2', set: 'bora_prova', guven: { toprak: +1 } }] },

    g2: { set: 'kafe', mood: 'gece', on: ['toprak', 'ceren', 'nermin'], lines: [
      [N, 'Bora bütün satırları çizip birini bırakıyor. Ezgi çayla dönünce kâğıdı arkasına saklıyor. Ezgi görüyor, bir şey demiyor.', 'bora_guvercin'],
      [N, 'Kâğıdı cebine koyuyorsun. Bora boş ellerine bakıyor. “Kartsız. Deniz yaptı, ben de yaparım.” Sonra: “Deniz’in kartları cebindeydi ama...” Gülüyor. Kâğıt sende kalıyor.', 'bora_kartsiz'],
      [N, 'Ezgi çayla dönüyor. Bora kalkıyor, ellerini ceplerine sokup çıkarıyor: “Ezgi. Bir parkta üç hafta güvercinlerle konuştum. Hepsine senden bahsettim.” Ezgi tepsiyi bırakıyor. Teyzen pencereden dönmüyor ama omuzları sarsılıyor.', 'bora_prova'],
      [N, 'Akşam sekizde sahil yolundaki kafe bu gece bir galeri: masalar kenara çekilmiş, hasır sandalyeler duvar diplerine dizilmiş. Duvarlarda Toprak’ın siyah beyaz, kenarları beyaz, çerçevesiz fotoğrafları var.'],
      [N, 'Üç yüz düğünün kenarları duvarlarda: bir gelinin annesinin elleri, bir damadın çözük bağcığı, masa altında uyuyan çocuk, bir sağdıcın cebinden düşen konuşma kartı, pastanın üstünde bir martı.'],
      [N, 'Bir fotoğrafın önünde duruyorsun: nişan sabahı, masaların arasında dizlerinin üstünde bir şey arayan Deniz. Teyzenin defterindeki fotoğrafın aynısı. Ama bu kare Toprak’ın, açısı başka. Demek o anı iki kişi çekmiş. Biri Toprak. Öbürü?'],
      [N, 'Yan duvarda kınadan bir kare: iskele, peçeteden bir kayık, karanlıkta suda küçük beyaz bir nokta. Altında: “Nereye gittiğini kimse bilmiyor.”'],
      [N, 'Kafe kalabalık, Masa 7 eksiksiz. Mimar bir fotoğrafın statiğini anlatıyor, dişçi Melis’le bir gelinin dişlerini puanlıyor. Ceren siyah elbiseyle, elinde listeyle her şeyi kontrol ediyor.'],
      [N, 'Dayı oğlu kanapeleri tek tek deniyor. Bebek artık yürüyor; düşe kalka fotoğraftan fotoğrafa gidip her birine el sallıyor.'],
      [N, 'Ezgi ile Bora kendi düğünlerinden bir karenin önünde duruyor: nikâh masası, teras kapısı, pervazda bir martı. Ezgi gülüyor; Bora gülmüyor, kendi yüzünün o andaki hâline bakıyor.'],
      [N, 'Deniz kendi karesinin önünde uzun uzun duruyor. Sonra Toprak’a başını sallıyor, Toprak da ona. Bir ay önce bu iki adam aynı odada duramazdı.'],
      [N, 'Teyzen kapıda: rugan çanta, topuz, ruj ve yakasında yeni bir şey, kuğu biçiminde küçük, gümüş bir broş. Kimin verdiğini kimse sormuyor; herkes biliyor.'],
      [N, 'Teyzenin bir adım arkasından, ne yanında ne uzağında, gri ceketi, beyaz bıyığı ve kravatıyla Hilmi Bey giriyor. Kapıda teyzenin paltosunu alıyor ve teyzen itiraz etmiyor.'],
      [N, 'Şükran Hanım bir köşede: yeşil elbise, inci zincir, koltuğunun altında yeşil defter. Yanında Saadet Hanım. İkisi bir düğün masası fotoğrafının önünde konuşmadan duruyor.'],
      [N, 'Ve kafenin giriş kapısının tam karşısındaki duvarın ortasında beyaz bir örtü, örtünün altında bir çerçeve ve altında bir etiket: “Otoportre.”'],
      [N, 'Toprak duvarın önünde; lacivert ceket, beyaz gömlek, başında fötr. Bu gece makinesi yok ve elleri ne yapacağını bilmiyor; bir cebine, bir öbürüne giriyor.'],
      [N, 'Gözleri kalabalıkta birini arıyor ve seni buluyor. Bir an başka yere bakıyor ama bakışı geri dönüyor. Arada bir makineyi indir ve kimin sana baktığına bak.'],
      [N, 'Ceren mikrofonu alıyor; bir kafede, bir sergide, kına gecesindeki mikrofon. Bunu biliyor ve elleri bir an duruyor; sonra konuşuyor.'],
      ['ceren', 'Bir ay önce bir gösteri hazırladım. Kötü bir gösteriydi. Bu gece bir sergi hazırladım. Fotoğrafçı kendini hiç çekmedi diyorlardı. Bu gece çekti. Ya da çekmedi. Örtüyü açınca göreceğiz.'],
      ['ceren', 'Örtüyü fotoğrafçı açmayacak. Fotoğrafçılar kendi fotoğraflarını açamaz. Biri açacak. Kim?'],
      [N, 'Ceren mikrofonu indirip sana bakıyor, Toprak da; bütün kafe sana dönüyor. Ne yapacaksın?']],
      ipucu: 'Bir örtüyü kaldırmak bir kareyi dünyaya vermektir. Kimin elinden açılırsa, o kare biraz da onun olacak.',
      choices: [
        { t: 'Duvara yürü, örtüyü kendin kaldır', to: 'g2b', set: 'perde_sen', guven: { toprak: +1 } },
        { t: 'Toprak’ın elini örtüye götür: “Bu sefer sen. Kaçma.”', to: 'g2b', set: 'perde_toprak', guven: { toprak: +1 } },
        { t: '“Ceren açsın. Bu sergiyi o kurdu.”', to: 'g2b', set: 'perde_ceren', guven: { nermin: +1, deniz: +1 }, toast: 'Ceren mikrofonu bıraktı. Elleri titredi.' }] },

    g2b: { set: 'kafe', mood: 'gece', on: ['toprak', 'saadet'], lines: [
      [N, 'Duvara yürüyüp örtünün ucunu tutuyorsun. Toprak bir adım geri çekiliyor, sonra kendini durdurup yanına geliyor; örtüyü çekiyorsun ve beyaz kumaş yere dökülüyor.', 'perde_sen'],
      [N, 'Toprak’ın elini tutup örtüye götürüyorsun; eli bir an direniyor, sonra kumaşı kavrıyor. “Kaçmıyorum” diyor kimseye duyurmadan ve örtüyü çekiyor; beyaz kumaş yere dökülüyor.', 'perde_toprak'],
      [N, 'Ceren mikrofonu bırakıp duvara yürüyor, örtünün ucunu tutup bir an Toprak’a bakıyor; Toprak başını sallıyor. Ceren örtüyü çekiyor, beyaz kumaş yere dökülüyor ve Ceren’in gözleri dolu.', 'perde_ceren'],
      [N, 'Çerçevede bir cam: karşı evin camı. İçinde, eşikte, elinde çerçeveyle bir adam: Toprak. Kendine değil, kendine bakan birine bakıyor.', 'oto_ayna'],
      [N, 'Çerçevede iki kişi: sabah ışığında, boş bir çerçevenin içinde omuz omuza Toprak ve sen. Toprak sana bakıyor, sen kameraya. Aynı anda değil ama aynı karede.', 'oto_sen'],
      [N, 'Çerçeve boş ve içinden kafenin duvarı görünüyor; alt kenarında, ahşabın üstünde kurşun kalemle “Toprak. Kadrajın arkası” yazıyor. Bir sessizlik oluyor, sonra mimar alkışlamaya başlıyor, sonra herkes.', 'oto_bos'],
      [N, 'Ceren fısıldıyor: çerçevenin içinden bakınca karşı duvar, Toprak’ın üç yüz düğünü görünüyor. “Bütün fotoğraflar onun otoportresi. Galerici anlayacak mı?”', 'oto_bos'],
      [N, 'Kafe alkışlıyor ve Toprak bir an kıpırdamıyor. Sonra fötrünü çıkarıyor; saçları dağınık. Fötrün astarındaki babasının öğüdünü herkese değil, sana gösteriyor.'],
      [N, 'İnce, kel, kibar galerici çerçevenin önünde uzun uzun duruyor. Ceren’e dönüyor: “Satıldı.” Ceren: “Neyi?” Galerici: “Hepsini.”'],
      [N, 'Toprak bunu duyuyor: Kemeraltı, vitrin, kırk yıllık gelin fotoğrafı. Bir an fötrü elinden düşecek gibi oluyor, tutuyor ve sana bakıyor; bir şey söyleyemiyor.'],
      [N, 'Kalabalık çerçeveye yaklaşıyor ve itişme kakışma başlıyor; biri birinin ayağına basıyor, bir kadın “Pardon” diyor. Mermerin üstüne tok bir sesle bir şey düşüyor.'],
      [N, 'Kalabalıkta teyzenin rugan çantası yanından geçiyor. Bir el çantaya bir şey bırakıyor ya da alıyor; göremiyorsun. Teyzen sana çok masum bir gülümseme atıyor.'],
      [N, 'Bir telefon: kapaklı, eski, kalın; mermerin üstünde açılmış, kapağı ve kamerası yukarı bakıyor. Saadet Hanım’ın telefonu. Saadet Hanım eğilmek için bir adım atıyor, ama kalabalık arada.'],
      [N, 'Telefon senin ayağının dibinde ve kapağın arkasındaki küçük kamera camında ışık garip bir şekilde kırılıyor. Camın üstünde şeffaf, parlak, köşeleri kalkmış bir şey var.'],
      [N, 'Telefonun yanına katlanmış bir peçete düşmüş: boynu kalkmamış, yarım bir kuğu. İskeledeki bankta kalan gibi. Çatıdaki gibi. Hep aynı elden mi?'],
      [N, 'Saadet Hanım kalabalığın arasından sana bakıyor. Boynundaki gözlük zinciri avizenin ışığını yakalıyor; metal. Yüzünde korku değil; çocuğu değil, kendisi yakalanmış bir annenin yüzü.']],
      ipucu: 'Yerde bir telefon var. Ona bakmak bir sırrı çözer; bakmamak bir sırrı korur. İkisi de sevgidir.',
      choices: [
        { t: 'Telefonu yerden al, kamerasına bak', to: 'g2c', set: 'tel_al', delil: 'bantli_lens' },
        { t: 'Telefonu bakmadan alıp Saadet Hanım’a uzat', to: 'g2c', set: 'tel_ver', guven: { deniz: +1 } },
        { t: 'Deniz’e seslen: “Annenin telefonu düştü.” Onun almasını bekle.', to: 'g2c', set: 'tel_deniz', delil: 'bantli_lens', guven: { deniz: +1 } }] },

    g2c: { set: 'kafe', mood: 'gece', on: ['sukran', 'saadet'], lines: [
      [N, 'Telefonu alıyorsun. Kameranın camı çatlak; ince, çapraz bir çatlak, sol üst köşeden başlıyor. Üstüne köşeleri kalkmış, sararmış bir bant yapıştırılmış.', 'tel_al'],
      [N, 'Saadet Hanım yanına gelip telefonu bir kuğuyu alır gibi nazikçe elinden alıyor ve kapağını kapatıyor. Bir şey söylemeden gözlüğünü takıp sana bakıyor, sonra çıkarıyor.', 'tel_al'],
      [N, 'Telefonu bakmadan alıp Saadet Hanım’a uzatıyorsun; Saadet Hanım alırken bir an elin elinde kalıyor. “Teşekkür ederim” diyor, “bakmadığın için.” Gülümsüyor; bakmadığını nereden biliyor?', 'tel_ver'],
      [N, 'Deniz gelip telefonu alıyor, bandı görüp duruyor. “Anne, bu ne zaman çatladı?” Saadet Hanım “Düğün sabahı” diyor. Hızlı söylüyor. Biraz fazla hızlı. Deniz telefonu geri veriyor; bir şey anlamıyor. Henüz.', 'tel_deniz'],
      [N, 'Şükran Hanım bütün bunları inci zinciri parmaklarının arasında izliyor. Sonra gözlerini kafenin ortasına, kalabalığın açtığı boşlukta el ele duran iki kişiye çeviriyor: Melis ve dişçi.'],
      [N, 'Melis dişçinin elini bırakmadan teyzesine bakıyor. Şükran Hanım bir an kıpırdamıyor, sonra kırk yıllık bir çöpçatanın yavaşlığıyla yeşil defterini kolunun altından alıyor.'],
      [N, 'Teyzen bunu kafenin öbür ucundan görüp bardağını bırakıyor. İki çöpçatan iki uçtan aynı çifte bakıyor. Bahis dans istiyordu; dans yok, ama el var.'],
      [N, 'Mimar Ceren’in kulağına bir şey fısıldıyor, Ceren gülüyor. Kimse kimseyi oturtmadı ama herkes kendi masasını bulmuş gibi.'],
      ['sukran', 'Yanlış masa. Kırk yıl doğru masaya oturttum. Yeğenim yanlış masaya oturdu. Nermin’in kuralı. Nermin kazandı. Yarın gece dansı bile beklemeye gerek yok.'],
      [N, 'Saadet Hanım Şükran Hanım’ın koluna dokunuyor. Kırk yıllık iki kuzen birbirine bakıyor. Saadet Hanım bir şey fısıldıyor. Şükran Hanım: “Yarın. Yarın sen söyle. Ben kırk yıl sustum.”'],
      [N, 'Melis teyzesine bir adım atıyor. Şükran Hanım elini yeğeninin yanağına kaldırıyor: “Doğru masa. Senin doğru masan.” Melis ağlıyor, dişçi peçete uzatıyor.'],
      [N, 'Şükran Hanım defteri teyzene değil, sana uzatıyor. “Bunu ona sen ver” diyor, “ben veremem. Kırk yıl bir kere bile yanına gitmedim; hep bir bankın üstünden izledim.”'],
      [N, 'Şükran Hanım hikâyenin sonunu bilip bilmediğini sorar gibi bakıyor: “Kuzenim. Masa 12’nin kızı. Bu gece burada.” Başka bir şey demiyor.', 'sukran_hikaye'],
      [N, 'Defterin ilk sayfasında iki genç kız; biri gür topuzlu, öbürünün elinde makine. Makineli kızın yüzü yarı dönük, bulanık. Ama boynunda ince, metal bir zincir parlıyor.'],
      [N, 'Ağır, kırk yıllık yeşil defter elinde. Kafenin öbür ucundan teyzen sana bakıyor; Saadet Hanım ile Şükran Hanım bir fotoğrafın önünde yan yana. Ne yapacaksın?']],
      ipucu: 'Bir rakibin defterini taşımak bir köprü kurmaktır. Onu nasıl taşırsan, iki çöpçatanın kırk yılı o köprüden geçecek.',
      choices: [
        { t: 'Defteri Şükran Hanım’a geri ver: “Bahis yoktu. Teyzem de öyle diyecek.”', to: 'g3', set: 'sukran_teselli', guven: { nermin: +1 } },
        { t: 'Şükran Hanım’ın koluna gir, onu teyzenin yanına götür', to: 'g3', set: 'sukran_dans', guven: { nermin: +2 } },
        { t: 'Defteri teyzene götür, iki defteri yan yana koy', to: 'g3', set: 'sukran_defter', guven: { nermin: +1, toprak: +1 } }] },

    g3: { set: 'kafe', mood: 'gece', on: ['toprak'], lines: [
      [N, 'Defteri geri veriyorsun. Şükran Hanım: “Bahis yoktu. Kırk yıldır olmayan bir bahsi kaybettim. Ne güzel.” Teyzeninkine çok benzeyen bir gülüşle gülüyor.', 'sukran_teselli'],
      [N, 'Şükran Hanım’ın koluna girip teyzene yürüyorsunuz; yirmi adım, adadaki yirmi adım. “Nermin.” “Şükran.” Başka bir şey söylemiyorlar. Teyzen elini uzatıyor.', 'sukran_dans'],
      [N, 'Yeşil defteri bordonun yanına koyuyorsun; kırk yıl önce tek defterdi. Teyzen yeşilin ilk sayfasını açıyor, parmağı iç içe iki el yazısının üstünde duruyor.', 'sukran_defter'],
      [N, 'Kalabalık dağılıyor. Teyzenin isteğiyle şampanya yerine ayran dağıtılıyor. Ezgi ile Bora bir fotoğrafın önünde öpüşüyor, dişçi alkışlıyor.'],
      [N, 'Saadet Hanım tek başına bir fotoğrafın önünde: bir düğün masası, kenarda peçete katlayan bir el. Elin kimin olduğu görünmüyor. Uzun uzun bakıyor.'],
      [N, 'Deniz annesine bir şey soruyor, duymuyorsun. Saadet Hanım oğlunun yanağına dokunuyor, ona bir kuğu veriyor. Deniz kuğuyu cebine koyuyor.'],
      [N, 'Toprak kafenin arka kapısında; dışarıda sahil yolu, karanlık ve deniz. Sana başıyla işaret ediyor ve çıkıyorsun; kapı arkanızdan kapanınca kafenin sesi bir anda kesiliyor.'],
      [N, 'Toprak’ın elinde küçük, siyah, plastik bir kutu var: bir film rulosu. Kutuyu iki parmağının arasında çeviriyor; bir fotoğrafçının en kıymetli şeyi, çekilmiş ama görülmemiş kareler.'],
      [N, 'Kutunun kapağında babasının yazısıyla bir tarih ve tek kelime: “Vitrin.” Etiketin yapışkanı kurumuş; Toprak başparmağıyla bastırıyor.'],
      ['toprak', 'Bu rulonun içinde bir kare var. Kemeraltı’nın vitrininden. Babamın son çektiği kare. Ben hiç banyo etmedim. Kimseyi çekti mi, kimi çekti, bilmiyorum. Yirmi yıldır cebimde.'],
      ['toprak', 'Yarın ne olacak bilmiyorum. Tören, martı, İzmir. Ama bu ruloyu birine vermek istiyorum. Banyo etsin ya da etmesin. Bir şey görsün ya da görmesin. Sana.'],
      [N, 'Sahil yolunda bir balıkçı martıya bir balık atıp kimseye “Alışırlar” diyor. Toprak gülüyor; bu şehirde herkes aynı cümleyi kuruyor.'],
      [N, 'Galerici hepsini satın aldı; stüdyo belki kurtuldu. Toprak bunu henüz söylemedi, belki kendisi de henüz inanmadı; ama elindeki rulo bir vedaya değil, bir başlangıca benziyor.'],
      [N, 'Fötrün kenarı rüzgârda kıpırdıyor ve Toprak bunu söylerken gözlerini kaçırmıyor. Babasının öğüdü: kadraja bak, ama kadrajda kalma. Toprak kadrajın dışında ve sana bakıyor.']],
      ipucu: 'Bir fotoğrafçının en eski rulosu bir sözdür. Onu almak, bırakmak ya da içinde ne olduğunu sormak; Toprak bunu bir cevap sayacak.',
      choices: [
        { t: 'Ruloyu al, avucunda kapat', to: 'g4', set: 'rulo_al', guven: { toprak: +1 } },
        { t: 'Ruloyu onun avucuna geri kapat: “Babanın karesi senin vitrinin.”', to: 'g4', set: 'rulo_birak', guven: { nermin: +1 } },
        { t: '“Birlikte banyo edelim mi? Yarından sonra.”', to: 'g4', set: 'rulo_sor', guven: { toprak: +1 } }] },

    g4: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Ruloyu alıyorsun; küçük, hafif, soğuk, ve avucunda kapatıyorsun. Toprak kapanmış avucuna bakıp “Tamam” diyor, başka bir şey demiyor; ama omuzları bir karış iniyor.', 'rulo_al'],
      [N, 'Ruloyu onun avucuna geri kapatıyorsun. Toprak avucuna bakıp gülümsüyor: “Babamın vitrini. Haklısın; oraya ait.” Ruloyu göğüs cebine, biletin yanına koyuyor.', 'rulo_birak'],
      [N, 'Toprak bir an susuyor. “Birlikte” diyor, “karanlık odada, kırmızı ışıkta, yarından sonra.” Ruloyu cebine koyup “Söz” diyor; bu kelimeyi Toprak’ın ağzından ilk kez duyuyorsun.', 'rulo_sor'],
      [N, 'Gece yarısına bir saat var ve sahil yolunda kafenin ışıkları arkanda kalıyor. İleride sönük gazino, çatısında baca ve bacanın ağzında rüzgârda kıpırdayan beyaz bir şey.'],
      [N, 'Avucuna bakıyorsun; kınadan hiçbir şey kalmamış. Bir ayda turuncu iz gitmiş, yerinde yalnızca avucunun kendi çizgileri var; bir harita gibi, kimin çizdiği belli değil.'],
      [N, 'Arkanda kafenin kapısı açılıp kapanıyor: kahkaha, bardak sesi, şarkı. Sonra dalga, rüzgâr, uzakta bir vapur. Yarın bu yolda bir tören olacak.'],
      [N, 'Deniz bir lambanın altında, yarının provası gibi bir lacivert takımla bekliyor; kravatı yok, kravatı martıda. Elinde bir kâğıt torba var ve seni görünce torbayı kaldırıyor.'],
      [N, 'Ayakkabıları yeni; ne ıslak ne gıcırdıyor. Çorapları yine yeşil. Bazı şeyler haritanın sabit noktası gibi: kuzey, deniz seviyesi, yeşil çorap.'],
      ['deniz', 'Simit. Son simitçiden aldım. İki tane. Biri senin. Yarın akşam cebinde yarım bir simit olsun. Martılar pazarlığa açıktır. Bir aydır bunu öğrendim.'],
      [N, 'Deniz’in cebinden annesinin verdiği kuğunun kenarı taşmış. Cebinde kuğu, elinde simit torbası, kulağında kalem. Bir aylık bir adam.'],
      ['deniz', 'Annem bu akşam tuhaftı. Bana bir kuğu verdi ve dedi ki, “Yarın bir şey söyleyeceğim oğlum. Kızma.” Annem bana hiçbir şey için kızma demedi. Hiç. Ne söyleyecek?'],
      [N, 'Deniz’in cebinde imzalı bir sözleşme var; bir yıl, Ege. Deniz cebine dokunuyor: “Tören bitince. Pazartesi.” Yine bir pazartesi; bu adamın hayatı pazartesilerle örülü.', 'imza_git'],
      [N, 'Deniz’in cebinde imza yok, çekmecede imzasız bir kâğıt var. “Kaptan başka birini bulmuş” diyor, “aslında Melis bulmuş; dişçinin kuzeni, o da haritacıymış. Bu şehirde herkes haritacı.”', 'imza_kal'],
      [N, 'Kaptan bir ay vermişti ve Deniz parmaklarıyla sayıyor: tören, sonra bir hafta, sonra gemi. “Bir ayın içine çok şey sığdı” diyor, “bir tane daha sığar mı?”', 'imza_sart'],
      [N, 'Sahil yolunda bir gece, bir lambanın altında onunla beceriksizce dans etmiştin. Deniz o lambayı gösteriyor: “Orası. Haritama koydum.”', 'sokak_dans'],
      [N, 'Deniz elini cebinden çıkarıp havada tutuyor, sonra yine cebine koyuyor: “Yarın. Yarın her şey yerine oturur. Bir bankta öyle yazıyordu.”', 'el_tut'],
      [N, 'Yüzük kutusu Deniz’in göğüs cebinde, alışkanlıkla dokunuyor. “Yarın Bora’ya vereceğim. Sonra Madde 4’ü almaya çatıya çıkacağım.”', 'yuzuk_deniz'],
      [N, 'Yüzükler sende, çekmecede bir çorabın içinde ve Deniz bunu hatırlatıyor: “Yarın getirmeyi unutma.” Sonra gülüyor: “Bunu ben söylüyorum. Ben; her şeyi unutan.”', 'yuzuk_sen'],
      [N, 'Yüzüklerin biri sende, biri Deniz’de. Deniz cebine dokunuyor: “Yarın ikisi bir araya gelecek. Bir aydır ayrı ayrı yaşadılar; bizim gibi.”', 'yuzuk_cebe'],
      [N, 'Deniz torbadaki iki sıcak simitten birini uzatıyor ve gazinonun çatısından bir martı sesi geliyor. Ne yapacaksın?']],
      ipucu: 'Yarın bir martıyla pazarlık edilecek. Cebindeki simit o pazarlığın ilk taksidi. Kimin cebinde olduğu yarın önemli olacak.',
      choices: [
        { t: 'Simidi al, ikiye böl, yarısını ona ver: “Yarın iki yarım lazım.”', to: 'g5', set: 'simit_bol', guven: { deniz: +1 } },
        { t: 'Simidi al, cebine koy: “Yarın martıya ben uzatırım.”', to: 'g5', set: 'simit_sakla', guven: { nermin: +1 } },
        { t: 'Simidi ona geri ver: “Sen sakla. Sen pazarlık et. Bu senin martın.”', to: 'g5', set: 'simit_ver', guven: { toprak: +1 } }] },

    g5: { set: 'sokak', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Simidi ikiye bölüyorsun, susamlar dökülüyor. Yarısını Deniz’e veriyorsun. Deniz yüzüklerin yanındaki cebe koyuyor: “İki yarım. Bir bütün etmez, ama bir pazarlık eder.”', 'simit_bol'],
      [N, 'Simidi cebine koyuyorsun ve Deniz bir aydır hep yarım bir simit taşıyan o cebe bakıyor: “Bir bütün simit. İlk kez. Martı şaşıracak.”', 'simit_sakla'],
      [N, 'Simidi geri veriyorsun. Deniz önce simide, sonra sana bakıyor: “Benim martım. Doğru; ilk günden benim martım.” Simidi bir sözleşmeymiş gibi göğüs cebine koyuyor.', 'simit_ver'],
      [N, 'Gece yarısı telefonun çalıyor: Ezgi, sesi ağlamakla gülmek arasında bir yerde.'],
      [N, 'Deniz ekranda Ezgi’nin adını görünce bir adım yaklaşıyor. Gece yarısı gelinin araması bir sağdıç için iyi bir şey değildir; bunu bir ay önce bir merdivende öğrenmişti.'],
      ['ezgi', 'Yüzükler yok. Bora’nın cebinde değil, Deniz’in cebinde değil, senin çekmecende değil. Hiçbir yerde. Yarın akşam tören. Yüzükler yok.'],
      [N, 'Ezgi’nin arkasından Bora: “Belki martı aldı!” Ezgi: “Martı çekmece açamaz Bora!” Bora: “Bu martı açar!” Sessizlik, sonra ikisi birden yorgun, sinirli, mutlu bir gülüşle gülüyor.'],
      [N, 'Deniz göğüs cebine bir, iki kez dokunuyor; sonra ceketini çıkarıp silkeliyor. Yarım simit ve bir peçete düşüyor, kutu düşmüyor; Deniz’in yüzü olmayan kravatının rengini alıyor.', 'yuzuk_deniz'],
      [N, 'Cebine dokunuyorsun; boş. Deniz de kendi cebine dokunuyor; boş. Bir aydır biri sende, biri onda duran yüzüklerin ikisi de yok ve birbirinize bakıyorsunuz.', 'yuzuk_cebe'],
      [N, 'Ezgi çekmeceye bakmış; çorabın içi boş. Deniz sana bir ay önceki bakışıyla bakıyor. Ama bu sefer kaybeden o değil. Biraz da keyifle fark ediyor.', 'yuzuk_sen'],
      ['ezgi', 'Yerlerinde bir şey var. Bir peçete. Katlanmış. Kuğu değil, kayık değil. Bir zarf gibi katlanmış. Üstünde annemin el yazısı.'],
      [N, 'Peçetenin bir köşesine menekşe parfümü sıkılmış. Ezgi bunu söylemiyor ama telefondan burnundan nefes çekişini duyuyorsun; kızının odasına kırk yıldır aynı kokuyla giren bir anne.'],
      [N, 'Ezgi okuyor; sesi bir an titriyor, sonra gülmeye dönüyor. Telefondan gelen gülüş gecenin içinde, sahil yolunda yankılanıyor.'],
      ['ezgi', '“Yüzükler bende. Merak etmeyin. Yarın akşam yerlerinde olacaklar. Kırk yıl önce de böyle yapmıştım. Ben karışmam. N.”'],
      [N, 'Kırk yıl önce de böyle yapmıştım. Masa 12, bir düğün. Teyzen o gece de bir şeyi bir yerden alıp bir yere koymuştu: bir kızı bir sandalyeye.'],
      [N, 'Deniz önce burnundan, sonra uzun uzun gülüyor. “Teyzen. Nişanda da yüzükleri o almıştı, kutuyu iskeleye o koymuştu. Martıyı hesaba katmamıştı.”'],
      [N, 'O anda gazinonun çatısında kanat sesi. Martı yuvasından havalanıp ay ışığında bir tur atıyor. Gagasında beyaz bir şey. Madde 4 mü, başka bir şey mi?'],
      [N, 'Saat on ikiyi bir geçe Deniz’in telefonu titriyor. Annesinden: “Uyu oğlum. Yarın uzun bir gün. Bir şey söyleyeceğim. Kızma.” Deniz ekrana bakıyor, anlamıyor.'],
      [N, 'Martı sahil yolunun üstünden geçip teyzenin apartmanının olduğu yöne, kırk yıllık bir çöpçatanın penceresine doğru süzülüyor. Teyzen bu sefer martıyı hesaba kattı mı?']],
      gelecek: 'Gelecek bölüm, sezon finali: Herkesin Bir Yeri. Bir gazino, bir mikrofon, bir martı, bir madde ve kırk yıllık bir fotoğraf. Herkesin bir yeri var; seninki neresi?' }
  }
};
