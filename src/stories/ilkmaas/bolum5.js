import { N } from '../_ortak.js';

// İlk Maaş · Sezonluk dizi · Bölüm 5: "İlk Maaş"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ofis (ofis), sokak (Eminönü, Mısır Çarşısı arkası), kafe (Köşe Kahve), ev (ev).
// Okunan önceki bayraklar: supheli_kaan / supheli_tolga, tolga_anlat / tolga_yalan, plaket_gor, yazici_bak, nurten_kayit, selmaya_git,
//   baba_cizim / baba_memur / baba_sus, arda_iceri / arda_gonder / arda_merdiven, tapu_tanis / tapu_acik, kaan_anne_git / kaan_neden,
//   anneye_yalan / anneye_durust, kpss_ret, ittifak, selma_ozan, kaan_sor_geri.
// Delil: turnike (i2'de iki kararla).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   kaana_git / kaan_bosluk / selmaya_sor     Kaan Selma'nın odasından çıkınca
//   konsept_koru / konsept_yeni / konsept_defne   final sunumunun yönü
//   puantaj_bak / puantaj_yardim / bordro_al  Nurten'in masasında (ilk ikisi delil turnike)
//   maas_anne / maas_baba / maas_ofis / maas_biriktir   ilk maaşla ne yaptın (maas_baba yalnızca baba_cizim ile)
//   kalem_inan / kalem_sor / kalem_suphe      Kaan'ın kırmızı kalem açıklaması
//   arda_kutla / arda_hediye / arda_kisa      Arda'nın doğum günü
//   rakam_dogru / rakam_sisir / rakam_sakla   annenin "ne kadar?" sorusu
//   tesekkur_kaan / tesekkur_arda / tesekkur_defne   gecenin mesajı
// Kanon: İlk maaş 28.450 lira. Turnike: Tolga perşembe 19.50'de çıktı ama puantaja 19.00-22.00 mesai yazdı (Nurten'e göre "fazla mesai yazma"; o daha sızıntıyla bağlamadı).
//   Kaan'ın kalemi: Cem Parlak salı öğle yemeğinde iş teklif etti; Kaan reddetti, kalemini masada unuttu. Çarşamba kargoyla geri geldi, içinde Cem'in notu: "Teklif açık. C." (Nurten kargoyu teslim aldı.)
//   Selma'nın kararı: Kaan dosyada kalır ama Selma her toplantıya girer. Arda'nın doğum günü bu bölümde (yirmi dört).
//   Baban 1983'teki ilk PTT maaş bordrosunu saklamış; zarfın içinde bir de kendi çizdiği karikatür: genç bir postacı, çantasından kuşlar uçuyor.
//   Bitiş: Nurten gece arar: puantaj dosyası çekmecesinden alınmış.

export const cast = {};

