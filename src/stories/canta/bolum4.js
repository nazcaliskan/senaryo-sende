import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 4: "Bekleme Müziği"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ev/safak, resmi_daire (Dolandırıcılık Büro), sokak (Mecidiyeköy), ofis (Kargoyol), ofis/gergin (bilgi işlem odası),
//   kafe/gece (Kadıköy'de bir meyhane-kahve), sokak/gece, ev/gece.
// KARAKTERLER: kuzey, duru, rustem, serkan, sabahat, cuneyt (telefonda).
// Okunan önceki bayraklar: delil_kart, teslim_numara / teslim_yas, yem_yok, izin_duru / izin_dogru, gece_saril / gece_soz, kapi_duru, delil_script.
// Bu bölümün bayrakları:
//   kart_rustem / kart_sende                     Tayfun'un kartı kimde kalsın (sende: 7. bölümde Tayfun'a geri verebilirsin)
//   oyalama_fasulye / oyalama_kanarya / oyalama_hasta   Duru Savcı Bey'i nasıl oyalıyor
//   panel_foto / panel_bak                       bilgi işlemdeki santral ekranı (foto: delil muzik)
//   serkan_kulaklik / serkan_soru / serkan_duru  bilgi işlemde yakalanınca (soru: Serkan kuşkulanır)
//   masa_kuzey / masa_duru / masa_orta           akşam masada kimin yanına

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev c4_muzik, yan c4_yan. d1c süreli karar (varsayılan kart_rustem).
  //   d3e -> g4sohbet (sohbet): kafeye giderken Kuzey yazıyor; Duru kim, sol yanaktaki gölge -> g4_kuzey_golge / g4_kuzey_plan (d6’da) -> d4
  //   d4b -> g4sira (sıra): Kuzey “baştan anlat, ben sette her sahneyi sırayla çekerim” der; günün sırası ->
  //     g4_gun_sira / g4_gun_karisik (5. bölüm e3’te sette) -> d5
  start: 'g4soguk',
  onceki: [
    ['Cumartesi altın günü. Savcı Bey on iki kadının altınını bekliyor.'],
    ['Saat kulesinde kuryeye kodu söyletmeye çalıştın.', 'teslim_kod'],
    ['Vapurdan atlayan kuryeye numaranı verdin.', 'teslim_numara'],
    ['Kuryenin yaşını sordun. Yirmi üç.', 'teslim_yas'],
    ['Serkan Bey’den izni doğruyu söyleyerek aldın.', 'izin_dogru'],
    ['İzni Duru senin sesinle aldı. Migren.', 'izin_duru'],
    ['Gece Kuzey’e sarıldın. Merdivenin ışığı söndü.', 'gece_saril']],
  gorevler: [
    { id: 'c4_muzik', ad: 'Bekleme müziği', alt: 'Dört nota, on dördüncü saniyede bir hıçkırık. Bu müzik hangi kattan çalıyor?',
      adimlar: [{ id: 'kart', ad: 'Kuryenin kartını doğru ele bırak' }, { id: 'oyalama', ad: 'Duru’ya bir oyalama ver' }, { id: 'panel', ad: 'Santral ekranını kayda geçir' },
        { id: 'serkan', ad: 'Serkan Bey’i kuşkulandırma' }, { id: 'anlat', ad: 'Günü Kuzey’e sırayla anlat' }], gerek: 3,
      odul: { set: 'c4_muzik', guven: { rustem: +1 }, not: 'Rüstem gece bir dürüm fotoğrafı attı. Altında: “Acılı. Seninki.”' } },
    { id: 'c4_yan', ad: 'Üç kişilik masa', yan: true, alt: 'Bir ışıkçı, bir oyuncu, bir çağrı merkezi temsilcisi. Bir de saz akort eden bir adam.',
      adimlar: [{ id: 'kuzey', ad: 'Kuzey’in mesajına cevap ver' }, { id: 'masa', ad: 'Masada ikisini de karşına al' }], gerek: 1,
      odul: { not: 'Duru peçeteye kanaryanın yanına iki küçük çöp adam daha çizdi. Biri merdivenli.' } }],
  nodes: {
    g4soguk: { set: 'ofis', mood: 'gergin', soguk: true, lines: [
      [N, 'Dar, soğuk, uğuldayan bir oda. Duvarda bir ekran, satır satır katlar.'],
      [N, 'Bir satırın yanında bir sayaç dönüyor. On iki dakika kırk saniye. Kırk bir.'],
      [N, 'Kulaklıkta dört nota. On dördüncü saniyede bir hıçkırık.'],
      [N, 'Bu sayaçtan önce topallayan bir çocuk bir turnikeden geçecek. Sabah altı. Altın gününe üç gün.']],
      next: 'd0' },

    d0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 4 · Bekleme Müziği', on: [], lines: [
      [N, 'Çarşamba. Sabah altı. Altın gününe üç gün.'],
      [N, 'Telefonda gece gelen mesajlar. Kuzey’den bir mesaj: “Babaannem uyumadı. Sabaha kadar makinenin başında. Füsun’a bir elbise dikiyor. Sinirden. Bel seksen altı.”'],
      [N, 'Duru’dan bir mesaj, gece üçte: “Sesimi yaşlandırmak için tuzlu su ile gargara yaptım. Komşu duvara vurdu. Hazırım.”'],
      [N, 'Rüstem’den bir mesaj, gece dörtte. Tek cümle: “Sekizde gelin. Dürüm benden.”'],
      [N, 'Tuşlu telefon masada. Gece hiç çalmadı. Sessizliği çalmasından daha kötü.'],
      [N, 'Aynaya bakıyorsun. Gözlerinin altı mor. Sabahat Teyze’ninki gibi. İki günde bir altın günü kasası oldun.']],
      next: 'd1' },

    d1: { set: 'resmi_daire', on: ['rustem'], lines: [
      [N, 'Sabah sekiz. Vatan. Dördüncü kat. Panoda kırk bir fotoğraf. Kırk ikincinin yerine bir kâğıt raptiyelenmiş. Üstünde tek kelime: “Sabahat.” Altında bir soru işareti.'],
      [N, 'Rüstem masasında. Önünde iki dürüm, kâğıda sarılı. Birini sana itiyor. “Az acılı” diyor. “Yalan. Acılı. Ama yalan söylemeyi de öğrenmelisin.”'],
      [N, 'Rüstem bir kartı masaya koyuyor. Mavi. Bir öğrenci İstanbulkart’ı. Tayfun K.', 'delil_kart'],
      ['rustem', 'Tayfun Kaya. Yirmi üç. Marmara, işletme, ikinci sınıfta kaydını dondurmuş. Annesi Bayrampaşa’da, tek başına. Kartın son on binişi aynı: Mecidiyeköy metrobüs durağı, sabah dokuzu çeyrek geçe. Her sabah. Aynı saatte.', 'delil_kart'],
      ['rustem', 'Elimizde bir mavi atkı var. Bir de bir pazar çantası, maydanozlu. İstanbul’da kaç mavi atkı var biliyor musun? Ben de bilmiyorum. Ama çok.', '!delil_kart'],
      [N, 'Mecidiyeköy. Dokuzu çeyrek geçe. Senin de her sabah indiğin durak. Senin de geçtiğin turnike.', 'delil_kart'],
      [N, 'Rüstem’e anlatıyorsun. Bekleme müziği. Dört nota. On dördüncü saniyedeki hıçkırık. SesNet. Netiş. Dokuzuncu kat. Asansördeki ses. Limon kolonyası.'],
      [N, 'Rüstem bir kalem alıp panonun köşesine bir şey yazıyor. “Dört nota.” Sonra altına: “SesNet?” Sonra altına: “9.”'],
      [N, 'Rüstem dinliyor. Dürümünü yemiyor. Bu, iyi bir işaret.'],
      ['rustem', 'Müzik delil değil. His. His mahkemeye gitmez. Bana iki şey aynı anda getir. Savcı Bey konuşurken o hattın nerede açık olduğu. Bir binanın içinde, bir katta, bir masada. Getirirsen bir savcı, gerçek bir savcı, bana bir arama kararı verir.']],
      next: 'd1b' },

    d1b: { set: 'resmi_daire', on: ['rustem'], lines: [
      [N, 'Rüstem kartı parmaklarının arasında çeviriyor. Bir sigara gibi.', 'delil_kart'],
      ['rustem', 'Bu çocuğu yarın dokuzu çeyrek geçe Mecidiyeköy’de alırım. Ama alırsam ağzını açmaz. Korkar. Annesinin adresini biliyorlar, değil mi? Söyledi mi?'],
      [N, 'Söyledi. Vapurun kıç güvertesinde. “Bunlar annemin adresini biliyor.” Rüstem başını sallıyor. “Hepsi aynı şeyi söyler” diyor. “Hepsinin bir annesi var.”'],
      [N, 'Rüstem kartı sana uzatıyor. Sonra geri çekiyor. Sonra yine uzatıyor. Kararsız bir başkomiser. İlk defa görüyorsun.', 'delil_kart'],
      [N, 'Rüstem kartı bir zarfa koyuyor. Zarfı çekmecesine. “Bulursam söylerim” diyor. “Sen de bulursan söyle. Mecidiyeköy kalabalık.”', '!delil_kart']],
      route: [['delil_kart', 'd1c'], ['', 'd1e']] },

    d1c: { sure: 10, set: 'resmi_daire', on: ['rustem'], lines: [
      [N, 'Rüstem’in elinde kart. Masanın üstünde bir zarf. Panoda kırk bir fotoğraf ve bir soru işareti.'],
      [N, 'Kartı kimin tuttuğu, yarın sabah dokuzu çeyrek geçe Mecidiyeköy’de o çocuğa kimin yaklaşacağı demek.']],
      ipucu: 'Bir çocuğun kartı masada. Kimin cebinde kaldığı, o çocuğa bir kapı mı yoksa bir kelepçe mi uzatılacağını belirler.',
      choices: [
        { t: '“Kart sizde kalsın. Siz bulun onu.”', to: 'd1e', set: 'kart_rustem', varsayilan: true, adim: 'c4_muzik.kart', guven: { rustem: +1 } },
        { t: '“Kartı bana verin. Bir gün ona kendim geri vermek istiyorum.”', to: 'd1e', set: 'kart_sende', adim: 'c4_muzik.kart', guven: { tayfun: +1 } }] },

    d1e: { set: 'sokak', on: ['tayfun'], lines: [
      [N, 'Dokuzu on geçe. Mecidiyeköy. Metrobüs durağının üst geçidi. Aşağıda turnikeler, bir insan nehri, kahve bardakları, kulaklıklar.'],
      [N, 'Kartın son on binişi. Dokuzu çeyrek geçe. Her sabah. Üst geçidin korkuluğuna yaslanıp aşağıya bakıyorsun.', 'delil_kart'],
      [N, 'Her sabah bu saatte buradasın zaten. Bugün ilk defa aşağıya bakıyorsun. İnsanlara. Yüzlere. Bir mavi atkı arıyorsun.', '!delil_kart'],
      [N, 'Dokuzu on dört geçe. Bir metrobüs yanaşıyor. Kapılar açılıyor. Bir kalabalık boşalıyor. Kalabalığın içinde bir genç. Topallıyor. Sol dizi.'],
      [N, 'Mavi atkı yok. Bir kapüşon. Ama ayakkabısının ucu bantlı. Aynı bant. Vapurdan atlarken düştüğü diz.'],
      [N, 'Tayfun turnikeye yeni bir kart okutuyor. Bip. Sonra merdivenleri çıkıyor. Senin olduğun üst geçide değil. Öbür çıkışa. Plazaların olduğu tarafa.'],
      [N, 'Üst geçitten koşuyorsun. Aşağı. Kalabalığın içinden. Tayfun bir binaya giriyor. Cam kapılar, turnikeler, bir güvenlik masası. On dokuz katlı bir plaza.'],
      [N, 'Senin plazan. Her sabah girdiğin kapı.'],
      [N, 'Güvenlik masası Tayfun’a bir ziyaretçi kartı uzatıyor. Kartın üstünde büyük bir rakam görüyorsun, camın dışından. “9.”'],
      [N, 'Tayfun asansöre biniyor. Kapı kapanıyor. Üstündeki ekranda rakamlar. 1, 2, 3... 9. Duruyor.']],
      next: 'd2' },
    d2: { set: 'sokak', on: ['duru'], lines: [
      [N, 'Saat on. Mecidiyeköy. Aynı üst geçit. Bu sefer Duru’yla. Aşağıda turnikeler. Bip, bip, bip.'],
      [N, 'Duru’ya anlatıyorsun. Topallayan çocuğu. Ziyaretçi kartını. Asansörün ekranındaki dokuzu. Duru kahvesini yarıda bırakıyor.'],
      [N, 'Kartı cebinde hissediyorsun. Bir çocuğun yüzü, daha genç, saçları kısa.', 'kart_sende'],
      [N, 'Duru üst geçidin ortasında bekliyor. Elinde iki kahve. Bir de bir poşet. Poşette bir hırka, bir gözlük, bir de bir şal. Mor.'],
      ['duru', 'Kostüm. Sesi yaşlandırmak yetmez. Kendini yaşlı hissetmen lazım. Stanislavski. Hırkayı giyince belim ağrıyor zaten. Tiyatronun mucizesi.'],
      [N, 'Duru hırkayı giyiyor. Gözlüğü takıyor. Şalı omzuna atıyor. Bir anda yetmiş yaşında. Yürüyüşü bile değişiyor. Üst geçitte bir genç ona yer açıyor.'],
      [N, 'Planı anlatıyorsun. Bugün Savcı Bey arayacak. Duru Sabahat Teyze olacak. Oyalayacak. Uzun. Ne kadar uzun olursa. Savcı Bey her beklemeye aldığında sen o müziği kaydedeceksin.'],
      [N, 'Ve kaydederken bir yerde olacaksın. On ikinci katın en arka köşesinde. Bilgi işlem odasında. Binanın bütün hatlarının bir ekranda göründüğü yerde.'],
      ['duru', 'Bilgi işleme nasıl gireceksin? Kapı kartlı.'],
      [N, 'Bilgi işlemde Hakan var. Hakan geçen ay senden bir kargo istemişti. Kaybolmuş bir kargo. Sen bulmuştun. İçinde bir oyun konsolu vardı. Hakan sana borçlu. Bir kapı kadar.']],
      next: 'd2e' },

    d2e: { set: 'ofis', on: ['sabahat'], tel: { ad: 'Sabahat Teyze', tur: 'dm' }, lines: [
      [N, 'Öğlen. Yemekhane. Bir tabak mercimek, bir tabak pilav, bir de Kargoyol’un sloganı peçetelerin üstünde. Telefonun çalıyor. Bilmediğin bir sabit hat. Kadıköy.'],
      ['sabahat', 'Evladım, benim. Sabahat. Numaranı Kuzey’in telefonundan aldım. Gizlice. Kuzey uyurken. Kızma.'],
      ['sabahat', 'Cumartesi ne yapacağım? Söyle bana. Kuzey bir şey söylemiyor, “halledeceğiz” diyor. Dizilerde de hep öyle derler, sonra bir sonraki bölüme kalır.'],
      [N, 'Sabahat Teyze’nin arkasında dikiş makinesinin sesi. Tıkır tıkır. Durmadan.'],
      ['sabahat', 'Füsun’a elbise dikiyorum. Lacivert. Cumartesi giysin diye. Bel seksen altı, ama seksen iki diye yazacağım etiketine. Bir hediye gibi. Bir de altınları ondan isteyeceğim galiba. Sabır. Bir ay sabır.'],
      ['sabahat', 'Dokuz yıl evladım. Bir kere bile bir çeyrek eksik olmadı. Şimdi bütün kese eksik. Ben bu yaşta bir kadının yüzüne nasıl bakarım?'],
      [N, 'Ne diyeceğini bilmiyorsun. Mercimek soğuyor. Sabahat Teyze’nin makinesi bir an duruyor.'],
      ['sabahat', 'Neyse. Sen işine bak. Ben de işime bakayım. Kırk yıl gelinlik diktim. Hiçbir gelin düğün günü ağlamadı benim elbisemde. Ben de ağlamayacağım.'],
      [N, 'Hat kapanıyor. Makinenin sesi son anda yeniden başlıyor. Tıkır tıkır.']],
      next: 'd2b' },
    d2b: { set: 'ofis', on: ['duru'], lines: [
      [N, 'On ikinci kat. Öğleden sonra iki. Duru masasında, hırkasıyla. Serkan Bey ona bir kere bakıyor. “Üşüyor musun?” diyor. Duru titrek bir sesle “Romatizma” diyor. Serkan Bey gidiyor.'],
      [N, 'Tuşlu telefon Duru’nun masasında. Ekranı yukarı. Duru ona bakıyor. Bir sahne öncesi gibi. Parmaklarını çıtlatıyor.'],
      [N, 'Sen bilgi işlem odasının kapısındasın. Hakan kartını okutuyor. “On dakika” diyor. “On dakikadan fazlası kovulmam demek.” Sonra bir daha düşünüyor. “Yirmi.”'],
      [N, 'Saat ikiyi beş geçe. Tuşlu telefon çalıyor. O marş. Duru sana bir mesaj atıyor: “Perde.”'],
      [N, 'Kulaklığında Duru’nun hattı. Telefonu açık bıraktı, kendi telefonuyla seni de bağladı. İki hat, bir kulaklık.'],
      ['duru', 'Alo? Kimsiniz? Ses gelmiyor. Bir dakika, sağır kulağıma verdim. Alo? Savcı Bey misiniz oğlum? Kusura bakma, ocakta bir şey var.'],
      [N, 'Savcı Bey’in sesi, kibar, sabırlı: “Sabahat Hanım, sizi yeni teslimat için arıyorum.” Duru’nun sesi bir an titriyor. Yetmiş dört yaşında bir terzinin titremesi. Mükemmel.'],
      [N, 'Duru oyalayacak. Nasıl oyalayacağını da sen seçtin, sabah, üst geçitte, ona fısıldarken.']],
      ipucu: 'Bir teyze, bir dolandırıcıyı ne kadar oyalayabilir? Oyalamanın tarzı, bu adamın kendini ne kadar ele vereceğini belirler.',
      choices: [
        { t: 'Fasulye. Ocakta bir tencere, bitmeyen bir tarif.', to: 'd2c', set: 'oyalama_fasulye', adim: 'c4_muzik.oyalama', guven: { duru: +1 } },
        { t: 'Kanarya. Kafesten kaçan bir kuş, bütün evde bir kovalamaca.', to: 'd2c', set: 'oyalama_kanarya', adim: 'c4_muzik.oyalama', guven: { duru: +2 } },
        { t: 'Tansiyon. “Başım dönüyor oğlum, ilacımı içeyim.” Ses ona acıyacak mı?', to: 'd2c', set: 'oyalama_hasta', adim: 'c4_muzik.oyalama', guven: { rustem: +1 } }] },

    d2c: { set: 'ofis', on: ['duru'], lines: [
      [N, 'Duru fasulyeyi anlatıyor. Kuru fasulye. Akşamdan ıslatmış. Soğanı yemeklik yağda öldürmüş. “Öldürmek” diyor. “Soğan ölecek oğlum, yoksa fasulye küser.” Savcı Bey bir an susuyor.', 'oyalama_fasulye'],
      [N, '“Bir dakika oğlum, salçayı koyayım.” Savcı Bey: “Tabii Sabahat Hanım. Sizi beklemeye alıyorum.” Müzik. Dört nota. Kaydediyorsun.', 'oyalama_fasulye'],
      [N, 'Duru bir anda çığlık atıyor. “Kuş! Kuşum! Kafesin kapısı açık kalmış! Bir dakika oğlum!” Duru masasının üstüne çıkıyor. Gerçekten. Yan masadakiler bakıyor. Duru tavanı gösteriyor. Orada bir kuş yok.', 'oyalama_kanarya'],
      [N, 'Savcı Bey: “Sabahat Hanım, sakin olun. Sizi beklemeye alıyorum, kuşunuzu yakalayın.” Müzik. Dört nota. Kaydediyorsun. Bir dolandırıcı, bir kanaryanın yakalanmasını bekliyor.', 'oyalama_kanarya'],
      [N, 'Duru’nun sesi ağırlaşıyor. “Oğlum, başım dönüyor. Tansiyonum. Bir dakika. İlacım nerede?” Bir sessizlik. Sonra Savcı Bey, bir an, çok kısa bir an, gerçek bir sesle: “Oturun Sabahat Hanım. Su için.”', 'oyalama_hasta'],
      [N, 'Sonra ses toparlanıyor. Kibar, düzgün: “Sizi beklemeye alıyorum.” Müzik. Dört nota. Kaydediyorsun. Ama o “su için” kulağında kalıyor. Bir dolandırıcının ağzından kaçan bir insan.', 'oyalama_hasta'],
      ['duru', 'Oğlum, hâlâ orada mısın? Kusura bakma, yaşlandık. Sen kaç yaşındasın? Evli misin? Annen var mı? Annene selam söyle. Annen ne iş yapar?'],
      [N, 'Savcı Bey her soruda biraz daha uzun bir sessizlik bırakıyor. Sonra yine metne dönüyor. “Görüşmemiz kayıt altındadır.” Duru: “Biliyorum oğlum. Ben de kaydediyorum. Kafama. Kafam da eski.”']],
      next: 'd3' },

    d3: { set: 'ofis', mood: 'gergin', on: ['duru'], lines: [
      [N, 'Bilgi işlem odası. Dar, soğuk, uğuldayan. Dolaplar, kablolar, yeşil ışıklar. Bir duvarda büyük bir ekran. Binanın santrali. Her kat, her firma, her hat.'],
      [N, 'Ekranda satırlar. “Kat 12 · Kargoyol · 118 hat aktif.” “Kat 15 · Sigorta · 40 hat.” “Kat 9 · Netiş · 34 hat aktif · 1 hat beklemede.”'],
      [N, '“1 hat beklemede.” Yanında bir süre sayacı. On iki dakika kırk saniye. Kırk bir. Kırk iki.'],
      [N, 'Kulaklığında müzik. Dört nota. Duru beklemede. Savcı Bey kanaryayı, fasulyeyi ya da tansiyonu bekliyor.'],
      [N, 'Kulaklığından Duru’nun sesi: “Alo? Oğlum? Döndüm.” Ekranda satır değişiyor. “Kat 9 · Netiş · 35 hat aktif · 0 hat beklemede.”'],
      [N, 'Bir dakika sonra Duru yine bir şey uyduruyor. Kapı. Komşu. Bir kargocu. “Oğlum bir dakika, kapı çaldı, bir kargo.” Müzik. Ekranda: “Kat 9 · Netiş · 1 hat beklemede.”'],
      [N, 'Sayaç sıfırdan başlıyor. Senin kulağında müzik başlıyor. Aynı saniyede.'],
      [N, 'Savcı Bey dokuzuncu katta. Üç kat aşağında. Bir masada. Belki asansördeki adam. Belki onun yanındaki biri.'],
      [N, 'Hakan kapıdan başını uzatıyor. “On sekiz dakika” diyor. “İki dakikan var.”']],
      ipucu: 'Bir ekran, bir satır, bir sayaç. Onu nasıl kayda geçirdiğin, bir başkomiserin bir savcının karşısında ne kadar güçlü olacağını belirler.',
      choices: [
        { t: 'Telefonla ekranın videosunu çek. Sayaç, satır, kulağındaki müzik aynı anda.', to: 'd3b', set: 'panel_foto', adim: 'c4_muzik.panel', delil: 'muzik', guven: { rustem: +2 } },
        { t: 'Sadece bak. Ezberle. Hakan’ı yakmayalım.', to: 'd3b', set: 'panel_bak', guven: { duru: +1 } }] },

    d3b: { set: 'ofis', mood: 'gergin', on: ['serkan'], lines: [
      [N, 'Telefonunu kaldırıyorsun. Kayıt. Ekran, satır, sayaç. Kulaklığını telefonun mikrofonuna yaklaştırıyorsun. Dört nota. Hıçkırık. Ekranda “1 hat beklemede.” Otuz saniye. Bir dakika.', 'panel_foto'],
      [N, 'Ekrana bakıyorsun. Ezberliyorsun. Kat 9. Netiş. Otuz beş hat. Bir hat beklemede. Sayaç. Senin kulağında müzik. Hepsi aynı saniyede.', 'panel_bak'],
      [N, 'Kapı açılıyor. Hakan değil.'],
      [N, 'Serkan Bey. Kravatı gevşek, tableti elinde. Bilgi işlem odasının kapısında duruyor. Önce sana bakıyor. Sonra ekrana. Ekranda dokuzuncu katın satırı.'],
      [N, 'Serkan Bey’in yüzünden bir şey geçiyor. Hızlı. Bir arabanın farları gibi, bir yanıp bir sönüyor.'],
      ['serkan', 'Burada ne arıyorsun? Bilgi işleme girmek yasak. Hakan nerede? Hakan’a kim kart verdi? Sen kime ne yapıyorsun?'],
      [N, 'Kulaklığında hâlâ müzik. Duru beklemede. Kulaklığını çıkarsan kablo sarkacak. Çıkarmasan Serkan Bey görecek.']],
      ipucu: 'Bir takım lideri seni yanlış yerde yakaladı. Ona ne dediğin, bu adamın bu geceden sonra kimi arayacağını belirleyebilir.',
      choices: [
        { t: '“Kulaklığım bozuldu. Hakan’dan yenisini istiyordum.”', to: 'd3c', set: 'serkan_kulaklik', adim: 'c4_muzik.serkan' },
        { t: '“Dokuzuncu katı tanıyor musunuz Serkan Bey?”', to: 'd3c', set: 'serkan_soru', guven: { rustem: -1 } },
        { t: 'Kulaklığa fısılda: “Duru, imdat.”', to: 'd3c', set: 'serkan_duru', adim: 'c4_muzik.serkan', guven: { duru: +1 } }] },

    d3c: { set: 'ofis', mood: 'gergin', on: ['serkan', 'duru'], lines: [
      [N, '“Kulaklığım bozuldu” diyorsun. Kablonun ucunu gösteriyorsun. Serkan Bey kabloya bakıyor. Sonra ekrana. Sonra yine kabloya. “Kulaklık için bilgi işleme gelinmez” diyor. “Form doldurulur.” Kapıyı tutuyor. Çık.', 'serkan_kulaklik'],
      [N, 'Serkan Bey ekrana bir daha bakmıyor. Bakmamak için çok çaba harcıyor. Gözleri ekranın yanındaki bir kabloda.', 'serkan_kulaklik'],
      [N, '“Dokuzuncu katı tanıyor musunuz?” Serkan Bey’in yüzü bembeyaz oluyor. Sonra hemen kızarıyor. “Komşu” diyor. “Asansörde görürüz. Neden?” Sesi bir derece yükselmiş.', 'serkan_soru'],
      [N, '“Hiç” diyorsun. “Yeni kiracı. Merak ettim.” Serkan Bey gülümsüyor. Gülümsemesi yüzüne oturmuyor. “Merak kedi öldürür” diyor. “Bizde de KPI öldürür. Masana dön.”', 'serkan_soru'],
      [N, 'Kulaklığa fısıldıyorsun. İki saniye sonra açık ofisten bir çığlık. Duru. “Kuş! Ofiste bir kuş var!” Bütün kat ayağa kalkıyor. Serkan Bey dönüp bakıyor. Koşuyor. Kuş yok. Duru masanın üstünde, tavanı gösteriyor.', 'serkan_duru'],
      [N, 'Bilgi işlem odasından çıkıyorsun. Kimse görmüyor. Herkes tavana bakıyor. Bir stajyer “gördüm galiba” diyor. Görmedi.', 'serkan_duru'],
      [N, 'Masana dönüyorsun. Duru masasında, hırkasıyla, tuşlu telefon kulağında. Kendi sesine dönmüyor. Sabahat Teyze’nin sesiyle bir şey anlatıyor. Kırk yedinci dakika.'],
      ['duru', 'Oğlum, sen çok iyi bir çocuksun. Bu kadar dinleyen olmamıştı. Torunum bile dinlemez. Bir şey diyeceğim, kızma. Senin sesin bir radyocu sesi. Radyoda çalışsana. Bu iş sana yakışmıyor.'],
      [N, 'Hatta uzun bir sessizlik. Sonra Savcı Bey’in sesi, çok yavaş: “Sabahat Hanım. Cumartesi saat on dörtte evinize bir arkadaşımız gelecek.” Duru’nun yüzü donuyor. Hırkanın altında. “Cumartesi” diyor ses. “On iki arkadaşınız da orada olacak, değil mi?”']],
      next: 'd3d' },

    d3d: { set: 'ofis', on: ['duru'], lines: [
      [N, 'Duru telefonu kapatıyor. Masaya bırakıyor. Hırkayı çıkarıyor. Gözlüğü çıkarıyor. Bir anda yirmi yedi yaşında. Ve korkmuş.'],
      ['duru', 'Altın gününü biliyor. On iki kadını biliyor. Cumartesi saat on dördü biliyor. Nasıl biliyor?'],
      [N, 'Sabahat Teyze ilk telefonlarda söylemişti belki. Korkudan. “On iki kadının altını” demişti. Kuzey öyle anlattı. Savcı Bey bir kadının korkusunu bir takvime yazmış.'],
      [N, 'Kırk yedi dakika. Duru’nun ekranında bir uyarı: “Ortalama görüşme süresi: kritik.” Kırmızı. İki ünlem.'],
      [N, 'Cam bölmenin arkasında Serkan Bey. Telefonla konuşuyor. Sırtı size dönük. Konuşurken eli kravatında. Kravatını düzeltiyor. Bir kere. İki kere. Üç kere.'],
      [N, 'Duru fısıldıyor: “Kime konuşuyor?” Bilmiyorsun. Ama bir şey biliyorsun. Bugün bu binada iki kişi bekleme müziği dinledi. Biri on ikinci katta, biri dokuzuncu.']],
      next: 'd3e' },

    d3e: { set: 'ofis', mood: 'gece', on: ['cuneyt', 'duru'], tepki: [{ satir: 3, secenekler: [{ t: 'Teşekkürler.', y: 1, ifade: 'notr', cevap: 'Rica ederim. Sıcak tutun.' }, { t: '(Duru’nun elini tut)', y: 0 }, { t: '(yere bak)', y: -1 }] }], lines: [
      [N, 'Akşam altı. Asansör. Bu sefer içinde altı kişi. Sen, Duru, iki stajyer, bir kargo kolisi taşıyan bir kurye, bir de bir saksı.'],
      [N, 'Dokuzuncu kat. Kapı açılıyor. Kömür grisi takım. İnce kravat. Limon kolonyası. Adam biniyor. Kapının yanına, sırtı size dönük.'],
      [N, 'Duru hâlâ hırkasını giyiyor. Mor şal omzunda. Adam asansörün aynasında Duru’yu görüyor. Bir an. Gözleri hırkada duruyor.'],
      ['cuneyt', 'Hırkanız çok güzel. Annemin de böyle bir hırkası vardı. Mor. Kendisi örmüştü. Kırk yaşından sonra herkes mor giyer, derdi.'],
      [N, 'Duru’nun yüzü donuyor. Gülümsemeye çalışıyor. “Sağ olun” diyor. Kendi sesiyle. Yirmi yedi yaşındaki sesiyle. Sesi bir an titriyor.'],
      [N, 'Adam aynada Duru’nun yüzüne bakıyor. Sonra sana. Bir saniye. İki. Gülümsüyor. Çok kibar bir gülümseme.'],
      [N, 'Zemin kat. Kapı açılıyor. Adam önce iniyor. Turnikeden kart okutmadan geçiyor. Güvenlik görevlisi kapıyı kendisi açıyor.'],
      [N, 'Duru asansörden inmiyor. Kapı kapanmak üzere. Kolundan çekiyorsun. Duru’nun eli buz gibi.'],
      [N, 'Dışarıda, plazanın önünde Duru durup derin bir nefes alıyor. “O ses” diyor. “Kırk yedi dakika kulağımdaydı. O ses.”']],
      next: 'g4sohbet' },
    // Mini oyun (sohbet): kafeye giderken Kuzey yazıyor.
    g4sohbet: { set: 'vapur', on: [], lines: [
      [N, 'Kadıköy vapurunda Duru camdan dışarı bakıyor, dudakları kıpırdıyor. Asansördeki sesi taklit etmeye çalışıyor, yapamıyor. Telefonun titriyor. Kuzey.']],
      ipucu: 'Kuzey sana plan değil, bir gölge soruyor. Ona gölgeyi mi planı mı verdiğin, masada nasıl oturacağını değiştirir.',
      oyun: { tur: 'sohbet', kim: 'kuzey', soru: 'Kuzey yazıyor.', akis: [
        ['kuzey', 'masa tuttum. köşede. ışığı iyi olan'],
        ['kuzey', 'duru da geliyor mu. babaannemi oynayan duru'],
        { secenek: [
          { t: 'Geliyor. Kırk yedi dakika babaanneni oynadı.', y: 1, cevap: [['kuzey', 'kırk yedi dakika. babaannem kendini o kadar oynayamaz']] },
          { t: 'Geliyor. Korkma, ısırmaz.', y: 0, cevap: [['kuzey', 'babaannem de ısırmaz derdi. ısırırdı']] },
          { t: 'Bilmiyorum. Yorgunuz.', y: -1, cevap: [['kuzey', 'tamam. üç çay söylerim']] }] },
        ['kuzey', 'bugün sette biri sordu metrobüsteki kim diye. dedim gölgesi sol yanakta'],
        { secenek: [
          { t: 'Sol yanak mı? Ezberlemişsin.', y: 1, sonuc: 'golge', cevap: [['kuzey', 'ışıkçıyım. gölge ezberlerim. bir tek seninkini']] },
          { t: 'Gölgeyle uğraşma Kuzey. Plan lazım.', y: -1, sonuc: 'plan', cevap: [['kuzey', 'plan. tamam. bir merdiven getiririm']] }] }],
        sonucMetni: { golge: 'Kuzey bir ampul emojisi atıyor. Sonra bir tane daha. İkincisi sönük.', plan: 'Kuzey bir merdiven emojisi arıyor. Bulamıyor. Bir çit atıyor.' } },
      choices: [
        { t: 'Kuzey’e gölgesini ezberlediğini söyledin.', to: 'g4sohbet_iyi', sonuc: 'golge', set: 'g4_kuzey_golge', guven: { kuzey: +1 }, adim: 'c4_yan.kuzey' },
        { t: 'Kuzey’den bir plan istedin.', to: 'g4sohbet_kotu', set: 'g4_kuzey_plan' }] },

    g4sohbet_iyi: { set: 'vapur', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Duru sana bakıyor. “Niye gülüyorsun?” diyor. Gülmüyorsun. Gülüyorsun.']],
      next: 'd4' },

    g4sohbet_kotu: { set: 'vapur', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Duru sana bakıyor. “Planlı adamsın” diyor. “Planlı adamlara kimse merdiven getirmez.” Getirecek ama.']],
      next: 'd4' },
    d4: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Akşam dokuz. Kadıköy. Bir meyhaneyle bir kahvenin arasında bir yer. Masalarda mumlar, duvarlarda eski plaklar. Arka tarafta bir adam saz akort ediyor, bir saattir.'],
      [N, 'Kuzey bir köşe masada. Sırtında çanta, askısında bant. Seni görünce kalkıyor. Sonra arkandaki Duru’yu görüyor.'],
      [N, 'Duru’yu ilk defa görüyor. Ekranın dışında. Yüzünde yeşil maske yok.', '!kapi_duru'],
      [N, 'Duru’yu ikinci defa görüyor. İlki gece yarısı bir ekrandaydı, yüzünde yeşil bir maskeyle. Kuzey kızarıyor. Duru sırıtıyor. “Tanık” diyor. “Yerinde.”', 'kapi_duru'],
      ['duru', 'Işıkçı. Sonunda. Babaannenle kırk yedi dakika konuştum. Yani babaannen olarak. Yani babaanneni oynadım. Çok iyi bir kadın. Fasulye yapmayı biliyor. Ben bilmiyorum ama artık biliyor gibiyim.'],
      [N, 'Kuzey Duru’ya bakıyor. Bir şey söyleyecek. Söylemiyor. Gülüyor. Duru da gülüyor. İkisi aynı anda sana bakıyor.'],
      [N, 'Garson menüyü masaya bırakıyor. Kuzey menüye bakmadan “çay” diyor. Duru menüyü baştan sona okuyor, yüksek sesle, her yemeğin adını başka bir teyze sesiyle. Garson gülmemek için tavana bakıyor.'],
      [N, 'Masada üç sandalye. Kuzey’in yanında bir boş. Duru’nun oturacağı yerin yanında bir boş. Bir de ikisinin ortasında, masanın başında, bir sandalye.']],
      ipucu: 'Bir masa, iki boş sandalye. Nereye oturduğun, bu üçlünün geri kalanında kimin kime yakın olacağını hafifçe belirler.',
      choices: [
        { t: 'Kuzey’in yanına otur.', to: 'd4b', set: 'masa_kuzey', guven: { kuzey: +1 } },
        { t: 'Duru’nun yanına otur.', to: 'd4b', set: 'masa_duru', guven: { duru: +1 } },
        { t: 'Masanın başına geç. İkisi de karşında.', to: 'd4b', set: 'masa_orta', adim: 'c4_yan.masa', guven: { kuzey: +1, duru: +1 } }] },

    d4b: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], tepki: [{ satir: 4, secenekler: [{ t: 'Bu plan çılgınca.', y: 1, ifade: 'kahkaha', cevap: 'Çılgınca ama ışıklı.' }, { t: '(ilana bak)', y: 0 }, { t: 'Rüstem izin vermez.', y: -1, cevap: 'Rüstem’e sormayacağız.' }] }], lines: [
      [N, 'Masaya bir tabak geliyor. Patlıcan, haydari, bir de sigara böreği. Kuzey sigara böreğine bakıp gülüyor. “Babaannemin böreği değil” diyor. “Ama olur.”'],
      [N, 'Planı konuşuyorsunuz. Cumartesi saat on dört. Bir “arkadaş” gelecek. On iki kadın. Rüstem’e söyleyeceksiniz, Rüstem bir ekip koyacak. Ama arkadaş gelmeden önce bir şey lazım. Dokuzuncu katın içi.'],
      [N, 'Duru telefonunu masaya koyuyor. Bir ilan. Bir iş ilanı sitesi. “Netiş Çağrı Hizmetleri · Telesatış Temsilcisi · Deneyim aranmaz · Günlük nakit ödeme · Hemen başla.”'],
      [N, 'Günlük nakit. Tayfun’un ilanı. “Günlük beş bin, kolay iş.” Aynı cümlenin başka bir hâli.'],
      ['kuzey', 'Sette bir sahne çektik geçen yıl. Bir binaya sahte teknisyen olarak giriliyor. Elinde bir merdiven, belinde bir alet çantası, yakasında bir kart. Kimse durdurmaz. Merdivenli adamı kimse durdurmaz. Denedik, gerçekten durdurmadılar.'],
      ['duru', 'Ben iş başvurusu yaparım. Telesatış. Deneyimsiz. Ama deneyimim var. Kırk yedi dakika bir dolandırıcıyı oyaladım. Bunu özgeçmişe yazacağım.'],
      [N, 'Kuzey peçeteye bir kroki çiziyor. Plazanın girişi, turnikeler, asansörler, yangın merdiveni. Dokuzuncu katın kapısına bir çarpı. “Işık her zaman yangın merdiveninden girer” diyor. “Asansör kameralıdır.”'],
      [N, 'Duru krokiye bir kanarya çiziyor. Çarpının yanına. “Uğur için” diyor. Kuzey kanaryaya bakıyor. Bir şey demiyor. Ama peçeteyi katlayıp cebine koyuyor.'],
      [N, 'İkisi de sana bakıyor. Bir oyuncu ve bir ışıkçı. Bir ses ve bir merdiven. Sen de bir çağrı merkezi temsilcisisin. Bir binanın içindeki her hattı tanıyorsun.'],
      [N, 'Arka masadaki adam sazını sonunda akort ediyor. Bir türkü başlıyor. Kimse dinlemiyor. Sonra herkes dinliyor.']],
      next: 'g4sira' },

    // Mini oyun (sıra): Kuzey günü baştan istiyor.
    g4sira: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      ['kuzey', 'Dur. Baştan anlat. Ben sette her sahneyi sırayla çekerim, yoksa gölgeler karışır.'],
      ['duru', 'Ben anlatırım. Bir teyze sesiyle.'],
      ['kuzey', 'Teyze sesiyle değil. Kendi sesinle.'],
      ['duru', 'Kendi sesim sıkıcı. Kırk yedi dakika teyzeydim, şimdi kendime nasıl döneyim?'],
      ['kuzey', 'Babaannem de öyle der. Kırk yıl gelinlik diktim, şimdi kendime nasıl döneyim.'],
      ['duru', 'Babaannen haklı. Tamam. O söylesin, ben yazayım.'],
      ['kuzey', 'O söylesin, sen sesleri yap.'],
      ['duru', 'Anlaştık. Ben müzik olurum. Dört nota.'],
      [N, 'Duru dört notayı mırıldanıyor, on dördüncü saniyede hıçkırıyor. Garson dönüp bakıyor. Peçete sana doğru kayıyor, kalem kanaryanın yanında.']],
      ipucu: 'Sabah dokuzu çeyrek geçe bir turnike, ondan sonra üst geçit. Öğlen yemekhane. Bilgi işlem oyalamadan sonra, asansör en son.',
      oyun: { tur: 'sira', soru: 'Bugünü Kuzey’e sırayla anlat.', hata: 3, kartlar: [
        'Topallayan çocuk asansöre biniyor: “9.”',
        'Duru üst geçitte mor hırkayı giyiyor.',
        'Öğlen Sabahat Teyze yemekhaneye arıyor.',
        'Duru Savcı Bey’i oyalıyor, dört nota.',
        'Bilgi işlemde Serkan Bey kapıda.',
        'Asansörde: “Hırkanız çok güzel.”'] },
      choices: [
        { t: 'Günü Kuzey’e sırayla anlattın.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_gun_sira', adim: 'c4_muzik.anlat' },
        { t: 'Gün peçetede birbirine girdi.', to: 'g4sira_kotu', set: 'g4_gun_karisik' }] },

    g4sira_iyi: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      ['kuzey', 'Tamam. Altı sahne. Son sahnede asansör. Asansörlerde ışık hep kötüdür.'],
      ['duru', 'Işık kötüydü ama ses çok iyiydi. Kibar. Limon kolonyası gibi bir ses.'],
      [N, 'Kuzey peçeteyi katlayıp cebine koyuyor. Krokinin yanına.']],
      next: 'd5' },

    g4sira_kotu: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      ['duru', 'Hayır, Sabahat Teyze öğlen aradı, ben hırkayı sabah giydim. Hırka önce. Kostüm her zaman önce.'],
      ['kuzey', 'Kurguda düzeltiriz. Sette her şey kurguda düzelir.'],
      [N, 'Kuzey peçeteyi alıp okları düzeltiyor. Bir ışıkçı titizliğiyle.']],
      next: 'd5' },
    d5: { set: 'sokak', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Gece yarısı. Kadıköy’ün arka sokakları. Kuzey’le Duru önden yürüyor. İkisi bir şey konuşuyor, birbirine eğilerek. Duru bir şey söylüyor, Kuzey kahkahayı basıyor.'],
      [N, 'Sen biraz arkada. Telefonunda bir video. Bilgi işlemin ekranı. “Kat 9 · Netiş · 1 hat beklemede.” Kulağında dört nota.', 'panel_foto'],
      [N, 'Sen biraz arkada. Kafanda bir ekran. “Kat 9 · Netiş · 1 hat beklemede.” Kulağında dört nota. Ezberin yerinde. Ama ezber bir video değil.', 'panel_bak'],
      [N, 'Videoyu Rüstem’e gönderiyorsun. İki dakika sonra cevap: “Bu bir his değil artık. Bu bir başlangıç. Yarın savcıya gidiyorum. Gerçek savcıya.”', 'panel_foto'],
      [N, 'Rüstem’e yazıyorsun. Ekranı, satırı, sayacı. Cevap beş dakika sonra: “Yazılı ifade alırım. Ama savcı bir görüntü ister. Birinin gözü bir görüntü değil.”', 'panel_bak'],
      [N, 'Duru dönüp sana el sallıyor. “Hadi” diyor. “Yavaşsın. Teyze gibi.” Kuzey de dönüyor. Gülümsüyor. Sokak lambası yüzüne vuruyor. Yüzünde gölge yok bu gece.'],
      [N, 'Bir köşede ayrılıyorsunuz. Duru taksiye, Kuzey Yeldeğirmeni’ne, sen evine. Kuzey ayrılmadan önce bir an duruyor. “Yarın babaannem seni yine kahvaltıya çağıracak” diyor. “Gel. Altın gününü konuşacak. Ağlamayacak. Ağlarsa da sen görmeyeceksin.”']],
      next: 'd6' },

    d6: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece bir. Evin. Mutfak masasında tuşlu telefon. Kendi telefonun. Bir de anneannenin lokum kutusu, son lokum içinde.'],
      [N, 'Kendi telefonun titriyor. Bilinmeyen bir numara. Bir mesaj.', 'teslim_numara'],
      [N, 'Bilinmeyen bir numaradan bir mesaj: “Ben Tayfun. Vapurdaki. Bana numaranızı verdiniz. Bilmiyorum neden. Bir şey söyleyeceğim. Cumartesi bir ev var. Yeldeğirmeni. On iki kadın. Ben gitmeyeceğim. Ama biri gidecek. Bana yazmayın. Telefonumu kontrol ediyorlar.”', 'teslim_numara'],
      [N, 'Kendi telefonun titriyor. Bir mesaj. Kargoyol’un iç sisteminden. Otomatik.', '!teslim_numara'],
      [N, 'Otomatik bir mesaj: “Sayın çalışanımız, kayıtlı müşteri dosyalarına erişim yetkiniz yarından itibaren takım lideri onayına bağlanmıştır. Bilgi Güvenliği.”', '!teslim_numara'],
      [N, 'Tuşlu telefon da titriyor. Savcı Bey’den bir mesaj: “Sabahat Hanım, bugün çok güzel sohbet ettik. Kırk yedi dakika. Hepsi kayıtlı. Bir şey fark ettim ama. Sabahat Hanım’ın sesi bugün otuz yıl gençti.”'],
      [N, 'Kuzey ayrılırken sol yanağına bakmıştı. Bir saniye. Bir ışıkçı gölgesini kontrol eder gibi.', 'g4_kuzey_golge'],
      [N, 'Kuzey ayrılırken “merdiven getiririm” demişti. Bir planın da gölgesi olur, ama ilk gece görünmez.', 'g4_kuzey_plan'],
      [N, 'Elin telefonun üstünde donuyor. Bir mesaj daha düşüyor. Tek satır.'],
      [N, '“Kanaryanızın adı ne, Sabahat Hanım?”', 'oyalama_kanarya'],
      [N, '“Fasulyeyi kaç saat ıslattınız, Sabahat Hanım? Bir kere bir gece dediniz, bir kere iki saat.”', 'oyalama_fasulye'],
      [N, '“Tansiyon ilacınızın adı ne, Sabahat Hanım? Bir de, ilk telefonda bana tansiyonunuzun hiç çıkmadığını söylemiştiniz.”', 'oyalama_hasta'],
      [N, 'Sabahat Teyze’nin kanaryası yok. Hiç olmadı. Duru uydurdu. Savcı Bey bir soru soruyor. Cevabını bildiği bir soru.', 'oyalama_kanarya'],
      [N, 'Duru fasulyeyi uydurdu. Saatleri karıştırdı. Bir dolandırıcı bir tarifin saatini not etmiş. Cevabını bildiği bir soru soruyor.', 'oyalama_fasulye'],
      [N, 'Duru tansiyonu uydurdu. Savcı Bey ilk telefonun notlarını açmış. Cevabını bildiği bir soru soruyor.', 'oyalama_hasta']],
      gelecek: 'Cumartesi saat on dörtte on iki kadın bir salona sığacak, bir börek tepsisinin yanında boş bir kese duracak ve kapı çalınca kimin açacağına sen karar vereceksin.' }
  }
};
