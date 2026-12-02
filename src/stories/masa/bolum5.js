import { N } from '../_ortak.js';

// Oturma Planı · Sezon uzatması · Bölüm 5: "İki Kişilik Süit"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Büyükada'da ilk gün ve gece. Balayı süiti oyuncuyla Deniz'in adına; kalbe dizilmiş güller, iki havlu kuğu, yastıkta
// gizli fotoğrafçıdan bir zarf. Otel bahçesinde iki çöpçatanın bahsi, Şükran Hanım'ın haritacı yeğeni Melis ve bir yıllık
// gemi projesi. Toprak gizli fotoğraflardaki parlamayı bulur. Ada yokuşunda Deniz haritasız yürür. Bora'nın sırrı patlar;
// Ezgi yağmurda son vapura biner. Bölüm, kalkan vapurdan atılmış yeni bir gizli fotoğrafla biter.
//
// Mekânlar: oda (otelin balayı süiti; Nermin Teyze'nin odası), bahce (otelin bahçesi, gündüz), sokak (ada yokuşu,
//   akşamüstü; 'bahce' ışığı), iskele (Büyükada iskelesi, gece, yağmur).
// Karakterler: sukran (sahnede), Melis yalnızca anlatıcı ağzından.
// Önceki bölümlerden okunan bayraklar: yeniden_tanis, madde3_bozuk, ayrildik, bora_sor, telefona_bak, ezgiye_guven,
//   suphe_toprak, suphe_ceren, iz_sur, kahve_iskele, kahve_sonra, valiz_teyze, yuva_deniz, yuva_toprak, sahit, foto_cuzdan,
//   madde_ask, kina_deniz.
// Bu bölümün bayrakları:
//   koltuk_deniz / koltuk_sen / oda_takas        süitte kim nerede yatacak
//   zarf_toprak / zarf_nermin / zarf_sakla       yastıktaki gizli fotoğraf (zarf_toprak: Toprak'la incelenir)
//   bahis_kabul / bahis_karsi / bahis_melis      iki çöpçatanın bahsine tepki (10. bölüm okur)
//   mercek_bak / mercek_guven / izmir_sor        Toprak ve parlama (mercek_bak ve mercek_guven: delil parlama)
//   sukran_ret / sukran_dinle / sukran_hikaye    Şükran Hanım'ın Masa 12 hikâyesi ve teklifi (sukran_hikaye: 9. bölüm okur)
//   haritasiz / harita_sende / kaybol_birlikte   ada yokuşunda Deniz'in haritası
//   gemi_git / gemi_kal / gemi_sus               Melis'in gemi projesi (8. bölüm okur)
//   bora_simdi / bora_defter / bora_sen          Bora'nın sırrı (6. bölüm okur)
//   duvar_dinle / duvar_birak / duvar_kirik      Nermin Teyze'nin duvar dinlemesi
//   ezgi_dur / ezgi_saril / ezgi_bilet           iskelede Ezgi (6. bölüm okur)

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum5 = {
  start: 's0',
  nodes: {
    s0: { set: 'oda', bolum: 'Bölüm 5 · İki Kişilik Süit', on: ['deniz'], lines: [
      [N, 'Kapının üstündeki pirinç plakada “Balayı Süiti” yazıyor. Görevli anahtarı çevirip kapıyı açıyor ve bir sihirbazın perdeyi açtığı gibi kenara çekiliyor; tavşan yerine sana bir oda çıkarıyor.'],
      [N, 'Oda beyaz ve pembe: tavanda ince bir avize, yerlerde kalın bir halı, balkon kapısında tül perdeler. Tüllerin arasından deniz görünüyor; mavi, sakin ve utanmadan güzel.'],
      [N, 'Yatağın üstüne gül yapraklarından bir kalp çizilmiş, kalbin içinde de gül yapraklarından iki harf var. Biri senin adının ilk harfi, öbürü D; botanik bir ilan-ı aşk.'],
      [N, 'Kalbin iki yanında kuğu biçiminde katlanmış iki havlu var; boyunları birbirine eğilmiş, gagaları neredeyse değiyor. Bunu bir otel çalışanı yapmış olamaz; bu kuğuları tanıyorsun.'],
      [N, 'Deniz kapının eşiğinde duruyor, içeri girmiyor; sırt çantası omzunda, haritası elinde, gözleri yataktaki iki harfte.'],
      ['deniz', 'Bunlar annemin kuğuları. Boyun kıvrımından tanırım. Annem bu otele ne zaman girdi? Vapurdan beraber indik.'],
      [N, 'Görevli boğazını temizliyor: “Odanızı bir hanımefendi hazırlattı efendim; dün akşam telefonla, ayrıntılı talimatla. Kuğular ise bu sabah bir kutu içinde geldi; gönderen yazmıyordu.”'],
      [N, 'Görevli gidiyor ve kapı kapanıyor. Odada sen, Deniz, bir yatak, iki kuğu ve gül yapraklarından bir kalp kalıyorsunuz; kalabalık bir sessizlik.'],
      [N, 'Balkonun kapısını açıyorsun ve odaya deniz kokusu doluyor. Balkonun demirine gri bir martı tüyü takılmış, rüzgârla titriyor; almıyorsun, martılarla aranızda artık bir mesafe var.'],
      [N, 'Komodinin üstündeki şampanya kovasında şampanya değil, buzların arasında iki şişe ayran var. Yanında el yazısıyla bir not: “Alkol yok. Ayık kafayla âşık olunur. N.”'],
      ['deniz', 'Bir saat önce ayrıldık. Olgun ve medeni. Şimdi gül yapraklarının üstünde duruyoruz. Bu çok medeni değil.', 'ayrildik'],
      ['deniz', 'Yarın tanışacaktık. Daha bugünden yatak aynı. Tanışma faslını atladık galiba.', 'yeniden_tanis'],
      ['deniz', 'Madde 3’ü bozdun. Ben cezayı yazacaktım. Teyzen benden önce yazmış. Gül yapraklarıyla.', 'madde3_bozuk'],
      [N, 'Süitin bir de pencereli, kanepeli küçük bir salonu var. Kanepe kısa; bir haritacının değil, bir kedinin boyuna göre yapılmış.'],
      [N, 'Deniz kanepeye bakıp önce gözüyle, sonra avucuyla, sonra kendi boyuyla ölçüyor. Rakamlar tutmuyor; yine de sırt çantasını kanepenin kenarına bırakıyor.'],
      [N, 'Sırt çantasının ağzı açılıyor ve içinden bir pusula, iki kurşun kalem, bir paket peçete ve yeşil bir diş fırçası düşüyor. Çorapları gibi yeşil; Deniz bütün hayatını tek renkle yönetiyor olmalı.'],
      [N, 'Resepsiyonu arıyorsun: başka oda var mı? Yok, bütün otel dolu; son iki oda bu sabah tutulmuş. Kim tarafından? Görevli bir an duruyor: “Şükran Hanım efendi. Yeğeniyle.”'],
      [N, 'Pencereden bahçenin ortasındaki açık yeşil şemsiye görünüyor; altında Şükran Hanım, bir fincan kahve ve yeşil kapaklı bir defter. Yukarı, balkonuna bakıp gülümsüyor.'],
      [N, 'Deniz dizleri çenesine gelecek şekilde kanepeye oturuyor. “Ben burada yatarım” diyor, “haritacılar her yerde yatar. Bir kere çadırda bir keçiyle yattım.” Sesi kararlı; dizleri değil.'],
      [N, 'Avucunda kınanın soluk dairesi duruyor, Deniz’in çizdiği daire. Bugün bu oda o dairenin içinde gibi.', 'kina_deniz'],
      [N, 'Gül yaprakları balkondan gelen rüzgârla kıpırdıyor ve kalbin bir köşesi dağılıyor. Bu gece kim nerede yatacak?']],
      ipucu: 'Bu süitte kimin nerede uyuduğu yarın bütün adanın konuşacağı şey. Her seçim bir çöpçatanı sevindirir, birini kızdırır.',
      choices: [
        { t: '“Kanepe senin, Deniz. Keçiye selamlar.”', to: 's1', set: 'koltuk_deniz', toast: 'Deniz dizlerini kucakladı.' },
        { t: '“Yatak senin. Kanepe bana göre. Ben kısayım, sen haritacısın.”', to: 's1', set: 'koltuk_sen', guven: { deniz: +1 } },
        { t: '“İkimiz de burada yatmayacağız. Süiti gelin ile damada veriyoruz.”', to: 's1', set: 'oda_takas', guven: { nermin: -1 }, toast: 'Bahçedeki şemsiye bir an kıpırdadı.' }] },

    s1: { set: 'oda', on: ['deniz'], lines: [
      [N, 'Deniz bir şey demeden kanepeye uzanıp boyunu deniyor ve ayakları kolçaktan sarkıyor. “Mükemmel” diyor; yalan söylediğini ikiniz de biliyorsunuz ve yalanı ikiniz de seviyorsunuz.', 'koltuk_deniz'],
      [N, 'Deniz itiraz ediyor, sonra bir daha ediyor, sonra kanepeye bakıp susuyor. “Peki” diyor, “ama sabah çayını ben yaparım; bu bir şart.” Yeni bir madde; kimse yazmıyor, ama ikiniz de duyuyorsunuz.', 'koltuk_sen'],
      [N, 'Deniz bir an sana bakıp burnundan kısa bir gülüşle gülüyor: “Teyzen bunu bize ödetecek.” Valizleri yeniden kapatıyorsunuz; az sonra Ezgi’nin standart odasının kapısını çalmak için koridora çıkacaksınız.', 'oda_takas'],
      [N, 'Yatağın başucunda, yastığın üstünde, gül yapraklarının altında kalmış bir şey dikkatini çekiyor: bej bir zarf. Otelin zarfı değil; kâğıdı daha kalın, köşeleri yuvarlak.'],
      [N, 'Zarfın üstünde yazı yok, yalnızca kalemle hızlıca çizilmiş küçük bir martı var; kanatları açık, gagası boş.'],
      [N, 'Zarfı burnuna götürüyorsun ve kâğıttan hafif, tanıdık ama yerini bulamadığın bir koku geliyor; bir çekmecenin içi gibi, eski bir dolabın içi gibi. Bir an sonra kaybolup gidiyor.'],
      [N, 'Açıyorsun: bu sabahki vapurun güvertesinin basılmış bir fotoğrafı. Sen ve Deniz korkulukta, rüzgârda; aile grubuna düşenin aynısı, ama kâğıda basılmış, arkasında bir satır: “Hoş geldiniz.”'],
      [N, 'Deniz yanına gelip omzunun üstünden bakıyor ve nefesini tutuyor. Fotoğrafın köşesine, sol üst köşeye bakıyor; haritacılar önce köşelere bakar.'],
      ['deniz', 'Şuraya bak. Köşede bir ışık var. İnce, beyaz, çapraz bir çizgi. Güneş değil. Güneş arkamızdaydı. Bu ışık fotoğrafın içinden geliyor.'],
      [N, 'Haklı: fotoğrafın sol üst köşesinde, gökyüzünün içinde, bir kalem çizgisi kadar ince bir parlama var. Bir hata gibi; ya da bir imza gibi.'],
      ['deniz', 'Haritalarda da olur bu. Eski bir harita taranırken camda bir çizik varsa, bütün sayfalarda aynı yere düşer. Bir haritacı bunu bir bakışta tanır. Bir fotoğrafçı da tanır.'],
      [N, 'Telefonunu açıp düğün fotoğrafına bakıyorsun: nikâh masası, martı, perde. Sol üst köşede, avizenin ışıkları arasında, aynı ince çizgi.'],
      [N, 'Bu fotoğrafı ilk gören sen değilsin; vapurda üst güverteye çıkmış, Bora’yı, Saadet Hanım’ı ve boş bir bardağı bulmuştun. Şimdi eline bir zarf geçti ve iz uzuyor.', 'iz_sur'],
      [N, 'Teyzenin defterine ilk şüpheli olarak Toprak’ın adını yazmıştın. Toprak fotoğrafçı, ama bu fotoğrafın içinde bir şey yanlış ve bunu bir fotoğrafçıya sormak gerekiyor; şüphelendiğin bir fotoğrafçıya bile.', 'suphe_toprak'],
      [N, 'Teyzenin listesinde Ceren’in adı ilk sırada, ama Ceren adada bile değil. Peki zarfı yastığa kim bıraktı?', 'suphe_ceren'],
      [N, 'Kapı üç kez, kısa kısa çalınıyor ve koridordan teyzenin sesi geliyor: “Yavrum! Öğle yemeği! Bahçede! Masa planı hazır!” Zarf elinde; kime göstereceksin?']],
      ipucu: 'Bu zarfın sırrını kiminle paylaşırsan, gizli fotoğrafçının peşinde o da olacak. Ya da sen yalnız kalacaksın.',
      choices: [
        { t: 'Zarfı cebine koy: “Toprak’a göstereceğim. O ışığı bir fotoğrafçı okur.”', to: 's2', set: 'zarf_toprak', guven: { toprak: +1 } },
        { t: 'Kapıyı aç, zarfı teyzene ver: “Fotoğrafçın odama girmiş, teyze.”', to: 's2', set: 'zarf_nermin', guven: { nermin: +1 } },
        { t: 'Zarfı valizin dibine sakla. Kimseye söyleme.', to: 's2', set: 'zarf_sakla', toast: 'Deniz bir şey demedi. Haritasına bir işaret koydu.' }] },

    s2: { set: 'bahce', mood: G, on: ['nermin', 'sukran'], lines: [
      [N, 'Teyzen zarfı alıp fotoğrafa bakıyor ve bir saniye içinde yüzünün rengi üç kez değişiyor: kırmızı, beyaz, sonra çok hafif bir pembe. “Odana girmiş” diyor, “benim kuğularımın yanına.” Kuğular onun değil; bunu söylemiyorsun.', 'zarf_nermin'],
      [N, 'Otelin bahçesi çam ağaçları, begonviller ve beyaz masalarla bir teras gibi denize iniyor. Garsonlar masaların arasında dolaşıyor; adada kimse acele etmiyor, acele etmek burada ayıp sayılıyor.'],
      [N, 'Bahçenin bir ucunda Nermin Teyze’nin kurduğu masa var: uzun, beyaz örtülü, ortasında bir vazo kır çiçeği. Başındaki kartta “Balayı Masası” yazıyor.'],
      [N, 'Bahçenin öbür ucunda Şükran Hanım’ın masası: kısa, yuvarlak, ortasında bir vazo beyaz gül. Başındaki kartta “Asıl Masa” yazıyor; isimlendirmede bile savaş var.'],
      [N, 'İki masanın arası yirmi adım. Garsonlar o yirmi adımı yürürken bir süre duraksıyor; hangi masaya önce gideceklerini bilmiyorlar, çünkü ikisinin de hatırı kalacak.'],
      [N, 'Bir garson sonunda iki masaya aynı anda gitmenin bir yolunu buluyor: ekmek sepetini birine, su sürahisini öbürüne bırakıyor. Teyzen sepete, Şükran Hanım sürahiye bakıyor ve ikisi de öbürününkini istiyor.'],
      [N, 'Teyzenin masasında oturma planı her zamanki gibi titiz: sen ve Deniz yan yana, Toprak karşınızda, gelin ile damat başta, Saadet Hanım teyzenin sağında. Teyzen ortada, her şeyi görüyor.'],
      [N, 'Teyzen sana yer gösterirken kulağına eğiliyor: “Sabah valizini ben hazırladım, öğlen yerini ben gösteriyorum. Akşam da...” Cümleyi bitirmiyor; bitirmesine gerek yok.', 'valiz_teyze'],
      [N, 'Teyzen sana yer gösterirken kulağına eğiliyor: “Gelmiyorum diyordun sabah. Bak, geldin; ağlamadın da.” Sesinde bir zafer değil, biraz şaşkınlık var.', 'gelmiyorum'],
      [N, 'Ezgi ile Bora gelmemiş; baştaki iki sandalye boş ve garsonun ortaya koyduğu iki tabak soğuyor. Teyzen tabaklara bakıyor ama bir şey demiyor.'],
      [N, 'Şükran Hanım’ın masasında yalnızca iki kişi var: kendisi ve genç, gözlüklü, kısa saçlı yeğeni. Yeğeni bir harita açmış ve kalemle bir koyun kıyı çizgisini işaretliyor: Melis.'],
      [N, 'Deniz’in başı haritanın hışırtısını duyunca bir saat ibresi gibi dönüyor. Kıyı haritası, ölçek bir bölü beş bin; Deniz bunu yirmi adımdan okuyor.'],
      ['sukran', 'Deniz Bey! Haritacıymışsınız, değil mi? Yeğenim de haritacı. Bir projede çalışıyor. Ege’nin kıyıları. Bir gemide, bir yıl boyunca. Bir kişilik yerleri boşmuş.'],
      [N, 'Bahçe bir an susuyor; garsonlardan biri ekmek sepetini havada tutuyor. Teyzen çatalını tabağa bırakıyor ve ses bahçenin öbür ucuna kadar gidiyor.'],
      [N, 'Toprak çorbasından başını kaldırıp bir Deniz’e, bir Melis’e, bir sana bakıyor. Makinesine uzanmıyor; ama bir fotoğrafçının gözleri bu anı çoktan çekmiş.'],
      [N, 'Deniz kıpırdamıyor ama gözleri Melis’in haritasında: bir yıl, bir gemi, Ege’nin bütün kıyıları. Haritacı bir çocuğun yedi yaşından beri hayal ettiği her şey.'],
      ['nermin', 'Deniz oğlum, çorban soğuyor.'],
      [N, 'Deniz kaşığını alıp önce çorbaya, sonra Melis’in haritasına bakıyor. Bir kaşık içiyor ama tadını almıyor.'],
      [N, 'Şükran Hanım yeşil defterini koltuğunun altına alıp kalkıyor ve yirmi adımı yürüyerek teyzenin masasına geliyor. Kimse ona sandalye çekmiyor; kendisi çekiyor.'],
      ['sukran', 'Nermin, kırk yıldır aynı mahallede çöpçatanlık yapıyoruz. Sen bir masa kurarsın, ben bir masa. Senin çiftlerin boşanır, benimkiler barışır. Ya da tam tersi. Kimse sayamadı.'],
      ['sukran', 'Bir bahse girelim. Yüzük töreninde, o gazinoda, kimin çifti el ele dans ederse, öbürü defterini verir. Kırk yıllık defter. Üç kuşak.'],
      [N, 'Teyzen bordo kapaklı defterini çantasından çıkarıp masanın üstüne koyuyor, Şükran Hanım da yeşil kapaklısını yanına. İki defter, bir masa; bahçedeki bütün martılar bile bakıyor.'],
      ['nermin', 'Benim çiftim belli. Yeğenimle Deniz.'],
      ['sukran', 'Senin çiftin dün perdede sahte çıktı Nermin. Benim çiftim ise henüz tanışmadı. Ama bugün tanışacak. Deniz Bey ile Melis.'],
      [N, 'Teyzen sana, masanın bütün gözleri sana dönüyor; Deniz’in kaşığı yarı yolda, Toprak makinesini kaldırmıyor. Teyzen bahsin ortasına seni koydu; ne diyeceksin?']],
      ipucu: 'İki çöpçatanın bahsi bir ay boyunca seni izleyecek. Hangi tarafta durursan, o defter senin için açılacak.',
      choices: [
        { t: 'Teyzenin defterinin üstüne elini koy: “Kabul. Bu bahsi kazanacağız teyze.”', to: 's2b', set: 'bahis_kabul', guven: { nermin: +1 } },
        { t: '“Ben kimsenin bahsi değilim. Defterlerinizi kapatın.”', to: 's2b', set: 'bahis_karsi', guven: { nermin: -1, toprak: +1 } },
        { t: 'Kalk, Melis’in masasına git: “Bu haritayı bana da anlatır mısın?”', to: 's2b', set: 'bahis_melis', guven: { deniz: +1 }, toast: 'Şükran Hanım’ın kaşı kalktı.' }] },

    s2b: { set: 'bahce', mood: G, on: ['nermin', 'sukran', 'saadet'], lines: [
      [N, 'Elini bordo kapağın üstüne koyuyorsun ve teyzen elinin üstüne kendi elini koyuyor. Şükran Hanım bir satranç oyuncusunun açılış hamlesine güldüğü gibi gülümsüyor: “Kabul. Bir ay.”', 'bahis_kabul'],
      [N, 'İki kadın da aynı anda, aynı kaş kalkışıyla sana dönüyor; kırk yıllık rakipler bir an birbirine benziyor. Sonra Şükran Hanım defterini alıp kalkıyor: “Senin yeğenin senin gibi. Bu iyi değil, Nermin.”', 'bahis_karsi'],
      [N, 'Toprak masanın altında, kimse görmeden, ayağıyla ayağına hafifçe dokunuyor; sessiz bir alkış gibi.', 'bahis_karsi'],
      [N, 'Melis’in masasına yürüyorsun. Melis şaşkın ama memnun bir şekilde haritayı sana çevirip koyları, ölçekleri, gemiyi anlatıyor. Bir süre sonra arkandan bir sandalye sesi geliyor; Deniz de gelmiş ve haritanın öbür ucunu tutuyor.', 'bahis_melis'],
      [N, 'Melis’le Deniz bir kıyı çizgisi hakkında tartışmaya başlıyor ve sen ikisinin arasında, haritanın tam ortasında kalıyorsun. Yirmi adım ötede teyzen bunu bir kazanç mı, bir kayıp mı sayacağını bilemiyor.', 'bahis_melis'],
      [N, 'Saadet Hanım bütün bu süre boyunca tek kelime etmedi; çorbasını içti, ekmeğini böldü, dizinin üstünde bir peçete katladı. Şimdi kuğuyu masanın ortasına, iki defterin arasına bırakıyor.'],
      ['saadet', 'Oğlumu bahse koymayın hanımlar. O kendisi bir harita. Nereye gideceğini o çizer.'],
      [N, 'İki çöpçatan da Saadet Hanım’a bakıyor. Saadet Hanım gözlüğünü takıp çıkarıyor, zincirinde sallanmaya bırakıyor ve martılara ekmek atmak için bahçenin kenarındaki banka gidiyor.'],
      [N, 'Masada sessizlik. Teyzen defterini çantasına koyuyor, Şükran Hanım kendi masasına dönüyor; yirmi adım yeniden yirmi adım oluyor.'],
      [N, 'Ezgi’nin ve Bora’nın tabakları hâlâ soğuyor. Teyzen sonunda tabaklardan birinin üstüne bir peçete örtüyor; Saadet Hanım’ın kuğularından birini açıp örtü yapmış.'],
      [N, 'Bahçenin begonvilleri arasında makinesi boynunda, fötrü elinde Toprak beliriyor. Başıyla bahçenin aşağısını, çamların arasındaki bir bankı gösteriyor; gelecek misin?']],
      next: 's3' },

    s3: { set: 'bahce', mood: G, on: ['toprak'], lines: [
      [N, 'Çamların altındaki bankın önünde, iğnelerin arasından mavi lekeler hâlinde deniz görünüyor. Ağustosböcekleri öyle yüksek sesle ötüyor ki konuşmak için birbirinize yaklaşmanız gerekiyor; doğa da çöpçatanlık yapıyor.'],
      [N, 'Toprak oturup makineyi dizine koyuyor ve fötrünü yanına, bankın üstüne bırakıyor; sana yer kalmasın diye değil, sana yer kalsın diye. Arada bir şapka mesafesi.'],
      [N, 'Fötrün içinde, astarın kenarına iğneyle tutturulmuş küçük bir kâğıt görüyorsun; harfleri eski usul ve eğik, babasının el yazısı olmalı. Okumuyorsun; Toprak fark ediyor ve şapkayı ters çeviriyor.'],
      ['toprak', 'Babamın tek öğüdü. Şapkanın içine yazmış, kaybetmeyeyim diye. Bir gün okurum sana. Bugün değil. Bugün ağustosböcekleri dinliyor.'],
      ['toprak', 'Bahsi duydum. Bütün bahçe duydu. İki defter, bir masa. Benim adım iki defterde de yazılı mı, merak ediyorum. Şükran Hanım’ın defterinde neyim acaba?'],
      [N, 'Zarfı cebinden çıkarıyorsun ve Toprak fotoğrafı alıp uzun uzun bakıyor: önce ikinize, korkuluğa, rüzgâra, sonra yavaşça sol üst köşeye. Gözleri daralıyor.', 'zarf_toprak'],
      [N, 'Telefonunu çıkarıp düğün fotoğrafını açıyor ve Toprak’a uzatıyorsun. Toprak önce bütün kareye, sonra yavaşça sol üst köşeye bakıyor ve gözleri daralıyor.', '!zarf_toprak'],
      ['toprak', 'Bu bir parlama. Mercekte bir çatlak var. Işık çatlaktan girip kırılıyor ve kareye bir çizgi bırakıyor. Hep aynı yere. Hep aynı açıyla. Bu bir imza.'],
      ['toprak', 'Bunu bir fotoğrafçı bilerek yapmaz. Bir fotoğrafçı çatlak bir mercekle bir hafta bile çalışmaz. Bu ya çok eski bir makine ya da bir telefon. Kamerasının camı çatlamış bir telefon.'],
      [N, 'Makinesinin objektifini çıkarıp sana uzatıyor, sonra ikinci makinesininkini, sonra sırt çantasından bir yedek. Üç cam, üç temiz yüzey; güneş camların içinden kırılmadan geçip çıkıyor.'],
      ['toprak', 'Vapurda bana sormuştun, ya da teyzen sormuştu. Ben olsaydım çizgi olmazdı. Kendimi aklamak için söylemiyorum. Bir ışığı tarif ediyorum.', 'toprak_sor'],
      ['toprak', 'Teyzenin defterinde adım ilk sırada, biliyorum. Saadet Hanım söyledi. Gülerek söyledi. Şimdi bak, camlarım temiz. Defterden silebilirsin. Ya da silme. İyi bir yazı olmuş.', 'suphe_toprak'],
      [N, 'Ağustosböcekleri bir an susuyor, sonra hepsi aynı anda yeniden başlıyor. Toprak objektifleri sırayla yerine takıp her birini bir kere çeviriyor; elleri bir saatçinin elleri kadar dikkatli.'],
      [N, 'Telefonunun kılıfının arasından bir emlakçının kartı sarkıyor; üstünde İzmir kodlu bir telefon numarası ve tek bir kelime: “Kemeraltı.”'],
      [N, 'Toprak kartı fark ettiğini görüp onu kılıfın arasına geri itiyor, ama tamamen değil; bir köşesi dışarıda kalıyor. Bilerek mi, bilmeyerek mi?'],
      ['toprak', 'Neyse. Gizli fotoğrafçıyı bulmanın yolu bu çizgi. Kimin telefonunun camı çatlak, ona bakmak lazım. Herkesin telefonuna. Teyzeninkine bile.'],
      [N, 'Kartın köşesi rüzgârda titriyor ve Toprak bir şey bekliyor gibi; ya bir soru ya da sorulmamasını. Ne yapacaksın?']],
      ipucu: 'Toprak sana objektiflerini gösterdi. Bir fotoğrafçının camlarına bakmak da bir güvendir, ona hiç bakmamak da. Bir de o kart var.',
      choices: [
        { t: 'Objektifleri tek tek güneşe tutup bak', to: 's3b', set: 'mercek_bak', delil: 'parlama' },
        { t: 'Objektiflere bakmadan geri ver: “Sana inanıyorum. Çizgiyi birlikte arayalım.”', to: 's3b', set: 'mercek_guven', delil: 'parlama', guven: { toprak: +1 } },
        { t: 'Kartın köşesini göster: “Kemeraltı ne, Toprak?”', to: 's3b', set: 'izmir_sor', guven: { toprak: +1 }, toast: 'Toprak kartı kılıftan çıkardı.' }] },

    s3b: { set: 'bahce', mood: G, on: ['toprak'], lines: [
      [N, 'Objektifleri tek tek güneşe tutuyorsun: birincisi temiz, ikincisi temiz, üçüncüsünde ince bir toz var, Toprak üflüyor ve gidiyor. Hiçbirinde çatlak yok; Toprak seni bir çırağı izleyen usta gibi izliyor ve hiç gücenmiyor.', 'mercek_bak'],
      [N, 'Objektifleri ona geri veriyorsun ve Toprak bir an onları şaşkınlıkla elinde tutup makineye takıyor. “İnanmak” diyor, “fotoğrafçıların en az kullandığı fiil. Teşekkür ederim.”', 'mercek_guven'],
      [N, 'Kartın köşesini gösteriyorsun ve Toprak kartı kılıftan çıkarıp sana uzatıyor. “Babamın stüdyosu” diyor, “satılıyor. Ev sahibi dükkânı istiyor; bir ay içinde ya boşaltmam ya da satın almam lazım. İkisini de bilmiyorum.”', 'izmir_sor'],
      ['toprak', 'Kemeraltı’nda, bir pasajın içinde. Vitrininde hâlâ babamın çektiği bir gelin fotoğrafı var. Kırk yıllık. Gelin hâlâ gülüyor. Bu fotoğrafı oradan indirmek bana düşüyor.', 'izmir_sor'],
      [N, 'Toprak bankın arkasına yaslanıp çamların arasından denize bakıyor. Uzaktan bir vapur geçiyor ve düdüğü bir saniye geç geliyor; ışık ile ses arasındaki fark gibi.'],
      ['toprak', 'Biliyor musun, bu balayını çekmeyi kabul ettim çünkü teyzen ısrar etti. Bir de çünkü sen gelecektin. Bunu söylemeyecektim. Ağustosböcekleri gürültü yapıyor, duymamış olabilirsin.'],
      [N, 'Duydun ve o da duyduğunu biliyor. Fötrünü alıp başına koyuyor; gölgesi yüzünün yarısını örtüyor, diğer yarısı ise kızarıyor.'],
      [N, 'Kahveyi iskelede almıştın; sade. Toprak bunu hatırlıyor ve elinde bir bardak varmış gibi uzatır gibi yapıyor, sonra elini indiriyor.', 'kahve_iskele'],
      [N, '“Karada” demiştin ve ada da kara sayılır mı diye düşünüyorsun. Toprak da aynı şeyi düşünüyor olmalı; dudağının kenarı kıpırdıyor.', 'kahve_sonra'],
      [N, 'Yukarıdan, bahçenin merdivenlerinden teyzenin sesi geliyor: “Yavrum! Bisiklet kiraladım! Deniz oğlum yokuşu çıkamıyor, harita okuyor!” Toprak gülüyor, “Plan A çağırıyor” diyor; gidecek misin?']],
      next: 's3c' },

    s3c: { set: 'bahce', mood: G, on: ['sukran'], lines: [
      [N, 'Merdivenleri çıkarken begonvillerin gölgesinde açık yeşil, dantel kenarlı bir şemsiye açılıyor ve altından bir ses geliyor: “Bir dakika, yavrum. Seni de yavrum diye çağırabilir miyim? Nermin çağırıyor ya.”'],
      [N, 'Şükran Hanım bir taş basamağa oturmuş, defteri dizinde, kalemi kulağının arkasında. Teyzeninkinden bir parmak yüksek topuzunun içinde ince bir gümüş tarak parlıyor.'],
      [N, 'Yanındaki basamağa vuruyor ve sıcak taşa oturuyorsun. Şükran Hanım’dan teyzeninkine benzemeyen bir koku geliyor; menekşe değil, yasemin. Kırk yıllık bir rakibin kendine ayrı bir koku seçmesi gibi.'],
      ['sukran', 'Sana bir şey söyleyeceğim ve Nermin’e söylemeyeceksin. Ya da söyle. Nasılsa bilir. O her şeyi bilir, değil mi? Öyle der.'],
      ['sukran', 'Kırk yıl önce Nermin’le ben en yakın arkadaştık. Aynı sırada oturduk, aynı defteri tuttuk. Evet, tek bir defter vardı. Annesinin defteri. İkimiz birlikte yazardık.'],
      [N, 'Defterinin kapağını açıyor ve ilk sayfada iç içe iki el yazısı görünüyor: biri yuvarlak ve süslü, teyzeninki, öbürü dik ve keskin. Sayfanın başında bir tarih var: bin dokuz yüz seksen dokuz.'],
      ['sukran', 'Bin dokuz yüz seksen dokuz. Bir düğün. Masa 12’ye bir adam oturtmuştuk. Peçetesiyle baş edemeyen zayıf bir adam. Ona bir kız bulmuştuk. Benim kuzenimi. Masa 12, ikinci sandalye.'],
      ['sukran', 'Nermin o akşam yanlış masaya oturdu. Masa 4’ü bıraktı, Masa 12’ye oturdu. İkinci sandalyeye. Peçeteyi çatalla tabağa tutturdu. Gerisini biliyorsun.'],
      [N, 'Şükran Hanım bunu kızgınlıkla değil, gülümseyerek söylüyor. Ama kalemi kulağının arkasından alıp parmaklarının arasında bir, iki, üç kez çeviriyor.'],
      ['sukran', 'Kuzenim o gece başka biriyle tanıştı. Mutlu oldu. Ben de mutlu oldum. Ama defteri ikiye böldük. Nermin bordoyu aldı, ben yeşili. O gün bugündür ben doğru masaya oturtuyorum. O yanlış masaya.'],
      ['sukran', 'Şimdi sana bir teklifim var. Toprak Bey seni seviyor. Bunu bir kör görür, ben gözlüklüyüm. Deniz Bey de Melis’le gemiye biner. İki çift. İkisi de benim defterimde. Nermin bahsi kaybeder ve bordo defter kırk yıl sonra bana döner.'],
      [N, 'Kalemin ucunu defterin boş bir satırına koyuyor; satırın başında senin adın zaten yazılı, yanında bir boşluk var. Şükran Hanım önce boşluğa, sonra sana bakıyor.'],
      [N, 'Zincirli gözlüğünü takıyor ve camlarından birinde ince bir çizik olduğunu görüyorsun. Çizik bir an güneşi yakalıyor, camdan sana küçük, beyaz bir ışık sıçrıyor; sonra gözlüğü çıkarıyor.'],
      [N, 'Bahçenin aşağısında Toprak bankında makinesini temizliyor, yukarıda, yokuşun başında Deniz pembe bisikletiyle boğuşuyor. Şükran Hanım’ın kalemi bekliyor; ne diyeceksin?']],
      ipucu: 'Rakip çöpçatan sana bir hikâye ve bir teklif verdi. Hikâyeyi teyzene taşıyabilirsin; teklifi ise ancak sen kabul edersin.',
      choices: [
        { t: '“Benim satırım boş kalsın, Şükran Hanım. Kalemi kaldırın.”', to: 's4', set: 'sukran_ret', guven: { nermin: +1 } },
        { t: '“Toprak’ı neden seçtiniz? Anlatın.”', to: 's4', set: 'sukran_dinle', guven: { toprak: +1 } },
        { t: '“Teyzeme bu hikâyeyi anlatabilir miyim? Kendi ağzınızdan duymak ister.”', to: 's4', set: 'sukran_hikaye', toast: 'Şükran Hanım kalemi kulağının arkasına koydu.' }] },

    s4: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Adanın yokuşları taş döşeli; iki yanında cumbalı, yorgun, güzel ahşap köşkler, bahçe duvarlarından taşan begonviller. Bir köşkün kapısında bir kedi, bir başkasının penceresinde bir piyano sesi.'],
      [N, 'Şükran Hanım’ın satırı boş kaldı. Merdivenleri çıkarken arkandan kalemin kapağının kapandığını duydun; küçük bir ses, bir kapı gibi.', 'sukran_ret'],
      [N, 'Şükran Hanım anlattı: “Toprak üç yüz düğün çekmiş, hiçbir karede yokmuş. Ben onu bir kareye koyacağım.” Bunu söylerken sesi yumuşamıştı; bir rakibin sesi değildi o.', 'sukran_dinle'],
      [N, 'Şükran Hanım bir süre düşünüp “Anlat” dedi, “ama Masa 12’yi sorarsa, o masada ikinci sandalyenin benim kuzenimin olduğunu da söyle. Bunu kırk yıldır unutmuş gibi yapıyor.”', 'sukran_hikaye'],
      [N, 'Deniz yokuşun başında, ona küçük gelen bir bisikletle duruyor; haritası gidonun üstünde açık. Bir eliyle haritayı, bir eliyle freni tutuyor ve bisiklet geri geri kayıyor.'],
      ['deniz', 'Bu yokuş haritada yok. Yani var ama bu eğimde yok. Haritayı çizen bu yokuşu bisikletle çıkmamış.'],
      [N, 'Teyzen iki bisiklet kiralamış, ikisi de pembe, sepetlerinde birer kır çiçeği demeti. Birinin sepetine bir kart iliştirilmiş: “Aya Yorgi’ye. Yukarıda bir dilek ağacı var. Ben karışmam.”'],
      [N, 'Bisikletleri itiyorsunuz, çünkü bu yokuşta bisiklete binilmediğini ilk virajda ikiniz de anlıyorsunuz. Pembe bisikletler iki yanınızda, iki köpek gibi, söz dinliyor.'],
      [N, 'Deniz bir süre konuşmuyor, sonra Melis’in haritasını anlatmaya başlıyor: ölçeği, kıyı çizgisini, geminin adını, bir yılı, Ege’nin her koyunu. Sesi bir çocuğun sesi gibi hızlanıyor.'],
      [N, 'Geminin adı Pusula. Deniz bunu söylerken bir an duraksıyor, Bora’ya nişan konuşmasında pusula cümlesi kurduğunu hatırlıyor olmalı; sonra gülüyor: “Kader. Ya da Şükran Hanım.”', 'cumle_pusula'],
      [N, 'Geminin adı Pusula. Deniz adı bir kez sana, bir kez kendine söylüyor: “Bir haritacının binebileceği en kötü isim. İnsan kaybolmaya utanır.”', '!cumle_pusula'],
      [N, 'Sonra birden durup “Özür dilerim” diyor, “bir aydır kimse bana haritalarımı sormadı. Sen sorsan anlatırdım, sormadın; ben de anlatmadım. Bu bizim sözleşmede de yoktu.”'],
      [N, 'Yokuşun yarısındaki çeşmede Deniz bisikletini duvara yaslayıp avuçlarına doldurduğu suyu yüzüne çarpıyor; su gömleğinin yakasına akıyor. Haritası sepette, rüzgârda kıpırdıyor.'],
      ['deniz', 'Bir şey deneyeceğim. Haritasız yürümek. Hiç denemedim. Yedi yaşından beri cebimde hep bir harita oldu. Kaybettiğim şeyler hep haritanın dışındaydı.'],
      ['deniz', 'Ayrıldık, biliyorum. Ama ayrılmış iki kişi de aynı yokuşu çıkabilir. Bu medeni bir şey. Olgun da.', 'ayrildik'],
      ['deniz', 'Yarın tanışacaktık. Bugünü sayma. Bugün bir prova.', 'yeniden_tanis'],
      ['deniz', 'Madde 3’ü bozdun ya. Ben de bir şey bozayım dedim. Haritayı.', 'madde3_bozuk'],
      [N, 'Haritayı sepetten alıp sana uzatıyor; katlanmış, köşeleri yıpranmış, üstünde kurşun kalemle yüzlerce küçük işaret. Bu adanın değil şehrin haritası; bir köşesinde düğün salonunu gösteren küçük bir yıldız, bir köşesinde de senin evini gösteren bir daire var.'],
      [N, 'Senin evini haritasına işaretlemiş. Ne zaman? Sormuyorsun, Deniz de söylemiyor; ama kulakları kızarıyor.'],
      [N, 'Yukarıdan bir piyano sesi daha geliyor ve yokuşun sonu görünmüyor. Harita elinde; ne yapacaksın?']],
      ipucu: 'Bir haritacının haritası onun kalbi gibidir. Onu tutmak, atmak ya da birlikte kaybolmak; her biri ona başka bir şey söyler.',
      choices: [
        { t: 'Haritayı sepete geri koy: “Haritasız yürü. Ben yanındayım.”', to: 's4b', set: 'haritasiz', guven: { deniz: +1 } },
        { t: 'Haritayı katlayıp cebine koy: “Ben saklarım. Lazım olursa sor.”', to: 's4b', set: 'harita_sende', guven: { deniz: +1 } },
        { t: 'Haritayı açıp ters çevir: “İkimiz de kaybolalım. Bu tarafa.”', to: 's4b', set: 'kaybol_birlikte', guven: { deniz: +1, nermin: +1 } }] },

    s4b: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Haritayı sepete geri koyuyorsun. Deniz sepete, bir çocuğun yeni bir oyuncağa baktığı gibi, ama ters yönden bakıyor; sonra yürümeye başlıyor, ilk sokakta yanlış dönüyor ve gülüyor.', 'haritasiz'],
      [N, 'Haritayı katlayıp cebine koyuyorsun. Deniz senin cebine bakıyor: “Benim haritam bir başkasının cebinde. İlk kez. Ve hiç endişelenmiyorum; bu çok tuhaf.”', 'harita_sende'],
      [N, 'Haritayı ters çevirip en yakın sokağı gösteriyorsun. Deniz öyle bir kahkaha atıyor ki bir köşkün balkonundaki yaşlı adam başını uzatıp bakıyor; ikiniz o sokağa dalıyorsunuz ve sokak bir bahçe kapısında bitiyor.', 'kaybol_birlikte'],
      [N, 'Yokuşun tepesine yaklaşırken dalları bez parçalarıyla, kurdelelerle, iplerle dolu bir dilek ağacı görüyorsunuz. Her bez bir dilek ve rüzgâr hepsini aynı anda sallıyor; dileklerin trafik sıkışıklığı.'],
      [N, 'Ağacın dibindeki bankta Melis yalnız oturuyor, elinde bir kurdeleyle dilek ağacına bakıyor. Sizi görünce önce Deniz’e, sonra sana el sallıyor.'],
      [N, 'Melis kalkıp yanınıza geliyor ve Deniz’e geminin kartını, kaptanın numarasını uzatıyor. “Teyzem bilmiyor” diyor, “ben gerçekten bir haritacı arıyorum; teyzemin aradığı başka.” Gülüyor, Deniz de gülüyor.'],
      [N, 'Melis kurdelesini ağaca bağlayıp yokuştan iniyor. Deniz kartı elinde tutuyor; kartın kenarı bir kayık gibi kıvrılmış, parmakları farkında olmadan katlamaya başlamış.'],
      [N, 'Melis’in sarı kurdelesi diğerlerinin arasında hemen seçiliyor. Üstüne tükenmez kalemle bir şey yazmış ve rüzgâr kurdeleyi çevirince okuyorsun: “Doğru gemi.” Ne bir isim, ne bir kalp; bir gemi.'],
      [N, 'Deniz de okuyor ve bir şey diyecek gibi oluyor. Sonra göğüs cebine, peçetenin köşesine bakıyor; elini oraya koyuyor ve bırakıyor.'],
      ['deniz', 'Kalkış yüzük töreninden bir hafta sonra. Bir yıl. Ege. Gemide internet yokmuş. Akşam dokuzda kimseye peçete yollayamam.'],
      ['deniz', 'Sana sormuyorum. Yani soruyorum. Ama cevap vermek zorunda değilsin. Bir haritacı sadece nerede olduğunu bilmek ister. Gitmeli miyim?'],
      [N, 'Dilek ağacının bezleri rüzgârda dalgalanıyor; aşağıda deniz, yukarıda gökyüzü, ortada bir kart. Deniz’in gözleri seninkilerde; ne diyeceksin?']],
      ipucu: 'Bu cevap bir yıl sürecek bir yolculuğu belirleyebilir. Ya da hiçbir şeyi. Deniz cevabını bir haritaya yazar gibi aklına yazacak.',
      choices: [
        { t: '“Git. Bunu yedi yaşından beri istiyorsun.”', to: 's5', set: 'gemi_git', guven: { toprak: +1 } },
        { t: '“Gitme.” De. Sadece bunu de.', to: 's5', set: 'gemi_kal', guven: { deniz: +1 } },
        { t: 'Bir kurdele al, ağaca bağla: “Bunu bugün değil, töreninde konuşalım.”', to: 's5', set: 'gemi_sus', guven: { nermin: +1 } }] },

    s5: { set: 'sokak', mood: G, on: ['deniz', 'bora'], lines: [
      [N, 'Deniz kartı ikiye katlayıp cebine koyuyor. “Git” diye tekrarlıyor, “kimse bana bunu söylememişti. Annem bile; annem hep dikkatli ol der.” Gözleri bir an parlıyor; bir an da sönüyor.', 'gemi_git'],
      [N, 'Deniz kartı uzun süre elinde tutuyor, sonra cebine koyuyor ama yırtmıyor. “Gitme” diye tekrarlıyor sessizce, bir kelimenin ağırlığını tartar gibi; sonra başını kaldırıp sana sıcacık bakıyor.', 'gemi_kal'],
      [N, 'Bir kurdele bağlıyorsun, Deniz de bir tane; iki kurdele aynı dala. Rüzgâr ikisini birbirine doluyor ve Deniz bakıyor. “Töreninde” diyor, “yani yüzükler bulunduğunda. Yani her şey o güne kaldı.”', 'gemi_sus'],
      [N, 'Yokuştan inerken Deniz elini bir köşkün duvarına sürterek, taşların sıcaklığını ölçer gibi yürüyor. Bir haritacı bir yeri ezberlerken böyle yapar; bir daha gelmeyecekmiş gibi.'],
      [N, 'Aşağıda, bir köşkün bahçe duvarının dibinde, balayında takım elbiseli biri oturuyor; kravatı gevşek, başı elleri arasında. Bora.'],
      [N, 'Yanında ekranı yukarı bakan telefonunda Ezgi’den gelen bir mesaj açık, tek kelime: “Neredesin?”'],
      [N, 'Bora sizi görünce doğrulup kravatını düzeltiyor ve bir gülümseme deniyor; tutmuyor. Deniz bisikletini duvara yaslayıp arkadaşının yanına, on yaşından beri yaptığı gibi çömeliyor.'],
      ['bora', 'Kardeşim. Bir haftalık balayı. Bir de üç haftalık işsizlik. Hesabı tutturamıyorum. Ezgi her sabah bana gülümseyerek kahve verdi. Ben her sabah takım giyip bir parka gittim. Bir parkın bütün güvercinlerini tanıyorum artık.'],
      [N, 'Bora sana bakıyor. Vapurda lavabonun önünde ona sormuştun ve bir gün bekle demişti; bir gün oldu.', 'bora_sor'],
      [N, 'Bora sana bakıyor. Vapurda telefonunu senin elinde görmüştü ve gözlerinde vapurdakiyle aynı rica var.', 'telefona_bak'],
      [N, 'Bora sana bakıyor. Vapurda Ezgi’nin elini tuttuğunu, “Ona güven” dediğini duymuş. “Güven” diyor, “güvenilecek biri değilim ben şu an.”', 'ezgiye_guven'],
      ['bora', 'Yüzükleri ben seçmiştim. Taksitle aldım. On iki taksit. Üçünü ödedim. Kalan dokuzunu bir martı ödüyor şu an. Bunu Ezgi’ye nasıl anlatırım?'],
      ['deniz', 'Yüzükleri ben kaybettim Bora. İki kere. Bu senin değil, benim hesabım.'],
      [N, 'Bora burnunun ucunda bir damlayla kısa bir kahkaha atıyor: “Senin hesabın hep tutmaz. On yaşında misket borcun vardı; hâlâ ödemedin.” Deniz gülmüyor, cebinden bir şey çıkarıp Bora’nın avucuna koyuyor: bir misket.'],
      [N, 'Mavi, içinde beyaz bir burgu olan cam bir misket. Deniz onu yirmi yıldır cebinde taşımış olamaz; ama taşımış. Bora misketi avucunda tutuyor ve ilk kez gerçekten gülüyor.'],
      [N, 'İki arkadaş bir duvarın dibinde aynı tarafa bakıyor; biri harita okuyamayan, öbürü her şeyi kaybeden. Aşağıda deniz var; Bora telefonu eline alıyor ve ekranda Ezgi’nin tek kelimesi duruyor. Ne diyeceksin?']],
      ipucu: 'Bir sırrın açılış zamanı onun ne kadar acıtacağını belirler. Ezgi’ye kim, ne zaman söyleyecek?',
      choices: [
        { t: '“Şimdi git Bora. Şimdi. Ben yanındayım.”', to: 's6', set: 'bora_simdi', guven: { deniz: +1 } },
        { t: '“Teyzenin defterinde kırk yıllık bir iş rehberi var. Önce bir iş bulalım, sonra söyle.”', to: 's6', set: 'bora_defter', guven: { nermin: +1 } },
        { t: '“Ben söylerim. Kuzenimdir. Benden duyması daha kolay.”', to: 's6', set: 'bora_sen', toast: 'Bora başını kaldırdı. Gözleri ıslaktı.' }] },

    s6: { set: 'oda', on: ['nermin', 'saadet'], lines: [
      [N, 'Bora telefonu alıp takımıyla yokuşu koşarak iniyor, bir kez sendeleyip doğruluyor. Deniz arkasından bakıyor: “Haritasız koşuyor. Ama yol belli.”', 'bora_simdi'],
      [N, 'Bora başını sallıyor; gözlerinde çok küçük bir umut var. “Nermin Teyze’den mi?” diyor, “kaynanamdan mı iş isteyeceğim?” Sonra durup düşünüyor: “Kırk yıllık rehber mi?”', 'bora_defter'],
      [N, 'Bora sana uzun uzun bakıyor: “Kuzenisin. Ama ben kocasıyım; üç günlük.” Yine de telefonu sana uzatıyor ve ekranda Ezgi’nin tek kelimesi bekliyor.', 'bora_sen'],
      [N, 'Akşam iniyor ve otelin koridorları sessiz; halının üstünde ayak seslerin kayboluyor. Teyzenin oda kapısı aralık ve içeriden bir fısıltı geliyor: “Gel yavrum. Sessiz.”'],
      [N, 'Teyzenin odası Ezgi’nin standart odasının yanında ve duvar ortak. Teyzen duvarın dibinde bir sandalyenin üstünde, kulağında ağzı duvara dayalı bir su bardağı; teknolojinin en ilkel, en etkili hâli.'],
      [N, 'Saadet Hanım yatağın kenarında, kucağında yarım bir kuğuyla oturuyor; o da dinliyor ama bardaksız. Gözlüğü zincirinde, seni görünce parmağını dudağına götürüyor.'],
      ['nermin', 'Sus. Kavga ediyorlar. Balayının ilk kavgası. Bunu kaçıramam. Kırk yıldır her çiftin ilk kavgasını dinledim. Ezgi’ninkini mi kaçıracağım?'],
      [N, 'Teyzenin sandalyesi yatağın kenarından getirilmiş, yükselsin diye altına bir yastık konmuş. Ayakkabılarını çıkarmış, çoraplı ayakları sandalyenin ayağına dolanmış; kırk yıllık bir alışkanlığın rahatlığı.'],
      [N, 'Masanın üstündeki teyzenin telefonunun ekranı aile grubu yüzünden sürekli yanıp sönüyor. Bir kuzen Bora’nın düğündeki halay fotoğrafını göndermiş, altına bir hala “Damat çok mutlu” yazmış.'],
      [N, 'Duvarın öbür yanından Ezgi’nin yüksek, Bora’nın alçak sesi geliyor ve kelimeler bardağın içinden ezilerek ulaşıyor: “Üç hafta!” Bir sessizlik. “Park!” Bir sessizlik daha. “Güvercinler mi?”'],
      [N, 'Teyzen bardağı duvardan çekip sana bakıyor; yüzü bembeyaz. “İşsiz mi?” diye fısıldıyor, “damadım işsiz mi? Benim defterimde damadımın mesleği yazıyor. Yanlış mı yazmışım?”'],
      [N, 'Teyzen defterini açıp Bora’nın sayfasını buluyor: “Meslek: mühendis, sağlam şirket.” Kalemi alıp bir an duruyor, sonra satırın üstünü çizip altına yazıyor: “Meslek: aranıyor.”'],
      [N, 'Saadet Hanım teyzenin omzuna dokunuyor: “Nermin Hanım, bazı defterler okunmak için değil, susmak için tutulur.” Teyzen ona bakıyor ve bir an bir şey söyleyecek gibi oluyor.'],
      [N, 'Bora’ya defteri önermiştin. Teyzen şimdi defteri açık tutuyor ve iş rehberinin olduğu, köşeleri kıvrık sayfalar arkada duruyor; teyzen bunu bilmiyor ama birazdan bilecek.', 'bora_defter'],
      [N, 'Duvarın öbür yanında bir kapı çarpılıyor, sonra koridorda hızlı, topuklu adımlar duyuluyor; Ezgi’nin adımları. Teyzen bardağı düşürüyor; bardak halıya düşüp kırılmıyor, yuvarlanıyor.'],
      [N, 'Saadet Hanım kalkıp telefonunu örgü çantasına koyuyor ve çantayı koluna takıyor: “Ben bir hava alayım.” Kimse ona bakmıyor, herkes kapıda; teyzen bardağı yerden alıp yeniden duvara dayamak üzere. Ne yapacaksın?']],
      ipucu: 'Bir kulak duvara dayandığında, duyulan şey duyanı da değiştirir. Teyzeni durdurursan bir şey kaybeder; durdurmazsan başka bir şey.',
      choices: [
        { t: 'Bardağı teyzenin elinden al: “Yeter teyze. Bu onların kavgası.”', to: 's7', set: 'duvar_birak', guven: { nermin: -1, deniz: +1 } },
        { t: 'Kulağını duvara sen daya: “Ne oluyor, anlamam lazım.”', to: 's7', set: 'duvar_dinle', guven: { nermin: +1 } },
        { t: 'Bardağı yere bırak, üstüne bas: “Artık duvar yok teyze.”', to: 's7', set: 'duvar_kirik', toast: 'Bardak çatırdadı. Teyzen ilk kez sustu.' }] },

    s7: { set: 'iskele', mood: 'yagmur', on: ['ezgi', 'bora', 'deniz', 'toprak'], lines: [
      [N, 'Bardağı alıyorsun; teyzen bir an direniyor, sonra bırakıyor. Elleri boş kalınca ne yapacağını bilemeyip zaten düzgün olan topuzunu düzeltiyor. “Haklısın” diyor; bu kelime ağzından ilk kez çıkıyor gibi.', 'duvar_birak'],
      [N, 'Kulağını soğuk duvara dayıyorsun, ama ses gelmiyor; standart oda boş. Yalnızca kapının altından süzülen bir rüzgâr ve uzaktan, iskeleden son vapurun düdüğü duyuluyor.', 'duvar_dinle'],
      [N, 'Bardağa basıyorsun ve kırılıyor. Teyzen önce bardağa, sonra sana bakıyor ve bir şey söylemeden defterini kapatıyor. Saadet Hanım kapıdan başını uzatıp kırık bardağa bakıyor ve hafifçe gülümsüyor.', 'duvar_kirik'],
      [N, 'Yağmur başlıyor; birden, ılık, kalın damlalarla gelen bir ada yağmuru. Otelden iskeleye inen yokuş bir nehre dönüyor ve begonvillerin pembe yaprakları akıp gidiyor.'],
      [N, 'Yokuştan koşarak iniyorsun; ayakkabıların suyla doluyor, bir köşkün saçağından inen su boynuna dökülüyor. Arkandan Deniz’in sesi geliyor: “Sola! Sola dön! Haritada... yok, haritam yok, sola dön!”'],
      [N, 'İskelede tek bir lamba yanıyor. Son vapur yanaşmış, sarı ışıkları yağmurun içinde titreşiyor ve görevli düdüğü çalıyor: beş dakika.'],
      [N, 'Ezgi turnikelerin önünde, elinde yalnızca hasır şapkasıyla duruyor; ne valizi ne çantası var. Şapkasını tek eşyası oymuş gibi tutuyor, saçları sırılsıklam.'],
      [N, 'Bora on adım arkasında; takımı üstüne yapışmış, kravatı yok. Bir şey söylüyor ama yağmur kelimeleri yutuyor ve Ezgi dönmüyor.'],
      [N, 'Deniz iskelenin saçağının altında Bora’nın ceketini tutuyor, Toprak bir sütunun dibinde, makinesi yağmurdan korunmuş, ceketinin içinde. Çekmiyor; kimse çekmiyor, şimdilik.'],
      [N, 'İskele binasının saçağının altında şemsiyesiz teyzen beliriyor; topuzu ıslak, ilk kez dağılmaya yüz tutmuş. Kızına bir adım atıp duruyor; Nermin Teyze ilk kez bir kapıyı açamıyor.'],
      [N, 'Ezgi seni görünce bir an duruyor; yüzündeki şey yağmur mu, değil mi, bilinmiyor. Parmağındaki peçete yüzük yağmurda erimiş, ince, beyaz bir ipe dönmüş.'],
      ['ezgi', 'Üç hafta. Her sabah ona kahve yaptım. O her sabah bana yalan söyledi. Güvercinler, biliyor musun? Güvercinlerle konuşmuş. Benimle değil.'],
      ['ezgi', 'Sen biliyordun. Vapurda yüzünden anladım. Ben anlamıyorum sanıyorsun ama ben senin yüzünü yirmi beş yıldır okuyorum.', 'telefona_bak'],
      ['ezgi', 'Ona güven demiştin. Güvendim. Güvenmek çok kolaydı. Bu yüzden şimdi çok zor.', 'ezgiye_guven'],
      ['ezgi', 'Sen ona sormuştun, değil mi? Vapurda. Bora söyledi. Bir gün bekle demiş. Bekledin. Ben de bekledim, bilmeden.', 'bora_sor'],
      [N, 'Bora’nın sırrını Ezgi’ye akşamüstü koridorda sen söyledin. Ezgi sana kızgınlıkla değil, yorgunlukla bakıyor: “Senden duymak kolaydı. Ondan duymamak zordu.”', 'bora_sen'],
      ['ezgi', 'Annemin evine dönüyorum. Bir gece. Düşüneceğim. Balayı bitti. Yüzükler bir martıda, kocam bir parkta, ben bir vapurda.'],
      [N, 'Düdük bir kez daha çalıyor ve görevli tahta iskeleyi çekmek üzere; Ezgi’nin bir ayağı tahtada. Yağmur ikinizin arasında bir perde; ne yapacaksın?']],
      ipucu: 'Ezgi gidecek. Ama nasıl gideceğini sen belirleyebilirsin; yalnız mı, bir sözle mi, bir elle mi.',
      choices: [
        { t: 'Kolundan tut: “Dur. Bora’yı bir kere dinle. Bir kere.”', to: 's8', set: 'ezgi_dur', guven: { nermin: +1 } },
        { t: 'Ona sarıl. Hiçbir şey söyleme.', to: 's8', set: 'ezgi_saril', guven: { deniz: +1 } },
        { t: 'Cebinden kendi biletini çıkar, ona ver: “Bu şahidin bileti. Dönüşü de geçerli.”', to: 's8', set: 'ezgi_bilet', toast: 'Ezgi bileti aldı. Gülümsedi. Bir an.' }] },

    s8: { set: 'iskele', mood: 'yagmur', son: true, on: ['ezgi', 'bora', 'deniz', 'toprak'], lines: [
      [N, 'Ezgi’nin kolunu tutuyorsun ve duruyor. Bora on adım geriden, yağmurun içinden bağırıyor: “Ezgi! Yüzükleri taksitle aldım! Dokuz taksit kaldı! Martı ödüyor!” İskeledeki üç yolcu gülmeye başlıyor; Ezgi gülmüyor, ama gözlerini kapatıyor.', 'ezgi_dur'],
      [N, 'Ezgi’ye sarılıyorsun, ikiniz de sırılsıklam. Ezgi bir süre kıpırdamıyor, sonra çocukken yaptığı gibi başını omzuna koyuyor: “Düğmem kalmadı. Koparacak düğmem kalmadı.”', 'ezgi_saril'],
      [N, 'Bileti uzatıyorsun ve Ezgi üstünde teyzenin el yazısıyla “Şahit” yazan bilete bakıyor. Yağmurun içinde kısa bir gülüşle gülüyor: “Annemin bileti. Annemin biletiyle annemden kaçıyorum.”', 'ezgi_bilet'],
      [N, 'Sonra Ezgi tahtadan geçip vapura biniyor. Yağmurda arkasına bir kez bakıyor; Bora’ya değil, sana. Sonra salonun sarı ışığının içinde kayboluyor.'],
      [N, 'Bora tahtaya kadar bir adım atıyor ve görevli, bunu çok kez yapmış biri gibi nazikçe elini kaldırıp onu durduruyor: “Biletiniz?” Bora’nın bileti yok; Ezgi’nin çantasında, Ezgi’nin çantası da otelde.'],
      [N, 'Vapurun arkasından örgü çantalı, gümüş saçlı, ufak tefek biri daha koşuyor: Saadet Hanım. Görevliye jetonunu uzatıp tahtaya basıyor ve kimseye bakmadan “Ben de dönüyorum” diyor, “gelinim yalnız gitmesin.” Gelini değil; kimse düzeltmiyor.'],
      [N, 'Bir kişi daha geliyor: açık yeşil bir şemsiye, Şükran Hanım, yeğeni olmadan. Vapura binmeden bir an iskeleye dönüp sana bakıyor, gözlüğü zincirinde; şemsiyesini kapatıp salona giriyor.'],
      [N, 'Tahta çekiliyor, halat çözülüyor ve vapur iskeleden ayrılıyor. Bora iskelenin ucunda, yağmurun altında, takımının içinde, elleri iki yanında kalıyor; Deniz yanına gidip ceketini omzuna koyuyor.'],
      [N, 'Toprak sütunun dibinde, makinesini ceketinin içinden hiç çıkarmamış. Sana bakıp başını iki yana sallıyor; bakışı “Çekmedim” diyor, “bu sefer hiç.”'],
      [N, 'Bora iskelenin ucunda bir şey mırıldanıyor ve Deniz eğilip dinliyor. Sonra sana dönüp tekrarlıyor: “Dokuz taksit. Bir martı. Bir kaynana. Bir haritacı. Hepsi benim suçum değil ama hepsi benim hesabımda.”'],
      [N, 'Vapurun ışıkları suyun üstünde uzayıp kısalıyor ve yağmur hafifliyor. Martılar ıslak ve sessiz, bir sıra hâlinde saçağın altına sığınmış.'],
      [N, 'Teyzen saçağın altında tek başına durup vapurun gidişine bakıyor. Elini el sallayacak gibi kaldırıyor, sonra indirip topuzuna götürüyor; topuzu düzeltmiyor, sadece elini orada bırakıyor.'],
      [N, 'Ve cebindeki telefon titriyor. Bütün iskelede yalnızca birkaç telefon titriyor: seninki, Deniz’inki, Bora’nınki, Toprak’ınki. Aile grubu.'],
      [N, 'Bir fotoğraf: bu iskele, bir dakika önce. Sen yağmurun içinde turnikelerin önünde, Ezgi tahtada; fotoğraf denizden, az önce kalkan vapurun salonundan çekilmiş.'],
      [N, 'Fotoğrafın sol üst köşesinde, gece göğünün içinde ince, beyaz, çapraz bir çizgi var.'],
      [N, 'Altında bir cümle: “Yüzük töreni: yirmi altı gün.”'],
      [N, 'Vapurda üç kişi vardı: Ezgi, Saadet Hanım ve Şükran Hanım. Üçü de az önce gözlerinin önünden geçti; biri cebinde bir telefonla.'],
      ['deniz', 'Vapurdan atılmış. Saniyeler önce. Gelin, annem, Şükran Hanım. Kim?'],
      [N, 'Bora başını kaldırıyor ve yağmur yüzünden akıyor. Telefonuna değil vapura bakıyor: “Ezgi’nin telefonunun camı. Düğün sabahı düşürmüştü. Çatlamıştı.”'],
      [N, 'Teyzen saçağın altından çıkıp yanınıza geliyor ve telefonunu iki eliyle tutup fotoğrafa, sonra kızının gittiği yöne bakıyor. İlk kez defterini çıkarmıyor; ilk kez bir şey yazmıyor.'],
      [N, 'Vapur Heybeli’nin arkasında kayboluyor ve ışıkları sönüyor. İskelede beş kişi, bir lamba ve bir sıra martı kalıyor. Ezgi mi?']],
      gelecek: 'Gelecek bölüm: Kuruluş Yemeği. Ezgi annesinin evinde, Bora bir parkta, Nermin Teyze ise rakibini yenmek için bütün bekârları evine davet etti. Gazinonun çatısındaki bacada bir şey parlıyor.' }
  }
};
