import { N } from '../_ortak.js';

// Fincandaki Büyü · 1. sezon · Bölüm 4: "Gümüş Fincan"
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
    d1: { set: 'oda', bolum: 'Bölüm 4 · Gümüş Fincan', mood: 'safak', on: ['anne'], delil: 'kartvizit', lines: [
      [N, 'İki fincanın dibinde simsiyah, kupkuru bir telve var. Bütün gece ıslak olmamış. Hiç ıslak olmamış gibi.'],
      [N, 'Pazar sabahı. Kese yastığının yanında, ağzı açık. Cezve yuvasında, iki mineli fincan yan yana. Elli yıl sonra ilk kez ikisi de aynı kadifenin içinde.'],
      [N, 'Fincanları dün gece eve kadar avucunda taşıdın. Yokuşu çıkarken bir kere bile ısınmadılar. Şimdi bile parmağını değdirince bir kış sabahının musluğu gibi soğuklar.'],
      [N, 'Dün gece anneannen yokuşu senin kolunda çıktı. Her adımda bir kere durdu. Kapıya gelince geri döndü ve yokuşun sonuna, yeşil kapıya baktı. Sonra tek kelime etmeden yattı.', 'anne_geliyor'],
      [N, 'Dün gece eve döndüğünde anneannenin penceresi hâlâ aydınlıktı. Kapısını çalmadın. Sabaha karşı radyonun sesi kesildi; o zaman uyuyabildin.', 'tek_basina'],
      [N, 'Defne dün gece yokuşun başında senden ayrılırken kesenin ipine bir kere dokundu. Kendi fincanının yerine. Sonra kurdelesini düzeltip karanlığa yürüdü.', 'defne_ortak'],
      [N, 'Defne dün gece yokuşun başında sana yetişemedi. Ya da yetişmek istemedi. Telefonunda ondan tek bir mesaj var, gece üçte: “Bu kişinin fincanı sende.” Noktası bile var.', 'zorla'],
      [N, 'Kaan dün gece seni kapına kadar bıraktı. Kesenin bağı hâlâ ikinizin parmağına dolanmış gibi. Kapıda “Yarın” dedi. Bugün yarın.', 'kaanla_aldi'],
      [N, 'Kartı tabağın üstünden almıştın. Şimdi komodinin üstünde duruyor. Krem rengi, kenarları yaldızlı. Gümüş Fincan Gazinosu. Arkasında ortasından çizilmiş küçük bir kalp.'],
      [N, 'Mutfağa iniyorsun. Anneannen masanın başında. Önünde dokuz zeytin çekirdeği, dizili. Ama bu sabah çay bardağı boş; çay koymayı unutmuş.'],
      ['anne', 'Otur kuzum. Bir şey sormadan önce otur. Ayakta sorulan sorunun cevabı da ayakta kalır.'],
      [N, 'Oturuyorsun. Anneannen gözlüğünü çıkarmıyor. Bunu ilk defa fark ediyorsun: korktuğu zaman gözlüğünü silmiyor. Gözlüğünü siper gibi takılı tutuyor.'],
      ['anne', 'Dün gece o kadını gördün. Ben gördüm, ya da pencereden gördüm, aynı şey. Elli yıl oldu. Hâlâ aynı yürüyüş. Kaldırıma kendi malıymış gibi basar.'],
      ['anne', 'Bir şey söyleyeceğim, sen de unutma. Bu şehirde cezvesi olan tek aile biz değiliz. Hiç olmadık.'],
      [N, 'Kartın cebinde durduğunu biliyorsun. Anneannen de biliyor; gözü bir an cebine kayıyor, sonra dokuz çekirdeğe dönüyor.']],
      ipucu: 'Anneannen bildiklerini sıraya koyuyor. Kartı gösterirsen sıra değişir; saklarsan o sırayı o seçer; doğrudan sorarsan cevabın en büyüğünü alırsın.',
      choices: [
        { t: 'Kartı masaya, dokuz çekirdeğin yanına koy', to: 'd1b', set: 'anneye_kart', guven: { anne: +1 }, toast: 'Anneannen kartın arkasını çevirdi.' },
        { t: 'Kartı cebinde tut: “Kim o kadın anneanne?”', to: 'd1b', set: 'karti_sakla', guven: { anne: -1 } },
        { t: 'Kadını bırak, asıl kelimeyi sor: “Ocak ne demek?”', to: 'd1b', set: 'ocak_soru', guven: { anne: +1 } }] },

    d1b: { set: 'oda', mood: 'safak', on: ['anne'], lines: [
      [N, 'Anneannen kartı parmağının ucuyla çeviriyor. Arkasındaki kalbe bakıyor. Çizik kalbe. Elleri durmuyor ama yüzü duruyor, bir fotoğraf gibi.', 'anneye_kart'],
      ['anne', 'Bu kalbi sapa ben kazıdım. On altı yaşında, Nermin’in saç tokasıyla. Ortasındaki çiziği ben atmadım. Bir sabah uyandım, oradaydı.', 'anneye_kart'],
      ['anne', 'Kimin attığını elli yıldır bilmiyorum. Şimdi bir kartın arkasında görüyorum. Kim çizdiyse, çizmeyi sevmiş demek.', 'anneye_kart'],
      [N, 'Anneannen cevap vermiyor. Elini uzatıyor, avucunu açıyor. Bekliyor. Kartı cebinden çıkarıp avucuna koyuyorsun. Bakmadan geri veriyor. Bakmasına gerek yokmuş.', 'karti_sakla'],
      ['anne', 'O kadının adını söylemem. Söylesem de bir şey değişmez. Kendine Lâl diyor. Lâl, bilir misin, dilsiz demek. Hiç susmayan bir kadına güzel bir ad.', 'karti_sakla'],
      ['anne', 'Ocak. Güzel soru. Annem bana sormadan söylemişti, ben sana sorunca söylüyorum. İlerleme var.', 'ocak_soru'],
      ['anne', 'Ocak, cezvesi olan ailelerin adı. Hepsinin birden. Yedi aile. Her biri bir maden. Her madenin bir huyu var.', 'ocak_soru'],
      ['anne', 'Bakır yapar, kuzum. Söylediğini yapar, kelimesi kelimesine. Bunu öğrendin. Pirinç bekletir. Döküm unutturur. Gümüş saklar.'],
      ['anne', 'Gerisini annem de bilmezdi. Biri camdan, biri topraktan derlerdi. Biri hiç konuşmaz derlerdi. Masal gibi. Masal değil.'],
      [N, 'Gümüş saklar. Anneannen bunu söylerken sesi alçalıyor. Bir sırrı değil, bir hırsızlığı anlatır gibi.'],
      ['anne', 'Bir dilek kuruyunca bir kelime alır. Sen de biliyorsun artık. Ama o kelime yok olmaz kuzum. Telveyle gider. Fincan yıkansa suyla gider. Nereye giderse gitsin, sonunda bir yere çöker.'],
      ['anne', 'Şehirde bir gümüş cezve var. Kayıp kelimeler suyun dibindeki taş gibi ona çöker. O kadın da onları toplar. Elli yıldır toplar.'],
      [N, 'Anneannen boş bardağını tabağa koyuyor. Bardak tabağa değmeden bir an havada kalıyor. Bu sabahki ikinci sessizlik.'],
      ['anne', 'Benim kelimem de orada. Hayır kelimen de. Ece’nin adı da, bana söylemedin ama ağzının boşluğundan biliyorum.', 'dilek_titreme'],
      ['anne', 'Benim kelimem de orada. Hayır kelimen de. Ece’nin adı da, bana söylemedin ama ağzının boşluğundan biliyorum.', 'dilek_korku'],
      ['anne', 'Benim kelimem de orada. Senin hayır kelimen de. Belki başkalarınınki. Belki bütün mahallenin.', '!dilek_titreme'],
      ['anne', 'Bir de Ocak’ın tek bir yasası var. Büyü herkesin önünde yapılmaz. Dün gece dört yüz kişinin önünde yapıldı. Ocak bunu duymuştur. Ocak her şeyi duyar.'],
      [N, 'Çaydanlık fokurdamaya başlıyor. Anneannen kalkmıyor. Sen kalkıyorsun, iki bardak çay koyuyorsun. Bardağını önüne koyunca elini bileğine koyuyor. Parmakları soğuk.'],
      ['anne', 'Gitme demeyeceğim. Diyemem zaten, senin hayırın gibi benim de bazı kelimelerim tutuk. Ama yalnız gitme.'],
      [N, 'Telefonun titriyor. Ece. Bu sabah üçüncü kez. Dün geceki cümlesi hâlâ kulağında: Kamyonet gelmeyecek. Ben bir şey yaptım.']],
      next: 'd2' },

    d2: { set: 'apartman', bolum: 'Pazar sabahı · Ece’nin apartmanı', on: ['ece'], lines: [
      [N, 'Ece’nin apartmanının önü bir pazar yeri gibi. Kaldırımda koliler. Üstlerinde keçeli kalemle yazılar: Mutfak. Kitap. Ece kırılır.'],
      [N, 'Son koliye bakıp bir an duruyorsun. Ece kırılır. Annesi mutfak eşyaları için yazmış olmalı. Ama Ece’nin el yazısı. Kimseye söylemeden bir koliye kendini yazmış.'],
      [N, 'Kamyonet yok. Yerinde Ece’nin babasının eski arabası, kaputu açık. Babası motorun içine eğilmiş, bir şeyleri sökmüş, yerine takamıyor. Gömleğinin kolları dirseğine kadar sıvalı.'],
      [N, 'Ece’nin annesi apartman kapısının eşiğinde telefonla konuşuyor. “Nasıl olur?” diyor. Sonra: “Dün sabah her şey yolundaydı.” Sonra, daha alçak sesle: “Peki. Peki. Bekleriz.”'],
      [N, 'Ece merdivenin üçüncü basamağında oturuyor. Lacivert elbise değil artık; eşofman, kalın çorap, saçı tepesinde dağınık bir topuz. Elinde bir simit, ısırılmamış.'],
      [N, 'Seni görünce ayağa kalkmıyor. Yanındaki basamağa vuruyor iki kere. Otur demek. Oturuyorsun. Simidi ikiye bölüyor, büyük yarısını sana uzatıyor. Her zamanki gibi.'],
      ['ece', 'Kamyonetçi aradı. Kamyonet yolda kalmış. Sonra İzmir’deki ev sahibi aradı. Evin su borusu patlamış, alt kata su basmış. Sonra babamın arabası çalışmadı. Hepsi bir saat içinde.'],
      ['ece', 'Annem “Allah’tan” diyor. Babam “Bu ne biçim şans” diyor. Ben hiçbir şey demiyorum. Çünkü biliyorum.'],
      [N, 'Ece simidinin susamlarını tek tek ayıklıyor. Parmakları titremiyor. Bu kötü bir işaret. Ece’nin parmakları yalnızca bir kararı çoktan verdiğinde titremez.'],
      ['ece', 'Dün saat beşte, sen Nermin Hanım’ın kapısındayken, ben çarşıya indim. Sahil yolunun köşesindeki kafeye. Köpük. Bilirsin. Hani camında köpükten bir bulut çizili olan.'],
      ['ece', 'Ağlıyordum. Tezgâhtaki çocuk bana bir kahve yaptı. Sarı, eski bir cezvede. Pirinç dedi. “Bunu içerken bir şey dile ama dikkatli dile” dedi. Ben dikkatli değildim.'],
      [N, 'Ece’nin sesi kısılıyor. Sonra kendini topluyor, simidi dizine koyuyor, iki elini birbirine kenetliyor. Sahneye çıkmadan önceki gibi.'],
      ['ece', 'Fincana dedim ki: Taşınmamız ertelensin.'],
      [N, 'Ertelensin. Ne kadar? Bir gün mü, bir ay mı, bir ömür mü? Ece kelimeyi söylerken hiç süre söylememiş. Kelimesi kelimesine.'],
      [N, 'Aklına yokuşun sonundaki beyaz çizgi geliyor. Elli yıllık bir hiç. Bir kızın ağzından çıkmış tek bir kelime. Ve şimdi kaldırımdaki koliler, açık kaput, patlamış bir boru.'],
      [N, 'Ece’ye her şeyi anlatmıştın. Bu yüzden biliyor neyi bildiğini. Gözleri senin gözlerinde; Nermin Hanım’ı gördüğünü biliyor.', 'ece_her_sey'],
      [N, 'Ece bilmiyor, sen hiç anlatmadın. Ama dün gece telefonda “Ben bir şey yaptım” derken senin de bir şey yaptığını biliyordu. Arkadaşlar böyle bilir.', 'ece_habersiz'],
      [N, 'Kulisteki sorunu hatırlıyorsun. Gitmesen olmaz mı? Ece de hatırlıyor. Bir an sana bakıyor ve bakışında bir suçlama var: sen istedin.', 'gitme_dedi'],
      ['ece', 'Bir şey söyle. Kız, sarıl, ne yaparsan yap. Ama bir şey yap. Bu sessizlik kolilerden ağır.']],
      ipucu: 'Ece’nin dileği senin dileklerine benziyor. Ona nasıl bakarsan, o da kendine öyle bakacak.',
      choices: [
        { t: 'Kız: “Ne yaptığını biliyor musun? Yokuşun sonunda elli yıllık bir hiç var!”', to: 'd2b', set: 'ece_kizdin', guven: { ece: -1 }, toast: 'Ece simidi yere bıraktı.' },
        { t: 'Hiçbir şey söyleme, kolunu omzuna at', to: 'd2b', set: 'ece_sarildin', guven: { ece: +1 } },
        { t: 'Elini tut: “Ben de yaptım. Sen de yaptın. Bunu ikimiz çözeceğiz.”', to: 'd2b', set: 'ece_ortak', guven: { ece: +1, anne: +1 }, toast: 'Ece serçe parmağını serçe parmağına doladı.' }] },

    d2b: { set: 'apartman', on: ['ece'], lines: [
      [N, 'Sesin merdiven boşluğunda yankılanıyor. Ece’nin babası kaputun altından başını kaldırıyor, ikinize bakıyor, sonra yine motora dönüyor. Ece yanakları al al, simidi basamağa bırakıyor.', 'ece_kizdin'],
      ['ece', 'Biliyorum. Biliyorum, tamam mı? Bu sabah dört kere aynanın karşısında kendime bağırdım. Sen beşinci oldun. Teşekkürler.', 'ece_kizdin'],
      [N, 'Ece ayağa kalkıyor, iki basamak çıkıyor, sonra geri inip yanına oturuyor. Kızgın ama gitmiyor. Ece hiçbir zaman kızgınken gitmez. Bu onun en kötü huyu ve en güzel huyu.', 'ece_kizdin'],
      [N, 'Kolunu omzuna atıyorsun. Ece önce kaskatı. Sonra başını omzuna yaslıyor. Saçının topuzu çenene batıyor. Kıpırdamıyorsun.', 'ece_sarildin'],
      ['ece', 'Böyle durursak kamyonet belki hiç gelmez. Şaka. Şaka yaptım. Kötü şaka. Dur, kalkma.', 'ece_sarildin'],
      [N, 'Ece’nin serçe parmağı seninkine doluyor. İlkokulda bir sözü böyle mühürlerdiniz. En son ne zaman yaptınız, ikiniz de hatırlamıyorsunuz.', 'ece_ortak'],
      ['ece', 'İkimiz. Tamam. Bir kişi bir fincan, iki kişi iki fincan. Matematik bu. Nurhan Hoca gurur duyardı.', 'ece_ortak'],
      [N, 'Ece’nin babası arabanın kapısını çarpıyor. Kapı kapanmıyor, geri açılıyor. Bir daha çarpıyor. Yine açılıyor. Adam alnını arabanın tavanına dayıyor ve öylece kalıyor.'],
      ['ece', 'Babam bir haftadır uyumuyor. İzmir’deki işe pazartesi başlayacaktı. Başlayamazsa başkasını alacaklar. Bunu dün öğrendim. Dilekten sonra.'],
      [N, 'Ece bunu söylerken babasına bakmıyor. Kolilere bakıyor. Ece kırılır yazan koliye.'],
      ['ece', 'Kafedeki çocuk bir şey daha dedi. Pirincin bedeli şimdi alınmaz, dedi. Sonra alınır. Ne zaman diye sordum. “Yeter dediğinde” dedi. Ne demek bu, bilmiyorum.'],
      [N, 'Ece ağzını açıp kapatıyor, deneme yapar gibi. “Bak, bütün kelimelerim yerinde. Ben, sen, hayır, Ece, simit. Hepsi burada.” Sevinmesi gerekirken sevinmiyor.'],
      [N, 'Telefonun titriyor. Bir mesaj, bilinmeyen bir numaradan. Tek satır: “Köpük’te bekliyorum. Kahve benden. Fincanlarını getir. A.”'],
      [N, 'Ekranı Ece’ye çeviriyorsun. Ece kaşlarını kaldırıyor. “A” diyor. “Arda. Kafedeki çocuk. Numaranı ben vermedim.” Bir an susuyor. “Galiba ben verdim. Ağlarken her şeyi veriyorum.”'],
      ['ece', 'Ben gelemem. Annem beni kolilerin başına diktirdi. Sen git. Ama dikkat et. Çok tatlı konuşuyor. Tatlı konuşan çocuklar acı kahve yapar.']],
      next: 'd3' },

    d3: { set: 'kafe', bolum: 'Öğle · Köpük', on: ['arda'], lines: [
      [N, 'Köpük, sahil yolunun çarşıya döndüğü köşede. Camında beyaz boyayla çizilmiş bir köpük bulutu var. Bulutun bir yanı yağmurdan akmış, gözyaşı gibi.'],
      [N, 'İçerisi küçük, sıcak. Beş masa, birbirine uymayan sandalyeler, duvarda eski bir saat, hiç çalışmamış gibi on biri yedi geçe durmuş. Tavandan sarı ampuller sarkıyor.'],
      [N, 'Tezgâhın arkasındaki rafta yüzlerce fincan. Her biri başka desen. Ve ortada, rafın en görünen yerinde, sarı, mat, tombul bir cezve. Pirinç. Sapına kırmızı bir kurdele bağlanmış.'],
      [N, 'Tezgâhın arkasında bir çocuk. On yedi, belki on sekiz. Kızıl kahverengi bir önlük, kolları sıvalı, bileğinde dövme gibi duran bir kahve lekesi. Saçı kıvırcık, bir tutamı alnına düşüyor.'],
      [N, 'Sen içeri girerken bir fincanın içine bakıyor. Başını kaldırmadan konuşuyor.'],
      ['arda', 'Orta. Şekerli ama çok değil. Kahveyi orta içen insan kararsızdır derler. Ben öyle demem. Ben, dengeli derim.'],
      [N, 'Başını kaldırıyor. Gözleri koyu, gülüşü bir tarafa kaymış. Seni görünce gülüşü kaymayı bırakıp dosdoğru yerine oturuyor.'],
      ['arda', 'Ben Arda. Bu dükkân annemin. Cezve babaannemin. Kahve de, şimdilik, benim. Sen de {ad} olmalısın. Bakır cezvenin yeni sahibi. Otur, ayakta konuşulmaz.'],
      [N, 'Anneannenin cümlesi kulağında: ayakta sorulan sorunun cevabı da ayakta kalır. Tezgâhın önündeki yüksek tabureye oturuyorsun.'],
      [N, 'Arda cezveyi raftan almıyor. Onu ocağın yanındaki ikinci, sıradan cezveye uzanıyor. Kahveyi ölçüyor, şekeri ölçüyor, suyu ölçüyor. Her hareketi bir dans adımı gibi sayılı.'],
      ['arda', 'Merak etme, bu büyüsüz. Büyülüsünü sana yapmam. Dün bir kıza yaptım, bak ne oldu. Kamyonet yolda kaldı, değil mi? Su borusu patladı. Babasının arabası.'],
      ['arda', 'Pirinç böyle. Kaba değildir. Hiçbir şeyi kırmaz. Sadece işleri biraz geciktirir. Bir boru, bir lastik, bir imza. Küçük şeyler. Çok küçük şeyler. Hiç durmadan.'],
      [N, 'Kahve önüne geliyor. Köpüğü kusursuz. Fincan büyüsüz, beyaz, kulpu biraz eğri. Bir yudum alıyorsun. Gerçekten orta. Gerçekten dengeli.'],
      [N, 'Arda kollarını tezgâha dayıyor, yüzü yüzüne bir karış. Fincanının dibine bakmak için değil, gözlerine bakmak için eğildiği belli.'],
      ['arda', 'Bitirince ters çevir. Büyüsüz falına bakayım. Büyüsüz fal daha dürüsttür. Hiçbir şey olmaz, sadece söyler.']],
      ipucu: 'Arda bir şey satıyor, ama ne olduğunu sen seçeceksin. Gülümsersen kapı aralanır, ciddi durursan bilgi gelir, Ece’yi sorarsan Ece’ye bir adım yaklaşırsın.',
      choices: [
        { t: 'Fincanı ters çevir: “Bakalım. İçinde bir A var mı?”', to: 'd3b', set: 'arda_flort', guven: { arda: +1 }, toast: 'Arda’nın gülüşü yine yana kaydı.' },
        { t: 'Fincanı kenara it: “Fal değil. Kural anlat.”', to: 'd3b', set: 'arda_is', guven: { anne: +1 } },
        { t: 'Kahveyi bitirmeden sor: “Ece’nin dileğini nasıl bitiririz?”', to: 'd3b', set: 'ece_icin', guven: { ece: +1 } }] },

    d3b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Fincanı ters çeviriyorsun. Arda bir süre bekliyor, sonra fincanı kaldırıp dibine bakıyor. Uzun uzun. Kaşları bir kalkıyor, bir iniyor.', 'arda_flort'],
      ['arda', 'Bir A yok. Ama bir K var. Ne yazık. K’nin yanında bir kuş var, kanatları açık. Biri gidiyor, biri dönüyor. Bir de kapı. Hep kapı, bu mahallede herkesin falında kapı.', 'arda_flort'],
      ['arda', 'Neyse. A’lar sonradan gelir. Fal geç kalanları sevmez ama ben severim.', 'arda_flort'],
      [N, 'Arda fincanı yavaşça kenara koyuyor. Gülüşü siliniyor, yerine dükkân sahibinin yüzü geliyor. Bir tezgâhı yıllardır kollayan birinin yüzü, on yedi yaşında.', 'arda_is'],
      ['arda', 'Kural. Tamam. Annem de böyle. Kuralsız kahve içmez. Dinle o zaman.', 'arda_is'],
      [N, 'Arda bir an duruyor. Sana değil, Ece’nin dün oturduğu masaya bakıyor. Pencerenin yanındaki. Masanın üstünde hâlâ buruşturulmuş bir peçete var.', 'ece_icin'],
      ['arda', 'Ben de bunu soruyorum kendime. Dün gece uyuyamadım. Bana inan, ilk defa bir müşteri için uyuyamadım. Normalde kendim için uyuyamam.', 'ece_icin'],
      ['arda', 'Pirinç bekletir. Bunu bil. Bakırınki gibi bir şeyi yapmaz; bir şeyi yapılmaktan alıkoyar. Bir yolculuğu, bir vedayı, bir kapanışı. Yapmaz, bekletir.'],
      ['arda', 'Bedeli de bekletir. Dileyen dilediği an bir şey kaybetmez. Dilek bitince kaybeder. O zamana kadar söylemediği en önemli kelimeyi.'],
      [N, 'O zamana kadar söylemediği en önemli kelime. Ece’nin yüzü gözünün önüne geliyor. Ece’nin söylemediği bir kelime var mı? Var. Herkesin var.'],
      ['arda', 'Dilek de dileyen yeter deyince biter. Kendi ağzıyla. Kimse onun yerine diyemez. Ben diyemem, sen diyemezsin, annesi diyemez. Ece yeter der, kamyonet gelir. Ve bedel gelir.'],
      ['arda', 'Demezse? Babaannem bir adam bilirdi. Düğününü ertelemek için içmiş. Kırk yıl sonra hâlâ nişanlıydı. Nişanlısı da kırk yıl bekledi. Sonra bekleme işini bıraktı, ölüm geldi.'],
      [N, 'Arda bunu söylerken eli tezgâhın üstündeki bezde, durmadan aynı yeri siliyor. Lekesiz bir yeri.'],
      ['arda', 'Ece’ye bir söz verdim. Dün. Ağlarken. Ona dedim ki: bir şey olursa senin arkadaşını bulurum. Bakırlı olanı. O sana yardım eder.'],
      ['arda', 'Bir de sana söylenmesi gereken bir şey var. Bu gece Ocak toplanıyor. Kartı aldın, biliyorum. Bütün Ocak biliyor. Dün gece dört yüz kişinin önünde bir dilek tutuldu.'],
      [N, 'Kafenin kapısının zili çınlıyor. Soğuk bir hava içeri giriyor, arkasından tanıdık bir nane kokusu.']],
      next: 'd3c' },

    d3c: { set: 'kafe', on: ['arda', 'kaan'], lines: [
      [N, 'Kaan kapıda. Ceketinin yakası yine bir yandan içe kıvrık, saçı yine aynaya bakmadan taranmış. Seni görüyor. Sonra Arda’yı görüyor. Sonra Arda’nın sana bir karış eğik duran omuzlarını.'],
      [N, 'Kaan’ın yüzünde bir şey kıpırdıyor. Kıskançlık değil, daha eski bir şey. Bir yarışa geç kalmış birinin yüzü.'],
      ['kaan', 'Seni evde bulamadım. Annen “Çarşıya indi” dedi. Ben de… indim.'],
      ['arda', 'Kaan. Yeşil kapının torunu. Seni tanıyorum. Sade, şekersiz, acele. Geçen hafta üç kere geldin, üçünde de pencereden yokuşa baktın.'],
      [N, 'Kaan cevap vermiyor. Bileğinde boncuk yok, yerinde bir iz. Parmaklarıyla izi yokluyor.'],
      [N, 'Bileğinde senin bağladığın bağcık. Ece’nin kopan bağcığının yarısı. Kaan farkında olmadan onu çeviriyor, saat yönünde, durmadan.', 'boncuk'],
      [N, 'Kahve sözün aklına geliyor. Bu gece her şey bitince, benimle bir kahve iç. Büyüsüz. Her şey bitmedi ama işte bir kafedesiniz.', 'kahve_sozu'],
      ['kaan', 'Kahve sözün vardı. Her şey bitince. Bir şey bitmedi gibi ama ben ısrar etmiyorum. Sadece… soruyorum.', 'kahve_sozu'],
      [N, 'Yokuşta Kaan’ın yarım kalan cümlesini şakaya vurmuştun. Önce hayatta kalalım demiştin. Hayattasınız. Kaan bunu söylemiyor ama yüzü söylüyor.', 'flort_kacti'],
      [N, 'Arda tezgâhın arkasında bir fincanı parlatıyor. Kulakları burada. Kaan’ın kulakları kızarıyor. Seninkiler de, galiba.'],
      ['arda', 'Masaya oturun isterseniz. Sade bir, orta bir. Anlaşamayan bir çift gibi. Benden.'],
      [N, 'Çift kelimesi kafenin içinde bir zil gibi çınlıyor. Kaan boğazını temizliyor. Arda masum bir yüzle başka bir fincanı parlatmaya başlıyor.']],
      ipucu: 'Bu masada kimin karşısına oturursan, bu gece Ocak’ta kimin yanında duracağını da seçmiş olursun.',
      choices: [
        { t: 'Kaan’ın koluna dokun: “Pencerenin yanındaki masa. Sade bir, orta bir.”', to: 'd4', set: 'kaanla_otur', guven: { kaan: +1 }, toast: 'Kaan sandalyeni çekti.' },
        { t: 'Tabureden kalkma: “Ben burada iyiyim. Arda kural anlatıyordu.”', to: 'd4', set: 'arda_kalsin', guven: { arda: +1, kaan: -1 } },
        { t: 'Ortadaki masayı göster: “Üçümüz. Arda da gelsin. Bu iş hepimizin.”', to: 'd4', set: 'masa_dort', guven: { arda: +1, kaan: +1 } }] },

    d4: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Pencerenin yanındaki masa. Ece’nin dün oturduğu masa. Peçete hâlâ orada; Kaan onu katlayıp kenara koyuyor, sanki birinin eşyasıymış gibi özenle.', 'kaanla_otur'],
      [N, 'Arda iki fincan getiriyor. Birini Kaan’ın, birini senin önüne koyuyor. Kaan’ınkinde bir kalp çizili köpükte. Seninkinde bir soru işareti. Arda göz kırpıp gidiyor.', 'kaanla_otur'],
      [N, 'Kaan kalbi kaşığıyla bozuyor. Hızlı, utanmış. Sonra bozduğuna pişman, kaşığı bırakıyor. Masanın altında dizleriniz bir kere değiyor. İkiniz de çekmiyorsunuz.', 'kaanla_otur'],
      [N, 'Kaan bir süre kapıda duruyor. Sonra pencerenin yanındaki masaya tek başına oturuyor. Sade kahvesini kendisi istiyor. Arda getiriyor, bu sefer köpüğünde hiçbir şey yok.', 'arda_kalsin'],
      [N, 'Arda tezgâhın arkasından sana kuralları anlatmaya devam ediyor. Ama sesi yarı yarıya. Gözü pencerenin yanındaki masada. Senin gözün de. Kaan bir kere bile dönüp bakmıyor.', 'arda_kalsin'],
      [N, 'Ortadaki masa. Dört sandalye, üçü dolu. Arda önlüğünü çıkarmadan oturuyor, kollarını kavuşturuyor. Kaan karşına, Arda yanına. Boş sandalye Ece’nin.', 'masa_dort'],
      [N, 'Arda ile Kaan birbirine bir süre bakıyor. İki kedinin aynı pencereye bakması gibi. Sonra Arda gülüyor. “Tamam” diyor. “Barış. Kahve masasında savaş olmaz. Annemin kuralı.”', 'masa_dort'],
      [N, 'Kaan’a dünü anlatıyorsun. Yokuşu, termosu, siyah arabayı, gümüş cezveyi. Kaan dinlerken kaşığını fincanın kenarına vuruyor. Bir, iki, üç. Sonra duruyor.'],
      [N, 'Kartı cebinden çıkarıp masanın ortasına koyuyorsun. Gümüş Fincan Gazinosu. Kaan karta bakıyor ve bir şey oluyor.'],
      [N, 'Kaan’ın yüzünden bir gölge geçiyor. Bir saniye. Daha kısa. Kartı tanıyor. Kenarlarındaki yaldızı, kabartma harfleri. Elini masanın altına çekiyor.'],
      ['kaan', 'Hiç duymadım. Sahil yolunda mı? Hiç gitmedim oraya. Babaannem de hiç söz etmedi.'],
      [N, 'Kaan bileğini ovuşturuyor. Boncuğun olmadığı yeri. Saat yönünde. Durmadan.'],
      [N, 'Bu el hareketini biliyorsun. İlk gün okul yolunda, sana adını neden sorduğunu anlatırken de böyle yapmıştı. Sınıfta herkesin adını öğreniyorum demişti. O zaman da yalan söylüyordu.'],
      [N, 'Arda tezgâhın arkasından ya da masanın öbür ucundan Kaan’a bakıyor. Bir şey biliyor. Ağzını açıyor, sonra kapatıyor. Fincanını kaldırıp içine bakıyor; sanki cevap orada.'],
      ['kaan', 'Neden öyle bakıyorsun bana? Bir kart işte. Kâğıttan.']],
      ipucu: 'Kaan iyi yalan söyleyemiyor. Bunu yüzüne vurursan gerçek bugün gelir ama yaralı gelir. Bırakırsan kendi gelmesini beklersin.',
      choices: [
        { t: 'Gözlerinin içine bak: “Yalan söylüyorsun. Hem de çok kötü.”', to: 'd4b', set: 'kaan_yalan_fark', guven: { kaan: -1, anne: +1 }, toast: 'Kaan kahvesine baktı.' },
        { t: 'Elini masanın altında bul, sıkıca tut, soruyu bırak', to: 'd4b', set: 'kaan_guven', guven: { kaan: +1 } },
        { t: 'Kartı Kaan’ın önüne it: “Sende kalsın. Bu akşam bana getirirsin.”', to: 'd4b', set: 'kart_kaana', guven: { kaan: +1, arda: -1 } }] },

    d4b: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Kaan bir süre kahvesine bakıyor. Yüzü kızarmıyor bu sefer. Bembeyaz oluyor.', 'kaan_yalan_fark'],
      ['kaan', 'Biliyorum. Kötü yalan söylüyorum. Babaannem de söylerdi. Bunu bana bir gün anlatman gerekecek derdi, en iyisi bugün anlat.', 'kaan_yalan_fark'],
      ['kaan', 'Bugün değil. Söz. Ama bugün değil. Bu gece seninle geleceğim oraya. Gelince anlarsın. Ya da anlamazsın. Ben bile anlamıyorum.', 'kaan_yalan_fark'],
      [N, 'Elini masanın altında buluyorsun. Kaan irkiliyor, sonra parmakları seninkilerin arasına kayıyor. Sıkıyorsun. Bileğini ovuşturmayı bırakıyor.', 'kaan_guven'],
      ['kaan', 'Teşekkür ederim. Neden teşekkür ettiğimi sorma. Sorarsan söylerim, o yüzden sorma.', 'kaan_guven'],
      [N, 'Kartı onun önüne itiyorsun. Kaan karta dokunmuyor. Bir süre bakıyor. Sonra alıp ceketinin iç cebine koyuyor. Göğsüne, kalbin olduğu yere.', 'kart_kaana'],
      ['kaan', 'Getiririm. Bu akşam. Sana söz. Bu kartı daha önce hiç… Neyse. Getiririm.', 'kart_kaana'],
      [N, 'Arda bunu görüyor. Bir şey söylemiyor ama tezgâhın üstündeki bezi bırakıp önlüğünün cebine sokuyor. Sanki bir şeyi saklamak ister gibi.', 'kart_kaana'],
      [N, 'Kafenin duvarındaki saat on biri yedi geçe durmuş. Arda’ya soruyorsun neden. Gülüyor. “Babaannem o saatte bir dilek tuttu” diyor. “Saat de bekliyor. Pirinç her şeyi bekletir.”'],
      [N, 'Köpük’ten çıkarken Arda kapıda sana yetişiyor. Bir şey uzatıyor: kâğıda sarılmış bir kurabiye ve küçük bir fiş. Fişin arkasında bir telefon numarası, bir de iki kelime: Bu gece. Dikkat.'],
      [N, 'Kaan yokuşta yanında yürüyor. Aranızda yarım metre. Bir vitrinin önünden geçerken yansımana değil, arkanıza bakıyor. Birinin gelip gelmediğine. Hep olduğu gibi. Bugün sebebini merak ediyorsun.'],
      [N, 'Yokuşun ortasında Kaan duruyor. “Akşam yedide seni alırım” diyor. Sonra yürüyor, yeşil kapıya doğru. Arkasından bakıyorsun. Bir kere bile dönmüyor. Yalan söyleyemeyen biri dönmez.']],
      next: 'd5' },

    d5: { set: 'oda', bolum: 'Akşamüstü · Kapı', on: ['defne'], lines: [
      [N, 'Akşamüstü. Odada keseyi açıp fincanlara bakıyorsun. Telve hâlâ kuru, kupkuru. Parmağını dibine değdirince telve toz gibi kalkıyor, sonra yeniden yerine çöküyor.'],
      [N, 'Kapı zili çalıyor. Tek, uzun, kararlı. İki kısa bir uzun değil. Ece değil.'],
      [N, 'Kapıyı açıyorsun. Defne. Saçında bordo kurdele yok bugün. Saçı açık, omuzlarına dökülüyor, daha küçük görünüyor. Elinde termos yok. Eli bomboş, ne yapacağını bilmiyor.'],
      ['defne', 'Merhaba. Bu kişi… Ben… Bak, bugün daha iyi. Bazen kayıyor. Bazen çıkıyor. Galiba kızınca çıkıyor.'],
      [N, 'Defne bir an gülümsüyor, sonra gülümsemeyi geri alıyor, sanki gülümsemek de bir kelimeymiş gibi.'],
      [N, 'Defne dün bahçede bir kere ben demişti. Ağlarken. Sen ona ben kelimesini aynada gösterir gibi söylemiştin. Bugün kapıda duruşu da o aynanın önündeki gibi.', 'defne_ben'],
      [N, 'Defne’nin dolabını açmıştın. Fotoğrafı görmüştün. Bir gün bana da bakacak. Defne bunu biliyor. Kapıda bir adım geri duruyor, eşiği geçmiyor.', 'dolap'],
      ['defne', 'Fincanımı istemeye geldim. Babaannemin fincanını. Dün gece sende kaldı. Bilerek ya da bilmeyerek. Bu kişi yargılamıyor. Yalnızca istiyor.'],
      ['defne', 'Bir de şu var. Bu gece Ocak. Biliyorum. Bu kişinin adı orada okunacak. Dört yüz kişinin önünde dilek tutan kişi olarak. Bunu senden duymak istemezdim ama başka kimseden duyamam.'],
      [N, 'Defne’nin sesi düz. Program okur gibi. Ama elleri ceplerinde, ceplerinin içinde yumruk yapılmış. Kumaşın altında belli.'],
      [N, 'Kese masanın üstünde. İki fincan yan yana. Kurallar kafanda dönüyor: iki ikiz fincan, aynı cezve, aynı anda. Bir fincanı verirsen çift bozulur. Vermezsen Defne’nin fincanını tutarsın. Babaannesinin.'],
      ['defne', 'Babaannem bütün gün pencerede oturdu. Bu kişiye bir şey söylemedi. Ama bir kere, yalnızca bir kere, dönüp baktı. Bu kişiye. Sonra yine pencereye döndü.']],
      ipucu: 'Fincan Defne’nin, ama çift senin elinde. Verirsen bir güven kazanırsın ama çifti bölersin. Tutarsan Defne’yi kapıda bırakırsın. Üçüncü yol ikisinin arasında.',
      choices: [
        { t: 'Fincanını keseden çıkar, avucuna koy', to: 'd5b', set: 'fincan_defneye', guven: { defne: +1 }, toast: 'Defne fincanı iki eliyle tuttu.' },
        { t: 'Keseyi kapat: “Bu gece bitene kadar ikisi bende kalacak.”', to: 'd5b', set: 'fincan_bende', guven: { defne: -1, anne: +1 } },
        { t: 'Kapıyı ardına kadar aç: “Bu gece benimle gel. Fincanını orada kendi elinle tutarsın.”', to: 'd5b', set: 'defne_davet', guven: { defne: +1 } }] },

    d5b: { set: 'oda', on: ['defne'], lines: [
      [N, 'Fincanı Defne’nin avucuna koyuyorsun. Soğuk. Defne iki eliyle tutuyor, bir kuş tutar gibi. Kurumuş telveye bakıyor, kendi dileğinin izine.', 'fincan_defneye'],
      ['defne', 'Teşekkür ederim. Bu kişi… ben… teşekkür ederim. Gördün mü, kayıyor. İyi bir şey olunca kayıyor.', 'fincan_defneye'],
      [N, 'Kesende artık bir fincan, bir boş yuva. Elli yıl önce anneannenin kesesi nasılsa, öyle. Kadifenin çukuruna bakıyorsun. Bunu sen yaptın. Bir boşluk.', 'fincan_defneye'],
      [N, 'Keseyi kapatıyorsun. Defne kesenin ipine bakıyor, sonra yüzüne. Gözlerinde öfke değil, tanıma var. Bunu kendisi de yapardı.', 'fincan_bende'],
      ['defne', 'Haklısın. Bu kişi de yapardı. Bu kişi zaten yaptı. Tamam. Bu gece. Ama bu gece bitince.', 'fincan_bende'],
      [N, 'Kapıyı ardına kadar açıyorsun. Defne eşikte duruyor. Sonra ilk defa eşiği geçip içeri bir adım atıyor. Kendi ayaklarına bakıyor, şaşırmış gibi.', 'defne_davet'],
      ['defne', 'Yedide. Bu kişi… ben… yedide burada olurum. Saatimi kurarım. Bilirsin, kronometre. Bu kişinin tek dostu.', 'defne_davet'],
      [N, 'Defne giderken merdivende duruyor. Arkasını dönmeden konuşuyor.'],
      ['defne', 'Lâl Hanım’ı tanıyorum. Babaannemin dolabında bir fotoğrafı var. Üç kız. Üçüncüsü fotoğrafın kenarında, yarısı kesik. Babaannem bir kere sordum diye üç gün konuşmadı.'],
      [N, 'Üç kız. Senin bildiğin fotoğrafta iki kız var. Saniye ve Nermin. Biri cezve, biri fincan tutuyor. Peki fotoğrafı kim çekti?'],
      [N, 'Defne’nin ayak sesleri merdivende kayboluyor. Pencereden bakıyorsun. Yokuşun başında duruyor, yokuşun sonuna bakıyor. Bir pencereye bakan bir pencere gibi.'],
      [N, 'Saat yediye çeyrek var. Anneannen kapını aralıyor. Elinde mor hırkası değil, başka bir şey: eski, gümüş düğmeli bir yelek. Sana uzatıyor.'],
      ['anne', 'Annemindi. Ocak’a giderken giyerdi. Bakırın kızı olduğunu herkes görsün diye. Gümüş düğmeleri de o kadının ailesinden. Bir zamanlar dosttuk, Ocak’ta herkes dosttu.'],
      [N, 'Yeleği giyiyorsun. Biraz büyük, omuzlarından düşüyor. Anneannen düğmelerini birer birer iliklerken elleri titremiyor. Son düğmede duruyor. İliklemiyor. “Bu açık kalsın” diyor. “Kaçmak gerekirse.”']],
      next: 'd6' },

    d6: { set: 'gazino', bolum: 'Gece · Gümüş Fincan Gazinosu', mood: 'gece', on: ['lal'], lines: [
      [N, 'Sahil yolu. Deniz kapkara, iskele lambaları suyun üstünde titriyor. Yolun sonunda, iki palmiyenin arasında, neonları yarı yanık bir tabela: GÜMÜŞ FİNCAN. Son harfin ışığı yanıp sönüyor.'],
      [N, 'Kaan yanında, ceketinin önü ilikli. Arabadan beri tek kelime etmedi. Kapının önünde duruyor, tabelaya bakıyor. Bir şeyi hatırlar gibi.', 'kaanla_otur'],
      [N, 'Kaan yanında. Dakikası dakikasına geldi, kapıda bekledi, “Gidelim” dedi. Kafede masasına oturmadığını hiç anmadı. Anmamasının ağırlığı ceketinde.', 'arda_kalsin'],
      [N, 'Defne arkanda, kronometresi bileğinde. Gazinonun kapısına bakınca saatini durduruyor. “Bu kişi buraya hiç gelmedi” diyor. “Ama yolu biliyordu.”', 'defne_davet'],
      [N, 'İçerisi kırmızı kadife ve eski bir parlaklık. Yuvarlak masalar, beyaz örtüler, her masada tek bir mum. Tavanda dev bir avize, kristallerinin yarısı eksik. Sahnenin perdesi gümüş rengi, yamalı.'],
      [N, 'Salonda yirmi kişi var, belki otuz. Kimi tek başına, kimi ikişer. Hepsinin önünde birer fincan. Hepsi farklı. Hepsi sana bakıyor; yeleğine, gümüş düğmelere, açık kalan son düğmeye.'],
      [N, 'Sahnede bir piyano, bir mikrofon. Mikrofonun önünde Lâl Hanım. Gece mavisi elbise, topuzunda solgun orkide, boynunda zincir, zincirin ucunda gümüş cezve. Şarkı söylüyor.'],
      [N, 'Anneannenin radyosundaki şarkı. Elli yıl önceki gösterinin şarkısı. Nakaratın yüksek yerine geliyor ve sesi hiç çatlamadan, kusursuz, bir bıçak gibi oradan geçiyor.'],
      [N, 'Ece’nin çatladığı yer. Nermin Hanım’ın durduğu yer. Anneannenin radyoyu kıstığı yer. Lâl Hanım orada hiç durmuyor. Bu kusursuzluk sana tuhaf geliyor. Soğuk.'],
      [N, 'Şarkı bitiyor. Kimse alkışlamıyor. Burada alkış yok gibi. Herkes fincanını bir kere tabağına vuruyor. Tık. Otuz fincan. Tık.'],
      [N, 'Lâl Hanım sahneden iniyor, doğrudan senin masana geliyor. Oturmadan önce bir garsona işaret ediyor. Garson bir tepsi getiriyor. Tepside bir şişe değil, bir kutu. Kadife kaplı, uzun, dar.'],
      ['lal', 'Hoş geldin, bakırın kızı. Yelek yakışmış. Annesininkini vermiş demek Saniye. Son düğmeyi açık bırakmış. Hâlâ kaçmayı düşünüyor.'],
      [N, 'Kutuyu açıyor. İçinde, kadife yuvalara dizili, yüzlerce küçük cam şişe. Her biri serçe parmağı kadar. Her birinin dibinde bir tutam kuru, siyah telve. Her birinin boynunda ince bir etiket.'],
      [N, 'Etiketleri okuyorsun. El yazısı, eğik, gümüş mürekkeple. Evet. Annem. Yarın. Lütfen. Seni. Bir ad. Bir ad daha. Hepsinin yanında bir harf, bir tarih.'],
      ['lal', 'Gümüş saklar. Saniye sana söyledi mi? Söylemiştir. Yarısını. Öbür yarısı şu: ben hiçbir kelimeyi çalmam. Hepsi bana kendiliğinden gelir. Su nasıl denize akarsa.'],
      ['lal', 'Ve hiçbir kelimeyi satmam da. Takas ederim. Kelimeye kelime. Biri bana gönüllü bir kelime verir, ben ona istediği şişeyi veririm. Adil, değil mi? Adalet bir terazidir.'],
      [N, 'Şişelerin arasında bir boşluk görüyorsun. Bir yuva, içi boş. Etiketi duruyor ama şişesi yok. Etikette tek bir harf: L.'],
      ['lal', 'Sana bir teklifim var. Yarın değil, şimdi. Bakır cezveyi bu masaya koy. Ben de sana üç şişe vereyim. Senin hayırın. Saniye’nin özürü. Defne’nin ben’i. Üç kelime, bir cezve. Pazarlık yok.'],
      [N, 'Masanın üstündeki mum titriyor. Yeleğinin altında, çantanda, kese. Kesenin içinde cezve. Elinin altında. Hayır diyemezsin. Bunu Lâl Hanım da biliyor. Gülümsemesinden belli.']],
      ipucu: 'Hayır diyemezsin; ama reddetmenin başka yolları var. Zaman istersen kapıyı açık tutarsın. Bir şişeyi görmek istersen bir delil kazanırsın.',
      choices: [
        { t: 'Gülümse: “Olmaz.” Hayır yok ama olmaz var.', to: 'd6b', set: 'lal_olmaz', guven: { anne: +1 }, toast: 'Lâl Hanım bir an gözlerini kırptı.' },
        { t: 'Zaman iste: “Düşüneceğim.”', to: 'd6b', set: 'lal_sure', guven: { kaan: -1 } },
        { t: 'Önce görmek iste: “Anneannemin şişesini göster.”', to: 'd6b', set: 'sise_gordu', delil: 'sise_ozur', guven: { anne: +1 } }] },

    d6b: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Olmaz kelimesi masanın üstünde bir fincan gibi duruyor. Lâl Hanım bir an gözlerini kırpıyor. Sonra kahkaha atıyor. Salondaki otuz fincan aynı anda tabaklarında titriyor.', 'lal_olmaz'],
      ['lal', 'Olmaz. Saniye de öyle derdi. Hayır demezdi, olmaz derdi. Aynı inat. Torununa geçmiş. Elli yılda bir şey değişmiyor bu şehirde, inat hariç. İnat büyüyor.', 'lal_olmaz'],
      [N, 'Kaan’a olmaz dediğin geceyi hatırlıyorsun. Bahçede, çınarın altında. O gece de bir kahkaha duymuştun. Bu kahkaha ona hiç benzemiyor.', 'olmaz'],
      [N, 'Düşüneceğim. Lâl Hanım bu kelimeyi sever gibi başını yana eğiyor. Bir kedi bir fareyi sever gibi.', 'lal_sure'],
      ['lal', 'Düşün. Düşünmek iyidir. Ama acele düşün. Kelimeler beklemeyi sevmez. Pirinçliler bilir, değil mi?', 'lal_sure'],
      [N, 'Lâl Hanım kutudan bir şişe çıkarıyor. Mumun ışığına tutuyor. Dipte bir tutam telve, elli yıllık, öbürlerinden daha koyu. Etiket: özür. Yanında bir S. Bir de tarih. Bu cumartesinin elli yıl öncesi.', 'sise_gordu'],
      [N, 'Etiketin yazısına bakıyorsun. Eğik, sivri, gümüş mürekkep. Bütün şişelerdeki el yazısı aynı. Kartın arkasındaki çizik kalbin çizgisi de aynı mürekkep.', 'sise_gordu'],
      ['lal', 'Güzel, değil mi? Elli yıldır en güzel şişem. En ağırı da. Bazen gece açar bakarım. Saniye’nin sesi gelir mi diye. Gelmez. Özür kendi kendine söylenmez.', 'sise_gordu'],
      [N, 'Lâl Hanım bir şişeyi daha alıp mum ışığına tutuyor. Etiket: hayır. Yanında senin adının baş harfi. Tarih: senin doğum günün. Telve daha taze, daha açık renk.'],
      [N, 'Kendi kelimeni bir şişenin içinde görmek tuhaf. Bir fotoğrafta kendi sırtını görmek gibi. Senin ama sana ait değil.'],
      [N, 'Yan yuvada bir şişe daha. Etiket: Ece. Yanında senin harfin. Bir ad. En sevdiğin adlardan biri. Lâl Hanım parmağının ucuyla şişeye dokunuyor, okşar gibi.', 'dilek_titreme'],
      [N, 'Yan yuvada bir şişe daha. Etiket: Ece. Yanında senin harfin. Bir ad. En sevdiğin adlardan biri. Lâl Hanım parmağının ucuyla şişeye dokunuyor, okşar gibi.', 'dilek_korku'],
      [N, 'Ve en sonda bir şişe. En taze. Telvesi daha dün kurumuş. Etiket: ben. Yanında bir D.'],
      [N, 'Defne arkanda bir nefes alıyor. Bu kadar. Kendi kelimesini görmüş biri başka bir şey yapamaz.', 'defne_davet'],
      ['lal', 'Ocak birazdan başlayacak. Ben masamı kapatayım. Teklifim kalkmaz. Kelimeler sabırsızdır ama ben sabırlıyım. Elli yıldır.'],
      [N, 'Lâl Hanım kutuyu kapatıp kalkıyor. Giderken gümüş cezvesi zincirinin ucunda sallanıyor, mumun ışığını sana yansıtıyor. Bir an gözünü alıyor. Kör eder gibi değil. Sayar gibi.']],
      next: 'd7' },

    d7: { set: 'gazino', bolum: 'Ocak', mood: 'gergin', on: ['lal', 'arda', 'hoca'], lines: [
      [N, 'Garsonlar masaları sahnenin önünden çekiyor. Sandalyeler bir yarım daire oluyor. Yarım dairenin ortasına tek bir sandalye. Boş. Senin için.'],
      [N, 'Sahnenin önünde yedi sandalye, yedi küçük masa. Her masada bir cezve. Bakır olanı boş; senin yerin. Gümüş olanın başında Lâl Hanım. Pirinç olanın başında Arda, önlüğü hâlâ üstünde.'],
      [N, 'Arda sana göz kırpmıyor. Başını hafifçe eğiyor. Burada başka bir Arda. Kafedeki tezgâhın arkasındaki değil; bir tahtın yanında duran bir çocuk.'],
      [N, 'Dördüncü masada döküm, kapkara, ağır bir cezve. Başında geniş kenarlı bir şapka, yüzü şapkanın gölgesinde. Gri bir manto. Elleri masanın üstünde birbirine kenetli.'],
      [N, 'Beşinci masada şeffaf, camdan bir cezve; başında kimse yok. Altıncıda topraktan, kırık bir cezve; başında kimse yok. Yedincisinde hiçbir şey yok. Masanın kendisi var, o kadar.'],
      ['lal', 'Ocak açılıyor. Yedi ocaktan dördü burada. Cam elli yıldır gelmiyor. Toprak kırıldı. Yedinciyi kimse bilmez. Bakır yeni bir elde. Hoş geldi.'],
      ['lal', 'Ocak’ın tek yasası vardır. Büyü herkesin önünde yapılmaz. Dün gece bir okul salonunda dört yüz kişinin önünde bir dilek tutuldu. Bakır cezveyle. Bakır cezvenin sahibi buna ne der?'],
      [N, 'Bütün başlar sana dönüyor. Yarım dairenin bütün fincanları. Defne’nin gösterisindeki salon gibi; ama bu sefer dilek yok. Bu bakışlar gerçek.'],
      [N, 'Kaan yarım dairenin dışında, kapının yanında duruyor. Lâl Hanım’a bakmıyor. Lâl Hanım da ona bakmıyor. İki insan bu kadar dikkatli bakmamaya ancak birbirini çok iyi tanıyorsa çalışır.'],
      [N, 'Defne senin arkanda, sandalyenin yanında. Elleri ceplerinde. Yumruk. Yarım dairenin hepsi onu tanıyor. Kimse ona bakmıyor; dileği olan kişiye bakmak Ocak’ta ayıptır.', 'defne_davet'],
      [N, 'Defne burada değil. Ama yarım dairenin hepsi onun adını biliyor. Lâl Hanım konuşurken iki kere D harfini söylüyor. Yalnızca harfini.', '!defne_davet'],
      ['arda', 'Pirinç adına bir şey söyleyebilir miyim? Bakırlı daha üç günlük. Kuralları dün öğrendi. Ben bile dört yaşından beri öğreniyorum, hâlâ bilmiyorum.'],
      ['lal', 'Pirinç adına söyleyecek bir şeyin varsa, dün bir kıza neden kahve yaptığını da anlatırsın. Ocak bunu da duydu, Arda.'],
      [N, 'Arda susuyor. Kulakları kızarıyor. Kaan’ın kulakları gibi. Bunu bir an düşünüyorsun ve düşündüğüne kızıyorsun.'],
      [N, 'Döküm cezvenin başındaki kişi kıpırdamıyor. Şapkanın gölgesinden yalnızca çenesi görünüyor. Çenesinde bir mürekkep lekesi var. Kırmızı. Bir kalemin ucundan kaçmış gibi.'],
      ['lal', 'Sorumu yineliyorum. Bakır ne der? Suç kimin?']],
      ipucu: 'Ocak bir suçlu arıyor. Suçu üstlenirsen cezveyi riske atarsın. Defne’yi korursan bir düşman kazanırsın. Defne’yi gösterirsen kendini kurtarırsın, belki.',
      choices: [
        { t: 'Ayağa kalk: “Cezve benim. Suç da benim. Ben koruyamadım.”', to: 'd7b', set: 'suc_bende', guven: { defne: +1, anne: +1 }, toast: 'Yarım daire bir an sustu.' },
        { t: 'Defne’nin önüne geç: “Kimse onu yargılayamaz. Siz elli yıldır neredeydiniz?”', to: 'd7b', set: 'defneyi_korudu', guven: { defne: +1, kaan: +1 } },
        { t: 'Doğruyu söyle: “Cezveyi benden Defne aldı. Dileği o tuttu.”', to: 'd7b', set: 'defneyi_gosterdi', guven: { defne: -2 } }] },

    d7b: { set: 'gazino', mood: 'gergin', on: ['lal', 'arda', 'hoca'], lines: [
      [N, 'Ayağa kalkıyorsun. Yeleğin omzundan kayıyor. Düzeltmiyorsun. Yarım daire bir an susuyor; hiçbir fincan tabağına dokunmuyor.', 'suc_bende'],
      ['lal', 'Cezve senin, suç senin. Saniye de öyle demişti bir zaman. Ondan sonra elli yıl hiç konuşmadı. İyi bir başlangıç.', 'suc_bende'],
      [N, 'Defne arkanda bir şey fısıldıyor. Duymuyorsun. Ama elini sandalyenin arkasına, omzunun hemen yanına koyuyor ve orada tutuyor.', 'suc_bende'],
      [N, 'Defne’nin önüne geçiyorsun. Ya da Defne’nin olması gereken yere. Sesin salonun kubbesine çarpıp geri geliyor. Siz elli yıldır neredeydiniz?', 'defneyi_korudu'],
      [N, 'Lâl Hanım’ın kaşları kalkıyor. Arda’nın ağzının kenarı kıpırdıyor; gülmesini zor tutuyor. Kapının yanında Kaan ilk defa Lâl Hanım’a doğrudan bakıyor.', 'defneyi_korudu'],
      ['lal', 'Elli yıldır buradaydık. Bir kadın bir bahçede beklerken, bir kadın bir yokuşta beklerken, biz buradaydık. Ocak kimsenin kapısını çalmaz. Kapı çalınırsa açar.', 'defneyi_korudu'],
      [N, 'Kelimeler ağzından çıkıyor ve bir an pişman oluyorsun. Sonra pişmanlık da çıkıyor. Doğru bu. Defne aldı. Defne diledi.', 'defneyi_gosterdi'],
      [N, 'Arkanda bir ses yok. Defne kıpırdamıyor. Sonra ayak sesleri. Kapıya doğru. Kapı açılıp kapanıyor, deniz rüzgârı içeri doluyor. Mumların yarısı sönüyor.', 'defneyi_gosterdi'],
      ['lal', 'Doğru. Ocak doğruyu sever. Ama doğruyu söyleyeni her zaman sevmez. Not edildi.', 'defneyi_gosterdi'],
      [N, 'Lâl Hanım gümüş cezvesini zincirinden çıkarıp masasının ortasına koyuyor. Tık. Salondaki bütün fincanlar tabaklarına bir kere vuruyor. Tık.'],
      ['lal', 'Ocak kararını verir. Bakır cezve ocaktan düştü. Yedi gün. Yedinci gece bakır cezve ya Ocak’a teslim edilir, gümüşün emanetine; ya da sahibi Ocak’ın karşısına çıkıp borcunu kapatır.'],
      ['lal', 'Borç nedir, diye sorma. Elli yıllık bir hiç. Bir gösteri. Bir bahçe kapısı. Borçlar karışık, bakırın kızı. Yedi gün çok bile.'],
      [N, 'Arda’nın masasındaki pirinç cezve tıngırdıyor. Kendi kendine. Arda elini üstüne koyuyor, susturuyor. Sana bakıyor. Gözleri: yedi gün, ben buradayım.'],
      [N, 'Döküm cezvenin başındaki kişi ilk kez kıpırdıyor. Ayağa kalkıyor. Ağır, ölçülü. Topuk sesleri parkede saat gibi. Bu sesi bir yerden tanıyorsun.'],
      [N, 'Topuk sesleri. Saat gibi. Konferans salonunda, sıraların arasında, tam arkanda durmuştu.']],
      next: 'd8' },

    d8: { set: 'gazino', mood: 'gece', on: ['hoca', 'lal', 'arda'], son: true, lines: [
      [N, 'Döküm cezvenin başındaki kişi yarım dairenin ortasına yürüyor. Senin boş sandalyenin önüne. Durup bir an sana bakıyor. Şapkanın gölgesinde iki göz, gözlük camları mumun ışığını kırıyor.'],
      ['hoca', 'Döküm adına bir şey söyleyeceğim. Kısa. Benim derslerimde uzun konuşan kâğıdını verir çıkar.'],
      [N, 'Şapkasını çıkarıyor. Topuz. Gri tel tel. Gözlük. Çenesinde kırmızı mürekkep. Elinde, her zaman olduğu gibi, katlanmış bir kâğıt.'],
      [N, 'Nurhan Hoca.'],
      [N, 'Türev sınavı. Konferans salonu. Çok ilginç. Sonuçlar pazartesi. Bazıları daha erken. Bütün cümleler kafanın içinde birden yerine oturuyor, kâğıtları bir masaya dağıtılmış bir dosya gibi.'],
      [N, 'Sınav kâğıdını hatırlıyorsun. Üç farklı yoldan çözdüğün dördüncü soru. Nurhan Hoca çekmecesine koymuştu. “Pazartesi tekrar konuşacağız.” Hiç konuşmadınız. Okul unuttu. Herkes unuttu.', 'hepsini_yazdi'],
      [N, 'Gösteri gecesi salonun uyanışını hatırlıyorsun. “Ben ne yapıyordum az önce?” Ön sırada Nurhan Hoca’nın yanındakine sorduğu soru. Ya da sordurduğu.'],
      ['hoca', 'Döküm unutturur. Kimse dört yüz kişinin önünde yapılan büyüyü hatırlamasın diye dün gece salona ben kahve dağıttım. Çay ocağında, karton ayın arkasında. Dökümden.'],
      ['hoca', 'Velilerin hiçbiri bir şey hatırlamıyor. Bir okul gösterisi oldu, elektrik kesildi, alarm çaldı, bir sunucu kız ağladı. O kadar. Ocak’ın yasası korundu. Benim sayemde.'],
      [N, 'Kulisin köşesinde kaynayan çay ocağı. Demliğin tıkırtısı. Kokusu tozun ve makyajın kokusuna karışıyordu. Oradan geçtin. Bakmadın bile.'],
      ['hoca', 'Bu yüzden Ocak’a bir öneri getiriyorum. Yedi gün bakırlıya değil. Yedi gün bana. Yedinci gece bakır cezve bende kalsın. Ne gümüşe ne bakıra. Dökümün yanında unutulsun.'],
      ['lal', 'Döküm her şeyi unutturur. Kendini bile. Unutma Nurhan, sen de bir zaman bir şey diledin.'],
      [N, 'Nurhan Hoca cevap vermiyor. Elindeki katlanmış kâğıdı açıyor. Bir şiir. Kenarında kırmızı kalemle bir not. Sana uzatıyor.'],
      [N, 'Kâğıdı alıyorsun. Şiir dört dize. Son dizenin altı iki kere çizilmiş: Bir fincan unutur, bir fincan saklar; bir fincan, bekler bizi yokuşun başında.'],
      ['hoca', 'Cuma sınavını unutma. Gerçek bir sınav. Büyüsüz. Ve pazartesi derse geç kalma. Sana anlatmam gereken bir şey var; okulda anlatılır, burada değil.'],
      [N, 'Nurhan Hoca şapkasını takıp yürüyor. Kapının yanında Kaan’ın önünden geçerken bir an duruyor. Kaan başını eğiyor. Nurhan Hoca da. İki öğretmenle öğrenci gibi değil. İki suç ortağı gibi.'],
      [N, 'Kapı kapanıyor. Lâl Hanım sana dönüp gülümsüyor. Mumların yarısı sönük, yarısı yanık. Yüzünün yarısı aydınlık, yarısı karanlık.'],
      ['lal', 'Yedi gün, bakırın kızı. Gerçi dökümün söylediğini duydun. Herkes bir şey dilemiş bu şehirde. Herkes. Sırası gelince öğrenirsin kim neyi diledi.'],
      [N, 'Yeleğinin açık düğmesine dokunuyorsun. Kaçmak gerekirse, demişti anneannen. Kapının yanında Kaan bekliyor. Yüzünde bir soru. Ya da bir itiraf. İkisi aynı yüzde.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Pirinç. Okulda bir öğretmenin sırrı, kafede büyüsüz bir kahve ve Ece’nin hiç söylemediği bir kelime.' }
  }
};
