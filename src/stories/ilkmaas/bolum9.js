import { N } from '../_ortak.js';

// İlk Maaş · Sezonluk dizi · Bölüm 9: "Abi"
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
    h0: { set: 'ofis', bolum: 'Bölüm 9 · Abi', on: ['defne'], lines: [
      [N, 'Bir kanarya öttü ya da ötmedi. Pazartesi sabahı, Demlik’in camlı kapısının arkasında, Defne’yle baş başasınız. Final sunumuna yedi gün var. Ve bir abiye ne yapacağınızı bilmiyorsunuz.'],
      [N, 'Saat dokuz buçuk. Tolga simitlerini dağıttı, kupasına çay doldurdu, masasına oturdu. Kulaklığını taktı. Ekranında final sunumu; kilitli, onun bilgisayarında. Arada bir başını kaldırıp ofise bakıyor, gülümsüyor.'],
      [N, 'Defne Demlik’in kapısını kapatıyor. Telefonunu masaya, ekranı yukarı bırakıyor. Parlak’ın son karesi orada. Ters telefon. Aydınlanan ekran. Beşinci dakika senin.', '!tuzak_yok'],
      [N, 'Defne Demlik’in kapısını kapatıyor. Telefonunu masaya bırakıyor. Parlak’ın son karesi orada. Bizim gerçek kapanışımız. Tuzak kurmamıştınız; şimdi gerçek kapanış onlarda.', 'tuzak_yok'],
      ['defne', 'Elimizde ne var? Bir yazım hatası. Bir yazıcı kaydı, belki. Bir turnike, belki. Bir kupa, belki. Bir kanarya, belki. Her şey “belki”. Ama hepsi aynı yöne bakıyor. Bir masaya. Şu masaya.'],
      [N, 'Defne başıyla camın ötesini gösteriyor. Tolga masasında, kupası elinde. Bir şarkı mırıldanıyor; kulaklığından taşan müzik değil, kendi sesi. Eski bir şarkı.'],
      [N, 'Gazinonun taraçasında “Cem, son sürüm bende” demişti. Sen duymuştun. Şimdi aynı ses camın ötesinde bir şarkı mırıldanıyor.', 'tolga_izle'],
      [N, 'Gazinonun taraçasında “Cem, son sürüm bende” demişti. Defne duymuştu. Defne’nin elleri şimdi masanın üstünde, yumruk.', 'defne_izle'],
      [N, 'Nurten Abla tuzağı biliyor. Boynundaki zincirde anahtar. Masasından arada bir Demlik’e bakıyor; dışarıdan bir göz.', 'nurten_ortak'],
      [N, 'Kaan da tuzağı biliyor. Sen söyledin. İzinde, evinde, ama her sabah sana tek kelimelik bir mesaj atıyor: “Bugün?”', 'kaan_tuzak_soyle'],
      [N, 'Demlik’in yuvarlak masasının ortasında demlik. Bu sabah dolu. Defne doldurmuş; Feride Hanım’ın bardaklarından ikisi önünüzde, tavşan kanı. Çay soğuyor. İkiniz de içmiyorsunuz.'],
      [N, 'Pencereden Haliç’in pazartesi ışığı. Köprüde oltalar, bir vapurun dumanı, martıların sabah kavgası. Dışarıda dünya her zamanki gibi; Demlik’in camları arasında bir kanarya susmuş, bir kanarya ötmüş.'],
      ['defne', 'Üç yol var. Selma Hanım’a şimdi gideriz. Ya da finale kadar bekleriz, Feride Hanım’ın önünde açarız. Ya da önce Tolga’yla konuşuruz. Yalnız. Ona bir şans veririz. Hangisi?'],
      [N, 'Defne’nin sesi düz. Ama gözleri camın ötesinde, Tolga’nın sırtında. Tolga ona simit vermişti bu sabah. Defne simidi yemedi; masasının kenarında, poşetinde duruyor.']],
      ipucu: 'Bir kanıtın kime, ne zaman gösterildiği, onu bir kanıt ya da bir silah yapar. Bir şans vermek ise bazen kanıttan daha çok şey söyletir.',
      choices: [
        { t: '“Selma Hanım’a. Bugün. O bilmeli.”', to: 'h0b', set: 'plan_selma', guven: { kaan: +1 } },
        { t: '“Finale kadar bekleyelim. Feride Hanım’ın önünde. Herkesin önünde.”', to: 'h0b', set: 'plan_final', guven: { defne: +1 } },
        { t: '“Önce Tolga’yla konuşalım. Abi o. Bir şansı olmalı.”', to: 'h0b', set: 'plan_tolga', guven: { anne: +1 } }] },

    h0b: { set: 'ofis', on: ['defne', 'selma'], lines: [
      [N, 'Selma Hanım’ın kapısını çalıyorsunuz. Selma Hanım ikinizi görünce gözlüğünü başından indiriyor. Kapıyı kapatıyor. Anlatıyorsunuz. Her şeyi. Selma Hanım bir kez bile kesmiyor.', 'plan_selma'],
      ['selma', 'Biliyordum. Biliyordum ve bilmek istemedim. Yirmi beş yıl. Peki. Finalde. Feride’nin önünde. Ama bir şartla: Tolga’nın da konuşma hakkı olacak. Bu ofiste kimse kendini savunmadan yargılanmaz. Kaan bile.', 'plan_selma'],
      [N, 'Defne bir süre camın ötesine bakıyor. Tolga’nın sırtına, kupasına, simit poşetine. Sonra gözlerini kapatıyor ve bir nefes alıyor; eczanedeki babası gibi, reçeteyi vermeden önce.', 'plan_final'],
      [N, 'Defne başını sallıyor. “Finalde” diyor. “Feride Hanım bir isim duymaya gelecek. Biz de götüreceğiz.” Telefonunu cebine koyuyor. Camın ötesinde Tolga kulaklığını çıkarıyor, size bakıyor, el sallıyor.', 'plan_final'],
      [N, 'Defne bir süre susuyor. Sonra başını sallıyor, yavaşça. “Abi” diyor. “Peki. Ama ben gelmeyeceğim. Benim adımı kullandı. Ben onunla bir masaya oturamam. Sen otur.” Kapıyı açıp çıkıyor.', 'plan_tolga'],
      [N, 'Kapıdan çıkarken Tolga’nın masasının önünden geçiyorsunuz. Tolga başını kaldırıyor, gülümsüyor. Defne gülümsemiyor. Sen gülümsüyorsun; yüzün senin yerine. Tolga’nın kaşları bir milim kalkıyor.'],
      [N, 'Ofise dönüyorsunuz. Herkes masasında. Brif yazıcının üstünde; yazıcı soğuk, kedi yine de orada. Alışkanlık. Selma Hanım’ın odasından terlik sesleri. Salı sabahı kavanoz okuması var, diye hatırlatıyor herkese.']],
      next: 'h1' },

    h1: { set: 'ofis', on: ['selma', 'nurten', 'tolga', 'defne'], lines: [
      [N, 'Salı sabahı. Kavanoz okuması. Herkes yarım daire. Selma Hanım’ın elinde kavanoz; bu sefer kavanozu masaya koymuyor, kucağına alıyor, bir bebek gibi.'],
      ['selma', 'Bugün farklı bir şey yapacağım. Kavanozun dibinden okuyacağım. En eski kâğıtlardan. Yirmi beşinci yılın haftası. Eskiler de konuşsun.'],
      [N, 'Selma Hanım elini kavanozun dibine kadar sokuyor. İlk gün kavanozu yıkadığınızda geri koyduğunuz kâğıtlar. Şakalar, imzasızlar, eski kâğıtlar. Birini çekiyor.'],
      [N, 'Sararmış bir kâğıt. Köşeleri yumuşamış. Selma Hanım açıyor, gözlüğünü indiriyor, okuyor.'],
      ['selma', '“Bir bardak yeter.” Tarihi yok. İmzası yok. Ama...'],
      [N, 'Kâğıdın köşesinde bir çay halkası. Soluk, kahverengi, yuvarlak. On yıl önceki bir sabahın çayı. Kâğıt kavanozun dibinde on yıl beklemiş; ilk gün sizin ellerinizden geçmiş, geri konmuş.'],
      [N, 'Selma Hanım duruyor. Kâğıda bakıyor. Bir kez daha. Ofiste herkes bu cümleyi biliyor; Tolga’nın plaketindeki cümle. Yılın Metni, 2015, Yalınkat Çay. Tolga gülüyor; kalın, bol.'],
      ['tolga', 'Benim! Benim cümlem! Kavanoza da atmışım demek, unutmuşum. Vay be. On yıl. Selma, ver onu bana, çerçeveletirim.'],
      [N, 'Tolga elini uzatıyor. Ama Selma Hanım kâğıdı vermiyor. Kâğıdı ışığa tutuyor. El yazısına bakıyor. Yuvarlak, sıkı, küçük harfler. Tolga’nınki değil. Tolga’nın el yazısı iri, kalın, köşesinde bir T.'],
      [N, 'Masasında Nurten Abla. Hesap makinesinin başında, kıpırdamadan. Gözlükleri burnunun ucunda. Yüzü bembeyaz.'],
      [N, 'İlk gün kavanozu boşaltırken bir kâğıt bulmuştunuz: “Bir gün bu ofiste bir kedi olacak.” Yuvarlak, sıkı, küçük harfler. Nurten Abla’nın el yazısına benziyordu. Bu kâğıt da öyle.'],
      ['nurten', 'O benim. O benim el yazım. Ben attım onu. On yıl önce. Bir sabah, çay demlerken aklıma geldi. Kavanoza attım. Kimse okumayacak sandım. Sonra... sonra plaket geldi. Tolga’nın adıyla.'],
      [N, 'Ofis donuyor. Tolga’nın eli havada. Gülüşü yüzünde asılı kalmış, boş bir çerçeve gibi.'],
      ['nurten', 'Hiçbir şey demedim. Kavanozdaki kâğıtlar herkesindir, dedim. Selma öyle der. Kimsenin değil, herkesin. Tolga da biri, dedim. Ben bir şey demiyorum dedim. On yıl. Hiçbir şey demedim.'],
      [N, 'Nurten Abla’nın sesi kırılıyor. Gözlüklerini çıkarıyor. Yeleğinin ucuyla siliyor, siliyor, siliyor.'],
      [N, 'Defne’nin eli senin bileğinde. Sıkıyor. Defne’nin nefesi kesik kesik. Brif yazıcının üstünden inip Nurten Abla’nın ayaklarının dibine yürüyor, bacağına sürtünüyor. Nurten Abla eğilip kediyi okşamıyor; ama ayağını çekmiyor da.'],
      [N, 'Tolga bir şey söylemiyor. Elini indiriyor. Kupasını masaya bırakıyor; kulpu dışarı dönük. Sonra ofisin kapısına yürüyor. Merdivenden ağır adım sesleri. Aşağı. Aşağı.'],
      [N, 'Bir yerde bir telefon çalıyor. Kimse açmıyor. Bir süre çalıyor, sonra susuyor.'],
      [N, 'Pencereden bir martı çığlığı. Kimse dönüp bakmıyor. Kavanoz Selma Hanım’ın kucağında; içindeki kâğıtlar ışığı yansıtıyor, yüzlerce küçük beyaz kanat gibi.'],
      [N, 'Selma Hanım kâğıdı katlıyor, avucunda tutuyor. Herkes Nurten Abla’ya bakıyor. Nurten Abla kimseye bakmıyor. Sen ona en yakın olansın.']],
      ipucu: 'Nurten Abla on yıl sustu. Şimdi onun yanında ne yapacağın, ona sesini mi yoksa sessizliğini mi geri vereceğini belirler.',
      choices: [
        { t: 'Nurten Abla’nın yanına git. Elini tut. Hiçbir şey söyleme.', to: 'h1b', set: 'nurten_teselli', guven: { anne: +1 } },
        { t: '“Abla, bunu finalde de söyle. Feride Hanım’ın önünde.”', to: 'h1b', set: 'nurten_soyle', guven: { kaan: +1 } },
        { t: 'Bütün ofise dön: “Bu bir kere olmadı. Her yudum bir mola da öyle. Beşinci dakika da.”', to: 'h1b', set: 'nurten_ortaya', guven: { defne: +1, kaan: -1 } }] },

    h1b: { set: 'ofis', on: ['nurten', 'selma', 'defne'], lines: [
      [N, 'Nurten Abla’nın elini tutuyorsun. Eli soğuk, kuru, pudra şekeri kokuyor. Nurten Abla elini çekmiyor. Bir süre öyle duruyorsunuz. Sonra Nurten Abla öbür eliyle lokum kutusunu açıp sana uzatıyor. Ağlarken bile.', 'nurten_teselli'],
      ['nurten', 'Sen iyi bir çocuksun. Ben bir şey demiyorum. Ama sen iyi bir çocuksun.', 'nurten_teselli'],
      [N, 'Nurten Abla sana bakıyor. Uzun uzun. “Feride’nin önünde mi?” diyor. “Benim gibi bir muhasebeci mi? Bir müşterinin önünde?” Sonra bir şey içinde dikleşiyor. “Peki” diyor. “On yıl sustum. Bir kere konuşayım.”', 'nurten_soyle'],
      [N, 'Ofis sana dönüyor. Selma Hanım’ın kaşları kalkıyor. Defne masasından kalkıyor, yanına geliyor; sessiz bir destek. Selma Hanım bir şey demiyor. Ama kâğıdı avucunda daha sıkı tutuyor.', 'nurten_ortaya'],
      ['selma', 'Bir kere değil. Doğru. Ama ben bunu finalde duymak istiyorum. Burada değil. Bu ofiste Tolga’nın masası hâlâ onun. Pazartesiye kadar.', 'nurten_ortaya'],
      [N, 'Tolga öğleden sonra dönüyor. Kimseye bir şey söylemiyor. Masasına oturuyor. Kupasını alıyor. Kulpundan. İlk kez kulpundan tutuyor. Kulp dayanıyor; yapıştırıcı çizgisi ışıkta parlıyor.'],
      [N, 'Ofis o öğleden sonra hiç bu kadar sessiz olmamıştı. Kimse radyoyu açmıyor. Kimse lokum istemiyor. Nurten Abla’nın hesap makinesi bile susuyor; Nurten Abla ellerini kucağında birleştirmiş, pencereye bakıyor.'],
      [N, 'Bütün öğleden sonra Tolga’nın ekranı kapalı. Tolga bir kâğıda bir şey çiziyor; yazı değil, çizim. Bir kız, bir eskiz defteri, bir katedral. Siliyor. Bir daha çiziyor.']],
      next: 'h2' },

    h2: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Çarşamba akşamı. Köşe Kahve. Kaan izinde; ofise giremiyor ama kafeye girebilir. Pencerenin yanındaki masada, önünde şekersiz bir duble, bardağın üstünde hiçbir yazı yok.'],
      [N, 'Tezgâhın arkasında yeni barmen kız. Ama kafenin arka kapısı açık; kapının ardında boş bir dükkân. Tozlu raflar, kırık bir vitrin, yerde boya kutuları. Arda orada, merdivenin üstünde, duvarı boyuyor. Turuncu.'],
      [N, 'Kaan Arda’yı görüyor. Arda Kaan’ı görüyor. İkisi de başını sallıyor. Kısa, sert. Kadıköy’den beri böyle.'],
      [N, 'Selma Hanım Arda’yı Kavanoz’un çizeri yaptı, senin sayende. Arda kendi dükkânının duvarını boyarken bile Kavanoz’un final kareleri cebinde.', 'arda_is'],
      [N, 'Gazinodan Kaan’ın taksisiyle dönmüştün. Kaan’ın elleri koltuğun ortasında, avucu yukarı. Bu akşam elleri bardağın etrafında.', 'cikis_kaan'],
      [N, 'Gazinodan Arda’yla köprüden yürümüştün. Arda o gece bir dükkândan söz etmişti. İşte dükkân; turuncu bir duvar.', 'cikis_arda'],
      [N, 'Kaan’ın sakal gölgesi bu akşam traş edilmiş. Ceketi geri gelmiş; siyah. Ama kollarını sıvamış, bileklerinde kalemin izi yok. İzin onu değiştirmiş; ya da yalnızca dinlendirmiş.'],
      ['kaan', 'Selma’yla konuştum. Telefonda. Finalde ben yokum, izindeyim. Ama sunumu biri yapacak. Tolga yapamaz. Bunu artık herkes biliyor. Selma “Kim?” dedi. Ben de “Kim isterse” dedim. Sana soruyorum.'],
      [N, 'Kaan bardağını çeviriyor, durmadan. İzindeki iki haftada bir şey öğrenmiş gibi: beklemeyi. Ama şimdi beklemiyor. Cevabı istiyor.'],
      [N, 'Kaan’ın gözleri sende. Ofiste hiç böyle bakmamıştı; bir takım lideri gibi değil, bir eşit gibi.'],
      [N, 'Mezarlık’ta onun ilk kâğıdını okumuştun. “Çay bekler. Sen de bekle.” On yıl önce. Selma’nın yeşil kalemi. Şimdi Kaan sana aynı kapıyı açıyor.', 'mezar_kaan'],
      ['kaan', 'Sen sunabilirsin. Fikir senindi. İlk iki kelime. Ya da Defne. Kapanış onun. Ya da ikiniz. İki stajyer, bir kadro, bir sunum. Selma’nın en sevmeyeceği şey bu. Belki de en seveceği.'],
      [N, 'Arka dükkândan bir ses. Arda merdivenden inmiş, boya fırçası elinde, kapının eşiğinde duruyor. Dinliyor. Bir şey söylemiyor.']],
      ipucu: 'Feride Hanım’ın karşısında kim durursa, Feride Hanım o yüzü hatırlayacak. Tek başına durmak bir kadro getirebilir; birlikte durmak başka bir şey.',
      choices: [
        { t: '“Ben sunarım. İlk iki kelime benimdi; son cümle de benim olsun.”', to: 'h2b', set: 'sunum_sen', guven: { kaan: +1, defne: -1 } },
        { t: '“Defne sunsun. Bu kapanışı o yaptı, bu tuzağı o kurdu.”', to: 'h2b', set: 'sunum_defne', guven: { defne: +2 } },
        { t: '“Birlikte. Defne ve ben. Bir sunum, iki ses.”', to: 'h2b', set: 'sunum_birlikte', guven: { defne: +1, kaan: +1 } }] },

    h2b: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Kaan başını sallıyor. “Biliyordum” diyor. “İlk gün çay ocağını satamadın. Pazartesi Yalınkat’ı satacaksın.” Bardağını kaldırıyor; şerefe gibi. Arda kapının eşiğinde fırçasını indiriyor.', 'sunum_sen'],
      [N, 'Kaan bir an şaşırıyor. Sonra gülümsüyor. “Kadroyu ona mı veriyorsun?” diyor. “Bu sunum kadroyu belirleyecek, biliyorsun.” Başını sallıyorsun. Kaan uzun uzun bakıyor. “Selma bunu sevecek” diyor. “Ben de.”', 'sunum_defne'],
      [N, 'Kaan gülüyor; bütün yüzüyle. “İki ses” diyor. “Selma bunu iki kez okuyacak. Bir sevinecek, bir sinirlenecek.” Telefonunu çıkarıp Selma’ya yazıyor. Cevap üç saniyede geliyor: “Peki. S.”', 'sunum_birlikte'],
      [N, 'Arda arka dükkânın eşiğinde bir adım öne çıkıyor. Bir şey söyleyecek gibi; söylemiyor. Fırçasından bir damla turuncu boya yere düşüyor. Kaan damlaya bakıyor, sonra Arda’ya. Bir an iki adam aynı şeye bakıyor: sana.'],
      [N, 'Kaan kalkıyor. Ceketini alıyor. Kapıda Arda’ya dönüyor; ilk kez doğrudan ona konuşuyor.'],
      ['kaan', 'Turuncu güzel. Ama vitrinin camını değiştir. Kırık camın arkasında hiçbir şey satılmaz. Bunu bir reklamcıdan dinle.'],
      [N, 'Arda bir an ne diyeceğini bilmiyor. Sonra gülüyor. “Kırmızı kalemle mi çizdin onu da?” Kaan da gülüyor; kısa, burnundan. Kapının çanı. Kaan gidiyor.'],
      [N, 'Kapı kapanınca dükkân daha da sessiz. Yalnızca dışarıdan kafenin kahve makinesinin tıslaması, bir müşterinin gülüşü. Arda kapıya bakıyor bir süre. “Kırmızı kalemli adam” diyor. “Fena değilmiş.”'],
      [N, 'Arda fırçayı bir boya kutusunun üstüne bırakıyor. Sana dönüyor. Turuncu boya yanağında, saçında, ellerinde. Gülümsüyor; yalnızca sol tarafı. Sonra iki tarafı.']],
      next: 'h3' },

    h3: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arka dükkân. Tozlu, boya kokulu, yarım. Bir duvar turuncu, üç duvar gri. Yerde gazete kâğıtları, gazetelerin üstünde boya damlaları. Köşede bir tabure, taburenin üstünde Arda’nın kavanozu: kemirilmiş kalemler.'],
      [N, 'Dükkânın tavanı yüksek, eski. Bir zamanlar bir terzi dükkânıymış; Arda duvarın bir köşesinde eski bir tabelanın izini bulmuş, boyamamış, bırakmış: “Dikiş ve Tadilat.” Annenin babasının dükkânı gibi. Bir şehrin bütün dükkânları birbirine benziyor.'],
      [N, 'Kapının yanında, yere dayalı, bir tabela. El yapımı, ahşap. Arda henüz boyamamış ama kurşun kalemle harfleri çizmiş: “Köşe Stüdyo. Kahve ve Çizim.”'],
      ['arda', 'Kira üç ay peşin. Ekşi mayalı ekmeği sattığım parayla. Bir de Parlak’tan aldığım son ödeme; onlara ait olmayan bir şey yapmak için harcamak istedim. Kahve makinesini ikinci el buldum. Masaları kendim yapacağım.'],
      [N, 'Arda dükkânın ortasında duruyor, kollarını açıyor. Bir hayalin içinde. İki yıl önce Eskişehir’de bir yurt odasında anlattığı hayal: bir küçük stüdyo, bir köpek. Köpek var: Fermuar, dükkânın kapısında, boya kutusunu kokluyor.'],
      [N, 'Arda bir duvara dokunuyor; turuncu boyanın üstüne parmağıyla bir çizgi çekiyor, boya henüz yaş. Çizgi bir kuşun kanadına dönüşüyor. Gülüyor. “Bak” diyor. “Duvar bile çizime dönüşüyor burada.”'],
      ['arda', 'Kahve sabahları. Öğleden sonra çizim. Akşam küçük işler: bir dükkânın tabelası, bir kafenin menüsü, bir çocuk kitabı. Reklam değil. Ama reklamdan anlayan biri olsa... fikirler, sloganlar, müşteriler. Bir ortak.'],
      [N, 'Arda sana bakıyor. Bir soru. İki yıllık bir soru.'],
      [N, 'Gazino gecesi köprüde bu dükkândan söz etmişti. “Belki bir ortak lazım.” O gece cevap vermemiştin.', 'cikis_arda'],
      [N, 'Gazinoda onunla dans etmiştin. Yurt odasının adımlarıyla. O dört dakika hâlâ bu tozlu dükkânın havasında.', 'dans_arda'],
      [N, 'Babanın çizimini dergiye birlikte göndermiştiniz; senin martın, babanınki. Arda bunu biliyor; annen ona anlatmış, telefonda. Annen Arda’yı hâlâ arıyor.', 'baba_birlikte'],
      ['arda', 'Kadroyu alırsan Kavanoz’da kalırsın. Bilirim. Almazsan... ya da alıp istemezsen... Burada bir masa var. Pencerenin önünde. Ben boyadım. Turuncu.'],
      [N, 'Pencerenin önünde bir masa. Gerçekten. Turuncu, yarısı kurumamış. Masanın üstünde bir bardak; üstüne siyah kalemle çizilmiş küçük bir tilki.']],
      ipucu: 'Bir masa bir davet, bir söz değil. Ama bazı davetler bir hayatın yönünü değiştirir. Arda bir cevap bekliyor; cevabın, finalden sonrasını da etkileyecek.',
      choices: [
        { t: '“Evet. Bu masa benim. Finalden sonra, ne olursa olsun.”', to: 'h3b', set: 'kose_evet', guven: { arda: +2, kaan: -1 } },
        { t: '“Bilmiyorum Arda. Finalden sonra konuşalım. Ama masayı kimseye verme.”', to: 'h3b', set: 'kose_belki', guven: { arda: +1 } },
        { t: '“Ben Kavanoz’dayım Arda. Ama ilk müşterin ben olurum.”', to: 'h3b', set: 'kose_hayir', guven: { kaan: +1 } }] },

    h3b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda bir an hiçbir şey söylemiyor. Sonra fırçayı alıp tabelanın köşesine bir şey çiziyor. İki tilki. Yan yana. Boya kurumadan bir damla aşağı akıyor; ikisini birbirine bağlıyor.', 'kose_evet'],
      ['arda', 'Otogarda gelmedim. Bu sefer sen geldin. Ödeştik mi? Ödeşmedik. Ama başladık.', 'kose_evet'],
      [N, 'Arda başını sallıyor. “Kimseye vermem” diyor. Masanın üstündeki bardağı alıp pencerenin kenarına koyuyor; masanın senin olduğunu söyleyen bir işaret. “Bekler” diyor. “Masalar bekler.”', 'kose_belki'],
      [N, 'Arda gülümsüyor; yalnızca sol tarafı. Sonra bir kâğıt alıp üstüne yazıyor: “Müşteri no. 1.” Senin adını yazıyor. Kâğıdı tabelanın arkasına iğneliyor. “İlk sloganım senden” diyor. “Bedava değil ama.”', 'kose_hayir'],
      [N, 'Fermuar kapıdan içeri giriyor, ayaklarının dibine yatıyor. Boyalı kuyruğu turuncu. Arda gülüyor. “Bak” diyor. “O da seçti.”'],
      [N, 'Dükkânın kırık vitrininden dışarı bakıyorsun. Karaköy’ün akşamı; turuncu bir ışık sokak lambalarından, turuncu bir duvar arkanda. Bir şehir bir anda iki renkli olabiliyor.'],
      [N, 'Dükkândan çıkarken telefonun titriyor. Annen: “Yarın öğlen ofise geliyorum. Dolma yaptım. Herkese. Adres bende. Sakın itiraz etme.”']],
      next: 'h4' },

    h4: { set: 'ofis', on: ['anne', 'selma', 'nurten', 'kaan?anne_kaan'], lines: [
      [N, 'Perşembe öğlen. Ofisin mavi kapısı açılıyor. İçeri önce bir koku giriyor: zeytinyağı, limon, nane. Sonra annen. Elinde iki büyük tencere, kolunda bir torba, yüzü kırmızı. Seksen altı basamak.'],
      ['anne', 'Asansör yok mu bu binada? Seksen altı basamak! Ben bir şey demiyorum ama bu insanların dizi ne olacak? Merhaba. Ben annesiyim. Dolma getirdim.'],
      [N, 'Ofis bir an donuyor. Sonra Nurten Abla ayağa kalkıyor. Annenin tencerelerinden birini alıyor. İki kadın birbirine bakıyor; yirmi altı yıllık bir muhasebeci, kırk bir yıllık bir anne.'],
      ['nurten', 'Hoş geldiniz! Ben Nurten. Muhasebe. Abla derler. Dolma mı? Yaprak mı biber mi? İkisi mi? Allah razı olsun.'],
      [N, 'Brif yazıcının üstünden iniyor, annenin ayaklarına sürtünüyor. Annen eğilip kediyi okşuyor. “Kedileri varmış” diyor kendi kendine. “Baban sormuştu. İlk gün. Kedileri var mı diye.” Gülüyor.'],
      [N, 'Annen ve Nurten Abla beş dakika içinde dost oluyor. Tencereler mutfakta, tabaklar masada, dolmalar dağıtılıyor. Annen her tabağa bir limon dilimi koyuyor, her limonun yanına bir kâğıt: “Biri kimseye.”'],
      [N, 'Selma Hanım odasından terlikleriyle çıkıyor. Annen terliklere bakıyor. Sonra Selma Hanım’a. Sonra yine terliklere. Ağzını açıyor, kapatıyor.'],
      ['selma', 'Selma. Burayı ben kurdum. Terlik benim fikrim. Fikir ayaktan girer. Siz de çıkarın isterseniz.'],
      [N, 'Annen bir an tereddüt ediyor. Sonra ayakkabılarını çıkarıyor. Çoraplarıyla ofisin halısında duruyor. “Seksen altı basamaktan sonra iyi geldi” diyor. Selma Hanım gülüyor. İki kadın birbirine bakıyor; bir şey anlaşılıyor.'],
      [N, 'Kaan’ın ofise girmesi yasak, ama annenin dolmasını Nurten Abla aşağıya, kafeye haber vermiş. Kaan kapıda beliriyor; eşikte, içeri girmeden. Elinde bir tabak.'],
      [N, 'Annen tapudaki mülakatın pazartesi saat onda olduğunu biliyor. Gelme sebebi dolma değil. Senin dünyanı görmek. Kızdığı, korktuğu, merak ettiği dünya.', 'mulakat_evet'],
      [N, 'Annen mülakata gitmeyeceğini biliyor. Gelme sebebi dolma değil. Seni burada, bu dünyada görmek; neden gitmediğini anlamak.', 'mulakat_hayir'],
      [N, 'Annen kararını bilmiyor. Sen de bilmiyorsun. Annen bunu sormaya gelmedi. Bakmaya geldi.', 'mulakat_belki'],
      ['anne', 'Kimdir bunlar? Tanıştır bakalım. Kim kimdir bu ofiste, ben bilmek isterim.']],
      ipucu: 'Annenin önünde kimi tanıştırdığın, annenin aklında kalacak. Kırk bir yıllık bir kadın bir yüze bakınca çok şey anlar.',
      choices: [
        { t: 'Kapıdaki Kaan’ı çağır. “Anne, bu Kaan.”', to: 'h4b', set: 'anne_kaan', guven: { kaan: +1, anne: +1 } },
        { t: '“Anne, Arda aşağıda. Bir dükkân açıyor. İnelim mi?”', to: 'h4b', set: 'anne_arda', guven: { arda: +1, anne: +1 } },
        { t: '“Anne, bu Selma Hanım. Patronum. Sana bir şey göstereceğim: kavanoz.”', to: 'h4b', set: 'anne_selma', guven: { anne: +1 } }] },

    h4b: { set: 'ofis', on: ['anne', 'selma', 'kaan?anne_kaan', 'arda?anne_arda'], lines: [
      [N, 'Kaan’ı çağırıyorsun. Kaan bir an duraksıyor, sonra eşikten bir adım içeri atıyor; yasak bir çizgiyi geçer gibi. Selma Hanım görüyor. Bir şey demiyor. Annen için.', 'anne_kaan'],
      [N, 'Kaan eşikte duruyor. Annen ona bakıyor; uzun, baştan aşağı. Kaan dolma tabağını tutuyor, ne yapacağını bilmiyor. Sonra elini uzatıyor. “Kaan. Grup başkanı. İzindeyim.”', 'anne_kaan'],
      [N, 'Annen elini sıkıyor. Bırakmıyor. “Kırmızı kalemli olan sen misin?” diyor. Kaan’ın kulakları kızarıyor. Annen gülüyor. “Benim çocuğun kâğıdını çizen sen misin?” Sonra ciddileşiyor. “İyi yapmışsın. Çocuk bir aydır uyumuyor. Ama ilk kez mutlu uyumuyor.”', 'anne_kaan'],
      [N, 'Annenle merdivenden iniyorsunuz. Annen her katta duruyor, nefesleniyor, söyleniyor. Kafenin arka kapısından dükkâna giriyorsunuz. Arda turuncu duvarın önünde. Annen “Arda!” diye bağırıyor. Arda fırçayı düşürüyor.', 'anne_arda'],
      [N, 'Annen Arda’ya sarılıyor. Turuncu boya annenin hırkasına bulaşıyor. Annen umursamıyor. Dükkânın her köşesine bakıyor. “Kendi işin mi?” diyor. “Kendi kapın?” Sesi tuhaf. Kırk bir yıl önce saklanmış bir zarfın sesi.', 'anne_arda'],
      [N, 'Annene kavanozu gösteriyorsun. Selma Hanım içinden rastgele bir kâğıt çekip annene uzatıyor. Annen okuyor: “Asansör ne zaman?” Gülüyor. Selma Hanım bir kâğıt ve bir kalem uzatıyor. “Siz de yazın” diyor.', 'anne_selma'],
      [N, 'Annen kalemi alıyor. Bir şey yazıyor. Katlıyor. Kavanoza atıyor. Ne yazdığını görmüyorsun. Annen göstermiyor. Selma Hanım da sormuyor. Kavanoz kâğıtları herkesindir.', 'anne_selma'],
      [N, 'Ofis yarım saat boyunca annenin dolmasıyla doluyor. Defne üç tane yiyor, Nurten Abla iki, Selma Hanım bir, ama sonra bir tane daha alıyor. Brif biber dolmasının pirincini annenin parmağından yiyor. Kimseden yemek almayan kedi.'],
      [N, 'Annen gitmeden önce Tolga’nın masasının önünden geçiyor. Tolga dolmasını yemiş, tabağı temiz. Annen “Afiyet olsun” diyor. Tolga başını kaldırıyor. “Elinize sağlık” diyor. “Annemin dolmasına benziyor. Rahmetli.” Annen elini omzuna koyuyor, bir an. Tolga gözlerini kaçırıyor.'],
      [N, 'Annen kapıda sana dönüyor. “Bu insanlar” diyor. “İyi insanlar. Ama biri üzgün. Hangisi bilmiyorum. Biri çok üzgün.” Merdivenden iniyor; seksen altı basamak, söylenerek.']],
      next: 'h5' },

    h5: { set: 'ofis', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Perşembe gecesi. Saat on. Ofiste bir lamba yanık: Tolga’nın masasındaki. Herkes gitti. Sen çantanı unuttun; ya da unutmuş gibi yaptın.'],
      [N, 'Tolga masasında. Ekranı kapalı. Önünde bir kâğıt, elinde bir kalem. Çiziyor. Kıvırcık saçlı bir kız, bir eskiz defteri, arkasında bir katedral. Üçüncü deneme; ilk ikisi buruşuk, yerde.'],
      [N, 'Kupası yanında. İçi boş. Kulpu dışarı dönük; yapıştırıcının çizgisi lambanın ışığında. Tolga seni görüyor. Gülümsemiyor bu sefer.'],
      ['tolga', 'Çırak. Gel otur. Çantanı unutmadın, biliyorum. Ben de on dört yıl önce çantamı unutmuştum bir gece. Selma’nın masasında. Bir şey söylemek için.'],
      [N, 'Ofis gece başka bir yer. Taş duvarlar karanlık, pencereler Haliç’in ışıklarıyla dolu. Kavanoz resepsiyonda, karanlıkta bir ay gibi parlıyor. Brif Kaan’ın hırkasının içinde uyuyor.'],
      [N, 'Oturuyorsun. Tolga kalemi bırakıyor. Ellerine bakıyor; boğumlu, mürekkepli, simit susamlı.'],
      [N, 'Yerdeki buruşuk kâğıtlardan birine gözün takılıyor. Bir kız, bir eskiz defteri; ama bu sefer kızın arkasında bir katedral değil, bir köprü. Galata Köprüsü. Oltalar, martılar. Tolga kızını İstanbul’a çizmiş, sonra buruşturmuş.'],
      ['tolga', 'Elif cuma açıyor sergisini. Yarın. Gidemiyorum. Ama Cem gidiyor. Cem bir bilet aldı bana, iki hafta önce. Bir şartla. Sen biliyorsun şartı. Herkes biliyor artık. Nurten’in kâğıdından sonra herkes biliyor.'],
      [N, 'Tolga kupasını alıyor. Kulpundan. İkinci kez. Kulp dayanıyor. Tolga kupaya bakıyor, kulpun dibindeki çizgiye. “Bunu Elif almıştı” diyor. “Yeğenim değil. Kızım. On yaşındaydı. Kırılınca bir akşam birlikte yapıştırdık. Ben herkese yeğenim derim. Neden bilmiyorum. Kızımı korumak için belki.”'],
      [N, 'Tolga’nın sesi bir abi sesi değil bu gece. Kırk iki yaşında bir adamın sesi. Yorgun, çatlak, eski.'],
      [N, 'Tolga pencereye bakıyor. Haliç’te son vapur. Işıkları suda. “Bu ofise ilk geldiğimde” diyor, “bodrumdaydık. Kavanoz bir turşu kavanozuydu. Nurten lokum dağıtırdı. Selma terlikle. Ben yirmi sekiz yaşındaydım. Senin gibi.”'],
      ['tolga', 'On yıl önce bir kâğıt aldım kavanozdan. Bir bardak yeter. Kimsenin değil sandım. Ödül aldım. Cem çağırdı. Orada bir yıl tutunamadım. Hızlı olamadım. Bir şey daha götürdüm buradan. Selma’nın bir fikrini. Cem bildi. On yıldır biliyor. On yıldır bir telefon uzağımda.'],
      [N, 'Selma Hanım’ın sözleri aklında: “Tolga döndüğünde utanıyordu. Bir insan utanınca ona ikinci bir şans verilir.”'],
      [N, 'Tolga’yla konuşmak istemiştin. Bir şans. İşte şimdi, bu lambanın altında.', 'plan_tolga'],
      [N, 'Ona parlak yirmi üçüncü katı sormuştun, ilgileniyormuş gibi. Tolga o günü hatırlıyor; sesinde bir kırgınlık. “Sen de oynadın” der gibi.', 'tolga_oyun'],
      ['tolga', 'Söyle bakalım. Ne yapacaksın? Elinde ne var? Biliyorum, bir şeyler var. Defne’nin gözlerinden okuyorum. Nurten’in kâğıdı. Bir de... benim bilmediğim bir şey. Bir tuzak mı kurdunuz?']],
      ipucu: 'Bir abiye yüzleşmek de, bir şans vermek de, susmak da bir şey değiştirir. Ama yalnızca biri, finalde Tolga’nın kendi ağzıyla konuşmasına kapı açar.',
      choices: [
        { t: 'Telefonunu çıkar. Kanıtları tek tek göster. “Bunlar var abi.”', to: 'h5b', set: 'abi_yuzles', guven: { kaan: +1 } },
        { t: '“Pazartesi Feride Hanım’ın önünde kendin söyle abi. Ben söylemeden.”', to: 'h5b', set: 'abi_firsat', guven: { anne: +1 } },
        { t: 'Hiçbir şey söyleme. Çantanı al, “İyi geceler abi” de.', to: 'h5b', set: 'abi_sus' }] },

    h5b: { set: 'ofis', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Telefonunu çıkarıyorsun. Yalnıkat. Yazıcı kaydı. Turnike. Kupa. Kanarya. Sende ne varsa, tek tek. Tolga her birine bakıyor. Bir şey söylemiyor. Sonuncusunda gözlerini kapatıyor.', 'abi_yuzles'],
      ['tolga', 'Kupa. Kupamı fotoğrafa sokmuşum. Elif’in aldığı kupayı. Kırk iki yaşında bir aptal. Peki. Pazartesi. Biliyorum ne olacağını.', 'abi_yuzles'],
      [N, 'Tolga uzun süre bir şey demiyor. Sonra başını kaldırıyor. Gözleri ıslak. “Kendim mi?” diyor. “Feride’nin önünde? Cem’in önünde? Selma’nın önünde?” Bir süre daha susuyor. “Bilmiyorum çırak” diyor. “Bilmiyorum. Ama sordun. Kimse sormadı.”', 'abi_firsat'],
      [N, 'Tolga çizdiği kâğıdı katlıyor, kupasının içine koyuyor. “Düşüneceğim” diyor. “Pazartesiye kadar.” Bir şey daha söylüyor, çok alçak: “Elif’e söyleme. Bunu ben söyleyeceğim. Bir gün.”', 'abi_firsat'],
      [N, 'Çantanı alıyorsun. “İyi geceler abi.” Tolga başını sallıyor. Kapıdan çıkarken arkandan sesi geliyor: “Çırak. Sen iyi bir çıraksın. Benden iyi.” Merdivenden iniyorsun. Seksen altı. Saymıyorsun.', 'abi_sus'],
      [N, 'Merdivende inerken her katta duruyorsun. Kaan gibi ışığı yakıyor, geçince kapatıyorsun. Üçüncü katta dövme stüdyosunun kapısında bir not: “Kapalıyız. Mavi saçlı kız Milano’da.” Gülüyorsun, istemeden. Herkes Milano’da bu hafta.'],
      [N, 'Hanın kapısında duruyorsun. Yukarı bakıyorsun. Dördüncü katın penceresinde bir lamba. Bir gölge, masaya eğilmiş. Çiziyor mu, ağlıyor mu?']],
      next: 'h6' },

    h6: { set: 'ofis', on: ['defne', 'selma'], lines: [
      [N, 'Cuma öğleden sonra. Selma Hanım’ın telefonu çalıyor. Feride Hanım. Selma Hanım hoparlörü açıyor; Demlik’te sen, Defne, Nurten Abla. Tolga yok; Tolga bugün izin aldı. Kızının sergisi.'],
      ['feride', 'Parlak sundu. Bu sabah. Levent’te. Cem Bey’in kendisi. Çok parlaktı. Kapanış karesi... güzeldi. Bir telefon, bir ekran. Beşinci dakika senin. Ama bir şey oldu.', '!tuzak_yok'],
      ['feride', 'Parlak sundu. Bu sabah. Levent’te. Cem Bey’in kendisi. Çok parlaktı. Kapanış karesi... sizinkine çok benziyordu. Bir şey oldu.', 'tuzak_yok'],
      ['feride', 'Cem Bey kapanışı anlatırken bir isim söyledi. “Bunu ekibimize katılacak eski bir dostumuz hazırladı.” Kim olduğunu sordum. Söylemedi. Pazartesi iki ajansı aynı odaya çağırıyorum. Sizin Demlik’inize. Saat on bir. Cem Bey de gelecek. Kim kimden ne aldı, görmek istiyorum.'],
      [N, 'Feride Hanım’ın sesinde bir şey var; yorgunluk mu, öfke mi, merak mı? Altmış yıllık bir markanın sesi. Bir dedenin pencereyi açtığı sabahların sesi.'],
      [N, 'Telefon kapanıyor. Demlik susuyor. Defne sana bakıyor. Selma Hanım gözlüğünü burnuna indiriyor.'],
      [N, 'Kanarya öttü. Ve Feride Hanım’ın gördüğü C, sizin gerçek kapanışınız değil. Gerçek kapanış hâlâ sizde; USB’de, Defne’nin şifresinde.', '!tuzak_yok'],
      [N, 'Tuzak kurmamıştınız. Gerçek kapanışınız artık Parlak’ın. Pazartesiye üç gün var ve sizin bir kapanışınız yok.', 'tuzak_yok'],
      ['defne', 'Kapanışı yeniden düşünmeliyiz. Parlak’ın ne gösterdiğinden bağımsız. Feride Hanım’ın en son göreceği şey. Bizim olan bir şey; kimsenin çalamayacağı.'],
      [N, 'Masanın üstünde Defne’nin dört taslağı. Kum saati. Tavla. Ters telefon. Tilki. Bir de senin cebinden çıkan, katlanmış, sararmış bir kâğıt: babanın karikatürü. Bisikletli genç postacı, çantasından kuşlar uçuyor.'],
      [N, 'Babanın çizimi. İlk maaşının gecesi sana verdiği. “Kuşları sal. Benimkiler çantada kaldı.”'],
      [N, 'Kadıköy’de seçtiğiniz yüz Kemal Amca’ydı. “Ömrüm beklemekle geçti.” Kapanış için bir yüz hazır.', 'roportaj_tavla'],
      [N, 'Kadıköy’de seçtiğiniz yüz Ece’ydi; kaykaylı kız. Telefonunu çevirip annesini aradı. Kapanış için bir an hazır.', 'roportaj_kaykay'],
      [N, 'Kadıköy’de seçtiğiniz yüz barışan çiftti. Beşinci dakikada el ele. Kapanış için bir dokunuş hazır.', 'roportaj_cift'],
      [N, 'Defne taslakları masaya yan yana diziyor. Babanın karikatürünü de aralarına koyuyor; sararmış, kırk yıllık bir kâğıt, renkli çıktıların yanında. Hepsinin arasında en eski, en sessiz olanı. Ama gözler ona gidiyor.'],
      [N, 'Nurten Abla kapının eşiğinde. İçeri girmiyor; dinliyor. Elinde boş bir kupa. Bu sabahtan beri hiç çay içmedi. Gözleri masadaki ince belli bardaklarda.'],
      ['selma', 'Kapanış sizin. Ben karışmam. Feride bir fikir değil, bir his satın alacak. Hangi his?']],
      ipucu: 'Kapanış, Feride Hanım’ın odadan çıkarken aklında kalacak tek şey. Kimsenin çalamayacağı bir şey; ancak senin hayatından gelebilir.',
      choices: [
        { t: 'Babanın karikatürü. Bir çay bardağından kuşlar uçuyor. “Bekleyen kuşlarını salar.”', to: 'h6b', set: 'kapanis_kus', guven: { anne: +1, defne: +1 } },
        { t: 'Kum saati, ama ters: son kum tanesi yukarı çıkıyor. “Beklediğin zaman senindir.”', to: 'h6b', set: 'kapanis_kum', guven: { kaan: +1 } },
        { t: 'Boş bir ince belli bardak, masada. Biri dolduracak. “Bir bardak yeter.” Nurten Abla’ya geri ver.', to: 'h6b', set: 'kapanis_bardak', guven: { defne: +1 } }] },

    h6b: { set: 'ofis', on: ['defne', 'selma', 'nurten'], lines: [
      [N, 'Defne karikatüre bakıyor. Uzun uzun. Sonra dizüstünü açıyor. Bir çay bardağı çiziyor; ince belli, tavşan kanı. Bardağın ağzından kuşlar çıkıyor. Bir, iki, on, yüz. Ekranın kenarına doğru uçuyorlar.', 'kapanis_kus'],
      [N, 'Selma Hanım ekrana bakıyor. Gözlüğünü çıkarıyor. Gözleri parlıyor. “Kimin çizimi bu?” diyor. “Babamın” diyorsun. Selma Hanım bir şey demiyor. Başını sallıyor. Bir kez.', 'kapanis_kus'],
      [N, 'Defne bir kum saati çiziyor. Ters. Son kum tanesi yukarı süzülüyor, yerçekimine karşı. “Beklediğin zaman senindir.” Selma Hanım gülüyor. “Kaan’ın kum saati” diyor. “Ama ters. Kaan bunu sevecek.”', 'kapanis_kum'],
      [N, 'Defne boş bir bardak çiziyor. İnce belli, masanın üstünde, tek başına. Altına yazıyor: “Bir bardak yeter.” Nurten Abla kapıda duruyor. Ekrana bakıyor. Elini ağzına götürüyor.', 'kapanis_bardak'],
      ['nurten', 'Benim cümlem. On yıl sonra. Benim adımla mı?', 'kapanis_bardak'],
      ['selma', 'Senin adınla Nurten. Bu sefer kavanozdan değil, kapıdan girecek.', 'kapanis_bardak'],
      [N, 'Ekranda kapanış karesi. Feride Hanım’ın göreceği son şey. Bir an hepiniz susuyorsunuz; Selma Hanım, Defne, sen, kapıda Nurten Abla. Bir ofisin bütün sessizliği bir karenin önünde.'],
      [N, 'Dosya kaydediliyor. Final_Gercek_v10. Şifreli. Yalnızca ikinizde. Defne dizüstünü kapatıyor. Termosunu açıyor; bu gece içinde tarçın var, nane var, karanfil var. Hepsi.'],
      ['defne', 'Pazartesi. Saat on bir. İki ajans, bir oda. Bir abi, bir Cem, bir Feride. Ve bir kapanış. Hazır mıyız? Değiliz. Ama kimse hazır olmaz.']],
      next: 'h6c' },

    h6c: { set: 'kafe', mood: 'gece', on: ['cem'], lines: [
      [N, 'Cuma gecesi. Köşe Kahve kapanmak üzere. Yeni barmen kız sandalyeleri masaların üstüne diziyor. Arka dükkânın kapısı kapalı; Arda bu akşam yok. Sen son kahveni bitiriyorsun.'],
      [N, 'Kapının çanı çalıyor. İçeri biri giriyor. Uzun boylu, gümüş saçlı, açık gri bir takım, kravatı gevşetilmiş. Ayakkabıları bu kafeye fazla parlak. Barmen kız “Kapattık” diyecek oluyor; adam bir gülümsemeyle susturuyor.'],
      [N, 'Adam doğrudan masana geliyor. Sandalyeyi çekip oturuyor; izin istemeden. Elini uzatıyor. Avucu kuru, sıkışı uzun.'],
      ['cem', 'Cem. Cem Parlak. Tanışmadık ama tanışıyoruz. Senin iki kelimeni çok iyi biliyorum. Demini bekle. Güzel. Gerçekten güzel. Benim ekibim olsa daha güzel yapardı ama, neyse.'],
      [N, 'Cem Parlak gülümsüyor. Dişleri bembeyaz, gözleri gülmüyor. Bir kahve istemiyor. Masanın üstündeki boş bardağına bakıyor; Arda’nın bıraktığı bardak, üstünde küçük bir tilki.'],
      ['cem', 'Tolga bu akşam Milano’da. Benim biletimle. Kızını görüyor. İyi bir adam Tolga. Biraz zayıf. Herkes biraz zayıf. Pazartesi o odada bir şey olacak, biliyorum. Ben de orada olacağım. Bir teklifim var sana.'],
      [N, 'Cem Parlak bir kartvizit çıkarıyor. Ağır, gümüş yaldızlı. Masaya, bardağın yanına koyuyor.'],
      ['cem', 'Pazartesi sus. Tolga’yı bana bırak. Feride Hanım’a fikrin kimden kimden gittiğini anlatma; iki ajans aynı şeyi düşünmüş, olur böyle şeyler. Karşılığında: Parlak’ta bir masa. Kadro. Deneme süresi yok. Tolga’nın sana teklif ettiğinin iki katı. Tolga’nın masasının yanında değil; benim odamın önünde.'],
      [N, 'Cem Parlak arkasına yaslanıyor. Bekliyor. Kafenin ışıkları bir bir sönüyor; barmen kız tezgâhın arkasında, telefonu elinde, size bakıyor.'],
      [N, 'Kaan bu adamın teklifini reddetmişti. Bir kalem, bir kargo, “Teklif açık. C.” Şimdi aynı C senin masanda.', 'kalem_inan'],
      [N, 'Tolga’nın teklifine ilgileniyormuş gibi yapmıştın. Cem bunu biliyor; yüzündeki gülümseme bunu söylüyor. Tolga ona anlatmış.', 'tolga_oyun'],
      [N, 'Telefonun cebinde. Bir tuşa bassan, kaydetmeye başlar. Cem bunu bilir mi?']],
      ipucu: 'Bir teklif bazen bir tehdittir, bir tehdit bazen bir itiraf. Cem’e nasıl cevap verdiğin, pazartesi o odada onun nasıl duracağını belirleyecek.',
      choices: [
        { t: 'Kartviziti ona geri it. “Susmayacağım.”', to: 'h6d', set: 'cem_ret', guven: { kaan: +1 } },
        { t: 'Telefonu cebinde kayda al. “Tolga’nın ne kadar aldığını söyleyin önce.”', to: 'h6d', set: 'cem_kayit', guven: { defne: +1 } },
        { t: 'Bir şey deme. Kalk, bardağını al, çık.', to: 'h6d', set: 'cem_git' }] },

    h6d: { set: 'kafe', mood: 'gece', on: ['cem'], lines: [
      [N, 'Kartviziti parmağının ucuyla ona doğru itiyorsun. Cem Parlak kartvizite bakıyor, sonra sana. Gülümsemesi bir milim daralıyor. “Gençlik” diyor. “Güzel bir şey. Kısa sürer.” Kartviziti cebine koyuyor.', 'cem_ret'],
      [N, 'Cem Parlak gülüyor. “Ne kadar mı?” diyor. “Bir okul taksiti. Bir bilet. On yıllık bir sessizlik. Tolga ucuzdur; zayıf adamlar ucuzdur.” Sonra duruyor. Gözleri cebine kayıyor. “Kaydediyorsun” diyor. Kalkıyor. Ama söylediği söylendi.', 'cem_kayit'],
      [N, 'Kalkıyorsun. Bardağını alıyorsun. Kapıya yürüyorsun. Arkandan Cem Parlak’ın sesi: “Pazartesi görüşürüz.” Kapının çanı. Karaköy’ün gecesi yüzüne çarpıyor.', 'cem_git'],
      [N, 'Masada bardak, bardağın yanında Cem Parlak’ın oturduğu sandalye, hâlâ biraz geride, çekildiği gibi. Bir adamın kokusu kalmış havada; pahalı bir parfüm, bir de bir şey; korku mu, kibir mi, ayırt edemiyorsun.'],
      [N, 'Cem Parlak gidiyor. Kapının önünde siyah bir araba bekliyor. Araba Karaköy’ün dar sokağında zor dönüyor, bir simitçinin tablasına sürtünüyor. Simitçi arkasından bağırıyor.'],
      [N, 'Telefonun titriyor. Defne. “Bir şey mi oldu? Kafenin önünden geçtim, siyah bir araba gördüm, Parlak’ın plakası.” Defne her şeyi görür. Cevap yazıyorsun: “Cem. Pazartesi anlatırım.” Defne: “Ortak.”'],
      [N, 'Barmen kız tezgâhın arkasından çıkıyor. “Kimdi o?” diyor. “Bir müşteri” diyorsun. Kız gülüyor. “Bu kafeye öyle müşteri gelmez” diyor. “Tilkili bardağı ister misin? Arda bıraktı. Senin için, dedi.”']],
      next: 'h7' },

    h7: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Pazar akşamı. Kurtuluş. Mutfak masasında iki zarf yan yana. Biri tapu müdürlüğünün: pazartesi, saat on. Biri senin yazdığın bir not: “Kavanoz. Pazartesi. Saat on bir.” Annen ikisini yan yana koymuş.'],
      [N, 'Baban defterinin üstüne eğilmiş, bir şey çiziyor. Annen ocağın başında, bir tencere dolma. Pencere açık. Akşam ıhlamur kokuyor.'],
      [N, 'Babanın zarfını dergiye sen postalamıştın. Pazartesi sabahı, kırlangıçlı pulla. Bugün bir cevap gelmedi. Baban her akşam posta kutusuna bakıyor; kırk yıllık bir postacı.', 'baba_gonder'],
      [N, 'Babanla birlikte çizdiğiniz sayfa dergiye gitti. Annen zarfı kendisi koymuştu. Henüz bir cevap yok. Annen her akşam posta kutusunun önünden geçerken yavaşlıyor.', 'baba_birlikte'],
      [N, 'Zarfın gecesinden beri annen ve baban birbirine başka bakıyor. Bu akşam da. Annen babanın çizimine eğiliyor, bir şey söylüyor, baban gülüyor.', 'mektup_affet'],
      ['anne', 'Yarın. Saat on ve saat on bir. Ben bir şey demiyorum. Bu sefer gerçekten demiyorum. Kapıyı sen seçeceksin. Ama bu akşam... bu akşam nerede olacaksın?'],
      [N, 'Baban defterini sana çeviriyor. Bir sayfa: Rıhtım Han, dört kat, her katın penceresinde bir yüz. En üstte, dördüncü katta, bir kavanoz ve bir kedi. “Hiç görmedim” diyor. “Annen anlattı. Ben çizdim.”'],
      [N, 'Telefonun masada. Üç mesaj. Kaan: “Yarın sabah erken gel. Ben de geleceğim. Selma izin verdi; final günü izin tanımaz, dedi. Bu akşam bir çay? İskele?”'],
      [N, 'Arda: “Dükkânın tabelasını astım. Gel bak. Ya da gelme. Ama bu akşam iskelede bir simitçi var, eski simitler satıyor, susamı bol. Bilirsin.”'],
      [N, 'Defne: “Son prova. İskele. Sekizde. Termos bende. Sunumu bir kez daha, yüksek sesle, martılara.”'],
      [N, 'Annenin bileğinde ince bilezik. Tencereyi karıştırırken küçük yaprak ışıkta parlıyor. İlk maaşının bileziği. Annen onu bir gün bile çıkarmadı.', 'maas_anne'],
      [N, 'Annenin elleri tencereyi karıştırıyor; hızlı, kesin, kırk yılın elleri. Bu akşam bir şey beklemiyor gibi. Ya da bekliyor ve göstermiyor. Annen beklemeyi herkesten iyi bilir.', '!maas_anne'],
      [N, 'Pencerenin dışında komşu çocukları top oynuyor. Top bir kez balkona çarpıyor; annen dönüp bakmıyor bile. Kırk yıldır bu sokakta top oynanıyor.'],
      [N, 'Annen sana bakıyor. Baban kalemini bırakıyor. Tencere fokurduyor. Son akşam.']],
      ipucu: 'Büyük bir günün öncesindeki akşam, kiminle geçerse o kişinin sesi ertesi sabah kulağında olur.',
      choices: [
        { t: 'Evde kal. Annenin dolması, babanın çizimi.', to: 'h7b', set: 'pazar_aile', guven: { anne: +2 } },
        { t: 'İskeleye, Kaan’a.', to: 'h7b', set: 'pazar_kaan', guven: { kaan: +1 } },
        { t: 'İskeleye, Arda’nın simitçisine.', to: 'h7b', set: 'pazar_arda', guven: { arda: +1 } },
        { t: 'İskeleye, Defne’nin son provasına.', to: 'h7b', set: 'pazar_defne', guven: { defne: +1 } }] },

    h7b: { tel: { ad: 'Tolga', tur: 'dm' }, set: 'iskele', mood: 'gece', on: ['kaan?pazar_kaan', 'arda?pazar_arda', 'defne?pazar_defne'], lines: [
      [N, 'Evde kalıyorsun. Annen dolmaları tabağına koyuyor; altı tane. Kâğıt yok bu sefer. Baban defterinden bir sayfa koparıp sana veriyor: bir çay bardağı, bardağın ağzından kuşlar. “Yarın için” diyor. Sonra üçünüz balkona çıkıyorsunuz. Karaköy’ün ışıkları uzakta, bir kıyı gibi.', 'pazar_aile'],
      [N, 'Karaköy iskelesi. Kaan korkuluğun önünde, iki kâğıt bardak çayla. Birini sana uzatıyor. Bardağın üstüne siyah kalemle bir şey yazmış: “Yarın.” Bir şey konuşmuyorsunuz. Vapurlar gelip gidiyor. Kaan’ın omzu omzunda.', 'pazar_kaan'],
      ['kaan', 'Yarın ne olursa olsun, salı günü bir çekmeceyi boşaltacağım. Mezarlığı. Hepsini sahiplerine geri vereceğim. Seninkini sana. Arkasında yazanı okursun.', 'pazar_kaan'],
      [N, 'İskelede eski bir simitçi. Arda iki simit alıyor, birini sana uzatıyor. Susamlı, sıcak. Korkuluğa yaslanıp yiyorsunuz. Arda’nın ellerinde hâlâ turuncu boya. “Tabela asıldı” diyor. “Köşe Stüdyo. Işığı yanıyor. Gidip görmek istemezsen, buradan da görünür.” Gösteriyor; hanın altında, küçük, turuncu bir ışık.', 'pazar_arda'],
      [N, 'Defne iskelenin ucunda, termosuyla. Sunumu yüksek sesle söylüyorsunuz; martılara, vapurlara, bir balıkçıya. Balıkçı başını sallıyor, “Güzel” diyor, oltasını çekiyor. Defne gülüyor. “İlk müşterimiz” diyor. “Bir balıkçı. Beş dakika bekledi.”', 'pazar_defne'],
      [N, 'Eve dönüyorsun ya da zaten evdesin. Odanın masasında Feride Hanım’ın bardağı, babanın karikatürü, Defne’nin turuncu notları, Arda’nın tilkili bir peçetesi, telefonunda ilk günün kırmızı çizgili kâğıdının bir fotoğrafı: “Bana satamadın. K.” İki ayın, bir hayatın masası.'],
      [N, 'Gece yarısı. Yatağındasın. Telefonun ekranında son bir mesaj. Bilinmeyen bir numaradan değil. Ofis rehberinde kayıtlı: “Tolga (metin).”'],
      [N, 'Telefonu açmadan önce bir an bekliyorsun. Ekranın ışığı avucunda. Bir abinin adı. Bir abinin son mesajı mı?'],
      [N, 'Mesaj uzun. Tolga’nın mesajları hep kısaydı. Bu uzun. Bir fotoğrafla başlıyor: Milano’da bir galeri, beyaz duvarlar, kıvırcık saçlı bir kız, elinde bir kadeh. Fotoğrafın kenarında Tolga’nın omzu; yamalı dirsekli ceketi.'],
      [N, '“Gittim çırak. Cem’in biletiyle. Elif’i gördüm. Yarın sabah ilk uçakla dönüyorum. Saat on birde Demlik’te olacağım. Cem de orada olacak. Ne söyleyeceğimi bilmiyorum. Ama bir şey söyleyeceğim. Sen de söyle. Kim önce söylerse. T.”'],
      [N, 'Mesajın altında bir fotoğraf daha. Bir çizim. Tolga’nın elinden: Galata Köprüsü, oltalar, martılar, köprünün ortasında kıvırcık saçlı bir kız ve yanında kocaman bir adam, elinde bir simit. Altında: “Bir gün.”'],
      [N, 'Ekranın ışığı tavanda. Saat on ve saat on bir. İki kapı. Bir abi. Bir kanarya. Bir bardak. Ve sabaha yedi saat.']],
      son: true,
      gelecek: 'Sezon finali: Büyük Sunum. Saat onda bir kapı, saat on birde bir oda. İki ajans, bir müşteri, bir abi ve senin ilk iki kelimen. Kim önce söylerse.' }
  }
};
