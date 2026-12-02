import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 9: "Kavanozun Dibi"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ofis (ofis), kafe (Köşe Kahve ve arkasındaki boş dükkân), ev (ev), iskele (Karaköy, pazar akşamı).
// Okunan önceki bayraklar: tuzak_dort / tuzak_iki / tuzak_yok, tolga_izle / defne_izle, nurten_ortak / nurten_izle, cikis_kaan / cikis_arda,
//   dans_kaan / dans_arda / dans_nurten, baba_gonder / baba_birlikte, mulakat_evet / mulakat_hayir / mulakat_belki, mektup_affet,
//   tolga_oyun, kaan_tuzak_soyle, defne_saril, arda_is, mezar_kaan.
// Bu bölümün bayrakları (10. bölüm kullanır):
//   plan_selma / plan_final / plan_tolga      kanaryadan sonra ne yapılacağı
//   nurten_teselli / nurten_soyle / nurten_ortaya   Nurten'in 2015 kâğıdı
//   sunum_sen / sunum_defne / sunum_birlikte  finali kim sunacak
//   kose_evet / kose_belki / kose_hayir       Arda'nın stüdyo teklifi
//   anne_kaan / anne_arda / anne_selma        annen ofise gelince kimi tanıştırdın
//   abi_yuzles / abi_firsat / abi_sus         perşembe gecesi Tolga'yla (abi_firsat: "Kendin söyle abi")
//   kapanis_kus / kapanis_kum / kapanis_bardak   gerçek kapanış karesi
//   pazar_aile / pazar_kaan / pazar_arda / pazar_defne   finalden önceki son akşam
// Kanon: "Bir bardak yeter." 2015'te Nurten'in kavanoza attığı kâğıt; Tolga aldı, ödülü kazandı, Parlak onu bu yüzden çağırdı.
//   Parlak'ta bir yıl tutunamadı; Kavanoz'dan bir fikir daha götürdü; Cem bunu biliyor ve on yıldır onu bununla tutuyor. Selma yalnızca utandığını biliyordu.
//   Parlak cuma sundu. Feride iki ajansı pazartesi aynı odaya çağırdı: Kavanoz'un Demlik'i, saat 11.00; Cem Parlak da gelecek.
//   Kapanış kuşlar: babanın karikatürü (bisikletli postacı, çantasından kuşlar). Tapu mülakatı pazartesi 10.00.

export const cast = {};

