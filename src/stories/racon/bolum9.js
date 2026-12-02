import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 9: "Oyma Sandalye"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: gazinonun kapısı, sabah (Ferit'in yeni kilidi; nasıl gireceksin) -> vestiyer, dokuz (Saniye; kaptan; defter) ->
//   üst kat (Tahsin vapurdan döndü; kâtibin itirafı: tespih, makas, satış; Ferit'e suretleri Rüstem'in canı için verdi) ->
//   yokuş, öğle (Rüstem hastaneden çıkar; son teklifi) -> yokuş (Komiser Halit: sigorta yarın öğlen ödeyecek) ->
//   gazinonun bahçesi, akşam (iki reis yirmi yıl sonra aynı sofrada) -> bahçe, gece (masa planı: nerede oturacaksın) ->
//   yokuş, gece (Leyla: babası onu masadan sonra Avrupa'ya yolluyor) -> karanlık salon (Cevdet, Ferit'in sandalyesi) ->
//   salon, sabaha karşı.
// Bölüm sonu (son: true): ezana bir saat kala Ferit salona girer, masanın başındaki babasının sandalyesinin önüne bir kâğıt
//   koyar (karti_verdi ise maça kızı, değilse yirmi yıl önceki kupa ikilisinin eşi) ve "Ezanda bu masada bir hırsız, bir
//   hilekâr ve bir ev sahibi olacak" der. Denizde bir motorun feneri (masaya_davet ise).
//
// Mekânlar: sokak, gazino, gazino_ust, gazino_bahce. YENİ MEKÂN YOK. YENİ KARAKTER YOK.
//   Bu bölümde kilit delillerin ikinci şansları: vestiyer_defteri (Saniye), seyir_defteri (kaptan), puro_makasi ve
//   sigorta_policesi (Tahsin). Sonlar için yeniden alınabilen bayraklar: rustem_teklif (Rüstem'in son teklifi), cevdet_dost.
// Önceki bölümlerden okunan bayraklar: saniye_tanik / saniye_kaldi / saniye_tuzak, tapu_alindi / tapu_leylada / foto_alindi,
//   masaya_davet / ceviz_verdi / mualla_sakla, opucuk / el_ele / geri_cekil, ferite_hesap / ferite_merhamet / ferite_tuzak,
//   karti_verdi, ferit_blof, rustem_ifade / rustem_koru / rustem_af, rustem_kacirdi, halit_rapor / halit_tutanak,
//   lamba_polise, tespih_vestiyerde / tespih_sahinde / tespih_boynunda, makas_acik, tahsin_dost / tahsin_suret /
//   tahsin_tehdit, kadire_hak, leyla_saniye, silahli, nejat_casus, rustem_teklif / rustem_ret / rustem_oyun.
// Bu bölümün bayrakları (10. bölüm kullanır):
//   kilidi_kirdi / arka_kapi / ferit_adami            gazinoya giriş
//   defter_istedi / kaptan_bekledi / saniye_hesap / kaptan_davet   vestiyerde (ilk ikisi koşullu delil)
//   makas_istedi / tahsin_police / tahsin_itirafci / tahsin_affet   Tahsin (ilk ikisi koşullu delil)
//   kardes_yan_yana / kardes_sus / kardes_yalniz      Şahin ile Tahsin
//   rustem_teklif / rustem_ret2 / rustem_oyun2        Rüstem'in son teklifi
//   halit_davet / halit_yok / halit_deliller          Komiser
//   muallayi_soyledi / mualla_sir / tapuyu_gosterdi   reislerin sofrası
//   kadir_arkasi / ortada / leyla_yaninda             masada nerede oturacaksın
//   kal_dedi / git_dedi / birlikte_gidelim            Leyla'ya
//   cevdet_dost / sandalye_bakti / masayi_duzeltti    karanlık salonda
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

export const bolum9 = {
  start: 'j1',
  nodes: {
    // ---------- Gazinonun kapısı, sabah ----------
    j1: { set: 'sokak', bolum: 'Bölüm 9 · Oyma Sandalye', mood: 'safak', on: ['nejat'], lines: [
      [N, 'Bir kâtip kırk yıl boyunca başkalarının hesabını tutar. Bugün biri onun hesabını tutacak ve hesabın sonunda, tespihi kimin kestiğini onun kendi ağzından duyacaksın.'],
      [N, 'Ama önce bir kapı var; ve o kapıya dün gece, kırk yıldır ilk kez, yabancı bir kilit takıldı.'],
      [N, 'Altıncı gün; ezana bir gün kaldı. Semt erken uyanmış, bütün kapılar ve pencereler aralık; herkes yarını bekliyor, ama kimse bunu yüksek sesle söylemiyor.'],
      [N, 'Sabah sekizde Yakamoz Gazinosu’nun ön kapısında yeni, parlak, pirinç bir asma kilit duruyor; iki kanadı zincirle birbirine bağlamış. Zincirin halkalarında hâlâ yağ kokusu var.'],
      [N, 'Kilidin üstünde küçük, beyaz bir kart asılı: “Mavi Körfez Gayrimenkul. İzinsiz girilmez.” Kartın köşesi bir kayığın burnu gibi katlanmış; Ferit imzasız bile imza atıyor.'],
      [N, 'Nejat kapının önünde ters çevrilmiş bir kasanın üstünde, önlüğü dizlerinde oturuyor. Gece burada sabahlamış; yanında bir termos ve yarısı yenmiş bir simit.'],
      ['nejat', 'Kırk yıl bu kapıyı ben açtım, ben kapattım. Dün akşam bir adam geldi, kilidi taktı, anahtarı cebine koydu. Bana bir şey sormadı. Bana kimse bir şey sormaz zaten.'],
      [N, 'Nejat Ferit’in yazıhanesine gidip terlemiş, onun gözü kulağı olmuştu. Bu sabah kendi gazinosunun kapısında, gözü kulağı olduğu adamın kilidine bakıyor.', 'nejat_casus'],
      [N, 'Kapının iki yanında Kadir Baba’nın iki adamı, Şahin Reis’in de iki adamı duruyor; dört adam bir kilide bakıyor. Hiçbiri kırmıyor, çünkü kırmak için birinin “kır” demesi lazım.'],
      [N, 'Belinin arkasında hâlâ üç gündür taşıdığın tabanca var. Ağırlığı artık bedeninin bir parçası gibi, ama her adımda kendini hatırlatıyor.', 'silahli'],
      [N, 'Yokuşun başından saat dokuz için bir çan sesi gelmiyor, ama biliyorsun: Saniye Hanım dokuzda vestiyerini açacak. Kapı kilitliyken nasıl açacak?'],
      ['nejat', 'Arka kapı var. Arka kapının kilidi eski. Anahtarı Saniye’de. Bir de bende. Adam arka kapıyı unuttu. Kırk yıldır herkes arka kapıyı unutur.'],
      [N, 'Fırının çırağı bir tepsi simitle yokuştan çıkıyor ve kilidi görünce tepsiyi omzunda dengeleyip duruyor. Sonra bir simit alıp hiçbir şey demeden Nejat’ın kucağına bırakıyor ve yürüyor; semtin taziyesi böyle bildirilir.'],
      [N, 'Kilit önünde, dört adam ve Nejat bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir kapıyı kırmak, arkadan dolaşmak ya da kilidi takanla konuşmak: her biri bu semtte bir şey ilan eder. Ferit’e bugün ne söylemek istediğine göre seç.',
      choices: [
        { t: 'Kadir Baba’nın adamına başınla işaret et: “Kır.”', to: 'j1r', set: 'kilidi_kirdi', guven: { kadir: +1, sahin: -1 } },
        { t: 'Nejat’ın elinden anahtarı al: “Arka kapı. Kırk yıldır olduğu gibi.”', to: 'j1r', set: 'arka_kapi', guven: { leyla: +1 } },
        { t: 'Yokuşun başında bekleyen Ferit’in adamına yürü: “Anahtarı ver. Masa senin patronunun da masası.”', to: 'j1r', set: 'ferit_adami', guven: { sahin: +1 } }] },

    j1r: { set: 'sokak', mood: 'safak', on: ['nejat'], lines: [
      [N, 'Adam bir levye getirip bir kere vuruyor ve zincirin bir halkası açılıyor. Kilit kapının önüne düşüp taşların üstünde iki kere sekiyor; Şahin Reis’in adamlarından biri onu ayağıyla kenara itiyor.', 'kilidi_kirdi'],
      [N, 'Semtin bütün perdeleri aynı anda aralanıyor: Kadir Baba’nın sağ kolu bir kilit kırdı. Bu haber öğleye kadar Beyaz Körfez’e varacak.', 'kilidi_kirdi'],
      [N, 'Arka sokaktan dolaşıyorsun. Arka kapının kilidi kırk yıllık, eski, paslı; anahtar iki kere dönüyor, üçüncüde açılıyor. Koridor karanlık: mahzenin kapısı, şalter kutusu, vestiyerin arkası.', 'arka_kapi'],
      [N, 'Nejat arkandan girip koridorun ışığını yakıyor; ampul bir titreyip yanıyor. “Benim gazinom” diyor fısıltıyla, kendi sesini dinler gibi.', 'arka_kapi'],
      [N, 'Ferit’in adamı genç, iri ve takım elbiseli. Seni görünce ellerini cebinden çıkarıyor; kızgın değil, şaşkın, çünkü ondan kimse bir şey istememiş, hep o istemiş.', 'ferit_adami'],
      [N, 'Bir süre sana bakıp telefonunu çıkarıyor, birini arayıp kısa konuşuyor ve kapatıyor. Anahtarı sana veriyor: “Ferit Bey dedi ki, ev sahibi misafirine kapıyı açar.”', 'ferit_adami'],
      [N, 'Koridorda yeni cila kokusu var; Ferit’in adamları gece bir şeyleri cilalamış. Tırabzanlar, vestiyerin tezgâhı parlıyor; kırk bir yıllık tahtanın üstünde bir gecelik bir parlaklık.'],
      [N, 'Salona giriyorsun: masalar ters, sandalyeler üst üste, ortadaki masa kurulu. Ama masanın başına yeni bir sandalye eklenmiş; oyma, eski, maun. Bir babanın sandalyesi.'],
      [N, 'Saat dokuza iki var ve vestiyerin ışığı yanıyor.']],
      next: 'j2' },

    // ---------- Vestiyer, dokuz ----------
    j2: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saniye Hanım tezgâhın arkasında; gri hırka, ipinden sallanan gözlük, önünde kareli defter. Saat tam dokuz; kırk bir yılın dokuzu.', '!saniye_kaldi'],
      [N, 'Saniye Hanım adada kaldı; dün gece motor onu geri götürdü. Vestiyerin ışığını Nejat yakmış, tezgâhın arkası boş, ama defter açık ve kalem yanında.', 'saniye_kaldi'],
      [N, 'Tezgâhın üstünde Saniye Hanım’ın dik, kırk bir yıllık el yazısıyla bir pusula var: “Defter senin evladım. Bir kere de başkası yazsın. S.”', 'saniye_kaldi'],
      [N, 'Saniye Hanım masanın önünde duracağını söylemişti. Bu sabah defterinin en son sayfasına tek bir satır yazmış: “Ezan. Masanın önü.”', 'saniye_tanik'],
      [N, 'Saniye Hanım tezgâhın altındaki eski telefonun ahizesini kaldırıp numarayı çeviriyor; parmakları titremiyor. Kırk bir yıldır bu numarayı ezbere biliyor.', 'saniye_tuzak'],
      ['saniye', 'Ferit. Benim. Kürkün astarında bir şey buldum. Hüsnü’nün mektupları. Bir de bir tapu. Gel al. Kimseye göstermedim. Vestiyerde. On bir numarada.', 'saniye_tuzak'],
      [N, 'Ahizeyi kapatıp sana bakıyor. “Gelecek” diyor, “bu akşam, masadan önce. Benim sesimden anlamadı. Anlamak istemedi.”', 'saniye_tuzak'],
      [N, 'On bir numarada lacivert mendil asılı. Saniye Hanım gece Ferit’in adamları gelmeden önce onu çıkarıp yakasının içine saklamış, sabah da yerine asmış; emanet yerinde.', 'tespih_vestiyerde'],
      [N, 'Vestiyerin kapısı açılıyor ve beyaz bıyıklı, yaşlı kaptan giriyor. Bu sefer elinde çay bardağı yok; koltuğunun altında kalın, deri kaplı bir defter var.'],
      [N, 'Kaptan tezgâhın önünde durup Saniye Hanım’a başıyla kırk yıllık bir selam veriyor, Saniye Hanım da veriyor. İkisi birbirini tanıyor; bu semtte herkes birbirini tanır ama kimse kimseyi bilmez.', '!saniye_kaldi'],
      ['saniye', 'Kaptan Rıza. Ağabeyimin de kaptanıydı. Kırk yıl önce. Sonra Ferit’in. Gemiler değişir. Kaptanlar değişmez.', '!saniye_kaldi'],
      [N, 'Kaptanın elleri kalın ve yaşlı, bileğinde mavisi solmuş eski bir çapa dövmesi var; kırk yıl denizde dümen tutmuş eller. Defteri bir bebeği tutar gibi tutuyor.'],
      [N, 'Kaptan defteri tezgâha bırakmıyor, koltuğunun altında tutuyor. Bir şey bekliyor; bir soru, ya da bir söz.'],
      [N, 'Saniye Hanım’ın defteri tezgâhta, kaptanın defteri koltuğunun altında; iki defter, iki tanık. Ne isteyeceksin?']],
      ipucu: 'İki defter var ve ikisi de bir şeyi hatırlıyor. Hangisini istediğin, masada hangi saatin konuşacağını belirler: gece yarısını yirmi geçe mi, sabah beşi otuz beş geçe mi?',
      choices: [
        { t: '“Barış gecesinin sayfasını istiyorum. On dört numarayı.”', to: 'j2r', set: 'defter_istedi', delil: 'vestiyer_defteri', guven: { sahin: +1 }, if: '!delil_vestiyer_defteri' },
        { t: '“Kaptan. Barış sabahının sayfası. Asıl defterden.”', to: 'j2r', set: 'kaptan_bekledi', delil: 'seyir_defteri', guven: { kadir: +1 }, if: '!delil_seyir_defteri' },
        { t: 'Bir tabure çek, otur: “Yirmi yıl önceki gecenin sayfasını okuyun bana.”', to: 'j2r', set: 'saniye_hesap', guven: { leyla: +1 } },
        { t: 'Kaptanın önüne bir çay koy: “Bir şey istemiyorum Kaptan. Masaya gelin yeter.”', to: 'j2r', set: 'kaptan_davet', guven: { sahin: +1, kadir: +1 } }] },

    j2r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Defter açılıyor ve barış gecesinin sayfası görünüyor: “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı. 00.25: geri astı. Yakasını içe kıvırmış.” Sayfa defterden cetvelle, dikkatle ayrılıp sana veriliyor.', 'defter_istedi'],
      [N, 'Kaptan bir süre sana bakıp deri defteri açıyor ve bir sayfayı gösteriyor. Mürekkeple, kaptanın eğik harfleriyle: “05.35. Eski Ambar İskelesi. Armatör emriyle. 05.48. Ayrılış. İki personel karaya çıktı, döndü.”', 'kaptan_bekledi'],
      [N, 'Kaptan sayfayı yırtmıyor, bütün defteri sana uzatıyor. “Tadilattaymış” diyor, “tadilat bitti.” Sonra çay bardağını alıp kapıdan, bir vapurun iskeleden ayrılışı gibi yavaşça çıkıyor.', 'kaptan_bekledi'],
      [N, 'Defterin sayfaları geriye çevriliyor; yirmi yıl önce, bir gece, kurşun kalem ve daha genç bir el. “Şahin Bey geldi. Paltosunu vermedi. Kadir Bey masada. Bir kâğıt uçtu. Masa devrildi. Kimse ceketini almadan çıktı.”', 'saniye_hesap'],
      [N, 'Altında daha küçük harflerle bir satır daha var: “Sabaha karşı Hüsnü Bey geldi. İki paltoyu birlikte aldı. İkisini de kendi kolunda götürdü.”', 'saniye_hesap'],
      [N, 'Hüsnü Reis yirmi yıl önce iki düşmanın paltosunu kendi kolunda taşımış. Kimse bilmiyor; defter biliyor.', 'saniye_hesap'],
      [N, 'Kaptan çayı alıp içiyor; sıcak, yüzünü buruşturuyor, yine içiyor. Bitirince bardağı tezgâha bırakıp başını sallıyor: “Ezanda. Gemimi iskeleye ben yanaştırırım. Bu sefer emirsiz.”', 'kaptan_davet'],
      [N, 'Saniye Hanım defterini kapatıp tezgâhın kenarını eliyle siliyor ve cilalı parmağının ucuna bakıyor. “Kırk bir yıl bu tezgâhı ben sildim” diyor, “bir gecede biri cilalamış. Tezgâh bunu istemezdi.”', '!saniye_kaldi'],
      [N, 'Merdivenin başından kuru bir kâtip öksürüğü geliyor: Tahsin. Şahin Reis’in adamları onu sabaha karşı vapurdan alıp üst kata çıkarmış; seni çağırıyor.']],
      next: 'j3' },

    // ---------- Üst kat: Tahsin ----------
    j3: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Üst katta yeşil çuha, lamba ve duvardaki fotoğraf seni bekliyor. Tahsin masanın başında, siyah meşin defteri önünde açık, ama yazmıyor; kalem elinde, havada asılı.'],
      [N, 'Gözlüğü katlanmış hâlde masanın üstünde. Gözleri kırmızı, gözaltları mor; bu gece hiç uyumamış, belki bu hafta hiç.'],
      [N, 'Yeleğinin zincirinde puro makası yok, ağabeyinde; zincirin ucu boşlukta sallanıyor.', 'makas_acik'],
      [N, 'Yeleğinin zincirinde gümüş puro makası sallanıyor. Bal rengi bir lif hâlâ bıçakların arasında mı? Bu mesafeden göremiyorsun.', '!makas_acik'],
      [N, 'Tahsin’le iki gün önce bu odada çay içmiştin. Bu sabah önünde yine onun koydurduğu iki bardak çay var; biri senin.', 'tahsin_dost'],
      [N, 'Tahsin’den sureti yedi gün dolmadan istemiştin. Şimdi sana bakıp yedi rakamının altındaki çizgiyi parmağıyla gösteriyor: “Geç kaldım.”', 'tahsin_suret'],
      [N, 'Tahsin’i bir kâğıt kayığı ezerek tehdit etmiştin. Tahsin o kayığı defterinin arasında saklamış, ezik ama düzleştirilmiş; sana gösteriyor.', 'tahsin_tehdit'],
      ['tahsin', 'Vapura ben gittim. Kimse götürmedi. Ferit Rüstem’i bıraktı ama bırakmadı; hastanede bir adamı var. Kapının önünde. Dedi ki, suretlerini getir, yeğenin rahat uyusun.'],
      ['tahsin', 'Kasadan çıkanların suretini götürdüm. Asıllarını Saniye’ye vermiştim. Ferit bilmiyordu. Şimdi biliyor. Saniye’ye bir şey olursa...'],
      [N, 'Tahsin cümleyi bitirmeden kalemi defterin üstüne bırakıyor. Sonra sana doğru eğiliyor ve bir kâtibin değil, bir kardeşin, bir amcanın, yorgun bir adamın sesiyle konuşuyor.'],
      ['tahsin', 'Şimdi sana bir hesap vereyim. Kırk yıldır ilk kez. Kendi hesabımı.'],
      ['tahsin', 'Işıklar söndüğünde tespihin ipini ben kestim. Bu makasla. On bir saniye. İki öksürük. Lavabo koridorunda Rüstem’e verdim. Rüstem yem kabına gömdü. Taneyi senin cebine o koydu. Ben ona söyledim.'],
      ['tahsin', 'Ambarı ikimiz sattık. İki ailenin imzasını ben taklit ettim. Şahin’in S harfini kırk yıldır yazarım; ağabeyimin yerine. Kadir’in K harfini bir gecede öğrendim. Noktayı bilmiyordum.'],
      [N, 'Tahsin bunları söylerken sesini hiç yükseltmiyor, bir envanter okur gibi: sandalye, kadeh, ampul; tespih, makas, imza. Her cümlenin sonunda, bir rakamın altına çizgi çeker gibi kısa bir durak var.'],
      ['tahsin', 'Neden diye sorma. Biliyorsun. Hep arkadaydım. Babam ağabeyimi ön masaya oturttu. Ben garsonların yanında. Hesap tutan arkada durur. Bir kere de önde durmak istedim. Ferit bana ön masayı gösterdi. Ben de oturdum.'],
      [N, 'Duvardaki fotoğrafa bakıyorsun; garsonların arasında, elinde tepsi, gözü ön masada, babasında, ağabeyinde, tespihte olan on yaşında çocuğa. Kırk bir yıl sonra o tespihin ipini kesecek el, o tepsiyi tutan el.'],
      [N, 'Tahsin gözlüğünü takıp yeniden kâtip oluyor. Ama elleri titriyor; kırk yılda ilk kez bir rakamı yazamayacak kadar.'],
      ['tahsin', 'Elimde ne var, al. Ezanda masaya koy. Ya da koyma. Bir kâtip kendi hesabını kapatamaz. Başkası kapatır.']],
      ipucu: 'Bir kâtibin itirafı bir kapı açar; ama sen o kapıdan ne alırsan, masada o konuşur. Bir makas, bir poliçe, bir söz ya da bir af: her biri Tahsin’i ezanda başka bir yere oturtur.',
      choices: [
        { t: '“Makası istiyorum Tahsin Bey. İçindeki lifle birlikte.”', to: 'j3r', set: 'makas_istedi', delil: 'puro_makasi', guven: { sahin: +1 }, if: '!delil_puro_makasi' },
        { t: '“Ferit’in size imzalatmak istediği poliçenin suretini verin.”', to: 'j3r', set: 'tahsin_police', delil: 'sigorta_policesi', guven: { kadir: +1 }, if: '!delil_sigorta_policesi' },
        { t: '“Bunu ezanda kendiniz söyleyeceksiniz. Ben değil. Siz.”', to: 'j3r', set: 'tahsin_itirafci', guven: { sahin: +1 } },
        { t: 'Çay bardağını ona doğru it: “Önce bunu için. Sonra ağabeyinize gidin.”', to: 'j3r', set: 'tahsin_affet', guven: { leyla: +1 } }] },

    j3r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin makası zincirinden çözmeye uğraşıyor, parmakları kilidi bulamıyor ve uzun sürüyor. Sonunda çözüp çuhanın üstüne bırakıyor; bıçakların arasında, lambanın ışığında ince, bal rengi bir lif duruyor.', 'makas_istedi'],
      ['tahsin', 'Silmedim. Silemedim. Bir kâtip izini siler. Ben bu izi bir hafta yeleğimde taşıdım. Belki biri görsün diye.', 'makas_istedi'],
      [N, 'Tahsin meşin defterinin kapağındaki iç cepten katlanmış bir kâğıt çıkarıyor: poliçenin sureti. İmza hanesinde adı yazılı, ama imzası yok; boş bir çizgi.', 'tahsin_police'],
      ['tahsin', 'İmzalamadım. Ferit üç kere istedi. Üçünde de kalemim kâğıtta durdu. Kâtipler bazen yazmayarak konuşur.', 'tahsin_police'],
      [N, 'Tahsin bir süre sana bakıp başını sallıyor. “Kendim” diyor, “kırk yıl başkalarının sözünü yazdım. Bir kere kendi sözümü söyleyeyim; ezanda, ağabeyimin yüzüne.”', 'tahsin_itirafci'],
      [N, 'Tahsin çayı iki eliyle alıp bir yudum, bir yudum daha içiyor. Sonra bardağı bırakıp gözlüğünü çıkarıyor ve ağlıyor; sessizce, omuzları sarsılmadan, yalnızca gözlerinden, Nejat gibi.', 'tahsin_affet'],
      ['tahsin', 'Ağabeyim beni affetmez. Ama bir çay. Bir çay iyi. Kırk yıldır bana kimse çay koymadı demiştim. İki kere oldu bu hafta.', 'tahsin_affet'],
      [N, 'Kapının arkasında bir gölge kıpırdıyor; Şahin Reis’in adamı. Her şeyi duydu mu, bilmiyorsun, ama merdivenden reisine bir şey taşıyacak bir adamın adımlarıyla iniyor.']],
      next: 'j3b' },

    // ---------- Üst kat: iki kardeş ----------
    j3b: { set: 'gazino_ust', on: ['sahin', 'tahsin'], lines: [
      [N, 'Merdivende ağır adımlar duyuluyor ve kapı açılıyor: paltosu sırtında, şapkası elinde Şahin Reis. Adamı ona her şeyi anlatmış, yüzünden belli; ya da her şeyin yarısını, ve yarısı bazen bütününden ağırdır.'],
      [N, 'Şahin Reis kapının eşiğinde bir an durup odaya bakıyor: yeşil çuha, iskambil destesi, duvardaki fotoğraf. Yirmi yıl önce bu odaya hiç çıkmamıştı; babası çıkmıştı, kırk bir yıl önce.'],
      [N, 'Tahsin ayağa kalkıyor; kırk yıldır ağabeyi bir odaya girince kalkar, bugün de kalkıyor. Ama gözlüğünü takmıyor ve ağabeyini bulanık görüyor.'],
      [N, 'Şahin Reis kardeşine uzun uzun, sonra duvardaki fotoğrafa bakıyor: ön masada babası, garsonların arasında on yaşında bir çocuk. O çocuğa ilk kez bakıyormuş gibi bakıyor.'],
      ['sahin', 'Babam seni arka masaya oturttu. Biliyorum. Ben de oturmana izin verdim. Kırk yıl. Hesabı sen tuttun, masada ben oturdum. Bunu bir kere de olsa söylemem gerekirdi.'],
      ['tahsin', 'Ağabey. Ben tespihi kestim. Babamın tespihini. Leyla’nın düğümlerini. Kendi elimle.'],
      [N, 'Şahin Reis bir şey demeden elini paltosunun iç cebine sokuyor, bir şey çıkaracak gibi oluyor ama çıkarmıyor. Eli orada, kalbinin üstünde duruyor.'],
      [N, 'Tespih altı gündür Şahin Reis’in göğsünde ve eli şimdi tam onun üstünde. Babasının tespihi, kardeşinin kestiği.', 'tespih_sahinde'],
      [N, 'Şahin Reis’in eli kardeşinin zincirindeki makası arıyor; oysa makas barış gecesinden beri kendi cebinde. Kardeşinin makası ağabeyinin cebinde.', 'makas_acik'],
      ['sahin', 'Ezanda bunu masada söyleyecek misin? Herkesin önünde? Kadir’in önünde? O beyaz takımlının önünde?'],
      [N, 'Tahsin cevap vermeden sana bakıyor, Şahin Reis de. İki kardeş, kırk yıl sonra, bir yabancıdan, karşı tarafın sağ kolundan bir cümle bekliyor.']],
      ipucu: 'İki kardeşin arasına girmek bir köprü kurar ya da bir duvar. Ağabeyin cezası, kardeşin sözü ya da ikisinin susması: hangisini önerdiğin, ezanda bu iki adamın yan yana mı karşı karşıya mı oturacağını belirler.',
      choices: [
        { t: '“Söyleyecek Reis. Ama sizin yanınızda oturarak. Arka masada değil.”', to: 'j3c', set: 'kardes_yan_yana', guven: { sahin: +1 } },
        { t: '“Bu sizin aranızda Reis. Masada ben söylerim. O susar.”', to: 'j3c', set: 'kardes_sus', guven: { kadir: +1 } },
        { t: 'Odadan çık, kapıyı arkandan kapat; ikisini yalnız bırak', to: 'j3c', set: 'kardes_yalniz', guven: { leyla: +1 } }] },

    j3c: { set: 'gazino_ust', on: ['sahin', 'tahsin'], lines: [
      [N, 'Şahin Reis bir süre kardeşine bakıp bir sandalye çekiyor ve karşısına değil, Tahsin’in yanına oturuyor. “Yanımda” diyor, “kırk yıl sonra. Bir kere de yanımda.”', 'kardes_yan_yana'],
      [N, 'Tahsin bir şey diyemiyor; gözlüğünü takıyor, sonra yeniden çıkarıyor. Elleri ne yapacağını bilemiyor.', 'kardes_yan_yana'],
      [N, 'Şahin Reis başını sallıyor: “Sen söyle. Kardeşimin ağzından duymaya dayanamam; bir yabancıdan duymak daha kolay.” Tahsin başını eğiyor; bir rahatlama mı, bir yenilgi mi, belli değil.', 'kardes_sus'],
      [N, 'Kapıyı kapatıp merdivenin başında bekliyorsun. İçeriden önce hiç ses gelmiyor, sonra Şahin Reis’in, sonra Tahsin’in alçak sesi, sonra uzun bir sessizlik; sonra bir sandalyenin sürüklenme sesi, biri ötekine yaklaşıyor.', 'kardes_yalniz'],
      [N, 'Kapı açıldığında Şahin Reis çıkıyor; yüzü yine taş, ama gözlerinin kenarı kırmızı. Yanından geçerken omzuna bir kere dokunuyor ve hiçbir şey söylemeden merdivenden iniyor.', 'kardes_yalniz'],
      [N, 'Pencereden yokuş görünüyor ve ortasında, bir kolu askıda, biri yürüyor: hastaneden çıkmış Rüstem. Gazinoya doğru değil, senin pencerene doğru bakıyor.']],
      next: 'j4' },

    // ---------- Yokuş: Rüstem'in son teklifi ----------
    j4: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Rüstem yokuşun ortasındaki eski çeşmenin taşına oturmuş; kolu askıda, yüzünde sararmış morluklar, ağzında nane şekeri. Seni görünce şekeri çatırdatıyor.'],
      [N, 'Rüstem’i Komiser’e götürmüştün ve ifade vermişti; ailesinde polise bir şey anlatan ilk adam. Bugün yüzünde bunun hem utancı hem gururu var.', 'rustem_ifade'],
      [N, 'Rüstem’e ezana kadar susmasını söylemiştin ve susmuş. Bu sabah yüzünde, ağzından taşmak üzere olan bir şeyin gerginliği var.', 'rustem_koru'],
      [N, 'Kadir Baba hastanede onun alnına elini koymuş, “Sus kuzum, dinlen” demişti. Rüstem bu sabah o elin sıcaklığını hâlâ alnında taşıyor gibi.', 'rustem_af'],
      [N, 'Rüstem’in bileğinde dayısının altın kasalı saati yok, askıdaki kolunun parmakları morarmış ve şiş. Öbür elinde bir nane şekeri kâğıdını katlayıp açıyor; Tahsin’in kayık katlaması gibi değil, bir çocuğun sabırsızlığıyla.'],
      ['rustem', 'Kuzum. Otur. Hastanenin kapısında bir adam bekliyordu. Ferit’in adamı. Ben arka merdivenden indim. Saklambaç. Biliyorsun.'],
      ['rustem', 'Sana bir şey söyleyeceğim. Son kez. Sonra ne dersen. Yarın ezanda masada biri hırsız olacak. Ya ben ya Tahsin ya sen. Bir de Ferit var. Ferit’i kimse tutamaz; parası var, avukatı var, vapuru var.'],
      ['rustem', 'Ama Nejat var. Nejat şalteri indirdi. Herkes biliyor. Nejat’ı veririz. Racon bir hırsız ister; Nejat olur. Nejat’a bir şey olmaz, dayım korur. Ferit’i dayım sonra sessizce halleder.'],
      [N, 'Rüstem bunu söylerken sana bakmıyor; yokuşun aşağısına, iskeleye, yanmış ambara bakıyor. Bir planı anlatan biri gibi değil, bir çocukluk oyununun kurallarını yeniden yazan biri gibi.'],
      ['rustem', 'Sen ve ben. Yokuşu tutarız. Dayım yaşlandı. Şahin Reis yaşlandı. Sağ kol, sol kol. İki kol bir beden. Ne dersin?'],
      [N, 'Rüstem’le barış gecesi sokakta el sıkışmıştın; bu, o teklifin ilk hâli. Rüstem şimdi aynı eli, alçılı olmayan elini uzatıyor.', 'rustem_teklif'],
      [N, 'Rüstem’in elini barış gecesi havada bırakmıştın ve Rüstem bunu unutmamış. Elini bu sefer uzatmadan önce bir an tereddüt ediyor.', 'rustem_ret'],
      [N, 'Barış gecesi Rüstem’e “düşüneyim” demiştin. Rüstem şimdi gülümsüyor: “Altı gün düşündün kuzum. Yeter mi?”', 'rustem_oyun'],
      [N, 'Rüstem’in eli havada; yokuştan bir kedi geçiyor. Gazinonun kapısında Nejat, kırık kilidin ya da açık arka kapının başında, simidinin son lokmasını yiyor. Ne diyeceksin?']],
      ipucu: 'Rüstem sana iki şeyi birden teklif ediyor: bir ortaklık ve bir yalan. Birini kabul edip öbürünü reddedemezsin; ama kabul ediyormuş gibi yapabilirsin. Masada bunun bir bedeli olur.',
      choices: [
        { t: 'Elini sık: “Tamam. Nejat. Yarın ezanda.”', to: 'j4r', set: 'rustem_teklif', guven: { kadir: -1 } },
        { t: '“Nejat şalteri bir plak için indirdi Rüstem. Hırsız değil. Hayır.”', to: 'j4r', set: 'rustem_ret2', guven: { kadir: +1, sahin: +1 } },
        { t: 'Elini sık ama gözlerine bak: “Yarın görürüz kuzum. Masada.”', to: 'j4r', set: 'rustem_oyun2', guven: { sahin: +1 } }] },

    j4r: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Elini sıkıyorsun; Rüstem’in eli sıcak ve kuru, bir an sıkıp bırakıyor. “Kuzum” diyor, “sağ kol, sol kol”; gülümsemesi yüzünün morluğuyla birlikte kırılıyor.', 'rustem_teklif'],
      [N, 'Nejat kapıda simidinin son lokmasını yutup sana el sallıyor; kırk yıldır kimseye zararı dokunmamış bir adam. Elini indirip arkanı dönüyorsun.', 'rustem_teklif'],
      [N, 'Rüstem’in eli bir süre daha havada kalıyor, sonra parmaklarını kapatıp yumruk yapıyor; vurmak için değil, tutacak bir şey bulamamış bir elin yumruğu.', 'rustem_ret2'],
      [N, 'Rüstem elini indirip bir süre yere bakıyor, sonra bu sefer içten ve kısa gülüyor. “Biliyordum” diyor, “küçükken de kural değiştirmeme izin vermezdin.”', 'rustem_ret2'],
      ['rustem', 'O zaman yarın ezanda ben de bir şey söyleyeceğim. Ne olduğunu bilmiyorum. Ağzımdan ne çıkarsa.', 'rustem_ret2'],
      [N, 'Elini sıkıyorsun ama gözlerin onunkilerde. Rüstem bir an bakıyor; anlamıyor, ya da anlıyor ve anlamamış gibi yapıyor, bu yokuşta ikiniz de bu oyunu çok iyi bilirsiniz.', 'rustem_oyun2'],
      ['rustem', 'Masada. İyi. Masada her şey görünür. Bakalım hangimiz kuralları değiştireceğiz.', 'rustem_oyun2'],
      [N, 'Yokuşun aşağısından ağır, sabırlı adımlar geliyor: fötr şapka, kulakta kalem, koltukta termos, Komiser Halit. Rüstem onu görünce askılı kolunu göğsüne bastırıp ayağa kalkıyor.']],
      next: 'j4b' },

    // ---------- Yokuş: Komiser ----------
    j4b: { set: 'sokak', on: ['halit', 'rustem'], lines: [
      [N, 'Komiser çeşmenin yanında durup termosunun kapağını çeşmenin suyuyla yıkıyor, içine çay doldurup Rüstem’e uzatıyor. Rüstem şaşkınlıkla alıyor.'],
      ['halit', 'İfaden dosyada evladım. İyi bir ifade. Tutuk ama doğru. Doğru ifadeler hep tutuk olur.', 'rustem_ifade'],
      ['halit', 'Sigorta şirketi yarın öğlen ödeme yapacakmış. Ambarın sahibine. Mavi Körfez’e. Bir ambar dolusu taşın parası. Ben durduramam. Bir savcı durdurur. Savcıya da bir dosya lazım.'],
      [N, 'Komiser’den itfaiye raporunun suretini almıştın, rüzgâr vermişti. Rapor iç cebinde, poliçenin yanında; ya da poliçenin yerinde.', 'halit_rapor'],
      [N, 'Komiser’den yirmi yıl önceki tutanağı, Hüsnü Reis’in “çocuklarım” dediği tutanağı almıştın. Komiser sana bakarken onu hatırlıyor.', 'halit_tutanak'],
      [N, 'Leyla lambayı Komiser’in masasına kendi elleriyle koymuştu. Komiser bugün onun adını anıyor: “O kız cesur. Babası bilmiyor ne kadar.”', 'lamba_polise'],
      [N, 'Yokuştan bir okul servisi geçiyor ve camlardan çocuklar bakıyor; askılı kollu bir adam, termoslu bir polis ve sen. Biri el sallıyor, Komiser de ciddi ve resmi bir şekilde, şapkasına dokunarak el sallıyor.'],
      ['halit', 'Yarın ezanda bir masa kurulacakmış. Polis masaya oturmaz. Ama bir polis kapıda durabilir. Bir yıl sonra emekli olacak bir polis, bir kapıda.'],
      [N, 'Rüstem çayı içerken Komiser ona bakıyor; bir babanın değil, bir dosyanın son sayfasına bakan birinin bakışıyla. Yirmi yıl önce bu çocuk yedi yaşındaydı ve bu semtte top oynuyordu.'],
      [N, 'Komiser kalemini kulağının arkasından alıp defterini açıyor ve bekliyor; bir çağrı mı, bir yasak mı, bir dosya mı?']],
      ipucu: 'Bir masaya polis çağırmak raconu bozar; çağırmamak bir suçu masada bırakır. Delilleri şimdi teslim etmek ise onları masadan alır. Hangisinin bedelini ödeyeceğini seç.',
      choices: [
        { t: '“Ezanda kapıda durun Komiserim. İçeri girmeyin. Ama kapıda durun.”', to: 'j4c', set: 'halit_davet', guven: { sahin: +1 } },
        { t: '“Bu masa iki ailenin masası Komiserim. Polis gelmesin. Sonra ben size gelirim.”', to: 'j4c', set: 'halit_yok', guven: { kadir: +1 } },
        { t: '“Elimdeki her şeyin bir suretini bu akşam karakola bırakacağım. Asılları masada.”', to: 'j4c', set: 'halit_deliller', guven: { leyla: +1 } }] },

    j4c: { set: 'sokak', on: ['halit'], lines: [
      [N, 'Komiser “Ezan. Kapı” yazıp defterini kapatıyor. “Kırk yıllık bir kapı” diyor, “bir kere de polisin önünde açılsın.”', 'halit_davet'],
      [N, 'Komiser başını sallayıp defterini kapatıyor. “Racon” diyor, “yirmi yıl önce de öyle dediler. Ben de kapının dışında bekledim; sabah içeri girdiğimde bir masa devrilmişti.”', 'halit_yok'],
      [N, 'Komiser kalemi kulağının arkasına geri koyuyor. “Suret” diyor, “iyi. Asıllar masada, suretler bende. Masa devrilirse kâğıtlar ayakta kalır.”', 'halit_deliller'],
      [N, 'Çeşmenin musluğundan bir damla su düşüyor, sonra bir tane daha. Bu çeşme yirmi yıldır akmıyor sanılırdı; Komiser’in kapağı yıkadığı su nereden geldiyse, şimdi damla damla devam ediyor.'],
      [N, 'Komiser yokuşu inerken arkasına dönmüyor. Rüstem bitirdiği termos kapağına bakıp onu çeşmenin taşına bırakıyor; Komiser almaya dönecek mi, bilmiyor.'],
      [N, 'Akşamüstü Hilmi yokuşun başında, arabanın yanında duruyor. “Baba bahçeye çağırıyor” diyor, “gazinonun bahçesine. Şahin Reis de gelecek. Sofra kuruldu.”']],
      next: 'j5' },

    // ---------- Gazinonun bahçesi: iki reisin sofrası ----------
    j5: { set: 'gazino_bahce', mood: 'safak', on: ['kadir', 'sahin', 'leyla', 'nejat'], lines: [
      [N, 'Gazinonun arka bahçesinde bir asmanın altında uzun bir masa kurulmuş. Ferit binayı aldı ama bahçe başka bir tapuda, Nejat’ın annesinin tapusunda; Nejat bunu sabah noterde öğrenmiş ve kırk yıldır ilk kez kendi bahçesinde sofra kurmuş.'],
      [N, 'Nejat asmanın dallarına eski sahne ampullerinden birkaçını asmış, kabloları ağaçtan ağaca yamalı yamalı uzanıyor. Yarısı yanıyor, yarısı yanmıyor, tıpkı gazinonun avizesi gibi; kimse değiştirmeyi düşünmüyor, artık bir gelenek oldu.'],
      [N, 'Masada beyaz örtü yerine kareli bir muşamba, sürahiler yerine testiler, hokka yerine ekmek, lacivert mendil yerine bir tabak zeytin var.'],
      [N, 'Kadir Baba bir başta, Şahin Reis öbür başta, aralarında altı sandalye. Leyla Şahin Reis’in sağında, senin sandalyen Kadir Baba’nın sağında; Nejat tabak taşıyor.'],
      [N, 'İki reis yirmi yıl sonra aynı sofrada yemek yiyor. Kimse bunun ne kadar büyük bir şey olduğunu söylemiyor; herkes yalnızca ekmeğini bölüyor.'],
      [N, 'Nejat ilk tabakları getiriyor: ezme, cacık, peynir. Kimin önüne ne koyacağını bilemeyip tabakları ortaya bırakıyor; iki reis aynı tabaktan alıyor, çatalları bir kere çarpışıyor ve ikisi de geri çekiliyor.'],
      [N, 'Kadir Baba ekmeğin kenarını kopartıp Şahin Reis’e uzatıyor; Şahin Reis bir an bakıyor, sonra alıyor. Kimse görmemiş gibi yapıyor, ama herkes görüyor.'],
      [N, 'Kadir Baba’ya yangın yerinde “haklıydın” demiştin. Kadir Baba bu akşam ekmeğin ilk dilimini sana veriyor; sofranın başındaki adamın en yakınına verdiği dilimi.', 'kadire_hak'],
      [N, 'Leyla bir gece önce Şahin Reis’e Saniye’yi anlatmıştı. Şahin Reis bu akşam sana bakarken başını bir kere eğiyor; kızına söylediğin için mi, ona söylemediğin için mi, belli değil.', 'leyla_saniye'],
      [N, 'Leyla’nın paltosunun cebinde bir şey kabarık duruyor: tapu. Dün adadan beri onu göğsünde taşıyor ve babasına henüz göstermedi.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde ve sofrada iki reis oturuyor; ikisi de yirmi yıl bir binanın kime ait olduğu için konuşmamış. Kâğıt cebinde giderek ağırlaşıyor.', 'tapu_alindi'],
      [N, 'Mualla Hanım’a Kadir Baba’nın cevizlerinden birini vermiştin. Kadir Baba bu akşam elinde tek ceviz çeviriyor ve senin cebindeki öbürünü sormuyor; ama bir şey biliyor gibi.', 'ceviz_verdi'],
      [N, 'Mualla Hanım’ı saklayacağına söz vermiştin. Kadir Baba bu akşam sana adayı sormuyor ve sormaması da bir soru.', 'mualla_sakla'],
      ['sahin', 'Adaya gittiniz. Kızım gitti. Ben bilet bıraktım. Biliyorum. Ne buldunuz?'],
      ['kadir', 'Bir şey bulduysan söyle {evlat}. Ya da söyleme. Bu sofrada ilk kez ikimiz aynı şeyi bekliyoruz.'],
      [N, 'Sofrada herkes sana bakıyor; Nejat elindeki tabağı havada tutuyor, asma yaprakları rüzgârda kıpırdıyor. Ne söyleyeceksin?']],
      ipucu: 'Bir sırrı sofrada açmak onu herkese verir; saklamak ise onu bir kişiye borç bırakır. Elindeki kâğıdı göstermek ise sözü kâğıda bırakır. Bu sofra, ezandaki masanın provası.',
      choices: [
        { t: '“Mualla Hanım yaşıyor. Kumru Ada’da. Bir bahçede, gül suluyor.”', to: 'j5r', set: 'muallayi_soyledi', guven: { kadir: +1, sahin: +1 } },
        { t: '“Bir söz verdim. Ezandan önce söyleyemem. Bekleyin.”', to: 'j5r', set: 'mualla_sir', guven: { leyla: +1 } },
        { t: 'Tapuyu sofraya, zeytin tabağının yanına aç: “Ambarın asıl sahibi.”', to: 'j5r', set: 'tapuyu_gosterdi', guven: { sahin: +1 }, if: 'delil_asil_tapu' }] },

    j5r: { set: 'gazino_bahce', mood: 'safak', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kadir Baba’nın elindeki ceviz, Şahin Reis’in elindeki ekmek duruyor. Leyla babasına, babası Kadir Baba’ya bakıyor; Kadir Baba ise kimseye değil, asmanın yapraklarına bakıyor.', 'muallayi_soyledi'],
      ['kadir', 'Gül suluyor. Gül. Mualla güllerden nefret ederdi. Dikenli derdi. Kırk bir yıl. İnsan neyi sevmeyi öğrenir.', 'muallayi_soyledi'],
      [N, 'Şahin Reis bir süre bir şey demeden testiden kendi kadehine su dolduruyor, sonra Kadir Baba’nın kadehine de; kendi eliyle, yirmi yıl sonra.', 'muallayi_soyledi'],
      [N, 'Kadir Baba başını sallıyor: “Söz. Bu sofrada söz tutan bir sen eksiktin.” Şahin Reis’in yüzünde bir şey kıpırdıyor ve kızına bakıyor; Leyla başını eğiyor, biliyor ama söylemiyor.', 'mualla_sir'],
      [N, 'Tapuyu kareli muşambanın üstüne açıyorsun; kırk bir yıllık kâğıt. Şahin Reis gözlüğünü takıyor, Kadir Baba takmıyor, zaten biliyor; sahip hanesinde tek bir isim var.', 'tapuyu_gosterdi'],
      [N, 'Şahin Reis bir kere, bir daha okuyor ve gülmeye başlıyor; önce sessiz, sonra yüksek sesle, sonra gülmesi bir yerde ağlamaya dönüyor. Aynı anda; tam Mualla Hanım’ın dediği gibi.', 'tapuyu_gosterdi'],
      ['sahin', 'Yirmi yıl. Yirmi yıl bir bina için. Bizim değilmiş. Hiç bizim değilmiş. Babam biliyordu. Babam ikimize de söylemedi. Bilseydik kavga etmezdik. Kavga etmeseydik barışmazdık.', 'tapuyu_gosterdi'],
      [N, 'Bir ara Şahin Reis Kadir Baba’ya tuzu uzatıyor; Kadir Baba alıyor, kullanmıyor ve geri veriyor: “Tuz yasak. Doktor.” Şahin Reis gülümsüyor, “Bana da”; ikisi de bir an tuzluğa, yaşlanmanın ortak düşmanına bakıyor.'],
      [N, 'Sofra uzun sürüyor; Nejat zeytinyağlıları, sonra helvayı getiriyor. Kimse çok konuşmuyor, ama kimse kalkmıyor da; asmanın altına karanlık iniyor ve Nejat bir fener asıyor.'],
      [N, 'Sonra Kadir Baba Şahin Reis’e senin duymadığın bir şey söylüyor ve Şahin Reis başını sallıyor. İkisi birden sana dönüyor.']],
      next: 'j6' },

    // ---------- Bahçe, gece: masa planı ----------
    j6: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Asmanın yaprakları arasından tek bir yıldız görünüyor; şehrin ışıkları ötekileri yutmuş. Kadir Baba da Şahin Reis de ona bakıyor ve ikisi de bir şey demiyor.'],
      [N, 'Leyla Nejat’la mutfağa gitmiş; sofrada iki reis ve sen kaldınız. Fener asmanın altında sallanıyor, gölgeler bir uzayıp bir kısalıyor.'],
      ['sahin', 'Yarın ezanda masa kurulacak. Ferit’in gazinosunda. Ferit masada. Babasının sandalyesi de. Tespih masada. Racon belli: ya hırsız ya sen.'],
      ['kadir', 'Bu masada sen konuşacaksın {evlat}. Ben değil. Şahin değil. Biz yirmi yıl konuşmadık; yarın da susacağız. Konuşan sen olacaksın.'],
      [N, 'Tespih altı gündür Şahin Reis’in göğsünde. Şahin Reis paltosunun iç cebine, orada mı diye, bir kere dokunuyor.', 'tespih_sahinde'],
      [N, 'Tespih altı gündür senin boynunda. Kehribar artık tenin sıcaklığında; çıkarsan üşüyecekmiş gibi.', 'tespih_boynunda'],
      [N, 'Tespih altı gündür vestiyerde, on bir numarada, Saniye Hanım’ın defterine yazılı. Yarın sabah biri onu askıdan alıp masaya koyacak.', 'tespih_vestiyerde'],
      [N, 'Kadir Baba cevizi masanın üstünde Şahin Reis’e doğru yuvarlıyor; ceviz muşambanın karelerinde sekip Şahin Reis’in tabağına çarpıyor ve duruyor. Şahin Reis bakıyor; almıyor, ama geri de itmiyor.'],
      ['sahin', 'Yirmi yıl önce o masada Kadir’in arkasında kimse yoktu. Ben vardım, karşısında. Yarın o masada nerede oturacaksın? Bunu seç. Oturduğun yer, sözünün kime ait olduğunu söyler.'],
      [N, 'Kadir Baba cevizini masaya bırakıyor ve iki reis seni bekliyor; fener sallanıyor. Masada nerede oturacaksın?']],
      ipucu: 'On iki yıldır bir adamın arkasında durdun. Yarın bir masada oturacaksın. Nereye oturduğun, iki ailenin seni nasıl hatırlayacağını belirler: bir sağ kol, bir hakem ya da bir yol arkadaşı.',
      choices: [
        { t: '“Kadir Baba’nın arkasında. On iki yıldır olduğum yerde.”', to: 'j6r', set: 'kadir_arkasi', guven: { kadir: +1 } },
        { t: '“Ortada. İki reisin arasında. Kimsenin tarafında değil.”', to: 'j6r', set: 'ortada', guven: { sahin: +1 } },
        { t: '“Leyla’nın yanında. Masanın bir kenarında.”', to: 'j6r', set: 'leyla_yaninda', guven: { leyla: +1, kadir: -1 } }] },

    j6r: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Kadir Baba başını yavaşça sallıyor. “Arkamda” diyor, “on iki yıl; bir gün daha. Ama yarın arkamda durduğunu herkes bilecek. Bu sefer görünmeyen bir göz değil.”', 'kadir_arkasi'],
      [N, 'Şahin Reis kaşlarını kaldırıyor. “Ortada” diyor, “racon bunu bilmez. Ama racon da yaşlandı.” Kadir Baba, Şahin Reis’in yaşlandı kelimesine gülümsüyor.', 'ortada'],
      [N, 'İki reis birbirine bakıyor; Kadir Baba’nın yüzünde bir şey kapanırken Şahin Reis’inkinde bir şey açılıyor. Sonra ikisi aynı anda masaya bakıyor ve “Kenarı” diyor Şahin Reis, “kenarda oturan, kalkıp gitmesi en kolay olandır.”', 'leyla_yaninda'],
      [N, 'İki reis ayağa kalkıyor. Kadir Baba paltosunu giyiyor, Şahin Reis’in paltosu zaten sırtında, hiç çıkarmamış. Bahçe kapısında bir an duruyorlar; Şahin Reis elini uzatıyor, Kadir Baba sıkıyor, kısa. Kimse görmüyor; yalnızca sen.'],
      [N, 'Mutfaktan elleri un içinde Leyla çıkıyor; Nejat ona börek açmayı öğretmeye çalışmış, sonuç şüpheli. Seni görünce ellerini önlüğe silip “Yürüyelim mi?” diyor.']],
      next: 'j7' },

    // ---------- Yokuş, gece: Leyla ----------
    j7: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Son gece yokuşta sokak lambaları, ıslak taşlar ve yarım yanan tabela var. Yedi gece önce bu yokuşu ilk kez birlikte inmiştiniz ve Leyla ona yirmi yılın en uzun yokuşu demişti.'],
      [N, 'Leyla bu sefer ayakkabılarını elinde değil, ayağında taşıyor. Adımları senin adımlarınla aynı anda düşüyor ve bu sefer ikiniz de değiştirmiyorsunuz.'],
      [N, 'Kumru’da, gün batarken onu öpmüştün. Leyla bu akşam yürürken arada bir dudağının kenarına dokunuyor; bir şeyi hatırlar gibi, ya da unutmamaya çalışır gibi.', 'opucuk'],
      [N, 'Kumru’da gün batana kadar el ele denize bakmıştınız. Leyla şimdi elini uzatmıyor, çünkü elin zaten onun elinde; ne zaman tuttun, ikiniz de bilmiyorsunuz.', 'el_ele'],
      [N, 'Kumru’da “ezandan sonra” demiştin ve Leyla bunu unutmamış. Yürürken arada bir sana bakıyor; ezanı sayar gibi.', 'geri_cekil'],
      [N, 'Bir pencereden gece yarısı programının eski şarkıları taşıyor ve spiker bir isim söylüyor: Mualla. Sonra bir ud giriyor; Leyla duruyor, ikiniz de duruyorsunuz. Şarkı Mavi Körfez değil, ama aynı ses.'],
      ['leyla', 'Babam yarın masadan sonra beni Avrupa’ya geri yolluyor. Öğle vapuruyla. Bilet hazır. Dedi ki, bu semt sana göre değil. Annene de göre değildi.'],
      ['leyla', 'Ferit söylemişti, değil mi? Barış bozulursa Şahin Bey kızını Avrupa’ya gönderir. Barış bozulmasa da gönderiyormuş. Ferit bir şeyi bilmiyordu: babam beni her durumda kurtarmak istiyor.'],
      [N, 'Leyla bir duvarın dibine eğiliyor; yedi gece önce mendil örttüğü kedi yavrusu, şimdi büyümüş, kuru ve tombul. Leyla’nın parmağını koklayıp mırlıyor.'],
      ['leyla', 'Yaşamış. Bir mendil yetmiş. Bazen bir mendil yeter.'],
      [N, 'Kedi yavrusu Leyla’nın ayakkabı bağcığıyla oynamaya başlıyor; Leyla gülüp bağcığı çekiyor ve yavru peşinden koşuyor. Bir dakika boyunca dünyada ne masa var, ne ezan, ne vapur.'],
      [N, 'Leyla doğrulup sana dönüyor; yüzü lambanın altında, kulaklarında Mualla Hanım’ın küpeleri.'],
      ['leyla', 'Bana bir şey söyle. Yarın masadan sonra ne olacak? Ben öğle vapurunda mı olacağım? Söyle. İlk ben bileyim.']],
      ipucu: 'Bir kadına kal demek, git demek ya da birlikte gidelim demek: üçü de bir sevgi cümlesi olabilir. Hangisinin hangisi olduğunu ezan söyleyecek.',
      choices: [
        { t: '“Kal. Bu semt sana göre değilse, semti sana göre yaparız.”', to: 'j7r', set: 'kal_dedi', guven: { leyla: +1, sahin: -1 } },
        { t: '“Gitmek istiyorsan git. Ben iskelede el sallarım. Ama dönersen ben buradayım.”', to: 'j7r', set: 'git_dedi', guven: { sahin: +1 } },
        { t: '“Öğle vapuruna değil. Ezandan sonra ilk motora. İkimiz.”', to: 'j7r', set: 'birlikte_gidelim', guven: { leyla: +1, kadir: -1 } }] },

    j7r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla gülüyor: “Semti bana göre mi? Bu yokuşu düzleştirebilir misin?” Sonra ciddileşiyor: “Kalırım. Babamın biletini yırtarım; ama bunu ezandan sonra yaparım. Ezana kadar onun kızıyım.”', 'kal_dedi'],
      [N, 'Leyla bir süre sana bakıyor; gözleri ıslak değil. “Dönersem” diyor, “bu iyi bir kelime. Ama dönmek için önce gitmek gerekir ve bilmiyorum, gitmek istiyor muyum.”', 'git_dedi'],
      ['leyla', 'El sallarsan bakmam. Bilerek. Bakarsam inerim.', 'git_dedi'],
      [N, 'Leyla’nın gözleri büyüyor ve elini senin elinin içinde sıkıyor. “İlk motor” diyor, “Kumru’ya mı?” Gülüyor: “Mualla Hanım bize gül sulatır.” Sonra durup sana bakıyor: “Ciddi misin?”', 'birlikte_gidelim'],
      [N, 'Cevap vermiyorsun; Leyla cevabı yüzünden okuyor. Floransa’da dört yıl bir yüzün nasıl kırıldığına baktı; bir yüzün nasıl karar verdiğini de biliyor.', 'birlikte_gidelim'],
      [N, 'Yokuşun yarısında Leyla bir an durup arkasına, iskeleye bakıyor. Beyaz Körfez yanmış ambarın iskelesinde, bütün ışıkları yanık, bir düğün gemisi gibi; Leyla başını çeviriyor ve bir daha bakmıyor.'],
      [N, 'Gazinonun önüne varıyorsunuz ve Leyla kapıda duruyor. Elini kaldırıp küpelerden birine dokunuyor, “Yarın” diyor, “ezan”; sonra babasının konağına doğru yokuşu iniyor.'],
      [N, 'Gece yarısı gazino karanlık, ama salonun penceresinden içeride bir ışık yanıp sönüyor. Ferit’in adamları mı, yoksa Cevdet mi kanatlarını çırpıyor?']],
      next: 'j8' },

    // ---------- Karanlık salon ----------
    j8: { set: 'gazino', mood: 'gece', on: ['nejat'], lines: [
      [N, 'Salon karanlık ve ay ışığı pencereden içeri vuruyor. Masalar ters, sandalyeler üst üste, ortadaki masa kurulu ve başında oyma, maun bir sandalye.'],
      [N, 'Nejat elinde bir fenerle arkanda fısıldıyor: “Ferit’in adamları akşam gitti. Yarın sabah dörtte gelecekler. Masayı kuracaklar, sandalyeleri dizecekler. Benim salonumda.”'],
      [N, 'Kafeste Cevdet yanıp sönen bir ışık gibi kanatlarını çırpıyor. İki gündür kimse yem vermemiş; Ferit’in adamları papağanı mobilya sanmış, belli ki mobilyayı da pek beslemiyorlar.'],
      [N, 'Cevdet seni görünce durup başını yana yatırıyor ve alçak sesle, yalnızca sana “Hoş geldin” diyor.'],
      [N, 'Kafesin altındaki yem kabı boş. Barış gecesi bu kabın içine bir tespih gömülmüş, sonra bir kuşun yuvasına taşınmıştı; şimdi içinde yalnızca birkaç kabuk ve bir tüy var.'],
      [N, 'Oyma sandalye ay ışığında duruyor; babasının sandalyesi, Kara Cemil’in. Ferit onu ya kırk bir yıl saklamış, ya da bulup aldırmış, cilalatmış.'],
      [N, 'Masanın üstünde beyaz örtü, iki sürahi ve bir hokka mürekkep var. Lacivert mendil yok, tespihin yeri boş; yarın dolacak.'],
      [N, 'Nejat fenerin ışığını masada gezdiriyor ve masanın yerinden bir karış kaydırıldığını görüyorsun. Eskiden avizenin tam altındaydı, şimdi biraz pencereye doğru; Ferit’in sandalyesi ise kapıya dönük.'],
      ['nejat', 'Kapıya dönük. Kadir Bey sırtını kapıya vermez, biliyorsun. Ferit bunu bilerek yaptı. Kadir Bey’in sandalyesini kapıya sırtı dönük koydu.'],
      [N, 'Sahnenin kenarındaki pikabın kapağı kapalı, Mualla Hanım’ın plağı hâlâ içinde. Ferit’in adamları ona da dokunmamış; belki yarın çalacak, belki Ferit onu da babasına ayırdı.'],
      [N, 'Ezana beş saat var; kafeste aç bir kuş, masanın başında bir babanın sandalyesi ve bir karış kaymış bir masa. Ne yapacaksın?']],
      ipucu: 'Bir salon bir gece önceden hazırlanır. Aç bir kuşa yem vermek, bir sandalyenin altına bakmak ya da bir masayı eski yerine çekmek: her biri ezanda başka bir şeyi senin tarafına geçirir.',
      choices: [
        { t: 'Kafesi aç, Cevdet’e avucundan yem ver; alnını avucuna dayamasını bekle', to: 'j8r', set: 'cevdet_dost', guven: { leyla: +1 }, toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Oyma sandalyenin önüne diz çök, altına bak', to: 'j8r', set: 'sandalye_bakti', guven: { kadir: +1 } },
        { t: 'Nejat’la masayı tut, bir karış geri, avizenin tam altına çek', to: 'j8r', set: 'masayi_duzeltti', guven: { sahin: +1 } }] },

    j8r: { set: 'gazino', mood: 'gece', on: ['nejat'], lines: [
      [N, 'Kafesi açıyorsun ve Cevdet önce avucundaki yeme, leblebiye, bir parça ekmeğe bakıyor; sonra eğilip hızlı ve açgözlülükle yiyor. Sonra duruyor, başını eğip alnını uzun uzun avucuna dayıyor; Mualla Hanım’a yaptığı gibi.', 'cevdet_dost'],
      ['nejat', 'Yarın sahne ışıkları yanmadan önce ona bir kere daha ver. Halam öyle yapardı. Uğur.', 'cevdet_dost'],
      [N, 'Sandalyenin altına bakıyorsun: oyma ayaklar, maun oturak ve oturağın altına raptiyeyle tutturulmuş bir zarf. İçinde bir fotoğraf var; sahnede, kulaklarında küpelerle genç bir Mualla, arkasında silik bir yazı: “Cemil’e. Bir gece için.”', 'sandalye_bakti'],
      [N, 'Ferit’in babasının sandığındaki tek fotoğraf bu. Ferit onu sandalyenin altına koymuş; babası yarın masada onu görsün diye, ya da bir başkası görmesin diye. Zarfı yerinde bırakıyorsun.', 'sandalye_bakti'],
      [N, 'Masanın bir ucunu sen, öbür ucunu Nejat tutuyor; bir, iki, ve masa bir karış kayıp avizenin tam altına oturuyor. Sonra Kadir Baba’nın sandalyesini yüzü kapıya bakacak şekilde çeviriyorsun.', 'masayi_duzeltti'],
      ['nejat', 'Sabah dörtte gelip bakarlar. Düzeltirler. Belki düzeltmezler. Belki fark etmezler. Bir karış. Kim fark eder?', 'masayi_duzeltti'],
      [N, 'Fark eden biri olacak; bir karışı kırk bir yıldır ölçen biri.', 'masayi_duzeltti'],
      [N, 'Gazinodan çıkmıyorsun; bir sandalyenin üstüne oturup bekliyorsun. Nejat mutfakta tezgâhın üstünde uyuyor; saat dört oluyor ve kapı açılıyor.']],
      next: 'j9' },

    // ---------- Salon, sabaha karşı: bölüm sonu ----------
    j9: { set: 'gazino', mood: 'gece', on: ['ferit'], son: true, lines: [
      [N, 'Uykuyla uyanıklık arasında bir yerde Cevdet’in alçak, kendi kendine söylediği sesi duyuyorsun: Mavi Körfez’in ilk notası. Sonra sessizlik, sonra dış kapıda bir anahtar.'],
      [N, 'Önce Ferit’in adamları girip ışıkları, avizenin bütün ampullerini yakıyor. Sandalyeleri indirip masaları çeviriyorlar, sonra seni görüp duruyorlar.'],
      [N, 'Sonra krem rengi takımıyla Ferit giriyor; yüzü dinlenmiş ve tıraşlı, bir düğüne gelir gibi. Seni bir sandalyede otururken görünce gülümsüyor.'],
      ['ferit', 'Erken kalkan bir misafir. Ya da hiç yatmamış. Kadir Bey sizi iyi yetiştirmiş. Babam derdi ki, bir masaya en önce gelen, o masada en son kalkan olur.'],
      [N, 'Ferit masaya yürüyor; masa avizenin tam altında, bir karış. Ferit bunu fark ediyor, başını eğip önce masanın ayağına, sonra sana bakıyor; bir şey demeden masayı yerinde bırakıyor.', 'masayi_duzeltti'],
      [N, 'Adamları masaya sürahileri ve mürekkep hokkasını koyuyor, beyaz örtüyü bir kere, iki kere düzeltiyor. Ferit her birine sessiz bir orkestra şefi gibi başıyla işaret ediyor.'],
      [N, 'Ferit oyma sandalyeye yürüyor ama oturmuyor; elini arkasına koyuyor. Sonra ceketinin iç cebinden bir kâğıt çıkarıp sandalyenin önüne, masanın üstüne yüzü yukarı bırakıyor.'],
      [N, 'Maça kızı; kırk bir yıllık, köşesi çentikli. Vapurda onun avucuna bıraktığın kâğıt; ezanda masanın üstünde senin ağzından konuşacağına söz verdiğin kâğıt.', 'karti_verdi'],
      [N, 'Eski, yıpranmış bir kupa ikilisi bu; yirmi yıl önce Şahin Reis’in Kadir Baba’nın yüzüne fırlattığı kâğıdın eşi, aynı desteden. Ferit babasının destesini hiç atmamış.', '!karti_verdi'],
      [N, 'Ferit’e vapurda dört gün düşüneyim demiştin ve dört gün doldu. Ferit sana bakıyor; cevabını bu kâğıdın üstünde bekliyor.', 'ferit_blof'],
      ['ferit', 'Ezanda bu masada üç kişi olacak. Bir hırsız. Bir hilekâr. Bir de ev sahibi. Hangisinin kim olduğunu siz söyleyeceksiniz. Ben dinleyeceğim. Babam da dinleyecek.'],
      [N, 'Ferit oyma sandalyeye oturuyor; sırtı kapıya değil, yüzü kapıya dönük. Bacak bacak üstüne atıp yavaş, sabırlı parmaklarla bir kâğıt kayık katlamaya başlıyor.'],
      [N, 'Pencereden henüz karanlık olan deniz görünüyor. Ama ufukta, adaların tarafında küçük bir ışık var; bir motorun feneri, yavaş ve inatçı, kırk bir yıllık bir yolu geri gelir gibi yaklaşıyor.', 'masaya_davet'],
      [N, 'Ezana bir saat var ve kapıda ayak sesleri duyuluyor: önce Kadir Baba’nın ağır, tanıdık adımları, arkasında Şahin Reis’inkiler, sonra topuk sesleri, Leyla. Masa kuruluyor; son kez.']],
      gelecek: 'Final bölümünde: Tespih Masada. Barış masası son kez kuruluyor; bir hırsız, bir hilekâr ve bir ev sahibi. Tespih masada. Kim aldı, kim yaktı, kim sattı? Elinde ne varsa onunla konuşacaksın. Ve ezanın son sesi bittiğinde, kimin yanında duracağını seçeceksin.' }
  }
};
