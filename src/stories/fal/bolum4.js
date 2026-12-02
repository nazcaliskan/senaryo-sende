import { N } from '../_ortak.js';

// Sihr-i Fincan · 1. sezon · Bölüm 4: "Raftaki Şişeler"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: pazar sabahı anneannenin anlattıkları (Ocak, gümüş) -> Ece'nin apartmanı, gelmeyen kamyonet, Ece'nin itirafı (pirinç dileği) ->
// Köpük kafe, Arda ve pirinç cezvenin kuralı -> Kaan kafeye gelir, kart -> akşam Defne kapıda, fincanı istiyor ->
// sahil yolunda Gümüş Fincan Gazinosu, Lâl Hanım'ın şarkısı ve kayıp kelimelerin rafı -> Ocak'ın ilk oturumu, suçlama ->
// Bitiş (son: true): Ocak'ın döküm cezveli temsilcisi şapkasını çıkarır: Nurhan Hoca. Yedi gün süre.
//
// Yeni kurallar (bu bölümde açılır):
//  8. Gümüş saklar: kurumuş bir dileğin aldığı kelime yok olmaz, telveyle gider ve şehirdeki gümüş cezvenin dibine çöker.
//     Lâl Hanım her kelimeyi küçük bir cam şişede saklar. Bir kelime ancak "kelimeye kelime" geri verilir.
//  9. Pirinç bekletir: pirinç cezvede tutulan dilek bir şeyi erteler. Bedelini hemen almaz; dilek bitince, dileyenin
//     o güne kadar söylemediği en önemli kelimeyi alır. Dilek, dileyen kendi ağzıyla "yeter" deyince biter.
// 10. Yedi ocak: şehirde yedi cezve ailesi var. Ocak'ın tek yasası: büyü herkesin önünde yapılmaz.
//
// YENİ KARAKTERLER (bu bölümün cast'ında): arda (Arda, Köpük kafenin barista'sı, pirinç cezve ailesi), lal (Lâl Hanım),
//   hoca (Nurhan Hoca, döküm cezve ailesi; bölüm sonunda ortaya çıkar).
// Mekânlar: oda, apartman (Ece'nin apartmanı), kafe (Köpük), gazino (Gümüş Fincan Gazinosu, sahil yolu).
//
// Önceki bölümlerden okunan bayraklar: anne_geliyor, tek_basina, defne_ortak, zorla, kaanla_aldi, ozur_yazi, ozur_sen, kapi_sustu,
//   ece_her_sey, ece_habersiz, gitme_dedi, kahve_sozu, boncuk, flort_kacti, defne_ben, dolap, olmaz, dilek_titreme, dilek_korku,
//   dilek_ses, tasinma_acik, hepsini_yazdi, kaan_sorgu, anne_kelime.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   anneye_kart / karti_sakla / ocak_soru         sabah, kart
//   ece_kizdin / ece_sarildin / ece_ortak          Ece'nin itirafına tepki
//   arda_flort / arda_is / ece_icin                Arda'yla ilk karşılaşma
//   kaanla_otur / arda_kalsin / masa_dort          Kaan kafeye girince
//   kaan_yalan_fark / kaan_guven / kart_kaana      Kaan kartı görünce
//   fincan_defneye / fincan_bende / defne_davet    Defne fincanını isteyince
//   lal_olmaz / lal_sure / sise_gordu              Lâl Hanım'ın teklifine cevap
//   suc_bende / defneyi_korudu / defneyi_gosterdi  Ocak'ın suçlamasına cevap
// Güven/ilişki: anne, ece, kaan, defne, arda.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum4 = {
  start: 'd1',
  nodes: {
    d1: { set: 'oda', bolum: 'Bölüm 4 · Raftaki Şişeler', mood: 'safak', on: ['anne'], delil: 'kartvizit', lines: [
      [N, 'İki fincanın dibinde simsiyah, kupkuru bir telve var; bütün gece ıslak olmamış, sanki hiç ıslak olmamış gibi.'],
      [N, 'Pazar sabahı kese yastığının yanında ağzı açık duruyor; cezve yuvasında, iki mineli fincan yan yana. Elli yıl sonra ilk kez ikisi de aynı kadifenin içinde, ev arkadaşı gibi.'],
      [N, 'Fincanları dün gece eve kadar avucunda taşıdın ve yokuşu çıkarken bir kez bile ısınmadılar. Şimdi bile parmağını değdirince bir kış sabahının musluğu gibi soğuklar.'],
      [N, 'Dün gece anneannen yokuşu senin kolunda, her adımda bir kez durarak çıktı. Kapıya gelince dönüp yokuşun sonuna, yeşil kapıya baktı, sonra tek kelime etmeden yattı.', 'anne_geliyor'],
      [N, 'Dün gece eve döndüğünde anneannenin penceresi hâlâ aydınlıktı ve kapısını çalmadın. Sabaha karşı radyonun sesi kesildi ve ancak o zaman uyuyabildin.', 'tek_basina'],
      [N, 'Defne dün gece yokuşun başında senden ayrılırken kesenin ipine, kendi fincanının durduğu yere bir kez dokundu. Sonra kurdelesini düzeltip karanlığa yürüdü.', 'defne_ortak'],
      [N, 'Defne dün gece yokuşun başında sana yetişemedi, ya da yetişmek istemedi. Telefonunda ondan gece üçte gelmiş tek bir mesaj var: “Bu kişinin fincanı sende.” Noktası bile var; Defne kriz anında bile noktalamadan vazgeçmiyor.', 'zorla'],
      [N, 'Kaan dün gece seni kapına kadar bıraktı ve kesenin bağı hâlâ ikinizin parmağına dolanmış gibi. Kapıda “Yarın” dedi; bugün o yarın.', 'kaanla_aldi'],
      [N, 'Tabağın üstünden aldığın kart şimdi komodinin üstünde duruyor; krem rengi, kenarları yaldızlı, üstünde Gümüş Fincan Gazinosu, arkasında ortasından çizilmiş küçük bir kalp.'],
      [N, 'Mutfağa indiğinde anneannen masanın başında, önünde dizili dokuz zeytin çekirdeğiyle oturuyor. Ama bu sabah çay bardağı boş; çay koymayı unutmuş, ki bu evde bir mucize sayılır.'],
      ['anne', 'Otur kuzum. Bir şey sormadan önce otur. Ayakta sorulan sorunun cevabı da ayakta kalır.'],
      [N, 'Oturuyorsun. Anneannen gözlüğünü çıkarmıyor ve bunu ilk kez fark ediyorsun: korktuğu zaman gözlüğünü silmiyor, siper gibi takılı tutuyor.'],
      ['anne', 'Dün gece o kadını gördün. Ben gördüm, ya da pencereden gördüm, aynı şey. Elli yıl oldu. Hâlâ aynı yürüyüş. Kaldırıma kendi malıymış gibi basar.'],
      ['anne', 'Bir şey söyleyeceğim, sen de unutma. Bu şehirde cezvesi olan tek aile biz değiliz. Hiç olmadık.'],
      [N, 'Kartın cebinde durduğunu biliyorsun, anneannen de biliyor; gözü bir an cebine kayıyor, sonra dokuz çekirdeğe dönüyor.']],
      ipucu: 'Anneannen bildiklerini sıraya koyuyor. Kartı gösterirsen sıra değişir; saklarsan o sırayı o seçer; doğrudan sorarsan cevabın en büyüğünü alırsın.',
      choices: [
        { t: 'Kartı masaya, dokuz çekirdeğin yanına koy', to: 'd1b', set: 'anneye_kart', guven: { anne: +1 }, toast: 'Anneannen kartın arkasını çevirdi.' },
        { t: 'Kartı cebinde tut: “Kim o kadın anneanne?”', to: 'd1b', set: 'karti_sakla', guven: { anne: -1 } },
        { t: 'Kadını bırak, asıl kelimeyi sor: “Ocak ne demek?”', to: 'd1b', set: 'ocak_soru', guven: { anne: +1 } }] },

    d1b: { set: 'oda', mood: 'safak', on: ['anne'], lines: [
      [N, 'Anneannen kartı parmağının ucuyla çevirip arkasındaki çizik kalbe bakıyor. Elleri durmuyor ama yüzü bir fotoğraf gibi donup kalıyor.', 'anneye_kart'],
      ['anne', 'Bu kalbi sapa ben kazıdım. On altı yaşında, Nermin’in saç tokasıyla. Ortasındaki çiziği ben atmadım. Bir sabah uyandım, oradaydı.', 'anneye_kart'],
      ['anne', 'Kimin attığını elli yıldır bilmiyorum. Şimdi bir kartın arkasında görüyorum. Kim çizdiyse, çizmeyi sevmiş demek.', 'anneye_kart'],
      [N, 'Anneannen cevap vermiyor; avucunu açıp bekliyor. Kartı cebinden çıkarıp avucuna koyuyorsun ve bakmadan geri veriyor; bakmasına gerek yokmuş.', 'karti_sakla'],
      ['anne', 'O kadının adını söylemem. Söylesem de bir şey değişmez. Kendine Lâl diyor. Lâl, bilir misin, dilsiz demek. Hiç susmayan bir kadına güzel bir ad.', 'karti_sakla'],
      ['anne', 'Ocak. Güzel soru. Annem bana sormadan söylemişti, ben sana sorunca söylüyorum. İlerleme var.', 'ocak_soru'],
      ['anne', 'Ocak, cezvesi olan ailelerin adı. Hepsinin birden. Yedi aile. Her biri bir maden. Her madenin bir huyu var.', 'ocak_soru'],
      ['anne', 'Bakır yapar, kuzum. Söylediğini yapar, kelimesi kelimesine. Bunu öğrendin. Pirinç bekletir. Döküm unutturur. Gümüş saklar.'],
      ['anne', 'Gerisini annem de bilmezdi. Biri camdan, biri topraktan derlerdi. Biri hiç konuşmaz derlerdi. Masal gibi. Masal değil.'],
      [N, 'Gümüş saklar; anneannen bunu söylerken sesi alçalıyor, bir sırrı değil, bir hırsızlığı anlatır gibi.'],
      ['anne', 'Bir dilek kuruyunca bir kelime alır. Sen de biliyorsun artık. Ama o kelime yok olmaz kuzum. Telveyle gider. Fincan yıkansa suyla gider. Nereye giderse gitsin, sonunda bir yere çöker.'],
      ['anne', 'Şehirde bir gümüş cezve var. Kayıp kelimeler suyun dibindeki taş gibi ona çöker. O kadın da onları toplar. Elli yıldır toplar.'],
      [N, 'Anneannen boş bardağını tabağa koyuyor ve bardak tabağa değmeden bir an havada kalıyor; bu sabahki ikinci sessizlik.'],
      ['anne', 'Benim kelimem de orada. Hayır kelimen de. Ece’nin adı da, bana söylemedin ama ağzının boşluğundan biliyorum.', 'dilek_titreme'],
      ['anne', 'Benim kelimem de orada. Hayır kelimen de. Ece’nin adı da, bana söylemedin ama ağzının boşluğundan biliyorum.', 'dilek_korku'],
      ['anne', 'Benim kelimem de orada. Senin hayır kelimen de. Belki başkalarınınki. Belki bütün mahallenin.', '!dilek_titreme'],
      ['anne', 'Bir de Ocak’ın tek bir yasası var. Büyü herkesin önünde yapılmaz. Dün gece dört yüz kişinin önünde yapıldı. Ocak bunu duymuştur. Ocak her şeyi duyar.'],
      [N, 'Çaydanlık fokurdamaya başlıyor ama anneannen kalkmıyor; sen kalkıp iki bardak çay koyuyorsun. Bardağını önüne koyunca elini bileğine koyuyor; parmakları soğuk.'],
      ['anne', 'Gitme demeyeceğim. Diyemem zaten, senin hayırın gibi benim de bazı kelimelerim tutuk. Ama yalnız gitme.'],
      [N, 'Telefonun titriyor: bu sabah üçüncü kez Ece. Dün geceki cümlesi hâlâ kulağında çınlıyor; kamyonet gelmeyecek, ben bir şey yaptım.']],
      next: 'd2' },

    d2: { set: 'apartman', bolum: 'Pazar sabahı · Ece’nin apartmanı', on: ['ece'], lines: [
      [N, 'Ece’nin apartmanının önü bir pazar yeri gibi; kaldırımda üstlerine keçeli kalemle yazı yazılmış koliler dizili: Mutfak, Kitap, Ece kırılır.'],
      [N, 'Son koliye bakıp bir an duruyorsun: Ece kırılır. Annesi mutfak eşyaları için yazmış olmalı, ama yazı Ece’nin; kimseye söylemeden bir koliye kendini yazmış.'],
      [N, 'Kamyonet yok, yerinde Ece’nin babasının kaputu açık eski arabası var. Babası kolları dirseğine kadar sıvalı, motorun içine eğilmiş; bir şeyleri sökmüş ve yerine takamıyor.'],
      [N, 'Ece’nin annesi apartman kapısının eşiğinde telefonla konuşuyor: “Nasıl olur? Dün sabah her şey yolundaydı.” Sonra daha alçak sesle: “Peki. Peki. Bekleriz.”'],
      [N, 'Ece merdivenin üçüncü basamağında oturuyor; lacivert elbise yok artık, eşofman, kalın çorap ve tepesinde dağınık bir topuz var. Elinde ısırılmamış bir simit duruyor.'],
      [N, 'Seni görünce ayağa kalkmıyor, yanındaki basamağa iki kez vuruyor; otur demek. Oturuyorsun ve simidi ikiye bölüp büyük yarısını sana uzatıyor, her zamanki gibi; dünya yıkılsa bu kural yıkılmaz.'],
      ['ece', 'Kamyonetçi aradı. Kamyonet yolda kalmış. Sonra İzmir’deki ev sahibi aradı. Evin su borusu patlamış, alt kata su basmış. Sonra babamın arabası çalışmadı. Hepsi bir saat içinde.'],
      ['ece', 'Annem “Allah’tan” diyor. Babam “Bu ne biçim şans” diyor. Ben hiçbir şey demiyorum. Çünkü biliyorum.'],
      [N, 'Ece simidin susamlarını tek tek ayıklıyor ve parmakları titremiyor; bu kötü bir işaret, çünkü Ece’nin parmakları yalnızca bir kararı çoktan verdiğinde titremez.'],
      ['ece', 'Dün saat beşte, sen Nermin Hanım’ın kapısındayken, ben çarşıya indim. Sahil yolunun köşesindeki kafeye. Köpük. Bilirsin. Hani camında köpükten bir bulut çizili olan.'],
      ['ece', 'Ağlıyordum. Tezgâhtaki çocuk bana bir kahve yaptı. Sarı, eski bir cezvede. Pirinç dedi. “Bunu içerken bir şey dile ama dikkatli dile” dedi. Ben dikkatli değildim.'],
      [N, 'Ece’nin sesi kısılıyor, sonra kendini toplayıp simidi dizine koyuyor ve iki elini sahneye çıkmadan önceki gibi birbirine kenetliyor.'],
      ['ece', 'Fincana dedim ki: Taşınmamız ertelensin.'],
      [N, 'Ertelensin; ama ne kadar? Bir gün mü, bir ay mı, bir ömür mü? Ece kelimeyi söylerken hiç süre söylememiş; kelimesi kelimesine.'],
      [N, 'Aklına yokuşun sonundaki beyaz çizgi geliyor; elli yıllık bir hiç, bir kızın ağzından çıkmış tek bir kelime. Ve şimdi kaldırımdaki koliler, açık bir kaput, patlamış bir boru.'],
      [N, 'Ece’ye her şeyi anlatmıştın, bu yüzden neyi bildiğini biliyor. Gözleri senin gözlerinde; Nermin Hanım’ı gördüğünü biliyor.', 'ece_her_sey'],
      [N, 'Ece bilmiyor, sen hiç anlatmadın. Ama dün gece telefonda ben bir şey yaptım derken senin de bir şey yaptığını biliyordu; arkadaşlar böyle bilir, istihbarat teşkilatları kıskansın.', 'ece_habersiz'],
      [N, 'Kulisteki soruyu hatırlıyorsun, gitmesen olmaz mı. Ece de hatırlıyor; bir an sana bakıyor ve bakışında bir suçlama var: sen istedin.', 'gitme_dedi'],
      ['ece', 'Bir şey söyle. Kız, sarıl, ne yaparsan yap. Ama bir şey yap. Bu sessizlik kolilerden ağır.']],
      ipucu: 'Ece’nin dileği senin dileklerine benziyor. Ona nasıl bakarsan, o da kendine öyle bakacak.',
      choices: [
        { t: 'Kız: “Ne yaptığını biliyor musun? Yokuşun sonunda elli yıllık bir hiç var!”', to: 'd2b', set: 'ece_kizdin', guven: { ece: -1 }, toast: 'Ece simidi yere bıraktı.' },
        { t: 'Hiçbir şey söyleme, kolunu omzuna at', to: 'd2b', set: 'ece_sarildin', guven: { ece: +1 } },
        { t: 'Elini tut: “Ben de yaptım. Sen de yaptın. Bunu ikimiz çözeceğiz.”', to: 'd2b', set: 'ece_ortak', guven: { ece: +1, anne: +1 }, toast: 'Ece serçe parmağını serçe parmağına doladı.' }] },

    d2b: { set: 'apartman', on: ['ece'], lines: [
      [N, 'Sesin merdiven boşluğunda yankılanıyor. Ece’nin babası kaputun altından başını kaldırıp ikinize bakıyor, sonra yine motora dönüyor. Ece yanakları al al, simidi basamağa bırakıyor.', 'ece_kizdin'],
      ['ece', 'Biliyorum. Biliyorum, tamam mı? Bu sabah dört kere aynanın karşısında kendime bağırdım. Sen beşinci oldun. Teşekkürler.', 'ece_kizdin'],
      [N, 'Ece kalkıp iki basamak çıkıyor, sonra geri inip yanına oturuyor; kızgın ama gitmiyor. Ece hiçbir zaman kızgınken gitmez; bu onun en kötü ve en güzel huyu.', 'ece_kizdin'],
      [N, 'Kolunu omzuna atıyorsun. Ece önce kaskatı, sonra başını omzuna yaslıyor; saçının topuzu çenene batıyor ama kıpırdamıyorsun.', 'ece_sarildin'],
      ['ece', 'Böyle durursak kamyonet belki hiç gelmez. Şaka. Şaka yaptım. Kötü şaka. Dur, kalkma.', 'ece_sarildin'],
      [N, 'Ece’nin serçe parmağı seninkine doluyor; ilkokulda bir sözü böyle mühürlerdiniz. En son ne zaman yaptığınızı ikiniz de hatırlamıyorsunuz.', 'ece_ortak'],
      ['ece', 'İkimiz. Tamam. Bir kişi bir fincan, iki kişi iki fincan. Matematik bu. Nurhan Hoca gurur duyardı.', 'ece_ortak'],
      [N, 'Ece’nin babası arabanın kapısını çarpıyor, kapı kapanmayıp geri açılıyor; bir daha çarpıyor, yine açılıyor. Adam alnını arabanın tavanına dayayıp öylece kalıyor; pirinç küçük şeyleri ne kadar inatla bozabiliyor.'],
      ['ece', 'Babam bir haftadır uyumuyor. İzmir’deki işe pazartesi başlayacaktı. Başlayamazsa başkasını alacaklar. Bunu dün öğrendim. Dilekten sonra.'],
      [N, 'Ece bunu söylerken babasına bakmıyor, kolilere bakıyor; Ece kırılır yazan koliye.'],
      ['ece', 'Kafedeki çocuk bir şey daha dedi. Pirincin bedeli şimdi alınmaz, dedi. Sonra alınır. Ne zaman diye sordum. “Yeter dediğinde” dedi. Ne demek bu, bilmiyorum.'],
      [N, 'Ece deneme yapar gibi ağzını açıp kapatıyor. “Bak, bütün kelimelerim yerinde. Ben, sen, hayır, Ece, simit. Hepsi burada.” Sevinmesi gerekirken sevinmiyor.'],
      [N, 'Telefonun titriyor; bilinmeyen bir numaradan tek satırlık bir mesaj: “Köpük’te bekliyorum. Kahve benden. Fincanlarını getir. A.”'],
      [N, 'Ekranı Ece’ye çeviriyorsun, Ece kaşlarını kaldırıyor. “A. Arda. Kafedeki çocuk. Numaranı ben vermedim.” Bir an susuyor: “Galiba ben verdim. Ağlarken her şeyi veriyorum.”'],
      ['ece', 'Ben gelemem. Annem beni kolilerin başına diktirdi. Sen git. Ama dikkat et. Çok tatlı konuşuyor. Tatlı konuşan çocuklar acı kahve yapar.']],
      next: 'd3' },

    d3: { set: 'kafe', bolum: 'Öğle · Köpük', on: ['arda'], lines: [
      [N, 'Köpük, sahil yolunun çarşıya döndüğü köşede duruyor. Camına beyaz boyayla bir köpük bulutu çizilmiş ve bulutun bir yanı yağmurdan akmış, gözyaşı gibi.'],
      [N, 'İçerisi küçük ve sıcak: beş masa, birbirine hiç uymayan sandalyeler, duvarda on biri yedi geçe durmuş, hiç çalışmamış gibi duran eski bir saat. Tavandan sarı ampuller sarkıyor.'],
      [N, 'Tezgâhın arkasındaki rafta her biri başka desende yüzlerce fincan var. Ortada, rafın en görünen yerinde sarı, mat, tombul bir cezve duruyor; pirinç, sapına kırmızı bir kurdele bağlanmış.'],
      [N, 'Tezgâhın arkasında on yedi, belki on sekiz yaşında bir çocuk var. Kızıl kahverengi bir önlük, sıvalı kollar, bileğinde dövme gibi duran bir kahve lekesi; saçı kıvırcık ve bir tutamı alnına düşüyor.'],
      [N, 'Sen içeri girerken bir fincanın içine bakıyor ve başını kaldırmadan konuşuyor.'],
      ['arda', 'Orta. Şekerli ama çok değil. Kahveyi orta içen insan kararsızdır derler. Ben öyle demem. Ben, dengeli derim.'],
      [N, 'Başını kaldırıyor; gözleri koyu, gülüşü bir tarafa kaymış. Seni görünce gülüşü kaymayı bırakıp dosdoğru yerine oturuyor ve bu, itiraf etmek gerekirse, biraz etkileyici.'],
      ['arda', 'Ben Arda. Bu dükkân annemin. Cezve babaannemin. Kahve de, şimdilik, benim. Sen de {ad} olmalısın. Bakır cezvenin yeni sahibi. Otur, ayakta konuşulmaz.'],
      [N, 'Anneannenin cümlesi kulağında: ayakta sorulan sorunun cevabı da ayakta kalır. Tezgâhın önündeki yüksek tabureye oturuyorsun.'],
      [N, 'Arda raftaki cezveye değil, ocağın yanındaki ikinci, sıradan cezveye uzanıyor. Kahveyi, şekeri, suyu ölçüyor; her hareketi bir dans adımı gibi sayılı.'],
      ['arda', 'Merak etme, bu büyüsüz. Büyülüsünü sana yapmam. Dün bir kıza yaptım, bak ne oldu. Kamyonet yolda kaldı, değil mi? Su borusu patladı. Babasının arabası.'],
      ['arda', 'Pirinç böyle. Kaba değildir. Hiçbir şeyi kırmaz. Sadece işleri biraz geciktirir. Bir boru, bir lastik, bir imza. Küçük şeyler. Çok küçük şeyler. Hiç durmadan.'],
      [N, 'Kahve önüne geliyor; köpüğü kusursuz, fincan büyüsüz, beyaz ve kulpu biraz eğri. Bir yudum alıyorsun; gerçekten orta, gerçekten dengeli.'],
      [N, 'Arda kollarını tezgâha dayıyor ve yüzü yüzüne bir karış kalıyor. Fincanının dibine bakmak için değil, gözlerine bakmak için eğildiği belli; bu çocuk flörtü kahveyle aynı ölçüde demliyor.'],
      ['arda', 'Bitirince ters çevir. Büyüsüz falına bakayım. Büyüsüz fal daha dürüsttür. Hiçbir şey olmaz, sadece söyler.']],
      ipucu: 'Arda bir şey satıyor, ama ne olduğunu sen seçeceksin. Gülümsersen kapı aralanır, ciddi durursan bilgi gelir, Ece’yi sorarsan Ece’ye bir adım yaklaşırsın.',
      choices: [
        { t: 'Fincanı ters çevir: “Bakalım. İçinde bir A var mı?”', to: 'd3b', set: 'arda_flort', guven: { arda: +1 }, toast: 'Arda’nın gülüşü yine yana kaydı.' },
        { t: 'Fincanı kenara it: “Fal değil. Kural anlat.”', to: 'd3b', set: 'arda_is', guven: { anne: +1 } },
        { t: 'Kahveyi bitirmeden sor: “Ece’nin dileğini nasıl bitiririz?”', to: 'd3b', set: 'ece_icin', guven: { ece: +1 } }] },

    d3b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Fincanı ters çeviriyorsun. Arda bir süre bekleyip fincanı kaldırıyor ve dibine uzun uzun bakıyor; kaşları bir kalkıyor, bir iniyor.', 'arda_flort'],
      ['arda', 'Bir A yok. Ama bir K var. Ne yazık. K’nin yanında bir kuş var, kanatları açık. Biri gidiyor, biri dönüyor. Bir de kapı. Hep kapı, bu mahallede herkesin falında kapı.', 'arda_flort'],
      ['arda', 'Neyse. A’lar sonradan gelir. Fal geç kalanları sevmez ama ben severim.', 'arda_flort'],
      [N, 'Arda fincanı yavaşça kenara koyuyor; gülüşü siliniyor, yerine bir dükkân sahibinin yüzü geliyor. Bir tezgâhı yıllardır kollayan birinin yüzü, on yedi yaşında.', 'arda_is'],
      ['arda', 'Kural. Tamam. Annem de böyle. Kuralsız kahve içmez. Dinle o zaman.', 'arda_is'],
      [N, 'Arda bir an duruyor ve sana değil, Ece’nin dün oturduğu pencere kenarındaki masaya bakıyor; masanın üstünde hâlâ buruşturulmuş bir peçete var.', 'ece_icin'],
      ['arda', 'Ben de bunu soruyorum kendime. Dün gece uyuyamadım. Bana inan, ilk defa bir müşteri için uyuyamadım. Normalde kendim için uyuyamam.', 'ece_icin'],
      ['arda', 'Pirinç bekletir. Bunu bil. Bakırınki gibi bir şeyi yapmaz; bir şeyi yapılmaktan alıkoyar. Bir yolculuğu, bir vedayı, bir kapanışı. Yapmaz, bekletir.'],
      ['arda', 'Bedeli de bekletir. Dileyen dilediği an bir şey kaybetmez. Dilek bitince kaybeder. O zamana kadar söylemediği en önemli kelimeyi.'],
      [N, 'O zamana kadar söylemediği en önemli kelime. Ece’nin yüzü gözünün önüne geliyor; Ece’nin söylemediği bir kelime var mı? Var, herkesin var.'],
      ['arda', 'Dilek de dileyen yeter deyince biter. Kendi ağzıyla. Kimse onun yerine diyemez. Ben diyemem, sen diyemezsin, annesi diyemez. Ece yeter der, kamyonet gelir. Ve bedel gelir.'],
      ['arda', 'Demezse? Babaannem bir adam bilirdi. Düğününü ertelemek için içmiş. Kırk yıl sonra hâlâ nişanlıydı. Nişanlısı da kırk yıl bekledi. Sonra bekleme işini bıraktı, ölüm geldi.'],
      [N, 'Arda bunu söylerken eli tezgâhın üstündeki bezde, lekesiz bir yeri durmadan siliyor.'],
      ['arda', 'Ece’ye bir söz verdim. Dün. Ağlarken. Ona dedim ki: bir şey olursa senin arkadaşını bulurum. Bakırlı olanı. O sana yardım eder.'],
      ['arda', 'Bir de sana söylenmesi gereken bir şey var. Bu gece Ocak toplanıyor. Kartı aldın, biliyorum. Bütün Ocak biliyor. Dün gece dört yüz kişinin önünde bir dilek tutuldu.'],
      [N, 'Kafenin kapısının zili çınlıyor; içeri soğuk bir hava giriyor, arkasından da tanıdık bir nane kokusu.']],
      next: 'd3c' },

    d3c: { set: 'kafe', on: ['arda', 'kaan'], lines: [
      [N, 'Kapıda Kaan duruyor; ceketinin yakası yine bir yandan içe kıvrık, saçı yine aynaya bakmadan taranmış. Önce seni, sonra Arda’yı, sonra Arda’nın sana bir karış eğik duran omuzlarını görüyor.'],
      [N, 'Kaan’ın yüzünde bir şey kıpırdıyor; kıskançlık değil, daha eski bir şey, bir yarışa geç kalmış birinin yüzü.'],
      ['kaan', 'Seni evde bulamadım. Annen “Çarşıya indi” dedi. Ben de… indim.'],
      ['arda', 'Kaan. Yeşil kapının torunu. Seni tanıyorum. Sade, şekersiz, acele. Geçen hafta üç kere geldin, üçünde de pencereden yokuşa baktın.'],
      [N, 'Kaan cevap vermiyor. Bileğinde boncuk yok, yerinde bir iz var ve parmaklarıyla izi yokluyor.'],
      [N, 'Bileğinde senin bağladığın bağcık, Ece’nin kopan bağcığının yarısı duruyor. Kaan farkında olmadan onu saat yönünde, durmadan çeviriyor.', 'boncuk'],
      [N, 'Kahve sözün aklına geliyor: bu gece her şey bitince benimle bir kahve iç, büyüsüz. Her şey bitmedi, ama işte bir kafedesiniz.', 'kahve_sozu'],
      ['kaan', 'Kahve sözün vardı. Her şey bitince. Bir şey bitmedi gibi ama ben ısrar etmiyorum. Sadece… soruyorum.', 'kahve_sozu'],
      [N, 'Yokuşta Kaan’ın yarım kalan cümlesini önce hayatta kalalım diyerek şakaya vurmuştun. Hayattasınız; Kaan bunu söylemiyor ama yüzü söylüyor.', 'flort_kacti'],
      [N, 'Arda tezgâhın arkasında bir fincanı parlatıyor ama kulakları burada. Kaan’ın kulakları kızarıyor, seninkiler de galiba; kafede kulak trafiği yoğun.'],
      ['arda', 'Masaya oturun isterseniz. Sade bir, orta bir. Anlaşamayan bir çift gibi. Benden.'],
      [N, 'Çift kelimesi kafenin içinde bir zil gibi çınlıyor. Kaan boğazını temizliyor, Arda masum bir yüzle başka bir fincanı parlatmaya başlıyor; masumluğu sahte, ama fincan gerçekten parlıyor.']],
      ipucu: 'Bu masada kimin karşısına oturursan, bu gece Ocak’ta kimin yanında duracağını da seçmiş olursun.',
      choices: [
        { t: 'Kaan’ın koluna dokun: “Pencerenin yanındaki masa. Sade bir, orta bir.”', to: 'd4', set: 'kaanla_otur', guven: { kaan: +1 }, toast: 'Kaan sandalyeni çekti.' },
        { t: 'Tabureden kalkma: “Ben burada iyiyim. Arda kural anlatıyordu.”', to: 'd4', set: 'arda_kalsin', guven: { arda: +1, kaan: -1 } },
        { t: 'Ortadaki masayı göster: “Üçümüz. Arda da gelsin. Bu iş hepimizin.”', to: 'd4', set: 'masa_dort', guven: { arda: +1, kaan: +1 } }] },

    d4: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Pencerenin yanındaki masa, Ece’nin dün oturduğu masa. Peçete hâlâ orada; Kaan onu katlayıp birinin eşyasıymış gibi özenle kenara koyuyor.', 'kaanla_otur'],
      [N, 'Arda iki fincan getirip birini Kaan’ın, birini senin önüne koyuyor. Kaan’ınkinin köpüğüne bir kalp, seninkine bir soru işareti çizilmiş; Arda göz kırpıp gidiyor.', 'kaanla_otur'],
      [N, 'Kaan kalbi kaşığıyla hızla, utanarak bozuyor, sonra bozduğuna pişman olup kaşığı bırakıyor. Masanın altında dizleriniz bir kez değiyor ve ikiniz de çekmiyorsunuz.', 'kaanla_otur'],
      [N, 'Kaan bir süre kapıda durup pencerenin yanındaki masaya tek başına oturuyor ve sade kahvesini kendisi istiyor. Arda getiriyor; bu sefer köpüğünde hiçbir şey yok.', 'arda_kalsin'],
      [N, 'Arda tezgâhın arkasından kuralları anlatmaya devam ediyor, ama sesinin yarısı burada, gözü pencerenin yanındaki masada. Senin gözün de; Kaan ise bir kez bile dönüp bakmıyor.', 'arda_kalsin'],
      [N, 'Ortadaki masada dört sandalye var, üçü dolu. Arda önlüğünü çıkarmadan oturup kollarını kavuşturuyor; Kaan karşında, Arda yanında, boş sandalye Ece’nin.', 'masa_dort'],
      [N, 'Arda ile Kaan bir süre birbirine aynı pencereye bakan iki kedi gibi bakıyor. Sonra Arda gülüyor: “Tamam. Barış. Kahve masasında savaş olmaz. Annemin kuralı.”', 'masa_dort'],
      [N, 'Kaan’a dünü anlatıyorsun: yokuşu, termosu, siyah arabayı, gümüş cezveyi. Kaan dinlerken kaşığını fincanın kenarına vuruyor, bir, iki, üç, sonra duruyor.'],
      [N, 'Kartı cebinden çıkarıp masanın ortasına koyuyorsun: Gümüş Fincan Gazinosu. Kaan karta bakıyor ve bir şey oluyor.'],
      [N, 'Kaan’ın yüzünden bir saniyeden kısa bir gölge geçiyor. Kartı, kenarlarındaki yaldızı, kabartma harfleri tanıyor; elini masanın altına çekiyor.'],
      ['kaan', 'Hiç duymadım. Sahil yolunda mı? Hiç gitmedim oraya. Babaannem de hiç söz etmedi.'],
      [N, 'Kaan bileğini, boncuğun olmadığı yeri saat yönünde, durmadan ovuşturuyor.'],
      [N, 'Bu el hareketini biliyorsun; ilk gün okul yolunda adını neden sorduğunu anlatırken de böyle yapmıştı, sınıfta herkesin adını öğreniyorum demişti. O zaman da yalan söylüyordu, şimdi de yalan söyleme yeteneği gelişmemiş.'],
      [N, 'Arda tezgâhın arkasından ya da masanın öbür ucundan Kaan’a bakıyor; bir şey biliyor. Ağzını açıp kapatıyor, sonra fincanını kaldırıp içine bakıyor, sanki cevap orada yazıyormuş gibi.'],
      ['kaan', 'Neden öyle bakıyorsun bana? Bir kart işte. Kâğıttan.']],
      ipucu: 'Kaan iyi yalan söyleyemiyor. Bunu yüzüne vurursan gerçek bugün gelir ama yaralı gelir. Bırakırsan kendi gelmesini beklersin.',
      choices: [
        { t: 'Gözlerinin içine bak: “Yalan söylüyorsun. Hem de çok kötü.”', to: 'd4b', set: 'kaan_yalan_fark', guven: { kaan: -1, anne: +1 }, toast: 'Kaan kahvesine baktı.' },
        { t: 'Elini masanın altında bul, sıkıca tut, soruyu bırak', to: 'd4b', set: 'kaan_guven', guven: { kaan: +1 } },
        { t: 'Kartı Kaan’ın önüne it: “Sende kalsın. Bu akşam bana getirirsin.”', to: 'd4b', set: 'kart_kaana', guven: { kaan: +1, arda: -1 } }] },

    d4b: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Kaan bir süre kahvesine bakıyor ve yüzü bu sefer kızarmıyor, bembeyaz oluyor.', 'kaan_yalan_fark'],
      ['kaan', 'Biliyorum. Kötü yalan söylüyorum. Babaannem de söylerdi. Bunu bana bir gün anlatman gerekecek derdi, en iyisi bugün anlat.', 'kaan_yalan_fark'],
      ['kaan', 'Bugün değil. Söz. Ama bugün değil. Bu gece seninle geleceğim oraya. Gelince anlarsın. Ya da anlamazsın. Ben bile anlamıyorum.', 'kaan_yalan_fark'],
      [N, 'Elini masanın altında buluyorsun. Kaan irkiliyor, sonra parmakları seninkilerin arasına kayıyor; sıkıyorsun ve bileğini ovuşturmayı bırakıyor.', 'kaan_guven'],
      ['kaan', 'Teşekkür ederim. Neden teşekkür ettiğimi sorma. Sorarsan söylerim, o yüzden sorma.', 'kaan_guven'],
      [N, 'Kartı onun önüne itiyorsun. Kaan bir süre karta dokunmadan bakıyor, sonra alıp ceketinin iç cebine, göğsüne, kalbinin olduğu yere koyuyor.', 'kart_kaana'],
      ['kaan', 'Getiririm. Bu akşam. Sana söz. Bu kartı daha önce hiç… Neyse. Getiririm.', 'kart_kaana'],
      [N, 'Arda bunu görüyor ve bir şey söylemiyor, ama tezgâhın üstündeki bezi bırakıp önlüğünün cebine sokuyor, bir şeyi saklamak ister gibi.', 'kart_kaana'],
      [N, 'Kafenin duvarındaki saat on biri yedi geçe durmuş; Arda’ya nedenini soruyorsun. Gülüyor: “Babaannem o saatte bir dilek tuttu. Saat de bekliyor. Pirinç her şeyi bekletir.” Saatçiye götürseler saatçi de bekler herhâlde.'],
      [N, 'Köpük’ten çıkarken Arda kapıda sana yetişip kâğıda sarılmış bir kurabiye ve küçük bir fiş uzatıyor. Fişin arkasında bir telefon numarası ve iki kelime var: “Bu gece. Dikkat.”'],
      [N, 'Kaan yokuşta, aranızda yarım metreyle yanında yürüyor. Bir vitrinin önünden geçerken yansımana değil, arkanıza, birinin gelip gelmediğine bakıyor, her zamanki gibi; bugün ilk kez sebebini merak ediyorsun.'],
      [N, 'Yokuşun ortasında Kaan duruyor. “Akşam yedide seni alırım” deyip yeşil kapıya doğru yürüyor. Arkasından bakıyorsun ve bir kez bile dönmüyor; yalan söyleyemeyen biri dönmez.']],
      next: 'd5' },

    d5: { set: 'oda', bolum: 'Akşamüstü · Kapı', on: ['defne'], lines: [
      [N, 'Akşamüstü odanda keseyi açıp fincanlara bakıyorsun. Telve hâlâ kupkuru; parmağını dibine değdirince toz gibi kalkıyor, sonra yeniden yerine çöküyor.'],
      [N, 'Kapı zili tek, uzun ve kararlı bir sesle çalıyor; iki kısa bir uzun değil, demek Ece değil.'],
      [N, 'Kapıyı açtığında karşında Defne duruyor. Saçında bordo kurdele yok bugün; saçı açık, omuzlarına dökülmüş ve daha küçük görünüyor. Elinde termos yok, eli bomboş ve ne yapacağını bilmiyor.'],
      ['defne', 'Merhaba. Bu kişi… Ben… Bak, bugün daha iyi. Bazen kayıyor. Bazen çıkıyor. Galiba kızınca çıkıyor.'],
      [N, 'Defne bir an gülümsüyor, sonra sanki gülümsemek de bir kelimeymiş gibi geri alıyor.'],
      [N, 'Defne dün bahçede ağlarken bir kez ben demişti, sen de ona ben kelimesini bir ayna tutar gibi söylemiştin. Bugün kapıdaki duruşu da o aynanın önündeki gibi.', 'defne_ben'],
      [N, 'Defne’nin dolabını açıp bir gün bana da bakacak yazan fotoğrafı görmüştün ve Defne bunu biliyor; kapıda bir adım geri duruyor, eşiği geçmiyor.', 'dolap'],
      ['defne', 'Fincanımı istemeye geldim. Babaannemin fincanını. Dün gece sende kaldı. Bilerek ya da bilmeyerek. Bu kişi yargılamıyor. Yalnızca istiyor.'],
      ['defne', 'Bir de şu var. Bu gece Ocak. Biliyorum. Bu kişinin adı orada okunacak. Dört yüz kişinin önünde dilek tutan kişi olarak. Bunu senden duymak istemezdim ama başka kimseden duyamam.'],
      [N, 'Defne’nin sesi düz, program okur gibi; ama elleri ceplerinde ve ceplerinin içinde yumruk yapılmış, kumaşın altından belli oluyor.'],
      [N, 'Kese masanın üstünde, iki fincan yan yana. Kurallar kafanda dönüyor: iki ikiz fincan, aynı cezve, aynı anda. Bir fincanı verirsen çift bozulur, vermezsen Defne’nin fincanını, babaannesinin fincanını tutarsın.'],
      ['defne', 'Babaannem bütün gün pencerede oturdu. Bu kişiye bir şey söylemedi. Ama bir kere, yalnızca bir kere, dönüp baktı. Bu kişiye. Sonra yine pencereye döndü.']],
      ipucu: 'Fincan Defne’nin, ama çift senin elinde. Verirsen bir güven kazanırsın ama çifti bölersin. Tutarsan Defne’yi kapıda bırakırsın. Üçüncü yol ikisinin arasında.',
      choices: [
        { t: 'Fincanını keseden çıkar, avucuna koy', to: 'd5b', set: 'fincan_defneye', guven: { defne: +1 }, toast: 'Defne fincanı iki eliyle tuttu.' },
        { t: 'Keseyi kapat: “Bu gece bitene kadar ikisi bende kalacak.”', to: 'd5b', set: 'fincan_bende', guven: { defne: -1, anne: +1 } },
        { t: 'Kapıyı ardına kadar aç: “Bu gece benimle gel. Fincanını orada kendi elinle tutarsın.”', to: 'd5b', set: 'defne_davet', guven: { defne: +1 } }] },

    d5b: { set: 'oda', on: ['defne'], lines: [
      [N, 'Fincanı Defne’nin avucuna koyuyorsun, soğuk. Defne onu iki eliyle, bir kuş tutar gibi tutuyor ve kurumuş telveye, kendi dileğinin izine bakıyor.', 'fincan_defneye'],
      ['defne', 'Teşekkür ederim. Bu kişi… ben… teşekkür ederim. Gördün mü, kayıyor. İyi bir şey olunca kayıyor.', 'fincan_defneye'],
      [N, 'Kesende artık bir fincan ve bir boş yuva var, elli yıl önce anneannenin kesesi nasılsa öyle. Kadifenin çukuruna bakıyorsun; bu boşluğu sen yaptın.', 'fincan_defneye'],
      [N, 'Keseyi kapatıyorsun. Defne önce kesenin ipine, sonra yüzüne bakıyor; gözlerinde öfke değil tanıma var, çünkü bunu kendisi de yapardı.', 'fincan_bende'],
      ['defne', 'Haklısın. Bu kişi de yapardı. Bu kişi zaten yaptı. Tamam. Bu gece. Ama bu gece bitince.', 'fincan_bende'],
      [N, 'Kapıyı ardına kadar açıyorsun. Defne eşikte durup sonra ilk kez eşiği geçerek içeri bir adım atıyor; kendi ayaklarına şaşırmış gibi bakıyor.', 'defne_davet'],
      ['defne', 'Yedide. Bu kişi… ben… yedide burada olurum. Saatimi kurarım. Bilirsin, kronometre. Bu kişinin tek dostu.', 'defne_davet'],
      [N, 'Defne giderken merdivende duruyor ve arkasını dönmeden konuşuyor.'],
      ['defne', 'Lâl Hanım’ı tanıyorum. Babaannemin dolabında bir fotoğrafı var. Üç kız. Üçüncüsü fotoğrafın kenarında, yarısı kesik. Babaannem bir kere sordum diye üç gün konuşmadı.'],
      [N, 'Üç kız; ama senin bildiğin fotoğrafta iki kız var, Saniye ve Nermin, biri cezve, biri fincan tutuyor. Peki o fotoğrafı kim çekti?'],
      [N, 'Defne’nin ayak sesleri merdivende kayboluyor. Pencereden bakınca onu yokuşun başında, yokuşun sonuna bakarken görüyorsun; bir pencereye bakan bir pencere gibi.'],
      [N, 'Saat yediye çeyrek var. Anneannen kapını aralıyor; elinde mor hırkası değil, eski, gümüş düğmeli bir yelek var ve sana uzatıyor.'],
      ['anne', 'Annemindi. Ocak’a giderken giyerdi. Bakırın kızı olduğunu herkes görsün diye. Gümüş düğmeleri de o kadının ailesinden. Bir zamanlar dosttuk, Ocak’ta herkes dosttu.'],
      [N, 'Yeleği giyiyorsun; biraz büyük, omuzlarından düşüyor. Anneannen düğmeleri birer birer, elleri titremeden ilikliyor ve son düğmede duruyor. “Bu açık kalsın. Kaçmak gerekirse.” Anneanne taktiği: zarafet ve acil çıkış bir arada.']],
      next: 'd6' },

    d6: { set: 'gazino', bolum: 'Gece · Gümüş Fincan Gazinosu', mood: 'gece', on: ['lal'], lines: [
      [N, 'Sahil yolunda deniz kapkara, iskele lambaları suyun üstünde titriyor. Yolun sonunda, iki palmiyenin arasında neonları yarı yanık bir tabela var: GÜMÜŞ FİNCAN. Son harfin ışığı yanıp sönüyor, sanki o da emin değil.'],
      [N, 'Kaan yanında, ceketinin önü ilikli; arabadan beri tek kelime etmedi. Kapının önünde durup tabelaya bir şeyi hatırlar gibi bakıyor.', 'kaanla_otur'],
      [N, 'Kaan yanında; dakikası dakikasına gelip kapıda bekledi ve “Gidelim” dedi. Kafede masasına oturmadığını hiç anmadı ve anmamasının ağırlığı ceketinde.', 'arda_kalsin'],
      [N, 'Defne arkanda, kronometresi bileğinde. Gazinonun kapısını görünce saatini durduruyor: “Bu kişi buraya hiç gelmedi. Ama yolu biliyordu.”', 'defne_davet'],
      [N, 'İçerisi kırmızı kadife ve eski bir parlaklıktan ibaret: yuvarlak masalar, beyaz örtüler, her masada tek bir mum. Tavanda kristallerinin yarısı eksik dev bir avize, sahnede yamalı, gümüş rengi bir perde var.'],
      [N, 'Salonda yirmi, belki otuz kişi var; kimi tek başına, kimi ikişer. Hepsinin önünde birbirine hiç benzemeyen birer fincan duruyor ve hepsi sana, yeleğine, gümüş düğmelere ve açık kalan son düğmeye bakıyor.'],
      [N, 'Sahnede bir piyano ve bir mikrofon var. Mikrofonun önünde gece mavisi elbisesi, topuzunda solgun orkidesi, boynunda zincire asılı gümüş cezvesiyle Lâl Hanım şarkı söylüyor.'],
      [N, 'Anneannenin radyosundaki şarkı bu, elli yıl önceki gösterinin şarkısı. Nakaratın yüksek yerine geliyor ve sesi hiç çatlamadan, kusursuz, bir bıçak gibi oradan geçiyor.'],
      [N, 'Ece’nin çatladığı, Nermin Hanım’ın durduğu, anneannenin radyoyu kıstığı yer. Lâl Hanım orada hiç durmuyor ve bu kusursuzluk sana tuhaf, soğuk geliyor.'],
      [N, 'Şarkı bitiyor ve kimse alkışlamıyor; burada alkış yok gibi. Herkes fincanını tabağına bir kez vuruyor: otuz fincan, tık.'],
      [N, 'Lâl Hanım sahneden inip doğrudan senin masana geliyor ve oturmadan önce bir garsona işaret ediyor. Garsonun getirdiği tepside bir şişe değil, kadife kaplı, uzun, dar bir kutu var.'],
      ['lal', 'Hoş geldin, bakırın kızı. Yelek yakışmış. Annesininkini vermiş demek Saniye. Son düğmeyi açık bırakmış. Hâlâ kaçmayı düşünüyor.'],
      [N, 'Kutuyu açıyor; içinde kadife yuvalara dizili, serçe parmağı boyunda yüzlerce küçük cam şişe var. Her birinin dibinde bir tutam kuru, siyah telve, boynunda ince bir etiket duruyor.'],
      [N, 'Etiketleri okuyorsun; gümüş mürekkeple, eğik bir el yazısıyla yazılmışlar: evet, annem, yarın, lütfen, seni, bir ad, bir ad daha. Hepsinin yanında bir harf ve bir tarih var.'],
      ['lal', 'Gümüş saklar. Saniye sana söyledi mi? Söylemiştir. Yarısını. Öbür yarısı şu: ben hiçbir kelimeyi çalmam. Hepsi bana kendiliğinden gelir. Su nasıl denize akarsa.'],
      ['lal', 'Ve hiçbir kelimeyi satmam da. Takas ederim. Kelimeye kelime. Biri bana gönüllü bir kelime verir, ben ona istediği şişeyi veririm. Adil, değil mi? Adalet bir terazidir.'],
      [N, 'Şişelerin arasında bir boşluk görüyorsun; içi boş bir yuva. Etiketi duruyor ama şişesi yok ve etikette tek bir harf var: L.'],
      ['lal', 'Sana bir teklifim var. Yarın değil, şimdi. Bakır cezveyi bu masaya koy. Ben de sana üç şişe vereyim. Senin hayırın. Saniye’nin özürü. Defne’nin ben’i. Üç kelime, bir cezve. Pazarlık yok.'],
      [N, 'Masanın üstündeki mum titriyor. Yeleğinin altında, çantanda, kesenin içinde cezve elinin altında duruyor. Hayır diyemezsin; Lâl Hanım da bunu biliyor, gülümsemesinden belli.']],
      ipucu: 'Hayır diyemezsin; ama reddetmenin başka yolları var. Zaman istersen kapıyı açık tutarsın. Bir şişeyi görmek istersen bir delil kazanırsın.',
      choices: [
        { t: 'Gülümse: “Olmaz.” Hayır yok ama olmaz var.', to: 'd6b', set: 'lal_olmaz', guven: { anne: +1 }, toast: 'Lâl Hanım bir an gözlerini kırptı.' },
        { t: 'Zaman iste: “Düşüneceğim.”', to: 'd6b', set: 'lal_sure', guven: { kaan: -1 } },
        { t: 'Önce görmek iste: “Anneannemin şişesini göster.”', to: 'd6b', set: 'sise_gordu', delil: 'sise_ozur', guven: { anne: +1 } }] },

    d6b: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Olmaz kelimesi masanın üstünde bir fincan gibi duruyor. Lâl Hanım bir an gözlerini kırpıyor, sonra bir kahkaha atıyor ve salondaki otuz fincan aynı anda tabaklarında titriyor.', 'lal_olmaz'],
      ['lal', 'Olmaz. Saniye de öyle derdi. Hayır demezdi, olmaz derdi. Aynı inat. Torununa geçmiş. Elli yılda bir şey değişmiyor bu şehirde, inat hariç. İnat büyüyor.', 'lal_olmaz'],
      [N, 'Kaan’a olmaz dediğin geceyi, bahçede çınarın altında duyduğun kahkahayı hatırlıyorsun. Bu kahkaha ona hiç benzemiyor.', 'olmaz'],
      [N, 'Düşüneceğim. Lâl Hanım bu kelimeyi sever gibi başını yana eğiyor, bir kedinin bir fareyi sevdiği gibi.', 'lal_sure'],
      ['lal', 'Düşün. Düşünmek iyidir. Ama acele düşün. Kelimeler beklemeyi sevmez. Pirinçliler bilir, değil mi?', 'lal_sure'],
      [N, 'Lâl Hanım kutudan bir şişe çıkarıp mumun ışığına tutuyor. Dipteki telve öbürlerinden koyu, elli yıllık. Etikette özür yazıyor, yanında bir S ve bu cumartesinin elli yıl öncesinin tarihi.', 'sise_gordu'],
      [N, 'Etiketin yazısına bakıyorsun: eğik, sivri, gümüş mürekkep. Bütün şişelerdeki el yazısı aynı ve kartın arkasındaki çizik kalbin çizgisi de aynı mürekkeple çizilmiş.', 'sise_gordu'],
      ['lal', 'Güzel, değil mi? Elli yıldır en güzel şişem. En ağırı da. Bazen gece açar bakarım. Saniye’nin sesi gelir mi diye. Gelmez. Özür kendi kendine söylenmez.', 'sise_gordu'],
      [N, 'Lâl Hanım bir şişe daha alıp ışığa tutuyor. Etikette hayır yazıyor, yanında senin adının baş harfi ve doğum günün; telve daha taze, daha açık renk.'],
      [N, 'Kendi kelimeni bir şişenin içinde görmek tuhaf; bir fotoğrafta kendi sırtını görmek gibi. Senin, ama sana ait değil.'],
      [N, 'Yan yuvada bir şişe daha var; etikette Ece yazıyor, yanında senin harfin. En sevdiğin adlardan biri. Lâl Hanım parmağının ucuyla şişeye okşar gibi dokunuyor.', 'dilek_titreme'],
      [N, 'Yan yuvada bir şişe daha var; etikette Ece yazıyor, yanında senin harfin. En sevdiğin adlardan biri bir cam şişenin içinde duruyor ve Lâl Hanım parmağının ucuyla ona okşar gibi dokunuyor.', 'dilek_korku'],
      [N, 'Ve en sonda, telvesi daha dün kurumuş en taze şişe duruyor; etikette ben yazıyor, yanında bir D.'],
      [N, 'Defne arkanda bir nefes alıyor, bu kadar; kendi kelimesini görmüş biri başka bir şey yapamaz.', 'defne_davet'],
      ['lal', 'Ocak birazdan başlayacak. Ben masamı kapatayım. Teklifim kalkmaz. Kelimeler sabırsızdır ama ben sabırlıyım. Elli yıldır.'],
      [N, 'Lâl Hanım kutuyu kapatıp kalkıyor. Giderken zincirinin ucunda sallanan gümüş cezve mumun ışığını sana yansıtıyor ve bir an gözünü alıyor; kör eder gibi değil, sayar gibi.']],
      next: 'd7' },

    d7: { set: 'gazino', bolum: 'Ocak', mood: 'gergin', on: ['lal', 'arda', 'hoca'], lines: [
      [N, 'Garsonlar masaları sahnenin önünden çekiyor ve sandalyeler bir yarım daire oluyor. Yarım dairenin ortasında tek bir sandalye var, boş, senin için.'],
      [N, 'Sahnenin önünde yedi sandalye ve yedi küçük masa duruyor, her masada bir cezve. Bakır olanın masası boş, senin yerin; gümüşün başında Lâl Hanım, pirincin başında önlüğü hâlâ üstünde Arda oturuyor.'],
      [N, 'Arda sana göz kırpmıyor, yalnızca başını hafifçe eğiyor. Burada başka bir Arda var; kafede tezgâhın arkasındaki değil, bir tahtın yanında duran bir çocuk.'],
      [N, 'Dördüncü masada kapkara, ağır bir döküm cezve duruyor. Başında geniş kenarlı şapkalı, gri mantolu biri oturuyor; yüzü şapkanın gölgesinde, elleri masanın üstünde kenetli.'],
      [N, 'Beşinci masada şeffaf, camdan bir cezve var ve başında kimse yok. Altıncıda topraktan, kırık bir cezve var, başında yine kimse yok. Yedincide hiçbir şey yok; yalnızca masanın kendisi.'],
      ['lal', 'Ocak açılıyor. Yedi ocaktan dördü burada. Cam elli yıldır gelmiyor. Toprak kırıldı. Yedinciyi kimse bilmez. Bakır yeni bir elde. Hoş geldi.'],
      ['lal', 'Ocak’ın tek yasası vardır. Büyü herkesin önünde yapılmaz. Dün gece bir okul salonunda dört yüz kişinin önünde bir dilek tutuldu. Bakır cezveyle. Bakır cezvenin sahibi buna ne der?'],
      [N, 'Yarım dairenin bütün başları, bütün fincanları sana dönüyor, Defne’nin gösterisindeki salon gibi. Ama bu sefer ortada dilek yok; bu bakışlar gerçek.'],
      [N, 'Kaan yarım dairenin dışında, kapının yanında duruyor ve Lâl Hanım’a bakmıyor, Lâl Hanım da ona bakmıyor. İki insan birbirine bakmamaya bu kadar dikkat ediyorsa, birbirlerini çok iyi tanıyorlardır.'],
      [N, 'Defne senin arkanda, sandalyenin yanında, elleri ceplerinde yumruk duruyor. Yarım dairedeki herkes onu tanıyor, ama kimse ona bakmıyor; Ocak’ta dileği olan kişiye bakmak ayıptır.', 'defne_davet'],
      [N, 'Defne burada değil, ama yarım dairedeki herkes onun adını biliyor. Lâl Hanım konuşurken iki kez D harfini söylüyor, yalnızca harfini.', '!defne_davet'],
      ['arda', 'Pirinç adına bir şey söyleyebilir miyim? Bakırlı daha üç günlük. Kuralları dün öğrendi. Ben bile dört yaşından beri öğreniyorum, hâlâ bilmiyorum.'],
      ['lal', 'Pirinç adına söyleyecek bir şeyin varsa, dün bir kıza neden kahve yaptığını da anlatırsın. Ocak bunu da duydu, Arda.'],
      [N, 'Arda susuyor ve kulakları kızarıyor, tıpkı Kaan’ın kulakları gibi. Bunu bir an düşünüyorsun ve düşündüğüne kızıyorsun; kulak karşılaştırmasının sırası değil.'],
      [N, 'Döküm cezvenin başındaki kişi kıpırdamıyor; şapkanın gölgesinden yalnızca çenesi görünüyor. Çenesinde bir kalemin ucundan kaçmış gibi duran kırmızı bir mürekkep lekesi var.'],
      ['lal', 'Sorumu yineliyorum. Bakır ne der? Suç kimin?']],
      ipucu: 'Ocak bir suçlu arıyor. Suçu üstlenirsen cezveyi riske atarsın. Defne’yi korursan bir düşman kazanırsın. Defne’yi gösterirsen kendini kurtarırsın, belki.',
      choices: [
        { t: 'Ayağa kalk: “Cezve benim. Suç da benim. Ben koruyamadım.”', to: 'd7b', set: 'suc_bende', guven: { defne: +1, anne: +1 }, toast: 'Yarım daire bir an sustu.' },
        { t: 'Defne’nin önüne geç: “Kimse onu yargılayamaz. Siz elli yıldır neredeydiniz?”', to: 'd7b', set: 'defneyi_korudu', guven: { defne: +1, kaan: +1 } },
        { t: 'Doğruyu söyle: “Cezveyi benden Defne aldı. Dileği o tuttu.”', to: 'd7b', set: 'defneyi_gosterdi', guven: { defne: -2 } }] },

    d7b: { set: 'gazino', mood: 'gergin', on: ['lal', 'arda', 'hoca'], lines: [
      [N, 'Ayağa kalkıyorsun ve yeleğin omzundan kayıyor ama düzeltmiyorsun. Yarım daire bir an susuyor; hiçbir fincan tabağına dokunmuyor.', 'suc_bende'],
      ['lal', 'Cezve senin, suç senin. Saniye de öyle demişti bir zaman. Ondan sonra elli yıl hiç konuşmadı. İyi bir başlangıç.', 'suc_bende'],
      [N, 'Defne arkanda bir şey fısıldıyor ve duymuyorsun. Ama elini sandalyenin arkasına, omzunun hemen yanına koyup orada tutuyor.', 'suc_bende'],
      [N, 'Defne’nin önüne, ya da Defne’nin olması gereken yere geçiyorsun. Sesin salonun kubbesine çarpıp geri geliyor: siz elli yıldır neredeydiniz?', 'defneyi_korudu'],
      [N, 'Lâl Hanım’ın kaşları kalkıyor, Arda’nın ağzının kenarı kıpırdıyor; gülmesini zor tutuyor. Kapının yanında Kaan ilk kez Lâl Hanım’a doğrudan bakıyor.', 'defneyi_korudu'],
      ['lal', 'Elli yıldır buradaydık. Bir kadın bir bahçede beklerken, bir kadın bir yokuşta beklerken, biz buradaydık. Ocak kimsenin kapısını çalmaz. Kapı çalınırsa açar.', 'defneyi_korudu'],
      [N, 'Kelimeler ağzından çıkıyor ve bir an pişman oluyorsun, sonra pişmanlık da çıkıp gidiyor. Doğru bu: Defne aldı, Defne diledi.', 'defneyi_gosterdi'],
      [N, 'Arkanda hiç ses yok, Defne kıpırdamıyor; sonra kapıya doğru ayak sesleri. Kapı açılıp kapanıyor, deniz rüzgârı içeri doluyor ve mumların yarısı sönüyor.', 'defneyi_gosterdi'],
      ['lal', 'Doğru. Ocak doğruyu sever. Ama doğruyu söyleyeni her zaman sevmez. Not edildi.', 'defneyi_gosterdi'],
      [N, 'Lâl Hanım gümüş cezvesini zincirinden çıkarıp masasının ortasına koyuyor, tık. Salondaki bütün fincanlar tabaklarına bir kez vuruyor, tık.'],
      ['lal', 'Ocak kararını verir. Bakır cezve ocaktan düştü. Yedi gün. Yedinci gece bakır cezve ya Ocak’a teslim edilir, gümüşün emanetine; ya da sahibi Ocak’ın karşısına çıkıp borcunu kapatır.'],
      ['lal', 'Borç nedir, diye sorma. Elli yıllık bir hiç. Bir gösteri. Bir bahçe kapısı. Borçlar karışık, bakırın kızı. Yedi gün çok bile.'],
      [N, 'Arda’nın masasındaki pirinç cezve kendi kendine tıngırdıyor. Arda elini üstüne koyup susturuyor ve sana bakıyor; gözleri yedi gün, ben buradayım diyor.'],
      [N, 'Döküm cezvenin başındaki kişi ilk kez kıpırdıyor ve ağır, ölçülü bir şekilde ayağa kalkıyor. Topuk sesleri parkede bir saat gibi tıkırdıyor ve bu sesi bir yerden tanıyorsun.'],
      [N, 'Topuk sesleri, saat gibi; konferans salonunda, sıraların arasında, tam arkanda durmuştu.']],
      next: 'd8' },

    d8: { set: 'gazino', mood: 'gece', on: ['hoca', 'lal', 'arda'], son: true, lines: [
      [N, 'Döküm cezvenin başındaki kişi yarım dairenin ortasına, senin boş sandalyenin önüne yürüyüp bir an sana bakıyor. Şapkanın gölgesinde iki göz, gözlük camları mumun ışığını kırıyor.'],
      ['hoca', 'Döküm adına bir şey söyleyeceğim. Kısa. Benim derslerimde uzun konuşan kâğıdını verir çıkar.'],
      [N, 'Şapkasını çıkarıyor: gri, tel tel bir topuz, gözlük, çenesinde kırmızı mürekkep ve elinde, her zaman olduğu gibi, katlanmış bir kâğıt.'],
      [N, 'Nurhan Hoca. Matematikten kalmak bile bu kadar şaşırtıcı olamazdı.'],
      [N, 'Türev sınavı, konferans salonu, çok ilginç, sonuçlar pazartesi, bazıları daha erken. Bütün cümleler kafanın içinde, bir masaya dağıtılmış bir dosyanın kâğıtları gibi birden yerine oturuyor.'],
      [N, 'Sınav kâğıdını, dördüncü soruyu üç farklı yoldan çözdüğünü hatırlıyorsun. Nurhan Hoca kâğıdı çekmecesine koymuş, pazartesi tekrar konuşacağız demişti; hiç konuşmadınız, okul unuttu, herkes unuttu.', 'hepsini_yazdi'],
      [N, 'Gösteri gecesi salonun uyanışını hatırlıyorsun: ben ne yapıyordum az önce. Ön sırada Nurhan Hoca’nın yanındakine sorduğu, ya da sordurduğu soru.'],
      ['hoca', 'Döküm unutturur. Kimse dört yüz kişinin önünde yapılan büyüyü hatırlamasın diye dün gece salona ben kahve dağıttım. Çay ocağında, karton ayın arkasında. Dökümden.'],
      ['hoca', 'Velilerin hiçbiri bir şey hatırlamıyor. Bir okul gösterisi oldu, elektrik kesildi, alarm çaldı, bir sunucu kız ağladı. O kadar. Ocak’ın yasası korundu. Benim sayemde.'],
      [N, 'Kulisin köşesinde kaynayan çay ocağı, demliğin tıkırtısı, tozun ve makyajın kokusuna karışan o koku geliyor aklına. Oradan geçtin ve bakmadın bile.'],
      ['hoca', 'Bu yüzden Ocak’a bir öneri getiriyorum. Yedi gün bakırlıya değil. Yedi gün bana. Yedinci gece bakır cezve bende kalsın. Ne gümüşe ne bakıra. Dökümün yanında unutulsun.'],
      ['lal', 'Döküm her şeyi unutturur. Kendini bile. Unutma Nurhan, sen de bir zaman bir şey diledin.'],
      [N, 'Nurhan Hoca cevap vermiyor. Elindeki katlanmış kâğıdı açıyor; bir şiir, kenarında kırmızı kalemle bir not. Kâğıdı sana uzatıyor.'],
      [N, 'Kâğıdı alıyorsun. Şiir dört dize ve son dizenin altı iki kez çizilmiş: bir fincan unutur, bir fincan saklar; bir fincan, bekler bizi yokuşun başında.'],
      ['hoca', 'Cuma sınavını unutma. Gerçek bir sınav. Büyüsüz. Ve pazartesi derse geç kalma. Sana anlatmam gereken bir şey var; okulda anlatılır, burada değil.'],
      [N, 'Nurhan Hoca şapkasını takıp yürüyor. Kapının yanında Kaan’ın önünden geçerken bir an duruyor; Kaan başını eğiyor, Nurhan Hoca da. Bir öğretmenle öğrencisi gibi değil, iki suç ortağı gibi.'],
      [N, 'Kapı kapanıyor ve Lâl Hanım sana dönüp gülümsüyor. Mumların yarısı sönük, yarısı yanık; yüzünün de yarısı aydınlık, yarısı karanlık.'],
      ['lal', 'Yedi gün, bakırın kızı. Gerçi dökümün söylediğini duydun. Herkes bir şey dilemiş bu şehirde. Herkes. Sırası gelince öğrenirsin kim neyi diledi.'],
      [N, 'Yeleğinin açık düğmesine dokunuyorsun; kaçmak gerekirse demişti anneannen. Kapının yanında Kaan bekliyor ve yüzünde bir soru ya da bir itiraf var; ikisi aynı yüzde.'],
      [N, 'Ve gece, gümüş bir cezvenin gölgesinde, devam edecek.']],
      gelecek: 'Gelecek bölümde: Söylenmeyen Kelime. Okulda bir öğretmenin sırrı, kafede büyüsüz bir kahve ve Ece’nin hiç söylemediği bir kelime.' }
  }
};
