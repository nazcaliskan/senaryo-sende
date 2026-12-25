import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Sezon uzatması · Bölüm 5: "İki Kişilik Süit"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış s5soguk (yağmurlu iskele, eriyen peçete yüzük); görev m5_suit, yan m5_yan.
//   s2 bölündü (ilk kısım s2’de) -> m5sira (sıra, koşullardan plan): teyzen isim kartlarını sana dizdiriyor, Şükran Hanım yirmi adım öteden,
//     Saadet Hanım köşe istiyor -> m5sira_iyi / m5sira_kotu -> s2k; m5_plan_dogru / m5_plan_karisik s6k’da teyzen.
//   s4 bölündü -> m5ara (ara, sokak plakası): haritasız Aya Yorgi yolu (tebeşir ok, uçmuş dilek bezi, penceredeki teyze) -> m5ara_iyi /
//     m5ara_kotu -> s4k; m5_yol_bulundu / m5_yol_kayip s4b’de Deniz.
//   s6 bölündü -> m5toprak (sohbet): akşam Toprak bankından yazıyor (“bir fotoğrafçı kendini çekmeli mi?”) -> m5toprak_iyi / _kotu -> s6k;
//     m5_toprak_cek / _gor / _sus s7’de Toprak.
//   s7 süreli karar (10 sn, varsayılan ezgi_saril). Bayraklar bölüm içinde kalır.

const G = 'bahce'; // gündüz ışığı

