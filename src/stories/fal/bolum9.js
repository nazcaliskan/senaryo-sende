import { N } from '../_ortak.js';

// Sihr-i Fincan · 1. sezon · Bölüm 9: "Vedasız Gidilmez"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: cumartesi şafağı Nermin'in mutfağı, iki kadın ve Nermin'in elli yıllık dileği -> Köpük'te son plan, Ece ve Arda ->
// Ece'yle sahil yolu, "yeter" ve yedinci kelime -> gazinonun altındaki gümüş mahzeni, şişeler ve yırtık sayfa ->
// Lâl Hanım mahzende, Leman'ın hikâyesi -> akşamüstü yokuş, Kaan -> evde hazırlık, anneanne oyuncunun adını söyler.
// Bitiş (son: true): Ocak gazinoda değil, yokuşta toplanır. Fenerli yedi kişi yokuşu çıkar, masalar yeşil kapının önüne kurulur.
// Yedinci masaya, çizginin içinden, Nermin Hanım oturur: yedinci ocak fincanın ailesidir.
//
// Kanon (bu bölümde açılır):
// - Nermin'in dileği (1974, gösteriden önce kuliste, Saniye'nin cezvesinden paylaştıkları kahveyle kendi fincanına):
//   "Saniye beni hiç unutmasın." Bedeli: "elveda". Saniye'nin her akşamki radyosu, her sabahki dokuz çekirdeği bu dilektir.
// - Yırtık Ocak sayfası gümüş mahzeninde: "Gümüş · Leman · 1974 · 'Saniye ile Nermin hiç barışmasın.' Bedel: Leman."
// - Gümüş, bekçisinden aldığı kelimeyi şişeye koymaz, yok eder. Leman adını ne söyleyebilir ne yazabilir. Adı yeniden ancak
//   onu bilen biri bakır cezvenin kahvesiyle söylerse var olur. Bütün hafta Lâl'in istediği buydu: biri adını bulsun.
// - Yedinci ocak: fincan ailesi. Cezvesi yoktur, ikiz fincanları vardır. Fincan konuşmaz, dinler.
//
// Mekânlar: oda (Nermin'in mutfağı, oyuncunun evi), kafe (Köpük), mahzen (gazinonun altı), sokak (sahil yolu, yokuş).
// Karakterler (bu bölümün cast'ı): nermin, arda, lal.
//
// Önceki bölümlerden okunan bayraklar: sarki_soyle, kagit_uzat, odadan_cik, anneyi_iceri, lal_leman, lal_dugme, lal_hayir,
//   teklif_dusun, teklif_ret, kaana_saril, kaanla_otur2, kaani_yolla, ece_ocakta, ece_once, arda_cesaret, amca_soyle, amca_birak,
//   hoca_yaninda, hoca_ortada, opucuk, cumartesiden_sonra, hayir_dedin, adimi_geri, orta_kalsin, program_al, negatif_al,
//   lale_acima, lale_ofke, soylenmeyen, ece_arda, anneye_leman, mert_parola, nermine_el, kahve_sozu, fincan_defneye.
// Bu bölümün bayrakları:
//   adimla_seslen / kuzum_geri / anneye_sitem        anneanne kuzum diyemeyince
//   plan_mahzen / plan_ocak / plan_lal               Köpük'te son plan
//   defne_konussun / defne_sus / defne_birlikte      Defne Ocak'ta konuşsun mu
//   ece_ben_yaninda / ece_arda_yaninda / ece_mert    Ece'nin yeter anı
//   kuzum_sisesi / yirtik_kayit / eli_bos            mahzende ne alınır
//   lale_soz / lale_hesap / lale_ret                 Lâl Hanım'ın isteği
//   kaanla_yokus / kaana_not2 / kaan_bekle2          akşamüstü Kaan
//   yelek_giy / yelek_anneye / terlik_cepte          Ocak'a hazırlık
// Güven/ilişki: anne, ece, kaan, defne, arda.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] },
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] }
};

