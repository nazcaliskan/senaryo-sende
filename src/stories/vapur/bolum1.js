import { N } from '../_ortak.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 1: "Telsiz Sustu"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı.
// Oyuncu: küçük bir haber sitesinde (Kıyı Haber) çalışan genç bir gazeteci. Ulubay Yapım’ın parası ödenmeyen set işçileri
// üzerine dosya hazırlıyor; bu akşam 21.12’de isimsiz bir e-posta alıyor ve son vapura biniyor.
// Yapı: Karaköy iskelesi -> güverte (binme) -> büfe salonu (oturma, kapı, fırtına, mesaj) -> kapalı salon (ceset) ->
// büfe salonu (sorgular) -> karanlık -> bölüm sonu: Ece kayıp, salonun kapısı açık, Cemal’in telefonu yok.
//
// MEKÂN (yapıldı: vapur): vapur_salon — eski bir şehir hatları vapurunun yolcu salonu: ahşap sıralar, buğulu pencereler,
//   bir köşede çay ocağı ve büfe tezgâhı, tavanda titreyen floresanlar, duvarda can yeleği dolabı ve yedek anahtarın
//   asılı olduğu küçük pirinç çivi (şimdilik 'gazino').
// MEKÂN (yapıldı): vapur_guverte — açık güverte, gece, fırtına: ıslak tahtalar, korkuluk, halat yığınları, branda
//   örtülü cankurtaran sandalları, yukarıda ışığı yanan kaptan köşkü, uzakta Haydarpaşa ve Kadıköy ışıkları (şimdilik 'iskele').
// YENİ MEKÂN GEREKİYOR: vapur_kapali_salon — kaptan köşkünün hemen altındaki eski birinci mevki salonu: maun lambri,
//   kadife koltuklar, yeşil abajurlu masa, iki kapı (iç koridor kapısı ve güverteye açılan sürgülü kapı) (şimdilik 'oda').
// Karaköy iskelesi için 'sokak' kullanıldı (gece, yağmur, kapanan simit tezgâhı).
//
// YENİ KARAKTERLER (hikâyenin cast’ında): metin (makinist, yardımcı, isteğe bağlı flört), nazli (senarist), ece (oyuncu),
// sevim (Cemal’in eşi), bora (Cemal’in oğlu), hayri (kaptan), kemal (çaycı), cemal (yapımcı, yalnızca açılışta canlı).
// Sahnede olmayanlar: Fehime Teyze (arka sırada mandalina file’siyle uyuklayan yolcu) ve Fikret (vapura her gece
// binen, köşkün korkuluğunda oturan tek ayaklı martı).
//
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   tanistin / metinle_bindin / izledin_karakoy     Karaköy’de ne yaptın
//   nazli_yaninda / ece_yaninda / bora_yaninda     büfede kimin yanına oturdun
//   kapiyi_caldin / mesaj_attin                    23.24’te Cemal’e nasıl ulaşmaya çalıştın (ikisi de seni şüpheli yapar)
//   guvertede / izledin                            motor durunca nerdeydin
//   mesaji_gordun / nazli_yuzu / seslendin         23.50 mesajına tepkin
//   sayfalara_baktin / caya_baktin / kapiya_baktin  cesedin yanında neye baktın
//   sorgu_ece / sorgu_sevim / sorgu_bora / sorgu_kemal, ikinci   ilk sorgular (dördünden ikisi)
//   metinle_gittin / salonda_kaldin                ışıklar sönerken nerdeydin
// Güven: metin (kalp), ece, nazli.

