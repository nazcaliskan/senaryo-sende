import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 5: "Turnikedeki Saat"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev i5_maas, yan i5_yan. i5 süreli karar (varsayılan arda_kisa).
//   i2b -> g5kanit (kanıt): öğlen Nurten Abla “Yüzünden okunuyor, göster” der -> g5_nurten_ortak / g5_nurten_kapali (i8’deki gece aramasında anılır) -> i3
//   i4 -> g5ara (ara): Köşe Kahve’de Arda arka odadayken doğum günü için kek ve mum -> g5_arda_kek / g5_arda_eli_bos (i5b’de anılır) -> i5
export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Kavanozdan imzasız bir kâğıt çıktı: Levent’te iki bardak, Kaan’ın kırmızı kalemi, “Yakında büyük transfer.”'],
    ['Panoda ipi Kaan’a bağladın.', 'supheli_kaan'],
    ['Panoda ipi Tolga’ya bağladın.', 'supheli_tolga'],
    ['İpi kimseye bağlamadın. Daha erken dedin.', 'supheli_yok'],
    ['Nurten Abla’nın defterinde kâğıt hesabı tuttu: beş kopya basıldı, dört dağıtıldı.', 'g4_kagit_hesap'],
    ['Tolga’ya yazıcı kaydını anlattın. “Yazıcı tekrar etmiştir” dedi.', 'tolga_anlat']],
  gorevler: [
    { id: 'i5_maas', ad: 'İlk maaş, ilk saat', alt: 'Cuma maaş günü. Nurten Abla puantajı kapatacak. Turnike kimin kaçta çıktığını unutmaz.',
      adimlar: [{ id: 'kaan', ad: 'Kaan odadan çıkınca yanında ol' }, { id: 'turnike', ad: 'Perşembenin turnike satırını gör' }, { id: 'nurten', ad: 'Nurten Abla’yı ikna et' }, { id: 'dogru', ad: 'Annene rakamı doğru söyle' }], gerek: 3,
      odul: { set: 'i5_maas', guven: { anne: +1 }, not: 'Annen helvanın kenarına bir harf daha ekledi: “İ. M. D.” İlk maaş, doğru.' } },
    { id: 'i5_yan', ad: 'Arda yirmi dört', yan: true, alt: 'Kimse bilmiyor. Sen biliyorsun.',
      adimlar: [{ id: 'kek', ad: 'Arda dönmeden bir kek bul' }, { id: 'kutla', ad: 'Doğum gününü geçiştirme' }], gerek: 1,
      odul: { not: 'Arda bardağının altına bu sefer iki tilki çizecek. İkisi de yirmi dört yaşında.' } }],
  nodes: {
    g5soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısını on dört geçe telefon çalıyor. Rehberde kayıtlı: “Nurten Abla, muhasebe.”'],
      [N, 'Arkada bir televizyon, sonra bir kapı. Televizyon susuyor. Bir lokum kutusunun kapağı açılıp kapanıyor.'],
      [N, '“Uyandırdım mı?” diyor Nurten Abla. “Başka kime söyleyeceğimi bilemedim.”'],
      [N, 'Bu telefondan önce bir kapı kırk iki dakika kapalı kalacak. Salı sabahı, saat on bir.']],
      next: 'i0' },

    i0: { set: 'ofis', bolum: 'Bölüm 5 · Turnikedeki Saat', on: ['selma', 'kaan', 'tolga', 'defne'], lines: [
      [N, 'Kavanozdaki imzasız kâğıt Kaan’ı Parlak’la bağlıyordu. Şimdi Kaan Selma Hanım’ın odasında ve kapı tam kırk iki dakikadır kapalı. Ofiste kimse tek harf yazmıyor.'],
      [N, 'Saat on biri yedi geçe kapı açılıyor. Önce Brif’in kafası çıkıyor, sonra Kaan. Kedi haberi yine önden getiriyor.'],
      [N, 'Kaan’ın elinde kırmızı kalem yok. Yüzü sakin, fazla sakin. Masasına oturup laptopu açıyor, hiçbir şey yazmıyor.'],
      [N, 'Selma Hanım terlikleri ayağında, gözlüğü başında, kapının eşiğinde duruyor ve ofise bir öğretmenin dağılmış bir sınıfa baktığı gibi bakıyor.'],
      ['selma', 'Kaan dosyada kalıyor. Ama bundan sonra Yalınkat’la ilgili her toplantıya ben de gireceğim. Herkesin bilmesi gerekiyor. Ve şunu da bilin: kavanoz imzasız kâğıt içindir. Fikir içindir. İmzasız suçlama için değil.'],
      [N, 'Selma Hanım kimseye bakmıyor ama herkes bir an kendine bakıyor. Tolga kupayı bırakıyor, tık. Nurten Abla gözlüğünü düzeltiyor. Defne’nin kalemi donuyor.'],
      [N, 'Dün gece ipi Kaan’a bağlamıştın ve panonun arkasında, örtünün altında hâlâ bağlı. Kaan bunu bilmiyor; ama sen biliyorsun ve yüzüne bakamıyorsun.', 'supheli_kaan'],
      [N, 'Dün gece ipi Tolga’ya bağlamıştın. Şimdi Tolga Kaan’ın omzuna elini koyup bir şey fısıldıyor. Kaan omzunu çekmiyor ama bir milim kıpırdıyor.', 'supheli_tolga'],
      [N, 'Dün lahmacun masasında Tolga’ya, Selma’nın Kaan’dan şüphelendiğini sen söylemiştin. Bu sabah o kâğıt kavanozdaydı. Tesadüf mü? Bu ofiste tesadüfler bile mesai yazıyor.', 'tolga_yalan'],
      [N, 'Defne ekranına bakıyor ama ekranda bir şey açık değil. Sadece masaüstü fotoğrafı: bir eczane vitrini, camda şeker kavanozu tutan on yaşında bir kız.'],
      [N, 'Nurten Abla lokum kutusunu açıyor, kapatıyor, yeniden açıyor ve kimseye uzatmıyor. Bu da bir ilk; Kavanoz tarihine geçecek bir lokum grevi.'],
      [N, 'Selma Hanım odasına dönüp kapıyı aralık bırakıyor. Bu onun “kapım açık” deme biçimi; ama kimse o aralıktan girmeye gönüllü değil.'],
      [N, 'Kaan’ın ekranında koruyucu açılmış: Haliç fotoğrafı. Kaan ekrana değil, pencereden gerçek Haliç’e bakıyor.']],
      ipucu: 'Bir insanın en yalnız anı, herkesin ona baktığı andır. Kime yaklaşacağın, kimden uzak duracağın bugün herkes tarafından görülecek.',
      choices: [
        { t: 'Kaan’ın masasına git. Bir bardak çay bırak, tek kelime etmeden.', to: 'i0b', set: 'kaana_git', guven: { kaan: +1 }, adim: 'i5_maas.kaan' },
        { t: 'Ona alan bırak. Kendi işine dön.', to: 'i0b', set: 'kaan_bosluk' },
        { t: 'Selma Hanım’ın aralık kapısını çal. “Neye karar verdiniz?”', to: 'i0b', set: 'selmaya_sor', guven: { kaan: -1 } }] },

    i0b: { set: 'ofis', on: ['kaan', 'selma'], lines: [
      [N, 'Kırık ocaktan iki çay doldurup birini Kaan’ın klavyesinin yanına bırakıyorsun. Sana bakmadan iki eliyle kavrıyor. Parmak uçları kırmızı. Kalem yok ama izi kalmış.', 'kaana_git'],
      [N, 'Masana dönerken telefon titriyor. Kaan bir metre öteden yazmış: “Teşekkür ederim. Akşam anlatırım. Burada değil.” Bir metre için bayağı resmi yazışma.', 'kaana_git'],
      [N, 'Ekranına dönüyorsun. Kaan’ın masasından bir saat ses gelmiyor, sonra klavye. Önce hızlı ve öfkeli, sonra durgun.', 'kaan_bosluk'],
      [N, 'Öğleye doğru Kaan masanın yanından geçerken katlanmış bir kâğıt bırakıyor: “Akşam. Burada değil. K.”', 'kaan_bosluk'],
      [N, 'Kapıyı çalıyorsun ve Selma Hanım içeri çağırıyor. Masasının arkasında, kucağında Brif, sana uzun uzun bakıyor.', 'selmaya_sor'],
      ['selma', 'Ona inandım. Cem Parlak onu yemeğe çağırmış, teklif etmiş, o reddetmiş. Kalemi masada unutmuş. Ama inanmam yetmez. Bu ofiste herkes kendi inanacağını seçecek. Sen de seç. Ama önce ona sor; bana değil.', 'selmaya_sor'],
      [N, 'Selma Hanım’ın odasından çıkarken Kaan’ın gözü seni buluyor, nereden geldiğini görüyor. Yüzünde bir kapı kapanıyor.', 'selmaya_sor'],
      [N, 'Sonra günler akıyor. İki hafta. Sabah simit, öğlen annenin araması, akşam Demlik. Finale dört hafta kaldı.']],
      next: 'i1' },

    i1: { set: 'ofis', on: ['kaan', 'defne', 'tolga', 'selma'], lines: [
      [N, 'Demlik’in panosu bomboş, Kaan her şeyi Mezarlık’a göndermiş. Ortada tek kâğıt, kırmızı değil siyah kalemle: “Baştan.”'],
      [N, 'Kaan’ın elinde yeni, siyah bir kalem var; kırmızı kalem artık cebinde değil. Nerede? Kimse sormuyor, ama herkes merak ediyor.'],
      [N, 'Selma Hanım dediği gibi masanın başında, terlikli, önünde kahve. Konuşmuyor, dinliyor. Sessiz hakem.'],
      ['kaan', 'Feride Hanım bir şey dedi: sizinki daha derin, onlarınki parlak ve boş. Demini bekle bizimdi. Parlak onu çaldı ama giydiremedi. Şimdi ne yapacağız? Aynı fikri derinleştirip mi gideceğiz, yoksa yepyeni bir şeyle mi?'],
      ['tolga', 'Yenisi. Çalınan fikir kirlenmiş fikirdir. Feride Hanım bir daha görünce aklına Parlak gelir. Ben yeni bir şey düşündüm: “Çayın Saati.” Her saatin bir çayı var. Sabah, öğle, gece yarısı. Yeni, temiz, bizim.'],
      [N, 'Tolga kâğıdını panoya iğneliyor; el yazısı yuvarlak ve kalın, köşede küçük bir T. Kupası elinde, gövdesinden tutuyor.'],
      ['defne', 'Ben farklı düşünüyorum. Feride Hanım ilk gün şunu dedi: gençler çayı annelerinin içeceği sanıyor. Biz ona annesinin çayını değil, kendi çayını vermeliyiz. “Annenin çayı değil. Senin çayın.” Bir kuşak hikâyesi.'],
      [N, 'Defne’nin kâğıdı pembe bir yapışkan not; panonun öbür ucuna yapıştırıyor. Küçük ama dimdik duruyor, tıpkı sahibi gibi.'],
      [N, 'Panoda üç kâğıt: Kaan’ın “Baştan”ı, Tolga’nın T’li kâğıdı, Defne’nin pembe notu. Aralarında bir boşluk, senin boşluğun. Feride Hanım’ın bardağını masaya koyuyorsun.'],
      [N, 'Kaan sana dönüyor, herkes dönüyor. Selma Hanım kahvesinden bir yudum alıp fincanı sessizce tabağına bırakıyor.'],
      ['kaan', 'Senin fikrindi. Demini bekle. Sen söyle. Ölü mü, yaşıyor mu?'],
      [N, 'Demini bekle. Feride Hanım ne demişti: bir şeyin başı olsun, sonu değil. Ama Tolga haklı olabilir, çalınan fikir kirlenir mi? Defne de haklı olabilir.'],
      [N, 'Defne’yle ortaksınız ve pembe notu sana bakıyor. Ama ortak olmak aynı fikri savunmak mı demek?', 'ittifak'],
      [N, 'Selma Hanım’ın önünde Defne’nin sırrını söylemiştin. Defne o günden beri seninle sadece iş konuşuyor.', 'selma_ozan']],
      ipucu: 'Final sunumunda ne anlatacağını bugün seçiyorsun. Her fikrin bir sahibi var; seçtiğin fikir, kimin yanında durduğunu da söyleyecek.',
      choices: [
        { t: '“Yaşıyor. Demini bekle. Bu sefer kimsenin çalamayacağı kadar derin.”', to: 'i1b', set: 'konsept_koru', guven: { kaan: +1 } },
        { t: '“Tolga abi haklı. Çayın Saati. Temiz bir sayfa.”', to: 'i1b', set: 'konsept_yeni' },
        { t: '“Defne’ninki. Annenin çayı değil, senin çayın. Bekleyişi de içine alır.”', to: 'i1b', set: 'konsept_defne', guven: { defne: +2 } }] },

    i1b: { set: 'ofis', on: ['kaan', 'defne', 'tolga', 'selma'], lines: [
      [N, 'Kaan siyah kalemle “Baştan”ın üstünü çizip altına yazıyor: “Demini bekle. Derin.” Sana bakıyor, dudağının kenarı iki haftadır ilk defa kıpırdıyor.', 'konsept_koru'],
      ['tolga', 'Peki, peki. Ben bir şey demiyorum. Ama bu sefer kâğıda basmayalım çocuklar. Kimse basmasın. Ben de basmam.', 'konsept_koru'],
      [N, 'Tolga “ben de basmam” derken gülüyor ve herkes gülüyor. Selma Hanım gülmüyor.', 'konsept_koru'],
      [N, 'Tolga masaya vuruyor, kupası zıplıyor. “İşte! Çırak bilir!” Kaan sana bir süre bakıp başını sallıyor. “Peki. Çayın Saati.” Siyah kalemle yazıyor.', 'konsept_yeni'],
      [N, 'Defne pembe notunu panodan söküp katlıyor ve cebine koyuyor; sana bakmıyor.', 'konsept_yeni'],
      [N, 'Defne’nin yüzü aydınlanıp kızarıyor. Kaan pembe notu ortaya taşıyıp yanına yazıyor: “Senin çayın. Senin beş dakikan.”', 'konsept_defne'],
      [N, 'Tolga kâğıdını söküp gülümsüyor. “Gençler kazandı.” Defterine koyuyor. Gülümsemesi yerinde ama defteri biraz fazla sıkı kapatıyor.', 'konsept_defne'],
      ['selma', 'Karar verildi. Dört hafta. Bu sefer her şey dijitalde. Her şey Kaan’ın bilgisayarında, şifreli. Kimse basmayacak. Yazıcının misafir girişini bugün kapattırıyorum.'],
      [N, 'Selma Hanım kapıda dönüyor. “Bir de, cuma maaş günü. İlk maaşınız stajyerler. Nurten Hanım’a uğrayın. Hepsini harcamayın. Ama biraz harcayın.”'],
      [N, 'Cuma, ilk maaş. Annenin KPSS kitabını çantana koyduğu sabah bu cumaya otuz bir gün vardı. Şimdi üç gün.']],
      next: 'i1c' },

    i1c: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Perşembe akşamı, maaştan bir gün önce. Hanın kapısında Tolga arkandan yetişiyor. Çantasının ağzından kupa görünüyor: EN İYİ ABİ.'],
      ['tolga', 'Tramvaya mı? Ben de oradan. Yürüyelim. Yaşlı adamın yalnız yürümesi kötü, düşüncelere dalar.'],
      [N, 'Karaköy akşamı: balıkçılar tezgâh yıkıyor, meyhaneler masaları sokağa diziyor.'],
      [N, 'Tolga yürürken eski günleri anlatıyor. İlk ofis bir bodrummuş, kavanoz bir turşu kavanozuymuş, Nurten Abla maaş zarflarının üstüne lokum koyarmış.'],
      ['tolga', 'Bir de ben bir yıl ayrıldım, bilir misin? On yıl önce. Parlak’a gittim. Yalınkat’ı kazandıktan sonra, plaketi aldıktan sonra. Cem beni çağırdı, maaşımı ikiye katladı. Bir yıl dayandım. Orada herkes hızlıydı. Hızlı olan kazanır, derlerdi. Ben de hızlandım.'],
      [N, 'Tolga gülüyor ama gülüşü kısa kesiliyor. Tepenizden bir martı çığlık atarak geçiyor.'],
      ['tolga', 'Sonra Selma aradı. “Dön” dedi. “Kavanoz seni bekliyor.” Döndüm. Maaşımın yarısına. Herkes deli dedi. Deliydim. Ama bak, on dört yıl. Kavanozdan sonra en eski şey benim.'],
      [N, 'On yıl önce Parlak. Tolga bunu kendi ağzıyla anlatıyor. Suçlu bunu anlatır mı? Yoksa zaten herkesin bildiği şeyi saklayamaz mı?'],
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
      [N, 'Tolga duruyor. Tramvay kapanıp gidiyor, durakta kalıyorsunuz. Tolga uzakta bir şey görmeye çalışır gibi gözlerini kısıyor.', 'tolga_gecmis'],
      ['tolga', 'Çünkü orada kimse bana abi demedi. Bir yıl boyunca. Herkes Tolga Bey dedi. Bir de... bir şey oldu. Bir fikir. Başkasının fikri. Ben getirdim. Bir yerden. Söylemeyeyim. Eski hikâye.', 'tolga_gecmis'],
      [N, 'Tolga cümleyi yarım bırakıp gülüyor, omzuna vuruyor. “Eski hikâye.” Ama gözleri gülmüyor. Sonraki tramvaya binip pencereden el sallıyor.', 'tolga_gecmis'],
      [N, 'Tolga’nın yüzü yumuşuyor. Telefonda bir fotoğraf gösteriyor: kıvırcık saçlı bir kız, elinde eskiz defteri, arkasında bir katedral.', 'tolga_kizi'],
      ['tolga', 'Elif. İkinci sınıf. Hocaları seviyormuş onu. Her ay bir fatura geliyor, ben her ay bir simit daha az alıyorum. Şaka. Almıyorum zaten, simitler Kavanoz’un. Kızım bilmez bunları. Bilmesin.', 'tolga_kizi'],
      [N, 'Tolga telefonu cebine koyarken eli bir an titriyor. Faturalar, simitler, bir babanın hesabı. Kafandaki panoya bir kâğıt daha iğneleniyor; adı: neden.', 'tolga_kizi'],
      [N, '“Neden abi?” diyip tramvaya biniyorsun. Kapılar kapanırken Tolga camın arkasından bir şey söylüyor: “Çünkü...” Gerisi tramvay sesine karışıyor.', 'tolga_neden'],
      [N, 'Tramvay Eminönü’ne doğru kayarken telefonun titriyor. Tolga: “Çünkü başka bir şey bilmiyoruz çırak. İyi geceler. Yarın maaş simidi benden.”', 'tolga_neden'],
      [N, 'Eve giderken bir cümle dönüyor kafanda: hızlı olan kazanır. Kavanoz’da herkes beklemeyi seçiyor. Tolga hangisini seçti?']],
      next: 'i2' },

    i2: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Cuma sabahı, saat dokuz on dört. Telefonun titriyor ve bankadan bir mesaj düşüyor.'],
      [N, '“Hesabınıza 28.450,00 TL maaş ödemesi yapılmıştır.” Bir daha bakıyorsun, rakam değişmiyor. Kendi adına, kendi emeğinle. Banka uygulaması hiç bu kadar güzel görünmemişti.'],
      [N, 'Annene hemen söylemek istiyorsun. Arıyorsun, sonra kapatıyorsun. Akşam, yüzüne bakarak. İlk maaş telefonda söylenmez.'],
      [N, 'Kırk üçüncü basamakta durup telefonu göğsüne bastırıyorsun. Kalanını ikişer ikişer çıkıyorsun. Maaş, asansörden hızlı.'],
      [N, 'Dövmecinin kapısı açık, mavi saçlı bir kız birinin koluna kırlangıç çiziyor, sana el sallıyor. İlk defa. Belli ki bugün yüzünde bir şey var.'],
      [N, 'Tolga simit poşetini sallıyor: “Maaş simidi! Bugün peynirli!” Defne kaşını kaldırıp bakıyor, o da almış. İkiniz birden gülüyorsunuz.'],
      [N, 'Nurten Abla bordro yığınının arkasında, bir elinde kalem, öbüründe lokum. Kalemle sandalyeyi gösteriyor: buyur, maaş tahtına otur.'],
      ['nurten', 'Gel bakalım. İlk maaş. Hayırlı olsun. İmzala şurayı. Bordron burada. Kesintileri sorma, ben de anlamıyorum, devlet anlıyor.'],
      [N, 'Bordro ince bir kâğıt: adın, brüt, net, kesintiler. Altta küçük bir satır: “Deneme süresi: 1/3.” Kesirler hiç bu kadar tehditkâr olmamıştı.'],
      [N, 'Nurten Abla kalın, mavi, yıpranmış bir dosya çekiyor: “Puantaj. Bu ay.” İçinde tablolar, saatler, isimler.'],
      ['nurten', 'Ay sonu. Söz vermiştim. Turnike kayıtları burada. Herkesin kartı. Kim kaçta girdi, kaçta çıktı. Bir de mesai yazanların yazdığı saatler. Ben ikisini karşılaştırırım. Yirmi altı yıldır.'],
      [N, 'Sana randevu vermişti; ay sonu gel, demişti. Geldin. Nurten Abla randevusunu hatırlıyor, gözlerinde bir parıltı var.', 'nurten_kayit'],
      [N, 'Selma Hanım’a taksi fişini söylemesini istemiştin ve Nurten Abla söylemiş. Şimdi sana borçlu gibi bakıyor; ya da ortağı gibi.', 'selmaya_git'],
      [N, 'Nurten Abla sayfaları çevirirken parmağı bir satırda duruyor. Dudakları sessizce bir şeyler sayıyor, sonra başını iki yana sallıyor: “Tövbe.”'],
      ['nurten', 'Yine. Her ay. Ben bir şey demiyorum ama... Neyse. Sen bordronu imzala. Bir de bu dosyayı kapatmama yardım edersen çok sevinirim; gözlerim artık eskisi gibi değil. Ya da al bordronu, git, maaşının tadını çıkar.']],
      ipucu: 'Bir dosyada sayılar, bir insanın gün içinde söylemediği şeyleri söyler. Nurten Abla sana bir şey göstermek istiyor; ama bunu sen istersen.',
      choices: [
        { t: '“Abla, perşembe akşamı, baskı gecesi. Kim kaçta çıkmış?”', to: 'i2b', set: 'puantaj_bak', delil: 'turnike', guven: { kaan: +1 }, adim: 'i5_maas.turnike' },
        { t: '“Yardım ederim Abla.” Dosyayı birlikte kapatın.', to: 'i2b', set: 'puantaj_yardim', delil: 'turnike', guven: { defne: +1 }, adim: 'i5_maas.turnike' },
        { t: 'Bordronu al. “Bugün maaş günü Abla, sayılara bakmayayım.”', to: 'i2b', set: 'bordro_al', guven: { anne: +1 } }] },

    i2b: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Nurten Abla sayfayı perşembeye çeviriyor ve parmağını tablonun satırlarında gezdiriyor.', 'puantaj_bak'],
      [N, 'Nurten Abla sana tabloyu okumayı öğretiyor: soldaki sütun turnike, sağdaki sütun mesai beyanı. Satır satır ilerleyip perşembeye geliyorsunuz.', 'puantaj_yardim'],
      ['nurten', 'Selma: on sekiz sıfır iki çıkış. Ben: on dokuz otuz bir. Defne: yirmi bir otuz dört. Sen: yirmi bir otuz beş. Kaan: yirmi iki otuz yedi. Tolga...', '!bordro_al'],
      [N, 'Nurten Abla’nın parmağı Tolga’nın satırında. Turnike: 19.50. Mesai beyanı: 19.00-22.00. Üç saat fazla mesai, kendi el yazısı ve imzasıyla.', '!bordro_al'],
      ['nurten', 'Gördün mü? Yedi elli çıkmış, on’a kadar yazmış. Her ay böyle bir şey. Kızı Milano’da, para lazım, anlarım. Ama bu yalan. Ben bir şey demiyorum. Her ay düzeltirim, her ay yine yazar.', '!bordro_al'],
      [N, 'Nurten Abla için bu bir mesai meselesi. Ama senin kafanda şu var: Tolga 19.50’de çıktı. Kopyalar 19.42’de basıldı. Sekiz dakika. Ve mesaiye 22.00 yazmış.', '!bordro_al'],
      [N, 'Ve şimdi kâğıt diyor ki Tolga saat 22.00’ye kadar burada olduğunu yazmış. Neden? Para için mi, yoksa biri o gece nerede olduğunu sorarsa diye mi?', '!bordro_al'],
      [N, 'İpi Tolga’ya bağlamıştın; panonun arkasında, örtünün altında o ip sanki biraz daha geriliyor.', 'supheli_tolga'],
      [N, 'İpi Kaan’a bağlamıştın. Kaan 22.37’de çıkmış, son çıkan o. Bu bir şey kanıtlamaz; ama bu sabah, bu kâğıdın önünde, ip biraz gevşiyor gibi.', 'supheli_kaan'],
      [N, 'Fotoğraf çekmek istiyorsun, Nurten Abla elini kaldırıyor. “Fotoğraf yok. Gördün, aklında. Ben kimsenin maaşını kimseye göstermem.”', '!bordro_al'],
      [N, 'Bordronu alıp katlıyorsun. Nurten Abla başını sallayıp dosyayı kapatıyor, çekmecesine koyup kilitliyor ve anahtarı yeleğinin cebine atıyor.', 'bordro_al'],
      ['nurten', 'Doğru. Maaş günü sayılara bakılmaz. Ben bakarım, sen bakma. Git, annene bir şey al. Annen sevinsin. Benimki sevinmezdi ama seninki sevinir.', 'bordro_al'],
      [N, 'Nurten Abla dosyayı çekmeceye kilitleyip anahtarı yeleğinin cebine atıyor. Ofise bakıyor: Tolga masasında, kupası elinde, sana bakıyor.', '!bordro_al'],
      [N, 'Tolga el sallıyor: “Maaş simidin masanda çırak!” Masanda simit ve bir peçete: “İlk maaş insanın ilk yalnızlığıdır. Hayırlı olsun. T.”']],
      next: 'g5kanit' },

    // Mini oyun (kanıt): öğlen Nurten Abla seni masasına çağırıyor.
    g5kanit: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Öğleye doğru Nurten Abla seni parmağıyla çağırıyor. Önünde örgüsü, yanında lokum kutusu, kapağı kapalı.'],
      ['nurten', 'Gel bakayım. Sen bir şey biliyorsun. Yüzünden okunuyor. Ben bir şey demiyorum ama göster.'],
      [N, 'Nurten Abla örgü şişlerini çapraz bırakıyor. Yirmi altı yılda bunu kaç kere yaptığını kimse bilmiyor.']],
      ipucu: 'Nurten Abla rakamlara inanır, laflara inanmaz. Ona bir saat ya da bir sayı göster.',
      oyun: { tur: 'kanit', kim: 'nurten', soru: 'Nurten Abla’ya ne gösteriyorsun?', esyalar: [
        { id: 'kayit', delil: 'yazici_kaydi', sonuc: 'dogru', tepki: 'Nurten Abla ekrana uzun bakıyor. “On dokuz kırk iki. Ben on dokuz otuzda çıktım. Demek benden on iki dakika sonra.” Şişlerini topluyor.' },
        { id: 'yalnikat', delil: 'yazim_hatasi', sonuc: 'dogru', tepki: '“Yalnıkat” diye okuyor Nurten Abla. “Bu hatayı ben de gördüm, basılı olanda. Kırmızıyla çizecektim, çizmedim.”' },
        { id: 'bordro', ad: 'Kendi bordron', t: 'Bu sabah imzaladığın kâğıt. Yirmi sekiz bin dört yüz elli.', sonuc: 'yanlis', tepki: '“Bunu ben hazırladım evladım” diyor Nurten Abla. “Bana kendi yaptığımı mı gösteriyorsun?”' },
        { id: 'lokum', ad: 'Bir gül lokumu', t: 'Dün masandan aldın. Hâlâ cebinde.', sonuc: 'komik', tepki: 'Nurten Abla lokuma bakıyor, sonra sana. “Hırsız sensin demek.” Gülmüyor. Sonra gülüyor.' }],
        sonucMetni: { dogru: 'Nurten Abla kutunun kapağını açıyor ve sana bir lokum uzatıyor. Lokum grevi bitti.', yanlis: 'Nurten Abla örgüsünü geri alıyor. “Sonra gel.”', komik: 'Nurten Abla lokumu geri alıp kutuya koyuyor. Kutunun kapağını kapatıyor.' } },
      choices: [
        { t: 'Nurten Abla’yı ikna ettin.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_nurten_ortak', adim: 'i5_maas.nurten' },
        { t: 'Nurten Abla ikna olmadı.', to: 'g5kanit_kotu', set: 'g5_nurten_kapali' }] },

    g5kanit_iyi: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Ben bunu kimseye söylemem. Ama sana söylerim. Bir şey olursa bu masaya gel.'],
      [N, 'Nurten Abla lokum kutusunu masanın senin tarafına doğru iki parmak itiyor. Yirmi altı yılın en büyük jesti.']],
      next: 'i3' },

    g5kanit_kotu: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Git evladım, maaşını harca. Sayılar bana kalsın.'],
      [N, 'Nurten Abla şişlerini yeniden çapraz değil, düz tutuyor. Örgü kaldığı yerden devam ediyor. Konuşma etmiyor.']],
      next: 'i3' },
    i3: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Öğle arası. Defne masanın kenarına oturmuş, telefonunda banka uygulaması açık; ekrana bakıp duruyor, sonra telefonu sana çeviriyor.'],
      ['defne', 'Biliyor musun, ilk işim ne olacak? Babama eczanenin kirasının bir ayını vereceğim. Hiçbir şey demeden. Zarfa koyup kasanın altına. Görünce ne yapacak bilmiyorum. Belki kızacak. Belki ağlayacak. İkisi de olur.'],
      [N, 'Defne’nin sesinde bir haftadır duymadığın bir şey var; belki para, belki yalnızca kendi kazandığı bir şeyin ağırlığı.'],
      [N, 'Defne gülüyor ama gözleri ıslak. Termosunu açıp iki kapağa çay döküyor; bugün içinde tarçın değil karanfil var. Maaş günü çayı, özel tarif.'],
      [N, 'Yirmi sekiz bin dört yüz elli lira ve kafanda bir liste: annenin hep kuyumcu camından baktığı ince bilezik, babanın gazete kenarları, kendi odan, ofis.'],
      [N, 'Babanın çizimleri. Kırk yıldır kurşun kalem ve gazete kâğıdı. Hiç gerçek bir defteri olmamış.', 'baba_cizim'],
      [N, 'Annen sana ömür boyu saklama kabı hazırladı: “Hepsini ye.” “Biri kimseye.” Hiçbiri “Biri senin için” demiyordu.'],
      [N, 'Bir de ofis. Tolga simit, Kaan çay, Nurten Abla lokum. Burada herkes birbirini besliyor. İlk maaşla bir sofra kurmak da bir şey.'],
      [N, 'Bir de biriktirmek var: kendi kapın, kendi anahtarın. Kimseye söylemedin ama aklının bir köşesinde hep kirada oturuyordu.'],
      ['defne', 'Sen? İlk maaşın ilk harcaması ne olacak? Hayatın boyunca hatırlayacaksın, bilmiş ol.']],
      ipucu: 'İlk maaş bir rakamdan fazlası; kime ilk teşekkür ettiğin, kimin hayatına ilk dokunduğun. Bazı hediyeler, verenin hiç bilmediği kapıları açar.',
      choices: [
        { t: 'Annenin yıllardır baktığı ince altın bileziği al.', to: 'i3b', set: 'maas_anne', guven: { anne: +2 } },
        { t: 'Babana gerçek bir çizim defteri ve kalem takımı al.', to: 'i3b', set: 'maas_baba', if: 'baba_cizim', guven: { anne: -1 } },
        { t: 'Bu akşam bütün ofise Köşe Kahve’de bir sofra kur.', to: 'i3b', set: 'maas_ofis', guven: { kaan: +1, defne: +1 } },
        { t: 'Hiçbir şey alma. Bir kenara koy. Kendi kapın için.', to: 'i3b', set: 'maas_biriktir', guven: { anne: -1 } }] },

    i3b: { set: 'sokak', on: ['kaan?kaana_git', 'kaan?kaan_bosluk'], lines: [
      [N, 'Eminönü, öğleden sonra. Mısır Çarşısı’nın arka sokakları: baharat, kavrulan kahve, çuval çuval incir, omuz omuza insan.'],
      [N, 'Kuyumcunun camında annenin her geçişte baktığı bilezik duruyor: ince, sade, üstünde küçük bir yaprak. Kuyumcu: “Annen geçen hafta da baktı.” Kadife kutuya koyuyor.', 'maas_anne'],
      [N, 'Kutu avucunda küçük ama ağır; içinde annenin otuz yıllık bakışı var.', 'maas_anne'],
      [N, 'Bir kırtasiyenin dibinde deri kaplı bir çizim defteri ve on iki kurşun kalem buluyorsun. Satıcı “Kime?” diye soruyor. “Babama.” Adam gülüyor: “Geç başlayanlar en iyi çizenlerdir.”', 'maas_baba'],
      [N, 'Annene bir şey almadın, bu akşam fark edecek. Ama babanın gazete kenarları bir defter oluyor. Değer mi? Kutuyu sıkı sıkı tutuyorsun.', 'maas_baba'],
      [N, 'Köşe Kahve’yi arayıp akşam için bütün kafeyi tuttun. Arda güldü: “Bütün ofis mi? Selma Hanım terlikle mi gelecek?” Belki.', 'maas_ofis'],
      [N, 'Hiçbir şey almıyorsun. Rakam hesapta duruyor. Her vitrine bakıyorsun, hiçbirine girmiyorsun. Cüzdanın hiç bu kadar gururlu olmamıştı.', 'maas_biriktir'],
      [N, 'Çarşının çıkışında biri bekliyor: siyah ceket, eller cepte, bir baharatçıya yaslanmış. Kaan. Sana bakmadan kuru kayısı tartıyor.'],
      ['kaan', 'Akşam demiştim. Ama akşam herkes olacak. Şimdi kimse yok. Yürüyelim mi? Burada kimse bizi tanımaz. Herkes baharata bakıyor.'],
      [N, 'Kaan’ı ofis dışında görmek tuhaf. Güneşte daha genç, göz altları daha mor. Bir baharatçı ona leblebi uzatıyor, Kaan alıp yiyor. Kaan Bey leblebi yiyor. Kimse inanmaz.'],
      [N, 'Yürüyorsunuz. Yeni Cami’nin avlusunda güvercinler. Kaan bir banka oturup kayısıyı aranıza koyuyor.'],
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
      [N, 'Kaan’ın yüzü kararıyor, kayısıyı torbaya geri koyuyor. “Selma’ya anlatmak zorundaydım. Sana zorunda değildim. İstedim. Farkı göremiyorsan...” Bitirmiyor.', 'kalem_suphe'],
      [N, 'Ayağa kalkıyor. “Haklısın ama” diyor, sesi yumuşayarak. “Şüphelenmen lazım. Herkesten. Benden de. Ben de senin yerinde olsam şüphelenirdim.”', 'kalem_suphe'],
      [N, 'Bir simitçi geçiyor. Kaan iki simit alıp birini uzatıyor. “Tolga’nınkiler kadar iyi değil. Ama bunu ben aldım.”'],
      [N, 'Eminönü’nün üstüne öğleden sonranın ışığı düşüyor; vapurlar iskelelere yanaşıp ayrılıyor. Kaan saatine bakıyor.'],
      ['kaan', 'Yarın Kadıköy’e geçiyoruz. Ekiple. Vapurla. Sokakta gençlerle konuşacağız, çay içireceğiz, kameraya kaydedeceğiz. Feride Hanım gerçek yüzler istiyor. Sen de geliyorsun. Bilmiş ol.'],
      [N, 'Kaan susuyor. Bir güvercin konuyor, Kaan ayakkabısının ucuyla kırıntıyı ona itiyor. Yüzünde ofiste hiç görmediğin bir sakinlik.'],
      [N, 'Kayısıyı sana bırakıyor. “Annene. İlk maaşın şerefine. Benden.” Sonra kalabalığın içinde kayboluyor.'],
      [N, 'Telefonun titriyor. Arda: “Bugün kafede bir şey var. Kimseye söyleme. Benim doğum günüm. Yirmi dört. Kimse bilmiyor. Sen biliyorsun. Hep bilirdin.”']],
      next: 'g5ara' },

    // Mini oyun (ara): Köşe Kahve’de Arda arka odada. Doğum günü için bir şey bul.
    g5ara: { set: 'kafe', lines: [
      [N, 'Köşe Kahve, akşamüstü. Tezgâhta kimse yok. Arda arka odada süt kasası taşıyor, sesi geliyor, kendisi yok.'],
      [N, 'Bugün yirmi dört yaşında ve kimse bilmiyor. Sen biliyorsun. Elin boş. Arda dönmeden bir şey bul.']],
      ipucu: 'Bir kafede tatlı camın altında durur, mum ise hep tezgâhın altındaki çekmecede unutulur.',
      oyun: { tur: 'ara', soru: 'Arda dönmeden bir kek ve bir mum bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'fanus', ad: 'Pasta fanusu', t: 'Fanusun altında havuçlu kekin son dilimi. Üstünde bir peçete: “Arda’ya ayırdım. Kasadaki kız.”' },
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Çekmecede bir kutu doğum günü mumu. Biri yarısına kadar erimiş, pembe. Başka birinin doğum gününden kalmış.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Tahtada “Günün tatlısı: yok.” Altına biri tilki çizmiş. Tilki de üzgün.' },
          { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Tablonun altında bir etiket: “Satılık değildir. Sorarsanız satılıktır.”' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburenin üstünde biri tek eldiven unutmuş. Öbürü de bir yerde birini bekliyor.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Tuğlaların arasına bir not sıkıştırılmış: “İnternet şifresi: sorma.”' }],
        sonucMetni: { tamam: 'Kek tabakta, mum kekin üstünde, çakmak cebinde. Arka odanın kapısı açılıyor.', eksik: 'Arka odanın kapısı açılıyor. Elin hâlâ boş.' } },
      choices: [
        { t: 'Arda dönmeden keki ve mumu buldun.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_arda_kek', adim: 'i5_yan.kek' },
        { t: 'Arda döndü, elin boş.', to: 'g5ara_kotu', set: 'g5_arda_eli_bos' }] },

    g5ara_iyi: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda kasayı yere bırakıyor, tezgâhtaki keki görüyor. Mum yanmıyor ama dimdik duruyor.'],
      ['arda', 'Bu kek benim mi? Bugün kimse bana bir şey vermedi. Bir dakika. Önlüğümü düzelteyim.']],
      next: 'i5' },

    g5ara_kotu: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda kasayı yere bırakıyor, seni tezgâhın önünde, fanusun yanında buluyor.'],
      ['arda', 'Acıktın mı? Fanusta bir dilim var ama ayrılmış. Kime ayrıldığını bilmiyorum.']],
      next: 'i5' },
    i5: { set: 'kafe', on: ['arda'], sure: 10, lines: [
      [N, 'Köşe Kahve, akşamüstü. Güneş tuğlalara yandan vuruyor. Kafe yarı boş, Arda tezgâhta bir bardağa bir şey çiziyor.'],
      [N, 'Bütün kafe ofise ayrılmış. Masalar birleşmiş, her bardağın altında bir peçete, her peçetede bir tilki. Tilki enflasyonu var.', 'maas_ofis'],
      [N, 'Arda seni görünce bardağı uzatıyor: iki tilki, biri ötekine yirmi dört mumlu minicik bir pasta uzatıyor.'],
      ['arda', 'Kendime çizdim. Kimse çizmez diye. Gülme. Doğum günlerini sevmem, bilirsin. Ama bu yıl farklı. Bu yıl bir şey olsun istedim.'],
      [N, 'Arda’nın doğum günleri: Eskişehir’de yurt odası, bir mum, pastane keki. İki yıl üst üste sen almıştın. Üçüncü yıl yoktun.'],
      [N, 'Geçen pazar annenin kekini götürmüştü. Saklama kabı tezgâhın altında, yıkanmış, kurulanmış; sarı kâğıdı hâlâ kapağında: “Hepsini ye.”', 'arda_iceri'],
      [N, 'Geçen pazar onu kapıdan geri göndermiştin. Arda bundan hiç söz etmiyor; ama kimse bilmezken bugün sana mesaj atan ilk kişi o.', 'arda_gonder'],
      [N, 'Geçen pazar merdivende konuşmuştunuz; otogarda neden otobüse binmediğini anlatmıştı. Bugün yüzünde, söylenmiş bir şeyin hafifliği var.', 'arda_merdiven'],
      ['arda', 'Bir de şunu söyleyeyim, sonra doğum günüme dönelim: Kaynak_K’nin şifresi bir tarih. Altı rakam. Bir hafta daha. Belki iki. Dikkatli olmalıyım. Ama yakınım.'],
      [N, 'Arda sipariş hazırlıyor, sırtı sana dönük. Önlüğün ipini yine iki kere dolayıp fiyonk yapmış. Eskiden o fiyonku sen çözerdin, şakasına.'],
      [N, 'Arda bunu söyledikten sonra bir çocuk gibi sırıtıyor ve kemirilmiş kalemini parmaklarında döndürüyor; kalemin ucunda yeni bir diş izi var.'],
      [N, 'Cebinde yirmi sekiz bin dört yüz elli liranın bir kısmı, önünde bir doğum günü ve Arda’nın gözleri, cevap bekleyen bir soru gibi.']],
      ipucu: 'Bir doğum günü bazen yalnızca bir gün; bazen iki yıllık bir aradan sonra açılan bir kapı. Ne kadar açık tutacağın sana kalmış.',
      choices: [
        { t: 'Tezgâhın arkasına geç. Bir mum bul, bir kurabiyeye dik. Şarkıyı söyle.', to: 'i5b', set: 'arda_kutla', guven: { arda: +2, kaan: -1 }, adim: 'i5_yan.kutla' },
        { t: 'Karşıdaki kırtasiyeden ona yeni bir kalem al. Kemirilmemiş.', to: 'i5b', set: 'arda_hediye', guven: { arda: +1 }, adim: 'i5_yan.kutla' },
        { t: '“İyi ki doğdun Arda.” Gülümse. Bardağını al.', to: 'i5b', set: 'arda_kisa', varsayilan: true }] },

    i5b: { set: 'kafe', on: ['arda', 'kaan?maas_ofis', 'tolga?maas_ofis', 'defne?maas_ofis'], lines: [
      [N, 'Tezgâhın arkasına geçiyorsun, Arda şaşırıyor. Kavanozdan bir kurabiye, çekmeceden yarısı erimiş pembe bir mum bulup yakıyorsun.', 'arda_kutla'],
      [N, 'Şarkıyı söylüyorsun, sesin titriyor. İki müşteri katılıyor, sonra kasadaki kız. Arda gözleri ıslak gülüyor, üflemeden önce sana bakıp dilek tutuyor. Hangi dilek, biliyorsun.', 'arda_kutla'],
      [N, 'Mum sönüyor. Arda kurabiyeyi ikiye bölüp yarısını uzatıyor ve parmaklarınız değiyor; bu sefer arada bir santim yok.', 'arda_kutla'],
      [N, 'Karşı kırtasiyeden ince uçlu siyah bir çizer kalemi alıyorsun. Arda ucuna bakıp bir bardağa çizgi çekiyor.', 'arda_hediye'],
      ['arda', 'Kemirilmemiş. Ne kadar dayanır sence? Bir hafta? Bunu kemirmeyeceğim. Söz. Bunu saklayacağım.', 'arda_hediye'],
      [N, 'Arda yeni kalemi cebine koyup eskisini tezgâhın altındaki kavanoza atıyor. İçinde bir düzine kemirilmiş kalem. Kemik müzesi gibi.', 'arda_hediye'],
      [N, 'Arda tek taraflı gülümsüyor. “Sağ ol.” Bardağını uzatıyor: iki tilki, bir pasta. Çıkıyorsun. Arkana bakmıyorsun ama bardağı da atmıyorsun.', 'arda_kisa'],
      [N, 'Saat yedide kafe bütün ofisle doluyor: Nurten Abla örgüsüyle, Tolga lahmacunla, Defne termosla, Kaan en son, elleri cebinde. Selma Hanım gerçekten terlikle geliyor.', 'maas_ofis'],
      [N, 'Bardağını kaldırıyorsun. “İlk maaşa.” Tolga “İlk yalnızlığa!” diye bağırıyor, herkes gülüyor. Kaan gülmüyor ama bardağını seninkine değdiriyor. Arda tezgâhtan o sesi duyuyor.', 'maas_ofis'],
      [N, 'Kasadaki kızın ayırdığı havuçlu kekin son dilimi de tabakta. Arda dilimi sana itiyor, sen ona.', 'g5_arda_kek'],
      [N, 'Eli boş geldin. Arda fark etmiyor, ya da fark etmemiş gibi yapıyor. Fiyonkunu bir kere daha düzeltiyor.', 'g5_arda_eli_bos'],
      [N, 'Eve dönerken aklında iki rakam: 19.50 ve 22.00. Arasında iki saat on dakikalık bir yalan.']],
      next: 'i6' },

    i6: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kurtuluş’ta kapıyı açınca kızartma kokusu. Annen ilk maaşı unutmamış: içli köfte, mercimek çorbası, üstüne tarçınla “İ. M.” yazılmış irmik helvası.'],
      [N, 'İlk Maaş. Annen bunu helvaya yazmış. Dünyanın en lezzetli resmi belgesi. Baban gülüyor, bu sefer saklamıyor.'],
      [N, 'Kadife kutuyu çantandan çıkarıp annenin tabağının yanına koyuyorsun. Annen kutuya bakıyor, elini uzatmıyor; sonra uzatıyor ve açıyor.', 'maas_anne'],
      [N, 'Annen bileziğe bakıyor, bir şey diyemiyor. Bileğine geçiriyor, yaprak ışıkta parlıyor. Sonra mutfağa gidiyor. Musluk uzun süre kapanmıyor.', 'maas_anne'],
      ['baba', 'Ağlıyor. Bırak. Otuz yıldır o bileziğe bakıyordu. Ben alamadım. Sen aldın.', 'maas_anne'],
      [N, 'Ahşap kutuyu babana uzatıyorsun. On iki kalem, bir deri defter. Parmakları defterin kapağında geziniyor, bir şey diyemiyor.', 'maas_baba'],
      [N, 'Annen kutuya, babana, sana bakıyor. “Defter mi? Kalem mi? Baban ne yapacak kalemle?” Baban gözleriyle soruyor: söyleyelim mi? Söylemiyorsunuz. Daha değil.', 'maas_baba'],
      [N, 'Ofise sofra kurduğunu annen biliyor, “Önce yabancılar” diye yazmıştı. Şimdi kaşık elinde soruyor: “Bize de bir şey kalmış mı?”', 'maas_ofis'],
      [N, 'Annen bir şey almadığını yüzünden okuyor. Tabağına helva koyuyor. “Biriktir. Akıllı. Ev mi düşünüyorsun?” Sesi titremiyor ama kaşığı bir kere fazla karıştırıyor.', 'maas_biriktir'],
      [N, 'Sofraya oturuyorsunuz. Annen en büyük, en kızarmış köfteyi seçip tabağına koyuyor. Komşunun radyosundan eski bir şarkı.'],
      [N, 'Telefon titriyor. Kuzen Sevgi: “İlk maaşın hayırlı olsun! Dayım söyledi. Ne aldın?” Annen görüyor. “Herkes biliyor. Bu ailede sır durmaz.” Fiber hızında aile.'],
      [N, 'Sonra annen yerine oturup ellerini masanın üstünde birleştiriyor; ilk geceki gibi, “önemli bir şey konuşacağız” duruşu.'],
      ['anne', 'Söyle bakalım. Ne kadar yattı? Sevgi’nin ilk maaşı dokuz yıl önce dört bin liraydı, o zamanlar çoktu. Dayın herkese söyledi. Şimdi senin de soracak. Ne diyeyim?'],
      [N, 'İlk gece kadrolu olduğunu söylemiştin. Annen bu rakamı dayına söyleyecek, dayın tapudaki müdüre; yalanın üstüne bir kat daha.', 'anneye_yalan'],
      [N, 'Tapuda müdürle tanışmıştın ve annen o gün çok mutlu olmuştu. Şimdi sorusunun ardında bir karşılaştırma var: tapuda ne kadar verirlerdi?', 'tapu_tanis'],
      [N, 'Tapu müdürüne açık konuşmuştun; dayın eve gelip anlatmış, annen o gece uyumamıştı. Şimdi rakamı soruyor, sanki o rakam bir şey kanıtlayacakmış gibi.', 'tapu_acik']],
      ipucu: 'Bir rakam yalnızca bir rakam. Ama bu evde bir rakam, bir sofradan öbürüne taşınır, bir karşılaştırmaya, bir gurura, bir kaygıya dönüşür.',
      choices: [
        { t: 'Doğruyu söyle: “Yirmi sekiz bin dört yüz elli.”', to: 'i6b', set: 'rakam_dogru', guven: { anne: +1 }, adim: 'i5_maas.dogru' },
        { t: '“Otuz beşin üstünde anne.” Yuvarla. Biraz fazla.', to: 'i6b', set: 'rakam_sisir' },
        { t: '“Söylemem anne. Bu benim. Dayıma da söyleme.”', to: 'i6b', set: 'rakam_sakla', guven: { anne: -1, kaan: +1 } }] },

    i6b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Rakamı söylerken sesin titremiyor ve bunu kendin de fark ediyorsun. Bir ay önce, bu masada kitabı çantana koyduğun sabah sesin titrerdi.', 'rakam_dogru'],
      [N, 'Annen rakamı dudaklarıyla tekrar ediyor. “İyi. Tapudan iyi. Ama tapu kalıcı.” Sonra ilk defa “ama”sız gülümsüyor. “Aferin. Kendi emeğin.”', 'rakam_dogru'],
      [N, 'Annen gözlerini açıyor. “Otuz beş mi?” Telefon çoktan elinde, dayına, Sevgi’ye, teyzeye yazıyor. Yalan ailenin bütün şubelerine yayılıyor.', 'rakam_sisir'],
      [N, 'Baban sana bakıyor ama bir şey söylemiyor. Gazetesinin kenarına bir şey çizip gazeteyi katlıyor; göremiyorsun.', 'rakam_sisir'],
      [N, 'Annen çocukken cebindeki her bozukluğu soran o bakışla bakıyor. Ama bu sefer konu bozukluk değil, bir hayat.', 'rakam_sakla'],
      [N, 'Annen susuyor, helva tepsisini ortaya itiyor. “Peki. Senin. Haklısın.” Ama saatini iki kere düzeltiyor. Kırgın.', 'rakam_sakla'],
      ['baba', 'Hanım, bırak. Benim de ilk maaşımı kimse bilmezdi. Annem bile.', 'rakam_sakla'],
      [N, 'Yemekten sonra baban seni balkona çağırıyor. Elinde kenarları yumuşamış, köşesi yırtık, sarı, eski bir zarf var; üstünde PTT’nin eski logosu.'],
      ['baba', 'Bunu kırk yıldır saklıyorum. Annen bilmiyor. Al bak.'],
      [N, 'Zarfta sararmış bir kâğıt: bir bordro, 1983, babanın adı. Yanında katlanmış küçük bir kâğıt daha. Açıyorsun.'],
      [N, 'Kurşun kalemle bir karikatür: bisikletli genç bir postacı, çantası açık. Çantadan mektup değil, kuşlar uçuyor. Postacı gülüyor.'],
      [N, 'Kuşları görüyorsun ve gazete kenarlarındaki martılar aklına geliyor; babanın on altı yaşındaki hayali, kırk yıllık bir zarfın içinde.', 'baba_cizim'],
      ['baba', 'İlk maaşımın gecesi çizdim. Bir daha bakmadım. Sana veriyorum. İlk maaşın hayırlı olsun. Kuşları sal. Benimkiler çantada kaldı.'],
      [N, 'Köşede küçük bir imza: “R.” Kırk yıl önce bir lambanın altında atılmış, hiçbir yere gönderilmemiş bir imza.'],
      [N, 'Babanın sesi kısık. Balkondan sokağa bakıyor. Elini bir kere omzuna koyup içeri giriyor.']],
      next: 'i7' },

    i7: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısına yakın. Babanın karikatürü göğsünde: postacı, bisiklet, kuşlar. Masada Feride Hanım’ın bardağı.'],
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
      [N, 'Kaan’dan bir dakikada cevap: “Annene selam. Yarın dokuzda Karaköy iskelesi. Vapur dokuz yirmi. Geç kalma. Ve... iyi geceler.” Kaan ilk defa iyi geceler yazdı. Onun için bu şiir.', 'tesekkur_kaan'],
      [N, 'Arda’dan cevap hemen geliyor: “Gerçekten iyi ki doğmuşum. Bugün anladım.” Ardından bir mesaj daha: klavyeyle çizilmiş iki kulak ve bir pasta.', 'tesekkur_arda'],
      [N, 'Defne’nin cevabı gecikiyor: “Koydum. Buldu. Bir şey demedi. Kasayı kapatıp beni aradı, sadece ‘Akşam yemeğe gel’ dedi. Üç aydır demiyordu.” Sonra: “Sormana teşekkür ederim.”', 'tesekkur_defne'],
      [N, 'Telefonu yastığın yanına koyuyorsun. Karşı apartmanda bir çocuk odasının gece lambası yanıyor. Babanın kuşları göğsünde, nefesinle hışırdıyor.'],
      [N, 'Yarın vapur, Kadıköy, çekim: Kaan, Defne, Tolga, kamera, sokakta çay içen yabancılar. Feride Hanım gerçek yüzler istiyordu. Senin gerçek yüzün hangisi?'],
      [N, 'Telefonu bırakmak üzereyken bir arama geliyor; bilinmeyen bir numara değil, rehberde kayıtlı: “Nurten Abla, muhasebe.” Saat on iki on dört.'],
      [N, 'Nurten Abla gece yarısı aramaz. Kendisi demişti: “Gece arayan ya ölüm haberi verir ya borç ister.”'],
      [N, 'Açıyorsun. Nurten Abla’nın sesi titrek ve alçak; arkada bir televizyon var, sonra bir kapı kapanıyor ve televizyon susuyor.'],
      ['nurten', 'Uyandırdım mı? Kusura bakma. Ama başka kime söyleyeceğimi bilemedim. Akşam eve geldim, çantamı açtım. Çekmecemin anahtarı yeleğimin cebinde değil.'],
      [N, 'Bir sessizlik. Nurten Abla nefes alıyor ve bir lokum kutusunun kapağının açılıp kapandığını duyuyorsun.'],
      ['nurten', 'Ofise döndüm. Bekçiyle. Çekmecem kilitli. Ama içi boş. Puantaj dosyası yok. Mavi dosya. Bu ayın dosyası. Turnike kayıtları, mesai beyanları, hepsi. Yirmi altı yılda bir kez bile kaybolmadı.'],
      [N, 'Nurten Abla’nın sesi kırılıyor, sonra toparlanıyor.'],
      ['nurten', 'Ben bir şey demiyorum. Ama bugün o dosyayı bir tek sana gösterdim. Bir de, sen giderken, Tolga masama geldi. Lokum istedi. Ben mutfağa gittim, kutu boştu diye. İki dakika. Bilmiyorum. Bilmiyorum {evlat}, bilmiyorum.'],
      [N, 'Tolga, lokum, iki dakika. Nurten Abla her kelimeyi söyleyip geri almak ister gibi. Yirmi altı yıllık masa arkadaşı. Bir abi.'],
      [N, 'Bugün o dosyayı satır satır gördün ve şimdi o dosya yok. Kimin aklında kaldı? Senin, Nurten Abla’nın; bir de dosyayı alanın.', '!bordro_al'],
      [N, 'Bugün o dosyaya bakmadın, bordronu alıp çıktın. Şimdi o dosya yok ve içinde ne olduğunu hiç bilmeyeceksin. Belki.', 'bordro_al'],
      [N, '“Sen bana öğlen o kâğıdı göstermiştin” diyor Nurten Abla. “O yüzden seni aradım. Başkasını değil.”', 'g5_nurten_ortak'],
      [N, '“Seni neden aradım bilmiyorum” diyor Nurten Abla. “Öğlen bana bir şey göstermedin. Ama aradım işte.”', 'g5_nurten_kapali'],
      [N, 'Nurten Abla ne diyeceğini bilemiyor, sen de. Gece yarısını on dört geçiyor. Yarın dokuz yirmide vapurda herkes olacak. Tolga da.']],
      son: true,
      gelecek: 'Gelecek bölüm: Ödünç Bardaklar. Kadıköy’e giden bir vapur, sokakta çay içen yabancılar, kayıp bir mavi dosya ve Arda’nın açtığı bir klasörde, bir fotoğrafın köşesinde, kulpu yapıştırılmış bir kupa.' }
  }
};
