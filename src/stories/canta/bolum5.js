import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 5: "Altın Günü"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ev/safak (Sabahat Teyze'nin salonu, perşembe), resmi_daire (Rüstem), ofis (cuma), kuzguncuk/gece (dizi seti),
//   apartman (cumartesi, misafirler), ev (altın günü), apartman/gergin (kapı), ev/gece.
// KARAKTERLER: sabahat, kuzey, duru, fusun, rustem, serkan, cuneyt (telefonda).
// Okunan önceki bayraklar: oyalama_kanarya / oyalama_fasulye / oyalama_hasta, serkan_soru, delil_muzik, yem_yok, kart_sende, teslim_numara,
//   fusun_tatli, gece_soz, masa_kuzey / masa_duru.
// Bu bölümün bayrakları:
//   gun_itiraf / gun_sahte / gun_ertele        altın günü için plan (itiraf: Füsun'un sırrı açılır)
//   set_yagmur / set_isik / set_kos            dizi setinde Kuzey'le
//   fusun_saril / fusun_soru                   Füsun Hanım'ın itirafına
//   kapi_sen / kapi_sabahat / kapi_fusun       zil çalınca kapıyı kim açıyor
//   hat_kur / hat_duru                         teyzelerin telefon zinciri (hat_kur: son e_hat)

export const cast = {};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev c5_gun, yan c5_yan. e5c süreli karar (varsayılan fusun_saril).
  //   e3 bölündü -> g5ara (ara): Kuzey “gölge!” diye çağrılınca setin dibi; ışık çantasında mor fener ve “sahte altın: S” bandı, yerde
  //     ısırınca iz kalan çeyrek -> g5_set_uv / g5_set_bos (e5’te altın gününde) -> e3x
  //   e4 bölündü -> g5kanit (kanıt): merdivende Saadet Hanım hâlâ “sen kimsin?” diyor; telefondaki “Sabahat Teyze” kaydı ->
  //     g5_teyzeler_kabul / g5_teyzeler_kusku (e5’te) -> e4b
  start: 'g5soguk',
  onceki: [
    ['Bilgi işlemin ekranında bir satır: “Kat 9 · Netiş · 1 hat beklemede.”'],
    ['Ekranın videosunu çektin. Sayaç, satır, müzik.', 'panel_foto'],
    ['Ekranı yalnızca ezberledin. Hakan’ı yakmadın.', 'panel_bak'],
    ['Günü Kuzey’e sırayla anlattın. Peçeteyi cebine koydu.', 'g4_gun_sira'],
    ['Kuryenin kartını Rüstem’de bıraktın.', 'kart_rustem'],
    ['Kuryenin kartını kendine aldın. Bir gün geri vereceksin.', 'kart_sende'],
    ['Savcı Bey gece tuşlu telefona tek bir soru yazdı.']],
  gorevler: [
    { id: 'c5_gun', ad: 'Altın günü', alt: 'Cumartesi saat iki. On iki kadın, otuz altı börek, bir kese. Bir de kapıda biri.',
      adimlar: [{ id: 'karar', ad: 'Sabahat Teyze’ye bir yol göster' }, { id: 'set', ad: 'Setin altınlarını tanı' }, { id: 'teyzeler', ad: 'Merdivende teyzeleri ikna et' },
        { id: 'fusun', ad: 'Füsun Hanım’ı yalnız bırakma' }, { id: 'kapi', ad: 'Kapıdaki kuryeyi Rüstem’e teslim et' }], gerek: 3,
      odul: { set: 'c5_gun', guven: { sabahat: +1 }, not: 'Sabahat Teyze kesenin kurdelesine bir düğüm daha attı. “Bu düğüm senin” dedi. “Çözülmez.”' } },
    { id: 'c5_yan', ad: 'Teyzelerin hattı', yan: true, alt: 'On iki kadın, on iki telefon. Bir zincir.',
      adimlar: [{ id: 'hat', ad: 'Zincirin ucuna bir numara yaz' }], gerek: 1,
      odul: { not: 'Nermin Hanım hattın ilk deneme mesajını attı: “ALO.” Hepsi büyük harf. Hepsi aynı anda.' } }],
  nodes: {
    g5soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Bir masa. Üstünde bordo bir kese. Ağzı kurdeleyle bağlı.'],
      [N, 'Yetmiş iki yaşında bir kadın bir çeyreği dişine götürüyor. Bir an. Yüzü değişiyor.'],
      [N, 'Kapıda bir zil. Bir kere. Kısa. Kibar.'],
      [N, 'Bu zilden önce yetmiş dört yaşında bir kadın sabaha kadar dikiş dikecek. Perşembe. Şafak.']],
      next: 'e0' },

    e0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 5 · Altın Günü', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Perşembe. Sabah yedi. Huzur Apartmanı, üçüncü kat. Sabahat Teyze’nin masasında yine dokuz kişilik bir kahvaltı. Üç kişiye.'],
      [N, 'Dikiş makinesinin üstünde lacivert bir elbise. Askıda. Etek boyu ölçülmüş, toplu iğneler hâlâ kenarında. Füsun Hanım’ın cumartesi elbisesi.'],
      [N, 'Sabahat Teyze çayını dolduruyor. Bu sabah eli titremiyor. Bir karar vermiş bir kadının eli.'],
      [N, 'Masada bir de Kuzey’in telefonu. Rüstem’den bir mesaj: “Cumartesi on dörtte ekip binada olacak. Komşu dairede. Kadınlar evde olmasın. Tekrar ediyorum. Olmasın.”'],
      ['sabahat', 'Olmasın, diyor. Dokuz yıldır her ayın üçüncü cumartesisi bu salonda on iki kadın oturur. Bir kere bile olmamazlık olmadı. Bir kere Nermin’in kocası öldü, cenazeden sonra yine geldi. Börek getirdi.'],
      ['kuzey', 'Babaanne, adam kapıya gelecek. Bir dolandırıcı. Belki iki. Belki silahlı. Bilmiyoruz.'],
      ['sabahat', 'Bilmiyorsak oturup beklerim. Bilmediğim şeyden kaçmam. Kırk yıl kayınvalidelerle pazarlık ettim, Kuzey. Hiçbirinin elinde ne olduğunu bilmedim.'],
      [N, 'Sabahat Teyze sana dönüyor. Gözlüğünü indiriyor. “Sen söyle” diyor. “Sen kargodansın. Kargo gelir, kapı açılır. Cumartesi bu kapı nasıl açılsın?”']],
      next: 'e0b' },

    e0b: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Üç yol var. Masanın üstünde, bir börek tabağının yanında.'],
      [N, 'Birincisi doğru. On iki kadına her şeyi anlatmak. Savcı Bey’i, keseyi, vapuru, kaçan çocuğu. Dokuz yıllık kasanın utancını bir salonun ortasına koymak.'],
      [N, 'İkincisi bir oyun. Kuzey’in setinde sahte altınlar var. Bir yalı dizisi, bir düğün sahnesi, kırk çeyrek. Yaldızlı. Uzaktan bakınca gerçek.'],
      [N, 'Üçüncüsü bir bahane. Bir hastalık, bir misafir, bir su kesintisi. Altın günü bir ay ertelenir. Füsun’un kızı Almanya’ya döner, eli boş.'],
      [N, 'Sabahat Teyze bekliyor. Kuzey de. Lacivert elbise askıda, toplu iğneleriyle.']],
      ipucu: 'On iki kadın, bir boş kese, bir cumartesi. Hangi yolu önerdiğin, bu salondaki dokuz yıllık güvenin ne olacağını belirler.',
      choices: [
        { t: '“Doğruyu söyleyin teyze. Hepsine. Bir kere. Siz değil, bir dolandırıcı utansın.”', to: 'e0c', set: 'gun_itiraf', adim: 'c5_gun.karar', guven: { sabahat: +2 } },
        { t: '“Setin altınları. Bir gün idare eder. Sonra gerçeklerini buluruz.”', to: 'e0c', set: 'gun_sahte', adim: 'c5_gun.karar', guven: { kuzey: +1 } },
        { t: '“Erteleyin. Su kesintisi. Rüstem rahat çalışsın.”', to: 'e0c', set: 'gun_ertele', guven: { rustem: +2, sabahat: -1 } }] },

    e0c: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze bir süre kıpırdamıyor. Sonra başını sallıyor. Bir kere. “Doğru” diyor. “Doğru kumaş gibidir. Kesince geri dönmez. Ama düz kesersen elbise olur.”', 'gun_itiraf'],
      [N, 'Kuzey babaannesine bakıyor. Bir şey diyecek. Diyemiyor. Babaannesi onun yanağını sıkıyor. Tokadın olduğu yanağı. “Sen de orada olacaksın” diyor. “Torun olarak.”', 'gun_itiraf'],
      [N, 'Sabahat Teyze kaşlarını çatıyor. “Sahte altın mı?” diyor. “Benim kasamda mı?” Sonra bir süre düşünüyor. “Yaldızı iyi mi bari? Füsun dişler. Hep dişler.”', 'gun_sahte'],
      [N, 'Kuzey gülüyor. “Babaanne, prodüksiyon onlara on dört bin lira verdi. Çikolata değil. Pirinç.” Sabahat Teyze başını sallıyor. “Pirinç” diyor. “Füsun pirinçle altını ayırır. Ama bir gün. Bir gün idare eder.”', 'gun_sahte'],
      [N, 'Sabahat Teyze telefonu alıyor. Füsun Hanım’ı arıyor. “Füsun, cumartesi su kesintisi varmış. Belediye. Bir hafta erteleyelim.” Hattın öbür ucunda uzun bir sessizlik. Sonra Füsun’un sesi, tiz.', 'gun_ertele'],
      [N, '“Su kesintisi mi? Ben belediyeyi aradım az önce, başka bir şey için. Bizim sokakta kesinti yok Sabahat. Kızım pazartesi dönüyor. Ne oluyor?” Sabahat Teyze telefonu kapatıyor. “Olmadı” diyor. “Füsun belediyeyi benden önce aramış.”', 'gun_ertele'],
      [N, 'Sabahat Teyze bir şey daha söylüyor. Elbiseye bakarak. “Cumartesi on dörtte bu kapı açılacak. Kim açacak, bilmiyorum. Ama ben de orada olacağım. Bu benim kapım.”'],
      [N, 'Kuzey sana bakıyor. Rüstem’in mesajı hâlâ ekranında. “Olmasın.”']],
      next: 'e1' },

    e1: { set: 'resmi_daire', on: ['rustem'], tepki: [{ satir: 2, secenekler: [{ t: 'Teyzeler cesur.', y: 1, ifade: 'gulumse', cevap: 'Cesur değil, inatçı.' }, { t: '(panoya bak)', y: 0 }, { t: 'İptal edelim o zaman.', y: -1, cevap: 'Edebilirsen et.' }] }], lines: [
      [N, 'Perşembe öğlen. Vatan. Rüstem’in odası. Panoda kırk bir fotoğraf, bir soru işareti, bir de yeni bir kâğıt: “9 · Netiş · SesNet.”'],
      [N, 'Rüstem’e anlatıyorsun. Sabahat Teyze’yi. Kapısını. On iki kadını. Rüstem bir süre bir şey söylemiyor. Sonra dürümünü masaya bırakıyor. Yemeden.'],
      ['rustem', 'Otuz yıldır bu işi yapıyorum. Yaşlı insanlar iki şeyden korkar. Ölmekten ve rezil olmaktan. Ölmekten korkanı ikna edersin. Rezil olmaktan korkanı edemezsin.'],
      ['rustem', 'Peki. Komşu dairede dört kişi olacak. Merdivende bir kişi. Çatıda bir kişi. Kadınlar salonda kalsın, kapıyı açmasınlar. Kapıyı biz açarız.'],
      [N, 'Rüstem bir dosya açıyor. Videonun bir karesi. Bilgi işlemin ekranı. “Kat 9 · Netiş · 1 hat beklemede.”', 'delil_muzik'],
      ['rustem', 'Savcıya gösterdim. Savcı “ilginç” dedi. Savcılar ilginç dediklerinde bir şey yapmazlar. Bir isim istiyor. Bir yüz. Cumartesi kapıya gelen o yüz olabilir.', 'delil_muzik'],
      ['rustem', 'Savcıya anlattım. Bir ekran, bir satır, bir göz. Savcı “görüntü getir” dedi. Cumartesi kapıya gelen yüz bir görüntü olabilir.', '!delil_muzik'],
      [N, 'Rüstem kalkıyor. Pencereye gidiyor. Vatan Caddesi’nin trafiği. “Bir de şu var” diyor. “Bu adamlar yanlışlarını hemen düzeltir. Kanarya sorusu bir yanlış düzeltmesiydi. Cumartesi kapıya gelen, düzeltilmiş bir yanlış olacak.”']],
      next: 'e2' },

    e2: { set: 'ofis', on: ['serkan', 'duru'], lines: [
      [N, 'Cuma. On ikinci kat. Ekranının köşesinde yeni bir yazı: “Hat değişikliği. Yeni göreviniz: Şikâyet Hattı.” Şikâyet hattı. Kargoyol’un en çok bağırılan hattı.', 'serkan_soru'],
      [N, 'Cam bölmeden Serkan Bey bakıyor. Göz göze geliyorsunuz. Gülümsüyor. Ellerini birleştiriyor, tablet koltuğunun altında. “Kendini geliştirmen için” diyor dudaklarıyla. Duymuyorsun, okuyorsun.', 'serkan_soru'],
      [N, 'Cuma. On ikinci kat. Serkan Bey bu sabah hiç cam bölmesinden çıkmadı. Kravatı ütülü. Tableti kapalı. İki kere asansöre yürüdü, iki kere geri döndü.', '!serkan_soru'],
      [N, 'Duru’nun ekranında bir e-posta. Netiş Çağrı Hizmetleri. “Sayın adayımız, başvurunuz olumlu değerlendirilmiştir. Pazartesi 09.00’da işbaşı. Kimliğinizi getirmeniz yeterlidir. Kat 9.”'],
      ['duru', 'Mülakat bile yapmadılar. Bir telefon görüşmesi yaptılar, üç dakika. Sesimi beğendiler. “Güven veren bir ses” dediler. Kırk yedi dakika onlara güven verdim zaten.'],
      [N, 'Duru e-postayı kapatıyor. Sonra açıyor. Sonra kapatıyor. Parmakları klavyenin üstünde tıkırdıyor, bir şey yazmadan.'],
      ['duru', 'Bir şey diyeceğim. Kimseye söyleme. Korkuyorum. Asansördeki adam. Hırkaya baktı. Bana baktı. Pazartesi o katta, o adamın yanında, bir masada oturacağım. Korkuyorum ama gideceğim. Bunu da söylemek istedim.'],
      [N, 'Duru yapışkan notlarından birini çıkarıyor. Bir şey yazıyor. Senin ekranına yapıştırıyor. “Cumartesi ben de geliyorum. Teyzeler beni sever.”']],
      next: 'e3' },

    e3: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Cuma gecesi. Kuzguncuk. Ahşap evlerin arasında bir dizi seti. Kablolar, kamyonlar, bir yemek arabası, kırk kişi, hepsi siyah giymiş.'],
      [N, 'Sette bir yalı dizisi çekiliyor. Bir gelin sahnesi. Bir gelinlik, bir gelin, bir de gelinin üstüne yağan yapay yağmur. Yağmur makinesi bir vinçte, yirmi metre yukarıda.'],
      [N, 'Kuzey bir ışık direğinin tepesinde. Siyah tişört, belinde gri bant. Bir lambayı çeviriyor, bir milim. Bir daha. Aşağıdan biri bağırıyor: “Kuzey, gölge!” Kuzey bir milim daha çeviriyor. Gölge gidiyor.'],
      [N, 'Kuzey seni görüyor. Direkten iniyor. Bir merdivenden değil, bir halattan, eldivenlerle. Yere indiğinde bir an sendeliyor. Gülüyor.'],
      [N, 'Kuzey dünkü peçeteyi sette birine gösteriyor: “Altı sahne. Son sahne asansör.” Kendi dizisi sanıyor.', 'g4_gun_sira'],
      [N, 'Kuzey’in cebinden dünkü peçete sarkıyor. Oklar düzeltilmiş. Onun el yazısıyla.', 'g4_gun_karisik'],
      ['kuzey', 'Hoş geldin. Burası benim dünyam. Hiçbir şey gerçek değil. Yağmur, gelinlik, gelin, yalı. Yalı gerçek ama sahibi Londra’da. Biz kiraladık. Altın da gerçek değil, bak.'],
      [N, 'Kuzey bir kutu açıyor. Kadife. İçinde kırk çeyrek. Sarı, parlak, bir düğün gibi. Birini alıp ışığa tutuyor. Gerçeğinden daha gerçek.']],
      next: 'g5ara' },

    // Mini oyun (ara): Kuzey çağrılınca setin dibi.
    g5ara: { set: 'kuzguncuk', mood: 'gece', on: [], lines: [
      [N, 'Aşağıdan biri bağırıyor: “Kuzey! Gölge!” Kuzey kutuyu kapatıp sana uzatıyor. “Beş dakika. Bir şeye dokunma.”'],
      [N, 'Elinde kırk sahte çeyrek. Etrafında bir dizinin bütün yalanları. Dokunmadan bakmak serbest.']],
      ipucu: 'Bir sette sahte olan her şeyin bir işareti vardır; yoksa gerçeğiyle karışır. Işıkçının çantasına, bir de yere bak.',
      oyun: { tur: 'ara', soru: 'Kuzey dönmeden setin dibine bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'duvar', ad: 'Duvar dibi', t: 'Kuzey’in ışık çantası. İçinde mor camlı bir fener. Kutunun kapağına bant: “Sahte altın: S. Mor ışıkta.”' },
          { yer: 'zemin', ad: 'Toprak zemin', t: 'Yere düşmüş bir çeyrek. Dişine götürüyorsun. Bir iz kalıyor. Pirinç. Altın diş izi tutmaz.' },
          { yer: 'kapi', ad: 'Ahşap kapı', bos: true, t: 'Kapının arkasında bir gelinlik askıda. Etiket: “Kostüm üç. Yıkama yok.” Kimse sormamış.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencerede yapay yağmurun damlaları. Işık vurunca her damla bir çeyrek gibi parlıyor.' },
          { yer: 'sacak', ad: 'Saçak', bos: true, t: 'Saçaktan gerçek su damlıyor. Ensene. Dizide bu sahne yok.' }],
        sonucMetni: { tamam: 'Feneri çantaya geri koyuyorsun. Çeyreği kutuya. Kuzey halattan iniyor, eldivenleri dumanlı.', eksik: 'Kuzey dönüyor. “Dokunmadın değil mi?” Dokunmadın. Görmedin de.' } },
      choices: [
        { t: 'Setin altınlarının işaretini gördün.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_set_uv', adim: 'c5_gun.set' },
        { t: 'Setin dibinde bir şey görmedin.', to: 'g5ara_kotu', set: 'g5_set_bos' }] },

    g5ara_iyi: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      ['kuzey', 'Fenere mi baktın? Aksesuarcı her sahte çeyreğe S yazar. Bir gece biri gerçek sanıp eve götürmüş, o günden beri.'],
      [N, 'Kuzey feneri yakıp kutuya tutuyor. Kırk çeyreğin hepsinde mor bir S. Sonra feneri cebine koyuyor.']],
      next: 'e3x' },

    g5ara_kotu: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      ['kuzey', 'Islanmışsın. Saçaktan damlıyor, değil mi? O gerçek. Burada tek gerçek o.'],
      [N, 'Kuzey kutuyu senden alıyor, kapağını bantlıyor. Bandın üstünde bir şey yazıyor, okuyamıyorsun.']],
      next: 'e3x' },

    e3x: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Yağmur makinesi bir an sana doğru dönüyor. Bir operatör hata yapmış. Su yağmaya başlıyor. Gelin “Kesin!” diye bağırıyor. Kimse kesmiyor.'],
      [N, 'Kuzey bir an sana bakıyor. Yağmurun altında, ışıkların ortasında. Islanmışsın. O da.']],
      ipucu: 'Sahte bir yağmur, gerçek bir ıslaklık. Bu anda ne yaptığın, Kuzey’in sana nasıl bakacağını değiştirebilir.',
      choices: [
        { t: 'Yağmurun altında kal. Kuzey’e doğru bir adım at.', to: 'e3b', set: 'set_yagmur', guven: { kuzey: +2 } },
        { t: '“Bu ışık kimin? Bana çevir.” Kuzey’in ışığında dur.', to: 'e3b', set: 'set_isik', guven: { kuzey: +1, duru: +1 } },
        { t: 'Kaç. Bir şemsiye bul. Kuzey’i de çek.', to: 'e3b', set: 'set_kos', guven: { kuzey: +1 } }] },

    e3b: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Bir adım atıyorsun. Yağmurun ortasına. Kuzey bir adım atıyor. İkiniz yirmi metrelik bir vincin altında, yapay bir yağmurda, gerçek bir sessizlikte duruyorsunuz. Bir ses: “Kesin!” Yağmur duruyor. Kuzey durmuyor. Bir adım daha.', 'set_yagmur'],
      [N, 'Kuzey bir lambayı sana çeviriyor. Ayarlıyor. Bir milim. Bir milim daha. Gölge yüzünden gidiyor. Kuzey monitöre bakıyor. Sonra sana. “Gölgesiz” diyor. “İlk defa birini gölgesiz yaptım. Kendimi bile yapamadım.”', 'set_isik'],
      [N, 'Bir şemsiye buluyorsun, yemek arabasının yanında. Açıyorsun. Kuzey’in kolundan çekiyorsun. İkiniz bir şemsiyenin altında, bir yemek arabasının yanında, kahkahalarla. Yemekçi iki çorba uzatıyor. Mercimek. Kuzey’inkine fazladan limon sıkıyor.', 'set_kos'],
      ['kuzey', 'Biliyor musun, bu hafta ilk defa babaannemi korkmuş gördüm. Ama bir yandan da... ilk defa birine güvendiğini gördüm. Sana. Bir yabancıya. Bir çanta yüzünden.'],
      [N, 'Kuzey sahte çeyreklerden birini cebine koyuyor. Sonra çıkarıp sana uzatıyor. “Sende dursun” diyor. “Gerçeği bulana kadar.”'],
      [N, 'Avucunda sahte bir çeyrek. Sıcak. Kuzey’in cebinden çıkmış. Uzaktan bakınca gerçek.'],
      [N, 'Telefonun titriyor. Duru’dan bir mesaj: “Yarın saat on birde Sabahat Teyze’deyim. Börek yapmayı öğreneceğim. Bir de, sanırım biraz kıskandım. Sette misin? Kuzey’in yanında mısın? Neyse. Yarın.”']],
      next: 'e3c' },

    e3c: { set: 'ev', mood: 'safak', on: ['sabahat', 'duru'], tepki: [{ satir: 1, secenekler: [{ t: 'Usta çırak!', y: 1, ifade: 'kahkaha', cevap: 'Çırak değil, felaket.' }, { t: '(oklavayı al)', y: 0 }, { t: 'Hazır yufka alsak?', y: -1, cevap: 'Benim evimde mi?!' }] }], lines: [
      [N, 'Cumartesi. Sabah on bir. Sabahat Teyze’nin mutfağı. Tezgâh unla kaplı. Duru’nun saçı unla kaplı. Sabahat Teyze’nin gözlüğü unla kaplı.'],
      ['sabahat', 'Oklava böyle tutulmaz kızım. Bir bebeği tutar gibi değil. Bir kocayı tutar gibi. Sıkı ama nazik. Kaçmasın, ezilmesin.'],
      [N, 'Duru oklavayı sıkıyor. Yufka yırtılıyor. Ortasından. Bir delik. Duru deliğe bakıyor. Sabahat Teyze deliğe bakıyor.'],
      [N, 'Sabahat Teyze bir parça hamur alıp deliğe yapıştırıyor. Parmağıyla düzeltiyor. Delik yok. “Yama” diyor. “Terzilikte de böyle. Kimse görmez. Sen bilirsin.”'],
      ['duru', 'Teyze, siz benim tiyatro hocamdan daha iyi öğretiyorsunuz. Hocam da yırtılınca devam et derdi. Ama yamamayı öğretmedi.'],
      [N, 'Sabahat Teyze Duru’ya bakıyor. Gözlüğünün üstünden. Uzun uzun. “Sen benim sesimi çıkardın” diyor. “Kuzey anlattı. O adamla kırk yedi dakika. Benim sesimle.”'],
      [N, 'Duru donuyor. Unlu elleriyle. “Kızdınız mı?” diyor. Sabahat Teyze bir süre cevap vermiyor. Sonra hamurdan bir parça koparıp Duru’nun burnuna yapıştırıyor.'],
      ['sabahat', 'Bir dahakine bana da sor. Benim sesim daha kalındır. Bir de ben kırk yedi değil, kırk sekiz dakika konuşurdum. Bir dakika da ona nasihat ederdim.'],
      [N, 'Duru gülmeye başlıyor. Sabahat Teyze de. Mutfağın penceresinden Füsun Hanım’ın sesi geliyor: “Sabahat! Börekler ne âlemde? Kokusu gelmiyor!” Sabahat Teyze pencereyi kapatıyor.']],
      next: 'e4' },
    e4: { set: 'apartman', on: ['fusun', 'duru'], lines: [
      [N, 'Cumartesi. Saat bir buçuk. Huzur Apartmanı. Merdiven boşluğu kızarmış tereyağı kokuyor. Sigara böreği, su böreği, bir de birinin kek denemesi, biraz yanık.'],
      [N, 'Kadınlar geliyor. Birer birer. Her biri bir tabakla. Nermin Hanım, tülbentli, bir tepsi poğaça. Saadet Hanım, bastonlu, bir kavanoz vişne. İki kız kardeş, Neriman ve Nesrin, aynı hırkayla, farklı renklerde.'],
      [N, 'Her biri merdivende seni görüyor. Her biri aynı soruyu soruyor. “Sen kimsin?” Her birine başka bir şey söylüyorsun. Bir yeğen. Bir komşu. Bir kargocu. Sonunda Duru seni kurtarıyor. “Sabahat Teyze’nin manevi torunları” diyor. Bu herkesi tatmin ediyor.']],
      next: 'g5kanit' },

    // Mini oyun (kanıt): Saadet Hanım ikna olmadı.
    g5kanit: { set: 'apartman', on: ['duru'], lines: [
      [N, 'Saadet Hanım bastonunu merdivenin korkuluğuna dayıyor. İkna olmamış. “Manevi torun mu?” diyor. “Benim manevi torunlarımın hepsi dolandırıcı çıktı.”'],
      ['duru', 'Bir şey göster. Bu kadın kırk yıldır her gelini kapıda sorguya çeker.']],
      ipucu: 'Saadet Hanım kimseye inanmaz ama Sabahat’e inanır. Sabahat’le bir bağını göster. Bir kargo kartı bu merdivende iyi karşılanmaz.',
      oyun: { tur: 'kanit', soru: 'Saadet Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'rehber', ad: 'Telefon rehberin', t: 'Çarşamba öğlen yemekhaneye arayan sabit hat. Kaydettin: “Sabahat Teyze.”', sonuc: 'dogru', tepki: 'Saadet Hanım ekrana eğiliyor. “Sabahat Teyze. Kalp yok ama. Neyse. Sabahat kimseye numara vermez. Sen bizdensin.”' },
        { id: 'yaka', ad: 'Kargoyol yaka kartı', t: 'Cebinde. Fotoğrafında saçın kötü.', sonuc: 'yanlis', tepki: 'Saadet Hanım karta bakıyor. Bastonunu kaldırıyor. “Kargocu! Bu merdivene kargocu girmez. İki yıl önce biri girdi.” Füsun Hanım’ın kapısına bakıyor.' },
        { id: 'yufka', ad: 'Duru’nun yırtık yufkası', t: 'Duru sabah üç yufka açtı. İkisi yırtıldı.', sonuc: 'komik', tepki: 'Saadet Hanım yufkayı ışığa tutuyor. “Bunu sen mi açtın? Sen kimseyi dolandıramazsın evladım. Yufkayı bile.”' }],
        sonucMetni: { dogru: 'Saadet Hanım vişne kavanozunu sana tutuşturuyor. “Taşı.” Bu apartmanda bir kavanoz taşımak bir vizedir.', yanlis: 'Saadet Hanım bastonuyla merdiveni çıkıyor. Her basamakta bir kere dönüp bakıyor.', komik: 'Saadet Hanım gülüyor. Sonra gülmesine kızıyor. Kavanozu kendisi taşıyor.' } },
      choices: [
        { t: 'Saadet Hanım seni içeri aldı.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_teyzeler_kabul', adim: 'c5_gun.teyzeler' },
        { t: 'Saadet Hanım hâlâ kuşkulu.', to: 'g5kanit_kotu', set: 'g5_teyzeler_kusku' }] },

    g5kanit_iyi: { set: 'apartman', on: ['duru'], lines: [
      ['duru', 'Vize aldın. Ben üç yufkayla alamadım.'],
      [N, 'Vişne kavanozu ağır. Kapağında el yazısı bir etiket: “1998. Açılmaz.”']],
      next: 'e4b' },

    g5kanit_kotu: { set: 'apartman', on: ['duru'], lines: [
      ['duru', 'Kargo kartı mı? Burada mı? Füsun Hanım’ın kapısının önünde mi?'],
      [N, 'Duru elini alnına götürüyor. Sabahat Teyze’nin sesiyle bir şey mırıldanıyor. “Kızım, aklını kargoya mı verdin?”']],
      next: 'e4b' },

    e4b: { set: 'apartman', on: ['fusun', 'duru'], lines: [
      [N, 'Duru bir önlükle merdivenin başında. Kendi sesiyle. Saçında un. Sabahtan beri Sabahat Teyze’nin mutfağında. “Yufka açtım” diyor sana. “Üç tane. İkisi yırtıldı. Biri Füsun’un tabağına gidecek.”'],
      [N, 'Rüstem’in ekibi komşu dairede. İkinci katın karşı dairesi, boş, kiralık. Rüstem kapının aralığından sana bir baş selamı veriyor. Elinde bir poğaça. Nermin Hanım vermiş, kim olduğunu sormadan.'],
      [N, 'İkinci kat. Füsun Hanım’ın kapısı açılıyor. Füsun Hanım lacivert elbiseyle. Sabahat Teyze’nin diktiği elbise. Bel tam oturmuş.'],
      ['fusun', 'Sabahat dikti. Bu sabah kapıma bıraktı, bir kartla. “Bel seksen iki.” Yalan. Seksen altı. Ama seksen iki yazmış. Ağladım biraz. Kimseye söylemeyin.'],
      [N, 'Füsun Hanım’ın arkasında genç bir kadın. Kırklarında. Almanya’dan gelen kızı. Bavulu hâlâ kapının yanında. Annesinin koluna giriyor. Merdiveni birlikte çıkıyorlar.']],
      next: 'e5' },

    e5: { set: 'ev', on: ['sabahat', 'fusun', 'duru', 'kuzey'], lines: [
      [N, 'Saat ikiye on var. Sabahat Teyze’nin salonu. On iki kadın, on iki fincan, otuz altı börek. Bir de sen, Duru, Kuzey. Pencerenin önündeki dikiş makinesi bir örtüyle kapalı.'],
      [N, 'Sabahat Teyze ayakta. Herkes oturmuş. Masanın ortasında bordo bir kese. Ağzı kurdeleyle bağlı.'],
      [N, 'Kuzey’in cebinde setteki mor fener. Neden getirdiğini sormadın. O da söylemedi.', 'g5_set_uv'],
      [N, 'Saadet Hanım sana bir poğaça uzatıyor. Merdivendeki vize hâlâ geçerli.', 'g5_teyzeler_kabul'],
      [N, 'Saadet Hanım masanın öbür ucundan seni izliyor. Bastonu dizinin üstünde. Hâlâ kuşkulu.', 'g5_teyzeler_kusku'],
      [N, 'Kese boş. Sabahat Teyze ellerini kesenin iki yanına koyuyor. Bir kere derin nefes alıyor. Kadınlar susuyor. Biri çayını karıştırmayı bırakıyor.', 'gun_itiraf'],
      [N, 'Kese dolu. Kırk sahte çeyrek. Setin çeyrekleri. Işığa tutulursa gerçek. Sabahat Teyze keseyi açıyor. Altınları masaya döküyor. Kadınlar alkışlıyor.', 'gun_sahte'],
      [N, 'Kese boş. Sabahat Teyze erteleme bahanesini bulamadı. Ama bir şey daha bulamadı: keseyi doldurmanın yolunu. Bekliyor. Kadınlar bekliyor.', 'gun_ertele'],
      ['sabahat', 'Arkadaşlar. Bir şey söyleyeceğim. Dokuz yıl. Bir kere bile bir çeyrek eksik olmadı. Bu ay hepsi eksik. Bir adam beni aradı. Savcıyım dedi. Ben de inandım.', 'gun_itiraf'],
      [N, 'Füsun Hanım bir çeyreği alıyor. Ağzına götürüyor. Dişliyor. Bir an. Yüzü değişiyor. Bir daha dişliyor. Çeyreği masaya koyuyor. Bir diş izi. Pirinçte.', 'gun_sahte'],
      ['fusun', 'Sabahat. Bu pirinç.', 'gun_sahte'],
      ['fusun', 'Sabahat. Kese neden kapalı? Altın günü bu. Altını göster.', 'gun_ertele']],
      next: 'e5b' },

    e5b: { set: 'ev', on: ['sabahat', 'fusun', 'kuzey'], lines: [
      [N, 'Salon susuyor. On iki kadın. Otuz altı börek. Bir duvar saati.'],
      [N, 'Sabahat Teyze bir sandalyeye oturuyor. Yavaşça. Kırk yılın terzisi. Dokuz yılın kasası. Gözlüğünü çıkarıyor. Siliyor. Takmıyor.', '!gun_itiraf'],
      ['sabahat', 'Pirinç. Evet. Bir dizi setinden. Torunumun. Bir adam beni aradı, savcıyım dedi. Ben de inandım. Altınları bir kuryeye verecektim. Kuzey yetişti. Sonra başka bir şey oldu. Sonra altınlar gitti.', 'gun_sahte'],
      ['sabahat', 'Kese boş Füsun. Bir adam beni aradı. Savcıyım dedi. Ben de inandım. Altınlar gitti. Ertelemek istedim. Yalan söylemek istedim. Beceremedim. Kırk yıl terzilik yaptım, yalan dikemedim.', 'gun_ertele'],
      [N, 'Kadınlar birbirine bakıyor. Nermin Hanım poğaçasını tabağına bırakıyor. Saadet Hanım bastonuna iki eliyle tutunuyor. Neriman ve Nesrin aynı anda bir şey diyecek, aynı anda susuyor.'],
      [N, 'Kuzey babaannesinin arkasında, ellerini onun omuzlarına koymuş. Duru mutfak kapısında, önlüğüyle, unlu elleriyle.'],
      [N, 'Füsun Hanım kalkıyor. Lacivert elbiseyle. Bel tam oturmuş. Masanın etrafından dolaşıyor. Sabahat Teyze’nin önünde duruyor.'],
      [N, 'Bütün salon nefesini tutuyor. Dokuz yıllık rakip. Dokuz yılın bütün geç getirilmiş çeyrekleri. Bütün “Füsun yine geç getirdi” notları.']],
      next: 'e5c' },

    e5c: { sure: 12, set: 'ev', on: ['sabahat', 'fusun'], lines: [
      ['fusun', 'İki yıl önce. Beni de aradılar. Polisim dediler. Hesabın terör soruşturmasında dediler. Bankaya gittim. Kırk bin lira çektim. Kapıya gelen bir çocuğa verdim. Bir kargo elemanı kılığında.'],
      [N, 'Füsun Hanım bunu söylerken sesi hiç titremiyor. Ama elleri titriyor. Lacivert elbisenin eteğini tutuyor.'],
      ['fusun', 'Kimseye söylemedim. İki yıl. Size de. Kızıma da. O yüzden geç getiriyordum çeyrekleri, Sabahat. Bir aylık maaşımı ödünç alıyordum her seferinde. Sen de defterine yazıyordun. “Füsun yine geç getirdi.”'],
      [N, 'Füsun Hanım’ın kızı ayağa kalkıyor. “Anne?” diyor. Almanca bir şey söylüyor sonra, kendi kendine. Sonra Türkçe. “Neden söylemedin?”'],
      ['fusun', 'Rezil olmaktan korktum. Bu salonda. Bu kadınların önünde. Sabahat’ın önünde. Dokuz yıllık kasanın önünde.'],
      [N, 'Sabahat Teyze kalkıyor. Füsun Hanım’la karşı karşıya. İki yaşlı kadın. Biri lacivert, biri mor.'],
      [N, 'Salon bekliyor. Senden bir şey beklemiyor. Ama sen buradasın. İki kadının arasında bir sessizlik var ve bir cümle o sessizliği bir yöne itebilir.']],
      ipucu: 'İki kadın iki utancı aynı masaya koydu. Senin bir cümlen, bu salonun bir mahkeme mi yoksa bir sofra mı olacağını belirleyebilir.',
      choices: [
        { t: 'Bir şey söyleme. Sabahat Teyze’nin elini Füsun Hanım’ın eline koy.', to: 'e5d', set: 'fusun_saril', varsayilan: true, adim: 'c5_gun.fusun', guven: { sabahat: +1 } },
        { t: '“Füsun Hanım, o kargo elemanının yüzünü hatırlıyor musunuz?”', to: 'e5d', set: 'fusun_soru', adim: 'c5_gun.fusun', guven: { rustem: +2 } }] },

    e5d: { set: 'ev', on: ['sabahat', 'fusun', 'duru'], lines: [
      [N, 'Sabahat Teyze’nin elini alıyorsun. Füsun Hanım’ın eline koyuyorsun. İki el. Biri iğne izli, biri halka izli. Bir an hiçbir şey olmuyor. Sonra Füsun Hanım sıkıyor. Sabahat Teyze de.', 'fusun_saril'],
      [N, 'Füsun Hanım gözlerini kapatıyor. “Hatırlıyorum” diyor. “Bıyıklı. Kalın kaşlı. Sol kaşında bir yara. Kargo kıyafeti. Mavi. Kargoyol. Göğsünde bir yazı.” Gözlerini açıyor. Sana bakıyor. “Senin şirketin.”', 'fusun_soru'],
      [N, 'Kargoyol. Mavi kıyafet. Senin şirketinin kıyafeti. Komşu dairede Rüstem’in telsizi bir an cızırdıyor. Duymuş.', 'fusun_soru'],
      [N, 'Saadet Hanım bastonunu yere vuruyor. “Benim kızkardeşimi de aradılar” diyor. “Bursa’da.” Nermin Hanım: “Benim komşumu.” Neriman: “Bizim kapıcının annesini.” Nesrin: “Bizim kapıcının annesini ben de söyleyecektim.”'],
      ['sabahat', 'On iki kadınız. Her birimizin on iki tanıdığı var. Yüz kırk dört kadın. Her ay birbirimize altın getiriyoruz. Bu ay birbirimize bir şey daha getirelim. Bir telefon.'],
      [N, 'Duru mutfak kapısından fırlıyor. Önlüğüyle. “Bir telefon zinciri” diyor. “Biri savcıyım derse kapatırsınız, zincirdeki bir sonrakini ararsınız. O da bir sonrakini. Savcı Bey aradığında bütün Kadıköy biliyor olur.”'],
      [N, 'Kadınlar Duru’ya bakıyor. Sonra birbirlerine. Sonra Sabahat Teyze’ye. Sabahat Teyze defterini açıyor. Altın günü defterini. Yeni bir sayfa.'],
      [N, 'Sayfanın başına yazıyor: “Altın Günü Hattı.” Altına on iki isim. Her ismin yanına bir telefon numarası.']],
      ipucu: 'On iki kadın bir sayfa açtı. Bu sayfaya senin de bir satırın olsun mu?',
      choices: [
        { t: 'Kalemi al. Kendi numaranı yaz. “Zincirin ucunda bir çağrı merkezi olsun.”', to: 'e6', set: 'hat_kur', adim: 'c5_yan.hat', guven: { duru: +1, sabahat: +1 } },
        { t: 'Kalemi Duru’ya uzat. “Bu senin fikrin.”', to: 'e6', set: 'hat_duru', adim: 'c5_yan.hat', guven: { duru: +2 } }] },

    e6: { set: 'apartman', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Saat ikiyi bir geçe. Zil çalıyor. Bir kere. Kısa. Kibar.'],
      [N, 'Salon donuyor. On iki kadın. Otuz altı börek. Kulaklığında Rüstem’in sesi: “Kimse açmasın. Kimse. Biz açacağız.”'],
      [N, 'Ama kapı Sabahat Teyze’nin kapısı. Sabahat Teyze kalkıyor. Füsun Hanım da. Duru da. Kuzey babaannesinin kolunu tutuyor.'],
      [N, 'Gözetleme deliğinden bakıyorsun. Sahanlıkta bir adam. Mavi bir kargo kıyafeti. Göğsünde bir yazı: “Kargoyol.” Elinde bir el terminali. Kolunun altında küçük bir paket. Bıyıklı. Kalın kaşlı.'],
      [N, 'Sol kaşında bir yara.'],
      [N, 'Merdivenin bir kat aşağısında, karşı dairenin kapısı bir parmak aralık. Rüstem’in gözü aralıkta. Elini kaldırıyor. Bekle.'],
      [N, 'Adam zile bir daha basıyor. Sonra kapıya yaklaşıyor. “Sabahat Hanım? Kargonuz var. İmza lazım.” Sesi gergin. Bir an etrafına bakıyor. Merdivenin aşağısına.'],
      [N, 'Kapının arkasında dört el. Senin, Sabahat Teyze’nin, Füsun Hanım’ın, Kuzey’in. Kulaklıkta Rüstem: “Açmayın.” Ama adam bir adım geri atıyor. Kaçacak gibi.']],
      ipucu: 'Bir kapı, bir zil, bir yara izi. Kapıyı kimin açtığı, bu adamın neyi göreceğini ve ne kadar konuşacağını belirler.',
      choices: [
        { t: 'Kapıyı sen aç. Kargoyol’dansın. “Hangi şubeden geldin arkadaşım?”', to: 'e6b', set: 'kapi_sen', adim: 'c5_gun.kapi', guven: { rustem: +1 } },
        { t: 'Sabahat Teyze açsın. Kendi kapısı.', to: 'e6b', set: 'kapi_sabahat', adim: 'c5_gun.kapi', guven: { sabahat: +2 } },
        { t: 'Füsun Hanım’a bak. İki yıl bekledi.', to: 'e6b', set: 'kapi_fusun', guven: { sabahat: +1, rustem: -1 } }] },

    e6b: { set: 'apartman', mood: 'gergin', on: ['rustem', 'fusun'], lines: [
      [N, 'Kapıyı açıyorsun. Adam bir an rahatlıyor. Bir genç, bir komşu. Sonra yakanda bir şey görüyor. Kargoyol’un yaka kartı. Unutmuşsun, cebinde değil, yakanda. Adamın yüzü bembeyaz.', 'kapi_sen'],
      [N, '“Hangi şube?” diyorsun. “Kadıköy mü, Üsküdar mı? El terminalin eski model, biz onları geçen yıl topladık.” Adam bir adım geri atıyor. Merdivenin aşağısından iki kişi çıkıyor.', 'kapi_sen'],
      [N, 'Sabahat Teyze kapıyı açıyor. Zincirsiz. Tamamen. Adamın karşısında dimdik. Küçük, mor hırkalı. “Ben Sabahat” diyor. “Kargom yok. Savcı Bey’e söyle, terzi Sabahat kapısını kimseye açmaz. Bugün sana açtım ki yüzünü göreyim.”', 'kapi_sabahat'],
      [N, 'Adam ne yapacağını bilmiyor. Yetmiş dört yaşında bir kadın, kapının ortasında. Arkasında on bir kadın. Adam bir adım geri atıyor. Merdivenin aşağısından iki kişi çıkıyor.', 'kapi_sabahat'],
      [N, 'Füsun Hanım kapıyı açıyor. Lacivert elbiseyle. Adamın yüzüne bakıyor. Uzun uzun. Adam onu tanımıyor. İki yılda kaç kapı çaldı, kim bilir.', 'kapi_fusun'],
      ['fusun', 'Kırk bin lira. İki yıl önce. Moda’da bir apartman. Beşinci kat. Bir teyze sana bir zarf verdi. “Allah razı olsun teyzeciğim” dedin. O teyze benim.', 'kapi_fusun'],
      [N, 'Adamın yüzü değişiyor. Bir şey hatırlıyor. Ya da hatırlamıyor ama anlıyor. Arkasını dönüp koşmaya başlıyor. Merdivenin aşağısından iki kişi çıkıyor.', 'kapi_fusun'],
      [N, 'Rüstem’in adamları. Bir tanesi poğaça yiyor hâlâ. Adam merdivende sıkışıyor. Yukarı bakıyor. Aşağı bakıyor. Paketi yere bırakıyor. Ellerini kaldırıyor.'],
      [N, 'Rüstem sahanlığa çıkıyor. Adamın yüzüne bakıyor. Sonra paketin üstündeki etikete. Bir Kargoyol barkodu. Gerçek bir barkod. Sistemde kayıtlı bir barkod.']],
      next: 'e6c' },

    e6c: { set: 'apartman', mood: 'gergin', on: ['rustem'], lines: [
      ['rustem', 'Kırk ikinci fotoğrafın bir yüzü oldu. Hoş geldin. Adın ne? Söyleme. Biliyorum. Herkes söylemez önce. Sonra herkes söyler.'],
      [N, 'Adamın elinde kelepçe. Bıyığının altında bir şey kıpırdıyor. Bir gülümseme değil. Bir rahatlama. Yakalanmak, beklemekten kolay.'],
      [N, 'Rüstem paketi açıyor. Boş bir kutu. İçinde tek bir kâğıt, bir bilgisayar çıktısı: “Teslim alınacak: Altın günü, 12 kişi. Toplam tahmini 380 gram. Teslim noktası: Kat 9, Mecidiyeköy.”'],
      [N, '“Kat 9.” Bir kâğıtta. Bir dolandırıcının elinde. Rüstem kâğıdı bir poşete koyuyor. Sana bakıyor. Bir şey söylemiyor. Bıyığının altında bir gülümseme. Gerçek bir gülümseme. İlk defa.'],
      ['rustem', 'Savcı “ilginç” derse bu sefer ben de “ilginç” derim. Ama bir arama kararı da isterim. Pazartesi.'],
      [N, 'Adamı aşağı indiriyorlar. Merdivende Huzur Apartmanı’nın bütün kapıları açık. Bir çocuk, bir dede, bir kedi. Hepsi bakıyor. İkinci kattan bir sardunya kokusu.'],
      [N, 'Füsun Hanım merdivenin başında duruyor. Adam yanından geçerken başını eğiyor. Füsun Hanım eğmiyor.']],
      next: 'g5sahanlik' },

    // Uzun karşılıklı konuşma: tutuklamadan sonra sahanlıkta kırk bin ve bel ölçüsü.
    g5sahanlik: { set: 'apartman', mood: 'gergin', on: ['rustem', 'fusun', 'sabahat'], lines: [
      [N, 'Merdiven boşalıyor. Sahanlıkta Rüstem, Füsun Hanım, Sabahat Teyze. Bir de yarım kalmış bir börek tepsisi.'],
      ['fusun', 'Başkomiser Bey, kırk binim ne olacak?'],
      ['rustem', 'Dosyaya girecek Füsun Hanım.'],
      ['fusun', 'Dosyaya girince geri mi gelecek?'],
      ['rustem', 'Dosyada kalacak. Ama adam da içeride kalacak.'],
      ['sabahat', 'Adam içeride, para dosyada, Füsun burada. Börek de soğuyor.'],
      ['fusun', 'Sen sus Sabahat. Bel seksen iki yazmışsın. Ben her şeyi biliyorum.'],
      ['sabahat', 'Seksen iki yakıştı ama. Ayna yalan söylemez.'],
      ['rustem', 'Hanımlar. Bir başkomiserin önünde bel ölçüsü konuşulmaz.'],
      ['fusun', 'Konuşulur. Seksen altı. Yaz dosyaya.'],
      [N, 'Rüstem defterine bir şey yazıyor. Füsun Hanım eğilip bakıyor. “Seksen altı” yazmış. Altını çizmiş. Sabahat Teyze tepsiyi kaldırıp içeri yürüyor.']],
      next: 'e7' },
    e7: { set: 'ev', mood: 'gece', on: ['sabahat', 'fusun', 'kuzey', 'duru'], son: true, lines: [
      [N, 'Akşam. Kadınlar gitmedi. Börekler bitti. İkinci demlik. Üçüncü. Füsun Hanım’ın kızı herkesin numarasını telefonuna kaydediyor. “Almanya’dan da ararım” diyor. “Zincire uluslararası bir halka.”'],
      [N, 'Sabahat Teyze defteri kapatmıyor. “Altın Günü Hattı” sayfası açık, masanın ortasında. On iki isim.', '!hat_kur'],
      [N, 'Sabahat Teyze defteri kapatmıyor. “Altın Günü Hattı” sayfası açık. On iki isim, bir de en altta senin numaran. Yanına Sabahat Teyze bir not düşmüş: “Kargo. Çağrı merkezi. Gece de açar.”', 'hat_kur'],
      [N, 'Kuzey pencerenin önünde, dikiş makinesinin yanında. Sana bakıyor. Bir şey söyleyecek. Duru ondan önce davranıyor. Elindeki son böreği ikiye bölüp sana uzatıyor.'],
      [N, 'Kese hâlâ boş. Altınlar hâlâ bir çocuğun çantasında, bir kuyumcunun lambasında ya da bir emanet dolabında. Ama salonda kimse keseye bakmıyor.'],
      [N, 'Tuşlu telefon masada, börek tabaklarının arasında. Çalıyor. O marş. Bütün salon susuyor.'],
      [N, 'Sabahat Teyze telefona bakıyor. Sonra sana. Başını sallıyor. Aç.'],
      [N, 'Müzik. Dört nota. Hıçkırık. Sonra o ses. Bu sefer daha yavaş. Daha soğuk. Kibarlık hâlâ orada, ama ince bir kumaş gibi, altından başka bir şey görünüyor.'],
      [N, 'Savcı Bey: “Sabahat Hanım. Kargo arkadaşımız dönmedi. Üzüldüm. Kargoyol’da çalışan arkadaşınıza da selamlarımı iletin. On ikinci kat. Pencereye üç masa uzak.”']],
      gelecek: 'Pazartesi sabah dokuzda Duru dokuzuncu katın kapısından giriyor, bir ışıkçı yangın merdiveninde bir merdivenle bekliyor ve sen üç kat yukarıda, kulaklığında iki hat, Serkan Bey’in masasındaki boş bir ekrana bakıyorsun.' }
  }
};
