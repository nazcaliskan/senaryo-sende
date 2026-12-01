import { N } from '../_ortak.js';

// Barış Masası · Bölüm 9: "Kâtip"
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
    j1: { set: 'sokak', bolum: 'Bölüm 9 · Kâtip', mood: 'safak', on: ['nejat'], lines: [
      [N, 'Bir kâtip kırk yıl boyunca başkalarının hesabını tutar. Bugün biri onun hesabını tutacak. Ve hesabın sonunda, tespihi kimin kestiğini kendi ağzından duyacaksın.'],
      [N, 'Ama önce bir kapı var. Ve o kapıya dün gece, kırk yıldır ilk kez, yabancı bir kilit takıldı.'],
      [N, 'Altıncı gün. Ezana bir gün kaldı. Semt erken uyanmış; bütün kapılar aralık, bütün pencereler aralık, herkes yarını bekliyor ama kimse yüksek sesle söylemiyor.'],
      [N, 'Sabah sekiz. Yakamoz Gazinosu’nun ön kapısında yeni, parlak, pirinç bir asma kilit. Kapının iki kanadına zincirle bağlanmış. Zincirin halkalarında daha yağ kokusu var.'],
      [N, 'Kilidin üstünde küçük, beyaz bir kart: “Mavi Körfez Gayrimenkul. İzinsiz girilmez.” Kartın köşesi katlanmış; bir kayığın burnu gibi.'],
      [N, 'Nejat kapının önünde, ters çevrilmiş bir kasanın üstünde oturuyor. Önlüğü dizlerinde. Gece burada sabahlamış; yanında bir termos ve yarısı yenmiş bir simit.'],
      ['nejat', 'Kırk yıl bu kapıyı ben açtım, ben kapattım. Dün akşam bir adam geldi, kilidi taktı, anahtarı cebine koydu. Bana bir şey sormadı. Bana kimse bir şey sormaz zaten.'],
      [N, 'Nejat Ferit’in yazıhanesine gidip terlemişti. Gözü kulağı olmuştu. Bu sabah kendi gazinosunun kapısında, gözü kulağı olduğu adamın kilidine bakıyor.', 'nejat_casus'],
      [N, 'Kadir Baba’nın iki adamı kapının iki yanında. Şahin Reis’in iki adamı da. Dört adam bir kilide bakıyor. Hiçbiri kırmıyor; kırmak için birinin “kır” demesi lazım.'],
      [N, 'Belinin arkasında hâlâ tabanca. Üç gündür orada. Ağırlığı artık bedeninin bir parçası gibi; ama her adımda hatırlatıyor.', 'silahli'],
      [N, 'Yokuşun başından saat dokuz için bir çan sesi gelmiyor ama sen biliyorsun: Saniye Hanım dokuzda vestiyerini açacak. Kapı kilitli. Nasıl açacak?'],
      ['nejat', 'Arka kapı var. Arka kapının kilidi eski. Anahtarı Saniye’de. Bir de bende. Adam arka kapıyı unuttu. Kırk yıldır herkes arka kapıyı unutur.'],
      [N, 'Fırının çırağı bir tepsi simitle yokuştan çıkıyor. Kilidi görünce duruyor, tepsiyi omzunda dengeliyor, bakıyor. Sonra bir simit alıp Nejat’ın kucağına bırakıyor. Bir şey demeden yürüyor.'],
      [N, 'Kilit önünde. Dört adam bekliyor. Nejat bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir kapıyı kırmak, arkadan dolaşmak ya da kilidi takanla konuşmak: her biri bu semtte bir şey ilan eder. Ferit’e bugün ne söylemek istediğine göre seç.',
      choices: [
        { t: 'Kadir Baba’nın adamına başınla işaret et: “Kır.”', to: 'j1r', set: 'kilidi_kirdi', guven: { kadir: +1, sahin: -1 } },
        { t: 'Nejat’ın elinden anahtarı al: “Arka kapı. Kırk yıldır olduğu gibi.”', to: 'j1r', set: 'arka_kapi', guven: { leyla: +1 } },
        { t: 'Yokuşun başında bekleyen Ferit’in adamına yürü: “Anahtarı ver. Masa senin patronunun da masası.”', to: 'j1r', set: 'ferit_adami', guven: { sahin: +1 } }] },

    j1r: { set: 'sokak', mood: 'safak', on: ['nejat'], lines: [
      [N, 'Adam bir levye getiriyor. Bir kere. Zincirin bir halkası açılıyor. Kilit kapının önüne düşüyor, taşların üstünde iki kere sekiyor. Şahin Reis’in adamlarından biri onu ayağıyla kenara itiyor.', 'kilidi_kirdi'],
      [N, 'Semtin bütün perdeleri aynı anda aralanıyor. Kadir Baba’nın sağ kolu bir kilit kırdı. Bu haber öğleye kadar Beyaz Körfez’e varacak.', 'kilidi_kirdi'],
      [N, 'Arka sokaktan dolaşıyorsun. Arka kapının kilidi eski, paslı, kırk yıllık. Anahtar iki kere dönüyor, üçüncüde açılıyor. Koridor karanlık. Mahzenin kapısı, şalter kutusu, vestiyerin arkası.', 'arka_kapi'],
      [N, 'Nejat arkandan giriyor. Koridorun ışığını yakıyor. Ampul bir titriyor, sonra yanıyor. “Benim gazinom” diyor fısıltıyla. Kendini dinler gibi.', 'arka_kapi'],
      [N, 'Ferit’in adamı genç, iri, takım elbiseli. Seni görünce ellerini cebinden çıkarıyor. Kızgın değil; şaşkın. Kimse ona bir şey istememiş; hep o istemiş.', 'ferit_adami'],
      [N, 'Bir süre sana bakıyor. Sonra telefonunu çıkarıp birini arıyor. Kısa konuşuyor. Kapatıyor. Anahtarı sana veriyor. “Ferit Bey dedi ki, ev sahibi misafirine kapıyı açar.”', 'ferit_adami'],
      [N, 'Koridorda bir koku: yeni cila. Ferit’in adamları gece bir şeyleri cilalamış. Tırabzanlar parlıyor, vestiyerin tezgâhı parlıyor. Kırk bir yıllık tahtanın üstünde bir gecelik bir parlaklık.'],
      [N, 'Salona giriyorsun. Masalar ters, sandalyeler üst üste. Ortadaki masa kurulu. Ama masanın başına yeni bir sandalye eklenmiş: oyma, eski, maun. Bir babanın sandalyesi.'],
      [N, 'Saat dokuza iki var. Vestiyerin ışığı yanıyor.']],
      next: 'j2' },

    // ---------- Vestiyer, dokuz ----------
    j2: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saniye Hanım tezgâhın arkasında. Gri hırka, gözlük ipinden sallanıyor, önünde kareli defter. Saat tam dokuz. Kırk bir yılın dokuzu.', '!saniye_kaldi'],
      [N, 'Saniye Hanım adada kaldı. Dün gece motor onu geri götürdü. Vestiyerin ışığını Nejat yakmış. Tezgâhın arkasında kimse yok. Ama defter açık, kalem yanında.', 'saniye_kaldi'],
      [N, 'Tezgâhın üstünde bir pusula. Saniye Hanım’ın dik, kırk bir yıllık el yazısı: “Defter senin evladım. Bir kere de başkası yazsın. S.”', 'saniye_kaldi'],
      [N, 'Saniye Hanım masanın önünde duracağını söylemişti. Bu sabah defterinin en son sayfasına tek bir satır yazmış: “Ezan. Masanın önü.”', 'saniye_tanik'],
      [N, 'Saniye Hanım tezgâhın altındaki eski telefonun ahizesini kaldırmış. Numarayı çeviriyor. Parmakları titremiyor. Kırk bir yıldır bu numarayı ezbere biliyor.', 'saniye_tuzak'],
      ['saniye', 'Ferit. Benim. Kürkün astarında bir şey buldum. Hüsnü’nün mektupları. Bir de bir tapu. Gel al. Kimseye göstermedim. Vestiyerde. On bir numarada.', 'saniye_tuzak'],
      [N, 'Ahizeyi kapatıyor. Sana bakıyor. “Gelecek” diyor. “Bu akşam. Masadan önce. Benim sesimden anlamadı. Anlamak istemedi.”', 'saniye_tuzak'],
      [N, 'On bir numarada lacivert mendil. Saniye Hanım gece Ferit’in adamları gelmeden önce onu çıkarıp yakasının içine saklamış; sabah yerine asmış. Emanet yerinde.', 'tespih_vestiyerde'],
      [N, 'Vestiyerin kapısı açılıyor. Beyaz bıyıklı, yaşlı bir adam. Kaptan. Elinde bir çay bardağı yok bu sefer; koltuğunun altında kalın, deri kaplı bir defter.'],
      [N, 'Kaptan tezgâhın önünde durup Saniye’ye başıyla selam veriyor. Kırk yıllık bir selam. Saniye Hanım da veriyor. İkisi birbirini tanıyor; bu semtte herkes birbirini tanır, kimse kimseyi bilmez.', '!saniye_kaldi'],
      ['saniye', 'Kaptan Rıza. Ağabeyimin de kaptanıydı. Kırk yıl önce. Sonra Ferit’in. Gemiler değişir. Kaptanlar değişmez.', '!saniye_kaldi'],
      [N, 'Kaptanın elleri kalın, yaşlı, bileklerinde eski bir dövme; bir çapa, mavisi solmuş. Kırk yıl denizde dümen tutmuş eller. Defteri bir bebeği tutar gibi tutuyor.'],
      [N, 'Kaptan defteri tezgâha bırakmıyor. Koltuğunun altında tutuyor. Bir şey bekliyor. Bir soru. Ya da bir söz.'],
      [N, 'Saniye Hanım’ın defteri tezgâhta. Kaptanın defteri koltuğunun altında. İki defter, iki tanık. Ne isteyeceksin?']],
      ipucu: 'İki defter var ve ikisi de bir şeyi hatırlıyor. Hangisini istediğin, masada hangi saatin konuşacağını belirler: gece yarısını yirmi geçe mi, sabah beşi otuz beş geçe mi?',
      choices: [
        { t: '“Barış gecesinin sayfasını istiyorum. On dört numarayı.”', to: 'j2r', set: 'defter_istedi', delil: 'vestiyer_defteri', guven: { sahin: +1 }, if: '!delil_vestiyer_defteri' },
        { t: '“Kaptan. Barış sabahının sayfası. Asıl defterden.”', to: 'j2r', set: 'kaptan_bekledi', delil: 'seyir_defteri', guven: { kadir: +1 }, if: '!delil_seyir_defteri' },
        { t: 'Bir tabure çek, otur: “Yirmi yıl önceki gecenin sayfasını okuyun bana.”', to: 'j2r', set: 'saniye_hesap', guven: { leyla: +1 } },
        { t: 'Kaptanın önüne bir çay koy: “Bir şey istemiyorum Kaptan. Masaya gelin yeter.”', to: 'j2r', set: 'kaptan_davet', guven: { sahin: +1, kadir: +1 } }] },

    j2r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Defter açılıyor. Barış gecesinin sayfası. “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı. 00.25: geri astı. Yakasını içe kıvırmış.” Sayfa defterden cetvelle, dikkatle ayrılıyor; sana veriliyor.', 'defter_istedi'],
      [N, 'Kaptan bir süre sana bakıyor. Sonra deri defteri açıp bir sayfayı gösteriyor. Mürekkep, kaptanın eğik harfleri: “05.35. Eski Ambar İskelesi. Armatör emriyle. 05.48. Ayrılış. İki personel karaya çıktı, döndü.”', 'kaptan_bekledi'],
      [N, 'Kaptan sayfayı defterden yırtmıyor. Bütün defteri sana uzatıyor. “Tadilattaymış” diyor. “Tadilat bitti.” Sonra çay bardağını alıp kapıdan çıkıyor; yavaş, bir vapurun iskeleden ayrılışı gibi.', 'kaptan_bekledi'],
      [N, 'Defterin sayfaları geriye doğru çevriliyor. Yirmi yıl önce. Bir gece. Kurşun kalem, daha genç bir el. “Şahin Bey geldi. Paltosunu vermedi. Kadir Bey masada. Bir kâğıt uçtu. Masa devrildi. Kimse ceketini almadan çıktı.”', 'saniye_hesap'],
      [N, 'Altında bir satır daha. Daha küçük harfler. “Sabaha karşı Hüsnü Bey geldi. İki paltoyu birlikte aldı. İkisini de kendi kolunda götürdü.”', 'saniye_hesap'],
      [N, 'Hüsnü Reis iki düşmanın paltosunu kendi kolunda taşımış. Yirmi yıl önce. Kimse bilmiyor. Defter biliyor.', 'saniye_hesap'],
      [N, 'Kaptan çayı alıyor. İçiyor. Sıcak; yüzünü buruşturuyor, yine içiyor. Bitirince bardağı tezgâha bırakıp başını sallıyor. “Ezanda” diyor. “Gemimi iskeleye ben yanaştırırım. Bu sefer emirsiz.”', 'kaptan_davet'],
      [N, 'Saniye Hanım defterini kapatıp tezgâhın kenarını eliyle siliyor. Cila. Parmağının ucuna bakıyor. “Kırk bir yıl bu tezgâhı ben sildim” diyor. “Bir gecede biri cilalamış. Tezgâh bunu istemezdi.”', '!saniye_kaldi'],
      [N, 'Merdivenin başından bir öksürük. Kuru, kâtip öksürüğü. Tahsin. Şahin Reis’in adamları onu sabaha karşı vapurdan almış, üst kata çıkarmış. Seni çağırıyor.']],
      next: 'j3' },

    // ---------- Üst kat: Tahsin ----------
    j3: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Üst kat. Yeşil çuha. Lamba. Duvarda fotoğraf. Tahsin masanın başında, siyah meşin defteri önünde açık. Ama yazmıyor. Kalem elinde, havada.'],
      [N, 'Gözlüğü yok. Masanın üstünde, katlanmış. Gözleri kırmızı, gözaltları mor. Bu gece hiç uyumamış; belki bu hafta hiç.'],
      [N, 'Yeleğinin zincirinde puro makası yok. Ağabeyinde. Zincirin ucu boş, sallanıyor.', 'makas_acik'],
      [N, 'Yeleğinin zincirinde gümüş puro makası sallanıyor. Bal rengi bir lif hâlâ bıçakların arasında mı? Bu mesafeden göremiyorsun.', '!makas_acik'],
      [N, 'Tahsin’le iki gün önce bu odada çay içmiştin. Bu sabah önünde yine bir çay var; o koydurmuş. İki bardak. Biri senin.', 'tahsin_dost'],
      [N, 'Tahsin’den sureti istemiştin. Yedi gün dolmadan. Tahsin şimdi sana bakıyor ve yedi rakamının altındaki çizgiyi parmağıyla gösteriyor. “Geç kaldım” diyor.', 'tahsin_suret'],
      [N, 'Tahsin’i bir kâğıt kayığı ezerek tehdit etmiştin. Tahsin o kayığı defterinin arasında saklamış. Ezik, düzleştirilmiş. Sana gösteriyor.', 'tahsin_tehdit'],
      ['tahsin', 'Vapura ben gittim. Kimse götürmedi. Ferit Rüstem’i bıraktı ama bırakmadı; hastanede bir adamı var. Kapının önünde. Dedi ki, suretlerini getir, yeğenin rahat uyusun.'],
      ['tahsin', 'Kasadan çıkanların suretini götürdüm. Asıllarını Saniye’ye vermiştim. Ferit bilmiyordu. Şimdi biliyor. Saniye’ye bir şey olursa...'],
      [N, 'Tahsin cümleyi bitirmiyor. Kalemi defterin üstüne bırakıyor. Sonra sana doğru eğiliyor; bir kâtibin değil, bir kardeşin, bir amcanın, bir yorgun adamın sesiyle konuşuyor.'],
      ['tahsin', 'Şimdi sana bir hesap vereyim. Kırk yıldır ilk kez. Kendi hesabımı.'],
      ['tahsin', 'Işıklar söndüğünde tespihin ipini ben kestim. Bu makasla. On bir saniye. İki öksürük. Lavabo koridorunda Rüstem’e verdim. Rüstem yem kabına gömdü. Taneyi senin cebine o koydu. Ben ona söyledim.'],
      ['tahsin', 'Ambarı ikimiz sattık. İki ailenin imzasını ben taklit ettim. Şahin’in S harfini kırk yıldır yazarım; ağabeyimin yerine. Kadir’in K harfini bir gecede öğrendim. Noktayı bilmiyordum.'],
      [N, 'Tahsin bunları söylerken sesini hiç yükseltmiyor. Bir envanter okur gibi. Sandalye, kadeh, ampul. Tespih, makas, imza. Her cümlenin sonunda kısa bir durak; bir rakamın altına çizgi çeker gibi.'],
      ['tahsin', 'Neden diye sorma. Biliyorsun. Hep arkadaydım. Babam ağabeyimi ön masaya oturttu. Ben garsonların yanında. Hesap tutan arkada durur. Bir kere de önde durmak istedim. Ferit bana ön masayı gösterdi. Ben de oturdum.'],
      [N, 'Duvardaki fotoğrafa bakıyorsun. Garsonların arasındaki on yaşında çocuk. Elinde tepsi, gözü ön masada, babasında, ağabeyinde, tespihte. Kırk bir yıl sonra o tespihin ipini kesecek el, o tepsiyi tutan el.'],
      [N, 'Tahsin gözlüğünü alıp takıyor. Yeniden kâtip oluyor. Ama elleri titriyor; kırk yılda ilk kez, bir rakamı yazamayacak kadar.'],
      ['tahsin', 'Elimde ne var, al. Ezanda masaya koy. Ya da koyma. Bir kâtip kendi hesabını kapatamaz. Başkası kapatır.']],
      ipucu: 'Bir kâtibin itirafı bir kapı açar; ama sen o kapıdan ne alırsan, masada o konuşur. Bir makas, bir poliçe, bir söz ya da bir af: her biri Tahsin’i ezanda başka bir yere oturtur.',
      choices: [
        { t: '“Makası istiyorum Tahsin Bey. İçindeki lifle birlikte.”', to: 'j3r', set: 'makas_istedi', delil: 'puro_makasi', guven: { sahin: +1 }, if: '!delil_puro_makasi' },
        { t: '“Ferit’in size imzalatmak istediği poliçenin suretini verin.”', to: 'j3r', set: 'tahsin_police', delil: 'sigorta_policesi', guven: { kadir: +1 }, if: '!delil_sigorta_policesi' },
        { t: '“Bunu ezanda kendiniz söyleyeceksiniz. Ben değil. Siz.”', to: 'j3r', set: 'tahsin_itirafci', guven: { sahin: +1 } },
        { t: 'Çay bardağını ona doğru it: “Önce bunu için. Sonra ağabeyinize gidin.”', to: 'j3r', set: 'tahsin_affet', guven: { leyla: +1 } }] },

    j3r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin makası zincirinden çözüyor. Uzun sürüyor; parmakları kilidi bulamıyor. Sonunda çözüp çuhanın üstüne bırakıyor. Bıçakların arasında, lambanın ışığında, ince bal rengi bir lif.', 'makas_istedi'],
      ['tahsin', 'Silmedim. Silemedim. Bir kâtip izini siler. Ben bu izi bir hafta yeleğimde taşıdım. Belki biri görsün diye.', 'makas_istedi'],
      [N, 'Tahsin meşin defterinin kapağının iç cebinden katlanmış bir kâğıt çıkarıyor. Poliçenin sureti. İmza hanesinde onun adı yazılı, imzası yok. Boş bir çizgi.', 'tahsin_police'],
      ['tahsin', 'İmzalamadım. Ferit üç kere istedi. Üçünde de kalemim kâğıtta durdu. Kâtipler bazen yazmayarak konuşur.', 'tahsin_police'],
      [N, 'Tahsin bir süre sana bakıyor. Sonra başını sallıyor. “Kendim” diyor. “Kırk yıl başkalarının sözünü yazdım. Bir kere kendi sözümü söyleyeyim. Ezanda. Ağabeyimin yüzüne.”', 'tahsin_itirafci'],
      [N, 'Tahsin çayı alıyor. İki eliyle. Bir yudum. Bir yudum daha. Sonra bardağı bırakıp gözlüğünü çıkarıyor ve ağlıyor. Sessizce, omuzları sarsılmadan; yalnızca gözlerinden. Nejat gibi.', 'tahsin_affet'],
      ['tahsin', 'Ağabeyim beni affetmez. Ama bir çay. Bir çay iyi. Kırk yıldır bana kimse çay koymadı demiştim. İki kere oldu bu hafta.', 'tahsin_affet'],
      [N, 'Kapının arkasında bir gölge. Şahin Reis’in adamı. Her şeyi duydu mu? Bilmiyorsun. Ama merdivenden aşağı iniyor; reisine bir şey taşıyacak bir adamın adımlarıyla.']],
      next: 'j3b' },

    // ---------- Üst kat: iki kardeş ----------
    j3b: { set: 'gazino_ust', on: ['sahin', 'tahsin'], lines: [
      [N, 'Merdivende ağır adımlar. Kapı açılıyor. Şahin Reis. Paltosu sırtında, şapkası elinde. Adamı ona her şeyi anlatmış; yüzünden belli. Ya da her şeyin yarısını; yarısı bazen bütününden ağırdır.'],
      [N, 'Şahin Reis kapının eşiğinde bir an duruyor. Odaya bakıyor: yeşil çuha, iskambil destesi, duvardaki fotoğraf. Yirmi yıl önce bu odaya hiç çıkmamıştı. Babası çıkmıştı; kırk bir yıl önce.'],
      [N, 'Tahsin ayağa kalkıyor. Kırk yıldır ağabeyi bir odaya girince ayağa kalkar. Bugün de kalkıyor. Ama gözlüğünü takmıyor; ağabeyini bulanık görüyor.'],
      [N, 'Şahin Reis kardeşine bakıyor. Uzun. Sonra duvardaki fotoğrafa. Ön masada babası, garsonların arasında on yaşında bir çocuk. Şahin Reis o çocuğa ilk kez bakıyor gibi.'],
      ['sahin', 'Babam seni arka masaya oturttu. Biliyorum. Ben de oturmana izin verdim. Kırk yıl. Hesabı sen tuttun, masada ben oturdum. Bunu bir kere de olsa söylemem gerekirdi.'],
      ['tahsin', 'Ağabey. Ben tespihi kestim. Babamın tespihini. Leyla’nın düğümlerini. Kendi elimle.'],
      [N, 'Şahin Reis bir şey demiyor. Elini paltosunun iç cebine sokuyor. Bir şey çıkaracak gibi. Çıkarmıyor. Eli orada, kalbinin üstünde, duruyor.'],
      [N, 'Tespih Şahin Reis’in göğsünde. Altı gündür. Eli şimdi o tespihin üstünde. Babasının tespihi, kardeşinin kestiği.', 'tespih_sahinde'],
      [N, 'Şahin Reis’in eli zincirdeki makası arıyor; makas zaten kendi cebinde. Barış gecesinden beri. Kardeşinin makası ağabeyinin cebinde.', 'makas_acik'],
      ['sahin', 'Ezanda bunu masada söyleyecek misin? Herkesin önünde? Kadir’in önünde? O beyaz takımlının önünde?'],
      [N, 'Tahsin cevap vermiyor. Sana bakıyor. Şahin Reis de sana bakıyor. İki kardeş, kırk yıl sonra, bir yabancıdan, karşı tarafın sağ kolundan, bir cümle bekliyor.']],
      ipucu: 'İki kardeşin arasına girmek bir köprü kurar ya da bir duvar. Ağabeyin cezası, kardeşin sözü ya da ikisinin susması: hangisini önerdiğin, ezanda bu iki adamın yan yana mı karşı karşıya mı oturacağını belirler.',
      choices: [
        { t: '“Söyleyecek Reis. Ama sizin yanınızda oturarak. Arka masada değil.”', to: 'j3c', set: 'kardes_yan_yana', guven: { sahin: +1 } },
        { t: '“Bu sizin aranızda Reis. Masada ben söylerim. O susar.”', to: 'j3c', set: 'kardes_sus', guven: { kadir: +1 } },
        { t: 'Odadan çık, kapıyı arkandan kapat; ikisini yalnız bırak', to: 'j3c', set: 'kardes_yalniz', guven: { leyla: +1 } }] },

    j3c: { set: 'gazino_ust', on: ['sahin', 'tahsin'], lines: [
      [N, 'Şahin Reis bir süre kardeşine bakıyor. Sonra bir sandalye çekip Tahsin’in yanına oturuyor. Karşısına değil; yanına. “Yanımda” diyor. “Kırk yıl sonra. Bir kere de yanımda.”', 'kardes_yan_yana'],
      [N, 'Tahsin bir şey diyemiyor. Gözlüğünü alıp takıyor, sonra yeniden çıkarıyor. Elleri ne yapacağını bilmiyor.', 'kardes_yan_yana'],
      [N, 'Şahin Reis başını sallıyor. “Sen söyle” diyor. “Kardeşimin ağzından duymaya dayanamam. Bir yabancıdan duymak daha kolay.” Tahsin başını eğiyor; bir rahatlama mı, bir yenilgi mi.', 'kardes_sus'],
      [N, 'Kapıyı kapatıyorsun. Merdivenin başında bekliyorsun. İçeriden önce hiç ses gelmiyor. Sonra Şahin Reis’in alçak sesi. Sonra Tahsin’in. Sonra uzun bir sessizlik. Sonra bir sandalyenin sürüklenme sesi; biri ötekine yaklaşıyor.', 'kardes_yalniz'],
      [N, 'Kapı açıldığında Şahin Reis çıkıyor. Yüzü aynı; taş. Ama gözlerinin kenarı kırmızı. Yanından geçerken omzuna bir kere dokunuyor. Hiçbir şey söylemeden merdivenden iniyor.', 'kardes_yalniz'],
      [N, 'Pencereden yokuş görünüyor. Yokuşun ortasında, bir kolu askıda, biri yürüyor. Rüstem. Hastaneden çıkmış. Gazinoya doğru değil; senin pencerene doğru bakıyor.']],
      next: 'j4' },

    // ---------- Yokuş: Rüstem'in son teklifi ----------
    j4: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Yokuşun ortası. Eski çeşmenin başı. Rüstem çeşmenin taşına oturmuş; kolu askıda, yüzünde sararmış morluklar. Ağzında nane şekeri. Seni görünce şekeri çatırdatıyor.'],
      [N, 'Rüstem’i Komiser’e götürmüştün. İfade vermişti. Ailesinde polise bir şey anlatan ilk adam. Bugün yüzünde bunun hem utancı hem gururu var.', 'rustem_ifade'],
      [N, 'Rüstem’e ezana kadar susmasını söylemiştin. Susmuş. Bu sabah yüzünde, ağzından taşmak üzere olan bir şeyin gerginliği.', 'rustem_koru'],
      [N, 'Kadir Baba hastanede onun alnına elini koymuştu. Sus kuzum, dinlen, demişti. Rüstem bu sabah o elin sıcaklığını hâlâ alnında taşıyor gibi.', 'rustem_af'],
      [N, 'Rüstem’in bileğinde dayısının altın kasalı saati yok. Askıdaki kolunun parmakları morarmış, şiş. Ama öbür elinde bir nane şekeri kâğıdı; katlayıp açıyor, katlayıp açıyor. Tahsin’in kayık katlaması gibi değil; bir çocuğun sabırsızlığıyla.'],
      ['rustem', 'Kuzum. Otur. Hastanenin kapısında bir adam bekliyordu. Ferit’in adamı. Ben arka merdivenden indim. Saklambaç. Biliyorsun.'],
      ['rustem', 'Sana bir şey söyleyeceğim. Son kez. Sonra ne dersen. Yarın ezanda masada biri hırsız olacak. Ya ben ya Tahsin ya sen. Bir de Ferit var. Ferit’i kimse tutamaz; parası var, avukatı var, vapuru var.'],
      ['rustem', 'Ama Nejat var. Nejat şalteri indirdi. Herkes biliyor. Nejat’ı veririz. Racon bir hırsız ister; Nejat olur. Nejat’a bir şey olmaz, dayım korur. Ferit’i dayım sonra sessizce halleder.'],
      [N, 'Rüstem bunu söylerken sana bakmıyor. Yokuşun aşağısına, iskeleye, yanmış ambara bakıyor. Bir planı anlatan biri gibi değil; bir çocukluk oyununun kurallarını yeniden yazan biri gibi.'],
      ['rustem', 'Sen ve ben. Yokuşu tutarız. Dayım yaşlandı. Şahin Reis yaşlandı. Sağ kol, sol kol. İki kol bir beden. Ne dersin?'],
      [N, 'Rüstem’le barış gecesi sokakta el sıkışmıştın. Bu teklifin ilk hâli. Rüstem şimdi aynı eli uzatıyor; alçılı olmayan elini.', 'rustem_teklif'],
      [N, 'Rüstem’in elini barış gecesi havada bırakmıştın. Rüstem bunu hatırlıyor. Elini bu sefer uzatmadan önce bir an tereddüt ediyor.', 'rustem_ret'],
      [N, 'Barış gecesi Rüstem’e “düşüneyim” demiştin. Rüstem şimdi gülümsüyor: “Altı gün düşündün kuzum. Yeter mi?”', 'rustem_oyun'],
      [N, 'Rüstem’in eli havada. Yokuşta bir kedi geçiyor. Gazinonun kapısında Nejat, kırık kilidin ya da açık arka kapının başında, simidinin son lokmasını yiyor. Ne diyeceksin?']],
      ipucu: 'Rüstem sana iki şeyi birden teklif ediyor: bir ortaklık ve bir yalan. Birini kabul edip öbürünü reddedemezsin; ama kabul ediyormuş gibi yapabilirsin. Masada bunun bir bedeli olur.',
      choices: [
        { t: 'Elini sık: “Tamam. Nejat. Yarın ezanda.”', to: 'j4r', set: 'rustem_teklif', guven: { kadir: -1 } },
        { t: '“Nejat şalteri bir plak için indirdi Rüstem. Hırsız değil. Hayır.”', to: 'j4r', set: 'rustem_ret2', guven: { kadir: +1, sahin: +1 } },
        { t: 'Elini sık ama gözlerine bak: “Yarın görürüz kuzum. Masada.”', to: 'j4r', set: 'rustem_oyun2', guven: { sahin: +1 } }] },

    j4r: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Elini sıkıyorsun. Rüstem’in eli sıcak, kuru. Bir an sıkıyor, sonra bırakıyor. “Kuzum” diyor. “Sağ kol, sol kol.” Gülümsemesi yüzünün morluğuyla birlikte kırılıyor.', 'rustem_teklif'],
      [N, 'Nejat kapıda simidinin son lokmasını yutuyor. Sana el sallıyor. Kırk yıldır kimseye zararı dokunmamış bir adam. Elini indirip arkanı dönüyorsun.', 'rustem_teklif'],
      [N, 'Rüstem’in eli bir süre daha havada kalıyor. Sonra parmaklarını kapatıp yumruk yapıyor; vurmak için değil, tutacak bir şey bulamamış bir elin yumruğu.', 'rustem_ret2'],
      [N, 'Rüstem elini indiriyor. Bir süre yere bakıyor. Sonra gülüyor; bu sefer içten, kısa. “Biliyordum” diyor. “Küçükken de kural değiştirmeme izin vermezdin.”', 'rustem_ret2'],
      ['rustem', 'O zaman yarın ezanda ben de bir şey söyleyeceğim. Ne olduğunu bilmiyorum. Ağzımdan ne çıkarsa.', 'rustem_ret2'],
      [N, 'Elini sıkıyorsun ama gözlerin onunkilerde. Rüstem bir an bakıyor. Anlamıyor; ya da anlıyor ve anlamamış gibi yapıyor. Bu yokuşta ikiniz de bu oyunu iyi bilirsiniz.', 'rustem_oyun2'],
      ['rustem', 'Masada. İyi. Masada her şey görünür. Bakalım hangimiz kuralları değiştireceğiz.', 'rustem_oyun2'],
      [N, 'Yokuşun aşağısından ağır, sabırlı adımlar. Fötr şapka, kulakta kalem, koltukta termos. Komiser Halit. Rüstem onu görünce askılı kolunu göğsüne bastırıp ayağa kalkıyor.']],
      next: 'j4b' },

    // ---------- Yokuş: Komiser ----------
    j4b: { set: 'sokak', on: ['halit', 'rustem'], lines: [
      [N, 'Komiser çeşmenin yanında duruyor. Termosunun kapağını açıp çeşmenin suyuyla yıkıyor, sonra içine çay dolduruyor. Rüstem’e uzatıyor. Rüstem alıyor; şaşkın.'],
      ['halit', 'İfaden dosyada evladım. İyi bir ifade. Tutuk ama doğru. Doğru ifadeler hep tutuk olur.', 'rustem_ifade'],
      ['halit', 'Sigorta şirketi yarın öğlen ödeme yapacakmış. Ambarın sahibine. Mavi Körfez’e. Bir ambar dolusu taşın parası. Ben durduramam. Bir savcı durdurur. Savcıya da bir dosya lazım.'],
      [N, 'Komiser’den itfaiye raporunun suretini almıştın. Rüzgâr vermişti. Rapor iç cebinde, poliçenin yanında; ya da poliçenin yerinde.', 'halit_rapor'],
      [N, 'Komiser’den yirmi yıl önceki tutanağı almıştın. Hüsnü Reis’in “çocuklarım” dediği tutanak. Komiser sana bakarken onu hatırlıyor.', 'halit_tutanak'],
      [N, 'Leyla lambayı Komiser’in masasına kendi elleriyle koymuştu. Komiser bugün onun adını anıyor: “O kız cesur. Babası bilmiyor ne kadar.”', 'lamba_polise'],
      [N, 'Yokuştan bir okul servisi geçiyor. Camlardan çocuklar bakıyor; askılı kollu bir adam, termoslu bir polis, ve sen. Biri el sallıyor. Komiser de el sallıyor; ciddi, resmi, şapkasına dokunarak.'],
      ['halit', 'Yarın ezanda bir masa kurulacakmış. Polis masaya oturmaz. Ama bir polis kapıda durabilir. Bir yıl sonra emekli olacak bir polis, bir kapıda.'],
      [N, 'Rüstem çayı içerken Komiser ona bakıyor. Bir babanın bakışı değil; bir dosyanın son sayfasına bakan birinin bakışı. Yirmi yıl önce bu çocuk yedi yaşındaydı ve bu semtte top oynuyordu.'],
      [N, 'Komiser kalemini kulağının arkasından alıyor. Defterini açıyor. Bekliyor. Bir çağrı mı, bir yasak mı, bir dosya mı?']],
      ipucu: 'Bir masaya polis çağırmak raconu bozar; çağırmamak bir suçu masada bırakır. Delilleri şimdi teslim etmek ise onları masadan alır. Hangisinin bedelini ödeyeceğini seç.',
      choices: [
        { t: '“Ezanda kapıda durun Komiserim. İçeri girmeyin. Ama kapıda durun.”', to: 'j4c', set: 'halit_davet', guven: { sahin: +1 } },
        { t: '“Bu masa iki ailenin masası Komiserim. Polis gelmesin. Sonra ben size gelirim.”', to: 'j4c', set: 'halit_yok', guven: { kadir: +1 } },
        { t: '“Elimdeki her şeyin bir suretini bu akşam karakola bırakacağım. Asılları masada.”', to: 'j4c', set: 'halit_deliller', guven: { leyla: +1 } }] },

    j4c: { set: 'sokak', on: ['halit'], lines: [
      [N, 'Komiser yazıyor: “Ezan. Kapı.” Defterini kapatıyor. “Kırk yıllık bir kapı” diyor. “Bir kere de polisin önünde açılsın.”', 'halit_davet'],
      [N, 'Komiser başını sallıyor. Defterini kapatıyor. “Racon” diyor. “Yirmi yıl önce de öyle dediler. Ben de kapının dışında bekledim. Sabah içeri girdiğimde bir masa devrilmişti.”', 'halit_yok'],
      [N, 'Komiser kalemi kulağının arkasına geri koyuyor. “Suret” diyor. “İyi. Asıllar masada, suretler bende. Masa devrilirse kâğıtlar ayakta kalır.”', 'halit_deliller'],
      [N, 'Çeşmenin musluğundan bir damla su düşüyor. Sonra bir tane daha. Bu çeşme yirmi yıldır akmıyor sanılırdı; Komiser’in kapağı yıkadığı su nereden geldiyse, şimdi damla damla devam ediyor.'],
      [N, 'Komiser yokuşu inerken arkasına dönmüyor. Rüstem elindeki termos kapağına bakıyor. Bitirmiş. Kapağı çeşmenin taşına bırakıyor; Komiser almaya dönecek mi, bilmiyor.'],
      [N, 'Akşamüstü. Hilmi yokuşun başında, arabanın yanında. “Baba bahçeye çağırıyor” diyor. “Gazinonun bahçesine. Şahin Reis de gelecek. Sofra kuruldu.”']],
      next: 'j5' },

    // ---------- Gazinonun bahçesi: iki reisin sofrası ----------
    j5: { set: 'gazino_bahce', mood: 'safak', on: ['kadir', 'sahin', 'leyla', 'nejat'], lines: [
      [N, 'Gazinonun arka bahçesi. Bir asma, altında uzun bir masa. Ferit binayı aldı ama bahçe başka bir tapuda; Nejat’ın annesinin. Nejat bunu sabah noterde öğrenmiş ve kırk yıldır ilk kez kendi bahçesinde sofra kurmuş.'],
      [N, 'Asmanın dallarına Nejat eski sahne ampullerinden birkaçını asmış; kabloları ağaçtan ağaca, yamalı. Yarısı yanıyor, yarısı yanmıyor. Gazinonun avizesi gibi. Kimse değiştirmeyi düşünmüyor.'],
      [N, 'Masada beyaz örtü değil, kareli bir muşamba. Sürahiler değil, testiler. Hokka yok; ekmek var. Lacivert mendil yok; bir tabak zeytin.'],
      [N, 'Kadir Baba bir başta. Şahin Reis öbür başta. Aralarında altı sandalye. Leyla Şahin Reis’in sağında. Senin sandalyen Kadir Baba’nın sağında. Nejat tabak taşıyor.'],
      [N, 'İki reis aynı sofrada yemek yiyor. Yirmi yıl sonra. Kimse bunun ne kadar büyük bir şey olduğunu söylemiyor. Herkes ekmeğini bölüyor.'],
      [N, 'Nejat ilk tabakları getiriyor. Ezme, cacık, peynir. Kimin önüne ne koyacağını bilemiyor; tabakları masanın ortasına bırakıyor. İki reis aynı tabaktan alıyor. Çatalları bir kere çarpışıyor. İkisi de geri çekiliyor.'],
      [N, 'Kadir Baba ekmeğin kenarını kopartıp Şahin Reis’e doğru uzatıyor. Şahin Reis bir an bakıyor, sonra alıyor. Kimse görmemiş gibi yapıyor. Herkes görüyor.'],
      [N, 'Kadir Baba’ya “haklıydın” demiştin yangın yerinde. Kadir Baba bu akşam sana ekmeğin ilk dilimini veriyor; sofranın başındaki adamın en yakınına verdiği dilim.', 'kadire_hak'],
      [N, 'Leyla Şahin Reis’e Saniye’yi bir gece önce anlatmıştı. Şahin Reis bu akşam sana bakarken başını bir kere eğiyor; kızına söylediğin için mi, ona söylemediğin için mi.', 'leyla_saniye'],
      [N, 'Leyla’nın paltosunun cebinde bir şey kabarık. Tapu. Dün adadan beri göğsünde taşıyor. Babasına henüz göstermedi.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde. Sofrada iki reis, ikisi de yirmi yıl bir binanın kime ait olduğu için konuşmamış. Kâğıt cebinde ağırlaşıyor.', 'tapu_alindi'],
      [N, 'Mualla Hanım’a Kadir Baba’nın cevizlerinden birini vermiştin. Kadir Baba bu akşam elinde tek ceviz çeviriyor; senin cebindeki öbürünü sormuyor. Ama bir şey biliyor gibi.', 'ceviz_verdi'],
      [N, 'Mualla Hanım’ı sakladığına söz vermiştin. Kadir Baba bu akşam sana adayı sormuyor. Sormaması bir soru.', 'mualla_sakla'],
      ['sahin', 'Adaya gittiniz. Kızım gitti. Ben bilet bıraktım. Biliyorum. Ne buldunuz?'],
      ['kadir', 'Bir şey bulduysan söyle {evlat}. Ya da söyleme. Bu sofrada ilk kez ikimiz aynı şeyi bekliyoruz.'],
      [N, 'Sofrada herkes sana bakıyor. Nejat elindeki tabağı havada tutuyor. Asma yaprakları rüzgârda kıpırdıyor. Ne söyleyeceksin?']],
      ipucu: 'Bir sırrı sofrada açmak onu herkese verir; saklamak ise onu bir kişiye borç bırakır. Elindeki kâğıdı göstermek ise sözü kâğıda bırakır. Bu sofra, ezandaki masanın provası.',
      choices: [
        { t: '“Mualla Hanım yaşıyor. Kumru Ada’da. Bir bahçede, gül suluyor.”', to: 'j5r', set: 'muallayi_soyledi', guven: { kadir: +1, sahin: +1 } },
        { t: '“Bir söz verdim. Ezandan önce söyleyemem. Bekleyin.”', to: 'j5r', set: 'mualla_sir', guven: { leyla: +1 } },
        { t: 'Tapuyu sofraya, zeytin tabağının yanına aç: “Ambarın asıl sahibi.”', to: 'j5r', set: 'tapuyu_gosterdi', guven: { sahin: +1 }, if: 'delil_asil_tapu' }] },

    j5r: { set: 'gazino_bahce', mood: 'safak', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kadir Baba’nın elindeki ceviz duruyor. Şahin Reis’in elindeki ekmek duruyor. Leyla babasına bakıyor; babası Kadir Baba’ya. Kadir Baba kimseye bakmıyor. Asmanın yapraklarına bakıyor.', 'muallayi_soyledi'],
      ['kadir', 'Gül suluyor. Gül. Mualla güllerden nefret ederdi. Dikenli derdi. Kırk bir yıl. İnsan neyi sevmeyi öğrenir.', 'muallayi_soyledi'],
      [N, 'Şahin Reis bir süre bir şey demiyor. Sonra testiden kadehine su dolduruyor. Kadir Baba’nın kadehine de. Kendi eliyle. Yirmi yıl sonra.', 'muallayi_soyledi'],
      [N, 'Kadir Baba başını sallıyor. “Söz” diyor. “Bu sofrada söz tutan bir sen eksiktin.” Şahin Reis’in yüzünde bir şey kıpırdıyor. Kızına bakıyor. Leyla başını eğiyor; biliyor ama söylemiyor.', 'mualla_sir'],
      [N, 'Tapuyu açıyorsun. Kırk bir yıllık kâğıt, kareli muşambanın üstünde. Şahin Reis gözlüğünü takıyor; Kadir Baba takmıyor, zaten biliyor. Sahip hanesinde tek bir isim.', 'tapuyu_gosterdi'],
      [N, 'Şahin Reis okuyor. Bir kere. Bir daha. Sonra gülmeye başlıyor. Önce sessiz, sonra yüksek sesle. Sonra gülmesi bir yerde ağlamaya dönüyor. Aynı anda. Mualla Hanım’ın dediği gibi.', 'tapuyu_gosterdi'],
      ['sahin', 'Yirmi yıl. Yirmi yıl bir bina için. Bizim değilmiş. Hiç bizim değilmiş. Babam biliyordu. Babam ikimize de söylemedi. Bilseydik kavga etmezdik. Kavga etmeseydik barışmazdık.', 'tapuyu_gosterdi'],
      [N, 'Bir ara Şahin Reis Kadir Baba’ya tuzu uzatıyor. Kadir Baba alıyor, kullanmıyor, geri veriyor. “Tuz yasak” diyor. “Doktor.” Şahin Reis gülümsüyor: “Bana da.” İkisi de bir an tuzluğa bakıyor; yaşlanmanın ortak bir düşmanı.'],
      [N, 'Sofra uzun sürüyor. Nejat zeytinyağlıları getiriyor, sonra helvayı. Kimse çok konuşmuyor. Ama kimse kalkmıyor da. Asmanın altında karanlık iniyor, Nejat bir fener asıyor.'],
      [N, 'Sonra Kadir Baba Şahin Reis’e bir şey diyor; duymuyorsun. Şahin Reis başını sallıyor. İkisi birden sana dönüyor.']],
      next: 'j6' },

    // ---------- Bahçe, gece: masa planı ----------
    j6: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Asmanın yaprakları arasından bir yıldız görünüyor. Yalnız bir yıldız; şehrin ışıkları ötekileri yutmuş. Kadir Baba ona bakıyor. Şahin Reis de. İkisi de bir şey demiyor.'],
      [N, 'Leyla Nejat’la mutfağa gitmiş. Sofrada iki reis ve sen. Fener asmanın altında sallanıyor. Gölgeler bir uzayıp bir kısalıyor.'],
      ['sahin', 'Yarın ezanda masa kurulacak. Ferit’in gazinosunda. Ferit masada. Babasının sandalyesi de. Tespih masada. Racon belli: ya hırsız ya sen.'],
      ['kadir', 'Bu masada sen konuşacaksın {evlat}. Ben değil. Şahin değil. Biz yirmi yıl konuşmadık; yarın da susacağız. Konuşan sen olacaksın.'],
      [N, 'Tespih Şahin Reis’in göğsünde. Altı gündür. Şahin Reis paltosunun iç cebine bir kere dokunuyor; orada mı diye.', 'tespih_sahinde'],
      [N, 'Tespih senin boynunda. Altı gündür. Kehribar artık tenin sıcaklığında; çıkarsan üşüyecekmiş gibi.', 'tespih_boynunda'],
      [N, 'Tespih vestiyerde, on bir numarada. Saniye Hanım’ın defterine yazılı. Altı gündür. Yarın sabah biri onu askıdan alıp masaya koyacak.', 'tespih_vestiyerde'],
      [N, 'Kadir Baba cevizi masanın üstünde yuvarlıyor; Şahin Reis’e doğru. Ceviz muşambanın karelerinde sekiyor, Şahin Reis’in tabağına çarpıp duruyor. Şahin Reis bakıyor. Almıyor. Geri de itmiyor.'],
      ['sahin', 'Yirmi yıl önce o masada Kadir’in arkasında kimse yoktu. Ben vardım, karşısında. Yarın o masada nerede oturacaksın? Bunu seç. Oturduğun yer, sözünün kime ait olduğunu söyler.'],
      [N, 'Kadir Baba cevizini masaya bırakıyor. İki reis seni bekliyor. Fener sallanıyor. Masada nerede oturacaksın?']],
      ipucu: 'On iki yıldır bir adamın arkasında durdun. Yarın bir masada oturacaksın. Nereye oturduğun, iki ailenin seni nasıl hatırlayacağını belirler: bir sağ kol, bir hakem ya da bir yol arkadaşı.',
      choices: [
        { t: '“Kadir Baba’nın arkasında. On iki yıldır olduğum yerde.”', to: 'j6r', set: 'kadir_arkasi', guven: { kadir: +1 } },
        { t: '“Ortada. İki reisin arasında. Kimsenin tarafında değil.”', to: 'j6r', set: 'ortada', guven: { sahin: +1 } },
        { t: '“Leyla’nın yanında. Masanın bir kenarında.”', to: 'j6r', set: 'leyla_yaninda', guven: { leyla: +1, kadir: -1 } }] },

    j6r: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Kadir Baba başını sallıyor. Yavaş. “Arkamda” diyor. “On iki yıl. Bir gün daha. Ama yarın arkamda durduğunu herkes bilecek. Bu sefer görünmeyen bir göz değil.”', 'kadir_arkasi'],
      [N, 'Şahin Reis kaşlarını kaldırıyor. “Ortada” diyor. “Racon bunu bilmez. Ama racon da yaşlandı.” Kadir Baba gülümsüyor; Şahin Reis’in yaşlandı kelimesine.', 'ortada'],
      [N, 'İki reis birbirine bakıyor. Kadir Baba’nın yüzünde bir şey kapanıyor; Şahin Reis’inkinde bir şey açılıyor. Sonra ikisi de aynı anda masaya bakıyor. “Kenarı” diyor Şahin Reis. “Kenarda oturan kalkıp gitmesi en kolay olandır.”', 'leyla_yaninda'],
      [N, 'İki reis ayağa kalkıyor. Kadir Baba paltosunu giyiyor. Şahin Reis zaten giymiş; hiç çıkarmamış. İkisi bahçe kapısında bir an duruyor. Sonra Şahin Reis elini uzatıyor. Kadir Baba sıkıyor. Kısa. Kimse görmüyor; yalnızca sen.'],
      [N, 'Mutfaktan Leyla çıkıyor. Ellerinde un. Nejat ona börek açmayı öğretmeye çalışmış. Seni görünce ellerini önlüğe siliyor. “Yürüyelim mi?” diyor.']],
      next: 'j7' },

    // ---------- Yokuş, gece: Leyla ----------
    j7: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Yokuş. Son gece. Sokak lambaları, ıslak taşlar, yarım yanan tabela. Yedi gece önce bu yokuşu ilk kez birlikte inmiştiniz; yirmi yılın en uzun yokuşu demişti.'],
      [N, 'Leyla ayakkabılarını giymiş bu sefer. Elinde değil, ayağında. Adımları senin adımlarınla aynı anda düşüyor; bu sefer değiştirmiyorsunuz.'],
      [N, 'Kumru’da, gün batarken, onu öpmüştün. Leyla bu akşam yürürken arada bir dudağının kenarına dokunuyor. Bir şeyi hatırlar gibi; ya da unutmamaya çalışır gibi.', 'opucuk'],
      [N, 'Kumru’da gün batana kadar el ele denize bakmıştınız. Leyla şimdi elini uzatmıyor; elin zaten onun elinde. Ne zaman tuttun, ikiniz de bilmiyorsunuz.', 'el_ele'],
      [N, 'Kumru’da “ezandan sonra” demiştin. Leyla bunu hatırlıyor. Yürürken arada bir sana bakıyor; ezanı sayar gibi.', 'geri_cekil'],
      [N, 'Bir pencereden radyo sesi. Gece yarısı programı; eski şarkılar. Spiker bir isim söylüyor: Mualla. Sonra bir ud. Leyla duruyor. İkiniz de duruyorsunuz. Şarkı Mavi Körfez değil; ama aynı ses.'],
      ['leyla', 'Babam yarın masadan sonra beni Avrupa’ya geri yolluyor. Öğle vapuruyla. Bilet hazır. Dedi ki, bu semt sana göre değil. Annene de göre değildi.'],
      ['leyla', 'Ferit söylemişti, değil mi? Barış bozulursa Şahin Bey kızını Avrupa’ya gönderir. Barış bozulmasa da gönderiyormuş. Ferit bir şeyi bilmiyordu: babam beni her durumda kurtarmak istiyor.'],
      [N, 'Leyla durup bir duvarın dibine eğiliyor. Bir kedi yavrusu. Yedi gece önce mendil örttüğü yavru; şimdi büyümüş, kuru, tombul. Leyla’nın parmağını koklayıp mırlıyor.'],
      ['leyla', 'Yaşamış. Bir mendil yetmiş. Bazen bir mendil yeter.'],
      [N, 'Kedi yavrusu Leyla’nın ayakkabısının bağcığıyla oynamaya başlıyor. Leyla gülüyor, bağcığı çekiyor, yavru peşinden koşuyor. Bir dakika boyunca dünyada ne masa var, ne ezan, ne vapur.'],
      [N, 'Leyla doğruluyor. Sana dönüyor. Yüzü lambanın altında. Kulaklarında Mualla Hanım’ın küpeleri.'],
      ['leyla', 'Bana bir şey söyle. Yarın masadan sonra ne olacak? Ben öğle vapurunda mı olacağım? Söyle. İlk ben bileyim.']],
      ipucu: 'Bir kadına kal demek, git demek ya da birlikte gidelim demek: üçü de bir sevgi cümlesi olabilir. Hangisinin hangisi olduğunu ezan söyleyecek.',
      choices: [
        { t: '“Kal. Bu semt sana göre değilse, semti sana göre yaparız.”', to: 'j7r', set: 'kal_dedi', guven: { leyla: +1, sahin: -1 } },
        { t: '“Gitmek istiyorsan git. Ben iskelede el sallarım. Ama dönersen ben buradayım.”', to: 'j7r', set: 'git_dedi', guven: { sahin: +1 } },
        { t: '“Öğle vapuruna değil. Ezandan sonra ilk motora. İkimiz.”', to: 'j7r', set: 'birlikte_gidelim', guven: { leyla: +1, kadir: -1 } }] },

    j7r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla gülüyor. “Semti bana göre” diyor. “Bu yokuşu düzleştirebilir misin?” Sonra ciddileşiyor. “Kalırım” diyor. “Babamın biletini yırtarım. Ama bunu ezandan sonra yaparım. Ezana kadar onun kızıyım.”', 'kal_dedi'],
      [N, 'Leyla bir süre sana bakıyor. Gözleri ıslak değil. “Dönersem” diyor. “Bu iyi bir kelime. Ama dönmek için önce gitmek gerekir. Bilmiyorum gitmek istiyor muyum.”', 'git_dedi'],
      ['leyla', 'El sallarsan bakmam. Bilerek. Bakarsam inerim.', 'git_dedi'],
      [N, 'Leyla’nın gözleri büyüyor. Sonra elini senin elinin içinde sıkıyor. “İlk motor” diyor. “Kumru’ya mı?” Gülüyor. “Mualla Hanım bize gül sulatır.” Sonra durup sana bakıyor: “Ciddi misin?”', 'birlikte_gidelim'],
      [N, 'Cevap vermiyorsun. Leyla cevabı yüzünden okuyor. Floransa’da dört yıl bir yüzün nasıl kırıldığına baktı; bir yüzün nasıl karar verdiğini de biliyor.', 'birlikte_gidelim'],
      [N, 'Yokuşun yarısında Leyla bir an duruyor ve arkasına, iskeleye bakıyor. Beyaz Körfez yanmış ambarın iskelesinde, bütün ışıkları yanık. Bir düğün gemisi gibi. Leyla başını çeviriyor; bir daha bakmıyor.'],
      [N, 'Gazinonun önüne varıyorsunuz. Leyla kapıda duruyor. Sonra elini kaldırıp küpelerden birine dokunuyor. “Yarın” diyor. “Ezan.” Ve babasının konağına doğru, yokuşu iniyor.'],
      [N, 'Gece yarısı. Gazino karanlık. Salonun penceresinden içeride bir ışık yanıp sönüyor. Ferit’in adamları mı? Yoksa Cevdet mi kanatlarını çırpıyor?']],
      next: 'j8' },

    // ---------- Karanlık salon ----------
    j8: { set: 'gazino', mood: 'gece', on: ['nejat'], lines: [
      [N, 'Salon karanlık. Ay ışığı pencereden içeri vuruyor. Masalar ters, sandalyeler üst üste. Ortadaki masa kurulu; başında oyma, maun bir sandalye.'],
      [N, 'Nejat elinde bir fenerle arkanda. Fısıldıyor. “Ferit’in adamları akşam gitti. Yarın sabah dörtte gelecekler. Masayı kuracaklar. Sandalyeleri dizecekler. Benim salonumda.”'],
      [N, 'Kafeste Cevdet. Kanatlarını çırpıyor; bir yanıp sönen ışık gibi. İki gündür kimse yem vermemiş. Ferit’in adamları papağanı mobilya sanmış.'],
      [N, 'Cevdet seni görünce duruyor. Başını yana yatırıyor. Alçak sesle, yalnızca sana: “Hoş geldin.”'],
      [N, 'Kafesin altında yem kabı boş. Barış gecesi bu kabın içinde bir tespih gömülüydü. Sonra bir kuşun yuvasına taşındı. Şimdi kap boş; içinde yalnızca birkaç kabuk ve bir tüy.'],
      [N, 'Oyma sandalye ay ışığında. Babasının sandalyesi. Kara Cemil’in. Ferit bu sandalyeyi kırk bir yıl saklamış olmalı; ya da bulmuş, aldırmış, cilalatmış.'],
      [N, 'Masanın üstünde beyaz örtü. İki sürahi. Bir hokka mürekkep. Lacivert mendil yok; tespihin yeri boş. Yarın dolacak.'],
      [N, 'Nejat fenerin ışığını masada gezdiriyor. Masa yerinden bir karış kaydırılmış. Eskiden avizenin tam altındaydı; şimdi biraz pencereye doğru. Ferit’in sandalyesi kapıya dönük.'],
      ['nejat', 'Kapıya dönük. Kadir Bey sırtını kapıya vermez, biliyorsun. Ferit bunu bilerek yaptı. Kadir Bey’in sandalyesini kapıya sırtı dönük koydu.'],
      [N, 'Sahnenin kenarında pikap. Kapağı kapalı. Mualla Hanım’ın plağı hâlâ içinde. Ferit’in adamları ona da dokunmamış. Belki yarın çalacak; belki Ferit onu da babasına ayırdı.'],
      [N, 'Ezana beş saat. Kafeste aç bir kuş. Masanın başında bir babanın sandalyesi. Masa bir karış kaymış. Ne yapacaksın?']],
      ipucu: 'Bir salon bir gece önceden hazırlanır. Aç bir kuşa yem vermek, bir sandalyenin altına bakmak ya da bir masayı eski yerine çekmek: her biri ezanda başka bir şeyi senin tarafına geçirir.',
      choices: [
        { t: 'Kafesi aç, Cevdet’e avucundan yem ver; alnını avucuna dayamasını bekle', to: 'j8r', set: 'cevdet_dost', guven: { leyla: +1 }, toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Oyma sandalyenin önüne diz çök, altına bak', to: 'j8r', set: 'sandalye_bakti', guven: { kadir: +1 } },
        { t: 'Nejat’la masayı tut, bir karış geri, avizenin tam altına çek', to: 'j8r', set: 'masayi_duzeltti', guven: { sahin: +1 } }] },

    j8r: { set: 'gazino', mood: 'gece', on: ['nejat'], lines: [
      [N, 'Kafesi açıyorsun. Cevdet önce avucuna bakıyor; yem, leblebi, bir parça ekmek. Sonra eğilip yiyor. Hızlı, açgözlü. Sonra duruyor. Başını eğip alnını avucuna dayıyor. Uzun. Mualla Hanım’a yaptığı gibi.', 'cevdet_dost'],
      ['nejat', 'Yarın sahne ışıkları yanmadan önce ona bir kere daha ver. Halam öyle yapardı. Uğur.', 'cevdet_dost'],
      [N, 'Sandalyenin altına bakıyorsun. Oyma ayaklar, maun oturak. Oturağın altına raptiyeyle tutturulmuş bir zarf. İçinde bir fotoğraf: genç bir Mualla, sahnede, kulaklarında küpeler. Arkasında silik bir yazı: “Cemil’e. Bir gece için.”', 'sandalye_bakti'],
      [N, 'Ferit’in babasının sandığındaki tek fotoğraf. Ferit onu sandalyenin altına koymuş. Babası yarın masada onu görsün diye. Ya da bir başkası görmesin diye. Zarfı yerinde bırakıyorsun.', 'sandalye_bakti'],
      [N, 'Masayı tutuyorsun. Nejat öbür ucunu. Bir, iki. Masa bir karış kayıyor. Avizenin tam altına. Sonra Kadir Baba’nın sandalyesini kapıya dönük çeviriyorsun; yüzü kapıya.', 'masayi_duzeltti'],
      ['nejat', 'Sabah dörtte gelip bakarlar. Düzeltirler. Belki düzeltmezler. Belki fark etmezler. Bir karış. Kim fark eder?', 'masayi_duzeltti'],
      [N, 'Fark eden biri olacak. Bir karışı kırk bir yıldır ölçen biri.', 'masayi_duzeltti'],
      [N, 'Gazinodan çıkmıyorsun. Bir sandalyenin üstüne oturup bekliyorsun. Nejat mutfakta tezgâhın üstünde uyuyor. Saat dört. Kapı açılıyor.']],
      next: 'j9' },

    // ---------- Salon, sabaha karşı: bölüm sonu ----------
    j9: { set: 'gazino', mood: 'gece', on: ['ferit'], son: true, lines: [
      [N, 'Uykuyla uyanıklık arasında bir yerde Cevdet’in sesini duyuyorsun. Alçak, kendi kendine. Mavi Körfez’in ilk notası. Sonra sessizlik. Sonra dış kapıda bir anahtar.'],
      [N, 'Önce Ferit’in adamları giriyor. Işıkları yakıyorlar. Avizenin bütün ampulleri. Sandalyeleri indiriyorlar, masaları çeviriyorlar. Sonra seni görüyorlar ve duruyorlar.'],
      [N, 'Sonra Ferit giriyor. Krem rengi takım. Yüzü dinlenmiş, tıraşlı. Bir düğüne gelir gibi. Seni bir sandalyede otururken görünce gülümsüyor.'],
      ['ferit', 'Erken kalkan bir misafir. Ya da hiç yatmamış. Kadir Bey sizi iyi yetiştirmiş. Babam derdi ki, bir masaya en önce gelen, o masada en son kalkan olur.'],
      [N, 'Ferit masaya yürüyor. Masa avizenin tam altında. Bir karış. Ferit fark ediyor; başını eğip masanın ayağına, sonra sana bakıyor. Bir şey demiyor. Masayı yerinde bırakıyor.', 'masayi_duzeltti'],
      [N, 'Adamları masaya sürahileri koyuyor. Mürekkep hokkasını. Beyaz örtüyü düzeltiyorlar; bir kere, iki kere. Ferit her birine başıyla işaret ediyor; bir orkestra şefi gibi, sessiz.'],
      [N, 'Ferit oyma sandalyeye yürüyor. Oturmuyor. Elini arkasına koyuyor. Sonra ceketinin iç cebinden bir kâğıt çıkarıp sandalyenin önüne, masanın üstüne, yüzü yukarı bırakıyor.'],
      [N, 'Maça kızı. Kırk bir yıllık. Köşesinde çentik. Senin vapurda onun avucuna bıraktığın kâğıt. Ezanda masanın üstünde senin ağzından konuşacağına söz verdiğin kâğıt.', 'karti_verdi'],
      [N, 'Bir kupa ikilisi. Eski, yıpranmış. Yirmi yıl önce Şahin Reis’in Kadir Baba’nın yüzüne fırlattığı kâğıdın eşi; aynı desteden. Ferit babasının destesini hiç atmamış.', '!karti_verdi'],
      [N, 'Ferit’e vapurda dört gün düşüneyim demiştin. Dört gün doldu. Ferit sana bakıyor; cevabını bu kâğıdın üstünde bekliyor.', 'ferit_blof'],
      ['ferit', 'Ezanda bu masada üç kişi olacak. Bir hırsız. Bir hilekâr. Bir de ev sahibi. Hangisinin kim olduğunu siz söyleyeceksiniz. Ben dinleyeceğim. Babam da dinleyecek.'],
      [N, 'Ferit oyma sandalyeye oturuyor. Sırtı kapıya dönük değil; yüzü kapıya. Bacak bacak üstüne atıyor. Bir kâğıt kayık katlamaya başlıyor; parmakları yavaş, sabırlı.'],
      [N, 'Pencereden deniz görünüyor. Henüz karanlık. Ama ufukta, adaların tarafında, küçük bir ışık. Bir motorun feneri. Yaklaşıyor. Yavaş, inatçı, kırk bir yıllık bir yolu geri gelir gibi.', 'masaya_davet'],
      [N, 'Ezana bir saat. Kapıda ayak sesleri. Kadir Baba’nın adımları; ağır, tanıdık. Arkasında Şahin Reis’in adımları. Sonra topuk sesleri. Leyla. Masa kuruluyor. Son kez.']],
      gelecek: 'Final bölümünde: ezan. Barış masası son kez kuruluyor; bir hırsız, bir hilekâr ve bir ev sahibi. Tespih masada. Kim aldı, kim yaktı, kim sattı? Elinde ne varsa onunla konuşacaksın. Ve ezanın son sesi bittiğinde, kimin yanında duracağını seçeceksin.' }
  }
};
