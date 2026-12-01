import { N } from '../_ortak.js';

// Barış Masası · Bölüm 5: "Kakım Kürk"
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
    f1: { set: 'gazino_ust', bolum: 'Bölüm 5 · Kakım Kürk', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kırk bir yıl önce bu masada bir kadın satıldı. Bu gece, aynı masada, onu kimin satın aldığını öğreneceksin.'],
      [N, 'Ama Kadir Baba hikâyenin tam ortasında susacak. Ve susmasının sebebi, anlattığı her şeyden daha ağır olacak.'],
      [N, 'Açık pencereden soğuk giriyor. Perde hâlâ dışarı doğru uçuyor. Kadir Baba pencereyi kapatmıyor; sanki Rüstem’in çıktığı yolu açık tutmak istiyor.'],
      [N, 'Maça kızı yeşil çuhanın üstünde. Kadir Baba onun karşısına oturmuş. Elini kâğıda uzatmıyor. Kırk bir yıl önce uzatmıştı; bu el yeter.'],
      ['kadir', 'Otuz yaşındaydım. Hamaldım. İskelede çuval taşırdım, akşam buraya gelir arka masada bir çay içerdim. Mualla’yı dinlemek için. Bütün iskele onu dinlemek için gelirdi.'],
      ['kadir', 'Hüsnü zengindi. Ön masada otururdu. Ben arka masada. Bir gece bana bir çay ısmarladı. Neden dedim. Aynı şarkıda ağlıyoruz dedi. O geceden sonra ikimiz aynı şarkıda ağlayan iki adam olduk. Biri zengin, biri hamal.'],
      [N, 'Kadir Baba bunu anlatırken gülümsüyor. Seni on iki yılda böyle gülümserken bir kere görmüştün; iskelede, sandığının başında, okuma bildiğini söylediğin sabah.'],
      ['kadir', 'Mualla’nın bir sözleşmesi vardı. Borcu vardı. İkisi de bir adamın elindeydi. Ambar o adamındı. İskele de. O adamın adını bu salonda kimse yüksek sesle söylemezdi.'],
      [N, 'Kadir Baba susuyor. Avucundaki tek cevizi masanın üstünde yuvarlıyor. Ceviz maça kızının kenarına çarpıp duruyor.'],
      ['kadir', 'Kara Cemil. O kuş dün onu tanıdı. Kırk bir yıldır bir kuşun hafızası benimkinden temiz kalmış.', 'kadire_ferit'],
      ['kadir', 'Bu masada o adamla oynadık. Hüsnü Reis, ben ve o. Hüsnü tespihini ortaya koydu. Ben hiçbir şey koyamazdım; bende hiçbir şey yoktu. Ben de elimi koydum.'],
      ['kadir', 'Ve bu kâğıdı ben işaretledim. Tırnağımla. Kimse görmeden. Maça kızı kimdeyse, o kazanacaktı. Bende olacaktı.'],
      [N, 'Kadir Baba’nın sesi düz. Ama sağ elinin başparmağı, kırk bir yıl sonra, işaret parmağının tırnağına sürtünüyor. Bir alışkanlık. Hiç bırakılmamış.'],
      ['kadir', 'Neden işaretledim diye soracaksın. Sorma. Onu ben söylemem. Onu söylemesi gereken biri var. Kırk bir yıldır söylemedi. Ben de söylemedim.'],
      [N, 'Kadir Baba ayağa kalkıyor. Pencereye gidiyor. Aşağıda arka sokak, yağmur borusu, ıslak taşlar. Bir yerde bir köpek havlıyor.'],
      ['kadir', 'Rüstem’i bul. Kendi gitti mi, aldılar mı, bilmiyorum. İkisi de kötü. Ama birinden geri dönülür. Sabaha kadar kimseye söyleme demek isterdim. Diyemem. Şahin yedi günü saydı. Yedi günde yeğenim kaybolduysa, ilk bana bakar.'],
      [N, 'Kadir Baba dönüp sana bakıyor. Paltosunu giymiş, şapkasını eline almış. Rüstem’i kiminle arayacaksın?']],
      ipucu: 'Bir kaybı herkese duyurmak onu hem aratır hem büyütür. Sessizce aramak onu küçük tutar ama yalnız bırakır. Yanına aldığın kişi, bu arayışın kime ait olacağını belirler.',
      choices: [
        { t: '“Şahin Reis’e haber verelim. Racon bunu ister. Saklarsak bozarız.”', to: 'f1r', set: 'arama_sahin', guven: { sahin: +1, kadir: -1 } },
        { t: '“Kimseye söylemeyelim Baba. Ben ve Hilmi. Sabaha kadar.”', to: 'f1r', set: 'arama_sessiz', guven: { kadir: +1 } },
        { t: '“Leyla’yı uyandırıyorum. Bu yokuşta benden iyi bakan biri varsa o.”', to: 'f1r', set: 'arama_leyla', guven: { leyla: +1 } }] },

    f1r: { set: 'gazino_ust', mood: 'gece', on: ['kadir', 'leyla?arama_leyla'], lines: [
      [N, 'Kadir Baba bir süre düşünüyor. Sonra telefonu kaldırıyor. Şahin Reis’in numarası yine ezberden. Bu sefer daha kısa konuşuyor. “Yeğenim kayıp” diyor. “Senin evinde değilse, kimsenin evinde değil.”', 'arama_sahin'],
      [N, 'Kapatınca bir süre ahizeye bakıyor. “Yirmi yıl” diyor. “İki gecede iki telefon.” Şapkasını başına koyuyor.', 'arama_sahin'],
      [N, 'Kadir Baba başını sallıyor. Kapıdaki uyuyan iki adama bakıyor; birini ayağının ucuyla dürtüyor. Adam sıçrayarak uyanıyor. “Hilmi’ye söyle” diyor Kadir Baba. “Arabayı arka sokağa getirsin. Farları yakmasın.”', 'arama_sessiz'],
      [N, 'Leyla’nın kapısını çalıyorsun. Kapı hemen açılıyor; uyumamış. Elinde bir kitap, parmağı sayfanın arasında. Seni görünce kitabı kapatıyor.', 'arama_leyla'],
      ['leyla', 'Rüstem mi? Pencereden mi? Bekle, ayakkabılarımı giyeyim. Bu sefer elimde taşımayacağım.', 'arama_leyla'],
      [N, 'Kadir Baba Leyla’ya bakıyor. Sonra sana. Bir şey demiyor. Ama gözünün kenarında, bu gece ilk kez, küçük bir şey gülüyor.', 'arama_leyla'],
      [N, 'Merdivenin ortasındaki pencereden aşağı bakıyorsun. Kapının önündeki iki adam yine sırt sırta. Biri öbürüne sigara uzatıyor; öbürü alıyor. Kimin adamının kime uzattığını bu karanlıkta seçemiyorsun. Belki de artık fark etmiyor.'],
      [N, 'Merdivenden inerken maça kızı aklında. Kırk bir yıl. Bir tırnak. Bir kadın. Ve onu söylemesi gereken biri. Kim?']],
      next: 'f2' },

    // ---------- Arka sokak: iz ----------
    f2: { set: 'sokak', mood: 'yagmur', on: ['leyla?arama_leyla'], lines: [
      [N, 'Arka sokak. Gece bir ara yağmur başlamış; ince, sinsi, insanın yüzüne değil ensesine yağan cinsten. Lambaların altında taşlar parlıyor.'],
      [N, 'Yağmur borusunun dibinde, çamurda, bir ayakkabı izi. Pervazdaki izin eşi. Burun ucu yokuşun aşağısına dönük. İskeleye.'],
      [N, 'Leyla fenerle yere bakıyor. Bir şeyi görüp eğiliyor. Parmaklarının arasında, ıslak, buruşuk, yeşil bir kâğıt. Nane şekeri kâğıdı.', 'arama_leyla'],
      [N, 'Hilmi arabayı farları sönük, motoru rölantide, sokağın başında bekletiyor. Fenerin ışığı yerde. Bir kâğıt parlıyor. Yeşil. Nane şekeri kâğıdı.', 'arama_sessiz'],
      [N, 'Şahin Reis’in iki adamı sokağın iki ucunu tutmuş bile. Biri fenerle yere bakıyor; sana bir şey gösteriyor. Yeşil, buruşuk bir kâğıt. Nane şekeri.', 'arama_sahin'],
      [N, 'Bir tane daha. On adım aşağıda, bir kapı eşiğinde. Bir tane daha. Bir çeşmenin taşında, özenle oraya konmuş gibi. Kâğıtlar yokuştan aşağı iniyor.'],
      [N, 'Yokuşun ortasında bir fırının kepengi yarı açık. İçeride hamur yoğuran bir çırak başını kaldırıp size bakıyor. “Gece biri koştu buradan” diyor sormadan. “Ayakkabısının biri bağsızdı. Islık çalıyordu.”'],
      [N, 'Islık. Rüstem korkunca ıslık çalar. Okulda müdürün odasına giderken de çalardı. Hep aynı şarkıyı, hep yanlış.'],
      [N, 'Rüstem küçükken de böyle yapardı. Saklambaç oynarken. Kaybetmek istemezdi ama bulunmak isterdi. Arkasından şeker kâğıtları bırakırdı; ebe yeter ki onu bulsun.'],
      [N, 'Rüstem’le nane şekeri paylaşmıştın. Dün. Kilitli odada. Şimdi aynı kâğıtlar sana yol gösteriyor. Sana.', 'rustem_seker'],
      [N, 'Rüstem dün sana kasayı anlatmıştı. Yalnız kaldığınızda. Şimdi kâğıtları yalnızca senin anlayacağın bir dille bırakmış.', 'rustem_yalniz'],
      [N, 'Rüstem’i Şahin Reis’e teslim etmeye razı olmuştun. Belki de bu yüzden kaçtı. Ama yine de iz bırakmış. Kime?', 'rustem_teslim'],
      [N, 'Son kâğıt yokuşun dibinde, iskelenin merdiveninin başında. Sonrası iskele. Sonrası deniz. Rüstem buradan nereye gitti?'],
      [N, 'Merdivenin demir korkuluğuna bir şey sıkıştırılmış. Islak, katlanmış, karton bir şey. Açıyorsun. Bir vapur bileti. KÖRFEZ VAPURLARI. Tarih: bugün. Saat: 03.10. Kalkış: Eski Ambar İskelesi.'],
      [N, 'Eski Ambar İskelesi. Ambar yanalı bir gün olmadı. O iskeleye tarifede hiçbir vapur uğramaz. Ama bir bilet kesilmiş.'],
      [N, 'Biletin arkasında, kurşun kalemle, aceleyle çizilmiş bir şey: bir dümen. Körfez’in amblemi değil; bir çocuğun çizeceği gibi, eğri. Rüstem resim yapamazdı.'],
      [N, 'Bilet elinde. Yağmur karton biletin mürekkebini akıtmaya başlıyor. Ne yapacaksın?']],
      ipucu: 'Bu bilet ya bir kanıt ya bir yem. Kimin eline geçtiği, onu kimin okuyacağını; kimin okuduğu da Rüstem’in kime ait olacağını belirler.',
      choices: [
        { t: 'Bileti Kadir Baba’ya götür: “Yeğenin bir vapura binmiş.”', to: 'f2r', set: 'bilet_kadir', guven: { kadir: +1 } },
        { t: 'Bileti kuru bir mendile sar, iç cebine koy; kimseye gösterme', to: 'f2r', set: 'bilet_cepte', guven: { kadir: -1, leyla: +1 } },
        { t: 'İskeleye in; sabah ilk vapurun gişecisine bileti göster', to: 'f2r', set: 'bilet_iskele', guven: { sahin: +1 } }] },

    f2r: { set: 'sokak', mood: 'yagmur', on: ['kadir?bilet_kadir', 'leyla?arama_leyla'], lines: [
      [N, 'Kadir Baba bileti arabanın içinde, tavan lambasının altında okuyor. Uzun süre. Sonra katlayıp cüzdanına, maça kızının yanına koyuyor. “Körfez” diyor yalnızca. Arabanın içi soğuk.', 'bilet_kadir'],
      ['kadir', 'Kendi bindiyse bir sebebi var. Bindirdilerse bir bedeli var. İkisini de ben öderim.', 'bilet_kadir'],
      [N, 'Bileti mendile sarıyorsun. İç cebinde, sözleşmenin ve cevizin yanında, bir yer daha doluyor. Cebin bu yedi günde bir arşive dönüşüyor.', 'bilet_cepte'],
      [N, 'Leyla gördü. Hiçbir şey demedi. Ama yokuşu yukarı çıkarken elini bir an senin cebinin üstüne koydu. Bir sırrı paylaşmak bazen yalnızca elini oraya koymaktır.', 'bilet_cepte'],
      [N, 'Sabah altıda gişe açılıyor. Gişeci yaşlı bir adam, gözlüğü burnunun ucunda. Bileti görünce yüzü değişiyor. “Bu bizim kocanın değil” diyor. “Bu Beyaz Körfez’in. Özel sefer. Bunları ben kesmem. Bunları kaptan keser.”', 'bilet_iskele'],
      ['nejat', 'Bana bakma evladım, ben bir şey bilmem. Ama Beyaz Körfez gece gelir gece gider. Çarkçısı bizim mahalleden. Adı Yusuf.', 'bilet_iskele'],
      [N, 'Gişecinin yanında Nejat duruyor; sabah simidini almaya inmiş. Senin elindeki bilete bakıp hemen gözünü kaçırıyor. Gişeci ağzını açarken Nejat onu dirseğiyle dürtüyor.', 'bilet_iskele'],
      [N, 'Yağmur diniyor. Yokuşun başında gazinonun yarım yanan tabelası söndü. Gün ağarıyor. Yedi günün ikincisi başladı.']],
      next: 'f3' },

    // ---------- Vestiyer: Saniye ----------
    f3: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saat dokuz. Saniye Hanım vestiyeri açıyor. Bu sabah her zamankinden geç değil, erken değil; tam dokuz. Bunu bir saat gibi bilmek insanın içini bir yerinden rahatlatıyor.'],
      [N, 'On bir numarada lacivert mendil. Düğüm yerinde. Saniye Hanım geçerken parmağının ucuyla mendile dokunuyor; her sabah bir kere, bir mezar taşına dokunur gibi.', 'tespih_vestiyerde'],
      [N, 'Boynundaki tespih tezgâha eğildiğinde çıt diye tahtaya değiyor. Saniye Hanım sese bakıyor. Sonra sana. “Ağır mı?” diyor. “Kehribar hafiftir. Ağır olan, taşıyanın aklındakidir.”', 'tespih_boynunda'],
      [N, 'On bir numara boş. Tespih Şahin Reis’in göğsünde. Saniye Hanım yine de askıya bakıyor, her sabahki gibi. Askı kırk bir yıldır boş; bir gün daha boş.', 'tespih_sahinde'],
      [N, 'Tezgâhta fincan, yanında kesme şeker. Kâğıdına sarılı. Bu sefer ışık iyi; kâğıdın köşesindeki mavi resmi seçiyorsun. Bir dümen. Etrafında küçük harfler.'],
      [N, 'Dün Ferit kahvesinin yanındaki şekeri kâğıdıyla cebine koymuştu. Şimdi aynı şeker, aynı kâğıt, Saniye Hanım’ın tezgâhında.', 'ferit_kayik'],
      [N, 'Dün Ferit kahvesinin yanındaki şekeri kâğıdıyla cebine koymuştu. Hiç düşünmeden. Bu tezgâhtaki şekerin kâğıdı da hiç açılmamış.', '!ferit_kayik'],
      [N, 'Salonun öbür ucunda Cevdet kafesinde bir şeyi gagasıyla çevirip duruyor. Bir leblebi kabuğu. Kırk yıldır her sabah aynı saatte aynı şeyi yapıyor; Saniye Hanım’la Cevdet bu binanın iki saati.'],
      [N, 'Saniye Hanım defterini açıyor. Dünün sayfası. Sabahın boş satırı. Sonra bir sayfa yok. Dikiş yerinde kâğıdın kırpıntıları kalmış; biri onu cetvelle, dikkatle koparmış.'],
      ['saniye', 'Çay döktüm dedim ya. O sayfa yırtıldı. Kırk bir yıldır bir sayfa yırtmadım. Dün yırttım. Kendi elimle.', 'saniye_anahtar'],
      ['saniye', 'Vapurları yazmam dedim. Yazmadım. Ama dün gece kapıdan biri girdi. Onu yazmam gerekirdi. Yazmadım. Defterimin namusu bir sayfa eksildi.', 'saniye_sabah'],
      ['saniye', 'Mualla Hanım’ı sordun dün. Gece rüyama girdi. Kürkünü istedi. Ben de dolabı açtım, kürkü havalandırdım. Bahar değil, biliyorum. Ama istedi.', 'saniye_mualla'],
      [N, 'İki gece önce Saniye Hanım’a para uzatmıştın. Tezgâha. Bugün sana bakışında hâlâ o paranın soğukluğu var. “Yine mi para evladım?” diyor gülümseyerek. Gülümsemesi kırık.', 'saniye_para'],
      [N, 'İki gece önce taburede oturup Mualla Hanım’ın kürkünü sormuştun. Saniye Hanım bugün sana ilk çayı sen istemeden koyuyor. Şekeri koymuyor; şekerini hiçbir zaman kimseye koymuyor.', 'saniye_nazik'],
      [N, 'Saniye Hanım defterini kapatıp elinin altında tutuyor. Gözü kapıda. Bir şeyi bekliyor gibi; bir kapının açılmasını ya da açılmamasını.'],
      [N, 'Şeker tezgâhta. Defter elinin altında. Dolabın kapağı aralık; içinde beyaz kürk. Neye uzanacaksın?']],
      ipucu: 'Kırk bir yıllık bir vestiyerde her şeyin bir askısı var. Senin uzandığın şey, Saniye Hanım’ın hangi askısını boşaltacağını belirler.',
      choices: [
        { t: 'Şekeri kâğıdıyla al: “Bunu hiç kullanmıyorsunuz. Kimin şekeri bu?”', to: 'f3r', set: 'seker_alindi', delil: 'seker_kagidi', guven: { kadir: +1 } },
        { t: '“Defterinizi açın Saniye Hanım. Barış gecesinin sayfasını göreyim.”', to: 'f3r', set: 'defter_sayfasi', delil: 'vestiyer_defteri', guven: { sahin: +1 }, if: '!delil_vestiyer_defteri' },
        { t: '“Kürkü giyen son kişi kimdi Saniye Hanım? Mualla Hanım’dan sonra?”', to: 'f3r', set: 'kurk_soruldu', guven: { leyla: +1 } }] },

    f3r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Şekeri alıyorsun. Saniye Hanım’ın eli bir an havada kalıyor; şekere uzanacak gibi, uzanmıyor. Kâğıtta mavi bir dümen. Altında küçük harfler: KÖRFEZ VAPURLARI.', 'seker_alindi'],
      ['saniye', 'Vapurda verirler. Birine bir şey verirler, o da sana verir. Kırk bir yıldır kimin şekerini kimin cebine koyduğunu kim sorar evladım?', 'seker_alindi'],
      [N, 'Saniye Hanım bunu söylerken gözlerini kaçırmıyor. Ama elleri defterin kapağını düzeltmeye başlıyor; zaten düz olan kapağı.', 'seker_alindi'],
      [N, 'Saniye Hanım bir an düşünüyor. Sonra defteri geri açıyor. Barış gecesinin sayfası yerinde. “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı. 00.25: geri astı. Yakasını içe kıvırmış.”', 'defter_sayfasi'],
      ['saniye', 'O gece göstermedim. Bugün gösteriyorum. Rüstem kayıpmış. Kayıp bir adamın yerine bir sayfa konuşsun.', 'defter_sayfasi'],
      [N, 'Saniye Hanım dolaba bakıyor. Kürkün yakası karanlıkta beyaz bir hilal gibi. “Kimse” diyor. “Kırk bir yıldır kimse. Bir tek...”', 'kurk_soruldu'],
      ['saniye', 'Bir tek benim ağabeyim bir kere omzuna almıştı. O gece. Mualla Hanım gittikten sonra. Kürkü askıdan aldı, omzuna koydu, sonra yere attı. Ben aldım, geri astım. Ağabeyimi bir daha görmedim.', 'kurk_soruldu'],
      [N, 'Ağabeyim. Saniye Hanım bu kelimeyi söylediği anda dudaklarını kapatıyor. Kırk bir yıldır bu tezgâhta söylenmemiş bir kelime gibi.', 'kurk_soruldu'],
      [N, 'Saniye Hanım çayını bitiriyor. Fincanı tabağına ters kapatıyor; fal bakar gibi değil, bir kapıyı kapatır gibi. Bunu kırk bir yıldır her sabah yapıyor mu, yoksa bu sabah mı başladı, bilmiyorsun.'],
      [N, 'Kapının zili çalıyor. Saniye Hanım irkiliyor. Sadece Nejat; mahzenden sesleniyor. “Evladım, aşağı gel. Bir kâğıt geldi. Ben okuyamıyorum. Okuyorum da anlayamıyorum.”']],
      next: 'f4' },

    // ---------- Mahzen: Nejat'ın kâğıdı ----------
    f4: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Mahzen. Gaz yağı kasası yerinde; dokuz şişe. Mavi Körfez’in taş dolu sandıkları hâlâ köşede; üst üste, kapakları yarı açık.'],
      [N, 'Şalter kutusunun kapağı kapalı. Kolun üstünde artık toz yok. Barış gecesinden beri bu kutuya kaç el değdi, kimse bilmiyor. Ampulün sarı ışığı kutunun gri boyasında yorgun bir leke.'],
      [N, 'Nejat bir fıçının üstüne oturmuş. Elinde resmî bir zarf, mührü kırılmış. İçindeki kâğıt dizinde, parmakları kenarını buruşturuyor.'],
      ['nejat', 'Noterden. Bu sabah geldi. Diyor ki senetlerim artık Tahsin Bey’de değilmiş. Bir ay önce devredilmiş. Kime? Mavi Körfez’e.'],
      [N, 'Zarfın üstündeki pul yamuk yapıştırılmış. Nejat onu düzeltmeye çalışmış belli; kenarı tırnakla kalkmış. Korkan bir adam her şeyi düzeltmeye çalışır; en çok da düzelmeyecek şeyleri.'],
      [N, 'Kâğıdı alıyorsun. Resmî dil, kuru, kısa. Alacaklı değişikliği. Eski alacaklı: Tahsin. Yeni alacaklı: Mavi Körfez Gayrimenkul. Gazinonun rehni de onlarla birlikte gitmiş.'],
      ['nejat', 'Yani Yakamoz artık onun. O beyaz takımlının. Ben yalnızca içinde oturuyorum. Kiracı bile değilim. Misafirim.'],
      [N, 'Dün Nejat’a güvendiğini söylemiştin. Bugün sana bu kâğıdı ilk sen gösteriyor. Kimseye değil, sana.', 'nejat_guven'],
      [N, 'Dün Nejat’ı kasanın başında sıkıştırmıştın. Bugün kâğıdı yine de sana veriyor. Ama ellerini hemen geri çekiyor; ısırılmaktan korkan biri gibi.', 'nejat_suclu'],
      [N, 'Dün Nejat’a susmasını söylemiştin. Susmuş. Bu kâğıdı Kadir Baba’ya da Saniye’ye de göstermemiş. Yalnızca sana. Susmak bazen birini seçmektir.', 'nejat_sus'],
      [N, 'Taş dolu sandıklardan birinin yan yüzünde, kapağın altında, bir etiket. Beyaz, yeni, pirinç zımbayla çakılmış. Üstünde bir sigorta şirketinin adı ve bir numara. SİGORTALIDIR. Değer hanesinde bir rakam.'],
      [N, 'Rakamı okuyorsun. Bir kere. Bir daha. Bir ambar dolusu taşın değeri değil bu. Bir ambar dolusu halının, ipeğin, gümüşün değeri.'],
      ['nejat', 'Taşa sigorta mı yapılır? Halam derdi ki, Nejat, insanlar en çok değersiz şeyleri sigortalatır. Değerli şeyleri saklarlar.'],
      [N, 'Nejat kâğıdı geri istiyor gibi elini uzatıyor, sonra vazgeçiyor. Elinin içi titriyor. Gazinonun yıllardır patlak duran ampulleri gibi; bir yanıyor, bir sönüyor.'],
      ['nejat', 'Ne yapayım ben şimdi? Ben bir gazinocuyum. Kırk yıl masa kurdum, masa topladım. Bana kimse ne yapacağımı söylemedi. Herkes ne yapmayacağımı söyledi.']],
      ipucu: 'Bu adamın elinde artık hiçbir şey yok; bir kâğıttan başka. O kâğıdı ona ne yaptırarak geri verdiğin, Nejat’ı bir tanığa, bir gözcüye ya da yalnızca rahatlamış bir adama çevirir.',
      choices: [
        { t: 'Noter kâğıdını katlayıp cebine koy: “Bu bende kalsın Nejat. Masaya ben getireceğim.”', to: 'f4r', set: 'senet_alindi', delil: 'senet_devri', guven: { kadir: +1 } },
        { t: '“Ferit’e git. Borcunu konuşmak istediğini söyle. Gözün kulağın ol.”', to: 'f4r', set: 'nejat_casus', guven: { sahin: +1 } },
        { t: 'Kâğıdı ona geri ver, elini omzuna koy: “Bu gazino senin. Kâğıt ne derse desin.”', to: 'f4r', set: 'nejat_rahat', guven: { leyla: +1 } }] },

    f4r: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Kâğıt cebinde. Nejat bir yük kalkmış gibi oturduğu fıçıda geriye yaslanıyor. Fıçı gıcırdıyor. “Al” diyor. “Bende kalsa kaybederdim. Ben her şeyi kaybederim.”', 'senet_alindi'],
      [N, 'Nejat’ın yüzü önce bembeyaz oluyor. Sonra yavaş yavaş, içeriden bir yerden, bir renk geliyor. “Göz” diyor. “Kulak. Kırk yıldır bu salonda göz kulak oldum. Bir kere de işe yarasın.”', 'nejat_casus'],
      ['nejat', 'Ama korkarsam? Korkunca terlerim. O beyaz takımlı terimi görür.', 'nejat_casus'],
      [N, '“Terle Nejat” diyorsun. “Borçlu adam terler. Terlemezsen şüphelenir.” Nejat bir an sana bakıyor; sonra ilk kez, bu iki gecede ilk kez, kahkahayla gülüyor.', 'nejat_casus'],
      [N, 'Kâğıdı geri veriyorsun. Nejat onu alıyor ve yırtmıyor; katlayıp önlüğünün cebine koyuyor. Elini omzunda hissedince başını eğiyor.', 'nejat_rahat'],
      ['nejat', 'Benim gazinom. Kimse bunu kırk yıldır söylemedi. Halam bile. Halam derdi ki, Nejat, gazino kimsenin değildir, gazino sahnenindir.', 'nejat_rahat'],
      [N, 'Nejat fıçıdan kalkıp taş dolu sandıklardan birinin kapağını kapatıyor. Çekiçle değil, avucuyla; usulca, bir tabutun kapağı gibi. “Taşlar” diyor. “İskelenin dibinden. Çocukken bunlarla kale yapardık.”'],
      [N, 'Sandıktaki sigorta etiketine bir kere daha bakıyorsun. Numarayı aklına yazıyorsun. Bir rakam, bir şirket, bir tarih: yangından altı gün önce.'],
      [N, 'Merdivenin başından Kadir Baba’nın adamının sesi: “Tahsin Bey geldi. Şahin Reis yolladı. Üst kata çıktı. Seni istiyor.”']],
      next: 'f5' },

    // ---------- Üst kat: Tahsin ----------
    f5: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin üst kattaki odada, yeşil çuhanın başında. Önünde bir defter; kendi defteri, siyah meşin kaplı. Bir kalem. Bir de Nejat’ın odasının bütün eşyalarının listesi.'],
      [N, 'Şahin Reis onu buraya envanter tutsun diye yollamış. Gazinonun her şeyi, yedi gün boyunca, sayılacak. Kimse bir şey kaçırmasın diye. Tahsin sayıyor: sandalyeler, kadehler, ampuller.'],
      [N, 'Tahsin’in yeleğinin zincirinde puro makası yok. Zincirin ucu boş sallanıyor. Makas Şahin Reis’te; o gece masada istendiğinden beri.', 'makas_acik'],
      [N, 'Puro dudaklarında. Isırıyor. Kalemin ucu kâğıtta duruyor; bir rakam yazmaya başlamış, bitirmemiş.'],
      ['tahsin', 'Kâtip sayar evladım. Bir şeyi korkutan şey sayılamamasıdır. Bir bina yandı. Kaç sandık yandı? Kaç taş? Kaç kâğıt? Bilmiyorum. Kırk yılda ilk kez bir hesabı bilmiyorum.'],
      ['tahsin', 'Rüstem kaybolmuş. Duydum. Kaybolmadı. Kaybettirildi. Biri bana da bir pusula yolladı bu sabah. Bir kâğıt kayık. Ağzında tek kelime: “Sus.”'],
      [N, 'Duvardaki fotoğrafın camında Tahsin’in yansıması. Fotoğrafta, garsonların arasında, on yaşında bir çocuk; elinde bir tepsi, gözü ön masada. Tahsin yansımasıyla o çocuğun üst üste bindiğini görmüyor. Sen görüyorsun.'],
      [N, 'Tahsin yeleğinin cebinden bir peçete kayık çıkarıp çuhaya koyuyor. Katlanış aynı. Dün senin önüne konan kayıkla aynı.'],
      [N, 'Cebindeki kayıkla aynı. Ferit dün sana da bir tane bırakmıştı. Bir dil gibi: aynı harfler, başka cümleler.', 'ferit_kayik'],
      ['tahsin', 'Zarfımı almıştın. Hâlâ sende mi? Belki bir gün o zarfın sana ne kadara mal olduğunu konuşuruz.', 'tahsin_oyun'],
      ['tahsin', 'Rüstem sana kasayı anlattı mı? Anlattı. Biliyorum. Rüstem her şeyi anlatır; anlatmadığı şeyi de yüzünden okursun.', 'rustem_yalniz'],
      [N, 'Tahsin gözlüğünü çıkarıp siliyor. Sonra tekrar takmıyor; masanın üstüne koyuyor. Gözlüksüz gözleri seni bulanık görüyor ama bakmaktan vazgeçmiyor.'],
      ['tahsin', 'Kâtip her belgenin bir suretini saklar. Bunu ağabeyim bile bilmez. Kâtiplerin kendi kasası vardır. Ambarın kasasından ne çıktıysa, bir sureti bir yerde duruyor. Belki. Belki yanmıştır.'],
      [N, 'Puroyu ağzından alıyor. Ucunda dişlerinin izi; derin, yeni. Bu gece çok ısırmış.'],
      [N, 'Tahsin sana bir kapı aralıyor. Ama ardında ne olduğunu söylemiyor. Ne yapacaksın?']],
      ipucu: 'Korkan bir kâtip ya hesap verir ya hesap sorar ya da birine sığınır. Senin sesinin tonu, Tahsin’in hangi kapıyı sana açacağını ya da hangisini kapatacağını belirler.',
      choices: [
        { t: '“Sureti istiyorum Tahsin Bey. Yedi gün dolmadan.”', to: 'f5r', set: 'tahsin_suret', guven: { sahin: +1 } },
        { t: 'Kâğıttan kayığı ezip önüne at: “Rüstem’e bir şey olursa, ilk sizi ararım.”', to: 'f5r', set: 'tahsin_tehdit', guven: { kadir: +1, sahin: -1 } },
        { t: '“Siz de korkuyorsunuz. İkimiz de aynı adamdan. Bir çay içelim mi?”', to: 'f5r', set: 'tahsin_dost', guven: { leyla: +1 } }] },

    f5r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin kalemini kâğıda koyup bir rakam yazıyor. Yedi. Altını çiziyor. “Yedi gün dolmadan” diyor. “Bir kâtibin en sevdiği şey son tarihtir. Peki. Düşüneceğim. Düşünmek bedava değil ama.”', 'tahsin_suret'],
      [N, 'Ezilmiş kayık çuhanın üstünde. Tahsin ona bakıyor, sonra sana. “Sen de onlara benziyorsun” diyor. “İki ailenin bütün erkekleri, korkunca bağırır.” Ama kalemi tutan eli titriyor.', 'tahsin_tehdit'],
      ['tahsin', 'Rüstem’e bir şey olmayacak. Olursa, ilk ben ölürüm. Bu hesabı da bil.', 'tahsin_tehdit'],
      [N, 'Tahsin bir süre sana bakıyor. Sonra kısa, kuru bir ses çıkarıyor; gülmek olabilir. “Çay” diyor. “Kırk yıldır kimse bana çay teklif etmedi. Hep ben ısmarladım.”', 'tahsin_dost'],
      [N, 'Çayı aşağıdan getirtiyorsun. Tahsin bardağı iki eliyle tutuyor; Leyla’nın iskelede tuttuğu gibi. Bir süre ikiniz de konuşmuyorsunuz. Sonra Tahsin bir şey söylüyor, bardağa bakarak.', 'tahsin_dost'],
      ['tahsin', 'Babam beni hiç sevmedi. Ağabeyimi sevdi. Ben hesabı sevdim; hesap beni sevdi. Sonra bir adam geldi, dedi ki hesap seni zengin edecek. Hesap beni bu odaya getirdi.', 'tahsin_dost'],
      [N, 'Aşağıdan, salondan, bir ses yükseliyor. Kapı. Ağır adımlar. Şahin Reis’in sesi, bütün binayı dolduran o kalın ses: “Leyla!”'],
      [N, 'Tahsin bardağı bırakıyor. Gözlüğünü takıyor. Yeniden kâtip oluyor. “Ağabeyim” diyor. “Kızını almaya geldi.”']],
      next: 'f6' },

    // ---------- Salon: Şahin Reis ----------
    f6: { set: 'gazino', on: ['sahin', 'leyla'], lines: [
      [N, 'Salonun ortasında Şahin Reis. Paltosu yine sırtında. Arkasında iki adam. Leyla merdivenin başında, bir basamak yukarıda; babasıyla aynı boyda durmak için.'],
      [N, 'Şahin Reis’e Rüstem’in kaybolduğunu sen haber vermiştin. Raconu bozmamıştın. Şahin Reis bu sabah buraya bunu da bilerek geldi.', 'arama_sahin'],
      [N, 'Şahin Reis Rüstem’in kaybolduğunu senden duymadı. Sokakta kendi adamlarından duydu. Yüzü bu yüzden iki gecedir olduğundan daha sert.', 'arama_sessiz'],
      ['sahin', 'Bir adam kayboldu. Bir ambar yandı. Bir vapur gece geldi, gece gitti. Kızım bu binada kalmayacak.'],
      ['leyla', 'Kefilim baba. Kefil, kefil olduğu kişinin yanından ayrılmaz. Sen öğrettin.'],
      ['sahin', 'Ben sana kefaleti öğrettim. Ateşi öğretmedim. Dün sabah ateşin içine yürüyordun.'],
      [N, 'Dün sabah Leyla’yı ateşin önünden sen çekmiştin. Şahin Reis bunu biliyor. Sana bakarken bunu da hesaba katıyor; kızgınlığının bir yerinde bir borç var.', 'leylayi_tuttu'],
      [N, 'Dün sabah iki ailenin adamlarını aynı kovaya sen dizmiştin. Şahin Reis zincirin sonundaydı. Bugün sana bakışı, bir kovayı elden ele veren birinin bakışı.', 'kova_zinciri'],
      [N, 'Leyla’nın omuzlarında senin ceketin. Şahin Reis ceketi görüyor. Kendi kızının omzunda karşı tarafın sağ kolunun ceketi. Yüzündeki çizgilerin hepsi aynı anda derinleşiyor.', 'ceket_leylada'],
      [N, 'Dün Leyla’ya Ferit’i sormuştun, her şeyi. Leyla babasına bakarken bir an sana da bakıyor; sonra gözlerini çekiyor. Yarası hâlâ taze.', 'leyla_ferit'],
      [N, 'Şahin Reis bir sandalyeyi kendi eliyle çevirip oturuyor. Bu salonda yirmi yıl sonra ilk kez oturduğu sandalye masanın değil, sahnenin önündeki. Mualla Hanım’ın en yakın masası.'],
      ['sahin', 'Ferit denen adam bu sabah bana geldi. Kızınızı yemeğe davet etmek istiyorum dedi. Kırk bir yıllık bir hesabı kapatmak istiyorum dedi. Hangi hesap dedim. Babanızın hesabı dedi.'],
      [N, 'Leyla basamağın kenarını tutuyor. Parmak boğumları beyaz. Babasına bağırmıyor; bağırmayı hiç öğrenmemiş bir evin kızı. Ama gitmiyor da.'],
      [N, 'Şahin Reis yüzüğünü çeviriyor. Bir kere. Kararını vermiş.'],
      ['sahin', 'Leyla benimle geliyor. Sen de, Kadir’in sağ kolu, bir şey söyleyeceksen şimdi söyle. Yedi gün bitmeden bir daha kızımın yanında sesini duymayacağım.'],
      [N, 'Leyla basamakta. Babası salonun ortasında. İkisi de sana bakıyor. Ne söyleyeceksin?']],
      ipucu: 'Bir babanın karşısında kızını savunmak, ona meydan okumak ya da ona söz vermek; üçü de aynı cümleyle başlar. Ama Şahin Reis yalnızca birini affeder, biriyle pazarlık eder, birini hiç unutmaz.',
      choices: [
        { t: '“Leyla’yı götüremezsiniz Reis. Kendisi kalmak istiyor. Bu kez sözü o söyler.”', to: 'f6r', set: 'sahine_kafa', guven: { leyla: +1, sahin: -1 } },
        { t: '“Söz veriyorum Reis. Bu yedi gün kızınızın tek saçına zarar gelmeyecek.”', to: 'f6r', set: 'sahine_soz', guven: { sahin: +1 } },
        { t: 'Leyla’ya dön: “Babanla git. Yedi gün sonra masada görüşürüz.”', to: 'f6r', set: 'sahine_teslim', guven: { sahin: +1, leyla: -1 } }] },

    f6r: { set: 'gazino', on: ['sahin', 'leyla'], lines: [
      [N, 'Şahin Reis’in adamları bir adım öne çıkıyor. Şahin Reis elini kaldırıp onları durduruyor. Sana bakıyor. Uzun. Sonra kızına.', 'sahine_kafa'],
      ['sahin', 'Annen de böyleydi. Sözü kendi söylerdi. Peki. Kal. Ama kapıdaki adam benim adamım. Her gece kapında olacak.', 'sahine_kafa'],
      [N, 'Leyla merdivenden inmiyor. Ama babası dönüp kapıya yürürken arkasından yalnızca “Baba” diyor. Şahin Reis kapıda duruyor, dönmüyor. “Akşam yemeğini yiyin” diyor. “İkiniz de.”', 'sahine_kafa'],
      [N, 'Şahin Reis bir süre sessiz kalıyor. Sonra elini uzatıyor. Sıkıyorsun. Eli kuru, sert, avucunun içi yaşlı bir denizcinin avucu gibi nasırlı.', 'sahine_soz'],
      ['sahin', 'Yirmi yıl önce bu salonda bir adam bana söz verdi. Sözünü tuttu. Ben tutmadım. Sen tutarsan, iki adamın sözünü birden tutmuş olursun.', 'sahine_soz'],
      [N, 'Kim o adam diye soramıyorsun. Şahin Reis çoktan kapıda. Leyla merdivende kalıyor. Babası onu almadan gidiyor.', 'sahine_soz'],
      [N, 'Leyla’nın yüzünde bir şey kapanıyor. Merdivenden iniyor. Yanından geçerken omzu omzuna değmiyor; özenle değmiyor. Babasının arkasından çıkıyor.', 'sahine_teslim'],
      [N, 'Kapıda bir an duruyor. Dönmüyor. “Ceketin” diyor yalnızca. Ceketini omzundan alıp en yakın sandalyenin arkasına asıyor. Sonra gidiyor.', 'sahine_teslim'],
      [N, 'Kapı kapanıyor. Salon boş. Cevdet kafesinde bir ayağının üstünde, başı kapıya dönük, Leyla’nın gittiği yere bakıyor.', 'sahine_teslim'],
      [N, 'Öğleden sonra. Gazino yine sessiz. Salonun penceresinden deniz görünüyor; ortasında hâlâ beyaz bir nokta. Beyaz Körfez gitmiyor.']],
      next: 'f6b' },

    // ---------- Salon, akşamüstü: Komiser Halit ----------
    f6b: { set: 'gazino', on: ['halit', 'nejat'], lines: [
      [N, 'Akşamüstü kapı yeniden açılıyor. Bu sefer ağır, sabırlı bir adım. Fötr şapka, kulağın arkasında kalem, koltuğun altında termos. Komiser Halit.'],
      [N, 'Komiser tezgâhın önündeki tabureye oturuyor. Şapkasını çıkarıp dizine koyuyor. Nejat ona çay getirmeye davranıyor; Komiser termosunu gösteriyor. Kendi çayını içer. Kimsenin çayını içmez.'],
      ['halit', 'İtfaiyenin ilk bulguları geldi. Resmî değil. Resmî olanı bir hafta sürer. Ama itfaiye amiri benim eski komşum. Kahvesini benim evimde içer.'],
      ['halit', 'Yangın tek yerden başlamamış. Üç yerden. Aynı anda. Kapının dibinden, sandıkların arasından, bir de arka pencerenin altından. Üç yer, üç şişe. Lambayla bir ilgisi yok.'],
      [N, 'Üç yer, üç şişe. Mahzendeki kasada üç yuva boş. Nejat’ın elindeki tepsi bir kere sarsılıyor; bardak tabağında tınlıyor.'],
      [N, 'Ambarın eşiğinden aldığın yarı erimiş şişe aklında. Etiketi, bezi. Üçten biri.', 'ambara_girdi'],
      [N, 'Komiser’e iskelede Ferit’in vapurunu yazdırmıştın. Komiser şimdi defterini açıp o sayfayı gösteriyor: “Beyaz Körfez. Yazıldı.” Altında yeni bir satır: “Seyir defteri istendi. Henüz gelmedi.”', 'ferit_polise'],
      ['halit', 'Yirmi yıl önce de bu salonda bir tutanak yazdım. Bir masa devrildi, bir adam yaralandı, kimse şikâyetçi olmadı. Ama tutanakta bir şey yazdım ki kimse okumadı. Yerde bir iskambil kâğıdı vardı. Biri onu birinin yüzüne fırlatmıştı.'],
      [N, 'Komiser bunu söylerken yüzün değişmiş olmalı. Çünkü sana bakıp kalemini kulağının arkasından alıyor. Ucunu diliyle ıslatıyor.'],
      ['halit', 'Bir şey biliyorsun. Söylemek zorunda değilsin. Ben de sormak zorunda değilim. Ama emekliliğime bir yıl var ve ben bu semtte bir dosyayı yarım bırakmadan gitmek istemiyorum.'],
      [N, 'Ceketinin iç cebinde maça kızı. Aklında bir sigorta etiketinin numarası. Komiser’in kalemi kâğıtta. Ne vereceksin?']],
      ipucu: 'Bir polise verdiğin şey bir daha senin olmaz; ama başka bir kapıyı açar. Neyi verdiğin, bu yaşlı adamın hangi dosyayı açacağını belirler.',
      choices: [
        { t: 'Sigorta etiketinin numarasını söyle: “Taşa sigorta yapılmış Komiserim. Yangından altı gün önce.”', to: 'f6c', set: 'halite_sigorta', guven: { sahin: +1 } },
        { t: 'Maça kızını tezgâha koy: “Yirmi yıl önce yere düşen kâğıt bu muydu?”', to: 'f6c', set: 'halite_kart', guven: { kadir: -1 } },
        { t: '“Bir şey bilmiyorum Komiserim. Bildiğim gün ilk size gelirim.”', to: 'f6c', set: 'halit_bekle', guven: { kadir: +1 } }] },

    f6c: { set: 'gazino', on: ['halit'], lines: [
      [N, 'Komiser numarayı yazıyor. Yavaş, her rakamı iki kere kontrol ederek. Sonra defterini kapatıyor. “Sigortacı” diyor. “Sigortacılar polisten hızlı koşar. Paranın kokusunu alırlar. Bakarız.”', 'halite_sigorta'],
      ['halit', 'Poliçenin bir sureti sigortacıda olur, bir sureti de alıcıda. Alıcı kimse onun yanında. Ama alıcının kapısını ben çalarsam kapı kapanır. Sen çalarsan belki aralanır.', 'halite_sigorta'],
      [N, 'Komiser kâğıdı eline almıyor. Eğilip bakıyor. Uzun süre. Köşedeki çentiğe. Sonra doğruluyor ve şapkasını başına koyuyor.', 'halite_kart'],
      ['halit', 'Bu değil. O kâğıt kupa ikilisiydi. Ama aynı desteden. Aynı arka yüz, aynı yıpranmışlık. Demek ki deste hâlâ bir yerde duruyor. Kırk bir yıllık bir deste.', 'halite_kart'],
      [N, 'Kadir Baba’nın kâğıdını bir polisin önüne koydun. Bu haber yokuşun başına senden önce varacak. Bu semtte her şey varır.', 'halite_kart'],
      [N, 'Komiser başını sallıyor. “İyi” diyor. “Bilmeyen adam iyi uyur. Ama sen uyumuyorsun, gözlerinden belli.” Termosunu alıyor.', 'halit_bekle'],
      [N, 'Komiser kapıda duruyor. Kafesteki Cevdet’e bakıyor. Cevdet ona bakıyor. “Yirmi yıl önce de buradaydın” diyor Komiser papağana. “Tanığım sensin aslında. Konuşsan.”'],
      [N, 'Cevdet konuşmuyor. Komiser çıkıyor. Kapının camında batan güneşin kızıllığı, sonra yavaş yavaş mor.']],
      next: 'f7' },

    // ---------- Boş sahne: plak ----------
    f7: { set: 'gazino', mood: 'gece', on: ['leyla', 'nejat'], lines: [
      [N, 'Akşam. Salon karanlık. Sahnenin ışıklarından yalnızca biri yanıyor; Nejat açık unutmuş ya da bilerek açık bırakmış.'],
      [N, 'Pikabın yanında Mualla Hanım’ın plak kabı. Barış gecesi karanlıkta çalan plak. Nejat onu yerine koymamış; kabın kenarı sahne ışığında parlıyor.'],
      [N, 'Leyla sahnenin kenarında oturuyor. Ayakkabıları yine çıkık, bacakları sahneden aşağı sarkıyor. Elinde plak. Arka yüzüne bakıyor.', '!sahine_teslim'],
      [N, 'Leyla gitti. Ama sahnenin kenarına biri onun ayakkabılarını unutmuş gibi duruyor. Sonra kapı açılıyor. Leyla. Babasının arabasından inmiş, yokuşu yürüyerek çıkmış. “Ayakkabılarımı unuttum” diyor. Ayakkabıları ayağında.', 'sahine_teslim'],
      [N, 'Leyla plağı alıp ışığa tutuyor. Arka yüzündeki etiket. El yazısıyla şarkının adı. Leyla okuyor ve yüzü bir an kımıldamıyor.'],
      ['leyla', '“Mavi Körfez.” Bu şarkının adı Mavi Körfez’miş. Annem söylerdi. Hep ilk dörtlüğünü. Gerisini bilmezdi. Babam ona bu şarkıyı söyleme derdi; neden, söylemezdi.'],
      [N, 'Mavi Körfez. Bir şirketin adı, bir sözleşmenin alıcısı, bir yangının sahibi. Ve kırk bir yıl önce bu sahnede söylenmiş bir şarkı.'],
      [N, 'Barış gecesi senin uydurduğun dizeleri hatırlıyor musun? Leyla hatırlıyor. Plağın kenarını parmağıyla okşarken dudaklarında o uydurma dize.', 'leyla_sarki'],
      ['nejat', 'Halamın en sevdiği şarkıydı. Son gece de bunu söyledi. Son kez. Sonra herkes ayağa kalktı. Ben dokuz yaşındaydım. Sahnenin altından izledim.'],
      [N, 'Nejat plağı pikaba koyuyor. İğneyi bırakıyor. Önce bir hışırtı. Sonra bir ud. Sonra bir ses; kırk bir yıllık, biraz çatlak, biraz deniz kokan bir ses.'],
      [N, 'Kafeste Cevdet başını kaldırıyor. Tüylerini kabartıyor. Ve şarkıya katılıyor; ıslıkla, ilk notadan, hiç şaşırmadan. Kırk yıldır bu şarkıyı bekliyormuş gibi.'],
      [N, 'Cevdet’e iki gece önce leblebi uzatmıştın. Şimdi şarkının ortasında sana dönüp başını sallıyor; tempo tutar gibi.', 'cevdet_dost'],
      [N, 'Salonun kapısının camında bir an bir gölge geçiyor. Kimse dikkat etmiyor. Şarkı her şeyin üstüne bir örtü gibi iniyor.'],
      [N, 'Leyla sahneden iniyor. Sahne ışığının çemberinde duruyor. Bir kolunu açıyor; sana değil, havaya. Şarkının ritmine.'],
      [N, 'Leyla’nın yüzünde sahne ışığı. Gözlerinin altındaki yorgunluk bu ışıkta görünmüyor; ışık sahnenin ışığı, insanları olduklarından birkaç yaş genç gösterir. Mualla Hanım da bunu bilirmiş.'],
      ['leyla', 'Annem bu şarkıda dans ederdi. Mutfakta. Babam görmesin diye. Bir kere gördü. Bir şey demedi. Mutfaktan çıktı.'],
      [N, 'Şarkı nakarata geliyor. Leyla’nın kolu hâlâ havada. Gözleri sende. Nejat pikabın başında, sırtı size dönük; bilerek dönük. Ne yapacaksın?']],
      ipucu: 'Bir şarkı herkese başka bir şey hatırlatır. Senin ona ne yaptığın, Leyla’ya bu şarkıyı bundan sonra kimle hatırlayacağını söyler.',
      choices: [
        { t: 'Işık çemberine gir, Leyla’nın havada kalan elini tut', to: 'f7r', set: 'dans', guven: { leyla: +1 } },
        { t: 'Nakaratı mırıldan; kırık sesinle, Cevdet’le birlikte', to: 'f7r', set: 'sarki_soyledi', guven: { leyla: +1, kadir: -1 } },
        { t: 'Kapıya dön, karanlık sokağa bak: “Biri dinliyor Leyla.”', to: 'f7r', set: 'kapiyi_izledi', guven: { kadir: +1, leyla: -1 } }] },

    f7r: { set: 'gazino', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Elini tutuyorsun. Leyla’nın parmakları seninkilerin arasına kendiliğinden yerleşiyor. Sahne ışığının çemberi küçük; içinde ikinizden başka kimseye yer yok.', 'dans'],
      [N, 'Dans etmeyi bilmiyorsun. Leyla biliyor. Ağırlığını senin omzuna veriyor, adımları o atıyor. Bir, iki. Bir, iki. Nejat pikabın başında burnunu çekiyor; arkasını dönmüyor.', 'dans'],
      ['leyla', 'Ayağıma bastın. İki kere. Annem de babamın ayağına basardı. Babam hiç söylemezdi.', 'dans'],
      [N, 'Nakaratı mırıldanıyorsun. Sesin kötü. Biliyorsun. Leyla gülmeye başlıyor; önce dudaklarıyla, sonra omuzlarıyla. Sonra o da katılıyor. Cevdet ikinizden yüksek sesle.', 'sarki_soyledi'],
      ['leyla', 'Sözler yanlış. Hepsi. Ama melodiyi tutturdun. Annem de sözleri hep yanlış söylerdi.', 'sarki_soyledi'],
      [N, 'Kapıya dönüyorsun. Leyla’nın kolu havada kalıyor, sonra yavaşça iniyor. Sokak karanlık. Bir sigaranın ucu. Bir gölge. Gölge hızla köşeyi dönüyor.', 'kapiyi_izledi'],
      ['leyla', 'Haklısın. Hep biri dinliyor. Bu şehirde iki kişi bir şarkıda bile yalnız kalamıyor.', 'kapiyi_izledi'],
      [N, 'Şarkının son dizesinde Mualla Hanım’ın sesi bir yerde kırılıyor. Plakta bir çizik mi, sesin kendisi mi, anlamıyorsun. Leyla da duyuyor. Başını o kırık sese doğru çeviriyor.'],
      ['leyla', 'Burada ağlamış. Duyuyor musun? Son dizede. Kimse duymamış bunu. Kırk bir yıl.'],
      [N, 'Plak bitiyor. İğne son çizgide dönüp duruyor; hışırtı, hışırtı. Nejat kaldırmıyor. Kimse kaldırmıyor. Bir süre bu hışırtı salondaki tek ses.'],
      [N, 'Sonra kapı vuruluyor. Hızlı, kısa, üç kere. Nejat açıyor. Kapıda kimse yok. Eşikte yalnızca katlanmış, ıslak bir kâğıt.']],
      next: 'f8' },

    // ---------- Arka sokak: pusula ----------
    f8: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Kâğıdı açıyorsun. Bir defterden koparılmış kareli bir sayfa. Kurşun kalem. Eğri, aceleci harfler. Rüstem’in yazısı; Rüstem okulda hep yazısından çakardı.'],
      [N, 'Sokağa çıkıyorsun. Kapıyı kim vurduysa çoktan gitmiş. Yokuşun aşağısında bir çocuk koşuyor; ayakkabıları büyük, adımları küçük. Birinin yolladığı bir çocuk.'],
      [N, 'Sokak lambasının altında okuyorsun: “Kuzum. Beni arama. İyiyim. Şimdilik. Kasadan çıkan kâğıtlar Tahsin’de değil artık. Tahsin birine emanet etti. Halaya sor. Hala her şeyi bilir. Nane şekerlerini topla, yere çöp atmak ayıp. R.”'],
      [N, 'Halaya sor. Kimin halası? Rüstem’in halası yok; Kadir Baba’nın kız kardeşi onun annesi. Nejat’ın halası Mualla Hanım; kırk bir yıldır yok.'],
      [N, 'Kareli sayfa. Kurşun kalem. Bu sayfanın kenarı cetvelle, dikkatle koparılmış. Bir yerden tanıdık geliyor. Bir defterden.'],
      [N, 'Kareli sayfa. Bu sabah Saniye Hanım’ın defterinde koparılmış bir sayfanın dikiş yerini görmüştün. Kırpıntıları. Cetvelle, dikkatle.', 'saniye_anahtar'],
      [N, 'Rüstem dün sana kasayı anlatmıştı: Tahsin açtı, kâğıtları sakladı. Şimdi diyor ki Tahsin onları da elinden çıkarmış. Bir kâtip bir kâğıdı kime emanet eder?', 'rustem_yalniz'],
      [N, 'Kulağında Ferit’in sesi: babamın da böyle bir sağ kolu olsaydı. Ferit’in babası. Kırk bir yıl. Ve bir hala.', 'ferit_ret'],
      [N, 'Leyla omzunun üstünden okuyor. Nefesi ensende ılık. “Hala” diyor. “Bu şehirde herkesin bir halası var. Ama herkesin halası her şeyi bilmez.”'],
      [N, 'Kâğıdın kenarında bir leke. Kahve mi, pas mı, deniz suyu mu, bu ışıkta anlaşılmıyor. Kâğıt bir yerde ıslanmış, sonra kurumuş, sonra yeniden ıslanmış. Bir gemide yazılmış bir kâğıt gibi.'],
      [N, 'Pusulanın en altında, imzanın yanında, küçük bir çizim. Yine o eğri dümen. Bilet kartının arkasındakinin aynısı. Rüstem bir şeyi iki kere çizdiyse, ona bakmanı istiyor demektir.'],
      ['leyla', 'Bunu kime göstereceksin? Kadir Baba’ya gösterirsen yeğeninin hâlâ yaşadığını bilir. Ama başkası da bilir. Kimseye göstermezsen, bu kâğıt yalnızca ikimizin olur.'],
      [N, 'Yokuşun başında bir motor sesi. Bir araba farlarını yakmadan duruyor. Kimin arabası olduğu belli değil. Kâğıt elinde. Ne yapacaksın?']],
      ipucu: 'Bir pusula yalnızca okunmaz; kime gösterildiğiyle bir mektuba ya da bir tuzağa dönüşür. Kimin bildiği, Rüstem’i kimin arayacağını ve kimin bekleyeceğini belirler.',
      choices: [
        { t: 'Kadir Baba’ya yolla: “Yeğenin yaşıyor Baba. Sabret.”', to: 'f8r', set: 'pusula_kadir', guven: { kadir: +1 } },
        { t: 'Pusulayı Leyla’nın avucuna kapat: “Senin elin benimkinden temiz. Sende dursun.”', to: 'f8r', set: 'pusula_leyla', guven: { leyla: +1 } },
        { t: 'Pusulayı katla, ayakkabının içine, tabanın altına koy', to: 'f8r', set: 'pusula_sakli', guven: { sahin: +1 } }] },

    f8r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Hilmi’yi çağırıyorsun. Yaşlı şoför pusulayı paltosunun içine koyuyor, başını sallıyor. Yarım saat sonra geri dönüyor. Elinde bir şey yok. “Baba okudu” diyor. “Bir şey demedi. Ağladı mı, bilmiyorum. Pencereye döndü.”', 'pusula_kadir'],
      [N, 'Pusulayı Leyla’nın avucuna koyuyorsun. Leyla avucunu kapatıyor ve kapalı avucunu bir an senin göğsüne bastırıyor. Sonra paltosunun iç cebine koyuyor; sözleşmeyi koyduğu cebe.', 'pusula_leyla'],
      ['leyla', 'İki gecedir cebime koyduğum her kâğıt bir ateş. Bu da öyle. Ama bunu ben taşırım.', 'pusula_leyla'],
      [N, 'Ayakkabını çıkarıyorsun. Pusulayı tabanın altına yerleştiriyorsun. Leyla bunu izliyor ve kahkahasını eliyle bastırıyor. “Ayakkabı boyacısı” diyor. “Her şeyi ayakkabıda saklar.”', 'pusula_sakli'],
      [N, 'Rüzgâr dönüyor. Denizden yangın yerinin kokusu geliyor; ıslak kül, yanmış katran. Leyla burnunu kırıştırıyor. “Bu koku bir hafta çıkmaz” diyor. “Floransa’da bir atölye yanmıştı. Bir yıl çıkmadı.”'],
      [N, 'Yokuşun başındaki araba farlarını yakıyor. Dönüyor. Gidiyor. Kimin olduğunu göremiyorsun. Leyla elini koluna koyuyor. İçeri giriyorsunuz.'],
      [N, 'Salonda Nejat ışıkları tek tek söndürüyor. Avizeyi en son bırakıyor; kolu indirmeden önce bir an yukarı bakıyor, bütün ampullerin yandığı bu avizeye, sanki bir daha göremeyecekmiş gibi.'],
      [N, 'Gece yarısı. Leyla odasına çıkıyor. Kapıda duruyor, sana dönüyor. Bir şey söyleyecek; söylemiyor. Yalnızca “İyi geceler” diyor. İki kelime. Yirmi yılın selamından daha uzun.']],
      next: 'f9' },

    // ---------- Vestiyer, karanlık: bölüm sonu ----------
    f9: { set: 'gazino', mood: 'gece', on: ['saniye'], son: true, lines: [
      [N, 'Uyuyamıyorsun. Salona iniyorsun. Avizenin altında yalnızca ay ışığı. Masalar ters, sandalyeler üst üste. Ortadaki masada yarım K.'],
      [N, 'Vestiyerden bir ses geliyor. Fısıltı değil; alçak, yorgun, kırık bir ses. Telefon. Vestiyerin tezgâhının altındaki eski, siyah telefon. Kırk yıldır kimsenin kullanmadığı.'],
      [N, 'Ayaklarının ucuna basarak yaklaşıyorsun. Tezgâhın arkasında, karanlıkta, bir beyazlık. Saniye Hanım. Omuzlarında Mualla Hanım’ın kürkü.'],
      [N, 'Kürk ona büyük. Yakası çenesine kadar kalkmış. Ahizeyi iki eliyle tutuyor, kulağına bastırıyor.'],
      [N, 'Telefonun kablosu tezgâhın altında kıvrılıyor; kırk yıllık, yer yer bantlanmış. Bu binada herkes bu telefonun bozuk olduğunu sanıyordu. Nejat bile.'],
      [N, 'Kürkün astarı bir yerinden kabarık. Saniye Hanım’ın sol eli konuşurken hep orada, astarın üstünde; bir şeyi tutar gibi, saklar gibi.'],
      ['saniye', 'Yeter. Duyuyor musun beni? Yeter artık. Kırk bir yıl yetti. O çocuğu bırak. O çocuk bir şey bilmiyor.'],
      [N, 'Öbür uçtan bir ses. Buradan kelimeleri seçemiyorsun. Yalnızca tonu: sakin, nazik, sabırlı. Bir çocuğa bir şeyi ikinci kez anlatan bir ses.'],
      ['saniye', 'Babanın hesabı benim hesabım değil. Hiç olmadı. Ben bu kapıda bir askıyı karıştırmadım. Sen benim defterimi karıştırdın.'],
      [N, 'Tespih on bir numarada asılı. Mendilin düğümü ay ışığında. Saniye Hanım konuşurken eli mendile uzanıyor, dokunuyor, çekiliyor.', 'tespih_vestiyerde'],
      [N, 'Saniye Hanım’ın gözü boynundaki tespihe gidiyor. Karanlıkta kehribar hafif bir ışık topluyor. Seni görmüş mü? Görmemiş.', 'tespih_boynunda'],
      [N, 'Elindeki şeker kâğıdı cebinde hışırdıyor. Mavi dümen. Körfez Vapurları.', 'seker_alindi'],
      [N, 'Saniye Hanım bir süre öbür ucu dinliyor. Başını sallıyor; karşısındaki göremediği hâlde. Sonra çok alçak sesle, neredeyse kendine, bir şey söylüyor: “Annen de böyle konuşurdu. Sabırla. Sabırla insanı boğardı.”'],
      [N, 'Bir adım daha atıyorsun. Tahta gıcırdıyor. Saniye Hanım başını kaldırıyor. Gözlüğü yok; seni bulanık görüyor. Ama görüyor.'],
      [N, 'Ahizeyi kapatmıyor. Öbür uçtaki ses hâlâ konuşuyor. Saniye Hanım sana bakarken ahizeyi yavaşça, çok yavaşça, yerine koyuyor. Klik.'],
      ['saniye', 'Uyumadın mı evladım?'],
      [N, 'Sesi sabahki gibi. Dokuzda vestiyeri açan kadının sesi. Kürk omuzlarında. Gözleri ıslak.'],
      [N, 'Ve kapının altından, sokaktan, bir zarf kayıyor. Krem rengi, kalın. Ağzı mühürlü. Mumun üstünde bir dümen.'],
      [N, 'Kapıyı açıp sokağa bakıyorsun. Boş. Yalnızca yokuşun dibinde, iskelede, bir motorun uzaklaşan sesi. Ve denizin ortasında, ay ışığında, beyaz bir vapurun karaltısı.'],
      [N, 'Zarfı açıyorsun. İçinde bir davetiye: “Yarın akşam sekizde, Beyaz Körfez’de. Kehribar gecesini babamın tarafından dinlemek isterseniz. Leyla Hanım da davetlidir. F.”'],
      [N, 'Saniye Hanım davetiyeye bakıyor. Sonra kürkün yakasını çenesinin altında sıkıca kapatıyor. Kırk bir yıldır kimse ona soru sormaya cesaret edemedi. Sen edecek misin?']],
      gelecek: 'Gelecek bölümde: Beyaz Körfez’de bir akşam yemeği. Ferit kırk bir yıl önceki kâğıt oyununu babasının tarafından anlatıyor, Leyla’nın sandalyesini çekiyor ve sana bir kâğıt uzatıyor. Kadir Baba ise o masaya gitmeni istemiyor.' }
  }
};