export const bolum5 = {
  start: 'i0',
  nodes: {
    i0: { set: 'ofis', bolum: 'Bölüm 5 · İlk Maaş', on: ['selma', 'kaan', 'tolga', 'defne'], lines: [
      [N, 'Selma Hanım’ın kapısı tam kırk iki dakika kapalı kalıyor. Kırk iki dakika boyunca ofiste kimse bir harf yazmıyor. Sonra kapı açılıyor ve Kaan çıkıyor; elinde kırmızı kalemi yok.'],
      [N, 'Kırk iki dakikayı saydın. Herkes saydı. Saat on biri yedi geçe kapının kolu dönüyor. Kilit açılıyor. Kapının kenarından önce Brif’in başı uzanıyor, sonra Kaan’ın omzu.'],
      [N, 'Kaan’ın yüzü sakin. Fazla sakin. Bir şey olmuş da olmamış gibi davranan bir sakinlik. Masasına yürüyor. Sandalyesine oturuyor. Laptopunu açıyor. Ekrana bakıyor. Hiçbir şey yazmıyor.'],
      [N, 'Selma Hanım kapının eşiğinde duruyor. Terlikleri ayağında, gözlüğü başında. Ofise bakıyor; bir öğretmenin dağılmış bir sınıfa baktığı gibi.'],
      ['selma', 'Kaan dosyada kalıyor. Ama bundan sonra Yalınkat’la ilgili her toplantıya ben de gireceğim. Herkesin bilmesi gerekiyor. Ve şunu da bilin: kavanoz imzasız kâğıt içindir. Fikir içindir. İmzasız suçlama için değil.'],
      [N, 'Selma Hanım bunu söylerken kimseye bakmıyor. Ama ofisteki herkes bir an kendine bakıyor. Tolga kupasını masaya bırakıyor; tık. Nurten Abla gözlüğünü düzeltiyor. Defne’nin kalemi kâğıdın üstünde donup kalıyor.'],
      [N, 'Dün gece ipi Kaan’a bağlamıştın. Panonun arkasında, örtünün altında, hâlâ bağlı. Kaan bunu bilmiyor. Ama sen biliyorsun ve Kaan’ın yüzüne bakamıyorsun.', 'supheli_kaan'],
      [N, 'Dün gece ipi Tolga’ya bağlamıştın. Şimdi Tolga Kaan’ın masasına gidiyor, elini omzuna koyuyor, bir şey fısıldıyor. Kaan omzunu çekmiyor ama bir milim kıpırdıyor; bir yaprak gibi.', 'supheli_tolga'],
      [N, 'Tolga’ya Selma’nın Kaan’dan şüphelendiğini söylemiştin. Lahmacun masasında, kendi ağzınla. Bu sabahki kâğıt o sözden on sekiz saat sonra kavanozdaydı. Bu bir tesadüf mü?', 'tolga_yalan'],
      [N, 'Defne başını eğmiş, ekranına bakıyor. Ama ekranında hiçbir şey açık değil; masaüstünün fotoğrafı. Bir eczane vitrini, camda çekenin yansıması: on yaşında bir kız, elinde bir şeker kavanozu.'],
      [N, 'Nurten Abla lokum kutusunu açıyor, kapatıyor, açıyor. Kimseye uzatmıyor. Bu da bir ilk.'],
      [N, 'Selma Hanım odasına dönüyor. Kapıyı aralık bırakıyor. Bu, Selma Hanım’ın “kapım açık” deme biçimi; ama kimse o aralıktan girmek istemiyor.'],
      [N, 'Kaan’ın ekranı karanlık. Ekran koruyucu devreye girmiş; Haliç’in fotoğrafı. Kaan ekrana değil, ekrandaki Haliç’e, ondan da öteye, pencerenin dışındaki gerçek Haliç’e bakıyor.']],
      ipucu: 'Bir insanın en yalnız anı, herkesin ona baktığı andır. Kime yaklaşacağın, kimden uzak duracağın bugün herkes tarafından görülecek.',
      choices: [
        { t: 'Kaan’ın masasına git. Bir bardak çay bırak, tek kelime etmeden.', to: 'i0b', set: 'kaana_git', guven: { kaan: +1 } },
        { t: 'Ona alan bırak. Kendi işine dön.', to: 'i0b', set: 'kaan_bosluk' },
        { t: 'Selma Hanım’ın aralık kapısını çal. “Neye karar verdiniz?”', to: 'i0b', set: 'selmaya_sor', guven: { kaan: -1 } }] },

    i0b: { set: 'ofis', on: ['kaan', 'selma'], lines: [
      [N, 'Mutfağa gidiyorsun. Kırık ocak. İki bardak. İnce belli. Birini Kaan’ın klavyesinin yanına bırakıyorsun. Kaan bardağa bakıyor. Sonra sana bakmadan bardağı iki eliyle kavrıyor. Parmaklarının ucu kırmızı; kalem yok ama izi var.', 'kaana_git'],
      [N, 'Masana dönerken telefonun titriyor. Kaan’dan bir mesaj, bir metre öteden: “Teşekkür ederim. Akşam anlatırım. Burada değil.”', 'kaana_git'],
      [N, 'Ekranına dönüyorsun. Yalinkat_Final_Taslak. Başlıkta hâlâ “Baştan.” Kaan’ın masasından hiçbir ses gelmiyor. Bir saat sonra ilk kez klavye sesi; hızlı, öfkeli, sonra durgun.', 'kaan_bosluk'],
      [N, 'Öğleye doğru Kaan masandan geçerken bir an duruyor. Ekranına bakıyor. Bir şey söylemiyor. Ama masana küçük, katlanmış bir kâğıt bırakıyor. Açıyorsun: “Akşam. Burada değil. K.”', 'kaan_bosluk'],
      [N, 'Kapıyı çalıyorsun. Selma Hanım içeri çağırıyor. Masasının arkasında, Brif kucağında. Sana uzun uzun bakıyor.', 'selmaya_sor'],
      ['selma', 'Ona inandım. Cem Parlak onu yemeğe çağırmış, teklif etmiş, o reddetmiş. Kalemi masada unutmuş. Ama inanmam yetmez. Bu ofiste herkes kendi inanacağını seçecek. Sen de seç. Ama önce ona sor; bana değil.', 'selmaya_sor'],
      [N, 'Selma Hanım’ın odasından çıkarken Kaan’ın gözleri seni buluyor. Nereden geldiğini görüyor. Yüzünde bir şey kapanıyor. Bir kapı. Bir pencere.', 'selmaya_sor'],
      [N, 'Ve sonra günler, bir nehir gibi akıp gidiyor. İki hafta. Ay sonuna doğru. Sabah simit, öğlen annenin araması, akşam Demlik’in ışığı. Final sunumuna dört hafta.']],
      next: 'i1' },

    i1: { set: 'ofis', on: ['kaan', 'defne', 'tolga', 'selma'], lines: [
      [N, 'Demlik’in panosu bomboş. Kaan bütün eski kâğıtları söktü, Mezarlık’a gönderdi. Ortada yalnızca bir kâğıt kaldı. Kırmızı kalemle değil, siyah tükenmez kalemle yazılmış: “Baştan.”'],
      [N, 'Kaan’ın elinde yeni bir kalem var. Siyah. Kırmızı kalem artık cebinde değil. Nerede? Kimse sormuyor.'],
      [N, 'Selma Hanım masanın başında. Söz verdiği gibi. Terlikleri ayağında, bir fincan kahve önünde. Konuşmuyor; dinliyor. Bütün toplantılarda böyle oturacak.'],
      ['kaan', 'Feride Hanım bir şey dedi: sizinki daha derin, onlarınki parlak ve boş. Demini bekle bizimdi. Parlak onu çaldı ama giydiremedi. Şimdi ne yapacağız? Aynı fikri derinleştirip mi gideceğiz, yoksa yepyeni bir şeyle mi?'],
      ['tolga', 'Yenisi. Çalınan fikir kirlenmiş fikirdir. Feride Hanım bir daha görünce aklına Parlak gelir. Ben yeni bir şey düşündüm: “Çayın Saati.” Her saatin bir çayı var. Sabah, öğle, gece yarısı. Yeni, temiz, bizim.'],
      [N, 'Tolga kâğıdını panoya iğneliyor. El yazısı yuvarlak, kalın. Kâğıdın köşesinde küçük bir T. Kupası elinde, gövdesinden tutuyor.'],
      ['defne', 'Ben farklı düşünüyorum. Feride Hanım ilk gün şunu dedi: gençler çayı annelerinin içeceği sanıyor. Biz ona annesinin çayını değil, kendi çayını vermeliyiz. “Annenin çayı değil. Senin çayın.” Bir kuşak hikâyesi.'],
      [N, 'Defne’nin kâğıdı pembe bir yapışkan not. Panonun öbür ucuna yapıştırıyor. Küçük, ama dik duruyor.'],
      [N, 'Panoda üç kâğıt: Kaan’ın siyah kalemle yazdığı “Baştan”, Tolga’nın T’li kâğıdı, Defne’nin pembe notu. Arada bir boşluk; senin boşluğun. Feride Hanım’ın bardağını bu sabah çantana koydun. Masanın üstüne bırakıyorsun. İnce beli ışıkta parlıyor.'],
      [N, 'Kaan sana dönüyor. Herkes sana dönüyor. Selma Hanım kahvesinden bir yudum alıyor, fincanı sessizce tabağına bırakıyor.'],
      ['kaan', 'Senin fikrindi. Demini bekle. Sen söyle. Ölü mü, yaşıyor mu?'],
      [N, 'Demini bekle. Feride Hanım’ın bardağı masanda duruyor hâlâ. Bir şeyin başı olsun, sonu değil. Ama Tolga haklı olabilir: çalınan bir fikir kirlenir mi? Defne de haklı olabilir: belki başka bir kapı var.'],
      [N, 'Defne’yle ortaksınız. Defne’nin pembe notu sana bakıyor. Ama ortak olmak aynı fikri savunmak demek mi?', 'ittifak'],
      [N, 'Selma Hanım’ın önünde Defne’nin sırrını anlatmıştın. Defne o günden beri sana yalnızca iş konuşuyor. Pembe not panoda, ama yüzü sana dönük değil.', 'selma_ozan']],
      ipucu: 'Final sunumunda ne anlatacağını bugün seçiyorsun. Her fikrin bir sahibi var; seçtiğin fikir, kimin yanında durduğunu da söyleyecek.',
      choices: [
        { t: '“Yaşıyor. Demini bekle. Bu sefer kimsenin çalamayacağı kadar derin.”', to: 'i1b', set: 'konsept_koru', guven: { kaan: +1 } },
        { t: '“Tolga abi haklı. Çayın Saati. Temiz bir sayfa.”', to: 'i1b', set: 'konsept_yeni' },
        { t: '“Defne’ninki. Annenin çayı değil, senin çayın. Bekleyişi de içine alır.”', to: 'i1b', set: 'konsept_defne', guven: { defne: +2 } }] },

    i1b: { set: 'ofis', on: ['kaan', 'defne', 'tolga', 'selma'], lines: [
      [N, 'Kaan siyah kalemi alıyor. “Baştan” kelimesinin üstünü çiziyor. Altına yazıyor: “Demini bekle. Derin.” Sonra sana bakıyor. Dudağının kenarı kıpırdıyor; iki haftadır ilk kez.', 'konsept_koru'],
      ['tolga', 'Peki, peki. Ben bir şey demiyorum. Ama bu sefer kâğıda basmayalım çocuklar. Kimse basmasın. Ben de basmam.', 'konsept_koru'],
      [N, 'Tolga “ben de basmam” derken gülüyor. Herkes gülüyor. Selma Hanım gülmüyor.', 'konsept_koru'],
      [N, 'Tolga elini masaya vuruyor; kupası zıplıyor. “İşte!” diyor. “Çırak bilir!” Kaan bir süre sana bakıyor. Sonra başını sallıyor. “Peki. Çayın Saati.” Siyah kalemle yazıyor. Harfleri ince, eğik.', 'konsept_yeni'],
      [N, 'Defne pembe notunu panodan söküyor, katlıyor, cebine koyuyor. Sana bakmıyor.', 'konsept_yeni'],
      [N, 'Defne’nin yüzü bir an aydınlanıyor, sonra kızarıyor. Kaan pembe notu panonun ortasına taşıyor. Yanına kendi el yazısıyla ekliyor: “Senin çayın. Senin beş dakikan.”', 'konsept_defne'],
      [N, 'Tolga kendi kâğıdını söküyor. Gülümsüyor; “Gençler kazandı” diyor. Kâğıdı katlayıp defterinin arasına koyuyor. Gülümsemesi yerinde ama elleri defteri biraz fazla sıkı kapatıyor.', 'konsept_defne'],
      ['selma', 'Karar verildi. Dört hafta. Bu sefer her şey dijitalde. Her şey Kaan’ın bilgisayarında, şifreli. Kimse basmayacak. Yazıcının misafir girişini bugün kapattırıyorum.'],
      [N, 'Selma Hanım kalkıyor. Kapıda duruyor, dönüyor. “Bir de” diyor. “Cuma maaş günü. İlk maaşınız stajyerler. Nurten Hanım’a uğrayın, bordronuzu alın. Ve bir şey daha: harcamayın hepsini. Ama biraz harcayın.”'],
      [N, 'Cuma. İlk maaş. Takvim bir anda bir kapı gibi açılıyor. Otuz bir gün önce annenin KPSS kitabını çantana koyduğu sabah, bu cumaya otuz bir gün vardı. Şimdi üç gün var.']],
      next: 'i1c' },

    i1c: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Perşembe akşamı. Maaştan bir gün önce. Hanın kapısından çıkarken Tolga arkandan yetişiyor. Kupası çantasında, çantanın ağzından kırmızı harfler görünüyor: EN İYİ ABİ.'],
      ['tolga', 'Tramvaya mı? Ben de oradan. Yürüyelim. Yaşlı adamın yalnız yürümesi kötü, düşüncelere dalar.'],
      [N, 'Karaköy’ün akşamı. Balıkçılar tezgâhlarını yıkıyor, sular kaldırıma akıyor. Bir meyhanenin önünde garsonlar masaları sokağa diziyor, her masaya bir rakı bardağı, bir buz kovası.'],
      [N, 'Tolga yürürken konuşuyor. Ofisi anlatıyor, eski günleri. Selma Hanım’ın ilk ofisi bir bodrum katıymış, kavanoz o zaman bir turşu kavanozuymuş. Nurten Abla ilk yıl maaşları zarfla dağıtırmış, zarfların üstüne lokum koyarmış.'],
      ['tolga', 'Bir de ben bir yıl ayrıldım, bilir misin? On yıl önce. Parlak’a gittim. Yalınkat’ı kazandıktan sonra, plaketi aldıktan sonra. Cem beni çağırdı, maaşımı ikiye katladı. Bir yıl dayandım. Orada herkes hızlıydı. Hızlı olan kazanır, derlerdi. Ben de hızlandım.'],
      [N, 'Tolga gülüyor ama gülüşü kısa kesiliyor. Bir martı tepenizden geçiyor, bir çığlık atıyor.'],
      ['tolga', 'Sonra Selma aradı. “Dön” dedi. “Kavanoz seni bekliyor.” Döndüm. Maaşımın yarısına. Herkes deli dedi. Deliydim. Ama bak, on dört yıl. Kavanozdan sonra en eski şey benim.'],
      [N, 'On yıl önce Parlak. Tolga bunu kendi ağzıyla anlatıyor, saklamadan. Bir suçlunun anlatacağı şey mi bu? Ya da tam da bir suçlunun saklamayacağı kadar bilinen bir şey mi?'],
      [N, 'Tolga’nın Parlak geçmişini Kaan’dan da duyacaksın belki bir gün. Şimdi ilk ağızdan duyuyorsun.', '!plaket_gor'],
      [N, 'Plaketi görmüştün. 2015, Yalınkat. Tolga şimdi plaketin hikâyesinin devamını anlatıyor: plaketi alıp karşı tarafa geçmiş.', 'plaket_gor'],
      [N, 'Ozan’ın sözleri aklında: Cem Parlak o gece telefonda biriyle konuşmuş. “Sen hep aynısın, on yıl önce de böyleydin.”', 'ozan_bulus'],
      [N, 'Tramvay durağına geliyorsunuz. Tolga duruyor. Çantasını omzunda düzeltiyor. Sana dönüyor; yüzünde bir abi yumuşaklığı, bir de yorgunluk.'],
      ['tolga', 'Yarın maaş. İlk maaş. Bir şey söyleyeyim mi? Bu iş seni yer, çırak. Yirmi yıl sonra bir köprüde martılara simit atarsın. Kızına okul parası yetiştirirsin. Kimse senin plaketine bakmaz. Ama yine de yaparsın. Neden biliyor musun?'],
      [N, 'Tolga cevabı beklemiyor. Tramvay geliyor. Kapılar açılıyor. Tolga binmiyor; seni bekliyor.']],
      ipucu: 'Tolga bir soru sordu ama cevabı kendinde. Sen ona ne soracaksın? Bazı sorular bir adamın yüzünü açar, bazıları kapatır.',
      choices: [
        { t: '“Neden döndün abi? Gerçekten neden?”', to: 'i1d', set: 'tolga_gecmis', guven: { kaan: +1 } },
        { t: '“Kızın nasıl? Milano’dan haber var mı?”', to: 'i1d', set: 'tolga_kizi', guven: { defne: +1 } },
        { t: '“Neden abi?” Gülümse, tramvaya bin.', to: 'i1d', set: 'tolga_neden', guven: { anne: +1 } }] },

    i1d: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Tolga bir an duruyor. Tramvayın kapıları kapanıyor, tramvay gidiyor. İkiniz durakta kalıyorsunuz. Tolga gözlerini kısıyor, sanki uzakta bir şey görmeye çalışıyor.', 'tolga_gecmis'],
      ['tolga', 'Çünkü orada kimse bana abi demedi. Bir yıl boyunca. Herkes Tolga Bey dedi. Bir de... bir şey oldu. Bir fikir. Başkasının fikri. Ben getirdim. Bir yerden. Söylemeyeyim. Eski hikâye.', 'tolga_gecmis'],
      [N, 'Tolga cümlesini yarıda bırakıp gülüyor. Elini omzuna vuruyor. “Eski hikâye” diyor bir daha. Ama gözleri gülmüyor. Sonraki tramvaya biniyor; sen binmiyorsun. Pencereden el sallıyor.', 'tolga_gecmis'],
      [N, 'Tolga’nın yüzü bir anda yumuşuyor. Telefonunu çıkarıyor, bir fotoğraf gösteriyor: kıvırcık saçlı bir genç kız, elinde bir eskiz defteri, arkasında bir katedral.', 'tolga_kizi'],
      ['tolga', 'Elif. İkinci sınıf. Hocaları seviyormuş onu. Her ay bir fatura geliyor, ben her ay bir simit daha az alıyorum. Şaka. Almıyorum zaten, simitler Kavanoz’un. Kızım bilmez bunları. Bilmesin.', 'tolga_kizi'],
      [N, 'Tolga telefonu cebine koyarken eli bir an titriyor. Faturalar. Simitler. Bir babanın hesabı. Kafandaki panoda bir kâğıt daha iğneleniyor; adı: neden.', 'tolga_kizi'],
      [N, 'Gülümsüyorsun, “Neden abi?” diyorsun, tramvaya biniyorsun. Tolga dışarıda kalıyor. Kapılar kapanırken cevabını camın arkasından söylüyor; dudaklarını okuyorsun ama tam anlamıyorsun. “Çünkü...” Gerisi tramvayın sesine karışıyor.', 'tolga_neden'],
      [N, 'Tramvay Eminönü’ne doğru kayarken telefonun titriyor. Tolga: “Çünkü başka bir şey bilmiyoruz çırak. İyi geceler. Yarın maaş simidi benden.”', 'tolga_neden'],
      [N, 'Gece eve giderken aklında bir cümle dönüp duruyor: hızlı olan kazanır. Bunu Parlak’ta öğrenmiş. Kavanoz’da ise herkes beklemeyi seçiyor. Demini bekle. Peki Tolga hangisini seçti?']],
      next: 'i2' },

    i2: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Cuma sabahı saat dokuz on dört. Telefonun titriyor. Bir mesaj. Bankadan.'],
      [N, '“Hesabınıza 28.450,00 TL maaş ödemesi yapılmıştır.” Ekrana bakıyorsun. Bir kez daha bakıyorsun. Rakam değişmiyor. Yirmi sekiz bin dört yüz elli lira. Kendi adına, kendi emeğinle, kendi hesabına.'],
      [N, 'Annene söylemek istiyorsun. Hemen. Telefonu açıyorsun, numarasını buluyorsun. Sonra kapatıyorsun. Akşam. Yüzüne bakarak. İlk maaş telefonla söylenmez; bunu nereden biliyorsun, bilmiyorsun.'],
      [N, 'Merdivenin kırk üçüncü basamağındasın. Duruyorsun. Telefonu göğsüne bastırıyorsun. Bir an gülmek istiyorsun, bir an ağlamak. Seksen altı basamağın kalanını iki basamak birden çıkıyorsun.'],
      [N, 'Dövme stüdyosunun kapısı açık. İçeride saçları maviye boyalı bir kız birinin koluna bir kırlangıç çiziyor. Seni görünce el sallıyor. Her sabah buradan geçiyorsun, ilk kez el sallıyor. Belki yüzünde bir şey var bugün.'],
      [N, 'Ofiste kimse bir şey söylemiyor ama herkes biliyor. Tolga simit poşetini sallıyor: “Maaş simidi! Bugün susamlı ve peynirli!” Defne sana bakıyor, kaşını kaldırıyor; o da almış. İkiniz de gülüyorsunuz.'],
      [N, 'Nurten Abla masasında, bir yığın bordronun arkasında. Gözlükleri burnunun ucunda, bir elinde kalem, bir elinde lokum. Seni görünce elindeki kalemle masasının önündeki sandalyeyi gösteriyor.'],
      ['nurten', 'Gel bakalım. İlk maaş. Hayırlı olsun. İmzala şurayı. Bordron burada. Kesintileri sorma, ben de anlamıyorum, devlet anlıyor.'],
      [N, 'Bordro ince bir kâğıt. Senin adın, sicil numaran, brüt, net, kesintiler. Altında küçük harflerle bir satır: “Deneme süresi: 1/3.” Bir bölü üç.'],
      [N, 'Nurten Abla bir dosyayı önüne çekiyor. Kalın, mavi, köşeleri yıpranmış. Kapağında elle yazılmış: “Puantaj. Bu ay.” Dosyayı açıyor. İçinde tablolar, saatler, isimler.'],
      ['nurten', 'Ay sonu. Söz vermiştim. Turnike kayıtları burada. Herkesin kartı. Kim kaçta girdi, kaçta çıktı. Bir de mesai yazanların yazdığı saatler. Ben ikisini karşılaştırırım. Yirmi altı yıldır.'],
      [N, 'Sana randevu vermişti. Ay sonu gel, demişti. Geldin. Nurten Abla randevusunu hatırlıyor; gözlerinde bir parıltı.', 'nurten_kayit'],
      [N, 'Selma Hanım’a taksi fişini söylemesini istemiştin. Nurten Abla söylemiş. Şimdi sana borçlu gibi bakıyor; ya da ortağı gibi.', 'selmaya_git'],
      [N, 'Nurten Abla sayfaları çeviriyor. Parmağı bir satırda duruyor. Dudakları kıpırdıyor, sessizce bir şeyler sayıyor. Sonra başını iki yana sallıyor, “Tövbe” diyor.'],
      ['nurten', 'Yine. Her ay. Ben bir şey demiyorum ama... Neyse. Sen bordronu imzala. Bir de bu dosyayı kapatmama yardım edersen çok sevinirim; gözlerim artık eskisi gibi değil. Ya da al bordronu, git, maaşının tadını çıkar.']],
      ipucu: 'Bir dosyada sayılar, bir insanın gün içinde söylemediği şeyleri söyler. Nurten Abla sana bir şey göstermek istiyor; ama bunu sen istersen.',
      choices: [
        { t: '“Abla, perşembe akşamı, baskı gecesi. Kim kaçta çıkmış?”', to: 'i2b', set: 'puantaj_bak', delil: 'turnike', guven: { kaan: +1 } },
        { t: '“Yardım ederim Abla.” Dosyayı birlikte kapatın.', to: 'i2b', set: 'puantaj_yardim', delil: 'turnike', guven: { defne: +1 } },
        { t: 'Bordronu al. “Bugün maaş günü Abla, sayılara bakmayayım.”', to: 'i2b', set: 'bordro_al', guven: { anne: +1 } }] },

    i2b: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Nurten Abla sayfayı çeviriyor. Perşembe. Bir tablo. Parmağını satırların üstünde gezdiriyor.', 'puantaj_bak'],
      [N, 'Nurten Abla sana tabloyu okumayı öğretiyor. Soldaki sütun turnike, sağdaki sütun mesai beyanı. Satır satır ilerliyorsunuz. Perşembeye geliyorsunuz.', 'puantaj_yardim'],
      ['nurten', 'Selma: on sekiz sıfır iki çıkış. Ben: on dokuz otuz bir. Defne: yirmi bir otuz dört. Sen: yirmi bir otuz beş. Kaan: yirmi iki otuz yedi. Tolga...', '!bordro_al'],
      [N, 'Nurten Abla’nın parmağı Tolga’nın satırında duruyor. Turnike: 19.50. Mesai beyanı: 19.00 - 22.00. Üç saat fazla mesai. Tolga’nın kendi el yazısıyla, imzasıyla.', '!bordro_al'],
      ['nurten', 'Gördün mü? Yedi elli çıkmış, on’a kadar yazmış. Her ay böyle bir şey. Kızı Milano’da, para lazım, anlarım. Ama bu yalan. Ben bir şey demiyorum. Her ay düzeltirim, her ay yine yazar.', '!bordro_al'],
      [N, 'Nurten Abla bunu söylerken sızıntıyı hiç düşünmüyor. Onun için bu bir mesai meselesi. Para meselesi. Ama senin aklında başka bir şey: Tolga ofisten 19.50’de çıktı. Basılı kopyalar 19.42’de çıktı. Sekiz dakika.', '!bordro_al'],
      [N, 'Ve şimdi kâğıt diyor ki Tolga 22.00’ye kadar burada olduğunu yazmış. Neden? Para için mi? Yoksa o gece nerede olduğunu biri sorarsa diye mi?', '!bordro_al'],
      [N, 'Ve ipi Tolga’ya bağlamıştın. İp, panonun arkasında, örtünün altında gerildi sanki.', 'supheli_tolga'],
      [N, 'Ve ipi Kaan’a bağlamıştın. Kaan 22.37’de çıkmış. Son çıkan. Bu bir şey kanıtlamaz; ama bu sabah, bu kâğıdın önünde, ip biraz gevşiyor gibi.', 'supheli_kaan'],
      [N, 'Telefonla tablonun fotoğrafını çekmek istiyorsun. Nurten Abla elini kaldırıyor. “Fotoğraf yok” diyor. “Gördün, aklında. Bu kadar. Ben kimsenin maaşını kimseye göstermem.”', '!bordro_al'],
      [N, 'Bordronu alıp katlıyorsun. Nurten Abla başını sallıyor, dosyayı kapatıyor, çekmecesine koyuyor, çekmeceyi kilitliyor. Anahtarı yeleğinin cebine atıyor.', 'bordro_al'],
      ['nurten', 'Doğru. Maaş günü sayılara bakılmaz. Ben bakarım, sen bakma. Git, annene bir şey al. Annen sevinsin. Benimki sevinmezdi ama seninki sevinir.', 'bordro_al'],
      [N, 'Nurten Abla dosyayı çekmecesine koyuyor. Çekmeceyi kilitliyor. Anahtarı yeleğinin cebine atıyor. Sonra gözlerini kaldırıp ofise bakıyor. Tolga masasında, kupası elinde, sana bakıyor.', '!bordro_al'],
      [N, 'Tolga gülümsüyor. El sallıyor. “Maaş simidin masanda çırak!” diye sesleniyor. Masanda bir simit, bir de katlanmış bir peçete. Peçetede Tolga’nın yuvarlak el yazısı: “İlk maaş insanın ilk yalnızlığıdır. Hayırlı olsun. T.”']],
      next: 'i3' },

    i3: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Öğle arası. Defne masanın kenarına oturmuş, telefonunda banka uygulaması açık. Ekrana bakıp duruyor. Sonra sana çeviriyor.'],
      ['defne', 'Biliyor musun, ilk işim ne olacak? Babama eczanenin kirasının bir ayını vereceğim. Hiçbir şey demeden. Zarfa koyup kasanın altına. Görünce ne yapacak bilmiyorum. Belki kızacak. Belki ağlayacak. İkisi de olur.'],
      [N, 'Defne’nin sesinde bir şey var; bir haftadır yoktu. Belki para. Belki yalnızca kendi kazandığı bir şeyin ağırlığı.'],
      [N, 'Defne gülüyor ama gözleri ıslak. Termosunu açıyor, iki kapağa çay döküyor. Bugün tarçın yok; bugün içinde karanfil var. Maaş günü çayı.'],
      [N, 'Yirmi sekiz bin dört yüz elli lira. Aklında bir liste dönüyor. Annenin yıllardır baktığı ince bir altın bilezik, kuyumcu camında, her çarşı gezisinde. Babanın gazete kenarları. Kendi odan. Ofis.'],
      [N, 'Babanın çizimleri. Gazete kenarlarındaki martılar, bakanlar, futbolcular. Kırk yıldır kurşun kalem. Hiç gerçek bir kâğıdı, gerçek bir kalemi olmamış.', 'baba_cizim'],
      [N, 'Annen sana bir hayat boyu saklama kabı hazırladı. Her birinin üstüne sarı bir kâğıt. “Hepsini ye.” “Biri kimseye.” Hiçbiri “Biri senin için” değildi.'],
      [N, 'Bir de ofis. Tolga bugün simit aldı, geçen hafta lahmacun. Kaan çay getirdi. Nurten Abla lokum. Bu ofiste herkes birbirini besliyor. İlk maaşla bir sofra kurmak; bu da bir şey.'],
      [N, 'Bir de biriktirmek. Kendi kapın. Kendi anahtarın. Annenin kapısından çıkmak. Bunu kimseye söylemedin ama aklının bir köşesinde hep vardı.'],
      ['defne', 'Sen? İlk maaşın ilk harcaması ne olacak? Hayatın boyunca hatırlayacaksın, bilmiş ol.']],
      ipucu: 'İlk maaş bir rakamdan fazlası; kime ilk teşekkür ettiğin, kimin hayatına ilk dokunduğun. Bazı hediyeler, verenin hiç bilmediği kapıları açar.',
      choices: [
        { t: 'Annenin yıllardır baktığı ince altın bileziği al.', to: 'i3b', set: 'maas_anne', guven: { anne: +2 } },
        { t: 'Babana gerçek bir çizim defteri ve kalem takımı al.', to: 'i3b', set: 'maas_baba', if: 'baba_cizim', guven: { anne: -1 } },
        { t: 'Bu akşam bütün ofise Köşe Kahve’de bir sofra kur.', to: 'i3b', set: 'maas_ofis', guven: { kaan: +1, defne: +1 } },
        { t: 'Hiçbir şey alma. Bir kenara koy. Kendi kapın için.', to: 'i3b', set: 'maas_biriktir', guven: { anne: -1 } }] },

    i3b: { set: 'sokak', on: ['kaan?kaana_git', 'kaan?kaan_bosluk'], lines: [
      [N, 'Eminönü, öğleden sonra. Mısır Çarşısı’nın arka sokakları. Baharat kokusu, kahve kavrulması, bir dükkânın önünde çuvallar dolusu kuru incir. İnsanlar omuz omuza, poşetler, bağırışlar, bir martı çığlığı.'],
      [N, 'Kuyumcunun camı. Annenin her geçişinde baktığı bilezik hâlâ orada. İnce, sade, bir yerinde küçük bir yaprak motifi. Kuyumcu tanıyor seni; “Annen geçen hafta da baktı” diyor. Bileziği kadife bir kutuya koyuyor.', 'maas_anne'],
      [N, 'Kutunun ağırlığı avucunda. Küçük ama ağır. Annenin otuz yıllık bakışı içinde.', 'maas_anne'],
      [N, 'Bir kırtasiyenin en dibinde, tozlu bir rafta, deri kaplı bir çizim defteri. Yanında ahşap kutuda on iki kurşun kalem, sertten yumuşağa. Satıcı yaşlı bir adam; “Kime?” diye soruyor. “Babama” diyorsun. Adam gülümsüyor. “Geç başlayanlar en iyi çizenlerdir” diyor.', 'maas_baba'],
      [N, 'Annene bir şey almadın. Bu akşam bunu fark edecek. Ama babanın gazete kenarları bir defter oluyor; buna değer mi? Bilmiyorsun. Kutuyu sıkı tutuyorsun.', 'maas_baba'],
      [N, 'Köşe Kahve’yi aradın; akşam için bütün kafeyi tuttun. Arda telefonda şaşırdı, sonra güldü. “Bütün ofis mi? Selma Hanım da mı? Terlikleriyle mi gelecek?” Belki.', 'maas_ofis'],
      [N, 'Hiçbir şey almıyorsun. Rakam hesabında duruyor, dokunulmamış. Çarşının arasında yürürken her vitrine bakıyorsun ama hiçbirine girmiyorsun. Bir hafiflik bu, bir de bir ağırlık.', 'maas_biriktir'],
      [N, 'Çarşının çıkışında biri seni bekliyor. Siyah ceket, elleri cebinde, bir baharatçının tezgâhına yaslanmış. Kaan. Sana bakmadan bir torba kuru kayısı tartıyor.'],
      ['kaan', 'Akşam demiştim. Ama akşam herkes olacak. Şimdi kimse yok. Yürüyelim mi? Burada kimse bizi tanımaz. Herkes baharata bakıyor.'],
      [N, 'Kaan’ı ofis dışında görmek tuhaf. Güneşte yüzü daha genç, gözlerinin altındaki morluk daha belirgin. Bir baharatçı ona bir avuç leblebi uzatıyor, Kaan teşekkür edip alıyor, birini ağzına atıyor. Kaan Bey leblebi yiyor. Bunu kimse bilmez.'],
      [N, 'Yürüyorsunuz. Yeni Cami’nin avlusunda güvercinler, bir çocuk onlara yem atıyor, bir dilenci yere oturmuş. Kaan bir banka oturuyor. Kayısı torbasını aranıza koyuyor.'],
      ['kaan', 'Kalem. Sana anlatmam lazım. Salı. Cem Parlak beni yemeğe çağırdı. Kreatif direktörlük teklif etti. Maaşımın iki katı. Reddettim. Kalkarken kalemimi masada unuttum. Çarşamba kargoyla geri geldi. İçinde bir not: “Teklif açık. C.” Nurten Abla teslim aldı kargoyu.'],
      [N, 'Kaan bir kayısı alıp ikiye bölüyor. Yarısını sana uzatıyor. Gözleri kayısıda.'],
      ['kaan', 'O fotoğrafı Cem çekti, hikâyesine koydu. Beni yakmak için. Ya da beni oraya çekmek için. Bilmiyorum. Ama birisi o fotoğrafı görüp, bastırıp, kavanoza attı. Cem’in hikâyesini kim takip eder bu ofiste? Ben etmem. Selma etmez. Kim eder?'],
      [N, 'Bunu sana cumartesi yarım anlatmıştı. Bugün eksik parçayı da koydu: kargo, not, C.', 'kaan_sor_geri'],
      [N, 'Annesine o mesajı göndermişti. Menemen için. Gitti mi? Sormak istiyorsun.', 'kaan_anne_git'],
      [N, 'Ağabeyini anlatmıştı sana, yağmurlu bir cumartesi. Bir adamın en kırılgan yerini sana göstermişti. Şimdi bir kalemi anlatıyor; aynı sesle.', 'kaan_neden'],
      [N, 'Güvercinler havalanıyor. Bir çocuk koşuyor arkalarından. Kaan sana dönüyor. Bekliyor.']],
      ipucu: 'Bir açıklama, dinleyenin kulağında ya bir kapı ya bir duvar olur. Ama bir soru, bazen her ikisinden de fazlasını açar.',
      choices: [
        { t: '“İnanıyorum.” Kayısının yarısını al.', to: 'i4', set: 'kalem_inan', guven: { kaan: +1 } },
        { t: '“Cem’in hikâyesini Tolga takip ediyor olabilir mi? On yıl önce birlikte çalışmışlar mı?”', to: 'i4', set: 'kalem_sor', guven: { kaan: +1, defne: +1 } },
        { t: '“Bunu bana neden şimdi anlatıyorsun? Selma’dan sonra?”', to: 'i4', set: 'kalem_suphe', guven: { kaan: -1 } }] },

    i4: { set: 'sokak', on: ['kaan'], lines: [
      [N, 'Kayısının yarısını alıyorsun. Kaan bir an sana bakıyor, sonra yere. Omuzları iniyor; iki haftadır kaldırdığı bir yük bir an yere değiyor.', 'kalem_inan'],
      ['kaan', 'Sağ ol. Bunu bekliyordum ama beklemiyordum da. İkisi aynı anda olabiliyormuş.', 'kalem_inan'],
      [N, 'Kaan’ın kaşları çatılıyor. Bir süre bir şey söylemiyor. Sonra yavaşça başını sallıyor.', 'kalem_sor'],
      ['kaan', 'Tolga on yıl önce Parlak’taydı. Bir yıl. Sonra buraya döndü. Kimse sebebini bilmez. Selma bilir belki. Ama Tolga... Tolga bu ofisin abisi. Nasıl düşünürüm bunu? Düşünmemem gerekir. Düşünüyorum.', 'kalem_sor'],
      [N, 'Tolga on yıl önce Parlak’taydı. Ozan’ın sözleri: “Sen hep aynısın, on yıl önce de böyleydin.” Kafanın içindeki panoda iki kâğıt birbirine yaklaşıyor.', 'kalem_sor'],
      [N, 'Kaan’ın yüzü kararıyor. Kayısıyı torbaya geri koyuyor. “Selma’dan sonra çünkü Selma’ya anlatmak zorundaydım” diyor. “Sana anlatmak zorunda değildim. İstedim. Farkı göremiyorsan...” Cümlesini bitirmiyor.', 'kalem_suphe'],
      [N, 'Ayağa kalkıyor. “Haklısın ama” diyor, sesi yumuşayarak. “Şüphelenmen lazım. Herkesten. Benden de. Ben de senin yerinde olsam şüphelenirdim.”', 'kalem_suphe'],
      [N, 'Bir simitçi önünüzden geçiyor, tablası başının üstünde. Kaan elini kaldırıyor, iki simit alıyor, birini sana uzatıyor. “Tolga’nınkiler kadar iyi değil” diyor. “Ama bunu ben aldım.”'],
      [N, 'Eminönü’nün üstüne öğleden sonranın ışığı düşüyor. Vapurlar iskelelere yanaşıyor, ayrılıyor. Kaan saatine bakıyor.'],
      ['kaan', 'Yarın Kadıköy’e geçiyoruz. Ekiple. Vapurla. Sokakta gençlerle konuşacağız, çay içireceğiz, kameraya kaydedeceğiz. Feride Hanım gerçek yüzler istiyor. Sen de geliyorsun. Bilmiş ol.'],
      [N, 'Kaan bir an susuyor. Bir güvercin ayağının dibine konuyor, simit kırıntısı arıyor. Kaan kırıntıyı ona doğru itiyor ayakkabısının ucuyla. Bunu yaparken yüzünde, ofiste hiç görmediğin bir sakinlik var.'],
      [N, 'Kaan kayısı torbasını sana bırakıyor. “Annene” diyor. “İlk maaşın şerefine. Benden.” Sonra kalabalığın içinde kayboluyor. Siyah ceket, baharat kokusu, güvercinler.'],
      [N, 'Telefonun titriyor. Arda: “Bugün kafede bir şey var. Kimseye söyleme. Benim doğum günüm. Yirmi dört. Kimse bilmiyor. Sen biliyorsun. Hep bilirdin.”']],
      next: 'i5' },

    i5: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve akşamüstü. Güneş tuğla duvarlara yan vuruyor; duvarlar kızıl, toz zerreleri ışıkta asılı. Kafe yarı boş. Tezgâhta Arda, önlüğü üstünde, bir bardağa bir şey çiziyor.'],
      [N, 'Bütün kafe ofise ayrılmış. Masalar birleştirilmiş, üstüne kâğıt örtüler serilmiş. Arda sabahtan beri hazırlanıyor; masaların ortasında ince belli çay bardakları, her birinin altında bir peçete, her peçetede bir tilki.', 'maas_ofis'],
      [N, 'Arda seni görünce kalemi bırakıyor. Bardağı sana uzatıyor. Bu sefer üstünde bir tilki değil, iki tilki. Biri öbürüne bir pasta uzatıyor. Pastanın üstünde yirmi dört mum, çok küçük, sayılamayacak kadar.'],
      ['arda', 'Kendime çizdim. Kimse çizmez diye. Gülme. Doğum günlerini sevmem, bilirsin. Ama bu yıl farklı. Bu yıl bir şey olsun istedim.'],
      [N, 'Arda’nın doğum günlerini hatırlıyorsun. Eskişehir’de bir yurt odası, bir mum, bir dilim pastane keki. Onu da sen almıştın, iki yıl üst üste. Üçüncü yıl yoktun.'],
      [N, 'Annenin kekini götürmüştü geçen pazar. Saklama kabı tezgâhın altında, yıkanmış, kurulanmış, sarı kâğıdı hâlâ kapağında: “Hepsini ye.”', 'arda_iceri'],
      [N, 'Geçen pazar onu kapıdan geri göndermiştin. Arda bundan söz etmiyor. Ama bugün sana mesaj atan ilk kişi o. Kimse bilmiyorken.', 'arda_gonder'],
      [N, 'Merdivende konuşmuştunuz geçen pazar. Otogarda neden gelmediğini anlatmıştı. Bugün yüzünde başka bir şey var; söylenmiş bir şeyin hafifliği.', 'arda_merdiven'],
      ['arda', 'Bir de şunu söyleyeyim, sonra doğum günüme dönelim: Kaynak_K’nin şifresi bir tarih. Altı rakam. Bir hafta daha. Belki iki. Dikkatli olmalıyım. Ama yakınım.'],
      [N, 'Kafeye bir müşteri giriyor, Arda ona sipariş hazırlarken sırtı sana dönük. Omuzları genişlemiş, iki yılda. Önlüğün ipini bağlayış şekli aynı ama; iki kez dolayıp bir fiyonk. Eskiden bu fiyonku sen çözerdin, şaka olsun diye.'],
      [N, 'Arda bunu söyledikten sonra sırıtıyor, bir çocuk gibi. Kemirilmiş kalemini parmaklarında döndürüyor. Kalemin ucunda yeni bir diş izi.'],
      [N, 'Cebinde yirmi sekiz bin dört yüz elli liranın bir kısmı. Bir doğum günü. Ve Arda’nın gözleri, bir yanıt bekleyen bir soru gibi.']],
      ipucu: 'Bir doğum günü bazen yalnızca bir gün; bazen iki yıllık bir aradan sonra açılan bir kapı. Ne kadar açık tutacağın sana kalmış.',
      choices: [
        { t: 'Tezgâhın arkasına geç. Bir mum bul, bir kurabiyeye dik. Şarkıyı söyle.', to: 'i5b', set: 'arda_kutla', guven: { arda: +2, kaan: -1 } },
        { t: 'Karşıdaki kırtasiyeden ona yeni bir kalem al. Kemirilmemiş.', to: 'i5b', set: 'arda_hediye', guven: { arda: +1 } },
        { t: '“İyi ki doğdun Arda.” Gülümse. Bardağını al.', to: 'i5b', set: 'arda_kisa' }] },

    i5b: { set: 'kafe', on: ['arda', 'kaan?maas_ofis', 'tolga?maas_ofis', 'defne?maas_ofis'], lines: [
      [N, 'Tezgâhın arkasına geçiyorsun. Arda şaşırıyor, geri çekiliyor. Kurabiye kavanozundan bir kurabiye, çekmeceden bir doğum günü mumu; kafe sahibinin kızının partisinden kalma, pembe, yarısı erimiş. Çakmakla yakıyorsun.', 'arda_kutla'],
      [N, 'Şarkıyı söylüyorsun. Sesin titriyor. Kafedeki iki müşteri katılıyor, sonra kasadaki kız. Arda mumun önünde duruyor, gözleri ıslak, gülüyor. Mumu üflemeden önce sana bakıyor. Bir dilek tutuyor. Hangi dilek, biliyorsun.', 'arda_kutla'],
      [N, 'Mum sönüyor. Arda kurabiyeyi ikiye bölüyor. Yarısını sana uzatıyor. Parmakların değiyor; bu sefer bir santim değil.', 'arda_kutla'],
      [N, 'Karşı kaldırımdaki kırtasiyeden bir kalem alıyorsun. Siyah, ince uçlu, çizer kalemi. Arda kalemi kutusundan çıkarıyor, ucuna bakıyor, bir bardağa bir çizgi çekiyor.', 'arda_hediye'],
      ['arda', 'Kemirilmemiş. Ne kadar dayanır sence? Bir hafta? Bunu kemirmeyeceğim. Söz. Bunu saklayacağım.', 'arda_hediye'],
      [N, 'Arda yeni kalemi önlüğünün cebine koyuyor, eskisini tezgâhın altındaki bir kavanoza atıyor. Kavanozda bir düzine kemirilmiş kalem var. İki yılın kalemleri.', 'arda_hediye'],
      [N, 'Arda gülümsüyor. Tek tarafıyla. “Sağ ol” diyor. Bardağını uzatıyor. İki tilki, bir pasta. Bardağı alıp çıkıyorsun. Kapının çanı. Arkana bakmıyorsun. Ama bardağı atmıyorsun.', 'arda_kisa'],
      [N, 'Saat yedide kafe doluyor. Bütün ofis. Nurten Abla örgüsüyle, Tolga simit yerine lahmacun poşetleriyle, Defne termosuyla, Kaan en son, elleri cebinde. Selma Hanım gerçekten terlikleriyle geliyor; kadife, lacivert, burnu yuvarlak.', 'maas_ofis'],
      [N, 'Kaldırıyorsun bardağını. Herkes kaldırıyor. “İlk maaşa” diyorsun. Tolga “İlk yalnızlığa!” diye bağırıyor; herkes gülüyor. Kaan gülmüyor; ama bardağını seninkine değdiriyor. Cam ince bir ses çıkarıyor. Arda tezgâhın arkasından bu sesi duyuyor.', 'maas_ofis'],
      [N, 'Akşam karanlığında eve dönerken cebinde kalan para, avucunda bir bardak, aklında bir rakam: 19.50. Ve bir rakam daha: 22.00. Arasında iki saat on dakikalık bir yalan.']],
      next: 'i6' },

    i6: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kurtuluş’taki evin kapısını açtığında mutfaktan kızartma kokusu geliyor. Annen ilk maaş gününü unutmamış. Masada en sevdiğin yemekler: içli köfte, mercimek çorbası, bir tepsi irmik helvası. Helvanın üstünde tarçınla yazılmış iki harf: İ. M.'],
      [N, 'İlk Maaş. Annen bunu helvaya yazmış. Baban gazetesinin arkasından gülümsüyor; bıyığının altındaki gülüş bu sefer saklanmıyor.'],
      [N, 'Kadife kutuyu çantandan çıkarıp annenin tabağının yanına koyuyorsun. Annen kutuya bakıyor. Elini uzatmıyor. Sonra uzatıyor. Açıyor.', 'maas_anne'],
      [N, 'Annen bileziğe bakıyor. Ağzını açıyor, bir şey diyemiyor. Bileziği bileğine geçiriyor. Bileziğin üstündeki küçük yaprak lambanın ışığında parlıyor. Annen kalkıp mutfağa gidiyor. Musluğun sesi geliyor. Uzun süre.', 'maas_anne'],
      ['baba', 'Ağlıyor. Bırak. Otuz yıldır o bileziğe bakıyordu. Ben alamadım. Sen aldın.', 'maas_anne'],
      [N, 'Ahşap kutuyu babana uzatıyorsun. Baban kutuyu açıyor. On iki kalem, sertten yumuşağa. Deri defter. Babanın parmakları defterin kapağında geziniyor. Bir şey diyemiyor.', 'maas_baba'],
      [N, 'Annen mutfaktan dönüyor. Kutuya bakıyor, babana bakıyor, sana bakıyor. “Defter mi?” diyor. “Kalem mi? Ne yapacak baban kalemle?” Baban sana bakıyor. Gözleriyle soruyor: söyleyecek miyiz? Söylemiyorsunuz. Daha değil.', 'maas_baba'],
      [N, 'Ofise sofra kurduğunu annen sabah mesajından biliyor. “Önce yabancılar” dedi mesajında. Şimdi helvanın başında, kaşığı elinde, sana bakıyor. “Bize de bir şey kalmış mı?”', 'maas_ofis'],
      [N, 'Bir şey almadın. Annen bunu biliyor; yüzünden okuyor. Ama bir şey demiyor. Helvadan bir kaşık tabağına koyuyor. “Biriktir” diyor. “İyi. Akıllı. Ev mi düşünüyorsun?” Sesi titremiyor. Ama kaşığı bir kez fazla karıştırıyor.', 'maas_biriktir'],
      [N, 'Sofraya oturuyorsunuz. Annen içli köfteleri tek tek tabağına koyuyor; en büyüğünü, en kızarmışını. Baban çorbasını karıştırıyor, kaşık kâsenin kenarına bir kez vuruyor. Pencereden komşunun radyosu: eski bir şarkı.'],
      [N, 'Telefonun masada titriyor. Kuzen Sevgi: “İlk maaşın hayırlı olsun! Dayım söyledi. Ne aldın kendine?” Arkasından bir yüz ifadesi, gülen. Annen telefonu görüyor. “Herkes biliyor” diyor. “Bu ailede sır durmaz.”'],
      [N, 'Sonra annen yerine oturuyor. Ellerini masanın üstünde birleştiriyor. Bu, annenin “önemli bir şey konuşacağız” duruşu. İlk geceki gibi.'],
      ['anne', 'Söyle bakalım. Ne kadar yattı? Sevgi’nin ilk maaşı dokuz yıl önce dört bin liraydı, o zamanlar çoktu. Dayın herkese söyledi. Şimdi senin de soracak. Ne diyeyim?'],
      [N, 'Kadrolu olduğunu söylemiştin ilk gece. Annen bu rakamı dayına söyleyecek. Dayın tapudaki müdüre. Yalanın üstüne bir kat daha.', 'anneye_yalan'],
      [N, 'Tapuda müdürle tanışmıştın. Annen o gün çok mutlu olmuştu. Şimdi sorunun ardında bir karşılaştırma var: tapuda ne kadar verirlerdi?', 'tapu_tanis'],
      [N, 'Tapu müdürüne açık konuşmuştun. Dayın eve gelip annene anlatmıştı; annen o gece uyumamıştı. Şimdi rakamı soruyor, sanki o rakam bir şey kanıtlayacakmış gibi.', 'tapu_acik']],
      ipucu: 'Bir rakam yalnızca bir rakam. Ama bu evde bir rakam, bir sofradan öbürüne taşınır, bir karşılaştırmaya, bir gurura, bir kaygıya dönüşür.',
      choices: [
        { t: 'Doğruyu söyle: “Yirmi sekiz bin dört yüz elli.”', to: 'i6b', set: 'rakam_dogru', guven: { anne: +1 } },
        { t: '“Otuz beşin üstünde anne.” Yuvarla. Biraz fazla.', to: 'i6b', set: 'rakam_sisir' },
        { t: '“Söylemem anne. Bu benim. Dayıma da söyleme.”', to: 'i6b', set: 'rakam_sakla', guven: { anne: -1, kaan: +1 } }] },

    i6b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Rakamı söylerken sesin titremiyor. Bunu kendin de fark ediyorsun. Bir ay önce bu masada kitabı çantana koyduğun sabah, sesin titrerdi.', 'rakam_dogru'],
      [N, 'Annen rakamı tekrar ediyor, yavaşça, dudaklarıyla. Sonra başını sallıyor. “İyi” diyor. “Tapudan iyi. Ama tapu kalıcı.” Sonra gülümsüyor; ilk kez “ama”sız bir gülümseme. “Aferin. Kendi emeğin.”', 'rakam_dogru'],
      [N, 'Annen gözlerini kocaman açıyor. “Otuz beş mi?” Telefonu çoktan elinde. Dayına yazıyor. Sevgi’ye yazıyor. Teyzeye yazıyor. Yalanın sesi bir telefonun tık tık tıklamasıyla yayılıyor; durduramıyorsun.', 'rakam_sisir'],
      [N, 'Baban sana bakıyor. Bir şey söylemiyor. Gazetesinin kenarına bir şey çiziyor. Sonra gazeteyi katlıyor. Göremiyorsun.', 'rakam_sisir'],
      [N, 'Annen sana bakıyor. Bakışında kırk yıllık bir merak var; çocukken cebinden çıkan her bozukluğun hesabını soran o bakış. Ama bu sefer bozukluk değil, bir hayat.', 'rakam_sakla'],
      [N, 'Annen bir süre susuyor. Sonra kalkıyor, helvanın tepsisini masanın ortasına itiyor. “Peki” diyor. “Senin. Haklısın.” Ama bileğindeki saati düzeltiyor, iki kez. Kırgın.', 'rakam_sakla'],
      ['baba', 'Hanım, bırak. Benim de ilk maaşımı kimse bilmezdi. Annem bile.', 'rakam_sakla'],
      [N, 'Yemekten sonra baban seni balkona çağırıyor. Ellerinde sarı, eski bir zarf. Kenarları yumuşamış, köşesi yırtılmış. Zarfın üstünde PTT’nin eski logosu.'],
      ['baba', 'Bunu kırk yıldır saklıyorum. Annen bilmiyor. Al bak.'],
      [N, 'Zarfın içinde ince, sararmış bir kâğıt. Bir bordro. 1983. Babanın adı, sicil numarası, bir rakam. Yanında katlanmış küçük bir kâğıt daha. Açıyorsun.'],
      [N, 'Bir karikatür. Kurşun kalemle. Genç bir postacı, bisikletin üstünde. Çantası açık. Çantasından mektuplar değil, kuşlar uçuyor. Onlarca kuş. Postacının yüzü gülüyor.'],
      [N, 'Kuşları görüyorsun. Gazete kenarlarındaki martılar. Babanın on altı yaşındaki hayali. Kırk yıllık bir zarfın içinde.', 'baba_cizim'],
      ['baba', 'İlk maaşımın gecesi çizdim. Bir daha bakmadım. Sana veriyorum. İlk maaşın hayırlı olsun. Kuşları sal. Benimkiler çantada kaldı.'],
      [N, 'Karikatürün köşesinde küçük harflerle bir imza: “R.” Babanın adının ilk harfi. Kırk yıl önce, bir gece, bir masada, bir lambanın altında atılmış bir imza. Bir daha hiçbir yere atılmamış.'],
      [N, 'Babanın sesi kısık. Balkondan aşağı, sokağın sarı lambasına bakıyor. Bir kedi çöp kutusunun kenarında. Bir araba geçiyor. Baban elini omzuna koyuyor, bir kez, sonra içeri giriyor.']],
      next: 'i7' },

    i7: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısına yakın. Yatağında, babanın karikatürü göğsünde. Postacı, bisiklet, kuşlar. Feride Hanım’ın bardağı masanda. Bir şeyin başı olsun, sonu değil.'],
      [N, 'Telefonunda üç konuşma açık. Üçünde de bugün bir şey oldu.'],
      [N, 'Kaan: Eminönü, kayısı, kalem. Yarın vapur. “Sen de geliyorsun. Bilmiş ol.”'],
      [N, 'Arda: yirmi dört yaş, iki tilki, Kaynak_K’nin altı rakamı. “Hep bilirdin.”'],
      [N, 'Defne: babasının eczanesi, kasanın altına bir zarf. Bugün sana bir şey yazmadı. Belki zarfı koydu, belki babası buldu.'],
      [N, 'Ve bir rakam: 19.50. Turnikenin hatırladığı saat. Tolga’nın unutmak istediği saat.', 'puantaj_bak'],
      [N, 'Ve bir rakam: 19.50. Nurten Abla’yla satır satır kapattığınız dosyada, Tolga’nın satırında.', 'puantaj_yardim'],
      [N, 'Kime teşekkür edeceksin bu gece? Kimin adını yazacaksın ilk?']],
      ipucu: 'Gecenin son mesajı, bir sonraki sabahın ilk bakışını belirler.',
      choices: [
        { t: 'Kaan’a: “Kayısılar için teşekkürler. Annem bayıldı.”', to: 'i8', set: 'tesekkur_kaan', guven: { kaan: +1 } },
        { t: 'Arda’ya: “İyi ki doğdun. Gerçekten.”', to: 'i8', set: 'tesekkur_arda', guven: { arda: +1 } },
        { t: 'Defne’ye: “Zarfı koydun mu? Baban buldu mu?”', to: 'i8', set: 'tesekkur_defne', guven: { defne: +1 } }] },

    i8: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Kaan’dan cevap bir dakika sonra geliyor: “Annene selam. Yarın dokuzda Karaköy iskelesi. Vapur dokuz yirmi. Geç kalma. Ve... iyi geceler.” Kaan Bey ilk kez iyi geceler yazdı. Noktayla.', 'tesekkur_kaan'],
      [N, 'Arda’dan cevap hemen geliyor: “Gerçekten iyi ki doğmuşum. Bugün anladım.” Sonra bir mesaj daha: klavyeyle çizilmiş iki kulak ve bir pasta.', 'tesekkur_arda'],
      [N, 'Defne’den cevap biraz gecikiyor: “Koydum. Buldu. Bir şey demedi. Kasayı kapatıp beni aradı ve yalnızca ‘Akşam yemeğe gel’ dedi. Üç aydır demiyordu.” Sonra: “Teşekkür ederim. Sormana.”', 'tesekkur_defne'],
      [N, 'Telefonu yastığın yanına koyuyorsun. Tavanın köşesinde, perdenin arasından sızan sokak lambasının ışığı. Karşı apartmanda bir çocuk odasının gece lambası: bir ay, bir yıldız. Babanın kuşları göğsünde, kâğıdın hışırtısı nefesinle kalkıp iniyor.'],
      [N, 'Yarın vapur. Kadıköy. Kaan, Defne, Tolga, kamera, yabancılar, çay. Bir de Feride Hanım’ın istediği gerçek yüzler. Senin gerçek yüzün hangisi? Annenin sofrasındaki mi, Kaan’ın masasındaki mi, Arda’nın tezgâhının önündeki mi?'],
      [N, 'Telefonu bırakmak üzereyken bir arama geliyor. Bilinmeyen bir numara değil. Ofis rehberinde kayıtlı: “Nurten Abla (muhasebe).” Saat on iki on dört.'],
      [N, 'Nurten Abla gece yarısı aramaz. Yirmi altı yıldır kimseyi gece yarısı aramamıştır. Bunu biliyorsun, çünkü Nurten Abla anlatmıştı: “Gece arayan ya ölüm haberi verir ya da borç ister.”'],
      [N, 'Açıyorsun. Nurten Abla’nın sesi titrek, alçak. Arkada bir televizyon, sonra bir kapı kapanıyor; televizyon susuyor.'],
      ['nurten', 'Uyandırdım mı? Kusura bakma. Ama başka kime söyleyeceğimi bilemedim. Akşam eve geldim, çantamı açtım. Çekmecemin anahtarı yeleğimin cebinde değil.'],
      [N, 'Bir sessizlik. Nurten Abla nefes alıyor. Bir lokum kutusunun kapağının açılıp kapandığını duyuyorsun.'],
      ['nurten', 'Ofise döndüm. Bekçiyle. Çekmecem kilitli. Ama içi boş. Puantaj dosyası yok. Mavi dosya. Bu ayın dosyası. Turnike kayıtları, mesai beyanları, hepsi. Yirmi altı yılda bir kez bile kaybolmadı.'],
      [N, 'Nurten Abla’nın sesi kırılıyor. Sonra toparlanıyor.'],
      ['nurten', 'Ben bir şey demiyorum. Ama bugün o dosyayı bir tek sana gösterdim. Bir de, sen giderken, Tolga masama geldi. Lokum istedi. Ben mutfağa gittim, kutu boştu diye. İki dakika. Bilmiyorum. Bilmiyorum {evlat}, bilmiyorum.'],
      [N, 'Tolga. Lokum. İki dakika. Nurten Abla bunu söylerken kendi sözlerinden korkuyor gibi; her kelimeyi bir kez söyleyip geri almak ister gibi. Yirmi altı yıllık bir masa arkadaşı. Bir abi.'],
      [N, 'Bugün o dosyayı gördün. Satır satır. Şimdi o dosya yok. Kimin aklında kaldı? Senin. Nurten Abla’nın. Bir de dosyayı alanın.', '!bordro_al'],
      [N, 'Bugün o dosyaya bakmadın. Bordronu alıp çıktın. Şimdi o dosya yok ve içinde ne olduğunu hiç bilmeyeceksin. Belki.', 'bordro_al'],
      [N, 'Nurten Abla sana ne diyeceğini bilemiyor. Sen de ona. Telefonun öbür ucunda bir lokum kutusu kapanıyor. Gece yarısını on dört geçiyor. Yarın sabah dokuz yirmide bir vapur kalkacak ve o vapurda herkes olacak.']],
      son: true,
      gelecek: 'Gelecek bölüm: Vapur. Kadıköy’e giden bir vapur, sokakta çay içen yabancılar, kayıp bir mavi dosya ve Arda’nın açtığı bir klasörde, bir fotoğrafın köşesinde, kulpu yapıştırılmış bir kupa.' }
  }
};
