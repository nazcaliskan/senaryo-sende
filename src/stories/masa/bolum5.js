import { N } from '../_ortak.js';

// Yanlış Masa · Sezon uzatması · Bölüm 5: "Balayı Süiti"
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
    s0: { set: 'oda', bolum: 'Bölüm 5 · Balayı Süiti', on: ['deniz'], lines: [
      [N, 'Kapının üstünde pirinçten bir plaka var: “Balayı Süiti.” Görevli anahtarı çevirip kapıyı açıyor ve kenara çekiliyor. Bir sihirbazın perdeyi açtığı gibi.'],
      [N, 'Oda beyaz ve pembe. Tavanda ince bir avize, yerlerde kalın bir halı, balkon kapısında tül perdeler. Tüllerin arasından deniz görünüyor; mavi, sakin, utanmadan güzel.'],
      [N, 'Yatağın üstünde gül yaprakları. Bir kalp çizmişler. Kalbin içinde, gül yapraklarından iki harf. Birinin ilk harfi senin adının ilk harfi. Öbürü D.'],
      [N, 'Kalbin iki yanında iki havlu. Havlular kuğu biçiminde katlanmış. Boyunları birbirine eğilmiş; gagaları neredeyse değiyor. Bir otel çalışanı bunu yapmış olamaz. Bu kuğuları tanıyorsun.'],
      [N, 'Deniz kapının eşiğinde duruyor. İçeri girmiyor. Sırt çantası omzunda, haritası elinde. Gözleri yataktaki iki harfte.'],
      ['deniz', 'Bunlar annemin kuğuları. Boyun kıvrımından tanırım. Annem bu otele ne zaman girdi? Vapurdan beraber indik.'],
      [N, 'Görevli boğazını temizliyor. “Odanızı bir hanımefendi hazırlattı efendim. Dün akşam telefonla. Ayrıntılı talimat verdi. Kuğular ise bu sabah geldi. Bir kutu içinde. Gönderen yazmıyordu.”'],
      [N, 'Görevli gidiyor. Kapı kapanıyor. Odada sen, Deniz, bir yatak, iki kuğu ve gül yapraklarından bir kalp kalıyor.'],
      [N, 'Balkonun kapısını açıyorsun. Deniz kokusu odaya doluyor. Balkonun demirinde bir martı tüyü takılı kalmış. Gri. Rüzgârla titriyor. Almıyorsun. Martılarla aranızda artık bir mesafe var.'],
      [N, 'Komodinin üstünde bir şampanya kovası. İçinde şampanya değil, buzların arasında iki şişe ayran. Yanında el yazısıyla bir not: “Alkol yok. Ayık kafayla âşık olunur. N.”'],
      ['deniz', 'Bir saat önce ayrıldık. Olgun ve medeni. Şimdi gül yapraklarının üstünde duruyoruz. Bu çok medeni değil.', 'ayrildik'],
      ['deniz', 'Yarın tanışacaktık. Daha bugünden yatak aynı. Tanışma faslını atladık galiba.', 'yeniden_tanis'],
      ['deniz', 'Madde 3’ü bozdun. Ben cezayı yazacaktım. Teyzen benden önce yazmış. Gül yapraklarıyla.', 'madde3_bozuk'],
      [N, 'Süitin bir de salonu var. Küçük, pencereli, bir kanepeli. Kanepe kısa; bir haritacının boyuna göre değil, bir kedinin boyuna göre yapılmış.'],
      [N, 'Deniz kanepeye bakıyor. Kanepeyi ölçüyor; gözüyle, avucuyla, sonra kendi boyuyla. Rakamlar tutmuyor. Yine de sırt çantasını kanepenin kenarına bırakıyor.'],
      [N, 'Sırt çantasının ağzı açılıyor; içinden bir pusula, iki kurşun kalem, bir paket peçete ve bir diş fırçası düşüyor. Diş fırçası yeşil. Çorapları gibi. Deniz bütün hayatını tek renkle yönetiyor olmalı.'],
      [N, 'Resepsiyonu arıyorsun. Başka oda var mı? Yok. Bütün otel dolu. Son iki oda bu sabah tutulmuş. Kim tarafından? Görevli bir an duruyor: “Şükran Hanım efendi. Yeğeniyle.”'],
      [N, 'Pencereden bahçe görünüyor. Bahçenin ortasında açık yeşil bir şemsiye. Şemsiyenin altında Şükran Hanım, bir fincan kahve ve yeşil kapaklı bir defter. Yukarı bakıyor. Balkonuna. Gülümsüyor.'],
      [N, 'Deniz kanepeye oturuyor; dizleri çenesine geliyor. “Ben burada yatarım” diyor. “Haritacılar her yerde yatar. Bir kere çadırda bir keçiyle yattım.” Sesi kararlı. Dizleri değil.'],
      [N, 'Avucunda kınanın soluk dairesi. Deniz’in çizdiği daire. Bugün bu oda o dairenin içinde gibi.', 'kina_deniz'],
      [N, 'Gül yaprakları balkondan gelen rüzgârla bir kıpırdıyor. Kalbin bir köşesi dağılıyor. Bu gece kim nerede yatacak?']],
      ipucu: 'Bu süitte kimin nerede uyuduğu yarın bütün adanın konuşacağı şey. Her seçim bir çöpçatanı sevindirir, birini kızdırır.',
      choices: [
        { t: '“Kanepe senin, Deniz. Keçiye selamlar.”', to: 's1', set: 'koltuk_deniz', toast: 'Deniz dizlerini kucakladı.' },
        { t: '“Yatak senin. Kanepe bana göre. Ben kısayım, sen haritacısın.”', to: 's1', set: 'koltuk_sen', guven: { deniz: +1 } },
        { t: '“İkimiz de burada yatmayacağız. Süiti gelin ile damada veriyoruz.”', to: 's1', set: 'oda_takas', guven: { nermin: -1 }, toast: 'Bahçedeki şemsiye bir an kıpırdadı.' }] },

    s1: { set: 'oda', on: ['deniz'], lines: [
      [N, 'Deniz bir şey demiyor. Kanepeye uzanıp boyunu deniyor. Ayakları kolçaktan sarkıyor. “Mükemmel” diyor. Yalan söylediğini ikiniz de biliyorsunuz. Yalanı ikiniz de seviyorsunuz.', 'koltuk_deniz'],
      [N, 'Deniz itiraz ediyor. Sonra bir daha. Sonra kanepeye bakıp susuyor. “Peki” diyor, “ama sabah çayını ben yaparım. Bu bir şart.” Yeni bir madde. Kimse yazmıyor ama ikiniz de duyuyorsunuz.', 'koltuk_sen'],
      [N, 'Deniz bir an sana bakıyor, sonra gülüyor; kısa, burnundan. “Teyzen bunu bize ödetecek” diyor. Valizleri yeniden kapatıyorsunuz. Ezgi’nin standart odasının kapısını çalmak için koridora çıkacaksınız. Az sonra.', 'oda_takas'],
      [N, 'Yatağın başucunda, yastığın üstünde, bir şey dikkatini çekiyor. Gül yapraklarının altında kalmış. Bej bir zarf. Otelin zarfı değil; kâğıdı daha kalın, köşeleri yuvarlak.'],
      [N, 'Zarfın üstünde bir şey yazmıyor. Yalnızca bir çizim. Bir kalemle, hızlıca çizilmiş küçük bir martı. Kanatları açık. Gagası boş.'],
      [N, 'Zarfı burnuna götürüyorsun. Kâğıttan hafif bir koku geliyor. Tanıdık ama yerini bulamadığın bir koku; bir çekmecenin içi gibi, eski bir dolabın içi gibi. Bir an sonra kaybolup gidiyor.'],
      [N, 'Açıyorsun. İçinde basılmış bir fotoğraf. Vapurun güvertesi, bu sabah. Sen ve Deniz, korkulukta. Rüzgâr. Aile grubuna düşenin aynısı, ama kâğıda basılmış. Arkasında bir satır: “Hoş geldiniz.”'],
      [N, 'Deniz yanına geliyor, omzunun üstünden bakıyor. Nefesini tutuyor. Fotoğrafın köşesine bakıyor; sol üst köşeye. Haritacılar önce köşelere bakar.'],
      ['deniz', 'Şuraya bak. Köşede bir ışık var. İnce, beyaz, çapraz bir çizgi. Güneş değil. Güneş arkamızdaydı. Bu ışık fotoğrafın içinden geliyor.'],
      [N, 'Haklı. Fotoğrafın sol üst köşesinde, gökyüzünün içinde, bir kalem çizgisi kadar ince bir parlama. Bir hata gibi. Ya da bir imza gibi.'],
      ['deniz', 'Haritalarda da olur bu. Eski bir harita taranırken camda bir çizik varsa, bütün sayfalarda aynı yere düşer. Bir haritacı bunu bir bakışta tanır. Bir fotoğrafçı da tanır.'],
      [N, 'Telefonunu açıp düğün fotoğrafına bakıyorsun. Nikâh masası, martı, perde. Sol üst köşede, avizenin ışıkları arasında, aynı ince çizgi.'],
      [N, 'Bu fotoğrafı ilk gören sen değilsin; vapurda üst güverteye çıkmıştın. Bora, Saadet Hanım, boş bir bardak. Şimdi eline bir zarf geçti. İz uzuyor.', 'iz_sur'],
      [N, 'Teyzenin defterinde ilk şüpheli olarak Toprak’ın adını yazmıştın. Toprak fotoğrafçı. Ama bu fotoğrafın içinde bir şey yanlış. Bunu bir fotoğrafçıya sormak gerekiyor; şüphelendiğin bir fotoğrafçıya bile.', 'suphe_toprak'],
      [N, 'Teyzenin listesinde Ceren’in adı ilk sırada. Ceren adada bile değil. Zarfı kim yastığa bıraktı?', 'suphe_ceren'],
      [N, 'Kapı çalınıyor. Üç kez, kısa kısa. Koridordan teyzenin sesi geliyor: “Yavrum! Öğle yemeği! Bahçede! Masa planı hazır!” Zarf elinde. Kime göstereceksin?']],
      ipucu: 'Bu zarfın sırrını kiminle paylaşırsan, gizli fotoğrafçının peşinde o da olacak. Ya da sen yalnız kalacaksın.',
      choices: [
        { t: 'Zarfı cebine koy: “Toprak’a göstereceğim. O ışığı bir fotoğrafçı okur.”', to: 's2', set: 'zarf_toprak', guven: { toprak: +1 } },
        { t: 'Kapıyı aç, zarfı teyzene ver: “Fotoğrafçın odama girmiş, teyze.”', to: 's2', set: 'zarf_nermin', guven: { nermin: +1 } },
        { t: 'Zarfı valizin dibine sakla. Kimseye söyleme.', to: 's2', set: 'zarf_sakla', toast: 'Deniz bir şey demedi. Haritasına bir işaret koydu.' }] },

    s2: { set: 'bahce', mood: G, on: ['nermin', 'sukran'], lines: [
      [N, 'Teyzen zarfı alıyor, fotoğrafa bakıyor ve bir saniye içinde yüzünün rengi üç kez değişiyor. Önce kırmızı, sonra beyaz, sonra çok hafif bir pembe. “Odana girmiş” diyor. “Benim kuğularımın yanına.” Kuğular onun değil. Bunu söylemiyorsun.', 'zarf_nermin'],
      [N, 'Otelin bahçesi bir teras gibi denize iniyor. Çam ağaçları, begonviller, beyaz masalar. Garsonlar masaların arasında dolaşıyor; adada kimse acele etmiyor.'],
      [N, 'Bahçenin bir ucunda Nermin Teyze’nin kurduğu masa. Uzun, beyaz örtülü, ortasında bir vazo kır çiçeği. Masanın başında bir kart: “Balayı Masası.”'],
      [N, 'Bahçenin öbür ucunda Şükran Hanım’ın masası. Kısa, yuvarlak, ortasında bir vazo beyaz gül. Masanın başında bir kart: “Asıl Masa.”'],
      [N, 'İki masanın arası yirmi adım. Garsonlar o yirmi adımı yürürken bir süre duraksıyor; hangi masaya önce gideceklerini bilmiyorlar.'],
      [N, 'Bir garson sonunda bir çözüm buluyor: iki masaya aynı anda gitmek. Ekmek sepetini birine, su sürahisini öbürüne bırakıyor. Teyzen sepete bakıyor, Şükran Hanım sürahiye. İkisi de öbürününkini istiyor.'],
      [N, 'Teyzenin masasında oturma planı her zamanki gibi titiz. Sen ve Deniz yan yana. Toprak karşınızda. Gelin ile damat başta. Saadet Hanım teyzenin sağında. Teyzen ortada, her şeyi görüyor.'],
      [N, 'Teyzen sana yer gösterirken kulağına eğiliyor. “Sabah valizini ben hazırladım, öğlen yerini ben gösteriyorum. Akşam da...” Cümleyi bitirmiyor. Bitirmesine gerek yok.', 'valiz_teyze'],
      [N, 'Teyzen sana yer gösterirken kulağına eğiliyor. “Gelmiyorum diyordun sabah” diyor. “Bak, geldin. Ağlamadın da.” Sesinde bir zafer yok. Biraz şaşkınlık var.', 'gelmiyorum'],
      [N, 'Ezgi ile Bora gelmemiş. Başta iki boş sandalye. Garson iki tabağı ortaya koymuş; tabaklar soğuyor. Teyzen tabaklara bakıyor ama bir şey demiyor.'],
      [N, 'Şükran Hanım’ın masasında yalnızca iki kişi var. Kendisi ve yeğeni. Yeğeni genç, gözlüklü, kısa saçlı. Bir harita açmış; kalemle bir koyun kıyı çizgisini işaretliyor. Melis.'],
      [N, 'Deniz’in başı haritanın hışırtısını duyunca bir saat ibresi gibi dönüyor. Kıyı haritası. Ölçek bir bölü beş bin. Deniz bunu yirmi adımdan okuyor.'],
      ['sukran', 'Deniz Bey! Haritacıymışsınız, değil mi? Yeğenim de haritacı. Bir projede çalışıyor. Ege’nin kıyıları. Bir gemide, bir yıl boyunca. Bir kişilik yerleri boşmuş.'],
      [N, 'Bahçe bir an susuyor. Garsonlardan biri ekmek sepetini havada tutuyor. Teyzen çatalını tabağa bırakıyor; ses bahçenin öbür ucuna kadar gidiyor.'],
      [N, 'Toprak çorbasından başını kaldırıyor. Bir Deniz’e, bir Melis’e, bir sana bakıyor. Makinesine uzanmıyor. Ama bir fotoğrafçının gözleri bu anı çoktan çekmiş.'],
      [N, 'Deniz kıpırdamıyor. Ama gözleri Melis’in haritasında. Bir yıl. Bir gemi. Ege’nin bütün kıyıları. Haritacı bir çocuğun yedi yaşından beri hayal ettiği her şey.'],
      ['nermin', 'Deniz oğlum, çorban soğuyor.'],
      [N, 'Deniz kaşığını alıyor. Çorbaya bakıyor. Melis’in haritasına bakıyor. Bir kaşık içiyor; tadını almıyor.'],
      [N, 'Şükran Hanım kalkıyor. Yeşil defterini koltuğunun altına alıp yirmi adımı yürüyor. Teyzenin masasına geliyor. Kimse ona sandalye çekmiyor; kendisi çekiyor.'],
      ['sukran', 'Nermin, kırk yıldır aynı mahallede çöpçatanlık yapıyoruz. Sen bir masa kurarsın, ben bir masa. Senin çiftlerin boşanır, benimkiler barışır. Ya da tam tersi. Kimse sayamadı.'],
      ['sukran', 'Bir bahse girelim. Yüzük töreninde, o gazinoda, kimin çifti el ele dans ederse, öbürü defterini verir. Kırk yıllık defter. Üç kuşak.'],
      [N, 'Teyzen defterini çantasından çıkarıp masanın üstüne koyuyor. Bordo kapak. Şükran Hanım kendi defterini yanına koyuyor. Yeşil kapak. İki defter, bir masa. Bahçedeki bütün martılar bile bakıyor.'],
      ['nermin', 'Benim çiftim belli. Yeğenimle Deniz.'],
      ['sukran', 'Senin çiftin dün perdede sahte çıktı Nermin. Benim çiftim ise henüz tanışmadı. Ama bugün tanışacak. Deniz Bey ile Melis.'],
      [N, 'Teyzen sana dönüyor. Masanın bütün gözleri sana dönüyor. Deniz’in kaşığı yarı yolda. Toprak makinesini kaldırmıyor. Teyzen bahsin ortasına seni koydu. Sen ne diyeceksin?']],
      ipucu: 'İki çöpçatanın bahsi bir ay boyunca seni izleyecek. Hangi tarafta durursan, o defter senin için açılacak.',
      choices: [
        { t: 'Teyzenin defterinin üstüne elini koy: “Kabul. Bu bahsi kazanacağız teyze.”', to: 's2b', set: 'bahis_kabul', guven: { nermin: +1 } },
        { t: '“Ben kimsenin bahsi değilim. Defterlerinizi kapatın.”', to: 's2b', set: 'bahis_karsi', guven: { nermin: -1, toprak: +1 } },
        { t: 'Kalk, Melis’in masasına git: “Bu haritayı bana da anlatır mısın?”', to: 's2b', set: 'bahis_melis', guven: { deniz: +1 }, toast: 'Şükran Hanım’ın kaşı kalktı.' }] },

    s2b: { set: 'bahce', mood: G, on: ['nermin', 'sukran', 'saadet'], lines: [
      [N, 'Elini bordo kapağın üstüne koyuyorsun. Teyzen elinin üstüne kendi elini koyuyor. Şükran Hanım ikinize bakıp gülümsüyor; bir satranç oyuncusunun açılış hamlesine güldüğü gibi. “Kabul” diyor. “Bir ay.”', 'bahis_kabul'],
      [N, 'İki kadın da sana dönüyor. Aynı anda. Aynı kaş kalkışıyla. Kırk yıllık rakipler bir an birbirine benziyor. Sonra Şükran Hanım defterini alıp kalkıyor. “Senin yeğenin senin gibi” diyor. “Bu iyi değil, Nermin.”', 'bahis_karsi'],
      [N, 'Toprak masanın altında, kimse görmeden, ayağıyla ayağına hafifçe dokunuyor. Bir alkış gibi. Sessiz bir alkış.', 'bahis_karsi'],
      [N, 'Melis’in masasına yürüyorsun. Melis haritayı sana çeviriyor; şaşkın ama memnun. Koyları, ölçekleri, gemiyi anlatıyor. Bir süre sonra arkandan bir sandalye sesi; Deniz de gelmiş. Haritanın öbür ucunu tutuyor.', 'bahis_melis'],
      [N, 'Melis’le Deniz bir kıyı çizgisi hakkında tartışmaya başlıyor. Sen ikisinin arasında, haritanın ortasında duruyorsun. Yirmi adım ötede teyzen bunu bir kazanç mı bir kayıp mı sayacağını bilemiyor.', 'bahis_melis'],
      [N, 'Saadet Hanım bütün bu süre boyunca tek kelime etmedi. Çorbasını içti, ekmeğini böldü, bir peçeteyi dizinin üstünde katladı. Şimdi kuğuyu masanın ortasına, iki defterin arasına bırakıyor.'],
      ['saadet', 'Oğlumu bahse koymayın hanımlar. O kendisi bir harita. Nereye gideceğini o çizer.'],
      [N, 'İki çöpçatan da Saadet Hanım’a bakıyor. Saadet Hanım gözlüğünü takıp çıkarıyor, zincirinde sallanmaya bırakıyor. Sonra kalkıp bahçenin kenarındaki banka gidiyor; martılara ekmek atmak için.'],
      [N, 'Masada sessizlik. Teyzen defterini çantasına koyuyor. Şükran Hanım kendi masasına dönüyor. Yirmi adım yeniden yirmi adım oluyor.'],
      [N, 'Ezgi’nin ve Bora’nın tabakları hâlâ soğuyor. Teyzen sonunda tabaklardan birinin üstüne bir peçete örtüyor. Saadet Hanım’ın kuğularından biri. Açıp örtü yapmış.'],
      [N, 'Bahçenin begonvillerinin arasında Toprak beliriyor. Makine boynunda, fötr elinde. Başıyla bahçenin aşağısını, çamların arasındaki bir bankı gösteriyor. Gelecek misin?']],
      next: 's3' },

    s3: { set: 'bahce', mood: G, on: ['toprak'], lines: [
      [N, 'Çamların altında bir bank. Bankın önünde deniz, iğnelerin arasından mavi lekeler hâlinde görünüyor. Ağustosböcekleri öyle yüksek sesle ötüyor ki konuşmak için birbirinize yaklaşmanız gerekiyor.'],
      [N, 'Toprak oturuyor. Makineyi dizine koyuyor. Fötrünü yanına, bankın üstüne bırakıyor; sana yer kalmasın diye değil, sana yer kalsın diye. Arada bir şapka mesafesi.'],
      [N, 'Fötrün içinde, astarın kenarına iğneyle tutturulmuş küçük bir kâğıt görüyorsun. Babasının el yazısı olmalı; harfler eski usul, eğik. Okumuyorsun. Toprak fark ediyor ve şapkayı ters çeviriyor.'],
      ['toprak', 'Babamın tek öğüdü. Şapkanın içine yazmış, kaybetmeyeyim diye. Bir gün okurum sana. Bugün değil. Bugün ağustosböcekleri dinliyor.'],
      ['toprak', 'Bahsi duydum. Bütün bahçe duydu. İki defter, bir masa. Benim adım iki defterde de yazılı mı, merak ediyorum. Şükran Hanım’ın defterinde neyim acaba?'],
      [N, 'Zarfı cebinden çıkarıyorsun. Toprak fotoğrafı alıyor. Uzun uzun bakıyor. Önce ikinize, korkuluğa, rüzgâra. Sonra yavaşça köşeye. Sol üst köşeye. Gözleri daralıyor.', 'zarf_toprak'],
      [N, 'Telefonunu çıkarıp düğün fotoğrafını açıyorsun. Toprak’a uzatıyorsun. Toprak ekrana bakıyor. Önce bütün kareye, sonra yavaşça köşeye. Sol üst köşeye. Gözleri daralıyor.', '!zarf_toprak'],
      ['toprak', 'Bu bir parlama. Mercekte bir çatlak var. Işık çatlaktan girip kırılıyor ve kareye bir çizgi bırakıyor. Hep aynı yere. Hep aynı açıyla. Bu bir imza.'],
      ['toprak', 'Bunu bir fotoğrafçı bilerek yapmaz. Bir fotoğrafçı çatlak bir mercekle bir hafta bile çalışmaz. Bu ya çok eski bir makine ya da bir telefon. Kamerasının camı çatlamış bir telefon.'],
      [N, 'Makinesinin objektifini çıkarıp sana uzatıyor. Sonra ikinci makinesininkini. Sonra sırt çantasından bir yedek. Üç cam, üç temiz yüzey. Güneş camların içinden geçiyor ve kırılmadan çıkıyor.'],
      ['toprak', 'Vapurda bana sormuştun, ya da teyzen sormuştu. Ben olsaydım çizgi olmazdı. Kendimi aklamak için söylemiyorum. Bir ışığı tarif ediyorum.', 'toprak_sor'],
      ['toprak', 'Teyzenin defterinde adım ilk sırada, biliyorum. Saadet Hanım söyledi. Gülerek söyledi. Şimdi bak, camlarım temiz. Defterden silebilirsin. Ya da silme. İyi bir yazı olmuş.', 'suphe_toprak'],
      [N, 'Ağustosböcekleri bir an susuyor. Sonra hepsi aynı anda yeniden başlıyor. Toprak objektifleri sırayla yerine takıyor, her birini bir kere çeviriyor. Elleri bir saatçinin elleri kadar dikkatli.'],
      [N, 'Telefonunun kılıfının arasından bir kâğıt sarkıyor. Bir emlakçının kartı. Üstünde İzmir’in kodlu bir telefon numarası ve bir kelime: “Kemeraltı.”'],
      [N, 'Toprak kartı fark ettiğini görüyor. Kartı kılıfın arasına geri itiyor. Ama tamamen değil; bir köşesi dışarıda kalıyor. Bilerek mi, bilmeyerek mi?'],
      ['toprak', 'Neyse. Gizli fotoğrafçıyı bulmanın yolu bu çizgi. Kimin telefonunun camı çatlak, ona bakmak lazım. Herkesin telefonuna. Teyzeninkine bile.'],
      [N, 'Kartın köşesi rüzgârda titriyor. Toprak bir şey bekliyor gibi. Ya bir soru, ya da sorulmamasını. Ne yapacaksın?']],
      ipucu: 'Toprak sana objektiflerini gösterdi. Bir fotoğrafçının camlarına bakmak da bir güvendir, ona hiç bakmamak da. Bir de o kart var.',
      choices: [
        { t: 'Objektifleri tek tek güneşe tutup bak', to: 's3b', set: 'mercek_bak', delil: 'parlama' },
        { t: 'Objektiflere bakmadan geri ver: “Sana inanıyorum. Çizgiyi birlikte arayalım.”', to: 's3b', set: 'mercek_guven', delil: 'parlama', guven: { toprak: +1 } },
        { t: 'Kartın köşesini göster: “Kemeraltı ne, Toprak?”', to: 's3b', set: 'izmir_sor', guven: { toprak: +1 }, toast: 'Toprak kartı kılıftan çıkardı.' }] },

    s3b: { set: 'bahce', mood: G, on: ['toprak'], lines: [
      [N, 'Objektifleri tek tek güneşe tutuyorsun. Birincisi temiz. İkincisi temiz. Üçüncüsünde ince bir toz; Toprak üflüyor, gidiyor. Hiçbirinde çatlak yok. Toprak seni izliyor; gücenmiyor. Bir çırağı izleyen bir usta gibi.', 'mercek_bak'],
      [N, 'Objektifleri ona geri veriyorsun. Toprak bir an onları elinde tutuyor; şaşırmış. Sonra makineye takıyor. “İnanmak” diyor, “fotoğrafçıların en az kullandığı fiil. Teşekkür ederim.”', 'mercek_guven'],
      [N, 'Kartın köşesini gösteriyorsun. Toprak kartı kılıftan çıkarıp sana uzatıyor. “Babamın stüdyosu” diyor. “Satılıyor. Ev sahibi dükkânı istiyor. Bir ay içinde boşaltmam lazım. Ya da satın almam. İkisini de bilmiyorum.”', 'izmir_sor'],
      ['toprak', 'Kemeraltı’nda, bir pasajın içinde. Vitrininde hâlâ babamın çektiği bir gelin fotoğrafı var. Kırk yıllık. Gelin hâlâ gülüyor. Bu fotoğrafı oradan indirmek bana düşüyor.', 'izmir_sor'],
      [N, 'Toprak bankın arkasına yaslanıyor. Çamların arasından denize bakıyor. Bir vapur geçiyor, uzaktan, düdüğü bir saniye geç geliyor. Işık ile ses arasındaki fark gibi.'],
      ['toprak', 'Biliyor musun, bu balayını çekmeyi kabul ettim çünkü teyzen ısrar etti. Bir de çünkü sen gelecektin. Bunu söylemeyecektim. Ağustosböcekleri gürültü yapıyor, duymamış olabilirsin.'],
      [N, 'Duydun. O da duyduğunu biliyor. Fötrünü alıp başına koyuyor; gölgesi yüzünün yarısını örtüyor.'],
      [N, 'Kahveyi iskelede almıştın. Sade. Toprak bunu hatırlıyor; elinde iki bardak çay varmış gibi bir hareketle bir bardağı uzatır gibi yapıyor, sonra elini indiriyor.', 'kahve_iskele'],
      [N, '“Karada” demiştin. Ada da kara sayılır mı, diye düşünüyorsun. Toprak da aynı şeyi düşünüyor olmalı; dudağının kenarı kıpırdıyor.', 'kahve_sonra'],
      [N, 'Yukarıdan, bahçenin merdivenlerinden bir ses: “Yavrum! Bisiklet kiraladım! Deniz oğlum yokuşu çıkamıyor, harita okuyor!” Teyzen. Toprak gülüyor. “Plan A çağırıyor” diyor. Gidecek misin?']],
      next: 's3c' },

    s3c: { set: 'bahce', mood: G, on: ['sukran'], lines: [
      [N, 'Merdivenleri çıkarken begonvillerin gölgesinde bir şemsiye açılıyor. Açık yeşil, dantel kenarlı. Şemsiyenin altından bir ses: “Bir dakika, yavrum. Seni de yavrum diye çağırabilir miyim? Nermin çağırıyor ya.”'],
      [N, 'Şükran Hanım bir taş basamağa oturmuş. Defteri dizinde, kalemi kulağının arkasında. Teyzeninkinden bir parmak yüksek topuzunun içinde ince bir gümüş tarak parlıyor.'],
      [N, 'Yanındaki basamağa vuruyor. Oturuyorsun. Taş sıcak. Şükran Hanım’dan teyzeninkine benzemeyen bir koku geliyor; menekşe değil, yasemin. Kırk yıllık bir rakibin kendine ayrı bir koku seçmesi gibi.'],
      ['sukran', 'Sana bir şey söyleyeceğim ve Nermin’e söylemeyeceksin. Ya da söyle. Nasılsa bilir. O her şeyi bilir, değil mi? Öyle der.'],
      ['sukran', 'Kırk yıl önce Nermin’le ben en yakın arkadaştık. Aynı sırada oturduk, aynı defteri tuttuk. Evet, tek bir defter vardı. Annesinin defteri. İkimiz birlikte yazardık.'],
      [N, 'Defterinin kapağını açıyor. İlk sayfada iki el yazısı var, iç içe. Biri yuvarlak ve süslü; teyzeninki. Öbürü dik ve keskin. Sayfanın başında bir tarih: bin dokuz yüz seksen dokuz.'],
      ['sukran', 'Bin dokuz yüz seksen dokuz. Bir düğün. Masa 12’ye bir adam oturtmuştuk. Peçetesiyle baş edemeyen zayıf bir adam. Ona bir kız bulmuştuk. Benim kuzenimi. Masa 12, ikinci sandalye.'],
      ['sukran', 'Nermin o akşam yanlış masaya oturdu. Masa 4’ü bıraktı, Masa 12’ye oturdu. İkinci sandalyeye. Peçeteyi çatalla tabağa tutturdu. Gerisini biliyorsun.'],
      [N, 'Şükran Hanım bunu kızgınlıkla söylemiyor. Gülümseyerek söylüyor. Ama kalemi kulağının arkasından alıp parmaklarının arasında çeviriyor; bir kez, iki kez, üç kez.'],
      ['sukran', 'Kuzenim o gece başka biriyle tanıştı. Mutlu oldu. Ben de mutlu oldum. Ama defteri ikiye böldük. Nermin bordoyu aldı, ben yeşili. O gün bugündür ben doğru masaya oturtuyorum. O yanlış masaya.'],
      ['sukran', 'Şimdi sana bir teklifim var. Toprak Bey seni seviyor. Bunu bir kör görür, ben gözlüklüyüm. Deniz Bey de Melis’le gemiye biner. İki çift. İkisi de benim defterimde. Nermin bahsi kaybeder ve bordo defter kırk yıl sonra bana döner.'],
      [N, 'Kalemin ucunu defterin boş bir satırına koyuyor. Satırın başında senin adın zaten yazılı. Yanında boşluk. Şükran Hanım boşluğa bakıyor, sonra sana.'],
      [N, 'Zincirli gözlüğünü takıyor. Camlarının birinde ince bir çizik var. Bir an güneşi yakalıyor; gözlüğün camından küçük, beyaz bir ışık sana sıçrıyor. Sonra gözlüğü çıkarıyor.'],
      [N, 'Bahçenin aşağısında Toprak bankında oturuyor, makinesini temizliyor. Yukarıda, yokuşun başında Deniz pembe bisikletiyle boğuşuyor. Şükran Hanım’ın kalemi bekliyor. Ne diyeceksin?']],
      ipucu: 'Rakip çöpçatan sana bir hikâye ve bir teklif verdi. Hikâyeyi teyzene taşıyabilirsin; teklifi ise ancak sen kabul edersin.',
      choices: [
        { t: '“Benim satırım boş kalsın, Şükran Hanım. Kalemi kaldırın.”', to: 's4', set: 'sukran_ret', guven: { nermin: +1 } },
        { t: '“Toprak’ı neden seçtiniz? Anlatın.”', to: 's4', set: 'sukran_dinle', guven: { toprak: +1 } },
        { t: '“Teyzeme bu hikâyeyi anlatabilir miyim? Kendi ağzınızdan duymak ister.”', to: 's4', set: 'sukran_hikaye', toast: 'Şükran Hanım kalemi kulağının arkasına koydu.' }] },

    s4: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Adanın yokuşları taş döşeli. İki yanında ahşap köşkler, cumbalı, yorgun, güzel. Bahçe duvarlarından begonviller taşıyor. Bir köşkün kapısında bir kedi, bir köşkün penceresinde bir piyano sesi.'],
      [N, 'Şükran Hanım’ın satırı boş kaldı. Merdivenleri çıkarken arkandan kalemin kapağının kapandığını duydun. Küçük bir ses. Bir kapı gibi.', 'sukran_ret'],
      [N, 'Şükran Hanım anlattı: “Toprak üç yüz düğün çekmiş, hiçbir karede yokmuş. Ben onu bir kareye koyacağım.” Bunu söylerken sesi yumuşamıştı. Bir rakibin sesi değildi o.', 'sukran_dinle'],
      [N, 'Şükran Hanım bir süre düşündü. “Anlat” dedi sonunda. “Ama Masa 12’yi sorarsa, o masada ikinci sandalyenin benim kuzenimin olduğunu da söyle. Bunu kırk yıldır unutmuş gibi yapıyor.”', 'sukran_hikaye'],
      [N, 'Deniz yokuşun başında bir bisikletle duruyor. Bisiklet ona küçük. Haritası gidonun üstünde açık. Bir eliyle haritayı, bir eliyle freni tutuyor. Bisiklet geri geri kayıyor.'],
      ['deniz', 'Bu yokuş haritada yok. Yani var ama bu eğimde yok. Haritayı çizen bu yokuşu bisikletle çıkmamış.'],
      [N, 'Teyzen iki bisiklet kiralamış. İkisi de aynı renk; pembe. Sepetlerinde birer kır çiçeği demeti. Bisikletlerin birinin sepetine bir kart iliştirilmiş: “Aya Yorgi’ye. Yukarıda bir dilek ağacı var. Ben karışmam.”'],
      [N, 'Bisikletleri itiyorsunuz. Yokuşta bisiklete binilmiyor; bunu ikiniz de ilk virajda anlıyorsunuz. Pembe bisikletler iki yanınızda, iki köpek gibi, söz dinliyor.'],
      [N, 'Deniz bir süre konuşmuyor. Sonra konuşmaya başlıyor ve Melis’in haritasını anlatıyor. Ölçeği. Kıyı çizgisini. Geminin adını. Bir yıl. Ege’nin her koyu. Sesi hızlanıyor; bir çocuğun sesi gibi.'],
      [N, 'Geminin adı Pusula. Deniz bunu söylerken bir an duraksıyor; Bora’ya nişan konuşmasında pusula cümlesi kurduğunu hatırlıyor olmalı. Sonra gülüyor. “Kader” diyor. “Ya da Şükran Hanım.”', 'cumle_pusula'],
      [N, 'Geminin adı Pusula. Deniz adı iki kez söylüyor; bir kez sana, bir kez kendine. “Bir haritacının binebileceği en kötü isim” diyor. “İnsan kaybolmaya utanır.”', '!cumle_pusula'],
      [N, 'Sonra birden duruyor. “Özür dilerim” diyor. “Bir aydır kimse bana haritalarımı sormadı. Sen sorsan anlatırdım. Sormadın. Ben de anlatmadım. Bu bizim sözleşmede de yoktu.”'],
      [N, 'Yokuşun yarısında bir çeşme. Deniz bisikletini duvara yaslıyor, avuçlarına su doldurup yüzüne çarpıyor. Su gömleğinin yakasına akıyor. Haritası sepette, rüzgârda kıpırdıyor.'],
      ['deniz', 'Bir şey deneyeceğim. Haritasız yürümek. Hiç denemedim. Yedi yaşından beri cebimde hep bir harita oldu. Kaybettiğim şeyler hep haritanın dışındaydı.'],
      ['deniz', 'Ayrıldık, biliyorum. Ama ayrılmış iki kişi de aynı yokuşu çıkabilir. Bu medeni bir şey. Olgun da.', 'ayrildik'],
      ['deniz', 'Yarın tanışacaktık. Bugünü sayma. Bugün bir prova.', 'yeniden_tanis'],
      ['deniz', 'Madde 3’ü bozdun ya. Ben de bir şey bozayım dedim. Haritayı.', 'madde3_bozuk'],
      [N, 'Haritayı sepetten alıp sana uzatıyor. Katlanmış, köşeleri yıpranmış, üstünde kurşun kalemle yüzlerce küçük işaret. Bu adanın haritası değil; şehrin. Bir köşesinde küçük bir yıldız: düğün salonu. Bir köşesinde bir daire: senin evin.'],
      [N, 'Senin evini haritasına işaretlemiş. Ne zaman? Sormuyorsun. Deniz de söylemiyor. Ama kulakları kızarıyor.'],
      [N, 'Yukarıdan bir piyano sesi daha geliyor. Yokuşun sonu görünmüyor. Harita elinde. Ne yapacaksın?']],
      ipucu: 'Bir haritacının haritası onun kalbi gibidir. Onu tutmak, atmak ya da birlikte kaybolmak; her biri ona başka bir şey söyler.',
      choices: [
        { t: 'Haritayı sepete geri koy: “Haritasız yürü. Ben yanındayım.”', to: 's4b', set: 'haritasiz', guven: { deniz: +1 } },
        { t: 'Haritayı katlayıp cebine koy: “Ben saklarım. Lazım olursa sor.”', to: 's4b', set: 'harita_sende', guven: { deniz: +1 } },
        { t: 'Haritayı açıp ters çevir: “İkimiz de kaybolalım. Bu tarafa.”', to: 's4b', set: 'kaybol_birlikte', guven: { deniz: +1, nermin: +1 } }] },

    s4b: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Haritayı sepete geri koyuyorsun. Deniz bir an sepete bakıyor; bir çocuğun yeni bir oyuncağa baktığı gibi, ama ters yönden. Sonra yürümeye başlıyor. İlk sokakta yanlış dönüyor. Gülüyor.', 'haritasiz'],
      [N, 'Haritayı katlayıp cebine koyuyorsun. Deniz cebine bakıyor; senin cebine. “Benim haritam bir başkasının cebinde” diyor. “İlk kez. Ve hiç endişelenmiyorum. Bu çok tuhaf.”', 'harita_sende'],
      [N, 'Haritayı ters çevirip en yakın sokağı gösteriyorsun. Deniz kahkahayı basıyor; bir köşkün balkonundaki yaşlı bir adam başını uzatıp bakıyor. İkiniz o sokağa dalıyorsunuz. Sokak bir bahçe kapısında bitiyor.', 'kaybol_birlikte'],
      [N, 'Yokuşun tepesine yaklaşırken bir dilek ağacı görüyorsunuz. Dalları bez parçalarıyla, kurdelelerle, iplerle dolu. Her bez bir dilek. Rüzgâr hepsini aynı anda sallıyor.'],
      [N, 'Ağacın dibinde bir bank. Bankta Melis oturuyor. Yalnız. Elinde bir kurdele, dilek ağacına bakıyor. Sizi görünce el sallıyor; Deniz’e, sonra sana.'],
      [N, 'Melis kalkıp yanınıza geliyor. Deniz’e bir kart uzatıyor. Geminin kartı. Kaptanın numarası. “Teyzem bilmiyor” diyor. “Ben gerçekten bir haritacı arıyorum. Teyzemin aradığı başka.” Gülüyor. Deniz de gülüyor.'],
      [N, 'Melis kurdelesini ağaca bağlayıp yokuştan iniyor. Deniz kartı elinde tutuyor. Kartın kenarı bir kayık gibi kıvrılmış; Deniz’in parmakları farkında olmadan katlamaya başlamış.'],
      [N, 'Melis’in kurdelesi sarı. Diğerlerinin arasında hemen seçiliyor. Üstüne tükenmez kalemle bir şey yazmış; rüzgâr kurdeleyi çevirince okuyorsun: “Doğru gemi.” Ne bir isim, ne bir kalp. Bir gemi.'],
      [N, 'Deniz de okuyor. Bir şey diyecek gibi oluyor. Sonra kendi cebine bakıyor; göğüs cebine. Peçetenin köşesi orada. Elini oraya koyuyor ve bırakıyor.'],
      ['deniz', 'Kalkış yüzük töreninden bir hafta sonra. Bir yıl. Ege. Gemide internet yokmuş. Akşam dokuzda kimseye peçete yollayamam.'],
      ['deniz', 'Sana sormuyorum. Yani soruyorum. Ama cevap vermek zorunda değilsin. Bir haritacı sadece nerede olduğunu bilmek ister. Gitmeli miyim?'],
      [N, 'Dilek ağacının bezleri rüzgârda dalgalanıyor. Aşağıda deniz, yukarıda gökyüzü, ortada bir kart. Deniz’in gözleri seninkilerde. Ne diyeceksin?']],
      ipucu: 'Bu cevap bir yıl sürecek bir yolculuğu belirleyebilir. Ya da hiçbir şeyi. Deniz cevabını bir haritaya yazar gibi aklına yazacak.',
      choices: [
        { t: '“Git. Bunu yedi yaşından beri istiyorsun.”', to: 's5', set: 'gemi_git', guven: { toprak: +1 } },
        { t: '“Gitme.” De. Sadece bunu de.', to: 's5', set: 'gemi_kal', guven: { deniz: +1 } },
        { t: 'Bir kurdele al, ağaca bağla: “Bunu bugün değil, töreninde konuşalım.”', to: 's5', set: 'gemi_sus', guven: { nermin: +1 } }] },

    s5: { set: 'sokak', mood: G, on: ['deniz', 'bora'], lines: [
      [N, 'Deniz kartı ikiye katlıyor ve cebine koyuyor. “Git” diye tekrarlıyor. “Kimse bana bunu söylememişti. Annem bile. Annem hep dikkatli ol der.” Gözleri bir an parlıyor. Bir an da sönüyor.', 'gemi_git'],
      [N, 'Deniz kartı elinde tutuyor. Uzun süre. Sonra cebine koyuyor ama yırtmıyor. “Gitme” diye tekrarlıyor, sessizce, kendi kendine; bir kelimenin ağırlığını tartar gibi. Sonra başını kaldırıp sana bakıyor. Bakışı sıcak.', 'gemi_kal'],
      [N, 'Bir kurdele bağlıyorsun. Deniz de bir tane. İki kurdele aynı dala. Rüzgâr ikisini birbirine dolıyor. Deniz bakıyor. “Töreninde” diyor. “Yani yüzükler bulunduğunda. Yani her şey o güne kaldı.”', 'gemi_sus'],
      [N, 'Yokuştan inerken Deniz bir köşkün duvarına elini sürterek yürüyor. Taşların sıcaklığını ölçer gibi. Bir haritacı bir yeri ezberlerken böyle yapar; bir daha gelmeyecekmiş gibi.'],
      [N, 'Yokuştan aşağı inerken bir köşkün bahçe duvarının dibinde biri oturuyor. Takım elbiseli. Balayında takım elbiseli. Kravatı gevşek, başı elleri arasında. Bora.'],
      [N, 'Yanında telefon. Ekran yukarı bakıyor. Bir mesaj açık; Ezgi’den. Tek kelime: “Neredesin?”'],
      [N, 'Bora sizi görünce doğruluyor. Kravatını düzeltiyor. Bir gülümseme deniyor; tutmuyor. Deniz bisikletini duvara yaslayıp arkadaşının yanına çömeliyor. On yaşından beri yaptığı gibi.'],
      ['bora', 'Kardeşim. Bir haftalık balayı. Bir de üç haftalık işsizlik. Hesabı tutturamıyorum. Ezgi her sabah bana gülümseyerek kahve verdi. Ben her sabah takım giyip bir parka gittim. Bir parkın bütün güvercinlerini tanıyorum artık.'],
      [N, 'Bora sana bakıyor. Vapurda lavabonun önünde ona sormuştun. Bir gün bekle demişti. Bir gün oldu.', 'bora_sor'],
      [N, 'Bora sana bakıyor. Vapurda telefonunu senin elinde görmüştü. Gözlerinde bir rica var; vapurdakiyle aynı rica.', 'telefona_bak'],
      [N, 'Bora sana bakıyor. Vapurda Ezgi’nin elini tuttuğunu, ona güven dediğini duymuş. “Güven” diyor. “Güvenilecek biri değilim ben şu an.”', 'ezgiye_guven'],
      ['bora', 'Yüzükleri ben seçmiştim. Taksitle aldım. On iki taksit. Üçünü ödedim. Kalan dokuzunu bir martı ödüyor şu an. Bunu Ezgi’ye nasıl anlatırım?'],
      ['deniz', 'Yüzükleri ben kaybettim Bora. İki kere. Bu senin değil, benim hesabım.'],
      [N, 'Bora kısa bir kahkaha atıyor; burnunun ucunda bir damla. “Senin hesabın hep tutmaz” diyor. “On yaşında misket borcun vardı. Hâlâ ödemedin.” Deniz gülmüyor. Cebinden bir şey çıkarıp Bora’nın avucuna koyuyor. Bir misket.'],
      [N, 'Mavi, içinde beyaz bir burgu olan cam bir misket. Deniz yirmi yıldır cebinde taşımış olamaz. Ama taşımış. Bora misketi avucunda tutuyor ve ilk kez gerçekten gülüyor.'],
      [N, 'İki arkadaş bir duvarın dibinde, aynı tarafa bakıyor. Biri harita okuyamayan, biri her şeyi kaybeden. Aşağıda deniz. Bora telefonu eline alıyor. Ekranda Ezgi’nin tek kelimesi. Ne diyeceksin?']],
      ipucu: 'Bir sırrın açılış zamanı onun ne kadar acıtacağını belirler. Ezgi’ye kim, ne zaman söyleyecek?',
      choices: [
        { t: '“Şimdi git Bora. Şimdi. Ben yanındayım.”', to: 's6', set: 'bora_simdi', guven: { deniz: +1 } },
        { t: '“Teyzenin defterinde kırk yıllık bir iş rehberi var. Önce bir iş bulalım, sonra söyle.”', to: 's6', set: 'bora_defter', guven: { nermin: +1 } },
        { t: '“Ben söylerim. Kuzenimdir. Benden duyması daha kolay.”', to: 's6', set: 'bora_sen', toast: 'Bora başını kaldırdı. Gözleri ıslaktı.' }] },

    s6: { set: 'oda', on: ['nermin', 'saadet'], lines: [
      [N, 'Bora telefonu alıp yokuşu koşarak iniyor. Takımıyla. Bir kez sendeleyip doğruluyor. Deniz arkasından bakıyor: “Haritasız koşuyor. Ama yol belli.”', 'bora_simdi'],
      [N, 'Bora başını sallıyor. Gözlerinde bir umut; çok küçük. “Nermin Teyze’den mi?” diyor. “Kaynanamdan mı iş isteyeceğim?” Sonra durup düşünüyor. “Kırk yıllık rehber mi?”', 'bora_defter'],
      [N, 'Bora sana uzun uzun bakıyor. “Kuzenisin” diyor. “Ama ben kocasıyım. Üç günlük.” Yine de telefonu sana uzatıyor. Ekranda Ezgi’nin tek kelimesi bekliyor.', 'bora_sen'],
      [N, 'Akşam iniyor. Otelin koridorları sessiz. Halının üstünde ayak seslerin kayboluyor. Teyzenin oda kapısı aralık. İçeriden bir fısıltı geliyor: “Gel yavrum. Sessiz.”'],
      [N, 'Teyzenin odası Ezgi’nin standart odasının yanında. Duvar ortak. Teyzen duvarın dibinde, bir sandalyenin üstünde, kulağında bir su bardağı. Bardağın ağzı duvara dayalı.'],
      [N, 'Saadet Hanım yatağın kenarında oturuyor. Kucağında yarım bir kuğu. O da dinliyor ama bardaksız. Gözlüğü zincirinde. Seni görünce parmağını dudağına götürüyor.'],
      ['nermin', 'Sus. Kavga ediyorlar. Balayının ilk kavgası. Bunu kaçıramam. Kırk yıldır her çiftin ilk kavgasını dinledim. Ezgi’ninkini mi kaçıracağım?'],
      [N, 'Teyzenin sandalyesi yatağın kenarından getirilmiş. Altına bir yastık koymuş, yükselsin diye. Ayakkabılarını çıkarmış, çoraplı ayakları sandalyenin ayağına dolanmış. Kırk yıllık bir alışkanlığın rahatlığı.'],
      [N, 'Masanın üstünde teyzenin telefonu duruyor. Ekranı sürekli yanıp sönüyor; aile grubu. Bir kuzen Bora’nın düğündeki halay fotoğrafını göndermiş. Altına bir hala “Damat çok mutlu” yazmış.'],
      [N, 'Duvarın öbür yanından sesler geliyor. Ezgi’nin sesi yüksek, Bora’nın alçak. Kelimeler bardağın içinden ezilmiş geliyor. “Üç hafta!” Bir sessizlik. “Park!” Bir sessizlik daha. “Güvercinler mi?”'],
      [N, 'Teyzen bardağı duvardan çekip sana bakıyor. Yüzü bembeyaz. “İşsiz mi?” diye fısıldıyor. “Damadım işsiz mi? Benim defterimde damadımın mesleği yazıyor. Yanlış mı yazmışım?”'],
      [N, 'Teyzen defterini açıp Bora’nın sayfasını buluyor. “Meslek: mühendis, sağlam şirket.” Kalemi alıyor. Bir an duruyor. Sonra satırın üstünü çiziyor. Altına yazıyor: “Meslek: aranıyor.”'],
      [N, 'Saadet Hanım teyzenin omzuna dokunuyor. “Nermin Hanım” diyor, “bazı defterler okunmak için değil, susmak için tutulur.” Teyzen ona bakıyor. Bir an bir şey söyleyecek gibi oluyor.'],
      [N, 'Bora’ya defteri önermiştin. Teyzen şimdi defteri açık tutuyor; iş rehberinin olduğu sayfalar arkada, köşeleri kıvrık. Teyzen bunu bilmiyor ama birazdan bilecek.', 'bora_defter'],
      [N, 'Duvarın öbür yanından bir kapı çarpılıyor. Sonra koridorda hızlı adımlar. Topuklu. Ezgi’nin. Teyzen bardağı düşürüyor; bardak halıya düşüp kırılmıyor, yuvarlanıyor.'],
      [N, 'Saadet Hanım kalkıyor. Telefonunu örgü çantasına koyuyor, çantayı koluna takıyor. “Ben bir hava alayım” diyor. Kimse ona bakmıyor; herkes kapıda. Teyzen bardağı yerden alıp yeniden duvara dayamak üzere. Ne yapacaksın?']],
      ipucu: 'Bir kulak duvara dayandığında, duyulan şey duyanı da değiştirir. Teyzeni durdurursan bir şey kaybeder; durdurmazsan başka bir şey.',
      choices: [
        { t: 'Bardağı teyzenin elinden al: “Yeter teyze. Bu onların kavgası.”', to: 's7', set: 'duvar_birak', guven: { nermin: -1, deniz: +1 } },
        { t: 'Kulağını duvara sen daya: “Ne oluyor, anlamam lazım.”', to: 's7', set: 'duvar_dinle', guven: { nermin: +1 } },
        { t: 'Bardağı yere bırak, üstüne bas: “Artık duvar yok teyze.”', to: 's7', set: 'duvar_kirik', toast: 'Bardak çatırdadı. Teyzen ilk kez sustu.' }] },

    s7: { set: 'iskele', mood: 'yagmur', on: ['ezgi', 'bora', 'deniz', 'toprak'], lines: [
      [N, 'Bardağı alıyorsun. Teyzen bir an direniyor, sonra bırakıyor. Elleri boş kalınca ne yapacağını bilemiyor; topuzunu düzeltiyor. Düzgün olan topuzunu. “Haklısın” diyor. Bu kelime ağzından ilk kez çıkıyor gibi.', 'duvar_birak'],
      [N, 'Kulağını duvara dayıyorsun. Duvar soğuk. Ama ses gelmiyor; standart oda boş. Yalnızca bir şey duyuyorsun: kapının altından süzülen bir rüzgâr ve uzaktan, iskeleden, son vapurun düdüğü.', 'duvar_dinle'],
      [N, 'Bardağa basıyorsun. Kırılıyor. Teyzen bakıyor; önce bardağa, sonra sana. Bir şey söylemiyor. Defterini kapatıyor. Saadet Hanım kapıdan başını uzatıp kırık bardağa bakıyor ve hafifçe gülümsüyor.', 'duvar_kirik'],
      [N, 'Yağmur başlıyor. Ada yağmuru; birden, ılık, kalın damlalarla. Otelden iskeleye inen yokuş bir nehre dönüyor. Begonvillerden pembe yapraklar akıp gidiyor.'],
      [N, 'Yokuştan koşarak iniyorsun. Ayakkabıların suyla doluyor. Bir köşkün saçağından inen su boynuna dökülüyor. Arkandan Deniz’in sesi: “Sola! Sola dön! Haritada... yok, haritam yok, sola dön!”'],
      [N, 'İskelede tek bir lamba yanıyor. Son vapur yanaşmış; sarı ışıkları yağmurun içinde titreşiyor. Görevli düdüğü çalıyor: beş dakika.'],
      [N, 'Ezgi turnikelerin önünde. Elinde yalnızca hasır şapkası. Valizi yok, çantası yok. Şapkasını tutuyor; sanki tek eşyası oymuş gibi. Saçları sırılsıklam.'],
      [N, 'Bora on adım arkasında. Takımı yapışmış, kravatı yok. Bir şey söylüyor ama yağmur kelimeleri yutuyor. Ezgi dönmüyor.'],
      [N, 'Deniz iskelenin saçağının altında, Bora’nın ceketini tutuyor. Toprak bir sütunun dibinde; makinesi ceketinin içinde, yağmurdan korunmuş. Çekmiyor. Kimse çekmiyor. Şimdilik.'],
      [N, 'İskele binasının saçağının altında teyzen beliriyor. Şemsiyesiz. Topuzu ıslak, ilk kez dağılmaya yüz tutmuş. Kızına bir adım atıyor, sonra duruyor. Nermin Teyze bir kapıyı ilk kez açamıyor.'],
      [N, 'Ezgi seni görünce bir an duruyor. Yüzündeki şey yağmur mu, değil mi, bilinmiyor. Peçete yüzük parmağında; yağmurda erimiş, ince bir beyaz ip olmuş.'],
      ['ezgi', 'Üç hafta. Her sabah ona kahve yaptım. O her sabah bana yalan söyledi. Güvercinler, biliyor musun? Güvercinlerle konuşmuş. Benimle değil.'],
      ['ezgi', 'Sen biliyordun. Vapurda yüzünden anladım. Ben anlamıyorum sanıyorsun ama ben senin yüzünü yirmi beş yıldır okuyorum.', 'telefona_bak'],
      ['ezgi', 'Ona güven demiştin. Güvendim. Güvenmek çok kolaydı. Bu yüzden şimdi çok zor.', 'ezgiye_guven'],
      ['ezgi', 'Sen ona sormuştun, değil mi? Vapurda. Bora söyledi. Bir gün bekle demiş. Bekledin. Ben de bekledim, bilmeden.', 'bora_sor'],
      [N, 'Bora’nın sırrını Ezgi’ye sen söyledin, akşamüstü, koridorda. Ezgi sana bakıyor; kızgınlıkla değil, yorgunlukla. “Senden duymak kolaydı” diyor. “Ondan duymamak zordu.”', 'bora_sen'],
      ['ezgi', 'Annemin evine dönüyorum. Bir gece. Düşüneceğim. Balayı bitti. Yüzükler bir martıda, kocam bir parkta, ben bir vapurda.'],
      [N, 'Düdük bir kez daha çalıyor. Görevli tahta iskeleyi çekmek üzere. Ezgi’nin bir ayağı tahtada. Yağmur ikinizin arasında bir perde. Ne yapacaksın?']],
      ipucu: 'Ezgi gidecek. Ama nasıl gideceğini sen belirleyebilirsin; yalnız mı, bir sözle mi, bir elle mi.',
      choices: [
        { t: 'Kolundan tut: “Dur. Bora’yı bir kere dinle. Bir kere.”', to: 's8', set: 'ezgi_dur', guven: { nermin: +1 } },
        { t: 'Ona sarıl. Hiçbir şey söyleme.', to: 's8', set: 'ezgi_saril', guven: { deniz: +1 } },
        { t: 'Cebinden kendi biletini çıkar, ona ver: “Bu şahidin bileti. Dönüşü de geçerli.”', to: 's8', set: 'ezgi_bilet', toast: 'Ezgi bileti aldı. Gülümsedi. Bir an.' }] },

    s8: { set: 'iskele', mood: 'yagmur', son: true, on: ['ezgi', 'bora', 'deniz', 'toprak'], lines: [
      [N, 'Ezgi’nin kolunu tutuyorsun. Ezgi duruyor. Bora on adım arkada. Yağmurun içinden bağırıyor: “Ezgi! Yüzükleri taksitle aldım! Dokuz taksit kaldı! Martı ödüyor!” İskeledeki üç yolcu gülmeye başlıyor. Ezgi gülmüyor. Ama gözlerini kapatıyor.', 'ezgi_dur'],
      [N, 'Ezgi’ye sarılıyorsun. Sırılsıklam. İkiniz de. Ezgi bir süre kıpırdamıyor, sonra başını omzuna koyuyor. Çocukken yaptığı gibi. “Düğmem kalmadı” diyor. “Koparacak düğmem kalmadı.”', 'ezgi_saril'],
      [N, 'Bileti uzatıyorsun. Ezgi bilete bakıyor. Üstünde teyzenin el yazısıyla “Şahit.” Ezgi gülüyor; yağmurun içinde, kısa. “Annemin bileti” diyor. “Annemin biletiyle annemden kaçıyorum.”', 'ezgi_bilet'],
      [N, 'Sonra Ezgi tahtadan geçiyor. Vapura biniyor. Yağmurda arkasına bir kez bakıyor; Bora’ya değil, sana. Sonra salonun sarı ışığının içinde kayboluyor.'],
      [N, 'Bora bir adım atıyor, tahtaya kadar. Görevli elini kaldırıp onu durduruyor; nazikçe, bunu çok kez yapmış biri gibi. “Biletiniz?” Bora’nın bileti yok. Bileti Ezgi’nin çantasında, Ezgi’nin çantası otelde.'],
      [N, 'Vapurun arkasından bir kişi daha koşuyor. Örgü çantalı, gümüş saçlı, ufak tefek. Saadet Hanım. Görevliye jetonunu uzatıp tahtaya basıyor. “Ben de dönüyorum” diyor kimseye bakmadan. “Gelinim yalnız gitmesin.” Gelinin değil. Kimse düzeltmiyor.'],
      [N, 'Bir kişi daha: açık yeşil bir şemsiye. Şükran Hanım. Yeğeni olmadan. Vapura biniyor. Bir an iskeleye dönüp sana bakıyor. Gözlüğü zincirinde. Şemsiyesini kapatıyor ve salona giriyor.'],
      [N, 'Tahta çekiliyor. Halat çözülüyor. Vapur iskeleden ayrılıyor. Bora iskelenin ucunda duruyor; yağmurun altında, takımının içinde, elleri iki yanında. Deniz yanına gidiyor. Ceketini omzuna koyuyor.'],
      [N, 'Toprak sütunun dibinde. Makinesini ceketinin içinden çıkarmamış. Sana bakıyor. Başını iki yana sallıyor: çekmedim, diyor bakışı. Bu sefer hiç.'],
      [N, 'Bora iskelenin ucunda bir şey mırıldanıyor. Deniz eğilip dinliyor. Sonra sana dönüp tekrarlıyor: “Dokuz taksit. Bir martı. Bir kaynana. Bir haritacı. Hepsi benim suçum değil ama hepsi benim hesabımda.”'],
      [N, 'Vapurun ışıkları suyun üstünde uzayıp kısalıyor. Yağmur hafifliyor. Martılar saçağın altına sığınmış; bir sıra hâlinde, ıslak, sessiz.'],
      [N, 'Teyzen saçağın altında tek başına duruyor. Vapurun gidişine bakıyor. Elini kaldırıyor, el sallayacak gibi; sonra elini indirip topuzuna götürüyor. Topuzu düzeltmiyor. Sadece orada bırakıyor elini.'],
      [N, 'Ve cebindeki telefon titriyor. Bütün iskelede yalnızca birkaç telefon titriyor; seninki, Deniz’inki, Bora’nınki, Toprak’ınki. Aile grubu.'],
      [N, 'Bir fotoğraf. Bu iskele. Bir dakika önce. Sen, yağmurun içinde, turnikelerin önünde. Ezgi tahtada. Fotoğraf denizden çekilmiş. Vapurun içinden. Az önce kalkan vapurun salonundan.'],
      [N, 'Fotoğrafın sol üst köşesinde, gece göğünün içinde, ince, beyaz, çapraz bir çizgi.'],
      [N, 'Altında bir cümle: “Yüzük töreni: yirmi altı gün.”'],
      [N, 'Vapurda üç kişi vardı. Ezgi. Saadet Hanım. Şükran Hanım. Üçü de az önce senin gözlerinin önünden geçti. Biri cebinde bir telefonla.'],
      ['deniz', 'Vapurdan atılmış. Saniyeler önce. Gelin, annem, Şükran Hanım. Kim?'],
      [N, 'Bora başını kaldırıyor. Yağmur yüzünden akıyor. Telefonuna bakmıyor; vapura bakıyor. “Ezgi’nin telefonunun camı” diyor yavaşça. “Düğün sabahı düşürmüştü. Çatlamıştı.”'],
      [N, 'Teyzen saçağın altından çıkıp yanınıza geliyor. Telefonunu iki eliyle tutuyor. Fotoğrafa bakıyor, sonra kızının gittiği yöne. İlk kez defterini çıkarmıyor. İlk kez bir şey yazmıyor.'],
      [N, 'Vapur Heybeli’nin arkasında kayboluyor. Işıkları sönüyor. İskelede beş kişi, bir lamba ve bir martı sırası kalıyor. Ezgi mi?']],
      gelecek: 'Gelecek bölüm: Masa 7 Kulübü. Ezgi annesinin evinde, Bora bir parkta, Nermin Teyze ise rakibini yenmek için bütün bekârları evine davet etti. Gazinonun çatısındaki bacada bir şey parlıyor.' }
  }
};
