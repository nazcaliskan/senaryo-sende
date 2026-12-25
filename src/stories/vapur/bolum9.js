import { N } from '../_ortak.js';
import { komiser, yusuf, fehime } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 9: "Cenaze Vapuru" (salı gecesi, çarşamba)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: yali/gece (Bebek’teki Ulubay köşkü, Cemal’in odası), vapur/safak ve vapur_guverte/safak (cenaze vapuru),
//   iskele/safak (Kadıköy iskelesi), iskele/gece.
// KARAKTERLER: sevim, bora, komiser, kemal, yusuf, metin, nazli, ece, fehime.
// Büyük kararlar: k9_defter_komiser / k9_defter_nazli / k9_defter_sende (i3: Rıza Kaptan’ın defteri ve yirmi iki mektup),
//   k9_yusuf_soyle / k9_sen_soyle / k9_soyleme (i6: Rıza Kaptan’ın son sözleri).
// Okunan önceki bayraklar: sevim_oda_evet, sevim_oda_komiser, k4_bora_al, k8_cagir, k8_bekle, k8_fehime_tanik, ece_aradin8,
//   son_sozler, k6_opus, k5_nazliya_soyle.
// Mini oyunlar: g9ara (Cemal’in odası), g9sira (yirmi iki mektup).

export const cast = { komiser, yusuf, fehime };

