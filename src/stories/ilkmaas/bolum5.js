import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 5: "Turnikedeki Saat"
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
    i0: { set: 'ofis', bolum: 'Bölüm 5 · Turnikedeki Saat', on: ['selma', 'kaan', 'tolga', 'defne'], lines: [
      [N, 'Selma Hanım’ın kapısı tam kırk iki dakika kapalı kalıyor ve o kırk iki dakika boyunca ofiste kimse tek harf yazmıyor. Sonra kapı açılıyor ve Kaan çıkıyor; elinde kırmızı kalemi yok.'],
      [N, 'Kırk iki dakikayı saydın; herkes saydı. Saat on biri yedi geçe kapının kolu dönüyor, kilit açılıyor ve aralıktan önce Brif’in başı, sonra Kaan’ın omzu uzanıyor. Kedi her zamanki gibi haberi önden getiriyor.'],
      [N, 'Kaan’ın yüzü sakin; fazla sakin, bir şey olmuş da olmamış gibi davranan bir sakinlik. Masasına yürüyüp oturuyor, laptopunu açıp ekrana bakıyor ve hiçbir şey yazmıyor.'],
      [N, 'Selma Hanım terlikleri ayağında, gözlüğü başında, kapının eşiğinde duruyor ve ofise bir öğretmenin dağılmış bir sınıfa baktığı gibi bakıyor.'],
      ['selma', 'Kaan dosyada kalıyor. Ama bundan sonra Yalınkat’la ilgili her toplantıya ben de gireceğim. Herkesin bilmesi gerekiyor. Ve şunu da bilin: kavanoz imzasız kâğıt içindir. Fikir içindir. İmzasız suçlama için değil.'],
      [N, 'Selma Hanım bunu söylerken kimseye bakmıyor, ama ofisteki herkes bir an kendine bakıyor. Tolga kupasını masaya bırakıyor, tık; Nurten Abla gözlüğünü düzeltiyor; Defne’nin kalemi kâğıdın üstünde donup kalıyor.'],
      [N, 'Dün gece ipi Kaan’a bağlamıştın ve panonun arkasında, örtünün altında hâlâ bağlı. Kaan bunu bilmiyor; ama sen biliyorsun ve yüzüne bakamıyorsun.', 'supheli_kaan'],
      [N, 'Dün gece ipi Tolga’ya bağlamıştın. Şimdi Tolga Kaan’ın masasına gidip elini omzuna koyuyor ve bir şey fısıldıyor; Kaan omzunu çekmiyor, ama bir yaprak gibi bir milim kıpırdıyor.', 'supheli_tolga'],
      [N, 'Tolga’ya, Selma’nın Kaan’dan şüphelendiğini lahmacun masasında kendi ağzınla söylemiştin. Bu sabahki kâğıt o sözden on sekiz saat sonra kavanozdaydı. Tesadüf mü? Bu ofiste tesadüfler bile mesai yazıyor.', 'tolga_yalan'],
      [N, 'Defne başını eğmiş ekranına bakıyor, ama ekranda hiçbir şey açık değil; yalnızca masaüstü fotoğrafı: bir eczane vitrini ve camda, elinde şeker kavanozu tutan on yaşında bir kızın yansıması.'],
      [N, 'Nurten Abla lokum kutusunu açıyor, kapatıyor, yeniden açıyor ve kimseye uzatmıyor. Bu da bir ilk; Kavanoz tarihine geçecek bir lokum grevi.'],
      [N, 'Selma Hanım odasına dönüp kapıyı aralık bırakıyor. Bu onun “kapım açık” deme biçimi; ama kimse o aralıktan girmeye gönüllü değil.'],
      [N, 'Kaan’ın ekranı kararmış ve ekran koruyucu devreye girmiş: Haliç’in fotoğrafı. Kaan ekrana değil, ekrandaki Haliç’e, ondan da öteye, pencerenin dışındaki gerçek Haliç’e bakıyor.']],
      ipucu: 'Bir insanın en yalnız anı, herkesin ona baktığı andır. Kime yaklaşacağın, kimden uzak duracağın bugün herkes tarafından görülecek.',
      choices: [
        { t: 'Kaan’ın masasına git. Bir bardak çay bırak, tek kelime etmeden.', to: 'i0b', set: 'kaana_git', guven: { kaan: +1 } },
        { t: 'Ona alan bırak. Kendi işine dön.', to: 'i0b', set: 'kaan_bosluk' },
        { t: 'Selma Hanım’ın aralık kapısını çal. “Neye karar verdiniz?”', to: 'i0b', set: 'selmaya_sor', guven: { kaan: -1 } }] },

    i0b: { set: 'ofis', on: ['kaan', 'selma'], lines: [
      [N, 'Mutfağa gidip kırık ocaktan iki ince belli bardak dolduruyorsun ve birini Kaan’ın klavyesinin yanına bırakıyorsun. Kaan sana bakmadan bardağı iki eliyle kavrıyor; parmak uçları kırmızı, kalem yok ama izi kalmış.', 'kaana_git'],
      [N, 'Masana dönerken telefonun titriyor; Kaan bir metre öteden yazmış: “Teşekkür ederim. Akşam anlatırım. Burada değil.” Bir metrelik mesafe için bayağı resmi bir yazışma.', 'kaana_git'],
      [N, 'Ekranına dönüyorsun: Yalinkat_Final_Taslak, başlıkta hâlâ “Baştan.” Kaan’ın masasından bir saat hiç ses gelmiyor, sonra ilk kez klavye sesi duyuluyor; önce hızlı ve öfkeli, sonra durgun.', 'kaan_bosluk'],
      [N, 'Öğleye doğru Kaan masanın yanından geçerken bir an durup ekranına bakıyor. Bir şey söylemiyor, ama masaya küçük, katlanmış bir kâğıt bırakıyor. Açıyorsun: “Akşam. Burada değil. K.”', 'kaan_bosluk'],
      [N, 'Kapıyı çalıyorsun ve Selma Hanım içeri çağırıyor. Masasının arkasında, kucağında Brif, sana uzun uzun bakıyor.', 'selmaya_sor'],
      ['selma', 'Ona inandım. Cem Parlak onu yemeğe çağırmış, teklif etmiş, o reddetmiş. Kalemi masada unutmuş. Ama inanmam yetmez. Bu ofiste herkes kendi inanacağını seçecek. Sen de seç. Ama önce ona sor; bana değil.', 'selmaya_sor'],
      [N, 'Selma Hanım’ın odasından çıkarken Kaan’ın gözleri seni buluyor ve nereden geldiğini görüyor. Yüzünde bir şey kapanıyor; bir kapı, bir pencere, belki ikisi birden.', 'selmaya_sor'],
      [N, 'Sonra günler bir nehir gibi akıp gidiyor; iki hafta, ay sonuna doğru. Sabah simit, öğlen annenin araması, akşam Demlik’in ışığı. Final sunumuna dört hafta kaldı.']],
      next: 'i1' },

    i1: { set: 'ofis', on: ['kaan', 'defne', 'tolga', 'selma'], lines: [
      [N, 'Demlik’in panosu bomboş; Kaan bütün eski kâğıtları söküp Mezarlık’a göndermiş. Ortada yalnızca bir kâğıt kalmış, kırmızı değil siyah tükenmezle yazılmış: “Baştan.”'],
      [N, 'Kaan’ın elinde yeni, siyah bir kalem var; kırmızı kalem artık cebinde değil. Nerede? Kimse sormuyor, ama herkes merak ediyor.'],
      [N, 'Selma Hanım söz verdiği gibi masanın başında; terlikleri ayağında, önünde bir fincan kahve. Konuşmuyor, dinliyor; bundan sonra bütün toplantılarda böyle oturacak, sessiz bir hakem gibi.'],
      ['kaan', 'Feride Hanım bir şey dedi: sizinki daha derin, onlarınki parlak ve boş. Demini bekle bizimdi. Parlak onu çaldı ama giydiremedi. Şimdi ne yapacağız? Aynı fikri derinleştirip mi gideceğiz, yoksa yepyeni bir şeyle mi?'],
      ['tolga', 'Yenisi. Çalınan fikir kirlenmiş fikirdir. Feride Hanım bir daha görünce aklına Parlak gelir. Ben yeni bir şey düşündüm: “Çayın Saati.” Her saatin bir çayı var. Sabah, öğle, gece yarısı. Yeni, temiz, bizim.'],
      [N, 'Tolga kâğıdını panoya iğneliyor; el yazısı yuvarlak ve kalın, köşede küçük bir T. Kupası elinde, gövdesinden tutuyor.'],
      ['defne', 'Ben farklı düşünüyorum. Feride Hanım ilk gün şunu dedi: gençler çayı annelerinin içeceği sanıyor. Biz ona annesinin çayını değil, kendi çayını vermeliyiz. “Annenin çayı değil. Senin çayın.” Bir kuşak hikâyesi.'],
      [N, 'Defne’nin kâğıdı pembe bir yapışkan not; panonun öbür ucuna yapıştırıyor. Küçük ama dimdik duruyor, tıpkı sahibi gibi.'],
      [N, 'Panoda üç kâğıt var: Kaan’ın siyah kalemle yazdığı “Baştan”, Tolga’nın T’li kâğıdı ve Defne’nin pembe notu; aralarında da bir boşluk, senin boşluğun. Bu sabah çantana koyduğun Feride Hanım’ın bardağını masaya bırakıyorsun ve ince beli ışıkta parlıyor.'],
      [N, 'Kaan sana dönüyor, herkes dönüyor. Selma Hanım kahvesinden bir yudum alıp fincanı sessizce tabağına bırakıyor.'],
      ['kaan', 'Senin fikrindi. Demini bekle. Sen söyle. Ölü mü, yaşıyor mu?'],
      [N, 'Demini bekle. Feride Hanım’ın bardağı masada duruyor: bir şeyin başı olsun, sonu değil. Ama Tolga haklı olabilir, çalınan bir fikir kirlenir mi? Defne de haklı olabilir; belki başka bir kapı var.'],
      [N, 'Defne’yle ortaksınız ve pembe notu sana bakıyor. Ama ortak olmak aynı fikri savunmak mı demek?', 'ittifak'],
      [N, 'Selma Hanım’ın önünde Defne’nin sırrını anlatmıştın ve Defne o günden beri seninle yalnızca iş konuşuyor. Pembe not panoda, ama yüzü sana dönük değil.', 'selma_ozan']],
      ipucu: 'Final sunumunda ne anlatacağını bugün seçiyorsun. Her fikrin bir sahibi var; seçtiğin fikir, kimin yanında durduğunu da söyleyecek.',
      choices: [
        { t: '“Yaşıyor. Demini bekle. Bu sefer kimsenin çalamayacağı kadar derin.”', to: 'i1b', set: 'konsept_koru', guven: { kaan: +1 } },
        { t: '“Tolga abi haklı. Çayın Saati. Temiz bir sayfa.”', to: 'i1b', set: 'konsept_yeni' },
        { t: '“Defne’ninki. Annenin çayı değil, senin çayın. Bekleyişi de içine alır.”', to: 'i1b', set: 'konsept_defne', guven: { defne: +2 } }] },

    i1b: { set: 'ofis', on: ['kaan', 'defne', 'tolga', 'selma'], lines: [
      [N, 'Kaan siyah kalemi alıp “Baştan” kelimesinin üstünü çiziyor ve altına yazıyor: “Demini bekle. Derin.” Sonra sana bakıyor; dudağının kenarı iki haftadır ilk kez kıpırdıyor.', 'konsept_koru'],
      ['tolga', 'Peki, peki. Ben bir şey demiyorum. Ama bu sefer kâğıda basmayalım çocuklar. Kimse basmasın. Ben de basmam.', 'konsept_koru'],
      [N, 'Tolga “ben de basmam” derken gülüyor ve herkes gülüyor. Selma Hanım gülmüyor.', 'konsept_koru'],
      [N, 'Tolga elini masaya vuruyor ve kupası zıplıyor. “İşte!” diyor. “Çırak bilir!” Kaan bir süre sana bakıp başını sallıyor. “Peki. Çayın Saati.” Siyah kalemle, ince ve eğik harflerle yazıyor.', 'konsept_yeni'],
      [N, 'Defne pembe notunu panodan söküp katlıyor ve cebine koyuyor; sana bakmıyor.', 'konsept_yeni'],
      [N, 'Defne’nin yüzü bir an aydınlanıp kızarıyor. Kaan pembe notu panonun ortasına taşıyor ve yanına kendi el yazısıyla ekliyor: “Senin çayın. Senin beş dakikan.”', 'konsept_defne'],
      [N, 'Tolga kendi kâğıdını söküp gülümsüyor. “Gençler kazandı” diyor ve kâğıdı katlayıp defterinin arasına koyuyor. Gülümsemesi yerinde, ama elleri defteri biraz fazla sıkı kapatıyor.', 'konsept_defne'],
      ['selma', 'Karar verildi. Dört hafta. Bu sefer her şey dijitalde. Her şey Kaan’ın bilgisayarında, şifreli. Kimse basmayacak. Yazıcının misafir girişini bugün kapattırıyorum.'],
      [N, 'Selma Hanım kalkıp kapıda dönüyor. “Bir de” diyor. “Cuma maaş günü. İlk maaşınız stajyerler. Nurten Hanım’a uğrayın, bordronuzu alın. Ve bir şey daha: harcamayın hepsini. Ama biraz harcayın.”'],
      [N, 'Cuma. İlk maaş. Takvim bir anda kapı gibi açılıyor. Annenin KPSS kitabını çantana koyduğu sabah bu cumaya otuz bir gün vardı; şimdi üç gün var. Otuz bir günün yirmi sekizi nasıl geçti, kimse bilmiyor.']],
      next: 'i1c' },

    i1c: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Perşembe akşamı, maaştan bir gün önce. Hanın kapısından çıkarken Tolga arkandan yetişiyor; kupası çantasında, çantanın ağzından kırmızı harfler görünüyor: EN İYİ ABİ.'],
      ['tolga', 'Tramvaya mı? Ben de oradan. Yürüyelim. Yaşlı adamın yalnız yürümesi kötü, düşüncelere dalar.'],
      [N, 'Karaköy’ün akşamı: balıkçılar tezgâhlarını yıkıyor ve sular kaldırıma akıyor, bir meyhanenin önünde garsonlar masaları sokağa diziyor, her masaya bir rakı bardağı ve bir buz kovası.'],
      [N, 'Tolga yürürken eski günleri anlatıyor. Selma Hanım’ın ilk ofisi bir bodrum katıymış ve kavanoz o zamanlar bir turşu kavanozuymuş; Nurten Abla ilk yıl maaşları zarfla dağıtır, zarfların üstüne birer lokum koyarmış. Kavanoz’un kuruluş efsanesi bile turşu ve lokum kokuyor.'],
      ['tolga', 'Bir de ben bir yıl ayrıldım, bilir misin? On yıl önce. Parlak’a gittim. Yalınkat’ı kazandıktan sonra, plaketi aldıktan sonra. Cem beni çağırdı, maaşımı ikiye katladı. Bir yıl dayandım. Orada herkes hızlıydı. Hızlı olan kazanır, derlerdi. Ben de hızlandım.'],
      [N, 'Tolga gülüyor ama gülüşü kısa kesiliyor. Tepenizden bir martı çığlık atarak geçiyor.'],
      ['tolga', 'Sonra Selma aradı. “Dön” dedi. “Kavanoz seni bekliyor.” Döndüm. Maaşımın yarısına. Herkes deli dedi. Deliydim. Ama bak, on dört yıl. Kavanozdan sonra en eski şey benim.'],
      [N, 'On yıl önce Parlak. Tolga bunu saklamadan, kendi ağzıyla anlatıyor. Bir suçlunun anlatacağı şey mi bu? Yoksa tam da bir suçlunun saklayamayacağı kadar bilinen bir şey mi?'],
      [N, 'Tolga’nın Parlak geçmişini belki bir gün Kaan’dan da duyacaksın; şimdi ilk ağızdan duyuyorsun.', '!plaket_gor'],
      [N, 'Plaketi görmüştün: 2015, Yalınkat. Tolga şimdi hikâyenin devamını anlatıyor; plaketi almış ve karşı tarafa geçmiş.', 'plaket_gor'],
      [N, 'Ozan’ın sözleri aklında: Cem Parlak o gece telefonda biriyle konuşmuş. “Sen hep aynısın, on yıl önce de böyleydin.”', 'ozan_bulus'],
      [N, 'Tramvay durağına geliyorsunuz. Tolga durup çantasını omzunda düzeltiyor ve sana dönüyor; yüzünde bir abi yumuşaklığı, bir de yorgunluk.'],
      ['tolga', 'Yarın maaş. İlk maaş. Bir şey söyleyeyim mi? Bu iş seni yer, çırak. Yirmi yıl sonra bir köprüde martılara simit atarsın. Kızına okul parası yetiştirirsin. Kimse senin plaketine bakmaz. Ama yine de yaparsın. Neden biliyor musun?'],
      [N, 'Tolga cevabı beklemiyor. Tramvay gelip kapılarını açıyor; Tolga binmiyor, seni bekliyor.']],
      ipucu: 'Tolga bir soru sordu ama cevabı kendinde. Sen ona ne soracaksın? Bazı sorular bir adamın yüzünü açar, bazıları kapatır.',
      choices: [
        { t: '“Neden döndün abi? Gerçekten neden?”', to: 'i1d', set: 'tolga_gecmis', guven: { kaan: +1 } },
        { t: '“Kızın nasıl? Milano’dan haber var mı?”', to: 'i1d', set: 'tolga_kizi', guven: { defne: +1 } },
        { t: '“Neden abi?” Gülümse, tramvaya bin.', to: 'i1d', set: 'tolga_neden', guven: { anne: +1 } }] },

    i1d: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Tolga bir an duruyor; tramvayın kapıları kapanıp tramvay gidiyor ve ikiniz durakta kalıyorsunuz. Tolga gözlerini kısıyor, sanki uzakta bir şey görmeye çalışıyor.', 'tolga_gecmis'],
      ['tolga', 'Çünkü orada kimse bana abi demedi. Bir yıl boyunca. Herkes Tolga Bey dedi. Bir de... bir şey oldu. Bir fikir. Başkasının fikri. Ben getirdim. Bir yerden. Söylemeyeyim. Eski hikâye.', 'tolga_gecmis'],
      [N, 'Tolga cümlesini yarıda bırakıp gülüyor ve elini omzuna vuruyor. “Eski hikâye” diyor bir daha, ama gözleri gülmüyor. Sonraki tramvaya biniyor, sen binmiyorsun; pencereden el sallıyor.', 'tolga_gecmis'],
      [N, 'Tolga’nın yüzü bir anda yumuşuyor. Telefonunu çıkarıp bir fotoğraf gösteriyor: kıvırcık saçlı genç bir kız, elinde bir eskiz defteri, arkasında bir katedral.', 'tolga_kizi'],
      ['tolga', 'Elif. İkinci sınıf. Hocaları seviyormuş onu. Her ay bir fatura geliyor, ben her ay bir simit daha az alıyorum. Şaka. Almıyorum zaten, simitler Kavanoz’un. Kızım bilmez bunları. Bilmesin.', 'tolga_kizi'],
      [N, 'Tolga telefonu cebine koyarken eli bir an titriyor. Faturalar, simitler, bir babanın hesabı. Kafandaki panoya bir kâğıt daha iğneleniyor; adı: neden.', 'tolga_kizi'],
      [N, 'Gülümseyip “Neden abi?” diyorsun ve tramvaya biniyorsun; Tolga dışarıda kalıyor. Kapılar kapanırken cevabını camın arkasından söylüyor, dudaklarını okuyorsun ama tam çıkaramıyorsun: “Çünkü...” Gerisi tramvayın sesine karışıyor.', 'tolga_neden'],
      [N, 'Tramvay Eminönü’ne doğru kayarken telefonun titriyor. Tolga: “Çünkü başka bir şey bilmiyoruz çırak. İyi geceler. Yarın maaş simidi benden.”', 'tolga_neden'],
      [N, 'Eve giderken aklında bir cümle dönüp duruyor: hızlı olan kazanır. Bunu Parlak’ta öğrenmiş. Kavanoz’da ise herkes beklemeyi seçiyor, demini bekle. Peki Tolga hangisini seçti?']],
      next: 'i2' },

    i2: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Cuma sabahı, saat dokuz on dört. Telefonun titriyor ve bankadan bir mesaj düşüyor.'],
      [N, '“Hesabınıza 28.450,00 TL maaş ödemesi yapılmıştır.” Ekrana bakıyorsun, bir kez daha bakıyorsun; rakam değişmiyor. Yirmi sekiz bin dört yüz elli lira; kendi adına, kendi emeğinle, kendi hesabına. Bankanın uygulaması hiç bu kadar güzel görünmemişti.'],
      [N, 'Annene hemen söylemek istiyorsun. Numarasını bulup açıyorsun, sonra kapatıyorsun; akşam, yüzüne bakarak. İlk maaş telefonla söylenmez; bunu nereden biliyorsun, bilmiyorsun.'],
      [N, 'Merdivenin kırk üçüncü basamağında durup telefonu göğsüne bastırıyorsun. Bir an gülmek, bir an ağlamak istiyorsun. Seksen altı basamağın kalanını ikişer ikişer çıkıyorsun; maaş, asansörden hızlı.'],
      [N, 'Dövme stüdyosunun kapısı açık. İçeride saçları maviye boyalı bir kız birinin koluna kırlangıç çiziyor ve seni görünce el sallıyor. Her sabah buradan geçiyorsun, ilk kez el sallıyor; belki bugün yüzünde bir şey var.'],
      [N, 'Ofiste kimse bir şey söylemiyor ama herkes biliyor. Tolga simit poşetini sallıyor: “Maaş simidi! Bugün susamlı ve peynirli!” Defne kaşını kaldırarak sana bakıyor; o da almış. İkiniz birden gülüyorsunuz.'],
      [N, 'Nurten Abla bir yığın bordronun arkasında, gözlükleri burnunun ucunda, bir elinde kalem, öbür elinde lokum. Seni görünce kalemle masasının önündeki sandalyeyi gösteriyor; buyur, maaş tahtına otur.'],
      ['nurten', 'Gel bakalım. İlk maaş. Hayırlı olsun. İmzala şurayı. Bordron burada. Kesintileri sorma, ben de anlamıyorum, devlet anlıyor.'],
      [N, 'Bordro ince bir kâğıt: adın, sicil numaran, brüt, net, kesintiler. Altında küçük harflerle bir satır var: “Deneme süresi: 1/3.” Bir bölü üç. Kesirler hiç bu kadar tehditkâr olmamıştı.'],
      [N, 'Nurten Abla kalın, mavi, köşeleri yıpranmış bir dosyayı önüne çekiyor; kapağına elle yazılmış: “Puantaj. Bu ay.” Açınca içinden tablolar, saatler, isimler çıkıyor.'],
      ['nurten', 'Ay sonu. Söz vermiştim. Turnike kayıtları burada. Herkesin kartı. Kim kaçta girdi, kaçta çıktı. Bir de mesai yazanların yazdığı saatler. Ben ikisini karşılaştırırım. Yirmi altı yıldır.'],
      [N, 'Sana randevu vermişti; ay sonu gel, demişti. Geldin. Nurten Abla randevusunu hatırlıyor, gözlerinde bir parıltı var.', 'nurten_kayit'],
      [N, 'Selma Hanım’a taksi fişini söylemesini istemiştin ve Nurten Abla söylemiş. Şimdi sana borçlu gibi bakıyor; ya da ortağı gibi.', 'selmaya_git'],
      [N, 'Nurten Abla sayfaları çevirirken parmağı bir satırda duruyor. Dudakları sessizce bir şeyler sayıyor, sonra başını iki yana sallıyor: “Tövbe.”'],
      ['nurten', 'Yine. Her ay. Ben bir şey demiyorum ama... Neyse. Sen bordronu imzala. Bir de bu dosyayı kapatmama yardım edersen çok sevinirim; gözlerim artık eskisi gibi değil. Ya da al bordronu, git, maaşının tadını çıkar.']],
      ipucu: 'Bir dosyada sayılar, bir insanın gün içinde söylemediği şeyleri söyler. Nurten Abla sana bir şey göstermek istiyor; ama bunu sen istersen.',
      choices: [
        { t: '“Abla, perşembe akşamı, baskı gecesi. Kim kaçta çıkmış?”', to: 'i2b', set: 'puantaj_bak', delil: 'turnike', guven: { kaan: +1 } },
        { t: '“Yardım ederim Abla.” Dosyayı birlikte kapatın.', to: 'i2b', set: 'puantaj_yardim', delil: 'turnike', guven: { defne: +1 } },
        { t: 'Bordronu al. “Bugün maaş günü Abla, sayılara bakmayayım.”', to: 'i2b', set: 'bordro_al', guven: { anne: +1 } }] },

    i2b: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Nurten Abla sayfayı perşembeye çeviriyor ve parmağını tablonun satırlarında gezdiriyor.', 'puantaj_bak'],
      [N, 'Nurten Abla sana tabloyu okumayı öğretiyor: soldaki sütun turnike, sağdaki sütun mesai beyanı. Satır satır ilerleyip perşembeye geliyorsunuz.', 'puantaj_yardim'],
      ['nurten', 'Selma: on sekiz sıfır iki çıkış. Ben: on dokuz otuz bir. Defne: yirmi bir otuz dört. Sen: yirmi bir otuz beş. Kaan: yirmi iki otuz yedi. Tolga...', '!bordro_al'],
      [N, 'Nurten Abla’nın parmağı Tolga’nın satırında duruyor. Turnike: 19.50. Mesai beyanı: 19.00 ile 22.00 arası. Üç saat fazla mesai, Tolga’nın kendi el yazısı ve imzasıyla.', '!bordro_al'],
      ['nurten', 'Gördün mü? Yedi elli çıkmış, on’a kadar yazmış. Her ay böyle bir şey. Kızı Milano’da, para lazım, anlarım. Ama bu yalan. Ben bir şey demiyorum. Her ay düzeltirim, her ay yine yazar.', '!bordro_al'],
      [N, 'Nurten Abla bunu söylerken sızıntıyı hiç düşünmüyor; onun için bu bir mesai, bir para meselesi. Ama senin aklında başka bir şey var: Tolga ofisten 19.50’de çıktı, basılı kopyalar 19.42’de çıktı. Sekiz dakika.', '!bordro_al'],
      [N, 'Ve şimdi kâğıt diyor ki Tolga saat 22.00’ye kadar burada olduğunu yazmış. Neden? Para için mi, yoksa biri o gece nerede olduğunu sorarsa diye mi?', '!bordro_al'],
      [N, 'İpi Tolga’ya bağlamıştın; panonun arkasında, örtünün altında o ip sanki biraz daha geriliyor.', 'supheli_tolga'],
      [N, 'İpi Kaan’a bağlamıştın. Kaan 22.37’de çıkmış, son çıkan o. Bu bir şey kanıtlamaz; ama bu sabah, bu kâğıdın önünde, ip biraz gevşiyor gibi.', 'supheli_kaan'],
      [N, 'Tablonun fotoğrafını çekmek istiyorsun, ama Nurten Abla elini kaldırıyor. “Fotoğraf yok” diyor. “Gördün, aklında. Bu kadar. Ben kimsenin maaşını kimseye göstermem.”', '!bordro_al'],
      [N, 'Bordronu alıp katlıyorsun. Nurten Abla başını sallayıp dosyayı kapatıyor, çekmecesine koyup kilitliyor ve anahtarı yeleğinin cebine atıyor.', 'bordro_al'],
      ['nurten', 'Doğru. Maaş günü sayılara bakılmaz. Ben bakarım, sen bakma. Git, annene bir şey al. Annen sevinsin. Benimki sevinmezdi ama seninki sevinir.', 'bordro_al'],
      [N, 'Nurten Abla dosyayı çekmecesine koyup kilitliyor, anahtarı yeleğinin cebine atıyor. Sonra gözlerini kaldırıp ofise bakıyor: Tolga masasında, elinde kupası, sana bakıyor.', '!bordro_al'],
      [N, 'Tolga gülümseyip el sallıyor: “Maaş simidin masanda çırak!” Masanda bir simit ve katlanmış bir peçete var; peçetede Tolga’nın yuvarlak el yazısı: “İlk maaş insanın ilk yalnızlığıdır. Hayırlı olsun. T.”']],
      next: 'i3' },

    i3: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Öğle arası. Defne masanın kenarına oturmuş, telefonunda banka uygulaması açık; ekrana bakıp duruyor, sonra telefonu sana çeviriyor.'],
      ['defne', 'Biliyor musun, ilk işim ne olacak? Babama eczanenin kirasının bir ayını vereceğim. Hiçbir şey demeden. Zarfa koyup kasanın altına. Görünce ne yapacak bilmiyorum. Belki kızacak. Belki ağlayacak. İkisi de olur.'],
      [N, 'Defne’nin sesinde bir haftadır duymadığın bir şey var; belki para, belki yalnızca kendi kazandığı bir şeyin ağırlığı.'],
      [N, 'Defne gülüyor ama gözleri ıslak. Termosunu açıp iki kapağa çay döküyor; bugün içinde tarçın değil karanfil var. Maaş günü çayı, özel tarif.'],
      [N, 'Yirmi sekiz bin dört yüz elli lira ve aklında dönen bir liste: annenin her çarşı gezisinde kuyumcu camından baktığı ince bir altın bilezik, babanın gazete kenarları, kendi odan, ofis.'],
      [N, 'Babanın çizimleri: gazete kenarlarındaki martılar, bakanlar, futbolcular. Kırk yıldır kurşun kalem ve gazete kâğıdı; hiç gerçek bir defteri, gerçek bir kalemi olmamış.', 'baba_cizim'],
      [N, 'Annen sana bir ömür boyu saklama kabı hazırladı, her birinin üstünde sarı bir kâğıt: “Hepsini ye.” “Biri kimseye.” Hiçbiri “Biri senin için” demiyordu.'],
      [N, 'Bir de ofis. Tolga bugün simit aldı, geçen hafta lahmacun; Kaan çay getirdi, Nurten Abla lokum. Bu ofiste herkes birbirini besliyor. İlk maaşla bir sofra kurmak; bu da bir şey.'],
      [N, 'Bir de biriktirmek var: kendi kapın, kendi anahtarın, annenin kapısından çıkmak. Bunu kimseye söylemedin, ama aklının bir köşesinde hep kirada oturuyordu.'],
      ['defne', 'Sen? İlk maaşın ilk harcaması ne olacak? Hayatın boyunca hatırlayacaksın, bilmiş ol.']],
      ipucu: 'İlk maaş bir rakamdan fazlası; kime ilk teşekkür ettiğin, kimin hayatına ilk dokunduğun. Bazı hediyeler, verenin hiç bilmediği kapıları açar.',
      choices: [
        { t: 'Annenin yıllardır baktığı ince altın bileziği al.', to: 'i3b', set: 'maas_anne', guven: { anne: +2 } },
        { t: 'Babana gerçek bir çizim defteri ve kalem takımı al.', to: 'i3b', set: 'maas_baba', if: 'baba_cizim', guven: { anne: -1 } },
        { t: 'Bu akşam bütün ofise Köşe Kahve’de bir sofra kur.', to: 'i3b', set: 'maas_ofis', guven: { kaan: +1, defne: +1 } },
        { t: 'Hiçbir şey alma. Bir kenara koy. Kendi kapın için.', to: 'i3b', set: 'maas_biriktir', guven: { anne: -1 } }] },

    i3b: { set: 'sokak', on: ['kaan?kaana_git', 'kaan?kaan_bosluk'], lines: [
      [N, 'Eminönü, öğleden sonra; Mısır Çarşısı’nın arka sokakları. Baharat kokusu, kavrulan kahve, bir dükkânın önünde çuval çuval kuru incir; omuz omuza insanlar, poşetler, bağırışlar ve bir martı çığlığı.'],
      [N, 'Kuyumcunun camında, annenin her geçişte baktığı bilezik hâlâ duruyor: ince, sade, bir yerinde küçük bir yaprak motifi. Kuyumcu seni tanıyor; “Annen geçen hafta da baktı” diyerek bileziği kadife bir kutuya koyuyor.', 'maas_anne'],
      [N, 'Kutu avucunda küçük ama ağır; içinde annenin otuz yıllık bakışı var.', 'maas_anne'],
      [N, 'Bir kırtasiyenin en dibinde, tozlu bir rafta deri kaplı bir çizim defteri ve ahşap bir kutuda sertten yumuşağa on iki kurşun kalem buluyorsun. Yaşlı satıcı “Kime?” diye soruyor. “Babama” diyorsun. Adam gülümsüyor. “Geç başlayanlar en iyi çizenlerdir.”', 'maas_baba'],
      [N, 'Annene bir şey almadın ve bu akşam bunu fark edecek. Ama babanın gazete kenarları bir defter oluyor; buna değer mi? Bilmiyorsun. Kutuyu sıkı sıkı tutuyorsun.', 'maas_baba'],
      [N, 'Köşe Kahve’yi arayıp akşam için bütün kafeyi tuttun. Arda telefonda önce şaşırdı, sonra güldü. “Bütün ofis mi? Selma Hanım da mı? Terlikleriyle mi gelecek?” Belki.', 'maas_ofis'],
      [N, 'Hiçbir şey almıyorsun; rakam hesabında dokunulmadan duruyor. Çarşının arasında her vitrine bakıyorsun ama hiçbirine girmiyorsun. Bir hafiflik bu, bir de bir ağırlık; cüzdanın hiç bu kadar gururlu olmamıştı.', 'maas_biriktir'],
      [N, 'Çarşının çıkışında biri seni bekliyor: siyah ceket, eller cepte, bir baharatçının tezgâhına yaslanmış. Kaan. Sana bakmadan bir torba kuru kayısı tartıyor.'],
      ['kaan', 'Akşam demiştim. Ama akşam herkes olacak. Şimdi kimse yok. Yürüyelim mi? Burada kimse bizi tanımaz. Herkes baharata bakıyor.'],
      [N, 'Kaan’ı ofis dışında görmek tuhaf. Güneşte yüzü daha genç, gözlerinin altındaki morluk daha belirgin. Bir baharatçı ona bir avuç leblebi uzatıyor, Kaan teşekkür edip birini ağzına atıyor. Kaan Bey leblebi yiyor; bunu kimse bilmez, kimse de inanmaz.'],
      [N, 'Yürüyorsunuz. Yeni Cami’nin avlusunda güvercinler var, bir çocuk onlara yem atıyor, bir dilenci yere oturmuş. Kaan bir banka oturup kayısı torbasını aranıza koyuyor.'],
      ['kaan', 'Kalem. Sana anlatmam lazım. Salı. Cem Parlak beni yemeğe çağırdı. Kreatif direktörlük teklif etti. Maaşımın iki katı. Reddettim. Kalkarken kalemimi masada unuttum. Çarşamba kargoyla geri geldi. İçinde bir not: “Teklif açık. C.” Nurten Abla teslim aldı kargoyu.'],
      [N, 'Kaan bir kayısıyı ikiye bölüp yarısını sana uzatıyor; gözleri kayısıda.'],
      ['kaan', 'O fotoğrafı Cem çekti, hikâyesine koydu. Beni yakmak için. Ya da beni oraya çekmek için. Bilmiyorum. Ama birisi o fotoğrafı görüp, bastırıp, kavanoza attı. Cem’in hikâyesini kim takip eder bu ofiste? Ben etmem. Selma etmez. Kim eder?'],
      [N, 'Bunu sana cumartesi yarım anlatmıştı; bugün eksik parçayı da koydu: kargo, not, C.', 'kaan_sor_geri'],
      [N, 'Menemen için annesine o mesajı göndermişti. Gitti mi? Sormak istiyorsun.', 'kaan_anne_git'],
      [N, 'Yağmurlu bir cumartesi sana ağabeyini anlatmış, bir adamın en kırılgan yerini göstermişti. Şimdi bir kalemi aynı sesle anlatıyor.', 'kaan_neden'],
      [N, 'Güvercinler havalanıyor ve bir çocuk arkalarından koşuyor. Kaan sana dönüp bekliyor.']],
      ipucu: 'Bir açıklama, dinleyenin kulağında ya bir kapı ya bir duvar olur. Ama bir soru, bazen her ikisinden de fazlasını açar.',
      choices: [
        { t: '“İnanıyorum.” Kayısının yarısını al.', to: 'i4', set: 'kalem_inan', guven: { kaan: +1 } },
        { t: '“Cem’in hikâyesini Tolga takip ediyor olabilir mi? On yıl önce birlikte çalışmışlar mı?”', to: 'i4', set: 'kalem_sor', guven: { kaan: +1, defne: +1 } },
        { t: '“Bunu bana neden şimdi anlatıyorsun? Selma’dan sonra?”', to: 'i4', set: 'kalem_suphe', guven: { kaan: -1 } }] },

    i4: { set: 'sokak', on: ['kaan'], lines: [
      [N, 'Kayısının yarısını alıyorsun. Kaan önce sana, sonra yere bakıyor; omuzları iniyor, iki haftadır taşıdığı bir yük bir an yere değiyor.', 'kalem_inan'],
      ['kaan', 'Sağ ol. Bunu bekliyordum ama beklemiyordum da. İkisi aynı anda olabiliyormuş.', 'kalem_inan'],
      [N, 'Kaan’ın kaşları çatılıyor ve bir süre bir şey söylemiyor. Sonra yavaşça başını sallıyor.', 'kalem_sor'],
      ['kaan', 'Tolga on yıl önce Parlak’taydı. Bir yıl. Sonra buraya döndü. Kimse sebebini bilmez. Selma bilir belki. Ama Tolga... Tolga bu ofisin abisi. Nasıl düşünürüm bunu? Düşünmemem gerekir. Düşünüyorum.', 'kalem_sor'],
      [N, 'Tolga on yıl önce Parlak’taydı. Ozan’ın sözleri: “Sen hep aynısın, on yıl önce de böyleydin.” Kafanın içindeki panoda iki kâğıt birbirine yaklaşıyor.', 'kalem_sor'],
      [N, 'Kaan’ın yüzü kararıyor ve kayısıyı torbaya geri koyuyor. “Selma’dan sonra, çünkü Selma’ya anlatmak zorundaydım” diyor. “Sana anlatmak zorunda değildim. İstedim. Farkı göremiyorsan...” Cümlesini bitirmiyor.', 'kalem_suphe'],
      [N, 'Ayağa kalkıyor. “Haklısın ama” diyor, sesi yumuşayarak. “Şüphelenmen lazım. Herkesten. Benden de. Ben de senin yerinde olsam şüphelenirdim.”', 'kalem_suphe'],
      [N, 'Başının üstünde tablasıyla bir simitçi önünüzden geçiyor. Kaan elini kaldırıp iki simit alıyor ve birini sana uzatıyor. “Tolga’nınkiler kadar iyi değil” diyor. “Ama bunu ben aldım.”'],
      [N, 'Eminönü’nün üstüne öğleden sonranın ışığı düşüyor; vapurlar iskelelere yanaşıp ayrılıyor. Kaan saatine bakıyor.'],
      ['kaan', 'Yarın Kadıköy’e geçiyoruz. Ekiple. Vapurla. Sokakta gençlerle konuşacağız, çay içireceğiz, kameraya kaydedeceğiz. Feride Hanım gerçek yüzler istiyor. Sen de geliyorsun. Bilmiş ol.'],
      [N, 'Kaan bir an susuyor. Ayağının dibine bir güvercin konup simit kırıntısı arıyor ve Kaan ayakkabısının ucuyla kırıntıyı ona doğru itiyor; yüzünde ofiste hiç görmediğin bir sakinlik var.'],
      [N, 'Kaan kayısı torbasını sana bırakıyor. “Annene” diyor. “İlk maaşın şerefine. Benden.” Sonra siyah ceketiyle kalabalığın, baharat kokusunun ve güvercinlerin içinde kayboluyor.'],
      [N, 'Telefonun titriyor. Arda: “Bugün kafede bir şey var. Kimseye söyleme. Benim doğum günüm. Yirmi dört. Kimse bilmiyor. Sen biliyorsun. Hep bilirdin.”']],
      next: 'i5' },

    i5: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve’de akşamüstü. Güneş tuğla duvarlara yandan vuruyor; duvarlar kızıl, toz zerreleri ışıkta asılı. Kafe yarı boş, tezgâhta önlüğüyle Arda bir bardağa bir şey çiziyor.'],
      [N, 'Bütün kafe ofise ayrılmış. Masalar birleştirilip kâğıt örtülerle kaplanmış; Arda sabahtan beri hazırlanıyor, ortada ince belli çay bardakları, her birinin altında bir peçete, her peçetede bir tilki. Tilki enflasyonu var.', 'maas_ofis'],
      [N, 'Arda seni görünce kalemi bırakıp bardağı uzatıyor. Bu sefer üstünde iki tilki var; biri ötekine, üstünde sayılamayacak kadar küçük yirmi dört mum olan bir pasta uzatıyor.'],
      ['arda', 'Kendime çizdim. Kimse çizmez diye. Gülme. Doğum günlerini sevmem, bilirsin. Ama bu yıl farklı. Bu yıl bir şey olsun istedim.'],
      [N, 'Arda’nın doğum günlerini hatırlıyorsun: Eskişehir’de bir yurt odası, bir mum, bir dilim pastane keki. Onu da sen almıştın, iki yıl üst üste. Üçüncü yıl yoktun.'],
      [N, 'Geçen pazar annenin kekini götürmüştü. Saklama kabı tezgâhın altında, yıkanmış, kurulanmış; sarı kâğıdı hâlâ kapağında: “Hepsini ye.”', 'arda_iceri'],
      [N, 'Geçen pazar onu kapıdan geri göndermiştin. Arda bundan hiç söz etmiyor; ama kimse bilmezken bugün sana mesaj atan ilk kişi o.', 'arda_gonder'],
      [N, 'Geçen pazar merdivende konuşmuştunuz; otogarda neden gelmediğini anlatmıştı. Bugün yüzünde, söylenmiş bir şeyin hafifliği var.', 'arda_merdiven'],
      ['arda', 'Bir de şunu söyleyeyim, sonra doğum günüme dönelim: Kaynak_K’nin şifresi bir tarih. Altı rakam. Bir hafta daha. Belki iki. Dikkatli olmalıyım. Ama yakınım.'],
      [N, 'Kafeye bir müşteri giriyor ve Arda sipariş hazırlarken sırtı sana dönük. Omuzları iki yılda genişlemiş, ama önlüğün ipini bağlayışı aynı: iki kez dolayıp bir fiyonk. Eskiden o fiyonku sen çözerdin, şakasına.'],
      [N, 'Arda bunu söyledikten sonra bir çocuk gibi sırıtıyor ve kemirilmiş kalemini parmaklarında döndürüyor; kalemin ucunda yeni bir diş izi var.'],
      [N, 'Cebinde yirmi sekiz bin dört yüz elli liranın bir kısmı, önünde bir doğum günü ve Arda’nın gözleri, cevap bekleyen bir soru gibi.']],
      ipucu: 'Bir doğum günü bazen yalnızca bir gün; bazen iki yıllık bir aradan sonra açılan bir kapı. Ne kadar açık tutacağın sana kalmış.',
      choices: [
        { t: 'Tezgâhın arkasına geç. Bir mum bul, bir kurabiyeye dik. Şarkıyı söyle.', to: 'i5b', set: 'arda_kutla', guven: { arda: +2, kaan: -1 } },
        { t: 'Karşıdaki kırtasiyeden ona yeni bir kalem al. Kemirilmemiş.', to: 'i5b', set: 'arda_hediye', guven: { arda: +1 } },
        { t: '“İyi ki doğdun Arda.” Gülümse. Bardağını al.', to: 'i5b', set: 'arda_kisa' }] },

    i5b: { set: 'kafe', on: ['arda', 'kaan?maas_ofis', 'tolga?maas_ofis', 'defne?maas_ofis'], lines: [
      [N, 'Tezgâhın arkasına geçiyorsun; Arda şaşırıp geri çekiliyor. Kurabiye kavanozundan bir kurabiye, çekmeceden kafe sahibinin kızının partisinden kalma, pembe, yarısı erimiş bir mum buluyorsun ve çakmakla yakıyorsun.', 'arda_kutla'],
      [N, 'Şarkıyı söylüyorsun, sesin titriyor. Kafedeki iki müşteri katılıyor, sonra kasadaki kız. Arda mumun önünde, gözleri ıslak, gülüyor; üflemeden önce sana bakıp bir dilek tutuyor. Hangi dilek olduğunu biliyorsun.', 'arda_kutla'],
      [N, 'Mum sönüyor. Arda kurabiyeyi ikiye bölüp yarısını uzatıyor ve parmaklarınız değiyor; bu sefer arada bir santim yok.', 'arda_kutla'],
      [N, 'Karşı kaldırımdaki kırtasiyeden siyah, ince uçlu bir çizer kalemi alıyorsun. Arda kalemi kutusundan çıkarıp ucuna bakıyor ve bir bardağa bir çizgi çekiyor.', 'arda_hediye'],
      ['arda', 'Kemirilmemiş. Ne kadar dayanır sence? Bir hafta? Bunu kemirmeyeceğim. Söz. Bunu saklayacağım.', 'arda_hediye'],
      [N, 'Arda yeni kalemi önlüğünün cebine koyup eskisini tezgâhın altındaki bir kavanoza atıyor; kavanozda bir düzine kemirilmiş kalem var. İki yılın kalemleri; bir tür kemik müzesi.', 'arda_hediye'],
      [N, 'Arda yalnızca tek tarafıyla gülümsüyor. “Sağ ol” diyor ve bardağını uzatıyor; iki tilki, bir pasta. Bardağı alıp çıkıyorsun, kapının çanı arkandan çalıyor. Arkana bakmıyorsun, ama bardağı da atmıyorsun.', 'arda_kisa'],
      [N, 'Saat yedide kafe bütün ofisle doluyor: Nurten Abla örgüsüyle, Tolga simit yerine lahmacun poşetleriyle, Defne termosuyla, Kaan en son, elleri cebinde. Selma Hanım gerçekten terlikleriyle geliyor; kadife, lacivert, burnu yuvarlak. Arda’nın tahmini tuttu.', 'maas_ofis'],
      [N, 'Bardağını kaldırıyorsun ve herkes kaldırıyor. “İlk maaşa” diyorsun. Tolga “İlk yalnızlığa!” diye bağırıyor ve herkes gülüyor. Kaan gülmüyor, ama bardağını seninkine değdiriyor; cam ince bir ses çıkarıyor ve Arda tezgâhın arkasından o sesi duyuyor.', 'maas_ofis'],
      [N, 'Akşam karanlığında eve dönerken cebinde kalan para, avucunda bir bardak, aklında bir rakam var: 19.50. Bir de 22.00. Arasında iki saat on dakikalık bir yalan.']],
      next: 'i6' },

    i6: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kurtuluş’taki evin kapısını açtığında mutfaktan kızartma kokusu geliyor; annen ilk maaş gününü unutmamış. Masada en sevdiğin yemekler: içli köfte, mercimek çorbası ve üstüne tarçınla iki harf yazılmış bir tepsi irmik helvası: İ. M.'],
      [N, 'İlk Maaş. Annen bunu helvaya yazmış; muhtemelen dünyanın en lezzetli resmi belgesi. Baban gazetesinin arkasından gülümsüyor ve bıyığının altındaki gülüş bu sefer saklanmıyor.'],
      [N, 'Kadife kutuyu çantandan çıkarıp annenin tabağının yanına koyuyorsun. Annen kutuya bakıyor, elini uzatmıyor; sonra uzatıyor ve açıyor.', 'maas_anne'],
      [N, 'Annen bileziğe bakıyor, ağzını açıyor ama bir şey diyemiyor. Bileziği bileğine geçiriyor ve küçük yaprak lambanın ışığında parlıyor. Sonra kalkıp mutfağa gidiyor; musluğun sesi uzun süre kesilmiyor.', 'maas_anne'],
      ['baba', 'Ağlıyor. Bırak. Otuz yıldır o bileziğe bakıyordu. Ben alamadım. Sen aldın.', 'maas_anne'],
      [N, 'Ahşap kutuyu babana uzatıyorsun. Baban açınca on iki kalem, sertten yumuşağa, bir de deri defter çıkıyor; parmakları defterin kapağında geziniyor ve bir şey diyemiyor.', 'maas_baba'],
      [N, 'Annen mutfaktan dönüp önce kutuya, sonra babana, sonra sana bakıyor. “Defter mi?” diyor. “Kalem mi? Ne yapacak baban kalemle?” Baban gözleriyle soruyor: söyleyecek miyiz? Söylemiyorsunuz; daha değil.', 'maas_baba'],
      [N, 'Ofise sofra kurduğunu annen sabahki mesajdan biliyor; “Önce yabancılar” diye yazmıştı. Şimdi kaşığı elinde, helvanın başında sana bakıyor. “Bize de bir şey kalmış mı?”', 'maas_ofis'],
      [N, 'Bir şey almadın ve annen bunu yüzünden okuyor, ama bir şey demiyor. Tabağına bir kaşık helva koyuyor. “Biriktir” diyor. “İyi. Akıllı. Ev mi düşünüyorsun?” Sesi titremiyor, ama kaşığı bir kez fazla karıştırıyor.', 'maas_biriktir'],
      [N, 'Sofraya oturuyorsunuz. Annen içli köfteleri tek tek tabağına koyuyor, en büyüğünü, en kızarmışını seçerek. Baban çorbasını karıştırıyor ve kaşık kâsenin kenarına bir kez vuruyor; pencereden komşunun radyosundan eski bir şarkı geliyor.'],
      [N, 'Telefonun masada titriyor. Kuzen Sevgi: “İlk maaşın hayırlı olsun! Dayım söyledi. Ne aldın kendine?” Arkasından gülen bir yüz. Annen telefonu görüyor. “Herkes biliyor” diyor. “Bu ailede sır durmaz.” Aile içi iletişim, fiber hızında.'],
      [N, 'Sonra annen yerine oturup ellerini masanın üstünde birleştiriyor; ilk geceki gibi, “önemli bir şey konuşacağız” duruşu.'],
      ['anne', 'Söyle bakalım. Ne kadar yattı? Sevgi’nin ilk maaşı dokuz yıl önce dört bin liraydı, o zamanlar çoktu. Dayın herkese söyledi. Şimdi senin de soracak. Ne diyeyim?'],
      [N, 'İlk gece kadrolu olduğunu söylemiştin. Annen bu rakamı dayına söyleyecek, dayın tapudaki müdüre; yalanın üstüne bir kat daha.', 'anneye_yalan'],
      [N, 'Tapuda müdürle tanışmıştın ve annen o gün çok mutlu olmuştu. Şimdi sorusunun ardında bir karşılaştırma var: tapuda ne kadar verirlerdi?', 'tapu_tanis'],
      [N, 'Tapu müdürüne açık konuşmuştun; dayın eve gelip anlatmış, annen o gece uyumamıştı. Şimdi rakamı soruyor, sanki o rakam bir şey kanıtlayacakmış gibi.', 'tapu_acik']],
      ipucu: 'Bir rakam yalnızca bir rakam. Ama bu evde bir rakam, bir sofradan öbürüne taşınır, bir karşılaştırmaya, bir gurura, bir kaygıya dönüşür.',
      choices: [
        { t: 'Doğruyu söyle: “Yirmi sekiz bin dört yüz elli.”', to: 'i6b', set: 'rakam_dogru', guven: { anne: +1 } },
        { t: '“Otuz beşin üstünde anne.” Yuvarla. Biraz fazla.', to: 'i6b', set: 'rakam_sisir' },
        { t: '“Söylemem anne. Bu benim. Dayıma da söyleme.”', to: 'i6b', set: 'rakam_sakla', guven: { anne: -1, kaan: +1 } }] },

    i6b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Rakamı söylerken sesin titremiyor ve bunu kendin de fark ediyorsun. Bir ay önce, bu masada kitabı çantana koyduğun sabah sesin titrerdi.', 'rakam_dogru'],
      [N, 'Annen rakamı dudaklarıyla, yavaşça tekrar ediyor ve başını sallıyor. “İyi” diyor. “Tapudan iyi. Ama tapu kalıcı.” Sonra ilk kez “ama”sız gülümsüyor. “Aferin. Kendi emeğin.”', 'rakam_dogru'],
      [N, 'Annen gözlerini kocaman açıyor. “Otuz beş mi?” Telefon çoktan elinde; dayına, Sevgi’ye, teyzeye yazıyor. Yalan, bir telefonun tık tık sesleriyle ailenin bütün şubelerine yayılıyor ve durduramıyorsun.', 'rakam_sisir'],
      [N, 'Baban sana bakıyor ama bir şey söylemiyor. Gazetesinin kenarına bir şey çizip gazeteyi katlıyor; göremiyorsun.', 'rakam_sisir'],
      [N, 'Annen sana kırk yıllık bir merakla bakıyor; çocukken cebinden çıkan her bozukluğun hesabını soran o bakış. Ama bu sefer söz konusu olan bozukluk değil, bir hayat.', 'rakam_sakla'],
      [N, 'Annen bir süre susuyor, sonra kalkıp helva tepsisini masanın ortasına itiyor. “Peki” diyor. “Senin. Haklısın.” Ama bileğindeki saati iki kez düzeltiyor; kırgın.', 'rakam_sakla'],
      ['baba', 'Hanım, bırak. Benim de ilk maaşımı kimse bilmezdi. Annem bile.', 'rakam_sakla'],
      [N, 'Yemekten sonra baban seni balkona çağırıyor. Elinde kenarları yumuşamış, köşesi yırtık, sarı, eski bir zarf var; üstünde PTT’nin eski logosu.'],
      ['baba', 'Bunu kırk yıldır saklıyorum. Annen bilmiyor. Al bak.'],
      [N, 'Zarfın içinde ince, sararmış bir kâğıt var: bir bordro, 1983, babanın adı, sicil numarası ve bir rakam. Yanında katlanmış küçük bir kâğıt daha duruyor; açıyorsun.'],
      [N, 'Bir karikatür, kurşun kalemle: bisikletin üstünde genç bir postacı, çantası açık. Çantadan mektuplar değil, kuşlar uçuyor; onlarca kuş. Postacının yüzü gülüyor.'],
      [N, 'Kuşları görüyorsun ve gazete kenarlarındaki martılar aklına geliyor; babanın on altı yaşındaki hayali, kırk yıllık bir zarfın içinde.', 'baba_cizim'],
      ['baba', 'İlk maaşımın gecesi çizdim. Bir daha bakmadım. Sana veriyorum. İlk maaşın hayırlı olsun. Kuşları sal. Benimkiler çantada kaldı.'],
      [N, 'Karikatürün köşesinde küçük harflerle bir imza var: “R.” Babanın adının ilk harfi. Kırk yıl önce bir gece, bir lambanın altında atılmış ve bir daha hiçbir yere atılmamış bir imza.'],
      [N, 'Babanın sesi kısık. Balkondan aşağı, sokağın sarı lambasına bakıyor; bir kedi çöp kutusunun kenarında, bir araba geçiyor. Baban elini bir kez omzuna koyuyor, sonra içeri giriyor.']],
      next: 'i7' },

    i7: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısına yakın. Yatağındasın ve babanın karikatürü göğsünde: postacı, bisiklet, kuşlar. Masanda Feride Hanım’ın bardağı duruyor; bir şeyin başı olsun, sonu değil.'],
      [N, 'Telefonunda üç konuşma açık ve üçünde de bugün bir şey oldu.'],
      [N, 'Kaan: Eminönü, kayısı, kalem. Yarın vapur. “Sen de geliyorsun. Bilmiş ol.”'],
      [N, 'Arda: yirmi dört yaş, iki tilki, Kaynak_K’nin altı rakamı. “Hep bilirdin.”'],
      [N, 'Defne: babasının eczanesi, kasanın altına bir zarf. Bugün sana bir şey yazmadı; belki zarfı koydu, belki babası buldu.'],
      [N, 'Ve bir rakam: 19.50. Turnikenin hatırladığı, Tolga’nın unutmak istediği saat.', 'puantaj_bak'],
      [N, 'Ve bir rakam: 19.50. Nurten Abla’yla satır satır okuduğunuz dosyada, Tolga’nın satırında.', 'puantaj_yardim'],
      [N, 'Bu gece kime teşekkür edeceksin? Kimin adını ilk yazacaksın?']],
      ipucu: 'Gecenin son mesajı, bir sonraki sabahın ilk bakışını belirler.',
      choices: [
        { t: 'Kaan’a: “Kayısılar için teşekkürler. Annem bayıldı.”', to: 'i8', set: 'tesekkur_kaan', guven: { kaan: +1 } },
        { t: 'Arda’ya: “İyi ki doğdun. Gerçekten.”', to: 'i8', set: 'tesekkur_arda', guven: { arda: +1 } },
        { t: 'Defne’ye: “Zarfı koydun mu? Baban buldu mu?”', to: 'i8', set: 'tesekkur_defne', guven: { defne: +1 } }] },

    i8: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Kaan’dan cevap bir dakika sonra geliyor: “Annene selam. Yarın dokuzda Karaköy iskelesi. Vapur dokuz yirmi. Geç kalma. Ve... iyi geceler.” Kaan Bey ilk kez iyi geceler yazdı; noktasıyla birlikte, ki bu onun için neredeyse şiir.', 'tesekkur_kaan'],
      [N, 'Arda’dan cevap hemen geliyor: “Gerçekten iyi ki doğmuşum. Bugün anladım.” Ardından bir mesaj daha: klavyeyle çizilmiş iki kulak ve bir pasta.', 'tesekkur_arda'],
      [N, 'Defne’nin cevabı biraz gecikiyor: “Koydum. Buldu. Bir şey demedi. Kasayı kapatıp beni aradı ve yalnızca ‘Akşam yemeğe gel’ dedi. Üç aydır demiyordu.” Sonra: “Teşekkür ederim. Sormana.”', 'tesekkur_defne'],
      [N, 'Telefonu yastığın yanına koyuyorsun. Perdenin arasından sızan sokak lambasının ışığı tavanın köşesinde duruyor, karşı apartmanda bir çocuk odasının gece lambası yanıyor: bir ay, bir yıldız. Babanın kuşları göğsünde, kâğıt nefesinle hışırdayarak kalkıp iniyor.'],
      [N, 'Yarın vapur, Kadıköy: Kaan, Defne, Tolga, kamera, yabancılar, çay. Bir de Feride Hanım’ın istediği gerçek yüzler. Senin gerçek yüzün hangisi? Annenin sofrasındaki mi, Kaan’ın masasındaki mi, Arda’nın tezgâhının önündeki mi?'],
      [N, 'Telefonu bırakmak üzereyken bir arama geliyor; bilinmeyen bir numara değil, rehberde kayıtlı: “Nurten Abla, muhasebe.” Saat on iki on dört.'],
      [N, 'Nurten Abla gece yarısı aramaz; yirmi altı yıldır kimseyi gece yarısı aramamıştır. Bunu biliyorsun, çünkü kendisi anlatmıştı: “Gece arayan ya ölüm haberi verir ya da borç ister.”'],
      [N, 'Açıyorsun. Nurten Abla’nın sesi titrek ve alçak; arkada bir televizyon var, sonra bir kapı kapanıyor ve televizyon susuyor.'],
      ['nurten', 'Uyandırdım mı? Kusura bakma. Ama başka kime söyleyeceğimi bilemedim. Akşam eve geldim, çantamı açtım. Çekmecemin anahtarı yeleğimin cebinde değil.'],
      [N, 'Bir sessizlik. Nurten Abla nefes alıyor ve bir lokum kutusunun kapağının açılıp kapandığını duyuyorsun.'],
      ['nurten', 'Ofise döndüm. Bekçiyle. Çekmecem kilitli. Ama içi boş. Puantaj dosyası yok. Mavi dosya. Bu ayın dosyası. Turnike kayıtları, mesai beyanları, hepsi. Yirmi altı yılda bir kez bile kaybolmadı.'],
      [N, 'Nurten Abla’nın sesi kırılıyor, sonra toparlanıyor.'],
      ['nurten', 'Ben bir şey demiyorum. Ama bugün o dosyayı bir tek sana gösterdim. Bir de, sen giderken, Tolga masama geldi. Lokum istedi. Ben mutfağa gittim, kutu boştu diye. İki dakika. Bilmiyorum. Bilmiyorum {evlat}, bilmiyorum.'],
      [N, 'Tolga, lokum, iki dakika. Nurten Abla bunu söylerken kendi sözlerinden korkuyor gibi, her kelimeyi söyleyip geri almak ister gibi; yirmi altı yıllık bir masa arkadaşı, bir abi.'],
      [N, 'Bugün o dosyayı satır satır gördün ve şimdi o dosya yok. Kimin aklında kaldı? Senin, Nurten Abla’nın; bir de dosyayı alanın.', '!bordro_al'],
      [N, 'Bugün o dosyaya bakmadın, bordronu alıp çıktın. Şimdi o dosya yok ve içinde ne olduğunu hiç bilmeyeceksin. Belki.', 'bordro_al'],
      [N, 'Nurten Abla ne diyeceğini bilemiyor, sen de. Telefonun öbür ucunda bir lokum kutusu kapanıyor. Gece yarısını on dört geçiyor ve yarın sabah dokuz yirmide kalkacak vapurda herkes olacak.']],
      son: true,
      gelecek: 'Gelecek bölüm: Ödünç Bardaklar. Kadıköy’e giden bir vapur, sokakta çay içen yabancılar, kayıp bir mavi dosya ve Arda’nın açtığı bir klasörde, bir fotoğrafın köşesinde, kulpu yapıştırılmış bir kupa.' }
  }
};
