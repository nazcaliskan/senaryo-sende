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
      [N, 'Bir bina yanarken insanlar gerçek yüzlerini gösterir. Bu sabah iskelede iki ailenin bütün yüzleri alevin ışığında, makyajsız ve savunmasız.'],
      [N, 'Ve bu kalabalığın içinde biri, gülümsememek için dudağını ısırıyor.'],
      [N, 'Yokuşu nasıl indiğini hatırlamıyorsun; ayakların taşları kendi kendine buluyor. Arkanda koşan adımlar, önünde kıvılcımlar, ağzında külün tadı var.'],
      [N, 'Eski Ambar’ın çatısı bir kor yatağına dönmüş. Demir pencerelerin ardında alev bir oraya bir buraya yürüyor, içeride biri dolaşıyormuş gibi; duman ağır ağır denize doğru yatıyor.'],
      [N, 'Sıcak, iskelenin ortasından bile yüzünü yakıyor. Tahtaların arasındaki eski katran eriyor ve kokusu genzine doluyor.'],
      [N, 'İtfaiyenin sireni yokuşun başında ötüyor ama araba aşağı inemiyor; sokak dar ve iki ailenin arabaları yolu tıkamış. Kimse kendi arabasını önce çekmek istemiyor, çünkü bu semtte önce çekilen, yenilmiş sayılır; yangında bile.'],
      [N, 'Kadir Baba’nın yaşlı şoförü Hilmi soluk soluğa yanına geliyor, koltuğunun altında bir dosya. Kenarları is içinde ama kendisi sapasağlam.', 'sozlesme_yerinde'],
      ['kadir', 'Hilmi’yi yarım saat önce yolladım. Dosyayı aldı, çıktı. Kapıdan çıkarken iskelede bir vapur ışığı görmüş. Sonra arkasında bir şey parlamış.', 'sozlesme_yerinde'],
      [N, 'Sözleşme ceketinin iç cebinde. Dosya yanmadı, sen de yanmadın; ama bir saat önce o masanın başındaydın ve bu düşünce enseni ürpertiyor.', 'sozlesme_sende'],
      [N, 'Leyla elini paltosunun önüne bastırıyor; sözleşme orada, kalbinin üstünde. Yangına bakarken parmakları kâğıdı sıkıyor.', 'sozlesme_leylada'],
      [N, 'İskelenin ucundaki eski çeşmenin başında iki aileden adamlar birbirine bakıyor. Bir kova var ve iki el ona uzanmış; kimse önce bırakmıyor, bina yanarken bile.'],
      [N, 'Leyla yanından fırlayıp ambarın kapısına koşuyor. Sesi alevlerin uğultusunun üstüne çıkıyor.'],
      ['leyla', 'Lamba! Lambanın fitilini ben açtım! Ben açtım, kapatmadım!'],
      ['sahin', 'Leyla!'],
      [N, 'Şahin Reis’in sesi ilk kez çatlıyor. Kızına doğru bir adım atıyor ve yaşlı dizleri ıslak tahtada kayıyor.'],
      [N, 'Ambarın yan kapısı aralık; içeriden yalnızca duman çıkıyor, alev henüz oraya varmamış. Eşiğin dibinde cam gibi bir şey parlıyor.'],
      [N, 'Kova çeşmenin başında iki elin arasında asılı duruyor, Leyla kapıya on adım uzakta. Ne yapacaksın?']],
      ipucu: 'Yangın herkese aynı anda bir şey sorar: neyi kurtaracaksın? Bir zincir mi, bir iz mi, bir insan mı? Seçtiğin şey, kimin seni yanında hatırlayacağını belirler.',
      choices: [
        { t: 'Kovayı iki elin arasından al, iki ailenin adamlarını tek sıraya diz', to: 'd1r', set: 'kova_zinciri', guven: { sahin: +1 } },
        { t: 'Islak bir çuvalı başına geçir, ambarın yan kapısına koş', to: 'd1r', set: 'ambara_girdi', delil: 'yag_sisesi', guven: { kadir: +1 } },
        { t: 'Leyla’nın peşinden koş, belinden yakala, geri çek', to: 'd1r', set: 'leylayi_tuttu', guven: { leyla: +1 } }] },

    d1r: { set: 'iskele', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kovayı alıyorsun ve iki adam da şaşkınlıktan bırakıyor. “Sıraya” diyorsun; bir Kadir Baba’nın adamı, bir Şahin Reis’in, bir yokuşun, bir iskelenin, ve kova elden ele geçmeye başlıyor.', 'kova_zinciri'],
      [N, 'Zincir uzayıp çeşmeden kapıya kadar on dört ele varıyor. Kimse kimin elinden aldığına bakmıyor; yirmi yıldır birbirine selam vermeyen adamlar aynı kovanın sapını tutuyor.', 'kova_zinciri'],
      [N, 'Şahin Reis zincirin sonunda, paltosunun kolları sırılsıklam. Bir kovayı kendisi alıp kendisi atıyor ve gözünün ucuyla sana bir kere bakıyor.', 'kova_zinciri'],
      [N, 'Islak ve ağır çuval başında, yan kapıdan içeri dalıyorsun. Duman gözlerini kapatıyor, elini yere, eşikteki parıltıya uzatıyorsun.', 'ambara_girdi'],
      [N, 'Bir şişe bu; yarısı erimiş, ağzı simsiyah bir bezle tıkanmış. Etiketin yanmamış köşesinde mavi harfler okunuyor: YAKAMOZ.', 'ambara_girdi'],
      [N, 'Şişeyi kapıp geri çıkıyorsun ve arkanda tavandan bir kiriş düşüyor. Kadir Baba çuvalı başından çekip alıyor, önce yüzüne, sonra elindeki şişeye bakıyor; hiçbir şey demiyor, ama elleri titriyor.', 'ambara_girdi'],
      [N, 'Leyla’yı kapının beş adım önünde yakalayıp kolunu beline doluyor ve geri çekiyorsun. Bir an çırpınıyor, sonra bütün ağırlığını sana bırakıyor.', 'leylayi_tuttu'],
      ['leyla', 'Bırak beni. Bırakma. Hayır, bırakma.', 'leylayi_tuttu'],
      [N, 'Şahin Reis yetişip kızını kolundan alıyor. Sonra iskeledeki herkesin gördüğü bir şey yapıyor: elini bir saniyeliğine senin omzuna koyuyor, sonra çekiyor.', 'leylayi_tuttu'],
      [N, 'Sonunda itfaiye yokuştan inebiliyor; Kadir Baba kendi arabasını çektirmiş, ardından Şahin Reis de. İki araba aynı anda yol veriyor; bunu kimse fark etmiyor, bir sen ediyorsun.'],
      [N, 'Hortumlar açılıyor ve su alevin üstüne çarpıp buhara dönüyor. Bir süre hiçbir şey görünmüyor; yalnızca beyaz bir duvar ve içinde bağıran sesler.'],
      [N, 'Sonra çatı çöküyor; ağır, yavaş, bir insanın dizlerinin üstüne çöküşü gibi. Kıvılcımlar son bir kez yükselip denize yağıyor.'],
      [N, 'Yangın bitmiyor ama yenildiğini anlıyor ve duvarların içinde homurdanarak sönüyor. Geriye taş duvarlar, kararmış demir ve bir de kül kokusu kalıyor.'],
      [N, 'Leyla iskelenin tahtalarına oturmuş, ayakkabıları yine elinde. Yüzü isli, gözleri kuru; ağlamıyor, çünkü kül insanı ağlamaktan daha çok susturur.'],
      [N, 'Ve sisin içinden, denizden bir düdük sesi geliyor; uzun ve tek. Sabah ezanından önce duyduğun düdüğün ta kendisi.']],
      next: 'd2' },

    // ---------- İskele: Komiser ve vapur ----------
    d2: { set: 'iskele', mood: 'safak', on: ['halit', 'ferit', 'leyla', 'sahin', 'kadir'], lines: [
      [N, 'Önce yokuştan yürüyerek bir adam iniyor; yaşlı, kambur, başında eski bir fötr şapka. Kulağının arkasında bir kurşun kalem, elinde bir termos var.'],
      [N, 'Komiser Halit, semtin en eski polisi. Emekliliğine bir yıl kalmış ve bütün semt bilir, bir yıldır her sabah “bu son kışım” der; kış ise bir türlü bitmez.'],
      ['halit', 'Kadir Bey. Şahin Bey. Yirmi yıl önce de bu iskelede sabahlamıştık. O zaman ben gençtim, siz kızgındınız. Şimdi ben yaşlıyım. Siz hâlâ kızgın mısınız?'],
      [N, 'İki reis de cevap vermiyor. Komiser termosunun kapağına çay doldurup Leyla’ya uzatıyor, Leyla alıyor ve iki eliyle bardağa sarılıyor.'],
      [N, 'Sonra Komiser cebinden küçük, kareli bir not defteri çıkarıp kalemi kulağının arkasından alıyor ve ucunu diliyle ıslatıyor; eski usul, yavaş, sabırlı.'],
      ['halit', 'Ambarın sahibi kim? Kâğıtta kim yazıyor? Sormam gerek. Sigortası varsa, sigortacı soracak. Ben sigortacıdan önce sormayı severim.'],
      [N, 'Kimse cevap vermiyor. Kadir Baba cevizini, Şahin Reis yüzüğünü çeviriyor, Tahsin gözlüğünü siliyor; üç adam, üç alışkanlık ve tek bir ortak susma.'],
      [N, 'Yirmi yıldır bu soruya kimse cevap vermedi. Ve tam o sırada sis açılıyor.'],
      [N, 'Beyaz bir vapur beliriyor; küçük, eski ama pırıl pırıl, bacasında mavi bir dümen resmi, pruvasında altın yaldızlı harfler: BEYAZ KÖRFEZ. Yavaşça yanaşıyor, yangından yüz adım ötedeki semtin asıl iskelesine.'],
      [N, 'Halat atılıyor ve bir adam iniyor; kırklarında, uzun boylu, krem rengi takım elbiseli. Bu sabahın külünün içinde üstü başı temiz olan tek kişi o; ya çok şanslı ya çok dikkatli.'],
      [N, 'Elinde bir gazete var. Yürürken gazetenin köşesini koparıp parmaklarının arasında katlıyor ve iskeleye vardığında elinde kâğıttan küçük bir kayık oluyor.'],
      ['ferit', 'Geçmiş olsun. Ferit. Körfez Vapurları’ndan. Bir de Mavi Körfez’den. Kâğıtta bu ambarın sahibi benim. Ne yazık ki.'],
      [N, 'İskelede bir rüzgâr esiyor ama kimse kıpırdamıyor. İki reisin adamları aynı anda ellerini ceketlerine götürüyor, Komiser de kalemini deftere değdirip bekliyor.'],
      [N, 'Ferit kâğıttan kayığı iskelenin kenarından suya bırakıyor. Kayık bir an duruyor, sonra külün ve köpüğün arasında sürüklenmeye başlıyor.'],
      [N, 'Leyla başını kaldırıyor, çay bardağı elinde donuyor. Yüzündeki isin altında bir şey değişiyor.'],
      ['leyla', 'Ferit?'],
      ['ferit', 'Leyla. Floransa’dan beri. Atölyenin kapısını yine kilitlemeyi unutuyor musun?'],
      [N, 'Leyla cevap vermiyor. Ferit gülümseyip sana dönüyor ve elini uzatıyor; eli temiz, sıcak, tırnakları kesik, bu sabah hiçbir şeye dokunmadığı belli.'],
      ['ferit', 'Siz de Kadir Bey’in sağ kolu olmalısınız. Sizi çok anlatırlar. Okuma bilen ayakkabı boyacısı. Hikâyeyi severim.'],
      [N, 'Eli havada, Leyla’nın gözü sende, Komiser’in kalemi kâğıtta. Ne yapacaksın?']],
      ipucu: 'Bir yabancıyla ilk el sıkışma ya bir kapı açar ya bir çizgi çeker. Kimin önünde, ne kadar yüksek sesle çizgi çektiğin, bu adamın sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Elini sık, bırakma: “Bu saatte bu iskeleye vapur uğramaz Ferit Bey.”', to: 'd2r', set: 'ferite_soru', guven: { sahin: +1 } },
        { t: 'Eli görmezden gel; Leyla’nın yanına geçip ikisinin arasında dur', to: 'd2r', set: 'ferit_kiskanc', guven: { leyla: +1 } },
        { t: 'Komiser’e dön: “Bu adamın vapuru yangın başlarken iskeledeydi. Yazın.”', to: 'd2r', set: 'ferit_polise', guven: { kadir: +1, sahin: -1 } }] },

    d2r: { set: 'iskele', mood: 'safak', on: ['halit', 'ferit', 'leyla'], lines: [
      [N, 'Elini sıkıyorsun ve bırakmıyorsun. Ferit’in gülümsemesi yerinde, ama gözlerinin kenarında küçük bir şey kıpırdıyor, bir hesap makinesinin tuşu gibi.', 'ferite_soru'],
      ['ferit', 'Uğramaz. Haklısınız. Kaptanım yangını açıktan görmüş, yaklaştı. Düdük çaldı, kimse yoktu. Sonra korktu, uzaklaştı. Kaptanlar ateşten korkar. Tahtadan gemiler yüzünden.', 'ferite_soru'],
      [N, 'Ferit elini nazikçe çekip parmaklarını mendiline siliyor, sanki elinde senden bir şey kalmış gibi.', 'ferite_soru'],
      [N, 'Elini sıkmıyorsun; Leyla’nın yanına geçip omzunu onun omzunun önüne koyuyorsun. Ferit’in eli havada bir süre daha kalıyor, sonra ceketinin cebine çekiliyor.', 'ferit_kiskanc'],
      ['ferit', 'Anlıyorum. Kimse bu sabah kimseye güvenmiyor. Leyla, arkadaşın seni korumayı seviyor. Floransa’da senin de böyle biri olsaydı...', 'ferit_kiskanc'],
      ['leyla', 'Floransa’da benim kimseye ihtiyacım yoktu Ferit. Hâlâ yok.', 'ferit_kiskanc'],
      [N, 'Leyla bunu söylerken senin ceketinin koluna tutunmuş ve bunu fark etmiyor. Ferit ise ediyor.', 'ferit_kiskanc'],
      [N, 'Komiser kalemini kâğıttan kaldırmadan “Yazdım” diyor, “yazmak ucuz, kanıtlamak pahalı.” Ferit sana bakıyor; gülümsemesi hiç bozulmuyor ama gözleri artık gülmüyor.', 'ferit_polise'],
      ['ferit', 'Yazsınlar. Kaptanım yangını görüp yaklaştı, düdük çaldı, kimseyi göremeyince uzaklaştı. Seyir defteri gemide. Ne zaman isterseniz.', 'ferit_polise'],
      [N, 'Şahin Reis kaşlarını çatıyor; iskelede, polisin önünde bir adamın adı yüksek sesle söylenmez, racon budur ve sen raconu bozdun. Kadir Baba ise cevizini bir kere döndürüyor; memnun.', 'ferit_polise'],
      [N, 'Komiser defterini kapatıp ambarın kararmış duvarına, sonra iki reise bakıyor.'],
      ['halit', 'Bir haftaya kadar itfaiyenin raporu çıkar. O zamana kadar o duvarların içine kimse girmesin. Kimse dediysem, hiç kimse.'],
      ['ferit', 'Mülk benim Komiserim. Kimse girmeyecek. Söz.'],
      [N, 'Ferit bunu söylerken Kadir Baba’ya uzun uzun bakıyor ve Kadir Baba bakışı karşılıyor, cevizler avucunda hareketsiz. Ferit’in yüzünde bir şey arıyor gibi; bir yüz, çok eski bir yüz.'],
      [N, 'Sonra Ferit şapkasını hafifçe kaldırıp vapuruna dönüyor. Güvertede durup bir kâğıttan kayık daha katlıyor, ama bu sefer suya atmıyor, cebine koyuyor.']],
      next: 'd3' },

    // ---------- İskele: mühlet ----------
    d3: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'tahsin', 'rustem'], lines: [
      [N, 'Vapur uzaklaşıyor ve iskele yeniden iki aileye kalıyor; bir de küle.'],
      [N, 'Tahsin bir direğe yaslanmış, gözlüğünü çıkarmış elinde tutuyor. Yangına bakıyor ama sanki bir kâğıda, yanlış toplanmış bir sütuna bakıyor.'],
      [N, 'Rüstem Kadir Baba’nın iki adamının arasında duruyor; bileğindeki saat yok, cebinde. Yüzü isten değil, korkudan simsiyah.'],
      [N, 'Rüstem’in bileğini iskelede sen tutmuştun. Şimdi o bileğe, sonra sana bakıyor; kızgın değil, yalnızca yorgun.', 'rustemi_tuttu'],
      [N, 'Rüstem’in adını gece Kadir Baba’ya sen vermiştin ve Kadir Baba şimdi yeğeninin arkasında duruyor. Kanıt istemişti; kanıt şimdi kül mü oldu?', 'kadire_rustem'],
      [N, 'Şahin Reis paltosunun iç cebinden lacivert mendili çıkarıyor. Düğümü çözmüyor, yalnızca avucunda tartıyor.'],
      ['sahin', 'Racon der ki hırsız ezana kadar bulunur. Ezan okundu. Ama ezanın ortasında Allah bir ambar yaktı. Allah’ın işine racon karışmaz.'],
      ['sahin', 'Yedi gün. Yedi gün sonra, aynı saatte, aynı masada, ezan okunurken. Ya hırsız masada olur ya Kadir’in sağ kolu. Arası yok.'],
      ['kadir', 'Yedi gün. Kabul. Ama benim çocuğum bu yedi gün kimsenin evinde misafir olmaz. Yakamoz’da kalır. Ne senin ne benim; arada.'],
      ['sahin', 'Arada kalsın. Gözüm üstünde olacak.'],
      ['kadir', 'Benim de.'],
      [N, 'İki reis birbirine bakıyor; yirmi yıldır ilk kez aynı şeye gözünü dikmiş iki adam. O şey de sensin.'],
      ['sahin', 'Tespih yedi gün bir yerde durmalı. Hırsızın eli değmeyecek bir yerde. Kadir, sen söyle. Senin sağ kolun söylesin.'],
      [N, 'Şahin Reis mendili sana uzatıyor. Almıyorsun, yalnızca bakıyorsun; kadife yumuşak, düğüm sıkı. Yedi gün nerede dursun?']],
      ipucu: 'Bir emaneti nereye koyduğun, kime güvendiğini herkese söyler. Ve emanetin durduğu yer, yedi gün boyunca kimin kapısını çalacağını belirler.',
      choices: [
        { t: '“Vestiyerde, on bir numarada dursun. Saniye Hanım’ın defterine yazılsın.”', to: 'd3r', set: 'tespih_vestiyerde', guven: { kadir: +1 } },
        { t: '“Sizde dursun Reis. Şahit sizin şahidiniz.”', to: 'd3r', set: 'tespih_sahinde', guven: { sahin: +1 } },
        { t: '“Boynuma asın. Yedi gün benimle dursun. Kaybolursa beni alırsınız.”', to: 'd3r', set: 'tespih_boynunda', guven: { leyla: +1, sahin: -1 } }] },

    d3r: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'leyla'], lines: [
      [N, 'Şahin Reis bir an düşünüp başını sallıyor. “Saniye” diyor, “kırk bir yıldır bir askı karıştırmamış; karıştırırsa ben de karıştırırım.” Mendil gazinoya kadar yeniden cebine giriyor.', 'tespih_vestiyerde'],
      [N, 'Şahin Reis mendili iç cebine koyup göğsüne bir kere vuruyor. “Burada” diyor. “Kimse benim göğsüme el uzatmaz; yirmi yıldır uzatmadı.”', 'tespih_sahinde'],
      [N, 'İskelede bir uğultu yükseliyor. Şahin Reis düğümü çözüp tespihi kendi eliyle başından geçiriyor ve taneler göğsünde ılık ılık duruyor; “Racon bunu da bilir” diyor, “suçlanan şahidini boynunda taşır. Ama yedi gün sonra o boyun benim.”', 'tespih_boynunda'],
      [N, 'Leyla gözlerini senin boynundaki tespihten ayıramıyor. Dedesinin tespihi, kendi attığı düğümler, şimdi senin teninde.', 'tespih_boynunda'],
      [N, 'Kadir Baba cevizini sana uzatıyor. Öbür ceviz hâlâ sende mi, yoksa onda mı, bir an karıştırıyorsun; ikisi de aynı ağırlıkta.'],
      ['kadir', 'Yedi gün {evlat}. Bu yedi günde herkes sana yalan söyleyecek. Ben de söyleyeceğim belki. Sen bana söyleme.'],
      [N, 'Şahin Reis adamlarına işaret ediyor. Tahsin ağabeyinin arabasına binip kapıyı kendisi, sessizce kapatıyor; Kadir Baba da Rüstem’i omzundan tutup kendi arabasına yürütüyor.'],
      [N, 'Leyla babasının arabasının önünde duruyor ama binmiyor. Babası camı indirip bir şey söylüyor, sen duymuyorsun; Leyla başını iki yana sallıyor, cam yeniden kalkıyor ve araba gidiyor.'],
      [N, 'İskele boşalıyor, itfaiyeciler hortumlarını sarıyor. Komiser Halit ambarın kapısına bir ip gerip ucuna kendi mendilini bağlıyor; şeridi yok, ama bu sabah bir mendil de yetiyor.'],
      [N, 'Martılar yangın yerinin üstünde dönüyor ve denize yağan kül suyun üstünde gri bir zar oluşturuyor. Ferit’in kâğıttan kayığı o zarın içinde, hâlâ batmadan, inatla kıyıya doğru sürükleniyor.'],
      [N, 'Leyla sana dönüyor; yokuş yukarıda, gazino yokuşun başında, Leyla’nın ağzının kenarında is. Elini kaldırıp siliyor musun, silmiyor musun; o anı hiçbir zaman tam hatırlamayacaksın.']],
      next: 'd4' },

    // ---------- Yokuş: Leyla ----------
    d4: { set: 'sokak', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Bu gece bu yokuşu üçüncü kez çıkıyorsun ve gün ağarmış. Fırının önünde ilk simitler var; ekmek kokusu kül kokusunu bir köşede yeniyor, bir köşede yeniliyor.'],
      [N, 'Dün gece de bu yokuşu beraber çıkmıştınız ve ayakkabıları elindeydi; bu sabah da elinde. Aynı taşlar, ama bambaşka bir sessizlik.', 'yurudu'],
      [N, 'Leyla’nın kulağında iki küpe var; gece sen takmıştın. Güneş ikisini aynı anda yakalıyor.', 'kupe_takti'],
      [N, 'Leyla’nın kulağında tek küpe var; öbürü senin cebinde, ezandan sonra bir cevap karşılığında geri verilecek olan. Ezan geçti, cevap gelmedi.', 'leyla_davet'],
      [N, 'Gece “yine iki ayrı masadayız” demiştin ve Leyla şimdi yanında yürüyor. Masa yok; yalnızca bir yokuş var ve burada kimse kimseye taraf sormuyor.', 'leyla_veda'],
      [N, 'Önünüzden bir kedi geçiyor. Dün gece Leyla’nın mendil örttüğü yavru mu, bilmiyorsun, Leyla da bilmiyor; ikiniz de dönüp bakıyorsunuz.'],
      ['leyla', 'Fitili ben açtım. Daha iyi görelim diye. Sonra kapattım mı, hatırlamıyorum. Kâğıtlara bakıyordum, amcamın adına bakıyordum. Lambaya bakmıyordum.'],
      ['leyla', 'Bir lamba bütün bir ambarı yakar mı? Babam olsa yakar der. Babam her şeyin bir şeyi yaktığına inanır.'],
      [N, 'Sesi düz, ama ellerini nereye koyacağını bilemiyor. Bir cebine koyup çıkarıyor, sonra öbür cebine.'],
      [N, 'Paltosunun cebinden senin gümüş çakmağın çıkıyor. Leyla ona, sonra yanmış ambarın olduğu yöne bakıyor ve çakmağı hemen geri koyuyor, dokunduğu şey yakıyormuş gibi.', 'cakmak_leylada'],
      ['leyla', 'Ferit’i soracaksın. Biliyorum. Soracağın şeyi yüzünden okuyorum, Floransa’da dört yıl bir yüzün nasıl kırıldığına baktım.'],
      ['leyla', 'Atölyeme geldi bir gün. Eski bir pusula onarttı. Sonra bir dürbün. Sonra bir saat. Her hafta bir şey kırılıyordu onun evinde. Sonra anladım ki kırılan bir şey yok. Bahane.'],
      ['leyla', 'Yemeğe çıktık. Birkaç kere. Bir kere beni İstanbul’a götürmek istedi. “Baban sevinir” dedi. Babamı nereden bildiğini o zaman sormadım. Şimdi soruyorum.'],
      [N, 'Leyla yokuşun ortasında, eski bir çeşmenin kenarında yürümeyi bırakıp sana bakıyor. İsin altında yüzü hem çok genç hem çok kızgın; ama sana değil, kendine.'],
      [N, 'Yukarıda bir pencere açılıyor ve yaşlı bir kadın başını uzatıp isli yüzlerinize, Leyla’nın elindeki ayakkabılara bakıyor. Bir şey demeden pencereyi kapatıyor; bu semtte herkes her şeyi görür, kimse bir şey demez, ama akşama herkes bilir.'],
      [N, 'Leyla saçının bir tutamını kulağının arkasına atıyor ve parmakları küpeye değip bir an orada kalıyor. Sonra yeniden sana dönüyor.'],
      ['leyla', 'Şimdi söyle. Lambayı bıraktığım için mi, Ferit’i tanıdığım için mi, hangisi için bana daha kızgınsın?']],
      ipucu: 'Leyla’nın sorusunda bir tuzak yok; ama cevabında bir terazi var. Suçu paylaşmak, hesap sormak ve susmak; üçü de ona başka bir şey söyler.',
      choices: [
        { t: '“Lambanın başında ben de vardım. Yarısı benim. Ferit’in hepsi onun.”', to: 'd4r', set: 'leyla_yarisi', guven: { leyla: +1 } },
        { t: '“Ferit’i anlat. Ne biliyorsan. Ne zaman, nerede, kimin yanında.”', to: 'd4r', set: 'leyla_ferit', guven: { leyla: -1, kadir: +1 } },
        { t: 'Bir şey deme; ceketini çıkar, onun titreyen omuzlarına koy', to: 'd4r', set: 'ceket_leylada', guven: { leyla: +1 } }] },

    d4r: { set: 'sokak', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla bir süre sana bakıp gülüyor ve gülüşü isli yüzünde beyaz bir çizgi açıyor. “Yarısı” diyor, “bir ambarın yarısını yakmışız o zaman. Hiç fena değil.”', 'leyla_yarisi'],
      ['leyla', 'Teşekkür ederim. Kimse bu gece bir şeyin yarısını almadı. Herkes ya hepsini istedi ya hiçbirini.', 'leyla_yarisi'],
      [N, 'Leyla’nın yüzü, perdesi yavaşça çekilen bir pencere gibi kapanıyor. Ama anlatıyor; tarihler, lokantalar ve Ferit’in hiç bitmeyen kâğıttan kayıkları.', 'leyla_ferit'],
      ['leyla', 'Bir şey daha. Ferit bir gece sarhoştu. Bana dedi ki, bu şehirde benim babamın bir hesabı var, kırk yıllık. Hesap neymiş diye sormadım. Sormam gerekirdi.', 'leyla_ferit'],
      [N, 'Sonra yokuşu yanında değil, bir adım önünde çıkıyor. Bir adım, çok değil; ama dün geceden bu yana ilk kez.', 'leyla_ferit'],
      [N, 'Ceketini omuzlarına koyuyorsun. Leyla bir şey söylemeye başlayıp vazgeçiyor ve ceketin yakalarını tutup çenesine kadar kapatıyor; ceket ona büyük, kolları parmaklarını yutuyor.', 'ceket_leylada'],
      ['leyla', 'Ceketin bu gece çok dolaştı. Vestiyerde, masada, Şahin Reis’in adamlarının elinde. Şimdi bende. Bundan sonra cebine bir şey koyan olursa, ben koymuş olurum.', 'ceket_leylada'],
      [N, 'Yokuşun başında Yakamoz Gazinosu’nun tabelası duruyor. Neon harflerin yarısı yanmıyor, gece boyunca da hiç yanmamıştı: YAK OZ. Leyla tabelaya bakıp kısa bir kahkaha atıyor.'],
      ['leyla', 'Yak oz. Bu semtte tabelalar bile bir şey itiraf ediyor.']],
      next: 'd5' },

    // ---------- Gazino: Nejat ----------
    d5: { set: 'gazino', on: ['nejat'], lines: [
      [N, 'Salon gecenin bıraktığı gibi duruyor: devrik sandalyeler, yarım su kadehleri, beyaz örtünün üstünde yarım K harfli senet. Kimse toplamamış; belki de toplayacak gücü kalan yok.'],
      [N, 'Avizenin bütün ampulleri, Nejat’ın gece değiştirdiği ampuller, yanıyor. Sabah ışığında boş salonda gereksiz ve biraz utangaç duruyorlar, partiye geç kalmış misafirler gibi.'],
      [N, 'Nejat sahnenin kenarındaki basamağa oturmuş, önlüğü dizlerinde. Seni görünce kalkmaya çalışıyor ama kalkamıyor; gece boyunca o kadar çok oturup kalkmış ki bacakları artık ona ait değil.'],
      [N, 'Nejat gece arka kapıdan çıkıp gitmişti, ama yokuşun dibinde bir merdivenin basamağında sabahlamış. Gidememiş; gazinosuz bir Nejat nereye gider ki?', 'nejat_kacti'],
      ['nejat', 'Kaçamadım. Kırk yıl bu binada yaşadım, kapısından bir kere çıkıp gidemedim. Halam olsa gülerdi.', 'nejat_kacti'],
      [N, 'Nejat’ın elinde hâlâ Tahsin’in notu var. Tanık olacaktı, tanıklığı bir yangına kaldı; kâğıdı katlayıp açıyor, katlayıp açıyor.', 'nejat_tanik'],
      [N, 'Tahsin’in notu senin cebinde. Nejat cebine bakıyor, sanki kâğıt ona hâlâ bir şey borçluymuş gibi.', 'not_alindi'],
      ['nejat', 'Ambar yandı. Polis gelecek. Sigortacı gelecek. Herkes soracak, Yakamoz’un şişesi orada ne arıyordu diye.'],
      [N, 'Ambarın eşiğinden aldığın şişe ceketinin cebinde. Nejat’ın gözü cebine kayıyor, etiketin köşesini görüyor ve yüzü bembeyaz oluyor.', 'ambara_girdi'],
      [N, 'Ne şişesi diye sormuyorsun; Nejat bunu kendi kendine söyledi ve söylediğini fark etmedi bile.', '!ambara_girdi'],
      [N, 'Nejat kalkıp mahzenin merdivenine yürüyor ve bir dakika sonra sırtında tahta bir kasayla soluk soluğa geri geliyor. Kasayı sahnenin basamağına bırakıyor; kapağında YAKAMOZ yazıyor.'],
      [N, 'İçinde sahne ışıkları için kullanılan gaz yağı var; eskiden elektrik kesildiğinde Mualla Hanım bu şişelerle yakılan lambaların ışığında şarkı söylermiş. Kasaya on iki şişe sığar.'],
      [N, 'Dokuz şişe var, üç yuva boş. Boş yuvaların dibinde toz yok; şişeler yakın zamanda alınmış.'],
      ['nejat', 'Geçen hafta oradaydılar. Ben saydım. Kasanın kilidi iki anahtarla açılmaz, bir anahtarla açılır. Bir anahtar bende. Biri de...'],
      [N, 'Nejat susuyor. Yukarıdan, vestiyerin tarafından ağır ağır bir topuk sesi geliyor.'],
      ['nejat', 'Biri de Saniye’de. Kırk yıldır. Mahzenin her kilidi onun yakasındaki halkada. Ama Saniye... Saniye bir şişeyi yerinden oynatmaz. Bir askıyı bile oynatmaz.'],
      [N, 'Nejat’ın elleri önlüğünün ucunu buruşturuyor, gözleri kasada, sonra sende. Bir şey bekliyor; ama neyi?']],
      ipucu: 'Korkmuş bir adam ya kendini savunur ya bir başkasını gösterir ya da susar. Ona hangisini yaptıracağın, bu kasanın hikâyesini kimin anlatacağını belirler.',
      choices: [
        { t: 'Nejat’ın omzuna elini koy: “Şişeleri sen almadın. Biliyorum. Kim aldı?”', to: 'd5r', set: 'nejat_guven', guven: { kadir: +1 } },
        { t: 'Kasanın kilidini göster: “Anahtar sende. Şişeler yok. Ne diyeceksin Nejat?”', to: 'd5r', set: 'nejat_suclu', guven: { sahin: +1 } },
        { t: 'Kasanın kapağını kapat: “Bunu kimseye söyleme. Benden başka kimseye.”', to: 'd5r', set: 'nejat_sus', guven: { kadir: +1, sahin: -1 } }] },

    d5r: { set: 'gazino', on: ['nejat'], lines: [
      [N, 'Elini omzuna koyuyorsun. Nejat’ın omzu ılık ve ıslak, gece boyu terlemiş bir adamın omzu; bir an sana yaslanıyor, sonra kendini toplayıp doğruluyor.', 'nejat_guven'],
      ['nejat', 'Bilmiyorum. Yemin ederim bilmiyorum. Ama bir şey söyleyeyim. Geçen salı bir adam geldi. Beyaz takım. Gazinoyu görmek istedi. Ben de gösterdim. Mahzeni de.', 'nejat_guven'],
      ['nejat', 'Kâğıttan bir şey katlayıp bıraktı tezgâha. Bir kayık. Ben de çocuk gibi saklamıştım.', 'nejat_guven'],
      [N, 'Nejat’ın yüzü önce kızarıyor, sonra sararıyor. “Ben mi?” diyor, “Ben mi yaktım? Kırk yıl bu binada yaşadım, bir mumu bile söndürmeden yatmadım.”', 'nejat_suclu'],
      ['nejat', 'Anahtar bende ama ben kasayı bir aydır açmadım. Açmadım! Saniye’ye sor. Saniye her şeyi yazar. Belki şişeleri de yazmıştır.', 'nejat_suclu'],
      [N, 'Nejat bunu söylerken sesi yükseliyor ve yukarıdaki topuk sesi duruyor. Biri dinliyor.', 'nejat_suclu'],
      [N, 'Kasanın kapağını kapatıyorsun. Nejat hızlı, minnettar ve biraz da korkmuş bir şekilde başını sallıyor; bu gece ona emir veren o kadar çok kişi oldu ki bir tane daha olsa ne fark eder?', 'nejat_sus'],
      ['nejat', 'Kimseye. Söz. Ben söz tutarım. Tutmasını bilmem ama tutarım.', 'nejat_sus'],
      [N, 'Salonun kapısında gri bir hırka beliriyor: Saniye Hanım. Saat dokuz; kırk bir yıldır her sabah dokuzda vestiyerini açar ve bu sabah da açacak, yangın olsa da.'],
      [N, 'Saniye Hanım sahnenin basamağına bakıyor; gözü kasada, sonra Nejat’ta, sonra sende. Gözlüğü ipinden sallanıyor, yüzünde hiçbir şey kıpırdamıyor, yalnızca adımı bir an aksıyor.'],
      ['saniye', 'Günaydın evladım. Kasaları salona taşımak Mualla Hanım’ın zamanında da yasaktı. Nejat, onu yerine götür. Sen de gel, çay koydum.'],
      [N, 'Nejat kasayı yeniden sırtlanıyor. Merdivene yürürken dönüp sana bakıyor, bir şey söylemek istiyor ama söylemiyor; mahzenin kapısı arkasından gıcırdıyor.']],
      next: 'd6' },

    // ---------- Vestiyer: Saniye ----------
    d6: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Vestiyerin dar tezgâhı, numaralı askıları ve kareli defteri yerli yerinde. Bu sabah askıların hepsi boş; yalnızca on bir numarada eski kâğıt etiket duruyor: M. H.'],
      [N, 'Saniye Hanım mendile sarılı tespihi on bir numaralı askıya, etiketin hemen altına asıyor. Sonra defterini açıp kurşun kalemle yazıyor: “11. Hüsnü Bey’in tespihi. Emanet. Yedi gün.”', 'tespih_vestiyerde'],
      [N, 'Yazarken kalemi bir an duraklıyor ve kırk bir yıldır boş duran on bir numaraya bakıyor. “Mualla Hanım’ın yeri” diyor, “Hüsnü Bey’in tespihi. Ne tuhaf. Sonunda yan yana.”', 'tespih_vestiyerde'],
      [N, 'Saniye Hanım’ın gözü boynundaki tespihe gidiyor ama bir şey söylemiyor. Yalnızca kendi boynundaki, anahtarların durduğu zinciri parmaklarının arasında çeviriyor.', 'tespih_boynunda'],
      [N, 'Tezgâhın üstünde iki fincan çay var, birinin yanında kâğıdına sarılı bir kesme şeker. Saniye Hanım şekerini ne atar ne kullanır; kâğıdı hep kapalıdır.'],
      ['saniye', 'İç evladım. Ambar yanmış. Kırk bir yıldır yanmasını bekliyordum, biliyor musun? Bir gün o bina yanacak diye. Bütün eski binalar yanar. Yanmazsa çürür.'],
      ['saniye', 'Mualla Hanım’ın son gecesi o ambarın iskelesinde bitti. Kürkü burada, on bir numarada kaldı. Kendisi bir kayığa bindi, gitti. Götürdüler. Ya da gitti. Kırk bir yıldır hangisi olduğunu bilmiyorum.'],
      [N, 'Saniye Hanım çayını şekersiz içiyor, şeker tezgâhın üstünde kâğıdıyla duruyor. Kâğıdın ucunda soluk mavi bir şey var; bir resim mi, bir harf mi, buradan seçemiyorsun.'],
      ['saniye', 'Sabah beşte uyandım. Kırk bir yıldır beşte uyanırım. Ezanı beklerken yangının ışığını gördüm penceremden. Bir de bir vapur. Beyaz.'],
      [N, 'Saniye Hanım vapuru söylerken defterini kapatıp elini kapağın üstüne koyuyor. Bir şey yazmış mı, yazmamış mı, belli değil.'],
      [N, 'Askıların arasında, en dipte, bir dolabın kapağı aralık ve içinde beyaz bir şey var: kar beyazı, yakası kendi kendine kalkık bir kürk. Kırk bir yıldır güve yememiş; belli ki biri her yıl özenle havalandırmış.'],
      ['saniye', 'Bakma öyle. Her bahar çıkarırım, güneşe asarım, geri koyarım. Sahibi dönerse üstüne giyecek bir şeyi olsun.'],
      [N, 'Kalbinin bir yerinde bir şey kıpırdıyor; bu kadın gece senin hayatını kurtardı, defteri ya açtı ya kapalı tuttu. Şimdi de bir şeyi kapalı tutuyor; ne soracaksın?']],
      ipucu: 'Kırk bir yıldır her şeyi yazan biri, sorulmayan şeyi yazmaz. Neyi sorduğun, bu defterin sana hangi sayfasını açacağını belirler.',
      choices: [
        { t: '“Bu sabahı da defterinize yazdınız mı Saniye Hanım? Vapuru?”', to: 'd6r', set: 'saniye_sabah', guven: { sahin: +1 } },
        { t: '“Mualla Hanım’ı anlatın. O son geceyi. Kayığa kim bindirdi onu?”', to: 'd6r', set: 'saniye_mualla', guven: { leyla: +1 } },
        { t: '“Mahzendeki yağ kasasının öbür anahtarı sizde. Şişelerden üçü yok.”', to: 'd6r', set: 'saniye_anahtar', guven: { kadir: +1 } }] },

    d6r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saniye Hanım defteri bugünün sayfasında açıyor. Kurşun kalemle, düzgün harflerle “05.40. Ambar yanıyor. Ezan” yazıyor; sonra bir satır boşluk, sonra hiçbir şey.', 'saniye_sabah'],
      ['saniye', 'Vapuru yazmadım. Vapurlar benim defterime girmez evladım. Benim defterime yalnızca bu kapıdan giren girer.', 'saniye_sabah'],
      [N, 'Bir boş satır. Kırk bir yılda bir askıyı karıştırmamış bir kadının defterinde, bu sabah bir boş satır var ve bu boşluk, dolu satırlardan daha gürültülü.', 'saniye_sabah'],
      [N, 'Saniye Hanım fincanını bırakıp uzun süre on bir numaraya bakıyor.', 'saniye_mualla'],
      ['saniye', 'O gece üst katta bir oyun vardı. Kâğıt oyunu. Ben aşağıdaydım, kürkü asıyordum. Sonra merdivenden Hüsnü Bey indi, yanında genç Kadir. İkisinin de yüzü bembeyaz. Mualla Hanım koştu, ikisine sarıldı. Sonra gitti. Bir daha gelmedi.', 'saniye_mualla'],
      ['saniye', 'Üst katta oynayan üçüncü adamı sorma bana. Adını kırk bir yıldır ağzıma almadım. Bu tezgâhta değil.', 'saniye_mualla'],
      [N, 'Saniye Hanım yakasındaki zincire dokunuyor ve anahtarlar şıkırdıyor. Yüzünde hiçbir şey değişmiyor; yalnızca en küçük anahtarı parmaklarının arasında tutuyor.', 'saniye_anahtar'],
      ['saniye', 'Anahtar bende. Kırk yıldır bende. Ama ben mahzene inmem evladım. Dizlerim inmez. Biri anahtarı istese veririm. Geri getirir. Ben defterime yazarım.', 'saniye_anahtar'],
      ['saniye', 'Geçen hafta istediler mi? İstediler. Kim istedi? Defterime bak derdim sana. Ama o sayfa bu sabah ıslandı. Çayımı döktüm.', 'saniye_anahtar'],
      [N, 'Saniye Hanım şeker kâğıdını parmağının ucuyla tezgâhın kenarına itiyor; sana doğru değil, kendinden uzağa. Sonra defterini çekmeceye koyup kilitliyor.'],
      [N, 'Merdivenden ayak sesleri geliyor ve Kadir Baba’nın adamlarından biri iniyor. “Baba yukarıda seni istiyor” diyor, “Rüstem’in odasında.”']],
      next: 'd7' },

    // ---------- Üst kat: Rüstem ----------
    d7: { set: 'gazino_ust', on: ['kadir', 'rustem'], lines: [
      [N, 'Üst kattaki odada lamba sallanıyor. Yeşil çuhanın üstündeki iskambil destesi, Tahsin’in gece köşelerini hizalayarak dizdiği gibi duruyor.'],
      [N, 'Duvardaki eski fotoğrafta Mualla Hanım sahnede, Hüsnü Reis ön masada, genç Kadir arka masada. Bu sabah fotoğrafa güneş vuruyor ve kimsenin yüzü gölgede kalmıyor.'],
      [N, 'Rüstem pencerenin önündeki sandalyede, kapıda iki adam var. Kadir Baba kumar masasının başında, sırtı kapıya değil pencereye dönük; bu odada iki kapı var, biri kapı, öbürü yeğeni.'],
      [N, 'Rüstem’in bileğinde saat yok; cebinden çıkarıp masaya koymuş. Kadir Baba’nın eski altın kasalı saati yeşil çuhanın üstünde tik tak ediyor, odadaki tek konuşkan şey o.'],
      ['kadir', 'Konuşmuyor. Sabahtan beri tek kelime. Bana bakmıyor. Sana bakar belki. Siz ikiniz bu yokuşta top oynardınız. Kaybedince kuralları değiştirirdi. Şimdi kural yok. Bakalım ne değiştirecek.'],
      [N, 'Rüstem başını kaldırıyor, gözlerinin altı mor. Gece silah çeken adam bu değil; bu, silahı elinden alındığı andan beri uyumamış bir çocuk.'],
      ['rustem', 'Kuzum. Ambarı ben yakmadım. Duydun mu? Ben yalnızca kâğıda imza attım. Şahit diye. Para verdiler. Bir yangın için imza atmadım.'],
      ['rustem', 'Bir adam var. Söylersem beni yakarlar. Söylemezsem dayım yakar. Hangisi daha sıcak, bilmiyorum.'],
      [N, 'Kadir Baba cevizini bir kere döndürüyor ve Rüstem’in omuzları o sesle birlikte iniyor.'],
      [N, 'Rüstem’in gözü bir an duvardaki fotoğrafa gidiyor; ön masaya değil arka masaya, genç Kadir’e. Sonra Kadir Baba’ya, sonra yere.'],
      ['rustem', 'O adam dayımı tanıyor. Çok eskiden. Dayım da onu tanır. Yüzünden. Babasının yüzünden.'],
      [N, 'Kadir Baba’nın cevizleri duruyor; bu sabah ilk kez. Ne yapacaksın?']],
      ipucu: 'Rüstem’in korkusu ikiye bölünmüş: biri dayısından, biri adını veremediği adamdan. Hangisini hafiflettiğin, ağzından neyin çıkacağını belirler.',
      choices: [
        { t: '“Baba, bizi yalnız bırak. Beş dakika.”', to: 'd7r', set: 'rustem_yalniz', guven: { kadir: -1 } },
        { t: 'Cebinden bir nane şekeri çıkar, çuhanın üstünden Rüstem’e kaydır', to: 'd7r', set: 'rustem_seker', guven: { leyla: +1 } },
        { t: '“Baba, onu Şahin Reis’e teslim et. Yedi gün onların gözünde dursun.”', to: 'd7r', set: 'rustem_teslim', guven: { sahin: +1, kadir: -1 } }] },

    d7r: { set: 'gazino_ust', on: ['rustem', 'kadir'], lines: [
      [N, 'Kadir Baba sana uzun uzun bakıp kalkıyor, kapıda durup adamlarına başıyla işaret ediyor ve kapı kapanıyor. Ayak sesleri merdivenin başında duruyor; uzağa gitmiyorlar.', 'rustem_yalniz'],
      ['rustem', 'Ambarın zemininde bir kasa var kuzum. Demir. İki anahtarla açılıyor. Dayımın ambar anahtarı, bir de Şahin Reis’inki. Bir hafta önce Tahsin ikisini birden buldu. Bir gece açtık.', 'rustem_yalniz'],
      ['rustem', 'İçinde kâğıtlar vardı. Eski. Tahsin okudu, yüzü değişti, cebine koydu. Bana göstermedi. Ondan sonra o adam beni bir daha aramadı. Tahsin’i aradı.', 'rustem_yalniz'],
      [N, 'Nane şekerini çuhanın üstünden kaydırıyorsun. Rüstem bakıyor, sonra yorgun ve kısa bir gülüşle gülüyor; şekeri açıp ağzına atıyor, ama bu sefer çatırdatmıyor, emiyor.', 'rustem_seker'],
      ['rustem', 'Küçükken sen bana leblebi verirdin, ben sana nane şekeri. Sonra büyüdük. Sonra bölündük. Kuzum. Beyaz vapurun sahibi. O. Adını sen bul. Ben söyleyemem.', 'rustem_seker'],
      [N, 'Kadir Baba yüzünü pencereye çeviriyor. Aşağıda deniz, denizin ortasında beyaz bir nokta; cevizlerini cebine koyuyor.', 'rustem_seker'],
      [N, 'Kadir Baba ayağa kalkıyor. “Kendi kanımı karşı tarafa vermek” diyor alçak sesle, “yirmi yılda bunu kimse benden istemedi.” Ama telefonu kaldırıp Şahin Reis’in numarasını ezberden çeviriyor.', 'rustem_teslim'],
      [N, 'Rüstem sana bakıyor; gözlerinde öfke değil şaşkınlık var. Yalnızca “Kuzum” diyor, başka bir şey demiyor.', 'rustem_teslim'],
      [N, 'Telefonun öbür ucunda Şahin Reis bir şey söylüyor, Kadir Baba dinliyor. “Akşam” diyor, “akşam adamların gelsin, alsın. Bu gece benim çatımın altında kalsın. Son gece.”', 'rustem_teslim'],
      [N, 'Kadir Baba saati çuhanın üstünden alıp yeğeninin önüne koyuyor. Rüstem bakmıyor; saat tik tak etmeye devam ediyor.'],
      [N, 'Pencereden bakıyorsun; beyaz vapur denizin ortasında durmuş, ne gidiyor ne geliyor. Bekliyor.']],
      next: 'd8' },

    // ---------- Gazino: Ferit'in ziyareti ----------
    d8: { set: 'gazino', on: ['ferit', 'leyla', 'nejat'], lines: [
      [N, 'Öğleden sonra salon toplanmış; masalar yine ters, sandalyeler yine üst üste. Yalnızca ortadaki masa kurulu kalmış, çünkü Kadir Baba istedi: yedi gün kimse dokunmayacak.'],
      [N, 'Leyla sahnenin önündeki masada oturuyor; yıkanmış, saçları ıslak, ceketin hâlâ omuzlarında. Babasına haber yollamış: gazinoda kalıyorum, kefilim.', 'ceket_leylada'],
      [N, 'Leyla sahnenin önündeki masada oturuyor; yıkanmış, saçları ıslak. Babasına haber yollamış, gazinoda kalıyorum diye, ve kimse ona neden diye sormaya cesaret edememiş.', '!ceket_leylada'],
      [N, 'Cevdet kafesinde ve sabahtan beri tek kelime etmedi. Yangın diye bağırdığı kelimeyi yutmuş gibi tünekte tek ayağının üstünde duruyor, gözü kapıda.'],
      [N, 'Gece Cevdet sana yol göstermiş, avucundaki leblebiye konup yuvasını açmıştı. Şimdi seni görünce başını bir yana yatırıyor; tanıyor.', 'cevdet_rehber'],
      [N, 'Gece Leyla senin omuzlarına çıkıp karnişe uzanmıştı. Şimdi aynı salonda, aynı perdenin önünde aranızda bir masa var ve masa çok geniş geliyor.', 'leyla_cikti'],
      [N, 'Kapı açılıyor ve Nejat bir adım geri çekiliyor. Krem rengi takımıyla, elinde beyaz, iri, yaprakları mumlu bir buketle Beyaz Körfez’in sahibi salona giriyor.'],
      ['ferit', 'Nejat Bey. Yine geldim. Bu sefer ziyaretçi olarak değil, komşu olarak. Ambar yanınca komşu olduk.'],
      [N, 'Nejat’ın yüzü sararıyor. Geçen salı bu adama gazinoyu gezdirmişti; bunu ikisi de hatırlıyor ve ikisi de hatırlamıyormuş gibi yapıyor.'],
      [N, 'Ferit buketi Leyla’nın masasına bırakıyor, Leyla dokunmuyor. Ferit sandalyeyi çekip onun karşısına değil, senin karşına oturuyor.'],
      ['ferit', 'Size bir şey önereyim. Yedi gün. Yedi gün boyunca iki aile sizi suçlu sanacak. Ben sanmıyorum. Bende iş var. Vapurlarımda, iskelelerimde. Okuma bilen, susmayı bilen birine.'],
      [N, 'Ferit masadan bir peçete alıp hızlı ve dikkatli parmaklarla katlıyor; bir kayık, peçeteden bir kayık. Onu senin önüne, masanın tam ortasına koyuyor.'],
      ['ferit', 'Kadir Bey sizi iskelede buldu, değil mi? Ayakkabı sandığının başında. Ben de babamı iskelede kaybettim. İskele insanları birbirini tanır.'],
      [N, 'Leyla buketten bir çiçek koparıp yapraklarını tek tek değil, ikişer ikişer koparıyor. Ferit’e bakmıyor, sana bakıyor ve gözleri bir şey soruyor.'],
      [N, 'Nejat tezgâhın arkasından iki kahve getiriyor; Ferit’inkini önüne koyarken eli titriyor ve fincan tabağında bir kere tınlıyor. Ferit fincanı tutup Nejat’a gülümsüyor, Nejat ise bir köpekten uzaklaşır gibi geri çekiliyor.'],
      [N, 'Ferit kahvesine şeker atmıyor, tabağın kenarındaki kesme şekeri kâğıdıyla birlikte cebine koyuyor. Bunu hiç düşünmeden yapıyor; yıllardır yaptığı bir şey gibi.'],
      [N, 'Kâğıttan kayık önünde duruyor. Ne yapacaksın?']],
      ipucu: 'Bir teklif bazen bir sorudur: senin fiyatın ne? Kayığı nasıl karşıladığın, bu adamın sana bundan sonra hangi kapıdan geleceğini belirler.',
      choices: [
        { t: 'Kayığı al, cebine koy: “Düşüneyim Ferit Bey.”', to: 'd8r', set: 'ferit_kayik', guven: { kadir: -1 } },
        { t: 'Kayığı parmağınla ezip düzle: “Benim işim var. Kadir Baba’nın yanında.”', to: 'd8r', set: 'ferit_ret', guven: { kadir: +1 } },
        { t: 'Leyla’ya dön: “Akşam yemeğe çıkalım mı? Sen ve ben. Karşı kıyıda.”', to: 'd8r', set: 'ferit_leyla', guven: { leyla: +1 } }] },

    d8r: { set: 'gazino', on: ['ferit', 'leyla'], lines: [
      [N, 'Kayığı alıp cebine koyuyorsun. Ferit başını hafifçe eğiyor; bir satıcının, malının ilk kez bir müşterinin eline geçtiğini gördüğü an.', 'ferit_kayik'],
      ['ferit', 'Düşünün. Düşünmek bedava. Benim vapurlarımda bile.', 'ferit_kayik'],
      [N, 'Leyla’nın elindeki çiçek yapraksız kalıyor ve sapını masaya bırakıyor. Sana bir şey söylemiyor; ama bir şey söylememesi zaten bir şey söylüyor.', 'ferit_kayik'],
      [N, 'Kayığı tek parmakla ezip düzlüyorsun; peçete masanın üstünde dümdüz bir kâğıt parçasına dönüyor. Ferit bakıyor, gülümsemesi ise kımıldamıyor.', 'ferit_ret'],
      ['ferit', 'Sadakat. Kadir Bey şanslı. Babamın da böyle bir sağ kolu olsaydı, belki kırk bir yıl önce bir masadan kalkmazdı.', 'ferit_ret'],
      [N, 'Kırk bir yıl. Bu sabah bu sayıyı ikinci kez duyuyorsun; önce Saniye Hanım’dan, şimdi bu adamdan.', 'ferit_ret'],
      [N, 'Leyla elindeki çiçeği bırakıp sana bakıyor, bir an, sonra Ferit’in önünde açık açık gülüyor. “Karşı kıyıda” diyor, “senin semtinde mi, benimkinde mi?”', 'ferit_leyla'],
      ['ferit', 'Karşı kıyıda iyi bir balıkçı bilirim. Benim vapurlarım götürür. Bedava.', 'ferit_leyla'],
      ['leyla', 'Yürürüz Ferit. Biz yokuş insanıyız. Vapura binmeyiz.', 'ferit_leyla'],
      [N, 'Ferit ilk kez bir şeyin hesabını kaçırmış gibi duruyor. Sonra peçeteden kayığı alıp kendi cebine koyuyor ve kalkıyor.', 'ferit_leyla'],
      [N, 'Ferit kapıya yürürken Cevdet’in kafesinin önünde durup parmağını telin arasından uzatıyor. Cevdet gagasını açıp parmağa doğru uzanıyor; ısırmak için değil, tanımak için.'],
      [N, 'Sonra Cevdet geri çekilip tüylerini kabartıyor. Ve kırk yıldır kimsenin ondan duymadığı bir kelimeyi alçak sesle, Ferit’in yüzüne söylüyor: “Cemil.”'],
      [N, 'Ferit’in parmağı telde bir saniye donuyor. Sonra gülüyor, “Kuşlar” diyor, “ne duyarlarsa” ve çıkıp gidiyor.'],
      [N, 'Leyla kafese bakıyor, Nejat kafese bakıyor. Vestiyerin önünde Saniye Hanım’ın elindeki çay fincanı tabağına çarpıp bir kere tınlıyor.']],
      next: 'd9' },

    // ---------- Gece: Kadir Baba ----------
    d9: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Gece salon karanlık; yalnızca ortadaki masanın üstünde tek bir lamba yanıyor. Kapının iki yanında biri Kadir Baba’nın, biri Şahin Reis’in iki adam sırt sırta sigara içiyor.'],
      [N, 'Leyla üst katta Nejat’ın misafir odasında, Nejat mutfakta tezgâhın üstünde uyuyor, Rüstem en üst katta kilitli odada. Gazino ilk kez bu kadar kalabalık ve bu kadar sessiz.'],
      [N, 'Kadir Baba Rüstem’i Şahin Reis’e teslim etmeye razı olmuştu, ama akşam adamlar gelmedi. Şahin Reis haber yolladı: yarın sabah; bir gece daha.', 'rustem_teslim'],
      [N, 'Salonun penceresinden görünen yangın yerinde hâlâ ince bir duman tütüyor, ay ışığında gümüş bir iplik gibi. Ambar artık bir bina değil, bir yara.'],
      [N, 'Kadir Baba ortadaki masada oturuyor; önünde yarım K’lı senet, kalemi yanında. Cevizleri dönmüyor, masanın üstünde yan yana uyuyorlar.'],
      ['kadir', 'Otur {evlat}.'],
      [N, 'Oturuyorsun, masada, onun karşısında. On iki yılda karşısında kaç kere oturdun? Belki iki; hep arkasındaydın.'],
      ['kadir', 'Bugün o adam geldi. Ferit. Yüzüne baktım. Bir yüzü hatırladım. Kırk bir yıl önce bu salonda, üst katta, yeşil çuhanın başında oturan bir yüz.'],
      ['kadir', 'Yaşlanınca insan yüzleri karıştırır derler. Ben karıştırmam. Ben yüz unutmam. Ama bazen unutmak isterim.'],
      [N, 'Kadir Baba senedin üstündeki yarım K’ya bakıp kalemi alıyor, noktayı koyacak gibi oluyor. Koymuyor ve kalemi yeniden bırakıyor.'],
      ['kadir', 'Bugün kimi gördün, kimi duydun? Bana söyleyeceğin bir şey var mı? Yalan söyleme demiştim. Söylemiyorsan da söyle; söylemediğini bileyim.'],
      [N, 'Tahsin’in zarfı hâlâ ceketinin cebinde; gece almıştın ve ağırlığı bu gece daha da artmış gibi.', 'tahsin_oyun'],
      [N, 'Tahsin’in zarfını gece geri itmiştin. Kadir Baba bunu bilmiyor; bilse belki bir şey derdi.', 'tahsin_ret'],
      [N, 'Dışarıda kapıdaki adamlardan biri öksürüyor, öbürü bir şey söylüyor ve ikisi birden alçak sesle gülüyor; yirmi yıldır birbirine gülmemiş iki adamın şaşkın gülüşü. Kadir Baba başını kapıya çevirip sesi dinliyor.'],
      ['kadir', 'Duyuyor musun? Benim adamımla Şahin’in adamı. Bir gecede güldüler. Yirmi yıl, bir gece. İnsan bazen neyi kaybettiğini başkasının gülüşünden öğrenir.'],
      [N, 'Kadir Baba’nın yüzü lambanın altında; yetmiş bir yaş bu gece ilk kez kendi yaşı gibi. Ne söyleyeceksin?']],
      ipucu: 'Kadir Baba yalnızca bir şey bilmek istiyor: sen hâlâ onun gözü müsün? Ona verdiğin isim ya bir yükü onunla paylaşır ya onu yükten korur.',
      choices: [
        { t: '“Tahsin bana yangında ‘Ben yakmadım’ dedi Baba. İnandım.”', to: 'd9r', set: 'kadire_tahsin', guven: { kadir: +1 } },
        { t: '“Söyleyecek bir şeyim yok Baba. Henüz.”', to: 'd9r', set: 'kadire_sus', guven: { kadir: -1 } },
        { t: '“Ferit’in babası kim Baba? Cevdet bugün ona Cemil dedi.”', to: 'd9r', set: 'kadire_ferit', guven: { kadir: +1, sahin: +1 } }] },

    d9r: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba bir süre susuyor. “Tahsin” diyor sonra, “kırk yıldır hesap tutar ve hesabında olmayan bir şeyden korkar. Korkuyorsa, hesap onun değildir.”', 'kadire_tahsin'],
      [N, 'Kadir Baba başını sallıyor. “Henüz” diyor, “iyi bir kelime; ben de bu kelimeyle yirmi yıl yaşadım.” Cevizlerden birini cebine koyup öbürünü masada, senin önünde bırakıyor.', 'kadire_sus'],
      [N, 'Kadir Baba’nın yüzünden kırk bir yıl, bir masa ve bir kâğıt geçiyor. Elini masanın üstünde yumruk yapıyor, sonra yavaşça açıyor.', 'kadire_ferit'],
      ['kadir', 'Cemil. Kara Cemil. O kuş kırk bir yıldır bu adı unutmamış demek. Ben unuttum sanıyordum. Yarın {evlat}. Yarın anlatırım. Bu gece değil.', 'kadire_ferit'],
      [N, 'Kadir Baba ayağa kalkıp paltosunu alıyor. Kapıda durup salona, avizeye, perdeye, kafese bakıyor.'],
      ['kadir', 'Yatmadan Rüstem’e bir bak. Kapısının önünde iki adam var ama ben senin gözüne güvenirim. Gece iyi uyu. Yedi günün biri bitti.'],
      [N, 'Kadir Baba çıkıyor ve kapıdaki adamlar doğruluyor. Araba motoru, çakıl taşları, sonra sessizlik.'],
      [N, 'Merdiveni çıkıyorsun. Birinci katta Leyla’nın kapısının altından ışık sızıyor; bir an duruyorsun, kapının öbür tarafında bir sayfa çevriliyor ve sen geçip gidiyorsun.'],
      [N, 'İkinci katta, koridorun sonunda Rüstem’in kapısı var, önünde iki sandalye, iki adam. İkisi de uyuyor; biri horluyor, öbürü başını duvara yaslamış, ağzı açık, nöbetin en sadık hâli.'],
      [N, 'Kapının kolunu deniyorsun, kilitli. Anahtar adamlardan birinin cebinde; usulca alıyorsun, adam kıpırdamıyor bile, ve kapıyı açıyorsun.']],
      next: 'd10' },

    // ---------- Bölüm sonu ----------
    d10: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], son: true, delil: 'isaretli_kart', lines: [
      [N, 'Oda boş.'],
      [N, 'Pencere açık, perde rüzgârda bir dışarı bir içeri uçuyor. Pervazda çamurlu, tek bir ayakkabı izi var; aşağıda yağmur borusu, onun da aşağısında arka sokak.'],
      [N, 'Yatak bozulmamış; Rüstem hiç yatmamış. Sandalye pencereye çekilmiş; bütün gece orada oturup denize bakmış, sonra bir şey görmüş, ya da biri ona bir şey göstermiş.'],
      [N, 'Ve yeşil çuhanın üstünde, iskambil destesinin yanında, yüzü yukarı dönük tek bir kâğıt duruyor.'],
      [N, 'Maça kızı bu; eski, rengi solmuş, kenarları kararmış, ateşe tutulup son anda çekilmiş gibi. Sağ alt köşesinde bir tırnağın açtığı küçük, keskin bir çentik var.'],
      [N, 'Kâğıdı çeviriyorsun. Arkasında mürekkeple, düzgün ve yabancı bir el yazısı var: “Kırk bir yıl. Hesap ortada.”'],
      [N, 'Kâğıt elindeyken merdivenden ağır, tanıdık ayak sesleri geliyor. Kadir Baba arabasını yarı yoldan döndürmüş, bir şey unutmuş; kapıda duruyor.'],
      [N, 'Kadir Baba Cemil adını yarın anlatacaktı. Ama yarın beklemedi.', 'kadire_ferit'],
      [N, 'Kadir Baba açık pencereye de, boş yatağa da bakmıyor. Senin elindeki kâğıda bakıyor.'],
      [N, 'Cebindeki ceviz parmaklarının arasından kayıp yere düşüyor. Tahtaların üstünde yuvarlanıyor, yuvarlanıyor ve masanın ayağına çarpıp duruyor.'],
      ['kadir', 'Bu kâğıdı ben işaretledim. Kırk bir yıl önce. Bu masada.'],
      [N, 'Pencerenin dışında, karanlık denizin ortasında beyaz bir vapurun ışıkları yanıp sönüyor: bir, iki, üç. Sonra sönüyor.']],
      gelecek: 'Gelecek bölümde: Kadir Baba kırk bir yıl önceki kâğıt oyununu anlatmaya başlıyor ve yarıda kesiyor; Saniye Hanım’ın defterinde bir sayfa eksik, Leyla’yla boş sahnede Mualla Hanım’ın şarkısı çalıyor. Rüstem nerede ve kâğıdı çuhaya kim bıraktı?' }
  }
};
