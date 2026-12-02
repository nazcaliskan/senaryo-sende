import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 5: "Kırk Bir Yıl Önce"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: üst kat, gece yarısı (Kadir Baba kırk bir yıl önceki kâğıt oyununu anlatmaya başlar, yarıda keser; Rüstem'i
//   aramak) -> arka sokak, sabah (nane şekeri kâğıtlarının izi, Körfez Vapurları bileti) -> vestiyer (Saniye'nin defterinde
//   yırtık sayfa, şeker kâğıdı) -> mahzen (Nejat: senetler Mavi Körfez'e devredilmiş; sandıkta sigorta etiketi) ->
//   üst kat (Tahsin envanter tutmaya gelir; "kâtip her belgenin suretini saklar") -> salon (Şahin Reis kızını almaya gelir)
//   -> boş sahne, akşam (Mualla Hanım'ın plağının arka yüzü: "Mavi Körfez"; Leyla'yla dans) -> arka sokak, gece
//   (Rüstem'in pusulası: "halaya sor") -> vestiyer, karanlık (Saniye telefonda: "Yeter. Kırk bir yıl yetti.").
// Bölüm sonu (son: true): Saniye karanlıkta Mualla'nın kürküne sarılmış, telefonda biriyle konuşuyor; seni görüyor.
//   Kapının altından Ferit'in davetiyesi kayıyor: yarın akşam Beyaz Körfez'de yemek.
//
// Mekânlar: gazino_ust, sokak, gazino, mahzen. YENİ MEKÂN YOK. YENİ KARAKTER YOK.
// Önceki bölümlerden okunan bayraklar: kadire_ferit / kadire_tahsin / kadire_sus, tespih_vestiyerde / tespih_sahinde /
//   tespih_boynunda, rustem_yalniz / rustem_seker / rustem_teslim, saniye_sabah / saniye_mualla / saniye_anahtar,
//   saniye_nazik / saniye_dert / saniye_para, nejat_guven / nejat_suclu / nejat_sus, ferit_kayik / ferit_ret / ferit_leyla,
//   ferit_kiskanc, leyla_yarisi / leyla_ferit / ceket_leylada, leylayi_tuttu, kova_zinciri, leyla_sarki, cevdet_dost,
//   tahsin_oyun, makas_acik; delil: vestiyer_defteri.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   arama_sahin / arama_sessiz / arama_leyla      Rüstem'i kiminle aradın
//   bilet_kadir / bilet_cepte / bilet_iskele      Körfez bileti
//   seker_alindi / defter_sayfasi / kurk_soruldu  vestiyer (seker_alindi: seker_kagidi; defter_sayfasi: vestiyer_defteri ikinci şans)
//   senet_alindi / nejat_casus / nejat_rahat      mahzen (senet_alindi: senet_devri)
//   tahsin_suret / tahsin_tehdit / tahsin_dost    üst katta Tahsin
//   sahine_kafa / sahine_soz / sahine_teslim      Şahin Reis Leyla'yı almaya gelince
//   dans / sarki_soyledi / kapiyi_izledi          boş sahne
//   pusula_kadir / pusula_leyla / pusula_sakli    Rüstem'in pusulası
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

export const bolum5 = {
  start: 'f1',
  nodes: {
    // ---------- Üst kat: Kadir Baba'nın hikâyesi ----------
    f1: { set: 'gazino_ust', bolum: 'Bölüm 5 · Kırk Bir Yıl Önce', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kırk bir yıl önce bu masada bir kadın satıldı. Bu gece, aynı masada, onu kimin satın aldığını öğreneceksin.'],
      [N, 'Ama Kadir Baba hikâyenin tam ortasında susacak ve susmasının sebebi, anlattığı her şeyden daha ağır gelecek.'],
      [N, 'Açık pencereden soğuk giriyor, perde hâlâ dışarı doğru uçuyor. Kadir Baba pencereyi kapatmıyor; sanki Rüstem’in çıktığı yolu açık tutmak istiyor.'],
      [N, 'Maça kızı yeşil çuhanın üstünde ve Kadir Baba onun karşısına oturmuş. Elini kâğıda uzatmıyor; kırk bir yıl önce bir kere uzatmıştı, o el ömrüne yetti.'],
      ['kadir', 'Otuz yaşındaydım. Hamaldım. İskelede çuval taşırdım, akşam buraya gelir arka masada bir çay içerdim. Mualla’yı dinlemek için. Bütün iskele onu dinlemek için gelirdi.'],
      ['kadir', 'Hüsnü zengindi. Ön masada otururdu. Ben arka masada. Bir gece bana bir çay ısmarladı. Neden dedim. Aynı şarkıda ağlıyoruz dedi. O geceden sonra ikimiz aynı şarkıda ağlayan iki adam olduk. Biri zengin, biri hamal.'],
      [N, 'Kadir Baba bunu anlatırken gülümsüyor. Onu on iki yılda böyle gülümserken yalnızca bir kere görmüştün; iskelede, sandığının başında, okuma bildiğini söylediğin sabah.'],
      ['kadir', 'Mualla’nın bir sözleşmesi vardı. Borcu vardı. İkisi de bir adamın elindeydi. Ambar o adamındı. İskele de. O adamın adını bu salonda kimse yüksek sesle söylemezdi.'],
      [N, 'Kadir Baba susup avucundaki tek cevizi masanın üstünde yuvarlıyor. Ceviz maça kızının kenarına çarpıp duruyor, sanki o da bu kâğıda saygı duyuyor.'],
      ['kadir', 'Kara Cemil. O kuş dün onu tanıdı. Kırk bir yıldır bir kuşun hafızası benimkinden temiz kalmış.', 'kadire_ferit'],
      ['kadir', 'Bu masada o adamla oynadık. Hüsnü Reis, ben ve o. Hüsnü tespihini ortaya koydu. Ben hiçbir şey koyamazdım; bende hiçbir şey yoktu. Ben de elimi koydum.'],
      ['kadir', 'Ve bu kâğıdı ben işaretledim. Tırnağımla. Kimse görmeden. Maça kızı kimdeyse, o kazanacaktı. Bende olacaktı.'],
      [N, 'Kadir Baba’nın sesi düz, ama sağ elinin başparmağı kırk bir yıl sonra hâlâ işaret parmağının tırnağına sürtünüyor. Hiç bırakılmamış bir alışkanlık.'],
      ['kadir', 'Neden işaretledim diye soracaksın. Sorma. Onu ben söylemem. Onu söylemesi gereken biri var. Kırk bir yıldır söylemedi. Ben de söylemedim.'],
      [N, 'Kadir Baba kalkıp pencereye gidiyor. Aşağıda arka sokak, yağmur borusu, ıslak taşlar; bir yerde bir köpek havlıyor.'],
      ['kadir', 'Rüstem’i bul. Kendi gitti mi, aldılar mı, bilmiyorum. İkisi de kötü. Ama birinden geri dönülür. Sabaha kadar kimseye söyleme demek isterdim. Diyemem. Şahin yedi günü saydı. Yedi günde yeğenim kaybolduysa, ilk bana bakar.'],
      [N, 'Kadir Baba dönüp sana bakıyor; paltosunu giymiş, şapkası elinde. Rüstem’i kiminle arayacaksın?']],
      ipucu: 'Bir kaybı herkese duyurmak onu hem aratır hem büyütür. Sessizce aramak onu küçük tutar ama yalnız bırakır. Yanına aldığın kişi, bu arayışın kime ait olacağını belirler.',
      choices: [
        { t: '“Şahin Reis’e haber verelim. Racon bunu ister. Saklarsak bozarız.”', to: 'f1r', set: 'arama_sahin', guven: { sahin: +1, kadir: -1 } },
        { t: '“Kimseye söylemeyelim Baba. Ben ve Hilmi. Sabaha kadar.”', to: 'f1r', set: 'arama_sessiz', guven: { kadir: +1 } },
        { t: '“Leyla’yı uyandırıyorum. Bu yokuşta benden iyi bakan biri varsa o.”', to: 'f1r', set: 'arama_leyla', guven: { leyla: +1 } }] },

    f1r: { set: 'gazino_ust', mood: 'gece', on: ['kadir', 'leyla?arama_leyla'], lines: [
      [N, 'Kadir Baba bir süre düşünüp telefonu kaldırıyor ve Şahin Reis’in numarasını yine ezberden çeviriyor. Bu sefer daha kısa konuşuyor: “Yeğenim kayıp. Senin evinde değilse, kimsenin evinde değil.”', 'arama_sahin'],
      [N, 'Kapatınca bir süre ahizeye bakıyor. “Yirmi yıl” diyor, “iki gecede iki telefon”; sonra şapkasını başına koyuyor.', 'arama_sahin'],
      [N, 'Kadir Baba başını sallayıp kapıda uyuyan iki adama bakıyor ve birini ayağının ucuyla dürtüyor; adam sıçrayarak uyanıyor. “Hilmi’ye söyle” diyor Kadir Baba, “arabayı arka sokağa getirsin, farları yakmasın.”', 'arama_sessiz'],
      [N, 'Leyla’nın kapısını çalıyorsun ve kapı hemen açılıyor; uyumamış. Elinde bir kitap, parmağı sayfaların arasında; seni görünce kitabı kapatıyor.', 'arama_leyla'],
      ['leyla', 'Rüstem mi? Pencereden mi? Bekle, ayakkabılarımı giyeyim. Bu sefer elimde taşımayacağım.', 'arama_leyla'],
      [N, 'Kadir Baba Leyla’ya, sonra sana bakıyor ve bir şey demiyor. Ama gözünün kenarında, bu gece ilk kez, küçük bir şey gülüyor.', 'arama_leyla'],
      [N, 'Merdivenin ortasındaki pencereden aşağı bakıyorsun. Kapının önündeki iki adam yine sırt sırta; biri öbürüne sigara uzatıyor, öbürü alıyor ve kimin adamının kime uzattığını bu karanlıkta seçemiyorsun. Belki de artık fark etmiyor.'],
      [N, 'Merdivenden inerken maça kızı aklından çıkmıyor: kırk bir yıl, bir tırnak, bir kadın. Ve onu söylemesi gereken biri; ama kim?']],
      next: 'f2' },

    // ---------- Arka sokak: iz ----------
    f2: { set: 'sokak', mood: 'yagmur', on: ['leyla?arama_leyla'], lines: [
      [N, 'Arka sokakta gece bir ara yağmur başlamış; ince, sinsi, insanın yüzüne değil ensesine yağan cinsten. Lambaların altında taşlar parlıyor.'],
      [N, 'Yağmur borusunun dibinde, çamurda bir ayakkabı izi var; pervazdaki izin eşi. Burnu yokuşun aşağısına, iskeleye dönük.'],
      [N, 'Leyla fenerle yere bakıyor, bir şey görüp eğiliyor. Parmaklarının arasında ıslak, buruşuk, yeşil bir kâğıt var: nane şekeri kâğıdı.', 'arama_leyla'],
      [N, 'Hilmi arabayı farları sönük, motoru rölantide, sokağın başında bekletiyor. Fenerin ışığında yerde yeşil bir kâğıt parlıyor: nane şekeri kâğıdı.', 'arama_sessiz'],
      [N, 'Şahin Reis’in iki adamı sokağın iki ucunu çoktan tutmuş. Biri fenerle yere bakıp sana yeşil, buruşuk bir kâğıt gösteriyor; nane şekeri.', 'arama_sahin'],
      [N, 'Bir tane daha, on adım aşağıda bir kapı eşiğinde; bir tane daha, bir çeşmenin taşında, özenle oraya konmuş gibi. Kâğıtlar yokuştan aşağı iniyor.'],
      [N, 'Yokuşun ortasında bir fırının kepengi yarı açık ve içeride hamur yoğuran bir çırak başını kaldırıp size bakıyor. “Gece biri koştu buradan” diyor sormanızı beklemeden, “ayakkabısının biri bağsızdı. Islık çalıyordu.”'],
      [N, 'Islık. Rüstem korkunca ıslık çalar; okulda müdürün odasına giderken de çalardı, hep aynı şarkıyı, hep yanlış.'],
      [N, 'Rüstem küçükken saklambaçta da böyle yapardı; kaybetmek istemezdi ama bulunmak isterdi. Ebe yeter ki onu bulsun diye arkasında şeker kâğıtları bırakırdı.'],
      [N, 'Rüstem’le dün kilitli odada nane şekeri paylaşmıştın. Şimdi aynı kâğıtlar sana yol gösteriyor; tam olarak sana.', 'rustem_seker'],
      [N, 'Rüstem dün yalnız kaldığınızda sana kasayı anlatmıştı. Şimdi kâğıtları yalnızca senin anlayacağın bir dille bırakmış.', 'rustem_yalniz'],
      [N, 'Rüstem’i Şahin Reis’e teslim etmeye razı olmuştun; belki de bu yüzden kaçtı. Ama yine de iz bırakmış; kime?', 'rustem_teslim'],
      [N, 'Son kâğıt yokuşun dibinde, iskelenin merdiveninin başında. Sonrası iskele, sonrası deniz; Rüstem buradan nereye gitti?'],
      [N, 'Merdivenin demir korkuluğuna ıslak, katlanmış, karton bir şey sıkıştırılmış. Açıyorsun: bir vapur bileti, KÖRFEZ VAPURLARI; tarih bugün, saat 03.10, kalkış Eski Ambar İskelesi.'],
      [N, 'Eski Ambar İskelesi. Ambar yanalı bir gün bile olmadı ve o iskeleye tarifede hiçbir vapur uğramaz; ama birileri bir bilet kesmiş.'],
      [N, 'Biletin arkasına kurşun kalemle, aceleyle bir şey çizilmiş: bir dümen. Körfez’in amblemi değil, bir çocuğun çizeceği gibi eğri; Rüstem zaten resim yapamazdı.'],
      [N, 'Bilet elinde ve yağmur karton biletin mürekkebini akıtmaya başlıyor. Ne yapacaksın?']],
      ipucu: 'Bu bilet ya bir kanıt ya bir yem. Kimin eline geçtiği, onu kimin okuyacağını; kimin okuduğu da Rüstem’in kime ait olacağını belirler.',
      choices: [
        { t: 'Bileti Kadir Baba’ya götür: “Yeğenin bir vapura binmiş.”', to: 'f2r', set: 'bilet_kadir', guven: { kadir: +1 } },
        { t: 'Bileti kuru bir mendile sar, iç cebine koy; kimseye gösterme', to: 'f2r', set: 'bilet_cepte', guven: { kadir: -1, leyla: +1 } },
        { t: 'İskeleye in; sabah ilk vapurun gişecisine bileti göster', to: 'f2r', set: 'bilet_iskele', guven: { sahin: +1 } }] },

    f2r: { set: 'sokak', mood: 'yagmur', on: ['kadir?bilet_kadir', 'leyla?arama_leyla'], lines: [
      [N, 'Kadir Baba bileti arabanın içinde, tavan lambasının altında uzun uzun okuyor. Sonra katlayıp cüzdanına, maça kızının yanına koyuyor ve yalnızca “Körfez” diyor; arabanın içi birden soğuyor.', 'bilet_kadir'],
      ['kadir', 'Kendi bindiyse bir sebebi var. Bindirdilerse bir bedeli var. İkisini de ben öderim.', 'bilet_kadir'],
      [N, 'Bileti mendile sarıyorsun ve iç cebinde, sözleşmenin ve cevizin yanında bir yer daha doluyor. Cebin bu yedi günde bir arşive dönüşüyor; yakında numara vermen gerekecek.', 'bilet_cepte'],
      [N, 'Leyla gördü ve hiçbir şey demedi. Ama yokuşu çıkarken elini bir an senin cebinin üstüne koydu; bir sırrı paylaşmak bazen yalnızca elini oraya koymaktır.', 'bilet_cepte'],
      [N, 'Sabah altıda gişe açılıyor; gişeci gözlüğü burnunun ucunda yaşlı bir adam. Bileti görünce yüzü değişiyor: “Bu bizim kocanın değil. Bu Beyaz Körfez’in. Özel sefer. Bunları ben kesmem; bunları kaptan keser.”', 'bilet_iskele'],
      ['nejat', 'Bana bakma evladım, ben bir şey bilmem. Ama Beyaz Körfez gece gelir gece gider. Çarkçısı bizim mahalleden. Adı Yusuf.', 'bilet_iskele'],
      [N, 'Gişecinin yanında sabah simidini almaya inmiş Nejat duruyor. Elindeki bilete bakıp hemen gözünü kaçırıyor ve gişeci ağzını açarken onu dirseğiyle dürtüyor.', 'bilet_iskele'],
      [N, 'Yağmur diniyor, yokuşun başında gazinonun yarım yanan tabelası sönüyor ve gün ağarıyor. Yedi günün ikincisi başladı.']],
      next: 'f3' },

    // ---------- Vestiyer: Saniye ----------
    f3: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saat dokuzda Saniye Hanım vestiyeri açıyor; ne geç ne erken, tam dokuz. Bir şeyi saat gibi bilmek, insanın içini bu günlerde bir yerinden rahatlatıyor.'],
      [N, 'On bir numarada lacivert mendil asılı, düğümü yerinde. Saniye Hanım geçerken parmağının ucuyla mendile dokunuyor; her sabah bir kere, bir mezar taşına dokunur gibi.', 'tespih_vestiyerde'],
      [N, 'Tezgâha eğildiğinde boynundaki tespih çıt diye tahtaya değiyor. Saniye Hanım sese, sonra sana bakıyor: “Ağır mı? Kehribar hafiftir. Ağır olan, taşıyanın aklındakidir.”', 'tespih_boynunda'],
      [N, 'On bir numara boş, tespih Şahin Reis’in göğsünde. Saniye Hanım yine de her sabahki gibi askıya bakıyor; kırk bir yıldır boş, bir gün daha boş.', 'tespih_sahinde'],
      [N, 'Tezgâhta fincan, yanında kâğıdına sarılı kesme şeker duruyor. Bu sefer ışık iyi ve kâğıdın köşesindeki mavi resmi seçebiliyorsun: bir dümen ve etrafında küçük harfler.'],
      [N, 'Dün Ferit kahvesinin yanındaki şekeri kâğıdıyla cebine koymuştu. Şimdi aynı şeker, aynı kâğıt Saniye Hanım’ın tezgâhında duruyor.', 'ferit_kayik'],
      [N, 'Dün Ferit kahvesinin yanındaki şekeri hiç düşünmeden kâğıdıyla cebine koymuştu. Bu tezgâhtaki şekerin kâğıdı da hiç açılmamış.', '!ferit_kayik'],
      [N, 'Salonun öbür ucunda Cevdet kafesinde gagasıyla bir leblebi kabuğunu çevirip duruyor. Kırk yıldır her sabah aynı saatte aynı şeyi yapıyor; Saniye Hanım’la Cevdet bu binanın iki saati.'],
      [N, 'Saniye Hanım defterini dünün sayfasında, sabahın boş satırında açıyor ve sonraki sayfa yok. Dikiş yerinde kâğıdın kırpıntıları kalmış; biri onu cetvelle, büyük bir dikkatle koparmış.'],
      ['saniye', 'Çay döktüm dedim ya. O sayfa yırtıldı. Kırk bir yıldır bir sayfa yırtmadım. Dün yırttım. Kendi elimle.', 'saniye_anahtar'],
      ['saniye', 'Vapurları yazmam dedim. Yazmadım. Ama dün gece kapıdan biri girdi. Onu yazmam gerekirdi. Yazmadım. Defterimin namusu bir sayfa eksildi.', 'saniye_sabah'],
      ['saniye', 'Mualla Hanım’ı sordun dün. Gece rüyama girdi. Kürkünü istedi. Ben de dolabı açtım, kürkü havalandırdım. Bahar değil, biliyorum. Ama istedi.', 'saniye_mualla'],
      [N, 'İki gece önce Saniye Hanım’a tezgâhın üstünden para uzatmıştın ve bugün sana bakışında hâlâ o paranın soğukluğu var. “Yine mi para evladım?” diyor gülümseyerek; gülümsemesi kırık.', 'saniye_para'],
      [N, 'İki gece önce taburede oturup Mualla Hanım’ın kürkünü sormuştun. Saniye Hanım bugün ilk çayı sen istemeden koyuyor; şekeri koymuyor, şekerini hiçbir zaman kimseye koymaz.', 'saniye_nazik'],
      [N, 'Saniye Hanım defterini kapatıp elinin altında tutuyor, gözü kapıda. Bir şeyi bekliyor gibi; bir kapının açılmasını ya da hiç açılmamasını.'],
      [N, 'Şeker tezgâhta, defter elinin altında, dolabın aralık kapağının ardında beyaz kürk. Neye uzanacaksın?']],
      ipucu: 'Kırk bir yıllık bir vestiyerde her şeyin bir askısı var. Senin uzandığın şey, Saniye Hanım’ın hangi askısını boşaltacağını belirler.',
      choices: [
        { t: 'Şekeri kâğıdıyla al: “Bunu hiç kullanmıyorsunuz. Kimin şekeri bu?”', to: 'f3r', set: 'seker_alindi', delil: 'seker_kagidi', guven: { kadir: +1 } },
        { t: '“Defterinizi açın Saniye Hanım. Barış gecesinin sayfasını göreyim.”', to: 'f3r', set: 'defter_sayfasi', delil: 'vestiyer_defteri', guven: { sahin: +1 }, if: '!delil_vestiyer_defteri' },
        { t: '“Kürkü giyen son kişi kimdi Saniye Hanım? Mualla Hanım’dan sonra?”', to: 'f3r', set: 'kurk_soruldu', guven: { leyla: +1 } }] },

    f3r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Şekeri alıyorsun ve Saniye Hanım’ın eli bir an havada kalıyor, şekere uzanacak gibi oluyor ama uzanmıyor. Kâğıtta mavi bir dümen, altında küçük harfler: KÖRFEZ VAPURLARI.', 'seker_alindi'],
      ['saniye', 'Vapurda verirler. Birine bir şey verirler, o da sana verir. Kırk bir yıldır kimin şekerini kimin cebine koyduğunu kim sorar evladım?', 'seker_alindi'],
      [N, 'Saniye Hanım bunu söylerken gözlerini kaçırmıyor, ama elleri defterin zaten düz olan kapağını düzeltmeye başlıyor.', 'seker_alindi'],
      [N, 'Saniye Hanım bir an düşünüp defteri geri açıyor ve barış gecesinin sayfası yerinde duruyor: “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı. 00.25: geri astı. Yakasını içe kıvırmış.”', 'defter_sayfasi'],
      ['saniye', 'O gece göstermedim. Bugün gösteriyorum. Rüstem kayıpmış. Kayıp bir adamın yerine bir sayfa konuşsun.', 'defter_sayfasi'],
      [N, 'Saniye Hanım dolaba bakıyor; kürkün yakası karanlıkta beyaz bir hilal gibi. “Kimse” diyor, “kırk bir yıldır kimse. Bir tek...”', 'kurk_soruldu'],
      ['saniye', 'Bir tek benim ağabeyim bir kere omzuna almıştı. O gece. Mualla Hanım gittikten sonra. Kürkü askıdan aldı, omzuna koydu, sonra yere attı. Ben aldım, geri astım. Ağabeyimi bir daha görmedim.', 'kurk_soruldu'],
      [N, 'Ağabeyim. Saniye Hanım bu kelimeyi söylediği anda dudaklarını kapatıyor; kırk bir yıldır bu tezgâhta hiç söylenmemiş bir kelime gibi.', 'kurk_soruldu'],
      [N, 'Saniye Hanım çayını bitirip fincanı tabağına ters kapatıyor; fal bakar gibi değil, bir kapıyı kapatır gibi. Bunu kırk bir yıldır her sabah mı yapıyor, yoksa bu sabah mı başladı, bilemiyorsun.'],
      [N, 'Kapının zili çalıyor ve Saniye Hanım irkiliyor; yalnızca Nejat, mahzenden sesleniyor: “Evladım, aşağı gel. Bir kâğıt geldi. Ben okuyamıyorum; okuyorum da anlayamıyorum.”']],
      next: 'f4' },

    // ---------- Mahzen: Nejat'ın kâğıdı ----------
    f4: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Mahzende gaz yağı kasası yerinde, dokuz şişeyle. Mavi Körfez’in taş dolu sandıkları hâlâ köşede, üst üste, kapakları yarı açık.'],
      [N, 'Şalter kutusunun kapağı kapalı ve kolun üstünde artık toz yok; barış gecesinden beri bu kutuya kaç el değdi, kimse bilmiyor. Ampulün sarı ışığı kutunun gri boyasında yorgun bir leke bırakıyor.'],
      [N, 'Nejat bir fıçının üstüne oturmuş, elinde mührü kırılmış resmî bir zarf. İçindeki kâğıt dizinin üstünde, parmakları kenarını buruşturup duruyor.'],
      ['nejat', 'Noterden. Bu sabah geldi. Diyor ki senetlerim artık Tahsin Bey’de değilmiş. Bir ay önce devredilmiş. Kime? Mavi Körfez’e.'],
      [N, 'Zarfın üstündeki pul yamuk yapıştırılmış ve Nejat onu düzeltmeye çalışmış; kenarı tırnakla kalkmış. Korkan bir adam her şeyi düzeltmeye çalışır, en çok da düzelmeyecek şeyleri.'],
      [N, 'Kâğıdı alıyorsun; resmî dil, kuru ve kısa. Alacaklı değişikliği: eski alacaklı Tahsin, yeni alacaklı Mavi Körfez Gayrimenkul; gazinonun rehni de onlarla birlikte gitmiş.'],
      ['nejat', 'Yani Yakamoz artık onun. O beyaz takımlının. Ben yalnızca içinde oturuyorum. Kiracı bile değilim. Misafirim.'],
      [N, 'Dün Nejat’a güvendiğini söylemiştin ve bugün bu kâğıdı kimseye değil, ilk sana gösteriyor.', 'nejat_guven'],
      [N, 'Dün Nejat’ı kasanın başında sıkıştırmıştın. Bugün kâğıdı yine de sana veriyor, ama ellerini hemen geri çekiyor; ısırılmaktan korkan biri gibi.', 'nejat_suclu'],
      [N, 'Dün Nejat’a susmasını söylemiştin ve susmuş; bu kâğıdı ne Kadir Baba’ya ne Saniye’ye göstermiş, yalnızca sana. Susmak bazen birini seçmektir.', 'nejat_sus'],
      [N, 'Taş dolu sandıklardan birinin yan yüzünde, kapağın altında, pirinç zımbayla çakılmış beyaz, yeni bir etiket var. Üstünde bir sigorta şirketinin adı, bir numara, SİGORTALIDIR yazısı ve değer hanesinde bir rakam.'],
      [N, 'Rakamı bir kere, bir daha okuyorsun. Bu bir ambar dolusu taşın değeri değil; bir ambar dolusu halının, ipeğin, gümüşün değeri.'],
      ['nejat', 'Taşa sigorta mı yapılır? Halam derdi ki, Nejat, insanlar en çok değersiz şeyleri sigortalatır. Değerli şeyleri saklarlar.'],
      [N, 'Nejat kâğıdı geri istiyor gibi elini uzatıp vazgeçiyor. Elinin içi titriyor, gazinonun yıllardır patlak duran ampulleri gibi; bir yanıyor, bir sönüyor.'],
      ['nejat', 'Ne yapayım ben şimdi? Ben bir gazinocuyum. Kırk yıl masa kurdum, masa topladım. Bana kimse ne yapacağımı söylemedi. Herkes ne yapmayacağımı söyledi.']],
      ipucu: 'Bu adamın elinde artık hiçbir şey yok; bir kâğıttan başka. O kâğıdı ona ne yaptırarak geri verdiğin, Nejat’ı bir tanığa, bir gözcüye ya da yalnızca rahatlamış bir adama çevirir.',
      choices: [
        { t: 'Noter kâğıdını katlayıp cebine koy: “Bu bende kalsın Nejat. Masaya ben getireceğim.”', to: 'f4r', set: 'senet_alindi', delil: 'senet_devri', guven: { kadir: +1 } },
        { t: '“Ferit’e git. Borcunu konuşmak istediğini söyle. Gözün kulağın ol.”', to: 'f4r', set: 'nejat_casus', guven: { sahin: +1 } },
        { t: 'Kâğıdı ona geri ver, elini omzuna koy: “Bu gazino senin. Kâğıt ne derse desin.”', to: 'f4r', set: 'nejat_rahat', guven: { leyla: +1 } }] },

    f4r: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Kâğıt cebinde ve Nejat, üstünden bir yük kalkmış gibi oturduğu fıçıda geriye yaslanıyor; fıçı gıcırdıyor. “Al” diyor, “bende kalsa kaybederdim. Ben her şeyi kaybederim.”', 'senet_alindi'],
      [N, 'Nejat’ın yüzü önce bembeyaz oluyor, sonra yavaş yavaş, içeriden bir yerden renk geliyor. “Göz” diyor, “kulak. Kırk yıldır bu salonda göz kulak oldum. Bir kere de işe yarasın.”', 'nejat_casus'],
      ['nejat', 'Ama korkarsam? Korkunca terlerim. O beyaz takımlı terimi görür.', 'nejat_casus'],
      [N, '“Terle Nejat” diyorsun, “borçlu adam terler. Terlemezsen şüphelenir.” Nejat bir an sana bakıyor ve bu iki gecede ilk kez kahkahayla gülüyor; terlemekte üstüne yoktur, sonunda bir yeteneği işe yarayacak.', 'nejat_casus'],
      [N, 'Kâğıdı geri veriyorsun. Nejat onu yırtmadan katlayıp önlüğünün cebine koyuyor ve elini omzunda hissedince başını eğiyor.', 'nejat_rahat'],
      ['nejat', 'Benim gazinom. Kimse bunu kırk yıldır söylemedi. Halam bile. Halam derdi ki, Nejat, gazino kimsenin değildir, gazino sahnenindir.', 'nejat_rahat'],
      [N, 'Nejat fıçıdan kalkıp taş dolu sandıklardan birinin kapağını çekiçle değil, avucuyla, usulca, bir tabutun kapağı gibi kapatıyor. “Taşlar” diyor, “iskelenin dibinden. Çocukken bunlarla kale yapardık.”'],
      [N, 'Sandıktaki sigorta etiketine bir kere daha bakıp numarayı aklına yazıyorsun. Bir rakam, bir şirket ve bir tarih: yangından altı gün önce.'],
      [N, 'Merdivenin başından Kadir Baba’nın adamının sesi geliyor: “Tahsin Bey geldi. Şahin Reis yolladı. Üst kata çıktı. Seni istiyor.”']],
      next: 'f5' },

    // ---------- Üst kat: Tahsin ----------
    f5: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin üst kattaki odada, yeşil çuhanın başında oturuyor. Önünde kendi siyah meşin kaplı defteri, bir kalem ve Nejat’ın odasındaki bütün eşyaların listesi var.'],
      [N, 'Şahin Reis onu buraya envanter tutsun diye yollamış; gazinonun her şeyi yedi gün boyunca sayılacak, kimse bir şey kaçırmasın diye. Tahsin sayıyor: sandalyeler, kadehler, ampuller; belki de yalnızca saymak iyi geldiği için.'],
      [N, 'Tahsin’in yeleğinin zincirinde puro makası yok, zincirin ucu boşlukta sallanıyor. Makas o gece masada istendiğinden beri Şahin Reis’te.', 'makas_acik'],
      [N, 'Puro dudaklarında, ısırıyor. Kalemin ucu kâğıtta duruyor; bir rakam yazmaya başlamış ama bitirmemiş.'],
      ['tahsin', 'Kâtip sayar evladım. Bir şeyi korkutan şey sayılamamasıdır. Bir bina yandı. Kaç sandık yandı? Kaç taş? Kaç kâğıt? Bilmiyorum. Kırk yılda ilk kez bir hesabı bilmiyorum.'],
      ['tahsin', 'Rüstem kaybolmuş. Duydum. Kaybolmadı. Kaybettirildi. Biri bana da bir pusula yolladı bu sabah. Bir kâğıt kayık. Ağzında tek kelime: “Sus.”'],
      [N, 'Duvardaki fotoğrafın camında Tahsin’in yansıması var. Fotoğrafta garsonların arasında elinde tepsiyle, gözü ön masada, on yaşında bir çocuk duruyor; Tahsin yansımasıyla o çocuğun üst üste bindiğini görmüyor, sen görüyorsun.'],
      [N, 'Tahsin yeleğinin cebinden peçeteden bir kayık çıkarıp çuhaya koyuyor. Katlanışı, dün senin önüne konan kayığınkiyle tıpatıp aynı.'],
      [N, 'Cebindeki kayıkla da aynı; Ferit dün sana da bir tane bırakmıştı. Bir dil gibi: aynı harfler, başka cümleler.', 'ferit_kayik'],
      ['tahsin', 'Zarfımı almıştın. Hâlâ sende mi? Belki bir gün o zarfın sana ne kadara mal olduğunu konuşuruz.', 'tahsin_oyun'],
      ['tahsin', 'Rüstem sana kasayı anlattı mı? Anlattı. Biliyorum. Rüstem her şeyi anlatır; anlatmadığı şeyi de yüzünden okursun.', 'rustem_yalniz'],
      [N, 'Tahsin gözlüğünü çıkarıp siliyor, sonra tekrar takmıyor, masanın üstüne koyuyor. Gözlüksüz gözleri seni bulanık görüyor ama bakmaktan vazgeçmiyor.'],
      ['tahsin', 'Kâtip her belgenin bir suretini saklar. Bunu ağabeyim bile bilmez. Kâtiplerin kendi kasası vardır. Ambarın kasasından ne çıktıysa, bir sureti bir yerde duruyor. Belki. Belki yanmıştır.'],
      [N, 'Puroyu ağzından alıyor; ucunda dişlerinin izi derin ve yeni. Bu gece çok ısırmış.'],
      [N, 'Tahsin sana bir kapı aralıyor ama ardında ne olduğunu söylemiyor. Ne yapacaksın?']],
      ipucu: 'Korkan bir kâtip ya hesap verir ya hesap sorar ya da birine sığınır. Senin sesinin tonu, Tahsin’in hangi kapıyı sana açacağını ya da hangisini kapatacağını belirler.',
      choices: [
        { t: '“Sureti istiyorum Tahsin Bey. Yedi gün dolmadan.”', to: 'f5r', set: 'tahsin_suret', guven: { sahin: +1 } },
        { t: 'Kâğıttan kayığı ezip önüne at: “Rüstem’e bir şey olursa, ilk sizi ararım.”', to: 'f5r', set: 'tahsin_tehdit', guven: { kadir: +1, sahin: -1 } },
        { t: '“Siz de korkuyorsunuz. İkimiz de aynı adamdan. Bir çay içelim mi?”', to: 'f5r', set: 'tahsin_dost', guven: { leyla: +1 } }] },

    f5r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin kalemini kâğıda koyup bir rakam yazıyor, yedi, ve altını çiziyor. “Yedi gün dolmadan” diyor, “bir kâtibin en sevdiği şey son tarihtir. Peki. Düşüneceğim. Düşünmek bedava değil ama.”', 'tahsin_suret'],
      [N, 'Ezilmiş kayık çuhanın üstünde duruyor. Tahsin ona, sonra sana bakıyor: “Sen de onlara benziyorsun. İki ailenin bütün erkekleri, korkunca bağırır.” Ama kalemi tutan eli titriyor.', 'tahsin_tehdit'],
      ['tahsin', 'Rüstem’e bir şey olmayacak. Olursa, ilk ben ölürüm. Bu hesabı da bil.', 'tahsin_tehdit'],
      [N, 'Tahsin bir süre sana bakıp gülmek de olabilecek kısa, kuru bir ses çıkarıyor. “Çay” diyor, “kırk yıldır kimse bana çay teklif etmedi. Hep ben ısmarladım.”', 'tahsin_dost'],
      [N, 'Çayı aşağıdan getirtiyorsun ve Tahsin bardağı, Leyla’nın iskelede tuttuğu gibi, iki eliyle tutuyor. Bir süre ikiniz de konuşmuyorsunuz; sonra Tahsin bardağa bakarak bir şey söylüyor.', 'tahsin_dost'],
      ['tahsin', 'Babam beni hiç sevmedi. Ağabeyimi sevdi. Ben hesabı sevdim; hesap beni sevdi. Sonra bir adam geldi, dedi ki hesap seni zengin edecek. Hesap beni bu odaya getirdi.', 'tahsin_dost'],
      [N, 'Aşağıdan, salondan bir ses yükseliyor: kapı, ağır adımlar ve bütün binayı dolduran o kalın ses. “Leyla!”'],
      [N, 'Tahsin bardağı bırakıp gözlüğünü takıyor ve yeniden kâtip oluyor. “Ağabeyim” diyor, “kızını almaya geldi.”']],
      next: 'f6' },

    // ---------- Salon: Şahin Reis ----------
    f6: { set: 'gazino', on: ['sahin', 'leyla'], lines: [
      [N, 'Salonun ortasında, paltosu yine sırtında, arkasında iki adamla Şahin Reis duruyor. Leyla merdivenin başında, bir basamak yukarıda; babasıyla aynı boyda durmak için.'],
      [N, 'Şahin Reis’e Rüstem’in kaybolduğunu sen haber vermiş, raconu bozmamıştın. Şahin Reis bu sabah buraya bunu da bilerek geldi.', 'arama_sahin'],
      [N, 'Şahin Reis Rüstem’in kaybolduğunu senden değil, sokakta kendi adamlarından duydu. Yüzü bu yüzden iki gecedir olduğundan da sert.', 'arama_sessiz'],
      ['sahin', 'Bir adam kayboldu. Bir ambar yandı. Bir vapur gece geldi, gece gitti. Kızım bu binada kalmayacak.'],
      ['leyla', 'Kefilim baba. Kefil, kefil olduğu kişinin yanından ayrılmaz. Sen öğrettin.'],
      ['sahin', 'Ben sana kefaleti öğrettim. Ateşi öğretmedim. Dün sabah ateşin içine yürüyordun.'],
      [N, 'Dün sabah Leyla’yı ateşin önünden sen çekmiştin ve Şahin Reis bunu biliyor. Sana bakarken bunu da hesaba katıyor; kızgınlığının bir köşesinde bir borç duruyor.', 'leylayi_tuttu'],
      [N, 'Dün sabah iki ailenin adamlarını aynı kovaya sen dizmiştin ve Şahin Reis zincirin sonundaydı. Bugün sana bakışı, bir kovayı elden ele vermiş birinin bakışı.', 'kova_zinciri'],
      [N, 'Leyla’nın omuzlarında senin ceketin var. Şahin Reis kendi kızının omzunda karşı tarafın sağ kolunun ceketini görüyor ve yüzündeki bütün çizgiler aynı anda derinleşiyor.', 'ceket_leylada'],
      [N, 'Dün Leyla’ya Ferit’i, her şeyiyle sormuştun. Leyla babasına bakarken bir an sana da bakıyor, sonra gözlerini çekiyor; yarası hâlâ taze.', 'leyla_ferit'],
      [N, 'Şahin Reis bir sandalyeyi kendi eliyle çevirip oturuyor. Bu salonda yirmi yıl sonra ilk kez oturduğu sandalye masanın değil, sahnenin önündeki; Mualla Hanım’a en yakın masanın.'],
      ['sahin', 'Ferit denen adam bu sabah bana geldi. Kızınızı yemeğe davet etmek istiyorum dedi. Kırk bir yıllık bir hesabı kapatmak istiyorum dedi. Hangi hesap dedim. Babanızın hesabı dedi.'],
      [N, 'Leyla basamağın kenarını tutuyor, parmak boğumları beyaz. Babasına bağırmıyor, bağırmayı hiç öğrenmemiş bir evin kızı; ama gitmiyor da.'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor. Kararını vermiş.'],
      ['sahin', 'Leyla benimle geliyor. Sen de, Kadir’in sağ kolu, bir şey söyleyeceksen şimdi söyle. Yedi gün bitmeden bir daha kızımın yanında sesini duymayacağım.'],
      [N, 'Leyla basamakta, babası salonun ortasında ve ikisi de sana bakıyor. Ne söyleyeceksin?']],
      ipucu: 'Bir babanın karşısında kızını savunmak, ona meydan okumak ya da ona söz vermek; üçü de aynı cümleyle başlar. Ama Şahin Reis yalnızca birini affeder, biriyle pazarlık eder, birini hiç unutmaz.',
      choices: [
        { t: '“Leyla’yı götüremezsiniz Reis. Kendisi kalmak istiyor. Bu kez sözü o söyler.”', to: 'f6r', set: 'sahine_kafa', guven: { leyla: +1, sahin: -1 } },
        { t: '“Söz veriyorum Reis. Bu yedi gün kızınızın tek saçına zarar gelmeyecek.”', to: 'f6r', set: 'sahine_soz', guven: { sahin: +1 } },
        { t: 'Leyla’ya dön: “Babanla git. Yedi gün sonra masada görüşürüz.”', to: 'f6r', set: 'sahine_teslim', guven: { sahin: +1, leyla: -1 } }] },

    f6r: { set: 'gazino', on: ['sahin', 'leyla'], lines: [
      [N, 'Şahin Reis’in adamları bir adım öne çıkıyor ama Şahin Reis elini kaldırıp onları durduruyor. Sana uzun uzun, sonra kızına bakıyor.', 'sahine_kafa'],
      ['sahin', 'Annen de böyleydi. Sözü kendi söylerdi. Peki. Kal. Ama kapıdaki adam benim adamım. Her gece kapında olacak.', 'sahine_kafa'],
      [N, 'Leyla merdivenden inmiyor, ama babası dönüp kapıya yürürken arkasından yalnızca “Baba” diyor. Şahin Reis kapıda duruyor, dönmüyor: “Akşam yemeğini yiyin. İkiniz de.”', 'sahine_kafa'],
      [N, 'Şahin Reis bir süre sessiz kalıp elini uzatıyor ve sıkıyorsun. Eli kuru, sert; avucunun içi yaşlı bir denizcininki gibi nasırlı.', 'sahine_soz'],
      ['sahin', 'Yirmi yıl önce bu salonda bir adam bana söz verdi. Sözünü tuttu. Ben tutmadım. Sen tutarsan, iki adamın sözünü birden tutmuş olursun.', 'sahine_soz'],
      [N, 'Kim o adam diye soramıyorsun; Şahin Reis çoktan kapıda. Leyla merdivende kalıyor ve babası onu almadan gidiyor.', 'sahine_soz'],
      [N, 'Leyla’nın yüzünde bir şey kapanıyor ve merdivenden iniyor. Yanından geçerken omzu omzuna değmiyor; özenle değmiyor, ve babasının arkasından çıkıyor.', 'sahine_teslim'],
      [N, 'Kapıda bir an duruyor ama dönmüyor. Yalnızca “Ceketin” diyor, ceketini omzundan alıp en yakın sandalyenin arkasına asıyor ve gidiyor.', 'sahine_teslim'],
      [N, 'Kapı kapanıyor, salon boşalıyor. Cevdet kafesinde tek ayağının üstünde, başı kapıya dönük, Leyla’nın gittiği yere bakıyor.', 'sahine_teslim'],
      [N, 'Öğleden sonra gazino yine sessiz. Salonun penceresinden deniz görünüyor ve ortasında hâlâ beyaz bir nokta var; Beyaz Körfez gitmiyor, bir dinleyici gibi bekliyor.']],
      next: 'f6b' },

    // ---------- Salon, akşamüstü: Komiser Halit ----------
    f6b: { set: 'gazino', on: ['halit', 'nejat'], lines: [
      [N, 'Akşamüstü kapı yeniden açılıyor, bu sefer ağır ve sabırlı bir adımla. Fötr şapka, kulağın arkasında kalem, koltuğun altında termos: Komiser Halit.'],
      [N, 'Komiser tezgâhın önündeki tabureye oturup şapkasını dizine koyuyor. Nejat ona çay getirmeye davranıyor ama Komiser termosunu gösteriyor; kendi çayını içer, kimsenin çayını içmez.'],
      ['halit', 'İtfaiyenin ilk bulguları geldi. Resmî değil. Resmî olanı bir hafta sürer. Ama itfaiye amiri benim eski komşum. Kahvesini benim evimde içer.'],
      ['halit', 'Yangın tek yerden başlamamış. Üç yerden. Aynı anda. Kapının dibinden, sandıkların arasından, bir de arka pencerenin altından. Üç yer, üç şişe. Lambayla bir ilgisi yok.'],
      [N, 'Üç yer, üç şişe; mahzendeki kasada da üç yuva boş. Nejat’ın elindeki tepsi bir kere sarsılıyor ve bardak tabağında tınlıyor.'],
      [N, 'Ambarın eşiğinden aldığın yarı erimiş şişe aklında; etiketi ve bezi. Üç şişeden biri.', 'ambara_girdi'],
      [N, 'Komiser’e iskelede Ferit’in vapurunu yazdırmıştın ve şimdi defterini açıp o sayfayı gösteriyor: “Beyaz Körfez. Yazıldı.” Altında yeni bir satır var: “Seyir defteri istendi. Henüz gelmedi.”', 'ferit_polise'],
      ['halit', 'Yirmi yıl önce de bu salonda bir tutanak yazdım. Bir masa devrildi, bir adam yaralandı, kimse şikâyetçi olmadı. Ama tutanakta bir şey yazdım ki kimse okumadı. Yerde bir iskambil kâğıdı vardı. Biri onu birinin yüzüne fırlatmıştı.'],
      [N, 'Bunu dinlerken yüzün değişmiş olmalı, çünkü Komiser sana bakıp kalemini kulağının arkasından alıyor ve ucunu diliyle ıslatıyor.'],
      ['halit', 'Bir şey biliyorsun. Söylemek zorunda değilsin. Ben de sormak zorunda değilim. Ama emekliliğime bir yıl var ve ben bu semtte bir dosyayı yarım bırakmadan gitmek istemiyorum.'],
      [N, 'Ceketinin iç cebinde maça kızı, aklında bir sigorta etiketinin numarası, Komiser’in kalemi kâğıtta. Ne vereceksin?']],
      ipucu: 'Bir polise verdiğin şey bir daha senin olmaz; ama başka bir kapıyı açar. Neyi verdiğin, bu yaşlı adamın hangi dosyayı açacağını belirler.',
      choices: [
        { t: 'Sigorta etiketinin numarasını söyle: “Taşa sigorta yapılmış Komiserim. Yangından altı gün önce.”', to: 'f6c', set: 'halite_sigorta', guven: { sahin: +1 } },
        { t: 'Maça kızını tezgâha koy: “Yirmi yıl önce yere düşen kâğıt bu muydu?”', to: 'f6c', set: 'halite_kart', guven: { kadir: -1 } },
        { t: '“Bir şey bilmiyorum Komiserim. Bildiğim gün ilk size gelirim.”', to: 'f6c', set: 'halit_bekle', guven: { kadir: +1 } }] },

    f6c: { set: 'gazino', on: ['halit'], lines: [
      [N, 'Komiser numarayı her rakamı iki kere kontrol ederek yavaşça yazıp defterini kapatıyor. “Sigortacı” diyor, “sigortacılar polisten hızlı koşar, paranın kokusunu alırlar. Bakarız.”', 'halite_sigorta'],
      ['halit', 'Poliçenin bir sureti sigortacıda olur, bir sureti de alıcıda. Alıcı kimse onun yanında. Ama alıcının kapısını ben çalarsam kapı kapanır. Sen çalarsan belki aralanır.', 'halite_sigorta'],
      [N, 'Komiser kâğıdı eline almadan eğilip uzun süre bakıyor; köşedeki çentiğe. Sonra doğrulup şapkasını başına koyuyor.', 'halite_kart'],
      ['halit', 'Bu değil. O kâğıt kupa ikilisiydi. Ama aynı desteden. Aynı arka yüz, aynı yıpranmışlık. Demek ki deste hâlâ bir yerde duruyor. Kırk bir yıllık bir deste.', 'halite_kart'],
      [N, 'Kadir Baba’nın kâğıdını bir polisin önüne koydun ve bu haber yokuşun başına senden önce varacak. Bu semtte her şey bir yere varır; genelde de yanlış kişiye.', 'halite_kart'],
      [N, 'Komiser başını sallıyor: “İyi. Bilmeyen adam iyi uyur. Ama sen uyumuyorsun, gözlerinden belli.” Termosunu alıyor.', 'halit_bekle'],
      [N, 'Komiser kapıda durup kafesteki Cevdet’e bakıyor, Cevdet de ona. “Yirmi yıl önce de buradaydın” diyor Komiser papağana, “tanığım sensin aslında. Bir konuşsan.”'],
      [N, 'Cevdet konuşmuyor ve Komiser çıkıyor. Kapının camında önce batan güneşin kızıllığı, sonra yavaş yavaş mor bir karanlık beliriyor.']],
      next: 'f7' },

    // ---------- Boş sahne: plak ----------
    f7: { set: 'gazino', mood: 'gece', on: ['leyla', 'nejat'], lines: [
      [N, 'Akşam salon karanlık, sahne ışıklarından yalnızca biri yanıyor; Nejat açık unutmuş ya da bilerek açık bırakmış.'],
      [N, 'Pikabın yanında Mualla Hanım’ın plak kabı duruyor, barış gecesi karanlıkta çalan plağın kabı. Nejat onu yerine koymamış ve kabın kenarı sahne ışığında parlıyor.'],
      [N, 'Leyla sahnenin kenarında oturuyor; ayakkabıları yine çıkık, bacakları sahneden aşağı sarkıyor. Elindeki plağın arka yüzüne bakıyor.', '!sahine_teslim'],
      [N, 'Leyla gitti, ama sahnenin kenarı sanki onun ayakkabılarını bekliyor. Sonra kapı açılıyor ve Leyla giriyor; babasının arabasından inip yokuşu yürüyerek çıkmış, “Ayakkabılarımı unuttum” diyor, ayakkabıları ayağında.', 'sahine_teslim'],
      [N, 'Leyla plağı alıp ışığa tutuyor; arka yüzdeki etikette el yazısıyla şarkının adı var. Okuyor ve yüzü bir an kıpırdamıyor.'],
      ['leyla', '“Mavi Körfez.” Bu şarkının adı Mavi Körfez’miş. Annem söylerdi. Hep ilk dörtlüğünü. Gerisini bilmezdi. Babam ona bu şarkıyı söyleme derdi; neden, söylemezdi.'],
      [N, 'Mavi Körfez: bir şirketin adı, bir sözleşmenin alıcısı, bir yangının sahibi. Ve kırk bir yıl önce bu sahnede söylenmiş bir şarkı.'],
      [N, 'Barış gecesi uydurduğun dizeleri Leyla hatırlıyor. Plağın kenarını parmağıyla okşarken dudaklarında o uydurma dize dolaşıyor.', 'leyla_sarki'],
      ['nejat', 'Halamın en sevdiği şarkıydı. Son gece de bunu söyledi. Son kez. Sonra herkes ayağa kalktı. Ben dokuz yaşındaydım. Sahnenin altından izledim.'],
      [N, 'Nejat plağı pikaba koyup iğneyi bırakıyor. Önce bir hışırtı, sonra bir ud, sonra bir ses; kırk bir yıllık, biraz çatlak, biraz deniz kokan bir ses.'],
      [N, 'Kafeste Cevdet başını kaldırıp tüylerini kabartıyor ve şarkıya ıslıkla, ilk notadan, hiç şaşırmadan katılıyor. Kırk yıldır bu şarkıyı bekliyormuş gibi.'],
      [N, 'Cevdet’e iki gece önce leblebi uzatmıştın. Şimdi şarkının ortasında sana dönüp başını sallıyor; tempo tutar gibi.', 'cevdet_dost'],
      [N, 'Salonun kapısının camında bir an bir gölge geçiyor ama kimse dikkat etmiyor. Şarkı her şeyin üstüne bir örtü gibi iniyor.'],
      [N, 'Leyla sahneden inip sahne ışığının çemberinde duruyor ve bir kolunu açıyor; sana değil, havaya, şarkının ritmine.'],
      [N, 'Leyla’nın yüzüne sahne ışığı vuruyor ve gözlerinin altındaki yorgunluk bu ışıkta görünmüyor; sahnenin ışığı insanları olduklarından birkaç yaş genç gösterir. Mualla Hanım da bunu bilirmiş.'],
      ['leyla', 'Annem bu şarkıda dans ederdi. Mutfakta. Babam görmesin diye. Bir kere gördü. Bir şey demedi. Mutfaktan çıktı.'],
      [N, 'Şarkı nakarata geliyor, Leyla’nın kolu hâlâ havada, gözleri sende. Nejat pikabın başında, sırtı size dönük, bilerek dönük; ne yapacaksın?']],
      ipucu: 'Bir şarkı herkese başka bir şey hatırlatır. Senin ona ne yaptığın, Leyla’ya bu şarkıyı bundan sonra kimle hatırlayacağını söyler.',
      choices: [
        { t: 'Işık çemberine gir, Leyla’nın havada kalan elini tut', to: 'f7r', set: 'dans', guven: { leyla: +1 } },
        { t: 'Nakaratı mırıldan; kırık sesinle, Cevdet’le birlikte', to: 'f7r', set: 'sarki_soyledi', guven: { leyla: +1, kadir: -1 } },
        { t: 'Kapıya dön, karanlık sokağa bak: “Biri dinliyor Leyla.”', to: 'f7r', set: 'kapiyi_izledi', guven: { kadir: +1, leyla: -1 } }] },

    f7r: { set: 'gazino', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Elini tutuyorsun ve Leyla’nın parmakları seninkilerin arasına kendiliğinden yerleşiyor. Sahne ışığının çemberi küçük; içinde ikinizden başka kimseye yer yok.', 'dans'],
      [N, 'Dans etmeyi bilmiyorsun, Leyla biliyor; ağırlığını senin omzuna verip adımları o atıyor, bir, iki, bir, iki. Nejat pikabın başında burnunu çekiyor ama arkasını dönmüyor.', 'dans'],
      ['leyla', 'Ayağıma bastın. İki kere. Annem de babamın ayağına basardı. Babam hiç söylemezdi.', 'dans'],
      [N, 'Nakaratı mırıldanıyorsun ve sesin kötü, bunu biliyorsun. Leyla önce dudaklarıyla, sonra omuzlarıyla gülmeye başlıyor, sonra o da katılıyor ve Cevdet ikinizden de yüksek sesle söylüyor; üçlü bir koro, biri tüylü.', 'sarki_soyledi'],
      ['leyla', 'Sözler yanlış. Hepsi. Ama melodiyi tutturdun. Annem de sözleri hep yanlış söylerdi.', 'sarki_soyledi'],
      [N, 'Kapıya dönüyorsun ve Leyla’nın kolu havada kalıp yavaşça iniyor. Sokak karanlık; bir sigaranın ucu, bir gölge ve gölge hızla köşeyi dönüyor.', 'kapiyi_izledi'],
      ['leyla', 'Haklısın. Hep biri dinliyor. Bu şehirde iki kişi bir şarkıda bile yalnız kalamıyor.', 'kapiyi_izledi'],
      [N, 'Şarkının son dizesinde Mualla Hanım’ın sesi bir yerde kırılıyor; plakta bir çizik mi, sesin kendisi mi, anlamıyorsun. Leyla da duyuyor ve başını o kırık sese doğru çeviriyor.'],
      ['leyla', 'Burada ağlamış. Duyuyor musun? Son dizede. Kimse duymamış bunu. Kırk bir yıl.'],
      [N, 'Plak bitiyor ve iğne son çizgide dönüp duruyor, hışırtı, hışırtı. Nejat kaldırmıyor, kimse kaldırmıyor; bir süre bu hışırtı salondaki tek ses oluyor.'],
      [N, 'Sonra kapı hızlı ve kısa, üç kere vuruluyor. Nejat açıyor ama kapıda kimse yok; eşikte yalnızca katlanmış, ıslak bir kâğıt duruyor.']],
      next: 'f8' },

    // ---------- Arka sokak: pusula ----------
    f8: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Kâğıdı açıyorsun: bir defterden koparılmış kareli bir sayfa, kurşun kalem, eğri ve aceleci harfler. Rüstem’in yazısı; Rüstem okulda hep yazısından çakardı.'],
      [N, 'Sokağa çıkıyorsun ama kapıyı kim vurduysa çoktan gitmiş. Yokuşun aşağısında ayakkabıları büyük, adımları küçük bir çocuk koşuyor; birinin yolladığı bir çocuk.'],
      [N, 'Sokak lambasının altında okuyorsun: “Kuzum. Beni arama. İyiyim. Şimdilik. Kasadan çıkan kâğıtlar Tahsin’de değil artık. Tahsin birine emanet etti. Halaya sor. Hala her şeyi bilir. Nane şekerlerini topla, yere çöp atmak ayıp. R.”'],
      [N, 'Halaya sor; ama kimin halası? Rüstem’in halası yok, Kadir Baba’nın kız kardeşi onun annesi; Nejat’ın halası Mualla Hanım ise kırk bir yıldır yok.'],
      [N, 'Kareli sayfa, kurşun kalem ve cetvelle, dikkatle koparılmış bir kenar. Bir yerden tanıdık geliyor; bir defterden.'],
      [N, 'Kareli sayfa. Bu sabah Saniye Hanım’ın defterinde koparılmış bir sayfanın dikiş yerini, cetvelle, dikkatle bırakılmış kırpıntıları görmüştün.', 'saniye_anahtar'],
      [N, 'Rüstem dün sana kasayı anlatmıştı: Tahsin açmış, kâğıtları saklamış. Şimdi Tahsin’in onları da elinden çıkardığını söylüyor; bir kâtip bir kâğıdı kime emanet eder?', 'rustem_yalniz'],
      [N, 'Kulağında Ferit’in sesi yankılanıyor: babamın da böyle bir sağ kolu olsaydı. Ferit’in babası, kırk bir yıl ve bir hala.', 'ferit_ret'],
      [N, 'Leyla omzunun üstünden okuyor, nefesi ensende ılık. “Hala” diyor, “bu şehirde herkesin bir halası var. Ama herkesin halası her şeyi bilmez.”'],
      [N, 'Kâğıdın kenarında bir leke var; kahve mi, pas mı, deniz suyu mu, bu ışıkta anlaşılmıyor. Kâğıt bir yerde ıslanmış, kurumuş, yeniden ıslanmış; bir gemide yazılmış gibi.'],
      [N, 'Pusulanın en altında, imzanın yanında yine o eğri dümen çizili; bilet kartının arkasındakinin aynısı. Rüstem bir şeyi iki kere çizdiyse, ona bakmanı istiyor demektir; resim yeteneği yok, ama ısrarı var.'],
      ['leyla', 'Bunu kime göstereceksin? Kadir Baba’ya gösterirsen yeğeninin hâlâ yaşadığını bilir. Ama başkası da bilir. Kimseye göstermezsen, bu kâğıt yalnızca ikimizin olur.'],
      [N, 'Yokuşun başında bir motor sesi duyuluyor ve bir araba farlarını yakmadan duruyor; kimin olduğu belli değil. Kâğıt elinde; ne yapacaksın?']],
      ipucu: 'Bir pusula yalnızca okunmaz; kime gösterildiğiyle bir mektuba ya da bir tuzağa dönüşür. Kimin bildiği, Rüstem’i kimin arayacağını ve kimin bekleyeceğini belirler.',
      choices: [
        { t: 'Kadir Baba’ya yolla: “Yeğenin yaşıyor Baba. Sabret.”', to: 'f8r', set: 'pusula_kadir', guven: { kadir: +1 } },
        { t: 'Pusulayı Leyla’nın avucuna kapat: “Senin elin benimkinden temiz. Sende dursun.”', to: 'f8r', set: 'pusula_leyla', guven: { leyla: +1 } },
        { t: 'Pusulayı katla, ayakkabının içine, tabanın altına koy', to: 'f8r', set: 'pusula_sakli', guven: { sahin: +1 } }] },

    f8r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Hilmi’yi çağırıyorsun ve yaşlı şoför pusulayı paltosunun içine koyup başını sallıyor. Yarım saat sonra eli boş dönüyor: “Baba okudu. Bir şey demedi. Ağladı mı, bilmiyorum. Pencereye döndü.”', 'pusula_kadir'],
      [N, 'Pusulayı Leyla’nın avucuna koyuyorsun. Leyla avucunu kapatıp kapalı avucunu bir an göğsüne bastırıyor, sonra sözleşmeyi koyduğu paltosunun iç cebine yerleştiriyor.', 'pusula_leyla'],
      ['leyla', 'İki gecedir cebime koyduğum her kâğıt bir ateş. Bu da öyle. Ama bunu ben taşırım.', 'pusula_leyla'],
      [N, 'Ayakkabını çıkarıp pusulayı tabanın altına yerleştiriyorsun. Leyla bunu izliyor ve kahkahasını eliyle bastırıyor: “Ayakkabı boyacısı. Her şeyi ayakkabıda saklar.”', 'pusula_sakli'],
      [N, 'Rüzgâr dönüyor ve denizden yangın yerinin, ıslak külün, yanmış katranın kokusu geliyor. Leyla burnunu kırıştırıyor: “Bu koku bir hafta çıkmaz. Floransa’da bir atölye yanmıştı; bir yıl çıkmadı.”'],
      [N, 'Yokuşun başındaki araba farlarını yakıp dönüyor ve gidiyor; kimin olduğunu göremiyorsun. Leyla elini koluna koyuyor ve içeri giriyorsunuz.'],
      [N, 'Salonda Nejat ışıkları tek tek söndürüyor. Avizeyi en sona bırakıyor ve kolu indirmeden önce bütün ampullerin yandığı bu avizeye bir an bakıyor, bir daha göremeyecekmiş gibi.'],
      [N, 'Gece yarısı Leyla odasına çıkıyor. Kapıda durup sana dönüyor, bir şey söyleyecekken vazgeçiyor ve yalnızca “İyi geceler” diyor; iki kelime, ama yirmi yılın selamından daha uzun.']],
      next: 'f9' },

    // ---------- Vestiyer, karanlık: bölüm sonu ----------
    f9: { set: 'gazino', mood: 'gece', on: ['saniye'], son: true, lines: [
      [N, 'Uyuyamıyorsun ve salona iniyorsun. Avizenin altında yalnızca ay ışığı var; masalar ters, sandalyeler üst üste, ortadaki masada yarım K.'],
      [N, 'Vestiyerden alçak, yorgun, kırık bir ses geliyor. Telefon; tezgâhın altındaki eski, siyah, kırk yıldır kimsenin kullanmadığı telefon.'],
      [N, 'Ayaklarının ucuna basarak yaklaşıyorsun. Tezgâhın arkasında, karanlıkta bir beyazlık var: Saniye Hanım, omuzlarında Mualla Hanım’ın kürküyle.'],
      [N, 'Kürk ona büyük, yakası çenesine kadar kalkmış. Ahizeyi iki eliyle tutup kulağına bastırıyor.'],
      [N, 'Telefonun kırk yıllık, yer yer bantlanmış kablosu tezgâhın altında kıvrılıyor. Bu binada herkes bu telefonun bozuk olduğunu sanıyordu; Nejat bile.'],
      [N, 'Kürkün astarı bir yerinden kabarık. Saniye Hanım’ın sol eli konuşurken hep orada, astarın üstünde; bir şeyi tutar gibi, saklar gibi.'],
      ['saniye', 'Yeter. Duyuyor musun beni? Yeter artık. Kırk bir yıl yetti. O çocuğu bırak. O çocuk bir şey bilmiyor.'],
      [N, 'Öbür uçtan bir ses geliyor ama kelimeleri seçemiyorsun; yalnızca tonu duyuyorsun: sakin, nazik, sabırlı. Bir çocuğa bir şeyi ikinci kez anlatan bir ses.'],
      ['saniye', 'Babanın hesabı benim hesabım değil. Hiç olmadı. Ben bu kapıda bir askıyı karıştırmadım. Sen benim defterimi karıştırdın.'],
      [N, 'Tespih on bir numarada asılı, mendilin düğümü ay ışığında. Saniye Hanım konuşurken eli mendile uzanıyor, dokunuyor ve geri çekiliyor.', 'tespih_vestiyerde'],
      [N, 'Saniye Hanım’ın gözü boynundaki tespihe gidiyor; karanlıkta kehribar hafif bir ışık topluyor. Seni görmüş mü? Görmemiş.', 'tespih_boynunda'],
      [N, 'Cebindeki şeker kâğıdı hışırdıyor; mavi dümen, Körfez Vapurları.', 'seker_alindi'],
      [N, 'Saniye Hanım bir süre öbür ucu dinleyip, karşısındaki göremediği hâlde başını sallıyor. Sonra çok alçak sesle, neredeyse kendine söylüyor: “Annen de böyle konuşurdu. Sabırla. Sabırla insanı boğardı.”'],
      [N, 'Bir adım daha atıyorsun ve tahta gıcırdıyor. Saniye Hanım başını kaldırıyor; gözlüğü yok, seni bulanık görüyor, ama görüyor.'],
      [N, 'Ahizeyi kapatmıyor, öbür uçtaki ses hâlâ konuşuyor. Saniye Hanım sana bakarken ahizeyi yavaşça, çok yavaşça yerine koyuyor: klik.'],
      ['saniye', 'Uyumadın mı evladım?'],
      [N, 'Sesi sabahki gibi; dokuzda vestiyeri açan kadının sesi. Kürk omuzlarında, gözleri ıslak.'],
      [N, 'Tam o anda kapının altından sokaktan bir zarf kayıyor; krem rengi, kalın, ağzı mühürlü ve mumun üstünde bir dümen.'],
      [N, 'Kapıyı açıp sokağa bakıyorsun ama sokak boş. Yalnızca yokuşun dibinde, iskelede uzaklaşan bir motor sesi var ve denizin ortasında, ay ışığında, beyaz bir vapurun karaltısı.'],
      [N, 'Zarfı açıyorsun ve içinden bir davetiye çıkıyor: “Yarın akşam sekizde, Beyaz Körfez’de. Kehribar gecesini babamın tarafından dinlemek isterseniz. Leyla Hanım da davetlidir. F.”'],
      [N, 'Saniye Hanım davetiyeye bakıyor, sonra kürkün yakasını çenesinin altında sıkıca kapatıyor. Kırk bir yıldır kimse ona soru sormaya cesaret edemedi; sen edecek misin?']],
      gelecek: 'Gelecek bölümde: Beyaz Körfez’de bir akşam yemeği. Ferit kırk bir yıl önceki kâğıt oyununu babasının tarafından anlatıyor, Leyla’nın sandalyesini çekiyor ve sana bir kâğıt uzatıyor. Kadir Baba ise o masaya gitmeni istemiyor.' }
  }
};
