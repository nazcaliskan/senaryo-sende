import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 7: "Güzellik Yarışması"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Perşembe: şafakta boş sandal ve kayıp uşak, "Dönmezsem açınız" zarfı, kahvaltı defteri, kızıl peruk, Harbiye'de kedi şovu,
// Madam Pati, kuliste alıcının ceketi, terasta Can ve Dubai'den gelen adam.
// Mekânlar: yali (safak, gündüz), iskele/safak, sokak, gazino, gazino_ust, gazino_bahce/gece.
// Büyük kararlar: k7_zarf_ac / k7_zarf_ver (g0b), k7_can_yuzles / k7_can_saklan (g3).
// Sonraki bölümlerin okuduğu küçük bayraklar: alici_iz / alici_foto, bilgi_karantina, fal_dinle, kilik_lara.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Gulf Pets’in ilanını Lara’yla herkese gösterdin. Manşet: “Sultan satılık mı?”', 'k6_gulf_ifsa'],
    ['Gulf Pets’in ilanını sakladın. ANF-04: Anadolu Feneri, dördüncü kafes.', 'k6_gulf_sessiz'],
    ['Fidye parası hazırlanıyor. Çantayı sen taşıyacaksın.', 'k6_para_hazir'],
    ['Fidye ödenmeyecek. Tolga’nın planı: takip.', 'k6_para_yok'],
    ['Geceyi barınakta, Ali’nin yanında geçirdin.', 'gece_ali'],
    ['Geceyi kapının önünde, Tolga’nın arabasında geçirdin.', 'gece_tolga'],
    ['Geceyi Begüm Hanım’la, Sultan’ın bebeklik fotoğraflarına bakarak geçirdin.', 'gece_begum']],
  gorevler: [
    { id: 'k7_sov', ad: 'Güzellik yarışması', alt: 'Can bugün kedi şovunda bir alıcıyla buluşacak. Tanınmadan yaklaş.',
      adimlar: [{ id: 'kilik', ad: 'Salona gir' }, { id: 'ceket', ad: 'Alıcının izini bul' }, { id: 'teras', ad: 'Terasta konuşulanı duy' }], gerek: 2,
      odul: { guven: { takip: +1 }, not: 'Lara gurur duyuyor · ipucu: sabah altı on, bir kargo terminali.' } }],
  nodes: {
    g7soguk: { set: 'gazino', soguk: true, lines: [
      [N, 'Harbiye’de bir otelin balo salonu. Kristal avizelerin altında üç yüz kedi, üç yüz sahip ve bir jüri masası var.'],
      [N, 'Kalabalığın ortasında kızıl, kıvırcık bir peruk takmış biri saklanmaya çalışıyor. Sensin.'],
      [N, 'Bir Bengal kedisi kafesinden kaçıp salonun ortasından fırlıyor, arkasında üç kişi koşuyor.'],
      [N, 'Bu salona girmeden önce şafakta boş bir sandal ve kimsenin açmadığı bir zarf bulman gerekecek.']],
      next: 'g0' },

    g0: { set: 'iskele', mood: 'safak', bolum: 'Bölüm 7 · Güzellik Yarışması', on: ['fikriye'], lines: [
      [N, 'Sabah yedi. Yalının sandalı iskeleye geri gelmiş, bomboş. Küreklerin arasında altın şeritli bir kâse var.'],
      [N, 'İskelenin taşlarında üç köpek bekliyor: Kontes, Bey ve Ufaklık. Arkalarında elinde bir poşet ekmekle Fikriye Teyze. Kimse çağırmamış, gelmiş.'],
      ['fikriye', 'Kızlar sabah beşte yazdı. Bir sandal kuzeye gitmiş, kürekle. İçinde takım elbiseli bir adam.'],
      [N, 'Kontes sandalın kenarını, sonra kâseyi uzun uzun kokluyor. Başını kaldırıp kuzeye, Boğaz’ın ağzına bakıyor ve bir kez havlıyor.'],
      [N, 'Kâsenin dibinde kalın, kıvırcık, koyu yeşil bir yosun var. Yalının iskelesindeki yosuna hiç benzemiyor.'],
      ['fikriye', 'Bu yosun Karadeniz’in. Rumelifeneri’nin kayalarında olur. Nihat nerede?']],
      ipucu: 'Bir köpeğin burnu bir yol gösterir; bir odanın boşluğu bir sır.',
      choices: [
        { t: 'Nihat Bey’in odasına koş.', to: 'g0b', set: 'g7_oda', guven: { nihat: +1 } },
        { t: 'Kontes’in baktığı yere, kıyıya bak. Sonra odaya.', to: 'g0b', set: 'g7_kiyi', guven: { fikriye: +1 } }] },

    g0b: { set: 'yali', mood: 'safak', on: ['begum'], lines: [
      [N, 'Kıyıda bir şey yok, yalnızca kuzeye doğru uzanan, gittikçe silinen kürek izleri. Kontes yanından ayrılmıyor.', 'g7_kiyi'],
      [N, 'Nihat Bey’in odası mutfağın arkasında, küçük. Bir yatak, bir dolap, bir masa. Yatak yapılmış, gümüş tepsi yerinde, eldivenler yok.'],
      [N, 'Duvarda tek bir fotoğraf var: ıslak bir yavru, kırmızı bir teknenin altında. Albümdekinin aslı.'],
      [N, 'Masada krem rengi, armalı bir zarf duruyor. Üstünde Nihat Bey’in eğik el yazısı: “Hanımefendiye. Dönmezsem açınız.”'],
      [N, 'Begüm Hanım arkandan odaya giriyor, zarfı görüyor ve olduğu yerde kalıyor.'],
      ['begum', 'Kırk yıl. Kırk yılda bana bir kere bile mektup yazmadı.']],
      ipucu: 'Bir mektubu açmak bir sırrı öğrenmek demek; açmamak, sahibine güvenmek.',
      choices: [
        { t: 'Zarfı aç. Sultan’ın hayatı söz konusu.', to: 'g0c', set: 'k7_zarf_ac', guven: { takip: +1, nihat: -1 },
          buyuk: 'Nihat Bey’in “Dönmezsem açınız” zarfını açtın.' },
        { t: 'Zarfı Begüm Hanım’a uzat. “Bu size yazılmış.”', to: 'g0c', set: 'k7_zarf_ver', guven: { begum: +1, nihat: +1 },
          buyuk: 'Nihat Bey’in zarfını açmadın; Begüm Hanım’a verdin.' }] },

    g0c: { set: 'yali', mood: 'safak', on: ['begum'], lines: [
      [N, 'Zarfın içinde tek sayfa var. Kısa, eğik, düzgün bir el yazısı.', 'k7_zarf_ac'],
      [N, '“Hanımefendi. Cumartesi sabah beş elli ikide yazıcının başında ben vardım. Gerisini dönersem yüzünüze söyleyeceğim. Dönmezsem, Sultan Bey’i Rumelifeneri’ndeki kırmızı teknenin altında bekleyin. N.”', 'k7_zarf_ac'],
      [N, 'Begüm Hanım kâğıdı elinden alıp iki kez okuyor. Sonra katlayıp sana geri veriyor. Hiçbir şey söylemiyor; söyleyemiyor.', 'k7_zarf_ac'],
      [N, 'Begüm Hanım zarfı alıyor, iki eliyle tutuyor. Açmıyor. Göğsüne, ceketinin iç cebine koyuyor.', 'k7_zarf_ver'],
      ['begum', 'Nihat bana kırk yıl yalan söylemedi. Dönünce kendisi okusun. Döneceği için açmıyorum.', 'k7_zarf_ver'],
      [N, 'Begüm Hanım mutfağa yürüyor. Ocağın yanında kalın, siyah kapaklı bir defter duruyor: “Kahvaltı · 1986.”']],
      next: 'g0d' },

    g0d: { set: 'yali', mood: 'safak', on: ['begum'], lines: [
      [N, 'Her sayfa bir gün, her gün bir satır. “Menemen, tuzsuz.” “Simit, Hanımefendi yarım yedi.” Kırk yılın kahvaltısı.'],
      [N, 'Son sayfada her zamankinden farklı bir şey yazılmış: “Japon mama, altı kutu, nakit. Kürek. Yağ. Tasma tamir.”'],
      [N, 'Altında bir kelime daha var, üstü iki kez çizilmiş ama okunuyor: “Affedin.”'],
      ['begum', 'Tasma tamir. Sultan’ın tasması kopmuştu, sabah merdivende tokasını bulmuştun, değil mi?'],
      ['begum', 'Nihat bir şey biliyor. Bildiği için gitti. Bulursa döner.'],
      [N, 'Begüm Hanım’ın telefonu çalıyor; bir sabah programının yapımcısı. Begüm Hanım’ı canlı yayına, Sultan için çağırıyorlar.'],
      ['begum', 'Çıkayım mı? Kırk yıldır kameraya Sultan’la çıktım. Yalnız hiç çıkmadım.'],
      [N, 'Telefonun titriyor. Lara yazmış: “Can bugün kedi şovunda. Harbiye. Dubai’den biriyle buluşacak. Ben de oradayım. Kılık lazım.”']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Döner.', y: 1, guven: { begum: +1 }, cevap: 'Döner. Hiç gitmedi ki.' }, { t: '(defteri kapat)', y: 0 }, { t: 'Belki kaçtı.', y: -1, guven: { begum: -1, nihat: -1 }, cevap: 'Nihat mı? Nihat kaçmaz. Nihat bekler.' }] }],
      ipucu: 'Bir kameranın önünde ağlayan bir teyze, bir yeğenin kalbini de, planını da sarsabilir.',
      choices: [
        { t: '“Çıkın. Can da izlesin.”', to: 'g0w', set: 'begum_tv', guven: { begum: +1, takip: +1 } },
        { t: '“Çıkmayın. Bugün kamera bizim işimize yaramaz.”', to: 'g0w', set: 'begum_tv_yok', guven: { tolga: +1 } }] },

    g0w: { set: 'yali', on: ['begum'], lines: [
      [N, 'Begüm Hanım bir saat sonra makyajsız, gözlüksüz, canlı yayında. “Kim aldıysa” diyor, “bana kızgın olabilir. Ama kedime kızmasın.” Stüdyo susuyor.', 'begum_tv'],
      [N, 'Yayından beş dakika sonra Can’ın numarasından tek kelimelik bir mesaj düşüyor Begüm Hanım’ın telefonuna: “Teyze.” Başka hiçbir şey.', 'begum_tv'],
      [N, 'Begüm Hanım yapımcıya kibarca hayır diyor. Telefonu kapatıp aynaya bakıyor. “Kırk yılda ilk kez hayır dedim” diyor. “İyi geldi.”', 'begum_tv_yok'],
      [N, 'Kapı çalıyor.']],
      next: 'g0p' },

    g0p: { set: 'yali', on: ['begum', 'tolga?k6_para_yok'], lines: [
      [N, 'Kapıda gri takımlı bir banka müdürü ve iki güvenlik görevlisi duruyor. Aralarında kilitli, siyah bir çanta. İki milyon.', 'k6_para_hazir'],
      [N, 'Müdür bir form uzatıyor. “Teslim imzasını hep Nihat Bey atardı” diyor. “Kendisi yok mu?” Begüm Hanım kalemi tutuyor ama elleri titriyor.', 'k6_para_hazir'],
      [N, 'Kapıda Tolga duruyor, elinde boş bir poşet. “Takip için bir çanta lazım” diyor. “İçine para değil, gazete koyacağız. Ama çanta inandırıcı olmalı.”', 'k6_para_yok'],
      [N, 'Begüm Hanım giyinme odasının kapısını açıp üç çanta çıkarıyor: Paris’ten gelen deri bir valiz, Nihat Bey’in eski kahverengi çantası ve bir alışveriş torbası.', 'k6_para_yok']],
      ipucu: 'Bir çantanın kimin elinden geçtiği, yarın gece kimin elinde açılacağını belirleyebilir.',
      choices: [
        { t: 'Parayı tek tek say, sonra imzayı sen at.', to: 'g0q', set: 'g0_para_say', if: 'k6_para_hazir' },
        { t: '“Siz imzalayın Begüm Hanım. Bu sizin paranız.”', to: 'g0q', set: 'g0_para_begum', if: 'k6_para_hazir' },
        { t: 'Nihat Bey’in eski çantasını seç.', to: 'g0q', set: 'g0_canta_nihat', if: 'k6_para_yok' },
        { t: 'Paris valizini seç. “Can bunu tanır, inanır.”', to: 'g0q', set: 'g0_canta_paris', if: 'k6_para_yok' }] },

    g0q: { set: 'yali', on: ['begum'], lines: [
      [N, 'Kırk dakika sayıyorsun. Müdür saatine bakıyor, Begüm Hanım çay koyuyor. Son desteyi bitirince formu imzalıyorsun. Kırk yıldır bu formu bu evde hep Nihat Bey imzalamış; bugün yerinde senin adın var.', 'g0_para_say'],
      [N, 'Begüm Hanım formu imzalıyor. İmzası titrek, harfleri büyük. “Kırk yıldır bir kâğıdı kendim imzalamadım” diyor.', 'g0_para_begum'],
      [N, 'Tolga eski kahverengi çantayı alıyor, kapağını açıyor. İçinde Nihat Bey’in kırk yıllık çay peçeteleri katlı duruyor. Peçeteleri çıkarmadan gazeteleri üstüne diziyor.', 'g0_canta_nihat'],
      [N, 'Tolga Paris valizinin içine gazeteleri diziyor. “Can teyzesinin valizini görünce düşünmez bile” diyor. “İyi seçim.” Begüm Hanım valizine bir daha bakmıyor.', 'g0_canta_paris'],
      [N, 'Banka müdürü kapıdan çıkarken salondaki boş kedi yatağına bir an bakıyor. Bir şey söylemiyor; görevliler çantayı salonun ortasında bırakıp çıkıyor.', 'k6_para_hazir'],
      [N, 'Tolga kapıdan çıkarken salondaki boş kedi yatağına bir an bakıyor, sonra hapşırıyor. “Boşken bile” diyor. “Tüyü kalmış.”', 'k6_para_yok'],
      [N, 'Sonra Begüm Hanım seni giyinme odasına çağırıyor. “Gel” diyor. “Kedi şovuna böyle gidemezsin.”']],
      next: 'g0x' },

    g0x: { set: 'yali', on: ['begum'], lines: [
      [N, 'Begüm Hanım’ın giyinme odası bir daire kadar büyük. Şapkalar, şallar, eldivenler ve bir çekmece dolusu peruk.'],
      ['begum', 'Altmışlarda bir dönem herkes peruk takardı. Ben atmadım. Kadın hiçbir şeyi atmaz, yalnızca saklar.'],
      [N, 'Kızıl, kıvırcık bir peruğu ve mor çerçeveli bir gözlüğü uzatıyor.'],
      ['begum', 'Can seni tanır. Kızıl saçlı birine bakmaz ama. Kızıl saçlılardan korkar, çocukken bir dadısı vardı.'],
      [N, 'Aynada kendini tanımıyorsun. Begüm Hanım ilk kez gülüyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', guven: { begum: +1 }, cevap: 'Gülme, kızıl yakışıyor sana.' }, { t: '(peruğu düzelt)', y: 0 }, { t: 'Bu çok fazla.', y: -1, cevap: 'Fazlası bu evde normaldir. Nihat öyle der.' }] }],
      next: 'g0y' },

    g0y: { set: 'sokak', on: [], lines: [
      [N, 'Taksici aynadan üç kez bakıyor, üçüncüde dayanamıyor: “Opera mı var, Harbiye’de konser mi?”'],
      [N, 'Kedi şovu diyorsun. Taksici başını sallıyor. “Kayınvalidemin de kırk kedisi var” diyor. “Sarıyer’de. Fikriye Hanım, tanır mısınız?”'],
      [N, 'Telefonunda bir haber sitesi: “SULTAN SATILIK MI? Ünlü kedi Dubai’ye mi kaçırıldı?” Sabah programları Begüm Hanım’ı canlı yayına istiyor.', 'k6_gulf_ifsa'],
      [N, 'Haber sitelerinde Sultan’dan hiç söz yok. Gulf Pets’in ilanı hâlâ yayında, ANF-04 koduyla. Kimse bilmediğinizi sanıyor.', 'k6_gulf_sessiz'],
      [N, 'Taksi Dolmabahçe trafiğinde ilerlerken taksici radyonun sesini açıyor. Bir dinleyici ağlayarak arıyor: “Sultan için mum yaktım.”'],
      [N, 'Otelin önünde taksici motoru durdurmuyor. “Kızıl peruklu, gergin bir yolcu” diyor aynadan bakarak. “Ya bir yerden kaçacaksınız ya birini kovalayacaksınız. Bekleyeyim mi?”']],
      ipucu: 'Bir taksicinin sabrı ucuz değildir. Ama bir kapının önünde çalışan bir motor bazen her şeydir.',
      choices: [
        { t: '“Bekleyin. Taksimetre açık kalsın.”', to: 'g1', set: 'g0_taksi_bekle' },
        { t: '“Gerek yok, sağ olun.” Parayı ver ve in.', to: 'g1', set: 'g0_taksi_git' }] },

    g1: { set: 'gazino', on: ['lara'], lines: [
      [N, 'Otelin kapısında bir pankart asılı: “İstanbul Uluslararası Kedi Şovu.” Kuyrukta taşıma çantaları, kedi arabaları, bir kedi bebek arabası var.'],
      [N, 'Lara kapıda, pembe ceketiyle. Kucağındaki Lady Fıstık’ın başında küçük, plastik bir taç var. Seni görünce kollarını açıyor.', 'lara_baris'],
      [N, 'Lara kapıda, pembe ceketiyle. Seni görünce gözlerini deviriyor, sonra peruğu görünce kahkahayı patlatıyor.', 'lara_kavga'],
      ['lara', 'Peruk efsane. Asistanım olabilirsin. Ya da masadaki jüri asistanı kartlarından birini al, kimse sormaz.'],
      [N, 'Kapıdaki görevli herkesin kartına bakıyor.']],
      ipucu: 'Lara’nın gölgesinde olmak seni görünmez yapar; jürinin yanında olmak her şeyi görmeni sağlar.',
      choices: [
        { t: 'Lara’nın asistanı ol. Fırça elinde, Fıstık’ın çantası omzunda.', to: 'g1b', set: 'kilik_lara', guven: { takip: +1 }, adim: 'k7_sov.kilik' },
        { t: 'Masadan bir “Jüri Asistanı” kartı al.', to: 'g1b', set: 'kilik_juri', adim: 'k7_sov.kilik' }] },

    g1b: { set: 'gazino', on: ['lara'], lines: [
      [N, 'Lady Fıstık’ın çantası omzunda, Lara önde, sen arkada. Görevli sana bakmıyor bile; asistanlar görünmezdir.', 'kilik_lara'],
      [N, 'Kartı boynuna takar takmaz bir jüri üyesi elinde su bardağıyla yanına geliyor. “Tut” diyor. Tutuyorsun. Artık jüri asistanısın.', 'kilik_juri'],
      [N, 'Stantların arasında mor bir çadır var: “Madam Pati · Kedi Falı.” İçeride türban gibi sarılmış bir şal, kocaman küpeler ve kucağında siyah bir kedi.'],
      [N, 'Madam Pati seni eliyle çağırıyor. “Sen jüri değilsin” diyor. “Sen bir şey arıyorsun. Otur, iki dakika. Yüz lira.”']],
      ipucu: 'Bir falcı ya hiçbir şey bilmez ya da her şeyi duymuştur.',
      choices: [
        { t: 'Otur. Yüz lirayı masaya bırak.', to: 'g1d', set: 'fal_dinle', guven: { takip: +1 } },
        { t: '“Sonra Madam.” Kalabalığa karış.', to: 'g1d', set: 'fal_gec' }] },

    g1d: { set: 'gazino', on: ['lara'], lines: [
      [N, 'Madam Pati kartları serip uzun uzun bakıyor. “Beyaz bir kedi denize atlayacak” diyor. “Ama boğulmayacak. Yüzmeyi bilir, kimse öğretmedi.”', 'fal_dinle'],
      [N, 'Sonra sesini alçaltıp fısıldıyor: “Kırmızı tekne.” Kartlar bitiyor, siyah kedi esniyor.', 'fal_dinle'],
      [N, 'Madam Pati arkandan sesleniyor: “Kırmızı bir şey arıyorsun ama göremiyorsun!” Kalabalıkta birkaç kişi dönüp bakıyor.', 'fal_gec'],
      [N, 'Lara yanına gelip fısıldıyor: “Can buradaydı, gördüm. Sonra kaybettim. Masaların oralarda bir yerde.”'],
      [N, 'Üç yüz kedi, üç yüz sahip ve yüz tane masa. Can saklanmayı bilmez ama iz bırakmayı bilir.'],
      ['lara', 'Ben sahnenin oradan bakarım, sen masaların arasından. Peruğun düşerse tutmam, haberin olsun. Fıstık da tutmaz.']],
      ipucu: 'Can nereye otursa arkasında bir izmarit, bir koku ya da unuttuğu bir şey bırakır.',
      oyun: { tur: 'ara', soru: 'Salonda Can’ın izini bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnenin kenarında ezilmiş, altın şeritli bir izmarit. Daha sıcak. Can buraya oturmuş.' },
          { yer: 'sandalye', ad: 'Basamaklar', t: 'Basamağa bir yaka kartı düşmüş: “Gulf Pets · VIP Alıcı.” Kartın arkasında bir masa numarası: 12.' },
          { yer: 'mum', ad: 'Sahne ışıkları', t: 'Işıkların dibine bir peçete sıkışmış, üstüne kalemle “19.45?” yazılmış. Altı iki kez çizilmiş.' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdenin yanında şovun eski şampiyonlarının fotoğrafları. Hiçbiri Sultan değil; Sultan bu şovlara hiç katılmadı, katılmazdı da.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede bir Bengal’in pati izleri. Kaçak, salonun ortasından koşup geçmiş.' }],
        sonucMetni: { tamam: 'İzmarit, yaka kartı. Can bu salonda yalnız değil.', eksik: 'Bir jüri üyesi seni masanın altında yakalıyor. “Kurdele mi düşürdünüz?” Kalkıyorsun.' } },
      choices: [
        { t: 'Can’ın izini buldun.', to: 'g1c', sonuc: 'tamam', set: 'g7_can_iz' },
        { t: 'Masaların arasında kayboldun.', to: 'g1c', set: 'g7_can_iz_yok' }] },

    g1c: { set: 'gazino', on: ['lara'], lines: [
      [N, 'Salonun öbür ucunda, kalabalığın en arkasında keten gömlekli, sarı saçlı biri: Can. Kolunda altın saat, yanında koyu takım elbiseli, güneş gözlüklü bir adam.'],
      ['lara', 'Gulf Pets’in adamı. Fotoğrafı dün ilanda gördüm. Bak, aynı yüzük.', '!g7_can_iz'],
      ['lara', 'On iki numaralı masa. Yaka kartının sahibi o, Gulf Pets’in adamı. Bak, aynı yüzük.', 'g7_can_iz'],
      [N, 'Adam ceketini çıkarıp kulisin kapısına doğru yürüyor. Can bir kediye bakar gibi yapıp saatine bakıyor.'],
      [N, 'Sonra başını çevirip tam senin olduğun tarafa bakıyor. Yanında kocaman bir Maine Coon’un standı, arkanda bir jüri masası var.']],
      ipucu: 'Saklanmanın iki yolu var: görünmemek ya da başka biri gibi görünmek.',
      choices: [
        { t: 'Maine Coon’un standının arkasına eğil.', to: 'g1e', set: 'saklan_stand', guven: { takip: +1 } },
        { t: 'Kedi sahibine dön: “Kulak tüyleri harika, not alıyorum.”', to: 'g1e', set: 'saklan_juri' }] },

    g1e: { set: 'gazino', on: ['lara'], lines: [
      [N, 'Standın arkasına eğiliyorsun. Maine Coon kafasını kafesin üstünden uzatıp peruğunu kokluyor, sonra bir tutam kızıl saçı ağzına alıyor. Kıpırdayamıyorsun.', 'saklan_stand'],
      [N, 'Kedinin sahibi sana minnetle bakıp kedisinin bütün soyağacını anlatmaya başlıyor. Can’ın bakışları üstünden geçip gidiyor; kızıl saçlı bir jüri asistanı kimsenin ilgisini çekmez.', 'saklan_juri'],
      [N, 'Can başka tarafa dönüyor. Telefonun titriyor; Lara salonun öbür ucundan yazıyor.']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'gazino', on: ['lara'], lines: [
      [N, 'Lara sahnenin yanından, kimseye çaktırmadan telefonuna bakıyor.']],
      ipucu: 'Lara hızlı yazar, hızlı cevap ister.',
      oyun: { tur: 'sohbet', kim: 'lara', soru: 'Lara salonun öbür ucundan yazıyor.', akis: [
        ['lara', 'gördüm seni. peruk çok iyi ama bir maine coon saçını yiyor'],
        ['lara', 'birazdan fıstık sahneye çağrılacak. plan ne'],
        { secenek: [
          { t: 'Herkes sahneye bakarken kulise gireceğim.', y: 1, sonuc: 'iyi', cevap: [['lara', 'tamam. ben de can’ın arkasında olurum'], ['lara', 'fıstık hazır']] },
          { t: 'Bilmiyorum. Panik oldum.', y: 0, sonuc: 'orta', cevap: [['lara', 'nefes al. ben buradayım']] },
          { t: 'Sen hallet, ben izlerim.', y: -1, sonuc: 'kotu', cevap: [['lara', 'izleyici olmak kolay ha']] }] },
        ['lara', 'anons geliyor'] ] },
      choices: [
        { t: 'Lara’yla planı yaptın.', to: 'g2', sonuc: 'iyi', set: 'g7_lara_plan', guven: { takip: +1 } },
        { t: 'Lara’yla yazıştın.', to: 'g2', set: 'g7_lara_yazisma' }] },

    g2: { set: 'gazino', on: ['lara', 'can'], sure: 8, lines: [
      [N, 'Hoparlörden anons geliyor: “Uzun tüylü kategorisi. Lady Fıstık, sahneye.”'],
      ['lara', 'Taşıyıcı sensin. Sahneye sen çıkar. Bütün salon sana bakar, ben de Can’ın arkasına geçerim.'],
      [N, 'Bütün salon sahneye bakacak. Can da.']],
      ipucu: 'Herkes sahneye bakarken kimse kulise bakmaz.',
      choices: [
        { t: 'Sahneye çık. Fıstık’la. Herkes sana baksın.', to: 'g2b', set: 'sahne_fistik', guven: { takip: +1 } },
        { t: 'Sahneye çıkma. Kalabalığın arasından kulise yürü.', to: 'g2b', set: 'sahne_bekle', guven: { tolga: +1 } },
        { t: 'Olduğun yerde kal. Lara’ya bak.', to: 'g2b', set: 'sahne_don', varsayilan: true }] },

    g2b: { set: 'gazino', on: ['lara', 'can'], lines: [
      [N, 'Işıklar yüzüne vuruyor. Lady Fıstık jüriye tıslıyor, salon gülüyor. Jüri başkanı dişlerine bakmak isteyince Fıstık onun kravatını yakalıyor.', 'sahne_fistik'],
      [N, 'Salonun öbür ucunda Lara, Can’ın arkasında telefonunu kaldırıyor. Bir fotoğraf: Can, bir zarf, takım elbiseli adam. Lara sana başparmağını gösteriyor.', 'sahne_fistik'],
      [N, 'Herkes sahneye bakarken kalabalığın arasından kulisin kapısına süzülüyorsun. Kimse seni görmüyor; Can bile.', 'sahne_bekle'],
      [N, 'Olduğun yerde kalıyorsun. Lara sana bir bakış atıp Fıstık’ı kendisi sahneye çıkarıyor; sen de karmaşada kulisin kapısına itiliyorsun.', 'sahne_don'],
      [N, 'Kulis dar bir koridor: kafesler, fırçalar, saç kurutma makineleri. Bir İran kedisinin sahibi kedisini fönlerken ağlıyor; kedi uyuyor.']],
      next: 'g2k' },

    g2k: { set: 'gazino', on: [], lines: [
      [N, 'Kadın seni görünce fönü kapatıyor. Elinde buruşmuş bir kartvizit var; üstünde altın renkli bir hurma ağacı. Peruğuna bakmıyor; jüri kartına bakıyor.'],
      [N, '“Bir adam kedimi almak istedi” diyor. “Az önce. Dubai’ye, çok para verdi. Satmam dedim. ‘Satarsınız’ dedi, gülerek. Kedimin adını biliyordu.”'],
      [N, 'Kadın kedisinin kurdelesini düzeltirken parmakları titriyor. Kedinin boynunda yarışma numarası asılı: kırk iki. Kapıdan bir görevli “Kırk iki, beş dakika!” diye sesleniyor.'],
      [N, 'İran kedisi uyanıp sahibinin elini yalıyor. Kadın kartviziti sana uzatıyor; kartı bir an önce elinden çıkarmak ister gibi.']],
      ipucu: 'Bu kadının korkusu senin aradığın adamın ne kadar ileri gittiğini gösteriyor. Ona ne söyleyeceğin bu gece onun kapısını kimin çalacağını belirler.',
      choices: [
        { t: 'Kartviziti al, ona Tolga’nın numarasını ver.', to: 'g7ara', set: 'g2_iran_tolga' },
        { t: '“Kedinizi alın ve şimdi çıkın. Yarışmayı bırakın.”', to: 'g7ara', set: 'g2_iran_cik' },
        { t: '“Korkmayın, bir şey olmaz.” Kulisin ucundaki odaya yürü.', to: 'g7ara', set: 'g2_iran_gec' }] },

    g7ara: { set: 'gazino_ust', on: [], lines: [
      [N, 'Kulisin ucundaki küçük odada kimse yok. Gulf Pets’in adamı terasa çıkmış, kapıyı aralık bırakmış.']],
      ipucu: 'Ceketini çıkaran adam, ceketinde ne olduğunu unutur.',
      oyun: { tur: 'ara', soru: 'Adam terastan dönmeden odayı ara.', gerek: 2, hak: 4, noktalar: [
        { yer: 'sandalye', ad: 'Kanepedeki ceket', t: 'Koyu takım elbise ceketi. Astarında küçük bir yırtık var, içine bir şey kayabilir.' },
        { yer: 'masa', ad: 'Petekteki tablet', t: 'Peteğin üstüne bırakılmış tabletin ekranı açık: bir kargo formu. “Canlı hayvan, bir adet, beyaz. Sabiha Gökçen, yarın 06.10, Dubai.”' },
        { yer: 'perde', ad: 'Tül perde', t: 'Tül perdenin dibinde ezilmiş, altın şeritli bir sigara izmariti. Can buradaydı.' },
        { yer: 'abajur', ad: 'Duvardaki fotoğraflar', bos: true, t: 'Fotoğraflardaki herkes aynı pozda gülümsüyor. Hiçbirini tanımıyorsun.' },
        { yer: 'hali', ad: 'Parke', bos: true, t: 'Parkede bir kedi tüyü yumağı. Siyah. Senin aradığın değil.' }] },
      choices: [
        { t: 'Ceketi ve tableti buldun.', to: 'g2e', sonuc: 'tamam', set: 'g7_oda_tam', adim: 'k7_sov.ceket' },
        { t: 'Yarım baktın; ayak sesleri yaklaşıyor.', to: 'g2e', set: 'g7_oda_yarim' }] },

    g2e: { set: 'gazino_ust', on: ['lara'], lines: [
      [N, 'Lara nefes nefese odaya giriyor. Çantasından Lady Fıstık’ın yedek konum cihazını çıkarıyor; parmak ucu kadar küçük.'],
      ['lara', 'Fıstık kaybolmasın diye. Bir kere Bebek’te kaybolmuştu, üç saat ağladım. Bunu nereye koyuyoruz?'],
      [N, 'Ceket kanepede, tablet peteğin üstünde. Terastan ayak sesleri geliyor.']],
      ipucu: 'Bir izi takip etmek mi, bir saati bilmek mi?',
      choices: [
        { t: 'Konum cihazını ceketin astarındaki yırtığa sok.', to: 'g2f', set: 'alici_iz', guven: { takip: +1 } },
        { t: 'Tabletteki kargo formunun fotoğrafını çek.', to: 'g2f', set: 'alici_foto', guven: { tolga: +1 } }] },

    g2f: { set: 'gazino_ust', on: ['lara', 'tolga?gece_tolga'], lines: [
      [N, 'Cihaz astarın içine kayıyor. Lara telefonunu açıyor; haritada pembe bir pati simgesi beliriyor. “Artık adamın adı Lady Fıstık” diyor.', 'alici_iz'],
      [N, 'Fotoğrafı çekiyorsun: canlı hayvan, bir adet, beyaz, Sabiha Gökçen, 06.10. Tolga’ya gönderiyorsun. Cevap: “Kargoyu ben iptal ettiririm. Sabaha kadar.”', 'alici_foto'],
      [N, 'Kulisin kapısında siyah yelekli, papyonlu bir garson beliriyor; tepsisinde şampanya, burnu kıpkırmızı. Tolga.', 'gece_tolga'],
      ['tolga', 'Garson kılığı. Kedi şovunda polis kılığı olmaz. Üç yüz kedi var, ölüyorum, ama buradayım.', 'gece_tolga'],
      [N, 'Terasın kapısı aralık. Can’ın sesi geliyor; alıcıyla İngilizce konuşuyor. Plastik bir palmiye saksısının arkasına çömeliyorsun.']],
      next: 'g3' },

    g3: { set: 'gazino_bahce', mood: 'gece', on: ['can'], lines: [
      [N, 'Teras, Boğaz manzarası, akşamüstü. Can ile alıcı korkuluğa yaslanmış. Arada bir saksı, bir palmiye ve sen varsın.'],
      [N, 'Alıcı soruyor: “Kedi sağlıklı mı? Şeyh hasta kedi istemez.”'],
      ['can', 'Sapasağlam. Japon maması yiyor. Uşak getiriyordu, artık getirmiyor. Uşak dün gece… neyse.'],
      ['can', 'Teyzem öder, sigorta öder, kedi uçar. Üç para, bir kedi. Matematik bu.'],
      [N, 'Alıcı bir şey söylemeden gülüyor. Can saatine bakıyor.'],
      [N, 'Ayağının altında bir dal çatırdıyor. Can bir an saksıya doğru bakıyor.']],
      ipucu: 'Ayağa kalkarsan Can’ın yüzünü görürsün; saklanırsan planını duyarsın.',
      choices: [
        { t: 'Ayağa kalk. Peruğu çıkar. “Can. Sultan nerede?”', to: 'g4', set: 'k7_can_yuzles', guven: { begum: +1 }, adim: 'k7_sov.teras',
          buyuk: 'Can’ın karşısına kedi şovunun terasında dikildin.' },
        { t: 'Kıpırdama. Nefesini tut, sonuna kadar dinle.', to: 'g4', set: ['k7_can_saklan', 'bilgi_karantina'], guven: { takip: +1 }, adim: 'k7_sov.teras',
          buyuk: 'Terasta saklanıp Can’ın bütün planını dinledin.' }] },

    g4: { set: 'gazino_ust', mood: 'gece', on: ['can', 'lara'], lines: [
      ['can', 'Bakıcı! Kızıl saç sana yakışmış. Kilyos’ta, Harbiye’de, her yerdesin.', 'k7_can_yuzles'],
      ['can', 'Dolabı bana sen söyledin, unuttun mu? Sen de bu işin içindesin, bakıcı. Teyzeme bunu da anlat.', 'k1_can_anlat'],
      ['can', 'Sultan bir yolculukta. Teyzeme söyle: yarın akşam 19.45, Sarıyer’den son vapur, arka bank, çanta. Yoksa kedi uçar.', 'k7_can_yuzles'],
      [N, 'Can geri geri kulisin kapısına yürüyor, sonra koşmaya başlıyor. Kafeslerin arasından geçerken birini deviriyor; Bengal yeniden kaçıyor ve salon karışıyor.', 'k7_can_yuzles'],
      [N, 'Can alçak sesle anlatıyor: “Fidye yarın 19.45’te vapurda. Teyzemi oraya yollarım. Ama kedi o saatte Anadolu Feneri’nde, eski karantinada. Gece birde tekneyle çıkarız, sabah altıda havalimanı.”', 'k7_can_saklan'],
      [N, 'Alıcı başını sallayıp kartvizitini uzatıyor. Can terastan ayrılırken palmiyeye bir sigara izmariti fırlatıyor; izmarit ayağının dibine düşüyor.', 'k7_can_saklan']],
      next: 'g4b' },

    g4b: { set: 'gazino', mood: 'gece', on: ['lara', 'tolga?gece_tolga'], lines: [
      [N, 'Salon karışmış. Bengal kedisi avizenin altındaki masaya çıkmış, jüri başkanı masanın altına girmiş.', 'k7_can_yuzles'],
      [N, 'Salon hiçbir şeyden habersiz; jüri uzun tüylüleri tartışıyor. Can’ın gidişini kimse fark etmiyor.', 'k7_can_saklan'],
      [N, 'Lara yanına geliyor, nefes nefese. “Ne oldu? Yüzün bembeyaz” diyor.'],
      ['lara', 'Korktun mu? Ben çok korktum. Fıstık da korktu, bak, kuyruğu kabarık.'],
      [N, 'Peruğun yamuk, gözlüğünün bir camı çatlak. Ellerinin titrediğini ancak şimdi fark ediyorsun.']],
      ipucu: 'Korktuğunu söylemek bazen birini yanına çağırmaktır.',
      choices: [
        { t: '“Korktum. Çok.”', to: 'g5', set: 'lara_korku', guven: { takip: +1 } },
        { t: '“Korkmadım. Plan tamam.”', to: 'g5', set: 'lara_cesur' }] },

    g5: { set: 'gazino', mood: 'gece', son: true, on: ['lara'], lines: [
      [N, 'Lara elini sıkıyor. “Ben de” diyor. “İyi ki söyledin. Kimse söylemez.”', 'lara_korku'],
      [N, 'Lara sana bir süre bakıyor, sonra peruğunu düzeltiyor. “Tamam kahraman” diyor. “Ama gözlüğün kırık.”', 'lara_cesur'],
      [N, 'Otelin önünde taksici hâlâ bekliyor; taksimetre üç yüz kırk lirada. Can’ın beyaz arabası otelin önünden çıkınca taksici “Takip mi?” diye bağırmış, sonra kendi kendine takip etmiş, iki sokak. Plakayı defterine yazmış: CAN 1.', 'g0_taksi_bekle'],
      [N, 'Otelin önünden Can’ın beyaz arabası çıkıp gidiyor. Kapıda taksi yok; bir sonraki taksi on dakika sonra geliyor.', 'g0_taksi_git'],
      [N, 'Salonda anons: “Uzun tüylü kategorisi birincisi, Lady Fıstık!” Lara kupayı alıyor ve sahnede ağlıyor; bu sefer kameralar açık.'],
      [N, 'Bir muhabir mikrofon uzatıyor: “Rakibinizin kaybolması işinize geldi mi?” Lara mikrofonu alıp tek cümle söylüyor: “Sultan dönecek.”', 'lara_baris'],
      [N, 'Kulisteki İran kedisinin sahibinden bir mesaj: “Polis arkadaşınız aradı. Adamın adını aldı. Kedim yanımda, uyuyor.”', 'g2_iran_tolga'],
      [N, 'Kulisteki İran kedisinin sahibi çıkarken sana el sallamıştı, kedisi kucağında, yarışmayı bırakmış. Kupayı başkası aldı; o hiç dönüp bakmadı.', 'g2_iran_cik'],
      [N, 'Kulisteki İran kedisinin sahibi hâlâ salonda, kedisini fönlüyor. Masaların arasından biri onu izliyor; sen de onu izliyorsun.', 'g2_iran_gec'],
      [N, 'Telefonun titriyor. Necmi arıyor, sesi rüzgârın içinde kesik kesik geliyor.', 'k5_necmi_anlas'],
      [N, 'Telefonun titriyor. Tolga arıyor: Necmi aramış, sana ulaşamamış, ona ulaşmış.', 'k5_necmi_tolga'],
      [N, '“Rumelifeneri’nin kayalarında yaşlı bir adam var” diyor. “Takım elbiseli. Bir eldiveni taşın üstünde, öbürü elinde. Kalkamıyor.”']],
      gelecek: 'Uşağın sırrı: Rumelifeneri’nin kayalarında bir eldiven, kırk yıllık bir sadakat ve Nihat Bey’in kimseye söylemediği bir gece.' }
  }
};
