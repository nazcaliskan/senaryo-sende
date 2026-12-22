import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 8: "Elektrik Kesildi"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: sokak (Feriköy, kapı kapı), kafe (dükkân), sokak (gece festivali, karanlık), kafe (sabah).
// KARAKTERLER: sevgul, tuncay, emre, melis, kerem, ozan, cansu, riza.
// Okunan önceki bayraklar: ozan_af / ozan_polis / ozan_koz, cansu_dinle / cansu_red / cansu_karsi, kavanoz_ortak / kavanoz_borc / kavanoz_red,
//   plan_hisse / plan_kredi / plan_cansu, koridor_melis / koridor_kerem, festival_*, kerem_gec, delil_fare, delil_anahtar.
// Okunan (7. bölümden): panodaki yabancı (bayrak yok, sahne) Ozan’ın sözünde geri döner.
// Akış: sokak (kapı kapı) → apartman (Şükrü Hoca) → sokak/gece (Ozan) → kafe (hazırlık) → sokak (avlu, kilit, jeneratör denemesi)
//   → sokak/gece (festival, karanlık) → ev/gece (annenin kasası) → kafe/safak (vana) → kafe (Cansu).
// Bu bölümün bayrakları:
//   kapi_rezidans / kapi_emekli / kapi_esnaf       ilk kimin kapısını çaldın
//   ozan_dinle / ozan_kov                          Ozan'ın uyarısı
//   karanlik_jenerator / karanlik_mum / karanlik_kerem   elektrik kesilince
//   vana_foto / vana_cagir                         sabah kapalı gaz vanası (ikisi de delil vana)
//   cansu_guven / cansu_guvenme                    Cansu'nun itirafı

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'sokak', bolum: 'Bölüm 8 · Elektrik Kesildi', on: ['sevgul', 'emre'], lines: [
      [N, 'Yirmi dokuz gün. On milyon beş yüz bin. Sayaç iki milyon dört yüz bin. Melis’in tablosunda yeni bir satır: “Günlük hedef: iki yüz yetmiş dokuz bin.” Kırmızı.'],
      [N, 'Sevgül Teyze bir liste yapmış. Feriköy’ün bütün kapıları. Sokak sokak, apartman apartman. Kırk yıllık mahalle radyosu, şimdi bir bağış haritası. Her kapının yanında bir not: “Zengin.” “Cimri.” “Rıza’ya borcu var, seksen yedi.”'],
      ['sevgul', 'Kapı kapı gideceğiz. Ben, sen, Emre. Herkes bir hisse alacak. Almayanın kapısına bir daha gitmeyeceğim, kırk yıl. Bunu da söyleyeceğim kapıda.'],
      [N, 'Üç yol var. Sokağın sonundaki yeni rezidanslar. Genç çalışanlar, yüksek maaşlar, Emre’nin videolarını izleyenler. Bir hisse onlara bir akşam yemeği. Ya da emekliler. Kırk yıldır Rıza’nın tostunu yiyenler. Bir hisse onlara bir ayın kirası. Ya da esnaf. Berber, eczacı, fırıncı, manav. Bir hisse onlara bir yatırım.'],
      [N, 'Emre’nin yayını açık. Yirmi bin kişi kapı kapı bağış toplama yayınını izleyecek. Sevgül Teyze rujunu sürüyor.', '!emre_yok']],
      ipucu: 'Bir mahalleden para toplamak, bir mahalleyi tanımaktır. İlk çaldığın kapı, bu hikâyenin kimin hikâyesi olduğunu söyleyecek.',
      choices: [
        { t: 'Rezidanslar. Hızlı para, büyük hisseler.', to: 'h0b', set: 'kapi_rezidans', guven: { kasa: +1 } },
        { t: 'Emekliler. Kırk yıllık müşteriler. Önce onların izni.', to: 'h0b', set: 'kapi_emekli', guven: { mahalle: +1, riza: +1 } },
        { t: 'Esnaf. Berber, eczacı, fırıncı. Bir dükkân bir dükkâna yardım eder.', to: 'h0b', set: 'kapi_esnaf', guven: { mahalle: +1 } }] },

    h0b: { set: 'sokak', on: ['sevgul', 'emre'], lines: [
      [N, 'Rezidans. Lobide kapıcı değil, “concierge.” Asansörde müzik. Yirminci kat. Kapıyı genç bir kadın açıyor, yoga kıyafetiyle. Emre’nin videosunu görmüş. “Avokado ne lan!” diye bağırıyor, kahkahayla. Beş hisse alıyor. Telefonundan. Beş saniyede.', 'kapi_rezidans'],
      [N, 'Bütün öğleden sonra rezidanslar. Hızlı. Kolay. Kapılar açılıyor, telefonlar çıkıyor, hisseler alınıyor. Ama kimse içeri buyur etmiyor. Kimse çay ikram etmiyor. Sevgül Teyze lobide oturup bekliyor. “Burası Feriköy değil” diyor. “Burası bir otel.”', 'kapi_rezidans'],
      [N, 'İlk kapı Hüsnü Amca. Rıza Dayı’nın ilk müşterisi, seksen dört. Seksen dokuz yaşında. Kapıyı açıyor, terlikleriyle. Sizi içeri alıyor. Çay. Lokum. Bir saat Rıza Dayı’nın gençliğini anlatıyor. Sonra çekmeceden bir zarf çıkarıyor. Emekli ikramiyesinin kalanı. Bin lira. Bir hisse.', 'kapi_emekli'],
      [N, 'Bütün gün emekliler. Her kapıda bir çay, bir hikâye, bir zarf. Bin lira. Beş yüz lira. Biri “bir hisse alamam ama yarım alırım” diyor. Biri bir çeyrek altın veriyor, düğününden kalma. Akşama kadar yirmi kapı. Yirmi bin lira. Yavaş. Ama her kapıda Rıza Dayı’nın kırk yılı.', 'kapi_emekli'],
      [N, 'Berber Fikret. Rıza Dayı’nın kırk yıllık berberi. Seni koltuğa oturtuyor, saçını kesiyor, konuşa konuşa. Sonra “Hisse mi?” diyor. “On hisse. Ama bir şartla. Dükkânın duvarına benim tıraş fotoğrafımı asacaksın. Rıza’nınkini kestiğim gün.”', 'kapi_esnaf'],
      [N, 'Eczacı beş hisse alıyor. Fırıncı Hasan bir yıllık ekmek veriyor, hisse yerine. Manav bir kasa domates ve iki hisse. Kuyumcu Kirkor bir şey söylemiyor, sadece bir zarf uzatıyor. İçinde yirmi hisse. “Rıza seksen yedide bana borç vermişti” diyor. “Hiç geri istemedi.”', 'kapi_esnaf'],
      [N, 'Akşam. Sayaç: üç milyon iki yüz bin. Melis’in tablosunda günlük hedefin yarısı. Hâlâ kırmızı.'],
      [N, 'Dükkânın önüne döndüğünde biri bekliyor. Kaldırımın kenarında, kapüşonlu, başı önde. Spor ayakkabıları beyaz, turuncu şeritli. Ama biraz kirlenmiş.']],
      next: 'h0c' },

    h0c: { set: 'apartman', on: ['sevgul', 'emre'], tepki: [{ satir: 4, secenekler: [{ t: 'Teyze, yavaş!', y: 1, ifade: 'kahkaha', cevap: 'Yavaş olursa açmaz!' }, { t: '(zile bas)', y: 0 }, { t: 'Gidelim artık.', y: -1, cevap: 'Daha beşinci kat var!' }] }], lines: [
      [N, 'Akşama doğru son bir apartman. Asansör yok. Beş kat. Sevgül Teyze her sahanlıkta bir mola veriyor, bir lokum yiyor.'],
      [N, 'Dördüncü kat. Kapıda bir isim: “Şükrü Kaya. Emekli öğretmen.” Kapının altına bir paspas, üstünde “Hoş geldiniz” değil, “Zile basmayın.”'],
      [N, 'Sevgül Teyze zile basıyor. Uzun uzun. Bir kere daha.'],
      [N, 'Kapı açılıyor. Pijamalı, gözlüklü, kaşları çatık bir adam. “Ne var?” diyor. “Festival gürültüsünden şikâyet edeceğim zaten. Belediyeye yazdım. İki kere.”'],
      ['sevgul', 'Şükrü! Elli sekizde Rıza sana tost veresiye vermedi mi? Üç ay! Maaşın yatmamıştı! Unuttun mu?'],
      [N, 'Şükrü Bey bir süre Sevgül Teyze’ye bakıyor. Kaşları yavaş yavaş iniyor. Gözlüğünü çıkarıyor.'],
      [N, '“Üç ay değil” diyor. “Dört ay. Ödemedim de. Rıza unuttu sanıyordum.” İçeri giriyor. Bir zarfla dönüyor. “Dört aylık tost” diyor. “Faiziyle. Bir hisse.”'],
      [N, 'Emre yayında. Yorumlar akıyor: “Şükrü Hoca bizim matematik öğretmenimdi!” “Hocam hâlâ kızgın mı?” Şükrü Bey ekrana bakıyor. “Hâlâ kızgınım” diyor. “Ödev yapmadınız.” Kapıyı kapatıyor.'],
      [N, 'Kapı bir daha açılıyor. Şükrü Bey başını uzatıyor. “Festivalde müziği kısın ama” diyor. “Saat on bire kadar.” Kapı kapanıyor. Paspas yerinde.']],
      next: 'h1' },
    h1: { set: 'sokak', mood: 'gece', on: ['ozan'], lines: [
      [N, 'Ozan. Kapüşonunu indiriyor. Saçları dağınık, jöle yok. Bir haftada beş yaş yaşlanmış. Dayısının evinden çıkarılmış ya da hâlâ orada ama dayısı onunla konuşmuyor.'],
      [N, 'Ozan bir hafta önce Rıza Dayı’nın kapısına çiçek bırakmıştı. Kartında “özür dilerim” yazıyordu.', 'ozan_af'],
      [N, 'Ozan hakkında bir dosya açıldı. Savcılıkta. Kerem’in tutanağı, fiş, video. Ozan sana kızgın olmalı.', 'ozan_polis'],
      [N, 'Ozan dayısının evinden çıkarıldı. Bir haftadır bir arkadaşının kanepesinde yatıyormuş. TostLab’deki işinden de uzaklaştırılmış, “soruşturma bitene kadar.”', 'ozan_koz'],
      ['ozan', 'Bir şey söyleyeceğim. Sonra gideceğim. Beni bir daha görmezsin.'],
      ['ozan', 'Yarın akşam festival yapacakmışsınız. Gece festivali. Emre’nin yayınında duyurdunuz. TostLab biliyor. Benim yerime biri daha var artık. Saha geliştirme. Yarın akşam elektriği kesecekler. Ana şalter avluda. Avlunun anahtarı...'],
      [N, 'Ozan cebinden bir anahtar çıkarıyor. Eski, demir. Arka avlu kapısının anahtarı. Dayısının yedek anahtarı.'],
      ['ozan', 'Bu bende kalmıştı. Dayıma vermedim. Utandım. Ama onlarda da bir kopyası var. Ben yaptırmıştım, ilk ay. Yarın akşam o kopyayla girecekler.'],
      ['ozan', 'Festivalde panonun fotoğrafını çeken bir çocuk gördün mü? Turuncu askılı. Benim yerime gelen o. İlk iş, ilk hafta. Ben de öyle başlamıştım.'],
      [N, 'Ozan anahtarı uzatıyor. Elinde titriyor. Bir sabotajcı, bir sabotajı ihbar ediyor. Neden? Prim mi kaybetti, vicdanı mı kıpırdadı, intikam mı? Bilmiyorsun.']],
      ipucu: 'Ozan bir anahtar ve bir uyarı getirdi. Ona inanıp inanmamak, yarın akşam festivalde karanlığa ne kadar hazır olacağını belirler.',
      choices: [
        { t: 'Anahtarı al. “Teşekkürler Ozan. Neden yapıyorsun bunu?”', to: 'h1b', set: 'ozan_dinle', guven: { mahalle: +1 } },
        { t: '“Sana inanmıyorum Ozan. Git.” Anahtarı alma.', to: 'h1b', set: 'ozan_kov' }] },

    h1b: { set: 'sokak', mood: 'gece', on: ['ozan', 'tuncay'], lines: [
      [N, 'Anahtarı alıyorsun. Soğuk, ağır. Ozan bir an duruyor. Sonra omuz silkiyor.', 'ozan_dinle'],
      ['ozan', 'Neden mi? Rıza Amca’yı hastanede gördüm. Çiçek bırakırken. Camdan. Bıyığı, makineler, kablolar. Sonra dayımla gençlik fotoğrafına baktım. Dayım ağlıyordu. Ben bir fareyle bunu yaptım. Bir fareyle. Neyse.', 'ozan_dinle'],
      [N, 'Ozan kapüşonunu çekiyor. Gidiyor. Sokağın köşesinde dönüp bakıyor. Bir an. Sonra kayboluyor.', 'ozan_dinle'],
      [N, 'Ozan elini indiriyor. Anahtarı cebine geri koyuyor. Bir şey söylemiyor. Başını sallıyor, yavaşça. “Haklısın” diyor. “Ben de inanmazdım.” Gidiyor. Ama anahtarı kaldırımın kenarına bırakıyor, sen görmeden. Sabah bulacaksın. Belki.', 'ozan_kov'],
      [N, 'Tuncay karşıdan geliyor. Ozan’ı görmüş. “Bu çocuk mu?” diyor. “Fare çocuğu mu?” Anlatıyorsun. Tuncay bıyığını sıvazlıyor.'],
      ['tuncay', 'Elektrik mi keseceklermiş? Benim bir jeneratörüm var. Doksan dokuzda aldım, deprem için. Hiç kullanmadım. Yağlarım, getiririm. Kesilirse kesilsin.'],
      [N, 'Kerem’e de yazıyorsun. Cevap çabuk: “Yarın akşam etkinlik izni benim adıma. Kesinti olursa ben de oradayım. Resmi olarak. Bir de sivil olarak.”', 'kerem_gec'],
      [N, 'Kerem’e de yazıyorsun. Cevap çabuk: “Yarın akşam etkinlik izni benim adıma. Kesinti olursa belediye adına tutanak tutarım. Oradayım.”', '!kerem_gec']],
      next: 'h1c' },

    h1c: { set: 'kafe', on: ['melis', 'emre'], lines: [
      [N, 'Ertesi sabah. Gece Tostu Festivali’ne on iki saat. Dükkânda bir operasyon merkezi. Melis laptopuyla tezgâhta. Emre telefonuyla kasada. Annen kapıda, bir liste. Albay sokakta, bir tebeşirle.'],
      ['melis', 'Elektrik. Geçen sefer elektrik kesildi. Bu sefer jeneratör kiraladım. Annenin parasıyla. Annen sordu, “ne kadar?” Söyledim. Annen bayıldı neredeyse. Sonra “kirala” dedi.'],
      [N, 'Jeneratör öğlen geliyor. Bir kamyonla. Sarı, kocaman, gürültülü. Kamyoncu “nereye?” diyor. Herkes bir yer gösteriyor. Sevgül Teyze taburesinin arkasını. Albay köşeyi. Tuncay kendi kaldırımını. Kamyoncu jeneratörü yolun ortasına bırakıyor. Kerem geliyor. Bakıyor. Bir şey demiyor. Makbuz koçanını cebine geri koyuyor.'],
      ['emre', 'Gece için bir şey daha düşündüm. Işıklar. Tuncay abinin dükkânından benim dükkâna, yani bizim dükkâna. Bir ip. Ampuller. Düğün gibi.'],
      [N, 'Emre ampulleri kendisi asıyor. Bir merdiven, bir ip, yüz ampul. Merdivenin üstünde, telefonu ağzında, yayında. Sevgül Teyze aşağıdan bağırıyor: “Düşeceksin! Telefonu bırak!” Emre telefonu bırakıyor. Telefon düşüyor. Albay havada yakalıyor. Askerî refleks.'],
      [N, 'Öğleden sonra Melis bir mola veriyor. Kaldırımın kenarında, bir çay. Yanına oturuyorsun. Melis bir şey söylüyor, sokağa bakarak.'],
      ['melis', 'Pazartesi plazaya gitmedim. İzin aldım. Hasta dedim. Hasta değilim. İlk defa altı yılda yalan söyledim. Müdürüm “geçmiş olsun” dedi. Ben de “sağ ol” dedim. Bir de... çok iyi hissettim.'],
      ['melis', 'Bir şey düşünüyorum. Söylemeyeceğim. Henüz. Bu festival bitsin. Sonra söyleyeceğim. Sana. Belki.'],
      [N, 'Melis çayını bitiriyor. Laptopuna dönüyor. Ama bir an elini senin omzuna koyuyor, kalkarken. Bir saniye. Sonra gidiyor. Omzunda bir sıcaklık kalıyor. Emre merdivenden bakıyor. Bir şey görmüş. Bir şey demiyor. Ama ampulleri asmaya devam ederken gülümsüyor.']],
      next: 'h1d' },

    h1d: { set: 'sokak', on: ['tuncay', 'kerem'], tepki: [{ satir: 1, secenekler: [{ t: 'Çek abi, çek!', y: 1, ifade: 'kahkaha', cevap: 'Doksan dokuz malı bu!' }, { t: '(kulaklarını kapat)', y: 0 }, { t: 'Bu ses ne abi?', y: -1, cevap: 'Güç sesi bu, güç!' }] }], lines: [
      [N, 'Öğleden sonra dört. Arka avlu. İki dükkânın arasındaki dar bir avlu. Çamaşır ipleri, bir bisiklet, bir de duvarda gri bir kutu. Ana şalter.'],
      ['tuncay', 'Bakın, doksan dokuzdan beri bekliyor. Bir kere bile çalıştırmadım. Bugün deneyeceğim. Üç deyince.'],
      [N, 'Tuncay ipi çekiyor. Bir kere. İki kere. Üçüncüde jeneratör kükrüyor. Avludaki bütün kuşlar havalanıyor. Bir kedi duvardan düşüyor, ayakları üstüne.'],
      [N, 'Avlu kapısının kilidi eski. Tuncay yenisini getirmiş, hırdavatçıdan. Takmaya çalışıyor. Olmuyor. Kapı altmışlardan, kilit bu yıldan. “Usta lazım” diyor. “Usta pazartesi gelir.” Bugün cuma.', 'ozan_dinle'],
      [N, 'Avlu kapısının kilidi eski. Ozan’ın sözü aklının bir köşesinde. Tuncay’a söylüyorsun, yarım ağızla. Tuncay omuz silkiyor. “Kilit değiştirmek bedava değil” diyor. “Ama jeneratör bedava. Benim.”', 'ozan_kov'],
      [N, 'Kerem sivil kıyafetle avlunun kapısında. Elinde bir defter. Jeneratörün etiketine bakıyor, bir şey yazıyor. “Ruhsatı var mı?” diyor. Tuncay jeneratörü kapatıyor. Sessizlik.'],
      ['kerem', 'Şaka. Ruhsat istemez. Ama yarın akşam arada bir buraya bakarım. Sivil. Bir göz avluda.'],
      [N, 'Kerem kapının yanına bir tabure koyuyor. Sevgül Teyze’nin taburelerinden biri. Deniyor. Oturuyor. “Yarın burası benim karakolum” diyor. Kimse gülmüyor. Sonra herkes gülüyor. Tabure bir bacağından aksıyor.']],
      next: 'h2' },

    h2: { set: 'sokak', mood: 'gece', on: ['sevgul', 'tuncay', 'emre'], lines: [
      [N, 'Ertesi akşam. Gece Tostu Festivali. Sokak lambaların altında. Tuncay’ın hoparlöründen eski şarkılar. Masalar. Mumlar, süs olarak. Kaldırımlar dolu. Emre’nin yayınında otuz bin kişi. Sayaç üç buçuk milyon.'],
      [N, 'Melis bir tahta kurmuş, kara tahta, kaldırımın ortasına. Saat başı rakamı güncelliyor, tebeşirle. Her rakam değiştiğinde kalabalık alkışlıyor.'],
      [N, 'Rıza Dayı videoyla bağlanıyor. Hastaneden. Emre’nin telefonu bir masanın üstünde, ekranda Rıza Dayı, yatakta, bıyığı gür, yüzü solgun. “Feriköy!” diyor. “Bu dükkânı ben açtım, siz yaşattınız!” Kalabalık alkıştan yıkılıyor.', '!emre_yok'],
      [N, 'Rıza Dayı videoyla bağlanıyor. Hastaneden. Melis’in telefonu bir masanın üstünde, ekranda Rıza Dayı, yatakta. “Feriköy!” diyor. “Bu dükkânı ben açtım, siz yaşattınız!” Kalabalık alkıştan yıkılıyor.', 'emre_yok'],
      [N, 'Saat dokuz. Sayaç dört milyonu geçmek üzere. Tuncay tostları ızgarada çeviriyor. Sevgül Teyze megafonla hisse satıyor. Bir dede kalkıp dans ediyor. Ve tam o anda...'],
      [N, 'Işıklar sönüyor. Bütün sokak. Sokak lambaları, dükkânın ışıkları, Tuncay’ın tabelası, hoparlör. Müzik kesiliyor. Kalabalık bir an susuyor. Sonra bir uğultu. Bir çocuk ağlıyor. Biri telefonunun fenerini açıyor.'],
      [N, 'Sadece senin sokağın değil. Tuncay’ın tarafı da. İki dükkân, aynı avludan beslenen. Ana şalter avluda. Ozan söylemişti.', 'ozan_dinle'],
      [N, 'Sadece senin sokağın değil. Tuncay’ın tarafı da. İki dükkân, aynı avludan beslenen. Ozan söylemişti. Sen inanmamıştın.', 'ozan_kov'],
      [N, 'Kalabalık dağılmaya başlıyor. Karanlıkta, telefon ışıklarında. Sayaç Melis’in laptopunda, pil yüzde kırk. Emre’nin yayını hâlâ açık ama ekran kapkara.'],
      [N, 'Bir festival, bir karanlık, bir kalabalık dağılmak üzere. Bir dakikan var.']],
      ipucu: 'Karanlıkta bir kalabalık. Işığı nasıl geri getirdiğin, ya da getirmeden nasıl tuttuğun, bu gecenin sayacını belirleyecek.',
      choices: [
        { t: '“Tuncay abi! Jeneratör!”', to: 'h2b', set: 'karanlik_jenerator', guven: { mahalle: +1 } },
        { t: 'Masalardaki mumları yak. Tava al. “Rıza Dayı’nın annesi elektriksiz tost yapardı!”', to: 'h2b', set: 'karanlik_mum', guven: { mahalle: +2, riza: +1 } },
        { t: 'Avluya koş, Kerem’le. Şalteri kaldırmaya.', to: 'h2b', set: 'karanlik_kerem', guven: { kerem: +1 } }] },

    h2b: { set: 'sokak', mood: 'gece', on: ['tuncay', 'kerem', 'sevgul'], lines: [
      [N, 'Tuncay dükkânının arkasına koşuyor. Bir dakika. İki. Bir motor öksürüyor. Bir kere. İki kere. Sonra çalışıyor. Hoparlör cızırdıyor. Bir lamba yanıyor, sarı, titrek. Sonra bir tane daha. Tost makinesi ısınıyor.', 'karanlik_jenerator'],
      [N, 'Tuncay hoparlörden bağırıyor: “Doksan dokuzdan beri bekliyordu! Hiç çalışmadı! Bu gece çalıştı! Feriköy’ün jeneratörü!” Kalabalık geri dönüyor. Alkış. Sayaç kıpırdıyor.', 'karanlik_jenerator'],
      [N, 'Masalardaki mumları yakıyorsun. Biri, iki, on. Kalabalık anlıyor, telefonlarının fenerlerini kapatıp mumlara dönüyor. Sokak sarı bir ışıkla doluyor. Tava. Gaz ocağı. Tüplü, elektriksiz. Tava tost.', 'karanlik_mum'],
      [N, 'Sevgül Teyze megafonla anlatıyor: “Rıza’nın annesi elli yedide elektriksiz tost yapardı! Havanı üstüne koyardı!” Bir dede havan getiriyor evinden. Bir kadın bir tava daha. Sokağın ortasında on tava, on ocak, mum ışığında. Emre’nin yayını, karanlıkta mumlar, tavalar. Yüz bin kişi izliyor.', 'karanlik_mum'],
      [N, 'Kerem’le avluya koşuyorsunuz. Karanlık. Kerem’in feneri. Avlu kapısı açık. Kilit kırılmamış. Biri anahtarla girmiş. Şalter kutusu açık. Ana şalter aşağıda.', 'karanlik_kerem'],
      [N, 'Kerem şalteri kaldırıyor. Bir klik. Işıklar yanıyor. Sokaktan bir alkış kopuyor, sanki bir konser başladı. Ama Kerem şalter kutusuna feneri tutuyor. Kutunun içinde, şalterin hemen yanında, bir kâğıt sıkıştırılmış. Turuncu bir yapışkan not. Üstünde yazıyor: “Saat 21.00.”', 'karanlik_kerem'],
      ['kerem', 'Bir talimat. Biri birine saati yazmış. Bunu tutanağa geçiriyorum. Bu artık bir sabotaj değil. Bu bir suç.', 'karanlik_kerem'],
      [N, 'Festival devam ediyor. Gece yarısına kadar. Sayaç dört milyon, dört buçuk, beş. Melis tahtaya yazıyor, tebeşir kırılıyor, yenisini alıyor. Beş milyon iki yüz bin.'],
      [N, 'Gece yarısı. Kalabalık dağılıyor. Sen, Tuncay, Sevgül Teyze, Melis, Emre, Kerem. Kaldırımın kenarına oturuyorsunuz. Yorgun. Mutlu. Beş milyon iki yüz bin. Yarı yol.']],
      next: 'h2c' },

    h2c: { set: 'sokak', mood: 'gece', on: ['tuncay', 'riza'], lines: [
      [N, 'Gece yarısı. Festivalin sonu. Ampuller hâlâ yanıyor. Jeneratör homurdanıyor. Tuncay hoparlörünü açmış, eski bir şarkı. Herkes yorgun, kimse gitmiyor.'],
      [N, 'Ve bir taksi duruyor. Kapısı açılıyor. Bir baston. Bir terlik. Bir hastane önlüğünün üstüne bir yelek. Rıza Dayı. Hastaneden kaçmış. Gece yarısı.'],
      ['riza', 'Bana bakmayın öyle. Bir saat. Bir saatliğine geldim. Hemşire uyuyordu. Ben de uyuyormuş gibi yaptım. Sonra kalktım. Taksiciye “Feriköy” dedim. Taksici beni tanıdı. Para almadı.'],
      [N, 'Herkes donup kalıyor. Sonra Sevgül Teyze taburesinden kalkıyor, Rıza Dayı’ya koşuyor. Yetmiş iki yaşında. Koşuyor. “Deli misin sen?” diye bağırıyor. Rıza Dayı gülüyor. “Deli değilim” diyor. “Tostçuyum.”'],
      [N, 'Rıza Dayı taburesine oturuyor. Kendi taburesine. Ampullere bakıyor. Elli metrelik masaya. Kalabalığa. Tuncay’ın hoparlörüne. Gözleri doluyor.'],
      ['riza', 'Kırk yıl bu dükkânı açtım. Bir kere bile bu kadar insan görmedim. Bir kere bile bu kadar ışık. Ben yoğun bakımda yatarken siz burada... siz burada benim dükkânımı...'],
      [N, 'Rıza Dayı cümleyi bitiremiyor. Tuncay yanına geliyor. Bir tost uzatıyor. Kaşarlı. Kekikli. Rıza Dayı tosta bakıyor. Doktor “kaşar yok” dedi. Rıza Dayı tostu alıyor. Bir ısırık. Gözlerini kapatıyor.'],
      ['riza', 'Kekik. Tuncay’ın kekiği. Kırk yıl kekiksiz yaptım. Meğer kekik lazımmış.'],
      [N, 'Bir saat sonra bir ambulans geliyor. Hemşire içinde. Kızgın. Rıza Dayı’yı alıyorlar. Rıza Dayı itiraz etmiyor. Ambulansa binerken dönüyor, herkese el sallıyor. Bir kral gibi. Bir tostçu gibi. Ambulans gidiyor. Kalabalık alkışlıyor. Sevgül Teyze ağlıyor. Tuncay da.']],
      next: 'h2d' },

    h2d: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Gece iki. Annenin evi. Annen kasayı sayıyor. Festivalin kasası. Mutfak masasında. Bozukluklar, onluklar, yüzlükler, bir de sayaçtaki rakam, laptopta. Annen hesap makinesiyle. Bankacı titizliği.'],
      ['anne', 'Beş milyon iki yüz bin. Yarı yol. On beş günde. Kırk yıl bankada çalıştım, böyle bir kampanya görmedim. Mahalle bir bankadan daha çok güveniyor birbirine.'],
      [N, 'Annen hesap makinesini bırakıyor. Gözlüğünü çıkarıyor. Gözlerini ovuşturuyor. Sana bakıyor.'],
      ['anne', 'Biliyor musun, sen istifa ettiğinde çok kızdım. Gece uyuyamadım. Babana söylendim, mezarına. “Bu çocuk aklını kaçırdı” dedim. “Altı yıllık maaşı, tost için bıraktı.”'],
      ['anne', 'Şimdi bakıyorum. Bir dükkân. Bir mahalle. Bir festival. Beş milyon. Senin plazadaki maaşınla otuz yılda biriktiremezdin bunu. Bir ayda bir mahalle biriktirdi. Senin için. Rıza abim için.'],
      [N, 'Annen bir şey daha söyleyecek. Söylemiyor. Kalkıyor. Mutfağa gidiyor. Çay koyuyor. Gece ikide. İki bardak. Birini sana uzatıyor.'],
      ['anne', 'Baban olsa ne derdi biliyor musun? “Esnaf kendi patronudur.” Baban da esnaftı. Bir kırtasiye. Sen küçükken. Batırdı. Ben bankaya girdim. Sen hatırlamazsın. Ben o yüzden kızdım galiba. Esnaflıktan korkuyorum.'],
      [N, 'Bunu ilk defa duyuyorsun. Babanın kırtasiyesi. Batırdığı. Annen çayını karıştırıyor. Şekersiz içer ama karıştırır. “Ama sen batırmayacaksın” diyor. “Ben kasadayım. Kırk yıl bankada çalıştım. Bir kasayı batırtmam.”']],
      next: 'h3' },

    h3: { set: 'kafe', mood: 'safak', on: ['tuncay'], lines: [
      [N, 'Sabah altı. Kepengi açıyorsun. Az uyudun. İki saat. Gözlerin yanıyor. Tost makinesini açıyorsun. Makine ısınıyor. Semaveri dolduruyorsun. Ocağı yakmaya çalışıyorsun.'],
      [N, 'Ocak yanmıyor. Çakmağı çakıyorsun. Bir kere, iki kere. Gaz yok. Hiç. Sessizlik. Semaver soğuk. Çay yok. Tava tost yok. Sadece elektrikli makine.'],
      [N, 'Avluya çıkıyorsun. Gaz vanası. Sarı, eski, duvara monte. Kapalı. Sapı yatay. Biri kapatmış. Gece. Festivalden sonra.'],
      [N, 'Vananın üstünde gaz şirketinin mührü. Kurşun bir mühür, bir telle. Mühür kesilmiş. Sonra tel yeniden bükülüp yapıştırılmış, uzaktan bakınca sağlam görünsün diye. Yakından bakınca kesik.'],
      [N, 'Tuncay karşıdan geliyor. Onun da gazı yok. İki dükkân, aynı avlu, aynı vana. Emekliler yedide gelecek. Çay isteyecekler. Sevgül Teyze açık, iki şeker.'],
      [N, 'Vanayı açabilirsin. Sapı çevirirsin, gaz gelir. Ama önce kesik mührü bir delil olarak saklamak lazım. Fotoğraf? Ya da gaz şirketini çağırırsın, resmi tutanak, ama iki saat sürer, emekliler çaysız kalır.']],
      ipucu: 'Kesik bir mühür bir parmak izi. Ne kadar resmi yaptığın, bu delilin bir masada ne kadar ağır basacağını belirler.',
      choices: [
        { t: 'Mührün her açıdan fotoğrafını çek. Sonra vanayı aç. Emekliler çaysız kalmasın.', to: 'h3b', set: 'vana_foto', delil: 'vana', guven: { mahalle: +1 } },
        { t: 'Gaz şirketinin acil hattını ara. Resmi tutanak. Vanaya kimse dokunmasın.', to: 'h3b', set: 'vana_cagir', delil: 'vana', guven: { kerem: +1, kasa: -1 } }] },

    h3b: { set: 'kafe', mood: 'safak', on: ['tuncay', 'cansu'], lines: [
      [N, 'Fotoğraflar. Yakından, uzaktan, kesik tel, yapıştırıcı izi. Sonra vanayı açıyorsun. Gaz geliyor. Semaver ısınıyor. Emekliler geldiğinde çay hazır. Kimse bir şey fark etmiyor. Ama telefonunda bir sabotajın on iki fotoğrafı.', 'vana_foto'],
      [N, 'Gaz şirketinden iki teknisyen geliyor, bir buçuk saat sonra. Mührü inceliyorlar. Biri ıslık çalıyor. “Kesilmiş” diyor. “Bilerek. Bu suç. Tutanak tutuyoruz.” Emekliler çaysız bekliyor. Ama Tuncay karşıdan, jeneratörle çalışan su ısıtıcısıyla, herkese çay dağıtıyor. Kâğıt bardakta.', 'vana_cagir'],
      [N, 'Saat on. Dükkânın önünde bir siyah araba duruyor. Cansu iniyor. Yalnız. Tableti yok elinde. Gülümsemesi de yok. Takım elbise yok. Kot, tişört, spor ceket. İlk defa başka biri gibi.'],
      [N, 'Cansu tezgâha geliyor. Oturuyor. Bir çay istiyor. Sana bakıyor. Uzun uzun. Sonra çantasından bir telefon çıkarıyor. Kendi telefonu değil. Bir şirket telefonu.'],
      ['cansu', 'Bunu size göstermemem lazım. Ama dün gece festivalin yayınını izledim. Karanlıkta mumları. Sonra bu sabah bunu gördüm.'],
      [N, 'Telefonda bir mesaj zinciri. Bir “Saha Geliştirme” grubu. Ozan’ın yerine gelen biri, Cansu’nun müdürü, bir de bir “Yönetim” hesabı. Dün akşam saat sekizde: “21.00 şalter.” Gece ikide: “Vana tamam.” Sabah yedide: “Kiracı pes ederse fiyatı geri çekeriz.” Altında Cansu’nun müdürünün bir başparmak emojisi.'],
      ['cansu', 'Ben büyüme müdürüyüm. Fare, şalter, vana. Bunlar benim işim değil. Ben slayt yaparım, teklif yaparım, pazarlık yaparım. Ama bu... bu benim şirketim. Ve ben bunu dün gece öğrendim. Yemin ederim. Fareyi de öğrenmemiştim.']],
      next: 'h4' },

    h4: { set: 'kafe', on: ['cansu', 'melis'], lines: [
      [N, 'Cansu’nun elleri çayın etrafında. Titriyor. Bir büyüme müdürü, bir tost dükkânında, bir şirket telefonuyla, kendi şirketini ihbar ediyor.'],
      ['cansu', 'Bir şey daha. Fiyatı neden on buçuğa çıkardık, biliyor musunuz? Siz yetiştirmeyesiniz diye. Gerçek değer sekiz. Hikmet Bey’e on buçuk ödeyecek değiliz aslında. Sizin önalım süreniz biterse, satış sözleşmesindeki bir maddeyle fiyatı yeniden pazarlık ederiz. Hikmet Bey bunu bilmiyor.'],
      [N, 'Melis Cansu’nun yanına oturuyor. Telefona bakıyor. Mesajlara. Bir şey hesaplıyor. Sonra sana dönüyor.'],
      ['melis', 'Bu bir şey değiştirir. Hikmet Bey bilmiyorsa, ve öğrenirse, on buçuk bir yalan. Önalım bedeli gerçek bedel olmalı. Avukat bey bunu bir mahkemede söyler. Ya da Hikmet Bey’e söyleriz, mahkemeye gerek kalmaz.'],
      [N, 'Cansu bekliyor. Gözlerinde bir şey var. Bir korku. Bunu göstererek işini kaybedebilir. Ya da daha fazlasını.'],
      [N, 'Ama Cansu bir hafta önce Rıza Dayı’nın yüzünü bir tost paketinin üstüne çizdi. Bir buçuk milyon teklif etti. On buçuk milyonu yazdırdı. Şimdi bir telefon uzatıyor. Neden şimdi?']],
      ipucu: 'Cansu bir telefon uzatıyor. Ona güvenirsen elinde bir koz olur ama bir tuzak da olabilir. Güvenmezsen kendi yolunda yürürsün.',
      choices: [
        { t: '“Sana güveniyorum Cansu. Bu mesajları Hikmet Bey’e birlikte götürelim.”', to: 'h4b', set: 'cansu_guven', guven: { kasa: +1 } },
        { t: '“Teşekkürler. Ama bir hafta önce Rıza Dayı’yı bir pakete çizdin. Mesajların fotoğrafını alayım, gerisini ben hallederim.”', to: 'h4b', set: 'cansu_guvenme', guven: { riza: +1 } }] },

    h4b: { set: 'kafe', on: ['cansu', 'melis', 'riza'], son: true, lines: [
      [N, 'Cansu bir an donuyor. Kimse ona güvendiğini söylememiş, belli, uzun zamandır. Gözleri doluyor. Sonra gülümsüyor, ilk defa kalibre edilmemiş bir gülümsemeyle. “Tamam” diyor. “Birlikte. Ama önce istifa mektubumu yazacağım.” Melis kahkahayı basıyor. “Kulübe hoş geldin” diyor.', 'cansu_guven'],
      [N, 'Mesajların fotoğraflarını çekiyorsun. Tek tek. Cansu izin veriyor. Sonra telefonunu çantasına koyuyor. Kalkıyor. “Anlıyorum” diyor. “Ben de güvenmezdim.” Kapıda duruyor. “Ama bir gün bir tost yemeye gelirim. Pakette değil. Burada.” Gidiyor.', 'cansu_guvenme'],
      [N, 'Akşam. Rıza Dayı hastaneden çıkıyor. Annen bir taksiyle getiriyor. Feriköy’e, dükkânın önüne. Rıza Dayı taksiden iniyor, yavaş, bastonla. Bastonu yeni. Doktor vermiş. Bıyığı yerinde.'],
      [N, 'Sokak alkışlıyor. Emekliler, esnaf, Sevgül Teyze, Tuncay. Rıza Dayı taburesine yürüyor. Kırk yıllık tabure. Oturuyor. Derin bir nefes alıyor. Sokağa bakıyor.'],
      ['riza', 'Bir hafta. Bir hafta bu taburede oturmadım. Kırk yılda en uzun. Annem öldüğünde bile üç gün.'],
      [N, 'Melis tahtayı gösteriyor. Beş milyon iki yüz bin. Hedef on buçuk. Ya da sekiz, Cansu doğru söylüyorsa. Yirmi yedi gün.'],
      [N, 'Rıza Dayı tahtaya bakıyor. Uzun uzun. Sonra gözlüğünü çıkarıyor. Siliyor. Takıyor.'],
      ['riza', 'Bir şey söyleyeceğim. Kırk yıl kimseye söylemedim. Seksen dörtte bu dükkânı ben tek başıma açmadım. Bir ortağım vardı. Parayı o koydu yarısını. Sonra ayrıldık. Payını bana bıraktı, bir şey istemeden. “Rıza, sen kalırsan ben rahat ederim” dedi.'],
      ['riza', 'Biliyor musun kimdi? Hikmet. Hikmet benim ortağımdı. Bu dükkânın yarısı kırk yıl önce Hikmet’indi.']],
      gelecek: 'Rıza Dayı kırk yıllık ortağının kapısını çalıyor; masada bir telefon dolusu mesaj, bir kesik mühür ve iki yaşlı adamın gençlik fotoğrafı var.' }
  }
};
