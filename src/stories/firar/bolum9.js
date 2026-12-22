import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 9: "Kına Gecesi"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: bahce (babaannenin avlusu, kına gecesi; zeytinlik, gece), ev (babaannenin odası).
// KARAKTERLER: nebahat, husnu, nehir, baris, gonul, anne, baba, turan, efe, haluk, memur (telefonda).
// Okunan önceki bayraklar: rusvet_red / rusvet_oyun / rusvet_kabul, delil_vekalet, delil_banka, delil_tapu, delil_epikriz, delil_kooperatif,
//   kimlik_al / baba_verdi / kimlik_babada / kimlik_birak, not_goster, rapor_temiz / rapor_supheli, noter_nehir / noter_baris / noter_ikisi,
//   gonul_dost / gonul_soz, efe_baba_yaz, haluk_anla / haluk_kars, el_haluk.
// Bu bölümün bayrakları:
//   tepsi_sen / tepsi_nehir / tepsi_gonul         kına tepsisini kim taşıyor
//   an_baris / an_nehir / an_aile                 ceviz ağacının altında kiminle
//   yuz_banka / yuz_vekalet / yuz_kayit / yuz_baba   zeytinlikte Turan'la yüzleşme (yuz_vekalet, yuz_kayit: Turan itiraf eder)
//   sir_sahiplen / sir_gul / sir_babaanne         Facebook sırrı ortaya dökülünce
//   sahit_baba / sahit_gonul / sahit_sen          nikâh şahidi kim olsun

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'bahce', mood: 'gece', bolum: 'Bölüm 9 · Kına Gecesi', on: ['nebahat', 'nehir', 'gonul'], lines: [
      [N, 'Kına gecesi. Babaannenin avlusu. Asmanın dallarına kırmızı tüller asılmış, lambaların arasına mumlar dizilmiş. Köyün bütün kadınları gelmiş. Kırk kişi, belki elli. Herkes bir tabak getirmiş.'],
      [N, 'Ortada bir sandalye. Kırmızı kadife örtülü. Babaannen oturuyor. Başında kırmızı, pullu bir duvak. Yetmiş dokuz yaşında, ilk defa duvak takıyor. Rahmetli dedenle evlenirken kına gecesi yapılmamış. “Aceleydi” diyor. “Görücü usulü acele olur.”'],
      [N, 'Kadınlar türkü söylüyor. Yanık, uzun, gelinin anasından ayrılışını anlatan türküler. Ama babaannenin anası çoktan yok. O yüzden kadınlar sözleri değiştiriyor: “Kızım gitme” yerine “Gelinimiz geç kaldı.” Herkes gülüyor, sonra ağlıyor, sonra yine gülüyor.'],
      [N, 'Erkekler avlunun öbür ucunda, ceviz ağacının altında. Hüsnü Kaptan bir sandalyede, Barış yanında. Haluk Bey biraz uzakta, elinde çay. Baban Turan Amca’yı bekliyor. Turan Amca gelmedi henüz.'],
      [N, 'Nehir kapıdan giriyor. Tulumunu çıkarmış, bir elbise giymiş. Saçları açık. Kimse onu böyle görmemiş. Köyün kadınları fısıldaşıyor: “Muhtar da elbise giyermiş.”'],
      [N, 'Kına tepsisi hazır. Bakır tepside yoğrulmuş kına, etrafında mumlar. Geleneğe göre tepsiyi gelinin yakınlarından biri taşır, mumlar yanarken gelinin etrafında döner. Bekâr bir genç taşırsa sırası çabuk gelir derler.'],
      ['nebahat', 'Tepsiyi kim taşıyacak? Bekâr biri olsun. Kısmeti açılsın.'],
      [N, 'Kadınlar birbirine bakıyor. Sonra hepsi sana bakıyor. Bir de Nehir’e. Bir de, nedense, Gönül Hala’ya. Gönül Hala kızarıyor. “Ben bekâr sayılır mıyım?” diye soruyor. Kadınlar kahkahayı basıyor. “Sayılırsın!”']],
      ipucu: 'Tepsiyi kim taşırsa, bu gece kimin kısmetinin açılacağı konuşulacak. Köy bunu unutmaz.',
      choices: [
        { t: 'Tepsiyi sen al. Mumlar yanarken babaannenin etrafında dön.', to: 'i0b', set: 'tepsi_sen', guven: { nebahat: +1 } },
        { t: '“Nehir taşısın. Bu nikâhı o kurdu.”', to: 'i0b', set: 'tepsi_nehir', guven: { nehir: +1 } },
        { t: '“Gönül Hala taşısın. Herkesin kısmeti açılsın.”', to: 'i0b', set: 'tepsi_gonul', guven: { baba: +1 } }] },

    i0b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'nehir', 'gonul'], lines: [
      [N, 'Tepsiyi alıyorsun. Mumların sıcaklığı yüzüne vuruyor. Kadınlar türküye başlıyor, sen babaannenin etrafında dönüyorsun. Bir tur, iki tur, üç tur. Babaannen sana bakıyor, gözleri ıslak.', 'tepsi_sen'],
      [N, 'Üçüncü turda bir kadın bağırıyor: “Bu çocuğun kısmeti açıldı! Kim alacak?” Bütün avlu ceviz ağacına, erkeklere doğru dönüyor. Barış birden çayına bakıyor. Nehir birden tavana. Sen tepsiyle, ortada.', 'tepsi_sen'],
      [N, 'Nehir tepsiyi alıyor. Bir an tereddüt ediyor, bir muhtarın kına tepsisi taşıması köyde konuşulur. Sonra dönmeye başlıyor. Kadınlar alkışlıyor. Mumların ışığı Nehir’in yüzünü turuncuya boyuyor.', 'tepsi_nehir'],
      [N, 'Üçüncü turda Nehir sana bakıyor. Bir saniye. Mumların arasından. Gözlerinde bir şey var. “Sen istedin bunu” der gibi. Ya da “teşekkür ederim.” Belki ikisi birden.', 'tepsi_nehir'],
      [N, 'Gönül Hala tepsiyi alıyor. Elleri titriyor, mumlar sallanıyor. Babaanneye bakıyor. Babaannen başını sallıyor. Gönül Hala dönmeye başlıyor, ağlayarak, gülerek, ikisini birden yaparak.', 'tepsi_gonul'],
      [N, 'Üçüncü turda Haluk Bey ceviz ağacının altından kalkıyor. Avlunun ortasına geliyor. Gönül Hala’nın tepsisinden bir mumun söndüğünü görmüş, çakmağıyla yakıyor. Gönül Hala’ya bakıyor. Gönül Hala ona bakıyor. Bütün avlu bunu görüyor.', 'tepsi_gonul'],
      [N, 'Kadınlardan biri “Ooo!” diye bağırıyor. Haluk Bey kıpkırmızı, yerine dönüyor. Gönül Hala tepsiyi bırakıp yüzünü kapatıyor. Babaannen kahkaha atıyor, duvağı kayıyor.', 'tepsi_gonul'],
      [N, 'Sonra kına yakılıyor. Babaannenin avucuna. Kadınlar avucuna bir altın koyuyor, kınayı üstüne kapatıyor, kırmızı bir bezle bağlıyor. Babaannen avucunu sıkıyor. “Hüsnü’nün avucuna da” diyor.'],
      [N, 'Ceviz ağacının altında bir hareket. Hüsnü Kaptan ayağa kalkıyor, avlunun ortasına geliyor. Kadınların arasına. Köyde ilk defa bir erkeğe kına yakılacak. Kadınlar önce şaşırıyor, sonra zılgıt çekiyor.'],
      [N, 'Hüsnü avucunu açıyor. Nasırlı, halat izli, seksen bir yıllık bir avuç. Babaannen kendi kınalı parmağıyla Hüsnü’nün avucuna bir şey çiziyor. Bir halka. Sonra halkanın içine küçük bir çizgi. Bir halat.']],
      next: 'i0c' },

    i0c: { set: 'bahce', mood: 'gece', on: ['nebahat', 'anne', 'gonul'], lines: [
      [N, 'Kına yakıldıktan sonra kadınlar babaannenin etrafına toplanıyor. Biri çay dağıtıyor, biri çekirdek. Yaşlı bir teyze, köyün en yaşlısı, doksan iki yaşında, babaannenin elini tutuyor.'],
      [N, 'Teyze soruyor: ilk düğününü anlatsana Nebahat. Rahmetli Necmi’yle. Kadınlar susuyor. Gönül Hala doğruluyor. Annen çay bardağını bırakıyor. Bu hikâyeyi kimse bilmiyor.'],
      ['nebahat', 'Necmi iyi bir adamdı. Bunu bilin. Görücü geldi, kahve pişirdim, tuz koymadım. Kızlar tuz koyar ya, damat içebilecek mi diye. Ben koymadım. Neden biliyor musunuz?'],
      ['nebahat', 'Çünkü umurumda değildi. Hüsnü’den mektup gelmemişti. Kim gelirse gelsin dedim. Necmi kahveyi içti, “şekeri az” dedi. Gülümsedi. O gülümsemeyle evlendim.'],
      [N, 'Kadınlar gülüyor. Doksan iki yaşındaki teyze başını sallıyor. “Benimki tuzlu kahveyi içti, sonra üç gün konuşmadı” diyor. Kahkahalar.'],
      ['nebahat', 'Necmi on bir yıl yaşadı benimle. Necati on yaşındaydı öldüğünde. Gönül altı. Turan on beş, ilk karısından. Üçünü ben büyüttüm, makinenin başında. Necmi bana hiç kızmadı. Bir kere bile. Ben de onu sevdim. Başka türlü. Ama sevdim.'],
      [N, 'Gönül Hala annesinin dizine başını koyuyor. Altı yaşındaki kız gibi. Babaannen saçlarını okşuyor. Kınalı parmakları kızıl saçların arasında.'],
      ['gonul', 'Anne, babamı hatırlıyor musun? Ben hatırlamıyorum. Sadece bir ceket. Kahverengi bir ceket. Hep onu giyerdi.'],
      ['nebahat', 'O ceket hâlâ sandıkta. Naftalinli. Yarın Necati giysin isterim. Babası da nikâhta olsun.'],
      [N, 'Annen ağlamaya başlıyor. Sessizce. Annen hep sessizce ağlar. Gönül Hala’nın aksine. Kadınlar bir türkü tutturuyor, yavaş, ağıt gibi ama ağıt değil. Bir veda. Bir de bir karşılama.'],
      [N, 'Barış uzaktan bakıyor. Hüsnü de. Hüsnü kasketini çıkarmış, dinliyor. Necmi’nin adı geçince başını eğiyor. Bir saygı. İki adam, bir kadını iki ayrı ömürde sevmiş.']],
      next: 'i1' },

    i1: { set: 'bahce', mood: 'gece', on: ['baris', 'nehir'], lines: [
      [N, 'Gece yarısına doğru kalabalık dağılmaya başlıyor. Kadınlar tabaklarını topluyor, türküler sessizleşiyor. Mumların bir kısmı sönmüş, bir kısmı hâlâ yanıyor.'],
      [N, 'Avlunun arka tarafında, kuyunun yanında, ceviz ağacının gölgesinde biri oturuyor. Barış. Elinde bir çay bardağı, avucunda bir kına lekesi. Hüsnü zorla yaktırmış ona da. “Damadın torunu” diye.'],
      [N, 'Avlunun kapısında da biri duruyor. Nehir. Gidiyor mu, kalıyor mu, belli değil. Elinde ayakkabıları, çıplak ayakla. Elbisesinin eteğinde kına izleri.'],
      [N, 'Babaannen sedirde, Gönül Hala ve annenle. Üçü bir şey konuşuyor, alçak sesle. Babaannen seni görünce el sallıyor. “Gel” diyor eliyle. “Gel otur.”'],
      [N, 'Üç yön var. Ceviz ağacının altı. Avlunun kapısı. Babaannenin sedirinin yanı. Bu gece bir yöne gideceksin. Yarın on birde nikâh var. Ondan önce bir şey söylenmezse belki hiç söylenmez.'],
      [N, 'Barış seni görüyor. Bardağını kaldırıyor, hafifçe. Dün iskelede ya da bugün pikapta ya da Bozkurt’un halısının yanında, bir şey başlamıştı aranızda.', 'baris>=3'],
      [N, 'Nehir seni görüyor. Ayakkabılarını havaya kaldırıyor, “gidiyorum” der gibi. Ama gitmiyor. Bekliyor. Bir muhtar bekletmez. Ama bu gece bekliyor.', 'nehir>=3']],
      ipucu: 'Bu gece söylenmeyen söz, yarın nikâh masasında bir sandalye kadar ağır olur.',
      choices: [
        { t: 'Ceviz ağacına yürü, Barış’ın yanına otur.', to: 'i1b', set: 'an_baris', if: 'baris>=3', guven: { baris: +1 } },
        { t: 'Avlunun kapısına yürü, Nehir’e “Gitme” de.', to: 'i1b', set: 'an_nehir', if: 'nehir>=3', guven: { nehir: +1 } },
        { t: 'Babaannenin yanına git, sedire otur.', to: 'i1b', set: 'an_aile', guven: { nebahat: +1 } }] },

    i1b: { set: 'bahce', mood: 'gece', on: ['baris', 'nehir', 'nebahat'], lines: [
      [N, 'Barış’ın yanına oturuyorsun. Kuyunun taşı soğuk. Barış bir süre bir şey söylemiyor. Sonra avucunu açıp kına lekesini gösteriyor.', 'an_baris'],
      ['baris', 'Bu üç gün çıkmazmış. Yarın uçuşum yok, iznim on gün daha. Sonra Tokyo. Avucumda kınayla Tokyo’ya gideceğim. Yolcular soracak.', 'an_baris'],
      ['baris', 'Ne diyeceğim biliyor musun? “Dedem evlendi. Ben de bir minibüste, bir halının yanında, bir sırrı olan birine...” Sonra susacağım. Çünkü gerisini bilmiyorum.', 'an_baris'],
      [N, 'Barış sana bakıyor. Gerisini sen söyleyeceksin, belli. Ya da söylemeyeceksin. Kuyunun içinden bir damla su sesi geliyor, yankılanarak.', 'an_baris'],
      [N, 'Nehir’e yürüyorsun. “Gitme” diyorsun. Nehir ayakkabılarını yere bırakıyor. Sana bakıyor. Mumların ışığı yüzünün bir yarısında.', 'an_nehir'],
      ['nehir', 'Ben hiçbir yere gitmem zaten. Ben kalan biriyim. Sen gideceksin. Bayramdan sonra. İstanbul’a, Excel tablolarına, bilmem ne.', 'an_nehir'],
      ['nehir', 'Ama bayram üç gün sürer. Bir de nikâh var. Belki dört. Dört gün az değil. Nebahat Hanım elli dokuz yıl bekledi, ben dört gün beklerim.', 'an_nehir'],
      [N, 'Nehir gülüyor. Kısa, net. Sonra elini uzatıyor. Avucunda kına var, kadınlar onun da avucuna yakmış. Elini tutuyorsun. Kına ellerinize bulaşıyor. Yarın ikinizin de avucu kırmızı olacak.', 'an_nehir'],
      [N, 'Babaannenin yanına oturuyorsun. Babaannen başını omzuna yaslıyor. Duvağı kaymış, saçları dağılmış, kınalı avucu dizinde.', 'an_aile'],
      ['nebahat', 'Biliyor musun, elli dokuz yıl önce kınam yakılsaydı, avucuma Hüsnü’nün adını yazdırırdım. Kimse görmesin diye ters. Şimdi düz yazdırdım. Herkes görsün.', 'an_aile'],
      ['nebahat', 'Sen de bir gün birinin adını avucuna yazdıracaksın. Ters yazdırma. Söz ver bana.', 'an_aile'],
      [N, 'Tam o sırada avlunun kapısından baban giriyor. Yüzü sert. Sana bakıyor, başıyla işaret ediyor. Gel. Zamanı geldi.'],
      [N, 'Baban fısıldıyor: Turan Amca kına gecesine gelmemiş. Zeytinlikte. Biri onu orada görmüş, el feneriyle ağaçların arasında dolaşırken. Baban gidecek. Yanında sen de olacaksın. Söz vermiştin.']],
      next: 'i2' },

    i2: { set: 'bahce', mood: 'gece', on: ['turan', 'baba'], lines: [
      [N, 'Zeytinlik. Gece. Ay yarım, ağaçların gölgeleri toprağa uzanmış. Ağustos böcekleri susmuş. Sadece rüzgâr, gümüş yaprakların arasından geçerken hışırdıyor.'],
      [N, 'Turan Amca en yaşlı ağacın dibinde oturuyor. Dedenin dedesinden kalma ağaç. Elinde bir el feneri, söndürülmüş. Yanında bir şişe. Turanoil değil. Rakı.'],
      [N, 'Sizi görünce kalkmıyor. Sadece başını kaldırıyor. Yüzü ay ışığında yorgun, yaşlı, gülümsemesiz. İlk defa gülümsemiyor.'],
      ['turan', 'Necati. Geldin mi? Yeğenimi de getirmişsin. İyi. Sen her zaman birini getirirsin. Tek başına gelemezsin.'],
      ['baba', 'Abi. Annemin kimliğini ver. Ve bana söyle. Bu zeytinliğe ne yaptın?'],
      [N, 'Turan Amca gülüyor. Acı bir gülüş. Şişeden bir yudum alıyor.'],
      ['turan', 'Ne mi yaptım? Kırk yıl bu zeytinliği işledim. Sen İstanbul’a gittin, gümrükte memur oldun. Gönül evlendi, gitti. Ben kaldım. Annem İstanbul’a gitti, ben kaldım. Her hasatta ben. Her budamada ben. Her dolu yağdığında ben.'],
      ['turan', 'Sonra bir marka kurdum. Turanoil. Almanya’ya satacaktım. Batırdım. Bankaya borçlandım. Bir şey ipotek etmem lazımdı. Kendi evim zaten ipotekli. Annemin zeytinliği... bir imza.'],
      [N, 'Baban bir şey söylemiyor. Abisine bakıyor. Kırk yıllık bir hayranlık, kırk yıllık bir “abim bilir”, gözlerinin önünde dağılıyor.'],
      [N, 'Turan Amca sana dönüyor. Gözleri kısık.'],
      ['turan', 'Ama annem imzaladı. Vekâletname var. Noterde. Yasal. Ben yasa dışı bir şey yapmadım. İspat edemezsin.'],
      [N, 'Ceplerinde ne varsa onunla konuşacaksın. Zeytinlik karanlık, ay yarım, baban yanında. Turan Amca bekliyor. Kanıtın olmadığını umarak.']],
      ipucu: 'Turan Amca ancak kaçamayacağı bir şeyle karşılaşırsa duvarı yıkılır. Elinde ne varsa, şimdi onu kullanacaksın.',
      choices: [
        { t: 'Banka ihtarnamesini çıkar: “Borçlu Turanoil. Malik babaannem. Haberi yok.”', to: 'i2b', set: 'yuz_banka', if: 'delil_banka', guven: { baba: +1 } },
        { t: '“O gün babaannem Balıkesir’deydi amca. İki gözü bantlı. Noterdeki koyu gözlüklü kadın kimdi?”', to: 'i2b', set: 'yuz_vekalet', if: 'delil_vekalet', guven: { baba: +1, nebahat: +1 } },
        { t: 'Telefonu çıkar, kaydı oynat. Turan Amca’nın kendi sesi: “Annem hiçbir şey öğrenmez.”', to: 'i2b', set: 'yuz_kayit', if: 'rusvet_oyun', guven: { baba: +1 } },
        { t: 'Hiçbir şey çıkarma. “Baba, sen konuş. O senin abin.”', to: 'i2b', set: 'yuz_baba' }] },

    i2b: { set: 'bahce', mood: 'gece', on: ['turan', 'baba'], lines: [
      [N, 'İhtarnameyi çıkarıyorsun. Turan Amca kâğıdı görünce yüzü değişiyor. “Bunu nereden buldun?” diye fısıldıyor. Sonra anlıyor. Çanta. Gönül. Kendi kurduğu tuzak.', 'yuz_banka'],
      ['turan', 'Evet. İpotek var. Borç var. Ama vekâletname yasal. Annem imzaladı. Bunu kimse değiştiremez.', 'yuz_banka'],
      ['baba', 'Annem imzaladı mı abi? Gözlerine bakarak söyle. Annem imzaladı mı?', 'yuz_banka'],
      [N, 'Turan Amca kardeşinin gözlerine bakamıyor. Yere bakıyor. Bir şey söylemiyor. Sessizlik bir itiraf gibi, ama tam değil.', 'yuz_banka'],
      [N, 'Söylüyorsun. Tarih, saat, hastane, kâtibin notu. Koyu gözlük, başörtüsü, konuşmayan bir kadın. Turan Amca’nın elinden şişe kayıyor, toprağa düşüyor, rakı akıyor.', 'yuz_vekalet'],
      ['turan', 'Kâtip mi söyledi? O ihtiyar... Hatırlamaz sanıyordum. Üç yıl oldu.', 'yuz_vekalet'],
      ['baba', 'Kimdi abi? O masaya kimi oturttun annemin yerine?', 'yuz_vekalet'],
      ['turan', 'Kayınvalidem. Rahmetli. Annemle aynı boyda, aynı yaştaydı. Koyu gözlük taktırdım. Konuşmadı. İmzayı ben öğrettim ona, bir hafta çalıştık. Annem hastanedeydi, gözleri kapalıydı. Hiç bilmedi. Kimse bilmedi.', 'yuz_vekalet'],
      [N, 'Kaydı oynatıyorsun. Turan Amca’nın sesi gecenin içinde yankılanıyor: “Annem hiçbir şey öğrenmez. Yarın noterde kâğıtları hazırlarız.” Turan Amca kendi sesini duyunca irkiliyor.', 'yuz_kayit'],
      ['turan', 'Beni kaydettin. Yeğenim beni kaydetti. Elimi sıktın, gülümsedin, kaydettin.', 'yuz_kayit'],
      [N, 'Turan Amca gülüyor. Bu sefer gerçekten. Acı ama gerçek. “Bana çekmişsin” diyor. “Gerçekten bana çekmişsin.” Sonra yüzünü ellerine gömüyor. Konuşmaya başlıyor. Vekâletname, noter, kayınvalidesi, koyu gözlük. Her şeyi.', 'yuz_kayit'],
      [N, 'Babana dönüyorsun. Baban bir an şaşırıyor. Sonra abisine dönüyor. Konuşmuyor. Sadece abisinin yanına, ağacın dibine oturuyor. Toprağa. Kardeş kardeşin yanına.', 'yuz_baba'],
      ['baba', 'Abi. Kırk yıl sana inandım. Gümrükte bir müdür bana rüşvet teklif ettiğinde seni aradım, ne yapayım diye. Sen “yapma” dedin. Hatırlıyor musun? “Bizim ailede eğri iş yapılmaz” dedin.', 'yuz_baba'],
      [N, 'Turan Amca bir şey söylemiyor. Uzun bir sessizlik. Sonra ayağa kalkıyor, el fenerini yakıyor. “Annemin kimliği yarın on birde masada olacak” diyor. “Gerisini de mahkeme konuşsun.” Ağaçların arasında kayboluyor.', 'yuz_baba'],
      [N, 'Turan Amca gömleğinin cebinden bir kart çıkarıyor. Babaannenin kimliği. Babana uzatıyor. Baban alıyor. Turan Amca’nın elleri titriyor.', 'yuz_vekalet'],
      [N, 'Turan Amca gömleğinin cebinden bir kart çıkarıyor. Babaannenin kimliği. Babana uzatıyor. Baban alıyor. Turan Amca’nın elleri titriyor.', 'yuz_kayit'],
      ['turan', 'Anneme söyleyin. Ben söyleyemem. Yarın nikâhta olurum ya da olmam. Bilmiyorum. Yüzüne bakamam.', 'yuz_vekalet'],
      ['turan', 'Anneme söyleyin. Ben söyleyemem. Yarın nikâhta olurum ya da olmam. Bilmiyorum. Yüzüne bakamam.', 'yuz_kayit'],
      [N, 'Zeytinlikten dönerken baban bir şey söylemiyor. Ama bir ağacın yanında duruyor, gövdesine elini koyuyor. Dedenin diktiği ağaç. Baban başını gövdeye yaslıyor. Bir dakika. Sonra yürümeye devam ediyor.']],
      next: 'i2c' },

    i2c: { set: 'bahce', mood: 'gece', on: ['baba'], lines: [
      [N, 'Zeytinlikten köye dönen toprak yol. Ay arkanızda, gölgeleriniz önünüzde uzanıyor. Baban yavaş yürüyor. Elleri cebinde. Bir şey düşünüyor.'],
      ['baba', 'Biliyor musun, abim beni bisiklete bindirmeyi öğretmişti. Bu yolda. Ben sekiz yaşındaydım, o on üç. Arkamdan tuttu, bıraktı, ben düştüm. Kalktım. Yine tuttu, yine bıraktı.'],
      ['baba', 'Onuncu seferde düşmedim. Arkama baktım, abim yoktu. Kırk metre geride, gülüyordu. Ben onu tutuyor sanmıştım. Meğer çoktan bırakmış.'],
      [N, 'Baban duruyor. Yolun kenarındaki bir taşa oturuyor. Sen de yanına oturuyorsun. Köyün ışıkları uzakta, kına gecesinin türküleri rüzgârla geliyor.'],
      ['baba', 'Kırk yıl abimin arkamda olduğunu sandım. Gümrükte bir sorun olsa abimi arardım. Evlenirken abime sordum. Sen doğduğunda abime haber verdim ilk. Meğer abim çoktan bırakmış. Ben fark etmemişim.'],
      [N, 'Baban gözlüğünü çıkarıp siliyor. Gömleğinin ucuyla. Gözlük temiz, ama siliyor. Bir şey yapmak için.'],
      ['baba', 'Şimdi düşmedim ama. Bu sefer düşmedim. Sen tuttun galiba. Ya da annem. Ya da o kaptan. Bilmiyorum.'],
      [N, 'Baban kalkıyor. Elini uzatıyor, seni de kaldırıyor. Bir an elini bırakmıyor. Sonra bırakıyor. Kırk metre önden yürümeye başlıyor. Dönüp bakmıyor. Ama adımları hafif.'],
      [N, 'Köyün girişinde, muhtarlığın önünde, Nehir’in pikabının farları yanıyor. Bir de kahvehanenin ışığı. Kahvehanede Hüsnü ile köyün amcaları bir şey kutluyor, belli. Okeyde beşinci eli kazanmış olmalı.']],
      next: 'i3' },

    i3: { set: 'ev', mood: 'gece', on: ['nebahat', 'baba', 'anne', 'gonul'], lines: [
      [N, 'Babaannenin evi. Gece biri geçiyor. Herkes salonda. Babaannen sedirde, kınalı avucu bağlı. Hüsnü yanında. Baban anlatıyor. Ya da anlatmaya çalışıyor.'],
      [N, 'Baban her şeyi anlatıyor. Kayınvalide, koyu gözlük, noter. Babaannen dinliyor, hiç kıpırdamadan. Sonra sadece bir şey söylüyor: “Hayriye mi? Hayriye Hanım mı? Rahmetli? Bana hep lokum getirirdi.” Sonra gözlerini kapatıyor.', 'yuz_vekalet'],
      [N, 'Baban her şeyi anlatıyor. Kayıt, rüşvet teklifi, Turan’ın itirafı. Babaannen dinliyor, hiç kıpırdamadan. Sonra gözlerini kapatıyor. Bir süre öyle kalıyor.', 'yuz_kayit'],
      [N, 'Baban anlatıyor. İpotek, borç, Turanoil. Ama vekâletnamenin nasıl alındığını bilmiyor. Babaannen dinliyor, sonra sadece “Gözlerim bantlıydı” diyor. “Bir kâğıt getirdi. Hastane parası dedi.”', 'yuz_banka'],
      [N, 'Baban anlatıyor. Zeytinlikte abisinin yanına oturduğunu, ona gümrükteki rüşveti hatırlattığını. Babaannen dinliyor. “Turan yarın gelirse konuşurum” diyor. “Gelmezse de konuşurum. Arkasından.”', 'yuz_baba'],
      [N, 'Tam o sırada kapı açılıyor. Turan Amca. Eşikte duruyor. Gözleri kırmızı, sarhoş. Ama gelmiş. Babaannen gözlerini açıyor, ona bakıyor.'],
      [N, 'Turan Amca bir şey diyecek gibi oluyor. Sonra başka bir şey söylüyor. Parmağıyla seni gösteriyor. Sesi sarhoş, yüksek.'],
      ['turan', 'Ben kötüyüm, tamam! Ama bu da masum değil! Annemi kim kaçırdı? Facebook’u kim açtı? Kim o adamı buldu ona? Bu! Bu çocuk! Siz beni suçluyorsunuz ama asıl her şeyi başlatan bu!', '!not_goster'],
      ['turan', 'Ben kötüyüm, tamam! Ama bu da masum değil! Facebook’u açan bu! Tesiste söyledi, herkes biliyor ama kimse bir şey demiyor! Annemi bu kaçırdı!', 'not_goster'],
      [N, 'Salonda bir sessizlik. Annen sana bakıyor. Gönül Hala sana bakıyor. Baban biliyor, ama annen bilmiyordu. Gönül Hala tesiste duymuştu ama unutmuştu. Şimdi herkes hatırlıyor.', 'not_goster'],
      [N, 'Salonda bir sessizlik. Annen sana bakıyor. Gönül Hala sana bakıyor. Baban sana bakıyor. Haluk Bey kapıda donup kalmış. Barış bir adım öne çıkıyor, sonra duruyor. Efe telefonunu indiriyor.', '!not_goster'],
      [N, 'Herkes bir cevap bekliyor. Babaannen de. Ama babaannen başka bir şey de bekliyor gibi. Kendi adına konuşmak için izin.']],
      ipucu: 'Sır sonunda masada. Onu nasıl karşıladığın, ailenin seni yarın nikâh masasında nereye oturtacağını belirler.',
      choices: [
        { t: '“Evet. Ben açtım. Ve yine açardım.”', to: 'i3b', set: 'sir_sahiplen', guven: { nebahat: +1, baba: +1 } },
        { t: 'Gül. “Amca, ben sadece şifre koydum. Kaçmayı babaannem kendi öğrendi.”', to: 'i3b', set: 'sir_gul', guven: { efe: +1 } },
        { t: 'Babaannene bak. Bırak o konuşsun.', to: 'i3b', set: 'sir_babaanne', guven: { nebahat: +1 } }] },

    i3b: { set: 'ev', mood: 'gece', on: ['nebahat', 'turan', 'anne', 'baba'], lines: [
      [N, 'Söylüyorsun. Sesin titremiyor. Annen ağzını açıyor, kapatıyor. Gönül Hala bir an kızacak gibi oluyor, sonra gülüyor. Baban başını sallıyor, yavaşça. Gururla mı, yorgunlukla mı, belli değil.', 'sir_sahiplen'],
      ['anne', 'Sen mi? Facebook mu? Ben sana Saniye Teyzene bile hesap aç dedim, açmadın!', 'sir_sahiplen'],
      [N, 'Bütün salon gülüyor. Turan Amca hariç. Turan Amca eşikte, sallanarak duruyor. Silahı elinden alınmış bir adam gibi.', 'sir_sahiplen'],
      [N, 'Gülüyorsun. Efe kahkahayı basıyor. Gönül Hala da. Annen bir an şaşırıyor, sonra o da gülüyor. Gerginlik bir balon gibi patlıyor.', 'sir_gul'],
      ['nebahat', 'Doğru. Şifreyi o koydu. Ben de değiştirdim. Şimdi şifremi bilen tek kişi Hüsnü. Bir de Nehir. Bir de bu çocuk, çünkü tahmin etti. Akıllı çocuk.', 'sir_gul'],
      [N, 'Babaannene bakıyorsun. Babaannen sana bakıyor. Sonra yavaşça ayağa kalkıyor. Kınalı avucunu Turan Amca’ya doğru kaldırıyor.', 'sir_babaanne'],
      ['nebahat', 'Turan. Bu çocuk bana bir hesap açtı. Sen bana bir vekâletname açtın. Birinde elli dokuz yıllık mektubumu buldum. Ötekinde zeytinliğimi kaybettim. Sence hangisi beni kaçırdı?', 'sir_babaanne'],
      [N, 'Turan Amca bir şey söyleyemiyor. Salonda kimse bir şey söylemiyor. Babaannen oturuyor. Bitti.', 'sir_babaanne'],
      [N, 'Turan Amca eşikten geri çekiliyor. Bir şey söylemeden. Kapı yavaşça kapanıyor. Dışarıda ayak sesleri, toprağın üstünde, uzaklaşıyor.'],
      [N, 'Babaannen derin bir nefes alıyor. Hüsnü’nün elini tutuyor. Sonra salondaki herkese bakıyor. Tek tek. En son sana.'],
      ['nebahat', 'Yarın on birde nikâh. Şahit lazım. İki şahit. Biri Hüsnü’nün tarafından. Barış. Öbürü benim tarafımdan. Kim olsun? Siz seçin. Ama doğru seçin.'],
      [N, 'Baban bir adım atıyor. Gönül Hala bir adım atıyor. Sonra ikisi birden sana bakıyor. Babaannen de sana bakıyor. Bu ailede son kararları artık sen veriyorsun, belli.']],
      ipucu: 'Nikâh şahidi bir imza atar. Ama o imza, bu ailenin kimin etrafında yeniden toplanacağını da söyler.',
      choices: [
        { t: '“Babam olsun. Annesinin nikâhına o şahit olsun.”', to: 'i4', set: 'sahit_baba', guven: { baba: +2 } },
        { t: '“Gönül Hala olsun. Bu bayram en çok o değişti.”', to: 'i4', set: 'sahit_gonul' },
        { t: '“Ben olayım. Facebook’u açan, imzayı da atsın.”', to: 'i4', set: 'sahit_sen', guven: { nebahat: +1 } }] },

    i4: { set: 'ev', mood: 'gece', on: ['haluk', 'baris'], son: true, lines: [
      [N, 'Baban gözlerini kırpıştırıyor. Elli sekiz yaşında bir adam, annesinin nikâhına şahit olacak. “Ben mi?” diyor. Annen dirseğiyle dürtüyor. “Sen tabii Necati. Kim olacak?”', 'sahit_baba'],
      [N, 'Gönül Hala elini ağzına götürüyor. Ağlamaya başlıyor. Babaannen kollarını açıyor. Gönül Hala annesine sarılıyor, bir yıllık kırgınlık, iki günlük pişmanlık, hepsi bir sarılmada.', 'sahit_gonul'],
      [N, 'Babaannen gülümsüyor. “Tabii” diyor. “Sen başlattın, sen bitireceksin.” Baban omzuna vuruyor. Bir kere. Gümrük memuru usulü. Onay.', 'sahit_sen'],
      [N, 'Gece ikiyi geçiyor. Herkes yatmaya hazırlanıyor. Kapıda Haluk Bey beliriyor. Elinde telefonu. Yüzü bembeyaz.'],
      [N, 'Haluk Bey konuşmaya başlıyor ama sesi çıkmıyor. Barış babasının yanına gidiyor. Haluk Bey oğluna telefonu uzatıyor. Ekranda bir mesaj. Nikâh memuru Fikret Bey’den.'],
      [N, 'Fikret Bey yazmış: “Necati Bey ve Haluk Bey. Yarınki nikâh için iki dilekçe aldım. Biri gelinin akli melekeleri hakkında. Diğeri damadın. Hüsnü Bey hakkındaki dilekçeyi oğlu Haluk Bey vermiş. İkisi de incelenecek. Raporlar masada olmalı.”'],
      [N, 'Barış babasına bakıyor. Haluk Bey oğluna bakamıyor. Babasının hakkında dilekçe vermiş. Cunda’daki ev için. Borç için. Bayramdan önce, öfkeyle, Gönül Hala’yla birleştiği o gün.'],
      ['haluk', 'Ben... o gün yazdım. Cunda’da. Gönül Hanım’la konuştuktan sonra. Sonra unuttum. Geri çekmeyi unuttum. Barış, ben...'],
      ['baris', 'Dedemin hakkında. Dedemin akli melekeleri hakkında. Baba. Dedem bugün kahvehanede okeyde dört el üst üste kazandı.'],
      [N, 'Haluk Bey bir şey söyleyemiyor. Barış dönüp çıkıyor. Avluya. Gecenin içine. Haluk Bey arkasından bakıyor. Elinde telefon, ekranı yanıyor.'],
      [N, 'Ve Hüsnü Kaptan’ın hakkında bir rapor yok. Kimse onu muayene etmedi. Yarın on birde nikâh memuru masada iki rapor isteyecek. Birinin raporu var. Ötekinin yok.'],
      [N, 'Hüsnü sedirde oturuyor. Kınalı avucunu açmış, bakıyor. Halka, içinde halat. Sonra başını kaldırıp sana bakıyor, sakin, bir kaptanın fırtına öncesi bakışı.'],
      ['husnu', 'Evlat. Seksen bir yaşındayım. Kalbim bir yıl diyor, belki beş. Yarın on birde ben o ağacın altında olacağım. Raporla ya da raporsuz. Elli dokuz yıl bekledim. Bir saat daha beklemem.'],
      [N, 'Yarın on bir. Bir ağaç, iki rapor, bir kimlik, bir dilekçe, bir de yetmiş dokuz yaşında bir gelin. Ve sen, son düğümün başında.']],
      gelecek: 'Nikâh sabahı: bir raporsuz damat, bir pişman oğul, bir boş sandalye ve altı yüz yaşında bir ağacın altında elli dokuz yıllık bir “evet”.' }
  }
};
