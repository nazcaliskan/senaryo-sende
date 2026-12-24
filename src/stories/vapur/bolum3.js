import { N } from '../_ortak.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 3: "Tek Suçlama" (sezon finali)
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı.
// SEZON UZATMASI: suçlama ve sonlar 10. bölüme (bolum10.js) taşındı. Bu bölüm artık c6 (son: true) ile biter:
//   şafakta iskele, Rıza Erk Vakfı haberi, gazeteciye bırakılan mühürlü zarf. Kanon: docs/VAPUR_KANON.md.
// Yapı: mürettebat odası (kapı açılır) -> güverte (son kontroller: Cemal’in çantası / lavabo / Ece) -> büfe salonu
// (Sevim / Nazlı’nın yazısı / Bora) -> güverte (Nazlı’nın daveti) -> iskeleye yanaşma, Komiser biner -> kapalı salon ->
// şafak, iskele (bölüm sonu).
//
// MEKÂNLAR: 'oda' = vapur_murettebat, 'iskele' = vapur_guverte ve Kadıköy iskelesi, 'gazino' = vapur_salon,
// 'sokak' = Kadıköy iskele meydanı (şafak; sonlar).
// YENİ MEKÂN GEREKİYOR: kadikoy_iskele — Kadıköy vapur iskelesi, gece sonu ve şafak: ıslak kalas, iskele binasının saçağı,
//   dönen mavi ışıklar, bekleyen bir ambulans, meydanda kapanmış simit tezgâhları, Haydarpaşa’ya doğru açılan deniz
//   (şimdilik 'iskele' ve 'sokak').
// YENİ KARAKTER (bu bölümün cast’ında): komiser — Komiser Feride Aksoy, Kadıköy iskelesinde bekleyen, kuru, dikkatli,
//   esprisini yüzünü oynatmadan yapan bir polis.
//
// Önceki bölümlerden okunan bayraklar: odayi_aradin / metin_kapida, telefona_baktin / aramalara_baktin / teslim_ettin,
//   ece_sakladin / ece_teslim / ece_suclandi, ajanda_sordun / ajanda_cepte, sorgu2_kemal / sorgu2_bora / sorgu2_kaptan /
//   sorgu2_nazli, roman_sordun / lavabo_sordun / son_konusma, riza_sordun, nazli_yaninda, metinle_gittin / salonda_kaldin,
//   kapiyi_caldin / mesaj_attin, sayfalara_baktin. Deliller: zamanli, noktali_virgul, ilk_cumle (kilit) ve diğerleri.
// Bu bölümün bayrakları: kaptana_gittin / sessiz_ciktin, canta / lavaboya_baktin / ece_konustun, sevim_sordun / nazli_yazdi /
//   bora_sordun, nazliyla_ciktin / reddettin, komisere_gittin / sahne_senin / teslim_oldun.
//   Uzatma (bölüm içi, sonraki bölümler kullanmaz): mandalina_aradin / fehime_sordun3 (c3d, Fehime Teyze’nin filesi),
//   ece_cesaret / ece_az_konus (c4c, yanaşmadan önce Ece), kapiyi_ustlendin / kapiyi_soyledin (c5b, kapıyı kim açtı),
//   saatleri_anlattin / nazliya_dik_baktin / metin_konustu3 (c5e, büfede on dakika). Etkileri c4, c5, c5e ve c6’da.
// Bu bölümde ek olarak bulunabilen deliller (önceki bölümlerde kaçırıldıysa): ilk_cumle ve sahne41 (Cemal’in çantası),
//   lavabo, bergamot (Ece’ye güvenin 3 ve üstüyse), noktali_virgul (Sevim), bora_kapi (Bora), zamanli (Komiser).

export const cast = {
  komiser: { ad: 'Komiser Feride Aksoy', renk: 0x1f2f55, sac: 0x2a1c14, ek: ['sapka', 'topuz'] }
};

