import { N } from '../_ortak.js';

// Sessize Al · Bölüm 6: "Kayıttaki Ses"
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
    f0: { set: 'oda', bolum: 'Bölüm 6 · Kayıttaki Ses', on: ['selin'], lines: [
      [N, 'Pazar sabahı, onu çeyrek geçe, Selin’in eski odasında bir merdivenin üçüncü basamağındasın ve elin üst raftaki kutuya değiyor. Kutunun üstünde Selin’in el yazısı: Üniversite. Notlar. Dokunma. Selin kutuları bile tehdit ederek etiketler.'],
      [N, 'Burası on yıl önce Selin’in odasıydı, şimdi annenin “depo” dediği oda: koliler, eski bir koşu bandı ve üstüne asılmış kışlık montlar. Koşu bandının hayatta gördüğü tek koşu, bu montları taşımak. Duvarda Selin’in lise mezuniyet fotoğrafı var; Selin hiçbir fotoğrafta gülmez, Alaz’ınkiler hariç.'],
      [N, 'Bir köşede Selin’in lise yıllarından kalma bir takvim asılı; her günün üstünde bir çarpı. Son çarpı haziranın ortasında, Selin’in üniversiteye gittiği günde. Ondan sonra kimse çarpı atmamış; takvim, anneannenin alt katındaki takvim gibi, bir ayrılık gününde donmuş.'],
      [N, 'Pencere pervazında kurumuş bir kaktüs duruyor, Selin’in. Selin kaktüsü sulamayı bile tabloya yazardı; taşınınca tablo gitti, kaktüs kaldı. Kaktüs öldürmek gerçekten yetenek ister.'],
      [N, 'Selin kapının eşiğinde, içeri girmiyor; kollarını kavuşturmuş, bir eliyle öbür dirseğini tutuyor. Gözleri kızarmış ama kuru. Bu sabah salonun battığını öğrendi ve bu sabah bu kutuyu sana göstermeye karar verdi; ikisi aynı sabah, Selin kriz paketlemeyi sever.'],
      [N, 'Dün gece ona “Gördüm. Önizlemede. Konuşalım” diye yazmıştın; Selin “Yarın” demiş, sonra “Lütfen” eklemişti. Şimdi yarın oldu. Selin lütfen demiyor, yalnızca rafı gösteriyor.', 'mektup_sor'],
      [N, 'Dün gece ona yalnızca bir kalp atmıştın, Selin de bir kalp. Bu sabah kapını çalıp başka hiçbir şey demeden “Gel” dedi. Kalpler bazen bir randevudur.', 'mektup_sus'],
      [N, 'Dün gece Ege’ye sormuştun ve Ege “Vermedi, değil mi?” diye yazmıştı. Selin bunu bilmiyor; ya da biliyor, Ege ona da yazmış olabilir. Selin’in yüzünde bir hesaplaşmaya hazırlanan birinin ifadesi var.', 'mektup_ege'],
      [N, 'Sabah dörtte fırındaydın ve ellerin hâlâ hamur kokuyor; kutuya uzanan parmakların unlu. Selin bunu görüp bir an gülümsüyor, sonra gülümsemesini aceleyle geri alıyor.', 'sabah_firin'],
      [N, 'Sabah Selin’in kapısının koluna babanın simidini asmıştın. Selin simidi getirmiş; yarısı yenmiş, öbür yarısı peçeteye sarılı, elinde. “Sana” diyor. “Kalanı.”', 'sabah_selin'],
      [N, 'Sabah sahildeydin; bir balıkçı sana bir şey söyledi ama ne olduğunu hatırlamıyorsun. Denizin kokusu ise hâlâ montunda. Selin montuna bakıp “Sahil” diyor; Selin her şeyi koklar, bir gümrük köpeği gibi.', 'sabah_yalniz'],
      ['selin', 'İndir. Aç. Ben bakamam. Açtığında ben burada olacağım ama bakamam. İçinde ne olduğunu biliyorum. Yedi yıldır biliyorum.'],
      [N, 'Selin bunu söylerken kapı pervazını tırnağıyla kazıyor. Pervazda eski boy çizgileri var; annen her doğum gününde Selin’in boyunu oraya çizermiş. En üstteki çizgi on yedi yaş ve Selin tırnağını o çizginin üstünde gezdiriyor.'],
      [N, 'Merdivenin basamağı ayağının altında gıcırdıyor. Bu merdiveni baban, Selin bu odaya taşındığında kitaplığa yetişsin diye almıştı. Selin onu hiç kullanmadı; üst rafa kendisi tırmanırdı, çünkü merdiven de bir yardım sayılırdı.'],
      [N, 'Kutunun kenarını tutuyorsun; ağır değil. Karton yumuşamış, köşeleri ezilmiş, üstündeki ince toz tabakasında parmak izin kalıyor. Kutuyu kendine doğru çekiyorsun ve kutu raftan kayıyor.'],
      [N, 'Tam o anda telefonun çalıyor; mesaj değil, arama. Selin’inki de çalıyor. İki telefon, iki ayrı cepte, ekranda aynı isim: Baba. Baban hiç aramaz; sesli mesaj bile atmaz.'],
      [N, 'Açıyorsun ve gelen ses babanın değil; yaşlı, hırıltılı, korkmuş bir ses. Rıza Usta. “Evladım, baban elini yaktı. Fırının kapağı. Kötü. Gelin. Ben ambulans çağırdım, gelmedi. Gelin.” Sonra telefon kapanıyor.'],
      [N, 'Selin kapının eşiğinde bembeyaz. Telefonu elinden kayıp parkeye düşüyor, ekranı yukarı bakıyor ve “Baba” yazısı yanıp sönmeye devam ediyor. Kutu kollarının arasında, sen merdivenin üçüncü basamağında; içinde bir zarf kayıyor, bir kâğıt hışırdıyor. Ne yapacaksın?']],
      ipucu: 'Yedi yıllık bir kutu ile bir babanın eli. Kutuyu yanına almak, bırakmak ya da ablana vermek; bu gece kutunun kimin elinde olacağını belirler.',
      choices: [
        { t: 'Kutuyu koltuğunun altına al. Koş.', to: 'f1', set: 'kutu_yanimda', toast: 'Kutu kolunun altında, merdivenleri ikişer ikişer.' },
        { t: 'Kutuyu yere bırak. Koş.', to: 'f1', set: 'kutu_birak', toast: 'Kutu koşu bandının yanında kaldı.' },
        { t: 'Kutuyu Selin’in kucağına ver: “Bunu sen getir.”', to: 'f1', set: 'kutu_selin', guven: { selin: +1 }, toast: 'Selin kutuyu göğsüne bastırdı.' }] },

    f1: { set: 'sokak', on: ['baba', 'kemal'], lines: [
      [N, 'Kutuyu koltuğunun altına alıp merdivenleri ikişer ikişer iniyorsun. Kutu her basamakta kayıyor ve içindeki zarf her basamakta sesini bir kez daha duyuruyor. Selin arkanda koşuyor, kutuya hiç bakmıyor.', 'kutu_yanimda'],
      [N, 'Kutuyu koşu bandının yanına, yere bırakıyorsun; kapağı yarı açık kalıyor. Selin bir saniye durup kutuya bakıyor, sonra kapıyı çekip arkandan koşuyor. Oda boş, kutu açık.', 'kutu_birak'],
      [N, 'Kutuyu Selin’in kucağına veriyorsun. Selin onu göğsüne bir bebek gibi, bir kalkan gibi bastırıyor ve merdivenleri kutuyla iniyor. Yedi yıldır taşıdığı şeyi, şimdi yedi kat daha ağır taşıyor.', 'kutu_selin'],
      [N, 'Fırının sokağı. Pazar sabahı, sokak boş, kepenkler kapalı; bir tek Karaca Fırını’nın kepengi açık. Önünde küçük bir kalabalık var: simitçi, bakkal, iki komşu ve bir kedi. Ortada Rıza Usta duruyor, elleri titreyerek.'],
      [N, 'Fırının içinden yanık ekmek kokusu geliyor; ikinci tepsi fırında unutulmuş. Kepengin altından sokağa ince, kara bir duman sızıyor. Simitçi içeri dalıp tepsiyi çıkarıyor ve kaldırıma koyuyor: kırk ekmek, kırk kömür.'],
      [N, 'Baban kaldırımda bir tabureye oturmuş; sağ eli ıslak bir havluya sarılı, havlunun üstünde bir buz torbası. Yüzü bembeyaz, ama gözleri sakin. Seni görünce gülümsemeye çalışıyor: “Bir şey yok. Fırın kapağı. Yaşlandı. Ben de.”'],
      [N, 'Önlüğü hâlâ belinde; üstünde dedenin adı, Zafer, un içinde. Önlüğün bir köşesi yanmış, kahverengi, kıvrık bir kenar olmuş. Rıza Usta önlüğe bakıp bakıp gözlerini siliyor.'],
      [N, 'Rıza Usta anlatıyor: baban ikinci tepsiyi çıkarırken kapak oynamış, eli kapağın kenarına yapışmış. Rıza Usta elini suya sokmuş, havluya sarmış ve ambulansı aramış. Pazar sabahı yoğunmuş; yirmi dakika demişler.'],
      [N, 'Bu sabah dörtte bu fırındaydın; bu kapağı sen de açtın. Menteşesi gıcırdıyordu ve Rıza Usta “yağlarız” demişti. Yağlamadılar. Kimse yağlamadı.', 'sabah_firin'],
      [N, 'Sokağın başından bir korna sesi geliyor: gri, eski ama tertemiz bir araba. Direksiyonda pijamasının üstüne ceket, başına şapka geçirmiş Kemal Bey var. Arabayı kaldırıma yanaştırıp iniyor: “Bin Nihat. Ambulans beklenmez.”'],
      [N, 'Bu, on iki yıl önce park yeri yüzünden kavga edilen araba. Kemal Bey onu o yerden çekmiş, sonra o yere kimse park etmemişti; kapıcının damadı hariç. Araba on iki yıldır sokağın öbür ucunda duruyordu. Bu sabah ilk kez babanın önüne geldi.'],
      [N, 'Kemal Bey ile baban un çuvallarının üstünde çay içip birbirlerine kırk yıllık bir borcu anlatmışlardı. Bu sabah Kemal Bey, hiç sormadan, babanın koluna giriyor.', 'oy_kemal'],
      [N, 'Baban yönetici seçildiğinde Kemal Bey elini sıkıp “Tebrik ederim” demişti. Bu sabah babanın önünde durup şapkasını çıkarıyor: “Yöneticimizi hastaneye götürmek benim görevim.” Gülmüyor; tamamen ciddi.', 'oy_baba'],
      [N, 'Annen sokağın başında beliriyor; terlikle, saçı başörtüsünün altından taşmış, koşuyor. Annen koşmaz. Annen koştuğunda bütün sokak susar.'],
      [N, 'Annen babanın önünde durup önce sargıya, sonra babanın yüzüne bakıyor. Tek kelime etmeden önlüğün bağcıklarını çözüyor, önlüğü katlayıp koltuğunun altına sıkıştırıyor; yanık köşe dışarıda kalıyor.'],
      [N, 'Arabanın arka kapısı da ön kapısı da açık; Kemal Bey direksiyonda bekliyor. Baban bir eli havluda, öbürü Rıza Usta’nın omzunda, ayağa kalkıyor. Arabada babanın yanına bir kişi daha sığar. Kim binecek?']],
      ipucu: 'Bir arabada iki eski düşman, bir yanık el ve bir boş koltuk. O koltukta kim oturursa, yolda o konuşma yapılacak.',
      choices: [
        { t: 'Sen bin. Babanın elini tut.', to: 'f2', set: 'araba_ben', toast: 'Baban sağlam eliyle elini sıktı.' },
        { t: 'Annene yer aç: “Anne, sen bin.”', to: 'f2', set: 'araba_anne', guven: { selin: +1 }, toast: 'Annen arabaya bindi. Kapıyı sen kapattın.' },
        { t: 'Kemal Bey’e başını salla. Babanla baş başa gitsinler.', to: 'f2', set: 'araba_kemal', toast: 'Kemal Bey arabayı yavaşça çekti.' }] },

    f2: { set: 'hastane', on: ['baba', 'anne', 'arda'], lines: [
      [N, 'Arabaya biniyorsun ve baban sağlam eliyle elini sıkıyor. Yol boyunca kimse konuşmuyor; yalnızca Kemal Bey her kırmızı ışıkta “Az kaldı Nihat” diyor. Beş kırmızı ışık, beş kez “Az kaldı,” ve babanın eli her seferinde biraz daha gevşiyor.', 'araba_ben'],
      [N, 'Annen arabaya biniyor, kapıyı sen kapatıyorsun. Camın arkasında babanın sağlam elini annenin elinin içinde görüyorsun; annen babanın unlu bıyığını siliyor. Araba gidiyor ve sen sokakta, Rıza Usta’nın yanında kalıyorsun.', 'araba_anne'],
      [N, 'Kemal Bey arabayı yavaşça çekiyor. Arkalarından bakıyorsun: iki adam, ön koltukta yan yana. Kemal Bey bir şey söylüyor, baban acı içinde gülüyor; baban bir şey söylüyor, Kemal Bey başını sallıyor. On iki yıl, bir arabanın içinde, iki sokakta kapanıyor.', 'araba_kemal'],
      [N, 'Acil servis: biri titreyen floresan ışıklar, birbirine kenetlenmiş mavi plastik sandalyeler. Hemşire bankosunda bir monitör, bir saksı ve köşesi kıvrılmış bir “Lütfen sessiz olunuz” kâğıdı.'],
      [N, 'Bekleme salonunun köşesinde bir çay makinesi var. Üstünde “Bozuk” yazıyor, biri altına “Gerçekten” eklemiş, bir başkası da onun altına “Çalışıyor, vurun” yazmış. Bir adam vuruyor, makine çalışıyor ve gururla bir bardak sıcak su veriyor; çay değil, ama çaba takdire değer.'],
      [N, 'Baban içeride. İkinci derece yanık; genç, yorgun, gözlüklü Doktor Nesrin öyle diyor. “Pansuman, birkaç gün. Ama fırın yok bir süre.” Baban “Ne kadar?” diye soruyor, doktor “Bir ay” diyor. Babanın yüzünden yanığın acısından daha ağır bir şey geçiyor.'],
      [N, 'Bekleme salonu dolmaya başlıyor. Önce yüzü bembeyaz, kulaklığı boynunda Arda geliyor; arkasında Arda’nın unuttuğu montu taşıyan Defne. Kemal Bey arabayı park edip geliyor, kızını Arda’nın yanında görüyor ve bu sefer hiçbir şey demeden bir sandalyeye oturuyor.'],
      [N, 'Arda babasının yanına gidip ne yapacağını bilemeden duruyor. Sonra kulaklığını çıkarıp babanın boynuna takıyor ve telefonundan bir şey açıyor: babanın takımının geçen hafta kazandığı maçın özeti. Baban gülüyor; Arda tıp okumadı ama doğru ilacı biliyor.'],
      [N, 'Defne Arda’nın arkasından babana bir kese kâğıdı uzatıyor; içinde iki simit. “Fırınınızdan değil, kusura bakmayın. Sizinki kapalıydı.” Baban simidi alıyor: “Kayalar’ın kızı.” Bir soru değil bu; bir kabul.'],
      [N, 'Kemal Bey Arda’yı ve Defne’yi apartman toplantısında yan yana görmüş ve şapkasını düşürmüştü. Bu sabah o şapkayı kendi eliyle Arda’nın yanındaki boş sandalyeye koyuyor; bir yer ayırır gibi.', 'gurultu_arda'],
      [N, 'Selin ile Onur geliyor. Onur’un elinde bir poşet: yanık merhemi, gazlı bez, bir paket bisküvi. “Efendim, ben veterinerim ama yanık yanıktır efendim” diyor. Doktor Nesrin ona öyle bir bakıyor ki Onur poşeti bankoya bırakıp sessizce geri çekiliyor.'],
      [N, 'Selin kutuyu dizlerine koyup oturuyor ve bütün sabah bir kez bile bırakmıyor. Hemşire kutuya bakıp bir şey soracak oluyor, Selin’in yüzünü görünce vazgeçiyor; akıllı hemşire.', 'kutu_selin'],
      [N, 'Kutu senin koltuğunun altında. Mavi sandalyeye oturup kutuyu yanındaki sandalyeye koyuyorsun; bir yer kaplıyor ve kimse oraya oturmuyor. Selin kutuya bakmıyor.', 'kutu_yanimda'],
      [N, 'Baban pansumandan çıkıyor; eli bembeyaz bir sargının içinde, bir boks eldiveni gibi. Annenin yanına oturuyor. Annen sargıya bakıp hiçbir şey söylemiyor; sonra çantasından cam bezini çıkarıp babanın gözlüğünü siliyor. Gözlük temiz, ama bu annenin dilinde “korktum” demek.'],
      ['baba', 'Bir ay fırın yok. Rıza Usta tek başına açamaz. Yetmiş iki yaşında. Fırın bir ay kapanırsa, müşteri gider. Kemal’in unu çürür. Fırın bir daha açılmaz. Babamın fırını iki kere kapanmış olur.'],
      [N, 'Kemal Bey yerinde kıpırdanıyor: “Un çürümez Nihat. Ben çürütmem.” Baban ona bakıyor, Kemal Bey şapkasını dizinde çeviriyor. Bekleme salonunda iki adam, bir ay ve bir fırın.'],
      [N, 'Baban bunu kimseye bakmadan söylüyor, sonra sana bakıyor. Bu ay sana bu bakışı bir kez daha atmıştı: arife sabahı, kahvaltı masasında. Şimdi aynı bakış, sargılı bir elin üstünden geliyor.'],
      ['baba', 'Yarın sabah dörtte fırını biri açmalı. Rıza Usta’yla. Bir ay. Ben söylerim ne yapılacağını. Telefonla. Ama elleri olan biri lazım.'],
      [N, 'Annen babana, Arda sana, Selin kutuya, Kemal Bey yere bakıyor. Bütün bekleme salonu, çay makinesi dahil, bir cevap bekliyor. Ne diyeceksin?']],
      ipucu: 'Bir babanın fırını bir ay boyunca birinin elinde olacak. O eller sana mı, kardeşine mi ait olacak, yoksa fırın bir ay uyuyacak mı? Bu karar, düğün sabahı bile hatırlanacak.',
      choices: [
        { t: '“Ben açarım baba. Sabah dörtte.”', to: 'f3', set: 'firin_ac', toast: 'Baban sargılı elini kaldırdı, indirdi.' },
        { t: '“Arda açsın. Defne de yardım eder.”', to: 'f3', set: 'firin_arda', toast: 'Arda ağzını açtı, kapattı. Defne başını salladı.' },
        { t: '“Baba, bir ay kapansın. Sen iyileş. Fırın bekler.”', to: 'f3', set: 'firin_kapat', guven: { selin: +1 }, toast: 'Annen elini babanın dizine koydu.' }] },

    f3: { set: 'hastane', on: ['ege', 'alaz', 'selin'], lines: [
      [N, '“Ben açarım baba.” Baban sargılı elini kaldırıp indiriyor: “Hamura kızma.” “Biliyorum” diyorsun ve baban acıdan yüzü buruşarak gülüyor. Rıza Usta’yı arayıp telefonu sana uzatıyor. Rıza Usta tek nefeste konuşuyor: “Dörtte. Bir dakika geç kalma. Hamur beklemez. Biz hamuru bekleriz.”', 'firin_ac'],
      [N, 'Sabah dörtte o kapağı sen de açmıştın ve elin onu hatırlıyor. Bir ay boyunca her sabah açacaksın; bu sefer menteşeyi yağlayacaksın.', 'firin'],
      [N, '“Arda açsın.” Arda ağzını açıp kapatıyor. Defne başını sallıyor: “Ben bir kere hamur yoğurdum. Hukuk okuyorum ama elim hamura yatkın.” Kemal Bey kızına bakıp “Unu ben getiririm. Sabah üç buçukta, kapının önüne” diyor. Arda hayatında ilk kez bir yetişkin gibi başını sallıyor.', 'firin_arda'],
      [N, '“Bir ay kapansın.” Annen elini babanın dizine koyuyor; baban bir şey diyecek olurken annen önce davranıyor: “Nihat. Kırk yıl kapalı kaldı. Bir ay daha kapalı kalsın. Ama sen kal.” Baban gözlerini kapatıp başını annenin omzuna yaslıyor; bekleme salonunda, ilk kez.', 'firin_kapat'],
      [N, 'Öğleden sonra bekleme salonu dağılmıyor; Doktor Nesrin babayı bir gece müşahedede tutacak. Annen, sen ve Selin kalıyorsunuz. Arda ile Defne yemek almaya, Onur eczaneye, Kemal Bey de arabasını çekmeye gidiyor.'],
      [N, 'Otomatik cam kapı açılıyor ve Alaz giriyor, elinde bir paketle. Makinesi boynunda değil, çantasında; hastaneye makineyle gelmemiş. Haberi gruptan almış; Selin onu fotoğraf işleri için Karaca ve Aydın Düğün grubuna eklemişti. Selin’in pişman olduğu ilk ekleme bu olabilir.'],
      ['alaz', 'Babanız için. Ben hiçbir şey getiremedim. Sonra hatırladım. Fırının önünde bir sabah çektiğim kare. Babanızın elleri. Hamurun içinde. Sağlam.'],
      [N, 'Paketin içinde bir anlık fotoğraf var: babanın elleri, hamurun içinde, un bulutunun ortasında, turuncu ışıkta. Baban fotoğrafı sağlam eline alıp uzun süre bakıyor. “Bu benim elim mi?” diyor. “Bu dedemin eli.”', 'alaz_firin_davet'],
      [N, 'Paketin içinde bir anlık fotoğraf var; Fethi Bey’in albümündeki bir karenin fotoğrafı: düğün pastası, babanın elleri bıçakta, otuz iki yıl önce. Alaz bunu Fethi Abi’den rica etmiş. Baban sağlam eliyle fotoğrafı tutuyor: “Bu elle pastayı kestim. Gözlerim kapalıydı ama elim açıktı.”', '!alaz_firin_davet'],
      [N, 'Kapı bir daha açılıyor: Ege, elinde iki kahve ve bir ıhlamur, arkasında telefonu çantasında Sevim Hanım. Ege salonun ortasında Alaz’ı görüp duruyor, Alaz da duruyor. Bir an kapının iki yanında, iki bekçi gibi dikiliyorlar.'],
      [N, 'Sevim Hanım babanın yanına gidiyor; telefonu çantada, çantanın fermuarı kapalı. Babanın sağlam elini tutuyor: “Nihat Bey, dünürüm, geçmiş olsun.” Sonra annene dönüp sarılıyor ve annen bu sefer sarılmaya karşılık veriyor. İki dünür, bir hastane, bir kazandibi tabağından sonra.'],
      [N, 'Ege ıhlamuru Selin’e uzatıyor. Selin alıyor ama Ege’ye bakmıyor, dizindeki kutuya bakıyor. Ege de kutuya bakıyor ve üstündeki el yazısını okuyor: Dokunma. Yüzünden bir anlayış geçiyor. Kahveyi bankoya bırakıyor.', 'kutu_selin'],
      [N, 'Ege senin yanındaki sandalyede duran kutuya bakıyor; üstünde Selin’in el yazısı var. Yüzünden bir anlayış geçiyor. Sonra Selin’e dönüyor; Selin ıhlamuru ondan alırken eli titriyor.', 'kutu_yanimda'],
      [N, 'Dün gece Ege’ye mektubu kime verdiğini sormuştun, o da “Vermedi, değil mi?” diye yazmıştı. Şimdi Selin’e bakıyor; soru değil, cevap bekleyen bir bakış bu. Selin gözlerini kaçırıyor.', 'mektup_ege'],
      [N, 'Salonda boş sandalyeler var: biri Ege’nin yanında, kapıya yakın; biri Alaz’ın yanında, pencerenin önünde; biri de Selin’in yanında, kutunun öbür tarafında. Üç sandalye, üç ayrı gece. Hangi sandalye olduğu, hangi gece olacağını belirler. Nereye oturacaksın?']],
      ipucu: 'Bir hastane bekleme salonunda bir sandalye seçmek küçük bir iştir. Ama uzun bir gecede yanında kim oturursa, sabaha o kişiyle çıkarsın.',
      choices: [
        { t: 'Ege’nin yanına otur', to: 'f4', set: 'bekle_ege', guven: { ege: +1 }, toast: 'Ege kahvesinin yarısını sana uzattı.' },
        { t: 'Alaz’ın yanına otur', to: 'f4', set: 'bekle_alaz', guven: { alaz: +1 }, toast: 'Alaz pencereden bir kare çekmedi. Ama baktı.' },
        { t: 'Selin’in yanına otur', to: 'f4', set: 'bekle_selin', guven: { selin: +1 }, toast: 'Selin başını omzuna koydu.' }] },

    f4: { set: 'hastane', on: ['anneanne', 'anne', 'turgut'], lines: [
      [N, 'Ege’nin yanına oturuyorsun. Ege kahvesinin yarısını sana uzatıyor, sonra kulaklığını çıkarıp ikinizin arasına, sandalyenin kenarına bırakıyor; bir kulak ona, bir kulak sana. Hiçbir şey çalmıyor, ama kulaklık orada.', 'bekle_ege'],
      [N, 'Alaz’ın yanına, pencerenin önüne oturuyorsun. Dışarıda otopark, otoparkta Kemal Bey’in arabası, camında akşamın ilk ışıkları. Alaz makinesini çıkarmıyor; parmaklarıyla bir kadraj yapıp pencereye, sonra sana çeviriyor, sonra elini indiriyor.', 'bekle_alaz'],
      [N, 'Selin’in yanına oturuyorsun ve Selin başını omzuna koyuyor; kutu ikinizin dizlerinin üstünde, yarı yarıya. Selin gözlerini kapatıyor ama uyumuyor. Bir ara “Özür dilerim” diyor; neden olduğunu söylemiyor.', 'bekle_selin'],
      [N, 'Akşam yedide otomatik kapı bir kez daha açılıyor ve anneannen giriyor; bir kolu Turgut Dayı’nın kolunda, öbür elinde bastonu. Turgut Dayı onu Kuzguncuk’tan getirmiş. Anneannen salonun ortasında durup etrafına bakıyor, ama bakışı kimsenin yüzünde durmuyor.'],
      [N, 'Annen kalkıp annesine doğru yürüyor, anneannen de annene doğru. Aralarında bir sandalye var ve anneannen onu görmüyor. Dizi sandalyenin kenarına çarpıyor, metal metale bağırıyor, anneannen sendeliyor ve Turgut Dayı son anda yakalıyor.'],
      [N, 'Herkes bir an donup kalıyor. Annen annesine uzun uzun bakıyor. Anneannen gülüp “Bu sandalyeler de her yerde” diyor, ama sesi titriyor. Annen bir şey anlıyor; yüzünden geçiyor.'],
      [N, 'Annen anneannenin kolunu bir çocuğun kolunu tutar gibi, sımsıkı tutuyor ve anneannen kolunu çekmiyor. Kırk yıldır bir kızın annesi olan kadın, bir anlığına kızının çocuğu oluyor. İkisi de bunu fark ediyor ve ikisi de hiçbir şey söylemiyor.'],
      [N, 'Doktor Nesrin bankodan kalkıp anneannenin önüne çömeliyor. Kalem fenerini yakıp önce bir gözüne, sonra öbürüne tutuyor; sonra feneri söndürüp hiçbir şey yazmadan sana ve annene dönüyor.'],
      [N, 'Anneannen fenerin ışığına gülümsüyor: “Kızım, ben yetmiş sekiz yaşındayım. Benim gözüm bir şeyi görmüyorsa, o şey bakmaya değmiyordur.” Doktor Nesrin gülmüyor, ama elini bir saniyeliğine anneannenin dizine koyuyor.'],
      ['anne', 'Anne. Kaç zamandır? Söyle. Kaç zamandır görmüyorsun?'],
      [N, 'Anneannen cevap vermiyor. Doktor Nesrin yumuşak bir sesle anlatıyor: iki gözde de katarakt var ve ilerlemiş. Kısa bir ameliyatla düzelir, ama bekledikçe zorlaşır. Merdivenler, yazılar, yüzler; hepsi bulanık ve ne kadar beklenirse o kadar bulanık.'],
      [N, 'Anneannen okuyamadığını herkesten saklıyordu, gözlerinin görmediğini de. İki sır, tek bir perde. Hangisinin hangisinin arkasında durduğunu artık anneannen de bilmiyor olabilir.', 'okuma_sir'],
      [N, 'Anneannen okuma kursuna gittiğini annene “düğünden sonra” söyleyecekti. Şimdi annen gözleri soruyor. Anneannen sana bakıyor, ya da bakmaya çalışıyor; bulanık bir yüz görüyor, ama senin yüzünü tanıyor.', 'okuma_anne'],
      [N, 'Çarşamba akşamı kursa birlikte gitmiştiniz. Anneannen tahtadaki harfleri en ön sıradan bile okuyamadığı için hocadan büyük harfli bir kâğıt istemişti; hoca vermiş, o kâğıdı da sen tutmuştun.', 'okuma_ders'],
      [N, 'Turgut Dayı bir köşede duruyor, elindeki telefon titriyor: avukat. Açmıyor. Annesine bakıp kendi kendine mırıldanıyor: “Ameliyat parası. Ev satılsaydı...” Cümlesini bitirmiyor.'],
      [N, 'Erik ağacının arkasında sana borcunu anlatırken de aynı yüz vardı. Şimdi hastanenin köşesinde yine o yüz: bir annenin gözü, bir adamın borcu, bir ev. Hepsi aynı hesapta, aynı kırmızı rakamlarla.', 'tdayi_sor'],
      ['anneanne', 'Ameliyat olmam. Selin’in düğünü var. Ben düğüne göz bandıyla gidemem. Ne derler? Gelinin anneannesi korsan. Düğünden sonra. Belki.'],
      [N, 'Annen sana bakıyor, Doktor Nesrin sana bakıyor. Anneannen kimseye bakamıyor; ama eli senin koluna uzanıp onu buluyor. Ne diyeceksin?']],
      ipucu: 'Anneannen görmeden bir düğüne gitmek istiyor; okumayı öğrenmeden bir defter imzalamak. Onu şimdi ameliyata ikna etmek, düğünü beklemek ya da kararı ona bırakmak: üçü de düğün gününü değiştirir.',
      choices: [
        { t: '“Şimdi ol anneanne. Düğünü görmek için. Selin’i görmek için.”', to: 'f4b', set: 'ameliyat_simdi', guven: { selin: +1 }, toast: 'Anneannen elini sıktı. Uzun.' },
        { t: '“Düğünden sonra. Söz ver. Ben götüreceğim.”', to: 'f4b', set: 'ameliyat_sonra', toast: 'Anneannen “Söz” dedi. Turgut Dayı gözlerini sildi.' },
        { t: '“Sen bilirsin anneanne. Ama ben yanındayım.”', to: 'f4b', set: 'ameliyat_kendi', toast: 'Anneannen bir süre düşündü.' }] },

    f4b: { set: 'hastane', mood: 'gece', on: ['baba'], lines: [
      [N, '“Şimdi ol anneanne. Düğünü görmek için.” Anneannen elini uzun uzun sıkıyor, sonra Doktor Nesrin’e dönüyor: “Ne zaman?” “Haftaya.” Annen sessizce, cam bezini gözlerine bastırarak ağlamaya başlıyor. Düğüne iki ay var; anneannen düğünü görecek.', 'ameliyat_simdi'],
      [N, '“Düğünden sonra. Söz ver.” Anneannen “Söz” diyor. Turgut Dayı hiç saklamadan gözlerini siliyor. Annen annesinin elini tutuyor: “Düğünde ben senin gözün olurum.” “Ben de” diyorsun. Anneannen gülüyor: “İki göz. Tamam. Yeter.”', 'ameliyat_sonra'],
      [N, '“Sen bilirsin anneanne.” Anneannen bir süre düşünüyor: “Bana bir hafta verin. Bir kâğıdı okuyabiliyor muyum, bakacağım. Okuyabilirsem ameliyat düğünden sonra. Okuyamazsam, okuyabilmek için ameliyat.” Bunu kimse anlamıyor; sen anlıyorsun.', 'ameliyat_kendi'],
      [N, 'Akşam dokuz, babanın odası. İki yataklı bir oda; öbür yatak boş, çarşafı gergin. Perde yarı açık, dışarıda otoparkın lambaları. Baban yatağın kenarında, sargılı eli dizinde, öbür eliyle kapalı televizyonun kumandasını çeviriyor.'],
      [N, 'Annen anneanneyi taksiye bindirmeye indi; odada ikiniz kaldınız. Baban başıyla yatağın yanındaki sandalyeyi gösteriyor, oturuyorsun. Sandalyenin plastik koluna biri tükenmezle bir kalp çizmiş, içine iki harf yazmış; her yerde olduğu gibi, hastanede de.'],
      ['baba', 'Babam bu fırında öldü. Sana söylemiştim. Ama nasıl öldüğünü söylemedim. Sabah dörtte. Hamurun başında. Kalbi. Ben on iki yaşındaydım. Fırın o gün kapandı. Annem bir daha açtırmadı. Ben bankacı oldum. Hamura hiç dokunmadım. Kırk yıl.'],
      [N, 'Baban sargılı eline bakıyor. Bandajın altında bir şey zonkluyor ve baban o zonklamayı dinliyor gibi.'],
      ['baba', 'Emekli olduğum gün bankadan çıktım, fırının önünden geçtim. Kepenk paslı. Camında bir “Kiralık” yazısı. İkramiye cebimde. Annene sormadım. Size sormadım. Kendime bile sormadım. Kiraladım. Şimdi elim yandı. Annen bir şey demiyor. Annen bir şey demeyince ben her şeyi duyuyorum.'],
      [N, 'Bu ayın ilk sabahı, saat dörtte, fırının camından onu izlemiştin; ya da o seni götürmüştü. O sabah hamuru tezgâha vurup gülmüştü, annenin yanında iki aydır hiç gülmediği gibi. Şimdi aynı adam bir hastane yatağında, bir sargıya bakıyor.', 'firin'],
      [N, 'O sabah ona “İkramiye nerede?” diye sormuştun, o da “Hesap soran yoğurur” demişti. Şimdi kendi kendine hesap soruyor; ama yoğuracak eli yok.', 'baba_kizgin'],
      ['baba', 'Hata mı yaptım? Söyle. Sen dürüstsün. Bu evde en dürüst sensin; ya da en az yalan söyleyen. Bir babanın sorabileceği en zor şeyi soruyorum: hata mı yaptım?'],
      [N, 'Koridordan bir sedye geçiyor, bir hemşirenin terlikleri fısıldıyor, uzaktan bir bebek ağlıyor. Baban sana bakıyor. Bu akşam kaşında un yok; bu ay ilk kez kaşı temiz. Ne diyeceksin?']],
      ipucu: 'Bir baba sana hayatının kararını soruyor. Ona bir aklama, bir tebessüm ya da bir yön verebilirsin. Hangisini verirsen, fırının kepengi o cevapla açılıp kapanacak.',
      choices: [
        { t: '“Hayır baba. Hata değil. Dedem de öyle derdi bence.”', to: 'f5', set: 'baba_hata_yok', toast: 'Baban sağlam eliyle yüzünü sildi.' },
        { t: '“Belki. Ama hayatımda gördüğüm en güzel hata.”', to: 'f5', set: 'baba_guzel_hata', guven: { selin: +1 }, toast: 'Baban güldü. Acıdan yüzünü buruşturarak.' },
        { t: '“Bunu bana değil, anneme sor baba.”', to: 'f5', set: 'baba_anneyle', toast: 'Baban kapıya baktı. Annen eşikte duruyordu.' }] },

    f5: { set: 'hastane', mood: 'gece', on: [], lines: [
      [N, 'Gece on bir. Hastane koridoru boşalmış. Annen babanın odasında, sandalyede uyukluyor. Selin ile Onur eve gitti; kutuyla ya da kutusuz. Anneannen Turgut Dayı’yla gitti. Ege ile Alaz da ayrı ayrı ama aynı saatte çıktı ve kapıda birbirlerine aşırı nazik bir şekilde yol verdiler.'],
      [N, 'Babana “Hata değil” demiştin. Baban bir süre sessiz kalmış, sonra “Dedenin önlüğünü yıkatırım” demişti. “Yanık yeri kalsın ama. Hatıra.”', 'baba_hata_yok'],
      [N, 'Babana “En güzel hata” demiştin. Baban acıdan yüzünü buruşturarak gülmüş, sonra “Bunu annene söyleme” demişti. “Annen en güzel hatanın kendisi olduğunu düşünür.”', 'baba_guzel_hata'],
      [N, 'Babana “Anneme sor” demiştin ve annen tam eşikteydi. Baban sormuş, annen cevap vermemiş; gelip elini babanın sargılı elinin üstüne, bastırmadan koymuş. Sen odadan çıkarken annenin “Hata” dediğini duymuştun. “Ama benim de hatam.”', 'baba_anneyle'],
      [N, 'Koridorun sonunda büyük bir pencere var, dışarıda şehir. Camda floresanın titreyen ışığı ve senin yüzün. Elinde telefonun. Çok uzun bir gündü: bir kutu, bir yanık, bir göz. Bu gecenin içinden birine bir sesli mesaj kaydetmek istiyorsun.'],
      [N, 'Bu ay bir sürü mesaj okudun: yanlış gruplara gidenler, silinemeyenler, önizlemede yakalananlar. Hiçbirini sen yazmadın; sen hep okuyan oldun, görüldü atan. Bu gece ilk kez bir şey söylemek istiyorsun ve elinde bir telefondan başka hiçbir şey yok.'],
      [N, 'Koridorun öbür ucunda bir hemşire bir dosyayı kapatıyor, bir monitör bipleyip susuyor. Pencerenin altında, otoparkta, Kemal Bey’in arabası hâlâ duruyor; Kemal Bey içinde, şapkası yüzünde, uyuyor. Eve gitmemiş.'],
      [N, 'Telefonu açıyorsun ve sohbetler sıralanıyor: en üstte bugün yüz on mesajla Karacalar Resmi, altında Ege, altında Alaz, altında Selin. Parmağın listenin üstünde geziniyor. Kime konuşacaksın?']],
      ipucu: 'Uzun bir günün sonunda birine bir şey söylemek istiyorsun. Kime konuşacağını sen seçiyorsun. Ama bu gece yanlış gruba yazan sen olacaksın.',
      choices: [
        { t: 'Ege’ye kaydet', to: 'f6', set: 'ses_ege', guven: { ege: +1 }, toast: 'Kayıt tuşu kırmızı yandı.' },
        { t: 'Alaz’a kaydet', to: 'f6', set: 'ses_alaz', guven: { alaz: +1 }, toast: 'Kayıt tuşu kırmızı yandı.' },
        { t: 'Selin’e kaydet', to: 'f6', set: 'ses_selin', guven: { selin: +1 }, toast: 'Kayıt tuşu kırmızı yandı.' }] },

    f6: { set: 'hastane', mood: 'gece', on: [], lines: [
      [N, 'Ege’nin sohbetine basıp kayıt tuşunu basılı tutuyorsun: kırmızı bir nokta, bir saniye sayacı. Konuşmaya başlıyorsun; sesin koridorda yankılanıyor, kısık tutuyorsun.', 'ses_ege'],
      [N, '“Ege. Bugün bekleme salonunda bir kahveyi yarı yarıya içtik. Yedi yıl önce de böyleydi. Her şeyi yarı yarıya yapardık. Sonra sen gittin ve ben yarım kaldım. Bunu sana hiç söylemedim. Görüldü attım. Korktum. Hâlâ korkuyorum. Ama bugün bir babanın eli yandı ve ben bir şeyi anladım: Korkmak bir şeyi beklemek için iyi bir sebep değil. İşte. Söyledim. Şimdi silmeyeceğim.”', 'ses_ege'],
      [N, 'Alaz’ın sohbetine basıp kayıt tuşunu basılı tutuyorsun: kırmızı bir nokta, bir saniye sayacı. Konuşmaya başlıyorsun; sesin koridorda yankılanıyor, kısık tutuyorsun.', 'ses_alaz'],
      [N, '“Alaz. Bugün babama bir fotoğraf getirdin. Kimse ona bir şey getirmeyi düşünmedi; herkes bir şey sordu. Sen bir şey getirdin. Sen hep bir şey veriyorsun ve hiç almıyorsun. Bir kere bir şey al. Benden. On dördüncü madde varsa, ablama ben söylerim. Ben de bir şey almak istiyorum. Seni. İşte. Söyledim. Şimdi silmeyeceğim.”', 'ses_alaz'],
      [N, 'Selin’in sohbetine basıp kayıt tuşunu basılı tutuyorsun: kırmızı bir nokta, bir saniye sayacı. Konuşmaya başlıyorsun; sesin koridorda yankılanıyor, kısık tutuyorsun.', 'ses_selin'],
      [N, '“Abla. Kutunun içinde ne var biliyorum. Önizlemede okudum. Kızgın değilim. Ya da kızgınım, ama sana değil, yedi yıla. Bugün babamın eli yandı ve ben düşündüm ki bu ailede herkes birbirini korumak için bir şey saklıyor ve hepimiz yanıyoruz. Aç kutuyu. Benimle. Ege de bilsin. Hepimiz bilelim. İşte. Söyledim. Şimdi silmeyeceğim.”', 'ses_selin'],
      [N, 'Parmağını kaldırıyorsun ve mesaj küçük bir vınlamayla gidiyor. Ekrana bakıyorsun. Sohbetin en üstünde, kalın harflerle, grubun adı yazıyor: Karacalar Resmi. Otuz dört kişi.'],
      [N, 'Parmağın kaydırırken bir satır yukarı kaymış, ya da telefon bir satır aşağı. Bu ay bu ailede herkesin parmağı bir satır kaydı; şimdi sıra seninkine gelmişti. Hoş geldin, aile geleneğine.'],
      [N, 'Mesajın yanında iki gri tik, sonra bir mavi, sonra hepsi mavi. Gece on biri on yedi geçe, otuz dört kişinin on dokuzu uyanık. Bu ailenin uykusu hiç bu kadar hafif olmamıştı.'],
      [N, 'Kalbin kulaklarında atıyor, koridorun floresanı titriyor, camdaki yüzün bembeyaz. Telefonu ters çeviriyorsun; bu ay bu ailede herkesin yaptığı şeyi. Bir saniye sonra yine çeviriyorsun, çünkü ters çevirmek hiçbir zaman işe yaramadı.'],
      [N, 'İlk cevap on saniye sonra Nurten Teyze’den geliyor: üç ağlayan yüz. Ardından Turgut Dayı: “Yeğenim. Bravo.” Bir kuzen: “Bu kim?” Sonra babanın odasında, sandalyenin üstünde, annenin telefonu titriyor ve annen uyanıyor.'],
      [N, 'Mesajın üstünde iki seçenek beliriyor: “Benden sil” ve “Herkesten sil.” Herkesten silme süresi geçmemiş, ama on dokuz kişi çoktan dinledi. Bir de gruptan çıkma seçeneği var, bir de hiçbir şey yapmamak. Ne yapacaksın?']],
      ipucu: 'Bir sesli mesaj geri çekilebilir ama duyulan geri alınamaz. Onu silmek, kaçmak ya da sahiplenmek: her biri bu ailede senin sesinin nasıl hatırlanacağını değiştirir.',
      choices: [
        { t: '“Herkesten sil.” Hızlı.', to: 'f7', set: 'ses_sil', toast: 'Bu mesaj silindi. On dokuz kişi dinledikten sonra.' },
        { t: 'Gruptan çık', to: 'f7', set: 'ses_cik', toast: '“{ad} gruptan ayrıldı.” Yazısı otuz dört ekranda.' },
        { t: 'Gruba yaz: “Evet. Benim. Yanlış gruba. Ama doğru.”', to: 'f7', set: 'ses_sahiplen', guven: { selin: +1 }, toast: 'Annen grupta bir kalp attı. Sonra baban.' }] },

    f7: { set: 'hastane', mood: 'gece', on: ['anne'], lines: [
      [N, '“Herkesten sil.” Mesajın yerinde gri, eğik bir satır beliriyor: Bu mesaj silindi. Ama altında on dokuz kişinin tepkileri duruyor; ağlayan yüzler, kalpler, bir “Bravo.” Mesaj gitmiş, tepkiler kalmış; yangın sönmüş, duman ortalıkta.', 'ses_sil'],
      [N, 'Gruptan çıkıyorsun ve otuz dört ekranda bir satır beliriyor: “{ad} gruptan ayrıldı.” Bir dakika sonra annen seni geri ekliyor; grubun yöneticisi o ve kimse annenin grubundan ayrılamaz. Altında annenin mesajı: “Kimse bu gruptan ayrılmaz.” Bu bir tehdit mi, bir sevgi sözcüğü mü, ikisi aynı şey.', 'ses_cik'],
      [N, 'Gruba yazıyorsun: “Evet. Benim. Yanlış gruba. Ama doğru.” Annen bir kalp atıyor, sonra baban sargılı eliyle, tek parmakla bir kalp; sonra Arda. Sonra Turgut Dayı: “Bravo yeğenim. Ben de bir şey söyleyeyim mi?” Kimse ona cevap vermiyor.', 'ses_sahiplen'],
      [N, 'Annen elinde telefonuyla babanın odasından çıkıyor ve koridorda sana doğru yürüyor; terlikleri linolyumun üstünde fısıldıyor. Yanına gelip pencerenin önünde, yan yana duruyorsunuz.'],
      ['anne', 'Ben de babana bir kere yanlış mesaj attım. Otuz iki yıl önce. Mektup. O zaman telefon yoktu. Mektubu kendi annesine verdim, ona vereceğime. Annesi okudu. Düğünümüz o mektup yüzünden oldu. Annesi dedi ki: bu kızı bırakma.'],
      [N, 'Annen bunu hiç anlatmamıştı. Pencerenin camında annenin yüzü ve seninki yan yana; annen gülüyor, camdaki yansıması da gülüyor.'],
      ['anne', 'Bak. Bu aile yanlış mesajlarla kuruldu. Bizim aile. Babanın fırını bir yanlış mesajla ortaya çıktı. Arda’nın sevgilisi. Benim dünüre kraliçe demem. Şimdi sen. Hepsi yanlış gruba gitti ama hepsi doğru kişiye ulaştı. Bunu düşün. Ben gidip babana bakayım.'],
      [N, 'Mesajın Ege’ye gidecekti ve Ege bu grupta değil. Ama Nurten Teyze mesajı iyi niyetle, “Bu ne güzel” diye, Karaca ve Aydın Düğün grubuna iletti. Ege o grupta, Sevim Hanım da. Mesajın yanındaki tik maviye dönüyor: Ege dinledi. Nurten Teyze’nin iyi niyeti bir doğal afet.', 'ses_ege'],
      [N, 'Mesajın Alaz’a gidecekti ve Alaz bu grupta değil. Ama Selin onu bu sabah Karaca ve Aydın Düğün grubuna eklemişti ve Nurten Teyze mesajı iyi niyetle oraya iletti. Tik maviye dönüyor: Alaz dinledi. Nurten Teyze’nin iyi niyeti bir doğal afet.', 'ses_alaz'],
      [N, 'Mesajın Selin’e gidecekti ve Selin bu grupta; Selin de herkesle birlikte dinledi. Selin’in sırrı şimdi otuz dört kişinin önünde yarı açık: bir kutu, yedi yıl, bir “Ege de bilsin.” Selin’in adının altında “yazıyor” beliriyor ve kayboluyor.', 'ses_selin'],
      [N, 'Telefonun titriyor, tek satırlık bir mesaj: “Aşağıdayım. Hastanenin bahçesinde. Bankta.” Gönderen, mesajın gitmesi gereken kişi.'],
      [N, 'Annen telefonuna bakıp başını sallıyor: “Git. Babana ben bakarım. Otuz iki yıldır bakıyorum.” Sonra ekliyor: “Görüldü atma ama.”']],
      next: 'f8' },

    f8: { set: 'hastane', mood: 'gece', on: ['ege?ses_ege', 'alaz?ses_alaz', 'selin?ses_selin'], lines: [
      [N, 'Hastanenin bahçesi: bir bank, bir lamba, bir çöp kutusu, kurumuş bir çiçek tarhı. Lambanın ışığında, bankta Ege oturuyor; kulaklığı boynunda, telefonu elinde, ekranı kapalı. Seni görünce kalkmıyor.', 'ses_ege'],
      ['ege', 'Yanlış gruba yolladın. Otuz dört kişi. Artı yirmi iki. Annem dinledi. Annem bana “bu çocuğu bırakma” dedi. Senin annenin otuz iki yıl önce duyduğu cümle bu, değil mi? Annen bana anlattı. Grupta. Herkese.', 'ses_ege'],
      [N, 'Hastanenin bahçesi: bir bank, bir lamba, bir çöp kutusu. Lambanın ışığında, bankta Alaz oturuyor; makinesi yok, elinde limonsuz bir bardak su. Seni görünce ayağa kalkıyor, sonra ne yapacağını bilemeyip yine oturuyor.', 'ses_alaz'],
      ['alaz', 'Bir şey al dedin. Ben bir şey almayı bilmiyorum. Hayatım boyunca fotoğrafları verdim. Saklamadım. Bir tane sakladım. Sonra ikinci. Şimdi cebimde yedi tane var. Hepsi sen. Bunu da yanlış gruba yollarsam Selin Hanım beni gerçekten öldürür.', 'ses_alaz'],
      [N, 'Hastanenin bahçesi: bir bank, bir lamba, bir çöp kutusu. Lambanın ışığında, bankta Selin oturuyor; kucağında kutu yok, elleri boş. Hayatında ilk kez ellerini nereye koyacağını bilmiyor.', 'ses_selin'],
      ['selin', 'Otuz dört kişi duydu. Annem duydu. Turgut Dayı duydu. Nurten Teyze duydu ve iletti. Ege duydu. Ege bana yazdı: “Kutu.” Tek kelime. Beni yedi yıl sonra tek kelimeyle yakaladı.', 'ses_selin'],
      [N, 'Banka oturuyorsun; tahtası soğuk. Aranızda bir boşluk var, bayram fotoğrafındaki ve apartman basamağındaki gibi. Bu ay hep bir boşluğun iki yanında oturdun. Bu gece onu kim kapatacak?'],
      [N, 'Bekleme salonunda bütün öğleden sonra onun yanında oturmuştun. Şimdi bankta yine yanındasın ve aradaki boşluk, salondakinden küçük.', 'bekle_ege'],
      [N, 'Bekleme salonunda onun yanında, pencerenin önünde oturmuştun; parmaklarıyla bir kadraj yapmıştı. Şimdi bankta yine yanındasın ve aradaki boşluk, salondakinden küçük.', 'bekle_alaz'],
      [N, 'Bekleme salonunda onun yanında oturmuştun, başını omzuna koymuştu. Şimdi bankta yine yanındasın ve aradaki boşluk, salondakinden küçük.', 'bekle_selin'],
      [N, 'Hastanenin kapısından sirensiz bir ambulans çıkıyor; ışıkları dönüyor ama sesi yok. Bahçenin ağaçlarına mavi, kırmızı, mavi vuruyor, sonra köşeyi dönüp gidiyor. Bahçe yine sarı lambanın ışığına kalıyor.'],
      [N, 'Lambanın altından bir pervane geçiyor. Üst katlardan birinde bir ışık sönüyor; babanın odası değil, başka birinin babasınınki. Ne diyeceksin?']],
      ipucu: 'Bir sesli mesaj söyleyeceklerini söyledi. Şimdi yüz yüze ne kalıyor? Açık konuşmak, bir şakayla yumuşatmak ya da susup beklemek; bu bank bu gecenin sonunu belirleyecek.',
      choices: [
        { t: 'Boşluğu kapat. “Mesajdaki her kelime doğru.”', to: 'f9', if: 'ses_ege', set: 'yuz_acik', guven: { ege: +1 }, toast: 'Bankın tahtası gıcırdadı.' },
        { t: 'Boşluğu kapat. “Mesajdaki her kelime doğru.”', to: 'f9', if: 'ses_alaz', set: 'yuz_acik', guven: { alaz: +1 }, toast: 'Bankın tahtası gıcırdadı.' },
        { t: 'Boşluğu kapat. “Mesajdaki her kelime doğru.”', to: 'f9', if: 'ses_selin', set: 'yuz_acik', guven: { selin: +1 }, toast: 'Bankın tahtası gıcırdadı.' },
        { t: '“Bir dahaki sefere mektup yazacağım. Daha güvenli.”', to: 'f9', set: 'yuz_saka', toast: 'Bir kahkaha, bahçenin öbür ucuna kadar.' },
        { t: 'Bir şey söyleme. Yanında otur. Sabahı bekle.', to: 'f9', set: 'yuz_bekle', guven: { selin: +1 }, toast: 'Pervane lambanın etrafında üç tur attı.' }] },

    f9: { set: 'hastane', mood: 'safak', on: ['selin'], lines: [
      [N, 'Boşluğu kapatıyorsun: “Mesajdaki her kelime doğru.” Bankın tahtası gıcırdıyor, omuzlarınız değiyor. Bir süre hiçbir şey söylenmiyor. Sonra bir el senin elinin üstüne konuyor; sıcak, ve yanık değil.', 'yuz_acik'],
      [N, '“Bir dahaki sefere mektup yazacağım. Daha güvenli.” Bahçenin öbür ucuna kadar giden bir kahkaha patlıyor; bir hemşire pencereden “Şşşt” diyor. Kahkaha bir fısıltıya dönüyor ama bitmiyor. Yanından bir ses geliyor: “Mektup. Bu ailede mektuplar kutularda yaşlanır.”', 'yuz_saka'],
      [N, 'Hiçbir şey söylemiyorsun, yalnızca yanında oturuyorsun ve sabahı birlikte bekliyorsunuz. Pervane lambanın etrafında üç tur atıp gidiyor, gökyüzü bir ara kararmayı bırakıyor. Bazen bir cevap, bir gecenin tamamıdır.', 'yuz_bekle'],
      [N, 'Şafak sökerken hastanenin bahçesinin üstünde gökyüzü soğuk maviden sarıya dönüyor. Telefonun titriyor; Selin: “Babam uyandı. İyi. Kahvaltı istiyor. Fırın ekmeği istiyor. Kendi fırınının.” Altında: “Kutu evde. Odamda. Açılmadı.”'],
      [N, 'Selin koridorun penceresinden bahçeye bakıyor ve seni görüyor. Yanında kim olursa olsun el sallamıyor, yalnızca başını sallıyor. Sonra alnını cama dayıyor; camda küçük bir buğu beliriyor.'],
      [N, 'Bankın öbür yanındaki kişi kalkıyor; gece bitti. Ege kulaklığını boynuna takıp kapıya yürüyor ve bir kez dönüp bakıyor.', 'ses_ege'],
      [N, 'Bankın öbür yanındaki kişi kalkıyor; gece bitti. Alaz boş bardağını çöpe atıp kapıya yürüyor, bir kez dönüp parmaklarıyla bir kadraj yapıyor; kadrajın içinde sen varsın.', 'ses_alaz'],
      [N, 'Kalkmadan önce elini bir kez senin elinin üstüne koyup çekiyor ve kapıya kadar arkasına bakmadan yürüyor. Kapıda duruyor. Bakıyor.', '!ses_selin'],
      [N, 'Selin bahçeye inip yanına oturuyor; bir gecede iki kez aynı bankta, iki kez aynı boşluğu kapatan bir abla. “Yorgunum” diyor. “Yedi yıldır yorgunum. Bunu bugün fark ettim.”', 'ses_selin'],
      [N, 'Selin bahçeye iniyor ve bankın öbür yanında kim oturuyorsa ona kibar, yorgun bir baş selamı veriyor. Sonra senin öbür yanına oturuyor: bir bankta üç kişi. Selin dizüstünü getirmemiş, hiçbir şey getirmemiş; elleri yine boş.', '!ses_selin'],
      ['selin', 'Kutuyu açalım. Ama nasıl? Bu gece mi, eve gidince, ikimiz? Yarın mı, uyuduktan sonra, kafamız yerindeyken? Yoksa Ege de olsun mu? Mektup onun. Sesi onun. Ben yalnızca yedi yıl taşıdım.'],
      [N, 'Selin ilk kez senden bir tablo istemiyor; bir cevap istiyor. Ne diyeceksin?']],
      ipucu: 'Yedi yıllık bir kutunun açılacağı anı sen seçiyorsun. Hemen, dinlenince ya da asıl sahibiyle birlikte. Her biri o mektubun sana nasıl ulaşacağını değiştirir.',
      choices: [
        { t: '“Bu sabah. Eve gidince. İkimiz.”', to: 'f10', set: 'kutu_bugece', guven: { selin: +1 }, toast: 'Selin ayağa kalktı. Hiç tereddüt etmeden.' },
        { t: '“Yarın. Uyuyalım önce.”', to: 'f10', set: 'kutu_yarin', toast: 'Selin başını salladı. Rahatladı.' },
        { t: '“Ege de olsun. Onun mektubu.”', to: 'f10', set: 'kutu_ege', guven: { ege: +1 }, toast: 'Selin bir an gözlerini kapattı. Sonra telefonunu açtı.' }] },

    f10: { set: 'hastane', mood: 'safak', on: [], son: true, lines: [
      [N, 'Selin hiç tereddüt etmeden ayağa kalkıyor: “Bu sabah. İkimiz.” Bir adım atıp duruyor: “Babama ekmek götürelim önce. Fırın ekmeği. Kutu bekler. Yedi yıl bekledi.”', 'kutu_bugece'],
      [N, 'Selin başını sallıyor ve rahatlıyor; omuzları iniyor. “Yarın. Uyuyunca. Ben bu gece kutunun yanında uyuyacağım, kaçmasın diye.” Gülüyor; kutular kaçmaz. Ama sesinde bir korku var: bir gece daha açılmazsa bir gün daha, bir gün daha.', 'kutu_yarin'],
      [N, 'Selin bir an gözlerini kapatıyor, sonra telefonunu açıp yedi yıl sonra ilk kez doğrudan Ege’ye yazıyor: “Yarın akşam. Bizim ev. Eski odam. Bir kutu var. Senin.” Gönderiyor; bu sefer doğru kişiye.', 'kutu_ege'],
      [N, 'Fırın, sabah altı, kepenk yarıda. Rıza Usta içeride ilk tepsiyi çıkarıyor; ya tek başına, ya da yanında elleri hamurda biri var, bir aylık bir sözün ilk sabahında.'],
      [N, 'Kaldırımda dün simitçinin çıkardığı kömür olmuş ekmek tepsisi hâlâ duruyor. Biri üstüne bir kâğıt koymuş: “Geçmiş olsun Nihat Usta.” Mahalle babanı tek bir günde usta yapmış; bankada otuz yılda alamadığı unvan.'],
      [N, 'Bu sabah Rıza Usta’nın yanında değilsin; hastaneden çıkıp geldin, yarın başlayacaksın. Ama Rıza Usta seni görünce bir önlük uzatıyor: “Yarın mı? Bugün.” Önlüğü bağlayıp menteşeye yağ damlatıyorsun; geç kalmış bir özür gibi.', 'firin_ac'],
      [N, 'Rıza Usta’nın yanında Arda ve Defne var; Arda’nın saçında un, Defne’nin burnunda. Kapının önünde Kemal Bey’in bıraktığı iki çuval un. Arda ilk ekmeği çıkarıyor: oturmuş, yamuk, yanık. Rıza Usta onu alıp öpüyor: “İlk ekmek böyle olur.”', 'firin_arda'],
      [N, 'Kepengin üstünde annenin el yazısıyla bir kâğıt asılı: “Bir ay kapalıyız. Ustamız iyileşiyor. Karaca Fırını.” Rıza Usta içeride yalnızca tek bir ekmek pişiriyor, baban için; altın kenarlı.', 'firin_kapat'],
      [N, 'Telefonun titriyor: Karacalar Resmi, gönderen Anneanne. Bu bir sesli mesaj değil; bir yazı. Anneannenin gruba attığı ilk yazılı mesaj.'],
      [N, 'Mesaj tek satır, büyük harflerle. Harflerin arasındaki boşluklar yanlış, bir harf ters dönmüş, ama okunuyor: “İYİ Kİ VARSINIZ.”'],
      [N, 'Anneannenin kursunda büyük harfli kâğıdı sen tutmuştun; o kâğıttaki ilk kelime “İYİ” idi, hoca seçmişti. Anneannen bir hafta ona çalıştı. Şimdi o kelime otuz dört kişinin önünde duruyor.', 'okuma_ders'],
      [N, 'Anneannen okuyamadığını yalnızca sana göstermişti: mavi defter, A harfleri, yarım bir cümle. Şimdi bütün aileye bir cümle yazdı; yarım değil, tam.', 'okuma_sir'],
      [N, 'Grup susuyor; kimse ne yazacağını bilmiyor. Annen yazıp siliyor, Selin yazıp siliyor. Sonra Turgut Dayı, otuz dört kişinin önünde: “Anne, sen yazı mı yazdın?” Bir dakika sonra, yine büyük harflerle: “EVET. ÖĞRENDİM. SUS TURGUT.” Okuma yazmanın ilk getirisi: Turgut Dayı’yı yazılı olarak susturabilmek.'],
      [N, 'Selin de sen de ekrana bakıyorsunuz. Bu ay bu grupta bir sürü yanlış mesaj gitti; bu, ilk doğru mesaj. Ve onu yetmiş sekiz yaşında okumayı öğrenen bir kadın yazdı. Selin gülüyor, sonra ağlıyor, sonra yine gülüyor. Kutu ise eski odada, rafın dibinde ya da bir yatağın yanında, hâlâ bekliyor.']],
      gelecek: 'Kutu açılıyor. İçinde yedi yıllık bir mektup ve Selin’in sesiyle kaydedilmiş bir söz var. Bir de düğün için yer yok: salon battı, altmış dokuz gün kaldı.' }
  }
};
