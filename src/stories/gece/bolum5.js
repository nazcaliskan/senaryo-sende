import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 5: "Kayıp Senet"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/GECE_KANON.md.
// Dokuzuncu gün. Şafakta kuru havuz (sarnıcın ağzı), Mimar Orhan'ın gelişi (güverte ayakkabısı, mavi tozlu parmaklar, röleve planında
// havuzun altında çizili bir oda), Salih'in İsmail anısı, Kapalıçarşı'da Halıcı Hamdi (otuz yılın halıları; 1970-80'lerde "Sevim Hanım"ın
// L düğümlü halıları; geçen ay halıları soran kulağı kalemli bir adam), Feride annesinin adını duyar: Sevim. Annesinin dikiş kutusunda
// kırmızı ipe bağlı pirinç bir anahtar. Gece yarısı bahçede sahte vuruşlar, kayıkhaneden kaçan biri.
// Bitiş: basamağın altındaki kutuda teknik büyük harflerle tehdit notu (`son: true`, delil tehdit_notu).
// YENİ KARAKTERLER (ortak cast): orhan (Mimar Orhan Tekin), hamdi (Halıcı Hamdi). Mekânlar: bahce, sokak (Kapalıçarşı), kuzguncuk_oda, mahzen.
// Önceki bölümlerden okunan bayraklar: izi_cekti, dehlize_girdi, kapiyi_kapadi, tayfunu_yokladi, kereme_iz, serh_kopya, tayfunu_izledi,
//   tayfun_anahtar, kilide_hayir, kerem_sozlesme, nermine_soz, nermini_zorladi, lemani_sordu, notu_saliha, notu_nermine, notu_sakladi,
//   feride_l, feride_yakin, anneyi_sordu, kerem_disarida, keremi_gonderdi, haliya_bakti, salihe_guvendi, mektubu_aldi, inandi, el_ele.
// Bu bölümün bayrakları (sonraki bölümler okur):
//   vurus_kaydi / sarnici_sordu / havuza_bakti     şafakta (vurus_kaydi: gece vuruşları telefona kaydedilecek)
//   plani_gordu / orhani_yonlendirdi / ayakkabiyi_sordu   Orhan'la bahçede (plani_gordu: delil plan)
//   carsi_feride / carsi_kerem / carsi_yalniz     Kapalıçarşı'ya kiminle
//   hamdiye_dogru / hamdiye_yalan / hamdiye_nermin    Hamdi'ye Salih için ne denildi
//   l_hali_aldi / sevimi_sordu / hamdiye_sordu    L düğümlü halı karşısında (hamdiye_sordu: kulağı kalemli adam)
//   feride_soyledi / birlikte_aradi / feride_bekledi  Feride'ye "annen Leman olabilir"
//   anahtar_aldi / anahtar_feridede / anahtar_kutuda   dikiş kutusundaki pirinç anahtar (7. bölümde sarnıç parmaklığı)
//   bagirdi / tas_atti / kayikhaneye_kostu        gece yarısı kuru havuzda
// Gizli sayaçlar: sir (vurus_kaydi, plani_gordu, ayakkabiyi_sordu, hamdiye_sordu, kayikhaneye_kostu), iz (havuza_bakti, hamdiye_nermin,
//   l_hali_aldi, feride_soyledi, tas_atti).

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış e0soguk (mahzen kapısında havada bir ayak); görev g5_senet, yan g5_yan.
//   e4 bölündü (ilk kısım e4’te) -> g5kanit (kanıt): Hamdi Salih’in yerine gelen yabancıya bir işaret soruyor; Nermin’in halıya koyduğu
//     teşekkür düğümü her yolda doğru, l_notu yanlış, dut yaprağı komik -> g5kanit_iyi / g5kanit_kotu -> e4k; g5_hamdi_acik /
//     g5_hamdi_temkinli e5a’da Hamdi.
//   e6 -> g5salih (sohbet): dönüşte Salih kulübeden büyük harfle yazıyor -> g5salih_iyi / _kotu -> e6b; g5_salih_yat / _bekle / _sondur
//     e9’da Salih.
//   e7 süreli karar (10 sn, varsayılan feride_bekledi: bir şey dememek).
//   e8a -> g5sira (sıra, koşullardan plan): gece yarısı nöbetinin sırası, Salih’in ve Nermin’in kurallarıyla (Salih oturmadan fener
//     sönmez, fener sönmeden Nermin çıkmaz, Nermin yerine geçmeden ızgaraya eğilinmez) -> g5sira_iyi / _kotu -> e9; g5_nobet_dogru /
//     g5_nobet_karisik e9’da. Bayraklar bölüm içinde kalır; gizemin ipuçlarına dokunulmaz.
export const bolum5 = { start: 'e0soguk',
  onceki: [
    ['Gece yarısı, Nermin yanındayken bahçenin altından aceleci yirmi bir vuruş geldi.'],
    ['Tapuda 1951 şerhi çıktı: yalı kız evlatta kalır, erkek evlat satamaz.'],
    ['Nermin’e bir hafta söz verdin. Bileklerinizde kırmızı birer düğüm.', 'nermine_soz'],
    ['Kutunun çift dibinde bir not: “İsmail, gidiyorum. Senet sarnıçta. L.”'],
    ['Feride’nin annesinin kutusunda bir fotoğraf: “L. 1969.”']],
  gorevler: [
    { id: 'g5_senet', ad: 'Kayıp senet', alt: 'Bir kuru havuz, bir mimar, bir halıcı, bir kutu. Senet nerede, kim arıyor?',
      adimlar: [{ id: 'havuz', ad: 'Havuz için bir şey yap' }, { id: 'orhan', ad: 'Mimarı karşıla' }, { id: 'hamdi', ad: 'Hamdi’ye Salih’in işaretini göster' },
        { id: 'sevim', ad: 'Hamdi’ye bir şey sor' }, { id: 'meydan', ad: 'İskele meydanında bir şey yap' }, { id: 'anahtar', ad: 'Pirinç anahtara karar ver' },
        { id: 'nobet', ad: 'Gece nöbetini kur' }, { id: 'ses', ad: 'Izgaranın altındaki sese bir şey yap' }], gerek: 4,
      odul: { not: 'Sabah Hamdi Salih’e bir koli yolladı. İçinde kök boyalı bardak ve bir not: “Köşe senin. Boş durmasın.”' } },
    { id: 'g5_yan', ad: 'Otuz yıl, iki kelime', yan: true, alt: 'Salih yerinden kalkamıyor. Onun yerine yürüdüğün yolda kim ne soracak?',
      adimlar: [{ id: 'yol', ad: 'Çarşıya kiminle gideceğini seç' }, { id: 'selam', ad: 'Salih’in selamını götür' }, { id: 'salih', ad: 'Salih’e cevap yaz' },
        { id: 'feride', ad: 'Feride’nin yanında dur' }], gerek: 3,
      odul: { not: 'Gece kulübenin önünde Salih’in şapkası bir taburenin üstünde duruyordu. Altında kömürle iki kelime: “İYİ GİTTİN.”' } }],
  nodes: {
  e0soguk: { set: 'mahzen', mood: 'gergin', soguk: true, lines: [
    [N, 'Gece. Bir mahzen kapısı. Otuz yıldır bu kapıdan inmeyen bir kadın eşikte duruyor.'],
    [N, 'Üçüncü basamağın üstünde bir ayak. Havada. Bir saniye, iki, üç.'],
    [N, 'Bundan önce kuru bir havuz var, ızgaranın kenarında taze taş tozu.']],
    next: 'e1' },
  e1: { set: 'bahce', bolum: 'Bölüm 5 · Kayıp Senet', mood: 'safak', on: ['salih', 'nermin'], lines: [
    [N, 'Şafakta Salih’i kuru havuzun başında buluyorsun. Bütün gece orada oturmuş: sırtı taş kenarda, fener sönmüş, şapkası dizinde.'],
    [N, 'Havuz eski, sığ, yosunlu. Ortada paslı bir fıskiye borusu, dipte yaprakların altında demir bir ızgara. Lağım ağzı gibi. Ama bahçede lağım ne arar?'],
    ['salih', 'Babam bu havuza hiç su doldurmadı. Ben sordum, “Dolarsa taşar” dedi. Neyin taşacağını söylemedi.'],
    [N, 'Nermin havuzun öbür ucunda, servinin gölgesinde. Gün ağardıkça gövdeye biraz daha yaklaşıyor.'],
    ['nermin', 'Vuruşlar buradan geliyordu. Bu ızgaranın altından. Sabaha kadar kulağımı yere dayadım. Saat ikide bir kez daha. Yine aceleci. Yine yirmi bir.'],
    ['nermin', 'Biri benim sesimle konuşuyor. Bir insanın sesi çalınır mı? Otuz yıl sustum, sonra bir gece sesimi bir yabancının ağzında buldum.'],
    [N, 'Izgaraya eğilince yüzüne serin bir hava vuruyor. Lavanta değil bu; taş tozu. Yeni kırılmış taşın kuru, keskin kokusu.'],
    [N, 'Izgaranın kenarında kibrit kutusu kadar, taze kırılmış beyaz bir taş parçası. Olay şu: biri aşağıda bir duvarı oyuyor ve parçalar yukarı sıçrıyor.'],
    [N, 'Basamaktaki izin fotoğrafı telefonunda. Bahçe çamurunda başka iz yok. Yabancı bahçeden değil, aşağıdan geliyor.', 'izi_cekti'],
    [N, 'Dün dehlizde kesik halat ve motor yağı görmüştün. Yabancı denizden geliyor, denize dönüyor.', 'dehlize_girdi'],
    [N, 'Nermin’in bileğinde dünkü söz düğümü, seninkinde de. İkiniz aynı anda bileklerinize bakıyorsunuz.', 'nermine_soz'],
    [N, 'Tayfun dün tapuda gözünü bile kırpmamıştı; şerhi biliyordu. Peki bu ızgaranın altındakini de biliyor mu?', 'tayfunu_izledi'],
    ['salih', 'Bugün mimar gelecek. Tayfun Bey’in adamı. Kayıkhaneyi görmek istiyor. Ben görmesini istemiyorum. Ama bekçi artık sensin.']],
    ipucu: 'Bu ızgaranın altında bir oda var. Sesi kaydedersen bir kanıt, Salih’e sorarsan bir hatıra, eğilip bakarsan bir derinlik bulursun.',
    choices: [
      { t: 'Telefonunu ayarla: bu gece vuruşları kaydedeceksin, saniyesi saniyesine.', to: 'e1a', set: 'vurus_kaydi', adim: 'g5_senet.havuz', guven: { sir: +1 } },
      { t: 'Salih’e sor: “Bu evin bir sarnıcı mı var?”', to: 'e1a', set: 'sarnici_sordu', adim: 'g5_senet.havuz', guven: { salih: +1 } },
      { t: 'Feneri yak, ızgaranın arasından aşağıya bak.', to: 'e1a', set: 'havuza_bakti', adim: 'g5_senet.havuz', guven: { iz: +1 } }] },

  e1a: { set: 'bahce', mood: 'safak', on: ['salih', 'nermin'], lines: [
    [N, 'Telefonunda bir ses kayıt uygulaması açıyorsun. Nermin ekrana uzaktan bakıyor ve ses dalgaları kıpırdayınca irkiliyor.', 'vurus_kaydi'],
    ['nermin', 'Benim sesimi de kaydetmiş miydi o makine? Dün gece? Hayır mı? İyi. Benim vuruşlarım kimsenin cebinde durmasın.', 'vurus_kaydi'],
    [N, 'Ama bir sonraki cümlesi bambaşka: “Onunkini kaydet ama. Hepsini. Aradaki boşlukları da.” Gözleri ilk kez öfkeli.', 'vurus_kaydi'],
    ['salih', 'Sarnıç mı? Var. Babam “su deposu” derdi. Paşa zamanından. Yağmur suyu toplarlarmış. Bahçenin altında, havuzun dibinde. Ağzını babam kapattı. Ben doğmadan.', 'sarnici_sordu'],
    ['salih', 'Bir kez sordum, “Ne var orada?” Babam kızdı. Hayatımda bir kere kızdı. “Orada bir yemin var” dedi. Bir yemin. Su değil.', 'sarnici_sordu'],
    [N, 'Feneri ızgaradan tutuyorsun, ışık iniyor iniyor: iki metre, üç. Sonra taş bir merdivenin basamakları. Merdiven karanlıkta suya iniyor, su kıpırdıyor.', 'havuza_bakti'],
    [N, 'Merdivenin yarısında kapalı bir demir parmaklık. Arkasında suyun üstünde kuru bir sahanlık. Sahanlıkta bir şey var; sandık mı yatak mı, ışık yetmiyor.', 'havuza_bakti'],
    [N, 'Parmaklığın taşa girdiği yerde harçta taze bir yara. Biri sökmeye çalışmış, demirin üstüne beyaz toz yağmış.', 'havuza_bakti'],
    [N, 'Güneşin ilk ışığı servinin tepesine değer değmez Nermin dönüp merdivensiz yoldan, arkasına bakmadan kayıkhaneye yürüyor.'],
    [N, 'Salih onun arkasından bakıp sana dönüyor; yorgun, gözlerinin altı mor.'],
    ['salih', 'Otuz yıldır onun gün doğarken kaçışını izliyorum. Alışamadım. Bir hafta daha dedi, değil mi? Bir hafta. Ben de babam gibi oldum. Yeminim var, suyum yok.']],
    next: 'e2' },

  e2: { set: 'bahce', bolum: 'Sabah, saat 10.00', on: ['orhan', 'salih'], lines: [
    [N, 'Saat onda bahçe kapısı, Tayfun’unki gibi parlak ve yeni bir anahtarla açılıyor.'],
    [N, 'Kapıdan alıcının mimarı Orhan giriyor: kırklarının ortasında, yanık yüzlü, kıvırcık kır saçlı. Kasımda keten gömlek, lacivert yelek, kulağının arkasında kurşun kalem.'],
    ['orhan', 'Günaydın! Orhan. Orhan Tekin. Mimar. Siz {ad} olmalısınız, Tayfun Bey çok bahsetti. Salih Usta! Ellerinizden öperim, bu bahçeyi otuz yıl ayakta tutan sizsiniz.'],
    [N, 'Salih’in elini sıkıyor. Salih elini geri çekerken avucuna bakıyor; Orhan’ın elinden avucuna ince, mavi bir toz geçmiş.'],
    [N, 'Ayağında lacivert, kaymaz tabanlı güverte ayakkabısı; kenarında kurumuş beyaz bir çizgi. Kasımda kim güverte ayakkabısı giyer yahu?'],
    [N, 'Ölçüsünü tahmin etmeye çalışıyorsun. Büyük. Ama ayakkabıyı gözle ölçmek yalanı gözle ölçmek kadar zor.', 'izi_cekti'],
    ['orhan', 'Ben yalnızca bakmaya geldim. Röleve. Ölçü. Temel. Alıcı burayı otel gibi yapmak istiyor, bilirsiniz, spa, asansör. Eski evler yeni ciğer ister.'],
    [N, 'Kolunun altındaki ruloları açıp yine sarıyor. Rulonun ucundan bir kâğıt sarkıyor: bahçenin kurşun kalemle çizilmiş titiz bir planı.'],
    ['orhan', 'Kayıkhaneyle başlayalım mı? Tayfun Bey özellikle istedi. Eski kapı varmış, mahzene açılan. Çok romantik. Bir de şu havuz. Havuzun altı dolgu mu, boş mu, onu anlamam lazım.'],
    [N, 'Havuzun altı. İlk on dakikada, kimseye sormadan, doğrudan havuzun altını soruyor ve Salih’in yüzünde bir kas kıpırdıyor.'],
    [N, 'Orhan gözünü kısıp yalının cephesine bakıyor. Mahzenin denize bakan küçük parmaklıklı penceresine. Kırmızı iplik hâlâ orada sallanıyor.'],
    ['orhan', 'Şu pencere ne güzel. İçeriden bakınca görünmüyor, değil mi? Eski ustalar böyle şakalar yapardı.'],
    [N, 'İçeriden bakınca görünmüyor; bunu nereden biliyor? Mahzene hiç inmedi. Ya da inmediğini söylüyor.']],
    ipucu: 'Bu adam çok konuşuyor ve çok şey biliyor. Kâğıtlarına bakarsan ne bildiğini, ayakkabısını sorarsan nereden geldiğini görürsün. Onu yönlendirirsen, neyi görmeyeceğine sen karar verirsin.',
    choices: [
      { t: '“Planınıza bakabilir miyim? Merak ettim.”', to: 'e2a', set: 'plani_gordu', adim: 'g5_senet.orhan', delil: 'plan', guven: { sir: +1 } },
      { t: 'Onu kayıkhaneden uzaklaştır: “Önce yalının içini gösteririm.”', to: 'e2a', set: 'orhani_yonlendirdi', adim: 'g5_senet.orhan', guven: { salih: +1 } },
      { t: 'Gülümse: “Güzel ayakkabılar. Denizci misiniz?”', to: 'e2a', set: 'ayakkabiyi_sordu', adim: 'g5_senet.orhan', guven: { sir: +1 } }] },

  e2a: { set: 'bahce', on: ['orhan', 'salih'], lines: [
    ['orhan', 'Tabii, tabii. Mimarın planı herkese açıktır. Tasarı aşamasında yani.', 'plani_gordu'],
    [N, 'Ruloyu açıyor: bahçe, yalı, kayıkhane, ölçüler, kot farkları, ağaçların yerleri, gül ağacı bile. Titiz, temiz, teknik bir el.', 'plani_gordu'],
    [N, 'Havuzun altında kesik çizgilerle havuzdan büyük bir dikdörtgen çizilmiş; merdiveni, sahanlığı, parmaklığı bile var. Yanında köşeli büyük harflerle: SARNIÇ, KURU KISIM.', 'plani_gordu'],
    [N, 'Ne Kerem’in dosyasında ne tapuda böyle bir oda var. Mimar havuzun altına hiç bakmadan parmaklığı nasıl çizer?', 'plani_gordu'],
    [N, 'Orhan bakışını fark edip ruloyu hızla kapatıyor. “Tahmin” diyor gülerek. “Eski yalılarda hep olur. Mesleki önsezi.”', 'plani_gordu'],
    [N, 'Orhan bir an duraksıyor: “Tabii, tabii. Önce içerisi.” Ama kapıya yürürken başı iki kere kayıkhaneye dönüyor.', 'orhani_yonlendirdi'],
    [N, 'Salonu, mutfağı, üst katı gezdiriyorsun. Orhan her odada lazer ölçeri duvara tutup deftere yazıyor. Piyanonun önünde duruyor, kapağa dokunmamaya özellikle dikkat ediyor.', 'orhani_yonlendirdi'],
    [N, 'Mahzen kapısının önünde Orhan’ın adımı hızlanıyor. “Burası su aldı” diyorsun; gülümsemesi bir santim daralıyor.', 'orhani_yonlendirdi'],
    [N, 'Salih, Orhan yalının içinde kaldıkça kayıkhanenin kapısının önünde kollarını kavuşturmuş, bir nöbetçi gibi bekliyor.', 'orhani_yonlendirdi'],
    ['orhan', 'Denizci mi? Ha ha. Yok canım. Hafta sonları biraz yelken. Küçük bir teknem var, Moda’da. Bu ayakkabılar da onun için. Kaymaz.', 'ayakkabiyi_sordu'],
    [N, 'Yeni ayakkabısını gösteren çocuk gibi ayağını kaldırıyor: balık kılçığı taban, kenarda tuz çizgisi, ökçenin kenarında ince mavi bir toz.', 'ayakkabiyi_sordu'],
    [N, 'Balık kılçığı. Bu sabah basamaktaki izdeki çizgiler gibi. Gözün “aynı” diyor; aklın, bu desenden binlerce ayakkabı olduğunu hatırlatıyor.', 'ayakkabiyi_sordu'],
    [N, 'Öğleye doğru Orhan gidiyor ve kapıda bir kartvizit bırakıyor: “Teras Mimarlık.” Kartın köşesinde parmak izi gibi mavi bir leke var.'],
    ['orhan', 'Yarın yine gelirim. Havuzu açtırmam lazım. Tayfun Bey’in talimatı. Siz rahatsız olmayın, ben işçilerimi getiririm.']],
    next: 'e2b' },

  e2b: { set: 'bahce', on: ['orhan', 'feride'], lines: [
    [N, 'Orhan kapıya yürürken duvarın üstünde bir baş beliriyor: Feride, sandalyeye çıkmış, elinde fincan, saçı tokasından kurtulmuş.'],
    ['orhan', 'Aa, komşu! Günaydın. Orhan. Mimar. Ne güzel bir ev, sizinki. Ahşap, cumbalı, eğri. Eğri evler dürüst olur, ben hep söylerim.'],
    ['feride', 'Dürüst evler mi? Ben de evler yalan söyler diye bilirdim. Özellikle sabahları.'],
    [N, 'Orhan duvarın dibine kadar gelip başını kaldırıyor. Gülüşü geniş, beyaz, kendinden emin; otel lobisi gülüşü.'],
    ['orhan', 'Sizin ev Sevim Hanım’ın evi değil miydi? Eski kayıtlarda öyle geçiyor. Rıza ve Sevim. Annenizdir herhalde. Başınız sağ olsun.'],
    [N, 'Feride’nin fincanı yarı yolda duruyor. Annesinin adı bir yabancının ağzından “eski kayıtlar” diye çıktı.'],
    ['feride', 'Annemi kayıtlardan mı tanıyorsunuz? Ne ilginç. Ben de onu hâlâ tanımaya çalışıyorum.'],
    [N, 'Orhan bir şey diyecekken vazgeçip saatine bakıyor: “Geç kaldım.” Kimseye geç kalmadığı belli. Çıkarken Feride’nin evine uzun uzun, ölçer gibi bakıyor.'],
    [N, 'Feride sandalyesinden inmiyor; fincanı iki eliyle tutmuş, arkasından bakıyor, sonra sana dönüyor.'],
    ['feride', 'Bu adamı sevmedim. Çok gülüyor. Çok gülen adam bir şeyi örtüyordur. Annem öyle derdi. Annem çok şey derdi.'],
    ['feride', 'Bir de... sen ona gülümsedin mi? Gülümsedin. Gördüm. Bir daha gülümseme. Yani gülümse ama ona değil.'],
    [N, 'Bunu söyleyip duvardan iniyor ve sandalye sallanıyor. Duvarın arkasından, kendi söylediğine kendi kendine gülen bir ses geliyor.']],
    next: 'e3' },

  e3: { set: 'bahce', bolum: 'Öğle', on: ['salih', 'nermin'], lines: [
    [N, 'Kulübede Salih Nermin’in son halısını katlıyor: lacivert zemin, kenarda yine dalgalar. Ortada bu sefer merdiven değil, içinde bir yüz olan bir pencere.'],
    ['salih', 'Mevsim halısı. Her mevsim bir tane. Hamdi Usta’ya götürürüm. Kapalıçarşı. Otuz yıldır. Bu mevsim gidemem. Kalbim değil. O adam. Bahçeyi o adama bırakamam.'],
    [N, 'Halıyı katlarken parmakları her düğümün üstünden ezberle geçiyor. Bu halıların hiçbirini o dokumadı ama hepsini o taşıdı.'],
    ['salih', 'Babamı sormuştun. İsmail. Hiç sormadın da ben anlatayım. Babam bu bahçede kırk yıl çalıştı. Bir gün olsun çarşıya inmedi. Bir gün olsun denize girmedi.', 'notu_saliha'],
    ['salih', 'İsmail babamın adı. Kâğıdı gösterdiğin akşamdan beri o notu düşünüyorum. Kızlara basamağı öğret. Bana öğretti mi? Öğretti. Bilmeden öğrendim.', 'notu_saliha'],
    ['salih', 'Babamı hiç anlatmadım sana. İsmail. Bu bahçenin bahçıvanıydı. Bana gül budamayı, susmayı öğretti. Bir de basamağa basmamayı.', '!notu_saliha'],
    ['salih', 'Yetmiş bir yılında bir şey olmuş. Ben doğmadan beş yıl önce. Annem anlatırdı, babam her kasım bir gece eve gelmezmiş. Hep on dördünde. Sabah ellerinde yosun, tırnaklarında taş tozu.'],
    ['salih', 'Necdet Bey her yaz gelirdi. Babamı hiç sevmezdi. Bir kere bahçede babamın ensesine şöyle bir baktı. Ben yedi yaşındaydım. O bakışı hiç unutmadım. Bir adam bir adama öyle bakmaz. Öyle bir alacaklıya bakılır.'],
    [N, 'Salih halıyı bir paket gibi ipe bağlayıp sana uzatıyor ve ip, ellerinin arasında bir an gerili kalıyor; bırakmakta zorlanıyor.'],
    ['salih', 'Hamdi Usta’ya götür. Para meselesini o bilir, sen karışma. Bir de... ona selam söyle. Benim yerime ilk kez başkası gidiyor. Ne der, bilmem.'],
    [N, 'Kulübenin kapısına bir gölge düşüyor: Nermin. Gündüz vakti, dut ağacının gölgesinde duruyor. Bir adım ötesi güneş.'],
    ['nermin', 'Halıya bir şey ekledim. İçine. Hamdi Usta’ya. Kenarın altına bir düğüm. Bir harf. Teşekkür. Otuz yıldır bir kere bile ona teşekkür etmedim.'],
    [N, 'Salih başını kaldırıyor. Nermin gündüz, güneşin bir adım gerisinde, biriyle konuşuyor. Salih’in şaşkınlığı hem sevince yakın hem korkuya.'],
    ['nermin', 'Bir şey daha. Sevim diye bir kadını sor ona. Annem bir kere söylemişti. “Sevim Hanım’ın halıları Hamdi’de” demişti. Ben çocuktum. Kimdir, hiç sormadım. Bu hafta her şeyi sormam lazım gibi.'],
    [N, 'Dut yaprakları kıpırdıyor, bir ışık lekesi Nermin’in çıplak ayağına düşüyor. Ayağını çekmiyor; lekeye böceğe bakar gibi bakıyor.'],
    [N, 'Sonra leke kayıyor ve Nermin de kayıkhanenin karanlığına kayboluyor; arkasında dut yapraklarının üstünde ince, ıslak iki iz kalıyor.'],
    [N, 'Halı kucağında ağır ve ılık, bir insanın üç ayı kadar ağır. Kapıya yürürken Salih arkandan sesleniyor.'],
    [N, 'Salih’in gözü duvardaki Kasım 1996 takvimine kayıyor. Otuz yıldır koparmadığı yaprak bu hafta ilk kez ona yük gibi geliyor.'],
    ['salih', 'Tek gitme. Çarşı kalabalık. O adamın arkadaşları olabilir. Kim olursa olsun, birini yanına al.']],
    ipucu: 'Çarşıya kimi götürürsen, Hamdi’nin anlatacakları ona da kalacak. Bazı hikâyeler bir kişiye fazla, iki kişiye az gelir.',
    choices: [
      { t: 'Feride’yi çağır. Çarşıyı o bilir.', to: 'e4', set: 'carsi_feride', adim: 'g5_yan.yol', guven: { feride: +1 } },
      { t: 'Kerem’i ara. Arabası var.', to: 'e4', set: 'carsi_kerem', adim: 'g5_yan.yol', guven: { kerem: +1 } },
      { t: 'Tek git. Halı da sır da sende kalsın.', to: 'e4', set: 'carsi_yalniz', adim: 'g5_yan.yol', guven: { salih: +1 } }] },

  e4: { set: 'sokak', bolum: 'Kapalıçarşı', mood: 'normal', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    [N, 'Kapalıçarşı’nın kubbelerinin altı gündüz bile loş: lambalar, bakır tepsiler, kafanın üstünden uçan çay tepsisi. Bir haftalık sessizlikten sonra kulakların sersemliyor.'],
    [N, 'Feride önden yürüyor, dönüp dönüp bakıyor. Çocukken annesiyle gelirmiş. “Annem hep aynı sokağa saparsa ben o sokağa sapmazdım. Neden, hiç sormadım.”', 'carsi_feride'],
    [N, 'Kerem halıyı omzunda taşımakta ısrar ediyor; üç sokak sonra omuz değiştiriyor, beş sokak sonra sana veriyor. “Ben emlakçıyım, hamal değil. Ama bunu söylediğime utanıyorum.”', 'carsi_kerem'],
    [N, 'Kerem’in telefonu cebinde titriyor; bakıp ters çeviriyor, bir kere, bir kere daha, üçüncüsünde kapatıyor. Sana bakmıyor.', 'carsi_kerem'],
    [N, 'Halı kucağında, kalabalık seni itip çekiyor. Salih otuz yıl bu yolu kucağında bir sırla yürümüş, kimse ne taşıdığını sormamış. Burada herkes bir şey taşıyor zaten.', 'carsi_yalniz'],
    [N, 'Halıcılar Çarşısı’nın dibinde, iki dükkân arasına sıkışmış dar bir kapı. Solmuş tabela: Hamdi Halı, 1961.'],
    [N, 'Taburede halıcı Hamdi oturuyor, Salih’in otuz yıldır halılarını sattığı adam: yetmişini geçmiş, bembeyaz bıyıklı, kalın gözlüklü, dizinde baston. Halının saçaklarını tarıyor; gözleri değil, elleri bakıyor.'],
    ['hamdi', 'Bu halıyı tanırım. Kapıdan girmeden tanırım. Kokusundan. Sobayla lavanta. Ama getiren Salih değil.'],
    [N, 'Gözlüğünü indirip seni bir halının düğümlerini sayar gibi uzun uzun süzüyor.']],
    next: 'g5kanit' },

  // Mini oyun (kanıt): Hamdi, Salih’in yerine gelen yabancıdan bir işaret istiyor. Nermin’in teşekkür düğümü e3’te her yolda halıda.
  g5kanit: { set: 'sokak', mood: 'normal', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    ['hamdi', 'Salih’in halısını getiren yabancıya ben halı almam evladım. Salih seni gönderdiyse bir işaret verir. Hep verir.'],
    [N, 'Hamdi bastonunu dizine yatırıp bekliyor. Dükkânın önünden bir çay tepsisi uçarak geçiyor; kimse dökmüyor.']],
    ipucu: 'Bu halıyı Salih taşıdı ama dokuyan başkası. Dokuyan bu mevsim halıya bir şey ekledi.',
    oyun: { tur: 'kanit', kim: 'hamdi', soru: 'Hamdi’ye ne gösteriyorsun?', esyalar: [
      { id: 'dugum', ad: 'Halının kenarındaki düğüm', t: 'Nermin bu sabah söyledi: kenarın altına küçük bir düğüm, bir harf. Teşekkür.', sonuc: 'dogru', tepki: 'Hamdi kenarı kaldırıp düğümü parmağıyla buluyor, uzun uzun okşuyor. “Otuz yılda dokuyan bana ilk kez bir şey söyledi” diyor. Sesi çatallaşıyor.' },
      { id: 'not', delil: 'l_notu', sonuc: 'yanlis', tepki: 'Hamdi kâğıdı okumadan geri uzatıyor. “Bu benim işim değil evladım. Ben düğüm okurum, mektup değil.”' },
      { id: 'yaprak', ad: 'Kulübeden bir dut yaprağı', t: 'Halının iplerinin arasına takılmış. Salih’in dutundan.', sonuc: 'komik', tepki: 'Hamdi yaprağı kokluyor. “Dut. Salih’in dutu” diyor. “Ama bir yaprakla kimse kefil olmaz. Dut ağacı da olmaz.”' }],
      sonucMetni: { dogru: 'Hamdi gözlüğünü siliyor. Şimdi konuşacak.', yanlis: 'Hamdi bastonuna dayanıyor. Halıyı bırakmıyor, seni de.', komik: 'Hamdi gülüyor ama gözlüğünün üstünden bakmaya devam ediyor.' } },
    choices: [
      { t: 'Hamdi düğümü tanıdı.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_hamdi_acik', adim: 'g5_senet.hamdi' },
      { t: 'Hamdi temkinli kaldı.', to: 'g5kanit_kotu', set: 'g5_hamdi_temkinli' }] },

  g5kanit_iyi: { set: 'sokak', mood: 'normal', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    [N, 'Hamdi düğümün üstüne bir saniye avucunu koyuyor, bir sıcaklığı ölçer gibi.'],
    ['hamdi', 'Salih bu düğümü bilmiyordur. Bilseydi getirmezdi, utanırdı.']],
    next: 'e4k' },

  g5kanit_kotu: { set: 'sokak', mood: 'normal', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    [N, 'Hamdi halının saçaklarını taramaya devam ediyor; elleri bakıyor, gözleri sende.'],
    ['hamdi', 'Halıyı tanıyorum. Seni tanımıyorum. İkisi aynı şey değil.']],
    next: 'e4k' },

  e4k: { set: 'sokak', mood: 'normal', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    ['hamdi', 'Otuz yıl. Her mevsim. Bir gün olsun aksatmadı. Şimdi kucağında halıyla bir yabancı. Salih nerede, evladım?']],
    ipucu: 'Hamdi bir yabancıya sırrını açmaz. Ona ne söylediğin, arka odanın kapısını açıp açmayacağını belirleyecek.',
    choices: [
      { t: 'Doğruyu söyle: “Kalbi. Yatıyor. Beni o gönderdi.”', to: 'e5', set: 'hamdiye_dogru', adim: 'g5_yan.selam', guven: { salih: +1 } },
      { t: 'Geçiştir: “İşi vardı. Selamı var.”', to: 'e5', set: 'hamdiye_yalan', adim: 'g5_yan.selam' },
      { t: '“Bu halıları dokuyanı tanıyorum. Nermin’i.”', to: 'e5', set: 'hamdiye_nermin', adim: 'g5_yan.selam', guven: { iz: +1 } }] },

  e5: { set: 'sokak', mood: 'normal', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], delil: 'l_dugumu', lines: [
    [N, 'Hamdi’nin elleri saçakların üstünde duruyor ve bir süre kımıldamıyor.', 'hamdiye_dogru'],
    ['hamdi', 'Kalbi. Biliyordum. Geçen mevsim geldiğinde merdiveni iki kere dinlenerek çıktı. Dur, otur. Çay söyleyeyim.', 'hamdiye_dogru'],
    [N, 'Hamdi nezaketen başını sallıyor ama gözleri inanmıyor. Otuz yıl işi olmayan adamın bugün birden işi çıkmış, öyle mi?', 'hamdiye_yalan'],
    ['hamdi', 'Peki, peki. Salih’in işi. Neyse. Halıyı bırak. Parayı her zamanki yere yatırırım.', 'hamdiye_yalan'],
    [N, 'Hamdi’nin bastonu kayıp düşüyor. Ne sen eğiliyorsun ne o; baston tahtada yuvarlanıp duruyor.', 'hamdiye_nermin'],
    ['hamdi', 'Nermin. Otuz yıldır bu adı ağzıma almadım. Salih de almadı. “Dokuyan” derdik. “Dokuyan iyi mi?” “İyi.” Otuz yıl, iki kelime.', 'hamdiye_nermin'],
    [N, 'Hamdi kalkıp dükkânın arkasındaki perdeyi aralıyor. Arka oda dar, uzun ve tavana kadar halı dolu; burada da lavanta kokusu var.'],
    ['hamdi', 'Hepsi onun. Satmadıklarım. Satamadıklarım. Bir kısmını satmaya kıyamadım. Otuz yılda dokuz yüz düğüm daha sık dokumaya başladı, bilir misin? Elleri ustalaştı. Hiç dışarı çıkmayan biri dünyayı halıya döktü.'],
    [N, 'Köşede eski bir semaver, iki bardak; birinin dibinde kök boyası. Salih otuz yıl hep bu bardaktan çay içmiş.'],
    ['hamdi', 'Salih buraya gelince hep o köşeye oturur. Konuşmaz. Ben anlatırım, o dinler. Sonra bir tek şey sorar: “Bu halı kaça gider?” Ben söylerim. O da başını sallar. Pazarlık etmez. Bir kere etmedi.'],
    [N, 'Halıları tek tek açıyor: merdivenler, pencereler, dalgalar, kayıklar. Birinde bir tuşu kırmızı olan bir piyano, birinde bir tepsi, birinde sırtı dönük, elinde fener tutan bir adam.'],
    [N, 'En dipte, öbürlerinden ayrı, bez bir torbaya sarılmış bir halı duruyor ve Hamdi onu açarken elleri yavaşlıyor.'],
    ['hamdi', 'Bu onun değil. Bu daha eski. Bin dokuz yüz yetmiş üç. Ben o zaman genç bir çıraktım. Bu halıyı bir balıkçı getirdi. Sonraki yıllarda bir kadın getirmeye başladı. Kuzguncuk’tan. Sevim Hanım.'],
    [N, 'Koyu kırmızı bir halı, ortasında aşağı inen bir merdiven, üçüncü basamağı beyaz. Köşede gizlenmiş küçük beyaz bir düğüm: bir harf. N değil. L.'],
    [N, 'Feride’nin halısındaki N, bu halıdaki L; aynı merdiven, aynı beyaz basamak, yirmi yıl arayla iki ayrı elden.', 'haliya_bakti'],
    ['hamdi', 'Sevim Hanım hep bir halı getirirdi, her mevsim, yirmi beş yıl. Sonra bir gün “Ellerim yoruldu Hamdi Bey” dedi. Gelmedi. Bunu satamadım. İlkiydi. Saklıyorum.']],
    ipucu: 'İki halı, iki harf, aynı merdiven. Hamdi sana birini emanet edebilir, bir yüz anlatabilir ya da son ziyaretçisini söyleyebilir.',
    choices: [
      { t: '“Bu halıyı bana emanet eder misiniz? Birine göstermem lazım.”', to: 'e5a', set: 'l_hali_aldi', adim: 'g5_senet.sevim', guven: { iz: +1 } },
      { t: '“Sevim Hanım nasıl biriydi? Yüzünü hatırlıyor musunuz?”', to: 'e5a', set: 'sevimi_sordu', adim: 'g5_senet.sevim' },
      { t: '“Son zamanlarda başka biri bu halıları sordu mu?”', to: 'e5a', set: 'hamdiye_sordu', adim: 'g5_senet.sevim', guven: { sir: +1 } }] },

  e5a: { set: 'sokak', mood: 'normal', on: ['hamdi', 'feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    [N, 'Hamdi halıyı bez torbaya geri sarıyor ve sana uzatırken bir an bırakmıyor.', 'l_hali_aldi'],
    ['hamdi', 'Elli yıldır bu dükkândan çıkmadı. Geri getir. Ama önce kime göstereceksen göster. Bu halı bir mektup gibi; doğru adrese gitmezse yanar.', 'l_hali_aldi'],
    ['hamdi', 'Uzun boylu. Senin kadar. Saçları açık kumral, sonra ağardı. Gülerken burnunu kırıştırırdı. Sol bileğinde hep bir kurdele bağlıydı. Kırmızı. Hiç çıkarmazdı.', 'sevimi_sordu'],
    ['hamdi', 'Bir kere çay içerken kurdele kaydı. Altında bir iz gördüm. İp izi. Eski. Gözümü kaçırdım. O da kurdeleyi düzeltti. Sonra bana “Her halıda bir deniz olsun Hamdi Bey” dedi. O günden beri ben de öyle söylerim.', 'sevimi_sordu'],
    ['hamdi', 'Sordu mu? Sordular. Geçen ay. Bir adam. Kırklarında, güneşten yanmış. Kulağında kurşun kalem. Sabuncuzade halısı var mı, dedi. Mimarmış. Yalıların halılarını araştırıyormuş.', 'hamdiye_sordu'],
    ['hamdi', 'Ben de “Yok” dedim. Ama gözü arka odanın perdesindeydi. Giderken kartını bıraktı. Attım. Köşesinde mavi bir leke vardı, onu hatırlıyorum. Boya mı, tebeşir mi.', 'hamdiye_sordu'],
    [N, 'Mavi leke. Cebindeki kartvizitin köşesinde de var. Demek Orhan bu dükkâna yalıya gelmeden bir ay önce gelmiş.', 'hamdiye_sordu'],
    [N, 'Feride bembeyaz; Hamdi “Sevim” dediğinden beri tek kelime etmedi. Dudakları kıpırdıyor: Sevim, Sevim.', 'carsi_feride'],
    [N, 'Kerem halıya, sonra sana bakıyor. Telefonu titriyor, bakmıyor bile. Beyaz basamağa parmağıyla dokunup çekiyor.', 'carsi_kerem'],
    [N, 'Hamdi Salih’in halısının parasını sayıp bir zarfa koyuyor ve üstüne her zamanki gibi tek bir harf yazıyor: N.'],
    ['hamdi', 'Teşekkür düğümünü de söyle ona. Dokuyana. Ben de teşekkür ederim, de.', 'g5_hamdi_acik'],
    [N, 'Hamdi zarfı uzatırken gözü hâlâ sende. Salih’in yerine gelen yabancıya otuz yıllık güvenin ancak yarısını veriyor.', 'g5_hamdi_temkinli'],
    ['hamdi', 'Salih’e söyle. Gelecek mevsim kendisi gelsin. Kalbi kalbimi düşünsün. Ben de yaşlandım.']],
    next: 'e6' },

  e6: { set: 'sokak', bolum: 'Dönüş', mood: 'normal', on: ['feride?carsi_feride', 'kerem?carsi_kerem'], lines: [
    [N, 'Çarşıdan çıkınca hava kararmış; kubbelerin altından göğe çıkmak başını döndürüyor. Martılar, ezan, simitçi.'],
    [N, 'Feride iskeleye kadar hiç konuşmuyor. Vapurun dış güvertesinde, rüzgârda, yüzünü dönmeden başlıyor.', 'carsi_feride'],
    ['feride', 'Annemin adı Sevim’di. Kuzguncuk’ta oturan, uzun boylu, bileğinde kırmızı kurdele taşıyan, Çengelköy’den gelmiş, ailesi olmayan bir Sevim. Kaç tane olabilir?', 'carsi_feride'],
    ['feride', 'Halı dokuduğunu bilmiyordum. Hiç bilmiyordum. Evde tezgâh yoktu. Peki nerede dokudu? Yirmi beş yıl. Ben neredeydim?', 'carsi_feride'],
    [N, 'Kerem arabayı kullanırken bir eli direksiyonda, öbürü vites kolunda değil, dizinin üstünde yumruk olmuş. Trafikte duruyorsunuz.', 'carsi_kerem'],
    ['kerem', 'Bugün Tayfun Bey altı kere aradı. Açmadım. Biliyorum, sordun ya, bakışından. Ne istiyor, bilmiyorum. Yani biliyorum. Bilgi istiyor. Ben de vermiyorum. Artık.', 'carsi_kerem'],
    [N, 'Artık; kelime ağzından kaçmış. Kerem bunu fark edip yutkunuyor ve ışık yeşile dönünce gaza biraz fazla basıyor.', 'carsi_kerem'],
    [N, 'Vapurda tek başınasın. Karşı kıyıda yalının ve Feride’nin pencereleri. Yazıyorsun: “Annenin adı neydi?” Cevap bir dakika gecikiyor.', 'carsi_yalniz'],
    [N, '“Sevim. Neden sordun?” Bir dakika sonra bir mesaj daha geliyor: “Neden sordun? Gel. Hemen gel.”', 'carsi_yalniz'],
    [N, 'Hamdi’nin lafı kulağında: her halıda bir deniz. Feride’nin ilk gece masasındaki roman, kenara yazılmış tek kelime: dalga.'],
    [N, 'Kıyıya yaklaşırken yalının bahçesinde, kuru havuzun başında bir ışık sallanıyor; Salih mi başkası mı, buradan seçemiyorsun.']],
    next: 'g5salih' },

  // Mini oyun (sohbet): dönüşte Salih kulübeden yazıyor; büyük harfle.
  g5salih: { set: 'sokak', mood: 'gece', on: [], lines: [
    [N, 'Telefonun titriyor. Bütün harfler büyük. Salih yazmayı bilir ama küçük harfe güvenmez.']],
    ipucu: 'Salih yatması gereken bir gece bahçede oturuyor. Ona ne yazarsan, gece yarısı onu öyle bulacaksın.',
    oyun: { tur: 'sohbet', kim: 'salih', soru: 'Salih yazıyor.', akis: [
      ['salih', 'HAMDİ NE DEDİ'],
      ['salih', 'KALBİM İYİ. SORMA. SORDUN BİLİYORUM'],
      { secenek: [
        { t: 'Selamını söyledim. Gelecek mevsim kendin gel, dedi.', y: 1, cevap: [['salih', 'GELİRİM. SÖZ VERMEM. VERİRİM']] },
        { t: 'Parayı zarfa koydu, üstüne N yazdı.', y: 0, cevap: [['salih', 'OTUZ YILDIR AYNI HARF']] },
        { t: 'Uzun hikâye Salih Usta.', y: -1, cevap: [['salih', 'BEN UZUN HİKAYE SEVMEM. KISA YAZ']] }] },
      ['salih', 'HAVUZUN BAŞINDA OTURUYORUM. YATMIYORUM. YATMAM'],
      { secenek: [
        { t: 'Yat Salih Usta. Ben geliyorum.', y: 1, sonuc: 'yat', cevap: [['salih', 'SEN GELİNCE YATARIM. GEL']] },
        { t: 'Bekle. Bu gece birlikte dinleriz.', y: 0, sonuc: 'bekle', cevap: [['salih', 'BEKLERİM. OTUZ YIL BEKLEDİM. BİR GECE DAHA']] },
        { t: 'Feneri söndür, kimseye görünme.', y: -1, sonuc: 'sondur', cevap: [['salih', 'SÖNDÜRDÜM. ŞİMDİ SENİ DE GÖREMİYORUM']] }] },
      ['salih', 'NERMİN BUGÜN GÜNEŞE BİR ADIM KALDI. GÖRDÜN MÜ. GÖRDÜN']],
      sonucMetni: { yat: 'Salih tek kelime daha yazıyor: “GEL.” Sonra hiçbir şey.', bekle: 'Salih bir şapka resmi yolluyor. Kendi şapkasının fotoğrafı. Bulanık.', sondur: 'Ekranın son satırı: “KARANLIK İYİ.”' } },
    choices: [
      { t: 'Salih’e yatmasını söyledin.', to: 'g5salih_iyi', sonuc: 'yat', set: 'g5_salih_yat', adim: 'g5_yan.salih' },
      { t: 'Salih’le birlikte dinleyeceksiniz.', to: 'g5salih_iyi', sonuc: 'bekle', set: 'g5_salih_bekle', adim: 'g5_yan.salih' },
      { t: 'Salih’i karanlıkta bıraktın.', to: 'g5salih_kotu', set: 'g5_salih_sondur' }] },

  g5salih_iyi: { set: 'sokak', mood: 'gece', on: [], lines: [
    [N, 'Kıyıda havuzun başındaki ışık bir kere sallanıp yerinde duruyor. Bir el feneri, bir selam.']],
    next: 'e6b' },

  g5salih_kotu: { set: 'sokak', mood: 'gece', on: [], lines: [
    [N, 'Kıyıda havuzun başındaki ışık sönüyor. Bahçe karanlık. Salih’in nerede oturduğunu artık yalnızca sen biliyorsun.']],
    next: 'e6b' },

  e6b: { set: 'sokak', bolum: 'İskele meydanı', mood: 'gece', on: ['tayfun', 'orhan'], lines: [
    [N, 'İskele meydanı akşam kalabalığı. Balık tezgâhlarında buz parlıyor. Yokuşun dibinde iki araba yan yana.'],
    [N, 'Biri sabah gördüğün uzun, siyah araba. Öbürü arka camında yelken çıkartması olan küçük, beyaz bir araba.'],
    [N, 'Arabaların arasında Tayfun ve Orhan. Tayfun konuşuyor, Orhan hiç gülmeden öğrenci gibi başını sallıyor.'],
    [N, 'Tayfun çakmağını açıp kapatıyor, tık, tık, sonra Orhan’ın gömleğinin cebine iki kez hafifçe vuruyor; bir talimat gibi, ya da bir uyarı.'],
    [N, 'Alıcının mimarıyla satıcı, akşam karanlığında baş başa. Mimar satıcıyla konuşmaz mı? Konuşur da, bu adam satıcının sesine göre başını sallıyor. Kimin adamı bu?'],
    [N, 'Orhan kalabalığa bakıyor, gözü seninkinin hemen yanından geçiyor. Görmüyor. Ya da görmemiş gibi yapıyor.']],
    ipucu: 'İki adam seni henüz fark etmedi. Bir kanıt alabilir, bir yalanı yüzlerine söyletebilir ya da görünmeden geçebilirsin.',
    choices: [
      { t: 'Telefonunu çıkar, ikisini birlikte fotoğrafla.', to: 'e6c', set: 'ikisini_cekti', adim: 'g5_senet.meydan', guven: { sir: +1 } },
      { t: 'Yanlarına git: “İyi akşamlar. Mimarımızla mı çalışıyorsunuz?”', to: 'e6c', set: 'ikisine_selam', adim: 'g5_senet.meydan' },
      { t: 'Görünmeden geç. Yalıya, Salih’in yanına koş.', to: 'e6c', set: 'eve_kostu', adim: 'g5_senet.meydan', guven: { salih: +1 } }] },

  e6c: { set: 'sokak', mood: 'gece', on: ['tayfun', 'orhan', 'salih?eve_kostu'], lines: [
    [N, 'Telefon sessizde, flaş kapalı. Buz parıltısının arkasından bir kare, bir kare daha. İkincisinde Tayfun’un eli Orhan’ın göğsünde.', 'ikisini_cekti'],
    [N, 'Telefonu cebine koyuyorsun. Cebinde artık bir ayak izi değil, iki adam var: bir satışın iki tarafı, tek bir karede.', 'ikisini_cekti'],
    [N, 'Yürüyorsun, ikisi aynı anda dönüyor. Orhan’ın gülüşü düğmeye basılmış gibi yüzüne geri geliyor.', 'ikisine_selam'],
    ['tayfun', 'Bekçimiz! Akşam yürüyüşü mü? Evet, Orhan Bey’le bir kahve içtik. Alıcı adına çalışıyor ama satıcı adına da merak ediyor. Mimarlar meraklıdır.', 'ikisine_selam'],
    ['orhan', 'Kahve, kahve. Siz de içer miydiniz? Yok mu? Yarın havuz için erken gelirim. İyi geceler!', 'ikisine_selam'],
    [N, 'Orhan aceleyle beyaz arabasına biniyor. Tayfun kalıyor ve seni süzüyor; çakmak kapalı, avucunda.', 'ikisine_selam'],
    ['tayfun', 'İyi bir bekçi her şeyi görür. Çok iyi bir bekçi, gördüğünü kime söyleyeceğini de bilir.', 'ikisine_selam'],
    [N, 'Başını eğip kalabalıktan geçiyor, yokuşu yarı koşarak çıkıyorsun. Kalbin boğazında atıyor.', 'eve_kostu'],
    [N, 'Bahçe kapısında fenerle Salih bekliyor. Hiçbir şey sormadan kapıyı arkandan kapatıp sürgüyü çekiyor.', 'eve_kostu'],
    ['salih', 'Yüzün kâğıt gibi. Biri seni kovaladı mı? Kovalamadı. Ama kovalayacak gibi oldu. Biliyorum o yüzü. Otuz yıldır aynada görüyorum.', 'eve_kostu'],
    [N, 'Siyah araba yalının önünden geçerken yavaşlıyor ama durmuyor. Farları bir an Feride’nin penceresini aydınlatıyor.']],
    next: 'e7' },

  e7: { set: 'kuzguncuk_oda', bolum: 'Akşam', mood: 'gece', on: ['feride'], sure: 10, lines: [
    [N, 'Feride’nin evinde bütün kutular yere dökülmüş: fotoğraflar, mektuplar, faturalar, düğme kavanozu. Feride ortalarında bağdaş kurmuş.'],
    [N, 'Bez torbayı halının yanına bırakıyorsun. Feride L düğümlü halıyı kendi N düğümlüsünün yanına seriyor. İki merdiven, iki beyaz basamak yan yana.', 'l_hali_aldi'],
    ['feride', 'İki halı. Bir annenin ve... kimin? İkisi aynı merdiveni dokumuş. Aynı basamağı beyaz bırakmış. Bu bir aile alışkanlığı değil de nedir?', 'l_hali_aldi'],
    [N, 'İlk akşam ona annesini sormuştun; kurdeleyi, ip izini anlatmıştı. Hamdi’nin anlattıkları tıpatıp oturuyor.', 'anneyi_sordu'],
    [N, 'Leman’ın notunu ona anlatmıştın. Feride şimdi o gidiyorum kelimesini annesinin sesiyle duyuyor, yüzünden belli.', 'feride_l'],
    ['feride', 'Annem bu kutuları hiç açtırmazdı. Ölünce açtım. Bir şey bulamadım sandım. Meğer bakmayı bilmiyormuşum.'],
    [N, 'Feneri gördüğüne inandığını söylemiştin. Feride kutuların arasından sana, bir kere inanan bir daha da inanır diye bakıyor.', 'inandi'],
    [N, 'Bir gece pervazda elini onunkinin yanına koymuştun. Bu akşam Feride senin elini bir fotoğrafın üstüne bastırıyor. Tut, der gibi. Ben tutamıyorum.', 'el_ele'],
    [N, 'Sobanın çıtırtısı, kâğıt hışırtısı. Feride hiçbir mektubu sonuna kadar okumuyor; sonunu bilmekten korkuyor gibi.'],
    [N, 'Bir fotoğraf uzatıyor: yetmişlerde Çengelköy’de bir iskele, balıkçı kayığının başında uzun boylu genç bir kadın. Gülerken burnunu kırıştırıyor, sol bileğinde bir kurdele.'],
    [N, 'Öbür fotoğrafta “L. 1969” yazıyor; yalının iskelesinde gülen kız. Feride iki fotoğrafı yan yana koyuyor ve bir süre hiç konuşmuyorsunuz.'],
    [N, 'Aynı burun, aynı gülüş, aynı uzun boy. Dört yıl arayla, iki kıyıda, iki isimle tek bir kadın.'],
    ['feride', 'Söyleme. Ya da söyle. Hayır. Söyleme. Önce ben söyleyeyim içimden. Bir kere. Sonra sen söyle.'],
    [N, 'Feride gözlerini kapatıyor, dudakları bir isimle kıpırdıyor. Sonra gözlerini açıp sana bakıyor ve bekliyor.'],
    [N, 'Pencereden yalının karanlık gövdesi görünüyor. Feride’nin annesi otuz yıl bu pencereden kendi doğduğu eve, kendi kapısına bakmış.']],
    ipucu: 'Feride gerçeği bir yerinden tutmuş. Ona tamamını sen verebilirsin, birlikte arayabilirsiniz ya da onun kendi bulmasını bekleyebilirsin.',
    choices: [
      { t: 'Söyle: “Annen Leman’dı, Feride. Nermin’in halası.”', to: 'e7a', set: 'feride_soyledi', adim: 'g5_yan.feride', guven: { iz: +1, feride: -1 } },
      { t: 'Yanına otur: “Birlikte bakalım. Kutuların hepsine.”', to: 'e7a', set: 'birlikte_aradi', adim: 'g5_yan.feride', guven: { feride: +1 } },
      { t: 'Bir şey deme. Bekle. O söylesin.', to: 'e7a', set: 'feride_bekledi', adim: 'g5_yan.feride', varsayilan: true, guven: { feride: +1 } }] },

  e7a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Cümle odanın ortasına düşüyor. Feride önce donuyor, sonra kızarıyor, sonra kızıyor. Sana değil, ama sana dönük.', 'feride_soyledi'],
    ['feride', 'Kolay söyledin. Bir haftadır tanıdığın bir kadının annesini bir cümleyle değiştirdin. Haklısın da. O yüzden kızıyorum.', 'feride_soyledi'],
    [N, 'Kalkıp pencereye gidiyor, sırtı sana dönük. Omuzları bir kez sarsılıp duruyor ve pencereden çekilmiyor.', 'feride_soyledi'],
    [N, 'Kutuları birlikte açıyorsunuz; Feride okuyor, sen diziyorsun. Faturalar, kartpostallar, Feride’nin karnesi. Annesi her notun yanına küçük bir dalga çizmiş.', 'birlikte_aradi'],
    [N, 'Bir zarfta nüfus cüzdanı fotokopisi: Sevim, doğum yeri boş. Feride parmağıyla o boşluğa dokunuyor: “Burası neden boş?”', 'birlikte_aradi'],
    [N, 'Bekliyorsun. Feride saçının bir tutamını parmağına dolayıp bırakıyor, dolayıp bırakıyor, sonra fısıldıyor.', 'feride_bekledi'],
    ['feride', 'Leman. Annem Leman’dı. Değil mi? Söyledim. Sesli söyledim. Ev yıkılmadı. Ben de yıkılmadım. Garip.', 'feride_bekledi'],
    [N, 'Gülüyor ve gülerken burnunu kırıştırıyor, tıpkı fotoğraftaki kız gibi. Kendisi fark etmiyor, sen fark ediyorsun.', 'feride_bekledi'],
    ['feride', 'Eğer annem oysa, Nermin benim... kuzenim. Otuz yıl bir duvarın iki yanında oturduk. Biri pencerede, biri mahzende. Bilmeden.'],
    [N, 'Feride dökülen kutulara bakıyor; biri henüz açılmamış. Küçük, tahta bir dikiş kutusu bu, kapağında sedef kakma bir dal var.'],
    ['feride', 'Bunu hiç açmadım. Annemin dikiş kutusu. Kilitliydi. Anahtarını bulamadım. Geçen kış bir tornavidayla açtım, sonra korkup kapattım. Neden korktum, bilmiyorum.']],
    next: 'e8' },

  e8: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Dikiş kutusunun kapağı zorlanmış, menteşesi eğilmiş. İçinde iğne, makara, yüksük ve Nermin’in odasındakiyle aynı kırmızı yün.'],
    [N, 'Yumakların altında, kadife bir bölmede yonca başlı, eski, pirinç bir anahtar. Söz düğümlü kırmızı bir ipe bağlı.'],
    [N, 'Bileğindeki söz düğümüne bakıyorsun: aynı düğüm, Nermin’in annesinin öğrettiği, Nermin’in sana bağladığı.', 'nermine_soz'],
    [N, 'Anahtarın gövdesinde, pasın altında çizik bir harf var. S değil, L.'],
    ['feride', 'Bu ne anahtarı? Bizim evde bu kadar küçük bir kilit yok. Bir dolap, bir sandık bile yok bu boyda.'],
    [N, 'Sabah ızgaradan bakınca sarnıcın merdiveninde eski bir asma kilitle kilitli demir parmaklık görmüştün.', 'havuza_bakti'],
    [N, 'Nermin’in odasının duvarındaki demir kapak da gözünün önüne geliyor: halamın kapısı. Kapağın kenarında küçük bir kilit deliği vardı.'],
    [N, 'Kutunun dibinde sararmış bir kâğıt. Yuvarlak, aceleci bir yazıyla dört kelime: “Açma. Ama atma da.”'],
    ['feride', 'Annem bana bir şey bırakmış. Açma, ama atma. Tam annem. Hiçbir şeyi açık söylemezdi. Ama her şeyi saklardı.'],
    [N, 'Anahtarı Salih tanır mı? Babası İsmail tanırdı belki; bir kızı bir yerden çıkaran adam anahtarı da tanır.', 'notu_saliha'],
    [N, 'Nermin’e götürsen? Halasının kapısının anahtarı, halasının kızının dikiş kutusunda. Cümleyi kurmak bile baş döndürüyor.', 'notu_nermine'],
    [N, 'Feride anahtarı avucuna alıp tartıyor ve sana bakıyor; uzatacak mı saklayacak mı, henüz karar vermemiş.']],
    ipucu: 'Bu anahtar bir kapıyı açacak. Kimin cebinde durursa, o kapının önünde o duracak.',
    choices: [
      { t: '“Ben alayım. Kapıyı bulunca senin için açarım.”', to: 'e8a', set: 'anahtar_aldi', adim: 'g5_senet.anahtar', guven: { salih: +1 } },
      { t: '“Sende kalsın. Annen sana bıraktı.”', to: 'e8a', set: 'anahtar_feridede', adim: 'g5_senet.anahtar', guven: { feride: +1 } },
      { t: '“Kutuya geri koy. Yerini ikimiz biliyoruz.”', to: 'e8a', set: 'anahtar_kutuda', adim: 'g5_senet.anahtar' }] },

  e8a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride anahtarı avucuna bırakıyor, ipin ucunu bir an parmağına dolayıp tutuyor, sonra bırakıyor.', 'anahtar_aldi'],
    ['feride', 'Annemin anahtarı bir yabancıda. Bir hafta önce tanımadığım biri. Ama bu hafta kimse yabancı değil, değil mi?', 'anahtar_aldi'],
    [N, 'Feride ipi boynuna geçiriyor ve anahtar kazağının üstünde, göğsünde duruyor. Eliyle bir kez dokunuyor.', 'anahtar_feridede'],
    ['feride', 'Annemin anahtarını annem gibi taşıyacağım. Açmadan. Sen “aç” diyene kadar.', 'anahtar_feridede'],
    [N, 'Anahtar kadife bölmeye geri giriyor, kapak kapanıyor. Feride kutuyu en üst rafa, sözlüklerin arkasına koyuyor.', 'anahtar_kutuda'],
    ['feride', 'Yerini ikimiz biliyoruz. Sen ve ben. Bir de annem. O da anlatmaz artık.', 'anahtar_kutuda'],
    [N, 'Saat on bire yaklaşıyor ama Feride kutuları toplamıyor. Dağınık kalsınlar; annesi bir gece de dağınık kalsın.'],
    [N, 'Kapıda elini koluna koyuyor, bir şey diyecek, demiyor. Alnını bir saniyeliğine omzuna dayıyor, sonra geri çekiliyor.'],
    [N, 'Feride bu gece kapıyı çabuk kapatmıyor; bahçeyi geçene kadar seni gözüyle izliyor.', 'kerem_disarida'],
    [N, 'Dün Kerem’i kapıdan göndermiştin. Feride bu gece kapıda “Yarın da gel” diyor, sonra dudağını ısırıyor: “Yani... işler için.”', 'keremi_gonderdi'],
    ['feride', 'Gece yarısı uyuma. Ben de uyumayacağım. Annem... Leman... o havuza bakardı, biliyor musun? Pencereden. Hep havuza. Ben sanırdım çiçek ekmek istiyor.']],
    next: 'g5sira' },

  // Mini oyun (sıra, koşullardan plan): gece yarısı nöbeti. Salih ve Nermin kurallarını söylüyor.
  g5sira: { set: 'bahce', mood: 'gece', on: ['salih', 'nermin'], lines: [
    [N, 'Gece yarısına yirmi var. Kuru havuzun başında üç kişi ve bir fener. Kimse kimseye nerede duracağını söylemedi henüz.'],
    ['salih', 'Fener yanarsa aşağıdaki görür. Ama ben oturmadan söndürme. Karanlıkta düşerim, sonra iki kişiyi kaldırırsın.'],
    ['nermin', 'Ben servinin altında dururum. Fener yanarken çıkmam. Otuz yıldır ışığa çıkmadım, bu gece de çıkmam.'],
    [N, 'Nermin bunu söylerken bir adım geri, kayıkhanenin gölgesine çekiliyor. Salih ona bakmıyor; bakmadan biliyor.'],
    ['salih', 'Sen de ızgaraya eğileceksin. Kulağını taşa ver. Taş her şeyi söyler.'],
    ['nermin', 'Ama sen eğilmeden ben yerimde olayım. Aşağıdan biri yukarı bakarsa önce beni görmesin.'],
    ['salih', 'Battaniye de bende. Taburede. Önce battaniye, sonra ben. Ben yaşlıyım, sırayı ben koyarım.'],
    [N, 'Bir tabure, bir battaniye, bir fener, bir servi, bir ızgara. Sıraya koy.']],
    ipucu: 'Salih oturmadan fener sönmez. Fener sönmeden Nermin çıkmaz. Nermin yerine geçmeden sen ızgaraya eğilmezsin.',
    oyun: { tur: 'sira', soru: 'Gece yarısı nöbetini sırayla kur.', hata: 3,
      kartlar: ['Salih’i tabureye oturt, battaniyeyi ver', 'Feneri söndür', 'Nermin servinin altına geçsin', 'Izgaranın yanına diz çök, kulağını taşa ver'],
      sonucMetni: { dogru: 'Bahçe karanlık ve yerli yerinde. Servinin altında bir nefes. Taş soğuk.', yanlis: 'Fener söndüğünde Salih daha ayakta; tabureyi el yordamıyla buluyor. Nermin servinin altına koşarken bir dal çatırdıyor.' } },
    choices: [
      { t: 'Nöbeti kurdun.', to: 'g5sira_iyi', sonuc: 'dogru', set: 'g5_nobet_dogru', adim: 'g5_senet.nobet' },
      { t: 'Nöbet karışık başladı.', to: 'g5sira_kotu', set: 'g5_nobet_karisik' }] },

  g5sira_iyi: { set: 'bahce', mood: 'gece', on: ['salih', 'nermin'], lines: [
    ['salih', 'Babam da böyle dururdu. Her on dört kasım. Şimdi anlıyorum neyi beklediğini.'],
    [N, 'Nermin servinin altında başını sallıyor. Karanlıkta bile görüyorsun.']],
    next: 'e9' },

  g5sira_kotu: { set: 'bahce', mood: 'gece', on: ['salih', 'nermin'], lines: [
    [N, 'Salih nefesini toparlıyor. Nermin servinin dibinde, bir eli ağaçta, bir eli göğsünde.'],
    ['salih', 'Olsun. Ben de ilk gece tepsiyi düşürmüştüm. Otuz yıl önce. Kimse duymadı. O duydu.']],
    next: 'e9' },

  e9: { set: 'bahce', bolum: 'Gece yarısı', mood: 'gece', on: ['salih', 'nermin'], lines: [
    [N, 'Gece yarısına on var, kuru havuzun başındasın. Salih yanında tabureye oturmuş, battaniyeye sarınmış. Kalbi zayıf, yatması lazım. Dinler mi? Dinlemez.'],
    ['salih', 'Gel dedin, geldin. Yatmadım ama. Sen gelince yatarım demiştim; yalan söyledim.', 'g5_salih_yat'],
    ['salih', 'Birlikte dinleriz demiştin. Dinliyoruz. Ben dinlemeyi bilirim. Konuşmayı sen bil.', 'g5_salih_bekle'],
    ['salih', 'Feneri söndür demiştin. Söndürdüm. İki saattir karanlıkta oturuyorum. Kalbim karanlığı seviyor.', 'g5_salih_sondur'],
    [N, 'Nermin servinin altında. Bu gece tezgâhına inmedi: “Bu gece ben vurmayacağım” dedi, “bu gece onu dinleyeceğim.”'],
    [N, 'Telefonun ekranı avucunda yanıyor; kayıt düğmesi kırmızı, saniyeler akıyor.', 'vurus_kaydi'],
    [N, 'Bahçe sessiz. Feride’nin penceresinde ışık var ve yokuşun başında farları kapalı bir araba duruyor; Kerem mi, başkası mı?'],
    [N, 'Bir haftalık bekçinin elinde bir anahtar, bir halı ve elli beş yıllık bir not. O not hâlâ cebinde, ağırlığı artıyor.', 'notu_sakladi'],
    [N, 'Rüzgâr dinmiş. Bir şilep geçiyor, ışıkları suda uzayıp kısalıyor. Bütün bahçe kulak kesilmiş.'],
    [N, 'Saat on iki.'],
    [N, 'Tak. Izgaranın altından, bu kez çok yakından. Taş titriyor, havuzun dibindeki yapraklar kıpırdıyor.'],
    [N, 'Tak. Tak. Aralar yine eşit değil. Nermin servinin altında havayı sayıyor, her vuruşta başını sallıyor: yanlış, yanlış.'],
    [N, 'On iki, on üç ve vuruşların altında tek, keskin bir keski sesi; bir parmaklığın taşa girdiği yere vuran bir demir.'],
    ['salih', 'Parmaklık. Söküyor.'],
    ['salih', 'Bizi görmedi. Fener doğru söndü. Biz onu duyuyoruz, o bizi duymuyor.', 'g5_nobet_dogru'],
    [N, 'Fener söndürülürken bir kere parlamıştı. Aşağıdaki gördü mü? Keski bir an duruyor, sonra yeniden başlıyor.', 'g5_nobet_karisik'],
    [N, 'Salih kalkmaya çalışıyor, dizleri izin vermiyor; elini göğsüne bastırıp oturuyor. Gözünde tek cümle: bunu ben yapamam, sen yap.'],
    [N, 'Yirmi, yirmi bir, ve vuruşlar duruyor. Keski bir kez daha iniyor, sonra aşağıda bir şeyin sürtündüğü uzun, metalik bir ses geliyor.']],
    ipucu: 'Aşağıdaki seni duymadı. Henüz. Ses yaparsan kaçar, ölçersen öğrenirsin, koşarsan belki yüzünü görürsün.',
    choices: [
      { t: 'Bağır: “Kim var orada?”', to: 'e9a', set: 'bagirdi', adim: 'g5_senet.ses', guven: { salih: -1 } },
      { t: 'Sessizce ızgaraya bir taş bırak, düşüşünü say.', to: 'e9a', set: 'tas_atti', adim: 'g5_senet.ses', guven: { iz: +1 } },
      { t: 'Kayıkhaneye koş. Çıkışını kes.', to: 'e9a', set: 'kayikhaneye_kostu', adim: 'g5_senet.ses', guven: { sir: +1 } }] },

  e9a: { set: 'bahce', mood: 'gece', on: ['salih', 'nermin'], lines: [
    [N, 'Sesin bahçede çınlıyor ve aşağıda her şey bir anda susuyor. Sonra koşan adımlar, su ve uzaklaşan bir motor.', 'bagirdi'],
    ['salih', 'Kaçırdın. Ama ondan önce o da bizi duydu. Artık biliyor. Biz de biliyoruz. Yarın daha dikkatli gelir.', 'bagirdi'],
    [N, 'Taşı ızgaradan bırakıp sayıyorsun: bir, iki. Tok, kuru bir çarpma; su değil, merdiven. Üç, dört, sonra suya düşüyor.', 'tas_atti'],
    [N, 'Aşağıda biri taşın sesini duyup duruyor. Bir fener ızgaranın altından yüzüne değip sönüyor. Adımlar, su, motor.', 'tas_atti'],
    [N, 'Kuru sahanlık, merdiven, su. Sarnıç sanıldığından büyük. Ve biri tam sahanlığın üstünde, parmaklığın önünde çalışıyordu.', 'tas_atti'],
    [N, 'Çiyin, yaprakların, çamurun içinden bahçeyi koşarak geçip kayıkhanenin demir kapısından içeri dalıyorsun.', 'kayikhaneye_kostu'],
    [N, 'Rıhtımın ucunda bir motor çalışıyor. Kapüşonlu, iri, yağmurluklu bir gölge, feneri sönük, tekneye atlıyor.', 'kayikhaneye_kostu'],
    [N, 'Atlarken ayağı ıslak taşta kayıyor ama düşmüyor; kaymaz taban. Tekne karanlık suya karışıyor, arkasında köpük ve motor yağı kokusu.', 'kayikhaneye_kostu'],
    [N, 'Onun atladığı yerde bir şey parlıyor: mavi bir tebeşir parçası, ıslak taşın üstünde mavi bir leke bırakarak eriyor.', 'kayikhaneye_kostu'],
    [N, 'Nermin servinin altından çıkıp yalınayak, çimenin üstünden havuzun başına yürüyor ve ızgaraya eğilip uzun süre bakıyor.'],
    ['nermin', 'Halamın odası. Elli beş yıldır kimse girmedi. Ben de girmedim. Bir yabancı benden önce girecek. Bunu kaldıramam.'],
    [N, 'Kalkıp yalıya yürüyor, ama kayıkhanenin dehlizinden değil, doğrudan mahzen kapısına. Merdivenin başında duruyor, sen de arkasındasın.']],
    next: 'e9b' },

  e9b: { set: 'bahce', mood: 'gece', on: ['salih', 'feride'], lines: [
    [N, 'Bahçe kapısında bir fener: Feride, paltosu pijamasının üstünde, ayağında lastik çizme, ipin ucunda pirinç anahtar sallanıyor.', 'anahtar_feridede'],
    [N, 'Bahçe kapısında bir fener beliriyor: Feride, paltosu pijamasının üstünde, ayağında lastik çizmeler, saçları darmadağın.', '!anahtar_feridede'],
    ['feride', 'Gördüm. Penceremden. Bir tekne. Işıksız. Kayıkhaneden çıktı, kıyıya yapışarak Çengelköy’e doğru gitti. Işıksız tekne kullanan iyi bir şey yapmıyordur.'],
    [N, 'Salih kalkmaya çalışınca Feride koşup kolundan tutuyor. Salih çekmiyor. Kuru havuzun başında kol kola.'],
    ['salih', 'Feride Hanım. Sen küçükken bu havuza taş atardın. Ben de kızardım. Hatırlıyor musun?'],
    ['feride', 'Hatırlıyorum. Annem de bana kızardı. Bir kere kızdı, bir kere. “O havuz taşları sever” dedi. Ben de bir daha atmadım.'],
    [N, 'Feride susup havuzun ızgarasına, annesinin her gece penceresinden baktığı yere bakıyor.'],
    ['feride', 'Salih Usta. Sen annemin kim olduğunu biliyor muydun?'],
    [N, 'Salih uzun süre cevap vermiyor ve fenerin ışığında yüzü taş gibi duruyor. Sonra başını çok yavaş iki yana sallıyor.'],
    ['salih', 'Bilmiyordum. Ama babam bilirdi. Babam her bayram sabahı sizin kapınıza bir demet gül bırakırdı. Hep sorardım, kime. “Komşuya” derdi. Bir komşuya kırk yıl gül bırakılır mı?'],
    [N, 'Yokuşun başındaki arabanın farları bir an yanıp sönüyor. Kerem uyumamış; bahçeye inmiyor, yalnızca orada olduğunu söylüyor.', 'kereme_iz'],
    [N, 'Yokuşun başındaki arabanın farları yanıp sönüyor. Kimin? Motor çalışıyor, araba geri geri karanlığa karışıyor.', '!kereme_iz'],
    [N, 'Mahzen kapısından Nermin adını söylüyor. Duvarın ardından değil; bir evin içinden birini yanına çağırır gibi.']],
    next: 'e10' },

  e10: { set: 'mahzen', mood: 'gergin', on: ['nermin'], delil: 'tehdit_notu', son: true, lines: [
    [N, 'Mahzen kapısı. Nermin otuz yıldır hep dehlizden girip çıktı, bu kapıdan hiç inmedi; bu gece eşikte durmuş, merdivene bakıyor.'],
    [N, 'Yeni kilit pervazda asılı duruyor ve onu senin anahtarınla açıyorsun. Nermin kilide bakıyor, bir şey diyecek, demiyor.', 'tayfun_anahtar'],
    [N, 'Kapının kilidi yok, sen istemedin. Nermin parmağını pervazda gezdirip “Sağ ol” diyor. Kime, belli değil.', 'kilide_hayir'],
    [N, 'Birinci, ikinci. Nermin’in ayağı üçüncünün üstünde asılı kalıyor, geri çekiliyor. Eğilip tahtayı tırnağıyla, ezbere kaldırıyor.'],
    [N, 'Kutu yerinde ama kapağı açık; sen kapatmıştın. En üstte, defterden yırtılmış yeni, kareli bir kâğıt.'],
    [N, 'Yazı kurşun kalem değil, siyah, ince uçlu bir kalem; harfler büyük, köşeli ve cetvelle yazılmış gibi eşit aralıklı.'],
    [N, '“KIZI YUKARI ÇIKARIRSANIZ SARNIÇ ONU GERİ ALIR.”'],
    [N, 'Nermin kâğıdı bir kez okuyor ve elleri titremiyor. Bu, titremesinden çok daha korkunç.'],
    [N, 'Bu harfleri sabah bir rulonun kenarında gördün: SARNIÇ, KURU KISIM. Aynı köşeli R, aynı eşit aralık.', 'plani_gordu'],
    [N, 'Salih de büyük harf yazar ama onunkiler yamuk, çocuk harfi gibi. Bunlar yamuk değil. Bunu biri meslek olarak yazmış.'],
    [N, 'Biri bu evin kızlarının postasını okuyor, Nermin’in var olduğunu biliyor ve onu yukarı çıkmaktan korkutmak istiyor.'],
    [N, 'Meydanda Orhan’ın gömlek cebine iki kez vuran el geliyor aklına. Talimattı. Bu kâğıt o talimatın kendisi mi?', 'ikisini_cekti'],
    [N, 'Nermin kâğıdı ikiye, dörde, sekize katlıyor ve avucunun içinde küçük, sert bir kare kalıyor.'],
    [N, 'Kutudan bir şey daha eksik. Salih’in kâğıdı yerinde ama en eski kâğıtlardan bazıları yok. “Bir hafta, dedin. Bugün sekizinci gün.” gitmiş. Biri Nermin’in ilk haftasını cebine koyup götürmüş.'],
    ['nermin', 'Otuz yıl beni kimse korkutmadı. Ben kendimi korkuttum. Bir yabancının işine karışmasına izin vermem.'],
    [N, 'Üçüncü basamağın önünde dikiliyor, bileğinde kırmızı iplik. Ayağı yine kalkıyor, basamağın üstünde asılı kalıyor.'],
    [N, 'Bir saniye, iki, üç. Ayağı inmiyor ama geri de çekilmiyor; otuz yılda ilk kez üçüncü basamağın üstünde bir ayak havada bekliyor.']],
    gelecek: 'Gelecek bölüm: Havuzun Altında. Mimar havuzu açtırmaya geliyor. Salih’in kalbi bir yemini daha taşıyamayabilir. Ve elli beş yıldır kapalı bir parmaklık, bir yabancının elinde gevşiyor.' }
} };
