import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 6: "Sesli Mesaj"
// Salonun battığı sabah. Selin'in eski odasında üst raftaki kutu tam inecekken telefon çalar: baban fırında elini
// yakmıştır. Fırının önü, acil servis, bütün ailenin bekleme sandalyelerinde geçen bir gece. Anneannenin gözleri
// hastanede ortaya çıkar. Gece yarısı oyuncu birine kaydettiği sesli mesajı yanlışlıkla Karacalar Resmi'ye atar.
// Bu sefer yanlış gruba yazan sensin.
//
// EV SAHNESİ NOTU: Selin'in eski odası şimdilik 'oda' ile.
// FIRIN NOTU: fırının önü 'sokak' (sabah).
// Mekânlar: oda, sokak, hastane.
// Anlatıcı ağzından: Rıza Usta, acil servis doktoru Dr. Nesrin, hemşire.
// Önceki bölümlerden okunan bayraklar: mektup_sor, mektup_sus, mektup_ege, sabah_firin, sabah_selin, sabah_yalniz,
//   oy_kemal, oy_baba, kemal_babaya, firin, baba_kizgin, v_alaz_dans, v_alaz_foto, v_ege_sarki, ege_kal, ege_anneanne,
//   okuma_sir, okuma_anne, okuma_ders, tdayi_borc, tdayi_sor, cevap_alaz, alaz_firin_davet, gurultu_arda, arda_ifsa.
// Bu bölümün bayrakları:
//   kutu_yanimda / kutu_birak / kutu_selin       telefon çaldığında kutu
//   araba_ben / araba_anne / araba_kemal         babanı hastaneye kim götürdü
//   firin_ac / firin_arda / firin_kapat          babanın ricası: yarın sabah fırın (10. bölüm okur)
//   bekle_ege / bekle_alaz / bekle_selin         bekleme sandalyesinde kimin yanına oturdun
//   baba_hata_yok / baba_guzel_hata / baba_anneyle  babanın sorusu: "Hata mı yaptım?" (10. bölüm okur)
//   ameliyat_simdi / ameliyat_sonra / ameliyat_kendi   anneannenin gözü
//   ses_ege / ses_alaz / ses_selin               sesli mesajı kime kaydettin (yanlışlıkla gruba düştü; 7-10 okur)
//   ses_sil / ses_cik / ses_sahiplen             ilk tepki
//   yuz_acik / yuz_saka / yuz_bekle              mesajın sahibiyle yüz yüze
//   kutu_bugece / kutu_yarin / kutu_ege          kutu ne zaman açılacak (7. bölüm okur)

export const cast = {};

