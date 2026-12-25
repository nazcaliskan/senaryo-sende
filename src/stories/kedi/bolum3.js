import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 3: "Mama Teyzeler"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Pazar: Fikriye Teyze'nin iki yüz kişilik grubu, üç ihbar, Rumelikavağı'ndaki hemşire, Beşiktaş'ta "Sultan'ın ikizi",
// Rıfat Usta'nın tekne kamerası, Necmi'nin kartviziti, Nişantaşı'ndaki mama dükkânı, gece mutfakta Nihat Bey ve bir kâse.
// Mekânlar: sariyer_sahil (gece, gündüz), sokak (gündüz, gece), kafe, yali/gece, iskele/gece.
// Büyük kararlar: k3_kamera_tolga / k3_kamera_begum / k3_kamera_sakla (c2), k3_nihat_sor / k3_nihat_izle (c4, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: tavsan_al / tavsan_ihbar, necmi_ara, mama_fis.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Fidye notu yalının yazıcısından, Begüm Hanım’ın armalı kâğıdına basılmış. Saat 05.52.'],
    ['Kapıdaki komiser yardımcısına her şeyi anlattın. Tolga artık işin içinde.', 'k2_tolga_anlat'],
    ['Kapıdaki komiser yardımcısına yalan söyledin. Tolga inanmadı.', 'k2_tolga_sakla'],
    ['Takipçilere eski bir fotoğrafı bugünkü diye gösterdin. Biri manolyayı fark etti.', 'k2_foto_eski'],
    ['Takipçilere tek cümle yazdın: “Sultan dinleniyor. Bekleyin.” Bekliyorlar.', 'k2_foto_durust'],
    ['Gece bir video geldi: Sultan, yalının altın şeritli kâsesinden yiyordu.']],
  gorevler: [
    { id: 'k3_mama', ad: 'Mama teyzeler', alt: 'İki yüz teyzenin ihbarlarını ayıkla. Sultan’ın mamasını kimin aldığını bul.',
      adimlar: [{ id: 'ihbar', ad: 'Gerçek ihbarı bul' }, { id: 'kamera', ad: 'Balıkçının kaydını gör' }, { id: 'mama', ad: 'Mamayı kimin aldığını öğren' }], gerek: 2,
      odul: { guven: { fikriye: +1 }, not: 'Teyzeler seni bağrına bastı · ipucu: mamayı alan, kediyi besleyen biri.' } }],
  nodes: {
    g3soguk: { set: 'sariyer_sahil', mood: 'gece', soguk: true, lines: [
      [N, 'Cuma gecesi, saat üç buçuk. Rumelikavağı’nda emekli bir hemşire uykusuzluktan pencereye çıkmış.'],
      [N, 'Denizden ışıksız bir bot geçiyor, kuzeye doğru. Motorunu kısmışlar.'],
      [N, 'Hemşire perdeyi kapatırken “Kaçakçılar” diye mırıldanıyor. Pek de yanılmıyor.'],
      [N, 'Bu pencerenin hikâyesini dinlemeden önce sabah yedide kırk kedinin başında olacaksın.']],
      next: 'c0' },

    c0: { set: 'sariyer_sahil', bolum: 'Bölüm 3 · Mama Teyzeler', on: ['fikriye'], lines: [
      [N, 'Sabah yedi. Sahildeki bankın başında kırk kâseye kırk kutu mama dağıtıyorsun. Fikriye Teyze çayını içip emir veriyor.', 'fikriye_soz'],
      ['fikriye', 'Barış’ı bekletme, yaşlı o. Sezen’e bak, gözü yine Tarkan’ın kâsesinde.', 'fikriye_soz'],
      [N, 'Sabah yedi. Banka gelmesen de olurdu ama yine de geldin. Fikriye Teyze seni görünce bir şey demiyor, yalnızca alışveriş arabasını sana itiyor.', 'fikriye_gec'],
      ['fikriye', 'Geç kaldın ama geldin. Kediler bunu bilir.', 'fikriye_gec'],
      [N, 'Telefonun titriyor. Fikriye Teyze seni “Kedi Anneleri Sarıyer-Beşiktaş” grubuna eklemiş; iki yüz on dört üye, dört yüz okunmamış mesaj.'],
      ['fikriye', 'Kendini tanıt. Kısa yaz. Bu grupta uzun yazanı kimse okumaz.']],
      ipucu: 'İki yüz teyzeye ne söylediğin, iki yüz yere yayılır.',
      choices: [
        { t: 'Yaz: “Bakıcı benim. Gizli tutun, kimseye söylemeyin.”', to: 'c0b', set: 'grup_gizli', guven: { fikriye: +1 } },
        { t: 'Sultan’ın bir fotoğrafını at: “Bunu gören bana yazsın.”', to: 'c0b', set: 'grup_foto', guven: { takip: +1 } }] },

    c0b: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'İki dakika içinde otuz kalp, on iki dua ve bir “Gizli mi? Herkes biliyor ki” geliyor.', 'grup_gizli'],
      [N, 'Fotoğraf atar atmaz grup patlıyor. Beş dakikada on bir “gördüm” mesajı geliyor; dördü Sultan’ın kendi Instagram fotoğrafı.', 'grup_foto'],
      [N, 'Lara da grupta. Fikriye Teyze ekranı sana uzatıyor: “Lara’yı kim ekledi?” Lara hemen yazmış: “Bakıcı ekletti.”', 'lara_ortak'],
      [N, 'Fikriye Teyze dudaklarını büzüyor ama Lara’yı çıkarmıyor. “Kızın kedisi kaprisli ama burnu iyi” diyor.', 'lara_ortak'],
      ['fikriye', 'Bir şey daha. Bahçeköy’deki barınakta Kar diye bir kedi var. Sultan’a benzer, benzemesi de tesadüf değil bence. Annesi Rumelifeneri’ndendi.'],
      [N, 'Fikriye Teyze kuzeye, Boğaz’ın Karadeniz’e açıldığı yere bakıyor. Yedi yıl önce bir kasım gecesi Nihat Bey’i orada, elinde bir fenerle gördüğünü anlatıyor.'],
      ['fikriye', 'Kıyıda ters çevrilmiş kırmızı bir tekne vardı. Nihat takım elbisesiyle çamura diz çöktü, altından bir yavru çıkardı. Kedi doğduğu yeri unutmaz evladım.'],
      [N, 'Bankın yanında durduğu hâlde Fikriye Teyze sana özelden yazmaya başlıyor. Teyzeler böyle çalışır.']],
      next: 'g3fikriye' },

    g3fikriye: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Fikriye Teyze gözlüğünü burnunun ucuna indirip yazıyor.']],
      ipucu: 'Fikriye Teyze kırk yıl öğretmenlik yaptı. Soruyu ezberden değil, dikkatle cevapla.',
      oyun: { tur: 'sohbet', kim: 'fikriye', soru: 'Fikriye Teyze özelden yazıyor.', akis: [
        ['fikriye', 'Üç ihbar ilginç. Biri doğru, ikisi teyze heyecanı.'],
        ['fikriye', 'Hepsine bak ama. Teyzeler kırılır.'],
        { secenek: [
          { t: 'Hepsine bakarım, söz.', y: 1, sonuc: 'iyi', cevap: [['fikriye', 'Aferin. Kırılan teyze ikinci kez yazmaz.']] },
          { t: 'Vaktim yok, doğrusuna giderim.', y: -1, sonuc: 'kotu', cevap: [['fikriye', 'Doğrusunu bilsen bana sormazdın evladım.']] }] },
        ['fikriye', 'Bir de Rıfat Usta yazdı. Teknesinde kamera var, fırtına gecesi kaydetmiş.'],
        ['ben', 'Öğlen giderim.'] ] },
      choices: [
        { t: 'Fikriye Teyze’nin talimatını aldın.', to: 'g3ihbar', sonuc: 'iyi', guven: { fikriye: +1 } },
        { t: 'Fikriye Teyze’yle yazıştın.', to: 'g3ihbar' }] },

    g3ihbar: { set: 'sariyer_sahil', on: [], lines: [
      [N, 'Telefonunda üç ihbar yan yana duruyor. Fikriye Teyze ikisinin teyze heyecanı olduğunu söyledi.'],
      [N, 'Tarabya’dan bir teyze çöp konteynerinin yanındaki beyaz bir şeyin fotoğrafını atmış. Emirgan’dan biri balkondaki uzun tüylü beyaz bir kedi. Rumelikavağı’ndan biri sesli mesaj bırakmış.']],
      ipucu: 'Sultan’ın bir gözü mavi, bir gözü kehribar. Bir de fırtına gecesi kimin uyanık olduğunu düşün.',
      oyun: { tur: 'kanit', kim: 'fikriye', soru: 'Hangi ihbarın peşine düşüyorsun?', esyalar: [
        { id: 'tarabya', ad: 'Tarabya’daki fotoğraf', t: 'Konteynerin yanında beyaz bir şey.', sonuc: 'yanlis', tepki: 'Yakınlaştırınca beyaz bir market poşeti olduğu anlaşılıyor.' },
        { id: 'emirgan', ad: 'Emirgan’daki balkon', t: 'Uzun tüylü, beyaz bir kedi.', sonuc: 'komik', tepki: 'İki gözü de mavi. Sahibi hemen yazıyor: “O benim Bulut’um, Sultan’ın kuzeni sayılır.”' },
        { id: 'hemsire', ad: 'Rumelikavağı’ndan ses', t: 'Uykusuz bir kadının fısıltısı: “Cuma gecesi pencereden bir şey gördüm.”', sonuc: 'dogru', tepki: 'Ses titrek ama net: “Saat üç buçuktu. Bir bot. Işıksız.”' }] },
      choices: [
        { t: 'Rumelikavağı’na gidiyorsun.', to: 'c1a', sonuc: 'dogru', set: 'g3_ihbar_dogru', guven: { fikriye: +1 }, adim: 'k3_mama.ihbar' },
        { t: 'Bulut’un sahibiyle çay içiyorsun, sonra Rumelikavağı.', to: 'c1a', sonuc: 'komik', set: 'g3_bulut' },
        { t: 'Bir poşetin peşinde yarım saat kaybediyorsun, sonra Rumelikavağı.', to: 'c1a' }] },

    c1a: { set: 'sokak', on: [], lines: [
      [N, 'Emirgan’daki balkonda Bulut’un sahibi seni çaya alıkoyuyor ve Bulut’un bütün albümünü gösteriyor. Bir saat kaybediyorsun.', 'g3_bulut'],
      [N, 'Rumelikavağı’nda sardunyalı bir bahçe kapısını emekli bir hemşire açıyor. Kucağında kendini kedi sanan beyaz bir kaniş var, adı Prenses.'],
      [N, 'Kadın çayı karıştırırken anlatıyor: cuma gecesi saat üç buçuk, fırtına, ışıksız bir bot, kuzeye doğru.'],
      [N, '“Bir de bir ses duydum” diyor. “Rüzgârın içinden bir miyav geldi. İki heceliydi: mi, yav. Prenses de duydu, bütün gece kapıda bekledi.”'],
      [N, 'Prenses sana bakıp mırlamaya çalışıyor. Beceremiyor.']],
      ipucu: 'Bir tanık, ona doğru soruyu soranı hatırlar.',
      choices: [
        { t: '“Botta kaç kişi vardı, görebildiniz mi?”', to: 'c1b', set: 'hemsire_kisi', guven: { takip: +1 } },
        { t: 'Prenses’i sev. “Sen de mi duydun güzelim?”', to: 'c1b', set: 'hemsire_prenses', guven: { fikriye: +1 } }] },

    c1b: { set: 'sokak', on: [], lines: [
      [N, 'Kadın gözlerini kısıyor. “İki” diyor. “Biri kucağında bir şey tutuyordu, öbürü kasketliydi. Fırtınada kasket takan deli olur.”', 'hemsire_kisi'],
      [N, 'Prenses kucağına tırmanıyor. Kadın gülüyor ve ekliyor: “Bot Rumelifeneri’ne doğru gitti, oradan öte deniz yok zaten.”', 'hemsire_prenses'],
      [N, 'Rumelikavağı’ndan çıkarken bir teyze ikinci el sitesinden bir ilanın ekran görüntüsünü atıyor: “SULTAN’IN İKİZİ. Beyaz, uzun tüylü. Beşiktaş. Acil.”'],
      [N, 'İlandaki numarayı arıyorsun. Uykulu bir ses “Gel gör” diyor, “çarşının arkası, bodrum kat.”'],
      [N, 'Atletli, terlikli bir adam kapıyı açıp kucağındaki beyaz şeyi sana uzatıyor. Ankara tavşanı. İki gözü de kırmızı.'],
      [N, 'Adamın arkasında üst üste kafesler var: bir kirpi, iki muhabbet kuşu ve üstünde “Gulf” yazan bir etiket olan boş bir kafes.'],
      [N, '“Bin beş yüz” diyor adam. “Sana özel.” Tavşanın burnu kıpır kıpır oynuyor.']],
      ipucu: 'Bir bodrumdaki etiket, başka bir bodrumu gösterebilir.',
      choices: [
        { t: 'Pazarlık et, tavşanı kurtar. Bin liraya.', to: 'c1c', set: 'tavsan_al', guven: { takip: +1 } },
        { t: 'Kapıyı kapat, Tolga’ya yaz: “Beşiktaş’ta kaçak hayvan bodrumu.”', to: 'c1c', set: 'tavsan_ihbar', guven: { tolga: +1 } }] },

    c1c: { set: 'sokak', on: [], lines: [
      [N, '“Bin” diyorsun. Adam “Bin iki yüz” diyor. Sonunda tavşan karton bir kutuda, senin kucağında dolmuşa biniyor.', 'tavsan_al'],
      [N, 'Bir teyze kutudan başını çıkaran tavşanı görüp “Sultan bu mu?” diye soruyor. “Hayır” diyorsun. “Muz.” Adı o anda konuyor.', 'tavsan_al'],
      [N, 'Tolga’ya konumu ve kafeslerin fotoğrafını atıyorsun. Üç dakikada cevap geliyor: “Dosya açtım. Gulf etiketini bir yerden hatırlıyorum.”', 'tavsan_ihbar'],
      [N, 'Kapının arkasından adamın sesi geliyor: “Sekiz yüz!” Sonra bir sürgü sesi ve sessizlik.', 'tavsan_ihbar'],
      [N, 'Öğlen Sarıyer sahilinde balık ekmeğini yerken bir martı ekmeğin yarısını kapıp kaçıyor. Yan banktaki amca gülüyor.'],
      [N, '“Rıfat’ın teknesine git” diyor amca. “Kamerası her şeyi çeker. Bir keresinde beni simit çalarken çekti, köy hâlâ konuşuyor.”']],
      next: 'c2' },

    c2: { set: 'sariyer_sahil', on: ['tolga?k2_tolga_anlat'], lines: [
      [N, 'Sarıyer iskelesinde mavi, eski bir tekne bağlı. Adı “Fikriye.” Balıkçı Rıfat Usta ağ örüyor ve başını kaldırmadan “Fikriye gönderdi, değil mi?” diyor.'],
      [N, 'Tolga arkandan geliyor; sivil, burnunda mendil. Bir şey demeden ekrana eğiliyor.', 'k2_tolga_anlat'],
      [N, 'Rıfat Usta yapışkan bantlı eski bir dizüstü bilgisayarda cuma gecesinin kaydını açıyor. Saat 03.12, yağmur, bulanık bir görüntü.'],
      [N, 'Yalının iskelesinden küçük, beyaz bir bot ayrılıyor. Birinin kucağında bir taşıma çantası var, öbürü kasketli.'],
      [N, 'Bir şimşek çakınca direksiyondakinin kolunda iri, altın bir saat parlıyor.'],
      [N, 'Tekneye neden Fikriye adını verdiğini sorunca Rıfat Usta kulaklarına kadar kızarıyor. “Kırk yıl önce sorulsaydı başka cevap verirdim” diyor.'],
      [N, 'Rıfat Usta görüntüyü durduruyor. “Bu saati bilirim” diyor. “Yalının yeğeni Can. Her yaz bu iskeleden bot kiralar, parasını hiç vermez.”'],
      [N, 'Kopyayı flaş belleğine alıyorsun. Bu kayıt bundan sonra kimin elinde olacak?']],
      ipucu: 'Bir kaydı polise vermek bir dava açar, bir teyzeye göstermek bir kalbi kırar, saklamak sana zaman kazandırır.',
      choices: [
        { t: 'Kaydı Tolga’ya ver. “Resmî olmasa da elinde dursun.”', to: 'c2b', set: 'k3_kamera_tolga', guven: { tolga: +1 }, delil: 'kamera', adim: 'k3_mama.kamera',
          buyuk: 'Rıfat Usta’nın kaydı artık Tolga’nın elinde.' },
        { t: 'Kaydı Begüm Hanım’a gönder. Yeğenini görsün.', to: 'c2b', set: 'k3_kamera_begum', guven: { begum: +1, nihat: -1 }, delil: 'kamera', adim: 'k3_mama.kamera',
          buyuk: 'Begüm Hanım, Can’ı kayıtta kendi gözleriyle gördü.' },
        { t: 'Kimseye gösterme. Kayıt şimdilik yalnızca sende.', to: 'c2b', set: 'k3_kamera_sakla', guven: { takip: +1 }, delil: 'kamera', adim: 'k3_mama.kamera',
          buyuk: 'Rıfat Usta’nın kaydını kimseye göstermedin.' }] },

    c2b: { set: 'sariyer_sahil', on: ['tolga'], lines: [
      [N, 'Tolga belleği cebine koyuyor. “Bu bir kayıt değil” diyor. “Şimdilik bir hatıra. Ama iyi bir hatıra.”', 'k3_kamera_tolga'],
      [N, 'Kaydı Begüm Hanım’a gönderiyorsun. Mesaj okunuyor, cevap gelmiyor. Beş dakika sonra yalnızca bir nokta geliyor.', 'k3_kamera_begum'],
      [N, 'Belleği cebine koyuyorsun. Rıfat Usta omuz silkip ağına dönüyor. “Sen bilirsin” diyor. “Benim kamera kimseye bir şey söylemez.”', 'k3_kamera_sakla'],
      [N, 'İskelenin öbür ucundan Tolga geliyor; sivil, burnunda mendil, gözleri kızarmış. Fikriye Teyze’nin grubundan biri onu da çağırmış.', '!k2_tolga_anlat'],
      ['tolga', 'Bot hikâyesine inanmadım demiştim. Kasketli adamı tanıyorum: Pire Necmi. Sekiz yılda on dört kedi, hepsi bir gün geri döndü.', '!k2_tolga_anlat'],
      ['tolga', 'Kasketliyi tanıdım. Pire Necmi. Sekiz yılda on dört kedi kaybolmuş, on dördü de bir gün geri dönmüş. Ödül karşılığı.', 'k2_tolga_anlat'],
      [N, 'Tolga bir kez daha hapşırıyor ve iskeledeki bütün martılar aynı anda havalanıyor.']],
      next: 'g3tolga' },

    g3tolga: { set: 'sariyer_sahil', on: ['tolga'], lines: [
      ['tolga', 'Kedi alerjim var, söylemiştim. Kedi kaçırma işine kedi alerjisi olan polisi gönderiyorlar. Bu ülke.'],
      [N, '“Neden sen?” diye soruyorsun.'],
      ['tolga', 'Çünkü ben istedim. On yaşında bir kediyi ağaçtan indirdim, üç gün hastanede yattım. O gün polis olmaya karar verdim.'],
      [N, '“Kedi kurtarmak için mi?”'],
      ['tolga', 'Hayır. İtfaiye gelmedi, ben geldim. Hapşırarak da olsa gelen olmak istedim.'],
      [N, 'Gülüyorsun. Tolga önce gülmüyor, sonra gülüyor, sonra yine hapşırıyor.'],
      ['tolga', 'Begüm Hanım polis istemiyorsa ben polis değilim. Kedi alerjisi olan bir vatandaşım.'],
      [N, 'Tolga telefonunda Necmi’nin dosyasını açıyor. Fotoğraftaki adam bıyıklı, kasketli, hırkası kedi tüyü içinde.'],
      ['tolga', 'Necmi kiralık kedi işletir. Düğüne, klibe, reklama. Kaçırdığı kediyi de bir hafta saklar, sonra “buldum” deyip ödülü alır. Ama bu sefer biri onu kiralamış gibi.']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Gayriresmî vatandaş.', y: 1, ifade: 'gulumse', cevap: 'Gayriresmî hapşırık.' }, { t: '(mendil uzat)', y: 1, cevap: 'Sağ ol. Bunlar da bitti zaten.' }, { t: 'Bu iş sana göre değil.', y: -1, cevap: 'Ben de öyle diyordum, sonra geldim.' }] }],
      next: 'c2r' },

    c2r: { set: 'sariyer_sahil', on: [], lines: [
      [N, 'Tolga gidince Rıfat Usta seni teknenin kıçına çağırıyor. Bir kovanın içinde gazeteye sarılı, gümüş gibi parlayan bir düzine istavrit var.'],
      [N, '“Fikriye’nin kedilerine” diyor. “Benden demeyeceksin. Kırk yıldır her pazar bırakırım, hep kendisi buldu sanır.”'],
      [N, 'Kovayı uzatırken gözünü ağından ayırmıyor. Kulakları yine kızarmış.']],
      ipucu: 'Bir kova balık kırk yıllık bir sırrı taşıyor. Taşıyan sen olacaksın.',
      choices: [
        { t: 'Kovayı al. “Kimden olduğunu söylemem usta.”', to: 'c2c', set: 'c2_rifat_sir' },
        { t: '“Bu sefer kendin götür usta. Ben yanında olurum.”', to: 'c2c', set: 'c2_rifat_kendi' },
        { t: 'Kovayı al ama Fikriye Teyze’ye bir not yaz: “Rıfat’tan.”', to: 'c2c', set: 'c2_rifat_not' }] },

    c2c: { set: 'kafe', on: [], lines: [
      [N, 'İskelenin karşısındaki kahvehanede balıkçılar tavla oynuyor. Duvardaki panoda kiralık oda, satılık tekne ve kayıp kedi ilanları var.'],
      [N, 'Ortada pembe, plastik kaplı bir kartvizit duruyor: “KAYIP KEDİNİZ Mİ VAR? NECMİ BULUR.”'],
      [N, 'Kahveci gülüyor. “Önce kediyi sen bulamazsın” diyor. “Sonra Necmi bulur, sonra da parasını alır.”'],
      [N, 'Tavla oynayan balıkçılardan biri ekliyor: “Ama kediye kötü bakmaz. Kendi yemez, kediye yedirir. Hırsız ama kedi hırsızı, ayrı kategori.”'],
      [N, 'Kahveci tezgâhın altından köşeleri kıvrılmış eski bir fotoğraf çıkarıyor: genç bir Necmi, kucağında beyaz bir kedi, arkasında bir düğün salonu.'],
      [N, 'Kartın arkasında kurşun kalemle yarım bir adres var: “Rumelifeneri, taş ev, mahzen.”']],
      ipucu: 'Bir hırsızı aramak, onu uyarmak da demek.',
      choices: [
        { t: 'Kartın üstündeki numarayı hemen ara.', to: 'c2d', set: 'necmi_ara', guven: { takip: +1 } },
        { t: 'Kartı cebine koy. Necmi’ye habersiz gideceksin.', to: 'c2d', set: 'necmi_habersiz', guven: { tolga: +1 } }] },

    c2d: { set: 'sokak', on: [], lines: [
      [N, 'Telefon üçüncü çalışta açılıyor. Kalın bir ses “Necmi bulur, buyur” diyor. Sultan’ın adını duyunca bir saniye susuyor ve telefonu kapatıyor.', 'necmi_ara'],
      [N, 'Kartı cüzdanına koyup adresin fotoğrafını Tolga’ya atıyorsun. Cevap hemen geliyor: “Salı sabahı. Erkenden.”', 'necmi_habersiz'],
      [N, 'Sarıyer’den Nişantaşı’na otobüs bir saat sürüyor. Arka koltukta telefonun çalıyor: Lara, görüntülü, başında kuaför folyolarıyla.']],
      next: 'c2e' },

    c2e: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Yanındaki çocuk ekrana bakıp “Lady Fıstık!” diye bağırıyor. Annesi çocuğu çekiyor, sonra kendisi bakıyor.'],
      ['lara', 'Selam tatlım. Neyse, dinle. Önemli bir şey var.'],
      ['lara', 'Dün gece Sultan’ın hesabına bir yerden daha giriş yapılmış. Ajanstaki kız söyledi. Konum Kilyos.', 'lara_ortak'],
      ['lara', 'Kapak fotoğrafı ne zaman çıkıyor? Sanat dedin, Sultan iyi dedin. İki gündür hesapta tuhaf şeyler dönüyor. Bana yalan söyleme, ben bu işi biliyorum.', 'lara_sus'],
      [N, 'Emre’nin dükkânına gittiğini söylüyorsun. Sultan’ın mamasının satıldığı tek yer.'],
      ['lara', 'Emre’ye selam söyle. Fıstık onun mamasını beğenmez ama çocuk tatlıdır.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Selam Fıstık!', y: 1, cevap: 'Fıstık selam vermez, kabul eder.' }, { t: '(ekranı çocuğa çevir)', y: 0 }, { t: 'Lara, odaklan.', y: -1, cevap: 'Odaklıyım. Folyoyla odaklıyım.' }] }],
      next: 'c2f' },

    c2f: { set: 'sokak', on: [], lines: [
      [N, 'Nişantaşı’ndaki dükkânın önünde liseli bir kız, telefonunu sana doğru tutuyor. Sultan’ın hesabını açmış.'],
      [N, '“Siz bakıcısınız, değil mi?” diyor. “Manolya fotoğrafı geçen nisandan. Herkes yazıyor. Sultan iyi mi?”', 'k2_foto_eski'],
      [N, '“Siz bakıcısınız, değil mi?” diyor. “Sultan dinleniyor yazmışsınız. Biz bekliyoruz ama okul grubunda herkes öldü sanıyor.”', 'k2_foto_durust'],
      [N, 'Kızın arkasında iki arkadaşı daha var. Üçünün de telefonu açık; biri kayıtta.']],
      ipucu: 'Üç liseli üç bin kişiye yetişir. Onlara ne söylersen akşam Sultan’ın hesabına geri döner.',
      choices: [
        { t: 'Kaydı kapattır. “Sultan yaşıyor. Gerisini söyleyemem.”', to: 'c3', set: 'c2_lise_dogru' },
        { t: 'Kameraya gülümse: “Sultan tatilde. Kapakta görüşürüz!”', to: 'c3', set: 'c2_lise_yalan' },
        { t: 'Hiçbir şey söylemeden dükkâna gir.', to: 'c3', set: 'c2_lise_sus' }] },

    c3: { set: 'sokak', on: [], lines: [
      [N, 'Nişantaşı’ndaki küçük, beyaz dükkânın tabelası Japonca. Raflarda kutu kutu ton balığı, somon, karides var; bir kutu yüz yirmi lira.'],
      [N, 'Tezgâhtaki genç adam Mardinli, adı Emre. Seni görünce gülümsüyor. “Sultan Mahmut’un maması mı? Begüm Hanım ayda kırk kutu alır.”'],
      [N, 'Bu hafta bu mamadan kimin aldığını soruyorsun. Emre biraz düşünüyor.'],
      [N, '“Dün öğleden sonra yaşlı bir bey geldi” diyor. “Takım elbiseli, eldivenli. Altı kutu aldı, nakit ödedi. Bir de bana tuhaf bir şey sordu.”'],
      [N, '“Bu mama soğuk, rutubetli bir yerde bozulur mu, diye.”']],
      ipucu: 'Bir kasa kaydı, birinin unutmak istediği bir sabahı hatırlar.',
      choices: [
        { t: '“Kasada kaydı var mı? Kapının kamerası?”', to: 'c3b', set: 'mama_fis', guven: { takip: +1 }, delil: 'mama', adim: 'k3_mama.mama' },
        { t: '“Teşekkürler.” Sultan için bir kutu al. Dönünce yesin.', to: 'c3b', set: 'mama_gec', guven: { begum: +1 } }] },

    c3b: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Kasada kayıt duruyor: dün, 15.20, altı kutu, nakit. Kapı kamerasında siyah takımlı, beyaz eldivenli bir adam. Yüzünü kameradan çeviriyor.', 'mama_fis'],
      [N, 'Emre ekran görüntüsünü sana gönderiyor. “Begüm Hanım’ın uşağı değil mi bu?” diyor.', 'mama_fis'],
      [N, 'Emre kutuyu poşetlerken “Sultan dönünce ilk bunu yesin” diyor. “İkinci kâseden. Birinciyi hep yere atar, bilirsin.”', 'mama_gec'],
      [N, 'Kapıda vitrindeki menüyü görüyorsun: pazartesi somon tartar, salı ton balığı mus, çarşamba tavuk. Kediler için.'],
      [N, 'Emre gülüyor. “Nişantaşı’nda insanlar kendileri simit yer, kedileri somon” diyor. “Ama o yaşlı bey kendine hiçbir şey almadı.”'],
      [N, 'Yalıya dönüş üç vasıta, bir saat kırk dakika sürüyor. Dolmuşta Sultan’ın hesabında yeni bir hikâye görüyorsun.'],
      [N, 'Siyah bir ekranın üstünde tek satır: “Gün 2. Mama güzel.”'],
      [N, 'Hikâyenin altında liselilerin videosu dönüyor: “Bakıcı söyledi, Sultan yaşıyor!” Dört bin kalp. Kaçıranlar da bunu görmüş olmalı.', 'c2_lise_dogru'],
      [N, 'Hikâyenin altında liselilerin videosu dönüyor: “Sultan tatilde!” En üstteki yorum: “Tatildeki kedi neden siyah ekrandan yazıyor?”', 'c2_lise_yalan'],
      [N, 'Hikâyenin altında liselilerin videosu dönüyor: dükkâna giren sırtın, on saniye. Altına biri “Bakıcı bile konuşmuyor, kötü haber” yazmış.', 'c2_lise_sus'],
      [N, 'Kaçıranlar Sultan’ın hangi mamayı yediğini biliyor. Ya da Sultan’ı besleyen biri onlara getiriyor.'],
      [N, 'Dolmuştan inerken cebinde bir kutu Japon maması var. Sahildeki bankın başında, karanlıkta Fikriye Teyze’nin kedilerinden üçü seni bekliyor.']],
      ipucu: 'Bir kutu mama bir kedinin akşamı olur; bir sözün de.',
      choices: [
        { t: 'Kutuyu aç, üç kediye paylaştır.', to: 'c3x', set: 'mama_kedilere', guven: { fikriye: +1 } },
        { t: 'Kutuyu sakla. Sultan dönünce ilk bunu yesin.', to: 'c3x', set: 'mama_sultana', guven: { begum: +1 } }] },

    c3x: { set: 'sariyer_sahil', mood: 'gece', on: [], lines: [
      [N, 'Kutuyu açar açmaz Tarkan, Sezen ve Barış sıraya giriyor; Fikriye Teyze’nin öğrettiği sırayla. Kimse kavga etmiyor.', 'mama_kedilere'],
      [N, 'Telefonun titriyor. Fikriye Teyze: “Kızlardan biri seni görmüş. Aferin. Sırayı da bozmamışsın.”', 'mama_kedilere'],
      [N, 'Kutuyu çantana koyuyorsun. Üç kedi bir süre arkandan geliyor, sonra vazgeçip bankın altına dönüyor.', 'mama_sultana'],
      [N, 'Bankın altında Rıfat Usta’nın kovası boş duruyor. Fikriye Teyze kedilere istavrit dağıtırken “Denizin hediyesi” diyor. Sen bir şey demiyorsun.', 'c2_rifat_sir'],
      [N, 'Bankın yanında iki kişi oturuyor: Fikriye Teyze ve kasketini dizine koymuş Rıfat Usta. Kediler istavritleri bitirmiş; ikisi de konuşmuyor ama kalkmıyor da.', 'c2_rifat_kendi'],
      [N, 'Fikriye Teyze notu okumuş. Kovayı Rıfat Usta’nın teknesine geri götürüp içine bir kavanoz reçel koymuş. Kırk yıl sonra ilk cevap.', 'c2_rifat_not'],
      [N, 'Yalıya doğru yürürken Boğaz’ın üstünden soğuk bir rüzgâr esiyor. Kuzeyden.']],
      next: 'c3y' },

    c3y: { set: 'yali', mood: 'gece', on: ['nihat', 'begum'], lines: [
      [N, 'Gece on, yalının girişinde ayakkabılarını çıkarıyorsun. Nihat Bey’in rugan ayakkabıları kapının yanında duruyor; burunlarında yeşil bir şey var.'],
      [N, 'İskele yosunu. Nihat Bey bugün iskeleye ne zaman indi?'],
      [N, 'Tablet çalıyor. Begüm Hanım Paris’te bir havalimanında, elinde boş bir taşıma çantası, arkasında Fransızca anonslar.'],
      ['begum', 'Defileyi bıraktım. Yarın öğlen İstanbul’dayım. Kimse bilmesin, havalimanında basın bekler.'],
      ['begum', 'Nihat. Yedi yıl önce onu sen buldun. Şimdi de bul. Lütfen.'],
      ['begum', 'O kayıttaki Can mıydı? Benim Can’ım? Söyle bana, yanlış gördüm de.', 'k3_kamera_begum'],
      [N, 'Nihat Bey merdivenin başında duruyor. “Hanımefendinin odasını hazırlayayım” diyor ve yukarı çıkıyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Buluruz Begüm Hanım.', y: 1, guven: { begum: +1 }, cevap: 'Bul. Ne istersen veririm.' }, { t: '(Nihat Bey’e bak)', y: 0 }, { t: 'Neden Nihat?', y: -1, cevap: 'Çünkü o hep bulur.' }] }],
      next: 'c3z' },

    c3z: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Sultan’ın odasında duvardaki çerçeveli listeye bakıyorsun. Madde on yedi: Sultan Bey cuma akşamları klasik müzik dinler, Mozart.'],
      ['nihat', 'O maddeyi ben ekledim. Begüm Hanım Bach sever ama Sultan Bey Bach dinleyince huzursuzlanırdı. Mozart’ta uyurdu.'],
      [N, 'Nihat Bey küçük pikabı açıp bir plak koyuyor. Boş odada bir piyano çalmaya başlıyor.'],
      ['nihat', 'Bu gece cuma değil. Ama nerede olursa olsun, belki duyar.'],
      [N, 'Plak dönerken Nihat Bey kadife yatağın kenarını düzeltiyor, sonra ışığı söndürmeden çıkıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Duyar.', y: 1, guven: { nihat: +1 }, cevap: 'Duyar. Kulakları iyidir.' }, { t: '(müziği dinle)', y: 0 }, { t: 'Duyamaz ki.', y: -1, cevap: 'Biliyorum efendim.' }] }],
      next: 'c4' },

    c4: { set: 'yali', mood: 'gece', on: ['nihat'], sure: 10, lines: [
      [N, 'Gece on bir. Mutfağın ışığı yanık; kapının aralığından bakıyorsun.'],
      [N, 'Nihat Bey eldivenlerini çıkarmış. Önünde açılmış bir kutu Japon ton balığı ve altın şeritli bir kâse var.'],
      [N, 'Kâseyi doldurup yere koyuyor. Yedi yıllık protokol: önce bir kâse yere. Ama mutfakta kedi yok.'],
      [N, 'Sonra yerdeki kâseyi alıp içindekini plastik bir saklama kabına boşaltıyor. Kabı ceketinin cebine koyuyor.'],
      [N, 'Tezgâhtaki ikinci kâseye uzanırken elleri titriyor.']],
      ipucu: 'Bir soruyu şimdi sorarsan bir cevap alırsın. Beklersen bir yol.',
      choices: [
        { t: 'Mutfağa gir. “Nihat Bey, o mama kimin için?”', to: 'c4b', set: 'k3_nihat_sor', guven: { nihat: -1 },
          buyuk: 'Nihat Bey’e mamanın kimin için olduğunu sordun.' },
        { t: 'Kapıdan çekil. Nereye gideceğini izle.', to: 'c4b', set: 'k3_nihat_izle', guven: { takip: +1 }, varsayilan: true,
          buyuk: 'Nihat Bey’e hiçbir şey sormadın; gece peşinden gittin.' }] },

    c4b: { set: 'iskele', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Nihat Bey irkiliyor, kâse elinden düşüyor ama kırılmıyor. Yerden alırken sana bakmıyor.', 'k3_nihat_sor'],
      ['nihat', 'Sultan Bey için. Döndüğünde aç olmasın diye her gece hazırlıyorum. Bunak bir uşağın saçmalığı, Begüm Hanım’a söylemeyin.', 'k3_nihat_sor'],
      [N, 'Kâseyi rafa, on ikinci yere koyuyor. Dün eksik olan kâse geri gelmiş. Işığı söndürüp çıkıyor.', 'k3_nihat_sor'],
      [N, 'Bir saat sonra iskeleden kürek sesleri geliyor. Pencereden baktığında karanlıkta kuzeye giden bir sandal görüyorsun.', 'k3_nihat_sor'],
      [N, 'Nihat Bey arka kapıdan iskeleye iniyor. Karanlıkta peşinden gidiyorsun.', 'k3_nihat_izle'],
      [N, 'İskelenin ucundaki küçük sandala binip kürekleri suya indiriyor. Sandal sessizce kuzeye, Rumelifeneri’ne doğru süzülüyor.', 'k3_nihat_izle'],
      [N, 'Sabaha karşı dörtte sandal geri dönüyor. Nihat Bey ıslak paçalarıyla iskeleye çıkıyor, cebindeki saklama kabı boş.', 'k3_nihat_izle']],
      next: 'c5' },

    c5: { set: 'yali', mood: 'gece', son: true, on: [], lines: [
      [N, 'Telefonun titriyor. “sultan_bizde_72” yeniden yazmış: “Cüzdan adresi aşağıda. İki milyon. Yarın akşam sekize kadar.”'],
      [N, 'Altında bir fotoğraf var: Sultan paslı, eski bir kafesin içinde. Arkasında nemli taş bir duvar, yanında başka kafesler, başka kediler.'],
      [N, 'Taş bir duvar. Soğuk, rutubetli bir yer. Emre’nin sözü kulağında: “Bu mama soğuk yerde bozulur mu?”'],
      [N, 'Kafesin önünde, fotoğrafın köşesinde, altın şeritli bir kâse var.']],
      gelecek: 'Barınak: ormandaki barınakta bir veteriner, bir çip okuyucu, Sultan’a çok benzeyen bir sokak kedisi ve Paris’ten altı bavulla dönen bir hanımefendi.' }
  }
};
