import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 5: "Pire Necmi"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Salı: Rumelifeneri'nde Necmi'nin mahzeni ve kiralık kedileri, kırmızı tekne ve Hasan Reis, Kilyos'ta Can'ın arabası,
// otoparkta Lara, akşam yalıda Kar ya da eski videolar.
// Mekânlar: sokak (safak, gündüz), kafe/safak, mahzen, iskele, sariyer_sahil, yali/gece, iskele/gece.
// Büyük kararlar: k5_necmi_anlas / k5_necmi_tolga (e1), k5_tuy_al / k5_tuy_foto (e3).
// Sonraki bölümlerin okuduğu küçük bayraklar: kirmizi_tekne, g5_sira_dogru, bufe_ode / bufe_numara, paylasim_kar.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Kar’ı barınaktan yalıya götürdün. Sultan’ın yerinde bir sokak kedisi uyuyor.', 'k4_kar_yali'],
    ['Kar’ı barınakta bıraktın. Dr. Ali bunu unutmadı.', 'k4_kar_kal'],
    ['Begüm Hanım’a her şeyi anlattın: iPhone, bot, saat, kasket. Yeğenini senden öğrendi.', 'k4_begum_gercek'],
    ['Begüm Hanım’a Can’dan söz etmedin, yalnızca söz verdin.', 'k4_begum_soz'],
    ['Sultan’ın çipi cumartesi gece Rumelifeneri yolunda okunmuş. Okutan: Gulf Pets.', 'cip_sorgu'],
    ['Kartvizitin arkasında bir adres var: Rumelifeneri, taş ev, mahzen.']],
  gorevler: [
    { id: 'k5_necmi', ad: 'Pire Necmi', alt: 'Kasketli adamı bul. Sultan’ın nerede kaldığını, sonra nereye gittiğini öğren.',
      adimlar: [{ id: 'necmi', ad: 'Necmi’yle konuş' }, { id: 'sira', ad: 'Mahzendeki geceleri sırala' }, { id: 'iz', ad: 'Kırmızı teknenin izini bul' }], gerek: 2,
      odul: { guven: { fikriye: +1 }, not: 'Fikriye Teyze gururlu · ipucu: kedi kaybolursa doğduğu yere döner.' } }],
  nodes: {
    g5soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Öğlen, Kilyos’ta bir plaj otoparkı. Üstü açık beyaz bir arabanın plakasında tek bir kelime yazıyor: CAN 1.'],
      [N, 'Arka koltukta bir taşıma çantası duruyor. Fermuarına uzun, beyaz bir tüy takılmış, rüzgârda kıpırdıyor.'],
      [N, 'Denizden bir kahkaha geliyor. Sahibi suda, çok mutlu.'],
      [N, 'Bu otoparka gelmeden önce, sabah altıda bir kedi hırsızının kapısını çalacaksın.']],
      next: 'e0' },

    e0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 5 · Pire Necmi', on: ['tolga?g4_tolga_plan'], lines: [
      [N, 'Sabah altı. Rumelifeneri, Boğaz’ın Karadeniz’e açıldığı yer. Beyaz bir fener, bir avuç balıkçı evi ve hiç dinmeyen bir rüzgâr.'],
      [N, 'Tolga köyün girişinde, elinde iki karton bardak kahveyle bekliyor. Birini sana uzatıyor, öbürüyle bir antihistaminik yutuyor.', 'g4_tolga_plan'],
      ['tolga', 'Altı demiştin, beş elli sekiz. Erken gelmenin kuralı ilk kahvenin bende olması.', 'g4_tolga_plan'],
      [N, 'Köyün girişinde kimse yok. Tolga’nın “Tamam”ı hâlâ telefonunda duruyor.', 'g4_tolga_tek'],
      [N, 'Fenerin arkasında, rüzgârın yonttuğu taş bir ev var. Penceresinden içeri bir kedi bakıyor, sonra bir tane daha, sonra beş tane.'],
      [N, 'Kapının yanındaki pirinç levhada şöyle yazıyor: “Necmi Pet Event. Düğün, klip, reklam. Kedi kiralanır.”']],
      ipucu: 'Bir hırsızın kapısını çalmadan önce penceresine bakmak, onu ürkütmeden tanımaktır.',
      choices: [
        { t: 'Doğrudan kapıyı çal.', to: 'e0b', set: 'necmi_kapi' },
        { t: 'Önce pencereden içeri bak.', to: 'e0b', set: 'necmi_pencere', guven: { takip: +1 } },
        { t: 'Önce köyün kahvesine uğra, Necmi’yi soruştur.', to: 'e0x', set: 'necmi_kahve', guven: { fikriye: +1 } }] },

    e0x: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'Köyün kahvesinde sabahın altı buçuğunda balıkçılar çay içiyor. Köşedeki soba kasım olmasına rağmen yanmıyor; orada olsun diye duruyor.'],
      [N, 'Necmi’yi sorunca herkes gülüyor. “Kedici Necmi” diyor biri. “Kendine çay almaz, kedisine somon alır.”'],
      [N, 'Mavi tulumlu, beyaz sakallı bir adam söze giriyor; fenerin bekçisi. Cuma gecesi fırtınada fener kulesinden bir botun Necmi’nin evinin altına yanaştığını görmüş.'],
      [N, '“Bir de şunu bil” diyor fenerci. “Boğaz’ın iki ağzında iki fener var, ikisinin de sis düdüğü var. Bizimki ince öter. Karşıdakininki, Anadolu Feneri’ninki kalın. Gemiciler sesinden bilir hangi taraftasın.”'],
      [N, 'Fenerci çayını bitirip kalkıyor. “Necmi şimdi uyanıktır” diyor. “Kedileri altıda kahvaltı eder.”']],
      next: 'e0b' },

    e0b: { set: 'sokak', mood: 'safak', on: ['tolga?g4_tolga_plan'], lines: [
      [N, 'Pencereden bakınca mahzene inen merdiveni ve üst üste dizili kafesleri görüyorsun. Kafeslerin birinin önünde altın şeritli, porselen bir kâse duruyor. Boş.', 'necmi_pencere'],
      [N, 'Kapıyı üç kez çalıyorsun. İçeride bir şey devriliyor, birisi küfrediyor, sonra bir kedi miyavlıyor.', 'necmi_kapi'],
      [N, 'Kahveden dönüp kapıyı çalıyorsun. Fenercinin dediği gibi, içeriden kâse tıkırtıları geliyor.', 'necmi_kahve'],
      [N, 'Kapı aralanıyor. Ellilerinde, kasketli, bıyıklı, hırkası kedi tüyüyle kaplı bir adam seni süzüyor, sonra arkana bakıyor.'],
      ['necmi', 'Polis. Polis getirmişsin. Sabahın altısında. Ayıp.', 'g4_tolga_plan'],
      ['necmi', 'Sen telefonu kapatan değil misin? Sultan’ın bakıcısı. Gel, gel. Ayakkabı çıkarma, burası yalı değil.', 'necmi_ara'],
      ['necmi', 'Kimsin sen? Kedi mi kiralayacaksın, kedi mi arıyorsun? İkisinin fiyatı ayrı.', '!necmi_ara']],
      next: 'e1' },

    e1: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Mahzen ılık ve kuru. Duvar boyunca on iki kafes dizili, her birinde bakımlı bir kedi var; her kafesin üstünde bir dosya.'],
      ['necmi', 'Bu Siyah Prens, klipçilerin gözdesi. Bu Sarı Lale, düğün kedisi, gelinin eteğine kadar yürür. Bu da Profesör, reklamlarda gözlük takar.'],
      [N, 'En sondaki kafes boş. Önünde porselen bir kâse ve yerde birkaç uzun, beyaz tüy var.'],
      ['necmi', 'Evet. Buradaydı. Dört gece. Sonra aldılar. Ben kediye iyi bakarım, sor kime istersen.'],
      [N, 'Necmi kasketini çıkarıp göğsüne bastırıyor. “Ama ben kimin aldığını söylersem” diyor, “kim beni korur?”'],
      [N, 'Necmi’nin söyleyeceklerinin fiyatı belli: ya bir söz, ya bir polis.']],
      ipucu: 'Bir hırsıza söz verirsen sana yardım eder; polise verirsen kanuna.',
      choices: [
        { t: '“Polis yok Necmi. Sultan’ı bulmama yardım et, adın geçmez. Söz.”', to: 'e1b', set: 'k5_necmi_anlas', guven: { fikriye: +1 }, adim: 'k5_necmi.necmi',
          buyuk: 'Pire Necmi’ye söz verdin: adı geçmeyecek.' },
        { t: '“Tolga ifadeni alacak. Kendini kurtarmanın tek yolu bu.”', to: 'e1b', set: 'k5_necmi_tolga', guven: { tolga: +2 }, adim: 'k5_necmi.necmi',
          buyuk: 'Pire Necmi’nin ifadesini Tolga’ya aldırdın.' }] },

    e1b: { set: 'mahzen', on: ['necmi', 'tolga?k5_necmi_tolga'], lines: [
      [N, 'Necmi bir an düşünüyor, sonra kasketini başına geri koyuyor. “Bir kedi hırsızına söz veriyorsun” diyor. “Hoşuma gitti.”', 'k5_necmi_anlas'],
      [N, 'Tolga mahzenin merdiveninden iniyor, mendili burnunda, defteri elinde. Necmi ona bakıp derin bir iç çekiyor.', 'k5_necmi_tolga'],
      ['tolga', 'Necmi Bey, her şeyi baştan anlatacaksınız. Ben de hapşırmadan dinlemeye çalışacağım.', 'k5_necmi_tolga'],
      ['necmi', 'Can Bey geldi geçen hafta. Dört gece için bir kedi saklayacakmışım. Para iyiydi. Hangi kedi dedim, sen bilmezsin dedi.'],
      ['necmi', 'Cuma gecesi fırtınada getirdik. Ben botu kullandım, o kucağında tuttu. Kedi bütün yol bağırdı. İki heceli bağırır o, “mi-yav” diye.'],
      ['necmi', 'Bir de her gece biri geldi, saat on birde. Kendi kâsesini getirdi, kendi mamasını. Kim olduğunu sorma, mesleki sır.'],
      [N, 'Duvardaki yem firmasının takviminde her gecenin üstüne kurşun kalemle aynı şey yazılmış: “Y.B. 23.00.” Kafesin kenarında N harfi işlenmiş beyaz bir mendil duruyor.']],
      next: 'g5sira' },

    g5sira: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Necmi her şeyi anlattı ama sırayla değil. Kediler gibi: önce sonu, sonra ortayı, en son başı.'],
      ['necmi', 'Bak, kâğıda yaz istersen. Ben sıra bilmem, ben kedi bilirim.']],
      ipucu: 'Fırtına cuma gecesiydi. Her gece saat on birde biri geldi. Kedi dördüncü gece gitti.',
      oyun: { tur: 'sira', soru: 'Sultan’ın mahzendeki gecelerini sırala.', hata: 3, kartlar: [
        'Cuma: fırtınada botla getirildi', 'Cumartesi: saat on birde biri kâse getirdi', 'Pazar: Can iki yabancıyla geldi', 'Pazartesi: gece birde başka bir tekne aldı', 'Salı: kafes boş'],
        sonucMetni: { dogru: 'Necmi kâğıda bakıp kasketini çıkarıyor. “Polis olsan iyi polis olurdun” diyor.', yanlis: 'Necmi kâğıdı ters çevirip bakıyor. “Bu da olur” diyor. “Kediler için zaman yok zaten.”' } },
      choices: [
        { t: 'Mahzendeki geceleri doğru sıraladın.', to: 'e1c', sonuc: 'dogru', set: 'g5_sira_dogru', adim: 'k5_necmi.sira' },
        { t: 'Gecelerin sırası karıştı.', to: 'e1c', set: 'g5_sira_karisik' }] },

    e1c: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Pazar gecesi Can iki adamla gelmiş. Biri İngilizce konuşuyormuş, öbürü hiç konuşmamış. Kediyi tartmışlar, dişlerine bakmışlar.'],
      ['necmi', 'Kedi muayene ederler mi fidyeden önce? Etmezler. Satacak adam muayene eder. Ben o gece anladım, bu iş fidye işi değil.'],
      ['necmi', 'Pazartesi gece de bir tekne geldi aldı. Karşıya gitti, Anadolu tarafına. Ben bir daha görmedim.'],
      [N, 'Necmi boş kafesin önündeki kâseyi alıp sana uzatıyor. Beyaz porselen, kenarında altın bir şerit.'],
      ['necmi', 'Bunu da her gece getiren bırakıp gitti. Al, geri götür. Bende kalırsa uğursuzluk getirir.'],
      [N, 'Kâsenin dibinde, mamanın kurumuş izinin altında, kurşun kalemle küçük bir yazı var: “Balıkçı.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Neden durdurmadın?', y: -1, cevap: 'Ben kedi saklarım, kedi satmam. Ama durdurmak da benim işim değil.' }, { t: '(kâseye bak)', y: 0 }, { t: 'Söylediğin için sağ ol.', y: 1, guven: { fikriye: +1 }, cevap: 'Teşekkür etme. Utandırıyorsun.' }] }],
      next: 'e1d' },

    e1d: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Merdivene yönelirken Profesör’ün kafesinin önünde duruyorsun. Gözlük takan reklam kedisi bir köşeye büzülmüş, mamasına dokunmamış.'],
      ['necmi', 'Üç gündür yemiyor. Reklamı da iptal ettiler, gözlüğü düşürdü diye. Ben veterinere götüremem, sorarlar bu kadar kedi nereden diye.'],
      [N, 'Necmi Profesör’ün kafesine parmağını sokuyor. Kedi parmağı kokluyor, yalamıyor.'],
      ['necmi', 'Sen kedi bilen birini tanıyorsundur. Bakıcısın sonuçta.']],
      ipucu: 'Bir hırsızın kedisi de kedidir. Ona yardım etmek, hırsızın sana olan borcunu büyütür.',
      choices: [
        { t: 'Dr. Ali’nin numarasını ver: “Soru sormaz. Kediye bakar.”', to: 'e2', set: 'e1_profesor_ali' },
        { t: 'Profesör’ün bir videosunu çekip Ali’ye gönder.', to: 'e2', set: 'e1_profesor_video' },
        { t: '“Kedilerine sahip çıkmak senin işin Necmi.”', to: 'e2', set: 'e1_profesor_hayir' }] },

    e2: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Necmi seni köyün balıkçı barınağına götürüyor. Tekneler, ağlar, martılar; rüzgâr tuz ve mazot kokuyor.'],
      [N, 'İskelenin ucunda, kıyıya çekilmiş, ters çevrilmiş eski, kırmızı bir tekne duruyor. Adı silinmiş.'],
      ['necmi', 'Sultan bunun altında bulundu. Yedi yıl önce. Herkes bilir burada, kimse de söylemez. Köyün sırrı.'],
      [N, 'Necmi bir martıyla elindeki simit için kavgaya tutuşuyor. Martı kazanıyor. Sen iskeleyi dolaşmaya başlıyorsun.']],
      next: 'g5ara' },

    g5ara: { set: 'iskele', on: [], lines: [
      [N, 'Rüzgâr kıyıdaki binanın camlarını tıkırdatıyor. Yedi yıllık bir iz burada bir yerde olmalı.']],
      ipucu: 'Köyler eski ilanları atmaz.',
      oyun: { tur: 'ara', soru: 'İskelede Sultan’ın yedi yıllık izini bul.', gerek: 2, hak: 4, noktalar: [
        { yer: 'gise', ad: 'Kıyıdaki bina', t: 'Binanın camında sararmış bir ilan: “Beyaz yavru bulundu. Bir gözü mavi. Hasan Reis’e sorun.” Tarihi yedi yıl önceki kasım.' },
        { yer: 'tabure', ad: 'Zincir', t: 'Zincire eski bir balık ağı takılmış. İplerde hâlâ uzun, beyaz tüyler var.' },
        { yer: 'fener', ad: 'Yelken direği', t: 'Direğin dibinde, iskelenin kenarında paslı bir teneke kedi kabı duruyor. Biri hâlâ her gün su koyuyor.' },
        { yer: 'can', ad: 'Beyaz tekne', bos: true, t: 'Beyaz teknenin burnuna bir martı oturmuş. Bakıyorsun, o da sana bakıyor. Ağır, uzun bir bakış.' },
        { yer: 'paspas', ad: 'Deniz', bos: true, t: 'Suyun üstünde martılardan başka kimse yok. Martılar her yeri dolaşır.' }] },
      choices: [
        { t: 'Yedi yıllık izi buldun.', to: 'e2y', sonuc: 'tamam', set: 'g5_iz_tam', adim: 'k5_necmi.iz' },
        { t: 'İskele sana bir şey söylemedi.', to: 'e2y', set: 'g5_iz_eksik' }] },

    e2y: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Kırmızı teknenin yanındaki eğri ahşap ağ kulübesinin kapısı bir taşla tutturulmuş. İçinden seksenlerinde, bir gözü bulutlu yaşlı bir balıkçı çıkıyor.'],
      ['necmi', 'Hasan Reis. Köyün en yaşlısı. Ona Sultan deme, o başka ad bilir.'],
      [N, 'Hasan Reis telefonundaki ilan fotoğrafına bakıp gülümsüyor. Dişlerinin yarısı yok.', 'g5_iz_tam'],
      [N, '“Balıkçı” diyorsun. Hasan Reis’in yüzü aydınlanıyor.'],
      [N, 'Yedi yıl önce, bir fırtına sabahı kırmızı teknenin altında bir yavru bulduğunu anlatıyor. Sırılsıklam, annesiz. Yün bir kazağa sarıp sobanın yanında üç gün beslemiş.'],
      [N, '“Sonra takım elbiseli bir adam geldi” diyor Hasan Reis. “Yavru yine kaçıp teknenin altına girmişti; adam çamura diz çöküp çıkardı onu. Kazağı bana bıraktı, hâlâ içeride.”'],
      [N, '“Kedi kaybolursa buraya döner” diyor. “Bunun altına. Hepsi döner. Ben de beklerim.”']],
      ipucu: 'Bir yaşlı balıkçıya ne söylediğin, bir gece kıyıda ne olacağını değiştirebilir.',
      choices: [
        { t: '“Döner mi gerçekten? Bekler misiniz onu?”', to: 'e2z', set: ['kirmizi_tekne', 'reis_bekle'], guven: { nihat: +1 } },
        { t: 'Kâseyi göster: “Bunu tanıyor musunuz?”', to: 'e2z', set: ['kirmizi_tekne', 'reis_kase'], guven: { takip: +1 } }] },

    e2z: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Hasan Reis başını sallıyor. “Beklerim” diyor. “Yetmiş yıldır bu kıyıda bekliyorum. Bir kedi daha beklesem ne olur?”', 'reis_bekle'],
      [N, 'Hasan Reis kâseyi eline alıp çeviriyor. “Bu kâse bu hafta iki kere buradaydı” diyor. “Takım elbiseli adam kayalara bıraktı, sandalla geldi.”', 'reis_kase'],
      [N, 'Necmi gözlerini kaçırıyor. Kasketini düzeltiyor.'],
      ['necmi', 'Kilyos’a gidelim mi? Can Bey her öğlen orada olur. Plajda, beyaz arabasıyla. Kendini İzmir’de sanıyor.']],
      next: 'e2k' },

    e2k: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Hasan Reis kulübeye girip elinde katlanmış bir kazakla dönüyor. Lacivert yün, dirsekleri yamalı, yakasında hâlâ birkaç beyaz tüy.'],
      [N, '“Yavruyu buna sarmıştım” diyor. “Takım elbiseli adam bana bıraktı, yıkamadım. Kokusu kalsın dedim.”'],
      [N, 'Kazağı sana uzatıyor. “Sen götür” diyor. “Ya o adama ya kediye. Hangisi önce dönerse.”']],
      ipucu: 'Yedi yıllık bir kazak iki kişiye ait. Hangisine götüreceğin, birinin geçmişini açar.',
      choices: [
        { t: 'Kazağı al. Nihat Bey’e götüreceksin.', to: 'e2l', set: 'e2_kazak_nihat' },
        { t: 'Kazağı al. Sultan bulununca ilk ona sarılacak.', to: 'e2l', set: 'e2_kazak_sultan' },
        { t: '“Sizde kalsın Reis. Kedi dönerse burayı koklasın.”', to: 'e2l', set: 'e2_kazak_reis' }] },

    e2l: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Kamyonet yokuşu çıkarken arka camdan bir pati vuruyor. Kafeslerden biri açık kalmış; Sarı Lale kasadan kabine geçmiş, kucağına oturmuş.'],
      ['necmi', 'Lale! Sen düğüne gidecektin cumartesi! Gelin gibi otur bari.'],
      [N, 'Sarı Lale bir gelin ağırlığıyla omzuna tırmanıyor ve orada duruyor. Kuyruğu ensende, kulağının dibinde mırlıyor.'],
      [N, 'Kilyos’a beş dakika var. Can’ın otoparkına bir kediyle girmek dikkat çeker.']],
      ipucu: 'Bir kiralık kedi senin planını bozabilir ya da kimsenin beklemediği bir kapıyı açabilir.',
      choices: [
        { t: 'Omzunda kalsın. Kediyle gezen biri kimseye şüpheli gelmez.', to: 'e2w', set: 'e2_lale_omuz' },
        { t: 'Kasaya, kafesine geri koy.', to: 'e2w', set: 'e2_lale_kafes' },
        { t: 'Ceketinin içine sakla.', to: 'e2w', set: 'e2_lale_ceket' }] },

    e2w: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Necmi’nin eski kamyonetinin kasasında boş kafesler şıngırdıyor. Kilyos yolunda Necmi radyoyu açıp bir arabesk şarkıya eşlik ediyor.'],
      [N, 'Plajın otoparkının yanında hasır şemsiyeli, solgun tabelalı bir büfe var: “Kilyos Kumsal Büfe.” Kumda sarı bir şamandıranın üstünde 3 yazıyor.'],
      [N, 'Büfeci seni görünce defterini kapatıyor ama sayfanın başlığını görüyorsun: “CAN 1.” Altında on dört çentik var.'],
      [N, '“On dört kokteyl” diyor büfeci. “Borç. Her öğlen gelir, ‘yazarsın’ der. Yazıyorum.”'],
      [N, '“Can Bey her gece bir tekneyle çıkıyor mu?” diye soruyorsun. Büfeci kollarını kavuşturuyor.']],
      ipucu: 'Bir büfeciyi konuşturmanın iki yolu var: borcu kapatmak ya da ona bir numara bırakmak.',
      choices: [
        { t: 'Can’ın on dört kokteylini öde. “Şimdi anlat.”', to: 'e2v', set: 'bufe_ode', guven: { tolga: +1 } },
        { t: 'Numaranı defterin arkasına yaz. “Can bir şey yaparsa ara.”', to: 'e2v', set: 'bufe_numara', guven: { takip: +1 } }] },

    e2v: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Kartını uzatıyorsun. Büfeci çentiklerin üstünü tek tek çiziyor, mutlu. “Her gece yarısı karşıya geçiyor, Anadolu tarafına” diyor. “Teknenin adı Şans. Dönüşte hep kızgın.”', 'bufe_ode'],
      [N, 'Büfeci numaranı okuyup defterin arkasına bir yıldız çiziyor. “Ararım” diyor. “Bu adam bir gün kaçacak, borcuyla birlikte.”', 'bufe_numara'],
      [N, 'Büfenin arkasındaki otoparkta beyaz, üstü açık bir araba duruyor. Plakası: CAN 1.']],
      next: 'e3' },

    e3: { set: 'sokak', on: ['can'], lines: [
      [N, 'Can denizde, kıyıdan yirmi metre açıkta, sırtüstü yüzüyor. Sana arkası dönük.'],
      [N, 'Arabanın arka koltuğunda bir taşıma çantası var. Fermuarına uzun, beyaz bir tüy takılmış.'],
      [N, 'Tüy rüzgârla kıpırdıyor. Uzansan alabilirsin. Ya da bir adım geri çekilip fotoğrafını çekebilirsin.'],
      ['necmi', 'Dokunursan sen de hırsız olursun güzel kardeşim. Benden söylemesi.']],
      ipucu: 'Bir tüy tek başına bir şey kanıtlamaz; nasıl alındığı ise çok şey anlatır.',
      choices: [
        { t: 'Arabaya eğil, tüyü bir peçeteye al.', to: 'e3b', set: 'k5_tuy_al', guven: { takip: +1 }, delil: 'tuy',
          buyuk: 'Can’ın arabasından bir tüy aldın. Artık elinde bir delil var.' },
        { t: 'Dokunma. Fotoğrafını çek, plakayla birlikte. Tolga’ya gönder.', to: 'e3b', set: 'k5_tuy_foto', guven: { tolga: +1 },
          buyuk: 'Tüye dokunmadın; fotoğrafını Tolga’ya gönderdin.' }] },

    e3b: { set: 'sokak', on: ['can'], lines: [
      [N, 'Tüy peçetede, peçete cebinde. Can bir dalganın altına dalıp çıkıyor, soğuktan bağırıp kahkaha atıyor.', 'k5_tuy_al'],
      [N, 'Fotoğraf gidiyor. Tolga’nın cevabı on saniyede geliyor: “Dokunmadın, değil mi? Aferin. Kâğıdını ben çıkarırım.”', 'k5_tuy_foto'],
      [N, 'Can kıyıya doğru yüzerken başını kaldırıp otoparka bakıyor. Bir an seni gördüğünü sanıyorsun. El sallıyor, kime sallıyor belli değil.'],
      [N, 'Necmi seni kolundan çekip kamyonetin arkasına geçiriyor. “Görmedi” diyor. “Görse de denizden kimse bir şey anlamaz.”'],
      [N, 'Can’ın gördüğü, omzunda sarı bir kediyle otoparkta dolaşan bir plaj müşterisi. Lale’ye uzaktan el salladığını düşünüyorsun; Necmi de öyle düşünüyor.', 'e2_lale_omuz'],
      [N, 'Kasadaki kafeste Sarı Lale bağırmaya başlıyor. Necmi kamyonetin kapısını hızla kapatıyor; Can başını çevirip bir süre o yöne bakıyor.', 'e2_lale_kafes'],
      [N, 'Ceketinin içinde Sarı Lale sessizce uyumuş. Kalbinin sesini dinlerken nefesini tutmuşsun, şimdi fark ediyorsun.', 'e2_lale_ceket']],
      next: 'e3c' },

    e3c: { set: 'sokak', on: ['lara', 'necmi'], lines: [
      [N, 'Otoparkın öbür ucunda pembe bir araba, bir halka ışık ve bir tripod var. Lady Fıstık bir şezlongun üstünde poz veriyor.'],
      ['lara', 'Siz ne arıyorsunuz burada? Bu benim plaj çekimim. Hem bu kim, hırkasında kedi tüyü olan bu adam?'],
      [N, 'Necmi Lady Fıstık’ı görünce gözleri bir kumarhane gibi parlıyor.'],
      ['necmi', 'Hanımefendi, bu kedi düğüne gider mi? Sağ profili olağanüstü. Gelinin eteğinin yanında üç saat. Fiyatı sen söyle.'],
      ['lara', 'Lady Fıstık kiralık değildir. Bir de sol profili daha iyidir, bilgin olsun.'],
      [N, 'Lady Fıstık şezlongdan inip Necmi’nin hırkasını kokluyor; sırtı bir anda kabarıyor. Bu kokuyu kafede de tanımıştı.'],
      [N, 'Omzundaki Sarı Lale Lady Fıstık’ı görünce tüylerini kabartıyor. İki kedi birbirine bakıyor; Lara iki adım geri çekiliyor.', 'e2_lale_omuz'],
      [N, 'Kamyonetin kasasından Sarı Lale’nin uzun, tiz bir miyavı geliyor. Lady Fıstık o yöne dönüp kulaklarını dikiyor.', 'e2_lale_kafes'],
      [N, 'Ceketinin içinde Sarı Lale kıpırdanıyor; yakandan sarı bir kulak çıkıyor. Lara kaşlarını kaldırıyor: “Ceketin miyavlıyor.”', 'e2_lale_ceket'],
      [N, 'Lara telefonunu kaldırıyor. Parmağı kayıt tuşunun üstünde.']],
      ipucu: 'Lara bir şey kaydederse bir milyon kişi görür.',
      choices: [
        { t: '“Lara, kaydetme. Necmi bize lazım.”', to: 'e3d', set: 'g5_lara_kayit_yok', guven: { fikriye: +1 } },
        { t: '“Kaydet. Fıstık bir ipucu buldu, herkes görsün.”', to: 'e3d', set: 'g5_lara_kayit', guven: { takip: +1 } }] },

    e3d: { set: 'sokak', on: ['lara', 'necmi'], lines: [
      [N, 'Lara parmağını tuştan çekip telefonu çantasına atıyor. “Bir kere susuyorum” diyor. “Not edin.”', 'g5_lara_kayit_yok'],
      [N, 'Lara kaydediyor. “Fıstık bir ipucu buldu” diye fısıldıyor. Video bir saatte yarım milyon kez izleniyor; Necmi’nin kasketi her karede.', 'g5_lara_kayit'],
      ['necmi', 'Kasketim ünlü oldu. Bir de beni çeksen, sağ profilimden.', 'g5_lara_kayit'],
      [N, 'Lara sana yaklaşıp sesini alçaltıyor. Can’ın sabah bir hikâye paylaştığını, altına “İzmir’de güzel bir gün” yazdığını, ama arkada Kilyos’un tabelasının göründüğünü söylüyor.'],
      ['lara', 'Kimse benim kadar dikkatli bakmaz hikâyelere. Bu benim mesleğim.']],
      next: 'e4' },

    e4: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Akşam yalının salonunda Kar ipek yastığın üstünde. Avizeye bakıyor, halıyı kokluyor, bir sokak kedisinin bütün şaşkınlığıyla.', 'k4_kar_yali'],
      [N, 'Begüm Hanım ona dokunmadan, iki adım ötesinden bakıyor. Elinde Sultan’ın hesabının açık olduğu telefon.', 'k4_kar_yali'],
      ['begum', 'Danışman diyor ki paylaşalım. Sultan döndü diye. Bir fotoğraf, iki milyon kişiyi susturur.', 'k4_kar_yali'],
      [N, 'Akşam salonda Begüm Hanım’ı Nihat Bey’in yıllardır çektiği eski videoları izlerken buluyorsun.', 'k4_kar_kal'],
      ['begum', 'Ben bunları hiç izlemedim. Nihat çekerdi, ben paylaşırdım. Bak, burada gülüyor. Kediler güler mi?', 'k4_kar_kal'],
      [N, 'Ekranda yavru Sultan, Nihat Bey’in ayakkabı bağcığıyla oynuyor. Kameranın arkasından Nihat Bey’in gülüşü duyuluyor; bugüne kadar hiç duymadığın bir ses.', 'k4_kar_kal'],
      [N, 'Nihat Bey kapının yanında, gümüş tepsiyle bekliyor. Tepside iki fincan var.']],
      ipucu: 'Bir sahte paylaşım takipçileri susturur; kaçıranları ise kızdırabilir.',
      choices: [
        { t: 'Kar’ın fotoğrafını paylaş: “Sultan eve döndü.”', to: 'e4b', set: 'paylasim_kar', guven: { begum: +1, takip: -1 }, if: 'k4_kar_yali' },
        { t: 'Paylaşma. Kar’ı Begüm Hanım’ın kucağına koy, o kadar.', to: 'e4b', set: 'paylasim_yok', guven: { begum: +1 }, if: 'k4_kar_yali' },
        { t: 'Begüm Hanım’ın yanına otur, videoları birlikte izleyin.', to: 'e4b', set: 'video_begum', guven: { begum: +1 }, if: 'k4_kar_kal' },
        { t: 'Nihat Bey’in tepsisini al. “Siz de oturun Nihat Bey.”', to: 'e4b', set: 'video_nihat', guven: { nihat: +1 }, if: 'k4_kar_kal' }] },

    e4b: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Paylaşım gidiyor. Bir dakikada on bin beğeni, on dakikada yüz bin. Yorumlardan biri en üste çıkıyor: “Sultan biraz değişmiş mi? Kulağı?”', 'paylasim_kar'],
      [N, 'Kar’ı Begüm Hanım’ın kucağına bırakıyorsun. Begüm Hanım önce kaskatı kesiliyor, sonra yavaşça elini kedinin sırtına koyuyor. Kar mırlıyor.', 'paylasim_yok'],
      ['begum', 'Yedi yıldır kucağıma bir kedi almamışım. Fotoğrafta tuttum hep. Bu… bu daha iyi.', 'paylasim_yok'],
      [N, 'Begüm Hanım başını senin omzuna yaslıyor. Ekranda yavru Sultan ikinci bağcığa saldırıyor; Begüm Hanım ağlayarak gülüyor.', 'video_begum'],
      [N, 'Nihat Bey tepsiyi bırakıp kırk yılda ilk kez salondaki koltuğa oturuyor. Ekrandaki kendi gülüşünü duyunca başını öne eğiyor.', 'video_nihat'],
      ['nihat', 'O gün ayakkabımın bağcığını yedi. Begüm Hanım’a söylemedim. Yeni bağcık aldım.', 'video_nihat']],
      next: 'e4c' },

    e4c: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Mutfakta mahzenden getirdiğin altın şeritli kâseyi tezgâha bırakıyorsun. Nihat Bey kâseyi görünce elindeki havluyu yere düşürüyor.'],
      [N, 'Eğilip havluyu alıyor, katlıyor, tezgâha koyuyor. Kâseye dokunmuyor.'],
      ['nihat', 'On ikinci kâse. Bulmuşsunuz. Nerede, diye sormayacağım.'],
      [N, 'Kâsenin dibindeki kurşun kalem yazısı ışıkta parlıyor: “Balıkçı.” Bu el yazısını ilk günkü listeden tanıyorsun.'],
      [N, 'Çantandan Hasan Reis’in kazağını çıkarıp kâsenin yanına koyuyorsun. Nihat Bey kazağa bakıyor ve bir an nefes almayı unutuyor; eli yakadaki tüylere gidiyor.', 'e2_kazak_nihat'],
      [N, 'Hasan Reis’in kazağı çantanda, Sultan için. Nihat Bey çantanın ağzından görünen lacivert yünü fark ediyor ama bir şey sormuyor.', 'e2_kazak_sultan'],
      [N, 'Hasan Reis’in kazağını Rumelifeneri’nde bıraktığını anlatıyorsun. Nihat Bey başını sallıyor. “Doğru yerde” diyor, kendi kendine.', 'e2_kazak_reis']],
      ipucu: 'Bir kâseyi sahibine geri vermek bir soruyu ertelemek, rafa koymak ise onu ortada bırakmaktır.',
      choices: [
        { t: 'Kâseyi ona uzat. “Sizin, Nihat Bey.”', to: 'e5', set: 'kase_nihat', guven: { nihat: +1 } },
        { t: 'Kâseyi rafa, on ikinci yere koy. Bir şey söyleme.', to: 'e5', set: 'kase_raf', guven: { takip: +1 } }] },

    e5: { set: 'iskele', mood: 'gece', son: true, on: [], lines: [
      [N, 'Gece yalının iskelesinde telefonun titriyor. “sultan_bizde_72” yazmış.'],
      [N, '“Sahte kedi bizi kandırmaz. Kulağına bakın. Son gün perşembe akşamı.”', 'paylasim_kar'],
      [N, '“Son gün perşembe akşamı. Sonra kedi uçar.”', '!paylasim_kar'],
      [N, 'Bir mesaj daha geliyor, bu sefer bilinmeyen bir numaradan. Büfeci: “Can Bey bu gece Şans’la yine karşıya geçti. Bu sefer yanında iki kişi var.”', 'bufe_numara'],
      [N, 'Uçar. Gulf Pets. Anadolu tarafı. Mahzende tartılan, dişlerine bakılan bir kedi.'],
      [N, 'Ali’den bir mesaj: “Bir kedi hırsızı aradı, gözlüklü bir kediyi getirdi. Diş apsesi. Ücret yerine on iki kutu mama bıraktı. Sen mi verdin numaramı?”', 'e1_profesor_ali'],
      [N, 'Ali’den bir mesaj: “Videodaki kedinin dişi apseli. Şu ilacı verin, yarın yer. Bu kedi kimin?” Altına bir ilaç adı yazmış; Necmi’ye iletiyorsun.', 'e1_profesor_video'],
      [N, 'Necmi’den bir fotoğraf geliyor: Profesör kafesinde, mamasına yine dokunmamış. Altında yazı yok.', 'e1_profesor_hayir'],
      [N, 'Arkanda mutfağın ışığı yanıyor. Nihat Bey kâseyi iki eliyle tutmuş, pencerenin önünde duruyor.', 'kase_nihat'],
      [N, 'Arkanda mutfağın ışığı yanıyor. Nihat Bey rafın önünde duruyor, on ikinci kâseye bakıyor; elini uzatıyor, dokunmadan geri çekiyor.', 'kase_raf']],
      gelecek: 'Beş milyonluk kedi: bir avukat bürosu, bir sigorta poliçesi, bir yeğenin imzası ve Begüm Hanım’ın kırk maddeyi yırttığı gece.' }
  }
};
