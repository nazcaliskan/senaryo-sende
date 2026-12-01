import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 9: "Lodos"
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
  i1: { set: 'yali', bolum: 'Bölüm 9 · Lodos', mood: 'yagmur', on: ['feride', 'kerem'], lines: [
    [N, 'Bir şarkının son notasını kestiler. Bu sabah Boğaz da kudurmuş; lodos yalının camlarını sabaha kadar dövdü, şimdi de dövüyor.'],
    [N, 'Deniz kahverengi. Dalgalar iskelenin tahtalarını yalayıp geri çekiliyor. Martılar uçmuyor; çatıların kuytusuna sinmiş, tüylerini kabartmış bekliyor.'],
    [N, 'Salonda piyano. Kapağı açık. Kesik tel oluğun içinde kıvrılmış. Kimse dokunmamış. Bir yaranın kabuğuna dokunulmaz.'],
    [N, 'Nermin sabaha karşı kayıkhaneden çıkıp gülün dibine kadar gelmiş. Salih’in pencereden gördüğüne göre. Fırtınada. Goncanın üstüne bir yün örtü sarmış, kırmızı. Sonra geri dönmüş.'],
    [N, 'Kerem sabah yedide Zeynep’le adliyeye gitti. Saat on bir. Telefonun çalıyor. Zeynep. Arkada bir koridorun yankısı, bir anonsun sesi.'],
    [N, 'Zeynep hızlı konuşuyor. Hâkim yaşlı, dikkatli, sıkılmış. Tayfun’un avukatı şerhin aslı yok, eski bir kayıt, kaldırılsın demiş. Zeynep bir aile tanığı ve bir bahçıvan defteri olduğunu söylemiş. Hâkim kaşlarını kaldırmış.'],
    [N, 'Hâkim kararını vermiş. Vasiyetin aslı on dört kasım akşamına kadar mahkemeye sunulursa şerh kalır. Sunulmazsa şerh kalkar, on beş kasım sabahı satış serbest.'],
    [N, 'Bir gün. Elli beş yıldır kayıp bir kâğıt için bir gün. Bir piyanonun içinde, kesik bir telin ucunda, bir pirinç levhanın ardında.'],
    [N, 'Zeynep’in sesine bir şey ekleniyor. Nazan Hanım’ın tanıklığı dilekçeye girmiş. Hâkim adı duyunca not almış. Bir tanık, bir kadının kim olduğunu söylemek için dört kat inmeye hazır.', 'nazan_tanik'],
    [N, 'Feride’nin müvekkil olduğu dosya bugün hâkimin önündeydi. Feride bunu duyunca yüzünü avuçlarına gömüyor. Annesinin adı bir mahkeme salonunda okundu. Elli beş yıl sonra.', 'vekil_feride'],
    [N, 'Bir bekçinin sözleşmesi bir mahkeme dosyasında. Zeynep gülerek anlatıyor: hâkim maddeyi iki kez okumuş, sonra Kerem’e bakmış, sonra yine maddeye.', 'vekil_sen'],
    [N, 'Nermin’in adı dilekçede yazılı. Kâğıtta ölü bir kadının avukatı. Hâkim “Müvekkiliniz nerede?” diye sormuş. Zeynep “Yolda” demiş. Otuz yıldır yolda.', 'vekil_nermin'],
    [N, 'Telefon kapanmadan bir mesaj düşüyor. Tayfun. “Piyanonun alıcısı acele ediyor. Taşıyıcılar yarın, on dört kasım, öğlen. Lütfen salonu boşaltın. T.S.”'],
    [N, 'Tayfun mesajın sonuna bir şey eklememiş. Teşekkür bile. Yarın öğlen piyano gidiyor. Yarın akşam kâğıdın süresi doluyor. Yarın gece on dört kasım. Bu evin bütün kızlarının kaybolduğu gece.'],
    [N, 'Feride piyanonun taburesinde. Kesik tele bakıyor. Pencerenin camında yağmur, Feride’nin yüzünde yağmurun gölgesi.']],
    ipucu: 'Bir gün var. Kâğıdın peşine düşersen bir zaman, Tayfun’un karşısına çıkarsan bir yüz, Zeynep’e koşarsan bir mühür kazanırsın.',
    choices: [
      { t: '“Kâğıda odaklanalım. Bugün o levhayı açacağız.”', to: 'i1a', set: 'senede_odak', guven: { iz: +1 } },
      { t: 'Tayfun’u ara. Yüzüne söyle: “Ne aradığınızı biliyorum.”', to: 'i1a', set: 'tayfuna_gitti', guven: { sir: +1 } },
      { t: 'Elindeki her belgeyi topla, yağmurda Zeynep’e götür.', to: 'i1a', set: 'zeynebe_kostu', guven: { kerem: +1 } }] },

  i1a: { set: 'yali', mood: 'yagmur', on: ['feride'], lines: [
    [N, 'Feride başını sallıyor. Kalkıp piyanonun kapağını sonuna kadar kaldırıyor. Fener elinde. Bugün bu salondan çıkmayacak.', 'senede_odak'],
    ['feride', 'Annemin kâğıdı burada. Bir gün. Ben otuz yıl pencerede bekledim. Bir gün mü beni korkutacak?', 'senede_odak'],
    [N, 'Telefon üçüncü çalışta açılıyor. Tayfun’un sesi yumuşak, kibar. Arkada bir ofisin sessizliği, bir saatin tıkırtısı.', 'tayfuna_gitti'],
    ['tayfun', 'Ne aradığımı biliyor musunuz? Ne güzel. Ben de bilmiyordum bazen. Babam bir sandık dolusu kâğıt bıraktı. Birinde bir senet geçiyordu. Ben yalnızca babamın yarım bıraktığını tamamlıyorum.', 'tayfuna_gitti'],
    ['tayfun', 'Bir de şunu bilin. Kâğıtlar kırılgan şeylerdir. Bir piyano taşınırken ne olur, kimse bilemez. Taşıyıcılar dikkatsizdir. Bir yay kırılır, bir levha düşer, bir kâğıt kaybolur.', 'tayfuna_gitti'],
    [N, 'Levha. Kimse ona levhadan söz etmedi. Tayfun telefonu kapatırken bir tık sesi. Çakmak.', 'tayfuna_gitti'],
    [N, 'Tayfun’a babasının defterini söylemiştin, hastanede. Bu sabah sesinde o defterin gölgesi var; daha dikkatli, daha az gülümseyen.', 'tayfuna_defter'],
    [N, 'Yağmurluğunu giyip vapura koşuyorsun. Çantanda bir haftanın bütün kâğıtları. Kadıköy iskelesinde Zeynep bir şemsiyenin altında bekliyor. Çantayı açıp her kâğıdı tek tek ışığa tutuyor, bir kuyumcu gibi.', 'zeynebe_kostu'],
    [N, 'Zeynep’in yüzü değişiyor. “Bunlar yetmez” diyor. “Ama bunlarla birlikte o kâğıt gelirse, hiçbir şey yetmezlik etmez.” Seni yağmurun içinde bırakıp adliyeye koşuyor. Dönüş vapurunda dalgalar camlara vuruyor.', 'zeynebe_kostu'],
    [N, 'Öğleden sonra Salih kulübesinden çıkıyor. Yağmurluğu var, şapkası var, bastonu yok. Doktorun yasaklarını kulübede bırakmış. Salona giriyor, piyanoya bakıyor.'],
    ['salih', 'Kesmişler. Babamın teli. Babam onu Leman Hanım için çekmişti. Sonra ben Nermin için onardım. Şimdi kesmişler. Kim keser bir teli? Bir telin ne suçu var?']],
    next: 'i2' },

  i2: { set: 'yali', mood: 'yagmur', on: ['salih', 'feride'], lines: [
    [N, 'Salih piyanonun içine eğiliyor. Gözlüğünü takıyor. Feneri Feride tutuyor. Salih’in parmakları çekicin altında, telin geçtiği olukta, pirinç levhanın kenarında dolaşıyor.'],
    ['salih', 'Bu levhayı ben hiç fark etmemiştim. Otuz yıl. Teli her yıl yağladım, bir kere bile altına bakmadım. Babam bakmış mı? Bakmamış. Bakmamak bu ailenin işi.'],
    [N, 'Levhanın kenarında Orhan’ın maket bıçağının çizikleri. Levha yerinde ama kenarları parlamış. Biri levhayı zorlamış, levha direnmiş.'],
    [N, 'Salih levhanın arkasına parmağını sokamıyor. Ama levhanın hemen altında, ahşabın içinde, ince bir yay görüyor. Pirinç. Telin geçtiği yerden çıkıp levhanın arkasına giriyor.'],
    ['salih', 'Bakın. Tel çekilince çekiç kalkar. Çekiç kalkarken bu yayı da çeker. Yay çekilince levha... levha kayar. Belki. Bir kere. Ancak tel çekilirse. Tel de ancak aşağıdan çekilirse.'],
    ['salih', 'Yukarıdan çekmeye kalkarsan yay ters döner. Levha kilitlenir. Hırsız da yukarıdan denemiş. Kilitlemiş. Şimdi ancak doğru yerden, doğru ağırlıkla, aşağıdan.'],
    [N, 'Nermin’in sözü geliyor aklına: kâğıdı alacak olan aşağıdaki kız olmalı. Yukarıdaki değil.', 'piyano_tahmin'],
    ['feride', 'Peki tel kesik. Aşağıdan nasıl çekeceğiz?'],
    ['salih', 'Bağlarız. Aşağıdan bir el, yukarıdan bir el. Aynı anda. Telin iki ucunu düğümleriz. Halıcı düğümüyle. Nermin bilir. O düğüm çözülmez.'],
    [N, 'Yukarıda bir el, aşağıda bir el. Bir telin iki ucu. İki kuzen. Ya da bir kuzen ve bir bekçi. Ya da bir bahçıvanın oğlu ve otuz yıl onun tepsisini bekleyen kadın.'],
    [N, 'Salonun camlarında yağmur. Bahçede gül ağacı rüzgârda eğiliyor. Tek goncası yarı açık, kıpkırmızı. Her rüzgârda bir yaprağı titriyor ama kopmuyor.']],
    ipucu: 'Tel kesik, levha kilitli. Salih’le bir plan yaparsan bir yol, zorlarsan bir risk, şarkıyı çaldırırsan bir ses kazanırsın.',
    choices: [
      { t: '“Planı yapalım Salih Usta. Kim nerede, ne zaman çekecek.”', to: 'i2a', set: 'teli_onar', guven: { salih: +1 } },
      { t: 'Bıçağı al. Levhayı bir kez de sen dene.', to: 'i2a', set: 'piyanoyu_zorla' },
      { t: '“Feride, şarkıyı çal. Levhanın arkasını dinleyelim.”', to: 'i2a', set: 'sarkiyi_dinle', guven: { feride: +1 } }] },

  i2a: { set: 'yali', mood: 'yagmur', on: ['salih', 'feride'], lines: [
    [N, 'Salih bir kâğıda çiziyor. Büyük harflerle, yamuk çizgilerle. Mahzen. Delik. Tel. Piyano. Bir ok aşağıdan yukarı. Yanına iki çöp adam. Birinin altına N, ötekinin altına bir soru işareti.', 'teli_onar'],
    ['salih', 'Aşağıda Nermin. Yukarıda biri. Telin iki ucunu bir saat içinde düğümlemek lazım. Sonra Nermin çeker. Yirmi bir vuruştan sonra. Her gece çektiği gibi. Ağırlığını bilir.', 'teli_onar'],
    [N, 'Bıçağın ucunu levhanın kenarına sokuyorsun. Levha kımıldamıyor. Bir kez daha. İçeriden bir tık sesi. Bir yay biraz daha geriliyor. Salih elini bileğine koyuyor.', 'piyanoyu_zorla'],
    ['salih', 'Yapma. Duydun mu o sesi? Her zorlamada biraz daha kilitleniyor. Babam derdi ki kapıyı zorlayan bir daha açamaz. Bu kapıyı da zorlama.', 'piyanoyu_zorla'],
    [N, 'Bıçağı bırakıyorsun. Levhanın kenarında yeni bir çizik. Seninki. Orhan’ınkilerin yanında. Bir an kendini onun yerinde görüyorsun. Elinde bir bıçak, bir kızın kâğıdının önünde.', 'piyanoyu_zorla'],
    [N, 'Feride tabureye oturuyor. Şarkıyı çalıyor. Lodosun gürültüsünde basit, eski, çocukça bir şarkı. Salih’le sen piyanonun içine eğilmişsiniz, kulaklarınız tellerin üstünde.', 'sarkiyi_dinle'],
    [N, 'Son nota. Feride sessiz tuşa basıyor. Ses yok. Ama levhanın arkasından bir şey. Kâğıdın hışırtısı değil. Bir yayın titremesi ve arkasında, çok hafif, katlanmış bir şeyin kıpırdaması.', 'sarkiyi_dinle'],
    ['feride', 'Bir şey var. Duydum. Annem şarkıyı orada bitirmiş. Bitmesin diye. Ben her gece çaldım, her gece oraya kadar geldim. Elli santim ötede bir kâğıt.', 'sarkiyi_dinle'],
    [N, 'Salih levhaya bir kez daha bakıyor. Sonra Feride’ye. “Annen bu levhayı ben doğmadan yerleştirdi” diyor. “Benim babam teli bağladı, senin annen kâğıdı koydu. İki ailenin işi. Yarın da iki aile çözecek.”'],
    [N, 'Feride bir şey söylemiyor. Piyanonun tuşlarına bakıyor. Sararmış, eski tuşlar. Otuz yıldır her gece bir pencerenin ardından dinlediği tuşlar.'],
    [N, 'Kapı çalıyor. Kerem. Sırılsıklam. Elinde bir dosya, dosyanın üstünde bir poşet. Saçlarından su damlıyor.'],
    ['kerem', 'Liman başkanlığı. Fırtına uyarısı. Gece büyüyecek. Bir de... Orhan’ın teknesi bu sabah Çengelköy’den çıkmış. Fırtınada. Kim fırtınada tekneye biner?']],
    next: 'i3' },

  i3: { set: 'iskele', bolum: 'Fırtına', mood: 'yagmur', on: ['salih', 'kerem', 'orhan'], lines: [
    [N, 'Akşamüstü. Fırtına büyüyor. İskeleye iniyorsun; Kerem arkanda, Salih kayıkhanenin kapısında. Dalgalar iskelenin tahtalarının üstünden aşıyor. Yağmur yatay.'],
    [N, 'İskelenin tahtaları ayaklarının altında kayıyor. Bir direğe tutunuyorsun. Direk titriyor. Bu iskele elli yıl önce bir kızın kayığa bindiği iskele. Otuz yıl önce bir başkasının denize bakılsın diye boş bırakıldığı. Bu akşam bir fırtınanın.'],
    [N, 'Deniz duvarının dibinde, kayalıkların arasında, beyaz bir tekne. Arkasında TERAS. Motoru çalışıyor, ama dalgalar onu kayalara itiyor. Birisi teknenin baş tarafında, bir halatı duvardaki demir halkaya bağlamaya çalışıyor.'],
    [N, 'Lacivert yağmurluk. Kapüşon. Dalgalar teknenin burnunu kaldırıp indiriyor. Adam halatı bir kez kaçırıyor. İki kez. Sonra duvardaki deliğe uzanıyor; deliğin ağzına, bir el feneriyle.'],
    [N, 'Bir dalga geliyor. Ötekilerden büyük. Tekneyi yan yatırıyor. Adam tutunacak bir şey arıyor. Bulamıyor. Bir an havada, sonra suda.'],
    [N, 'Tekne yan yatmış, kayalara sürtünüyor. Motor susuyor. Suyun içinde lacivert bir yağmurluk, bir kol, bir baş. Bağırıyor. Rüzgâr sesini alıp götürüyor.'],
    ['salih', 'Halat! Kayıkhanede halat var! Kerem, koş!'],
    [N, 'Kerem kayıkhaneye koşuyor. Ayakkabıları kayıyor, düşüyor, kalkıyor. Sen iskelenin ucundasın. Adam suda, kayalarla iskelenin arasında. Bir kulaç. İki.'],
    [N, 'Teknenin içinde, sürüklenen bir şey. Bir çanta. Su geçirmez, sarı. Teknenin kıçından denize kayıyor, bir dalganın üstünde yüzüyor, sana doğru.'],
    [N, 'Orhan’ı “Orhan Bey?” diye çağırmıştın dehlizde. Dönmüştü. Şimdi suyun içinde, başı dalgaların arasında. Bu adamı tanıyorsun. Bu adam seni de tanıyor.', 'adini_seslendi']],
    ipucu: 'Bir adam suda, bir çanta suyun üstünde. İkisine birden uzanamazsın. Ya da uzanmayı başkasına bırakırsın.',
    choices: [
      { t: 'İskelenin ucundan uzan. Orhan’ın elini yakala.', to: 'i3a', set: 'orhani_kurtardi', guven: { salih: +1 } },
      { t: 'Kerem halatla Orhan’a yetişsin. Sen sarı çantayı yakala.', to: 'i3a', set: 'cantayi_aldi', guven: { sir: +1 } },
      { t: 'Sahil güvenliği ara. Yerini söyle. Halatı Kerem’le birlikte at.', to: 'i3a', set: 'sahil_guvenlik', guven: { kerem: +1 } }] },

  i3a: { set: 'iskele', mood: 'yagmur', on: ['salih', 'kerem', 'orhan'], lines: [
    [N, 'İskelenin ucuna yatıyorsun. Tahtalar ıslak, soğuk. Kolunu suya uzatıyorsun. Orhan’ın eli bir kez kayıyor. İkinci kez parmakların bileğini buluyor. Sıkıyorsun.', 'orhani_kurtardi'],
    [N, 'Kerem halatı getiriyor. Halatı Orhan’ın koluna doluyorsunuz. Salih bağırarak tarif ediyor. Üçünüz birlikte çekiyorsunuz. Orhan iskelenin tahtalarına bir balık gibi düşüyor.', 'orhani_kurtardi'],
    [N, 'Orhan nefes nefese. Kapüşonu düşmüş. Saçları alnına yapışmış. Gülümsemesi yok. Sana bakıyor. Uzun.', 'orhani_kurtardi'],
    ['orhan', 'Neden? Neden çektin beni? Ben senin... Ben sizin evinize... Neden?', 'orhani_kurtardi'],
    ['orhan', 'Tayfun Bey kâğıdı bul dedi. Yalnızca bul dedi. Sonra delik aç dedi. Sonra zarfı kes dedi. Sonra o kadının evine... Ben mimarım. Ben ölçerim. Neden ben bunları...', 'orhani_kurtardi'],
    [N, 'Cümlesini bitirmiyor. Titriyor. Salih kulübeden bir battaniye getirip omzuna atıyor. Orhan battaniyeye sarılıp iskelenin tahtasında oturuyor. Kimseye bakmıyor.', 'orhani_kurtardi'],
    [N, 'Kerem halatı atıyor. Bir kez ıskalıyor. İkincisinde Orhan halatı yakalıyor. Kerem ve Salih çekiyorlar. Sen dalganın üstündeki sarı çantaya uzanıyorsun. Parmakların kayışını buluyor.', 'cantayi_aldi'],
    [N, 'Çanta ağır. Su geçirmez. Fermuarını açıyorsun. İçinde bir maket bıçağı, bir pense, mavi bir tebeşir kutusu, ince uçlu siyah bir kalem.', 'cantayi_aldi'],
    [N, 'Ve plastik bir dosyanın içinde, kuru, katlanmış, bir avuç eski fotoğraf. L. 1969. Çengelköy iskelesinde genç bir kadın. Feride’nin evinden çalınanlar. Altlarında sararmış küçük bir kâğıt: “Bir hafta, dedin. Bugün sekizinci gün.”', 'cantayi_aldi'],
    [N, 'Orhan iskelenin tahtalarında, Kerem’in yanında, öksürüyor. Çantayı senin elinde görüyor. Yüzü değişiyor. Bir şey söylemiyor. Söyleyecek bir şey kalmamış.', 'cantayi_aldi'],
    [N, 'Telefonda sahil güvenliğe yeri tarif ediyorsun. Bağırarak. Rüzgâr kelimeleri koparıyor. Kerem’le halatı birlikte atıyorsunuz. Orhan yakalıyor. Çekiyorsunuz.', 'sahil_guvenlik'],
    [N, 'On beş dakika sonra turuncu bir bot. Işıklar, düdük, iki adam. Orhan’ı battaniyeye sarıp bota alıyorlar. TERAS’ı yedeğe bağlıyorlar.', 'sahil_guvenlik'],
    [N, 'Bot uzaklaşırken Orhan’ın sesi rüzgârda bir an duyuluyor. Görevliye bir şey anlatıyor. “Motor arızası” diyor. “Motor arızası.” Bir ay önceki kayıtlardaki gibi.', 'sahil_guvenlik'],
    [N, 'Deniz duvarındaki delik dalgaların altında kalıyor, çıkıyor, kalıyor. Her dalgada içine su doluyor. Ve o delik, dehliz yoluyla, mahzene çıkıyor.'],
    ['salih', 'Mahzen. Nermin. Dehlizden deniz giriyor.']],
    next: 'i3b' },

  i3b: { set: 'iskele', mood: 'yagmur', on: ['salih'], lines: [
    [N, 'Mahzene koşmadan önce Salih kolunu tutuyor. Kayıkhanenin kapısında, yağmurun altında. Nefes nefese. Göğsünü tutmuyor; tutmamak için çabalıyor.'],
    ['salih', 'Bir dakika. Bir dakika dinle. Bunu sana şimdi söylemezsem, sonra söyleyecek nefesim olmaz.'],
    ['salih', 'Doksan altı. On dört kasım. Fırtına. Bu gece gibi. Nermin kulübeme geldi. Islak. Elinde bir mektup. Bir hafta, dedi. Ben de babamın fenerini aldım. Bu fener. Senin cebindeki.'],
    [N, 'Cebindeki küçük pirinç fener. Ağırlığı birden artıyor.'],
    ['salih', 'Tezgâhı ikimiz taşıdık. Mahzenden kilere. Kilerin kapısına taş kapladım, üç gece. Kayıkhanenin kapısını açık bıraktım. Herkes denize baksın. Baktılar. Kimse arkasına bakmadı.'],
    ['salih', 'Polis beni üç gün tuttu. Ben üç gün aynı cümleyi söyledim. Onu mahzene ben indirdim. Doğruydu. Kapıda ben bekledim. Doğruydu. Ondan sonrasını kimseye söylemem. Doğruydu. Hiç yalan söylemedim. Yalnızca yarısını söyledim.'],
    ['salih', 'Babam da öyle yapmıştı. Yarısını. Biz bahçıvanlar bir şeyin yarısını budarız ki öbür yarısı yaşasın. Şimdi bu evin bütün yarıları bir araya geliyor. Bu gece. Bu fırtınada.'],
    [N, 'Salih’in yüzünden yağmur mu süzülüyor, başka bir şey mi, ayırt edemiyorsun. Fenerin ışığı titriyor. Fener senin elinde.'],
    [N, 'Bir dalga kayıkhanenin kapısına vuruyor. Demir kapı inliyor. Beyaz kayık rıhtımda sallanıyor; halatı iki kat sarılı, tutuyor.', 'kayik_hazir'],
    [N, 'Kayık rıhtımda sallanıyor, halatı tek kat. Salih bir an ona bakıyor. Sonra başını çeviriyor. Bu gece kimse kaçmayacak.', '!kayik_hazir'],
    ['salih', 'Hadi. Mahzen. Su bekleyemez. Ben arkandan gelirim. Yavaş. Kalbim izin verdiği kadar.'],
    [N, 'Yağmurun içinde yalıya koşuyorsun. Arkanda Salih’in ağır adımları. Bir. İki. Durma. Bir. İki. Bir kalbin izin verdiği kadar.']],
    next: 'i4' },

  i4: { set: 'mahzen', bolum: 'Sel', mood: 'yagmur', on: ['nermin', 'salih'], lines: [
    [N, 'Yalının içi karanlık. Elektrik gitmiş. Salonun pencerelerinden fırtınanın gri ışığı giriyor. Piyano bir gölge, kanepe bir gölge, mahzen kapısının yeşili simsiyah.'],
    [N, 'Mahzenin merdiveninden aşağı bakıyorsun. Fenerin ışığında su. Fıçıların dibine kadar. Kahverengi, köpüklü, tuzlu. Her dalgada bir karış daha yükseliyor.'],
    [N, 'Dehlizin ağzından su fışkırıyor. Deniz, otuz yıllık yolunu tersine yürüyor. Nermin’in odasının kapısı aralık. İçeriden bir ses. Kirkitin değil; bir şeyin suya düşüşünün.'],
    [N, 'Nermin kapıda beliriyor. Suyun içinde dizlerine kadar. Elinde bir yığın defter, kucağında kırmızı bir yumak. Yüzü bembeyaz.'],
    ['nermin', 'Otuz yıl. Bu oda bir kere su almadı. Bir kere. Biri denizin yolunu açtı. Deniz de geldi.'],
    [N, 'Dehliz kapalı. Su orada daha derin, daha hızlı. Kayıkhaneye o yoldan gidilmez. Tek yol yukarı. Merdiven.'],
    [N, 'Merdiven. Üç basamak sonra salon. Ama ikinci basamak ile dördüncü arasında bir basamak var.'],
    [N, 'Nermin merdivenin dibinde duruyor. Su beline çıkmak üzere. Birinci basamağa çıkıyor. İkinciye. Üçüncünün önünde duruyor. Suyun içinde, defterleri göğsüne bastırmış, donmuş.'],
    [N, 'Alacakaranlıkta gül ağacına kadar yürümüştü. Elini tutarak. Bu gece de eli elinin içinde olmak istiyor; gözleri ellerine bakıyor.', 'alacakaranlik'],
    [N, 'Alacakaranlıkta gül ağacına gözleri kapalı, kendi başına yürümüştü. Bu gece gözlerini kapatıyor. Ama ayağı kalkmıyor.', 'kendi_basina'],
    [N, 'Feride şarkıyı çalmıştı, Nermin şarkının içinden ışığa yürümüştü. Bu gece salonun kapısından Feride’nin sesi geliyor; şarkıyı söylüyor. Piyano değil, kendi sesiyle.', 'sarki_calindi'],
    [N, 'Bileklerinizdeki söz düğümü. Bir hafta, demişti. Bugün yedinci gün değil, altıncı. Bir gün erken.', 'nermine_soz'],
    ['nermin', 'Babamın eli. Burada. Kolumda. Hissediyorum. Biliyorum yok. Ama var.'],
    ['salih', 'Nermin. Su yükseliyor. Babanın eli yok. Benim elim var. Onun eli var.']],
    ipucu: 'Su yükseliyor ve Nermin üçüncü basamağın önünde. Onu taşırsan basamak yine atlanır, elini tutarsan basamağa birlikte basarsınız, dehlizi denersen deniz karar verir.',
    choices: [
      { t: 'Onu kucakla. Taşı. Üçüncüyü atla.', to: 'i4a', set: 'tasidi', guven: { salih: +1 } },
      { t: 'Elini tut: “Benim elim. Bas. Birlikte.”', to: 'i4a', set: 'elini_tuttu', guven: { iz: +1 } },
      { t: '“Dehlizden. Su bizi kayıkhaneye çıkarır.”', to: 'i4a', set: 'dehlizden' }] },

  i4a: { set: 'mahzen', mood: 'yagmur', on: ['nermin', 'salih'], lines: [
    [N, 'Nermin’i kucaklıyorsun. Hafif. Bir kadının ağırlığı değil, bir kuşun. Defterleri göğsüne bastırmış, gözlerini kapatmış. Üçüncüyü atlıyorsun. Dördüncüye basıyorsun. Salon.', 'tasidi'],
    [N, 'Nermin salonun parkesine iniyor. Gözlerini açıyor. Yukarıda. Gece. Salonda. Merdivenden çıkarak. Ama üçüncüye basmadan. Bir kaçış daha. Bir kurtuluş daha. Hangisi, kendi de bilmiyor.', 'tasidi'],
    ['nermin', 'Taşıdın. Otuz yıl Salih’in tepsisi indi. Bu gece ben çıktım. Bir tepsi gibi. Sağ ol. Ama basmadım. Bunu bil.', 'tasidi'],
    [N, 'Elini uzatıyorsun. Nermin bakıyor. Suyun içinde, üçüncü basamağın önünde. Elini elinin içine koyuyor. Soğuk, ıslak, titreyen.', 'elini_tuttu'],
    [N, 'Ayağını kaldırıyor. Basamağın üstünde asılı kalıyor. Bir gece önce de böyle kalmıştı. Sonra elin elini sıkıyor. Kolunu değil. Elini.', 'elini_tuttu'],
    [N, 'Ayak iniyor. Tahtaya. Bütün ağırlığıyla. Aşağıda, suyun içinde, zil çalıyor. Tıng. Boğuk, ıslak, ama çalıyor.', 'elini_tuttu'],
    [N, 'Nermin üçüncü basamakta duruyor. Bir saniye. İki. Ağlıyor. Sesli. Otuz yıllık bir ses. Sonra dördüncüye basıyor. Beşinciye. Salon.', 'elini_tuttu'],
    ['nermin', 'Bastım. Zil çaldı. Geldiğimi söyledim. Halam öyle yazmış. Basarsan geldiğini söylersin. Geldim.', 'elini_tuttu'],
    [N, 'Nermin başını sallıyor. Dehlize dönüyor. Su göğsüne çıkmış. Salih bağırıyor, sen arkasından dalıyorsun. Karanlık, soğuk, tuzlu. Bir dalga sizi itiyor, bir dalga çekiyor.', 'dehlizden'],
    [N, 'Kayıkhaneye çıktığınızda beyaz kayık rıhtımda sallanıyor. Salih’in hazırladığı halat iki kat sarılı, tutmuş. Kayık hazır. Ama Nermin kayığa binmiyor. Rıhtımın taşına oturup öksürüyor.', 'dehlizden'],
    ['nermin', 'Deniz beni geri getirdi. Otuz yıl çıktığım yoldan. Kaçmama izin vermedi. Garip. Deniz bile kapıyı tutuyor.', 'dehlizden'],
    [N, 'Salih merdivenin başında, elini göğsüne bastırmış, soluyor. Nermin’e bakıyor. Gözleri dolu. Bir şey söylemiyor. Ama başını sallıyor.']],
    next: 'i5' },

  i5: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Odada su dizlere çıkmış. Soba sönmüş, buhar tütüyor. Lavanta demetleri tavanda, ıslak değil henüz. Tezgâh suyun içinde, ayakları gömülmüş.'],
    [N, 'Bir kere daha inebilirsin. Belki iki. Su her dakika bir parmak yükseliyor. Kucağında bir şey taşıyabilirsin. Bir şey.'],
    [N, 'Raflarda defterler. Otuz yıl. Her yılın sırtında bir rakam. Alt raflar suya değmek üzere. Bin dokuz yüz doksan altı, doksan yedi, doksan sekiz.'],
    [N, 'Tezgâhta yarım halı. Merdiven, fenerli figür, şapkalı gölge. Ve son iki günde eklenen bir şey: merdivenin başında, figürün yanında, uzun saçlı bir kadın. Elinde bir şey tutuyor. Bir kâğıt.'],
    [N, 'Ve duvarın içinde, deliğin ağzında, telin kesik ucu. Su yükselince tel gevşeyecek, deliğin içine kayacak, belki kopacak. O tel olmadan yarın kâğıt yok.'],
    [N, 'Nermin merdivenin başında, salonun kapısında. Islak, titreyen, bir battaniyeye sarılmış. Sana bakıyor. Bir şey istiyor. Söylemiyor. Gözleri odanın içinde gezip duruyor.'],
    [N, 'Halasının mavi defteri bu tezgâhın üstündeydi. Şimdi Nermin’in kucağında. Islanmamış.', '!feride_gizli'],
    [N, 'Halasının mavi defteri bir hırsızın elinde. Nermin’in elinde yalnızca kendi defterleri var. O da birkaç tane.', 'feride_gizli']],
    ipucu: 'Bir kez inebilirsin. Otuz yılı kurtarırsan bir geçmiş, yarım halıyı kurtarırsan bir yüz, teli kurtarırsan bir yarın kalır.',
    choices: [
      { t: 'Defterleri kucakla. Otuz yıl.', to: 'i5a', set: 'defterler_kurtuldu', guven: { iz: +1 } },
      { t: 'Yarım halıyı tezgâhtan kes, yukarı taşı.', to: 'i5a', set: 'hali_kurtuldu', guven: { feride: +1 } },
      { t: 'Telin kesik ucunu duvardaki halkaya sıkıca bağla.', to: 'i5a', set: 'tel_baglandi', guven: { salih: +1 } }] },

  i5a: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Defterleri kucağına diziyorsun. Bir yığın. Bir yığın daha. Su kollarına değiyor. Merdiveni çıkarken üçüncüyü atlamayı unutuyorsun; tahtaya basıyorsun; aşağıda zil boğuk çalıyor. Kimse duymuyor. Sen duyuyorsun.', 'defterler_kurtuldu'],
    [N, 'Salonun halısının üstüne otuz yıl dizilmiş. Nermin defterlerin yanına diz çöküyor. Sırtlarına dokunuyor. Bin dokuz yüz doksan altı. İlki. Kurtulmuş.', 'defterler_kurtuldu'],
    [N, 'Bıçağı tezgâhın çözgüsüne vuruyorsun. İplikler tek tek kopuyor, bir müzik aleti gibi. Halı elinde kalıyor. Islak ucu ağır. Merdiveni çıkarken halının saçakları üçüncü basamağı süpürüyor.', 'hali_kurtuldu'],
    [N, 'Salonda halıyı açıyorsun. Feride görüyor. Merdivenin başındaki uzun saçlı kadına bakıyor. Kendi yüzüne. Nermin onu dokumuş, son iki günde, elinde bir kâğıtla.', 'hali_kurtuldu'],
    [N, 'Suyun içinde, deliğin ağzında, telin kesik ucunu buluyorsun. Islak, kaygan. Duvardaki S.H. halkasına doluyorsun. Bir kez. İki kez. Nermin’in öğrettiği düğüm. Halıcı düğümü.', 'tel_baglandi'],
    [N, 'Düğüm tutuyor. Su telin üstünden geçiyor ama tel kımıldamıyor. Yarın, su çekilince, tel orada olacak. Yarın aşağıdan bir el onu çekebilecek.', 'tel_baglandi'],
    [N, 'Defterler aşağıda kalıyor. Halı aşağıda kalıyor. Seçim böyle bir şey. Bir şeyi kurtarırken öbürünü suya bırakırsın.'],
    [N, 'Mahzenin merdiveninden son kez aşağı bakıyorsun. Su, tezgâhın ayaklarını yutmuş. Soba yarıya kadar. Lavanta demetleri tavanda, kuru, sallanıyor. Otuz yıllık bir oda bir gecede bir sarnıca dönüyor.'],
    [N, 'Nermin salonun penceresinden bahçeye bakıyor. Yağmur. Gül ağacı rüzgârda. Kayıkhanenin kapısı dalgalarla açılıp kapanıyor.'],
    ['salih', 'Bu gece burada kalınmaz. Yalı ayakta kalır, bin fırtına gördü. Ama elektrik gider. Su sabaha kadar mahzende kalır. Feride Hanım’ın evine. Herkes.']],
    next: 'i5b' },

  i5b: { set: 'yali', bolum: 'Üst kat', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Çıkmadan önce Nermin merdivenden yukarı bakıyor. Yalının asıl merdivenine. Üst kata çıkan, geniş, ahşap, halı kaplı merdivene. Otuz yıl o merdivene de basmadı.'],
    ['nermin', 'Odama. Bir dakika. Yalnızca bir dakika.'],
    [N, 'Geceleri kayıkhaneden çıkıp odasına gittiğini söylemişti. Mutfaktan, arka merdivenden. Bu merdivenden değil. Bu merdiven babasının merdiveni.'],
    [N, 'Nermin basamakları sayıyor. Bir. İki. Üç. Üçüncüde duraksamıyor. Bu basamak o basamak değil. Ama ayağı yine de bir an havada kalıyor. Sonra basıyor. Dört. Beş.'],
    [N, 'Genç kız odası. İlk akşam omzunla ittiğin kapı. Yatak toplu. Duvarda Kasım 1996 takvimi. Tuvalet masasının önünde tozsuz tabure.'],
    [N, 'Nermin tabureye oturuyor. Aynaya bakıyor. Otuz yıl her gece bu taburede oturup bu aynaya bakmış. Karanlıkta. Kendi yüzünü değil; yüzünün olduğu yeri.'],
    [N, 'Aynanın önündeki saç fırçası. Dişlerinde bembeyaz saç telleri. İlk akşam görmüştün. Şimdi sahibi fırçayı alıyor, ıslak saçlarını tarıyor. Yavaşça. Bir annenin kızının saçını taradığı gibi.'],
    [N, 'Komodinde şiir kitabı. Nermin kitabı açıyor. Kupür kayıp düşüyor. Nermin kâğıdı alıp arkasını çeviriyor. Aramayın.'],
    ['nermin', 'Bunu ben yazdım. Bu ay başında. Kâğıtlar, gaiplik kararı. Herkes beni bir kez daha arayacak sandım. Sonra kimse aramadı. Yalnızca sen geldin. Aramadın da. Buldun.'],
    [N, 'İlk akşam bu kupürü bulmuştun. Kalem izinin parlak olduğunu fark etmiştin. Otuz yıllık bir kelime değil, bu ayın bir kelimesi. Şimdi elini yazana bakıyorsun.', 'oda_bakti'],
    [N, 'Nermin kupürü kitabın arasına geri koyuyor. Kitabı kapatıyor. Fırçayı bırakıyor. Aynaya son bir kez bakıyor. Bu kez ışık yanık. Kendi yüzünü görüyor.'],
    ['nermin', 'Yaşlanmışım. Hiç bilmiyordum. Halam elli beş yıl önce on yedi yaşındaydı. Ben bu gece kırk dokuz. İkimiz de bu odada kaldık. Ama ben yaşlandım. Bu iyi bir şey, değil mi? Yaşlanmak.']],
    next: 'i6' },

  i6: { set: 'kuzguncuk_oda', bolum: 'Feride’nin evi', mood: 'yagmur', on: ['nermin', 'feride', 'salih'], lines: [
    [N, 'Bahçe duvarını yağmurun altında geçiyorsunuz. Önde Salih, bir fenerle. Arkasında Nermin, bir battaniyeye sarılı, yalınayak. Feride kolunda. En arkada sen.'],
    [N, 'Nermin bahçe duvarının önünde duruyor. Otuz yıl o duvarın öbür yanına geçmedi. Feride elini uzatıyor. Nermin duvarın üstüne bir çocuk gibi tırmanıyor. Öbür tarafa iniyor. Yağmurun içinde gülüyor.'],
    [N, 'Feride’nin bahçesine iniyorlar. Nermin çimenin üstünde bir an duruyor. Ayaklarının altında başka bir toprak. Otuz yıl bir duvarın öbür yanında kalmış bir toprak. Eğilip bir avuç alıyor, kokluyor, bırakıyor.'],
    [N, 'Feride’nin evi. Hâlâ dağınık. Sözlükler yerde. Ayna mavi daireyle. Ama soba yanıyor ve elektrik var. Kerem kapıda, elinde havlular. Nereden bulduğunu kimse sormuyor.'],
    [N, 'Salih eşikte bir an duruyor. Şapkasını çıkarıyor. Otuz yıl bu kapının önünden geçti, bir kere girmedi. Feride “Buyur Salih Usta” diyor. Salih “Leman Hanım’ın evi” diyor, kendi kendine, ve giriyor.'],
    [N, 'Nermin içeri giriyor. Bir adım. Duruyor. Yerde, halının üstünde, kendi halısı. N düğümlü. Merdiven. Beyaz basamak. Yedi yıl önce Hamdi’nin dükkânından çıkıp bu eve gelmiş.'],
    [N, 'Ve yanında L düğümlü halı. Halasının. İki merdiven, yan yana. Nermin dizlerinin üstüne çöküyor. İki halının arasına. Ellerini ikisinin üstüne koyuyor.', 'l_hali_aldi'],
    ['nermin', 'Benim halım. Bu evde. Feride’nin ayağının altında. Otuz yıl ben bir pencereye baktım, halım o pencerenin öbür yanında yerdeydi.'],
    ['feride', 'Hiç basmadım. Yedi yıl. Bir kere bile basmadım üstüne. Sandalyeyi bile kenarına koydum. Bilmeden. Ya da bilerek.'],
    [N, 'Nermin Feride’nin karnesini görüyor. Yerde, açık. Dalgalar, küçük L’ler. Alıp sayfalarını çeviriyor. Gülümsüyor.'],
    ['nermin', 'Halam her yaptığının yanına bir dalga çizermiş. Annem anlatırdı. Bir mektubun altına, bir tarifin yanına. Dalga ve L. Ben sanırdım bir imza.'],
    [N, 'Nazan Hanım’ın fotoğrafı masada. Yetmişlerin turuncusu, bir tepsi tatlı, kırmızı bir kurdele. Nermin fotoğrafı alıyor. Uzun süre bakıyor.'],
    ['nermin', 'Halam. Bu. Burnu. Benim burnum. Feride’nin burnu. Gülünce kırışan. Bu aileden bize kalan tek şey galiba bir burun.'],
    [N, 'Odada herkes gülüyor. Salih sobanın başında, ıslak şapkasını kurutuyor, o da gülüyor. Kerem kapının yanında, havlular kucağında. Pencerede yağmur.']],
    ipucu: 'Bir evin içinde, bir fırtınanın ortasında, bir aile toplanıyor. Hangi köşede durduğun, bu gecenin hangi anını hatırlayacağını belirleyecek.',
    choices: [
      { t: 'Halıların başına otur. Leman’ı birlikte anın.', to: 'i6a', set: 'leman_anildi', guven: { iz: +1 } },
      { t: 'Feride’nin peşinden mutfağa git.', to: 'i6a', set: 'mutfak_feride', guven: { feride: +1 } },
      { t: 'Kerem’in yanına, kapının önündeki merdivene otur.', to: 'i6a', set: 'merdiven_kerem', guven: { kerem: +1 } }] },

  i6a: { set: 'kuzguncuk_oda', mood: 'yagmur', on: ['nermin', 'feride', 'kerem', 'salih'], lines: [
    [N, 'Halıların başında. Nermin, Feride, sen. Salih bir sandalyeyi çekip oturuyor. Kerem kapıdan bakıyor. Feride annesini anlatıyor. Bayramsız bayramları. Dalgalı karneleri. Kırmızı kurdeleyi.', 'leman_anildi'],
    [N, 'Nermin halasını anlatıyor. Ters çevrilmiş bir çerçeveyi. Necdet amcanın hiç anmadığı adı. Annesinin “halandan öğrendim” dediği lavantayı. Salih babasını anlatıyor. Yedi gece. Bir eğe. Bir kayık.', 'leman_anildi'],
    [N, 'Kerem kapıdan içeri bir adım atıyor. Sonra bir adım daha. Sonunda halının kenarına, Salih’in sandalyesinin yanına oturuyor. Kimse ona bir şey sormuyor. Bir aile, bir yabancıyı sormadan aralarına alıyor.', 'leman_anildi'],
    [N, 'Bir kadın, dört ağızdan, bir odada yeniden doğuyor. Elli beş yıl sonra. Lodosun ortasında. Kimse ağlamıyor. Herkes anlatıyor.', 'leman_anildi'],
    [N, 'Mutfakta Feride çay demliyor. Elleri titriyor. Bardakları sıraya diziyor; altı bardak. Sonra bir tane daha. Yedi. Sayıyor, yine yedi koyuyor.', 'mutfak_feride'],
    ['feride', 'Yedi. Bir annem için. Alışkanlık. Annem hep bir fazla bardak koyardı. Ben sanırdım misafir için. Hiç misafir gelmezdi.', 'mutfak_feride'],
    [N, 'Feride sana dönüyor. Arkasında çaydanlık fokurduyor. Yüzü yüzüne çok yakın. Mutfağın lambası titriyor; fırtına elektriği oynatıyor.', 'mutfak_feride'],
    ['feride', 'Yarın her şey bitecek. Ya da başlayacak. Ben bu gece, bu mutfakta, bir şey söylemek istiyorum. Yarın söyleyemeyebilirim. Kal. Bu bir haftanın değil. Kal.', 'mutfak_feride'],
    [N, 'Lamba sönüyor. Bir saniye. Karanlıkta Feride’nin alnı alnına değiyor. Lamba yanıyor. Feride geri çekilmiş, çaydanlığı alıyor, gülümsüyor. Burnu kırışıyor.', 'mutfak_feride'],
    [N, 'Kapının önündeki merdiven. Feride’nin evinin dar, ahşap merdiveni. Kerem üçüncü basamakta oturuyor. Sen yanına, ikinciye oturuyorsun. Merdiven gıcırdıyor.', 'merdiven_kerem'],
    ['kerem', 'Üçüncü basamak. Bilerek oturdum. Bir haftadır her merdivenin üçüncüsünü atlıyorum. Bu gece oturmak istedim. Bakalım ne olacak. Olmadı. Bir şey olmadı.', 'merdiven_kerem'],
    ['kerem', 'Yarın sonra ne yapacaksın? Annem soruyor. Ben de soruyorum. Annem sormamı istedi. Ben de istiyorum. Yani... sen gidersen ben bu mahallenin bütün evlerini satarım, hiçbirinde senin olmadığın.', 'merdiven_kerem'],
    [N, 'Kerem’in başı omzuna yaslanıyor. Ağır, sıcak, ıslak. İçeriden gülüşler geliyor. Kerem kımıldamıyor. Sen de.', 'merdiven_kerem'],
    [N, 'Feride’yle terasta alın alına durmuştun bir gece. Bu gece onun evinde, onun ailesinin ortasındasın. Feride bunu bir kere bile söylemiyor. Ama her geçişinde elini omzunda bir an tutuyor.', 'feride_teras'],
    [N, 'Kerem’le piyanonun taburesinde oturmuştun bir gece. Bu gece Kerem kapının yanında, havlularla. Göz göze gelince gülümsüyor. Bir piyano notası gibi kısa.', 'kerem_piyano']],
    next: 'i7' },

  i7: { set: 'kuzguncuk_oda', bolum: 'Gece', mood: 'yagmur', on: ['nermin', 'feride', 'salih', 'kerem'], lines: [
    [N, 'Gece yarısına bir saat var. Yağmur hafiflemiş. Lodos dönüyor. Bahçeden su sesleri geliyor; oluklar, kayıkhanenin kapısı, ağaçlardan düşen damlalar.'],
    [N, 'Masada bir kâğıt. Salih’in çizdiği plan. Mahzen. Tel. Piyano. Bir ok aşağıdan yukarı. Herkes masanın etrafında. Bir savaş haritası gibi. Ya da bir halı deseni.'],
    ['salih', 'Yarın on dört kasım. Elli beş yıl. Otuz yıl. Öğlen taşıyıcılar gelecek. Akşam mahkemenin süresi bitecek. Bir gün. Teli bağlarız, Nermin çeker, levha açılır. Bir kere. Ne zaman?'],
    ['nermin', 'Gece yarısı. Yirmi bir vuruştan sonra. Her gece çektiğim saatte. Elim o saati bilir. Başka saatte çekersem elim yanılır.'],
    ['feride', 'Gece yarısı çok geç. Mahkemenin süresi akşam bitiyor. Zeynep kâğıdı akşam altıya kadar istiyor. Gün batarken. Alacakaranlıkta.'],
    ['kerem', 'Ya taşıyıcılar? Öğlen gelirlerse? Sabah. Sabah yapmalıyız. Piyano gitmeden.'],
    [N, 'Salih’in plan kâğıdının kenarına Nermin bir şey çiziyor. Küçük bir dalga. Yanına bir L. Sonra bir N. Sonra Feride’ye kalemi uzatıyor. Feride bir F çiziyor. Kâğıt bir an bir aile ağacına dönüyor.'],
    [N, 'Üç saat. Üç ses. Bir gece, bir akşam, bir sabah. Hepsi haklı. Hepsi bir şeyi riske atıyor. Herkes sana bakıyor.'],
    [N, 'Zeynep’in müvekkili Nermin’di. Bir vekâlet. Bir noterin gün batımında gelmesi. Alacakaranlık. Feride’nin saati.', 'vekil_nermin'],
    [N, 'Salih’e kayığı hazırlamayı söylemiştin. Kayık hazır. Hangi saatte ne olursa olsun, kayıkhanenin rıhtımında bir kayık bekliyor.', 'kayik_hazir'],
    [N, 'Salih’e kimsenin kaçmayacağını söylemiştin. Kapı açılacak, demiştin. Salih şimdi sana bakıyor, o sözü hatırlatarak.', 'kacis_yok'],
    [N, 'Nermin’e bırakmıştın kararı. Nermin bu gece bir saat söyledi. Ama gözleri sende. Bir kere bile kendi başına karar vermemiş biri gibi değil; bir kere de başkasına bırakmak isteyen biri gibi.', 'nermin_karar']],
    ipucu: 'Bir saat seç. Her saat bir kişiye güveniyor ve bir şeyi kaybetme riskini taşıyor.',
    choices: [
      { t: '“Gece yarısı. Nermin’in saatinde.”', to: 'i7a', set: 'plan_gece', guven: { salih: +1 } },
      { t: '“Alacakaranlıkta. Feride’nin saatinde. Mahkemeye yetişir.”', to: 'i7a', set: 'plan_aksam', guven: { feride: +1 } },
      { t: '“Sabah. Kerem’in saatinde. Piyano gitmeden.”', to: 'i7a', set: 'plan_sabah', guven: { kerem: +1 } }] },

  i7a: { set: 'kuzguncuk_oda', mood: 'yagmur', on: ['nermin', 'feride', 'salih', 'kerem'], lines: [
    ['nermin', 'Gece yarısı. Sağ ol. Elim yanılmasın. Bir kere yanılmasın.', 'plan_gece'],
    [N, 'Feride bir şey diyecek. Demiyor. Kerem saatine bakıyor, taşıyıcıları düşünüyor. Ama ikisi de başını sallıyor. Gece yarısı.', 'plan_gece'],
    ['feride', 'Alacakaranlık. Annem bu saati severdi. Hep pencerede dururdu. Ben de yanında. Kimse bir şey söylemezdi.', 'plan_aksam'],
    [N, 'Nermin bir an tereddüt ediyor. Sonra Feride’nin elini tutuyor. “Alacakaranlıkta gül ağacına yürüdüm” diyor. “Bir tel de çekerim.”', 'plan_aksam'],
    ['kerem', 'Sabah. Erken. Taşıyıcılar gelmeden. Ben piyanonun önünde dururum. Bir emlakçı taşıyıcıları bir saat oyalayabilir. Sözleşme okurum onlara. Hepsini.', 'plan_sabah'],
    [N, 'Nermin başını sallıyor. “Sabah” diyor. “Hiç sabah çekmedim. Elim sabahı bilmez. Öğrenir.” Sesi titremiyor. Elleri titriyor.', 'plan_sabah'],
    [N, 'Saat bire doğru herkes bir köşeye dağılıyor. Nermin Feride’nin yatağında, iki halının arasında. Salih sobanın başında, sandalyede. Kerem kanepede, ayakları dışarıda. Feride pencerede. Sen yanında.'],
    [N, 'Yağmur durmuş. Bulutlar açılıyor. Boğaz’ın üstünde bir yıldız. Feride yalıya bakıyor. Otuz yıl baktığı gibi. Sonra sana.']],
    next: 'i7b' },

  i7b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['kerem', 'feride'], lines: [
    [N, 'Gece yarısını yirmi geçe Kerem’in telefonu titriyor. Kerem uykulu, kanepeden doğruluyor. Zeynep. Bu saatte.'],
    [N, 'Kerem dinliyor. Bir şey söylemiyor. Yüzü önce şaşkın, sonra gergin, sonra bir şeyin içinde parlayan küçük bir umut. Telefonu kapatıp sana dönüyor. Fısıldıyor; Nermin uyumasın diye.'],
    ['kerem', 'Zeynep. Şirket kaydının onaylı sureti elinde. Tekne ruhsatı da. Sahil güvenliğin bu akşamki kaydı da. TERAS. Orhan Tekin. Saat beş kırk. Kuzguncuk açığı. Bir yalının deniz duvarının dibinde.'],
    [N, 'Onaylı suret. Zeynep’ten istemiştin. Bir hâkim mühür sever, demişti. Şimdi mühürlü bir kâğıt, bir teknenin bir duvarın dibinde ne aradığını soruyor.', 'kayit_onayli'],
    [N, 'Orhan’ın izini telefonundaki fotoğrafla yan yana koymuştun. Kerem’e o iki fotoğrafı gönderiyorsun. Kerem Zeynep’e iletiyor. Zeynep’ten bir dakika sonra tek kelime: “Çentik.”', 'ayakkabi_karsilasti'],
    [N, 'Orhan’a teslim tutanağını yazdırmıştın. Cebindeki kâğıdı Kerem’e gösteriyorsun. Kerem fotoğrafını çekip Zeynep’e gönderiyor. Cevap: “R. Aynı R. Bunu bir bilirkişiye götürürüm.”', 'yazdirdi'],
    ['kerem', 'Bir şey daha. Nazan Hanım. Annem. Yarın akşam yalıya gelmek istiyor. Feride’yi görmek için. Dört kat inecek, bir arabaya binecek, bir yokuş çıkacak. Oksijen makinesiyle. Ben “Anne, olmaz” dedim. “Sen beni büyüttün, ben seni taşırım” dedi.', 'nazana_feride'],
    [N, 'Feride pencereden dönüyor. Kerem’in son cümlesini duymuş. Yüzünde bir şey. Bir yabancının, annesinin eski komşusunun, dört kat merdiveni onun için inecek olması.', 'nazana_feride'],
    [N, 'Zeynep’e Nermin’in gaiplik kararının nasıl düşeceğini sormuştun. Kerem bir şey daha ekliyor: Zeynep bir doktor ayarlamış. Sabah gelecek. Gün ışığına çıkamayan bir kadın için bir rapor.', 'gaiplik_sordu'],
    ['kerem', 'Zeynep diyor ki: elimizdeki her şey bir resmin kenarları. Ortası eksik. Ortası o kâğıt. Kâğıt gelirse resim tamam.'],
    [N, 'Kerem telefonu kapatıp kanepeye geri uzanıyor. Ama gözleri açık. Tavana bakıyor. Bir süre sonra fısıldıyor: “Uyuyamayacağım.” Sonra uyuyor.']],
    next: 'i8' },

  i8: { set: 'kuzguncuk_oda', bolum: 'Gece 03.00', mood: 'gece', on: ['feride'], lines: [
    [N, 'Saat üç. Feride’nin eli koluna değiyor. Uyandırmak için değil; uyanık olduğunu bildiği için.'],
    [N, 'Sobanın ateşi küllenmiş. Odada yalnızca uyuyanların nefesi ve saatin tıkırtısı. Feride’nin evinde saat çalışıyor. Yalınınki yıllar önce durmuştu.'],
    [N, 'Pencereden yalıya bakıyorsunuz. Yalının bütün ışıkları yanıyor. Salon, mutfak, üst kat, genç kız odası. Elektrik gelmiş. Ama siz hepsini söndürüp çıkmıştınız.'],
    [N, 'Bir gölge salonun penceresinin önünden geçiyor. Sonra bir tane daha. İki gölge. Biri uzun, palto omuzlarında. Öbürü daha kısa, bir şey taşıyor.'],
    [N, 'Feride’nin nefesi camı buğuluyor. Eliyle siliyor. Yine buğuluyor. Bir şey söylemiyor; ama eli koluna yapışmış, bırakmıyor.'],
    [N, 'Bahçe yolunda bir minibüs. Farları kapalı. Arka kapısı açık. Taşıyıcılar öğlen gelecekti. Saat üç.'],
    ['feride', 'Piyano. Piyanoyu alıyorlar. Gece. Şimdi. Annemin kâğıdıyla birlikte.'],
    [N, 'Bahçede, gece yarısından önce, Feride’nin elini tutmuştun. Kal, demişti. Şimdi aynı el koluna değiyor. Bu kez bir şey istemiyor. Yalnızca orada olduğunu söylüyor.', 'feridenin_eli'],
    [N, 'Bahçede Kerem’in omzuna yaslanmıştın. Kerem şimdi kanepede uyuyor, kolu kanepeden sarkmış. Uyandırmaya kıyamıyorsun. Bir an.', 'keremin_omzu'],
    [N, 'Dün gece kimseyi seçmemiştin; Salih’in yanında beklemiştin. Salih şimdi uyuyor. Feride uyanık. Bu gece de kimseyi seçmeden, bir pencerenin önünde, bir kadının yanındasın.', 'yalniz_kaldi'],
    [N, 'Salih sandalyesinde uyuyor. Kerem kanepede, ağzı açık. Nermin içeride, iki halının arasında. Herkes bir fırtınadan sonraki ağır uykunun içinde.'],
    [N, 'Orhan’ı sudan çıkarmıştın. Ölçerim, demişti, titreyerek. O adam bu gece buraya gelemez. Bu gölgelerden biri o değil.', 'orhani_kurtardi'],
    [N, 'Orhan’ın çantası sende. Bıçak, pense, tebeşir. Bu gece onun araçları olmadan gelmişler. Başka araçlarla.', 'cantayi_aldi'],
    [N, 'Orhan’ı sahil güvenlik aldı. Motor arızası, dedi. Bir saat sonra salıverilmiş olmalı. Bu gölgelerden biri o olabilir.', 'sahil_guvenlik']],
    ipucu: 'Gece üç, yalıda iki gölge. Tek gidersen hızlı olursun, Kerem’i uyandırırsan bir ışığın olur, Salih’i uyandırırsan bir anahtarın.',
    choices: [
      { t: 'Kimseyi uyandırma. Tek başına, sessizce git.', to: 'i8a', set: 'yaliya_yalniz', guven: { sir: +1 } },
      { t: 'Kerem’i uyandır: “Işık lazım.”', to: 'i8a', set: 'kerem_isik', guven: { kerem: +1 } },
      { t: 'Salih’i uyandır. Yalının anahtarı onda.', to: 'i8a', set: 'salih_uyandi', guven: { salih: +1 } }] },

  i8a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem?kerem_isik', 'salih?salih_uyandi'], lines: [
    [N, 'Feride’ye parmağını dudağına götürüyorsun. Kapıdan çıkıyorsun. Bahçe duvarını ıslak taşlara basarak aşıyorsun. Kalbin kulaklarında.', 'yaliya_yalniz'],
    [N, 'Kerem bir anda uyanıyor. “Ne? Ne oldu?” Pencereyi gösteriyorsun. Kerem’in yüzü bembeyaz. Sonra telefonunun fenerini yakıyor. Eli titremiyor. “Işık tutarım” diyor. “Benim yeteneğim.”', 'kerem_isik'],
    [N, 'Salih’in omzuna dokunuyorsun. Gözlerini açıyor. Pencereye bakıyor. Bir şey söylemeden kalkıyor. Şapkasını alıyor. Cebinden yalının kapısının otuz yıllık anahtarını çıkarıyor.', 'salih_uyandi'],
    ['salih', 'Benim kapımdan gece girilmez. Otuz yıl girilmedi.', 'salih_uyandi'],
    [N, 'Yalının bahçesinde minibüsün motoru çalışıyor. Siz yaklaşırken farları bir an yanıyor, gözlerinizi kamaştırıyor. Sonra minibüs geri geri gidiyor, yokuşu tırmanıyor, karanlıkta kayboluyor.'],
    [N, 'Arkasından siyah, uzun bir araba. Yavaşça. Pencere bir an aralanıyor. İçeriden bir el. Bir çakmak. Tık. Pencere kapanıyor. Araba gidiyor.'],
    [N, 'Bahçe yolunda tekerlek izleri. Çamurda derin, iki sıra. Ve izlerin arasında, minibüsün arka kapısının önünde, iki çift ayakkabı izi. Biri büyük, kaymaz, balık kılçığı. Öbürü ince, düz, pahalı, deri tabanlı. Tayfun bu gece kendi ayaklarıyla gelmiş.'],
    [N, 'Bir haftadır karanlıkta yürümeyen, yürüten adam. Bu gece kendisi yürümüş. Acele ediyor. Acele eden adam hata yapar, derdi Salih.'],
    [N, 'Yalının kapısı açık. Salonun ışığı yanıyor. İçeri giriyorsun.']],
    next: 'i9' },

  i9: { set: 'yali', bolum: 'Gece 03.30', mood: 'gergin', on: ['feride', 'kerem?kerem_isik', 'salih?salih_uyandi'], son: true, lines: [
    [N, 'Piyano yerinde değil. Bir metre kaymış, kapıya doğru. Ayaklarının altında taşıma rulmanları. Gövdesi kalın, gri battaniyelere sarılmış, bantlanmış. Bir paket gibi.'],
    [N, 'Taşıyamamışlar. Bir fırtına gecesi, iki adam, bir piyano. Yokuşun başında bir minibüs. Ama yarım bırakmışlar. Ya da bir şey onları ürkütmüş. Sizin ışığınız mı, bir ses mi?'],
    [N, 'Battaniyelerin üstünde, piyanonun kapağının olduğu yerde, bir zarf. Krem rengi, kalın kâğıt. Üstünde zarif, eğik bir el yazısıyla tek kelime: Bekçi.'],
    [N, 'Zarfı açıyorsun. İçinde bir kartvizit. Tayfun Sabuncuzade. Arkasında aynı zarif el yazısı.'],
    [N, '“Fırtına taşıyıcıları geciktirdi. Önemli değil. Yarın, on dört kasım gecesi, saat dokuzda noter yalıda olacak. Bir gün erken. Mahkemenin süresi doluncaya kadar beklemeye gerek yok; satış vaadi imzalanır, teslim yapılır. Piyano da benimle gelir. Siz de lütfen orada olun. Anahtarlar için. T.S.”'],
    [N, 'On dört kasım gecesi. Mahkemenin süresi akşam doluyor. Tayfun dokuzda gelecek. Elinde bir noter, bir kalem, bir kamyon. Ve gece yarısına üç saat kala.'],
    [N, 'Battaniyelerin bir köşesi kaldırılmış. Biri piyanonun içine bakmış. Feneri tutuyorsun. Çekiç yerinde. Levha yerinde. Ama levhanın kenarına, Orhan’ın çiziklerinin yanına, yeni bir şey sürülmüş. Bir yağ. Biri levhayı yağlamış. Bir sonraki denemeye hazır.'],
    [N, 'Telin kesik ucunu aşağıda halkaya bağlamıştın. Yukarıdaki uç burada, oluğun içinde. Dokunulmamış. Ama yarın biri dokunacak. Ya siz, ya onlar.', 'tel_baglandi'],
    [N, 'Mahzen kapısı açık. Merdivenden aşağı su sesi. Su çekiliyor. Yavaşça. Yarın sabah mahzen yeniden mahzen olacak.'],
    ['feride', 'Bir gün erken. Annemin gecesinde. Elli beş yıl sonra aynı gece, bir adam bir kâğıt imzalatmaya geliyor. Necdet’in oğlu. Aynı gece.'],
    [N, 'Feride piyanonun battaniyesine elini koyuyor. Battaniyenin altında, tahtanın içinde, elli santim ötede, annesinin kâğıdı.'],
    [N, 'Kerem telefonunun fenerini piyanoya tutuyor. Battaniyelerin bantlarına, rulmanlara, zarfa. Işık titremiyor. Bir haftada bir emlakçının eli bir bekçinin eline dönmüş.', 'kerem_isik'],
    [N, 'Salih kapının eşiğinde. Otuz yıllık anahtar avucunda. Piyanoya bakıyor, zarfa, sana. “Benim kapımdan gece girdiler” diyor. Sesi kırık değil. Öfkeli.', 'salih_uyandi'],
    [N, 'Pencereden bahçeye bakıyorsun. Gül ağacı. Fırtına onu eğmiş ama kırmamış. Tek goncası gece boyunca açılmış. Tam açılmış. Kıpkırmızı. Kasımda. Kimse beklemezken.']],
    gelecek: 'Gelecek bölüm, final: On Dördüncü Gece. Bir tel, bir levha, bir kâğıt. Bir noter, bir kamyon, bir çakmak. Ve elli beş yıldır her on dört kasım gecesi bu evde bir kız kayboluyor. Bu gece kimse kaybolmayacak. Ya da herkes.' }
} };
