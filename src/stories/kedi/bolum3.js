import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 3: "Mama Teyzeler"
// Mekânlar: sariyer_sahil/safak (kırk kedi), sokak (Tarabya, Emirgan; sahte ihbarlar), sariyer_sahil (balıkçı), sokak (Nişantaşı, mama dükkânı), yali/gece (mutfak).
// KARAKTERLER: fikriye, lara, nihat, tolga.
// Okunan: fikriye_soz / fikriye_gec, lara_ortak / lara_sus, tolga_anlat, not_isik.
// Bu bölümün bayrakları:
//   kamera_kopya / kamera_izle         balıkçının kamerası (kopya: delil kamera)
//   mama_fis / mama_gec                Nişantaşı'ndaki mama dükkânı (fis: delil mama)
//   nihat_sor / nihat_izle             gece mutfakta Nihat Bey
//   tavsan_al / tavsan_ihbar           Beşiktaş bodrumundaki 'ikiz' tavşan: al (4'te barınakta) / Tolga'ya ihbar ('Gulf' etiketli kafes; 9'da karantinada döner)
// İpuçları (yeni): Rumelikavağı'ndaki emekli hemşire cuma 03.30 ışıksız botu kuzeye giderken gördü, iki heceli miyav; Emre: 'sıcak yerde bozulur mu' (soğuk taş ev/mahzen).

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Fidye notu yalının kendi yazıcısından, Begüm Hanım’ın armalı kâğıdına basılmış.'],
    ['Notu güneşe tuttun: filigranda arma.', 'not_isik'],
    ['Komiser Yardımcısı Tolga’ya her şeyi fısıldadın.', 'tolga_anlat'],
    ['Tolga’ya “bot kontrolü” dedin. Hapşırdı, inanmadı.', 'tolga_sakla'],
    ['Fikriye Teyze seni mama teyzelere çırak aldı. Sabah yedide sahildesin.', 'fikriye_soz'],
    ['Lara “bunu benden duymadın” dedi: Sultan’ın ajansını Can değiştirmiş.']],
  gorevler: [
    { id: 'k3_mama', ad: 'Mama teyzeler', alt: 'Sarıyer’de her kediyi bir teyze tanır. Teyzelerin ağına gir, sahteyle gerçeği ayır.',
      adimlar: [{ id: 'grup', ad: 'Fikriye Teyze’nin talimatını al' }, { id: 'ihbar', ad: 'Gerçek ihbarı bul' }, { id: 'kamera', ad: 'Balıkçının kamerasından kopya al' }], gerek: 2,
      odul: { guven: { fikriye: +1 }, not: 'Fikriye Teyze sana daha çok güveniyor · sezon ipucu: cuma gecesi üç buçukta ışıksız bir bot kuzeye gitti.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g3soguk, ışıksız bot), Fikriye Teyze'nin talimatı (g3fikriye, sohbet), üç
    // ihbardan gerçeği (g3ihbar, kanıt), iskelede Tolga'yla uzun konuşma (g3tolga), Nihat mutfaktayken süreli karar (c4).
    g3soguk: { set: 'sariyer_sahil', mood: 'gece', soguk: true, lines: [
      [N, 'Cuma gecesi, üç buçuk. Rumelikavağı. Bir pencerede bir lamba yanıyor. Emekli bir hemşire uyuyamıyor.'],
      [N, 'Denizde bir bot geçiyor. Işıksız. Kuzeye. Motor sesi kısık, bir kedi gibi.'],
      [N, 'Hemşire perdeyi kapatıyor. “Kaçakçılar” diyor kendi kendine. Kaçakçı değil. Ama yakın.'],
      [N, 'Bu pencereye varmak için önce sabah yedide kırk kediyle bir alışveriş arabasının başında durman gerekecek.']],
      next: 'c0' },

    g3fikriye: { set: 'sariyer_sahil', on: ['fikriye?fikriye_soz'], lines: [
      [N, 'Grup susuyor. Telefonun titriyor. Fikriye Teyze özelden yazıyor. Yanında duruyor ama özelden yazıyor. Teyzeler böyle çalışır.']],
      ipucu: 'Fikriye Teyze gereksiz konuşmayı sevmez. Kısa sor, kısa cevap al.',
      oyun: { tur: 'sohbet', kim: 'fikriye', soru: 'Fikriye Teyze talimat veriyor.', akis: [
        ['fikriye', 'üç ihbar var. kaniş, tavşan, bir de rumelikavağından sesli mesaj'],
        ['fikriye', 'ikisi yalan. biri değil. hangisi bilmiyorum. sen bulacaksın'],
        { secenek: [
          { t: 'Hangisinden başlayayım teyze?', y: 1, cevap: [['fikriye', 'en saçmasından. saçma olan yalan değilse gerçektir']] },
          { t: 'Hepsine aynı anda bakarım.', y: 0, cevap: [['fikriye', 'aynı anda üç yere bakan hiçbir şey görmez']] },
          { t: 'Polise bıraksak?', y: -1, cevap: [['fikriye', 'polis tavşanı arar. kediyi biz ararız']] }] },
        ['fikriye', 'bir de. sultan’ın annesi rumelifeneri’nden. kardeşi de hâlâ orada. kar diyorlar adına'],
        { secenek: [
          { t: 'Sultan’ın kız kardeşi mi var?', y: 1, cevap: [['fikriye', 'olabilir. beyaz. bir gözü mavi. sokakta büyüdü, sultan yalıda. kader']] },
          { t: 'Bunu kimse bilmiyor mu?', y: 0, cevap: [['fikriye', 'teyzeler biliyor. teyzeler her şeyi bilir']] },
          { t: 'Şu an bunun önemi yok.', y: -1, cevap: [['fikriye', 'her kedinin önemi var. sonra anlarsın']] }] }],
        sonucMetni: { iyi: 'Fikriye Teyze bir balık emojisi gönderiyor. Teyzelerin dilinde bu bir madalya.', orta: 'Fikriye Teyze “tamam” yazdı. Tamamın sonunda nokta yok. İyiye işaret.', kotu: 'Fikriye Teyze yazmayı bıraktı. Kedilere mama dağıtıyor. Sana bakmadan.' } },
      choices: [
        { t: 'Fikriye Teyze’nin talimatını aldın.', to: 'c1', sonuc: 'iyi', adim: 'k3_mama.grup' },
        { t: 'Fikriye Teyze’yle yazıştın.', to: 'c1' }] },

    g3ihbar: { set: 'sariyer_sahil', lines: [
      [N, 'Balık-ekmeğin son lokması. Telefonunda üç ihbar, yan yana. Fikriye Teyze “ikisi yalan” dedi. Hangisini Tolga’ya götüreceksin?']],
      ipucu: 'Kaniş bir kaniştir. Tavşan bir tavşandır. Uykusuz bir hemşire ise kedi değil, bot görür.',
      oyun: { tur: 'kanit', kim: 'tolga', soru: 'Hangi ihbar gerçek?', esyalar: [
        { id: 'hemsire', ad: 'Rumelikavağı sesli mesajı', t: 'Emekli bir hemşire: “Cuma gecesi üç buçukta ışıksız bir bot kuzeye gitti. Kaçakçılar.”', sonuc: 'dogru', tepki: 'Kedi yok, ama bot var. Cuma gecesi, üç buçuk. Fırtınanın dindiği saat. Kuzey: Karadeniz’e çıkış.' },
        { id: 'kanis', ad: 'Rumelikavağı’ndaki kaniş', t: '“Beyaz, tüylü, kızgın.” Kaniş. Sahibi seni bırakmıyordu.', sonuc: 'yanlis', tepki: 'Kaniş Sultan değil. Kaniş kaniş. Sahibi de hâlâ arıyor seni.' },
        { id: 'tavsan', ad: 'Beşiktaş’taki tavşan', t: 'İkinci el uygulamasında: “Beyaz Van, acil satılık.” Fotoğrafta bir tavşan.', sonuc: 'komik', tepki: 'Tavşan beyaz. Gözleri kırmızı. Van değil. Kedi değil. Satıcı ısrarcı.' }],
        sonucMetni: { dogru: 'Uykusuz bir hemşire, ışıksız bir bot. Sultan’ı denizden götürmüşler. Kuzeye.', yanlis: 'Kaniş değil. Kaniş hiç olmadı.', komik: 'Tavşan değil. Ama tavşan da bir yuva arıyor.' } },
      choices: [
        { t: 'Gerçek ihbarı buldun.', to: 'c2', sonuc: 'dogru', adim: 'k3_mama.ihbar', guven: { tolga: +1 } },
        { t: 'İhbarların arasında kayboldun.', to: 'c2' }] },

    g3tolga: { set: 'sariyer_sahil', on: ['tolga'], tepki: [
      { satir: 3, secenekler: [{ t: 'Geçmiş olsun.', y: 1, ifade: 'gulumse', cevap: 'Sağ ol. Geçmeyecek.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Yanlış meslek.', y: -1, cevap: 'Meslek doğru. Kedi yanlış.' }] },
      { satir: 9, secenekler: [{ t: 'Ben buluruz derim.', y: 1, ifade: 'gulumse', cevap: 'Buluruz. Ama hapşırarak.' }, { t: '(sus)', y: 0 }, { t: 'Sen kediyi sevmiyorsun.', y: -1, cevap: 'Sevmiyorum. Ama kaçırılmasını hiç sevmiyorum.' }] }], lines: [
      [N, 'Tolga telefonunu cebine koyuyor, sonra mendilini çıkarıyor. Hapşırıyor. İskeledeki bütün martılar havalanıyor.'],
      ['tolga', 'Kedi alerjim var. Söylemiştim değil mi? Kedi kaçırma davasına kedi alerjisi olan polis veriyorlar. Bu ülke.'],
      [N, '“Neden sen?” diyorsun.'],
      ['tolga', 'Çünkü ben gönüllü oldum. Bir kere. On yaşında. Bir kedi kurtardım ağaçtan. Üç gün hastanede yattım. O gün karar verdim.'],
      [N, '“Kedi kurtarmaya mı?” diyorsun.'],
      ['tolga', 'Polis olmaya. Kediyi itfaiye kurtarabilirdi. Ama itfaiye gelmedi. Ben geldim. Hapşırarak.'],
      [N, 'Rıfat Usta’nın teknesi iskeleye sürtünüyor. Tolga ekrana bakıyor, telefonunda kayıttan bir kare: gece, bot, iki gölge.'],
      ['tolga', 'İki kişi. Biri bot kullanıyor, öbürü bir kutu tutuyor. Kutu kıpırdıyor. Yarın bu kareyi büyüteceğim.'],
      [N, '“Begüm Hanım polis istemiyor” diyorsun. Tolga mendilini katlıyor.'],
      ['tolga', 'Ben polis olarak gelmedim. Kedi alerjisi olan bir vatandaş olarak geldim. Gayriresmî hapşırık.'],
      [N, 'Gülüyorsun. Tolga gülmüyor, sonra gülüyor, sonra yine hapşırıyor. Bir martı tam o sırada yanlarınıza konuyor, bekliyor.'],
      ['tolga', 'Martıya bir şey verme. Martıya bir şey veren bir daha kurtulamaz. Kediler gibi.']],
      next: 'c2c' },

    c0: { set: 'sariyer_sahil', bolum: 'Bölüm 3 · Mama Teyzeler', on: ['fikriye'], lines: [
      [N, 'Sabah yedi. Sahil. Kırk kedi. Bir alışveriş arabası. Sen.', 'fikriye_soz'],
      [N, 'Kırk kutu mama. Kırk kâse. Kedilerin bir sırası var. Tek kulaklı önce. Kuyruksuz en son. Fikriye Teyze bankta, çayını içiyor, emir veriyor. “Kuyruksuza ikinci kâse. Hamile.”', 'fikriye_soz'],
      [N, 'Sabah yedi. Sahil. Bank boş. Fikriye Teyze yok. Kırk kedi var. Aç. Sana bakıyorlar. Seksen göz. Bir alışveriş arabası bırakılmış. İçinde kırk kutu mama ve bir not: “Yetmiş iki saatin var ama bunların bir sabahı var.” Besliyorsun.', 'fikriye_gec'],
      [N, 'Telefonun titriyor. Fikriye Teyze seni bir gruba eklemiş. “Kedi Anneleri Sarıyer-Beşiktaş 🐾.” Üyeler: iki yüz on dört. Mesaj: dört yüz on iki. Gece boyunca.']],
      next: 'c0b' },

    c0b: { tel: { ad: 'Kedi Anneleri Sarıyer-Beşiktaş 🐾', tur: 'grup' }, set: 'sariyer_sahil', on: ['fikriye', 'lara'], lines: [
      ['fikriye', 'Kızlar, bakıcı gruba eklendi. Beyaz Van. Bir göz mavi bir göz kehribar. Görenler foto atsın.'],
      [N, 'Fotoğraf. Tarabya. Beyaz bir şey bir çöp konteynerinin yanında. Yakınlaştırıyorsun. Bir poşet. Beyaz, market poşeti.'],
      [N, 'Fotoğraf. Emirgan. Beyaz bir kedi, bir balkonda. Uzun tüylü. Bir gözü mavi. Öbürü de mavi. İran kedisi. Sahibi yorum yazıyor: “Bu benim Bulut! Sultan değil! Bulut daha güzel!”'],
      [N, 'Fotoğraf. Rumelikavağı. Beyaz, uzun tüylü, bir yürüyüşte. Bir kaniş. Köpek.'],
      ['lara', 'Kızlar, Lady Fıstık’ın burnu dün bakıcının ayakkabısında bir koku aldı. Benzin kokusu. Bot benzini. Lady Fıstık hiç yanılmaz.', 'lara_ortak'],
      [N, 'Grup susuyor bir an. Sonra Fikriye Teyze: “Lara grupta mı? Kim ekledi?” Lara: “Bakıcı ekletti.” Fikriye Teyze: “Lara, senin kediyi ben yavruyken besledim. Sen bilmezsin.” Lara: “Biliyorum teyze. Teşekkürler. 💕”', 'lara_ortak'],
      ['fikriye', 'Bir de Rıfat Usta yazdı. Balıkçı. Sarıyer iskelesi. Teknesinde kamera var, çalınmasın diye. Fırtına gecesi kaydetmiş. Gidin.']],
      next: 'c0c' },

    c0c: { set: 'sariyer_sahil', on: ['fikriye?fikriye_soz'], lines: [
      [N, 'Fikriye Teyze çayını bitiriyor. Bardağı bankın kenarına koyuyor. Denize bakıyor. Kuzeye. Rumelifeneri’ne doğru.', 'fikriye_soz'],
      ['fikriye', 'Yedi yıl önce. Kasım. Fırtına. Ben Rumelifeneri’nde kedilere mama bırakıyordum. Nihat geldi. Yalnız. Elinde bir fener. Bir şey arıyordu.', 'fikriye_soz'],
      ['fikriye', 'Kıyıda kırmızı bir tekne vardı. Ters çevrilmiş. Adı yok. Altında bir ses. İnce. Nihat diz çöktü. Takım elbiseyle. Çamura. Elini soktu. Çıkardı. Bir yavru. Islak, bir gözü kapalı.', 'fikriye_soz'],
      ['fikriye', 'Kedi doğduğu yeri unutmaz. Yolunu kaybederse oraya döner. Bunu Nihat da bilir. Begüm bilmez.', 'fikriye_soz'],
      [N, 'Telefonuna bir sesli mesaj. Gruptan bir teyze. Rumelifeneri’nden. Rüzgârlı. “Bakıcı, Fikriye küs ama ben söyleyeyim. Sultan yedi yıl önce burada bulundu. Kırmızı teknenin altında. Kedi doğduğu yere döner. Aklında olsun.”', 'fikriye_gec'],
      [N, 'Kırmızı bir tekne. Rumelifeneri. Bir kıyı. Aklına not ediyorsun. Bir gün lazım olabilir.']],
      next: 'c0d' },

    c0d: { set: 'sariyer_sahil', on: ['fikriye?fikriye_soz'], lines: [
      [N, 'Grup yeniden canlanıyor. Bir teyze grubun kurallarını atıyor. Sabitlenmiş mesaj. Fikriye Teyze yazmış, büyük harflerle.'],
      [N, '“KURAL 1: KEDİ FOTOĞRAFI DIŞINDA FOTOĞRAF YOK. KURAL 2: GÜNAYDIN ÇİÇEĞİ YOK. KURAL 3: SİYASET YOK. KURAL 4: MAMAYI PAYLAŞ, DEDİKODUYU PAYLAŞMA.” Altında bir satır daha: “Kural 4 hafta sonları geçerli değil.”'],
      [N, 'Bugün hafta sonu. Grup dakikada kırk mesaj. Biri komşusunun kedisini kıskanıyor. Biri damadının kediyi sevmediğini anlatıyor. Biri bir gül fotoğrafı atıyor. “Kural 2!” diye on teyze aynı anda yazıyor.'],
      [N, 'Fikriye Teyze telefonunu ters çeviriyor. “Kırk yıl öğretmenlik yaptım” diyor. “Bu grup ilk sınıfımdan zor.” Sonra telefonu yeniden çeviriyor. Gül fotoğrafını atan teyzeyi gruptan çıkarıyor. Sonra geri ekliyor. “Kardeşimdir” diyor. “Mecbur.”', 'fikriye_soz'],
      [N, 'Grupta bir sesli mesaj. Fikriye Teyze’nin sesi. Kısık ama net. “Bakıcıyı ekledim. Herkes ona yardım edecek. Etmeyeni çıkarırım. Kardeşimi bile.” Altına yirmi tane dua eden el.', 'fikriye_gec']],
      next: 'g3fikriye' },

    c1: { set: 'sokak', on: [], lines: [
      [N, 'Sabah dokuz. Sahte ihbarların turu. Fikriye Teyze “hepsine bak” dedi. “Teyzeler kırılır.”'],
      [N, 'Tarabya. Konteyner. Poşet. Bir teyze balkondan bakıyor, gruptaki teyze. “Yakından bak” diyor. Yakından bakıyorsun. Poşet. Teyze “belki kedi poşetin içindedir” diyor. Poşeti açıyorsun. Bir ekmek.'],
      [N, 'Emirgan. Balkon. Bulut. Bulut’un sahibi seni içeri çağırıyor. Bir çay. Bulut’un albümü. Bulut bebekken. Bulut ilk doğum gününde. Kırk dakika.'],
      [N, 'Rumelikavağı. Kaniş. Kanişin sahibi “kedi değil ama Sultan’ı sever” diyor. “Bir kere Instagram’da beğendi. Kanişim. Benim hesabımdan.”'],
      [N, 'Öğlen. Bir dolmuş. Sarıyer’e. Dolmuşta bir teyze telefonuna bakıyor. Gruptaki. Seni tanıyor. “Bakıcı! Bulut’u gördün mü? Benim fotoğrafımdı o!” Dolmuş şoförü dönüp bakıyor. “Kedi mi arıyorsunuz? Benim de kedim kayıp. Üç yıl oldu.”']],
      next: 'c1a' },

    c1a: { set: 'sokak', on: [], lines: [
      [N, 'Rumelikavağı. Kanişin sahibi seni bırakmıyor. Bir bahçe kapısı, bir sardunya, bir çay. Kadın emekli bir hemşire. Gece nöbetlerinden kalma bir uykusuzluk. “Otuz yıl uyumadım” diyor. “Şimdi de uyuyamıyorum.”'],
      [N, 'Kaniş kucağında. Adı Prenses. Prenses bir köpek ama kendini kedi sanıyor. Kadın öyle diyor. Prenses tırmalıyor, mırlamaya çalışıyor, olmuyor. Hırıltı gibi bir ses çıkıyor.'],
      [N, '“Cuma gecesi” diyor kadın. “Fırtına. Saat üç buçuk gibi. Pencereden baktım. Bir bot geçti. Işıksız. Kuzeye gidiyordu. Bu havada kim ışıksız gider?”'],
      [N, 'Kadın çayını karıştırıyor. “Bir de bir ses duydum” diyor. “Rüzgârın içinde. Bir miyav. İki heceliydi. Mi, yav. Prenses de duydu. Prenses kalktı, pencereye gitti. Prenses hayatında ilk defa havladı.”'],
      [N, 'Prenses sana bakıyor. Kuyruğunu sallamıyor. Mırlamaya çalışıyor yine. Kadın onu seviyor. “Kendini kedi sanıyor” diyor yine. “Belki de kedilerin kendini ne sandığını biz bilmiyoruz.”']],
      next: 'c1b' },

    c1b: { set: 'sokak', on: [], lines: [
      [N, 'Telefonuna bir bildirim. İkinci el uygulaması. Biri bir ilan paylaşmış, gruptaki teyze ekran görüntüsünü atmış: “SULTAN’IN İKİZİ. BEYAZ, UZUN TÜYLÜ. 2.000 TL. PAZARLIK YOK.”'],
      [N, 'İlandaki adresi arıyorsun. Bir adam açıyor. Sesi uykulu. “İkiz duruyor” diyor. “Gel gör. Beşiktaş. Çarşının arkası.”'],
      [N, 'Beşiktaş. Çarşının arkası. Bir apartman. Bodrum katı. Adam kapıyı açıyor. Atletli, terlikli. Kucağında beyaz, uzun tüylü bir şey. Kulakları uzun. Çok uzun.'],
      [N, 'Bir tavşan. Beyaz, Ankara tavşanı. Bir gözü kırmızı, öbürü de kırmızı. Burnu kıpırdıyor. Adam tavşanı sana uzatıyor. “Sultan’ın ikizi” diyor. “Fotoğrafta kedi gibi duruyor.”'],
      [N, 'Gruba yazıyorsun: “Tavşan.” Grup susuyor. Sonra Fikriye Teyze: “Beşiktaş’ta her şey Sultan’ın ikizi. Geçen sene bir kaz da ikiziydi.”'],
      [N, 'Adamın arkasında, bodrumun içinde, kafesler. Üst üste. Bir kirpi. İki muhabbet kuşu. Bir de üstünde bir etiket olan boş bir kafes. Etiket İngilizce: “Gulf.” Adam kapıyı biraz daha kapatıyor.'],
      [N, 'Tavşan sana bakıyor. Sen tavşana. Adam bekliyor. “Bin beş yüz” diyor. “Sana özel.” Tavşanın burnu kıpır kıpır. Bir bodrumun nemli havasında, bir kafeste, bir ikiz olmadan.']],
      ipucu: 'Bir tavşanı kurtarmak bir hayvanı kurtarır; bir bodrumu ihbar etmek belki daha fazlasını. İkisi aynı anda olmuyor.',
      choices: [
        { t: 'Pazarlık et. Tavşanı al. Bin liraya.', to: 'c1c', set: 'tavsan_al', guven: { takip: +1 } },
        { t: 'Kapıyı kapat. Tolga’ya yaz: “Beşiktaş’ta kaçak hayvan bodrumu.”', to: 'c1c', set: 'tavsan_ihbar', guven: { tolga: +1 } }] },

    c1c: { set: 'sokak', on: [], lines: [
      [N, '“Bin” diyorsun. Adam “Bin iki yüz” diyor. “Bin” diyorsun. Adam iç çekiyor. Tavşan kucağında. Bir karton kutuda. Kutunun üstünde “Muz” yazıyor. Beşiktaş çarşısında herkes kutuya bakıyor.', 'tavsan_al'],
      [N, 'Dolmuşta tavşan kutudan başını çıkarıyor. Bir teyze görüyor. “Sultan bu mu?” diyor. “Hayır” diyorsun. “Sultan’ın ikizi.” Teyze ikna oluyor. Gruba yazıyor. Grup bir dakikalığına karışıyor.', 'tavsan_al'],
      [N, 'Tolga’ya mesaj. Konum. Bir fotoğraf, kapının aralığından: kafesler, “Gulf” etiketi. Cevap üç dakikada geliyor: “Dosyayı açtım. Kaçak hayvan. Bir şube arkadaşım bakacak. Sen o bodruma bir daha girme. Hapşu.”', 'tavsan_ihbar'],
      [N, 'Kapının arkasından adamın sesi geliyor: “Sekiz yüz!” Sonra sessizlik. Sonra bir sürgü sesi. Tavşan bir kafeste kalıyor. Bir günlüğüne. Belki iki.', 'tavsan_ihbar'],
      [N, 'Beşiktaş iskelesi. Martılar, simitçiler, vapur düdükleri. Telefonda grup yine hareketli. Biri Sarıyer’den yazıyor: “Bakıcı gelsin, iskelede balıkçı amca bir şey anlatıyor.”']],
      next: 'c1x' },

    c1x: { set: 'sariyer_sahil', on: [], lines: [
      [N, 'Öğlen. Sarıyer sahili. Bir balık-ekmek. Bir bank. Bir mola. Sabahtan beri üç sahte ihbar.'],
      [N, 'Bir martı bankın arkasında. Bekliyor. Balığın yarısını yerken martı iniyor. Ekmeğin öbür yarısını kapıyor. Uçuyor.'],
      [N, 'Yanındaki banktaki amca gülüyor. “Sarıyer martısı” diyor. “Sultan’dan bile şımarık.” Amca da Sultan’ı biliyor.'],
      [N, 'Amca bir şey daha söylüyor. Cuma gecesi fırtınada iskelede biri vardı. Rıfat Usta’nın teknesinin orada. Bir ışık. Bir kamera ışığı. Kırmızı. “Rıfat’ın kamerası” diyor. “Teknesini kimse çalmasın diye takmış. Bütün gece kaydeder.”'],
      [N, 'Amca simidinin yarısını martıya atıyor. Martı yakalıyor havada. “Rıfat’ın kamerası her şeyi çeker” diyor. “Bir keresinde benim karımın kayınvalidesiyle kavgasını çekti. Bütün iskele izledi. Rıfat’a git. Çay iç. Sonra sor. Önce sorarsan söylemez.”']],
      next: 'g3ihbar' },

    c2: { set: 'sariyer_sahil', on: ['tolga'], lines: [
      [N, 'Sarıyer iskelesi. Bir tekne. Mavi, eski, adı “Fikriye.” Balıkçı Rıfat Usta ağ örüyor. Sana bakmıyor. “Fikriye gönderdi değil mi?” diyor. “Teknemin adı onun. Gençken... neyse.”'],
      [N, 'Teknede küçük bir kamera. Direğe bağlı. Rıfat Usta bir laptop çıkarıyor. Eski, yapışkan bantlı. Kayıt. Cuma gecesi.'],
      [N, 'Kayıtta Tolga da beliriyor. Arkanda. Sivil. Burnunda mendil. Bir şey demeden ekrana bakıyor.', 'tolga_anlat'],
      [N, 'Gece. Yağmur. Görüntü bulanık. 03.12. Yalının iskelesinden bir bot ayrılıyor. Küçük, beyaz. İçinde iki kişi. Biri kucağında bir taşıma çantası tutuyor. Öbürü direksiyonda.'],
      [N, 'Bir şimşek. Bir saniyelik ışık. Direksiyondakinin kolunda bir şey parlıyor. Bir saat. Büyük, altın. Taşıma çantasını tutanın başında bir şapka. Eski, kasket gibi.'],
      [N, 'Rıfat Usta durduruyor. “Bu saat” diyor. “Bunu bilirim. Yalının yeğeni. Can. Her yaz bu iskeleden bot kiralar, parasını vermez. Öbürü... kasketi bilirim. Pire Necmi. Kedi hırsızı. Sarıyer’de her balıkçı bilir.”']],
      ipucu: 'Bir fırtına, bir şimşek, bir saat ve bir kasket. Bu görüntü ya bir delil olur ya bir hatıra.',
      choices: [
        { t: '“Rıfat Usta, bir kopyası lazım. Flaş belleğim var.”', to: 'c2b', set: 'kamera_kopya', adim: 'k3_mama.kamera', delil: 'kamera', guven: { fikriye: +1 } },
        { t: 'Görüntüyü telefonla ekrandan çek. Hızlıca. Teşekkür et.', to: 'c2b', set: 'kamera_izle' }] },

    c2b: { set: 'sariyer_sahil', on: ['tolga'], lines: [
      [N, 'Rıfat Usta flaş belleği alıyor. Laptopuna takıyor. Kopyalıyor. Bir dakika. “Al” diyor. “Fikriye’ye selam söyle. Bir de, tekneme hâlâ onun adı yazıyor de.”', 'kamera_kopya'],
      [N, 'Telefonla ekranı çekiyorsun. Görüntü bulanıklaşıyor. Saat bir leke. Kasket bir gölge. Rıfat Usta laptopunu kapatıyor. “Bu kayıt cumartesi silinir” diyor. “Otomatik. Yer yok.”', 'kamera_izle'],
      [N, 'Tolga görüntüye bir daha bakıyor. “Pire Necmi” diyor. “Dosyası var. Sekiz yılda on dört kedi. Hepsi saf kan. Hepsi bir gün geri döndü. Fidyeyle ya da fidyesiz. Necmi kedileri satmaz. Kiralar.”', 'tolga_anlat'],
      [N, 'İskelenin ucunda bir martı. Rıfat Usta ağını bir kenara bırakıyor. Fikriye adlı teknenin direğindeki kamerayı siliyor bir bezle. Yağmur lekesi kalmış.']],
      next: 'g3tolga' },

    c2c: { set: 'kafe', on: [], lines: [
      [N, 'İskelenin karşısında bir kahvehane. Balıkçılar, tavla, bir televizyon. Duvarda bir pano. İlanlar. Kiralık oda, satılık tekne, kayıp köpek.'],
      [N, 'Panonun ortasında bir kartvizit. Pembe, plastik kaplı. Üstünde bir kedi silueti ve büyük harfler: “KAYIP KEDİNİZ Mİ VAR? NECMİ BULUR. YÜZDE YÜZ BAŞARI. 7/24.”'],
      [N, 'Kahveci kartvizite baktığını görüyor. Gülüyor. “Necmi” diyor. “Önce kediyi bulamazsın. Sonra Necmi bulur. Sonra parasını alır. Bir mucize. Her seferinde.”'],
      [N, 'Kahvehanedeki balıkçılardan biri tavlayı bırakıyor. “Necmi’nin bir minibüsü var” diyor. “İçinde kafesler. Kedileri sahnelere kiralar. Dizilere, reklamlara, düğünlere. Bir kedi bir gün, bin lira.”'],
      [N, 'Bir başka balıkçı ekliyor: “Necmi kediye kötü bakmaz ama. Kendi yemez, kediye yedirir. Hırsız ama kedi hırsızı. Ayrı bir kategori.”'],
      [N, 'Kartviziti panodan alıyorsun. Arkasında bir telefon numarası. Bir de kurşun kalemle yazılmış bir adres yarısı. “Bahçeköy, barınak yolu...” Gerisi silinmiş.'],
      [N, 'Kahveci tezgâhın altından bir şey çıkarıyor. Bir fotoğraf. Eski, köşeleri kıvrık. Genç bir Necmi, kucağında beyaz bir kedi, bir düğün salonunda. Arkada bir gelin, hapşırıyor. “Necmi’nin ilk işi” diyor kahveci. “Gelin kediye alerjikti. Necmi o gün öğrendi. Kiralamadan önce sor.”']],
      next: 'c2d' },

    c2d: { set: 'sokak', on: [], lines: [
      [N, 'Sarıyer’den Nişantaşı’na otobüs. Arka koltuk. Telefon çalıyor. Lara. Görüntülü. Lara bir kuaförde, başında folyolar. Lady Fıstık kucağında, onun da başında bir fiyonk.'],
      [N, '“Bir şey öğrendim” diyor Lara. “Sultan’ın hesabının şifresi kimde? Begüm Hanım’da değil. Dün gece hesaba bir yerden giriş yapılmış. Kilyos. Benim bir takipçim bilişimci, söyledi. Şimdi beni bırakmıyor, evlenelim diyor.”', 'lara_ortak'],
      [N, '“Kapak fotoğrafı ne zaman çıkıyor?” diyor Lara. Gözleri kısık. “Sanat dedin. Sultan iyi dedin. Üç gündür tek paylaşım yok. Ben sanattan anlarım, bu sanat değil.” Kuaför arkadan saçını çekiyor. Lara bağırıyor. Bağlantı kopuyor.', 'lara_sus'],
      [N, 'Otobüste yanındaki çocuk ekrana bakıyormuş. “Lady Fıstık!” diyor. Annesi çocuğu çekiyor. Sonra kendisi bakıyor. “Gerçekten Lady Fıstık mıydı?” diyor. Bir otobüs dolusu insan Lady Fıstık’ı konuşuyor. Sultan’ı değil.'],
      [N, 'Otobüs Maslak’tan aşağı iniyor. Gökdelenler, trafik, bir korna orkestrası. Telefonunda kahvehaneden aldığın kartviziti çevirip duruyorsun. Pembe. Kedi silueti. “Pire Necmi · Kiralık Kedi · Her Çekime.” Numarayı arayacak mısın? Daha değil.']],
      next: 'c3' },

    c3: { set: 'sokak', on: [], lines: [
      [N, 'Öğleden sonra. Nişantaşı. Butikler, kafeler, köpekler kazaklı. Bir dükkân. Küçük, beyaz, Japonca bir tabela. Altında Türkçe: “Neko · Premium Kedi Gurmesi.”'],
      [N, 'İçeride raflar. Kutular. Hepsi Japon. Ton balıklı, somonlu, karidesli. Bir kutu yüz yirmi lira. Bir kedi yemeği. Bir insan yemeğinden pahalı.'],
      [N, 'Tezgâhta bir genç. Japon değil. Mardinli. Adı tabelada: Emre. Sana gülümsüyor. “Sultan Mahmut’un maması mı?” diyor. “Begüm Hanım her ay yirmi kutu alır.”'],
      [N, 'Sultan’ın kaybolduğunu söylüyorsun. Ya da söylemiyorsun, sadece soruyorsun. Bu hafta biri bu mamadan aldı mı?'],
      [N, 'Emre düşünüyor. “Dün sabah” diyor. “Yaşlı bir bey. Takım elbiseli. Eldivenli. Nakit ödedi. Altı kutu. Kart vermedi. Begüm Hanım hep kartla öder. Bu bey nakit. Bir de ‘fiş istemem’ dedi.”'],
      [N, 'Yaşlı bir bey. Takım elbiseli. Eldivenli. Bir yalıda bir uşak.']],
      ipucu: 'Bir fiş bir kâğıttır. Ama bir kâğıt bazen bir sadakatin fotoğrafıdır.',
      choices: [
        { t: '“Kamera kaydı var mı? Bir de, fiş kesilmediyse kasada kaydı?”', to: 'c3b', set: 'mama_fis', delil: 'mama', guven: { takip: +1 } },
        { t: '“Teşekkürler.” Bir kutu al. Sultan için. Dönünce yer.', to: 'c3b', set: 'mama_gec', guven: { begum: +1 } }] },

    c3b: { set: 'sokak', on: [], lines: [
      [N, 'Emre kasayı açıyor. Bir kayıt. Dün, 09.14, altı kutu, nakit. Sonra bir tablet. Kapının kamerası. Bir yaşlı bey. Siyah takım. Beyaz eldiven. Kamerayı fark ediyor. Başını eğiyor. Ama eldivenler. Ve yürüyüş. Dimdik.', 'mama_fis'],
      [N, 'Emre ekran görüntüsünü sana gönderiyor. “Begüm Hanım’ın uşağı değil mi bu?” diyor. “Bazen onunla gelir. Hiç konuşmaz. Bir kere bana bir lokum verdi. Altın kaplı kutuda.”', 'mama_fis'],
      [N, 'Bir kutu alıyorsun. Yüz yirmi lira. Emre poşetliyor. “Sultan dönünce ilk bunu yesin” diyor. “İkinci kâseden. O birinciyi hep yere atar.” Herkes Sultan’ın protokolünü biliyor.', 'mama_gec'],
      [N, 'Nişantaşı’ndan dolmuşla Sarıyer’e. Akşam olmuş. Boğaz’ın ışıkları. Telefonda Sultan’ın hesabı. Yeni bir paylaşım yok. Ama bir hikâye. Siyah. Üstünde bir yazı: “Gün 2.”']],
      next: 'c3c' },

    c3c: { set: 'sokak', on: [], lines: [
      [N, 'Emre seni kapıya kadar geçiriyor. Vitrinde bir menü. Kediler için. “Pazartesi: somon tartar. Salı: ton balığı mus. Çarşamba: tavuk, ama organik.” En altta: “Pazar: anneler günü, mama hediyeli.”'],
      [N, '“Bunu kim alıyor?” diyorsun. Emre gülüyor. “Herkes” diyor. “Nişantaşı’nda insanlar kendileri simit yer, kedileri somon. Ben de Mardin’den geldim, kedilere somon satıyorum. Annem bilse ağlar.”'],
      [N, 'Emre bir an duruyor. “Ama o yaşlı bey” diyor, “farklıydı. Kendisi için hiçbir şey almadı. Altı kutu, nakit. Bir de sordu: ‘Bu mama sıcak bir yerde bozulur mu?’ Ben dedim, bozulmaz. Ama soğuk yerde de saklanmaz. Neden sordu bilmiyorum.”'],
      [N, 'Soğuk bir yer. Bir mahzen. Bir bodrum. Bir taş ev. Aklına not ediyorsun. Emre bir kutu daha uzatıyor. “Hediye” diyor. “Sultan için. Döndüğünde. Bir de bizim dükkânın fotoğrafını paylaşsın. Takipçi lazım.”']],
      next: 'c3x' },

    c3x: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Nişantaşı’ndan dönüş. Akşam trafiği. Bir otobüs, bir metro, bir dolmuş. Üç vasıta. Bir saat kırk dakika.'],
      [N, 'Dolmuşta telefonunu açıyorsun. Sultan’ın hesabı. Bir hikâye daha. Siyah ekran. Bir yazı: “Gün 2. Mama güzel.” Mama güzel.'],
      [N, 'Kaçıranlar Sultan’ın mamasını biliyor. Japon. Nişantaşı’ndan. Yaşlı bir bey. Eldivenli.'],
      [N, 'Dolmuş Emirgan’da duruyor. Camdan bir balkon. Bulut. İran kedisi. Sabahki. Seni görüyor. Mavi gözleriyle. Bulut’un sahibi balkonda el sallıyor. Sen de sallıyorsun. Bir şehir, bir kedi ağı, bir gece.'],
      [N, 'Dolmuşun şoförü radyoyu açıyor. Bir dinleyici programı. Bir kadın arıyor: “Kedim üç gündür yemek yemiyor, Sultan için üzülüyor.” Sunucu ciddi ciddi cevap veriyor. Dolmuşta kimse gülmüyor. Herkes Sultan için üzülüyor.'],
      [N, 'Telefonuna bir bildirim. Takipçi sayısı. Sultan’ın hesabı. Bir günde yüz bin kişi daha. Kayıp bir kedi, bulunmuş bir kediden daha çok takip ediliyor. Bu şehirde.']],
      next: 'c3y' },

    c3y: { set: 'yali', mood: 'gece', on: ['nihat', 'begum'], tepki: [{ satir: 3, secenekler: [{ t: 'Gelmeniz iyi olur.', y: 1, ifade: 'gulumse', cevap: 'Değil mi? Ben de öyle düşünüyorum.' }, { t: '(Nihat’a bak)', y: 0 }, { t: 'Defile ne olacak?', y: -1, ifade: 'kizgin', cevap: 'Defile beklesin! Kedim bekleyemez!' }] }], lines: [
      [N, 'Yalının kapısı. Gece on. Ayakkabılarını çıkarıyorsun. Madde 5. Sultan yokken bile. Girişte Nihat Bey’in ayakkabıları duruyor. Rugan, siyah, parlak. Ama burunları ıslak. Topuğunda yeşil bir şey. Yosun.'],
      [N, 'İskele yosunu. Sabah iskelede gördüğün yeşil. Nihat Bey gün içinde iskelede miydi? Ne zaman?'],
      [N, 'Tablet çalıyor. Paris. Begüm Hanım bir havalimanında. Arkasında anons. Fransızca. Elinde bir pasaport, bir taşıma çantası. Boş. Sultan’ın.'],
      ['begum', 'Geliyorum. Defileyi bıraktım. Yarın öğlen İstanbul’dayım. Kimseye söyleme. Basın havalimanında bekler. Basın hep bekler.'],
      [N, 'Nihat Bey arkanda. Bir an duruyor. Sonra “Hanımefendinin odasını hazırlayayım” diyor. Merdivene yürüyor. Merdivenin başında duruyor. Bir eli tırabzanda. Bir süre fazla.'],
      ['begum', 'Nihat. Yedi yıl önce onu sen buldun. Şimdi de bul. Lütfen.']],
      next: 'c3z' },

    c3z: { set: 'yali', mood: 'gece', on: ['nihat'], tepki: [{ satir: 3, secenekler: [{ t: 'Madde 17 efsane.', y: 1, ifade: 'gulumse', cevap: 'Sultan Bey de öyle düşünür.' }, { t: '(listeyi oku)', y: 0 }, { t: 'Bu liste çok fazla.', y: -1, ifade: 'kizgin', cevap: 'Kırk madde azdır.' }] }], lines: [
      [N, 'Sultan’ın odası. Yalının en güzel odası. Boğaz’a bakan iki pencere. Bir kedi yatağı, kadife, bir kraliçe yatağı kadar. Duvarda çerçeveli bir kâğıt. Kırk madde.'],
      [N, 'Okuyorsun. “Madde 14: Sultan Bey’in önünde başka bir kedinin adı anılmaz.” “Madde 17: Sultan Bey cuma akşamları klasik müzik dinler. Mozart. Bach değil.” “Madde 27: Sultan Bey’e bakıcı bakar, bakıcı Sultan Bey’e bakmaz. Göz teması Sultan Bey’in tercihidir.”'],
      [N, 'Nihat Bey kapıda. Elinde bir fırça. Kadife yatağı fırçalıyor. Boş yatağı. Her akşam olduğu gibi. Kırk madde arasında yazmayan bir madde.'],
      ['nihat', 'Madde 17’yi ben ekledim. Hanımefendi bilmez. Sultan Bey Bach dinleyince huzursuzlanıyordu. Ben fark ettim. Hanımefendi Bach sever. Ama Sultan Bey için Mozart.'],
      [N, 'Nihat Bey fırçayı bırakıyor. Yatağın üstünde beyaz bir tüy. Alıyor. Bir mendile koyuyor. Mendili göğüs cebine. Kalbin üstüne. Bir şey demeden.']],
      next: 'c4' },

    c4: { sure: 10, set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Gece on bir. Yalı. Mutfak ışığı yanık. Kapının aralığından bakıyorsun.'],
      [N, 'Nihat Bey mutfakta. Eldivenleri çıkarılmış. Önünde bir kutu. Japon ton balığı. Açmış. Kokluyor. Bir kâse. Beyaz porselen, altın şeritli. Mamayı kâseye koyuyor. Sonra bir kâse daha. Birini yere koyuyor. Öbürünü tezgâha.'],
      [N, 'Protokol. Önce bir kâse yere. Sonra yer.'],
      [N, 'Ama mutfakta kedi yok.'],
      [N, 'Nihat Bey yere bıraktığı kâseye bakıyor. Uzun. Sonra çömeliyor. Yetmiş yaşında, dizleri gıcırdıyor. Kâseyi alıyor. Mamayı bir saklama kabına boşaltıyor. Kabı ceketinin iç cebine koyuyor.'],
      [N, 'Sonra tezgâhtaki ikinci kâseye bakıyor. Elleri titriyor.']],
      ipucu: 'Bir uşak, bir boş mutfak, bir protokol. Şimdi sormak bir kapı açar. Beklemek bir yol gösterir.',
      choices: [
        { t: 'Mutfağa gir. “Nihat Bey. O mama kimin için?”', to: 'c4b', set: 'nihat_sor', guven: { begum: -1 } },
        { t: 'Kapıdan çekil. Bekle. Nereye gideceğini izle.', to: 'c4b', set: 'nihat_izle', varsayilan: true, guven: { takip: +1 } }] },

    c4b: { set: 'iskele', mood: 'gece', on: ['nihat'], son: true, lines: [
      [N, 'Nihat Bey irkiliyor. Kâse elinden düşüyor. Kırılmıyor. Porselen sağlam. Nihat Bey yerden kâseyi alıyor. Sana bakmadan.', 'nihat_sor'],
      ['nihat', 'Kimin için olacak? Sultan Bey için. Döndüğünde aç olmasın diye. Her gece hazırlıyorum. Begüm Hanım’a söylemeyin. Bunak bir uşak sanır.', 'nihat_sor'],
      [N, 'Nihat Bey kâseyi rafa koyuyor. On ikinci yere. Kâse geri gelmiş. Dün eksikti. Bugün yerinde. Nihat Bey ışığı kapatıyor. Gidiyor. Ceketinin iç cebi şişkin.', 'nihat_sor'],
      [N, 'Nihat Bey mutfaktan çıkıyor. Arka kapı. İskele. Sen arkasından, karanlıkta. Nihat Bey iskelenin ucunda duruyor. Bir sandal. Küçük, kürekli. Binmiyor. Sadece bakıyor. Boğaz’a. Kuzey’e. Rumelifeneri’ne doğru.', 'nihat_izle'],
      [N, 'Nihat Bey cebinden saklama kabını çıkarıyor. Açıyor. Bir martıya atmak için kaldırıyor. Duruyor. Kabı geri kapatıyor. Cebine koyuyor. Fısıldıyor. Duyuyorsun. Rüzgâr getiriyor: “Dayan Balıkçı. Dayan.”', 'nihat_izle'],
      [N, 'Telefonun titriyor. Sultan’ın hesabına bir DM. “sultan_bizde_72”: “Cüzdan adresi. İki milyon. Yarın akşam sekize kadar. İkinci kanıt aşağıda.”'],
      [N, 'Bir fotoğraf. Sultan. Bir kafeste. Kafes eski, paslı. Arkada bir duvar. Taş. Nemli. Bir mahzen. Kafesin yanında başka kafesler. Başka kediler. Bir sürü.']],
      gelecek: 'Barınak: Sarıyer’in sokak hayvanları barınağında bir veteriner, bir çip okuyucu, Sultan’a çok benzeyen ama Sultan olmayan bir kedi ve gece yarısı okunan bir çip.' }
  }
};
