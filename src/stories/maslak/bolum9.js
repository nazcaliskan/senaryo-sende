import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 9: "Kapanış Gecesi"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: kafe (Sıfırıncı Kat, gece), sokak (Kristal Kule lobisi, turnike, gece), ofis (Netra 23. kat, gece), ev (gece yarısından sonra).
// KARAKTERLER: yusuf, hakan, sarp, eda, deniz, nermin (telefonda).
// Okunan önceki bayraklar: kapanis_dis / kapanis_uzak / kapanis_etik, sarp_etik, sarp_yapma, sarp_kaydet, sarp_affet, eda_kasim / eda_iptal / eda_koru,
//   barista_dene, kasa_bak, kafe_kapora, makro_sifre, delil_prim, delil_kayit, delil_ilan, yagmur_saril / yagmur_ayri, firat_kabul, ilan_alinti, mail_sil.
// Bu bölümün bayrakları:
//   teslimat_gir / camdan_bak / nermin_gece    gece on bir
//   soguk_kahve / sarp_cagri / sessiz_birak    23. katta Hakan'ın karşısında
//   sim_foto / sim_birak                       (prim deliliniz yoksa) ekrandaki prim simülasyonu (sim_foto: delil prim)
//   sarp_red / sarp_girdi (+ sarp_yaninda / hizli_cik)   Sarp'ın kararı (yalnızca içeride ya da camdan Sarp reddettiyse); camdan + Sarp girdiyse bayrak yok
//   eda_isaret / yusuf_yolla                   (camdan) Eda'nın üç el sallaması
//   ifsa / ifsa_taslak / ifsa_sil              gece yarısı LinkedIn paylaşımı
//   etik_bildir / etik_bekle                   Hollanda'ya kendin yazar mısın

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'kafe', mood: 'gece', bolum: 'Bölüm 9 · Kapanış Gecesi', on: ['yusuf'], lines: [
      [N, 'Otuz Kasım, pazartesi, gece on bire yirmi var. Sıfırıncı Kat’ın kepengi yarıya kadar inik. İçeride Yusuf on iki ince belli bardağı tepsiye diziyor. Hakan Bey’in kapanış kahvesi.'],
      [N, 'Kristal Kule karşıda. Otuz iki kat, çoğu karanlık. Ama yirmi üçüncü kat ışıl ışıl. Bütün pencereler. Bir gemi gibi. Bir gece vardiyası gibi.'],
      [N, 'Bu gece burada olacağını söylemiştin. Eda’ya, Sarp’a. Camdan bakacaktın. Saat dokuzdan beri buradasın, cam kenarında, aynı masada. Üçüncü çay.', 'kapanis_dis'],
      [N, 'Uzak duracaktın. Eda’ya da Sarp’a da öyle dedin. Saat onda Yusuf aradı: “Hocam tepsi ağır. Bir gel. Sadece tepsi.” Geldin. Sadece tepsi için. Kendine de öyle söyledin.', 'kapanis_uzak'],
      [N, 'Etik hattı demiştin. Sarp yazdı mı, Eda yazdı mı, bilmiyorsun. Saat dokuzda kafeye geldin. Hollanda cevap vermezse, bu gece Maslak’ta biri bir şey görmeli.', 'kapanis_etik'],
      [N, 'Kafenin kapısında bir köpek uyuyor. Sokak köpeği. Yusuf’un “Müdür” dediği köpek. Her gece kepengin önünde yatar. Bu gece kepenk yarım açık, Müdür şaşkın. Bir gözü açık, Yusuf’a bakıyor.'],
      [N, 'Yusuf espresso makinesinin başında. Makine homurdanıyor. Gece yarısına doğru bir espresso makinesinin sesi, gündüzkünden daha yüksek. Bütün cadde susmuş, sadece bu makine konuşuyor.'],
      ['yusuf', 'On iki latte. Altısı yağsız süt, ikisi yulaf, biri şekersiz, biri ekstra köpük. Sarp yazmış. Hakan Bey’inki duble shot, sütü az. Hakan Bey sütü az sever. Bunu da biliyoruz artık.'],
      [N, 'Yusuf her bardağın altına bir kâğıt koyuyor, kimin olduğunu yazarak. Kâğıtlar küçük, el yazısı kocaman. En sondaki kâğıtta “Hakan Bey” yazıyor. Yanına Yusuf küçük bir şey çizmiş. Bir kaktüs.', 'barista_dene'],
      [N, 'Yusuf her bardağın altına bir kâğıt koyuyor. Senin cumartesi astığın “saatlik satış” kâğıdının yanına bir tane daha yapıştırmış: “Gece siparişi: 12. Hedef: 1. Kira: bir hafta.”', 'kasa_bak'],
      [N, 'Siyah önlük tezgâhın üstünde. Yusuf’un verdiği. Katlanmış. Bekliyor. Yusuf ona bakmıyor ama orada olduğunu biliyor.'],
      ['yusuf', 'Hocam, ben tek başıma da götürürüm. İki tepsi, bir asansör, yirmi üç kat. Zor değil. Ama sen gelirsen... Bilmiyorum. Sen bilirsin. Ben sormuyorum.'],
      [N, 'Yusuf bir an duruyor. Elindeki süt sürahisini bırakıyor. “Hocam” diyor. “Biliyor musun, dayım bu kafeyi yirmi yıl önce açtığında bu plazalar yoktu. Karşıda tarla vardı. Şimdi yirmi üç kat. Kafe hep aynı kaldı. Plazalar değişti, insanlar değişti, kahve aynı kaldı hocam.”'],
      [N, 'Telefon titriyor. Eda: “Pizza geldi. Hakan bağırıyor, peynirli yerine sucuklu gelmiş. Sarp ekranda. Liste açık. Saat on birde başlıyor diyor.” Sonra bir mesaj daha: “Kahve nerde?”'],
      [N, 'Telefon bir daha titriyor. Nermin Hanım. Gece on bire on beş var. “Ne yapıyorsun?” Sadece bu. Nermin Hanım gece on birde neden yazar? Sezer. Avukatlar sezer.']],
      ipucu: 'Bir binaya kahve taşımak suç değil. Ama o binada kimin seni gördüğü, iki gün sonra masada kimin ne söyleyeceğini değiştirir.',
      choices: [
        { t: 'Önlüğü bağla. Tepsinin birini al. “Hadi Yusuf.”', to: 'i1', set: 'teslimat_gir', guven: { yusuf: +1 } },
        { t: 'Yusuf’a git de. Sen camda kal, Eda’nın işaretini bekle.', to: 'i1c', set: 'camdan_bak' },
        { t: 'Nermin Hanım’ı ara. Ne derse onu yap.', to: 'i1n', set: 'nermin_gece' }] },

    i1: { set: 'sokak', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Önlüğü bağlıyorsun. Yusuf arkadan iki kere dolayıp düğümlüyor, sıkı. “Gevşek önlük, gevşek kahve” diyor. Tepsiyi alıyorsun. Altı bardak. Ağır. Ellerin titrerse altı bardak birden titrer.'],
      [N, 'Büyükdere gece yarısına doğru boş. Bir taksi, bir motokurye, bir de karşıdan karşıya geçen iki kişi, ellerinde tepsiler. Kırmızıda geçiyorsunuz. İstanbul’da herkes kırmızıda geçer. Gece daha da.'],
      [N, 'Tepsideki bardaklar her adımda bir notaya çıkıyor. İnce belli bardaklar şıngırdıyor, birbirine değiyor. Yusuf “dengeli yürü” diyor. “Dizlerini kır. Kahve dizlerden taşınır.” Bunu da kendi uydurmuş. Ama gerçekten işe yarıyor.'],
      [N, 'Karşıdan karşıya geçerken bir taksi duruyor, şoför camı indiriyor. “Bu saatte kahve mi?” diyor. “Plazaya” diyor Yusuf. Şoför başını sallıyor. “Allah kolaylık versin. Onlar hiç uyumaz.”'],
      [N, 'Kristal Kule’nin lobisi. Gece ışığı, soğuk mermerde uzun uzun yansıyor. Turnikeler kapalı. Bir masada gece güvenliği: Ramazan Abi. Altı yıl boyunca her akşam “iyi akşamlar” dediğin adam. Kırk beş yaşında, bıyıklı, elinde bir termos.'],
      [N, 'Ramazan Abi önce Yusuf’u görüyor. “Kahve mi? Netra mı? Yirmi üç?” Sonra seni görüyor. Siyah önlük, elinde tepsi. Bir saniye. İki. Termosunu masaya koyuyor.'],
      [N, 'Ramazan Abi hiçbir şey demiyor. Altı yıl “iyi akşamlar” dediğin adam şimdi sana bakıyor ve hiçbir şey demiyor. Bıyığının altında bir şey kıpırdıyor. Bir gülümseme belki. Belki bir üzüntü.'],
      [N, 'Önüne ziyaretçi defterini itiyor. Eski usul. Kâğıt, kalem. Sütunlar: Ad Soyad. Firma. Gidilen Kat. Giriş Saati. Yusuf kendi adını yazıyor: “Yusuf. Sıfırıncı Kat. 23. 22.58.” Kalemi sana uzatıyor.'],
      [N, 'Defter. Kâğıt. Kalem. Ne yazarsan yarın sabah okunur. Belki kimse okumaz. Belki Kerem Sayın okur. Belki Ramazan Abi kendi kendine okur, gece vardiyasında, termosunun yanında.']],
      next: 'i2' },

    i2: { set: 'ofis', mood: 'gece', on: ['hakan', 'sarp', 'eda', 'yusuf'], lines: [
      [N, 'Kalemi alıp adını yazıyorsun. Tam adını. Saklanacak bir şey yok, Nermin Hanım bile böyle derdi. Firma kısmına: “Sıfırıncı Kat.” Ramazan Abi okuyor. Bir kere başını sallıyor.'],
      [N, 'Sonra Ramazan Abi “iyi akşamlar” diyor. Altı yıldır her akşam sen ona derdin. Bu gece ilk defa o sana diyor. Bir defter, bir kalem, bir selam. Turnike açılıyor. Bip.'],
      [N, 'Asansör. Yirmi üç. Kapı açılıyor. Gri halı. Klima uğultusu. Pizza kokusu. Ve sesler. Bir sürü ses. Klavye tıkırtısı, kahkaha, biri “sucuklu kim istedi?” diye bağırıyor.'],
      [N, 'Altı yıl her gün yürüdüğün koridor. Tepsiyle yürüyorsun. Önlükle. Bütçe’nin eski yeri, monitörün dibi, boş. Senin ergonomik sandalyende Sarp. Ekranın önünde, sırtı dik, kravatı takılı.'],
      [N, 'Açık ofis. On kişi. Herkes masasında, pizza kutuları masaların arasında. Büyük ekranda bir tablo: “Yıllık Kapanış. Hedef. Gerçekleşen. Kalan.” Kalan sütunu kırmızı. Kırmızı rakam küçülüyor. Biri giriş yaptıkça.'],
      [N, 'Duvarda bir beyaz tahta. Üstünde Hakan Bey’in el yazısı: “HEDEF: 100. KALAN: 60. SAAT: 24.00.” Altına biri bir gülen yüz çizmiş. Belki Hakan Bey. Belki birisi alay etmek için. Gülen yüz bu ofisin en eski logosu.'],
      [N, 'Muhasebeden Seda, camdan seni ve Sarp’ı gören Seda, pizzasının başında. Seni görüyor, telefonunu çıkarıyor, sonra hemen geri koyuyor. Bu gece herkesin telefonu bir silah ve herkes silahını hemen, sessizce geri koyuyor, kimse ilk ateş eden olmak istemiyor.'],
      [N, 'Eda finans masasında, iki ekranın arasında. Seni görüyor. Gözleri kocaman. Ağzı açılıyor. Hemen kapatıyor. Pizza dilimini tabağa bırakıyor, çok yavaşça. Bir dedikoducunun hayatının gecesi.'],
      [N, 'Hakan Bey camlı odasının kapısında. Gömlek, kravat gevşek, kolları kıvrık. Elinde pizza. Yusuf’u görüyor. “Kahve!” diyor. “Nihayet!” Sonra seni görüyor.'],
      [N, 'Hakan Bey’in elindeki pizza dilimi bir an havada kalıyor. Peynir uzuyor, düşüyor. Halıya. Gri halıya bir peynir damlası. Hakan Bey bunu fark etmiyor. Hakan Bey sana bakıyor.'],
      ['hakan', 'Sen... Burada ne arıyorsun?'],
      [N, 'Ofis susuyor. Klavyeler susuyor. Biri pizzayı ağzında unutuyor. On kişi aynı anda sana bakıyor. Önlüklü, tepsili, eski çalışan. Altı yıl bu ofiste hiç bu kadar dikkat çekmedin.'],
      [N, 'Sarp sandalyesinde dönüyor. Yüzü bembeyaz. Önündeki ekranda bir form açık. Bayi kodu, sözleşme tarihi, tutar. İmleç “Kaydet” düğmesinin üstünde. Sarp’ın parmağı farenin üstünde. Kıpırdamıyor.'],
      [N, 'Hakan Bey’in duble shotu, sütü az, tepside. Altındaki kâğıtta Yusuf’un el yazısıyla “Hakan Bey.” Tepsi senin elinde. Bir adım atıyorsun.']],
      ipucu: 'On kişinin önünde söylenen bir cümle bir ofisin içinde kalmaz. Sessizlik de kalmaz.',
      choices: [
        { t: 'Bardağı uzat: “Kahveniz Hakan Bey. Duble, sütü az. Afiyet olsun.”', to: 'i3', set: 'soguk_kahve' },
        { t: 'Sarp’a dön: “Sarp. Kaydetme.” Herkesin önünde.', to: 'i3', set: 'sarp_cagri' },
        { t: 'Tepsiyi masaya bırak. Hiçbir şey söyleme. Dön, asansöre yürü.', to: 'i3', set: 'sessiz_birak' }] },

    i3: { set: 'ofis', mood: 'gece', on: ['hakan', 'sarp', 'eda'], lines: [
      [N, 'Hakan Bey bardağı alıyor. Refleks. Altı yıl biri ona kahve uzattığında aldı. Bardağa bakıyor, altındaki kâğıda. Sonra sana. Bir şey söylemek istiyor. Kelime bulamıyor. İlk defa.', 'soguk_kahve'],
      ['hakan', 'Bu... Bu bir şov mu? Bu ne? Kerem’e söyleyeceğim bunu. Biliyorsun değil mi? Bu bir... Bu bir ne?', 'soguk_kahve'],
      [N, '“Kahve, Hakan Bey” diyorsun. “Sadece kahve. Sıfırıncı Kat’tan.” Ofisin arka tarafından biri kıkırdıyor. Sonra bir başkası. Eda ağzını eliyle kapatıyor ama omuzları sarsılıyor.', 'soguk_kahve'],
      [N, '“Sarp” diyorsun. Sesin yüksek değil. Ama ofis o kadar sessiz ki herkes duyuyor. “Kaydetme.” Sarp’ın parmağı farenin üstünde. Hakan Bey bir adım atıyor.', 'sarp_cagri'],
      ['hakan', 'Ne diyorsun sen? Sarp, işine bak. Bu kişi bu şirketin çalışanı değil. Güvenliği arayın. Eda, güvenliği ara.', 'sarp_cagri'],
      [N, 'Eda telefonu alıyor. Ahizeyi kulağına götürüyor. Tuşlara basmıyor. Ahizeyi tutuyor, Hakan Bey’e bakıyor, tuşlara basmıyor. Eda altı yıldır ilk defa bir talimatı yerine getirmiyor.', 'sarp_cagri'],
      [N, 'Tepsiyi en yakın masaya bırakıyorsun. Bardaklar şıngırdıyor, hiçbiri devrilmiyor. Bir şey demiyorsun. Dönüyorsun. Asansöre yürüyorsun. Arkanda on kişinin sessizliği, senin söylediğin her şeyden daha yüksek.', 'sessiz_birak'],
      [N, 'Hakan Bey arkandan bir şey demiyor. Diyemiyor. Önlüklü bir eski çalışana arkasından ne denir? Hiçbir İK eğitiminde bu yok.', 'sessiz_birak'],
      [N, 'Büyük ekranda Kapanış tablosu. Ve ekranın köşesinde, küçük bir pencere açık kalmış. Hakan Bey’in bilgisayarından yansıtılan. Başlık: “Yıllık Prim Simülasyonu. Brüt.” Altında isimler, rakamlar. En üstte Hakan Akın.', '!delil_prim'],
      [N, 'Brüt. Kapanış rakamı ne olursa olsun, prim brütten hesaplanıyor. Altmış sözleşme girilirse, Hakan Bey’in yıllık primi iki katına çıkıyor. Ekranda. Herkesin önünde. Kimse bakmıyor çünkü herkes sana bakıyor.', '!delil_prim'],
      [N, 'Telefonun cebinde. Ekran üç metre ötede. Bir fotoğraf. Bir saniye. Kimse görmez. Herkes görür.', '!delil_prim'],
      [N, 'Ekranın köşesinde küçük bir pencere: “Yıllık Prim Simülasyonu.” Sarp’ın sana gösterdiği tablonun yıllık hâli. Sende zaten var. Bakmıyorsun bile. Gözün Sarp’ta.', 'delil_prim']],
      ipucu: 'Bir ekran bir saniyede kapanabilir. Ama o saniyede ne yaptığın, odadaki herkesin seni nasıl hatırlayacağını belirler.',
      choices: [
        { t: 'Telefonu çıkar. Ekranın fotoğrafını çek.', to: 'i3r', set: 'sim_foto', delil: 'prim', if: '!delil_prim' },
        { t: 'Fotoğraf çekme. Gözünü Sarp’tan ayırma.', to: 'i3r', set: 'sim_birak' }] },

    i3r: { set: 'ofis', mood: 'gece', route: [['sarp_cagri', 'i4r'], ['sarp_yapma', 'i4r'], ['sarp_etik', 'i4r'], ['kapanis_etik', 'i4r'], ['sarp_kaydet', 'i4r'], ['', 'i4g']] },

    i4r: { set: 'ofis', mood: 'gece', on: ['hakan', 'sarp', 'eda'], lines: [
      [N, 'Telefonu çıkarıyorsun. Klik. Ekran, tablo, isimler. Hakan Bey sesi duyuyor ama ne olduğunu anlamıyor. Kimse anlamıyor. Bir telefonun deklanşör sesi, bir ofiste, gece yarısına beş kala.', 'sim_foto'],
      [N, 'Sarp ayağa kalkıyor. Sandalye geriye kayıyor. Ergonomik sandalye. Senin sandalyen. Duvara çarpıyor. Sarp’ın elleri titremiyor bu sefer. Kulakları kırmızı değil. Yüzü düz.'],
      ['sarp', 'Ben bunu kaydetmiyorum Hakan Bey. Altmış bayiyi. Benim adımla. Kaydetmiyorum.'],
      [N, 'Ofis donuyor. Pizza kutusundan bir dilim kayıp yere düşüyor. Kimse almıyor. Hakan Bey Sarp’a bakıyor. Sonra sana. Sonra yine Sarp’a.'],
      ['hakan', 'Sen ne dediğinin farkında mısın Sarp? Bu senin terfin. Senin ekibin. Senin borcun. KYK borcun. Kim ödeyecek onu?'],
      [N, 'KYK borcu. Hakan Bey bunu biliyor. Sarp ona anlatmış olmalı, ilk hafta, bir kahve molasında. Hakan Bey her şeyi not alır. Kaldıraçları.'],
      ['sarp', 'Ben öderim. Yavaş öderim. Ama benim adımla yalan ödemem.'],
      [N, 'Sarp bunu bir LinkedIn cümlesi gibi söylemiyor. Annesinin bir öğretmen olduğunu bilen biri gibi söylüyor. Eda masasında, iki ekranının arkasında, sessizce ağlıyor. Ya da gülüyor. İkisi aynı anda.'],
      [N, 'Sarp telefonunu cebinden çıkarıyor. Ekranda bir mail. Gönderilmiş. Saat 21.47. Alıcı: Netra Global Ethics. Konu: “Year-end closing, Istanbul.” Sarp telefonu Hakan Bey’e göstermiyor. Sadece masaya koyuyor. Ekran yukarı.', 'sarp_etik'],
      [N, 'Sarp telefonunu cebinden çıkarıyor. Ekranda bir mail. Taslaktaydı. Sarp sana bakıyor. Sonra Gönder’e basıyor. Saat 23.04. Alıcı: Netra Global Ethics. Hakan Bey bunu görmüyor. Eda görüyor.', 'kapanis_etik'],
      [N, 'Sarp telefonundaki notu açıyor. “Kapanış.” Uzun bir liste. Saatler, cümleler, isimler. Sarp listeyi kaydırıyor, Hakan Bey’e çevirmeden. Sadece kendine. Bir kere. Sonra telefonu cebine koyuyor.', 'sarp_kaydet'],
      [N, 'Hakan Bey Sarp’ın sandalyesine geçiyor. Senin sandalyene. Kendi kullanıcı adıyla giriş yapıyor. “Ben girerim” diyor. “Benim şirketim. Ben girerim.” Parmakları klavyede. Hızlı. Öfkeli.'],
      [N, 'Ofisteki on kişi birbirine bakıyor. Biri ceketini alıp sessizce asansöre yürüyor. Bir başkası. Sonra üçüncüsü. Kimse “iyi geceler” demiyor. Bir kapanış gecesi, bir kaçış gecesine dönüyor.'],
      [N, 'Eda’nın ekranında bir pencere açılıyor. Finans onay ekranı. Her giriş Eda’nın önüne düşüyor. Kullanıcı: hakan.akin. Saat: 23.06. Bayi kodu. Tutar. Eda hiçbir şeye tıklamıyor. Sadece ekranda kalmasına izin veriyor. Kayıt, kayıttır.'],
      [N, 'Eda telefonunu masanın altında tutuyor. Onay ekranının fotoğrafı. Saat, kullanıcı adı, bayi kodu. Bir, iki, on. Eda “Kasım listesi” demişti. Şimdi Kasım listesi Hakan Bey’in kendi adıyla yazılıyor.', 'eda_kasim'],
      [N, 'Sarp ayakta, ellerini nereye koyacağını bilmeden. Hakan Bey klavyede. Ofis yavaş yavaş işine dönüyormuş gibi yapıyor. Ama kimse bir şey yapmıyor. Herkes Sarp’a bakıyor. Sonra sana.']],
      ipucu: 'Bir insan bir kere hayır dediğinde yalnız kalmamalı. Ama senin orada kalman da bir bedel.',
      choices: [
        { t: 'Sarp’ın yanına git. Omzuna elini koy. Bir şey deme.', to: 'i5', set: ['sarp_red', 'sarp_yaninda'] },
        { t: 'Yusuf’a başını salla. Hemen çıkın. Bu gece fazla kaldınız.', to: 'i5', set: ['sarp_red', 'hizli_cik'] }] },

    i4g: { set: 'ofis', mood: 'gece', on: ['hakan', 'sarp', 'eda'], lines: [
      [N, 'Telefonu çıkarıyorsun. Klik. Ekran, tablo, isimler. Hakan Bey sesi duyuyor ama ne olduğunu anlamıyor. Bir telefonun deklanşör sesi, bir ofiste, gece yarısına beş kala.', 'sim_foto'],
      [N, 'Sarp ekrana dönüyor. Parmağı farenin üstünde. Bir saniye. İki. Sonra tıklıyor. “Kaydet.” Ekranda yeşil bir tik. Bir sözleşme. Sonra bir tane daha. Sonra bir tane daha.'],
      [N, 'Sarp sana bakmıyor. Bakamıyor. Kulakları kıpkırmızı. Alarm lambası. Bir tik daha. Hakan Bey’in yüzüne renk geri geliyor. Kahvesinden bir yudum alıyor. Duble, sütü az.'],
      ['hakan', 'Gördün mü? İş böyle yürür. Kahve için teşekkürler. Şimdi lütfen. Sıfırıncı Kat’ın da işi vardır herhalde.'],
      [N, 'Sarp kaydediyor ve sen izliyorsun. Bir zamanlar senin sandalyendi. Bir zamanlar senin makrondu. Bir zamanlar senin sorundu. Şimdi Sarp’ın yeşil tikleri.'],
      [N, 'Ama Eda’nın ekranında bir pencere açılıyor. Finans onay ekranı. Her giriş Eda’nın önüne düşüyor. Kullanıcı: sarp.yilmaz. Saat: 23.06. Ama altında bir satır daha: “Talimat veren: hakan.akin.” Sistem, talimatı vereni de yazıyor. Kimse bunu bilmiyordu. Eda biliyordu.'],
      [N, 'Eda telefonunu masanın altında tutuyor. Onay ekranının fotoğrafı. Saat, kullanıcı, talimat veren. Bir, iki, on. Kasım listesi. Hakan Bey’in adı her satırın altında, küçük harflerle.', 'eda_kasim'],
      [N, 'Eda telefonunu masanın altında tutmuyor. Eda’yı korudun. Eda sadece izliyor. Ekranda “talimat veren” satırı. Eda bunu görüyor. Hafızasına yazıyor. Eda’nın hafızası bir bulut.', '!eda_kasim'],
      [N, 'Yusuf boş tepsileri topluyor. Sana bakıyor. Gitme zamanı. Sarp bir tik daha atıyor. Hakan Bey kahvesini bitiriyor.']],
      ipucu: 'Bir yanlışı izlemek ona ortak olmak değildir. Ama izlerken nerede durduğun, bir gün anlatılacak.',
      choices: [
        { t: 'Sarp’ın masasına bir bardak bırak. Onun lattesi. Yağsız. Bir şey deme.', to: 'i5', set: ['sarp_girdi', 'sarp_yaninda'] },
        { t: 'Yusuf’la hemen çık. Arkana bakma.', to: 'i5', set: ['sarp_girdi', 'hizli_cik'] }] },

    i1c: { set: 'kafe', mood: 'gece', on: ['yusuf?!yusuf_yolla'], lines: [
      [N, 'Yusuf iki tepsiyi birden alıyor. Biri sol elinde, biri sağ elinde. “Kolay” diyor. Hiç kolay görünmüyor. Kapıdan çıkarken omzuyla itiyor. Kapının çanı. Yusuf karşıya geçiyor, gece ışığında, iki tepsiyle, bir cambaz gibi.'],
      [N, 'Cam kenarındasın. Kafede yalnızsın. Saat yedi dakika geri. Gerçek saat on bir. Kafenin saati on bire yedi var. Bu kafede zaman yavaş akar. Bu gece de akmıyor.'],
      [N, 'Kristal Kule’nin lobisi. Yusuf ziyaretçi defterine bir şey yazıyor. Ramazan Abi, gece güvenliği, altı yıl boyunca her akşam “iyi akşamlar” dediğin adam, Yusuf’a bir şey soruyor. Yusuf karşıyı, kafeyi gösteriyor. Ramazan Abi dönüp bakıyor. Camdan sana.'],
      [N, 'Ramazan Abi elini kaldırıyor. Sana. Camın öbür tarafından. Bir selam. Sen de elini kaldırıyorsun. Altı yıl sonra, iki cam arasında, bir selam.'],
      [N, 'Yusuf asansörde kayboluyor. Yirmi üçüncü katın pencereleri ışıl ışıl. Bir dakika. İki. Beş. Telefon titriyor. Eda: “Kahve geldi. Hakan Yusuf’a ‘hesabı şirkete yaz’ dedi. Yusuf ‘peşin’ dedi. Hakan güldü.”'],
      [N, 'Sonra hiçbir şey. On dakika. Yirmi üçüncü katın pencereleri. Bir pencerede bir siluet. Eda mı? Hayır, Eda’nın masası arka tarafta. Bir siluet. Biri camda duruyor, aşağı, kafeye bakıyor.'],
      [N, 'Sonra siluet elini kaldırıyor. Bir kere. İki kere. Üç kere. Üç kere sallarsam bir şey var demek, demişti Eda. Film gibi ama gerçek.'],
      [N, 'Telefon titriyor. Eda: “Sarp durdu. Ekranın başında. Hakan bağırıyor. Sen burada olsan...” Mesaj yarım. Eda yazmayı bırakmış. Ne oldu?'],
      [N, 'Yusuf hâlâ yukarıda. Tepsiler yukarıda. Sen aşağıda. Bir cam, bir cadde, yirmi üç kat. Eda’nın üç el sallaması bir şey istiyor. Ne?']],
      ipucu: 'Camın bu tarafında kalmak da bir karar. Ama camın öbür tarafındakiler senden bir şey bekliyor.',
      choices: [
        { t: 'Eda’yı ara. Hoparlörü açmasını iste. Dinle. Bir şey söyle.', to: 'i3c', set: 'eda_isaret', guven: { eda: +1 } },
        { t: 'Yusuf’a yaz: “Sarp’ın yanında dur. Bir şey deme, sadece dur.”', to: 'i3c', set: 'yusuf_yolla', guven: { yusuf: +1 } }] },

    i3c: { set: 'kafe', mood: 'gece', route: [['sarp_yapma', 'i4cr'], ['sarp_etik', 'i4cr'], ['kapanis_etik', 'i4cr'], ['sarp_kaydet', 'i4cr'], ['eda_isaret', 'i4cr'], ['', 'i4cg']] },

    i4cr: { tel: { ad: 'Eda', tur: 'dm' }, set: 'kafe', mood: 'gece', on: ['eda'], lines: [
      [N, 'Eda açıyor. Hoparlöre alıyor. Telefonu masanın üstüne, ekran aşağı koyuyor. Bir ofisin sesi telefondan kafeye akıyor. Klavyeler. Klima. Ve Hakan Bey’in sesi.', 'eda_isaret'],
      [N, 'Hakan Bey bağırıyor. “Kaydet Sarp!” Sonra bir sessizlik. Sonra Sarp’ın sesi. Uzaktan, ama net.', 'eda_isaret'],
      [N, 'Yusuf’a yazıyorsun. Yusuf okuyor, başını kaldırıyor, camdan sana bakıyor. Sonra tepsileri bırakıp Sarp’ın masasının yanına gidiyor. Hiçbir şey demeden. Sadece duruyor. Önlüklü bir barista, bir ekip liderinin yanında.', 'yusuf_yolla'],
      [N, 'Hoparlöre konuşuyorsun. Tek kelime: “Sarp.” Sonra: “Kaydetme.” Sesin bir telefondan, bir masanın üstünden, yirmi üçüncü kata yayılıyor. Ofis bir an susuyor. Herkes Eda’nın telefonuna bakıyor.', 'eda_isaret'],
      ['sarp', 'Kaydetmiyorum Hakan Bey. Benim adımla değil. Bunu kaydetmiyorum.'],
      ['eda', 'duydun mu?? duydun mu. sarp söyledi. herkesin önünde. hakan kıpkırmızı'],
      ['eda', 'hakan kendi kullanıcısıyla giriyor şimdi. kendisi. benim ekranıma düşüyor her biri. kullanıcı: hakan.akin. saat 23.06'],
      ['eda', 'fotoğrafını çekiyorum. masanın altından. her birini. kasım listesi bu. kendi adıyla yazıyor', 'eda_kasim'],
      ['eda', 'fotoğraf çekmiyorum. sen beni korumuştun ya. ama görüyorum. hepsini görüyorum. hafızam bulut', 'eda_koru'],
      [N, 'Telefonda bir ses: Yusuf. “Hakan Bey, kahvenizi unuttunuz.” Sonra bir kapı sesi. Sonra kahkaha, birinden, ofisin arka tarafından. Sonra Hakan Bey’in kapısı kapanıyor. Gürültüyle.'],
      [N, 'Yirmi üçüncü katın camında bir siluet. Eda. Bu sefer tek kere el sallıyor. Uzun. Yavaş. Bir veda gibi değil. Bir “gördün mü” gibi.']],
      ipucu: 'Gördüğünü söylemek de bir taraf seçmektir.',
      choices: [
        { t: 'Eda’ya yaz: “Gördüm. Sarp’a söyle, yalnız değil.”', to: 'i5', set: ['sarp_red', 'sarp_yaninda'], guven: { eda: +1 } },
        { t: 'Kepengi indir. Yusuf’u bekle. Bu gece başka bir şey yapma.', to: 'i5', set: ['sarp_red', 'hizli_cik'] }] },

    i4cg: { tel: { ad: 'Eda', tur: 'dm' }, set: 'kafe', mood: 'gece', on: ['eda'], lines: [
      [N, 'Yusuf’a yazıyorsun. Yusuf okuyor, Sarp’ın masasının yanına gidiyor. Duruyor. Ama Sarp ona bakmıyor. Sarp ekrana bakıyor.'],
      ['eda', 'sarp kaydetti. bir tane. sonra bir tane daha. hakan arkasında durup kahvesini içiyor. sarp ağlamıyor. kıpkırmızı'],
      ['eda', 'ama bir şey var. benim ekranıma düşüyor her giriş. kullanıcı sarp ama altında “talimat veren: hakan.akin” yazıyor. sistem yazıyor. kimse bilmiyordu bunu'],
      ['eda', 'fotoğrafını çekiyorum. masanın altından. her birini. kasım listesi bu. altında hakanın adı', 'eda_kasim'],
      ['eda', 'fotoğraf çekmiyorum. sen beni korumuştun ya. ama görüyorum. hepsini. hafızam bulut', 'eda_koru'],
      [N, 'Yusuf asansörden iniyor, tepsisiz. Lobide Ramazan Abi’yle bir şey konuşuyor. Ramazan Abi termosundan Yusuf’a bir kapak çay dolduruyor. Gece güvenliğinin çayı. Yusuf içiyor, karşıya geçiyor.'],
      [N, 'Yusuf kafeye giriyor. Kapının çanı. Önlüğünü çıkarıyor. Sana bakıyor. “Sarp kaydetti hocam” diyor. “Ama yüzü. Yüzünü görmen lazımdı. Kaydederken bir yandan ölüyordu.”'],
      [N, 'Yusuf’un elinde bir şey var. Bir kâğıt. Peşin ödenmiş hesap. On iki latte. Hakan Bey kendi kartıyla ödemiş. Fişin üstünde: “Hakan Akın. 23.09.” Yusuf fişi tezgâhın üstüne koyuyor. “Hatıra” diyor.']],
      next: 'i5' },

    i1n: { set: 'kafe', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Nermin Hanım’ı arıyorsun. İlk çalışta açıyor. Arkasında televizyon yok. Sessizlik. Nermin Hanım da uyumuyor.'],
      ['nermin', 'Biliyordum. Kafedesin. Karşıdasın. Bak beni dinle. O binaya girme. Kahve de taşıma. Bir hafta sonra bir avukat “müvekkil gece yarısı eski işyerine izinsiz girdi” der. İzinli de olsa der. Girme.'],
      ['nermin', 'Ne olacaksa, olacak. Sen görmesen de olacak. Kayıtlar kalır. Sistemler yazar. Sen evine git. Çarşamba sabah dokuzda büromdasın. Bu gece bir şey yaparsan, çarşamba elimiz zayıflar.'],
      [N, 'Nermin Hanım’ın sesi sert ama yorgun. Bir avukat gece on birde bir müvekkili binadan uzak tutmak için konuşuyor. Bu da bir tür savunma.'],
      [N, 'Yusuf iki tepsiyle karşıya geçiyor. Lobide Ramazan Abi. Altı yıl “iyi akşamlar” dediğin gece güvenliği. Yusuf asansörde kayboluyor.'],
      [N, 'Kafede beklemiyorsun. Nermin Hanım’ın dediği gibi. Kepengin altından çıkıyorsun, metroya yürüyorsun. Son metro. Arkana bakmıyorsun. Yirmi üçüncü kat ışıl ışıl arkanda.'],
      [N, 'Metroda telefon titriyor. Eda: “Kahve geldi. Yusuf çok tatlı. Hakan bağırıyor. Sarp ekranın başında. Bekliyor.” Sonra bir mesaj daha, on dakika sonra.'],
      [N, 'Zincirlikuyu’da aktarma. Metrobüs. Gece yarısı metrobüsü boş. Bir kişi uyuyor, bir kişi telefonla konuşuyor. Bir de sen. Telefon bir daha titriyor.'],
      ['eda', 'Hakan bağırıyor. Sarp ekranın başında. Her giriş benim ekranıma düşüyor, altında “talimat veren: hakan.akin” yazıyor. Sistem yazıyor. Kimse bilmiyordu. Ben biliyorum. Saat saat.'],
      ['eda', 'Sonra anlatırım. Şimdi yazamam. Hakan arkamda.'],
      [N, 'Telefonu cebine koyuyorsun. Köprüden geçerken Boğaz’a bakıyorsun. Karanlık. Bir vapur, ışıklı, karşıya geçiyor. Bu saatte kimin vapuru? Gece vardiyasının.']],
      ipucu: 'Uzakta durmak, olan biteni durdurmaz. Ama sana ne kadarının kalacağını belirler.',
      choices: [
        { t: 'Eda’ya yaz: “Kendini koru. Ama gördüğünü unutma.”', to: 'i5', set: 'eda_isaret', guven: { eda: +1 } },
        { t: 'Yusuf’a yaz: “Kahveyi bırak, Sarp’ın yanında bir dakika dur. Sonra çık.”', to: 'i5', set: 'yusuf_yolla', guven: { yusuf: +1 } }] },

    i5: { set: 'ev', mood: 'gece', on: ['deniz?yagmur_saril'], lines: [
      [N, 'Gece birde eve giriyorsun. Önlük hâlâ üstünde. Çıkarmayı unutmuşsun. Deniz kanepede uyuyakalmış, laptop dizinde, ekranda bir otel çizimi. Bodrum değil. Bir kafe. Sıfırıncı Kat’ın planı. Yeni versiyonu.', 'teslimat_gir'],
      [N, 'Gece birde eve giriyorsun. Deniz kanepede uyuyakalmış, laptop dizinde. Bir kafe planı ekranda. Kenarında küçük bir yazı: “v3. Sadece hayal. Belki.”', '!teslimat_gir'],
      [N, 'Önlüğü çıkarıp sandalyenin üstüne asıyorsun. Takım elbisenin yanına. Takım elbise ve önlük, yan yana, aynı sandalyede. İki hayat. Bir sandalye.', 'teslimat_gir'],
      [N, 'Gece metrobüsüyle gelmişsin. Uzunçayır’dan eve yürüdün. Hasanpaşa yokuşu gece yarısı boş. Bir fırın açık, ertesi günün ekmeği pişiyor. Sıcak ekmek kokusu, soğuk kasım havası. Bir gecenin sonu, bir sabahın başı.'],
      [N, 'Apartmanın kapısında Cevdet Bey’in ışığı yanıyor. Cevdet Bey de uyumuyor. Merdivendeki saksılar karanlıkta. Fesleğen hâlâ orada, Deniz’in fesleğeni. Kasımda bile yeşil, inatla, kirasız.'],
      [N, 'Mutfakta bir bardak su. Sonra masaya oturuyorsun. Telefonunu açıyorsun. LinkedIn. Ana sayfa. Hakan Bey üç saat önce bir şey paylaşmış. “Yıl sonu kapanışında ekibimle gurur duyuyorum. Gece yarısı bile birlikteyiz. 🚀”'],
      [N, 'Paylaşımın altına Sarp yorum yazmamış. Ama Sarp’ın profiline bakıyorsun. Kapak fotoğrafı değişmiş. Eskiden Kristal Kule’nin bir fotoğrafıydı. Şimdi düz siyah. Hiçbir şey yazmıyor.', 'sarp_red'],
      [N, 'Altında bir fotoğraf. Pizza kutuları, gülen yüzler, büyük ekran. Fotoğrafın köşesinde, eğer dikkatli bakarsan, bir tepsi. İnce belli bardaklar. Ve bir siyah önlüğün yarısı. Senin önlüğün. Hakan Bey bunu fark etmeden paylaşmış.', 'teslimat_gir'],
      [N, 'Elli iki beğeni. Burcu Hanım alkış atmış. Kerem Sayın beğenmiş. Sarp beğenmemiş. Eda beğenmemiş.'],
      [N, 'Parmakların yazmaya başlıyor. Bir paylaşım. “Netra’da altı yıl çalıştım. Eylülde bir soru sordum. Kasımda çıkarıldım. Bu gece yirmi üçüncü katta altmış sözleşme girildi. Hepsi aralıkta iptal edilecek. Neden mi? Yıllık prim.”'],
      [N, 'Yazıyorsun. Hakan Bey’in adını yazmıyorsun ama herkes bilecek. Rakamları yazıyorsun. Kırk bir. Otuz sekiz. Altmış. Bir de son cümle: “Peçeteyi kim koydu, biliyorum.”'],
      [N, 'Yazdıkça hızlanıyorsun. Cümleler kendiliğinden geliyor. Üç haftadır kafanda kurduğun bütün cümleler. Boğaziçi odası. Peçete. Vapur. Kapanış. Hepsi bir paylaşımın içine sığıyor. Üç haftalık bir hayat, iki yüz kelime.'],
      [N, 'Paylaşımı bir kere okuyorsun. İyi yazılmış. Altı yıl rapor yazdın, ilk defa gerçekten bir şey anlatıyorsun. Rakamlar doğru. Tarihler doğru. Ama doğru olan her şey, söylenmesi doğru olan şey midir?'],
      [N, 'Paylaşım hazır. Mavi düğme. “Yayınla.” Parmağın düğmenin üstünde. Sarp’ın parmağı da üç saat önce böyle bir düğmenin üstündeydi. Gece biri on dört geçiyor.'],
      [N, 'Bir paylaşım, binlerce kişi. Yarın sabah herkes okur. Kerem Sayın okur. Arabulucu Levent Bey okur. Orhan Bey okur. Annenin teyzesi okur. Ama bir de şu var: yarın değil, iki Aralık’ta bir masaya oturacaksın.'],
      [N, 'Nermin Hanım ne derdi? Biliyorsun ne derdi. Ama Nermin Hanım şu an uyuyor. Sen uyumuyorsun.']],
      ipucu: 'Bir paylaşım gerçeği söyleyebilir. Ama bir masada söylenmesi gereken bir gerçeği önceden söylemek, masayı devirebilir.',
      choices: [
        { t: 'Yayınla. Herkes bilsin.', to: 'i6', set: 'ifsa' },
        { t: 'Taslağa kaydet. Belki sonra. Belki hiç.', to: 'i6', set: 'ifsa_taslak' },
        { t: 'Sil. Hepsini. Bu bir paylaşım değil. Bu bir dava.', to: 'i6', set: 'ifsa_sil' }] },

    i6: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Yayınla. Mavi düğme bir an griye dönüyor, sonra yeşil bir tik. “Paylaşımınız yayında.” Saat 01.15. Bir dakika. İki beğeni. Beş dakika. On dört. Biri “cesur” yazmış. Biri “avukatın var mı?” yazmış.', 'ifsa'],
      [N, 'On beşinci dakikada telefonun çalıyor. Nermin Hanım. Gece biri yirmi geçe. Uyumuyormuş. “Sil” diyor. “Şimdi. Hemen.” Sesi sert değil. Yorgun. “Sildin mi? Silsen de ekran görüntüsü alınmıştır. Ama sil.”', 'ifsa'],
      [N, 'Siliyorsun. Ama Nermin Hanım haklı. Birileri ekran görüntüsü almıştır. Bir paylaşım internette bir kere yaşar, ama hiç ölmez. Kerem Sayın’ın bürosunda bir klasör daha açılacak.', 'ifsa'],
      [N, 'Taslağa kaydediyorsun. Ekranın altında küçük bir yazı: “Taslaklar (1).” Bir sayı. Bir ihtimal. Bir bomba, pimi çekilmemiş.', 'ifsa_taslak'],
      [N, 'Siliyorsun. Harf harf değil. Hepsini seçip siliyorsun. Ekran boş. Bir boş ekran, bir dolu ekrandan daha ağır olabilir. Ama doğru ağır.', 'ifsa_sil'],
      [N, 'Deniz uyanıyor. Gözlerini ovuyor. Seni masada görüyor. Telefonun ışığı yüzünde. “Saat kaç?” diyor. “Bir buçuk.” Deniz kalkıp yanına geliyor, omzuna çenesini koyuyor.'],
      ['deniz', 'Ne oldu? Anlat. Ama kısa. Uykum var. Ama anlat.'],
      [N, 'Anlatıyorsun. Kısa. Kahve. Ramazan Abi. Sarp. Eda. Hakan Bey’in pizzası, halıya düşen peynir. Deniz peynir kısmında gülüyor. Uykulu bir gülüş.'],
      [N, 'Sonra Deniz bir şey soruyor. “Hollanda?” diyor. “Etik hattı? Sarp yazdı mı? Sen yazdın mı?” Deniz duvardaki yapışkan notlara bakıyor. Bir not boş. Deniz o notu iki gün önce yapıştırmıştı. Üstünde: “Hollanda?”'],
      [N, 'Deniz yapışkan notu duvardan alıyor. “Hollanda?” Soru işareti büyük. Deniz’in el yazısı gece yarısı bile düzgün. Notu sana uzatıyor. Kararı sana bırakıyor. Bu ay Deniz’in en çok yaptığı şey bu oldu: kararı sana bırakmak, ama yanında durmak.'],
      [N, 'Netra’nın etik hattı. Herkesin bildiği, kimsenin aramadığı numara. Bir mail adresi. İngilizce. Anonim olabilir ya da adını yazabilirsin. Sarp yazdıysa, ikinci bir mail güç olur. Sarp yazmadıysa, ilk mail sen olursun.'],
      [N, 'Ama yazarsan, bu artık senin davan olmaz. Netra’nın meselesi olur. Hollanda’nın. Bir soruşturma. Belki aylar. Belki hiç. Belki Hakan Bey’in arabasından bir lastik eksilir. Belki hiçbir şey olmaz.']],
      ipucu: 'Bir şirkete onun kendi kurallarıyla seslenmek, bir masada pazarlık etmekten farklıdır. Biri dava kazanır, öbürü bir şeyi değiştirir. Belki ikisi birden.',
      choices: [
        { t: 'Yaz. Kendi adınla. İngilizce. Kısa. Rakamlarla.', to: 'i7', set: 'etik_bildir', guven: { deniz: +1 } },
        { t: 'Bekle. Önce çarşamba. Masa. Sonra Hollanda.', to: 'i7', set: 'etik_bekle' }] },

    i7: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Yazıyorsun. Deniz İngilizceni düzeltiyor. “Prim değil, bonus” diyor. “Hollandalılar bonus der.” Altı paragraf. Kırk bir, otuz sekiz, altmış. Tarihler. Kimse. Hakan Bey’in adını yazıyorsun. Kendi adını yazıyorsun. Gönder. Saat 02.04.', 'etik_bildir'],
      [N, 'Deniz bir kere başını omzuna vuruyor. “Bitti” diyor. “Bir şey bitti.” Bir şey bitmedi, ikiniz de biliyorsunuz. Ama bir şey gönderildi. Gönderilen şey geri gelmez.', 'etik_bildir'],
      [N, 'Telefonu kapatıyorsun. Deniz başını sallıyor. “Çarşamba” diyor. “Önce masa.” Nermin Hanım da böyle derdi. Deniz bu ay Nermin Hanım gibi konuşmayı öğrendi. Avukatlar bulaşıcı.', 'etik_bekle'],
      [N, 'Yatıyorsunuz. Deniz hemen uyuyor. Sen tavana bakıyorsun. Bir gün sonra salı. İki gün sonra çarşamba. Saat on. Çağlayan. Oda dört. Levent Bey’in çayı.'],
      [N, 'Deniz uykusunda bir şey mırıldanıyor. “Avize” gibi bir şey. Gülümsüyorsun. Deniz rüyasında bile bir mekân çiziyor. Sen rüyanda bir tablo görüyorsun. Sütun A, sütun B, sütun C. Hepsi doğru.'],
      [N, 'Salı geçiyor. Bir gün. Kimse aramıyor. Sarp yazmıyor. Eda bir kere “iyiyim” yazıyor. Yusuf kafenin fotoğrafını atıyor, boş, sabah yedide. Annen “yarın dua ediyorum” yazıyor. Baban yazmıyor. Baban “hadi” der.'],
      [N, 'Salı öğlen Nermin Hanım’la telefonda konuşuyorsun. Her şeyi anlatıyorsun. Kahveyi, Sarp’ı, Eda’yı. Nermin Hanım uzun süre susuyor. Sonra “peki” diyor. “Yarın dokuzda gel. Kahvaltı yapma. Bu sefer aç karnına gel. Açlık insanı keskin yapar.”'],
      [N, 'Nermin Hanım “Hollanda” kelimesini duyunca bir şey söylemiyor. Sonra “Kerem bunu biliyorsa yarın başka bir Kerem gelir” diyor. “Korkmuş bir Kerem. Korkmuş Kerem daha iyi teklif verir. Ya da daha kötü bir şey yapar.”', 'etik_bildir'],
      [N, 'Yusuf’tan bir mesaj: “Rıza dayım aradı. Zincirci yine gelmiş, ‘kapora alındı’ demiş dayım. Zincirci gitmiş. Hocam. Saat hâlâ yedi dakika geri. Dokunmadım.”', 'kafe_kapora'],
      [N, 'Yusuf’tan bir mesaj: “Dayım bugün son kez sordu. Zincirci cuma imza atacak. Yani... Hocam. Bir gün daha var. Saat hâlâ yedi dakika geri.”', '!kafe_kapora'],
      [N, 'Salı akşam bir mail. Gönderen: Av. Kerem Sayın. Kısa. Konu: “Yarınki Toplantı.”'],
      [N, '“Müvekkil şirketin Satış Direktörü Sayın Hakan Akın, yarınki arabuluculuk toplantısına bizzat katılacaktır. Ayrıca şirketimiz, toplantıda yeni bir öneri sunacaktır.”'],
      [N, 'Hakan Bey geliyor. Bizzat. Vapurdan sonra, otoparktan sonra, kapanış gecesinden sonra, yarın bir masada yüz yüze. Yeni bir öneri. Ne?'],
      [N, 'Salı gecesi. Sandalyenin üstünde lacivert kazak. Annenin ördüğü. Kolları uzun. Buzdolabında tarhana kavanozu. Son kaşık. Kapağında: “Sınavdan önce.”'],
      [N, 'Telefonda annenden bir fotoğraf daha. Bursa’da mutfak. Masada iki fincan çay. Biri annenin, biri babanın. Babanın fincanının yanında gazete, ilan sayfası açık, bir ilanın yanında kurşun kalemle yıldız. Altında annenin yazısı: “Baban hâlâ bakıyor.”'],
      [N, 'Pencerede Bütçe. Bir kaktüs, bir aydır bu evde. Altı yıl bir masada. Bir gün bir kutuda. Şimdi bir pencerede. Bütçe’nin tepesinde bir şey var. Küçük. Pembe. Bir tomurcuk.'],
      [N, 'Kaktüs çiçek açıyor. Altı yıldır büyümeyen, hiç çiçek açmayan Bütçe. Bir pencerede, Hasanpaşa’nın sokak lambasının önünde, kasımın son gecesinde. Deniz uyuyor. Kimseye söyleyemiyorsun. Yarın söylersin. Yarın çok şey söyleyeceksin.']],
      son: true,
      gelecek: 'Final: Arabulucu Masası. Çağlayan, oda dört, sabah on. Hakan Bey bizzat geliyor ve cebinde yeni bir öneri var. Masada dört maaş, bir gizlilik maddesi ve bir kalem. Kafede elli binlik bir kapora, Fırat’ta bir yedi Aralık. Ve bir kaktüs, ilk kez çiçek açarken.' }
  }
};
