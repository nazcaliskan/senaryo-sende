import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 8: "Uşağın Sırrı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Perşembe gecesi ve cuma: Rumelifeneri kayalarında Nihat Bey, itiraf, Hasan Reis'in kulübesi, Dr. Ali'nin turuncu sargısı,
// yalıda Begüm Hanım ile Nihat, fidye çantası, teyzelerin yoklaması, Tolga'nın planı.
// Mekânlar: sokak (gece, gündüz), sariyer_sahil, iskele (gece, gündüz), hastane, yali (gündüz, gece), resmi_daire, sariyer_sahil.
// Büyük kararlar: k8_nihat_affet / k8_nihat_tolga / k8_nihat_begum (h1b), k8_para_gercek / k8_para_sahte (h3c).
// Sonraki bölümlerin okuduğu küçük bayraklar: reis_lamba / reis_motor, plan_vapur / plan_karantina, g8_sira_dogru.

export const cast = {};

export const bolum8 = {
  start: 'h0',
  onceki: [
    ['Nihat Bey’in zarfını açtın: “Beş elli ikide yazıcının başında ben vardım.”', 'k7_zarf_ac'],
    ['Nihat Bey’in zarfını açmadın. Begüm Hanım onu ceketinin iç cebinde taşıyor.', 'k7_zarf_ver'],
    ['Terasta Can’ın karşısına dikildin. Kaçtı ama bir saat verdi: 19.45, son vapur.', 'k7_can_yuzles'],
    ['Terasta saklanıp Can’ın planını duydun: fidye vapurda, kedi karantinada.', 'k7_can_saklan'],
    ['Alıcının ceketinde artık Lady Fıstık’ın konum cihazı var.', 'alici_iz'],
    ['Kargo formu: Sabiha Gökçen, 06.10, Dubai.', 'alici_foto']],
  gorevler: [
    { id: 'k8_nihat', ad: 'Uşağın sırrı', alt: 'Nihat Bey’i kayalardan kurtar. Bildiğini öğren. Son gece için hazırlan.',
      adimlar: [{ id: 'kurtar', ad: 'Nihat Bey’e ulaş' }, { id: 'sira', ad: 'Olanları sırala' }, { id: 'yoklama', ad: 'Teyzelerin yoklamasını al' }], gerek: 2,
      odul: { guven: { nihat: +1 }, not: 'Nihat Bey sana güveniyor · ipucu: korkan bir kedi sağ kulağının arkasından tanır.' } }],
  nodes: {
    h0: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 8 · Uşağın Sırrı', on: ['necmi', 'tolga?k5_necmi_tolga'], lines: [
      [N, 'Gece on. Taksi seni Rumelifeneri’nin girişinde bırakıyor. Rüzgâr, fenerin dönen ışığı ve bir el feneri.'],
      [N, 'Necmi yolun kenarında, elinde kasketi, ayaklarında lastik çizmeler. “Ben attım mesajı” diyor. “Akşam balığa çıktım, kayalarda gördüm.”', 'k5_necmi_anlas'],
      [N, 'Tolga’nın arabası yolun kenarında. Necmi arka koltukta kollarını kavuşturmuş, sana bakmıyor.', 'k5_necmi_tolga'],
      ['necmi', 'Sen bana söz vermiştin, ben de sana. Bunu kimseye söylemedim, yalnızca sana.', 'k5_necmi_anlas'],
      ['necmi', 'Polise söyledim. Polis bana söyletti. Ama yaşlı adamı ben gördüm, bunu da yaz deftere.', 'k5_necmi_tolga'],
      [N, 'Kayalara inen yol kaygan ve karanlık. Aşağıdan dalgaların sesinin arasında ince bir ses geliyor; biri bir şey söylüyor ama rüzgâr alıp götürüyor.']],
      ipucu: 'Bir yaşlı adama koşmak onu korkutabilir; seslenmek ise onu utandırabilir.',
      choices: [
        { t: 'Kayalardan hızla aşağı in.', to: 'h0b', set: 'kaya_kos', guven: { takip: +1 } },
        { t: 'Durup seslen: “Nihat Bey! Benim!”', to: 'h0b', set: 'kaya_seslen', guven: { nihat: +1 } }] },

    h0b: { set: 'sariyer_sahil', mood: 'gece', on: ['necmi'], lines: [
      [N, 'Kayalarda iki kez kayıyorsun. Necmi kasketini tutarak arkandan geliyor. “Geçen yıl burada bir gelin düştü” diyor. “Benim kedilerimle fotoğraf çekiliyordu.”', 'kaya_kos'],
      [N, 'Sesin dalgaların üstünden gidiyor. Bir an sessizlik oluyor, sonra aşağıdan cılız bir cevap geliyor: “Buradayım efendim. Telaş etmeyin.”', 'kaya_seslen'],
      [N, 'Necmi bir kayanın üstünde tek bir terlik buluyor, bakıp atıyor. “Bu değil” diyor. “Yaşlı beyin ayakkabısı siyah, rugan.”'],
      [N, 'Fenerin ışığı dönüyor ve bir an kırmızı teknenin hemen yanındaki kayaları aydınlatıyor. Bir taşın üstünde beyaz bir eldiven duruyor.']],
      next: 'h1' },

    h1: { set: 'iskele', mood: 'gece', on: ['nihat', 'necmi'], lines: [
      [N, 'Nihat Bey bir kayaya sırtını dayamış oturuyor. Takımı sırılsıklam, saçı dağınık, bir ayağında ayakkabı yok. Sol bileği şişmiş.'],
      [N, 'Seni görünce doğrulmaya çalışıyor, yapamıyor. Bir uşak bir misafirin önünde oturmaz. Oturuyor.'],
      ['nihat', 'Affedersiniz. Ayağa kalkamıyorum. Kırk yılda ilk defa.'],
      ['nihat', 'Zarfı açtınız, değil mi? İyi ettiniz. Ben açılsın diye yazmıştım zaten.', 'k7_zarf_ac'],
      ['nihat', 'Hanımefendi zarfı açmadı, değil mi? Açmaz. Kırk yıldır bana güvenir.', 'k7_zarf_ver'],
      [N, 'Nihat Bey sağlam elindeki eldiveni çıkarıp dizine koyuyor. Elleri titriyor; soğuktan değil.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Oturun Nihat Bey.', y: 1, guven: { nihat: +1 }, cevap: 'Oturuyorum. Başka çarem yok.' }, { t: '(ceketini omzuna koy)', y: 1, guven: { nihat: +1 }, cevap: 'Teşekkür ederim. Islanacak.' }, { t: 'Burada ne işiniz var?', y: -1, cevap: 'Anlatacağım. Biraz nefes alayım.' }] }],
      next: 'h1b' },

    h1b: { set: 'iskele', mood: 'gece', on: ['nihat', 'necmi'], lines: [
      ['nihat', 'Fidye notunu ben bastım. Cumartesi sabah beş elli ikide. Armalı kâğıda, ikinci çekmeceden.'],
      [N, 'Dalga kayaya vuruyor. Necmi kasketini düşürüyor.'],
      ['nihat', 'Can Bey bir hafta önce geldi. Borcu varmış, büyük. “Üç gün kedi saklanacak, teyzem öder, borcum kapanır, kedi döner” dedi. “Kimseye bir şey olmaz.”'],
      ['nihat', 'Ona inandım. On yaşından beri tanırım onu. Ben büyüttüm. Notu da o yazdı, ben bastım. Kâğıdı ben seçtim. Armalıyı. Aptallık.'],
      [N, '“Her gece mahzene giden sizdiniz” diyorsun. Nihat Bey başını sallıyor.'],
      ['nihat', 'Kendi kâsesiyle, kendi mamasıyla. Pazartesi gecesi kâseyi bırakıp döndüm; ertesi sabah kafes boşmuş. Can Bey yalan söylemişti. Satacaktı onu.'],
      ['nihat', 'Dün gece sandalla Anadolu Feneri’ne geçmeye çalıştım. Akıntı beni buraya attı. Kırmızı teknenin yanına. Tuhaf, değil mi?'],
      [N, 'Nihat Bey sana bakıyor. Bu itirafla ne yapacağını bekliyor.']],
      ipucu: 'Bir itirafı sahibine bırakmak onu kurtarır; polise vermek doğruyu; hemen eve götürmek ise yüzleşmeyi.',
      choices: [
        { t: 'Yanına otur. “Sultan’ı birlikte getireceğiz. Sonra Begüm Hanım’a siz söyleyeceksiniz.”', to: 'h1c', set: 'k8_nihat_affet', guven: { nihat: +2 }, adim: 'k8_nihat.kurtar',
          buyuk: 'Nihat Bey’in itirafını onun ağzından Begüm Hanım’a bıraktın.' },
        { t: 'Tolga’yı ara. “Fidye notunun yazarı burada.”', to: 'h1c', set: 'k8_nihat_tolga', guven: { tolga: +2, nihat: -2 }, adim: 'k8_nihat.kurtar',
          buyuk: 'Nihat Bey’in itirafını Tolga’ya teslim ettin.' },
        { t: '“Kalkın Nihat Bey. Yalıya gidiyoruz. Begüm Hanım’a bu gece söyleyeceksiniz.”', to: 'h1c', set: 'k8_nihat_begum', guven: { begum: +1, nihat: +1 }, adim: 'k8_nihat.kurtar',
          buyuk: 'Nihat Bey’i aynı gece Begüm Hanım’ın karşısına götürdün.' }] },

    h1c: { set: 'iskele', mood: 'gece', on: ['nihat', 'necmi'], lines: [
      [N, 'Yanına oturuyorsun. Nihat Bey uzun bir süre bir şey demiyor, sonra çok alçak sesle “Teşekkür ederim” diyor.', 'k8_nihat_affet'],
      [N, 'Tolga’yı arıyorsun. Nihat Bey gözlerini kapatıp başını kayaya dayıyor. “Doğrusu bu” diyor. “Ben de öyle yapardım.”', 'k8_nihat_tolga'],
      [N, 'Nihat Bey’in yüzü bembeyaz oluyor, sonra başını sallıyor. “Haklısınız. Kırk yıl bekledi, bir gece daha beklemesin.”', 'k8_nihat_begum'],
      [N, 'Ağ kulübesinin kapısı açılıyor. Hasan Reis elinde bir demlik ve üç bardakla geliyor. Kimse çağırmamış; kıyıda her şey duyulur.'],
      [N, 'Hasan Reis bir bardağı Nihat Bey’e uzatıyor, sonra eğilip çözülmüş tek ayakkabısının bağcığını bağlıyor. Nihat Bey itiraz etmek istiyor, edemiyor.'],
      [N, 'Kulübenin içinde sobanın yanında eski bir karton kutu duruyor; içinde kedi tüyüyle kaplı yün bir kazak var. Yedi yıllık.', 'e2_kazak_reis'],
      [N, 'Hasan Reis kırmızı tekneye bakıyor. “Kedi dönerse buraya döner” diyor. “Ona bir işaret lazım. Ya ışık, ya ses.”']],
      ipucu: 'Bir ışık karanlıkta yolu gösterir; bir motor denizde yetişir.',
      choices: [
        { t: '“Lambayı yak Reis. Teknenin üstüne as, bütün gece.”', to: 'h1e', set: 'reis_lamba', guven: { nihat: +1 } },
        { t: '“Motoru hazırla. Yarın gece Boğaz’ın ağzında bekle.”', to: 'h1e', set: 'reis_motor', guven: { tolga: +1 } }] },

    h1e: { set: 'iskele', mood: 'gece', on: ['nihat', 'necmi'], lines: [
      [N, 'Hasan Reis kulübeden eski, camlı bir gaz lambası çıkarıp kırmızı teknenin pruvasına asıyor. “Yedi yıl önce de bunu yakmıştım” diyor. “O gece de bir yavru geldi.”', 'reis_lamba'],
      [N, 'Hasan Reis teknesinin motorunu iki kez çalıştırıp susturuyor. “Yarın gece ağızda olurum” diyor. “Bir beyaz baş görürsem alırım.”', 'reis_motor'],
      [N, 'Necmi Nihat Bey’in koluna girip onu kulübeye taşımaya yardım ediyor. Nihat Bey, “Necmi Bey” diyor, “sizin mahzeninizde çok iyi bakıldı ona.” Necmi kızarıyor.'],
      ['necmi', 'Ben kedi hırsızıyım Nihat Bey. Ama kediyi aç bırakan hırsız değilim. Ayrı kategori.'],
      [N, 'Hasan Reis sobanın üstüne bir çaydanlık koyuyor. Necmi’ye bakıp gülüyor; yedi yıl önce Necmi’nin bu iskeleden bir kedi aşırdığını, sonra utanıp geri getirdiğini anlatıyor.'],
      ['necmi', 'Reis, o eski hikâye. Kimse hatırlamıyor onu.'],
      [N, 'Hasan Reis “Ben hatırlıyorum” diyor. Necmi kasketini yüzüne indiriyor.']],
      next: 'h1t' },

    h1t: { set: 'iskele', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Kulübede Nihat Bey ıslak ceketini çıkarıp sobanın yanına asıyor. İç cebinden ıslanmış, katlanmış bir kâğıt düşüyor.'],
      [N, 'Kâğıt bir defter yaprağı. Tükenmez kalemle, aceleyle yazılmış: “Sultan bizde. İki milyon. Yetmiş iki saat. Polis yok.” Altında üç kez karalanmış bir imza denemesi: “C.”'],
      ['nihat', 'Notun aslı. Can Bey’in el yazısı. Bana verdi, “Bunu bas” dedi. Atamadım. Kırk yıldır hiçbir kâğıdı atmadım.'],
      [N, 'Nihat Bey kâğıdı sobanın ağzına doğru tutuyor. Eli titriyor; kâğıt alevlere bir karış uzakta.']],
      ipucu: 'Bu kâğıt bir yeğeni mahkûm eder, bir uşağı kurtarır. Ya da ikisini de bir aileden koparır.',
      choices: [
        { t: 'Elini tut: “Yakmayın. Bu kâğıt sizi kurtarır.” Poşetle, cebine koy.', to: 'h1n', set: 'h1_taslak_sakla' },
        { t: '“Begüm Hanım’a verin. Yeğeninin yazısını kendisi görsün.”', to: 'h1n', set: 'h1_taslak_begum' },
        { t: 'Bir şey deme. Kararı ona bırak.', to: 'h1n', set: 'h1_taslak_birak' }] },

    h1n: { set: 'iskele', mood: 'gece', on: ['necmi'], lines: [
      [N, 'Necmi kulübenin kapısında, rüzgârın içinde sigara sarıyor. Sarıyor ama yakmıyor.'],
      ['necmi', 'Bak ne diyeceğim. Bu iş bitince ben bu işi bırakıyorum. Kedi saklamak, kedi bulmak. Yaşlandım.'],
      ['necmi', 'Senin doktorun barınağı varmış. Gönüllü arıyormuş. Kedi bilen birini. Ben kedi bilirim, başka bir şey bilmem.'],
      [N, 'Necmi kasketini eline alıp çeviriyor. Bir hırsızın referans istemesi zor; sesinden belli.']],
      ipucu: 'Bir kedi hırsızına kefil olmak bir risk. Ama bir insanın ikinci şansı da bazen birinin bir cümlesine bağlıdır.',
      choices: [
        { t: '“Ali’ye ben söylerim. Ama on dört kedinin hikâyesini sen anlatacaksın.”', to: 'h2', set: 'h1_necmi_kefil' },
        { t: '“Önce bu gece. Sultan dönerse konuşuruz.”', to: 'h2', set: 'h1_necmi_sonra' },
        { t: 'Gül: “Barınakta Hatice diye bir kaz var. Önce onu geç.”', to: 'h2', set: 'h1_necmi_kaz' }] },

    h2: { set: 'hastane', on: ['nihat', 'ali'], lines: [
      [N, 'Köyün sağlık ocağı gece kapalı. Ali’yi arıyorsun; kırk dakika sonra barınağın minibüsüyle, veteriner çantasıyla geliyor.'],
      ['ali', 'Ben veterinerim. Ama bilek bilektir, kemik kemiktir. Ayağınızı görebilir miyim?'],
      [N, 'Ali bileği muayene ediyor, burkulmuş diyor. Çantasından bir bandaj çıkarıyor: turuncu, atlar için.'],
      ['ali', 'Başka renk yok. Atlar turuncuyu sever.'],
      [N, 'Nihat Bey turuncu sargıya, sonra Ali’ye bakıyor. “Teşekkür ederim doktor bey” diyor. “At muamelesi gördüğüm ilk gece.”'],
      [N, 'Ali gülüyor. Nihat Bey gülmüyor ama gözlerinin kenarı kıpırdıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülmeyin, ciddiyim. Atlar bayılır.' }, { t: '(sargıyı tut)', y: 0 }, { t: 'Bari beyaz olsaydı.', y: -1, cevap: 'Beyaz olsaydı Sultan kıskanırdı.' }] }],
      next: 'h2b' },

    h2b: { set: 'hastane', on: ['nihat', 'ali'], lines: [
      ['nihat', 'Size bir şey söyleyeyim. Sultan Bey korkunca kimseye dokundurmaz. Yalnızca sağ kulağının arkasına, iki parmakla. Sol değil, sağ.', '!kulak_biliyor'],
      ['nihat', 'Siz biliyorsunuz, değil mi? Sağ kulağının arkası. İlk gece size gelmişti. Gördüm.', 'kulak_biliyor'],
      [N, 'Nihat Bey işaret ve orta parmağını kaldırıp gösteriyor. Ali de bakıyor, aklına yazıyor.'],
      ['ali', 'Bunu bir veteriner bilmez. Ancak yedi yıl bakan bilir.'],
      [N, 'Nihat Bey olanları sırasıyla anlatmaya çalışıyor ama yorgunluktan her şeyi birbirine karıştırıyor.']],
      next: 'g8sira' },

    g8sira: { set: 'hastane', on: ['nihat', 'ali'], lines: [
      [N, 'Ali bir kâğıt ve kalem uzatıyor. “Yazalım” diyor. “Tolga’ya da Begüm Hanım’a da aynı sırayla anlatılsın.”']],
      ipucu: 'Önce teklif geldi, sonra kâğıt basıldı, sonra her gece beslendi, sonra kafes boşaldı.',
      oyun: { tur: 'sira', soru: 'Nihat Bey’in haftasını sırala.', hata: 3, kartlar: [
        'Can borcunu anlatıp üç gün ister', 'Cumartesi 05.52: armalı kâğıda not basılır', 'Her gece 23.00: mahzende kâse', 'Salı sabahı: kafes boş', 'Perşembe şafağı: sandalla kuzeye'],
        sonucMetni: { dogru: 'Nihat Bey kâğıda bakıp başını sallıyor. “Evet. Böyle oldu. Utanç verici bir düzen.”', yanlis: 'Nihat Bey bir satırı düzeltiyor. “Önce kâğıt değil efendim, önce yalan.”' } },
      choices: [
        { t: 'Olanları doğru sıraladın.', to: 'h2c', sonuc: 'dogru', set: 'g8_sira_dogru', adim: 'k8_nihat.sira' },
        { t: 'Sıra karıştı.', to: 'h2c', set: 'g8_sira_karisik' }] },

    h2c: { set: 'sokak', mood: 'gece', on: ['nihat', 'ali'], lines: [
      [N, 'Barınağın minibüsüyle yalıya dönüyorsunuz. Nihat Bey arka koltukta, sargılı ayağı bir mama çuvalının üstünde.'],
      [N, 'Bahçeköy’ün karanlık ormanı geçiyor. Nihat Bey ellerini dizinde birleştirmiş, hâlâ eldivensiz.'],
      ['nihat', 'Hanımefendi bana ne diyecek, bilmiyorum. Kırk yıl. Bir kâğıt için.'],
      ['ali', 'Kâğıt için değil Nihat Bey. Bir çocuk için. Bir de kedi için. Bence o bunu anlar.'],
      [N, 'Nihat Bey pencereden bakıyor. Uzun bir süre sonra “Umarım” diyor, o kadar.']],
      next: 'h3' },

    h3: { set: 'yali', mood: 'gece', on: ['begum', 'nihat', 'tolga?k8_nihat_tolga'], lines: [
      [N, 'Gece yarısı. Nihat Bey’i bir sandalyede kapıdan salona taşıyorsunuz. Begüm Hanım ayağa kalkıyor: turuncu sargı, ıslak takım, dağınık saçlar.'],
      [N, 'Nihat Bey sandalyede doğrulup Begüm Hanım’ın gözüne bakıyor ve her şeyi anlatıyor: Can, borç, beş elli iki, armalı kâğıt, mahzen.', 'k8_nihat_begum'],
      [N, 'Begüm Hanım hiç sözünü kesmiyor. Bitince yanına gelip ellerini tutuyor. “Kırk yıl” diyor. “Bir kâğıt için değil, bir çocuk için. Biliyorum.”', 'k8_nihat_begum'],
      [N, 'Cebindeki poşette notun aslı duruyor: Can’ın el yazısı ve üç kez karalanmış bir C. Sırası gelince çıkaracaksın.', 'h1_taslak_sakla'],
      [N, 'Nihat Bey ıslak, katlı defter yaprağını Begüm Hanım’ın avucuna bırakıyor. Begüm Hanım yeğeninin el yazısını tanıyor; on yaşındaki ödevlerindeki gibi eğik.', 'h1_taslak_begum'],
      [N, 'Kulübedeki sobanın kokusu hâlâ Nihat Bey’in ceketinde. Kâğıdı yaktı mı sakladı mı, ona sormadın. O da söylemedi.', 'h1_taslak_birak'],
      [N, 'Tolga salonun ortasında defterini açıyor. Nihat Bey ona her şeyi anlatırken Begüm Hanım kapının yanında duruyor; yüzü taş kesilmiş.', 'k8_nihat_tolga'],
      ['begum', 'Nihat. Bunu bana sen söylemeliydin. Polis değil.', 'k8_nihat_tolga'],
      [N, 'Nihat Bey bir şey söylemek istiyor ama söylemiyor. Begüm Hanım ona bakıyor, sonra sana; bir şey sezdiği belli.', 'k8_nihat_affet'],
      ['begum', 'Nihat, nereye gittin? Hayır, söyleme. Önce bir çay iç.', 'k8_nihat_affet']],
      next: 'h3b' },

    h3b: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Begüm Hanım mutfağa gidiyor. Kırk yıldır kullanmadığı ocağın başında demliği arıyor; Nihat Bey tarif etmeye çalışıyor, o dinlemiyor.'],
      [N, 'Su, çay, bekleme; Nihat Bey’in kırk yıldır yaptığı gibi. İki ince belli bardağı üst rafın solundan alıyor.'],
      [N, 'Birini Nihat Bey’e uzatıyor. Nihat Bey bardağa bakıyor. Kırk yılda ona bir kez bile çay uzatılmamış.'],
      ['nihat', 'Hanımefendi… çay demlenmemiş.'],
      ['begum', 'İç Nihat. Kırk yıl sen demledin, bir gece de ben demlemeyeyim.'],
      [N, 'Begüm Hanım ceketinin iç cebinden açılmamış zarfı çıkarıp Nihat Bey’in dizine bırakıyor.', 'k7_zarf_ver'],
      [N, 'Nihat Bey zarfa uzun uzun bakıyor, sonra açmadan ikiye yırtıyor. “Döndüm” diyor. “Artık gerek yok.”', 'k7_zarf_ver'],
      [N, 'Begüm Hanım katlanmış mektubu çantasından çıkarıp masaya koyuyor. “Okudum” diyor. “İki kere. Üçüncüsünü sen oku bana.”', 'k7_zarf_ac']],
      tepki: [{ satir: 4, secenekler: [{ t: '(gülümse)', y: 1, ifade: 'gulumse', guven: { begum: +1 } }, { t: 'Ben demleyeyim mi?', y: 0, cevap: 'Hayır. Bu gece bana ait.' }, { t: 'Gerçekten demlenmemiş.', y: -1, cevap: 'Biliyorum. Sus, iç.' }] }],
      next: 'h3k' },

    h3k: { set: 'yali', on: ['begum', 'nihat'], lines: [
      [N, 'Cuma sabahı mutfaktan duman geliyor. Begüm Hanım ocağın başında, bir tavada menemen yapmaya çalışıyor. Yumurtalar tavaya yapışmış, biberler kömür.'],
      ['begum', 'Kahvaltı defterinde yazıyordu. “Menemen, tuzsuz.” Kırk yıl o bana yaptı. Bir sabah da ben yapayım dedim.'],
      [N, 'Nihat Bey turuncu sargılı ayağıyla kapıda dikiliyor. Bir şey söylemek istiyor; kırk yıllık terbiyesi buna izin vermiyor.'],
      [N, 'Begüm Hanım tavayı masaya koyuyor ve sana dönüyor. “Tadına bak” diyor. “Dürüst ol.”']],
      ipucu: 'Bazen bir tabağın tadı değil, kimin pişirdiği önemlidir. Bazen de tuzu.',
      choices: [
        { t: 'Bir çatal al, hiçbir şey demeden bitir.', to: 'h3m', set: 'h3_menemen_ye' },
        { t: '“Yanmış Begüm Hanım. Gelin, beraber baştan yapalım.”', to: 'h3m', set: 'h3_menemen_yardim' },
        { t: 'Nihat Bey’e bir sandalye çek: “Siz tarif edin, o yapsın.”', to: 'h3m', set: 'h3_menemen_nihat' }] },

    h3m: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Cuma sabahı kahvaltı masasında telefonun titriyor. Bilinmeyen bir numara, ama yazış tarzını tanıyorsun.'],
      [N, '“Bakıcı. Kilyos’ta gördüm seni, Harbiye’de de. Bu akşam vapura sen gel. Teyzem değil, polis değil. Sen. Kedin olsun istiyorsan.”'],
      [N, 'Nihat Bey turuncu sargılı ayağıyla masanın başında oturuyor. Mesajı okuyunca kaşığını bırakıyor.'],
      ['nihat', 'Can Bey yalnız insanlara güvenir. Kalabalıktan korkar. Çocukken de öyleydi.']],
      ipucu: 'Bir hırsıza cevap vermek onu yanına çeker; susmak onu meraklandırır.',
      choices: [
        { t: 'Cevap yaz: “Geleceğim. Kediyi getir.”', to: 'h3c', set: 'can_cevap', guven: { begum: +1 } },
        { t: 'Cevap verme. Ekran görüntüsünü Tolga’ya gönder.', to: 'h3c', set: 'can_sessiz', guven: { tolga: +1 } }] },

    h3c: { set: 'yali', on: ['begum', 'tolga'], lines: [
      [N, 'Mesajın altında iki mavi tik beliriyor. Bir dakika sonra Can yazıyor: “Aferin.” Midende bir şey düğümleniyor.', 'can_cevap'],
      [N, 'Tolga’nın cevabı hemen geliyor: “Numara Kilyos’ta açılmış. Şans adlı teknenin kaptanı adına. Aferin, cevap verme.”', 'can_sessiz'],
      [N, 'Az sonra “sultan_bizde_72” son kez yazıyor: “Bu akşam 19.45, Sarıyer’den son vapur. Arka bank. Çantayı bırak, in. Polis görürsek kedi uçar.”'],
      [N, 'Banka para hazırlamış; Begüm Hanım’ın çekmecesinde destelerle iki milyon duruyor.', 'k6_para_hazir'],
      [N, 'Para hazırlanmadı; Tolga’nın planı buydu. Ama Begüm Hanım sabah bankayı yine de aramış, çekmecede destelerle iki milyon duruyor.', 'k6_para_yok'],
      ['tolga', 'Çantayı Can açacak. Gerçek parayı görürse kaçar, kâğıt görürse kızar. İkisinin de riski var.'],
      ['begum', 'Bir kedi için insan ölmez. Ölmesin. Sen karar ver.'],
      [N, 'Masada iki deste var: gerçek para ve aynı boyda kesilmiş beyaz kâğıtlar.']],
      ipucu: 'Gerçek para Can’ı rahatlatır, kâğıt onu sinirlendirir. Rahatlayan da sinirlenen de hata yapar.',
      choices: [
        { t: '“Gerçek para. Risk almayalım.”', to: 'h3d', set: 'k8_para_gercek', guven: { begum: +1 },
          buyuk: 'Çantaya gerçek iki milyon koydun.' },
        { t: '“Sahte. Üstte birkaç gerçek deste, altı kâğıt.”', to: 'h3d', set: 'k8_para_sahte', guven: { takip: +1, tolga: +1 },
          buyuk: 'Çantaya üstü gerçek, altı kâğıt bir fidye koydun.' }] },

    h3d: { set: 'resmi_daire', on: ['begum'], lines: [
      [N, 'Begüm Hanım’ın eski dostu banka müdürü öğlen yalıya geliyor; destelerin seri numaraları tek tek kayda geçiyor.', 'k8_para_gercek'],
      [N, 'Salonun halısında Nihat Bey sargılı ayağıyla bir saat boyunca A4 kâğıtlarını banknot boyunda kesiyor. Begüm Hanım üstlerine gerçek desteleri diziyor.', 'k8_para_sahte'],
      [N, 'Çanta için Sarıyer’deki spor mağazasına gidiyorsunuz. Begüm Hanım hayatında ilk kez bir spor çantası alıyor; mor, başka renk yok.'],
      ['begum', 'Kasiyer kız “Size mor olur” dedi. Bu bir iltifat mı hakaret mi, bilmiyorum.'],
      [N, 'Çantanın etiketinde “Spor Dünyası · Sarıyer” yazıyor. Begüm Hanım etiketi koparmıyor. “Kaçıranlar baksın” diyor. “Sarıyer’den bir teyzenin mor çantası.”']],
      next: 'g8sohbet' },

    g8sohbet: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Akşam altıda sahilde kırk kedinin yemeği. Fikriye Teyze haberi almış; iki yüz teyze her şeyi duyar. Elinde eski, metal bir fener var.'],
      ['fikriye', 'Rıfat’ın. Gençken bana vermişti. “Kaybolursan bunu yak, seni bulurum” demişti. Bu gece sen taşı.']],
      ipucu: 'Fikriye Teyze yoklama alırken kısa cevap ister.',
      oyun: { tur: 'sohbet', kim: 'fikriye', soru: 'Fikriye Teyze grupta yoklama alıyor.', akis: [
        ['fikriye', 'YOKLAMA. Kilyos, Garipçe, Rumelifeneri, Poyrazköy. Fenerler hazır mı?'],
        ['fikriye', 'Saadet Kilyos’ta, Nermin Garipçe’de, Hasan Reis’in kulübesinin önünde dört teyze var.'],
        { secenek: [
          { t: 'Anadolu Feneri’ne de biri gitsin.', y: 1, sonuc: 'iyi', cevap: [['fikriye', 'Poyrazköy’den iki kız gidiyor. Termosla.']] },
          { t: 'Herkes evinde kalsın, tehlikeli.', y: -1, sonuc: 'kotu', cevap: [['fikriye', 'Evladım, biz kırk yıldır evimizde kalmıyoruz.']] }] },
        ['fikriye', 'Fener yanınca kızlar bakacak. Kayalara, kumsala, teknelerin altına.'],
        ['ben', 'Teşekkürler teyze.'] ] },
      choices: [
        { t: 'Teyzelerin yoklamasını aldın.', to: 'h3r', sonuc: 'iyi', set: 'g8_yoklama', guven: { fikriye: +1 }, adim: 'k8_nihat.yoklama' },
        { t: 'Yoklama yarım kaldı.', to: 'h3r', set: 'g8_yoklama_yarim' }] },

    h3r: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Bankın arkasında bir öksürük duyuluyor. Rıfat Usta, elinde kasketi, en iyi ceketini giymiş. Fikriye Teyze ona bakmıyor ama elindeki fener bir an titriyor.'],
      [N, '“Ben de geleyim” diyor Rıfat Usta. “Kırk yıldır bu denizdeyim. Bu gece bir kedi için çıkılacaksa benim teknem de çıkar.”'],
      ['fikriye', 'Yaşına bak Rıfat. Gece, poyraz. Otur oturduğun yerde.'],
      [N, 'Rıfat Usta oturmuyor. Sana bakıyor; kararı sana bırakmış gibi.']],
      ipucu: 'Bir balıkçının kırk yıllık bekleyişi bu gece bir yere varabilir. Onu nereye göndereceğin, kimin yanında olacağını belirler.',
      choices: [
        { t: '“Teknenle Rumelifeneri’ne git usta. Hasan Reis’in yanında ol.”', to: 'h4', set: 'h3_rifat_reis' },
        { t: '“Bu gece Fikriye Teyze’nin yanında kal. Fener onda.”', to: 'h4', set: 'h3_rifat_fikriye' },
        { t: '“Vapura gel. Arka bankın iki sıra önüne otur, bir şey yapma.”', to: 'h4', set: 'h3_rifat_vapur' }] },

    h4: { set: 'yali', mood: 'gece', on: ['tolga', 'ali', 'nihat'], lines: [
      [N, 'Akşam altı buçuk. Salonun masasına bir Boğaz haritası açılmış: Sarıyer iskelesi, Anadolu Kavağı, Anadolu Feneri. Üç nokta.'],
      ['tolga', 'Vapur 19.45. Can parayı orada almak istiyor. Ama kedi orada olmayacak.'],
      [N, 'Can’ın terasta söylediklerini anlatıyorsun: kedi karantinada, gece birde tekne, sabah altıda havalimanı.', 'bilgi_karantina'],
      [N, 'Ali kartondaki haritayı masaya koyuyor: ANF-04, Anadolu Feneri’nin eski karantinası, dördüncü kafes.', 'k6_gulf_sessiz'],
      [N, 'Lara mesaj atıyor: “Fıstık’ın cihazı Anadolu Feneri’nde. Adam iki saattir orada bekliyor.”', 'alici_iz'],
      ['ali', 'İki yer, aynı saat. Biri tuzak, biri kedi. Biz ikiye bölüneceğiz.'],
      ['tolga', 'Sen nerede olmak istiyorsun?']],
      ipucu: 'Vapurda Can’ın yüzünü görürsün; karantinada Sultan’ın.',
      choices: [
        { t: '“Vapurdayım. Çanta bende. Can’ın yüzünü göreceğim.”', to: 'h4b', set: 'plan_vapur', guven: { begum: +1 } },
        { t: '“Karantinadayım. Sultan’ı ben alacağım.”', to: 'h4b', set: 'plan_karantina', guven: { ali: +1 } }] },

    h4b: { set: 'yali', mood: 'gece', on: ['tolga', 'ali'], lines: [
      [N, 'Herkes hazırlanmaya dağılınca salonda Ali ile Tolga yalnız kalıyor; sen de kapının yanında.'],
      ['ali', 'Karantinadaki kapıları ben bilirim. Bir veteriner lazım oraya.'],
      ['tolga', 'Vapurda bir polis lazım. Benim sıram.'],
      [N, 'İkisi aynı anda sana bakıyor, sonra birbirine. Tolga hapşırıyor; Ali cebinden bir mendil uzatıyor. Tolga alıyor.'],
      ['tolga', 'Sağ ol. İyi bir doktor olduğunu kabul ediyorum. Veteriner olarak.'],
      ['ali', 'Sen de iyi bir polissin. Alerjik olarak.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme, ciddi bir an bu.' }, { t: '(ikisine de bak)', y: 0 }, { t: 'Odaklanın.', y: -1, cevap: 'Odaklıyız. Birbirimize.' }] }],
      next: 'h5' },

    h5: { set: 'yali', mood: 'gece', son: true, on: ['lara', 'begum'], lines: [
      [N, 'Yalının önünde pembe bir korna. Lara iniyor ama pembe ceket yok; siyah bir eşofman, toplanmış saçlar.'],
      [N, 'Lady Fıstık arka koltukta, sırtında küçük bir yelek: “K9.” Lara “Kedi yeleği bulamadım” diyor. “Fıstık umursamıyor.”'],
      [N, 'Begüm Hanım çantasından kırmızı, sade, deri bir tasma çıkarıp sana uzatıyor. Nişantaşı’ndan aldığı. Elleri buz gibi.'],
      [N, 'Fikriye Teyze’nin verdiği eski metal fener çantanda, ağır. Rıfat Usta’nın fenerini yakmayı öğreniyorsun: önce gaz, sonra fitil, sonra sabır.'],
      [N, 'Begüm Hanım sana sarılıyor. Kısa, sıkı, parfüm kokulu.'],
      ['begum', 'Dikkat et. Sultan’ı getir ama kendini de getir.'],
      [N, 'Kapıdan çıkarken Nihat Bey sana alüminyum folyoya sarılmış bir şey uzatıyor. “Hanımefendinin menemeni” diyor. “Kalanı. Yanmış ama yolda acıkırsınız.”', 'h3_menemen_ye'],
      [N, 'Kapıdan çıkarken mutfaktan menemen kokusu geliyor. Sabah beraber baştan yaptınız; Begüm Hanım ikinci tavayı kendi başına, yanmadan yaptı ve kimseye söylemedi.', 'h3_menemen_yardim'],
      [N, 'Kapıdan çıkarken Nihat Bey ile Begüm Hanım’ı mutfak masasında görüyorsun. Nihat Bey oturmuş, tarif ediyor; Begüm Hanım tavanın başında, “Şimdi mi tuz?” diye soruyor.', 'h3_menemen_nihat'],
      [N, 'Fikriye Teyze’den bir fotoğraf geliyor: Rıfat Usta’nın teknesi, adı “Fikriye”, kuzeye doğru çıkıyor. Altında: “Ahmak. Ama gitti.”', 'h3_rifat_reis'],
      [N, 'Fikriye Teyze’den bir fotoğraf geliyor: bankta iki kişi ve kırk kedi. Fener ikisinin arasında, yanmış. Altında: “Nöbetteyiz. İkimiz.”', 'h3_rifat_fikriye'],
      [N, 'Rıfat Usta iskelede bekliyor, kasketi başında, gazete okur gibi yapıyor. Gazeteyi ters tutuyor; seni görünce düzeltiyor.', 'h3_rifat_vapur'],
      [N, 'Ali’den bir mesaj geliyor: “Kasketli bir adam aradı, gönüllü olmak istiyormuş. Senin adını verdi. Pazartesi gelsin, Hatice’yle tanışsın.”', 'h1_necmi_kefil'],
      [N, 'Necmi’den bir mesaj geliyor: “Sultan dönsün. Sonra konuşuruz demiştin. Ben buradayım, kayalarda. Teyzelerle.”', 'h1_necmi_sonra'],
      [N, 'Necmi’den bir fotoğraf geliyor: barınağın kapısında Hatice, boynunu uzatmış, tıslıyor. Altında: “Önce kazı geçtim. Gerisi kolay.”', 'h1_necmi_kaz']],
      gelecek: 'Son vapur: 19.45, mor bir spor çantası, arka bank, Boğaz’ın en kuzeyinde bir karantina binası ve aynı anda iki yerde olmak zorunda kalan dört kişi.' }
  }
};
