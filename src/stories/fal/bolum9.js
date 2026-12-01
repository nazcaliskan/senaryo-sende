import { N } from '../_ortak.js';

// Fincandaki Büyü · 1. sezon · Bölüm 9: "Kuzum"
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
    j1: { set: 'oda', bolum: 'Bölüm 9 · Kuzum', mood: 'safak', on: ['anne', 'nermin'], lines: [
      [N, 'Bir kelimenin yokluğu, bir odanın içinde bir sandalyenin yokluğu gibi. Bütün gece kimse oturmaz, ama herkes oraya bakar.'],
      [N, 'Cumartesi şafağı. Nermin Hanım’ın mutfağı. Pencereden limon ağacının dalları, dalların arasından yokuşun ilk ışığı. Masada iki fincan çay, buharı çoktan bitmiş. Bir fincan bakır kahvenin kurumuş telvesi.'],
      [N, 'Bütün gece burada kaldınız. Kaan masanın ucunda uyuyakaldı, başı kollarının üstünde. Defne kanepede, babaannesinin hırkasını üstüne almış. Sen mutfağın kapısında, yere oturmuş, sırtın duvarda.'],
      [N, 'İki kadın bütün gece konuştu. Ya da konuşmadı; konuşmanın yerine çay içtiler, birbirlerinin ellerine baktılar, bir kere gülüp sustular. Elli yıllık bir sessizlik bir gecede dolmaz. Ama başlar.'],
      [N, 'Anneannen sana bakıyor. Sabahtan beri üç kere ağzını açtı, üç kere kapattı. Kelime gelmiyor. Kuzum. Elinin altındaki kapı kolu. Yok.'],
      ['anne', 'Gel… Gel buraya. Otur. Yanıma.'],
      [N, 'Kelimenin olması gereken yerde bir nefes. Anneannen bunu sesli bir nefesle kapatmaya çalışıyor, bir öksürükle, bir boğaz temizlemeyle. Her seferinde boşluk biraz daha büyüyor.'],
      [N, 'Hastanede ona şarkı söylemiştin. Nakaratı. O ikinci sesi tutmuştu. Bu sabah anneannen o şarkıyı mırıldanıyor, kendi kendine, kelimeleri olmadan. Kelimesiz bir şarkı her zaman tamamdır.', 'sarki_soyle'],
      [N, 'Hastanede ona boş bir kâğıt uzatmıştın. Anneannen o kâğıdı Nermin’in avucuna koymuştu. Bu sabah Nermin Hanım’ın önlüğünün cebinde bir kâğıdın ucu görünüyor. Katlı. Bir nokta, o kadar. Saklamış.', 'kagit_uzat'],
      [N, 'Hastanede odadan çıkıp iki kadını yalnız bırakmıştın. Anneannen bu sabah sana bir kere bakıp başını sallıyor. Teşekkür. O zaman söyleyemediği bir şey.', 'odadan_cik'],
      [N, 'Kaan masanın ucunda kıpırdıyor, uykusunda bir şey mırıldanıyor. Bir ad değil. Bir kahve: sade. Defne kanepeden bir yastık atıyor ona; yastık masaya düşüyor, Kaan uyanmıyor. Nermin Hanım torunlarına bakıyor ve elli yıl önceki bir okul koridorunu hatırlar gibi gülümsüyor.'],
      [N, 'Nermin Hanım ocağın başına kalkıyor. Bastonsuz. Bakır cezveye değil, kendi cezvesine uzanıyor; alüminyum, sapı yarı erimiş. Seninkinin aynısı. Bütün mahallede herkesin mutfağında bu cezveden bir tane var.'],
      ['nermin', 'Saniye. Bir şey söyleyeceğim. Elli yıl önce söylemem gerekirdi. Gösteri gecesi. Sen kulise girmeden önce. Senin cezvenden bir fincan kahve içmiştik, hatırlıyor musun? Paylaşmıştık. Benim fincanıma.'],
      ['nermin', 'Sen lavaboya gittin. Ben fincanın üstüne eğildim. Gidiyordum ya. Bir hafta sonra Ankara. Korktum. Unutur diye korktum. Fincana dedim ki: Saniye beni hiç unutmasın.'],
      [N, 'Anneannenin elindeki çay bardağı tabağa iniyor. Yavaşça. Ses çıkarmadan. Dokuz zeytin çekirdeği. Her sabah, elli yıl. Her akşam radyo, aynı nakarat. Hiç unutmasın. Kelimesi kelimesine.'],
      ['nermin', 'Ben bir kelime kaybettim o gece. Hep bunu düşündüm, hangisi diye. Sonra anladım. O hafta herkese aynı şeyi söylüyordum. Öğretmenlere, komşulara, sana. Elveda. Elli yıldır kimseye elveda diyemedim. O yüzden gidemedim belki. Vedasız gidilmez.'],
      [N, 'Nermin Hanım gülüyor. Elli yıllık bir şaka gibi. Anneannen gülmüyor. Gözlüğünü çıkarıyor, siliyor, takıyor. Sonra bir şey yapıyor ki ilk defa görüyorsun: Nermin’in elini alıp kendi yanağına koyuyor.'],
      [N, 'Anneannen sana dönüyor. Bir şey söyleyecek. Kuzum’un olduğu yerde boşluk var ve anneannen o boşluğun etrafından dolaşmaya çalışıyor. Sana nasıl seslenecek? Elli yılda ilk defa bir kelime arıyor. Senin için.']],
      ipucu: 'Anneannen sana bir ad arıyor. Ona kendi adınla seslenmesini söylersen kaybı bir kapıya çevirirsin; geri alacağına söz verirsen bir hedef koyarsın; kızarsan yalnız yaptığı şeyin ağırlığını ona geri verirsin.',
      choices: [
        { t: 'Yanına otur: “Adımla seslen bana anneanne. Hiç seslenmedin. Dene.”', to: 'j1b', set: 'adimla_seslen', guven: { anne: +1 }, toast: 'Anneannen adını ilk defa söyledi.' },
        { t: 'Elini tut: “Kuzum’u geri alacağım. Bu gece. Söz.”', to: 'j1b', set: 'kuzum_geri', guven: { anne: +1, kaan: +1 } },
        { t: '“Neden bana sormadan yaptın? Ben ödeyebilirdim. Sen yeter ödedin demiştin. Sen de yeter ödedin!”', to: 'j1b', set: 'anneye_sitem', guven: { anne: -1, ece: +1 } }] },

    j1b: { set: 'oda', mood: 'safak', on: ['anne', 'nermin'], lines: [
      [N, 'Anneannen bir süre sana bakıyor. Sonra ağzını açıyor. Adını söylüyor. {ad}. Bir kere. Yavaş. Sanki ilk defa tadına bakıyormuş gibi. Sonra bir daha. {ad}.', 'adimla_seslen'],
      ['anne', 'Güzel bir ad. Ben koydum biliyor musun? Annen istemedi, ben ısrar ettim. Sonra hiç kullanmadım. Hep kuzum dedim. Ad, ağzıma büyük gelirdi. Şimdi tam oluyor.', 'adimla_seslen'],
      [N, 'Elini tutuyorsun. Anneannen eline bakıyor. Bir söz. Bir hafta önce onun eli senin elindeydi, bir keseyle. Şimdi senin elin onunkinde, bir sözle.', 'kuzum_geri'],
      ['anne', 'Söz verme. Söz büyük kelime. Nermin’e de biri söz vermişti, gösteride yanında olacağım diye. Sonra bir fincana bir şey söyledi. Ben. Ama… tut. Elimi tut. Söz verme, tut.', 'kuzum_geri'],
      [N, 'Sesin mutfakta yankılanıyor. Kaan uyanıyor, başını kaldırıyor. Defne kanepeden doğruluyor. Anneannen kıpırdamıyor. Yüzü sakin. Hak ettiğini bilen biri gibi.', 'anneye_sitem'],
      ['anne', 'Haklısın. Sormadım. Elli yıl önce de sormadım. Ama bak, bir fark var. Elli yıl önce bir kadını bahçeye kapattım. Dün gece bir kadını uyandırdım. Aynı cezve. Aynı ben. Farklı kelime.', 'anneye_sitem'],
      [N, 'Nermin Hanım cezveyi ocaktan alıyor. Sıradan kahve. Büyüsüz. Üç fincana döküyor, sana, anneannene, kendine. Kaan’a ve Defne’ye de iki fincan daha. Mutfağın masası beş fincanla doluyor. Bir sofra.'],
      ['nermin', 'Bu gece Ocak. Biliyorum. Ocak beni hiç çağırmadı. Elli yıldır. Ama ben Ocak’ı bilirim. Annem fincanla Ocak’a giderdi. Cezvesiz. Masanın en ucunda otururdu. Kimse ona bakmazdı. Fincan konuşmaz, dinler.'],
      [N, 'Yedinci masa. Gazinoda boş duran. Masanın kendisi var, o kadar. Yedinciyi kimse bilmez, demişti Lâl Hanım. Biri hiç konuşmaz, demişti anneannen. Fincan dinler.'],
      ['nermin', 'Annem öldükten sonra yedinci masaya kimse oturmadı. Ben bahçeden çıkamazdım. Defne bilmezdi. Elli yıldır fincanın ailesinin yeri boş. Bu gece… belki.'],
      [N, 'Defne kanepeden kalkıp mutfağın kapısına geliyor. Babaannesinin hırkası omuzlarında. “Babaanne” diyor. “Bu kişi… ben… fincanın ailesi miyim?” Nermin Hanım torununa bakıyor. Uzun uzun. Bu hafta ikinci kez.'],
      ['nermin', 'Sensin. Hep sendin. Ben pencereye bakarken sen bana bakıyordun. Fincan dinler, Defne. Sen hep dinledin. Ben duymadım. Kusura bakma. Saniye’den öğrendim bu lafı. Özür diyemeyenlerin lafı.']],
      next: 'j2' },

    j2: { set: 'kafe', bolum: 'Öğle · Köpük', on: ['arda', 'ece'], lines: [
      [N, 'Köpük. Cumartesi öğlen. Camda yeni bir kâğıt: Bu akşam kapalı. Ocak. Kimse anlamayacak ama Arda yine de yazmış. Duvardaki saat yürüyor; on ikiyi on üç geçiyor. Kırk yıl sonra ilk cumartesisi.'],
      [N, 'Nişanlı amca kelimesini fısıldayıp yeter demişti. Saat yürümüştü. Arda saate her bakışında gülümsüyor. Annesi tezgâhın arkasında, ilk defa görüyorsun; Arda’nın gülüşü ondan, yana kayan.', 'amca_soyle'],
      [N, 'Nişanlı amcayı dinlenmeye bırakmıştınız. Saat hâlâ on biri yedi geçe. Arda bu sabah saati indirmiş, tezgâhın üstüne koymuş. “Bu gece ya yürür ya atarım” diyor. Şaka. Galiba.', 'amca_birak'],
      [N, 'Masada Ece, Arda, Defne, Kaan. Kaan gözleri kızarık, uykusuz. Defne kronometresini kurmuş ama başlatmamış. Ece’nin önünde bir bardak ıhlamur, Arda’nın termosundan.'],
      [N, 'Arda dün kantinde cümlesini bitirmişti. Fincanı ben tuttum. Ece bugün ona bakarken başka bir şey var gözlerinde. Kızgınlık değil. Bir şaşkınlık, yumuşak, çözülmekte olan.', 'arda_cesaret'],
      [N, 'Ece Ocak’ta yeter diyecekti, senin yanında. Plan bu. Ece bugün bunu bir kâğıda yazmış, kâğıdı katlayıp cebine koymuş. Yazarsan gider. Gitmemesi için cebinde tutuyor.', 'ece_ocakta'],
      [N, 'Ece’ye yedinciyi bugün söylemesini istemiştin. Kantinde. Floresan ışığında söylenmez demişti. Bugün kafenin sarı ampullerinin altında sana bakıyor. Burada da değil. Gözleri öyle diyor.', 'ece_once'],
      ['arda', 'Durum. Ocak bu gece dokuzda. Gazinoda. Gümüşün mahzeni gazinonun altında. Annem kırk yıl oraya kahve taşıdı, Ocak’tan önce. Kapının yerini biliyorum. Arka avlu, çöplerin yanı, yeşil bir kapı.'],
      ['defne', 'Bir yeşil kapı daha. Bu kişi… ben… bu şehirde her şeyin yeşil kapısı mı var?'],
      ['kaan', 'Babaannem dedi ki yedinci masa fincanın. Defne’yle babaannem. Bu gece onlar da oturmalı. Ama babaannem bahçeden çıkamaz. Anneannenin dileği onu uyandırdı ama çizgiyi silmedi.'],
      [N, 'Nurhan Hoca’dan bir mesaj geliyor, okulun bütün öğrencilerine değil, yalnızca sana: “Bu gece dokuz. Döküm hazır. Cep defterime yazdım: yanında. Bir de bugün sabah bir ıslık duydum, kapımın önünde. Kim olduğunu bilmiyorum. Pencereyi açtım. N.”'],
      [N, 'Nurhan Hoca’yı yanında durması için çağırmıştın. Cep defterine yazdığı altı çizili kelime. Unutmamış. Ya da unutmuş, okumuş, yeniden hatırlamış.', 'hoca_yaninda'],
      [N, 'Nurhan Hoca’yı ortada durması için çağırmıştın. Mesajında “yanında” yazıyor. Cep defterinin eski notu. Belki ortada olmanın kuralını unutmuş. Belki unutmamış ve seçmiş.', 'hoca_ortada'],
      [N, 'Herkes sana bakıyor. Pazartesi gibi. Ama pazartesi bakışlar bekliyordu. Bugün bakışlar biliyor. Bir haftada ne olduğunu, kimin neyi kaybettiğini, kimin neyi verdiğini.'],
      [N, 'Kafanda Lâl Hanım’ın teklifi. Cezveyi gönüllü ver; Kaan’a adını, Nermin’e çizgisini. Düşüneceğim demiştin. Düşündün. Gece boyunca, bir mutfağın kapısında, yerde.', 'teklif_dusun'],
      [N, 'Kafanda Lâl Hanım’ın teklifi. Hayır demiştin. Cezve satılık değil. Gece boyunca bir mutfağın kapısında bu hayırı tarttın. Hâlâ hayır.', 'teklif_ret'],
      [N, 'Masanın ortasında Arda’nın çizdiği bir kroki. Gazino, arka avlu, yeşil kapı, merdiven, mahzen. Bir ok. Ocak’a üç saat önce. Lâl Hanım o saatte sahnede prova yapar. Hep.']],
      ipucu: 'Üç yol var. Mahzene inersen kelimeleri kendi gözünle görürsün; Ocak’a güvenirsen yasayı kullanırsın; Lâl Hanım’la yüzleşirsen elli yıllık bir hikâyeyi masaya koyarsın. Hangisi olursa olsun, bu akşam herkes aynı yere varacak.',
      choices: [
        { t: 'Krokinin okuna parmağını koy: “Mahzen. Ocak’tan önce. Ne varsa görelim.”', to: 'j2b', set: 'plan_mahzen', guven: { arda: +1, kaan: +1 } },
        { t: '“Ocak’ın tek yasası var. Bu gece yasayla oynayacağız. Gizlice değil.”', to: 'j2b', set: 'plan_ocak', guven: { anne: +1, defne: +1 } },
        { t: '“Lâl Hanım’a gideceğim. Şimdi. Elinde fotoğraflar, defterde bir ad.”', to: 'j2b', set: 'plan_lal', guven: { defne: +1 } }] },

    j2b: { set: 'kafe', on: ['arda', 'ece', 'defne'], lines: [
      [N, 'Arda’nın annesi tezgâhın arkasından çıkıp masaya bir tepsi bırakıyor. Altı fincan, büyüsüz. Bir tabak kurabiye. Kadının elleri Arda’nınkiler gibi, bileğinde aynı kahve lekesi. Sana bakıyor. Gülümsüyor, yana kayan.'],
      [N, 'Kadın bir şey söylemeden gidiyor. Ama tepsinin kenarına küçük bir fiş bırakmış. Köpük’ün fişi, eski bir cumartesiye ait. Saat on yedi on bir. Bir kahve. Pirinç. Fişin arkasında kurşun kalemle: Ece. Ağlıyordu. Ücret alınmadı.'],
      [N, 'Ece fişi görüyor. Alıyor. Bakıyor. Bir hafta önce. Bir ömür önce. Fişi katlayıp cebine koyuyor, yeter yazan kâğıdın yanına.'],
      [N, 'Defne kronometresini masaya koyuyor. Başlatmıyor. Bir süre ona bakıyor. Sonra sana. Bu hafta Defne’nin gözleri değişti. İlk gün bir satranç oyuncusunun gözleriydi. Bugün bir oyunu bırakmaya karar vermiş birinin.'],
      ['defne', 'Bir şey isteyeceğim. Bu gece Ocak’ta… bu kişi… ben… konuşmak istiyorum. Dört yüz kişinin önünde dilek tutan kişi olarak. Ocak bunu yargılayacak. Bu kişinin kendi ağzından duysun istiyorum.'],
      ['defne', 'Ama senin cezven. Senin borcun. Senin yedi günün. Sen hayır dersen… artık diyebiliyorsun… konuşmam. Bu kişi bunu da öğrendi bu hafta. Sormayı.'],
      [N, 'Defne’yi Ocak’ın ilk gecesi korumuştun. Defne bu sabah fincanını masaya, senin önüne koyuyor. Kendi fincanını. Bir rehin gibi. Bir teşekkür gibi.', 'defneyi_korudu'],
      [N, 'Defne’yi Ocak’ın ilk gecesi göstermiştin. Defne bu sabah bunu anmıyor. Ama sesi bir an titriyor: Ocak bunu yargılayacak. Bir kere yargılandı zaten, senin ağzından.', 'defneyi_gosterdi'],
      [N, 'Kaan kuzenine bakıyor. Bir şey diyecek, demiyor. Bu ailede herkes artık bir şeyi söylemeden önce birine soruyor. Yeni bir alışkanlık. Henüz eğreti.']],
      ipucu: 'Defne Ocak’ta kendi adına konuşmak istiyor. Ona sözü verirsen kendi hikâyesini taşır; sen konuşursan onu korursun ama sesini alırsın; birlikte konuşursanız yük ikiye bölünür.',
      choices: [
        { t: '“Konuş. Sen dilerken kimse seni dinlemedi. Bu gece dinlesinler.”', to: 'j3', set: 'defne_konussun', guven: { defne: +1 }, toast: 'Defne kronometreyi başlattı.' },
        { t: '“Ben konuşacağım. Cezve benim. Sen yanımda dur.”', to: 'j3', set: 'defne_sus', guven: { anne: +1 } },
        { t: '“Birlikte. Sen bir cümle, ben bir cümle. Program gibi.”', to: 'j3', set: 'defne_birlikte', guven: { defne: +1, kaan: +1 } }] },

    j3: { set: 'sokak', bolum: 'Öğleden sonra · Sahil yolu', on: ['ece'], lines: [
      [N, 'Defne kronometreyi başlatıyor. Sayılar akmaya başlıyor. “Üç dakika” diyor. “Bu kişi… ben… üç dakika konuşacağım. Ocak’ta kimse üç dakikadan fazla dinlemez. Babaannem öyle dedi.”', 'defne_konussun'],
      [N, 'Defne başını sallıyor. Rahatlamış mı, kırılmış mı, belli değil. “Yanında” diyor. “Tamam. Bu kişi yanında durmayı da bilir. Bir gösterinin sunucusu herkesin yanında durur.”', 'defne_sus'],
      [N, 'Defne bir kâğıt çıkarıyor, ikiye bölüyor. Bir sütun senin, bir sütun onun. “Program” diyor. Gülümsüyor; bu hafta ilk defa gerçekten. “Sen bir cümle, ben bir cümle. Kronometre bende.”', 'defne_birlikte'],
      [N, 'Mahzen. Arda krokiyi katlıyor, Kaan’a veriyor. “Saat altıda” diyor. “Arka avlu. Ben kapıyı açarım. Sonra annem beni öldürür. Sonra devam ederiz.”', 'plan_mahzen'],
      [N, 'Ocak. Defne kronometresine bir saat kuruyor. Dokuz. “Yasa” diyor. “Bu kişi… ben… yasayı ezbere bilirim. Kuralları sevenlerin sırası geldi.” Arda gülüyor. Kaan da.', 'plan_ocak'],
      [N, 'Lâl Hanım. Kaan sana bakıyor. “Yalnız gitme” diyor. Gitmeyeceğini söylüyorsun. Sonra yalnız gitmeye karar veriyorsun. Kaan bunu yüzünden okuyor. Bir şey demiyor. Bu sefer sormuyor da.', 'plan_lal'],
      [N, 'Masadan kalkarken Ece kolunu tutuyor. “Benimle yürü” diyor. “Biraz. Deniz tarafına. Sonra nereye gideceksen git.”'],
      [N, 'Sahil yolu. Öğleden sonra güneşi denizin üstünde kırılıyor. Martılar iskelenin direklerinde sıra sıra. Simitçi tezgâhını iskelenin başına kurmuş. Bir haftadır her gün başka bir yerde.'],
      [N, 'Ece yanında yürüyor. Atkısı yok bugün. Saçı açık, rüzgârda yüzüne geliyor. İtmiyor. Elinde bir simit, ikiye bölmeden yiyor. Bütün simidi. Kendine.'],
      ['ece', 'Bak. Bütün simidi yiyorum. İlk defa. Hep ikiye bölerdim. Büyük yarısını sana verirdim. Bir gün sordum kendime, neden büyüğünü? Bilmiyordum. Şimdi biliyorum. Bu yedincinin bir parçası.'],
      [N, 'Ece duruyor. İskelenin başında. Korkuluğa yaslanıyor. Kaan’ın yaslandığı korkuluk. Denize bakıyor.'],
      ['ece', 'Bu gece yeter diyeceğim. Kesin. Annem gelecek ya da biz gideceğiz. Babamın İzmir’de başka bir iş bulma ihtimali varmış. Dün aramışlar. Babam ağladı. Babam hiç ağlamaz.'],
      ['ece', 'Ve yeter dediğim an pirinç bir kelime alacak. Söylemediğim en önemlisini. Arda’nın amcası söyleyip yeter dedi, bir şey kaybetmedi. Ben de öyle yapacağım. Ama…'],
      [N, 'Ece söylenmemiş altı kelimeyi sana saymıştı. Korkuyorum. İzmir’i sevmiyorum. Mert’in kalesi. Dördü, beşi, altısı. Yedincisi şimdi dudaklarında. Rüzgâr saçını yüzüne getiriyor.', 'soylenmeyen'],
      ['ece', 'Ama yedinciyi sana söylemek için bir an lazım. Bir an. Şimdi değil. Bu gece. Yeter demeden hemen önce. Yanımda kim olacak o anda? Bunu sana soruyorum. Çünkü yedincisi o kişinin önünde söylenecek.'],
      [N, 'Arda’nın kantinde söylediklerini hatırlıyorsun. Fincanı ben tuttum. Ece de hatırlıyor; Arda’nın adı geçmeden yüzü bir an kızarıyor, sonra soluyor.', 'arda_cesaret'],
      [N, 'Ece’nin telefonunda Mert’in bir fotoğrafı. Teyzesinin evinde, kolilerden yeni bir kale yapmış. Kapısı yok; terlik sende. Fotoğrafın altında: Parola?', 'mert_parola']],
      ipucu: 'Ece yedinci kelimesini bir kişinin önünde söyleyecek. Yanında sen olursan o kelime sana kalır; Arda olursa bir başka hikâye başlar; Mert’i telefonda tutarsan Ece kelimeyi ailesine taşır.',
      choices: [
        { t: '“Ben. Yanında ben olacağım. Ne söylersen söyle.”', to: 'j3b', set: 'ece_ben_yaninda', guven: { ece: +1 } },
        { t: '“Arda olsun. Fincanı o tuttu. Kelimeyi o duysun.”', to: 'j3b', set: 'ece_arda_yaninda', guven: { ece: +1, arda: +1 } },
        { t: '“Mert. Telefonda. Parolayla. Kelimeyi kalesine götürsün.”', to: 'j3b', set: 'ece_mert', guven: { ece: +1, anne: +1 } }] },

    j3b: { set: 'sokak', on: ['ece'], lines: [
      [N, 'Ece başını sallıyor. “Sen” diyor. “Biliyordum. Ama duymak istedim.” Korkuluktan ayrılıp koluna giriyor. Her zamankinden sıkı. Pazartesi sabahı okul yolundaki gibi. İlk gün gibi.', 'ece_ben_yaninda'],
      [N, 'Ece bir an donup kalıyor. Sonra gülüyor; kısık, şaşkın. “Arda” diyor. “Sen beni Arda’ya mı veriyorsun?” Veriyor musun? Hayır. Ama bir kapıyı aralıyorsun. Ece bunu biliyor. “Peki” diyor. “Peki. Bakalım.”', 'ece_arda_yaninda'],
      [N, 'Ece’nin gözleri doluyor. “Mert” diyor. “Parolayla.” Telefonu çıkarıp fotoğrafa bakıyor. Kapısız kale. “Kapıyı da götürürüz” diyor. “Terliği. Sende ya.” Başını sallıyorsun. Terlik çantanda, bir haftadır.', 'ece_mert'],
      [N, 'Ece iskelenin korkuluğundan ayrılmadan önce bir şey daha söylüyor, denize bakarak. “Biliyor musun, yeter kelimesini hiç sevmedim. Annem kızınca derdi. Yeter. Şimdi bu kelime beni anneme götürecek. Ne garip.”'],
      [N, 'Simitçi tezgâhından sesleniyor: “Hayır diyen müşteri!” Sana el sallıyor. Gülüyorsun. Ece de gülüyor. Bir haftada bu adamın aklında hayır diyen müşteri olarak kalmışsın.'],
      [N, 'Ece ayrılmadan önce bir şey uzatıyor. Kopan bağcığının öbür yarısı. Kulisin karton ayının önünde sana ilk yarısını vermişti. Bir hafta önce. “Sen bir şey bağlarsın belki” demişti.'],
      ['ece', 'Öbür yarısı. Bende kalmıştı. İkisini birleştir. Bu gece. Ne olursa olsun. Bir şey bağla. Ben bağlayamıyorum zaten, bilirsin.'],
      [N, 'Bağcığın ilk yarısını Kaan’ın bileğine bağlamıştın. Yokuşta, gösteri sabahı. Kaan bir haftadır çıkarmadı. Öbür yarısı şimdi avucunda. İki yarım, iki ayrı bilek.', 'boncuk'],
      [N, 'Bağcığın ilk yarısı bir haftadır cebinde. Kulisten beri. Hiç çıkarmadın. Şimdi iki yarım avucunda. Birbirine değiyor.', '!boncuk']],
      next: 'j4' },

    j4: { set: 'mahzen', bolum: 'Akşamüstü · Gümüşün mahzeni', mood: 'gece', on: ['arda', 'kaan'], lines: [
      [N, 'Gazinonun arka avlusu. Çöp konteynerleri, kırık sandalyeler, bir yığın boş şarap kasası. Ve duvarın dibinde, yarısı sarmaşığa gömülmüş, küçük, yeşil boyalı bir kapı. Boyası kat kat kalkmış; altından mavi, onun altından kırmızı çıkıyor.'],
      [N, 'Arda’nın krokisindeki kapı. Mahzene gizlice inmek için planı Arda yapmıştı. Şimdi kilidin önünde eğilmiş, bir tel parçasıyla uğraşıyor. “Annem öğretti” diyor. “Bunu bilmesen iyi olur.”', 'plan_mahzen'],
      [N, 'Ocak’a yasayla gidecektin. Ama Ocak’tan önce bilmen gereken bir şey var. Arda bir ara kulağına fısıldadı: yasa bilmediğin şeyi korumaz. Kapının önündesiniz. Yine de.', 'plan_ocak'],
      [N, 'Lâl Hanım’a yalnız gidecektin. Gazinonun ön kapısı kilitli. Tabela sönük. Arka avluya dolaşırken Arda’yla Kaan’ı kapının önünde buluyorsun. “Yalnız gitme demiştim” diyor Kaan. “Sormadım. Geldim.”', 'plan_lal'],
      [N, 'Kapı açılıyor. İçeriden soğuk bir hava çıkıyor. Nem değil. Metal. Gümüş kokusu diye bir şey varsa, bu. Taş bir merdiven aşağı iniyor. Basamakların kenarı aşınmış, ortası çukur. Elli yıllık ayak izleri.'],
      [N, 'Kaan telefonunun ışığını yakıyor. Arda en önde, sen ortada, Kaan arkada. Merdiven bitince bir koridor. Koridor bitince bir kapı. Kapı açık.'],
      [N, 'İçerisi. Bir mahzen. Tonozlu bir tavan, tuğla duvarlar. Ve duvarların her yerinde, yerden tavana, raflar. Rafların her yerinde, yan yana, serçe parmağı boyunda, cam şişeler.'],
      [N, 'Binlerce. On binlerce. Her birinin dibinde bir tutam kuru telve. Her birinin boynunda gümüş mürekkepli bir etiket. Kaan’ın telefonunun ışığı rafların üstünde dolaşıyor; şişeler ışığı alıp yansıtıyor. Bütün mahzen bir anda yıldızlarla dolu bir gökyüzü.'],
      [N, 'Etiketleri okuyorsun, yürüdükçe. Anne. Lütfen. Gitme. Kal. Ben. Sen. Teşekkürler. Bir ad. Bir ad daha. Bir şehrin elli yıllık söylenmemiş, kaybolmuş, bir fincana verilmiş kelimeleri.'],
      ['arda', 'Annem her Ocak’tan önce buraya kahve getirirdi. Hiç içeri girmezdi. Kapıda bırakırdı. İçeri bakmaktan korkardı. Şimdi anlıyorum neden.'],
      [N, 'Kaan bir rafın önünde duruyor. Işığını bir şişeye tutuyor. En yeni şişelerden biri, en önde. Etikette senin adın. Yanında bir K. Kaan şişeye bakıyor. Dokunmuyor. Elini cebine sokuyor.'],
      [N, 'Yanında bir şişe daha. Telve taptaze. Kuzum. Yanında bir S. Dün gece. Anneannenin. Bir haftada iki kelime; elli yıllık özürün iki raf aşağısında.'],
      [N, 'Daha aşağıda, en eski raflardan birinde, tozlu bir şişe. Elveda. Yanında bir N. Tarih: gösteri gecesi, elli yıl önce. Nermin Hanım’ın kelimesi. Elli yıldır kimseye söyleyemediği.'],
      [N, 'Bir rafın tamamı tek bir tarihe ait. Bir deprem yılı. Yüzlerce şişe, hepsinde aynı kelime: Anne. Bir başka raf, bir savaş yılı: Dön. Bir başka raf, ince, kısa: bir okul gösterisinin gecesi. Ben, Herkes, Yalnızca.'],
      [N, 'Arda bir rafın önünde duruyor. Etikette Hatçe. Yanında bir P. Kendi babaannesinin kelimesi değil; babaannesinin adı. Biri babaannesinin adını kaybetmiş. Arda şişeye dokunmuyor. “Dedem” diyor. “Hep ona ‘hanım’ derdi. Hiç adıyla seslenmezdi. Şimdi anlıyorum.”'],
      [N, 'Ve mahzenin en dibinde bir masa. Masanın üstünde bir defter değil, tek bir sayfa. Cam bir fanusun altında. Sararmış, kenarı yırtık. Ocak defterinin eksik yarısı.'],
      [N, 'Fanusun camından okuyorsun. Annesinin el yazısı değil; Nurhan Hoca’nın annesinin. Aynı eğri, aynı mürekkep. Gümüş · Leman · 1974. Tırnak içinde: Saniye ile Nermin hiç barışmasın. Altında: Bedel: Leman.'],
      [N, 'Leman. Kendi adı. Gümüş, bekçisinden kendi adını almış. Ve hiçbir şişeye koymamış. Bu mahzende her kelime var, bir o yok. Raflarda bir yuva boş, etiketi duruyor: L. Şişesi hiç olmamış.']],
      ipucu: 'Mahzende üç şey senin elinin altında. Kuzum şişesi anneanneni, yırtık sayfa elli yıllık gerçeği getirir. Hiçbir şeye dokunmazsan bu mahzenden yalnızca bildiklerinle çıkarsın; bu da bir şeydir.',
      choices: [
        { t: 'Kuzum şişesini raftan al, avucunda kapat', to: 'j4b', set: 'kuzum_sisesi', guven: { anne: +1, arda: -1 } },
        { t: 'Fanusu kaldır, yırtık sayfayı al', to: 'j4b', set: 'yirtik_kayit', delil: 'leman_kaydi', guven: { anne: +1 } },
        { t: 'Hiçbir şeye dokunma. Bak. Ezberle. Çık.', to: 'j4b', set: 'eli_bos', guven: { arda: +1, defne: +1 } }] },

    j4b: { set: 'mahzen', mood: 'gece', on: ['lal', 'kaan', 'arda'], lines: [
      [N, 'Kuzum şişesini alıyorsun. Cam soğuk. Avucunda kapatıyorsun. Bir şey olmuyor. Kelime dönmüyor. Şişe yalnızca bir şişe. Kelimeye kelime. Hırsızlık değil, takas. Gümüş böyle çalışır.', 'kuzum_sisesi'],
      [N, 'Fanusu kaldırıyorsun. Sayfa elinde ufalanacak gibi. Katlıyorsun. Defterinin arasına koyuyorsun. Elli yıllık bir yırtık. Elli yıl sonra eksik yarısına yaklaşıyor.', 'yirtik_kayit'],
      [N, 'Hiçbir şeye dokunmuyorsun. Etiketleri ezberliyorsun. Özür, S. Kuzum, S. Senin adın, K. Ben, D. Elveda, N. Ve boş yuva: L. Ezberlediğin şey, kimsenin senden alamayacağı bir şey.', 'eli_bos'],
      [N, 'Merdivenden bir ses. Topuk sesi değil. Yumuşak, yavaş, terlikli bir ayak. Biri iniyor. Kaan telefonun ışığını merdivene çeviriyor.'],
      [N, 'Lâl Hanım. Gri kazak. Orkidesiz topuz. Boynunda zincir. Elinde bir mum, eski usul, bir şamdanın içinde. Merdivenin son basamağında duruyor. Size bakıyor. Gülümsemiyor. Kızgın da değil.'],
      ['lal', 'Arda. Annen kırk yıl bu kapıya kahve bıraktı ve bir kere içeri girmedi. Sen girdin. Hatçe Hanım’ın torunu. Babaannen de girerdi. Hep bir şey sorardı. Hep bir şey çalmadan çıkardı.'],
      [N, 'Lâl Hanım mumu masaya, fanusun yanına koyuyor. Fanusun altı boş. Ya da değil. Ya da senin elinde bir şişe. Lâl Hanım bakıyor. Bir şey söylemiyor.'],
      [N, 'Lâl Hanım’a dün gece adını söylemiştin. Leman. Bugün mahzende, fanusun yanında, onun kendi kaydının önünde, bu adı bir kere daha düşünüyorsun. Lâl Hanım da biliyor; gözleri dudaklarında.', 'lal_leman'],
      [N, 'Dün gece ona hayır demiştin. Bu masada hiçbir şey konuşmayacağım. Şimdi başka bir masadasınız. Mahzende. Lâl Hanım bunu hatırlatmıyor. Ama bir sandalye çekip sana uzatıyor.', 'lal_hayir'],
      ['lal', 'Gördün demek. Hepsini. Elli yıllık dükkânımı. Ve en dipteki sayfayı. Okudun. Biliyorum, okudun. Herkes okur. Ama kimse anlamaz.'],
      ['lal', 'Gösteri gecesi kulisteydim. Saniye bir fincan kahve pişirdi, Nermin’le paylaştılar. Sonra Saniye lavaboya gitti. Nermin fincana bir şey fısıldadı. Ben gördüm. Sonra Saniye döndü, Nermin çıktı. Saniye kendi fincanına eğildi. Ben gördüm.'],
      ['lal', 'İki kız, bir cezve, iki fincan. Biri ötekini unutmasın dedi, öteki ötekini bırakmasın dedi. Ve ben, ikisinin arasında, elimde bir fotoğraf makinesiyle, aynanın önünde. Bir kere de ben olayım. Hiç olmadım.'],
      [N, 'Lâl Hanım boynundaki zinciri çıkarıyor. Gümüş cezveyi avucuna alıyor. Negatifteki gibi. Elli yıl önceki kulisteki kız gibi.'],
      ['lal', 'Annem o yaz ölmüştü. Gümüş bana kalmıştı. On altı yaşındaydım. Bu cezveye kahve koydum, kulisin çay ocağında. Ağlıyordum. İkisi barışmasın dedim. Hiç. Yalnız kalsınlar benim gibi.'],
      ['lal', 'Telve kurudu. Ve gümüş benden adımı aldı. O gün en çok söylediğim kelimeyi. Leman. Fotoğrafların arkasına yazıyordum. L. S. Leman Sarraf. Her fotoğrafa. Hepsi gitti. Adım hiçbir şişeye girmedi.']],
      next: 'j5' },

    j5: { set: 'mahzen', mood: 'gece', on: ['lal'], lines: [
      [N, 'Lâl Hanım bir sandalyeye oturuyor. Mahzenin ortasında, binlerce şişenin arasında, bir mumun ışığında. Yaşlı bir kadın. Elinde küçük bir cezve. Bir kız.'],
      ['lal', 'Ertesi sabah gidip sapın üstündeki kalbi çizdim. Saniye’nin cezvesinin. Kulisteydi, bırakmıştı. Kalbin ortasından. Gümüşün ucuyla. Bir çizik. Barışmasınlar diye bir işaret. Çocukluk.'],
      ['lal', 'Sonra Ocak defterinden sayfamı yırttım. Kimse okumasın diye. Kimse bilmesin, kimse sormasın. Saniye’nin bedel satırına da ben yazdım: Gümüşe çöktü. Herkes onun kelimesinin gümüşte olduğunu bilsin. Benimkinin değil.'],
      [N, 'Kartın arkasındaki çizik kalp. Etiketlerin gümüş mürekkebi. Yırtığın kenarındaki saç teli. Bedel satırının eğik, sivri yazısı. Hepsi bir kızın elinden. Elli yıl önce bir gece ve bir sabah.'],
      [N, 'Anneannenin programındaki çizik geliyor aklına. Nermin’in adının üstündeki kurşun kalem çizgisi. Gümüş değil. Kurşun. Lâl Hanım’a soruyorsun. Lâl Hanım başını sallıyor. “O ben değilim” diyor. “O çizgiyi Saniye kendisi çekmiştir. Kendi kendini cezalandırmak, onun bileceği iş.”'],
      ['lal', 'Elli yıldır her kayıp kelime bana geldi. Her şişeyi ben etiketledim. Herkesin adını yazdım. Bir tek kendiminkini yazamadım. Deneyince mürekkep kâğıttan akıp gidiyor. Yazılan gider. Söyleyemiyorum. Söylenen olur ama ben söyleyemem.'],
      ['lal', 'Kimse de bilmiyor. Saniye biliyor, söylemez; barışmasınlar dediğim kadın, beni de affetmez. Nermin biliyor, söylemez; o da. Okulun kayıtlarından silindim, fotoğrafların arkasından. Bir tek bir kızın kutusunda kaldım. Elli yıl açılmayan bir kutuda.'],
      [N, 'Bodrumdaki kutu. Elli yıldır bantla kapalı. Sen açtın. Programdaki satır: Fotoğraflar: Leman Sarraf.', 'program_al'],
      [N, 'Bodrumdaki negatif. Kulisteki aynanın önünde ağlayan kız. Sen buldun. Kendi kendini çekmiş bir kızın tek fotoğrafı.', 'negatif_al'],
      ['lal', 'Bakır söyleneni yapar. Bütün hafta bunu istedim. Bakır cezveyi istedim çünkü elinde bakır olan biri, adımı bilen biri, bir fincana adımı söylerse… geri gelir. Leman adını geri alsın. Dört kelime. Kimse söylemedi. Kimse bilmiyordu.'],
      ['lal', 'Kaan’ı yolladım. Defne’ye not yazdım. Nermin’in kapısını açtım. Bir düğme çaldım. Hepsi kötü şeyler. Biliyorum. Hepsi bir kişinin adımı bulması için. Biri kutuyu açsın diye. Sen açtın.'],
      [N, 'Lâl Hanım’ın sesi titremiyor. Ama elindeki gümüş cezve titriyor. Mumun ışığında bir yanıp bir sönüyor. Elli yıl. Bir kızın adı.'],
      [N, 'Bodrumda fotoğrafı göğsüne bastırmıştın. Herkes onu dışarıda bırakmış demiştin. Şimdi karşında. Dışarıda bırakılmış bir kızın elli yıl sonraki hali.', 'lale_acima'],
      [N, 'Bodrumda fotoğrafı kutuya atmıştın. İki kadını elli yıl ayırdı demiştin. Hâlâ öyle. Bir kızın acısı, iki kadının elli yılını almış. Ama şimdi karşındaki kadın da elli yıldır adsız.', 'lale_ofke'],
      ['lal', 'Bu gece Ocak. Yokuşta. Gazinoda değil. Nermin gelemez, Ocak ona gidecek. Yedinci masaya. Ben karar verdim, Ocak kabul etti. Bu gece bakır cezveyle adımı söyleyecek misin? Yoksa beni burada, adsız, şişelerimin arasında mı bırakacaksın?']],
      ipucu: 'Leman sana elli yıllık bir istek getirdi. Söz verirsen bu gece onun adını taşırsın; hesabını önce istersen onun yaptıklarını masaya koyarsın; reddedersen onu kendi mahzeninde bırakırsın.',
      choices: [
        { t: '“Söyleyeceğim. Ama herkesin kelimesi sahibine dönecek. Hepsi.”', to: 'j5b', set: 'lale_soz', guven: { anne: +1, defne: +1 } },
        { t: '“Önce anneanneme ve Nermin Hanım’a kendi ağzınla anlat. Ocak’ta. Herkesin önünde.”', to: 'j5b', set: 'lale_hesap', guven: { anne: +1, kaan: +1 } },
        { t: '“Hayır. Elli yıl iki kadını ayırdın. Adını kendin bul.”', to: 'j5b', set: 'lale_ret', guven: { ece: +1 } }] },

    j5b: { set: 'mahzen', mood: 'gece', on: ['lal'], lines: [
      [N, 'Lâl Hanım bir süre sana bakıyor. Sonra başını eğiyor. Bir kere. Uzun. “Hepsi” diyor. “Hepsini bir gecede. Kelimeye kelime. Bunun bir bedeli var, biliyorsun. Gümüş hiçbir şeyi bedava geri vermez.”', 'lale_soz'],
      [N, 'Lâl Hanım gülüyor. Kuru, kısa. “Saniye’nin önünde” diyor. “Elli yıl sonra. Sahnenin önünde değil, bir yokuşta. Peki. Anlatırım. Bir kere de ben olayım, değil mi?” Gülüşü kayboluyor.', 'lale_hesap'],
      [N, 'Hayır. Lâl Hanım kıpırdamıyor. Mumun ışığı yüzünde. “Hayır” diyor kendi kendine. “Saniye’nin torunu bana hayır diyor. Elli yıl önce Saniye bana bir kere bile hayır demedi. Hep güldü.” Başını kaldırıyor. “Belki hayır daha iyiydi.”', 'lale_ret'],
      [N, 'Kuzum şişesi avucunda. Lâl Hanım bakıyor. “Al” diyor. “Bu gece. Kelimeye kelime. Kimin kelimesini vereceğini Ocak’ta düşünürsün.” Şişeyi bırakmıyorsun. Lâl Hanım da geri istemiyor.', 'kuzum_sisesi'],
      [N, 'Yırtık sayfa defterinde. Lâl Hanım biliyor. “Götür” diyor. “Nurhan’a ver. Defter bütün olsun. Elli yıldır yarım. Ben yarım bir kadınım, defter yarım kalmasın.”', 'yirtik_kayit'],
      [N, 'Lâl Hanım mumun ışığına bakıyor. “Bir şey daha” diyor. “Bütün hafta kimse bana kızmadı. Sen kızdın, Kaan kızdı, ama yüzüme değil. Saniye elli yıldır bana kızmıyor. Kızgınlık bile bir bakıştır. O bana hiç bakmadı.”'],
      [N, 'Şişelerin arasında bir şişe parlıyor. En üst rafta. Etiketi okunmuyor buradan. Lâl Hanım onu gösteriyor. “Hayır” diyor. “Senin. Kaan’ın verdiği karşılığında geri verdim ya. O şişenin yeri boş kaldı. Yeni bir şişe gelmedi oraya. Gelmesin.”'],
      [N, 'Mahzenden çıkarken merdivenin başında Arda duruyor. Lâl Hanım’a dönüyor. “Annem bu gece de kahve getirecek” diyor. “Kapıda bırakmayacak. İçeri getirecek. Ben söyleyeceğim.” Lâl Hanım bir şey demiyor. Başını sallıyor.'],
      [N, 'Arka avlu. Akşamüstü güneşi gazinonun tuğlalarına vuruyor. Kaan’ın eli elinde. Ne zaman tuttu, hatırlamıyorsun. Arda önden yürüyor, Köpük’e, annesine. Kaan durup sana bakıyor.']],
      next: 'j6' },

    j6: { set: 'sokak', bolum: 'Akşamüstü · Yokuş', on: ['kaan'], lines: [
      [N, 'Yokuş. Akşamüstü. Güneş denizin üstünde, yokuşun asfaltı turuncu. Bakkal kepenginin önünde tabure, simitçi tezgâhını topluyor, karşı apartmanda bir kadın çamaşır topluyor. Bir haftanın son akşamüstü.'],
      [N, 'Kaan yanında yürüyor. Bir haftadır her gün bu yokuşu birlikte çıktınız ya da indiniz. Bir kere bile aynı hızda değil. Bugün aynı hızda.'],
      [N, 'İskelenin ucunda onu öpmüştün. Bir an. Kaan bugün yokuşun ortasında durup sana bakıyor. Gözleri dudaklarına iniyor, sonra gülüyor. “Ocak’tan önce olmaz” diyor. “Yoksa hiçbir şey düşünemem.”', 'opucuk'],
      [N, 'Cumartesiden sonra demiştin. Söz. Bugün cumartesi. Kaan bunu biliyor. “Cumartesiden sonra” diyor. “Gece yarısından sonra mı, pazar sabahı mı? Kelimesi kelimesine ne demek? Defterime yazmam lazım.”', 'cumartesiden_sonra'],
      [N, 'İskelenin ucunda ona hayır demiştin. Kaan bugün yanında yürüyor, elini cebinde tutuyor. Hayırına saygı duyuyor. Ama bir kere, fırının önünde, elinin tersi elinin tersine değiyor. Kazara. Belki.', 'hayir_dedin'],
      [N, 'Hastanede ona sarılmıştın. Kaan bugün sana bakarken gözlerinde o sarılmanın sıcaklığı hâlâ var. Bir haftanın en uzun gecesinden kalan.', 'kaana_saril'],
      [N, 'Kaan bir ara duruyor, bakkalın camına bakıyor. Yansımaya. Arkanıza. Bir haftadır yaptığı gibi. Sonra kendine gülüyor. “Siyah araba yok” diyor. “Artık aramıyorum. Alışkanlık. Bir hafta sonra bile.”'],
      ['kaan', 'Bu gece cezveyi verirsen adını geri alırım. Ve sana adınla seslenirim. İlk iş. Ama vermezsen, Orta. Orta kalırsın. İkisi de olur. Bunu bil. İkisi de bana olur.'],
      [N, 'Kaan’ın bileğinde bağcık. Senin bağladığın. Yarısı. Öbür yarısı Ece’nin elinden senin avucuna geçti bugün. İki yarım. Bir düğüm.', 'boncuk'],
      ['kaan', 'Bir şey daha. Defterimin ilk sayfası. Kelimesi kelimesine ne demek? Bir haftadır cevabını arıyorum. Dün gece mutfakta buldum. Söyleyeyim mi?'],
      [N, 'Kaan duruyor. Yeşil kapının önündesiniz. Bahçede Nermin Hanım hasır sandalyesinde, Defne yanında, örgü örüyorlar. İkisi. Mavi yün. Elli yıllık kazağın öbür kolu.'],
      ['kaan', 'Kelimesi kelimesine demek, bir kelimenin içindeki her şeyi kabul etmek demek. Hiç dersen hiç. Yalnızca dersen yalnızca. Seni seviyorum dersen… Bir fincan gibi. Ne koyarsan onu verir. Fazlasını değil. Eksiğini değil.'],
      [N, 'Kaan sana bakıyor. Bekliyor. Bir haftanın son akşamüstü. Ocak’a üç saat var.']],
      ipucu: 'Bu gece neler olacağını kimse bilmiyor. Kaan’ın elini tutup yokuşu birlikte çıkarsan yanında biri olur; ona bir not bırakırsan söyleyemediklerini korursun; beklemesini söylersen Ocak’tan sonraya bir kapı bırakırsın.',
      choices: [
        { t: 'Elini tut: “Bu gece yanımda dur. Yokuşun ortasında. Ne olursa olsun.”', to: 'j7', set: 'kaanla_yokus', guven: { kaan: +1 }, toast: 'Kaan elini sıktı.' },
        { t: 'Defterinden bir sayfa yırt, bir şey yaz, katla, ceketinin cebine koy: “Ocak’tan sonra oku.”', to: 'j7', set: 'kaana_not2', guven: { kaan: +1, anne: +1 } },
        { t: '“Bekle beni. Bu gece bitsin. Sonra konuşuruz.”', to: 'j7', set: 'kaan_bekle2', guven: { anne: +1, ece: +1 } }] },

    j7: { set: 'oda', bolum: 'Akşam · Ev', on: ['anne'], lines: [
      [N, 'Kaan elini sıkıyor. “Yokuşun ortasında” diyor. “Fırının önü. Yarı yol. Orada dururum. Saniye’yle babaannemin arası.” Gülüyor. “Bütün hayatım iki kadının arasında bir yokuşta geçecek galiba.”', 'kaanla_yokus'],
      [N, 'Kaan kâğıdı cebine koyuyor. Açmıyor. Elini cebinin üstüne bastırıyor; göğsüne, kalbinin olduğu yere. Kartı oraya koyduğu gibi. “Ocak’tan sonra” diyor. “Söz. Açmayacağım. Belki biraz. Söz.”', 'kaana_not2'],
      [N, 'Kaan başını sallıyor. “Beklerim” diyor. “Bu hafta herkes bir şey bekledi. Ben de bekleyebilirim. Bekleyebilirim demiştin bana, iskelede. Şimdi ben diyorum.”', 'kaan_bekle2'],
      [N, 'Ev. Akşam. Annen mutfakta, radyoyu açmış. Haber. Hava durumu. Bu gece açık. Yarın güneşli. Annen bir haftadır hiçbir şey sormadı. Bu akşam da sormuyor. Ama tabağına iki köfte fazla koyuyor.'],
      [N, 'Anneannen odasında. Kapı aralık. Yatağın kenarında oturuyor. Kucağında yelek. Gümüş düğmeler. En üstteki boşluk dikilmiş, çarpık.'],
      [N, 'Anneannen seni görünce başını kaldırıyor. Sana bir şey söylüyor. Adını. {ad}. Sabahtan beri yirmi kere söyledi. Her seferinde biraz daha kolay. Her seferinde kuzum’un yerine biraz daha oturuyor.', 'adimla_seslen'],
      [N, 'Anneannen seni görünce başını kaldırıyor. Bir şey söyleyecek. Gel… Ve boşluk. Sonra, ilk defa, boşluğun yerine adını koyuyor. {ad}. Şaşırıyor. Sen de. İkiniz birden gülüyorsunuz.', '!adimla_seslen'],
      ['anne', 'Bu gece Ocak. Ben de geleceğim. Elli yıl önce de giderdim. Annemle. O yelekle. Sonra bir gece gitmedim. Bir daha gitmedim. Bu gece gideceğim. Bakırın eski sahibi olarak.'],
      ['anne', 'Bir de şunu söyleyeyim. O programın üstündeki çizgi. Nermin’in adının üstündeki. Kurşun kalemle. Ben çizdim. Gösteriden bir hafta sonra. Kendime. Bir kere de o olmasın diye. Ne aptallık.'],
      [N, 'Lâl Hanım mahzende söylemişti. Kendi kendini cezalandırmak, onun bileceği iş. Anneannen elli yıl o çizgiyi taşımış. Her sabah dolaba bakıp.'],
      [N, 'Anneannen yeleği kucağında katlıyor, açıyor, yeniden katlıyor. “Leman’ı gördün” diyor. Soru değil. “Yüzü nasıl? Hâlâ o iri gözler mi? Hâlâ kameranın arkasında mı duruyor?” Başını sallıyorsun. Anneannen gözlüğünü siliyor. “Ona da kızmadım hiç” diyor. “Ona bakmadım. Bu daha kötüydü.”'],
      [N, 'Kese masanın üstünde. Anneannen dün gece Nermin’in mutfağından getirmiş. Cezve yuvasında. Senin fincanın yuvasında, telvesi kurumuş; anneannenin dileği. Öbür yuva boş. Defne’nin fincanı Defne’de.'],
      [N, 'Kuzum şişesi cebinde. Anneannen fark etmiyor. Ya da ediyor ve sormuyor. Bu hafta bu evde herkes bir şey sormamayı öğrendi.', 'kuzum_sisesi'],
      [N, 'Defterin masanın üstünde. Arasında bir program, bir sayfa. Anneannen bakmıyor. Ama gözü bir an defterin kapağında kalıyor.', 'yirtik_kayit'],
      [N, 'Yelek anneannenin kucağında. Ocak’a giderken giyilir. Bakırın kızı olduğunu herkes görsün diye. Bu gece kim giyecek?']],
      ipucu: 'Yelek bakırın işaretidir. Sen giyersen sahibi sen olursun; anneannene verirsen elli yıl sonra onun Ocak’ı olur; Mert’in terliğini cebine koyarsan bu gecenin asıl kimin için olduğunu hatırlarsın.',
      choices: [
        { t: 'Yeleği giy. Son düğmeyi açık bırak.', to: 'j8', set: 'yelek_giy', guven: { anne: +1 } },
        { t: 'Yeleği anneannenin omzuna koy: “Bu gece senin.”', to: 'j8', set: 'yelek_anneye', guven: { anne: +1, defne: +1 } },
        { t: 'Mert’in terliğini çantandan alıp cebine koy. Yeleği yerinde bırak.', to: 'j8', set: 'terlik_cepte', guven: { ece: +1 } }] },

    j8: { set: 'sokak', bolum: 'Gece · Ocak gelir', mood: 'sihir', on: ['anne', 'nermin', 'lal'], son: true, lines: [
      [N, 'Yeleği giyiyorsun. Omuzlarından biraz düşüyor. Son düğme açık. Anneannen bakıyor, bir şey demiyor. Ama düğmeyi iliklemeye de kalkmıyor. Kaçmak gerekirse.', 'yelek_giy'],
      [N, 'Yeleği anneannenin omzuna koyuyorsun. Anneannen bir an duruyor. Sonra kollarını geçiriyor. Düğmeleri birer birer ilikliyor. Sonuncusuna geliyor. Onu da ilikliyor. Bu gece kaçmayacak.', 'yelek_anneye'],
      [N, 'Mert’in terliğini cebine koyuyorsun. Mavi, çocuk numarası. Cebinden ucu taşıyor. Anneannen görüyor. Gülümsüyor. Bir şey sormuyor.', 'terlik_cepte'],
      [N, 'Saat sekiz buçuk. Yokuşun başında, evin önündeki basamaktasınız. Anneannen, sen, kese. Yokuş karanlık. Lambaların hepsi yanıyor bu gece; yanıp sönen bile.'],
      [N, 'Ve yokuşun dibinde bir ışık beliriyor. Bir fener. Sonra bir tane daha. Sonra bir tane daha. Yedi fener. Yokuşu yukarı çıkıyorlar, yavaşça, bir cenaze alayı ya da bir düğün alayı gibi.'],
      [N, 'Bakkal kepengini yarıya kadar indirmişken duruyor. Simitçi balkonuna çıkıyor. Karşı apartmanın camları birer birer aydınlanıyor. Mahalle bir haftadır bir şeyi seziyor. Bu gece görmeye karar vermiş.'],
      [N, 'Fenerleri taşıyanlar yaklaşıyor. En önde Lâl Hanım. Gece mavisi elbise geri dönmüş, topuzunda orkide, boynunda gümüş cezve. Arkasında iki garson bir masa taşıyor. Beyaz örtülü.'],
      [N, 'Fenerlerin ışığı yokuşun ıslak taşlarında kırılıyor. Her adımda bir ışık ayağın altında ikiye bölünüyor. Gösteri gecesi de böyleydi. Bir hafta önce. Tersine yürünen bir yokuş.'],
      [N, 'Arkasında Arda, önlüğüyle, elinde pirinç cezve, kırmızı kurdeleli. Yanında annesi, elinde bir termos. Arkalarında başka bir garson, başka bir masa.'],
      [N, 'Arkasında Nurhan Hoca, geniş kenarlı şapkası, gri mantosu, elinde döküm cezve. Cebinde not defteri. Bir masa daha.'],
      [N, 'Sonra iki kişi daha. Yüzlerini fenerlerin ışığında seçemiyorsun. Biri elinde camdan bir cezve taşıyor; elli yıldır gelmeyen cam. Öbürü elinde kırık, topraktan bir cezvenin parçalarını, bir mendilin içinde.'],
      [N, 'Alay yokuşun ortasında, fırının önünde bir an duruyor. Kaan orada. Yarı yolda. Bekliyor. Alay onun önünden geçiyor. Kaan alayın arkasına katılıyor.', 'kaanla_yokus'],
      [N, 'Yokuşun sonunda, yeşil kapının önünde, alay duruyor. Garsonlar masaları kaldırıma diziyor. Yedi masa. Yarım daire. Yarım dairenin ortası yeşil kapıya bakıyor. Çizgiye.'],
      [N, 'Anneannenin koluna giriyorsun. Yokuşu iniyorsunuz. Bir lamba. İki. Bakkalın kepengi yarıya kadar açık, içeride ışık; bakkal camın arkasından bakıyor. Simitçi balkonda. Karşı apartmanın bütün pencereleri dolu. Mahalle bekliyor.'],
      [N, 'Anneannen yürürken bir ara duruyor. Fırının önünde. Kaan’ın beklediği yerde. Yarı yol. Kaan elini uzatıyor; anneannen ona bakıyor, sonra elini tutuyor. Bir kolunda sen, bir kolunda Kaan. Yokuşun öbür yarısını üçünüz iniyorsunuz.', 'kaanla_yokus'],
      [N, 'Anneannen yürürken bir ara duruyor. Fırının önünde. Yarı yol. Nefesleniyor. Yokuşun sonuna bakıyor. Yeşil kapının önünde fenerler, masalar, bir yarım daire. “Elli yıl önce de böyle bir geceydi” diyor. “Ocak gelirdi, biz giderdik. Bu gece Ocak geldi.”', '!kaanla_yokus'],
      [N, 'Yarım daireye varıyorsunuz. Bakır masası boş; senin yerin. Anneannen arkanda duruyor. Lâl Hanım gümüş masasında. Arda pirinçte. Nurhan Hoca dökümde. Camın ve toprağın başında yüzü gölgede iki kişi.'],
      [N, 'Ve yedinci masa. Hep boş olan. Yeşil kapının tam önünde, çizginin bir adım dışında. Masada tek bir şey var: mineli, kenarı yaldızlı bir fincan. Defne’nin fincanı.'],
      [N, 'Yeşil kapı açılıyor. Bahçenin içinden Defne çıkıyor; elinde bir sandalye. Hasır sandalye. Bahçenin içine, çizginin hemen içine koyuyor. Masanın karşısına. Çizginin öbür yanına.'],
      [N, 'Ve Nermin Hanım evin kapısından çıkıyor. Bastonsuz. Mavi örgüsünü omzuna almış. Bahçeyi yürüyor. Limon ağacının altından geçiyor. Hasır sandalyeye, çizginin içindeki sandalyeye oturuyor. Yedinci masanın başına.'],
      ['nermin', 'Fincan ailesi adına. Annemden sonra bu masaya kimse oturmadı. Elli yıl. Fincan konuşmaz, dinler. Bu gece bir kere konuşacak. Ocak açılsın.'],
      [N, 'Lâl Hanım fincanını tabağına vuruyor. Tık. Yedi masanın hepsinde fincanlar tabaklara vuruyor. Tık. Yokuşun bütün pencerelerinden bir ses. Biri bir kaşıkla bir bardağa vuruyor. Tık. Mahalle de katılıyor.'],
      [N, 'Yarım dairenin arkasında, kaldırımda, Ece. Babası yanında, eli omzunda. Ece’nin elinde telefonu, ekranda bir video görüşmesi. Mert’in yüzü. Kalesinin içinden bakıyor. Ece sana başını sallıyor. Hazır.'],
      [N, 'Arda pirinç masasından Ece’ye bakıyor. Ece de ona. Fenerlerin ışığında ikisinin yüzü aynı renk. Arda bir şey söylüyor; dudaklarından okuyorsun: Yanındayım. Ece’nin cevabını görmüyorsun. Yüzünü çevirmiş.'],
      [N, 'Yedinci gece. Ocak yokuşta. Ve bütün hafta boyunca kaybolan her kelime, bu gece, bir masanın etrafında, sahibini bekliyor.'],
      [N, 'Devam edecek.']],
      gelecek: 'Sezon finali: Fincandaki Büyü. Yedi masa, iki fincan, bir cezve ve bir yokuş. Her kelime sahibine döner mi?' }
  }
};