export const bolum9 = {
  start: 'j1',
  nodes: {
    j1: { set: 'oda', bolum: 'Bölüm 9 · Vedasız Gidilmez', mood: 'safak', on: ['anne', 'nermin'], lines: [
      [N, 'Bir kelimenin yokluğu, bir odadaki bir sandalyenin yokluğu gibi; bütün gece kimse oturmaz, ama herkes oraya bakar.'],
      [N, 'Cumartesi şafağında Nermin Hanım’ın mutfağındasın. Pencereden limon ağacının dalları ve aralarından yokuşun ilk ışığı görünüyor; masada buharı çoktan bitmiş iki fincan çay ve kurumuş telveli bir bakır kahve fincanı duruyor.'],
      [N, 'Bütün gece burada kaldınız. Kaan masanın ucunda başı kollarının üstünde uyuyakaldı, Defne kanepede babaannesinin hırkasına sarındı, sen mutfağın kapısında, sırtın duvarda yere oturdun.'],
      [N, 'İki kadın bütün gece konuştu, ya da konuşmadı; konuşmanın yerine çay içtiler, birbirlerinin ellerine baktılar, bir kez gülüp sustular. Elli yıllık bir sessizlik bir gecede dolmaz, ama başlar.'],
      [N, 'Anneannen sana bakıyor. Sabahtan beri üç kez ağzını açıp kapattı ve kelime gelmiyor; kuzum, elinin altındaki kapı kolu, yok.'],
      ['anne', 'Gel… Gel buraya. Otur. Yanıma.'],
      [N, 'Kelimenin olması gereken yerde bir nefes var. Anneannen bunu sesli bir nefesle, bir öksürükle, bir boğaz temizlemeyle kapatmaya çalışıyor; her seferinde boşluk biraz daha büyüyor.'],
      [N, 'Hastanede ona nakaratı söylemiştin ve o ikinci sesi tutmuştu. Bu sabah anneannen o şarkıyı kelimeleri olmadan, kendi kendine mırıldanıyor; kelimesiz bir şarkı her zaman tamamdır.', 'sarki_soyle'],
      [N, 'Hastanede ona boş bir kâğıt uzatmıştın ve anneannen o kâğıdı Nermin’in avucuna koymuştu. Bu sabah Nermin Hanım’ın önlüğünün cebinden katlı bir kâğıdın ucu görünüyor; bir nokta, o kadar, ve saklamış.', 'kagit_uzat'],
      [N, 'Hastanede odadan çıkıp iki kadını yalnız bırakmıştın. Anneannen bu sabah sana bir kez bakıp başını sallıyor; teşekkür, o zaman söyleyemediği bir şey.', 'odadan_cik'],
      [N, 'Kaan masanın ucunda kıpırdayıp uykusunda bir şey mırıldanıyor; bir ad değil, bir kahve: sade. Defne kanepeden ona bir yastık atıyor, yastık masaya düşüyor ve Kaan uyanmıyor. Nermin Hanım torunlarına elli yıl önceki bir okul koridorunu hatırlar gibi gülümseyerek bakıyor.'],
      [N, 'Nermin Hanım bastonsuz kalkıp ocağın başına gidiyor ve bakır cezveye değil, kendi cezvesine uzanıyor; alüminyum, sapı yarı erimiş, seninkinin aynısı. Bütün mahallede herkesin mutfağında bu cezveden bir tane var, mahallenin gayriresmî üniforması.'],
      ['nermin', 'Saniye. Bir şey söyleyeceğim. Elli yıl önce söylemem gerekirdi. Gösteri gecesi. Sen kulise girmeden önce. Senin cezvenden bir fincan kahve içmiştik, hatırlıyor musun? Paylaşmıştık. Benim fincanıma.'],
      ['nermin', 'Sen lavaboya gittin. Ben fincanın üstüne eğildim. Gidiyordum ya. Bir hafta sonra Ankara. Korktum. Unutur diye korktum. Fincana dedim ki: Saniye beni hiç unutmasın.'],
      [N, 'Anneannenin elindeki çay bardağı yavaşça, ses çıkarmadan tabağa iniyor. Dokuz zeytin çekirdeği, her sabah, elli yıl; her akşam radyo, aynı nakarat. Hiç unutmasın, kelimesi kelimesine.'],
      ['nermin', 'Ben bir kelime kaybettim o gece. Hep bunu düşündüm, hangisi diye. Sonra anladım. O hafta herkese aynı şeyi söylüyordum. Öğretmenlere, komşulara, sana. Elveda. Elli yıldır kimseye elveda diyemedim. O yüzden gidemedim belki. Vedasız gidilmez.'],
      [N, 'Nermin Hanım elli yıllık bir şakaya güler gibi gülüyor ama anneannen gülmüyor; gözlüğünü çıkarıp siliyor ve takıyor. Sonra ilk kez gördüğün bir şey yapıyor: Nermin’in elini alıp kendi yanağına koyuyor.'],
      [N, 'Anneannen sana dönüyor ve bir şey söyleyecek; kuzumun olduğu yerde bir boşluk var ve anneannen o boşluğun etrafından dolaşmaya çalışıyor. Sana nasıl seslenecek? Elli yılda ilk kez senin için bir kelime arıyor.']],
      ipucu: 'Anneannen sana bir ad arıyor. Ona kendi adınla seslenmesini söylersen kaybı bir kapıya çevirirsin; geri alacağına söz verirsen bir hedef koyarsın; kızarsan yalnız yaptığı şeyin ağırlığını ona geri verirsin.',
      choices: [
        { t: 'Yanına otur: “Adımla seslen bana anneanne. Hiç seslenmedin. Dene.”', to: 'j1b', set: 'adimla_seslen', guven: { anne: +1 }, toast: 'Anneannen adını ilk defa söyledi.' },
        { t: 'Elini tut: “Kuzum’u geri alacağım. Bu gece. Söz.”', to: 'j1b', set: 'kuzum_geri', guven: { anne: +1, kaan: +1 } },
        { t: '“Neden bana sormadan yaptın? Ben ödeyebilirdim. Sen yeter ödedin demiştin. Sen de yeter ödedin!”', to: 'j1b', set: 'anneye_sitem', guven: { anne: -1, ece: +1 } }] },

    j1b: { set: 'oda', mood: 'safak', on: ['anne', 'nermin'], lines: [
      [N, 'Anneannen bir süre sana bakıp ağzını açıyor ve adını söylüyor: {ad}. Bir kez, yavaşça, ilk kez tadına bakıyormuş gibi; sonra bir daha: {ad}.', 'adimla_seslen'],
      ['anne', 'Güzel bir ad. Ben koydum biliyor musun? Annen istemedi, ben ısrar ettim. Sonra hiç kullanmadım. Hep kuzum dedim. Ad, ağzıma büyük gelirdi. Şimdi tam oluyor.', 'adimla_seslen'],
      [N, 'Elini tutuyorsun ve anneannen eline bakıyor; bir söz. Bir hafta önce onun eli bir keseyle senin elindeydi, şimdi senin elin bir sözle onunkinde.', 'kuzum_geri'],
      ['anne', 'Söz verme. Söz büyük kelime. Nermin’e de biri söz vermişti, gösteride yanında olacağım diye. Sonra bir fincana bir şey söyledi. Ben. Ama… tut. Elimi tut. Söz verme, tut.', 'kuzum_geri'],
      [N, 'Sesin mutfakta yankılanıyor; Kaan uyanıp başını kaldırıyor, Defne kanepeden doğruluyor. Anneannen kıpırdamıyor, yüzü sakin, hak ettiğini bilen biri gibi.', 'anneye_sitem'],
      ['anne', 'Haklısın. Sormadım. Elli yıl önce de sormadım. Ama bak, bir fark var. Elli yıl önce bir kadını bahçeye kapattım. Dün gece bir kadını uyandırdım. Aynı cezve. Aynı ben. Farklı kelime.', 'anneye_sitem'],
      [N, 'Nermin Hanım cezveyi ocaktan alıp sıradan, büyüsüz kahveyi sana, anneannene ve kendine, sonra Kaan’la Defne’ye de birer fincana döküyor. Mutfağın masası beş fincanla doluyor; bir sofra.'],
      ['nermin', 'Bu gece Ocak. Biliyorum. Ocak beni hiç çağırmadı. Elli yıldır. Ama ben Ocak’ı bilirim. Annem fincanla Ocak’a giderdi. Cezvesiz. Masanın en ucunda otururdu. Kimse ona bakmazdı. Fincan konuşmaz, dinler.'],
      [N, 'Yedinci masa, gazinoda boş duran; masanın kendisi var, o kadar. Yedinciyi kimse bilmez demişti Lâl Hanım, biri hiç konuşmaz demişti anneannen; fincan dinler.'],
      ['nermin', 'Annem öldükten sonra yedinci masaya kimse oturmadı. Ben bahçeden çıkamazdım. Defne bilmezdi. Elli yıldır fincanın ailesinin yeri boş. Bu gece… belki.'],
      [N, 'Defne kanepeden kalkıp mutfağın kapısına geliyor, babaannesinin hırkası omuzlarında. “Babaanne. Bu kişi… ben… fincanın ailesi miyim?” Nermin Hanım torununa uzun uzun bakıyor; bu hafta ikinci kez.'],
      ['nermin', 'Sensin. Hep sendin. Ben pencereye bakarken sen bana bakıyordun. Fincan dinler, Defne. Sen hep dinledin. Ben duymadım. Kusura bakma. Saniye’den öğrendim bu lafı. Özür diyemeyenlerin lafı.']],
      next: 'j2' },

    j2: { set: 'kafe', bolum: 'Öğle · Köpük', on: ['arda', 'ece'], lines: [
      [N, 'Cumartesi öğlen Köpük’ün camında yeni bir kâğıt var: Bu akşam kapalı. Ocak. Kimse anlamayacak ama Arda yine de yazmış. Duvardaki saat yürüyor; on ikiyi on üç geçiyor, kırk yıl sonraki ilk cumartesi.'],
      [N, 'Nişanlı amca kelimesini fısıldayıp yeter demişti ve saat yürümüştü; Arda saate her baktığında gülümsüyor. Tezgâhın arkasında ilk kez Arda’nın annesini görüyorsun; Arda’nın yana kayan gülüşü ondanmış.', 'amca_soyle'],
      [N, 'Nişanlı amcayı dinlenmeye bırakmıştınız ve saat hâlâ on biri yedi geçiyor. Arda bu sabah saati indirip tezgâhın üstüne koymuş: “Bu gece ya yürür ya atarım.” Şaka; galiba.', 'amca_birak'],
      [N, 'Masada Ece, Arda, Defne ve Kaan var. Kaan’ın gözleri uykusuzluktan kızarık, Defne kronometresini kurmuş ama başlatmamış, Ece’nin önünde Arda’nın termosundan doldurulmuş bir bardak ıhlamur duruyor.'],
      [N, 'Arda dün kantinde cümlesini bitirmiş, fincanı ben tuttum demişti. Ece bugün ona bakarken gözlerinde kızgınlık değil, yumuşak, çözülmekte olan bir şaşkınlık var.', 'arda_cesaret'],
      [N, 'Ece Ocak’ta senin yanında yeter diyecekti; plan bu. Ece bugün bunu bir kâğıda yazıp katlamış ve cebine koymuş; yazarsan gider, o da gitmesin diye cebinde tutuyor.', 'ece_ocakta'],
      [N, 'Ece’ye yedinciyi bugün söylemesini istemiştin, kantinde, ama o floresan ışığında söylenmez demişti. Bugün kafenin sarı ampullerinin altında sana bakıyor; gözleri burada da değil diyor.', 'ece_once'],
      ['arda', 'Durum. Ocak bu gece dokuzda. Gazinoda. Gümüşün mahzeni gazinonun altında. Annem kırk yıl oraya kahve taşıdı, Ocak’tan önce. Kapının yerini biliyorum. Arka avlu, çöplerin yanı, yeşil bir kapı.'],
      ['defne', 'Bir yeşil kapı daha. Bu kişi… ben… bu şehirde her şeyin yeşil kapısı mı var?'],
      ['kaan', 'Babaannem dedi ki yedinci masa fincanın. Defne’yle babaannem. Bu gece onlar da oturmalı. Ama babaannem bahçeden çıkamaz. Anneannenin dileği onu uyandırdı ama çizgiyi silmedi.'],
      [N, 'Nurhan Hoca’dan bütün okula değil, yalnızca sana bir mesaj geliyor: “Bu gece dokuz. Döküm hazır. Cep defterime yazdım: yanında. Bir de bugün sabah bir ıslık duydum, kapımın önünde. Kim olduğunu bilmiyorum. Pencereyi açtım. N.”'],
      [N, 'Nurhan Hoca’yı yanında durması için çağırmıştın; cep defterine yazdığı altı çizili kelime. Unutmamış, ya da unutmuş, okumuş ve yeniden hatırlamış.', 'hoca_yaninda'],
      [N, 'Nurhan Hoca’yı ortada durması için çağırmıştın, ama mesajında “yanında” yazıyor; cep defterinin eski notu. Belki ortada olmanın kuralını unutmuş, belki unutmamış ve seçmiş.', 'hoca_ortada'],
      [N, 'Herkes sana bakıyor, pazartesi gibi. Ama pazartesi bakışlar bekliyordu; bugün biliyorlar, bir haftada ne olduğunu, kimin neyi kaybettiğini, kimin neyi verdiğini.'],
      [N, 'Kafanda Lâl Hanım’ın teklifi dönüyor: cezveyi gönüllü ver, Kaan’a adın, Nermin’e çizgisi. Düşüneceğim demiştin ve düşündün, gece boyunca, bir mutfağın kapısında, yerde.', 'teklif_dusun'],
      [N, 'Kafanda Lâl Hanım’ın teklifi dönüyor ve sen hayır demiştin, cezve satılık değil. Gece boyunca bir mutfağın kapısında bu hayırı tarttın; hâlâ hayır.', 'teklif_ret'],
      [N, 'Masanın ortasında Arda’nın çizdiği bir kroki var: gazino, arka avlu, yeşil kapı, merdiven, mahzen ve bir ok. Ocak’a üç saat kala Lâl Hanım her zaman sahnede prova yapar.']],
      ipucu: 'Üç yol var. Mahzene inersen kelimeleri kendi gözünle görürsün; Ocak’a güvenirsen yasayı kullanırsın; Lâl Hanım’la yüzleşirsen elli yıllık bir hikâyeyi masaya koyarsın. Hangisi olursa olsun, bu akşam herkes aynı yere varacak.',
      choices: [
        { t: 'Krokinin okuna parmağını koy: “Mahzen. Ocak’tan önce. Ne varsa görelim.”', to: 'j2b', set: 'plan_mahzen', guven: { arda: +1, kaan: +1 } },
        { t: '“Ocak’ın tek yasası var. Bu gece yasayla oynayacağız. Gizlice değil.”', to: 'j2b', set: 'plan_ocak', guven: { anne: +1, defne: +1 } },
        { t: '“Lâl Hanım’a gideceğim. Şimdi. Elinde fotoğraflar, defterde bir ad.”', to: 'j2b', set: 'plan_lal', guven: { defne: +1 } }] },

    j2b: { set: 'kafe', on: ['arda', 'ece', 'defne'], lines: [
      [N, 'Arda’nın annesi tezgâhın arkasından çıkıp masaya altı büyüsüz fincanlık bir tepsi ve bir tabak kurabiye bırakıyor. Elleri Arda’nınkiler gibi, bileğinde aynı kahve lekesi; sana bakıp yana kayan bir gülüşle gülümsüyor.'],
      [N, 'Kadın tek kelime etmeden gidiyor, ama tepsinin kenarına eski bir cumartesiye ait küçük bir Köpük fişi bırakmış: saat on yedi on bir, bir kahve, pirinç. Arkasında kurşun kalemle: Ece. Ağlıyordu. Ücret alınmadı.'],
      [N, 'Ece fişi görüp alıyor ve bakıyor; bir hafta önce, bir ömür önce. Fişi katlayıp cebine, yeter yazan kâğıdın yanına koyuyor.'],
      [N, 'Defne kronometresini masaya koyuyor ama başlatmıyor; bir süre ona, sonra sana bakıyor. Bu hafta Defne’nin gözleri değişti; ilk gün bir satranç oyuncusunun gözleriydi, bugün bir oyunu bırakmaya karar vermiş birinin.'],
      ['defne', 'Bir şey isteyeceğim. Bu gece Ocak’ta… bu kişi… ben… konuşmak istiyorum. Dört yüz kişinin önünde dilek tutan kişi olarak. Ocak bunu yargılayacak. Bu kişinin kendi ağzından duysun istiyorum.'],
      ['defne', 'Ama senin cezven. Senin borcun. Senin yedi günün. Sen hayır dersen… artık diyebiliyorsun… konuşmam. Bu kişi bunu da öğrendi bu hafta. Sormayı.'],
      [N, 'Defne’yi Ocak’ın ilk gecesi korumuştun. Defne bu sabah kendi fincanını masaya, senin önüne koyuyor; bir rehin gibi, bir teşekkür gibi.', 'defneyi_korudu'],
      [N, 'Defne’yi Ocak’ın ilk gecesi göstermiştin. Defne bu sabah bunu anmıyor, ama ocak bunu yargılayacak derken sesi bir an titriyor; bir kez yargılandı zaten, senin ağzından.', 'defneyi_gosterdi'],
      [N, 'Kaan kuzenine bakıyor, bir şey diyecek ama demiyor. Bu ailede herkes artık bir şeyi söylemeden önce birine soruyor; yeni bir alışkanlık, henüz biraz eğreti.']],
      ipucu: 'Defne Ocak’ta kendi adına konuşmak istiyor. Ona sözü verirsen kendi hikâyesini taşır; sen konuşursan onu korursun ama sesini alırsın; birlikte konuşursanız yük ikiye bölünür.',
      choices: [
        { t: '“Konuş. Sen dilerken kimse seni dinlemedi. Bu gece dinlesinler.”', to: 'j3', set: 'defne_konussun', guven: { defne: +1 }, toast: 'Defne kronometreyi başlattı.' },
        { t: '“Ben konuşacağım. Cezve benim. Sen yanımda dur.”', to: 'j3', set: 'defne_sus', guven: { anne: +1 } },
        { t: '“Birlikte. Sen bir cümle, ben bir cümle. Program gibi.”', to: 'j3', set: 'defne_birlikte', guven: { defne: +1, kaan: +1 } }] },

    j3: { set: 'sokak', bolum: 'Öğleden sonra · Sahil yolu', on: ['ece'], lines: [
      [N, 'Defne kronometreyi başlatıyor ve sayılar akmaya başlıyor. “Üç dakika. Bu kişi… ben… üç dakika konuşacağım. Ocak’ta kimse üç dakikadan fazla dinlemez. Babaannem öyle dedi.”', 'defne_konussun'],
      [N, 'Defne başını sallıyor; rahatlamış mı, kırılmış mı, belli değil. “Yanında. Tamam. Bu kişi yanında durmayı da bilir. Bir gösterinin sunucusu herkesin yanında durur.”', 'defne_sus'],
      [N, 'Defne bir kâğıt çıkarıp ikiye bölüyor; bir sütun senin, bir sütun onun. “Program” diyor ve bu hafta ilk kez gerçekten gülümsüyor. “Sen bir cümle, ben bir cümle. Kronometre bende.”', 'defne_birlikte'],
      [N, 'Mahzen. Arda krokiyi katlayıp Kaan’a veriyor: “Saat altıda. Arka avlu. Ben kapıyı açarım. Sonra annem beni öldürür. Sonra devam ederiz.”', 'plan_mahzen'],
      [N, 'Ocak. Defne kronometresine dokuz için bir alarm kuruyor: “Yasa. Bu kişi… ben… yasayı ezbere bilirim. Kuralları sevenlerin sırası geldi.” Arda gülüyor, Kaan da.', 'plan_ocak'],
      [N, 'Lâl Hanım. Kaan sana bakıp “Yalnız gitme” diyor ve gitmeyeceğini söylüyorsun; sonra yalnız gitmeye karar veriyorsun. Kaan bunu yüzünden okuyor, bir şey demiyor ve bu sefer sormuyor da.', 'plan_lal'],
      [N, 'Masadan kalkarken Ece kolunu tutuyor: “Benimle yürü. Biraz. Deniz tarafına. Sonra nereye gideceksen git.”'],
      [N, 'Sahil yolunda öğleden sonra güneşi denizin üstünde kırılıyor ve martılar iskelenin direklerinde sıra sıra oturuyor. Simitçi tezgâhını bugün iskelenin başına kurmuş; bir haftadır her gün başka bir yerde, gezici bir simit imparatorluğu.'],
      [N, 'Ece atkısız, saçı açık yanında yürüyor; rüzgâr saçını yüzüne getiriyor ve itmiyor. Elinde bir simit var ve onu ikiye bölmeden, bütün olarak kendine yiyor.'],
      ['ece', 'Bak. Bütün simidi yiyorum. İlk defa. Hep ikiye bölerdim. Büyük yarısını sana verirdim. Bir gün sordum kendime, neden büyüğünü? Bilmiyordum. Şimdi biliyorum. Bu yedincinin bir parçası.'],
      [N, 'Ece iskelenin başında, Kaan’ın yaslandığı korkulukta durup denize bakıyor.'],
      ['ece', 'Bu gece yeter diyeceğim. Kesin. Annem gelecek ya da biz gideceğiz. Babamın İzmir’de başka bir iş bulma ihtimali varmış. Dün aramışlar. Babam ağladı. Babam hiç ağlamaz.'],
      ['ece', 'Ve yeter dediğim an pirinç bir kelime alacak. Söylemediğim en önemlisini. Arda’nın amcası söyleyip yeter dedi, bir şey kaybetmedi. Ben de öyle yapacağım. Ama…'],
      [N, 'Ece söylenmemiş altı kelimeyi sana saymıştı: korkuyorum, İzmir’i sevmiyorum, Mert’in kalesi, dördü, beşi, altısı. Yedincisi şimdi dudaklarında ve rüzgâr saçını yüzüne getiriyor.', 'soylenmeyen'],
      ['ece', 'Ama yedinciyi sana söylemek için bir an lazım. Bir an. Şimdi değil. Bu gece. Yeter demeden hemen önce. Yanımda kim olacak o anda? Bunu sana soruyorum. Çünkü yedincisi o kişinin önünde söylenecek.'],
      [N, 'Arda’nın kantinde söylediklerini, fincanı ben tuttum dediğini hatırlıyorsun. Ece de hatırlıyor; Arda’nın adı geçmeden yüzü bir an kızarıp soluyor.', 'arda_cesaret'],
      [N, 'Ece’nin telefonunda Mert’in bir fotoğrafı var: teyzesinin evinde kolilerden yeni bir kale yapmış, ama kapısı yok, terlik sende. Fotoğrafın altında tek kelime: Parola?', 'mert_parola']],
      ipucu: 'Ece yedinci kelimesini bir kişinin önünde söyleyecek. Yanında sen olursan o kelime sana kalır; Arda olursa bir başka hikâye başlar; Mert’i telefonda tutarsan Ece kelimeyi ailesine taşır.',
      choices: [
        { t: '“Ben. Yanında ben olacağım. Ne söylersen söyle.”', to: 'j3b', set: 'ece_ben_yaninda', guven: { ece: +1 } },
        { t: '“Arda olsun. Fincanı o tuttu. Kelimeyi o duysun.”', to: 'j3b', set: 'ece_arda_yaninda', guven: { ece: +1, arda: +1 } },
        { t: '“Mert. Telefonda. Parolayla. Kelimeyi kalesine götürsün.”', to: 'j3b', set: 'ece_mert', guven: { ece: +1, anne: +1 } }] },

    j3b: { set: 'sokak', on: ['ece'], lines: [
      [N, 'Ece başını sallıyor. “Sen. Biliyordum. Ama duymak istedim.” Korkuluktan ayrılıp her zamankinden sıkı koluna giriyor, pazartesi sabahı okul yolundaki gibi, ilk gün gibi.', 'ece_ben_yaninda'],
      [N, 'Ece bir an donup kalıyor, sonra kısık, şaşkın bir sesle gülüyor. “Arda. Sen beni Arda’ya mı veriyorsun?” Veriyor musun? Hayır, ama bir kapıyı aralıyorsun ve Ece bunu biliyor. “Peki. Peki. Bakalım.”', 'ece_arda_yaninda'],
      [N, 'Ece’nin gözleri doluyor. “Mert. Parolayla.” Telefonu çıkarıp kapısız kalenin fotoğrafına bakıyor: “Kapıyı da götürürüz. Terliği. Sende ya.” Başını sallıyorsun; terlik bir haftadır çantanda.', 'ece_mert'],
      [N, 'Ece iskelenin korkuluğundan ayrılmadan denize bakarak bir şey daha söylüyor: “Biliyor musun, yeter kelimesini hiç sevmedim. Annem kızınca derdi. Yeter. Şimdi bu kelime beni anneme götürecek. Ne garip.”'],
      [N, 'Simitçi tezgâhından sana el sallayarak sesleniyor: “Hayır diyen müşteri!” Gülüyorsun, Ece de gülüyor; bir haftada bu adamın aklında hayır diyen müşteri olarak kalmışsın, ne güzel bir unvan.'],
      [N, 'Ece ayrılmadan önce sana kopan bağcığının öbür yarısını uzatıyor. Bir hafta önce kulisteki karton ayın önünde ilk yarısını vermiş, sen bir şey bağlarsın belki demişti.'],
      ['ece', 'Öbür yarısı. Bende kalmıştı. İkisini birleştir. Bu gece. Ne olursa olsun. Bir şey bağla. Ben bağlayamıyorum zaten, bilirsin.'],
      [N, 'Bağcığın ilk yarısını gösteri sabahı yokuşta Kaan’ın bileğine bağlamıştın ve Kaan bir haftadır çıkarmadı. Öbür yarısı şimdi avucunda; iki yarım, iki ayrı bilek.', 'boncuk'],
      [N, 'Bağcığın ilk yarısı kulisten beri, bir haftadır cebinde; hiç çıkarmadın. Şimdi iki yarım avucunda birbirine değiyor.', '!boncuk']],
      next: 'j4' },

    j4: { set: 'mahzen', bolum: 'Akşamüstü · Gümüşün mahzeni', mood: 'gece', on: ['arda', 'kaan'], lines: [
      [N, 'Gazinonun arka avlusunda çöp konteynerleri, kırık sandalyeler ve bir yığın boş şarap kasası var. Duvarın dibinde, yarısı sarmaşığa gömülmüş küçük, yeşil boyalı bir kapı duruyor; boyası kat kat kalkmış, altından mavi, onun altından kırmızı çıkıyor.'],
      [N, 'Arda’nın krokisindeki kapı bu; mahzene gizlice inmek için planı Arda yapmıştı. Şimdi kilidin önüne eğilmiş, bir tel parçasıyla uğraşıyor: “Annem öğretti. Bunu bilmesen iyi olur.” Kahveci ailesinin gizli yetenekleri bitmiyor.', 'plan_mahzen'],
      [N, 'Ocak’a yasayla gidecektin, ama Ocak’tan önce bilmen gereken bir şey var; Arda bir ara kulağına yasa bilmediğin şeyi korumaz diye fısıldadı. Kapının önündesiniz; yine de.', 'plan_ocak'],
      [N, 'Lâl Hanım’a yalnız gidecektin, ama gazinonun ön kapısı kilitli, tabela sönük. Arka avluya dolaştığında Arda’yla Kaan’ı kapının önünde buluyorsun. “Yalnız gitme demiştim. Sormadım. Geldim” diyor Kaan.', 'plan_lal'],
      [N, 'Kapı açılıyor ve içeriden soğuk bir hava çıkıyor; nem değil, metal, gümüş kokusu diye bir şey varsa işte bu. Taş bir merdiven aşağı iniyor; basamakların kenarı aşınmış, ortası çukur, elli yıllık ayak izleri.'],
      [N, 'Kaan telefonunun ışığını yakıyor; en önde Arda, ortada sen, arkada Kaan iniyorsunuz. Merdiven bitince bir koridor, koridor bitince açık bir kapı.'],
      [N, 'İçerisi tonozlu tavanlı, tuğla duvarlı bir mahzen. Duvarların her yerinde, yerden tavana raflar ve rafların her yerinde yan yana dizili, serçe parmağı boyunda cam şişeler var.'],
      [N, 'Binlerce, on binlerce; her birinin dibinde bir tutam kuru telve, boynunda gümüş mürekkepli bir etiket. Kaan’ın telefonunun ışığı rafların üstünde dolaştıkça şişeler ışığı yansıtıyor ve bütün mahzen bir anda yıldızlarla dolu bir gökyüzüne dönüyor.'],
      [N, 'Yürüdükçe etiketleri okuyorsun: anne, lütfen, gitme, kal, ben, sen, teşekkürler, bir ad, bir ad daha. Bir şehrin elli yıllık söylenmemiş, kaybolmuş, bir fincana verilmiş kelimeleri.'],
      ['arda', 'Annem her Ocak’tan önce buraya kahve getirirdi. Hiç içeri girmezdi. Kapıda bırakırdı. İçeri bakmaktan korkardı. Şimdi anlıyorum neden.'],
      [N, 'Kaan bir rafın önünde durup ışığını en öndeki, en yeni şişelerden birine tutuyor. Etikette senin adın, yanında bir K var. Kaan şişeye bakıyor, dokunmuyor, elini cebine sokuyor.'],
      [N, 'Yanında telvesi taptaze bir şişe daha var: kuzum, yanında bir S, dün gece. Anneannenin; bir haftada iki kelime, elli yıllık özürün iki raf aşağısında.'],
      [N, 'Daha aşağıda, en eski raflardan birinde tozlu bir şişe duruyor: elveda, yanında bir N, tarih elli yıl önceki gösteri gecesi. Nermin Hanım’ın elli yıldır kimseye söyleyemediği kelime.'],
      [N, 'Bir rafın tamamı tek bir tarihe, bir deprem yılına ait; yüzlerce şişe ve hepsinde aynı kelime: anne. Bir başka raf bir savaş yılının: dön. Bir başka raf ince ve kısa, bir okul gösterisinin gecesi: ben, herkes, yalnızca.'],
      [N, 'Arda üstünde Hatçe yazan, yanında bir P olan bir şişenin önünde duruyor; kendi babaannesinin kelimesi değil, babaannesinin adı. Biri babaannesinin adını kaybetmiş. Arda şişeye dokunmuyor: “Dedem. Hep ona hanım derdi. Hiç adıyla seslenmezdi. Şimdi anlıyorum.”'],
      [N, 'Ve mahzenin en dibinde bir masa var; üstünde bir defter değil, cam bir fanusun altında tek bir sayfa duruyor. Sararmış, kenarı yırtık; Ocak defterinin eksik yarısı.'],
      [N, 'Fanusun camından okuyorsun; Nurhan Hoca’nın annesinin aynı eğri el yazısı, aynı mürekkep: Gümüş, Leman, 1974. Tırnak içinde: Saniye ile Nermin hiç barışmasın. Altında: Bedel: Leman.'],
      [N, 'Leman, kendi adı. Gümüş, bekçisinden kendi adını almış ve onu hiçbir şişeye koymamış. Bu mahzende her kelime var, bir o yok; raflarda etiketi duran ama şişesi hiç olmamış boş bir yuva var: L.']],
      ipucu: 'Mahzende üç şey senin elinin altında. Kuzum şişesi anneanneni, yırtık sayfa elli yıllık gerçeği getirir. Hiçbir şeye dokunmazsan bu mahzenden yalnızca bildiklerinle çıkarsın; bu da bir şeydir.',
      choices: [
        { t: 'Kuzum şişesini raftan al, avucunda kapat', to: 'j4b', set: 'kuzum_sisesi', guven: { anne: +1, arda: -1 } },
        { t: 'Fanusu kaldır, yırtık sayfayı al', to: 'j4b', set: 'yirtik_kayit', delil: 'leman_kaydi', guven: { anne: +1 } },
        { t: 'Hiçbir şeye dokunma. Bak. Ezberle. Çık.', to: 'j4b', set: 'eli_bos', guven: { arda: +1, defne: +1 } }] },

    j4b: { set: 'mahzen', mood: 'gece', on: ['lal', 'kaan', 'arda'], lines: [
      [N, 'Kuzum şişesini alıyorsun; cam soğuk ve avucunda kapatıyorsun. Bir şey olmuyor, kelime dönmüyor; şişe yalnızca bir şişe. Kelimeye kelime; hırsızlık değil, takas, gümüş böyle çalışır.', 'kuzum_sisesi'],
      [N, 'Fanusu kaldırıyorsun; sayfa elinde ufalanacak gibi. Katlayıp defterinin arasına koyuyorsun; elli yıllık bir yırtık, elli yıl sonra eksik yarısına yaklaşıyor.', 'yirtik_kayit'],
      [N, 'Hiçbir şeye dokunmuyor, etiketleri ezberliyorsun: özür, S; kuzum, S; senin adın, K; ben, D; elveda, N; ve boş yuva, L. Ezberlediğin şeyi kimse senden alamaz.', 'eli_bos'],
      [N, 'Merdivenden bir ses geliyor; topuk sesi değil, yumuşak, yavaş, terlikli bir ayak. Biri iniyor ve Kaan telefonun ışığını merdivene çeviriyor.'],
      [N, 'Lâl Hanım; gri kazak, orkidesiz topuz, boynunda zincir, elinde eski usul bir şamdanın içinde bir mum. Merdivenin son basamağında durup size bakıyor; gülümsemiyor ama kızgın da değil.'],
      ['lal', 'Arda. Annen kırk yıl bu kapıya kahve bıraktı ve bir kere içeri girmedi. Sen girdin. Hatçe Hanım’ın torunu. Babaannen de girerdi. Hep bir şey sorardı. Hep bir şey çalmadan çıkardı.'],
      [N, 'Lâl Hanım mumu masaya, fanusun yanına koyuyor. Fanusun altı boş, ya da değil, ya da senin elinde bir şişe var; Lâl Hanım bakıyor ve bir şey söylemiyor.'],
      [N, 'Lâl Hanım’a dün gece adını söylemiştin, Leman. Bugün mahzende, fanusun yanında, onun kendi kaydının önünde bu adı bir kez daha düşünüyorsun; Lâl Hanım da biliyor, gözleri dudaklarında.', 'lal_leman'],
      [N, 'Dün gece ona hayır, bu masada hiçbir şey konuşmayacağım demiştin. Şimdi başka bir masadasınız, mahzende. Lâl Hanım bunu hatırlatmıyor, ama bir sandalye çekip sana uzatıyor.', 'lal_hayir'],
      ['lal', 'Gördün demek. Hepsini. Elli yıllık dükkânımı. Ve en dipteki sayfayı. Okudun. Biliyorum, okudun. Herkes okur. Ama kimse anlamaz.'],
      ['lal', 'Gösteri gecesi kulisteydim. Saniye bir fincan kahve pişirdi, Nermin’le paylaştılar. Sonra Saniye lavaboya gitti. Nermin fincana bir şey fısıldadı. Ben gördüm. Sonra Saniye döndü, Nermin çıktı. Saniye kendi fincanına eğildi. Ben gördüm.'],
      ['lal', 'İki kız, bir cezve, iki fincan. Biri ötekini unutmasın dedi, öteki ötekini bırakmasın dedi. Ve ben, ikisinin arasında, elimde bir fotoğraf makinesiyle, aynanın önünde. Bir kere de ben olayım. Hiç olmadım.'],
      [N, 'Lâl Hanım boynundaki zinciri çıkarıp gümüş cezveyi avucuna alıyor, negatifteki gibi, elli yıl önce kulisteki kız gibi.'],
      ['lal', 'Annem o yaz ölmüştü. Gümüş bana kalmıştı. On altı yaşındaydım. Bu cezveye kahve koydum, kulisin çay ocağında. Ağlıyordum. İkisi barışmasın dedim. Hiç. Yalnız kalsınlar benim gibi.'],
      ['lal', 'Telve kurudu. Ve gümüş benden adımı aldı. O gün en çok söylediğim kelimeyi. Leman. Fotoğrafların arkasına yazıyordum. L. S. Leman Sarraf. Her fotoğrafa. Hepsi gitti. Adım hiçbir şişeye girmedi.']],
      next: 'j5' },

    j5: { set: 'mahzen', mood: 'gece', on: ['lal'], lines: [
      [N, 'Lâl Hanım mahzenin ortasında, binlerce şişenin arasında, bir mumun ışığında bir sandalyeye oturuyor; elinde küçük bir cezveyle yaşlı bir kadın, ve bir kız.'],
      ['lal', 'Ertesi sabah gidip sapın üstündeki kalbi çizdim. Saniye’nin cezvesinin. Kulisteydi, bırakmıştı. Kalbin ortasından. Gümüşün ucuyla. Bir çizik. Barışmasınlar diye bir işaret. Çocukluk.'],
      ['lal', 'Sonra Ocak defterinden sayfamı yırttım. Kimse okumasın diye. Kimse bilmesin, kimse sormasın. Saniye’nin bedel satırına da ben yazdım: Gümüşe çöktü. Herkes onun kelimesinin gümüşte olduğunu bilsin. Benimkinin değil.'],
      [N, 'Kartın arkasındaki çizik kalp, etiketlerin gümüş mürekkebi, yırtığın kenarındaki saç teli, bedel satırının eğik, sivri yazısı; hepsi bir kızın elinden çıkmış, elli yıl önce bir gece ve bir sabah.'],
      [N, 'Anneannenin programındaki çizik geliyor aklına; Nermin’in adının üstündeki gümüş değil, kurşun kalem çizgisi. Lâl Hanım’a soruyorsun ve başını sallıyor: “O ben değilim. O çizgiyi Saniye kendisi çekmiştir. Kendi kendini cezalandırmak, onun bileceği iş.”'],
      ['lal', 'Elli yıldır her kayıp kelime bana geldi. Her şişeyi ben etiketledim. Herkesin adını yazdım. Bir tek kendiminkini yazamadım. Deneyince mürekkep kâğıttan akıp gidiyor. Yazılan gider. Söyleyemiyorum. Söylenen olur ama ben söyleyemem.'],
      ['lal', 'Kimse de bilmiyor. Saniye biliyor, söylemez; barışmasınlar dediğim kadın, beni de affetmez. Nermin biliyor, söylemez; o da. Okulun kayıtlarından silindim, fotoğrafların arkasından. Bir tek bir kızın kutusunda kaldım. Elli yıl açılmayan bir kutuda.'],
      [N, 'Bodrumda elli yıldır bantla kapalı duran kutuyu sen açtın ve programda o satır vardı: Fotoğraflar: Leman Sarraf.', 'program_al'],
      [N, 'Bodrumda kulisteki aynanın önünde ağlayan kızın negatifini sen buldun; kendi kendini çekmiş bir kızın tek fotoğrafı.', 'negatif_al'],
      ['lal', 'Bakır söyleneni yapar. Bütün hafta bunu istedim. Bakır cezveyi istedim çünkü elinde bakır olan biri, adımı bilen biri, bir fincana adımı söylerse… geri gelir. Leman adını geri alsın. Dört kelime. Kimse söylemedi. Kimse bilmiyordu.'],
      ['lal', 'Kaan’ı yolladım. Defne’ye not yazdım. Nermin’in kapısını açtım. Bir düğme çaldım. Hepsi kötü şeyler. Biliyorum. Hepsi bir kişinin adımı bulması için. Biri kutuyu açsın diye. Sen açtın.'],
      [N, 'Lâl Hanım’ın sesi titremiyor, ama elindeki gümüş cezve titriyor ve mumun ışığında bir yanıp bir sönüyor; elli yıl, bir kızın adı.'],
      [N, 'Bodrumda fotoğrafı göğsüne bastırıp herkes onu dışarıda bırakmış demiştin. Şimdi karşında dışarıda bırakılmış bir kızın elli yıl sonraki hâli oturuyor.', 'lale_acima'],
      [N, 'Bodrumda fotoğrafı kutuya atıp iki kadını elli yıl ayırdı demiştin; hâlâ öyle. Bir kızın acısı iki kadının elli yılını almış; ama karşındaki kadın da elli yıldır adsız.', 'lale_ofke'],
      ['lal', 'Bu gece Ocak. Yokuşta. Gazinoda değil. Nermin gelemez, Ocak ona gidecek. Yedinci masaya. Ben karar verdim, Ocak kabul etti. Bu gece bakır cezveyle adımı söyleyecek misin? Yoksa beni burada, adsız, şişelerimin arasında mı bırakacaksın?']],
      ipucu: 'Leman sana elli yıllık bir istek getirdi. Söz verirsen bu gece onun adını taşırsın; hesabını önce istersen onun yaptıklarını masaya koyarsın; reddedersen onu kendi mahzeninde bırakırsın.',
      choices: [
        { t: '“Söyleyeceğim. Ama herkesin kelimesi sahibine dönecek. Hepsi.”', to: 'j5b', set: 'lale_soz', guven: { anne: +1, defne: +1 } },
        { t: '“Önce anneanneme ve Nermin Hanım’a kendi ağzınla anlat. Ocak’ta. Herkesin önünde.”', to: 'j5b', set: 'lale_hesap', guven: { anne: +1, kaan: +1 } },
        { t: '“Hayır. Elli yıl iki kadını ayırdın. Adını kendin bul.”', to: 'j5b', set: 'lale_ret', guven: { ece: +1 } }] },

    j5b: { set: 'mahzen', mood: 'gece', on: ['lal'], lines: [
      [N, 'Lâl Hanım bir süre sana bakıp uzun uzun, bir kez başını eğiyor. “Hepsi. Hepsini bir gecede. Kelimeye kelime. Bunun bir bedeli var, biliyorsun. Gümüş hiçbir şeyi bedava geri vermez.”', 'lale_soz'],
      [N, 'Lâl Hanım kuru, kısa bir gülüşle gülüyor. “Saniye’nin önünde. Elli yıl sonra. Sahnenin önünde değil, bir yokuşta. Peki. Anlatırım. Bir kere de ben olayım, değil mi?” Gülüşü kayboluyor.', 'lale_hesap'],
      [N, 'Hayır. Lâl Hanım kıpırdamıyor, mumun ışığı yüzünde. Kendi kendine “Hayır” diyor. “Saniye’nin torunu bana hayır diyor. Elli yıl önce Saniye bana bir kere bile hayır demedi. Hep güldü.” Başını kaldırıyor: “Belki hayır daha iyiydi.”', 'lale_ret'],
      [N, 'Kuzum şişesi avucunda ve Lâl Hanım ona bakıyor. “Al. Bu gece. Kelimeye kelime. Kimin kelimesini vereceğini Ocak’ta düşünürsün.” Şişeyi bırakmıyorsun, Lâl Hanım da geri istemiyor.', 'kuzum_sisesi'],
      [N, 'Yırtık sayfa defterinde ve Lâl Hanım bunu biliyor. “Götür. Nurhan’a ver. Defter bütün olsun. Elli yıldır yarım. Ben yarım bir kadınım, defter yarım kalmasın.”', 'yirtik_kayit'],
      [N, 'Lâl Hanım mumun ışığına bakıyor. “Bir şey daha. Bütün hafta kimse bana kızmadı. Sen kızdın, Kaan kızdı, ama yüzüme değil. Saniye elli yıldır bana kızmıyor. Kızgınlık bile bir bakıştır. O bana hiç bakmadı.”'],
      [N, 'Şişelerin arasında, en üst rafta etiketi buradan okunmayan bir şişe parlıyor ve Lâl Hanım onu gösteriyor. “Hayır. Senin. Kaan’ın verdiği karşılığında geri verdim ya. O şişenin yeri boş kaldı. Yeni bir şişe gelmedi oraya. Gelmesin.”'],
      [N, 'Mahzenden çıkarken merdivenin başında Arda durup Lâl Hanım’a dönüyor: “Annem bu gece de kahve getirecek. Kapıda bırakmayacak. İçeri getirecek. Ben söyleyeceğim.” Lâl Hanım bir şey demeden başını sallıyor.'],
      [N, 'Arka avluda akşamüstü güneşi gazinonun tuğlalarına vuruyor. Kaan’ın eli elinde; ne zaman tuttuğunu hatırlamıyorsun. Arda önden Köpük’e, annesine doğru yürüyor; Kaan durup sana bakıyor.']],
      next: 'j6' },

    j6: { set: 'sokak', bolum: 'Akşamüstü · Yokuş', on: ['kaan'], lines: [
      [N, 'Akşamüstü güneşi denizin üstünde ve yokuşun asfaltı turuncu. Bakkal kepenginin önünde tabure, simitçi tezgâhını topluyor, karşı apartmanda bir kadın çamaşır topluyor; bir haftanın son akşamüstü.'],
      [N, 'Kaan yanında yürüyor. Bir haftadır bu yokuşu her gün birlikte çıkıp indiniz ve bir kez bile aynı hızda değil; bugün aynı hızdasınız.'],
      [N, 'İskelenin ucunda onu bir an öpmüştün. Kaan bugün yokuşun ortasında durup sana bakıyor; gözleri dudaklarına inip gülüyor: “Ocak’tan önce olmaz. Yoksa hiçbir şey düşünemem.”', 'opucuk'],
      [N, 'Cumartesiden sonra, söz demiştin ve bugün cumartesi; Kaan bunu biliyor. “Cumartesiden sonra. Gece yarısından sonra mı, pazar sabahı mı? Kelimesi kelimesine ne demek? Defterime yazmam lazım.”', 'cumartesiden_sonra'],
      [N, 'İskelenin ucunda ona hayır demiştin. Kaan bugün elini cebinde tutarak yanında yürüyor, hayırına saygı duyuyor. Ama bir kez, fırının önünde, elinin tersi elinin tersine değiyor; kazara, belki.', 'hayir_dedin'],
      [N, 'Hastanede ona sarılmıştın ve Kaan bugün sana bakarken o sarılmanın sıcaklığı, bir haftanın en uzun gecesinden kalan sıcaklık, hâlâ gözlerinde duruyor.', 'kaana_saril'],
      [N, 'Kaan bir ara durup bakkalın camındaki yansımaya, arkanıza bakıyor, bir haftadır yaptığı gibi; sonra kendine gülüyor. “Siyah araba yok. Artık aramıyorum. Alışkanlık. Bir hafta sonra bile.”'],
      ['kaan', 'Bu gece cezveyi verirsen adını geri alırım. Ve sana adınla seslenirim. İlk iş. Ama vermezsen, Orta. Orta kalırsın. İkisi de olur. Bunu bil. İkisi de bana olur.'],
      [N, 'Kaan’ın bileğinde senin bağladığın bağcığın yarısı duruyor; öbür yarısı bugün Ece’nin elinden senin avucuna geçti. İki yarım, bir düğüm.', 'boncuk'],
      ['kaan', 'Bir şey daha. Defterimin ilk sayfası. Kelimesi kelimesine ne demek? Bir haftadır cevabını arıyorum. Dün gece mutfakta buldum. Söyleyeyim mi?'],
      [N, 'Kaan yeşil kapının önünde duruyor. Bahçede Nermin Hanım hasır sandalyesinde, Defne yanında oturmuş, mavi yünle elli yıllık kazağın öbür kolunu örüyorlar; ikisi birlikte.'],
      ['kaan', 'Kelimesi kelimesine demek, bir kelimenin içindeki her şeyi kabul etmek demek. Hiç dersen hiç. Yalnızca dersen yalnızca. Seni seviyorum dersen… Bir fincan gibi. Ne koyarsan onu verir. Fazlasını değil. Eksiğini değil.'],
      [N, 'Kaan sana bakıp bekliyor. Bir haftanın son akşamüstü; Ocak’a üç saat var.']],
      ipucu: 'Bu gece neler olacağını kimse bilmiyor. Kaan’ın elini tutup yokuşu birlikte çıkarsan yanında biri olur; ona bir not bırakırsan söyleyemediklerini korursun; beklemesini söylersen Ocak’tan sonraya bir kapı bırakırsın.',
      choices: [
        { t: 'Elini tut: “Bu gece yanımda dur. Yokuşun ortasında. Ne olursa olsun.”', to: 'j7', set: 'kaanla_yokus', guven: { kaan: +1 }, toast: 'Kaan elini sıktı.' },
        { t: 'Defterinden bir sayfa yırt, bir şey yaz, katla, ceketinin cebine koy: “Ocak’tan sonra oku.”', to: 'j7', set: 'kaana_not2', guven: { kaan: +1, anne: +1 } },
        { t: '“Bekle beni. Bu gece bitsin. Sonra konuşuruz.”', to: 'j7', set: 'kaan_bekle2', guven: { anne: +1, ece: +1 } }] },

    j7: { set: 'oda', bolum: 'Akşam · Ev', on: ['anne'], lines: [
      [N, 'Kaan elini sıkıyor. “Yokuşun ortasında. Fırının önü. Yarı yol. Orada dururum. Saniye’yle babaannemin arası.” Gülüyor: “Bütün hayatım iki kadının arasında bir yokuşta geçecek galiba.”', 'kaanla_yokus'],
      [N, 'Kaan kâğıdı açmadan cebine koyuyor ve elini cebinin üstüne, göğsüne, kartı koyduğu gibi kalbinin olduğu yere bastırıyor. “Ocak’tan sonra. Söz. Açmayacağım. Belki biraz. Söz.”', 'kaana_not2'],
      [N, 'Kaan başını sallıyor. “Beklerim. Bu hafta herkes bir şey bekledi. Ben de bekleyebilirim. Bekleyebilirim demiştin bana, iskelede. Şimdi ben diyorum.”', 'kaan_bekle2'],
      [N, 'Akşam evde annen mutfakta radyoyu açmış; haberler ve hava durumu, bu gece açık, yarın güneşli. Annen bir haftadır hiçbir şey sormadı, bu akşam da sormuyor; ama tabağına iki köfte fazla koyuyor, annelerin sorgusuz destek paketi.'],
      [N, 'Anneannen odasında, kapı aralık, yatağının kenarında oturuyor. Kucağında gümüş düğmeli yelek var; en üstteki boşluk çarpıkça dikilmiş.'],
      [N, 'Anneannen seni görünce başını kaldırıp adını söylüyor: {ad}. Sabahtan beri yirmi kez söyledi ve her seferinde biraz daha kolay, kuzumun yerine biraz daha oturuyor.', 'adimla_seslen'],
      [N, 'Anneannen seni görünce başını kaldırıp bir şey söyleyecek: “Gel…” ve boşluk. Sonra ilk kez boşluğun yerine adını koyuyor: {ad}. O şaşırıyor, sen de şaşırıyorsun ve ikiniz birden gülüyorsunuz.', '!adimla_seslen'],
      ['anne', 'Bu gece Ocak. Ben de geleceğim. Elli yıl önce de giderdim. Annemle. O yelekle. Sonra bir gece gitmedim. Bir daha gitmedim. Bu gece gideceğim. Bakırın eski sahibi olarak.'],
      ['anne', 'Bir de şunu söyleyeyim. O programın üstündeki çizgi. Nermin’in adının üstündeki. Kurşun kalemle. Ben çizdim. Gösteriden bir hafta sonra. Kendime. Bir kere de o olmasın diye. Ne aptallık.'],
      [N, 'Lâl Hanım mahzende kendi kendini cezalandırmak onun bileceği iş demişti. Anneannen o çizgiyi elli yıl boyunca, her sabah dolaba bakarak taşımış.'],
      [N, 'Anneannen yeleği kucağında katlayıp açıyor, yeniden katlıyor. “Leman’ı gördün” diyor; soru değil. “Yüzü nasıl? Hâlâ o iri gözler mi? Hâlâ kameranın arkasında mı duruyor?” Başını sallıyorsun; anneannen gözlüğünü siliyor. “Ona da kızmadım hiç. Ona bakmadım. Bu daha kötüydü.”'],
      [N, 'Kese masanın üstünde; anneannen dün gece onu Nermin’in mutfağından getirmiş. Cezve yuvasında, senin fincanın da yuvasında, telvesi kurumuş, anneannenin dileği. Öbür yuva boş; Defne’nin fincanı Defne’de.'],
      [N, 'Kuzum şişesi cebinde ve anneannen fark etmiyor, ya da ediyor ve sormuyor; bu hafta bu evde herkes bir şey sormamayı öğrendi.', 'kuzum_sisesi'],
      [N, 'Defterin içinde bir program ve bir sayfayla masanın üstünde duruyor. Anneannen bakmıyor, ama gözü bir an defterin kapağında kalıyor.', 'yirtik_kayit'],
      [N, 'Yelek anneannenin kucağında; Ocak’a giderken, bakırın kızı olduğunu herkes görsün diye giyilir. Bu gece onu kim giyecek?']],
      ipucu: 'Yelek bakırın işaretidir. Sen giyersen sahibi sen olursun; anneannene verirsen elli yıl sonra onun Ocak’ı olur; Mert’in terliğini cebine koyarsan bu gecenin asıl kimin için olduğunu hatırlarsın.',
      choices: [
        { t: 'Yeleği giy. Son düğmeyi açık bırak.', to: 'j8', set: 'yelek_giy', guven: { anne: +1 } },
        { t: 'Yeleği anneannenin omzuna koy: “Bu gece senin.”', to: 'j8', set: 'yelek_anneye', guven: { anne: +1, defne: +1 } },
        { t: 'Mert’in terliğini çantandan alıp cebine koy. Yeleği yerinde bırak.', to: 'j8', set: 'terlik_cepte', guven: { ece: +1 } }] },

    j8: { set: 'sokak', bolum: 'Gece · Ocak gelir', mood: 'sihir', on: ['anne', 'nermin', 'lal'], son: true, lines: [
      [N, 'Yeleği giyiyorsun; omuzlarından biraz düşüyor, son düğme açık. Anneannen bakıyor ama bir şey demiyor ve düğmeyi iliklemeye de kalkmıyor; kaçmak gerekirse.', 'yelek_giy'],
      [N, 'Yeleği anneannenin omzuna koyuyorsun. Anneannen bir an durup kollarını geçiriyor ve düğmeleri birer birer ilikliyor; sonuncusuna gelince onu da ilikliyor. Bu gece kaçmayacak.', 'yelek_anneye'],
      [N, 'Mert’in mavi, çocuk numarası terliğini cebine koyuyorsun ve ucu cebinden taşıyor. Anneannen görüp gülümsüyor, bir şey sormuyor.', 'terlik_cepte'],
      [N, 'Saat sekiz buçukta yokuşun başında, evin önündeki basamaktasınız: anneannen, sen ve kese. Yokuş karanlık, ama bu gece bütün lambalar yanıyor, yanıp sönen bile.'],
      [N, 'Ve yokuşun dibinde bir fener ışığı beliriyor, sonra bir tane daha, sonra bir tane daha; yedi fener. Bir cenaze ya da bir düğün alayı gibi yavaşça yokuşu yukarı çıkıyorlar.'],
      [N, 'Bakkal kepengini yarıya kadar indirmişken duruyor, simitçi balkonuna çıkıyor, karşı apartmanın camları birer birer aydınlanıyor. Mahalle bir haftadır bir şey seziyordu; bu gece görmeye karar vermiş.'],
      [N, 'Fenerleri taşıyanlar yaklaşıyor ve en önde Lâl Hanım geliyor; gece mavisi elbise geri dönmüş, topuzunda orkide, boynunda gümüş cezve. Arkasında iki garson beyaz örtülü bir masa taşıyor.'],
      [N, 'Fenerlerin ışığı yokuşun ıslak taşlarında kırılıyor ve her adımda bir ışık ayağın altında ikiye bölünüyor. Gösteri gecesi de böyleydi, bir hafta önce; tersine yürünen bir yokuş.'],
      [N, 'Arkasında önlüğüyle, elinde kırmızı kurdeleli pirinç cezveyle Arda ve yanında elinde bir termosla annesi geliyor; arkalarında bir garson başka bir masa taşıyor.'],
      [N, 'Onların arkasında geniş kenarlı şapkası, gri mantosu ve elinde döküm cezvesiyle Nurhan Hoca geliyor; cebinde not defteri var. Bir masa daha.'],
      [N, 'Sonra yüzlerini fenerlerin ışığında seçemediğin iki kişi daha geliyor. Biri elinde elli yıldır gelmeyen camdan bir cezve, öbürü bir mendilin içinde kırık, topraktan bir cezvenin parçalarını taşıyor.'],
      [N, 'Alay yokuşun ortasında, fırının önünde bir an duruyor. Kaan orada, yarı yolda bekliyor; alay onun önünden geçiyor ve Kaan alayın arkasına katılıyor.', 'kaanla_yokus'],
      [N, 'Alay yokuşun sonunda, yeşil kapının önünde duruyor. Garsonlar yedi masayı kaldırıma yarım daire biçiminde diziyor; yarım dairenin ortası yeşil kapıya, çizgiye bakıyor.'],
      [N, 'Anneannenin koluna girip yokuşu iniyorsunuz; bir lamba, iki. Bakkalın kepengi yarıya kadar açık, bakkal camın arkasından bakıyor, simitçi balkonda, karşı apartmanın bütün pencereleri dolu; mahalle bekliyor.'],
      [N, 'Anneannen yürürken bir ara fırının önünde, Kaan’ın beklediği yarı yolda duruyor. Kaan elini uzatıyor; anneannen ona bakıp elini tutuyor. Bir kolunda sen, öbüründe Kaan, yokuşun öbür yarısını üçünüz birlikte iniyorsunuz.', 'kaanla_yokus'],
      [N, 'Anneannen yürürken bir ara fırının önünde, yarı yolda durup nefesleniyor ve yokuşun sonuna, yeşil kapının önündeki fenerlere, masalara, yarım daireye bakıyor. “Elli yıl önce de böyle bir geceydi. Ocak gelirdi, biz giderdik. Bu gece Ocak geldi.”', '!kaanla_yokus'],
      [N, 'Yarım daireye varıyorsunuz. Bakır masası boş, senin yerin; anneannen arkanda duruyor. Gümüşte Lâl Hanım, pirinçte Arda, dökümde Nurhan Hoca oturuyor; camın ve toprağın başında yüzleri gölgede iki kişi var.'],
      [N, 'Ve hep boş olan yedinci masa, yeşil kapının tam önünde, çizginin bir adım dışında duruyor. Masada tek bir şey var: kenarı yaldızlı, mineli bir fincan, Defne’nin fincanı.'],
      [N, 'Yeşil kapı açılıyor ve bahçenin içinden elinde bir hasır sandalyeyle Defne çıkıyor. Sandalyeyi çizginin hemen içine, masanın karşısına, çizginin öbür yanına koyuyor.'],
      [N, 'Ve Nermin Hanım evin kapısından bastonsuz, mavi örgüsünü omzuna almış çıkıyor. Bahçeyi yürüyüp limon ağacının altından geçiyor ve çizginin içindeki hasır sandalyeye, yedinci masanın başına oturuyor.'],
      ['nermin', 'Fincan ailesi adına. Annemden sonra bu masaya kimse oturmadı. Elli yıl. Fincan konuşmaz, dinler. Bu gece bir kere konuşacak. Ocak açılsın.'],
      [N, 'Lâl Hanım fincanını tabağına vuruyor, tık; yedi masanın hepsinde fincanlar tabaklara vuruyor, tık. Yokuşun bütün pencerelerinden de bir ses geliyor; biri bir kaşıkla bir bardağa vuruyor, tık. Mahalle de katılıyor.'],
      [N, 'Yarım dairenin arkasında, kaldırımda Ece duruyor; babası yanında, eli omzunda. Ece’nin elindeki telefonda bir görüntülü konuşma açık ve ekranda kalesinin içinden bakan Mert’in yüzü var. Ece sana başını sallıyor; hazır.'],
      [N, 'Arda pirinç masasından Ece’ye, Ece de ona bakıyor; fenerlerin ışığında ikisinin yüzü aynı renk. Arda bir şey söylüyor ve dudaklarından okuyorsun: yanındayım. Ece’nin cevabını göremiyorsun; yüzünü çevirmiş.'],
      [N, 'Yedinci gece, Ocak yokuşta. Ve bütün hafta boyunca kaybolan her kelime bu gece bir masanın etrafında sahibini bekliyor.'],
      [N, 'Ve yokuş, yedi fenerin ışığında, devam edecek.']],
      gelecek: 'Sezon finali: Telve Kurumadan. Yedi masa, iki fincan, bir cezve ve bir yokuş. Her kelime sahibine döner mi?' }
  }
};