export const bolum5 = {
  start: 's5soguk',
  onceki: [
    ['Otelin tabelasında balayı çifti olarak senin adın ve Deniz’inki yazıyordu.'],
    ['Güvertede Deniz’le ayrılıp yeniden tanışmaya karar verdiniz.', 'yeniden_tanis'],
    ['Güvertede Madde 3’ü bozdun. Cezayı Deniz yazacak.', 'madde3_bozuk'],
    ['Olgun ve medeni bir şekilde ayrıldınız. Bir ay yetti.', 'ayrildik'],
    ['Üst güvertede gizli fotoğrafçının yerinde boş bir kâğıt bardak vardı.', 'delil_ust_guverte'],
    ['Şükran Hanım iskeleye indi: “Bu ada iki çöpçatana küçük gelir.”']],
  gorevler: [
    { id: 'm5_suit', ad: 'İki kişilik süit', alt: 'Bir süit, iki çöpçatan, bir bahis ve yastığın üstünde bir zarf. Adadaki ilk günü atlat.',
      adimlar: [{ id: 'koltuk', ad: 'Kim nerede yatacak, karar ver' }, { id: 'zarf', ad: 'Yastıktaki zarfa karar ver' }, { id: 'plan', ad: 'Teyzenin kartlarını diz' },
        { id: 'bahis', ad: 'Bahse cevap ver' }, { id: 'mercek', ad: 'Toprak’ın objektiflerine bak' }, { id: 'sukran', ad: 'Şükran Hanım’a cevap ver' },
        { id: 'harita', ad: 'Deniz’in haritasına karar ver' }, { id: 'gemi', ad: 'Dilek ağacında gemiyi konuş' }], gerek: 4,
      odul: { not: 'Teyzen akşam defterine yeni bir sayfa açtı: “Ada. Gün bir.” Altına bir şey yazmadı. Teyzen ilk kez bir sayfayı boş bıraktı.' } },
    { id: 'm5_yan', ad: 'Herkesin bir sırrı var', yan: true, alt: 'Bir damat, bir fotoğrafçı, bir bardak, bir duvar. Bu akşam kim neyi söyleyecek?',
      adimlar: [{ id: 'bora', ad: 'Bora’ya ne yapacağını söyle' }, { id: 'toprak', ad: 'Toprak’a cevap yaz' }, { id: 'duvar', ad: 'Teyzenin bardağına karar ver' },
        { id: 'ezgi', ad: 'İskelede Ezgi’ye bir şey yap' }], gerek: 3,
      odul: { not: 'Gece Bora aile grubuna tek bir fotoğraf attı: bir parkta, bir bankın üstünde, bir avuç güvercin yemi. Altına hiçbir şey yazmadı.' } }],
  nodes: {
    s5soguk: { set: 'iskele', mood: 'yagmur', soguk: true, lines: [
      [N, 'Akşam. Yağmur. Tek lambalı bir ada iskelesi.'],
      [N, 'Turnikelerin önünde bir gelin. Elinde yalnızca hasır şapkası.'],
      [N, 'Parmağında peçeteden bir yüzük, yağmurda ince bir ipe dönmüş.'],
      [N, 'Bundan önce bir süit var. Gül yapraklarından bir kalp, kedi boyunda bir kanepe.']],
      next: 's0' },

    s0: { set: 'oda', bolum: 'Bölüm 5 · İki Kişilik Süit', on: ['deniz'], lines: [
      [N, 'Büyükada. Otel görevlisi kapıyı açıyor ve kenara çekiliyor. Kapının plakasında “Balayı Süiti” yazıyor. Senin ve Deniz’in.'],
      [N, 'Bir saat önce vapurda Madde 3’ü konuştunuz. Şimdi teyzenin ayarladığı tek yataklı bir odadasınız. Valla tebrikler Nermin Teyze.'],
      [N, 'Yatağın üstünde gül yapraklarından bir kalp, içinde iki harf: senin adının ilk harfi ve D.'],
      [N, 'Kalbin iki yanında kuğu biçiminde katlanmış iki havlu, boyunları birbirine eğik. Bunu otel çalışanı yapmaz. Bu kuğuları tanıyorsun.'],
      [N, 'Deniz eşikte duruyor, içeri girmiyor. Sırt çantası omzunda, gözü yataktaki iki harfte.'],
      ['deniz', 'Bunlar annemin kuğuları. Boyun kıvrımından tanırım. Annem bu otele ne zaman girdi? Vapurdan beraber indik.'],
      [N, 'Görevli boğazını temizliyor: “Odayı bir hanımefendi telefonla, ayrıntılı talimatla hazırlattı efendim. Kuğular ise bu sabah bir kutuyla geldi. Gönderen yazmıyordu.”'],
      [N, 'Kapı kapanıyor. Odada sen, Deniz, bir yatak, iki kuğu, bir gül kalbi. Kalabalık bir sessizlik.'],
      [N, 'Şampanya kovasında şampanya değil, iki şişe ayran var. Yanında not: “Alkol yok. Ayık kafayla âşık olunur. N.”'],
      ['deniz', 'Bir saat önce ayrıldık. Olgun ve medeni. Şimdi gül yapraklarının üstünde duruyoruz. Bu hiç medeni değil.', 'ayrildik'],
      ['deniz', 'Yarın tanışacaktık. Daha bugünden yatak aynı. Tanışma faslını atladık galiba.', 'yeniden_tanis'],
      ['deniz', 'Madde 3’ü bozdun. Ben cezayı yazacaktım. Teyzen benden önce yazmış. Gül yapraklarıyla.', 'madde3_bozuk'],
      [N, 'Süitin bir de minik salonu var. Kanepe kısa. Haritacının değil, kedinin boyuna göre yapılmış.'],
      [N, 'Deniz kanepeyi önce gözüyle, sonra avucuyla, sonra kendi boyuyla ölçüyor. Rakamlar tutmuyor. Yine de çantasını kanepenin yanına bırakıyor.'],
      [N, 'Çantadan bir pusula, iki kalem, bir paket peçete ve yeşil bir diş fırçası düşüyor. Çorapları gibi yeşil.'],
      [N, 'Resepsiyonu arıyorsun. Başka oda var mı? Yok. Son iki oda bu sabah tutulmuş. Kim tutmuş? “Şükran Hanım efendi. Yeğeniyle.”'],
      [N, 'Şükran Hanım, iskelede teyzene meydan okuyan rakip çöpçatan. Pencereden bakıyorsun: bahçede açık yeşil şemsiyenin altında, yeşil defteriyle yukarı bakıp gülümsüyor.'],
      [N, 'Deniz dizleri çenesinde, kanepeye oturuyor. “Ben burada yatarım. Haritacılar her yerde yatar. Bir kere çadırda bir keçiyle yattım.” Sesi kararlı, dizleri değil.'],
      [N, 'Avucunda Deniz’in çizdiği kına dairesinin soluk izi. Bugün bu oda o dairenin içinde gibi.', 'kina_deniz'],
      [N, 'Rüzgâr gül kalbinin bir köşesini dağıtıyor. Bu gece kim nerede yatacak?']],
      ipucu: 'Bu süitte kimin nerede uyuduğu yarın bütün adanın konuşacağı şey. Her seçim bir çöpçatanı sevindirir, birini kızdırır.',
      choices: [
        { t: '“Kanepe senin, Deniz. Keçiye selamlar.”', to: 's1', set: 'koltuk_deniz', adim: 'm5_suit.koltuk', toast: 'Deniz dizlerini kucakladı.' },
        { t: '“Yatak senin. Kanepe bana göre. Ben kısayım, sen haritacısın.”', to: 's1', set: 'koltuk_sen', adim: 'm5_suit.koltuk', guven: { deniz: +1 } },
        { t: '“İkimiz de burada yatmayacağız. Süiti gelin ile damada veriyoruz.”', to: 's1', set: 'oda_takas', adim: 'm5_suit.koltuk', guven: { nermin: -1 }, toast: 'Bahçedeki şemsiye bir an kıpırdadı.' }] },

    s1: { set: 'oda', on: ['deniz'], lines: [
      [N, 'Deniz bir şey demeden kanepeye uzanıp boyunu deniyor ve ayakları kolçaktan sarkıyor. “Mükemmel” diyor; yalan söylediğini ikiniz de biliyorsunuz ve yalanı ikiniz de seviyorsunuz.', 'koltuk_deniz'],
      [N, 'Deniz itiraz ediyor, bir daha ediyor, sonra kanepeye bakıp susuyor. “Peki. Ama sabah çayını ben yaparım. Şart.” Yeni bir madde; kimse yazmıyor ama ikiniz de duyuyorsunuz.', 'koltuk_sen'],
      [N, 'Deniz burnundan kısa bir gülüşle: “Teyzen bunu bize ödetecek.” Valizleri kapatıp Ezgi’nin standart odasının kapısına yürüyorsunuz.', 'oda_takas'],
      [N, 'Yatağın başucunda, yastığın üstünde, gül yapraklarının altında kalmış bir şey dikkatini çekiyor: bej bir zarf. Otelin zarfı değil; kâğıdı daha kalın, köşeleri yuvarlak.'],
      [N, 'Zarfın üstünde yazı yok, yalnızca kalemle hızlıca çizilmiş küçük bir martı var; kanatları açık, gagası boş.'],
      [N, 'Zarfı burnuna götürüyorsun. Kâğıttan hafif, tanıdık ama yerini bulamadığın bir koku. Bir çekmecenin içi gibi, eski bir dolap gibi. Sonra kayboluyor.'],
      [N, 'Açıyorsun: bu sabahki vapurun güvertesinin basılmış bir fotoğrafı. Sen ve Deniz korkulukta, rüzgârda; aile grubuna düşenin aynısı, ama kâğıda basılmış, arkasında bir satır: “Hoş geldiniz.”'],
      [N, 'Deniz yanına gelip omzunun üstünden bakıyor ve nefesini tutuyor. Fotoğrafın köşesine, sol üst köşeye bakıyor; haritacılar önce köşelere bakar.'],
      ['deniz', 'Şuraya bak. Köşede bir ışık var. İnce, beyaz, çapraz bir çizgi. Güneş değil. Güneş arkamızdaydı. Bu ışık fotoğrafın içinden geliyor.'],
      [N, 'Haklı: fotoğrafın sol üst köşesinde, gökyüzünün içinde, bir kalem çizgisi kadar ince bir parlama var. Bir hata gibi; ya da bir imza gibi.'],
      ['deniz', 'Haritalarda da olur bu. Eski bir harita taranırken camda bir çizik varsa, bütün sayfalarda aynı yere düşer. Bir haritacı bunu bir bakışta tanır. Bir fotoğrafçı da tanır.'],
      [N, 'Telefonunu açıp düğün fotoğrafına bakıyorsun: nikâh masası, martı, perde. Sol üst köşede, avizenin ışıkları arasında, aynı ince çizgi.'],
      [N, 'Bu fotoğrafı ilk gören sen değilsin; vapurda üst güverteye çıkmış, Bora’yı, Saadet Hanım’ı ve boş bir bardağı bulmuştun. Şimdi eline bir zarf geçti ve iz uzuyor.', 'iz_sur'],
      [N, 'İlk şüpheli olarak Toprak’ın adını yazmıştın. Ama bu fotoğrafta bir şey yanlış ve bunu bir fotoğrafçıya sormak lazım. Şüphelendiğin fotoğrafçıya bile.', 'suphe_toprak'],
      [N, 'Teyzenin listesinde Ceren’in adı ilk sırada, ama Ceren adada bile değil. Peki zarfı yastığa kim bıraktı?', 'suphe_ceren'],
      [N, 'Kapı üç kez, kısa kısa çalınıyor ve koridordan teyzenin sesi geliyor: “Yavrum! Öğle yemeği! Bahçede! Masa planı hazır!” Zarf elinde; kime göstereceksin?']],
      ipucu: 'Bu zarfın sırrını kiminle paylaşırsan, gizli fotoğrafçının peşinde o da olacak. Ya da sen yalnız kalacaksın.',
      choices: [
        { t: 'Zarfı cebine koy: “Toprak’a göstereceğim. O ışığı bir fotoğrafçı okur.”', to: 's2', set: 'zarf_toprak', adim: 'm5_suit.zarf', guven: { toprak: +1 } },
        { t: 'Kapıyı aç, zarfı teyzene ver: “Fotoğrafçın odama girmiş, teyze.”', to: 's2', set: 'zarf_nermin', adim: 'm5_suit.zarf', guven: { nermin: +1 } },
        { t: 'Zarfı valizin dibine sakla. Kimseye söyleme.', to: 's2', set: 'zarf_sakla', adim: 'm5_suit.zarf', toast: 'Deniz bir şey demedi. Haritasına bir işaret koydu.' }] },

    s2: { set: 'bahce', mood: G, on: ['nermin', 'sukran'], lines: [
      [N, 'Teyzen fotoğrafa bakıyor, yüzünün rengi üç kere değişiyor: kırmızı, beyaz, pembe. “Odana girmiş. Benim kuğularımın yanına.” Kuğular onun değil. Söylemiyorsun.', 'zarf_nermin'],
      [N, 'Otelin bahçesi çam ağaçları, begonviller ve beyaz masalarla bir teras gibi denize iniyor. Garsonlar masaların arasında dolaşıyor; adada kimse acele etmiyor, acele etmek burada ayıp sayılıyor.'],
      [N, 'Bahçenin bir ucunda Nermin Teyze’nin kurduğu masa var: uzun, beyaz örtülü, ortasında bir vazo kır çiçeği. Başındaki kartta “Balayı Masası” yazıyor.'],
      [N, 'Bahçenin öbür ucunda Şükran Hanım’ın masası: kısa, yuvarlak, ortasında bir vazo beyaz gül. Başındaki kartta “Asıl Masa” yazıyor; isimlendirmede bile savaş var.'],
      [N, 'İki masanın arası yirmi adım. Garsonlar o yirmi adımı yürürken bir süre duraksıyor; hangi masaya önce gideceklerini bilmiyorlar, çünkü ikisinin de hatırı kalacak.'],
      [N, 'Bir garson iki masaya aynı anda hizmet etmenin yolunu buluyor: ekmeği birine, suyu öbürüne. Teyzen ekmeğe, Şükran Hanım suya bakıyor; ikisi de öbürününkini istiyor.'],
      [N, 'Teyzen çantasından bir deste isim kartı çıkarıp sana uzatıyor. Kartların köşeleri yaldızlı; adada yaldız bulmuş.']],
      next: 'm5sira' },

    // Mini oyun (sıra, koşullardan plan): teyzen kartları karışık sırayla söylüyor; Şükran Hanım yirmi adım öteden karışıyor.
    m5sira: { set: 'bahce', mood: G, on: ['nermin', 'sukran', 'saadet'], lines: [
      ['nermin', 'Sen diz yavrum. Ben söylerim, sen koyarsın. Önce masanın başı. Gelinle damat başta oturur, gelmeseler bile.'],
      ['sukran', 'Gelmeyenin kartını başa koyan tek çöpçatan sensin Nermin!'],
      [N, 'Şükran Hanım bunu yirmi adım öteden, suyuna bakarak söylüyor. Teyzen duymamış gibi yapıyor; çok iyi duyuyor.'],
      ['nermin', 'Ben ortadayım ama Saadet Hanım’dan önce. O benim sağıma oturacak. Ben yerimi almadan sağım olmaz.'],
      ['saadet', 'Ben bir köşeye otursam olmaz mı Nermin Hanım? Kuğularım var.'],
      ['nermin', 'Olmaz. Kuğularınızı göreyim. Sonra siz ikiniz, yan yana. Toprak oğlum en son. Fotoğrafçı herkesi görmeden oturmaz.'],
      ['sukran', 'Fotoğrafçıyı karşıya koy, ışık arkasından vursun. Ben öyle yaparım.'],
      ['nermin', 'Ben de öyle yapıyorum Şükran. Kırk yıldır, senden önce.'],
      [N, 'Kartlar elinde. Beş kart, bir teyze, bir rakip, yirmi adım.']],
      ipucu: 'Teyzen sırayı karışık söyledi: önce baş, sonra kendisi, kendisinden sonra sağı. En son, herkesi görecek olan.',
      oyun: { tur: 'sira', soru: 'Teyzenin kartlarını söylediği sırayla masaya koy.', hata: 3,
        kartlar: ['Ezgi ile Bora, masanın başına', 'Nermin Teyze, ortaya', 'Saadet Hanım, teyzenin sağına', 'Sen ve Deniz, yan yana', 'Toprak, en son, karşınıza'],
        sonucMetni: { dogru: 'Teyzen masaya bakıyor, bir kartı bir milim düzeltiyor. Düzeltmesine gerek yoktu; alışkanlık.', yanlis: 'Teyzen kartlara bakıyor, sonra sana. Kartları sessizce yeniden diziyor. Şükran Hanım gülüyor.' } },
      choices: [
        { t: 'Teyzenin planını kurdun.', to: 'm5sira_iyi', sonuc: 'dogru', set: 'm5_plan_dogru', adim: 'm5_suit.plan' },
        { t: 'Kartlar karıştı.', to: 'm5sira_kotu', set: 'm5_plan_karisik' }] },

    m5sira_iyi: { set: 'bahce', mood: G, on: ['nermin', 'sukran'], lines: [
      ['nermin', 'Aferin. Kırk yıllık defterde yeri olan bir el bu.'],
      [N, 'Şükran Hanım kendi masasından eğilip bakıyor.'],
      ['sukran', 'Kopya çekti Nermin. Gördüm.']],
      next: 's2k' },

    m5sira_kotu: { set: 'bahce', mood: G, on: ['nermin', 'sukran'], lines: [
      [N, 'Teyzen Toprak’ın kartını alıp yerine koyuyor, sonra seninkini Deniz’inkinin yanına bir parmak daha yaklaştırıyor.'],
      ['sukran', 'Yeğenin kart dizmeyi bilmiyor Nermin. Melis bilir. Melis haritacı.'],
      ['nermin', 'Benim yeğenim kart dizmez Şükran. Kartı dizilir.']],
      next: 's2k' },

    s2k: { set: 'bahce', mood: G, on: ['nermin', 'sukran'], lines: [
      [N, 'Teyzenin masasında oturma planı titiz: sen ve Deniz yan yana, Toprak karşınızda, gelin damat başta, Saadet Hanım teyzenin sağında. Teyzen ortada, her şeyi görüyor.'],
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
        { t: 'Teyzenin defterinin üstüne elini koy: “Kabul. Bu bahsi kazanacağız teyze.”', to: 's2b', set: 'bahis_kabul', adim: 'm5_suit.bahis', guven: { nermin: +1 } },
        { t: '“Ben kimsenin bahsi değilim. Defterlerinizi kapatın.”', to: 's2b', set: 'bahis_karsi', adim: 'm5_suit.bahis', guven: { nermin: -1, toprak: +1 } },
        { t: 'Kalk, Melis’in masasına git: “Bu haritayı bana da anlatır mısın?”', to: 's2b', set: 'bahis_melis', adim: 'm5_suit.bahis', guven: { deniz: +1 }, toast: 'Şükran Hanım’ın kaşı kalktı.' }] },

    s2b: { set: 'bahce', mood: G, on: ['nermin', 'sukran', 'saadet'], lines: [
      [N, 'Elini bordo kapağın üstüne koyuyorsun ve teyzen elinin üstüne kendi elini koyuyor. Şükran Hanım bir satranç oyuncusunun açılış hamlesine güldüğü gibi gülümsüyor: “Kabul. Bir ay.”', 'bahis_kabul'],
      [N, 'İki kadın aynı kaş kalkışıyla sana dönüyor. Kırk yıllık rakipler bir an birbirine benziyor. Şükran Hanım kalkıyor: “Yeğenin senin gibi. Bu iyi değil, Nermin.”', 'bahis_karsi'],
      [N, 'Toprak masanın altında, kimse görmeden, ayağıyla ayağına hafifçe dokunuyor; sessiz bir alkış gibi.', 'bahis_karsi'],
      [N, 'Melis’in masasına yürüyorsun. Melis şaşkın ama memnun, haritayı çevirip koyları, gemiyi anlatıyor. Arkadan bir sandalye sesi; Deniz de gelmiş, haritanın öbür ucunu tutuyor.', 'bahis_melis'],
      [N, 'Melis’le Deniz bir kıyı çizgisi yüzünden tartışıyor, sen haritanın tam ortasında kalıyorsun. Yirmi adım ötede teyzen bunu kazanç mı kayıp mı sayacağını bilemiyor.', 'bahis_melis'],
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
      [N, 'Fötrün astarına iğneyle tutturulmuş küçük bir kâğıt. Eğik, eski usul bir el yazısı; babasınınki olmalı. Okumuyorsun. Toprak fark edip şapkayı ters çeviriyor.'],
      ['toprak', 'Babamın tek öğüdü. Şapkanın içine yazmış, kaybetmeyeyim diye. Bir gün okurum sana. Bugün değil. Bugün ağustosböcekleri dinliyor.'],
      ['toprak', 'Bahsi duydum. Bütün bahçe duydu. İki defter, bir masa. Benim adım iki defterde de yazılı mı, merak ediyorum. Şükran Hanım’ın defterinde neyim acaba?'],
      [N, 'Zarfı cebinden çıkarıyorsun ve Toprak fotoğrafı alıp uzun uzun bakıyor: önce ikinize, korkuluğa, rüzgâra, sonra yavaşça sol üst köşeye. Gözleri daralıyor.', 'zarf_toprak'],
      [N, 'Telefonunu çıkarıp düğün fotoğrafını açıyor ve Toprak’a uzatıyorsun. Toprak önce bütün kareye, sonra yavaşça sol üst köşeye bakıyor ve gözleri daralıyor.', '!zarf_toprak'],
      ['toprak', 'Bu bir parlama. Mercekte bir çatlak var. Işık çatlaktan girip kırılıyor ve kareye bir çizgi bırakıyor. Hep aynı yere. Hep aynı açıyla. Bu bir imza.'],
      [N, 'Toprak fotoğrafı güneşe doğru kaldırıp eğiyor. Çizgi kıpırdamıyor; kâğıdı nasıl eğerse eğsin, hep aynı köşede.'],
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
        { t: 'Objektifleri tek tek güneşe tutup bak', to: 's3b', set: 'mercek_bak', adim: 'm5_suit.mercek', delil: 'parlama' },
        { t: 'Objektiflere bakmadan geri ver: “Sana inanıyorum. Çizgiyi birlikte arayalım.”', to: 's3b', set: 'mercek_guven', adim: 'm5_suit.mercek', delil: 'parlama', guven: { toprak: +1 } },
        { t: 'Kartın köşesini göster: “Kemeraltı ne, Toprak?”', to: 's3b', set: 'izmir_sor', adim: 'm5_suit.mercek', guven: { toprak: +1 }, toast: 'Toprak kartı kılıftan çıkardı.' }] },

    s3b: { set: 'bahce', mood: G, on: ['toprak'], lines: [
      [N, 'Objektifleri tek tek güneşe tutuyorsun. Birincisi temiz, ikincisi temiz, üçüncüsünde toz var, Toprak üflüyor. Hiçbirinde çatlak yok. Toprak seni usta çırağını izler gibi izliyor; hiç gücenmiyor.', 'mercek_bak'],
      [N, 'Objektifleri ona geri veriyorsun ve Toprak bir an onları şaşkınlıkla elinde tutup makineye takıyor. “İnanmak” diyor, “fotoğrafçıların en az kullandığı fiil. Teşekkür ederim.”', 'mercek_guven'],
      [N, 'Kartın köşesini gösteriyorsun. Toprak çıkarıp uzatıyor. “Babamın stüdyosu. Satılıyor. Ev sahibi bir ay içinde ya boşaltmamı ya satın almamı istiyor. İkisini de bilmiyorum.”', 'izmir_sor'],
      ['toprak', 'Kemeraltı’nda, bir pasajın içinde. Vitrininde hâlâ babamın çektiği bir gelin fotoğrafı var. Kırk yıllık. Gelin hâlâ gülüyor. Bu fotoğrafı oradan indirmek bana düşüyor.', 'izmir_sor'],
      [N, 'Toprak bankın arkasına yaslanıp çamların arasından denize bakıyor. Uzaktan bir vapur geçiyor ve düdüğü bir saniye geç geliyor; ışık ile ses arasındaki fark gibi.'],
      ['toprak', 'Biliyor musun, bu balayını çekmeyi kabul ettim çünkü teyzen ısrar etti. Bir de çünkü sen gelecektin. Bunu söylemeyecektim. Ağustosböcekleri gürültü yapıyor, duymamış olabilirsin.'],
      [N, 'Duydun ve o da duyduğunu biliyor. Fötrünü alıp başına koyuyor; gölgesi yüzünün yarısını örtüyor, diğer yarısı ise kızarıyor.'],
      [N, 'Kahveyi iskelede almıştın; sade. Toprak bunu hatırlıyor ve elinde bir bardak varmış gibi uzatır gibi yapıyor, sonra elini indiriyor.', 'kahve_iskele'],
      [N, '“Karada” demiştin ve ada da kara sayılır mı diye düşünüyorsun. Toprak da aynı şeyi düşünüyor olmalı; dudağının kenarı kıpırdıyor.', 'kahve_sonra'],
      [N, 'Yukarıdan, bahçenin merdivenlerinden teyzenin sesi geliyor: “Yavrum! Bisiklet kiraladım! Deniz oğlum yokuşu çıkamıyor, harita okuyor!” Toprak gülüyor, “Plan A çağırıyor” diyor; gidecek misin?']],
      next: 's3c' },

    s3c: { set: 'bahce', mood: G, on: ['sukran'], lines: [
      [N, 'Merdivende begonvillerin gölgesinde açık yeşil, dantel kenarlı bir şemsiye açılıyor. Altından bir ses: “Bir dakika, yavrum. Sana da yavrum diyebilir miyim? Nermin diyor ya.”'],
      [N, 'Şükran Hanım bir taş basamağa oturmuş, defteri dizinde, kalemi kulağının arkasında. Teyzeninkinden bir parmak yüksek topuzunun içinde ince bir gümüş tarak parlıyor.'],
      [N, 'Yanındaki basamağa vuruyor, oturuyorsun. Şükran Hanım menekşe değil yasemin kokuyor. Kırk yıllık rakip kendine ayrı bir koku seçmiş.'],
      ['sukran', 'Sana bir şey söyleyeceğim ve Nermin’e söylemeyeceksin. Ya da söyle. Nasılsa bilir. O her şeyi bilir, değil mi? Öyle der.'],
      ['sukran', 'Kırk yıl önce Nermin’le ben en yakın arkadaştık. Aynı sırada oturduk, aynı defteri tuttuk. Evet, tek bir defter vardı. Annesinin defteri. İkimiz birlikte yazardık.'],
      [N, 'Defterin ilk sayfasında iç içe iki el yazısı: biri yuvarlak, süslü, teyzeninki; öbürü dik ve keskin. Tepede bir tarih: bin dokuz yüz seksen dokuz.'],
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
        { t: '“Benim satırım boş kalsın, Şükran Hanım. Kalemi kaldırın.”', to: 's4', set: 'sukran_ret', adim: 'm5_suit.sukran', guven: { nermin: +1 } },
        { t: '“Toprak’ı neden seçtiniz? Anlatın.”', to: 's4', set: 'sukran_dinle', adim: 'm5_suit.sukran', guven: { toprak: +1 } },
        { t: '“Teyzeme bu hikâyeyi anlatabilir miyim? Kendi ağzınızdan duymak ister.”', to: 's4', set: 'sukran_hikaye', adim: 'm5_suit.sukran', toast: 'Şükran Hanım kalemi kulağının arkasına koydu.' }] },

    s4: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Adanın yokuşları taş döşeli; iki yanında cumbalı, yorgun, güzel ahşap köşkler, bahçe duvarlarından taşan begonviller. Bir köşkün kapısında bir kedi, bir başkasının penceresinde bir piyano sesi.'],
      [N, 'Şükran Hanım’ın satırı boş kaldı. Merdivenleri çıkarken arkandan kalemin kapağının kapandığını duydun; küçük bir ses, bir kapı gibi.', 'sukran_ret'],
      [N, 'Şükran Hanım anlattı: “Toprak üç yüz düğün çekmiş, hiçbir karede yokmuş. Ben onu bir kareye koyacağım.” Bunu söylerken sesi yumuşamıştı; bir rakibin sesi değildi o.', 'sukran_dinle'],
      [N, 'Şükran Hanım bir süre düşünüp “Anlat” dedi, “ama Masa 12’yi sorarsa, o masada ikinci sandalyenin benim kuzenimin olduğunu da söyle. Bunu kırk yıldır unutmuş gibi yapıyor.”', 'sukran_hikaye'],
      [N, 'Yokuşun dibinde tabela yok. Teyzenin kartında yalnızca “Aya Yorgi’ye” yazıyor. Ada kendi yolunu kendi gösterir derler.']],
      next: 'm5ara' },

    // Mini oyun (ara): haritasız Aya Yorgi yolu.
    m5ara: { set: 'sokak', mood: G, on: [], lines: [
      [N, 'Deniz haritasını açmak üzere. Sen ondan önce sokağa bakıyorsun. Bir ada yolunu kâğıda değil, duvara yazar.']],
      ipucu: 'Bu adada çocuklar tebeşirle yol çizer, teyzeler pencereden tarif eder, rüzgâr dilek bezlerini aşağı taşır.',
      oyun: { tur: 'ara', soru: 'Haritaya bakmadan Aya Yorgi yolunu bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'kaldirim', ad: 'Kaldırım', t: 'Taşın üstünde tebeşirle bir ok: “AYA YORGİ.” Yanında bir çocuk eliyle çizilmiş bir güneş.' },
          { yer: 'golge', ad: 'Duvarın gölgesi', t: 'Gölgede bir dala takılmış kırmızı bir bez. Dilek ağacından uçmuş. Rüzgâr yukarıdan esiyor.' },
          { yer: 'pencere', ad: 'Karşı pencere', t: 'Bir teyze perdeyi aralayıp parmağıyla yukarıyı gösteriyor. “Hep yukarı yavrum. Yorulunca da yukarı.”' },
          { yer: 'rogar', ad: 'Rögar kapağı', bos: true, t: 'Kapakta bir tarih: 1912. Ada da yaşlı, rögar da. Yol göstermiyor, yalnızca dinliyor.' },
          { yer: 'araba', ad: 'Brandalı araba', bos: true, t: 'Adada araba yasak. Brandayı kaldırıyorsun: bir fayton. Atı yok. Fayton da yolu bilmiyor.' }],
        sonucMetni: { tamam: 'Tebeşir ok, dilek bezi, pencereden bir parmak. Deniz haritasını sepete geri koyuyor; açmadan.', eksik: 'Sokak susuyor. Deniz haritasını açıyor, sonra ters çeviriyor.' } },
      choices: [
        { t: 'Haritasız yolu buldun.', to: 'm5ara_iyi', sonuc: 'tamam', set: 'm5_yol_bulundu' },
        { t: 'Ada yolunu söylemedi.', to: 'm5ara_kotu', set: 'm5_yol_kayip' }] },

    m5ara_iyi: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Deniz tebeşir okunun önünde eğilip ona bir haritacı ciddiyetiyle bakıyor.'],
      ['deniz', 'Ölçeği yok, kuzeyi yok, lejantı güneş. Ama doğru.']],
      next: 's4k' },

    m5ara_kotu: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Deniz haritayı gidonun üstüne seriyor. Rüzgâr bir köşesini kaldırıyor, Deniz bastırıyor; rüzgâr öbür köşesini kaldırıyor.'],
      ['deniz', 'Ada bizimle konuşmuyor. Ben de onunla konuşmayacağım. Yukarı çıkalım, bakarız.']],
      next: 's4k' },

    s4k: { set: 'sokak', mood: G, on: ['deniz'], lines: [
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
      [N, 'Haritayı sepetten alıp uzatıyor. Katlı, yıpranmış, üstünde yüzlerce kurşun kalem işareti. Ada değil, şehir haritası. Bir köşede düğün salonunu gösteren bir yıldız, bir köşede senin evini gösteren bir daire.'],
      [N, 'Senin evini haritasına işaretlemiş. Ne zaman? Sormuyorsun, Deniz de söylemiyor; ama kulakları kızarıyor.'],
      [N, 'Yukarıdan bir piyano sesi daha geliyor ve yokuşun sonu görünmüyor. Harita elinde; ne yapacaksın?']],
      ipucu: 'Bir haritacının haritası onun kalbi gibidir. Onu tutmak, atmak ya da birlikte kaybolmak; her biri ona başka bir şey söyler.',
      choices: [
        { t: 'Haritayı sepete geri koy: “Haritasız yürü. Ben yanındayım.”', to: 's4b', set: 'haritasiz', adim: 'm5_suit.harita', guven: { deniz: +1 } },
        { t: 'Haritayı katlayıp cebine koy: “Ben saklarım. Lazım olursa sor.”', to: 's4b', set: 'harita_sende', adim: 'm5_suit.harita', guven: { deniz: +1 } },
        { t: 'Haritayı açıp ters çevir: “İkimiz de kaybolalım. Bu tarafa.”', to: 's4b', set: 'kaybol_birlikte', adim: 'm5_suit.harita', guven: { deniz: +1, nermin: +1 } }] },

    s4b: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Haritayı sepete geri koyuyorsun. Deniz sepete, bir çocuğun yeni bir oyuncağa baktığı gibi, ama ters yönden bakıyor; sonra yürümeye başlıyor, ilk sokakta yanlış dönüyor ve gülüyor.', 'haritasiz'],
      [N, 'Haritayı katlayıp cebine koyuyorsun. Deniz senin cebine bakıyor: “Benim haritam bir başkasının cebinde. İlk kez. Ve hiç endişelenmiyorum; bu çok tuhaf.”', 'harita_sende'],
      [N, 'Haritayı ters çevirip en yakın sokağı gösteriyorsun. Deniz öyle bir kahkaha atıyor ki balkondaki yaşlı adam başını uzatıyor. Sokağa dalıyorsunuz; sokak bir bahçe kapısında bitiyor.', 'kaybol_birlikte'],
      [N, 'Yokuşun tepesine yaklaşırken dalları bez parçalarıyla, kurdelelerle, iplerle dolu bir dilek ağacı görüyorsunuz. Her bez bir dilek ve rüzgâr hepsini aynı anda sallıyor; dileklerin trafik sıkışıklığı.'],
      [N, 'Ağacın dibindeki bankta Melis yalnız oturuyor, elinde bir kurdeleyle dilek ağacına bakıyor. Sizi görünce önce Deniz’e, sonra sana el sallıyor.'],
      [N, 'Melis kalkıp yanınıza geliyor ve Deniz’e geminin kartını, kaptanın numarasını uzatıyor. “Teyzem bilmiyor” diyor, “ben gerçekten bir haritacı arıyorum; teyzemin aradığı başka.” Gülüyor, Deniz de gülüyor.'],
      [N, 'Melis kurdelesini ağaca bağlayıp yokuştan iniyor. Deniz kartı elinde tutuyor; kartın kenarı bir kayık gibi kıvrılmış, parmakları farkında olmadan katlamaya başlamış.'],
      [N, 'Melis’in sarı kurdelesi hemen seçiliyor. Üstünde tükenmezle: “Doğru gemi.” Ne isim ne kalp. Bir gemi.'],
      [N, 'Deniz de okuyor ve bir şey diyecek gibi oluyor. Sonra göğüs cebine, peçetenin köşesine bakıyor; elini oraya koyuyor ve bırakıyor.'],
      ['deniz', 'Kalkış yüzük töreninden bir hafta sonra. Bir yıl. Ege. Gemide internet yokmuş. Akşam dokuzda kimseye peçete yollayamam.'],
      ['deniz', 'Sana sormuyorum. Yani soruyorum. Ama cevap vermek zorunda değilsin. Bir haritacı sadece nerede olduğunu bilmek ister. Gitmeli miyim?'],
      ['deniz', 'Haritasız ilk yolumu bir çocuğun tebeşir oku gösterdi. Sen buldun. Haritacılar buna kaynak der.', 'm5_yol_bulundu'],
      ['deniz', 'Yolu kimse söylemedi, sonunda yokuş bitti. Haritasız yol böyle bulunuyormuş: yorularak.', 'm5_yol_kayip'],
      [N, 'Dilek ağacının bezleri rüzgârda dalgalanıyor; aşağıda deniz, yukarıda gökyüzü, ortada bir kart. Deniz’in gözleri seninkilerde; ne diyeceksin?']],
      ipucu: 'Bu cevap bir yıl sürecek bir yolculuğu belirleyebilir. Ya da hiçbir şeyi. Deniz cevabını bir haritaya yazar gibi aklına yazacak.',
      choices: [
        { t: '“Git. Bunu yedi yaşından beri istiyorsun.”', to: 's5', set: 'gemi_git', adim: 'm5_suit.gemi', guven: { toprak: +1 } },
        { t: '“Gitme.” De. Sadece bunu de.', to: 's5', set: 'gemi_kal', adim: 'm5_suit.gemi', guven: { deniz: +1 } },
        { t: 'Bir kurdele al, ağaca bağla: “Bunu bugün değil, töreninde konuşalım.”', to: 's5', set: 'gemi_sus', adim: 'm5_suit.gemi', guven: { nermin: +1 } }] },

    s5: { set: 'sokak', mood: G, on: ['deniz', 'bora'], lines: [
      [N, 'Deniz kartı katlayıp cebine koyuyor. “Git. Kimse bana bunu söylememişti. Annem bile. Annem hep dikkatli ol der.” Gözleri bir an parlıyor, bir an sönüyor.', 'gemi_git'],
      [N, 'Deniz kartı uzun süre elinde tutuyor, sonra cebine koyuyor ama yırtmıyor. “Gitme” diye tekrarlıyor sessizce, bir kelimenin ağırlığını tartar gibi; sonra başını kaldırıp sana sıcacık bakıyor.', 'gemi_kal'],
      [N, 'Bir kurdele sen bağlıyorsun, bir kurdele Deniz. Aynı dala. Rüzgâr ikisini birbirine doluyor. “Törende. Yani yüzükler bulununca. Yani her şey o güne kaldı.”', 'gemi_sus'],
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
      [N, 'Bora burnunun ucunda bir damlayla gülüyor: “Senin hesabın hep tutmaz. On yaşında misket borcun vardı, hâlâ ödemedin.” Deniz cebinden bir şey çıkarıp Bora’nın avucuna koyuyor: bir misket.'],
      [N, 'Mavi, içinde beyaz burgu olan bir misket. Yirmi yıldır cebinde taşımış olamaz. Ama taşımış. Bora ilk kez gerçekten gülüyor.'],
      [N, 'İki arkadaş duvarın dibinde aynı yöne bakıyor: biri harita okuyamayan, öbürü her şeyi kaybeden. Bora’nın ekranında Ezgi’nin tek kelimesi duruyor. Ne diyorsun?']],
      ipucu: 'Bir sırrın açılış zamanı onun ne kadar acıtacağını belirler. Ezgi’ye kim, ne zaman söyleyecek?',
      choices: [
        { t: '“Şimdi git Bora. Şimdi. Ben yanındayım.”', to: 's6', set: 'bora_simdi', adim: 'm5_yan.bora', guven: { deniz: +1 } },
        { t: '“Teyzenin defterinde kırk yıllık bir iş rehberi var. Önce bir iş bulalım, sonra söyle.”', to: 's6', set: 'bora_defter', adim: 'm5_yan.bora', guven: { nermin: +1 } },
        { t: '“Ben söylerim. Kuzenimdir. Benden duyması daha kolay.”', to: 's6', set: 'bora_sen', adim: 'm5_yan.bora', toast: 'Bora başını kaldırdı. Gözleri ıslaktı.' }] },

    s6: { set: 'oda', on: ['nermin', 'saadet'], lines: [
      [N, 'Bora telefonu alıp takımıyla yokuşu koşarak iniyor, bir kez sendeleyip doğruluyor. Deniz arkasından bakıyor: “Haritasız koşuyor. Ama yol belli.”', 'bora_simdi'],
      [N, 'Bora başını sallıyor; gözlerinde çok küçük bir umut var. “Nermin Teyze’den mi?” diyor, “kaynanamdan mı iş isteyeceğim?” Sonra durup düşünüyor: “Kırk yıllık rehber mi?”', 'bora_defter'],
      [N, 'Bora sana uzun uzun bakıyor: “Kuzenisin. Ama ben kocasıyım; üç günlük.” Yine de telefonu sana uzatıyor ve ekranda Ezgi’nin tek kelimesi bekliyor.', 'bora_sen'],
      [N, 'Yokuştan otele tek başına iniyorsun. Begonviller kapanıyor. Telefonun titriyor: Toprak.']],
      next: 'm5toprak' },

    // Mini oyun (sohbet): akşamüstü Toprak çamların altındaki bankından yazıyor.
    m5toprak: { set: 'bahce', mood: G, on: [], lines: [
      [N, 'Bahçenin aşağısında, çamların arasında bir fötr görünüyor. Makinesi kucağında, telefonu elinde.']],
      ipucu: 'Toprak soruyu sana soruyor ama cevabı kendine arıyor. Ona ne dersen, iskelede makinesini ona göre tutacak.',
      oyun: { tur: 'sohbet', kim: 'toprak', soru: 'Toprak yazıyor.', akis: [
        ['toprak', 'akşam yemeğine gelmiyorum. bankta ışık güzel. yemekte ışık kötü'],
        ['toprak', 'teyzen beni yine senin karşına oturtmuş. ışık için dedi. ben ışığı bahane bilirim'],
        { secenek: [
          { t: 'Işığı bahane bilen bir fotoğrafçı.', y: 1, cevap: [['toprak', 'meslek hastalığı']] },
          { t: 'Teyzem her şeyi bahane bilir.', y: 0, cevap: [['toprak', 'teyzen bahaneyi sanat bilir']] },
          { t: 'Yemeğe gel Toprak.', y: -1, cevap: [['toprak', 'gelirim belki. makinesiz. söz vermem']] }] },
        ['toprak', 'bir şey soracağım. üç yüz düğün çektim, hiçbir karede yokum. sence bir fotoğrafçı kendini çekmeli mi'],
        { secenek: [
          { t: 'Çekmeli. Biri de onu çekmeli.', y: 1, sonuc: 'cek', cevap: [['toprak', 'biri. not ettim']] },
          { t: 'Karede olmayan, kareyi daha iyi görür.', y: 0, sonuc: 'gor', cevap: [['toprak', 'babam da öyle derdi. ben de inanmıştım']] },
          { t: 'Bunu bana neden soruyorsun?', y: -1, sonuc: 'sus', cevap: [['toprak', 'bilmem. ışık iyiydi']] }] },
        ['toprak', 'bankta ışık bitti. iyi akşamlar']],
        sonucMetni: { cek: 'Toprak bir fotoğraf makinesi emojisi atıyor. Sonra siliyor.', gor: 'Toprak “görüyorum” yazıyor. Sonra hiçbir şey.', sus: 'Toprak bir süre yazıyor, sonra yazmayı bırakıyor.' } },
      choices: [
        { t: 'Toprak’a kendini de çekmesini söyledin.', to: 'm5toprak_iyi', sonuc: 'cek', set: 'm5_toprak_cek', adim: 'm5_yan.toprak' },
        { t: 'Toprak’a kadrajın arkasını anlattın.', to: 'm5toprak_iyi', sonuc: 'gor', set: 'm5_toprak_gor', adim: 'm5_yan.toprak' },
        { t: 'Toprak’ın sorusunu geri çevirdin.', to: 'm5toprak_kotu', set: 'm5_toprak_sus' }] },

    m5toprak_iyi: { set: 'bahce', mood: G, on: [], lines: [
      [N, 'Aşağıda fötr bir kere kalkıyor, sonra iniyor. Selam mı, şapkasını mı düzeltti; bu mesafeden bilemiyorsun.']],
      next: 's6k' },

    m5toprak_kotu: { set: 'bahce', mood: G, on: [], lines: [
      [N, 'Aşağıda fötr kıpırdamıyor. Toprak makinesini çantasına koyuyor, fermuarı yavaşça çekiyor; buradan bile duyuluyor.']],
      next: 's6k' },

    s6k: { set: 'oda', on: ['nermin', 'saadet'], lines: [
      [N, 'Akşam iniyor ve otelin koridorları sessiz; halının üstünde ayak seslerin kayboluyor. Teyzenin oda kapısı aralık ve içeriden bir fısıltı geliyor: “Gel yavrum. Sessiz.”'],
      [N, 'Teyzenin odası Ezgi’nin odasının yanında, duvar ortak. Teyzen duvarın dibinde sandalyede, kulağında duvara dayalı bir su bardağı. Teknolojinin en ilkel, en etkili hâli.'],
      [N, 'Saadet Hanım yatağın kenarında, kucağında yarım bir kuğuyla oturuyor; o da dinliyor ama bardaksız. Gözlüğü zincirinde, seni görünce parmağını dudağına götürüyor.'],
      ['nermin', 'Sus. Kavga ediyorlar. Balayının ilk kavgası. Bunu kaçıramam. Kırk yıldır her çiftin ilk kavgasını dinledim. Ezgi’ninkini mi kaçıracağım?'],
      [N, 'Teyzenin sandalyesi yatağın kenarından getirilmiş, yükselsin diye altına bir yastık konmuş. Ayakkabılarını çıkarmış, çoraplı ayakları sandalyenin ayağına dolanmış; kırk yıllık bir alışkanlığın rahatlığı.'],
      ['nermin', 'Öğlen kartları doğru dizdin. Benden sonra bu defteri sen tutarsın. Şimdi sus.', 'm5_plan_dogru'],
      ['nermin', 'Öğlen kartları karıştırmıştın. Düzelttim, kimse görmedi. Şükran gördü. Şimdi sus.', 'm5_plan_karisik'],
      [N, 'Masanın üstündeki teyzenin telefonunun ekranı aile grubu yüzünden sürekli yanıp sönüyor. Bir kuzen Bora’nın düğündeki halay fotoğrafını göndermiş, altına bir hala “Damat çok mutlu” yazmış.'],
      [N, 'Duvarın öbür yanından Ezgi’nin yüksek, Bora’nın alçak sesi geliyor ve kelimeler bardağın içinden ezilerek ulaşıyor: “Üç hafta!” Bir sessizlik. “Park!” Bir sessizlik daha. “Güvercinler mi?”'],
      [N, 'Teyzen bardağı duvardan çekip sana bakıyor; yüzü bembeyaz. “İşsiz mi?” diye fısıldıyor, “damadım işsiz mi? Benim defterimde damadımın mesleği yazıyor. Yanlış mı yazmışım?”'],
      [N, 'Teyzen defterini açıp Bora’nın sayfasını buluyor: “Meslek: mühendis, sağlam şirket.” Kalemi alıp bir an duruyor, sonra satırın üstünü çizip altına yazıyor: “Meslek: aranıyor.”'],
      [N, 'Saadet Hanım teyzenin omzuna dokunuyor: “Nermin Hanım, bazı defterler okunmak için değil, susmak için tutulur.” Teyzen ona bakıyor ve bir an bir şey söyleyecek gibi oluyor.'],
      [N, 'Bora’ya defteri önermiştin. Teyzen şimdi defteri açık tutuyor ve iş rehberinin olduğu, köşeleri kıvrık sayfalar arkada duruyor; teyzen bunu bilmiyor ama birazdan bilecek.', 'bora_defter'],
      [N, 'Duvarın öbür yanında bir kapı çarpılıyor, sonra koridorda hızlı, topuklu adımlar duyuluyor; Ezgi’nin adımları. Teyzen bardağı düşürüyor; bardak halıya düşüp kırılmıyor, yuvarlanıyor.'],
      [N, 'Saadet Hanım telefonunu örgü çantasına koyup kalkıyor: “Ben bir hava alayım.” Herkes kapıda. Teyzen bardağı yeniden duvara dayamak üzere. Ne yapıyorsun?']],
      ipucu: 'Bir kulak duvara dayandığında, duyulan şey duyanı da değiştirir. Teyzeni durdurursan bir şey kaybeder; durdurmazsan başka bir şey.',
      choices: [
        { t: 'Bardağı teyzenin elinden al: “Yeter teyze. Bu onların kavgası.”', to: 's7', set: 'duvar_birak', adim: 'm5_yan.duvar', guven: { nermin: -1, deniz: +1 } },
        { t: 'Kulağını duvara sen daya: “Ne oluyor, anlamam lazım.”', to: 's7', set: 'duvar_dinle', adim: 'm5_yan.duvar', guven: { nermin: +1 } },
        { t: 'Bardağı yere bırak, üstüne bas: “Artık duvar yok teyze.”', to: 's7', set: 'duvar_kirik', adim: 'm5_yan.duvar', toast: 'Bardak çatırdadı. Teyzen ilk kez sustu.' }] },

    s7: { set: 'iskele', mood: 'yagmur', on: ['ezgi', 'bora', 'deniz', 'toprak'], sure: 10, lines: [
      [N, 'Bardağı alıyorsun. Teyzen bir an direnip bırakıyor. Elleri boş kalınca zaten düzgün topuzunu düzeltiyor. “Haklısın.” Bu kelime ağzından ilk kez çıkıyor gibi.', 'duvar_birak'],
      [N, 'Kulağını soğuk duvara dayıyorsun, ama ses gelmiyor; standart oda boş. Yalnızca kapının altından süzülen bir rüzgâr ve uzaktan, iskeleden son vapurun düdüğü duyuluyor.', 'duvar_dinle'],
      [N, 'Bardağa basıyorsun, kırılıyor. Teyzen bir şey demeden defterini kapatıyor. Saadet Hanım kapıdan başını uzatıp kırık bardağa bakıyor, hafifçe gülümsüyor.', 'duvar_kirik'],
      [N, 'Yağmur başlıyor; birden, ılık, kalın damlalarla gelen bir ada yağmuru. Otelden iskeleye inen yokuş bir nehre dönüyor ve begonvillerin pembe yaprakları akıp gidiyor.'],
      [N, 'Yokuştan koşarak iniyorsun; ayakkabıların suyla doluyor, bir köşkün saçağından inen su boynuna dökülüyor. Arkandan Deniz’in sesi geliyor: “Sola! Sola dön! Haritada... yok, haritam yok, sola dön!”'],
      [N, 'İskelede tek bir lamba yanıyor. Son vapur yanaşmış, sarı ışıkları yağmurun içinde titreşiyor ve görevli düdüğü çalıyor: beş dakika.'],
      [N, 'Ezgi turnikelerin önünde, elinde yalnızca hasır şapkasıyla duruyor; ne valizi ne çantası var. Şapkasını tek eşyası oymuş gibi tutuyor, saçları sırılsıklam.'],
      [N, 'Bora on adım arkasında; takımı üstüne yapışmış, kravatı yok. Bir şey söylüyor ama yağmur kelimeleri yutuyor ve Ezgi dönmüyor.'],
      [N, 'Deniz iskelenin saçağının altında Bora’nın ceketini tutuyor, Toprak bir sütunun dibinde, makinesi yağmurdan korunmuş, ceketinin içinde. Çekmiyor; kimse çekmiyor, şimdilik.'],
      ['toprak', 'Biri fotoğrafçıyı da çekmeli demiştin. Bu kareyi çekmeyeceğim. Bu karede ben de varım.', 'm5_toprak_cek'],
      ['toprak', 'Karede olmayan daha iyi görür demiştin. Görüyorum. Çekmiyorum.', 'm5_toprak_gor'],
      [N, 'Toprak makinesine dokunmuyor. Sana da bakmıyor; akşamki mesajı cevapsız kaldı.', 'm5_toprak_sus'],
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
        { t: 'Kolundan tut: “Dur. Bora’yı bir kere dinle. Bir kere.”', to: 's8', set: 'ezgi_dur', adim: 'm5_yan.ezgi', guven: { nermin: +1 } },
        { t: 'Ona sarıl. Hiçbir şey söyleme.', to: 's8', set: 'ezgi_saril', adim: 'm5_yan.ezgi', varsayilan: true, guven: { deniz: +1 } },
        { t: 'Cebinden kendi biletini çıkar, ona ver: “Bu şahidin bileti. Dönüşü de geçerli.”', to: 's8', set: 'ezgi_bilet', adim: 'm5_yan.ezgi', toast: 'Ezgi bileti aldı. Gülümsedi. Bir an.' }] },

    s8: { set: 'iskele', mood: 'yagmur', son: true, on: ['ezgi', 'bora', 'deniz', 'toprak'], lines: [
      [N, 'Ezgi’nin kolunu tutuyorsun, duruyor. Bora yağmurun içinden bağırıyor: “Ezgi! Yüzükleri taksitle aldım! Dokuz taksit kaldı! Martı ödüyor!” İskeledeki üç yolcu gülüyor. Ezgi gülmüyor ama gözlerini kapatıyor.', 'ezgi_dur'],
      [N, 'Ezgi’ye sarılıyorsun, ikiniz de sırılsıklam. Ezgi bir süre kıpırdamıyor, sonra çocukken yaptığı gibi başını omzuna koyuyor: “Düğmem kalmadı. Koparacak düğmem kalmadı.”', 'ezgi_saril'],
      [N, 'Bileti uzatıyorsun ve Ezgi üstünde teyzenin el yazısıyla “Şahit” yazan bilete bakıyor. Yağmurun içinde kısa bir gülüşle gülüyor: “Annemin bileti. Annemin biletiyle annemden kaçıyorum.”', 'ezgi_bilet'],
      [N, 'Sonra Ezgi tahtadan geçip vapura biniyor. Yağmurda arkasına bir kez bakıyor; Bora’ya değil, sana. Sonra salonun sarı ışığının içinde kayboluyor.'],
      [N, 'Bora tahtaya bir adım atıyor. Görevli kibarca durduruyor: “Biletiniz?” Bora’nın bileti Ezgi’nin çantasında, çanta otelde.'],
      [N, 'Arkadan örgü çantalı, gümüş saçlı biri koşuyor: Saadet Hanım. Jetonunu uzatıp tahtaya basıyor. “Ben de dönüyorum. Gelinim yalnız gitmesin.” Gelini değil. Kimse düzeltmiyor.'],
      [N, 'Bir kişi daha geliyor: açık yeşil bir şemsiye, Şükran Hanım, yeğeni olmadan. Vapura binmeden bir an iskeleye dönüp sana bakıyor, gözlüğü zincirinde; şemsiyesini kapatıp salona giriyor.'],
      [N, 'Tahta çekiliyor, halat çözülüyor ve vapur iskeleden ayrılıyor. Bora iskelenin ucunda, yağmurun altında, takımının içinde, elleri iki yanında kalıyor; Deniz yanına gidip ceketini omzuna koyuyor.'],
      [N, 'Toprak sütunun dibinde, makinesini ceketinin içinden hiç çıkarmamış. Sana bakıp başını iki yana sallıyor; bakışı “Çekmedim” diyor, “bu sefer hiç.”'],
      [N, 'Bora iskelenin ucunda mırıldanıyor, Deniz tekrarlıyor: “Dokuz taksit. Bir martı. Bir kaynana. Bir haritacı. Hepsi benim suçum değil ama hepsi benim hesabımda.”'],
      [N, 'Vapurun ışıkları suyun üstünde uzayıp kısalıyor ve yağmur hafifliyor. Martılar ıslak ve sessiz, bir sıra hâlinde saçağın altına sığınmış.'],
      [N, 'Teyzen saçağın altında tek başına durup vapurun gidişine bakıyor. Elini el sallayacak gibi kaldırıyor, sonra indirip topuzuna götürüyor; topuzu düzeltmiyor, sadece elini orada bırakıyor.'],
      [N, 'Ve cebindeki telefon titriyor. Bütün iskelede yalnızca birkaç telefon titriyor: seninki, Deniz’inki, Bora’nınki, Toprak’ınki. Aile grubu.'],
      [N, 'Bir fotoğraf: bu iskele, bir dakika önce. Sen yağmurun içinde turnikelerin önünde, Ezgi tahtada; fotoğraf denizden, az önce kalkan vapurun salonundan çekilmiş.'],
      [N, 'Fotoğrafın sol üst köşesinde, gece göğünün içinde ince, beyaz, çapraz bir çizgi var.'],
      [N, 'Altında bir cümle: “Yüzük töreni: yirmi üç gün.”'],
      [N, 'Vapurda üç kişi vardı: Ezgi, Saadet Hanım ve Şükran Hanım. Üçü de az önce gözlerinin önünden geçti; biri cebinde bir telefonla.'],
      ['deniz', 'Vapurdan atılmış. Saniyeler önce. Gelin, annem, Şükran Hanım. Kim?'],
      [N, 'Bora başını kaldırıyor ve yağmur yüzünden akıyor. Telefonuna değil vapura bakıyor: “Ezgi’nin telefonunun camı. Düğün sabahı düşürmüştü. Çatlamıştı.”'],
      [N, 'Teyzen saçağın altından çıkıp yanınıza geliyor ve telefonunu iki eliyle tutup fotoğrafa, sonra kızının gittiği yöne bakıyor. İlk kez defterini çıkarmıyor; ilk kez bir şey yazmıyor.'],
      [N, 'Vapur Heybeli’nin arkasında kayboluyor ve ışıkları sönüyor. İskelede beş kişi, bir lamba ve bir sıra martı kalıyor. Ezgi mi?']],
      gelecek: 'Gelecek bölüm: Kuruluş Yemeği. Ezgi annesinin evinde, Bora bir parkta, Nermin Teyze ise rakibini yenmek için bütün bekârları evine davet etti. Gazinonun çatısındaki bacada bir şey parlıyor.' }
  }
};
