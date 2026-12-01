import { N } from '../_ortak.js';
import { komiser, yusuf, fehime } from './kadro.js';

// Son Vapur · 1. Sezon · Bölüm 9: "Rıza"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve sezon planı: docs/VAPUR_KANON.md.
// Yapı: Bebek, Ulubay köşkü, gece (Cemal’in odası: Rıza Kaptan’ın defteri, yirmi iki mektup; Bora gelir) ->
// çarşamba öğle: Kaptan Hayri’nin cenaze vapuru, salon -> güverte (karanfiller; Yusuf Reis ve Nazlı) -> kıç güvertesi
// (Nazlı, romanın son bölümü) -> Kadıköy iskelesi (tabut iner; Komiser son seferi duyurur) -> iskele çay bahçesinin
// önü, gün batımı (Metin) -> gece: romanın son cümlesi (bölüm sonu).
// MEKÂNLAR: yali (Bebek’teki Ulubay köşkü: Boğaz’a bakan eski bir ev; Cemal’in yirmi yıldır kilitli odası: tozlu
//   ödüller, deri koltuk, maun masa, perdesi hiç açılmamış pencere), vapur (cenaze vapurunun yolcu salonu), vapur_guverte
//   (aynı vapurun güvertesi; baş tarafta bayrağa sarılı tabut), iskele (Kadıköy iskelesi ve önü).
// Karakterler: yusuf, fehime, komiser (kadro.js).
//
// Önceki bölümlerden okunan bayraklar: sevim_oda_evet / sevim_oda_komiser / sevim_oda_hayir, sevime_defter, defter_sordun,
//   son_sozler, bora_gercek / bora_yarim, boraya_inandin, karanfil_aldin / fehimeyi_soyledin / nazliya_eposta,
//   ece_aradin8, metinle_kaldin, yokusta_opustun, cenazeyi_bekle / nazliyi_cagirin / savciya_git, nazliya_soyledin,
//   lale_bolum, kemal_vakif, nazli_git.
// Bu bölümün bayrakları (10. bölüm kullanır):
//   defteri_actin / son_mektup / ilk_mektup        Cemal’in odasında önce neyi açtın
//   defter_komisere / defter_nazliya / defter_sende   defter ve mektuplar ne olacak
//   bora_okudu / bora_gitti / bora_tanik           gece gelen Bora
//   cenaze_nazli / cenaze_metin / cenaze_yusuf      cenaze vapurunda kimin yanında durdun
//   yusuf_soyledi / sen_soyledin / soylenmedi       Rıza Kaptan’ın son sözleri Nazlı’ya söylendi mi
//   bilek_sordun / kaptan_ne_dedi / mektuplari_soyledin   kıç güvertesinde Nazlı’ya ne dedin
//   canlandirma_sen / canlandirma_nazli / canlandirma_komiser   Komiserin son sefer canlandırması
//   ece_yaninda9 / kemal_yaninda9 / komiser_yaninda9   cenaze vapurunun salonunda kimin yanına geçtin
//   metine_soz / once_bitsin / iskelede_opustun     gün batımında Metin

export const cast = { komiser, yusuf, fehime };