// GÖREVLER VE MİNİ OYUNLAR: v1soguk soğuk açılış (gece yarısını beş geçe, ikinci çay) -> a1
//   a3n / a3e / a3b -> v1kemal büfede Kemal Usta (uzun konuşma) -> v1kemal2 -> a4
//   a10 -> v1sira geceyi sırala (sıra) -> a10b -> v1ara sorgudan önce salona bak (ara; vapur plakası) -> hub1
//   a11 süreli karar (varsayılan: salonda kal). Yeni bayraklar (sonraki bölümler kullanmaz): v1_kemal_dosya / v1_kemal_simit / v1_kemal_sus
export const bolum1 = {
  start: 'v1soguk',
  gorevler: [
    { id: 'v1_iz', ad: 'Son vapurun tanığı', alt: 'Bir yapımcı, kilitli bir kapı, yedi yolcu. Polis Kadıköy’de bekliyor. O zamana kadar gözün sende.',
      adimlar: [{ id: 'kemal', ad: 'Çaycıyla tanış' }, { id: 'iz', ad: 'Cesedin yanında bir iz bul' }, { id: 'saat', ad: 'Geceyi saat saat sırala' },
        { id: 'salon', ad: 'Sorgudan önce salona bak' }], gerek: 3,
      odul: { guven: { metin: +1 }, not: 'Metin sana daha çok güveniyor · ipucu: bir mesajı kimin yazdığını bazen noktalaması söyler.' } }],
  nodes: {
    v1soguk: { set: 'vapur', mood: 'gergin', soguk: true, lines: [
      [N, 'Gece yarısını beş geçiyor. İnce belli bir bardak, tepside titriyor. Üç kesme şeker, yan yana.'],
      [N, 'Bir koridor, bir kapı, bir yedek anahtar. Anahtar kilitte iki kez dönüyor.'],
      [N, 'Kapı açılıyor ve tepsi yere düşüyor. Çay halıya yayılıyor, şekerler bir yana kaçıyor.'],
      [N, 'Bir saat önce o odadaki adam hâlâ bağırıyordu. Sen de iskelede ıslanıyordun.']],
      next: 'a1' },

    // Uzun, karşılıklı konuşma: büfede Kemal Usta.
    v1kemal: { set: 'vapur', mood: 'gece', on: ['kemal'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Fikret biletsiz biner ama kimseye zararı yok.' }, { t: '(martıya bak)', y: 0 }, { t: 'Martı mı bu?', y: -1, ifade: 'saskin', cevap: 'Martı. Sen de bu vapura on yıl bin, sen de Fikret olursun.' }] },
      { satir: 9, secenekler: [{ t: 'Sağ ol, usta.', y: 1, cevap: 'Usta deme. Kemal de yeter.' }, { t: '(çayı üfle)', y: 0 }, { t: 'Nereden bildin?', y: -1, cevap: 'Otuz yıldır çay koyuyorum. Yüzünden okunuyor.' }] }],
      lines: [
      [N, 'Büfenin tezgâhında semaver fokurduyor. Kemal Usta üç parmaklı eliyle demliği çeviriyor, damla düşürmüyor.'],
      ['kemal', 'Ocak kapandı dediler sana, değil mi? Kapanmadı. Bu vapurda ocak kapanmaz, ben kapanırım.'],
      [N, '“Bir çay alabilir miyim?” diyorsun.'],
      ['kemal', 'Alırsın. Ama önce Fikret alır. Bak, köşkün korkuluğunda. O benim ilk müşterim.'],
      [N, 'Camın dışındaki tek ayaklı martı, adını duymuş gibi başını çeviriyor.'],
      ['kemal', 'Sen yolcu değilsin. Yolcu bu saatte uyur. Sen etrafa bakıyorsun.'],
      [N, '“Gazeteciyim” diyorsun. “Kıyı Haber.”'],
      ['kemal', 'Haber mi? Bu vapurda haber yok evladım. Dalga var, mazot var, bir de Fehime Teyze’nin mandalinası.'],
      [N, 'Bardağı önüne koyuyor. İki şeker. Sormadan.'],
      ['kemal', 'İki. Biliyordum. Bir alan sinirlidir, üç alan Cemal Bey’dir. İki alan, işini yapan.'],
      [N, 'Gülüyorsun. Kemal Usta gülmüyor ama bıyığının ucu kıpırdıyor. Demliğe dönüp bir bardak daha dolduruyor.'],
      ['kemal', 'Bu da onun. İnce belli, üç şeker. On altı yıldır aynı bardak. Bir gün de “eline sağlık” demedi.'],
      [N, 'Dosyan montunun altında, bir karış ötede. İlk sayfada bir satır: “K. Usta, sağ el, iki parmak.”'],
      ['kemal', 'Sen bir şey soracaksın. Yüzünden belli. Sor bakalım, çay soğumadan.']],
      ipucu: 'Kemal Usta bu vapurda herkesi görür, kimse onu görmez. Ona nasıl baktığın, ileride ne anlatacağını değiştirir.',
      choices: [
        { t: '“Usta, elini soracağım. 2009, ışık direği. Dosyamda varsın.”', to: 'v1kemal2', set: 'v1_kemal_dosya', adim: 'v1_iz.kemal' },
        { t: '“Simit kaldı mı? Fikret’le yarı yarıya.”', to: 'v1kemal2', set: 'v1_kemal_simit', adim: 'v1_iz.kemal' },
        { t: 'Bir şey sorma. Çayını iç, bardağı kendin yıka.', to: 'v1kemal2', set: 'v1_kemal_sus' }] },

    v1kemal2: { set: 'vapur', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Kemal Usta elini bezin altına sokuyor. Bir süre semavere bakıyor, sana değil.', 'v1_kemal_dosya'],
      ['kemal', 'Dosyanda varım demek. İyi. Bir yerde varmışım bari. Jenerikte yoktum.', 'v1_kemal_dosya'],
      ['kemal', 'Sonra konuşuruz. Bu gece değil. Bu gece adamın çayı soğumasın.', 'v1_kemal_dosya'],
      [N, 'Tezgâhın altından son simidi çıkarıyor, ikiye bölüyor. Yarısı sana, yarısı cama.', 'v1_kemal_simit'],
      ['kemal', 'Fikret camdan yemez ama düşünce güzel. Hadi. Sen de iki şekerlisin, sen de bizdensin.', 'v1_kemal_simit'],
      [N, 'Çayını içiyor, bardağı yıkayıp ters çeviriyorsun. Kemal Usta bunu görüyor. Bir şey demiyor ama bezini sana uzatıyor.', 'v1_kemal_sus'],
      ['kemal', 'Bunu bilen az kalmış. Herkes bırakır gider.', 'v1_kemal_sus'],
      [N, 'Tepsiye üç kesme şeker diziliyor. Kemal Usta saate bakıyor.']],
      next: 'a4' },

    // Mini oyun (sıra): Kaptan soru sormayı sana bıraktı. Önce saatler.
    v1sira: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Boş bir sıraya oturuyorsun. Ellerin hâlâ titriyor. Kalemi sıkı tut. Önce saatler.']],
      ipucu: 'Saatler yalan söylemez. İnsanlar söyler. Neyin neyden önce olduğunu bilirsen yalanı yakalarsın.',
      oyun: { tur: 'sira', soru: 'Bu gece ne zaman ne oldu? Sırayla yaz.', hata: 3, kartlar: [
        'Cemal salona girip kapıyı içeriden kilitliyor',
        'Kemal Usta ilk çayı götürüyor',
        'Fırtına çıkıyor, senarist lavaboya gidiyor',
        'Motor duruyor, vapur denizin ortasında kalıyor',
        'İki telefona aynı mesaj düşüyor',
        'Kemal Usta yedek anahtarla kapıyı açıyor'],
        sonucMetni: { dogru: 'Saat saat, dakika dakika. On biri elliyle gece yarısı arasında bir boşluk var.', yanlis: 'Saatler birbirine giriyor. Defterin yarısı karalama. Yine de bir şey göze batıyor.' } },
      choices: [
        { t: 'Geceyi sıraladın.', to: 'a10b', sonuc: 'dogru', adim: 'v1_iz.saat' },
        { t: 'Saatleri kabaca yazdın.', to: 'a10b' }] },

    // Mini oyun (ara): sorgudan önce yolcu salonuna bir tur.
    v1ara: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Kaptan kapıda, kollarını kavuşturmuş. Kimse salondan çıkamıyor. Ama salonun içinde yürümek yasak değil.'],
      [N, 'Herkes bir yerde oturuyor ve herkes bir şey bırakmış. Sorgudan önce bir tur.']],
      ipucu: 'İnsanlar susar, eşyalar susmaz. Kimin nerede oturduğuna, neyi nerede unuttuğuna bak.',
      oyun: { tur: 'ara', soru: 'Sorgudan önce salonda ne var, ne yok?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_sira', ad: 'Ahşap sıra', t: 'Sobanın yanındaki sırada bir kule: dosya, defter, dolma kalem. En üst sayfanın sonunda tek, kararlı bir nokta.' },
          { yer: 'can', ad: 'Can simidi', t: 'Can simidinin dibinde ıslak bir izmarit. Filtresinde koyu kırmızı ruj. Biri güverteden döndü ve bunu attı.' },
          { yer: 'koridor', ad: 'Kırmızı halı', t: 'Islak halının ortasında gümüş bir matara kapağı. Matara Bora’nın cebinde, kapağı burada. Acelesi varmış.' },
          { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Duvar saatinin camı buğulanmış, akrebi görünmüyor. Bu gece herkes saate telefonundan bakıyor.' },
          { yer: 'sag_sira', ad: 'Sağdaki sıra', bos: true, t: 'Sıranın altında bir mandalina. Fehime Teyze’nin. Bu gece kaybolan tek şey bu olsaydı keşke.' }],
        sonucMetni: { tamam: 'Bir nokta, bir ruj, bir matara kapağı. Herkes bu salonda bir iz bırakmış. Şimdi sırayla soracaksın.', eksik: 'Kaptan öksürüyor: “Gazeteci, otur artık.” Turun yarım kalıyor.' } },
      choices: [
        { t: 'Salona baktın.', to: 'hub1', sonuc: 'tamam', adim: 'v1_iz.salon' },
        { t: 'Salona şöyle bir göz attın.', to: 'hub1' }] },

    // ---------- Karaköy iskelesi ----------
    a1: { set: 'iskele', bolum: 'Bölüm 1 · Telsiz Sustu', mood: 'gece', on: ['metin'], delil: 'ihbar', lines: [
      [N, 'Bu gece son vapura yedi yolcu binecek, ama Kadıköy’e yalnızca altı kişi inecek.'],
      [N, 'Karaköy iskelesi. Kasım, saat on biri beş. Yağmur yatay yağıyor. Simitçi son iki simidi poşete atıp tezgâhı kapatıyor.'],
      [N, 'Sen {ad}, Kıyı Haber’in muhabirisin. Buraya bir e-posta yüzünden geldin. Gönderen yok, imza yok.'],
      [N, 'Mesaj tek cümle: “Son vapur kimseyi beklemez; bu gece Cemal Ulubay her şeyi anlatacak. Karaköy, 23.15. Kapalı salon.”'],
      [N, 'Cemal Ulubay: yirmi yıldır akşam dizilerinin patronu. Altı aydır peşindesin.'],
      [N, 'Setlerinde parası ödenmeyen ışıkçılar, sakatlanan işçiler, kapanan davalar. Dosyan hazır. Eksik olan tek şey onun ağzından çıkacak bir cümle.'],
      [N, 'Kalasın başında lacivert tulumlu genç bir adam halatı babaya sarıyor. Elleri gres içinde.'],
      ['metin', 'Son vapur bu. Binecek misin, bakacak mısın? Bakacaksan çay ocağı kapandı, haberin olsun.'],
      [N, 'İskelenin girişinde siyah bir araba duruyor. Üç şemsiye açılıyor. Altlarından bir aile, bir maiyet, bir mahkeme heyeti karışımı bir kalabalık geliyor.'],
      [N, 'En önde Cemal Ulubay. Gri saçlar geriye taranmış, paltosunun yakası kalkık.'],
      [N, 'Koltuğunun altında kadife bir kese, ağzından bronz bir vapur maketinin bacası görünüyor. Geçen ay aldığı ödül. Yanından ayırmıyor demek.'],
      [N, 'Arkasında dimdik yürüyen, kimseye kolunu vermeyen bir kadın: karısı Sevim Ulubay. Onun arkasında telefona gömülmüş oğlu Bora. Bir de sarı saçlı genç bir kadın: dizinin yeni yüzü Ece Dalgıç.'],
      [N, 'En arkada, iki adım geride, şemsiyesiz, koyu paltolu orta yaşlı bir kadın.'],
      [N, 'Kalın bir dosyayı paltosunun altına saklamış. Gözü önündeki adamın kolunun altındaki bronz vapurdan hiç ayrılmıyor.']],
      ipucu: 'Bu iskelede kimin yüzünü önce gördüğün, gecenin geri kalanında kime ne kadar yakın duracağını belirler.',
      choices: [
        { t: 'Cemal Ulubay’ın önüne çık, kendini tanıt.', to: 'a2', set: 'tanistin', toast: 'Cemal Ulubay seni tanıdı. Bu iyi bir şey değil.' },
        { t: 'Halatı tutan makiniste dön: “Bu kalabalık her gece mi biner?”', to: 'a2', set: 'metinle_bindin', guven: { metin: +1 }, toast: 'Makinist ilk kez gülümsedi.' },
        { t: 'Simitçinin tentesinin altına çekil, kimin kime nasıl baktığını izle.', to: 'a2', set: 'izledin_karakoy', toast: 'Kimse seni fark etmedi. Sen herkesi fark ettin.' }] },

    a2: { set: 'iskele', mood: 'gece', on: ['cemal', 'hayri', 'kemal'], lines: [
      [N, 'Önüne çıkıyorsun. Cemal Ulubay durmuyor bile. Seni bir fatura inceler gibi süzüyor.', 'tanistin'],
      ['cemal', 'Kıyı Haber. Işıkçıların avukatı sensin, değil mi?', 'tanistin'],
      ['cemal', 'Mail atıp duran. Gecenin bu saatinde bir de iskelede mi bekliyorsun beni?', 'tanistin'],
      [N, 'Cevap beklemiyor. Kalası geçerken omzunun üstünden: “Vapur herkesin. Bin. Ama kapımı çalma.” Ne misafirperverlik.', 'tanistin'],
      [N, 'Makinist halatı son kez çekiştirip doğruluyor. Kalabalığa, sonra sana bakıyor.', 'metinle_bindin'],
      ['metin', 'Her perşembe. Adam bu vapuru kiralamış gibi biner. Kaptana para verir, yukarıdaki kapalı salonu açtırır.', 'metinle_bindin'],
      ['metin', 'Ben Metin, bu arada. Makinist. Motorun nabzını tutan.', 'metinle_bindin'],
      [N, 'Elini uzatacak gibi oluyor, gresi görünce vazgeçiyor.', 'metinle_bindin'],
      [N, 'Bakışını yakalıyor. İkiniz birden başka yöne dönüyorsunuz.', 'metinle_bindin'],
      [N, 'Tentenin altından herkesi görüyorsun. Sevim kocasının şemsiyesine bir kez bile girmiyor. Bora babasının adımına uymamak için bilerek yavaşlıyor. Aile fotoğrafı için kötü gece.', 'izledin_karakoy'],
      [N, 'Şemsiyesiz kadın kalasın başında durup vapurun adına bakıyor. Dudakları kıpırdıyor. Okuyor mu, dua mı ediyor?', 'izledin_karakoy'],
      [N, 'Kalası geçiyorsun. Güverte ayağının altında kalkıp iniyor. Mazot ve tuz kokusu.'],
      [N, 'Kaptan köşkünden beyaz bıyıklı, apoletleri solmuş bir adam iniyor: Kaptan Hayri. Cebinden bir anahtar destesi çıkarıyor.'],
      ['hayri', 'Cemal Bey, salonunuz hazır. Kaloriferi yaktırdım. Kemal Usta çayınızı getirecek.'],
      [N, 'Köşkün hemen dibinde, ahşap bir kapının üstündeki pirinç tabelada eski harflerle “Birinci Mevki” yazıyor.'],
      [N, 'Elinde tepsiyle ak saçlı, beyaz önlüklü bir adam geçiyor. Sağ elinin iki parmağı yok, tepsiyi kalan üç parmakla dengeliyor.'],
      [N, 'Kemal Usta, bu vapurun çaycısı.'],
      ['cemal', 'Saat on ikiye kadar kimse rahatsız etmesin. Kim olursa olsun. Sevim, sen de.'],
      [N, 'Sevim cevap vermiyor. Şemsiyesini silkeliyor, damlalar kocasının ayakkabılarına sıçrıyor. Bilerek mi? Tahmin et.'],
      [N, 'Cemal’in gözü bir an şemsiyesiz kadına takılıyor. Kısa, sert bir bakış. Kadın dosyasını göğsüne bastırıyor.'],
      [N, 'Birinci Mevki’nin kapısı Cemal Ulubay’ın arkasından kapanıyor ve kilit içeriden iki kez dönüyor.'],
      [N, 'Vapur düdüğünü çalıyor. Saat on biri on beş geçiyor.'],
      [N, 'Bora kapanan kapıya bakıp omuz silkiyor. Otuz bir yıllık, antrenmanlı bir omuz silkme.'],
      [N, 'Ece pirinç tabelaya dokunup parmağını sıcakmış gibi çekiyor. Nazlı kapıya hiç bakmıyor. Gözü köşkte, dümendeki kaptanda.']],
      next: 'a2b' },

    a2b: { set: 'iskele', mood: 'gece', on: ['metin'], lines: [
      [N, 'Dosyanı montunun altında tutuyorsun. Altı ayın isimleri, tarihleri, ödenmemiş yevmiyeleri.'],
      [N, 'İlk sayfada bir liste duruyor: Ulubay Yapım’ın setlerinde yaralanan işçiler.'],
      [N, 'En eskisi 2009. Yanında senin yazın: “K. Usta, ışık direği devrildi, sağ el, iki parmak. Tazminat yok. Şu an nerede, bilinmiyor.”'],
      [N, 'Altında bir not daha: “Senarist N. Erk, yirmi yıldır aynı yapımcıyla. Hiç konuşmadı. Konuşur mu?” Altını iki kez çizmişsin. Neden, hatırlamıyorsun.'],
      ['metin', 'Islanacak o kâğıtlar. İçeri gir. Bu gece hava bozacak; kaptan haber dinledi, yüzü düştü.', 'metinle_bindin'],
      [N, 'Metin güverteye bir kova talaş serpiyor, sana bakmadan konuşuyor.', 'metinle_bindin'],
      ['metin', 'Bu vapurun bir huyu var: kasımda son seferde hep bir şey olur. Kemal Usta’ya sorarsan anlatır. Yirmi yıl önce de bir kasım gecesiydi.', 'metinle_bindin'],
      [N, 'Hoparlörden kaptanın sesi: “Kadıköy’e yaklaşık yirmi beş dakikada varmayı umuyoruz. Lütfen salonda kalınız.” Umuyoruz. Kaptanlar genelde ummaz.'],
      [N, 'İlk dalga baş tarafa vuruyor, köpük ayakkabılarına kadar geliyor. Salonun kapısını itiyorsun.']],
      next: 'a3' },

    // ---------- Büfe salonu ----------
    a3: { set: 'vapur', mood: 'gece', on: ['nazli', 'ece', 'bora', 'sevim'], lines: [
      [N, 'Yolcu salonu yarı karanlık. Floresanların yarısı yanmıyor, yarısı titriyor. Buğulu bir cama biri kalp çizmiş, içinden yağmur akıyor.'],
      [N, 'Tezgâhın arkasında pirinç bir çivi. Çivide “B. Mevki” yazan tek bir anahtar. Yedek anahtar.'],
      [N, 'Yolcular dağılıyor. Sevim Ulubay en öndeki sıraya oturup çantasını dizlerine alıyor ve kimseye bakmıyor.'],
      [N, 'Bora en arkaya gidip iç cebinden gümüş bir matara çıkarıyor. Gecenin tek sadık yol arkadaşı.'],
      [N, 'Ece cam kenarında bir senaryo açıyor, dudakları kıpırdıyor.'],
      [N, 'Şemsiyesiz kadın sobanın yanına oturuyor, ıslak paltosunu çıkarmıyor. Dosya, üstüne defter, üstüne dolma kalem. Düzenli bir kule.'],
      [N, 'Arkada kucağında file dolusu mandalinayla yaşlı bir kadın uyukluyor. Her dalgada başı bir yana düşüyor. Bir mandalina sıranın altına yuvarlanıyor.'],
      [N, 'Camın dışında, köşkün korkuluğunda tek ayaklı bir martı. Rüzgârda kıpırdamıyor.'],
      [N, 'Kemal Usta ona bakıp “Fikret yine bindi” diye mırıldanıyor. Bu vapurun biletsiz müdavimleri de var.'],
      [N, 'Yedi yolcu, bir kaptan, bir makinist, bir çaycı. Bir de yukarıda, kilitli bir kapının ardında bir adam.'],
      [N, 'Islak montunu boş bir sıranın arkasına asıyorsun. Nereye oturuyorsun?']],
      ipucu: 'Yanına oturduğun kişinin gecesini, saat saat, en yakından sen göreceksin.',
      choices: [
        { t: 'Sobanın yanındaki şemsiyesiz kadının yanına otur.', to: 'a3n', set: 'nazli_yaninda', guven: { nazli: +1 } },
        { t: 'Ezber yapan genç oyuncunun karşısına geç.', to: 'a3e', set: 'ece_yaninda', guven: { ece: +1 } },
        { t: 'En arkaya, mataralı oğlun bir sıra önüne otur.', to: 'a3b', set: 'bora_yaninda' }] },

    a3n: { set: 'vapur', on: ['nazli'], lines: [
      [N, 'Yanına oturuyorsun ve sobanın sıcağı yüzüne vuruyor.'],
      [N, 'Kadın başını kaldırmadan defterini kapatıyor. Ama önce sayfanın sonuna kararlı, tek bir nokta koyuyor.'],
      ['nazli', 'Gazetecisin. Yüzünden belli. Gazeteciler yolcu gibi oturmaz; bir şey olacakmış gibi otururlar.'],
      ['nazli', 'Nazlı Erk. Senaristim. Yirmi yıldır Cemal Bey’in dizilerini yazarım.'],
      ['nazli', 'Jeneriklerde adımı ararsan bulamazsın. Küçük harflerle, en sonda, ışıkçıdan sonra.'],
      [N, 'Gülümsüyor. Gözleri katılmıyor.'],
      [N, 'Üstünden acımsı bir koku geliyor. Limon kabuğu gibi ama daha keskin. Bergamot.'],
      [N, 'Defterine küçük, dik bir yazıyla yazıyor. Her cümlenin sonunda kalemi kaldırıp bir an bekliyor, sonra işaretini koyuyor.'],
      ['nazli', 'Sen de yazıyorsun, değil mi? Haber. Haberin sonu olmaz; ertesi gün başka haber gelir.'],
      ['nazli', 'Romanın sonu olur. Ben sonu olan şeyleri severim.'],
      [N, 'Dosyasından daktiloyla yazılmış, sararmış sayfalar taşıyor. En üsttekinde tek kelime: VAPUR.'],
      [N, 'Nazlı dosyayı kapatıyor. Fark etmeden. Ya da fark ederek.'],
      ['nazli', 'Yarın basın toplantısı var. Yeni dizinin adını açıklayacak.'],
      ['nazli', 'Bu gece de yazdıklarımı son kez okuyor. Saat on ikiye kadar kimse rahatsız etmeyecek, duydun.']],
      next: 'v1kemal' },

    a3e: { set: 'vapur', on: ['ece'], lines: [
      [N, 'Karşısına oturuyorsun. Ece seni tanımaya çalışıyor, tanıyamıyor. Rahatlıyor.'],
      ['ece', 'Hayranı değilsin, değil mi? Hayranlar bu saatte vapura binmez. Gazetecisin.'],
      ['ece', 'Allahım. Bu gece olmaz.'],
      [N, 'Tırnaklarını yemiş. Sol yüzük parmağında yeni çıkarılmış bir yüzüğün beyaz izi. Kulaklarında incecik, gümüş, damla küpeler.'],
      ['ece', 'Bir şey söylemeyeceğim. Ne yazarsan yaz. Yalnız bir şey: o adamın dizisinde oynamak, onun vapurunda yolculuk yapmak gibi.'],
      ['ece', 'Binersin, sonra ortada durur. İnemezsin.'],
      [N, 'Kendi cümlesine şaşırıp senaryoya bakıyor. Oradan okumuş gibi.'],
      [N, 'Senaryonun kapağında yeni dizinin adı: “Kırk Bir.” Altında el yazısı: “Sahne 41 perşembe gecesi, salonda.” Ece kapağı kapatıyor.'],
      [N, 'Saat on biri on sekiz. Ece montunu omzuna atıyor.'],
      ['ece', 'Sigara içeceğim. Güvertede. Arkamdan gelme.']],
      next: 'v1kemal' },

    a3b: { set: 'vapur', on: ['bora'], lines: [
      [N, 'Bir sıra önüne oturuyorsun. Arkandan matara kapağı dönüyor, konyak kokusu ensene geliyor.'],
      ['bora', 'Babamla röportaj yapmaya mı geldin? Kolay gelsin.'],
      ['bora', 'Ben otuz bir yıldır deniyorum. Daha soru sormaya fırsat bulamadım.'],
      [N, 'Telefonunu omzunun üstünden uzatıyor. Gönderen: Babam.'],
      [N, 'Hepsi büyük harf. Ne nokta var ne virgül.'],
      [N, '“BİNMEDİYSEN BİNME BORA PARA YOK KONUŞMAYACAĞIM”'],
      ['bora', 'Babamın bütün mesajları böyle. Bağırarak yazar.'],
      ['bora', 'Annem yirmi yıl önce bir virgül koymasını söylemiş; o gün bugündür koymuyor. İnadından.'],
      [N, 'Ekranın köşesinde bir bahis sitesinden kırmızı bir bildirim. Bora başparmağıyla siliyor. Sen gördün tabii.'],
      ['bora', 'Yarın vasiyetini değiştirecekmiş. Annem söyledi. Beni de, annemi de.'],
      ['bora', 'Neyse. Bu gece yeni dizisini kutluyor. Biz de alkışlıyoruz.']],
      next: 'v1kemal' },

    a4: { set: 'vapur', mood: 'gece', on: ['kemal'], lines: [
      [N, 'On biri yirmi iki. Kemal Usta tepsiye ince belli bir bardak ve üç kesme şeker koyup koridora dönüyor.'],
      [N, 'Tam o sırada Nazlı’nın telefonu titriyor. Ekranda isim yok. Tek bir harf.', 'nazli_yaninda'],
      [N, 'İki dakika hiç konuşmadan dinliyor. Sonunda sadece “Tamam” deyip kapatıyor, telefonu dosyasının altına koyuyor.', 'nazli_yaninda'],
      [N, 'İki dakika sonra Kemal Usta boş tepsiyle dönüyor.'],
      ['kemal', 'Telefonda. Bağırıyor. “Yirmi yıl oldu, kimse hatırlamıyor” diyor.'],
      ['kemal', 'Çayına bakmadı bile. Gece yarısı bir tane daha istedi.'],
      [N, 'Ece’nin yeri boş. Camın dışında, güvertede bir çakmak yanıp sönüyor.', '!ece_yaninda'],
      [N, 'E-postayı bir daha açıyorsun: “Bu gece her şeyi anlatacak.”'],
      [N, 'Birinci Mevki koridorun sonunda, on adım. Ama adam açık açık söyledi: kim olursa olsun.']],
      ipucu: 'Cemal Ulubay’a ulaşmanın iki yolu var. İkisi de bir iz bırakır; biri sesi, biri yazıyı.',
      choices: [
        { t: 'Koridora çık, kapıyı çal.', to: 'a4k', set: 'kapiyi_caldin', toast: 'Bu gece o kapıyı çalan ilk kişi değilsin.' },
        { t: 'Kapıyı çalma; ona kısa bir mesaj yaz.', to: 'a4m', set: 'mesaj_attin', toast: 'Mesaj gitti. Bu mesaj bir yerde kalacak.' }] },

    a4k: { set: 'vapur', mood: 'gergin', on: [], delil: 'nazli_bekleniyor', lines: [
      [N, 'Koridor dar, halı ıslak ayak izleriyle kararmış. Kapının altından sarı bir ışık sızıyor.'],
      [N, 'İçeriden Cemal’in sesi. Telefonda. Bir yükseliyor, bir alçalıyor.'],
      [N, '“Güverteden gel dedim. Koridorda Sevim görür.” Sonra sessizlik. Telefon masaya bırakılıyor.'],
      [N, 'İki kez tıklatıyorsun. Nazikçe.'],
      ['cemal', 'Kim o? Ece, sen misin yine?'],
      ['cemal', 'Söyledim, iki milyon. Bir kuruş eksik değil.'],
      [N, 'Adını, gazeteden olduğunu, beş dakika istediğini söylüyorsun.'],
      ['cemal', 'Bir de sen mi? Bu gece herkes mi kapımda? Git, Nazlı’ya söyle, cevabım aynı.'],
      ['cemal', 'Sen de git. Yarın basın toplantısında sorarsın.'],
      [N, 'Ayak sesleri uzaklaşıyor. Bir sandalye çekiliyor. Sonra hiçbir şey.'],
      [N, 'Nazlı’ya söyle. Neden Nazlı?'],
      [N, 'Peki cevap ne? Saatine bakıyorsun: on biri yirmi dört.']],
      next: 'a5' },

    a4m: { set: 'vapur', on: [], lines: [
      [N, 'Numarasını aylar önce bir set işçisinden almıştın. Hiç cevap vermemişti. Yine de yazıyorsun.'],
      [N, '“Sayın Ulubay. Vapurdayım. Salonunuzun on adım ötesindeyim. Beş dakikanızı istiyorum. Işıkçılar için.”'],
      [N, 'Gönderiyorsun. On biri yirmi dört. İki gri tik.'],
      [N, 'Sonra ikisi de mavi. Okudu.'],
      [N, 'Cevap yok. “Yazıyor...” beliriyor, kayboluyor.'],
      [N, 'Bir daha beliriyor, bir daha kayboluyor. Dünyanın en gergin üç noktası.']],
      next: 'a5' },

    a5: { set: 'vapur', mood: 'gergin', on: ['nazli', 'sevim', 'bora'], lines: [
      [N, 'On biri yirmi sekiz. Fırtına vapurun böğrüne omuz atıyor, salon sağa yatıyor. Bardaklar kayıyor, biri kırılıyor.'],
      [N, 'Fehime Teyze’nin filesinden üç mandalina kaçıp sıraların altında yarışa başlıyor. Kadın uyanmıyor bile.'],
      [N, 'Kemal Usta bütün ağırlığıyla semavere sarılmış.'],
      [N, 'Nazlı telefonunu cebine koyup ayağa kalkıyor.', 'nazli_yaninda'],
      ['nazli', 'Midem. Bu vapurlar her seferinde.', 'nazli_yaninda'],
      ['nazli', 'Lavaboya gidiyorum. Dosyama göz kulak olur musun?', 'nazli_yaninda'],
      [N, 'Dosyayı dizine bırakıyor. Ağır. Kapağında bergamot kokusu.', 'nazli_yaninda'],
      [N, 'Arkasından bakıyorsun. Önce lavabo koridoruna değil, salonun arka kapısına yürüyor. Sonra fikrini değiştirip koridora dönüyor. Ya da sana öyle geliyor.', 'nazli_yaninda'],
      [N, 'Sobanın yanındaki senarist kalkıp koridora yürüyor. Dosyası sırada kalıyor, paltosu üstünde.', '!nazli_yaninda'],
      [N, 'Ece arka kapıdan giriyor. Sırılsıklam, rimeli akmış. Koyu vişne rujunun bir yanı silinmiş, çenesine kaymış.'],
      [N, 'Kimseye bakmadan yerine oturup elini kulağına götürüyor.'],
      [N, 'Bir şeyi yokluyor. Yüzü bembeyaz.'],
      ['bora', 'Ne o yıldız hanım? Babam sözleşmeni yırttı mı, yoksa sen mi onunkini?'],
      ['sevim', 'Bora. Sus.'],
      [N, 'Sevim bunu söylerken telefondan gözünü ayırmıyor. İki parmakla hızlı hızlı birine yazıyor.'],
      [N, 'Martı gitmiş. Saat on biri otuz. Martılar bazen insanlardan önce bilir.']],
      route: [['nazli_yaninda', 'a6n'], ['', 'a6']] },

    a6n: { set: 'vapur', on: ['nazli'], delil: 'islak_sac', lines: [
      [N, 'Altı dakika sonra Nazlı dönüyor. Dosyasını alıp “Sağ ol” diyor.'],
      [N, 'Saçları ıslak. Kulaklarının arkasından boynuna su iniyor. Paltosunun omuzlarında yağmur damlaları.'],
      [N, 'Ama lavabo vapurun içinde, koridorun ortasında. Oraya gidip gelenin saçı ıslanmaz.'],
      ['nazli', 'Lavabonun penceresi açıkmış. Rüzgâr içeri yağmuru doldurmuş. Bu vapurda hiçbir şey kapanmıyor.'],
      [N, 'Peçeteyle boynunu siliyor. Elleri hiç titremiyor.'],
      [N, 'Sadece peçeteyi dört kez katlıyor, kenarlarını tırnağıyla bastırıyor, cebine koyuyor.']],
      next: 'a7' },

    a6: { set: 'vapur', on: ['nazli'], lines: [
      [N, 'Birkaç dakika sonra senarist dönüp sobanın yanına oturuyor.'],
      [N, 'Uzaktan bir şey dikkatini çekiyor: peçeteyle önce boynunu, sonra ensesini siliyor. Peçeteyi özenle katlayıp cebine koyuyor.'],
      [N, 'Sobanın dibinde oturan biri neden ensesini siler? Vapur yine yatıyor, düşünce dağılıyor.']],
      next: 'a7' },

    a7: { set: 'vapur', mood: 'gergin', on: ['metin', 'kemal'], lines: [
      [N, 'On biri otuz sekiz. Ayağının altındaki o tanıdık titreşim, vapurun kalbi, bir kez takılıyor.'],
      [N, 'İki kez. Ve duruyor.'],
      [N, 'Sessizlik o kadar büyük ki fırtınanın sesi iki katına çıkıyor. Floresanlar sönüp yanıyor.'],
      [N, 'Metin elinde kocaman bir fenerle salondan koşarak geçiyor.'],
      ['metin', 'Kimse ayağa kalkmasın! Motor sustu, yakıt borusu olabilir.'],
      ['metin', 'Kaptan demir attıracak. Panik yok!'],
      [N, 'Bora gülüyor. Kimse bir şeye gülmemişken.'],
      [N, 'Sevim bakmadan elini kaldırıyor, Bora susuyor. Kumandadan hızlı.'],
      [N, 'Metin kapıda durup gözüyle seni buluyor.'],
      ['metin', 'Güvertede iki ele ihtiyacım var. Dikkatli iki ele.', 'metinle_bindin'],
      ['kemal', 'Bu vapur yirmi yıldır böyle durmamıştı. Bir kere durmuştu. O da...'],
      [N, 'Kemal Usta cümlesini bitirmeden bezini semavere asıyor.']],
      ipucu: 'Dışarıda deniz, içeride yüzler. Hangisini izlersen o sana bir şey gösterecek.',
      choices: [
        { t: 'Metin’in peşinden güverteye çık.', to: 'a7g', set: 'guvertede', guven: { metin: +1 }, toast: 'Metin sana yağmurluğunu uzattı.' },
        { t: 'Salonda kal. Floresan titrerken yüzleri izle.', to: 'a7s', set: 'izledin' }] },

    a7g: { set: 'vapur_guverte', mood: 'gece', on: ['metin', 'hayri'], lines: [
      [N, 'Güvertede rüzgâr nefesini ağzından alıyor. Metin yağmurluğunu omzuna atıyor, tulumla kalıyor.'],
      ['metin', 'Halatı tut. Bırakma. Ben söyleyince sar.'],
      [N, 'Halatı tutuyorsun ve avuçların alev alev yanıyor.'],
      [N, 'Metin zinciri çözüyor, çapa gürültüyle denize iniyor. Vapur bir silkinip yerinde kalıyor.'],
      [N, 'Yukarıda köşkün camında Kaptan Hayri. Telsizin ahizesini ağzına dayamış, bağırıyor.'],
      [N, 'Ahizenin kablosu kopuk gibi sallanıyor. Kimse cevap vermiyor.'],
      [N, 'Köşkün dibinde Birinci Mevki’nin güverteye açılan ikinci kapısı: sürgülü, camlı.'],
      [N, 'Kapı aralık. Perdesi dışarı taşmış, bayrak gibi çırpınıyor.'],
      [N, 'Aralıktan sarı ışık ve masanın bir köşesi. Masada uçuşan kâğıtlar.'],
      ['metin', 'Cemal Bey kapıyı açık bırakmış. Sayfaları uçacak, sonra bizi suçlar.'],
      [N, 'Metin kapıyı itip kapatıyor ama sürgü dışarıdan oturmuyor. Kapı yine bir parmak aralık kalıyor.'],
      [N, 'Dönerken bacağın bir şeye takılıyor. Korkuluğun dibinde küçük, beyaz bir şey.'],
      ['metin', 'Gel. Burası yetişkinler için bile fazla. Saçların...'],
      [N, 'Elini saçına uzatacak gibi oluyor, gresi görüp vazgeçiyor.'],
      [N, 'İkinci kez oldu. Saymaya başladığını fark ediyorsun. Gazeteci her şeyi sayar.']],
      next: 'a8' },

    a7s: { set: 'vapur', mood: 'gergin', on: ['sevim', 'bora', 'nazli', 'ece'], lines: [
      [N, 'Floresan her sönüşte salon başka bir fotoğrafa dönüyor. Yandı.'],
      [N, 'Sevim telefona fısıldıyor: “Yarın sabah dokuzda. Evet. İmzalamadan önce.” Kapatıp çantasına koyuyor.'],
      [N, 'Bora kalkıp matarayı cebine sokuyor ve koridora yürüyor.'],
      [N, 'Kimse nereye gittiğini sormuyor. Saat on biri otuz dokuz.'],
      [N, 'Ece camdan dışarı bakıyor, bir eli kulağında.'],
      [N, 'Dudaklarını ısırıyor. Bir şey kaybetmiş ve nerede kaybettiğini çok iyi biliyor.'],
      [N, 'Nazlı defterine yazıyor. Floresan sönünce bile karanlıkta yazmaya devam ediyor.'],
      [N, 'Üç dakika sonra Bora dönüyor. Yüzü kireç gibi.'],
      [N, 'Ayakkabılarının burnundan su damlıyor. Matarayı tek dikişte bitiriyor.'],
      [N, 'Koridor kupkuru. Bora nereden ıslandı?']],
      next: 'a8' },

    a8: { set: 'vapur', mood: 'gece', on: ['sevim', 'nazli', 'kemal'], delil: 'mesaj', lines: [
      [N, 'On biri elli. İki telefon aynı anda titriyor: Sevim’inki ve Nazlı’nınki.'],
      [N, 'Sevim ekrana bakıp kaşlarını kaldırıyor, herkes duysun diye okuyor.'],
      ['sevim', '“Kapıyı kilitledim; kimse gelmesin. Sahne kırk biri bitiriyorum. Rüzgâr sayfaları alıyor.”'],
      ['sevim', 'Tamam Cemal. Sen bilirsin Cemal. Kim geliyor ki zaten?'],
      [N, 'Nazlı telefonuna bakıp başını sallıyor. Aynı mesaj. Ekranı ters çeviriyor.'],
      ['nazli', 'Bana da. Demek bitirmek üzere.'],
      ['nazli', 'Sahne kırk bir, ikinci perdenin sonu. Bilirim; ben yazdım.'],
      ['kemal', 'Gece yarısı çayını istedi. Rüzgâr sayfaları alıyorsa kapıyı kapatsın, ben ne diyeyim.'],
      [N, 'Salon bir an rahatlıyor. Adam yukarıda.'],
      [N, 'Kızgın, kibirli, ama sağ. Fırtına dinince her şey eskisi gibi olacak. Öyle sanıyorlar.'],
      [N, 'Bora gözlerini kapatıyor. Ece camdaki kalbe bir çizgi daha ekleyip ikiye bölüyor. Kemal Usta ikinci çayın bardağını hazırlıyor.'],
      [N, '“Kapıyı kilitledim; kimse gelmesin.” Kafanda bir daha okuyorsun.'],
      [N, 'Bir tek sen rahatlamıyorsun. Bir şey kulağına takılıyor ama ne?']],
      ipucu: 'Mesajın kendisine mi, onu alanlara mı, yoksa onu gönderen adama mı bakacaksın? Üçü de başka bir şey söylüyor.',
      choices: [
        { t: 'Sevim Hanım’a yaklaş: “Mesajı görebilir miyim?”', to: 'a8a', set: 'mesaji_gordun', delil: 'noktali_virgul' },
        { t: 'Mesajı alan ikinci kişinin, senaristin yüzüne bak.', to: 'a8b', set: 'nazli_yuzu' },
        { t: 'Koridora çık, kapalı salonun kapısına seslen.', to: 'a8c', set: 'seslendin' }] },

    a8a: { set: 'vapur', on: ['sevim'], lines: [
      [N, 'Sevim sana böceğe bakar gibi bakıyor. Sonra omuz silkip telefonu uzatıyor. Ne kaybedecek ki?'],
      [N, 'Ekranda Cemal’in adı. Üstünde dünkü bir mesaj daha: “AKŞAM GELMİYORUM YEMEĞİ BEKLEME”.'],
      [N, 'Hepsi büyük harf. Tek bir noktalama yok.'],
      [N, 'Altında bu gecenin mesajı: küçük harfler, büyük harf sadece cümle başında.'],
      [N, 'Bir nokta, bir nokta daha. Ve “kilitledim”den sonra minicik, kıvrık bir işaret.'],
      [N, 'Noktalı virgül.'],
      ['sevim', 'Neye bakıyorsun öyle? Asistanına yazdırıyordur.'],
      ['sevim', 'Ya da o yeni telefon kendi düzeltiyor. Cemal ömründe virgül koymadı, noktalı virgülün ne olduğunu bilmez.'],
      [N, 'Sevim telefonu geri alıyor. Sen ekranın kapandığı yere bakmaya devam ediyorsun.'],
      [N, 'Asistanı mı? Asistanı bu vapurda değil. Telefon kendi düzeltiyorsa dünkü mesajı neden düzeltmedi?']],
      next: 'a9' },

    a8b: { set: 'vapur', on: ['nazli'], lines: [
      [N, 'Herkes Sevim’e bakarken sen Nazlı’ya bakıyorsun.'],
      [N, 'Telefonu titrediğinde ekrana bakmadan önce saatine baktı. Sonra telefona.'],
      [N, 'Sonra başını salladı. Bir şeyin tam olması gereken saatte olduğunu gören biri gibi.'],
      [N, 'Sevim kaş kaldırdı, Kemal Usta homurdandı, Bora güldü. Bir tek Nazlı’nın yüzünde hiçbir şey kımıldamadı.'],
      [N, 'Göz göze geliyorsunuz. Gülümsüyor.'],
      [N, 'Yanlış cevap veren öğrencisine gülümseyen bir öğretmen gibi.'],
      ['nazli', 'Yorgunsun. Bu saatte herkes her şeyden şüphelenir.'],
      ['nazli', 'Bir çay iç. Kemal Usta’nın çayı iyi gelir.']],
      next: 'a9' },

    a8c: { set: 'vapur', mood: 'gergin', on: [], lines: [
      [N, 'Koridora çıkıyorsun. Kapının altından hâlâ sarı ışık sızıyor.'],
      [N, 'Kapının ardından ince bir ıslık. Rüzgâr bir yerden içeri sızıyor. Bir de kâğıt hışırtısı.'],
      [N, '“Cemal Bey. Mesajınızı aldık. Bir şeye ihtiyacınız var mı?”'],
      [N, 'Ses yok. Ne küfür, ne “defol”, ne sandalye gıcırtısı. Bir dakika önce mesaj yazan adam tek kelime etmiyor.'],
      [N, 'Kolu yokluyorsun. Kilitli.'],
      [N, 'Arkanda biri durmuş seni izliyor gibi. Dönüyorsun. Kimse yok.']],
      next: 'a9' },

    // ---------- Ceset ----------
    a9: { set: 'oda', mood: 'gergin', on: ['kemal', 'sevim', 'bora'], lines: [
      [N, 'Gece yarısını beş geçe Kemal Usta ikinci çayı koridora götürüyor.'],
      [N, 'Sonra tepsinin yere düşüşü, cam sesi ve bir çığlık. Kemal Usta’nın sesi ama çok küçük bir çocuk gibi.'],
      [N, 'Herkes koridora koşuyor. Birinci Mevki’nin kapısı ardına kadar açık. Kilitte çividen alınmış yedek anahtar sallanıyor.'],
      [N, 'Maun lambriler, kadife koltuklar, yeşil abajurlu masa. Güverteye açılan sürgülü kapı bir parmak aralık, perde içeri şişip iniyor.'],
      [N, 'Cemal Ulubay masayla koltuk arasında, yüzükoyun. Bir eli masanın ayağına uzanmış. Gri saçlarının arasında koyu bir leke.'],
      [N, 'Başının yanında bronz vapur ödülü. Bacasının köşesi kararmış.'],
      [N, 'Kaidedeki levha: “Yılın Dizisi. Cemal Ulubay.” Sadece o isim.'],
      ['sevim', 'Cemal?'],
      [N, 'Bir kez söylüyor, soru gibi. Sonra eldivenli elini ağzına kapatıyor.'],
      ['bora', 'Baba. Baba, kalk. Kalk hadi.'],
      ['bora', 'Şaka yapıyor. Bu da bir sahne. Değil mi?'],
      ['bora', 'Nazlı, söyle, bu da bir sahne!'],
      [N, 'Nazlı kapının eşiğinde. İçeri girmiyor. Elleri ceplerinde.'],
      [N, 'Masada dağılmış senaryo sayfaları. Dokunulmamış bir çay, tabağında üç şeker. Ortada ekranı aşağı dönük duran Cemal’in telefonu.'],
      [N, 'Kaptanın ağır adımları merdivende.'],
      [N, 'İki dakikan var, belki daha az. Kaptan gelince bu oda kapanacak.']],
      ipucu: 'Bu odada üç şey konuşmak istiyor. Yalnızca birini dinlemeye vaktin var.',
      choices: [
        { t: 'Masadaki dağınık senaryo sayfalarına bak.', to: 'a9a', set: 'sayfalara_baktin', delil: 'sahne41', adim: 'v1_iz.iz' },
        { t: 'Dokunulmamış çay bardağına eğil.', to: 'a9b', set: 'caya_baktin', delil: 'soguk_cay', adim: 'v1_iz.iz' },
        { t: 'Aralık duran güverte kapısına ve yere bak.', to: 'a9c', set: 'kapiya_baktin', delil: 'topuk_izi', adim: 'v1_iz.iz' }] },

    a9a: { set: 'oda', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'Sayfalara dokunmadan eğiliyorsun. En üstte: “Sahne 41. Gece. Son vapur. Kapalı salon.”'],
      [N, 'Altında: “Yapımcı masanın başında. Fırtına. Kapı çalınır. Açmaz. Sonra yere yığılır. Herkes onu ölü sanır. Rüzgâr sayfaları alıyor.” Kurgu ve gerçek bu gece aynı masada.'],
      [N, 'Kenarlarda iki farklı el yazısıyla notlar.'],
      [N, 'Biri büyük, eğri, hepsi büyük harf: “BU SAHNE BENİM”. Öbürü küçük, dik, düzenli.'],
      [N, 'Küçük yazı bir cümlenin sonuna bir işaret eklemiş. Büyük yazı üstünü çizmiş. Ama altından okunuyor.'],
      [N, 'Kapıdan biri sana bakıyor.'],
      [N, 'Nazlı. Gözü elinin altındaki sayfada.'],
      ['nazli', 'Kırk birinci sahne. Final sahnesiydi.'],
      ['nazli', 'Ben yazdım. O imzaladı.']],
      next: 'a10' },

    a9b: { set: 'oda', mood: 'gergin', on: ['kemal'], lines: [
      [N, 'Çay bardağına eğiliyorsun. Yüzeyi incecik bir zarla kaplı.'],
      [N, 'Buz gibi. Üç şeker tabakta, el değmemiş.'],
      [N, 'Kemal Usta arkanda, kırık camların arasında diz çökmüş. Sesi titriyor.'],
      ['kemal', 'Üç şeker. Her perşembe üç şeker. Bardağı koyar koymaz atar, karıştırır, kaşığı bardağın içinde bırakır.'],
      ['kemal', 'On altı yıldır hep böyle. Kaşık bile tabakta duruyor bak.'],
      ['kemal', 'Ben bu çayı on biri yirmi ikide koydum. Bir yudum almamış. Bir şeker atmamış.'],
      [N, 'Kaşık temiz, kuru, tabakta. Bu adam on biri yirmi ikiden sonra çayına hiç dokunmamış.'],
      [N, 'Ama on biri ellide mesaj yazmış. Çayını karıştırmaya vakti olmayan adam, mesajına noktalama koymaya vakit bulmuş. Ne titiz bir ölü.', 'delil_noktali_virgul']],
      next: 'a10' },

    a9c: { set: 'oda', mood: 'gergin', on: ['ece'], lines: [
      [N, 'Sürgülü kapıya yürüyorsun. Perde yüzüne çarpıyor.'],
      [N, 'Kapının önü sırılsıklam. Yağmur içeri girmiş.'],
      [N, 'Kapıdan masaya halıda ıslak izler: küçük, dar, burnu geniş, arkası tek bir nokta.'],
      [N, 'İnce topuklu bir ayakkabı. Gidiş ve dönüş.'],
      [N, 'Başını kaldırıyorsun. Kapının eşiğinde Ece.'],
      [N, 'Gözü halıda. İnce topuklu çizmelerinden su damlıyor.'],
      [N, 'Bir adım geri çekiliyor.'],
      [N, 'İki adım. Kalabalığın arkasında kayboluyor.']],
      next: 'a10' },

    a10: { set: 'vapur', mood: 'gergin', on: ['hayri', 'metin', 'sevim', 'bora', 'nazli', 'ece', 'kemal'], lines: [
      [N, 'Kaptan Hayri odayı boşaltıyor. Cesede dokunmuyor, sadece bileğini yokluyor. Kapıyı kendi anahtarıyla kilitleyip anahtarı göğüs cebine koyuyor, düğmesini ilikliyor.'],
      [N, 'Kemal Usta yedek anahtarı herkesin gözü önünde pirinç çiviye geri asıyor. Eli titriyor, anahtar iki kez kayıyor.'],
      ['hayri', 'Telsiz yok. Bozuk. Cep telefonu bu fırtınada burada çekmez, Haydarpaşa’nın açığı hep böyledir.'],
      ['hayri', 'Bir kere düştü hat, polise ulaştım. Kadıköy iskelesinde bekleyecekler.'],
      [N, 'Kaptan şapkasını çıkarıp yağmurunu silkeliyor. Saçı şapkasının şeklini almış, düzeltmiyor.'],
      ['hayri', 'Motor çalışana kadar buradayız. Sahil güvenlik bu dalgada yanaşamaz.'],
      ['hayri', 'Kimse salondan çıkmayacak. Kimse kimseyle fısıldaşmayacak.'],
      [N, 'Sevim en önde, dimdik.'],
      [N, 'Fehime Teyze sonunda uyanıyor: “Kadıköy’e geldik mi evladım?”'],
      [N, 'Kimse cevap vermiyor. Kadın bir mandalina soyup yemeye başlıyor. Bu gece en sağlıklı kararı o veriyor.'],
      [N, 'Bora başı ellerinin arasında. Ece camın dibinde dizlerini çekmiş. Nazlı sobanın yanında, defteri kapalı.'],
      [N, 'Metin makine dairesinden çıkmış. Kolundaki kan değil, yağ. Herkese, en son sana bakıyor.'],
      ['metin', 'Kaptanım. Polis iskelede bekleyecekse, iskeleye kadar biri bir şey sormalı. Yoksa vardığımızda herkes hikâyesini ezberlemiş olur.'],
      ['metin', 'Burada soru sormayı bilen bir kişi var.'],
      [N, 'Herkes sana dönüyor. Kaptan uzun uzun bakıyor.'],
      ['hayri', 'Gazeteci. Peki. Ama ben de dinleyeceğim.'],
      ['hayri', 'Ve kimseyi suçlamayacaksın. Suçlamayı polis yapar.'],
      [N, 'Saat yarımı geçiyor. Kadıköy’ün ışıkları yağmurun ardında.']],
      next: 'v1sira' },

    a10b: { set: 'vapur', mood: 'gece', on: ['metin'], lines: [
      [N, 'Boş bir sıraya oturup defterini açıyorsun. Yazı titremesin diye kalemi sıkı tutuyorsun. Önce saatler.'],
      [N, 'Saatler yalan söylemez. İnsanlar söyler.'],
      [N, 'On biri on beş: Cemal salona girer, içeriden kilitler. On biri yirmi iki: Kemal Usta çayı götürür.'],
      [N, 'Cemal telefondadır: “Yirmi yıl oldu.”'],
      [N, 'On biri yirmi dört: kapının ardında hâlâ canlı bir ses. Kızgın. Birini bekliyor.', 'kapiyi_caldin'],
      [N, 'On biri yirmi dört: mesajın okunur, cevap yok.', 'mesaj_attin'],
      [N, 'On biri yirmi sekiz: fırtına. Senarist lavaboya gider.'],
      [N, 'Oyuncu güverteden rujü dağılmış döner. On biri otuz sekiz: motor durur.'],
      [N, 'On biri elli: iki telefona aynı mesaj. “Kapıyı kilitledim; kimse gelmesin.”'],
      [N, 'Gece yarısını beş geçe: Kemal Usta kapıyı açar. Adam yerdedir.'],
      [N, 'On biri elliyle gece yarısı arasında on beş dakika var. O on beş dakikada herkes buradaydı.'],
      [N, 'Metin yanına çömelip defterin yanına bir çay koyuyor, şekerleri tabağa diziyor.'],
      [N, 'İki tane. Sormamış, tahmin etmiş.'],
      ['metin', 'Kaptan seni gözüne kestirdi. Kızma ona.'],
      ['metin', 'Yirmi yıl önce bu vapurda bir kaptan daha öldü, dümende. O zamandan beri kasım gecelerini sevmez.'],
      [N, 'Kendi çayını avuçlarının arasında çeviriyor, içmiyor. Gözü köşke çıkan merdivende.'],
      ['metin', 'Bir de şunu bil. Telsiz bu gece bozulmadı. Üç haftadır bozuk.'],
      ['metin', 'Ben söyledim, şirkete yazdı, parça gelmedi. Sorarsan bu gece bozuldu der.'],
      [N, 'Kalkarken parmağıyla defterinin bir yerine dokunuyor.'],
      [N, 'On biri elli. Sonra makine dairesine iniyor.'],
      [N, 'Cemal Ulubay’ın son çayı ise buz gibi, şekeri tabağında. Neden?']],
      next: 'v1ara' },

    // ---------- İlk sorgular (dördünden ikisi) ----------
    hub1: { set: 'vapur', mood: 'gece', on: ['ece', 'sevim', 'bora', 'kemal'], lines: [
      [N, 'Dört şüpheli, dört ayrı sessizlik. Herkesle konuşamazsın. Jeneratör homurdanıyor, ışıklar her an gidebilir.'],
      [N, 'Kiminle başlayacaksın?']],
      ipucu: 'İkisiyle konuşabileceksin. Konuşmadıkların, sırlarını bir sonraki karanlığa kadar saklayacak.',
      choices: [
        { t: 'Ece Dalgıç: cam kenarında, eli kulağında.', to: 'q_ece', set: 'sorgu_ece', guven: { ece: +1 } },
        { t: 'Sevim Ulubay: en önde, dimdik.', to: 'q_sevim', set: 'sorgu_sevim' },
        { t: 'Bora Ulubay: boş matarasıyla.', to: 'q_bora', set: 'sorgu_bora' },
        { t: 'Kemal Usta: çay ocağının başında.', to: 'q_kemal', set: 'sorgu_kemal' }] },

    hub2: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Jeneratör bir kez öksürüyor ve floresanlar titreşip toparlanıyor. Bir konuşmaya daha vaktin var.']],
      ipucu: 'Bu ikinci konuşma, gecenin ilk yalanını ya da ilk itirafını getirecek.',
      choices: [
        { t: 'Ece Dalgıç ile konuş.', to: 'q_ece', if: '!sorgu_ece', set: ['sorgu_ece', 'ikinci'], guven: { ece: +1 } },
        { t: 'Sevim Ulubay ile konuş.', to: 'q_sevim', if: '!sorgu_sevim', set: ['sorgu_sevim', 'ikinci'] },
        { t: 'Bora Ulubay ile konuş.', to: 'q_bora', if: '!sorgu_bora', set: ['sorgu_bora', 'ikinci'] },
        { t: 'Kemal Usta ile konuş.', to: 'q_kemal', if: '!sorgu_kemal', set: ['sorgu_kemal', 'ikinci'] }] },

    q_ece: { set: 'vapur', on: ['ece'], delil: 'kupe', lines: [
      [N, 'Ece’nin yanına çömeliyorsun. Gözü camda. Kalbin içinden hâlâ yağmur akıyor.'],
      ['ece', 'Salona girmedim. Biliyorum, soracaksın. Girmedim.'],
      ['ece', 'Güvertede sigara içtim. İki tane. Üçüncüyü rüzgâr söndürdü.'],
      [N, 'Sol kulağına bakıyorsun. Boş.'],
      [N, 'Sağda gümüş damla küpe sallanıyor. Sol kulak memesi biri çekiştirmiş gibi kızarmış.'],
      [N, 'Karaköy’de iki kulağında da vardı.', 'ece_yaninda'],
      ['ece', 'Ne bakıyorsun? Düşürdüm. Güvertede.'],
      ['ece', 'Rüzgârda. Olur böyle şeyler.'],
      [N, 'Sesi fazla hızlı. Cümleler arasında nefes yok. Ezberlenmiş bir metin gibi.'],
      ['ece', 'Bak. Ben bu dizide oynamak için iki yıl bekledim. Seçmelere yedi kere girdim.'],
      ['ece', 'Yedincide bana “sen olursun” dedi. Sonra sözleşmeyi önüme koydu. Beş yıl.'],
      [N, 'Yüzüksüz parmağını öbür eliyle ovuşturuyor. Beyaz iz silinmiyor.'],
      ['ece', 'Başka hiçbir yerde oynamak yok. Ben de imzaladım. Herkes imzalar.'],
      [N, 'İnce topuklar, geniş burunlar. Salonun halısındaki izler gözünün önüne geliyor.', 'kapiya_baktin'],
      [N, 'Camdaki kalbin içinden bir damla daha akıyor. Ece parmağıyla onu durdurmaya çalışıyor.'],
      ['ece', 'O adam bana iki milyonluk dava açacaktı. Başka bir platformla imzaladım diye. Herkes biliyor.'],
      ['ece', 'Ölmesine sevindiğimi de söyleyebilirim. Ama sevinmek öldürmek değil.'],
      [N, 'Sesi kırılıyor, toparlanıyor. Rolünü unutup kendi sesiyle konuşan bir oyuncu gibi.'],
      ['ece', 'Bir şey daha. Sen git, Nazlı Abla’yla konuş. Yirmi yıldır onunla.'],
      ['ece', 'Ondan iyi kimse tanımaz onu. Ondan çok kimse nefret etmez.'],
      [N, 'Nazlı’nın adını söylerken sesi önce bir abla için, sonra bir yabancı için söylenir gibi.'],
      [N, 'Yüzünü cama çeviriyor. Konuşma bitti.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    q_sevim: { set: 'vapur', on: ['sevim'], delil: 'vasiyet', lines: [
      [N, 'Sevim’in yanına oturmuyorsun. İzinsiz oturulmayacağı çok belli. Ayakta duruyorsun.'],
      ['sevim', 'Otuz iki yıl evli kaldım. Sorularını biliyorum. Kim olduğumu, nerede olduğumu, ondan nefret edip etmediğimi.'],
      [N, 'Sesi alçak, düzgün. Her kelimeyi tartıp yerine koyuyor. Rimeli hiç akmamış.'],
      ['sevim', 'Kimdim? Karısı. Neredeydim?'],
      ['sevim', 'Buradaydım, salonda, kırk kişinin gözünün önünde. Pardon, yedi. Nefret ediyor muydum?'],
      ['sevim', 'Ediyordum. Otuz yıldır her sabah.'],
      [N, 'Eldivenini çıkarıyor. Yüzük parmağında alyans yok. Yerinde ince, beyaz bir çizgi.'],
      [N, 'Fırtınadan sonra telefonda “Yarın sabah dokuzda, imzalamadan önce” dediğini duymuştun.', 'izledin'],
      ['sevim', 'Dün avukatını aramış. Yarın vasiyetini değiştirecekmiş. Benim ve Bora’nın payı bir vakfa gidecekmiş.'],
      ['sevim', 'Hangi vakıf, bilmiyorum. Cemal hayır işi yapmazdı.'],
      ['sevim', 'Benim avukatım da yarın dokuzda boşanma dilekçesini verecekti. Kim önce davranırsa. Artık hiçbirimizin acelesi yok.'],
      [N, 'Sesi ilk kez “acele”de takılıyor. Kelimeyi geri almak ister gibi dudaklarını bastırıyor.'],
      ['sevim', 'Nazlı’ya da sor. O da bir şey bekliyordu yarından. Yirmi yıldır bekliyordu.'],
      ['sevim', 'Cemal ona hep “yarın” derdi. Yarın adını koyarız, yarın jeneriğe yazarız, yarın.'],
      [N, 'Telefonuna bakıyor. On biri elli mesajı hâlâ orada.'],
      ['sevim', 'Bir şey söyleyeyim mi? Bu mesaj. Cemal böyle yazmazdı.', '!mesaji_gordun'],
      ['sevim', 'Ömründe bir virgül koymadı. Asistanına bile büyük harfle yazdırırdı. Yorgunluktan, diyorum.', '!mesaji_gordun'],
      ['sevim', 'Yaşlılıktan.', '!mesaji_gordun'],
      [N, 'Ekranı bir anlığına sana çeviriyor.', '!mesaji_gordun'],
      [N, '“Kilitledim”den sonra minicik, kıvrık bir işaret. Ekran kararıyor.', '!mesaji_gordun']],
      route: [['!mesaji_gordun', 'q_sevim2'], ['ikinci', 'a11'], ['', 'hub2']] },

    q_sevim2: { set: 'vapur', on: ['sevim'], delil: 'noktali_virgul', lines: [
      [N, 'Noktalı virgül. Büyük harfle bağıran, inadından virgül koymayan adam, ölmeden yirmi dakika önce noktalı virgül kullanmış. Yok artık.'],
      [N, 'Sevim telefonu çantasına koyuyor. Tık. Konuşma bitti.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    q_bora: { set: 'vapur', on: ['bora'], delil: 'islak_ayakkabi', lines: [
      [N, 'Bora matarayı ters çevirmiş, son damlayı bekliyor. Gelmiyor.'],
      ['bora', 'Sorgu mu? Tamam. Hiçbir yere gitmedim.'],
      ['bora', 'Bütün gece burada oturdum. Babamın kapısına da gitmedim. Gitsem açmazdı zaten.'],
      [N, 'Ayakkabılarına bakıyorsun: açık kahve, İtalyan süet, sırılsıklam.'],
      [N, 'Burunlarında koyu lekeler, altlarında küçük bir su birikintisi.'],
      [N, 'On biri otuz dokuzda koridora gittiğini, üç dakika sonra bembeyaz döndüğünü görmüştün.', 'izledin'],
      ['bora', 'Ayakkabı mı? Güverteye çıktım. Sigara için.'],
      ['bora', 'Yok, sigara içmiyorum. Hava almak için. Herkes hava alıyor bu gece.'],
      [N, 'Yalan söylerken gözünü kırpmıyor. Kırpmamak için o kadar uğraşıyor ki gözleri sulanıyor.'],
      [N, 'Karaköy’de telefonunda gördüğün mesaj: büyük harfler, tek noktalama yok.', 'bora_yaninda'],
      [N, '“BİNMEDİYSEN BİNME BORA.” Bir baba oğluna böyle yazıyor. Bu gece bambaşka türlü yazmış.', 'bora_yaninda'],
      ['bora', 'Borcum var, evet. Babamın da haberi vardı. Yarın beni vasiyetinden silecekti.'],
      ['bora', 'Tebrikler, gazeteci: motif buldun. Yaz.'],
      [N, 'Matarayı cebine sokup yine çıkarıyor. Boş, biliyor. Ama elinde tutmak istiyor.'],
      ['bora', 'Bir şey söyleyeyim mi? Babam bu gece birine bir şey vermeyecekti. Birinden bir şey almıştı.'],
      ['bora', 'Yıllar önce. Ve bu gece geri istenecekti. Masada öyle bir yüz vardı ki.'],
      [N, 'Kimin yüzü, diye soruyorsun. Bora kuru bir kahkaha atıyor.'],
      [N, '“Akşam yemeğinde masada kim vardı, onu düşün. Babam kime hiç bakmadıysa, o.”'],
      [N, 'Kemal Usta’dan çay istiyor. Kemal Usta duymazdan geliyor.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    q_kemal: { set: 'vapur', on: ['kemal'], delil: 'soguk_cay', lines: [
      [N, 'Kemal Usta bir bardağı dördüncü kez parlatıyor. Üç parmaklı eli bezin altında.'],
      ['kemal', 'Bana mı soracaksın? Sor. On yedi yıldır bu vapurdayım.'],
      ['kemal', 'Ne gördüysem söylerim. Görmediğimi söylemem.'],
      [N, 'Dosyandaki satır aklına geliyor: “K. Usta, ışık direği, sağ el, iki parmak.”'],
      ['kemal', 'On biri yirmi ikide çayı götürdüm. Kapıyı kendisi açtı, beni içeri aldı, arkamdan yine kilitledi. Telefondaydı.'],
      ['kemal', '“Yirmi yıl oldu, kimse hatırlamıyor” diyordu. Kime, bilmem.'],
      [N, 'Bezi bardağın içinde bir tur daha döndürüyor. Bardak zaten pırıl pırıl.'],
      ['kemal', 'Çayı koydum, çıktım. Her perşembe bardağı koyar koymaz üç şekeri atar, karıştırır. Bu sefer atmadı.'],
      ['kemal', 'Telefon elindeydi. Sonra atar dedim.'],
      [N, 'Gördüğün çay gözünün önünde: buz gibi, şekerler tabakta.', 'caya_baktin'],
      [N, 'Kemal Usta bardağı ışığa tutuyor, sonra yerine koyuyor. Sesi bir ton düşüyor.'],
      ['kemal', 'Gece yarısı ikincisini götürdüm. Kapı kilitli. Seslendim.'],
      ['kemal', 'Ses yok. Yedek anahtarı çividen aldım. Gerisini gördün.'],
      [N, 'Bardağı bırakıp sesini alçaltıyor.'],
      ['kemal', 'Ben onu tanırım. O beni tanımazdı.'],
      ['kemal', 'On altı yılda bir kere bile yüzüme bakmadı. Bu kadar.'],
      [N, 'Semaverin musluğundan bir damla düşüyor, tıs diye buharlaşıyor. Kemal Usta musluğu sıkıyor.'],
      ['kemal', 'Bu vapura on altı yıldır biner. Ben on altı yıldır çayını koyarım. Bir kere teşekkür etmedi.'],
      [N, '“Usta” kelimesinde dudağının kenarı çekiliyor. Gülümseme değil.'],
      ['kemal', 'Bir kere de “Kemal” demedi. “Çaycı” derdi. Bir de “usta.”'],
      ['kemal', 'Ustalık bende kalmadı ki.'],
      [N, 'Üç parmaklı elini bezin altından çıkarıp tezgâha koyuyor. Bilerek gösteriyor sanki.'],
      [N, 'Bir şey sormanı bekliyor. Ama sen sormadan Kaptan onu yanına çağırıyor.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    // ---------- Karanlık ----------
    a11: { set: 'vapur', mood: 'gergin', on: ['metin', 'hayri'], lines: [
      [N, 'Saat biri on geçiyor. Jeneratör bir kez daha öksürüyor, bu sefer toparlanmıyor. Floresanlar turuncuya, sonra bal rengine dönüyor.'],
      [N, 'Metin makine dairesinden başını uzatıyor. Yüzü is içinde.'],
      ['metin', 'Kaptanım, jeneratör gidiyor. Akü bitti.'],
      ['metin', 'Aşağıda bana bir el lazım, bir de fener tutacak biri. Beş dakika karanlık olacak.'],
      ['hayri', 'Herkes yerinde kalacak. Ben kapıdayım. Kimse kımıldamasın.'],
      [N, 'Metin yine sana bakıyor. Sormuyor ama kapıyı kapatmadan bir an bekliyor.'],
      [N, 'Montun boş sıranın arkasında asılı, defterin cebinde.'],
      [N, 'Kaptan kapıda. Yedek anahtar pirinç çivide.'],
      [N, 'Işıklar gitmek üzere. Nerede olacaksın?']],
      sure: 8,
      ipucu: 'Karanlık beş dakika sürecek. O beş dakikada nerede durduğun, birinin sana ne yapabileceğini belirler.',
      choices: [
        { t: 'Metin’in peşinden makine dairesine in.', to: 'a12m', set: 'metinle_gittin', guven: { metin: +1 }, toast: 'Metin fenerin ışığını senin ayaklarına tuttu.' },
        { t: 'Salonda kal. Gözün yedek anahtarda olsun.', to: 'a12s', set: 'salonda_kaldin', varsayilan: true, guven: { metin: -1 }, toast: 'Metin kapıyı yavaşça kapattı.' }] },

    a12m: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Makine dairesinin merdiveni demir, dik, ıslak. Metin fenerle önden iniyor, basamakları senin için sayıyor.'],
      [N, 'On iki, on üç.'],
      [N, 'On dördüncü basamakta ışıklar gidiyor. Bütün vapur kararıyor. Sadece fenerin yuvarlak ışığı.'],
      ['metin', 'Elini ver. Korkma. Bu merdivenleri gözüm kapalı inerim.'],
      [N, 'Elini veriyorsun. Avucu sıcak, nasırlı, gresli.'],
      [N, 'Merdiven bitince bile bir an bırakmıyor.'],
      ['metin', 'Burada hep tek başıma olurum. Motor konuşur, ben dinlerim.'],
      ['metin', 'Bu gece biri daha var. Tuhaf.'],
      [N, 'Fener motorun bakır borularında geziniyor. Yağ, demir, sıcak hava kokusu.'],
      ['metin', 'Sen niye bindin bu vapura? Gerçekten. Röportaj için kimse bu havada denize çıkmaz.'],
      [N, 'İsimsiz e-postayı anlatıyorsun: son vapur kimseyi beklemez.'],
      [N, 'Metin susuyor. Fenerin ışığı titriyor. Eli mi, vapur mu?'],
      ['metin', 'O sözü bu vapurda bir kişi söylerdi. Ben çocuktum o zaman; babam bu vapurda tayfaydı.'],
      ['metin', 'Sonra anlatırım. Şimdi kolu tut.'],
      [N, 'Yukarıdan, karanlıktan koşan topukların sesi.'],
      [N, 'Bir sürgü. Sonra başka bir adım. Daha yavaş, daha emin. Topuksuz.'],
      [N, 'Merdivenden aşağı bir koku iniyor. Limon kabuğu gibi ama daha keskin. Sonra rüzgâr onu da alıyor.'],
      ['metin', 'Fener. Tut.'],
      ['metin', 'Ben şu kolu indireceğim. Üç deyince.'],
      [N, 'Üç. Jeneratör dönüyor, ışık merdivenden aşağı akıyor.'],
      [N, 'Metin sana dönüyor. Yüzü bir karış ötende. Elinde hâlâ senin elin.']],
      next: 'a13' },

    a12s: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Metin kapıyı kapatıyor. Gözün pirinç çivide.'],
      [N, 'Anahtar orada. Bir saniye sonra ışıklar gidiyor.'],
      [N, 'Kapkaranlık. Fırtınanın sesi yanına oturuyor.'],
      [N, 'Biri kalkıyor, sonra bir başkası. Fehime Teyze uykusunda “Kim o” diye mırıldanıyor.'],
      [N, 'Tezgâhın yanında tek, keskin bir şıkırtı. Bir anahtarın çividen kayışı.'],
      [N, 'Koşan adımlar. İnce topuklar. Arka kapı açılıyor, rüzgâr doluyor, kapı kapanıyor.'],
      [N, 'Sonra çok yakında başka bir hareket. Biri senin sıranın yanından yavaşça geçiyor.'],
      [N, 'Topuksuz. Asılı montun hışırdıyor, biri omuz atmış gibi.'],
      [N, 'Bir koku: yağmur ve limon kabuğu. Ama daha keskin.'],
      [N, 'Elini uzatıyorsun. Avucunda hiçbir şey yok.'],
      [N, 'Kalkıp montuna uzanıyorsun. Parmakların yakasını buluyor. Yerinde.'],
      [N, 'Ağırlığı aynı mı? Bilmiyorsun. Işıklar yanıyor.']],
      next: 'a13' },

    a13: { set: 'vapur', mood: 'gergin', on: ['hayri', 'sevim', 'bora', 'nazli', 'kemal'], son: true, lines: [
      [N, 'Işıklar yanıyor. Herkes göz kırpıştırıyor. Kaptan kapıda, kolları iki yana açık.'],
      [N, 'Pirinç çivi boş. Yedek anahtar yok.'],
      [N, 'Cam kenarı boş. Ece’nin senaryosu sırada açık. Arka kapı aralık kalmış.'],
      [N, 'Herkes birbirine bakıyor. Sevim, Bora.'],
      [N, 'Kemal Usta, mandalinalarına sarılmış Fehime Teyze. Ve sobanın yanında, defteri dizinde, Nazlı.'],
      [N, 'Saçı kuru. Elleri kucağında.'],
      ['hayri', 'Herkes burada kalsın!'],
      [N, 'Kaptan koridora koşuyor. Sen de.'],
      [N, 'Birinci Mevki’nin kapısı ardına kadar açık. Yedek anahtar kilitte sallanıyor.'],
      [N, 'Cemal Ulubay yattığı yerde. Sonra masaya bakıyorsun.'],
      [N, 'Masanın ortasındaki telefon yok.'],
      [N, 'Sayfalar yere saçılmış. Biri aceleyle karıştırmış. Cesedin yanında yeni, ıslak bir iz.'],
      [N, 'Kaptan donup kalıyor. Eli göğüs cebine gidiyor. Kendi anahtarı orada, düğmesi ilikli.'],
      [N, 'Güverteye açılan kapı ardına kadar açık. Dışarıda, ıslak tahtada yan yatmış, içine yağmur dolmuş ince topuklu tek bir çizme.'],
      [N, 'Korkuluğun dibinde tek ayaklı martı. Gözünü kırpmadan sana bakıyor. Onun da ifadesini almak gerekebilir.'],
      [N, 'Kaptan dışarı eğilip “Ece Hanım!” diye bağırıyor. Rüzgâr adı denize atıyor.'],
      [N, 'Arkanda bir nefes. Dönüyorsun. Metin.'],
      [N, 'Yüzü is içinde. Fener önce cesede, sonra boş masaya, sonra senin yüzüne düşüyor.'],
      ['metin', 'Telefon. Telefon neredeydi?'],
      [N, 'Ece nerede? Telefon kimde? Ve karanlıkta montunun yanından geçen o el neden durdu?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Ajandadan Bir Sayfa. Kayıp bir oyuncu, bir ajanda sayfası ve senin cebinde, senin olmayan bir şey.' }
  }
};
