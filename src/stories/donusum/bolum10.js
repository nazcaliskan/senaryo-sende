import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Biz de Riskliyiz · Bölüm 10: "Temel Atma" (sezon finali)
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Bu bölümde `son: true` düğümü YOK; bölüm sezonun sonlarıyla (`end`) biter. Sonlar sonlar.js'te; hikâyenin `sonlar`
// sözlüğünde de aynı kimlikle duruyor.
// Sabah sekiz, kamyonlar ve Tuncay Bey'in "Bugün imza ya da hiç"i. Baba ile oğul kaldırımda. Boş binada son tur.
// Teyzenin iki oyu. Öğlen Şişli 14. Noterliği'nde büyük masa. Son kalem.
// NOTER NOTU: noterlik 'resmi_daire' mekânıyla.
// Mekânlar: sokak, apartman, resmi_daire.
// Akış: j0 kaldırım > j1 baba-oğul > j2 boş bina > j3 teyzenin çantası > j4 noter masası > j4b Gülşen-Haldun > j5 son söz
//   > route (yol_koop: j6k / diğer: j6s) > sonlar.
// Önceki bölümlerden okunan bayraklar: v5_ret, v5_komsular, v5_imza, yol_tuncay_sartli, yol_ayaz, yol_koop, aday_ol, baran_kal_karar,
//   baran_git_karar, baran_sonra, tulay_sana, tulay_bekledi, tulay_satti, cift_nikah, cift_espri, cift_karisma, vasiyet_sahit,
//   vasiyet_soyle, esya_takvim, esya_caydanlik, esya_gozluk, son_duvar, son_yaprak, son_tabure, dogan_kal, dogan_sat, dogan_koop.
// Bu bölümün bayrakları: kaldirim_tasin / kaldirim_noter / kaldirim_baran; baba_sar / baba_mesafe / baba_is;
//   kapi_anne / kapi_teyze / kapi_cati; teyze_sor / teyze_birak / teyze_el; masa_ipek / masa_tuncay / masa_herkes;
//   nikah_sahit / nikah_espri / nikah_sonra; soz_anne / soz_bina / soz_baran.

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 10 · Temel Atma', on: ['tuncay', 'baran', 'hayriye'], lines: [
      [N, 'Sabah sekiz. Kaldırım. İki kamyon, bir siyah araba, bir taksi. Ve Nilüfer Apartmanı’nın önünde, bir insan duvarı gibi, yedi daire, bir kedi.'],
      [N, 'Tuncay Bey’in elinde versiyon beş. Ve deri çanta. “Bugün imza ya da hiç” dedi. Cümle hâlâ havada, kamyonların egzozuyla karışıyor.'],
      [N, 'Kamyon şoförleri sigara yakmış, bekliyor. Biri soruyor: “Abi, hangi koliler önce?” Kimse cevap vermiyor. Şoför omuz silkiyor; bu işte her binanın bir sabahı böyle olur.'],
      [N, 'Gece zarfları geri çevirmiştin. Tuncay Bey sana bakarken bunu hatırlıyor. Bakışında bir öfke yok; bir tür saygı ve yorgunluk.', 'v5_ret'],
      [N, 'Gece zarflar masada kalmıştı. Sabah ikisi eksik. Haldun yere bakıyor. Necati Bey defterine bakıyor. Kim aldı? Kimse bilmiyor. Bu sabah herkes birbirine biraz daha dikkatli bakıyor.', 'v5_komsular'],
      [N, 'Gece “Sabah konuşalım” demiştin. Tuncay Bey sana doğru yürüyor. Zarfın üstünde 5 yazıyor. Teyze arkandan seni izliyor. Teyzenin bakışı sırtında bir el gibi.', 'v5_imza'],
      [N, 'İpek taksiden inmiş. Elinde dosya. Arkasında Ayaz Bey; altmışlarında, kasketli, elinde bir termos. Tuncay Bey’le göz göze geliyorlar. Ayaz Bey başını eğiyor. Eski çırak, eski usta.', 'yol_ayaz'],
      [N, 'İpek taksiden inmiş. Kooperatif dosyası elinde. Yanında Serkan, Necati Bey’in oğlu. Necati Bey oğlunu görünce kravatını düzeltiyor. Banka belgesi tamamlanmış. “Pazartesi onay” diyor İpek.', 'yol_koop'],
      [N, 'İpek taksiden inmiş. Elinde kırmızı kalemle düzeltilmiş versiyon altı. Tuncay Bey’e uzatıyor. Tuncay Bey almıyor. Ortak bulamamış. Teminat yok. Ama elinde hâlâ versiyon beş.', 'yol_tuncay_sartli'],
      [N, 'Baran merdivenin son basamağında oturuyor. Cebinde bilet. Gözü babasında. Babası onun gözünde.'],
      [N, 'Teyze taburesinde. Çantası kucağında. Çantanın içinde iki tapu ve bir vasiyet. Teyzenin bu sabah topuzu yok; saçı açık, beyaz, rüzgârda.'],
      [N, 'Bakkal Şükrü kepengini yarıya kadar açmış, kapıda duruyor. Elinde bir tepsi çay. Kimseye vermiyor; tutuyor sadece. Mahalle izliyor. Bu sokakta bir bina gidiyor ve herkes bir şey tutuyor.'],
      [N, 'Gülşen’in saçı bembeyaz. Bu sabah boyamış, gece kesintide, mum ışığında. Haldun’un bıyığı tam. Ya da tam görünmesi için bir şey yapmış. İkisi de bugün yeni bir şey denemiş.'],
      [N, 'Doğan Bey Necati Bey’in yanında. Şapkasını çıkarmış, göğsüne bastırmış. Bir cenaze gibi değil; bir milli maç gibi. Bina sahada, herkes tribünde.'],
      [N, 'Ablan yanında, elinde makinenin dantel örtüsü. Teyzenin verdiği. Ablan danteli bir bayrak gibi tutuyor; neyin bayrağı olduğu belli değil ama bir tarafın.'],
      [N, 'Necati Bey’in yönetim defteri koltuğunun altında. Bugün yazacak bir şey olacak. Ne olacağını henüz kimse bilmiyor.'],
      [N, 'Herkes sana bakıyor. Yine. Son kez. Bir altyazıcının son satırı.']],
      ipucu: 'Kamyonlar bekliyor, kalemler havada. İlk cümlen bu sabahın neye dönüşeceğini belirler: taşınmaya mı, imzaya mı, bir aileye mi.',
      choices: [
        { t: '“Bugün imza yok. Bugün taşınma var. Şoför Bey, önce teyzenin kolileri.”', to: 'j1', set: 'kaldirim_tasin', guven: { komsu: 1 }, toast: 'Şoför sigarasını söndürdü. “Hangi daire?” “Üç.”' },
        { t: '“Herkes noterde. Öğlen. Her yol kendi metniyle. Kalem orada.”', to: 'j1', set: 'kaldirim_noter', toast: 'İpek saatine baktı. “On ikide Şişli 14. Ben randevuyu aldım bile.”' },
        { t: '“Tuncay Bey, bir dakika. Önce oğlunuz konuşsun.”', to: 'j1', set: 'kaldirim_baran', guven: { baran: 1 }, toast: 'Baran basamaktan kalktı. Bütün kaldırım sustu.' }] },

    j1: { set: 'sokak', mood: 'safak', on: ['tuncay', 'baran'], lines: [
      [N, 'Şoför sigarasını söndürüyor. “Hangi daire?” “Üç.” Teyzenin koliler önce. Teyze itiraz etmiyor; sadece taburesini kollarının arasına alıyor. “Bu bende kalır” diyor. Şoför başını sallıyor.', 'kaldirim_tasin'],
      [N, 'İpek saatine bakıyor. “On ikide. Şişli 14. Randevu aldım bile.” Noter Bey’i hatırlıyorsun; ataş kutusu, plastik çiçek, ablanın kalemi. Aynı oda, başka bir masa.', 'kaldirim_noter'],
      [N, 'Baran basamaktan kalkıyor. Bütün kaldırım susuyor. Kamyon şoförleri bile. Baran babasının önüne geliyor.', 'kaldirim_baran'],
      [N, 'Baba ve oğul. Kaldırımda. Aralarında bir metre. On yılın bir metresi.'],
      ['baran', 'Baba. Bu binayı alamazsın. Ama Melek Teyzem’in binasını bitirebilirsin. Ben yardım ederim. Mühendis olarak. Yarım mühendis. Ama yardım ederim.'],
      [N, 'Baba. Baran bunu ilk kez söylüyor bu sezonda. “Tuncay Bey” değil. Baba.'],
      [N, 'Tuncay Bey’in elindeki dosya bir an aşağı iniyor. Versiyon beş. Kırk üç sayfa. Kaldırımda, bir babanın elinde ağırlaşıyor.'],
      ['tuncay', 'Ben bu binayı Bahçelievler için istedim. Melek için. Sonra kendim için. Sonra sana bir şey bırakmak için. Hepsi karıştı. Bir bina yapıyorum sanıyordum. Bir borç yapıyormuşum.'],
      [N, 'Baran’ın bileti cebinde. Kal dedin ya da git dedin ya da sonra dedin. Şimdi kaldırımda, babasının önünde, o bileti düşünüyor mu, belli değil.'],
      [N, 'Baran bileti ikiye katlayıp senin cebine koymuştu: dönüşü sen belirleyecektin. Şimdi babasına bakarken bir eliyle senin cebini yokluyor; bilet orada mı diye.', 'baran_kal_karar'],
      [N, 'Dönüş bileti senin elinde. Tarih boş. Baran gidecek ya da gitmeyecek; ama bir gün dönecekse, o tarihi sen yazacaksın.', 'baran_git_karar'],
      [N, 'Bilet dün gece pervazda kalmıştı. Bu sabah Baran’ın elinde. Kırışmış. Bir gece boyunca avucunda sıkmış gibi.', 'baran_sonra'],
      [N, 'Kamyon şoförlerinden biri sigarasını ayağıyla eziyor. “Abi biz bekleriz” diyor. “Saat ücretli.” Necati Bey hesap makinesini çıkarıyor. Bir dakika. Sonra bırakıyor. “Beklesinler” diyor.'],
      [N, 'Melek Teyze’nin adı geçince Baran’ın sesi değişmişti. Babası bunu duymuş. Tuncay Bey’in eli cebine gidiyor; telefonu çıkarıp Melek’in numarasını buluyor. Aramıyor. Ama ekranı kapatmıyor.'],
      ['tuncay', 'Annen sana bir şey yazmış, fotoğrafın arkasına. Kendi binanı yap. Ben on yıl sakladım onu. Kıskandım galiba. Annenin sana söylediği her şeyi kıskandım.'],
      [N, 'Kaldırımdaki herkes bu sahneyi izliyor ama kimse bakmıyormuş gibi yapıyor. Gülşen saçıyla oynuyor. Haldun taksinin aynasını siliyor. Necati Bey defterine bir şey yazıyor. Bina saygıyla başını çeviriyor.'],
      [N, 'Baran’ın sesi titremiyor. Ama elleri cebinde, yumruk. İlk geceki gibi.'],
      [N, 'Tuncay Bey sana bakıyor. Sonra oğluna. Sonra bir kez daha sana. Sanki bu ikisi arasındaki mesafeyi sen ölçebilirmişsin gibi. Hakan’ın lazeri gibi.']],
      ipucu: 'Baba ile oğul arasında bir metre var. Bir adım atarsan o mesafe değişir.',
      choices: [
        { t: 'Baran’ın sırtına hafifçe dokun; bir adım öne it', to: 'j2', set: 'baba_sar', guven: { baran: 1 }, toast: 'Baran bir adım attı. Tuncay Bey de. Bir metre, yarım metre.' },
        { t: 'Hiçbir şey yapma; mesafeyi onlara bırak', to: 'j2', set: 'baba_mesafe', toast: 'Bir metre öyle kaldı. Ama kimse geri çekilmedi.' },
        { t: '“Tuncay Bey, Melek Teyze’nin binası. Bunu yazılı yapın. Bugün.”', to: 'j2', set: 'baba_is', guven: { komsu: 1 }, toast: 'Tuncay Bey İpek’e döndü. “Bir metin hazırlar mısınız?” İpek: “Ücretli.”' }] },

    j2: { set: 'apartman', mood: 'apartman', on: [], lines: [
      [N, 'Baran bir adım atıyor. Tuncay Bey de. Bir metre, yarım metre. Sarılmıyorlar. Tuncay Bey elini oğlunun omzuna koyuyor; ilk gece sokakta koymaya çalıştığı gibi. Bu sefer Baran geri çekilmiyor.', 'baba_sar'],
      [N, 'Bir metre öyle kalıyor. Ama kimse geri çekilmiyor. Tuncay Bey sonunda “Cuma şantiyeye gel” diyor. Baran “Belki” diyor. On yıl sonra bir belki.', 'baba_mesafe'],
      [N, 'Tuncay Bey İpek’e dönüyor: “Melek’in binası için bir metin hazırlar mısınız? Teminatlı.” İpek “Ücretli” diyor. Tuncay Bey ilk kez bir avukata gülüyor.', 'baba_is'],
      [N, 'Kamyonlar yükleniyor. Sen son bir kez içeri giriyorsun. Boş bina. Elektrik yok. Merdiven ışığı yanmıyor; düğmeye basmanın anlamı yok. Gün ışığı kapının camından giriyor.'],
      [N, 'Zemin kat. 1 numara. Necati Bey’in kapısı açık. Salonun duvarında bir dikdörtgen: Fatma Hanım’ın fotoğrafının yeri. Kapının önünde terlik yok.'],
      [N, 'Üçüncü basamak. Oyuk. Necati’nin bütçesi. Ayağın kendiliğinden atlıyor. Otuz yıllık refleks. Bu son atlayış.'],
      [N, 'Birinci kat. 3 numara. Teyzenin kapısı açık. İçeride manken kalmış; üstünde lacivert ceket. Bitmiş. Teyze dün gece son dikişi atmış. Yakada bir not: “Tuncay’a. Ölçün artık doğru. H.”'],
      [N, '4 numara. Duvarda “Tuna Nehri.” Çatlak, gün ışığında daha da derin görünüyor. Biri altına kurşun kalemle yazmış: “Bize iyi baktın.”'],
      [N, 'İkinci kat. 5 numara. Annenin evi. Boş. Mutfakta takvimin çivisi. Ocağın üstünde çaydanlığın bıraktığı yuvarlak bir iz.'],
      [N, 'Takvim çantanda. Arkasındaki not: “Komşular aile değildir. Ama bazen olur.” Çiviye bakıyorsun. Boş çivi de bir şey söylüyor.', 'esya_takvim'],
      [N, 'Çaydanlık kucağında, bir kolinin içinde değil. Ocaktaki yuvarlak iz tam onun boyunda. İz kalıyor, çaydanlık gidiyor.', 'esya_caydanlik'],
      [N, 'Gözlük cebinde. Çıkarıp takıyorsun. Boş mutfak bulanıklaşıyor. Annenin gözüyle son bir bakış. Her şey yumuşak, kenarları belirsiz. Böyle hatırlayacaksın.', 'esya_gozluk'],
      [N, 'Karşı kapı, 6 numara. Numune daire. VR gözlüğü sehpada unutulmuş. Kapı pervazında “Emre 12 yaş.” Kimse boyatmamış sonunda.'],
      [N, 'Çatı katı. 7 numara. Pervazda “B. 2024” ve bir merdiven çizgisi. Hamur teknesi gitmiş. Pencereden bütün Feriköy.'],
      [N, 'Merdiven korkuluğunun ahşabı elinin altında. Yıllar boyu cilalanmış; senin elinle, annenin elinle, Baran’ın unlu eliyle. Bir korkuluk bir binanın bütün ellerini hatırlar.'],
      [N, 'Birinci kat sahanlığında teyzenin taburesinin dört ayağının izi. Mozaikte dört küçük karanlık nokta. Elli beş yıl aynı yerde durmuş bir tabure, zemine bir imza bırakmış.'],
      [N, 'Posta kutuları. 4 numarada iki etiket: Haldun Kaya, Gülşen Yılmaz. Biri Gülşen’in etiketinin üstüne kurşun kalemle bir şey yazmış: “Kaya. Yakında.” Teyzenin harfleri değil. Haldun’un.'],
      [N, 'Giriş kapısındaki riskli yapı kâğıdı. Altında üç satır artık: “Biz de riskliyiz.” “Ve yeniden yapılırız.” Ve en altta, yeni, tanımadığın bir el: “Ve poğaça getiririz.”', 'son_duvar'],
      [N, 'Duvarlarda çivi delikleri. Her dairede ayrı bir harita. Bir yerde bir saat asılıymış, bir yerde bir ayna, bir yerde bir düğün fotoğrafı. Bina, içindekileri gittikten sonra delikleriyle hatırlıyor.'],
      [N, 'Merdivenin ortasında duruyorsun. Yukarıda çatı, aşağıda teyze, ortada annenin kapısı. Son bir kapıyı kapatmak istiyorsun. Hangisini?']],
      ipucu: 'Bina boş, kapılar açık. Kapattığın son kapı, bu binayı kimin evi olarak hatırlayacağını belirler.',
      choices: [
        { t: 'Annenin kapısını kapat. Anahtarı iki kez çevir', to: 'j3', set: 'kapi_anne', guven: { tulay: 1 }, toast: 'Klik. Klik. Kilidin sesi boş binada iki kat yankılandı.' },
        { t: 'Teyzenin kapısını kapat; ama aralık bırak, her zamanki gibi', to: 'j3', set: 'kapi_teyze', guven: { komsu: 1 }, toast: 'Kapı aralık. Aralıktan mankenin lacivert ceketi görünüyor.' },
        { t: 'Çatı katına çık, pencereyi kapat', to: 'j3', set: 'kapi_cati', guven: { baran: 1 }, toast: 'Pencere gıcırdadı. Pervazdaki yedi basamak son kez güneş aldı.' }] },

    j3: { set: 'sokak', mood: 'sokak', on: ['hayriye'], lines: [
      [N, 'Annenin kapısını kapatıyorsun. Anahtar iki kez dönüyor. Klik, klik. Ses boş binada iki kat yankılanıyor. Kapıda annenin adı yok; zil etiketinde hâlâ “Saadet.” Bırakıyorsun.', 'kapi_anne'],
      [N, 'Teyzenin kapısını kapatıyorsun; ama tam değil. Aralık. Elli beş yıldır olduğu gibi. Aralıktan mankenin lacivert ceketi görünüyor. Bu bina son nefesini de aralıktan verecek.', 'kapi_teyze'],
      [N, 'Çatıya çıkıyorsun. Pencere gıcırdıyor. Kapatmadan önce aşağı bakıyorsun: kaldırımda Baran, babasının yanında, yukarı bakıyor. Seni görüyor. El sallamıyor. Bakıyor sadece. Pencereyi kapatıyorsun.', 'kapi_cati'],
      [N, 'Kaldırıma iniyorsun. Teyze taburesinde. Muhtar dizinde. Çantası kucağında, iki eli üstünde. Tapular orada.'],
      [N, 'Bütün sezon bu çantanın etrafında döndü. İki daire, iki oy. Teyze hiç kimseye kime vereceğini söylemedi; bahçede bir kere, “doğru olana” dedi.'],
      [N, 'Teyze lobide sana vasiyetini göstermişti. Şahit olmuştun. Teyze sana bakıp çantasının fermuarına dokunuyor; “O da burada” der gibi.', 'vasiyet_sahit'],
      [N, 'Teyze Baran’a vasiyetini okumuştu. Baran o günden beri teyzenin yanından ayrılmıyor. Bu sabah bile, babasının yanından dönüp teyzenin taburesinin dibine oturuyor.', 'vasiyet_soyle'],
      [N, 'Doğan Bey teyzenin arkasında, şapkası elinde. Gece teyzenin elini tutmuştu. Bu sabah tutmuyor. Ama arkasında duruyor; bir duvar gibi.'],
      ['hayriye', 'Biliyor musun yavrum, babam o kâğıdı imzalarken ben on dokuz yaşındaydım. Kapıda durdum. Hiçbir şey demedim. Elli beş yıl o kapıda durdum.'],
      ['hayriye', 'Bugün kapıda durmayacağım. Ama sen yanımda ol. Bir kere. Annen olsaydı olurdu.'],
      [N, 'Kamyonlardan biri hareket ediyor. İlk koliler gidiyor. Teyzenin dikiş sepeti, Necati Bey’in koltuğu, Gülşen’in fön makineleri. Bir binanın içi bir kamyona sığıyor. Dışı sığmıyor.'],
      [N, 'Muhtar teyzenin dizinden inmiyor. Bir şoför onu kucağına almak istiyor, Muhtar tıslıyor. Şoför geri çekiliyor. “Bu kedi gelmeyecek mi?” “Taburesiz hiçbir yere gitmez” diyor teyze. “O da ben de.”'],
      [N, 'Baran gelip teyzenin taburesinin yanına diz çöküyor. Muhtar ona bakıyor. Bir an. Sonra Baran’ın dizine geçiyor. İlk kez. İki yıl sonra. Kedi de kararını verdi.'],
      [N, 'Tuncay Bey kaldırımın öbür tarafında, arabasına yaslanmış. Elinde lacivert ceket. Teyzenin dün gece bitirdiği. Ceketi giymiyor; koluna atmış. Ölçüsü doğru mu, henüz denememiş.'],
      [N, 'Ablan arkada, kamyonun kapısında. Şoföre makinenin nasıl taşınacağını anlatıyor; elleriyle bir tablo çiziyor havaya. Şoför başını sallıyor, hiçbir şey anlamıyor ama sallıyor. Ablan memnun.'],
      [N, 'Teyze sana bakıyor. Gözleri yaşlı değil. Kararlı. Bir terzinin son dikişi gibi.']],
      ipucu: 'Teyze iki oyunu nereye vereceğini söylemeye hazır. Ne yaptığın, o kararın kime ait olacağını belirler.',
      choices: [
        { t: '“Kime vereceksin teyze? Söyle artık.”', to: 'j4', set: 'teyze_sor', toast: 'Teyze güldü. “Noterde. Herkesin önünde. Bir kere söylerim.”' },
        { t: 'Sorma. Yanına çök, taburenin yanına', to: 'j4', set: 'teyze_birak', guven: { komsu: 1 }, toast: 'Teyze elini başına koydu. Annenin yaptığı gibi.' },
        { t: 'Elini tut; terzi elini, iki elinle', to: 'j4', set: 'teyze_el', guven: { komsu: 1 }, toast: 'Teyzenin eli soğuk. Sonra ısındı.' }] },

    j4: { set: 'resmi_daire', mood: 'resmi_daire', on: ['ipek', 'hayriye', 'necati', 'gulsen', 'haldun', 'tuncay'], lines: [
      [N, 'Teyze gülüyor. “Noterde” diyor. “Herkesin önünde. Bir kere söylerim. Sonra yatarım.” Bu cümleyi bahçede de kurmuştu. Teyze bir cümleyi iki kere kurmaz; demek ki çok önemli.', 'teyze_sor'],
      [N, 'Taburenin yanına çömeliyorsun. Teyze elini başına koyuyor. Annenin yaptığı gibi. Bir dakika öyle kalıyorsunuz. Kamyonun motoru çalışıyor; kimse duymuyor.', 'teyze_birak'],
      [N, 'Teyzenin elini tutuyorsun. Terzi eli: parmak uçları sert, avuç yumuşak. Soğuk. Sonra ısınıyor. Teyze “Annenin elleri de böyleydi” diyor. “Hep soğuk başlardı.”', 'teyze_el'],
      [N, 'Öğlen on iki. Şişli 14. Noterliği. Aynı salon, aynı sebil, aynı tıkırdayan saat. Ama bu sefer on iki sandalye yetmiyor. Bina noterliğe taşınmış.'],
      [N, 'Kâtip başını kaldırıyor: “Nilüfer Apartmanı? Hepiniz mi?” Necati Bey “Hepimiz” diyor. Doğan Bey “BİR DE KEDİ VAR AMA DIŞARIDA” diyor.'],
      [N, 'Noter Bey seni tanıyor. Ablanı da. “Siz yine mi?” diyor. “Bu sefer bütün aile” diyorsun. Noter Bey gözlüğünü düzeltip ataş kutusuna bakıyor; ataşlar yine aynı yönde.'],
      [N, 'Ablan senin yanında. Hissesi sendeydi; senetlerin yedincisi bu ay. Ablan yine de gelmiş. “Annemin evinin son imzası” diyor. “Burada olmalıydım.”', 'tulay_sana'],
      [N, 'Ablan senin yanında. Hissesi hâlâ onda. Bugün kendisi imzalayacak. Senin yanında, senin yolunda. “Bu sefer sana soruyorum” diyor. “Annem öyle demişti.”', 'tulay_bekledi'],
      [N, 'Ablan senin yanında, ama hissesi Tuncer’de. Bugün imza yetkisi yok. Yine de gelmiş. “İmzam yok ama sesim var” diyor. Ablanın sesi bir tablodan daha net.', 'tulay_satti'],
      [N, 'Masada metinler. Hangi yol seçildiyse, onun metni en üstte. İpek’in kırmızı kalemle düzelttiği sayfalar. Ve masanın kenarında, Tuncay Bey’in versiyon beşi; kimse kaldırmamış.'],
      [N, 'Masanın etrafında herkes. Teyze bir ofis sandalyesinde değil; taburesini noterliğe getirmiş. Noter Bey itiraz etmeye kalkıyor, teyzenin bakışını görüp vazgeçiyor.'],
      [N, 'Su sebili yine guruldayarak bir hava kabarcığı çıkarıyor. Herkes irkiliyor. Doğan Bey “ANTALYA’DA SEBİL YOK” diyor. Kâtip gülümsememek için dudağını ısırıyor.'],
      [N, 'Noterliğin camından aşağıda Haldun’un taksisi görünüyor. Bagajda dikiş makinesi. Arka koltukta Muhtar, teyzenin hırkasının üstünde, cama yapışmış, yukarı bakıyor.'],
      [N, 'Masanın kenarında İpek’in kırmızı kalemi. Bütün sezon boyunca o kalem neyi işaretlediyse, bugün bir şey o işaretlerden geçecek.'],
      [N, 'Teyze taburesini masanın başına koyuyor. Masanın başı, noterin karşısı. Noter Bey bir an teyzeye bakıyor, sonra kendi sandalyesini biraz geri çekiyor. Elli beş yıl sonra masanın başı onun.'],
      [N, 'Kalem kimden başlayacak? Noter Bey soruyor. Herkes sana bakıyor. Sen İpek’e bakıyorsun. İpek sana.']],
      ipucu: 'Kalem masanın ortasında. Kimin önce konuşacağı, masada kimin sesinin en son duyulacağını belirler.',
      choices: [
        { t: '“İpek başlasın. Bu metni o yazdı. Her maddesini okusun.”', to: 'j4b', set: 'masa_ipek', toast: 'İpek ayağa kalktı. Kırk üç sayfayı değil, dört maddeyi okudu. Yeterdi.' },
        { t: '“Tuncay Bey başlasın. Son sözü o söylesin, sonra biz.”', to: 'j4b', set: 'masa_tuncay', toast: 'Tuncay Bey versiyon beşi masadan aldı. Katladı. Cebine koydu.' },
        { t: '“Herkes sırayla, kendi dairesinin numarasını söylesin. Bir’den yediye.”', to: 'j4b', set: 'masa_herkes', guven: { komsu: 1 }, toast: '“Bir.” “İki!” “Üç… ve yedi.” “Dört.” Sıra sana geldi.' }] },

    j4b: { set: 'resmi_daire', mood: 'resmi_daire', on: ['gulsen', 'haldun'], lines: [
      [N, 'İpek ayağa kalkıyor. Kırk üç sayfa değil; dört madde okuyor. Net. Süre. Ceza. Teminat. Ya da kooperatifin dört maddesi: Kredi. Yüklenici. Denetim. Kura. Herkes dinliyor. Dört madde, kırk yıl.', 'masa_ipek'],
      [N, 'Tuncay Bey versiyon beşi masadan alıyor. Katlıyor. Cebine koyuyor. “Son sözüm bu” diyor. “Bunu cebime koymak.” Sonra oğluna bakıyor. Sonra kapıya yürüyüp eşikte duruyor; çıkmıyor.', 'masa_tuncay'],
      [N, '“Bir.” Necati Bey. “İki!” Doğan Bey. “Üç… ve yedi.” Teyze. “Dört.” Gülşen ile Haldun aynı anda. Sıra sana geliyor. “Beş” diyorsun. Noter Bey bunu tutanağa geçirmiyor ama gülümsüyor.', 'masa_herkes'],
      [N, 'Ama önce bir şey oluyor. Gülşen ayağa kalkıyor. Bugün saçı beyaz. Bembeyaz. Gelinlik beyazı. Kimse sormuyor neden; herkes biliyor.'],
      ['gulsen', 'Noter Bey. Bir şey soracağım. Burada nikâh kıyılır mı?'],
      [N, 'Noter Bey gözlüğünü çıkarıyor. “Hayır hanımefendi. Burası noterlik.” Gülşen “Peki” diyor. “O zaman sadece duyun. Evet.” Haldun’a dönüyor. “Evet. Dün gece sormuştun. Evet.”', 'cift_karisma'],
      [N, 'Gülşen parmağındaki yüzüğü kaldırıyor. “Dün gece evet dedim” diyor. “Ama resmi olsun istiyorum. Burada. Herkesin önünde.” Noter Bey “Burası noterlik hanımefendi” diyor. “Biliyorum” diyor Gülşen.', 'cift_nikah'],
      [N, 'Haldun’un bıyığı tam. Dün gece öbür yarısını da kesmiş, sonra pişman olup bıraktırmış. Gülşen “Evet” demişti; bıyığa ve ona. “Bugün tekrar diyorum” diyor. “Noter tasdikli.”', 'cift_espri'],
      [N, 'Haldun yerinden kalkıyor. Takım elbise, yirmi iki yıllık. Gözleri kırmızı. Taksici bir adam, bir noterlikte, yüksek sesle ağlamamaya çalışıyor.'],
      [N, 'Noter Bey ikisine bakıyor. Sonra kâtibe. Kâtip omuz silkiyor. Noter Bey bir kâğıt çıkarıyor. “Niyet beyanı” diyor. “Nikâh değil. Ama niyet. İmzalarsınız, ben tasdik ederim. Gerisini belediye.”'],
      [N, 'Necati Bey defterini açıyor ve yazıyor: “Noterlik. Öğlen. Nikâh niyeti. Tasdik.” Sonra kalemi Doğan Bey’e uzatıyor: “Sen yaz, el yazım titriyor.” Doğan Bey büyük harflerle yazıyor.'],
      [N, 'Gülşen sana dönüyor. Haldun sana dönüyor. Bir niyet beyanının şahide ihtiyacı yok. Ama onlar yine de sana bakıyor.']],
      ipucu: 'Bir niyet beyanı, bu bölümün ilk kâğıdı gibi. Ne yaptığın, 4 numaranın yeni kapısına hangi soyadının yazılacağını etkiler.',
      choices: [
        { t: '“Şahit olurum. İlk niyet kâğıdında imza atmadım; bunda atarım.”', to: 'j5', set: 'nikah_sahit', guven: { komsu: 1 }, toast: 'Kâğıdın altında üç imza. Biri titrek: Haldun’unki.' },
        { t: '“Noter Bey, bunun da brüt-netini sorun. Kaç metrekare sevgi?”', to: 'j5', set: 'nikah_espri', guven: { komsu: 1 }, toast: 'Noter Bey ilk kez kahkaha attı. Ataşlar dağıldı.' },
        { t: '“Önce bina. Sonra nikâh. Bu sefer sırayla.”', to: 'j5', set: 'nikah_sonra', toast: 'Gülşen “Peki” dedi. Ama Haldun’un elini bırakmadı.' }] },

    j5: { set: 'resmi_daire', mood: 'resmi_daire', on: ['hayriye', 'baran', 'tulay'], lines: [
      [N, 'Kâğıdın altında üç imza. Gülşen Yılmaz. Haldun Kaya. Ve sen. İlk gece bir niyet kâğıdını geri vermiştin. Bu sefer veriyorsun. Haldun’un imzası titrek; ilk gecedeki gibi. Ama bu sefer yanında not yok.', 'nikah_sahit'],
      [N, 'Noter Bey ilk kez kahkaha atıyor. Ataş kutusu devriliyor, ataşlar masaya dağılıyor. Kimse toplamıyor. Bu noterlikte ilk kez bir şey düzensiz.', 'nikah_espri'],
      [N, 'Gülşen “Peki” diyor. “Sırayla.” Ama Haldun’un elini bırakmıyor. Sırayla dediği şey, el ele bekleyecekleri anlamına geliyor.', 'nikah_sonra'],
      [N, 'Ve sonra, teyze. Taburesinden kalkıyor. Çantasını açıyor. İki tapu. Masaya koyuyor. Yan yana. 3 ve 7.'],
      ['hayriye', 'Elli beş yıl önce babam bir kâğıda imza attı. Bir daire eksik geldi. Bugün ben iki imza atacağım. İkisi de bu çocuğun önerisine. Ne öneriyorsa. Ona güveniyorum.'],
      [N, 'Teyze sana bakıyor. İki oyunu sana bıraktı; sen ne dersen. Beş daire. Üçte iki. Bütün sezon bu cümle için.'],
      [N, 'Teyze sonra çantadan üçüncü kâğıdı çıkarıyor. Vasiyet. Masaya koyuyor. “Bu da burada dursun. Notere getirmişken.” Baran kâğıda bakıyor. Bir şey diyemiyor.', 'vasiyet_sahit'],
      [N, 'Baran teyzenin yanında. Vasiyeti biliyor. Teyze üçüncü kâğıdı çıkarınca Baran elini kâğıdın üstüne koyuyor. “Bunu sonra” diyor. “Sen yüz yaşında.”', 'vasiyet_soyle'],
      [N, 'Ablan omzuna dokunuyor. Baran karşında. Teyze ayakta. Necati Bey defteri açık, kalemi havada. Doğan Bey şapkası elinde. İpek kırmızı kalemini masaya bırakmış.'],
      [N, 'Takvim çantanda. Ya da çaydanlık kucağında. Ya da gözlük cebinde. Annen burada; bir eşyanın içinde.'],
      [N, 'Ablanın elinde annenin bir fotoğrafı. Cüzdanından çıkarmış. Bayram, elinde tepsi. Masanın kenarına koyuyor. Annen bu masaya bakıyor. İki ay önce bu masada başka bir kâğıt vardı; ablanın hissesi. Bugün başka.'],
      [N, 'Necati Bey kalemi havada tutuyor. Kırk yıldır her kararı bu binada o yazdı. Bugün yazmıyor. Bekliyor. Bir yönetici, ilk kez, birinin cümlesini bekliyor.'],
      [N, 'İpek sana göz kırpıyor. Lise yıllarında sınavlardan önce yaptığı gibi. “Okuduysan imzala” derdi. “Okumadıysan bana sor.” Bu sefer okudun. Kırk iki sayfa, kırk üç sayfa, bütün sezon.'],
      [N, 'Saatin tıkırtısı. Sebilin guruldaması. Kâtibin klavyesi duruyor. Noterlikte ilk kez bütün sesler aynı anda susuyor.'],
      [N, 'Kalem önünde. Bu sezonun son kalemi. Bir altyazıcının son satırı. Sen ne yazarsan, bütün bina onu okuyacak.']],
      ipucu: 'Son satır senin. Yazmadan önce, kimi düşünerek yazacağını seç.',
      choices: [
        { t: 'Annenin adını düşün. Saadet. Takvim, perşembeler, ayın on beşi', to: 'j5r', set: 'soz_anne', guven: { tulay: 1 }, toast: 'Ablan elini sıktı. İki kardeş, bir isim.' },
        { t: 'Binayı düşün. Üçüncü basamak. Tuna Nehri. Bostan', to: 'j5r', set: 'soz_bina', guven: { komsu: 1 }, toast: 'Teyze başını salladı. “Bostan” dedi, sessizce.' },
        { t: 'Baran’ı düşün. Sabah altı buçuk. Merdiven ışığı. Otuz saniye', to: 'j5r', set: 'soz_baran', guven: { baran: 1 }, toast: 'Baran masanın altından ayağını ayağına değdirdi.' }] },

    j5r: { route: [['yol_koop', 'j6k'], ['', 'j6s']] },

    j6k: { set: 'resmi_daire', mood: 'resmi_daire', on: ['hayriye', 'baran', 'necati', 'ipek'], lines: [
      [N, 'Kooperatifin kuruluş sözleşmesi önünde. Bostan Yapı Kooperatifi. Kurucu üyeler: yedi daire. Teyzenin adı iki kez. Mühendis: Baran. Denetçi: İpek. Muhasebe: Necati Abacı.'],
      [N, 'Tuncay Bey eşikte, kapının pervazında. 6 numarayı kooperatife maliyetine satma vaadi masada. Altında onun imzası. Bu sabah atmış. Kimse fark etmeden.'],
      [N, 'Annenin adını düşünüyorsun. Saadet. Bir binanın yarısını o tuttu, kimse bilmeden. Şimdi bir binayı yeniden kurmak için kalemi tutuyorsun.', 'soz_anne'],
      [N, 'Binayı düşünüyorsun. Elli beş yıl önce bir bostan. Bir kalfa. Bir eksik daire. Şimdi kalfa yok. Bostan var.', 'soz_bina'],
      [N, 'Baran’ı düşünüyorsun. Sabah altı buçuk. Merdivende un kokusu. Şimdi aynı adam, bir binanın mühendisi; ilk binası annesinin vasiyeti gibi.', 'soz_baran'],
      [N, 'Teyze kooperatif sözleşmesinin kenarına, kendi el yazısıyla, küçük bir not düşmüş: “Bahçede dut kalacak.” İpek bunu madde olarak eklemiş. Madde yirmi üç. Cayma bedeli değil; dut.'],
      [N, 'Masanın ucunda Serkan, Necati Bey’in oğlu. Babasına bakıyor. Necati Bey ona bakmıyor; defterine bakıyor. Ama elini oğlunun omzuna koyuyor. Kırk yıllık bir yönetici, bir babanın elini kullanıyor.'],
      [N, 'Ve bir de ötekiler var. Kolay olanlar. Hisseni satıp gitmek. Ya da Tuncay Bey’in cebindeki versiyon beşi istemek, bitsin bu iş diye. Kalem her şeye yazar.']],
      ipucu: 'Bu son karar. Bostanı mı kuruyorsun, yönetimi mi alıyorsun, yoksa gidiyor musun?',
      choices: [
        { t: 'Kooperatifin kuruluşunu imzala. Bostan senin de bostanın', to: 'e_bostan', set: 'son_bostan', toast: 'Teyze kurdeleyi şimdiden makasla kesmeye hazırlanıyor.' },
        { t: 'İmzala ve defteri al: yeni binanın ilk yöneticisi olarak', to: 'e_oybirligi', if: 'aday_ol', set: 'son_yonetici', toast: 'Necati Bey kravatını düzeltti. “Yardımcınız hazır.”' },
        { t: 'Hisseni kooperatife sat; anahtarı Necati Bey’e ver, git', to: 'e_anahtar', set: 'son_anahtar', toast: 'Anahtar Necati Bey’in avucunda. Ilık.' },
        { t: 'Yoruldun. Tuncay Bey’den versiyon beşi iste. Bitsin', to: 'e_ruhsat', set: 'son_ruhsat', guven: { komsu: -1 }, toast: 'Teyze taburesine oturdu. Hiçbir şey demedi.' }] },

    j6s: { set: 'resmi_daire', mood: 'resmi_daire', on: ['hayriye', 'baran', 'necati', 'ipek'], lines: [
      [N, 'Sözleşme önünde. Kırmızı kalemle düzeltilmiş, temize çekilmiş. Madde yedi: net doksan bir. Madde on dört: süre yıkımdan, yirmi sekiz ay. Madde on beş: kira yardımı teslime kadar. Gecikme cezası. Teminat. Yirmi üçüncü sayfa: cayma bedeli, bağımsız bilirkişi hesaplar.'],
      [N, 'Ayaz Bey masanın ucunda, kasketini çıkarmış. Teminat mektubu dosyanın içinde, banka mühürlü. Tuncay Bey eşikte; 6 numaranın devri masada, imzalı.', 'yol_ayaz'],
      [N, 'Tuncay Bey eşikte. Ortak bulamamıştı. Ama sabah İpek’e bir telefon gelmiş: Ayaz Bey ortak olmayı kabul etmiş. Eski çırak, eski ustanın teminatı. Tuncay Bey bunu kabul ederken gözlerini kapatmış.', 'yol_tuncay_sartli'],
      [N, 'Annenin adını düşünüyorsun. Saadet. Defterin ilk satırı: “Aidat: Saadet Hanım, 5 numara, ödendi.” Şimdi son satır.', 'soz_anne'],
      [N, 'Binayı düşünüyorsun. Üçüncü basamak. Tuna Nehri. Horoz. “Biz de riskliyiz.” Yeni binada bir oyuk bilerek bırakılacak; teyze şart koştu.', 'soz_bina'],
      [N, 'Baran’ı düşünüyorsun. Masanın altında ayağı ayağına değiyor. Cebinde bir bilet. Ya da senin cebinde. Bir binanın ve bir merdivenin son satırı aynı kalemde.', 'soz_baran'],
      [N, 'Teyze sözleşmenin kenarına, kendi el yazısıyla, küçük bir not düşmüş: “Bahçede dut kalacak.” İpek bunu madde olarak eklemiş. Teyzenin ilk maddesi.'],
      [N, 'Masanın ucunda Doğan Bey. Gözlüğünü takmış, sözleşmeyi okuyor. İlk kez. Kırk yıldır hiçbir şeyi okumadan evet diyen adam, bugün bir sayfayı iki kez okuyor. Sonra sana dönüp başparmağını kaldırıyor.'],
      [N, 'Ve bir de ötekiler var. Kolay olanlar. Hisseni satıp gitmek. Ya da hiçbir şeyle uğraşmamak; Tuncay Bey’in cebindeki versiyon beşi istemek. Kalem her şeye yazar.']],
      ipucu: 'Bu son karar. Kiminle imzaladığın, nereye imzaladığın ve imzalayıp imzalamadığın sezonun sonunu belirler.',
      choices: [
        { t: 'Kalemi al, imzala; sonra kalemi Baran’a uzat', to: 'e_net', if: 'baran>=3', set: 'son_net', toast: 'Baran imzanın altına yedi basamaklı bir merdiven çizdi.' },
        { t: 'İmzala ve defteri al: yeni binanın ilk yöneticisi olarak', to: 'e_oybirligi', if: 'aday_ol', set: 'son_yonetici', toast: 'Necati Bey kravatını düzeltti. “Yardımcınız hazır.”' },
        { t: 'Hisseni sat; anahtarı Necati Bey’e ver, git', to: 'e_anahtar', set: 'son_anahtar', toast: 'Anahtar Necati Bey’in avucunda. Ilık.' },
        { t: 'Yoruldun. Tuncay Bey’den versiyon beşi iste. Bitsin', to: 'e_ruhsat', set: 'son_ruhsat', guven: { komsu: -1 }, toast: 'Teyze taburesine oturdu. Hiçbir şey demedi.' }] },

    ...sonlar
  }
};