export const bolum9 = {
  start: 'i1',
  nodes: {
    // ---------- Bebek, Cemal’in odası ----------
    i1: { set: 'yali', bolum: 'Bölüm 9 · Rıza', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Yirmi iki yıl önce bir kaptan son sayfasına bir cümle yazdı. Bu gece, bir ölünün çekmecesinde, o cümle seni bekliyor.'],
      [N, 'Bebek. Gece biri buçuk. Boğaz’a bakan eski bir ev; bahçesinde ıslak bir çam, iskelesinde bağlı bir sandal. Işıkların yalnızca biri yanık.'],
      [N, 'Kapıyı Sevim açıyor. Siyah bir sabahlık, saçları ilk kez topuz değil; omuzlarına dökülmüş, kır. Elinde pirinç bir anahtar, ucunda solmuş mavi bir kurdele.'],
      ['sevim', 'Geldin. Gel. Burada konuşamıyorum; yukarıda konuşuruz.'],
      [N, 'Merdivenler geniş, ahşap, halıyla kaplı. Duvarlarda Cemal’in ödülleri; çerçeveli afişler, bir başbakanla çekilmiş bir fotoğraf, bir kırmızı halı.'],
      [N, 'İkinci katın sonunda bir kapı. Koyu ceviz. Önünde, yerde, toz yok; biri bu kapının önünü yirmi yıl her gün silmiş, ama kapıyı hiç açmamış.'],
      [N, 'Sevim kapıyı açıyor. İçerisi naftalin ve eski kâğıt kokuyor. Bir masa, bir deri koltuk, perdesi hiç açılmamış bir pencere.'],
      [N, 'Rafta tozlu ödüller. Hepsinde aynı isim. Masanın üstünde tek bir şey: lastikle bağlanmış bir zarf yığını ve onun üstünde kahverengi, kalın, deri kaplı bir defter.'],
      [N, 'Kapağına kazınmış bir çapa. Mürettebat odasının sandığındaki çapaya benziyor; aynı el, aynı bıçak.'],
      [N, 'Seninle açacaktı. Sözünü bekleyemedi; yine de seni çağırdı. Kapının eşiğinde senden bir adım geride duruyor.', 'sevim_oda_evet'],
      [N, 'Komiserle açacaktı. Bekleyemedi. Şimdi yanında bir polis değil, bir gazeteci var; bunun farkında, ve bundan memnun gibi.', 'sevim_oda_komiser'],
      [N, 'Bir hafta bekle demiştin. Bir gün bile bekleyemedi. Bunu söylemiyor; yalnızca kapıyı senin için açık tutuyor.', 'sevim_oda_hayir'],
      [N, 'Kahverengi bir defter. Sevim avukatın bürosunda anlatmıştı: o kasım gecesi Cemal eve sırılsıklam geldi, elinde bir defterle.', 'sevime_defter'],
      [N, 'Yusuf Reis kahvede anlatmıştı: kalası en son o genç adam indi, paltosunun altında bir şey bastırarak.', 'defter_sordun'],
      [N, 'Masanın kenarında bir fotoğraf çerçevesi, yüzüstü kapatılmış. Sevim çerçeveye bakıyor, dokunmuyor. Sen de dokunmuyorsun.'],
      [N, 'Pencerenin perdesinin aralığından Boğaz’ın bir şeridi görünüyor. Bir şilep geçiyor; ışıkları perdenin kenarında bir an titreyip kayboluyor.'],
      ['sevim', 'Ben dokunmadım. Sen aç. Ben buradan bakarım.'],
      [N, 'Masanın üstündeki tozun içinde iki daire. Biri bir bardağın, biri bir defterin izi. Birisi burada, yıllarca, bir defteri açıp bir bardak çay içmiş.'],
      [N, 'Masanın başına geçiyorsun. Deri koltuğa oturmuyorsun; ayakta duruyorsun. Önünde bir defter, bir yığın zarf. Biri bir ölünün, öbürü bir başka ölünün.']],
      ipucu: 'Bu masada üç şey var: bir kaptanın son sayfası, bir yapımcının son mektubu, bir yapımcının ilk mektubu. Önce hangisini okursan, öbürlerini onun ışığında okuyacaksın.',
      choices: [
        { t: 'Defteri aç. Son sayfaya git.', to: 'i1a', set: 'defteri_actin', delil: 'riza_defteri' },
        { t: 'Zarfların en üstündekini, geçen perşembeninkini aç.', to: 'i1b', set: 'son_mektup' },
        { t: 'Zarfların en altındakini, 2004’ü aç.', to: 'i1c', set: 'ilk_mektup' }] },

    i1a: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Defteri açıyorsun. Sayfalar sararmış, kenarları kabarmış. Her sayfada bir yolcu; ad değil, bir hikâye.'],
      [N, '“Her sabah Kadıköy’de iner, akşam Karaköy’de biner; ama hiç aynı yere gitmez.” “Bir kadın her salı ağlar, her cuma güler; çarşamba ve perşembe yoktur.”'],
      [N, 'Yazı eğik, sıkışık, bir kaptanın eli. Bazı sayfalarda bir başka el: yuvarlak, çocukça, düzgün olmaya çalışan. Bir kız çocuğunun uydurduğu hikâyeler.'],
      [N, 'Her hikâyenin sonunda aynı işaret. Nokta ile virgül, birlikte. Kaptanın elinde de, kızın elinde de.'],
      [N, 'Son sayfa. Tarih: Kasım 2003. Perşembe. Yazı titrek; harfler satırdan kayıyor.'],
      [N, '“Bu gece bir genç adam vapuru kiraladı. Fırtınayı da kiraladığını sanıyor. İki sahne daha, diyor. Ben bir sahne bile göremiyorum; göğsüm sıkışıyor.”'],
      [N, '“Hayri’nin cebinde bir zarf var. Görmedim sanıyor. Gördüm. Kızmadım. Kirası var, iki çocuğu var. Ben de gençtim.”'],
      [N, '“Kızım iskelede bekliyor. Defterini getirmiştir. Bu hafta kimleri yazdı, merak ediyorum.”'],
      [N, '“Son vapur kimseyi beklemez; ben bekleyeceğim. Ona söyleyin; bitmedi, durdu;”'],
      [N, 'Son işaret. Nokta ile virgül. Ondan sonra hiçbir şey. Bir sayfanın beyazı.'],
      [N, 'Romanın son bölümünde Nazlı bu sayfayı hayal etmişti. Lale ezberden okumuştu. Bir genç adam vapuru satın aldı. Kızım iskelede bekliyor.', 'lale_bolum'],
      [N, 'Yusuf Reis’in kahvede söylediği son sözler. Söyle ona; bitmedi, durdu. Bir babanın, iki kere: bir kere bir tayfanın kulağına, bir kere bir defterin sayfasına.', 'son_sozler'],
      [N, 'Sevim arkanda. Okumamış; ama yüzünden okuyor. Elini ağzına götürüyor.'],
      ['sevim', 'Cemal bu defteri yirmi iki yıl okudu mu? Her perşembe, bu odada?'],
      [N, 'Defterin son sayfasının kenarı yumuşamış. Bir parmak izi, kahverengi, eski. Biri bu sayfayı defalarca açmış.'],
      [N, 'Sayfanın kenarında, kurşun kalemle, büyük ve eğri tek bir kelime. Sonradan eklenmiş; kaptanın eli değil. ÖZÜR.'],
      [N, 'Bir kelime. Bir noktası bile yok. Yirmi iki yıl bir adamın yazabildiği tek kelime, bir ölünün defterinin kenarında.']],
      next: 'i2' },

    i1b: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Lastiği çıkarıyorsun. En üstteki zarf. Üstünde Cemal’in kocaman harfleri: NAZLI ERK. Altında bir tarih, geçen perşembe. Bir de o cümle.'],
      [N, '“BU AKŞAM VAPURDA YÜZÜNE SÖYLEYECEĞİM”'],
      [N, 'Zarf kapalı değil. İçinde tek bir sayfa. Otel kâğıdı; avukatın bürosunda okuduğun mektubun kâğıdı.'],
      [N, '“NAZLI YİRMİ İKİ YILDIR SANA YAZIYORUM GÖNDEREMİYORUM BU SONUNCUSU BU AKŞAM VAPURDA SÖYLEYECEĞİM SONRA BU ZARFI YAKARIM”'],
      [N, '“BABANI BEN ÖLDÜRDÜM PARAYLA ÖLDÜRDÜM BİR SAHNE İÇİN”'],
      [N, '“ADINI JENERİĞE YAZAMADIM ÇÜNKÜ ADINI HER GÖRDÜĞÜMDE BABANI GÖRÜYORUM BU BİR ÖZÜR DEĞİL BİR AÇIKLAMA ÖZÜR DİLEMEYİ BİLMİYORUM”'],
      [N, '“YARIN HERKES BİLECEK SEN BU AKŞAM BİL”'],
      [N, 'İmza yok. Yalnızca bir C. Ve bir şey daha; sayfanın en altında, küçük, sanki başka bir gün eklenmiş.'],
      [N, '“DİZİNİN ADI SON VAPUR OLACAK YAZAN ADI YİNE BEN OLACAĞIM BUNU DA SÖYLEYECEĞİM KIZACAKSIN”'],
      [N, 'Sevim arkanda. Okuyor; omzunun üstünden. Nefesini tutuyor.'],
      ['sevim', 'Yüzüne söyleyecekmiş. O gece. Yirmi üçü yirmi ikide aradığı kişi.'],
      ['sevim', 'Söyleyebildi mi?'],
      [N, 'Bilmiyorsun. Masada bir telefon, bir çay, bir ödül. Bir kadın güverteden girer. Bir adam bir şey söyleyecektir. Hangisini önce söyledi? Adını mı, babasını mı?'],
      [N, 'Kızacaksın. Bir adam bir babayı öldürdüğünü itiraf ederken, aynı sayfada, adını yine vermeyeceğini de yazmış. İkisini birden. Bağırarak.'],
      [N, 'Mektup elinde titriyor. Bir adam bir itirafı yirmi iki yıl yazmış ve hiç göndermemiş. Bir gece yüzüne söylemeye karar vermiş. Ve o gece ölmüş.']],
      next: 'i2' },

    i1c: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Yığının en altından bir zarf çekiyorsun. Kenarları sararmış, köşesi kıvrık. Üstünde: NAZLI ERK. 2004.'],
      [N, 'İçinde tek bir sayfa. Kocaman, eğri, ama daha genç bir el. Harfler daha az bağırıyor; yine de hepsi büyük.'],
      [N, '“NAZLI ROMANINI OKUDUM ÇOK İYİ YAZIYORSUN BU YÜZDEN YAYIMLANAMAZ”'],
      [N, '“BABANIN DEFTERİ BENDE SON SAYFASINI SEN YAZMIŞSIN OKUMADAN NASIL YAZDIN BİLMİYORUM”'],
      [N, '“BİR GÜN SANA VERECEĞİM BİR GÜN HER ŞEYİ SÖYLEYECEĞİM BUGÜN DEĞİL”'],
      [N, 'Bugün değil. Yirmi iki zarf. Yirmi iki yıl. Her biri, bugün değil.'],
      [N, 'Sevim zarfların sayısını sayıyor; parmağıyla, dudaklarını kımıldatarak. Yirmi iki.'],
      ['sevim', 'Her yıl bir tane. Her kasımda. Ben her kasım bir hafta suskun olduğunu bilirdim; sebebini sormazdım.'],
      ['sevim', 'Her kasım bu odada bir mektup yazıyormuş. Ben aşağıda yemek bekliyormuşum.'],
      [N, 'Sevim gülüyor. Bir kahkaha değil; bir hıçkırığın gülüşe benzeyen başı.'],
      [N, 'Zarfların arasından bir başkası kayıyor. 2013. İçinde tek satır: “BUGÜN VAPURDA ÇAYI ELİ SAKAT BİR ADAM GETİRDİ TANIDIM SANKİ ADINI BİLMİYORUM”. Adını bilmiyormuş. On üç yıl sonra bir gazetecinin dosyasında okuyacakmış.'],
      [N, 'Bir adam bir romanı gömdü çünkü bir kız, okumadan, bir babanın son sayfasını yazmıştı. Ve adam o sayfayı, gerçeğini, bir çekmecede yirmi iki yıl sakladı.']],
      next: 'i2' },

    i2: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim deri koltuğa oturuyor. Yirmi yıldır kimsenin oturmadığı koltuk; içinden bir toz bulutu kalkıyor. Umursamıyor.'],
      ['sevim', 'Şimdi ne yapacağız? Bu defter bir ölünün. Bu mektuplar bir başka ölünün. Bunlar kimin?'],
      ['sevim', 'Komiser ister. Delil der. Haklı da.'],
      ['sevim', 'Ama bu defter o kızın babasının. Bu mektuplar o kıza yazılmış. Yirmi iki yıl sonra hâlâ gönderilmemiş.'],
      [N, 'Yarın Kaptan Hayri’nin cenazesi. Vapurla. Nazlı da binecek, bir kucak beyaz karanfille.'],
      [N, 'Bir kalem izi Nazlı’yı yirmi üçü yirmi dokuzda güvertede gösteriyor. Bir mektup Cemal’in o gece ona bir şey söyleyeceğini söylüyor.'],
      [N, 'Ve bir defter, bir babanın son sözlerini. Nazlı’nın hiç duymadığı sözleri.'],
      [N, 'Ona babasının ölümünü sen söylemiştin. Telefonda. Şimdi elinde onun kanıtı var.', 'nazliya_soyledin'],
      [N, 'Kemal Usta’nın anlattığı geliyor aklına: Sevim vakfın kendi payından kurulmasını istemiş. Başkanı o kadın olsun.', 'kemal_vakif'],
      [N, 'Sevim koltuğun kolundaki tozu parmağıyla siliyor. Altından koyu, parlak bir deri çıkıyor. Yirmi yıl önceki renk.'],
      ['sevim', 'Yirmi yıl bu odanın kapısının önünü sildim. İçeri girmedim. Toz içeride birikti; ben dışarıda.'],
      ['sevim', 'Sen karar ver. Ben otuz iki yıl karar vermedim. Bir gece daha vermesem de olur.']],
      ipucu: 'Bir defter bir delil, bir miras ya da bir sır olabilir. Kime verirsen, yarın vapurda o kişinin elinde bir şey değişecek.',
      choices: [
        { t: '“Komiser Feride’ye. Sabah ilk iş.”', to: 'i2a', set: 'defter_komisere', guven: { komiser: +1 } },
        { t: '“Nazlı’ya. Yarın vapurda. Babasının defteri ona ait.”', to: 'i2b', set: 'defter_nazliya', guven: { nazli: +1 } },
        { t: '“Bende kalsın. Perşembeye kadar.”', to: 'i2c', set: 'defter_sende' }] },

    i2a: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim başını sallıyor. Defteri ve zarfları bir naylon poşete koyuyor; bir mutfak poşeti, Komiserin poşetlerinden çok daha az resmi.'],
      ['sevim', 'Doğru olanı. Cemal doğru olanı hiç yapmadı. Ben de yapmadım. Biri yapsın.'],
      [N, 'Telefonunu alıp Komisere bir mesaj yazıyor. “Sabah sekiz. Bebek. Bir defter, yirmi iki mektup.” Gönderiyor. Cevap otuz saniyede geliyor: “Uyumuyordum.”'],
      [N, 'Sevim telefona bakıp ilk kez gülümsüyor. “Bu kadın da uyumuyor” diyor. “Bu hafta kimse uyumadı.”'],
      [N, 'Poşetin ağzını düğümlüyor. İki kere. Komiserin poşetlerinin ağzını katlayışı gibi değil; bir pazar poşetini bağlar gibi.']],
      next: 'i3' },

    i2b: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim uzun uzun sana bakıyor. Sonra defteri masadan alıp sana uzatıyor. İki eliyle.'],
      ['sevim', 'Ona sen ver. Ben veremem. Bana bakmaz; yirmi yıldır bana bakmadı. Ben de ona.'],
      ['sevim', 'Mektupları da al. Hepsi onun. Bir kadına yazılmış mektupları bir başka kadının çekmecesinde tutmak... Ben bunu yeterince yaptım.'],
      [N, 'Defter ağır. Zarflar hafif. İkisini birden taşıyorsun; bir el bir ölünün, bir el bir başka ölünün.'],
      [N, 'Komiser kızacak. Biliyorsun. Bir delil, bir şüphelinin eline. Ama bir babanın defteri, bir kızın eline.'],
      [N, 'Sevim kapıda duruyor. “Onu tanıyorum” diyor. “Yirmi yıl her perşembe kocamın arkasından vapura bindi. Bir kere bile bana bakmadı. Ama her seferinde benden önce kalası indi; bana yol açar gibi.”']],
      next: 'i3' },

    i2c: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Defteri montunun iç cebine koyuyorsun. Zarfları çantana. Sevim izin veriyor; bir şey sormuyor.'],
      ['sevim', 'Perşembeye kadar. Son sefer. Komiser bir canlandırma yapacakmış; duydum.'],
      ['sevim', 'O vapura bir kere daha bineceğim. Kocamın son gecesini bir kere daha oturacağım. Bu sefer telefonuma bakmadan.'],
      [N, 'Defterin ağırlığı göğsüne bastırıyor. Kapağındaki çapanın oyması kumaşın içinden bile hissediliyor.'],
      [N, 'Montunun iç cebi. Perşembe gecesi orada bir ölünün telefonu vardı. Dün bir noter kâğıdı. Bu gece bir kaptanın son sayfası.'],
      [N, 'Bu cep bir haftada bir dosyadan daha çok şey taşıdı.']],
      next: 'i3' },

    i3: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Aşağıdan bir kapı sesi. Ayak sesleri, hızlı, merdivenleri ikişer ikişer çıkan. Kapının eşiğinde Bora; nefes nefese, montu yarı giyilmiş.'],
      ['bora', 'Anne? Işık gördüm. Babamın odası. Yirmi yıl...'],
      [N, 'Odayı görüyor. Masayı, koltukta oturan annesini, senin elindekileri. Yüzü bembeyaz oluyor.'],
      ['bora', 'Ne bu? Ne buldunuz?'],
      [N, 'Avukatın asansörünün önünde ona gerçeği söylemiştin. Babanın mektubunda adın yok. Şimdi yirmi iki mektup var; hiçbirinde onun adı yok.', 'bora_gercek'],
      [N, 'Avukatın asansörünün önünde ona bir yalan söylemiştin. Seni korumak istediğini yazmış. Şimdi o yalanın bedeli, bir lastikle bağlı, bir masada duruyor.', 'bora_yarim'],
      [N, 'Adli Tıp’ın önünde ona inandığını söylemiştin. Bu gece de sana inanmanı istiyor gibi bakıyor.', 'boraya_inandin'],
      [N, 'Bora odanın içine bir adım atıyor. Sonra duruyor. Yirmi yıl bu kapının önünden geçmiş, bir kere bile tokmağa dokunmamış bir çocuk gibi.'],
      [N, 'Sevim oğluna bakıyor. Sonra mektuplara. Sonra sana. Kararı yine sana bırakıyor; bu gece ikinci kez.']],
      ipucu: 'Bora’ya bu odada bir şey göstermek bir yarayı açar ya da bir yalanı kapatır. Göndermek onu korur; tanık olmasını istemek ona bir yer verir.',
      choices: [
        { t: 'Mektuplardan birini ona uzat: “Oku. Babanı tanı.”', to: 'i3a', set: 'bora_okudu', toast: 'Bora mektubu iki eliyle aldı.' },
        { t: '“Bora, bu gece değil. Git uyu.”', to: 'i3b', set: 'bora_gitti' },
        { t: '“Perşembe son seferde ol. Kapıyı çaldığın saati herkesin önünde anlat.”', to: 'i3c', set: 'bora_tanik', guven: { komiser: +1 } }] },

    i3a: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Bora mektubu iki eliyle alıyor. Okuyor. Dudakları kıpırdıyor; büyük harfler, noktasız, bağırarak.'],
      [N, 'Bitiriyor. Bir daha okuyor. Sonra mektubu masaya bırakıp pencereye yürüyor; yirmi yıldır açılmamış perdeyi açıyor.'],
      [N, 'Toz. Sonra Boğaz. Karşıda Kandilli’nin ışıkları. Bir şilep geçiyor.'],
      ['bora', 'Benim adım yok. Hiçbirinde yok. Biliyordum.', 'bora_gercek'],
      ['bora', 'Seni korumak istediğini yazmış, demiştin. Yazmamış. Hiçbirinde yazmamış.', 'bora_yarim'],
      [N, 'Sana dönüyor. Kızgın değil; bu daha kötü. Yorgun, ve biraz da minnettar; bir yalan bile birinin onu düşündüğünü göstermiş.', 'bora_yarim'],
      ['bora', 'Ama bir şey var. Babam birine yirmi iki yıl özür dilemeye çalışmış. Beceremeden. Bağırarak.'],
      ['bora', 'Bana hiç dilemedi. Ama demek ki biliyormuş, nasıl denendiğini. Bu bile bir şey.'],
      [N, 'Sevim kalkıp oğlunun yanına, pencereye gidiyor. Omzuna elini koyuyor. Bora başını annesinin omzuna yaslıyor; otuz bir yaşında, bir çocuk gibi.']],
      next: 'i4' },

    i3b: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Bora bir an itiraz edecek gibi oluyor. Sonra annesinin yüzünü görüyor. Susuyor.'],
      ['bora', 'Bu gece değil. Peki. Bu ailede her şey hep bu gece değil.'],
      [N, 'Kapının eşiğinde duruyor. Gitmiyor hemen. Odaya bir kere daha bakıyor; babasının koltuğuna, annesine.'],
      ['bora', 'Anne, yarın cenazeye geliyor musun? Ben geleceğim. Kaptan bana parasız tanıklık edecekti. Bir kere bile “Bora” demeden.'],
      [N, 'Sevim başını sallıyor. Bora merdivenlerden iniyor; bu sefer ikişer ikişer değil, tek tek.']],
      next: 'i4' },

    i3c: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Bora sana bakıyor. Sonra annesine. Sonra yeniden sana.'],
      ['bora', 'Herkesin önünde. Kapıyı çaldığım saati. Cevap gelmediğini.'],
      ['bora', 'Babamın sesini duymadığımı. Duymadım çünkü... çünkü artık yoktu.'],
      [N, 'Sesi kırılıyor. Ama kaçmıyor. Kapının eşiğinde, dimdik duruyor.'],
      ['bora', 'Gelirim. Anlatırım. Kaptan bana tanıklık edecekti; ben de ona edeyim. Ölü tanık, diri tanık. Fark etmez.'],
      [N, 'Sevim oğluna bakıyor. Uzun. Sonra çok alçak bir sesle bir şey söylüyor; yalnızca senin duyabileceğin kadar: “Babasına benzemiyor. İyi ki.”']],
      next: 'i4' },

    // ---------- Cenaze vapuru ----------
    i4: { set: 'vapur', mood: 'gece', on: ['nazli', 'metin', 'yusuf', 'kemal'], lines: [
      [N, 'Çarşamba. Öğle. Karaköy iskelesi. Bir vapur ayrılmış; Nilüfer Hanım değil, daha yeni, daha büyük, adı Kaptan Hayri’nin hiç kullanmadığı bir vapur.'],
      [N, 'Baş tarafta bir tabut. Üstünde bir bayrak. Bayrağın üstünde apoletli, solmuş bir kasket. Sudan çıkarılmış, kurutulmuş; biraz büzüşmüş.'],
      [N, 'Kalasın başında bir adam bir çelenk tutuyor. Üstünde şirketin adı, altında küçük harflerle bir ad: Hayri Kaya. Kırk yıl. Bir kurdele.'],
      [N, 'Salon dolu. Şehir hatlarının eski kaptanları, emekli tayfalar, Karaköy’ün simitçileri, bir iki gazeteci, bir iki meraklı.'],
      [N, 'Kemal Usta bir köşede, termosuyla. Çay ocağı yok; termosun kapağına çay doldurup kaptanlara uzatıyor. Kimse reddetmiyor.'],
      [N, 'Yusuf Reis cam kenarında, bastonuna dayanmış. Yirmi iki yıldır bir vapura binmemiş. Bugün binmiş. Yüzü pencerede, deniz yüzünün üstünde.'],
      [N, 'Metin ayakta, Yusuf Reis’in yanında. Tulum yok; siyah bir gömlek, ödünç bir ceket. Elinde sargı yok artık; avucunda pembe bir yara.'],
      [N, 'Ece bir sırada, siyah, topuksuz ayakkabılarla. Ses çıkarmadan yürüyor; bunu dün kendisi söylemişti.', 'ece_aradin8'],
      [N, 'Ve sobanın yeri olmayan bu salonda, en öndeki sırada, bir kucak beyaz karanfille: Nazlı.'],
      [N, 'Dün iskelede bir karanfil almıştın. Nazlı seninkinin yanına bir tane daha koymuştu. İkisi de cebinin içinde, biraz ezik.', 'karanfil_aldin'],
      [N, 'Dün iskelede ona Fehime Teyze’nin adını söylemiştin. Şimdi Fehime Teyze arka sırada, filesiyle. Nazlı ona doğru bir karanfil uzatıyor; Fehime Teyze alıyor, gözünü kırpmadan.', 'fehimeyi_soyledin'],
      [N, 'Komiser Feride en arkada, kapının yanında. Yanında durmayın, demişti. İnsanlar sizi benimle görünce susuyor.', 'cenazeyi_bekle'],
      [N, 'Komiser Feride en arkada, kapının yanında. Gözü salonda, bir yüzden bir yüze geziyor.', '!cenazeyi_bekle'],
      [N, 'Kalasın başında Bora bir an duruyor; annesine kolunu uzatıyor. Sevim alıyor. Bir hafta önce Karaköy’de kolunu kimseye vermeyen kadın.'],
      [N, 'Vapur düdüğünü çalıyor. Uzun, kalın. Bütün iskele susuyor. Kalas kalkıyor. Karaköy uzaklaşıyor.'],
      [N, 'Sevim ve Bora salonun ortasında, yan yana. İlk kez. Sevim’in eldivenli eli Bora’nın kolunda.'],
      [N, 'Nerede duracaksın?']],
      ipucu: 'Bir cenazede kimin yanında durduğun, kimin acısına tanık olacağını belirler. Bir katilin, bir sevgilinin, bir babanın.',
      choices: [
        { t: 'Nazlı’nın yanına otur.', to: 'i4a', set: 'cenaze_nazli', guven: { nazli: +1 } },
        { t: 'Metin’in yanına git, ayakta dur.', to: 'i4b', set: 'cenaze_metin', guven: { metin: +1 } },
        { t: 'Yusuf Reis’in yanına, cam kenarına otur.', to: 'i4c', set: 'cenaze_yusuf' }] },

    i4a: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Yanına oturuyorsun. Nazlı başını çevirmiyor. Karanfillerin sapını avucunda tutuyor; bir sap kırılmış, onu düzeltmeye çalışıyor.'],
      ['nazli', 'Geldin. İyi. Bu hafta hep yanıma oturdun. Perşembe gecesi de.'],
      [N, 'Perşembe gecesi Karaköy’de, sobanın yanında. Dosyasını sana emanet etmişti. Şimdi bir kucak karanfili emanet edecek gibi duruyor.', 'nazli_yaninda'],
      [N, 'Perşembe gecesi yanına oturmamıştın. Şimdi, bir hafta sonra, bir cenazede oturuyorsun. Bunu biliyor; gülümsüyor.', '!nazli_yaninda'],
      ['nazli', 'Babamın cenazesinde Kaptan bir kucak karanfil getirdi. Bana bakmadı. Tabutun üstüne bıraktı, gitti.'],
      ['nazli', 'Ben de ona bakmayacağım. Bırakıp gideceğim. Ödeşeceğiz.'],
      [N, 'Sesi düz. Ama karanfillerin sapını tutan parmakları bembeyaz.'],
      [N, 'Arka sıradan bir koku geliyor. Mandalina. Fehime Teyze filesini açmış.']],
      next: 'i5' },

    i4b: { set: 'vapur', mood: 'gece', on: ['metin'], lines: [
      [N, 'Metin’in yanına gidiyorsun. Ayakta, cam kenarında. Omuzların değiyor.'],
      [N, 'Metin sana bakmıyor; denize bakıyor. Ama elini, ödünç ceketin cebinden çıkarıp seninkinin yanına, camın kenarındaki demire koyuyor.'],
      ['metin', 'Kırk yıl. Bu suyun üstünde. Şimdi bir kere daha geçiyor; yatarak.'],
      ['metin', 'Bana ilk düdüğü o çaldırdı. On iki yaşındaydım. Babam kovulmuştu ama Kaptan beni köşke çağırdı. “Çal” dedi. Çaldım.'],
      ['metin', 'Sonra bana bir tane simit aldı. Kimseye söyleme, dedi. Kimseye söylemedim. Şimdi sana söylüyorum.'],
      [N, 'Simit. Bütün bu hafta. Bir adam bir çocuğa bir simit almış, yıllar sonra o çocuk bir kapının önünde bir simit poşetiyle beklemiş.', 'metinle_kaldin'],
      [N, 'Metin’in eli demirin üstünde seninkine kayıyor. Parmakları parmaklarının arasına giriyor. Kimse görmüyor; herkes tabuta bakıyor.']],
      next: 'i5' },

    i4c: { set: 'vapur', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Yusuf Reis’in yanına oturuyorsun. Yaşlı adam başını çevirmiyor ama bastonunu sol eline alıp sağ tarafını sana açıyor.'],
      ['yusuf', 'Yirmi iki yıl. Bir vapura binmedim. Bugün bindim; onu uğurlamak için.'],
      ['yusuf', 'Dün gece aradım onu. Ölmüş adamı. Telefonu çaldı çaldı. Bir şey söyleyecektim. Affettim de diyecektim, affetmedim de.'],
      ['yusuf', 'İkisini birden diyecektim. Çünkü ikisi de doğru.'],
      [N, 'Bastonunun çapa biçimindeki sapını avucunda sıkıyor. Camın dışında deniz, gri, sakin. Haydarpaşa’nın açığı.'],
      ['yusuf', 'Burası. Motorun durduğu yer. Perşembe gecesi. Yirmi iki yıl önce de bir kaptan burada göğsünü tuttu.'],
      [N, 'Salonun öbür ucunda, en öndeki sırada, bir kucak beyaz karanfil. Yusuf Reis oraya bakıyor. Yirmi iki yıl sonra ilk kez.']],
      next: 'i5' },

    // ---------- Güverte: karanfiller ----------
    i5: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf', 'metin'], lines: [
      [N, 'Haydarpaşa’nın açığında vapur yavaşlıyor. Motor duruyor; bu sefer arızadan değil, saygıdan. Bir dakikalık sessizlik.'],
      [N, 'Haydarpaşa’nın açığı. Bir hafta önce burada bir motor öksürmüş, iki kere, susmuştu. Şimdi aynı yerde, bu sefer bilerek, susuyor.'],
      [N, 'Herkes güverteye çıkıyor. Tabutun etrafında bir halka. Rüzgâr hafif; bayrağın ucu kalkıp iniyor.'],
      [N, 'Eski kaptanlardan biri bir şey okuyor; sesi rüzgârda dağılıyor. Sonra herkes bir çiçek atıyor denize. Kasımpatı, karanfil, okaliptüs.'],
      [N, 'Nazlı korkuluğun önünde. Karanfilleri teker teker suya bırakıyor. Atmıyor; bırakıyor. Her birinin suya değişini izliyor.'],
      [N, 'Yusuf Reis bastonuyla, ağır ağır, korkuluğa yaklaşıyor. Nazlı’dan iki adım ötede duruyor. Nazlı onu fark ediyor; yüzünde bir tanıma.'],
      ['nazli', 'Yusuf Amca.'],
      [N, 'Yirmi iki yıl. Bir çocuğun, babasının tayfasına söylediği ad.'],
      [N, 'Yusuf Reis bir şey diyecek. Ağzını açıyor. Kapatıyor. Gözü sana kayıyor; bir izin, bir yardım ister gibi.'],
      [N, 'Rıza Kaptan’ın son sözleri. Söyle ona; bitmedi, durdu. Yusuf Reis yirmi iki yıl söyleyemedi.'],
      [N, 'Defterin son sayfasında, titrek bir elle, aynı sözler. Montunun iç cebinde.', 'defter_sende'],
      [N, 'Defterin son sayfasında, titrek bir elle, aynı sözler. Çantanda; Nazlı’ya vermek için getirdiğin defterde.', 'defter_nazliya'],
      [N, 'Nazlı’nın elinde son bir karanfil. Bırakmıyor. Bekliyor; bir şey bekliyor ama ne beklediğini bilmiyor.']],
      ipucu: 'Bir babanın son sözleri yirmi iki yıldır bir tayfanın ağzında bekliyor. Onu konuşturursan bir şey açılır; sen söylersen bir şey kırılır; susarsan bir şey sürer.',
      choices: [
        { t: 'Yusuf Reis’in koluna dokun, başınla Nazlı’yı göster: “Söyleyin.”', to: 'i5a', set: 'yusuf_soyledi', guven: { metin: +1 } },
        { t: 'Kendin söyle: “Babanın son sözleri. Söyle ona; bitmedi, durdu.”', to: 'i5b', set: 'sen_soyledin', guven: { nazli: +1 } },
        { t: 'Bir şey söyleme. Bu anı onların olarak bırak.', to: 'i5c', set: 'soylenmedi' }] },

    i5a: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf'], lines: [
      [N, 'Yusuf Reis’in koluna dokunuyorsun. Başınla Nazlı’yı gösteriyorsun. Yaşlı adam bir an sana bakıyor, sonra derin bir nefes alıyor.'],
      ['yusuf', 'Kızım.'],
      [N, 'Nazlı ona dönüyor. Kızım. Yirmi iki yıl önce bir kalasın üstünden koşarak geçen bir tayfanın söyleyemediği kelime.'],
      ['yusuf', 'Baban o gece bana bir şey söyledi. Köşkte. Gözlerini kapamadan önce.'],
      ['yusuf', '“Kızım iskelede mi?” dedi. “Evet kaptanım” dedim. “Defteriyle.”'],
      ['yusuf', '“Söyle ona” dedi. “Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”'],
      ['yusuf', 'Söylemedim. Yirmi iki yıl. Kalası koşarak indim, yanından geçtim. Korktum. Özür dilerim.'],
      [N, 'Nazlı hiçbir şey söylemiyor. Elindeki son karanfil parmaklarının arasından kayıyor; korkuluğun üstünden düşüyor, suya değiyor.'],
      [N, 'Sonra Nazlı’nın yüzü kırılıyor. Bir sahne gibi değil; bir cam gibi. Sessizce, ortasından.'],
      [N, 'Yusuf Reis bastonunu bırakıp ona kollarını açıyor. Nazlı yirmi iki yıl sonra bir tayfanın göğsüne başını gömüyor. Kimse bakmıyor; herkes bakıyor.'],
      [N, 'Metin babasının arkasında, bastonu yerden alıyor. Sana bakıyor. Gözleri dolu.']],
      next: 'i6' },

    i5b: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf'], lines: [
      [N, 'Nazlı’nın yanına gidiyorsun. Alçak sesle söylüyorsun. Babanın son sözleri. Söyle ona; bitmedi, durdu.'],
      [N, 'Nazlı sana bakıyor. Anlamıyor. Sonra anlıyor; yüzü yavaşça, bir sayfanın çevrilişi gibi değişiyor.'],
      ['nazli', 'Kim söyledi bunu? Kimden duydun?'],
      [N, 'Yusuf Reis’e bakıyorsun. Nazlı senin bakışını takip ediyor. Yaşlı adam başını eğiyor.'],
      ['yusuf', 'Bana söyledi. Sana söylemem gerekiyordu. Söyleyemedim.'],
      [N, 'Nazlı elindeki son karanfile bakıyor. Sonra korkuluğun üstünden uzatıp suya bırakıyor. Karanfil batmıyor; yüzüyor, vapurun yanından kıç tarafına doğru kayıyor.'],
      ['nazli', 'Bitmedi, durdu.'],
      [N, 'Tekrar ediyor. Bir kere daha. Sonra gözlerini kapatıyor ve sesi olmayan bir şey söylüyor; dudakları kıpırdıyor, bir noktalı virgülün şeklini çiziyor gibi.'],
      [N, 'Bunu sen söyledin. Bir gazeteci, bir tayfanın yirmi iki yıl taşıdığı bir cümleyi bir kadına verdi. Doğru muydu? Bilmiyorsun. Ama söylendi.']],
      next: 'i6' },

    i5c: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf'], lines: [
      [N, 'Bir şey söylemiyorsun. Bir adım geri çekiliyorsun.'],
      [N, 'Yusuf Reis Nazlı’ya bakıyor. Bir süre. Sonra elini uzatıp onun elindeki karanfilin sapına dokunuyor. Hiçbir şey söylemeden.'],
      [N, 'Nazlı karanfili ona veriyor. Yusuf Reis onu suya bırakıyor. İkisi birlikte, suyun üstünde yüzen karanfile bakıyor.'],
      [N, 'Bir şey söylenmedi. Yirmi iki yıl daha söylenmeyecek belki. Ama bir karanfil iki el arasından geçti.'],
      [N, 'Komiser kapının yanından sana bakıyor. Bir şey diyor gibi: bazen susmak da bir tanıklıktır. Ya da sana öyle geliyor.'],
      [N, 'Karanfil vapurun yanından kıç tarafına kayıyor. Pervanenin köpüğüne karışıyor. Bir an beyaz bir nokta, sonra hiçbir şey.']],
      next: 'i6' },

    // ---------- Kıç güvertesi: romanın son bölümü ----------
    i6: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Motor yeniden çalışıyor. Vapur Kadıköy’e dönüyor. Herkes salona iniyor; Nazlı kıç güvertesinde kalıyor. Seni başıyla çağırıyor.'],
      [N, 'Kıç güvertesi. Pervanenin çıkardığı köpük, beyaz bir yol gibi arkada uzanıyor. Martılar köpüğün üstünde.'],
      [N, 'Nazlı paltosunun iç cebinden kahverengi bir zarf çıkarıyor. Üstünde aynı el: Okuyucuya. Bu sefer altında bir satır daha: Son bölüm.'],
      ['nazli', 'Söz vermiştim. Romanın son bölümü. Yirmi iki yıl Lale’den başka kimse okumadı.'],
      ['nazli', 'Kaptanın son gecesi. Ben iskeledeyken. Hayal ettiğim gibi.'],
      [N, 'Zarfı alıyorsun. Ağır değil. Belki on sayfa.'],
      [N, 'Elinde bir defter var. Babasının. Kendi el yazısıyla son sayfası, onun hayal ettiğinin aynısı. Ona şimdi veriyorsun.', 'defter_nazliya'],
      [N, 'Nazlı defteri görüyor. Önce anlamıyor. Kapağındaki çapayı görünce bir an nefesi kesiliyor. İki eliyle alıyor; yirmi iki yıl önce, bir iskelede, bir kızın bekleyişiyle.', 'defter_nazliya'],
      ['nazli', 'Nerede... kimde...', 'defter_nazliya'],
      [N, 'Cemal’in çekmecesinde, diyorsun. Yirmi iki yıl. Nazlı defteri göğsüne bastırıyor; bir şey söylemiyor.', 'defter_nazliya'],
      [N, 'Bir martı köpüğün üstünden kalkıp korkuluğa konuyor. İki ayaklı. Nazlı ona bakıyor; bir an yüzünde bir hayal kırıklığı. Fikret değil.'],
      [N, 'Pervanenin köpüğü uzuyor. Kadıköy yaklaşıyor. Nazlı korkuluğa yaslanıyor; sırtı denize, yüzü sana.'],
      ['nazli', 'Bir şey soracaksın. Yüzünden okunuyor. Bu hafta hep bir şey sordun; sor.']],
      ipucu: 'Nazlı sana bir cevap borçlu olduğunu düşünüyor. Hangi soruyu sorarsan, yarın gecenin hangi kapısının açık kalacağını belirlersin.',
      choices: [
        { t: '“Pazar gecesi. Kaptanın bileğini tuttun mu?”', to: 'i6a', set: 'bilek_sordun', guven: { nazli: -1 } },
        { t: '“Kaptan sana tersanede ne söyledi? Gerçekten?”', to: 'i6b', set: 'kaptan_ne_dedi' },
        { t: '“Cemal sana yirmi iki mektup yazmış. Hiçbirini göndermemiş.”', to: 'i6c', set: 'mektuplari_soyledin', guven: { nazli: +1 } }] },

    i6a: { set: 'vapur_guverte', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'Nazlı’nın yüzü kıpırdamıyor. Sonra sağ elini kaldırıp sana gösteriyor. İnce, uzun parmaklar. Kısa kesilmiş tırnaklar.'],
      ['nazli', 'Tuttum. İfademde de söyledim. Bir dakika. Belki daha fazla.'],
      ['nazli', 'Islak bir bilek tutulmaz. Kaydı.'],
      [N, 'Sesi düz. Bir sahnenin satırı. Ama gözleri bir an elinden ayrılmıyor; sanki o eli ilk kez görüyormuş gibi.'],
      ['nazli', 'Bir dakika boyunca bir adamın bileğini tuttun mu hiç? Suyun içinde, halatların arasında, sana bakarken?'],
      ['nazli', 'Bir dakika uzundur. Bir romanın bir bölümü kadar.'],
      [N, 'Bir dakika. Bir romanın bir bölümü kadar. Bu cümleyi bir yerde daha duymuştun; Adli Tıp’ta, bir doktorun dosyasından. Bir dakikaya yakın.', 'doktora_bilek'],
      [N, 'Elini indiriyor. Paltosunun cebine sokuyor. Kâğıdın hışırtısı; aynı ses, Moda sahilinde de duymuştun.'],
      [N, 'Yarın gece, diyor. Son sefer. Ben de bineceğim. Bunu ifadesinde değil, sana söylüyor.']],
      next: 'i6x' },

    i6b: { set: 'vapur_guverte', mood: 'gergin', on: ['nazli'], lines: [
      ['nazli', 'Gerçekten mi? İfademde yazdım. Cemal’i kendisinin öldürdüğünü söyledi.'],
      [N, 'Sana bakıyor. Sen bir şey söylemiyorsun. Gazeteciliğin ilk dersi. Sus, karşındaki sessizliği doldurur.'],
      [N, 'Nazlı bu dersi senden önce almış. O da susuyor. Pervane köpürüyor. Bir martı çığlık atıyor.'],
      ['nazli', 'Peki. Bir şey daha söyledi.'],
      ['nazli', '“Rıza’nın kızı” dedi. “Ben sana bir şans vermek istiyorum. Git, kendin söyle. Ben arkandan gelirim. Söylemezsen ben söylerim.”'],
      ['nazli', 'Sonra kalbi tuttu. Bir sayfa uzattı bana. Almadım. Sonra kalas. Sonra su.'],
      [N, 'Bora bir kadının Kaptanın uzattığı kâğıdı almadığını görmüştü. Bunu ona kim anlattı? Kimse. Kendisi anlatıyor.', 'borayi_sikistirdin'],
      [N, 'Kendisi anlatıyor. Bir şans. Git, kendin söyle. Ama ifadesinde bu cümleler yok. İfadesinde bir katil kaptan ve bir intihar var.'],
      [N, 'Nazlı bunu senin yüzünde görüyor. Gülümsüyor; yorgun.'],
      ['nazli', 'Yarın gece. Son sefer. Belki söylerim. Belki ben de bir şans veririm kendime.']],
      next: 'i6x' },

    i6c: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı korkuluktan doğruluyor. Bir an hiçbir şey anlamıyor; ya da anlamak istemiyor.'],
      ['nazli', 'Mektup. Cemal mektup yazamazdı. Kâğıda bağırırdı.'],
      [N, 'Yirmi iki zarf, diyorsun. Her kasım bir tane. Her birinde aynı ad. Sonuncusunun üstünde: Bu akşam vapurda yüzüne söyleyeceğim.'],
      [N, 'Nazlı’nın eli korkuluğu kavrıyor. Parmakları bembeyaz.'],
      ['nazli', 'Bu akşam. Perşembe.'],
      ['nazli', 'Bana bir şey söyleyecekti. Telefonda “gel” dedi. “Sana bir şey söyleyeceğim.” Ben de...'],
      [N, 'Cümlesini bitirmiyor. Bitiremiyor. Bir cümleyi bitirmeden durdurmak; bu sefer işaret değil, nefes.'],
      ['nazli', 'Ben de yirmi yıldır söyleyeceği tek şeyin adım olduğunu sanıyordum. Adım. Jenerik. Işıkçıdan sonra.'],
      [N, 'Korkuluğa yaslanıp gözlerini kapatıyor. Pervanenin köpüğü onun arkasında, beyaz, uzun, bir kalas gibi.'],
      ['nazli', 'Yarın gece son sefer. Mektupları getir. Lütfen.'],
      [N, 'Lütfen. Bu hafta Nazlı Erk’in ağzından ilk kez çıkan kelime. Bir rica, bir yalvarma değil; bir kapının aralanışı.']],
      next: 'i6x' },

    // ---------- Salon: Kadıköy’e on dakika ----------
    i6x: { set: 'vapur', mood: 'gece', on: ['ece', 'kemal', 'komiser'], lines: [
      [N, 'Salona iniyorsun. Kadıköy’e on dakika. Salon sessiz; eski kaptanlar fısıltıyla konuşuyor, bir simitçi şapkasını dizine koymuş.'],
      [N, 'Ece sobası olmayan bir köşede oturuyor. Yanındaki yer boş; Nazlı için ayrılmış. Ece sana bakıyor, sonra boş yere, sonra yine sana.'],
      [N, 'Kemal Usta salonun ortasında, termosunun kapağına çay doldurup birine uzatıyor. Sonra bir başkasına. Kendi çayını hiç içmiyor.'],
      [N, 'Komiser kapının yanında, ayakta. Defteri kapalı. Elleri paltosunun ceplerinde. Herkese bakıyor; kimseye bakmıyormuş gibi.'],
      [N, 'Fehime Teyze arka sırada. Mandalina soyuyor; kabuğunu filesine koyuyor. Gözleri kapalı. Bir gözü açık.'],
      [N, 'Kıç güvertesinde Nazlı’yla konuştuğun, salondan görünmüş olmalı. Ece’nin bakışında bir soru. Kemal Usta’nın bakışında bir merak. Komiserin bakışında hiçbir şey; en çok o.'],
      [N, 'Elinde son bölümün zarfı. Cebinde, belki, bir defter. Kadıköy’e on dakika.']],
      ipucu: 'Bu salonda kimin yanına oturduğun, yarın gece o kişinin sana ne kadar yakın duracağını belirler. Bir oyuncu, bir çaycı, bir polis.',
      choices: [
        { t: 'Ece’nin yanına, Nazlı’nın boş yerinin öbür yanına otur.', to: 'i6y', set: 'ece_yaninda9', guven: { ece: +1 } },
        { t: 'Kemal Usta’nın yanına git; termosu tutmasına yardım et.', to: 'i6y', set: 'kemal_yaninda9' },
        { t: 'Komiserin yanına, kapıya git.', to: 'i6y', set: 'komiser_yaninda9', guven: { komiser: +1 } }] },

    i6y: { set: 'vapur', mood: 'gece', on: ['ece', 'kemal', 'komiser'], lines: [
      [N, 'Ece’nin yanına oturuyorsun. Ece kıpırdamıyor ama omzu omzuna hafifçe değiyor.', 'ece_yaninda9'],
      ['ece', 'Kıç güvertesinde ağladı mı? Hiç ağlamaz. Yirmi yıldır bir kere ağladığını görmedim.', 'ece_yaninda9'],
      ['ece', 'Yarın gece onun yanına oturacağım. Söz verdim. Ama elim seninkine yakın olacak; bunu da sana söz veriyorum.', 'ece_yaninda9'],
      [N, 'Topuksuz ayakkabılarının burnuyla yerdeki bir mandalina kabuğunu itiyor. Sessizce. Bir şey öğrenmiş birinin sessizliğiyle.', 'ece_yaninda9'],
      ['ece', 'Bir şey daha. Yarın gece güverteye çıkarsa, sen arkasından çık. Ben salonda kalırım; bu sefer sandala değil.', 'ece_yaninda9'],
      [N, 'Kemal Usta’nın yanına gidiyorsun. Termosu tutuyorsun; o kapağa çay dolduruyor. Bir kaptan, bir tayfa, bir simitçi; herkes bir yudum alıyor.', 'kemal_yaninda9'],
      ['kemal', 'Yarın son sefer. Bir çay ocağı kuracağım. Şirket izin vermese de. On yedi yıl son kez.', 'kemal_yaninda9'],
      ['kemal', 'O hanıma da çay vereceğim. Teşekkür eder. Her zaman teşekkür eder. Ben de bu sefer bir şey söyleyeceğim ona.', 'kemal_yaninda9'],
      [N, 'Ne söyleyeceğini sormuyorsun. Kemal Usta termosun kapağını kapatırken eli bir an titriyor.', 'kemal_yaninda9'],
      [N, 'Komiserin yanına gidiyorsun. Komiser sana bakmıyor. Kapının camından denize bakıyor.', 'komiser_yaninda9'],
      ['komiser', 'Yanımda durmayın demiştim. Yine de geldiniz.', 'komiser_yaninda9'],
      ['komiser', 'Yarın gece bir şey olacak. Bunu yirmi yıllık bir polis olarak değil, bir hafta boyunca sizi izleyen biri olarak söylüyorum. Hazır olun.', 'komiser_yaninda9'],
      [N, 'Cebinden bir şey çıkarıp avucuna koyuyor. Kendi kartviziti; arkasında elle yazılmış bir saat: 23.15. Bir de bir kelime: Sıra.', 'komiser_yaninda9'],
      [N, 'Vapur yavaşlıyor. Kadıköy. Usturmaçalar iskeleye sürtünüyor. Bir hafta önce bir gece yarısı aynı ses; bu sefer gün ışığında.'],
      [N, 'Nazlı kıç güvertesinden iniyor. Salondan geçerken kimseye bakmıyor. Ece’nin yanındaki boş yere oturmuyor. Kalasa yürüyor.']],
      next: 'i7' },

    // ---------- Kadıköy iskelesi ----------
    i7: { set: 'iskele', mood: 'gece', on: ['komiser', 'kemal', 'sevim'], lines: [
      [N, 'Kadıköy iskelesi. Tabut kalası iniyor; altı eski kaptanın omzunda. Kemal Usta termosunu bırakıp arkalarından yürüyor.'],
      [N, 'Yusuf Reis kalasın başında duruyor. İnmiyor. Tabutun arkasından bakıyor; yirmi iki yıl önce bir başka tabutun arkasından koşarak indiği kalas bu değil, ama aynı iskele.'],
      [N, 'Kasket tabutun üstünde. Rüzgâr onu bir an kaldırıyor; Metin uzanıp tutuyor, yerine koyuyor.'],
      [N, 'Cenaze arabası gidiyor. Kalabalık dağılıyor. İskelenin önünde Komiser Feride; yanında Sevim, Bora, Ece. Nazlı biraz uzakta, bir direğin dibinde.'],
      ['komiser', 'Herkese bir şey söyleyeceğim. Bir kere.'],
      ['komiser', 'Yarın gece Nilüfer Hanım son seferini yapacak. Karaköy, saat yirmi üçü on beş. Kadıköy’e.'],
      ['komiser', 'Hepiniz bineceksiniz. Geçen perşembe oturduğunuz yere oturacaksınız. Aynı saatte aynı şeyi yapacaksınız.'],
      ['komiser', 'Buna canlandırma diyoruz. Savcı izin verdi. Benim ricam üzerine; ilk kez bir ricam kabul edildi.'],
      [N, 'Bir an iskelede yalnızca martılar konuşuyor. Bir vapurun düdüğü, uzakta. Bir simitçinin tablası tıkırdıyor. Bir çocuk annesine bir şey soruyor; annesi susturuyor.'],
      [N, 'Kimse bir şey söylemiyor. Sevim eldivenlerini çıkarıyor. Bora annesine bakıyor. Ece Nazlı’ya. Nazlı denize.'],
      [N, 'Savcıya gitmişti. Kaptanın adını temizlemek için. Savcı bunun yerine ona bir vapur vermiş.', 'savciya_git'],
      [N, 'Bir hafta önce aynı iskelede, şafakta, bir sedye inmişti. Bugün bir tabut. İskelenin tahtaları ikisini de aynı sesle karşıladı.'],
      [N, 'Komiser sana dönüyor. Herkesin önünde.'],
      [N, 'Fehime Teyze filesini göğsüne bastırıp başını sallıyor. “Ben yine uyurum” diyor. “Bir gözüm açık.” Komiser ona bakıyor; gülümsememek için dudağını ısırıyor.'],
      ['komiser', 'Siz de bineceksiniz. Ve bir şey daha. Bu canlandırmayı biri anlatacak. Saat saat. Kim anlatsın?']],
      ipucu: 'Bir geceyi kim anlatırsa, o gece onun gözüyle yeniden yaşanır. Sen anlatırsan herkes sana bakar; Nazlı anlatırsa herkes ona bakar; Komiser anlatırsa kimse kimseye bakmaz.',
      choices: [
        { t: '“Ben anlatırım.”', to: 'i7a', set: 'canlandirma_sen', guven: { komiser: +1 } },
        { t: '“Nazlı Hanım anlatsın. O bir senarist.”', to: 'i7b', set: 'canlandirma_nazli', guven: { nazli: +1 } },
        { t: '“Siz anlatın, Komiserim. Ben dinlerim.”', to: 'i7c', set: 'canlandirma_komiser' }] },

    i7a: { set: 'iskele', mood: 'gece', on: ['komiser', 'nazli'], lines: [
      [N, 'Ben anlatırım, diyorsun. Sesin iskelenin saçağında yankılanıyor.'],
      [N, 'Komiser başını sallıyor. Sanki bunu bekliyormuş gibi.'],
      [N, 'Nazlı direğin dibinden sana bakıyor. Uzun. Bir yazarın, eserini bir başkasının sesinden okunacağını öğrendiği an.'],
      [N, 'Gülümsüyor. Sonra başını eğip uzaklaşıyor; topuksuz, sessiz.']],
      next: 'i8' },

    i7b: { set: 'iskele', mood: 'gece', on: ['komiser', 'nazli'], lines: [
      [N, 'Nazlı Hanım anlatsın, diyorsun. O bir senarist; sahneleri o yazar.'],
      [N, 'Herkes Nazlı’ya dönüyor. Nazlı direğin dibinde, bir an hiç kımıldamıyor.'],
      ['nazli', 'Ben mi? Peki.'],
      ['nazli', 'Yirmi yıl Cemal’in sahnelerini yazdım. Bir tane de onun son gecesini yazarım.'],
      [N, 'Komiser kaşını kaldırıyor. Sana bakıyor; anlamaya çalışıyor. Sonra anlıyor gibi; yüzünde o çok kısa gülümseme.'],
      ['komiser', 'Bir senarist kendi sahnesini anlatırken nerede duraklayacağını bilir. Biz de o duraklamaları dinleriz.']],
      next: 'i8' },

    i7c: { set: 'iskele', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser bir an sana bakıyor. Sonra başını sallıyor.'],
      ['komiser', 'Peki. Ben anlatırım. Ben anlatınca kimse kimseye bakmaz; herkes bana bakar.'],
      ['komiser', 'Siz bakın. Herkese. Ben anlatırken.'],
      [N, 'Bu bir görev. Bir gözün, bir salonun içinde, yüzden yüze dolaşması. Perşembe gecesi floresan titrerken yaptığın gibi.', 'izledin']],
      next: 'i8' },

    // ---------- Gün batımı: Metin ----------
    i8: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Akşam. Kadıköy iskelesinin karşısındaki çay bahçesi. Güneş Sarayburnu’nun arkasına iniyor; su turuncu, sonra pembe, sonra gri.'],
      [N, 'Metin bir masada, iki bardak çayla. Seninkinin yanında iki şeker; kendisininkinin yanında hiç.'],
      [N, 'Bu çay bahçesinde bir hafta önce bir çay sözü vermişti. Sabah altıda açar. Bir haftadır her yolu buraya çıktı.'],
      ['metin', 'Yarın son sefer. Ben makinede. Komiser motoru yirmi üçü otuz sekizde durdurmamı istedi. Aynı saatte.'],
      ['metin', 'Bir motoru bilerek durdurmak... ömrümde yapmadım. Yarın yapacağım.'],
      [N, 'Kuzguncuk yokuşunda bir balkon kapısı açılıp kapanmıştı. Bundan sonra burada başka bir şey oldu diyeceğim, demişti.', 'yokusta_opustun'],
      [N, 'Dün gece balkonunda battaniyenin altında elini tutmuştu. Gelecek perşembe bin, demişti. Bilirim orada olduğunu.', 'metinle_kaldin'],
      ['metin', 'Bir şey soracağım. Yarından sonra. Vapur sökülünce, ben işsiz kalınca, sen haberini yazınca.'],
      [N, 'Masanın üstünde bir martı tüyü. Metin onu parmağıyla çeviriyor; bir kalem gibi tutuyor, masanın örtüsüne görünmez bir şey yazıyor.'],
      ['metin', 'Şirket bana başka bir vapur verecekmiş. Daha yeni. Motoru bilgisayarlı. Nabzı yok; ekranı var.'],
      ['metin', 'Yarından sonra ne olacak?'],
      [N, 'Rüzgâr çay bahçesinin tentesini kaldırıp indiriyor. Bir garson masaların arasında koşturuyor, bardak topluyor. Kimse ikinize bakmıyor.'],
      [N, 'Soru basit. Cevabı değil. Bir cinayetin son gecesine bir gün kala, bir adam sana yarından sonrasını soruyor.']],
      ipucu: 'Bu soruya ne dersen, yarın gece makine dairesinde motoru durduran elin ne kadar titreyeceğini belirlersin.',
      choices: [
        { t: '“Yarından sonra bu çay bahçesi. Sabah altı. Her sabah.”', to: 'i8a', set: 'metine_soz', guven: { metin: +1 }, toast: 'Metin’in yüzü bir anda aydınlandı.' },
        { t: '“Önce bitsin. Sonra konuşalım.”', to: 'i8b', set: 'once_bitsin' },
        { t: 'Cevap verme. Masanın üstünden eğil, onu öp.', to: 'i8c', set: 'iskelede_opustun', guven: { metin: +1 }, toast: 'Bir martı masanın kenarından havalandı.' }] },

    i8a: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Yarından sonra bu çay bahçesi, diyorsun. Sabah altı. Her sabah.'],
      [N, 'Metin’in yüzü bir anda aydınlanıyor. Sonra utanıyor; aydınlandığını görmüşsün diye. Başını eğip çayına bakıyor.'],
      ['metin', 'Her sabah. İki şeker.'],
      ['metin', 'Ben de şekersiz değil artık. Bir tane. Seninle ortada buluşuruz.'],
      [N, 'Kendi bardağına bir şeker atıyor. Karıştırıyor. Kaşığı bardağın içinde bırakıyor; Cemal Ulubay’ın yaptığı gibi değil, bir çocuğun unuttuğu gibi.']],
      next: 'i9' },

    i8b: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Önce bitsin, diyorsun. Sonra konuşalım.'],
      [N, 'Metin başını sallıyor. Anlıyor. Ama gözlerinde bir şey bir an sönüyor, sonra yeniden yanıyor; bir floresan gibi.'],
      ['metin', 'Haklısın. Önce bitsin. Ben de makinede bitireyim işimi.'],
      ['metin', 'Ama bir şey söyleyeyim. Bitince ben buradayım. Sabah altı. Beklemeyi biliyorum; gördün.'],
      [N, 'Gülüyorsun. Bir basamak, bir simit, bir kamera. O da gülüyor.'],
      [N, 'Kalkarken elini masanın üstünde bir an seninkinin üstüne koyuyor. Bir söz değil; bir yer tutma. Bir vapurda bir sırayı, birine saklar gibi.']],
      next: 'i9' },

    i8c: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Cevap vermiyorsun. Masanın üstünden eğiliyorsun. Çay bardakları sallanıyor.'],
      [N, 'Metin bir an şaşırıyor. Sonra gözlerini kapatıyor. Bir martı masanın kenarından havalanıyor; kanatlarının sesi yüzüne kadar geliyor.'],
      [N, 'Masadaki bardaklardan biri devriliyor; çay masa örtüsüne yayılıyor. İkiniz de fark etmiyorsunuz.'],
      [N, 'Kısa. Sıcak. Çay ve tuz. Kadıköy iskelesinde bir vapur yanaşıyor; düdüğünü çalıyor.'],
      [N, 'Ayrıldığınızda Metin bir süre bir şey diyemiyor. Sonra gülüyor.'],
      ['metin', 'Bu bir cevap mı?'],
      [N, 'Başını sallıyorsun. Evet. Bu bir cevap.']],
      next: 'i9' },

    // ---------- Gece: son bölüm ----------
    i9: { set: 'iskele', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece. Kadıköy iskelesinin saçağının altında bir bank. Herkes gitmiş. Son vapur kalkmış.'],
      [N, 'Elinde Nazlı’nın zarfı. Okuyucuya. Son bölüm. Açıyorsun.'],
      [N, 'İlk sayfanın köşesinde bir leke; eski bir çay halkası. Yirmi iki yıl önce bir kız bu sayfayı bir bardağın yanında yazmış. Belki iki şekerli.'],
      [N, 'Daktilo. E harfi yukarıda. Kaptanın son gecesi; bir kızın, iskelede beklerken hayal ettiği.'],
      [N, 'Fırtına. Dümen. Bir genç adam köşke gelip gidiyor; romanda adı yok, yalnızca uzun bir palto.'],
      [N, 'Kaptan defterine son sayfayı yazıyor. Kızım iskelede bekliyor. Ona söyleyin; bitmedi, durdu.'],
      [N, 'Defterin gerçek son sayfasını gördün. Harfi harfine. Bir kız, okumadan, bir babanın elini yazmış.', 'defteri_actin'],
      [N, 'Sonra vapur yanaşıyor. Yolcular iniyor. Kaptan köşkte oturuyor.'],
      [N, 'Ve son paragraf. Kızı kalasın başında bekliyor. Babası inmiyor. Kız bir süre daha bekliyor.'],
      [N, 'Sonra kalası kendisi çıkıyor. İlk kez. Babasının vapuruna.'],
      [N, 'Son cümle. Romanın son cümlesi. Yirmi iki yıldır kimsenin okumadığı.'],
      [N, '“Kızı köşkün kapısını açtı ve babasının elini dümenden aldı; vapur bekledi;”'],
      [N, 'Noktalı virgül. Romanın son işareti. Bir nokta değil. Bitmedi; durdu.'],
      [N, 'Sayfanın altına, kurşun kalemle, bu hafta yazılmış bir not. Dik, düzenli, küçük.'],
      [N, '“Bu romanın son cümlesini yirmi iki yıldır değiştirmek istiyorum. Yarın gece, son seferde, değiştireceğim. Okuyucu orada olsun.”'],
      [N, 'Kâğıtları zarfa geri koyuyorsun. Bankın tahtası soğuk. Karşında Haydarpaşa’nın kulesi, sönük. Bir hafta önce bu saatte motor durmuştu.'],
      [N, 'Bir hafta. Bir ölü yapımcı, bir ölü kaptan, bir mühürlü mektup, bir defter, yirmi iki zarf. Ve bir romanın son cümlesi; bitmemiş.'],
      [N, 'Telefonun titriyor. Bir mesaj. N.'],
      [N, '“Yarın. Yirmi üçü on beş. Kalasın başında bekleyeceğim; bu sefer gerçekten. Son vapur kimseyi beklemez; ben bekleyeceğim.”'],
      [N, 'Kalası ilk kez kendisi mi çıkacak? Yoksa bir başkasının elini mi tutacak? Ve yarın gece, son seferde, kim inecek, kim inemeyecek?'],
      [N, 'Devam edecek.']],
      gelecek: 'Final bölümünde: Son Sefer. Karaköy, yirmi üçü on beş. Aynı vapur, aynı salon, aynı saatler. Bu sefer bir isim söyleyeceksin; ve kanıtın sırayla elinde olmalı.' }
  }
};
