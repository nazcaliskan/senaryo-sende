import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 7: "Kilitli Oda"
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
    [N, 'Sabahın altısı. Bir kulaç suyun öbür yanında, elli beş yıldır kimsenin girmediği bir odanın kapısı var. Sen de tam karşısındasın.'],
    [N, 'Önce tepsi, Salih’e söz verdin: mercimek, ekmek, lokum ve kâğıtta hava, “Bulutlu. Lodos geliyor.” Nermin okuyup “Salih lodosu sevmez” dedi, tepsiye dokunmadı.', 'tepsi_sozu'],
    [N, 'Sarnıcın kubbesi sabah da gece gibi karanlık. Fenerler suda titriyor, duvardaki üç kelime ışıkta beyaz, karanlıkta gri.'],
    [N, 'Kerem kulübenin arkasından kalın, yosunlu eski bir iskele tahtası getirdi. Çökmüş taş yolun iki ucuna yatırıyorsunuz. Tahta inliyor ama tutuyor.'],
    [N, 'Anahtar senin avucunda, yonca başı fenerin ışığında parlıyor. Yanındaki Feride anahtara değil, sana bakıyor.', 'anahtar_aldi'],
    [N, 'Anahtar Feride’nin boynunda. İpi çözüp avucuna alıyor ve parmakları anahtarın üstünde kapanıp açılıyor.', 'anahtar_feridede'],
    [N, 'Feride sabahın beşinde dikiş kutusundan anahtarı çıkardı. Şimdi ipi bileğinde, anahtar avucunda.', 'anahtar_kutuda'],
    [N, 'Nermin tahtanın başında. Bu sefer yalınayak değil: ayağında Salih’in iki numara büyük lastik çizmeleri, sırtında Feride’nin paltosu.'],
    ['nermin', 'Halamın kapısı. Otuz yıl öbür yüzünde uyudum. Bir kere vurmadım. Bir kere sormadım. Kim olduğunu bilmediğim bir kızın kapısını çalmaktan korktum.'],
    ['feride', 'Annemin kapısı. Kırk yıl yan evde oturdu. Bir kere girmedi. Bir kere bana anlatmadı. Ben de hiç sormadım. Biz bu ailede soru sormayı bilmiyoruz galiba.'],
    [N, 'İkisi aynı anda susuyor. Bir halanın ve bir annenin kapısı; aynı kapı. Aralarında bir kulaç su.'],
    [N, 'Dehlizin ağzında Kerem telefonun ışığını tutuyor. Elleri titremiyor; dün gece buradaydı, gölgeyi gördü.', 'tanik_cagirdi'],
    [N, 'Dehlizin ağzında Kerem. Sabah aradığında hiçbir şey sormadan geldi; cebinde “uzun sürerse” diye bir paket bisküvi.', '!tanik_cagirdi'],
    [N, 'Telefonun titriyor. Kerem’in telefonundan, Salih’in büyük harfleriyle: “KİLİT ESKİDİR. ZORLAMA. ANAHTAR İKİ KERE DÖNER.” Kerem telefonunu hastanede Salih’e bırakmış.', 'kerem_nobet'],
    [N, 'Salih’e Feride’nin kim olduğunu söylemiştin. Bu sabah Feride’ye hastaneden mesaj gelmiş: “ANNENİN KAPISI. SEN AÇ. İSMAİL’İN OĞLU.”', 'saliha_feride'],
    [N, 'Salih sana ızgaranın başında yedi gece oturan babasını anlatmıştı. O adamın eğeyle kestiği menteşenin yeri taşta hâlâ yara gibi duruyor.', 'ismaili_sordu'],
    [N, 'Tahta inliyor. Biri önce geçecek, biri kilidi açacak ve biri o odanın havasını ilk soluyacak.']],
    ipucu: 'Bu kapıyı açan, odanın ilk sesini duyacak. Annesinin, halasının ya da kimsenin olmayan bir odanın sesini.',
    choices: [
      { t: 'Anahtarı Feride’ye ver: “Annen sana bıraktı. Sen aç.”', to: 'g1a', set: 'feride_once', guven: { feride: +1 } },
      { t: 'Nermin’e yol ver: “Halan. Senin kapın da.”', to: 'g1a', set: 'nermin_once', guven: { salih: +1 } },
      { t: 'Önce sen geç. İçeride ne olduğunu kimse bilmiyor.', to: 'g1a', set: 'sen_once', guven: { sir: +1 } }] },

  g1a: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Feride kollarını çocuk gibi açıp tahtada yürüyor. Sahanlıkta anahtarı kilide sokuyor. Dönmüyor.', 'feride_once'],
    [N, 'Anahtarın ucuna üflüyor; annesinden mi gördü, kendisi de bilmiyor. Yeniden sokunca kilit iç çekip dönüyor.', 'feride_once'],
    [N, 'Nermin tahtaya basıyor; ayakları çizmenin içinde kayıyor. Ortada durup kara suya, sonra harflere bakıyor. Yürümeye devam ediyor.', 'nermin_once'],
    [N, 'Sahanlıkta anahtarı Feride’den alıyor. Kilidi çevirirken bileğindeki kırmızı ip halkaya değiyor; kilit sessizce açılıyor.', 'nermin_once'],
    [N, 'Tahtada yürürken altında su kıpırdıyor. Sahanlığa atlayıp feneri kapıya, kilide, kapının dibine tutuyorsun.', 'sen_once'],
    [N, 'Kapının dibindeki tozda hiç ayak izi yok; yabancı buraya ulaşamamış. Ama sahanlığın ucuna taşa yeni bir demir halka çakılmış. Biri buraya halat bağlamayı planlamış.', 'sen_once'],
    [N, 'Kilidi sen açıyorsun, Feride arkanda, eli sırtında. Anahtar dönerken parmakları sırtında bir kez sıkılıyor.', 'sen_once'],
    [N, 'Demir kapı içeri açılıyor; bir çocuğun boyunda, alçak bir kapı bu ve eğilerek geçiyorsunuz.'],
    [N, 'İçeride hava kuru ve serin; lavanta değil, toz, kâğıt, eski yün ve çok hafif, çok eski bir sabun kokusu.'],
    [N, 'Oda küçük, taş duvarlı, alçak tavanlı. Köşede çürümüş şilteli demir bir karyola, yanında tabure, üstünde ters bir teneke maşrapa.'],
    [N, 'Öbür köşede küçük bir tezgâh, üstünde yarım, koyu kırmızı bir halı. Bir merdiven başlamış, iki basamak; üçüncünün yeri boş, iplikler sarkıyor.'],
    [N, 'Duvardaki oyukta muşambaya sarılı bir paket. Feride alırken elleri titriyor, çatlamış muşamba elinde kırılıyor.'],
    [N, 'İçinden mavi kapaklı bir okul defteri çıkıyor. Kapağında mürekkeple, yuvarlak, genç bir el yazısıyla yazıyor: Leman. 1971.']],
    next: 'g2' },

  g2: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], delil: 'leman_defteri', lines: [
    [N, 'Üçünüz karyolanın kenarına oturuyorsunuz; karyola iniyor, gıcırdıyor ama tutuyor. Fenerler taburenin üstünde, defter Feride’nin dizinde.'],
    [N, 'Sayfalar sararmış ama mürekkep yerinde. Her sayfanın başında bir tarih var: on dört kasımdan yirmi bire kadar yedi gün, yedi sayfa.'],
    [N, 'Bir de tarihsiz bir son sayfa var; mürekkebi başka, daha koyu, daha sonra yazılmış gibi.'],
    [N, 'Feride defteri açmıyor. Parmağını kapağın üstünde annesinin adında gezdiriyor: hiç duymadığı bir ad, annesinin el yazısıyla, Leman.'],
    ['feride', 'Annemin yazısı. Bu yuvarlak L. Benim karnemin her sayfasında bir dalga çizerdi, yanına da bir L. Ben sanırdım ki “Leyla” gibi bir şey. Bir şaka. Annem şaka yapmazdı.'],
    ['nermin', 'Halam. Bir defter tutmuş. Ben de tuttum. Otuz yıl. Bu ailede kızlar karanlıkta defter tutar galiba.'],
    [N, 'Nermin’in odasındaki raflar geliyor gözünün önüne: her yıl bir defter. Bu mavi defter hepsinin ilki.', 'deftere_bakti'],
    [N, 'Karyolanın başındaki duvarda yedi çentik daha. Yanında tırnakla kazınmış küçük bir çizim: içinde iki çöp adam olan bir kayık.'],
    [N, 'Nermin’le dokuduğun gecenin ağırlığı ellerinde. Küçük tezgâha bakınca parmakların kendiliğinden kıvrılıyor.', 'dokudu'],
    [N, 'Kubbeden bir damla düşüyor, tak, hepiniz irkiliyorsunuz. Sonra aynı anda gülüyorsunuz. Korkunun da bir sınırı varmış; bir damlada bitiyor.']],
    ipucu: 'Bu defteri kimin sesiyle duyarsanız, o ses size eşlik edecek. Bir kızın sesi, bir yeğenin sesi ya da bir yabancının.',
    choices: [
      { t: '“Sen oku Feride.”', to: 'g2a', set: 'feride_okudu', guven: { feride: +1 } },
      { t: 'Defteri al, sen oku. Sesin titremesin.', to: 'g2a', set: 'sen_okudun', guven: { iz: +1 } },
      { t: '“Nermin okusun. O bu sesi tanır.”', to: 'g2a', set: 'nermin_okudu', guven: { salih: +1 } }] },

  g2a: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Feride okumaya başlıyor, ilk cümlede sesi annesinin sesine dönüyor. Kendisi de duyuyor; yutkunup yeniden başlıyor.', 'feride_okudu'],
    [N, 'Defteri sen alıyorsun. Bir yabancının sesi bir kızın cümlelerini okuyor. Feride gözlerini kapatıyor, Nermin dizlerini karnına çekiyor.', 'sen_okudun'],
    [N, 'Nermin defteri alıp o kısık, paslı sesiyle okumaya başlıyor. Halasının cümlelerini kendisi yazmış gibi.', 'nermin_okudu'],
    [N, '“On dört kasım. Necdet abim kapağı kilitledi. Payını yaz, dedi. Benim payımı ona bırakmamı istiyor. Annemin senedi yüzünden. Senet diyor ki ev kızlarındır. Abim de kız değil.”'],
    [N, '“On beş kasım. Tezgâhım burada; geçen yaz serin diye indirtmiştim. Dokuyorum. Annem derdi ki her sıranın sonunda yirmi bir kez vur. Vuruyorum, İsmail duysun diye. Duyuyor. Izgaradan ekmek attı.”'],
    [N, '“On altı kasım. Abim geldi. Kâğıt getirdi. İmzalamadım. Gitti. Yirmi bir vurdum. Abim yukarıda duydu mu? Duysun. Ben buradayım. Buradayım.”'],
    ['nermin', 'Buradayım. Ben de öyle derdim. Piyanoya. Babama. Halam da demiş. Elli beş yıl önce. Aynı kelime.'],
    [N, '“On sekiz kasım. Annemin senedi bende. Abim biliyor, o yüzden kilitledi. Bulursa yakar. Bulamayacak. Bir zarfa koyup merdivenin nişine bıraktım. Abim zarfı bulsun. Boş bulsun.”'],
    [N, '“Yirmi kasım. Üşüyorum. Duvara adımı yazdım. Kireçle. Biri bir gün okusun. Burada kaldım. Ölmedim. Kaldım. Bekledim. Bunu bilsinler.”'],
    [N, 'Burada kaldım, ölmedim. Duvardaki üç kelimenin anlamı buymuş. Bütün gece iki anlama bölünen cümle bir sayfada tek anlama iniyor.'],
    [N, '“Yirmi bir kasım. Yedinci gece. İsmail menteşeyi kesiyor, sesini duyuyorum. Basamağa bir not bırakacağım. Bu ev bir gün bir kızı daha kapatırsa o kız bilsin: basmazsan gelmediğini söylersin, basarsan geldiğini.”'],
    [N, 'Sonra tarihsiz son sayfa geliyor. Mürekkep koyu, el yazısı daha olgun ve daha yavaş; biri yıllar sonra bu odaya bir kez daha gelip yazmış.'],
    [N, '“Asıl kâğıdı kızların sesinin çıktığı yere koydum. Zarfı bulan boş bulsun. Bu defteri bulan kızımsa: açma demiştim. Açtın. Aferin. L.”'],
    [N, 'Defter Feride’nin elinden kayıp dizine düşüyor ve son sayfada açık kalıyor: Aferin.']],
    next: 'g3' },

  g3: { set: 'mahzen', mood: 'gergin', on: ['feride', 'nermin'], delil: 'bos_zarf', lines: [
    [N, 'Nermin defteri kapatıp avucunu üstüne koyuyor. “Halam burada yedi gün kaldı, ben otuz yıl. Kim daha cesurdu, bilmiyorum. O çıkmak için yazdı, ben kalmak için.”'],
    [N, 'Feride defteri göğsüne bastırıp kalkıyor. Odadan son sen çıkıyorsun. Yarım halıya bir daha bakıyorsun: iki basamak var, üçüncüye hiç dokunulmamış.'],
    [N, 'Tahtadan geri, sarnıcın merdivenine dönüyorsunuz. Sökülen parmaklık yerde. Merdivenin yarısında duvarda bir niş var.'],
    [N, 'Kitap büyüklüğünde bir niş. Önü bir taşla kapatılmışmış; taş yerde kırık, harç keskiyle kazınmış, ağzında taze beyaz toz.'],
    [N, 'İçinde kalın, sararmış, kırmızı mumla mühürlü bir zarf. Mühür yerinde ama zarfın ağzı mührün hemen yanından kesilmiş.'],
    [N, 'Kesik düz, temiz ve yeni; kâğıdın lifleri kenarda beyaz. Elli beş yıllık bir kâğıdın kesiği bu kadar beyaz olmaz.'],
    [N, 'Zarfı açıyorsun ve içi bomboş, yalnızca kesenin elinden düşmüş biraz harç tozu var.'],
    [N, 'Zarfı bulan boş bulsun, demişti Leman. Elli beş yıl sonra bir yabancı bulmuş ve boş bulmuş. Necdet için kurulan tuzak Necdet’in oğlunun adamına işlemiş.'],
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
    [N, 'Kesiğe fenerle bakıyorsun. Düz ama iki hamlede: önce kısa bir delik, sonra uzun bir çekiş. Bıçak değil bu. Mimarların kâğıt kestiği ince uçlu maket bıçağı.', 'kesigi_inceledi'],
    [N, 'Kesiğin bir yerinde kâğıt hafifçe mavimsi; tozlu, mavi bir parmak oraya basmış.', 'kesigi_inceledi'],
    [N, 'Basamaklardaki harç tozunda büyük, balık kılçığı izler. Biri inmiş, nişin önünde sağ ayağına yüklenip durmuş, sonra çıkmış.', 'izleri_aradi'],
    [N, 'İzlerden birinde, ökçenin önünde küçük bir çentik var. Çivi mi, taş mı? Bu çentiği bir ayakkabının altında görürsen tanırsın.', 'izleri_aradi'],
    [N, 'Zarfı bırakıp Feride’ye dönüyorsun. Kollarını açmana gerek kalmadan kendini kollarına bırakıyor.', 'feride_teselli'],
    [N, 'Suyun kıyısında öyle duruyorsunuz. Feride’nin omuzları önce sarsılıyor, sonra duruluyor. Nermin kibarlıktan başka yere bakıyor.', 'feride_teselli'],
    ['feride', 'Sağ ol. Yani... sağ ol. Bunu bir haftadır söylemek istiyorum zaten. Bugün bahanem oldu.', 'feride_teselli'],
    [N, 'Merdiveni çıkarken bir cümle kafanda dönüyor: kızların sesinin çıktığı yer. Bu evde kızların sesi nereden çıkar? Zilden mi, tezgâhtan mı, piyanodan mı?'],
    [N, 'Nermin dehlizin ağzında, elinde zarf, parmağıyla mührü okşuyor. Mumun üstünde bir harf kabartması var: S. Saadet.'],
    ['nermin', 'Babaannemin annesinin mührü. Bu zarfı halam ondan almış. Ben bu mührü bir kere gördüm. Piyanonun kapağının içinde, küçük bir pirinç levhada. S.H. Bin dokuz yüz elli bir.', 'piyano_caldi'],
    ['nermin', 'Babaannemin annesinin mührü. Bu zarfı halam ondan almış. Bu harfi bir yerde daha gördüm. Çocukken. Hatırlamıyorum nerede. Sesli bir yerde.', '!piyano_caldi']],
    next: 'g4' },

  g4: { set: 'yali', bolum: 'Sabah', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Çıktığınızda güneş doğmuş. Nermin gölgenin sınırında kaldı; elinde mavi defterin kopmuş bir sayfası. Okumak için değil, tutmak için.'],
    [N, 'Kayıkla hastaneyi denizden görmüştünüz. Nermin bu sabah “Bu gece yine çıkalım mı?” dedi ve kendi sorusuna şaşırdı. Otuz yılda ilk “yine”.', 'nermin_kayik'],
    [N, 'Mutfakta Kerem kahve yapıyor. Cezveyi iki kere taşırmış, ocak kahverengi. Üçüncüde başarmış; yüzünde fatih edası.'],
    ['kerem', 'Türk kahvesi. Annemden öğrendim. Yani annem anlattı, ben öğrenmedim. Ama bugün öğrendim. Sarnıçtan çıkanlara kahve. Bir gelenek başlatıyorum.'],
    [N, 'Fincanları koyuyor. Telefonu masada, ekranı yukarı. Bir mesaj geliyor, ekran yanıyor. Kerem cezveyle uğraşırken görmüyor.'],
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
    [N, 'Kerem’in yüzü bembeyaz, kıpkırmızı, yine beyaz. Telefonu çıkarıp titreyen eliyle ekranı sana çeviriyor.', 'kerem_yuzles'],
    [N, 'İlk haftadan bir mesaj var, altında başkaları. Tayfun: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.” Bugünkü: “Gelişmeleri bildir. Komisyonun güvende.”', 'kerem_yuzles'],
    ['kerem', 'Ben... ilk hafta. Tayfun Bey “Evde hak iddia edecek biri var mı” diye sordu. Ben de bekçi her sabah tepsi indiriyor dedim. Bir kutu var dedim. Ne bileyim! Kedi sanıyordum! Kedi!', 'kerem_yuzles'],
    ['kerem', 'Sonra hiçbir şey söylemedim. Yemin ederim. Bu hafta tek kelime. Ama sen bana öyle bakıyorsun ki... Haklısın. Haklısın öyle bakmakta.', 'kerem_yuzles'],
    [N, 'Kerem cezveyi yıkarken telefonunu çeviriyorsun; kilitli değil. İlk haftadan bir mesaj: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.”', 'keremi_izledi'],
    [N, 'Altında Kerem’in tek cevabı yok. Tayfun dört kere yazmış, Kerem hiç cevap vermemiş. Bu sabahki “Komisyonun güvende. Bana bildir.” de cevapsız.', 'keremi_izledi'],
    [N, 'Telefonu yerine bırakıyorsun. Kerem döndüğünde bir şey fark etmiyor. Ya da etmemiş gibi yapıyor; bu evde herkes bu işi öğrendi.', 'keremi_izledi'],
    [N, 'Kahve güzel olmuş diyorsun, Kerem’in yüzü aydınlanıyor. Bir şey diyecek, vazgeçip cebindeki telefonu avucuyla bastırıyor.', 'kereme_guven'],
    ['kerem', 'Bir gün sana bir şey anlatacağım. Bugün değil. Bugün kahve güzel olmuş, bırak öyle kalsın.', 'kereme_guven'],
    [N, 'İlk sabah arabada Kerem’e yabancının izini anlatmıştın, o gün telefonu titremişti. Ertesi gün Tayfun hastanede “gece bile” demişti. Çizgiler birbirine değiyor.', 'kereme_iz'],
    [N, 'Feride mavi defteri göğsüne bastırmış, kapıda. Önce Kerem’e, sonra sana bakıyor; havayı koklar gibi. Bir şey sormuyor.'],
    ['feride', 'Mahalleye çıkacağım. Annemi bilen yaşlılar var. Sevim’i. Şimdi Leman’ı. Benimle gelir misin?']],
    next: 'g5' },

  g5: { set: 'kuzguncuk', bolum: 'Kuzguncuk', mood: 'kuzguncuk', on: ['feride'], lines: [
    [N, 'Kuzguncuk’un yokuşları öğle güneşinde: ahşap evler, cumbalar, sardunyalar, eşikte uyuyan bir kedi. Bir haftadır yalıda yaşayana her şey fazla parlak.'],
    [N, 'Feride önde yürüyor ve her köşede biri ona selam veriyor: “Feride kızım.” “Annenin kızı.” Bu sabah bu cümleler bambaşka çınlıyor.'],
    [N, 'Bir kapının önünde iki yaşlı kadın Feride’yi görünce susuyor. Biri öbürüne fısıldıyor: “Sevim’in kızı.” Elli yıldır aynı şeyi mi fısıldıyorlar?'],
    [N, 'Bakkal Hayri yetmişlik, gözlüklü ve tezgâhın arkasında bir radyo çalıyor. Feride’yi görünce radyoyu kısıyor.'],
    [N, 'Bakkal Hayri Amca Sevim Hanım’ı anlatıyor: seksen yılında Rıza’yla bu mahalleye gelmişler. Sevim Hanım yalının önünden geçmez, yokuşun öbür tarafından dolanırmış. Herkes küslük sanarmış.'],
    [N, 'Her on dört kasım Hayri’den bir demet lavanta alırmış. Hayri kasımda lavantayı her yıl onun için getirtirmiş. Kime diye sorunca “Kendime” dermiş.'],
    [N, 'Sonra bir gün yalının bahçesinde, gülün dibinde bir demet lavanta görmüşler. “Rüzgâr getirdi” demişler. Mahallenin rüzgârı da pek terbiyeliymiş.'],
    [N, 'Hayri gözlüğünü çıkarıp siliyor ve Feride’ye bakarak bir şeyi söyleyip söylememeyi tartıyor.'],
    [N, 'Geçen ay biri Sevim Hanım’ın evini sormuş: kırklarında, yanık yüzlü, kulağında kalem bir mimar. Kaç oda, bodrum var mı. Hayri söylememiş ama adam evin önünde yarım saat durup deftere çizmiş.'],
    [N, 'Hamdi Usta da aynı adamı anlatmıştı: kulağında kalem, mavi lekeli kart, bir ay önce. İki ayrı kapıda aynı soru.', 'hamdiye_sordu'],
    [N, 'Hamdi Usta’nın anlattığı kurdeleyi Hayri de anlatıyor: bileğinde hep kırmızı bir kurdele. Bir çocuk sormuş, “Bir kapı kapandı üstüme” demiş.', 'sevimi_sordu']],
    ipucu: 'Mahallenin belleği bir dükkânın tezgâhında duruyor. Hayri’ye ne sorarsan, o bellekten o parça kopacak.',
    choices: [
      { t: '“O mimar başka ne sordu? Ne zaman, kaç kez geldi?”', to: 'g5a', set: 'orhani_sordu7', guven: { sir: +1 } },
      { t: '“Sevim Hanım ilk geldiğinde nasıldı? Kimdi, nereden?”', to: 'g5a', set: 'sevim_geldi', guven: { iz: +1 } },
      { t: '“Bir demet lavanta var mı, Hayri Amca? On dört kasım yaklaşıyor.”', to: 'g5a', set: 'lavanta_aldi', guven: { feride: +1 } }] },

  g5a: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride'], lines: [
    [N, 'Hayri veresiye defterini çıkarıyor. Mimar borç bırakmış, kendi el yazısıyla: O. Tekin. Bir sigara, bir su. Bir ay önce, iki hafta önce, bir de geçen hafta.', 'orhani_sordu7'],
    [N, 'Üç kere gelmiş; ikincisinde Feride’nin kapısında kilide eğilmiş. Hayri sorunca “Kapı tokmakları çok güzel, fotoğraf çekiyorum” demiş.', 'orhani_sordu7'],
    [N, 'Hayri gülümsüyor: seksen yılı, kayıkla gelmişler; Rıza kürekte, Sevim pruvada, saçı oğlan çocuğu gibi kısacık. Bir yıl kimseyle konuşmamış. İlk cümlesi dükkânda: “Bir demet lavanta.”', 'sevim_geldi'],
    [N, 'Bir de nüfusu yokmuş. Daha Çengelköy’deyken, yetmiş ikide, Rıza muhtara bir şeyler anlatıp geç tescil yaptırmış. On sekiz yaşında ilk kez kayda geçen bir kadın. Muhtar “Denizden çıkmış gibi” demiş.', 'sevim_geldi'],
    [N, 'Hayri arka odadan kurutulmuş, mor, sicimle bağlı bir demet lavanta getiriyor ve para almadan Feride’ye uzatıyor.', 'lavanta_aldi'],
    [N, 'Feride demeti burnuna götürüp gözlerini kapatıyor, uzun süre öyle kalıyor. Radyo kısık sesle bir türkü çalıyor.', 'lavanta_aldi'],
    ['feride', 'Bu yıl ben bırakacağım. Gülün dibine. Annem kırk yıl bıraktı. Kime bıraktığını bilmeden ben de bırakacağım. Yoo, biliyorum artık. Kendine. Halama. Bilmiyorum.', 'lavanta_aldi'],
    [N, 'Dükkândan çıkıyorsunuz. Feride yokuşun başında durup yalıya, bahçenin dibindeki kuru havuza bakıyor.'],
    ['feride', 'Annem kırk yıl yokuşun öbür tarafından dolandı. Bu kapının önünden geçmemek için. Şimdi ben her gün bu kapıdan giriyorum. Garip değil mi? Ben onun hiç yürümediği yolu yürüyorum.'],
    [N, 'Elini sıkıca tutuyor ve yokuşu birlikte inerken bir kez bile bırakmıyor.']],
    next: 'g5b' },

  g5b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride', 'orhan'], lines: [
    [N, 'Yokuşun dibinde, çeşmenin yanında, arka camında yelken çıkartması olan beyaz bir araba. Orhan bir ayağını çeşme taşına koymuş, bir kapı tokmağının fotoğrafını çekiyor.'],
    [N, 'Sizi görünce otel lobisi gülümsemesini takıyor. Ama bu sefer bir an geç geliyor; bir saniye yüzü çıplak kalıyor.'],
    ['orhan', 'Komşu! Bekçi! Ne güzel tesadüf. Kuzguncuk’un tokmakları, bakın. Her kapının bir eli var. Bir arşiv yapıyorum. Eski evlerin elleri.'],
    [N, 'Bugün yine kahverengi deri ayakkabılar ve paçalarında yine çamur var. Ama bu çamur Kuzguncuk’un yokuşunun değil; gri, harç tozuyla karışık.'],
    ['orhan', 'Salih Usta nasıl? Çok üzüldüm. Gerçekten. Ben o kompresörü... Neyse. Tayfun Bey’in talimatı. Ben yalnızca ölçerim. Ölçü yalan söylemez.'],
    [N, 'Feride’nin elin içindeki eli kaskatı. Orhan’a değil, aralık bagaja bakıyor: rulolar, lazer ölçer, katlanmış lacivert bir yağmurluk.'],
    [N, 'Hayri’nin veresiye defteri aklında: O. Tekin, üç kez, Feride’nin kilidine eğilen bir adam.', 'orhani_sordu7'],
    [N, 'Tozdaki iz geliyor aklına; ökçenin önündeki o küçük çentik. Bir ayakkabının altında görürsen tanırsın.', 'izleri_aradi']],
    ipucu: 'Orhan karşında, gülümsüyor. Ayaklarına bakarsan bir iz, ona bildiğini söylersen bir yüz, Feride’yi çekip götürürsen bir sessizlik kazanırsın.',
    choices: [
      { t: 'Çeşmenin basamağına çıkarken ayakkabısının tabanına bak.', to: 'g5c', set: 'tabani_gordu', guven: { sir: +1 } },
      { t: '“Hayri Amca sizi anlattı. Feride’nin kilidini de fotoğraflamışsınız.”', to: 'g5c', set: 'orhana_hayri' },
      { t: 'Bir şey deme. Feride’yi kolundan tut, yürü.', to: 'g5c', set: 'feride_cekildi', guven: { feride: +1 } }] },

  g5c: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['feride', 'orhan'], lines: [
    [N, 'Orhan ayağını indirirken tabanı bir an sana dönüyor: düz kauçuk, balık kılçığı değil. Bunlar gündüz ayakkabıları.', 'tabani_gordu'],
    [N, 'Sol ökçesine kurumuş mavi bir tebeşir kırıntısı sıkışmış. Orhan ayağını sürtünce kaldırıma düşüyor; sen Feride’nin bağcığını bağlar gibi eğilip alıyorsun.', 'tabani_gordu'],
    [N, 'Orhan’ın gülümsemesi bir saniye yüzünde donuyor, sonra genişliyor; fazla genişliyor.', 'orhana_hayri'],
    ['orhan', 'Hayri Amca! Ne tatlı adam. Evet, tokmak. Feride Hanım’ın tokmağı bir aslan başı. Çok nadir. Fotoğrafını almadan geçemedim. Kilit mi? Kilide bakmadım. Tokmak kilidin üstünde ya.', 'orhana_hayri'],
    [N, 'Orhan aceleyle arabaya biniyor, bagajı kapatmayı unutuyor. Her tümsekte bagaj açılıp kapanıyor, lacivert yağmurluğun kolu dışarı sarkıyor.', 'orhana_hayri'],
    [N, 'Feride’nin koluna girip yürüyorsunuz. Orhan arkanızdan bir şey diyor, duymazdan geliyorsunuz. Feride yarı yolda soruyor: “Gitti mi?” Gitmedi. Arabanın yanında sizi izliyor.', 'feride_cekildi'],
    ['feride', 'Bir adamın arkamdan bakışını sırtımda hissetmeyi otuz yıldır bilirim. Pencereden yalıya bakarken hep sırtımda biri vardı sanırdım. Meğer annem. Bu başka. Bu soğuk.', 'feride_cekildi'],
    [N, 'Yokuşun başında Feride’nin evi. Kapıda aslan başlı bir tokmak; altındaki kilidin pirincinde ince, taze bir çizik. Feride görmüyor, sen görüyorsun.']],
    next: 'g6' },

  g6: { set: 'kuzguncuk_oda', bolum: 'Öğleden sonra', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride’nin evinde mavi defter masada, iki halının yanında: iki merdiven, iki beyaz basamak, bir defter.', 'l_hali_aldi'],
    [N, 'Feride’nin evinde mavi defter, N düğümlü halının yanında, masanın üstünde duruyor: merdiven, beyaz basamak ve bir defter.', '!l_hali_aldi'],
    [N, 'Feride defterin son sayfasını bir kez daha açıp parmağını o kelimenin üstünde tutuyor: Aferin.'],
    [N, 'Pencereden yalının bahçesi: kuru havuz, gül, kulübenin sönük bacası. Salih’siz bahçe örtüsü kalkmış sofra gibi; her şey yerinde ama bir şey eksik.'],
    ['feride', 'Bu sayfayı ne zaman yazmış? Ben doğduktan sonra. “Kızımsa” diyor. Bir gün buraya inmiş. Yan evden. Gece. Ben uyurken. Elli yıl sonra kendi hapsine inmiş, bana bir not yazmış.'],
    ['feride', 'Annem derdi ki “Ben bu mahallede kimseye borçlu değilim.” Ben de inanırdım. Meğer bütün mahalleye bir şey borçluymuş. En çok o eve. Bir de kendine.'],
    [N, 'Annesinin adını ona bir çırpıda söylemiştin. Feride bugün o hıza minnettar: “Yavaş gelse bu kadar ağır olmazdı belki. Ama dayanamazdım.”', 'feride_soyledi'],
    [N, 'Annesinin adını ilk kez sesli söylerken beklemiştin. Bugün yine bir şey söyleyecek, yine bekliyorsun.', 'feride_bekledi'],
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
    [N, 'Feride dolabından kazak çıkarıp geri koyuyor. Sonunda en dipten koyu kırmızı, el örgüsü eski bir hırka çıkarıyor. Annesinin hırkası. Onu giyiyor.', 'kuzen_bulusma'],
    ['feride', 'Haklısın. Tayfun. Bir kâğıtta Leman’ın kızı yazarsa, bir avukatın gözünde ben de bir “hak iddia eden” olurum. Nermin gibi. Bir sarnıca konacak kadar.', 'feride_gizli'],
    [N, 'Feride defteri kitaplığa, sözlüklerin arkasına koyuyor. Sonra önüne bir sandalye çekip bekçi gibi oturuyor.', 'feride_gizli'],
    [N, 'Kalkıp ona sarılıyorsun. Bir an kaskatı kalıyor, sonra başını omzuna bırakıyor. Saçlarında annesinin lavantası.', 'feride_sarildi'],
    ['feride', 'Bir dakika daha. Annem hiç sarılmazdı. Hiç. Bunu hep kendime söylerdim, onu suçlamak için. Bugün anlıyorum. Bir sarnıçta yedi gün üşüyen biri, sonra kimseye sarılamaz. Kollarını açamaz.', 'feride_sarildi'],
    [N, 'Ne Feride çekiliyor ne sen. Bir dakika, iki. Feride başını kaldırıyor, yüzü yüzüne çok yakın. Bir şey diyecek, demiyor. Gülümsüyor.', 'feride_sarildi'],
    [N, 'Akşam iniyor. Nermin’in kayıkhaneden çıkıp gülün dibine kadar yürüdüğü saate bir saat var.']],
    next: 'g7' },

  g7: { set: 'mahzen', bolum: 'Akşam', mood: 'gece', on: ['nermin', 'feride'], lines: [
    [N, 'Nermin’in odasında soba yanıyor. Tezgâhın önündeki iki taburenin yanına eski bir sandık getirilmiş. Feride sandığa oturuyor.', 'kuzen_bulusma'],
    [N, 'Nermin Feride’nin el örgüsü kırmızı hırkasına bakıp bir şey anlıyor: karşısında annesinin hırkasını giymiş bir kuzen var.', 'kuzen_bulusma'],
    ['nermin', 'Feride. Küçük Feride. Bana şarkı söyleyen. O hırka... onu halam örmüş olmalı. O ilmekler. Annem de öyle örerdi. Halamdan öğrendim derdi.', 'kuzen_bulusma'],
    [N, 'Feride bir şey demeden Nermin’in elini tutuyor. Kırk yıl bir duvarın iki yanında yaşamış iki kuzen, şimdi bir tezgâhın önünde el ele.', 'kuzen_bulusma'],
    [N, 'Nermin’in odasının eşiğinde Feride duruyor, sana bakıyor. Kimseye söyleme demiştin; bu odaya girmek de söylemek demek.', 'feride_gizli'],
    [N, 'Feride tezgâhın yanında; gözleri kızarık, yüzü yıkanmış. Nermin bir şey sormuyor, bir bardak çay uzatıyor.', 'feride_sarildi'],
    [N, 'Mavi defter tezgâhın üstünde son sayfasında açık: kızların sesinin çıktığı yer.'],
    ['nermin', 'Kızların sesi. Bu evde kızların sesi nereden çıkar? Üç yer biliyorum. Hepsini ben kullandım. Halam da kullanmış olmalı.'],
    ['nermin', 'Bir: basamağın zili. Biri basarsa çalar. Halam yaptı onu, demek. İki: tezgâh. Yirmi bir vuruş buradan başlar. Üç: piyano. Tel. Sesim yukarıda oradan çıkar.'],
    [N, 'Bir zil, bir tezgâh, bir piyano. Leman başladığı yere değil, çıktığı yere demiş.'],
    [N, 'İlk akşam sessiz tuşa basmıştın, ses vermemişti. Sadece içeriden, çok derinden, metal bir şeyin gerildiğini duymuştun.', 'piyano_caldi'],
    [N, 'İlk gece piyanonun içine bakmıştın: tel, çekiç ve bir şeyin binlerce kez sürtünüp parlattığı bir oluk.', 'tel_buldu'],
    [N, 'Nermin halasını anlatırken babasının masasındaki ters çevrilmiş çerçeveden bahsetmişti. O masa salonda mıydı, piyanonun yanında mı?', 'lemani_sordu']],
    ipucu: 'Üç ses, üç yer. Leman birini seçti. Sen birini seçeceksin. Yanlış yer de sana bir şey gösterecek.',
    choices: [
      { t: 'Piyanoya çık. Sessiz tuşun altına bak.', to: 'g7a', set: 'piyano_tahmin', guven: { iz: +1 } },
      { t: 'Üçüncü basamağın zilini incele.', to: 'g7a', set: 'zil_tahmin' },
      { t: 'Nermin’in tezgâhını, eski kirişlerini yokla.', to: 'g7a', set: 'tezgah_tahmin' }] },

  g7a: { set: 'mahzen', mood: 'gece', on: ['nermin', 'feride'], lines: [
    [N, 'Piyanonun kapağını kaldırıyorsun: sessiz tuşun çekici, tel, oluk. Çekicin altındaki ahşap rayda küçük pirinç bir levha. Üstünde: S.H. 1951.', 'piyano_tahmin'],
    [N, 'Levhanın kenarında saç kadar ince bir aralık. Yani bir kapak. Ne tırnak ne bıçak kımıldatıyor. Kilit yok, kulp yok; bir mekanizma var ama neyle açıldığı belli değil.', 'piyano_tahmin'],
    [N, 'Tele dokunuyorsun. Gergin; aşağıda bir yere bağlı. Tel çekilince çekiç kalkıyor. Belki çekiç kalkınca bu levha da...', 'piyano_tahmin'],
    [N, 'Üçüncü basamağı kaldırıp zil telini izliyorsun. Telin duvara girdiği yerde, harcın içinde üstünde S.H. yazan pirinç bir halka. Tel halkadan geçip yukarı, salona gidiyor.', 'zil_tahmin'],
    [N, 'Zilin teli ile piyanonun teli duvarın içinde bir yerde buluşuyor. Bu evin bütün telleri sonunda o salona, o piyanoya çıkıyor.', 'zil_tahmin'],
    [N, 'Tezgâhın kalın ceviz kirişlerini yokluyorsun. Birinde N, birinde L, en altta hepsinden eski bir S kazınmış.', 'tezgah_tahmin'],
    ['nermin', 'Bu tezgâh babaannemin annesinden. Saadet Hanım’dan. Sonra halama, sonra anneme, sonra bana. Ama ses burada başlar. Halam “çıktığı yer” demiş. Benim sesim burada çıkmaz. Burada doğar. Yukarıda çıkar.', 'tezgah_tahmin'],
    [N, 'Her seferinde aynı yere varıyorsun: salon, piyano, sessiz tuş. Leman kâğıdı oraya koymuş, ama nasıl açılır, kim açar?'],
    ['nermin', 'Teli çekmek lazım. Aşağıdan. Benim her gece çektiğim gibi. Belki halam bunu bilerek yaptı. Kâğıdı alacak olan, aşağıdaki kız olmalı. Yukarıdaki değil.'],
    [N, 'Sobada bir odun kayıyor, kıvılcımlar fışkırıp sönüyor. Üçünüz aynı anda sobaya, sonra birbirinize bakıyorsunuz.'],
    [N, 'Feride piyanonun kapağını, çekici, pirinç levhayı düşünüp Nermin’e bakıyor ve bir şey anlıyor.'],
    ['feride', 'Bir kız aşağıdan çekecek. Bir kız yukarıdan çalacak. Annem bana bir şarkı öğretmedi ama sen öğrettin, Nermin. Annem de sana öğretmişti. O şarkının içinde o tuş var mı?'],
    [N, 'Nermin bir an düşünüp yavaşça başını sallıyor; gözleri dolu.'],
    ['nermin', 'Var. Son nota. Hep o notayla biterdi. Ben de hiç çalamazdım, tuş ses vermezdi. Halam şarkıyı o tuşla bitirmiş. Bitmesin diye.']],
    next: 'g8' },

  g8: { set: 'yali', bolum: 'Gece', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Gece yarısına bir saat var, Kerem kapıda. Elleri cepte, kapıyı çalmadan bekliyor. Işık yanınca bile çalmıyor; sen açıyorsun.'],
    [N, 'Bahçede rüzgâr lodosa dönmüş. Kulübenin damındaki teneke bir kez tıkırdayıp susuyor; Salih burada olsaydı kalkıp çivisini çakardı.'],
    [N, 'Kerem’in yüzü yorgun, ceketi yine bir beden büyük ve elleri ilk kez bomboş.'],
    ['kerem', 'Bir şey söylemem lazım. Sabahtan beri söylemem lazım. Söylemezsem bu gece uyuyamam, söylersem belki hiç uyuyamam.'],
    ['kerem', 'İlk hafta. Tayfun Bey beni yemeğe çağırmıştı, hatırlıyor musun? Gitmedim demiştim. Gittim. İlk hafta gittim. Bir kere.'],
    ['kerem', '“Evde hak iddia edecek biri var mı?” dedi. Ben de güldüm. Bekçi her sabah mahzene bir tepsi indiriyor dedim. Basamağın altında bir kutu var dedim. Eğlenceli bir hikâye diye anlattım. Kedi sanıyordum. Herkes kedi sanıyordu.'],
    ['kerem', 'Sonra her şey başladı. Mimar. İzler. Salih Usta’nın kalbi. Ben başlattım. Bir yemekte. Bir eğlenceli hikâyeyle.'],
    [N, 'Mesajı zaten okumuştun, Kerem biliyor. Yine de anlatıyor; başkası görmüş olsa da yarayı kendi eliyle açmak isteyen biri gibi.', 'kerem_yuzles'],
    [N, 'Mesajı gizlice okumuştun; Kerem bilmiyor. Ya da biliyor. O anlatıyor, sen zaten biliyorsun, ikiniz de susuyorsunuz.', 'keremi_izledi'],
    [N, 'Sabah telefonuna bakmamıştın. Kerem belki o yüzden itiraf ediyor; güveni hak etmek için önce kırmak gerekirmiş gibi.', 'kereme_guven'],
    [N, 'Hastanede ona Teras’ı araştırma işini vermiştin. Belki o yüzden burada: işin ortasında, önce kendi kirini temizlemek istiyor.', 'kerem_arastir'],
    ['kerem', 'Komisyon. Annemin evi. Tayfun Bey her mesajda yazıyor. Komisyonun güvende. Ben bir kere bile cevap vermedim. Ama silmedim de. Neden silmedim, bilmiyorum.']],
    ipucu: 'Kerem kapında, elleri boş. Affedersen bir dost, soğuk kalırsan bir mesafe, ona bir iş verirsen bir ortak kazanırsın.',
    choices: [
      { t: '“Anlattığın için sağ ol. Geç, otur.”', to: 'g8a', set: 'kerem_affedildi', guven: { kerem: +1 } },
      { t: '“Salih Usta hastanede, Kerem. Bir hikâye yüzünden.”', to: 'g8a', set: 'kerem_soguk', guven: { kerem: -1 } },
      { t: '“Düzeltmenin bir yolu var. Teras’ı ve Tayfun’u bul. Belgeyle.”', to: 'g8a', set: 'kerem_gorev', guven: { kerem: +1 } }] },

  g8a: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Kerem piyanonun taburesine oturup bir şey diyecekken sessizce, kısa kısa ağlamaya başlıyor. Ellerini yüzünden çekince gözleri kızarık ama gülüyor.', 'kerem_affedildi'],
    ['kerem', 'Bir haftadır ilk kez nefes alıyorum. Annem derdi ki suçunu söyleyen yarı temizlenir. Öbür yarısını sen temizledin.', 'kerem_affedildi'],
    [N, 'Kerem’in yüzü düşüyor. Başını sallıyor ve bir şey söylemeden, içeri girmeden kapının eşiğinde bir süre kalıyor.', 'kerem_soguk'],
    ['kerem', 'Haklısın. Bir hikâye yüzünden. Ben hikâyeleri severim. Evlerin hikâyelerini. İlk kez bir hikâye birini hastaneye soktu. Bunu biliyorum. Bilmeye devam edeceğim.', 'kerem_soguk'],
    [N, 'Arabasının kapısını açıyor ama binmiyor; dirseklerini kapıya dayayıp yalıya bakıyor. Sonra motor çalışıyor ama araba yokuşun başında duruyor. Gitmiyor.', 'kerem_soguk'],
    [N, 'Kerem’in gözleri parlıyor: bir iş, bir dosya, bildiği bir şey. Telefonunu çıkarıp Zeynep’in adını buluyor.', 'kerem_gorev'],
    ['kerem', 'Teras’ın ortakları. Tayfun’un şirketleri. Orhan’ın teknesinin ruhsatı. Bir de... Tayfun’un mesajlarını silmeyeceğim. Hiçbirini. Bir avukatın işine yarar. Belki bu yüzden silmemişim.', 'kerem_gorev'],
    ['kerem', 'Zeynep yarın sabah büroda. Gel benimle. Ve annemin yanına da uğramamız lazım. Annem seni görmek istiyor. Bir haftadır senden bahsediyorum. Sesimden anlamış bir şeyleri.', 'kerem_gorev'],
    [N, 'İskele tarafında bir şey kıpırdıyor, Kerem de görüyor. Feride’nin evinin camında bir ışık. Oysa Feride saatlerdir burada, mahzende.'],
    [N, 'Kerem gözlerini kısıp “Feride’nin evinde kimse yok” diyor, “değil mi? Kimse yok.” Cümleyi ikinci kez söylerken sesi inceliyor.'],
    [N, 'Işık bir pencereden ötekine geçiyor. Bir el feneri bu; Feride’nin evinin içinde biri dolaşıyor.']],
    next: 'g9' },

  g9: { set: 'kuzguncuk_oda', bolum: 'Gece yarısı', mood: 'gergin', on: ['feride', 'kerem'], son: true, lines: [
    [N, 'Mahzenden Nermin’in sesi yükseliyor; merdivenin başına gelmiş, otuz yılda ilk kez bağırıyor: “Ne oldu?” Cevap veremiyorsunuz, koşuyorsunuz.'],
    [N, 'Feride önde koşup bahçe duvarını aşıyor, lastik çizmeleri çamurda kayıyor; Kerem arkasından, sen de onun arkasından.'],
    [N, 'Yalının köşesinde, arka camı yelken çıkartmalı beyaz bir araba farlarını yakmadan kalkıyor ve yokuşun öbür tarafından karanlığa karışıyor.'],
    [N, 'Feride’nin kapısı aralık, kilidin çevresinde taze çizikler. Feride kapıyı itiyor, içerisi karanlık, düğmeye basıyor.'],
    [N, 'Oda darmadağın: kitaplar yerde, sözlüklerin sırtı kırık, halı kaldırılmış, çekmeceler boşaltılmış.'],
    [N, 'Annesinin kutuları açık, fotoğraflar yerlerde. Ama rüzgâr seçerek savurmaz: Çengelköy kutusu boş, L. 1969 yok, iskeledeki genç kadın yok, Sevim’in nüfus fotokopisi yok.'],
    [N, 'Biri Leman’ın bütün fotoğraflarını almış, sadece onunkileri. Feride’nin karnesi yerde; almamış bile. Karnede anne aranmaz.'],
    [N, 'Feride mavi defter için kitaplığa koşuyor. Sözlükler yerde, arkası boş. Feride’nin dizleri bükülüyor.', 'feride_gizli'],
    [N, 'Mavi defter Nermin’in odasında, tezgâhın üstünde kaldı. Bu gece bir kuzene gitmek bir defteri kurtardı.', '!feride_gizli'],
    [N, 'Dikiş kutusu yerde, kapağı kırık, yumaklar halıya dağılmış, kadife bölme boş. Anahtar zaten burada değildi ama biri burada aramış.'],
    ['feride', 'Annem. Annemi çaldılar. Fotoğraflarını. Kırk yıl bu evde yaşadı. Kimse onu tanımadı. Şimdi tanıyan biri gelip onu götürdü.'],
    [N, 'Kerem polisi aramak için telefonu çıkarıyor, Feride elini üstüne koyup başını sallıyor. Polis gelirse sorular gelir; sorular gelirse mahzen, sarnıç, saklanan bir kadın. Tayfun’un istediği her şey.'],
    [N, 'Pencerenin yanında Feride’nin annesinden kalma gümüş çerçeveli ayna. Bakınca kendini, arkanda Feride’yi, Kerem’i, darmadağın odayı görüyorsun.'],
    [N, 'Ve aynanın camının tam ortasında, yüzünün olduğu yerde, tek bir hareketle çizilmiş kalın, kesin, mavi bir daire var.'],
    [N, 'Üçüncü basamaktaki dairenin aynısı: bir ölçü noktası, bir koordinat. Bu gece biri Feride’nin evini de bir plana işledi.'],
    [N, 'Kerem aynaya bakıyor, yüzü bembeyaz, ve fısıldıyor: “Bunu ben yaptım. Bir yemekte. Bir hikâyeyle.”', 'kerem_soguk'],
    [N, 'Kerem aynaya, sonra telefonuna bakıp Zeynep’e yazıyor: “Yarın sabah yedide. Acil.” Elleri titremiyor.', '!kerem_soguk']],
    gelecek: 'Gelecek bölüm: Piyanonun İçi. Biri Leman’ı Feride’nin evinden çaldı. Ama asıl kâğıt hâlâ bir piyanonun içinde. Ve yabancının listesinde sıradaki yer orası olabilir.' }
} };
