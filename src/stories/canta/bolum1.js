import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 1: "Söğütlüçeşme’ye Kadar Ayakta"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ofis/gece (Mecidiyeköy, Kargoyol çağrı merkezi), sokak/gece (metrobüs durağı), sokak/yagmur (Söğütlüçeşme, Yeldeğirmeni),
//   kafe/gece (köşedeki büfe), ev/gece (dairen), apartman/gece (merdiven boşluğu).
// KARAKTERLER: duru, serkan, kuzey, sabahat (telefonda), cuneyt (telefonda "Savcı Bey").
// Bu bölümün bayrakları:
//   cagri_kisa / cagri_uzun                     son çağrı: Nevin Hanım (7-8. bölümde geri döner)
//   durak_gulumse / durak_sor / durak_kulaklik  durakta telefonla konuşan adam (Kuzey)
//   tel_oyna / tel_gercek / tel_155             çantadaki telefon çalınca (2. bölümde geri döner)
//   kapi_iceri / kapi_esik / kapi_duru          kapıdaki adam

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'c1_canta', ad: 'Yanlış çanta', alt: 'Bir mesai, bir metrobüs, iki aynı siyah çanta. Bu gece kimin neyi taşıdığını öğren.',
      adimlar: [{ id: 'masa', ad: 'Mesai sonu masanı topla' }, { id: 'an', ad: 'Çantaların ne zaman karıştığını hatırla' }, { id: 'cagri', ad: 'Yaşlı bir müşteriyi dinle' }], gerek: 2,
      odul: { guven: { sabahat: +1 }, not: 'Sabahat Teyze sana daha çok güveniyor · sezon ipucu: Serkan Bey’in tabletinde “65 üstü” diye bir dosya var.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g1soguk, mutfak masasında kese), mesai sonu masa (g1ara, ofis plakası),
    // metrobüste Kuzey'le uzun konuşma (g1kuzey), çantalar ne zaman karıştı (g1sira), kapı çalınca süreli karar (a4).
    g1soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on bir. Kırk beş metrekarelik bir mutfak. Masada bordo bir kese. İçinden çeyrekler, bilezikler, bir de bir not taşıyor: “Saadet’e, kırkıncı yılımızda.”'],
      [N, 'Kesenin yanında tuşlu, eski bir telefon. Arkasına bant yapıştırılmış, üstüne keçeli kalemle: “SAVCI BEY ARARSA AÇ.”'],
      [N, 'Telefon titriyor. Ekranda tek kelime: Savcı.'],
      [N, 'Bu masaya varmak için önce bir çağrı merkezinde günün son çağrısını kapatman gerekecek.']],
      next: 'a0' },

    g1ara: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Mesai bitti. On ikinci kat boşalıyor. Kulaklığını çıkarıyorsun. Masanı topluyorsun. Gözlerin, her zamanki gibi, başkasının masasında.']],
      ipucu: 'Çağrı merkezinde herkes kulaklığına bakar. Sen pencereye, cama ve kolona bak.',
      oyun: { tur: 'ara', soru: 'Mesai sonu. Masanı topla, etrafa bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'cam_oda', ad: 'Serkan Bey’in cam bölmesi', t: 'Camın ardında Serkan Bey’in tableti açık kalmış. Bir dosya adı: “Kampanya_65üstü.” İmleç yanıp sönüyor.' },
          { yer: 'saksi', ad: 'Duru’nun saksısı', t: 'Duru’nun saksısında bir post-it: “Sesini değiştir, gülümse, yine de gülümse.” Altında bir tiyatro bileti, yarım yırtılmış.' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Kolonda bir pano: “Ortalama çağrı süresi: üç dakika elli.” Senin adının yanında kırmızı bir nokta. Bugün yedi dakika konuştun.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Aşağıda metrobüs kuyruğu. Yüzlerce siyah çanta. Hepsi birbirine benziyor. Bunu aklına yazmıyorsun. Yazman gerekirdi.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda bir kulaklık süngeri. Kimin olduğu belli değil. Çağrı merkezinde süngerler sahipsizdir.' },
          { yer: 'buyuk_saksi', ad: 'Büyük saksı', bos: true, t: 'Plastik bir ficus. Yapraklarında toz. Altı yıldır kimse sulamamış, o yüzden hâlâ yaşıyor.' }],
        sonucMetni: { tamam: 'Bir dosya adı, bir post-it, kırmızı bir nokta. Asansöre yürürken üçü birden kafanda dönüyor.', eksik: 'Temizlik görevlisi ışıkları söndürüyor. “Hadi” diyor. “Metrobüs kaçar.”' } },
      choices: [
        { t: 'Mesai sonu masanı topladın, etrafa baktın.', to: 'a0e', sonuc: 'tamam', adim: 'c1_canta.masa' },
        { t: 'Masanı aceleyle topladın.', to: 'a0e' }] },

    g1kuzey: { set: 'sokak', mood: 'gece', on: ['kuzey'], tepki: [
      { satir: 3, secenekler: [{ t: 'Çok güzel bir iş.', y: 1, ifade: 'gulumse', cevap: 'Güzel değil. Gölge işi.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Garip bir iş.', y: -1, cevap: 'Garip. Ama birinin yapması lazım.' }] },
      { satir: 9, secenekler: [{ t: 'Bence yakışmış.', y: 1, ifade: 'utangac', cevap: 'Gölgen de güzel.' }, { t: '(sus)', y: 0 }, { t: 'Bu bir iltifat mı?', y: -1, ifade: 'saskin', cevap: 'Işıkçı iltifatı. Biraz teknik.' }] }], lines: [
      [N, 'Kauçuk ağacının bir yaprağı Kuzey’in kulağına değiyor. Kuzey yaprağı nazikçe kenara itiyor. Yaprak geri geliyor.'],
      ['kuzey', 'Bu ağaç da babaanneme benziyor. Ne kadar itersen o kadar geri geliyor.'],
      [N, '“Ne iş yapıyorsun?” diyorsun. Metrobüs bir virajda yatıyor, ikiniz aynı direğe tutunuyorsunuz.'],
      ['kuzey', 'Dizi setinde ışıkçıyım. Oyuncuların yüzüne ışık değil, gölge koyarım. Işığı herkes koyar. Gölgeyi doğru yere koymak zor.'],
      [N, '“Benim yüzüme nereden gölge koyardın?” diyorsun. Neden sorduğunu sen de bilmiyorsun.'],
      ['kuzey', 'Sol yanağına. Yorgunsun ama göstermek istemiyorsun. Gölge bunu söylerdi. Sen söylemezdin.'],
      [N, 'Bir an konuşmuyorsun. Metrobüsün camında yüzün yansıyor. Sol yanağında, gerçekten de, bir gölge var.'],
      ['kuzey', 'Pardon. Meslek hastalığı. Herkese bakıp gölgesini düşünüyorum. Kauçuk ağacının gölgesi bile var aklımda.'],
      [N, '“Ben de herkesi sesinden tanırım” diyorsun. “Çağrı merkezi. Bir “alo”dan yaşını, şehrini, korkusunu bilirim.”'],
      ['kuzey', 'O zaman benim sesimden ne anladın? Dürüst ol.'],
      [N, '“Yorgunsun” diyorsun. “Bir de biri için korkuyorsun. Yaşlı biri. Telefonunu iki dakikada bir kontrol ediyorsun.”'],
      ['kuzey', 'Babaannem. Doğru. Gölgesiz bir cümle oldu bu. Tebrik ederim.']],
      next: 'a1c' },

    g1sira: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Büfenin floresanında ıslak çantaya bakıyorsun. Fermuarı aynı, rengi aynı, ama sapında gri bir bant var. Bu senin çantan değil. Ne zaman karıştı?']],
      ipucu: 'Duraktan başla. Ağaç, fren, mandalinalar. Çantalar en son yere düştü.',
      oyun: { tur: 'sira', soru: 'Çantalar ne zaman karıştı? Akşamı sırayla hatırla.', hata: 3, kartlar: [
        'Durakta Kuzey’in yanında bekledin', 'Kauçuk ağacının yaprağı yüzüne değdi', 'Köprüde sert bir fren', 'Mandalinalar yere saçıldı', 'İki çanta yere düştü, aynı anda kaldırıldı'],
        sonucMetni: { dogru: 'Mandalinalar. Eğildin, bir çanta aldın. Kuzey de eğildi, bir çanta aldı. Gri bant onun.', yanlis: 'Akşam bir mandalina gibi dağıldı. Ama çanta hâlâ senin değil.' } },
      choices: [
        { t: 'Çantaların ne zaman karıştığını hatırladın.', to: 'a3', sonuc: 'dogru', adim: 'c1_canta.an' },
        { t: 'Akşamı karıştırdın.', to: 'a3' }] },

    a0: { set: 'ofis', mood: 'gece', bolum: 'Bölüm 1 · Söğütlüçeşme’ye Kadar Ayakta', on: ['duru', 'serkan'], lines: [
      [N, 'Saat on sekiz yirmi beş. Mecidiyeköy. On dokuz katlı bir plazanın on ikinci katı.'],
      [N, 'Yüz yirmi masa, yüz yirmi kulaklık, yüz yirmi kere aynı cümle: “Kargoyol Müşteri Hizmetleri, size nasıl yardımcı olabilirim?”'],
      [N, 'Kulaklığın kulağını ısıtmış. Bugün yüz kırk yedi çağrı. Kırk biri “kargom nerede”, otuzu “kargom neden kapıya gelmedi”, biri “kargocu bana kötü baktı.”'],
      [N, 'Ekranın köşesinde şirketin sloganı dönüyor: “Kargoyol · Yolunuz Bizim Yolumuz.” Birisi altına kurşun kalemle yazmış: “Maaşımız da sizin maaşınız.”'],
      [N, 'Senin masan pencereye üç masa uzak. Pencereden metrobüs yolu görünüyor. Kırmızı stop lambaları, bir nehir gibi.'],
      [N, 'Yan masada Duru. Kulaklığı bir kulağında, öbürü boynunda. Ekranın kenarına bir yapışkan not yapıştırmış: “Sabır. Nefes. İstifa yok.”'],
      [N, 'Duru bir müşteriyi beklemeye alıyor. Sana dönüyor. Sesini kalınlaştırıyor, takım liderinizin sesi.'],
      ['duru', 'Arkadaşlar, ortalama görüşme süresi üç dakikanın altına inecek. Gülümseyerek konuşun. Karşı taraf duyar. Gülümseme kulaktan girer.'],
      [N, 'Arkandan bir öksürük. Duru’nun yüzü donuyor. Serkan Bey. Takım lideri. Lacivert kravat, elinde bir tablet, tabletin üstünde kırmızı rakamlar.'],
      ['serkan', 'Çok güzel taklit Duru. Ama ortalaman dört dakika on iki saniye. Taklit süreyi kısaltmıyor.']],
      next: 'a0b' },

    a0b: { set: 'ofis', mood: 'gece', on: ['serkan', 'duru'], tepki: [{ satir: 0, secenekler: [{ t: 'Gülümsüyorum zaten.', y: 1, ifade: 'gulumse', cevap: 'Daha geniş. Dişler görünsün.' }, { t: '(tablete bak)', y: 0 }, { t: 'Karşı taraf yaşlı ama.', y: -1, cevap: 'Yaşlı da üç dakika.' }] }], lines: [
      ['serkan', 'Senin ortalaman da üç dakika elli. Bugün son çağrın. Bir rekor kır bari. İki buçuk. Ben de müdüre güzel bir tablo gönderirim.'],
      [N, 'Serkan Bey tablete bir şey yazıyor. Kırmızı bir rakam yeşile dönmüyor. Gidiyor. Kravatı her adımda bir sağa, bir sola.'],
      [N, 'Duru sandalyesini sana yaklaştırıyor. Fısıltıyla: “Kravatına bir gün bekleme müziği bağlayacağım.”'],
      [N, 'Kulaklığında bir bip. Son çağrı. Ekranda bir isim: “Nevin Hanım · 78 yaş · Teslim edilmeyen gönderi.”'],
      [N, 'Ekranın köşesinde bir sayaç başlıyor. Sıfır, sıfır, bir. Sıfır, sıfır, iki.']],
      next: 'a0c' },

    a0c: { set: 'ofis', mood: 'gece', on: ['duru'], lines: [
      [N, '“Alo? Kızım? Oğlum? Kimsin sen?” Titrek bir ses. Arkada bir televizyon, bir de bir kanarya.'],
      [N, 'Nevin Hanım’ın torununa gönderdiği kazak bir haftadır Ankara’ya gitmiyor. Kendisi örmüş. Yeşil. Bir kolu öbüründen kısa olmuş, olsun.'],
      [N, 'Ekranda gönderi duruyor. Aktarma merkezinde, raf numarası belli. Yarın yola çıkacak. Bunu söylemek on beş saniye.'],
      [N, 'Ama Nevin Hanım bir şey daha söylüyor. “Torunum askerde. Kazağı kokusu çıkmasın diye lavanta kesesiyle koydum. Kese de gider mi kızım, oğlum? Lavantayı çıkarmazlar değil mi?”'],
      [N, 'Nevin Hanım bir de kazağın rengini anlatıyor. “Haki yeşil olacaktı” diyor. “Mağazada çimen yeşili vardı. Askerde göze batar mı acaba? Komutanı kızar mı?”'],
      [N, 'Sayaç: bir dakika kırk. Serkan Bey’in tableti cam bölmenin arkasında parlıyor.'],
      [N, 'Duru kendi ekranının arkasından sana bakıyor. Bir kaşını kaldırıyor. Ne yapacaksın?']],
      ipucu: 'Üç dakikalık bir kural ve yetmiş sekiz yaşında bir ses. Hangisine göre konuştuğun, bir gün bu sesin seni hatırlayıp hatırlamayacağını belirler.',
      choices: [
        { t: 'Metne dön. “Gönderiniz yarın yola çıkacak, başka bir isteğiniz var mı?” Kapat.', to: 'a0d', set: 'cagri_kisa', guven: { duru: -1 } },
        { t: 'Lavantayı konuş. Torunu sor. Sayaca bakma.', to: 'a0d', set: 'cagri_uzun', adim: 'c1_canta.cagri', guven: { duru: +1 } }] },

    a0d: { set: 'ofis', mood: 'gece', on: ['duru', 'serkan'], lines: [
      [N, '“Başka bir isteğiniz var mı?” Nevin Hanım bir an susuyor. “Yok kızım, oğlum. Yok. Sağ ol.” Hat kapanıyor. Sayaç: iki dakika on bir saniye. Yeşil.', 'cagri_kisa'],
      [N, 'Ekranda bir bildirim: “Tebrikler! Günün en kısa son çağrısı.” Yanında bir kupa simgesi. Duru ekranına dönüyor. Bir şey demiyor.', 'cagri_kisa'],
      [N, 'Lavantayı konuşuyorsunuz. Torununu. Askerde, Kars’ta, soğukta. Nevin Hanım gülüyor. “Sen de üşüme kızım, oğlum” diyor. “Çorap giy.”', 'cagri_uzun'],
      [N, 'Sayaç: yedi dakika kırk iki saniye. Kırmızı. Kırmızının yanında bir ünlem. Cam bölmenin arkasında Serkan Bey’in kaşları birleşiyor.', 'cagri_uzun'],
      [N, 'Duru masasının altından elini uzatıyor. Avucunda bir lokum. Fıstıklı. “Sabır lokumu” diyor. “Bugün hak ettin.”', 'cagri_uzun'],
      [N, 'Kulaklığı çıkarıyorsun. Kulağın sıcak. Yüz yirmi masa aynı anda boşalıyor. Sandalyeler, montlar, asansör kuyruğu.'],
      [N, 'Ekranında bir anket beliriyor, otomatik: “Müşterimiz görüşmeyi beş üzerinden kaç puanla değerlendirdi?” Nevin Hanım puan vermemiş. Yaşlılar hiç puan vermez. Telefonu kapatıp gider, bir şey diledikleri için teşekkür ederler.'],
      ['serkan', 'Yarın dokuzda herkes yerinde. Yarın bir denetim var. Merkezden. Bir şey sorarlarsa “müşteri memnuniyeti” deyin. Başka bir şey demeyin.'],
      [N, 'Siyah sırt çantanı omzuna alıyorsun. İçinde laptopun, şirket kartın, bir de anneannenden kalma bir lokum kutusu. Bugün öğlen yemeğin oydu.']],
      next: 'g1ara' },

    a0e: { set: 'ofis', mood: 'gece', on: ['serkan', 'cuneyt'], tepki: [{ satir: 5, secenekler: [{ t: 'İyi akşamlar.', y: 1, ifade: 'gulumse', cevap: 'Size de. Kolay gelsin.' }, { t: '(başını salla)', y: 0 }, { t: '(kulaklığını tak)', y: -1 }] }], lines: [
      [N, 'Asansör kuyruğu. Altı asansör, üçü bozuk, biri yalnızca yöneticilere. Kalan ikisi her katta duruyor.'],
      [N, 'Sonunda biri geliyor. İçine on iki kişi sığıyor. On üç kişi biniyorsunuz. Serkan Bey de. Tableti göğsüne bastırmış.'],
      [N, 'Asansör inerken dokuzuncu katta duruyor. Kapı açılıyor. Koridorun sonunda cam bir kapı, cam kapının üstünde bir tabela: “Netiş Çağrı Hizmetleri.”'],
      [N, 'İçeri bir adam biniyor. Kırklarının sonu. Kömür grisi takım, ince kravat, saçlarının kenarı kırlaşmış. Kolonyası asansörü dolduruyor. Limon.'],
      [N, 'Adam Serkan Bey’e kısa bir baş selamı veriyor. Serkan Bey de ona. Tanışıyorlar ama konuşmuyorlar. İki yabancı gibi. Çok iyi tanışan iki yabancı gibi.'],
      ['cuneyt', 'İyi akşamlar. Kolay gelsin hepinize. Bu saatte çıkan herkes kahramandır.'],
      [N, 'Sesi çok düzgün. Çok kibar. Bir radyo spikerinin sesi gibi, her kelime yerine oturuyor.'],
      [N, 'Zemin kat. Adam önce iniyor. Turnikeden geçerken kartını okutmuyor. Güvenlik görevlisi ona kapıyı kendisi açıyor.'],
      [N, 'Serkan Bey adamın arkasından bakıyor. Sonra sana. “Dokuzuncu kat yeni kiracı” diyor, sormadığın halde. “Bizim gibi. Çağrı merkezi. Rakip değil. Komşu.”']],
      next: 'a1' },
    a1: { set: 'sokak', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Mecidiyeköy metrobüs durağı. Saat yedi. İstanbul’un yarısı bir köprünün üstüne sığmaya çalışıyor.'],
      [N, 'Turnikede bip sesi. Bip. Bip. Bip. Bir kartın bakiyesi yetmiyor, arkadaki dört kişi aynı anda iç çekiyor.'],
      [N, 'Duru seninle peronda. Onun yönü Avcılar. Seninki Söğütlüçeşme. Ayrılmadan önce elindeki simidi ikiye bölüyor. “Yarın denetim” diyor. “Ben hasta olabilirim. Bil.”'],
      [N, 'Duru’nun metrobüsü geliyor. Kapılar açılıyor. Duru içeri itiliyor, kendi isteğiyle değil. Camdan el sallıyor. Gidiyor.'],
      [N, 'Yanında bir adam. Otuzlarında. Siyah bir sırt çantası, seninkinin aynısı. Askısının birine gri bir bant dolanmış. Telefonla konuşuyor, sesi gergin.'],
      ['kuzey', 'Babaanne, kimseye kapıyı açmıyorsun. Kim olursa. Savcı da olsa, vali de olsa. Ben geliyorum. Kırk dakika. Hayır, çantayı götürmüyorum, bende. Bende diyorum.'],
      [N, 'Adam telefonu kapatıyor. Gözleri bir an seninle karşılaşıyor. Kırmızı, uykusuz gözler. Alnında bir ter damlası, kasım ayında.']],
      ipucu: 'Bir yabancı, bir telefon, bir siyah çanta. Ona nasıl baktığın, bu adamın yüzünü bu gece bir kapıda hatırlayıp hatırlamayacağını belirleyebilir.',
      choices: [
        { t: 'Gülümse. “Babaanneler zordur.”', to: 'a1b', set: 'durak_gulumse', guven: { kuzey: +1 } },
        { t: '“Bir sorun mu var? Savcı mı dediniz?”', to: 'a1b', set: 'durak_sor', guven: { kuzey: +1, sabahat: +1 } },
        { t: 'Kulaklığını tak. Bir şarkı aç. İstanbul’u kapat.', to: 'a1b', set: 'durak_kulaklik' }] },

    a1b: { set: 'sokak', mood: 'gece', on: ['kuzey'], tepki: [{ satir: 0, secenekler: [{ t: 'Benimki de gümüş.', y: 1, ifade: 'gulumse', cevap: 'Hepsi gümüş. Bizimki altın.' }, { t: '(başını salla)', y: 0 }, { t: 'Tanışıyor muyuz?', y: -1, cevap: 'Yok. Pardon. Yorgunum.' }] }], lines: [
      ['kuzey', 'Babaannem kendini otuz yaşında sanıyor. Ben de onu yetmiş dört. Hangimiz haklı, bilmiyorum.'],
      [N, 'Adam bunu sana mı söyledi, kendine mi, belli değil. Bir an gülümsüyor. Yorgun bir gülümseme. Sonra telefonuna dönüyor.', 'durak_gulumse'],
      [N, 'Adam sana bakıyor. Bir saniye düşünüyor. “Savcı değil” diyor. “Savcı olsa iyiydi.” Başka bir şey söylemiyor. Çantasının askısını sıkıyor.', 'durak_sor'],
      [N, 'Kulağında bir şarkı. Adamın dudakları kıpırdıyor, ne dediğini duymuyorsun. Bir şey soruyor sanki. Sen başını sallıyorsun. Ne için salladığını bilmeden.', 'durak_kulaklik'],
      [N, 'Metrobüs geliyor. Söğütlüçeşme. Kapılar açılıyor ve kalabalık bir dalga gibi seni içeri taşıyor. Adam da aynı dalgada.'],
      [N, 'İçerisi bir konserve. Bir kolun bir yabancının omzunda. Bir yabancının şemsiyesi senin ayakkabında. Sırt çantanı çıkarıp ayaklarının arasına koyuyorsun. Herkes öyle yapıyor.'],
      [N, 'Adam da çantasını indiriyor. Ayaklarının dibine. Seninkinin yanına. İki siyah çanta, yan yana, bir metrobüs zemininde.']],
      next: 'a1d' },

    a1d: { set: 'sokak', mood: 'gece', on: ['kuzey'], tepki: [{ satir: 3, secenekler: [{ t: 'Bant iyi fikir.', y: 1, ifade: 'gulumse', cevap: 'Işıkçılar her şeyi bantlar.' }, { t: '(cama bak)', y: 0 }, { t: 'Telefonunuz çalıyor.', y: -1, cevap: 'Biliyorum. Açmıyorum.' }] }], lines: [
      [N, 'Metrobüsün içi. Bir adam kucağında dev bir kauçuk ağacıyla. Yaprakları üç kişinin yüzünde. Kimse bir şey demiyor. Ağaç da demiyor.'],
      [N, 'Bir öğrenci ayakta ders çalışıyor. Bir eliyle tutamak, öbüründe fotokopi. “Mitokondri hücrenin enerji santralidir” diye fısıldıyor. Üç kere.'],
      [N, 'Yanındaki adamın çantası ayağına değiyor. Askısındaki gri bant. Bant iki kat sarılmış, kopmuş bir tokanın yerine. Özenli bir tamir.'],
      ['kuzey', 'Askı koptu geçen hafta. Setten bant aldım. Bant her şeyi tutar. Bir askıyı, bir dekoru, bir aileyi.'],
      [N, 'Adamın telefonu yine titriyor. Ekranda bir kelime görüyorsun, istemeden: “Babaanne.” Adam açmıyor. Telefonu ters çeviriyor.'],
      [N, 'Camın dışında Boğaz. Köprünün ışıkları mor, sonra yeşil, sonra mor. Aşağıda bir vapur, ışıkları suda kırık kırık.'],
      [N, 'Köprünün ortasında metrobüs yavaşlıyor. Önde bir şey var. Bir kaza ya da bir yavaşlık. İstanbul’da ikisi aynı şey.']],
      next: 'g1kuzey' },
    a1c: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Sonra birden fren. Sert. Bütün metrobüs öne doğru bir adım atıyor.'],
      [N, 'Önündeki yaşlı bir kadının pazar arabası devriliyor. Mandalina. Yüzlerce mandalina. Metrobüsün zemininde turuncu bir halı.'],
      [N, 'Herkes eğiliyor. Sen de. Adam da. Mandalinalar ayakkabıların arasında, koltukların altında, bir çocuğun kucağında.'],
      [N, 'Yaşlı kadın “Kızım, oğlum, bırakın” diyor. Kimse bırakmıyor. Bir öğrenci üç mandalinayı birden yakalıyor. Bir amca bir tanesini soyup yiyor. Kadın amcaya bakıyor. Amca omuz silkiyor.'],
      [N, 'Altunizade. Kapılar açılıyor. Adam başını kaldırıyor, tabelaya bakıyor. “Benim durak!” Çantayı kapıyor. Bir siyah çanta. İniyor. Kalabalığın içinde kayboluyor.'],
      [N, 'Mandalinaların ortasında sen kalıyorsun. Bir de bir siyah çanta, ayaklarının dibinde. Alıp omzuna atıyorsun.'],
      [N, 'Çanta biraz ağır. Bugün laptopunu eve getirdin, ondan herhalde. Söğütlüçeşme. Son durak. İniyorsun.']],
      next: 'a2' },

    a2: { set: 'sokak', mood: 'yagmur', on: [], lines: [
      [N, 'Söğütlüçeşme. Yağmur başlıyor. İnce, yan yan, İstanbul yağmuru. Şemsiyen çantada. Çantayı açmaya üşeniyorsun.'],
      [N, 'Yeldeğirmeni’ne yürüyorsun. Duvarlarda grafitiler, bir balina, bir kedi, bir de dev bir göz. Göz seni izliyor gibi.'],
      [N, 'Bir bakkalın tentesinden su boşalıyor. Bir kedi tentenin altına sığınmış, seni süzüyor. Bir motokurye yanından geçiyor, kaskında bir lamba, sırtında bir pizza.'],
      [N, 'Telefonun titriyor. Duru’dan bir mesaj: “Metrobüste biri ayağıma bastı, özür diledi, sonra bir daha bastı. Bu şehirde aşk böyle mi başlıyor?”'],
      [N, 'Gülüyorsun. Cevap yazacakken bir şey fark ediyorsun. Çantanın askısı. Sağ askıda gri bir bant. Senin çantanda bant yok.'],
      [N, 'Duruyorsun. Yağmurun altında. Bir apartmanın saçağının altına geçiyorsun. Çantanın fermuarına elini götürüyorsun.']],
      next: 'a2b' },

    a2b: { set: 'kafe', mood: 'gece', on: [], lines: [
      [N, 'Köşedeki büfe. Tostçu, çaycı, gazeteci, hepsi bir arada. Büfeci Hamdi Abi seni görünce çay bardağını dolduruyor, sormadan.'],
      [N, 'Çantayı tezgâhın kenarına koyuyorsun. Fermuar. İlk göz.'],
      [N, 'Laptop yok. Bir rulo gri bant. Bir el feneri. Bir yaka kartı, dizi setlerinin kartı: “Işık · Kuzey A.” Fotoğraf yok, sadece bir barkod.'],
      [N, 'Hamdi Abi çayı uzatıyor. “Ne o, çanta mı karıştı?” diyor. “Geçen ay da biri şemsiye karıştırdı. Adam evlendi sonra. Şemsiyenin sahibiyle.”'],
      [N, 'Büyük gözü açmıyorsun. Burada değil. Çayı bir dikişte içiyorsun, dilin yanıyor. Çantayı göğsüne bastırıp çıkıyorsun.'],
      [N, 'Hamdi Abi arkandan sesleniyor: “Paranı vermedin!” Geri dönüp bir yirmilik bırakıyorsun. Üstünü beklemiyorsun.']],
      next: 'g1sira' },

    a3: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Ev. Kırk beş metrekare. Bir kedi yok, bir bitki var, o da yarı ölü. Kapıyı iki kere kilitliyorsun. Hayatında ilk defa.'],
      [N, 'Çantayı mutfak masasına koyuyorsun. Büyük göz. Fermuar.'],
      [N, 'İçinde bordo kadife bir kese. Ağır. Kesenin ağzı bir kurdeleyle bağlı. Kurdeleyi çözüyorsun.'],
      [N, 'Altın. Çeyrek altınlar, yarımlar, tamlar. Kırmızı kurdeleli bilezikler. Burgu, hasır, Trabzon örgü. Mutfak lambasının altında, masanın üstünde, sarı sarı parlıyorlar.'],
      [N, 'Bir bileziğin iç yüzünde kazınmış bir yazı: “Saadet’e, kırkıncı yılımızda.” Bir çeyreğin üstünde bir diş izi. Biri ısırıp gerçek mi diye bakmış. Gerçek.'],
      [N, 'Kesenin yanında bir defter. Küçük, kareli, kapağında el yazısıyla: “Yeldeğirmeni Hanımlar Altın Günü · 2017’den beri.” İçinde on iki isim, tarihler, gramlar.'],
      [N, 'Bir de bir telefon. Eski, tuşlu, kapaklı. Arkasına bir kâğıt bantlanmış. Titrek bir el yazısı, büyük harflerle: “SAVCI BEY ARARSA AÇ.”'],
      [N, 'Bir an hiçbir şey olmuyor. Kombi tıkırdıyor. Dışarıda yağmur.'],
      [N, 'Defterin arka kapağına bir dikiş ölçüsü yazılmış, aynı el: “Füsun’un elbisesi · bel 82.” Yanına küçük harflerle eklenmiş: “Yalan. 86.”'],
      [N, 'Sonra tuşlu telefon çalmaya başlıyor. Eski bir melodi, bir marş gibi. Ekranında tek bir kelime: “SAVCI BEY.”']],
      ipucu: 'Bir telefon çalıyor ve kimin aradığını yazıyor. Açarsan bir oyuna girersin; açmazsan oyun seni arar.',
      choices: [
        { t: 'Aç. Yaşlı bir sesle konuş: “Buyurun Savcı Bey.”', to: 'a3b', set: 'tel_oyna', guven: { duru: +1 } },
        { t: 'Aç. “Ben bu telefonun sahibi değilim. Çanta karıştı.”', to: 'a3b', set: 'tel_gercek', guven: { sabahat: +1 } },
        { t: 'Açma. Kendi telefonunla 155’i ara.', to: 'a3b', set: 'tel_155', guven: { rustem: +1 } }] },

    a3b: { set: 'ev', mood: 'gece', on: [], tel: { ad: 'SAVCI BEY', tur: 'dm' }, lines: [
      [N, 'Sesini titretiyorsun. Anneannenin sesi. “Buyurun Savcı Bey.” Hattın öbür ucunda kısa bir sessizlik. Sonra çok kibar, çok düzgün bir erkek sesi.', 'tel_oyna'],
      ['cuneyt', 'Sabahat Hanım, iyi akşamlar. Görüşmemiz kayıt altındadır. Torununuz emanetinizi teslim etmedi. Bu soruşturmayı tehlikeye atıyor. Yarın sabah yeni teslimat noktasını bildireceğim. Kimseye söylemeyin. Torununuza da.', 'tel_oyna'],
      [N, 'Hat kapanıyor. “Görüşmemiz kayıt altındadır.” Bu cümleyi bugün yüz kere söyledin. Kulaklığınla, Kargoyol adına.', 'tel_oyna'],
      [N, '“Ben bu telefonun sahibi değilim” diyorsun. Hattın öbür ucunda bir nefes. Sonra çok kibar bir erkek sesi.', 'tel_gercek'],
      ['cuneyt', 'Anlıyorum. O zaman çok dikkatli dinleyin. Elinizdeki emanet bir terör soruşturmasının delilidir. Görüşmemiz kayıt altındadır. Emaneti saklarsanız suç ortağı sayılırsınız. Sizi yeniden arayacağım.', 'tel_gercek'],
      [N, 'Hat kapanıyor. Telefonu masaya bırakıyorsun. Elin hafifçe titriyor. “Görüşmemiz kayıt altındadır.” Bu cümleyi bugün yüz kere sen söyledin.', 'tel_gercek'],
      [N, 'Tuşlu telefon çalmaya devam ediyor. Sen kendi telefonundan 155’i arıyorsun. Bir memur. Anlatıyorsun. Memur dinliyor. Sonra sesi değişiyor.', 'tel_155'],
      [N, 'Memur seni Dolandırıcılık Büro’ya bağlıyor. Yorgun bir erkek sesi: “Başkomiser Rüstem. Telefonu açmayın. Altına dokunmayın. Yarın sabah dokuzda Vatan’a gelin. Çantayla.”', 'tel_155'],
      [N, 'Tuşlu telefon bir süre daha çalıyor. Sonra susuyor. Ekranda bir mesaj beliriyor: “SABAHAT HANIM AÇMAMANIZ SORUŞTURMAYI ZORLAŞTIRIR.”', 'tel_155']],
      next: 'a3c' },

    a3c: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Defteri açıyorsun. Kareli sayfalar. On iki kadın. Her ay biri altın alıyor, kalanlar altın getiriyor. Dokuz yıl.'],
      [N, 'Her ismin yanında küçük bir not. “Füsun · çeyrek · geç getirdi yine.” “Saadet · yarım · torunu doğdu.” “Nermin · bilezik · Allah razı olsun.”'],
      [N, 'Son sayfa. Bu ayın satırı. “Kasım · Füsun alacak. Kasa: Sabahat.” Altında aynı titrek el yazısı, bu sefer kırmızı kalemle: “Savcı Bey dedi ki emanete vermezsem hepsi gider.”'],
      [N, 'Bir defter dolusu kadın. Bir kese altın. Bir yaşlı el. Bir de kibar bir ses.'],
      [N, 'Çantanın yan cebinde bir kâğıt daha. Senin. Sabah çantana koyduğun kargo fişi. Kendi evine gelen bir paketin fişi, adresinle.'],
      [N, 'Bu çanta senin değil. Ama o fiş senin. Yani o adamın elindeki çanta da senin.'],
      [N, 'Kendi çantanın içinde neler vardı? Laptop. Şirket kartı. Anneannenin lokum kutusu. Bir de, ön cepte, adresinin yazılı olduğu bir zarf.']],
      next: 'a3d' },

    a3d: { set: 'ev', mood: 'gece', on: ['duru'], tel: { ad: 'Duru', tur: 'dm' }, lines: [
      [N, 'Duru’ya yazıyorsun. Tek cümle: “Metrobüste çanta karıştı, içinde altın var.”'],
      ['duru', 'Ne kadar altın? Bir bilezik mi, bir kuyumcu mu? Fotoğraf at. Hayır atma. At. Hayır, sakın atma, telefonlar dinleniyor.'],
      [N, 'Kesenin fotoğrafını çekiyorsun. Duru’ya gönderiyorsun. Üç nokta. Uzun süre üç nokta.'],
      ['duru', 'Bu bir altın günü. Annemin de var. Ayda bir toplanırlar, börek yerler, birbirlerinin gelinlerini çekiştirirler, bir kişi altınları alır. Bu, on iki kadının dokuz yılı.'],
      [N, 'Telefonun “SAVCI BEY ARARSA AÇ” yazan arkasının da fotoğrafını atıyorsun. Duru’nun cevabı bir saniyede geliyor. Tek kelime: “Dolandırıcı.”'],
      ['duru', 'Annemin arkadaşını da aradılar geçen yıl. Savcıyım dediler. Hesabınız terör soruşturmasında dediler. Kadın bankadan bütün parasını çekti, kapıya gelen bir çocuğa verdi. Çocuk “Allah razı olsun teyzeciğim” dedi, gitti.'],
      [N, 'Duru bir şey daha yazıyor. Siliyor. Yazıyor. “Kapını kilitle” diyor sonunda. “İki kere. Ben uyumuyorum. Telefon açık.”'],
      [N, 'Kapını zaten iki kere kilitledin. Üçüncü kere kilitlemeye çalışıyorsun. Kilit üçüncüyü bilmiyor.']],
      next: 'a4' },
    a4: { sure: 10, set: 'apartman', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Saat on bir kırk. Zil çalıyor. Bir kere. Uzun.'],
      [N, 'Gözetleme deliği. Merdivenin otomatik ışığı yanık. Sahanlıkta bir adam. Sırılsıklam. Elinde siyah bir sırt çantası. Askıları bantsız.'],
      [N, 'Kapının dibinde bir an duruyorsun. Elin kilitte. Mutfakta, masanın üstünde, on iki kadının dokuz yılı. Kapının öbür yanında bir nefes sesi.'],
      [N, 'Metrobüsteki adam. Yüzü yağmurdan ya da terden ıslak. Bir elinde senin çantan, öbüründe telefonu. Telefonun ekranında bir harita.'],
      ['kuzey', 'Kusura bakmayın. Gece yarısı. Çanta. Sizin çantanız bende. Benimki sizde. Ön cepte bir zarf vardı, adresiniz. Ben açmadım, zarf kendisi açıldı. Yemin ederim.'],
      [N, 'Adam bir adım geri atıyor. Sahanlığın ışığı sönüyor. Karanlıkta elini sallıyor, ışık yeniden yanıyor.'],
      ['kuzey', 'Kuzey. Adım Kuzey. O çantada babaannemin... ya da babaannemin arkadaşlarının... Açtınız mı? Açtınız. Yüzünüzden belli.'],
      [N, 'Mutfak masasında altın. Açık. Kapının arkasında bir yabancı. Bu yabancı o altının sahibi mi, hırsızı mı?']],
      ipucu: 'Gece yarısı bir kapı. Bu yabancıyı nasıl karşıladığın, yarından itibaren yanında kimin duracağını belirleyebilir.',
      choices: [
        { t: 'Kapıyı aç. “Girin. Islanmışsınız.”', to: 'a4b', set: 'kapi_iceri', guven: { kuzey: +2 } },
        { t: 'Kapıyı zincirle arala. Çantaları eşikten değiş.', to: 'a4b', set: 'kapi_esik', varsayilan: true },
        { t: 'Duru’yu görüntülü ara. “Bir tanık lazım.” Sonra kapıyı aç.', to: 'a4b', set: 'kapi_duru', guven: { duru: +2 } }] },

    a4b: { set: 'ev', mood: 'gece', on: ['kuzey', 'duru?kapi_duru'], tepki: [{ satir: 0, secenekler: [{ t: 'Altın günü mü?!', y: 1, ifade: 'saskin', cevap: 'Dokuz yıllık. On iki teyze.' }, { t: '(keseye bak)', y: 0 }, { t: 'Kanıtlayın bakalım.', y: -1, cevap: 'Defterde adı var. Sabahat.' }] }], lines: [
      ['kuzey', 'Babaannem altın gününün kasası. Dokuz yıldır. Üç gündür biri onu arıyor. Savcıyım diyor. Babaannem bu akşam altınları bir kuryeye verecekti. Ben elinden aldım. Karakola götürüyordum.'],
      [N, 'Kuzey içeri giriyor. Kapının önündeki paspasa basıyor, sonra kendi çamurlu ayakkabılarına bakıyor, çıkarıyor. Çorabının birinde bir delik.', 'kapi_iceri'],
      [N, 'Kuzey mutfağa bakıyor. Keseye. Defterine. Tuşlu telefona. Bir sandalyeye çöküyor. “Karakola gidiyordum” diyor bir daha. “Sonra mandalinalar.”', 'kapi_iceri'],
      [N, 'Zincir. Bir karışlık aralık. Kuzey senin çantanı aralıktan sokmaya çalışıyor. Sığmıyor. Laptop takılıyor. Kuzey çantayı yan çeviriyor. Yine olmuyor.', 'kapi_esik'],
      [N, 'Bir süre ikiniz de çantayla uğraşıyorsunuz, zincirin iki yanında. Sonunda Kuzey gülüyor. Sen de. Zinciri çözüyorsun. Eşikte, kapı açık, çantaları değiştiriyorsunuz.', 'kapi_esik'],
      [N, 'Duru ekranda, pijamalı, yüzünde yeşil bir maske. “Tanık hazır” diyor. Kuzey ekrana bakıyor. Duru Kuzey’e bakıyor. “Hmm” diyor Duru. “Tanık olarak söylüyorum, güzel çocuk.”', 'kapi_duru'],
      [N, 'Kuzey kızarıyor. Duru maskesinin altından sırıtıyor. “Kimliğini göster bakalım” diyor ekrandan. Kuzey yaka kartını kameraya tutuyor. “Işık · Kuzey A.” Duru başını sallıyor. “Işıkçı. Dizici. Güvenilir değil ama kötü değil.”', 'kapi_duru'],
      [N, 'Çantalar yerine dönüyor. Senin çantanda laptop, kart, lokum kutusu. Kuzey kutuyu görünce gülümsüyor. “Bir tane aldım” diyor. “Açlıktan. Gülsuyu. Kusura bakmayın.”'],
      [N, 'Tam o anda tuşlu telefon yeniden çalıyor. Kuzey’in elinde. Ekranda: “SAVCI BEY.”']],
      next: 'a4d' },

    a4d: { set: 'ev', mood: 'gece', on: ['kuzey'], tepki: [{ satir: 2, secenekler: [{ t: 'Memur lokumu mu yedi?!', y: 1, ifade: 'kahkaha', cevap: 'İki tane. Ben de bir.' }, { t: '(kutuya bak)', y: 0 }, { t: 'Lokumu öderseniz.', y: -1, cevap: 'Haklısınız. Öderim.' }] }], lines: [
      [N, 'Kuzey anlatıyor. Hızlı, cümleleri birbirine çarparak.'],
      [N, 'Üç gün önce bir telefon. Babaannesine. “Savcı Bey.” Kimliği bir terör soruşturmasında kullanılmış. Altınlar da “şüpheli mal” olabilirmiş. Bir kuryeye verilecek, devlet emanete alacak, soruşturma bitince geri verecek.'],
      ['kuzey', 'Ben karakola götürüyordum. Altunizade. Masadaki memura çantayı açtım. İçinden laptop çıktı. Bir de bir lokum kutusu. Memur kutuyu açtı. Bana baktı. Ben ona baktım. Memur bir lokum aldı.'],
      [N, 'Kuzey bunu anlatırken gülmüyor. Ama gözlerinin kenarı kıpırdıyor. Sen gülmeye başlıyorsun. Sonra o da.'],
      ['kuzey', 'Babaannem bu akşam yedide kapının önünde bekliyordu. Elinde kese. Kurye gelecekti. Ben son anda yetiştim. Keseyi elinden aldım. Bana bir tokat attı. Yetmiş dört yaşında. Hâlâ yanıyor.'],
      [N, 'Kuzey yanağını gösteriyor. Bir şey görünmüyor. Ama eli yanağında duruyor bir süre.'],
      ['kuzey', 'Altın gününe on gün var. Füsun Hanım alacak. Füsun Hanım babaannemin dokuz yıllık rakibi. Altınlar eksik çıkarsa babaannem o apartmanda bir daha merdivenden inmez.'],
      [N, 'Kuzey keseyi kucağına alıyor. Bir bebeği tutar gibi değil. Bir bomba tutar gibi.']],
      next: 'a4e' },

    a4e: { set: 'ev', mood: 'gece', on: ['kuzey', 'sabahat'], tel: { ad: 'Babaanne', tur: 'dm' }, lines: [
      [N, 'Kuzey’in telefonu çalıyor. Ekranda bir fotoğraf: bembeyaz topuzlu, mor hırkalı bir kadın, elinde bir dikiş makinesi. “Babaanne.”'],
      [N, 'Kuzey hoparlöre alıyor. İstemeden. Parmağı kayıyor.'],
      ['sabahat', 'Kuzey! Saat gece yarısı! Neredesin? O altınlar benim değil, on iki kadının! Bir yabancının evinde mi? Kimin evi? Annesi babası kim?'],
      [N, 'Kuzey sana bakıyor. Çaresiz. Telefonu sana doğru uzatıyor. Bir sesin sana uzatılması. Ne diyeceksin?'],
      [N, '“İyi akşamlar Sabahat Hanım” diyorsun. “Çantalar karıştı. Altınlar burada. Hepsi. Defter de.”'],
      ['sabahat', 'Defteri okudun mu? Okudun. Füsun’un geç getirdiğini de okudun. Allah’ım. Okumasaydın keşke. Neyse. Kimin evladısın sen?'],
      [N, 'Sabahat Teyze anneannenin adını soruyor. Söylüyorsun. Bir sessizlik. Sonra: “Tanımıyorum. Ama adı güzel. Evladım, o altınları Kuzey’e ver. Kuzey’e de söyle, polise gitmeyecek.”'],
      ['sabahat', 'Polise gidersen bütün apartman duyar. Bütün apartman duyarsa Füsun duyar. Füsun duyarsa Kadıköy duyar. Ben dokuz yıldır kasayım. Bir kere bile bir çeyrek eksik olmadı.'],
      [N, 'Sabahat Teyze kapatıyor. Kuzey telefonu indiriyor. “Gördün mü?” diyor. “Üç gündür böyle. Bana kızıyor, dolandırıcıya kızmıyor.”']],
      next: 'a4c' },
    a4c: { set: 'ev', mood: 'gece', on: ['kuzey'], son: true, lines: [
      [N, 'Kuzey telefonu açmıyor. Telefon susuyor. Bir saniye sonra bir mesaj düşüyor.'],
      [N, 'Savcı Bey’den bir mesaj: “Sabahat Hanım, torununuz şu an bir yabancının evinde. Bu bizi çok üzer. Yeldeğirmeni, Karakolhane Caddesi, dördüncü kat.”'],
      [N, 'Karakolhane Caddesi, dördüncü kat. Senin adresin.'],
      [N, 'Kuzey pencereye koşuyor. Perdeyi aralıyor. Sen de yanına geçiyorsun.'],
      [N, 'Aşağıda, yağmurun altında, sokağın karşısında beyaz bir araba. Motoru çalışıyor. Farları kapalı.'],
      [N, 'Sonra farlar iki kere yanıp sönüyor. Yavaşça. Selam verir gibi.'],
      [N, 'Kuzey perdeyi bırakıyor. Sana dönüyor. Bir elinde kese, öbüründe tuşlu telefon. “Metrobüse” diyor, “hiç binmeyecektim bugün.”'],
      [N, 'Telefon bir daha titriyor. Tek kelime: “Yarın.”']],
      gelecek: 'Sabah Yeldeğirmeni’nde yetmiş dört yaşında bir kasa, utancından kapıyı açmıyor; Savcı Bey’in telefonu her saat başı çalıyor ve sen o sesteki bir cümleyi çok iyi tanıyorsun.' }
  }
};
