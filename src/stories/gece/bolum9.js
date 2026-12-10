import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 9: "Fırtına Öncesi"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/GECE_KANON.md.
// On üçüncü gün, 13 Kasım. Lodos. Duruşma: hâkim vasiyetin aslını görmek ister, on dört kasım akşamına kadar süre verir. Tayfun piyanonun
// taşınmasını on dört kasım öğlene koyar. Kesik tel ve S.H. levhası; Salih teli onarmanın yolunu bilir (aşağıdan ve yukarıdan aynı anda).
// Fırtınada TERAS teknesi deniz duvarındaki deliğe girmeye çalışırken devrilir, Orhan suya düşer. Dehlizden deniz basar: Nermin'in odası su alır,
// Nermin merdiveni çıkmak zorunda kalır. Herkes Feride'nin evine sığınır; Nermin kendi halısını ve halasının halısını görür.
// Bitiş: gece üçte yalının ışıkları; salonda piyano taşınmak üzere battaniyelere sarılmış; Tayfun'un mesajı: noter bir gün erken, on dört kasım
// gecesi yalıda (`son: true`).
// Mekânlar: yali, iskele, mahzen, kuzguncuk_oda. Ruh hâli: yagmur.
// Önceki bölümlerden okunan bayraklar: vekil_nermin, vekil_feride, vekil_sen, kayit_onayli, feride_hakki, gaiplik_sordu, nazan_tanik,
//   nazana_feride, ayakkabi_karsilasti, yazdirdi, kayik_hazir, kacis_yok, nermin_karar, feride_teras, kerem_piyano, feridenin_eli,
//   keremin_omzu, yalniz_kaldi, alacakaranlik, kendi_basina, sarki_calindi, feride_gizli, kuzen_bulusma, piyano_tahmin, tayfuna_defter,
//   adini_seslendi, nermine_soz, l_hali_aldi, tepsi_sozu, kerem_soguk, kerem_affedildi.
// Bu bölümün bayrakları (10. bölüm okur):
//   senede_odak / tayfuna_gitti / zeynebe_kostu   duruşma sabahı
//   teli_onar / piyanoyu_zorla / sarkiyi_dinle   kesik tel karşısında
//   orhani_kurtardi / cantayi_aldi / sahil_guvenlik   fırtınada Orhan (orhani_kurtardi: Orhan sana borçlu)
//   tasidi / elini_tuttu / dehlizden             Nermin sel basınca merdivende (elini_tuttu: üçüncü basamağa birlikte bastılar)
//   defterler_kurtuldu / hali_kurtuldu / tel_baglandi   odadan ne kurtarıldı
//   leman_anildi / mutfak_feride / merdiven_kerem   Feride'nin evinde
//   plan_gece / plan_aksam / plan_sabah          on dört kasım için plan
//   yaliya_yalniz / kerem_isik / salih_uyandi    gece üçte yalıya kiminle
// Gizli sayaçlar: iz (senede_odak, elini_tuttu, defterler_kurtuldu, leman_anildi), sir (tayfuna_gitti, cantayi_aldi, yaliya_yalniz).