// GÖREVLER VE MİNİ OYUNLAR: v3soguk soğuk açılış (şafakta Kadıköy, mavi ışıklar) -> c1
//   c1 (son iki satırı v3kapi’ya taşındı) -> v3mesaj kilitli odada Metin’le yazışma (sohbet) -> v3kapi -> c1m / c1k
//   c2a / c2b / c2c -> v3ara salona dönmeden güvertede son tur (ara; vapur_guverte plakası) -> c2d
//   c4 süreli karar (varsayılan: gitme) · c4a / c4b -> v3bora büfede Bora’yla son çay (uzun konuşma) -> v3bora2 -> c4c
//   Yeni bayraklar (sonraki bölümler kullanmaz): v3_bora_yaz / v3_bora_cay / v3_bora_sus
export const bolum3 = {
  start: 'v3soguk',
  onceki: [
    ['Ece’yi cankurtaran sandalında buldun. Karanlıkta bergamot kokan birine çarpmış.', 'ece_sakladin'],
    ['Ece’yi sandalda buldun ve Kaptan’a seslendin.', 'ece_teslim'],
    ['Nazlı’nın verdiği ajanda sayfasıyla Ece’yi herkesin önünde suçladın.', 'ece_suclandi'],
    ['Cemal’in telefonu senin montunun cebinden çıktı.'],
    ['Mesajın ayrıntısında gördün: Planlandı, 23.31.', 'telefona_baktin'],
    ['Seni mürettebat odasına kilitlediler. Kapının altından bir not: “Sen değilsin; biliyorum.”']],
  gorevler: [
    { id: 'v3_kalas', ad: 'Kalas inmeden', alt: 'Yirmi dakika sonra Kadıköy. Polis iskelede. O kalas inince herkes kendi hikâyesini anlatacak.',
      adimlar: [{ id: 'metin', ad: 'Kilitli odadan Metin’le yazış' }, { id: 'son', ad: 'Son bir delil topla' }, { id: 'guverte', ad: 'Güvertede son tur' },
        { id: 'soru', ad: 'Salonda doğru soruyu sor' }, { id: 'komiser', ad: 'Komiser’e saatleri anlat' }], gerek: 3,
      odul: { guven: { metin: +1 }, not: 'Metin sana daha çok güveniyor · ipucu: zamanlanmış bir mesaj, onu zamanlayanı o saatte başka bir yerde gösterir.' } }],
  nodes: {
    v3soguk: { set: 'iskele', mood: 'safak', soguk: true, lines: [
      [N, 'Şafak. Kadıköy iskelesinde mavi ışıklar dönüyor. Bir ambulansın kapısı açık, kimseyi beklemiyor artık.'],
      [N, 'Islak kalasta yedi çift ayak izi. Altısı karaya çıkıyor.'],
      [N, 'Birisi bir zarftan söz ediyor. Mühürlü, senin için bırakılmış. Elin titriyor mu, soğuktan mı, anlamıyorsun.'],
      [N, 'Bundan kırk dakika önce bir odaya kilitliydin. Ve o odanın kapısını kimin açacağını bilmiyordun.']],
      next: 'c1' },

    // Mini oyun (sohbet): kilitli odada telefon çekmeye başlıyor.
    v3mesaj: { set: 'oda', mood: 'gece', lines: [
      [N, 'Lombozdan Kadıköy’ün ışıkları görünüyor. Telefonunda bir çentik beliriyor, sonra iki. Sonra bir titreşim.']],
      ipucu: 'Kilitli bir kapının ardında tek bağlantın bu ekran. Kime ne kadar güvendiğini yazdıkların gösterir.',
      oyun: { tur: 'sohbet', kim: 'metin', soru: 'Bilinmeyen bir numara yazıyor.', akis: [
        ['metin', 'motor kalktı. yirmi dk kadıköy'],
        ['metin', 'ben metin bu arada. numaranı kemal abiden aldım. kartvizitin çay ocağında kalmış'],
        { secenek: [
          { t: 'Beni buradan çıkar.', y: 0, cevap: [['metin', 'çalışıyorum. kaptan anahtarı cebinde taşıyor'], ['metin', 'kırk yıldır aynı cepte. ayıp olmasın diye soramıyorum']] },
          { t: 'Kartvizitim çay ocağında mı? Rezalet.', y: 1, cevap: [['metin', 'kemal abi bardak altlığı yaptı onu'], ['metin', 'kıyı haber. altlık olarak iyi iş görüyor']] },
          { t: 'Kemal Usta numaramı mı dağıtıyor?', y: -1, cevap: [['metin', 'bir tek bana verdi'], ['metin', 'yani umarım']] }] },
        ['metin', 'kapının altından bir şey geldi mi sana'],
        { secenek: [
          { t: 'Geldi. “Sen değilsin; biliyorum.” Sen mi yazdın?', y: 1, cevap: [['metin', 'ben yazmadım. benim yazım bu kadar düzgün olmaz'], ['metin', 'kemal abi şahit. sipariş defterini okuyamıyor']] },
          { t: 'Geldi. Kim yazdı bilmiyorum.', y: 0, cevap: [['metin', 'bilmem. ben bütün gece aşağıdaydım'], ['metin', 'ama kim yazdıysa senin kapına kadar gelmiş. bunu düşün']] },
          { t: 'Sana ne?', y: -1, cevap: [['metin', 'haklısın. bana ne. ben motora bakayım']] }] },
        ['metin', 'tamam. yirmi dakika. biri gelecek o kapıya'],
        { secenek: [
          { t: 'Kalasta görüşürüz. Kaçma.', y: 1, cevap: [['metin', 'makinist kaçmaz. vapur kaçar']] },
          { t: 'Bekliyorum.', y: 0 }] }],
        sonucMetni: { iyi: 'Ekranda son mesaj: “makinist kaçmaz.” Gülüyorsun. Kilitli bir odada, bu gece ikinci kez.', orta: 'Ekran kararıyor. Motorun nabzı ayaklarının altında.', kotu: 'Mesaj gelmiyor artık. Lombozdan yalnızca ışıklar.' } },
      choices: [
        { t: 'Metin’le yazıştın.', to: 'v3kapi', sonuc: 'iyi', adim: 'v3_kalas.metin' },
        { t: 'Telefonu cebine koydun.', to: 'v3kapi' }] },

    v3kapi: { set: 'oda', mood: 'gergin', lines: [
      [N, 'Kilitte bir anahtar dönüyor, bir kez.'],
      [N, 'İki kez. Kapı açılıyor.']],
      route: [['metin>=3', 'c1m'], ['', 'c1k']] },

    // Mini oyun (ara): salona dönmeden güvertede son tur.
    v3ara: { set: 'vapur_guverte', mood: 'gece', lines: [
      [N, 'Salona dönmeden önce güverte. Rüzgâr dinmiş, yağmur inceliyor. Bu gece olan her şey bu tahtaların üstünden geçti.']],
      ipucu: 'Yağmur çok şeyi siler ama her şeyi değil. Sürgülü kapıya ve çevresine bak.',
      oyun: { tur: 'ara', soru: 'Güvertede yağmurun silemediği ne kaldı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'guverte', ad: 'Islak güverte', t: 'Tahtalarda ince bir topuğun izleri, sürgülü kapıdan kıç taraftaki sandallara. Biri buradan koşmuş.' },
          { yer: 'bank', ad: 'Bank', t: 'Bankın altında üç izmarit, üçünde de ruj. Biri iki sigara içtim demişti. Üçüncüyü rüzgâr içmiş.' },
          { yer: 'sol_pencere', ad: 'Kamara penceresi', t: 'Sürgülü kapının rayında ıslak, beyaz bir kâğıt parçası. Peçete. Hamur olmuş ama hâlâ katlı.' },
          { yer: 'baca', ad: 'Baca', bos: true, t: 'Bacanın dibinde Fikret, sıcağı bulmuş. Bu gece en akıllı yolcu yine o.' },
          { yer: 'sag_pencere', ad: 'Sağdaki pencere', bos: true, t: 'Salonun penceresinde herkes birbirine bakıyor. Senin camdaki yansımana kimse bakmıyor.' }],
        sonucMetni: { tamam: 'Bir topuk izi, üç izmarit, katlı bir peçete. Güverte bu gece kimin geçtiğini unutmamış.', eksik: 'Köşkten Kaptan’ın sesi geliyor. Turu yarıda bırakıyorsun.' } },
      choices: [
        { t: 'Güvertede son turu attın.', to: 'c2d', sonuc: 'tamam', adim: 'v3_kalas.guverte' },
        { t: 'Güverteye şöyle bir baktın.', to: 'c2d' }] },

    // Uzun, karşılıklı konuşma: yanaşmadan önce büfede Bora.
    v3bora: { set: 'vapur', mood: 'gece', on: ['bora'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Bu sene ilk defa bir şey biliyorum.' }, { t: '(çayı al)', y: 0 }, { t: 'Ciddi misin?', y: -1, ifade: 'saskin', cevap: 'Hayatımda hiç bu kadar ciddi olmadım. Korkutucu.' }] },
      { satir: 9, secenekler: [{ t: 'Yazmam.', y: 1, cevap: 'Yalancı. Ama tatlı yalancı.' }, { t: '(sus)', y: 0 }, { t: 'Yazarım tabii.', y: -1, cevap: 'Tamam. En azından adımı doğru yaz. İki o, bir a.' }] }],
      lines: [
      [N, 'Büfeye dönüyorsun. Bora tezgâha dirseklerini dayamış, önünde iki çay. Birini sana itiyor.'],
      ['bora', 'Kemal Usta yine duymazdan geldi. Ben de kendim koydum. Hayatımda ilk kez kendi çayımı koydum.'],
      [N, '“Nasıl oldu?” diyorsun.'],
      ['bora', 'Kötü. Şeker nerede, bilmiyorum. Bardak nerede, bilmiyorum. Otuz bir yaşındayım.'],
      [N, 'Çayın rengi açık, neredeyse sarı. Yine de içiyorsun. Bora bunu görüyor, bir şey demiyor ama omuzları biraz iniyor.'],
      ['bora', 'Kalas inince polis bana soracak. Borcu, vasiyeti, kapıyı. Ben de anlatacağım. Sıkıcı bir adamın sıkıcı borçları.'],
      [N, '“Sıkıcı mı?” diyorsun. “Bahis sitesinden kırmızı bildirim geliyordu.”'],
      ['bora', 'Gördün demek. Babam da görmüştü. Bana “büyük harfle” kızdı. Hep büyük harf.'],
      [N, 'Matarası yok artık. Eli yine de cebine gidiyor, boş dönüyor.'],
      ['bora', 'Yazının sonunda benim adım geçecek mi? “Bora Ulubay, otuz bir, borçlu, babasız.”'],
      [N, 'Camın dışında Kadıköy’ün ışıkları büyüyor. Haydarpaşa’nın saat kulesi seçiliyor.'],
      ['bora', 'Söyle bakalım, gazeteci. Ben bu hikâyede kimim?']],
      ipucu: 'Bora ilk kez birine bir şey soruyor. Cevabın, polis gelince kimin yanında duracağını değiştirebilir.',
      choices: [
        { t: '“Babasının çayını kendisi koymayı öğrenen adam. Yazarım bunu.”', to: 'v3bora2', set: 'v3_bora_yaz' },
        { t: '“Bilmem. Ama bir çay borçlusun. Bu berbattı.”', to: 'v3bora2', set: 'v3_bora_cay' },
        { t: 'Bir şey deme. Bardağını onunkine tokuştur.', to: 'v3bora2', set: 'v3_bora_sus' }] },

    v3bora2: { set: 'vapur', mood: 'gece', on: ['bora'], lines: [
      ['bora', 'Yazarsın, değil mi? Annem okur. Annem her şeyi okur, sonra hiçbir şey demez.', 'v3_bora_yaz'],
      [N, 'Bora başını eğiyor, çayını bitiriyor. Bardağı tezgâha ters çeviriyor, Kemal Usta’dan görmüş gibi.', 'v3_bora_yaz'],
      ['bora', 'Berbattı, değil mi? Biliyorum. Bir dahakine şekeri bulurum. Söz.', 'v3_bora_cay'],
      [N, 'Kemal Usta tezgâhın arkasından bir şeker kutusunu sessizce Bora’nın önüne itiyor. Bora şaşırıyor. Kemal Usta yine bakmıyor.', 'v3_bora_cay'],
      [N, 'Bardaklar tokuşuyor. Bora gülüyor, sesi bu sefer kuru değil.', 'v3_bora_sus'],
      ['bora', 'Şerefe. Neye, bilmiyorum. Kadıköy’e.', 'v3_bora_sus'],
      [N, 'Vapur yavaşlıyor. Salonun öbür ucunda biri ayağa kalkıyor.']],
      next: 'c4c' },
    // ---------- Mürettebat odası ----------
    c1: { set: 'oda', bolum: 'Bölüm 3 · Tek Suçlama', mood: 'gergin', on: [], lines: [
      [N, 'Yirmi dakika sonra bu vapur Kadıköy’e yanaşacak ve kalası inen herkes bu gecenin hikâyesini kendi bildiği gibi anlatacak. Seninki dışında, çünkü sen kilitli bir odadasın.'],
      [N, 'Motor çalışıyor ve ayaklarının altında o derin, düzenli nabız atıyor. Mürettebat odasının lombozunda karanlık kayıyor, arada bir uzakta Haydarpaşa’nın sönük saat kulesi geçiyor.'],
      [N, 'Kapının altından gelen kâğıt avucunda: “Sen değilsin; biliyorum. Ama bunu kimseye kanıtlayamazsın.”'],
      [N, 'Kâğıdı yazan kişi senin kanıtlayamayacağından emin, ve bu emin olma hâli kendi başına bir şey söylüyor.'],
      [N, 'Kazağın kollarını ellerinin üstüne çekiyorsun. Yirmi dakika.', 'metin>=3'],
      [N, 'Bir kâğıt, bir defter, bir telefon ve bu gece hiç uyumamış bir kafa. Dedektif kiti bundan ibaret.', 'metin>=3'],
      [N, 'Omzundaki kazağı sırtına geçiriyorsun. Yirmi dakika.', 'metin<3'],
      [N, 'Bir kâğıt, bir defter, bir telefon ve bu gece hiç uyumamış bir kafa. Dedektif kiti bundan ibaret.', 'metin<3'],
      [N, 'Duvardaki fotoğraf artık karanlıkta bile seçiliyor: bir kaptan, kucağında bir kız çocuğu ve kızın elinde bir defter.', 'odayi_aradin'],
      [N, 'Bir babanın sözü, bir romanın ilk cümlesi.', 'odayi_aradin'],
      [N, 'Avucunu kapının öbür yanına koyduğun an aklında. Tahtanın sıcaklığı ve “Sen yapmadın. Biliyorum.”', 'metin_kapida'],
      [N, 'Aynı kelime, biliyorum. İki ayrı el, iki ayrı anlam.', 'metin_kapida'],
      [N, 'Telefonun ekranında gördüğün o gri satır, Planlandı: 23.31, gözünün önünden gitmiyor.', 'telefona_baktin'],
      [N, 'On dokuz dakika. Bir ölüyü on dokuz dakika daha yaşatmaya yetiyor.', 'telefona_baktin'],
      [N, 'Arama kaydındaki tek harf aklında: N, on biri yirmi iki.', 'aramalara_baktin'],
      [N, 'İki dakika on saniye. Kimin adı tek harfle kaydedilir? Çok yakın birinin.', 'aramalara_baktin'],
      [N, 'Ya da adını kimsenin görmesini istemediğin birinin.', 'aramalara_baktin'],
      [N, 'Telefona dokunmadın, ellerini kaldırdın.', 'teslim_ettin'],
      [N, 'Doğru olanı yaptın ve doğru olanı yapmak seni bu odaya kapatmaya yetti. Ahlakın ödülü bazen bir ranza.', 'teslim_ettin'],
      [N, 'Ece’nin yüzü gözünün önünde: “Sen de.” Sana verilen bir kâğıdı herkesin önünde okudun.', 'ece_suclandi'],
      [N, 'Biri sana bir yön gösterdi ve sen o yöne yürüdün. Bunu bir daha yapmayacaksın.', 'ece_suclandi']],
      next: 'v3mesaj' },

    c1m: { set: 'oda', mood: 'gece', on: ['metin'], lines: [
      [N, 'Metin. Yüzü yine is içinde ve kazağı sende kaldığı için tulumunun altında yalnızca ince bir atlet var.'],
      [N, 'Üşümüş, ama umursamıyor.'],
      ['metin', 'Kaptanın cebinden aldım. Uyuyordu. Yalan.'],
      ['metin', 'Uyumuyordu. Gözlerini kapattı, ceketini sandalyeye astı, cebini bana doğru çevirdi. Kırk yıllık kaptan.'],
      ['metin', 'Ne yaptığını biliyor.'],
      [N, 'Anahtarı avucuna bırakıyor ve parmakları avucunda gereğinden biraz daha uzun kalıyor.'],
      ['metin', 'Motoru ben çalıştırdım. Bu vapuru Kadıköy’e ben götürüyorum.'],
      ['metin', 'Seni de oraya kapalı bir kapının arkasında götürmem. Yakışmaz.'],
      [N, 'Metin kapının pervazına yaslanıyor. Atleti yağ lekesi içinde, kendisi farkında değil.'],
      [N, 'Bunu söyledikten sonra is altında bile belli olacak kadar kızarıyor. Başını kaşıyor ve saçına yağ bulaşıyor.', 'metinle_gittin'],
      [N, 'Gülüyorsun. Bu gece ilk kez.', 'metinle_gittin'],
      ['metin', 'Yirmi dakikan var. Belki on sekiz.'],
      ['metin', 'Dümende Kaptan, makinede ben. Sen... sen de ne yapıyorsan onu yap.'],
      [N, 'Kapıdan çıkmadan durup sana dönüyor.'],
      [N, 'Bir şey söyleyecek, söylemiyor. Bu gece bunu kaçıncı kez yaptığını saymayı bıraktın, ama her seferinde göğsünün ortasında aynı yer sıkışıyor.']],
      next: 'c1x' },

    c1k: { set: 'oda', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Kemal Usta, bir elinde anahtar, öbüründe tepsi. Tepside bir bardak çay ve iki kesme şeker.'],
      ['kemal', 'Kaptan yolladı. “Çocukcağız orada boğulmasın, bir çay götür” dedi. Anahtarı da verdi.'],
      ['kemal', 'Ben anahtarı kapıda unutacağım. Yaşlıyım, unuturum.'],
      [N, 'Tepsiyi masaya koyup bardağı üç parmaklı eliyle sana doğru itiyor.'],
      ['kemal', 'Tuz yok, merak etme. Senin çayına tuz atmam.', 'sorgu2_kemal'],
      ['kemal', 'Sen beni o listeye yazmışsın. Işıkçılar. Duydum.'],
      ['kemal', 'Kimse yazmamıştı. Ben de bunu unutmam.'],
      [N, 'Kemal Usta bardağın altındaki tabağı düzeltiyor. Tabak zaten düz.'],
      [N, 'Metin’in yerine Kemal Usta’nın gelmesi bir şey anlatıyor. Ne anlattığını şimdi düşünmüyorsun. Sonra düşüneceksin.', 'metin<3'],
      ['kemal', 'Yirmi dakika. Belki on sekiz.'],
      ['kemal', 'Ben çay ocağına dönüyorum. Bir şey sorarsan oradayım.'],
      [N, 'Kapıda duruyor: “Bir de o sobanın yanındaki hanım. Bütün gece bana teşekkür etti, her çayda. On yedi yılda bana en çok teşekkür eden yolcu. Bunu neden söylediğimi bilmiyorum.” Sonra gidiyor.']],
      next: 'c1x' },

    c1x: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Kapı açık, koridor boş. Koridorun sonunda yolcu salonunun ışığı ve içeride altı insan.'],
      [N, 'Birinin cebinde artık hiçbir şey yok, birinin defterinde ise her şey var.'],
      [N, 'Kaptan dümende. Kapının neden açık olduğunu biliyor ve bilmiyormuş gibi yapıyor. Bu oyunu bozmak da sürdürmek de senin elinde.']],
      ipucu: 'Açıkça çıkarsan Kaptan arkanda durur ama herkes seni görür. Sessizce çıkarsan kimse görmez; kimse de arka çıkmaz.',
      choices: [
        { t: 'Doğruca köşke çık, Kaptana teşekkür et: “Yirmi dakika istiyorum.”', to: 'c2', set: 'kaptana_gittin', guven: { metin: +1 } },
        { t: 'Kimseye görünmeden güverteye süzül.', to: 'c2', set: 'sessiz_ciktin' }] },

    // ---------- Son kontroller ----------
    c2: { set: 'vapur_guverte', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Köşkte Kaptan Hayri dümende, gözü ileride, Kadıköy’ün ışıklarında.', 'kaptana_gittin'],
      [N, 'Seni görünce dönmüyor, yalnızca başını bir kez sallıyor.', 'kaptana_gittin'],
      ['hayri', 'Yirmi dakika. Kapıyı ben açmadım.', 'kaptana_gittin'],
      ['hayri', 'Sen de buraya gelmedin. Cemal Bey’in çantası şu dolapta, onu da ben söylemedim.', 'kaptana_gittin'],
      [N, 'Güvertede rüzgâr dinmiş gibi, ama yalnızca soluklanıyor. Kimse seni görmüyor.', 'sessiz_ciktin'],
      [N, 'Köşkün camından Kaptanın sırtı görünüyor ve dümenin yanındaki açık bir dolapta deri bir çanta duruyor.', 'sessiz_ciktin'],
      [N, 'Kadıköy yaklaşıyor ve iskelenin ışıkları artık tek tek seçiliyor.'],
      [N, 'Mavi ışıklar dönüyor. Bir ambulansın arka kapıları açık, içerisi beyaz ve boş.'],
      [N, 'Defterindeki saatler, kafandaki yüzler ve avucunda bir kâğıt.'],
      [N, 'Kadıköy rıhtımında, kapanmış çay bahçelerinin önünde bir kaldırım süpürgecisi durmuş vapura bakıyor. Bu saatin son vapuru hiç bu kadar geç kalmamıştı.'],
      [N, 'Bir şeye daha bakmaya vaktin var. Hikâyenin bir köşesini daha aydınlatabilirsin.']],
      ipucu: 'Bir çanta, bir lavabo, bir kız. Biri bir romanı, biri bir yalanı, biri bir kokuyu saklıyor.',
      choices: [
        { t: 'Köşkteki dolabı aç: Cemal Ulubay’ın deri çantası.', to: 'c2a', set: 'canta', delil: ['ilk_cumle', 'sahne41'], adim: 'v3_kalas.son' },
        { t: 'Koridordaki lavaboya git, pencereyi kendin dene.', to: 'c2b', set: 'lavaboya_baktin', delil: 'lavabo', adim: 'v3_kalas.son' },
        { t: 'Ece’yi bul. Karanlıkta duyduğu kokuyu bir daha sor.', to: 'c2c', if: 'ece>=3', set: 'ece_konustun', delil: 'bergamot', guven: { ece: +1 } }] },

    c2a: { set: 'vapur_guverte', mood: 'gece', on: [], lines: [
      [N, 'Çanta ağır ve kilidi yok.'],
      [N, 'İçinde bir dizüstü bilgisayar, bir basın bülteni taslağı, bir avukat zarfı ve iple bağlanmış, sararmış, daktiloyla yazılmış bir tomar var.'],
      [N, 'Basın bülteni: “Ulubay Yapım gururla sunar: Son Vapur. Bir Cemal Ulubay hikâyesi.” Altında küçük harflerle: “Danışman: Nazlı Erk.” Danışman. Ne cömert bir unvan.'],
      [N, 'İpi çözüp daktilo tomarının ilk sayfasına bakıyorsun.'],
      [N, 'Başlık: “Son Vapur. Roman. Nazlı Erk. 2004.” Bir alt satırda: “Babama.”'],
      [N, 'Sayfayı çevirince ilk cümle çıkıyor. Daktilonun harfleri hafif yamuk, e harfi her seferinde biraz yukarıda.'],
      [N, '“Son vapur kimseyi beklemez; babam her akşam böyle derdi ve her akşam herkesi beklerdi.”'],
      [N, 'Bu cümleyi mürettebat odasının duvarında, bir fotoğrafın altında da okumuştun. Bu sefer kâğıdın kokusunu da duyuyorsun. Yirmi iki yıl.', 'odayi_aradin'],
      [N, 'Kaptan bu cümleyi köşkte, termosundan çay doldururken söylemişti. Rıza Kaptan’ın sözü. Şimdi bir romanın ilk satırında, mürekkebe dönüşmüş.', 'riza_sordun'],
      [N, 'Telefonunu çıkarıp isimsiz e-postayı açıyorsun: kelimesi kelimesine aynı başlangıç.'],
      [N, 'Noktalı virgüle kadar aynı. Romanın ilk yarım cümlesi seni bu vapura çağırmış.'],
      [N, 'Tomarın en altında başka bir şey var: Sahne 41’in temiz, kenar notsuz bir kopyası.'],
      [N, 'Yapımcı kapalı salonda yere yığılır, herkes onu ölü sanır, rüzgâr sayfaları alıyor.'],
      [N, 'Roman ve dizi, aynı kalemden. Biri yirmi iki yıl önce bir babaya, öbürü bu gece bir yapımcıya yazılmış.'],
      [N, 'Avukat zarfını açmıyorsun, ama üstünde Cemal’in o bağıran harfleri var: “VASİYET YENİ HALİ CUMA İMZA.”'],
      [N, 'Tomarı yeniden bağlayıp dolabı kapatıyorsun. Köşkün camında Kaptanın yansıması seni izliyor ama dönmüyor.', 'kaptana_gittin']],
      next: 'v3ara' },

    c2b: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Lavabo koridorun ortasında: dar, bembeyaz fayanslı, bir lavabo, bir ayna ve buzlu camlı küçük bir pencere.'],
      [N, 'Pencerenin kolunu tutup çekiyorsun ama kımıldamıyor. Bir daha, iki elle.'],
      [N, 'Yine kımıldamıyor. Kolun etrafında kat kat beyaz boya var, çerçeveyle pervaz birbirine kaynamış.'],
      [N, 'Kenarlarına tırnağınla bakıyorsun. Çatlak yok. Bu pencere bu gece açılmadı.'],
      [N, 'Yer kuru, pencerenin pervazı kuru.'],
      [N, 'Lavabonun içinde tek bir damla yağmur yok. Rüzgâr buraya yağmur doldurmamış.'],
      [N, 'Nazlı’nın anlattığı hikâye kulağında: pencere açıktı, kafamı uzattım, hava aldım.', 'lavabo_sordun'],
      [N, 'İyi bir sahneydi. Yalnızca bu pencerede çekilemezdi.', 'lavabo_sordun'],
      [N, 'Kemal Usta on biri otuzda kova doldurmaya geldiğinde burasının boş olduğunu söylemişti.', 'sorgu2_kemal'],
      [N, 'Lavabodan çıkarken kapıyı kapatıyorsun. Kemal Usta kızar.']],
      next: 'v3ara' },

    c2c: { set: 'vapur', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece koridorun ucunda, salonun arka kapısının yanında ayakta duruyor. Battaniye yok, kazağının kollarını ellerinin üstüne çekmiş.'],
      ['ece', 'Çıkardılar demek. İyi.'],
      ['ece', 'Ben de sana bir şey söyleyecektim. Bütün gece kafamda dönüyordu, şimdi buldum.'],
      [N, 'Ece kazağının kollarını yine ellerinin üstüne çekiyor. Sesini alçaltıyor.'],
      ['ece', 'O koku. Bergamot. Salonda, karanlıkta.'],
      ['ece', 'Ben onu biliyorum. Setlerde, makyaj odasında, prova masasında. Yirmi kişinin arasında bile hangisinin geldiğini anlardım.'],
      [N, 'Salonun içine, sobanın yanına bakmadan, sesini alçaltarak konuşuyor.'],
      ['ece', 'Nazlı Abla’nın parfümü. Yıllardır aynı. Ben bunu sana söyledim mi?'],
      ['ece', 'Söylemedim. Ben bunu kimseye söylemedim.'],
      [N, 'Koridorun ucundan bir kapı sesi. Ece susup bekliyor, kimse gelmiyor.'],
      [N, 'Sandalın içinde, brandanın altında anlattığı her şeyi hatırlıyorsun: masanın oradan gelen tık sesi.', 'ece_sakladin'],
      [N, 'Ağır bir şey ve koridora çıkan sakin adımlar.', 'ece_sakladin'],
      [N, 'Salonda sana ajanda sayfasını uzatan eli hatırlıyorsun. Aynı koku, kâğıdın kenarında bile.', 'ajanda_cepte'],
      ['ece', 'Ben gidip onun saçını kuruladım. Bütün gece battaniyemi o düzeltti. Bana abla gibi davrandı.'],
      [N, 'Ece battaniyesiz omzuna dokunuyor, battaniye hâlâ oradaymış gibi.'],
      ['ece', 'Şimdi düşünüyorum da, battaniyeyi her düzeltişinde bana bir şey söyledi. “Polise yalan söyleme.” “Küpeyi saklama.”'],
      ['ece', '“Gazeteciye güvenme.” Hep yardım ediyormuş gibi.'],
      [N, 'Gözleri doluyor ve silmiyor.']],
      next: 'v3ara' },

    c2d: { set: 'vapur_guverte', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Salona dönmeden önce köşkün merdiveninde bir an duruyorsun. Kaptan Hayri camın arkasında, iki eli dümende. Kapıyı aralayıp seni içeri çağırıyor.'],
      ['hayri', 'Kırk yıl önce bu dümeni ilk tuttuğumda Rıza Kaptan arkamda dururdu. Elini omzuma koyardı.'],
      ['hayri', '“Sıkma” derdi. “Dümen sıkılmaz. Vapur hisseder.”'],
      [N, 'Kaptan’ın parmakları dümenin tahtasında gevşiyor. Kırk yıl sonra hâlâ sıkıyormuş.'],
      [N, 'Rıza Kaptan’ın adını ona sen sormuştun. Şimdi kendisi açıyor, sanki bir kez açılan kapı artık kapanmıyor.', 'riza_sordun'],
      [N, 'Telsizi sorduğunda yalanını itiraf etmişti. Şimdi o yalandan çok daha eski bir şeyi itiraf eder gibi konuşuyor.', 'telsiz_yalan'],
      ['hayri', 'O gece ben de buradaydım. Yanında. Kalbinin tuttuğunu gördüm.'],
      ['hayri', '“Bırakın beni” dedi, “yanaştırayım, sonra.” Yanaştırdı. Sonra oturdu.'],
      [N, 'Kaptan dümeni bir parmak çeviriyor. Vapur hissediyor, yönünü düzeltiyor.'],
      ['hayri', 'İskelede kızı bekliyordu. Elinde bir defter.'],
      [N, 'Kaptan bir an susuyor. Kadıköy’ün ışıkları köşkün camında büyüyor. Dümeni biraz sola kırıyor ve vapur hissediyor.'],
      ['hayri', 'Yirmi yıldır o kız her perşembe bu vapura biniyor. Ben yirmi yıldır ona bakmıyorum. Çünkü bakarsam o geceyi görürüm.'],
      ['hayri', 'Bu gece de bakmadım. Bakmalıydım belki.'],
      [N, 'Bunu sana neden söylüyor? Bir tanıklık mı, bir uyarı mı, bir itiraf mı?'],
      [N, 'Kaptan cevap vermeden sis düdüğünün ipine uzanıyor.'],
      [N, 'Vapur uzun, kalın bir düdük çalıp Kadıköy’e geldiğini haber veriyor.'],
      [N, 'Fikret uyanıp kanatlarını açıyor. Yirmi dakikan artık on beş.']],
      next: 'c3' },

    c3: { set: 'vapur', mood: 'gergin', on: ['sevim', 'bora', 'nazli', 'ece', 'kemal'], lines: [
      [N, 'Yolcu salonunun kapısından girince herkes bir anda başını kaldırıyor: Sevim’in kalkan kaşları.'],
      [N, 'Nazlı başını kaldırmıyor, yazıyor. Kalemi sayfanın sonuna geliyor, bir an duruyor ve minicik bir işaret koyuyor.'],
      [N, 'Sonra başını kaldırıp sana gülümsüyor. Seni bekliyormuş gibi.'],
      ['bora', 'Kim açtı bu kapıyı? Kaptan! Kaptan!'],
      ['kemal', 'Ben açtım. Çay götürdüm.', 'metin<3'],
      ['kemal', 'Kapıyı da unuttum. Yaşlıyım.', 'metin<3'],
      [N, 'Kimse Kaptana koşmuyor. Kadıköy’e on beş dakika var ve herkes artık yalnızca o on beş dakikanın geçmesini bekliyor.'],
      [N, 'Fehime Teyze filesini kucağına alıp mandalinaları sayıyor. Biri eksik.'],
      [N, 'Gözleri önce sıraların altında, sonra Kaptanın cebinde dolaşıyor. Bir şey demiyor, ama unutmayacağı belli. Bu gece en titiz envanter onunki.'],
      [N, 'Sobanın yanında Ece sana bakıyor, bir şey diyecek gibi.', 'ece>=3'],
      [N, 'Demiyor, ama başını çok hafifçe sallıyor: devam et.', 'ece>=3'],
      [N, 'Sobanın yanında Ece sana bakmıyor. Bütün gücüyle bakmıyor.', 'ece<3'],
      [N, 'Kiminle konuşacaksın? Bu sefer sorgu değil, bir şeyi doğrulamak için.']],
      ipucu: 'Bir kadın yazıyı tanır, bir kadın yazıyı yazar, bir adam bir kapıyı hatırlar. Hangisini dinlediğin, son dakikada elinde ne olacağını belirler.',
      choices: [
        { t: 'Sevim Hanım’a: “Cemal Bey size nasıl yazardı? Bir kere daha göster.”', to: 'c3a', set: 'sevim_sordun', delil: 'noktali_virgul', adim: 'v3_kalas.soru' },
        { t: 'Nazlı’ya: “Polis ifade isteyecek. Gördüklerini şimdi yaz, ben de okuyayım.”', to: 'c3b', set: 'nazli_yazdi', guven: { nazli: -1 } },
        { t: 'Bora’ya: “Babanın kapısını çaldığın saati bir daha söyle.”', to: 'c3c', set: 'bora_sordun', delil: 'bora_kapi', adim: 'v3_kalas.soru' }] },

    c3a: { set: 'vapur', on: ['sevim'], lines: [
      [N, 'Sevim Ulubay sana uzun uzun bakıyor, sonra çantasını açıp telefonu çıkarıyor. Bu sefer itiraz etmiyor.'],
      [N, 'Mesaj geçmişini yukarı kaydırıyor. Otuz iki yıllık bir evliliğin son birkaç yılı, hepsi büyük harf.'],
      [N, '“GELMİYORUM.” “BORA’YA SÖYLE PARA YOK.” “YEMEK YOK MU BU EVDE.”'],
      [N, 'Tek bir nokta yok, tek bir virgül yok.'],
      ['sevim', 'Yirmi yıl önce ona bir virgül koymasını söyledim. Bir kere. Bir daha hiç koymadı.'],
      ['sevim', 'Benim söylediğim için. Bu adam inadından ölürdü. Ölmeden önce noktalı virgül koymaz.'],
      [N, 'En alta iniyor: on biri elli, küçük harfler.'],
      [N, 'Nokta, nokta, ve “kilitledim” kelimesinin yanında o minicik, kıvrık işaret.'],
      ['sevim', 'Bunu Cemal yazmadı. Biliyordum.'],
      ['sevim', 'Bütün gece biliyordum. Ama bilmek istemedim, çünkü o zaman bu salonda biri yazdı demek.'],
      [N, 'Telefonu çantasına koyuyor ve bu sefer çantayı kapatmıyor.'],
      [N, 'Sonra alçak sesle, sana değil, kendine söylüyor: “Kim yazardı böyle? Kim bu kadar düzgün yazar?” Gözü bir an sobanın yanına kayıyor ve hemen geri çekiliyor.']],
      next: 'c3d' },

    c3b: { set: 'vapur', on: ['nazli'], lines: [
      [N, 'Nazlı bir an sana bakıp defterinin arkasından bir sayfa koparıyor ve kalemini açıyor.'],
      ['nazli', 'İyi fikir. Taze yazılan ifade, sonradan yazılandan daha doğrudur.'],
      ['nazli', 'Ben de gördüklerimi yazarım. Sen de oku.'],
      [N, 'Küçük, dik, düzenli harfler. Her cümlenin sonunda kalem kâğıttan kalkıyor, bir an bekliyor, sonra işaretini koyuyor.'],
      [N, 'Sayfayı sana uzatıyor: “Saat on biri yirmi sekizde lavaboya gittim; midem bulanıyordu. Döndüm, oturdum; Cemal’den mesaj geldi.” Noktalı virgül.'],
      [N, 'Bir tane daha. Üç cümlede iki noktalı virgül. Kendi ifadesini kendi imzasıyla yazıyor ve haberi yok.'],
      [N, 'Kâğıdı alırken parmakların onunkine değiyor. Serin ve kuru. Bir an, yalnızca bir an, ikiniz de aynı şeye bakıyorsunuz: sayfadaki o minicik işaretlere.'],
      ['nazli', 'Türkçe öğretmenim derdi ki, noktalı virgül cümleyi bitirmeden durdurur. Ne güzel bir şey, değil mi? Bitirmeden durdurmak.'],
      [N, 'Kâğıdı katlayıp cebine, kapının altından gelen notun yanına koyuyorsun.'],
      [N, 'İki kâğıt, aynı el, aynı işaret. Biri bir ifade, öbürü bir meydan okuma.'],
      [N, 'Nazlı bunu görüyor, defterini kapatıyor, kalemini kapatıyor.'],
      [N, 'Tık. Bu sesi bu gece daha önce de duydun, mürettebat odasının kapısının dışında.'],
      [N, 'Gülümsüyor ve bu sefer gözleri de gülümsüyor. Bir şeyi anladığını anladığı için.']],
      next: 'c3d' },

    c3c: { set: 'vapur', on: ['bora'], lines: [
      [N, 'Bora sana bakıyor. Matarası yok artık, boş elleri dizlerinin üstünde.'],
      ['bora', 'On biri kırk. Kesin. Saatime baktım, çünkü babam “on ikiye kadar kimse” dedi ve ben ona on iki olmadan gidip “bak, kuralını bozdum” demek istedim.'],
      ['bora', 'Çocukça. Biliyorum.'],
      ['bora', 'Çaldım. Bağırdım. Ses yok.'],
      [N, 'Bora boş ellerini dizlerinin üstünde açıp kapatıyor.'],
      ['bora', 'Güverteye çıktım. Sürgülü kapının perdesi çekili, ışık yanıyor. Ses yok.'],
      ['bora', 'Telefon da çalmıyor, mesaj sesi de gelmiyor.'],
      [N, 'Annesine bakıyor. Sevim ona bakmıyor ama çantasının sapını sıkıyor.'],
      ['bora', 'Sonra on ellide annemin telefonuna mesaj geliyor. Kapıyı kilitledim. Ben de sevindim, biliyor musun?'],
      ['bora', 'Sağ demek, dedim. Beni duymazdan gelmiş, ama sağ.'],
      [N, 'On biri kırkta kapısı çalınan, adı bağırılan ve cevap vermeyen bir adam, on dakika sonra noktalı virgüllü bir mesaj yazıyor. İki şeyden biri yanlış.'],
      [N, 'Mesajın noktalı virgülle yazıldığını Bora bilmiyor, sen biliyorsun. Bilmek seni ondan bir adım öne, bir adım daha yalnız bir yere koyuyor.', 'delil_noktali_virgul'],
      ['bora', 'Şimdi soruyorum: ben o kapıyı açsaydım? Kırsaydım? Belki hâlâ...'],
      [N, 'Cevap vermiyorsun, ama cevabı biliyorsun: o kapının ardında on biri kırkta çoktan kimse kalmamıştı. Bunu ona şimdi söylemiyorsun.']],
      next: 'c3d' },

    // ---------- Fehime Teyze’nin filesi ----------
    c3d: { set: 'vapur', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Konuşma bittiğinde Kadıköy’e on dakika kalmış ve tam o sırada salonun öbür ucundan, bir kese kâğıdı kadar hışırtılı bir ses seni çağırıyor: “Bak hele, buraya gel.”'],
      [N, 'Sesin sahibi Fehime Teyze. Filesini kucağına almış, mandalinaları bir kuyumcu titizliğiyle yeniden sayıyor ve her birini sayarken dudakları sessizce kıpırdıyor.'],
      [N, 'On bir. Bir daha sayıyor ve yine on bir çıkıyor. Yüzünde, akşam on iki olduklarına bütün vapurun önünde yemin edecek birinin kararlılığı var.'],
      [N, '“Bir tanesi yok” diyor, sesini hiç alçaltmadan, sanki bu salonda bir adam değil de bir mandalina ölmüş gibi. “Ben bu fileyi Eminönü’nde saydım, bağladım. Biri bir tane almış.”'],
      [N, 'Kemal Usta tezgâhın arkasından başını kaldırıp sana bir bakış atıyor. O bakışın Türkçesi şu: bu gece her şeyi soruşturdun, bir bunu soruşturmadın.'],
      ['kemal', 'Teyzenin mandalinası benim bardaklarımdan daha önemli. Bunu ilk seferde öğrendim, üç yıl önce, bir mandalina kabuğunu çöpe attığım gün.'],
      [N, 'Fehime Teyze’nin gözleri bir an köşke çıkan merdivene kayıyor, sonra sana dönüyor. Bütün gece uyuduğunu söyleyen biri için bu gözler fazla uyanık.'],
      [N, 'Merdivenin başında köşkün kapısı aralık. İçeride Kaptanın lacivert ceketi sandalyeye asılı, cebi hafifçe şişkin. Fehime Teyze oraya bir daha bakmıyor, ama bakmamak için kendini zorladığı belli.'],
      [N, 'Yetmişini geçmiş, mandalina kokan, ve bu salonda saatleri senden başka sayan tek kişi o olabilir.'],
      [N, 'Bütün gece sobanın en yakınındaki sırada oturdu, bütün gece başını filesine yasladı ve bütün gece, her çayda, Kemal Usta’ya teşekkür etti. Uyuyan biri çaya teşekkür etmez. En azından bu kadar düzenli etmez.'],
      [N, 'Fehime Teyze fileyi dizine koyup ellerini üstüne kavuşturuyor. Bir mandalina için değil, bir prensip için bekliyor. Eminönü’nde saydığı şey Kadıköy’de eksik çıkmamalı, dünya bu kadar düzensiz olamaz.']],
      ipucu: 'Yaşlı bir kadının filesi küçük bir dert gibi görünür. Ona ne kadar yer açtığın, kalası inerken sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Sıraların altına eğil, mandalinayı ara.', to: 'c4', set: 'mandalina_aradin' },
        { t: '“Teyze, siz bu gece bir şey gördünüz mü?”', to: 'c4', set: 'fehime_sordun3' }] },

    // ---------- Nazlı’nın daveti ----------
    c4: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'metin'], lines: [
      [N, 'Yarım dakikayı sıraların altında, dizlerinin üstünde geçiriyorsun. Bulduğun tek şey eski bir vapur jetonu, bir şeker kâğıdı ve itibarının kırıntıları. Fehime Teyze yine de başını onaylar gibi sallıyor, çünkü bu filede aramak bulmaktan daha çok sayılıyor.', 'mandalina_aradin'],
      [N, '“Uyuyordum, evladım” diyor Fehime Teyze ve bunu söylerken gözünü bir kez bile kırpmıyor. Bu kadar uyanık bir uyku hiç görmemiştin. O da bunu biliyor, ve filesinin ipini bir düğüm daha sıkıyor.', 'fehime_sordun3'],
      [N, 'Nazlı paltosunu omzuna alıp kalkıyor ve arka kapıya yürürken yanından geçiyor. Durmuyor, yalnızca sesini alçaltıyor.'],
      ['nazli', 'Güverteye çık benimle. Beş dakika. Kadıköy’ü görmek istiyorum.'],
      ['nazli', 'Babam bu iskeleye yüz bin kere yanaştı. Bir kere de ben yanaşırken göreyim.'],
      [N, 'Sesi alçak, davetkâr ve biraz yorgun. Bir arkadaşın sesi.'],
      [N, 'Kapıyı açıp çıkıyor ve arkasından soğuk bir rüzgârla birlikte tanıdık, keskin bir koku içeri giriyor.'],
      [N, 'Salonun öbür ucunda, makine dairesinin kapısının önünde Metin duruyor. Konuşmayı duymuş.', 'metin>=3'],
      [N, 'Kaşları çatık, başını iki yana sallıyor: gitme.', 'metin>=3'],
      [N, 'Kemal Usta tezgâhın arkasından sana bakıp bezini omzuna atıyor ve hiçbir şey demiyor.', 'metin<3'],
      [N, 'Deniz siyah ve buz gibi. Ve bir kadın seni oraya, beş dakikalığına çağırıyor.']],
      sure: 8,
      ipucu: 'Bazı itiraflar yalnızca karanlıkta yapılır. Bazı karanlıklar ise yalnızca bir kişiyi geri getirir.',
      choices: [
        { t: 'Peşinden güverteye çık.', to: 'c4a', set: 'nazliyla_ciktin', guven: { nazli: +1 } },
        { t: 'Gitme. Metin’in yanına, makine dairesinin kapısına yürü.', to: 'c4b', set: 'reddettin', varsayilan: true, guven: { metin: +1 } }] },

    c4a: { set: 'vapur_guverte', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'Güvertede Nazlı korkuluğun önünde, sırtı sana dönük duruyor.'],
      [N, 'Kadıköy’ün ışıkları yüzüne vuruyor. Saçları yine ıslanıyor ama umursamıyor.'],
      ['nazli', 'Babam o gece bu korkuluğa tutunarak köşke çıktı. Kalbi tutuyordu, biliyordu. Dümene geçti.'],
      ['nazli', 'Vapuru yanaştırdı. Yolcular indi. Hiçbiri bilmedi.'],
      ['nazli', 'Sonra oturdu.'],
      [N, 'Nazlı korkuluğu bırakıyor, avuçlarını paltosuna siliyor. Korkuluk buz gibi.'],
      ['nazli', 'Ben yirmi beş yaşındaydım. İskelede bekliyordum. Her perşembe beklerdim.'],
      ['nazli', 'O gece de bekledim. Kalası en son o inecekti. İnmedi.'],
      [N, 'Sana dönüyor. Yüzü sakin, çok sakin.'],
      ['nazli', 'Bu hikâyeyi bir kere yazdım. Bir kere yazılır böyle bir hikâye. Biri onu alıp kendi adını koyarsa, sen ne yaparsın?'],
      ['nazli', 'Gazetecisin. Söyle. Hikâyesi çalınan biri ne yapar?'],
      [N, 'Bir adım yaklaşıyor ve korkuluk senin arkanda kalıyor. Vapur bir dalgaya binince ikiniz de sendeliyorsunuz.'],
      [N, 'Elinin sırtına değdiğini hissediyorsun. Destek mi, itiş mi, ayırt edemiyorsun.'],
      [N, 'Tam o sırada arkandan bir ses geliyor: “Burada mısın?” Metin.', 'metin>=3'],
      [N, 'Elinde fener. Işık ikinizin yüzüne vuruyor.', 'metin>=3'],
      [N, 'Tam o sırada köşkün ışıldağı dönüp ikinizi buluyor ve Kaptan camın arkasından bakıyor. Korkuluğun tepesinde Fikret çığlık atıp kanatlarını açıyor. Martıdan beklenmeyecek bir zamanlama.', 'metin<3'],
      [N, 'Nazlı elini çekiyor, gülümsüyor ve paltosunun yakasını kaldırıyor.'],
      ['nazli', 'Kadıköy. Bak.'],
      ['nazli', 'Babamın iskelesi. Hadi içeri girelim; üşüdün.'],
      [N, 'Önden yürüyor. Sen korkuluğa tutunuyorsun ve ellerin buz gibi.'],
      [N, 'Ne olduğunu bilmiyorsun. Olmayan şeyin ne olabileceğini ise çok iyi biliyorsun.'],
      [N, 'Metin fenerin ışığını Nazlı’nın sırtından ayırmadan yanına geliyor ve elini korkuluktan çözüyor.', 'metin>=3'],
      [N, '“Bir daha” diyor, sesi çatlak, “bir daha tek başına çıkma.”', 'metin>=3']],
      next: 'v3bora' },

    c4b: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Makine dairesinin kapısında Metin merdivenin ilk basamağında duruyor.'],
      [N, 'Sen eşiktesin ve aşağıdan sıcak, yağlı bir hava yükseliyor.'],
      ['metin', 'Gitmedin. İyi.'],
      ['metin', 'Ben de seni oraya göndermeyecektim zaten. Ama sen dinleyecek miydin, emin değildim.'],
      [N, 'Elini uzatıyor ve bu sefer gresine bakmıyor.'],
      [N, 'Bu sefer vazgeçmiyor. Parmaklarının ucuyla saçından bir tutamı kulağının arkasına itiyor.'],
      ['metin', 'Bir şey söyleyeceğim, sonra makineye döneceğim, sonra bu gece hiç olmamış gibi yapabilirsin. Kadıköy’de, iskelenin karşısında bir çay bahçesi var.'],
      ['metin', 'Sabah altıda açar. Ben her sabah oradayım.'],
      [N, 'Metin merdivenin demirine bakıyor, sana bakmamak için. Kulakları kızarıyor.'],
      ['metin', 'Bu iş bitince... yani bitince... bir çay. Üç şeker değil.'],
      ['metin', 'İki. Biliyorum.'],
      [N, 'Sen cevap vermeden makine dairesinden bir ıslık yükseliyor. Bir boru. Metin “Of” deyip merdivenden iniyor, yarı yolda durup sana bakıyor.'],
      ['metin', 'Bitir şu işi. Ben vapuru yanaştırıyorum. Sen gerisini.'],
      [N, 'Kapıyı kapatıyor. Sen yanaklarının neden ısındığını düşünmemeye çalışarak salonun arka kapısından güverteye bakıyorsun.'],
      [N, 'Nazlı korkulukta, tek başına Kadıköy’e bakıyor. Senin gelmediğini fark etmiş, ama dönmüyor.']],
      next: 'v3bora' },

    // ---------- Yanaşmadan önce: Ece ----------
    c4c: { set: 'vapur', mood: 'gece', on: ['ece'], lines: [
      [N, 'Salona dönüyorsun. Vapur iskeleye son dönüşünü yaparken herkes ayağa kalkmış ama kimse nereye gideceğini bilmiyor. Müziği birden kesilmiş bir düğün salonu gibi.'],
      [N, 'Ece arka kapının yanında, kazağının kollarını yine ellerinin üstüne çekmiş. Yanından geçerken kolundan tutuyor. Parmakları buz gibi.'],
      ['ece', 'Kalas iner inmez beni soracaklar, değil mi? Kaçan kız. Sandala saklanan kız.'],
      ['ece', 'Haber sitelerini bilirim, ben de oradan geldim. Sabaha başlık hazır: genç oyuncu cinayet gecesi kayboldu.'],
      [N, 'Sesi titremiyor, ama cümlelerinin arasında nefes alıyor. Sette repliği unutmamak için alınan o küçük, hesaplı nefes.'],
      [N, 'Brandanın altında seni gördüğü andaki yüzü hâlâ aklında. Korkunun bir oyuncuya bile rol yaptıramadığı o yüz.', 'ece_sakladin'],
      [N, 'Onu Kaptana teslim ettiğin anı da hatırlıyor. Bunu sana söylemiyor. Söylemesine gerek yok, kolundaki parmaklar biraz gevşiyor.', 'ece_teslim'],
      ['ece', 'Polise ne diyeyim? Sen gazetecisin, hikâye nasıl anlatılır bilirsin.'],
      ['ece', 'Platform beni kovar. Annem televizyonda görür. Bir de beni zaten sevmeyen o yorumcular var; onlar bayram eder.'],
      [N, 'Sayarken parmaklarını büküyor: platform, anne, yorumcular. Bir cinayet gecesinin sonunda bir insanın korkuları bile bir kast listesi gibi sıralanıyor.'],
      [N, 'Listede olmayan tek bir şey var, ve en çok o: bu salonda, sobanın yanında, battaniyesini bütün gece düzelten biri. Ece onun adını söylemiyor. Söylememek için dilini ısırdığını görüyorsun.'],
      [N, 'Lombozun dışında Kadıköy’ün ışıkları büyüyor. Ece’nin gözü kapıda, kapının dışındaki mavi ışıklarda. Bir oyuncunun en çok korktuğu şey seyircidir, ve iskelede çok seyirci var.']],
      ipucu: 'Korkmuş biri ya cesaret ister ya da sığınak. Ona hangisini verdiğin, kalasta nasıl yürüyeceğini değiştirir.',
      choices: [
        { t: '“Doğruyu anlat: korktun, saklandın. Korkmak suç değil.”', to: 'c5', set: 'ece_cesaret', guven: { ece: +1 } },
        { t: '“Yalnızca sorulana cevap ver, fazlasını değil.”', to: 'c5', set: 'ece_az_konus' }] },

    // ---------- Kadıköy iskelesi ----------
    c5: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'hayri'], lines: [
      [N, 'Ece başını kaldırıp derin bir nefes alıyor ve kazağının kollarını bileklerine kadar sıyırıyor. Sahneye çıkmadan önce hep bunu yapıyor olmalı.', 'ece_cesaret'],
      [N, 'Ece başını sallıyor ve dudaklarını birbirine bastırıyor. Bu gece kimseye fazladan tek kelime vermeyecek. Sana bile.', 'ece_az_konus'],
      [N, 'Kadıköy iskelesinde vapur yan yana geliyor ve lastik usturmaçalar iskeleye sürtünüp gıcırdıyor.'],
      [N, 'Metin halatı atıyor, iskeledeki görevli babaya sarıyor ve kalas iniyor.'],
      [N, 'Kalasın başında, mavi ışıkların önünde kısa saçlı, uzun paltolu bir kadın duruyor. Şapkasının siperliğinden yağmur damlıyor. Elinde şemsiye yok, olmasına da gerek görmemiş.'],
      [N, 'Arkasında iki üniformalı polis ve beyaz tulumlu bir olay yeri görevlisi var. Kadın onları elinin tek hareketiyle kalasın başında durduruyor ve önce kendisi biniyor.'],
      ['komiser', 'Komiser Feride Aksoy. Kaptan Hayri siz misiniz?'],
      ['komiser', 'Telefonda bir ceset, bir kayıp yolcu, bir de bir gazeteci dediniz. Ceset nerede, yolcu bulundu mu, gazeteci kim?'],
      ['hayri', 'Ceset Birinci Mevki’de, kilitli. Yolcu bulundu. Gazeteci...'],
      [N, 'Kaptan sana bakıyor ve Komiser onun bakışını takip ediyor. Gözleri seni buluyor. Tepeden tırnağa değil, yüzünden ellerine, ellerinden yüzüne.'],
      ['komiser', 'Telefon cebinden çıkan sizsiniz. Kaptan hattı düşmeden söyledi. Kapıyı kim açtı size?'],
      [N, 'Herkes kalasın başına yığılmış: Sevim, Bora, Ece, Kemal Usta, filesiyle Fehime Teyze ve en arkada, paltosunun yakası kalkık, Nazlı.'],
      [N, 'Kimse inmiyor. Komiser kimsenin inmesine izin vermiyor.'],
      [N, 'Fehime Teyze yine de kalasa doğru bir adım atıyor: “Kızım, benim torunum bekliyor.” Komiser önce ona, sonra filesine bakıyor.'],
      [N, '“Teyzeciğim, bir mandalina verirseniz sizi ilk ben indiririm.” Fehime Teyze uzun uzun düşünüyor, ve vermiyor. Rüşvet bu filede geçmez.']],
      ipucu: 'Komiserin önce telefonu mu, herkesi mi, yoksa seni mi dinleyeceğini sen seçeceksin. Her seçim, son dakikada elinde başka bir kanıt bırakır.',
      choices: [
        { t: 'Komisere yaklaş, alçak sesle: “Telefondaki 23.50 mesajının ayrıntısına bakın.”', to: 'c5a', set: 'komisere_gittin', delil: 'zamanli' },
        { t: '“Herkes büfeye girsin. Kimin yaptığını söyleyeceğim.”', to: 'c5b', set: 'sahne_senin', guven: { metin: +1 } },
        { t: 'Bileklerini uzat: “Beni alın. Ama önce on dakika beni dinleyin.”', to: 'c5b', set: 'teslim_oldun', guven: { nazli: +1 } }] },

    c5a: { set: 'vapur_guverte', mood: 'gergin', on: ['komiser', 'hayri'], lines: [
      [N, 'Komiser kaşını kaldırıyor. Kaptan göğüs cebinden mendile sarılı telefonu çıkarıp uzatıyor. Komiser eldiven takıp mendili açıyor ve ekrana dokunuyor.'],
      [N, 'Mesajlar, Sevim, on biri elli.'],
      [N, 'Parmağını basılı tutuyor: Ayrıntılar.'],
      [N, 'Yüzünde hiçbir şey değişmiyor. Yalnızca dudakları çok hafifçe kıpırdıyor, okuyor. Sonra ekranı sana çeviriyor.'],
      [N, 'Gönderildi: 23.50. Planlandı: 23.31.'],
      ['komiser', 'Zamanlanmış. On dokuz dakika önceden. Bunu biliyor muydunuz, yoksa şimdi mi tahmin ettiniz?'],
      [N, 'Bunu zaten görmüştün. Telefon montundan çıktığında, o birkaç saniyede.', 'telefona_baktin'],
      [N, 'Bunu söylüyorsun. Komiser bunu da not ediyor, ama hangi yöne not ettiğini bilmiyorsun.', 'telefona_baktin'],
      [N, 'Tahmin ettiğini söylüyorsun: karıştırılmamış bir çaydan, cevap verilmeyen bir kapıdan ve bir noktalama işaretinden.', '!telefona_baktin'],
      ['komiser', 'Peki. Büfeye. Herkes.'],
      ['komiser', 'On dakikanız var. Sonra benim sıram.']],
      next: 'c5b' },

    c5b: { set: 'oda', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser önce cesedi görmek istiyor. Kaptan kendi anahtarıyla Birinci Mevki’nin kapısını açıyor ve Komiser seni de içeri alıyor.'],
      [N, '“Siz de gelin” diyor, “gördüğünüz şeyi bir de burada anlatın.”'],
      [N, 'Bileklerini uzattığın an Komiser kelepçeyi takmadı. Yalnızca baktı.', 'teslim_oldun'],
      [N, '“On dakika” dedi, “kelepçe bekleyebilir, ben bekleyemem.”', 'teslim_oldun'],
      [N, 'Oda gece yarısındaki gibi. Kalorifer hâlâ sonuna kadar açık, kadife koltuklar, maun lambriler, yeşil abajur.'],
      [N, 'Cemal Ulubay halının üstünde, aynı yerde yatıyor. Bronz vapur başının yanında.'],
      [N, 'Komiser çömelip cesede dokunmadan bakıyor, sonra ödüle.'],
      ['komiser', 'Saatleri söyleyin. Sırayla.'],
      ['komiser', 'Gördüğünüz, duyduğunuz. Duyduğunuz şeyi gördüğünüz gibi anlatmayın; ayırın.'],
      [N, 'Anlatıyorsun: on biri on beş, kapı içeriden kilitlenir. On biri yirmi iki, çay.'],
      [N, 'On biri elli, mesaj. Gece yarısını beş geçe, Kemal Usta.'],
      [N, 'On biri yirmi dörtte kapının ardından sesini duyduğunu söylüyorsun. Birini bekliyordu.', 'kapiyi_caldin'],
      [N, '“Nazlı’ya söyle” demişti. Komiser bunu yazıp altını çiziyor.', 'kapiyi_caldin'],
      [N, 'Masadaki sayfaları gösteriyorsun: Sahne 41.', 'sayfalara_baktin'],
      [N, 'İki el yazısı. Biri bağırıyor, biri susuyor. Komiser sayfaya eğilip uzun uzun bakıyor.', 'sayfalara_baktin'],
      [N, 'Dokunulmamış çayı gösteriyorsun: şekerler tabakta, kaşık kuru.', 'caya_baktin'],
      [N, 'Komiser bardağa eğilip zarı görüyor. Bir şey demiyor, yalnızca not alıyor.', 'caya_baktin'],
      [N, 'Halıdaki topuk izlerini gösteriyorsun. Artık kurumuşlar ama seçiliyorlar. Komiser önce onlara, sonra sana bakıyor.', 'kapiya_baktin'],
      [N, '“Bunlar bir şey anlatıyor” diyor, “ama ne anlattıklarından emin misiniz?”', 'kapiya_baktin'],
      ['komiser', 'Anladım. Bir şey daha.'],
      ['komiser', 'Neden bu vapurdaydınız? Gecenin bu saatinde, bu havada.'],
      [N, 'İsimsiz e-postayı gösteriyorsun ve Komiser okuyor.'],
      [N, 'Kaşları bir milim kalkıyor. Telefonu geri veriyor, ama gözünü ekrandan ayırmadan.'],
      ['komiser', 'İsimsiz bir davet, bir yapımcının kapısı, bir de sizin cebinizden çıkan bir telefon. Ya çok şanssızsınız ya da biri sizi çok iyi tanıyor.'],
      [N, 'Bunu söylerken yüzü hiç oynamıyor, ama kalemini bir an düşünür gibi dudaklarına dayıyor. Sonra ödülün kaidesindeki levhayı okuyor.'],
      [N, 'Komiser defterini kapatacakken duruyor ve kaleminin ucuyla önce koridoru, sonra mürettebat odasının yönünü, en son seni gösteriyor.'],
      ['komiser', 'Bir şey daha. Kalasta bir soru sordum, cevap vermediniz. Sizi kilitledikleri kapıyı kim açtı?'],
      [N, 'Kaptan Hayri kapının eşiğinde duruyor. Kasketinin siperliği gözlerini örtüyor ve hiç kımıldamıyor, ama kulağının sende olduğunu sırtından bile görebiliyorsun.'],
      [N, 'Metin’in parmaklarının avucunda bıraktığı gres hâlâ orada, kuruyup bir harita gibi çatlamış.', 'metin>=3'],
      [N, 'Metin’i söylersen bir makinist kaptanın cebine el atmış olur. Kaptanı söylersen bir kaptan kendi kuralını çiğnemiş olur. Bu gece her doğru birinin cebinden çıkıyor.', 'metin>=3'],
      [N, 'Kemal Usta’nın getirdiği çayın tadı hâlâ damağında. Tuzsuz, iki şekerli ve borçlu.', 'metin<3'],
      [N, 'Kemal Usta anahtarı kapıda unutacağını söylemişti. Yaşlıyım, unuturum. Bu kadar iyi unutan birini polis defterine yazdırmak, bu gecenin en kötü teşekkürü olur.', 'metin<3'],
      [N, 'Doğruyu söylersen kırk yıllık bir kaptanın adı bir polis defterine girer. Yalan söylersen seninki, bir kez daha. Komiserin kalemi ikisini de aynı sabırla bekliyor.'],
      [N, 'Kaptan bir kere, hiç bakmadan, sana yirmi dakika verdi. Şimdi o yirmi dakikanın faturası masada ve kimin ödeyeceğine sen karar vereceksin.']],
      ipucu: 'Bir kapıyı kimin açtığı küçük bir ayrıntı gibi durur. Kimi koruduğun ise bu gecenin en büyük ayrıntısı olabilir.',
      choices: [
        { t: '“Kimse açmadı. Kilit eskiydi, ben zorladım.”', to: 'c5e', set: 'kapiyi_ustlendin', guven: { metin: +1 } },
        { t: '“Kaptan açtırdı. Yirmi dakika verdi; ben istedim.”', to: 'c5e', set: 'kapiyi_soyledin' }] },

    // ---------- Büfe: on dakika ----------
    c5e: { set: 'vapur', mood: 'gergin', on: ['komiser', 'nazli', 'sevim', 'bora', 'ece', 'kemal', 'metin'], lines: [
      [N, 'Komiser eğilip kilide bakıyor: pirinç, yağlanmış ve senin zorlayamayacağın kadar sağlam. “Kilit eski, siz gençsiniz” diyor, “ve ikiniz de yalan söylemeyi beceremiyorsunuz.” Yine de defterine tek kelime yazmıyor.', 'kapiyi_ustlendin'],
      [N, 'Kaptan Hayri köşke dönerken yanından geçiyor ve bir an elini omzuna koyuyor, tıpkı Rıza Kaptan’ın bir zamanlar onun omzuna koyduğu gibi. Ağırlığı bir teşekkürden fazla.', 'kapiyi_ustlendin'],
      [N, 'Kaptan Hayri kasketini çıkarıp Komisere dönüyor: “Doğru. Ben açtırdım. Yazın.” Komiser yazıyor. Kırk yıllık bir kaptanın adı, bir defterin kenarına, küçük harflerle.', 'kapiyi_soyledin'],
      [N, 'Kaptan sana bakmıyor, ama yanından geçerken başını bir kez sallıyor. Doğru söyleyene kızamayan, ama doğrunun bedelini herkesten iyi bilen bir adamın selamı.', 'kapiyi_soyledin'],
      [N, 'Büfe, yani yolcu salonunun çay ocağına bakan ucu, birkaç dakika içinde bir mahkeme salonuna dönüşüyor. Jüri sıralarda, savcı ayakta, ve konuşmacı, ne yazık ki, şüphelilerden biri.'],
      [N, 'Kemal Usta tezgâhın arkasında bardakları diziyor, çünkü elleri başka ne yapacağını bilmiyor. Sevim pencerenin önünde, Bora annesinin iki adım gerisinde, Ece sobanın yanında. Nazlı en arkada, defteri dizlerinin üstünde.'],
      [N, 'Metin makine dairesinin kapısına yaslanmış. İs içindeki yüzünde temiz kalan tek şey gözleri, ve onlar da sende.'],
      [N, 'Fehime Teyze filesini kucağına almış, mandalinaların üstünde bir tavuk gibi oturuyor. Bu salonda olacak her şeye tanık olacak, ama hiçbirini gördüğünü söylemeyecek.'],
      ['komiser', 'On dakika. Kimseyi suçlamayın, suçlamak benim işim. Gördüğünüzü anlatın.'],
      [N, 'Defterini açıyorsun: saatler, oklar, yarım cümleler. Bir gazeteci için on dakika bir ömürdür. Bir şüpheli için ise bir öksürük kadar kısa.'],
      [N, 'Elin titremiyor, buna sen de şaşırıyorsun. Belki yorgunluk, belki Metin’in kazağı, belki de bu salondaki birinin seni dinlerken senden daha çok korkacak olması.'],
      [N, 'Nereden başlayacağını seçmen gerekiyor, çünkü ilk cümlen salondaki herkesin geri kalan dokuz dakikayı nasıl dinleyeceğini belirleyecek.']],
      ipucu: 'İlk cümlen birine kalkan, birine ayna olabilir. Kime baktığın, kimin sana nasıl bakacağını değiştirir.',
      choices: [
        { t: 'Ad verme; yalnızca saatleri sırayla anlat.', to: 'c6', set: 'saatleri_anlattin', adim: 'v3_kalas.komiser', guven: { nazli: +1 } },
        { t: 'Anlatırken gözünü Nazlı’dan ayırma.', to: 'c6', set: 'nazliya_dik_baktin', guven: { nazli: -1 } },
        { t: 'Motorun durduğu saati Metin anlatsın.', to: 'c6', set: 'metin_konustu3', guven: { metin: +1 } }] },

    // ---------- Şafak: bölüm sonu (final 10. bölüme taşındı) ----------
    c6: { set: 'iskele', mood: 'safak', on: ['komiser', 'sevim', 'nazli', 'bora', 'ece'], son: true, lines: [
      [N, 'On dakika konuşuyorsun: saatler, koku, işaretler. Süre bitince Komiser Feride defterini kapatıp kalemi sırtına geçiriyor ve kapağı iki kez tıklatıyor.'],
      [N, 'Hiç ad vermiyorsun. Yalnızca saatler, bir tren tarifesi kadar kuru ve kesin. Anlatırken Nazlı’nın omuzlarının çok hafifçe gevşediğini görüyorsun ve bunu, nedenini bilmeden, defterine not ediyorsun.', 'saatleri_anlattin'],
      [N, 'On dakika boyunca gözün Nazlı’da. O da sana bakıyor, kalemini hiç kapatmadan. İki kişinin göz kırpmamaya yemin ettiği bir yarışma gibi, ve kimse kazanmıyor.', 'nazliya_dik_baktin'],
      [N, 'Sözü Metin’e verdiğinde bütün salon dönüp ona bakıyor. Kızarıyor ama sesi titremiyor: “Motor on biri otuz sekizde durdu. Saate baktım; makinist motor durunca önce saate bakar, sonra dua eder.” Komiser bunu senin on dakikandan daha dikkatli yazıyor.', 'metin_konustu3'],
      ['komiser', 'Bir hikâye anlattınız. Saatleri olan, kokusu olan, iyi bir hikâye.'],
      ['komiser', 'Ben hikâyeyle değil, kanıtla çalışırım. Herkes karakola. İfadeler orada alınacak.'],
      [N, 'Zamanlanmış mesajı ona sen göstermiştin. “Bir mesajı zamanlamak kolay” diyor, “zamanlayan eli bulmak zor. Bulana kadar herkes şüpheli; siz de.”', 'komisere_gittin'],
      [N, 'Bileklerini uzatmıştın ve Komiser şimdi kelepçeye değil, o bileklere bakıyor: “Kendini teslim eden ya çok masumdur ya çok akıllı. Hangisi olduğunuza karakolda karar veririm.”', 'teslim_oldun'],
      [N, 'Herkesi büfede toplamak istemiştin ve Komiser bunu hatırlıyor: “Sahneyi kuran siz oldunuz. Sahne bitmedi, ama perde iniyor.”', 'sahne_senin'],
      [N, 'Kalkarken Komiser kilit meselesini unutmadığını gösteriyor: “Zorladığınız kilidi de karakolda konuşuruz. Ben kilitlere değil, kilitleri zorladığını söyleyen insanlara meraklıyım.”', 'kapiyi_ustlendin'],
      [N, 'Kalkarken Komiser defterindeki bir satırın altını çiziyor. Kaptanın adı, senin cümlenle. “Doğruyu söylediniz” diyor, “bu iyi. Doğrunun kime pahalıya patladığını da göreceğiz.”', 'kapiyi_soyledin'],
      [N, 'Dışarıda kalasın başında polisler yolcuları sıraya diziyor, ve sıra, bu gece ilk kez, kimin önce ineceğini değil, kimin kiminle konuşmayacağını belirliyor.'],
      [N, 'Yolcular kalası teker teker iniyor. Fehime Teyze filesini göğsüne bastırarak, Kemal Usta önlüğünü katlayıp koltuğunun altına alarak.'],
      [N, 'Fehime Teyze kalasın ortasında durup filesinden bir mandalina çıkarıyor ve avucuna bırakıyor. “Aradın ya” diyor, “aramayana mandalina yok.” Kanıt değil, ama bu gece aldığın en dürüst ödeme.', 'mandalina_aradin'],
      [N, 'Fehime Teyze yanından geçerken başını sana çeviriyor ve kimse sormadığı hâlde bir kez daha “Uyuyordum” diyor. İnsan yalnızca uyumadığı geceler için bu kadar ısrar eder.', 'fehime_sordun3'],
      [N, 'Sonra kalasın ucunda, kimseye bakmadan, köşkün merdivenine son bir kez bakıyor. Uyuyan birinin bakışı değil bu. Bir şeyi kafasında yerine koymaya çalışan birinin.', 'fehime_sordun3'],
      [N, 'Ece kalasın başındaki polise adını kendisi söylüyor ve ekliyor: “Ben kaçtım. Korktum. Yazın.” Polis şaşkın şaşkın yazıyor. Demek doğruyu söylemek de bir sahne girişi olabiliyor.', 'ece_cesaret'],
      [N, 'Ece kalasın başındaki polise yalnızca kimliğini uzatıyor. Adı kartın üstünde yazıyor, gerisi dudaklarının arasında kalıyor.', 'ece_az_konus'],
      [N, 'Polis bir şey daha soruyor, Ece omuz silkiyor. Bir oyuncunun en zor rolü, hiçbir şey söylemeyen birini oynamaktır, ve bu sabah onu kusursuz oynuyor.', 'ece_az_konus'],
      [N, 'Kalasın ucunda bir an dönüp sana bakıyor. Çenesi hâlâ yukarıda, gözleri hâlâ ıslak. Bu bakışın anlamı basit: bunu senin için değil, kendim için yaptım, ama sen olmasan yapamazdım.', 'ece_cesaret'],
      [N, 'Sonra iki görevli üstünde gri bir örtü olan bir sedye taşıyor. Örtünün altından cilalı, siyah, ıslak bir ayakkabının burnu görünüyor.'],
      [N, 'Bora sedyeye bakmıyor. Sevim bakıyor, sedye iskelenin ucundaki ambulansa girene kadar gözünü bir saniye bile ayırmadan.'],
      [N, 'Tam o sırada Sevim’in çantasında telefon çalıyor. Saat altıya yedi var ve bu saatte kimse aramaz.'],
      ['sevim', 'Suat Bey. Evet. Evet, biliyorum. Buradayım.'],
      [N, 'Dinliyor ve yüzündeki çizgiler kımıldamıyor. Sonra eldivenli eli yavaşça boğazına gidip yakasını kapatıyor.'],
      ['sevim', 'Tekrar edin. Hangi vakıf dediniz?'],
      [N, 'Herkes duruyor. Kalasın ortasında, iskelenin başında, ambulansın kapısında, herkes.'],
      ['sevim', 'Rıza Erk Vakfı.'],
      [N, 'Sevim telefonu kulağından indiriyor. Sesi bir hastane koridoru kadar düz.'],
      ['sevim', 'Cemal cuma günü yeni vasiyetini imzalayacakmış. Her şeyini bir vakfa bırakacakmış. Rıza Erk Vakfı.'],
      ['sevim', 'Mütevelli heyetinin başkanı da...'],
      [N, 'Cümlesini bitirmeden başını çeviriyor ve bütün başlar onun baktığı yere dönüyor.'],
      [N, 'Kalasın en ucunda, paltosunun yakası kalkık, Nazlı Erk duruyor.'],
      [N, 'Bu gece ilk kez yüzü kıpırdıyor. Dudakları aralanıyor, bir şey söyleyecek gibi oluyor, söylemiyor.'],
      [N, 'Defteri parmaklarının arasından kayıp kalasın ıslak tahtasına düşüyor ve kapağı açılıyor.'],
      [N, 'Rüzgâr sayfaları bir bir çeviriyor. Nazlı eğilip almıyor. Defteri Ece alıp ona uzatıyor, ama Nazlı onu görmüyor bile.'],
      [N, 'Nazlı’nın gözü iskelede, sedyenin girdiği ambulansın arka kapısında. Sanki orada başka bir sedye, başka bir kasım sabahı görüyormuş gibi.', 'nazliyla_ciktin'],
      ['sevim', 'Bir şey daha söyledi Suat Bey.'],
      ['sevim', 'Cemal dün ona mühürlü bir zarf bırakmış. “Bana bir şey olursa, perşembe gecesi vapurdaki gazeteciye verin” demiş.'],
      [N, 'Sevim sana bakıyor, ama bu sefer bir böceğe bakar gibi değil. Bir yabancının, kocasının hayatında kendisinden daha çok yer tuttuğunu yeni öğrenen bir kadının gözüyle.'],
      ['bora', 'Gazeteciye mi? Babam? Altı aydır adını duyunca telefonu kapatıyordu.'],
      [N, 'Komiser Feride kalasın başında duruyor ve önce Sevim’e, sonra Nazlı’ya, en son sana bakıyor.'],
      ['komiser', 'O zarfı kimse açmayacak. Ben gelmeden hiç kimse.'],
      ['komiser', 'Siz de benimle geliyorsunuz. Arabaya. Önden.'],
      [N, 'Kalası iniyorsun. Arkanda vapurun düdüğü bir kez, kısa ve boğuk çalıyor. Metin mi çaldı, rüzgâr mı, bilmiyorsun.'],
      [N, 'Ama tahmin edebiliyorsun: bu gece onun sözünü bir polise yazdırdın ve bir makinist bunu kolay kolay unutmaz.', 'metin_konustu3'],
      [N, 'Polis arabasının kapısı açılıyor. Binmeden önce dönüp vapura bakıyorsun.'],
      [N, 'Köşkün korkuluğunda Fikret, altında, kalasın ucunda Nazlı hâlâ kımıldamadan duruyor. Elinde Ece’nin uzattığı defter.'],
      [N, 'Ölen adam, onu en çok soyduğu kadına her şeyini bırakmak üzereymiş. Neden? Ve sana, hiç cevap vermediği gazeteciye ne yazmış?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Manşetteki Şüpheli. Adına yazılmış mühürlü bir zarf, seni şüpheli diye manşete çıkaran bir şehir ve gece yarısı kapını çalan bergamot kokusu.' }
  }
};