export const bolum9 = {
  start: 'h0',
  nodes: {
    h0: { set: 'ofis', bolum: 'Bölüm 9 · Kavanozun Dibi', on: ['defne'], lines: [
      [N, 'Bir kanarya öttü, ya da ötmedi. Pazartesi sabahı Demlik’in camlı kapısının arkasında Defne’yle baş başasınız; final sunumuna yedi gün var ve bir abiye ne yapacağınızı bilmiyorsunuz.'],
      [N, 'Saat dokuz buçuk. Tolga simitlerini dağıttı, kupasına çay doldurdu, masasına oturup kulaklığını taktı; ekranında final sunumu, kilitli, onun bilgisayarında. Arada bir başını kaldırıp ofise bakıyor ve gülümsüyor.'],
      [N, 'Defne Demlik’in kapısını kapatıp telefonunu ekranı yukarı bakacak şekilde masaya bırakıyor. Parlak’ın son karesi orada: ters telefon, aydınlanan ekran, beşinci dakika senin.', '!tuzak_yok'],
      [N, 'Defne Demlik’in kapısını kapatıp telefonunu masaya bırakıyor. Parlak’ın son karesi orada; sizin gerçek kapanışınız. Tuzak kurmamıştınız ve şimdi gerçek kapanış onlarda.', 'tuzak_yok'],
      ['defne', 'Elimizde ne var? Bir yazım hatası. Bir yazıcı kaydı, belki. Bir turnike, belki. Bir kupa, belki. Bir kanarya, belki. Her şey “belki”. Ama hepsi aynı yöne bakıyor. Bir masaya. Şu masaya.'],
      [N, 'Defne başıyla camın ötesini gösteriyor. Tolga masasında, kupası elinde, eski bir şarkı mırıldanıyor; kulaklığından taşan müzik değil, kendi sesi.'],
      [N, 'Gazinonun taraçasında “Cem, son sürüm bende” demişti ve sen duymuştun. Şimdi aynı ses camın ötesinde bir şarkı mırıldanıyor.', 'tolga_izle'],
      [N, 'Gazinonun taraçasında “Cem, son sürüm bende” demişti ve Defne duymuştu. Defne’nin elleri şimdi masanın üstünde yumruk olmuş.', 'defne_izle'],
      [N, 'Nurten Abla tuzağı biliyor; boynundaki zincirde anahtar. Masasından arada bir Demlik’e bakıyor; dışarıdaki göz.', 'nurten_ortak'],
      [N, 'Kaan da tuzağı biliyor, çünkü sen söyledin. İzinde, evinde, ama her sabah sana tek kelimelik bir mesaj atıyor: “Bugün?” Kaan’ın en uzun romantik metni.', 'kaan_tuzak_soyle'],
      [N, 'Demlik’in yuvarlak masasının ortasındaki demlik bu sabah dolu; Defne doldurmuş. Feride Hanım’ın bardaklarından ikisi önünüzde, tavşan kanı. Çay soğuyor, ikiniz de içmiyorsunuz.'],
      [N, 'Pencereden Haliç’in pazartesi ışığı giriyor: köprüde oltalar, bir vapurun dumanı, martıların sabah kavgası. Dışarıda dünya her zamanki gibi; Demlik’in camları arasında ise bir kanarya susmuş, bir kanarya ötmüş.'],
      ['defne', 'Üç yol var. Selma Hanım’a şimdi gideriz. Ya da finale kadar bekleriz, Feride Hanım’ın önünde açarız. Ya da önce Tolga’yla konuşuruz. Yalnız. Ona bir şans veririz. Hangisi?'],
      [N, 'Defne’nin sesi düz, ama gözleri camın ötesinde, Tolga’nın sırtında. Tolga bu sabah ona simit vermişti; Defne yemedi, masasının kenarında poşetinde duruyor.']],
      ipucu: 'Bir kanıtın kime, ne zaman gösterildiği, onu bir kanıt ya da bir silah yapar. Bir şans vermek ise bazen kanıttan daha çok şey söyletir.',
      choices: [
        { t: '“Selma Hanım’a. Bugün. O bilmeli.”', to: 'h0b', set: 'plan_selma', guven: { kaan: +1 } },
        { t: '“Finale kadar bekleyelim. Feride Hanım’ın önünde. Herkesin önünde.”', to: 'h0b', set: 'plan_final', guven: { defne: +1 } },
        { t: '“Önce Tolga’yla konuşalım. Abi o. Bir şansı olmalı.”', to: 'h0b', set: 'plan_tolga', guven: { anne: +1 } }] },

    h0b: { set: 'ofis', on: ['defne', 'selma'], lines: [
      [N, 'Selma Hanım’ın kapısını çalıyorsunuz. Selma Hanım ikinizi görünce gözlüğünü başından indirip kapıyı kapatıyor. Her şeyi anlatıyorsunuz ve Selma Hanım bir kez bile kesmiyor.', 'plan_selma'],
      ['selma', 'Biliyordum. Biliyordum ve bilmek istemedim. Yirmi beş yıl. Peki. Finalde. Feride’nin önünde. Ama bir şartla: Tolga’nın da konuşma hakkı olacak. Bu ofiste kimse kendini savunmadan yargılanmaz. Kaan bile.', 'plan_selma'],
      [N, 'Defne bir süre camın ötesine bakıyor; Tolga’nın sırtına, kupasına, simit poşetine. Sonra gözlerini kapatıp bir nefes alıyor; eczanedeki babası gibi, reçeteyi vermeden önce.', 'plan_final'],
      [N, 'Defne başını sallıyor. “Finalde” diyor. “Feride Hanım bir isim duymaya gelecek. Biz de götüreceğiz.” Telefonunu cebine koyuyor. Camın ötesinde Tolga kulaklığını çıkarıp size bakıyor ve el sallıyor.', 'plan_final'],
      [N, 'Defne bir süre susuyor, sonra yavaşça başını sallıyor. “Abi” diyor. “Peki. Ama ben gelmeyeceğim. Benim adımı kullandı. Ben onunla bir masaya oturamam. Sen otur.” Kapıyı açıp çıkıyor.', 'plan_tolga'],
      [N, 'Kapıdan çıkarken Tolga’nın masasının önünden geçiyorsunuz. Tolga başını kaldırıp gülümsüyor; Defne gülümsemiyor, sen gülümsüyorsun, yani yüzün senin yerine. Tolga’nın kaşları bir milim kalkıyor.'],
      [N, 'Ofise dönüyorsunuz, herkes masasında. Brif yazıcının üstünde; yazıcı soğuk ama kedi yine de orada, alışkanlık. Selma Hanım’ın odasından terlik sesleri geliyor ve herkese salı sabahı kavanoz okuması olduğunu hatırlatıyor.']],
      next: 'h1' },

    h1: { set: 'ofis', on: ['selma', 'nurten', 'tolga', 'defne'], lines: [
      [N, 'Salı sabahı, kavanoz okuması; herkes yarım daire olmuş. Selma Hanım bu sefer kavanozu masaya koymuyor, bir bebek gibi kucağına alıyor.'],
      ['selma', 'Bugün farklı bir şey yapacağım. Kavanozun dibinden okuyacağım. En eski kâğıtlardan. Yirmi beşinci yılın haftası. Eskiler de konuşsun.'],
      [N, 'Selma Hanım elini kavanozun dibine kadar sokuyor; ilk gün kavanozu yıkadığınızda geri koyduğunuz şakaların, imzasızların, eski kâğıtların arasına. Birini çekiyor.'],
      [N, 'Sararmış, köşeleri yumuşamış bir kâğıt. Selma Hanım açıyor, gözlüğünü indirip okuyor.'],
      ['selma', '“Bir bardak yeter.” Tarihi yok. İmzası yok. Ama...'],
      [N, 'Kâğıdın köşesinde soluk, kahverengi, yuvarlak bir çay halkası var; on yıl önceki bir sabahın çayı. Kâğıt kavanozun dibinde on yıl beklemiş, ilk gün sizin ellerinizden geçip geri konmuş.'],
      [N, 'Selma Hanım duruyor ve kâğıda bir kez daha bakıyor. Ofiste herkes bu cümleyi biliyor: Tolga’nın plaketindeki cümle; Yılın Metni, 2015, Yalınkat Çay. Tolga kalın, bol bir kahkaha atıyor.'],
      ['tolga', 'Benim! Benim cümlem! Kavanoza da atmışım demek, unutmuşum. Vay be. On yıl. Selma, ver onu bana, çerçeveletirim.'],
      [N, 'Tolga elini uzatıyor, ama Selma Hanım kâğıdı vermiyor; ışığa tutup el yazısına bakıyor. Yuvarlak, sıkı, küçük harfler. Tolga’nınki değil; Tolga’nın el yazısı iri, kalın, köşesinde bir T.'],
      [N, 'Nurten Abla masasında, hesap makinesinin başında kıpırdamadan oturuyor; gözlükleri burnunun ucunda, yüzü bembeyaz.'],
      [N, 'İlk gün kavanozu boşaltırken bir kâğıt bulmuştunuz: “Bir gün bu ofiste bir kedi olacak.” Yuvarlak, sıkı, küçük harfler; Nurten Abla’nın el yazısına benziyordu. Bu kâğıt da öyle.'],
      ['nurten', 'O benim. O benim el yazım. Ben attım onu. On yıl önce. Bir sabah, çay demlerken aklıma geldi. Kavanoza attım. Kimse okumayacak sandım. Sonra... sonra plaket geldi. Tolga’nın adıyla.'],
      [N, 'Ofis donuyor. Tolga’nın eli havada, gülüşü yüzünde boş bir çerçeve gibi asılı kalmış.'],
      ['nurten', 'Hiçbir şey demedim. Kavanozdaki kâğıtlar herkesindir, dedim. Selma öyle der. Kimsenin değil, herkesin. Tolga da biri, dedim. Ben bir şey demiyorum dedim. On yıl. Hiçbir şey demedim.'],
      [N, 'Nurten Abla’nın sesi kırılıyor. Gözlüklerini çıkarıp yeleğinin ucuyla siliyor, siliyor, siliyor.'],
      [N, 'Defne’nin eli bileğinde, sıkıyor; nefesi kesik kesik. Brif yazıcıdan inip Nurten Abla’nın ayaklarının dibine yürüyor ve bacağına sürtünüyor. Nurten Abla eğilip kediyi okşamıyor, ama ayağını da çekmiyor.'],
      [N, 'Tolga bir şey söylemiyor. Elini indirip kupasını kulpu dışarı dönük biçimde masaya bırakıyor ve ofisin kapısına yürüyor. Merdivenden ağır adım sesleri geliyor; aşağı, aşağı.'],
      [N, 'Bir yerde bir telefon çalıyor ve kimse açmıyor; bir süre çalıyor, sonra susuyor.'],
      [N, 'Pencereden bir martı çığlığı geliyor, kimse dönüp bakmıyor. Kavanoz Selma Hanım’ın kucağında; içindeki kâğıtlar ışığı yüzlerce küçük beyaz kanat gibi yansıtıyor.'],
      [N, 'Selma Hanım kâğıdı katlayıp avucunda tutuyor. Herkes Nurten Abla’ya bakıyor, Nurten Abla ise kimseye bakmıyor. Ona en yakın olan sensin.']],
      ipucu: 'Nurten Abla on yıl sustu. Şimdi onun yanında ne yapacağın, ona sesini mi yoksa sessizliğini mi geri vereceğini belirler.',
      choices: [
        { t: 'Nurten Abla’nın yanına git. Elini tut. Hiçbir şey söyleme.', to: 'h1b', set: 'nurten_teselli', guven: { anne: +1 } },
        { t: '“Abla, bunu finalde de söyle. Feride Hanım’ın önünde.”', to: 'h1b', set: 'nurten_soyle', guven: { kaan: +1 } },
        { t: 'Bütün ofise dön: “Bu bir kere olmadı. Her yudum bir mola da öyle. Beşinci dakika da.”', to: 'h1b', set: 'nurten_ortaya', guven: { defne: +1, kaan: -1 } }] },

    h1b: { set: 'ofis', on: ['nurten', 'selma', 'defne'], lines: [
      [N, 'Nurten Abla’nın elini tutuyorsun; eli soğuk, kuru, pudra şekeri kokuyor. Elini çekmiyor ve bir süre öyle duruyorsunuz. Sonra öbür eliyle lokum kutusunu açıp sana uzatıyor; ağlarken bile ikram etmeyi unutmuyor.', 'nurten_teselli'],
      ['nurten', 'Sen iyi bir çocuksun. Ben bir şey demiyorum. Ama sen iyi bir çocuksun.', 'nurten_teselli'],
      [N, 'Nurten Abla sana uzun uzun bakıyor. “Feride’nin önünde mi?” diyor. “Benim gibi bir muhasebeci mi? Bir müşterinin önünde?” Sonra içinde bir şey dikleşiyor. “Peki” diyor. “On yıl sustum. Bir kere konuşayım.”', 'nurten_soyle'],
      [N, 'Ofis sana dönüyor ve Selma Hanım’ın kaşları kalkıyor. Defne masasından kalkıp sessiz bir destek gibi yanına geliyor. Selma Hanım bir şey demiyor, ama kâğıdı avucunda daha sıkı tutuyor.', 'nurten_ortaya'],
      ['selma', 'Bir kere değil. Doğru. Ama ben bunu finalde duymak istiyorum. Burada değil. Bu ofiste Tolga’nın masası hâlâ onun. Pazartesiye kadar.', 'nurten_ortaya'],
      [N, 'Tolga öğleden sonra dönüyor ve kimseye bir şey söylemeden masasına oturuyor. Kupasını alıyor; kulpundan. İlk kez kulpundan tutuyor. Kulp dayanıyor ve yapıştırıcı çizgisi ışıkta parlıyor.'],
      [N, 'Ofis o öğleden sonra hiç bu kadar sessiz olmamıştı. Kimse radyoyu açmıyor, kimse lokum istemiyor; Nurten Abla’nın hesap makinesi bile susmuş. Nurten Abla ellerini kucağında birleştirmiş, pencereye bakıyor.'],
      [N, 'Bütün öğleden sonra Tolga’nın ekranı kapalı. Tolga bir kâğıda yazı değil, çizim yapıyor: bir kız, bir eskiz defteri, bir katedral. Siliyor, bir daha çiziyor.']],
      next: 'h2' },

    h2: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Çarşamba akşamı, Köşe Kahve. Kaan izinde; ofise giremiyor ama kafeye girebilir. Pencerenin yanındaki masada oturuyor, önünde üstünde hiçbir yazı olmayan şekersiz bir duble.'],
      [N, 'Tezgâhın arkasında yeni barmen kız var, ama kafenin arka kapısı açık. Kapının ardında boş bir dükkân görünüyor: tozlu raflar, kırık bir vitrin, yerde boya kutuları. Arda orada, merdivenin üstünde duvarı turuncuya boyuyor.'],
      [N, 'Kaan Arda’yı, Arda Kaan’ı görüyor; ikisi de kısa ve sert bir şekilde başını sallıyor. Kadıköy’den beri böyle; iki horozun nazik versiyonu.'],
      [N, 'Selma Hanım senin sayende Arda’yı Kavanoz’un çizeri yaptı. Arda kendi dükkânının duvarını boyarken bile Kavanoz’un final kareleri cebinde.', 'arda_is'],
      [N, 'Gazinodan Kaan’ın taksisiyle dönmüştün; Kaan’ın eli koltuğun ortasında, avucu yukarıydı. Bu akşam elleri bardağın etrafında.', 'cikis_kaan'],
      [N, 'Gazinodan Arda’yla köprüden yürümüştün ve Arda o gece bir dükkândan söz etmişti. İşte dükkân; turuncu bir duvar.', 'cikis_arda'],
      [N, 'Kaan bu akşam sakal gölgesini tıraş etmiş; siyah ceketi geri gelmiş ama kolları sıvalı, bileklerinde kalemin izi yok. İzin onu değiştirmiş; ya da yalnızca dinlendirmiş.'],
      ['kaan', 'Selma’yla konuştum. Telefonda. Finalde ben yokum, izindeyim. Ama sunumu biri yapacak. Tolga yapamaz. Bunu artık herkes biliyor. Selma “Kim?” dedi. Ben de “Kim isterse” dedim. Sana soruyorum.'],
      [N, 'Kaan bardağını durmadan çeviriyor. İzindeki iki haftada beklemeyi öğrenmiş gibi; ama şimdi beklemiyor, cevabı istiyor.'],
      [N, 'Kaan’ın gözleri sende. Ofiste hiç böyle bakmamıştı; bir takım lideri gibi değil, bir eşit gibi.'],
      [N, 'Mezarlık’ta onun ilk kâğıdını okumuştun: “Çay bekler. Sen de bekle.” On yıl önce, Selma’nın yeşil kalemiyle. Şimdi Kaan sana aynı kapıyı açıyor.', 'mezar_kaan'],
      ['kaan', 'Sen sunabilirsin. Fikir senindi. İlk iki kelime. Ya da Defne. Kapanış onun. Ya da ikiniz. İki stajyer, bir kadro, bir sunum. Selma’nın en sevmeyeceği şey bu. Belki de en seveceği.'],
      [N, 'Arka dükkândan bir ses geliyor. Arda merdivenden inmiş, elinde boya fırçasıyla kapının eşiğinde duruyor ve bir şey söylemeden dinliyor.']],
      ipucu: 'Feride Hanım’ın karşısında kim durursa, Feride Hanım o yüzü hatırlayacak. Tek başına durmak bir kadro getirebilir; birlikte durmak başka bir şey.',
      choices: [
        { t: '“Ben sunarım. İlk iki kelime benimdi; son cümle de benim olsun.”', to: 'h2b', set: 'sunum_sen', guven: { kaan: +1, defne: -1 } },
        { t: '“Defne sunsun. Bu kapanışı o yaptı, bu tuzağı o kurdu.”', to: 'h2b', set: 'sunum_defne', guven: { defne: +2 } },
        { t: '“Birlikte. Defne ve ben. Bir sunum, iki ses.”', to: 'h2b', set: 'sunum_birlikte', guven: { defne: +1, kaan: +1 } }] },

    h2b: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Kaan başını sallıyor. “Biliyordum” diyor. “İlk gün çay ocağını satamadın. Pazartesi Yalınkat’ı satacaksın.” Bardağını şerefe gibi kaldırıyor. Arda kapının eşiğinde fırçasını indiriyor.', 'sunum_sen'],
      [N, 'Kaan bir an şaşırıyor, sonra gülümsüyor. “Kadroyu ona mı veriyorsun?” diyor. “Bu sunum kadroyu belirleyecek, biliyorsun.” Başını sallıyorsun. Kaan uzun uzun bakıyor. “Selma bunu sevecek” diyor. “Ben de.”', 'sunum_defne'],
      [N, 'Kaan bütün yüzüyle gülüyor. “İki ses” diyor. “Selma bunu iki kez okuyacak. Bir sevinecek, bir sinirlenecek.” Telefonunu çıkarıp Selma’ya yazıyor ve cevap üç saniyede geliyor: “Peki. S.” Kavanoz’da en kısa mesaj yarışmasını Selma Hanım kazanıyor.', 'sunum_birlikte'],
      [N, 'Arda arka dükkânın eşiğinde bir adım öne çıkıyor; bir şey söyleyecek gibi, söylemiyor. Fırçasından yere bir damla turuncu boya düşüyor. Kaan önce damlaya, sonra Arda’ya bakıyor; bir an iki adam aynı şeye bakıyor: sana.'],
      [N, 'Kaan ceketini alıp kalkıyor ve kapıda Arda’ya dönüp ilk kez doğrudan ona konuşuyor.'],
      ['kaan', 'Turuncu güzel. Ama vitrinin camını değiştir. Kırık camın arkasında hiçbir şey satılmaz. Bunu bir reklamcıdan dinle.'],
      [N, 'Arda bir an ne diyeceğini bilemiyor, sonra gülüyor. “Kırmızı kalemle mi çizdin onu da?” Kaan da burnundan kısa bir gülüş kaçırıyor. Kapının çanı çalıyor ve Kaan gidiyor.'],
      [N, 'Kapı kapanınca dükkân daha da sessizleşiyor; yalnızca dışarıdan kafenin kahve makinesinin tıslaması ve bir müşterinin gülüşü geliyor. Arda bir süre kapıya bakıyor. “Kırmızı kalemli adam” diyor. “Fena değilmiş.”'],
      [N, 'Arda fırçayı bir boya kutusunun üstüne bırakıp sana dönüyor; yanağında, saçında, ellerinde turuncu boya var. Önce yalnızca sol tarafıyla, sonra iki tarafıyla gülümsüyor.']],
      next: 'h3' },

    h3: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arka dükkân tozlu, boya kokulu ve yarım: bir duvar turuncu, üçü gri. Yerde gazete kâğıtları ve üstlerinde boya damlaları; köşedeki taburenin üstünde Arda’nın kemirilmiş kalemlerle dolu kavanozu.'],
      [N, 'Dükkânın tavanı yüksek ve eski; bir zamanlar bir terzi dükkânıymış. Arda duvarın bir köşesinde eski bir tabelanın izini bulmuş, boyamadan bırakmış: “Dikiş ve Tadilat.” Tıpkı annenin babasının dükkânı gibi; bir şehrin bütün dükkânları birbirine benziyor.'],
      [N, 'Kapının yanında, yere dayalı, el yapımı ahşap bir tabela duruyor. Arda henüz boyamamış, ama harfleri kurşun kalemle çizmiş: “Köşe Stüdyo. Kahve ve Çizim.”'],
      ['arda', 'Kira üç ay peşin. Ekşi mayalı ekmeği sattığım parayla. Bir de Parlak’tan aldığım son ödeme; onlara ait olmayan bir şey yapmak için harcamak istedim. Kahve makinesini ikinci el buldum. Masaları kendim yapacağım.'],
      [N, 'Arda kollarını açıp dükkânın ortasında duruyor; bir hayalin içinde. İki yıl önce Eskişehir’de bir yurt odasında anlattığı hayal: küçük bir stüdyo ve bir köpek. Köpek de var: Fermuar, dükkânın kapısında boya kutusunu kokluyor ve muhtemelen tadına bakmayı planlıyor.'],
      [N, 'Arda turuncu duvara dokunup henüz yaş boyanın üstüne parmağıyla bir çizgi çekiyor; çizgi bir kuş kanadına dönüşüyor. Gülüyor. “Bak” diyor. “Duvar bile çizime dönüşüyor burada.”'],
      ['arda', 'Kahve sabahları. Öğleden sonra çizim. Akşam küçük işler: bir dükkânın tabelası, bir kafenin menüsü, bir çocuk kitabı. Reklam değil. Ama reklamdan anlayan biri olsa... fikirler, sloganlar, müşteriler. Bir ortak.'],
      [N, 'Arda sana bakıyor; bir soru, iki yıllık bir soru.'],
      [N, 'Gazino gecesi köprüde bu dükkândan söz etmiş, “Belki bir ortak lazım” demişti. O gece cevap vermemiştin.', 'cikis_arda'],
      [N, 'Gazinoda onunla yurt odasının adımlarıyla dans etmiştin ve o dört dakika hâlâ bu tozlu dükkânın havasında.', 'dans_arda'],
      [N, 'Babanın çizimini dergiye birlikte göndermiştiniz; senin martın, babanınki. Arda bunu biliyor; annen telefonda anlatmış. Annen Arda’yı hâlâ arıyor, ki bu da annenin kendi tarafını seçme biçimi.', 'baba_birlikte'],
      ['arda', 'Kadroyu alırsan Kavanoz’da kalırsın. Bilirim. Almazsan... ya da alıp istemezsen... Burada bir masa var. Pencerenin önünde. Ben boyadım. Turuncu.'],
      [N, 'Pencerenin önünde gerçekten bir masa var; turuncu, yarısı kurumamış. Üstünde siyah kalemle küçük bir tilki çizilmiş bir bardak duruyor.']],
      ipucu: 'Bir masa bir davet, bir söz değil. Ama bazı davetler bir hayatın yönünü değiştirir. Arda bir cevap bekliyor; cevabın, finalden sonrasını da etkileyecek.',
      choices: [
        { t: '“Evet. Bu masa benim. Finalden sonra, ne olursa olsun.”', to: 'h3b', set: 'kose_evet', guven: { arda: +2, kaan: -1 } },
        { t: '“Bilmiyorum Arda. Finalden sonra konuşalım. Ama masayı kimseye verme.”', to: 'h3b', set: 'kose_belki', guven: { arda: +1 } },
        { t: '“Ben Kavanoz’dayım Arda. Ama ilk müşterin ben olurum.”', to: 'h3b', set: 'kose_hayir', guven: { kaan: +1 } }] },

    h3b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda bir an hiçbir şey söylemiyor. Sonra fırçayı alıp tabelanın köşesine yan yana iki tilki çiziyor; boya kurumadan bir damla aşağı akıp ikisini birbirine bağlıyor.', 'kose_evet'],
      ['arda', 'Otogarda gelmedim. Bu sefer sen geldin. Ödeştik mi? Ödeşmedik. Ama başladık.', 'kose_evet'],
      [N, 'Arda başını sallıyor. “Kimseye vermem” diyor. Masanın üstündeki bardağı alıp pencerenin kenarına koyuyor; masanın senin olduğunu söyleyen bir işaret. “Bekler” diyor. “Masalar bekler.”', 'kose_belki'],
      [N, 'Arda yalnızca sol tarafıyla gülümsüyor. Sonra bir kâğıda “Müşteri no. 1” yazıp altına senin adını ekliyor ve kâğıdı tabelanın arkasına iğneliyor. “İlk sloganım senden” diyor. “Bedava değil ama.”', 'kose_hayir'],
      [N, 'Fermuar kapıdan içeri girip ayaklarının dibine yatıyor; kuyruğu boyadan turuncu olmuş. Arda gülüyor. “Bak” diyor. “O da seçti.”'],
      [N, 'Dükkânın kırık vitrininden dışarı bakıyorsun: Karaköy’ün akşamı, sokak lambalarından turuncu bir ışık, arkanda turuncu bir duvar. Bir şehir bir anda iki renkli olabiliyor.'],
      [N, 'Dükkândan çıkarken telefonun titriyor. Annen: “Yarın öğlen ofise geliyorum. Dolma yaptım. Herkese. Adres bende. Sakın itiraz etme.” Bu bir bildirim değil, bir ültimatom.']],
      next: 'h4' },

    h4: { set: 'ofis', on: ['anne', 'selma', 'nurten', 'kaan?anne_kaan'], lines: [
      [N, 'Perşembe öğlen ofisin mavi kapısı açılıyor ve içeri önce bir koku giriyor: zeytinyağı, limon, nane. Sonra annen geliyor; elinde iki büyük tencere, kolunda bir torba, yüzü kıpkırmızı. Seksen altı basamak.'],
      ['anne', 'Asansör yok mu bu binada? Seksen altı basamak! Ben bir şey demiyorum ama bu insanların dizi ne olacak? Merhaba. Ben annesiyim. Dolma getirdim.'],
      [N, 'Ofis bir an donuyor, sonra Nurten Abla ayağa kalkıp annenin tencerelerinden birini alıyor. İki kadın birbirine bakıyor; yirmi altı yıllık bir muhasebeci ve kırk bir yıllık bir anne. Zirve toplantısı başlamıştır.'],
      ['nurten', 'Hoş geldiniz! Ben Nurten. Muhasebe. Abla derler. Dolma mı? Yaprak mı biber mi? İkisi mi? Allah razı olsun.'],
      [N, 'Brif yazıcıdan inip annenin ayaklarına sürtünüyor ve annen eğilip kediyi okşuyor. “Kedileri varmış” diyor kendi kendine. “Baban sormuştu. İlk gün. Kedileri var mı diye.” Gülüyor.'],
      [N, 'Annenle Nurten Abla beş dakika içinde dost oluyorlar. Tencereler mutfakta, tabaklar masada, dolmalar dağıtılıyor; annen her tabağa bir limon dilimi, her limonun yanına bir kâğıt koyuyor: “Biri kimseye.”'],
      [N, 'Selma Hanım terlikleriyle odasından çıkıyor. Annen önce terliklere, sonra Selma Hanım’a, sonra yine terliklere bakıyor; ağzını açıyor, kapatıyor.'],
      ['selma', 'Selma. Burayı ben kurdum. Terlik benim fikrim. Fikir ayaktan girer. Siz de çıkarın isterseniz.'],
      [N, 'Annen bir an tereddüt ediyor, sonra ayakkabılarını çıkarıp çoraplarıyla ofisin halısına basıyor. “Seksen altı basamaktan sonra iyi geldi” diyor. Selma Hanım gülüyor; iki kadın birbirine bakıyor ve bir şey anlaşılıyor.'],
      [N, 'Kaan’ın ofise girmesi yasak, ama Nurten Abla annenin dolmasını aşağıya, kafeye haber vermiş. Kaan elinde bir tabakla kapıda beliriyor; eşikte, içeri girmeden.'],
      [N, 'Annen tapudaki mülakatın pazartesi saat onda olduğunu biliyor. Gelme sebebi dolma değil; senin dünyanı görmek. Kızdığı, korktuğu, merak ettiği dünyayı.', 'mulakat_evet'],
      [N, 'Annen mülakata gitmeyeceğini biliyor. Gelme sebebi dolma değil; seni burada, bu dünyada görmek, neden gitmediğini anlamak.', 'mulakat_hayir'],
      [N, 'Annen kararını bilmiyor, sen de bilmiyorsun. Annen bunu sormaya değil, bakmaya geldi.', 'mulakat_belki'],
      ['anne', 'Kimdir bunlar? Tanıştır bakalım. Kim kimdir bu ofiste, ben bilmek isterim.']],
      ipucu: 'Annenin önünde kimi tanıştırdığın, annenin aklında kalacak. Kırk bir yıllık bir kadın bir yüze bakınca çok şey anlar.',
      choices: [
        { t: 'Kapıdaki Kaan’ı çağır. “Anne, bu Kaan.”', to: 'h4b', set: 'anne_kaan', guven: { kaan: +1, anne: +1 } },
        { t: '“Anne, Arda aşağıda. Bir dükkân açıyor. İnelim mi?”', to: 'h4b', set: 'anne_arda', guven: { arda: +1, anne: +1 } },
        { t: '“Anne, bu Selma Hanım. Patronum. Sana bir şey göstereceğim: kavanoz.”', to: 'h4b', set: 'anne_selma', guven: { anne: +1 } }] },

    h4b: { set: 'ofis', on: ['anne', 'selma', 'kaan?anne_kaan', 'arda?anne_arda'], lines: [
      [N, 'Kaan’ı çağırıyorsun. Kaan bir an duraksıyor, sonra yasak bir çizgiyi geçer gibi eşikten bir adım içeri atıyor. Selma Hanım görüyor ama annen için bir şey demiyor.', 'anne_kaan'],
      [N, 'Kaan eşikte duruyor; annen ona baştan aşağı, uzun uzun bakıyor. Kaan dolma tabağını tutarken ne yapacağını bilmiyor, sonra elini uzatıyor. “Kaan. Grup başkanı. İzindeyim.”', 'anne_kaan'],
      [N, 'Annen elini sıkıyor ve bırakmıyor. “Kırmızı kalemli olan sen misin?” diyor. Kaan’ın kulakları kızarıyor, annen gülüyor. “Benim çocuğun kâğıdını çizen sen misin?” Sonra ciddileşiyor. “İyi yapmışsın. Çocuk bir aydır uyumuyor. Ama ilk kez mutlu uyumuyor.”', 'anne_kaan'],
      [N, 'Annenle merdivenden iniyorsunuz; annen her katta durup nefesleniyor ve söyleniyor. Kafenin arka kapısından dükkâna girdiğinizde Arda turuncu duvarın önünde. Annen “Arda!” diye bağırıyor ve Arda fırçayı düşürüyor.', 'anne_arda'],
      [N, 'Annen Arda’ya sarılıyor; turuncu boya annenin hırkasına bulaşıyor, annen umursamıyor. Dükkânın her köşesine bakıyor. “Kendi işin mi?” diyor. “Kendi kapın?” Sesi tuhaf; kırk bir yıl önce saklanmış bir zarfın sesi.', 'anne_arda'],
      [N, 'Annene kavanozu gösteriyorsun. Selma Hanım içinden rastgele bir kâğıt çekip annene uzatıyor; annen okuyor: “Asansör ne zaman?” Gülüyor. Selma Hanım bir kâğıt ve bir kalem uzatıyor. “Siz de yazın” diyor.', 'anne_selma'],
      [N, 'Annen kalemi alıp bir şey yazıyor, katlıyor ve kavanoza atıyor. Ne yazdığını görmüyorsun, annen göstermiyor, Selma Hanım da sormuyor; kavanoz kâğıtları herkesindir.', 'anne_selma'],
      [N, 'Ofis yarım saat boyunca annenin dolmasıyla doluyor. Defne üç tane yiyor, Nurten Abla iki, Selma Hanım bir, sonra bir tane daha. Brif biber dolmasının pirincini annenin parmağından yiyor; kimseden yemek almayan kedi, sekiz yıllık ilkesini ikinci kez çiğniyor.'],
      [N, 'Annen gitmeden Tolga’nın masasının önünden geçiyor; Tolga dolmasını yemiş, tabağı tertemiz. Annen “Afiyet olsun” diyor. Tolga başını kaldırıyor. “Elinize sağlık” diyor. “Annemin dolmasına benziyor. Rahmetli.” Annen elini bir an omzuna koyuyor; Tolga gözlerini kaçırıyor.'],
      [N, 'Annen kapıda sana dönüyor. “Bu insanlar” diyor. “İyi insanlar. Ama biri üzgün. Hangisi bilmiyorum. Biri çok üzgün.” Sonra seksen altı basamağı söylenerek iniyor.']],
      next: 'h5' },

    h5: { set: 'ofis', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Perşembe gecesi saat on. Ofiste tek bir lamba yanık: Tolga’nın masasındaki. Herkes gitti; sen çantanı unuttun, ya da unutmuş gibi yaptın.'],
      [N, 'Tolga masasında; ekranı kapalı, önünde bir kâğıt, elinde bir kalem. Kıvırcık saçlı bir kız, bir eskiz defteri ve arkasında bir katedral çiziyor; üçüncü deneme, ilk ikisi buruşuk hâlde yerde.'],
      [N, 'Kupası yanında, boş, kulpu dışarı dönük; yapıştırıcının çizgisi lambanın ışığında. Tolga seni görüyor ve bu sefer gülümsemiyor.'],
      ['tolga', 'Çırak. Gel otur. Çantanı unutmadın, biliyorum. Ben de on dört yıl önce çantamı unutmuştum bir gece. Selma’nın masasında. Bir şey söylemek için.'],
      [N, 'Ofis gece başka bir yer: taş duvarlar karanlık, pencereler Haliç’in ışıklarıyla dolu, resepsiyondaki kavanoz karanlıkta bir ay gibi parlıyor. Brif Kaan’ın hırkasının içinde uyuyor.'],
      [N, 'Oturuyorsun. Tolga kalemi bırakıp ellerine bakıyor; boğumlu, mürekkepli, simit susamlı eller.'],
      [N, 'Yerdeki buruşuk kâğıtlardan birine gözün takılıyor: bir kız, bir eskiz defteri; ama bu sefer arkasında katedral değil, Galata Köprüsü var, oltalar, martılar. Tolga kızını İstanbul’a çizmiş, sonra buruşturmuş.'],
      ['tolga', 'Elif cuma açıyor sergisini. Yarın. Gidemiyorum. Ama Cem gidiyor. Cem bir bilet aldı bana, iki hafta önce. Bir şartla. Sen biliyorsun şartı. Herkes biliyor artık. Nurten’in kâğıdından sonra herkes biliyor.'],
      [N, 'Tolga kupasını ikinci kez kulpundan alıyor ve kulp dayanıyor. Kupaya, kulpun dibindeki çizgiye bakıyor. “Bunu Elif almıştı” diyor. “Yeğenim değil. Kızım. On yaşındaydı. Kırılınca bir akşam birlikte yapıştırdık. Ben herkese yeğenim derim. Neden bilmiyorum. Kızımı korumak için belki.”'],
      [N, 'Tolga’nın sesi bu gece bir abi sesi değil; kırk iki yaşında bir adamın yorgun, çatlak, eski sesi.'],
      [N, 'Tolga pencereye, Haliç’teki son vapurun suya düşen ışıklarına bakıyor. “Bu ofise ilk geldiğimde” diyor, “bodrumdaydık. Kavanoz bir turşu kavanozuydu. Nurten lokum dağıtırdı. Selma terlikle. Ben yirmi sekiz yaşındaydım. Senin gibi.”'],
      ['tolga', 'On yıl önce bir kâğıt aldım kavanozdan. Bir bardak yeter. Kimsenin değil sandım. Ödül aldım. Cem çağırdı. Orada bir yıl tutunamadım. Hızlı olamadım. Bir şey daha götürdüm buradan. Selma’nın bir fikrini. Cem bildi. On yıldır biliyor. On yıldır bir telefon uzağımda.'],
      [N, 'Selma Hanım’ın sözleri aklında: “Tolga döndüğünde utanıyordu. Bir insan utanınca ona ikinci bir şans verilir.”'],
      [N, 'Tolga’yla konuşmak, ona bir şans vermek istemiştin. İşte o şans; bu lambanın altında.', 'plan_tolga'],
      [N, 'Ona Parlak’taki yirmi üçüncü katı ilgileniyormuş gibi sormuştun. Tolga o günü hatırlıyor ve sesinde bir kırgınlık var; “Sen de oynadın” der gibi.', 'tolga_oyun'],
      ['tolga', 'Söyle bakalım. Ne yapacaksın? Elinde ne var? Biliyorum, bir şeyler var. Defne’nin gözlerinden okuyorum. Nurten’in kâğıdı. Bir de... benim bilmediğim bir şey. Bir tuzak mı kurdunuz?']],
      ipucu: 'Bir abiye yüzleşmek de, bir şans vermek de, susmak da bir şey değiştirir. Ama yalnızca biri, finalde Tolga’nın kendi ağzıyla konuşmasına kapı açar.',
      choices: [
        { t: 'Telefonunu çıkar. Kanıtları tek tek göster. “Bunlar var abi.”', to: 'h5b', set: 'abi_yuzles', guven: { kaan: +1 } },
        { t: '“Pazartesi Feride Hanım’ın önünde kendin söyle abi. Ben söylemeden.”', to: 'h5b', set: 'abi_firsat', guven: { anne: +1 } },
        { t: 'Hiçbir şey söyleme. Çantanı al, “İyi geceler abi” de.', to: 'h5b', set: 'abi_sus' }] },

    h5b: { set: 'ofis', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Telefonunu çıkarıyorsun: Yalnıkat, yazıcı kaydı, turnike, kupa, kanarya. Sende ne varsa tek tek gösteriyorsun. Tolga her birine bakıyor ve bir şey söylemiyor; sonuncusunda gözlerini kapatıyor.', 'abi_yuzles'],
      ['tolga', 'Kupa. Kupamı fotoğrafa sokmuşum. Elif’in aldığı kupayı. Kırk iki yaşında bir aptal. Peki. Pazartesi. Biliyorum ne olacağını.', 'abi_yuzles'],
      [N, 'Tolga uzun süre bir şey demiyor, sonra ıslak gözlerle başını kaldırıyor. “Kendim mi?” diyor. “Feride’nin önünde? Cem’in önünde? Selma’nın önünde?” Bir süre daha susuyor. “Bilmiyorum çırak” diyor. “Bilmiyorum. Ama sordun. Kimse sormadı.”', 'abi_firsat'],
      [N, 'Tolga çizdiği kâğıdı katlayıp kupasının içine koyuyor. “Düşüneceğim” diyor. “Pazartesiye kadar.” Sonra çok alçak bir sesle ekliyor: “Elif’e söyleme. Bunu ben söyleyeceğim. Bir gün.”', 'abi_firsat'],
      [N, 'Çantanı alıyorsun. “İyi geceler abi.” Tolga başını sallıyor ve kapıdan çıkarken arkandan sesleniyor: “Çırak. Sen iyi bir çıraksın. Benden iyi.” Seksen altı basamağı iniyorsun; saymıyorsun.', 'abi_sus'],
      [N, 'Merdivenden inerken Kaan gibi her katta durup ışığı yakıyor, geçince kapatıyorsun. Üçüncü katta dövme stüdyosunun kapısında bir not var: “Kapalıyız. Mavi saçlı kız Milano’da.” İstemeden gülüyorsun; bu hafta herkes Milano’da, bir tek sen Karaköy’desin.'],
      [N, 'Hanın kapısında durup yukarı bakıyorsun. Dördüncü katın penceresinde bir lamba ve masaya eğilmiş bir gölge var. Çiziyor mu, ağlıyor mu?']],
      next: 'h6' },

    h6: { set: 'ofis', on: ['defne', 'selma'], lines: [
      [N, 'Cuma öğleden sonra Selma Hanım’ın telefonu çalıyor: Feride Hanım. Selma Hanım hoparlörü açıyor; Demlik’te sen, Defne ve Nurten Abla varsınız. Tolga yok; bugün kızının sergisi için izin aldı.'],
      ['feride', 'Parlak sundu. Bu sabah. Levent’te. Cem Bey’in kendisi. Çok parlaktı. Kapanış karesi... güzeldi. Bir telefon, bir ekran. Beşinci dakika senin. Ama bir şey oldu.', '!tuzak_yok'],
      ['feride', 'Parlak sundu. Bu sabah. Levent’te. Cem Bey’in kendisi. Çok parlaktı. Kapanış karesi... sizinkine çok benziyordu. Bir şey oldu.', 'tuzak_yok'],
      ['feride', 'Cem Bey kapanışı anlatırken bir isim söyledi. “Bunu ekibimize katılacak eski bir dostumuz hazırladı.” Kim olduğunu sordum. Söylemedi. Pazartesi iki ajansı aynı odaya çağırıyorum. Sizin Demlik’inize. Saat on bir. Cem Bey de gelecek. Kim kimden ne aldı, görmek istiyorum.'],
      [N, 'Feride Hanım’ın sesinde bir şey var; yorgunluk mu, öfke mi, merak mı? Altmış yıllık bir markanın sesi; bir dedenin pencereyi açtığı sabahların sesi.'],
      [N, 'Telefon kapanıyor ve Demlik susuyor. Defne sana bakıyor, Selma Hanım gözlüğünü burnuna indiriyor.'],
      [N, 'Kanarya öttü ve Feride Hanım’ın gördüğü C, sizin gerçek kapanışınız değil. Gerçek kapanış hâlâ sizde; USB’de, Defne’nin şifresinde.', '!tuzak_yok'],
      [N, 'Tuzak kurmamıştınız ve gerçek kapanışınız artık Parlak’ın. Pazartesiye üç gün var ve elinizde bir kapanış yok.', 'tuzak_yok'],
      ['defne', 'Kapanışı yeniden düşünmeliyiz. Parlak’ın ne gösterdiğinden bağımsız. Feride Hanım’ın en son göreceği şey. Bizim olan bir şey; kimsenin çalamayacağı.'],
      [N, 'Masanın üstünde Defne’nin dört taslağı duruyor: kum saati, tavla, ters telefon, tilki. Bir de senin cebinden çıkan katlanmış, sararmış bir kâğıt: babanın karikatürü; bisikletli genç postacı, çantasından uçan kuşlar.'],
      [N, 'Babanın çizimi; ilk maaşının gecesi sana verdiği. “Kuşları sal. Benimkiler çantada kaldı.”'],
      [N, 'Kadıköy’de seçtiğiniz yüz Kemal Amca’ydı: “Ömrüm beklemekle geçti.” Kapanış için bir yüz hazır.', 'roportaj_tavla'],
      [N, 'Kadıköy’de seçtiğiniz yüz kaykaylı kız Ece’ydi; telefonunu çevirip annesini aramıştı. Kapanış için bir an hazır.', 'roportaj_kaykay'],
      [N, 'Kadıköy’de seçtiğiniz yüz barışan çiftti; beşinci dakikada el ele. Kapanış için bir dokunuş hazır.', 'roportaj_cift'],
      [N, 'Defne taslakları masaya yan yana diziyor ve babanın karikatürünü de aralarına koyuyor; renkli çıktıların yanında kırk yıllık, sararmış bir kâğıt. Hepsinin en eskisi, en sessizi; ama gözler ona gidiyor.'],
      [N, 'Nurten Abla kapının eşiğinde, içeri girmeden dinliyor; elinde boş bir kupa. Bu sabahtan beri hiç çay içmedi ve gözleri masadaki ince belli bardaklarda.'],
      ['selma', 'Kapanış sizin. Ben karışmam. Feride bir fikir değil, bir his satın alacak. Hangi his?']],
      ipucu: 'Kapanış, Feride Hanım’ın odadan çıkarken aklında kalacak tek şey. Kimsenin çalamayacağı bir şey; ancak senin hayatından gelebilir.',
      choices: [
        { t: 'Babanın karikatürü. Bir çay bardağından kuşlar uçuyor. “Bekleyen kuşlarını salar.”', to: 'h6b', set: 'kapanis_kus', guven: { anne: +1, defne: +1 } },
        { t: 'Kum saati, ama ters: son kum tanesi yukarı çıkıyor. “Beklediğin zaman senindir.”', to: 'h6b', set: 'kapanis_kum', guven: { kaan: +1 } },
        { t: 'Boş bir ince belli bardak, masada. Biri dolduracak. “Bir bardak yeter.” Nurten Abla’ya geri ver.', to: 'h6b', set: 'kapanis_bardak', guven: { defne: +1 } }] },

    h6b: { set: 'ofis', on: ['defne', 'selma', 'nurten'], lines: [
      [N, 'Defne karikatüre uzun uzun bakıyor, sonra dizüstünü açıp ince belli, tavşan kanı bir çay bardağı çiziyor. Bardağın ağzından kuşlar çıkıyor; bir, iki, on, yüz. Ekranın kenarına doğru uçuyorlar.', 'kapanis_kus'],
      [N, 'Selma Hanım ekrana bakıp gözlüğünü çıkarıyor; gözleri parlıyor. “Kimin çizimi bu?” diyor. “Babamın” diyorsun. Selma Hanım bir şey demiyor, yalnızca bir kez başını sallıyor.', 'kapanis_kus'],
      [N, 'Defne ters bir kum saati çiziyor; son kum tanesi yerçekimine karşı yukarı süzülüyor: “Beklediğin zaman senindir.” Selma Hanım gülüyor. “Kaan’ın kum saati” diyor. “Ama ters. Kaan bunu sevecek.”', 'kapanis_kum'],
      [N, 'Defne masanın üstünde tek başına duran, ince belli, boş bir bardak çiziyor ve altına yazıyor: “Bir bardak yeter.” Kapıda duran Nurten Abla ekrana bakıp elini ağzına götürüyor.', 'kapanis_bardak'],
      ['nurten', 'Benim cümlem. On yıl sonra. Benim adımla mı?', 'kapanis_bardak'],
      ['selma', 'Senin adınla Nurten. Bu sefer kavanozdan değil, kapıdan girecek.', 'kapanis_bardak'],
      [N, 'Ekranda kapanış karesi; Feride Hanım’ın göreceği son şey. Bir an hepiniz susuyorsunuz: Selma Hanım, Defne, sen ve kapıda Nurten Abla. Bir ofisin bütün sessizliği bir karenin önünde.'],
      [N, 'Dosya kaydediliyor: Final_Gercek_v10; şifreli, yalnızca ikinizde. Defne dizüstünü kapatıp termosunu açıyor; bu gece içinde tarçın da var, nane de, karanfil de. Hepsi; kutlama karışımı.'],
      ['defne', 'Pazartesi. Saat on bir. İki ajans, bir oda. Bir abi, bir Cem, bir Feride. Ve bir kapanış. Hazır mıyız? Değiliz. Ama kimse hazır olmaz.']],
      next: 'h6c' },

    h6c: { set: 'kafe', mood: 'gece', on: ['cem'], lines: [
      [N, 'Cuma gecesi, Köşe Kahve kapanmak üzere; yeni barmen kız sandalyeleri masaların üstüne diziyor. Arka dükkânın kapısı kapalı, Arda bu akşam yok. Sen son kahveni bitiriyorsun.'],
      [N, 'Kapının çanı çalıyor ve içeri uzun boylu, gümüş saçlı, açık gri takımlı, kravatı gevşetilmiş biri giriyor; ayakkabıları bu kafeye fazla parlak. Barmen kız “Kapattık” diyecek oluyor, adam bir gülümsemeyle susturuyor.'],
      [N, 'Adam doğrudan masana gelip izin istemeden sandalyeyi çekiyor ve oturuyor. Elini uzatıyor; avucu kuru, sıkışı uzun.'],
      ['cem', 'Cem. Cem Parlak. Tanışmadık ama tanışıyoruz. Senin iki kelimeni çok iyi biliyorum. Demini bekle. Güzel. Gerçekten güzel. Benim ekibim olsa daha güzel yapardı ama, neyse.'],
      [N, 'Cem Parlak gülümsüyor; dişleri bembeyaz, gözleri gülmüyor. Kahve istemiyor. Masadaki boş bardağına, Arda’nın bıraktığı, üstünde küçük bir tilki olan bardağa bakıyor.'],
      ['cem', 'Tolga bu akşam Milano’da. Benim biletimle. Kızını görüyor. İyi bir adam Tolga. Biraz zayıf. Herkes biraz zayıf. Pazartesi o odada bir şey olacak, biliyorum. Ben de orada olacağım. Bir teklifim var sana.'],
      [N, 'Cem Parlak ağır, gümüş yaldızlı bir kartvizit çıkarıp bardağın yanına koyuyor; kartvizit bile kibirli.'],
      ['cem', 'Pazartesi sus. Tolga’yı bana bırak. Feride Hanım’a fikrin kimden kimden gittiğini anlatma; iki ajans aynı şeyi düşünmüş, olur böyle şeyler. Karşılığında: Parlak’ta bir masa. Kadro. Deneme süresi yok. Tolga’nın sana teklif ettiğinin iki katı. Tolga’nın masasının yanında değil; benim odamın önünde.'],
      [N, 'Cem Parlak arkasına yaslanıp bekliyor. Kafenin ışıkları birer birer sönüyor; barmen kız tezgâhın arkasında, telefonu elinde, size bakıyor.'],
      [N, 'Kaan bu adamın teklifini reddetmişti: bir kalem, bir kargo, “Teklif açık. C.” Şimdi aynı C senin masanda.', 'kalem_inan'],
      [N, 'Tolga’nın teklifiyle ilgileniyormuş gibi yapmıştın ve Cem bunu biliyor; yüzündeki gülümseme Tolga’nın ona anlattığını söylüyor.', 'tolga_oyun'],
      [N, 'Telefonun cebinde. Bir tuşa bassan kaydetmeye başlar. Cem bunu bilir mi?']],
      ipucu: 'Bir teklif bazen bir tehdittir, bir tehdit bazen bir itiraf. Cem’e nasıl cevap verdiğin, pazartesi o odada onun nasıl duracağını belirleyecek.',
      choices: [
        { t: 'Kartviziti ona geri it. “Susmayacağım.”', to: 'h6d', set: 'cem_ret', guven: { kaan: +1 } },
        { t: 'Telefonu cebinde kayda al. “Tolga’nın ne kadar aldığını söyleyin önce.”', to: 'h6d', set: 'cem_kayit', guven: { defne: +1 } },
        { t: 'Bir şey deme. Kalk, bardağını al, çık.', to: 'h6d', set: 'cem_git' }] },

    h6d: { set: 'kafe', mood: 'gece', on: ['cem'], lines: [
      [N, 'Kartviziti parmağının ucuyla ona doğru itiyorsun. Cem Parlak önce kartvizite, sonra sana bakıyor ve gülümsemesi bir milim daralıyor. “Gençlik” diyor. “Güzel bir şey. Kısa sürer.” Kartviziti cebine koyuyor.', 'cem_ret'],
      [N, 'Cem Parlak gülüyor. “Ne kadar mı?” diyor. “Bir okul taksiti. Bir bilet. On yıllık bir sessizlik. Tolga ucuzdur; zayıf adamlar ucuzdur.” Sonra duruyor ve gözleri cebine kayıyor. “Kaydediyorsun” diyor. Kalkıyor; ama söylediği çoktan söylendi.', 'cem_kayit'],
      [N, 'Kalkıp bardağını alıyor ve kapıya yürüyorsun. Arkandan Cem Parlak’ın sesi geliyor: “Pazartesi görüşürüz.” Kapının çanı çalıyor ve Karaköy’ün gecesi yüzüne çarpıyor.', 'cem_git'],
      [N, 'Masada bardak, yanında Cem Parlak’ın çekildiği gibi biraz geride bıraktığı sandalye duruyor. Havada pahalı bir parfüm kalmış, bir de başka bir şey; korku mu, kibir mi, ayırt edemiyorsun.'],
      [N, 'Cem Parlak gidiyor. Kapının önünde bekleyen siyah araba Karaköy’ün dar sokağında zor dönüyor ve bir simitçinin tablasına sürtünüyor; simitçi arkasından bağırıyor. Karaköy’de para her şeyi satın alır, bir simitçinin affı hariç.'],
      [N, 'Telefonun titriyor. Defne: “Bir şey mi oldu? Kafenin önünden geçtim, siyah bir araba gördüm, Parlak’ın plakası.” Defne her şeyi görür. “Cem. Pazartesi anlatırım” diye yazıyorsun. Defne: “Ortak.”'],
      [N, 'Barmen kız tezgâhın arkasından çıkıyor. “Kimdi o?” diyor. “Bir müşteri” diyorsun. Kız gülüyor. “Bu kafeye öyle müşteri gelmez” diyor. “Tilkili bardağı ister misin? Arda bıraktı. Senin için, dedi.”']],
      next: 'h7' },

    h7: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Pazar akşamı, Kurtuluş. Mutfak masasında iki zarf yan yana duruyor: biri tapu müdürlüğünün, pazartesi saat on; öbürü senin yazdığın bir not, “Kavanoz. Pazartesi. Saat on bir.” Annen ikisini yan yana koymuş.'],
      [N, 'Baban defterine eğilmiş bir şey çiziyor, annen ocağın başında bir tencere dolma pişiriyor. Pencere açık ve akşam ıhlamur kokuyor.'],
      [N, 'Babanın zarfını dergiye sen postalamıştın, pazartesi sabahı, kırlangıçlı pulla. Henüz cevap yok. Baban her akşam posta kutusuna bakıyor; kırk yıllık postacı, şimdi kendi mektubunu bekliyor.', 'baba_gonder'],
      [N, 'Babanla birlikte çizdiğiniz sayfa dergiye gitti; zarfa annen kendi eliyle koymuştu. Henüz cevap yok ve annen her akşam posta kutusunun önünden geçerken yavaşlıyor.', 'baba_birlikte'],
      [N, 'Zarfın gecesinden beri annenle baban birbirine başka türlü bakıyor; bu akşam da. Annen babanın çizimine eğilip bir şey söylüyor ve baban gülüyor.', 'mektup_affet'],
      ['anne', 'Yarın. Saat on ve saat on bir. Ben bir şey demiyorum. Bu sefer gerçekten demiyorum. Kapıyı sen seçeceksin. Ama bu akşam... bu akşam nerede olacaksın?'],
      [N, 'Baban defterini sana çeviriyor: Rıhtım Han, dört kat, her katın penceresinde bir yüz; en üstte, dördüncü katta bir kavanoz ve bir kedi. “Hiç görmedim” diyor. “Annen anlattı. Ben çizdim.”'],
      [N, 'Telefon masada, üç mesaj bekliyor. Kaan: “Yarın sabah erken gel. Ben de geleceğim. Selma izin verdi; final günü izin tanımaz, dedi. Bu akşam bir çay? İskele?”'],
      [N, 'Arda: “Dükkânın tabelasını astım. Gel bak. Ya da gelme. Ama bu akşam iskelede bir simitçi var, eski simitler satıyor, susamı bol. Bilirsin.”'],
      [N, 'Defne: “Son prova. İskele. Sekizde. Termos bende. Sunumu bir kez daha, yüksek sesle, martılara.”'],
      [N, 'Annenin bileğinde ince bilezik var; tencereyi karıştırırken küçük yaprak ışıkta parlıyor. İlk maaşının bileziği; annen onu bir gün bile çıkarmadı.', 'maas_anne'],
      [N, 'Annenin elleri tencereyi hızlı ve kesin, kırk yılın elleriyle karıştırıyor. Bu akşam bir şey beklemiyor gibi; ya da bekliyor ve göstermiyor. Annen beklemeyi herkesten iyi bilir.', '!maas_anne'],
      [N, 'Pencerenin dışında komşu çocukları top oynuyor. Top bir kez balkona çarpıyor, annen dönüp bakmıyor bile; bu sokakta kırk yıldır top oynanıyor.'],
      [N, 'Annen sana bakıyor, baban kalemini bırakıyor, tencere fokurduyor. Son akşam.']],
      ipucu: 'Büyük bir günün öncesindeki akşam, kiminle geçerse o kişinin sesi ertesi sabah kulağında olur.',
      choices: [
        { t: 'Evde kal. Annenin dolması, babanın çizimi.', to: 'h7b', set: 'pazar_aile', guven: { anne: +2 } },
        { t: 'İskeleye, Kaan’a.', to: 'h7b', set: 'pazar_kaan', guven: { kaan: +1 } },
        { t: 'İskeleye, Arda’nın simitçisine.', to: 'h7b', set: 'pazar_arda', guven: { arda: +1 } },
        { t: 'İskeleye, Defne’nin son provasına.', to: 'h7b', set: 'pazar_defne', guven: { defne: +1 } }] },

    h7b: { tel: { ad: 'Tolga', tur: 'dm' }, set: 'iskele', mood: 'gece', on: ['kaan?pazar_kaan', 'arda?pazar_arda', 'defne?pazar_defne'], lines: [
      [N, 'Evde kalıyorsun. Annen tabağına altı dolma koyuyor; bu sefer kâğıt yok. Baban defterinden bir sayfa koparıp veriyor: ağzından kuşlar çıkan bir çay bardağı. “Yarın için” diyor. Sonra üçünüz balkona çıkıyorsunuz; Karaköy’ün ışıkları uzakta, bir kıyı gibi.', 'pazar_aile'],
      [N, 'Karaköy iskelesinde Kaan korkuluğun önünde iki kâğıt bardak çayla bekliyor ve birini sana uzatıyor. Bardağın üstüne siyah kalemle yazmış: “Yarın.” Konuşmuyorsunuz; vapurlar gelip gidiyor, Kaan’ın omzu omzunda.', 'pazar_kaan'],
      ['kaan', 'Yarın ne olursa olsun, salı günü bir çekmeceyi boşaltacağım. Mezarlığı. Hepsini sahiplerine geri vereceğim. Seninkini sana. Arkasında yazanı okursun.', 'pazar_kaan'],
      [N, 'İskelede eski bir simitçi var. Arda iki simit alıp birini uzatıyor; susamlı, sıcak. Korkuluğa yaslanıp yerken Arda’nın ellerinde hâlâ turuncu boya var. “Tabela asıldı” diyor. “Köşe Stüdyo. Işığı yanıyor. Gidip görmek istemezsen, buradan da görünür.” Hanın altında küçük, turuncu bir ışığı gösteriyor.', 'pazar_arda'],
      [N, 'Defne termosuyla iskelenin ucunda. Sunumu yüksek sesle martılara, vapurlara ve bir balıkçıya anlatıyorsunuz. Balıkçı başını sallayıp “Güzel” diyor ve oltasını çekiyor. Defne gülüyor. “İlk müşterimiz” diyor. “Bir balıkçı. Beş dakika bekledi.”', 'pazar_defne'],
      [N, 'Eve dönüyorsun, ya da zaten evdesin. Odandaki masada Feride Hanım’ın bardağı, babanın karikatürü, Defne’nin turuncu notları, Arda’nın tilkili bir peçetesi, telefonunda da ilk günün kırmızı çizgili kâğıdının fotoğrafı var: “Bana satamadın. K.” İki ayın, bir hayatın masası.'],
      [N, 'Gece yarısı, yatağındasın ve telefonun ekranında son bir mesaj beliriyor. Bilinmeyen bir numaradan değil; ofis rehberinde kayıtlı: “Tolga, metin.”'],
      [N, 'Mesajı açmadan önce bir an bekliyorsun, ekranın ışığı avucunda. Bir abinin adı. Bir abinin son mesajı mı?'],
      [N, 'Mesaj uzun; Tolga’nın mesajları hep kısaydı. Bir fotoğrafla başlıyor: Milano’da beyaz duvarlı bir galeri, elinde kadehle kıvırcık saçlı bir kız ve fotoğrafın kenarında Tolga’nın yamalı dirsekli ceketinin omzu.'],
      [N, '“Gittim çırak. Cem’in biletiyle. Elif’i gördüm. Yarın sabah ilk uçakla dönüyorum. Saat on birde Demlik’te olacağım. Cem de orada olacak. Ne söyleyeceğimi bilmiyorum. Ama bir şey söyleyeceğim. Sen de söyle. Kim önce söylerse. T.”'],
      [N, 'Mesajın altında bir fotoğraf daha var; Tolga’nın elinden bir çizim: Galata Köprüsü, oltalar, martılar ve köprünün ortasında kıvırcık saçlı bir kızın yanında, elinde simitle kocaman bir adam. Altında: “Bir gün.”'],
      [N, 'Ekranın ışığı tavanda. Saat on ve saat on bir; iki kapı, bir abi, bir kanarya, bir bardak. Ve sabaha yedi saat var.']],
      son: true,
      gelecek: 'Sezon finali: Kim Önce Söylerse. Saat onda bir kapı, saat on birde bir oda. İki ajans, bir müşteri, bir abi ve senin ilk iki kelimen. Kim önce söylerse.' }
  }
};
