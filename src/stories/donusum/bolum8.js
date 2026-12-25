import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 8: "Üçte İki"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: apartman, ofis, bahce, ev.
// Büyük kararlar (sonraki bölümler okur):
//   k8_baba_konus / k8_baba_birak                           Baran babasının teklifini dinlesin mi
//   k8_yol_tuncay / k8_yol_ayaz / k8_yol_koop (if k5_fikir_koop)   Bahçede binanın yolu (tuncay ve ayaz yol_sozlesme da koyar)
// Önceki bölümlerden okunanlar: k7_dogan_*, k7_protokol_*, k6_tulay_sat, k6_izmir_git, k5_fikir_*, k4_rusvet_kayit,
//   k4_duyuru_hayriye, k3_necati_yardim.
// Mini oyunlar: g8kanit Tuncay Bey'in "her şey yolunda"sına karşı (kanıt) · h6 süreli karar (oylama).

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Doğan Bey dairesini satmadı; yeni binaya dönecek.', 'k7_dogan_kal'],
    ['Doğan Bey dairesini Tuncer Yapı’ya sattı.', 'k7_dogan_sat'],
    ['Doğan Bey dairesini kooperatife bıraktı.', 'k7_dogan_koop'],
    ['Necati Bey protokolü yırttı.', 'k7_protokol_yirt'],
    ['Necati Bey protokolü koz diye sakladı.', 'k7_protokol_koz'],
    ['Necati Bey dükkânı binaya verdi.', 'k7_protokol_ortak'],
    ['Hayriye Teyze iki tapusunu alıp Tuncay Bey’e gitti.']],
  gorevler: [
    { id: 'd8_ucte', ad: 'Üçte iki', alt: 'Bir ofis boşalıyor, bir baba konuşuyor, bir bahçe oy veriyor.',
      adimlar: [{ id: 'ofis', ad: 'Tuncer Yapı’ya git' }, { id: 'kanit', ad: 'Tuncay Bey’e gerçeği göster' }, { id: 'yol', ad: 'Bahçede bir yol seç' }, { id: 'oy', ad: 'Oylamayı yönet' }], gerek: 3,
      odul: { guven: { komsu: +1 }, not: 'Komşular sana daha çok güveniyor.' } }],
  nodes: {
    g8soguk: { set: 'ofis', mood: 'gergin', soguk: true, lines: [
      [N, 'Bir plazanın on dördüncü katında duvarlar boş. Çerçevelerin yerinde yalnızca çiviler ve açık renkli kareler kalmış.'],
      [N, 'Yerde üstüne “Arşiv” yazılmış koliler duruyor. Birinin içinden baretli bir çocuğun fotoğrafının köşesi görünüyor.'],
      [N, 'Masada bir banka yazısı var. İlk satırı okunuyor: “Talebiniz uygun görülmemiştir.”']],
      next: 'h0' },

    h0: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 8 · Üçte İki', on: ['baran'], lines: [
      [N, 'Sabah 06.10. Baran merdivenin başında, telefonu kulağında. Karşı taraf ikinci çalışta açıyor.'],
      ['baran', 'Baba. Benim. Teyzem sana geldi mi?'],
      [N, 'Telefondan Tuncay Bey’in sesi geliyor, her zamankinden kısık: “Dokuzda ofise gel. Hayriye Hanım burada. Gelirken… gel işte.”'],
      [N, 'Baran telefonu indiriyor. Elinin üstündeki iz kızarmış; telefonu çok sıkı tutmuş.'],
      ['baran', 'On yıl. “Gel işte” dedi. On yıl sonra.'],
      ['baran', 'Benimle gelir misin?']],
      ipucu: 'Baran on yıl sonra babasının kapısına gidiyor. Yanında kimin olacağına sen karar veriyorsun.',
      tepki: [{ satir: 1, secenekler: [{ t: '(nefesini tut)', y: 0 }, { t: '(omzuna dokun)', y: 1 }] }],
      choices: [
        { t: '“Gelirim. İkimiz gideriz.”', to: 'h0b', set: 'ofis_baranla', guven: { baran: +1 }, adim: 'd8_ucte.ofis' },
        { t: '“Bütün binayla gidelim. Haldun’un taksisi var.”', to: 'h0b', set: 'ofis_herkes', guven: { komsu: +1 }, adim: 'd8_ucte.ofis' },
        { t: '“Sen önden git. Ben arkandan gelirim, yalnız konuşun biraz.”', to: 'h0b', set: 'ofis_ayri', adim: 'd8_ucte.ofis' }] },

    h0b: { set: 'sokak', mood: 'sokak', on: ['baran', 'haldun?ofis_herkes'], lines: [
      [N, 'Metroda Baran hiç konuşmuyor. Mecidiyeköy’de inince durup bir simit alıyor, yemiyor, cebine koyuyor.', 'ofis_baranla'],
      [N, 'Haldun’un taksisine beş kişi sığıyorsunuz: Gülşen, Necati Bey, Baran, sen ve bagajda teyzenin taburesi.', 'ofis_herkes'],
      ['haldun', 'Kimse bir şey söylemesin. Ben söylerim. Ben taksiciyim, kapıyı ben açarım.', 'ofis_herkes'],
      [N, 'Baran’ı yarım saat önden gönderiyorsun. Sen bir sonraki metroya biniyorsun; vagonda herkes bir yere geç kalmış gibi.', 'ofis_ayri'],
      [N, 'Plazanın girişinde güvenlik görevlisi Tuncer Yapı’yı sorunca omuz silkiyor: “On dördüncü kat. Hâlâ oradalarsa.”'],
      [N, 'Turnike yine de açılmıyor. Görevli ekrana bakıp başını sallıyor: “Şirketin ziyaretçi yetkisi dün kapatılmış. Kimseyi çıkaramam.”']],
      soru: 'Turnike açılmıyor. Ne yapıyorsun?',
      ipucu: 'Bir binaya kimin kartıyla girdiğin, yukarıda seni kimin karşılayacağını değiştirir.',
      choices: [
        { t: 'Baran’a dön: “Bu binayı sen çizdin, değil mi?”', to: 'h0c', set: 'v8_giris_baran' },
        { t: 'Pınar Hanım’ı ara, aşağı insin.', to: 'h0c', set: 'v8_giris_pinar' },
        { t: 'Kargo görevlisinin arkasından turnikeyi geç.', to: 'h0c', set: 'v8_giris_kargo' }] },

    h0c: { set: 'sokak', mood: 'sokak', on: ['baran'], lines: [
      [N, 'Baran cüzdanından eski, kenarı kırık bir kart çıkarıyor: “Tuncer Yapı · İç Mimari · B. Tuncer.” On yıllık kart turnikede bir an düşünüyor, sonra yeşil yanıyor.', 'v8_giris_baran'],
      ['baran', 'Hiç iptal etmemişler. Ya unuttular ya beklediler.', 'v8_giris_baran'],
      [N, 'Pınar Hanım beş dakika sonra lobiye iniyor, kendi kartını basıp sizi geçiriyor. Asansörde “Ben de yarın burada olmayacağım” diyor, kimseye bakmadan.', 'v8_giris_pinar'],
      [N, 'Kargo görevlisi koliyi turnikeye dayayıp geçerken arkasından süzülüyorsun. Görevli bağırıyor ama koşmuyor. Baran arkandan gülmemeye çalışarak geliyor.', 'v8_giris_kargo']],
      next: 'h1' },

    h1: { set: 'ofis', mood: 'gergin', on: [], lines: [
      [N, 'On dördüncü katta “Güvenin Adresi” yazısının altın harflerinden ikisi düşmüş. Kapı açık.'],
      [N, 'Bekleme salonundaki maket gitmiş. Okmeydanı, Kağıthane, Bahçelievler; bütün proje fotoğrafları indirilmiş. Duvarlarda yalnızca çivi izleri var.'],
      [N, 'Yerde koliler duruyor, üstlerinde “Arşiv” yazıyor. Pınar Hanım bir koliyi bantlıyor, seni görünce bandı bırakıyor.', '!v8_giris_pinar'],
      [N, 'Pınar Hanım sizi kapıya kadar getirip kolilerinin başına dönüyor. Bandı eline alıyor ama bantlamıyor.', 'v8_giris_pinar'],
      [N, 'Masasında açık bir banka yazısı var: Tuncer Yapı’nın teminat mektubu talebi reddedilmiş.']],
      ipucu: 'Bu ofis bir şey saklamıyor artık. Ama ne öğreneceğin, kime soracağına bağlı.',
      choices: [
        { t: 'Pınar Hanım’a sor: “Ne oluyor burada?”', to: 'h1b', set: 'pinar_konus', delil: 'banka' },
        { t: 'Toplantı odasının kapısını it.', to: 'h1b', set: 'kapi_daldir', delil: 'banka' },
        { t: 'Banka yazısının fotoğrafını çek, Baran’ı bekle.', to: 'h1b', set: 'baran_bekle', delil: 'banka', guven: { baran: +1 } }] },

    h1b: { set: 'ofis', mood: 'gergin', on: ['tuncay', 'hayriye', 'baran'], lines: [
      [N, 'Pınar Hanım sesini alçaltıyor: şirketin üç projesi durmuş, Nilüfer’den gelecek ön satış parasıyla eski borçlar kapanacakmış. “Sizin bina bir kredi gibi” diyor.', 'pinar_konus'],
      [N, 'Pınar Hanım arkandan bir şey söylemiyor. Bu ofisin iç mimarisini Baran’ın yirmi iki yaşında çizdiğini sonra öğreneceksin.', 'kapi_daldir'],
      [N, 'Baran geliyor. Duvardaki boş çerçevelere bakıyor. “Bu ofisi ben çizmiştim” diyor. “Yirmi iki yaşında. Masaları bile.”', 'baran_bekle'],
      [N, 'Toplantı odasında uzun bir cam masa var. Masanın bir ucunda Hayriye Teyze, önünde iki tapu. Öbür ucunda Tuncay Bey; kravatsız.'],
      [N, 'Masanın ortasında avukatın hazırladığı bir muvafakatname duruyor. Teyzenin adı yanlış yazılmış: “Hacıoğulları.”'],
      ['hayriye', 'Gel yavrum. Otur. Ben imza atmaya gelmedim. Elin titriyor mu diye bakmaya geldim.'],
      ['baran', 'Annemi bu masaya koyma baba. Mektubunu okudum. Nevin’in hatırına, diyorsun. Hatırı pazarlık mı?'],
      [N, 'Tuncay Bey bir an konuşmuyor. Sonra eski cümlelerinden birine sığınıyor: “Her şey yolunda. Ufak bir nakit sıkışıklığı.”']],
      next: 'g8kanit' },

    g8kanit: { set: 'ofis', mood: 'gergin', on: ['tuncay'], lines: [
      [N, 'Teyze sana bakıyor. Masada bir şey göstermen gerektiğini ikiniz de biliyorsunuz.']],
      ipucu: '“Her şey yolunda” diyen bir adama, her şeyin yolunda olmadığını kendi kâğıtlarıyla göstermek gerekir.',
      oyun: { tur: 'kanit', kim: 'tuncay', soru: 'Tuncay Bey’e ne gösteriyorsun?',
        esyalar: [
          { id: 'banka', delil: 'banka', sonuc: 'dogru', tepki: 'Banka yazısını masaya koyuyorsun. Tuncay Bey yazıya bakmıyor bile; tanıyor. Omuzları biraz düşüyor.' },
          { id: 'kayit', delil: 'kayit', sonuc: 'dogru', tepki: 'Kapıdaki kaydı açıyorsun. Kendi sesini duyunca Tuncay Bey elini kaldırıyor: “Kapat. Yeter.”' },
          { id: 'tapu', delil: 'tapu7', sonuc: 'yanlis', tepki: 'Tapuyu gösteriyorsun. Tuncay Bey başını sallıyor: “Biliyorum. Masada zaten.”' },
          { id: 'mama', ad: 'Muhtar’ın maması', t: 'Teyze sabah unuttu, sen cebine koydun.', sonuc: 'komik', tepki: 'Mama paketini masaya koyuyorsun. Teyze kahkaha atıyor, Tuncay Bey de istemeden gülüyor; ilk kez gecikmeden.' }],
        sonucMetni: { dogru: 'Odada kimse konuşmuyor. Tuncay Bey ceketinin cebinden bir mendil çıkarıp alnını siliyor.', yanlis: 'Tuncay Bey omuz silkiyor. Ama yüzü eskisi kadar emin değil.', komik: 'Gülüşme dinince Tuncay Bey derin bir nefes alıyor. Bir şey söyleyecek.' } },
      choices: [
        { t: 'Tuncay Bey’in yüzüne gerçeği koydun.', to: 'h2', sonuc: 'dogru', set: 'g8_gercek', adim: 'd8_ucte.kanit' },
        { t: 'Masada bir şey değişmedi.', to: 'h2', set: 'g8_gercek_yok' }] },

    h2: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'hayriye', 'baran'], lines: [
      ['tuncay', 'Çünkü batıyorum. Tamam mı? Batıyorum. Üç proje durdu. Baran’a bir şey bırakamam.', 'g8_gercek'],
      ['tuncay', 'Peki. Söyleyeyim. Batıyorum. Baran’a bir şey bırakamam. Bunu duymak istiyordunuz, işte.', 'g8_gercek_yok']],
      next: 'h2_t' },

    h2_t: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'hayriye', 'baran'], lines: [
      [N, 'Teyze uzun uzun ona bakıyor. Sonra çantasından katlanmış lacivert bir kumaş çıkarıp masaya koyuyor: yarım ceketin öbür kolu.'],
      ['hayriye', 'Ölçün Nevin’in aldığı ölçü. Göğüs yüz iki. Sen küçülmüşsün Tuncay. Ceket sana artık büyük.'],
      ['tuncay', 'Teminatı veremem. Ama büyük bir ortak bulabilirim. Ayaz. Benim eski çırağım. Teminat verir. Ben de onun yanında dururum.'],
      [N, 'Tuncay Bey masanın altından bir çerçeve çıkarıyor: baretli, elinde yara bandı olan çocuk. Fotoğrafı ters çevirip Baran’a uzatıyor.'],
      [N, 'Arkasında mavi mürekkeple bir kadın yazısı var: “Oğlum, bir gün kendi binanı yap. N.”'],
      ['tuncay', 'Kartını da iptal ettirmedim, gördün. On yıl. Bir gün gelirsin diye.', 'v8_giris_baran'],
      ['tuncay', 'Annen çekmişti. On yıl sakladım. Senin mühendisliği yarım bıraktığını biliyorum. Melek Teyzenin binasını bitirmek istiyorum. Seninle.']],
      ipucu: 'Baran sana bakıyor, babasına değil. Bu odada söylediğin, bir babayla oğlunun arasında kalacak.',
      tepki: [{ satir: 1, secenekler: [{ t: '(Baran’a bak)', y: 1 }, { t: '(teyzeye bak)', y: 0 }] }],
      choices: [
        { t: '“Baran, bir şans ver. Melek Teyze için. Annen için.”', to: 'h3', set: 'k8_baba_konus', guven: { baran: +1 },
          buyuk: 'Baran’a babasını dinlemesini söyledin. Dinleyecek.' },
        { t: '“Bu senin borcun değil Baran. İstemiyorsan hayır de.”', to: 'h3', set: 'k8_baba_birak', guven: { baran: +1 },
          buyuk: 'Baran’a babasının borcunu taşımak zorunda olmadığını söyledin.' }] },

    h3: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'baran'], lines: [
      [N, 'Baran fotoğrafı göğsüne bastırıyor. “Melek Teyzem için” diyor. “Senin için değil.” Tuncay Bey başını eğiyor; bu kez bir oğula.', 'k8_baba_konus'],
      [N, 'Baran fotoğrafı cebine koyuyor. “Fotoğrafı alıyorum” diyor. “Gerisini değil.” Tuncay Bey bir şey demiyor, yalnızca başını sallıyor.', 'k8_baba_birak'],
      [N, 'Teyze tapularını çantasına koyup kalkıyor. Muvafakatnameyi masada bırakıyor; adının yanlış yazıldığı kâğıt orada kalıyor.'],
      ['hayriye', 'Akşam yedide bahçede toplantı var. Gel Tuncay. Bu sefer herkes konuşacak, sen dinleyeceksin.'],
      [N, 'Teyzeyle Baran asansöre yürürken Tuncay Bey seni koridorda durduruyor. Sesini alçaltıyor.']],
      next: 'h3t' },

    h3t: { set: 'ofis', mood: 'gergin', on: ['tuncay'], lines: [
      ['tuncay', 'O gece kapında sana bir kâğıt vermiştim. Sende duruyor. Onu bana geri ver, olmamış sayalım.', 'k4_rusvet_kabul'],
      ['tuncay', 'O gece beni kaydettin, biliyorum. Silmeni istemeyeceğim. Ama Baran’a dinletme. Ondan rica ediyorum.', 'k4_rusvet_kayit'],
      ['tuncay', 'O gece kapında bana hayır demiştin. Haklıydın. Bunu kimseye söylemeyeceğim ama sana söyleyeyim.', 'k4_rusvet_ret'],
      [N, 'Kravatsız, ceketsiz, ilk kez kendi yaşında görünüyor. Koridorun ucunda Pınar Hanım koli bantlıyor, duymamış gibi yapıyor.'],
      ['tuncay', 'Oğlum sana bakıyor. Bana değil. Bunu da kabul ettim.']],
      ipucu: 'Tuncay Bey ilk kez senden bir şey istiyor. Ona ne verdiğin, sonunda onun nerede duracağını etkileyebilir.',
      choices: [
        { t: '“Baran’a bir şey anlatacaksam, onu siz anlatın. Ben değil.”', to: 'h3u', set: 'tuncay_sen_anlat', guven: { baran: +1 } },
        { t: '“O gece olanlar o gece kaldı Tuncay Bey.”', to: 'h3u', set: 'tuncay_kapat' },
        { t: 'Cevap vermeden asansöre yürü.', to: 'h3u', set: 'tuncay_yuru' }] },

    h3u: { set: 'ofis', mood: 'ofis', on: ['tuncay'], lines: [
      [N, 'Tuncay Bey başını sallıyor. “Anlatırım” diyor. “Bir gün. Bir şey yapmadan önce değil, sonra.”', 'tuncay_sen_anlat'],
      [N, 'Tuncay Bey bir an bekliyor, sonra elini uzatıyor. Sıkıyorsun. Eli ilk kez soğuk değil.', 'tuncay_kapat'],
      [N, 'Arkandan bir şey söylemiyor. Asansörün kapısı kapanırken onu koridorda, boş duvarların önünde tek başına görüyorsun.', 'tuncay_yuru'],
      [N, 'Asansörün kapısı kapanmadan Pınar Hanım koşarak geliyor, elinde bir kutu.']],
      next: 'h3p' },

    h3p: { set: 'ofis', mood: 'ofis', on: ['baran'], lines: [
      [N, 'Kutuda bir pasta var, üstünde krema ile yazılmış: “Teşekkürler.” Pınar Hanım kutuyu Baran’a uzatıyor.'],
      [N, 'Pınar Hanım bir aydır işten ayrılmayı düşünüyormuş. Bugün dilekçesini vermiş; kutuyu da kendi parasıyla almış.'],
      ['baran', 'Pasta borcum vardı ya sana. Sen bana getirdin.'],
      [N, 'Pınar Hanım gülüyor, gözleri dolu. “Sizin binanın kopyasını ben vermiştim” diyor. “Bunu bilen bir siz kaldınız.”']],
      ipucu: 'Pınar Hanım riske girmiş biri. Ona söylediğin, onun bu hikâyeden nasıl çıkacağını etkileyebilir.',
      tepki: [{ satir: 2, secenekler: [{ t: '(gül)', y: 0 }, { t: 'Ödeşmiş olduk.', y: 1, cevap: 'Daha değil. Bir pasta daha.' }] }],
      choices: [
        { t: '“İpek’in bürosu sekreter arıyor Pınar Hanım. Bir arayın.”', to: 'h3q', set: 'pinar_is', guven: { komsu: +1 } },
        { t: '“Teşekkür ederiz. Hepimiz adına.”', to: 'h3q', set: 'pinar_tesekkur' },
        { t: 'Pastadan bir dilim kes, ona uzat.', to: 'h3q', set: 'pinar_pasta', guven: { baran: +1 } }] },

    h3q: { set: 'ofis', mood: 'ofis', on: ['hayriye'], lines: [
      [N, 'Pınar Hanım numarayı telefonuna kaydediyor. “Zil bozuk, vurun” yazan bir kapıyı çalacağını henüz bilmiyor.', 'pinar_is'],
      [N, 'Pınar Hanım başını sallıyor, asansörün kapısı kapanırken el sallıyor.', 'pinar_tesekkur'],
      [N, 'Lobide, plastik bir çatalla, ayakta pasta yiyorsunuz. Güvenlik görevlisi bile bir dilim alıyor.', 'pinar_pasta'],
      [N, 'Lobiye inince teyze sana yaslanıyor, çantasından bir zarf daha çıkarıyor.']],
      next: 'h4' },

    h4: { set: 'ofis', mood: 'ofis', on: ['hayriye'], lines: [
      ['hayriye', 'Vasiyetim. Geçen sene yazdım. Yedi numara Baran’a. Kimseye söylemedim, Baran’a da.'],
      [N, 'Kâğıdın altında iki şahit satırı var. Birinde annenin adı yazılı: Saadet. Üstü çizilmiş, yanına bir tarih düşülmüş.'],
      ['hayriye', 'Annen şahit olacaktı. Olamadı. Yerine sen olur musun?'],
      [N, 'Lobide insanlar telaşla geçiyor. Teyze kâğıdı ve kalemini sana uzatmış, bekliyor.']],
      ipucu: 'Teyze annenin yerini sana veriyor. Kabul etmek de etmemek de bir yük.',
      choices: [
        { t: 'Kalemi al. Annenin adının altına kendi adını yaz.', to: 'h4b', set: 'vasiyet_sahit', guven: { komsu: +1 } },
        { t: '“Baran’a söyleyelim teyze. Bilmesi lazım.”', to: 'h4b', set: 'vasiyet_soyle', guven: { baran: +1 } },
        { t: '“Sen daha yüz yaşına kadar yaşarsın teyze. Kalemini sakla.”', to: 'h4b', set: 'vasiyet_espri' }] },

    h4b: { set: 'apartman', mood: 'apartman', on: ['necati', 'gulsen'], lines: [
      [N, 'Adını annenin adının altına yazıyorsun. Teyze kâğıdı katlıyor: “Tamam. Şimdi rahat öleceğim. Ama daha değil.”', 'vasiyet_sahit'],
      [N, 'Teyze bir süre düşünüyor. “Akşam” diyor. “Bahçede. Herkesin önünde söylerim.”', 'vasiyet_soyle'],
      [N, 'Teyze gülüyor, kalemi çantasına koyuyor. “Yüz mü? Yüz bir” diyor.', 'vasiyet_espri'],
      [N, 'Öğleden sonra bina bahçe toplantısına hazırlanıyor. Necati Bey ile oğlu Serkan bodrumdan sandalye taşıyor; Gülşen kapı önünde Hayriye Teyze’nin saçını topluyor.'],
      ['gulsen', 'Teyze, bir parça mor koyalım mı? Toplantı rengi.'],
      ['hayriye', 'Mor koy. Seksen bir yaşındayım, bir kere morum olsun.'],
      [N, 'Necati Bey kırmızı kaplı defteri koltuğunun altından çıkarıp sana uzatıyor.'],
      ['necati', 'Bu akşam tutanağı sen tut. Ben yazarsam elim titrer, herkes de görür.']],
      ipucu: 'Necati Bey defteri sana veriyor. Kabul edip etmediğin, bu binada artık kimin kalem tuttuğunu gösterecek.',
      choices: [
        { t: 'Defteri al. “Ama altına siz imza atacaksınız.”', to: 'h5', set: 'defter_al', guven: { komsu: +1 } },
        { t: '“Siz yazın. Elinizin titremesini kimse dert etmez.”', to: 'h5', set: 'defter_necati', guven: { komsu: +1 } },
        { t: 'Defteri Serkan’a uzat: “Kâğıt senin işin demiştin.”', to: 'h5', set: 'defter_serkan' }] },

    h5: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun', 'necati', 'dogan?!k7_dogan_sat'], lines: [
      [N, 'Defter dizinde. İlk boş sayfaya tarihi yazıyorsun; altında yirmi sekiz yıllık Necati Bey el yazısı bitiyor, seninki başlıyor.', 'defter_al'],
      [N, 'Necati Bey defteri açıp tarihi yazıyor. Eli titriyor, harfler eğri. Kimse bir şey demiyor.', 'defter_necati'],
      [N, 'Serkan defteri iki eliyle alıyor, babasına bakıyor. Necati Bey başıyla onaylıyor.', 'defter_serkan'],
      [N, 'Akşam yedi. Dut ağacının altında olağanüstü toplantı. İpek bir karton getirmiş, ağacın gövdesine bantlamış; üç sütun çizmiş.'],
      [N, 'Birinci sütunda Tuncer Yapı ve altıncı versiyon, ikincisinde Ayaz Yapı, üçüncüsünde kooperatif yazıyor. Her sütunun altında artılar ve eksiler var.'],
      [N, 'Doğan Bey ön sırada, şapkası dizinde. Satmadığı daire için oy verecek.', 'k7_dogan_kal'],
      [N, 'Doğan Bey ön sırada, şapkası dizinde. Daireyi kooperatife verdi; şimdi bir misafir gibi dinliyor.', 'k7_dogan_koop'],
      [N, 'Doğan Bey gelmemiş. Dairesi artık Tuncer Yapı’nın; Antalya’ya dönmüş.', 'k7_dogan_sat'],
      [N, 'Beş numaranın oyu bölünmüş: yarısı sende, yarısı Tuncer Yapı’da. İpek bunu kartonun köşesine not etmiş.', 'k6_tulay_sat'],
      [N, 'Tuncay Bey gelmiş. En arkada, bahçe kapısının yanında ayakta duruyor. Bu sefer baklava getirmemiş.']],
      next: 'h5x' },

    h5x: { set: 'bahce', mood: 'gece', on: ['ipek', 'hayriye'], lines: [
      [N, 'Tam o sırada bahçe kapısından İpek’in köpeği Tazminat dalıyor; tasması yok. Dut ağacının dibindeki Muhtar’ı görünce olduğu yerde donup kalıyor.'],
      [N, 'Muhtar sırtını kabartıp teyzenin taburesinin altına giriyor, tıslıyor. Tazminat’ın kuyruğu bir sağa bir sola gidiyor; sandalyeler geriye kayıyor.'],
      ['ipek', 'Tazminat, otur. Otur dedim! Kimse bir şey yapmasın, o kediden korkar aslında.']],
      soru: 'Bahçede bir köpek, bir kedi ve dokuz sandalye. Ne yapıyorsun?',
      ipucu: 'Toplantı başlamadan bahçenin havası değişebilir. Kimin kimi sakinleştirdiği hatırlanır.',
      choices: [
        { t: 'Tazminat’ı yakasından tut, kapıya bağla.', to: 'h5b', set: 'v8_kopek_bagla' },
        { t: 'Muhtar’ı kucakla, teyzenin dizine koy.', to: 'h5b', set: 'v8_kedi_kucak' },
        { t: 'Hiçbir şey yapma. Bekle.', to: 'h5b', set: 'v8_hayvan_bekle' }] },

    h5b: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun', 'necati'], lines: [
      [N, 'Tazminat’ı bahçe kapısının demirine bağlıyorsun. Köpek Tuncay Bey’in ayaklarının dibine yatıyor; Tuncay Bey uzun süre kımıldamadan duruyor.', 'v8_kopek_bagla'],
      [N, 'Muhtar’ı alıp teyzenin dizine koyuyorsun. Tazminat gelip teyzenin terliğini kokluyor, sonra ayaklarının dibine uzanıyor. Teyze “Tamam, toplandık” diyor.', 'v8_kedi_kucak'],
      [N, 'Bir dakika kimse kıpırdamıyor. Sonra Muhtar taburenin altından çıkıp Tazminat’ın burnuna pençesiyle bir kez vuruyor. Köpek İpek’in arkasına saklanıyor; bütün bahçe gülüyor.', 'v8_hayvan_bekle'],
      ['necati', 'Protokolü yırttığımı herkes biliyor. Bu toplantıyı yönetecek kişi ben değilim. 5 numara, sen yönet.', 'k7_protokol_yirt'],
      ['necati', 'Dükkân binanın oldu. Ben bir şey istemiyorum artık. Bu toplantıyı sen yönet 5 numara.', 'k7_protokol_ortak'],
      ['necati', 'Protokol hâlâ cebimde. Kullanmadım. Belki kullanmam. Bu toplantıyı sen yönet 5 numara.', 'k7_protokol_koz']],
      next: 'h5b_t' },

    h5b_t: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun', 'necati'], lines: [
      ['gulsen', 'Haldun’la biz tek oyuz. İki kapılı, tek daire. Bunu kim yapacaksa ona veririz.'],
      ['hayriye', 'Benim iki oyum var. Bir kere, doğru. Yavrum, söyle bakalım, hangi sütun?'],
      [N, 'Kartonun önünde duruyorsun. Teyze sana kooperatifi düşündüğünü söylemişti; bahçe o günü hatırlıyor.', 'k5_fikir_koop'],
      [N, 'Kartonun önünde duruyorsun. İpek’in üç şartı birinci ve ikinci sütunun altında kırmızıyla yazılı.', 'k5_fikir_sart'],
      [N, 'Tuncay Bey bahçe kapısının yanında kollarını kavuşturmuş. Baran onun iki adım önünde, kartona bakıyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Tamam.', y: 1, cevap: 'Tamam ne? Başla o zaman.' }, { t: '(deftere bak)', y: 0 }] }],
      ipucu: 'Üç sütun, bir bina. Bugün gösterdiğin yol, binanın nasıl yeniden yükseleceğini ve sonunda kimin orada olacağını belirler.',
      choices: [
        { t: '“Tuncay Bey’le, altıncı versiyonla. Ama Ayaz ortak olacak, teminatı o verecek.”', to: 'h6', set: ['k8_yol_tuncay', 'yol_sozlesme'], adim: 'd8_ucte.yol',
          buyuk: 'Bina Tuncay Bey’e bir şans daha verdi, şartlarla. Senin önerinle.' },
        { t: '“Ayaz Yapı. Teminatı veren, zamanında bitiren.”', to: 'h6', set: ['k8_yol_ayaz', 'yol_sozlesme'], guven: { komsu: +1 }, adim: 'd8_ucte.yol',
          buyuk: 'Bina Tuncay Bey’i bırakıp Ayaz Yapı’yı seçti. Senin önerinle.' },
        { t: '“Kooperatif. Bina kendi binasını yapsın.”', to: 'h6', set: 'k8_yol_koop', if: 'k5_fikir_koop', guven: { komsu: +1 }, adim: 'd8_ucte.yol',
          buyuk: 'Bina kendi binasını yapmaya karar verdi. Kooperatif senin fikrindi.' }] },

    h6: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun', 'necati'], lines: [
      [N, 'İpek birinci sütunun altına bir yıldız koyuyor. “Şartlar yazılırsa” diyor. “Teminat Ayaz’dan, ceza, net, süre yıkımdan.”', 'k8_yol_tuncay'],
      [N, 'İpek ikinci sütunun altını iki kez çiziyor. Tuncay Bey bahçe kapısında başını hafifçe eğiyor; itiraz etmiyor.', 'k8_yol_ayaz'],
      [N, 'İpek üçüncü sütunun altına “Bostan?” yazıyor, soru işaretiyle. Teyze gülüyor: “Soru işaretini sil kızım.”', 'k8_yol_koop'],
      ['gulsen', 'Peki nasıl oylayacağız? El mi kaldıracağız, gizli mi? Ben gizliden yanayım, el kaldırınca kollarım ağrıyor.'],
      [N, 'Herkes sana bakıyor. Oylamayı yöneten sensin.']],
      sure: 8,
      ipucu: 'Bir oylamanın nasıl yapıldığı, sonucun ne kadar sağlam olduğunu belirler.',
      choices: [
        { t: '“El kaldıralım. Herkes birbirinin gözüne baksın.”', to: 'h6b', set: 'oy_el', guven: { komsu: +1 }, adim: 'd8_ucte.oy' },
        { t: '“Gizli. Herkes bir kâğıda yazsın, Muhtar’ın mama kabına atsın.”', to: 'h6b', set: 'oy_gizli', adim: 'd8_ucte.oy' },
        { t: '“Önce teyze. İki oyu var, ilk o söylesin.”', to: 'h6b', set: 'oy_hayriye_once', varsayilan: true, adim: 'd8_ucte.oy' }] },

    h6b: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun', 'necati', 'tuncay'], lines: [
      [N, 'Eller birer birer kalkıyor. Haldun’la Gülşen aynı anda, tek elmiş gibi. Necati Bey en son, ama kaldırıyor.', 'oy_el'],
      [N, 'Kâğıtlar mama kabına düşüyor. Muhtar kabı devirmeye çalışıyor; Haldun onu kucağına alıyor. Kâğıtları sen okuyorsun.', 'oy_gizli'],
      [N, 'Teyze ayağa kalkıyor. “Üç numara evet. Yedi numara evet.” Sonra oturuyor. Ardından bütün eller kalkıyor.', 'oy_hayriye_once'],
      [N, 'İpek sayıyor ve kartonun altına yazıyor: üçte iki tamam. Niyet kabul edildi. Sözleşme yeni yola göre yazılacak.'],
      [N, 'Bahçede kimse alkışlamıyor. Yalnızca teyze dut ağacının gövdesine elini koyuyor; tam D ile H’nin üstüne.'],
      [N, 'Tuncay Bey bahçe kapısından ayrılmadan önce Baran’ın yanında duruyor. “Saygı duyuyorum” diyor. Kime, belli değil.'],
      ['tuncay', 'Kırk sekiz saat. Ayaz’la ortaklık yazısını getiremezsem çekilirim. Söz.', 'k8_yol_tuncay'],
      ['tuncay', 'Altı numarayı Ayaz’a maliyetine devrederim. Bu binada başka bir şey istemem.', 'k8_yol_ayaz'],
      ['tuncay', 'Altı numarayı kooperatife maliyetine satarım. Tek şartım var: mühendisiniz Baran olsun.', 'k8_yol_koop']],
      next: 'h6c' },

    h6c: { set: 'bahce', mood: 'gece', on: ['tulay'], lines: [
      [N, 'Toplantı dağılırken telefonun titriyor. Ablan görüntülü arıyor; Ankara’da, mutfağında, önünde bir tablo.'],
      ['tulay', 'Sonucu söyle. Rakamla. Kaç oy?'],
      [N, 'Sayıyı söylüyorsun. Ablan tabloya bir şey yazıyor, sonra kalemi bırakıp ekrana yaklaşıyor.'],
      ['tulay', 'Annem bu bahçede kahve içerdi, biliyor musun? Ben hiç inmedim. Hep yukarıdan baktım.'],
      ['tulay', 'Yarın son gece. Gelmemi ister misin?']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Üçte iki abla.', y: 1, cevap: 'Üçte iki. Yazdım. Altını çizdim.' }, { t: '(gülümse)', y: 0 }] }],
      ipucu: 'Ablan ilk kez gelmek için izin istiyor. Ona ne dediğin, son gecede masada kaç tabak olacağını belirler.',
      choices: [
        { t: '“Gel abla. Bu sefer bahçeye in.”', to: 'h7', set: 'abla_gel', guven: { tulay: +1 } },
        { t: '“Kamyon günü gel. Son gece bize ağır gelir.”', to: 'h7', set: 'abla_kamyon' },
        { t: '“Sen bilirsin abla.”', to: 'h7', set: 'abla_sen_bil', guven: { tulay: -1 } }] },

    h7: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Ablan gülümsüyor. “İnerim” diyor. “Bir tabak benim için de koyun.”', 'abla_gel'],
      [N, 'Ablan başını sallıyor. “Kamyon günü” diyor. “Hesap günü. Bana uyar.”', 'abla_kamyon'],
      [N, 'Ablan “Peki” diyor ve kapatıyor. Ekranda bir an kendi yüzün kalıyor.', 'abla_sen_bil'],
      [N, 'Gece yarısı çatı katının kapısı açık. Baran eşikte oturuyor, elinde annesinin yazısı olan fotoğraf.'],
      ['baran', 'Pazartesi İzmir’e bilet var. Dönüşü açık. Bir hafta gidip bakacağım, sonra karar.', 'k6_izmir_git'],
      ['baran', 'İzmir’i reddettim ya. Şimdi babam Yenibosna diyor, sen bina diyorsun. Bir kapı kapandı, iki kapı açıldı.', 'k6_izmir_kal'],
      ['baran', 'Mühendis olacakmışım. Yarım bıraktığım okul. Babam da istiyor, kooperatif de. İlk kez ikisi aynı şeyi istiyor.', 'k8_yol_koop']],
      next: 'h7_t' },

    h7_t: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Baran fotoğrafı ters çevirip annesinin yazısını yeniden okuyor. Sonra sana uzatıyor.'],
      ['baran', 'Üç kapı var önümde. İzmir, babam, bu bina. Sen hangisinin önünde duruyorsun?']],
      tepki: [{ satir: 1, secenekler: [{ t: '(fotoğrafı al)', y: 1 }, { t: 'Yap o zaman.', y: 1, cevap: 'Yapacağım. Bu binayı değilse bile bir binayı.' }] }],
      ipucu: 'Baran sana bir soru sordu, ama cevabı senden çok kendisinde. Ne söylediğin, onun hangi kapıya yürüyeceğini etkileyebilir.',
      choices: [
        { t: '“Bu binanın önünde. Ama sen hangisine gidersen git, merdiven burada.”', to: 'h7y', set: 'baran_bina', guven: { baran: +1 } },
        { t: '“Senin önünde duruyorum Baran. Kapıyı sen seç.”', to: 'h7y', set: 'baran_birlikte', guven: { baran: +1 } },
        { t: '“Bilmiyorum. Bu gece bilmiyorum.”', to: 'h7y', set: 'baran_bilmem' }] },

    h7y: { set: 'ev', mood: 'gece', on: ['necati'], lines: [
      [N, 'Baran gülümsüyor. “Merdiven burada” diye tekrar ediyor, bir söz verir gibi.', 'baran_bina'],
      [N, 'Baran seni alnından öpüyor. “Tamam” diyor. “Seçerim. Ama sen de orada ol.”', 'baran_birlikte'],
      [N, 'Baran başını sallıyor. “Ben de bilmiyorum” diyor. “İki kişi bilmezse bir şey olur belki.”', 'baran_bilmem'],
      [N, 'Günler koliler arasında geçiyor. Mutfakta annenin tabakları gazete kâğıdına sarılmış, duvarda yalnızca takvim kalmış.'],
      [N, 'Teyze mankeni sökmüyor; “O en son gider” diyor. Gülşen aynasını üç ayrı battaniyeye sarıyor, Haldun bunu her gün yeniden kontrol ediyor.'],
      [N, 'Necati Bey her akşam kapı kapı dolaşıp koli sayısını deftere yazıyor. Bu akşam senin kapında kaşlarını çatıyor: “Dün yirmi iki dedin. Ben yirmi üç sayıyorum.”'],
      [N, 'Yirmi üçüncü koli kapının dibinde, ağzı açık. İçinde annenin battaniyesinin üstünde Muhtar kıvrılmış uyuyor.']],
      soru: 'Muhtar bir koliyi kendine ayırmış. Ne yapıyorsun?',
      ipucu: 'Bu binada herkesin bir kolisi var. Bir kedinin de olabilir.',
      choices: [
        { t: 'Kolinin üstüne yaz: “Muhtar. Kırılır.”', to: 'h8', set: 'v8_koli_muhtar' },
        { t: 'Muhtar’ı kucakla, teyzeye götür.', to: 'h8', set: 'v8_koli_teyze' },
        { t: '“Yirmi iki artı bir kedi, Necati Bey.”', to: 'h8', set: 'v8_koli_espri' }] },

    h8: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Kolinin üstüne kalın kalemle yazıyorsun. Necati Bey deftere “23 (Muhtar)” diye not düşüyor. Ertesi gün Gülşen ve Haldun da kendi kolilerinden birine Muhtar’ın adını yazıyor.', 'v8_koli_muhtar'],
      [N, 'Muhtar’ı teyzeye götürüyorsun. Teyze kediyi alıp “Annenin battaniyesini biliyor” diyor. “Perşembeleri onun dizinde uyurdu.”', 'v8_koli_teyze'],
      [N, 'Necati Bey defterine bakıyor, sonra kediye. “Kedi aidat ödemiyor” diyor. Ama kalemiyle “+1” yazıyor ve gülümsüyor.', 'v8_koli_espri'],
      [N, 'Elli dokuzuncu gün. Yarın gece yarısı elektrik, su ve doğalgaz kesilecek. Ertesi sabah kamyonlar gelecek.'],
      [N, 'Tuncay Bey’in kırk sekiz saati doldu; grupta bir şey yazmadı.', 'k8_yol_tuncay'],
      [N, 'Ayaz Yapı’dan bir mail geldi: devir belgesi hazır, imza bekliyor. Bir eksik var, ama ne olduğu yazmıyor.', 'k8_yol_ayaz'],
      [N, 'Serkan bankadan yazdı: kooperatif kredisi için bir belge eksik. “Yarın akşam hallederim” diyor.', 'k8_yol_koop'],
      [N, 'Grupta Necati Bey küçük harflerle yazıyor: “yarın son gece. bahçede yemek. hayriye abla dolma yapıyor. ben de kırk yıldır saklanan bir şişeyi açacağım.”']],
      gelecek: 'Altmışıncı gün. Annenin kıyafetlerinin etiketinde iki harf var: H.H.' }
  }
};
