import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 5: "Yeşil Defter"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: ev (Necdet'in dairesi, 12 numara; senin dairen), apartman (sahanlık), kafe (Moda kahvecisi).
// KARAKTERLER: lal, ferruh, hulusi, ezgi, kaya, gulseren.
// Okunan önceki bayraklar: ezgi_yardim, hulusi_sor, delil_kamera / kamera_nalan / kamera_sakla, delil_anahtar, delil_klasor,
//   lal_anlat / lal_teselli, remzi_savun / remzi_sus / remzi_burak, kaya_flort, gulseren_rahat.
// Bu bölümün bayrakları:
//   ev_foto / ev_masa / ev_kasa                    Necdet'in dairesinde ilk neye baktın
//   lal_yakin / lal_is                             Lal'le mektubun başında
//   kapi_sakla / kapi_lal / kapi_soru              Ferruh kapıda
//   selim_hulusi / selim_ezgi                      Selim'i doğrulamak (ikisi de delil fatura)
//   teklif_kabul / teklif_red / teklif_kayit       Ferruh'un denetim kurulu teklifi

export const cast = {};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev a5_defter, yan a5_yan. e4 süreli karar (varsayılan teklif_red).
  //   e3d bölündü -> g5kanit (kanıt): Kartal’daki çaycıya papyonlu adamın yüzünü göster (düğün fotoğrafı ya da Hulusi’nin tapu fotoğrafı) ->
  //     g5_cayci_tanidi / g5_cayci_tanimadi (e4d’de Ezgi’nin zaman çizelgesinde) -> e3d2
  //   e4b -> g5sohbet (sohbet): Gülseren Hanım’ın haber verdiği Komiser yazıyor; anahtar ve yarınki toplantı -> g5_nalan_gelir / g5_nalan_uzak
  //     (6. bölüm f00c’de) -> e4c
  start: 'g5soguk',
  onceki: [
    ['Kaya’nın bulutunda on biri elli iki: bastonlu bir figür, koltuğunun altında bir klasör.'],
    ['Kaydı o gece Komiser Nalan’a gönderdin.', 'kamera_nalan'],
    ['Kaydın bir kopyasını kendine aldın. Komiser’e henüz değil.', 'kamera_sakla'],
    ['Komiser’in defterine Salı gecesini sırayla yazdın.', 'g4_gece_sira'],
    ['Sığınakta Burak’ı hırsız değil tanık gibi dinlettin.', 'burak_savun'],
    ['Zimmet defterinin ikinci satırını fotoğrafladın.', 'zimmet_al'],
    ['Ferruh Bey yarın akşam için toplantı çağırdı. Aday: Ferruh.']],
  gorevler: [
    { id: 'a5_defter', ad: 'Yeşil defter', alt: 'Necdet Bey’in boş dairesi, bir düğün fotoğrafı, yarım bir tabela ve gece kapında bir hâkim.',
      adimlar: [{ id: 'foto', ad: 'Duvardaki düğüne bak' }, { id: 'lal', ad: 'Lal’i yalnız bırakma' }, { id: 'selim', ad: 'Selim Aksoy’u doğrula' },
        { id: 'cayci', ad: 'Kartal’da bir yüz tanıt' }, { id: 'anahtar', ad: 'Ferruh Bey’in anahtarına elini sürme' }], gerek: 3,
      odul: { set: 'a5_defter', guven: { lal: +1 }, not: 'Lal dedesinin boş çerçevesine bir kâğıt koydu: “Diploma yakında.” Altına papağanın tüyünü iliştirdi.' } },
    { id: 'a5_yan', ad: 'Komiser bilsin', yan: true, alt: 'Bir anahtar, bir teklif, bir toplantı. Sokağın köşesinde sivil bir araba.',
      adimlar: [{ id: 'nalan', ad: 'Komiser’i toplantıya çağır' }], gerek: 1,
      odul: { not: 'Komiser Nalan bir mesaj daha attı, bu sefer virgüllü: “Tamam, geliyorum, sakızımı da alıyorum.”' } }],
  nodes: {
    g5soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Kepengin üstünde yarısı düşmüş bir tabela: “YÜKSELEN ASAN…” Gerisi yerde.'],
      [N, 'Gerinin üstünde bir kedi güneşleniyor. Altı yıldır kimse onu kaldırmamış.'],
      [N, 'Bir çaycı semaverini siliyor. Bir şirketin hiç çalışmadığını en iyi o bilir.'],
      [N, 'Bu tabeladan önce on iki numaranın kapısı açılacak. Sabah. Necdet Bey’in boş dairesi.']],
      next: 'e0' },

    e0: { set: 'ev', bolum: 'Bölüm 5 · Yeşil Defter', on: ['lal'], lines: [
      [N, 'On iki numara. Necdet Bey’in dairesi. Lal anahtarı çeviriyor. Kapı açılıyor. İçerisi tertemiz. Yastıklar düzgün, halı fırçalanmış, masada tek bir toz yok. Bir bankacının evi.'],
      [N, 'Lal eşikte duruyor. İçeri adım atamıyor. Dedesinin terlikleri kapının yanında, yan yana, burunları içeri dönük. Yarın sabah giyilecekmiş gibi.'],
      ['lal', 'Babaannem öldüğünden beri böyle. On yıl. Her şey yerinde. Bir bardak bile yıkanmadan durmazdı. Ben gelince ayakkabılarımı düzeltirdi, ben görmeden.'],
      [N, 'Salon. Bir kitaplık, bir masa, bir koltuk. Masada bir dizüstü bilgisayar, kapalı. Yanında bir kalem kutusu: mavi, kırmızı, kurşun. Bir de bir mektup kâğıdı, yarım yazılmış.'],
      [N, 'Duvarda fotoğraflar. Lal’in mezuniyeti. Babaannesiyle düğün. Apartmanın ilk günü, 1974, inşaat iskelesinin önünde genç bir Necdet. Bir de bir düğün fotoğrafı, renkli, yeni. Bir otel salonu, beyaz gelinlik, siyah smokin, ve gelinin yanında papyonlu, bastonlu bir adam.'],
      [N, 'Köşede, kitaplığın alt rafında, küçük, gri bir kasa. Duvara vidalı. Şifreli. Necdet Bey her şeyi kasada tutardı, bankacı.'],
      [N, 'Lal sana bakıyor. “Nereden başlayalım?” diye soruyor. Sesi titriyor. Dedesinin evinde bir yabancı gibi.']],
      ipucu: 'Necdet Bey’in evi üç sır saklıyor. Hangisini önce açarsan, bir sonraki kapı ona göre aralanacak.',
      choices: [
        { t: 'Duvardaki yeni düğün fotoğrafına bak. Papyonlu adam tanıdık.', to: 'e0b', set: 'ev_foto', adim: 'a5_defter.foto' },
        { t: 'Masaya git. Yarım kalan mektubu oku.', to: 'e0b', set: 'ev_masa', guven: { lal: +1 } },
        { t: 'Kasaya bak. “Lal, deden şifreleri neye koyardı?”', to: 'e0b', set: 'ev_kasa' }] },

    e0b: { set: 'ev', on: ['lal'], lines: [
      [N, 'Fotoğrafı duvardan indiriyorsun. Gelin genç, gülümsüyor. Damat otuzlarında, jöleli, kendinden emin. Gelinin yanında Ferruh Bey, papyonu, bastonu, gururlu yüzü. Bir baba.', 'ev_foto'],
      [N, 'Fotoğrafın arkasında Necdet Bey’in düzgün el yazısı: “Ferruh’un kızı Zerrin ile Selim Aksoy’un düğünü. Hilton. Haziran 2018. Takı: çeyrek altın.” Takıyı bile yazmış.', 'ev_foto'],
      [N, 'Selim Aksoy. Selim A. Bir isim, bir harf.', 'ev_foto'],
      [N, 'Mektup kâğıdı. Necdet Bey’in el yazısı, mavi kalem, düzgün satırlar. Başlık: “Lale Apartmanı Kat Malikleri Kuruluna.” Salı günü yazılmış, toplantıdan önce.', 'ev_masa'],
      [N, '“Sayın komşularım. Yedek akçemizden dört yüz bin lira, 2019’dan bu yana Yükselen Asansör Limited Şirketi’ne ‘aylık bakım’ adı altında ödenmiştir. Asansörümüz bu süre içinde hiç bakım görmemiştir. Faturalar denetim kurulunca onaylanmıştır. Denetim kurulu başkanı...” Cümle orada bitiyor.', 'ev_masa'],
      [N, 'Lal mektubu okurken ağlamaya başlıyor. Sonra bir yerde gülüyor. “Bak” diyor. Kenarda küçük bir not, kurşun kalemle: “Lal’e pazar kurabiyesi almayı unutma.”', 'ev_masa'],
      [N, 'Lal kasanın önüne çömeliyor. Düşünüyor. Sonra parmaklarını tuşlara koyuyor. 1, 9, 7, 4. Apartmanın yılı. Bip. Hata. 0, 6, 1, 2. Babaannesinin doğum günü. Bip. Hata.', 'ev_kasa'],
      ['lal', 'Bir hakkım kaldı. Üçüncüde kilitlenir.', 'ev_kasa'],
      [N, 'Kasanın üstünde, toz olmayan yüzeyde, bir kedi tüyü. Sarı. Necdet adlı kedi. Dedesi onu gizlice beslerdi, Lal söylemişti. Lal tuşlara basıyor: N-E-C-D-E-T. Altı harf. Telefon tuş takımı gibi rakamlarla. Bip. Bip. Klik. Açılıyor.', 'ev_kasa'],
      [N, 'İçinde bir dosya. Faturaların fotokopileri. Yükselen Asansör, 2019’dan 2024’e, ay ay. Her birinin altında aynı imza: “Denetlendi. F.” Necdet Bey kopyalamış. Klasörün aslı sığınakta, kopyası kasada. Katil aslını aldı. Kopyayı bilmiyordu.', 'ev_kasa'],
      [N, 'Lal dosyayı göğsüne bastırıyor. “Dedem” diyor. “Dedem bankacıydı. Hep bir kopya.”', 'ev_kasa']],
      route: [['ezgi_yardim', 'e1s'], ['hulusi_sor', 'e1s'], ['', 'e0c']] },

    e1s: { set: 'ev', on: ['lal'], delil: 'fatura', lines: [
      [N, 'Selim A. Ezgi’nin dün attığı mesaj geliyor aklına: “Yükselen Asansör’ün sahibi Selim A. Tek ortak.”', 'ezgi_yardim'],
      [N, 'Ve Emlakçı Hulusi’nin sözleri: “Satarsam tapuda kimin adı görünür, damadımınki görünmez değil mi?” Ferruh Bey sormuş. Bir damat.', 'hulusi_sor'],
      [N, 'Selim Aksoy. Ferruh Bey’in damadı. Yükselen Asansör’ün tek ortağı. Asansör iki yıldır bozuk. Altı yıldır her ay bakım faturası kesilmiş. Ferruh Bey her birini imzalamış. Para kızının kocasının şirketine gitmiş.'],
      [N, 'Lal’e anlatıyorsun. Lal bir süre konuşmuyor. Sonra fotoğrafı elinden alıp yüzüne bakıyor. Gelinin yanındaki gururlu babaya.'],
      ['lal', 'Dedem bu düğüne gitti. Çeyrek altın taktı. Yazmış bile. Altı yıl sonra o damadın faturalarını buldu. Ve o babanın imzasını.'],
      [N, 'Bir şey birleşiyor. Ama tam değil. Bir şirket, bir damat, bir imza. Para nereye gittiyse, Ferruh Bey bunu bilerek imzalamış olmalı. Ama bir cinayet? Bir hâkim? Bir merdiven?'],
      [N, 'Masanın üstünde yarım kalan mektup duruyor. “Denetim kurulu başkanı...” Necdet Bey adını yazamamış.']],
      next: 'e0c' },

    e0c: { set: 'ev', on: ['lal'], lines: [
      [N, 'Necdet Bey’in dairesi bir müze gibi. Her şeyin bir yeri var, her yerin bir etiketi. Mutfakta kavanozlar: “Pirinç.” “Bulgur.” “Mercimek (kırmızı).” “Mercimek (yeşil).” Bir kavanoz daha, en üst rafta: “Bozuk Para 2023.” Yanında “2022.” “2021.” Kırk kavanoz. Kırk yıl.'],
      ['lal', 'Her yılın bozukluklarını biriktirirdi. Yılbaşında sayardı. Bir deftere yazardı. Sonra kavanozu kapatırdı. Hiç harcamazdı. “Bunlar benim kuruşlarım” derdi.'],
      [N, 'Remzi Efendi’nin kaloriferindeki koçan geliyor aklına: “Ekim aidatları tamam. N.” Aynı titiz el. Kapıcının zarfı bu elden geçmiş.', 'g4_makbuz'],
      [N, 'Remzi Efendi’nin evinde bir şey bulamamıştın. Bu evde her şeyin bir etiketi var. Belki aradığın da burada bir kavanozdadır.', 'g4_remzi_bos'],
      [N, 'Lal bir kavanozu indiriyor. 2003. Lal’in doğduğu yıl. Kavanozun içinde bozuk paralar ve bir şey daha. Bir kâğıt. Bir çocuk çizimi. Bir ev, bir ağaç, bir kedi, bir adam, adamın elinde yeşil bir defter. Altında, çocuk yazısıyla: “DEDEM VE DEFTERİ.”'],
      ['lal', 'Bunu ben çizmişim. Beş yaşında. Hiç hatırlamıyorum. Saklamış. Bozuk paraların arasında.'],
      [N, 'Lal kâğıdı açıyor. Arkasında bir not, Necdet Bey’in yazısıyla, yıllar sonra eklenmiş: “Lal veteriner oldu. 2027. Diplomasını çerçeveletmeyi unutma.” Unutmuş. Ya da fırsat bulamamış.'],
      [N, 'Salonun duvarında boş bir çerçeve. Yeni alınmış, etiketi üstünde. İçi boş. Bir diploma bekliyor. Lal çerçeveye bakıyor. Bir şey diyemiyor.'],
      [N, 'Mutfak takviminde, buzdolabının üstünde, Necdet Bey’in son haftası. Pazartesi: “Pazar. Lal’e mercimek al.” Salı: “21.00 Olağanüstü Toplantı. Konuşmayı yaz.” Çarşamba: “08.00 Lobi. Şahit: 7 numara. Komiser? Belki.” Perşembe boş.'],
      ['lal', '“Komiser? Belki.” Dedem polise gidecekmiş. Toplantıdan sonra. Belki.'],
      [N, 'Takvimin köşesinde, kırmızı kalemle, küçük harflerle bir not daha: “İkinci anahtar — F. — zimmete bak.” Lal takvimi duvardan indiriyor, katlıyor, cebine koyuyor. Sonra dedesinin koltuğuna bakıyor. Kahverengi, eski. Yürüyor. Oturuyor.']],
      next: 'e1' },

    e1: { set: 'ev', on: ['lal'], lines: [
      [N, 'Lal dedesinin koltuğuna oturuyor. Koltuk eski, kahverengi, kolları aşınmış. Lal kollarını koltuğun kollarına koyuyor, dedesinin ellerinin durduğu yere.'],
      ['lal', 'Biliyor musun, ben dedemle en son kavga ettim. Geçen hafta. Telefonda. Evi satmasını istedim. Kurtuluş’a, yanıma taşınsın diye. Yalnız yaşamasın diye. Bağırdı bana. “Bu apartman benim” dedi. “Kırk yıl. Ben gidersem kim bakacak?”'],
      ['lal', 'Ben de kapattım telefonu. Son konuşmamız buydu. Sonra salı akşamı aradı, barıştık, sana bahsetti. Ama ben özür dilemedim. O da dilemedi. Kimse dilemedi.'],
      [N, 'Lal’in sesi kırılıyor. Koltukta, dedesinin yerinde, yirmi sekiz yaşında bir kadın, bir özür borcuyla oturuyor. Pencereden Moda’nın çatıları görünüyor, ötede deniz.'],
      [N, 'Lal sana bakıyor. Yorgun, ıslak gözlerle. Bir şey istemiyor. Ama bir şey bekliyor.']],
      ipucu: 'Lal sana bir yasın içini açtı. Bu anı nasıl taşıdığın, onunla aranda ne kalacağını belirler.',
      choices: [
        { t: 'Koltuğun yanına diz çök, elini tut: “O apartmanı sana bıraktı Lal. Bakacak biri lazım dedi. Sensin.”', to: 'e1b', set: 'lal_yakin', adim: 'a5_defter.lal', guven: { lal: +2 } },
        { t: '“Özür dilemek için biraz geç ama hesap sormak için değil. Onun işini bitirelim.”', to: 'e1b', set: 'lal_is', adim: 'a5_defter.lal', guven: { lal: +1, nalan: +1 } }] },

    e1b: { set: 'ev', on: ['lal'], lines: [
      [N, 'Lal’in elini tutuyorsun. Lal bir an şaşırıyor. Sonra parmakları seninkilerin arasına kayıyor. Sıkıyor. Ağlamıyor artık. Sadece bakıyor.', 'lal_yakin'],
      ['lal', 'Ben veterinerim. Kediler, köpekler, bir kere bir papağan. Bir apartmana bakmayı bilmem.', 'lal_yakin'],
      [N, 'Sonra gülümsüyor, küçük bir gülümseme. “Ama on üç kediye bakabiliyorsam, on iki daireye de bakarım herhalde.” Elini bırakmıyor. Sen de bırakmıyorsun.', 'lal_yakin'],
      [N, 'Lal başını kaldırıyor. Gözlerini siliyor. Bir şey değişiyor yüzünde. Yas bir kenara çekiliyor, öfke öne geçiyor.', 'lal_is'],
      ['lal', 'Haklısın. Ağlamak sonra. Dedem bir mektup yazıyordu, bitiremedi. Ben bitireceğim. Ve imzasını da atacağım. Torunu olarak.', 'lal_is'],
      [N, 'Tam o sırada kapı çalıyor. Üç kere. Yavaş, aralıklı, saygılı. Bir zil değil, bir parmak boğumu. Eski usul.'],
      [N, 'Lal irkiliyor. Sen kapı deliğine gidiyorsun. Gözünü yaklaştırıyorsun.'],
      [N, 'Ferruh Bey. Takım elbiseli, papyonlu. Bir elinde bastonu, öbür elinde bir tepsi. Tepside baklava, üstü örtülü. Yüzünde başsağlığı ifadesi, ölçülü, resmi.'],
      [N, 'Ve masanın üstünde, açıkta, yeşil defter. Necdet Bey’in faturalar dosyası. Yarım mektup. Düğün fotoğrafı. Her şey ortada.']],
      next: 'e2' },

    e2: { set: 'ev', on: ['ferruh', 'lal'], lines: [
      [N, 'Ferruh Bey bir kere daha çalıyor. Üç kere. Kapının arkasından sesi geliyor, yumuşak, kibar.'],
      ['ferruh', 'Lal kızım. Ferruh amcan. Başsağlığına geldim. Baklava getirdim. Rahmetli severdi. Açar mısın?'],
      [N, 'Lal sana bakıyor. Panik içinde. Masadaki her şey. Ferruh Bey içeri girerse görecek. Bir hâkimin gözü. Bir kâğıdı otuz metreden okur.'],
      [N, 'Ama kapıyı açmamak da bir şey söyler. Ferruh Bey kapının önünde bekliyor. Bastonunu yere vuruyor, bir kere. Tık. Sabırlı ama ısrarcı.']],
      ipucu: 'Bir kapının arkasında katil olabilecek biri, önünde de onun aradığı her şey. Kapıyı nasıl açtığın, Ferruh’un sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Masadaki her şeyi hızla toplayıp kasaya koy. Sonra Lal kapıyı açsın.', to: 'e2b', set: 'kapi_sakla' },
        { t: '“Lal, sen karar ver. Senin deden, senin kapın.”', to: 'e2b', set: 'kapi_lal', guven: { lal: +1 } },
        { t: 'Kapıyı sen aç. Doğrudan: “Ferruh Bey, ikinci anahtarı getirdiniz mi?”', to: 'e2b', set: 'kapi_soru', guven: { nalan: -1 } }] },

    e2b: { set: 'ev', on: ['ferruh', 'lal'], lines: [
      [N, 'Defteri, dosyayı, mektubu, fotoğrafı kasaya tıkıyorsun. Kapak kapanıyor. Klik. Lal kapıyı açıyor. Ferruh Bey içeri giriyor, tepsiyi masaya koyuyor. Masa boş. Tertemiz. Bir bankacının masası.', 'kapi_sakla'],
      [N, 'Ferruh Bey masaya bakıyor. Sonra duvara. Düğün fotoğrafının olduğu yerde bir çivi, boş. Çivinin etrafında duvarda daha açık renkli bir dikdörtgen. Ferruh Bey bir saniye ona bakıyor. Sonra sana.', 'kapi_sakla'],
      ['ferruh', 'Fotoğraflar. Ne çabuk kalkıyor insanın duvardan. Değil mi?', 'kapi_sakla'],
      [N, 'Lal bir an düşünüyor. Sonra kapıyı açıyor. Masaya hiç dokunmadan. Ferruh Bey içeri giriyor. Tepsiyi masanın kenarına koyuyor. Gözü yeşil deftere kayıyor. Faturalara. Fotoğrafa. Duruyor.', 'kapi_lal'],
      ['lal', 'Ferruh amca, dedemin evraklarına bakıyorduk. Asansör faturaları. Biliyor musunuz, dedem hepsinin kopyasını almış. Kasasında. Bankacı ya.', 'kapi_lal'],
      [N, 'Ferruh Bey’in yüzü değişmiyor. Otuz bir yıllık hâkim. Hiçbir şey göstermemeyi bilir. Ama bastonu tutan eli bir an kasılıyor. Pirinç uç yere bir kere vuruyor, istemsizce. Tık.', 'kapi_lal'],
      [N, 'Kapıyı açıyorsun. Ferruh Bey seni görünce bir an şaşırıyor. Lal’i bekliyordu. Soruyu soruyorsun. Ferruh Bey gülümsüyor. Yavaş, sakin, bir hâkimin sanığa gülümsemesi.', 'kapi_soru'],
      ['ferruh', 'İkinci anahtar mı? Hangi ikinci anahtar, yedi numara? Siz iki gündür burada oturuyorsunuz ve benim kırk yıllık apartmanımın anahtarlarını mı soruyorsunuz? Ne kadar ilginç.', 'kapi_soru'],
      ['ferruh', 'Bir tavsiye vereyim. Gençler bazen fazla merak eder. Merak güzeldir. Ama bazı kapılar merakla açılmaz. Hukukla açılır. Ben hukuku bilirim.', 'kapi_soru'],
      [N, 'Ferruh Bey baklavayı bırakıyor. Lal’in elini tutuyor, iki eliyle. “Baş sağlığı kızım” diyor. “Rahmetli bu apartmanın direğiydi. Şimdi biz taşıyacağız.” Lal elini çekiyor.'],
      ['ferruh', 'Yarın akşam toplantıya gelin. İkiniz de. Lal kızım, sen artık kat malikisin, dedenin yerine. Senin oyun da önemli.'],
      [N, 'Ferruh Bey kapıdan çıkıyor. Tık, tık. Karşı daireye, kendi kapısına. Anahtarını çıkarıyor. Bir anahtarlık. Birkaç anahtar. Biri diğerlerinden farklı. Eski, uzun, demir. Bir sığınak anahtarı gibi.'],
      [N, 'Kapı kapanıyor. İki kere tıkırdayarak kilitleniyor. Aynı ses. Salı gecesi yarım saat önce duyduğun ses.']],
      next: 'e2c' },

    e2c: { set: 'ev', on: ['lal'], lines: [
      [N, 'Lal kapının arkasında duruyor. Elini kapı koluna koymuş. Kıpırdamıyor. Sonra yavaşça çekiyor. Dönüyor. Sırtını kapıya yaslıyor. Kayıyor. Yere oturuyor.'],
      ['lal', 'O anahtar. Gördün mü? Eski, uzun, demir. Sığınağın anahtarları öyle. Remzi Efendi’ninki de öyle.'],
      [N, 'Yanına oturuyorsun. Kapının dibinde, yerde, iki kişi. Necdet Bey’in temiz parkesi, cilalı. Bir kavanoz bozuk para devrilmiş, birkaç kuruş parkede.'],
      ['lal', 'Bana “kızım” dedi. Elimi tuttu. İki eliyle. Dedemin cenazesine o da gelecek. Yarın. Konuşma yapacak belki. Ben dinleyeceğim. Ne yapacağım?'],
      [N, 'Lal’in sesi titremiyor. Ama elleri titriyor. Bir kuruşu yerden alıyor, parmaklarının arasında çeviriyor. Bir lira. 2003. Doğduğu yıl.'],
      ['lal', 'Veteriner fakültesinde bir hoca vardı. Derdi ki: “Bir hayvan acı çekiyorsa saklar. Sakladığı için tehlikelidir. Isırır.” Ben şimdi o hayvanım galiba. Saklıyorum. Isırmak istiyorum.'],
      [N, 'Bir şey diyorsun ya da demiyorsun. Lal kuruşu kavanoza geri atıyor. Tın. Sonra kalkıyor. Elini uzatıyor, seni de kaldırıyor.'],
      ['lal', 'Ezgi’yi arayalım. Hulusi’yi bulalım. O damat kim, o şirket ne, öğrenelim. Isırmadan önce dişlerimi bileyeyim.'],
      [N, 'Kapıyı açıyorsunuz. Sahanlık boş. Karşı kapı kapalı. On bir numara. Kapının altından ince bir ışık sızıyor. Ve bir koku. Vişne. Kapının arkasında biri pipo içiyor. Ya da kapının arkasında biri dinliyor.']],
      next: 'e3' },

    e3: { set: 'kafe', on: ['hulusi', 'ezgi'], lines: [
      [N, 'Öğleden sonra. Moda’daki kahveci. Bir masa, iki çay. Bir tarafında Emlakçı Hulusi, öbür tarafında Ezgi. İkisini de sen çağırdın. İkisi de birbirine bakmıyor.'],
      [N, 'Hulusi parfümünü sıkmış, ceketini ütületmiş. Bir müşteri toplantısına gelmiş gibi. Ezgi takım elbiseli, telefonu elinde, yüzünde iki günlük uykusuzluk. Burak bu sabah karakoldan döndü. Hırsız sayıldı. Ama tutuklanmadı.'],
      ['hulusi', 'Kardeşim, ne istersen sor. Ben bu mahallenin hafızasıyım. Kim kime ev sattı, kim kimden kira aldı, kim kimin damadı, hepsi bende. Komisyonsuz söylerim, bu sefer.'],
      ['ezgi', 'Ben de bürodan baktım. Yükselen Asansör. 2018’de kurulmuş. Tek ortak, Selim Aksoy. Sermaye on bin lira. Hiç personeli yok. Hiç aracı yok. Bir asansör şirketinin hiç teknisyeni yok.'],
      [N, 'Dün gece ona “Yükselen Asansör” yazmıştın. Kahve bile içmeden bakmış. Gözlerinin altı mor, dosyası kalın.', 'g4_ezgi_bakar'],
      [N, 'Dün gece onu bu işin dışında tutmuştun. Yine de bakmış. Ezgi dışarıda tutulmayı sevmiyor.', 'g4_ezgi_uzak'],
      [N, 'Selim Aksoy. Ferruh Bey’in damadı. Ama bunu doğrulamak lazım. Necdet Bey’in fotoğrafının arkasındaki not bir düğün kaydı, bir delil değil. Bir resmi bağ lazım.', 'ev_foto'],
      [N, 'Selim Aksoy. Ezgi’nin bulduğu isim. Ama bu kim? Bir isim, bir şirket. Bir bağ lazım. Ferruh Bey’le, imzayla, faturalarla.', '!ev_foto'],
      [N, 'İki kaynağın var. Hulusi mahallenin dedikodusunu bilir. Ezgi resmi kayıtları. Hangisine soracaksın? Hulusi her şeyi bilir ama her şeyi de anlatır. Ezgi az bilir ama doğru bilir.']],
      ipucu: 'Bir isim bir delile dönüşecek. Ama nasıl doğrulandığı, kimin bunu bileceğini ve yarın toplantıda kimin ağzının sıkı olacağını belirler.',
      choices: [
        { t: '“Hulusi Bey, Selim Aksoy diye birini tanıyor musun? Ferruh Bey’in damadı mı?”', to: 'e3b', set: 'selim_hulusi', adim: 'a5_defter.selim', delil: 'fatura' },
        { t: '“Ezgi, nüfus ya da evlilik kaydından bakabilir misin? Selim Aksoy kiminle evli?”', to: 'e3b', set: 'selim_ezgi', adim: 'a5_defter.selim', delil: 'fatura', guven: { nalan: +1 } }] },

    e3b: { set: 'kafe', on: ['hulusi', 'ezgi'], lines: [
      [N, 'Hulusi kahkahayı basıyor. Bütün kafe dönüp bakıyor. “Selim mi?” diyor. “Tanımaz mıyım! Ferruh Bey’in damadı! Zerrin Hanım’ın kocası! Geçen yıl ona Kartal’da ev sattım, peşin! Peşin, kardeşim! Bir asansör şirketinin sahibi, ama asansörü olmayan bir binada oturuyor!”', 'selim_hulusi'],
      ['hulusi', 'Bir de... ben söylemedim ama... Selim geçen ay bana geldi, “acil satılık ev var mı Bodrum’da” dedi. Kayınpederi için. Ferruh Bey için. “Babam İstanbul’dan uzaklaşmak istiyor” dedi.', 'selim_hulusi'],
      [N, 'Hulusi telefonunda bir fotoğraf açıyor: tapu dairesinde el sıkışan iki adam. Biri Hulusi. Öbürü jöleli, otuzlarında. “Al, at kendine” diyor. “Reklam olur.”', 'selim_hulusi'],
      [N, 'Hulusi bunu bütün kafeye söylüyor. Yan masadaki iki kadın dönüp bakıyor. Akşama Moda’nın yarısı bilecek. Ferruh Bey de.', 'selim_hulusi'],
      [N, 'Ezgi telefonunda bir şeyler yazıyor. Büronun sistemi. Beş dakika. Sonra ekranı sana çeviriyor. Bir boşanma davası değil, bir miras dosyası değil. Bir vekâlet. Selim Aksoy, eşi Zerrin Aksoy adına, babası Ferruh adına.', 'selim_ezgi'],
      ['ezgi', 'Ferruh Bey 2019’da damadına vekâlet vermiş. Banka hesapları için. Yani Yükselen Asansör’e ödenen her kuruş Selim’in hesabına, Selim’in hesabından... Ferruh Bey’e. Resmi kayıt. Bunu ben söylemedim. Bürom öğrenirse işimi kaybederim.', 'selim_ezgi'],
      [N, 'Ezgi telefonunu kapatıyor. Sana bakıyor. “Burak bir hırsız” diyor. “Elektrik çaldı. Ama bu adam altı yıl, dört yüz bin lira, bir apartmanın çatısından, kazanından, depreminden çaldı.”', 'selim_ezgi'],
      [N, 'Bir şirket, bir damat, bir imza. Para Ferruh Bey’in imzasıyla çıkmış, damadının şirketine gitmiş. Necdet Bey bunu bulmuş. Ve bir gece sonra ölmüş.'],
      [N, 'Ama bir dolandırıcılık bir cinayet değil. Ferruh Bey’i bir faturayla bağlayabilirsin. Bir merdivenle bağlamak için başka bir şey lazım. Bir ses. Bir baston. Bir an.']],
      next: 'e3c' },

    e3c: { set: 'kafe', on: ['ezgi'], lines: [
      [N, 'Ezgi telefonunda Ticaret Sicil Gazetesi’nin arşivini açıyor. Hukuk bürosunun aboneliği. Patronu bilmiyor. “Patronum bilse beni kovar” diyor. “Ama patronum geçen ay benim adıma bir müvekkilden kahve parası aldı. Ödeşiriz.”'],
      [N, 'Arama: “Yükselen Asansör.” Bir sonuç. 2018. Kuruluş ilanı. Ortaklar: Selim Aksoy, yüzde yüz. Sermaye: on bin lira. Adres: Kartal, bir sokak, bir numara. Faaliyet: “Asansör bakım, onarım, montaj.”'],
      ['ezgi', 'On bin lira sermaye. Bir asansör kabininin kapısı bile on bin lira değil.'],
      [N, 'İkinci arama: “Selim Aksoy.” Üç sonuç. Biri Kartal’daki şirket. Biri başka bir şirket, 2016, kapanmış: “Aksoy İnşaat.” Biri bir iflas ilanı, 2017. Aksoy İnşaat. Borçlar. Alacaklılar listesi uzun.'],
      ['ezgi', 'Adam 2017’de iflas etmiş. 2018’de yeni bir şirket kurmuş. Bir yıl sonra Lale Apartmanı’nın asansörüne bakmaya başlamış. 2019. Bir hâkimin onayıyla.'],
      [N, 'Ezgi telefonu masaya koyuyor. Sana bakıyor. Hulusi bir yanda, çayını üçüncü şekerle karıştırıyor, dinlemiyormuş gibi yapıyor. Dinliyor.'],
      ['hulusi', 'Kartal’daki adresi bilirim. O sokak. Orada asansörcü yok. Bir çay ocağı var, bir de bir oto yıkama. Ben orada bir dükkân kiraladım geçen yıl, komisyon iyiydi.'],
      ['ezgi', 'Hulusi Bey, siz İstanbul’un her sokağında mı dükkân kiraladınız?'],
      ['hulusi', 'Her sokağında değil kızım. Her ikinci sokağında. Gerisi rakiplerin.'],
      [N, 'Ezgi sana bakıyor. “Gidip bakalım mı?” diyor. “Kartal. Bir saat. Kaya’nın arabası var, Airbnb parasıyla almış. Kaçak kiradan kaçak araba.”']],
      next: 'e3d' },

    e3d: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      [N, 'Kartal. Bir ara sokak. Kaya’nın arabası, kırmızı, küçük, arka koltuğunda bir yığın Airbnb çarşafı. Kaya park ediyor, iki kere deniyor, üçüncüde kaldırıma çıkıyor. “Teyzemin arabası” diyor. “Ben sürmeyi bilmiyorum aslında.”'],
      [N, 'Adres: bir numara. Bir dükkân. Kepenk kapalı. Kepengin üstünde bir tabela, yarısı düşmüş, bir telle asılı: “YÜKSELEN ASAN...” Gerisi yerde, bir kedinin altında. Kedi tabelanın üstünde güneşleniyor.'],
      ['kaya', 'Yükselen asan. Asan ne? Asansör mü, asan mı? Bu şirketin adı bile yarım.'],
      [N, 'Yan tarafta bir çay ocağı. Bir amca, bir semaver, iki tabure. Ezgi çay istiyor. Amca çay koyuyor. Ezgi soruyor: bu dükkân. Asansörcü. Amca gülüyor.'],
      [N, 'Amca anlatıyor: Altı yıldır burada. Asansörcü hiç görmedi. Bir adam ayda bir gelir. Jöleli, takım elbiseli, papyonlu. Posta kutusunu boşaltır. Faturaları alır, gider. Bir kere çay içmiş. Parasını vermemiş. “Şirket hesabına yaz” demiş.']],
      next: 'g5kanit' },

    // Mini oyun (kanıt): çaycıya papyonlu adamın yüzünü göster.
    g5kanit: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      ['ezgi', 'Amca, yüzünü görsen tanır mısın?'],
      [N, 'Amca gözlüğünü takıyor. “Yüz okurum” diyor. “Kâğıt okumam ama yüz okurum.” Telefonuna, cebine bakıyor. Ne göstereceksin?']],
      ipucu: 'Çaycı kâğıt okumaz, yüz okur. Elinde bir yüzün fotoğrafı varsa, o yüzü göster.',
      oyun: { tur: 'kanit', soru: 'Çaycıya ne gösteriyorsun?', esyalar: [
        { id: 'dugun', ad: 'Düğün fotoğrafı', t: 'Necdet Bey’in duvarındaki fotoğraf. Telefonunda. Gelin, damat, papyonlu bir baba.', if: 'ev_foto', sonuc: 'dogru', tepki: 'Amca parmağını damadın yüzüne koyuyor. “Bu. Jöleli olan. Papyonu kayınpederden almış belli. Çayın parasını hâlâ vermedi.”' },
        { id: 'tapu', ad: 'Hulusi’nin tapu fotoğrafı', t: 'Tapu dairesinde el sıkışan iki adam. Biri jöleli.', if: 'selim_hulusi', sonuc: 'dogru', tepki: 'Amca Hulusi’yi geçip öbür yüze bakıyor. “Bu. Ayda bir gelir. Posta kutusunu boşaltır.” Hulusi’ye de bakıyor: “Bunu tanımam ama numarasını ezberledim, televizyonda söyledi.”' },
        { id: 'fatura', delil: 'fatura', sonuc: 'yanlis', tepki: 'Faturayı uzatıyorsun. Amca bakmıyor bile. “Bunları o adam alıp gidiyordu işte. Kimin kestiğini bilmem. Ben yüz okurum dedim.”' },
        { id: 'kedi', ad: 'Kaya’nın kedi fotoğrafı', t: 'Az önce tabelanın üstünde çekti. Kedi de delil, dedi.', sonuc: 'komik', tepki: 'Amca gülüyor. “Bu Tarçın. Her sabah burada. Bu şirkette asansörcüden çok o çalışıyor.”' }],
        sonucMetni: { dogru: 'Ezgi defterine yazıyor: “Tanık: çaycı. Teşhis: fotoğraftan.” Altını çiziyor.', yanlis: 'Amca semaverine dönüyor. Ezgi defterine bir soru işareti koyuyor.', komik: 'Kaya fotoğrafı telefonunun ana ekranı yapıyor. Ezgi gözlerini deviriyor.' } },
      choices: [
        { t: 'Çaycı papyonlu adamı tanıdı.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_cayci_tanidi', adim: 'a5_defter.cayci' },
        { t: 'Çaycıya bir yüz gösteremedin.', to: 'g5kanit_kotu', set: 'g5_cayci_tanimadi' }] },

    g5kanit_iyi: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      ['kaya', 'Demek bu adam altı yıldır buraya posta kutusu boşaltmaya geliyor. Benim Airbnb’den daha kârlı iş.'],
      ['ezgi', 'Kaya. Sus. Bu bir teşhis.'],
      [N, 'Amca bir çay daha koyuyor. Bu sefer fotoğrafın yanına, telefonun üstüne. Parasını yine almıyor.']],
      next: 'e3d2' },

    g5kanit_kotu: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      ['ezgi', 'Bir fotoğraf lazımdı. Bir yüz. Bende yalnızca kâğıt var.'],
      [N, 'Amca omuz silkiyor. “Gelirse haber veririm” diyor. “Ayda bir gelir. Ayın biri yakın.”']],
      next: 'e3d2' },

    e3d2: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      ['ezgi', 'Bir asansör şirketinin hiç asansörcüsü yok mu?'],
      [N, 'Amca omuz silkiyor. Bir kere bir teknisyen gelmiş, yanlış adres. Başka bir asansör şirketinden. “Yükselen Asansör burada mı?” diye sormuş. “Burası” demişler. Teknisyen kepenge bakmış, gülmüş. “Bu şirket bizim taşeronumuzmuş” demiş. “Biz hiç iş vermedik.”'],
      [N, 'Kaya telefonuyla tabelanın fotoğrafını çekiyor. Kedinin de. “Kedi de delil” diyor. Ezgi gözlerini deviriyor. Amca bir çay daha koyuyor. Parasını almıyor. “Siz de bir şirket hesabına yazın” diyor, gülerek.'],
      [N, 'Dönüş yolunda Ezgi arka koltukta not alıyor. Hukuk diliyle. “Muvazaalı şirket. Hayali fatura. Denetim kurulunun ihmali veya iştiraki.” Kaya radyoyu açıyor. Bir şarkı. Kaya eşlik ediyor, yanlış sözlerle. Ezgi ilk defa bu hafta gülüyor.']],
      next: 'e3e' },

    e3e: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      [N, 'E-5. Akşam trafiği. Kaya’nın teyzesinin arabası Göztepe köprüsünün altında öksürüyor. Bir kere. İki kere. Duruyor. Arkada korna sesleri. Kaya direksiyona alnını dayıyor.'],
      ['kaya', 'Benzin. Benzin bitti. Teyzem yarım depo bırakmıştı, “yeter” demişti. Kartal’a gidip gelmek yetmiyormuş.'],
      ['ezgi', 'Kaya, emniyet şeridine çek.'],
      ['kaya', 'Çekemem. Araba çalışmıyor. Araba çalışmazsa direksiyon da dönmüyor. Bunu bilmiyordum.'],
      [N, 'Üçünüz iniyorsunuz. Arabayı itiyorsunuz. E-5’te. Akşam altıda. Bir hukuk kâtibi, bir kaçak Airbnb’ci ve bir ses kurgucusu. Arkadan bir minibüs korna çalıyor, sonra şoför iniyor, o da itiyor.'],
      [N, 'Arka camdan Airbnb çarşafları uçuşuyor. Bir tanesi rüzgârla havalanıyor, E-5’in üstünden süzülüyor, bir otobüsün ön camına yapışıyor. Otobüs şoförü sileceği çalıştırıyor. Çarşaf siliciye dolanıyor.'],
      ['ezgi', 'Kaya, çarşafların üstünde ne yazıyor?'],
      ['kaya', '“Kaya’s Moda Loft.” Logolu yaptırdım. Profesyonel görünsün diye.'],
      [N, 'Otobüs geçiyor. Camında “Kaya’s Moda Loft” yazan bir çarşafla. Yolcular camdan bakıyor. Biri fotoğraf çekiyor. Ezgi gülmekten itemez hale geliyor. Minibüs şoförü de gülüyor. Sen de. Kaya da, sonunda.'],
      [N, 'Araba emniyet şeridinde. Minibüs şoförü bir bidon benzin veriyor, cebinden. “Her zaman taşırım” diyor. Para almıyor. Kaya ısrar ediyor, şoför kabul etmiyor. Sonra şoför sana bakıyor. “Siz Moda’daki o apartmandan değil misiniz? Haberlerde gördüm. Emlakçı numarasını söylüyordu.”'],
      [N, 'Ezgi yeniden gülme krizine giriyor. Kaya benzini dolduruyor. Araba çalışıyor. Moda’ya dönerken Ezgi arka koltukta, gülme krizinin sonunda, bir şey söylüyor: “Bu haftanın tek normal anı buydu. E-5’te araba itmek.”']],
      next: 'e4' },

    e4: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Akşam. Apartmana dönüyorsun. Lobide bir masa kurulmuş. Üstünde bir kâğıt: “Yarın 21.00. Yeni Yönetici Seçimi. Aday: Ferruh.” Yanında bir tepsi baklava. Ferruh Bey bütün gün kapı kapı dolaşmış, baklava dağıtmış.'],
      [N, 'Merdivende Gülseren Hanım’la karşılaşıyorsun. Fısıldıyor: “Bana da geldi. Baklava getirdi. Kedilere dokunmayacakmış, söz vermiş. Yönetici olursa. Bilmiyorum ne yapacağım.”'],
      [N, 'Üçüncü kat. Senin kapın. Kapının önünde biri. Ferruh Bey. Merdivenin sahanlığında, bastonuna dayanmış, seni bekliyor. Işık yanmış. Kırk saniye.'],
      ['ferruh', 'Yedi numara. Sizi bekliyordum. Bir dakikanızı alabilir miyim?'],
      [N, 'Elinde baklava yok. Sadece bastonu. Pirinç ucu mermerde. Sesi yumuşak, ölçülü. Bir mahkeme salonunda, uzlaşma teklif eden bir hâkim gibi.'],
      ['ferruh', 'Bu apartmanın yeni bir denetim kuruluna ihtiyacı var. Gülseren Hanım gözlerinden istifa etti. Ben yönetici olursam denetçi olamam, usulen. Genç, akıllı, kulağı iyi birine ihtiyacımız var. Sizin gibi.'],
      ['ferruh', 'Denetim kurulu üyesi olursunuz. Aidattan muaf olursunuz, yönetim kararıyla. Sığınağın anahtarını da teslim alırsınız. Benimkini. Artık bana gerek yok.'],
      [N, 'Ferruh Bey cebinden bir anahtar çıkarıyor. Eski, uzun, demir. Sana uzatıyor. Sığınağın ikinci anahtarı. Altı yıldır onda olan, zimmet defterinde imzalı olan anahtar.'],
      [N, 'Ferruh Bey bekliyor. Gözleri sakin. Bir teklif yaptı. Ama teklifin arkasında bir şey var. Anahtarı sana verirse, anahtar artık sende. Zimmet defterinde senin adın olur. Bir hâkim bunu bilir.'],
      [N, 'Telefonun cebinde. Ses kayıt uygulaması bir dokunuş uzakta.']], sure: 12,
      ipucu: 'Ferruh Bey sana bir anahtar uzatıyor. Bu anahtar bir ödül mü, bir tuzak mı, bir delil mi? Elini nasıl uzattığın, sonunu değiştirebilir.',
      choices: [
        { t: 'Anahtarı al. “Teşekkür ederim Ferruh Bey. Onur duyarım.”', to: 'e4b', set: 'teklif_kabul', guven: { nalan: -1 } },
        { t: 'Elini uzatma. “Bu anahtar altı yıldır sizde Ferruh Bey. Sizde kalsın. Komiser sorabilir.”', to: 'e4b', set: 'teklif_red', varsayilan: true, adim: 'a5_defter.anahtar', guven: { nalan: +1 } },
        { t: 'Cebinde kaydı başlat. Sonra konuşmayı uzat: “Neden bana veriyorsunuz? Necdet Bey bu anahtarın kimde olduğunu biliyordu, değil mi?”', to: 'e4b', set: 'teklif_kayit', adim: 'a5_defter.anahtar' }] },

    e4b: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Anahtarı alıyorsun. Soğuk, ağır. Ferruh Bey gülümsüyor. “Akıllısınız” diyor. “Yarın toplantıda sizi önereceğim.” Merdivenden yukarı çıkıyor. Tık, tık.', 'teklif_kabul'],
      [N, 'Elinde anahtar. Sığınağın ikinci anahtarı. Salı gecesi kim kullandıysa, şimdi senin elinde. Parmak izlerin üstünde. Yarın birisi zimmet defterini sorarsa, son teslim alan sen olacaksın.', 'teklif_kabul'],
      [N, 'Ferruh Bey anahtarı bir süre havada tutuyor. Sonra cebine koyuyor. Yavaşça. Yüzünde bir şey kırılıyor, bir saniye. Sonra toparlanıyor.', 'teklif_red'],
      ['ferruh', 'Komiser. Evet. Komiser sorabilir. Ama komiserin amirleri de var, yedi numara. Ben otuz bir yıl bu sistemin içindeydim. Amirlerin amirlerini tanırım.', 'teklif_red'],
      [N, 'Ferruh Bey merdivenden çıkıyor. Ama bu sefer her basamakta daha yavaş. Tık. Tık. Sanki her basamakta bir şey düşünüyor.', 'teklif_red'],
      [N, 'Kayıt başlıyor. Soruyorsun. Ferruh Bey bir an duruyor. Gözleri kısılıyor. Sonra gülümsüyor, daha geniş.', 'teklif_kayit'],
      ['ferruh', 'Necdet her şeyi bilirdi. Ya da bildiğini sanırdı. Kırk yıl bir defterle yaşadı. Defterler insanı bilge yapmaz, yedi numara. Sadece titiz yapar. Titizlik de bazen insanı... merdivenlerde dikkatsiz yapar.', 'teklif_kayit'],
      [N, 'Ferruh Bey anahtarı cebine geri koyuyor. “Kayıt cihazınızı kapatabilirsiniz” diyor. “Otuz bir yıl. Kayıt cihazını çeketin cebinden tanırım.” Merdivenden çıkıyor. Tık, tık. Kaydı durduruyorsun. Elin titriyor.', 'teklif_kayit'],
      [N, 'Merdivenden yukarıdan bir ses. Kapı. İki kere tıkırdayarak kilitleniyor. Sonra piyano. Aynı eski parça. Ama bu gece yarım kalıyor. Bir yerde duruyor. Bir daha başlamıyor.']],
      next: 'g5sohbet' },

    // Mini oyun (sohbet): Komiser yazıyor.
    g5sohbet: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Merdivende ışık sönüyor. Telefonun yanıyor. Komiser Nalan. Gece yarısına yirmi var.']],
      ipucu: 'Komiser her şeyi duymak ister ama hepsini bir anda değil. Ona ne olduğunu ve yarın neye ihtiyacın olduğunu söyle.',
      oyun: { tur: 'sohbet', kim: 'nalan', soru: 'Komiser Nalan yazıyor.', akis: [
        ['nalan', 'gülseren hanım aradı ferruh bey seni sahanlıkta beklemiş'],
        ['nalan', 'ne istedi'],
        { secenek: [
          { t: 'Anahtarı uzattı. Almadım.', y: 1, if: 'teklif_red', cevap: [['nalan', 'aferin kulak']] },
          { t: 'Konuştuk. Kaydettim.', y: 1, if: 'teklif_kayit', cevap: [['nalan', 'kayıt sende kalsın sabah bana getir']] },
          { t: 'Baklava dağıtıyor. Seçim var yarın.', y: 0, cevap: [['nalan', 'baklavayla oy toplayan hâkim. yeni bir şey']] }] },
        ['nalan', 'yarın o adam yönetici olursa bütün anahtarlar onda. dolap da defter de'],
        { secenek: [
          { t: 'Siz de gelin komiserim. Dışarıda bile olsa.', y: 1, sonuc: 'gel', cevap: [['nalan', 'köşede olurum. sivil araba. sakız çiğnerken görürsün']] },
          { t: 'Ben hallederim komiserim.', y: -1, sonuc: 'uzak', cevap: [['nalan', 'sen hallet ben de hallederim. ikimiz ayrı ayrı hallederiz']] }] }],
        sonucMetni: { gel: 'Komiser bir sakız emojisi atıyor. Emojide sakız yok, o yüzden bir balon atıyor.', uzak: 'Komiser “çevrimiçi”. Sonra değil.' } },
      choices: [
        { t: 'Komiser’i toplantıya çağırdın.', to: 'g5sohbet_iyi', sonuc: 'gel', set: 'g5_nalan_gelir', guven: { nalan: +1 }, adim: 'a5_yan.nalan' },
        { t: 'Komiser’e “ben hallederim” dedin.', to: 'g5sohbet_kotu', set: 'g5_nalan_uzak' }] },

    g5sohbet_iyi: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Işığa basıyorsun. Yukarıda piyano susmuş. Aşağıda bir kapı aralanıyor.']],
      next: 'e4c' },

    g5sohbet_kotu: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Karanlıkta düğmeyi bulamıyorsun. Hallederim dedin. Bu apartmanda ışığı bile kendin bulamıyorsun.'],
      [N, 'Aşağıda bir kapı aralanıyor.']],
      next: 'e4c' },

    e4c: { set: 'apartman', mood: 'gece', on: ['gulseren'], lines: [
      [N, 'Merdivenden inerken giriş katında bir kapı aralanıyor. İki numara. Gülseren Hanım. Pembe sabahlık, saçlarında bigudiler, kucağında Hâkim. Eliyle gel işareti yapıyor.'],
      ['gulseren', 'Gördüm. Perdeden. Ferruh Bey seninle konuştu. Lobide. Bir şey verdi mi sana? Bir anahtar mı?'],
      [N, 'Gülseren Hanım her şeyi görür. Yetmiş bir yaşında, kedili, bigudili, bir komiserin dulu.'],
      ['gulseren', 'Halit derdi ki: “Kurt kuzuyu yemeden önce besler. Kuzu kurdu çoban sanar.” Ferruh Bey seni besliyor evladım. Dikkat et.'],
      [N, 'Hâkim kucakta kıpırdıyor. Yukarıdan bir ses. Tık. Beşinci kat. Tık. Hâkim tıslıyor. Tüyleri kabarıyor. Gülseren Hanım’ın kucağından fırlıyor, salonun içine kaçıyor, bir kanepenin altına.'],
      ['gulseren', 'Gördün mü? Bu kedi yalan söylemez. Ben söylerim, kedi söylemez.'],
      [N, 'Gülseren Hanım kapıyı biraz daha kapatıyor. Sesini alçaltıyor. Bigudileri titriyor.'],
      ['gulseren', 'Yarın toplantıda Ferruh Bey aday olacak. Herkes oy verecek. Korkudan. Hâkim o. Ben vermeyeceğim. Ama tek başıma ne olur? Bir kedili kadın.'],
      ['gulseren', 'Lal’i aday göstersen. Necdet Bey’in torunu. Herkes Necdet Bey’i severdi. Korkudan değil. Sevgiden. Sevgi korkudan güçlüdür. Halit öyle derdi. Sonra bir kuyumcu soygununda öldü. Ama öyle derdi.'],
      [N, 'Gülseren Hanım kapıyı kapatıyor. Sahanlıkta kalıyorsun. Yukarıda tık sesleri uzaklaşıyor. Kanepenin altından bir tıslama daha. Hâkim hâlâ korkuyor.']],
      next: 'e4d' },

    e4d: { set: 'ev', mood: 'gece', on: ['burak', 'ezgi'], lines: [
      [N, 'Dairenin kapısı çalıyor. Burak ve Ezgi. Burak’ın elinde bir tepsi börek. Ezgi’nin elinde Burak’ın telefonu. Burak’ın yüzü bir özür gibi. Ezgi’nin yüzü bir dava dosyası gibi.'],
      ['burak', 'Börek. Ezgi yaptı. Ben özür diliyorum. Ezgi zorladı. Yani ben de istedim. Ama Ezgi zorladı.'],
      ['ezgi', 'Burak bütün apartmana özür borçlu. Senden başlıyoruz. Sen yenisin, en az kızgın sensin.'],
      [N, 'İçeri giriyorlar. Kolilerin üstüne oturuyorlar. Burak börekten bir dilim kesiyor, sana uzatıyor. Sonra Ezgi telefonu masaya koyuyor. Akıllı prizin uygulaması açık.'],
      ['ezgi', 'Komiser grafiğin fotoğrafını aldı. Ama ben daha dikkatli baktım. Salı gecesi sadece bir düşüş yok. İki tane var.'],
      [N, 'Grafik. Düz bir çizgi. On biri kırk dört: küçük bir düşüş. Yarım saniye. On biri kırk yedi: büyük düşüş. Bir saniye. Sonra düz. On biri elli: bir kıpırtı, küçücük.'],
      ['ezgi', 'Kırk dörtte biri ışığı açtı. Merdivenin ışığını. Kırk yedide biri ampulü söktü ya da gevşetti, sigorta titredi. Ellide... ellide biri kazan dairesinin ışığını kapattı belki.'],
      [N, 'Ezgi’nin defterinde Kartal da var: “Tanık: çaycı. Teşhis: fotoğraftan.” Altı çizili.', 'g5_cayci_tanidi'],
      [N, 'Ezgi’nin defterinde Kartal’ın yanında bir soru işareti: “Papyonlu adam?” Bir yüz getiremediniz.', 'g5_cayci_tanimadi'],
      ['burak', 'Ben bunu üç gündür görüyorum. Anlamadım. Ezgi bir saatte anladı. Ezgi her şeyi bir saatte anlar. Benim kripto borcumu da bir saatte anladı. Keşke daha geç anlasaydı.'],
      [N, 'Ezgi Burak’a bakıyor. Burak susuyor. Börek yiyor. Ezgi grafiği sana uzatıyor. “Necdet Bey kırk dörtte sığınağa indi” diyor. “Işığı açtı. Biri peşinden indi. Kırk yedide ampulü gevşetti. Elli ikide merdivenden çıktı. Kaya’nın kamerası.”'],
      [N, 'Bir zaman çizelgesi. Bir elektrik grafiği, bir kapı zili kamerası, bir kedili kadının defteri, bir sesli mesaj. Hepsi aynı sekiz dakikayı gösteriyor. Sadece bir yüz eksik.']],
      next: 'e4e' },

    e4e: { set: 'ev', mood: 'gece', on: ['lal'], lines: [
      [N, 'Gece yarısı. Dairende. Duvara bir kâğıt yapıştırıyorsun. Ambalaj kâğıdı, kolilerden çıkan. Bir metre, iki metre. Üstüne bir çizgi çiziyorsun. Salı gecesi. Yirmi bir sıfır sıfırdan yarıma.'],
      [N, 'Lal kanepede, ayaklarını altına almış, izliyor. Elinde bir makara. Kırmızı iplik. Kliniğinden. Dikiş ipliği. “Dizilerde böyle yapıyorlar” diyor. “Kırmızı iple bağlıyorlar.” Makarayı sana atıyor.'],
      [N, 'Çizginin üstüne notlar. 21.00 toplantı. 22.40 toplantı biter. 23.20 Gülseren bahçede, kauçuk. 23.38 Necdet’in sesli mesajı, arkada tık. 23.44 ışık açılır, akıllı priz. 23.45 Gülseren sığınak penceresinde ışık görür. 23.47 ampul, priz düşüşü. 23.52 merdivende tık, Kaya’nın kamerası, Norveçlilerin vişnesi.'],
      [N, 'Kırmızı iplikle bağlıyorsun. Gülseren’in defterini kameraya. Kamerayı Norveçlilere. Prizi ampule. Sesli mesajı bastona. Lal kalkıp yardım ediyor. İpliği raptiyelerle tutturuyor. Bir veteriner sabrıyla. Bir dikiş gibi.'],
      ['lal', 'Bak. Her şey 23.38 ile 23.52 arasında. On dört dakika. Dedem on dört dakikada öldü. Bir mesaj attı, bir merdivene indi, bir dolabı açtı. Biri peşinden geldi.'],
      [N, 'Duvara bakıyorsunuz. Bir ağ. Kırmızı. Bütün iplikler bir noktaya doğru gidiyor. Bir kâğıt parçası. Üstünde bir soru işareti. Kimin adını yazacağını biliyorsun. Yazmıyorsun. Henüz.'],
      ['lal', 'Yazmayacak mısın?'],
      [N, 'Kalemi alıyorsun. Kâğıda bir şey yazmıyorsun. Bir şey çiziyorsun. Bir baston. Ucunda küçük bir nokta. Pirinç. Lal bakıyor. Bir şey demiyor. Başını omzuna yaslıyor. Bir duvar, bir ağ, iki yorgun insan.'],
      [N, 'Yukarıdan, en üst kattan, bir piyano sesi. Çok hafif. Eski bir parça. Bir yerde duruyor. Lal başını kaldırıyor. “Ferruh Bey piyano çalar mı?” diyor. Bilmiyorsun. Ses bir daha gelmiyor.']],
      next: 'e5' },

    e5: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], son: true, lines: [
      [N, 'Gece. Dairende. Lal burada, kolilerin arasında oturuyor, dedesinin kasasından aldığı dosyayla. Kaya da gelmiş, bir şişe şarap ve iki tabak yemekle. “Kimse aç dedektiflik yapmasın” demiş.'],
      [N, 'Masada her şey. Bir zimmet defterinin fotoğrafı. Bir kapı zili kaydı. Bir sesli mesaj. Bir düğün fotoğrafı. Bir fatura dosyası. Yarım bir mektup. Ve senin ses programın, ekranda iki dalga formu.'],
      ['kaya', 'Bu bir dizi gibi. Ciddi söylüyorum. Ben izleyici olarak bunu izlesem “abartmışlar” derdim.'],
      ['lal', 'Dedem yaşasaydı bu masaya bakıp her şeyi bir deftere yazardı. Satır satır. Sonra bir tane kırmızı daire çizerdi. Bir ismin etrafına.'],
      [N, 'Kırmızı daire. Bir isim. Herkes aynı ismi düşünüyor. Ama bir isim yetmez. Bir hâkim, bir avukat, bir amir. Ferruh Bey sistemi bilir. Bir delil zinciri lazım. Kopmaz bir zincir.'],
      [N, 'Faturalar Ferruh Bey’i paraya bağlıyor. Zimmet defteri anahtara. Kamera kaydı bir bastona, bir klasöre, bir saate. Ama yüz yok. Ses var.', 'delil_kamera'],
      [N, 'Ses. Kayıttaki tık. Bu apartmanda iki baston var. Birinin ucu kauçuk, öbürünün pirinç. Eğer o iki bastonun sesini aynı merdivende kaydedersen, kayıttaki sesle karşılaştırırsın. Bir ses parmak izi.'],
      ['kaya', 'Yani yarın toplantıda Ferruh Bey’in bastonunu mu kaydedeceksin? Herkesin önünde?'],
      [N, 'Yarın toplantı. Bütün apartman lobide. Ferruh Bey merdivenden inecek. Tık, tık. Mermerde. Gülseren Hanım da inecek. Kauçuk ucuyla, sessizce. Mikrofonun hazırsa, iki sesi de alırsın.'],
      [N, 'Lal sana bakıyor. Kaya sana bakıyor. Telefonun titriyor. Komiser Nalan: “Amirim dosyayı pazartesi kapatmak istiyor. Kaza ya da kapıcı. Bana pazartesiden önce bir şey lazım. Somut bir şey.”', '!remzi_sus'],
      [N, 'Lal sana bakıyor. Kaya sana bakıyor. Telefonun titriyor. Komiser Nalan: “Remzi Efendi hâlâ karakolda. Amirim pazartesi tutuklama istiyor. Bana somut bir şey lazım. Pazartesiden önce.”', 'remzi_sus'],
      [N, 'Yarın akşam dokuz. Bir lobi, bir seçim, bir baston. Ve senin kulağın.']],
      gelecek: 'İkinci olağanüstü toplantıda Ferruh Bey yönetici seçilmek üzere, Burak herkesin önünde suçlanıyor ve sen lobinin köşesinde gizli bir mikrofonla bir bastonun sesini bekliyorsun.' }
  }
};
