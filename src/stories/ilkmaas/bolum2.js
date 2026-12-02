import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 2: "Üçüncü Fikir"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ofis (ofis; gece 'gece' ışığı), kafe (Köşe Kahve), ev (ev), iskele (Karaköy iskelesi, gece).
// Okunan 1. bölüm bayrakları: slogan_cesur / slogan_guvenli / slogan_ortak, kaan_itiraz / kaan_kabul / kaan_saka,
//   mezarlik_ac / mezarlik_sor, arda_konus / arda_tanimaz / arda_kac, merdiven_yaris / merdiven_birlikte,
//   kpss_canta / kpss_birak / kpss_baba, anneye_durust / anneye_yalan / anneye_sus, gec_kal / eve_git, nurten_dinle, ogle_kedi.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   ucuncu_sus / ucuncu_kagit / ucuncu_yok      Kaan'a üçüncü slogan
//   feride_nine / feride_genc / feride_tat      Feride Hanım'a soru
//   fikir_tolga / fikir_kaan / fikir_defne      "Demini Bekle" fikrini ilk kime anlattın
//   kpss_kayit / kpss_ertele / kpss_ret         KPSS başvurusu
//   arda_fikir / arda_sir / arda_parlak         Arda'ya Yalınkat'tan söz ettin mi
//   kredi_takim / kredi_ben / kredi_defne       fikrin kimin adına yazıldığı
//   yazici_gordu / defneyle_oku / kaana_cay     baskı gecesi (yazici_gordu: yazıcı ekranında "misafir" yazısını gördün)
//   hata_ustlen / hata_inkar / hata_saka        "Yalnıkat" hatası
//   gece_kaan / gece_arda / gece_ev             gecenin sonu
// Kanon: Tolga baskı gecesi 19.50'de "yeğenimin doğum günü" deyip çıkar. Basılan dört kopya toplanıp imha edilir; dördü de tam.
//   Hata yalnızca basılı v3'te var; Kaan dosyada düzeltir (v4), v4 hiç basılmaz.

export const cast = {};

