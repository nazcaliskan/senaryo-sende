import { N } from '../_ortak.js';

// İlk Maaş · Sezonluk dizi · Bölüm 2: "Fikir Kavanozu"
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
    f0: { set: 'ofis', bolum: 'Bölüm 2 · Fikir Kavanozu', on: ['kaan'], lines: [
      [N, 'Saat sekiz yirmi dokuz. Kaan’ın masasının önündesin. Kaan saate bakıyor, sonra sana. Bir dakika erken geldin. Bunu da not ediyor gibi.'],
      [N, 'Ofis daha uyanmamış. Brif yazıcının üstünde, kuyruğu burnunun üstünde. Pencereden Haliç gri ve sakin; köprünün üstünde ilk oltalar atılmış. Kaan’ın bardağında bugün yalnızca bir kelime var: “Duble.”'],
      [N, 'Dün gece uyuyamadın. Önce Kaan’ın mesajı, sonra saat 01.12’deki o iki kulak. Kaan’ınkine “Tamam” yazdın. Öbürüne hiçbir şey yazmadın. Ya da yazdın ve sildin. Fark eder mi?'],
      [N, 'Dünkü cümlen hâlâ aklında: kırık olmayan tek şey sabah çayı. Kaan ona cesur dedi. Biraz kaba dedi. Ama aklında kalmış; bu sabah gözleri cebindeki kâğıtta.', 'slogan_cesur'],
      [N, 'Dünkü cümlen düzgündü, temizdi, sigorta şirketlerinin seveceği gibiydi. Bu sabah cebindeki kâğıtta öyle bir cümle yok. Gece üçte yazdığın, sonra iki kez karaladığın bir şey var.', 'slogan_guvenli'],
      [N, 'Dün Defne’yle birlikte yazdınız. Bu sabah tek başınasın. Defne masasında, kulaklığı takılı, bir şey yazıyor. Sana bakmıyor ama kulaklığından hiçbir müzik sesi gelmiyor.', 'slogan_ortak'],
      [N, 'Dün Kaan’a neden satamadığını sordun. O da söylemişti: söyle, sonra sus. Bu sabah ilk kez denemek istiyorsun.', 'kaan_itiraz'],
      [N, 'Dün kırmızı çizginin altına “Annene selam” yazmıştı. Bu sabah masasının köşesinde o kâğıt duruyor. Çerçeveletmemiş ama atmamış da.', 'kaan_saka'],
      [N, 'Dün gece çekmecedeki kâğıdının arkasında okuduğun cümle hâlâ aklında: “Üçüncü fikri bekle.” Kaan’ın bunu sana yazdığını bilmiyor musun, biliyor musun? Kaan bilmediğini sanıyor.', 'mezarlik_ac'],
      [N, 'Dün gece çekmecenin neden boşaltılamadığını sordun. Bu sabah Kaan’ın gözleri biraz daha yumuşak. Biraz. Bir milim.', 'mezarlik_sor'],
      ['kaan', 'Üçüncü hâl. Getirdin mi?'],
      [N, 'Cebindeki kâğıdı hissediyorsun. Üç saat uykuyla yazılmış üç kelime. İyi mi? Bilmiyorsun. Kaan elini uzatmıyor; bekliyor. Haliç’ten bir vapur düdüğü geliyor.']],
      ipucu: 'Kaan dün bir şey öğretti. Onu bugün uygulayan, onun aklında kalır. Uygulamayan da kalır, başka türlü.',
      choices: [
        { t: 'Kâğıdı açmadan söyle: “Bu ocak bizi bekliyor.” Sonra sus.', to: 'f0b', set: 'ucuncu_sus', guven: { kaan: +1 } },
        { t: 'Kâğıdı masasına bırak. Okusun.', to: 'f0b', set: 'ucuncu_kagit' },
        { t: '“Üçüncüsü henüz yok. Ama yolda.”', to: 'f0b', set: 'ucuncu_yok', guven: { defne: +1 } }] },

    f0b: { set: 'ofis', on: ['kaan', 'tolga'], lines: [
      [N, 'Söylüyorsun ve susuyorsun. Saniyeler geçiyor. Kaan’ın parmakları masanın üstünde duruyor. Sessizlik uzadıkça içinde bir şey “bir şey de, bir şey de” diye bağırıyor. Demiyorsun.', 'ucuncu_sus'],
      ['kaan', 'Bizi bekliyor. Ocak. Bizi bekliyor.', 'ucuncu_sus'],
      [N, 'Kaan cümleni kendi ağzında tekrar ediyor. Sonra ikinci kez. Dudağının kenarı kıpırdıyor. Kırmızı kalemi cebinden çıkarmıyor. Bu, onun dilinde alkış gibi bir şey olabilir.', 'ucuncu_sus'],
      [N, 'Kâğıdı masaya bırakıyorsun. Kaan okuyor. “Bu ocak bizi bekliyor.” Kalemi çıkarıyor, kapağını açıyor, kâğıdın üstünde tutuyor. Sonra kapağı kapatıyor. Çizmiyor.', 'ucuncu_kagit'],
      ['kaan', 'Çizmedim. Ama söyleseydin daha iyiydi. Kâğıt her zaman biraz ölüdür.', 'ucuncu_kagit'],
      [N, 'Kaan bir süre sana bakıyor. Sonra omuz silkiyor. “Dürüst” diyor. “Bu ofiste nadir bulunur. Yolda olanı bekleriz. Ama yol uzun değil.”', 'ucuncu_yok'],
      [N, 'Kapı açılıyor. Simit kokusu. Tolga elinde poşetiyle giriyor, sesi her zamanki gibi ofisin yarısını dolduruyor.'],
      ['tolga', 'Günaydın! Bugün susamlı ve susamsız, iki çeşit. Çıraklar, size susamlı, çünkü yeni başlayanın dişi sağlam olur.'],
      [N, 'Tolga simitleri dağıtırken Kaan’ın masasına da bir tane bırakıyor. Kaan başını kaldırıp teşekkür etmiyor. Tolga da beklemiyor. İkisinin arasında bir sessizlik var; eski bir sessizlik, alışılmış.'],
      [N, 'Tolga kendi masasına oturup kupasına çay dolduruyor. DÜNYANIN EN İYİ ABİSİ. Kupayı yine gövdesinden tutuyor. Sana göz kırpıyor.'],
      ['tolga', 'Üçüncüye kadar gittin mi çırak? Gittin, yüzünden belli. Aferin. Bugün bir şey olacak, ben bilirim. Kavanoz kokusundan bilirim.'],
      [N, 'Saat dokuzu çeyrek geçe kapıdan Selma Hanım giriyor. Terliklerini kapıda giyiyor; ayakkabılarını rafa diziyor. Arkasında bir kadın var. Elinde bir karton kutu.']],
      next: 'f1' },

    f1: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'defne'], lines: [
      [N, 'Kadın kırklarının ortasında. Lacivert bir ceket, sıkı toplanmış saçlar, kolunda erkek saati gibi iri bir saat. Yüzünde gülümseme yok; ama gözlerinin kenarında kırışıklar var, demek ki bir zamanlar çok gülmüş.'],
      ['selma', 'Feride Hanım. Yalınkat Çay’ın pazarlama müdürü. Brifi kendisi getirmek istedi. Kâğıtla değil. Kutuyla.'],
      [N, 'Herkes Demlik’e geçiyor. Toplantı odasının adı bu. Duvarları cam, ortasında yuvarlak bir masa, masanın ortasında gerçek bir demlik. Feride Hanım kutuyu açıyor. İçinden on iki ince belli bardak, bir paket çay ve bir termos çıkıyor.'],
      [N, 'Kimse bir şey söylemeden çay dolduruyor. Herkese birer bardak. Senin önüne koyarken bir an gözlerine bakıyor. Sonra sana değil, bardağa konuşuyor.'],
      ['feride', 'Altmış yıl. Dedem bu çayı Rize’de, bir yamaçta, kendi elleriyle topladı. Babam fabrikayı kurdu. Ben de şimdi bu çayı yirmi yaşındaki birine satmaya çalışıyorum. Ve o yirmi yaşındaki kişi bana “çay annemin içeceği” diyor.'],
      [N, 'Feride Hanım bardağını kaldırıyor, kokluyor. Bir yudum alıyor. Sonra bardağı masaya bırakıyor ve hepinize bakıyor, bir bir.'],
      ['feride', 'Rakamlar şunu söylüyor: yirmi beş yaş altı, kahveyi seçiyor. Soğuk, buzlu, pipetli, adı yabancı. Çay evde kalıyor, annede kalıyor. Ben çayı evden çıkarmak istemiyorum. Ben gençleri eve getirmek istiyorum. Çayın başına.'],
      ['feride', 'Bir şey daha. Parlak Reklam’ı da dinleyeceğim. Onlar büyük, onlar hızlı. Siz küçüksünüz. Küçük olanın tek şansı, büyüğün göremediğini görmek.'],
      [N, 'Selma Hanım başını sallıyor, yavaşça. Kaan’ın çenesi bir milim kalkıyor. Tolga bardağını masaya bırakıyor; bardak tabağa çarpıp ince bir ses çıkarıyor.'],
      [N, 'Kaan not almıyor. Kaan dinliyor. Defne not alıyor; mavi bir yapışkan nota, çok küçük harflerle. Tolga bardağını iki eliyle tutmuş, buharına bakıyor.'],
      [N, 'Feride Hanım bir an susuyor. Sonra parmağıyla bardağın kenarında bir tur atıyor. Cam incecik bir ses çıkarıyor.'],
      ['feride', 'Sorusu olan var mı? Stajyerler. Siz. Sizin yaşınızdakiler için yapıyoruz bunu. Bir şey sorun bana. Gerçek bir şey.'],
      [N, 'Bütün masa sana dönüyor. Defne’nin kalemi duruyor. Kaan’ın parmakları masanın üstünde. Çay buharı yüzüne vuruyor; kekik gibi değil, ıslak toprak gibi bir koku.']],
      ipucu: 'Bir müşteri sorusundan çok, kimin neyi sorduğunu hatırlar. Sorunun nereye baktığı, fikrinin nereye bakacağını söyler.',
      choices: [
        { t: '“Dedenizin yamacında ilk demlenen çay nasıl kokardı?”', to: 'f1b', set: 'feride_nine', guven: { kaan: +1 } },
        { t: '“Gençler çaydan değil, beklemekten mi kaçıyor sizce?”', to: 'f1b', set: 'feride_genc', guven: { defne: +1 } },
        { t: 'Soru sorma. Çayından bir yudum al, gözlerini kapat.', to: 'f1b', set: 'feride_tat' }] },

    f1b: { set: 'ofis', on: ['feride', 'kaan', 'tolga'], lines: [
      [N, 'Feride Hanım’ın yüzünde bir şey açılıyor. Kırışıklıklar gözlerinin kenarına geri geliyor.', 'feride_nine'],
      ['feride', 'Yağmur. Yağmurdan sonra çıkan toprak. Dedem çayı demlerken hep pencereyi açardı. “Çay dışarıyı da içine almalı” derdi. Bunu kimse sormadı bugüne kadar.', 'feride_nine'],
      [N, 'Feride Hanım uzun uzun sana bakıyor. Sonra Defne’ye dönüyor, sonra Kaan’a.', 'feride_genc'],
      ['feride', 'Beklemekten. Evet. Çay beş dakika demlenir. Kahve otuz saniyede elinizde. Bunu hiç böyle düşünmemiştim. Beklemek. Belki de beklemek kötü bir şey değildir?', 'feride_genc'],
      [N, 'Bir yudum alıyorsun, gözlerini kapatıyorsun. Dilinin ucunda acı, sonra yumuşak bir şey. Gözlerini açtığında Feride Hanım sana bakıyor. Gülümsüyor; ilk kez.', 'feride_tat'],
      ['feride', 'İşte. Bunu istiyorum. Birinin gözlerini kapatmasını. Kimse artık bir şey içerken gözlerini kapatmıyor.', 'feride_tat'],
      [N, 'Toplantı bitiyor. Feride Hanım bardakları kutuya geri dizerken bir tanesini masada bırakıyor. Senin önünde. “Hediye” diyor. “Ajansa değil. Sana.”'],
      [N, 'Kapıda Selma Hanım’la tokalaşıyor. “Yedi hafta” diyor. “Parlak’ı da dinleyeceğim. Ama önce sizden bir ön sunum isterim. Gelecek cuma.”'],
      [N, 'Kapı kapanınca Kaan Demlik’in duvarındaki camın önünde duruyor. Kollarını kavuşturmuş. Haliç’e bakıyor.'],
      ['kaan', 'Bir hafta. Ön sunum. Herkes fikir getirsin. Kavanoza atmayın. Doğrudan bana getirin. Ya da kime güveniyorsanız ona.'],
      [N, 'Ve o anda, Feride Hanım’ın bıraktığı bardağa bakarken, kafanın içinde bir şey yerine oturuyor. Beklemek. Beş dakika. Demlenmek. Herkesin otuz saniyede bir şey istediği bir dünyada beş dakika beklemek.'],
      [N, 'Bir slogan değil henüz. Bir his. İki kelime: “Demini bekle.” Ağzının içinde dönüp duruyor. Kime söyleyeceksin?']],
      next: 'f2' },

    f2: { set: 'ofis', on: ['tolga', 'kaan', 'defne'], lines: [
      [N, 'Öğleye kadar fikir kafanın içinde büyüyor. Bir çay bardağı. Kum saati gibi ince belli. Bir gencin elinde. Telefonu ters çevrilmiş masada. Beş dakika. Ekranda bir sayaç değil, bir bardakta yavaş yavaş koyulaşan bir renk.'],
      [N, 'Bunu birine anlatmazsan patlayacaksın. Ama kime? Ofis birden çok büyük ve çok küçük görünüyor.'],
      [N, 'Tolga masasında, ekranın önünde bir şeyler karalıyor. Kâğıda. Her zamanki gibi. Kupası yanında, kulpu sana dönük. Göz göze geldiğinizde başını kaldırıyor: “Ne var çırak, yüzün fikir kokuyor.”'],
      [N, 'Kaan masasında, kulaklığı takılı. Ekranında Feride Hanım’ın getirdiği rakamlar. Bir kalem kulağında. Yanına gidip “Bir fikrim var” desen, ya kırmızı kalemi çıkarır ya da hiç çıkarmaz.'],
      [N, 'Defne masasında, renk renk notlarını bir panoya diziyor. Her nota bir kelime: “Hız.” “Buz.” “Pipet.” “Anne.” Bir sana bakıyor, bir panosuna. O da fikir arıyor. Senin fikrini bilse kendi panosundan mı vazgeçer, sana mı rakip olur?'],
      [N, 'Merdivende yarıştığın kız. Bugün ilk kez sana günaydın demedi. Belki yarışı unutmadı.', 'merdiven_yaris'],
      [N, 'Merdivende birlikte çıktığın kız. Cebinde hâlâ onun pembe notu duruyor: “Ortak?” Soru işareti hâlâ orada.', 'merdiven_birlikte'],
      [N, 'Nurten Abla kapının yanından seni izliyor. Dün sana anlattıklarını hatırlıyorsun: Kaan Tolga’nın üstüne terfi etti. Burada fikir, kime söylediğine göre büyür ya da küçülür.', 'nurten_dinle'],
      [N, 'Brif yazıcının üstünden iniyor, yanına gelip bacağına sürtünüyor. Dün dolmanın pirincini paylaştığın kedi seni unutmamış. Kaan bunu görüyor. Bir kaşı kalkıyor.', 'ogle_kedi'],
      [N, 'Elinde Feride Hanım’ın bardağı. Bir fikir ilk kime söylenirse, biraz da onun olur. Bunu kimse sana öğretmedi ama biliyorsun.']],
      ipucu: 'Bir fikrin ilk dinleyeni, onun ilk sahibi gibidir. Bu sahiplik ileride sana dönebilir; iyi ya da kötü.',
      choices: [
        { t: 'Tolga’ya git. “Abi, bir dinler misin?”', to: 'f2t', set: 'fikir_tolga' },
        { t: 'Kaan’ın kulaklığına dokun. “İki kelimem var.”', to: 'f2k', set: 'fikir_kaan', guven: { kaan: +1 } },
        { t: 'Defne’nin panosuna yeni bir not iğnele: “Demini bekle.”', to: 'f2d', set: 'fikir_defne', guven: { defne: +1 } }] },

    f2t: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Tolga’nın masası ofisin en dağınık masası. Kâğıt yığınları, eski dergiler, bir simit poşeti, kenarları kıvrılmış bir ödül plaketi. Plakette yazan yıl on yıl öncesi. Plaketin üstünde bir toz tabakası; altında parlak bir yazı: “Yılın Metni.”'],
      [N, 'Tolga kalemi bırakıyor, sandalyesini sana çeviriyor. Dinliyor. Bütün yüzüyle. Kaşları, bıyığı, kulakları. Anlatırken araya hiç girmiyor.'],
      [N, 'Bitirdiğinde bir süre susuyor. Sonra elini masaya vuruyor; kupası zıplıyor, çay taşıyor.'],
      ['tolga', 'Bu o. Çırak, bu o! Demini bekle. Beş dakika. Kahve otuz saniye, çay beş dakika; ama beş dakika senindir. Telefon ters, dünya ters, bir tek çay düz. Vay be.'],
      [N, 'Tolga bir kâğıt çekiyor önüne. Fikrini senin ağzından bir daha dinliyor ve kâğıda yazıyor. Her kelimeyi. Sonra altına kendi eklemelerini yazıyor: “Telefonu ters çevir.” “Beş dakikalık sessizlik.” “Demlik saat.”'],
      ['tolga', 'Bunu Kaan’a ben götürmeyeyim; sen götür. Ama önce ben bir cilalayayım. Yarın sabah sana bir sayfa getiririm. Senin fikrin, benim sözlerim. Anlaştık mı?'],
      [N, 'Tolga konuşurken elleri havada. Bir slogan söylüyor, siliyor, bir daha söylüyor. Gözleri parlıyor; on yıl önceki plaketin parıltısı gibi. Senin fikrin onu bir anda gençleştirmiş.'],
      [N, 'Kâğıdı katlayıp kendi defterinin arasına koyuyor. Defter kalın, kahverengi, köşeleri yumuşamış. Kupasını kaldırıyor, sana bir şerefe yapıyor. Gövdesinden tutarak.'],
      [N, 'İçinde tuhaf bir hafiflik var. Fikrini birine verdin ve o birisi onu sevdi. Ama fikir artık iki yerde duruyor: senin kafanda ve Tolga’nın defterinde.']],
      next: 'f3' },

    f2k: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Kaan kulaklığını çıkarıyor. Sana bakıyor. Bekliyor. İki kelimeni söylüyorsun: “Demini bekle.” Sonra susuyorsun; bu sabahki gibi.'],
      [N, 'Kaan bir şey demiyor. Ekrandaki rakamlara bakıyor, sonra yeniden sana. Sonra pencereye. Haliç’te bir vapur iskeleye yanaşıyor, halatlar atılıyor.'],
      ['kaan', 'Açıkla. Bir dakika. Bir cümle fazla olursa keserim.'],
      [N, 'Açıklıyorsun. Beş dakika. Telefonu ters çevirmek. Bardakta koyulaşan renk. Bir dakikayı on saniye geçiyorsun. Kaan kesmiyor.'],
      ['kaan', 'Bu iyi. Bunu kimseye söyleme. Bir hafta. Ön sunuma kadar. Bunu senden başkası duymadı, ben duydum. İkimiz biliyoruz. Bırak öyle kalsın.'],
      [N, 'Kaan kırmızı kalemi çıkarıyor. Bir kâğıda yazıyor: “Demini bekle.” Altına ne bir çizgi ne bir K. Kâğıdı katlıyor ve kendi cebine koyuyor. Mezarlığa değil. Cebine.'],
      [N, 'Kaan’ın yüzünde kısa bir şey beliriyor; bir çocuğun yeni bir oyuncağı eline aldığında yüzünde beliren şey. Hemen siliniyor. Kulaklığını yeniden takıyor. Ama ekrana değil, cama bakıyor.'],
      [N, 'Masana dönerken ensende bir sıcaklık var. Kaan’ın bakışı mı, pencereden vuran güneş mi, bilmiyorsun.']],
      next: 'f3' },

    f2d: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Notu iğneliyorsun. Defne’nin “Hız” yazan notunun tam karşısına. Defne bakıyor. Uzun uzun. Sonra “Hız” notunu söküp avucunda buruşturuyor.'],
      ['defne', 'Bu seninki mi? Demini bekle? Herkes hız diyor, sen bekle diyorsun. Bu ya çok aptalca ya da çok iyi.'],
      [N, 'Defne panosunu baştan diziyor. Senin notun ortaya. Etrafına kendi notlarını koyuyor: “Telefon.” “Sessizlik.” “Anne.” Anne notunu bir an elinde tutuyor; sonra onu da ortaya yakın koyuyor.'],
      ['defne', 'Biliyor musun, bunu bana söylememen gerekirdi. İkimizden biri kalacak. Ben olsam kimseye söylemezdim. Ama söyledin. Bu ya aptallık ya da...'],
      [N, 'Cümlesini bitirmiyor. Bir yapışkan not çıkarıyor, üstüne bir şey yazıyor ve senin masana yapıştırıyor. Yeşil. “Ortak. Bu sefer ben soruyorum.”'],
      [N, 'Panonun önünde bir süre yan yana duruyorsunuz. Defne’nin omzu omzuna değiyor; çekmiyor. Kulağının arkasına bir kalem sıkıştırmış, unutmuş. Sen söylemiyorsun.'],
      [N, 'Defne kulaklığını takıyor ama bu sefer müzik açıyor. Hafif, sözsüz bir şey. Ses sana kadar geliyor. Bu kez gerçekten çalışıyor.']],
      next: 'f3' },

    f3: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Saat on iki buçuk. Telefonun titriyor. Annen. Her gün on iki buçukta. Dün de, bugün de, ömür boyu.'],
      [N, 'Mutfağa geçip açıyorsun. Çay ocağının yanında, kırık kapağın karşısında. Annenin sesi telefondan taşıyor; arkada babanın radyosu.'],
      ['anne', 'Kabı açtın mı? Hepsini yedin mi? Bugün kaç kişi yedi? Anlatma, anladım. Dinle şimdi. KPSS başvurusunun son günü cuma. Bu cuma. Dayın her şeyi ayarlamış, sen yalnızca internetten gir, kaydol. Yarım saat.'],
      [N, 'Dün gece annene deneme süresinin üç ay olduğunu söyledin. Annen bunu unutmadı. Sesinde bir “ben demiştim” yok, ama bir “üç ay sonra ne olacak” var.', 'anneye_durust'],
      [N, 'Dün gece annene kadrolu olduğunu söyledin. Annen şimdi “kadrolu ama yine de kaydol” diyor. Yalanın üstüne bir kat daha örülüyor; bir duvar gibi.', 'anneye_yalan'],
      [N, 'Dün gece annene hiçbir şey söylemedin. Annen bugün daha çok konuşuyor; susulan şeylerin boşluğunu doldurmak ister gibi.', 'anneye_sus'],
      [N, 'Kitap hâlâ çantanda. Ağırlığını unuttun sanıyorsun, ama omzun unutmadı.', 'kpss_canta'],
      [N, 'Baban sabah kitabı masadan alıp kendi komodinine götürmüş. Annen bunu söylerken sesi biraz kırık: “Baban çözüyor. Senin yerine.”', 'kpss_birak'],
      [N, 'Annen kitabın gazetenin arasından çıktığı hikâyeyi bugün dayına da anlatmış. Dayın gülmemiş.', 'kpss_baba'],
      ['anne', 'Bak, ben bir şey demiyorum. Reklamda kal, sevdiysen kal. Ama bir kapı da açık dursun. Devlet kapısı kapanmayan kapıdır. Kaydol, gir, gir girme, puanın olsun elinde.'],
      [N, 'Mutfağın kapısında Nurten Abla duruyor. Elinde boş bir kupa. Çay doldurmaya gelmiş ama doldurmuyor. Dinliyor. Seninle göz göze gelince omuz silkiyor; dinlediğini saklamıyor bile.'],
      [N, 'Annenin sesi kulağında, Nurten Abla’nın bakışı yüzünde. Telefonu tutan elin terliyor.']],
      ipucu: 'Bir başvuru formu yalnızca bir form değil; annenin gece rahat uyuması, belki de seninki. Ama bir gün o kapıdan geçmek isteyip istemediğine de karar vermen gerekecek.',
      choices: [
        { t: '“Tamam anne. Akşam kaydolurum.”', to: 'f3b', set: 'kpss_kayit', guven: { anne: +1 } },
        { t: '“Düşüneyim anne. Cumaya kadar söylerim.”', to: 'f3b', set: 'kpss_ertele' },
        { t: '“Kaydolmayacağım anne. Burada kalmak istiyorum.”', to: 'f3b', set: 'kpss_ret', guven: { anne: -1, kaan: +1 } }] },

    f3b: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Annen bir an susuyor. Sonra sesi yumuşuyor. “Aferin. Akşam beraber doldururuz. Baban da bakar, gözlüğünü bulursa.” Telefon kapanıyor. Omuzların bir parmak iniyor.', 'kpss_kayit'],
      [N, 'Annen “Düşün” diyor. “Düşünmek iyidir. Ama cumadan sonra düşünecek bir şey kalmaz.” Telefon kapanıyor. Kafanın içinde bir saat çalışmaya başlıyor.', 'kpss_ertele'],
      [N, 'Annen uzun süre bir şey demiyor. Babanın radyosu bile susmuş gibi. Sonra yalnızca “Peki” diyor. Bu evde “peki” en ağır kelimedir. Telefon kapanıyor.', 'kpss_ret'],
      ['nurten', 'Annen mi? Her gün on iki buçuk. Benimki de öyleydi. Yirmi altı yıl önce, ilk gün. “Muhasebe ne kızım, öğretmen ol.” Öğretmen olmadım. Annem hâlâ küs. Şaka. Değil.'],
      [N, 'Nurten Abla kendi kupasını dolduruyor. Kupanın üstünde solmuş bir fotoğraf var; bir okul önlüğü, iki örgülü saç, eksik bir ön diş. Kızı mı, kendisi mi? Sormuyorsun. Nurten Abla senin baktığını görüyor ve kupayı sana çeviriyor.'],
      ['nurten', 'Kızım. Şimdi otuz yaşında, Almanya’da. Mühendis. Annem razı oldu ona; torun mühendis olunca kız muhasebeci olsa da olur, dedi. Böyle işte bu aileler. Biri kapıdan girer, biri pencereden.'],
      [N, 'Nurten Abla kupasını dolduruyor. Sonra lokum kutusunu açıp bir tane sana uzatıyor. Pudra şekeri parmaklarına yapışıyor.'],
      ['nurten', 'Bak, sana bir şey söyleyeyim. Ben bir şey demiyorum ama... Kaan ile Tolga dün gece bir kavga ettiler. Merdivende. Ben çıkarken duydum. Tolga “Bu müşteri benim de müşterim” diyordu. Kaan bir şey demedi. Kaan hiç bir şey demez zaten, insanı öyle deler.'],
      [N, 'Lokum ağzında eriyor. Nurten Abla’nın gözleri ofise dönük, Tolga’nın masasına. Tolga orada değil. Kupası orada, kulpu yine dışarı dönük.'],
      ['nurten', 'Ben aşağı iniyorum. Örgümü bitireceğim. Sen de in istersen. Köşe Kahve’nin yeni barmeni, diyorlar, bardaklara tilki çiziyor. Kime çiziyor acaba? Ben bir şey demiyorum.'],
      [N, 'Nurten Abla gülümsüyor; bilmiş, yarım bir gülümseme. Nereden biliyor? Yoksa bilmiyor mu, yalnızca bir olta mı atıyor? Bu ofiste kimin neyi bildiğini bilmek, en zor iş.']],
      next: 'f4' },

    f4: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve öğlen kalabalık. Tuğla duvarlar, çıplak ampuller, bir köşede biri laptopuna eğilmiş. Kahve makinesi tıslıyor. Tezgâhın arkasında yeşil önlük.'],
      [N, 'Arda seni görünce bir an duruyor. Elindeki sütü köpürtmeye devam ediyor ama gözleri sende. Süt taşıyor. Fark etmiyor.'],
      ['arda', 'Geldin. Sütlü, şekersiz, çok sıcak.'],
      [N, 'Dün ona gülümsedin; hâlâ tilki çizdiğini söyledin. Bugün tezgâhın üstünde, bardağının yanında bir peçete var. Peçetede bir tilki. Bu sefer elinde küçük bir çay bardağı tutuyor.', 'arda_konus'],
      [N, 'Dün ona “Tanışıyor muyuz?” dedin. Bugün bardağına isim yazmıyor. Yalnızca bir soru işareti. Ve soru işaretinin noktası bir tilkinin burnu.', 'arda_tanimaz'],
      [N, 'Dün kahveni almadan kaçtın. Bugün Arda bardağını hazırlamış, tezgâhın köşesine koymuş. Sen girmeden önce. Her öğlen hazırlıyor olabilir mi?', 'arda_kac'],
      [N, 'Dün gece 01.12’deki mesajına cevap vermedin. Arda bunu söylemiyor. Ama bardağı sana uzatırken parmakları bir saniye fazla bardakta kalıyor.'],
      ['arda', 'Bir şey diyeceğim, kızma. Akşamları Parlak Reklam’a çizim yapıyorum. Storyboard. Kare kare reklam taslağı. Para iyi. Bugün bir mail geldi: “Yalınkat Çay için hazırlık.” Sizin ajans da mı giriyor?'],
      [N, 'Arda bunu öylesine söylüyor, bir süt köpüğü gibi. Ama gözleri bardakta değil, sende. Bekliyor.'],
      [N, 'Cebindeki fikir ağırlaşıyor. Demini bekle. Bir haftalık bir sır. Arda iki yıl boyunca bütün sırlarını bildiğin kişiydi. Şimdi rakip ajansa çizim yapıyor.'],
      [N, 'İki yıl önce bir gece, Eskişehir’de, bir yurt odasında ona bütün hayallerini anlatmıştın. Reklam, İstanbul, bir gün kendi ajansın. O da sana kendininkileri. Bir çizgi roman, bir küçük stüdyo, bir köpek. Köpeği almış mı? Sormuyorsun.'],
      [N, 'Kahve makinesi yeniden tıslıyor. Biri sipariş bekliyor. Arda gitmiyor. Ne diyeceksin?']],
      ipucu: 'Bir sır, kimle paylaşıldığına göre değil, kimin kulağına gidebileceğine göre ağırlaşır. Arda’ya ne kadar güveniyorsun?',
      choices: [
        { t: 'Anlat. “Demini bekle. Bir çay, beş dakika.” Ona güveniyorsun.', to: 'f4b', set: 'arda_fikir', guven: { arda: +1 } },
        { t: '“Ajans işi, konuşamam.” Kibarca gülümse.', to: 'f4b', set: 'arda_sir' },
        { t: 'Soruyu çevir: “Parlak sana ne çizdiriyor peki?”', to: 'f4b', set: 'arda_parlak', guven: { arda: -1, kaan: +1 } }] },

    f4b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Anlatıyorsun. Arda dinlerken eli kendiliğinden bir peçeteye uzanıyor. Kalemiyle bir bardak çiziyor. Bardağın içinde koyulaşan bir renk. Yanında ters çevrilmiş bir telefon.', 'arda_fikir'],
      ['arda', 'Bu güzel. Bu çok sen. Sen hep beklerdin. Otobüsü, yağmurun dinmesini, benim... neyse. Bunu kimseye söylemem. Parlak’a hiç söylemem. Söz.', 'arda_fikir'],
      [N, 'Peçeteyi katlayıp sana veriyor. Bir de söz veriyor. İki yıl önce de bir söz vermişti; otogarda, yağmurda. O sözü tuttu mu? Hatırlamıyorsun. Hatırlamak istemiyorsun.', 'arda_fikir'],
      [N, 'Arda başını sallıyor. “Haklısın” diyor. “Ben de söylemezdim. Söylemem de zaten.” Ama gözlerinde küçük bir kırgınlık var. Eskiden ona her şeyi söylerdin.', 'arda_sir'],
      [N, 'Bardağının üstüne bir tilki çiziyor. Tilkinin ağzında bir fermuar. Gülüyorsun, istemeden. Arda da gülüyor.', 'arda_sir'],
      [N, 'Arda’nın yüzü kapanıyor. Bir an. Sonra omuz silkiyor. “Kare kare ne derlerse” diyor. “Bir çay bardağı, bir genç, bir sahil. Henüz fikirleri yok. Fikir bekliyorlar. Bir yerden.”', 'arda_parlak'],
      ['arda', 'Bana casus muamelesi yapma {ad}. Ben kahve yapıyorum. Akşamları çizim yapıyorum. Kiramı ödüyorum. O kadar.', 'arda_parlak'],
      [N, 'Ofise dönerken bardağın sıcak. Merdivende yine seksen altı basamak. Kırk üçüncü basamakta duruyorsun ve bardağın üstündeki çizime bakıyorsun.'],
      [N, 'Arda’ya ne kadar güveniyorsun? Bu soruyu iki yıl önce sorsalar düşünmeden cevap verirdin. Şimdi bir basamak daha çıkıyorsun.']],
      next: 'f5' },

    f5: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Pazartesi. Ön sunuma dört gün. Demlik’te yuvarlak masanın etrafında herkes. Duvardaki pano dolmuş; her fikir bir kâğıtta, her kâğıt bir raptiyede.'],
      [N, 'Kaan panonun önünde duruyor. Kırmızı kalem elinde. Kâğıtların önünden bir bir geçiyor. Birini söküyor, birini bırakıyor, birinin üstüne bir çizgi çekiyor. Defne’nin “Buz” notu gidiyor. Tolga’nın “Anneanne çayı” gidiyor.'],
      [N, 'Sonra bir kâğıdın önünde duruyor. Üstünde iki kelime: “Demini bekle.”'],
      [N, 'Kaan bu kâğıdı panoya kendi eliyle iğnelemişti. Cuma akşamı, herkes gittikten sonra. Senin söylediğin iki kelimeyi kendi el yazısıyla.', 'fikir_kaan'],
      [N, 'Kâğıt Tolga’nın el yazısıyla. Altında Tolga’nın eklediği satırlar: “Telefonu ters çevir. Beş dakikalık sessizlik.” Kâğıdın köşesinde küçük bir “T.” Ama fikrin ilk kelimesi senin ağzından çıktı.', 'fikir_tolga'],
      [N, 'Kâğıt Defne’nin panosundan. Yeşil bir yapışkan not; ama el yazısı senin. Defne notu buraya kendisi taşımış. Yanına da kendi notunu iğnelemiş: “Ortak.”', 'fikir_defne'],
      ['kaan', 'Bu. Ön sunumda bununla gidiyoruz. Demini bekle. Ana fikir bu. Geri kalanını bunun etrafına kuracağız. Kimin fikri bu?'],
      [N, 'Herkes susuyor. Selma Hanım kapının yanında, terlikleri halının üstünde. Gözlüğünü başından indirip burnunun ucuna takıyor. Bu, bir şeyi gerçekten görmek istediğinde yaptığı bir şey.'],
      [N, 'Tolga sana bakıyor. Gülüyor, sıcak, abi gibi. “Söyle çırak” diyor gözleri. Defne kalemini sıkıyor. Kaan kırmızı kalemin kapağını parmağının ucunda döndürüyor.'],
      ['selma', 'Burada fikirler kimsenin değildir, derim hep. Ama kadroya bir kişi alınacak. Kimin fikri olduğu, kâğıda kimin adıyla yazılacağı... Bu sefer önemli. Söyleyin.'],
      [N, 'Panonun önündeki kâğıt pencereden gelen rüzgârla hafifçe kıpırdıyor. İki kelime. Senin iki kelimen. Ya da artık hepinizin.']],
      ipucu: 'Bir fikre adını yazdırmak seni görünür kılar. Görünür olmak bu ofiste hem kalkan hem hedef.',
      choices: [
        { t: '“Takımın fikri. Ben yalnızca ilk iki kelimeyi söyledim.”', to: 'f5b', set: 'kredi_takim', guven: { defne: +1 } },
        { t: '“Benim fikrim. Adımı yazın.”', to: 'f5b', set: 'kredi_ben', guven: { kaan: +1, defne: -1 } },
        { t: '“Defne’yle birlikte geliştirdik. İki adımızı yazın.”', to: 'f5b', set: 'kredi_defne', guven: { defne: +2, kaan: -1 } }] },

    f5b: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Selma Hanım gözlüğünü yeniden başına kaldırıyor. “Takım” diyor. “İyi. Ama ben ilk iki kelimeyi kimin söylediğini de hatırlarım.” Tolga sana göz kırpıyor. Kaan başını sallıyor, yavaşça.', 'kredi_takim'],
      [N, 'Kaan kâğıdın köşesine kırmızı kalemle adını yazıyor. Senin adını. Harfleri dik, kalın. Defne kalemini masaya bırakıyor, sesi çıkıyor. Tolga’nın gülüşü bir an sönüyor, sonra yeniden yanıyor; biraz daha kısık.', 'kredi_ben'],
      ['selma', 'Cesaret. Kaan’ın en sevdiği şey. Benim de. Ama cesaret yalnız da bırakır insanı. Bilerek yap.', 'kredi_ben'],
      [N, 'Defne sana bakıyor. Gözlerinde bir şey parlıyor ve hemen sönüyor; ağlamak değil, şaşırmak. Kaan kâğıdın köşesine iki ad yazıyor. Seninki ve Defne’ninki. Arasına bir artı.', 'kredi_defne'],
      ['kaan', 'İki stajyer bir kadro. Birlikte fikir. İlginç. Selma Hanım’a kolay gelmeyecek bu.', 'kredi_defne'],
      [N, 'Toplantı dağılıyor. Kaan görev dağıtıyor: Tolga metinler, Defne araştırma, sen görsel akış. Kaan sunumu toplayacak. Perşembe akşamı herkes kalacak; son prova, son baskı.'],
      [N, 'Dört gün böyle geçiyor. Sabah simit, öğlen annenin araması, akşam Demlik’te uzayan ışıklar. Kaan her sabah panoya yeni bir kâğıt iğneliyor, her akşam birini mezarlığa gönderiyor.'],
      [N, 'İlk gece sen de kalmıştın. Bu hafta her gece kalıyorsun. Annen artık tabağını fırına koymuyor; buzdolabının ikinci rafına, üstüne bir not yapıştırarak bırakıyor: “Isıt. Soğuk yeme.”', 'gec_kal'],
      [N, 'İlk akşam eve gitmiştin. Bu hafta gidemiyorsun. Baban saat yedide sofraya oturuyor ve senin sandalyeni masaya doğru itiyor, boş kalsa da.', 'eve_git'],
      [N, 'Çarşamba gecesi, saat on biri geçerken, Demlik’te yalnız sen ve Kaan kalıyorsunuz. Defne yarım saat önce çıktı, Tolga dokuzda. Masanın üstünde soğumuş çaylar, karalanmış kâğıtlar.']],
      next: 'f5c' },

    f5c: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan sandalyesinde geriye yaslanmış, ayaklarını masanın kenarına uzatmış. Ceketini çıkarmış; ilk kez onu ceketsiz görüyorsun. Siyah tişörtün omzunda küçük bir delik var. Bunu da ilk kez görüyorsun.'],
      ['kaan', 'Bir şey sorayım mı? Neden reklam? Annen memur olmanı istiyor, biliyorum. Nurten Abla anlattı. Nurten Abla her şeyi anlatır.'],
      [N, 'Ne diyeceğini düşünüyorsun. Çocukken televizyonda reklamlar başlayınca herkes mutfağa giderdi; sen kalırdın. Otuz saniyede bir hikâye. Başı, ortası, sonu. Bir çay bardağında bir aile. Bunu hiç kimseye anlatmadın.'],
      [N, 'Anlatıyorsun. Kaan gülmüyor. Dinliyor. Ayaklarını masadan indiriyor, öne eğiliyor. Lambanın ışığı yüzünün tamamına düşüyor şimdi.'],
      ['kaan', 'Ben de kalırdım. Babam kanalı değiştirirdi, ben ağlardım. Reklam yarıda kaldı diye. Annem “Bu çocuk deli” derdi. Haklıydı.'],
      [N, 'Bir an ikiniz de gülüyorsunuz. Sonra gülüş sönüyor ve yerine başka bir şey geliyor; bir sessizlik, ama boş değil.'],
      [N, 'Kaan’ın gözleri seninkilerde, biraz fazla uzun. İlk gece çekmeceyi neden atamadığını sormuştun. Şimdi sanki cevabın devamını söylemek ister gibi.', 'mezarlik_sor'],
      ['kaan', 'Geç oldu. Eve git. Yarın son gün. Ve... iyi iş çıkarıyorsun. Bunu söylemem gerekmiyordu. Söyledim. Unut.'],
      [N, 'Unutmuyorsun. Merdivenden inerken her basamakta bir kez daha duyuyorsun: iyi iş çıkarıyorsun. Seksen altı kez.'],
      [N, 'Perşembe akşamı geliyor. Saat yedi buçuk. Sunum bitti. Otuz iki sayfa. Kaan ekranın önünde son kez sayfaları çeviriyor.']],
      next: 'f6' },

    f6: { set: 'ofis', mood: 'gece', on: ['kaan', 'tolga', 'defne', 'nurten'], lines: [
      [N, 'Ofis yarı karanlık. Haliç’in üstünde akşamın son kızıllığı. Nurten Abla ceketini giyiyor, örgüsünü çantasına koyuyor. Kapıdan çıkmadan bir kez geri dönüp bakıyor; kimler kaldı, kimler gidiyor.'],
      ['nurten', 'Puantaja yazıyorum ha! Kim kaçta çıktı, turnike söyler zaten. Yalan yazmayın, Selma Hanım okur. İyi akşamlar çocuklar.'],
      [N, 'Kapı kapanırken Nurten Abla’nın sesi merdivenden bir kez daha geliyor: “Brif’e mama koydum, bir daha koymayın, şişmanlıyor!” Kimse cevap vermiyor. Brif mama kabına bakıyor, sonra yazıcıya, ve yazıcıyı seçiyor.'],
      [N, 'Kaan masasından kalkıp pencereyi aralıyor. Haliç’ten soğuk bir hava giriyor, kâğıtları hafifçe kıpırdatıyor. Bir martı pencerenin pervazına konuyor, içeri bakıyor, sonra uçuyor.'],
      ['defne', 'Annem üç kez aradı. Babam bir kez. Babamın bir kez araması annemin on kez aramasına eşit. Eczanede sıra var, diyor. Ben de burada sıra var, dedim. Kapattı.'],
      [N, 'Defne bunu gülerek söylüyor ama termosunun kapağını açıp kapatıp duruyor. Sen ona bakınca bırakıyor. Herkesin evinde bir kitap, bir eczane, bir kapı var demek.'],
      [N, 'Kapı kapanıyor. Brif yazıcının üstünde uyuyor. Kaan, Tolga, Defne ve sen. Dört kişi, otuz iki sayfa, bir gece.'],
      ['tolga', 'Ben basayım bunu. Kâğıtta okumadan olmaz. Dört kopya. Her birimize. Kaan?'],
      ['kaan', 'Bas. Ama dört. Fazla değil. Bu fikir bu odadan çıkmayacak. Okuyup imha edeceğiz. Ben dijitalde düzeltirim.'],
      [N, 'Tolga dosyayı açıp yazıcıya gönderiyor. Saat yedi kırk iki. Brif yazıcı ısınmaya başlayınca kuyruğunu topluyor ama kalkmıyor. Tolga kediyi kucağına alıp yere bırakıyor, sırtını okşuyor.'],
      [N, 'Yazıcı homurdanıyor. Sayfalar birer birer düşüyor. Sıcak kâğıt kokusu odaya yayılıyor. Tolga yazıcının önünde, sırtı size dönük, sayfaları topluyor.'],
      [N, 'Defne masasında, kalemi elinde, ilk kopyayı bekliyor. Kaan ekranın önünde, yorgun gözlerle Haliç’e bakıyor. Pencerede kendi yansıması.'],
      [N, 'Yazıcının sesi bir süre daha devam ediyor. Dört kopya, otuz iki sayfa. Uzun sürüyor. Biraz fazla uzun mu? Hesap yapmaya üşeniyorsun.']],
      ipucu: 'Bir akşamın sıradan anları, bir gün sıradan olmayacak. Nerede durduğun, neyi gördüğün demek.',
      choices: [
        { t: 'Kalk, Tolga’ya yazıcıda yardım et.', to: 'f6b', set: 'yazici_gordu' },
        { t: 'Defne’nin yanına geç. İlk kopyayı birlikte okuyun.', to: 'f6b', set: 'defneyle_oku', guven: { defne: +1 } },
        { t: 'Mutfaktan iki çay getir, birini Kaan’a bırak.', to: 'f6b', set: 'kaana_cay', guven: { kaan: +1 } }] },

    f6b: { set: 'ofis', mood: 'gece', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Yazıcının yanına gidiyorsun. Tolga sayfaları zımbalıyor. Seni görünce gülüyor ama elini sayfaların üstüne koyuyor, istemsiz bir hareket.', 'yazici_gordu'],
      [N, 'Yazıcının küçük ekranı yanıp sönüyor. Bir an, bir saniyelik bir yazı: “Kullanıcı: misafir. İş: 5 / 5.” Sonra ekran kararıyor. Beş mi? Dört kopya değil miydi? Belki bir test sayfası.', 'yazici_gordu'],
      ['tolga', 'Kâğıt sıkıştı bir kere, baştan bastım bir tane. Tutma çırak, sıcaktır. Al, bu senin kopyan.', 'yazici_gordu'],
      [N, 'Defne’nin yanına sandalyeni çekiyorsun. İlk kopya Defne’nin elinde. Sayfaları birlikte çeviriyorsunuz. Defne’nin kalemi her sayfada bir yere dokunuyor; bir virgül, bir boşluk.', 'defneyle_oku'],
      ['defne', 'Sen görsellere bak, ben metne. Dört göz. Bir sıfır değil, bir bir.', 'defneyle_oku'],
      [N, 'Mutfakta çay ocağı kırık kapağıyla seni bekliyor. İki bardak dolduruyorsun. Birini Kaan’ın masasına, klavyesinin yanına bırakıyorsun. Kaan bardağa bakıyor, sonra sana. Teşekkür etmiyor. Ama bardağı iki eliyle kavrıyor.', 'kaana_cay'],
      ['kaan', 'İlk gün sen bana dolma bıraktın, şimdi çay. Bu ofiste beni besleyen ikinci kişisin. Brif’ten sonra.', 'kaana_cay'],
      [N, 'Saat sekize on var. Tolga ceketini giyiyor. Defterini, kupasını ve kendi kopyasını çantasına koyuyor. Sonra kopyayı çıkarıp masasına bırakıyor. “Burada kalsın. Siz imha edersiniz.”'],
      ['tolga', 'Ben kaçıyorum çocuklar. Yeğenimin doğum günü. Unuttum, ablam kafamı koparır. Yarın erkenden buradayım. Simit bendendir.'],
      [N, 'Tolga kapıdan çıkarken Brif arkasından miyavlıyor. Tolga dönüp kediye el sallıyor. Topuk sesleri merdivende iniyor. Saat yedi elli.'],
      [N, 'Ofis Tolga gidince bir parça boşalıyor. Onun sesi olmadan ofisin ne kadar sessiz olduğunu fark ediyorsun. Yazıcının soğuyan tıkırtısı, Kaan’ın klavyesi, Haliç’ten bir vapur düdüğü.'],
      [N, 'Masasında bıraktığı kopya kenara itilmiş, kupasının yanında. Kupa boş. Kulpu yine dışarı dönük. Kupanın dibinde bir halka; çay izi.'],
      [N, 'Defne ilk kopyayı okumaya devam ediyor. Sayfa beş, sayfa altı, sayfa yedi. Kalemi duruyor. Kaşları çatılıyor. Sonra sayfayı ışığa tutuyor.'],
      ['defne', 'Kaan. Yedinci sayfa. Başlık. “Yalnıkat Çay.” Y-A-L-N-I. Markanın adını yanlış yazmışız.']],
      next: 'f7' },

    f7: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan sandalyesinden fırlıyor. Defne’nin elindeki kâğıdı alıyor. Bakıyor. Yüzü önce kızarıyor, sonra bembeyaz oluyor.'],
      ['kaan', 'Yalnıkat. Müşterinin adını. Altmış yıllık bir markanın adını. Feride Hanım bunu görse sunum orada biter. Yedinci sayfayı kim yazdı?'],
      [N, 'Yedinci sayfa görsel akışın başlangıcı. Senin sayfan. Başlığı sen yazdın; gece ikide, gözlerin kapanırken. Yoksa Tolga mı düzeltmişti metni? Hatırlamıyorsun. Dosya üç kişinin elinden geçti.'],
      [N, 'Kaan sana bakıyor. Defne de. Yazıcının üstünde Brif bile başını kaldırmış. Ofisin bütün ışıkları üstünde gibi.'],
      ['kaan', 'Kimin hatası olduğu önemli değil aslında. Ama bilmek istiyorum. Bu işte hata yapılır. Hatanın sahibi olunmazsa iş biter.'],
      [N, 'Kaan’ın elinde kâğıt titriyor. Öfkeden değil. Yorgunluktan. Kırmızı kalemi cebinden çıkarıyor ama kapağını açmıyor. Bekliyor.']],
      ipucu: 'Hatayı kim yaptı, belki hiç bilinmeyecek. Ama bu akşam kimin üstlendiği, bu ekibin aklında kalacak.',
      choices: [
        { t: '“Benim sayfam. Benim hatam. Düzeltirim.”', to: 'f7b', set: 'hata_ustlen', guven: { kaan: +1, defne: +1 } },
        { t: '“Ben öyle yazmadım. Dosya üç kişiden geçti.”', to: 'f7b', set: 'hata_inkar', guven: { kaan: -1 } },
        { t: '“Yalnıkat. Belki yeni slogan: Yalnız kalınca çay.”', to: 'f7b', set: 'hata_saka', guven: { defne: +1 } }] },

    f7b: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Sözler ağzından çıkınca garip bir rahatlık geliyor. Belki gerçekten sen yazdın, belki yazmadın. Ama artık senin. Bir hatayı sahiplenmek, bir fikri sahiplenmekten daha kolay geliyor nedense.', 'hata_ustlen'],
      [N, 'Kaan bir an sana bakıyor. Sonra kalemi cebine geri koyuyor. “Düzeltirsin” diyor. “Ama dijitalde. Kâğıtta değil. Kâğıtlar ölür.”', 'hata_ustlen'],
      [N, 'Defne başını yana eğiyor, sana bakıyor. Sonra bir yapışkan not çıkarıp yazıyor ve masana yapıştırıyor: “Sahiplendin. Not ettim.” Bu sefer altına bir de gülen yüz çizmiş.', 'hata_ustlen'],
      [N, 'Kaan’ın çenesi kasılıyor. “Üç kişi” diyor. “Ben, sen, Tolga. Tolga gitti. Ben yazmadım. Sen yazmadın. Hata kendi kendine mi oldu?” Sesi alçak, ama sert.', 'hata_inkar'],
      [N, 'Defne aranızda bakıyor, bir sana bir Kaan’a. Sonra sessizce ekranına dönüyor. Bu akşam ona bir şey söylemeyeceksin; o da sana.', 'hata_inkar'],
      [N, 'Bir an kimse gülmüyor. Sonra Defne’nin burnundan bir ses kaçıyor. Sonra bir tane daha. Defne gülüyor, ellerini ağzına bastırarak. Kaan’ın dudağı kıpırdıyor; tutamıyor, gülüyor. Yorgun, kısa, gerçek bir gülüş.', 'hata_saka'],
      ['kaan', 'Yalnız kalınca çay. Bunu mezarlığa koyuyorum. Ama üstünü çizmeden.', 'hata_saka'],
      [N, 'Kaan dosyayı açıyor. Yedinci sayfayı buluyor. “Yalnıkat” kelimesini siliyor, “Yalınkat” yazıyor. Dosyayı kaydediyor. Dosyanın adı değişiyor: “Yalinkat_On_Sunum_v4.”'],
      ['kaan', 'v4 basılmayacak. Yarın ekrandan sunacağız. Kâğıtları toplayın. Hepsi imha edilecek. Hemen.'],
      [N, 'Kopyaları topluyorsunuz. Kaan’ınki, Defne’ninki, seninki ve Tolga’nın masasında bıraktığı. Dört kopya. Kaan sayıyor. Bir, iki, üç, dört. Tam.'],
      [N, 'Mutfağın yanındaki kâğıt imha makinesi homurdanıyor. Sayfalar ince şeritlere dönüşüyor. Yalnıkat kelimesi de; Y, A, L, N ve geri kalanı. Kaan son sayfayı kendi eliyle atıyor.'],
      [N, 'İmha makinesinin haznesi doluyor. Kaan kapağını açıp şeritleri bir çöp torbasına boşaltıyor, torbanın ağzını bağlıyor. Torbayı kapının yanına koyuyor. Yarın sabah temizlikçi alacak.'],
      ['kaan', 'Bu fikir şimdi yalnızca iki yerde var. Benim bilgisayarımda ve bizim kafamızda. Böyle kalsın. Yarına kadar.'],
      [N, 'Saat dokuz buçuk. Defne termosunu kapatıp çantasını alıyor. Kapıda duruyor. “Yarın dokuzda” diyor. “Ben sekiz elli de buradayım. Merdivende görüşürüz.” Topuk sesleri iniyor.'],
      [N, 'Kaan ışıkları kapatıyor. Hanın kapısında duruyorsunuz. Gece serin. İskeleden vapur düdükleri. Kaan ellerini cebine sokuyor, bir şey söyleyecek gibi.'],
      [N, 'Telefonun titriyor. Arda: “Kafeyi kapatıyorum. Son bir kahve? Sıcak, sütlü, şekersiz. Ya da yalnızca bir merhaba.” Kaan ekranı görüyor mu? Görmüyormuş gibi yapıyor.']],
      next: 'f8' },

    f8: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Karaköy iskelesi gece yarısına yakın. Son vapurlar, ışıkları suda titreyen. Simitçi tablasını topluyor. Bir balıkçı oltasını sarıyor.'],
      [N, 'Rüzgâr Haliç’ten değil, Boğaz’dan geliyor; tuzlu ve serin. Gömleğinin yakası kıpırdıyor. Kaan ceketinin yakasını kaldırıyor, ellerini cebine sokuyor. İkiniz de bir şey söylemeden bir süre suya bakıyorsunuz.'],
      [N, 'Kaan iskeleye doğru yürüyor, ağır adımlarla. Sana dönmeden konuşuyor; söylediklerini Haliç’e söylüyormuş gibi.'],
      ['kaan', 'Yarın sunumu ben yapacağım. Ama ilk iki kelimeyi sen söyleyeceksin. Feride Hanım soracak, biliyorum. O kadın sorar.'],
      [N, 'Arkanda hanın altındaki kafenin ışıkları hâlâ yanık. Pencerede bir gölge sandalyeleri masaların üstüne diziyor. Arda.'],
      [N, 'Önünde Kaan’ın sırtı, siyah ceketi, iskelenin ışığında. Arkanda kafenin sıcak ışığı. Cebinde annenin bu akşam attığı mesaj: “Uyumadan önce yaz. Merak ediyorum.”'],
      [N, 'Kaan duruyor. Dönüyor. Yüzü yarı karanlık, yarı aydınlık; tıpkı ilk geceki gibi.'],
      [N, 'Kaan’ın bakışı telefonunda bir saniye duruyor. Ekranda hâlâ Arda’nın mesajı açık. Kaan bir şey sormuyor. Ama sesi bir ton aşağı iniyor, sanki bir kapıyı kibarca aralık bırakıyormuş gibi.'],
      ['kaan', 'Vapura kadar yürüyeceğim. Kadıköy’e geçiyorum. Gelmek istersen, iskele yolu güzel. Gelmezsen de anlarım.']],
      ipucu: 'Gece bir yol ayrımı. Hangi ışığa doğru yürürsen, o ışık yarın sabah seni farklı karşılar.',
      choices: [
        { t: 'Kaan’la iskeleye kadar yürü.', to: 'f8k', set: 'gece_kaan', guven: { kaan: +1 } },
        { t: 'Kafeye dön. Arda’nın son kahvesine.', to: 'f8a', set: 'gece_arda', guven: { arda: +1 } },
        { t: 'İkisine de iyi geceler de. Eve git; annen bekliyor.', to: 'f8e', set: 'gece_ev', guven: { anne: +1 } }] },

    f8k: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Karaköy’ün gece kokusu: deniz, ızgara, kızarmış ekmek. Bir gece kulübünün kapısından bas sesi taşıyor, sonra kapı kapanınca kesiliyor. Kaan’ın adımları senin adımlarına uyuyor; ya da seninkiler onunkilere.'],
      [N, 'Kaan’ın yanında yürüyorsun. İskelenin tahtaları ayaklarının altında gıcırdıyor. Kaan bir şey söylemiyor. Sen de. Bu sessizlik sabahkinden farklı; içinde bir şey var, bir kıpırtı.'],
      ['kaan', 'Biliyor musun, ilk sloganımı da bir stajyer çizmişti. On yıl önce. Kırmızı kalemle. “Bana satamadın.” O kâğıdı hâlâ saklıyorum. Mezarlığın en dibinde.'],
      [N, 'Vapur yanaşıyor. Kaan bir adım atıyor, sonra duruyor. Elini uzatıyor; omzuna değil, ceketinin yakasına. Bir tüyü alıyor. Gri. Brif’in. “Yarın dokuzda” diyor ve vapura biniyor. Arkasına bakmıyor. Ya da bakıyor; sen görmüyorsun.']],
      next: 'f9' },

    f8a: { set: 'kafe', mood: 'gece', on: ['arda'], lines: [
      [N, 'Kafenin camına vuruyorsun. Arda kapıyı açıyor, önlüğünü çıkarmış. Makineyi yeniden çalıştırıyor. Sandalyelerin hepsi masaların üstünde; yalnızca ikisi yerde.'],
      ['arda', 'Gelmeyeceksin sandım. Ama bardağını hazırlamıştım. Tilkisi bile var.'],
      [N, 'Kafe boşken başka bir yer gibi. Tuğla duvarlar daha kırmızı, ampuller daha sarı. Kahve makinesinin buharı ışığın içinde yavaşça kıvrılıyor. Arda’nın önlüğü bir sandalyenin sırtında, cebinde kemirilmiş kalemi.'],
      [N, 'İki sandalyeye oturuyorsunuz. Kahven sıcak, sütlü, şekersiz. Arda konuşmuyor. Yalnızca bir peçeteye bir şeyler çiziyor. Bir iskele, bir vapur, iki küçük gölge. Peçeteyi sana veriyor. Altında: “Sonra konuşuruz. Bu sefer kaçma.”']],
      next: 'f9' },

    f8e: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'İkisine de iyi geceler diyorsun. Kaan başını sallıyor, iskeleye yürüyor. Arda’ya bir mesaj atıyorsun: “Yarın.” Metroya iniyorsun. Annene yazıyorsun: “Geliyorum.” Annen hemen cevap veriyor: “Çay demledim.”'],
      [N, 'Metroda karşındaki camda kendini görüyorsun. Yorgun, saçın dağınık, gömleğinin yakasında bir kahve lekesi. Annenin istediği gibi değil. Ama gözlerinde bir şey var; bir haftadır orada.'],
      [N, 'Kurtuluş’ta mutfakta annen bekliyor. Baban da. Saat on bir buçuk ama ikisi de ayakta. Çay demlenmiş, ince belli bardaklarda. Feride Hanım’ın bardağına benziyor. Annen bir şey sormuyor. Yalnızca bardağını dolduruyor.']],
      next: 'f9' },

    f9: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı. Evdesin, yatağındasın. Telefonun elinde. Yarın sabah dokuzda ön sunum. Feride Hanım. Demini bekle.'],
      [N, 'Yarın neler olacağını kafanda kuruyorsun. Feride Hanım Demlik’te oturacak, bardağını kokluyor olacak. Kaan sayfaları çevirecek. Yedinci sayfada, artık doğru yazılmış bir isim. Ve bir yerde, ilk iki kelimeyi sen söyleyeceksin.'],
      [N, 'Saat on ikiyi on iki geçe bir mail düşüyor. Selma Hanım’dan, bütün ofise. Konu satırı boş. Mailin tek satırı var.'],
      [N, '“Yarın sabah dokuzda herkes Demlik’e. Telefonlar kapıda kalacak. Feride Hanım bu akşam Parlak Reklam’dan bir sunum almış. Konuşacağız.”'],
      [N, 'Telefonu elinde tutuyorsun. Ekranın ışığı yüzünde. Bu akşam Parlak’tan bir sunum. Bu akşam. Saat kaçta? Ve neden Selma Hanım “Konuşacağız” diye yazmış, “Sunacağız” değil?']],
      son: true,
      gelecek: 'Gelecek bölüm: Sızıntı. Feride Hanım bir sunum gösteriyor; senin iki kelimen, başka bir ajansın logosuyla. Ve yedinci sayfada, imha edilmiş bir yazım hatası.' }
  }
};
