import { N } from '../_ortak.js';

// Yirmi Bir Vuruş · Bölüm 9: "Fırtına Öncesi"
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
    [N, 'Bir şarkının son notasını kestiler. Bu sabah Boğaz da kudurmuş; lodos sabaha kadar yalının camlarını dövdü ve hâlâ dövüyor.'],
    [N, 'Deniz kahverengi, dalgalar iskelenin tahtalarını yalayıp geri çekiliyor. Martılar uçmuyor bile; çatıların kuytusuna sinmiş, tüylerini kabartmış bekliyorlar.'],
    [N, 'Salonda piyanonun kapağı açık ve kesik tel oluğun içinde kıvrılmış duruyor. Kimse dokunmamış; bir yaranın kabuğuna dokunulmaz.'],
    [N, 'Salih’in pencereden gördüğüne göre Nermin sabaha karşı, fırtınada kayıkhaneden çıkıp gülün dibine kadar gelmiş, goncanın üstüne kırmızı bir yün örtü sarıp geri dönmüş.'],
    [N, 'Kerem sabah yedide Zeynep’le adliyeye gitti. Saat on birde telefonun çalıyor: Zeynep, arkasında bir koridorun yankısı ve bir anonsun sesi.'],
    [N, 'Zeynep hızlı hızlı anlatıyor: hâkim yaşlı, dikkatli ve sıkılmış. Tayfun’un avukatı şerhin aslı yok, eski bir kayıt, kaldırılsın demiş; Zeynep bir aile tanığından ve bir bahçıvan defterinden söz edince hâkim kaşlarını kaldırmış.'],
    [N, 'Karar şu: vasiyetin aslı on dört kasım akşamına kadar mahkemeye sunulursa şerh kalır, sunulmazsa kalkar ve on beş kasım sabahı satış serbest.'],
    [N, 'Elli beş yıldır kayıp bir kâğıt için tek bir gün; bir piyanonun içinde, kesik bir telin ucunda, pirinç bir levhanın ardındaki bir kâğıt için.'],
    [N, 'Zeynep’in sesine bir haber daha ekleniyor: Nazan Hanım’ın tanıklığı dilekçeye girmiş ve hâkim adı duyunca not almış. Bir kadının kim olduğunu söylemek için dört kat inmeye hazır bir tanık var.', 'nazan_tanik'],
    [N, 'Feride’nin müvekkil olduğu dosya bugün hâkimin önündeydi. Bunu duyunca yüzünü avuçlarına gömüyor; annesinin adı elli beş yıl sonra bir mahkeme salonunda okundu.', 'vekil_feride'],
    [N, 'Bir bekçinin sözleşmesi bir mahkeme dosyasında. Zeynep gülerek anlatıyor: hâkim maddeyi iki kez okumuş, Kerem’e bakmış, sonra yine maddeye.', 'vekil_sen'],
    [N, 'Nermin’in adı dilekçede yazılı; kâğıtta ölü bir kadının avukatı var. Hâkim “Müvekkiliniz nerede?” diye sorunca Zeynep “Yolda” demiş. Otuz yıldır yolda.', 'vekil_nermin'],
    [N, 'Telefon kapanmadan bir mesaj düşüyor. Tayfun: “Piyanonun alıcısı acele ediyor. Taşıyıcılar yarın, on dört kasım, öğlen. Lütfen salonu boşaltın. T.S.”'],
    [N, 'Mesajın sonuna bir teşekkür bile eklememiş. Yarın öğlen piyano gidiyor, yarın akşam kâğıdın süresi doluyor ve yarın gece on dört kasım; bu evin bütün kızlarının kaybolduğu gece.'],
    [N, 'Feride piyanonun taburesinde kesik tele bakıyor. Camda yağmur var ve yüzünde yağmurun gölgesi geziniyor.']],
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
    [N, 'Yağmurluğunu giyip çantanda bir haftanın bütün kâğıtlarıyla vapura koşuyorsun. Kadıköy iskelesinde Zeynep bir şemsiyenin altında bekliyor ve her kâğıdı bir kuyumcu gibi tek tek ışığa tutuyor.', 'zeynebe_kostu'],
    [N, 'Zeynep’in yüzü değişiyor: “Bunlar yetmez. Ama bunlarla birlikte o kâğıt gelirse, hiçbir şey yetmezlik etmez.” Seni yağmurun içinde bırakıp adliyeye koşuyor ve dönüş vapurunda dalgalar camlara vuruyor.', 'zeynebe_kostu'],
    [N, 'Öğleden sonra Salih yağmurluğu ve şapkasıyla, ama bastonsuz kulübesinden çıkıyor; doktorun yasaklarını kulübede bırakmış. Salona girip piyanoya bakıyor.'],
    ['salih', 'Kesmişler. Babamın teli. Babam onu Leman Hanım için çekmişti. Sonra ben Nermin için onardım. Şimdi kesmişler. Kim keser bir teli? Bir telin ne suçu var?']],
    next: 'i2' },

  i2: { set: 'yali', mood: 'yagmur', on: ['salih', 'feride'], lines: [
    [N, 'Salih gözlüğünü takıp piyanonun içine eğiliyor, Feride feneri tutuyor. Parmakları çekicin altında, telin geçtiği olukta, pirinç levhanın kenarında dolaşıyor.'],
    ['salih', 'Bu levhayı ben hiç fark etmemiştim. Otuz yıl. Teli her yıl yağladım, bir kere bile altına bakmadım. Babam bakmış mı? Bakmamış. Bakmamak bu ailenin işi.'],
    [N, 'Levhanın kenarında Orhan’ın maket bıçağının çizikleri var. Levha yerinde ama kenarları parlamış; biri zorlamış, levha direnmiş.'],
    [N, 'Salih parmağını levhanın arkasına sokamıyor, ama hemen altında, ahşabın içinde, telin geçtiği yerden çıkıp levhanın arkasına giren ince, pirinç bir yay görüyor.'],
    ['salih', 'Bakın. Tel çekilince çekiç kalkar. Çekiç kalkarken bu yayı da çeker. Yay çekilince levha... levha kayar. Belki. Bir kere. Ancak tel çekilirse. Tel de ancak aşağıdan çekilirse.'],
    ['salih', 'Yukarıdan çekmeye kalkarsan yay ters döner. Levha kilitlenir. Hırsız da yukarıdan denemiş. Kilitlemiş. Şimdi ancak doğru yerden, doğru ağırlıkla, aşağıdan.'],
    [N, 'Nermin’in sözü geliyor aklına: kâğıdı alacak olan yukarıdaki değil, aşağıdaki kız olmalı.', 'piyano_tahmin'],
    ['feride', 'Peki tel kesik. Aşağıdan nasıl çekeceğiz?'],
    ['salih', 'Bağlarız. Aşağıdan bir el, yukarıdan bir el. Aynı anda. Telin iki ucunu düğümleriz. Halıcı düğümüyle. Nermin bilir. O düğüm çözülmez.'],
    [N, 'Yukarıda bir el, aşağıda bir el, bir telin iki ucu. İki kuzen, ya da bir kuzen ve bir bekçi, ya da bir bahçıvanın oğlu ve otuz yıl onun tepsisini bekleyen kadın.'],
    [N, 'Salonun camlarında yağmur var ve bahçede gül ağacı rüzgârda eğiliyor. Tek goncası yarı açık, kıpkırmızı; her rüzgârda bir yaprağı titriyor ama kopmuyor.']],
    ipucu: 'Tel kesik, levha kilitli. Salih’le bir plan yaparsan bir yol, zorlarsan bir risk, şarkıyı çaldırırsan bir ses kazanırsın.',
    choices: [
      { t: '“Planı yapalım Salih Usta. Kim nerede, ne zaman çekecek.”', to: 'i2a', set: 'teli_onar', guven: { salih: +1 } },
      { t: 'Bıçağı al. Levhayı bir kez de sen dene.', to: 'i2a', set: 'piyanoyu_zorla' },
      { t: '“Feride, şarkıyı çal. Levhanın arkasını dinleyelim.”', to: 'i2a', set: 'sarkiyi_dinle', guven: { feride: +1 } }] },

  i2a: { set: 'yali', mood: 'yagmur', on: ['salih', 'feride'], lines: [
    [N, 'Salih bir kâğıda büyük harflerle, yamuk çizgilerle çiziyor: mahzen, delik, tel, piyano ve aşağıdan yukarı bir ok. Yanına iki çöp adam ekliyor; birinin altına N, ötekinin altına bir soru işareti.', 'teli_onar'],
    ['salih', 'Aşağıda Nermin. Yukarıda biri. Telin iki ucunu bir saat içinde düğümlemek lazım. Sonra Nermin çeker. Yirmi bir vuruştan sonra. Her gece çektiği gibi. Ağırlığını bilir.', 'teli_onar'],
    [N, 'Bıçağın ucunu levhanın kenarına sokuyorsun ama levha kımıldamıyor. Bir kez daha deneyince içeriden bir tık geliyor, bir yay biraz daha geriliyor ve Salih elini bileğine koyuyor.', 'piyanoyu_zorla'],
    ['salih', 'Yapma. Duydun mu o sesi? Her zorlamada biraz daha kilitleniyor. Babam derdi ki kapıyı zorlayan bir daha açamaz. Bu kapıyı da zorlama.', 'piyanoyu_zorla'],
    [N, 'Bıçağı bırakıyorsun. Levhanın kenarında, Orhan’ınkilerin yanında yeni bir çizik var, seninki; bir an kendini onun yerinde, elinde bıçakla bir kızın kâğıdının önünde görüyorsun.', 'piyanoyu_zorla'],
    [N, 'Feride tabureye oturup şarkıyı çalıyor; lodosun gürültüsünde basit, eski, çocukça bir şarkı. Salih’le sen kulaklarınızı tellere dayamış, piyanonun içine eğilmişsiniz.', 'sarkiyi_dinle'],
    [N, 'Son notada Feride sessiz tuşa basıyor ve ses gelmiyor. Ama levhanın arkasından bir şey duyuluyor: bir yayın titremesi ve arkasında, çok hafif, katlanmış bir şeyin kıpırdaması.', 'sarkiyi_dinle'],
    ['feride', 'Bir şey var. Duydum. Annem şarkıyı orada bitirmiş. Bitmesin diye. Ben her gece çaldım, her gece oraya kadar geldim. Elli santim ötede bir kâğıt.', 'sarkiyi_dinle'],
    [N, 'Salih levhaya bir kez daha, sonra Feride’ye bakıyor. “Annen bu levhayı ben doğmadan yerleştirdi” diyor, “benim babam teli bağladı, senin annen kâğıdı koydu. İki ailenin işi; yarın da iki aile çözecek.”'],
    [N, 'Feride bir şey söylemeden sararmış, eski tuşlara bakıyor; otuz yıldır her gece bir pencerenin ardından dinlediği tuşlar.'],
    [N, 'Kapı çalıyor ve sırılsıklam Kerem giriyor; elinde üstüne poşet geçirilmiş bir dosya, saçlarından su damlıyor.'],
    ['kerem', 'Liman başkanlığı. Fırtına uyarısı. Gece büyüyecek. Bir de... Orhan’ın teknesi bu sabah Çengelköy’den çıkmış. Fırtınada. Kim fırtınada tekneye biner?']],
    next: 'i3' },

  i3: { set: 'iskele', bolum: 'Fırtına', mood: 'yagmur', on: ['salih', 'kerem', 'orhan'], lines: [
    [N, 'Akşamüstü fırtına büyüyor. İskeleye iniyorsun; Kerem arkanda, Salih kayıkhanenin kapısında. Dalgalar iskelenin tahtalarının üstünden aşıyor ve yağmur yatay yağıyor.'],
    [N, 'Tahtalar ayaklarının altında kayıyor, tutunduğun direk titriyor. Bu iskele elli yıl önce bir kızın kayığa bindiği, otuz yıl önce bir başkası için denize bakılsın diye boş bırakıldığı iskele; bu akşam da bir fırtınanın.'],
    [N, 'Deniz duvarının dibinde, kayaların arasında, arkasında TERAS yazan beyaz bir tekne var. Motoru çalışıyor ama dalgalar onu kayalara itiyor ve biri baş tarafta, bir halatı duvardaki demir halkaya bağlamaya çalışıyor.'],
    [N, 'Lacivert yağmurluk, kapüşon. Dalgalar teknenin burnunu kaldırıp indirirken adam halatı bir kez, iki kez kaçırıyor, sonra elindeki fenerle duvardaki deliğin ağzına uzanıyor.'],
    [N, 'Ötekilerden büyük bir dalga tekneyi yan yatırıyor. Adam tutunacak bir şey arıyor, bulamıyor; bir an havada, sonra suda.'],
    [N, 'Tekne yan yatmış, kayalara sürtünüyor ve motor susuyor. Suyun içinde lacivert bir yağmurluk, bir kol, bir baş; bağırıyor ama rüzgâr sesini alıp götürüyor.'],
    ['salih', 'Halat! Kayıkhanede halat var! Kerem, koş!'],
    [N, 'Kerem kayıkhaneye koşuyor; ayakkabıları kayıyor, düşüyor, kalkıyor. Sen iskelenin ucundasın ve adam kayalarla iskelenin arasında, bir kulaç, iki kulaç ötede.'],
    [N, 'Teknenin içinden sarı, su geçirmez bir çanta kayıp denize düşüyor ve bir dalganın üstünde sana doğru yüzüyor.'],
    [N, 'Dehlizde “Orhan Bey?” diye çağırdığında dönmüştü. Şimdi başı dalgaların arasında; bu adamı tanıyorsun, o da seni tanıyor.', 'adini_seslendi']],
    ipucu: 'Bir adam suda, bir çanta suyun üstünde. İkisine birden uzanamazsın. Ya da uzanmayı başkasına bırakırsın.',
    choices: [
      { t: 'İskelenin ucundan uzan. Orhan’ın elini yakala.', to: 'i3a', set: 'orhani_kurtardi', guven: { salih: +1 } },
      { t: 'Kerem halatla Orhan’a yetişsin. Sen sarı çantayı yakala.', to: 'i3a', set: 'cantayi_aldi', guven: { sir: +1 } },
      { t: 'Sahil güvenliği ara. Yerini söyle. Halatı Kerem’le birlikte at.', to: 'i3a', set: 'sahil_guvenlik', guven: { kerem: +1 } }] },

  i3a: { set: 'iskele', mood: 'yagmur', on: ['salih', 'kerem', 'orhan'], lines: [
    [N, 'İskelenin ıslak, soğuk tahtalarına yüzüstü yatıp kolunu suya uzatıyorsun. Orhan’ın eli bir kez kayıyor, ikincisinde parmakların bileğini buluyor ve sıkıca kavrıyorsun.', 'orhani_kurtardi'],
    [N, 'Kerem halatı getiriyor ve Salih’in bağırarak verdiği tarifle halatı Orhan’ın koluna doluyorsunuz. Üçünüz birlikte çekiyorsunuz ve Orhan iskelenin tahtalarına bir balık gibi düşüyor.', 'orhani_kurtardi'],
    [N, 'Orhan nefes nefese; kapüşonu düşmüş, saçları alnına yapışmış ve yüzünde hiç gülümseme yok. Sana uzun uzun bakıyor.', 'orhani_kurtardi'],
    ['orhan', 'Neden? Neden çektin beni? Ben senin... Ben sizin evinize... Neden?', 'orhani_kurtardi'],
    ['orhan', 'Tayfun Bey kâğıdı bul dedi. Yalnızca bul dedi. Sonra delik aç dedi. Sonra zarfı kes dedi. Sonra o kadının evine... Ben mimarım. Ben ölçerim. Neden ben bunları...', 'orhani_kurtardi'],
    [N, 'Cümlesini bitiremeden titremeye başlıyor. Salih kulübeden getirdiği battaniyeyi omzuna atıyor ve Orhan iskelenin tahtasında battaniyeye sarınıp kimseye bakmadan oturuyor.', 'orhani_kurtardi'],
    [N, 'Kerem halatı bir kez ıskalıyor, ikincisinde Orhan yakalıyor ve Kerem’le Salih çekmeye başlıyor. Sen dalganın üstündeki sarı çantaya uzanıyorsun ve parmakların kayışını buluyor.', 'cantayi_aldi'],
    [N, 'Ağır, su geçirmez çantanın fermuarını açıyorsun: bir maket bıçağı, bir pense, mavi bir tebeşir kutusu ve ince uçlu siyah bir kalem.', 'cantayi_aldi'],
    [N, 'Bir de plastik bir dosyada kuru, katlanmış bir avuç eski fotoğraf: L. 1969, Çengelköy iskelesinde genç bir kadın; Feride’nin evinden çalınanlar. Altlarında sararmış küçük bir kâğıt: “Bir hafta, dedin. Bugün sekizinci gün.”', 'cantayi_aldi'],
    [N, 'Kerem’in yanında öksüren Orhan çantayı senin elinde görünce yüzü değişiyor. Bir şey söylemiyor; söyleyecek bir şey kalmamış.', 'cantayi_aldi'],
    [N, 'Telefonda sahil güvenliğe yeri bağırarak tarif ediyorsun ve rüzgâr kelimeleri koparıyor. Kerem’le halatı birlikte atıyorsunuz, Orhan yakalıyor, çekiyorsunuz.', 'sahil_guvenlik'],
    [N, 'On beş dakika sonra ışıklar ve düdükle turuncu bir bot geliyor. İki görevli Orhan’ı battaniyeye sarıp bota alıyor ve TERAS’ı yedeğe bağlıyor.', 'sahil_guvenlik'],
    [N, 'Bot uzaklaşırken Orhan’ın sesi rüzgârda bir an duyuluyor: “Motor arızası” diyor görevliye, “motor arızası.” Tıpkı bir ay önceki kayıtlardaki gibi.', 'sahil_guvenlik'],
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
    [N, 'Yalının içi karanlık, elektrik gitmiş. Salonun pencerelerinden fırtınanın gri ışığı giriyor; piyano bir gölge, kanepe bir gölge, mahzen kapısının yeşili simsiyah.'],
    [N, 'Mahzenin merdiveninden aşağı bakınca fenerin ışığında fıçıların dibine kadar yükselmiş kahverengi, köpüklü, tuzlu bir su görüyorsun. Her dalgada bir karış daha yükseliyor.'],
    [N, 'Dehlizin ağzından su fışkırıyor; deniz otuz yıllık yolunu tersine yürüyor. Nermin’in odasının kapısı aralık ve içeriden kirkitin değil, bir şeyin suya düşüşünün sesi geliyor.'],
    [N, 'Nermin kapıda beliriyor; su dizlerine kadar, elinde bir yığın defter, kucağında kırmızı bir yumak ve yüzü bembeyaz.'],
    ['nermin', 'Otuz yıl. Bu oda bir kere su almadı. Bir kere. Biri denizin yolunu açtı. Deniz de geldi.'],
    [N, 'Dehlizde su daha derin ve daha hızlı; kayıkhaneye o yoldan gidilmez. Tek yol yukarı, merdiven.'],
    [N, 'Merdiven, ve üç basamak sonra salon. Ama ikinci basamakla dördüncünün arasında bir basamak var.'],
    [N, 'Su Nermin’in beline çıkmak üzere. Birinci basamağa, ikinciye çıkıyor ve üçüncünün önünde, defterleri göğsüne bastırmış, suyun içinde donup kalıyor.'],
    [N, 'Alacakaranlıkta gül ağacına senin elini tutarak yürümüştü. Bu gece de eli elinin içinde olsun istiyor; gözleri ellerine bakıyor.', 'alacakaranlik'],
    [N, 'Alacakaranlıkta gül ağacına gözleri kapalı, kendi başına yürümüştü. Bu gece de gözlerini kapatıyor, ama ayağı kalkmıyor.', 'kendi_basina'],
    [N, 'Feride şarkıyı çalmıştı ve Nermin şarkının içinden ışığa yürümüştü. Bu gece salonun kapısından Feride’nin sesi geliyor; şarkıyı piyanoyla değil, kendi sesiyle söylüyor.', 'sarki_calindi'],
    [N, 'Bileklerinizde söz düğümü var. Bir hafta, demişti; bugün yedinci gün değil, altıncı. Bir gün erken.', 'nermine_soz'],
    ['nermin', 'Babamın eli. Burada. Kolumda. Hissediyorum. Biliyorum yok. Ama var.'],
    ['salih', 'Nermin. Su yükseliyor. Babanın eli yok. Benim elim var. Onun eli var.']],
    ipucu: 'Su yükseliyor ve Nermin üçüncü basamağın önünde. Onu taşırsan basamak yine atlanır, elini tutarsan basamağa birlikte basarsınız, dehlizi denersen deniz karar verir.',
    choices: [
      { t: 'Onu kucakla. Taşı. Üçüncüyü atla.', to: 'i4a', set: 'tasidi', guven: { salih: +1 } },
      { t: 'Elini tut: “Benim elim. Bas. Birlikte.”', to: 'i4a', set: 'elini_tuttu', guven: { iz: +1 } },
      { t: '“Dehlizden. Su bizi kayıkhaneye çıkarır.”', to: 'i4a', set: 'dehlizden' }] },

  i4a: { set: 'mahzen', mood: 'yagmur', on: ['nermin', 'salih'], lines: [
    [N, 'Nermin’i kucaklıyorsun ve bir kadının değil, bir kuşun ağırlığı kadar hafif. Defterleri göğsüne bastırmış, gözlerini kapatmış; sen üçüncüyü atlıyor, dördüncüye basıyorsun ve salondasınız.', 'tasidi'],
    [N, 'Nermin salonun parkesine iniyor ve gözlerini açıyor: yukarıda, gece, salonda, merdivenden çıkarak, ama üçüncüye basmadan. Bir kaçış mı bir kurtuluş mu, kendisi de bilmiyor.', 'tasidi'],
    ['nermin', 'Taşıdın. Otuz yıl Salih’in tepsisi indi. Bu gece ben çıktım. Bir tepsi gibi. Sağ ol. Ama basmadım. Bunu bil.', 'tasidi'],
    [N, 'Elini uzatıyorsun. Nermin suyun içinde, üçüncü basamağın önünde bakıyor ve soğuk, ıslak, titreyen elini elinin içine koyuyor.', 'elini_tuttu'],
    [N, 'Ayağını kaldırıyor ve bir gece önceki gibi basamağın üstünde asılı kalıyor. Sonra elin elini sıkıyor; kolunu değil, elini.', 'elini_tuttu'],
    [N, 'Ayak bütün ağırlığıyla tahtaya iniyor ve aşağıda, suyun içinde zil çalıyor. Tıng. Boğuk, ıslak, ama çalıyor.', 'elini_tuttu'],
    [N, 'Nermin üçüncü basamakta duruyor; bir saniye, iki. Sonra sesli ağlıyor, otuz yıllık bir sesle, ve dördüncüye, beşinciye basıp salona çıkıyor.', 'elini_tuttu'],
    ['nermin', 'Bastım. Zil çaldı. Geldiğimi söyledim. Halam öyle yazmış. Basarsan geldiğini söylersin. Geldim.', 'elini_tuttu'],
    [N, 'Nermin başını sallayıp dehlize dönüyor; su göğsüne çıkmış. Salih bağırıyor, sen arkasından dalıyorsun ve karanlık, soğuk, tuzlu suyun içinde bir dalga sizi itiyor, bir dalga çekiyor.', 'dehlizden'],
    [N, 'Kayıkhaneye çıktığınızda beyaz kayık rıhtımda sallanıyor ve Salih’in hazırladığı iki kat halat tutmuş; kayık hazır. Ama Nermin kayığa binmiyor, rıhtımın taşına oturup öksürüyor.', 'dehlizden'],
    ['nermin', 'Deniz beni geri getirdi. Otuz yıl çıktığım yoldan. Kaçmama izin vermedi. Garip. Deniz bile kapıyı tutuyor.', 'dehlizden'],
    [N, 'Salih merdivenin başında elini göğsüne bastırmış, soluyor. Gözleri dolu dolu Nermin’e bakıyor ve bir şey söylemeden başını sallıyor.']],
    next: 'i5' },

  i5: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Odada su dizlere çıkmış; soba sönmüş, buhar tütüyor. Lavanta demetleri tavanda henüz ıslanmamış, tezgâhın ayakları suya gömülmüş.'],
    [N, 'Bir kere daha inebilirsin, belki iki. Su her dakika bir parmak yükseliyor ve kucağında yalnızca tek bir şey taşıyabilirsin.'],
    [N, 'Raflarda otuz yılın defterleri, her birinin sırtında bir rakam. Alt raflar suya değmek üzere: bin dokuz yüz doksan altı, doksan yedi, doksan sekiz.'],
    [N, 'Tezgâhtaki yarım halıda merdiven, fenerli figür ve şapkalı gölge var. Son iki günde bir şey daha eklenmiş: merdivenin başında, figürün yanında, elinde bir kâğıt tutan uzun saçlı bir kadın.'],
    [N, 'Duvarın içinde, deliğin ağzında telin kesik ucu duruyor. Su yükselince tel gevşeyip deliğe kayacak, belki kopacak; o tel olmadan yarın kâğıt da yok.'],
    [N, 'Nermin merdivenin başında, salonun kapısında, bir battaniyeye sarınmış, ıslak ve titreyerek sana bakıyor. Bir şey istiyor ama söylemiyor; gözleri odanın içinde gezip duruyor.'],
    [N, 'Halasının mavi defteri bu tezgâhın üstündeydi ve şimdi Nermin’in kucağında; ıslanmamış.', '!feride_gizli'],
    [N, 'Halasının mavi defteri bir hırsızın elinde. Nermin’in elinde yalnızca kendi defterlerinden birkaç tane var.', 'feride_gizli']],
    ipucu: 'Bir kez inebilirsin. Otuz yılı kurtarırsan bir geçmiş, yarım halıyı kurtarırsan bir yüz, teli kurtarırsan bir yarın kalır.',
    choices: [
      { t: 'Defterleri kucakla. Otuz yıl.', to: 'i5a', set: 'defterler_kurtuldu', guven: { iz: +1 } },
      { t: 'Yarım halıyı tezgâhtan kes, yukarı taşı.', to: 'i5a', set: 'hali_kurtuldu', guven: { feride: +1 } },
      { t: 'Telin kesik ucunu duvardaki halkaya sıkıca bağla.', to: 'i5a', set: 'tel_baglandi', guven: { salih: +1 } }] },

  i5a: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Defterleri yığın yığın kucağına diziyorsun ve su kollarına değiyor. Merdiveni çıkarken üçüncüyü atlamayı unutup tahtaya basıyorsun; aşağıda zil boğuk çalıyor, kimse duymuyor, ama sen duyuyorsun.', 'defterler_kurtuldu'],
    [N, 'Salonun halısının üstüne otuz yıl dizilmiş. Nermin defterlerin yanına diz çöküp sırtlarına dokunuyor: bin dokuz yüz doksan altı, ilki, kurtulmuş.', 'defterler_kurtuldu'],
    [N, 'Bıçağı tezgâhın çözgüsüne vuruyorsun ve iplikler bir müzik aleti gibi tek tek kopuyor. Islak ucu ağır halı elinde kalıyor ve merdiveni çıkarken saçakları üçüncü basamağı süpürüyor.', 'hali_kurtuldu'],
    [N, 'Salonda halıyı açınca Feride merdivenin başındaki uzun saçlı kadına, kendi yüzüne bakıyor. Nermin onu son iki günde, elinde bir kâğıtla dokumuş.', 'hali_kurtuldu'],
    [N, 'Suyun içinde, deliğin ağzında, ıslak ve kaygan kesik teli buluyorsun. Onu duvardaki S.H. halkasına bir kez, iki kez dolayıp Nermin’in öğrettiği halıcı düğümüyle bağlıyorsun.', 'tel_baglandi'],
    [N, 'Düğüm tutuyor; su telin üstünden geçiyor ama tel kımıldamıyor. Yarın su çekilince tel orada olacak ve aşağıdan bir el onu çekebilecek.', 'tel_baglandi'],
    [N, 'Ya defterler aşağıda kalıyor ya halı. Seçim böyle bir şey; birini kurtarırken öbürünü suya bırakırsın.'],
    [N, 'Mahzenin merdiveninden son kez aşağı bakıyorsun: su tezgâhın ayaklarını yutmuş, sobanın yarısına çıkmış, tavandaki lavanta demetleri kuru kuru sallanıyor. Otuz yıllık bir oda bir gecede bir sarnıca dönüyor.'],
    [N, 'Nermin salonun penceresinden bahçeye bakıyor: yağmur, rüzgârda eğilen gül ağacı ve dalgalarla açılıp kapanan kayıkhane kapısı.'],
    ['salih', 'Bu gece burada kalınmaz. Yalı ayakta kalır, bin fırtına gördü. Ama elektrik gider. Su sabaha kadar mahzende kalır. Feride Hanım’ın evine. Herkes.']],
    next: 'i5b' },

  i5b: { set: 'yali', bolum: 'Üst kat', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Çıkmadan önce Nermin yalının asıl merdivenine, üst kata çıkan geniş, ahşap, halı kaplı merdivene bakıyor. Otuz yıl o merdivene de basmadı.'],
    ['nermin', 'Odama. Bir dakika. Yalnızca bir dakika.'],
    [N, 'Geceleri kayıkhaneden çıkıp odasına mutfaktan, arka merdivenden gittiğini söylemişti. Bu merdivenden değil; bu merdiven babasının merdiveni.'],
    [N, 'Nermin basamakları sayıyor: bir, iki, üç. Üçüncüde duraksamıyor, çünkü bu basamak o basamak değil, ama ayağı yine de bir an havada kalıyor. Sonra basıyor; dört, beş.'],
    [N, 'Genç kız odası, ilk akşam omzunla ittiğin kapı: yatak toplu, duvarda Kasım 1996 takvimi, tuvalet masasının önünde tozsuz tabure.'],
    [N, 'Nermin tabureye oturup aynaya bakıyor. Otuz yıl her gece karanlıkta bu taburede oturmuş ve kendi yüzüne değil, yüzünün olduğu yere bakmış.'],
    [N, 'Aynanın önündeki saç fırçasının dişlerinde ilk akşam gördüğün bembeyaz teller var. Şimdi sahibi fırçayı alıp ıslak saçlarını bir annenin kızının saçını taradığı gibi yavaşça tarıyor.'],
    [N, 'Komodindeki şiir kitabını açınca kupür kayıp düşüyor. Nermin kâğıdı alıp arkasını çeviriyor: Aramayın.'],
    ['nermin', 'Bunu ben yazdım. Bu ay başında. Kâğıtlar, gaiplik kararı. Herkes beni bir kez daha arayacak sandım. Sonra kimse aramadı. Yalnızca sen geldin. Aramadın da. Buldun.'],
    [N, 'İlk akşam bu kupürü bulup kalem izinin ne kadar parlak olduğunu fark etmiştin; otuz yıllık değil, bu ayın kelimesiydi. Şimdi elinde onu yazana bakıyorsun.', 'oda_bakti'],
    [N, 'Nermin kupürü kitabın arasına koyup kitabı kapatıyor, fırçayı bırakıyor ve aynaya son bir kez bakıyor. Bu kez ışık yanık ve kendi yüzünü görüyor.'],
    ['nermin', 'Yaşlanmışım. Hiç bilmiyordum. Halam elli beş yıl önce on yedi yaşındaydı. Ben bu gece kırk dokuz. İkimiz de bu odada kaldık. Ama ben yaşlandım. Bu iyi bir şey, değil mi? Yaşlanmak.']],
    next: 'i6' },

  i6: { set: 'kuzguncuk_oda', bolum: 'Feride’nin evi', mood: 'yagmur', on: ['nermin', 'feride', 'salih'], lines: [
    [N, 'Bahçe duvarını yağmurun altında geçiyorsunuz: önde elinde fenerle Salih, arkasında battaniyeye sarınmış, yalınayak Nermin, kolunda Feride ve en arkada sen.'],
    [N, 'Nermin otuz yıl öbür yanına geçmediği bahçe duvarının önünde duruyor. Feride elini uzatıyor, Nermin duvarın üstüne bir çocuk gibi tırmanıp öbür tarafa iniyor ve yağmurun içinde gülüyor.'],
    [N, 'Feride’nin bahçesinde Nermin çimenin üstünde bir an duruyor; ayaklarının altında otuz yıl bir duvarın öbür yanında kalmış başka bir toprak var. Eğilip bir avuç alıyor, kokluyor, bırakıyor.'],
    [N, 'Feride’nin evi hâlâ dağınık; sözlükler yerde, aynada mavi daire. Ama soba yanıyor, elektrik var ve Kerem kapıda, nereden bulduğunu kimsenin sormadığı havlularla bekliyor.'],
    [N, 'Salih eşikte durup şapkasını çıkarıyor; otuz yıl bu kapının önünden geçmiş, bir kere girmemiş. Feride “Buyur Salih Usta” deyince Salih kendi kendine “Leman Hanım’ın evi” diyor ve giriyor.'],
    [N, 'Nermin bir adım atıp duruyor. Yerde, halının üstünde kendi halısı var: N düğümlü, merdivenli, beyaz basamaklı; yedi yıl önce Hamdi’nin dükkânından çıkıp bu eve gelmiş.'],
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
    [N, 'Halıların başında Nermin, Feride ve sen oturuyorsunuz; Salih bir sandalye çekiyor, Kerem kapıdan bakıyor. Feride annesini anlatıyor: bayramsız bayramları, dalgalı karneleri, kırmızı kurdeleyi.', 'leman_anildi'],
    [N, 'Nermin halasını, ters çevrilmiş çerçeveyi, Necdet amcanın hiç anmadığı adı, annesinin “halandan öğrendim” dediği lavantayı anlatıyor. Salih de babasını: yedi gece, bir eğe, bir kayık.', 'leman_anildi'],
    [N, 'Kerem kapıdan içeri bir adım atıyor, sonra bir adım daha ve sonunda halının kenarına, Salih’in sandalyesinin yanına oturuyor. Kimse ona bir şey sormuyor; bir aile, bir yabancıyı sormadan aralarına alıyor.', 'leman_anildi'],
    [N, 'Lodosun ortasında, elli beş yıl sonra, bir kadın dört ağızdan bir odada yeniden doğuyor. Kimse ağlamıyor, herkes anlatıyor.', 'leman_anildi'],
    [N, 'Mutfakta Feride titreyen elleriyle çay demliyor ve bardakları sıraya diziyor: altı, sonra bir tane daha, yedi. Sayıyor ve yine yedi koyuyor.', 'mutfak_feride'],
    ['feride', 'Yedi. Bir annem için. Alışkanlık. Annem hep bir fazla bardak koyardı. Ben sanırdım misafir için. Hiç misafir gelmezdi.', 'mutfak_feride'],
    [N, 'Feride arkasında fokurdayan çaydanlıkla sana dönüyor; yüzü yüzüne çok yakın. Fırtına elektriği oynatıyor ve mutfağın lambası titriyor.', 'mutfak_feride'],
    ['feride', 'Yarın her şey bitecek. Ya da başlayacak. Ben bu gece, bu mutfakta, bir şey söylemek istiyorum. Yarın söyleyemeyebilirim. Kal. Bu bir haftanın değil. Kal.', 'mutfak_feride'],
    [N, 'Lamba bir saniyeliğine sönüyor ve karanlıkta Feride’nin alnı alnına değiyor. Lamba yandığında Feride geri çekilmiş, çaydanlığı alıyor ve burnunu kırıştırarak gülümsüyor.', 'mutfak_feride'],
    [N, 'Feride’nin evinin kapı önündeki dar, ahşap merdivende Kerem üçüncü basamakta oturuyor. Sen yanına, ikinciye oturuyorsun ve merdiven gıcırdıyor.', 'merdiven_kerem'],
    ['kerem', 'Üçüncü basamak. Bilerek oturdum. Bir haftadır her merdivenin üçüncüsünü atlıyorum. Bu gece oturmak istedim. Bakalım ne olacak. Olmadı. Bir şey olmadı.', 'merdiven_kerem'],
    ['kerem', 'Yarın sonra ne yapacaksın? Annem soruyor. Ben de soruyorum. Annem sormamı istedi. Ben de istiyorum. Yani... sen gidersen ben bu mahallenin bütün evlerini satarım, hiçbirinde senin olmadığın.', 'merdiven_kerem'],
    [N, 'Kerem’in ağır, sıcak, ıslak başı omzuna yaslanıyor. İçeriden gülüşler geliyor ama ne o kımıldıyor ne sen.', 'merdiven_kerem'],
    [N, 'Bir gece terasta Feride’yle alın alına durmuştun. Bu gece onun evinde, ailesinin ortasındasın; Feride bunu hiç söylemiyor, ama her geçişinde elini omzunda bir an tutuyor.', 'feride_teras'],
    [N, 'Bir gece Kerem’le piyanonun taburesinde oturmuştun. Bu gece Kerem kapının yanında havlularla duruyor ve göz göze gelince bir piyano notası kadar kısa gülümsüyor.', 'kerem_piyano']],
    next: 'i7' },

  i7: { set: 'kuzguncuk_oda', bolum: 'Gece', mood: 'yagmur', on: ['nermin', 'feride', 'salih', 'kerem'], lines: [
    [N, 'Gece yarısına bir saat var. Yağmur hafifledi, lodos dönüyor ve bahçeden oluklardan, kayıkhanenin kapısından, ağaçlardan düşen damlaların sesleri geliyor.'],
    [N, 'Masada Salih’in çizdiği plan duruyor: mahzen, tel, piyano ve aşağıdan yukarı bir ok. Herkes etrafına toplanmış; bir savaş haritası gibi, ya da bir halı deseni.'],
    ['salih', 'Yarın on dört kasım. Elli beş yıl. Otuz yıl. Öğlen taşıyıcılar gelecek. Akşam mahkemenin süresi bitecek. Bir gün. Teli bağlarız, Nermin çeker, levha açılır. Bir kere. Ne zaman?'],
    ['nermin', 'Gece yarısı. Yirmi bir vuruştan sonra. Her gece çektiğim saatte. Elim o saati bilir. Başka saatte çekersem elim yanılır.'],
    ['feride', 'Gece yarısı çok geç. Mahkemenin süresi akşam bitiyor. Zeynep kâğıdı akşam altıya kadar istiyor. Gün batarken. Alacakaranlıkta.'],
    ['kerem', 'Ya taşıyıcılar? Öğlen gelirlerse? Sabah. Sabah yapmalıyız. Piyano gitmeden.'],
    [N, 'Nermin plan kâğıdının kenarına küçük bir dalga çiziyor, yanına bir L, sonra bir N, ve kalemi Feride’ye uzatıyor. Feride bir F çizince kâğıt bir an bir aile ağacına dönüyor.'],
    [N, 'Üç saat, üç ses: bir gece, bir akşam, bir sabah. Hepsi haklı, hepsi bir şeyi riske atıyor ve herkes sana bakıyor.'],
    [N, 'Zeynep’in müvekkili Nermin’di: bir vekâlet ve gün batımında gelecek bir noter. Alacakaranlık, yani Feride’nin saati.', 'vekil_nermin'],
    [N, 'Salih’e kayığı hazırlamasını söylemiştin ve kayık hazır; hangi saatte ne olursa olsun, kayıkhanenin rıhtımında bir kayık bekliyor.', 'kayik_hazir'],
    [N, 'Salih’e kimsenin kaçmayacağını, kapının açılacağını söylemiştin. Şimdi sana o sözü hatırlatarak bakıyor.', 'kacis_yok'],
    [N, 'Kararı Nermin’e bırakmıştın ve Nermin bu gece bir saat söyledi. Ama gözleri sende; hiç karar vermemiş biri gibi değil, bir kere de kararı başkasına bırakmak isteyen biri gibi.', 'nermin_karar']],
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
    [N, 'Saat bire doğru herkes bir köşeye dağılıyor: Nermin Feride’nin yatağında, iki halının arasında; Salih sobanın başında, sandalyede; Kerem kanepede, ayakları dışarıda; Feride pencerede, sen de yanında.'],
    [N, 'Yağmur durmuş, bulutlar açılıyor ve Boğaz’ın üstünde bir yıldız beliriyor. Feride otuz yıldır baktığı gibi yalıya bakıyor, sonra sana.']],
    next: 'i7b' },

  i7b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['kerem', 'feride'], lines: [
    [N, 'Gece yarısını yirmi geçe Kerem’in telefonu titriyor. Kerem uykulu uykulu kanepeden doğruluyor; arayan Zeynep, bu saatte.'],
    [N, 'Kerem bir şey söylemeden dinliyor ve yüzü önce şaşkın, sonra gergin oluyor, sonra içinde küçük bir umut parlıyor. Telefonu kapatıp Nermin uyanmasın diye sana fısıldıyor.'],
    ['kerem', 'Zeynep. Şirket kaydının onaylı sureti elinde. Tekne ruhsatı da. Sahil güvenliğin bu akşamki kaydı da. TERAS. Orhan Tekin. Saat beş kırk. Kuzguncuk açığı. Bir yalının deniz duvarının dibinde.'],
    [N, 'Zeynep’ten istediğin onaylı suret geldi; bir hâkim mühür sever, demişti. Şimdi mühürlü bir kâğıt, bir teknenin bir duvarın dibinde ne aradığını soruyor.', 'kayit_onayli'],
    [N, 'Orhan’ın izini telefonundaki fotoğrafla yan yana koymuştun. İki fotoğrafı Kerem’e gönderiyorsun, o Zeynep’e iletiyor ve bir dakika sonra tek kelimelik cevap geliyor: “Çentik.”', 'ayakkabi_karsilasti'],
    [N, 'Orhan’a yazdırdığın teslim tutanağını cebinden çıkarıp Kerem’e gösteriyorsun. Kerem fotoğrafını çekip Zeynep’e gönderiyor ve cevap geliyor: “R. Aynı R. Bunu bir bilirkişiye götürürüm.”', 'yazdirdi'],
    ['kerem', 'Bir şey daha. Nazan Hanım. Annem. Yarın akşam yalıya gelmek istiyor. Feride’yi görmek için. Dört kat inecek, bir arabaya binecek, bir yokuş çıkacak. Oksijen makinesiyle. Ben “Anne, olmaz” dedim. “Sen beni büyüttün, ben seni taşırım” dedi.', 'nazana_feride'],
    [N, 'Feride Kerem’in son cümlesini duyup pencereden dönüyor. Annesinin eski komşusunun, bir yabancının, onun için dört kat merdiven inecek olması yüzünde bir şeyi kıpırdatıyor.', 'nazana_feride'],
    [N, 'Zeynep’e Nermin’in gaiplik kararının nasıl düşeceğini sormuştun. Kerem bir şey daha ekliyor: Zeynep sabah gelecek bir doktor ayarlamış, gün ışığına çıkamayan bir kadın için bir rapor.', 'gaiplik_sordu'],
    ['kerem', 'Zeynep diyor ki: elimizdeki her şey bir resmin kenarları. Ortası eksik. Ortası o kâğıt. Kâğıt gelirse resim tamam.'],
    [N, 'Kerem telefonu kapatıp kanepeye uzanıyor ama gözleri açık, tavana bakıyor. Bir süre sonra “Uyuyamayacağım” diye fısıldıyor ve hemen ardından uyuyor.']],
    next: 'i8' },

  i8: { set: 'kuzguncuk_oda', bolum: 'Gece 03.00', mood: 'gece', on: ['feride'], lines: [
    [N, 'Saat üç. Feride’nin eli koluna değiyor; seni uyandırmak için değil, uyanık olduğunu bildiği için.'],
    [N, 'Sobanın ateşi küllenmiş; odada yalnızca uyuyanların nefesi ve saatin tıkırtısı var. Feride’nin evinde saat çalışıyor, yalınınki ise yıllar önce durmuştu.'],
    [N, 'Pencereden yalıya bakıyorsunuz ve salon, mutfak, üst kat, genç kız odası, bütün ışıklar yanıyor. Elektrik gelmiş, ama siz hepsini söndürüp çıkmıştınız.'],
    [N, 'Salonun penceresinin önünden bir gölge geçiyor, sonra bir tane daha: biri uzun, omuzlarında palto; öbürü daha kısa ve bir şey taşıyor.'],
    [N, 'Feride’nin nefesi camı buğuluyor, eliyle siliyor, yine buğuluyor. Bir şey söylemiyor ama eli koluna yapışmış, bırakmıyor.'],
    [N, 'Bahçe yolunda farları kapalı, arka kapısı açık bir minibüs duruyor. Taşıyıcılar öğlen gelecekti, oysa saat üç.'],
    ['feride', 'Piyano. Piyanoyu alıyorlar. Gece. Şimdi. Annemin kâğıdıyla birlikte.'],
    [N, 'Gece yarısından önce bahçede Feride’nin elini tutmuştun ve kal demişti. Şimdi aynı el koluna değiyor; bu kez bir şey istemiyor, yalnızca orada olduğunu söylüyor.', 'feridenin_eli'],
    [N, 'Bahçede Kerem’in omzuna yaslanmıştın. Kerem şimdi kanepede, kolu kanepeden sarkmış uyuyor ve bir an onu uyandırmaya kıyamıyorsun.', 'keremin_omzu'],
    [N, 'Dün gece kimseyi seçmeyip Salih’in yanında beklemiştin. Salih şimdi uyuyor, Feride uyanık; bu gece de kimseyi seçmeden bir pencerenin önünde, bir kadının yanındasın.', 'yalniz_kaldi'],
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
    [N, 'Feride’ye parmağını dudağına götürüp kapıdan çıkıyorsun ve ıslak taşlara basarak bahçe duvarını aşıyorsun; kalbin kulaklarında atıyor.', 'yaliya_yalniz'],
    [N, 'Kerem bir anda uyanıp “Ne? Ne oldu?” diyor ve pencereyi gösterince yüzü bembeyaz oluyor. Sonra telefonunun fenerini yakıyor; eli titremiyor. “Işık tutarım” diyor. “Benim yeteneğim.”', 'kerem_isik'],
    [N, 'Omzuna dokununca Salih gözlerini açıp pencereye bakıyor. Bir şey söylemeden kalkıyor, şapkasını alıyor ve cebinden yalının kapısının otuz yıllık anahtarını çıkarıyor.', 'salih_uyandi'],
    ['salih', 'Benim kapımdan gece girilmez. Otuz yıl girilmedi.', 'salih_uyandi'],
    [N, 'Yalının bahçesinde minibüsün motoru çalışıyor. Siz yaklaşırken farları bir an yanıp gözlerinizi kamaştırıyor, sonra minibüs geri geri yokuşu tırmanıp karanlıkta kayboluyor.'],
    [N, 'Arkasından siyah, uzun bir araba yavaşça geçiyor. Penceresi bir an aralanıyor ve içeriden bir el, bir çakmak görünüyor: tık. Pencere kapanıyor, araba gidiyor.'],
    [N, 'Bahçe yolunun çamurunda iki sıra derin tekerlek izi var. Aralarında, minibüsün arka kapısının önünde, iki çift ayakkabı izi: biri büyük, kaymaz, balık kılçığı; öbürü ince, düz, pahalı, deri tabanlı. Tayfun bu gece kendi ayaklarıyla gelmiş.'],
    [N, 'Bir haftadır karanlıkta yürümeyen, yürüten adam bu gece kendisi yürümüş; demek ki acele ediyor. Acele eden adam hata yapar, derdi Salih.'],
    [N, 'Yalının kapısı açık ve salonun ışığı yanıyor. İçeri giriyorsun.']],
    next: 'i9' },

  i9: { set: 'yali', bolum: 'Gece 03.30', mood: 'gergin', on: ['feride', 'kerem?kerem_isik', 'salih?salih_uyandi'], son: true, lines: [
    [N, 'Piyano yerinde değil; ayaklarının altına taşıma rulmanları konmuş, bir metre kapıya doğru kaymış. Gövdesi kalın, gri battaniyelere sarılıp bantlanmış, bir paket gibi.'],
    [N, 'Taşıyamamışlar. Bir fırtına gecesi, iki adam, bir piyano ve yokuşun başında bir minibüs; ama yarım bırakmışlar. Ya bir şey onları ürkütmüş; sizin ışığınız mı, bir ses mi?'],
    [N, 'Battaniyelerin üstünde, piyanonun kapağının olduğu yerde, krem rengi, kalın kâğıttan bir zarf var ve üstünde zarif, eğik bir el yazısıyla tek kelime: Bekçi.'],
    [N, 'Zarfın içinden Tayfun Sabuncuzade’nin kartviziti çıkıyor; arkasında aynı zarif el yazısı.'],
    [N, '“Fırtına taşıyıcıları geciktirdi. Önemli değil. Yarın, on dört kasım gecesi, saat dokuzda noter yalıda olacak. Bir gün erken. Mahkemenin süresi doluncaya kadar beklemeye gerek yok; satış vaadi imzalanır, teslim yapılır. Piyano da benimle gelir. Siz de lütfen orada olun. Anahtarlar için. T.S.”'],
    [N, 'On dört kasım gecesi. Mahkemenin süresi akşam doluyor ve Tayfun dokuzda, elinde bir noter, bir kalem ve bir kamyonla gelecek; gece yarısına üç saat kala.'],
    [N, 'Battaniyelerin bir köşesi kaldırılmış, biri piyanonun içine bakmış. Feneri tutunca çekici ve levhayı yerinde görüyorsun, ama levhanın kenarına, Orhan’ın çiziklerinin yanına yeni bir şey sürülmüş: yağ. Biri levhayı bir sonraki denemeye hazırlamış.'],
    [N, 'Telin kesik ucunu aşağıda halkaya bağlamıştın; yukarıdaki uç burada, oluğun içinde, dokunulmamış. Ama yarın ya siz ya onlar ona dokunacak.', 'tel_baglandi'],
    [N, 'Mahzen kapısı açık ve merdivenden su sesi geliyor. Su yavaşça çekiliyor; yarın sabah mahzen yeniden mahzen olacak.'],
    ['feride', 'Bir gün erken. Annemin gecesinde. Elli beş yıl sonra aynı gece, bir adam bir kâğıt imzalatmaya geliyor. Necdet’in oğlu. Aynı gece.'],
    [N, 'Feride elini piyanonun battaniyesine koyuyor. Battaniyenin altında, tahtanın içinde, elli santim ötede annesinin kâğıdı var.'],
    [N, 'Kerem telefonunun fenerini battaniyelerin bantlarına, rulmanlara, zarfa tutuyor ve ışık hiç titremiyor; bir haftada bir emlakçının eli bir bekçinin eline dönmüş.', 'kerem_isik'],
    [N, 'Salih otuz yıllık anahtarı avucunda, eşikte duruyor; piyanoya, zarfa, sana bakıyor. “Benim kapımdan gece girdiler” diyor ve sesi kırık değil, öfkeli.', 'salih_uyandi'],
    [N, 'Pencereden bahçeye bakıyorsun. Fırtına gül ağacını eğmiş ama kırmamış ve tek goncası gece boyunca açılmış; tam açılmış, kıpkırmızı. Kasımda, kimse beklemezken.']],
    gelecek: 'Gelecek bölüm, final: On Dört Kasım. Bir tel, bir levha, bir kâğıt. Bir noter, bir kamyon, bir çakmak. Ve elli beş yıldır her on dört kasım gecesi bu evde bir kız kayboluyor. Bu gece kimse kaybolmayacak. Ya da herkes.' }
} };
