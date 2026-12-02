import { N } from '../_ortak.js';
import { komiser, yusuf, fehime } from './kadro.js';

// Birinci Mevki · 1. Sezon · Bölüm 9: "Cenaze Vapuru"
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
    i1: { set: 'yali', bolum: 'Bölüm 9 · Cenaze Vapuru', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Yirmi iki yıl önce bir kaptan son sayfasına bir cümle yazdı. Bu gece o cümle bir ölünün çekmecesinde seni bekliyor.'],
      [N, 'Bebek, gece biri buçuk; Boğaz’a bakan eski bir ev, bahçesinde ıslak bir çam, iskelesinde bağlı bir sandal. Işıklarından yalnızca biri yanık.'],
      [N, 'Kapıyı siyah sabahlığıyla Sevim açıyor; saçları ilk kez topuz değil, kır ve omuzlarına dökülmüş. Elinde ucunda solmuş mavi bir kurdele olan pirinç bir anahtar var.'],
      ['sevim', 'Geldin. Gel. Burada konuşamıyorum; yukarıda konuşuruz.'],
      [N, 'Merdivenler geniş, ahşap ve halıyla kaplı; duvarlarda Cemal’in ödülleri, çerçeveli afişler, bir başbakanla çekilmiş bir fotoğraf ve bir kırmızı halı. Bir adamın kendine yaptığı müze.'],
      [N, 'İkinci katın sonunda koyu ceviz bir kapı var ve önünde tek zerre toz yok; biri bu kapının önünü yirmi yıl her gün silmiş, ama kapıyı bir kez bile açmamış.'],
      [N, 'Sevim kapıyı açıyor ve içerisi naftalin ve eski kâğıt kokuyor: bir masa, bir deri koltuk ve perdesi hiç açılmamış bir pencere.'],
      [N, 'Raflarda hepsinde aynı isim yazan tozlu ödüller. Masanın üstünde tek bir şey var: lastikle bağlanmış bir zarf yığını ve üstünde kahverengi, kalın, deri kaplı bir defter.'],
      [N, 'Kapağına bir çapa kazınmış; mürettebat odasındaki çapaya benziyor, aynı el, aynı bıçak.'],
      [N, 'Seninle açacaktı ama bekleyemedi; yine de seni çağırdı. Kapının eşiğinde senden bir adım geride duruyor.', 'sevim_oda_evet'],
      [N, 'Komiserle açacaktı ama bekleyemedi; şimdi yanında bir polis değil bir gazeteci var, bunun farkında ve bundan memnun gibi.', 'sevim_oda_komiser'],
      [N, 'Bir hafta beklemesini söylemiştin, ama bir gün bile bekleyemedi. Bunu söylemiyor; yalnızca kapıyı senin için açık tutuyor.', 'sevim_oda_hayir'],
      [N, 'Kahverengi bir defter. Sevim avukatın bürosunda anlatmıştı: o kasım gecesi Cemal eve sırılsıklam, elinde bir defterle gelmişti.', 'sevime_defter'],
      [N, 'Yusuf Reis kahvede anlatmıştı: kalası en son o genç adam inmişti, paltosunun altına bir şey bastırarak.', 'defter_sordun'],
      [N, 'Masanın kenarında yüzüstü kapatılmış bir fotoğraf çerçevesi var; Sevim ona bakıyor ama dokunmuyor, sen de dokunmuyorsun.'],
      [N, 'Perdenin aralığından Boğaz’ın bir şeridi görünüyor; bir şilep geçiyor ve ışıkları perdenin kenarında bir an titreyip kayboluyor.'],
      ['sevim', 'Ben dokunmadım. Sen aç. Ben buradan bakarım.'],
      [N, 'Masanın tozunda iki daire var, biri bir bardağın, biri bir defterin izi; biri burada yıllarca bir defter açıp bir bardak çay içmiş.'],
      [N, 'Masanın başına geçiyorsun ama deri koltuğa oturmuyorsun, ayakta duruyorsun. Önünde bir defter ve bir yığın zarf; biri bir ölünün, öbürü bir başka ölünün.']],
      ipucu: 'Bu masada üç şey var: bir kaptanın son sayfası, bir yapımcının son mektubu, bir yapımcının ilk mektubu. Önce hangisini okursan, öbürlerini onun ışığında okuyacaksın.',
      choices: [
        { t: 'Defteri aç. Son sayfaya git.', to: 'i1a', set: 'defteri_actin', delil: 'riza_defteri' },
        { t: 'Zarfların en üstündekini, geçen perşembeninkini aç.', to: 'i1b', set: 'son_mektup' },
        { t: 'Zarfların en altındakini, 2004’ü aç.', to: 'i1c', set: 'ilk_mektup' }] },

    i1a: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Defteri açıyorsun; sayfalar sararmış, kenarları kabarmış ve her sayfada bir yolcu var, ad değil, bir hikâye.'],
      [N, '“Her sabah Kadıköy’de iner, akşam Karaköy’de biner; ama hiç aynı yere gitmez.” “Bir kadın her salı ağlar, her cuma güler; çarşamba ve perşembe yoktur.”'],
      [N, 'Yazı eğik ve sıkışık, bir kaptanın eli. Bazı sayfalarda ise yuvarlak, çocukça, düzgün olmaya çalışan başka bir el var; bir kız çocuğunun uydurduğu hikâyeler.'],
      [N, 'Her hikâyenin sonunda, kaptanın elinde de kızın elinde de aynı işaret var: nokta ile virgül, birlikte.'],
      [N, 'Son sayfa: Kasım 2003, perşembe. Yazı titrek, harfler satırdan kayıyor.'],
      [N, '“Bu gece bir genç adam vapuru kiraladı. Fırtınayı da kiraladığını sanıyor. İki sahne daha, diyor. Ben bir sahne bile göremiyorum; göğsüm sıkışıyor.”'],
      [N, '“Hayri’nin cebinde bir zarf var. Görmedim sanıyor. Gördüm. Kızmadım. Kirası var, iki çocuğu var. Ben de gençtim.”'],
      [N, '“Kızım iskelede bekliyor. Defterini getirmiştir. Bu hafta kimleri yazdı, merak ediyorum.”'],
      [N, '“Son vapur kimseyi beklemez; ben bekleyeceğim. Ona söyleyin; bitmedi, durdu;”'],
      [N, 'Son işaret, nokta ile virgül; ondan sonra hiçbir şey, bir sayfanın beyazı.'],
      [N, 'Romanın son bölümünde Nazlı bu sayfayı hayal etmişti ve Lale ezberden okumuştu: bir genç adam vapuru satın aldı, kızım iskelede bekliyor.', 'lale_bolum'],
      [N, 'Yusuf Reis’in kahvede söylediği son sözler: söyle ona, bitmedi, durdu. Bir baba bunu iki kez söylemiş; bir kez bir tayfanın kulağına, bir kez bir defterin sayfasına.', 'son_sozler'],
      [N, 'Sevim arkanda; okumamış, ama yüzünden okuyor ve elini ağzına götürüyor.'],
      ['sevim', 'Cemal bu defteri yirmi iki yıl okudu mu? Her perşembe, bu odada?'],
      [N, 'Defterin son sayfasının kenarı yumuşamış, üstünde kahverengi, eski bir parmak izi var; biri bu sayfayı defalarca açmış.'],
      [N, 'Sayfanın kenarına kurşun kalemle, sonradan, büyük ve eğri tek bir kelime eklenmiş; kaptanın eli değil: ÖZÜR.'],
      [N, 'Bir kelime, bir noktası bile yok; bir adamın yirmi iki yılda yazabildiği tek kelime, bir ölünün defterinin kenarında.']],
      next: 'i2' },

    i1b: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Lastiği çıkarıyorsun. En üstteki zarfta Cemal’in kocaman harfleri, NAZLI ERK, altında geçen perşembenin tarihi ve o cümle.'],
      [N, '“BU AKŞAM VAPURDA YÜZÜNE SÖYLEYECEĞİM”'],
      [N, 'Zarf kapalı değil ve içinde tek bir sayfa var; avukatın bürosunda okuduğun mektupla aynı otel kâğıdı.'],
      [N, '“NAZLI YİRMİ İKİ YILDIR SANA YAZIYORUM GÖNDEREMİYORUM BU SONUNCUSU BU AKŞAM VAPURDA SÖYLEYECEĞİM SONRA BU ZARFI YAKARIM”'],
      [N, '“BABANI BEN ÖLDÜRDÜM PARAYLA ÖLDÜRDÜM BİR SAHNE İÇİN”'],
      [N, '“ADINI JENERİĞE YAZAMADIM ÇÜNKÜ ADINI HER GÖRDÜĞÜMDE BABANI GÖRÜYORUM BU BİR ÖZÜR DEĞİL BİR AÇIKLAMA ÖZÜR DİLEMEYİ BİLMİYORUM”'],
      [N, '“YARIN HERKES BİLECEK SEN BU AKŞAM BİL”'],
      [N, 'İmza yok, yalnızca bir C. Ve sayfanın en altında, sanki başka bir gün eklenmiş gibi küçük bir satır daha.'],
      [N, '“DİZİNİN ADI SON VAPUR OLACAK YAZAN ADI YİNE BEN OLACAĞIM BUNU DA SÖYLEYECEĞİM KIZACAKSIN”'],
      [N, 'Sevim omzunun üstünden okuyor ve nefesini tutuyor.'],
      ['sevim', 'Yüzüne söyleyecekmiş. O gece. Yirmi üçü yirmi ikide aradığı kişi.'],
      ['sevim', 'Söyleyebildi mi?'],
      [N, 'Bilmiyorsun. Masada bir telefon, bir çay, bir ödül; bir kadın güverteden girer, bir adam bir şey söyleyecektir. Hangisini önce söyledi, adını mı, babasını mı?'],
      [N, 'Kızacaksın. Bir adam bir babayı öldürdüğünü itiraf ederken aynı sayfada adını yine vermeyeceğini de yazmış; ikisini birden, bağırarak.'],
      [N, 'Mektup elinde titriyor. Bir adam bir itirafı yirmi iki yıl yazmış ve hiç göndermemiş; bir gece onu yüzüne söylemeye karar vermiş ve o gece ölmüş.']],
      next: 'i2' },

    i1c: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Yığının en altından kenarları sararmış, köşesi kıvrık bir zarf çekiyorsun; üstünde NAZLI ERK, 2004.'],
      [N, 'İçinde tek bir sayfa var; kocaman, eğri, ama daha genç bir el. Harfler daha az bağırıyor, yine de hepsi büyük.'],
      [N, '“NAZLI ROMANINI OKUDUM ÇOK İYİ YAZIYORSUN BU YÜZDEN YAYIMLANAMAZ”'],
      [N, '“BABANIN DEFTERİ BENDE SON SAYFASINI SEN YAZMIŞSIN OKUMADAN NASIL YAZDIN BİLMİYORUM”'],
      [N, '“BİR GÜN SANA VERECEĞİM BİR GÜN HER ŞEYİ SÖYLEYECEĞİM BUGÜN DEĞİL”'],
      [N, 'Bugün değil. Yirmi iki zarf, yirmi iki yıl ve her biri, bugün değil.'],
      [N, 'Sevim dudaklarını kımıldatarak zarfları parmağıyla sayıyor: yirmi iki.'],
      ['sevim', 'Her yıl bir tane. Her kasımda. Ben her kasım bir hafta suskun olduğunu bilirdim; sebebini sormazdım.'],
      ['sevim', 'Her kasım bu odada bir mektup yazıyormuş. Ben aşağıda yemek bekliyormuşum.'],
      [N, 'Sevim gülüyor; bir kahkaha değil, gülüşe benzeyen bir hıçkırığın başlangıcı.'],
      [N, 'Zarfların arasından bir başkası kayıyor, 2013; içinde tek satır: “BUGÜN VAPURDA ÇAYI ELİ SAKAT BİR ADAM GETİRDİ TANIDIM SANKİ ADINI BİLMİYORUM”. Adını on üç yıl sonra bir gazetecinin dosyasında okuyacakmış.'],
      [N, 'Bir adam bir romanı gömdü, çünkü bir kız okumadan bir babanın son sayfasını yazmıştı; ve adam o sayfanın gerçeğini bir çekmecede yirmi iki yıl sakladı.']],
      next: 'i2' },

    i2: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim yirmi yıldır kimsenin oturmadığı deri koltuğa oturuyor; içinden bir toz bulutu kalkıyor, umursamıyor.'],
      ['sevim', 'Şimdi ne yapacağız? Bu defter bir ölünün. Bu mektuplar bir başka ölünün. Bunlar kimin?'],
      ['sevim', 'Komiser ister. Delil der. Haklı da.'],
      ['sevim', 'Ama bu defter o kızın babasının. Bu mektuplar o kıza yazılmış. Yirmi iki yıl sonra hâlâ gönderilmemiş.'],
      [N, 'Yarın Kaptan Hayri’nin cenazesi var, vapurla; Nazlı da bir kucak beyaz karanfille binecek.'],
      [N, 'Bir kalem izi Nazlı’yı yirmi üçü yirmi dokuzda güvertede gösteriyor, bir mektup da Cemal’in o gece ona bir şey söyleyeceğini.'],
      [N, 'Bir defter de bir babanın son sözlerini; Nazlı’nın hiç duymadığı sözleri.'],
      [N, 'Babasının ölümünü ona telefonda sen söylemiştin; şimdi elinde onun kanıtı var.', 'nazliya_soyledin'],
      [N, 'Kemal Usta’nın anlattığı aklına geliyor: Sevim vakfın kendi payından kurulmasını, başkanının da o kadın olmasını istemiş.', 'kemal_vakif'],
      [N, 'Sevim koltuğun kolundaki tozu parmağıyla siliyor ve altından koyu, parlak bir deri, yirmi yıl önceki renk çıkıyor.'],
      ['sevim', 'Yirmi yıl bu odanın kapısının önünü sildim. İçeri girmedim. Toz içeride birikti; ben dışarıda.'],
      ['sevim', 'Sen karar ver. Ben otuz iki yıl karar vermedim. Bir gece daha vermesem de olur.']],
      ipucu: 'Bir defter bir delil, bir miras ya da bir sır olabilir. Kime verirsen, yarın vapurda o kişinin elinde bir şey değişecek.',
      choices: [
        { t: '“Komiser Feride’ye. Sabah ilk iş.”', to: 'i2a', set: 'defter_komisere', guven: { komiser: +1 } },
        { t: '“Nazlı’ya. Yarın vapurda. Babasının defteri ona ait.”', to: 'i2b', set: 'defter_nazliya', guven: { nazli: +1 } },
        { t: '“Bende kalsın. Perşembeye kadar.”', to: 'i2c', set: 'defter_sende' }] },

    i2a: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim başını sallayıp defteri ve zarfları bir naylon poşete koyuyor; Komiserin poşetlerinden çok daha az resmi, düpedüz bir mutfak poşeti.'],
      ['sevim', 'Doğru olanı. Cemal doğru olanı hiç yapmadı. Ben de yapmadım. Biri yapsın.'],
      [N, 'Telefonunu alıp Komisere yazıyor: “Sabah sekiz. Bebek. Bir defter, yirmi iki mektup.” Gönderiyor ve cevap otuz saniyede geliyor: “Uyumuyordum.”'],
      [N, 'Sevim telefona bakıp ilk kez gülümsüyor: “Bu kadın da uyumuyor. Bu hafta kimse uyumadı.”'],
      [N, 'Poşetin ağzını iki kez düğümlüyor; Komiserin poşetleri katlayışı gibi değil, bir pazar poşetini bağlar gibi.']],
      next: 'i3' },

    i2b: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim sana uzun uzun bakıyor, sonra defteri masadan alıp iki eliyle sana uzatıyor.'],
      ['sevim', 'Ona sen ver. Ben veremem. Bana bakmaz; yirmi yıldır bana bakmadı. Ben de ona.'],
      ['sevim', 'Mektupları da al. Hepsi onun. Bir kadına yazılmış mektupları bir başka kadının çekmecesinde tutmak... Ben bunu yeterince yaptım.'],
      [N, 'Defter ağır, zarflar hafif; ikisini birden taşıyorsun, bir elin bir ölünün, öbürü bir başka ölünün.'],
      [N, 'Komiser kızacak, biliyorsun; bir delil bir şüphelinin eline gidiyor. Ama aynı zamanda bir babanın defteri bir kızın eline.'],
      [N, 'Sevim kapıda duruyor: “Onu tanıyorum. Yirmi yıl her perşembe kocamın arkasından vapura bindi, bir kez bile bana bakmadı. Ama her seferinde kalası benden önce indi; bana yol açar gibi.”']],
      next: 'i3' },

    i2c: { set: 'yali', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Defteri montunun iç cebine, zarfları çantana koyuyorsun; Sevim izin veriyor ve hiçbir şey sormuyor.'],
      ['sevim', 'Perşembeye kadar. Son sefer. Komiser bir canlandırma yapacakmış; duydum.'],
      ['sevim', 'O vapura bir kere daha bineceğim. Kocamın son gecesini bir kere daha oturacağım. Bu sefer telefonuma bakmadan.'],
      [N, 'Defterin ağırlığı göğsüne bastırıyor; kapağındaki çapanın oyması kumaşın içinden bile hissediliyor.'],
      [N, 'Montunun iç cebi: perşembe gecesi orada bir ölünün telefonu, dün bir noter kâğıdı vardı; bu gece bir kaptanın son sayfası var.'],
      [N, 'Bu cep bir haftada bir dosyadan daha çok şey taşıdı; bir cebe göre fena bir kariyer değil.']],
      next: 'i3' },

    i3: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Aşağıdan bir kapı sesi ve merdivenleri ikişer ikişer çıkan hızlı adımlar geliyor. Kapının eşiğinde nefes nefese, montu yarı giyilmiş Bora beliriyor.'],
      ['bora', 'Anne? Işık gördüm. Babamın odası. Yirmi yıl...'],
      [N, 'Odayı, masayı, koltuktaki annesini ve senin elindekileri görüyor; yüzü bembeyaz oluyor.'],
      ['bora', 'Ne bu? Ne buldunuz?'],
      [N, 'Avukatın asansörünün önünde ona gerçeği söylemiştin, babasının mektubunda adının olmadığını; şimdi yirmi iki mektup var ve hiçbirinde onun adı yok.', 'bora_gercek'],
      [N, 'Avukatın asansörünün önünde ona babasının onu korumak istediğini yazdığını söylemiştin, bir yalan; şimdi o yalanın bedeli bir lastikle bağlı halde masada duruyor.', 'bora_yarim'],
      [N, 'Adli Tıp’ın önünde ona inandığını söylemiştin; bu gece de ona inanmanı istiyor gibi bakıyor.', 'boraya_inandin'],
      [N, 'Bora odaya bir adım atıp duruyor; yirmi yıl bu kapının önünden geçmiş ama tokmağına bir kez bile dokunmamış bir çocuk gibi.'],
      [N, 'Sevim önce oğluna, sonra mektuplara, sonra sana bakıyor; kararı bu gece ikinci kez sana bırakıyor.']],
      ipucu: 'Bora’ya bu odada bir şey göstermek bir yarayı açar ya da bir yalanı kapatır. Göndermek onu korur; tanık olmasını istemek ona bir yer verir.',
      choices: [
        { t: 'Mektuplardan birini ona uzat: “Oku. Babanı tanı.”', to: 'i3a', set: 'bora_okudu', toast: 'Bora mektubu iki eliyle aldı.' },
        { t: '“Bora, bu gece değil. Git uyu.”', to: 'i3b', set: 'bora_gitti' },
        { t: '“Perşembe son seferde ol. Kapıyı çaldığın saati herkesin önünde anlat.”', to: 'i3c', set: 'bora_tanik', guven: { komiser: +1 } }] },

    i3a: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Bora mektubu iki eliyle alıp okuyor; dudakları kıpırdıyor, büyük harfler, noktasız, bağırarak.'],
      [N, 'Bitirip bir daha okuyor, sonra mektubu masaya bırakıp pencereye yürüyor ve yirmi yıldır açılmamış perdeyi açıyor.'],
      [N, 'Önce toz, sonra Boğaz; karşıda Kandilli’nin ışıkları ve geçen bir şilep.'],
      ['bora', 'Benim adım yok. Hiçbirinde yok. Biliyordum.', 'bora_gercek'],
      ['bora', 'Seni korumak istediğini yazmış, demiştin. Yazmamış. Hiçbirinde yazmamış.', 'bora_yarim'],
      [N, 'Sana dönüyor; kızgın değil, bu daha kötü. Yorgun ve biraz minnettar; bir yalan bile birinin onu düşündüğünü göstermiş.', 'bora_yarim'],
      ['bora', 'Ama bir şey var. Babam birine yirmi iki yıl özür dilemeye çalışmış. Beceremeden. Bağırarak.'],
      ['bora', 'Bana hiç dilemedi. Ama demek ki biliyormuş, nasıl denendiğini. Bu bile bir şey.'],
      [N, 'Sevim kalkıp pencerede oğlunun yanına gidiyor ve elini omzuna koyuyor; Bora otuz bir yaşında bir çocuk gibi başını annesinin omzuna yaslıyor.']],
      next: 'i4' },

    i3b: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Bora bir an itiraz edecek gibi oluyor, sonra annesinin yüzünü görüp susuyor.'],
      ['bora', 'Bu gece değil. Peki. Bu ailede her şey hep bu gece değil.'],
      [N, 'Kapının eşiğinde duruyor, hemen gitmiyor; odaya, babasının koltuğuna ve annesine bir kez daha bakıyor.'],
      ['bora', 'Anne, yarın cenazeye geliyor musun? Ben geleceğim. Kaptan bana parasız tanıklık edecekti. Bir kere bile “Bora” demeden.'],
      [N, 'Sevim başını sallıyor; Bora merdivenlerden bu sefer ikişer ikişer değil, tek tek iniyor.']],
      next: 'i4' },

    i3c: { set: 'yali', mood: 'gece', on: ['bora', 'sevim'], lines: [
      [N, 'Bora önce sana, sonra annesine, sonra yeniden sana bakıyor.'],
      ['bora', 'Herkesin önünde. Kapıyı çaldığım saati. Cevap gelmediğini.'],
      ['bora', 'Babamın sesini duymadığımı. Duymadım çünkü... çünkü artık yoktu.'],
      [N, 'Sesi kırılıyor ama kaçmıyor; kapının eşiğinde dimdik duruyor.'],
      ['bora', 'Gelirim. Anlatırım. Kaptan bana tanıklık edecekti; ben de ona edeyim. Ölü tanık, diri tanık. Fark etmez.'],
      [N, 'Sevim oğluna uzun uzun bakıyor, sonra yalnızca senin duyabileceğin kadar alçak bir sesle bir şey söylüyor: “Babasına benzemiyor. İyi ki.”']],
      next: 'i4' },

    // ---------- Cenaze vapuru ----------
    i4: { set: 'vapur', mood: 'gece', on: ['nazli', 'metin', 'yusuf', 'kemal'], lines: [
      [N, 'Çarşamba öğlen Karaköy iskelesinden bir vapur ayrılmış; Nilüfer Hanım değil, daha yeni, daha büyük ve adını Kaptan Hayri’nin hiç kullanmadığı bir vapur.'],
      [N, 'Baş tarafta üstünde bir bayrak olan bir tabut ve bayrağın üstünde apoletli, solmuş bir kasket; sudan çıkarılıp kurutulmuş, biraz büzüşmüş.'],
      [N, 'Kalasın başında bir adam bir çelenk tutuyor; üstünde şirketin adı, altında küçük harflerle Hayri Kaya. Kırk yıl, bir kurdele.'],
      [N, 'Salon dolu: şehir hatlarının eski kaptanları, emekli tayfalar, Karaköy’ün simitçileri, bir iki gazeteci ve bir iki meraklı.'],
      [N, 'Kemal Usta bir köşede termosuyla duruyor; çay ocağı yok, termosun kapağına çay doldurup kaptanlara uzatıyor ve kimse reddetmiyor.'],
      [N, 'Yusuf Reis cam kenarında bastonuna dayanmış; yirmi iki yıldır bir vapura binmemiş, bugün binmiş. Yüzü pencerede, deniz yüzünün üstünde.'],
      [N, 'Metin ayakta, babasının yanında; tulum yok, siyah bir gömlek ve ödünç bir ceket. Elinde sargı da yok artık, avucunda pembe bir yara var.'],
      [N, 'Ece bir sırada, siyah topuksuz ayakkabılarıyla oturuyor; dün kendisinin söylediği gibi, ses çıkarmadan yürüyor.', 'ece_aradin8'],
      [N, 'Ve sobanın olmadığı bu salonda, en ön sırada, bir kucak beyaz karanfille Nazlı.'],
      [N, 'Dün iskelede bir karanfil almıştın, Nazlı da seninkinin yanına bir tane daha koymuştu; ikisi de cebinde, biraz ezik.', 'karanfil_aldin'],
      [N, 'Dün iskelede ona Fehime Teyze’nin adını söylemiştin; şimdi Fehime Teyze filesiyle arka sırada. Nazlı ona bir karanfil uzatıyor, Fehime Teyze gözünü kırpmadan alıyor.', 'fehimeyi_soyledin'],
      [N, 'Komiser Feride en arkada, kapının yanında; insanlar sizi benimle görünce susuyor, yanımda durmayın, demişti.', 'cenazeyi_bekle'],
      [N, 'Komiser Feride en arkada, kapının yanında; gözü salonda bir yüzden ötekine geziniyor.', '!cenazeyi_bekle'],
      [N, 'Kalasın başında Bora bir an durup annesine kolunu uzatıyor ve Sevim alıyor; bir hafta önce Karaköy’de kolunu kimseye vermeyen kadın.'],
      [N, 'Vapur uzun, kalın düdüğünü çalıyor ve bütün iskele susuyor; kalas kalkıyor ve Karaköy uzaklaşıyor.'],
      [N, 'Sevim ve Bora ilk kez salonun ortasında yan yana; Sevim’in eldivenli eli Bora’nın kolunda.'],
      [N, 'Nerede duracaksın?']],
      ipucu: 'Bir cenazede kimin yanında durduğun, kimin acısına tanık olacağını belirler. Bir katilin, bir sevgilinin, bir babanın.',
      choices: [
        { t: 'Nazlı’nın yanına otur.', to: 'i4a', set: 'cenaze_nazli', guven: { nazli: +1 } },
        { t: 'Metin’in yanına git, ayakta dur.', to: 'i4b', set: 'cenaze_metin', guven: { metin: +1 } },
        { t: 'Yusuf Reis’in yanına, cam kenarına otur.', to: 'i4c', set: 'cenaze_yusuf' }] },

    i4a: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Yanına oturuyorsun; Nazlı başını çevirmiyor. Karanfillerin sapını avucunda tutuyor, kırılmış bir sapı düzeltmeye çalışıyor.'],
      ['nazli', 'Geldin. İyi. Bu hafta hep yanıma oturdun. Perşembe gecesi de.'],
      [N, 'Perşembe gecesi Karaköy’de, sobanın yanında sana dosyasını emanet etmişti; şimdi bir kucak karanfili emanet edecek gibi duruyor.', 'nazli_yaninda'],
      [N, 'Perşembe gecesi yanına oturmamıştın; şimdi, bir hafta sonra, bir cenazede oturuyorsun. Bunu biliyor ve gülümsüyor.', '!nazli_yaninda'],
      ['nazli', 'Babamın cenazesinde Kaptan bir kucak karanfil getirdi. Bana bakmadı. Tabutun üstüne bıraktı, gitti.'],
      ['nazli', 'Ben de ona bakmayacağım. Bırakıp gideceğim. Ödeşeceğiz.'],
      [N, 'Sesi düz, ama karanfillerin sapını tutan parmakları bembeyaz.'],
      [N, 'Arka sıradan bir mandalina kokusu geliyor; Fehime Teyze filesini açmış.']],
      next: 'i5' },

    i4b: { set: 'vapur', mood: 'gece', on: ['metin'], lines: [
      [N, 'Metin’in yanına, cam kenarına gidiyorsun; omuzlarınız değiyor.'],
      [N, 'Metin sana değil denize bakıyor; ama elini ödünç ceketinin cebinden çıkarıp camın kenarındaki demire, seninkinin yanına koyuyor.'],
      ['metin', 'Kırk yıl. Bu suyun üstünde. Şimdi bir kere daha geçiyor; yatarak.'],
      ['metin', 'Bana ilk düdüğü o çaldırdı. On iki yaşındaydım. Babam kovulmuştu ama Kaptan beni köşke çağırdı. “Çal” dedi. Çaldım.'],
      ['metin', 'Sonra bana bir tane simit aldı. Kimseye söyleme, dedi. Kimseye söylemedim. Şimdi sana söylüyorum.'],
      [N, 'Simit; bütün bu hafta. Bir adam bir çocuğa bir simit almış, yıllar sonra o çocuk bir kapının önünde elinde bir simit poşetiyle beklemiş.', 'metinle_kaldin'],
      [N, 'Metin’in eli demirin üstünde seninkine kayıyor ve parmakları parmaklarının arasına giriyor; kimse görmüyor, herkes tabuta bakıyor.']],
      next: 'i5' },

    i4c: { set: 'vapur', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Yusuf Reis’in yanına oturuyorsun; yaşlı adam başını çevirmiyor, ama bastonunu sol eline alıp sağ tarafını sana açıyor.'],
      ['yusuf', 'Yirmi iki yıl. Bir vapura binmedim. Bugün bindim; onu uğurlamak için.'],
      ['yusuf', 'Dün gece aradım onu. Ölmüş adamı. Telefonu çaldı çaldı. Bir şey söyleyecektim. Affettim de diyecektim, affetmedim de.'],
      ['yusuf', 'İkisini birden diyecektim. Çünkü ikisi de doğru.'],
      [N, 'Bastonunun çapa biçimli sapını avucunda sıkıyor; camın dışında gri, sakin bir deniz, Haydarpaşa’nın açığı.'],
      ['yusuf', 'Burası. Motorun durduğu yer. Perşembe gecesi. Yirmi iki yıl önce de bir kaptan burada göğsünü tuttu.'],
      [N, 'Salonun öbür ucunda, en ön sırada bir kucak beyaz karanfil var ve Yusuf Reis yirmi iki yıl sonra ilk kez oraya bakıyor.']],
      next: 'i5' },

    // ---------- Güverte: karanfiller ----------
    i5: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf', 'metin'], lines: [
      [N, 'Haydarpaşa’nın açığında vapur yavaşlıyor ve motor bu sefer arızadan değil, saygıdan duruyor; bir dakikalık sessizlik.'],
      [N, 'Haydarpaşa’nın açığı; bir hafta önce burada bir motor iki kez öksürüp susmuştu, şimdi aynı yerde bu sefer bilerek susuyor.'],
      [N, 'Herkes güverteye çıkıp tabutun etrafında bir halka oluyor; rüzgâr hafif ve bayrağın ucu kalkıp iniyor.'],
      [N, 'Eski kaptanlardan biri bir şey okuyor ve sesi rüzgârda dağılıyor; sonra herkes denize bir çiçek atıyor: kasımpatı, karanfil, okaliptüs.'],
      [N, 'Nazlı korkuluğun önünde karanfilleri tek tek suya bırakıyor; atmıyor, bırakıyor ve her birinin suya değişini izliyor.'],
      [N, 'Yusuf Reis bastonuyla ağır ağır korkuluğa yaklaşıp Nazlı’dan iki adım ötede duruyor; Nazlı onu fark ediyor ve yüzünde bir tanıma beliriyor.'],
      ['nazli', 'Yusuf Amca.'],
      [N, 'Yirmi iki yıl; bir çocuğun babasının tayfasına söylediği ad.'],
      [N, 'Yusuf Reis bir şey diyecek, ağzını açıp kapatıyor; gözü sana kayıyor, bir izin ya da bir yardım ister gibi.'],
      [N, 'Rıza Kaptan’ın son sözleri: söyle ona, bitmedi, durdu. Yusuf Reis bunu yirmi iki yıl söyleyemedi.'],
      [N, 'Defterin son sayfasında titrek bir elle yazılmış aynı sözler montunun iç cebinde duruyor.', 'defter_sende'],
      [N, 'Defterin son sayfasında titrek bir elle yazılmış aynı sözler, Nazlı’ya vermek için getirdiğin defterde, çantanda duruyor.', 'defter_nazliya'],
      [N, 'Nazlı’nın elinde son bir karanfil kalmış; bırakmıyor. Bir şey bekliyor, ama ne beklediğini bilmiyor.']],
      ipucu: 'Bir babanın son sözleri yirmi iki yıldır bir tayfanın ağzında bekliyor. Onu konuşturursan bir şey açılır; sen söylersen bir şey kırılır; susarsan bir şey sürer.',
      choices: [
        { t: 'Yusuf Reis’in koluna dokun, başınla Nazlı’yı göster: “Söyleyin.”', to: 'i5a', set: 'yusuf_soyledi', guven: { metin: +1 } },
        { t: 'Kendin söyle: “Babanın son sözleri. Söyle ona; bitmedi, durdu.”', to: 'i5b', set: 'sen_soyledin', guven: { nazli: +1 } },
        { t: 'Bir şey söyleme. Bu anı onların olarak bırak.', to: 'i5c', set: 'soylenmedi' }] },

    i5a: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf'], lines: [
      [N, 'Yusuf Reis’in koluna dokunup başınla Nazlı’yı gösteriyorsun; yaşlı adam bir an sana bakıyor, sonra derin bir nefes alıyor.'],
      ['yusuf', 'Kızım.'],
      [N, 'Nazlı ona dönüyor. Kızım; yirmi iki yıl önce bir kalası koşarak geçen bir tayfanın söyleyemediği kelime.'],
      ['yusuf', 'Baban o gece bana bir şey söyledi. Köşkte. Gözlerini kapamadan önce.'],
      ['yusuf', '“Kızım iskelede mi?” dedi. “Evet kaptanım” dedim. “Defteriyle.”'],
      ['yusuf', '“Söyle ona” dedi. “Son vapur kimseyi beklemez; ben bekledim. Söyle, bitmedi, durdu.”'],
      ['yusuf', 'Söylemedim. Yirmi iki yıl. Kalası koşarak indim, yanından geçtim. Korktum. Özür dilerim.'],
      [N, 'Nazlı hiçbir şey söylemiyor; elindeki son karanfil parmaklarının arasından kayıp korkuluğun üstünden suya düşüyor.'],
      [N, 'Sonra Nazlı’nın yüzü kırılıyor; bir sahne gibi değil, bir cam gibi, sessizce, tam ortasından.'],
      [N, 'Yusuf Reis bastonunu bırakıp kollarını açıyor ve Nazlı yirmi iki yıl sonra başını bir tayfanın göğsüne gömüyor. Kimse bakmıyor; herkes bakıyor.'],
      [N, 'Metin babasının arkasında bastonu yerden alıyor ve sana bakıyor; gözleri dolu.']],
      next: 'i6' },

    i5b: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf'], lines: [
      [N, 'Nazlı’nın yanına gidip alçak sesle söylüyorsun: babanın son sözleri, söyle ona, bitmedi, durdu.'],
      [N, 'Nazlı önce anlamıyor, sonra anlıyor; yüzü yavaşça, bir sayfanın çevrilişi gibi değişiyor.'],
      ['nazli', 'Kim söyledi bunu? Kimden duydun?'],
      [N, 'Yusuf Reis’e bakıyorsun ve Nazlı bakışını takip ediyor; yaşlı adam başını eğiyor.'],
      ['yusuf', 'Bana söyledi. Sana söylemem gerekiyordu. Söyleyemedim.'],
      [N, 'Nazlı elindeki son karanfile bakıyor, sonra korkuluğun üstünden uzatıp suya bırakıyor. Karanfil batmıyor; yüzerek vapurun yanından kıç tarafına doğru kayıyor.'],
      ['nazli', 'Bitmedi, durdu.'],
      [N, 'Bir kez daha tekrarlıyor, sonra gözlerini kapatıp sessiz bir şey söylüyor; dudakları bir noktalı virgülün şeklini çiziyor gibi.'],
      [N, 'Bunu sen söyledin; bir gazeteci, bir tayfanın yirmi iki yıl taşıdığı bir cümleyi bir kadına teslim etti. Doğru muydu? Bilmiyorsun. Ama söylendi.']],
      next: 'i6' },

    i5c: { set: 'vapur_guverte', mood: 'gece', on: ['nazli', 'yusuf'], lines: [
      [N, 'Hiçbir şey söylemeden bir adım geri çekiliyorsun.'],
      [N, 'Yusuf Reis bir süre Nazlı’ya bakıyor, sonra hiçbir şey söylemeden elini uzatıp onun elindeki karanfilin sapına dokunuyor.'],
      [N, 'Nazlı karanfili ona veriyor ve Yusuf Reis onu suya bırakıyor; ikisi birlikte suyun üstünde yüzen karanfile bakıyor.'],
      [N, 'Bir şey söylenmedi ve belki yirmi iki yıl daha söylenmeyecek; ama bir karanfil iki el arasından geçti.'],
      [N, 'Komiser kapının yanından sana bakıyor; bazen susmak da bir tanıklıktır der gibi. Ya da sana öyle geliyor.'],
      [N, 'Karanfil vapurun yanından kıç tarafına kayıp pervanenin köpüğüne karışıyor; bir an beyaz bir nokta, sonra hiçbir şey.']],
      next: 'i6' },

    // ---------- Kıç güvertesi: romanın son bölümü ----------
    i6: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Motor yeniden çalışıyor ve vapur Kadıköy’e dönüyor. Herkes salona iniyor; Nazlı kıç güvertesinde kalıp seni başıyla çağırıyor.'],
      [N, 'Kıç güvertesinde pervanenin köpüğü arkada beyaz bir yol gibi uzanıyor ve martılar köpüğün üstünde dönüyor.'],
      [N, 'Nazlı paltosunun iç cebinden kahverengi bir zarf çıkarıyor; üstünde aynı el, Okuyucuya, ve bu sefer altında bir satır daha: Son bölüm.'],
      ['nazli', 'Söz vermiştim. Romanın son bölümü. Yirmi iki yıl Lale’den başka kimse okumadı.'],
      ['nazli', 'Kaptanın son gecesi. Ben iskeledeyken. Hayal ettiğim gibi.'],
      [N, 'Zarfı alıyorsun; ağır değil, belki on sayfa.'],
      [N, 'Elinde babasının defteri var; kendi el yazısıyla son sayfası, onun hayal ettiğinin aynısı. Ona şimdi veriyorsun.', 'defter_nazliya'],
      [N, 'Nazlı önce defteri anlamıyor; kapağındaki çapayı görünce bir an nefesi kesiliyor. Yirmi iki yıl önce bir iskelede bekleyen bir kızın bekleyişiyle iki eliyle alıyor.', 'defter_nazliya'],
      ['nazli', 'Nerede... kimde...', 'defter_nazliya'],
      [N, 'Cemal’in çekmecesinde, diyorsun, yirmi iki yıl. Nazlı defteri göğsüne bastırıyor ve hiçbir şey söylemiyor.', 'defter_nazliya'],
      [N, 'Köpüğün üstünden kalkan iki ayaklı bir martı korkuluğa konuyor; Nazlı ona bakıyor ve yüzünde bir an bir hayal kırıklığı beliriyor. Fikret değil.'],
      [N, 'Pervanenin köpüğü uzuyor ve Kadıköy yaklaşıyor; Nazlı sırtı denize, yüzü sana dönük korkuluğa yaslanıyor.'],
      ['nazli', 'Bir şey soracaksın. Yüzünden okunuyor. Bu hafta hep bir şey sordun; sor.']],
      ipucu: 'Nazlı sana bir cevap borçlu olduğunu düşünüyor. Hangi soruyu sorarsan, yarın gecenin hangi kapısının açık kalacağını belirlersin.',
      choices: [
        { t: '“Pazar gecesi. Kaptanın bileğini tuttun mu?”', to: 'i6a', set: 'bilek_sordun', guven: { nazli: -1 } },
        { t: '“Kaptan sana tersanede ne söyledi? Gerçekten?”', to: 'i6b', set: 'kaptan_ne_dedi' },
        { t: '“Cemal sana yirmi iki mektup yazmış. Hiçbirini göndermemiş.”', to: 'i6c', set: 'mektuplari_soyledin', guven: { nazli: +1 } }] },

    i6a: { set: 'vapur_guverte', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'Nazlı’nın yüzü kıpırdamıyor; sonra sağ elini kaldırıp sana gösteriyor: ince, uzun parmaklar, kısa kesilmiş tırnaklar.'],
      ['nazli', 'Tuttum. İfademde de söyledim. Bir dakika. Belki daha fazla.'],
      ['nazli', 'Islak bir bilek tutulmaz. Kaydı.'],
      [N, 'Sesi düz, bir sahnenin satırı gibi; ama gözleri bir an elinden ayrılmıyor, o eli ilk kez görüyormuş gibi.'],
      ['nazli', 'Bir dakika boyunca bir adamın bileğini tuttun mu hiç? Suyun içinde, halatların arasında, sana bakarken?'],
      ['nazli', 'Bir dakika uzundur. Bir romanın bir bölümü kadar.'],
      [N, 'Bir dakika, bir romanın bir bölümü kadar. Bu sözü bir yerde daha duymuştun; Adli Tıp’ta, bir doktorun dosyasında: bir dakikaya yakın.', 'doktora_bilek'],
      [N, 'Elini indirip paltosunun cebine sokuyor; cebin içinden Moda sahilinde de duyduğun o kâğıt hışırtısı geliyor.'],
      [N, 'Yarın gece, diyor; son sefer, ben de bineceğim. Bunu ifadesinde değil, sana söylüyor.']],
      next: 'i6x' },

    i6b: { set: 'vapur_guverte', mood: 'gergin', on: ['nazli'], lines: [
      ['nazli', 'Gerçekten mi? İfademde yazdım. Cemal’i kendisinin öldürdüğünü söyledi.'],
      [N, 'Sana bakıyor ve sen hiçbir şey söylemiyorsun; gazeteciliğin ilk dersi: sen sus, karşındaki sessizliği doldurur.'],
      [N, 'Ama Nazlı bu dersi senden önce almış ve o da susuyor; pervane köpürüyor, bir martı çığlık atıyor.'],
      ['nazli', 'Peki. Bir şey daha söyledi.'],
      ['nazli', '“Rıza’nın kızı” dedi. “Ben sana bir şans vermek istiyorum. Git, kendin söyle. Ben arkandan gelirim. Söylemezsen ben söylerim.”'],
      ['nazli', 'Sonra kalbi tuttu. Bir sayfa uzattı bana. Almadım. Sonra kalas. Sonra su.'],
      [N, 'Bora bir kadının Kaptanın uzattığı kâğıdı almadığını görmüştü. Bunu ona kim anlattı? Kimse; kendisi anlatıyor.', 'borayi_sikistirdin'],
      [N, 'Kendisi anlatıyor: bir şans, git kendin söyle. Ama ifadesinde bu cümleler yok; ifadesinde bir katil kaptan ve bir intihar var.'],
      [N, 'Nazlı bunu yüzünde görüyor ve yorgun bir gülümsemeyle gülümsüyor.'],
      ['nazli', 'Yarın gece. Son sefer. Belki söylerim. Belki ben de bir şans veririm kendime.']],
      next: 'i6x' },

    i6c: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı korkuluktan doğruluyor; bir an hiçbir şey anlamıyor, ya da anlamak istemiyor.'],
      ['nazli', 'Mektup. Cemal mektup yazamazdı. Kâğıda bağırırdı.'],
      [N, 'Yirmi iki zarf, diyorsun; her kasım bir tane, hepsinde aynı ad, ve sonuncusunun üstünde: bu akşam vapurda yüzüne söyleyeceğim.'],
      [N, 'Nazlı’nın eli korkuluğu kavrıyor ve parmakları bembeyaz kesiliyor.'],
      ['nazli', 'Bu akşam. Perşembe.'],
      ['nazli', 'Bana bir şey söyleyecekti. Telefonda “gel” dedi. “Sana bir şey söyleyeceğim.” Ben de...'],
      [N, 'Cümlesini bitirmiyor, bitiremiyor; bir cümleyi bitirmeden durdurmak, bu sefer bir işaret değil, bir nefes.'],
      ['nazli', 'Ben de yirmi yıldır söyleyeceği tek şeyin adım olduğunu sanıyordum. Adım. Jenerik. Işıkçıdan sonra.'],
      [N, 'Korkuluğa yaslanıp gözlerini kapatıyor; arkasında pervanenin beyaz, uzun köpüğü bir kalas gibi uzanıyor.'],
      ['nazli', 'Yarın gece son sefer. Mektupları getir. Lütfen.'],
      [N, 'Lütfen. Bu hafta Nazlı Erk’in ağzından ilk kez çıkan kelime; bir rica, bir yalvarma değil, bir kapının aralanışı.']],
      next: 'i6x' },

    // ---------- Salon: Kadıköy’e on dakika ----------
    i6x: { set: 'vapur', mood: 'gece', on: ['ece', 'kemal', 'komiser'], lines: [
      [N, 'Salona iniyorsun; Kadıköy’e on dakika var. Salon sessiz; eski kaptanlar fısıldaşıyor, bir simitçi şapkasını dizine koymuş.'],
      [N, 'Ece sobanın olmadığı bir köşede oturuyor; yanındaki yer boş, Nazlı için ayrılmış. Önce sana, sonra boş yere, sonra yine sana bakıyor.'],
      [N, 'Kemal Usta salonun ortasında termosunun kapağına çay doldurup birine, sonra bir başkasına uzatıyor; kendi çayını hiç içmiyor.'],
      [N, 'Komiser kapının yanında ayakta, defteri kapalı, elleri paltosunun ceplerinde; herkese bakıyor ama kimseye bakmıyormuş gibi.'],
      [N, 'Fehime Teyze arka sırada mandalina soyup kabuğunu filesine koyuyor; gözleri kapalı, ama bir gözü açık.'],
      [N, 'Kıç güvertesinde Nazlı’yla konuştuğunuz salondan görünmüş olmalı. Ece’nin bakışında bir soru, Kemal Usta’nınkinde bir merak, Komiserinkinde ise hiçbir şey; en çok o.'],
      [N, 'Elinde son bölümün zarfı, cebinde belki bir defter; Kadıköy’e on dakika.']],
      ipucu: 'Bu salonda kimin yanına oturduğun, yarın gece o kişinin sana ne kadar yakın duracağını belirler. Bir oyuncu, bir çaycı, bir polis.',
      choices: [
        { t: 'Ece’nin yanına, Nazlı’nın boş yerinin öbür yanına otur.', to: 'i6y', set: 'ece_yaninda9', guven: { ece: +1 } },
        { t: 'Kemal Usta’nın yanına git; termosu tutmasına yardım et.', to: 'i6y', set: 'kemal_yaninda9' },
        { t: 'Komiserin yanına, kapıya git.', to: 'i6y', set: 'komiser_yaninda9', guven: { komiser: +1 } }] },

    i6y: { set: 'vapur', mood: 'gece', on: ['ece', 'kemal', 'komiser'], lines: [
      [N, 'Ece’nin yanına oturuyorsun; kıpırdamıyor ama omzu omzuna hafifçe değiyor.', 'ece_yaninda9'],
      ['ece', 'Kıç güvertesinde ağladı mı? Hiç ağlamaz. Yirmi yıldır bir kere ağladığını görmedim.', 'ece_yaninda9'],
      ['ece', 'Yarın gece onun yanına oturacağım. Söz verdim. Ama elim seninkine yakın olacak; bunu da sana söz veriyorum.', 'ece_yaninda9'],
      [N, 'Topuksuz ayakkabısının burnuyla yerdeki bir mandalina kabuğunu sessizce itiyor; bir şey öğrenmiş birinin sessizliğiyle.', 'ece_yaninda9'],
      ['ece', 'Bir şey daha. Yarın gece güverteye çıkarsa, sen arkasından çık. Ben salonda kalırım; bu sefer sandala değil.', 'ece_yaninda9'],
      [N, 'Kemal Usta’nın yanına gidip termosu tutuyorsun, o da kapağa çay dolduruyor; bir kaptan, bir tayfa, bir simitçi, herkes bir yudum alıyor.', 'kemal_yaninda9'],
      ['kemal', 'Yarın son sefer. Bir çay ocağı kuracağım. Şirket izin vermese de. On yedi yıl son kez.', 'kemal_yaninda9'],
      ['kemal', 'O hanıma da çay vereceğim. Teşekkür eder. Her zaman teşekkür eder. Ben de bu sefer bir şey söyleyeceğim ona.', 'kemal_yaninda9'],
      [N, 'Ne söyleyeceğini sormuyorsun; Kemal Usta termosun kapağını kapatırken eli bir an titriyor.', 'kemal_yaninda9'],
      [N, 'Komiserin yanına gidiyorsun; Komiser sana değil, kapının camından denize bakıyor.', 'komiser_yaninda9'],
      ['komiser', 'Yanımda durmayın demiştim. Yine de geldiniz.', 'komiser_yaninda9'],
      ['komiser', 'Yarın gece bir şey olacak. Bunu yirmi yıllık bir polis olarak değil, bir hafta boyunca sizi izleyen biri olarak söylüyorum. Hazır olun.', 'komiser_yaninda9'],
      [N, 'Cebinden bir şey çıkarıp avucuna bırakıyor: kendi kartviziti, arkasında elle yazılmış bir saat, 23.15, ve bir kelime: Sıra.', 'komiser_yaninda9'],
      [N, 'Vapur yavaşlıyor, Kadıköy; usturmaçalar iskeleye sürtünüyor. Bir hafta önce bir gece yarısı aynı ses; bu sefer gün ışığında.'],
      [N, 'Nazlı kıç güvertesinden iniyor; salondan geçerken kimseye bakmıyor, Ece’nin yanındaki boş yere oturmuyor ve kalasa yürüyor.']],
      next: 'i7' },

    // ---------- Kadıköy iskelesi ----------
    i7: { set: 'iskele', mood: 'gece', on: ['komiser', 'kemal', 'sevim'], lines: [
      [N, 'Kadıköy iskelesinde tabut altı eski kaptanın omzunda kalası iniyor; Kemal Usta termosunu bırakıp arkalarından yürüyor.'],
      [N, 'Yusuf Reis kalasın başında durup inmiyor, tabutun arkasından bakıyor; yirmi iki yıl önce bir başka tabutun ardından koşarak indiği kalas bu değil, ama iskele aynı.'],
      [N, 'Kasket tabutun üstünde; rüzgâr onu bir an kaldırıyor, Metin uzanıp tutuyor ve yerine koyuyor.'],
      [N, 'Cenaze arabası gidiyor ve kalabalık dağılıyor. İskelenin önünde Komiser Feride, yanında Sevim, Bora ve Ece; Nazlı biraz uzakta, bir direğin dibinde.'],
      ['komiser', 'Herkese bir şey söyleyeceğim. Bir kere.'],
      ['komiser', 'Yarın gece Nilüfer Hanım son seferini yapacak. Karaköy, saat yirmi üçü on beş. Kadıköy’e.'],
      ['komiser', 'Hepiniz bineceksiniz. Geçen perşembe oturduğunuz yere oturacaksınız. Aynı saatte aynı şeyi yapacaksınız.'],
      ['komiser', 'Buna canlandırma diyoruz. Savcı izin verdi. Benim ricam üzerine; ilk kez bir ricam kabul edildi.'],
      [N, 'Bir an iskelede yalnızca martılar konuşuyor; uzakta bir vapurun düdüğü, bir simitçinin tablasının tıkırtısı, annesine bir şey soran ve susturulan bir çocuk.'],
      [N, 'Kimse bir şey söylemiyor. Sevim eldivenlerini çıkarıyor, Bora annesine, Ece Nazlı’ya, Nazlı ise denize bakıyor.'],
      [N, 'Kaptanın adını temizlemek için savcıya gitmişti; savcı bunun yerine ona bir vapur vermiş.', 'savciya_git'],
      [N, 'Bir hafta önce aynı iskelede, şafakta bir sedye inmişti, bugün bir tabut; iskelenin tahtaları ikisini de aynı sesle karşıladı.'],
      [N, 'Komiser herkesin önünde sana dönüyor.'],
      [N, 'Fehime Teyze filesini göğsüne bastırıp başını sallıyor: “Ben yine uyurum. Bir gözüm açık.” Komiser ona bakıyor ve gülümsememek için dudağını ısırıyor.'],
      ['komiser', 'Siz de bineceksiniz. Ve bir şey daha. Bu canlandırmayı biri anlatacak. Saat saat. Kim anlatsın?']],
      ipucu: 'Bir geceyi kim anlatırsa, o gece onun gözüyle yeniden yaşanır. Sen anlatırsan herkes sana bakar; Nazlı anlatırsa herkes ona bakar; Komiser anlatırsa kimse kimseye bakmaz.',
      choices: [
        { t: '“Ben anlatırım.”', to: 'i7a', set: 'canlandirma_sen', guven: { komiser: +1 } },
        { t: '“Nazlı Hanım anlatsın. O bir senarist.”', to: 'i7b', set: 'canlandirma_nazli', guven: { nazli: +1 } },
        { t: '“Siz anlatın, Komiserim. Ben dinlerim.”', to: 'i7c', set: 'canlandirma_komiser' }] },

    i7a: { set: 'iskele', mood: 'gece', on: ['komiser', 'nazli'], lines: [
      [N, 'Ben anlatırım, diyorsun ve sesin iskelenin saçağında yankılanıyor.'],
      [N, 'Komiser bunu bekliyormuş gibi başını sallıyor.'],
      [N, 'Nazlı direğin dibinden sana uzun uzun bakıyor; bir yazarın eserinin başka birinin sesinden okunacağını öğrendiği an.'],
      [N, 'Gülümsüyor, sonra başını eğip topuksuz ve sessiz adımlarla uzaklaşıyor.']],
      next: 'i8' },

    i7b: { set: 'iskele', mood: 'gece', on: ['komiser', 'nazli'], lines: [
      [N, 'Nazlı Hanım anlatsın, diyorsun; o bir senarist, sahneleri o yazar.'],
      [N, 'Herkes Nazlı’ya dönüyor ve Nazlı direğin dibinde bir an hiç kımıldamıyor.'],
      ['nazli', 'Ben mi? Peki.'],
      ['nazli', 'Yirmi yıl Cemal’in sahnelerini yazdım. Bir tane de onun son gecesini yazarım.'],
      [N, 'Komiser kaşını kaldırıp sana bakıyor, anlamaya çalışıyor; sonra anlıyor gibi, yüzünde o çok kısa gülümseme beliriyor.'],
      ['komiser', 'Bir senarist kendi sahnesini anlatırken nerede duraklayacağını bilir. Biz de o duraklamaları dinleriz.']],
      next: 'i8' },

    i7c: { set: 'iskele', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser bir an sana bakıp başını sallıyor.'],
      ['komiser', 'Peki. Ben anlatırım. Ben anlatınca kimse kimseye bakmaz; herkes bana bakar.'],
      ['komiser', 'Siz bakın. Herkese. Ben anlatırken.'],
      [N, 'Bu bir görev: bir gözün bir salonun içinde yüzden yüze dolaşması, perşembe gecesi floresan titrerken yaptığın gibi.', 'izledin']],
      next: 'i8' },

    // ---------- Gün batımı: Metin ----------
    i8: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Akşam, Kadıköy iskelesinin karşısındaki çay bahçesi; güneş Sarayburnu’nun arkasına iniyor ve su önce turuncu, sonra pembe, sonra gri oluyor.'],
      [N, 'Metin bir masada iki bardak çayla bekliyor; seninkinin yanında iki şeker, kendisininkinin yanında hiç.'],
      [N, 'Bir hafta önce bu çay bahçesi için bir çay sözü vermişti, sabah altıda açar; bir haftadır her yolu buraya çıktı.'],
      ['metin', 'Yarın son sefer. Ben makinede. Komiser motoru yirmi üçü otuz sekizde durdurmamı istedi. Aynı saatte.'],
      ['metin', 'Bir motoru bilerek durdurmak... ömrümde yapmadım. Yarın yapacağım.'],
      [N, 'Kuzguncuk yokuşunda bir balkon kapısı açılıp kapanmıştı; bundan sonra burada başka bir şey oldu diyeceğim, demişti.', 'yokusta_opustun'],
      [N, 'Dün gece balkonunda battaniyenin altında elini tutup gelecek perşembe binmeni istemişti; bilirim orada olduğunu, demişti.', 'metinle_kaldin'],
      ['metin', 'Bir şey soracağım. Yarından sonra. Vapur sökülünce, ben işsiz kalınca, sen haberini yazınca.'],
      [N, 'Masada bir martı tüyü var; Metin onu bir kalem gibi parmaklarında çevirip masa örtüsüne görünmez bir şey yazıyor.'],
      ['metin', 'Şirket bana başka bir vapur verecekmiş. Daha yeni. Motoru bilgisayarlı. Nabzı yok; ekranı var.'],
      ['metin', 'Yarından sonra ne olacak?'],
      [N, 'Rüzgâr çay bahçesinin tentesini kaldırıp indiriyor, bir garson masaların arasında koşturup bardak topluyor; kimse ikinize bakmıyor.'],
      [N, 'Soru basit, cevabı değil; bir cinayetin son gecesine bir gün kala bir adam sana yarından sonrasını soruyor.']],
      ipucu: 'Bu soruya ne dersen, yarın gece makine dairesinde motoru durduran elin ne kadar titreyeceğini belirlersin.',
      choices: [
        { t: '“Yarından sonra bu çay bahçesi. Sabah altı. Her sabah.”', to: 'i8a', set: 'metine_soz', guven: { metin: +1 }, toast: 'Metin’in yüzü bir anda aydınlandı.' },
        { t: '“Önce bitsin. Sonra konuşalım.”', to: 'i8b', set: 'once_bitsin' },
        { t: 'Cevap verme. Masanın üstünden eğil, onu öp.', to: 'i8c', set: 'iskelede_opustun', guven: { metin: +1 }, toast: 'Bir martı masanın kenarından havalandı.' }] },

    i8a: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Yarından sonra bu çay bahçesi, diyorsun; sabah altı, her sabah.'],
      [N, 'Metin’in yüzü bir anda aydınlanıyor, sonra aydınlandığını gördüğün için utanıp başını eğerek çayına bakıyor.'],
      ['metin', 'Her sabah. İki şeker.'],
      ['metin', 'Ben de şekersiz değil artık. Bir tane. Seninle ortada buluşuruz.'],
      [N, 'Kendi bardağına bir şeker atıp karıştırıyor ve kaşığı bardağın içinde bırakıyor; Cemal Ulubay gibi değil, bir çocuğun unuttuğu gibi.']],
      next: 'i9' },

    i8b: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Önce bitsin, diyorsun, sonra konuşalım.'],
      [N, 'Metin başını sallıyor ve anlıyor; ama gözlerinde bir şey bir floresan gibi bir an sönüp yeniden yanıyor.'],
      ['metin', 'Haklısın. Önce bitsin. Ben de makinede bitireyim işimi.'],
      ['metin', 'Ama bir şey söyleyeyim. Bitince ben buradayım. Sabah altı. Beklemeyi biliyorum; gördün.'],
      [N, 'Gülüyorsun; bir basamak, bir simit, bir kamera. O da gülüyor.'],
      [N, 'Kalkarken elini bir an masanın üstünde seninkinin üstüne koyuyor; bir söz değil, bir yer tutma, bir vapurda bir sırayı birine saklar gibi.']],
      next: 'i9' },

    i8c: { set: 'iskele', mood: 'safak', on: ['metin'], lines: [
      [N, 'Cevap vermiyorsun; masanın üstünden eğiliyorsun ve çay bardakları sallanıyor.'],
      [N, 'Metin bir an şaşırıyor, sonra gözlerini kapatıyor; bir martı masanın kenarından havalanıyor ve kanatlarının sesi yüzüne kadar geliyor.'],
      [N, 'Bardaklardan biri devrilip çayı masa örtüsüne yayılıyor, ama ikiniz de fark etmiyorsunuz.'],
      [N, 'Kısa ve sıcak; çay ve tuz. Kadıköy iskelesine bir vapur yanaşıyor ve düdüğünü çalıyor, tam zamanında.'],
      [N, 'Ayrıldığınızda Metin bir süre bir şey diyemiyor, sonra gülüyor.'],
      ['metin', 'Bu bir cevap mı?'],
      [N, 'Başını sallıyorsun: evet, bu bir cevap.']],
      next: 'i9' },

    // ---------- Gece: son bölüm ----------
    i9: { set: 'iskele', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece, Kadıköy iskelesinin saçağının altında bir bank; herkes gitmiş, son vapur kalkmış.'],
      [N, 'Elinde Nazlı’nın “Okuyucuya. Son bölüm.” yazan zarfı var; açıyorsun.'],
      [N, 'İlk sayfanın köşesinde eski bir çay halkası var; yirmi iki yıl önce bir kız bu sayfayı bir bardağın yanında yazmış, belki iki şekerli.'],
      [N, 'Daktilo, e harfi yukarıda; kaptanın son gecesi, bir kızın iskelede beklerken hayal ettiği.'],
      [N, 'Fırtına, dümen ve köşke gidip gelen genç bir adam; romanda adı yok, yalnızca uzun bir paltosu var.'],
      [N, 'Kaptan defterine son sayfayı yazıyor: kızım iskelede bekliyor, ona söyleyin, bitmedi, durdu.'],
      [N, 'Defterin gerçek son sayfasını gördün; harfi harfine aynı. Bir kız, okumadan, bir babanın elini yazmış.', 'defteri_actin'],
      [N, 'Sonra vapur yanaşıyor, yolcular iniyor ve kaptan köşkte oturuyor.'],
      [N, 'Ve son paragraf: kızı kalasın başında bekliyor, babası inmiyor, kız bir süre daha bekliyor.'],
      [N, 'Sonra kalası ilk kez kendisi çıkıyor; babasının vapuruna.'],
      [N, 'Son cümle; romanın yirmi iki yıldır kimsenin okumadığı son cümlesi.'],
      [N, '“Kızı köşkün kapısını açtı ve babasının elini dümenden aldı; vapur bekledi;”'],
      [N, 'Noktalı virgül; romanın son işareti. Bir nokta değil; bitmedi, durdu.'],
      [N, 'Sayfanın altında kurşun kalemle, dik, düzenli ve küçük, bu hafta yazılmış bir not var.'],
      [N, '“Bu romanın son cümlesini yirmi iki yıldır değiştirmek istiyorum. Yarın gece, son seferde, değiştireceğim. Okuyucu orada olsun.”'],
      [N, 'Kâğıtları zarfa geri koyuyorsun; bankın tahtası soğuk. Karşında Haydarpaşa’nın sönük kulesi; bir hafta önce bu saatte motor durmuştu.'],
      [N, 'Bir hafta: ölü bir yapımcı, ölü bir kaptan, mühürlü bir mektup, bir defter, yirmi iki zarf ve bitmemiş bir romanın son cümlesi.'],
      [N, 'Telefonun titriyor; bir mesaj: N.'],
      [N, '“Yarın. Yirmi üçü on beş. Kalasın başında bekleyeceğim; bu sefer gerçekten. Son vapur kimseyi beklemez; ben bekleyeceğim.”'],
      [N, 'Kalası ilk kez kendisi mi çıkacak, yoksa bir başkasının elini mi tutacak? Ve yarın gece, son seferde, kim inecek, kim inemeyecek?'],
      [N, 'Devam edecek.']],
      gelecek: 'Final bölümünde: Son Düdük. Karaköy, yirmi üçü on beş. Aynı vapur, aynı salon, aynı saatler. Bu sefer bir isim söyleyeceksin; ve kanıtın sırayla elinde olmalı.' }
  }
};
