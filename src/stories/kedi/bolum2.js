import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 2: "Polis Yok"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Cumartesi: Can'ın iPhone'u, kapıda alerjik bir komiser yardımcısı, yazıcının 05.52'deki işi, kayıkhane, Fikriye Teyze,
// Lara'nın pembe kafesi, PR danışmanının eski fotoğraf fikri, gece fidye videosu.
// Mekânlar: yali (gece, safak, gündüz), sokak, iskele/safak, sariyer_sahil, kafe.
// Büyük kararlar: k2_tolga_anlat / k2_tolga_sakla (b1, süreli), k2_foto_eski / k2_foto_durust (b4y).
// Sonraki bölümlerin okuduğu küçük bayraklar: fikriye_soz / fikriye_gec, lara_ortak / lara_sus, g2_kayikhane.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Can’a Sultan’ın fırtınada dolaba saklandığını söyledin. Sabah dolap boştu.', 'k1_can_anlat'],
    ['Can’a Sultan’ın yerini söylemedin. Sabah dolap yine de boştu.', 'k1_can_sakla'],
    ['Haberi Begüm Hanım’a ilk saatte sen verdin.', 'k1_sabah_begum'],
    ['Sahilde bir balıkçı, fırtınada kuzeye giden bir bot görmüş.', 'k1_sabah_sahil'],
    ['Nihat Bey gece hiçbir şey duymadığını söyledi.', 'k1_sabah_nihat'],
    ['Kapının altındaki not: iki milyon, yetmiş iki saat, polis yok.']],
  gorevler: [
    { id: 'k2_polis', ad: 'Polis yok', alt: 'Notun kimden geldiğini bul. Kimin ne bildiğine dikkat et.',
      adimlar: [{ id: 'not', ad: 'Notu incele' }, { id: 'kayikhane', ad: 'Kayıkhanede eksik olanı bul' }, { id: 'teyze', ad: 'Sahildeki teyzeyi yanına al' }], gerek: 2,
      odul: { guven: { fikriye: +1 }, not: 'Fikriye Teyze seni ciddiye alıyor · ipucu: not bu evin içinden çıktı.' } }],
  nodes: {
    g2soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, 'Karanlık kütüphanede yazıcının küçük ekranı yeşil yanıyor.'],
      [N, 'Ekranda son işin saati yazıyor: beş elli iki. Tek sayfa, ikinci çekmeceden.'],
      [N, 'İkinci çekmecede Begüm Hanım’ın armalı kâğıtları duruyor.'],
      [N, 'Bu ekrana bakmadan önce kapıyı çalan bir polise yalan söyleyip söylemeyeceğine karar vermen gerekecek.']],
      next: 'b0' },

    b0: { set: 'yali', mood: 'safak', bolum: 'Bölüm 2 · Polis Yok', on: ['nihat'], lines: [
      [N, 'Sabah sekiz. Sultan’ın hesabının ayarlarına giriyorsun; gece 03.40’ta bir cihaz daha oturum açmış. Adı: “iPhone (Can).”'],
      [N, 'Nihat Bey omzunun üstünden ekrana bakıyor. Bir şey demiyor, yalnızca dudakları bir an sıkılıyor.'],
      ['nihat', 'Can Bey dün gece burada değildi. Begüm Hanım’a öyle söyleyeceğim.'],
      [N, 'Telefonun titriyor. Begüm Hanım sabahtan beri saatte bir arıyor; bu dördüncüsü.', 'k1_sabah_begum'],
      [N, 'Begüm Hanım’ın hâlâ haberi yok. Paris’te defileye hazırlanıyor, sen de bir saattir telefonu elinde tutup arayamıyorsun.', '!k1_sabah_begum'],
      [N, 'Nihat Bey sana bakıyor; gözlerinde bir rica var.']],
      ipucu: 'Bir yeğeni korumak bazen bir kediyi korumaktan kolaydır.',
      choices: [
        { t: '“Peki. Can burada değildi.”', to: 'b0b', set: 'can_ort', guven: { nihat: +1 } },
        { t: '“Yalan söylemem Nihat Bey. Ekranda adı yazıyor.”', to: 'b0b', set: 'can_ortme', guven: { nihat: -1, takip: +1 } }] },

    b0b: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Nihat Bey başını eğip teşekkür ediyor, sonra mutfağa dönüyor. Tezgâhta iki kâse duruyor; biri yerde, boş.', 'can_ort'],
      [N, 'Nihat Bey bir şey söylemeden mutfağa dönüyor. Tezgâhta iki kâse duruyor; biri yerde, boş.', 'can_ortme'],
      [N, 'Yedi yıllık alışkanlık. Bu sabah da kâseyi yere koymuş, ama itecek kimse yok.']],
      next: 'b0c' },

    b0c: { set: 'yali', mood: 'safak', on: ['begum'], lines: [
      [N, 'Telefonu açıyorsun. Begüm Hanım’ın sesi kısılmış; bütün gece uyumamış.', 'k1_sabah_begum'],
      ['begum', 'Bir şey var mı? Bir haber? Dördüncü kez arıyorum, dördüncü kez “yok” diyeceksin, biliyorum.', 'k1_sabah_begum'],
      [N, 'Sonunda Begüm Hanım’ı arıyorsun. Paris’te kuaför koltuğunda, saçının yarısı yapılmış.', '!k1_sabah_begum'],
      ['begum', 'Ne demek kayıp? Dün akşamdan beri mi? Sen bunu bana şimdi mi söylüyorsun?', '!k1_sabah_begum'],
      [N, 'Arkadan bir kuaförün Fransızca bir şey söylediğini duyuyorsun. Begüm Hanım ona bağırıyor, sonra sana dönüyor.'],
      ['begum', 'Polis yok. Gazete yok. Kimse bilmeyecek. Ben bu akşam bir çözüm bulurum.']],
      ipucu: 'Korkan biriyle nasıl konuştuğun, sana ne kadar güveneceğini belirler.',
      choices: [
        { t: '“Bulacağım Begüm Hanım. Bana iki gün verin.”', to: 'b0d', set: 'b2_soz', guven: { begum: +1 } },
        { t: '“Begüm Hanım, belki bir polise danışmak lazım.”', to: 'b0d', set: 'b2_polis_dedi', guven: { begum: -1, tolga: +1 } }] },

    b0d: { set: 'yali', mood: 'safak', on: ['nihat', 'begum'], lines: [
      ['begum', 'İki gün. Sonra ben gelirim ve o zaman herkes neye uğradığını şaşırır.', 'b2_soz'],
      ['begum', 'Polis mi? On yıl önce kolyem için polis çağırdık, kolyeyi gazetede gördüm, kendimi değil. Hayır.', 'b2_polis_dedi'],
      [N, 'Arama kapanır kapanmaz zil çalıyor. Kapıda kurdeleli, kocaman bir kutuyla bir kurye duruyor: “Sultan Mahmut Bey’e. Sevgilerle, bir hayranı.”'],
      [N, 'Kurye imza isteyince Nihat Bey bir stampa çıkarıyor. Kurye bir an düşünüp “Pati izi de olur” diyor.'],
      [N, 'Kutudan mor kadife, altın kenarlı, kedi boyunda bir taht çıkıyor.'],
      ['nihat', 'Bu ay üçüncü taht. Birini tırmaladı, birine kustu. Bunu da bodruma koyarım.'],
      [N, 'Kurye kapıda bir türlü gitmiyor. “Sultan’la bir fotoğraf çekebilir miyim? Kızım bayılır.” Nihat Bey kapıyı yavaşça kapatıyor.'],
      [N, 'Kapı kapanır kapanmaz tokmak çalınıyor; bu sefer üç kez, resmî bir ritimle.']],
      next: 'b1' },

    b1: { set: 'sokak', on: ['tolga', 'nihat'], sure: 12, lines: [
      [N, 'Kapıda ceketli, otuzlarında bir adam duruyor. Elinde bir defter, burnunda bir mendil var.'],
      ['tolga', 'Günaydın. Komiser Yardımcısı Tolga. Komşunuz aradı, gece ikide iskeleden fırtınada bir bot çıkmış. Her şey yolunda mı?'],
      [N, 'Daha cümlesini bitirmeden hapşırıyor, bir kez, iki kez. Üçüncüde gözleri yaşarıyor.'],
      ['tolga', 'Pardon. Kedi alerjim var. Bu evde kedi mi var?'],
      [N, 'Nihat Bey arkanda bekliyor. Notta kalın harflerle yazan iki kelime aklında: polis yok.'],
      ['tolga', 'Yüzünüz başka bir şey söylüyor ama. Bir şey mi oldu?']],
      ipucu: 'Bu kapıdan bir polis girerse bu hikâye başka türlü yürür.',
      choices: [
        { t: 'İçeri al, kapıyı kapat. “Bir kedi kaçırıldı.”', to: 'b1b', set: 'k2_tolga_anlat', guven: { tolga: +2, begum: -1 },
          buyuk: 'Tolga, Sultan’ın kaçırıldığını ilk günden biliyor.' },
        { t: '“Her şey yolunda. Fırtınada botu kontrol ettik, o kadar.”', to: 'b1b', set: 'k2_tolga_sakla', guven: { begum: +1, nihat: +1 },
          buyuk: 'Tolga’ya kapıdan yalan söyledin.' },
        { t: 'Bir şey deme. Nihat Bey’e bak.', to: 'b1b', set: ['k2_tolga_sakla', 'b2_dondun'], guven: { nihat: +1 }, varsayilan: true,
          buyuk: 'Tolga kapıda bekledi, sen susup Nihat Bey’e baktın.' }] },

    b1b: { set: 'yali', on: ['tolga', 'nihat'], lines: [
      [N, 'Tolga notu eldivenle alıp okuyor, mendilini ağzına bastırıyor. Hapşırığı nota değil, kenara gidiyor.', 'k2_tolga_anlat'],
      ['tolga', 'Kuyumcu gördüm, banka gördüm, bir kere de köpek. Kedi ilk. Resmî kayıt açmıyorum, şimdilik.', 'k2_tolga_anlat'],
      [N, 'Tolga iskeleye inip babanın dibinden kırmızı kadife bir parça çekiyor, bir poşete koyuyor. “Hobim” diyor. “Kumaş topluyorum.”', 'k2_tolga_anlat'],
      ['tolga', 'Fırtınada bu iskeleye bot yanaştıran ya çok iyi denizcidir ya çok borçlu. Bence ikincisi.', 'k2_tolga_anlat'],
      [N, 'Nihat Bey öne çıkıp “Fırtınada bot kontrolü efendim, her şey yolunda” diyor. Sen hâlâ susuyorsun.', 'b2_dondun'],
      [N, 'Tolga sana uzun uzun bakıyor. İnanmadığı belli, ama kartını yine de bırakıyor. “Bir şey olursa” diyor ve gidiyor.', 'k2_tolga_sakla'],
      [N, 'İskeleye tek başına iniyorsun. Babanın dibinde kırmızı kadife bir parça buluyorsun; sabah merdivende bulduğun tokanın tasması.', 'k2_tolga_sakla'],
      [N, 'İskelenin ucunda ıslak bir izmarit duruyor. Filtresi altın şeritli; dün gece Can’ın Boğaz’a fırlattığı sigaranın aynısı.', 'k2_tolga_sakla'],
      [N, 'Kütüphanede Nihat Bey fidye notunu masaya koymuş, yanına Begüm Hanım’ın büyütecini bırakmış.']],
      next: 'b2' },

    b2: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Not lazer yazıcıdan çıkmış, harfler büyük. Kâğıt kalın ve krem rengi; bir otel kâğıdı gibi.'],
      ['nihat', 'Bu kâğıdı tanıyor gibiyim. Ama emin değilim, yaşlandım.'],
      [N, 'Pencereden sabah güneşi giriyor. Büyüteç masada, telefonunun kamerası cebinde.']],
      ipucu: 'Bir kâğıt, ışığa tutulunca kime ait olduğunu söyler.',
      choices: [
        { t: 'Notu pencereye, güneşe tut.', to: 'b2b', set: 'not_isik', guven: { takip: +1 }, delil: 'fidye', adim: 'k2_polis.not' },
        { t: 'Büyüteçle harflere bak.', to: 'b2b', set: 'not_buyutec', delil: 'fidye', adim: 'k2_polis.not' }] },

    b2b: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Kâğıdın köşesinde bir arma beliriyor: bir taç, bir kedi ve iki harf, B.H.'],
      ['nihat', 'Begüm Hanım’ın kâğıdı. Bu yalıdan başka hiçbir yerde yoktur.'],
      [N, 'Kütüphanenin köşesindeki yazıcının menüsünü açıyorsun. Son iş cumartesi, saat 05.52; tek sayfa, ikinci çekmeceden.'],
      [N, 'İkinci çekmecenin kilidi açık, anahtar üstünde. Zarf altıda kapının altındaydı; arada sekiz dakika var.'],
      ['nihat', 'Ben altıda kapıyı açtım, gazeteyi almak için. Beşte kalkarım ama altıya kadar mutfaktan çıkmam.'],
      [N, 'Sen bir şey sormadın. Nihat Bey anahtarı çekmeceden alıp cebine koyuyor ve çekmeceyi kilitliyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Size inanıyorum.', y: 1, guven: { nihat: +1 }, cevap: 'Teşekkür ederim.' }, { t: '(sus)', y: 0 }, { t: 'Ben bir şey sormadım.', y: -1, guven: { nihat: -1 }, cevap: 'Sormanızı beklemedim.' }] }],
      next: 'b2c' },

    b2c: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Nihat Bey kütüphanenin kapısında duruyor. Sesi her zamankinden alçak.'],
      ['nihat', 'Notu ışığa tuttuğunuzu Begüm Hanım’a söyleyecek misiniz? Kendi kâğıdına basılmış bir not, onu çok üzer.'],
      [N, 'Yazıcının yeşil ışığı ikinizin arasında yanıp sönüyor.']],
      ipucu: 'Bir kadını üzmemek, ondan bir şey saklamak demek olabilir.',
      choices: [
        { t: '“Şimdilik söylemem. Önce kimin bastığını bulacağım.”', to: 'b2d', set: 'arma_sakla', guven: { nihat: +1 } },
        { t: '“Söyleyeceğim. Kendi evinde ne olduğunu bilmeli.”', to: 'b2d', set: 'arma_soyle', guven: { begum: +1, nihat: -1 } }] },

    b2d: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Yalının iskelesinin yanında eski, ahşap bir kayıkhane var. Kapısı aralık; içeride ters çevrilmiş bir sandal ve duvarda kürekler duruyor.'],
      [N, 'Nihat Bey arkandan seslenmiyor ama pencereden seni izlediğini biliyorsun.', 'arma_sakla'],
      [N, 'Begüm Hanım’a armayı yazıyorsun. Cevap tek kelime geliyor: “Nasıl?” Sonra bir daha hiç yazmıyor.', 'arma_soyle'],
      [N, 'Dün geceden beri burada bir şey değişmiş. Ne olduğunu bulman lazım.']],
      next: 'g2ara' },

    g2ara: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Kayıkhanede rutubet, halat ve benzin kokusu var.']],
      ipucu: 'Bir pencereye ulaşmak için kanat gerekmez, merdiven yeter.',
      oyun: { tur: 'ara', soru: 'Kayıkhanede ve iskelede değişeni bul.', gerek: 2, hak: 3, noktalar: [
        { yer: 'gise', ad: 'Kıyıdaki kayıkhane', t: 'Kayıkhanenin duvarına katlanır bir merdiven ters yaslanmış, ayaklarında taze iskele yosunu var. Boyu tam Sultan’ın penceresine yetiyor.' },
        { yer: 'kova', ad: 'Yüzer iskele', t: 'Dün gece yüzer iskelede duran büyük sarı yağmurluk yok. Kayıkhanenin askısındaki Nihat Bey’in siyah yağmurluğu ise kupkuru.' },
        { yer: 'tabure', ad: 'Zincir', t: 'Zincirin bir halkasına kırmızı kadife bir iplik takılmış. Sultan’ın tasmasından.' },
        { yer: 'fener', ad: 'Yelken direği', bos: true, t: 'Direğe bir martı konmuş, seni izliyor. Martılar her şeyi görür, kimseye söylemez.' },
        { yer: 'paspas', ad: 'Deniz', bos: true, t: 'Deniz durulmuş. Yağmur iskeledeki bütün izleri silmiş, bir tek seninkiler kalmış.' }] },
      choices: [
        { t: 'Kayıkhanede değişeni buldun.', to: 'b3', sonuc: 'tamam', set: 'g2_kayikhane', adim: 'k2_polis.kayikhane' },
        { t: 'Kayıkhaneye yarım baktın.', to: 'b3' }] },

    b3: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Öğlen Sarıyer sahilinde, bir bankın etrafında gerçekten kırk kedi var: tekir, sarı, üç renkli, tek kulaklı, kuyruksuz.'],
      [N, 'Bankta yetmişlerinde bir kadın oturuyor. Yanında içi mama kutusu dolu bir alışveriş arabası, kulağında bir kulaklık var.'],
      ['fikriye', 'Sultan mı? Biliyorum evladım. Sabah o siyah fotoğrafı gördük, kedi annelerinin grubu çalkalanıyor.'],
      ['fikriye', 'Fikriye ben. Kırk yıl öğretmenlik yaptım, şimdi bunlara bakıyorum. Sarıyer’den Beşiktaş’a iki yüz teyzem var, bulurum.'],
      ['fikriye', 'Ama bir şartım var. Bir hafta bu kırk kediye sen bakacaksın. Sabah yedide, akşam altıda, burada.'],
      [N, 'Tek kulaklı bir kedi ayakkabını koklayıp hapşırıyor.']],
      ipucu: 'Bir teyzeye verilen söz, iki yüz teyzeye verilmiş sayılır.',
      choices: [
        { t: '“Anlaştık. Sabah yedide buradayım.”', to: 'b3b', set: 'fikriye_soz', guven: { fikriye: +2 }, adim: 'k2_polis.teyze' },
        { t: '“Teyzeciğim, yetmiş iki saatim var. Bir haber verseniz yeter.”', to: 'b3b', set: 'fikriye_gec', guven: { fikriye: -1 } }] },

    b3b: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Fikriye Teyze telefonu kulağına götürüyor. “Kızlar” diyor, “beyaz Van, bir gözü mavi bir gözü kehribar. Gören yazsın, bakıcı bizden.”', 'fikriye_soz'],
      ['fikriye', 'İlk ders: önce Tarkan yer, sonra Sezen, sonra Barış. Sırayı bozarsan kavga çıkar.', 'fikriye_soz'],
      [N, 'Sırayı ikinci kâsede bozuyorsun. Sezen, Tarkan’ın kâsesine dalıyor, tüyler uçuşuyor. Fikriye Teyze tek bir ıslık çalıyor ve kırk kedi birden duruyor.', 'fikriye_soz'],
      [N, 'Fikriye Teyze omuz silkiyor. “Kediler saate bakmaz evladım, teyzeler de” diyor ve sırtını dönüp bir kutu daha açıyor.', 'fikriye_gec'],
      ['fikriye', 'Kedi doğduğu yeri unutmaz. Sultan’ın da eski bir adı vardı, Nihat bilir. İnsan kaybolunca eski adıyla aranır.'],
      [N, 'Sahilin ilerisindeki pembe tenteli kafenin önünde bir kalabalık toplanmış; biri bağırıyor: “Lady Fıstık canlı yayında!”']],
      next: 'b3c' },

    b3c: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Kafeye yürürken eteğinden biri çekiştiriyor. Sekiz dokuz yaşında bir kız, elinde elle yazılmış bir ilan.'],
      [N, 'İlanda kurşun kalemle çizilmiş tekir bir kedi var. Altında: “PAMUK KAYIP. SOL KULAĞI YIRTIK. ÇOK SEVER.” Bir de bir telefon numarası.'],
      [N, 'Kız seni Sultan’ın videolarından tanıyor. “Siz kedi buluyorsunuz” diyor. “Benimkini de bulur musunuz?”'],
      [N, 'Fikriye Teyze banktan size bakıyor. Arabasındaki mama kutularının üstünde telefonu duruyor; iki yüz teyze bir tık uzakta.'],
      [N, 'Kızın ayakkabısının bağı çözülmüş, ilanın kenarı yağmurdan kabarmış. Sabahtan beri bütün sahili dolaşmış olmalı.']],
      ipucu: 'Sultan’ı arıyorsun ama sahilde kaybolan tek kedi o değil. Bir küçük kediyi bulmak büyüğünü bulmana engel mi?',
      choices: [
        { t: 'İlanın fotoğrafını çek, Fikriye Teyze’ye uzat: “Bunu da gruba atalım.”', to: 'b4', set: 'b3_pamuk_grup' },
        { t: 'Kızla birlikte bankların altına bak, beş dakika ara.', to: 'b4', set: 'b3_pamuk_ara' },
        { t: '“Şu an çok işim var tatlım. Ama bakarım, söz.”', to: 'b4', set: 'b3_pamuk_sonra' }] },

    b4: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Kafede her şey pembe: masalar, sandalyeler, latteler. Köşedeki masada pembe saçlı genç bir kadın, kucağında bembeyaz bir İran kedisiyle oturuyor.'],
      [N, 'Lara. Lady Fıstık’ın sahibi, sekiz yüz bin takipçili, Sultan’ın Instagram’daki ezeli rakibi.'],
      ['lara', 'Sen Sultan’ın bakıcısısın, değil mi? O siyah fotoğraf ne ya? Sultan iyi mi?'],
      [N, 'Masadaki telefonunun kamerası açık. Yayında mı, kayıtta mı, belli değil.'],
      ['lara', 'Bak, Sultan’ı sevmem, herkes biliyor. Ama ben de bir kedi annesiyim. Söyle bana.']],
      ipucu: 'Bir rakibe sır vermek onu ya ortak yapar ya tehlike.',
      choices: [
        { t: 'Telefonunu kapattır. Sonra fısılda: “Kaçırıldı. Yardım et ama sus.”', to: 'b4b', set: 'lara_ortak', guven: { takip: +1 } },
        { t: '“Kapak fotoğrafı denemesi. Sanat. Sultan iyi.”', to: 'b4b', set: 'lara_sus' }] },

    b4b: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Lara telefonunu kapatıp ters çeviriyor ve dinliyor. Sonra Lady Fıstık’ı göğsüne bastırıyor.', 'lara_ortak'],
      ['lara', 'Sana bir şey söyleyeceğim, benden duymadın. Sultan’ın hesabını yöneten ajans geçen hafta değişti. Begüm Hanım’ın haberi yok, Can değiştirdi.', 'lara_ortak'],
      [N, 'Lara gözlerini kısıyor. “Sanat” diyor. “Tabii.” Telefonuna bir şey yazıyor ama paylaşmıyor.', 'lara_sus'],
      ['lara', 'Peki. Ama bir şey söyleyeyim: Can geçen hafta benim ajansımı aradı. Sultan’ın hesabını satmak istiyormuş. Ne demekse.', 'lara_sus'],
      [N, 'Lady Fıstık masanın altına inip ayakkabını uzun uzun kokluyor, sonra tıslıyor. Sultan’ın kokusunu tanıdı.'],
      ['lara', 'Sultan’la on dört kez birlikte çekim yaptık. On dördünde de beni görmezden geldi. En çok izlenen videom o.'],
      [N, 'Garson üstünde şekerden bir kedi olan pembe bir pasta getiriyor. Lara şeker kediyi avucuna alıyor, yemiyor, fotoğrafını da çekmiyor.'],
      ['lara', 'Bulursan önce bana söyle. Ağlamak istiyorum. Kamerasız.']],
      ipucu: 'Lara’nın bir sözü, bir milyon takipçiye ulaşır.',
      choices: [
        { t: '“Söz. İlk sen öğreneceksin.”', to: 'b4c', set: 'lara_soz', guven: { takip: +1 } },
        { t: '“Kamerasız mı? Sen mi?”', to: 'b4c', set: 'lara_takil' }] },

    b4c: { set: 'sokak', on: [], lines: [
      [N, 'Lara serçe parmağını uzatıyor. Kenetliyorsunuz.', 'lara_soz'],
      [N, 'Lara gözlerini deviriyor. “Evet ben” diyor. “Şaşırma.”', 'lara_takil'],
      [N, 'Kafeden yalıya dolmuşla dönüyorsun. Şoförün aynasında beyaz, bir gözü mavi bir kedi biblosu sallanıyor.'],
      [N, 'Tarabya’da bir teyze biniyor, elinde mama poşeti. Seni görünce “Bakıcı!” diye bağırıyor. “Gruptayım, Fikriye ekledi!”', 'fikriye_soz'],
      [N, 'Tarabya’da elinde mama poşetiyle bir teyze biniyor. Telefonunda Fikriye Teyze’nin bankının fotoğrafı var; altına biri “Bakıcı gelmedi, kızlar” yazmış.', 'fikriye_gec'],
      [N, 'İki durak sonra bir teyze daha biniyor, sonra bir tane daha. Sarıyer’e vardığınızda dolmuşta dört teyze ve senin kucağında dört kurabiye var.'],
      [N, 'Şoför aynadan bakıp “Siz o bakıcı mısınız?” diye soruyor. Dört teyze aynı anda “Gizli!” diye bağırıyor; şoför radyonun sesini açıyor.'],
      [N, 'Telefonun titriyor. Paris’ten Begüm Hanım yazıyor, büyük harflerle.']],
      next: 'g2begum' },

    g2begum: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Lara pastasına dalarken Begüm Hanım’ın mesajlarını okuyorsun.']],
      ipucu: 'Begüm Hanım’ın en çok korktuğu şey gazeteler.',
      oyun: { tur: 'sohbet', kim: 'begum', soru: 'Begüm Hanım Paris’ten yazıyor.', akis: [
        ['begum', 'Takipçiler soruyor. Sultan neden paylaşım yapmıyor? Ne diyeceğiz?'],
        ['begum', 'Polis yok. Hatırlatırım.'],
        ['begum', 'Bir polis kapıya gelmiş, Nihat söyledi. Ne dedin ona?', 'k2_tolga_anlat'],
        { secenek: [
          { t: 'Polise güvenebiliriz Begüm Hanım. Sessiz çalışıyor.', y: 0, sonuc: 'iyi', cevap: [['begum', 'Sessiz olsun. Gazete duyarsa ölürüm.']] },
          { t: 'Merak etmeyin, kimse bir şey bilmiyor.', y: 1, sonuc: 'iyi', cevap: [['begum', 'Aferin. Nihat da öyle diyor.']] },
          { t: 'Begüm Hanım, belki polis iyi olur.', y: -1, sonuc: 'kotu', cevap: [['begum', 'Hayır. Kırk yıl önce de “iyi olur” dediler.']] }] },
        ['begum', 'Akşam PR danışmanım bağlanacak. Ne derse onu yap.'] ] },
      choices: [
        { t: 'Begüm Hanım’la yazıştın.', to: 'b4y', sonuc: 'iyi', guven: { begum: +1 } },
        { t: 'Begüm Hanım’ı kızdırdın.', to: 'b4y' }] },

    b4y: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Akşamüstü tablette jöleli saçlı, gözlüklü bir adam beliriyor: Begüm Hanım’ın PR danışmanı. Begüm Hanım ekranın köşesinde, küçük bir kutuda, sessiz.'],
      [N, 'Danışman hızlı konuşuyor: mama sözleşmesi, ceza maddesi, takipçi kaybı, algoritma. Bugün bir fotoğraf şart.'],
      [N, 'Nihat Bey kalın, deri bir albüm getiriyor. İlk sayfada ıslak, sıska, bir gözü kapalı bir yavru, bir balıkçı teknesinin altında.'],
      [N, 'Danışman albümü görünce parmaklarını şıklatıyor.'],
      [N, '“Mükemmel. Eski bir fotoğraf, bugünün tarihiyle. Kimse anlamaz” diyor.'],
      [N, 'Begüm Hanım kutusunun içinden sana bakıyor. Karar senin.']],
      ipucu: 'Bir milyon kişiye söylenen küçük bir yalan, bir gün büyük bir soruya döner.',
      choices: [
        { t: 'Albümden bir bahar fotoğrafı seç, bugün çekilmiş gibi paylaş.', to: 'b4z', set: 'k2_foto_eski', guven: { begum: +1, takip: -1 },
          buyuk: 'Takipçilere Sultan’ın eski bir fotoğrafını bugünkü diye gösterdin.' },
        { t: 'Fotoğraf yok. Tek cümle yaz: “Sultan dinleniyor. Bekleyin.”', to: 'b4z', set: 'k2_foto_durust', guven: { takip: +1 },
          buyuk: 'Takipçilere yalan söylemedin: “Sultan dinleniyor. Bekleyin.”' }] },

    b4z: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Manolya dalının altında oturan Sultan’ı paylaşıyorsun. Yüz bin beğeni geliyor, danışman alkışlıyor.', 'k2_foto_eski'],
      [N, 'Bir saat sonra en üstteki yorum beş bin beğeni almış: “Bu fotoğraf geçen nisandan. Manolya kasımda açmaz.”', 'k2_foto_eski'],
      [N, 'Siyah zemin, beyaz harfler: “Sultan dinleniyor. Bekleyin.” Danışman başını ellerinin arasına alıyor.', 'k2_foto_durust'],
      [N, 'Ama yorumlar beklemediği gibi akıyor: “Bekliyoruz.” “Geçmiş olsun Sultan.” “İlk defa dürüst bir hesap.”', 'k2_foto_durust'],
      ['begum', 'Bekliyoruz.', 'k2_foto_durust'],
      [N, 'Nihat Bey albümü ilk sayfasında açık bırakıyor. Islak yavrunun altına kurşun kalemle tek bir kelime yazılmış: “Balıkçı.”']],
      next: 'b4t' },

    b4t: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Sabahki tahtın kutusu bodrum merdiveninin başında duruyor; Nihat Bey aşağı indirmeyi unutmuş.'],
      [N, 'Kutunun bir yanında kargo etiketi var. Gönderen yazmıyor; yalnızca bir firma çıkartması: altın renkli bir hurma ağacı ve “GP”.'],
      [N, 'Kutunun içinde, köpüklerin arasında bir kartvizit duruyor. Arkasına elle yazılmış: “Sultan’a yeni evinde.”'],
      [N, 'Nihat Bey kartviziti parmaklarının ucuyla tutuyor, sanki ıslakmış gibi. Gözlüğünü takıp yazıya bir daha bakıyor.'],
      ['nihat', 'Hayranlar tuhaf şeyler yazar. Atayım mı onu?']],
      ipucu: 'Bir hediye kutusu bazen bir hediyeden çok, gönderenin aklındakini söyler.',
      choices: [
        { t: 'Kartvizitin ve çıkartmanın fotoğrafını çek.', to: 'b4w', set: 'b2_kutu_foto' },
        { t: '“Atmayın. Kutuyu benim odama koyun.”', to: 'b4w', set: 'b2_kutu_sakla' },
        { t: '“Atın Nihat Bey. Hayranların derdi bitmez.”', to: 'b4w', set: 'b2_kutu_at' }] },

    b4w: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Akşam Sultan’ın odasında Nihat Bey’i boş kedi yatağını fırçalarken buluyorsun. Her akşam olduğu gibi.'],
      [N, 'Fırçanın ucunda beyaz bir tüy kalıyor. Nihat Bey onu bir mendile katlayıp göğüs cebine koyuyor.'],
      ['nihat', 'Madde on dört: Sultan Bey’in önünde başka bir kedinin adı anılmaz. Ben de anmıyorum. Kendi adını bile.'],
      [N, 'Fikriye Teyze’nin “Sultan’ın eski bir adı vardı, Nihat bilir” dediği aklına geliyor.']],
      ipucu: 'Eski bir ad, eski bir yolu açar.',
      choices: [
        { t: '“Balıkçı. Onu öyle çağırırdınız, değil mi?”', to: 'b4v', set: 'balikci_sor', guven: { nihat: +1 } },
        { t: 'Bir şey sorma. Fırçayı al, yatağı birlikte fırçalayın.', to: 'b4v', set: 'firca_yardim', guven: { nihat: +1 } }] },

    b4v: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Nihat Bey fırçayı bırakıyor. Yüzünde ilk defa savunmasız bir şey beliriyor.', 'balikci_sor'],
      ['nihat', 'Rumelifeneri’nde kırmızı bir teknenin altında buldum onu. Kıyıdaki her kedi kaybolunca oraya döner, derler.', 'balikci_sor'],
      [N, 'Bir süre yan yana yatağı fırçalıyorsunuz. Nihat Bey hiç konuşmuyor, ama fırçayı senin elinden almıyor da.', 'firca_yardim'],
      [N, 'Aşağıdan tabletin sesi geliyor. Begüm Hanım bağlanmış, salonda seni bekliyor.']],
      next: 'b5' },

    b5: { set: 'yali', mood: 'gece', on: ['nihat', 'begum'], lines: [
      [N, 'Gece on. Sultan’ın hesabına bilinmeyen bir kullanıcıdan mesaj düşüyor: “sultan_bizde_72.” Ekte on saniyelik bir video var.'],
      [N, 'Videoda Sultan bir taşıma çantasının içinde, kulakları geride. Önündeki porselen kâseden mama yiyor.'],
      ['begum', 'Yiyor mu? Yiyor! Sultan Japon mamasından başka bir şey yemez. Onu nereden buldular?'],
      [N, 'Video bitince bir mesaj daha geliyor: “İki milyon. Kripto. Cüzdan adresi yarın.”'],
      [N, 'Nihat Bey videoyu bir kez daha açıyor, gözlüğünü takıp kâseye bakıyor. Beyaz porselen, kenarında altın bir şerit.'],
      [N, 'Bir şey söyleyecek gibi oluyor, ekrandaki Begüm Hanım’a bakıp vazgeçiyor. “İyi geceler hanımefendi” diyor ve çıkıyor.']],
      ipucu: 'Kâseler sayılır. Eksik olan, nerede olduğunu söyler.',
      choices: [
        { t: 'Nihat Bey’in peşinden mutfağa git.', to: 'b6', set: 'b2_mutfak', guven: { takip: +1 } },
        { t: 'Begüm Hanım’la kal, onu yalnız bırakma.', to: 'b6', set: 'b2_begum', guven: { begum: +1 } }] },

    b6: { set: 'yali', mood: 'gece', son: true, on: ['nihat'], lines: [
      [N, 'Mutfakta kâse dolabını açık buluyorsun. Rafta beyaz porselen, altın şeritli kâseler dizili. On iki yer var; on bir kâse.', 'b2_mutfak'],
      [N, 'Nihat Bey arka kapıdan iskeleye çıkmış, karanlıkta denize bakıyor.', 'b2_mutfak'],
      [N, 'Begüm Hanım ekranda bir süre susuyor. “Biliyor musun” diyor sonunda, “onu yedi yıldır kucağıma almadım. Hep fotoğraf çektik.”', 'b2_begum'],
      [N, 'Ekran karardıktan sonra mutfaktan bir dolap kapağının sesi geliyor.', 'b2_begum'],
      [N, 'Telefonun titriyor. Tolga yazmış: “Antihistaminik aldım. Yarın sivil geliyorum. Videoyu görmem lazım.”', 'k2_tolga_anlat'],
      [N, 'Telefonun titriyor. Bilinmeyen bir numara: “Ben Tolga. Kart bıraktım. Bot hikâyesine inanmadım.”', 'k2_tolga_sakla'],
      [N, 'Lara da yazıyor: “Videodaki çanta pet shop malı, ucuz. Kaçıran zengin değil, borçlu.”', 'lara_ortak'],
      [N, 'Kayıkhanedeki ters merdiveni, ayaklarındaki yosunu ve beş elli ikiyi düşünüyorsun. Bu iş evin içinden yapıldı.', 'g2_kayikhane'],
      [N, 'Beş elli ikiyi, armalı kâğıdı ve Nihat Bey’in sorulmadan verdiği cevabı düşünüyorsun. Bu iş evin içinden yapıldı.', '!g2_kayikhane'],
      [N, 'Telefonda kutunun fotoğrafını büyütüyorsun. “GP” harflerini arayınca bir site açılıyor: Gulf Pets, “evcil hayvan ithalat ve ihracatı”. Sitede tek bir fotoğraf yok, yalnızca bir telefon numarası. “Yeni ev” yazısı artık şaka gibi gelmiyor.', 'b2_kutu_foto'],
      [N, 'Odandaki kutunun içinde kartvizit duruyor: “Sultan’a yeni evinde.” Hangi yeni ev? Kutuyu yatağının altına itiyorsun; yarın birine soracaksın.', 'b2_kutu_sakla'],
      [N, 'Çöp kutusunun kapağı açık. Tahtın kutusu orada değil; biri gece çöpten geri almış.', 'b2_kutu_at'],
      [N, 'Fikriye Teyze’den bir sesli mesaj geliyor: “Pamuk bulundu! Kumyaka’daki teyzemiz görmüş, bodrumda. Kız sana teşekkür ediyor, bakıcı.”', 'b3_pamuk_grup'],
      [N, 'Telefonuna sahildeki kızdan bir fotoğraf geliyor: kucağında yırtık kulaklı tekir. “Bankların altında değilmiş ama siz baktınız diye ben de baktım. Buldum!”', 'b3_pamuk_ara'],
      [N, 'Sahildeki kızın ilanı hâlâ cebinde. “Bakarım, söz” demiştin. Akşam ilanın kenarındaki numaraya kimse yazmadı.', 'b3_pamuk_sonra'],
      [N, 'Merdivenin başından aşağı bakınca Nihat Bey’in mutfağın ışığını söndürdüğünü görüyorsun. Elinde bir şey var, karanlıkta seçemiyorsun.']],
      gelecek: 'Mama teyzeler: iki yüz kadının WhatsApp grubu, bir balıkçının kamerası, Nişantaşı’nda bir mama dükkânı ve gece mutfakta bir kâse.' }
  }
};
