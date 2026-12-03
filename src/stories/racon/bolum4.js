import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 4: "Beyaz Vapur"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: iskele, ambar yanıyor (kova zinciri, Leyla'nın lambası) -> sabah: Komiser Halit, beyaz vapur yanaşır, Ferit
//   (Mavi Körfez'in sahibi) -> Şahin Reis'in mühleti: yedi gün, tespih kimde durur -> yokuş, Leyla (fitil, Ferit'le geçmiş)
//   -> gazino, Nejat (mahzendeki yağ kasasından üç şişe eksik) -> vestiyer, Saniye -> üst kat, Rüstem gözaltında ->
//   akşamüstü Ferit gazinoya gelir (kâğıttan kayık) -> gece, Kadir Baba -> Rüstem'in odası boş, çuhada işaretli maça kızı.
// Bölüm sonu (son: true): Rüstem kilitli odadan kaybolmuş; yeşil çuhanın üstünde kenarı yanık, köşesi tırnakla çentilmiş bir
//   maça kızı. Arkasında: "Kırk bir yıl. Hesap ortada." Kadir Baba kâğıdı tanıyor.
//
// Mekânlar: iskele, sokak, gazino, gazino_ust. YENİ MEKÂN YOK. Ruh hâli 'yangin' (moods.js'te var) yangın sahnesinde.
// YENİ KARAKTERLER (index.js cast'ında): ferit (Ferit, Mavi Körfez'in ve Körfez Vapurları'nın sahibi; Kara Cemil'in oğlu,
//   bu bölümde açık edilmez), halit (Komiser Halit; yirmi yıl önceki gece genç bir polis olarak iskeledeydi).
// Önceki bölümlerden okunan bayraklar: sozlesme_yerinde / sozlesme_sende / sozlesme_leylada, nejat_kacti / nejat_tanik /
//   not_alindi, tahsin_oyun / tahsin_ret, kupe_takti / leyla_davet / leyla_veda, cakmak_leylada, rustemi_tuttu,
//   kadire_rustem, yurudu, leyla_cikti, cevdet_rehber, mavi_korfez_gordu.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   kova_zinciri / ambara_girdi / leylayi_tuttu       yangında ne yaptın (ambara_girdi: yag_sisesi delili)
//   ferite_soru / ferit_kiskanc / ferit_polise        Ferit'le ilk karşılaşma
//   tespih_vestiyerde / tespih_sahinde / tespih_boynunda   yedi gün boyunca tespih kimde
//   leyla_yarisi / leyla_ferit / ceket_leylada        yokuşta Leyla
//   nejat_guven / nejat_suclu / nejat_sus             Nejat ve eksik şişeler
//   saniye_sabah / saniye_mualla / saniye_anahtar     vestiyerde Saniye
//   rustem_yalniz / rustem_seker / rustem_teslim      gözaltındaki Rüstem
//   ferit_kayik / ferit_ret / ferit_leyla             Ferit'in gazinodaki teklifi
//   kadire_tahsin / kadire_sus / kadire_ferit         gece Kadir Baba'ya ne anlattın
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

export const bolum4 = {
  start: 'd1',
  nodes: {
    // ---------- İskele: yangın ----------
    d1: { set: 'iskele', bolum: 'Bölüm 4 · Beyaz Vapur', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Eski Ambar yanıyor. Barışın imzalanacağı sabah, iki ailenin ortak malı olacak bina alev alev.'],
      [N, 'Ve iskeledeki kalabalığın içinde biri, gülmemek için dudağını ısırıyor.'],
      [N, 'Yokuşu nasıl indiğini hatırlamıyorsun. Arkanda koşan adımlar, önünde kıvılcımlar, ağzında kül tadı.'],
      [N, 'Ambarın çatısı kor yatağı olmuş. Demir pencerelerin ardında alev geziniyor, içeride biri dolaşıyor gibi.'],
      [N, 'Sıcak iskelenin ortasından bile yüzünü yakıyor. Tahtaların arasındaki katran eriyor, kokusu genzine doluyor.'],
      [N, 'İtfaiye yokuşun başında ötüyor ama inemiyor. Sokak dar, iki ailenin arabaları yolu tıkamış. Kimse kendi arabasını önce çekmiyor; bu semtte önce çeken yenilmiş sayılır. Yangında bile, ne alaka.'],
      [N, 'Kadir Baba’nın yaşlı şoförü Hilmi soluk soluğa geliyor, koltuğunun altında bir dosya. Kenarları is içinde ama sağlam.', 'sozlesme_yerinde'],
      ['kadir', 'Hilmi’yi yarım saat önce yolladım. Dosyayı aldı, çıktı. Kapıdan çıkarken iskelede bir vapur ışığı görmüş. Sonra arkasında bir şey parlamış.', 'sozlesme_yerinde'],
      [N, 'Sözleşme ceketinin iç cebinde. Dosya yanmadı, sen de yanmadın. Ama bir saat önce o masanın başındaydın. Enseni bir ürperti yalıyor.', 'sozlesme_sende'],
      [N, 'Leyla elini paltosunun önüne bastırıyor. Sözleşme orada. Yangına bakarken parmakları kâğıdı sıkıyor.', 'sozlesme_leylada'],
      [N, 'Çeşmenin başında iki aileden adamlar. Bir kova var, iki el ona uzanmış. Bina yanıyor, kimse kovayı bırakmıyor.'],
      [N, 'Leyla yanından fırlayıp ambarın kapısına koşuyor.'],
      ['leyla', 'Lamba! Lambanın fitilini ben açtım! Ben açtım, kapatmadım!'],
      ['sahin', 'Leyla!'],
      [N, 'Şahin Reis’in sesi ilk kez çatlıyor. Kızına bir adım atıyor, yaşlı dizleri ıslak tahtada kayıyor.'],
      [N, 'Ambarın yan kapısı aralık. İçeriden yalnızca duman çıkıyor, alev daha oraya varmamış. Eşiğin dibinde cam gibi bir şey parlıyor.'],
      [N, 'Kova iki elin arasında asılı, Leyla kapıya on adım uzakta. Ne yapıyorsun?']],
      ipucu: 'Yangın herkese aynı anda bir şey sorar: neyi kurtaracaksın? Bir zincir mi, bir iz mi, bir insan mı? Seçtiğin şey, kimin seni yanında hatırlayacağını belirler.',
      choices: [
        { t: 'Kovayı iki elin arasından al, iki ailenin adamlarını tek sıraya diz', to: 'd1r', set: 'kova_zinciri', guven: { sahin: +1 } },
        { t: 'Islak bir çuvalı başına geçir, ambarın yan kapısına koş', to: 'd1r', set: 'ambara_girdi', delil: 'yag_sisesi', guven: { kadir: +1 } },
        { t: 'Leyla’nın peşinden koş, belinden yakala, geri çek', to: 'd1r', set: 'leylayi_tuttu', guven: { leyla: +1 } }] },

    d1r: { set: 'iskele', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kovayı kapıyorsun, iki adam da şaşkınlıktan bırakıyor. “Sıraya!” Bir Kadir Baba’nın adamı, bir Şahin Reis’in. Kova elden ele geçmeye başlıyor.', 'kova_zinciri'],
      [N, 'Zincir çeşmeden kapıya on dört ele uzuyor. Yirmi yıldır selam vermeyen adamlar aynı kovanın sapını tutuyor.', 'kova_zinciri'],
      [N, 'Şahin Reis zincirin sonunda, paltosunun kolları sırılsıklam. Bir kovayı kendisi atıyor, gözünün ucuyla sana bakıyor.', 'kova_zinciri'],
      [N, 'Islak çuval başında, yan kapıdan içeri dalıyorsun. Duman gözünü kapatıyor. Elini eşikteki parıltıya uzatıyorsun.', 'ambara_girdi'],
      [N, 'Bir şişe. Yarısı erimiş, ağzı kapkara bir bezle tıkalı. Etiketin yanmamış köşesinde mavi harfler: YAKAMOZ.', 'ambara_girdi'],
      [N, 'Şişeyi kapıp çıkıyorsun, arkanda bir kiriş düşüyor. Kadir Baba çuvalı başından çekip önce yüzüne, sonra şişeye bakıyor. Elleri titriyor.', 'ambara_girdi'],
      [N, 'Leyla’yı kapının beş adım önünde yakalayıp belinden geri çekiyorsun. Bir an çırpınıyor, sonra bütün ağırlığını sana bırakıyor.', 'leylayi_tuttu'],
      ['leyla', 'Bırak beni. Bırakma. Hayır, bırakma.', 'leylayi_tuttu'],
      [N, 'Şahin Reis yetişip kızını alıyor. Sonra herkesin gördüğü bir şey yapıyor: bir saniye elini senin omzuna koyuyor.', 'leylayi_tuttu'],
      [N, 'Sonunda itfaiye inebiliyor. Kadir Baba arabasını çektirmiş, ardından Şahin Reis de. Bunu kimse fark etmiyor, bir sen.'],
      [N, 'Hortumlar açılıyor. Su aleve çarpıp buhara dönüyor. Bir süre yalnızca beyaz bir duvar ve içinde bağıran sesler.'],
      [N, 'Sonra çatı çöküyor. Ağır, yavaş, dizlerinin üstüne çöken bir adam gibi. Kıvılcımlar denize yağıyor.'],
      [N, 'Yangın sönüyor. Geriye taş duvarlar, kara demir ve kül kokusu.'],
      [N, 'Leyla iskelenin tahtalarına oturmuş, ayakkabıları elinde. Yüzü isli, gözleri kuru.'],
      [N, 'Sisin içinden tek, uzun bir düdük. Ezandan önce duyduğun düdüğün ta kendisi.']],
      next: 'd2' },

    // ---------- İskele: Komiser ve vapur ----------
    d2: { set: 'iskele', mood: 'safak', on: ['halit', 'ferit', 'leyla', 'sahin', 'kadir'], lines: [
      [N, 'Yokuştan yaşlı, kambur bir adam iniyor. Eski fötr şapka, kulağının arkasında kurşun kalem, elinde termos.'],
      [N, 'Komiser Halit, semtin en eski polisi. Emekliliğine bir yıl var, her sabah “bu son kışım” der.'],
      ['halit', 'Kadir Bey. Şahin Bey. Yirmi yıl önce de bu iskelede sabahlamıştık. O zaman ben gençtim, siz kızgındınız. Şimdi ben yaşlıyım. Siz hâlâ kızgın mısınız?'],
      [N, 'İki reis de cevap vermiyor. Komiser termosun kapağına çay doldurup Leyla’ya uzatıyor. Leyla iki eliyle sarılıyor.'],
      [N, 'Komiser kareli bir defter çıkarıp kalemin ucunu diliyle ıslatıyor. Eski usul.'],
      ['halit', 'Ambarın sahibi kim? Kâğıtta kim yazıyor? Sormam gerek. Sigortası varsa, sigortacı soracak. Ben sigortacıdan önce sormayı severim.'],
      [N, 'Kimse cevap vermiyor. Kadir Baba cevizini, Şahin Reis yüzüğünü çeviriyor, Tahsin gözlüğünü siliyor.'],
      [N, 'Yirmi yıldır bu soruya kimse cevap vermedi. Tam o sırada sis açılıyor.'],
      [N, 'Beyaz bir vapur beliriyor. Küçük, eski ama pırıl pırıl, bacasında mavi bir dümen, pruvasında altın harflerle BEYAZ KÖRFEZ. Semtin asıl iskelesine yanaşıyor.'],
      [N, 'Bir adam iniyor. Kırklarında, uzun boylu, krem takım. Bu sabahın külünde üstü başı temiz tek kişi.'],
      [N, 'Yürürken gazetesinin köşesini koparıp katlıyor. İskeleye vardığında elinde kâğıttan küçük bir kayık var.'],
      ['ferit', 'Geçmiş olsun. Ferit. Körfez Vapurları’ndan. Bir de Mavi Körfez’den. Kâğıtta bu ambarın sahibi benim. Ne yazık ki.'],
      [N, 'Rüzgâr esiyor, kimse kıpırdamıyor. İki tarafın adamları ellerini ceketlerine götürüyor. Komiser kalemini deftere değdiriyor.'],
      [N, 'Ferit kayığı suya bırakıyor. Kayık külün ve köpüğün arasında sürükleniyor.'],
      [N, 'Leyla başını kaldırıyor, çay bardağı elinde donuyor.'],
      ['leyla', 'Ferit?'],
      ['ferit', 'Leyla. Floransa’dan beri. Atölyenin kapısını yine kilitlemeyi unutuyor musun?'],
      [N, 'Leyla cevap vermiyor. Ferit sana dönüp elini uzatıyor. Eli temiz, sıcak. Bu sabah hiçbir şeye dokunmamış belli.'],
      ['ferit', 'Siz de Kadir Bey’in sağ kolu olmalısınız. Sizi çok anlatırlar. Okuma bilen ayakkabı boyacısı. Hikâyeyi severim.'],
      [N, 'Eli havada, Leyla’nın gözü sende, Komiser’in kalemi kâğıtta. Ne yapıyorsun?']],
      ipucu: 'Bir yabancıyla ilk el sıkışma ya bir kapı açar ya bir çizgi çeker. Kimin önünde, ne kadar yüksek sesle çizgi çektiğin, bu adamın sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Elini sık, bırakma: “Bu saatte bu iskeleye vapur uğramaz Ferit Bey.”', to: 'd2r', set: 'ferite_soru', guven: { sahin: +1 } },
        { t: 'Eli görmezden gel; Leyla’nın yanına geçip ikisinin arasında dur', to: 'd2r', set: 'ferit_kiskanc', guven: { leyla: +1 } },
        { t: 'Komiser’e dön: “Bu adamın vapuru yangın başlarken iskeledeydi. Yazın.”', to: 'd2r', set: 'ferit_polise', guven: { kadir: +1, sahin: -1 } }] },

    d2r: { set: 'iskele', mood: 'safak', on: ['halit', 'ferit', 'leyla'], lines: [
      [N, 'Elini sıkıyorsun, bırakmıyorsun. Ferit gülümsüyor ama gözünün kenarında bir hesap kıpırdıyor.', 'ferite_soru'],
      ['ferit', 'Uğramaz. Haklısınız. Kaptanım yangını açıktan görmüş, yaklaştı. Düdük çaldı, kimse yoktu. Sonra korktu, uzaklaştı. Kaptanlar ateşten korkar. Tahtadan gemiler yüzünden.', 'ferite_soru'],
      [N, 'Ferit elini kibarca çekip parmaklarını mendiline siliyor.', 'ferite_soru'],
      [N, 'Elini sıkmıyorsun, Leyla’nın önüne geçiyorsun. Ferit’in eli bir süre havada kalıp cebine çekiliyor.', 'ferit_kiskanc'],
      ['ferit', 'Anlıyorum. Kimse bu sabah kimseye güvenmiyor. Leyla, arkadaşın seni korumayı seviyor. Floransa’da senin de böyle biri olsaydı...', 'ferit_kiskanc'],
      ['leyla', 'Floransa’da benim kimseye ihtiyacım yoktu Ferit. Hâlâ yok.', 'ferit_kiskanc'],
      [N, 'Leyla bunu söylerken senin koluna tutunmuş, farkında değil. Ferit farkında.', 'ferit_kiskanc'],
      [N, 'Komiser kalemini kaldırmadan: “Yazdım. Yazmak ucuz, kanıtlamak pahalı.” Ferit’in gülümsemesi bozulmuyor, ama gözleri artık gülmüyor.', 'ferit_polise'],
      ['ferit', 'Yazsınlar. Kaptanım yangını görüp yaklaştı, düdük çaldı, kimseyi göremeyince uzaklaştı. Seyir defteri gemide. Ne zaman isterseniz.', 'ferit_polise'],
      [N, 'Şahin Reis kaşlarını çatıyor; polisin önünde ad verilmez, racon bu. Kadir Baba ise cevizini bir kere döndürüyor. Memnun.', 'ferit_polise'],
      [N, 'Komiser defterini kapatıp ambarın kara duvarına, sonra iki reise bakıyor.'],
      ['halit', 'Bir haftaya kadar itfaiyenin raporu çıkar. O zamana kadar o duvarların içine kimse girmesin. Kimse dediysem, hiç kimse.'],
      ['ferit', 'Mülk benim Komiserim. Kimse girmeyecek. Söz.'],
      [N, 'Ferit bunu söylerken Kadir Baba’ya uzun uzun bakıyor. Kadir Baba bakışı karşılıyor. Ferit onun yüzünde çok eski bir yüz arıyor gibi.'],
      [N, 'Ferit şapkasını kaldırıp vapuruna dönüyor. Güvertede bir kayık daha katlıyor, bu sefer cebine koyuyor.']],
      next: 'd3' },

    // ---------- İskele: mühlet ----------
    d3: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'tahsin', 'rustem'], lines: [
      [N, 'Vapur uzaklaşıyor. İskele yine iki aileye ve küle kalıyor.'],
      [N, 'Tahsin bir direğe yaslanmış, gözlüğü elinde. Yangına yanlış toplanmış bir sütuna bakar gibi bakıyor.'],
      [N, 'Rüstem Kadir Baba’nın iki adamının arasında. Yüzü isten değil, korkudan kapkara.'],
      [N, 'Rüstem’in bileğini iskelede sen tutmuştun. Şimdi sana bakıyor. Kızgın değil, yorgun.', 'rustemi_tuttu'],
      [N, 'Rüstem’in adını Kadir Baba’ya sen vermiştin. Kanıt istemişti. Kanıt şimdi kül mü oldu?', 'kadire_rustem'],
      [N, 'Şahin Reis lacivert mendili çıkarıyor. Düğümü çözmüyor, avucunda tartıyor.'],
      ['sahin', 'Racon der ki hırsız ezana kadar bulunur. Ezan okundu. Ama ezanın ortasında Allah bir ambar yaktı. Allah’ın işine racon karışmaz.'],
      ['sahin', 'Yedi gün. Yedi gün sonra, aynı saatte, aynı masada, ezan okunurken. Ya hırsız masada olur ya Kadir’in sağ kolu. Arası yok.'],
      ['kadir', 'Yedi gün. Kabul. Ama benim çocuğum bu yedi gün kimsenin evinde misafir olmaz. Yakamoz’da kalır. Ne senin ne benim; arada.'],
      ['sahin', 'Arada kalsın. Gözüm üstünde olacak.'],
      ['kadir', 'Benim de.'],
      [N, 'İki reis birbirine bakıyor. Yirmi yıldır ilk kez aynı şeye göz dikmişler. O şey de sensin.'],
      ['sahin', 'Tespih yedi gün bir yerde durmalı. Hırsızın eli değmeyecek bir yerde. Kadir, sen söyle. Senin sağ kolun söylesin.'],
      [N, 'Şahin Reis mendili sana uzatıyor. Kadife yumuşak, düğüm sıkı. Yedi gün nerede dursun?']],
      ipucu: 'Bir emaneti nereye koyduğun, kime güvendiğini herkese söyler. Ve emanetin durduğu yer, yedi gün boyunca kimin kapısını çalacağını belirler.',
      choices: [
        { t: '“Vestiyerde, on bir numarada dursun. Saniye Hanım’ın defterine yazılsın.”', to: 'd3r', set: 'tespih_vestiyerde', guven: { kadir: +1 } },
        { t: '“Sizde dursun Reis. Şahit sizin şahidiniz.”', to: 'd3r', set: 'tespih_sahinde', guven: { sahin: +1 } },
        { t: '“Boynuma asın. Yedi gün benimle dursun. Kaybolursa beni alırsınız.”', to: 'd3r', set: 'tespih_boynunda', guven: { leyla: +1, sahin: -1 } }] },

    d3r: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'leyla'], lines: [
      [N, 'Şahin Reis başını sallıyor. “Saniye. Kırk bir yıldır bir askı karıştırmamış.” Mendil gazinoya kadar yine cebine giriyor.', 'tespih_vestiyerde'],
      [N, 'Şahin Reis mendili iç cebine koyup göğsüne vuruyor. “Burada. Kimse benim göğsüme el uzatmaz.”', 'tespih_sahinde'],
      [N, 'İskelede uğultu. Şahin Reis tespihi kendi eliyle senin başından geçiriyor. “Racon bunu da bilir: suçlanan şahidini boynunda taşır. Ama yedi gün sonra o boyun benim.”', 'tespih_boynunda'],
      [N, 'Leyla gözünü boynundaki tespihten ayıramıyor. Dedesinin tespihi, kendi düğümleri, şimdi senin teninde.', 'tespih_boynunda'],
      [N, 'Kadir Baba cevizini sana uzatıyor.'],
      ['kadir', 'Yedi gün {evlat}. Bu yedi günde herkes sana yalan söyleyecek. Ben de söyleyeceğim belki. Sen bana söyleme.'],
      [N, 'Tahsin ağabeyinin arabasına binip kapıyı sessizce kapatıyor. Kadir Baba Rüstem’i omzundan tutup kendi arabasına yürütüyor.'],
      [N, 'Leyla babasının arabasına binmiyor. Babası camı indirip bir şey söylüyor. Leyla başını iki yana sallıyor. Araba gidiyor.'],
      [N, 'İskele boşalıyor. Komiser ambarın kapısına bir ip gerip ucuna kendi mendilini bağlıyor. Şerit yok, mendil de yeter.'],
      [N, 'Martılar yangın yerinin üstünde dönüyor. Ferit’in kayığı külün içinde hâlâ batmadan sürükleniyor.'],
      [N, 'Leyla sana dönüyor. Ağzının kenarında is. Siliyor musun, silmiyor musun; o anı hiç tam hatırlamayacaksın.']],
      next: 'd4' },

    // ---------- Yokuş: Leyla ----------
    d4: { set: 'sokak', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Yokuşu bu gece üçüncü kez çıkıyorsun. Gün ağarmış. Fırının önünde ilk simitler, ekmek kokusu kül kokusuyla güreşiyor.'],
      [N, 'Dün gece de bu yokuşu beraber çıkmıştınız, ayakkabıları elindeydi. Bu sabah da elinde.', 'yurudu'],
      [N, 'Leyla’nın kulağında iki küpe; gece sen takmıştın. Güneş ikisini birden yakalıyor.', 'kupe_takti'],
      [N, 'Leyla’nın kulağında tek küpe. Öbürü senin cebinde. Ezan geçti, cevap gelmedi.', 'leyla_davet'],
      [N, 'Gece “yine iki ayrı masadayız” demiştin. Şimdi masa yok, yokuş var. Burada kimse taraf sormuyor.', 'leyla_veda'],
      [N, 'Önünüzden bir kedi geçiyor. Dün geceki yavru mu? İkiniz de dönüp bakıyorsunuz.'],
      ['leyla', 'Fitili ben açtım. Daha iyi görelim diye. Sonra kapattım mı, hatırlamıyorum. Kâğıtlara bakıyordum, amcamın adına bakıyordum. Lambaya bakmıyordum.'],
      ['leyla', 'Bir lamba bütün bir ambarı yakar mı? Babam olsa yakar der. Babam her şeyin bir şeyi yaktığına inanır.'],
      [N, 'Sesi düz ama ellerini nereye koyacağını bilmiyor.'],
      [N, 'Cebinden senin çakmağın çıkıyor. Leyla yanmış ambara bakıp çakmağı hemen geri koyuyor, yakıyormuş gibi.', 'cakmak_leylada'],
      ['leyla', 'Ferit’i soracaksın. Biliyorum. Soracağın şeyi yüzünden okuyorum, Floransa’da dört yıl bir yüzün nasıl kırıldığına baktım.'],
      ['leyla', 'Atölyeme geldi bir gün. Eski bir pusula onarttı. Sonra bir dürbün. Sonra bir saat. Her hafta bir şey kırılıyordu onun evinde. Sonra anladım ki kırılan bir şey yok. Bahane.'],
      ['leyla', 'Yemeğe çıktık. Birkaç kere. Bir kere beni İstanbul’a götürmek istedi. “Baban sevinir” dedi. Babamı nereden bildiğini o zaman sormadım. Şimdi soruyorum.'],
      [N, 'Leyla eski çeşmenin kenarında durup sana bakıyor. İsin altında yüzü hem çok genç hem çok kızgın. Sana değil, kendine.'],
      [N, 'Bir pencere açılıyor, yaşlı bir kadın isli yüzlerinize bakıp pencereyi kapatıyor. Bu semtte kimse bir şey demez, ama akşama herkes bilir.'],
      [N, 'Leyla saçını kulağının arkasına atıyor, parmağı küpeye değip duruyor. Sonra sana dönüyor.'],
      ['leyla', 'Şimdi söyle. Lambayı bıraktığım için mi, Ferit’i tanıdığım için mi, hangisi için bana daha kızgınsın?']],
      ipucu: 'Leyla’nın sorusunda bir tuzak yok; ama cevabında bir terazi var. Suçu paylaşmak, hesap sormak ve susmak; üçü de ona başka bir şey söyler.',
      choices: [
        { t: '“Lambanın başında ben de vardım. Yarısı benim. Ferit’in hepsi onun.”', to: 'd4r', set: 'leyla_yarisi', guven: { leyla: +1 } },
        { t: '“Ferit’i anlat. Ne biliyorsan. Ne zaman, nerede, kimin yanında.”', to: 'd4r', set: 'leyla_ferit', guven: { leyla: -1, kadir: +1 } },
        { t: 'Bir şey deme; ceketini çıkar, onun titreyen omuzlarına koy', to: 'd4r', set: 'ceket_leylada', guven: { leyla: +1 } }] },

    d4r: { set: 'sokak', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla gülüyor, gülüşü isli yüzünde beyaz bir çizgi açıyor. “Yarısı. Bir ambarın yarısını yakmışız o zaman. Hiç fena değil.”', 'leyla_yarisi'],
      ['leyla', 'Teşekkür ederim. Kimse bu gece bir şeyin yarısını almadı. Herkes ya hepsini istedi ya hiçbirini.', 'leyla_yarisi'],
      [N, 'Leyla’nın yüzü kapanıyor. Ama anlatıyor: tarihler, lokantalar, Ferit’in bitmeyen kâğıt kayıkları.', 'leyla_ferit'],
      ['leyla', 'Bir şey daha. Ferit bir gece sarhoştu. Bana dedi ki, bu şehirde benim babamın bir hesabı var, kırk yıllık. Hesap neymiş diye sormadım. Sormam gerekirdi.', 'leyla_ferit'],
      [N, 'Sonra yokuşu bir adım önünden çıkıyor. Bir adım, çok değil. Ama dün geceden beri ilk kez.', 'leyla_ferit'],
      [N, 'Ceketini omzuna koyuyorsun. Leyla bir şey diyecek oluyor, vazgeçip yakaları çenesine kadar kapatıyor. Kollar parmaklarını yutuyor.', 'ceket_leylada'],
      ['leyla', 'Ceketin bu gece çok dolaştı. Vestiyerde, masada, Şahin Reis’in adamlarının elinde. Şimdi bende. Bundan sonra cebine bir şey koyan olursa, ben koymuş olurum.', 'ceket_leylada'],
      [N, 'Yokuşun başında gazinonun tabelası. Neonun yarısı yanmıyor: YAK OZ. Leyla kısa bir kahkaha atıyor.'],
      ['leyla', 'Yak oz. Bu semtte tabelalar bile bir şey itiraf ediyor.']],
      next: 'd5' },

    // ---------- Gazino: Nejat ----------
    d5: { set: 'gazino', on: ['nejat'], lines: [
      [N, 'Salon gecenin bıraktığı gibi: devrik sandalyeler, yarım kadehler, örtüde yarım K’li senet. Kimse toplamamış.'],
      [N, 'Avizenin bütün ampulleri yanıyor. Sabah ışığında partiye geç kalmış misafirler gibiler.'],
      [N, 'Nejat sahnenin basamağında, önlüğü dizinde. Kalkmaya çalışıyor, kalkamıyor.'],
      [N, 'Nejat gece kaçmıştı ama yokuşun dibinde bir basamakta sabahlamış. Gazinosuz Nejat nereye gider ki?', 'nejat_kacti'],
      ['nejat', 'Kaçamadım. Kırk yıl bu binada yaşadım, kapısından bir kere çıkıp gidemedim. Halam olsa gülerdi.', 'nejat_kacti'],
      [N, 'Nejat’ın elinde hâlâ Tahsin’in notu. Tanıklığı bir yangına kaldı. Kâğıdı katlayıp açıyor.', 'nejat_tanik'],
      [N, 'Tahsin’in notu senin cebinde. Nejat cebine bakıyor.', 'not_alindi'],
      ['nejat', 'Ambar yandı. Polis gelecek. Sigortacı gelecek. Herkes soracak, Yakamoz’un şişesi orada ne arıyordu diye.'],
      [N, 'Ambardan aldığın şişe cebinde. Nejat etiketin köşesini görüp bembeyaz oluyor.', 'ambara_girdi'],
      [N, 'Ne şişesi diye sormuyorsun. Nejat bunu kendi söyledi, farkında bile değil.', '!ambara_girdi'],
      [N, 'Nejat mahzene inip sırtında tahta bir kasayla dönüyor. Kapağında YAKAMOZ.'],
      [N, 'İçinde sahne lambaları için gaz yağı. Eskiden elektrik kesilince Mualla Hanım bu lambaların ışığında söylermiş. Kasaya on iki şişe sığar.'],
      [N, 'Dokuz şişe var. Üç yuva boş, dibinde toz yok. Yakın zamanda alınmışlar.'],
      ['nejat', 'Geçen hafta oradaydılar. Ben saydım. Yağ kasasının iki anahtarı var, biri yeter açmaya. Biri bende. Öbürü de...'],
      [N, 'Nejat susuyor. Yukarıdan, vestiyer tarafından ağır bir topuk sesi.'],
      ['nejat', 'Biri de Saniye’de. Kırk yıldır. Mahzenin her kilidi onun yakasındaki halkada. Ama Saniye... Saniye bir şişeyi yerinden oynatmaz. Bir askıyı bile oynatmaz.'],
      [N, 'Nejat önlüğünü buruşturuyor, gözü kasada, sonra sende. Bir şey bekliyor.']],
      ipucu: 'Korkmuş bir adam ya kendini savunur ya bir başkasını gösterir ya da susar. Ona hangisini yaptıracağın, bu kasanın hikâyesini kimin anlatacağını belirler.',
      choices: [
        { t: 'Nejat’ın omzuna elini koy: “Şişeleri sen almadın. Biliyorum. Kim aldı?”', to: 'd5r', set: 'nejat_guven', guven: { kadir: +1 } },
        { t: 'Kasanın kilidini göster: “Anahtar sende. Şişeler yok. Ne diyeceksin Nejat?”', to: 'd5r', set: 'nejat_suclu', guven: { sahin: +1 } },
        { t: 'Kasanın kapağını kapat: “Bunu kimseye söyleme. Benden başka kimseye.”', to: 'd5r', set: 'nejat_sus', guven: { kadir: +1, sahin: -1 } }] },

    d5r: { set: 'gazino', on: ['nejat'], lines: [
      [N, 'Elini omzuna koyuyorsun. Omzu ıslak, gece boyu terlemiş. Bir an sana yaslanıyor, sonra doğruluyor.', 'nejat_guven'],
      ['nejat', 'Bilmiyorum. Yemin ederim bilmiyorum. Ama bir şey söyleyeyim. Geçen salı bir adam geldi. Beyaz takım. Gazinoyu görmek istedi. Ben de gösterdim. Mahzeni de.', 'nejat_guven'],
      ['nejat', 'Kâğıttan bir şey katlayıp bıraktı tezgâha. Bir kayık. Ben de çocuk gibi saklamıştım.', 'nejat_guven'],
      [N, 'Nejat önce kızarıyor, sonra sararıyor. “Ben mi yaktım? Kırk yıl bu binada yaşadım, bir mumu söndürmeden yatmadım.”', 'nejat_suclu'],
      ['nejat', 'Anahtar bende ama ben kasayı bir aydır açmadım. Açmadım! Saniye’ye sor. Saniye her şeyi yazar. Belki şişeleri de yazmıştır.', 'nejat_suclu'],
      [N, 'Sesi yükseliyor. Yukarıdaki topuk sesi duruyor. Biri dinliyor.', 'nejat_suclu'],
      [N, 'Kasanın kapağını kapatıyorsun. Nejat minnetle başını sallıyor. Bu gece ona emir veren o kadar çok kişi oldu ki bir tane daha ne fark eder.', 'nejat_sus'],
      ['nejat', 'Kimseye. Söz. Ben söz tutarım. Tutmasını bilmem ama tutarım.', 'nejat_sus'],
      [N, 'Kapıda gri bir hırka: Saniye Hanım. Saat dokuz. Kırk bir yıldır her sabah dokuzda vestiyeri açar. Yangın olsa da.'],
      [N, 'Saniye Hanım’ın gözü kasada, Nejat’ta, sende. Yüzü kıpırdamıyor, yalnızca adımı bir an aksıyor.'],
      ['saniye', 'Günaydın evladım. Kasaları salona taşımak Mualla Hanım’ın zamanında da yasaktı. Nejat, onu yerine götür. Sen de gel, çay koydum.'],
      [N, 'Nejat kasayı sırtlanıp mahzene yürüyor. Bir şey demek istiyor, demiyor.']],
      next: 'd6' },

    // ---------- Vestiyer: Saniye ----------
    d6: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Vestiyer yerli yerinde. Askılar boş, yalnızca on bir numarada eski etiket: M. H.'],
      [N, 'Saniye Hanım mendile sarılı tespihi on bir numaraya asıyor, defterine yazıyor: “11. Hüsnü Bey’in tespihi. Emanet. Yedi gün.”', 'tespih_vestiyerde'],
      [N, 'Kalemi bir an duruyor. “Mualla Hanım’ın yeri, Hüsnü Bey’in tespihi. Ne tuhaf. Sonunda yan yana.”', 'tespih_vestiyerde'],
      [N, 'Saniye Hanım’ın gözü boynundaki tespihe gidiyor. Bir şey demiyor, kendi boynundaki anahtar zincirini çeviriyor.', 'tespih_boynunda'],
      [N, 'Tezgâhta iki fincan çay, birinin yanında kâğıdına sarılı kesme şeker. Saniye Hanım bu şekeri ne atar ne kullanır.'],
      ['saniye', 'İç evladım. Ambar yanmış. Kırk bir yıldır yanmasını bekliyordum, biliyor musun? Bir gün o bina yanacak diye. Bütün eski binalar yanar. Yanmazsa çürür.'],
      ['saniye', 'Mualla Hanım’ın son gecesi o ambarın iskelesinde bitti. Kürkü burada, on bir numarada kaldı. Kendisi bir kayığa bindi, gitti. Götürdüler. Ya da gitti. Kırk bir yıldır hangisi olduğunu bilmiyorum.'],
      [N, 'Şeker kâğıdının ucunda soluk mavi bir şey var. Resim mi, harf mi, seçemiyorsun.'],
      ['saniye', 'Sabah beşte uyandım. Kırk bir yıldır beşte uyanırım. Ezanı beklerken yangının ışığını gördüm penceremden. Bir de bir vapur. Beyaz.'],
      [N, 'Saniye Hanım vapuru söylerken defterini kapatıp elini üstüne koyuyor.'],
      [N, 'En dipteki dolabın kapağı aralık. İçinde kar beyazı, yakası kalkık bir kürk. Kırk bir yıldır güve yememiş; biri her yıl özenle havalandırmış.'],
      ['saniye', 'Bakma öyle. Her bahar çıkarırım, güneşe asarım, geri koyarım. Sahibi dönerse üstüne giyecek bir şeyi olsun.'],
      [N, 'Bu kadın gece seni kurtardı. Şimdi bir şeyi kapalı tutuyor. Ne soracaksın?']],
      ipucu: 'Kırk bir yıldır her şeyi yazan biri, sorulmayan şeyi yazmaz. Neyi sorduğun, bu defterin sana hangi sayfasını açacağını belirler.',
      choices: [
        { t: '“Bu sabahı da defterinize yazdınız mı Saniye Hanım? Vapuru?”', to: 'd6r', set: 'saniye_sabah', guven: { sahin: +1 } },
        { t: '“Mualla Hanım’ı anlatın. O son geceyi. Kayığa kim bindirdi onu?”', to: 'd6r', set: 'saniye_mualla', guven: { leyla: +1 } },
        { t: '“Mahzendeki yağ kasasının öbür anahtarı sizde. Şişelerden üçü yok.”', to: 'd6r', set: 'saniye_anahtar', guven: { kadir: +1 } }] },

    d6r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saniye Hanım defteri bugünün sayfasında açıyor: “05.40. Ambar yanıyor. Ezan.” Sonra bir satır boşluk. Sonra hiçbir şey.', 'saniye_sabah'],
      ['saniye', 'Vapuru yazmadım. Vapurlar benim defterime girmez evladım. Benim defterime yalnızca bu kapıdan giren girer.', 'saniye_sabah'],
      [N, 'Bir boş satır. Kırk bir yılda bir askıyı karıştırmamış bir kadının defterinde. Dolu satırlardan gürültülü.', 'saniye_sabah'],
      [N, 'Saniye Hanım fincanını bırakıp uzun uzun on bir numaraya bakıyor.', 'saniye_mualla'],
      ['saniye', 'O gece üst katta bir oyun vardı. Kâğıt oyunu. Ben aşağıdaydım, kürkü asıyordum. Sonra merdivenden Hüsnü Bey indi, yanında genç Kadir. İkisinin de yüzü bembeyaz. Mualla Hanım koştu, ikisine sarıldı. Sonra gitti. Bir daha gelmedi.', 'saniye_mualla'],
      ['saniye', 'Üst katta oynayan üçüncü adamı sorma bana. Adını kırk bir yıldır ağzıma almadım. Bu tezgâhta değil.', 'saniye_mualla'],
      [N, 'Saniye Hanım zincirine dokunuyor, anahtarlar şıkırdıyor. En küçüğünü parmaklarının arasında tutuyor.', 'saniye_anahtar'],
      ['saniye', 'Anahtar bende. Kırk yıldır bende. Ama ben mahzene inmem evladım. Dizlerim inmez. Biri anahtarı istese veririm. Geri getirir. Ben defterime yazarım.', 'saniye_anahtar'],
      ['saniye', 'Geçen hafta istediler mi? İstediler. Kim istedi? Defterime bak derdim sana. Ama o sayfa bu sabah ıslandı. Çayımı döktüm.', 'saniye_anahtar'],
      [N, 'Şeker kâğıdını tezgâhın kenarına, kendinden uzağa itiyor. Defteri çekmeceye kilitliyor.'],
      [N, 'Merdivenden Kadir Baba’nın bir adamı iniyor: “Baba yukarıda seni istiyor. Rüstem’in odasında.”']],
      next: 'd7' },

    // ---------- Üst kat: Rüstem ----------
    d7: { set: 'gazino_ust', on: ['kadir', 'rustem'], lines: [
      [N, 'Üst kattaki odada lamba sallanıyor. Çuhadaki deste Tahsin’in gece hizaladığı gibi duruyor.'],
      [N, 'Duvardaki eski fotoğrafa bu sabah güneş vuruyor.'],
      [N, 'Rüstem pencerenin önündeki sandalyede, kapıda iki adam. Kadir Baba kumar masasının başında, sırtı pencereye. Bu odada iki kapı var: biri kapı, öbürü yeğeni.'],
      [N, 'Rüstem’in saati çuhanın üstünde tik tak ediyor. Odadaki tek konuşkan şey o.'],
      ['kadir', 'Konuşmuyor. Sabahtan beri tek kelime. Bana bakmıyor. Sana bakar belki. Siz ikiniz bu yokuşta top oynardınız. Kaybedince kuralları değiştirirdi. Şimdi kural yok. Bakalım ne değiştirecek.'],
      [N, 'Rüstem başını kaldırıyor, gözlerinin altı mor. Gece silah çeken adam değil bu. Silahı alındığından beri uyumamış bir çocuk.'],
      ['rustem', 'Kuzum. Ambarı ben yakmadım. Duydun mu? Ben yalnızca kâğıda imza attım. Şahit diye. Para verdiler. Bir yangın için imza atmadım.'],
      ['rustem', 'Bir adam var. Söylersem beni yakarlar. Söylemezsem dayım yakar. Hangisi daha sıcak, bilmiyorum.'],
      [N, 'Kadir Baba cevizini bir kere döndürüyor. Rüstem’in omuzları o sesle iniyor.'],
      [N, 'Rüstem’in gözü duvardaki fotoğrafa, arka masadaki genç Kadir’e gidiyor. Sonra dayısına, sonra yere.'],
      ['rustem', 'O adam dayımı tanıyor. Çok eskiden. Dayım da onu tanır. Yüzünden. Babasının yüzünden.'],
      [N, 'Kadir Baba’nın cevizleri duruyor. Bu sabah ilk kez. Ne yapıyorsun?']],
      ipucu: 'Rüstem’in korkusu ikiye bölünmüş: biri dayısından, biri adını veremediği adamdan. Hangisini hafiflettiğin, ağzından neyin çıkacağını belirler.',
      choices: [
        { t: '“Baba, bizi yalnız bırak. Beş dakika.”', to: 'd7r', set: 'rustem_yalniz', guven: { kadir: -1 } },
        { t: 'Cebinden bir nane şekeri çıkar, çuhanın üstünden Rüstem’e kaydır', to: 'd7r', set: 'rustem_seker', guven: { leyla: +1 } },
        { t: '“Baba, onu Şahin Reis’e teslim et. Yedi gün onların gözünde dursun.”', to: 'd7r', set: 'rustem_teslim', guven: { sahin: +1, kadir: -1 } }] },

    d7r: { set: 'gazino_ust', on: ['rustem', 'kadir'], lines: [
      [N, 'Kadir Baba sana uzun uzun bakıp kalkıyor, adamlarına işaret ediyor, kapı kapanıyor. Ayak sesleri merdivenin başında duruyor. Uzağa gitmiyorlar.', 'rustem_yalniz'],
      ['rustem', 'Ambarın zemininde bir kasa var kuzum. Demir. İki anahtarla açılıyor: dayımın ambar anahtarı, bir de Şahin Reis’inki. Bir hafta önce bir gece dayımın anahtarını halkasından ben aldım, sabaha yerine taktım. Şahin Reis’inkini Tahsin kardeşinin çekmecesinden aldı. O gece açtık.', 'rustem_yalniz'],
      ['rustem', 'Barış gecesi anahtarı yine ben aldım, bu sefer geri koyamadım. Dayım halkadaki boşluğu o gece gördü, sen de gördün.', 'rustem_yalniz'],
      ['rustem', 'İçinde kâğıtlar vardı. Eski. Tahsin okudu, yüzü değişti, cebine koydu. Bana göstermedi. Ondan sonra o adam beni bir daha aramadı. Tahsin’i aradı.', 'rustem_yalniz'],
      [N, 'Nane şekerini çuhada kaydırıyorsun. Rüstem yorgun yorgun gülüyor, şekeri ağzına atıyor. Bu sefer çatırdatmıyor, emiyor.', 'rustem_seker'],
      ['rustem', 'Küçükken sen bana leblebi verirdin, ben sana nane şekeri. Sonra büyüdük. Sonra bölündük. Kuzum. Beyaz vapurun sahibi. O. Adını sen bul. Ben söyleyemem.', 'rustem_seker'],
      [N, 'Kadir Baba yüzünü pencereye çeviriyor. Denizin ortasında beyaz bir nokta. Cevizlerini cebine koyuyor.', 'rustem_seker'],
      [N, 'Kadir Baba kalkıyor. “Kendi kanımı karşı tarafa vermek. Yirmi yılda bunu kimse benden istemedi.” Ama telefonu kaldırıp Şahin Reis’in numarasını ezberden çeviriyor.', 'rustem_teslim'],
      [N, 'Rüstem sana bakıyor. Gözünde öfke değil şaşkınlık. “Kuzum” diyor sadece.', 'rustem_teslim'],
      [N, 'Telefonun öbür ucunda Şahin Reis bir şey söylüyor, Kadir Baba dinliyor. “Akşam” diyor, “akşam adamların gelsin, alsın. Bu gece benim çatımın altında kalsın. Son gece.”', 'rustem_teslim'],
      [N, 'Kadir Baba saati yeğeninin önüne koyuyor. Rüstem bakmıyor. Saat tik tak ediyor.'],
      [N, 'Pencereden bakıyorsun. Beyaz vapur denizin ortasında durmuş. Ne gidiyor ne geliyor. Bekliyor.']],
      next: 'd8' },

    // ---------- Gazino: Ferit'in ziyareti ----------
    d8: { set: 'gazino', on: ['ferit', 'leyla', 'nejat'], lines: [
      [N, 'Öğleden sonra. Masalar yine ters, yalnızca ortadaki masa kurulu. Kadir Baba istedi: yedi gün kimse dokunmayacak.'],
      [N, 'Leyla sahnenin önündeki masada, saçları ıslak, ceketin hâlâ omzunda. Babasına haber yollamış: gazinoda kalıyorum, kefilim.', 'ceket_leylada'],
      [N, 'Leyla sahnenin önündeki masada, saçları ıslak. Babasına “gazinoda kalıyorum” diye haber yollamış. Kimse neden diye soramamış.', '!ceket_leylada'],
      [N, 'Cevdet sabahtan beri tek kelime etmedi. Tünekte tek ayak üstünde, gözü kapıda.'],
      [N, 'Gece Cevdet sana yol göstermişti. Şimdi seni görünce başını yana yatırıyor. Tanıyor.', 'cevdet_rehber'],
      [N, 'Gece Leyla omuzlarına çıkmıştı. Şimdi aranızda bir masa var ve masa çok geniş geliyor.', 'leyla_cikti'],
      [N, 'Kapı açılıyor, Nejat bir adım geri kaçıyor. Krem takımıyla, elinde beyaz bir buketle Ferit giriyor.'],
      ['ferit', 'Nejat Bey. Yine geldim. Bu sefer ziyaretçi olarak değil, komşu olarak. Ambar yanınca komşu olduk.'],
      [N, 'Nejat sararıyor. Geçen salı bu adama gazinoyu gezdirmişti. İkisi de hatırlıyor, ikisi de hatırlamıyormuş gibi yapıyor.'],
      [N, 'Ferit buketi Leyla’nın masasına bırakıyor. Leyla dokunmuyor. Ferit onun değil, senin karşına oturuyor.'],
      ['ferit', 'Size bir şey önereyim. Yedi gün. Yedi gün boyunca iki aile sizi suçlu sanacak. Ben sanmıyorum. Bende iş var. Vapurlarımda, iskelelerimde. Okuma bilen, susmayı bilen birine.'],
      [N, 'Bir peçeteyi hızlı parmaklarla katlıyor: bir kayık. Senin önüne, masanın ortasına koyuyor.'],
      ['ferit', 'Kadir Bey sizi iskelede buldu, değil mi? Ayakkabı sandığının başında. Ben de babamı iskelede kaybettim. İskele insanları birbirini tanır.'],
      [N, 'Leyla buketten bir çiçek koparıp yapraklarını ikişer ikişer yoluyor. Ferit’e değil sana bakıyor.'],
      [N, 'Nejat iki kahve getiriyor. Ferit’inkini koyarken fincan tabakta tınlıyor. Nejat köpekten kaçar gibi geri çekiliyor.'],
      [N, 'Ferit kahvesine şeker atmıyor. Kesme şekeri kâğıdıyla birlikte cebine koyuyor. Hiç düşünmeden; yıllardır yapıyor gibi.'],
      [N, 'Kâğıt kayık önünde. Ne yapıyorsun?']],
      ipucu: 'Bir teklif bazen bir sorudur: senin fiyatın ne? Kayığı nasıl karşıladığın, bu adamın sana bundan sonra hangi kapıdan geleceğini belirler.',
      choices: [
        { t: 'Kayığı al, cebine koy: “Düşüneyim Ferit Bey.”', to: 'd8r', set: 'ferit_kayik', guven: { kadir: -1 } },
        { t: 'Kayığı parmağınla ezip düzle: “Benim işim var. Kadir Baba’nın yanında.”', to: 'd8r', set: 'ferit_ret', guven: { kadir: +1 } },
        { t: 'Leyla’ya dön: “Akşam yemeğe çıkalım mı? Sen ve ben. Karşı kıyıda.”', to: 'd8r', set: 'ferit_leyla', guven: { leyla: +1 } }] },

    d8r: { set: 'gazino', on: ['ferit', 'leyla'], lines: [
      [N, 'Kayığı cebine koyuyorsun. Ferit başını eğiyor; malı ilk kez müşterinin eline geçen satıcı gibi.', 'ferit_kayik'],
      ['ferit', 'Düşünün. Düşünmek bedava. Benim vapurlarımda bile.', 'ferit_kayik'],
      [N, 'Leyla’nın çiçeği yapraksız kalıyor. Sana bir şey demiyor. Demiyor ya, o da bir şey.', 'ferit_kayik'],
      [N, 'Kayığı tek parmakla ezip düzlüyorsun. Ferit’in gülümsemesi kımıldamıyor.', 'ferit_ret'],
      ['ferit', 'Sadakat. Kadir Bey şanslı. Babamın da böyle bir sağ kolu olsaydı, belki kırk bir yıl önce bir masadan kalkmazdı.', 'ferit_ret'],
      [N, 'Kırk bir yıl. Bu sayıyı bu sabah ikinci kez duyuyorsun. Önce Saniye Hanım’dan, şimdi bu adamdan.', 'ferit_ret'],
      [N, 'Leyla çiçeği bırakıp Ferit’in önünde açık açık gülüyor. “Karşı kıyıda mı? Senin semtinde mi, benimkinde mi?”', 'ferit_leyla'],
      ['ferit', 'Karşı kıyıda iyi bir balıkçı bilirim. Benim vapurlarım götürür. Bedava.', 'ferit_leyla'],
      ['leyla', 'Yürürüz Ferit. Biz yokuş insanıyız. Vapura binmeyiz.', 'ferit_leyla'],
      [N, 'Ferit ilk kez bir hesabı kaçırmış gibi. Kayığı alıp cebine koyuyor, kalkıyor.', 'ferit_leyla'],
      [N, 'Çıkarken Cevdet’in kafesinin önünde duruyor, parmağını telden uzatıyor. Cevdet gagasını uzatıyor; ısırmak için değil, tanımak için.'],
      [N, 'Sonra geri çekilip tüylerini kabartıyor ve kırk yıldır kimsenin duymadığı bir kelimeyi Ferit’in yüzüne söylüyor: “Cemil.”'],
      [N, 'Ferit’in parmağı telde donuyor. Sonra gülüyor: “Kuşlar. Ne duyarlarsa.” Çıkıp gidiyor.'],
      [N, 'Leyla kafese bakıyor, Nejat kafese bakıyor. Vestiyerde Saniye Hanım’ın fincanı tabağına çarpıp tınlıyor.']],
      next: 'd9' },

    // ---------- Gece: Kadir Baba ----------
    d9: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Gece. Salonda tek lamba yanıyor. Kapıda biri Kadir Baba’nın, biri Şahin Reis’in iki adam sırt sırta sigara içiyor.'],
      [N, 'Leyla üst katta misafir odasında, Nejat mutfakta tezgâhta uyuyor, Rüstem en üst katta kilitli odada. Gazino hiç bu kadar kalabalık ve sessiz olmamıştı.'],
      [N, 'Kadir Baba Rüstem’i teslime razı olmuştu ama akşam adamlar gelmedi. Şahin Reis haber yolladı: yarın sabah. Bir gece daha.', 'rustem_teslim'],
      [N, 'Pencereden yangın yerinde ince bir duman tütüyor. Ambar artık bina değil, yara.'],
      [N, 'Kadir Baba ortadaki masada, önünde yarım K’li senet. Cevizler masada yan yana uyuyor.'],
      ['kadir', 'Otur {evlat}.'],
      [N, 'Karşısına oturuyorsun. On iki yılda kaç kere karşısına oturdun? Belki iki.'],
      ['kadir', 'Bugün o adam geldi. Ferit. Yüzüne baktım. Bir yüzü hatırladım. Kırk bir yıl önce bu salonda, üst katta, yeşil çuhanın başında oturan bir yüz.'],
      ['kadir', 'Yaşlanınca insan yüzleri karıştırır derler. Ben karıştırmam. Ben yüz unutmam. Ama bazen unutmak isterim.'],
      [N, 'Kadir Baba kalemi alıp noktayı koyacak gibi oluyor. Koymuyor.'],
      ['kadir', 'Bugün kimi gördün, kimi duydun? Bana söyleyeceğin bir şey var mı? Yalan söyleme demiştim. Söylemiyorsan da söyle; söylemediğini bileyim.'],
      [N, 'Tahsin’in zarfı hâlâ cebinde. Bu gece daha ağır.', 'tahsin_oyun'],
      [N, 'Tahsin’in zarfını geri itmiştin. Kadir Baba bilmiyor.', 'tahsin_ret'],
      [N, 'Kapıdaki adamlardan ikisi birden alçak sesle gülüyor. Yirmi yıldır birbirine gülmemiş iki adamın şaşkın gülüşü. Kadir Baba dinliyor.'],
      ['kadir', 'Duyuyor musun? Benim adamımla Şahin’in adamı. Bir gecede güldüler. Yirmi yıl, bir gece. İnsan bazen neyi kaybettiğini başkasının gülüşünden öğrenir.'],
      [N, 'Kadir Baba’nın yüzü lambanın altında. Yetmiş bir yaş bu gece ilk kez kendi yaşı gibi. Ne diyorsun?']],
      ipucu: 'Kadir Baba yalnızca bir şey bilmek istiyor: sen hâlâ onun gözü müsün? Ona verdiğin isim ya bir yükü onunla paylaşır ya onu yükten korur.',
      choices: [
        { t: '“Tahsin bana yangında ‘Ben yakmadım’ dedi Baba. İnandım.”', to: 'd9r', set: 'kadire_tahsin', guven: { kadir: +1 } },
        { t: '“Söyleyecek bir şeyim yok Baba. Henüz.”', to: 'd9r', set: 'kadire_sus', guven: { kadir: -1 } },
        { t: '“Ferit’in babası kim Baba? Cevdet bugün ona Cemil dedi.”', to: 'd9r', set: 'kadire_ferit', guven: { kadir: +1, sahin: +1 } }] },

    d9r: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba susuyor. “Tahsin kırk yıldır hesap tutar. Hesabında olmayan bir şeyden korkar. Korkuyorsa hesap onun değildir.”', 'kadire_tahsin'],
      [N, 'Kadir Baba başını sallıyor. “Henüz. İyi kelime. Ben de bu kelimeyle yirmi yıl yaşadım.” Cevizin birini cebine koyup öbürünü senin önüne bırakıyor.', 'kadire_sus'],
      [N, 'Kadir Baba’nın yüzünden kırk bir yıl, bir masa, bir kâğıt geçiyor. Elini yumruk yapıp yavaşça açıyor.', 'kadire_ferit'],
      ['kadir', 'Cemil. Kara Cemil. O kuş kırk bir yıldır bu adı unutmamış demek. Ben unuttum sanıyordum. Yarın {evlat}. Yarın anlatırım. Bu gece değil.', 'kadire_ferit'],
      [N, 'Kadir Baba paltosunu alıyor. Kapıda durup salona, avizeye, kafese bakıyor.'],
      ['kadir', 'Yatmadan Rüstem’e bir bak. Kapısının önünde iki adam var ama ben senin gözüne güvenirim. Gece iyi uyu. Yedi günün biri bitti.'],
      [N, 'Kadir Baba çıkıyor. Araba motoru, çakıllar, sonra sessizlik.'],
      [N, 'Merdiveni çıkıyorsun. Leyla’nın kapısının altından ışık sızıyor. Bir an duruyorsun. İçeride bir sayfa çevriliyor. Geçip gidiyorsun.'],
      [N, 'Koridorun sonunda Rüstem’in kapısı, önünde iki sandalye, iki adam. İkisi de uyuyor. Biri horluyor. Nöbetin en sadık hâli.'],
      [N, 'Kapı kilitli. Anahtarı adamın cebinden usulca alıyorsun. Kıpırdamıyor bile. Açıyorsun.']],
      next: 'd10' },

    // ---------- Bölüm sonu ----------
    d10: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], son: true, delil: 'isaretli_kart', lines: [
      [N, 'Oda boş.'],
      [N, 'Pencere açık, perde rüzgârda uçuşuyor. Pervazda çamurlu tek bir ayakkabı izi. Aşağıda yağmur borusu, arka sokak.'],
      [N, 'Yatak bozulmamış. Sandalye pencereye çekilmiş. Bütün gece denize bakmış, sonra bir şey görmüş. Ya da biri ona bir şey göstermiş.'],
      [N, 'Yeşil çuhanın üstünde, destenin yanında, yüzü yukarı tek bir kâğıt.'],
      [N, 'Maça kızı. Eski, solmuş, kenarları kararmış, ateşe tutulup son anda çekilmiş gibi. Sağ alt köşesinde tırnakla açılmış küçük, keskin bir çentik.'],
      [N, 'Çeviriyorsun. Arkasında düzgün, yabancı bir el yazısı: “Kırk bir yıl. Hesap ortada.”'],
      [N, 'Merdivenden ağır, tanıdık adımlar. Kadir Baba arabayı yarı yoldan döndürmüş. Kapıda duruyor.'],
      [N, 'Kadir Baba Cemil adını yarın anlatacaktı. Ama yarın beklemedi.', 'kadire_ferit'],
      [N, 'Kadir Baba ne açık pencereye bakıyor ne boş yatağa. Elindeki kâğıda bakıyor.'],
      [N, 'Cebindeki ceviz yere düşüyor, yuvarlanıyor, masanın ayağına çarpıp duruyor.'],
      ['kadir', 'Bu kâğıdı ben işaretledim. Kırk bir yıl önce. Bu masada.'],
      [N, 'Dışarıda, karanlık denizin ortasında beyaz bir vapurun ışıkları yanıp sönüyor: bir, iki, üç. Sonra karanlık.']],
      gelecek: 'Gelecek bölümde: Kadir Baba kırk bir yıl önceki kâğıt oyununu anlatmaya başlıyor ve yarıda kesiyor; Saniye Hanım’ın defterinde bir sayfa eksik, Leyla’yla boş sahnede Mualla Hanım’ın şarkısı çalıyor. Rüstem nerede ve kâğıdı çuhaya kim bıraktı?' }
  }
};
