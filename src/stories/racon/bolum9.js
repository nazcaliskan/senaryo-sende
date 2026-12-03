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
      [N, 'Altıncı gün. Ezana bir gün kaldı. Ve Yakamoz’un kapısına dün gece yabancı bir kilit vuruldu.'],
      [N, 'Ferit gazinonun rehnini paraya çevirdi. Kâğıt üstünde barış masasının kurulacağı salon artık onun.'],
      [N, 'Sabah sekiz. Ön kapıda yepyeni, pırıl pırıl bir pirinç kilit, iki kanadı zincirle bağlamış.'],
      [N, 'Kilidin üstünde beyaz bir kart: “Mavi Körfez Gayrimenkul. İzinsiz girilmez.” Kartın köşesi kayık burnu gibi katlanmış. Ferit imzasız bile imza atıyor abi.'],
      [N, 'Nejat kapının önünde ters bir kasanın üstünde oturuyor. Gece burada sabahlamış; yanında termos, yarım simit.'],
      ['nejat', 'Kırk yıl bu kapıyı ben açtım, ben kapattım. Dün akşam bir adam geldi, kilidi taktı, anahtarı cebine koydu. Bana bir şey sormadı. Bana kimse bir şey sormaz zaten.'],
      [N, 'Nejat Ferit’in yazıhanesinde onun gözü kulağı olmuştu. Bu sabah aynı adamın kilidine bakıyor.', 'nejat_casus'],
      [N, 'Kapının iki yanında Kadir Baba’nın iki adamı, Şahin Reis’in iki adamı. Dört adam bir kilide bakıyor. Kimse kırmıyor, çünkü biri “kır” demedi.'],
      [N, 'Belinin arkasında üç gündür taşıdığın tabanca. Her adımda kendini hatırlatıyor.', 'silahli'],
      ['nejat', 'Arka kapı var. Kilidi eski. Anahtarı Saniye’de, bir de bende. Adam arka kapıyı unuttu. Kırk yıldır herkes arka kapıyı unutur.'],
      [N, 'Fırının çırağı simit tepsisiyle geçiyor, kilidi görünce duruyor. Bir simidi tek kelime etmeden Nejat’ın kucağına bırakıp yürüyor. Semtin taziyesi böyle.'],
      [N, 'Kilit önünde. Dört adam ve Nejat sana bakıyor. Ne yapıyorsun?']],
      ipucu: 'Bir kapıyı kırmak, arkadan dolaşmak ya da kilidi takanla konuşmak: her biri bu semtte bir şey ilan eder. Ferit’e bugün ne söylemek istediğine göre seç.',
      choices: [
        { t: 'Kadir Baba’nın adamına başınla işaret et: “Kır.”', to: 'j1r', set: 'kilidi_kirdi', guven: { kadir: +1, sahin: -1 } },
        { t: 'Nejat’ın elinden anahtarı al: “Arka kapı. Kırk yıldır olduğu gibi.”', to: 'j1r', set: 'arka_kapi', guven: { leyla: +1 } },
        { t: 'Yokuşun başında bekleyen Ferit’in adamına yürü: “Anahtarı ver. Masa senin patronunun da masası.”', to: 'j1r', set: 'ferit_adami', guven: { sahin: +1 } }] },

    j1r: { set: 'sokak', mood: 'safak', on: ['nejat'], lines: [
      [N, 'Adam levyeyle bir kere vuruyor, zincirin halkası açılıyor. Kilit taşlarda iki kere sekiyor. Şahin Reis’in adamı ayağıyla kenara itiyor.', 'kilidi_kirdi'],
      [N, 'Semtin bütün perdeleri aynı anda aralanıyor: Kadir Baba’nın sağ kolu kilit kırdı. Haber öğlene kadar Beyaz Körfez’e varır.', 'kilidi_kirdi'],
      [N, 'Arka sokaktan dolaşıyorsun. Kırk yıllık paslı kilit; anahtar iki kere dönüyor, üçüncüde açılıyor. Koridor karanlık.', 'arka_kapi'],
      [N, 'Nejat arkandan girip ışığı yakıyor. “Benim gazinom” diyor fısıltıyla, kendi sesini dinler gibi.', 'arka_kapi'],
      [N, 'Ferit’in adamı genç, iri, takım elbiseli. Seni görünce elini cebinden çıkarıyor; şaşkın. Ondan kimse bir şey istememiş, hep o istemiş.', 'ferit_adami'],
      [N, 'Telefonla birini arıyor, kısa konuşuyor. Anahtarı sana veriyor: “Ferit Bey dedi ki, ev sahibi misafirine kapıyı açar.”', 'ferit_adami'],
      [N, 'Koridorda yeni cila kokusu. Tırabzanlar, vestiyerin tezgâhı parlıyor. Kırk bir yıllık tahtada bir gecelik parlaklık.'],
      [N, 'Salona giriyorsun. Ortadaki masa kurulu. Ama başına yeni bir sandalye eklenmiş: oyma, eski, maun. Bir babanın sandalyesi.'],
      [N, 'Saat dokuza iki var. Vestiyerin ışığı yanıyor.']],
      next: 'j2' },

    // ---------- Vestiyer, dokuz ----------
    j2: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saniye Hanım tezgâhın arkasında. Gri hırka, ipinden sallanan gözlük, kareli defter. Saat tam dokuz.', '!saniye_kaldi'],
      [N, 'Saniye Hanım adada kaldı. Işığı Nejat yakmış. Tezgâh boş ama defter açık, kalem yanında.', 'saniye_kaldi'],
      [N, 'Tezgâhta Saniye Hanım’ın dik yazısıyla bir pusula: “Defter senin evladım. Bir kere de başkası yazsın. S.”', 'saniye_kaldi'],
      [N, 'Saniye Hanım defterinin son sayfasına tek satır yazmış: “Ezan. Masanın önü.”', 'saniye_tanik'],
      [N, 'Saniye Hanım tezgâhın altındaki telefonun ahizesini kaldırıp numarayı çeviriyor. Parmakları titremiyor. Kırk bir yıldır ezbere biliyor.', 'saniye_tuzak'],
      ['saniye', 'Ferit. Benim. Kürkün astarında bir şey buldum. Hüsnü’nün mektupları. Bir de bir tapu. Gel al. Kimseye göstermedim. Vestiyerde. On bir numarada.', 'saniye_tuzak'],
      [N, 'Ahizeyi kapatıyor. “Gelecek. Bu akşam, masadan önce. Benim sesimden anlamadı. Anlamak istemedi.”', 'saniye_tuzak'],
      [N, 'On bir numarada lacivert mendil. Saniye Hanım gece Ferit’in adamları gelmeden saklamış, sabah yerine asmış. Emanet yerinde.', 'tespih_vestiyerde'],
      [N, 'Vestiyerin kapısı açılıyor, beyaz bıyıklı yaşlı kaptan giriyor. Koltuğunun altında kalın, deri kaplı bir defter.'],
      [N, 'Kaptan Saniye Hanım’a başıyla kırk yıllık bir selam veriyor, o da veriyor. Bu semtte herkes birbirini tanır ama kimse kimseyi bilmez.', '!saniye_kaldi'],
      ['saniye', 'Kaptan Rıza. Ağabeyimin de kaptanıydı. Kırk yıl önce. Sonra Ferit’in. Gemiler değişir. Kaptanlar değişmez.', '!saniye_kaldi'],
      [N, 'Kaptanın bileğinde solmuş bir çapa dövmesi. Kırk yıl dümen tutmuş eller. Defteri bebek tutar gibi tutuyor.'],
      [N, 'Defteri tezgâha bırakmıyor. Bir soru bekliyor. Ya da bir söz.'],
      [N, 'İki defter, iki tanık. Ne istiyorsun?'],
      [N, 'Biri bir gecenin kimin ceketiyle geçtiğini biliyor, öbürü bir sabahın hangi iskelede başladığını.']],
      ipucu: 'İki defter var ve ikisi de bir şeyi hatırlıyor. Hangisini istediğin, masada hangi saatin konuşacağını belirler: gece yarısını yirmi geçe mi, sabah beşi otuz beş geçe mi?',
      choices: [
        { t: '“Barış gecesinin sayfasını istiyorum. On dört numarayı.”', to: 'j2r', set: 'defter_istedi', delil: 'vestiyer_defteri', guven: { sahin: +1 }, if: '!delil_vestiyer_defteri' },
        { t: '“Kaptan. Barış sabahının sayfası. Asıl defterden.”', to: 'j2r', set: 'kaptan_bekledi', delil: 'seyir_defteri', guven: { kadir: +1 }, if: '!delil_seyir_defteri' },
        { t: 'Bir tabure çek, otur: “Yirmi yıl önceki gecenin sayfasını okuyun bana.”', to: 'j2r', set: 'saniye_hesap', guven: { leyla: +1 } },
        { t: 'Kaptanın önüne bir çay koy: “Bir şey istemiyorum Kaptan. Masaya gelin yeter.”', to: 'j2r', set: 'kaptan_davet', guven: { sahin: +1, kadir: +1 } }] },

    j2r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Defter açılıyor, barış gecesinin sayfası: “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı. 00.25: geri astı. Yakasını içe kıvırmış.” Sayfa cetvelle ayrılıp sana veriliyor.', 'defter_istedi'],
      [N, 'Kaptan deri defteri açıp bir sayfayı gösteriyor. Eğik mürekkep harfler: “05.35. Eski Ambar İskelesi. Armatör emriyle. 05.48. Ayrılış. İki personel karaya çıktı, döndü.”', 'kaptan_bekledi'],
      [N, 'Sayfayı yırtmıyor, bütün defteri uzatıyor. “Tadilattaymış. Tadilat bitti.” Sonra iskeleden ayrılan bir vapur gibi yavaşça çıkıyor.', 'kaptan_bekledi'],
      [N, 'Sayfalar geriye çevriliyor. Yirmi yıl önce, kurşun kalem, daha genç bir el: “Şahin Bey geldi. Paltosunu vermedi. Kadir Bey masada. Bir kâğıt uçtu. Masa devrildi. Kimse ceketini almadan çıktı.”', 'saniye_hesap'],
      [N, 'Altında küçük harflerle: “Sabaha karşı Hüsnü Bey geldi. İki paltoyu birlikte aldı. İkisini de kendi kolunda götürdü.”', 'saniye_hesap'],
      [N, 'Hüsnü Reis yirmi yıl önce iki düşmanın paltosunu kendi kolunda taşımış. Kimse bilmiyor. Defter biliyor.', 'saniye_hesap'],
      [N, 'Kaptan çayı içiyor, sıcak, yüzünü buruşturuyor, yine içiyor. “Ezanda. Gemimi iskeleye ben yanaştırırım. Bu sefer emirsiz.”', 'kaptan_davet'],
      [N, 'Saniye Hanım tezgâhı eliyle silip cilalı parmağına bakıyor. “Kırk bir yıl bu tezgâhı ben sildim. Bir gecede biri cilalamış. Tezgâh bunu istemezdi.”', '!saniye_kaldi'],
      [N, 'Merdivenden kuru bir kâtip öksürüğü: Tahsin. Şahin Reis’in adamları onu sabaha karşı vapurdan alıp üst kata çıkarmış. Seni çağırıyor.']],
      next: 'j3' },

    // ---------- Üst kat: Tahsin ----------
    j3: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Üst katta Tahsin masanın başında, defteri açık ama yazmıyor. Kalem havada.'],
      [N, 'Gözlüğü masada. Gözleri kırmızı. Bu gece hiç uyumamış, belki bu hafta hiç.'],
      [N, 'Yelek zincirinde makas yok, ağabeyinde. Zincirin ucu boşlukta sallanıyor.', 'makas_acik'],
      [N, 'Yelek zincirinde gümüş makas sallanıyor. Bıçakların arasındaki lif hâlâ orada mı? Göremiyorsun.', '!makas_acik'],
      [N, 'İki gün önce burada çay içmiştiniz. Önünde yine iki bardak çay; biri senin.', 'tahsin_dost'],
      [N, 'Sureti yedi gün dolmadan istemiştin. Tahsin yedinin altındaki çizgiyi gösteriyor: “Geç kaldım.”', 'tahsin_suret'],
      [N, 'Ezdiğin kâğıt kayığı Tahsin defterinin arasında saklamış, düzleştirmiş. Sana gösteriyor.', 'tahsin_tehdit'],
      ['tahsin', 'Vapura ben gittim. Kimse götürmedi. Ferit Rüstem’i bıraktı ama bırakmadı; hastanede bir adamı var. Kapının önünde. Dedi ki, suretlerini getir, yeğenin rahat uyusun.'],
      ['tahsin', 'Kasadan çıkanların suretini götürdüm. Asıllarını Saniye’ye vermiştim. Ferit bilmiyordu. Şimdi biliyor. Saniye’ye bir şey olursa...'],
      [N, 'Kalemi bırakıyor. Sana doğru eğilip bir kâtibin değil, bir amcanın, yorgun bir adamın sesiyle konuşuyor.'],
      ['tahsin', 'Şimdi sana bir hesap vereyim. Kırk yıldır ilk kez. Kendi hesabımı.'],
      ['tahsin', 'Işıklar söndüğünde tespihin ipini ben kestim. Bu makasla. On bir saniye. İki öksürük. Lavabo koridorunda Rüstem’e verdim. Rüstem yem kabına gömdü. Taneyi senin cebine o koydu. Ben ona söyledim.'],
      ['tahsin', 'Ambarı ikimiz sattık. İki ailenin imzasını ben taklit ettim. Şahin’in S harfini kırk yıldır yazarım; ağabeyimin yerine. Kadir’in K harfini bir gecede öğrendim. Noktayı bilmiyordum.'],
      [N, 'Sesini hiç yükseltmiyor. Envanter okur gibi: sandalye, kadeh, ampul; tespih, makas, imza. Her cümlenin sonunda, rakamın altına çizgi çeker gibi bir durak.'],
      ['tahsin', 'Neden diye sorma. Biliyorsun. Hep arkadaydım. Babam ağabeyimi ön masaya oturttu. Ben garsonların yanında. Hesap tutan arkada durur. Bir kere de önde durmak istedim. Ferit bana ön masayı gösterdi. Ben de oturdum.'],
      [N, 'Duvardaki fotoğrafta, garsonların arasında elinde tepsi, gözü ön masada on yaşında bir çocuk. Kırk bir yıl sonra o tespihin ipini kesecek el, o tepsiyi tutan el.'],
      [N, 'Tahsin gözlüğünü takıp yine kâtip oluyor. Ama elleri titriyor; kırk yılda ilk kez bir rakamı yazamayacak kadar.'],
      [N, 'Yani olay şu: ipi Tahsin kesti, taneyi senin cebine Rüstem koydu, ambarı ikisi sattı. Ama yangını onlar çıkarmadı. Yangın başka bir elin işi.'],
      [N, 'Ve o el, Tahsin’in sakladığı kâğıtların suretini şimdi kendi cebinde taşıyor. Masaya o suretle gelecek.'],
      ['tahsin', 'Elimde ne var, al. Ezanda masaya koy. Ya da koyma. Bir kâtip kendi hesabını kapatamaz. Başkası kapatır.']],
      ipucu: 'Bir kâtibin itirafı bir kapı açar; ama sen o kapıdan ne alırsan, masada o konuşur. Bir makas, bir poliçe, bir söz ya da bir af: her biri Tahsin’i ezanda başka bir yere oturtur.',
      choices: [
        { t: '“Makası istiyorum Tahsin Bey. İçindeki lifle birlikte.”', to: 'j3r', set: 'makas_istedi', delil: 'puro_makasi', guven: { sahin: +1 }, if: '!delil_puro_makasi' },
        { t: '“Ferit’in size imzalatmak istediği poliçenin suretini verin.”', to: 'j3r', set: 'tahsin_police', delil: 'sigorta_policesi', guven: { kadir: +1 }, if: '!delil_sigorta_policesi' },
        { t: '“Bunu ezanda kendiniz söyleyeceksiniz. Ben değil. Siz.”', to: 'j3r', set: 'tahsin_itirafci', guven: { sahin: +1 } },
        { t: 'Çay bardağını ona doğru it: “Önce bunu için. Sonra ağabeyinize gidin.”', to: 'j3r', set: 'tahsin_affet', guven: { leyla: +1 } }] },

    j3r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin makası zincirden çözmeye uğraşıyor, parmakları kilidi bulamıyor. Sonunda çuhaya bırakıyor. Bıçakların arasında, lambanın ışığında ince, bal rengi bir lif.', 'makas_istedi'],
      ['tahsin', 'Silmedim. Silemedim. Bir kâtip izini siler. Ben bu izi bir hafta yeleğimde taşıdım. Belki biri görsün diye.', 'makas_istedi'],
      [N, 'Tahsin defterinin iç cebinden katlı bir kâğıt çıkarıyor: poliçenin sureti. İmza hanesinde adı var, imzası yok. Boş bir çizgi.', 'tahsin_police'],
      ['tahsin', 'İmzalamadım. Ferit üç kere istedi. Üçünde de kalemim kâğıtta durdu. Kâtipler bazen yazmayarak konuşur.', 'tahsin_police'],
      [N, 'Tahsin başını sallıyor. “Kendim. Kırk yıl başkalarının sözünü yazdım. Bir kere kendi sözümü söyleyeyim. Ezanda, ağabeyimin yüzüne.”', 'tahsin_itirafci'],
      [N, 'Tahsin çayı iki eliyle alıp bir yudum içiyor. Sonra gözlüğünü çıkarıp ağlıyor. Sessizce, yalnızca gözlerinden.', 'tahsin_affet'],
      ['tahsin', 'Ağabeyim beni affetmez. Ama bir çay. Bir çay iyi. Kırk yıldır bana kimse çay koymadı demiştim. İki kere oldu bu hafta.', 'tahsin_affet'],
      [N, 'Kapının arkasında bir gölge kıpırdıyor; Şahin Reis’in adamı. Ne kadarını duydu? Merdivenden reisine bir şey taşıyacak adımlarla iniyor.']],
      next: 'j3b' },

    // ---------- Üst kat: iki kardeş ----------
    j3b: { set: 'gazino_ust', on: ['sahin', 'tahsin'], lines: [
      [N, 'Merdivende ağır adımlar. Kapı açılıyor: Şahin Reis. Adamı her şeyi anlatmış. Ya da yarısını; yarısı bazen bütünden ağırdır.'],
      [N, 'Şahin Reis eşikte durup odaya bakıyor. Bu odaya hiç çıkmamıştı. Babası çıkmıştı, kırk bir yıl önce.'],
      [N, 'Tahsin ayağa kalkıyor. Kırk yıldır ağabeyi girince kalkar. Ama gözlüğünü takmıyor; ağabeyini bulanık görüyor.'],
      [N, 'Şahin Reis duvardaki fotoğrafa bakıyor: ön masada babası, garsonların arasında on yaşında bir çocuk. O çocuğa ilk kez bakıyor gibi.'],
      ['sahin', 'Babam seni arka masaya oturttu. Biliyorum. Ben de oturmana izin verdim. Kırk yıl. Hesabı sen tuttun, masada ben oturdum. Bunu bir kere de olsa söylemem gerekirdi.'],
      ['tahsin', 'Ağabey. Ben tespihi kestim. Babamın tespihini. Leyla’nın düğümlerini. Kendi elimle.'],
      [N, 'Elini paltosunun iç cebine sokuyor, bir şey çıkaracak gibi oluyor, çıkarmıyor. Eli kalbinin üstünde kalıyor.'],
      [N, 'Tespih altı gündür orada, eli tam üstünde. Babasının tespihi, kardeşinin kestiği.', 'tespih_sahinde'],
      [N, 'Şahin Reis’in eli kardeşinin zincirindeki makası arıyor. Oysa makas barış gecesinden beri kendi cebinde.', 'makas_acik'],
      ['sahin', 'Ezanda bunu masada söyleyecek misin? Herkesin önünde? Kadir’in önünde? O beyaz takımlının önünde?'],
      [N, 'İki kardeş, kırk yıl sonra, karşı tarafın sağ kolundan bir cümle bekliyor.']],
      ipucu: 'İki kardeşin arasına girmek bir köprü kurar ya da bir duvar. Ağabeyin cezası, kardeşin sözü ya da ikisinin susması: hangisini önerdiğin, ezanda bu iki adamın yan yana mı karşı karşıya mı oturacağını belirler.',
      choices: [
        { t: '“Söyleyecek Reis. Ama sizin yanınızda oturarak. Arka masada değil.”', to: 'j3c', set: 'kardes_yan_yana', guven: { sahin: +1 } },
        { t: '“Bu sizin aranızda Reis. Masada ben söylerim. O susar.”', to: 'j3c', set: 'kardes_sus', guven: { kadir: +1 } },
        { t: 'Odadan çık, kapıyı arkandan kapat; ikisini yalnız bırak', to: 'j3c', set: 'kardes_yalniz', guven: { leyla: +1 } }] },

    j3c: { set: 'gazino_ust', on: ['sahin', 'tahsin'], lines: [
      [N, 'Şahin Reis bir sandalye çekip karşısına değil, Tahsin’in yanına oturuyor. “Yanımda. Kırk yıl sonra. Bir kere de yanımda.”', 'kardes_yan_yana'],
      [N, 'Tahsin bir şey diyemiyor. Gözlüğünü takıp çıkarıyor. Elleri ne yapacağını bilmiyor.', 'kardes_yan_yana'],
      [N, 'Şahin Reis başını sallıyor: “Sen söyle. Kardeşimin ağzından duymaya dayanamam. Yabancıdan duymak daha kolay.” Tahsin başını eğiyor.', 'kardes_sus'],
      [N, 'Kapıyı kapatıp merdivende bekliyorsun. Önce hiç ses yok, sonra alçak sesler, sonra uzun bir sessizlik. Sonra bir sandalye sürükleniyor; biri ötekine yaklaşıyor.', 'kardes_yalniz'],
      [N, 'Kapı açılıyor, Şahin Reis çıkıyor. Yüzü taş, ama göz kenarları kırmızı. Geçerken omzuna bir kere dokunuyor.', 'kardes_yalniz'],
      [N, 'Pencereden yokuşta, kolu askıda biri yürüyor: hastaneden çıkmış Rüstem. Gazinoya değil, senin pencerene bakıyor.']],
      next: 'j4' },

    // ---------- Yokuş: Rüstem'in son teklifi ----------
    j4: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Rüstem çeşmenin taşına oturmuş; kolu askıda, yüzünde sararmış morluklar, ağzında nane şekeri. Seni görünce çatırdatıyor.'],
      [N, 'Komiser’e ifade vermişti. Ailesinde polise bir şey anlatan ilk adam. Yüzünde hem utanç hem gurur.', 'rustem_ifade'],
      [N, 'Ezana kadar susmasını söylemiştin. Susmuş. Ağzından taşmak üzere bir şeyin gerginliği var.', 'rustem_koru'],
      [N, 'Kadir Baba hastanede alnına elini koymuştu. Rüstem o sıcaklığı hâlâ taşıyor gibi.', 'rustem_af'],
      [N, 'Bileğinde dayısının saati yok, askıdaki elinin parmakları mor. Öbür eliyle bir şeker kâğıdını katlayıp açıyor; çocuk sabırsızlığıyla.'],
      ['rustem', 'Kuzum. Otur. Hastanenin kapısında bir adam bekliyordu. Ferit’in adamı. Ben arka merdivenden indim. Saklambaç. Biliyorsun.'],
      ['rustem', 'Sana bir şey söyleyeceğim. Son kez. Sonra ne dersen. Yarın ezanda masada biri hırsız olacak. Ya ben ya Tahsin ya sen. Bir de Ferit var. Ferit’i kimse tutamaz; parası var, avukatı var, vapuru var.'],
      ['rustem', 'Ama Nejat var. Nejat şalteri indirdi. Herkes biliyor. Nejat’ı veririz. Racon bir hırsız ister; Nejat olur. Nejat’a bir şey olmaz, dayım korur. Ferit’i dayım sonra sessizce halleder.'],
      [N, 'Sana bakmıyor, aşağıya, yanmış ambara bakıyor. Çocukluk oyununun kurallarını yeniden yazar gibi.'],
      ['rustem', 'Sen ve ben. Yokuşu tutarız. Dayım yaşlandı. Şahin Reis yaşlandı. Sağ kol, sol kol. İki kol bir beden. Ne dersin?'],
      [N, 'Barış gecesi sokakta bu teklifin ilk hâli için el sıkışmıştın. Rüstem şimdi sağlam elini uzatıyor.', 'rustem_teklif'],
      [N, 'Barış gecesi elini havada bırakmıştın. Rüstem unutmamış. Uzatmadan önce bir an tereddüt ediyor.', 'rustem_ret'],
      [N, 'Barış gecesi “düşüneyim” demiştin. Rüstem gülümsüyor: “Altı gün düşündün kuzum. Yeter mi?”', 'rustem_oyun'],
      [N, 'Eli havada. Kapıda Nejat simidinin son lokmasını yiyor. Ne diyorsun?']],
      ipucu: 'Rüstem sana iki şeyi birden teklif ediyor: bir ortaklık ve bir yalan. Birini kabul edip öbürünü reddedemezsin; ama kabul ediyormuş gibi yapabilirsin. Masada bunun bir bedeli olur.',
      choices: [
        { t: 'Elini sık: “Tamam. Nejat. Yarın ezanda.”', to: 'j4r', set: 'rustem_teklif', guven: { kadir: -1 } },
        { t: '“Nejat şalteri bir plak için indirdi Rüstem. Hırsız değil. Hayır.”', to: 'j4r', set: 'rustem_ret2', guven: { kadir: +1, sahin: +1 } },
        { t: 'Elini sık ama gözlerine bak: “Yarın görürüz kuzum. Masada.”', to: 'j4r', set: 'rustem_oyun2', guven: { sahin: +1 } }] },

    j4r: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Elini sıkıyorsun. Sıcak, kuru. “Kuzum. Sağ kol, sol kol.” Gülümsemesi morluğuyla birlikte kırılıyor.', 'rustem_teklif'],
      [N, 'Nejat kapıdan sana el sallıyor. Kırk yıldır kimseye zararı dokunmamış bir adam. Elini indirip arkanı dönüyorsun.', 'rustem_teklif'],
      [N, 'Rüstem’in eli havada kalıp yumruk oluyor. Vurmak için değil; tutacak bir şey bulamamış bir elin yumruğu.', 'rustem_ret2'],
      [N, 'Sonra kısa, içten bir gülüş. “Biliyordum. Küçükken de kural değiştirmeme izin vermezdin.”', 'rustem_ret2'],
      ['rustem', 'O zaman yarın ezanda ben de bir şey söyleyeceğim. Ne olduğunu bilmiyorum. Ağzımdan ne çıkarsa.', 'rustem_ret2'],
      [N, 'Elini sıkıyorsun ama gözün onun gözünde. Anlıyor mu, anlamıyor mu? Bu oyunu ikiniz de çok iyi bilirsiniz.', 'rustem_oyun2'],
      ['rustem', 'Masada. İyi. Masada her şey görünür. Bakalım hangimiz kuralları değiştireceğiz.', 'rustem_oyun2'],
      [N, 'Yokuştan ağır adımlar: fötr, kalem, termos. Komiser Halit. Rüstem askılı kolunu göğsüne bastırıp ayağa kalkıyor.']],
      next: 'j4b' },

    // ---------- Yokuş: Komiser ----------
    j4b: { set: 'sokak', on: ['halit', 'rustem'], lines: [
      [N, 'Komiser termosun kapağını çeşmede yıkayıp çay doldurup Rüstem’e uzatıyor. Rüstem şaşkın şaşkın alıyor.'],
      ['halit', 'İfaden dosyada evladım. İyi bir ifade. Tutuk ama doğru. Doğru ifadeler hep tutuk olur.', 'rustem_ifade'],
      ['halit', 'Sigorta şirketi yarın öğlen ödeme yapacakmış. Ambarın sahibine. Mavi Körfez’e. Bir ambar dolusu taşın parası. Ben durduramam. Bir savcı durdurur. Savcıya da bir dosya lazım.'],
      [N, 'İtfaiye raporunun sureti iç cebinde. Rüzgâr vermişti.', 'halit_rapor'],
      [N, 'Hüsnü Reis’in “çocuklarım” dediği tutanak sende. Komiser hatırlıyor.', 'halit_tutanak'],
      [N, 'Komiser Leyla’yı anıyor: “O kız cesur. Babası bilmiyor ne kadar.”', 'lamba_polise'],
      [N, 'Bir okul servisi geçiyor, bir çocuk el sallıyor. Komiser ciddi ciddi şapkasına dokunarak karşılık veriyor.'],
      ['halit', 'Yarın ezanda bir masa kurulacakmış. Polis masaya oturmaz. Ama bir polis kapıda durabilir. Bir yıl sonra emekli olacak bir polis, bir kapıda.'],
      [N, 'Komiser çay içen Rüstem’e bakıyor; bir dosyanın son sayfasına bakar gibi. Yirmi yıl önce bu çocuk yedi yaşındaydı, bu yokuşta top oynuyordu.'],
      [N, 'Komiser kalemini alıp bekliyor. Çağrı mı, yasak mı, dosya mı?']],
      ipucu: 'Bir masaya polis çağırmak raconu bozar; çağırmamak bir suçu masada bırakır. Delilleri şimdi teslim etmek ise onları masadan alır. Hangisinin bedelini ödeyeceğini seç.',
      choices: [
        { t: '“Ezanda kapıda durun Komiserim. İçeri girmeyin. Ama kapıda durun.”', to: 'j4c', set: 'halit_davet', guven: { sahin: +1 } },
        { t: '“Bu masa iki ailenin masası Komiserim. Polis gelmesin. Sonra ben size gelirim.”', to: 'j4c', set: 'halit_yok', guven: { kadir: +1 } },
        { t: '“Elimdeki her şeyin bir suretini bu akşam karakola bırakacağım. Asılları masada.”', to: 'j4c', set: 'halit_deliller', guven: { leyla: +1 } }] },

    j4c: { set: 'sokak', on: ['halit'], lines: [
      [N, 'Komiser “Ezan. Kapı” yazıp defterini kapatıyor. “Kırk yıllık kapı. Bir kere de polisin önünde açılsın.”', 'halit_davet'],
      [N, 'Komiser defterini kapatıyor. “Racon. Yirmi yıl önce de öyle dediler. Ben kapının dışında bekledim. Sabah içeri girdiğimde bir masa devrilmişti.”', 'halit_yok'],
      [N, 'Komiser kalemi kulağına geri koyuyor. “Suret. İyi. Asıllar masada, suretler bende. Masa devrilirse kâğıtlar ayakta kalır.”', 'halit_deliller'],
      [N, 'Çeşmenin musluğundan bir damla düşüyor, bir tane daha. Yirmi yıldır akmıyor sanılırdı.'],
      [N, 'Komiser yokuşu inerken dönmüyor. Rüstem boş kapağı çeşmenin taşına bırakıyor. Komiser almaya döner mi?'],
      [N, 'Akşamüstü Hilmi yokuşun başında: “Baba bahçeye çağırıyor. Gazinonun bahçesine. Şahin Reis de gelecek. Sofra kuruldu.”']],
      next: 'j5' },

    // ---------- Gazinonun bahçesi: iki reisin sofrası ----------
    j5: { set: 'gazino_bahce', mood: 'safak', on: ['kadir', 'sahin', 'leyla', 'nejat'], lines: [
      [N, 'Gazinonun arka bahçesinde, asmanın altında uzun bir masa. Ferit binayı aldı ama bahçe başka tapuda: Nejat’ın annesinin. Nejat bunu sabah noterde öğrenmiş ve kırk yıldır ilk kez kendi bahçesinde sofra kurmuş.'],
      [N, 'Nejat asmaya eski sahne ampulleri asmış. Yarısı yanıyor, yarısı yanmıyor. Gazinonun avizesi gibi.'],
      [N, 'Beyaz örtü yerine kareli muşamba, sürahi yerine testi, hokka yerine ekmek, lacivert mendil yerine bir tabak zeytin.'],
      [N, 'Kadir Baba bir başta, Şahin Reis öbür başta. Leyla babasının sağında, sen Kadir Baba’nın sağında. Nejat tabak taşıyor.'],
      [N, 'İki reis yirmi yıl sonra aynı sofrada. Kimse bunun ne kadar büyük olduğunu söylemiyor. Herkes ekmeğini bölüyor.'],
      [N, 'Nejat ezme, cacık, peynir getiriyor, tabakları ortaya bırakıyor. İki reis aynı tabaktan alıyor, çatallar bir kere çarpışıyor, ikisi de geri çekiliyor.'],
      [N, 'Kadir Baba ekmeğin kenarını koparıp Şahin Reis’e uzatıyor. Şahin Reis bir an bakıp alıyor. Kimse görmemiş gibi yapıyor. Herkes görüyor.'],
      [N, 'Yangın yerinde “haklıydın” demiştin. Kadir Baba ekmeğin ilk dilimini sana veriyor.', 'kadire_hak'],
      [N, 'Leyla dün gece babasına Saniye’yi anlatmıştı. Şahin Reis sana bakarken başını bir kere eğiyor.', 'leyla_saniye'],
      [N, 'Leyla’nın cebinde tapu kabarık duruyor. Babasına henüz göstermedi.', 'tapu_leylada'],
      [N, 'Tapu iç cebinde. Sofrada yirmi yıl bir binanın kimin olduğu için konuşmamış iki adam. Kâğıt ağırlaşıyor.', 'tapu_alindi'],
      [N, 'Mualla Hanım’a cevizlerden birini vermiştin. Kadir Baba tek ceviz çeviriyor, öbürünü sormuyor. Ama bir şey biliyor gibi.', 'ceviz_verdi'],
      [N, 'Mualla Hanım’ı saklayacağına söz vermiştin. Kadir Baba adayı sormuyor. Sormaması da bir soru.', 'mualla_sakla'],
      ['sahin', 'Adaya gittiniz. Kızım gitti. Ben bilet bıraktım. Biliyorum. Ne buldunuz?'],
      ['kadir', 'Bir şey bulduysan söyle {evlat}. Ya da söyleme. Bu sofrada ilk kez ikimiz aynı şeyi bekliyoruz.'],
      [N, 'Herkes sana bakıyor. Nejat tabağı havada tutuyor. Ne diyorsun?']],
      ipucu: 'Bir sırrı sofrada açmak onu herkese verir; saklamak ise onu bir kişiye borç bırakır. Elindeki kâğıdı göstermek ise sözü kâğıda bırakır. Bu sofra, ezandaki masanın provası.',
      choices: [
        { t: '“Mualla Hanım yaşıyor. Kumru Ada’da. Bir bahçede, gül suluyor.”', to: 'j5r', set: 'muallayi_soyledi', guven: { kadir: +1, sahin: +1 } },
        { t: '“Bir söz verdim. Ezandan önce söyleyemem. Bekleyin.”', to: 'j5r', set: 'mualla_sir', guven: { leyla: +1 } },
        { t: 'Tapuyu sofraya, zeytin tabağının yanına aç: “Ambarın asıl sahibi.”', to: 'j5r', set: 'tapuyu_gosterdi', guven: { sahin: +1 }, if: 'delil_asil_tapu' }] },

    j5r: { set: 'gazino_bahce', mood: 'safak', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kadir Baba’nın cevizi, Şahin Reis’in ekmeği duruyor. Leyla babasına, babası Kadir Baba’ya bakıyor. Kadir Baba asmanın yapraklarına bakıyor.', 'muallayi_soyledi'],
      ['kadir', 'Gül suluyor. Gül. Mualla güllerden nefret ederdi. Dikenli derdi. Kırk bir yıl. İnsan neyi sevmeyi öğrenir.', 'muallayi_soyledi'],
      [N, 'Şahin Reis testiden kendi kadehine su dolduruyor, sonra Kadir Baba’nınkine de. Kendi eliyle, yirmi yıl sonra.', 'muallayi_soyledi'],
      [N, 'Kadir Baba başını sallıyor: “Söz. Bu sofrada söz tutan bir sen eksiktin.” Şahin Reis kızına bakıyor. Leyla başını eğiyor; biliyor ama söylemiyor.', 'mualla_sir'],
      [N, 'Tapuyu muşambanın üstüne açıyorsun. Şahin Reis gözlüğünü takıyor. Kadir Baba takmıyor; zaten biliyor. Sahip hanesinde tek bir isim.', 'tapuyu_gosterdi'],
      [N, 'Şahin Reis bir kere, bir daha okuyor ve gülmeye başlıyor. Önce sessiz, sonra yüksek sesle, sonra gülmesi ağlamaya dönüyor. Tam Mualla Hanım’ın dediği gibi.', 'tapuyu_gosterdi'],
      ['sahin', 'Yirmi yıl. Yirmi yıl bir bina için. Bizim değilmiş. Hiç bizim değilmiş. Babam biliyordu. Babam ikimize de söylemedi. Bilseydik kavga etmezdik. Kavga etmeseydik barışmazdık.', 'tapuyu_gosterdi'],
      [N, 'Şahin Reis tuzu uzatıyor. Kadir Baba alıp kullanmadan geri veriyor: “Tuz yasak. Doktor.” Şahin Reis gülümsüyor: “Bana da.” İkisi de yaşlılığın ortak düşmanına, tuzluğa bakıyor.'],
      [N, 'Sofra uzuyor. Zeytinyağlılar, helva. Kimse çok konuşmuyor ama kimse kalkmıyor. Karanlık iniyor, Nejat bir fener asıyor.'],
      [N, 'Kadir Baba Şahin Reis’e senin duymadığın bir şey söylüyor. Şahin Reis başını sallıyor. İkisi birden sana dönüyor.']],
      next: 'j6' },

    // ---------- Bahçe, gece: masa planı ----------
    j6: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Asmanın arasından tek bir yıldız görünüyor. İki reis de ona bakıyor.'],
      [N, 'Leyla Nejat’la mutfakta. Sofrada iki reis ve sen. Fener sallanıyor.'],
      ['sahin', 'Yarın ezanda masa kurulacak. Ferit’in gazinosunda. Ferit masada. Babasının sandalyesi de. Tespih masada. Racon belli: ya hırsız ya sen.'],
      ['kadir', 'Bu masada sen konuşacaksın {evlat}. Ben değil. Şahin değil. Biz yirmi yıl konuşmadık; yarın da susacağız. Konuşan sen olacaksın.'],
      [N, 'Şahin Reis paltosunun iç cebine, tespih orada mı diye, bir kere dokunuyor.', 'tespih_sahinde'],
      [N, 'Tespih altı gündür senin boynunda. Çıkarsan üşüyeceksin gibi.', 'tespih_boynunda'],
      [N, 'Tespih altı gündür vestiyerde, on bir numarada. Yarın biri onu askıdan alıp masaya koyacak.', 'tespih_vestiyerde'],
      [N, 'Kadir Baba cevizi muşambanın üstünde Şahin Reis’e doğru yuvarlıyor. Ceviz tabağa çarpıp duruyor. Şahin Reis almıyor. Ama geri de itmiyor.'],
      ['sahin', 'Yirmi yıl önce o masada Kadir’in arkasında kimse yoktu. Ben vardım, karşısında. Yarın o masada nerede oturacaksın? Bunu seç. Oturduğun yer, sözünün kime ait olduğunu söyler.'],
      [N, 'İki reis bekliyor. Yarın masada nerede oturacaksın?']],
      ipucu: 'On iki yıldır bir adamın arkasında durdun. Yarın bir masada oturacaksın. Nereye oturduğun, iki ailenin seni nasıl hatırlayacağını belirler: bir sağ kol, bir hakem ya da bir yol arkadaşı.',
      choices: [
        { t: '“Kadir Baba’nın arkasında. On iki yıldır olduğum yerde.”', to: 'j6r', set: 'kadir_arkasi', guven: { kadir: +1 } },
        { t: '“Ortada. İki reisin arasında. Kimsenin tarafında değil.”', to: 'j6r', set: 'ortada', guven: { sahin: +1 } },
        { t: '“Leyla’nın yanında. Masanın bir kenarında.”', to: 'j6r', set: 'leyla_yaninda', guven: { leyla: +1, kadir: -1 } }] },

    j6r: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Arkamda. On iki yıl; bir gün daha. Ama yarın arkamda durduğunu herkes bilecek. Bu sefer görünmeyen göz değil.”', 'kadir_arkasi'],
      [N, 'Şahin Reis kaşlarını kaldırıyor. “Ortada. Racon bunu bilmez. Ama racon da yaşlandı.” Kadir Baba “yaşlandı” kelimesine gülümsüyor.', 'ortada'],
      [N, 'Kadir Baba’nın yüzünde bir şey kapanıyor, Şahin Reis’inkinde bir şey açılıyor. “Kenarı” diyor Şahin Reis. “Kenarda oturan, kalkıp gitmesi en kolay olandır.”', 'leyla_yaninda'],
      [N, 'İki reis kalkıyor. Bahçe kapısında Şahin Reis elini uzatıyor, Kadir Baba sıkıyor. Kısa. Kimse görmüyor. Bir sen.'],
      [N, 'Mutfaktan elleri unlu Leyla çıkıyor. Nejat ona börek açmayı öğretmeye çalışmış, sonuç şüpheli. “Yürüyelim mi?”']],
      next: 'j7' },

    // ---------- Yokuş, gece: Leyla ----------
    j7: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Son gece. Yokuşta lambalar, ıslak taşlar, yarım tabela. Altı gece önce bu yokuşu ilk kez birlikte inmiştiniz. Leyla “yirmi yılın en uzun yokuşu” demişti.'],
      [N, 'Bu sefer ayakkabıları ayağında. Adımlarınız aynı anda düşüyor. Bu sefer kimse değiştirmiyor.'],
      [N, 'Kumru’da gün batarken onu öpmüştün. Leyla yürürken arada bir dudağının kenarına dokunuyor.', 'opucuk'],
      [N, 'Kumru’da el ele denize bakmıştınız. Şimdi elin zaten onun elinde. Ne zaman tuttun, ikiniz de bilmiyorsunuz.', 'el_ele'],
      [N, 'Kumru’da “ezandan sonra” demiştin. Leyla yürürken arada bir sana bakıyor, ezanı sayar gibi.', 'geri_cekil'],
      [N, 'Bir pencereden eski şarkılar programı taşıyor, spiker bir isim söylüyor: Mualla. Sonra ud. İkiniz de duruyorsunuz. Mavi Körfez değil ama aynı ses.'],
      ['leyla', 'Babam yarın masadan sonra beni Avrupa’ya geri yolluyor. Öğle vapuruyla. Bilet hazır. Dedi ki, bu semt sana göre değil. Annene de göre değildi.'],
      ['leyla', 'Ferit söylemişti, değil mi? Barış bozulursa Şahin Bey kızını Avrupa’ya gönderir. Barış bozulmasa da gönderiyormuş. Ferit bir şeyi bilmiyordu: babam beni her durumda kurtarmak istiyor.'],
      [N, 'Leyla bir duvarın dibine eğiliyor. Altı gece önce mendil örttüğü kedi yavrusu; büyümüş, kuru, tombul. Parmağını koklayıp mırlıyor.'],
      ['leyla', 'Yaşamış. Bir mendil yetmiş. Bazen bir mendil yeter.'],
      [N, 'Yavru Leyla’nın bağcığıyla oynuyor. Leyla gülüp bağcığı çekiyor, yavru peşinden koşuyor. Bir dakika boyunca dünyada ne masa var, ne ezan, ne vapur.'],
      [N, 'Leyla doğrulup sana dönüyor. Lambanın altında, kulaklarında Mualla Hanım’ın küpeleri.'],
      ['leyla', 'Bana bir şey söyle. Yarın masadan sonra ne olacak? Ben öğle vapurunda mı olacağım? Söyle. İlk ben bileyim.']],
      ipucu: 'Bir kadına kal demek, git demek ya da birlikte gidelim demek: üçü de bir sevgi cümlesi olabilir. Hangisinin hangisi olduğunu ezan söyleyecek.',
      choices: [
        { t: '“Kal. Bu semt sana göre değilse, semti sana göre yaparız.”', to: 'j7r', set: 'kal_dedi', guven: { leyla: +1, sahin: -1 } },
        { t: '“Gitmek istiyorsan git. Ben iskelede el sallarım. Ama dönersen ben buradayım.”', to: 'j7r', set: 'git_dedi', guven: { sahin: +1 } },
        { t: '“Öğle vapuruna değil. Ezandan sonra ilk motora. İkimiz.”', to: 'j7r', set: 'birlikte_gidelim', guven: { leyla: +1, kadir: -1 } }] },

    j7r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla gülüyor: “Semti bana göre mi? Bu yokuşu düzleştirebilir misin?” Sonra ciddileşiyor: “Kalırım. Babamın biletini yırtarım. Ama ezandan sonra. Ezana kadar onun kızıyım.”', 'kal_dedi'],
      [N, 'Leyla sana bakıyor, gözleri kuru. “Dönersem. İyi kelime. Ama dönmek için önce gitmek gerekir. Gitmek istiyor muyum, bilmiyorum.”', 'git_dedi'],
      ['leyla', 'El sallarsan bakmam. Bilerek. Bakarsam inerim.', 'git_dedi'],
      [N, 'Leyla’nın gözleri büyüyor, elini sıkıyor. “İlk motor. Kumru’ya mı? Mualla Hanım bize gül sulatır.” Sonra duruyor: “Ciddi misin?”', 'birlikte_gidelim'],
      [N, 'Cevap vermiyorsun. Leyla cevabı yüzünden okuyor. Floransa’da bir yüzün nasıl kırıldığına baktı; nasıl karar verdiğini de bilir.', 'birlikte_gidelim'],
      [N, 'Yokuşun yarısında Leyla iskeleye bakıyor. Beyaz Körfez yanmış iskelede ışıl ışıl. Leyla başını çeviriyor, bir daha bakmıyor.'],
      [N, 'Gazinonun önünde duruyor. Küpelerden birine dokunuyor. “Yarın. Ezan.” Sonra konağa doğru iniyor.'],
      [N, 'Gece yarısı gazino karanlık, ama salonun penceresinde bir ışık yanıp sönüyor. Ferit’in adamları mı? Cevdet mi?']],
      next: 'j8' },

    // ---------- Karanlık salon ----------
    j8: { set: 'gazino', mood: 'gece', on: ['nejat'], lines: [
      [N, 'Salon karanlık, ay ışığı içeri vuruyor. Ortadaki masanın başında oyma, maun sandalye.'],
      [N, 'Nejat elinde fenerle arkanda fısıldıyor: “Ferit’in adamları akşam gitti. Sabah dörtte gelecekler. Masayı kuracaklar. Benim salonumda.”'],
      [N, 'Cevdet kanatlarını çırpıyor. İki gündür kimse yem vermemiş. Ferit’in adamları papağanı mobilya sanmış.'],
      [N, 'Cevdet seni görünce başını yana yatırıyor, alçak sesle: “Hoş geldin.”'],
      [N, 'Yem kabı boş. Barış gecesi içine tespih gömülmüştü. Şimdi birkaç kabuk ve bir tüy.'],
      [N, 'Oyma sandalye ay ışığında. Kara Cemil’in sandalyesi. Ferit ya kırk bir yıl saklamış ya bulup cilalatmış.'],
      [N, 'Masada örtü, sürahiler, hokka. Lacivert mendil yok. Tespihin yeri boş.'],
      [N, 'Nejat feneri masada gezdiriyor. Masa bir karış kaydırılmış; avizenin altından pencereye doğru. Ve Kadir Baba’nın sandalyesi sırtı kapıya dönük.'],
      ['nejat', 'Kapıya dönük. Kadir Bey sırtını kapıya vermez, biliyorsun. Ferit bunu bilerek yaptı. Kadir Bey’in sandalyesini kapıya sırtı dönük koydu.'],
      [N, 'Pikabın kapağı kapalı, Mualla Hanım’ın plağı içinde. Ferit’in adamları ona dokunmamış.'],
      [N, 'Ezana beş saat. Kafeste aç bir kuş, masada bir babanın sandalyesi, bir karış kaymış bir masa. Ne yapıyorsun?'],
      [N, 'Masanın yeri değişirse Kadir Baba ilk kez sırtı kapıya oturur. Bu semtte sırtını kapıya veren adam, gücünü kaybetmiş adamdır. Ferit bunu biliyor.']],
      ipucu: 'Bir salon bir gece önceden hazırlanır. Aç bir kuşa yem vermek, bir sandalyenin altına bakmak ya da bir masayı eski yerine çekmek: her biri ezanda başka bir şeyi senin tarafına geçirir.',
      choices: [
        { t: 'Kafesi aç, Cevdet’e avucundan yem ver; alnını avucuna dayamasını bekle', to: 'j8r', set: 'cevdet_dost', guven: { leyla: +1 }, toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Oyma sandalyenin önüne diz çök, altına bak', to: 'j8r', set: 'sandalye_bakti', guven: { kadir: +1 } },
        { t: 'Nejat’la masayı tut, bir karış geri, avizenin tam altına çek', to: 'j8r', set: 'masayi_duzeltti', guven: { sahin: +1 } }] },

    j8r: { set: 'gazino', mood: 'gece', on: ['nejat'], lines: [
      [N, 'Kafesi açıyorsun. Cevdet avucundaki leblebiye, ekmeğe bakıp açgözlü açgözlü yiyor. Sonra alnını uzun uzun avucuna dayıyor; Mualla Hanım’a yaptığı gibi.', 'cevdet_dost'],
      ['nejat', 'Yarın sahne ışıkları yanmadan önce ona bir kere daha ver. Halam öyle yapardı. Uğur.', 'cevdet_dost'],
      [N, 'Sandalyenin altına bakıyorsun. Oturağın altına raptiyeyle bir zarf tutturulmuş. İçinde bir fotoğraf: sahnede, küpeli, genç bir Mualla. Arkasında: “Cemil’e. Bir gece için.”', 'sandalye_bakti'],
      [N, 'Ferit’in vapurdaki boş çerçevesinden çıkan fotoğraf bu. Babası yarın masada onu görsün diye koymuş. Zarfı yerinde bırakıyorsun.', 'sandalye_bakti'],
      [N, 'Masanın bir ucunu sen, öbürünü Nejat tutuyor. Bir, iki. Masa avizenin tam altına oturuyor. Kadir Baba’nın sandalyesini yüzü kapıya bakacak şekilde çeviriyorsun.', 'masayi_duzeltti'],
      ['nejat', 'Sabah dörtte gelip bakarlar. Düzeltirler. Belki düzeltmezler. Belki fark etmezler. Bir karış. Kim fark eder?', 'masayi_duzeltti'],
      [N, 'Fark eden biri olacak. Bir karışı kırk bir yıldır ölçen biri.', 'masayi_duzeltti'],
      [N, 'Gazinodan çıkmıyorsun, bir sandalyede bekliyorsun. Nejat mutfakta uyuyor. Saat dört. Kapı açılıyor.']],
      next: 'j9' },

    // ---------- Salon, sabaha karşı: bölüm sonu ----------
    j9: { set: 'gazino', mood: 'gece', on: ['ferit'], son: true, lines: [
      [N, 'Uykuyla uyanıklık arasında Cevdet’in alçak sesi: Mavi Körfez’in ilk notası. Sonra sessizlik. Sonra kapıda bir anahtar.'],
      [N, 'Ferit’in adamları girip avizenin bütün ampullerini yakıyor, sandalyeleri indiriyor. Seni görüp duruyorlar.'],
      [N, 'Sonra Ferit. Krem takım, tıraşlı, dinlenmiş; düğüne gelir gibi. Seni görünce gülümsüyor.'],
      ['ferit', 'Erken kalkan bir misafir. Ya da hiç yatmamış. Kadir Bey sizi iyi yetiştirmiş. Babam derdi ki, bir masaya en önce gelen, o masada en son kalkan olur.'],
      [N, 'Ferit masaya bakıyor: avizenin tam altında. Önce masanın ayağına, sonra sana bakıyor. Bir şey demeden yerinde bırakıyor.', 'masayi_duzeltti'],
      [N, 'Adamları sürahileri, hokkayı koyuyor, örtüyü düzeltiyor. Ferit sessiz bir orkestra şefi gibi başıyla işaret ediyor.'],
      [N, 'Ferit oyma sandalyeye yürüyor, oturmuyor. Cebinden bir kâğıt çıkarıp masaya, yüzü yukarı bırakıyor.'],
      [N, 'Maça kızı. Kırk bir yıllık, köşesi çentikli. Vapurda onun avucuna bıraktığın kâğıt.', 'karti_verdi'],
      [N, 'Eski bir kupa ikilisi. Yirmi yıl önce Şahin Reis’in Kadir Baba’nın yüzüne fırlattığı kâğıdın eşi. Ferit babasının destesini hiç atmamış.', '!karti_verdi'],
      [N, 'Ferit’e “dört gün düşüneyim” demiştin. Dört gün doldu. Cevabını bu kâğıdın üstünde bekliyor.', 'ferit_blof'],
      ['ferit', 'Ezanda bu masada üç kişi olacak. Bir hırsız. Bir hilekâr. Bir de ev sahibi. Hangisinin kim olduğunu siz söyleyeceksiniz. Ben dinleyeceğim. Babam da dinleyecek.'],
      [N, 'Ferit oyma sandalyeye oturuyor, yüzü kapıya dönük. Bacak bacak üstüne atıp bir kâğıt kayık katlamaya başlıyor.'],
      [N, 'Pencerede deniz hâlâ karanlık. Ama ufukta, adaların tarafında küçük bir ışık; bir motorun feneri, kırk bir yıllık bir yolu geri gelir gibi yaklaşıyor.', 'masaya_davet'],
      [N, 'Ezana bir saat. Kapıda ayak sesleri: Kadir Baba’nın ağır adımları, Şahin Reis’inkiler, sonra topuklar, Leyla. Masa kuruluyor. Son kez.'],
      [N, 'Olay şu: Ferit masaya ev sahibi olarak oturuyor ve elinde Kadir Baba’nın kırk bir yıllık hilesi var. Senin elinde ise yedi günde topladıkların.']],
      gelecek: 'Final bölümünde: Tespih Masada. Barış masası son kez kuruluyor; bir hırsız, bir hilekâr ve bir ev sahibi. Tespih masada. Kim aldı, kim yaktı, kim sattı? Elinde ne varsa onunla konuşacaksın. Ve ezanın son sesi bittiğinde, kimin yanında duracağını seçeceksin.' }
  }
};