export const bolum9 = {
  start: 'i0',
  gorevler: [
    { id: 'v9_oda', ad: 'Kilitli oda', alt: 'Yirmi yıldır kimsenin girmediği bir oda ve yarın bir cenaze.',
      adimlar: [{ id: 'oda', ad: 'Odayı ara' }, { id: 'sira', ad: 'Mektupları sırala' }, { id: 'cenaze', ad: 'Cenazede Nazlı’yla konuş' }], gerek: 2,
      odul: { guven: { nazli: +1 }, not: 'Nazlı sana biraz daha açıldı.' } }],
  onceki: [
    ['Fehime Teyze tanıklık etmeye razı oldu.', 'k8_fehime_tanik'],
    ['Fehime Teyze’yi davanın dışında tuttun.', 'k8_fehime_birak'],
    ['Nazlı’yı hemen çağırttın. Avukatıyla geldi, gitti.', 'k8_cagir'],
    ['Son sefere kadar beklemeyi seçtin.', 'k8_bekle'],
    ['Kalem izi: “23.29. Güvertede bir kadın. Rıza’nın kızı.”']],
  nodes: {
    i0: { set: 'vapur_guverte', mood: 'safak', soguk: true, lines: [
      [N, 'Haydarpaşa açığında bir vapurun motoru susuyor. Güvertede bir tabut duruyor; üstünde kurumuş, tuzlanmış bir kaptan kasketi.'],
      [N, 'Biri suya bir kucak beyaz karanfil atıyor. Karanfiller dağılıp vapurun gölgesinde yüzüyor.'],
      [N, 'Bir kadın yaşlı bir tayfanın göğsüne başını gömüyor.'],
      [N, 'On iki saat önce kilitli bir odanın kapısındaydın.']],
      next: 'i1' },

    i1: { set: 'yali', mood: 'gece', bolum: 'Bölüm 9 · Cenaze Vapuru', on: ['sevim'], lines: [
      [N, 'Salı gecesi, saat bir. Bebek’teki Ulubay köşkünün ikinci katında, uzun bir koridorun sonunda koyu ceviz bir kapı var. Kapının önü pırıl pırıl; yirmi yıldır biri her gün silmiş.'],
      [N, 'Sevim Hanım kapının önündeki sandalyede oturuyor. Kucağında mavi kurdeleli anahtar; açmamış, seni beklemiş.', 'sevim_oda_evet'],
      [N, 'Kapı aralık. Sevim Hanım eşikte duruyor, içeri bir adım bile atmamış.', '!sevim_oda_evet'],
      [N, 'Komiser Feride koridorun başında, elinde eldivenler. “Ben arkanızdayım” diyor. “Dokunmadan önce söyleyin.”', 'sevim_oda_komiser'],
      ['sevim', 'Otuz iki yıl bu kapının önünden geçtim. Bir kere bile kolunu tutmadım. Şimdi içinde ne varsa, sen bak. Ben buradan bakarım.'],
      [N, 'Kapının önündeki halıda tek bir toz yok. Pirinç kolu elinin altında soğuk ve parlak.'],
      ['sevim', 'Gülsüm Hanım her sabah siler burayı. Yirmi yıldır. Cemal ona her ay ayrı bir zarf verirdi; “kapının önü parası” derdi.']],
      soru: 'Kapının önündesin. Ne yapıyorsun?',
      ipucu: 'Yirmi yıl her gün silinen bir eşik, içeride neyin beklediğini sezdirir.',
      choices: [
        { t: '“Gülsüm Hanım içeri hiç girmedi mi?”', to: 'i1c', set: 'v9_gulsum_sor' },
        { t: 'Kolu çevir, kapıyı ardına kadar aç.', to: 'i1c', set: 'v9_kapi_ac' }] },

    i1c: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      ['sevim', 'Bir kere girmiş. On yıl önce, toz almak için. Cemal o hafta onu işten çıkardı, ertesi hafta geri aldı. Ondan sonra kimse girmedi.', 'v9_gulsum_sor'],
      [N, 'Ceviz kapı ağır. Menteşeler uzun, ince bir sesle gıcırdıyor; bahçede bir köpek havlamaya başlıyor.', 'v9_kapi_ac'],
      [N, 'İçeride toz, eski kâğıt ve tütün kokusu var. Duvarlarda ödüller, köşede deri bir koltuk; pencerenin perdesi hiç açılmamış gibi kalın ve ağır.']],
      next: 'g9ara' },

    g9ara: { set: 'yali', mood: 'gece', lines: [
      [N, 'Telefonunun ışığını açıp odaya giriyorsun. Ayak izlerin parkenin tozunda kalıyor.']],
      ipucu: 'Yirmi yıldır kapalı bir odada her şey bir yerde durur. Asıl şey, birinin her gün baktığı yerdedir.',
      oyun: { tur: 'ara', soru: 'Cemal’in odasında yirmi iki yıl ne saklanmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Kordon direği', t: 'Kordon direğinin dibinde deri kaplı, kalın bir defter. Kapağına bir çapa kazınmış. Çevresinde tozsuz bir halka var: biri onu sık sık eline almış.' },
          { yer: 'parke', ad: 'Parke', t: 'Kapının dibinde, parkenin üstünde lastikle bağlı bir deste zarf. Yirmi iki tane. Hepsinin üstünde büyük harflerle aynı ad: NAZLI ERK.' },
          { yer: 'sol_pencere', ad: 'Karşı odadaki perde', t: 'Karşı odadaki perdenin önünde yüzüstü bir çerçeve. Çeviriyorsun: uzun paltolu genç bir adam bir vapurun kalasında; arkada bir kaptanın bulanık yüzü.' },
          { yer: 'avize', ad: 'Perde saçağı', bos: true, t: 'Perde saçağının tozu yirmi yıldır alınmamış. Kimse uzanmamış.' },
          { yer: 'mum', ad: 'Kırmızı kordon', bos: true, t: 'Kırmızı kordon odanın girişini kapatıyor, müze gibi. Yirmi yıldır kimse içeri adım atmamış.' }],
        sonucMetni: { tamam: 'Bir defter, yirmi iki zarf, yüzüstü bir fotoğraf. Cemal Ulubay yirmi iki yıl bu odada aynı geceyle yaşamış.', eksik: 'Sevim Hanım kapıdan “Bir şey var mı?” diye soruyor. Işığını koltuğa çeviriyorsun.' } },
      choices: [
        { t: 'Odadakileri buldun.', to: 'i2', sonuc: 'tamam', set: 'g9_oda_tam', adim: 'v9_oda.oda' },
        { t: 'Koltuktaki defteri buldun.', to: 'i2', set: 'g9_oda_yarim' }] },

    i2: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Defteri kucağına alıp deri koltuğun kenarına oturuyorsun. Kapağındaki çapa parmaklarının altında pürüzlü; biri onu bir çakıyla kazımış.'],
      [N, 'Sevim Hanım kapıda, eldivenli eliyle pervazı tutuyor. Yirmi iki zarf dizinin dibinde, lastiği kopmak üzere.'],
      ['sevim', 'Rıza Kaptan’ın defteri mi o? Cemal’in eve getirdiği? Oku. Sesli oku. Duymak istiyorum.']],
      ipucu: 'Bir defter bir ölünün sesi, mektuplar bir başka ölünün. Önce hangisini dinlediğin, neye inanacağını belirler.',
      choices: [
        { t: 'Defterin son sayfasını aç.', to: 'i2a', set: 'defteri_actin', delil: 'riza_defteri' },
        { t: 'En üstteki zarfı aç; geçen perşembeninkini.', to: 'i2b', set: 'son_mektup' },
        { t: 'En alttaki zarfı aç; 2004’ünkünü.', to: 'i2c', set: 'ilk_mektup' }] },

    i2a: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Defterde yirmi yıllık yolcu hikâyeleri var; her birinin sonunda bir nokta ile bir virgül yan yana duruyor. Bazıları çocuk yazısıyla; kızının uydurdukları.'],
      [N, 'Son sayfa titrek: “Kasım 2003. Bu gece bir genç adam vapuru kiraladı. Fırtınayı da kiraladığını sanıyor. İki sahne daha, diyor.”'],
      [N, '“Hayri’nin cebinde bir zarf var. Görmedim sanıyor. Gördüm. Kızmadım; kirası var, iki çocuğu var. Kızım iskelede bekliyor. Son vapur kimseyi beklemez; ben bekleyeceğim. Ona söyleyin; bitmedi, durdu;”'],
      [N, 'Sayfanın kenarına biri kurşun kalemle, büyük harflerle tek bir kelime yazmış: “ÖZÜR.”'],
      ['sevim', 'Yirmi iki yıl. Bir kelime. Ondan bile fazlasını yazamamış.']],
      next: 'g9sira' },

    i2b: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Zarfın üstünde geçen perşembenin tarihi var. İçinden otel kâğıdına büyük harflerle yazılmış tek bir sayfa çıkıyor.'],
      [N, '“BABANI BEN ÖLDÜRDÜM PARAYLA ÖLDÜRDÜM BİR SAHNE İÇİN ADINI JENERİĞE YAZAMADIM ÇÜNKÜ ADINI HER GÖRDÜĞÜMDE BABANI GÖRÜYORUM YARIN HERKES BİLECEK SEN BU AKŞAM BİL.”'],
      [N, 'Altında bir satır daha var, kalemi bastırarak yazılmış: “DİZİNİN ADI SON VAPUR OLACAK YAZAN ADI YİNE BEN OLACAĞIM BUNU DA SÖYLEYECEĞİM KIZACAKSIN.”'],
      ['sevim', 'Yine kendi adı. Ölmeden önce bile. Kızacaksın diye yazmış, kızdırmak için yazmış.']],
      next: 'g9sira' },

    i2c: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'En alttaki zarf sararmış, kenarları yumuşamış. Tarihi 2004. İçinde aynı büyük, eğri harfler.'],
      [N, '“ÇOK İYİ YAZIYORSUN BU YÜZDEN YAYIMLANAMAZ BABANIN DEFTERİ BENDE SON SAYFASINI SEN YAZMIŞSIN OKUMADAN NASIL YAZDIN BİLMİYORUM BİR GÜN SÖYLEYECEĞİM BUGÜN DEĞİL.”'],
      ['sevim', 'Bugün değil. Yirmi iki yıl bugün değil. Bir mektubu bile göndermemiş.']],
      next: 'g9sira' },

    g9sira: { set: 'yali', mood: 'gece', lines: [
      [N, 'Zarfları halıya diziyorsun. Her biri bir yıl; her kasım bir tane. Sevim Hanım kapıdan “Sırayla” diyor, “sırayla oku.”']],
      ipucu: 'Bir defter ve üç mektup. Yirmi iki yıl önce başlıyor, geçen perşembe bitiyor.',
      oyun: { tur: 'sira', soru: 'Cemal’in yirmi iki yılını sırala.', hata: 3,
        kartlar: ['2003 · Kaptan’ın son sayfası', '2004 · “Çok iyi yazıyorsun”', '2013 · “Çayı eli sakat bir adam getirdi”', 'Geçen perşembe · “Yüzüne söyleyeceğim”'],
        sonucMetni: { dogru: 'Zarflar halının üstünde bir yol gibi uzanıyor. Her kasım bir mektup, hiçbiri gönderilmemiş.', yanlis: 'Zarflar karışıyor. Ama sonuncusunu karıştırmak mümkün değil.' } },
      choices: [
        { t: 'Mektupları sıraladın.', to: 'i3', sonuc: 'dogru', set: 'g9_sira_tam', adim: 'v9_oda.sira' },
        { t: 'Mektuplar karıştı.', to: 'i3', set: 'g9_sira_karisik' }] },

    i3: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, '2013 zarfında tek bir satır var: “BUGÜN VAPURDA ÇAYI ELİ SAKAT BİR ADAM GETİRDİ TANIDIM SANKİ ADINI BİLMİYORUM.” Kemal Usta. On altı yıl yüzüne bakmadığı adam.', 'g9_sira_tam'],
      ['sevim', 'Her kasım bir hafta susardı. Ben başka kadın var sanırdım. Bu odaya girip bir mektup yazarmış. Kocamın başka kadını bir ölüymüş.'],
      [N, 'Defter ve zarflar kucağında. Bunlar Nazlı’nın babasının son sözleri ve Cemal’in yirmi iki yıllık itirafı. Bir de yarın gece bir son sefer var.'],
      ['sevim', 'Bunları ne yapacaksın? Polise mi, o kadına mı? Ben karar veremem. Benim kocam, onun babası.'],
      [N, 'Komiser kapının pervazına yaslanmış, sessizce bekliyor.', 'sevim_oda_komiser']],
      soru: 'Rıza Kaptan’ın defterini ve mektupları kime vereceksin?',
      ipucu: 'Polise verirsen delil olur. Nazlı’ya verirsen babasının sesi olur. Sende kalırsa senin kozun olur.',
      choices: [
        { t: 'Komiser’e. Bir mutfak poşetine koy, Komiser’e yaz.', to: 'i3a', set: 'k9_defter_komiser', guven: { komiser: +1 },
          buyuk: 'Rıza Kaptan’ın defterini Komiser’e teslim ettin.' },
        { t: 'Nazlı’ya. Yarın cenaze vapurunda, kendi elinle.', to: 'i3b', set: 'k9_defter_nazli', guven: { nazli: +1 },
          buyuk: 'Rıza Kaptan’ın defterini Nazlı’ya vermeye karar verdin.' },
        { t: 'Sende kalsın. Montunun iç cebinde, son sefere kadar.', to: 'i3c', set: 'k9_defter_sende',
          buyuk: 'Rıza Kaptan’ın defterini kendine sakladın.' }] },

    i3a: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim Hanım mutfaktan bir poşet getiriyor. Defteri ve zarfları içine koyup Komiser’e bir mesaj yazıyorsun. Cevap bir dakikada geliyor: “Uyumuyordum. Geliyorum.”'],
      ['sevim', 'Doğrusu bu. Ama içim acıyor. O kız babasının yazısını görmeden bir kere daha bekleyecek.']],
      next: 'i4' },

    i3b: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      ['sevim', 'Ona ver. Babasının yazısı onun hakkı. Benim kocam bunu yirmi iki yıl yapamadı; birinin yapması lazım.'],
      [N, 'Defteri montunun iç cebine koyuyorsun. Ağırlığı göğsüne oturuyor; yarın onu bir kadına uzatacaksın ve o kadın belki bir katil.']],
      next: 'i4' },

    i3c: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Defteri ve zarfları montunun iç cebine yerleştiriyorsun. Sevim Hanım bir şey demiyor, yalnızca başını sallıyor.'],
      ['sevim', 'Gazeteci. Elinde en iyi hikâye var. Umarım onu iyi bir yere koyarsın.']],
      next: 'i4' },

    i4: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Merdivenden ayak sesleri geliyor. Bora koridorun başında duruyor; uyuyamamış, ceketini pijamasının üstüne geçirmiş.'],
      ['bora', 'Babamın odası. Hiç girmedim. Annem de girmedi. İçeride ne var?'],
      [N, 'Bora eşikte duruyor, annesine bakıyor. Sevim Hanım ilk kez oğluna elini uzatıyor.'],
      ['bora', 'Zarfını sakla. Ben geri istemiyorum. Bir gazeteciye para verdim, hayatımda ilk kez bir şey satın almadım.', 'k4_bora_al']],
      ipucu: 'Bora babasının odasının eşiğinde. Ona ne söylediğin, perşembe gecesi nerede duracağını belirler.',
      choices: [
        { t: '“Gel. Perdeyi sen aç.”', to: 'i4a', set: 'bora_okudu' },
        { t: '“Perşembe gecesi on biri kırkı herkesin önünde anlatır mısın?”', to: 'i4b', set: 'bora_tanik', guven: { komiser: +1 } },
        { t: '“Şimdi değil, Bora. Anneni al, uyuyun.”', to: 'i4c', set: 'bora_gitti' }] },

    i4a: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Bora odaya girip kalın perdeyi iki eliyle açıyor. Yirmi yıllık toz ışığa dökülüyor; dışarıda Boğaz’ın ışıkları titriyor.'],
      [N, 'Annesinin omzuna yaslanıyor. Sevim Hanım oğlunun saçını okşuyor, belki otuz yıldır ilk kez.']],
      next: 'i4x' },

    i4b: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      ['bora', 'Anlatırım. Herkesin önünde. Kapıyı çaldım, kimse açmadı. Pervazda bir peçete vardı.'],
      ['sevim', 'Babasına benzemiyor. İyi ki.']],
      next: 'i4x' },

    i4c: { set: 'yali', mood: 'gece', on: ['bora'], lines: [
      [N, 'Bora annesinin koluna giriyor. Merdivenden inerken bir kere dönüp babasının kapısına bakıyor ve kapıyı kapatıyor.']],
      next: 'i4x' },

    i4x: { set: 'iskele', mood: 'safak', on: ['yusuf'], lines: [
      [N, 'Çarşamba, öğleye çeyrek var. Karaköy iskelesinin turnikelerinde siyahlar giymiş bir kalabalık birikmiş.'],
      [N, 'Yusuf Reis turnikenin önünde duruyor. Elindeki kartın rengi solmuş; turnike her okuttuğunda kırmızı yanıp ötüyor.'],
      ['yusuf', 'Bu kartla eskiden bedava geçerdim. Tayfaydım. Şimdi makine beni tanımıyor.'],
      [N, 'Arkadaki kalabalık söylenmeye başlıyor. Gişedeki görevli kulübesinden kalkıp bu tarafa bakıyor.']],
      soru: 'Yusuf Reis turnikede kaldı. Ne yapıyorsun?',
      ipucu: 'Yaşlı bir tayfa yirmi iki yıl sonra ilk kez vapura binecek. Nasıl geçtiği, onun için önemli.',
      choices: [
        { t: 'Kendi kartını bas: “Reis, benden.”', to: 'i4y', set: 'v9_kart_bas' },
        { t: 'Görevliye seslen: “Bu adam o vapurun eski tayfası.”', to: 'i4y', set: 'v9_kart_gorevli' },
        { t: 'Yandaki geniş kapıyı aç, Reis’i oradan geçir.', to: 'i4y', set: 'v9_kart_kapi' }] },

    i4y: { set: 'iskele', mood: 'safak', on: ['yusuf'], lines: [
      [N, 'Turnike yeşil yanıyor. Yusuf Reis geçerken eski kartını cebine koyuyor, atmıyor. “Borcum olsun” diyor. “Tayfa borcunu unutmaz.”', 'v9_kart_bas'],
      [N, 'Görevli Yusuf Reis’e bakıyor, sonra kasketine. Hiçbir şey demeden kendi kartını basıyor. “Benim babam da tayfaydı” diyor.', 'v9_kart_gorevli'],
      [N, 'Kapı gıcırdayarak açılıyor. Görevli bağıracak gibi oluyor, sonra arkadan gelen tabutu görüp susuyor. Yusuf Reis bastonuyla kapıyı tabut geçene kadar tutuyor.', 'v9_kart_kapi']],
      next: 'i5' },

    i5: { set: 'vapur', mood: 'safak', on: ['kemal', 'yusuf', 'metin', 'nazli'], lines: [
      [N, 'Çarşamba, öğle. Kaptan Hayri’nin cenazesi Karaköy’den yeni, büyük bir vapurla Kadıköy’e götürülüyor. Tabutun üstünde, sudan çıkarılıp kurutulmuş kasketi duruyor.'],
      [N, 'Kemal Usta salonda bir termosla herkese çay dağıtıyor; kimseye şeker sormadan. Yusuf Reis bastonuna dayanmış, yirmi iki yıl sonra ilk kez bir vapura biniyor.'],
      [N, 'Metin siyah bir gömlek, ödünç bir ceket giymiş. Sevim Hanım ile Bora kol kola. Komiser kapının yanında, kasketi elinde.'],
      [N, 'Nazlı en önde, kucağında bir demet beyaz karanfil. Yanında Ece oturuyor; topuksuz, yeni ayakkabılarla.', 'ece_aradin8'],
      [N, 'Nazlı en önde, kucağında bir demet beyaz karanfil. Kimse yanına oturmamış.', '!ece_aradin8'],
      ['yusuf', 'Bir kart parası borcum var sana. Hayri’ye de bir tavla borcum vardı.', 'v9_kart_bas'],
      ['yusuf', 'Hayri’yle bu vapurda tavla oynamadık hiç. Rıza’yla oynardık. Hayri seyrederdi. Hep seyrederdi.']],
      ipucu: 'Cenazede kimin yanında durduğun, kimin sana bir şey söyleyeceğini belirler.',
      choices: [
        { t: 'Nazlı’nın yanına geç.', to: 'i5a', set: 'cenaze_nazli', guven: { nazli: +1 } },
        { t: 'Metin’in yanında dur.', to: 'i5b', set: 'cenaze_metin', guven: { metin: +1 } },
        { t: 'Yusuf Reis’in koluna gir.', to: 'i5c', set: 'cenaze_yusuf' }] },

    i5a: { set: 'vapur', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı yanına oturduğunu görünce karanfillerin birini sana veriyor. Bir şey söylemiyor; ellerini dizine koyuyor ve tabuta bakıyor.'],
      ['nazli', 'Babamın cenazesinde de bu kadar sessizdi. Kemal Usta yoktu o zaman. Çay da yoktu.']],
      next: 'i5m' },

    i5b: { set: 'vapur', mood: 'safak', on: ['metin'], lines: [
      ['metin', 'On iki yaşımdaydım. Kaptan beni köşke çıkardı, ilk düdüğü bana çaldırdı. Sonra iskelede bir simit aldı. Babamın kovulduğu yıldı.'],
      [N, 'Metin’in sargılı eli ceketinin cebinde. Diğer elini sana uzatıyor, avucu sıcak.', 'k6_opus']],
      next: 'i5m' },

    i5c: { set: 'vapur', mood: 'safak', on: ['yusuf'], lines: [
      [N, 'Yusuf Reis koluna girdiğini hissedince bastonunu diğer eline alıyor.'],
      ['yusuf', 'Rıza’nın kızı burada. Ön sırada. Yirmi iki yıldır bir cümle borcum var ona.']],
      next: 'i5m' },

    i5m: { set: 'vapur', mood: 'safak', on: ['sevim', 'bora'], lines: [
      [N, 'Salonun camının dışında, iskele babasının üstünde rakip sitenin yeleğini giymiş bir muhabir telefonunu kaldırmış, tabutu çekiyor.'],
      [N, 'Sevim Hanım onu görünce yüzünü eldiveniyle kapatıyor. Bora yumruklarını sıkıp ayağa kalkmak üzere.'],
      [N, 'Cebindeki telefonda Tarık Abi’nin dünkü mesajı duruyor: “Yazmasan da ol.”']],
      soru: 'Cenazeyi camdan çekiyorlar. Ne yapıyorsun?',
      ipucu: 'Bir cenazede kimin tarafında durduğun, gazeteci mi yoksa yolcu mu olduğunu gösterir.',
      choices: [
        { t: 'Cama geç, sırtınla kadrajı kapat.', to: 'i5n', set: 'v9_kamera_kapat' },
        { t: 'Kendi telefonunu çıkar, sen de bir kare al.', to: 'i5n', set: 'v9_kamera_sen' },
        { t: 'Bora’yı oturt, dışarı çıkıp muhabirle konuş.', to: 'i5n', set: 'v9_kamera_konus' }] },

    i5n: { set: 'vapur', mood: 'safak', on: ['sevim', 'bora', 'fehime'], lines: [
      [N, 'Camın önünde duruyorsun. Muhabir bir süre bekleyip telefonunu indiriyor. Sevim Hanım eldivenini yüzünden çekip sana bakıyor.', 'v9_kamera_kapat'],
      [N, 'Kareyi alıyorsun: tabut, kurumuş kasket, kenarda boş bir çay bardağı. Kemal Usta seni görüyor ve başını çeviriyor.', 'v9_kamera_sen'],
      [N, 'Dışarıda muhabirin kulağına bir şey söylüyorsun. Adam telefonunu cebine koyup iskeleye atlıyor. Bora ne dediğini soruyor; söylemiyorsun.', 'v9_kamera_konus'],
      ['bora', 'Babam olsa kameraya gülümserdi. Ben gülümseyemiyorum.'],
      [N, 'Fehime Teyze arka sırada, filesi kucağında, Komiser’in yanına oturmuş. Dün ifadesini vermiş.', 'k8_fehime_tanik'],
      ['fehime', 'Bu sefer gözüm açıktı dedim. Kaptan duysun istedim.', 'k8_fehime_tanik'],
      [N, 'Fehime Teyze arka sırada, filesi kucağında. Kimseyle konuşmuyor; tabutun yanından geçerken kasketin dibine bir mandalina bırakıyor.', 'k8_fehime_birak']],
      next: 'i5k' },

    i5k: { set: 'vapur', mood: 'safak', on: ['kemal', 'sevim', 'bora'], lines: [
      [N, 'Kemal Usta tepsisinde bir bardak fazla taşıyor. Tabutun yanına gelip bardağı kasketin dibine bırakıyor; şekersiz, Kaptan’ın içtiği gibi.'],
      ['kemal', 'Kırk yıl her akşam ona bir bardak koydum. İçmezdi, ama koyardım. Bugün de koydum.'],
      [N, 'Sevim Hanım ayağa kalkıp tabutun öbür yanına geçiyor. Eldivenini çıkarıp kurumuş kasketin siperine bir kez dokunuyor.'],
      ['sevim', 'Kocamın parasını almış bir adam. Kocamın yaptığını yirmi iki yıl taşımış bir adam. İkisi de bugün bu vapurda.'],
      ['bora', 'Anne. Otur. Herkes bakıyor.'],
      ['sevim', 'Baksınlar. Otuz iki yıl kimse bakmadı.'],
      [N, 'Kemal Usta boş tepsiyle büfeye dönerken sana bakıyor; tepside bir bardak daha var, iki şekerli.']],
      ipucu: 'Cenazede herkesin bir yükü var. Kimin yükünü taşıdığın, yarın gece kimin sana yaslanacağını belirler.',
      choices: [
        { t: 'Kemal Usta’nın tepsisini al, çayları sen dağıt.', to: 'i6', set: 'v9_kemal_tepsi', guven: { metin: +1 } },
        { t: 'Sevim Hanım’ın yanına otur, bir şey söyleme.', to: 'i6', set: 'v9_sevim_yan' }] },

    i6: { set: 'vapur_guverte', mood: 'safak', on: ['yusuf', 'nazli'], lines: [
      [N, 'Tepsiyi alıp salonda dolaşıyorsun. Kimseye şeker sormuyorsun; herkesinkini biliyorsun artık. Nazlı’nın önüne bir bardak koyduğunda başını kaldırıp sana bakıyor.', 'v9_kemal_tepsi'],
      [N, 'Sevim Hanım’ın yanına oturuyorsun. Bir süre sonra eldivenli eliyle senin elini buluyor ve Haydarpaşa’ya kadar bırakmıyor.', 'v9_sevim_yan'],
      [N, 'Haydarpaşa açığında motor saygıdan duruyor. Vapur dalgaların üstünde sessizce sallanıyor; herkes güverteye çıkıp karanfilleri suya atıyor.'],
      [N, 'Nazlı korkuluğun başında. Yusuf Reis’i görünce “Yusuf Amca” diyor; kırk yıllık bir çocuk sesiyle.'],
      [N, 'Yusuf Reis bastonunu sıkıyor. Rıza Kaptan’ın son sözlerini yirmi iki yıldır taşıyor: “Söyle ona: son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”', 'son_sozler'],
      ['yusuf', 'Gazeteci. Söyleyeyim mi ona? Babasının son sözünü? Şimdi mi, yoksa hiç mi?']],
      soru: 'Rıza Kaptan’ın son sözlerini Nazlı’ya kim söyleyecek?',
      ipucu: 'Bu söz Nazlı’yı yıkabilir ya da kurtarabilir. Kimin ağzından, ne zaman duyduğu her şeyi değiştirir.',
      choices: [
        { t: '“Siz söyleyin, Reis. Sizin borcunuz.”', to: 'i6a', set: 'k9_yusuf_soyle', guven: { nazli: +1 },
          buyuk: 'Yusuf Reis, Rıza Kaptan’ın son sözünü yirmi iki yıl sonra kızına söyledi.' },
        { t: '“Ben söylerim.” Nazlı’nın yanına git.', to: 'i6b', set: 'k9_sen_soyle',
          buyuk: 'Rıza Kaptan’ın son sözünü Nazlı’ya sen söyledin.' },
        { t: '“Şimdi değil. Perşembe gecesi. Son seferde.”', to: 'i6c', set: 'k9_soyleme', guven: { nazli: -1 },
          buyuk: 'Rıza Kaptan’ın son sözünü son sefere sakladın.' }] },

    i6a: { set: 'vapur_guverte', mood: 'safak', on: ['yusuf', 'nazli'], lines: [
      [N, 'Yusuf Reis Nazlı’nın yanına gidip elini tutuyor. Eğilip sağır kulağını unutarak, fısıldayarak söylüyor.'],
      ['yusuf', 'Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu. Bunu dedi kızım. Köşkte, elimi tutarak.'],
      [N, 'Nazlı ilk kez kırılıyor. Karanfiller elinden suya düşüyor; Yusuf Reis’in göğsüne başını gömüp ağlıyor. Kimse bakmıyor; herkes bakıyor.']],
      next: 'i7' },

    i6b: { set: 'vapur_guverte', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı’nın yanına gidip korkuluğa yaslanıyorsun. Babasının son sözlerini yavaşça, bir kelimesini bile değiştirmeden söylüyorsun.'],
      [N, 'Nazlı gözlerini kapatıyor. “Bitmedi, durdu” diye tekrar ediyor. “Ben bunu romanıma yazdım. Bilmeden.” Elleri titremiyor; yalnızca peçeteyi dört kez katlıyor, sonra açıyor.']],
      next: 'i7' },

    i6c: { set: 'vapur_guverte', mood: 'safak', on: ['yusuf'], lines: [
      [N, 'Yusuf Reis bir süre sana bakıyor. Sonra başını sallayıp bastonunu güverteye vuruyor.'],
      ['yusuf', 'Perşembe. Yirmi iki yıl bekledim, iki gün daha beklerim. Ama sen de onu bir şey için kullanma, gazeteci.']],
      next: 'i7' },

    i7: { set: 'vapur_guverte', mood: 'safak', on: ['nazli'], adim: 'v9_oda.cenaze', lines: [
      [N, 'Vapur yeniden yola çıktığında Nazlı kıç güvertesinde yalnız. Yanına gidiyorsun; elinde kahverengi bir zarf var. “Okuyucuya. Son bölüm.”'],
      ['nazli', 'Romanın son bölümü. Yirmi iki yıldır kimse okumadı. Sen oku.'],
      [N, 'Montunun iç cebinden Rıza Kaptan’ın defterini çıkarıp ona uzatıyorsun. Nazlı kapağındaki çapaya dokunuyor; parmakları ilk kez titriyor.', 'k9_defter_nazli'],
      [N, 'Son sayfayı açıyor. Kenardaki “ÖZÜR”ü görüyor. Uzun süre bakıyor, sonra defteri kapatıp göğsüne bastırıyor.', 'k9_defter_nazli'],
      ['nazli', 'Perşembe günü son sefer. Komiser herkesi geçen perşembeki yerine oturtacak. Ben de geleceğim. Gelmezsem neden gelmediğim belli olur.']],
      ipucu: 'Nazlı sana bir şey açtı. Ne sorduğun, onun neyi saklamaktan vazgeçeceğini belirler.',
      choices: [
        { t: '“Kaptan’ın bileğini tuttun, değil mi?”', to: 'i7a', set: 'bilek_sordun' },
        { t: '“Kaptan sana tersanede ne dedi?”', to: 'i7b', set: 'kaptan_ne_dedi' },
        { t: '“Cemal sana yirmi iki mektup yazmış. Hiçbirini göndermemiş.”', to: 'i7c', set: 'mektuplari_soyledin' }] },

    i7a: { set: 'vapur_guverte', mood: 'safak', on: ['nazli'], lines: [
      ['nazli', 'Tuttum. Bir dakika. Islak bir bilek tutulmaz. Kaydı.'],
      [N, 'Nazlı sağ elini açıp avucuna bakıyor. Küçük, ince parmaklı bir el.']],
      next: 'i8' },

    i7b: { set: 'vapur_guverte', mood: 'safak', on: ['nazli'], lines: [
      ['nazli', '“Git, kendin söyle” dedi. “Ben arkandan gelirim. Söylemezsen ben söylerim.” Bir sayfa uzattı. Almadım.'],
      [N, 'Bu cümle ifadesinde yoktu. Nazlı bunu biliyor ve yine de söylüyor.']],
      next: 'i8' },

    i7c: { set: 'vapur_guverte', mood: 'safak', on: ['nazli'], lines: [
      ['nazli', 'Telefonda “Gel, sana bir şey söyleyeceğim” dedi. Ben adımı söyleyecek sandım. Jenerikte, en başta.'],
      ['nazli', 'Mektupları getir. Perşembe. Lütfen.']],
      next: 'i8' },

    i8: { set: 'iskele', mood: 'safak', on: ['komiser', 'kemal', 'ece'], lines: [
      [N, 'Kadıköy iskelesinde tabut indirilirken Komiser kalasın başında herkesi topluyor. Sesini yükseltmiyor ama herkes duyuyor.'],
      ['komiser', 'Yarın gece Nilüfer Hanım son seferini yapacak. Karaköy, yirmi üçü on beş. Savcı izin verdi. Herkes geçen perşembeki yerinde olacak.'],
      ['komiser', 'Senaristin avukatı itiraz etti. Savcı reddetti. Senarist gelecek; yanında bir memur olacak.', 'k8_cagir'],
      ['komiser', 'Aynı saat, aynı salon, aynı çay. Kemal Usta, ocağı siz kuracaksınız.'],
      ['kemal', 'Kurarım. Bu sefer üç şekeri ben atmam.'],
      [N, 'Ece yanına gelip kolunu tutuyor. “Yarın gece yanına oturabilir miyim?” diye soruyor.']],
      ipucu: 'Yarın gece yanında oturan kişi, salonda senin gözün olacak.',
      choices: [
        { t: '“Otur Ece. Yanımda kal.”', to: 'i8b', set: 'ece_yaninda9', guven: { ece: +1 } },
        { t: '“Kemal Usta’nın yanında olacağım. Ocağın başında.”', to: 'i8b', set: 'kemal_yaninda9' },
        { t: '“Komiser’in yanında duracağım.”', to: 'i8b', set: 'komiser_yaninda9', guven: { komiser: +1 } }] },

    i8b: { set: 'iskele', mood: 'safak', on: ['komiser'], lines: [
      [N, 'Kalabalık dağılırken Komiser seni iskelenin ucuna çağırıyor. Kasketini çıkarmış; saçının topuzu ilk kez dağılmış.'],
      ['komiser', 'Defteri okudum. Son sayfasının kenarında “ÖZÜR” yazıyor. Yirmi iki yılda bir kelime. Savcıya gösterdim; ilk kez sustu.', 'k9_defter_komiser'],
      ['komiser', 'Defteri senariste verdiniz. Biliyorum. Ondan bir şey bekliyorsunuz. Umarım haklısınız.', 'k9_defter_nazli'],
      ['komiser', 'Defter sizde. Biliyorum. Yarın gece o defter ya bir kanıt olacak ya bir silah. Hangisi olacağına siz karar vereceksiniz.', 'k9_defter_sende'],
      ['komiser', 'Yarın gece bir şey olacak. Ya biri kendi ağzıyla söyleyecek ya da biz bir kanıt zinciri kuracağız. Zincirin bir halkası eksik olursa kimse bir şey söylemez.'],
      [N, 'Komiser kasketini yeniden takıp siperini düzeltiyor. Gözünü sende tutuyor.'],
      ['komiser', 'Size bir kere soracağım. Bana her şeyi söylediniz mi?']],
      ipucu: 'Komiser son bir kez soruyor. Cevabın, yarın gece salonda kimin söz hakkı olacağını belirleyebilir.',
      choices: [
        { t: '“Hayır. Nazlı’nın pazar gecesi mesajını size geç gösterdim. Özür dilerim.”', to: 'i8x', set: 'v9_komiser_itiraf', if: 'k7_sakla', guven: { komiser: +1 } },
        { t: '“Söyledim. Söyleyeceğim her şeyi.”', to: 'i8x', set: 'v9_komiser_evet' },
        { t: '“Yarın gece söyleyeceğim.”', to: 'i8x', set: 'v9_komiser_yarin' }] },

    i8x: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      [N, 'Akşam iskele boşalınca Metin yanına geliyor. Ceketini çıkarmış, siyah gömleğinin kollarını sıvamış.'],
      [N, 'Sağ elindeki sargı kıpkırmızı. Tabutu taşırken dikişlerden biri açılmış; farkında bile değil.'],
      ['metin', 'Ne? Bir şey yok. Kan durur.']],
      soru: 'Metin’in eli kanıyor. Ne yapıyorsun?',
      ipucu: 'Makinistler yaralarını saklar. Kimin sardığını ise unutmazlar.',
      choices: [
        { t: 'Eczaneden sargı al, elini kendin sar.', to: 'i8y', set: 'v9_sargi_sen' },
        { t: '“Hastaneye gidiyoruz. Şimdi.”', to: 'i8y', set: 'v9_sargi_hastane' }] },

    i8y: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      [N, 'Bir bankta oturup elini dizine alıyorsun. Metin eski sargıyı açarken yüzünü buruşturmuyor, ama gözünü de senden ayırmıyor.', 'v9_sargi_sen'],
      [N, 'Acilde bir doktor iki dikiş atıyor. Metin “Babama söyleme” diyor. Yusuf Reis kapıda bekliyor; zaten biliyor.', 'v9_sargi_hastane'],
      [N, 'İskeleye döndüğünüzde hava kararmış. Kadıköy’ün ışıkları suda titriyor.']],
      next: 'i9' },

    i9: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      ['metin', 'Komiser yarın gece motoru on biri otuz sekizde durdurmamı istedi. Geçen perşembe gibi. Sonra şirket bana yeni bir vapur verecek; ekranlı, düğmeli. Nilüfer Hanım sökülecek.'],
      ['metin', 'Yarından sonra ne olacak bilmiyorum. Ama her sabah altıda Kadıköy’deki çay bahçesinde olacağım. Bir yer lazım insana.'],
      [N, 'Rıhtımın ucunda tek ayaklı bir martı iniyor. Fikret. Dört gün sonra geri dönmüş.']],
      ipucu: 'Metin yarından sonrasını soruyor. Cevabın, son sefer bittiğinde kimin yanında uyanacağını belirler.',
      choices: [
        { t: '“Her sabah altı. İki şeker.”', to: 'i10', set: 'metine_soz', guven: { metin: +1 } },
        { t: '“Önce bu bitsin, Metin.”', to: 'i10', set: 'once_bitsin' },
        { t: 'Ona yaklaş ve iskelede öp.', to: 'i10', set: 'iskelede_opustun', guven: { metin: +1 } },
        { t: 'Cebindeki simidi ufala, Fikret’e at.', to: 'i10', set: 'v9_fikret', guven: { fikret: +1 } }] },

    i10: { set: 'apartman', mood: 'gece', son: true, on: ['metin'], lines: [
      ['metin', 'Bir şeker de olur. Ben de alıştım artık.', 'metine_soz'],
      [N, 'Metin başını sallıyor. “Bitsin” diyor. “Ben beklerim. Makinistler bekler.”', 'once_bitsin'],
      [N, 'Fikret simidi kapıp korkuluğun üstüne konuyor ve tek ayağının üstünde ikinize bakıyor. Metin gülüyor: “Kayınpederin onayladı.”', 'v9_fikret'],
      [N, 'Gece Metin’den bir mesaj geliyor: “Sargıyı çıkarmıyorum. Haberin olsun.”', 'v9_sargi_sen'],
      [N, 'Gece evde, Nazlı’nın son bölümünü okuyorsun. Romanın son cümlesi: “Kızı köşkün kapısını açtı ve babasının elini dümenden aldı; vapur bekledi;”'],
      [N, 'Altına kurşun kalemle yazılmış: “Bu romanın son cümlesini yirmi iki yıldır değiştirmek istiyorum. Yarın gece, son seferde, değiştireceğim. Okuyucu orada olsun.”'],
      [N, 'Telefon titriyor. Ekranda “N”: “Yarın. Yirmi üçü on beş. Kalasın başında bekleyeceğim; bu sefer gerçekten. Son vapur kimseyi beklemez; ben bekleyeceğim.”']],
      gelecek: 'Son sefer. Aynı saat, aynı salon, aynı çay. Ve bu sefer, kalasın başında, herkes seni bekliyor.' }
  }
};
