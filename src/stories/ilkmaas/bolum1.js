import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 1: "Seksen Altı Basamak"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ev (Kurtuluş'taki ev; gece odan da burada), sokak (Karaköy, gündüz), ofis (ofis), kafe (Köşe Kahve).
// KARAKTERLER (index.js cast): anne, baba, defne, nurten, kaan, tolga, selma, arda.
// Ölçerler: kaan, arda (kalp), defne, anne (güven).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   kpss_canta / kpss_birak / kpss_baba       annenin koyduğu KPSS kitabı
//   merdiven_yaris / merdiven_birlikte / merdiven_once   Defne'yle merdivende
//   nurten_dinle / nurten_lokum / nurten_kaan  Nurten Abla'nın ilk dedikodusu
//   slogan_cesur / slogan_guvenli / slogan_ortak   Kaan'ın çay ocağı sınavı
//   kaan_itiraz / kaan_kabul / kaan_saka       kırmızı kaleme tepki
//   ogle_tolga / ogle_defne / ogle_kedi        öğle arası
//   arda_konus / arda_tanimaz / arda_kac       eski sevgiliyle ilk karşılaşma
//   gec_kal / eve_git                          ilk akşam
//   mezarlik_ac / mezarlik_sor / mezarlik_birak  (gec_kal) Kaan'ın çekmecesi
//   anneye_durust / anneye_yalan / anneye_sus  deneme süresini anneye söyledin mi

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR: g1soguk soğuk açılış (Kaan'ın çekmecesi, gece) -> a0 · a1 süreli karar (merdiven; varsayılan: önden buyur)
//   g1ara öğleden sonra ofisi tanı (ara; ofis plakası) · g1defne fotokopi başında Defne (uzun konuşma) · g1arda Arda'yla yazışma (sohbet)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g1_defne_ortak / g1_defne_rakip / g1_defne_saka
export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'i1_ilk', ad: 'İlk günü atlat', alt: 'Seksen altı basamak, iki stajyer, bir kadro. Annen de hâlâ KPSS diyor.',
      adimlar: [{ id: 'merdiven', ad: 'Defne’yle merdiveni birlikte çık' }, { id: 'slogan', ad: 'Kaan’ın sınavında cesur ol' }, { id: 'ofis', ad: 'Ofisi tanı' },
        { id: 'defne', ad: 'Defne’yle anlaş' }, { id: 'anne', ad: 'Annene doğruyu söyle' }], gerek: 3,
      odul: { guven: { anne: +1 }, not: 'Annen sana daha çok güveniyor · ipucu: Kaan’ın alt çekmecesi hiç boşalmıyor.' } },
    { id: 'i1_yan', ad: 'Tilki', yan: true, alt: 'Arda hâlâ tilki çiziyor.',
      adimlar: [{ id: 'arda', ad: 'Arda’yla yazış' }],
      odul: { not: 'Arda bir tilki çizdi. Tilkinin elinde bir çay bardağı var.' } }],
  nodes: {
    g1soguk: { set: 'ofis', mood: 'gece', soguk: true, lines: [
      [N, 'Gece. Boş bir ajans. Bir masa lambası, bir kedi, bir alt çekmece.'],
      [N, 'Çekmece açılıyor. İçinde yüzlerce kâğıt, hepsinin üstünde kırmızı kalemle tek kelime: “Satmaz.”'],
      [N, 'Bir el o kâğıtları atmıyor. Yıllardır atmıyor.'],
      [N, 'O çekmeceye bir gün senin kâğıdın da girecek. Ama önce seksen altı basamak çıkman gerekiyor.']],
      next: 'a0' },

    // Mini oyun (ara): öğleden sonra ofisi tanı.
    g1ara: { set: 'ofis', lines: [
      [N, 'Öğle arasından dönüyorsun. Kaan camlı odada telefonda. Nurten Abla hesap makinesinde. Ofis bir dakikalığına seni görmüyor.'],
      [N, 'İlk gün kural şu: masana oturmadan önce ofisi tanı. Kimin neyi nereye sakladığını bil.']],
      ipucu: 'Bu ofiste herkes bir şeyi saklıyor. Ama saklama yerleri hep aynı: saksı, kolon, cam.',
      oyun: { tur: 'ara', soru: 'Ofisi tanı. Bu ajansın sırları nerede?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'buyuk_saksi', ad: 'Büyük saksının arkası', t: 'Saksının arkasına sıkıştırılmış buruşuk kâğıtlar. Hepsinde kırmızı kalemle tek kelime: “Satmaz.” Kaan’ın el yazısı.' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Kolona bantlanmış çay listesi: “Pazartesi Tolga, salı Tolga, çarşamba Tolga.” Tolga kendini mi yazmış, ceza mı yemiş?' },
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', t: 'Camın köşesinde bir post-it: “Çay Ocağı – pazartesi sunum.” Altına küçücük harflerle: “Allah yardımcımız olsun.”' },
          { yer: 'saksi', ad: 'Pencere önündeki saksı', bos: true, t: 'Saksıda bir kaktüs. Üstünde not: “Sulamayın. Ciddiyim. Nurten.” Kaktüsün de bir müdürü var.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Karaköy’ün çatıları. Bir martı sana bakıyor. Martı da deneme süresinde gibi.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda kedi tüyü. Brif burada yaşıyor. Siz misafirsiniz.' }],
        sonucMetni: { tamam: 'Buruşuk kâğıtlar, Tolga’nın çay cezası, pazartesi sunumu. Ofisin haritası kafanda.', eksik: 'Brif ayağına sürtünüyor. Bugünlük öğrendiğin tek şey: kedi senden önce gelmiş.' } },
      choices: [
        { t: 'Ofisi tanıdın.', to: 'g1defne', sonuc: 'tamam', adim: 'i1_ilk.ofis' },
        { t: 'Masana döndün.', to: 'g1defne' }] },

    // Uzun, karşılıklı konuşma: fotokopi başında Defne.
    g1defne: { set: 'ofis', on: ['defne'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme! Ciddiyim. Termos benim duygusal desteğim.' }, { t: '(gülümse)', y: 0 }, { t: 'Biraz abartı.', y: -1, ifade: 'saskin', cevap: 'Abartı değil, hazırlık. Annem öyle der.' }] },
      { satir: 9, secenekler: [{ t: 'Ben de.', y: 1, cevap: 'Bak. Ortak noktamız var. Kötü bir başlangıç değil.' }, { t: '(sus)', y: 0 }, { t: 'Benim annem daha kötü.', y: -1, cevap: 'Yarışmayalım. Bu konuda kimse kazanamaz.' }] }],
      lines: [
      [N, 'Fotokopi makinesi bir sayfa yutuyor, geri vermiyor. Defne makineye bakıyor, makine Defne’ye. Sen yanlarına geliyorsun.'],
      ['defne', 'Yutmadı, saklıyor. Bu ofiste her şey bir şey saklıyor.'],
      [N, '“Termosunu da mı saklıyorsun?” diyorsun. Termos sabahtan beri kolunun altında.'],
      ['defne', 'Termosla gelmeyen stajyer ilk hafta düşer. İnternette okudum. Kadıköy’den sekiz durak, ılık çay.'],
      [N, 'Makinenin kapağını açıp sıkışan kâğıdı çekiyorsun. Kâğıt Kaan’ın yarım bir taslağı. Defne’yle aynı anda okuyorsunuz.'],
      ['defne', 'Okumadık. Hiçbir şey görmedik. Kural bir.'],
      [N, '“Kural iki?” diyorsun.'],
      ['defne', 'Kural iki, birbirimizin ayağına basmayacağız. Üç ay. Kim kazanırsa kazansın, temiz kazanacak.'],
      [N, '“Annene ne dedin?” diye soruyorsun. “Deneme süresini.”'],
      ['defne', 'Hiçbir şey. Annem kadrolu sanıyor. Akşam yemeğinde Kaan’ın adını tekrar ediyor, ezberlesin diye.'],
      [N, 'Fotokopi makinesi kendi kendine bir sayfa basıyor. Boş sayfa. İkiniz de gülüyorsunuz. Gülmek iyi geliyor.'],
      ['defne', 'Peki biz ne olacağız? Rakip mi, ortak mı? Söyle, ona göre termosu paylaşırım.'],
      [N, 'Defne termosun kapağını açıp bekliyor. Buhar ikinizin arasında yükseliyor.']],
      ipucu: 'Defne bir cevap bekliyor ama asıl cevabı üç ay sonra verilecek. Şimdiki sözün yalnızca termosu belirler.',
      choices: [
        { t: '“Ortağız. Ama kadro meselesinde değil, çay meselesinde.”', to: 'g1defne2', set: 'g1_defne_ortak', guven: { defne: +1 }, adim: 'i1_ilk.defne' },
        { t: '“Rakibiz. Temiz rakip. Termos ayrı.”', to: 'g1defne2', set: 'g1_defne_rakip' },
        { t: '“Fotokopi makinesinin tarafındayım.”', to: 'g1defne2', set: 'g1_defne_saka', adim: 'i1_ilk.defne' }] },

    g1defne2: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Defne termosun kapağına çay döküp uzatıyor. Ilık. Kadıköy’den sekiz durak ılık.', 'g1_defne_ortak'],
      ['defne', 'Çay ortaklığı. Hukuken bağlayıcı değil. Ama manevi.', 'g1_defne_ortak'],
      ['defne', 'Tamam. Temiz rakip. Dürüst olduğun için bir yudum veriyorum. Bir yudum.', 'g1_defne_rakip'],
      [N, 'Bir yudum. Gerçekten bir yudum. Defne kapağı geri alıp kendisi içiyor.', 'g1_defne_rakip'],
      [N, 'Defne kahkahayı basıyor. Fotokopi makinesi buna bir sayfa daha basarak cevap veriyor.', 'g1_defne_saka'],
      ['defne', 'Makine de seni seçti. İkiniz kadroya girin, ben termosla giderim.', 'g1_defne_saka'],
      [N, 'Kaan camlı odadan çıkıyor. İkiniz aynı anda masanıza dönüyorsunuz. Fotokopi makinesi susuyor.']],
      next: 'a6c' },

    // Mini oyun (sohbet): gece Arda yazıyor.
    g1arda: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefon titriyor. Kayıtlı değil ama numarayı ezbere biliyorsun. Üç yıldır silmeye uğraştığın bir numara.']],
      ipucu: 'Arda eskiden de kısa yazardı ve her mesajın sonuna bir çizim koyardı.',
      oyun: { tur: 'sohbet', kim: 'arda', soru: 'Arda yazıyor. Bugün Köşe Kahve’de karşılaştınız.', akis: [
        ['arda', 'hâlâ tilki çiziyorum. haklısın', 'arda_konus'],
        ['arda', 'tanışıyor muyuz ha. tamam. merhaba, ben arda', 'arda_tanimaz'],
        ['arda', 'geç kalıyordun. yetiştin mi', 'arda_kac'],
        { secenek: [
          { t: 'Yetiştim. Seksen altı basamak.', y: 1, cevap: [['arda', 'asansör yok mu'], ['arda', 'karaköy. tabii yok']] },
          { t: 'Numaramı kimden aldın?', y: -1, cevap: [['arda', 'aynı numara. sen değiştirmedin']] },
          { t: 'Merhaba Arda.', y: 0, cevap: [['arda', 'merhaba']] }] },
        ['arda', 'yeni işin hayırlı olsun. kavanoz reklam. adı güzel'],
        { secenek: [
          { t: 'Sen ne zamandır Köşe Kahve’desin?', y: 1, cevap: [['arda', 'iki ay. sabahları çay, akşamları çizim'], ['arda', 'karşı binada çalıştığını bilmiyordum. yemin ederim']] },
          { t: 'Sağ ol. Kapatıyorum.', y: -1, cevap: [['arda', 'tamam']] },
          { t: 'Adı güzel, kendisi merdiven.', y: 0, cevap: [['arda', 'hahaha'], ['arda', 'bunu çizeceğim']] }] },
        ['arda', 'iyi geceler. yarın çay benden'],
        { secenek: [
          { t: 'Bakarız.', y: 0, cevap: [['arda', 'bakarız iyidir. hayır değil']] },
          { t: 'İyi geceler.', y: 1, cevap: [['arda', 'bir tilki çizimi gönderdi']] }] }],
        sonucMetni: { iyi: 'Ekranda bir tilki. Elinde minicik bir çay bardağı. Gülümsemiyorsun. Gülümsüyorsun.', orta: 'Konuşma bitiyor. Numara hâlâ kayıtsız. Hâlâ ezberinde.', kotu: 'Mesajları siliyorsun. Numara hâlâ ezberinde.' } },
      choices: [
        { t: 'Arda’yla yazıştın.', to: 'a9', sonuc: 'iyi', adim: 'i1_yan.arda' },
        { t: 'Arda’yla kısa yazıştın.', to: 'a9' }] },
    a0: { set: 'ev', bolum: 'Bölüm 1 · Seksen Altı Basamak', on: ['anne', 'baba'], lines: [
      [N, 'Olay şu: bugün ilk iş günün. Karaköy’de Kavanoz Reklam’a stajyer olarak giriyorsun, üç ay deneme, sonunda iki stajyerden biri kadroya alınacak.'],
      [N, 'Ve annen daha sen ayakkabını bağlamadan KPSS kitabını çantana koymuş bile. Valla bu evde planlar senden önce uyanıyor.'],
      [N, 'Saat yedi. Çaydanlık ıslık çalıyor, radyo haber okuyor, Kurtuluş’taki dar koridorda herkes aynı telaşta.'],
      [N, 'Çantanın fermuarı yarı açık, içinden kocaman turuncu bir kitap bakıyor: Genel Kültur. Şapkası düşmüş. Genel kültür kitabı için güzel başlangıç, ne diyeyim.'],
      ['anne', 'Koydum, evet. Bakma öyle. Öğle arası boş durursun, iki test çözersin. Reklam dediğin bugün var, yarın yok, {evlat}.'],
      [N, 'Annen mutfak kapısında, elinde saklama kabı. Kapağa sarı not yapıştırmış: “Öğlen. Hepsini ye. Kimseye verme.” Yemek kabı değil, resmi tebligat abi.'],
      [N, 'Baban koltukta gazetesini katlıyor, emekli postacı titizliğiyle. Sana bakmıyor ama kulağı sende.'],
      ['anne', 'Dayın aradı dün. Tapuda bir sözleşmeli kadro açılacakmış. Sınav puanı yeterse konuşurmuş. Ben bir şey demiyorum, yalnızca söylüyorum.'],
      [N, 'Annenin “ben bir şey demiyorum”u bu evde hep uzun bir konuşmanın girişidir. Baban da biliyor, gazetenin arkasına biraz daha gömülüyor.'],
      ['baba', 'Bırak çocuğu hanım. İlk günü.'],
      ['anne', 'İlk günü diye söylüyorum ya. İlk gün insanın aklı açıktır.'],
      [N, 'Kabı sığdırmak için kitabı oynatman lazım. Annen bakıyor, baban bakmıyormuş gibi yapıyor, çaydanlık hâlâ ötüyor.'],
      [N, 'Kabul mailini dün gece on dört kere okudun, “deneme süresi üç ay” kısmını annene hiç söylemedin. Şimdi bu kitabı napıcaksın?']],
      ipucu: 'Bir kitap yalnızca bir kitap değil; bu evde bir söz. Kimin sözünü çantanda taşıyacağın akşam yemeğinde hatırlanacak.',
      choices: [
        { t: 'Kitabı çantada bırak. Annen rahat etsin.', to: 'a0b', set: 'kpss_canta', guven: { anne: +1 } },
        { t: 'Kitabı çıkarıp kibarca masaya koy.', to: 'a0b', set: 'kpss_birak', guven: { anne: -1 } },
        { t: 'Annen dönünce kitabı babanın gazetesinin altına kaydır.', to: 'a0b', set: 'kpss_baba' }] },

    a0b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kitap çantada kalıyor. Annen rahatlıyor, yanağını öpüyor, saçını düzeltiyor, sonra emin olmak için bir daha düzeltiyor.', 'kpss_canta'],
      ['anne', 'Aferin. Kimseye gösterme ama. Reklamcılar gülmesin sana.', 'kpss_canta'],
      [N, 'Kitabı masaya, ekmek sepetinin yanına koyuyorsun. Annen tek kelime etmeden çayını karıştırıyor. Kaşık bardağa üç kere çarpıyor. Bu evde üç çarpma, uzun bir nutuk demek.', 'kpss_birak'],
      ['anne', 'Peki. Masada dursun. Akşam gelince çözeriz.', 'kpss_birak'],
      [N, 'Annen mutfağa döner dönmez kitabı babanın gazetesinin altına kaydırıyorsun. Baban gazeteyi bir milim kaldırıp kitabı içeri alıyor, spor sayfasını açıyor. Kırk yıllık postacı, emanet nasıl alınır bilir.', 'kpss_baba'],
      [N, 'Çıkarken babanın bıyığının altında bir şey kıpırdıyor. Gülüyor yani. Baban gülmelerini bıyığının altında biriktirir.', 'kpss_baba'],
      [N, 'Annen kapıya kadar gelip ayakkabı bağcığını yeniden bağlıyor. Yirmi üç yaşındasın, ama onun için bugün hâlâ ilkokulun ilk günü.'],
      ['anne', 'Adını sorarlarsa tam söyle. Soyadını da. Patronun gözüne bak. Çok gülme, ciddiye almazlar. Az da gülme, kibirli sanarlar.'],
      ['baba', 'Gül. Ne kadar gülmek istersen o kadar gül.'],
      [N, 'Gazete kılını kıpırdatmıyor. Kapı kapanırken ikisi aynı anda “Hayırlı olsun” diyor. Provasız koro, kırk yıldır.'],
      [N, 'Merdivende telefon titriyor. Annen: “Kabı unutma.” Hemen ardından: “Kimseye verme.” Dolmaların güvenlik protokolü var anlaşılan.'],
      [N, 'Kapıcının kedisi sana bakıyor. Sanki o da biliyor: deneme üç ay, dolma altı tane.']],
      next: 'a1' },

    a1: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Karaköy, sabah sekiz. Martı, egzoz, simit kokusu. Haliç’ten gelen rüzgâr direkt enseye.'],
      [N, 'Herkesin elinde karton bardak, kulağında kulaklık. Kimse kimseye bakmıyor. Sen herkese bakıyorsun, ilk gün turist gibisin.'],
      [N, 'Vitrinde kendini görüyorsun: gömlek düz, saç annenin istediği gibi, çantanın sapında saklama kabı sallanıyor. Neyse, dolmalar da hava alsın.'],
      [N, 'Rıhtım Han: dört katlı, taş, kapısında 1911 yazıyor. Tabelalarda avukat, müşavir, dövmeci ve en üstte yepyeni: Kavanoz Reklam, Kat 4.'],
      [N, 'Asansörde sararmış bir kâğıt: “Bakımdadır. Mart 2019.” Yani abi, asansör yok. Hiç olmamış gibi yok.'],
      [N, 'Dört kat, asansör yok. İlk gün bacak antrenmanıyla başlıyor. Neyse, en azından sabah sporu bedava.'],
      [N, 'Merdivene adım atar atmaz arkadan hızlı topuk sesleri. Biri sana yetişiyor ve belli ki yetişmeyi seviyor.'],
      ['defne', 'Sen de Kavanoz’a mı? Stajyer? Ben de. Defne.'],
      [N, 'Defne elini uzatıyor, sıkışı kısa ve sert. At kuyruğu, çelik termos, cebinden taşan renk renk yapışkan notlar. Yürüyen kırtasiye.'],
      ['defne', 'On dakika erken geldim. Sen de erkencisin. İyi. İkimizden biri kalacakmış, biliyorsun değil mi? Üç ay sonra.'],
      [N, 'Bunu hava durumu okur gibi söylüyor, gülümsüyor. Gülümseme gözlerine çıkmıyor, seni tartıyor.'],
      [N, 'Merdiven dar, basamakların ortası yüz yılda çukurlaşmış. Defne sana bakıyor, sen ona. İkiniz aynı anda bir adım atıyorsunuz.'],
      ['defne', 'Seksen altı basamak. Dün gelip saydım. Kim önce çıkarsa ilk kahveyi o seçer. Şaka. Ya da değil.']],
      sure: 7,
      ipucu: 'Bu merdiven üç ay boyunca her sabah orada olacak. Defne de.',
      choices: [
        { t: 'Koş. Bir basamak bile verme.', to: 'a1b', set: 'merdiven_yaris', guven: { defne: -1 } },
        { t: '“Yarışmayalım. Birlikte çıkalım, nefesimiz kalsın.”', to: 'a1b', set: 'merdiven_birlikte', guven: { defne: +1 }, adim: 'i1_ilk.merdiven' },
        { t: 'Kenara çekil. “Buyur, önden.”', to: 'a1b', set: 'merdiven_once', varsayilan: true }] },

    a1b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Koşuyorsun. Defne bir an şaşırıyor, sonra o da basıyor. Ellinci basamakta bacakların yanıyor. İlk iş gününe kardiyoyla başlamak kimsenin planında yoktu.', 'merdiven_yaris'],
      [N, 'Dördüncü kata bir adım önde varıyorsun. Defne nefes nefese ama gülüyor. Bu sefer gerçekten gülüyor, sonra hemen ciddileşiyor.', 'merdiven_yaris'],
      ['defne', 'Tamam. Bir sıfır. Not ediyorum.', 'merdiven_yaris'],
      [N, 'Sarı bir nota bir şey yazıp termosuna yapıştırıyor. Göremiyorsun. Ama skor tuttuğu kesin.', 'merdiven_yaris'],
      [N, 'Yan yana çıkıyorsunuz, omuzlar arada değiyor. Defne her kattaki tabelayı okuyor, sanki sonra sınavı varmış gibi.', 'merdiven_birlikte'],
      ['defne', 'Babam eczacı. Annem de. Ben bu işe girince ikisi de üç gün konuşmadı. Seninkiler?', 'merdiven_birlikte'],
      [N, 'Daha cevap veremeden dördüncü kattasınız. Defne pembe bir not uzatıyor. Tek kelime: “Ortak?”', 'merdiven_birlikte'],
      [N, 'Kenara çekiliyorsun. Defne teşekkür bile etmeden ikişer ikişer çıkıyor, topuk sesleri yukarıda kayboluyor.', 'merdiven_once'],
      [N, 'Sen yavaş çıkıyorsun. Vardığında Defne çoktan kapıda, termostan çay içiyor. Asansörle çıkmış gibi taze, ama asansör yok.', 'merdiven_once'],
      ['defne', 'Teşekkürler. Ama bir dahakine verme. Kibarlık burada not almaz.', 'merdiven_once'],
      [N, 'Mavi boyalı bir kapı, üstünde kavanoz çıkartması. İtiyorsun. Kahve, toz ve yeni basılmış kâğıt kokusu. Reklamcılık buymuş demek.']],
      next: 'a2' },

    a2: { set: 'ofis', on: ['nurten', 'defne'], lines: [
      [N, 'İlk gördüğün şey kavanoz. Resepsiyonda kafa büyüklüğünde cam bir kavanoz, içi yüzlerce katlanmış kâğıtla dolu.'],
      [N, 'Tabelası: “Fikir Kavanozu. Aklına geleni yaz, at. Kimse okumayacak. Ya da herkes okuyacak.” Rahatlatıcı mı tehdit mi, belli değil.'],
      [N, 'Ofis tek ve uzun bir oda, duvarlar çıplak taş, camdan Haliç ve Galata Köprüsü. Masalar ortak. Saklanacak köşe yok.'],
      [N, 'Masaların arasında herkes ayakta kahve içiyor, kimse kimseye “hoş geldin” demiyor. Olay şu: burada iki stajyer bir koltuk için yarışacak ve bunu herkes biliyor.'],
      [N, 'Köşedeki yazıcının üstünde gri, tombul bir kedi uyuyor, kuyruğu kâğıt çıkışından sarkıyor. Bir gözünü açıyor, sizi önemsiz buluyor, kapatıyor.'],
      ['nurten', 'O Brif. Ofisin kedisi. Yazıcı ısınınca üstüne yatar. Bir şey basacaksanız önce onu kaldırın, yoksa çıktınız tüylü çıkar. Hoş geldiniz çocuklar, ben Nurten. Muhasebe. Abla deyin.'],
      [N, 'Nurten Abla’nın masası tam kapının dibinde, herkes önünden geçmek zorunda. Burnunun ucunda gözlük, elde örülmüş kırmızı yelek, masada bir kutu gül lokumu.'],
      ['nurten', 'İmzalanacak bir dünya kâğıt var. Sigorta, banka, gizlilik sözleşmesi. Gizlilik sözleşmesini iki kez imzalayın. Burada gizli bir şey kalmaz ama sözleşme kalır.'],
      [N, 'Kâğıtları imzalarken Nurten Abla lokum kutusunu sana itiyor, sesini alçaltıyor. Defne öbür masada kâğıtlarına dalmış. Ya da dalmış gibi yapıyor.'],
      ['nurten', 'Ben bir şey demiyorum ama... Geçen yılki stajyer ağlayarak çıktı. Kaan Bey yüzünden. Kırmızı kalemle sloganının üstünü çizdi, altına “Bunu annen bile almaz” yazdı. Kız o kâğıdı çerçevelemiş, diyorlar.'],
      [N, 'Lokumu ağzına atıyor, pudra şekeri yeleğe yağıyor. Gözü kapıda. Merdivenden ağır adımlar geliyor.'],
      ['nurten', 'Daha neler biliyorum, neler. Ama sen yenisin, bunlar sana ağır gelir. Ya da gelmez. Bilmiyorum. Lokum al.']],
      ipucu: 'Nurten Abla’nın bildikleri bir gün işine yarayabilir. Ya da bildiğin şeyler onun işine.',
      choices: [
        { t: 'Bir lokum al ve dinle. “Neler biliyorsun, anlat.”', to: 'a2b', set: 'nurten_dinle' },
        { t: 'Lokumu al ama konuyu kibarca kapat.', to: 'a2b', set: 'nurten_lokum', guven: { defne: +1 } },
        { t: '“Kaan Bey nasıl biri? Gerçekten.”', to: 'a2b', set: 'nurten_kaan', guven: { kaan: +1 } }] },

    a2b: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      [N, 'Nurten Abla iskemlesini yaklaştırıyor. Öbür masada Defne’nin kalemi duruyor. Demek dinliyormuş.', 'nurten_dinle'],
      ['nurten', 'Selma Hanım kurdu burayı. Yirmi beş yıl önce, iki masayla. Ben üçüncü masaydım. Tolga on dört yıldır burada. Kaan Bey geçen yıl grup başkanı oldu. Tolga’nın üstüne. Ben bir şey demiyorum.', 'nurten_dinle'],
      ['nurten', 'Bir de herkesin maaşını bilirim. Kimseye söylemem. Ama bilirim.', 'nurten_dinle'],
      [N, 'Lokumu alıp teşekkür ediyorsun, kâğıtlarına dönüyorsun. Nurten Abla omuz silkiyor ama kutuyu kapatmıyor. Dedikodu da lokum da bekler.', 'nurten_lokum'],
      [N, 'Defne sana küçük bir baş selamı yolluyor. Dedikodudan uzak durduğunu not etti. Büyük ihtimalle sarı bir nota.', 'nurten_lokum'],
      ['nurten', 'Nasıl biri mi? Bir gün melek, bir gün kırmızı kalem. Ama bak sana bir şey söyleyeyim: o ağlayan stajyerin sloganını kimse hatırlamıyor. Kaan Bey hatırlıyor. Çekmecesinde saklıyor. Neden saklar insan beğenmediği şeyi?', 'nurten_kaan'],
      [N, 'Kapı açılıyor, önce simit kokusu giriyor, sonra elinde koca poşetle bir adam. Kırklarında, bıyıklı, gözleri gülüyor, ceketinin dirsekleri yamalı.'],
      ['tolga', 'Günaydın Kavanoz! Simit bendendir! Aa, yeni yüzler. Hoş geldiniz çıraklar. Ben Tolga. Metin yazarı. Burada en eski şeyim, kavanozdan sonra.'],
      [N, 'Tolga herkese simit dağıtıp kupasına çay dolduruyor. Kupada kocaman kırmızı harfler: DÜNYANIN EN İYİ ABİSİ. Simit dağıtan biri için haksız sayılmaz.'],
      [N, 'Kupanın kulpu kırılıp yapıştırılmış, dipte sarımsı bir iz var. Tolga kulptan değil, gövdeden tutuyor.'],
      ['tolga', 'Yeğenim aldı. On yaşındaydı. Ben de onu düşürdüm, ayıp ettim. Sonra bir akşam oturup yapıştırdım. Şimdi kulpundan tutmuyorum, saygımdan.'],
      [N, 'Kapı yeniden açılıyor ve bu sefer kimse günaydın demiyor. Bütün ofis bir anda dikleşiyor. Brif bile kulak kaldırıyor, ki o kedi depreme kalkmaz.']],
      next: 'a3' },

    a3: { set: 'ofis', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Kaan giriyor, kimseye bakmadan. Siyah ceket, siyah tişört, koltuk altında laptop, elinde karton bardak. Bardakta yazıyor: “Duble. Şekersiz. Konuşma.”'],
      [N, 'Otuz bir yaşında falan. Saçı dağınık ama o dağınıklık toplantıda onaylanmış gibi. Laptopu açıyor, ancak ondan sonra kafasını kaldırıyor.'],
      ['kaan', 'Stajyerler. İkiniz de. Gelin.'],
      [N, 'Defne yanında dimdik duruyor, sen de duruyorsun. Kimse oturmanızı söylemedi. Demek ayakta kalınıyor.'],
      [N, 'Masası pencerenin önünde, arkası ışık, yüzü karanlıkta kalıyor. Bilerek mi seçti bilmiyorsun ama sorgu odası etkisi tam olmuş.'],
      ['kaan', 'Kaan. Grup başkanı. Size ne öğretmem gerektiğini biliyorum, ne öğrenebileceğinizi bilmiyorum. Hadi öğrenelim.'],
      [N, 'Cebinden kırmızı bir keçeli kalem çıkarıp kapağını dişiyle açıyor. Kalemin sicili kabarık, her hâlinden belli.'],
      ['kaan', 'Mutfakta bir çay ocağı var. Kapağı kırık, düğmesi yapışık, bir gözü çalışmıyor. Bana o ocağı satın. On dakika. Bir cümle. Gidin.'],
      [N, 'Mutfak dar, ocak gerçekten dökülüyor: kapak kırık, düğmede yıllanmış çay lekesi. Ama demlik buharlanıyor ve mutfak mis gibi çay kokuyor. Ocak kendi reklamını yapıyor yani.'],
      [N, 'Defne arkandan girip yapışkan notlarını tezgâha diziyor. Sarı, pembe, mavi. Her birine bir kelime, hızlı hızlı.'],
      ['defne', 'Dokuz dakika kaldı. Ben “güvenilirlik” üstüne gidiyorum. Kırık ama çalışıyor. Sen?'],
      [N, 'Ocağa bakıyorsun: kırık, yapışık, yarım çalışıyor. Ama ofisteki herkes sabah önce buraya geliyor. Kafanda deli bir cümle var, arkasında daha güvenlisi sırada.'],
      [N, 'Defne’nin bir notu yere düşüyor. Mavi, üstünde “ortak” yazıyor. Defne eğilip almıyor.']],
      ipucu: 'Kaan cesareti mi sever, düzgünlüğü mü, yoksa takımı mı? Hangisini seçersen o gün kalemi o tarafa döner.',
      choices: [
        { t: 'Deli cümleyi yaz: “Bu ofiste kırık olmayan tek şey sabah çayı.”', to: 'a3b', set: 'slogan_cesur', guven: { kaan: +1 }, adim: 'i1_ilk.slogan' },
        { t: 'Güvenliyi yaz: “Yıllardır her sabah aynı sıcaklıkta.”', to: 'a3b', set: 'slogan_guvenli' },
        { t: 'Yerdeki mavi notu al. Defne’ye uzat: “Birlikte yazalım.”', to: 'a3b', set: 'slogan_ortak', guven: { defne: +1, kaan: -1 }, adim: 'i1_ilk.slogan' }] },

    a3b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'On dakika bitiyor, ikiniz Kaan’ın masasındasınız. Kaan kâğıtları ışığa tutuyor, sahte para arıyormuş gibi.'],
      [N, 'Senin kâğıtta tek cümle: “Bu ofiste kırık olmayan tek şey sabah çayı.” Kaan’ın kaşı bir milim kalkıyor. Arkadan bir kıkırtı geliyor, Tolga.', 'slogan_cesur'],
      ['kaan', 'Ofise hakaret ederek ocak satıyorsun. Cesur. Biraz kaba. Ama aklımda kaldı. Bu iyi bir şey mi bilmiyorum.', 'slogan_cesur'],
      [N, 'Senin kâğıtta düzgün, temiz bir cümle: “Yıllardır her sabah aynı sıcaklıkta.” Kaan başını yana eğiyor. Beğenmedi, belli.', 'slogan_guvenli'],
      ['kaan', 'Doğru. Düzgün. Bir sigorta şirketi bunu çok sever. Ben sigorta şirketi değilim.', 'slogan_guvenli'],
      [N, 'Defne’yle tek kâğıt getiriyorsunuz, iki ayrı el yazısı: “Kırık ama bırakmıyor. Tıpkı bizim gibi.” Kaan’ın yüzünde bir şey kıpırdıyor. Beğeni mi, şüphe mi, çözemiyorsun.', 'slogan_ortak'],
      ['kaan', 'Birlikte mi yazdınız? İlk günden? Burada iki kişiden biri kalacak, biliyorsunuz değil mi? Takım çalışması güzel. Kadro tek kişilik.', 'slogan_ortak'],
      [N, 'Defne’nin kâğıdında “Kırık değil, alışkın” yazıyor. Kaan başını sallayıp bırakıyor. Sonra kırmızı kalemi kaldırıyor.', '!slogan_ortak'],
      [N, 'Kalem iniyor. Senin kâğıdına. Cümlenin ortasından kalın, düz bir çizgi, altına küçük harflerle: “Bana satamadın. K.”'],
      [N, 'Ofis susuyor. Tolga’nın kupası havada kalmış, Nurten Abla’nın hesap makinesi sustu, Brif esnemesini yarıda kesti.'],
      ['kaan', 'İlk gün herkesinkini çizerim. Kişisel değil. Ya da kişisel. Sen söyle.'],
      [N, 'Kaan gözünü senden ayırmıyor, bekliyor. Bu bir sınavsa daha bitmedi. Napıyosun?']],
      ipucu: 'Kırmızı kalemin karşısında susmak da bir cevaptır. Kaan’ın aklında ne kalacak?',
      choices: [
        { t: '“Neden satamadım? Bir cümleyle söyle, ben de anlayayım.”', to: 'a4', set: 'kaan_itiraz', guven: { kaan: +1 } },
        { t: 'Kâğıdı al. “Haklısın. Yarın daha iyisini getiririm.”', to: 'a4', set: 'kaan_kabul', guven: { anne: +1 } },
        { t: '“Bu kâğıdı çerçeveleyip anneme göstereceğim. Ocağı o alır.”', to: 'a4', set: 'kaan_saka', guven: { kaan: +1, defne: +1 } }] },

    a4: { set: 'ofis', on: ['kaan', 'tolga', 'nurten'], lines: [
      [N, 'Kaan kalemin kapağını kapatıp arkasına yaslanıyor. Sana ilk defa gerçekten bakıyor.', 'kaan_itiraz'],
      ['kaan', 'Çünkü bana bir şey söylemedin, bir şey gösterdin. Göstermek kolay. Söylemek zor. Sloganı söylemek, sonra susmak, sonra karşındakinin ağzından kendi cümleni duymak. İşte o satış.', 'kaan_itiraz'],
      [N, 'Bir yerde birinin nefesi kesiliyor: Nurten Abla. Kaan’a laf yetiştiren stajyer ilk defa görüyor. Akşamın dedikodusu hazır.', 'kaan_itiraz'],
      [N, 'Kâğıdı alıp katlıyorsun. Kaan başını hafifçe sallıyor, ne evet ne hayır. “Yarın” diyor sadece. “Bakalım.”', 'kaan_kabul'],
      [N, 'Masana dönerken Tolga göz kırpıyor. “Herkes ilk gün kabul eder çırak” diye fısıldıyor. “İkinci gün itiraz edersin. Üçüncü gün kalem senin olur.”', 'kaan_kabul'],
      [N, 'Bir an sessizlik. Sonra Tolga kahkahayı basıyor, Nurten Abla ağzını kapatıyor ama omuzları zıplıyor.', 'kaan_saka'],
      [N, 'Kaan gülmüyor ama dudağının kenarı kaçıyor, hemen toparlıyor. Kâğıdın altına bir satır ekliyor: “Annene selam. Ocak satılık değil. K.”', 'kaan_saka'],
      [N, 'Defne bir nota bir şey yazıyor, bu sefer okuyabiliyorsun: “Mizah. Not et.” Rakibin espri anlayışını istihbarat diye kaydediyor.', 'kaan_saka'],
      [N, 'Saat on ikiye geliyor, ofis öğle sessizliğine gömülüyor.'],
      [N, 'Telefon titriyor. Annen. Daha on iki buçuk olmadı ama erken başlamış. Açmıyorsun, mesaj düşüyor: “Kabı açtın mı?”'],
      ['tolga', 'Çıraklar! Öğle yemeği. Aşağıda Köşe Kahve var, tost yaparlar, barmenleri yeni ama kahvesi iyi. Benden. İlk gün kimse kendi parasını ödemez.'],
      [N, 'Defne termosuna sarılmış, masasında annesinin hazırladığı belli bir beslenme kutusu. Brif yazıcıdan inip çantanı kokluyor. Annenin kabı. Kediler bu işleri bilir.'],
      [N, 'Kaan kalkmıyor, laptopa gömülmüş. Ama kimin nereye gittiğini aklına yazdığı belli.']],
      ipucu: 'Öğle arası küçük bir karar gibi görünür. Ama bu ofiste kimin yanında oturduğun, kimin yanında görüldüğün demek.',
      choices: [
        { t: 'Tolga’yla aşağıya, Köşe Kahve’ye in.', to: 'a5', set: 'ogle_tolga' },
        { t: 'Annenin kabını aç, Defne’yle masada ye.', to: 'a5d', set: 'ogle_defne', guven: { defne: +1, anne: +1 } },
        { t: 'Masada kal, Brif’le dolmayı paylaş.', to: 'a5d', set: 'ogle_kedi', guven: { kaan: +1 } }] },

    a5d: { set: 'ofis', on: ['defne', 'kaan'], lines: [
      [N, 'Kabı açıyorsun: altı zeytinyağlı biber dolması, her birinin üstünde limon. Araya bir not daha sıkışmış: “Biri kimseye.” Annen kurala istisna maddesi eklemiş.'],
      [N, 'Defne beslenme kutusunu açıyor: dört üçgen tost, dörde bölünmüş elma. Gözü dolmalara kayıyor.', 'ogle_defne'],
      ['defne', 'Takas? Bir dolma, iki tost. Bu dolma kokusu üç masa öteden geliyor. Annen mi yaptı? Benimki de annem. Eczaneden çıkıp tost yapıyor, düşünebiliyor musun?', 'ogle_defne'],
      [N, 'Takas ediyorsunuz. Defne dolmayı ağzına atıp gözlerini kapatıyor, yüzü ilk defa gevşiyor. Sonra gözlerini açıyor ve yine rakibin oluyor. Ama biraz daha tok.', 'ogle_defne'],
      [N, 'Ofis boşalıyor. Brif sandalyenin yanına oturmuş, gözü dolmada. “Biri kimseye.” Kedi kimse sayılır mı? Hukuken tartışmalı.', 'ogle_kedi'],
      [N, 'Dolmanın pirincini ayırıp uzatıyorsun. Brif burun kıvırıyor, yine de yiyor, sonra kafasını dizine sürtüyor. Anlaşma imzalandı.', 'ogle_kedi'],
      ['kaan', 'Brif kimseden yemek almaz. Sekiz yıldır.', 'ogle_kedi'],
      [N, 'Bunu ekrandan gözünü ayırmadan söylüyor. Ama bir dakika sonra mutfaktan iki çay getirip birini senin masana bırakıyor. Tek kelime yok.', 'ogle_kedi'],
      [N, 'Kapı zili çalıyor. Nurten Abla öğle arasında, kimse kılını kıpırdatmıyor. İkinci zilde kapıyı sen açıyorsun.'],
      [N, 'Buzlu camın arkasında biri ayağından ayağına basıyor. Kola uzanırken elin bir an duruyor. Niye, bilmiyorsun.'],
      [N, 'Kapıda elinde karton tepsiyle biri, tepside dört kahve. Yeşil önlük, cebinde ucu kemirilmiş kalem. Başı eğik, bardaklardaki isimleri okuyor.'],
      [N, 'Sonra başını kaldırıyor ve ikiniz donup kalıyorsunuz. İki yıl önce Eskişehir otogarında, yağmurda ayrıldığın kişi. Eski sevgilin Arda.'],
      [N, 'Bardaklardan birinde küçük bir tilki çizimi. Eskiden de çizerdi, her bardağa, her peçeteye. O tilkiler senin içindi.']],
      next: 'a6' },

    a5: { set: 'kafe', on: ['tolga', 'arda'], lines: [
      [N, 'Köşe Kahve hanın tam altında. Tuğla duvar, çıplak ampuller, tezgâhta kurabiye kavanozu. Yukarıdaki Kavanoz’a selam veriyor gibi.'],
      [N, 'Tolga burada herkesi tanıyor, garsona adıyla sesleniyor, dükkân sahibinin kızının sınavını soruyor. Adam her yerde biraz muhtar.'],
      [N, 'Tolga sana bir tost, kendine iki tost söylüyor. “Büyüyen çocuk” diyor, karnını gösterip.'],
      ['tolga', 'Kaan’a takılma. İyi çocuk. Hırslı. Ben de hırslıydım onun yaşında. Sonra bir sabah uyandım, kırk iki yaşındaydım ve hâlâ simit alıyordum. Ama güzel simit alıyorum, değil mi?'],
      [N, 'Gülüyor ama parmakları boş bir şeker paketini katlayıp duruyor, paket çubuk gibi incelmiş.'],
      ['tolga', 'Sana bir şey öğreteyim çırak. Bedava. İlk fikir herkesin fikridir. İkincisi zekânın. Üçüncüsü senindir. Kaan hep ilk fikri çizer. Sen üçüncüye kadar git.'],
      [N, 'Tezgâhtan siparişleri okuyan bir ses geliyor: “İki tost, bir filtre, bir de...” Ses yarıda kalıyor.'],
      [N, 'Kafanı çeviriyorsun. Tezgâhta yeşil önlüklü, elinde kemirilmiş kalemle biri. İki yıl önce Eskişehir otogarında, yağmurda ayrıldığın kişi. Eski sevgilin Arda.'],
      [N, 'Arda’nın elindeki bardakta yarım bir tilki var. Eskiden her bardağa çizerdi. O tilkiler senin içindi.'],
      [N, 'Arda daha seni görmedi. Kaçmaya vaktin var, kapıya on adım. Ama ayakların sandalyeye dolanmış gibi. Kalbin de.'],
      [N, 'Tolga bir sana bir tezgâha bakıyor. Bir şey anladı ama sormayacak. Şimdilik.'],
      ['tolga', 'Ne oldu çırak? Hayalet mi gördün? O yeni barmen. Çizer, diyorlar. Parlak Reklam’a falan çizim yapıyormuş akşamları.']],
      next: 'a6' },

    a6: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda bardağı yavaşça bırakıyor. Kalemi cebe sokuyor, geri çıkarıyor. Ellerini ne yapacağını bilemiyor. Aynı eskisi gibi.'],
      ['arda', '{ad}. Burada. Gerçekten burada.'],
      [N, 'Saçı kısalmış, kolunda yeni bir saat. Ama gülüşü aynı: önce sol taraf, sonra sağ, yüzü oylama yapıyormuş gibi.'],
      ['arda', 'Kavanoz’da mı başladın? Yukarıda? Her sabah buradan geçiyorsun yani. Her sabah.'],
      [N, 'Plan beraber İstanbul’a gelmekti. Eskişehir otogarında son on dakika, yağmur, otobüs kalktı. Arda binmedi. Kim kimi bıraktı? İkiniz de hâlâ ötekinin bıraktığına yemin edersiniz.'],
      [N, 'Arda bardağı sana itiyor, tilkinin kuyruğunu tek hareketle bitiriyor.'],
      ['arda', 'Kahven benden. Her zaman benden olur. Ne istiyorsun? Hâlâ sütlü, şekersiz, çok sıcak mı?'],
      [N, 'Hâlâ, evet. Nasıl hatırlıyor? Asıl soru şu: sen niye hâlâ aynı kahveyi içiyorsun?']],
      ipucu: 'Geçmişin kapısı bir bardak kahve kadar açık. Ne kadar açık tutacağına sen karar ver.',
      choices: [
        { t: '“Hâlâ öyle. Ve sen hâlâ tilki çiziyorsun.” Gülümse.', to: 'a6b', set: 'arda_konus', guven: { arda: +1 } },
        { t: 'Bardağı al. “Tanışıyor muyuz?” de, ciddi yüzle.', to: 'a6b', set: 'arda_tanimaz', guven: { arda: -1 } },
        { t: 'Bardağı almadan dön. “Geç kalıyorum.”', to: 'a6b', set: 'arda_kac' }] },

    a6b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda gülüyor, bu sefer yüzünün iki yarısı aynı anda karar veriyor. Kalemi kulağının arkasına sıkıştırıyor, eskisi gibi.', 'arda_konus'],
      ['arda', 'Tilkiler bitmez. Bir ara konuşalım mı? Mesai bitince. Ya da mesai ortasında. Ben buradayım. Hep buradayım.', 'arda_konus'],
      [N, 'Arda’nın gülümsemesi donuyor, sonra eriyor. “Haklısın” diyor. “Tanışmıyoruz. Yeni tanışalım o zaman. Ben Arda. Kahve yaparım.”', 'arda_tanimaz'],
      [N, 'Kapıya yürürken arkandan sesleniyor: “Tilkiyi de mi beğenmedin?” Cevap vermiyorsun. Ama bardağı çöpe de atmıyorsun. O da bir cevap.', 'arda_tanimaz'],
      [N, 'Arkanı dönüp çıkıyorsun. Merdivende duruyorsun, kalbin seksen altı basamağı bir daha koşmuş gibi.', 'arda_kac'],
      [N, 'Telefon titriyor, bilinmeyen numara: “Kahven tezgâhta. Soğumasın. Ya da soğusun, istersen. A.” Kaydetmiyorsun. Silmiyorsun da.', 'arda_kac'],
      [N, 'Yukarı çıkarken bardağın sıcaklığı ya avucunda ya aklında. Seksen altı basamak bu sefer daha uzun.']],
      next: 'g1ara' },

    a6c: { set: 'ofis', on: ['nurten', 'defne', 'tolga'], lines: [
      [N, 'Öğleden sonra. Klavye tıkırtısı, telefon, bir yerde fokurdayan çay.'],
      [N, 'Kaan size ilk gerçek işi veriyor: Fikir Kavanozu’nu boşaltıp okumak. “İçinde iyi bir fikir varsa bulun. Yoksa kavanozu yıkayın.” Reklamcılığa hoş geldin, ilk görevin bulaşık olabilir.'],
      [N, 'Kavanozu ikiniz kaldırıyorsunuz, ağır. Kâğıtlar masaya çığ gibi akıyor. Brif bir tanesini havada patiyle kapıyor.'],
      [N, 'Çoğu şaka: “Daha çok lokum.” “Asansör ne zaman?” “Kaan gülsün.” Biri on beş yıllık: “Bir gün bu ofiste bir kedi olacak.” Yazı Nurten Abla’nınkine fena benziyor.'],
      [N, 'Bir kâğıtta sadece “Kaan gülsün” yazıyor. Altında biri kurşun kalemle eklemiş: “Gülmez.” Ofis mizahı yerinde.'],
      ['defne', 'Bak bu: “Fikirler kavanozda değil, merdivende gelir.” Altında T var. Tolga mı?'],
      ['tolga', 'Benim! Ben attım onu, dokuz yıl önce. Hâlâ doğru. Asansör çalışsaydı bu ajans batardı.'],
      [N, 'Tolga Brif’i yazıcıdan indirip kâğıt koyuyor, bir sayfa basıyor, bir sayfa daha. Yazıcı yokuş çıkan tren gibi homurdanıyor.'],
      ['tolga', 'Ben kâğıtsız düşünemem çıraklar. Ekranda yazdığım şey bana yabancı gelir. Basarım, okurum, kalemle karalarım. Eski kafa. Nurten de kızar bana, toner pahalıymış.'],
      ['nurten', 'Pahalı tabii. Bir de herkes misafir girişinden basıyor, kim ne bastı belli olmuyor. Şifresi 1907. Yirmi yıldır değişmedi. Kimse kendi adıyla basmaz bu ofiste, yazarım da kime yazacağımı bilemem.'],
      [N, 'Kimse cevap vermiyor. Yazıcı susunca Brif yine üstüne kıvrılıyor. Bu şifre lafını aklının bir köşesine yaz bence.'],
      [N, 'Defne dipte bir kâğıt daha buluyor, bembeyaz, bugünün tarihiyle: “Hoş geldin.” Kime? İkinize de bakıp cebine koyuyor.'],
      [N, 'Kavanozu yıkayıp şakaları geri atıyorsunuz. Kalanı Kaan’ın masasına. Kaan bakmadan hepsini alt çekmeceye tıkıyor.'],
      [N, 'Saat altıya doğru kapıda terlik sesi. Ofis bir anda susuyor. Terlikle gelen biri. Bu daha korkutucu.']],
      next: 'a7' },

    a7: { set: 'ofis', on: ['selma', 'kaan', 'defne', 'tolga'], lines: [
      [N, 'Ortada kısa gümüş saçlı, gözlüğü başında bir kadın. Ayağında lacivert kadife ev terliği. Bütün ofis etrafında yarım daire olmuş.'],
      ['selma', 'Selma. Burayı ben kurdum. Kavanoz’u da ben getirdim. Bir de terlikleri. Ofiste ayakkabı giyilmez bende; fikir ayaktan girer.'],
      [N, 'Sesi alçak ama her köşeye ulaşıyor. Gözleri yüzlerin üstünden geçiyor, seninkinde bir saniye fazla duruyor.'],
      ['selma', 'Haber şu. Yalınkat Çay. Rizeli, altmış yıllık aile şirketi. Gençlere ulaşmak istiyorlar. Yedi hafta sonra büyük sunum var. Parlak Reklam da yarışta. Bu müşteriyi alırsak iki yıl rahat ederiz. Almazsak iki yıl çay içeriz, kendi paramızla.'],
      [N, 'Yedi hafta. Yani üç aylık denemenin yarısı bu sunumla geçecek. Kadro kimde kalacak, büyük ihtimalle orada belli olacak.'],
      [N, 'Tolga gülüyor, kimse katılmıyor, gülüşü sönüyor. Kupayı yine gövdeden tutarak bırakıyor.'],
      ['selma', 'Stajyerler de bu işte. İkiniz de. Üç ay sonra biriniz kalacak. Kim kalacak, bu sunum gösterecek. Kaan size yol gösterecek. Kaan?'],
      ['kaan', 'Brif yarın gelecek. Bu gece kim kalırsa ilk fikir panosunu birlikte kuracağız. Zorunlu değil. Ama ilk gece hep hatırlanır.'],
      [N, 'Defne’nin eli hemen kalkıyor, sonra yavaşça iniyor. Sana bakıyor. Sen kalırsan o da kalacak. Rakiplik buysa, olay birbirini aynada izlemek.'],
      [N, 'Selma Hanım terliklerini sürüyerek kavanoza gidiyor, bir kâğıt çekip okuyor, gülümseyip geri atıyor.'],
      ['selma', 'Kavanozu yıkamışsınız. Yirmi beş yılda üçüncü kez yıkanıyor. İlkinde ajans iflastan döndü, ikincisinde Kaan geldi. Bakalım üçüncüsünde ne olacak.'],
      [N, 'Kaan kıpırdamıyor ama kulaklarının ucu kızarıyor. Bunu bir tek sen görüyorsun. Ya da öyle sanıyorsun, Defne de bakıyor çünkü.'],
      [N, 'Telefon titriyor. Annen fotoğraf atmış: masada iki tabak, ortada fırından yeni çıkmış tepsi. “Babanın en sevdiği. Saat yedide sofrada.”'],
      [N, 'Baban emekli olduğundan beri yedide sofraya oturur, bir dakika sonra değil. Telefon elinde ısınıyor. Kaan cevap bekliyor.']],
      ipucu: 'İlk gecenin bir bedeli var, iki tarafta da. Kimin sofrasında olacağın, kimin aklında kalacağın demek.',
      choices: [
        { t: 'Kal. Anneye mesaj at: “Geç kalacağım, bana ayırın.”', to: 'a8k', set: 'gec_kal', guven: { kaan: +1, anne: -1 } },
        { t: 'Git. “Bu akşam ailemle yemek var. Yarın erkenden buradayım.”', to: 'a8e', set: 'eve_git', guven: { anne: +1 } }] },

    a8k: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Saat dokuz, ofis yarı karanlık. Bir Kaan’ın lambası yanıyor, bir de panoya tuttuğunuz fener. Haliç’te vapur ışıkları kayıyor.'],
      [N, 'Defne de kalmış. Notlarını renk renk diziyor, arada sana, arada Kaan’a bakıyor.'],
      [N, 'Pano duvar boyu: çay bardakları, Rize yamaçları, kantinler, gece yarısı bir mutfakta tek bir bardak. Hepsi dergiden kesilmiş.'],
      ['kaan', 'Gençler çaydan hoşlanmıyor değil. Çayı annelerinin içtiğini düşünüyorlar. Biz onlara çayın kendilerinin olduğunu söyleyeceğiz. Nasıl? Bilmiyorum. Burası o yüzden boş.'],
      [N, 'Panonun ortası bomboş, Kaan oraya bakıyor. Sabahki adama hiç benzemiyor şimdi. Yorgun, biraz da genç.'],
      [N, 'Bir kâğıdı iğneliyor, söküyor, başkasını iğneliyor. Sabah kırmızı kalem tutan eller şimdi raptiyeyle boğuşuyor.'],
      ['kaan', 'Bir çay bardağı düşün. İnce belli. Elinde tutuyorsun ama bir şey bekliyorsun. Ne bekliyorsun? Bu soruya cevap verirsen kampanyayı yazarsın.'],
      [N, 'Cevap vermiyorsun, o da beklemiyor. Soruyu sana değil, Haliç’e sormuş gibi.'],
      [N, 'Saat onda Defne “Annem bekler” deyip kalkıyor, kapıda dönüyor: “Sen kalıyor musun?” Başını sallıyorsun. Topuk sesleri merdivende kayboluyor.'],
      [N, 'Kaan alt çekmeceyi açıp bir dosya almak için eğiliyor. Çekmece ağzına kadar dolu: buruşuk, üstü kırmızıyla çizilmiş yüzlerce kâğıt.'],
      [N, 'En üstte bir slogan, altında kırmızıyla: “Bunu annen bile almaz. K.” Nurten Abla’nın anlattığı meşhur kâğıt bu.'],
      ['kaan', 'Mezarlık. Öyle diyorum buraya. Reddettiğim her şey burada. Hiçbirini atamıyorum.'],
      [N, 'Kaan çekmeceyi açık bırakıp masaya dönüyor. Yığının arasından bir köşe görünüyor: bugünün tarihi, senin yazın.']],
      ipucu: 'Bir insanın attığı şeylerden çok, atamadığı şeyler anlatır onu. Ama her çekmece açılmak için açık kalmaz.',
      choices: [
        { t: 'Çekmeceden kendi kâğıdını çıkar ve oku.', to: 'a8k2', set: 'mezarlik_ac', guven: { kaan: -1 } },
        { t: '“Neden atamıyorsun?” diye sor.', to: 'a8k2', set: 'mezarlik_sor', guven: { kaan: +1 } },
        { t: 'Çekmeceye dokunmadan panoya dön.', to: 'a8k2', set: 'mezarlik_birak' }] },

    a8k2: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kâğıdını çekiyorsun: kırmızı çizgi, “Bana satamadın. K.” Ama arkasında da bir şey var, kurşun kalemle, minicik: “Üçüncü fikri bekle.”', 'mezarlik_ac'],
      [N, 'Kaan dönüp kâğıdı görüyor, yüzü kapı gibi kapanıyor. “Mezarlık ziyaret edilir” diyor. “Kazılmaz.” Kâğıdı yerine koyup çekmeceyi kapatıyor.', 'mezarlik_ac'],
      [N, 'Kaan bir süre cevap vermiyor, dosyanın kapağını açıp kapatıyor. Sonra omuz silkiyor.', 'mezarlik_sor'],
      ['kaan', 'Çünkü bir gün biri gelip bunlardan birini benden daha iyi söyleyecek. O gün o kâğıdı çıkarıp “Ben bunu biliyordum” demek istiyorum. Ya da “Ben bunu öldürdüm, yanılmışım” demek. İkisi de lazım.', 'mezarlik_sor'],
      [N, 'Sonra uzun uzun bakıyor. “Bunu kimse sormadı” diyor. “Sekiz yıldır.” Bu ofiste sekiz yıl her şeyin süresi galiba.', 'mezarlik_sor'],
      [N, 'Panodaki boşluğun kenarına bir not iğneliyorsun: “Çay acele etmez.” Kaan bakıyor, bir şey demiyor. Çekmeceyi sessizce kapatıyor, içinde uyuyan biri varmış gibi.', 'mezarlik_birak'],
      [N, 'Bir saat daha konuşmadan çalışıyorsunuz. O kesik uzatıyor, sen iğneliyorsun. Boşluk biraz küçülüyor, ortası hâlâ bembeyaz.'],
      [N, 'On bir buçukta ışıkları kapatıp merdivenden iniyorsunuz. Kaan her katta ışığı yakıyor, sen geçince kapatıyor. Tek kelime yok.'],
      ['kaan', 'Eve nasıl gideceksin? Kurtuluş mu? Taksi çağırayım. Para benden değil; şirketten. Ama çağırma benden.'],
      [N, 'Takside telefona bakıyorsun: annenden yedi cevapsız. “Tabağın fırında.” Sonra: “Baban yemedi. Seni bekledi.” Kaan’ın kırmızı kalemi bile bu kadar keskin değil.']],
      next: 'g1arda' },

    a8e: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Yediyi iki geçe kapıdan giriyorsun. Baban peçetesi boynunda, seni görünce ilk lokmayı alıyor. İki dakika gecikme, istisnai olarak affedildi.'],
      [N, 'Masada babanın en sevdiği: patatesli tavuk, üstünde kekik. Annen tabağını ağzına kadar dolduruyor. Bu tabak yenmeyecek, fethedilecek.'],
      ['anne', 'Anlat bakalım. Nasıldı? Patronun kim? Kaç kişisiniz? Masan pencere kenarında mı? Kadro ne zaman?'],
      [N, 'Annen tabağına ikinci but parçasını koyuyor, sen daha birincisini bitirmedin. Bu evde doymak bir seçenek değil, bir görev.'],
      [N, 'Annen soruları sıralıyor, cevap beklemiyor. Baban ekmeğini sosa banıp günün tek önemli sorusunu soruyor.'],
      ['baba', 'Kedileri var mı?'],
      [N, 'Annen babana dönüyor: “Kedi mi soruyorsun Recep?” Baban omuz silkiyor. “Her iyi iş yerinin bir kedisi olur. Postanede de vardı.”'],
      [N, 'Brif’i anlatıyorsun, yazıcının üstünde uyuyan kediyi. Baban gülüyor, bu sefer bıyığından taşıyor. Annen de istemeden gülüyor.'],
      [N, 'Basamakları, kavanozu, terlikleri anlatıyorsun. Kırmızı kalemi anlatmıyorsun. Arda’yı hiç anlatmıyorsun.'],
      ['anne', 'Terlikle mi geziyor patron? Ayakkabısız? Ofiste? Recep, duydun mu?'],
      ['baba', 'Duydum. Akıllı kadın. Ayak rahat olunca kafa çalışır. Postanede de müdür terlikle gezseydi mektuplar zamanında giderdi.'],
      [N, 'Annen babana bir bakış atıyor, kırk yılın bütün kavgaları arşivde. Baban kanadı tabağına alıyor. Konu kapandı. Kapanmış gibi yani.'],
      [N, 'Sonra annen tepsiyi düzeltip sesini alçaltıyor. Gülüş masadan çekiliyor.']],
      next: 'g1arda' },

    a9: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Mutfakta saat on ikiye çeyrek var. Annen hâlâ ayakta. Baban yatmış ama kapı aralık, ışık yanık. Resmi olarak uyuyor yani.', 'gec_kal'],
      [N, 'Annen karşına oturuyor, önlüğü üstünde, elleri masada birleşik. Bu duruşu ilkokuldan beri bilirsin: ciddi konuşma geliyor.', 'gec_kal'],
      ['anne', 'İlk günden gece yarısı. Bu iş böyle mi olacak? Dayın sordu bugün. Kadro var mıymış, sigorta tam mıymış. Ne diyeyim dayına?', 'gec_kal'],
      ['anne', 'Dayın aradı yemekten önce. Kadro var mıymış, sigorta tam mıymış, diye sordu. Ben de “akşam sorarım” dedim. Soruyorum. Ne diyeyim dayına?', 'eve_git'],
      [N, 'Annenin gözleri yorgun ama keskin. Cevabı biliyormuş gibi bakıyor. Belki biliyor, belki senden duymak istiyor.'],
      [N, 'Çantadaki kitap bütün gün omzunu çekti. Annen biliyor, oraya o koydu.', 'kpss_canta'],
      [N, 'Sabah bıraktığın kitap hâlâ masada. Bir sayfası kıvrık. Demek gün içinde açıp bakmış.', 'kpss_birak'],
      [N, 'Baban içeriden sesleniyor: “Kitap bende hanım. Gazetenin içinden çıktı. Üç soru çözdüm, ikisini bildim.” Annen sana dönüyor. Her şeyi anladı.', 'kpss_baba'],
      [N, 'Mailin son cümlesi gözünün önünde: deneme üç ay, sonunda iki kişiden biri. Annen bilirse ne olur? Ya bilmezse?']],
      ipucu: 'Bu evde söylenmeyen şeyler büyür. Söylenenler de. Hangisinin büyümesine izin vereceksin?',
      choices: [
        { t: 'Doğruyu söyle: “Üç ay deneme. İkimizden biri kalacak.”', to: 'a9b', set: 'anneye_durust', guven: { anne: +1 }, adim: 'i1_ilk.anne' },
        { t: '“Kadrolu, anne. Sigorta da tam.”', to: 'a9b', set: 'anneye_yalan' },
        { t: '“Yorgunum anne. Yarın konuşalım.”', to: 'a9b', set: 'anneye_sus', guven: { anne: -1 } }] },

    a9b: { tel: { ad: 'Kaan', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen bir süre susuyor. Sonra elini uzatıp saçını bir kere düzeltiyor. Bir kere, o kadar.', 'anneye_durust'],
      ['anne', 'Üç ay. Peki. Üç ay bekleriz. Ama sınav da üç ay sonra. Bir gözün orada olsun. Ben bir şey demiyorum.', 'anneye_durust'],
      [N, 'Annen rahatlıyor, kaşları açılıyor. Sana süt ısıtıp önüne koyuyor. “Dayına söylerim” diyor. “Sevinir.”', 'anneye_yalan'],
      [N, 'Yatağa uzanıyorsun, yalanın tadı sütten uzun kalıyor. Yarın annen dayına söyleyecek, dayın kuzenin Sevgi’ye, o da bütün aileye. Aile haber ajansı sabah yayında.', 'anneye_yalan'],
      [N, 'Annen bir şey demiyor. Tabağını dolaba koyup kapıda dönüyor. “Yarın da yorgun olursun. Bu iş seni hep yoracak.” Işığı kapatıyor.', 'anneye_sus'],
      [N, 'Odan karanlık. Tavana bakarken gün geçiyor gözünün önünden: seksen altı basamak, kavanoz, kırmızı bir çizgi, bir tilki.'],
      [N, 'Telefon titriyor. 23.47, Kaan ilk defa yazıyor. Numarayı nereden buldu? Hah, Nurten Abla’nın formları. O formlar her şeyi bilir.'],
      [N, 'Mesaj kısa: “Yarın 08.30. Sloganını getir. Düzeltilmiş hâlini değil. Üçüncü hâlini. K.”'],
      [N, 'Kaan’ın mesajında soru işareti yok, rica yok, emir var. Yine de uykun kaçıyor. Üçüncü hâl ne demek, abi?'],
      [N, 'Mesajı üç kere okuyorsun. Kısa, keskin, sonunda boşluk. Yazıyorsun, siliyorsun, sonunda sadece “Tamam” gidiyor.'],
      [N, 'Ekranda “yazıyor” beliriyor, kayboluyor, yine beliriyor. Sonra hiçbir şey. Kaan bir şey yazıp silmiş. Ne?'],
      [N, 'Telefonu göğsüne koyuyorsun. Üçüncü hâl. Tolga da aynısını demişti. Bu ofiste herkes üçüncüyü bekliyor. Niye?'],
      [N, 'Tam dalıyorsun, telefon bir daha titriyor. 01.12. Kayıtlı olmayan bir numara. Ama o numarayı ezbere biliyorsun.'],
      [N, 'İki yıl önce de tam bu saatte yazardı. Sen uyuyormuş gibi yapardın. Şimdi gerçekten uyuyamıyorsun. Daha kötü.'],
      [N, 'Mesajda tek bir soru var ve sonuna, tilki emojisi yerine klavyeyle beceriksizce çizilmiş iki kulak eklenmiş: “Uyudun mu?”']],
      son: true,
      gelecek: 'Gelecek bölüm: Üçüncü Fikir. Brif geliyor, kavanoz doluyor ve senin üçüncü fikrin birinin çekmecesinde değil, herkesin ağzında. Ama gece yarısı basılan bir sunumun bir sayfasında küçük bir hata var.' }
  }
};
