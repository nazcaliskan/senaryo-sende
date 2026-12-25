import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 9: "Kavanozun Dibi"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g9soguk (kavanozun dibinden çay halkalı kâğıt); görev i9_dip, yan i9_yan.
//   h3 bölündü (h3c: turuncu masa). g9kanit (kanıt): Arda'nın turuncu duvarına ilk ne asılsın -> g9_duvar_ilk / g9_duvar_bos (h3b'de anılır)
//   h4 bölündü (h4c: tanıştır). g9ara (ara): annen ofisi teftiş ediyor -> g9_teftis_gecti / g9_teftis_kaldi (h4b'de anılır)
//   h6b bölündü (h6s: kayıt). g9sira (sıra): Selma Hanım'ın usulüyle sunumun dört adımı -> g9_akis_tam / g9_akis_karisik (h6s'de anılır)
//   h6c süreli karar (varsayılan cem_git). Geri çağrılar: g5_arda_kek (h3), g6_bardak_tam (h6). h6'daki Feride telefonu anlatıcıya alındı. Gizeme yeni ipucu eklenmedi.
export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Kanarya tuzağı kuruldu: her şüpheliye başka bir kapanış.', '!tuzak_yok'],
    ['Tuzak kurmadınız. Dosya tek ve gerçekti.', 'tuzak_yok'],
    ['Gazinonun taraçasında Tolga telefondaydı: “Cem, son sürüm bende.”', 'tolga_izle'],
    ['Defne taraçada Tolga’yı dinledi: “Cem, son sürüm bende.”', 'defne_izle'],
    ['Parlak’ın final sunumunun son karesi: C.', 'delil_kanarya'],
    ['Final sunumuna ve tapu mülakatına yedi gün.']],
  gorevler: [
    { id: 'i9_dip', ad: 'Kavanozun dibi', alt: 'Bir kâğıt on yıl sonra sahibini buldu. Pazartesiye bir hafta.',
      adimlar: [{ id: 'nurten', ad: 'Nurten Abla’nın yanında bir tavır al' }, { id: 'duvar', ad: 'Arda’nın duvarına ilk eşyayı ver' }, { id: 'teftis', ad: 'Annenin teftişinden geç' }, { id: 'akis', ad: 'Sunumun adımlarını sırala' }], gerek: 3,
      odul: { set: 'i9_dip', not: 'Pazartesi için çantan hazır.' } },
    { id: 'i9_yan', ad: 'İki teklif, bir sunum', yan: true, alt: 'Biri sunumu soruyor, biri susmanı istiyor.',
      adimlar: [{ id: 'sunum', ad: 'Finali kimin sunacağını söyle' }, { id: 'cem', ad: 'Cem Parlak’a bir cevap ver' }],
      odul: { not: 'Telefonunda yeni bir klasör: “Pazartesi.” İçinde tek bir dosya, şifreli.' } }],
  nodes: {
    g9soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Bir kavanozun dibinden sararmış bir kâğıt çıkıyor. Köşesinde soluk bir çay halkası.'],
      [N, 'Biri “Benim” diyor. Biri daha “Benim” diyor.'],
      [N, 'İki ses aynı cümleye sahip çıkıyor. Ofis donuyor.']],
      next: 'h0' },

    h0: { set: 'ofis', bolum: 'Bölüm 9 · Kavanozun Dibi', on: ['defne'], lines: [
      [N, 'Kanarya öttü. Ya da ötmedi. Pazartesi sabahı Demlik’te Defne’yle baş başasınız. Finale yedi gün var ve elinizde bir abinin adı.'],
      [N, 'Saat dokuz buçuk. Tolga simitleri dağıttı, kulaklığını taktı. Final sunumu onun bilgisayarında, kilitli. Arada başını kaldırıp gülümsüyor.'],
      [N, 'Defne kapıyı kapatıp telefonu masaya bırakıyor. Parlak’ın son karesi orada: ters telefon, aydınlanan ekran, “Beşinci dakika senin.” Yani C. Ve C’yi sadece Tolga aldı.', '!tuzak_yok'],
      [N, 'Defne telefonu masaya bırakıyor. Parlak’ın son karesi orada ve bu sizin gerçek kapanışınız. Tuzak kurmamıştınız. Şimdi gerçeği onlarda.', 'tuzak_yok'],
      ['defne', 'Elimizde ne var? Bir yazım hatası. Bir yazıcı kaydı, belki. Bir turnike, belki. Bir kupa, belki. Bir kanarya, belki. Her şey “belki”. Ama hepsi aynı yöne bakıyor. Bir masaya. Şu masaya.'],
      [N, 'Defne başıyla camın ötesini gösteriyor. Tolga masasında, kupası elinde, eski bir şarkı mırıldanıyor; kulaklığından taşan müzik değil, kendi sesi.'],
      [N, 'Gazinonun taraçasında “Cem, son sürüm bende” demişti ve sen duymuştun. Şimdi aynı ses camın ötesinde bir şarkı mırıldanıyor.', 'tolga_izle'],
      [N, 'Gazinonun taraçasında “Cem, son sürüm bende” demişti ve Defne duymuştu. Defne’nin elleri şimdi masanın üstünde yumruk olmuş.', 'defne_izle'],
      [N, 'Nurten Abla tuzağı biliyor; boynundaki zincirde anahtar. Masasından arada bir Demlik’e bakıyor; dışarıdaki göz.', 'nurten_ortak'],
      [N, 'Kaan da tuzağı biliyor, sen söyledin. İzinde ama her sabah tek kelime yazıyor: “Bugün?” Kaan’ın en uzun romantik metni.', 'kaan_tuzak_soyle'],
      [N, 'Demlik’teki demlik bu sabah dolu, Defne doldurmuş. Önünüzde iki bardak tavşan kanı çay soğuyor. İkiniz de içmiyorsunuz.'],
      [N, 'Dışarıda dünya her zamanki gibi: oltalar, vapur dumanı, martı kavgası. Demlik’in camları arasında ise bir kanarya susmuş.'],
      ['defne', 'Üç yol var. Selma Hanım’a şimdi gideriz. Ya da finale kadar bekleriz, Feride Hanım’ın önünde açarız. Ya da önce Tolga’yla konuşuruz. Yalnız. Ona bir şans veririz. Hangisi?'],
      [N, 'Defne’nin sesi düz, ama gözü camın ötesinde, Tolga’nın sırtında. Tolga bu sabah ona simit vermişti. Defne yemedi.']],
      ipucu: 'Bir kanıtın kime, ne zaman gösterildiği, onu bir kanıt ya da bir silah yapar. Bir şans vermek ise bazen kanıttan daha çok şey söyletir.',
      choices: [
        { t: '“Selma Hanım’a. Bugün. O bilmeli.”', to: 'h0b', set: 'plan_selma', guven: { kaan: +1 } },
        { t: '“Finale kadar bekleyelim. Feride Hanım’ın önünde. Herkesin önünde.”', to: 'h0b', set: 'plan_final', guven: { defne: +1 } },
        { t: '“Önce Tolga’yla konuşalım. Abi o. Bir şansı olmalı.”', to: 'h0b', set: 'plan_tolga', guven: { anne: +1 } }] },

    h0b: { set: 'ofis', on: ['defne', 'selma'], lines: [
      [N, 'Selma Hanım’ın kapısını çalıyorsunuz. Gözlüğünü indirip kapıyı kapatıyor. Her şeyi anlatıyorsunuz. Bir kere bile kesmiyor.', 'plan_selma'],
      ['selma', 'Biliyordum. Biliyordum ve bilmek istemedim. Yirmi beş yıl. Peki. Finalde. Feride’nin önünde. Ama bir şartla: Tolga’nın da konuşma hakkı olacak. Bu ofiste kimse kendini savunmadan yargılanmaz. Kaan bile.', 'plan_selma'],
      [N, 'Defne camın ötesine bakıyor: Tolga’nın sırtı, kupası, simit poşeti. Sonra gözlerini kapatıp bir nefes alıyor. Reçeteyi vermeden önceki babası gibi.', 'plan_final'],
      [N, 'Defne başını sallıyor. “Finalde. Feride Hanım bir isim duymaya gelecek. Biz götüreceğiz.” Camın ötesinde Tolga kulaklığını çıkarıp size el sallıyor.', 'plan_final'],
      [N, 'Defne susuyor, sonra başını sallıyor. “Abi. Peki. Ama ben gelmem. Benim adımı kullandı. Onunla bir masaya oturamam. Sen otur.” Çıkıyor.', 'plan_tolga'],
      [N, 'Tolga’nın masasının önünden geçiyorsunuz. Tolga gülümsüyor. Defne gülümsemiyor, sen gülümsüyorsun. Yani yüzün senin yerine. Tolga’nın kaşı bir milim kalkıyor.'],
      [N, 'Ofise dönüyorsunuz. Brif soğuk yazıcının üstünde, alışkanlık. Selma Hanım’ın odasından terlik sesi: yarın salı, kavanoz okuması var.']],
      next: 'h1' },

    h1: { set: 'ofis', on: ['selma', 'nurten', 'tolga', 'defne'], lines: [
      [N, 'Salı sabahı, kavanoz okuması; herkes yarım daire olmuş. Selma Hanım bu sefer kavanozu masaya koymuyor, bir bebek gibi kucağına alıyor.'],
      ['selma', 'Bugün farklı bir şey yapacağım. Kavanozun dibinden okuyacağım. En eski kâğıtlardan. Yirmi beşinci yılın haftası. Eskiler de konuşsun.'],
      [N, 'Selma Hanım elini kavanozun dibine kadar sokuyor, ilk gün geri koyduğunuz eski kâğıtların arasına. Birini çekiyor.'],
      [N, 'Sararmış, köşeleri yumuşamış bir kâğıt. Selma Hanım açıyor, gözlüğünü indirip okuyor.'],
      ['selma', '“Bir bardak yeter.” Tarihi yok. İmzası yok. Ama...'],
      [N, 'Kâğıdın köşesinde soluk bir çay halkası. On yıl önceki bir sabahın çayı. Kavanozun dibinde on yıl beklemiş.'],
      [N, 'Selma Hanım kâğıda bir daha bakıyor. Herkes bu cümleyi biliyor: Tolga’nın plaketindeki cümle. Yılın Metni, 2015. Tolga kahkahayı basıyor.'],
      ['tolga', 'Benim! Benim cümlem! Kavanoza da atmışım demek, unutmuşum. Vay be. On yıl. Selma, ver onu bana, çerçeveletirim.'],
      [N, 'Tolga elini uzatıyor, Selma Hanım vermiyor. Işığa tutup yazıya bakıyor: yuvarlak, sıkı, küçük harfler. Tolga’nınki değil. Tolga’nın yazısı iri, köşesinde T.'],
      [N, 'Nurten Abla masasında, hesap makinesinin başında kıpırdamadan oturuyor; gözlükleri burnunun ucunda, yüzü bembeyaz.'],
      [N, 'İlk gün kavanozda bir kâğıt bulmuştunuz: “Bir gün bu ofiste bir kedi olacak.” Yuvarlak, sıkı, küçük harfler. Nurten Abla’nın yazısı. Bu da öyle.'],
      ['nurten', 'O benim. O benim el yazım. Ben attım onu. On yıl önce. Bir sabah, çay demlerken aklıma geldi. Kavanoza attım. Kimse okumayacak sandım. Sonra... sonra plaket geldi. Tolga’nın adıyla.'],
      [N, 'Ofis donuyor. Tolga’nın eli havada, gülüşü yüzünde boş bir çerçeve gibi asılı kalmış.'],
      ['nurten', 'Hiçbir şey demedim. Kavanozdaki kâğıtlar herkesindir, dedim. Selma öyle der. Kimsenin değil, herkesin. Tolga da biri, dedim. Ben bir şey demiyorum dedim. On yıl. Hiçbir şey demedim.'],
      [N, 'Nurten Abla’nın sesi kırılıyor. Gözlüklerini çıkarıp yeleğinin ucuyla siliyor, siliyor, siliyor.'],
      [N, 'Defne bileğini sıkıyor. Brif yazıcıdan inip Nurten Abla’nın bacağına sürtünüyor. Nurten Abla okşamıyor ama ayağını da çekmiyor.'],
      [N, 'Tolga bir şey demiyor. Kupasını masaya bırakıp kapıya yürüyor. Merdivende ağır adımlar, aşağı, aşağı.'],
      [N, 'Bir yerde bir telefon çalıyor ve kimse açmıyor; bir süre çalıyor, sonra susuyor.'],
      [N, 'Bir martı çığlığı, kimse bakmıyor. Kavanoz Selma Hanım’ın kucağında, içindeki kâğıtlar yüzlerce küçük beyaz kanat gibi.'],
      [N, 'Selma Hanım kâğıdı katlayıp avucunda tutuyor. Herkes Nurten Abla’ya bakıyor, Nurten Abla ise kimseye bakmıyor. Ona en yakın olan sensin.']],
      ipucu: 'Nurten Abla on yıl sustu. Şimdi onun yanında ne yapacağın, ona sesini mi yoksa sessizliğini mi geri vereceğini belirler.',
      choices: [
        { t: 'Nurten Abla’nın yanına git. Elini tut. Hiçbir şey söyleme.', to: 'h1b', set: 'nurten_teselli', guven: { anne: +1 }, adim: 'i9_dip.nurten' },
        { t: '“Abla, bunu finalde de söyle. Feride Hanım’ın önünde.”', to: 'h1b', set: 'nurten_soyle', guven: { kaan: +1 }, adim: 'i9_dip.nurten' },
        { t: 'Bütün ofise dön: “Bu bir kere olmadı. Her yudum bir mola da öyle. Beşinci dakika da.”', to: 'h1b', set: 'nurten_ortaya', guven: { defne: +1, kaan: -1 }, adim: 'i9_dip.nurten' }] },

    h1b: { set: 'ofis', on: ['nurten', 'selma', 'defne'], lines: [
      [N, 'Nurten Abla’nın elini tutuyorsun. Eli soğuk, pudra şekeri kokuyor. Çekmiyor. Sonra öbür eliyle lokum kutusunu açıp uzatıyor. Ağlarken bile ikram ediyor.', 'nurten_teselli'],
      ['nurten', 'Sen iyi bir çocuksun. Ben bir şey demiyorum. Ama sen iyi bir çocuksun.', 'nurten_teselli'],
      [N, 'Nurten Abla uzun uzun bakıyor. “Feride’nin önünde mi? Ben, bir muhasebeci?” Sonra içinde bir şey dikleşiyor. “Peki. On yıl sustum. Bir kere konuşayım.”', 'nurten_soyle'],
      [N, 'Ofis sana dönüyor, Selma Hanım’ın kaşları kalkıyor. Defne kalkıp sessizce yanına geliyor. Selma Hanım kâğıdı avucunda daha sıkı tutuyor.', 'nurten_ortaya'],
      ['selma', 'Bir kere değil. Doğru. Ama ben bunu finalde duymak istiyorum. Burada değil. Bu ofiste Tolga’nın masası hâlâ onun. Pazartesiye kadar.', 'nurten_ortaya'],
      [N, 'Tolga öğleden sonra dönüp kimseyle konuşmadan masasına oturuyor. Kupasını alıyor. Kulpundan. İlk defa. Kulp dayanıyor.'],
      [N, 'Ofis o öğleden sonra hiç bu kadar sessiz olmamıştı. Radyo yok, lokum yok. Nurten Abla ellerini kucağında birleştirmiş, pencereye bakıyor.'],
      [N, 'Bütün öğleden sonra Tolga’nın ekranı kapalı. Bir kâğıda çiziyor: bir kız, bir eskiz defteri, bir katedral. Siliyor, yine çiziyor.']],
      next: 'h2' },

    h2: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Çarşamba akşamı, Köşe Kahve. Kaan izinde, ofise giremiyor ama kafeye girebiliyor. Cam kenarında, önünde yazısız şekersiz bir duble.'],
      [N, 'Tezgâhta yeni barmen kız var ama arka kapı açık. Ardında boş bir dükkân: tozlu raflar, yerde boya kutuları. Arda merdivenin üstünde duvarı turuncuya boyuyor.'],
      [N, 'Kaan Arda’yı, Arda Kaan’ı görüyor; ikisi de kısa ve sert bir şekilde başını sallıyor. Kadıköy’den beri böyle; iki horozun nazik versiyonu.'],
      [N, 'Selma Hanım senin sayende Arda’yı Kavanoz’un çizeri yaptı. Arda kendi dükkânının duvarını boyarken bile Kavanoz’un final kareleri cebinde.', 'arda_is'],
      [N, 'Gazinodan Kaan’ın taksisiyle dönmüştün; Kaan’ın eli koltuğun ortasında, avucu yukarıydı. Bu akşam elleri bardağın etrafında.', 'cikis_kaan'],
      [N, 'Gazinodan Arda’yla köprüden yürümüştün ve Arda o gece bir dükkândan söz etmişti. İşte dükkân; turuncu bir duvar.', 'cikis_arda'],
      [N, 'Kaan sakalını tıraş etmiş. Siyah ceket geri gelmiş ama kollar sıvalı, bilekte kalem izi yok. İzin onu değiştirmiş. Ya da dinlendirmiş.'],
      ['kaan', 'Selma’yla konuştum. Telefonda. Finalde ben yokum, izindeyim. Ama sunumu biri yapacak. Tolga yapamaz. Bunu artık herkes biliyor. Selma “Kim?” dedi. Ben de “Kim isterse” dedim. Sana soruyorum.'],
      [N, 'Kaan bardağını durmadan çeviriyor. İzindeki iki haftada beklemeyi öğrenmiş gibi; ama şimdi beklemiyor, cevabı istiyor.'],
      [N, 'Kaan’ın gözleri sende. Ofiste hiç böyle bakmamıştı; bir takım lideri gibi değil, bir eşit gibi.'],
      [N, 'Mezarlık’ta onun ilk kâğıdını okumuştun: “Çay bekler. Sen de bekle.” On yıl önce, Selma’nın yeşil kalemiyle. Şimdi Kaan sana aynı kapıyı açıyor.', 'mezar_kaan'],
      ['kaan', 'Sen sunabilirsin. Fikir senindi. İlk iki kelime. Ya da Defne. Kapanış onun. Ya da ikiniz. İki stajyer, bir kadro, bir sunum. Selma’nın en sevmeyeceği şey bu. Belki de en seveceği.'],
      [N, 'Arka dükkândan bir ses geliyor. Arda merdivenden inmiş, elinde boya fırçasıyla kapının eşiğinde duruyor ve bir şey söylemeden dinliyor.']],
      ipucu: 'Feride Hanım’ın karşısında kim durursa, Feride Hanım o yüzü hatırlayacak. Tek başına durmak bir kadro getirebilir; birlikte durmak başka bir şey.',
      choices: [
        { t: '“Ben sunarım. İlk iki kelime benimdi; son cümle de benim olsun.”', to: 'h2b', set: 'sunum_sen', guven: { kaan: +1, defne: -1 }, adim: 'i9_yan.sunum' },
        { t: '“Defne sunsun. Bu kapanışı o yaptı, bu tuzağı o kurdu.”', to: 'h2b', set: 'sunum_defne', guven: { defne: +2 }, adim: 'i9_yan.sunum' },
        { t: '“Birlikte. Defne ve ben. Bir sunum, iki ses.”', to: 'h2b', set: 'sunum_birlikte', guven: { defne: +1, kaan: +1 }, adim: 'i9_yan.sunum' }] },

    h2b: { set: 'kafe', on: ['kaan', 'arda'], lines: [
      [N, 'Kaan başını sallıyor. “Biliyordum. İlk gün çay ocağını satamadın. Pazartesi Yalınkat’ı satacaksın.” Bardağını kaldırıyor. Arda kapının eşiğinde fırçasını indiriyor.', 'sunum_sen'],
      [N, 'Kaan şaşırıyor, sonra gülümsüyor. “Kadroyu ona mı veriyorsun? Bu sunum kadroyu belirleyecek.” Başını sallıyorsun. Kaan uzun uzun bakıyor. “Selma bunu sevecek. Ben de.”', 'sunum_defne'],
      [N, 'Kaan bütün yüzüyle gülüyor. “İki ses. Selma bunu iki kere okuyacak.” Selma’ya yazıyor, cevap üç saniyede geliyor: “Peki. S.” Kısa mesaj şampiyonu Selma Hanım.', 'sunum_birlikte'],
      [N, 'Arda eşikte bir adım öne çıkıyor, bir şey diyecek gibi, demiyor. Fırçadan yere turuncu bir damla düşüyor. İki adam aynı şeye bakıyor: sana.'],
      [N, 'Kaan ceketini alıp kalkıyor ve kapıda Arda’ya dönüp ilk kez doğrudan ona konuşuyor.'],
      ['kaan', 'Turuncu güzel. Ama vitrinin camını değiştir. Kırık camın arkasında hiçbir şey satılmaz. Bunu bir reklamcıdan dinle.'],
      [N, 'Arda bir an ne diyeceğini bilemiyor, sonra gülüyor. “Kırmızı kalemle mi çizdin onu da?” Kaan da burnundan gülüyor. Çan çalıyor, Kaan gidiyor.'],
      [N, 'Kapı kapanınca dükkân sessizleşiyor. Arda kapıya bakıyor. “Kırmızı kalemli adam. Fena değilmiş.”'],
      [N, 'Arda fırçayı bırakıp sana dönüyor. Yanağında, saçında turuncu boya. Önce sol tarafıyla, sonra iki tarafıyla gülümsüyor.']],
      next: 'h3' },

    h3: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arka dükkân tozlu, boya kokulu, yarım: bir duvar turuncu, üçü gri. Taburede Arda’nın kemirilmiş kalem kavanozu.'],
      [N, 'Dükkân eskiden terziymiş. Arda duvarda eski tabelanın izini bulmuş, boyamamış: “Dikiş ve Tadilat.” Annenin babasının dükkânı da böyleydi.'],
      [N, 'Tezgâhın köşesinde yarısı erimiş pembe bir mum. Doğum günü kekinden kalma. Arda atmamış.', 'g5_arda_kek'],
      [N, 'Kapının yanında el yapımı ahşap bir tabela, harfler kurşun kalemle: “Köşe Stüdyo. Kahve ve Çizim.”'],
      ['arda', 'Kira üç ay peşin. Ekşi mayalı ekmeği sattığım parayla. Bir de Parlak’tan aldığım son ödeme; onlara ait olmayan bir şey yapmak için harcamak istedim. Kahve makinesini ikinci el buldum. Masaları kendim yapacağım.'],
      [N, 'Arda dükkânın ortasında kollarını açıyor. İki yıl önce yurt odasında anlattığı hayal: küçük bir stüdyo ve bir köpek. Köpek de burada, Fermuar, boya kutusunu kokluyor, tadına bakmayı planlıyor.'],
      [N, 'Arda yaş boyaya parmağıyla bir çizgi çekiyor, çizgi kuş kanadına dönüyor. “Bak. Burada duvar bile çizime dönüşüyor.”'],
      ['arda', 'Kahve sabahları. Öğleden sonra çizim. Akşam küçük işler: bir dükkânın tabelası, bir kafenin menüsü, bir çocuk kitabı. Reklam değil. Ama reklamdan anlayan biri olsa... fikirler, sloganlar, müşteriler. Bir ortak.'],
      [N, 'Arda sana bakıyor; bir soru, iki yıllık bir soru.'],
      [N, 'Gazino gecesi köprüde bu dükkândan söz etmiş, “Belki bir ortak lazım” demişti. O gece cevap vermemiştin.', 'cikis_arda'],
      [N, 'Gazinoda onunla yurt odasının adımlarıyla dans etmiştin ve o dört dakika hâlâ bu tozlu dükkânın havasında.', 'dans_arda'],
      [N, 'Babanın çizimini dergiye birlikte göndermiştiniz. Arda biliyor, annen telefonda anlatmış. Annen Arda’yı hâlâ arıyor. Annenin taraf tutma şekli bu.', 'baba_birlikte'],
      [N, 'Arda turuncu duvara bakıyor. Duvarda henüz hiçbir şey asılı değil.']],
      next: 'g9kanit' },

    h3c: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'Kadroyu alırsan Kavanoz’da kalırsın. Bilirim. Almazsan... ya da alıp istemezsen... Burada bir masa var. Pencerenin önünde. Ben boyadım. Turuncu.'],
      [N, 'Pencerenin önünde gerçekten bir masa var; turuncu, yarısı kurumamış. Üstünde siyah kalemle küçük bir tilki çizilmiş bir bardak duruyor.']],
      ipucu: 'Bir masa bir davet, bir söz değil. Ama bazı davetler bir hayatın yönünü değiştirir. Arda bir cevap bekliyor; cevabın, finalden sonrasını da etkileyecek.',
      choices: [
        { t: '“Evet. Bu masa benim. Finalden sonra, ne olursa olsun.”', to: 'h3b', set: 'kose_evet', guven: { arda: +2, kaan: -1 } },
        { t: '“Bilmiyorum Arda. Finalden sonra konuşalım. Ama masayı kimseye verme.”', to: 'h3b', set: 'kose_belki', guven: { arda: +1 } },
        { t: '“Ben Kavanoz’dayım Arda. Ama ilk müşterin ben olurum.”', to: 'h3b', set: 'kose_hayir', guven: { kaan: +1 } }] },

    // Mini oyun (kanıt): Arda'nın turuncu duvarına ilk ne asılsın?
    g9kanit: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'Bu dükkânın ilk eşyası senden olsun. Çantanda ne var?'],
      [N, 'Çantanı açıyorsun. İki aylık bir iş hayatı, bir çanta dolusu.']],
      ipucu: 'Köşe Stüdyo: kahve ve çizim. Duvara bir çizim yakışır, ya da Arda’nın kendi elinden çıkmış bir şey.',
      oyun: { tur: 'kanit', kim: 'arda', soru: 'Duvara ilk ne asılsın?', esyalar: [
        { id: 'karikatur', ad: 'Babanın karikatürü', t: 'Bisikletli genç postacı, çantasından kuşlar uçuyor. Altında “R.”', sonuc: 'dogru', tepki: 'Arda karikatürü fotoğraflayıp duvara kurşun kalemle büyütüyor. Aslı sende kalıyor. Kuşlar turuncunun üstünde uçuyor.' },
        { id: 'tilki', ad: 'Üzgün tilkili bardak', t: 'Arda’nın Mezarlık gecesinin ertesi verdiği bardak.', if: 'g7_arda_gece', sonuc: 'dogru', tepki: 'Arda bardağı rafa koyuyor, tilkinin ağzına bir fırça darbesi. Tilki artık gülümsüyor.' },
        { id: 'kpss', ad: 'KPSS kitabı', t: 'Annenin çantana koyduğu. Hâlâ orada.', sonuc: 'komik', tepki: 'Arda kitabı vitrine koyuyor. “Kapanmayan kapı. Dükkânın mottosu olsun.”' },
        { id: 'bordro', ad: 'İlk maaş bordrosu', t: 'Yirmi sekiz bin dört yüz elli.', sonuc: 'yanlis', tepki: 'Arda bordroya bakıyor. “Bunu duvara asarsak ev sahibi görür, kiraya zam yapar.”' }] },
      choices: [
        { t: 'Duvarın ilk eşyası asıldı.', to: 'g9kanit_iyi', sonuc: 'dogru', set: 'g9_duvar_ilk', adim: 'i9_dip.duvar' },
        { t: 'Duvar boş kaldı.', to: 'g9kanit_kotu', set: 'g9_duvar_bos' }] },

    g9kanit_iyi: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'Tamam. Artık dükkân sayılır. İlk eşyası olan yer dükkândır.'],
      [N, 'Arda bir adım geri çekilip duvara bakıyor. Elleri turuncu, yüzü iki taraflı gülüyor.']],
      next: 'h3c' },

    g9kanit_kotu: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'Olsun. Duvar bekler. Ben bekledim, duvar da bekler.'],
      [N, 'Arda fırçayı kovaya bırakıyor. Turuncunun ortasında koca bir boşluk.']],
      next: 'h3c' },

    h3b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda bir şey demiyor. Fırçayla tabelanın köşesine yan yana iki tilki çiziyor. Bir damla akıp ikisini birbirine bağlıyor.', 'kose_evet'],
      ['arda', 'Otogarda gelmedim. Bu sefer sen geldin. Ödeştik mi? Ödeşmedik. Ama başladık.', 'kose_evet'],
      [N, '“Kimseye vermem.” Arda bardağı pencere kenarına koyuyor. Masa senin, işareti bu. “Bekler. Masalar bekler.”', 'kose_belki'],
      [N, 'Arda tek tarafıyla gülümsüyor. Bir kâğıda “Müşteri no. 1” yazıp altına senin adını ekliyor, tabelanın arkasına iğneliyor. “İlk sloganım senden. Bedava değil ama.”', 'kose_hayir'],
      [N, 'Turuncu duvarda artık bir şey var: senden bir parça. Dükkânın ilk eşyası.', 'g9_duvar_ilk'],
      [N, 'Turuncu duvar hâlâ boş. Arda “Acelesi yok” diyor, duvara bakarak.', 'g9_duvar_bos'],
      [N, 'Fermuar kapıdan içeri girip ayaklarının dibine yatıyor; kuyruğu boyadan turuncu olmuş. Arda gülüyor. “Bak” diyor. “O da seçti.”'],
      [N, 'Kırık vitrinden Karaköy’ün akşamına bakıyorsun. Önde turuncu sokak lambası, arkada turuncu duvar.'],
      [N, 'Çıkarken telefon titriyor. Annen: “Yarın öğlen ofise geliyorum. Dolma yaptım. Herkese. Sakın itiraz etme.” Bildirim değil, ültimatom.']],
      next: 'h4' },

    h4: { set: 'ofis', on: ['anne', 'selma', 'nurten', 'kaan?anne_kaan'], lines: [
      [N, 'Perşembe öğlen kapı açılıyor, önce koku giriyor: zeytinyağı, limon, nane. Sonra annen: iki kocaman tencere, kolunda torba, yüzü kıpkırmızı. Seksen altı basamak.'],
      ['anne', 'Asansör yok mu bu binada? Seksen altı basamak! Ben bir şey demiyorum ama bu insanların dizi ne olacak? Merhaba. Ben annesiyim. Dolma getirdim.'],
      [N, 'Ofis donuyor, sonra Nurten Abla kalkıp annenin tencerelerinden birini alıyor. İki kadın birbirine bakıyor. Zirve toplantısı başladı.'],
      ['nurten', 'Hoş geldiniz! Ben Nurten. Muhasebe. Abla derler. Dolma mı? Yaprak mı biber mi? İkisi mi? Allah razı olsun.'],
      [N, 'Brif annenin ayaklarına sürtünüyor, annen eğilip okşuyor. “Kedileri varmış. Baban sormuştu ilk gün.” Gülüyor.'],
      [N, 'Annenle Nurten Abla beş dakikada dost oluyor. Dolmalar dağıtılıyor, annen her tabağa bir limon ve bir not koyuyor: “Biri kimseye.”'],
      [N, 'Selma Hanım terlikleriyle odasından çıkıyor. Annen önce terliklere, sonra Selma Hanım’a, sonra yine terliklere bakıyor; ağzını açıyor, kapatıyor.'],
      ['selma', 'Selma. Burayı ben kurdum. Terlik benim fikrim. Fikir ayaktan girer. Siz de çıkarın isterseniz.'],
      [N, 'Annen bir an tereddüt ediyor, sonra ayakkabılarını çıkarıp halıya basıyor. “Seksen altı basamaktan sonra iyi geldi.” Selma Hanım gülüyor. İki kadın anlaştı.'],
      [N, 'Kaan’ın ofise girmesi yasak ama Nurten Abla kafeye haber yollamış. Kaan elinde tabakla kapıda beliriyor. Eşikte, girmeden.'],
      [N, 'Annen mülakatın pazartesi onda olduğunu biliyor. Gelme sebebi dolma değil. Senin dünyanı görmek. Korktuğu dünyayı.', 'mulakat_evet'],
      [N, 'Annen mülakata gitmeyeceğini biliyor. Gelme sebebi dolma değil; seni burada, bu dünyada görmek, neden gitmediğini anlamak.', 'mulakat_hayir'],
      [N, 'Annen kararını bilmiyor, sen de bilmiyorsun. Annen bunu sormaya değil, bakmaya geldi.', 'mulakat_belki'],
      [N, 'Annen dolma tabağını bırakıp ofise bir kere baştan sona bakıyor. Bu bakışı biliyorsun: teftiş.']],
      next: 'g9ara' },

    h4c: { set: 'ofis', on: ['anne', 'selma', 'nurten', 'kaan?anne_kaan'], lines: [
      ['anne', 'Kimdir bunlar? Tanıştır bakalım. Kim kimdir bu ofiste, ben bilmek isterim.']],
      ipucu: 'Annenin önünde kimi tanıştırdığın, annenin aklında kalacak. Kırk bir yıllık bir kadın bir yüze bakınca çok şey anlar.',
      choices: [
        { t: 'Kapıdaki Kaan’ı çağır. “Anne, bu Kaan.”', to: 'h4b', set: 'anne_kaan', guven: { kaan: +1, anne: +1 } },
        { t: '“Anne, Arda aşağıda. Bir dükkân açıyor. İnelim mi?”', to: 'h4b', set: 'anne_arda', guven: { arda: +1, anne: +1 } },
        { t: '“Anne, bu Selma Hanım. Patronum. Sana bir şey göstereceğim: kavanoz.”', to: 'h4b', set: 'anne_selma', guven: { anne: +1 } }] },

    // Mini oyun (ara): annen ofisi teftiş ediyor.
    g9ara: { set: 'ofis', lines: [
      [N, 'Annen seksen altı basamağı çıkıp bir ofise girdiyse, teftişsiz çıkmaz. Üç şeye bakacak, üçü de geçerse “İyi insanlar” diyecek.'],
      [N, 'Annenin gözünden bak: sulanmış mı, süpürülmüş mü, silinmiş mi?']],
      ipucu: 'Annen toprağa parmağını sokar, halıya eğilip bakar, cama nefesiyle buğu yapar.',
      oyun: { tur: 'ara', soru: 'Annenin teftişinden geçecek üç şeyi bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'saksi', ad: 'Pencere önündeki saksı', t: 'Toprak nemli. Biri sulamış. Annen parmağını sokup onaylıyor.' },
          { yer: 'hali', ad: 'Halı', t: 'Halı süpürülmüş. Annen eğilip bakıyor: tek bir kedi tüyü. Affediyor.' },
          { yer: 'pencere', ad: 'Pencere', t: 'Cam temiz. Annen nefesiyle buğulayıp parmağıyla siliyor. Yine temiz.' },
          { yer: 'kolon', ad: 'Beton kolon', bos: true, t: 'Kolonda turuncu bir not: “Defne, 9.50.” Annen anlamıyor, anlamak da istemiyor.' },
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', bos: true, t: 'Demlik’in camında parmak izleri. Annen cam bezini çantasından çıkarmak üzere. Elini tutuyorsun.' },
          { yer: 'buyuk_saksi', ad: 'Büyük saksı', bos: true, t: 'Büyük saksıda bir simit parçası. Annen yüzünü buruşturuyor.' }],
        sonucMetni: { tamam: 'Sulanmış, süpürülmüş, silinmiş. Annen başını bir kere sallıyor.', eksik: 'Annen bir simit parçası gördü. Gerisini görmek istemiyor.' } },
      choices: [
        { t: 'Ofis teftişten geçti.', to: 'g9ara_iyi', sonuc: 'tamam', set: 'g9_teftis_gecti', adim: 'i9_dip.teftis' },
        { t: 'Ofis teftişte kaldı.', to: 'g9ara_kotu', set: 'g9_teftis_kaldi' }] },

    g9ara_iyi: { set: 'ofis', on: ['anne', 'nurten'], lines: [
      ['anne', 'Temiz. Ben bir şey demiyorum. Temiz.'],
      ['nurten', 'Saksıyı ben suladım. Söyleyeyim dedim.']],
      next: 'h4c' },

    g9ara_kotu: { set: 'ofis', on: ['anne', 'nurten'], lines: [
      ['anne', 'Saksıda simit var. Ben bir şey demiyorum.'],
      [N, 'Nurten Abla simidi saksıdan çıkarıp Tolga’nın masasına doğru bakıyor. Sonra bakmamaya karar veriyor.']],
      next: 'h4c' },

    h4b: { set: 'ofis', on: ['anne', 'selma', 'kaan?anne_kaan', 'arda?anne_arda'], lines: [
      [N, 'Kaan’ı çağırıyorsun. Duraksıyor, sonra yasak çizgiyi geçer gibi bir adım içeri atıyor. Selma Hanım görüyor, annen için bir şey demiyor.', 'anne_kaan'],
      [N, 'Annen Kaan’ı baştan aşağı süzüyor. Kaan tabağı ne yapacağını bilemiyor, sonra elini uzatıyor. “Kaan. Grup başkanı. İzindeyim.”', 'anne_kaan'],
      [N, 'Annen Kaan’ın elini sıkıp bırakmıyor. “Kırmızı kalemli sen misin?” Kaan’ın kulakları kızarıyor. “İyi yapmışsın. Çocuk bir aydır uyumuyor. Ama ilk defa mutlu uyumuyor.”', 'anne_kaan'],
      [N, 'Annenle merdivenden iniyorsunuz, her katta söyleniyor. Arka kapıdan dükkâna giriyorsunuz. Annen “Arda!” diye bağırıyor, Arda fırçayı düşürüyor.', 'anne_arda'],
      [N, 'Annen Arda’ya sarılıyor, boya hırkasına bulaşıyor, umursamıyor. Dükkâna bakıyor. “Kendi işin mi? Kendi kapın?” Sesi tuhaf. Kırk bir yıl saklanmış bir zarfın sesi.', 'anne_arda'],
      [N, 'Annene kavanozu gösteriyorsun. Selma Hanım bir kâğıt çekip uzatıyor: “Asansör ne zaman?” Annen gülüyor. Selma Hanım kalem uzatıyor. “Siz de yazın.”', 'anne_selma'],
      [N, 'Annen bir şey yazıp kavanoza atıyor. Göstermiyor, Selma Hanım da sormuyor. Kavanoz kâğıtları herkesindir.', 'anne_selma'],
      [N, 'Ofis yarım saat annenin dolmasıyla doluyor. Defne üç tane yiyor, Selma Hanım bir, sonra bir daha. Brif pirinci annenin parmağından yiyor. Sekiz yıllık ilke ikinci kez çiğnendi.'],
      [N, 'Annen Tolga’nın masasının önünden geçiyor. Tabak tertemiz. “Afiyet olsun.” Tolga: “Elinize sağlık. Annemin dolmasına benziyor. Rahmetli.” Annen elini bir an omzuna koyuyor.'],
      [N, 'Annen çıkarken saksıya bir daha bakıyor. “Sulanmış” diyor. Annenin dilinde en büyük iltifat.', 'g9_teftis_gecti'],
      [N, 'Annen çıkarken Demlik’in camına bakıp iç çekiyor. Cam bezi çantada, ama bu sefer sabrediyor.', 'g9_teftis_kaldi'],
      [N, 'Annen kapıda dönüyor. “İyi insanlar bunlar. Ama biri üzgün. Hangisi bilmiyorum. Biri çok üzgün.” Seksen altı basamağı söylenerek iniyor.']],
      next: 'h5' },

    h5: { set: 'ofis', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Perşembe gecesi saat on. Ofiste tek bir lamba yanık: Tolga’nın masasındaki. Herkes gitti; sen çantanı unuttun, ya da unutmuş gibi yaptın.'],
      [N, 'Tolga masasında, ekran kapalı, elinde kalem. Kıvırcık saçlı bir kız, eskiz defteri, arkada katedral çiziyor. Üçüncü deneme, ikisi buruşuk yerde.'],
      [N, 'Kupası yanında, boş, kulpu dışarı dönük; yapıştırıcının çizgisi lambanın ışığında. Tolga seni görüyor ve bu sefer gülümsemiyor.'],
      ['tolga', 'Çırak. Gel otur. Çantanı unutmadın, biliyorum. Ben de on dört yıl önce çantamı unutmuştum bir gece. Selma’nın masasında. Bir şey söylemek için.'],
      [N, 'Ofis gece başka: taş duvarlar karanlık, camlar Haliç ışığıyla dolu, kavanoz karanlıkta ay gibi parlıyor. Brif Kaan’ın hırkasında uyuyor.'],
      [N, 'Oturuyorsun. Tolga kalemi bırakıp ellerine bakıyor; boğumlu, mürekkepli, simit susamlı eller.'],
      [N, 'Yerdeki buruşuk kâğıtlardan birinde aynı kız, ama arkasında Galata Köprüsü. Tolga kızını İstanbul’a çizmiş, sonra buruşturmuş.'],
      ['tolga', 'Elif cuma açıyor sergisini. Yarın. Gidemiyorum. Ama Cem gidiyor. Cem bir bilet aldı bana, iki hafta önce. Bir şartla. Sen biliyorsun şartı. Herkes biliyor artık. Nurten’in kâğıdından sonra herkes biliyor.'],
      [N, 'Tolga kupayı ikinci kez kulpundan alıyor. Kulp dayanıyor. “Bunu Elif aldı. Yeğenim değil, kızım. On yaşındaydı. Kırılınca birlikte yapıştırdık. Herkese yeğenim derim. Kızımı korumak için belki.”'],
      [N, 'Tolga’nın sesi bu gece bir abi sesi değil; kırk iki yaşında bir adamın yorgun, çatlak, eski sesi.'],
      [N, 'Tolga Haliç’e bakıyor. “Buraya ilk geldiğimde bodrumdaydık. Kavanoz turşu kavanozuydu. Ben yirmi sekiz yaşındaydım. Senin gibi.”'],
      ['tolga', 'On yıl önce bir kâğıt aldım kavanozdan. Bir bardak yeter. Kimsenin değil sandım. Ödül aldım. Cem çağırdı. Orada bir yıl tutunamadım. Hızlı olamadım. Bir şey daha götürdüm buradan. Selma’nın bir fikrini. Cem bildi. On yıldır biliyor. On yıldır bir telefon uzağımda.'],
      ['tolga', 'Bir şey daha. Kavanoza Kaan’ın o fotoğrafını ben attım. Mavi dosyayı da Defne’nin çekmecesine ben koydum. Gözler başkasına dönsün diye. En ayıbı bu ikisi.'],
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
      [N, 'Telefonu çıkarıyorsun: Yalnıkat, yazıcı kaydı, turnike, kupa, kanarya. Tek tek gösteriyorsun. Tolga hiçbir şey demiyor. Sonuncusunda gözlerini kapatıyor.', 'abi_yuzles'],
      ['tolga', 'Kupa. Kupamı fotoğrafa sokmuşum. Elif’in aldığı kupayı. Kırk iki yaşında bir aptal. Peki. Pazartesi. Biliyorum ne olacağını.', 'abi_yuzles'],
      [N, 'Tolga uzun süre susuyor, sonra ıslak gözlerle bakıyor. “Kendim mi? Feride’nin, Cem’in, Selma’nın önünde?” Susuyor. “Bilmiyorum çırak. Ama sordun. Kimse sormadı.”', 'abi_firsat'],
      [N, 'Tolga çizdiği kâğıdı katlayıp kupanın içine koyuyor. “Düşüneceğim. Pazartesiye kadar.” Çok alçak: “Elif’e söyleme. Bunu ben söyleyeceğim. Bir gün.”', 'abi_firsat'],
      [N, 'Çantanı alıyorsun. “İyi geceler abi.” Arkandan: “Çırak. Sen iyi bir çıraksın. Benden iyi.” Seksen altı basamağı iniyorsun. Saymıyorsun.', 'abi_sus'],
      [N, 'Merdivende her katta ışığı yakıp geçince kapatıyorsun, Kaan gibi. Dövmecinin kapısında not: “Kapalıyız. Mavi saçlı kız Milano’da.” Bu hafta herkes Milano’da, bir tek sen Karaköy’desin.'],
      [N, 'Hanın kapısında durup yukarı bakıyorsun. Dördüncü katın penceresinde bir lamba ve masaya eğilmiş bir gölge var. Çiziyor mu, ağlıyor mu?']],
      next: 'h6' },

    h6: { set: 'ofis', on: ['defne', 'selma'], lines: [
      [N, 'Cuma öğleden sonra Selma Hanım’ın telefonu çalıyor: Feride Hanım. Hoparlörde. Demlik’te sen, Defne ve Nurten Abla. Tolga yok, kızının sergisi için izin almış.'],
      [N, 'Hoparlörden Feride Hanım: “Parlak sundu. Bu sabah. Levent’te. Cem Bey’in kendisi. Çok parlaktı. Kapanış karesi... güzeldi. Bir telefon, bir ekran. Beşinci dakika senin. Ama bir şey oldu.”', '!tuzak_yok'],
      [N, 'Hoparlörden Feride Hanım: “Parlak sundu. Bu sabah. Levent’te. Cem Bey’in kendisi. Çok parlaktı. Kapanış karesi... sizinkine çok benziyordu. Bir şey oldu.”', 'tuzak_yok'],
      [N, 'Hoparlörden Feride Hanım: “Cem Bey kapanışı anlatırken bir isim söyledi. “Bunu ekibimize katılacak eski bir dostumuz hazırladı.” Kim olduğunu sordum. Söylemedi. Pazartesi iki ajansı aynı odaya çağırıyorum. Sizin Demlik’inize. Saat on bir. Cem Bey de gelecek. Kim kimden ne aldı, görmek istiyorum.”'],
      [N, 'Feride Hanım’ın sesinde bir şey var; yorgunluk mu, öfke mi, merak mı? Altmış yıllık bir markanın sesi; bir dedenin pencereyi açtığı sabahların sesi.'],
      [N, 'Telefon kapanıyor ve Demlik susuyor. Defne sana bakıyor, Selma Hanım gözlüğünü burnuna indiriyor.'],
      [N, 'Kanarya öttü ve Feride Hanım’ın gördüğü C, sizin gerçek kapanışınız değil. Gerçek kapanış hâlâ sizde; USB’de, Defne’nin şifresinde.', '!tuzak_yok'],
      [N, 'Tuzak kurmamıştınız ve gerçek kapanışınız artık Parlak’ın. Pazartesiye üç gün var ve elinizde bir kapanış yok.', 'tuzak_yok'],
      ['defne', 'Kapanışı yeniden düşünmeliyiz. Parlak’ın ne gösterdiğinden bağımsız. Feride Hanım’ın en son göreceği şey. Bizim olan bir şey; kimsenin çalamayacağı.'],
      [N, 'Feride Hanım’ın on iki bardağını Kadıköy dönüşü tek tek saymıştın. On iki. Hepsi geri döndü. Biri hâlâ sende, hediye.', 'g6_bardak_tam'],
      [N, 'Masada Defne’nin dört taslağı: kum saati, tavla, ters telefon, tilki. Bir de cebinden çıkan sararmış bir kâğıt: babanın karikatürü, çantasından kuşlar uçan bisikletli postacı.'],
      [N, 'Babanın çizimi; ilk maaşının gecesi sana verdiği. “Kuşları sal. Benimkiler çantada kaldı.”'],
      [N, 'Kadıköy’de seçtiğiniz yüz Kemal Amca’ydı: “Ömrüm beklemekle geçti.” Kapanış için bir yüz hazır.', 'roportaj_tavla'],
      [N, 'Kadıköy’de seçtiğiniz yüz kaykaylı kız Ece’ydi; telefonunu çevirip annesini aramıştı. Kapanış için bir an hazır.', 'roportaj_kaykay'],
      [N, 'Kadıköy’de seçtiğiniz yüz barışan çiftti; beşinci dakikada el ele. Kapanış için bir dokunuş hazır.', 'roportaj_cift'],
      [N, 'Defne taslakları yan yana diziyor, babanın karikatürünü de araya koyuyor. Renkli çıktıların yanında kırk yıllık sarı bir kâğıt. Ama gözler ona gidiyor.'],
      [N, 'Nurten Abla kapının eşiğinde dinliyor, elinde boş kupa. Sabahtan beri çay içmedi.'],
      ['selma', 'Kapanış sizin. Ben karışmam. Feride bir fikir değil, bir his satın alacak. Hangi his?']],
      ipucu: 'Kapanış, Feride Hanım’ın odadan çıkarken aklında kalacak tek şey. Kimsenin çalamayacağı bir şey; ancak senin hayatından gelebilir.',
      choices: [
        { t: 'Babanın karikatürü. Bir çay bardağından kuşlar uçuyor. “Bekleyen kuşlarını salar.”', to: 'h6b', set: 'kapanis_kus', guven: { anne: +1, defne: +1 } },
        { t: 'Kum saati, ama ters: son kum tanesi yukarı çıkıyor. “Beklediğin zaman senindir.”', to: 'h6b', set: 'kapanis_kum', guven: { kaan: +1 } },
        { t: 'Boş bir ince belli bardak, masada. Biri dolduracak. “Bir bardak yeter.” Nurten Abla’ya geri ver.', to: 'h6b', set: 'kapanis_bardak', guven: { defne: +1 } }] },

    h6b: { set: 'ofis', on: ['defne', 'selma', 'nurten'], lines: [
      [N, 'Defne karikatüre bakıp laptopta tavşan kanı bir çay bardağı çiziyor. Bardaktan kuşlar çıkıyor: bir, on, yüz. Ekranın kenarına uçuyorlar.', 'kapanis_kus'],
      [N, 'Selma Hanım gözlüğünü çıkarıyor, gözleri parlıyor. “Kimin çizimi bu?” “Babamın.” Selma Hanım sadece başını sallıyor.', 'kapanis_kus'],
      [N, 'Defne ters bir kum saati çiziyor, son kum tanesi yukarı süzülüyor: “Beklediğin zaman senindir.” Selma Hanım gülüyor. “Kaan’ın kum saati. Ama ters. Sevecek.”', 'kapanis_kum'],
      [N, 'Defne tek başına duran boş bir bardak çizip altına yazıyor: “Bir bardak yeter.” Kapıdaki Nurten Abla elini ağzına götürüyor.', 'kapanis_bardak'],
      ['nurten', 'Benim cümlem. On yıl sonra. Benim adımla mı?', 'kapanis_bardak'],
      ['selma', 'Senin adınla Nurten. Bu sefer kavanozdan değil, kapıdan girecek.', 'kapanis_bardak'],
      [N, 'Ekranda kapanış karesi. Feride Hanım’ın göreceği son şey. Hepiniz susuyorsunuz.'],
      [N, 'Defne otuz sekiz sayfayı dağıtıp masaya seriyor. “Sırası” diyor. “Sırası da kapanış kadar önemli.”']],
      next: 'g9sira' },

    h6s: { set: 'ofis', on: ['defne', 'selma', 'nurten'], lines: [
      [N, 'Dört adım, dört bölüm. Selma Hanım kapıdan bakıp bir kere başını sallıyor. Bir kere yeter.', 'g9_akis_tam'],
      [N, 'Sayfalar hâlâ biraz karışık. Defne “Hafta sonu düzeltirim” diyor. Termosu bu sefer açmıyor.', 'g9_akis_karisik'],
      [N, 'Dosya kaydediliyor: Final_Gercek_v10, şifresi ikinizde. Defne termosunu açıyor: tarçın, nane, karanfil. Kutlama karışımı.'],
      ['defne', 'Pazartesi. Saat on bir. İki ajans, bir oda. Bir abi, bir Cem, bir Feride. Ve bir kapanış. Hazır mıyız? Değiliz. Ama kimse hazır olmaz.']],
      next: 'h6c' },

    // Mini oyun (sıra): Selma Hanım'ın usulüyle sunumun dört adımı.
    g9sira: { set: 'ofis', on: ['defne'], lines: [
      ['defne', 'Selma Hanım’ın usulü var. Önce ne, sonra ne. Ben hep karıştırırım.'],
      [N, 'Dört bölüm masada: bir soru, Kadıköy’ün yüzleri, iki kelime, kapanış karesi.']],
      ipucu: 'Selma Hanım’ın usulü: önce soru sorulur, sonra kanıt gösterilir, sonra fikir söylenir, en son his bırakılır.',
      oyun: { tur: 'sira', soru: 'Sunumun dört adımını sırala.', hata: 2,
        kartlar: ['Soru: En son ne zaman beş dakika bekledin?', 'Kanıt: Kadıköy’den yüzler, beşinci dakika', 'Fikir: iki kelime', 'His: kapanış karesi'],
        sonucMetni: { dogru: 'Soru, kanıt, fikir, his. Defne sayfaları bu sırayla zımbalıyor.', yanlis: 'Kapanış başa gelirse Feride Hanım sonunu baştan görür. Defne sayfaları yeniden dağıtıyor.' } },
      choices: [
        { t: 'Sunumun adımları sıralı.', to: 'g9sira_iyi', sonuc: 'dogru', set: 'g9_akis_tam', adim: 'i9_dip.akis' },
        { t: 'Adımlar karıştı.', to: 'g9sira_kotu', set: 'g9_akis_karisik' }] },

    g9sira_iyi: { set: 'ofis', on: ['defne'], lines: [
      ['defne', 'Sen bunu nereden biliyorsun?'],
      [N, 'Selma Hanım’ın kavanoz okumalarını iki aydır izliyorsun. O da hep önce soruyor.']],
      next: 'h6s' },

    g9sira_kotu: { set: 'ofis', on: ['defne'], lines: [
      ['defne', 'Tamam. Ben de karıştırdım. İkimiz karıştırdıysak Feride de karıştırır belki.'],
      [N, 'Defne gülmeye çalışıyor. Zımba elinde, bir türlü basmıyor.']],
      next: 'h6s' },

    h6c: { set: 'kafe', mood: 'gece', on: ['cem'], lines: [
      [N, 'Cuma gecesi, Köşe Kahve kapanıyor. Barmen kız sandalyeleri masalara diziyor. Arda bu akşam yok. Son kahveni bitiriyorsun.'],
      [N, 'Kapının çanı çalıyor. Uzun boylu, gümüş saçlı, gri takımlı biri giriyor. Ayakkabıları bu kafeye fazla parlak. Rakip ajansın patronu Cem Parlak.'],
      [N, 'Adam doğrudan masana gelip izin istemeden sandalyeyi çekiyor ve oturuyor. Elini uzatıyor; avucu kuru, sıkışı uzun.'],
      ['cem', 'Cem. Cem Parlak. Tanışmadık ama tanışıyoruz. Senin iki kelimeni çok iyi biliyorum. Demini bekle. Güzel. Gerçekten güzel. Benim ekibim olsa daha güzel yapardı ama, neyse.'],
      [N, 'Cem gülümsüyor. Dişler bembeyaz, gözler gülmüyor. Kahve istemiyor. Masadaki tilkili bardağa bakıyor.'],
      ['cem', 'Tolga bu akşam Milano’da. Benim biletimle. Kızını görüyor. İyi bir adam Tolga. Biraz zayıf. Herkes biraz zayıf. Pazartesi o odada bir şey olacak, biliyorum. Ben de orada olacağım. Bir teklifim var sana.'],
      [N, 'Cem Parlak ağır, gümüş yaldızlı bir kartvizit çıkarıp bardağın yanına koyuyor; kartvizit bile kibirli.'],
      ['cem', 'Pazartesi sus. Tolga’yı bana bırak. Feride Hanım’a fikrin kimden kimden gittiğini anlatma; iki ajans aynı şeyi düşünmüş, olur böyle şeyler. Karşılığında: Parlak’ta bir masa. Kadro. Deneme süresi yok. Tolga’nın sana teklif ettiğinin iki katı. Tolga’nın masasının yanında değil; benim odamın önünde.'],
      [N, 'Cem Parlak arkasına yaslanıp bekliyor. Kafenin ışıkları birer birer sönüyor; barmen kız tezgâhın arkasında, telefonu elinde, size bakıyor.'],
      [N, 'Kaan bu adamın teklifini reddetmişti: bir kalem, bir kargo, “Teklif açık. C.” Şimdi aynı C senin masanda.', 'kalem_inan'],
      [N, 'Tolga’nın teklifiyle ilgileniyormuş gibi yapmıştın ve Cem bunu biliyor; yüzündeki gülümseme Tolga’nın ona anlattığını söylüyor.', 'tolga_oyun'],
      [N, 'Telefonun cebinde. Bir tuşa bassan kaydetmeye başlar. Cem bunu bilir mi?']],
      sure: 10,
      ipucu: 'Bir teklif bazen bir tehdittir, bir tehdit bazen bir itiraf. Cem’e nasıl cevap verdiğin, pazartesi o odada onun nasıl duracağını belirleyecek.',
      choices: [
        { t: 'Kartviziti ona geri it. “Susmayacağım.”', to: 'h6d', set: 'cem_ret', guven: { kaan: +1 }, adim: 'i9_yan.cem' },
        { t: 'Telefonu cebinde kayda al. “Tolga’nın ne kadar aldığını söyleyin önce.”', to: 'h6d', set: 'cem_kayit', guven: { defne: +1 }, adim: 'i9_yan.cem' },
        { t: 'Bir şey deme. Kalk, bardağını al, çık.', to: 'h6d', set: 'cem_git', varsayilan: true, adim: 'i9_yan.cem' }] },

    h6d: { set: 'kafe', mood: 'gece', on: ['cem'], lines: [
      [N, 'Kartviziti parmağınla ona doğru itiyorsun. Cem Parlak’ın gülümsemesi bir milim daralıyor. “Gençlik. Güzel bir şey. Kısa sürer.” Kartı cebine koyuyor.', 'cem_ret'],
      [N, 'Cem gülüyor. “Ne kadar mı? Bir okul taksiti. Bir bilet. On yıllık bir sessizlik. Tolga ucuzdur.” Sonra gözü cebine kayıyor. “Kaydediyorsun.” Kalkıyor. Ama söylenen söylendi.', 'cem_kayit'],
      [N, 'Bardağını alıp kapıya yürüyorsun. Arkandan: “Pazartesi görüşürüz.” Çan çalıyor, gece yüzüne çarpıyor.', 'cem_git'],
      [N, 'Masada geri itilmiş bir sandalye. Havada pahalı bir parfüm ve başka bir şey. Korku mu, kibir mi?'],
      [N, 'Cem Parlak gidiyor. Siyah araba dar sokakta zor dönüp bir simit tablasına sürtünüyor, simitçi arkasından bağırıyor. Karaköy’de para her şeyi alır, simitçinin affı hariç.'],
      [N, 'Telefon titriyor. Defne: “Bir şey mi oldu? Kafenin önünde Parlak plakalı siyah araba gördüm.” Defne her şeyi görür. “Cem. Pazartesi anlatırım.” Defne: “Ortak.”'],
      [N, 'Barmen kız soruyor: “Kimdi o?” “Bir müşteri.” Kız gülüyor. “Bu kafeye öyle müşteri gelmez. Tilkili bardağı ister misin? Arda senin için bıraktı.”']],
      next: 'h7' },

    h7: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Pazar akşamı, Kurtuluş. Mutfak masasında iki kâğıt yan yana: tapu mülakatı, pazartesi saat on. Ve senin notun: “Kavanoz. Pazartesi. Saat on bir.” Annen ikisini yan yana koymuş.'],
      [N, 'Baban defterine eğilmiş bir şey çiziyor, annen ocağın başında bir tencere dolma pişiriyor. Pencere açık ve akşam ıhlamur kokuyor.'],
      [N, 'Babanın zarfını pazartesi kırlangıçlı pulla sen postalamıştın. Cevap yok. Baban her akşam posta kutusuna bakıyor. Kırk yıllık postacı şimdi kendi mektubunu bekliyor.', 'baba_gonder'],
      [N, 'Birlikte çizdiğiniz sayfa dergiye gitti, zarfa annen koymuştu. Cevap yok. Annen her akşam posta kutusunun önünde yavaşlıyor.', 'baba_birlikte'],
      [N, 'Zarfın gecesinden beri annenle baban birbirine başka türlü bakıyor; bu akşam da. Annen babanın çizimine eğilip bir şey söylüyor ve baban gülüyor.', 'mektup_affet'],
      ['anne', 'Yarın. Saat on ve saat on bir. Ben bir şey demiyorum. Bu sefer gerçekten demiyorum. Kapıyı sen seçeceksin. Ama bu akşam... bu akşam nerede olacaksın?'],
      [N, 'Baban defterini çeviriyor: Rıhtım Han, dört kat, en üstte bir kavanoz ve bir kedi. “Hiç görmedim. Annen anlattı. Ben çizdim.”'],
      [N, 'Masada üç mesaj bekliyor. Kaan: “Yarın erken gel. Selma izin verdi, final günü izin tanımaz dedi. Bu akşam bir çay? İskele?”'],
      [N, 'Arda: “Dükkânın tabelasını astım. Gel bak. Ya da gelme. Ama bu akşam iskelede bir simitçi var, eski simitler satıyor, susamı bol. Bilirsin.”'],
      [N, 'Defne: “Son prova. İskele. Sekizde. Termos bende. Sunumu bir kez daha, yüksek sesle, martılara.”'],
      [N, 'Annenin bileğinde ince bilezik var; tencereyi karıştırırken küçük yaprak ışıkta parlıyor. İlk maaşının bileziği; annen onu bir gün bile çıkarmadı.', 'maas_anne'],
      [N, 'Annen tencereyi kırk yılın elleriyle karıştırıyor. Bir şey beklemiyor gibi. Ya da bekliyor, göstermiyor.', '!maas_anne'],
      [N, 'Pencerenin dışında komşu çocukları top oynuyor. Top bir kez balkona çarpıyor, annen dönüp bakmıyor bile; bu sokakta kırk yıldır top oynanıyor.'],
      [N, 'Bu hafta bir kavanozun dibine indin ve eli boş çıkmadın. Pazartesi için çantan hazır.', 'i9_dip'],
      [N, 'Annen sana bakıyor, baban kalemini bırakıyor, tencere fokurduyor. Son akşam.']],
      ipucu: 'Büyük bir günün öncesindeki akşam, kiminle geçerse o kişinin sesi ertesi sabah kulağında olur.',
      choices: [
        { t: 'Evde kal. Annenin dolması, babanın çizimi.', to: 'h7b', set: 'pazar_aile', guven: { anne: +2 } },
        { t: 'İskeleye, Kaan’a.', to: 'h7b', set: 'pazar_kaan', guven: { kaan: +1 } },
        { t: 'İskeleye, Arda’nın simitçisine.', to: 'h7b', set: 'pazar_arda', guven: { arda: +1 } },
        { t: 'İskeleye, Defne’nin son provasına.', to: 'h7b', set: 'pazar_defne', guven: { defne: +1 } }] },

    h7b: { tel: { ad: 'Tolga', tur: 'dm' }, set: 'iskele', mood: 'gece', on: ['kaan?pazar_kaan', 'arda?pazar_arda', 'defne?pazar_defne'], lines: [
      [N, 'Evde kalıyorsun. Annen tabağına altı dolma koyuyor, bu sefer not yok. Baban defterinden bir sayfa koparıyor: ağzından kuşlar çıkan bir çay bardağı. “Yarın için.” Sonra balkona çıkıyorsunuz.', 'pazar_aile'],
      [N, 'Karaköy iskelesinde Kaan iki kâğıt bardak çayla bekliyor. Bardağa siyah kalemle yazmış: “Yarın.” Konuşmuyorsunuz. Vapurlar gelip gidiyor, omzu omzunda.', 'pazar_kaan'],
      ['kaan', 'Yarın ne olursa olsun, salı günü bir çekmeceyi boşaltacağım. Mezarlığı. Hepsini sahiplerine geri vereceğim. Seninkini sana. Arkasında yazanı okursun.', 'pazar_kaan'],
      [N, 'Arda iki simit alıp birini uzatıyor. Ellerinde hâlâ turuncu boya. “Tabela asıldı. Köşe Stüdyo. Işığı yanıyor.” Hanın altında küçük, turuncu bir ışığı gösteriyor.', 'pazar_arda'],
      [N, 'Defne termosuyla iskelenin ucunda. Sunumu martılara ve bir balıkçıya anlatıyorsunuz. Balıkçı “Güzel” deyip oltasını çekiyor. Defne gülüyor. “İlk müşterimiz. Beş dakika bekledi.”', 'pazar_defne'],
      [N, 'Odandaki masada Feride Hanım’ın bardağı, babanın karikatürü, Defne’nin turuncu notları, Arda’nın tilkili peçetesi ve telefonda ilk günün kâğıdı: “Bana satamadın. K.” İki ayın masası.'],
      [N, 'Gece yarısı, yatağındasın ve telefonun ekranında son bir mesaj beliriyor. Bilinmeyen bir numaradan değil; ofis rehberinde kayıtlı: “Tolga, metin.”'],
      [N, 'Mesajı açmadan önce bir an bekliyorsun, ekranın ışığı avucunda. Bir abinin adı. Bir abinin son mesajı mı?'],
      [N, 'Mesaj uzun. Tolga’nın mesajları hep kısaydı. Bir fotoğrafla başlıyor: Milano’da beyaz bir galeri, elinde kadehle kıvırcık saçlı bir kız, kenarda Tolga’nın yamalı ceketinin omzu.'],
      [N, '“Gittim çırak. Cem’in biletiyle. Elif’i gördüm. Yarın sabah ilk uçakla dönüyorum. Saat on birde Demlik’te olacağım. Cem de orada olacak. Ne söyleyeceğimi bilmiyorum. Ama bir şey söyleyeceğim. Sen de söyle. Kim önce söylerse. T.”'],
      [N, 'Altında bir çizim daha: Galata Köprüsü, kıvırcık saçlı bir kız ve yanında elinde simitle kocaman bir adam. Altında: “Bir gün.”'],
      [N, 'Ekranın ışığı tavanda. Saat on ve saat on bir; iki kapı, bir abi, bir kanarya, bir bardak. Ve sabaha yedi saat var.']],
      son: true,
      gelecek: 'Sezon finali: Kim Önce Söylerse. Saat onda bir kapı, saat on birde bir oda. İki ajans, bir müşteri, bir abi ve senin ilk iki kelimen. Kim önce söylerse.' }
  }
};
