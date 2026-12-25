import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 4: "Barınak"
// Mekânlar: sokak (orman yolu), sariyer_barinak/safak, hastane (barınağın muayene odası), sariyer_barinak/gece, yali/gece (Begüm'ün dönüşü).
// KARAKTERLER: ali, fikriye, begum, nihat, tolga.
// Okunan: nihat_izle / nihat_sor, delil_kamera, tolga_anlat.
// Bu bölümün bayrakları:
//   cip_sorgu / cip_gec                 ulusal çip sistemi sorgusu (sorgu: delil cip)
//   ali_yardim / ali_izle               ameliyatta
//   kar_yem / kar_hayir                 ikiz kediyi yem yapmak
//   begum_durust / begum_ozur           Begüm Hanım'ın dönüşü
// Okunan (yeni): tavsan_al / tavsan_ihbar (3). Yan: sahiplenme ailesi Kaptan'ı ister; iskelede Nihat'tan ton balığı kokusu, paçada kum.
// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk (gece, bavullar, DXB); görev k4_barinak, yan k4_yan.
//   d0c bölündü -> g4kaz süreli karar (8 sn, varsayılan g4_kaz_don): Hatice’ye simit / tıslama / taş kesil -> g4kaz2 (d3c’de Hatice uğurlarken anılır)
//   d2e -> g4ara (ara, hastane plakası): Dr. Ali kazın peşindeyken koridorda Kar’ın giriş kâğıdı ve Kaptan’ın battaniyesi -> g4_kar_dosya / g4_dosya_yok (g4yem’de)
//   d2c -> g4sohbet (sohbet): Tolga yazıyor, Necmi ve sabah altı -> g4_tolga_plan / g4_tolga_tek (5. bölüm e0’da)
//   d2d bölündü -> g4sira (sıra): Dr. Ali’nin dağınık kurallarından Kaptan’ın sahiplenme adımları -> g4_form_dogru / g4_form_karisik (6. bölüm f2y’de)
//   d3 bölündü -> g4yem: avluda Dr. Ali, Tolga ve Fikriye Teyze “Kar yem olur mu” kavgası (uzun konuşma); d3’ün kararı orada.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Sultan cuma gecesi botla gitti. Kapının altında: iki milyon, yetmiş iki saat, polis yok.'],
    ['Balıkçının kamerasından kopyayı aldın: 03.12, iskeleden ayrılan bir bot.', 'kamera_kopya'],
    ['Balıkçının kamerasını izledin ama kopyalamadın.', 'kamera_izle'],
    ['Gece mutfakta Nihat Bey’e kâseyi sordun. “Begüm Hanım’a söylemeyin” dedi.', 'nihat_sor'],
    ['Gece Nihat Bey’i izledin: iskelede bir sandal, cebinde bir saklama kabı.', 'nihat_izle'],
    ['Beşiktaş bodrumundan “ikiz” tavşanı yanına aldın. Kutunun üstünde: Muz.', 'tavsan_al'],
    ['Beşiktaş bodrumunu Tolga’ya ihbar ettin.', 'tavsan_ihbar'],
    ['Tolga her şeyi biliyor. Hapşırarak da olsa yanında.', 'tolga_anlat']],
  gorevler: [
    { id: 'k4_barinak', ad: 'Barınaktaki ikiz', alt: 'Sarıyer’in ormanında bir barınak, bir beyaz Van, bir veteriner. Sultan değilse bile bir iz var.',
      adimlar: [{ id: 'kaz', ad: 'Kapıdaki kazı geç' }, { id: 'cip', ad: 'Çip sorgusuna karar ver' }, { id: 'ameliyat', ad: 'Ameliyatta eli bırakma' },
        { id: 'dosya', ad: 'Kar’ın dosyasını bul' }, { id: 'form', ad: 'Kaptan’ın formunu sırala' }], gerek: 3,
      odul: { set: 'k4_barinak', guven: { ali: +1 }, not: 'Dr. Ali kafes kâğıdına senin adını yazdı. Altına: “Gönüllü. Kaçmadı.”' } },
    { id: 'k4_yan', ad: 'Barınağın misafirleri', yan: true, alt: 'Bir kaz, üç bacaklı bir köpek, bir komiser yardımcısı. Herkes bir yer arıyor.',
      adimlar: [{ id: 'tolga', ad: 'Tolga’yla sabahı planla' }, { id: 'kaptan', ad: 'Kaptan’a bir aile bul' }, { id: 'yem', ad: 'Avludaki kavgada taraf seç' }], gerek: 2,
      odul: { not: 'Hatice’nin kapısına biri yeni bir tabela astı: “Kaz. Isırır. Severek.”' } }],
  nodes: {
    g4soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on. Bir salonda altı bavul ve bir şapka kutusu. Paris etiketleri hâlâ üstünde.'],
      [N, 'Paltosunu çıkarmamış bir kadın boş bir kedi yatağına bakıyor. Elinde altın, taşlı bir tasma.'],
      [N, 'Bir telefon titriyor. Bir fotoğraf, bir kafes, bir kargo etiketi. Üç harf: DXB.'],
      [N, 'Bundan önce bir kaz, bir kaplumbağa ve iki renk gözlü bir sokak kedisi var. Sabah. Sarıyer’in ormanı.']],
      next: 'd0' },

    d0: { set: 'sokak', bolum: 'Bölüm 4 · Barınak', on: ['fikriye'], lines: [
      [N, 'Sabah. Sarıyer’in ormanına çıkan yol. Bir dolmuş. Son durak. Sonra yürüyüş. Çam kokusu, köpek havlamaları.'],
      [N, 'Fikriye Teyze yanında. Alışveriş arabası yok bugün. Bir bastonu var. Ve bir torba. Torbada kırk kutu mama, barınak için.'],
      ['fikriye', 'Dün gece bir kadın aradı. Gruptan. “Barınağa beyaz bir Van getirdiler” dedi. “Belediye ekibi. Kilyos yolunda bulmuşlar.”'],
      [N, 'Kalbin hızlanıyor. Fikriye Teyze elini koluna koyuyor. “Hızlanma” diyor. “Barınakta her hafta bir beyaz Van olur. İstanbul’da Van kedisi çok. Sahipleri az.”'],
      [N, 'Bir tabela. Yarısı paslı: “Sarıyer Belediyesi Geçici Hayvan Bakımevi.” Altına biri elle yazmış: “Geçici değil. Kalıcı. Sevgiyle.”'],
      [N, 'Dolmuşun son durağında bir simitçi. Fikriye Teyze iki simit alıyor. Birini sana uzatıyor. Öbürünü ufalayıp poşete koyuyor. “Ormandakiler için” diyor. “Simit sevmezler ama ayıp olmasın.”']],
      next: 'd0b' },

    d0b: { set: 'sokak', on: ['fikriye'], lines: [
      [N, 'Orman yolu. Bir köşeden üç köpek çıkıyor. Sokak köpekleri. Biri sarı, biri benekli, biri kocaman. Sana doğru koşuyorlar. Duruyorsun.'],
      [N, 'Fikriye Teyze durmuyor. “Kontes, Bey, Ufaklık” diyor. Üçü de kuyruk sallıyor. Kocaman olanın adı Ufaklık. Fikriye Teyze her birine bir bisküvi veriyor. Köpekler size eşlik etmeye başlıyor. Muhafız gibi.'],
      [N, 'Rıfat Usta’nın sözünü hatırlıyorsun. Söylüyorsun. “Teknemde hâlâ onun adı yazıyor, dedi.”', 'kamera_kopya'],
      [N, 'Fikriye Teyze yürümeye devam ediyor. Ama adımları yavaşlıyor. Bastonu toprağa bir kere fazla vuruyor. “Kırk iki yıl” diyor. “Adını silmedi mi hâlâ? Deli adam.”', 'kamera_kopya'],
      ['fikriye', 'Gençken bir tekne adı bir yüzükten ağırdı. Neyse. Yürü. Barınak yokuşun başında.', 'kamera_kopya'],
      ['fikriye', 'Bunlar benim ormandaki kızlarım, oğlanlarım. Kimse sahiplenmez. Ben de sahiplenmem. Beslerim. Ayrı şey.', '!kamera_kopya'],
      [N, 'Fikriye Teyze bir şey daha söylemiyor. Ama bir dal kırıyor yoldan, bir çam dalı. Kokluyor. Cebine koyuyor. Bir hatıra gibi. Köpekler arkadan geliyor.'],
      [N, 'Ufaklık bir ara poşete atlıyor. Simidin yarısını kapıp kaçıyor. Fikriye Teyze arkasından bakıyor. “Simit sevmez dedim” diyor. “Yalan söyledim. Herkes simit sever. Ben de severim.”']],
      next: 'd0c' },

    d0c: { set: 'sokak', on: ['fikriye'], lines: [
      [N, 'Barınağın kapısı. Demir, yarı açık. Kapıda bir tabela: “Gönüllü aranıyor. Maaş: sevgi.” Altında kurşun kalemle biri eklemiş: “Bir de çay.”'],
      [N, 'Kapının arkasında bir kaz. Beyaz, iri, kızgın. Boynunu uzatıyor. Tıslıyor. Bir kaz bir kediden daha iyi tıslıyor. Sana doğru geliyor. Kanatlarını açıyor.']],
      next: 'g4kaz' },

    // Süreli karar: kapının bekçisi. Varsayılan: taş kesilmek.
    g4kaz: { set: 'sokak', on: ['fikriye'], sure: 8, lines: [
      [N, 'Fikriye Teyze torbayla uğraşıyor. Bastonu koltuğunun altında, işe yaramıyor.'],
      [N, 'Kazla aranda iki metre var. Sonra bir metre. Elinde yarım simit.']],
      ipucu: 'Kapının bekçisi seni tartıyor. Ne yaptığın, akşam kapıdan çıkarken seni nasıl uğurlayacağını belirler.',
      choices: [
        { t: 'Simidi uzat: “Al, barış simidi.”', to: 'g4kaz2', set: 'g4_kaz_simit', adim: 'k4_barinak.kaz' },
        { t: 'Sen de tısla. Kaz dilinde.', to: 'g4kaz2', set: 'g4_kaz_tisla', adim: 'k4_barinak.kaz' },
        { t: 'Kıpırdama. Taş kesil.', to: 'g4kaz2', set: 'g4_kaz_don', varsayilan: true }] },

    g4kaz2: { set: 'sokak', on: ['fikriye'], lines: [
      [N, 'Simidi uzatıyorsun. Hatice simide bakıyor, sonra sana. Simidi gagasıyla alıp yere atıyor. Üstüne basıyor. Kabul mü ret mi, belli değil.', 'g4_kaz_simit'],
      [N, 'Tıslıyorsun. Hatice duruyor, başını yana yatırıyor. Bir daha tıslıyorsun. Hatice daha uzun tıslıyor. Kaybettin.', 'g4_kaz_tisla'],
      [N, 'Taş kesiliyorsun. Hatice etrafında bir tur atıyor, paçanı kokluyor. Taş olmadığını biliyor.', 'g4_kaz_don'],
      [N, 'Fikriye Teyze bastonunu yere vuruyor. Bir kere. Kaz duruyor. Kontes kazın önüne geçiyor. İkisi de geri çekilmiyor.'],
      ['fikriye', 'Bu Hatice. Geçen kış bir düğünden kaçtı. Damat onu yemek yapacaktı.'],
      ['fikriye', 'O günden beri kapıyı o bekler. Belediyeden maaş almıyor, ama kimseyi de içeri sokmuyor.'],
      [N, 'Hatice sonunda yolu açıyor. Ama sen geçerken arkandan gelip paçanı bir kere çekiştiriyor. Fikriye Teyze gülüyor. “Seni sevdi” diyor. “Sevmeseydi ısırırdı.”']],
      next: 'd1' },

    d1: { set: 'sariyer_barinak', mood: 'safak', on: ['ali', 'fikriye'], tepki: [{ satir: 2, secenekler: [{ t: 'Ben kaçmam!', y: 1, ifade: 'kahkaha', cevap: 'Tamam, sen kalırsın. Hortum sende.' }, { t: '(geri çekil)', y: 0 }, { t: 'Kedi arıyorum.', y: -1, cevap: 'Burada herkes bir şey arıyor.' }] }], lines: [
      [N, 'Barınak. Kafesler. Köpekler bağırıyor, kediler bakıyor. Bir avlu, bir ağaç, bir hortum.'],
      [N, 'Hortumun ucunda biri. Otuzlarında, yeşil önlük, lastik çizme, saçları ıslak. Bir köpeği yıkıyor. Köpek ona su sıçratıyor. İkisi de memnun.'],
      ['ali', 'Fikriye abla! Mama mı getirdin? Bu kim? Gönüllü mü? Bugün üç gönüllü kaçtı, köpekler ıslattı.'],
      [N, 'Dr. Ali. Barınağın tek veterineri. Fikriye Teyze seni tanıtıyor. Sultan. Fidye. Beyaz Van.'],
      [N, 'Dr. Ali hortumu kapatıyor. Bir kafesin önüne götürüyor. İçeride beyaz bir kedi. Uzun tüylü. Bir gözü mavi. Bir gözü kehribar.'],
      [N, 'Kalbin duruyor. Sultan. Sultan!'],
      [N, 'Dr. Ali bir alet çıkarıyor. Küçük, el büyüklüğünde. Çip okuyucu. Kedinin ensesine tutuyor. Bip. Ekranda: “Çip bulunamadı.”'],
      ['ali', 'Sultan’ın çipi var mı? Begüm Hanım gibi biri kesin taktırmıştır. Bu kızın çipi yok. Bu kız. Sultan erkek değil mi?'],
      [N, 'Kedi sana bakıyor. Sultan değil. Ama aynı. Bir ikiz. Bir sokak ikizi.']],
      next: 'd1x' },

    d1x: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], tepki: [{ satir: 2, secenekler: [{ t: 'Kaptan çok yakışıklı!', y: 1, ifade: 'gulumse', cevap: 'Duydun mu Kaptan? İltifat.' }, { t: '(Kaptan’ı sev)', y: 1 }, { t: 'Üç bacaklı mı?', y: -1, cevap: 'Üç bacak, bin kalp.' }] }], lines: [
      [N, 'Dr. Ali seni barınakta gezdiriyor. Köpek bölmesi. Elli köpek. Kedi bölmesi. Kırk kedi. Bir de bir kaplumbağa. Kimse almadı.'],
      [N, 'Bir köpek üç bacaklı. Siyah, iri, bir gözü yok. Kuyruğu durmadan sallanıyor. Dr. Ali eğilip başını okşuyor.'],
      ['ali', 'Bu Kaptan. Bir tekne pervanesi. Rumelifeneri’nde. Üç yıl önce. Kimse almıyor. Ben de vermiyorum.'],
      [N, 'Bir grup çocuk geliyor. Okul gezisi. Öğretmenleri önde. Çocuklar kafeslere koşuyor. Bir kız kaplumbağayı görüyor. “Bunun adı ne?” Dr. Ali “yok” diyor. Kız “Şimşek” diyor. Kaplumbağanın adı oldu.'],
      [N, 'Kaptan çocukların arasında. Üç bacakla koşuyor. Bir çocuk onu kucaklıyor. Kaptan çocuğun yüzünü yalıyor. Öğretmen fotoğraf çekiyor. Dr. Ali gülümsüyor. Gözleri ıslak.']],
      next: 'd1a' },

    d1a: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], tepki: [{ satir: 0, secenekler: [{ t: 'Hayvanat bahçesi!', y: 1, ifade: 'kahkaha', cevap: 'Biletsiz ama.' }, { t: '(kazı ara)', y: 0 }, { t: 'Abartma Ali.', y: -1, ifade: 'saskin', cevap: 'Kaz seni ısırsın, görürsün.' }] }], lines: [
      ['ali', 'Barınakta bir kaplumbağa var, bir kaz var, üç bacaklı bir köpek var. Her gün biri bir şey getiriyor. Bu barınak artık bir hayvanat bahçesi. Belediyeye ben açıklarım.'],
      [N, 'Karton kutu kollarının arasında. Üstünde “Muz” yazıyor. Dr. Ali kutuya bakıyor. Kutu kıpırdıyor. Bir kulak çıkıyor. Uzun. Bir kulak daha.', 'tavsan_al'],
      [N, 'Dr. Ali kutuyu açıyor. Tavşan. Beyaz, Ankara. Burnunu oynatıyor. Dr. Ali bir sana bakıyor, bir tavşana. “Kedi arıyordun” diyor. “Biliyorum” diyorsun. “Bu Sultan’ın ikiziymiş.”', 'tavsan_al'],
      [N, 'Dr. Ali tavşanı kucağına alıyor. Kulaklarını, dişlerini, tırnaklarını kontrol ediyor. Hızlı, usta. “Sağlıklı” diyor. “Bodrumda tutulmuş. Gün ışığı görmemiş. Biraz güneş, biraz marul.”', 'tavsan_al'],
      [N, 'Telefonuna Tolga’dan bir mesaj. “Beşiktaş bodrumu. Şube arkadaşlar sabah gitmiş. Adam kaçmış. Kafesler duruyor. Kirpi, kuşlar, bir tavşan. Bir de kayıt defteri. Bir müşteri adı çok geçiyor: Gulf. Hapşu.”', 'tavsan_ihbar'],
      [N, 'Mesajı Dr. Ali’ye gösteriyorsun. Dr. Ali’nin yüzü değişiyor. “Hayvanları buraya getirsinler” diyor. “Kirpiyi de. Kuşları da. Tavşanı da. Yerim yok. Ama yer açarım.” Bir kafesin kapısını şimdiden açıyor.', 'tavsan_ihbar']],
      next: 'd1y' },

    d1y: { set: 'sariyer_barinak', mood: 'safak', on: ['ali', 'fikriye'], lines: [
      [N, 'Kar’ın kafesine dönüyorsunuz. Dr. Ali kediyi kucağına alıyor. Kar itiraz etmiyor. Sokak kedisi ama insan sever. Dr. Ali sol kulağını gösteriyor. Ucunda küçük bir kesik. Düz.'],
      ['ali', 'Kısırlaştırılmış. Sokak kedilerine yapılır. Kulak ucu işaret. Biri bu kızı yakalamış, ameliyat etmiş, geri bırakmış. Biri ona bakmış.'],
      [N, 'Fikriye Teyze gözlüğünü takıyor. Kar’ın yüzüne yaklaşıyor. Bir göz mavi. Bir göz kehribar. Uzun uzun bakıyor. Sonra gözlüğünü çıkarıyor.'],
      ['fikriye', 'Bu kızı ben kısırlaştırttım. İki yıl önce. Kilyos’tan. Annesi beyazdı. O da Rumelifeneri’nden gelmişti. Kıyıdan kıyıya.'],
      [N, 'Fikriye Teyze bir şey söyleyecek gibi. Bastonunu iki eliyle tutuyor. “Sultan’ın annesi de beyazdı” diyor. “Rumelifeneri’nde. Kırmızı teknenin orada. O kedi çok doğurdu.”'],
      [N, 'Kar sana bakıyor. Sultan’ın gözleriyle. Bir sokak kedisi. Belki bir kız kardeş. Belki değil. Dr. Ali Kar’ı kafesine bırakıyor. Kapıyı kapatırken parmağını bir saniye parmaklıkta tutuyor.']],
      next: 'd1b' },

    d1b: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Dr. Ali kızın kafesini kapatıyor. Adını kafesin üstündeki kâğıda yazmışlar: “Kar.”'],
      ['ali', 'Bir şey yapabilirim. Ulusal çip sistemi. Her veteriner, her barınak, her pet shop’un okuyucusu sisteme bağlı. Sultan’ın çip numarasını bulursak son nerede okunduğunu görürüz.'],
      ['ali', 'Ama bir sorun var. Sorgu yapınca kayıt kalır. Sistem çipin sahibine bildirim gönderir. Begüm Hanım’a. Ve Begüm Hanım’ın hesabını kim yönetiyorsa ona.'],
      [N, 'Can. Can’ın iPhone’u Sultan’ın hesabına bağlı. Bildirimi Can da görür.'],
      [N, 'Dr. Ali bekliyor. Bilgisayarı açık. Parmakları klavyenin üstünde.']],
      ipucu: 'Bir sorgu bir iz gösterir ama bir iz de bırakır. Kaçıranlar izlerken mi bakacaksın, yoksa karanlıkta mı ilerleyeceksin?',
      choices: [
        { t: '“Sorgula. Ne olursa olsun.”', to: 'd2', set: 'cip_sorgu', delil: 'cip', guven: { ali: +1 }, adim: 'k4_barinak.cip' },
        { t: '“Bekle. Bildirim gitmesin. Başka bir yol bulalım.”', to: 'd2', set: 'cip_gec', guven: { ali: +1 }, adim: 'k4_barinak.cip' }] },

    d2: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Dr. Ali sorguyu gönderiyor. Bir dakika. Bir sonuç. Sultan Mahmut. Çip okunma kaydı: pazartesi, 01.20. Rumelifeneri yolu. Okutan cihaz: “Gulf Pets İthalat İhracat Ltd.”', 'cip_sorgu'],
      ['ali', 'Bir ihracat firması. Pazartesi gecesi. Bir kediyi neden okutursun? Taşıma belgesi için. Yurt dışına. Biri Sultan’ı yurt dışına götürmeye hazırlanıyor.', 'cip_sorgu'],
      [N, 'Dr. Ali bilgisayarı kapatıyor. “Başka bir yol” diyor. “Barınağa getirilen her kedinin fotoğrafı bir gruba gider. Veterinerlerin grubu. Sultan bir veterinere götürülürse... görürüm.”', 'cip_gec'],
      [N, 'Kapıdan bir ses. Bir gönüllü. Kucağında bir kedi. Kanlı. Bir araba çarpmış. Dr. Ali bir saniyede değişiyor. Önlüğünü giyiyor. Muayene odası. Masaya. Işık.'],
      ['ali', 'Bacağı kırık. İç kanama yok galiba. Bir el lazım. Gönüllüler köpek yıkıyor. Sen. Tut şunu.'],
      [N, 'Kedinin başını tutuyorsun. Kedi titriyor. Dr. Ali bir iğne yapıyor. Bir pansuman. Elleri hızlı. Kan. Çok kan.']],
      ipucu: 'Bir masada bir kedi, bir veteriner ve senin ellerin. Dayanabildiğin kadar dayan.',
      choices: [
        { t: 'Gözünü ayırma. Kedinin başını tut. Konuş onunla.', to: 'd2b', set: 'ali_yardim', guven: { ali: +2 }, adim: 'k4_barinak.ameliyat' },
        { t: 'Bir an başın dönüyor. Duvara yaslan. Ama elini çekme.', to: 'd2b', set: 'ali_izle', guven: { ali: +1 }, adim: 'k4_barinak.ameliyat' }] },

    d2b: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Kediye konuşuyorsun. Ne dediğini bilmiyorsun. Saçma şeyler. Sarıyer, mama, Fikriye Teyze. Kedi gözlerini kapatıyor. Sakinleşiyor. Dr. Ali bacağı sarıyor. Kırk dakika. Bitiyor. Dr. Ali sana bakıyor. “İyi bir elin var” diyor. “Titremiyor.”', 'ali_yardim'],
      [N, 'Başın dönüyor. Duvar. Ama elin kedinin başında kalıyor. Dr. Ali bir an bakıyor, sonra devam ediyor. Bitince sana bir bardak su uzatıyor. “İlk ameliyatımda ben bayıldım” diyor. “Sen bayılmadın. İlerleme.”', 'ali_izle'],
      [N, 'Kedi uyuyor. Bir kafeste. Battaniye. Dr. Ali kafesin üstüne bir isim yazıyor. Sana soruyor. Bir isim. Söylüyorsun. Ne söylersen. Dr. Ali yazıyor. Gülümsüyor.'],
      [N, 'Dr. Ali eldivenlerini çıkarıyor. Ellerini yıkıyor. Lavabonun üstündeki aynada sana bakıyor. Bir şey söyleyecek. Söylemiyor. Önlüğünün cebinden bir şey çıkarıyor. Bir şeker. Kedi şeklinde. Uzatıyor.']],
      next: 'd2e' },

    d2e: { set: 'hastane', on: ['ali'], tepki: [{ satir: 2, secenekler: [{ t: 'Yine de iyi ki varsın.', y: 1, ifade: 'utangac', cevap: 'Sen de... yani, iyi ki geldin.' }, { t: '(simidini böl)', y: 0 }, { t: 'Çok mu yalnızsın?', y: -1, ifade: 'endiseli', cevap: 'Yalnız değilim. Elli köpek var.' }] }], lines: [
      [N, 'Muayene odası. Öğle. Dr. Ali bir simit buluyor çekmecede. Dünden. Ortadan bölüyor. Yarısını sana veriyor. Bir de bir kaşar, plastiğinde. “Barınak menüsü” diyor.'],
      [N, 'Pencereden avlu. Köpekler uyuyor. Ameliyattaki kedi kafesinde uyuyor. Dr. Ali simidinden bir ısırık alıyor. Uzun süre çiğniyor. Sonra konuşuyor.'],
      ['ali', 'Ben veteriner olmayacaktım aslında. Babam balıkçıydı. Rumelifeneri. Bir sabah ağa bir yunus takıldı. Babam ağı kesti. Bütün günün ağını. Yunus gitti. O gün karar verdim. Sonra staj. Anadolu Feneri’nde bir karantina binası. Orada öğrendim her şeyi.'],
      [N, 'Dr. Ali susuyor. Kaşarın plastiğini katlıyor. Bir kere, iki kere. “Orayı sevmedim” diyor. “Hayvanlar bekletiliyordu. Bir yere gönderilmek için. Hiçbiri nereye gittiğini bilmiyordu. Ben de bilmiyordum.”'],
      [N, 'Bir gönüllü kapıyı tıklatıyor. “Ali Abi, kaz yine bir postacıyı kovaladı.” Dr. Ali ayağa kalkıyor. Simidin son lokmasını ağzına atıyor. “Görev” diyor. Kapıda dönüp sana bakıyor. “Sen bekle. Bitmedi.”']],
      next: 'g4ara' },

    // Mini oyun (ara): Dr. Ali kazın peşindeyken koridor.
    g4ara: { set: 'hastane', on: [], lines: [
      [N, 'Muayene odasının önündeki koridor. Avludan bir kaz çığlığı ve bir postacının küfrü geliyor.'],
      [N, 'Ameliyatlı kedi kafesinde titriyor. Battaniyesi yere kaymış. Dr. Ali giderken bağırmıştı: “Kar’ın kâğıdı da koridorda bir yerde!”']],
      ipucu: 'Barınakta her şeyin bir yeri vardır ama o yer hep yanlıştır. Ödünç alınan şeyler bir levhanın arkasında, kâğıtlar duvarda durur.',
      oyun: { tur: 'ara', soru: 'Dr. Ali dönmeden bir battaniye ve Kar’ın kâğıdını bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'ilan', ad: 'Duvardaki ilan panosu', t: 'Panoda giriş kâğıtları. Biri “Kar” başlıklı: “Kilyos yolu, sabah yedi, belediye ekibi. Kulak ucu kesik.” Altında: “Seçici.”' },
          { yer: 'islak', ad: 'Islak zemin levhası', t: 'Levhanın arkasında katlı bir battaniye. Üstünde Dr. Ali’nin yazısı: “Kaptan’ın. Sorarsa ödünç.” Levha battaniyenin bekçisi.' },
          { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Saat on dakika ileri. Altında bir not: “Ali, ileri aldım ki yemek ye. Fikriye.”' },
          { yer: 'serit', ad: 'Yerdeki şeritler', bos: true, t: 'Şeritler koridorun sonuna gidiyor. Sonunda bir kedi oturmuş, şeritlerin gelmesini bekliyor.' },
          { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Parlak zeminde bir kaz tüyü. Hatice buraya da girmiş. Kimse ona hayır diyememiş.' }],
        sonucMetni: { tamam: 'Battaniyeyi kafese seriyorsun. Kar’ın kâğıdını cebine katlıyorsun. Kedi titremeyi bırakıyor.', eksik: 'Koridorda dolanıp duruyorsun. Kedi titriyor. Avludan kaz sesi hâlâ geliyor.' } },
      choices: [
        { t: 'Battaniyeyi ve Kar’ın kâğıdını buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_kar_dosya', adim: 'k4_barinak.dosya' },
        { t: 'Koridorda eli boş kaldın.', to: 'g4ara_kotu', set: 'g4_dosya_yok' }] },

    g4ara_iyi: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Dr. Ali nefes nefese dönüyor. Saçında bir kaz tüyü. Önce battaniyeyi görüyor, sonra elindeki kâğıdı.'],
      ['ali', 'Kaptan’ın battaniyesi. Kaptan duyarsa küser. Duymasın.'],
      [N, 'Kâğıdı okuyor. “Seçici” kelimesinde parmağı duruyor. “Bunu ben yazdım” diyor. “Kar herkese gitmez.”']],
      next: 'd2c' },

    g4ara_kotu: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Dr. Ali dönüyor. Saçında bir kaz tüyü. Battaniyeyi levhanın arkasından alıp tek hareketle kafese seriyor.'],
      ['ali', 'Kâğıtlar panoda. Kimse bulamaz, ben de bulamam. Sistem bu.']],
      next: 'd2c' },

    d2c: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], tepki: [{ satir: 2, secenekler: [{ t: 'Şimşek hızlıymış!', y: 1, ifade: 'kahkaha', cevap: 'Kaplumbağalar arasında Formula 1.' }, { t: '(marulu uzat)', y: 0 }, { t: 'Burada mı uyuyorsun?', y: -1, ifade: 'utangac', cevap: 'Bazen. Evde kimse beklemiyor.' }] }], lines: [
      [N, 'Öğleden sonra. Avlu. Kaplumbağa Şimşek avlunun ortasında. Bir marul yaprağına doğru yürüyor. On dakikadır. Yarı yolda.'],
      [N, 'Dr. Ali bir sandalye çekiyor. Bir tane de sana. İkiniz Şimşek’i izliyorsunuz. Bir dizi izler gibi. Köpekler bile susmuş.'],
      ['ali', 'Gün içinde en sevdiğim an bu. Hiçbir şey acil değil. Şimşek’in bile acelesi yok.'],
      [N, 'Muayene odasının kapısı açık. İçeride bir portatif yatak. Bir yastık, bir battaniye. Battaniyenin üstünde bir kedi uyuyor. Ameliyattaki kedi değil. Başka bir kedi. Yatağın sahibi gibi.'],
      [N, 'Dr. Ali bakışını takip ediyor. Omuz silkiyor. Gülümsüyor. Bir şey açıklamıyor.'],
      [N, 'Şimşek marula varıyor. Isırıyor. Dr. Ali alkışlıyor. Sen de alkışlıyorsun. Köpekler havlıyor. Bir kaplumbağanın zaferi bütün barınağı mutlu ediyor.'],
      [N, 'Dr. Ali’nin telefonu titriyor. Gruptan. Fikriye Teyze bir fotoğraf atmış: sen ve Dr. Ali, avluda, iki sandalye, bir kaplumbağa. Altında: “Bakıcı barınakta. Gönüllü oldu galiba.” Altına otuz kalp.'],
      [N, 'Dr. Ali fotoğrafa bakıyor. Kulakları kızarıyor. Telefonu cebine koyuyor. Sonra yeniden çıkarıyor. Fotoğrafı kaydediyor. Sana göstermeden. Görüyorsun.']],
      next: 'g4sohbet' },

    // Mini oyun (sohbet): Tolga yazıyor. Sonuç 5. bölümün sabahında.
    g4sohbet: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Senin telefonun da titriyor. Tolga. Dr. Ali kaplumbağanın zafer fotoğrafını çekerken sen ekrana bakıyorsun.']],
      ipucu: 'Tolga bir şey öğrenmiş ve kiminle paylaşacağını tartıyor. Ona nasıl cevap verdiğin, yarın sabah yanında kimin olacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'tolga', soru: 'Tolga yazıyor.', akis: [
        ['tolga', 'neredesin. hapşu'],
        ['tolga', 'bana bot kontrolü dedin. ben de seni kontrol ediyorum. barınakta mısın', 'tolga_sakla'],
        ['tolga', 'barınakta mısın. orası benim için olay yeri değil, cephe hattı', 'tolga_anlat'],
        { secenek: [
          { t: 'Barınaktayım. Sultan’ın ikizini buldum.', y: 1, cevap: [['tolga', 'ikiz mi. hapşu. mesajla bile']] },
          { t: 'Yüz kedinin ortasındayım. Gel istersen.', y: 0, cevap: [['tolga', 'gelmem. gözüm şişer, ifade alamam']] },
          { t: 'Sana ne Tolga?', y: -1, cevap: [['tolga', 'bana ne. doğru. ama yine de soruyorum']] }] },
        ['tolga', 'pire necmi diye biri var. kiralık kedi işi. rumelifeneri’nde mahzenli bir taş ev'],
        ['tolga', 'sabah giderim. tek mi gideyim, seninle mi'],
        { secenek: [
          { t: 'Sabah altıda. Birlikte. Antihistaminiğini al.', y: 1, sonuc: 'plan', cevap: [['tolga', 'altıda. iki tane alırım']] },
          { t: 'Ben giderim. Sen hapşırırsın, adam kaçar.', y: -1, sonuc: 'tek', cevap: [['tolga', 'tamam. ama ben yine arabada beklerim']] }] }],
        sonucMetni: { plan: 'Tolga bir alarm saati emojisi atıyor. Sonra bir mendil emojisi.', tek: 'Tolga “tamam” yazıyor. Tamam yazan polis tamam demek istemez.' } },
      choices: [
        { t: 'Tolga’yla sabah altıya sözleştin.', to: 'g4sohbet_iyi', sonuc: 'plan', set: 'g4_tolga_plan', guven: { tolga: +1 }, adim: 'k4_yan.tolga' },
        { t: 'Tolga’yı arabada bıraktın.', to: 'g4sohbet_kotu', set: 'g4_tolga_tek' }] },

    g4sohbet_iyi: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Dr. Ali kaşını kaldırıyor. “Komiser mi?” diyor. “Komiser yardımcısı” diyorsun.'],
      ['ali', 'Alerjisi olan polis. Barınağa hiç girmedi. Kapıda hapşırır, gider.']],
      next: 'd2d' },

    g4sohbet_kotu: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Ekranda hâlâ “tamam” yazıyor. Tek kelimeyle bütün bir gece küsülür.'],
      ['ali', 'Kötü haber mi? Yüzün kaplumbağa gibi oldu.']],
      next: 'd2d' },

    d2d: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], tepki: [{ satir: 3, secenekler: [{ t: 'Haklısın Ali!', y: 1, ifade: 'gulumse', cevap: 'Kediler eşya değil.' }, { t: '(aileye bak)', y: 0 }, { t: 'Biraz sert oldu.', y: -1, ifade: 'kizgin', cevap: 'Sert değil. Doğru.' }] }], lines: [
      [N, 'Avlunun kapısında bir aile. Anne, baba, iki çocuk. Hepsi aynı marka montla. Sahiplenmeye gelmişler. Anne telefonunu uzatıyor. Ekranda Sultan.'],
      [N, '“Bunun gibi bir tane istiyoruz” diyor anne. “Beyaz. İki renk göz. Takipçisi olabilecek bir şey.” Dr. Ali ekrana bakıyor. Sonra anneye. Sonra çocuklara. Çocuklardan küçüğü Kaptan’ı seviyor. Kaptan onun ayakkabısını yalıyor.'],
      [N, 'Dr. Ali bir form çıkarıyor. Soruları yüksek sesle okuyor. “Kedi tırmalarsa ne yaparsınız? Kedi hastalanırsa? Kedi on beş yıl yaşarsa? Kedi hiçbir zaman fotoğraf vermezse?” Baba son soruda duruyor.'],
      ['ali', 'Burada takipçi yok. Burada kedi var. Fotoğraf vermeyen, kanepeyi tırmalayan, gece üçte sizi uyandıran kediler. Onu isterseniz buyurun. Ötekini Instagram’dan takip edin.'],
      [N, 'Aile birbirine bakıyor. Küçük çocuk Kaptan’ın boynuna sarılmış, bırakmıyor. “Bunu istiyorum” diyor. “Bu köpek ama” diyor anne. “Üç bacaklı.” Çocuk dinlemiyor. Kaptan da dinlemiyor.']],
      next: 'g4sira' },

    // Mini oyun (sıra): Dr. Ali kurallarını karışık sayar; oyuncu sahiplenme adımlarını sıraya koyar.
    g4sira: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Dr. Ali formu sana uzatıyor. Eli titriyor biraz. “Sen yaz” diyor. “Ben yazarsam vazgeçerim.”'],
      ['ali', 'Çipi en son geçiririm. Gönlüm rahat olunca. Deneme haftası tabii ki çipten önce.'],
      ['ali', 'Evi görmeden Kaptan’la yürüyüş yok. Kaptan kapıdan bir çıkarsa geri dönmez, o evin kapısı olur.'],
      ['ali', 'Ama imzasız kâğıtla da eve gitmem. Belediye önce imza ister. Belediye her şeyden önce imza ister.']],
      ipucu: 'Dr. Ali sırayı tersinden ve karışık söyledi. Hangi adımın hangisinden önce geldiğini tek tek eşle.',
      oyun: { tur: 'sira', soru: 'Kaptan’ın sahiplenme adımlarını forma sırayla yaz.', hata: 3,
        kartlar: ['Formu doldur ve imzala', 'Ev ziyareti: kapı ve balkon', 'Kaptan’la tanışma yürüyüşü', 'Bir haftalık deneme', 'Çip kaydını aileye geçir'],
        sonucMetni: { dogru: 'Dr. Ali formu okuyor. Bir şey düzeltmiyor. Bu, Dr. Ali için sarılmak demek.', yanlis: 'Dr. Ali formdaki okları siliyor. “Kaptan’ı önce çiple yollamışsın” diyor. “Kaptan’a ayıp.”' } },
      choices: [
        { t: 'Kaptan’ın adımlarını doğru sıraladın.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_form_dogru', adim: ['k4_barinak.form', 'k4_yan.kaptan'] },
        { t: 'Formu karıştırdın.', to: 'g4sira_kotu', set: 'g4_form_karisik' }] },

    g4sira_iyi: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Anne formu imzalıyor. Küçük çocuk imzanın yanına bir köpek çiziyor. Üç bacaklı. Doğru sayıda bacak.'],
      [N, 'Dr. Ali formu dosyaya koyuyor. Elini yüzüne götürüyor. Bir şey siliyor. “Toz” diyor. Avluda toz yok.']],
      next: 'd3' },

    g4sira_kotu: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Dr. Ali formu baştan yazdırıyor. Anne iki kere imza atıyor. Baba üçüncüde saatine bakıyor.'],
      [N, 'Yine de bir saat sonra form dosyada. Ön ziyaret, gelecek hafta. Dr. Ali elini yüzüne götürüyor. “Toz” diyor. Avluda toz yok.']],
      next: 'd3' },

    d3: { set: 'sariyer_barinak', mood: 'gece', on: ['ali', 'tolga'], lines: [
      [N, 'Akşam. Barınağın avlusu. Köpekler susmuş. Ağacın altında bir bank. Dr. Ali, sen. Bir termos çay.'],
      [N, 'Avlunun kapısında bir araba. Tolga iniyor. Sivil. Burnunda mendil. Barınağa bakıyor. Yüz kedi. Bir adım geri atıyor.', 'tolga_anlat'],
      ['tolga', 'Hapşu! Pire Necmi’nin adresini buldum. Rumelifeneri’nde eski bir taş ev. Mahzenli. Yarın sabah. Ama bir fikrim var. Yem.', 'tolga_anlat'],
      [N, 'Avlunun kapısında bir araba. Tolga. Sivil, burnunda mendil. “Bot kontrolü dedin” diyor. “Ben de barınak kontrolüne geldim.”', '!tolga_anlat'],
      [N, 'Dr. Ali Kar’ın kafesine bakıyor. Beyaz. Bir göz mavi, bir göz kehribar. Sultan’ın ikizi.']],
      next: 'g4yem' },

    // Uzun karşılıklı konuşma: avluda üç kişi, bir kedi. d3’ün kararı burada.
    g4yem: { set: 'sariyer_barinak', mood: 'gece', on: ['ali', 'tolga', 'fikriye'],
      tepki: [{ satir: 7, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Travma o.' }, { t: '(Kar’a bak)', y: 0 }, { t: 'Konuya dön Tolga.', y: -1, cevap: 'Döndüm. Hapşu.' }] }], lines: [
      [N, 'Fikriye Teyze avlunun öbür ucundan geliyor. Torbası boş. Akşama kadar kalmış, kırk kutuyu kırk kafese dağıtmış.'],
      ['ali', 'Bir fikrim var. Belki kötü. Kar Sultan’a çok benziyor.'],
      ['ali', 'Kaçıranlara bir Sultan göstersek? “Sultan eve döndü” desek? Panik yaparlar. Hata yaparlar.'],
      ['tolga', 'Sahte kedi. Hapşu. Savcılığa ne yazarım? “Şüpheliler ikiz kediyle kandırıldı” mı?'],
      ['fikriye', 'Kızımı yem mi yapacaksınız? İki yıl önce Kilyos’ta ben yakaladım onu. Kollarım çizik içinde kaldı.'],
      ['ali', 'Yem değil abla. Rol. Kısa bir rol. Sonra ev.'],
      ['fikriye', 'Senin rolün de kısaydı. Üç yıldır bu barınaktasın.'],
      ['tolga', 'Kedi oyuncu olur mu? Teyzemin kedisi kameraya bakınca kusardı.'],
      [N, 'Dr. Ali Tolga’ya bakıyor. Fikriye Teyze Tolga’ya bakıyor. Tolga mendiline bakıyor.'],
      ['ali', 'Dosyasına “seçici” yazmıştım. Seçici kedi kameraya bakar. Bakmak istediği yere.', 'g4_kar_dosya'],
      ['ali', 'Kâğıdını bulamadın ama ben bilirim. Kar kameraya bakmaz. Kameraya bakanı süzer.', 'g4_dosya_yok'],
      ['fikriye', 'Bir yalıya girerse bir daha çıkmaz. Çıkmazsa iyi. Ama girmesi için bir yalan lazım.'],
      [N, 'Kar kafesten bakıyor. Kocaman gözlerle. Üçü de sana dönüyor. Avluda bir köpek bile susuyor.']],
      ipucu: 'Bir sokak kedisini bir kraliçenin yerine koymak bir tuzak olur. Ama bir kediyi bir oyuna koymak da bir şeydir.',
      choices: [
        { t: '“Yapalım. Kar’ı yalıya götürelim. Fotoğrafını paylaşalım.”', to: 'd3b', set: 'kar_yem', guven: { takip: +1 }, adim: 'k4_yan.yem' },
        { t: '“Kar bir oyuncak değil. Başka bir yol bulalım.”', to: 'd3b', set: 'kar_hayir', guven: { ali: +2 }, adim: 'k4_yan.yem' }] },

    d3b: { set: 'sariyer_barinak', mood: 'gece', on: ['ali'], lines: [
      [N, 'Dr. Ali kafesi açıyor. Kar’ı kucağına alıyor. Bir taşıma çantası. Kar itiraz etmiyor. Çantanın içinde sana bakıyor. Bir sokak kedisi bir yalıya gidiyor.', 'kar_yem'],
      ['ali', 'Bir şartım var. İşi bitince Kar’ı sahiplenecek bir ev. Gerçek bir ev. Yoksa getirmem.', 'kar_yem'],
      [N, 'Dr. Ali başını sallıyor. Kafesi kapatıyor. Kar’ın başını okşuyor parmaklıkların arasından. “Haklısın” diyor. “Yorgunluktan saçmaladım.” Sana bakıyor. “Ama iyi ki saçmaladım. Hayır dediğin için.”', 'kar_hayir'],
      [N, 'Telefonun titriyor. Nihat Bey. Hiç aramaz. Arıyor. Sesi titrek.'],
      [N, 'Nihat Bey’in sesi: “Begüm Hanım geldi. Paris’ten. Habersiz. Salonda sizi bekliyor. Bir de Can Bey’i soruyor.”']],
      next: 'd3c' },

    d3c: { set: 'sariyer_barinak', mood: 'gece', on: ['ali'], lines: [
      [N, 'Barınağın kapısında Hatice. Kaz. Karanlıkta beyaz bir gölge. Minibüse doğru yürüyorsun, Hatice arkandan geliyor. Bir adım geride. Bu sefer paçanı çekmiyor. Sadece yürüyor.'],
      [N, 'Hatice’nin gagasında bir simit kırıntısı. Sabahki simit. Bütün gün saklamış.', 'g4_kaz_simit'],
      [N, 'Hatice sana bir kere tıslıyor. Kısa. Bir selam gibi. Sabahki dersin devamı.', 'g4_kaz_tisla'],
      [N, 'Hatice yanından geçerken etrafında bir tur atıyor. Sabahki taş heykeli hatırlıyor. Kıpırdamıyorsun yine.', 'g4_kaz_don'],
      [N, 'Kar’ın taşıma çantası Dr. Ali’nin elinde. Kar içinde, ön kapağın ızgarasından bakıyor. Barınağa. Kafeslere. Kaptan’a. Kaptan çantanın önüne oturuyor. Kuyruğunu sallamıyor. Bir veda gibi.', 'kar_yem'],
      [N, 'Kar kafesinde. Battaniyesi yeni. Dr. Ali kafesin kapısına küçük bir kâğıt yapıştırıyor. “Kar · ev arıyor · seçici.” Kaptan kafesin önüne yatıyor. Nöbet tutar gibi.', 'kar_hayir'],
      [N, 'Dr. Ali minibüsün anahtarını çeviriyor. Motor bir öksürüyor. Bir daha. Üçüncüde çalışıyor. “Bu minibüs de barınaktan” diyor. “Kimse sahiplenmedi. Ben sahiplendim.”'],
      [N, 'Hatice kapıda duruyor. Minibüs uzaklaşırken bir kere bağırıyor. Uzun, kızgın, kaz sesi. Dr. Ali aynadan bakıyor. “Seni sevdi” diyor. “Hatice kimseye bağırmaz. Sadece sevdiklerine.”']],
      next: 'd3x' },

    d3x: { set: 'sokak', mood: 'gece', on: ['ali'], lines: [
      [N, 'Barınağın minibüsü. Eski, beyaz, kapısında bir pati izi. Dr. Ali direksiyonda. Seni yalıya bırakıyor. Orman yolu. Karanlık.'],
      [N, 'Radyo. Tek bir kanal çekiyor. Eski şarkılar. Dr. Ali eşlik ediyor. Kötü. Çok kötü. Kendisi de biliyor. Gülüyor.'],
      ['ali', 'Barınaktaki köpekler şarkı söylediğimde susar. Ya beğeniyorlar ya korkuyorlar.'],
      [N, 'Bir viraj. Farlarda bir tilki. Dr. Ali frene basıyor. Tilki bakıyor. Gidiyor. Dr. Ali bir şey diyor, kendi kendine: “Sağlıklı. Kuyruğu dolgun.” Veteriner gözü.'],
      [N, 'Yalının kapısı. Dr. Ali motoru kapatmıyor. Bir an. Sana bakıyor. “Yarın da gel” diyor. “Sultan için değil. Kaptan seni sevdi.” Kaptan arka koltukta değil. Barınakta. Ama Dr. Ali öyle diyor.'],
      [N, 'Minibüsün torpidosunda bir defter. Dr. Ali’nin. Açık. Her sayfada bir hayvan adı ve bir tarih. “Kaptan, geldi.” “Şimşek, geldi.” “Hatice, geldi, kimseyi ısırmadı, yalan.” Bugünün sayfasında: “Kar, geldi.” Altında boşluk.'],
      [N, 'Dr. Ali defteri görüyor. Kapatıyor. “Gidenleri de yazıyorum” diyor. “Sahiplenilenleri. Arka sayfalarda. Arka sayfalar daha az.” Vitesi değiştiriyor. Minibüs bir inilti çıkarıyor.']],
      next: 'd3y' },

    d3y: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Yalının kapısı. Demir kapının önünde üç araba. Kameralar. Flaşlar. Bir mikrofon. Paparazzi.'],
      [N, 'Bir muhabir seni görüyor. Koşuyor. “Bakıcı siz misiniz? Begüm Hanım neden habersiz döndü? Sultan nerede? Neden üç gündür fotoğraf yok?”'],
      [N, 'Telefonuna bakıyorsun. Lara’nın hesabı. Bir hikâye. Yarım saat önce. Havalimanı. Begüm Hanım güneş gözlüğüyle. Başlık: “Kraliçe döndü. Ama Sultan nerede? 👀”', 'lara_sus'],
      [N, 'Telefonuna bakıyorsun. Lara’dan bir mesaj. Yarım saat önce. “Havalimanında paparazziler Begüm’ü gördü. Ben paylaşmadım. Ama başkası paylaştı. Kapında kalabalık var. Arka kapıdan gir.”', 'lara_ortak'],
      [N, 'Kapının yanındaki hoparlör cızırdıyor. Nihat Bey’in sesi: “Bakıcı. İskele kapısından buyurun. Ayakkabılarınızı çıkarınız.”'],
      [N, 'Muhabirin mikrofonu yüzüne uzanıyor. Hiçbir şey demeden yürüyorsun. Duvarın dibinden, iskeleye. Arkanda flaşlar. Bir flaş bir ağacın dalında bir şeyi aydınlatıyor. Bir kamera. Küçük, siyah. Ağaca bağlı. Yalının kapısına bakan.']],
      next: 'd3z' },

    d3z: { set: 'iskele', mood: 'gece', on: ['nihat'], lines: [
      [N, 'İskele kapısı. Nihat Bey bir fenerle bekliyor. Eldivenli. Bir eli fenerde, öbür eli arkasında. Seni görünce feneri yere doğru çeviriyor. Basamakları göstermek için.'],
      [N, '“Hanımefendi salonda” diyor. Sesi alçak. “Bir şey bilmeniz lazım. Hanımefendi ağlarsa ıhlamur. Bağırırsa Mozart. Sessiz kalırsa hiçbir şey. Sessiz kalırsa çok kötü.”'],
      [N, '“Şimdi ne yapıyor?” diyorsun. Nihat Bey bir an düşünüyor. “Üçünü sırayla” diyor. “Ihlamuru demledim. Mozart’ı açtım. Sessizliğe bir şey yapamıyorum.”'],
      [N, 'Fenerin ışığı Nihat Bey’in ayakkabılarına düşüyor. Rugan. Burunları ıslak. Paçasında ince bir kum. Ceketinden bir koku geliyor. Ton balığı. Japon. Nihat Bey feneri hemen kaldırıyor.'],
      [N, '“Buyurun” diyor. “Ayakkabılarınız.” Merdivenin başında duruyor. Bir an. Sanki bir şey söyleyecek. Söylemiyor. Kapıyı açıyor. İçeriden Mozart. Yüksek. Ağlamaklı bir keman.']],
      next: 'd4' },

    d4: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Yalı. Gece on. Salonda bavullar. Altı tane. Louis Vuitton. Bir de bir şapka kutusu. Paris’ten.'],
      [N, 'Begüm Hanım Sultan’ın portresinin önünde. Paltosunu çıkarmamış. Gözlükleri yok. Gözleri kırmızı. Elinde Sultan’ın tasması. Altın, taşlı. Pervazda bulmuşlar.'],
      [N, 'Nihat Bey kapının yanında. Dimdik. Eldivenli. Bir heykel.'],
      ['begum', 'Üç gün. Üç gün Paris’te uyumadım. Defileyi kaçırdım. Kırk yılda ilk defa. Sultan benim her şeyim. Kocam öldüğünde Sultan vardı. Kızım konuşmadığında Sultan vardı.'],
      ['begum', 'Sana bir kedi emanet ettim. Kırk madde yazdım. Ve sen... ve sen...'],
      [N, 'Begüm Hanım ağlıyor. Sessizce değil. Bir opera gibi. Nihat Bey bir mendil uzatıyor. Begüm Hanım alıyor. Ağlamaya devam ediyor.'],
      [N, 'Sonra duruyor. Sana bakıyor. Bir soru. Tek bir soru.'],
      ['begum', 'Can nerede? Can’ı aradım. Açmıyor. İzmir’e gitmiş dediler. Can İzmir’de kimseyi tanımaz.']],
      ipucu: 'Begüm Hanım’a gerçeği söylemek onun yeğenini suçlamak demek. Saklamak onu bir yalanın içinde bırakmak.',
      choices: [
        { t: 'Gerçeği söyle. Bot, saat, kasket, iPhone. Hepsini.', to: 'd4b', set: 'begum_durust', guven: { begum: -1, takip: +1 } },
        { t: '“Özür dilerim. Benim hatam. Bulacağım. Söz.”', to: 'd4b', set: 'begum_ozur', guven: { begum: +2 } }] },

    d4b: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], son: true, lines: [
      [N, 'Söylüyorsun. Begüm Hanım dinliyor. Yüzü değişmiyor. Bitince bir süre bir şey demiyor. Sonra gülüyor. Acı acı.', 'begum_durust'],
      ['begum', 'Can mı? Can mı? Ben onu büyüttüm. Annesi öldüğünde sekiz yaşındaydı. Sultan’dan önce Can vardı. Can benim Sultan’ımdı. Hayır. Hayır. Yanılıyorsun.', 'begum_durust'],
      [N, 'Begüm Hanım tasmayı göğsüne bastırıyor. Başını sallıyor. “Söz” diyor. “Bir söz bir şeydir. Kocam da söz verirdi. Tutmazdı. Sen tut.” Sonra Nihat Bey’e dönüyor. “Nihat, Can’ı bul. Bir de bu gece Sultan’ın mamasını hazırla. Dönerse aç olmasın.”', 'begum_ozur'],
      [N, 'Nihat Bey başını eğiyor. Yirmi derece. Mutfağa gidiyor. Bir dolap. Bir kâse. Porselen. Altın şeritli.'],
      [N, 'Begüm Hanım bavullarının arasına oturuyor. Paltosuyla. Sultan’ın boş yatağına bakıyor. İpek yastık. Bir tüy var üstünde. Beyaz.'],
      [N, 'Telefonun titriyor. Bir DM. “sultan_bizde_72”: “Madam döndü. Hoş geldin madam. Yarın akşam sekiz. İki milyon. Yoksa Sultan uzun bir yolculuğa çıkar. Çok uzun.”'],
      [N, 'Bir fotoğraf daha. Sultan’ın kafesi. Kafesin üstünde bir kâğıt. Bir etiket. Havayolu kargo etiketi. Varış: “DXB.”']],
      gelecek: 'Pire Necmi: Rumelifeneri’nde taş bir ev, bir mahzen dolusu kiralık kedi, kasketli bir hırsızın itirafı ve bir sokak ikizinin büyük rolü.' }
  }
};
