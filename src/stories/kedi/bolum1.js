import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 1: "Açık Pencere"
// Kanon: docs/KEDI_KANON.md
// Mekânlar: sokak (Sarıyer yokuşu), yali (Begüm Hanım'ın yalısı), iskele/gece (yalının iskelesi), yali/yagmur (fırtına), yali/safak, sariyer_sahil/safak.
// KARAKTERLER: begum (görüntülü), nihat, can, sultan (kedi; konuşmaz).
// Bu bölümün bayrakları:
//   kural_harfiyen / kural_esnek        Begüm Hanım'ın kırk maddelik listesi
//   can_selam / can_supheli             gece iskelede Can
//   sabah_ara / sabah_kendin            sabah ilk ne yaptın

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'k1_liste', ad: 'Kırk maddelik liste', alt: 'Bir hafta sonu, bir yalı, bir ünlü kedi. Kırk madde. Hiçbirini atlama.',
      adimlar: [{ id: 'program', ad: 'Sultan Bey’in gününü sırayla öğren' }, { id: 'iskele', ad: 'Gece iskeleyi kolaçan et' }, { id: 'sir', ad: 'Sultan’ın sırlarını yabancıya verme' }], gerek: 2,
      odul: { guven: { begum: +1 }, not: 'Begüm Hanım sana daha çok güveniyor · sezon ipucu: yalıda kimse bot kullanmaz. Ama iskelede taze benzin kokusu var.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g1soguk, boş kedi yatağı), Sultan Bey'in programı (g1sira), Nihat Bey'le
    // mutfak kapısında uzun konuşma (g1nihat), gece iskele (g1ara; sonraki bölümün eksik yağmurluk ipucunu hazırlar).
    g1soguk: { set: 'yali', mood: 'safak', soguk: true, lines: [
      [N, 'Sabah yedi. Kadife bir kedi yatağı. Boş. Üstünde tek bir beyaz tüy.'],
      [N, 'Pencere açık. Perde rüzgârda içeri doğru dalgalanıyor. Aşağıda Boğaz, gri ve sakin, hiçbir şey olmamış gibi.'],
      [N, 'Kapının altında armalı bir kâğıt: “İki milyon. Yetmiş iki saat. Polis yok.”'],
      [N, 'Bu odaya varmak için önce kırk maddelik bir listeyi imzalaman gerekecek.']],
      next: 'a0' },

    g1sira: { set: 'yali', on: ['nihat'], lines: [
      ['nihat', 'Kırk maddenin beşi her gün tekrarlanır. Madde bir: uyanır, uyandırılmaz. Madde yedi: sabah somon, oda sıcaklığında. Madde on dört: on birde yüz kere fırça. Madde yirmi üç: dörtte fotoğraf. Madde on iki: yedide akşam yemeği, izlenmez.']],
      ipucu: 'Nihat Bey maddeleri numarayla değil, saatle sıraladı: sabah, öğle, ikindi, akşam.',
      oyun: { tur: 'sira', soru: 'Sultan Bey’in gününü saat sırasıyla diz.', hata: 3, kartlar: [
        'Uyanır, uyandırılmaz', 'Oda sıcaklığında somon', 'On birde yüz kere fırça', 'Dörtte günün fotoğrafı', 'Yedide yalnız akşam yemeği'],
        sonucMetni: { dogru: 'Nihat Bey başını yirmi derece eğiyor. “Madde kırk bir” diyor. “Bakıcı listeyi ezberler.” Öyle bir madde yok. Şimdi var.', yanlis: 'Nihat Bey listeyi bir daha uzatıyor. Sessizce. Bu sessizlik bir azar.' } },
      choices: [
        { t: 'Sultan Bey’in programını sırayla öğrendin.', to: 'a1d', sonuc: 'dogru', adim: 'k1_liste.program' },
        { t: 'Programı biraz karıştırdın.', to: 'a1d' }] },

    g1nihat: { set: 'yali', mood: 'gece', on: ['nihat'], tepki: [
      { satir: 3, secenekler: [{ t: 'Çok tatlı.', y: 1, ifade: 'gulumse', cevap: 'Tatlı değil. Usul.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Abartı bu.', y: -1, cevap: 'Abartı değil. Madde.' }] },
      { satir: 9, secenekler: [{ t: 'Siz de onu seviyorsunuz.', y: 1, ifade: 'gulumse', cevap: 'Madde otuz dokuz. Duygu belirtilmez.' }, { t: '(sus)', y: 0 }, { t: 'Bir kedi sonuçta.', y: -1, ifade: 'kizgin', cevap: 'Bir kedi değil. Sultan Bey.' }] }], lines: [
      [N, 'Yanında bir gölge beliriyor. Nihat Bey. O da kapının aralığından bakıyor. İkiniz aynı aralıktan, aynı kediyi izliyorsunuz.'],
      ['nihat', 'Madde on iki ihlal ediliyor. İkimiz tarafından. Not alıyorum.'],
      [N, '“Kendinizi de mi yazacaksınız?” diyorsun.'],
      ['nihat', 'Yedi yıldır her akşam yazıyorum. Kimse okumuyor. Begüm Hanım da bu listeyi ben yazdım sanır. Kırk maddenin otuz dokuzunu Sultan Bey yazdı.'],
      [N, '“Kedi madde mi yazdı?” diyorsun.'],
      ['nihat', 'Kâseyi ittiyse bir madde. Pencereye üç kere baktıysa bir madde. Ben sadece kâğıda geçirdim.'],
      [N, 'Sultan somonun son lokmasını bırakıyor. Kâseyi bir pati darbesiyle yarım santim itiyor. Nihat Bey cebinden kalemini çıkarıyor.'],
      ['nihat', 'Kırkıncı madde. “Son lokma bırakılır.” Kimin için bırakıldığını henüz bilmiyorum.'],
      [N, '“Yedi yıl” diyorsun. “Hiç tatil yaptınız mı?”'],
      ['nihat', 'Bir kere. Üç gün. Döndüğümde Sultan Bey bana bir hafta küstü. Ben de ona. Barıştık. Bir daha gitmedim.'],
      [N, 'Sultan başını kaldırıyor, kapının aralığına bakıyor. Mavi göz sana, kehribar göz Nihat Bey’e. Nihat Bey geri çekiliyor.'],
      ['nihat', 'Gördü. Yarın madde on iki için ikimizi de affetmez. Size iyi geceler. Kepenkleri ben kapatırım.']],
      next: 'a2b' },

    g1ara: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Uyumadan önce iskeleye iniyorsun. Rüzgâr dönüyor. Fırtına geliyor diyorlar. Yalının iskelesi karanlık, bir tek kayıkçı kulübesinin lambası yanıyor.']],
      ipucu: 'Bir iskelede ne eksik, ne fazla? Yalıda kimse bot kullanmaz. Bot kullanılacaksa iz kalır.',
      oyun: { tur: 'ara', soru: 'Fırtınadan önce iskeleyi kolaçan et.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'gise', ad: 'Kayıkçı kulübesi', t: 'Kulübede bir benzin bidonu. Yeni dolmuş, kapağı ıslak. Nihat Bey “yalıda kimse bot kullanmaz” demişti.' },
          { yer: 'kova', ad: 'Beyaz kova', t: 'Kovada katlanmış sarı bir yağmurluk. Çok büyük. Kimin? Yarın sabah bir daha bakmayı aklına yazıyorsun.' },
          { yer: 'tabure', ad: 'Tabure', t: 'Taburenin altında açılmış bir mama kutusu. Sultan’ın markası. Mutfaktaki kilitli dolaptan. Kim getirdi?' },
          { yer: 'fener', ad: 'Fener direği', bos: true, t: 'Fenerin dibinde bir martı uyuyor. Uyurken bile bir gözü açık. Martılar her şeyi görür, kimseye söylemez.' },
          { yer: 'paspas', ad: 'İskele tahtaları', bos: true, t: 'Tahtalar ıslak, kaygan. Az kalsın düşüyorsun. Madde yirmi dokuz: bakıcı iskelede koşmaz. Şimdi anlıyorsun.' }],
        sonucMetni: { tamam: 'Bir benzin bidonu, bir yağmurluk, bir mama kutusu. Bu iskele bu gece bir yolculuk bekliyor.', eksik: 'İlk damla düşüyor. Sonra ikincisi. Yalıya koşuyorsun. Madde yirmi dokuzu çiğneyerek.' } },
      choices: [
        { t: 'Gece iskeleyi kolaçan ettin.', to: 'a3', sonuc: 'tamam', adim: 'k1_liste.iskele' },
        { t: 'İskeleye yarım baktın.', to: 'a3' }] },

    a0: { set: 'sokak', bolum: 'Bölüm 1 · Açık Pencere', on: [], lines: [
      [N, 'Cuma. Öğleden sonra. Sarıyer’in yokuşu. Bir bisiklet, bir sırt çantası, bir telefon.'],
      [N, 'Telefonda bir uygulama: “Pati Bakıcı.” Puanın 4,9. Otuz iki köpek, on dokuz kedi, bir kaplumbağa. Kaplumbağa bir yıldız verdi. Kaçmıştı. Bulundu ama kızgındı.'],
      [N, 'Yeni iş. Hafta sonu. Ücret: normalin on katı. Müşteri: “B.H.” Not: “Gizlilik sözleşmesi imzalanacaktır.”'],
      [N, 'Yokuşun sonunda bir kapı. Demir, yeşil, yüksek. Arkasında bir yalı. Beyaz, ahşap, üç katlı. Boğaz’a bakan yüz pencere.'],
      [N, 'Zile basıyorsun. Kapı açılıyor. Kendiliğinden. Bir hoparlörden bir ses: “Ayakkabılarınızı çıkarınız. Sultan Bey toz sevmez.”']],
      next: 'a0b' },

    a0b: { set: 'sokak', on: [], lines: [
      [N, 'Kapının önünde bir kurye. Motoru yokuşun ortasında kalmış. Sırtında koli, elinde koli, motorun sepetinde koli. Hepsinin üstünde aynı etiket: “Sultan Mahmut Bey’e. Kırılacak. Soğuk zincir.”'],
      [N, 'Kurye seni görüyor. Bakıcı olduğunu anlıyor. Sırt çantandan, yüzündeki merak ifadesinden. Kolilerden birini kucağına bırakıyor. Tartışma yok.'],
      [N, 'Kurye “Japon ton balığı” diyor. “Ayda kırk kilo. Ben Sarıyer’in her kapısına bir şey taşıdım. Bu kapıya en çok. Kedi benim en iyi müşterim.”'],
      [N, 'Koli soğuk. Üstünde Japonca bir yazı ve küçük bir kedi çizimi. Çizimdeki kedi gülümsüyor. Seni bekleyen kedi gülümseyecek mi, bilmiyorsun.'],
      [N, 'Kurye motoruna dönüyor. “Bir şey söyleyeyim mi?” diyor. “Bu evde bakıcı bir hafta durmaz. Sonuncusu iki gün durdu. Kedi ayakkabısına tırmalamış. Kendi ayakkabısına değil. Bakıcının.”']],
      next: 'a1' },

    a1: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Giriş. Mermer. Avize. Duvarda yağlı boya bir portre. Bir kedi. Beyaz, uzun tüylü, bir gözü mavi, bir gözü kehribar. Taç takmış. Gerçek taç değil. Herhalde.'],
      [N, 'Portrenin altında bir adam. Yetmişlerinde. Siyah takım, beyaz eldiven, dimdik. Uşak Nihat Bey. Bir gümüş tepside bir kâğıt.'],
      ['nihat', 'Hoş geldiniz. Sultan Mahmut Bey’in hafta sonu bakıcısı. Begüm Hanım Paris’te. Ben de buradayım. Ama ben kedilere bakmam. Kediler bana bakar.'],
      [N, 'Kâğıt bir liste. Kırk madde. “Madde 1: Sultan Bey sabah 07.00’de uyanır, uyandırılmaz. Madde 2: Mama Japon, ton balıklı, oda sıcaklığında. Madde 7: Sultan Bey’e ‘pisi’ denmez.”'],
      [N, '“Madde 23: Sultan Bey’in Instagram hesabı (1,2 milyon takipçi) için günde üç fotoğraf. Işık doğal olacak.” “Madde 40: Sultan Bey yalıdan çıkmaz. Hiçbir koşulda.”'],
      [N, 'Merdivenden bir şey iniyor. Yavaş. Kraliyet adımlarıyla. Beyaz. Bir gözü mavi, bir gözü kehribar. Sultan Mahmut. Sana bakıyor. Seni değerlendiriyor. Başını çeviriyor. Değerlendirme bitti. Geçemedin.']],
      ipucu: 'Kırk madde bir kediyi korumak için mi yazılmış, bir kadını sakinleştirmek için mi? Listeye nasıl yaklaştığın, bu evdeki herkesin sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Listeyi katla, cebine koy. “Harfiyen uygulanacak.”', to: 'a1b', set: 'kural_harfiyen', guven: { begum: +1 } },
        { t: 'Sultan’ın önüne çömel. “Biz anlaşırız. Kırk madde olmadan.”', to: 'a1b', set: 'kural_esnek', guven: { takip: +1 } }] },

    a1b: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Nihat Bey başını hafifçe eğiyor. Yirmi derece. Bir onay. “Begüm Hanım sizi sevecek” diyor. “Listeyi okuyan ilk bakıcı.”', 'kural_harfiyen'],
      [N, 'Sultan bir an duruyor. Sana bakıyor. Sonra kuyruğunu dik tutup yanından geçiyor. Kuyruğu yüzüne değiyor. Bir hakaret mi, bir kabul mü, belli değil. Nihat Bey öksürüyor. Gülmemek için.', 'kural_esnek'],
      [N, 'Tablet. Görüntülü arama. Paris. Bir otel odası. Bir kadın. Ellilerinde, sarı saçları topuz, kocaman gözlük. Begüm Hanım.'],
      ['begum', 'Bakıcı! Sultan’ı göster. Hayır, öyle değil. Sol profilinden. Sol profili daha iyi. Mamasını yedi mi? Japon olanı? Ton balıklı?'],
      [N, 'Sultan’ı tablete tutuyorsun. Sultan tablete bakıyor. Begüm Hanım’ı görüyor. Ekrana bir pati vuruyor. Arama kapanıyor.'],
      [N, 'Tablet tekrar çalıyor. Begüm Hanım: “Görüyor musun? Beni özlemiş.”']],
      next: 'a1c' },

    a1c: { set: 'yali', on: ['nihat'], tepki: [{ satir: 3, secenekler: [{ t: 'Kedi asansörü mü?!', y: 1, ifade: 'saskin', cevap: 'Elbette. Sultan Bey merdiven sevmez.' }, { t: '(avizeye bak)', y: 0 }, { t: 'Bu delilik.', y: -1, cevap: 'Bu zenginlik efendim.' }] }], lines: [
      [N, 'Nihat Bey yalıyı gezdiriyor. Kırk oda. Üç kat. Bir kütüphane, bir balo salonu, bir mutfak ki senin Kadıköy’deki dairenden büyük.'],
      [N, 'İkinci kat. Bir kapı. Üstünde pirinç bir levha: “Sultan Mahmut.” İçeride bir avize. Kadife bir yatak. Bir tırmanma kulesi, ceviz. Pencerede Boğaz.'],
      [N, 'Duvarda küçük, camlı bir kutu. Bir düğme. Nihat Bey basıyor. Kutu iniyor. Bir asansör. Kedi boyutunda.'],
      ['nihat', 'Kedi asansörü. Mutfaktan Sultan Bey’in odasına. Begüm Hanım İtalya’dan getirtti.'],
      [N, 'Asansör mutfağa iniyor. Boş. Gıcırdıyor. Yukarıdan Sultan bakıyor. Asansöre hiç binmemiş. Merdiveni kullanıyor. Her seferinde.'],
      [N, 'Nihat Bey asansörün düğmesine bir kere daha basıyor. Alışkanlıkla. “Bir gün binecek” diyor. Yedi yıldır diyor.']],
      next: 'g1sira' },

    a1d: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Öğleden sonra dört. Madde 23. Günün ilk fotoğrafı. Işık doğal olacak. Salonun büyük penceresi. Boğaz arkada. Sultan koltukta.'],
      [N, 'Telefonu kaldırıyorsun. Sultan başını çeviriyor. Diğer tarafa geçiyorsun. Sultan başını çeviriyor. Kırk iki fotoğraf. Kırk iki ense.'],
      [N, 'Nihat Bey sessizce yanına geliyor. Elinde gümüş bir tepsi. Tepsiyi pencereye doğru tutuyor. Güneş tepsiden yansıyor. Sultan’ın yüzü aydınlanıyor. Bir reflektör. Kırk yıllık uşaklık.'],
      ['nihat', 'Begüm Hanım’ın fotoğrafçısı da böyle yapardı. Ben izledim. Yedi yıl. Tepsiyi on beş derece eğin.'],
      [N, 'Sultan ışığa dönüyor. Gözlerini kısıyor. Sonra tam objektife bakıyor. Bir saniye. Mükemmel. Sonra dilini çıkarıyor. Ucunu. Pembe. Deklanşör ikisini de yakalıyor.']],
      ipucu: 'Bir milyon iki yüz bin kişi bekliyor. Kusursuz Sultan mı, dili dışarıda Sultan mı? Biri Begüm Hanım’ı, biri takipçileri mutlu eder.',
      choices: [
        { t: 'Kusursuz olanı paylaş. Soylu, ışıklı, dimdik.', to: 'a1e', set: 'foto_resmi', guven: { begum: +1 } },
        { t: 'Dili dışarıda olanı paylaş. “Pazartesi sendromu.”', to: 'a1e', set: 'foto_komik', guven: { takip: +1 } }] },

    a1e: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Paylaşım. Beş dakikada yirmi bin beğeni. Yorumlar: “Asalet.” “Sultan’ım.” “Bu ışık nedir?” Bir mama markası yorum yapıyor: “Bir efsane.”', 'foto_resmi'],
      [N, 'Tablet çalıyor. Paris. Begüm Hanım. Gözlüğü burnunun ucunda. “Bu ışık!” diyor. “Bu ışığı kim yaptı? Bakıcı, sen bir sanatçısın!” Nihat Bey tepsiyi arkasına saklıyor.', 'foto_resmi'],
      [N, 'Paylaşım. Beş dakikada yüz bin beğeni. Yorumlar: “AHAHAHA.” “Ben pazartesi.” “Sultan da insanmış.” Bir haber sitesi alıyor: “Ünlü kedi dil çıkardı.”', 'foto_komik'],
      [N, 'Tablet çalıyor. Paris. Begüm Hanım. Kaşları çatık. “Bu ne?” diyor. “Sultan dil çıkarmaz!” Sonra telefonuna bakıyor. Beğeni sayısına. Kaşları yavaşça iniyor. “Bir kere” diyor. “Bir kere olur.”', 'foto_komik'],
      [N, 'Sultan koltuktan iniyor. Telefona bakmıyor. Bir şöhretin yorgunluğuyla merdivene yürüyor. Nihat Bey tepsiyi siliyor. Mendiliyle. Yansıyan güneş duvarda bir an titriyor.']],
      next: 'a2' },

    a2: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Akşam. Madde 12: “Akşam yemeği 19.00. Sultan Bey yalnız yer. İzlenmez.” İzlemiyorsun. Kapının aralığından izliyorsun.'],
      [N, 'Sultan mamasına bakıyor. Kokluyor. Yemiyor. Bir dakika. İki. Sonra kâseyi bir patiyle masadan aşağı itiyor.'],
      [N, 'Nihat Bey mutfakta. Hiç şaşırmadan yerden kâseyi alıyor. Yeni bir kâse koyuyor. Aynı mama. Sultan bu sefer yiyor.'],
      ['nihat', 'Her akşam. Önce bir kâse yere. Sonra yer. Bir protokol. Begüm Hanım bilmez. Bilse üzülür.'],
      [N, 'Nihat Bey kâseyi yıkarken bir şey anlatıyor. Bakmadan. Sultan’ı bir sokakta bulmuş. Yedi yıl önce. Rumelifeneri’nde, bir balıkçı teknesinin altında. Islak, aç, bir gözü enfeksiyonlu. Begüm Hanım’a getirmiş.'],
      ['nihat', 'Begüm Hanım “sokak kedisi mi?” dedi. Sonra veteriner “saf Van” dedi. Ondan sonra Sultan oldu. Ondan önce adı yoktu. Ben “Balıkçı” derdim.'],
      [N, 'Sultan mutfağın kapısında. Nihat Bey’e bakıyor. Nihat Bey ona bakıyor. Bir şey geçiyor aralarında. Sonra Sultan merdivene yürüyor.']],
      next: 'g1nihat' },

    a2b: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Mutfak. Nihat Bey bir dolabı açıyor. Anahtarla. İçinde mama kutuları. Japon, ton balıklı, sıra sıra. Bir de en altta bir kavanoz. Etiketsiz.'],
      [N, 'Nihat Bey kavanozu açıyor. Kurutulmuş hamsi. Rumelifeneri’nden. Bir balıkçıdan alıyor her hafta. “Madde kırk birde yok bu” diyor. “Liste kırk madde.”'],
      [N, 'Bir hamsi çıkarıyor. Tezgâha koyuyor. Bir dakika geçmeden Sultan mutfakta. Merdivenden indiği duyulmadı bile. Hamsiyi alıyor. Yiyor. Japon mamasını yediği gibi değil. İştahla.'],
      ['nihat', 'Begüm Hanım bilmez. Bilse “sokak yemeği” der. Ama Sultan sokakta doğdu. İnsan nereden geldiğini unutmamalı. Kedi de.'],
      [N, 'Nihat Bey kavanozu yerine koyuyor. Dolabı kilitliyor. Anahtarı yeleğinin cebine koyuyor. Cebin üstünü bir kere sıvazlıyor. Orada olduğundan emin olmak için.']],
      next: 'a2c' },

    a2c: { set: 'yali', mood: 'gece', on: ['begum'], tepki: [{ satir: 3, secenekler: [{ t: 'Elbise efsane!', y: 1, ifade: 'gulumse', cevap: 'Değil mi? Tüyleri bile var.' }, { t: '(tableti Sultan’a çevir)', y: 0 }, { t: 'Kedi elbise mi giyer?', y: -1, ifade: 'kizgin', cevap: 'Elbiseyi ben giyiyorum!' }] }], lines: [
      [N, 'Saat on. Tablet çalıyor. Paris. Begüm Hanım bir prova odasında. Arkasında askılar, iğneler, bir terzi. Begüm Hanım beyaz bir elbise giymiş. Tüylü.'],
      [N, 'Elbisenin bir kolu mavi, bir kolu kehribar sarısı. Begüm Hanım dönüyor. Etek dönüyor. Terzi bir iğneyi ağzından düşürüyor.'],
      [N, 'Begüm Hanım “Sultan koleksiyonu” diyor. “Yarın defilede. Bütün Paris Sultan’ı giyecek. O nerede? Göster.”'],
      ['begum', 'Göster onu bana. Ama mutlu mu? Yemeğini yedi mi? Yere itti mi önce? İtmediyse hasta demektir.'],
      [N, 'Tableti Sultan’a çeviriyorsun. Sultan tabletteki elbiseye bakıyor. Uzun uzun. Sonra arkasını dönüp yalanmaya başlıyor. Begüm Hanım gülüyor. “Beğendi” diyor.'],
      ['begum', 'Bir şey soracağım. Can aradı mı? Yeğenim. Aramaz. Para lazım olunca arar. Aramadıysa iyi. Aradıysa bana söyle.'],
      [N, 'Arama kapanıyor. Ekranda son kare: Begüm Hanım, tüylü elbisesiyle, bir otel aynasının önünde yalnız.']],
      next: 'g1ara' },

    a3: { set: 'iskele', mood: 'gece', on: ['can'], lines: [
      [N, 'Gece on bir. Yalının iskelesi. Boğaz kara. Karşıda Anadolu Kavağı’nın ışıkları. Bir sigara içmeye çıkmışsın. İçmiyorsun. Madde 31: “Yalıda sigara içilmez. Sultan Bey öksürür.”'],
      [N, 'İskelede bir bot. Küçük, beyaz, hızlı. Motoru durmuş. İçinden biri iniyor. Otuzlarında, sarı saçlı, beyaz keten gömlek. Kolunda pahalı bir saat. Gülümsüyor.'],
      ['can', 'Ooo, yeni bakıcı! Ben Can. Begüm teyzemin yeğeni. Tek varisi. Şaka şaka. Kedi var ya, kedi varisi.'],
      [N, 'Can yanına geliyor. Bir sigara uzatıyor. Kendisi yakıyor. Madde 31’i bilmiyor ya da umursamıyor.'],
      ['can', 'O kedi bir hazine biliyor musun? Instagram’dan ayda yüz bin kazanıyor. Mama reklamı. Benim aylığım yok. Kedinin var.'],
      [N, 'Can saatine bakıyor. Bir kere. İki kere. Telefonuna bakıyor. Bir mesaj. Yüzü değişiyor bir an. Sonra gülümsüyor yine.'],
      ['can', 'Ben sadece eşyalarımı almaya geldim. Yarın İzmir’e gidiyorum. Bir iş. Teyzeme söyleme, geldiğimi. Şaşırtacağım.']],
      ipucu: 'Gece yarısı bir yeğen, bir bot, bir saat. Ona nasıl davrandığın, ileride onun sana ne kadar yaklaşacağını belirler.',
      choices: [
        { t: '“Söylemem. İyi yolculuklar.” Sigarayı geri ver.', to: 'a3b', set: 'can_selam' },
        { t: 'Saatine bak. “Bu saatte bot kullanmak tehlikeli değil mi?”', to: 'a3b', set: 'can_supheli', guven: { takip: +1 } }] },

    a3b: { set: 'iskele', mood: 'gece', on: ['can'], lines: [
      [N, 'Can sigarayı Boğaz’a fırlatıyor. “Sen iyi birisin” diyor. Omzuna vuruyor. Yalıya giriyor. Arka kapıdan. Anahtarı var.', 'can_selam'],
      [N, 'Can bir an duruyor. Gülümsemesi yerinde ama gözleri değil. “Tehlike benim göbek adım” diyor. “Can Tehlike.” Gülüyor. Kendi şakasına. Yalıya giriyor. Arka kapıdan. Anahtarı var.', 'can_supheli'],
      [N, 'Bot iskelede sallanıyor. Arkasında bir branda. Rüzgâr brandanın ucunu kaldırıyor. Altında bir köşe. Plastik, delikli. Bir kafes gibi. Bir taşıma çantası gibi. Branda tekrar iniyor.'],
      [N, 'Rüzgâr çıkıyor. Birden. Boğaz’ın üstünde bir şimşek. Uzakta, Karadeniz tarafında. Sonra bir tane daha. Yakın.'],
      [N, 'İlk damla. İkinci. Sonra sağanak.']],
      next: 'a3f' },

    a3f: { set: 'yali', mood: 'gece', on: ['can'], lines: [
      [N, 'Mutfak. Gece yarısına çeyrek var. Buzdolabının kapağı açık. Işığın içinde Can. Bir kutu Japon ton balığı açmış. Krakerle yiyor.'],
      ['can', 'Kedinin maması. En iyi ton balığı bu şehirde. Ben de ondan yiyorum. Yeğen hakkı.'],
      [N, 'Can bir kraker daha batırıyor. Ağzı dolu konuşuyor. Bakıcılığın kaça olduğunu soruyor. Söylüyorsun. Islık çalıyor. “Bana ayda o kadar vermiyor teyzem” diyor.'],
      [N, 'Sonra sesi değişiyor. Gelişigüzel. Fazla gelişigüzel. “Bu kedi gece nerede yatıyor? Kapısı kilitli mi? Fırtınada ne yapıyor? Teyzem hep merak eder, ben hiç bilmem.”'],
      [N, 'Can saatine bakıyor. Gülümsüyor. Bir kraker daha. Cevap bekliyor.']],
      ipucu: 'Bir yeğen gece yarısı kedi mamasını yiyor ve sorular soruyor. Ne söylersen, gece boyunca biri bunu biliyor olacak.',
      choices: [
        { t: 'Anlat. “Fırtınada dolaba girer. Kapıyı aralık bırakıyoruz.”', to: 'a3g', set: 'can_bilgi', guven: { begum: -1 } },
        { t: '“Madde 40. Gizlilik sözleşmesi. Söyleyemem.”', to: 'a3g', set: 'can_yalan', adim: 'k1_liste.sir', guven: { begum: +1, takip: +1 } }] },

    a3g: { set: 'yali', mood: 'gece', on: ['can'], lines: [
      [N, 'Can başını sallıyor. Dikkatle dinliyor. Hiç dikkatli dinlemeyecek biri gibi görünüp dikkatle dinliyor. “Dolap” diyor. “Tatlı.”', 'can_bilgi'],
      [N, 'Can bir an sana bakıyor. Sonra gülüyor. “Madde kırk!” diyor. “Teyzemin kırk maddesi. Ben on dokuz yaşında altmış madde aldım. Kaçtım.” Krakeri bırakıyor.', 'can_yalan'],
      [N, 'Can kutuyu çöpe atıyor. Yarısı dolu. Buzdolabını kapatıyor. Işık sönüyor. Karanlıkta bir telefon ekranı aydınlanıyor. Can’ın yüzü mavi.'],
      ['can', 'İyi geceler bakıcı. Kediye benden selam söyle. O beni sevmez. Kimse sevmez. Kedi bunu bilir.'],
      [N, 'Can merdivenlere yürüyor. Sultan merdivenin başında. Can’ı görünce sırtını kabartıyor. Tıslıyor. Can geçerken bir adım geri çekilmiyor. Sultan çekiliyor.']],
      next: 'a3c' },

    a3c: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Fırtına geliyor. Nihat Bey bütün kepenkleri tek tek kapatıyor. Kırk oda. Yüz pencere. Sen yardım ediyorsun. Kırk dakika.'],
      [N, 'Bir pencere sıkışıyor. Sultan’ın odasınınki. Nihat Bey uğraşıyor. Menteşe paslı. Kapanmıyor. Nihat Bey bir havlu sıkıştırıyor. “Sabaha dayanır” diyor.'],
      [N, 'Elektrik bir gidip geliyor. Nihat Bey bir çekmeceden mumlar çıkarıyor. Gümüş şamdanlar. Her odaya bir mum. Yalı bir kilise gibi.'],
      [N, 'Sultan mumlara bakıyor. Bir mumun alevine pati uzatıyor. Nihat Bey mumu yükseğe kaldırıyor. Sultan vazgeçiyor.'],
      [N, 'Can’ın odasının kapısı kapalı. İçeriden bir telefon sesi. Fısıltı. “Yarın... bot... fırtına iyi...” Kapının önünden geçerken duyuyorsun. Ya da rüzgâr.']],
      next: 'a3d' },

    a3d: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı. Kütüphanenin önünden geçiyorsun. Mum ışığı. Kapı aralık. İçeride bir ışık daha. Yeşil, küçük. Bir yazıcının ışığı. Açık.'],
      [N, 'Yazıcının yanında bir kâğıt destesi. Kalın, krem rengi. En üstteki kâğıdın köşesinde altın bir kabartma. Bir taç, bir kedi silueti. Begüm Hanım’ın armalı kâğıdı.'],
      [N, 'Yazıcı sıcak. Elini üstüne koyuyorsun. Az önce çalışmış. Fırtına gecesi, kim ne basar bir kedi yalısında?'],
      [N, 'Koridordan bir ayak sesi. Yavaş. Terlik sesi. Kütüphanenin kapısından uzaklaşıyorsun. Yazıcının ışığı arkanda yanıp sönüyor. Bekleme modunda.'],
      [N, 'Yatak odası. Dolabın kapısı aralık. İki göz. Mavi ve kehribar. Sana bakıyor. Sonra bir şey oluyor. Sultan dolaptan çıkıyor. Yatağına, senin yatağına geliyor. Ayaklarının dibine kıvrılıyor.'],
      [N, 'Bir dakika. İki. Sultan mırlıyor. Fırtınanın sesinin altında, çok alçak. Sonra kalkıyor. Dolabına dönüyor. Bir ziyaret. Bir kabul. Belki bir veda.']],
      next: 'a4' },

    a4: { set: 'yali', mood: 'yagmur', on: ['nihat'], lines: [
      [N, 'Fırtına. Yalının yüz penceresi titriyor. Elektrik bir gidiyor, geliyor. Avize sallanıyor.'],
      [N, 'Madde 18: “Fırtınada Sultan Bey yatak odasındaki dolaba saklanır. Dolabın kapısı aralık bırakılır.” Dolabı açık bırakıyorsun. Sultan içeride. İki göz parlıyor karanlıkta. Mavi ve kehribar.'],
      [N, 'Gece birde bir ses. Aşağıdan. Bir kapı. Rüzgâr mı? İniyorsun. Mutfak boş. Arka kapı kapalı. Can’ın odası kapalı, ışığı yanık.'],
      [N, 'Gece ikide bir ses daha. Bir motor. İskeleden. Pencereye koşuyorsun. Yağmurun içinden hiçbir şey görünmüyor. Sadece bir ışık. Uzaklaşan.'],
      [N, 'Gece üçte Nihat Bey koridorda. Sabahlıkla. Elinde bir fener. Seni görünce duruyor.'],
      ['nihat', 'Uyuyamadınız mı? Ben de. Fırtınalarda hep uyanırım. Kırk yıl. Pencereleri kontrol ederim. Hepsi kapalı.'],
      [N, 'Nihat Bey yatak odasının kapısına bakıyor. Aralık. Bir şey diyecek. Demiyor. Fenerini söndürüyor. Gidiyor.']],
      next: 'a5' },

    a5: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Sabah yedi. Madde 1: Sultan Bey uyanır, uyandırılmaz. Yatak odasına giriyorsun. Sessizce.'],
      [N, 'Dolap açık. Boş.'],
      [N, 'Yatak boş. Halının altı boş. Perdenin arkası boş.'],
      [N, 'Ve pencere. Boğaz’a bakan pencere. Açık. Ardına kadar. Perde dışarı uçuşuyor. Pervazda bir tüy. Uzun, beyaz.'],
      [N, 'Koridora koşuyorsun. Merdiven. Salon. Mutfak. Kütüphane. Bodrum. “Sultan!” Madde 7. Pisi denmez. “Sultan Bey!”'],
      [N, 'Giriş kapısında Nihat Bey. Elinde gümüş tepsi. Tepside bir zarf. Beyaz. Üstünde bir şey yazmıyor.'],
      ['nihat', 'Kapının altındaydı. Sabah altıda. Açmadım. Bana yazılmamış.'],
      [N, 'Zarfı açıyorsun. İçinde bir kâğıt. Bilgisayarda yazılmış. Kısa.'],
      [N, '“SULTAN BİZDE. İKİ MİLYON. YETMİŞ İKİ SAAT. POLİS YOK. BEKLEYİN.”']],
      ipucu: 'Yetmiş iki saat başladı. İlk adımın, bu üç günün kimin elinde geçeceğini belirler.',
      choices: [
        { t: 'Begüm Hanım’ı ara. Paris. Şimdi.', to: 'a5c', set: 'sabah_ara', guven: { begum: +1 } },
        { t: 'Önce sahile koş. Belki pencereden atladı. Belki yakındadır.', to: 'a5c', set: 'sabah_kendin', guven: { takip: +1 } }] },

    a5c: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Elinde zarf. Nihat Bey zarfı senden alıyor. Eldivenli elle. Tepsiye geri koyuyor. Bir delil gibi. Ya da bir mektup gibi.'],
      ['nihat', 'Polis yok yazıyor. Begüm Hanım polis sevmez. On yıl önce bir kolye çalındı. Polis geldi. Gazeteler geldi. Kolye gelmedi.'],
      [N, 'Nihat Bey pencereye bakıyor. Açık pencereye. Pervazdaki tüye. Eğilip tüyü almıyor. Bakıyor sadece. Bir süre fazla.'],
      [N, 'Merdivenin dibinde bir şey parlıyor. Küçük, metal. Bir tasma tokası. Sultan’ın kırmızı kadife tasmasının tokası. Kopmuş. Tasma yok.'],
      [N, 'Tokayı alıyorsun. Kenarı keskin. Biri tasmayı çekmiş. Kuvvetle. Ya da bir kedi kendini kurtarmış. Kuvvetle.']],
      next: 'a5b' },

    a5b: { set: 'sariyer_sahil', on: ['nihat', 'begum'], son: true, lines: [
      [N, 'Tablet. Paris. Saat altı. Begüm Hanım uyuyor. Üçüncü çalışta açıyor. Uyku maskesi alnında. “Ne oldu? Sultan mı?” Söylüyorsun. Bir saniye sessizlik. Sonra bir çığlık. Paris’teki otelin bütün koridoru duyuyor.', 'sabah_ara'],
      ['begum', 'Polis yok mu? Polis yok! Hiçbir şekilde! Sultan’a bir şey olursa... İlk uçakla geliyorum! Hayır, gelemem, defile var! Geliyorum! Gelmiyorum! Nihat! Nihat nerede?', 'sabah_ara'],
      [N, 'Sahil. Sarıyer. Balıkçılar ağlarını topluyor. Fırtınadan sonra deniz sakin, gri. Bir köpek, bir martı, bir simitçi. Kedi yok. Beyaz bir kedi yok.', 'sabah_kendin'],
      [N, 'Bir balıkçıya soruyorsun. Beyaz bir kedi, bir gözü mavi, bir gözü kehribar. Balıkçı gülüyor. “Sultan mı?” diyor. “Herkes bilir onu. Instagram’da. Görmedim. Ama gece bir bot vardı. Fırtınada. Deli işi.”', 'sabah_kendin'],
      [N, 'Yalıya dönüyorsun. Can’ın odası. Kapı açık. Oda boş. Yatak yapılmamış. Bir bavul yok. Can gitmiş. İzmir’e. Ya da başka bir yere.'],
      [N, 'Nihat Bey salonda. Sultan’ın portresinin önünde. Eldivenlerini çıkarmış. Elleri titriyor. Yetmiş yaşında bir uşak, bir kedi portresinin önünde.'],
      ['nihat', 'Yedi yıl. Bir gece bile bu yalıdan çıkmadı. Bir gece bile.'],
      [N, 'Telefonun titriyor. Bir bildirim. Sultan’ın Instagram hesabı. Bir paylaşım. Bir dakika önce. Siyah bir fotoğraf. Altında tek kelime: “Özledim? 🐾”'],
      [N, 'Gece mutfakta Can’a söylediğin her şey aklına geliyor. Dolap. Aralık kapı. Fırtına. Tek tek. Midende bir şey düğümleniyor.', 'can_bilgi'],
      [N, 'Hesabın şifresi sende. Madde 23. Sen paylaşmadın.']],
      gelecek: 'Polis yok: bir hapşıran komiser yardımcısı, Paris’ten gelen bir kriz, kendi kâğıdına basılmış bir fidye notu ve Sarıyer’in bütün sokak kedilerini tanıyan bir teyze.' }
  }
};
