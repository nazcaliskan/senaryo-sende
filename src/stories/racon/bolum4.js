import { N } from '../_ortak.js';

// Barış Masası · Bölüm 4: "Kül"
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
    d1: { set: 'iskele', bolum: 'Bölüm 4 · Kül', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Bir bina yanarken insanlar gerçek yüzlerini gösterir. Bu sabah iskelede iki ailenin bütün yüzleri alevin ışığında.'],
      [N, 'Ve biri, bu kalabalığın içinde, gülümsememek için dudağını ısırıyor.'],
      [N, 'Yokuşu nasıl indiğini hatırlamıyorsun. Ayakların taşları kendi buluyor. Arkanda koşan adımlar, önünde kıvılcımlar, ağzında külün tadı.'],
      [N, 'Eski Ambar’ın çatısı bir kor yatağı. Demir pencerelerin arkasında alev bir oraya bir buraya yürüyor; içeride biri dolaşıyormuş gibi. Duman denize doğru yatıyor.'],
      [N, 'Sıcak, iskelenin ortasından bile yüzünü yakıyor. Tahtaların arasındaki eski katran eriyor, kokusu genzine doluyor.'],
      [N, 'İtfaiyenin sireni yokuşun başında. Ama araba yokuştan inemiyor; sokak dar, iki ailenin arabaları yolu tıkamış. Kimse kendi arabasını önce çekmek istemiyor.'],
      [N, 'Kadir Baba’nın adamlarından biri, yaşlı şoför Hilmi, soluk soluğa yanına geliyor. Koltuğunun altında bir dosya. Kenarları is içinde ama sapasağlam.', 'sozlesme_yerinde'],
      ['kadir', 'Hilmi’yi yarım saat önce yolladım. Dosyayı aldı, çıktı. Kapıdan çıkarken iskelede bir vapur ışığı görmüş. Sonra arkasında bir şey parlamış.', 'sozlesme_yerinde'],
      [N, 'Ceketinin iç cebinde sözleşme. Dosya yanmadı; sen yanmadın. Ama bir saat önce o masanın başındaydın.', 'sozlesme_sende'],
      [N, 'Leyla elini paltosunun önüne bastırıyor. Sözleşme orada, kalbinin üstünde. Yangına bakarken parmakları kâğıdı sıkıyor.', 'sozlesme_leylada'],
      [N, 'İskelenin ucundaki eski çeşmenin başında iki aileden adamlar birbirine bakıyor. Bir kova var, iki el uzanıyor. Kimse önce bırakmıyor.'],
      [N, 'Leyla yanından fırlıyor. Ambarın kapısına doğru. Sesi alevlerin uğultusunun üstüne çıkıyor.'],
      ['leyla', 'Lamba! Lambanın fitilini ben açtım! Ben açtım, kapatmadım!'],
      ['sahin', 'Leyla!'],
      [N, 'Şahin Reis’in sesi ilk kez çatlıyor. Kızına doğru bir adım atıyor; yaşlı dizleri ıslak tahtada kayıyor.'],
      [N, 'Ambarın yan kapısı aralık. İçeriden yalnızca duman çıkıyor; alev henüz oraya varmamış. Eşiğin dibinde bir şey parlıyor; cam gibi.'],
      [N, 'Kova çeşmenin başında iki elin arasında asılı duruyor. Leyla kapıya on adım uzakta. Ne yapacaksın?']],
      ipucu: 'Yangın herkese aynı anda bir şey sorar: neyi kurtaracaksın? Bir zincir mi, bir iz mi, bir insan mı? Seçtiğin şey, kimin seni yanında hatırlayacağını belirler.',
      choices: [
        { t: 'Kovayı iki elin arasından al, iki ailenin adamlarını tek sıraya diz', to: 'd1r', set: 'kova_zinciri', guven: { sahin: +1 } },
        { t: 'Islak bir çuvalı başına geçir, ambarın yan kapısına koş', to: 'd1r', set: 'ambara_girdi', delil: 'yag_sisesi', guven: { kadir: +1 } },
        { t: 'Leyla’nın peşinden koş, belinden yakala, geri çek', to: 'd1r', set: 'leylayi_tuttu', guven: { leyla: +1 } }] },

    d1r: { set: 'iskele', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kovayı alıyorsun. İki adam da bırakıyor; şaşkınlıktan. “Sıraya” diyorsun. Bir Kadir Baba’nın adamı, bir Şahin Reis’in. Bir yokuşun, bir iskelenin. Kova elden ele geçmeye başlıyor.', 'kova_zinciri'],
      [N, 'Zincir uzuyor. Çeşmeden kapıya kadar on dört el. Kimse kimin elinden aldığına bakmıyor. Yirmi yıldır birbirine selam vermeyen adamlar aynı kovanın sapını tutuyor.', 'kova_zinciri'],
      [N, 'Şahin Reis zincirin sonunda duruyor. Paltosunun kolları ıslak. Bir kovayı kendisi alıyor, kendisi atıyor. Gözünün ucuyla sana bakıyor; bir kere.', 'kova_zinciri'],
      [N, 'Çuval başında, ıslak ve ağır. Yan kapıdan içeri dalıyorsun. Duman gözlerini kapatıyor. Elini yere uzatıyorsun; eşikteki parıltı.', 'ambara_girdi'],
      [N, 'Bir şişe. Yarısı erimiş, ağzı bir bezle tıkanmış, bez simsiyah. Etiketin yanmamış köşesinde mavi harfler: YAKAMOZ.', 'ambara_girdi'],
      [N, 'Şişeyi kapıp geri çıkıyorsun. Arkanda tavandan bir kiriş düşüyor. Kadir Baba çuvalı başından çekip alıyor; yüzüne bakıyor, sonra elindeki şişeye. Hiçbir şey demiyor. Elleri titriyor.', 'ambara_girdi'],
      [N, 'Leyla’yı kapının beş adım önünde yakalıyorsun. Kolunu beline doluyorsun, geri çekiyorsun. Çırpınıyor. Bir an. Sonra ağırlığını sana bırakıyor.', 'leylayi_tuttu'],
      ['leyla', 'Bırak beni. Bırakma. Hayır, bırakma.', 'leylayi_tuttu'],
      [N, 'Şahin Reis yetişiyor. Kızını kolundan alıyor. Sonra bir şey yapıyor ki iskeledeki herkes görüyor: senin omzuna elini koyuyor. Bir saniye. Sonra çekiyor.', 'leylayi_tuttu'],
      [N, 'Sonunda itfaiye yokuştan iniyor. Kadir Baba kendi arabasını çektirmiş; arkasından Şahin Reis de. İki araba aynı anda yol veriyor. Bunu kimse fark etmiyor; sen ediyorsun.'],
      [N, 'Hortumlar açılıyor. Su alevin üstüne çarpıp buhar oluyor. Bir süre hiçbir şey görünmüyor; yalnızca beyaz bir duvar ve içinde bağıran sesler.'],
      [N, 'Sonra çatı çöküyor. Ağır, yavaş, bir insanın dizlerinin üstüne çökmesi gibi. Kıvılcımlar son bir kez yükseliyor ve denize yağıyor.'],
      [N, 'Yangın bitmiyor ama yenildiğini anlıyor. Duvarların içinde homurdanarak sönüyor. Geriye taş duvarlar, kararmış demir, bir de kül kokusu kalıyor.'],
      [N, 'Leyla iskelenin tahtalarına oturmuş. Ayakkabılarının topukları yine elinde. Yüzü isli, gözleri kuru. Ağlamıyor. Kül, ağlamaktan daha çok susturuyor.'],
      [N, 'Ve sisin içinden, denizden, bir düdük sesi geliyor. Uzun. Tek. Sabah ezanından önce duyduğun düdük.']],
      next: 'd2' },

    // ---------- İskele: Komiser ve vapur ----------
    d2: { set: 'iskele', mood: 'safak', on: ['halit', 'ferit', 'leyla', 'sahin', 'kadir'], lines: [
      [N, 'Önce bir adam yokuştan yürüyerek iniyor. Yaşlı, kambur, eski bir fötr şapka. Kulağının arkasında bir kurşun kalem. Elinde bir termos.'],
      [N, 'Komiser Halit. Semtin en eski polisi. Emekliliğine bir yıl kalmış; bütün semt bilir, bir yıldır her sabah “bu son kışım” der.'],
      ['halit', 'Kadir Bey. Şahin Bey. Yirmi yıl önce de bu iskelede sabahlamıştık. O zaman ben gençtim, siz kızgındınız. Şimdi ben yaşlıyım. Siz hâlâ kızgın mısınız?'],
      [N, 'İki reis de cevap vermiyor. Komiser termosunun kapağına çay dolduruyor, Leyla’ya uzatıyor. Leyla alıyor; elleri bardağa sarılıyor.'],
      [N, 'Sonra Komiser cebinden küçük, kareli bir not defteri çıkarıp kalemi kulağının arkasından alıyor. Ucunu diliyle ıslatıyor.'],
      ['halit', 'Ambarın sahibi kim? Kâğıtta kim yazıyor? Sormam gerek. Sigortası varsa, sigortacı soracak. Ben sigortacıdan önce sormayı severim.'],
      [N, 'Kimse cevap vermiyor. Kadir Baba cevizini çeviriyor. Şahin Reis yüzüğünü. Tahsin gözlüğünü siliyor. Üç adam, üç alışkanlık, tek bir susma.'],
      [N, 'Yirmi yıldır bu soruya kimse cevap vermedi. Ve sis açılıyor.'],
      [N, 'Beyaz bir vapur. Küçük, eski ama pırıl pırıl. Bacasında mavi bir dümen resmi. Pruvasında altın yaldızlı harfler: BEYAZ KÖRFEZ. Yavaşça yanaşıyor; yangından yüz adım öteye, semtin asıl iskelesine.'],
      [N, 'Halat atılıyor. Bir adam iniyor. Kırklarında, uzun boylu, krem rengi bir takım elbise; bu sabahın külünün içinde bir tek onun üstü temiz.'],
      [N, 'Elinde bir gazete var. Yürürken gazetenin köşesini koparıp parmaklarının arasında katlıyor. İskeleye vardığında elinde kâğıttan küçük bir kayık.'],
      ['ferit', 'Geçmiş olsun. Ferit. Körfez Vapurları’ndan. Bir de Mavi Körfez’den. Kâğıtta bu ambarın sahibi benim. Ne yazık ki.'],
      [N, 'İskelede bir rüzgâr esiyor ama kimse kıpırdamıyor. İki reisin adamları aynı anda ellerini ceketlerine götürüyor. Komiser kalemi deftere değdirip bekliyor.'],
      [N, 'Ferit kâğıttan kayığı iskelenin kenarından suya bırakıyor. Kayık bir an duruyor, sonra külün ve köpüğün arasında sürüklenmeye başlıyor.'],
      [N, 'Leyla başını kaldırıyor. Çay bardağı elinde donuyor. Yüzündeki isin altında bir şey değişiyor.'],
      ['leyla', 'Ferit?'],
      ['ferit', 'Leyla. Floransa’dan beri. Atölyenin kapısını yine kilitlemeyi unutuyor musun?'],
      [N, 'Leyla cevap vermiyor. Ferit gülümsüyor; sana dönüp elini uzatıyor. Eli temiz, sıcak, tırnakları kesik. Bu elin bu sabah hiçbir şeye dokunmadığı belli.'],
      ['ferit', 'Siz de Kadir Bey’in sağ kolu olmalısınız. Sizi çok anlatırlar. Okuma bilen ayakkabı boyacısı. Hikâyeyi severim.'],
      [N, 'Eli havada. Leyla’nın gözü sende. Komiser’in kalemi kâğıtta. Ne yapacaksın?']],
      ipucu: 'Bir yabancıyla ilk el sıkışma ya bir kapı açar ya bir çizgi çeker. Kimin önünde, ne kadar yüksek sesle çizgi çektiğin, bu adamın sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Elini sık, bırakma: “Bu saatte bu iskeleye vapur uğramaz Ferit Bey.”', to: 'd2r', set: 'ferite_soru', guven: { sahin: +1 } },
        { t: 'Eli görmezden gel; Leyla’nın yanına geçip ikisinin arasında dur', to: 'd2r', set: 'ferit_kiskanc', guven: { leyla: +1 } },
        { t: 'Komiser’e dön: “Bu adamın vapuru yangın başlarken iskeledeydi. Yazın.”', to: 'd2r', set: 'ferit_polise', guven: { kadir: +1, sahin: -1 } }] },

    d2r: { set: 'iskele', mood: 'safak', on: ['halit', 'ferit', 'leyla'], lines: [
      [N, 'Elini sıkıyorsun. Bırakmıyorsun. Ferit’in gülümsemesi yerinde ama gözlerinin kenarında küçük bir şey kıpırdıyor; bir hesap makinesinin tuşu gibi.', 'ferite_soru'],
      ['ferit', 'Uğramaz. Haklısınız. Kaptanım yangını açıktan görmüş, yaklaştı. Düdük çaldı, kimse yoktu. Sonra korktu, uzaklaştı. Kaptanlar ateşten korkar. Tahtadan gemiler yüzünden.', 'ferite_soru'],
      [N, 'Ferit elini nazikçe çekiyor. Parmaklarını mendiline siliyor; sanki sende bir şey kalmış gibi.', 'ferite_soru'],
      [N, 'Elini sıkmıyorsun. Leyla’nın yanına geçiyorsun. Omzun onun omzunun önünde. Ferit’in eli havada bir süre daha kalıyor, sonra ceketinin cebine giriyor.', 'ferit_kiskanc'],
      ['ferit', 'Anlıyorum. Kimse bu sabah kimseye güvenmiyor. Leyla, arkadaşın seni korumayı seviyor. Floransa’da senin de böyle biri olsaydı...', 'ferit_kiskanc'],
      ['leyla', 'Floransa’da benim kimseye ihtiyacım yoktu Ferit. Hâlâ yok.', 'ferit_kiskanc'],
      [N, 'Leyla bunu söylerken senin ceketinin koluna tutunmuş. Bunu fark etmiyor. Ferit ediyor.', 'ferit_kiskanc'],
      [N, 'Komiser kalemini kâğıttan kaldırmıyor. “Yazdım” diyor. “Yazmak ucuz. Kanıtlamak pahalı.” Ferit sana bakıyor; gülümsemesi hiç bozulmuyor ama artık gözleri gülmüyor.', 'ferit_polise'],
      ['ferit', 'Yazsınlar. Kaptanım yangını görüp yaklaştı, düdük çaldı, kimseyi göremeyince uzaklaştı. Seyir defteri gemide. Ne zaman isterseniz.', 'ferit_polise'],
      [N, 'Şahin Reis kaşlarını çatıyor. İskelede, polisin önünde, bir adamın adı yüksek sesle söylenmez. Racon böyle. Sen raconu bozdun. Kadir Baba ise cevizini bir kere döndürüyor; memnun.', 'ferit_polise'],
      [N, 'Komiser defterini kapatıyor. Ambarın kararmış duvarına bakıyor, sonra iki reise.'],
      ['halit', 'Bir haftaya kadar itfaiyenin raporu çıkar. O zamana kadar o duvarların içine kimse girmesin. Kimse dediysem, hiç kimse.'],
      ['ferit', 'Mülk benim Komiserim. Kimse girmeyecek. Söz.'],
      [N, 'Ferit bunu söylerken Kadir Baba’ya bakıyor. Uzun. Kadir Baba bakışı karşılıyor; cevizler avucunda duruyor. Ferit’in yüzünde Kadir Baba bir şey arıyor gibi. Bir yüz. Eski bir yüz.'],
      [N, 'Sonra Ferit şapkasını hafifçe kaldırıp vapuruna dönüyor. Güvertede durup bir kâğıttan kayık daha katlıyor. Bu sefer suya atmıyor; cebine koyuyor.']],
      next: 'd3' },

    // ---------- İskele: mühlet ----------
    d3: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'tahsin', 'rustem'], lines: [
      [N, 'Vapur uzaklaşıyor. İskele yeniden iki aileye kalıyor. Bir de küle.'],
      [N, 'Tahsin bir direğe yaslanmış. Gözlüğünü çıkarmış, elinde tutuyor. Yangına bakıyor ama sanki bir kâğıda bakıyor; yanlış toplanmış bir sütuna.'],
      [N, 'Rüstem Kadir Baba’nın iki adamının arasında. Bileğindeki saat yok; cebinde. Yüzü isten değil, korkudan siyah.'],
      [N, 'Rüstem’in bileğini iskelede sen tutmuştun. Şimdi o bileğe bakıyor, sonra sana. Kızgın değil. Yorgun.', 'rustemi_tuttu'],
      [N, 'Rüstem’in adını gece Kadir Baba’ya sen vermiştin. Kadir Baba yeğeninin arkasında duruyor. Kanıt istemişti. Kanıt şimdi kül oldu mu?', 'kadire_rustem'],
      [N, 'Şahin Reis paltosunun iç cebinden lacivert mendili çıkarıyor. Düğümü çözmüyor. Avucunda tartıyor.'],
      ['sahin', 'Racon der ki hırsız ezana kadar bulunur. Ezan okundu. Ama ezanın ortasında Allah bir ambar yaktı. Allah’ın işine racon karışmaz.'],
      ['sahin', 'Yedi gün. Yedi gün sonra, aynı saatte, aynı masada, ezan okunurken. Ya hırsız masada olur ya Kadir’in sağ kolu. Arası yok.'],
      ['kadir', 'Yedi gün. Kabul. Ama benim çocuğum bu yedi gün kimsenin evinde misafir olmaz. Yakamoz’da kalır. Ne senin ne benim; arada.'],
      ['sahin', 'Arada kalsın. Gözüm üstünde olacak.'],
      ['kadir', 'Benim de.'],
      [N, 'İki reis birbirine bakıyor. Yirmi yıldır ilk kez aynı şeye gözünü dikmiş iki adam: sen.'],
      ['sahin', 'Tespih yedi gün bir yerde durmalı. Hırsızın eli değmeyecek bir yerde. Kadir, sen söyle. Senin sağ kolun söylesin.'],
      [N, 'Şahin Reis mendili sana uzatıyor. Almıyorsun; yalnızca bakıyorsun. Kadife yumuşak, düğüm sıkı. Yedi gün nerede dursun?']],
      ipucu: 'Bir emaneti nereye koyduğun, kime güvendiğini herkese söyler. Ve emanetin durduğu yer, yedi gün boyunca kimin kapısını çalacağını belirler.',
      choices: [
        { t: '“Vestiyerde, on bir numarada dursun. Saniye Hanım’ın defterine yazılsın.”', to: 'd3r', set: 'tespih_vestiyerde', guven: { kadir: +1 } },
        { t: '“Sizde dursun Reis. Şahit sizin şahidiniz.”', to: 'd3r', set: 'tespih_sahinde', guven: { sahin: +1 } },
        { t: '“Boynuma asın. Yedi gün benimle dursun. Kaybolursa beni alırsınız.”', to: 'd3r', set: 'tespih_boynunda', guven: { leyla: +1, sahin: -1 } }] },

    d3r: { set: 'iskele', mood: 'safak', on: ['sahin', 'kadir', 'leyla'], lines: [
      [N, 'Şahin Reis bir an düşünüyor. Sonra başını sallıyor. “Saniye” diyor. “Kırk bir yıldır bir askı karıştırmamış. Karıştırırsa ben de karıştırırım.” Mendil yeniden cebine giriyor; gazinoya kadar.', 'tespih_vestiyerde'],
      [N, 'Şahin Reis mendili iç cebine koyuyor. Göğsünün üstüne bir kere vuruyor. “Burada” diyor. “Kimse benim göğsüme el uzatmaz. Yirmi yıldır uzatmadı.”', 'tespih_sahinde'],
      [N, 'İskelede bir uğultu. Şahin Reis düğümü çözüyor. Tespihi kendi eliyle başından geçirip boynuna asıyor. Taneler göğsünde ılık. “Racon bunu da bilir” diyor. “Suçlanan şahidini boynunda taşır. Ama yedi gün sonra o boyun benim.”', 'tespih_boynunda'],
      [N, 'Leyla gözlerini senin boynundaki tespihten ayırmıyor. Dedesinin tespihi. Kendi düğümleri. Senin teninde.', 'tespih_boynunda'],
      [N, 'Kadir Baba cevizini sana uzatıyor. Öbür ceviz hâlâ sende mi, yoksa onda mı, bir an karıştırıyorsun. İkisi de aynı ağırlıkta.'],
      ['kadir', 'Yedi gün {evlat}. Bu yedi günde herkes sana yalan söyleyecek. Ben de söyleyeceğim belki. Sen bana söyleme.'],
      [N, 'Şahin Reis adamlarına işaret ediyor. Tahsin ağabeyinin arabasına biniyor; kapıyı kendisi kapatıyor, sessizce. Kadir Baba Rüstem’i omzundan tutup kendi arabasına yürütüyor.'],
      [N, 'Leyla babasının arabasının önünde duruyor. Binmiyor. Babası camı indiriyor, bir şey söylüyor, duymuyorsun. Leyla başını iki yana sallıyor. Cam yeniden kalkıyor. Araba gidiyor.'],
      [N, 'İskele boşalıyor. İtfaiyeciler hortumlarını sarıyor. Komiser Halit ambarın kapısına bir ip gerip ucuna kendi mendilini bağlıyor; şeridi yok, bu sabah mendil yetiyor.'],
      [N, 'Martılar yangın yerinin üstünde dönüyor. Kül denize yağdıkça suyun üstünde gri bir zar oluşuyor. Ferit’in kâğıttan kayığı o zarın içinde, hâlâ batmamış, kıyıya doğru sürükleniyor.'],
      [N, 'Leyla sana dönüyor. Yokuş yukarıda, gazino yokuşun başında. Ağzının kenarında is. Elini kaldırıp siliyorsun ya da silmiyorsun; o anı hiçbir zaman tam hatırlamayacaksın.']],
      next: 'd4' },

    // ---------- Yokuş: Leyla ----------
    d4: { set: 'sokak', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Yokuş. Bu gece üçüncü kez çıkıyorsun. Gün ağarmış. Fırının önünde ilk simitler; ekmek kokusu kül kokusunu bir yerde yeniyor, bir yerde yeniliyor.'],
      [N, 'Dün gece de bu yokuşu beraber çıkmıştınız. Ayakkabıları elindeydi. Bu sabah da elinde. Aynı taşlar, ama başka bir sessizlik.', 'yurudu'],
      [N, 'Leyla’nın kulağında iki küpe. Gece sen takmıştın. Güneş ikisini aynı anda yakalıyor.', 'kupe_takti'],
      [N, 'Leyla’nın kulağında tek küpe. Öbürü senin cebinde, ezandan sonra cevap karşılığı geri verilecek olan. Ezan geçti. Cevap gelmedi.', 'leyla_davet'],
      [N, 'Gece “yine iki ayrı masadayız” demiştin. Leyla şimdi yanında yürüyor. Masa yok. Yalnızca bir yokuş var ve kimse kimseye taraf sormuyor.', 'leyla_veda'],
      [N, 'Bir kedi geçiyor önünüzden. Dün gece Leyla’nın mendil örttüğü yavru mu, bilmiyorsun. Leyla da bilmiyor. İkiniz de bakıyorsunuz.'],
      ['leyla', 'Fitili ben açtım. Daha iyi görelim diye. Sonra kapattım mı, hatırlamıyorum. Kâğıtlara bakıyordum, amcamın adına bakıyordum. Lambaya bakmıyordum.'],
      ['leyla', 'Bir lamba bütün bir ambarı yakar mı? Babam olsa yakar der. Babam her şeyin bir şeyi yaktığına inanır.'],
      [N, 'Sesi düz. Ama ellerini nereye koyacağını bilmiyor. Bir cebine koyuyor, çıkarıyor, öbür cebine koyuyor.'],
      [N, 'Paltosunun cebinden bir şey çıkıyor; senin gümüş çakmağın. Leyla ona bakıyor, sonra yanmış ambarın olduğu yöne. Çakmağı hemen geri koyuyor; dokunduğu şey sıcakmış gibi.', 'cakmak_leylada'],
      ['leyla', 'Ferit’i soracaksın. Biliyorum. Soracağın şeyi yüzünden okuyorum, Floransa’da dört yıl bir yüzün nasıl kırıldığına baktım.'],
      ['leyla', 'Atölyeme geldi bir gün. Eski bir pusula onarttı. Sonra bir dürbün. Sonra bir saat. Her hafta bir şey kırılıyordu onun evinde. Sonra anladım ki kırılan bir şey yok. Bahane.'],
      ['leyla', 'Yemeğe çıktık. Birkaç kere. Bir kere beni İstanbul’a götürmek istedi. “Baban sevinir” dedi. Babamı nereden bildiğini o zaman sormadım. Şimdi soruyorum.'],
      [N, 'Leyla yürümeyi bırakıyor. Yokuşun ortasında, eski bir çeşmenin kenarında. Sana bakıyor. İsin altında yüzü çok genç ve çok kızgın; kendine.'],
      [N, 'Bir pencere açılıyor yukarıda. Yaşlı bir kadın başını uzatıp ikinize bakıyor; isli yüzlere, Leyla’nın elindeki ayakkabılara. Bir şey demeden pencereyi kapatıyor. Bu semtte herkes her şeyi görür, kimse bir şey demez.'],
      [N, 'Leyla saçının bir tutamını kulağının arkasına atıyor. Parmakları küpeye değiyor, bir an orada kalıyor. Sonra yeniden sana dönüyor.'],
      ['leyla', 'Şimdi söyle. Lambayı bıraktığım için mi, Ferit’i tanıdığım için mi, hangisi için bana daha kızgınsın?']],
      ipucu: 'Leyla’nın sorusunda bir tuzak yok; ama cevabında bir terazi var. Suçu paylaşmak, hesap sormak ve susmak; üçü de ona başka bir şey söyler.',
      choices: [
        { t: '“Lambanın başında ben de vardım. Yarısı benim. Ferit’in hepsi onun.”', to: 'd4r', set: 'leyla_yarisi', guven: { leyla: +1 } },
        { t: '“Ferit’i anlat. Ne biliyorsan. Ne zaman, nerede, kimin yanında.”', to: 'd4r', set: 'leyla_ferit', guven: { leyla: -1, kadir: +1 } },
        { t: 'Bir şey deme; ceketini çıkar, onun titreyen omuzlarına koy', to: 'd4r', set: 'ceket_leylada', guven: { leyla: +1 } }] },

    d4r: { set: 'sokak', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla bir süre sana bakıyor. Sonra gülüyor. Gülmesi isli yüzünde beyaz bir çizgi açıyor. “Yarısı” diyor. “Bir ambarın yarısını yakmışız o zaman. Hiç fena değil.”', 'leyla_yarisi'],
      ['leyla', 'Teşekkür ederim. Kimse bu gece bir şeyin yarısını almadı. Herkes ya hepsini istedi ya hiçbirini.', 'leyla_yarisi'],
      [N, 'Leyla’nın yüzü kapanıyor. Bir pencere gibi; perdesi yavaşça çekiliyor. Ama anlatıyor. Tarihler, lokantalar, Ferit’in hiç bitmeyen kâğıttan kayıkları.', 'leyla_ferit'],
      ['leyla', 'Bir şey daha. Ferit bir gece sarhoştu. Bana dedi ki, bu şehirde benim babamın bir hesabı var, kırk yıllık. Hesap neymiş diye sormadım. Sormam gerekirdi.', 'leyla_ferit'],
      [N, 'Sonra yokuşu yanında değil, bir adım önünde çıkıyor. Bir adım. Çok değil. Ama dün geceden bu yana ilk kez.', 'leyla_ferit'],
      [N, 'Ceketini omuzlarına koyuyorsun. Leyla bir şey söylemeye başlıyor, sonra vazgeçiyor. Ceketin yakalarını tutup çenesine kadar kapatıyor. Ceket ona büyük. Kolları parmaklarını yutuyor.', 'ceket_leylada'],
      ['leyla', 'Ceketin bu gece çok dolaştı. Vestiyerde, masada, Şahin Reis’in adamlarının elinde. Şimdi bende. Bundan sonra cebine bir şey koyan olursa, ben koymuş olurum.', 'ceket_leylada'],
      [N, 'Yokuşun başında Yakamoz Gazinosu’nun tabelası. Neon harflerin yarısı yanmıyor; gece boyunca hiç yanmamıştı. YAK OZ. Leyla tabelaya bakıp kısa bir kahkaha atıyor.'],
      ['leyla', 'Yak oz. Bu semtte tabelalar bile bir şey itiraf ediyor.']],
      next: 'd5' },

    // ---------- Gazino: Nejat ----------
    d5: { set: 'gazino', on: ['nejat'], lines: [
      [N, 'Salon gecenin bıraktığı gibi. Devrik sandalyeler, yarım su kadehleri, beyaz örtünün üstünde yarım bir K harfli senet. Kimse toplamamış.'],
      [N, 'Avizenin bütün ampulleri yanıyor; Nejat’ın gece değiştirdiği ampuller. Sabah ışığında boş salonda gereksiz ve biraz utangaç.'],
      [N, 'Nejat sahnenin kenarındaki basamağa oturmuş. Önlüğü dizlerinde. Seni görünce kalkmaya çalışıyor; kalkamıyor. Gece boyunca kaç kere oturup kalktıysa, bacakları artık ona ait değil.'],
      [N, 'Nejat gece arka kapıdan çıkıp gitmişti. Yokuşun dibinde, bir merdivenin basamağında sabahlamış. Gidememiş. Gazinosuz bir Nejat nereye gider?', 'nejat_kacti'],
      ['nejat', 'Kaçamadım. Kırk yıl bu binada yaşadım, kapısından bir kere çıkıp gidemedim. Halam olsa gülerdi.', 'nejat_kacti'],
      [N, 'Nejat’ın elinde hâlâ Tahsin’in notu. Tanık olacaktı. Tanıklığı bir yangına kaldı. Kâğıdı katlayıp açıyor, katlayıp açıyor.', 'nejat_tanik'],
      [N, 'Tahsin’in notu senin cebinde. Nejat cebine bakıyor; sanki kâğıt hâlâ ona bir şey borçluymuş gibi.', 'not_alindi'],
      ['nejat', 'Ambar yandı. Polis gelecek. Sigortacı gelecek. Herkes soracak, Yakamoz’un şişesi orada ne arıyordu diye.'],
      [N, 'Ambarın eşiğinden aldığın şişe ceketinin cebinde. Nejat’ın gözü cebine kayıyor. Etiketin köşesini görüyor. Yüzü beyazlıyor.', 'ambara_girdi'],
      [N, 'Ne şişesi diye sormuyorsun. Nejat kendi kendine söyledi. Söylediğini fark etmedi bile.', '!ambara_girdi'],
      [N, 'Nejat kalkıp mahzenin merdivenine yürüyor. Bir dakika sonra sırtında tahta bir kasayla geri geliyor; soluk soluğa, kasayı sahnenin basamağına bırakıyor. Kapağında YAKAMOZ yazıyor.'],
      [N, 'İçinde sahne ışıkları için kullanılan gaz yağı. Eskiden, elektrik kesildiğinde, Mualla Hanım bu şişelerle yakılan lambaların ışığında şarkı söylermiş. Kasaya on iki şişe sığar.'],
      [N, 'Dokuz şişe var. Üç yuva boş. Boş yuvaların dibinde toz yok; şişeler yakın zamanda alınmış.'],
      ['nejat', 'Geçen hafta oradaydılar. Ben saydım. Kasanın kilidi iki anahtarla açılmaz, bir anahtarla açılır. Bir anahtar bende. Biri de...'],
      [N, 'Nejat susuyor. Yukarıdan, salondan, bir topuk sesi geliyor. Ağır ağır. Vestiyerin tarafından.'],
      ['nejat', 'Biri de Saniye’de. Kırk yıldır. Mahzenin her kilidi onun yakasındaki halkada. Ama Saniye... Saniye bir şişeyi yerinden oynatmaz. Bir askıyı bile oynatmaz.'],
      [N, 'Nejat’ın elleri önlüğünün ucunu buruşturuyor. Gözleri kasada, sonra sende. Bir şey bekliyor. Neyi bekliyor?']],
      ipucu: 'Korkmuş bir adam ya kendini savunur ya bir başkasını gösterir ya da susar. Ona hangisini yaptıracağın, bu kasanın hikâyesini kimin anlatacağını belirler.',
      choices: [
        { t: 'Nejat’ın omzuna elini koy: “Şişeleri sen almadın. Biliyorum. Kim aldı?”', to: 'd5r', set: 'nejat_guven', guven: { kadir: +1 } },
        { t: 'Kasanın kilidini göster: “Anahtar sende. Şişeler yok. Ne diyeceksin Nejat?”', to: 'd5r', set: 'nejat_suclu', guven: { sahin: +1 } },
        { t: 'Kasanın kapağını kapat: “Bunu kimseye söyleme. Benden başka kimseye.”', to: 'd5r', set: 'nejat_sus', guven: { kadir: +1, sahin: -1 } }] },

    d5r: { set: 'gazino', on: ['nejat'], lines: [
      [N, 'Elini omzuna koyuyorsun. Nejat’ın omzu ılık ve ıslak; gece boyu terlemiş bir adamın omzu. Bir an sana yaslanıyor. Sonra kendini toplayıp doğruluyor.', 'nejat_guven'],
      ['nejat', 'Bilmiyorum. Yemin ederim bilmiyorum. Ama bir şey söyleyeyim. Geçen salı bir adam geldi. Beyaz takım. Gazinoyu görmek istedi. Ben de gösterdim. Mahzeni de.', 'nejat_guven'],
      ['nejat', 'Kâğıttan bir şey katlayıp bıraktı tezgâha. Bir kayık. Ben de çocuk gibi saklamıştım.', 'nejat_guven'],
      [N, 'Nejat’ın yüzü önce kızarıyor, sonra sararıyor. “Ben mi?” diyor. “Ben mi yaktım? Kırk yıl bu binada yaşadım, bir mumu bile söndürmeden yatmadım.”', 'nejat_suclu'],
      ['nejat', 'Anahtar bende ama ben kasayı bir aydır açmadım. Açmadım! Saniye’ye sor. Saniye her şeyi yazar. Belki şişeleri de yazmıştır.', 'nejat_suclu'],
      [N, 'Nejat bunu söylerken sesi yükseliyor. Yukarıdaki topuk sesi duruyor. Biri dinliyor.', 'nejat_suclu'],
      [N, 'Kasanın kapağını kapatıyorsun. Nejat başını sallıyor; hızlı, minnettar, biraz korkmuş. Bu gece ona emir veren o kadar çok kişi oldu ki bir tane daha olsa ne fark eder?', 'nejat_sus'],
      ['nejat', 'Kimseye. Söz. Ben söz tutarım. Tutmasını bilmem ama tutarım.', 'nejat_sus'],
      [N, 'Salonun kapısında gri bir hırka beliriyor. Saniye Hanım. Saat dokuz. Kırk bir yıldır her sabah saat dokuzda vestiyerini açar. Bu sabah da açacak; yangın olsa da.'],
      [N, 'Saniye Hanım sahnenin basamağına bakıyor. Gözü kasada, sonra Nejat’ta, sonra sende. Gözlüğü ipinden sallanıyor. Yüzünde hiçbir şey kıpırdamıyor; yalnızca adımı bir an aksıyor.'],
      ['saniye', 'Günaydın evladım. Kasaları salona taşımak Mualla Hanım’ın zamanında da yasaktı. Nejat, onu yerine götür. Sen de gel, çay koydum.'],
      [N, 'Nejat kasayı yeniden sırtlanıyor. Merdivene yürürken dönüp sana bakıyor; bir şey söylemek istiyor, söylemiyor. Mahzenin kapısı arkasından gıcırdıyor.']],
      next: 'd6' },

    // ---------- Vestiyer: Saniye ----------
    d6: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Vestiyer. Dar tezgâh, numaralı askılar, kareli defter. Bu sabah askıların hepsi boş; yalnızca on bir numarada eski kâğıt etiket: M. H.'],
      [N, 'Saniye Hanım mendile sarılı tespihi on bir numaralı askıya asıyor. Etiketin hemen altına. Sonra defterini açıp kurşun kalemle yazıyor: “11. Hüsnü Bey’in tespihi. Emanet. Yedi gün.”', 'tespih_vestiyerde'],
      [N, 'Saniye Hanım yazarken kalemi bir an duraklıyor. On bir numaraya bakıyor. Kırk bir yıldır boş duran askıya. “Mualla Hanım’ın yeri” diyor. “Hüsnü Bey’in tespihi. Ne tuhaf. Sonunda yan yana.”', 'tespih_vestiyerde'],
      [N, 'Saniye Hanım’ın gözü boynundaki tespihe gidiyor. Bir şey söylemiyor. Yalnızca kendi boynundaki zinciri, anahtarların durduğu zinciri, parmaklarının arasında çeviriyor.', 'tespih_boynunda'],
      [N, 'Tezgâhın üstünde iki fincan çay. Birinin yanında bir kesme şeker. Kâğıdına sarılı. Saniye Hanım şekerini hiç atmaz, hiç kullanmaz; kâğıdı hep kapalı.'],
      ['saniye', 'İç evladım. Ambar yanmış. Kırk bir yıldır yanmasını bekliyordum, biliyor musun? Bir gün o bina yanacak diye. Bütün eski binalar yanar. Yanmazsa çürür.'],
      ['saniye', 'Mualla Hanım’ın son gecesi o ambarın iskelesinde bitti. Kürkü burada, on bir numarada kaldı. Kendisi bir kayığa bindi, gitti. Götürdüler. Ya da gitti. Kırk bir yıldır hangisi olduğunu bilmiyorum.'],
      [N, 'Saniye Hanım çayını şekersiz içiyor. Şeker tezgâhın üstünde, kâğıdıyla. Kâğıdın ucunda soluk mavi bir şey var. Bir resim mi, bir harf mi, buradan seçemiyorsun.'],
      ['saniye', 'Sabah beşte uyandım. Kırk bir yıldır beşte uyanırım. Ezanı beklerken yangının ışığını gördüm penceremden. Bir de bir vapur. Beyaz.'],
      [N, 'Saniye Hanım vapuru söylerken defterini kapatıyor. Elini kapağın üstüne koyuyor. Bir şey yazmış mı, yazmamış mı, belli değil.'],
      [N, 'Tezgâhın arkasındaki askıların arasında, en dipte, bir dolabın kapağı aralık. İçinde beyaz bir şey. Kürk. Kar beyazı, yakası kendi kendine kalkık. Kırk bir yıldır güve yememiş; biri her yıl havalandırmış.'],
      ['saniye', 'Bakma öyle. Her bahar çıkarırım, güneşe asarım, geri koyarım. Sahibi dönerse üstüne giyecek bir şeyi olsun.'],
      [N, 'Kalbinin bir yerinde bir şey kıpırdıyor. Bu kadın gece senin hayatını kurtardı. Defteri ya açtı ya kapalı tuttu. Şimdi de bir şeyi kapalı tutuyor. Ne soracaksın?']],
      ipucu: 'Kırk bir yıldır her şeyi yazan biri, sorulmayan şeyi yazmaz. Neyi sorduğun, bu defterin sana hangi sayfasını açacağını belirler.',
      choices: [
        { t: '“Bu sabahı da defterinize yazdınız mı Saniye Hanım? Vapuru?”', to: 'd6r', set: 'saniye_sabah', guven: { sahin: +1 } },
        { t: '“Mualla Hanım’ı anlatın. O son geceyi. Kayığa kim bindirdi onu?”', to: 'd6r', set: 'saniye_mualla', guven: { leyla: +1 } },
        { t: '“Mahzendeki yağ kasasının öbür anahtarı sizde. Şişelerden üçü yok.”', to: 'd6r', set: 'saniye_anahtar', guven: { kadir: +1 } }] },

    d6r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saniye Hanım defteri açıyor. Bugünün sayfası. Kurşun kalemle, düzgün harflerle: “05.40. Ambar yanıyor. Ezan.” Sonra bir satır boşluk. Sonra hiçbir şey.', 'saniye_sabah'],
      ['saniye', 'Vapuru yazmadım. Vapurlar benim defterime girmez evladım. Benim defterime yalnızca bu kapıdan giren girer.', 'saniye_sabah'],
      [N, 'Boş satır. Kırk bir yılda bir askıyı karıştırmamış bir kadının defterinde, bu sabah bir boş satır var.', 'saniye_sabah'],
      [N, 'Saniye Hanım fincanını bırakıyor. Uzun süre on bir numaraya bakıyor.', 'saniye_mualla'],
      ['saniye', 'O gece üst katta bir oyun vardı. Kâğıt oyunu. Ben aşağıdaydım, kürkü asıyordum. Sonra merdivenden Hüsnü Bey indi, yanında genç Kadir. İkisinin de yüzü bembeyaz. Mualla Hanım koştu, ikisine sarıldı. Sonra gitti. Bir daha gelmedi.', 'saniye_mualla'],
      ['saniye', 'Üst katta oynayan üçüncü adamı sorma bana. Adını kırk bir yıldır ağzıma almadım. Bu tezgâhta değil.', 'saniye_mualla'],
      [N, 'Saniye Hanım yakasındaki zincire dokunuyor. Anahtarlar şıkırdıyor. Yüzünde hiçbir şey değişmiyor. Yalnızca bir anahtarı, en küçüğünü, parmaklarının arasında tutuyor.', 'saniye_anahtar'],
      ['saniye', 'Anahtar bende. Kırk yıldır bende. Ama ben mahzene inmem evladım. Dizlerim inmez. Biri anahtarı istese veririm. Geri getirir. Ben defterime yazarım.', 'saniye_anahtar'],
      ['saniye', 'Geçen hafta istediler mi? İstediler. Kim istedi? Defterime bak derdim sana. Ama o sayfa bu sabah ıslandı. Çayımı döktüm.', 'saniye_anahtar'],
      [N, 'Saniye Hanım şeker kâğıdını parmağının ucuyla tezgâhın kenarına itiyor. Sana değil; kendinden uzağa. Sonra defterini çekmeceye koyup kilitliyor.'],
      [N, 'Merdivenden ayak sesleri. Kadir Baba’nın adamlarından biri iniyor. “Baba yukarıda seni istiyor” diyor. “Rüstem’in odasında.”']],
      next: 'd7' },

    // ---------- Üst kat: Rüstem ----------
    d7: { set: 'gazino_ust', on: ['kadir', 'rustem'], lines: [
      [N, 'Nejat’ın üst kattaki odası. Lamba sallanıyor. Yeşil çuhanın üstünde iskambil destesi hâlâ duruyor; Tahsin’in gece köşelerini hizalayarak dizdiği gibi.'],
      [N, 'Duvarda eski fotoğraf: Mualla Hanım sahnede, Hüsnü Reis ön masada, genç Kadir arka masada. Bu sabah fotoğrafa güneş vuruyor. Kimsenin yüzü gölgede değil.'],
      [N, 'Rüstem pencerenin önündeki sandalyede. Kapıda iki adam. Kadir Baba kumar masasının başında, sırtı kapıya değil, pencereye dönük. Bu odada iki kapı var: biri kapı, biri yeğeni.'],
      [N, 'Rüstem’in bileğinde saat yok. Cebinden çıkarıp masaya koymuş. Kadir Baba’nın eski altın kasalı saati, yeşil çuhanın üstünde, tik tak.'],
      ['kadir', 'Konuşmuyor. Sabahtan beri tek kelime. Bana bakmıyor. Sana bakar belki. Siz ikiniz bu yokuşta top oynardınız. Kaybedince kuralları değiştirirdi. Şimdi kural yok. Bakalım ne değiştirecek.'],
      [N, 'Rüstem başını kaldırıyor. Gözlerinin altı mor. Gece silah çekmiş adam bu değil; bu, silahının elinden alındığı andan beri uyumamış bir çocuk.'],
      ['rustem', 'Kuzum. Ambarı ben yakmadım. Duydun mu? Ben yalnızca kâğıda imza attım. Şahit diye. Para verdiler. Bir yangın için imza atmadım.'],
      ['rustem', 'Bir adam var. Söylersem beni yakarlar. Söylemezsem dayım yakar. Hangisi daha sıcak, bilmiyorum.'],
      [N, 'Kadir Baba cevizini bir kere döndürüyor. Rüstem’in omuzları sesle birlikte iniyor.'],
      [N, 'Rüstem’in gözü bir an duvardaki fotoğrafa gidiyor. Ön masaya değil, arka masaya. Genç Kadir’e. Sonra Kadir Baba’ya. Sonra yere.'],
      ['rustem', 'O adam dayımı tanıyor. Çok eskiden. Dayım da onu tanır. Yüzünden. Babasının yüzünden.'],
      [N, 'Kadir Baba’nın cevizleri duruyor. Bu sabah ilk kez. Ne yapacaksın?']],
      ipucu: 'Rüstem’in korkusu ikiye bölünmüş: biri dayısından, biri adını veremediği adamdan. Hangisini hafiflettiğin, ağzından neyin çıkacağını belirler.',
      choices: [
        { t: '“Baba, bizi yalnız bırak. Beş dakika.”', to: 'd7r', set: 'rustem_yalniz', guven: { kadir: -1 } },
        { t: 'Cebinden bir nane şekeri çıkar, çuhanın üstünden Rüstem’e kaydır', to: 'd7r', set: 'rustem_seker', guven: { leyla: +1 } },
        { t: '“Baba, onu Şahin Reis’e teslim et. Yedi gün onların gözünde dursun.”', to: 'd7r', set: 'rustem_teslim', guven: { sahin: +1, kadir: -1 } }] },

    d7r: { set: 'gazino_ust', on: ['rustem', 'kadir'], lines: [
      [N, 'Kadir Baba sana uzun uzun bakıyor. Sonra kalkıyor. Kapıda duruyor, adamlarına başıyla işaret ediyor. Kapı kapanıyor. Ayak sesleri merdivenin başında duruyor; uzağa gitmiyorlar.', 'rustem_yalniz'],
      ['rustem', 'Ambarın zemininde bir kasa var kuzum. Demir. İki anahtarla açılıyor. Dayımın ambar anahtarı, bir de Şahin Reis’inki. Bir hafta önce Tahsin ikisini birden buldu. Bir gece açtık.', 'rustem_yalniz'],
      ['rustem', 'İçinde kâğıtlar vardı. Eski. Tahsin okudu, yüzü değişti, cebine koydu. Bana göstermedi. Ondan sonra o adam beni bir daha aramadı. Tahsin’i aradı.', 'rustem_yalniz'],
      [N, 'Nane şekerini çuhanın üstünden kaydırıyorsun. Rüstem bakıyor. Sonra gülüyor; yorgun, kısa. Şekeri açıp ağzına atıyor. Çatırdatmıyor. Emiyor.', 'rustem_seker'],
      ['rustem', 'Küçükken sen bana leblebi verirdin, ben sana nane şekeri. Sonra büyüdük. Sonra bölündük. Kuzum. Beyaz vapurun sahibi. O. Adını sen bul. Ben söyleyemem.', 'rustem_seker'],
      [N, 'Kadir Baba yüzünü pencereye çeviriyor. Aşağıda deniz, denizin ortasında beyaz bir nokta. Cevizlerini cebine koyuyor.', 'rustem_seker'],
      [N, 'Kadir Baba ayağa kalkıyor. “Kendi kanımı karşı tarafa vermek” diyor. Sesi alçak. “Yirmi yılda bunu kimse benden istemedi.” Ama telefonu kaldırıyor. Şahin Reis’in numarasını ezberden çeviriyor.', 'rustem_teslim'],
      [N, 'Rüstem sana bakıyor. Gözlerinde öfke yok. Şaşkınlık var. “Kuzum” diyor yalnızca. Başka bir şey demiyor.', 'rustem_teslim'],
      [N, 'Telefonun öbür ucunda Şahin Reis bir şey söylüyor. Kadir Baba dinliyor. “Akşam” diyor. “Akşam adamların gelsin, alsın. Bu gece benim çatımın altında kalsın. Son gece.”', 'rustem_teslim'],
      [N, 'Kadir Baba saati çuhanın üstünden alıp yeğeninin önüne koyuyor. Rüstem bakmıyor. Saat tik tak.'],
      [N, 'Pencereden bakıyorsun. Beyaz vapur denizin ortasında durmuş. Ne gidiyor ne geliyor. Bekliyor.']],
      next: 'd8' },

    // ---------- Gazino: Ferit'in ziyareti ----------
    d8: { set: 'gazino', on: ['ferit', 'leyla', 'nejat'], lines: [
      [N, 'Öğleden sonra. Salon toplanmış. Masalar yine ters, sandalyeler yine üst üste. Yalnızca ortadaki masa kurulu kalmış; Kadir Baba istedi, yedi gün kimse dokunmayacak.'],
      [N, 'Leyla sahnenin önündeki masada oturuyor. Yıkanmış, saçları ıslak, ceketin hâlâ omuzlarında. Babasına haber yollamış: gazinoda kalıyorum, kefilim.', 'ceket_leylada'],
      [N, 'Leyla sahnenin önündeki masada oturuyor. Yıkanmış, saçları ıslak. Babasına haber yollamış: gazinoda kalıyorum. Kimse ona neden diye soramamış.', '!ceket_leylada'],
      [N, 'Cevdet kafesinde. Sabahtan beri tek kelime etmedi. Yangın diye bağırdığı kelimeyi yutmuş gibi; tünekte bir ayağının üstünde, gözü kapıda.'],
      [N, 'Gece Cevdet sana yol göstermişti; avucundaki leblebiye konup yuvasını açmıştı. Şimdi seni görünce başını bir yana yatırıyor. Tanıyor.', 'cevdet_rehber'],
      [N, 'Gece Leyla senin omuzlarına çıkıp karnişe uzanmıştı. Şimdi aynı salonda, aynı perdenin önünde, aranızda bir masa var. Masa çok geniş geliyor.', 'leyla_cikti'],
      [N, 'Kapı açılıyor. Nejat bir adım geri çekiliyor. Krem rengi takım. Elinde bir buket; beyaz, iri, yaprakları mumlu. Beyaz Körfez’in sahibi salona giriyor.'],
      ['ferit', 'Nejat Bey. Yine geldim. Bu sefer ziyaretçi olarak değil, komşu olarak. Ambar yanınca komşu olduk.'],
      [N, 'Nejat’ın yüzü sararıyor. Geçen salı bu adama gazinoyu gezdirmişti. Bunu ikisi de hatırlıyor; ikisi de söylemiyor.'],
      [N, 'Ferit buketi Leyla’nın masasına bırakıyor. Leyla dokunmuyor. Ferit sandalyeyi çekip onun karşısına değil, senin karşına oturuyor.'],
      ['ferit', 'Size bir şey önereyim. Yedi gün. Yedi gün boyunca iki aile sizi suçlu sanacak. Ben sanmıyorum. Bende iş var. Vapurlarımda, iskelelerimde. Okuma bilen, susmayı bilen birine.'],
      [N, 'Ferit masadan bir peçete alıp katlıyor. Parmakları hızlı ve dikkatli. Bir kayık. Peçeteden bir kayık. Senin önüne, masanın ortasına koyuyor.'],
      ['ferit', 'Kadir Bey sizi iskelede buldu, değil mi? Ayakkabı sandığının başında. Ben de babamı iskelede kaybettim. İskele insanları birbirini tanır.'],
      [N, 'Leyla buketten bir çiçek koparıyor. Yapraklarını tek tek değil, ikişer ikişer koparıyor. Ferit’e bakmıyor; sana bakıyor. Gözleri bir şey soruyor.'],
      [N, 'Nejat tezgâhın arkasından iki kahve getiriyor. Ferit’inkini önüne koyarken eli titriyor; fincan tabağında bir kere tınlıyor. Ferit fincanı tutup Nejat’a gülümsüyor. Nejat geri çekiliyor, sanki bir köpekten uzaklaşır gibi.'],
      [N, 'Ferit kahvesine şeker atmıyor. Tabağın kenarındaki kesme şekeri kâğıdıyla birlikte cebine koyuyor. Bunu hiç düşünmeden yapıyor; yıllardır yaptığı bir şey gibi.'],
      [N, 'Kâğıttan kayık önünde. Ne yapacaksın?']],
      ipucu: 'Bir teklif bazen bir sorudur: senin fiyatın ne? Kayığı nasıl karşıladığın, bu adamın sana bundan sonra hangi kapıdan geleceğini belirler.',
      choices: [
        { t: 'Kayığı al, cebine koy: “Düşüneyim Ferit Bey.”', to: 'd8r', set: 'ferit_kayik', guven: { kadir: -1 } },
        { t: 'Kayığı parmağınla ezip düzle: “Benim işim var. Kadir Baba’nın yanında.”', to: 'd8r', set: 'ferit_ret', guven: { kadir: +1 } },
        { t: 'Leyla’ya dön: “Akşam yemeğe çıkalım mı? Sen ve ben. Karşı kıyıda.”', to: 'd8r', set: 'ferit_leyla', guven: { leyla: +1 } }] },

    d8r: { set: 'gazino', on: ['ferit', 'leyla'], lines: [
      [N, 'Kayığı alıyorsun. Cebine koyuyorsun. Ferit başını hafifçe eğiyor; bir satıcının, malın ilk kez eline alındığını gördüğü an.', 'ferit_kayik'],
      ['ferit', 'Düşünün. Düşünmek bedava. Benim vapurlarımda bile.', 'ferit_kayik'],
      [N, 'Leyla’nın elindeki çiçek yapraksız kalıyor. Sapı masaya bırakıyor. Sana bir şey söylemiyor. Bir şey söylememesi bir şey söylüyor.', 'ferit_kayik'],
      [N, 'Kayığı tek parmakla eziyorsun. Peçete masanın üstünde dümdüz, bir kâğıt parçası. Ferit bakıyor. Gülümsemesi yerinde.', 'ferit_ret'],
      ['ferit', 'Sadakat. Kadir Bey şanslı. Babamın da böyle bir sağ kolu olsaydı, belki kırk bir yıl önce bir masadan kalkmazdı.', 'ferit_ret'],
      [N, 'Kırk bir yıl. Bu sabah bu sayıyı ikinci kez duyuyorsun. Önce Saniye Hanım’dan, şimdi bu adamdan.', 'ferit_ret'],
      [N, 'Leyla elindeki çiçeği bırakıp sana bakıyor. Bir an. Sonra gülüyor; Ferit’in önünde, açık açık. “Karşı kıyıda” diyor. “Senin semtinde mi, benimkinde mi?”', 'ferit_leyla'],
      ['ferit', 'Karşı kıyıda iyi bir balıkçı bilirim. Benim vapurlarım götürür. Bedava.', 'ferit_leyla'],
      ['leyla', 'Yürürüz Ferit. Biz yokuş insanıyız. Vapura binmeyiz.', 'ferit_leyla'],
      [N, 'Ferit ilk kez bir şeyin hesabını kaçırmış gibi duruyor. Sonra peçeteden kayığı alıp kendi cebine koyuyor. Kalkıyor.', 'ferit_leyla'],
      [N, 'Ferit kapıya yürürken Cevdet’in kafesinin önünde duruyor. Papağan ona bakıyor. Ferit parmağını telin arasından uzatıyor. Cevdet gagasını açıp parmağa doğru uzanıyor; ısırmak için değil. Tanımak için.'],
      [N, 'Sonra Cevdet geri çekiliyor. Tüylerini kabartıyor. Ve kırk yıldır kimsenin bilmediği bir kelime söylüyor, alçak sesle, Ferit’in yüzüne: “Cemil.”'],
      [N, 'Ferit’in parmağı telde donuyor. Bir saniye. Sonra gülüyor. “Kuşlar” diyor. “Ne duyarlarsa.” Ve çıkıyor.'],
      [N, 'Leyla kafese bakıyor. Nejat kafese bakıyor. Vestiyerin önünde Saniye Hanım’ın elindeki çay fincanı tabağına çarpıp bir kere tınlıyor.']],
      next: 'd9' },

    // ---------- Gece: Kadir Baba ----------
    d9: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Gece. Salon karanlık; yalnızca ortadaki masanın üstünde tek bir lamba. Gazinonun dışında, kapının iki yanında iki adam. Biri Kadir Baba’nın, biri Şahin Reis’in. Sırt sırta sigara içiyorlar.'],
      [N, 'Leyla üst katta, Nejat’ın misafir odasında. Nejat mutfakta, tezgâhın üstünde uyuyor. Rüstem en üst katta, kilitli odada. Gazino ilk kez bu kadar kalabalık ve bu kadar sessiz.'],
      [N, 'Rüstem’i Şahin Reis’e teslim etmeye razı olmuştu Kadir Baba. Akşam adamlar gelmedi. Şahin Reis haber yolladı: yarın sabah. Bir gece daha.', 'rustem_teslim'],
      [N, 'Salonun penceresinden deniz görünüyor. Yangın yerinde hâlâ ince bir duman tütüyor; ay ışığında gümüş bir iplik gibi. Ambar artık bir bina değil, bir yara.'],
      [N, 'Kadir Baba ortadaki masada oturuyor. Önünde senet, yarım K. Kalemi yanında. Cevizleri dönmüyor; masanın üstünde yan yana duruyorlar.'],
      ['kadir', 'Otur {evlat}.'],
      [N, 'Oturuyorsun. Masada, onun karşısında. On iki yılda karşısında kaç kere oturdun? Belki iki. Hep arkasındaydın.'],
      ['kadir', 'Bugün o adam geldi. Ferit. Yüzüne baktım. Bir yüzü hatırladım. Kırk bir yıl önce bu salonda, üst katta, yeşil çuhanın başında oturan bir yüz.'],
      ['kadir', 'Yaşlanınca insan yüzleri karıştırır derler. Ben karıştırmam. Ben yüz unutmam. Ama bazen unutmak isterim.'],
      [N, 'Kadir Baba senedin üstündeki yarım K’ya bakıyor. Kalemi alıyor. Noktayı koyacak gibi. Koymuyor. Kalemi yeniden bırakıyor.'],
      ['kadir', 'Bugün kimi gördün, kimi duydun? Bana söyleyeceğin bir şey var mı? Yalan söyleme demiştim. Söylemiyorsan da söyle; söylemediğini bileyim.'],
      [N, 'Ceketinin cebinde Tahsin’in zarfı hâlâ duruyor. Gece almıştın. Ağırlığı bu gece daha da artmış gibi.', 'tahsin_oyun'],
      [N, 'Tahsin’in zarfını gece geri itmiştin. Kadir Baba bunu bilmiyor. Bilse belki bir şey derdi.', 'tahsin_ret'],
      [N, 'Dışarıda kapıdaki iki adamdan biri öksürüyor. Öbürü bir şey söylüyor, ikisi birden gülüyor; alçak sesle, yirmi yıldır birbirine gülmemiş iki adamın şaşkın gülüşü. Kadir Baba başını kapıya çeviriyor. Sesi dinliyor.'],
      ['kadir', 'Duyuyor musun? Benim adamımla Şahin’in adamı. Bir gecede güldüler. Yirmi yıl, bir gece. İnsan bazen neyi kaybettiğini başkasının gülüşünden öğrenir.'],
      [N, 'Kadir Baba’nın yüzü lambanın altında. Yetmiş bir yaş bu gece kendi yaşı gibi. Ne söyleyeceksin?']],
      ipucu: 'Kadir Baba yalnızca bir şey bilmek istiyor: sen hâlâ onun gözü müsün? Ona verdiğin isim ya bir yükü onunla paylaşır ya onu yükten korur.',
      choices: [
        { t: '“Tahsin bana yangında ‘Ben yakmadım’ dedi Baba. İnandım.”', to: 'd9r', set: 'kadire_tahsin', guven: { kadir: +1 } },
        { t: '“Söyleyecek bir şeyim yok Baba. Henüz.”', to: 'd9r', set: 'kadire_sus', guven: { kadir: -1 } },
        { t: '“Ferit’in babası kim Baba? Cevdet bugün ona Cemil dedi.”', to: 'd9r', set: 'kadire_ferit', guven: { kadir: +1, sahin: +1 } }] },

    d9r: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba bir süre susuyor. “Tahsin” diyor sonra. “Tahsin kırk yıldır hesap tutar. Hesabında olmayan bir şeyden korkar. Korkuyorsa, hesabı onun değil.”', 'kadire_tahsin'],
      [N, 'Kadir Baba başını sallıyor. “Henüz” diyor. “İyi bir kelime. Ben de bu kelimeyle yirmi yıl yaşadım.” Cevizlerden birini alıp cebine koyuyor. Öbürünü masada, senin önünde bırakıyor.', 'kadire_sus'],
      [N, 'Kadir Baba’nın yüzünden bir şey geçiyor. Kırk bir yıl. Bir masa. Bir kâğıt. Elini masanın üstünde yumruk yapıyor, sonra açıyor.', 'kadire_ferit'],
      ['kadir', 'Cemil. Kara Cemil. O kuş kırk bir yıldır bu adı unutmamış demek. Ben unuttum sanıyordum. Yarın {evlat}. Yarın anlatırım. Bu gece değil.', 'kadire_ferit'],
      [N, 'Kadir Baba ayağa kalkıyor. Paltosunu alıyor. Kapıda durup salona bakıyor; avizeye, perdeye, kafese.'],
      ['kadir', 'Yatmadan Rüstem’e bir bak. Kapısının önünde iki adam var ama ben senin gözüne güvenirim. Gece iyi uyu. Yedi günün biri bitti.'],
      [N, 'Kadir Baba çıkıyor. Kapıdaki adamlar doğruluyor. Araba motoru, çakıl taşları, sonra sessizlik.'],
      [N, 'Merdiveni çıkıyorsun. Birinci kat. Leyla’nın kapısının altından ışık sızıyor. Bir an duruyorsun. Kapının öbür tarafında bir sayfa çevriliyor. Geçiyorsun.'],
      [N, 'İkinci kat. Koridorun sonunda Rüstem’in kapısı. Önünde iki sandalye, iki adam. İkisi de uyuyor. Biri horluyor; öbürü başını duvara yaslamış, ağzı açık.'],
      [N, 'Kapının kolunu deniyorsun. Kilitli. Anahtar adamlardan birinin cebinde. Usulca alıyorsun; adam kıpırdamıyor bile. Kapıyı açıyorsun.']],
      next: 'd10' },

    // ---------- Bölüm sonu ----------
    d10: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], son: true, delil: 'isaretli_kart', lines: [
      [N, 'Oda boş.'],
      [N, 'Pencere açık. Perde rüzgârda dışarı doğru uçuyor, sonra içeri. Pervazda bir ayakkabı izi; çamurlu, tek. Aşağıda yağmur borusu, aşağıda arka sokak.'],
      [N, 'Yatak bozulmamış. Rüstem hiç yatmamış. Sandalye pencereye çekilmiş; bütün gece orada oturmuş, denize bakmış. Sonra bir şey görmüş. Ya da biri ona bir şey göstermiş.'],
      [N, 'Ve yeşil çuhanın üstünde, iskambil destesinin yanında, tek bir kâğıt. Ters değil; yüzü yukarıda.'],
      [N, 'Maça kızı. Eski. Rengi solmuş, kenarları kararmış; ateşe tutulup son anda çekilmiş gibi. Sağ alt köşesinde küçük, keskin bir çentik. Bir tırnağın açtığı.'],
      [N, 'Kâğıdı çeviriyorsun. Arkasında, mürekkeple, düzgün ve yabancı bir el yazısı: “Kırk bir yıl. Hesap ortada.”'],
      [N, 'Kâğıt elinde. Merdivenden ayak sesleri. Ağır. Tanıdık. Kadir Baba arabasını yarı yoldan döndürmüş; bir şey unutmuş. Kapıda duruyor.'],
      [N, 'Kadir Baba Cemil adını yarın anlatacaktı. Yarın beklemedi.', 'kadire_ferit'],
      [N, 'Kadir Baba açık pencereye bakmıyor. Boş yatağa bakmıyor. Senin elindeki kâğıda bakıyor.'],
      [N, 'Cebindeki ceviz parmaklarının arasından kayıp yere düşüyor. Tahtaların üstünde yuvarlanıyor, yuvarlanıyor, masanın ayağına çarpıp duruyor.'],
      ['kadir', 'Bu kâğıdı ben işaretledim. Kırk bir yıl önce. Bu masada.'],
      [N, 'Pencerenin dışında, karanlık denizin ortasında, beyaz bir vapurun ışıkları yanıp sönüyor. Bir. İki. Üç. Sonra sönüyor.']],
      gelecek: 'Gelecek bölümde: Kadir Baba kırk bir yıl önceki kâğıt oyununu anlatmaya başlıyor ve yarıda kesiyor; Saniye Hanım’ın defterinde bir sayfa eksik, Leyla’yla boş sahnede Mualla Hanım’ın şarkısı çalıyor. Rüstem nerede ve kâğıdı çuhaya kim bıraktı?' }
  }
};
