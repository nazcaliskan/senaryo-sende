import { N } from '../_ortak.js';

// Yirmi Bir Vuruş · Bölüm 7: "Kilitli Oda"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/GECE_KANON.md.
// On birinci gün. Feride annesinin anahtarıyla sarnıçtaki küçük kapıyı açar: 1971'in odası (demir karyola, küçük tezgâh, yarım halı,
// muşambaya sarılı defter). Leman'ın defteri: Necdet'in yedi gecesi, yirmi bir vuruşun başlangıcı, İsmail'in ekmeği, seneti saklayışı;
// son sayfa: "Asıl kâğıdı kızların sesinin çıktığı yere koydum. Zarfı bulan boş bulsun." Merdivendeki nişte yabancının kestiği boş zarf.
// Kerem'in telefonunda Tayfun'un ilk haftadan mesajı (kırmızı ringa). Kuzguncuk'ta mahallenin Sevim'i; bakkal: "Geçen ay bir mimar sordu".
// Feride ve Nermin kuzen olarak karşılaşır. "Kızların sesi" bilmecesi. Gece Kerem itiraf eder.
// Bitiş: Feride'nin evine girilmiş; annesinin kutuları dağıtılmış, L fotoğrafları yok, aynada mavi tebeşirle bir daire (`son: true`).
// Mekânlar: mahzen (sarnıç), yali, kuzguncuk (sokak), kuzguncuk_oda.
// Önceki bölümlerden okunan bayraklar: anahtar_aldi, anahtar_feridede, anahtar_kutuda, tepsi_sozu, saliha_feride, ismaili_sordu, kerem_arastir,
//   kerem_nobet, kerem_eve, tanik_cagirdi, adini_seslendi, kovaladi, tayfuna_defter, kereme_iz, kerem_disarida, keremi_gonderdi, feride_soyledi,
//   feride_bekledi, birlikte_aradi, l_hali_aldi, sevimi_sordu, hamdiye_sordu, carsi_feride, dokudu, nermin_kayik, feride_l, notu_nermine,
//   lemani_sordu, piyano_caldi, tel_buldu, deftere_bakti.
// Bu bölümün bayrakları (sonraki bölümler okur):
//   feride_once / nermin_once / sen_once         sarnıçtaki odaya ilk kim girdi
//   feride_okudu / sen_okudun / nermin_okudu     defteri kim okudu (delil leman_defteri düğümde)
//   kesigi_inceledi / izleri_aradi / feride_teselli   boş zarfın başında
//   kerem_yuzles / keremi_izledi / kereme_guven  Kerem'in telefonu (ilk ikisinde delil kerem_mesaji)
//   orhani_sordu7 / sevim_geldi / lavanta_aldi   Kuzguncuk'ta
//   kuzen_bulusma / feride_gizli / feride_sarildi    Feride defterin sonunda
//   piyano_tahmin / zil_tahmin / tezgah_tahmin   "kızların sesi" nerede
//   kerem_affedildi / kerem_soguk / kerem_gorev  Kerem'in itirafı
// Gizli sayaçlar: iz (sen_okudun, sevim_geldi, piyano_tahmin), sir (sen_once, kesigi_inceledi, izleri_aradi, orhani_sordu7).