export const bolum9 = { start: 'i1', nodes: {
  i1: { set: 'yali', bolum: 'Bölüm 9 · Fırtına Öncesi', mood: 'yagmur', on: ['feride', 'kerem'], lines: [
    [N, 'Bir şarkının son notasını kestiler. Üstüne Boğaz da kudurmuş; lodos sabaha kadar camları dövdü, hâlâ dövüyor.'],
    [N, 'Deniz kahverengi, dalgalar iskelenin tahtalarını yalayıp çekiliyor. Martılar bile uçmuyor, çatıların kuytusuna sinmiş.'],
    [N, 'Piyanonun kapağı açık, kesik tel oluğun içinde kıvrılmış. Kimse dokunmamış. Yaranın kabuğuna dokunulmaz.'],
    [N, 'Salih pencereden görmüş: Nermin sabaha karşı fırtınada gülün dibine kadar gelip goncaya kırmızı bir yün örtü sarmış, geri dönmüş.'],
    [N, 'Kerem sabah yedide avukat Zeynep’le adliyeye gitti. Saat on birde telefonun çalıyor: Zeynep, arkada koridor yankısı, anons.'],
    [N, 'Zeynep hızlı hızlı anlatıyor: hâkim yaşlı, dikkatli, sıkılmış. Tayfun’un avukatı “şerhin aslı yok, kaldırılsın” demiş. Zeynep aile tanığından ve bahçıvan defterinden bahsedince hâkim kaşını kaldırmış.'],
    [N, 'Karar şu: vasiyetin aslı on dört kasım akşam altıya kadar mahkemeye gelirse şerh kalır. Gelmezse kalkar, satış serbest.'],
    [N, 'Elli beş yıldır kayıp bir kâğıt için tek bir gün. Hem de bir piyanonun içinde, kesik bir telin ucunda, pirinç bir levhanın arkasındaki kâğıt için.'],
    [N, 'Bir haber daha: Nazan Hanım’ın tanıklığı dilekçeye girmiş, hâkim adı duyunca not almış. Bir kadının kim olduğunu söylemek için dört kat inmeye hazır bir tanık var.', 'nazan_tanik'],
    [N, 'Feride’nin adı bugün hâkimin önündeydi. Duyunca yüzünü avuçlarına gömüyor. Annesinin adı elli beş yıl sonra bir mahkeme salonunda okundu.', 'vekil_feride'],
    [N, 'Bir bekçinin sözleşmesi mahkeme dosyasında. Zeynep gülerek anlatıyor: hâkim maddeyi iki kere okumuş, Kerem’e bakmış, yine maddeye.', 'vekil_sen'],
    [N, 'Dilekçede Nermin’in adı var; kâğıtta ölü sayılan bir kadının avukatı. Hâkim “Müvekkiliniz nerede?” demiş, Zeynep “Yolda” demiş. Otuz yıldır yolda.', 'vekil_nermin'],
    [N, 'Telefon kapanmadan bir mesaj düşüyor. Tayfun: “Piyanonun alıcısı acele ediyor. Taşıyıcılar yarın, on dört kasım, öğlen. Lütfen salonu boşaltın. T.S.”'],
    [N, 'Teşekkür bile yok. Yarın öğlen piyano gidiyor, yarın akşam altıda süre doluyor. Ve yarın gece on dört kasım: bu evin kızlarının kaybolduğu gece.'],
    [N, 'Feride piyanonun taburesinde kesik tele bakıyor. Camdaki yağmurun gölgesi yüzünde geziniyor.']],
    ipucu: 'Bir gün var. Kâğıdın peşine düşersen bir zaman, Tayfun’un karşısına çıkarsan bir yüz, Zeynep’e koşarsan bir mühür kazanırsın.',
    choices: [
      { t: '“Kâğıda odaklanalım. Bugün o levhayı açacağız.”', to: 'i1a', set: 'senede_odak', guven: { iz: +1 } },
      { t: 'Tayfun’u ara. Yüzüne söyle: “Ne aradığınızı biliyorum.”', to: 'i1a', set: 'tayfuna_gitti', guven: { sir: +1 } },
      { t: 'Elindeki her belgeyi topla, yağmurda Zeynep’e götür.', to: 'i1a', set: 'zeynebe_kostu', guven: { kerem: +1 } }] },

  i1a: { set: 'yali', mood: 'yagmur', on: ['feride'], lines: [
    [N, 'Feride başını sallayıp kalkıyor ve piyanonun kapağını sonuna kadar kaldırıyor; elinde fener, bugün bu salondan çıkmayacağı belli.', 'senede_odak'],
    ['feride', 'Annemin kâğıdı burada. Bir gün. Ben otuz yıl pencerede bekledim. Bir gün mü beni korkutacak?', 'senede_odak'],
    [N, 'Telefon üçüncü çalışta açılıyor. Tayfun’un sesi yumuşak ve kibar; arkada bir ofisin sessizliği ve bir saatin tıkırtısı var.', 'tayfuna_gitti'],
    ['tayfun', 'Ne aradığımı biliyor musunuz? Ne güzel. Ben de bilmiyordum bazen. Babam bir sandık dolusu kâğıt bıraktı. Birinde bir senet geçiyordu. Ben yalnızca babamın yarım bıraktığını tamamlıyorum.', 'tayfuna_gitti'],
    ['tayfun', 'Bir de şunu bilin. Kâğıtlar kırılgan şeylerdir. Bir piyano taşınırken ne olur, kimse bilemez. Taşıyıcılar dikkatsizdir. Bir yay kırılır, bir levha düşer, bir kâğıt kaybolur.', 'tayfuna_gitti'],
    [N, 'Levha. Kimse ona levhadan söz etmedi. Telefonu kapatırken bir tık sesi geliyor: çakmak.', 'tayfuna_gitti'],
    [N, 'Hastanede Tayfun’a babasının defterini söylemiştin. Bu sabah sesinde o defterin gölgesi var; daha dikkatli, daha az gülümseyen bir ses.', 'tayfuna_defter'],
    [N, 'Bütün kâğıtları çantaya doldurup yağmurda vapura koşuyorsun. Kadıköy iskelesinde Zeynep şemsiyenin altında, her kâğıdı kuyumcu gibi ışığa tutuyor.', 'zeynebe_kostu'],
    [N, 'Zeynep’in yüzü değişiyor: “Bunlar tek başına yetmez. Ama o kâğıt da gelirse hiçbir şey eksik kalmaz.” Adliyeye koşuyor. Dönüş vapurunda dalgalar camlara vuruyor.', 'zeynebe_kostu'],
    [N, 'Öğleden sonra Salih yağmurluğu ve şapkasıyla, ama bastonsuz kulübesinden çıkıyor; doktorun yasaklarını kulübede bırakmış. Salona girip piyanoya bakıyor.'],
    ['salih', 'Kesmişler. Babamın teli. Babam onu Leman Hanım için çekmişti. Sonra ben Nermin için onardım. Şimdi kesmişler. Kim keser bir teli? Bir telin ne suçu var?']],
    next: 'i2' },

  i2: { set: 'yali', mood: 'yagmur', on: ['salih', 'feride'], lines: [
    [N, 'Salih gözlüğünü takıp piyanonun içine eğiliyor, Feride fener tutuyor. Parmakları çekicin altında, olukta, pirinç levhanın kenarında.'],
    ['salih', 'Bu levhayı ben hiç fark etmemiştim. Otuz yıl. Teli her yıl yağladım, bir kere bile altına bakmadım. Babam bakmış mı? Bakmamış. Bakmamak bu ailenin işi.'],
    [N, 'Levhanın kenarında Orhan’ın maket bıçağının çizikleri var. Levha yerinde ama kenarları parlamış; biri zorlamış, levha direnmiş.'],
    [N, 'Parmağı levhanın arkasına girmiyor. Ama altında, ahşabın içinde, telden çıkıp levhanın arkasına giren ince, pirinç bir yay görüyor.'],
    ['salih', 'Bakın. Tel çekilince çekiç kalkar. Çekiç kalkarken bu yayı da çeker. Yay çekilince levha... levha kayar. Belki. Bir kere. Ancak tel çekilirse. Tel de ancak aşağıdan çekilirse.'],
    ['salih', 'Yukarıdan çekmeye kalkarsan yay ters döner. Levha kilitlenir. Hırsız da yukarıdan denemiş. Kilitlemiş. Şimdi ancak doğru yerden, doğru ağırlıkla, aşağıdan.'],
    [N, 'Nermin’in sözü geliyor aklına: kâğıdı alacak olan yukarıdaki değil, aşağıdaki kız olmalı.', 'piyano_tahmin'],
    ['feride', 'Peki tel kesik. Aşağıdan nasıl çekeceğiz?'],
    ['salih', 'Bağlarız. Aşağıdan bir el, yukarıdan bir el. Aynı anda. Telin iki ucunu düğümleriz. Halıcı düğümüyle. Nermin bilir. O düğüm çözülmez.'],
    [N, 'Yukarıda bir el, aşağıda bir el, bir telin iki ucu. Kim olacak? İki kuzen mi, bekçinin oğlu ve otuz yıl onun tepsisini bekleyen kadın mı?'],
    [N, 'Camlarda yağmur, bahçede gül rüzgârda eğiliyor. Tek goncası yarı açık, kıpkırmızı. Her rüzgârda titriyor ama kopmuyor.']],
    ipucu: 'Tel kesik, levha kilitli. Salih’le bir plan yaparsan bir yol, zorlarsan bir risk, şarkıyı çaldırırsan bir ses kazanırsın.',
    choices: [
      { t: '“Planı yapalım Salih Usta. Kim nerede, ne zaman çekecek.”', to: 'i2a', set: 'teli_onar', guven: { salih: +1 } },
      { t: 'Bıçağı al. Levhayı bir kez de sen dene.', to: 'i2a', set: 'piyanoyu_zorla' },
      { t: '“Feride, şarkıyı çal. Levhanın arkasını dinleyelim.”', to: 'i2a', set: 'sarkiyi_dinle', guven: { feride: +1 } }] },

  i2a: { set: 'yali', mood: 'yagmur', on: ['salih', 'feride'], lines: [
    [N, 'Salih bir kâğıda büyük harflerle, yamuk çizgilerle çiziyor: mahzen, delik, tel, piyano, aşağıdan yukarı bir ok. Yanına iki çöp adam; birinin altına N, ötekine soru işareti.', 'teli_onar'],
    ['salih', 'Aşağıda Nermin. Yukarıda biri. Telin iki ucunu bir saat içinde düğümlemek lazım. Sonra Nermin çeker. Yirmi bir vuruştan sonra. Her gece çektiği gibi. Ağırlığını bilir.', 'teli_onar'],
    [N, 'Bıçağın ucunu levhanın kenarına sokuyorsun, kıpırdamıyor. Bir daha deneyince içeriden bir tık, yay biraz daha geriliyor. Salih elini bileğine koyuyor.', 'piyanoyu_zorla'],
    ['salih', 'Yapma. Duydun mu o sesi? Her zorlamada biraz daha kilitleniyor. Babam derdi ki kapıyı zorlayan bir daha açamaz. Bu kapıyı da zorlama.', 'piyanoyu_zorla'],
    [N, 'Bıçağı bırakıyorsun. Levhanın kenarında Orhan’ın çiziklerinin yanında yeni bir çizik: seninki. Bir an kendini onun yerinde görüyorsun.', 'piyanoyu_zorla'],
    [N, 'Feride tabureye oturup şarkıyı çalıyor; lodosun ortasında çocukça bir şarkı. Salih’le sen kulağınızı tellere dayamışsınız.', 'sarkiyi_dinle'],
    [N, 'Son notada sessiz tuş, ses yok. Ama levhanın arkasından bir şey duyuluyor: yayın titremesi ve çok hafif, katlanmış bir şeyin kıpırdaması.', 'sarkiyi_dinle'],
    ['feride', 'Bir şey var. Duydum. Annem şarkıyı orada bitirmiş. Bitmesin diye. Ben her gece çaldım, her gece oraya kadar geldim. Elli santim ötede bir kâğıt.', 'sarkiyi_dinle'],
    [N, 'Salih önce levhaya, sonra Feride’ye bakıyor. “Annen kâğıdı ben doğmadan koydu. Benim babam teli bağladı, senin annen kâğıdı sakladı. İki ailenin işi. Yarın da iki aile çözecek.”'],
    [N, 'Feride bir şey söylemeden sararmış, eski tuşlara bakıyor; otuz yıldır her gece bir pencerenin ardından dinlediği tuşlar.'],
    [N, 'Kapı çalıyor ve sırılsıklam Kerem giriyor; elinde üstüne poşet geçirilmiş bir dosya, saçlarından su damlıyor.'],
    ['kerem', 'Liman başkanlığı. Fırtına uyarısı. Gece büyüyecek. Bir de... Orhan’ın teknesi bu sabah Çengelköy’den çıkmış. Fırtınada. Kim fırtınada tekneye biner?']],
    next: 'i3' },

  i3: { set: 'iskele', bolum: 'Fırtına', mood: 'yagmur', on: ['salih', 'kerem', 'orhan'], lines: [
    [N, 'Akşamüstü fırtına büyüyor. İskeleye iniyorsun; Kerem arkanda, Salih kayıkhanenin kapısında. Dalgalar tahtaların üstünden aşıyor, yağmur yatay.'],
    [N, 'Tahtalar ayağının altında kayıyor, direk titriyor. Elli beş yıl önce bir kızın kayığa bindiği iskele bu. Bu akşam fırtınanın.'],
    [N, 'Deniz duvarının dibinde, kayaların arasında arkasında TERAS yazan beyaz bir tekne. Motor çalışıyor ama dalgalar kayalara itiyor; biri baş tarafta halatı duvardaki halkaya bağlamaya çalışıyor.'],
    [N, 'Lacivert yağmurluk, kapüşon. Dalgalar teknenin burnunu kaldırıp indiriyor; adam halatı iki kere kaçırıyor, sonra fenerle duvardaki deliğe uzanıyor.'],
    [N, 'Ötekilerden büyük bir dalga tekneyi yan yatırıyor. Adam tutunacak bir şey arıyor, bulamıyor; bir an havada, sonra suda.'],
    [N, 'Tekne yan yatıyor, kayalara sürtünüyor, motor susuyor. Suyun içinde lacivert bir yağmurluk, bir kol, bir baş. Bağırıyor, rüzgâr sesini götürüyor.'],
    ['salih', 'Halat! Kayıkhanede halat var! Kerem, koş!'],
    [N, 'Kerem kayıkhaneye koşuyor; kayıyor, düşüyor, kalkıyor. Sen iskelenin ucundasın, adam bir iki kulaç ötede.'],
    [N, 'Teknenin içinden sarı, su geçirmez bir çanta kayıp denize düşüyor ve bir dalganın üstünde sana doğru yüzüyor.'],
    [N, 'Dehlizde “Orhan Bey?” diye çağırdığında dönmüştü. Şimdi başı dalgaların arasında; bu adamı tanıyorsun, o da seni tanıyor.', 'adini_seslendi']],
    ipucu: 'Bir adam suda, bir çanta suyun üstünde. İkisine birden uzanamazsın. Ya da uzanmayı başkasına bırakırsın.',
    choices: [
      { t: 'İskelenin ucundan uzan. Orhan’ın elini yakala.', to: 'i3a', set: 'orhani_kurtardi', guven: { salih: +1 } },
      { t: 'Kerem halatla Orhan’a yetişsin. Sen sarı çantayı yakala.', to: 'i3a', set: 'cantayi_aldi', guven: { sir: +1 } },
      { t: 'Sahil güvenliği ara. Yerini söyle. Halatı Kerem’le birlikte at.', to: 'i3a', set: 'sahil_guvenlik', guven: { kerem: +1 } }] },

  i3a: { set: 'iskele', mood: 'yagmur', on: ['salih', 'kerem', 'orhan'], lines: [
    [N, 'Islak tahtalara yüzüstü yatıp kolunu suya uzatıyorsun. Orhan’ın eli bir kere kayıyor, ikincide bileğini buluyorsun. Sımsıkı.', 'orhani_kurtardi'],
    [N, 'Kerem halatı getiriyor, Salih bağırarak tarif veriyor. Halatı Orhan’ın koluna doluyorsunuz, üçünüz birden çekiyorsunuz. Orhan tahtalara balık gibi düşüyor.', 'orhani_kurtardi'],
    [N, 'Orhan nefes nefese; kapüşonu düşmüş, saçları alnına yapışmış ve yüzünde hiç gülümseme yok. Sana uzun uzun bakıyor.', 'orhani_kurtardi'],
    ['orhan', 'Neden? Neden çektin beni? Ben senin... Ben sizin evinize... Neden?', 'orhani_kurtardi'],
    ['orhan', 'Tayfun Bey kâğıdı bul dedi. Yalnızca bul dedi. Sonra delik aç dedi. Sonra zarfı kes dedi. Sonra o kadının evine... Ben mimarım. Ben ölçerim. Neden ben bunları...', 'orhani_kurtardi'],
    [N, 'Cümleyi bitiremeden titremeye başlıyor. Salih battaniyeyi omzuna atıyor; Orhan sarınıp kimseye bakmadan oturuyor.', 'orhani_kurtardi'],
    [N, 'Kerem halatı bir kere ıskalıyor, ikincide Orhan yakalıyor. Sen dalganın üstündeki sarı çantaya uzanıyorsun, parmakların kayışı buluyor.', 'cantayi_aldi'],
    [N, 'Ağır, su geçirmez çantanın fermuarını açıyorsun: bir maket bıçağı, bir pense, mavi bir tebeşir kutusu ve ince uçlu siyah bir kalem.', 'cantayi_aldi'],
    [N, 'Plastik bir dosyada katlanmış eski fotoğraflar: L. 1969, Çengelköy iskelesinde genç bir kadın. Feride’nin evinden çalınanlar. Altında sararmış küçük bir kâğıt: “Bir hafta, dedin. Bugün sekizinci gün.”', 'cantayi_aldi'],
    [N, 'Kerem’in yanında öksüren Orhan çantayı senin elinde görünce yüzü değişiyor. Bir şey söylemiyor; söyleyecek bir şey kalmamış.', 'cantayi_aldi'],
    [N, 'Telefonda sahil güvenliğe yeri bağırarak tarif ediyorsun, rüzgâr kelimeleri koparıyor. Kerem’le halatı atıyorsunuz, Orhan yakalıyor, çekiyorsunuz.', 'sahil_guvenlik'],
    [N, 'On beş dakika sonra turuncu bir bot geliyor. Orhan’ı battaniyeye sarıp alıyorlar, TERAS’ı yedeğe bağlıyorlar.', 'sahil_guvenlik'],
    [N, 'Bot uzaklaşırken Orhan’ın sesi duyuluyor: “Motor arızası, motor arızası.” Bir ay önceki kayıtlardaki gibi.', 'sahil_guvenlik'],
    [N, 'Deniz duvarındaki delik dalgaların altında kalıp çıkıyor, kalıp çıkıyor ve her dalgada içine su doluyor. O delik de dehlizden mahzene çıkıyor.'],
    ['salih', 'Mahzen. Nermin. Dehlizden deniz giriyor.']],
    next: 'i3b' },

  i3b: { set: 'iskele', mood: 'yagmur', on: ['salih'], lines: [
    [N, 'Mahzene koşmadan önce Salih kayıkhanenin kapısında, yağmurun altında kolunu tutuyor. Nefes nefese; göğsünü tutmuyor, tutmamak için çabalıyor.'],
    ['salih', 'Bir dakika. Bir dakika dinle. Bunu sana şimdi söylemezsem, sonra söyleyecek nefesim olmaz.'],
    ['salih', 'Doksan altı. On dört kasım. Fırtına. Bu gece gibi. Nermin kulübeme geldi. Islak. Elinde bir mektup. Bir hafta, dedi. Ben de babamın fenerini aldım. Bu fener. Senin cebindeki.'],
    [N, 'Cebindeki küçük pirinç fenerin ağırlığı birden artıyor.'],
    ['salih', 'Tezgâhı ikimiz taşıdık. Mahzenden kilere. Kilerin kapısına taş kapladım, üç gece. Kayıkhanenin kapısını açık bıraktım. Herkes denize baksın. Baktılar. Kimse arkasına bakmadı.'],
    ['salih', 'Polis beni üç gün tuttu. Ben üç gün aynı cümleyi söyledim. Onu mahzene ben indirdim. Doğruydu. Kapıda ben bekledim. Doğruydu. Ondan sonrasını kimseye söylemem. Doğruydu. Hiç yalan söylemedim. Yalnızca yarısını söyledim.'],
    ['salih', 'Babam da öyle yapmıştı. Yarısını. Biz bahçıvanlar bir şeyin yarısını budarız ki öbür yarısı yaşasın. Şimdi bu evin bütün yarıları bir araya geliyor. Bu gece. Bu fırtınada.'],
    [N, 'Salih’in yüzünden süzülenin yağmur mu, başka bir şey mi olduğunu ayırt edemiyorsun. Fener senin elinde ve ışığı titriyor.'],
    [N, 'Bir dalga kayıkhanenin kapısına vuruyor ve demir kapı inliyor. Beyaz kayık rıhtımda sallanıyor; iki kat sarılı halatı tutuyor.', 'kayik_hazir'],
    [N, 'Kayık tek kat halatıyla rıhtımda sallanıyor. Salih bir an ona bakıp başını çeviriyor; bu gece kimse kaçmayacak.', '!kayik_hazir'],
    ['salih', 'Hadi. Mahzen. Su bekleyemez. Ben arkandan gelirim. Yavaş. Kalbim izin verdiği kadar.'],
    [N, 'Yağmurun içinde yalıya koşuyorsun ve arkanda Salih’in ağır adımları geliyor: bir, iki, durma, bir, iki; bir kalbin izin verdiği kadar.']],
    next: 'i4' },

  i4: { set: 'mahzen', bolum: 'Sel', mood: 'yagmur', on: ['nermin', 'salih'], lines: [
    [N, 'Yalının elektriği gitmiş. Salona fırtınanın gri ışığı giriyor; piyano gölge, kanepe gölge, yeşil kapı simsiyah.'],
    [N, 'Mahzene bakınca fenerde fıçıların dibine kadar yükselmiş kahverengi, köpüklü bir su görüyorsun. Her dalgada bir karış daha.'],
    [N, 'Dehlizden su fışkırıyor; deniz otuz yıllık yolu tersine yürüyor. Nermin’in odasından bir şeyin suya düşüş sesi geliyor.'],
    [N, 'Nermin kapıda beliriyor; su dizlerine kadar, elinde bir yığın defter, kucağında kırmızı bir yumak ve yüzü bembeyaz.'],
    ['nermin', 'Otuz yıl. Bu oda bir kere su almadı. Bir kere. Biri denizin yolunu açtı. Deniz de geldi.'],
    [N, 'Dehlizde su daha derin ve daha hızlı; kayıkhaneye o yoldan gidilmez. Tek yol yukarı, merdiven.'],
    [N, 'Merdiven, ve üç basamak sonra salon. Ama ikinci basamakla dördüncünün arasında bir basamak var.'],
    [N, 'Su Nermin’in beline çıkmak üzere. Birinci, ikinci basamak; üçüncünün önünde, defterler göğsünde, suyun içinde donup kalıyor.'],
    [N, 'Alacakaranlıkta gül ağacına senin elini tutarak yürümüştü. Bu gece de eli elinin içinde olsun istiyor; gözleri ellerine bakıyor.', 'alacakaranlik'],
    [N, 'Alacakaranlıkta gül ağacına gözleri kapalı, kendi başına yürümüştü. Bu gece de gözlerini kapatıyor, ama ayağı kalkmıyor.', 'kendi_basina'],
    [N, 'Feride şarkıyı çalmıştı, Nermin şarkının içinden ışığa yürümüştü. Bu gece salonun kapısından Feride’nin sesi geliyor; şarkıyı piyanosuz, kendi sesiyle söylüyor.', 'sarki_calindi'],
    [N, 'Bileklerinizde söz düğümü var. Bir hafta, demişti; bugün yedinci gün değil, altıncı. Bir gün erken.', 'nermine_soz'],
    ['nermin', 'Babamın eli. Burada. Kolumda. Hissediyorum. Biliyorum yok. Ama var.'],
    ['salih', 'Nermin. Su yükseliyor. Babanın eli yok. Benim elim var. Onun eli var.']],
    ipucu: 'Su yükseliyor ve Nermin üçüncü basamağın önünde. Onu taşırsan basamak yine atlanır, elini tutarsan basamağa birlikte basarsınız, dehlizi denersen deniz karar verir.',
    choices: [
      { t: 'Onu kucakla. Taşı. Üçüncüyü atla.', to: 'i4a', set: 'tasidi', guven: { salih: +1 } },
      { t: 'Elini tut: “Benim elim. Bas. Birlikte.”', to: 'i4a', set: 'elini_tuttu', guven: { iz: +1 } },
      { t: '“Dehlizden. Su bizi kayıkhaneye çıkarır.”', to: 'i4a', set: 'dehlizden' }] },

  i4a: { set: 'mahzen', mood: 'yagmur', on: ['nermin', 'salih'], lines: [
    [N, 'Nermin’i kucaklıyorsun. Bir kuş kadar hafif. Defterleri göğsüne bastırmış, gözleri kapalı. Üçüncüyü atlıyorsun, dördüncüye basıyorsun, salondasınız.', 'tasidi'],
    [N, 'Nermin parkeye iniyor, gözlerini açıyor: yukarıda, gece, salonda. Üçüncüye basmadan. Kaçış mı kurtuluş mu, kendisi de bilmiyor.', 'tasidi'],
    ['nermin', 'Taşıdın. Otuz yıl Salih’in tepsisi indi. Bu gece ben çıktım. Bir tepsi gibi. Sağ ol. Ama basmadım. Bunu bil.', 'tasidi'],
    [N, 'Elini uzatıyorsun. Nermin suyun içinde, üçüncü basamağın önünde bakıyor ve soğuk, ıslak, titreyen elini elinin içine koyuyor.', 'elini_tuttu'],
    [N, 'Ayağını kaldırıyor ve bir gece önceki gibi basamağın üstünde asılı kalıyor. Sonra elin elini sıkıyor; kolunu değil, elini.', 'elini_tuttu'],
    [N, 'Ayak bütün ağırlığıyla tahtaya iniyor ve aşağıda, suyun içinde zil çalıyor. Tıng. Boğuk, ıslak, ama çalıyor.', 'elini_tuttu'],
    [N, 'Nermin üçüncü basamakta duruyor. Bir saniye, iki. Sonra sesli ağlıyor, otuz yıllık bir sesle; dördüncüye, beşinciye basıp salona çıkıyor.', 'elini_tuttu'],
    ['nermin', 'Bastım. Zil çaldı. Geldiğimi söyledim. Halam öyle yazmış. Basarsan geldiğini söylersin. Geldim.', 'elini_tuttu'],
    [N, 'Nermin dehlize dönüyor, su göğsüne çıkmış. Salih bağırıyor, sen arkasından dalıyorsun. Karanlık, soğuk, tuzlu su; bir dalga itiyor, bir dalga çekiyor.', 'dehlizden'],
    [N, 'Kayıkhaneye çıkıyorsunuz. Beyaz kayık rıhtımda, Salih’in iki kat halatı tutmuş. Ama Nermin binmiyor; rıhtımın taşına oturup öksürüyor.', 'dehlizden'],
    ['nermin', 'Deniz beni geri getirdi. Otuz yıl çıktığım yoldan. Kaçmama izin vermedi. Garip. Deniz bile kapıyı tutuyor.', 'dehlizden'],
    [N, 'Salih merdivenin başında elini göğsüne bastırmış, soluyor. Gözleri dolu dolu Nermin’e bakıyor ve bir şey söylemeden başını sallıyor.']],
    next: 'i5' },

  i5: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Odada su dizlere çıkmış; soba sönmüş, buhar tütüyor. Lavanta demetleri tavanda henüz ıslanmamış, tezgâhın ayakları suya gömülmüş.'],
    [N, 'Bir kere daha inebilirsin, belki iki. Su her dakika bir parmak yükseliyor ve kucağında yalnızca tek bir şey taşıyabilirsin.'],
    [N, 'Raflarda otuz yılın defterleri, her birinin sırtında bir rakam. Alt raflar suya değmek üzere: bin dokuz yüz doksan altı, doksan yedi, doksan sekiz.'],
    [N, 'Tezgâhtaki yarım halıda merdiven, fenerli figür, şapkalı gölge. Son iki günde bir şey daha eklenmiş: merdivenin başında, elinde kâğıt tutan uzun saçlı bir kadın.'],
    [N, 'Duvarın içinde, deliğin ağzında telin kesik ucu duruyor. Su yükselince tel gevşeyip deliğe kayacak, belki kopacak; o tel olmadan yarın kâğıt da yok.'],
    [N, 'Nermin salonun kapısında, battaniyeye sarınmış, ıslak, titriyor. Bir şey istiyor ama söylemiyor; gözleri aşağıyı arıyor.'],
    [N, 'Halasının mavi defteri bu tezgâhın üstündeydi ve şimdi Nermin’in kucağında; ıslanmamış.', '!feride_gizli'],
    [N, 'Halasının mavi defteri bir hırsızın elinde. Nermin’in elinde yalnızca kendi defterlerinden birkaç tane var.', 'feride_gizli']],
    ipucu: 'Bir kez inebilirsin. Otuz yılı kurtarırsan bir geçmiş, yarım halıyı kurtarırsan bir yüz, teli kurtarırsan bir yarın kalır.',
    choices: [
      { t: 'Defterleri kucakla. Otuz yıl.', to: 'i5a', set: 'defterler_kurtuldu', guven: { iz: +1 } },
      { t: 'Yarım halıyı tezgâhtan kes, yukarı taşı.', to: 'i5a', set: 'hali_kurtuldu', guven: { feride: +1 } },
      { t: 'Telin kesik ucunu duvardaki halkaya sıkıca bağla.', to: 'i5a', set: 'tel_baglandi', guven: { salih: +1 } }] },

  i5a: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Defterleri kucağına diziyorsun, su kollarına değiyor. Çıkarken üçüncüyü atlamayı unutup basıyorsun. Aşağıda zil boğuk çalıyor. Kimse duymuyor, sen duyuyorsun.', 'defterler_kurtuldu'],
    [N, 'Salonun halısına otuz yıl dizilmiş. Nermin defterlerin sırtına dokunuyor: doksan altı, ilki, kurtulmuş.', 'defterler_kurtuldu'],
    [N, 'Bıçağı çözgüye vuruyorsun, iplikler tel gibi tek tek kopuyor. Islak, ağır halı elinde; çıkarken saçakları üçüncü basamağı süpürüyor.', 'hali_kurtuldu'],
    [N, 'Halıyı açınca Feride merdivenin başındaki uzun saçlı kadında kendi yüzünü görüyor. Nermin onu son iki günde dokumuş.', 'hali_kurtuldu'],
    [N, 'Suyun içinde, deliğin ağzında kesik teli buluyorsun. S.H. halkasına iki kere dolayıp Nermin’in öğrettiği düğümle bağlıyorsun.', 'tel_baglandi'],
    [N, 'Düğüm tutuyor; su telin üstünden geçiyor ama tel kımıldamıyor. Yarın su çekilince tel orada olacak ve aşağıdan bir el onu çekebilecek.', 'tel_baglandi'],
    [N, 'Ya defterler aşağıda kalıyor ya halı. Seçim böyle bir şey; birini kurtarırken öbürünü suya bırakırsın.'],
    [N, 'Son kez aşağı bakıyorsun: su tezgâhın ayaklarını yutmuş, sobanın yarısına çıkmış. Tavandaki lavanta demetleri sallanıyor. Otuz yıllık oda bir gecede sarnıca dönüyor.'],
    [N, 'Nermin salonun penceresinden bahçeye bakıyor: yağmur, rüzgârda eğilen gül ağacı ve dalgalarla açılıp kapanan kayıkhane kapısı.'],
    ['salih', 'Bu gece burada kalınmaz. Yalı ayakta kalır, bin fırtına gördü. Ama elektrik gider. Su sabaha kadar mahzende kalır. Feride Hanım’ın evine. Herkes.']],
    next: 'i5b' },

  i5b: { set: 'yali', bolum: 'Üst kat', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Çıkmadan önce Nermin yalının asıl merdivenine, üst kata çıkan geniş, ahşap, halı kaplı merdivene bakıyor. Otuz yıl o merdivene de basmadı.'],
    ['nermin', 'Odama. Bir dakika. Yalnızca bir dakika.'],
    [N, 'Geceleri kayıkhaneden çıkıp odasına mutfaktan, arka merdivenden gittiğini söylemişti. Bu merdivenden değil; bu merdiven babasının merdiveni.'],
    [N, 'Nermin basamakları sayıyor: bir, iki, üç. Bu o basamak değil ama ayağı yine de bir an havada kalıyor. Sonra basıyor; dört, beş.'],
    [N, 'Genç kız odası, ilk akşam omzunla ittiğin kapı: yatak toplu, duvarda Kasım 1996 takvimi, tuvalet masasının önünde tozsuz tabure.'],
    [N, 'Nermin tabureye oturup aynaya bakıyor. Otuz yıl her gece karanlıkta bu taburede oturmuş ve kendi yüzüne değil, yüzünün olduğu yere bakmış.'],
    [N, 'Saç fırçasının dişlerinde ilk akşam gördüğün beyaz teller. Şimdi sahibi fırçayı alıp ıslak saçlarını yavaş yavaş tarıyor.'],
    [N, 'Komodindeki şiir kitabını açınca kupür kayıp düşüyor. Nermin kâğıdı alıp arkasını çeviriyor: Aramayın.'],
    ['nermin', 'Bunu ben yazdım. Bu ay başında. Kâğıtlar, gaiplik kararı. Herkes beni bir kez daha arayacak sandım. Sonra kimse aramadı. Yalnızca sen geldin. Aramadın da. Buldun.'],
    [N, 'İlk akşam bu kupürdeki kalem izinin parlaklığını fark etmiştin; bu ayın kelimesiydi. Şimdi onu yazana bakıyorsun.', 'oda_bakti'],
    [N, 'Nermin kupürü kitabın arasına koyup kitabı kapatıyor, fırçayı bırakıyor ve aynaya son bir kez bakıyor. Bu kez ışık yanık ve kendi yüzünü görüyor.'],
    ['nermin', 'Yaşlanmışım. Hiç bilmiyordum. Halam elli beş yıl önce on yedi yaşındaydı. Ben bu gece kırk dokuz. İkimiz de bu odada kaldık. Ama ben yaşlandım. Bu iyi bir şey, değil mi? Yaşlanmak.']],
    next: 'i6' },

  i6: { set: 'kuzguncuk_oda', bolum: 'Feride’nin evi', mood: 'yagmur', on: ['nermin', 'feride', 'salih'], lines: [
    [N, 'Bahçe duvarını yağmurun altında geçiyorsunuz: önde elinde fenerle Salih, arkasında battaniyeye sarınmış, yalınayak Nermin, kolunda Feride ve en arkada sen.'],
    [N, 'Nermin otuz yıl öbür yanına geçmediği bahçe duvarının önünde. Feride elini uzatıyor; Nermin duvara çocuk gibi tırmanıp öbür tarafa iniyor ve yağmurun içinde gülüyor.'],
    [N, 'Feride’nin bahçesinde bir an duruyor. Eğilip bir avuç toprak alıyor, kokluyor, bırakıyor.'],
    [N, 'Feride’nin evi hâlâ dağınık, aynada mavi daire. Ama soba yanıyor, elektrik var, Kerem kapıda nereden bulduğu belirsiz havlularla bekliyor.'],
    [N, 'Salih eşikte şapkasını çıkarıyor. Otuz yıl bu kapının önünden geçti, bir kere girmedi. Feride “Buyur Salih Usta” deyince “Leman Hanım’ın evi” diye mırıldanıp giriyor.'],
    [N, 'Nermin bir adım atıp duruyor. Yerde kendi halısı: N düğümlü, merdivenli, beyaz basamaklı. Yedi yıl önce Hamdi’nin dükkânından bu eve gelmiş.'],
    [N, 'Yanında da halasının L düğümlü halısı. İki merdiven yan yana duruyor ve Nermin aralarına diz çöküp ellerini ikisinin üstüne koyuyor.', 'l_hali_aldi'],
    ['nermin', 'Benim halım. Bu evde. Feride’nin ayağının altında. Otuz yıl ben bir pencereye baktım, halım o pencerenin öbür yanında yerdeydi.'],
    ['feride', 'Hiç basmadım. Yedi yıl. Bir kere bile basmadım üstüne. Sandalyeyi bile kenarına koydum. Bilmeden. Ya da bilerek.'],
    [N, 'Nermin yerde açık duran karneyi görüp alıyor; dalgalar, küçük L’ler. Sayfalarını çevirirken gülümsüyor.'],
    ['nermin', 'Halam her yaptığının yanına bir dalga çizermiş. Annem anlatırdı. Bir mektubun altına, bir tarifin yanına. Dalga ve L. Ben sanırdım bir imza.'],
    [N, 'Masada Nazan Hanım’ın fotoğrafı duruyor: yetmişlerin turuncusu, bir tepsi tatlı, kırmızı bir kurdele. Nermin alıp uzun süre bakıyor.'],
    ['nermin', 'Halam. Bu. Burnu. Benim burnum. Feride’nin burnu. Gülünce kırışan. Bu aileden bize kalan tek şey galiba bir burun.'],
    [N, 'Odada herkes gülüyor; ıslak şapkasını sobanın başında kurutan Salih de, kucağında havlularla kapının yanında duran Kerem de. Pencerede yağmur.']],
    ipucu: 'Bir evin içinde, bir fırtınanın ortasında, bir aile toplanıyor. Hangi köşede durduğun, bu gecenin hangi anını hatırlayacağını belirleyecek.',
    choices: [
      { t: 'Halıların başına otur. Leman’ı birlikte anın.', to: 'i6a', set: 'leman_anildi', guven: { iz: +1 } },
      { t: 'Feride’nin peşinden mutfağa git.', to: 'i6a', set: 'mutfak_feride', guven: { feride: +1 } },
      { t: 'Kerem’in yanına, kapının önündeki merdivene otur.', to: 'i6a', set: 'merdiven_kerem', guven: { kerem: +1 } }] },

  i6a: { set: 'kuzguncuk_oda', mood: 'yagmur', on: ['nermin', 'feride', 'kerem', 'salih'], lines: [
    [N, 'Halıların başında Nermin, Feride ve sen. Salih sandalye çekiyor, Kerem kapıdan bakıyor. Feride annesini anlatıyor: dalgalı karneler, kırmızı kurdele.', 'leman_anildi'],
    [N, 'Nermin halasını anlatıyor: ters çevrilmiş çerçeve, Necdet amcanın hiç anmadığı ad. Salih de babasını: yedi gece, bir eğe, bir kayık.', 'leman_anildi'],
    [N, 'Kerem bir adım atıyor, bir adım daha, sonunda Salih’in sandalyesinin yanına, halının kenarına oturuyor. Kimse bir şey sormuyor. Bir aile bir yabancıyı sormadan aralarına alıyor.', 'leman_anildi'],
    [N, 'Lodosun ortasında, elli beş yıl sonra, bir kadın dört ağızdan bir odada yeniden doğuyor. Kimse ağlamıyor, herkes anlatıyor.', 'leman_anildi'],
    [N, 'Mutfakta Feride titreyen elleriyle çay demliyor ve bardakları sıraya diziyor: altı, sonra bir tane daha, yedi. Sayıyor ve yine yedi koyuyor.', 'mutfak_feride'],
    ['feride', 'Yedi. Bir annem için. Alışkanlık. Annem hep bir fazla bardak koyardı. Ben sanırdım misafir için. Hiç misafir gelmezdi.', 'mutfak_feride'],
    [N, 'Feride arkasında fokurdayan çaydanlıkla sana dönüyor; yüzü yüzüne çok yakın. Fırtına elektriği oynatıyor ve mutfağın lambası titriyor.', 'mutfak_feride'],
    ['feride', 'Yarın her şey bitecek. Ya da başlayacak. Ben bu gece, bu mutfakta, bir şey söylemek istiyorum. Yarın söyleyemeyebilirim. Kal. Bu bir haftanın değil. Kal.', 'mutfak_feride'],
    [N, 'Lamba bir saniye sönüyor, karanlıkta Feride’nin alnı alnına değiyor. Işık gelince çaydanlığı almış, burnunu kırıştırıp gülümsüyor.', 'mutfak_feride'],
    [N, 'Feride’nin kapı önündeki ahşap merdivende Kerem üçüncü basamakta oturuyor. Sen ikinciye oturuyorsun, merdiven gıcırdıyor.', 'merdiven_kerem'],
    ['kerem', 'Üçüncü basamak. Bilerek oturdum. Bir haftadır her merdivenin üçüncüsünü atlıyorum. Bu gece oturmak istedim. Bakalım ne olacak. Olmadı. Bir şey olmadı.', 'merdiven_kerem'],
    ['kerem', 'Yarın sonra ne yapacaksın? Annem soruyor. Ben de soruyorum. Annem sormamı istedi. Ben de istiyorum. Yani... sen gidersen ben bu mahallenin bütün evlerini satarım, hiçbirinde senin olmadığın.', 'merdiven_kerem'],
    [N, 'Kerem’in ağır, sıcak, ıslak başı omzuna yaslanıyor. İçeriden gülüşler geliyor ama ne o kımıldıyor ne sen.', 'merdiven_kerem'],
    [N, 'Terasta Feride’yle alın alına durmuştun. Bu gece onun ailesinin ortasındasın; bir şey demiyor ama her geçişinde elini omzunda bir an tutuyor.', 'feride_teras'],
    [N, 'Piyanonun taburesinde Kerem’le oturmuştun. Bu gece Kerem kapıda havlularla; göz göze gelince nota kadar kısa gülümsüyor.', 'kerem_piyano']],
    next: 'i7' },

  i7: { set: 'kuzguncuk_oda', bolum: 'Gece', mood: 'yagmur', on: ['nermin', 'feride', 'salih', 'kerem'], lines: [
    [N, 'Gece yarısına bir saat var. Yağmur hafifledi, lodos dönüyor ve bahçeden oluklardan, kayıkhanenin kapısından, ağaçlardan düşen damlaların sesleri geliyor.'],
    [N, 'Masada Salih’in planı: mahzen, tel, piyano, aşağıdan yukarı bir ok. Herkes etrafında; savaş haritası gibi. Ya da halı deseni.'],
    ['salih', 'Yarın on dört kasım. Elli beş yıl. Otuz yıl. Öğlen taşıyıcılar gelecek. Akşam mahkemenin süresi bitecek. Bir gün. Teli bağlarız, Nermin çeker, levha açılır. Bir kere. Ne zaman?'],
    ['nermin', 'Gece yarısı. Yirmi bir vuruştan sonra. Her gece çektiğim saatte. Elim o saati bilir. Başka saatte çekersem elim yanılır.'],
    ['feride', 'Gece yarısı çok geç. Mahkemenin süresi akşam bitiyor. Zeynep kâğıdı akşam altıya kadar istiyor. Gün batarken. Alacakaranlıkta.'],
    ['kerem', 'Ya taşıyıcılar? Öğlen gelirlerse? Sabah. Sabah yapmalıyız. Piyano gitmeden.'],
    [N, 'Nermin planın kenarına küçük bir dalga, bir L, bir N çizip kalemi Feride’ye veriyor. Feride F çizince kâğıt bir an aile ağacına dönüyor.'],
    [N, 'Üç saat, üç ses: bir gece, bir akşam, bir sabah. Hepsi haklı, hepsi bir şeyi riske atıyor ve herkes sana bakıyor.'],
    [N, 'Zeynep’in müvekkili Nermin’di: bir vekâlet ve gün batımında gelecek bir noter. Alacakaranlık, yani Feride’nin saati.', 'vekil_nermin'],
    [N, 'Salih’e kayığı hazırlamasını söylemiştin ve kayık hazır; hangi saatte ne olursa olsun, kayıkhanenin rıhtımında bir kayık bekliyor.', 'kayik_hazir'],
    [N, 'Salih’e kimsenin kaçmayacağını, kapının açılacağını söylemiştin. Şimdi sana o sözü hatırlatarak bakıyor.', 'kacis_yok'],
    [N, 'Kararı Nermin’e bırakmıştın; bir saat söyledi. Ama gözü sende. Bir kere de kararı başkasına bırakmak isteyen biri gibi.', 'nermin_karar']],
    ipucu: 'Bir saat seç. Her saat bir kişiye güveniyor ve bir şeyi kaybetme riskini taşıyor.',
    choices: [
      { t: '“Gece yarısı. Nermin’in saatinde.”', to: 'i7a', set: 'plan_gece', guven: { salih: +1 } },
      { t: '“Alacakaranlıkta. Feride’nin saatinde. Mahkemeye yetişir.”', to: 'i7a', set: 'plan_aksam', guven: { feride: +1 } },
      { t: '“Sabah. Kerem’in saatinde. Piyano gitmeden.”', to: 'i7a', set: 'plan_sabah', guven: { kerem: +1 } }] },

  i7a: { set: 'kuzguncuk_oda', mood: 'yagmur', on: ['nermin', 'feride', 'salih', 'kerem'], lines: [
    ['nermin', 'Gece yarısı. Sağ ol. Elim yanılmasın. Bir kere yanılmasın.', 'plan_gece'],
    [N, 'Feride bir şey diyecekken vazgeçiyor, Kerem saatine bakıp taşıyıcıları düşünüyor. Ama ikisi de başını sallıyor: gece yarısı.', 'plan_gece'],
    ['feride', 'Alacakaranlık. Annem bu saati severdi. Hep pencerede dururdu. Ben de yanında. Kimse bir şey söylemezdi.', 'plan_aksam'],
    [N, 'Nermin bir an tereddüt edip Feride’nin elini tutuyor. “Alacakaranlıkta gül ağacına yürüdüm” diyor, “bir tel de çekerim.”', 'plan_aksam'],
    ['kerem', 'Sabah. Erken. Taşıyıcılar gelmeden. Ben piyanonun önünde dururum. Bir emlakçı taşıyıcıları bir saat oyalayabilir. Sözleşme okurum onlara. Hepsini.', 'plan_sabah'],
    [N, 'Nermin başını sallıyor: “Sabah. Hiç sabah çekmedim. Elim sabahı bilmez. Öğrenir.” Sesi titremiyor, elleri titriyor.', 'plan_sabah'],
    [N, 'Saat bire doğru herkes bir köşede: Nermin Feride’nin yatağında, Salih sobanın başında, Kerem kanepede ayakları dışarıda, Feride pencerede, sen yanında.'],
    [N, 'Yağmur durmuş, bulutlar açılıyor ve Boğaz’ın üstünde bir yıldız beliriyor. Feride otuz yıldır baktığı gibi yalıya bakıyor, sonra sana.']],
    next: 'i7b' },

  i7b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['kerem', 'feride'], lines: [
    [N, 'Gece yarısını yirmi geçe Kerem’in telefonu titriyor. Kerem uykulu uykulu kanepeden doğruluyor; arayan Zeynep, bu saatte.'],
    [N, 'Kerem dinliyor; önce şaşkın, sonra gergin, sonra yüzünde küçük bir umut. Kapatıp Nermin uyanmasın diye fısıldıyor.'],
    ['kerem', 'Zeynep. Şirket kaydının onaylı sureti elinde. Tekne ruhsatı da. Sahil güvenliğin bu akşamki kaydı da. TERAS. Orhan Tekin. Saat beş kırk. Kuzguncuk açığı. Bir yalının deniz duvarının dibinde.'],
    [N, 'Zeynep’ten onaylı suret geldi; hâkim mühür sever, demişti. Mühürlü kâğıt soruyor: bir tekne bir duvarın dibinde ne arıyordu?', 'kayit_onayli'],
    [N, 'Orhan’ın izini fotoğrafla yan yana koymuştun. Kerem Zeynep’e iletiyor, bir dakika sonra tek kelime: “Çentik.”', 'ayakkabi_karsilasti'],
    [N, 'Orhan’a yazdırdığın teslim tutanağını Kerem’e gösteriyorsun. Fotoğraf Zeynep’e gidiyor, cevap geliyor: “R. Aynı R. Bilirkişiye götürürüm.”', 'yazdirdi'],
    ['kerem', 'Bir şey daha. Nazan Hanım. Annem. Yarın akşam yalıya gelmek istiyor. Feride’yi görmek için. Dört kat inecek, bir arabaya binecek, bir yokuş çıkacak. Oksijen makinesiyle. Ben “Anne, olmaz” dedim. “Sen beni büyüttün, ben seni taşırım” dedi.', 'nazana_feride'],
    [N, 'Feride Kerem’in son cümlesini duyuyor. Annesinin eski komşusunun onun için dört kat merdiven inecek olması yüzünde bir şeyi kıpırdatıyor.', 'nazana_feride'],
    [N, 'Gaiplik kararının nasıl düşeceğini sormuştun. Kerem ekliyor: Zeynep sabaha bir doktor ayarlamış. Gün ışığına çıkamayan bir kadın için rapor.', 'gaiplik_sordu'],
    ['kerem', 'Zeynep diyor ki: elimizdeki her şey bir resmin kenarları. Ortası eksik. Ortası o kâğıt. Kâğıt gelirse resim tamam.'],
    [N, 'Kerem telefonu kapatıp kanepeye uzanıyor ama gözleri açık, tavana bakıyor. Bir süre sonra “Uyuyamayacağım” diye fısıldıyor ve hemen ardından uyuyor.']],
    next: 'i8' },

  i8: { set: 'kuzguncuk_oda', bolum: 'Gece 03.00', mood: 'gece', on: ['feride'], lines: [
    [N, 'Saat üç. Feride’nin eli koluna değiyor; seni uyandırmak için değil, uyanık olduğunu bildiği için.'],
    [N, 'Soba küllenmiş. Uyuyanların nefesi, saatin tıkırtısı. Feride’nin saati çalışıyor; yalınınki yıllar önce durmuştu.'],
    [N, 'Pencereden yalıya bakıyorsunuz: salon, mutfak, üst kat, genç kız odası, bütün ışıklar yanıyor. Elektrik gelmiş. Ama siz hepsini söndürüp çıkmıştınız.'],
    [N, 'Salonun penceresinin önünden bir gölge geçiyor, sonra bir tane daha: biri uzun, omuzlarında palto; öbürü daha kısa ve bir şey taşıyor.'],
    [N, 'Feride’nin nefesi camı buğuluyor, eliyle siliyor, yine buğuluyor. Bir şey söylemiyor ama eli koluna yapışmış, bırakmıyor.'],
    [N, 'Bahçe yolunda farları kapalı, arka kapısı açık bir minibüs duruyor. Taşıyıcılar öğlen gelecekti, oysa saat üç.'],
    ['feride', 'Piyano. Piyanoyu alıyorlar. Gece. Şimdi. Annemin kâğıdıyla birlikte.'],
    [N, 'Gece yarısından önce Feride “kal” demişti. Şimdi aynı el koluna değiyor. Bir şey istemiyor; sadece orada olduğunu söylüyor.', 'feridenin_eli'],
    [N, 'Bahçede Kerem’in omzuna yaslanmıştın. Kerem şimdi kanepede, kolu kanepeden sarkmış uyuyor ve bir an onu uyandırmaya kıyamıyorsun.', 'keremin_omzu'],
    [N, 'Dün gece kimseyi seçmeyip Salih’in yanında beklemiştin. Bu gece de kimseyi seçmeden bir pencerenin önündesin.', 'yalniz_kaldi'],
    [N, 'Salih sandalyesinde, Kerem ağzı açık kanepede, Nermin içeride iki halının arasında; herkes bir fırtınadan sonraki o ağır uykunun içinde.'],
    [N, 'Orhan’ı sudan sen çıkarmıştın ve titreyerek ölçerim demişti. O adam bu gece buraya gelemez; bu gölgelerden biri o değil.', 'orhani_kurtardi'],
    [N, 'Orhan’ın bıçağı, pensesi, tebeşiri hepsi sende. Bu gece onun araçları olmadan, başka araçlarla gelmişler.', 'cantayi_aldi'],
    [N, 'Orhan’ı sahil güvenlik almıştı ve motor arızası demişti. Bir saat sonra salıverilmiş olmalı; bu gölgelerden biri o olabilir.', 'sahil_guvenlik']],
    ipucu: 'Gece üç, yalıda iki gölge. Tek gidersen hızlı olursun, Kerem’i uyandırırsan bir ışığın olur, Salih’i uyandırırsan bir anahtarın.',
    choices: [
      { t: 'Kimseyi uyandırma. Tek başına, sessizce git.', to: 'i8a', set: 'yaliya_yalniz', guven: { sir: +1 } },
      { t: 'Kerem’i uyandır: “Işık lazım.”', to: 'i8a', set: 'kerem_isik', guven: { kerem: +1 } },
      { t: 'Salih’i uyandır. Yalının anahtarı onda.', to: 'i8a', set: 'salih_uyandi', guven: { salih: +1 } }] },

  i8a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem?kerem_isik', 'salih?salih_uyandi'], lines: [
    [N, 'Feride’ye parmağını dudağına götürüp çıkıyorsun, ıslak taşlara basa basa duvarı aşıyorsun. Kalbin kulaklarında.', 'yaliya_yalniz'],
    [N, 'Kerem uyanıp “Ne? Ne oldu?” diyor, pencereyi görünce bembeyaz kesiliyor. Sonra telefonun fenerini yakıyor; eli titremiyor. “Işık tutarım. Benim yeteneğim.”', 'kerem_isik'],
    [N, 'Omzuna dokununca Salih gözlerini açıp pencereye bakıyor. Hiçbir şey demeden kalkıyor, şapkasını alıyor, cebinden yalının otuz yıllık anahtarını çıkarıyor.', 'salih_uyandi'],
    ['salih', 'Benim kapımdan gece girilmez. Otuz yıl girilmedi.', 'salih_uyandi'],
    [N, 'Yalının bahçesinde bir minibüs çalışıyor. Farları gözünü kamaştırıyor, sonra minibüs geri geri yokuşu tırmanıp kayboluyor.'],
    [N, 'Arkasından siyah, uzun bir araba yavaşça geçiyor. Penceresi aralanıyor: bir el, bir çakmak. Tık. Pencere kapanıyor.'],
    [N, 'Bahçe yolunun çamurunda iki sıra tekerlek izi. Minibüsün arka kapısının önünde iki çift ayakkabı izi: biri balık kılçığı, öbürü ince, düz, pahalı deri taban. Tayfun bu gece kendi ayağıyla gelmiş.'],
    [N, 'Bir haftadır karanlıkta yürümeyen, yürüten adam bu gece kendisi yürümüş; demek ki acele ediyor. Acele eden adam hata yapar, derdi Salih.'],
    [N, 'Yalının kapısı açık ve salonun ışığı yanıyor. İçeri giriyorsun.']],
    next: 'i9' },

  i9: { set: 'yali', bolum: 'Gece 03.30', mood: 'gergin', on: ['feride', 'kerem?kerem_isik', 'salih?salih_uyandi'], son: true, lines: [
    [N, 'Piyano yerinde değil; altına rulman konmuş, bir metre kapıya kaymış. Gövdesi gri battaniyelere sarılıp bantlanmış, paket gibi.'],
    [N, 'Taşıyamamışlar. Fırtına, iki adam, bir piyano, yokuşta bir minibüs; ama yarım bırakmışlar. Bir şey mi ürküttü? Sizin ışığınız mı?'],
    [N, 'Battaniyelerin üstünde krem rengi, kalın bir zarf. Üstünde zarif, eğik bir yazıyla tek kelime: Bekçi.'],
    [N, 'Zarfın içinden Tayfun Sabuncuzade’nin kartviziti çıkıyor; arkasında aynı zarif el yazısı.'],
    [N, '“Fırtına taşıyıcıları geciktirdi. Önemli değil. Mahkemenin süresi yarın akşam altıda doluyor. Saat dokuzda noter yalıda olacak; şerh kalkmış olur, sabahı beklemeye gerek yok. Piyano da benimle gelir. Siz de orada olun. Anahtarlar için. T.S.”'],
    [N, 'On dört kasım gecesi. Mahkemenin süresi akşam doluyor ve Tayfun dokuzda, elinde bir noter, bir kalem ve bir kamyonla gelecek; gece yarısına üç saat kala.'],
    [N, 'Battaniyenin bir köşesi kalkmış, biri piyanonun içine bakmış. Çekiç ve levha yerinde ama levhanın kenarına yeni bir şey sürülmüş: yağ. Biri levhayı bir sonraki denemeye hazırlamış.'],
    [N, 'Telin kesik ucunu aşağıda halkaya bağlamıştın; yukarıdaki uç burada, oluğun içinde, dokunulmamış. Ama yarın ya siz ya onlar ona dokunacak.', 'tel_baglandi'],
    [N, 'Mahzen kapısı açık ve merdivenden su sesi geliyor. Su yavaşça çekiliyor; yarın sabah mahzen yeniden mahzen olacak.'],
    ['feride', 'Bir gün erken. Annemin gecesinde. Elli beş yıl sonra aynı gece, bir adam bir kâğıt imzalatmaya geliyor. Necdet’in oğlu. Aynı gece.'],
    [N, 'Feride elini piyanonun battaniyesine koyuyor. Battaniyenin altında, tahtanın içinde, elli santim ötede annesinin kâğıdı var.'],
    [N, 'Kerem telefonun ışığını bantlara, rulmanlara, zarfa tutuyor; ışık hiç titremiyor. Bir haftada emlakçının eli bekçi eline dönmüş.', 'kerem_isik'],
    [N, 'Salih eşikte, anahtar avucunda. Piyanoya, zarfa, sana bakıyor. “Benim kapımdan gece girdiler.” Sesi kırık değil, öfkeli.', 'salih_uyandi'],
    [N, 'Fırtına gülü eğmiş ama kırmamış. Tek goncası gece boyunca tam açmış, kıpkırmızı. Kasımda, kimse beklemezken.']],
    gelecek: 'Gelecek bölüm, final: On Dört Kasım. Bir tel, bir levha, bir kâğıt. Bir noter, bir kamyon, bir çakmak. Ve elli beş yıldır her on dört kasım gecesi bu evde bir kız kayboluyor. Bu gece kimse kaybolmayacak. Ya da herkes.' }
} };