export const bolum6 = {
  start: 'f0',
  nodes: {
    f0: { set: 'oda', bolum: 'Bölüm 6 · Sesli Mesaj', on: ['selin'], lines: [
      [N, 'Pazar sabahı, onu çeyrek geçe, Selin’in eski odasında bir merdivenin üçüncü basamağındasın ve elin üst raftaki kutuya değiyor. Kutunun üstünde Selin’in el yazısı: Üniversite. Notlar. Dokunma.'],
      [N, 'Oda Selin’in odasıydı; on yıl önce. Şimdi annenin depo dediği oda. Koliler, eski bir koşu bandı, üstüne asılmış kışlık montlar, duvarda Selin’in lise mezuniyet fotoğrafı. Fotoğrafta Selin gülmüyor. Selin hiçbir fotoğrafta gülmüyor; Alaz’ınkiler hariç.'],
      [N, 'Duvarın bir köşesinde hâlâ Selin’in lise yıllarından bir takvim. Her günün üstünde bir çarpı. Son çarpı haziranın ortasında; Selin’in üniversiteye gittiği gün. Ondan sonra kimse çarpı atmamış. Takvim orada, Selin’in ayrıldığı günde duruyor. Anneannenin alt katındaki takvim gibi.'],
      [N, 'Pencerenin pervazında kurumuş bir kaktüs. Selin’in. Selin kaktüsü bile sulamayı tabloya yazardı. Taşınınca tablo gitmiş, kaktüs kalmış.'],
      [N, 'Selin kapının eşiğinde duruyor. İçeri girmiyor. Kollarını kavuşturmuş, bir eliyle öbür kolunun dirseğini tutuyor. Gözleri kızarmış ama kuru. Bu sabah salonun battığını öğrendi. Bu sabah bu kutuyu sana göstermeye karar verdi. İkisi aynı sabah.'],
      [N, 'Dün gece ona yazmıştın: “Gördüm. Önizlemede. Konuşalım.” Selin “Yarın” demişti. Sonra “Lütfen.” Şimdi yarın oldu. Selin lütfen demiyor; yalnızca rafı gösteriyor.', 'mektup_sor'],
      [N, 'Dün gece ona yalnızca bir kalp atmıştın. Selin de bir kalp. İki kalp. Selin bu sabah kapını çalıp “Gel” dedi, başka bir şey demeden. Kalpler bazen bir randevudur.', 'mektup_sus'],
      [N, 'Dün gece Ege’ye sormuştun. Ege “Vermedi, değil mi?” diye yazmıştı. Selin bunu bilmiyor. Ya da biliyor; Ege ona da yazmış olabilir. Selin’in yüzünde bir şey var, bir hesaplaşmaya hazır birinin yüzü.', 'mektup_ege'],
      [N, 'Sabah dörtte fırındaydın. Ellerinde hâlâ hamurun kokusu. Kutuya uzanan parmakların unlu. Selin bunu görüp bir an gülümsüyor; sonra gülümsemesini geri alıyor.', 'sabah_firin'],
      [N, 'Sabah Selin’in kapısının koluna babanın simidini asmıştın. Selin simidi bu sabah getirdi; yarısı yenmiş, öbür yarısı peçeteye sarılı, elinde. “Sana” diyor. “Kalanı.”', 'sabah_selin'],
      [N, 'Sabah sahildeydin. Bir balıkçı sana bir şey söyledi, hatırlamıyorsun ne. Ama denizin kokusu hâlâ montunda. Selin montuna bakıp “Sahil” diyor. Selin her şeyi koklar.', 'sabah_yalniz'],
      ['selin', 'İndir. Aç. Ben bakamam. Açtığında ben burada olacağım ama bakamam. İçinde ne olduğunu biliyorum. Yedi yıldır biliyorum.'],
      [N, 'Selin bunu söylerken kapının pervazını tırnağıyla kazıyor. Pervazda eski bir boy çizgisi var; annen her doğum gününde Selin’in boyunu oraya çizermiş. En üstteki çizgi on yedi yaş. Selin tırnağını o çizginin üstünde gezdiriyor.'],
      [N, 'Merdivenin basamağı ayağının altında gıcırdıyor. Bu merdiveni Selin bu odaya taşındığında baban almıştı; kitaplığa yetişsin diye. Selin hiç kullanmamıştı. Üst rafa kendisi tırmanırdı.'],
      [N, 'Kutunun kenarını tutuyorsun. Ağır değil. Karton yumuşamış; köşeleri ezilmiş. Üstünde ince bir toz tabakası, parmağının izi kalıyor. Kutuyu kendine doğru çekiyorsun. Kutu raftan kayıyor.'],
      [N, 'Tam o anda telefonun çalıyor. Mesaj değil. Arama. Selin’inki de çalıyor. İki telefon aynı anda, iki ayrı cepte. Ekranda aynı isim: Baba. Baban hiç aramaz. Baban sesli mesaj bile atmaz.'],
      [N, 'Açıyorsun. Babanın sesi değil. Yaşlı, hırıltılı, korkmuş bir ses. Rıza Usta. “Evladım, baban elini yaktı. Fırının kapağı. Kötü. Gelin. Ben ambulans çağırdım, gelmedi. Gelin.” Sonra telefon kapanıyor.'],
      [N, 'Selin kapının eşiğinde bembeyaz. Telefonu elinden kayıp parkeye düşüyor; ekranı yukarı bakıyor, “Baba” yazısı hâlâ yanıp sönüyor. Kutu kollarının arasında, merdivenin üçüncü basamağında. Kutunun içinde bir şey kayıyor; bir zarf, bir kâğıdın sesi. Ne yapacaksın?']],
      ipucu: 'Yedi yıllık bir kutu ile bir babanın eli. Kutuyu yanına almak, bırakmak ya da ablana vermek; bu gece kutunun kimin elinde olacağını belirler.',
      choices: [
        { t: 'Kutuyu koltuğunun altına al. Koş.', to: 'f1', set: 'kutu_yanimda', toast: 'Kutu kolunun altında, merdivenleri ikişer ikişer.' },
        { t: 'Kutuyu yere bırak. Koş.', to: 'f1', set: 'kutu_birak', toast: 'Kutu koşu bandının yanında kaldı.' },
        { t: 'Kutuyu Selin’in kucağına ver: “Bunu sen getir.”', to: 'f1', set: 'kutu_selin', guven: { selin: +1 }, toast: 'Selin kutuyu göğsüne bastırdı.' }] },

    f1: { set: 'sokak', on: ['baba', 'kemal'], lines: [
      [N, 'Kutuyu koltuğunun altına alıp merdivenleri ikişer ikişer iniyorsun. Kutu her basamakta kayıyor; içindeki zarf her basamakta bir kez daha sesini çıkarıyor. Selin arkanda, kutuya bakmıyor.', 'kutu_yanimda'],
      [N, 'Kutuyu yere, koşu bandının yanına bırakıyorsun. Kapağı yarı açık kalıyor. Selin bir saniye duruyor, kutuya bakıyor, sonra kapıyı çekip arkandan koşuyor. Oda boş. Kutu açık.', 'kutu_birak'],
      [N, 'Kutuyu Selin’in kucağına veriyorsun. Selin kutuyu göğsüne bastırıyor; bir bebek gibi, bir kalkan gibi. Merdivenleri kutuyla iniyor. Yedi yıldır taşıdığı şeyi yedi kat daha ağır taşıyor.', 'kutu_selin'],
      [N, 'Fırının sokağı. Pazar sabahı; sokak boş, kepenkler kapalı, bir tek Karaca Fırını’nın kepengi açık. Önünde küçük bir kalabalık: simitçi, bakkal, iki komşu, bir kedi. Ortada Rıza Usta, elleri titriyor.'],
      [N, 'Fırının içinden yanık ekmek kokusu geliyor. İkinci tepsi fırında kalmış; kimse çıkarmamış. Kara dumanın ince bir şeridi kepengin altından sokağa sızıyor. Simitçi içeri girip tepsiyi çıkarıyor, kaldırıma koyuyor. Kırk ekmek, kömür.'],
      [N, 'Baban kaldırımda, bir tabureye oturmuş. Sağ eli ıslak bir havluya sarılı. Havlunun üstünden bir buz torbası. Yüzü bembeyaz ama gözleri sakin. Seni görünce gülümsemeye çalışıyor. “Bir şey yok” diyor. “Fırın kapağı. Yaşlandı. Ben de.”'],
      [N, 'Önlüğü hâlâ belinde. Dedenin adı, Zafer, nakışlı, un içinde. Önlüğün bir köşesi yanmış; kahverengi, kıvrık bir kenar. Rıza Usta önlüğe bakıp bakıp gözlerini siliyor.'],
      [N, 'Rıza Usta anlatıyor: Baban sabahın ikinci tepsisini çıkarırken kapak oynamış, eli kapağın kenarına yapışmış. Rıza Usta elini suya sokmuş, havluya sarmış, ambulansı aramış. Ambulans Pazar sabahı yoğunmuş; yirmi dakika demişler.'],
      [N, 'Bu sabah dörtte bu fırındaydın. Bu kapağı sen de açtın. Kapağın menteşesi gıcırdıyordu; Rıza Usta “yağlarız” demişti. Yağlamadılar. Kimse yağlamadı.', 'sabah_firin'],
      [N, 'Sokağın başından bir korna. Gri, eski, temiz bir araba. Direksiyonda Kemal Bey. Şapkası başında, pijamasının üstüne ceket giymiş. Arabayı kaldırıma yanaştırıp iniyor. “Bin Nihat” diyor. “Ambulans beklenmez.”'],
      [N, 'Kemal Bey’in arabası. On iki yıl önce otopark yeri için kavga edilen araba. Kemal Bey arabasını o yerden çekmiş, sonra kimse o yere park etmemişti; yalnızca kapıcının damadı. Araba on iki yıldır sokağın öbür ucunda duruyordu. Bu sabah ilk kez babanın önüne geldi.'],
      [N, 'Kemal Bey ile baban un çuvallarının üstünde çay içmişti; o sabah iki adam birbirine kırk yıllık bir borcu anlatmıştı. Bu sabah Kemal Bey babanın koluna giriyor, sormadan.', 'oy_kemal'],
      [N, 'Kemal Bey baban yönetici seçilince elini sıkıp “Tebrik ederim” demişti. Bu sabah babanın önünde duruyor, şapkasını çıkarıyor. “Yöneticimizi hastaneye götürmek benim görevim” diyor. Gülmüyor. Ciddi.', 'oy_baba'],
      [N, 'Annen sokağın başında beliriyor; terlikle, saçı başörtüsünün altından taşmış. Koşuyor. Annen koşmaz. Annen koşunca bütün sokak susar.'],
      [N, 'Annen babanın önünde duruyor. Sargıya bakıyor, babanın yüzüne bakıyor. Bir şey söylemeden önlüğün bağcıklarını çözüyor, önlüğü babanın belinden alıp katlıyor ve koltuğunun altına sıkıştırıyor. Yanık köşe dışarıda kalıyor.'],
      [N, 'Arabanın arka kapısı açık. Ön koltuk açık. Kemal Bey direksiyonda bekliyor. Baban kalkıyor; bir eli havluda, öbürü Rıza Usta’nın omzunda. Arabada babanın yanına bir kişi daha sığar. Kim binecek?']],
      ipucu: 'Bir arabada iki eski düşman, bir yanık el ve bir boş koltuk. O koltukta kim oturursa, yolda o konuşma yapılacak.',
      choices: [
        { t: 'Sen bin. Babanın elini tut.', to: 'f2', set: 'araba_ben', toast: 'Baban sağlam eliyle elini sıktı.' },
        { t: 'Annene yer aç: “Anne, sen bin.”', to: 'f2', set: 'araba_anne', guven: { selin: +1 }, toast: 'Annen arabaya bindi. Kapıyı sen kapattın.' },
        { t: 'Kemal Bey’e başını salla. Babanla baş başa gitsinler.', to: 'f2', set: 'araba_kemal', toast: 'Kemal Bey arabayı yavaşça çekti.' }] },

    f2: { set: 'hastane', on: ['baba', 'anne', 'arda'], lines: [
      [N, 'Arabaya biniyorsun. Baban sağlam eliyle elini sıkıyor. Yol boyunca kimse konuşmuyor; yalnızca Kemal Bey, her kırmızı ışıkta, “Az kaldı Nihat” diyor. Beş kırmızı ışık. Beş kez “Az kaldı.” Babanın eli her seferinde biraz daha gevşiyor.', 'araba_ben'],
      [N, 'Annen arabaya biniyor. Kapıyı sen kapatıyorsun. Arabanın camından babanın elini annenin elinin içinde görüyorsun; yanık eli değil, öbürü. Annen babanın unlu bıyığını siliyor. Araba gidiyor. Sen sokakta, Rıza Usta’nın yanında kalıyorsun.', 'araba_anne'],
      [N, 'Kemal Bey arabayı yavaşça çekiyor. Arkadan bakıyorsun: iki adam, ön koltukta yan yana. Kemal Bey bir şey söylüyor, baban gülüyor; acı içinde gülüyor. Sonra baban bir şey söylüyor, Kemal Bey başını sallıyor. On iki yıl bir arabanın içinde iki sokakta kapanıyor.', 'araba_kemal'],
      [N, 'Acil servis. Floresan ışık, biri titriyor. Mavi plastik sandalyeler, birbirine kenetli. Hemşire bankosunda bir monitör, bir saksı, bir de üstünde “Lütfen sessiz olunuz” yazan bir kâğıt. Kâğıdın köşesi kıvrılmış.'],
      [N, 'Bekleme salonunun köşesinde bir çay makinesi. Üstünde “Bozuk” yazıyor; biri “Bozuk” yazısının altına “Gerçekten” yazmış, bir başkası onun altına “Çalışıyor, vurun” yazmış. Bir adam vuruyor. Makine çalışıyor. Bir bardak sıcak su veriyor; çay değil.'],
      [N, 'Baban içeride. İkinci derece yanık; doktor öyle dedi. Dr. Nesrin. Genç, yorgun, gözlüklü. “Pansuman, birkaç gün. Ama fırın yok bir süre” dedi. Baban “Ne kadar?” diye sordu. Doktor “Bir ay” dedi. Babanın yüzünden bir şey geçti; yanığın acısından ağır.'],
      [N, 'Bekleme salonu dolmaya başlıyor. Önce Arda, kulaklığı boynunda, yüzü bembeyaz. Arkasından Defne, Arda’nın montunu taşıyor; Arda montunu unutmuş. Kemal Bey arabayı park edip geliyor; kızını Arda’nın yanında görüyor ve bu sefer hiçbir şey demiyor. Yalnızca sandalyeye oturuyor.'],
      [N, 'Arda babasının yanına gidip duruyor. Ne yapacağını bilmiyor. Sonra kulaklığını boynundan çıkarıp babanın boynuna takıyor. Baban şaşkın. Arda telefonundan bir şey açıyor. Kulaklıktan, çok hafif, bir futbol maçının özeti. Babanın takımı. Geçen haftaki maç, kazandıkları. Baban gülüyor.'],
      [N, 'Defne Arda’nın arkasında duruyor. Babana bir şey uzatıyor: bir kese kâğıdı, içinde iki simit. “Fırınınızdan değil” diyor, “Kusura bakmayın. Sizinki kapalıydı.” Baban simidi alıyor. “Kayalar’ın kızı” diyor. Bir soru değil. Bir kabul.'],
      [N, 'Kemal Bey Arda’yı ve Defne’yi apartman toplantısında yan yana görmüştü; o gece şapkası elinden düşmüştü. Bu sabah şapkasını kendi eliyle Arda’nın yanındaki boş sandalyeye koyuyor. Bir yer ayırır gibi.', 'gurultu_arda'],
      [N, 'Selin ile Onur geliyor. Onur’un elinde bir poşet: yanık merhemi, gazlı bez, bir paket bisküvi. “Efendim, ben veterinerim ama yanık yanıktır efendim” diyor. Dr. Nesrin ona bir bakış atıyor. Onur poşeti bankoya bırakıp geri çekiliyor.'],
      [N, 'Selin’in kucağında kutu. Selin kutuyu dizlerine koyup oturuyor ve bütün sabah bir kez bile bırakmıyor. Hemşire kutuya bakıyor, bir şey soracak oluyor, Selin’in yüzüne bakıp vazgeçiyor.', 'kutu_selin'],
      [N, 'Kutu senin kolunun altında. Mavi plastik sandalyeye oturuyorsun, kutuyu yanındaki sandalyeye koyuyorsun. Bir yer kaplıyor. Kimse oraya oturmuyor. Selin kutuya bakmıyor.', 'kutu_yanimda'],
      [N, 'Baban pansumandan çıkıyor. Eli bembeyaz bir sargı, bir boks eldiveni gibi. Annenin yanına oturuyor. Annen babanın sargısına bakıyor ve hiçbir şey söylemiyor. Sonra çantasından cam bezini çıkarıp babanın gözlüğünü siliyor. Gözlük temiz.'],
      ['baba', 'Bir ay fırın yok. Rıza Usta tek başına açamaz. Yetmiş iki yaşında. Fırın bir ay kapanırsa, müşteri gider. Kemal’in unu çürür. Fırın bir daha açılmaz. Babamın fırını iki kere kapanmış olur.'],
      [N, 'Kemal Bey yerinde kıpırdanıyor. “Un çürümez Nihat” diyor. “Ben çürütmem.” Baban ona bakıyor. Kemal Bey şapkasını dizinde çeviriyor. Bekleme salonunda iki adam, bir ay, bir fırın.'],
      [N, 'Baban bunu kimseye bakmadan söylüyor. Sonra sana bakıyor. Bu ay sana bu bakışı bir kez daha atmıştı: arife sabahı, kahvaltı masasında. Şimdi aynı bakış, sargılı bir elin üstünden.'],
      ['baba', 'Yarın sabah dörtte fırını biri açmalı. Rıza Usta’yla. Bir ay. Ben söylerim ne yapılacağını. Telefonla. Ama elleri olan biri lazım.'],
      [N, 'Annen babaya bakıyor. Arda sana bakıyor. Selin kutuya bakıyor. Kemal Bey yere bakıyor. Bütün bekleme salonu bir cevap bekliyor. Ne diyeceksin?']],
      ipucu: 'Bir babanın fırını bir ay boyunca birinin elinde olacak. O eller sana mı, kardeşine mi ait olacak, yoksa fırın bir ay uyuyacak mı? Bu karar, düğün sabahı bile hatırlanacak.',
      choices: [
        { t: '“Ben açarım baba. Sabah dörtte.”', to: 'f3', set: 'firin_ac', toast: 'Baban sargılı elini kaldırdı, indirdi.' },
        { t: '“Arda açsın. Defne de yardım eder.”', to: 'f3', set: 'firin_arda', toast: 'Arda ağzını açtı, kapattı. Defne başını salladı.' },
        { t: '“Baba, bir ay kapansın. Sen iyileş. Fırın bekler.”', to: 'f3', set: 'firin_kapat', guven: { selin: +1 }, toast: 'Annen elini babanın dizine koydu.' }] },

    f3: { set: 'hastane', on: ['ege', 'alaz', 'selin'], lines: [
      [N, '“Ben açarım baba.” Baban sargılı elini kaldırıyor, sonra indiriyor. “Hamura kızma” diyor. “Biliyorum” diyorsun. Baban gülüyor; acıdan yüzü buruşarak. Rıza Usta’yı arıyor, telefonu sana uzatıyor. Rıza Usta “Dörtte” diyor, “Bir dakika geç kalma. Hamur beklemez. Biz hamuru bekleriz.”', 'firin_ac'],
      [N, 'Sabah dörtte o kapağı sen de açmıştın. Elin onu hatırlıyor. Bir ay boyunca her sabah açacaksın. Bu sefer menteşeyi yağlayacaksın.', 'firin'],
      [N, '“Arda açsın.” Arda ağzını açıyor, kapatıyor. Defne başını sallıyor; “Ben hamur yoğurdum bir kere” diyor, “Hukuk okuyorum ama elim hamura yatkın.” Kemal Bey kızına bakıyor. “Unu ben getiririm” diyor. “Sabah üç buçukta. Kapının önüne.” Arda ilk kez bir yetişkin gibi başını sallıyor.', 'firin_arda'],
      [N, '“Bir ay kapansın.” Annen elini babanın dizine koyuyor. Baban bir şey diyecek oluyor; annen diyor ki: “Nihat. Kırk yıl kapalı kaldı. Bir ay daha kapalı kalsın. Ama sen kal.” Baban gözlerini kapatıyor. Başını annenin omzuna yaslıyor. Bekleme salonunda ilk kez.', 'firin_kapat'],
      [N, 'Öğleden sonra. Bekleme salonu dağılmıyor; Dr. Nesrin babayı bir gece müşahedede tutacak. Annen kalıyor, sen kalıyorsun, Selin kalıyor. Arda ile Defne yemek almaya gitti. Onur eczaneye. Kemal Bey arabasını çekmeye.'],
      [N, 'Otomatik cam kapı açılıyor. Alaz giriyor. Elinde bir paket. Makinesi boynunda değil; çantasında. Hastaneye makineyle gelmemiş. Grupta görmüş; Selin onu Karaca ve Aydın Düğün grubuna eklemişti, fotoğraf işleri için. Selin’in pişman olduğu ilk ekleme olabilir.'],
      ['alaz', 'Babanız için. Ben hiçbir şey getiremedim. Sonra hatırladım. Fırının önünde bir sabah çektiğim kare. Babanızın elleri. Hamurun içinde. Sağlam.'],
      [N, 'Paketin içinde bir anlık fotoğraf. Babanın elleri, hamurun içinde, un bulutunun ortasında, turuncu ışıkta. Baban fotoğrafı sağlam eline alıyor. Uzun süre bakıyor. “Bu benim elim mi?” diyor. “Bu dedemin eli.”', 'alaz_firin_davet'],
      [N, 'Paketin içinde bir anlık fotoğraf. Fethi Bey’in albümünden bir karenin fotoğrafı; düğün pastası, babanın elleri bıçakta, otuz iki yıl önce. Alaz Fethi Abi’den rica etmiş. Baban fotoğrafı sağlam eline alıyor. “Bu elle pastayı kestim” diyor. “Gözlerim kapalıydı ama elim açıktı.”', '!alaz_firin_davet'],
      [N, 'Kapı bir daha açılıyor. Ege. Elinde iki kahve, bir ıhlamur. Sevim Hanım arkasında, telefonu çantasında. Ege bekleme salonunun ortasında Alaz’ı görüyor. Duruyor. Alaz da duruyor. İkisi bir anlığına kapının iki yanında, iki bekçi gibi.'],
      [N, 'Sevim Hanım babanın yanına gidiyor. Telefonu çantasında; çantanın fermuarı kapalı. Babanın sağlam elini tutuyor. “Nihat Bey” diyor, “dünürüm, geçmiş olsun.” Sonra annene dönüp sarılıyor. Annen bu sefer sarılmaya karşılık veriyor. İki dünür, bir hastane, bir kazandibi tabağından sonra.'],
      [N, 'Ege ıhlamuru Selin’e uzatıyor. Selin ıhlamuru alıyor ama Ege’ye bakmıyor. Dizindeki kutuya bakıyor. Ege kutuya bakıyor. Kutunun üstünde Selin’in el yazısı: Dokunma. Ege bir şey anlıyor; yüzünden geçiyor. Kahveyi bankoya bırakıyor.', 'kutu_selin'],
      [N, 'Ege kutuya bakıyor; senin yanındaki sandalyede duran kutuya. Üstünde Selin’in el yazısı. Ege bir şey anlıyor; yüzünden geçiyor. Sonra Selin’e dönüyor. Selin ıhlamuru ondan alırken eli titriyor.', 'kutu_yanimda'],
      [N, 'Dün gece Ege’ye mektubu kime verdiğini sormuştun. Ege “Vermedi, değil mi?” diye yazmıştı. Şimdi Selin’e bakıyor; bir soru değil, bir cevap bekleyen bir bakış. Selin gözlerini kaçırıyor.', 'mektup_ege'],
      [N, 'Bekleme salonunda boş sandalyeler var. Biri Ege’nin yanında, kapıya yakın. Biri Alaz’ın yanında, pencerenin önünde. Biri Selin’in yanında, kutunun öbür tarafında. Üç sandalye, üç ayrı gece. Nereye oturacaksın?']],
      ipucu: 'Bir hastane bekleme salonunda bir sandalye seçmek küçük bir iştir. Ama uzun bir gecede yanında kim oturursa, sabaha o kişiyle çıkarsın.',
      choices: [
        { t: 'Ege’nin yanına otur', to: 'f4', set: 'bekle_ege', guven: { ege: +1 }, toast: 'Ege kahvesinin yarısını sana uzattı.' },
        { t: 'Alaz’ın yanına otur', to: 'f4', set: 'bekle_alaz', guven: { alaz: +1 }, toast: 'Alaz pencereden bir kare çekmedi. Ama baktı.' },
        { t: 'Selin’in yanına otur', to: 'f4', set: 'bekle_selin', guven: { selin: +1 }, toast: 'Selin başını omzuna koydu.' }] },

    f4: { set: 'hastane', on: ['anneanne', 'anne', 'turgut'], lines: [
      [N, 'Ege’nin yanına oturuyorsun. Ege kahvesinin yarısını sana uzatıyor. Kulaklığını boynundan çıkarıp ikinizin arasına, sandalyenin kenarına koyuyor. Bir kulak ona, bir kulak sana. Bir şey çalmıyor. Ama kulaklık orada.', 'bekle_ege'],
      [N, 'Alaz’ın yanına oturuyorsun. Pencerenin önü. Dışarıda otopark, otoparkta Kemal Bey’in arabası, arabanın camında akşamın ilk ışıkları. Alaz makinesini çıkarmıyor. Ama pencereye bakıp parmaklarıyla bir kadraj yapıyor, sonra o kadrajı sana çeviriyor. Sonra elini indiriyor.', 'bekle_alaz'],
      [N, 'Selin’in yanına oturuyorsun. Selin başını omzuna koyuyor. Kutu ikinizin dizlerinin üstünde, yarı yarıya. Selin uyumuyor. Gözlerini kapatıyor ama uyumuyor. Bir ara “Özür dilerim” diyor. Neden olduğunu söylemiyor.', 'bekle_selin'],
      [N, 'Akşam yedi. Otomatik kapı bir kez daha açılıyor. Anneannen. Turgut Dayı’nın koluna girmiş, bastonu öbür elinde. Turgut Dayı onu Kuzguncuk’tan getirmiş. Anneannen bekleme salonunun ortasında duruyor. Etrafına bakıyor; ama bakışı kimsenin yüzünde durmuyor.'],
      [N, 'Annen kalkıp annesine doğru yürüyor. Anneannen annene doğru yürüyor. İkisinin arasında bir sandalye var. Anneannen sandalyeyi görmüyor. Dizi sandalyenin kenarına çarpıyor. Sandalye bağırıyor, metal metale. Anneannen sendeliyor. Turgut Dayı yakalıyor.'],
      [N, 'Herkes bir an donup kalıyor. Annen annesine bakıyor. Uzun uzun. Anneannen gülüyor, “Bu sandalyeler de her yerde” diyor. Ama sesi titriyor. Annen bir şey anlıyor. Yüzünden geçiyor.'],
      [N, 'Annen anneannenin kolunu tutuyor. Sıkı. Bir çocuğun kolunu tutar gibi. Anneannen kolunu çekmiyor. Kırk yıldır bir kızın annesi olmuş biri, bir an, kızının çocuğu oluyor. İkisi de bunu fark ediyor ve ikisi de bir şey söylemiyor.'],
      [N, 'Dr. Nesrin bankodan kalkıp geliyor. Anneannenin önüne çömeliyor. Elindeki kalem fenerini yakıp anneannenin gözlerine tutuyor. Bir göz. Öbür göz. Feneri söndürüyor. Bir şey yazmadan, sana ve annene dönüyor.'],
      [N, 'Anneannen fenerin ışığına gülümsüyor. “Kızım, ben yetmiş sekiz yaşındayım” diyor doktora. “Benim gözüm bir şeyi görmüyorsa, o şey bakmaya değmiyordur.” Dr. Nesrin gülmüyor. Ama elini anneannenin dizine koyuyor. Bir saniye.'],
      ['anne', 'Anne. Kaç zamandır? Söyle. Kaç zamandır görmüyorsun?'],
      [N, 'Anneannen cevap vermiyor. Dr. Nesrin yumuşak bir sesle konuşuyor: iki gözde katarakt, ilerlemiş. Ameliyatla düzelir, kısa bir ameliyat. Ama bekledikçe zorlaşır. Merdivenler, okumak, yüzler. Hepsi bulanık. Ne kadar beklenirse o kadar bulanık.'],
      [N, 'Anneannen okuyamadığını herkesten saklıyor. Gözlerinin görmediğini de. İki sır, bir perde. Hangisinin hangisinin arkasında durduğunu artık anneannen de bilmiyor olabilir.', 'okuma_sir'],
      [N, 'Anneannen okuma kursuna gittiğini annene “düğünden sonra” söyleyecekti. Şimdi annen gözleri soruyor. Anneannen sana bakıyor; ya da sana bakmaya çalışıyor. Bulanık bir yüz. Ama senin yüzünü tanıyor.', 'okuma_anne'],
      [N, 'Çarşamba akşamı kursa birlikte gitmiştiniz. Anneannen tahtadaki harfleri en ön sıradan bile okuyamadığı için hocadan büyük harfli bir kâğıt istemişti. Hoca vermişti. Sen o kâğıdı tutmuştun.', 'okuma_ders'],
      [N, 'Turgut Dayı bir köşede duruyor. Elindeki telefon titriyor. Avukat. Açmıyor. Annesine bakıyor. “Ameliyat parası” diyor, kendi kendine. “Ev satılsaydı...” Cümlesini bitirmiyor.'],
      [N, 'Erik ağacının arkasında sana borcunu anlatmıştı. Şimdi hastane köşesinde aynı yüz: Bir annenin gözü, bir adamın borcu, bir ev. Hepsi aynı hesapta.', 'tdayi_sor'],
      ['anneanne', 'Ameliyat olmam. Selin’in düğünü var. Ben düğüne göz bandıyla gidemem. Ne derler? Gelinin anneannesi korsan. Düğünden sonra. Belki.'],
      [N, 'Annen sana bakıyor. Dr. Nesrin sana bakıyor. Anneannen kimseye bakamıyor; ama eli senin koluna uzanıyor, buluyor. Ne diyeceksin?']],
      ipucu: 'Anneannen görmeden bir düğüne gitmek istiyor; okumayı öğrenmeden bir defter imzalamak. Onu şimdi ameliyata ikna etmek, düğünü beklemek ya da kararı ona bırakmak: üçü de düğün gününü değiştirir.',
      choices: [
        { t: '“Şimdi ol anneanne. Düğünü görmek için. Selin’i görmek için.”', to: 'f4b', set: 'ameliyat_simdi', guven: { selin: +1 }, toast: 'Anneannen elini sıktı. Uzun.' },
        { t: '“Düğünden sonra. Söz ver. Ben götüreceğim.”', to: 'f4b', set: 'ameliyat_sonra', toast: 'Anneannen “Söz” dedi. Turgut Dayı gözlerini sildi.' },
        { t: '“Sen bilirsin anneanne. Ama ben yanındayım.”', to: 'f4b', set: 'ameliyat_kendi', toast: 'Anneannen bir süre düşündü.' }] },

    f4b: { set: 'hastane', mood: 'gece', on: ['baba'], lines: [
      [N, '“Şimdi ol anneanne. Düğünü görmek için.” Anneannen elini sıkıyor. Uzun. Sonra Dr. Nesrin’e dönüyor: “Ne zaman?” Doktor “Haftaya” diyor. Annen ağlamaya başlıyor; sessizce, cam bezini gözlerine bastırarak. Düğüne iki ay var. Anneannen düğünü görecek.', 'ameliyat_simdi'],
      [N, '“Düğünden sonra. Söz ver.” Anneannen “Söz” diyor. Turgut Dayı gözlerini siliyor; hiç saklamadan. Annen annesinin elini tutuyor. “Düğünde ben senin gözün olurum” diyor annen. “Ben de” diyorsun. Anneannen gülüyor: “İki göz. Tamam. Yeter.”', 'ameliyat_sonra'],
      [N, '“Sen bilirsin anneanne.” Anneannen bir süre düşünüyor. Sonra “Bana bir hafta verin” diyor. “Bir hafta. Bir kâğıdı okuyabiliyor muyum, bakacağım. Okuyabilirsem ameliyat düğünden sonra. Okuyamazsam... okuyabilmek için ameliyat.” Bunu kimse anlamıyor. Sen anlıyorsun.', 'ameliyat_kendi'],
      [N, 'Akşam dokuz. Babanın odası. İki yataklı bir oda; öbür yatak boş, çarşafı gergin. Pencerenin perdesi yarı açık, dışarıda otoparkın lambaları. Baban yatağın kenarında oturuyor, sargılı elini dizine koymuş, televizyonun kumandasını öbür eliyle çeviriyor. Televizyon kapalı.'],
      [N, 'Annen anneanneyi taksiye bindirmeye indi. Odada ikiniz. Baban sana başıyla yatağın yanındaki sandalyeyi gösteriyor. Oturuyorsun. Sandalyenin plastik kolunda biri tükenmezle bir kalp çizmiş, içine iki harf. Hastanelerde de her yerde olduğu gibi.'],
      ['baba', 'Babam bu fırında öldü. Sana söylemiştim. Ama nasıl öldüğünü söylemedim. Sabah dörtte. Hamurun başında. Kalbi. Ben on iki yaşındaydım. Fırın o gün kapandı. Annem bir daha açtırmadı. Ben bankacı oldum. Hamura hiç dokunmadım. Kırk yıl.'],
      [N, 'Baban sargılı eline bakıyor. Elin içinde, bandajın altında, bir şey zonkluyor. Baban sanki o zonklamayı dinliyor.'],
      ['baba', 'Emekli olduğum gün bankadan çıktım, fırının önünden geçtim. Kepenk paslı. Camında bir “Kiralık” yazısı. İkramiye cebimde. Annene sormadım. Size sormadım. Kendime bile sormadım. Kiraladım. Şimdi elim yandı. Annen bir şey demiyor. Annen bir şey demeyince ben her şeyi duyuyorum.'],
      [N, 'Bu ayın ilk sabahında sabah dörtte fırının camından onu izlemiştin, ya da o seni götürmüştü. O sabah hamuru tezgâha vurup gülmüştü. Annenin yanında iki aydır hiç gülmediği gibi. Şimdi aynı adam hastane yatağında, bir sargıya bakıyor.', 'firin'],
      [N, 'O sabah ona “İkramiye nerede?” diye sormuştun. “Hesap soran yoğurur” demişti. Şimdi kendi kendine hesap soruyor. Yoğuracak eli yok.', 'baba_kizgin'],
      ['baba', 'Hata mı yaptım? Söyle. Sen dürüstsün. Bu evde en dürüst sensin; ya da en az yalan söyleyen. Bir babanın sorabileceği en zor şeyi soruyorum: hata mı yaptım?'],
      [N, 'Koridordan bir tekerlekli sedye geçiyor. Bir hemşirenin terlikleri. Uzaktan bir bebek ağlıyor. Baban sana bakıyor; kaşında un yok bu akşam. İlk kez bu ay kaşı temiz. Ne diyeceksin?']],
      ipucu: 'Bir baba sana hayatının kararını soruyor. Ona bir aklama, bir tebessüm ya da bir yön verebilirsin. Hangisini verirsen, fırının kepengi o cevapla açılıp kapanacak.',
      choices: [
        { t: '“Hayır baba. Hata değil. Dedem de öyle derdi bence.”', to: 'f5', set: 'baba_hata_yok', toast: 'Baban sağlam eliyle yüzünü sildi.' },
        { t: '“Belki. Ama hayatımda gördüğüm en güzel hata.”', to: 'f5', set: 'baba_guzel_hata', guven: { selin: +1 }, toast: 'Baban güldü. Acıdan yüzünü buruşturarak.' },
        { t: '“Bunu bana değil, anneme sor baba.”', to: 'f5', set: 'baba_anneyle', toast: 'Baban kapıya baktı. Annen eşikte duruyordu.' }] },

    f5: { set: 'hastane', mood: 'gece', on: [], lines: [
      [N, 'Gece. On bir. Hastanenin koridoru boşalmış. Annen babanın odasında, sandalyede uyukluyor. Selin ile Onur, kutuyla birlikte, eve gitti. Ya da kutusuz. Anneannen Turgut Dayı’yla gitti. Ege ile Alaz ayrı ayrı, aynı saatte; kapıda birbirlerine yol verdiler.'],
      [N, 'Babana “Hata değil” demiştin. Baban bir süre sessiz kalmış, sonra “Dedenin önlüğünü yıkatırım” demişti. “Yanık yeri kalsın ama. Hatıra.”', 'baba_hata_yok'],
      [N, 'Babana “En güzel hata” demiştin. Baban gülmüştü; acıdan yüzünü buruşturarak. Sonra “Bunu annene söyleme” demişti. “Annen en güzel hatanın kendisi olduğunu düşünür.”', 'baba_guzel_hata'],
      [N, 'Babana “Anneme sor” demiştin. Annen eşikteydi. Baban sormuş. Annen cevap vermemiş; gelip babanın sargılı elinin üstüne kendi elini koymuş, bastırmadan. Sen odadan çıkmıştın. Kapıyı arkandan kapatırken annenin “Hata” dediğini duymuştun. “Ama benim de hatam.”', 'baba_anneyle'],
      [N, 'Koridorun sonunda büyük bir pencere. Dışarıda şehir. Pencerenin camında floresanın titreyen ışığı ve senin yüzün. Elinde telefonun. Bu gün çok uzun bir gündü. Bir kutu, bir yanık, bir göz. Bir sesli mesaj kaydetmek istiyorsun. Birine. Bu gecenin içinden.'],
      [N, 'Bu ay bir sürü mesaj okudun. Yanlış gruplara giden, silinemeyen, önizlemede yakalanan. Hiçbirini sen yazmadın. Sen hep okuyan oldun. Görüldü atan. Bu gece ilk kez bir şey söylemek istiyorsun ve elinde bir telefondan başka bir şey yok.'],
      [N, 'Koridorun öbür ucunda bir hemşire bir dosyayı kapatıyor. Bir monitör bipliyor, sonra susuyor. Pencerenin altında, otoparkta, Kemal Bey’in arabası hâlâ duruyor; Kemal Bey arabanın içinde uyuyor, şapkası yüzünde. Eve gitmemiş.'],
      [N, 'Telefonu açıyorsun. Sohbetlerin listesi. En üstte Karacalar Resmi; bugün yüz on mesaj. Altında Ege. Altında Alaz. Altında Selin. Parmağın listenin üstünde geziyor. Kime konuşacaksın?']],
      ipucu: 'Uzun bir günün sonunda birine bir şey söylemek istiyorsun. Kime konuşacağını sen seçiyorsun. Ama bu gece yanlış gruba yazan sen olacaksın.',
      choices: [
        { t: 'Ege’ye kaydet', to: 'f6', set: 'ses_ege', guven: { ege: +1 }, toast: 'Kayıt tuşu kırmızı yandı.' },
        { t: 'Alaz’a kaydet', to: 'f6', set: 'ses_alaz', guven: { alaz: +1 }, toast: 'Kayıt tuşu kırmızı yandı.' },
        { t: 'Selin’e kaydet', to: 'f6', set: 'ses_selin', guven: { selin: +1 }, toast: 'Kayıt tuşu kırmızı yandı.' }] },

    f6: { set: 'hastane', mood: 'gece', on: [], lines: [
      [N, 'Ege’nin sohbetine basıyorsun. Kayıt tuşuna basılı tutuyorsun. Kırmızı bir nokta, bir saniye sayacı. Konuşmaya başlıyorsun. Sesin koridorda yankılanıyor; kısık tutuyorsun.', 'ses_ege'],
      [N, '“Ege. Bugün bekleme salonunda bir kahveyi yarı yarıya içtik. Yedi yıl önce de böyleydi. Her şeyi yarı yarıya yapardık. Sonra sen gittin ve ben yarım kaldım. Bunu sana hiç söylemedim. Görüldü attım. Korktum. Hâlâ korkuyorum. Ama bugün bir babanın eli yandı ve ben bir şeyi anladım: Korkmak bir şeyi beklemek için iyi bir sebep değil. İşte. Söyledim. Şimdi silmeyeceğim.”', 'ses_ege'],
      [N, 'Alaz’ın sohbetine basıyorsun. Kayıt tuşuna basılı tutuyorsun. Kırmızı bir nokta, bir saniye sayacı. Konuşmaya başlıyorsun. Sesin koridorda yankılanıyor; kısık tutuyorsun.', 'ses_alaz'],
      [N, '“Alaz. Bugün babama bir fotoğraf getirdin. Kimse ona bir şey getirmeyi düşünmedi; herkes bir şey sordu. Sen bir şey getirdin. Sen hep bir şey veriyorsun ve hiç almıyorsun. Bir kere bir şey al. Benden. On dördüncü madde varsa, ablama ben söylerim. Ben de bir şey almak istiyorum. Seni. İşte. Söyledim. Şimdi silmeyeceğim.”', 'ses_alaz'],
      [N, 'Selin’in sohbetine basıyorsun. Kayıt tuşuna basılı tutuyorsun. Kırmızı bir nokta, bir saniye sayacı. Konuşmaya başlıyorsun. Sesin koridorda yankılanıyor; kısık tutuyorsun.', 'ses_selin'],
      [N, '“Abla. Kutunun içinde ne var biliyorum. Önizlemede okudum. Kızgın değilim. Ya da kızgınım, ama sana değil, yedi yıla. Bugün babamın eli yandı ve ben düşündüm ki bu ailede herkes birbirini korumak için bir şey saklıyor ve hepimiz yanıyoruz. Aç kutuyu. Benimle. Ege de bilsin. Hepimiz bilelim. İşte. Söyledim. Şimdi silmeyeceğim.”', 'ses_selin'],
      [N, 'Parmağını kaldırıyorsun. Mesaj gidiyor. Gönderildi sesi. Küçük bir vınlama. Ekrana bakıyorsun. Sohbetin en üstünde, kalın harflerle, grubun adı: Karacalar Resmi. Otuz dört kişi.'],
      [N, 'Parmağın kaydırırken bir satır yukarı kaymış. Ya da telefon bir satır aşağı. Bu ay bu ailede herkesin parmağı bir satır kaydı. Şimdi sıra seninkindeydi.'],
      [N, 'Mesajın yanında iki gri tik. Sonra bir mavi tik. Sonra hepsi mavi. Gece on biri on yedi geçe, otuz dört kişinin on dokuzu uyanık.'],
      [N, 'Kalbin kulaklarında atıyor. Koridorun floresanı titriyor. Pencerede yüzün bembeyaz. Telefonu ters çeviriyorsun. Bu ay bu ailede herkesin yaptığını yapıyorsun. Bir saniye sonra yine çeviriyorsun; çünkü ters çevirmek hiçbir zaman işe yaramadı.'],
      [N, 'İlk cevap Nurten Teyze’den, on saniye sonra: üç tane ağlayan yüz. Sonra Turgut Dayı: “Yeğenim. Bravo.” Sonra bir kuzen: “Bu kim?” Sonra annenin telefonu, babanın odasında, sandalyenin üstünde titriyor. Annen uyanıyor.'],
      [N, 'Telefonun ekranında mesajın üstünde iki seçenek: “Benden sil”, “Herkesten sil.” Herkesten silme süresi geçmemiş. Ama on dokuz kişi dinledi. Bir de gruptan çıkma seçeneği var. Bir de hiçbir şey yapmamak. Ne yapacaksın?']],
      ipucu: 'Bir sesli mesaj geri çekilebilir ama duyulan geri alınamaz. Onu silmek, kaçmak ya da sahiplenmek: her biri bu ailede senin sesinin nasıl hatırlanacağını değiştirir.',
      choices: [
        { t: '“Herkesten sil.” Hızlı.', to: 'f7', set: 'ses_sil', toast: 'Bu mesaj silindi. On dokuz kişi dinledikten sonra.' },
        { t: 'Gruptan çık', to: 'f7', set: 'ses_cik', toast: '“{ad} gruptan ayrıldı.” Yazısı otuz dört ekranda.' },
        { t: 'Gruba yaz: “Evet. Benim. Yanlış gruba. Ama doğru.”', to: 'f7', set: 'ses_sahiplen', guven: { selin: +1 }, toast: 'Annen grupta bir kalp attı. Sonra baban.' }] },

    f7: { set: 'hastane', mood: 'gece', on: ['anne'], lines: [
      [N, '“Herkesten sil.” Mesaj gidiyor. Yerinde gri, eğik bir satır: Bu mesaj silindi. Ama altında on dokuz kişinin tepkisi duruyor. Ağlayan yüzler, kalpler, bir “Bravo.” Bir mesajın silinip tepkilerinin kalması. Bir yangının sönüp dumanının kalması gibi.', 'ses_sil'],
      [N, 'Gruptan çıkıyorsun. Otuz dört ekranda bir satır: “{ad} gruptan ayrıldı.” Bir dakika sonra annen seni gruba geri ekliyor. Grubun yöneticisi annen. Kimse annenin grubundan ayrılamaz. “Gruba geri eklendin” satırının altında annenin mesajı: “Kimse bu gruptan ayrılmaz.”', 'ses_cik'],
      [N, 'Gruba yazıyorsun: “Evet. Benim. Yanlış gruba. Ama doğru.” Annen bir kalp atıyor. Sonra baban, sargılı eliyle, tek parmakla: bir kalp. Sonra Arda. Sonra Turgut Dayı: “Bravo yeğenim. Ben de bir şey söyleyeyim mi?” Kimse ona cevap vermiyor.', 'ses_sahiplen'],
      [N, 'Annen babanın odasından çıkıyor. Elinde telefonu. Koridorda sana doğru yürüyor; terlikleri linolyumun üstünde fısıldıyor. Yanına geliyor. Pencerenin önünde, yan yana duruyorsunuz.'],
      ['anne', 'Ben de babana bir kere yanlış mesaj attım. Otuz iki yıl önce. Mektup. O zaman telefon yoktu. Mektubu kendi annesine verdim, ona vereceğime. Annesi okudu. Düğünümüz o mektup yüzünden oldu. Annesi dedi ki: bu kızı bırakma.'],
      [N, 'Annen bunu hiç anlatmamıştı. Pencerenin camında annenin yüzü ve seninki yan yana. Annen gülüyor; camdaki yansıma da gülüyor.'],
      ['anne', 'Bak. Bu aile yanlış mesajlarla kuruldu. Bizim aile. Babanın fırını bir yanlış mesajla ortaya çıktı. Arda’nın sevgilisi. Benim dünüre kraliçe demem. Şimdi sen. Hepsi yanlış gruba gitti ama hepsi doğru kişiye ulaştı. Bunu düşün. Ben gidip babana bakayım.'],
      [N, 'Mesajın Ege’ye gidecekti. Ege bu grupta değil. Ama Nurten Teyze mesajı Karaca ve Aydın Düğün grubuna iletti; iyi niyetle, “Bu ne güzel” diye. Ege o grupta. Sevim Hanım o grupta. Mesajın yanındaki tik maviye dönüyor: Ege dinledi.', 'ses_ege'],
      [N, 'Mesajın Alaz’a gidecekti. Alaz bu grupta değil. Ama Selin, babanın kazası için Alaz’ı bu sabah Karaca ve Aydın Düğün grubuna eklemişti. Nurten Teyze mesajı oraya iletti; iyi niyetle. Alaz o grupta. Mesajın yanındaki tik maviye dönüyor: Alaz dinledi.', 'ses_alaz'],
      [N, 'Mesajın Selin’e gidecekti. Selin bu grupta. Selin dinledi; herkesle birlikte. Selin’in sırrı şimdi otuz dört kişinin önünde yarı açık: bir kutu, yedi yıl, bir “Ege de bilsin.” Grupta Selin’in adının altında “yazıyor” beliriyor ve kayboluyor.', 'ses_selin'],
      [N, 'Telefonun titriyor. Bir mesaj. Tek satır. “Aşağıdayım. Hastanenin bahçesinde. Bankta.” Gönderen, mesajın gitmesi gereken kişi.'],
      [N, 'Annen telefonuna bakıp başını sallıyor. “Git” diyor. “Babana ben bakarım. Otuz iki yıldır bakıyorum.” Sonra ekliyor: “Görüldü atma ama.”']],
      next: 'f8' },

    f8: { set: 'hastane', mood: 'gece', on: ['ege?ses_ege', 'alaz?ses_alaz', 'selin?ses_selin'], lines: [
      [N, 'Hastanenin bahçesi. Bir bank, bir lamba, bir çöp kutusu, kurumuş bir çiçek tarhı. Lambanın ışığında, bankta, Ege. Kulaklığı boynunda. Telefonu elinde, ekranı kapalı. Seni görünce kalkmıyor.', 'ses_ege'],
      ['ege', 'Yanlış gruba yolladın. Otuz dört kişi. Artı yirmi iki. Annem dinledi. Annem bana “bu çocuğu bırakma” dedi. Senin annenin otuz iki yıl önce duyduğu cümle bu, değil mi? Annen bana anlattı. Grupta. Herkese.', 'ses_ege'],
      [N, 'Hastanenin bahçesi. Bir bank, bir lamba, bir çöp kutusu. Lambanın ışığında, bankta, Alaz. Makinesi yok. Elinde bir bardak su; limonsuz. Seni görünce ayağa kalkıyor, sonra yine oturuyor.', 'ses_alaz'],
      ['alaz', 'Bir şey al dedin. Ben bir şey almayı bilmiyorum. Hayatım boyunca fotoğrafları verdim. Saklamadım. Bir tane sakladım. Sonra ikinci. Şimdi cebimde yedi tane var. Hepsi sen. Bunu da yanlış gruba yollarsam Selin Hanım beni gerçekten öldürür.', 'ses_alaz'],
      [N, 'Hastanenin bahçesi. Bir bank, bir lamba, bir çöp kutusu. Lambanın ışığında, bankta, Selin. Kucağında kutu yok. Elleri boş. İlk kez ellerini nereye koyacağını bilmiyor.', 'ses_selin'],
      ['selin', 'Otuz dört kişi duydu. Annem duydu. Turgut Dayı duydu. Nurten Teyze duydu ve iletti. Ege duydu. Ege bana yazdı: “Kutu.” Tek kelime. Beni yedi yıl sonra tek kelimeyle yakaladı.', 'ses_selin'],
      [N, 'Banka oturuyorsun. Bankın tahtası soğuk. Aranızda bir boşluk. Bayram fotoğrafındaki gibi, apartman basamağındaki gibi. Bu ay hep bir boşluğun iki yanında oturdun. Bu gece kim kapatacak?'],
      [N, 'Bekleme salonunda onun yanına oturmuştun. Bütün öğleden sonra. Şimdi bankta yine yanındasın; aradaki boşluk salondakinden küçük.', 'bekle_ege'],
      [N, 'Bekleme salonunda onun yanına oturmuştun. Pencerenin önünde, parmaklarıyla bir kadraj yapmıştı. Şimdi bankta yine yanındasın; aradaki boşluk salondakinden küçük.', 'bekle_alaz'],
      [N, 'Bekleme salonunda onun yanına oturmuştun. Başını omzuna koymuştu. Şimdi bankta yine yanındasın; aradaki boşluk salondakinden küçük.', 'bekle_selin'],
      [N, 'Hastanenin kapısından bir ambulans çıkıyor, sirensiz. Işıkları dönüyor, sesi yok. Bahçenin ağaçlarına mavi, kırmızı, mavi vuruyor. Sonra sokağın köşesinden dönüp gidiyor. Bahçe yine sarı lambanın ışığına kalıyor.'],
      [N, 'Lambanın altından bir pervane geçiyor. Hastanenin üst katlarından birinde bir ışık sönüyor. Babanın odası değil. Başka birinin babası. Ne diyeceksin?']],
      ipucu: 'Bir sesli mesaj söyleyeceklerini söyledi. Şimdi yüz yüze ne kalıyor? Açık konuşmak, bir şakayla yumuşatmak ya da susup beklemek; bu bank bu gecenin sonunu belirleyecek.',
      choices: [
        { t: 'Boşluğu kapat. “Mesajdaki her kelime doğru.”', to: 'f9', if: 'ses_ege', set: 'yuz_acik', guven: { ege: +1 }, toast: 'Bankın tahtası gıcırdadı.' },
        { t: 'Boşluğu kapat. “Mesajdaki her kelime doğru.”', to: 'f9', if: 'ses_alaz', set: 'yuz_acik', guven: { alaz: +1 }, toast: 'Bankın tahtası gıcırdadı.' },
        { t: 'Boşluğu kapat. “Mesajdaki her kelime doğru.”', to: 'f9', if: 'ses_selin', set: 'yuz_acik', guven: { selin: +1 }, toast: 'Bankın tahtası gıcırdadı.' },
        { t: '“Bir dahaki sefere mektup yazacağım. Daha güvenli.”', to: 'f9', set: 'yuz_saka', toast: 'Bir kahkaha, bahçenin öbür ucuna kadar.' },
        { t: 'Bir şey söyleme. Yanında otur. Sabahı bekle.', to: 'f9', set: 'yuz_bekle', guven: { selin: +1 }, toast: 'Pervane lambanın etrafında üç tur attı.' }] },

    f9: { set: 'hastane', mood: 'safak', on: ['selin'], lines: [
      [N, 'Boşluğu kapatıyorsun. “Mesajdaki her kelime doğru.” Bankın tahtası gıcırdıyor. Omuzlarınız değiyor. Bir süre hiçbir şey söylenmiyor. Sonra bir el, senin elinin üstüne konuyor. Sıcak. Yanık değil.', 'yuz_acik'],
      [N, '“Bir dahaki sefere mektup yazacağım. Daha güvenli.” Bir kahkaha, bahçenin öbür ucuna kadar. Bir hemşire pencereden bakıp “Şşşt” diyor. Kahkaha bir fısıltıya dönüyor ama bitmiyor. “Mektup” deniyor yanında. “Bu ailede mektuplar kutularda yaşlanır.”', 'yuz_saka'],
      [N, 'Bir şey söylemiyorsun. Yanında oturuyorsun. Sabahı bekliyorsunuz. Pervane lambanın etrafında üç tur atıp gidiyor. Gökyüzü bir ara kararmayı bırakıyor. Bazen bir cevap bir gecenin tamamıdır.', 'yuz_bekle'],
      [N, 'Şafak. Hastanenin bahçesinin üstünde gökyüzü soğuk maviden sarıya dönüyor. Telefonun titriyor. Selin. “Babam uyandı. İyi. Kahvaltı istiyor. Fırın ekmeği istiyor. Kendi fırınının.” Altında: “Kutu evde. Odamda. Açılmadı.”'],
      [N, 'Selin koridorun penceresinden bahçeye bakıyor. Seni görüyor. Kim olursa olsun yanında, Selin el sallamıyor; yalnızca başını sallıyor. Sonra pencereye alnını dayıyor. Camda buğu.'],
      [N, 'Bankın öbür yanındaki kişi kalkıyor. Gece bitti. Ege kulaklığını boynuna takıp kapıya yürüyor, bir kez dönüp bakıyor.', 'ses_ege'],
      [N, 'Bankın öbür yanındaki kişi kalkıyor. Gece bitti. Alaz boş su bardağını çöpe atıp kapıya yürüyor, bir kez dönüp parmaklarıyla bir kadraj yapıyor; içinde sen.', 'ses_alaz'],
      [N, 'Kalkmadan önce elini bir kez senin elinin üstüne koyuyor, sonra çekiyor. Kapıya kadar arkasına bakmadan yürüyor. Kapıda duruyor. Bakıyor.', '!ses_selin'],
      [N, 'Selin bahçeye iniyor. Yanına oturuyor. Bir gecede iki kez aynı bankta, iki kez aynı boşluğu kapatan bir abla. “Yorgunum” diyor. “Yedi yıldır yorgunum. Bunu bugün fark ettim.”', 'ses_selin'],
      [N, 'Selin bahçeye iniyor. Bankın öbür yanında kim oturuyorsa ona başını sallıyor; kibar, yorgun. Sonra senin öbür yanına oturuyor. Bir bankta üç kişi. Selin dizüstünü getirmemiş. Hiçbir şey getirmemiş. Elleri yine boş.', '!ses_selin'],
      ['selin', 'Kutuyu açalım. Ama nasıl? Bu gece mi, eve gidince, ikimiz? Yarın mı, uyuduktan sonra, kafamız yerindeyken? Yoksa Ege de olsun mu? Mektup onun. Sesi onun. Ben yalnızca yedi yıl taşıdım.'],
      [N, 'Selin ilk kez senden bir tablo istemiyor. Bir cevap istiyor. Ne diyeceksin?']],
      ipucu: 'Yedi yıllık bir kutunun açılacağı anı sen seçiyorsun. Hemen, dinlenince ya da asıl sahibiyle birlikte. Her biri o mektubun sana nasıl ulaşacağını değiştirir.',
      choices: [
        { t: '“Bu sabah. Eve gidince. İkimiz.”', to: 'f10', set: 'kutu_bugece', guven: { selin: +1 }, toast: 'Selin ayağa kalktı. Hiç tereddüt etmeden.' },
        { t: '“Yarın. Uyuyalım önce.”', to: 'f10', set: 'kutu_yarin', toast: 'Selin başını salladı. Rahatladı.' },
        { t: '“Ege de olsun. Onun mektubu.”', to: 'f10', set: 'kutu_ege', guven: { ege: +1 }, toast: 'Selin bir an gözlerini kapattı. Sonra telefonunu açtı.' }] },

    f10: { set: 'hastane', mood: 'safak', on: [], son: true, lines: [
      [N, 'Selin ayağa kalkıyor. Hiç tereddüt etmeden. “Bu sabah” diyor. “İkimiz.” Sonra bir adım atıyor, duruyor. “Babama ekmek götürelim önce” diyor. “Fırın ekmeği. Kutu bekler. Yedi yıl bekledi.”', 'kutu_bugece'],
      [N, 'Selin başını sallıyor. Rahatlıyor; omuzları iniyor. “Yarın” diyor. “Uyuyunca. Ben bu gece kutunun yanında uyuyacağım. Kaçmasın diye.” Gülüyor. Kutular kaçmaz. Ama Selin’in sesinde bir korku var: bir gece daha açılmazsa bir gün daha, bir gün daha.', 'kutu_yarin'],
      [N, 'Selin bir an gözlerini kapatıyor. Sonra telefonunu açıp yazıyor. Ege’ye. Yedi yıl sonra ilk kez doğrudan. “Yarın akşam. Bizim ev. Eski odam. Bir kutu var. Senin.” Gönderiyor. Bu sefer doğru kişiye.', 'kutu_ege'],
      [N, 'Fırın. Sabah altı. Kepenk yarıda. Rıza Usta içeride, tek başına, ilk tepsiyi çıkarıyor. Ya da yanında biri var; elleri hamurda, bir aylık bir sözün ilk sabahında.'],
      [N, 'Kaldırımda dün sabah simitçinin çıkardığı kömür olmuş ekmek tepsisi hâlâ duruyor. Biri tepsinin üstüne bir kâğıt koymuş: “Geçmiş olsun Nihat Usta.” Mahalle babanı bir günde usta yapmış.'],
      [N, 'Rıza Usta’nın yanında sen değilsin bu sabah; hastaneden çıkıp geldin, yarın başlayacaksın. Ama Rıza Usta seni görünce bir önlük uzatıyor: “Yarın mı? Bugün.” Önlüğü bağlıyorsun. Menteşeye yağ damlatıyorsun.', 'firin_ac'],
      [N, 'Rıza Usta’nın yanında Arda ve Defne. Arda’nın saçında un, Defne’nin burnunda. Kapının önünde Kemal Bey’in bıraktığı iki çuval un. Arda ilk ekmeği çıkarıyor; oturmuş, yamuk, yanık. Rıza Usta onu alıp öpüyor. “İlk ekmek böyle olur” diyor.', 'firin_arda'],
      [N, 'Kepengin üstünde bir kâğıt: “Bir ay kapalıyız. Ustamız iyileşiyor. Karaca Fırını.” Altında annenin el yazısı. Rıza Usta içeride yalnızca kendi ekmeğini pişiriyor; babaya. Bir tane. Altın kenarlı.', 'firin_kapat'],
      [N, 'Telefonun titriyor. Karacalar Resmi. Yeni bir mesaj. Gönderen: Anneanne. Bir sesli mesaj değil. Bir yazı. Anneannenin gruba attığı ilk yazılı mesaj.'],
      [N, 'Mesaj tek satır. Büyük harflerle. Harflerin arasında boşluklar yanlış. Bir harf ters. Ama okunuyor: “İYİ Kİ VARSINIZ.”'],
      [N, 'Anneannenin çarşamba kursunda büyük harfli kâğıdı sen tutmuştun. O kâğıttaki ilk kelime “İYİ” idi. Hoca seçmişti. Anneannen ona bir hafta çalıştı. Şimdi otuz dört kişinin önünde.', 'okuma_ders'],
      [N, 'Anneannen okuyamadığını yalnızca sana göstermişti. Mavi defter, A harfleri, yarım cümle. Şimdi bütün aileye bir cümle yazdı. Yarım değil. Tam.', 'okuma_sir'],
      [N, 'Grup susuyor. Kimse ne yazacağını bilmiyor. Annen yazıyor, siliyor. Selin yazıyor, siliyor. Sonra Turgut Dayı, otuz dört kişinin önünde: “Anne, sen yazı mı yazdın?” Altında, bir dakika sonra, yine büyük harflerle: “EVET. ÖĞRENDİM. SUS TURGUT.”'],
      [N, 'Selin ekrana bakıyor. Sen ekrana bakıyorsun. Bu ay bu grupta bir sürü yanlış mesaj gitti. Bu, ilk doğru mesaj. Ve onu, okumayı yetmiş sekiz yaşında öğrenen bir kadın yazdı. Selin gülüyor. Sonra ağlıyor. Sonra yine gülüyor. Kutu, eski odada, rafın dibinde ya da bir yatağın yanında, bekliyor.']],
      gelecek: 'Kutu açılıyor. İçinde yedi yıllık bir mektup ve Selin’in sesiyle kaydedilmiş bir söz var. Bir de düğün için yer yok: salon battı, altmış dokuz gün kaldı.' }
  }
};