export const bolum7 = { start: 'g1', nodes: {
  g1: { set: 'mahzen', bolum: 'Bölüm 7 · Kilitli Oda', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Bir kapının ardında elli beş yıllık bir oda var ve sen, sabahın altısında, o kapıyla arandaki bir kulaç suyun önünde duruyorsun.'],
    [N, 'Önce tepsi, çünkü Salih’e söz verdin: mercimek, ekmek, lokum ve kâğıda yazdığın hava, “Bulutlu. Lodos geliyor.” Nermin kâğıdı okuyup “Lodos” dedi, “Salih lodosu sevmez,” ve tepsiye dokunmadı.', 'tepsi_sozu'],
    [N, 'Sarnıcın kubbesi sabah da gece gibi karanlık. Fenerler suyun üstünde titriyor ve duvardaki üç kelime ışıkta beyaz, karanlıkta gri görünüyor.'],
    [N, 'Kerem kulübenin arkasından uzun, kalın, yosunlu eski bir iskele tahtası getirdi ve onu çökmüş taş yolun iki ucuna yatırıyorsunuz. Tahta suyun üstünde inliyor ama tutuyor.'],
    [N, 'Anahtar senin avucunda, yonca başı fenerin ışığında parlıyor. Yanındaki Feride anahtara değil, sana bakıyor.', 'anahtar_aldi'],
    [N, 'Anahtar Feride’nin boynunda. İpi çözüp avucuna alıyor ve parmakları anahtarın üstünde kapanıp açılıyor.', 'anahtar_feridede'],
    [N, 'Feride sabahın beşinde dikiş kutusunu sözlüklerin arkasından indirip anahtarı yumakların arasından çıkardı. Şimdi ipi bileğine dolamış, anahtar avucunda.', 'anahtar_kutuda'],
    [N, 'Nermin tahtanın başında duruyor ve bu kez yalınayak değil: ayağında Salih’in iki numara büyük eski lastik çizmeleri, hırkasının üstünde Feride’nin paltosu var.'],
    ['nermin', 'Halamın kapısı. Otuz yıl öbür yüzünde uyudum. Bir kere vurmadım. Bir kere sormadım. Kim olduğunu bilmediğim bir kızın kapısını çalmaktan korktum.'],
    ['feride', 'Annemin kapısı. Kırk yıl yan evde oturdu. Bir kere girmedi. Bir kere bana anlatmadı. Ben de hiç sormadım. Biz bu ailede soru sormayı bilmiyoruz galiba.'],
    [N, 'İkisi aynı anda susup aynı kapıya bakıyor; bir halanın ve bir annenin kapısı, aynı kapı. İki kuzen ve aralarında bir kulaç su.'],
    [N, 'Dehlizin ağzında Kerem telefonunun ışığını tutuyor ve bu sefer elleri titremiyor; dün gece buradaydı, gölgeyi gördü.', 'tanik_cagirdi'],
    [N, 'Dehlizin ağzında Kerem duruyor. Sabah aradığında hiçbir şey sormadan geldi; elinde fener, cebinde “uzun sürerse” diye getirdiği bir paket bisküvi var.', '!tanik_cagirdi'],
    [N, 'Telefonun titriyor. Kerem’in telefonundan, Salih’in büyük harfleriyle yazılmış gibi bir mesaj: “KİLİT ESKİDİR. ZORLAMA. ANAHTAR İKİ KERE DÖNER.” Kerem telefonunu Salih’e bırakmış.', 'kerem_nobet'],
    [N, 'Salih’e Feride’nin kim olduğunu söylemiştin ve bu sabah hastaneden Feride’ye bir mesaj gelmiş. Feride ekranı sana gösteriyor: “ANNENİN KAPISI. SEN AÇ. İSMAİL’İN OĞLU.”', 'saliha_feride'],
    [N, 'Salih sana yedi gece ızgaranın başında oturan bahçıvanı anlatmıştı. Bu sabah o adamın bir gece eğeyle kestiği menteşenin yerini görüyorsun; taşta hâlâ bir yara var.', 'ismaili_sordu'],
    [N, 'Tahta inliyor. Biri önce geçecek, biri kilidi açacak ve biri o odanın havasını ilk soluyacak.']],
    ipucu: 'Bu kapıyı açan, odanın ilk sesini duyacak. Annesinin, halasının ya da kimsenin olmayan bir odanın sesini.',
    choices: [
      { t: 'Anahtarı Feride’ye ver: “Annen sana bıraktı. Sen aç.”', to: 'g1a', set: 'feride_once', guven: { feride: +1 } },
      { t: 'Nermin’e yol ver: “Halan. Senin kapın da.”', to: 'g1a', set: 'nermin_once', guven: { salih: +1 } },
      { t: 'Önce sen geç. İçeride ne olduğunu kimse bilmiyor.', to: 'g1a', set: 'sen_once', guven: { sir: +1 } }] },

  g1a: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Feride kollarını bir çocuk gibi iki yana açıp tahtanın üstünde yürüyor. Sahanlıkta bir an durup anahtarı kilide sokuyor, ama anahtar dönmüyor.', 'feride_once'],
    [N, 'Anahtarı çıkarıp ucuna nefesini üflüyor; annesinden mi gördü, kendisi mi biliyor, kendisi de bilmiyor. Yeniden sokunca kilit iç çekiyor ve dönüyor.', 'feride_once'],
    [N, 'Nermin tahtaya basıyor, bir adım, iki; ayakları çizmelerin içinde kayıyor. Ortada durup önce kapkara suya, sonra harflere bakıyor ve yürümeye devam ediyor.', 'nermin_once'],
    [N, 'Sahanlıkta anahtarı Feride’den alıyor. Eski, pas tutmuş kilidi çevirirken bileğindeki kırmızı ip halkaya değiyor ve kilit ses çıkarmadan açılıyor.', 'nermin_once'],
    [N, 'Tahtanın üstünde yürürken ayağının altında su kıpırdıyor. Sahanlığa atlayıp fenerini kapıya, kilide, kapının dibine tutuyorsun.', 'sen_once'],
    [N, 'Kapının dibindeki tozda ne eski ne yeni bir ayak izi var; yabancı buraya gelememiş. Ama sahanlığın ucunda, suyun kıyısında, taşa yeni bir demir halka çakılmış; biri buraya halat bağlamayı planlamış.', 'sen_once'],
    [N, 'Kilidi sen açıyorsun, Feride arkanda, eli sırtında. Anahtar dönerken parmakları sırtında bir kez sıkılıyor.', 'sen_once'],
    [N, 'Demir kapı içeri açılıyor; bir çocuğun boyunda, alçak bir kapı bu ve eğilerek geçiyorsunuz.'],
    [N, 'İçeride hava kuru ve serin; lavanta değil, toz, kâğıt, eski yün ve çok hafif, çok eski bir sabun kokusu.'],
    [N, 'Oda küçük, taş duvarlı, alçak tavanlı. Köşede üstünde çürümüş bir şilte olan demir bir karyola, yanında da üstünde ağzı aşağı teneke bir maşrapa duran bir tabure var.'],
    [N, 'Öbür köşede Nermin’inkinin yarısı kadar küçük bir tezgâh ve üstünde yarım, koyu kırmızı bir halı duruyor. Ortasında bir merdiven başlamış, iki basamak; üçüncünün yeri boş, iplikler sarkıyor.'],
    [N, 'Duvarın dibindeki bir oyukta muşambaya sarılmış bir paket var. Feride eğilip alırken elleri titriyor ve kurumuş, çatlamış muşamba elinde kırılıyor.'],
    [N, 'İçinden mavi kapaklı bir okul defteri çıkıyor. Kapağında mürekkeple, yuvarlak, genç bir el yazısıyla yazıyor: Leman. 1971.']],
    next: 'g2' },

  g2: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], delil: 'leman_defteri', lines: [
    [N, 'Üçünüz karyolanın kenarına oturuyorsunuz; karyola iniyor, gıcırdıyor ama tutuyor. Fenerler taburenin üstünde, defter Feride’nin dizinde.'],
    [N, 'Sayfalar sararmış ama mürekkep yerinde. Her sayfanın başında bir tarih var: on dört kasımdan yirmi bire kadar yedi gün, yedi sayfa.'],
    [N, 'Bir de tarihsiz bir son sayfa var; mürekkebi başka, daha koyu, daha sonra yazılmış gibi.'],
    [N, 'Feride defteri açmıyor. Parmağını kapağın üstünde annesinin adında gezdiriyor: hiç duymadığı bir ad, annesinin el yazısıyla, Leman.'],
    ['feride', 'Annemin yazısı. Bu yuvarlak L. Benim karnemin her sayfasında bir dalga çizerdi, yanına da bir L. Ben sanırdım ki “Leyla” gibi bir şey. Bir şaka. Annem şaka yapmazdı.'],
    ['nermin', 'Halam. Bir defter tutmuş. Ben de tuttum. Otuz yıl. Bu ailede kızlar karanlıkta defter tutar galiba.'],
    [N, 'Nermin’in odasındaki raflar geliyor gözünün önüne: her yıl için bir defter, bir düğüm, bir gün. Bu mavi defter onların hepsinin ilki.', 'deftere_bakti'],
    [N, 'Karyolanın başındaki duvarda, dışarıdaki duvarın içerideki ikizi gibi yedi çentik daha var. Yanlarında kireçle değil, tırnakla kazınmış küçük bir çizim: içinde iki çöp adam olan bir kayık.'],
    [N, 'Nermin’le birlikte dokuduğun gecenin ağırlığını ellerin hâlâ hatırlıyor. Köşedeki küçük tezgâha bakınca parmakların kendiliğinden kıvrılıyor.', 'dokudu'],
    [N, 'Kubbenin altında bir damla düşüyor, tak, ve hepiniz irkiliyorsunuz. Sonra hepiniz aynı anda gülüyorsunuz ve gülüşünüz taş odada büyüyüp sönüyor; korkunun da bir sınırı varmış, bir damlaya bile irkilince bitiyor.']],
    ipucu: 'Bu defteri kimin sesiyle duyarsanız, o ses size eşlik edecek. Bir kızın sesi, bir yeğenin sesi ya da bir yabancının.',
    choices: [
      { t: '“Sen oku Feride.”', to: 'g2a', set: 'feride_okudu', guven: { feride: +1 } },
      { t: 'Defteri al, sen oku. Sesin titremesin.', to: 'g2a', set: 'sen_okudun', guven: { iz: +1 } },
      { t: '“Nermin okusun. O bu sesi tanır.”', to: 'g2a', set: 'nermin_okudu', guven: { salih: +1 } }] },

  g2a: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Feride ilk sayfayı açıp okumaya başlıyor ve daha ilk cümlede sesi annesinin sesine dönüyor. Bunu kendisi de duyuyor; durup yutkunuyor, yeniden başlıyor.', 'feride_okudu'],
    [N, 'Defteri alıyorsun ve sesin taş duvarlarda tuhaf geliyor; bir yabancının sesi bir kızın cümlelerini okuyor. Feride gözlerini kapatıyor, Nermin dizlerini karnına çekiyor.', 'sen_okudun'],
    [N, 'Nermin defteri alıp ince, kısık, biraz paslı sesiyle okumaya başlıyor; bir haftadır duyduğun ses. Halasının cümlelerini sanki kendisi yazmış gibi okuyor.', 'nermin_okudu'],
    [N, '“On dört kasım. Necdet abim kapağı kilitledi. Payını yaz, dedi. Yalının benim payımı ona bırakmamı istiyor. Annemin senedi yüzünden. Senet diyor ki ev kızlarındır. Abim de kız değil.”'],
    [N, '“On beş kasım. Tezgâhım burada. Geçen yaz serin diye indirtmiştim. Dokuyorum. Annem derdi ki her sıranın sonunda yirmi bir kez vur. Vuruyorum. İsmail yukarıda duysun diye. Duyuyor. Izgaradan ekmek attı.”'],
    [N, '“On altı kasım. Abim geldi. Kâğıt getirdi. İmzalamadım. Gitti. Yirmi bir vurdum. Abim yukarıda duydu mu? Duysun. Ben buradayım. Buradayım.”'],
    ['nermin', 'Buradayım. Ben de öyle derdim. Piyanoya. Babama. Halam da demiş. Elli beş yıl önce. Aynı kelime.'],
    [N, '“On sekiz kasım. Annemin senedi bende. Abim biliyor. O yüzden kilitledi. Bulursa yakacak. Bulmayacak. Bir yere koydum. Sarnıçta. Bir zarfa. Zarfı merdivenin nişine. Abim zarfı bulsun. Boş bulsun.”'],
    [N, '“Yirmi kasım. Üşüyorum. Duvara adımı yazdım. Kireçle. Biri bir gün okusun. Burada kaldım. Ölmedim. Kaldım. Bekledim. Bunu bilsinler.”'],
    [N, 'Burada kaldım, ölmedim; duvardaki üç kelimenin anlamı buymuş. Gece boyunca kubbenin altında iki anlama bölünen cümle, bir defterin sayfasında tek bir anlama iniyor.'],
    [N, '“Yirmi bir kasım. Yedinci gece. İsmail menteşeyi kesiyor. Sesini duyuyorum. Gidiyorum. Basamağa bir not bırakacağım. Kızlara basamağı öğretsin. Bu ev bir gün bir kızı daha kapatırsa, o kız bilsin: basmazsan gelmediğini söylersin, basarsan geldiğini.”'],
    [N, 'Sonra tarihsiz son sayfa geliyor. Mürekkep koyu, el yazısı daha olgun ve daha yavaş; biri yıllar sonra bu odaya bir kez daha gelip yazmış.'],
    [N, '“Asıl kâğıdı kızların sesinin çıktığı yere koydum. Zarfı bulan boş bulsun. Bu defteri bulan kızımsa: açma demiştim. Açtın. Aferin. L.”'],
    [N, 'Defter Feride’nin elinden kayıp dizine düşüyor ve son sayfada açık kalıyor: Aferin.']],
    next: 'g3' },

  g3: { set: 'mahzen', mood: 'gergin', on: ['feride', 'nermin'], delil: 'bos_zarf', lines: [
    [N, 'Nermin defteri Feride’nin dizinden alıp kapatıyor ve avucunu kapağın üstüne koyuyor. “Halam burada yedi gün kaldı” diyor, “ben otuz yıl. Kim daha cesurdu, bilmiyorum. O çıkmak için yazdı, ben kalmak için.”'],
    [N, 'Feride defteri göğsüne bastırıp kalkıyor ve karyola rahatlamış gibi gıcırdıyor. Odadan son çıkan sensin; kapıyı kapatmadan önce yarım halıya, iki basamaklı merdivene bir daha bakıyorsun. Üçüncü basamağa hiç dokunulmamış.'],
    [N, 'Tahtanın üstünden geri, sarnıcın merdivenine dönüyorsunuz. Yabancının söktüğü parmaklık yerde yatıyor ve merdivenin yarısında, duvarda bir niş var.'],
    [N, 'Taşa oyulmuş, bir kitap büyüklüğündeki nişin önü bir zamanlar bir taşla kapatılmış. Taş şimdi yerde, kırık; harcı keskiyle kazınmış ve nişin ağzında taze beyaz toz var.'],
    [N, 'Nişin içinde kalın, eski, sararmış, kırmızı mumla mühürlenmiş bir zarf duruyor. Mühür yerinde, ama zarfın ağzı mührün hemen yanından bir bıçakla kesilmiş.'],
    [N, 'Kesik düz, temiz ve yeni; kâğıdın lifleri kenarda beyaz. Elli beş yıllık bir kâğıdın kesiği bu kadar beyaz olmaz.'],
    [N, 'Zarfı açıyorsun ve içi bomboş, yalnızca kesenin elinden düşmüş biraz harç tozu var.'],
    [N, 'Zarfı bulan boş bulsun, demişti Leman. Elli beş yıl sonra bir yabancı bu zarfı bulmuş ve boş bulmuş; Necdet için kurulan tuzak, Necdet’in oğlunun adamına işlemiş.'],
    ['nermin', 'Halam. Elli beş yıl önce bugünü düşünmüş. Bir yabancının elinin bu zarfa uzanacağını. Ve ona boş bir zarf bırakmış.'],
    ['feride', 'Annem böyleydi. Bir şeyi saklarken yanına bir şey daha saklardı. Bir hediyeyi bulursun, altında asıl hediye. Doğum günlerimde hep öyle yapardı. Ben de hep ilkini bulup sevinirdim.'],
    [N, 'Feride gülerken ağlıyor, ikisi aynı anda; yüzü ikisini birden taşıyamıyor ve elleriyle yüzünü kapatıyor.'],
    [N, 'Dün gece dehlizde kovaladığın gölge, çamurda kalan balık kılçığı iz. Bu zarfı kesen el, o gece keskiyi tutan elle aynı olmalı.', 'kovaladi'],
    [N, '“Orhan Bey?” dediğinde dönen baş geliyor aklına; bu nişin önünde duran, bu zarfı kesen ve adını duyunca dönen.', 'adini_seslendi']],
    ipucu: 'Boş bir zarf bile bir şey söyler. Kesiğine bakarsan elin kimin olduğunu, yere bakarsan nereden geldiğini görürsün. Ya da önce Feride’ye bakarsın.',
    choices: [
      { t: 'Kesiğe yakından bak. Ne ile, nasıl kesilmiş?', to: 'g3a', set: 'kesigi_inceledi', guven: { sir: +1 } },
      { t: 'Merdivenin tozunda iz ara.', to: 'g3a', set: 'izleri_aradi', guven: { sir: +1 } },
      { t: 'Zarfı bırak. Feride’ye sarıl.', to: 'g3a', set: 'feride_teselli', guven: { feride: +1 } }] },

  g3a: { set: 'mahzen', mood: 'gergin', on: ['feride', 'nermin'], lines: [
    [N, 'Feneri zarfın kenarına tutuyorsun. Kesik düz ama tek hamlede değil, iki hamlede: önce kısa bir delik, sonra uzun bir çekiş. Bıçak değil bu, mimarların, çizimcilerin kâğıt kestiği ince uçlu bir maket bıçağı.', 'kesigi_inceledi'],
    [N, 'Kesiğin bir yerinde kâğıt hafifçe mavimsi; tozlu, mavi bir parmak oraya basmış.', 'kesigi_inceledi'],
    [N, 'Merdivenin basamaklarındaki harç tozunda büyük, kaymaz tabanlı, balık kılçığı izler var. Biri basamakları tek tek inmiş, nişin önünde ağırlığını sağ ayağına verip durmuş, sonra çıkmış.', 'izleri_aradi'],
    [N, 'İzlerden birinde, ökçenin hemen önünde, tabanda küçük bir çentik var; bir çiviye mi basmış, bir taşa mı. Bu çentiği bir ayakkabının altında görürsen tanırsın.', 'izleri_aradi'],
    [N, 'Zarfı nişin kenarına bırakıp Feride’ye dönüyorsun ve kollarını açmana gerek kalmadan kendini o kolların arasına bırakıyor.', 'feride_teselli'],
    [N, 'Sarnıcın kubbesinin altında, bir kulaç suyun kıyısında öyle duruyorsunuz. Feride’nin omuzları önce sarsılıyor, sonra yavaşlıyor, sonra duruyor; Nermin kibarlıktan başka yere bakıyor.', 'feride_teselli'],
    ['feride', 'Sağ ol. Yani... sağ ol. Bunu bir haftadır söylemek istiyorum zaten. Bugün bahanem oldu.', 'feride_teselli'],
    [N, 'Hep birlikte merdiveni çıkarken bir cümle kafanda dönüp duruyor: kızların sesinin çıktığı yer. Bu evde kızların sesi nereden çıkar? Bir zilden, bir tezgâhtan, bir piyanodan.'],
    [N, 'Nermin dehlizin ağzında, elinde zarf, parmağıyla mührü okşuyor. Mumun üstünde bir harf kabartması var: S. Saadet.'],
    ['nermin', 'Babaannemin annesinin mührü. Bu zarfı halam ondan almış. Ben bu mührü bir kere gördüm. Piyanonun kapağının içinde, küçük bir pirinç levhada. S.H. Bin dokuz yüz elli bir.', 'piyano_caldi'],
    ['nermin', 'Babaannemin annesinin mührü. Bu zarfı halam ondan almış. Bu harfi bir yerde daha gördüm. Çocukken. Hatırlamıyorum nerede. Sesli bir yerde.', '!piyano_caldi']],
    next: 'g4' },

  g4: { set: 'yali', bolum: 'Sabah', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Sarnıçtan çıktığınızda güneş doğmuş. Nermin gölgenin sınırında durup sizi yolcu etti; elinde mavi defterin kopmuş bir sayfası var, okumak için değil, tutmak için.'],
    [N, 'Kayıkla hastaneyi denizden görmüştünüz. Nermin bu sabah giderken dönüp “Bu gece yine çıkalım mı?” dedi ve kendi sorusuna şaşırdı; otuz yılda bir kere bile “yine” dememişti.', 'nermin_kayik'],
    [N, 'Mutfakta Kerem kahve yapıyor. Cezveyi iki kez taşırmış ve ocağın üstü kahverengi, ama üçüncüde başarmış; yüzünde bir fatihin zaferi var.'],
    ['kerem', 'Türk kahvesi. Annemden öğrendim. Yani annem anlattı, ben öğrenmedim. Ama bugün öğrendim. Sarnıçtan çıkanlara kahve. Bir gelenek başlatıyorum.'],
    [N, 'Fincanları masaya koyuyor. Telefonu masada, ekranı yukarı bakıyor; bir mesaj gelip ekran yanıyor, ama Kerem cezveyle uğraştığı için görmüyor.'],
    [N, 'Ekrandaki bildirimin göndereni Tayfun Bey ve mesajın ilk satırı görünüyor: “Dünkü gibi, gelişmeleri bana bildir...” Gerisi kesik.'],
    [N, 'Ekran kararıyor. Kerem fincanları doldurup telefonu bakmadan cebine koyuyor ve gülümseyerek sana dönüyor.'],
    ['kerem', 'Zeynep’i aradım dün gece. Teras için. Bugün öğleden sonra bakacak. Yarın büroya gidebiliriz. Bir şey bulursa yani. Bulacak. Zeynep her şeyi bulur. Okulda kaybettiğim silgileri bile bulurdu.', 'kerem_arastir'],
    ['kerem', 'Salih Usta dün gece bana bir şey söyledi. Hastanede. “Sen de kapı tutarsın, ama ışıkla” dedi. Ne demek bilmiyorum. Ama sabaha kadar düşündüm.', 'kerem_nobet'],
    ['kerem', 'Dün beni eve gönderdin. Gittim. Uyuyamadım. Telefonum sabaha kadar çaldı. Açmadım. Sonra kendime kızdım, açmadığım için mi, açmadığım için mi, bilmiyorum.', 'kerem_eve'],
    [N, 'Dünkü gibi, gelişmeleri bana bildir. Tek bir mesaj, bir haftalık bir hikâyenin altına bambaşka bir hikâye yazıyor.'],
    [N, 'Kerem kahvesini içiyor ve fincanı tabağına bırakırken eli hafifçe titriyor. Kimse bir şey demiyor; bir şey diyecek olan sensin.']],
    ipucu: 'Kerem’in telefonunda bir mesaj var. Sorarsan bir kavga, bakarsan bir kanıt, bakmazsan bir güven kazanırsın. Hepsinin bir bedeli var.',
    choices: [
      { t: 'Doğrudan sor: “Tayfun’a ne bildiriyorsun, Kerem?”', to: 'g4a', set: 'kerem_yuzles', delil: 'kerem_mesaji', guven: { kerem: -1 } },
      { t: 'Bir şey deme. Kerem lavaboya dönünce telefonu çevir, mesajı oku.', to: 'g4a', set: 'keremi_izledi', delil: 'kerem_mesaji' },
      { t: 'Görmezden gel. Kahveni iç: “Güzel olmuş.”', to: 'g4a', set: 'kereme_guven', guven: { kerem: +1 } }] },

  g4a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Kerem’in yüzü önce bembeyaz, sonra kıpkırmızı, sonra yine beyaz oluyor. Fincanı bırakıp telefonu çıkarıyor ve titreyen eliyle ekranı sana çeviriyor.', 'kerem_yuzles'],
    [N, 'İlk haftadan bir mesaj var ve altında başkaları. Tayfun: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.” Bugünkü: “Dünkü gibi, gelişmeleri bana bildir. Komisyonun güvende.”', 'kerem_yuzles'],
    ['kerem', 'Ben... ilk hafta. Tayfun Bey “Evde hak iddia edecek biri var mı” diye sordu. Ben de bekçi her sabah tepsi indiriyor dedim. Bir kutu var dedim. Ne bileyim! Kedi sanıyordum! Kedi!', 'kerem_yuzles'],
    ['kerem', 'Sonra hiçbir şey söylemedim. Yemin ederim. Bu hafta tek kelime. Ama sen bana öyle bakıyorsun ki... Haklısın. Haklısın öyle bakmakta.', 'kerem_yuzles'],
    [N, 'Kerem lavaboya dönüp cezveyi yıkarken telefonunu çeviriyorsun ve ekran kilitli değil. İlk haftadan bir mesaj: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.”', 'keremi_izledi'],
    [N, 'Altında Kerem’in tek bir cevabı bile yok. Tayfun dört kez yazmış, Kerem bir kez bile cevap vermemiş; bu sabahki “Komisyonun güvende. Bana bildir.” de cevapsız.', 'keremi_izledi'],
    [N, 'Telefonu yerine bırakıyorsun. Kerem döndüğünde bir şey fark etmiyor, ya da fark edip etmemiş gibi yapıyor; bu evde herkes o işi iyi öğrendi.', 'keremi_izledi'],
    [N, 'Kahveni içip güzel olmuş diyorsun ve Kerem’in yüzü aydınlanıyor. Bir şey diyecekken vazgeçip elini cebindeki telefonun üstünde tutuyor, sanki onun sesini kendi avucunda boğmak istiyor.', 'kereme_guven'],
    ['kerem', 'Bir gün sana bir şey anlatacağım. Bugün değil. Bugün kahve güzel olmuş, bırak öyle kalsın.', 'kereme_guven'],
    [N, 'İlk sabah arabada Kerem’e yabancının izini anlatmıştın ve o gün telefonu titremişti. Ertesi gün Tayfun hastanede “gece bile” demişti; bir çizgi bir çizgiye değiyor.', 'kereme_iz'],
    [N, 'Feride elinde, göğsüne bastırdığı mavi defterle kapıda beliriyor. Önce Kerem’e, sonra sana bakıyor, havadaki bir şeyi koklar gibi, ama bir şey sormuyor.'],
    ['feride', 'Mahalleye çıkacağım. Annemi bilen yaşlılar var. Sevim’i. Şimdi Leman’ı. Benimle gelir misin?']],
    next: 'g5' },

  g5: { set: 'kuzguncuk', bolum: 'Kuzguncuk', mood: 'kuzguncuk', on: ['feride'], lines: [
    [N, 'Kuzguncuk’un yokuşları öğle güneşinde: ahşap evler, cumbalar, pencerelerde sardunyalar, bir kapı eşiğinde uyuyan bir kedi, bir çatı oluğunda bir martı. Bir haftadır yalının duvarları arasında yaşayan biri için her şey fazla parlak.'],
    [N, 'Feride önde yürüyor ve her köşede biri ona selam veriyor: “Feride kızım.” “Annenin kızı.” Bu sabah bu cümleler bambaşka çınlıyor.'],
    [N, 'Bir kapının önünde biri kucağında kediyle iki yaşlı kadın oturuyor ve Feride’yi görünce susuyorlar. Biri öbürüne “Sevim’in kızı” diye fısıldıyor; elli yıldır bu kapının önünde oturan iki kadın, elli yıldır bir şeyi fısıldıyor olabilir mi?'],
    [N, 'Bakkal Hayri yetmişlik, gözlüklü ve tezgâhın arkasında bir radyo çalıyor. Feride’yi görünce radyoyu kısıyor.'],
    [N, 'Hayri Amca Sevim Hanım’ı anlatıyor: seksen yılında Rıza’yla gelmişler, Rıza Çengelköy’ün en iyi balıkçısıymış. Sevim Hanım yalının önünden hiç geçmez, yokuşun öbür tarafından dolanırmış; herkes bir küslük sanırmış.'],
    [N, 'Her on dört kasımda Hayri’den bir demet lavanta alırmış ve Hayri kasımda lavantayı her yıl onun için Kapalıçarşı’dan getirtirmiş. Kime diye sorunca Sevim Hanım gülümser, “Kendime” dermiş.'],
    [N, 'Sonra bir gün yalının bahçesinde, gülün dibinde bir demet lavanta görmüşler. Kimse bırakmadı, rüzgâr getirdi, demişler; mahallenin rüzgârı da pek terbiyeliymiş.'],
    [N, 'Hayri gözlüğünü çıkarıp siliyor ve Feride’ye bakarak bir şeyi söyleyip söylememeyi tartıyor.'],
    [N, 'Geçen ay biri Sevim Hanım’ın evini sormuş: kırklarında, güneşten yanmış, kulağında kalem, eski evlerin rölevesini çıkaran bir mimar. Evin kaç odası, bodrumu var mı diye sormuş; Hayri söylememiş ama adam evin önünde yarım saat durup bir deftere çizmiş.'],
    [N, 'Hamdi Usta da aynı adamı anlatmıştı: kulağında kalem, mavi lekeli kart, bir ay önce. İki ayrı kapıda aynı soru.', 'hamdiye_sordu'],
    [N, 'Hamdi Usta Sevim Hanım’ın bileğindeki kurdeleyi anlatmıştı ve Hayri de anlatıyor: bileğinde hep kırmızı bir kurdele. Bir kere bir çocuk sormuş, “Bir kapı kapandı üstüme” demiş.', 'sevimi_sordu']],
    ipucu: 'Mahallenin belleği bir dükkânın tezgâhında duruyor. Hayri’ye ne sorarsan, o bellekten o parça kopacak.',
    choices: [
      { t: '“O mimar başka ne sordu? Ne zaman, kaç kez geldi?”', to: 'g5a', set: 'orhani_sordu7', guven: { sir: +1 } },
      { t: '“Sevim Hanım ilk geldiğinde nasıldı? Kimdi, nereden?”', to: 'g5a', set: 'sevim_geldi', guven: { iz: +1 } },
      { t: '“Bir demet lavanta var mı, Hayri Amca? On dört kasım yaklaşıyor.”', to: 'g5a', set: 'lavanta_aldi', guven: { feride: +1 } }] },

  g5a: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride'], lines: [
    [N, 'Hayri tezgâhın altından veresiye defterini çıkarıyor. Mimar borç bırakmış ve sayfada kendi el yazısıyla O. Tekin yazıyor: bir sigara paketi, bir şişe su; bir ay önce, iki hafta önce, bir de geçen hafta.', 'orhani_sordu7'],
    [N, 'Üç kez gelmiş ve ikincisinde Feride’nin kapısının önünde kilide eğildiğini Hayri görmüş. Sorunca adam “Kapı tokmakları çok güzel, fotoğraf çekiyorum” demiş.', 'orhani_sordu7'],
    [N, 'Hayri gülümsüyor: seksen yılı, bir kayıkla gelmişler, Rıza kürekte, Sevim pruvada, saçları bir oğlan çocuğu gibi kısacık. Bir yıl kimseyle konuşmamış, sonra bir gün dükkâna girip “Bir demet lavanta” demiş; ilk cümlesi bu.', 'sevim_geldi'],
    [N, 'Bir de nüfusu yokmuş. Rıza muhtara bir şeyler anlatmış ve geç tescil yaptırmışlar; on yedi yaşında ilk kez kayda geçen bir kadın. Muhtar gülüp “Denizden çıkmış gibi” demiş.', 'sevim_geldi'],
    [N, 'Hayri arka odadan kurutulmuş, mor, sicimle bağlı bir demet lavanta getiriyor ve para almadan Feride’ye uzatıyor.', 'lavanta_aldi'],
    [N, 'Feride demeti burnuna götürüp gözlerini kapatıyor ve uzun süre öyle kalıyor. Hayri de sen de konuşmuyorsunuz; radyo kısık sesle bir türkü çalıyor.', 'lavanta_aldi'],
    ['feride', 'Bu yıl ben bırakacağım. Gülün dibine. Annem kırk yıl bıraktı. Kime bıraktığını bilmeden ben de bırakacağım. Yoo, biliyorum artık. Kendine. Halama. Bilmiyorum.', 'lavanta_aldi'],
    [N, 'Dükkândan çıkıyorsunuz. Feride yokuşun başında durup yalıya, bahçenin dibindeki kuru havuza bakıyor.'],
    ['feride', 'Annem kırk yıl yokuşun öbür tarafından dolandı. Bu kapının önünden geçmemek için. Şimdi ben her gün bu kapıdan giriyorum. Garip değil mi? Ben onun hiç yürümediği yolu yürüyorum.'],
    [N, 'Elini sıkıca tutuyor ve yokuşu birlikte inerken bir kez bile bırakmıyor.']],
    next: 'g5b' },

  g5b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride', 'orhan'], lines: [
    [N, 'Yokuşun dibinde, çeşmenin yanında, arka camında yelken çıkartması olan beyaz araba kapısı açık duruyor. Orhan bir ayağını çeşmenin taşına koymuş, telefonuyla bir kapı tokmağının fotoğrafını çekiyor.'],
    [N, 'Sizi görünce telefonu indirip o geniş, beyaz, otel lobisi gülümsemesini takınıyor. Ama bu sefer gülümseme bir an geç geliyor ve bir saniyeliğine yüzü çıplak kalıyor.'],
    ['orhan', 'Komşu! Bekçi! Ne güzel tesadüf. Kuzguncuk’un tokmakları, bakın. Her kapının bir eli var. Bir arşiv yapıyorum. Eski evlerin elleri.'],
    [N, 'Bugün yine kahverengi deri ayakkabılar ve paçalarında yine çamur var. Ama bu çamur Kuzguncuk’un yokuşunun değil; gri, harç tozuyla karışık.'],
    ['orhan', 'Salih Usta nasıl? Çok üzüldüm. Gerçekten. Ben o kompresörü... Neyse. Tayfun Bey’in talimatı. Ben yalnızca ölçerim. Ölçü yalan söylemez.'],
    [N, 'Feride’nin, senin elinin içindeki eli kaskatı. Orhan’a değil, arabasının aralık bagajına bakıyor: içinde rulolar, bir lazer ölçer ve katlanmış lacivert bir yağmurluk var.'],
    [N, 'Bakkal Hayri’nin veresiye defteri geliyor aklına: O. Tekin, üç kez, bir sigara, bir şişe su ve Feride’nin kilidine eğilen bir adam.', 'orhani_sordu7'],
    [N, 'Merdivenin tozundaki izi, ökçenin hemen önündeki o küçük çentiği hatırlıyorsun. Bu çentiği bir ayakkabının altında görürsen tanırsın.', 'izleri_aradi']],
    ipucu: 'Orhan karşında, gülümsüyor. Ayaklarına bakarsan bir iz, ona bildiğini söylersen bir yüz, Feride’yi çekip götürürsen bir sessizlik kazanırsın.',
    choices: [
      { t: 'Çeşmenin basamağına çıkarken ayakkabısının tabanına bak.', to: 'g5c', set: 'tabani_gordu', guven: { sir: +1 } },
      { t: '“Hayri Amca sizi anlattı. Feride’nin kilidini de fotoğraflamışsınız.”', to: 'g5c', set: 'orhana_hayri' },
      { t: 'Bir şey deme. Feride’yi kolundan tut, yürü.', to: 'g5c', set: 'feride_cekildi', guven: { feride: +1 } }] },

  g5c: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride', 'orhan'], lines: [
    [N, 'Orhan ayağını çeşmenin taşından indirirken tabanı bir an sana dönüyor: deri, kauçuk taban, ama balık kılçığı değil, düz. Bunlar gündüz ayakkabıları.', 'tabani_gordu'],
    [N, 'Ama sol ökçeye sıkışmış, kurumuş mavi bir tebeşir kırıntısı var. Orhan fark etmeden ayağını yere sürtünce kırıntı kaldırıma düşüyor ve sen Feride’nin bağcığını bağlar gibi eğilip onu alıyorsun.', 'tabani_gordu'],
    [N, 'Orhan’ın gülümsemesi bir saniye yüzünde donuyor, sonra genişliyor; fazla genişliyor.', 'orhana_hayri'],
    ['orhan', 'Hayri Amca! Ne tatlı adam. Evet, tokmak. Feride Hanım’ın tokmağı bir aslan başı. Çok nadir. Fotoğrafını almadan geçemedim. Kilit mi? Kilide bakmadım. Tokmak kilidin üstünde ya.', 'orhana_hayri'],
    [N, 'Orhan aceleyle arabasına biniyor ve bagajı kapatmayı unutuyor. Yokuşu tırmanırken bagaj kapağı her tümsekte açılıp kapanıyor ve lacivert yağmurluğun kolu dışarı sarkıyor.', 'orhana_hayri'],
    [N, 'Feride’nin kolunu tutup yürüyorsun. Orhan arkanızdan bir şey söylüyor ama duymamaya karar veriyorsunuz. Feride yokuşun yarısında, dönüp bakmadan “Gitti mi?” diye soruyor; gitmedi, arabasının yanında durmuş, sizi izliyor.', 'feride_cekildi'],
    ['feride', 'Bir adamın arkamdan bakışını sırtımda hissetmeyi otuz yıldır bilirim. Pencereden yalıya bakarken hep sırtımda biri vardı sanırdım. Meğer annem. Bu başka. Bu soğuk.', 'feride_cekildi'],
    [N, 'Yokuşun başında Feride’nin evi. Kapının ortasında ağzında halka olan aslan başlı bir tokmak ve altındaki kilidin pirincinde ince, taze bir çizik var. Feride görmüyor, sen görüyorsun.']],
    next: 'g6' },

  g6: { set: 'kuzguncuk_oda', bolum: 'Öğleden sonra', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride’nin evinde mavi defter, N düğümlü ve L düğümlü iki halının yanında, masanın üstünde duruyor: iki merdiven, iki beyaz basamak ve bir defter.', 'l_hali_aldi'],
    [N, 'Feride’nin evinde mavi defter, N düğümlü halının yanında, masanın üstünde duruyor: merdiven, beyaz basamak ve bir defter.', '!l_hali_aldi'],
    [N, 'Feride defterin son sayfasını bir kez daha açıp parmağını o kelimenin üstünde tutuyor: Aferin.'],
    [N, 'Pencereden yalının bahçesi görünüyor: kuru havuz, gül ağacı, kulübenin sönük bacası. Salih’siz bahçe örtüsü kaldırılmış bir sofra gibi; her şey yerinde ama bir şey eksik.'],
    ['feride', 'Bu sayfayı ne zaman yazmış? Ben doğduktan sonra. “Kızımsa” diyor. Bir gün buraya inmiş. Yan evden. Gece. Ben uyurken. Elli yıl sonra kendi hapsine inmiş, bana bir not yazmış.'],
    ['feride', 'Annem derdi ki “Ben bu mahallede kimseye borçlu değilim.” Ben de inanırdım. Meğer bütün mahalleye bir şey borçluymuş. En çok o eve. Bir de kendine.'],
    [N, 'Annesinin adını ona sen bir çırpıda söylemiştin. Feride bu öğleden sonra o hıza minnet duyuyor gibi; yavaş bir gerçek bu kadar ağır olmazdı, diyor.', 'feride_soyledi'],
    [N, 'Annesinin adını ilk kez sesli söylerken beklemiştin. Feride bu öğleden sonra yine bir şey söylemek istiyor ve sen yine bekliyorsun.', 'feride_bekledi'],
    [N, 'Kutuları birlikte karıştırmıştınız. Feride dalgalı karnesini bulup mavi defterin yanına koyuyor; aynı L.', 'birlikte_aradi'],
    ['feride', 'Bir kuzenim var. Elli yaşına yaklaşmış bir kuzen. Bir mahzende. Bana piyano öğretmiş. Ben ona otuz yıl bir pencereden baktım. Ona ne diyeceğim şimdi? Merhaba kuzen? Halan benim annem?'],
    [N, 'Gülüyor, sonra gülmüyor. Defteri kapatıp elini üstüne koyuyor, tıpkı Salih’in İsmail’in defterine yaptığı gibi.'],
    ['feride', 'Bir de Tayfun. O da benim kuzenim, değil mi? Necdet’in oğlu. Annemi kilitleyen adamın oğlu. Annem bu yüzden hiç bayram yapmadı. Bayram akrabalar içindir.']],
    ipucu: 'Feride bir aileye kavuşuyor ve bir aileyi kaybediyor. Ona yol gösterirsen bir buluşma, temkin önerirsen bir sır, sarılırsan yalnızca bir an kazanırsın.',
    choices: [
      { t: '“Bu akşam Nermin’e git. Kuzen olarak. Ben de yanınızda olurum.”', to: 'g6a', set: 'kuzen_bulusma', guven: { feride: +1 } },
      { t: '“Şimdilik kimseye söyleme. Tayfun öğrenirse tehlikeli.”', to: 'g6a', set: 'feride_gizli' },
      { t: 'Bir şey deme. Kalk, ona sarıl.', to: 'g6a', set: 'feride_sarildi', guven: { feride: +1 } }] },

  g6a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Bu akşam mı? Ne giyeceğim? Bir kuzenle ilk kez tanışırken ne giyilir? Elli yıllık bir sırla tanışırken?', 'kuzen_bulusma'],
    [N, 'Feride dolabının önünde bir kazak çıkarıp geri koyuyor, sonra bir başkasını. Sonunda en dipten koyu kırmızı, el örgüsü, eski bir hırka çıkarıyor; annesinin hırkası. Onu giyiyor.', 'kuzen_bulusma'],
    ['feride', 'Haklısın. Tayfun. Bir kâğıtta Leman’ın kızı yazarsa, bir avukatın gözünde ben de bir “hak iddia eden” olurum. Nermin gibi. Bir sarnıca konacak kadar.', 'feride_gizli'],
    [N, 'Feride defteri kitaplığa, sözlüklerin arkasına, dikiş kutusunun yanına koyuyor. Sonra kitaplığın önüne bir sandalye çekip bir bekçi gibi oturuyor.', 'feride_gizli'],
    [N, 'Kalkıp ona sarılıyorsun. Feride bir an kaskatı kalıyor, sonra gevşeyip başını omzuna bırakıyor; saçlarında annesinin lavantası var.', 'feride_sarildi'],
    ['feride', 'Bir dakika daha. Annem hiç sarılmazdı. Hiç. Bunu hep kendime söylerdim, onu suçlamak için. Bugün anlıyorum. Bir sarnıçta yedi gün üşüyen biri, sonra kimseye sarılamaz. Kollarını açamaz.', 'feride_sarildi'],
    [N, 'Ne Feride geri çekiliyor ne sen; pencereden yalının karanlık gövdesi bakıyor. Bir dakika, iki; Feride sonunda başını kaldırıyor, yüzü yüzüne çok yakın. Bir şey diyecek, demiyor, gülümsüyor.', 'feride_sarildi'],
    [N, 'Akşam iniyor. Nermin’in kayıkhaneden çıkıp gülün dibine kadar yürüdüğü saate bir saat var.']],
    next: 'g7' },

  g7: { set: 'mahzen', bolum: 'Akşam', mood: 'gece', on: ['nermin', 'feride'], lines: [
    [N, 'Nermin’in odasında soba yanıyor ve tezgâhın önündeki iki taburenin yanına eski bir sandık getirilmiş. Feride sandığa oturuyor.', 'kuzen_bulusma'],
    [N, 'Nermin, Feride’nin koyu kırmızı, el örgüsü hırkasına bakıyor ve bir şey anlıyor: karşısında annesinin hırkasını giymiş bir kuzen var.', 'kuzen_bulusma'],
    ['nermin', 'Feride. Küçük Feride. Bana şarkı söyleyen. O hırka... onu halam örmüş olmalı. O ilmekler. Annem de öyle örerdi. Halamdan öğrendim derdi.', 'kuzen_bulusma'],
    [N, 'Feride bir şey söylemeden Nermin’in elini tutuyor. Kırk yıl bir bahçe duvarının iki yanında yaşamış iki kuzen, şimdi bir tezgâhın önünde, elleri birbirine kenetli.', 'kuzen_bulusma'],
    [N, 'Nermin’in odasının eşiğinde Feride içeri girmek istiyor ama girmiyor, sana bakıyor. Kimseye söyleme demiştin; bu odaya girmek de söylemek demek.', 'feride_gizli'],
    [N, 'Nermin’in odasında Feride tezgâhın yanında duruyor; gözleri kızarık, yüzü yıkanmış. Nermin bir şey soracakken sormuyor, ona bir bardak çay uzatıyor.', 'feride_sarildi'],
    [N, 'Mavi defter tezgâhın üstünde son sayfasında açık: kızların sesinin çıktığı yer.'],
    ['nermin', 'Kızların sesi. Bu evde kızların sesi nereden çıkar? Üç yer biliyorum. Hepsini ben kullandım. Halam da kullanmış olmalı.'],
    ['nermin', 'Bir: basamağın zili. Biri basarsa çalar. Halam yaptı onu, demek. İki: tezgâh. Yirmi bir vuruş buradan başlar. Üç: piyano. Tel. Sesim yukarıda oradan çıkar.'],
    [N, 'Bir zil, bir tezgâh, bir piyano. Leman başladığı yere değil, çıktığı yere demiş.'],
    [N, 'İlk akşam piyanonun sessiz tuşuna basmıştın ve ses vermemişti; yalnızca içeriden, çok derinden, metal bir şeyin gerildiğini duymuştun.', 'piyano_caldi'],
    [N, 'İlk gece piyanonun içine bakmıştın: tel, çekiç ve bir şeyin binlerce kez sürtünüp parlattığı bir oluk.', 'tel_buldu'],
    [N, 'Nermin’e halasını sorduğunda babasının masasında ters çevrilmiş bir çerçeveden söz etmişti. O masa salonda mıydı, piyanonun yanında mı?', 'lemani_sordu']],
    ipucu: 'Üç ses, üç yer. Leman birini seçti. Sen birini seçeceksin. Yanlış yer de sana bir şey gösterecek.',
    choices: [
      { t: 'Piyanoya çık. Sessiz tuşun altına bak.', to: 'g7a', set: 'piyano_tahmin', guven: { iz: +1 } },
      { t: 'Üçüncü basamağın zilini incele.', to: 'g7a', set: 'zil_tahmin' },
      { t: 'Nermin’in tezgâhını, eski kirişlerini yokla.', to: 'g7a', set: 'tezgah_tahmin' }] },

  g7a: { set: 'mahzen', mood: 'gece', on: ['nermin', 'feride'], lines: [
    [N, 'Salona çıkıp elinde fenerle piyanonun kapağını kaldırıyorsun: sessiz tuşun çekici, tel, telin geçtiği oluk. Çekicin altındaki ahşap rayda küçük, pirinç bir levha var ve üstüne iki harfle bir yıl kazınmış: S.H. 1951.', 'piyano_tahmin'],
    [N, 'Levhanın kenarında saç kadar ince bir aralık, yani bir kapak var. Ne tırnağın ne bıçağın ucu kımıldatabiliyor; kilit yok, kulp yok, bir mekanizma var ama neyle açıldığını bilmiyorsun.', 'piyano_tahmin'],
    [N, 'Tele dokunuyorsun; gergin ve aşağıda, Nermin’in odasında bir yere bağlı. Tel çekildiğinde çekiç kalkıyor; belki çekiç kalkınca bu levha da...', 'piyano_tahmin'],
    [N, 'Üçüncü basamağı kaldırıp zilin duvara giren telini fenerle izliyorsun. Telin girdiği deliğin yanında, harcın içinde, üstünde S.H. yazan pirinç bir halka var ve tel halkadan geçip yukarı, salona doğru gidiyor.', 'zil_tahmin'],
    [N, 'Zilin teli ile piyanonun teli duvarın içinde bir yerde buluşuyor. Bu evin bütün telleri sonunda o salona, o piyanoya çıkıyor.', 'zil_tahmin'],
    [N, 'Tezgâhın eski, kalın, ceviz kirişlerini tek tek yokluyorsun. Birinin altında N, bir başkasında L, en altta ise hepsinden eski bir S kazınmış.', 'tezgah_tahmin'],
    ['nermin', 'Bu tezgâh babaannemin annesinden. Saadet Hanım’dan. Sonra halama, sonra anneme, sonra bana. Ama ses burada başlar. Halam “çıktığı yer” demiş. Benim sesim burada çıkmaz. Burada doğar. Yukarıda çıkar.', 'tezgah_tahmin'],
    [N, 'Her seferinde aynı yere varıyorsun: salon, piyano, sessiz tuş. Leman kâğıdı oraya koymuş, ama nasıl açılır, kim açar?'],
    ['nermin', 'Teli çekmek lazım. Aşağıdan. Benim her gece çektiğim gibi. Belki halam bunu bilerek yaptı. Kâğıdı alacak olan, aşağıdaki kız olmalı. Yukarıdaki değil.'],
    [N, 'Sobada bir odun kayıyor ve kıvılcımlar kapağın aralığından fışkırıp sönüyor. Üçünüz aynı anda soba kapağına, sonra yine birbirinize bakıyorsunuz.'],
    [N, 'Feride piyanonun kapağını, çekici, pirinç levhayı düşünüp Nermin’e bakıyor ve bir şey anlıyor.'],
    ['feride', 'Bir kız aşağıdan çekecek. Bir kız yukarıdan çalacak. Annem bana bir şarkı öğretmedi ama sen öğrettin, Nermin. Annem de sana öğretmişti. O şarkının içinde o tuş var mı?'],
    [N, 'Nermin bir an düşünüp yavaşça başını sallıyor; gözleri dolu.'],
    ['nermin', 'Var. Son nota. Hep o notayla biterdi. Ben de hiç çalamazdım, tuş ses vermezdi. Halam şarkıyı o tuşla bitirmiş. Bitmesin diye.']],
    next: 'g8' },

  g8: { set: 'yali', bolum: 'Gece', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Gece yarısına bir saat var ve Kerem yalının kapısında. Arabadan inmiş, ellerini ceplerine sokmuş, kapıyı çalmadan bekliyor; ışık yanınca bile çalmıyor, sen açıyorsun.'],
    [N, 'Bahçede rüzgâr lodosa dönmüş. Kulübenin damındaki teneke bir kez tıkırdayıp susuyor; Salih burada olsaydı kalkıp çivisini çakardı.'],
    [N, 'Kerem’in yüzü yorgun, ceketi yine bir beden büyük ve elleri ilk kez bomboş.'],
    ['kerem', 'Bir şey söylemem lazım. Sabahtan beri söylemem lazım. Söylemezsem bu gece uyuyamam, söylersem belki hiç uyuyamam.'],
    ['kerem', 'İlk hafta. Tayfun Bey beni yemeğe çağırmıştı, hatırlıyor musun? Gitmedim demiştim. Gittim. İlk hafta gittim. Bir kere.'],
    ['kerem', '“Evde hak iddia edecek biri var mı?” dedi. Ben de güldüm. Bekçi her sabah mahzene bir tepsi indiriyor dedim. Basamağın altında bir kutu var dedim. Eğlenceli bir hikâye diye anlattım. Kedi sanıyordum. Herkes kedi sanıyordu.'],
    ['kerem', 'Sonra her şey başladı. Mimar. İzler. Salih Usta’nın kalbi. Ben başlattım. Bir yemekte. Bir eğlenceli hikâyeyle.'],
    [N, 'Mesajı zaten okumuştun ve Kerem bunu biliyor. Yine de anlatıyor; bir yarayı başkası görmüş olsa da kendi eliyle açmak isteyen biri gibi.', 'kerem_yuzles'],
    [N, 'Mesajı gizlice okumuştun ve Kerem bilmiyor, ya da biliyor. Bu itiraf aranızda çift kat bir şeye dönüşüyor: o anlatıyor, sen zaten biliyorsun ve ikiniz de susuyorsunuz.', 'keremi_izledi'],
    [N, 'Sabah kahvesini güzel bulmuş, telefonuna bakmamıştın. Kerem bu itirafı belki o yüzden yapıyor; bir güveni hak etmek için önce onu kırmak gerekirmiş gibi.', 'kereme_guven'],
    [N, 'Hastanede Kerem’e Teras’ı araştırma işini vermiştin. Belki de bu yüzden bu gece burada; bir işin ortasında, önce kendi kirini temizlemek isteyen biri.', 'kerem_arastir'],
    ['kerem', 'Komisyon. Annemin evi. Tayfun Bey her mesajda yazıyor. Komisyonun güvende. Ben bir kere bile cevap vermedim. Ama silmedim de. Neden silmedim, bilmiyorum.']],
    ipucu: 'Kerem kapında, elleri boş. Affedersen bir dost, soğuk kalırsan bir mesafe, ona bir iş verirsen bir ortak kazanırsın.',
    choices: [
      { t: '“Anlattığın için sağ ol. Geç, otur.”', to: 'g8a', set: 'kerem_affedildi', guven: { kerem: +1 } },
      { t: '“Salih Usta hastanede, Kerem. Bir hikâye yüzünden.”', to: 'g8a', set: 'kerem_soguk', guven: { kerem: -1 } },
      { t: '“Düzeltmenin bir yolu var. Teras’ı ve Tayfun’u bul. Belgeyle.”', to: 'g8a', set: 'kerem_gorev', guven: { kerem: +1 } }] },

  g8a: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Kerem içeri girip piyanonun taburesine oturuyor ve bir şey diyecekken sessizce, kısa kısa ağlamaya başlıyor. Ellerini yüzüne bastırıp kaldırıyor; gözleri kızarık, ama gülüyor.', 'kerem_affedildi'],
    ['kerem', 'Bir haftadır ilk kez nefes alıyorum. Annem derdi ki suçunu söyleyen yarı temizlenir. Öbür yarısını sen temizledin.', 'kerem_affedildi'],
    [N, 'Kerem’in yüzü düşüyor. Başını sallıyor ve bir şey söylemeden, içeri girmeden kapının eşiğinde bir süre kalıyor.', 'kerem_soguk'],
    ['kerem', 'Haklısın. Bir hikâye yüzünden. Ben hikâyeleri severim. Evlerin hikâyelerini. İlk kez bir hikâye birini hastaneye soktu. Bunu biliyorum. Bilmeye devam edeceğim.', 'kerem_soguk'],
    [N, 'Arabasına yürüyüp kapıyı açıyor ama binmiyor, dirseklerini kapının üstüne dayayıp yalıya bakıyor. Biraz sonra motor çalışıyor, ama araba yokuşun başında duruyor; gitmiyor.', 'kerem_soguk'],
    [N, 'Kerem’in gözleri parlıyor: bir iş, bir dosya, bildiği bir şey. Telefonunu çıkarıp Zeynep’in adını buluyor.', 'kerem_gorev'],
    ['kerem', 'Teras’ın ortakları. Tayfun’un şirketleri. Orhan’ın teknesinin ruhsatı. Bir de... Tayfun’un mesajlarını silmeyeceğim. Hiçbirini. Bir avukatın işine yarar. Belki bu yüzden silmemişim.', 'kerem_gorev'],
    ['kerem', 'Zeynep yarın sabah büroda. Gel benimle. Ve annemin yanına da uğramamız lazım. Annem seni görmek istiyor. Bir haftadır senden bahsediyorum. Sesimden anlamış bir şeyleri.', 'kerem_gorev'],
    [N, 'Bahçe kapısının önünde, iskele yönünde bir şey kıpırdıyor ve Kerem de görüyor. Bir gölge değil, Feride’nin evinin camında bir ışık; oysa Feride saatlerdir bu yalıda, mahzende, kuzeniyle.'],
    [N, 'Kerem gözlerini kısıp “Feride’nin evinde kimse yok” diyor, “değil mi? Kimse yok.” Cümleyi ikinci kez söylerken sesi inceliyor.'],
    [N, 'Işık bir pencereden ötekine geçiyor. Bir el feneri bu; Feride’nin evinin içinde biri dolaşıyor.']],
    next: 'g9' },

  g9: { set: 'kuzguncuk_oda', bolum: 'Gece yarısı', mood: 'gergin', on: ['feride', 'kerem'], son: true, lines: [
    [N, 'Mahzenden Nermin’in sesi yükseliyor; merdivenin başına kadar gelmiş ve otuz yılda ilk kez bir soruyu bağırarak soruyor: “Ne oldu?” Cevap veremiyorsunuz, koşuyorsunuz.'],
    [N, 'Feride önde koşup bahçe duvarını aşıyor, lastik çizmeleri çamurda kayıyor; Kerem arkasından, sen de onun arkasından.'],
    [N, 'Yokuşta, yalının köşesinde, arka camında yelken çıkartması olan beyaz bir araba farlarını yakmadan hareket ediyor ve Sevim Hanım’ın kırk yıl dolandığı yoldan, yokuşun öbür tarafından karanlığa karışıyor.'],
    [N, 'Feride’nin kapısı aralık ve kilidin etrafında ince bir aletle oynanmış taze çizikler var. Feride kapıyı itiyor, içerisi karanlık, ışık düğmesine basıyor.'],
    [N, 'Oda darmadağın: kitaplar yerlerde, sözlükler yüzüstü açılmış, sırtları kırık. Halı köşesinden kaldırılıp altına bakılmış, masanın çekmeceleri yere boşaltılmış.'],
    [N, 'Annesinin kutuları açık, fotoğraflar bir rüzgârla savrulmuş gibi yerlerde. Ama rüzgâr seçerek savurmaz: Çengelköy kutusu boş, L. 1969 yok, Çengelköy iskelesindeki genç kadın yok, Sevim’in nüfus fotokopisi yok.'],
    [N, 'Biri Leman’ın her fotoğrafını, yalnızca onunkileri almış. Dalgaları ve L’leriyle Feride’nin karnesi yerde duruyor; onu almamış, okumamış bile, çünkü bir karnenin içinde bir anne aranmaz.'],
    [N, 'Feride sözlüklerin arkasına koyduğu mavi defter için kitaplığa koşuyor. Sözlükler yerde, arkası boş ve Feride’nin dizleri bükülüyor.', 'feride_gizli'],
    [N, 'Mavi defter Nermin’in odasında, tezgâhın üstünde kaldı. Bu gece bir kuzene gitmek bir defteri kurtardı.', '!feride_gizli'],
    [N, 'Dikiş kutusu yerde, kapağı kırılmış, yumaklar halının üstüne dağılmış ve kadife bölme boş. Anahtar zaten burada değildi, ama biri onu burada aramış.'],
    ['feride', 'Annem. Annemi çaldılar. Fotoğraflarını. Kırk yıl bu evde yaşadı. Kimse onu tanımadı. Şimdi tanıyan biri gelip onu götürdü.'],
    [N, 'Kerem polisi aramak için telefonunu çıkarıyor ama Feride elini telefonun üstüne koyup başını sallıyor. Polis gelirse sorular gelir, sorular gelirse bir mahzen, bir sarnıç, bir kadın; Tayfun’un istediği her şey.'],
    [N, 'Odanın öbür ucunda, pencerenin yanında, Feride’nin annesinden kalma gümüş çerçeveli eski aynası duruyor. Baktığında kendi yüzünü ve arkanda Feride’yi, Kerem’i, darmadağın odayı görüyorsun.'],
    [N, 'Ve aynanın camının tam ortasında, yüzünün olduğu yerde, tek bir hareketle çizilmiş kalın, kesin, mavi bir daire var.'],
    [N, 'Üçüncü basamaktaki dairenin aynısı: bir ölçü noktası, bir koordinat. Bu gece biri Feride’nin evini de bir plana işledi.'],
    [N, 'Kerem aynaya bakıyor, yüzü bembeyaz, ve fısıldıyor: “Bunu ben yaptım. Bir yemekte. Bir hikâyeyle.”', 'kerem_soguk'],
    [N, 'Kerem önce aynaya, sonra telefonuna bakıp Zeynep’e kısa bir mesaj yazıyor: “Yarın sabah yedide. Acil.” Gönderirken elleri titremiyor.', '!kerem_soguk']],
    gelecek: 'Gelecek bölüm: Piyanonun İçi. Biri Leman’ı Feride’nin evinden çaldı. Ama asıl kâğıt hâlâ bir piyanonun içinde. Ve yabancının listesinde sıradaki yer orası olabilir.' }
} };
