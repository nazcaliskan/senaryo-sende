import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 9: "Yasak Başladı"
// Mekânlar: avukat_burosu (Üsküdar), gazino (Cevdet'in kiraladığı salon), gazino_ust/gece, kuzguncuk/gece (yasak), bahce/gece, kuzguncuk_oda/gece.
// KARAKTERLER: tahsin, nuran, cevdet, murat, deniz, oguz, semih.
// Okunan: delil_zarf / delil_hayalet / delil_plan / delil_ses / delil_foto, rusvet_al, ittifak_evet, zarf_iade, meydan_anne.
// Bu bölümün bayrakları:
//   para_iade / para_sakla               (rusvet_al) baklava kutusundaki zarf
//   yayin_hepsi / yayin_resmi / yayin_yok   delilleri ne yapacaksın
//   son_gece_oguz / son_gece_deniz / son_gece_aile
// Ek (Aralık 2026): babanın bisikletli son turu (Ayten Hanım'ın fesleğeni), yasakta mavi çamaşırlar, Hayriye'nin nöbet sepeti, kepçeyi getiren tırın şoförü Selçuk.

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'avukat_burosu', bolum: 'Bölüm 9 · Yasak Başladı', on: ['nuran'], lines: [
      [N, 'Cumartesi sabahı. Üsküdar. Bir avukat bürosu. Annenin kırk yıllık müşterisi Avukat Şükrü Bey. Gözlüğü burnunun ucunda. Masasında ne topladıysan.'],
      [N, 'Bir tapu bildirimi. Cevdet’in imzası. Bostanın kiralanmasına “olumlu” görüş.', 'delil_zarf'],
      [N, 'Kırk bir hayalet seçmen. Seçim kurulunun mührüyle.', 'delil_hayalet'],
      [N, 'Bir imar taslağı fotoğrafı. Kırk sekiz daire, otopark, kaşe yeri boş.', 'delil_plan'],
      [N, 'Bir ses kaydı. Murat Bey: “Seçimden sonra bostan bizim. Cevdet kaşeyi basacak.”', 'delil_ses'],
      [N, 'Bir kedi kamerası. Gece. Bir tespih.', 'delil_foto'],
      [N, 'Şükrü Bey her şeye bakıyor. Uzun. Sonra gözlüğünü çıkarıyor.'],
      [N, 'Şükrü Bey anlatıyor: Propaganda yasağı akşam altıda başlıyor. Ondan sonra paylaşılan her şey suç duyurusuna dönebilir. Resmi yol yavaş: savcılık, seçim kurulu, haftalar. Hızlı yol tehlikeli. Hiçbir şey yapmamak... o da bir yol.'],
      ['nuran', 'Şükrü Bey, sen olsan ne yapardın?'],
      [N, 'Şükrü Bey gülümsüyor. “Ben kırk yıl avukatlık yaptım Nuran Hanım. Hiçbir zaman hiçbir şeyi müvekkilim yerine yapmadım. Ama annenin gözlemesini yerdim.”']],
      next: 'i0b' },

    i0b: { set: 'avukat_burosu', on: ['nuran'], lines: [
      [N, 'Şükrü Bey’in kedisi bir dosyanın üstünde. Dosyanın sırtında yazı: “Kuzguncuk Bostanı.” Kedi kalkmıyor. Şükrü Bey dosyayı kedinin altından çekmeye çalışmıyor. Kedinin üstünden okuyor.'],
      [N, 'Şükrü Bey dosyanın kenarını kaldırıyor. İçinde perşembe günkü dilekçe. Daktilo. Mühür. “Kurul kabul etti” diyor. “İnceleme seçimden sonra. Ama kayıtta. Kayıtta olan unutulmaz.”', 'zarf_kullan'],
      [N, 'Şükrü Bey fotokopiye bakıyor. “Zarfı sahibine vermişsiniz” diyor. “Postacı usulü. Benim kitabımda yok bu. Ama hoşuma gitti. Fotokopi de delil sayılır. Asıl sahibinde ama.”', 'zarf_iade'],
      [N, 'Şükrü Bey pencereyi açıyor. Aşağıda Üsküdar meydanı. Seçim minibüsleri, hoparlörler. Bütün sesler aynı anda. Kapatıyor.'],
      ['nuran', 'Şükrü Bey, kedinin adı ne?'],
      [N, 'Şükrü Bey gözlüğünü çıkarıyor. “Mahkeme” diyor. “Çünkü her şeye geç karar verir. Ama verdiği karar değişmez.” Annen gülüyor. Kırk yıllık müşteri, ilk kez kedinin adını soruyor.']],
      next: 'i0x' },

    i0x: { set: 'sokak', on: ['nuran'], lines: [
      [N, 'Şükrü Bey’in bürosundan çıkıyorsunuz. Üsküdar çarşısı. Cumartesi. Kalabalık. Bir balıkçı, bir kasap, bir pazarcı. Herkes bağırıyor.'],
      [N, 'Annen bir domates tezgâhında duruyor. Domateslere bakıyor. Elleriyle tartıyor. Kırk yıllık pazar alışkanlığı. “Kuzguncuk domatesi değil bunlar” diyor. “Bostanınki gibi değil.”'],
      [N, 'Pazarcı annenin yüzüne bakıyor. “Siz gözlemeci teyze değil misiniz?” diyor. “Videoda gördüm.” Bir kilo domates uzatıyor. Para almıyor.'],
      ['nuran', 'Ben aday değilim oğlum. Kocam aday.'],
      [N, 'Pazarcı: “Ben size oy verirdim. Kocanıza da veririm ama. Gözleme için.” Annen kızarıyor. Domatesleri alıyor. Yürüyor. Arkasından pazarcı bağırıyor: “Muhtar hanım! Domatesler!” Annen dönmüyor. Ama gülüyor.']],
      next: 'i0y' },

    i0y: { set: 'vapur', on: ['nuran'], tepki: [{ satir: 3, secenekler: [{ t: 'Babam efsane!', y: 1, ifade: 'kahkaha', cevap: 'Efsane değil, inatçı.' }, { t: '(telefonu tut)', y: 0 }, { t: 'Bisiklet mi şimdi?', y: -1, ifade: 'kizgin', cevap: 'Otuz sekiz yıl onunla gitti.' }] }], lines: [
      [N, 'Üsküdar’dan Beylerbeyi’ne bir motor. Annen domates poşetini kucağına almış, bir bebek gibi. Martılar poşete göz koymuş. Annen martılara bir bakış atıyor. Martılar vazgeçiyor.'],
      [N, 'Telefonun çalıyor. Baban. Hoparlörde rüzgâr sesi, bir zil sesi. Bisiklet zili. “Neredesiniz?” diyor. “Ben Kuzguncuk’u son bir kere dolaşıyorum. Yasaktan önce. Kapı kapı.”'],
      [N, '“Bisikletle mi?” diyor annen. “Postacı bisikletiyle” diyor baban. “Otuz sekiz yıl bu sokaklara mektup getirdim. Bugün de kendimi getiriyorum. Herkese tek cümle. Oy isteyen bir cümle değil. Günaydın.”'],
      ['nuran', 'Tahsin, saat on iki. Günaydın denmez öğlen. Bari iyi günler de. İnsanlar seni bunak sanacak.'],
      [N, 'Hattın öbür ucunda bir kahkaha. Bir zil daha. Arkadan bir ses: “Tahsin Abi, mektup var mı?” Baban: “Bugün yok Ayten Hanım! Yarın sandık var!” Annen telefonu kapatıyor. Gözleri motorun camında. Gülümsüyor, kimse görmesin diye.']],
      next: 'i1d' },

    i1d: { set: 'gazino', on: [], lines: [
      [N, 'Beylerbeyi. Gazinonun önü. Asma, fenerler, beyaz örtülü masalar. Kapıda bir vale. Kırmızı yelek. Kapüşon yok ama tanıyorsun. Selçuk.'],
      [N, 'Selçuk seni görüyor. Bir an donuyor. Sonra eliyle arka kapıyı gösteriyor. Mutfak kapısı. “Garsonlar oradan girer” diyor. Alçak sesle. “Önlük askıda. Mavi olan.”', 'selcuk_konus'],
      [N, 'Selçuk seni görüyor. Kaşları çatılıyor. Telsizine uzanıyor. Sonra elini indiriyor. Başka bir arabaya koşuyor. Görmemiş gibi yapıyor. Arka kapı aralık kalıyor.', 'selcuk_birak'],
      [N, 'Mutfak. Buhar, tava sesi, bağıran bir aşçı. Askıda mavi bir önlük. Giyiyorsun. Kimse bakmıyor. Bir aşçı yardımcısı sana bir tabak uzatıyor. “Dokuz numara” diyor. Dokuz numara yok daha. Salon boş.'],
      [N, 'Mutfağın kapısında kocaman bir pasta. Beş katlı. En üstünde şekerden bir figür. Bıyıklı, tespihli. Bir de şekerden bir rezidans. Palmiyeli.'],
      [N, 'Aşçı pastaya bakıyor. “Zafer pastası” diyor. “Seçimden önce yapılan zafer pastası. Kırk yıldır aşçıyım. Ben ilk defa görüyorum. Uğursuzdur.”']],
      next: 'i1' },

    i1: { set: 'gazino', on: ['cevdet', 'murat'], lines: [
      [N, 'Öğleden sonra. Beylerbeyi’nde bir gazino. “Zafer kutlaması” için hazırlık. Garsonlar masaları diziyor. Bir sahne. Bir orkestra prova yapıyor.'],
      [N, 'Kapıdan içeri süzülüyorsun. Bir garson sana bir tepsi uzatıyor. Seni garson sanıyor. Tepsiyi alıyorsun. Kılık değiştirmek bu kadar kolay.'],
      [N, 'Sahnenin önünde Cevdet ve Murat Bey. Bir masa. Bir şişe. Erken.'],
      ['murat', 'Yarın akşam bitti. Pazartesi kaşe. Salı iş makineleri. Çarşamba incir yok.'],
      ['cevdet', 'Murat Bey, bir şey söyleyeyim mi? O incirin altında ilk sigaramı içtim. On iki yaşında. Babam yakaladı, dövdü.'],
      ['murat', 'Duygusallaşma Cevdet abi. Kırk sekiz daire. Bir tanesi senin. Deniz manzaralı. İncirden daha iyi.'],
      [N, 'Murat Bey telefonunu masaya koyuyor. Ekranda bir 3D görsel. Cam, beton, havuz. Bostanın yerinde. Cevdet ekrana bakmıyor. Ekranın yansımasında incir ağacının olmadığı bir Kuzguncuk görüyor.'],
      [N, 'Cevdet tespihini sallamıyor. Kadehine bakıyor. Bir şey diyecek. Diyemiyor. Murat kadehini kaldırıyor. Cevdet kaldırıyor. Tın.'],
      [N, 'Tepsin elinde. Bir bardak düşüyor. Kırılıyor. Cevdet dönüyor. Seni görüyor. Bir saniye. İki. Sonra gözlerini kaçırıyor. Murat’a bir şey söylemiyor. Tespihini cebine koyuyor.']],
      next: 'i1b' },

    i1b: { set: 'gazino_ust', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Gazinonun üst katı. Bir balkon. Boğaz. Akşam. Cevdet orada. Yalnız. Seni çağırmış, bir garsonla. Bir kâğıt: “Balkona gel.”'],
      ['cevdet', 'Garson olmuşsun. Yakışmış.'],
      [N, 'Cevdet Boğaz’a bakıyor. Tespihi elinde, sallamıyor.'],
      ['cevdet', 'On sekiz yıl. Kaldırım yaptım, çöp yaptım, cenaze yaptım. Bir kere bile kimse teşekkür etmedi. Sonra Murat geldi. Bir daire dedi. Annemin akrabaları için. Sivas’ta yerle bir oldular, depremde. Bir daire. Ben de kaşe dedim.'],
      ['cevdet', 'Baban iyi adam. Ben iyi adam değilim. Ama kötü de değilim. Yorgunum. Bunu bil.'],
      [N, 'Cevdet tespihini sana uzatıyor. Kehribar. Annesinden kalma. Bir hediye mi, bir rüşvet mi, bir veda mı, belli değil.'],
      [N, 'Almıyorsun. Ya da alıyorsun. Cevdet tespihi balkonun korkuluğuna bırakıyor. Gidiyor.']],
      next: 'i1e' },

    i1e: { set: 'gazino_ust', mood: 'gece', on: [], lines: [
      [N, 'Balkon boş. Korkulukta tespih. Kehribar taneler akşam ışığında bal gibi. İpin bir yerinde bir boşluk. Bir tane eksik.'],
      [N, 'Aşağıda orkestra prova yapıyor. Bir şarkı. Sonra bir jingle. “Cevdet yine Cevdet.” Klarnetle. Yavaş. Bir cenaze marşı gibi çıkıyor.'],
      [N, 'Tespihe bakıyorsun. Bir hediye. Bir rüşvet. Bir veda. Bir itiraf. Annesinden kalma. Bırakılmış.', '!tane_sakla'],
      [N, 'Elin cebine gidiyor. Kehribar tane hâlâ orada. Bostanda, fenerin söndüğü yerde bulduğun tane. Aylardır cebinde. Bu ipin eksiği.', 'tane_sakla']],
      ipucu: 'Bir tespih korkulukta duruyor. Ne yaptığın, Cevdet’in yarın sandığa nasıl gideceğini değiştirebilir.',
      choices: [
        { t: 'Cebindeki taneyi ipe geçir. Düğümle. Tespihi korkulukta bırak.', to: 'i1f', set: 'tespih_tamam', guven: { oy: +1, baba: +1 }, if: 'tane_sakla' },
        { t: 'Tespihi al. Babana götür. Ne yapacağını o bilir.', to: 'i1f', set: 'tespih_al', guven: { baba: +1 } },
        { t: 'Dokunma. Korkulukta kalsın. Sahibi döner.', to: 'i1f', set: 'tespih_birak', guven: { oy: +1 } }] },

    i1f: { set: 'gazino_ust', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'İpi çözüyorsun. Taneyi geçiriyorsun. Düğüm. Otuz dört. Tamam. Tespihi korkuluğa geri koyuyorsun. Kapıdan çıkarken arkana bakıyorsun.', 'tespih_tamam'],
      [N, 'Cevdet balkona dönüyor. Unuttuğu bir şey var. Tespihi alıyor. Parmakları sayıyor. Duruyor. Bir daha sayıyor. Tamam. Yüzü değişiyor. Etrafına bakıyor. Seni göremiyor. Tespihi göğsüne bastırıyor.', 'tespih_tamam'],
      [N, 'Tespihi cebine koyuyorsun. Ağır değil. Ama ağır. Merdivende Cevdet’le karşılaşıyorsun. Cebine bakıyor. Bir şey demiyor. “Tahsin’e selam söyle” diyor. Geçiyor.', 'tespih_al'],
      [N, 'Tespihi korkulukta bırakıyorsun. Merdivende Cevdet geri geliyor. Balkona çıkıyor. Tespihi alıyor. Saymıyor bu sefer. Cebine koyuyor. Uzun uzun Boğaz’a bakıyor.', 'tespih_birak'],
      [N, 'Aşağıda orkestra jingle’ı kesiyor. Şef bağırıyor: “Neşeli çalın! Zafer bu!” Klarnet bir daha deniyor. Yine cenaze marşı.']],
      next: 'i1c' },

    i1c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Gazinodan çıkıyorsun. Garson önlüğü hâlâ üstünde. Beylerbeyi sahili. Akşam. Balıkçılar.'],
      [N, 'Bir balıkçı sana bakıyor. Önlüğe. “Gazinoda mı çalışıyorsun?” “Bir günlüğüne” diyorsun. Balıkçı gülüyor. “Cevdet’in partisi mi? Yarın akşam? Ben de davetliyim. Gitmem. Bostanda incir yerdim çocukken.”'],
      [N, 'Önlüğü çıkarıp katlıyorsun. Bir çöp kutusunun üstüne bırakıyorsun. Biri alır.'],
      [N, 'Telefonunda saat. Dört elli. Bir saat on dakika sonra yasak. Semih’ten mesaj: “İskeledeyim. Video hazır. Karar senin.”'],
      [N, 'Sahil yolu boyunca koşuyorsun. Çengelköy. Kuzguncuk. Ahşap evler. Afişler. Babanın yüzü her köşede. Bir milim bile eğri değil.']],
      next: 'i1g' },

    i1g: { set: 'kuzguncuk', mood: 'gece', on: [], lines: [
      [N, 'Kuzguncuk’un girişi. Nefes nefese. Merdivenli sokağın başında üç çocuk. Afiş ekibi. Müdür çocuk ortada. Elinde bir kâğıt. Son rapor.'],
      [N, 'Müdür çocuk raporu okuyor. “Yarın sandıklar bizim okulda. Kuzguncuk İlkokulu. Üçüncü sınıf. Bizim sınıf. Sandık bizim sıramızın üstüne konacak.”'],
      [N, 'İkinci çocuk ekliyor: “Ben sıramın altına sakız yapıştırdım. Uğurlu sakız. Tahsin amcanın oyları o sıraya düşsün diye.” Üçüncü çocuk başını sallıyor. Ciddi bir operasyon.'],
      [N, 'Müdür çocuk raporu katlıyor. Sana uzatıyor. “Beş gigabaytı aldık” diyor. “Kale direği kaldı. Kazanırsanız. Kaybederseniz de bir direk yeter.”'],
      [N, 'Raporun en altında kurşun kalemle bir satır: “Bülbül: hâlâ şüpheli. Gece bostana gidiyor. Tasması kayıtta.”'],
      [N, 'Çocuklar merdivenden koşarak çıkıyor. Biri dönüp bağırıyor: “Yasak başlamadan bir şey diyelim mi? Kepçe amca!” Sonra kaçıyorlar. Saat beş yirmi beş. Daha yasak yok.']],
      next: 'i1h' },

    i1h: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin'], tepki: [{ satir: 2, secenekler: [{ t: 'Sen kazandın bile baba.', y: 1, ifade: 'utangac', cevap: 'Daha sandık açılmadı.' }, { t: '(bisikleti tut)', y: 0 }, { t: 'Yorulmuşsun ama.', y: -1, ifade: 'kizgin', cevap: 'Postacı yorulmaz.' }] }], lines: [
      [N, 'Bakkalın köşesinde bir zil sesi. Baban. Postacı bisikletinin üstünde, ter içinde. Kravatı gevşek. Sepette bir sürü şey: bir kavanoz reçel, iki paket kurabiye, bir saksı fesleğen. “Kapı kapı dolaştım” diyor. “Oy istemedim. Bunları verdiler.”'],
      [N, 'Baban bisikletten iniyor. Dizleri çatırdıyor. Sepetteki fesleğeni sana uzatıyor. “Bunu Ayten Hanım verdi. Kocası yirmi yıl önce öldü. Mektuplarını ben getirirdim. Bir tanesini getirmedim. Kötü haberdi. Ertesi gün getirdim. Bir gün fazla mutlu olsun diye.”'],
      ['tahsin', 'Bugün bana o günü hatırlattı. “Bir gün fazla mutlu ettin beni Tahsin” dedi. Oy verecek mi bilmiyorum. Sormadım. Fesleğeni verdi. Bu da bir oy sayılır.'],
      [N, 'Saat beş kırk. Baban saatine bakıyor. Eski, kayışı yıpranmış bir saat. PTT’nin otuzuncu yıl hediyesi. “Yirmi dakika” diyor. “Bir kapı daha var.” Bakkalın kapısına bakıyor. Cevdet’in kapısına.'],
      [N, 'Baban bisikletini duvara yaslıyor. Bakkala yürümüyor. Duruyor. Bir süre kapıya bakıyor. Sonra geri dönüyor. “Yarın” diyor. “Mektupla. Usulüyle.” Bisikleti alıp yokuşu yürüyerek çıkıyor.']],
      next: 'i2' },

    i2: { set: 'kuzguncuk', mood: 'gece', on: ['semih'], lines: [
      [N, 'Akşam beş buçuk. Kuzguncuk. Yarım saat sonra yasak. Afişler duvarlarda son kez. Babanın yüzü, Cevdet’in yüzü, Deniz’in QR kodu.'],
      [N, 'Baklava kutusu odanda. Zarf hâlâ baklavaların altında. Açmadın.', 'rusvet_al'],
      [N, 'Semih yanında. Telefonu elinde. Bir taslak hazır. Bütün deliller, bir video. Kırk bir hayalet, tapu, ses, kedi, plan. Başlık: “Kuzguncuk’un Gerçeği.” Gönder tuşu bir dokunuş uzakta.'],
      ['semih', 'Yirmi dakika. Atarsak yarın bütün mahalle sandığa öfkeyle gider. Atmazsak... Cevdet kazanır. Hayaletlerle.'],
      [N, 'Telefonun cebinde. Şükrü Bey’in sözleri kafanda. Babanın sesi kafanda: “Usulüyle.”']],
      ipucu: 'Yasağa yirmi dakika var. Hızlı mı, usulle mi, yoksa hiç mi? Yarın sabah sandığa giden mahalle bu kararı taşıyacak.',
      choices: [
        { t: '“Gönder. Hepsini. Şimdi.”', to: 'i2b', set: 'yayin_hepsi', guven: { oy: +2, baba: -1 } },
        { t: '“Atmıyoruz. Pazartesi savcılığa. Şükrü Bey’le. Usulüyle.”', to: 'i2b', set: 'yayin_resmi', guven: { baba: +2 } },
        { t: '“Sil. Babam kendi yüzüyle kazansın ya da kaybetsin.”', to: 'i2b', set: 'yayin_yok', guven: { baba: +1, oy: -1 } }] },

    i2b: { set: 'kuzguncuk', mood: 'gece', on: ['semih', 'nuran'], lines: [
      [N, 'Semih basıyor. Saat beş elli üç. Video gidiyor. Bir dakikada on bin. On dakikada yüz bin. Saat altı. Yasak. Video dönüyor, dönüyor. Bütün Kuzguncuk telefonuna bakıyor.', 'yayin_hepsi'],
      [N, 'Semih videoyu taslaklara kaydediyor. Silmiyor. “Pazartesi” diyor. “Pazartesi bütün Türkiye görür. Ama usulüyle.” Saat altı. Yasak. Duvarlardaki afişler son kez.', 'yayin_resmi'],
      [N, 'Semih bir süre ekrana bakıyor. Sonra siliyor. “Abi, ilk defa bir video sildim” diyor. “Bir milyon izlenirdi. Ama tamam.” Saat altı. Yasak.', 'yayin_yok'],
      [N, 'Baklava kutusunu alıp Murat Bey’in ofisine kuryeyle gönderiyorsun. Zarf açılmadan. Bir not: “Annemin baklavası daha iyi.”', 'para_iade'],
      [N, 'Annen kapıda. Elinde bir tepsi. Gözleme değil. Kurabiye. Yasaktan sonra propaganda yok. Ama kurabiye propaganda sayılmaz. “Komşuya kurabiye götürmek kanunda yok” diyor.']],
      route: [['rusvet_al', 'i2c'], ['', 'i2e']] },

    i2c: { set: 'kuzguncuk_oda', mood: 'gece', on: [], lines: [
      [N, 'Kutudan fıstık ve şerbet kokusu yükseliyor. Bir arı pencereden giriyor. Kutunun üstünde dönüyor. Sana bakıyor. Sonra zarfa. Bir arı bile rüşvetin farkında.'],
      [N, 'Annenin sesi aşağıdan geliyor. “Baklava mı var? Kimden?” Cevap vermiyorsun. Annen merdivenleri çıkmıyor. Ama sesini kesiyor. Annen bir şey sezince susar.'],
      [N, 'Odanda. Baklava kutusu masada. Kapağı açık. Fıstıklar. Zarfın köşesi baklavaların arasından görünüyor.'],
      [N, 'Bir iş teklifi. Üç kat maaş. Bir zarf. Babanın kampanyası yarın. Bu kutu bu evde kaldıkça bir şey değişiyor. Senin içinde.']],
      ipucu: 'Bir kutu, bir zarf, bir gece. Yarın sandık. Bu kutu evde kalırsa sen de bir parça değişirsin.',
      choices: [
        { t: 'Kutuyu kapat. Kuryeyle Murat Bey’e geri gönder. Bir notla.', to: 'i2e', set: 'para_iade', guven: { baba: +1 } },
        { t: 'Kutuyu dolaba koy. Yarın düşünürsün.', to: 'i2e', set: 'para_sakla', guven: { oy: -1 } }] },

    i2e: { set: 'kuzguncuk', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Saat altı. Yasak başladı. Cevdet’in minibüsü sokağın başında duruyor. Hoparlörler sustu. Şoför camdan sarkmış, simit yiyor. On sekiz yıldır ilk defa sessiz.'],
      [N, 'Mahalle grubu sessiz. Bir dakika. İki. Sonra Hayriye Teyze bir kedi çıkartması atıyor. Sonra Hamdi bir kedi. Sonra Rıza bir kedi. Yasak var. Herkes kedi atıyor.'],
      [N, 'Bakkalın önünde kalabalık. Telefonlar havada. Videoyu izliyorlar. Biri bağırıyor: “Cevdet! Kırk bir hayalet!” Kepenk inik. Üst katta ışık yok.', 'yayin_hepsi'],
      [N, 'Bir polis aracı geliyor. Yavaşça. Kalabalığa bakıyor. Yaşlı polis camdan sesleniyor. Bostandaki gece polisi. “Yasak var, dağılın. Yarın sandıkta konuşursunuz.” Kalabalık dağılıyor. Yavaş.', 'yayin_hepsi'],
      [N, 'Bakkalın önü boş. Kepenk yarıya kadar. Cevdet içeride, tezgâhta. Veresiye defterini açmış. Sayfa sayfa. Bir şey siliyor. Bir şey yazıyor.', '!yayin_hepsi'],
      [N, 'Hayriye Teyze penceresinden bütün sokağa sesleniyor. “Bu sokakta seçim konuşmak yasak! Kanun değil, ben yasakladım! Sadece kedi konuşulur!”'],
      [N, 'Sokağın sonunda, bostanın tel örgüsünün yanında, karanlıkta bir şey. Büyük. Örtülü. Örtünün altından sarı bir metal. Bir paletli tekerlek. Bir iş makinesi. Bir kepçe.'],
      ['semih', 'Kepçe amcaya karşı kepçe. Salı demişlerdi. Cumartesiden getirmişler. Park etmiş, bekliyor.'],
      [N, 'Hayriye Teyze de görüyor. Pencerede duruyor. Bülbül kucağında. Bir şey demiyor. Bu sefer hiçbir şey demiyor. Pencereyi kapatıyor.']],
      next: 'i2g' },

    i2g: { set: 'kuzguncuk', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Yasağın ilk saati. Kuzguncuk sessiz. Ama sessizliğin içinde bir şey var. Balkonlarda çamaşır ipleri. Hepsinde aynı renk. Mavi. Babanın afişlerinin rengi. Kimse bir şey söylemiyor. Çamaşırlar söylüyor.'],
      [N, 'Semih bir balkona bakıyor, sonra bir tane daha. “Abi bu propaganda mı?” diyor. “Çamaşır” diyorsun. “Mavi çamaşır.” Semih telefonunu çıkarıyor, fotoğraf çekiyor, sonra vazgeçiyor. “Bunu bile paylaşamam” diyor. “Yasak.”'],
      [N, 'Hayriye Teyze penceresini yeniden açıyor. Elinde bir sepet. Bir iple aşağı sarkıtıyor. Sepetin içinde bir termos, iki bardak, bir de not: “Nöbetçilere. Kepçe gitmeden kimse yatmasın.”'],
      ['hayriye', 'Ben kırk yıldır bu pencereden her şeyi gördüm. Düğün, cenaze, kavga, bir de bir hırsız. Kepçe görmedim. Kepçe görmek istemiyorum. Siz de uyumayın.'],
      [N, 'Sokağın başından bir zabıta aracı geçiyor. Yavaş. Mavi çamaşırlara bakıyor. Zabıta camı indiriyor, bir şey diyecek gibi oluyor. Sonra kendi balkonuna bakıyor. Onun da ipinde mavi bir gömlek. Camı kapatıp gidiyor.']],
      next: 'i2f' },

    i2f: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      [N, 'Eve uğruyorsun. Mutfak masası. Baban bir mektup yazıyor. Dolmakalemle. Kâğıt annenin çeyiz sandığından. Kenarı dantelli.'],
      ['nuran', 'Tahsin! Yasak başladı. Mektup da propaganda.'],
      ['tahsin', 'Propaganda değil. Mektup. Otuz sekiz yıl başkalarının mektubunu taşıdım. Bir kere de ben yazayım.'],
      [N, 'Baban yazmaya devam ediyor. Yavaş. Her harf bir pul gibi düz. Zarfın üstüne adres yazıyor. “Cevdet Market. Kuzguncuk. Elden.”'],
      [N, 'Baban zarfı kapatıyor. Dilini zarfın kenarına sürmüyor. Bir sünger, bir kâse su. Postacı usulü. Zarfı yeleğinin iç cebine koyuyor.', 'tespih_al'],
      [N, 'Masaya tespihi bırakıyorsun. Baban tespihe bakıyor. Eline almıyor. Zarfı açıyor. Bir satır ekliyor. Kapatıyor. Tespihi zarfın yanına koyuyor. “İkisi birlikte gidecek” diyor.', 'tespih_al'],
      [N, 'Baban zarfı kapatıyor. Sünger, kâse su. Postacı usulü. Zarfı yeleğinin iç cebine koyuyor. Yarın. Sandıktan sonra.', '!tespih_al'],
      ['tahsin', 'Kazanırsam da vereceğim, kaybedersem de. Mektup sonuca bakmaz.']],
      next: 'i3' },

    i3: { set: 'bahce', mood: 'gece', on: ['oguz', 'deniz'], lines: [
      [N, 'Gece. Bostan. Tel örgüde Oğuz’un tabelası: “1904 · Halkındır.” Biri sökmemiş. Hâlâ orada.'],
      [N, 'İncirin dibinde Oğuz. Bir fener. Yatmıyor. Nöbet tutuyor. “Salı iş makineleri gelirse önce beni ezsinler” diyor.'],
      [N, 'Tel örgünün dışında Deniz. Bir termos. İki bardak. “Ben de nöbete geldim” diyor. “Kafeyi kapattım. Yatırımcı Murat’mış zaten. Kirayı ödemem. Bırakıyorum.”'],
      [N, 'Oğuz Deniz’e bakıyor. Deniz Oğuz’a. Sonra ikisi de sana. Bir bostan, bir incir, bir son gece.'],
      [N, 'Deniz termosu tel örgünün bir deliğinden içeri uzatıyor. Oğuz bir an bakıyor. Sonra alıyor. Bir yudum. “Ihlamur” diyor. “Annenin mi?” Deniz başını sallıyor. “Annem sana selam söyledi. Bostan kalırsa domates istiyor.” Oğuz ilk defa gülüyor.'],
      [N, 'Bostanın içinde bir şey kıpırdıyor. Bir kirpi. Domates sırasının arasından çıkıyor, fenerin ışığına bakıyor, geri dönüyor. “Bostanın en eski sakini” diyor Oğuz. “Kepçe gelirse ilk o gider. Nereye gideceğini bilmez.”'],
      [N, 'Evde baban kravatını ütülüyor. Seçimden önceki son gece. Annen yanında.']],
      ipucu: 'Son gece. Kimin yanında olduğun, yarın sandıktan sonra kimin yanında duracağını belirleyebilir.',
      choices: [
        { t: 'Tel örgünün deliğinden geç. Oğuz’un yanına, incirin dibine.', to: 'i3c', set: 'son_gece_oguz', guven: { oguz: +2 } },
        { t: 'Deniz’in termosundan bir bardak al. Onunla tel örgünün dışında, bankta.', to: 'i3c', set: 'son_gece_deniz', guven: { deniz: +2 } },
        { t: 'İkisine iyi geceler de. Eve, babanın kravatına.', to: 'i3c', set: 'son_gece_aile', guven: { baba: +1, anne: +1 } }] },

    i3c: { set: 'bahce', mood: 'gece', on: ['oguz?son_gece_oguz', 'deniz?son_gece_deniz'], lines: [
      [N, 'Oğuz bir zincir gösteriyor. Bisiklet zinciri, bir de asma kilit. “Salı gelirlerse kendimi incire bağlarım” diyor. “Anahtarı sana veririm. Sen de kaybedersin.”', 'son_gece_oguz'],
      [N, 'Anahtarı avucuna bırakıyor. Küçük, pirinç. Avucunu kapatıyor. Kendi eliyle. Bir an fazla tutuyor.', 'son_gece_oguz'],
      [N, 'Deniz telefonunu kapatıyor. Tamamen. Ekran kararıyor. “Üç yüz bin kişi” diyor. “Bu gece hiçbiri yok. Bir termos var, bir bank var. Bir de sen.”', 'son_gece_deniz'],
      [N, 'Deniz sana bir bardak ıhlamur uzatıyor. Bardağın kenarında bir ruj izi. Kendisinin. Fark ediyor. Bardağı çeviriyor. “Öbür taraftan iç” diyor. Gülüyor.', 'son_gece_deniz'],
      [N, 'Bostandan çıkarken tel örgüye bakıyorsun. Oğuz incirin dibinde, Deniz bankta. Aralarında on metre ve bir tel örgü. Biri fener tutuyor, biri termos.', 'son_gece_aile'],
      [N, 'Sokağın sonunda örtülü kepçe. Rüzgâr örtünün ucunu kaldırıyor. Sarı metal. Ay ışığında bir dişli kova. Bekliyor.']],
      next: 'i3b' },

    i3b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'İncirin dibi. Oğuz’un yanı. Toprak soğuk. Oğuz fenerini kapatıyor. Yıldızlar. Kuzguncuk’ta yıldız görünmez. Bu gece görünüyor. Oğuz bir şey söylemiyor. Elini toprağa koyuyor. Senin elinin yanına.', 'son_gece_oguz'],
      [N, 'Bank. Deniz’in termosu. Ihlamur. Deniz omzunu omzuna yaslıyor. “Yarın ne olursa” diyor. “Ben bu mahalleye geç geldim ama erken gitmeyeceğim.”', 'son_gece_deniz'],
      [N, 'Eve dönüyorsun. Mutfak. Baban ütünün başında. Kravat. 1994. Annen yanında, bir bardak çay. Kaçak.', 'son_gece_aile'],
      [N, 'Telefonun titriyor. Mahalle grubu. Hayriye Teyze bir fotoğraf atmış. Sokağın sonundaki örtülü kepçe. Örtünün üstüne biri bir çamaşır mandalı ile bir kâğıt tutturmuş. Mavi kâğıt. Üstünde tek kelime: “Salı?” Altına kırk bir soru işareti.'],
      [N, 'Semih’ten bir mesaj: “Abi kepçeyi buraya getiren tırın şoförü Selçuk’muş. Bakkalın üstündeki. Ben gördüm, örtüyü o çekti. Sonra bir sigara yaktı, ağladı. Kimseye söyleme.”'],
      [N, 'Gece yarısı. Baban kravatını sandalyenin üstüne asmış. Yanına defterini koymuş. Lastikli. Yarın sandığa defterle gidecek. Neden, bilmiyor.'],
      ['tahsin', 'Otuz sekiz yıl her sabah altıda kalktım. Yarın da kalkacağım. Ama bu sefer bir mektup götürmeyeceğim. Bir mektup bırakacağım. Bir sandığa.'],
      ['nuran', 'Uyu Tahsin. Tansiyonun.'],
      [N, 'Baban uyumuyor. Pencereden bostana bakıyor. İncirin üstünde ay. Sokakta bir kedi. Bülbül. Tasması yanıp sönüyor. Kırmızı. Kayıtta.']],
      gelecek: 'Final: sandık. Kuzguncuk İlkokulu’nda üç sandık, bir sayım, bir hayalet listesi, bir zafer kutlaması ve bir incir ağacının kaderi.' }
  }
};