export const bolum2 = {
  start: 'f0',
  nodes: {
    f0: { set: 'ofis', bolum: 'Bölüm 2 · Üçüncü Fikir', on: ['kaan'], lines: [
      [N, 'Saat sekiz yirmi dokuz ve Kaan’ın masasının önündesin. Kaan önce saate, sonra sana bakıyor; bir dakika erken geldiğini de bir yere not ediyor gibi. Bu adamın kafasında bir puantaj defteri var.'],
      [N, 'Ofis henüz uyanmamış. Brif yazıcının üstünde, kuyruğunu burnuna battaniye yapmış; pencerenin ardında Haliç gri ve sakin, köprüde ilk oltalar atılmış. Kaan’ın bardağında bugün tek kelime var: “Duble.” Demek ki bugün konuşmaya izin var.'],
      [N, 'Dün gece uyuyamadın. Önce Kaan’ın mesajı, sonra saat 01.12’deki o iki kulak. Kaan’a “Tamam” yazdın, öbürüne hiçbir şey yazmadın; ya da yazıp sildin. Fark eder mi? Telefonun klavyesine sorsan eder.'],
      [N, 'Dünkü cümlen hâlâ aklında: kırık olmayan tek şey sabah çayı. Kaan ona cesur, biraz da kaba demişti, ama aklında kalmış; bu sabah gözleri cebindeki kâğıtta.', 'slogan_cesur'],
      [N, 'Dünkü cümlen düzgündü, temizdi, tam sigorta şirketlerinin seveceği cinstendi. Bu sabah cebindeki kâğıtta öyle bir cümle yok; gece üçte yazıp iki kez karaladığın, biraz yaralı bir şey var.', 'slogan_guvenli'],
      [N, 'Dün Defne’yle birlikte yazmıştınız, bu sabah tek başınasın. Defne masasında kulaklığı takılı bir şey yazıyor ve sana bakmıyor; ama kulaklığından tek bir nota bile sızmıyor. Ya çok kısık dinliyor ya da hiç dinlemiyor.', 'slogan_ortak'],
      [N, 'Dün Kaan’a neden satamadığını sormuştun ve o da söylemişti: söyle, sonra sus. Bu sabah bunu ilk kez denemek istiyorsun; susmak, kâğıt üstünde kolay görünüyor.', 'kaan_itiraz'],
      [N, 'Dün kırmızı çizginin altına “Annene selam” yazmıştı. Bu sabah o kâğıt masasının köşesinde duruyor; çerçeveletmemiş, ama atmamış da. Kaan için bu neredeyse müzeye koymak demek.', 'kaan_saka'],
      [N, 'Dün gece çekmecedeki kâğıdının arkasında okuduğun cümle hâlâ kafanda: “Üçüncü fikri bekle.” Kaan bunu okuduğunu bilmiyor sanıyor; sen de bilmiyormuş gibi yapmayı deniyorsun.', 'mezarlik_ac'],
      [N, 'Dün gece çekmecenin neden boşaltılamadığını sormuştun. Bu sabah Kaan’ın gözleri biraz daha yumuşak; biraz, bir milim, mikroskopla bakılınca görülecek kadar.', 'mezarlik_sor'],
      ['kaan', 'Üçüncü hâl. Getirdin mi?'],
      [N, 'Cebindeki kâğıdı hissediyorsun: üç saatlik uykuyla yazılmış üç kelime. İyi mi? Bilmiyorsun. Kaan elini uzatmıyor, bekliyor, ve Haliç’ten gelen bir vapur düdüğü sessizliği senin yerine dolduruyor.']],
      ipucu: 'Kaan dün bir şey öğretti. Onu bugün uygulayan, onun aklında kalır. Uygulamayan da kalır, başka türlü.',
      choices: [
        { t: 'Kâğıdı açmadan söyle: “Bu ocak bizi bekliyor.” Sonra sus.', to: 'f0b', set: 'ucuncu_sus', guven: { kaan: +1 } },
        { t: 'Kâğıdı masasına bırak. Okusun.', to: 'f0b', set: 'ucuncu_kagit' },
        { t: '“Üçüncüsü henüz yok. Ama yolda.”', to: 'f0b', set: 'ucuncu_yok', guven: { defne: +1 } }] },

    f0b: { set: 'ofis', on: ['kaan', 'tolga'], lines: [
      [N, 'Söylüyorsun ve susuyorsun. Saniyeler geçiyor, Kaan’ın parmakları masanın üstünde kıpırdamıyor. Sessizlik uzadıkça içinde biri “bir şey de, bir şey de” diye bağırıyor; demiyorsun. Bu, hayatının en uzun beş saniyesi olabilir.', 'ucuncu_sus'],
      ['kaan', 'Bizi bekliyor. Ocak. Bizi bekliyor.', 'ucuncu_sus'],
      [N, 'Kaan cümleni kendi ağzında bir kez, sonra bir kez daha tekrarlıyor. Dudağının kenarı kıpırdıyor ve kırmızı kalem cebinden çıkmıyor; bu, onun dilinde ayakta alkış gibi bir şey olabilir.', 'ucuncu_sus'],
      [N, 'Kâğıdı masaya bırakıyorsun. Kaan okuyor: “Bu ocak bizi bekliyor.” Kalemi çıkarıp kapağını açıyor ve kâğıdın üstünde bir giyotin gibi tutuyor. Sonra kapağı kapatıyor. Çizmiyor.', 'ucuncu_kagit'],
      ['kaan', 'Çizmedim. Ama söyleseydin daha iyiydi. Kâğıt her zaman biraz ölüdür.', 'ucuncu_kagit'],
      [N, 'Kaan bir süre sana bakıp omuz silkiyor. “Dürüst” diyor. “Bu ofiste nadir bulunur. Yolda olanı bekleriz. Ama yol uzun değil.”', 'ucuncu_yok'],
      [N, 'Kapı açılıyor ve önce simit kokusu giriyor. Arkasından Tolga elinde poşetiyle geliyor ve sesi her zamanki gibi ofisin yarısını tek başına dolduruyor.'],
      ['tolga', 'Günaydın! Bugün susamlı ve susamsız, iki çeşit. Çıraklar, size susamlı, çünkü yeni başlayanın dişi sağlam olur.'],
      [N, 'Tolga simitleri dağıtırken Kaan’ın masasına da bir tane bırakıyor. Kaan başını kaldırıp teşekkür etmiyor, Tolga da beklemiyor; aralarında eski, alışılmış bir sessizlik var, iki komşunun ortak duvarı gibi.'],
      [N, 'Tolga kendi masasına oturup DÜNYANIN EN İYİ ABİSİ kupasına çay dolduruyor, kupayı yine gövdesinden kavrıyor ve sana göz kırpıyor.'],
      ['tolga', 'Üçüncüye kadar gittin mi çırak? Gittin, yüzünden belli. Aferin. Bugün bir şey olacak, ben bilirim. Kavanoz kokusundan bilirim.'],
      [N, 'Saat dokuzu çeyrek geçe Selma Hanım geliyor; ayakkabılarını rafa dizip kapıda terliklerini giyiyor. Arkasında elinde karton bir kutuyla bir kadın var.']],
      next: 'f1' },

    f1: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'defne'], lines: [
      [N, 'Kadın kırklarının ortasında: lacivert bir ceket, sıkı toplanmış saçlar, bileğinde erkek saati gibi iri bir saat. Yüzünde gülümseme yok, ama gözlerinin kenarındaki kırışıklıklar bir zamanlar çok güldüğünü ele veriyor.'],
      ['selma', 'Feride Hanım. Yalınkat Çay’ın pazarlama müdürü. Brifi kendisi getirmek istedi. Kâğıtla değil. Kutuyla.'],
      [N, 'Herkes Demlik’e geçiyor; toplantı odasının adı bu. Duvarları cam, ortada yuvarlak bir masa, masanın ortasında da gerçek bir demlik var. Feride Hanım kutuyu açıyor ve içinden on iki ince belli bardak, bir paket çay ve bir termos çıkıyor.'],
      [N, 'Kimse bir şey söylemeden herkese birer bardak çay dolduruyor. Seninkini koyarken bir an gözlerine bakıyor, sonra sana değil, bardağa konuşuyor.'],
      ['feride', 'Altmış yıl. Dedem bu çayı Rize’de, bir yamaçta, kendi elleriyle topladı. Babam fabrikayı kurdu. Ben de şimdi bu çayı yirmi yaşındaki birine satmaya çalışıyorum. Ve o yirmi yaşındaki kişi bana “çay annemin içeceği” diyor.'],
      [N, 'Feride Hanım bardağını kaldırıp kokluyor, bir yudum alıyor ve bardağı masaya bıraktıktan sonra hepinize tek tek bakıyor; sanki her birinizi ayrı ayrı demliyormuş gibi.'],
      ['feride', 'Rakamlar şunu söylüyor: yirmi beş yaş altı, kahveyi seçiyor. Soğuk, buzlu, pipetli, adı yabancı. Çay evde kalıyor, annede kalıyor. Ben çayı evden çıkarmak istemiyorum. Ben gençleri eve getirmek istiyorum. Çayın başına.'],
      ['feride', 'Bir şey daha. Parlak Reklam’ı da dinleyeceğim. Onlar büyük, onlar hızlı. Siz küçüksünüz. Küçük olanın tek şansı, büyüğün göremediğini görmek.'],
      [N, 'Selma Hanım yavaşça başını sallıyor, Kaan’ın çenesi bir milim kalkıyor. Tolga bardağını bırakırken bardak tabağa çarpıp ince bir ses çıkarıyor; masadaki herkes bu sesi biraz fazla duyuyor.'],
      [N, 'Kaan not almıyor, dinliyor. Defne not alıyor; mavi bir yapışkana, karınca harfleriyle. Tolga ise bardağını iki eliyle tutmuş, buharına bakıyor, sanki cevap orada yazıyormuş gibi.'],
      [N, 'Feride Hanım parmağıyla bardağın kenarında bir tur atıyor ve cam incecik bir ses çıkarıyor.'],
      ['feride', 'Sorusu olan var mı? Stajyerler. Siz. Sizin yaşınızdakiler için yapıyoruz bunu. Bir şey sorun bana. Gerçek bir şey.'],
      [N, 'Bütün masa sana dönüyor. Defne’nin kalemi duruyor, Kaan’ın parmakları masada donuyor. Çay buharı yüzüne vuruyor; kekik gibi değil, ıslak toprak gibi bir koku. Tam da sınav sorusu kokusu.']],
      ipucu: 'Bir müşteri sorusundan çok, kimin neyi sorduğunu hatırlar. Sorunun nereye baktığı, fikrinin nereye bakacağını söyler.',
      choices: [
        { t: '“Dedenizin yamacında ilk demlenen çay nasıl kokardı?”', to: 'f1b', set: 'feride_nine', guven: { kaan: +1 } },
        { t: '“Gençler çaydan değil, beklemekten mi kaçıyor sizce?”', to: 'f1b', set: 'feride_genc', guven: { defne: +1 } },
        { t: 'Soru sorma. Çayından bir yudum al, gözlerini kapat.', to: 'f1b', set: 'feride_tat' }] },

    f1b: { set: 'ofis', on: ['feride', 'kaan', 'tolga'], lines: [
      [N, 'Feride Hanım’ın yüzünde bir şey açılıyor ve kırışıklıklar gözlerinin kenarına geri dönüyor, uzun bir tatilden dönmüş gibi.', 'feride_nine'],
      ['feride', 'Yağmur. Yağmurdan sonra çıkan toprak. Dedem çayı demlerken hep pencereyi açardı. “Çay dışarıyı da içine almalı” derdi. Bunu kimse sormadı bugüne kadar.', 'feride_nine'],
      [N, 'Feride Hanım uzun uzun sana, sonra Defne’ye, sonra Kaan’a bakıyor.', 'feride_genc'],
      ['feride', 'Beklemekten. Evet. Çay beş dakika demlenir. Kahve otuz saniyede elinizde. Bunu hiç böyle düşünmemiştim. Beklemek. Belki de beklemek kötü bir şey değildir?', 'feride_genc'],
      [N, 'Bir yudum alıp gözlerini kapatıyorsun. Dilinin ucunda önce acı, sonra yumuşak bir şey. Gözlerini açtığında Feride Hanım sana bakıyor ve ilk kez gülümsüyor.', 'feride_tat'],
      ['feride', 'İşte. Bunu istiyorum. Birinin gözlerini kapatmasını. Kimse artık bir şey içerken gözlerini kapatmıyor.', 'feride_tat'],
      [N, 'Toplantı bitiyor. Feride Hanım bardakları kutuya geri dizerken bir tanesini, seninkini, masada bırakıyor. “Hediye” diyor. “Ajansa değil. Sana.”'],
      [N, 'Kapıda Selma Hanım’la tokalaşıyor. “Yedi hafta” diyor. “Parlak’ı da dinleyeceğim. Ama önce sizden bir ön sunum isterim. Gelecek cuma.”'],
      [N, 'Kapı kapanınca Kaan Demlik’in cam duvarının önünde kollarını kavuşturup Haliç’e bakıyor, sanki Haliç de brifin bir parçasıymış gibi.'],
      ['kaan', 'Bir hafta. Ön sunum. Herkes fikir getirsin. Kavanoza atmayın. Doğrudan bana getirin. Ya da kime güveniyorsanız ona.'],
      [N, 'Ve tam o anda, Feride Hanım’ın bıraktığı bardağa bakarken kafanın içinde bir şey yerine oturuyor: beklemek, beş dakika, demlenmek. Herkesin otuz saniyede bir şey istediği bir dünyada beş dakika beklemek.'],
      [N, 'Henüz bir slogan değil, bir his. İki kelime ağzının içinde dönüp duruyor: “Demini bekle.” Peki bunu kime söyleyeceksin?']],
      next: 'f2' },

    f2: { set: 'ofis', on: ['tolga', 'kaan', 'defne'], lines: [
      [N, 'Öğleye kadar fikir kafanın içinde büyüyor: kum saati gibi ince belli bir çay bardağı, bir gencin elinde; masada ters çevrilmiş bir telefon; beş dakika. Ekranda bir sayaç değil, bardakta yavaş yavaş koyulaşan bir renk.'],
      [N, 'Bunu birine anlatmazsan patlayacaksın. Ama kime? Ofis bir anda hem çok büyük hem çok küçük görünüyor.'],
      [N, 'Tolga ekranın önünde, her zamanki gibi kâğıda bir şeyler karalıyor; kupası yanında, kulpu sana dönük. Göz göze gelince başını kaldırıyor: “Ne var çırak, yüzün fikir kokuyor.”'],
      [N, 'Kaan kulaklığı takılı, ekranında Feride Hanım’ın rakamları, kulağında bir kalem. Yanına gidip “Bir fikrim var” desen ya kırmızı kalemi çıkarır ya da hiç çıkarmaz; ikisi de ayrı türden korkutucu.'],
      [N, 'Defne renk renk notlarını bir panoya diziyor: “Hız.” “Buz.” “Pipet.” “Anne.” Bir sana, bir panosuna bakıyor; o da fikir arıyor. Senin fikrini bilse kendi panosundan mı vazgeçer, yoksa sana daha sıkı mı rakip olur?'],
      [N, 'Merdivende yarıştığın Defne bugün ilk kez sana günaydın demedi. Belki yarışı unutmadı; belki de skor tabelasını hâlâ termosunun kapağında taşıyor.', 'merdiven_yaris'],
      [N, 'Merdivende birlikte çıktığın Defne’nin pembe notu hâlâ cebinde: “Ortak?” Soru işareti de yerinde duruyor, cevap bekleyen bir misafir gibi.', 'merdiven_birlikte'],
      [N, 'Nurten Abla kapının yanından seni izliyor. Dün anlattıklarını hatırlıyorsun: Kaan, Tolga’nın üstüne terfi etti. Burada bir fikir, kime söylediğine göre büyür ya da küçülür.', 'nurten_dinle'],
      [N, 'Brif yazıcıdan inip bacağına sürtünüyor; dün pirincini paylaştığın kedi seni unutmamış. Kaan bunu görünce bir kaşını kaldırıyor, sekiz yıllık bir istatistik bozuluyor çünkü.', 'ogle_kedi'],
      [N, 'Elinde Feride Hanım’ın bardağı var. Bir fikir ilk kime söylenirse biraz da onun olur; bunu kimse sana öğretmedi, ama biliyorsun.']],
      ipucu: 'Bir fikrin ilk dinleyeni, onun ilk sahibi gibidir. Bu sahiplik ileride sana dönebilir; iyi ya da kötü.',
      choices: [
        { t: 'Tolga’ya git. “Abi, bir dinler misin?”', to: 'f2t', set: 'fikir_tolga' },
        { t: 'Kaan’ın kulaklığına dokun. “İki kelimem var.”', to: 'f2k', set: 'fikir_kaan', guven: { kaan: +1 } },
        { t: 'Defne’nin panosuna yeni bir not iğnele: “Demini bekle.”', to: 'f2d', set: 'fikir_defne', guven: { defne: +1 } }] },

    f2t: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Tolga’nın masası ofisin en dağınık masası: kâğıt yığınları, eski dergiler, bir simit poşeti ve kenarları kıvrılmış bir plaket. Plaketin üstünde on yıllık bir toz tabakası, altında hâlâ parlayan bir yazı: “Yılın Metni.”'],
      [N, 'Tolga kalemi bırakıp sandalyesini sana çeviriyor ve bütün yüzüyle dinliyor; kaşları, bıyığı, kulakları, hepsi sende. Anlatırken bir kez bile araya girmiyor, ki Tolga için bu neredeyse oruç tutmak demek.'],
      [N, 'Bitirdiğinde bir süre susuyor, sonra elini masaya öyle bir vuruyor ki kupası zıplıyor ve çay taşıyor.'],
      ['tolga', 'Bu o. Çırak, bu o! Demini bekle. Beş dakika. Kahve otuz saniye, çay beş dakika; ama beş dakika senindir. Telefon ters, dünya ters, bir tek çay düz. Vay be.'],
      [N, 'Tolga önüne bir kâğıt çekip fikrini senin ağzından bir daha dinliyor ve her kelimeyi yazıyor. Altına kendi eklemelerini sıralıyor: “Telefonu ters çevir.” “Beş dakikalık sessizlik.” “Demlik saat.”'],
      ['tolga', 'Bunu Kaan’a ben götürmeyeyim; sen götür. Ama önce ben bir cilalayayım. Yarın sabah sana bir sayfa getiririm. Senin fikrin, benim sözlerim. Anlaştık mı?'],
      [N, 'Tolga konuşurken elleri havada; bir slogan söylüyor, siliyor, bir daha söylüyor. Gözleri on yıl önceki plaketin parıltısıyla parlıyor, senin fikrin onu bir anda gençleştirmiş gibi.'],
      [N, 'Kâğıdı katlayıp kalın, kahverengi, köşeleri yumuşamış defterinin arasına koyuyor. Sonra kupasını kaldırıp sana bir şerefe yapıyor; tabii ki gövdesinden tutarak.'],
      [N, 'İçinde tuhaf bir hafiflik var. Fikrini birine verdin ve o birisi onu sevdi; ama fikir artık iki yerde duruyor: senin kafanda ve Tolga’nın defterinde.']],
      next: 'f3' },

    f2k: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Kaan kulaklığını çıkarıp sana bakıyor ve bekliyor. İki kelimeni söylüyorsun: “Demini bekle.” Sonra bu sabahki gibi susuyorsun; ikinci kez daha az acıtıyor.'],
      [N, 'Kaan bir şey demiyor. Ekrandaki rakamlara, sonra yeniden sana, sonra pencereye bakıyor; Haliç’te bir vapur iskeleye yanaşıyor ve halatlar atılıyor.'],
      ['kaan', 'Açıkla. Bir dakika. Bir cümle fazla olursa keserim.'],
      [N, 'Açıklıyorsun: beş dakika, ters çevrilmiş telefon, bardakta koyulaşan renk. Bir dakikayı on saniye geçiyorsun ve Kaan seni kesmiyor. Kaan’ın kesmediği on saniye, ofiste efsane olur.'],
      ['kaan', 'Bu iyi. Bunu kimseye söyleme. Bir hafta. Ön sunuma kadar. Bunu senden başkası duymadı, ben duydum. İkimiz biliyoruz. Bırak öyle kalsın.'],
      [N, 'Kaan kırmızı kalemi çıkarıp bir kâğıda yazıyor: “Demini bekle.” Altına ne bir çizgi ne bir K. Kâğıdı katlıyor ve kendi cebine koyuyor; mezarlığa değil, cebine.'],
      [N, 'Kaan’ın yüzünde, bir çocuğun yeni oyuncağını eline aldığında beliren şey kısa bir an görünüp hemen siliniyor. Kulaklığını yeniden takıyor, ama ekrana değil, cama bakıyor.'],
      [N, 'Masana dönerken ensende bir sıcaklık var. Kaan’ın bakışı mı, pencereden vuran güneş mi, bilmiyorsun; ikisine de şikâyetin yok.']],
      next: 'f3' },

    f2d: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Notu Defne’nin “Hız” notunun tam karşısına iğneliyorsun. Defne uzun uzun bakıyor, sonra “Hız” notunu söküp avucunda buruşturuyor.'],
      ['defne', 'Bu seninki mi? Demini bekle? Herkes hız diyor, sen bekle diyorsun. Bu ya çok aptalca ya da çok iyi.'],
      [N, 'Defne panosunu baştan diziyor ve senin notunu ortaya koyup etrafını kendi notlarıyla çeviriyor: “Telefon.” “Sessizlik.” “Anne.” Anne notunu bir an elinde tutuyor, sonra onu da ortaya yakın bir yere iliştiriyor.'],
      ['defne', 'Biliyor musun, bunu bana söylememen gerekirdi. İkimizden biri kalacak. Ben olsam kimseye söylemezdim. Ama söyledin. Bu ya aptallık ya da...'],
      [N, 'Cümlesini bitirmiyor. Onun yerine yeşil bir yapışkan nota bir şey yazıp masana yapıştırıyor: “Ortak. Bu sefer ben soruyorum.”'],
      [N, 'Panonun önünde bir süre yan yana duruyorsunuz. Defne’nin omzu omzuna değiyor ve geri çekmiyor. Kulağının arkasına bir kalem sıkıştırıp unutmuş; sen de söylemiyorsun, bu da senin küçük sırrın olsun.'],
      [N, 'Defne kulaklığını takıyor ve bu sefer gerçekten müzik açıyor; hafif, sözsüz bir şey, sesi sana kadar geliyor. Demek bu kez gerçekten çalışıyor.']],
      next: 'f3' },

    f3: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Saat on iki buçuk ve telefonun titriyor. Annen, her gün on iki buçukta; dün de, bugün de, büyük ihtimalle ömür boyu. Atom saatleri annene bakıp ayar yapıyor.'],
      [N, 'Mutfağa geçip kırık kapaklı çay ocağının yanında açıyorsun. Annenin sesi telefondan taşıyor, arkada babanın radyosu çalıyor.'],
      ['anne', 'Kabı açtın mı? Hepsini yedin mi? Bugün kaç kişi yedi? Anlatma, anladım. Dinle şimdi. KPSS başvurusunun son günü cuma. Bu cuma. Dayın her şeyi ayarlamış, sen yalnızca internetten gir, kaydol. Yarım saat.'],
      [N, 'Dün gece annene deneme süresinin üç ay olduğunu söylemiştin ve annen bunu unutmamış. Sesinde bir “ben demiştim” yok, ama bir “üç ay sonra ne olacak” var.', 'anneye_durust'],
      [N, 'Dün gece annene kadrolu olduğunu söylemiştin. Annen şimdi “kadrolu ama yine de kaydol” diyor ve yalanın üstüne bir sıra tuğla daha örülüyor.', 'anneye_yalan'],
      [N, 'Dün gece annene hiçbir şey söylememiştin. Annen bugün daha çok konuşuyor, sanki susulan şeylerin boşluğunu kelimelerle doldurmak istiyormuş gibi.', 'anneye_sus'],
      [N, 'Kitap hâlâ çantanda. Ağırlığını unuttun sanıyorsun ama omzun unutmadı, omuzlar kin tutar.', 'kpss_canta'],
      [N, 'Baban sabah kitabı masadan alıp kendi komodinine götürmüş. Annen bunu söylerken sesi biraz kırık: “Baban çözüyor. Senin yerine.”', 'kpss_birak'],
      [N, 'Annen kitabın gazetenin arasından çıktığı hikâyeyi bugün dayına da anlatmış. Dayın gülmemiş; tapu müdürlüğünde mizah ayrı bir dilekçeyle istenir.', 'kpss_baba'],
      ['anne', 'Bak, ben bir şey demiyorum. Reklamda kal, sevdiysen kal. Ama bir kapı da açık dursun. Devlet kapısı kapanmayan kapıdır. Kaydol, gir, gir girme, puanın olsun elinde.'],
      [N, 'Mutfağın kapısında elinde boş bir kupayla Nurten Abla duruyor. Çay doldurmaya gelmiş ama doldurmuyor, dinliyor; göz göze gelince omuz silkiyor ve dinlediğini saklama zahmetine bile girmiyor.'],
      [N, 'Annenin sesi kulağında, Nurten Abla’nın bakışı yüzünde ve telefonu tutan elin terliyor; iki cephede birden savaş açılmış gibi.']],
      ipucu: 'Bir başvuru formu yalnızca bir form değil; annenin gece rahat uyuması, belki de seninki. Ama bir gün o kapıdan geçmek isteyip istemediğine de karar vermen gerekecek.',
      choices: [
        { t: '“Tamam anne. Akşam kaydolurum.”', to: 'f3b', set: 'kpss_kayit', guven: { anne: +1 } },
        { t: '“Düşüneyim anne. Cumaya kadar söylerim.”', to: 'f3b', set: 'kpss_ertele' },
        { t: '“Kaydolmayacağım anne. Burada kalmak istiyorum.”', to: 'f3b', set: 'kpss_ret', guven: { anne: -1, kaan: +1 } }] },

    f3b: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Annen bir an susuyor, sonra sesi yumuşuyor. “Aferin. Akşam beraber doldururuz. Baban da bakar, gözlüğünü bulursa.” Telefon kapanıyor ve omuzların bir parmak iniyor.', 'kpss_kayit'],
      [N, 'Annen “Düşün” diyor. “Düşünmek iyidir. Ama cumadan sonra düşünecek bir şey kalmaz.” Telefon kapanıyor ve kafanın içinde bir saat tik takları saymaya başlıyor.', 'kpss_ertele'],
      [N, 'Annen uzun süre bir şey demiyor; babanın radyosu bile susmuş gibi. Sonra yalnızca “Peki” diyor. Bu evde “peki” en ağır kelimedir, ve telefon kapanıyor.', 'kpss_ret'],
      ['nurten', 'Annen mi? Her gün on iki buçuk. Benimki de öyleydi. Yirmi altı yıl önce, ilk gün. “Muhasebe ne kızım, öğretmen ol.” Öğretmen olmadım. Annem hâlâ küs. Şaka. Değil.'],
      [N, 'Nurten Abla kendi kupasını dolduruyor. Kupanın üstünde solmuş bir fotoğraf var: okul önlüğü, iki örgülü saç, eksik bir ön diş. Kızı mı, kendisi mi? Sormuyorsun, ama Nurten Abla baktığını görüp kupayı sana çeviriyor.'],
      ['nurten', 'Kızım. Şimdi otuz yaşında, Almanya’da. Mühendis. Annem razı oldu ona; torun mühendis olunca kız muhasebeci olsa da olur, dedi. Böyle işte bu aileler. Biri kapıdan girer, biri pencereden.'],
      [N, 'Nurten Abla lokum kutusunu açıp bir tane uzatıyor ve pudra şekeri parmaklarına yapışıyor. Bu ofiste lokum, dedikodunun giriş bileti.'],
      ['nurten', 'Bak, sana bir şey söyleyeyim. Ben bir şey demiyorum ama... Kaan ile Tolga dün gece bir kavga ettiler. Merdivende. Ben çıkarken duydum. Tolga “Bu müşteri benim de müşterim” diyordu. Kaan bir şey demedi. Kaan hiç bir şey demez zaten, insanı öyle deler.'],
      [N, 'Lokum ağzında eriyor. Nurten Abla’nın gözleri ofise, Tolga’nın masasına dönük; Tolga orada değil, ama kupası orada, kulpu yine dışarı dönük.'],
      ['nurten', 'Ben aşağı iniyorum. Örgümü bitireceğim. Sen de in istersen. Köşe Kahve’nin yeni barmeni, diyorlar, bardaklara tilki çiziyor. Kime çiziyor acaba? Ben bir şey demiyorum.'],
      [N, 'Nurten Abla bilmiş, yarım bir gülümsemeyle gülümsüyor. Nereden biliyor? Yoksa bilmiyor da yalnızca olta mı atıyor? Bu ofiste kimin neyi bildiğini bilmek, en zor iş; Nurten Abla ise bu işin ustası.']],
      next: 'f4' },

    f4: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve öğlen kalabalık. Tuğla duvarlar, çıplak ampuller, bir köşede laptopuna eğilmiş biri; kahve makinesi tıslıyor ve tezgâhın arkasında yeşil önlük hareket ediyor.'],
      [N, 'Arda seni görünce bir an duruyor. Elleri sütü köpürtmeye devam ediyor, gözleri sende; süt taşıyor ve fark etmiyor. Bir baristanın sütü taşırması, bir cerrahın neşteri düşürmesi gibidir.'],
      ['arda', 'Geldin. Sütlü, şekersiz, çok sıcak.'],
      [N, 'Dün ona gülümsemiş, hâlâ tilki çizdiğini söylemiştin. Bugün tezgâhta, bardağının yanında üstüne tilki çizilmiş bir peçete var ve tilki bu sefer patisinde küçük bir çay bardağı tutuyor.', 'arda_konus'],
      [N, 'Dün ona “Tanışıyor muyuz?” demiştin. Bugün bardağına isim yazmamış, yalnızca bir soru işareti koymuş; soru işaretinin noktası da bir tilkinin burnu.', 'arda_tanimaz'],
      [N, 'Dün kahveni almadan kaçmıştın. Bugün Arda bardağını sen girmeden hazırlayıp tezgâhın köşesine koymuş. Her öğlen hazırlıyor olabilir mi? Buna hem sevinmek hem korkmak mümkün.', 'arda_kac'],
      [N, 'Dün gece 01.12’deki mesajına cevap vermedin. Arda bunu söylemiyor, ama bardağı uzatırken parmakları bir saniye fazla bardakta kalıyor.'],
      ['arda', 'Bir şey diyeceğim, kızma. Akşamları Parlak Reklam’a çizim yapıyorum. Storyboard. Kare kare reklam taslağı. Para iyi. Bugün bir mail geldi: “Yalınkat Çay için hazırlık.” Sizin ajans da mı giriyor?'],
      [N, 'Arda bunu bir süt köpüğü kadar hafif söylüyor, ama gözleri bardakta değil, sende; bekliyor.'],
      [N, 'Cebindeki fikir ağırlaşıyor: demini bekle, bir haftalık bir sır. Arda iki yıl boyunca bütün sırlarını bilen kişiydi; şimdi rakip ajansa çizim yapıyor. Hayat bazen fazla senaryo gibi.'],
      [N, 'İki yıl önce bir gece, Eskişehir’de bir yurt odasında ona bütün hayallerini anlatmıştın: reklam, İstanbul, bir gün kendi ajansın. O da kendininkileri anlatmıştı: bir çizgi roman, küçük bir stüdyo, bir köpek. Köpeği almış mı? Sormuyorsun.'],
      [N, 'Kahve makinesi yeniden tıslıyor, biri siparişini bekliyor, ama Arda yerinden kıpırdamıyor. Ne diyeceksin?']],
      ipucu: 'Bir sır, kimle paylaşıldığına göre değil, kimin kulağına gidebileceğine göre ağırlaşır. Arda’ya ne kadar güveniyorsun?',
      choices: [
        { t: 'Anlat. “Demini bekle. Bir çay, beş dakika.” Ona güveniyorsun.', to: 'f4b', set: 'arda_fikir', guven: { arda: +1 } },
        { t: '“Ajans işi, konuşamam.” Kibarca gülümse.', to: 'f4b', set: 'arda_sir' },
        { t: 'Soruyu çevir: “Parlak sana ne çizdiriyor peki?”', to: 'f4b', set: 'arda_parlak', guven: { arda: -1, kaan: +1 } }] },

    f4b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Anlatıyorsun. Arda dinlerken eli kendiliğinden bir peçeteye uzanıyor ve bir bardak çiziyor; içinde koyulaşan bir renk, yanında ters çevrilmiş bir telefon.', 'arda_fikir'],
      ['arda', 'Bu güzel. Bu çok sen. Sen hep beklerdin. Otobüsü, yağmurun dinmesini, benim... neyse. Bunu kimseye söylemem. Parlak’a hiç söylemem. Söz.', 'arda_fikir'],
      [N, 'Peçeteyi katlayıp sana veriyor, bir de söz veriyor. İki yıl önce de bir söz vermişti, otogarda, yağmurda. O sözü tuttu mu? Hatırlamıyorsun; hatırlamak da istemiyorsun.', 'arda_fikir'],
      [N, 'Arda başını sallıyor. “Haklısın” diyor. “Ben de söylemezdim. Söylemem de zaten.” Ama gözlerinde küçük bir kırgınlık var; eskiden ona her şeyi söylerdin, hava durumunu bile.', 'arda_sir'],
      [N, 'Bardağının üstüne ağzında fermuar olan bir tilki çiziyor. İstemeden gülüyorsun, Arda da gülüyor; sır saklamanın bu kadar sevimli bir logosu olabileceği aklına gelmezdi.', 'arda_sir'],
      [N, 'Arda’nın yüzü bir an kapanıyor, sonra omuz silkiyor. “Kare kare ne derlerse” diyor. “Bir çay bardağı, bir genç, bir sahil. Henüz fikirleri yok. Fikir bekliyorlar. Bir yerden.”', 'arda_parlak'],
      ['arda', 'Bana casus muamelesi yapma {ad}. Ben kahve yapıyorum. Akşamları çizim yapıyorum. Kiramı ödüyorum. O kadar.', 'arda_parlak'],
      [N, 'Ofise dönerken bardağın sıcak, merdiven yine seksen altı basamak. Kırk üçüncü basamakta durup bardağın üstündeki çizime bakıyorsun.'],
      [N, 'Arda’ya ne kadar güveniyorsun? Bu soruyu iki yıl önce sorsalar düşünmeden cevap verirdin. Şimdi cevap yerine bir basamak daha çıkıyorsun.']],
      next: 'f5' },

    f5: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Pazartesi ve ön sunuma dört gün var. Demlik’te yuvarlak masanın etrafında herkes toplanmış; duvardaki pano dolmuş, her fikir bir kâğıtta, her kâğıt bir raptiyede idam sırasını bekliyor.'],
      [N, 'Kaan elinde kırmızı kalemle panonun önünden tek tek geçiyor; birini söküyor, birini bırakıyor, birinin üstüne çizgi çekiyor. Defne’nin “Buz” notu gidiyor, Tolga’nın “Anneanne çayı” gidiyor. Kırmızı kalem bugün hasat yapıyor.'],
      [N, 'Sonra bir kâğıdın önünde duruyor. Üstünde iki kelime var: “Demini bekle.”'],
      [N, 'Kaan bu kâğıdı cuma akşamı, herkes gittikten sonra kendi eliyle iğnelemişti; senin söylediğin iki kelime, onun el yazısıyla.', 'fikir_kaan'],
      [N, 'Kâğıt Tolga’nın el yazısıyla, altında onun eklediği satırlar: “Telefonu ters çevir. Beş dakikalık sessizlik.” Köşede küçük bir “T.” var. Ama fikrin ilk kelimesi senin ağzından çıkmıştı.', 'fikir_tolga'],
      [N, 'Kâğıt Defne’nin panosundan gelme; yeşil bir yapışkan not, ama el yazısı senin. Defne notu buraya kendisi taşımış ve yanına kendi notunu iğnelemiş: “Ortak.”', 'fikir_defne'],
      ['kaan', 'Bu. Ön sunumda bununla gidiyoruz. Demini bekle. Ana fikir bu. Geri kalanını bunun etrafına kuracağız. Kimin fikri bu?'],
      [N, 'Herkes susuyor. Selma Hanım kapının yanında, terlikleri halının üstünde; gözlüğünü başından indirip burnunun ucuna takıyor. Bunu yalnızca bir şeyi gerçekten görmek istediğinde yapar.'],
      [N, 'Tolga sıcak, abi gibi gülerek sana bakıyor; gözleri “Söyle çırak” diyor. Defne kalemini sıkıyor, Kaan kırmızı kalemin kapağını parmağının ucunda döndürüyor. Odadaki herkes bir şey bekliyor, ama herkes başka bir şey.'],
      ['selma', 'Burada fikirler kimsenin değildir, derim hep. Ama kadroya bir kişi alınacak. Kimin fikri olduğu, kâğıda kimin adıyla yazılacağı... Bu sefer önemli. Söyleyin.'],
      [N, 'Panonun önündeki kâğıt pencereden gelen rüzgârla hafifçe kıpırdıyor. İki kelime; senin iki kelimen. Ya da artık hepinizin.']],
      ipucu: 'Bir fikre adını yazdırmak seni görünür kılar. Görünür olmak bu ofiste hem kalkan hem hedef.',
      choices: [
        { t: '“Takımın fikri. Ben yalnızca ilk iki kelimeyi söyledim.”', to: 'f5b', set: 'kredi_takim', guven: { defne: +1 } },
        { t: '“Benim fikrim. Adımı yazın.”', to: 'f5b', set: 'kredi_ben', guven: { kaan: +1, defne: -1 } },
        { t: '“Defne’yle birlikte geliştirdik. İki adımızı yazın.”', to: 'f5b', set: 'kredi_defne', guven: { defne: +2, kaan: -1 } }] },

    f5b: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Selma Hanım gözlüğünü yeniden başına kaldırıyor. “Takım” diyor. “İyi. Ama ben ilk iki kelimeyi kimin söylediğini de hatırlarım.” Tolga sana göz kırpıyor, Kaan yavaşça başını sallıyor.', 'kredi_takim'],
      [N, 'Kaan kâğıdın köşesine kırmızı kalemle senin adını yazıyor; harfleri dik ve kalın. Defne kalemini masaya bırakırken sesi çıkıyor. Tolga’nın gülüşü bir an sönüp yeniden yanıyor, ama biraz daha kısık.', 'kredi_ben'],
      ['selma', 'Cesaret. Kaan’ın en sevdiği şey. Benim de. Ama cesaret yalnız da bırakır insanı. Bilerek yap.', 'kredi_ben'],
      [N, 'Defne sana bakıyor; gözlerinde bir şey parlayıp hemen sönüyor, ağlamak değil, şaşırmak. Kaan kâğıdın köşesine iki ad yazıyor, seninkini ve Defne’ninkini, arasına da bir artı koyuyor.', 'kredi_defne'],
      ['kaan', 'İki stajyer bir kadro. Birlikte fikir. İlginç. Selma Hanım’a kolay gelmeyecek bu.', 'kredi_defne'],
      [N, 'Toplantı dağılırken Kaan görevleri dağıtıyor: Tolga metinler, Defne araştırma, sen görsel akış, sunumu da Kaan toplayacak. Perşembe akşamı herkes kalacak; son prova, son baskı.'],
      [N, 'Dört gün böyle geçiyor: sabah simit, öğlen annenin araması, akşam Demlik’te uzayan ışıklar. Kaan her sabah panoya yeni bir kâğıt iğneliyor, her akşam da birini mezarlığa yolluyor; dengeli bir ekosistem.'],
      [N, 'İlk gece de kalmıştın, bu hafta ise her gece kalıyorsun. Annen artık tabağını fırına koymuyor; buzdolabının ikinci rafına, üstüne bir not yapıştırıp bırakıyor: “Isıt. Soğuk yeme.” Notlarla yönetilen bir ev burası.', 'gec_kal'],
      [N, 'İlk akşam eve gitmiştin, bu hafta gidemiyorsun. Baban saat yedide sofraya oturuyor ve boş kalacağını bile bile senin sandalyeni masaya doğru itiyor.', 'eve_git'],
      [N, 'Çarşamba gecesi saat on biri geçerken Demlik’te bir sen bir Kaan kalıyorsunuz. Defne yarım saat önce çıktı, Tolga dokuzda; masada soğumuş çaylar ve karalanmış kâğıtlar savaş sonrası manzarası gibi duruyor.']],
      next: 'f5c' },

    f5c: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan sandalyesinde geriye yaslanmış, ayaklarını masanın kenarına uzatmış. Ceketini çıkarmış, onu ilk kez ceketsiz görüyorsun; siyah tişörtünün omzundaki küçük deliği de ilk kez. Demek o da insan.'],
      ['kaan', 'Bir şey sorayım mı? Neden reklam? Annen memur olmanı istiyor, biliyorum. Nurten Abla anlattı. Nurten Abla her şeyi anlatır.'],
      [N, 'Ne diyeceğini düşünüyorsun. Çocukken televizyonda reklamlar başlayınca herkes mutfağa giderdi, sen kalırdın: otuz saniyede bir hikâye, başı, ortası, sonu, bir çay bardağında bir aile. Bunu hiç kimseye anlatmadın.'],
      [N, 'Anlatıyorsun. Kaan gülmüyor, dinliyor; ayaklarını masadan indirip öne eğiliyor ve lambanın ışığı şimdi yüzünün tamamına düşüyor.'],
      ['kaan', 'Ben de kalırdım. Babam kanalı değiştirirdi, ben ağlardım. Reklam yarıda kaldı diye. Annem “Bu çocuk deli” derdi. Haklıydı.'],
      [N, 'Bir an ikiniz de gülüyorsunuz. Sonra gülüş sönüyor ve yerine başka bir şey geliyor; bir sessizlik, ama boş değil, dolu dolu.'],
      [N, 'Kaan’ın gözleri seninkilerde biraz fazla uzun kalıyor. İlk gece çekmeceyi neden atamadığını sormuştun; şimdi sanki cevabın devamını söylemek ister gibi.', 'mezarlik_sor'],
      ['kaan', 'Geç oldu. Eve git. Yarın son gün. Ve... iyi iş çıkarıyorsun. Bunu söylemem gerekmiyordu. Söyledim. Unut.'],
      [N, 'Unutmuyorsun. Merdivenden inerken her basamakta bir kez daha duyuyorsun: iyi iş çıkarıyorsun. Seksen altı kez, ve hiçbirinde eskimiyor.'],
      [N, 'Ve perşembe akşamı geliyor. Saat yedi buçuk, sunum bitti: otuz iki sayfa. Kaan ekranın önünde sayfaları son kez çeviriyor.']],
      next: 'f6' },

    f6: { set: 'ofis', mood: 'gece', on: ['kaan', 'tolga', 'defne', 'nurten'], lines: [
      [N, 'Ofis yarı karanlık, Haliç’in üstünde akşamın son kızıllığı var. Nurten Abla ceketini giyip örgüsünü çantasına koyuyor ve kapıdan çıkmadan bir kez dönüp bakıyor; kimler kaldı, kimler gidiyor, hepsini aklına yazıyor.'],
      ['nurten', 'Puantaja yazıyorum ha! Kim kaçta çıktı, turnike söyler zaten. Yalan yazmayın, Selma Hanım okur. İyi akşamlar çocuklar.'],
      [N, 'Kapı kapanırken Nurten Abla’nın sesi merdivenden bir kez daha geliyor: “Brif’e mama koydum, bir daha koymayın, şişmanlıyor!” Brif mama kabına, sonra yazıcıya bakıyor ve yazıcıyı seçiyor; önceliklerini bilen bir kedi.'],
      [N, 'Kaan kalkıp pencereyi aralıyor. Haliç’ten soğuk bir hava girip kâğıtları kıpırdatıyor; pervaza bir martı konuyor, içeri bakıyor ve sunumu beğenmemiş gibi uçup gidiyor.'],
      ['defne', 'Annem üç kez aradı. Babam bir kez. Babamın bir kez araması annemin on kez aramasına eşit. Eczanede sıra var, diyor. Ben de burada sıra var, dedim. Kapattı.'],
      [N, 'Defne bunu gülerek söylüyor ama termosunun kapağını açıp kapatıp duruyor; sen bakınca bırakıyor. Demek herkesin evinde bir kitap, bir eczane, bir kapı var.'],
      [N, 'Kapı kapanıyor ve Brif yazıcının üstünde uyuyor. Kaan, Tolga, Defne ve sen: dört kişi, otuz iki sayfa, bir gece.'],
      ['tolga', 'Ben basayım bunu. Kâğıtta okumadan olmaz. Dört kopya. Her birimize. Kaan?'],
      ['kaan', 'Bas. Ama dört. Fazla değil. Bu fikir bu odadan çıkmayacak. Okuyup imha edeceğiz. Ben dijitalde düzeltirim.'],
      [N, 'Tolga dosyayı açıp yazıcıya gönderiyor; saat yedi kırk iki. Yazıcı ısınmaya başlayınca Brif kuyruğunu topluyor ama kalkmıyor, Tolga da kediyi kucağına alıp yere bırakıyor ve sırtını okşuyor.'],
      [N, 'Yazıcı homurdanarak sayfaları birer birer düşürüyor ve sıcak kâğıt kokusu odaya yayılıyor. Tolga yazıcının önünde, sırtı size dönük, sayfaları topluyor.'],
      [N, 'Defne kalemi elinde ilk kopyayı bekliyor. Kaan ekranın önünde yorgun gözlerle Haliç’e bakıyor, pencerede kendi yansımasıyla göz göze.'],
      [N, 'Yazıcının sesi bir süre daha sürüyor: dört kopya, otuz iki sayfa. Uzun sürüyor; biraz fazla mı uzun? Hesap yapmaya üşeniyorsun, saat sekize yaklaşırken matematik kimsenin dostu değil.']],
      ipucu: 'Bir akşamın sıradan anları, bir gün sıradan olmayacak. Nerede durduğun, neyi gördüğün demek.',
      choices: [
        { t: 'Kalk, Tolga’ya yazıcıda yardım et.', to: 'f6b', set: 'yazici_gordu' },
        { t: 'Defne’nin yanına geç. İlk kopyayı birlikte okuyun.', to: 'f6b', set: 'defneyle_oku', guven: { defne: +1 } },
        { t: 'Mutfaktan iki çay getir, birini Kaan’a bırak.', to: 'f6b', set: 'kaana_cay', guven: { kaan: +1 } }] },

    f6b: { set: 'ofis', mood: 'gece', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Yazıcının yanına gidiyorsun. Tolga sayfaları zımbalıyor ve seni görünce gülüyor, ama eli istemsizce sayfaların üstüne kapanıyor.', 'yazici_gordu'],
      [N, 'Yazıcının küçük ekranı yanıp sönüyor ve bir saniyeliğine bir yazı beliriyor: “Kullanıcı: misafir. İş: 5 / 5.” Sonra ekran kararıyor. Beş mi? Dört kopya değil miydi? Belki bir test sayfası.', 'yazici_gordu'],
      ['tolga', 'Kâğıt sıkıştı bir kere, baştan bastım bir tane. Tutma çırak, sıcaktır. Al, bu senin kopyan.', 'yazici_gordu'],
      [N, 'Sandalyeni Defne’nin yanına çekiyorsun ve ilk kopyayı birlikte çeviriyorsunuz. Defne’nin kalemi her sayfada bir yere dokunuyor; bir virgüle, bir boşluğa, kaçak bir harfe.', 'defneyle_oku'],
      ['defne', 'Sen görsellere bak, ben metne. Dört göz. Bir sıfır değil, bir bir.', 'defneyle_oku'],
      [N, 'Mutfakta kırık kapaklı çay ocağı seni bekliyor. İki bardak doldurup birini Kaan’ın klavyesinin yanına bırakıyorsun. Kaan önce bardağa, sonra sana bakıyor; teşekkür etmiyor, ama bardağı iki eliyle kavrıyor.', 'kaana_cay'],
      ['kaan', 'İlk gün sen bana dolma bıraktın, şimdi çay. Bu ofiste beni besleyen ikinci kişisin. Brif’ten sonra.', 'kaana_cay'],
      [N, 'Saat sekize on var. Tolga ceketini giyip defterini, kupasını ve kopyasını çantasına koyuyor, sonra kopyayı geri çıkarıp masasına bırakıyor. “Burada kalsın. Siz imha edersiniz.”'],
      ['tolga', 'Ben kaçıyorum çocuklar. Yeğenimin doğum günü. Unuttum, ablam kafamı koparır. Yarın erkenden buradayım. Simit bendendir.'],
      [N, 'Tolga kapıdan çıkarken Brif arkasından miyavlıyor; Tolga dönüp kediye el sallıyor ve adım sesleri merdivende iniyor. Saat yedi elli.'],
      [N, 'Tolga gidince ofis bir parça boşalıyor ve onun sesi olmadan buranın ne kadar sessiz olduğunu fark ediyorsun: soğuyan yazıcının tıkırtısı, Kaan’ın klavyesi ve Haliç’ten bir vapur düdüğü.'],
      [N, 'Masasında bıraktığı kopya kenara itilmiş, kupasının yanında duruyor. Kupa boş, kulpu yine dışarı dönük ve dibinde bir çay halkası var.'],
      [N, 'Defne ilk kopyayı okumayı sürdürüyor: sayfa beş, sayfa altı, sayfa yedi. Kalemi duruyor, kaşları çatılıyor ve sayfayı ışığa tutuyor.'],
      ['defne', 'Kaan. Yedinci sayfa. Başlık. “Yalnıkat Çay.” Y-A-L-N-I. Markanın adını yanlış yazmışız.']],
      next: 'f7' },

    f7: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan sandalyesinden fırlayıp kâğıdı Defne’nin elinden alıyor. Bakıyor; yüzü önce kızarıyor, sonra bembeyaz oluyor, trafik ışığı gibi.'],
      ['kaan', 'Yalnıkat. Müşterinin adını. Altmış yıllık bir markanın adını. Feride Hanım bunu görse sunum orada biter. Yedinci sayfayı kim yazdı?'],
      [N, 'Yedinci sayfa görsel akışın başlangıcı, yani senin sayfan. Başlığı sen yazdın, gece ikide, gözlerin kapanırken. Yoksa Tolga mı düzeltmişti metni? Hatırlamıyorsun; dosya üç kişinin elinden geçti.'],
      [N, 'Kaan sana bakıyor, Defne de; yazıcının üstünde Brif bile başını kaldırmış. Ofisin bütün ışıkları üstünde gibi, oysa yarısı kapalı.'],
      ['kaan', 'Kimin hatası olduğu önemli değil aslında. Ama bilmek istiyorum. Bu işte hata yapılır. Hatanın sahibi olunmazsa iş biter.'],
      [N, 'Kaan’ın elindeki kâğıt titriyor; öfkeden değil, yorgunluktan. Kırmızı kalemi cebinden çıkarıyor ama kapağını açmıyor, bekliyor.']],
      ipucu: 'Hatayı kim yaptı, belki hiç bilinmeyecek. Ama bu akşam kimin üstlendiği, bu ekibin aklında kalacak.',
      choices: [
        { t: '“Benim sayfam. Benim hatam. Düzeltirim.”', to: 'f7b', set: 'hata_ustlen', guven: { kaan: +1, defne: +1 } },
        { t: '“Ben öyle yazmadım. Dosya üç kişiden geçti.”', to: 'f7b', set: 'hata_inkar', guven: { kaan: -1 } },
        { t: '“Yalnıkat. Belki yeni slogan: Yalnız kalınca çay.”', to: 'f7b', set: 'hata_saka', guven: { defne: +1 } }] },

    f7b: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Sözler ağzından çıkınca garip bir rahatlık geliyor. Belki gerçekten sen yazdın, belki yazmadın; ama artık senin. Bir hatayı sahiplenmek, nedense bir fikri sahiplenmekten daha kolay.', 'hata_ustlen'],
      [N, 'Kaan bir an sana bakıp kalemi cebine geri koyuyor. “Düzeltirsin” diyor. “Ama dijitalde. Kâğıtta değil. Kâğıtlar ölür.”', 'hata_ustlen'],
      [N, 'Defne başını yana eğip sana bakıyor, sonra yapışkan bir nota yazıp masana yapıştırıyor: “Sahiplendin. Not ettim.” Bu sefer altına bir de gülen yüz çizmiş; rakipler arasında nadir görülen bir nezaket.', 'hata_ustlen'],
      [N, 'Kaan’ın çenesi kasılıyor. “Üç kişi” diyor. “Ben, sen, Tolga. Tolga gitti. Ben yazmadım. Sen yazmadın. Hata kendi kendine mi oldu?” Sesi alçak, ama sert.', 'hata_inkar'],
      [N, 'Defne bir sana bir Kaan’a bakıp sessizce ekranına dönüyor. Bu akşam sen ona bir şey söylemeyeceksin, o da sana.', 'hata_inkar'],
      [N, 'Bir an kimse gülmüyor. Sonra Defne’nin burnundan bir ses kaçıyor, ardından bir tane daha; Defne elleriyle ağzını bastırarak gülüyor. Kaan’ın dudağı kıpırdıyor ve tutamıyor; yorgun, kısa, gerçek bir gülüş.', 'hata_saka'],
      ['kaan', 'Yalnız kalınca çay. Bunu mezarlığa koyuyorum. Ama üstünü çizmeden.', 'hata_saka'],
      [N, 'Kaan dosyayı açıp yedinci sayfayı buluyor, “Yalnıkat” kelimesini silip “Yalınkat” yazıyor ve kaydediyor. Dosyanın adı değişiyor: “Yalinkat_On_Sunum_v4.”'],
      ['kaan', 'v4 basılmayacak. Yarın ekrandan sunacağız. Kâğıtları toplayın. Hepsi imha edilecek. Hemen.'],
      [N, 'Kopyaları topluyorsunuz: Kaan’ınki, Defne’ninki, seninki ve Tolga’nın masasında bıraktığı. Kaan sayıyor; bir, iki, üç, dört. Tam.'],
      [N, 'Mutfağın yanındaki kâğıt imha makinesi homurdanarak sayfaları ince şeritlere çeviriyor; Yalnıkat kelimesi de Y, A, L, N diye parçalanıp gidiyor. Kaan son sayfayı kendi eliyle atıyor, bir cenaze töreni ciddiyetiyle.'],
      [N, 'Makinenin haznesi dolunca Kaan şeritleri bir çöp torbasına boşaltıp ağzını bağlıyor ve torbayı kapının yanına koyuyor. Yarın sabah temizlikçi alacak.'],
      ['kaan', 'Bu fikir şimdi yalnızca iki yerde var. Benim bilgisayarımda ve bizim kafamızda. Böyle kalsın. Yarına kadar.'],
      [N, 'Saat dokuz buçuk. Defne termosunu kapatıp çantasını alıyor ve kapıda duruyor. “Yarın dokuzda” diyor. “Ben sekiz elli de buradayım. Merdivende görüşürüz.” Topuk sesleri aşağı iniyor.'],
      [N, 'Kaan ışıkları kapatıyor ve hanın kapısında duruyorsunuz. Gece serin, iskeleden vapur düdükleri geliyor; Kaan ellerini cebine sokuyor, bir şey söyleyecek gibi.'],
      [N, 'Telefonun titriyor. Arda: “Kafeyi kapatıyorum. Son bir kahve? Sıcak, sütlü, şekersiz. Ya da yalnızca bir merhaba.” Kaan ekranı görüyor mu? Görmüyormuş gibi yapıyor, hem de çok başarılı bir şekilde.']],
      next: 'f8' },

    f8: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Karaköy iskelesi gece yarısına yakın. Son vapurların ışıkları suda titriyor, simitçi tablasını topluyor, bir balıkçı oltasını sarıyor.'],
      [N, 'Rüzgâr bu sefer Boğaz’dan geliyor, tuzlu ve serin; gömleğinin yakası kıpırdıyor. Kaan ceketinin yakasını kaldırıp ellerini cebine sokuyor ve ikiniz bir süre hiç konuşmadan suya bakıyorsunuz.'],
      [N, 'Kaan ağır adımlarla iskeleye yürüyor ve sana dönmeden konuşuyor, sanki söylediklerini Haliç’e emanet ediyormuş gibi.'],
      ['kaan', 'Yarın sunumu ben yapacağım. Ama ilk iki kelimeyi sen söyleyeceksin. Feride Hanım soracak, biliyorum. O kadın sorar.'],
      [N, 'Arkanda, hanın altındaki kafenin ışıkları hâlâ yanık. Pencerede bir gölge sandalyeleri masaların üstüne diziyor. Arda.'],
      [N, 'Önünde Kaan’ın iskelenin ışığındaki siyah ceketli sırtı, arkanda kafenin sıcak ışığı, cebinde de annenin bu akşamki mesajı var: “Uyumadan önce yaz. Merak ediyorum.” Üç cephe, bir sen.'],
      [N, 'Kaan durup dönüyor. Yüzü yarı karanlık, yarı aydınlık; tıpkı ilk geceki gibi.'],
      [N, 'Kaan’ın bakışı telefonunda bir saniye duruyor; ekranda Arda’nın mesajı hâlâ açık. Bir şey sormuyor, ama sesi bir ton aşağı iniyor, sanki bir kapıyı kibarca aralık bırakıyormuş gibi.'],
      ['kaan', 'Vapura kadar yürüyeceğim. Kadıköy’e geçiyorum. Gelmek istersen, iskele yolu güzel. Gelmezsen de anlarım.']],
      ipucu: 'Gece bir yol ayrımı. Hangi ışığa doğru yürürsen, o ışık yarın sabah seni farklı karşılar.',
      choices: [
        { t: 'Kaan’la iskeleye kadar yürü.', to: 'f8k', set: 'gece_kaan', guven: { kaan: +1 } },
        { t: 'Kafeye dön. Arda’nın son kahvesine.', to: 'f8a', set: 'gece_arda', guven: { arda: +1 } },
        { t: 'İkisine de iyi geceler de. Eve git; annen bekliyor.', to: 'f8e', set: 'gece_ev', guven: { anne: +1 } }] },

    f8k: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Karaköy’ün gece kokusu: deniz, ızgara, kızarmış ekmek. Bir kulübün kapısından taşan bas sesi kapı kapanınca kesiliyor. Kaan’ın adımları seninkilere uyuyor; ya da seninkiler onunkilere, kimin kime uyduğunu kimse itiraf etmiyor.'],
      [N, 'İskelenin tahtaları ayaklarının altında gıcırdıyor. Kaan bir şey söylemiyor, sen de. Ama bu sessizlik sabahkinden farklı; içinde bir kıpırtı var.'],
      ['kaan', 'Biliyor musun, ilk sloganımı da bir stajyer çizmişti. On yıl önce. Kırmızı kalemle. “Bana satamadın.” O kâğıdı hâlâ saklıyorum. Mezarlığın en dibinde.'],
      [N, 'Vapur yanaşıyor. Kaan bir adım atıp duruyor ve elini uzatıyor; omzuna değil, ceketinin yakasına. Gri bir tüy alıyor, Brif’in. “Yarın dokuzda” diyor ve vapura biniyor. Arkasına bakmıyor; ya da bakıyor da sen görmüyorsun.']],
      next: 'f9' },

    f8a: { set: 'kafe', mood: 'gece', on: ['arda'], lines: [
      [N, 'Kafenin camına vuruyorsun. Arda önlüğünü çıkarmış olarak kapıyı açıyor ve makineyi yeniden çalıştırıyor. Sandalyelerin hepsi masaların üstünde, yalnızca ikisi yerde; ne tesadüf.'],
      ['arda', 'Gelmeyeceksin sandım. Ama bardağını hazırlamıştım. Tilkisi bile var.'],
      [N, 'Boşken kafe bambaşka bir yer: tuğla duvarlar daha kırmızı, ampuller daha sarı, makinenin buharı ışığın içinde yavaşça kıvrılıyor. Arda’nın önlüğü bir sandalyenin sırtında, cebinde o kemirilmiş kalem.'],
      [N, 'O iki sandalyeye oturuyorsunuz. Kahven sıcak, sütlü, şekersiz. Arda konuşmuyor, bir peçeteye çiziyor: bir iskele, bir vapur, iki küçük gölge. Peçeteyi sana uzatıyor; altında yazıyor: “Sonra konuşuruz. Bu sefer kaçma.”']],
      next: 'f9' },

    f8e: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'İkisine de iyi geceler diyorsun. Kaan başını sallayıp iskeleye yürüyor, sen Arda’ya “Yarın” yazıp metroya iniyorsun. Annene “Geliyorum” yazıyorsun ve cevap ışık hızında geliyor: “Çay demledim.”'],
      [N, 'Metroda karşındaki camda kendini görüyorsun: yorgun, saçın dağınık, gömleğinin yakasında bir kahve lekesi. Annenin istediği gibi değil; ama gözlerinde bir haftadır orada duran bir şey var.'],
      [N, 'Kurtuluş’ta, saat on bir buçukta mutfakta annenle baban ayakta bekliyor. Çay ince belli bardaklarda demlenmiş, Feride Hanım’ın bardağına benziyor. Annen bir şey sormuyor, yalnızca bardağını dolduruyor.']],
      next: 'f9' },

    f9: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı, yatağındasın ve telefon elinde. Yarın sabah dokuzda ön sunum var: Feride Hanım, demini bekle.'],
      [N, 'Yarını kafanda kuruyorsun: Feride Hanım Demlik’te oturmuş bardağını kokluyor, Kaan sayfaları çeviriyor, yedinci sayfada artık doğru yazılmış bir isim var ve bir yerde ilk iki kelimeyi sen söylüyorsun.'],
      [N, 'Saat on ikiyi on iki geçe bir mail düşüyor; Selma Hanım’dan, bütün ofise. Konu satırı boş, mailin tek bir satırı var.'],
      [N, '“Yarın sabah dokuzda herkes Demlik’e. Telefonlar kapıda kalacak. Feride Hanım bu akşam Parlak Reklam’dan bir sunum almış. Konuşacağız.”'],
      [N, 'Telefonu tutuyorsun, ekranın ışığı yüzünde. Bu akşam Parlak’tan bir sunum; bu akşam. Saat kaçta? Ve Selma Hanım neden “Sunacağız” değil de “Konuşacağız” yazmış?']],
      son: true,
      gelecek: 'Gelecek bölüm: Yedinci Sayfa. Feride Hanım bir sunum gösteriyor; senin iki kelimen, başka bir ajansın logosuyla. Ve yedinci sayfada, imha edilmiş bir yazım hatası.' }
  }
};
