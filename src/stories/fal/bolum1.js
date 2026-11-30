import { N } from '../_ortak.js';

// Fincandaki Büyü · Mini dizi · Bölüm 1: "On Altı"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Tohum: eski kısa hikâye (src/stories/fal.js). Yaş günü, bakır cezve, ilk dilek, Ece'nin seçmesi, matematik sınavı.
// Bitiş (son: true): büyünün beklenmedik yan etkisi. İlk dileğin bedeli olarak fincan oyuncunun ağzından
// "hayır" kelimesini almıştır; Kaan cezveyi ödünç istediğinde oyuncu "hayır" diyemez.
//
// YENİ MEKÂN GEREKİYOR: okul — sınıf, koridor, dolap sırası ve konferans salonu (sahne, perde, kulis).
//   Şimdilik okul bahçesi 'bahce', konferans salonu (sınav ve seçme) 'gazino' ile oynanıyor.
// YENİ KARAKTERLER: kaan (Kaan, yeni öğrenci), defne (Defne Aksoy, gösteri sorumlusu, ikiz fincanın sahibi) index.js'te;
//   hoca (Nurhan Hoca, matematik öğretmeni) bu bölümün cast'ında.
//
// Büyünün kuralları (dizi boyunca): 1) Fincana söylenen kelimesi kelimesine olur. 2) Bir fincan, bir dilek.
// 3) Telve kurumadan fincan ters çevrilirse dilek geri döner; bedel dönmez. 4) Her dilek, dileyenin ağzından
// o gün en çok kullandığı kelimeyi alır. 5) İki mineli fincan ikizdir: birine söylenen ötekinin telvesinde görünür;
// söylenen olur, yazılan gider. 6) Kurumuş bir dilek ancak iki fincan aynı cezveden doldurulup aynı anda
// ters çevrilince çözülür. (5 ve 6 sonraki bölümlerde açılır.)
//
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   bedeli_sordu / inanmadi / harfleri_gordu      cezveye ilk tepki
//   ece_biliyor / ece_bilmiyor                     Ece büyüyü biliyor mu
//   dilek_sinav / dilek_ses / dilek_dikkatli        ilk dilek
//   tasinma_acik / ters_cevirdi                    sınav dileğinden sonra
//   pencere / anne_ayar                            ses dileğinden sonra
//   kaan_flort / kaan_supheli / ece_tanisti        Kaan'la ilk karşılaşma
//   defne_soruldu / defneden_kacti / kuzen_ogrendi Defne'yle ilk karşılaşma
//   durust / hepsini_yazdi / kaana_not             sınav kâğıdı
//   duet / isaret / kaan_pesinde                   seçme
//   foto_sende / anneye_sadik                      Kaan'ın fotoğrafı
// Güven/ilişki: anne, ece, kaan, defne.

export const cast = {
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum1 = {
  start: 'a1',
  nodes: {
    a1: { set: 'oda', bolum: 'Bölüm 1 · On Altı', on: ['anne'], lines: [
      [N, 'Saat gece yarısını bir geçiyor. On altı yaşındasın ve anneannen kapının eşiğinde, elinde kadife bir keseyle duruyor.'],
      [N, 'Uyuyakalmışsın. Anneannen ışığı yakmıyor; koridorun ışığı omzunun üstünden içeri sızıyor. Saçları gecelik topuzunda, sırtında her kış giydiği mor hırka.'],
      [N, 'Kesenin ağzı kırmızı bir iple bağlı. İp o kadar eski ki rengi pembeye dönmüş. Anneannen düğümü dişleriyle çözüyor.'],
      ['anne', 'İyi ki doğdun kuzum. Saat on ikiyi geçmeden veremezdim. Kural böyle.'],
      [N, 'Keseden bakır bir cezve çıkıyor. Sapı ince, gövdesi kararmış, dibi bir avuç kadar. Mutfaktaki hiçbir şeye benzemiyor.'],
      [N, 'Cezve elinde beklediğinden ağır. Bakırı ılık, sanki biri az önce içinde kahve pişirmiş. Oysa evde bu saatte herkes uyuyor.'],
      [N, 'Lambanın ışığı bakırın üstünde kayıyor. Bir an cezvenin içinde bir şey kıpırdıyor gibi oluyor. Gözlerini kırpıyorsun. Boş.'],
      ['anne', 'Bu cezve ailemizde yedi kuşaktır elden ele geçer. On altıncı yaş gününde. Bana da annem böyle, gece yarısı, kapının eşiğinde verdi.'],
      ['anne', 'İçinde pişen kahvenin falı çıkmaz kuzum. Falı gerçek olur.'],
      [N, 'Gülmek üzeresin. Sonra anneannenin yüzüne bakıyorsun. Gülmüyor. Gözlüğünü çıkarıp hırkasının ucuyla siliyor; bunu yalnızca ciddi bir şey söyleyeceği zaman yapar.'],
      ['anne', 'Üç şeyi aklına yaz. Bir fincan, bir dilek. Fincana ne söylersen kelimesi kelimesine o olur. Ne eksik ne fazla.'],
      ['anne', 'Bir de, beğenmezsen telve kurumadan fincanı ters çevir. Dilek geri döner. Telve kuruduysa iş işten geçmiştir.'],
      [N, 'Üç şey dedi ama iki şey saydı. Parmaklarını cezvenin sapında gezdiriyor. Dudakları üçüncüsü için aralanıyor ve öyle kalıyor.']],
      ipucu: 'Anneannen bir şeyi eksik bıraktı. Sorarsan cevabı bu gece değil, ileride işine yarar.',
      choices: [
        { t: 'Üçüncüsünü sor: “Bunun bir bedeli var, değil mi?”', to: 'a1b', set: 'bedeli_sordu', guven: { anne: +1 } },
        { t: 'Gül: “Anneanne, bu bir cezve. İçinde kahve pişiyor, o kadar.”', to: 'a1b', set: 'inanmadi', guven: { anne: -1 }, toast: 'Anneannen gözlüğünü geri taktı.' },
        { t: 'Hiçbir şey sorma, cezvenin sapını lambanın ışığına tut', to: 'a1b', set: 'harfleri_gordu', delil: 'harfler' }] },

    a1b: { set: 'oda', on: ['anne'], lines: [
      [N, 'Anneannen bir süre sana bakıyor. Sonra kapının pervazına yaslanıyor; dizleri gıcırdıyor.', 'bedeli_sordu'],
      ['anne', 'Var. Her dilek bir şey alır. Ne aldığını kimse sana söylemez. Kendin bulursun.', 'bedeli_sordu'],
      ['anne', 'Benimkini sorma. Bu gece senin gecen, benim değil.', 'bedeli_sordu'],
      [N, 'Anneannen omuz silkiyor. Kesenin ipini parmağına doluyor, sonra çözüyor, sonra yine doluyor.', 'inanmadi'],
      ['anne', 'Ben de senin yaşında öyle demiştim. Annem tek kelime etmedi. Sabah olunca ben de ona tek kelime edemedim.', 'inanmadi'],
      [N, 'Sapın iç yüzünde, ışığın değdiği yerde iki harf parlıyor. Biri S, biri N. Aralarında küçücük bir kalp kazınmış; kalbin ortasından derin bir çizik geçiyor.', 'harfleri_gordu'],
      [N, 'S, anneannenin adı. Saniye. Peki N kim? Anneannen senin neye baktığını görüyor ve elini cezvenin sapına, harflerin üstüne koyuyor.', 'harfleri_gordu'],
      [N, 'Anneannen cezveyi keseye geri koyuyor ve keseyi yatağının üstüne bırakıyor. Kesenin astarında iki yuva var. Birinde mineli, kenarı yaldızlı küçük bir fincan oturuyor. Öteki boş.'],
      [N, 'Boş yuvanın kadifesi hâlâ bir fincan biçiminde çökük. Sanki biri onu dün çıkarmış. Oysa kadife yıllardır o boşluğu bekliyor gibi tozlu.'],
      ['anne', 'Uyu artık. Yarın kalabalık bir gün. On altı yaş her zaman kalabalıktır.'],
      [N, 'Kapıyı kapatırken bir an duraksıyor. “Bir fincan, bir dilek” diye fısıldıyor. Sana değil; sanki kendine, çok eskiden birine.'],
      [N, 'Karanlıkta yatıyorsun. Keseyi yastığının yanına koymuşsun. Uyumadan önce son düşündüğün şey o boş yuva oluyor. İkinci fincan nerede?']],
      next: 'a2' },

    a2: { set: 'oda', bolum: 'Akşam · Doğum günü', on: [], lines: [
      [N, 'Akşam. Kese bütün gün masanın üstünde durdu. Okuldan döndüğünden beri üç kere elini uzattın, üç kere geri çektin.'],
      [N, 'Annen işten geç gelecek. Babanın sesi telefonda: “İyi ki doğdun, hafta sonu kutlarız.” Anneannen öğleden beri odasında; kapısının altından radyo sesi sızıyor, eski bir şarkı, hep aynı nakarat.'],
      [N, 'Kapı zili iki kısa, bir uzun çalıyor. Ece. Bu sizin şifreniz; ilkokulda uydurdunuz, hâlâ değiştirmediniz.'],
      [N, 'Bütün gün okulda dikkat edemedin. Biyoloji öğretmeni sana iki kere soru sordu, iki kere boş baktın. Dersin ortasında defterinin kenarına bir fincan çizdiğini fark ettin. Silmedin.'],
      [N, 'Kapıyı açmadan önce keseyi çekmeceye mi koyacaksın, masada mı bırakacaksın, karar veremiyorsun. Masada bırakıyorsun. Kararı veren sen misin, kese mi, bilmiyorsun.']],
      next: 'a3' },

    a3: { set: 'oda', on: ['ece'], lines: [
      [N, 'Ece elinde tek mumlu bir kekle giriyor. Mumu çakmakla yakmaya çalışıyor; eli o kadar titriyor ki ancak üçüncü denemede tutturuyor.'],
      ['ece', 'İyi ki doğdun! Dilek tut. Ama büyük tut, bu kek pahalıydı. Pastanenin en küçüğü ve en pahalısı. Bir felsefesi var herhalde.'],
      [N, 'Mumu üflüyorsun. Duman kıvrılarak tavana gidiyor. Gözün masadaki keseye kayıyor. Ece bunu görmüyor; o kendi ellerine bakıyor.'],
      ['ece', 'Yarın seçme var. Gösteri solosu için. Defne de giriyor. Defne Aksoy. Hani şu her şeyi kazanan, saçına kurdele takan, teneffüste termosundan çay içen.'],
      ['ece', 'Bugün koridorda prova yaptım. Nakarattaki yüksek yerde sesim çatladı. Defne duydu. Gülmedi bile. Gülse daha iyiydi.'],
      [N, 'Ece kekin kremasını parmağıyla alıyor, yemiyor. Parmağını öylece havada tutuyor. Bir şey daha söyleyecek. Ağzını açıyor, kapatıyor, kremayı yalıyor.'],
      [N, 'Senin de sabah dokuzda matematik sınavın var. Türev. Tek satır çalışmadın. Defterin çantanın dibinde, kapağı bile açılmamış.'],
      ['ece', 'Bu arada, yeni bir çocuk geldi. Kaan. Bizim şubeye. Teneffüste beni durdurdu, senin adını sordu. Adını ve doğum gününü.'],
      ['ece', 'Ben de söyledim tabii. Sonra düşündüm, neden sordu ki? Sonra düşünmeyi bıraktım çünkü gözleri çok güzeldi. Bu bir savunma değil, bir tespit.'],
      [N, 'Kaan adı odada bir süre asılı kalıyor. Kimse tanımıyor, ama adını ve doğum gününü biliyor. Bu ya çok romantik ya çok korkunç. Ece ikisinin arasında bir yerde, kaşlarını kaldırıyor.'],
      [N, 'Gülüyorsun. Ece de gülüyor, ama gülüşü yarıda kalıyor. Bakışı keseye takılıyor. Kadifenin ağzından cezvenin bakır sapı görünüyor.'],
      [N, 'Ece’nin telefonu çantasında iki kere titriyor. Bakmıyor. Üçüncüsünde ekrana bir göz atıp ters çeviriyor. Ekranda bir an “Annem” yazısını görüyorsun, altında bir ev ilanının küçük resmi.'],
      ['ece', 'O ne? Anneannenin kokusu var onda. Lavanta ile kahve.']],
      ipucu: 'Ece’ye anlatırsan bir sırrı ikiye bölersin. Saklarsan, Ece’yi de kendi sırrıyla baş başa bırakırsın.',
      choices: [
        { t: 'Keseyi aç, her şeyi anlat: “Ece, inanmayacaksın.”', to: 'a4', set: 'ece_biliyor', guven: { ece: +1 }, toast: 'Ece kekini bıraktı.' },
        { t: 'Geçiştir: “Anneannemden eski bir cezve. Antika merakı, bilirsin.”', to: 'a4', set: 'ece_bilmiyor', guven: { ece: -1 } }] },

    a4: { set: 'oda', mood: 'sihir', on: ['ece?ece_biliyor'], lines: [
      [N, 'Ece cezveyi iki eliyle tutuyor, kulağına götürüyor. Deniz kabuğunu dinler gibi. Sonra sana bakıp fısıldıyor: “Hadi dene. Ben şahidim.”', 'ece_biliyor'],
      [N, 'Ece lavaboya gidiyor. Su sesi geliyor, bir de mırıldanan bir şarkı, hep aynı yüksek yerde kırılan. Mutfakta yalnızsın; cezve ocakta, fincan tezgâhta.', 'ece_bilmiyor'],
      [N, 'Bir kaşık kahve, bir kaşık şeker, bir fincan su. Cezve ısındıkça bakırın kokusu değişiyor. Eski bir kitabın, yağmurdan sonra toprağın kokusuna dönüyor.'],
      [N, 'Köpük kabarıyor, tam taşacakken duruyor. Sanki biri onu tutuyor. Fincana döküyorsun.'],
      [N, 'Fincanın yaldızlı kenarında küçük bir ışık dolaşıyor. Bir tur atıyor, duruyor. Bekliyor.'],
      [N, 'Aklında iki şey var. Sabah dokuzdaki sınav. Bir de Ece’nin titreyen elleri, havada kalan krema, yarım kalan cümle.'],
      [N, 'Anneannenin sesi kulağında: kelimesi kelimesine. Ne eksik ne fazla. Fincanın üstüne eğiliyorsun. Buhar yüzüne değiyor, sıcak, tatlı, biraz da yanık.']],
      ipucu: 'Fincan her şeyi kelimesi kelimesine alır. Ne kadar geniş dilersen, o kadar geniş olur.',
      choices: [
        { t: 'Fincana fısılda: “Yarınki sınavın bütün cevaplarını bileyim”', to: 'a5s', set: 'dilek_sinav' },
        { t: 'Fincana fısılda: “Ece’nin sesi dünyanın en güzel sesi olsun”', to: 'a5h', set: 'dilek_ses', guven: { ece: +1 } },
        { t: 'Kelimeleri tart: “Yarın dokuzdaki sınavda, kendi kâğıdımdaki soruların cevabını bileyim. Başka hiçbir şeyi değil.”', to: 'a5d', set: 'dilek_dikkatli', guven: { anne: +1 } }] },

    a5s: { set: 'oda', mood: 'sihir', on: ['ece'], lines: [
      [N, 'Fincan ısınıyor. Kafanın içinde bir kapı açılıyor ve içeri cevaplar doluşuyor. Yalnız matematik değil. Bütün cevaplar.'],
      [N, 'Türevin kuralları, sırayla, temiz bir el yazısıyla. Komşunun internet şifresi. Kedinin pencere önünde neden üç kere döndüğü. Anneannenin bu gece neden uyuyamayacağı.'],
      [N, 'Sonra biri daha geliyor. Sormadığın biri. Yeni çocuk Kaan’ın senin adını neden sorduğu. Cevap tek kelime: Cezve.'],
      ['ece', 'Niye öyle bakıyorsun? Yüzümde krema mı var?'],
      [N, 'Ece’ye bakıyorsun ve onun cevabı da geliyor. Gösteriden sonra ailesiyle İzmir’e taşınacak. Bavullar çoktan dolabın üstünde. Sana söylemeye cesaret edemiyor.'],
      [N, 'Ece’nin her sabah okul yolunda sana aldığı simit, her teneffüs ikiye böldüğü tost, her pazar aynı saatte çaldığı zil. Hepsinin bir son tarihi varmış ve sen bilmiyormuşsun.'],
      [N, 'Bu bilgi avucunda sıcak bir taş gibi duruyor. Bırakırsan düşecek, tutarsan yakacak. Telve hâlâ ıslak. Fincan hâlâ ters çevrilebilir.']],
      ipucu: 'Bilmek ile söylemek aynı şey değil. Hangisini seçersen seç, Ece yarın bir şeyi hatırlayacak.',
      choices: [
        { t: 'Bildiğini söyle: “Taşınıyorsun, değil mi?”', to: 'a6', set: 'tasinma_acik', guven: { ece: +1 }, toast: 'Ece önce dondu. Sonra sana sarıldı.' },
        { t: 'Fincanı ters çevir, büyüyü geri al', to: 'a6', set: 'ters_cevirdi', guven: { anne: +1 } }] },

    a5h: { set: 'oda', mood: 'sihir', on: ['ece'], lines: [
      [N, 'Fincan ısınıyor. Ece hapşırıyor ve ağzından bir nota çıkıyor. Gerçek bir nota: havada asılı duran, parlak, sarı bir la.'],
      ['ece', 'Bu... Bu benden mi çıktı?'],
      [N, 'Ece konuştukça oda notalarla doluyor. Her hecesi bir renk. Abajurun etrafında küçük sekizlikler dönüyor, perdeye çarpıp çan gibi çınlıyor.'],
      [N, 'Ece gülüyor. Gülüşü bir akor oluyor; camlar titriyor. Alt kattaki komşunun köpeği uluyor, tam aynı tonda.'],
      ['ece', 'Dur, bir şey söyleyeceğim. Ciddi bir şey. Gösteriden sonra biz...'],
      [N, 'Cümlesi bir triller dizisine dönüşüyor, anlamı yolda kayboluyor. Ece ağzını eliyle kapatıyor. Gözleri dolu.'],
      [N, 'Ece bir daha deniyor. Bu kez sadece adını söylüyor, {ad}, ve adın havada kocaman, altın bir harf gibi dönüyor, sonra yavaşça yere iniyor. Kimse adını böyle söylememişti.'],
      [N, 'Pencerenin kolu kendi kendine titriyor. Notalar dışarı çıkmak istiyor. Kelimesi kelimesine: dünyanın en güzel sesi. Ve dünya onu duymak istiyor.']],
      ipucu: 'Pencereyi açarsan bu ses mahallenin olur. Anneanneni çağırırsan ayarı ona bırakırsın.',
      choices: [
        { t: 'Pencereyi aç, bütün mahalle duysun', to: 'a5p', set: 'pencere', guven: { ece: +1 }, toast: 'Mahalle bu gece uyumayacak.' },
        { t: 'Anneanneni çağır, büyüyü ayarlamasını iste', to: 'a5a', set: 'anne_ayar', guven: { anne: +1 } }] },

    a5p: { set: 'sokak', mood: 'sihir', on: ['ece'], lines: [
      [N, 'Pencereyi açıyorsun. Notalar bir sürü serçe gibi dışarı fırlıyor. Sokak lambalarının etrafında dönüyor, balkonlara konuyor.'],
      [N, 'Karşı apartmanda bir ışık yanıyor, sonra bir tane daha. Bakkal kepengi yarıya kadar indirmişken duruyor. Çöp kamyonunun şoförü motoru susturuyor.'],
      [N, 'Ece pencereye çıkıp yalnızca “Merhaba” diyor. Sokak bir koro gibi “Merhaba” diye cevap veriyor. Aynı tonda, aynı uzunlukta.'],
      [N, 'Ece’nin yüzü ışıyor. Sonra ışık bir anda sönüyor; elini yine ağzına götürüyor. Pencereyi kapatıyorsun. Sokak bir süre daha mırıldanıyor, sonra yavaş yavaş susuyor.'],
      [N, 'Telefonun titriyor. Mahallenin mesaj grubu. Biri yazıyor: “Bu ses nereden geliyor?” Biri: “Ağladım, neden ağladım bilmiyorum.” Biri yalnızca bir nota emojisi atıyor, kırk kere.'],
      [N, 'Ece telefonu elinden alıp ekrana bakıyor. Gülüyor, sonra gülüşü yine bir akora dönüşüyor ve sokaktaki köpek yine uluyor. İkiniz yere oturup gülmekten kıvrılıyorsunuz. Sessiz gülmeye çalışıyorsunuz. Beceremiyorsunuz.'],
      [N, 'Fincandaki telve kuruyor. Kenarlarından çatlıyor, ortası parlak bir kabuk bağlıyor. Artık geri dönüş yok.']],
      next: 'a6' },

    a5a: { set: 'oda', mood: 'sihir', on: ['anne', 'ece'], lines: [
      [N, 'Anneannen terlikleriyle içeri giriyor. Havada asılı bir notayı iki parmağıyla tutuyor, mum söndürür gibi sıkıyor. Nota cız diye sönüyor.'],
      ['anne', 'Kuzum. Ben sana kelimesi kelimesine dedim. Dünyanın en güzel sesi dünyanın en yüksek sesi gibi davranır. Dünya duymak ister.'],
      [N, 'Anneannen fincanın üstüne bir tabak kapatıyor. Tabağın üstüne bir çay kaşığı koyuyor. Kaşık bir süre titriyor, sonra duruyor.'],
      ['anne', 'Dileği ben değiştiremem, sahibi değilim artık. Ama kapağını kapatabilirim. Bu ses yalnızca şarkı söylerken çıksın. Konuşurken değil.'],
      ['ece', 'Teşekkür ederim teyze. Ben... ben az önce bir şey söyleyecektim.'],
      [N, 'Ece konuşuyor ve sesi kendi sesi. Hafif kısık, biraz titrek, alışık olduğun ses. Anneannen ikinize birden bakıyor. Bir şeyi tartar gibi.'],
      ['anne', 'Bazı şeyler fincansız söylenir kızım. En zoru da onlardır.'],
      [N, 'Ece’nin yüzü kızarıyor. Bir şey söyleyecek gibi oluyor, sonra kekini alıp mutfağa kaçıyor. Anneannen arkasından bakıyor ve gözlüğünü siliyor.'],
      [N, 'Sonra sana dönüyor. Bir şey söyleyecek, söylemiyor. Fincanın üstündeki tabağı parmağıyla düzeltiyor. “Bu fincanın bir ikizi vardı” diyor. “Neyse. Yat artık.” Odadan çıkıyor; terlikleri koridorda bir an duruyor, sonra uzaklaşıyor.']],
      next: 'a6' },

    a5d: { set: 'oda', mood: 'sihir', on: ['ece?ece_biliyor'], lines: [
      [N, 'Fincan ısınıyor. Kafanın içinde tam on iki cevap beliriyor. Ne bir eksik ne bir fazla. Sırayla dizilmiş, numaralı, temiz.'],
      [N, 'Ece bir şey soruyor; Defne’yi, seçmeyi, yüksek notayı. Cevabını bilmiyorsun. Bunu bilmemek garip bir şekilde rahatlatıyor.'],
      [N, 'Fincanın dibine bakıyorsun. Telve kendi kendine bir şekil alıyor. Önce bir fincan. Yanında bir fincan daha, ters dönmüş. Arkalarında, şapkalı bir çocuk profili.'],
      [N, 'Dilinin ucunda tuhaf bir karıncalanma var. Sanki bir kelime ağzından çıkmak üzereymiş de vazgeçmiş. Su içiyorsun. Geçmiyor.'],
      [N, 'Ece seni izliyor. “Ne oldu? Bir şey oldu mu? Bir şey olmadı mı?” diye soruyor. Omuz silkiyorsun. On iki cevap, on iki temiz rakam. Gösterilecek bir şey yok. Belki de en iyisi bu.'],
      [N, 'Telve kuruyor. Kenarları çatlıyor. Bir fincan, bir dilek. Anneannenin üçüncü kuralını hâlâ bilmiyorsun ve fincan seni beklemiyor.']],
      next: 'a6' },

    a6: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Ece gidiyor. Kapıda iki kere geri dönüyor, iki kere bir şey söylemekten vazgeçiyor. Merdiven ışığı söndüğünde hâlâ basamaklarda ayak sesi var.'],
      [N, 'Ece taşınıyor. Bütün gece konuştunuz. İzmir’de bir ev, deniz gören bir oda, yeni bir okul. Kapıdan çıkarken “Kimseye söyleme” dedi. Kime söyleyecektin ki?', 'tasinma_acik'],
      [N, 'Fincanı ters çevirdiğin an cevaplar kafandan su gibi akıp gitti. Türev, şifre, kedi, hepsi. Geriye bir tek his kaldı: Ece’nin bir derdi var. Ve bir kelime: cezve.', 'ters_cevirdi'],
      [N, 'Sokak hâlâ sessiz değil. Bir balkonda biri sabaha karşı tek başına aynı nakaratı mırıldanıyor. Ece’nin nakaratını.', 'pencere'],
      [N, 'Tabağın altındaki fincan bütün gece hafifçe uğulduyor. Bir kovanın içindeki arı gibi. Anneannen odasına giderken tabağın üstüne bir kaşık daha koydu.', 'anne_ayar'],
      [N, 'Ece’nin bilmediği bir şeyi taşıyorsun artık. Ya da Ece’nin sana söylemediği bir şeyi bilmiyorsun. İkisi de aynı ağırlıkta. Yastığın altına koyup uyumaya çalışıyorsun.', 'ece_bilmiyor'],
      [N, 'Ece kapıdan çıkarken cezveye son bir kez baktı. “Bunu kimseye gösterme” dedi. “Ben bile unutacağım. Söz.” Unutmayacağını ikiniz de biliyorsunuz.', 'ece_biliyor'],
      [N, 'Fincanı yıkamadan önce telveye bakıyorsun. Tortunun içinde şekiller var. Bir taç. Bir otobüs. Kulpu kırık bir fincan.'],
      [N, 'Telveye uzun bakınca şekiller kıpırdıyor gibi. Taç bir an nota oluyor, otobüs bir an bir kapı. Gözünü kırpınca yerlerine dönüyorlar. Fal bakmayı hiç bilmiyorsun. Ama bu fal, bakmayı bilmeyene de konuşuyor.'],
      [N, 'Ve kenarda, minicik, iki harf. Biri senin adının baş harfi. Ötekini tanımıyorsun: K.'],
      [N, 'Annen kapıyı aralıyor. “Uyumadın mı hâlâ? Sabah sınavın yok mu?” Cevap vermek için ağzını açıyorsun, boğazına bir şey takılıyor. Öksürüyorsun. Annen kapıyı kapatıyor.'],
      [N, 'Ne diyecektin? Hatırlamıyorsun. Işığı söndürüyorsun. Tavanda, sokak lambasının yansıması, bir fincan ağzı gibi yuvarlak, bekliyor.']],
      next: 'a6b' },

    a6b: { set: 'oda', bolum: 'Sabah · Kahvaltı', on: ['anne'], lines: [
      [N, 'Sabah yedi. Mutfakta çaydanlık fokurduyor. Anneannen masanın başında, önünde bir tabak zeytin, çekirdeklerini tabağın kenarına dizmiş. Hep dokuz tane dizer. Neden dokuz, hiç söylemedi.'],
      [N, 'Annen koşarak çıkıyor; bir eli ceketinin kolunda, öteki kapı kolunda. “Kahvaltını yap” diye bağırıyor merdivenden. Kapı çarpıyor. Mutfakta yalnızca ikiniz kalıyorsunuz.'],
      ['anne', 'Gece mutfakta ışık yanıyordu. Bakır kokusu hâlâ perdede.'],
      [N, 'Cevap vermiyorsun. Anneannen de bir şey sormuyor. Çayını tabağa döküp üflüyor, eski usul. Gözü bir an mutfak tezgâhına, cezvenin durduğu yere kayıyor.'],
      ['anne', 'Bedelini sordun ya dün gece. Söylemedim. Kusura bakma. Bazı şeyleri insanın ağzı söylemiyor.', 'bedeli_sordu'],
      ['anne', 'Dün gece güldün ya. İyi ki güldün. Ben de gülmüştüm. Bu sabah sen de gülmüyorsun, bak.', 'inanmadi'],
      ['anne', 'Saptaki harflere baktın, gördüm. Bakma deme hakkım yok. Ama bugün sorma. Bugün okulun var.', 'harfleri_gordu'],
      [N, 'Anneannen hiçbir zaman özür dilemez. Hep “kusura bakma” der, hep “öyle oldu” der. Bunu ilk kez fark ediyorsun. Neden şimdi fark ettiğini bilmiyorsun.'],
      [N, 'Radyoda dünkü şarkı çalıyor. Hep aynı nakarat. Anneannen sesi biraz açıyor, sonra kapatıyor, sonra yine açıyor. Şarkının sözlerinde bir okul, bir sahne, bir veda var.'],
      [N, 'Zeytin çekirdeklerinden birini parmağıyla itiyor. Sekiz kalıyor. Sonra geri koyuyor. Dokuz.'],
      ['anne', 'Bir şey diyeceğim kuzum. Okulda biri sana cezveyi sorarsa, kim olursa olsun, ona tatlı bir yüz göster ama kesenin ağzını açma.'],
      [N, 'Ağzındaki lokma birden kuruyor. “Kim sorabilir ki?” diyorsun. Anneannen çay bardağını tabağına koyuyor. Bardak tabağa değmeden önce bir an havada kalıyor.'],
      ['anne', 'Kimse. Kimse sormaz. Ben yaşlıyım, kuruntu yapıyorum. Hadi, geç kalma.'],
      [N, 'Kapıdan çıkarken dönüp bakıyorsun. Anneannen pencereden yokuşun sonuna bakıyor. Yeşil kapılı evin olduğu yere. Elinde çay bardağı, buharı çoktan bitmiş.']],
      next: 'a7' },

    a7: { set: 'sokak', bolum: 'Sabah · Okul yolu', on: ['ece', 'kaan'], lines: [
      [N, 'Sabah serin. Simitçinin camı buğulu. Ece seni sokağın köşesinde, eczanenin önünde bekliyor. Atkısı burnuna kadar çekili.'],
      [N, 'Ece’nin gözleri şiş. İlk cümlesi “Kimseye söylemedin, değil mi?” oluyor. Başını sallıyorsun. Koluna giriyor. Bu sabah her zamankinden sıkı.', 'tasinma_acik'],
      [N, 'Ece ağzını açmamaya çalışıyor. Açınca ilk heceden bir nota sızıyor, kaldırımda tıngırdıyor. Karşıdan gelen bir teyze durup çantasına bakıyor, sesi oradan sanıyor.', 'pencere'],
      [N, 'Ece konuşuyor ve sesi sıradan. Sonra yokuşta bir an farkında olmadan mırıldanıyor ve havaya ince, altın bir nota yükseliyor. Hemen susuyor. Kimse görmedi. Sen gördün.', 'anne_ayar'],
      [N, 'Ece dünkü cezveyi soruyor; sesi alçak, gözleri parlak. “Ne diledin? Söyle. Yoksa sınav mı? Kopya mı bu?” Ona tam cevap vermiyorsun. Bilmediğin için değil.', 'ece_biliyor'],
      [N, 'Bakkalın duvarına bir çocuk yaslanmış. Kulağında tek kulaklık, elinde kapağı kahve lekeli bir defter. Bileğinde kahverengi bir ipe dizilmiş tek bir mavi boncuk.'],
      [N, 'Saçı alnına düşmüş, ceketinin yakası bir tarafta içe kıvrılmış. Bu sabah aynaya bakmadan çıktığı belli. Bunu fark etmen hoşuna gitmiyor. Fark etmeye devam ediyorsun.'],
      [N, 'Sizi görünce doğruluyor. Kulaklığı çıkarıp cebine koyuyor. Bir şarkı mırıldanıyormuş; siz yaklaşınca yarıda kesiyor.'],
      ['kaan', 'Günaydın. Sen {ad} olmalısın. İyi ki doğdun. Bir gün geç oldu, kusura bakma.'],
      ['ece', 'Bu Kaan. Hani dün söylediğim. Gözler. Tespit.'],
      [N, 'Ece bunu fısıldadığını sanıyor. Fısıldamıyor. Kaan gülümsemesini dudağını ısırarak saklıyor. Pek başaramıyor.'],
      ['kaan', 'Aynı yoldan gidiyoruz sanırım. Ben buraya yeni taşındım. Babaannemin yanına. Şu yokuşun sonundaki yeşil kapılı ev.'],
      [N, 'Yeşil kapılı evi biliyorsun. Bütün mahalle bilir. Bahçesinden hiç çıkmayan, perdesi hiç açılmayan yaşlı bir kadın yaşar orada.'],
      [N, 'Ece dirseğiyle seni dürtüyor. Yüzünde “ben demiştim” ifadesi var. Neyi demişti, onu bilmiyorsun. Ama bir şeyi kesinlikle demişti.'],
      [N, 'Kaan defterini koltuğunun altına sıkıştırıyor. Bakışı bir an çantana, kesenin olduğu yere kayıyor. Sonra yüzüne dönüyor.']],
      ipucu: 'Kaan’la ilk adımın, ona nasıl bakacağını belirler. Ne kadar yaklaşırsan, o kadar az soru sorarsın.',
      choices: [
        { t: 'Flört et: “Doğum günümü ezberlemişsin. Korkmalı mıyım, sevinmeli mi?”', to: 'a7b', set: 'kaan_flort', guven: { kaan: +1 } },
        { t: 'Şüphelen: “Adımı ve doğum günümü neden sordun?”', to: 'a7b', set: 'kaan_supheli', guven: { anne: +1 } },
        { t: 'Ece’yi öne çıkar: “Bu Ece. Bugün gösteri solosu için seçmeye giriyor.”', to: 'a7b', set: 'ece_tanisti', guven: { ece: +1 } }] },

    a7b: { set: 'sokak', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Sevinmeli. Bence. Ama ben taraflıyım.', 'kaan_flort'],
      [N, 'Kaan yanında yürümeye başlıyor. Kolları neredeyse değiyor. Ece arkanızda kalıyor ve bunu fark etmemiş gibi yapıyorsun. Ece ise fark etmemiş gibi yapmıyor.', 'kaan_flort'],
      ['kaan', 'Neden sordum? Güzel soru. Sen neden cevap aradın?', 'kaan_supheli'],
      [N, 'Sorulara soruyla cevap veriyor. Gözlerini kaçırmıyor ama bileğindeki boncuğu parmağıyla çeviriyor, durmadan, saat yönünde.', 'kaan_supheli'],
      ['kaan', 'Sınıfta herkesin adını öğreniyorum. Sırayla. Senin sıran gelmişti. Bu kadar.', 'kaan_supheli'],
      [N, 'Yalan söylüyor. Nereden bildiğini bilmiyorsun, ama biliyorsun. Bir de şunu: iyi yalan söyleyemiyor.', 'kaan_supheli'],
      ['kaan', 'Solo mu? Ne söyleyeceksin?', 'ece_tanisti'],
      [N, 'Ece’nin yanakları al al oluyor. Şarkının adını söylüyor. Kaan nakaratı mırıldanıyor; tam Ece’nin çatladığı yerde o da duruyor, gülüyor. “Orası zor” diyor. Ece ona ilk kez doğrudan bakıyor.', 'ece_tanisti'],
      [N, 'Yokuşu birlikte çıkıyorsunuz. Kaan her vitrinin önünde bir an yavaşlıyor; camlara değil, camlardaki yansımalara bakıyor. Arkasından birinin gelip gelmediğine bakar gibi.'],
      [N, 'Eczanenin önünden geçerken Kaan aniden duruyor. Camda, ilaç kutularının arasında, eski bir porselen fincan sergileniyor. Sıradan bir fincan. Kaan yine de ona bir süre bakıyor, sonra kendi kendine başını sallayıp yürüyor.'],
      [N, 'Kaan bir ara sana dönüp “Kahveyi nasıl içersin?” diye soruyor. “Orta” diyorsun. “Ben sade” diyor. “Anlaşamayacağız demek.” Sesi bunun tam tersini söylüyor.'],
      [N, 'Okulun demir kapısına geldiğinizde Kaan bir adım geride kalıyor. Defterini açıp bir şey yazıyor. Kapatıyor.'],
      ['kaan', 'Teneffüste görüşürüz. Bu arada bir şey sorabilir miyim? Anneannen, kahveyi hâlâ bakır cezvede mi pişiriyor?'],
      [N, 'Cevap vermeden okul zili çalıyor. Kaan merdivenlerde kalabalığa karışıyor. Ece kolunu çekiştiriyor: “Bu çocuk anneanneni nereden tanıyor?”']],
      next: 'a8' },

    a8: { set: 'bahce', bolum: 'Okul bahçesi · Sınavdan önce', on: ['defne', 'ece'], lines: [
      [N, 'Okul bahçesi. Çınarın altındaki bankta Defne Aksoy oturuyor. Saçında bordo bir kurdele, kucağında bir termos. Herkes ona bakıyor, o kimseye bakmıyor.'],
      [N, 'Termostan çay değil, kahve dolduruyor. Kahveyi bir karton bardağa değil, mineli, kenarı yaldızlı küçük bir fincana koyuyor.'],
      [N, 'Fincanı tanıyorsun. Desenini, kulpunun kıvrımını, yaldızın aşındığı yeri. Kesendeki fincanın ikizi. Kadifedeki boş yuvanın şekli.'],
      [N, 'Defne fincanı dudağına götürmeden önce içine bakıyor. Sonra başını kaldırıp doğrudan sana bakıyor. Bütün bahçede yalnızca sana.'],
      ['defne', 'Günaydın. İyi ki doğdun, bu arada. Dün gece çok güzel bir dilek tuttun.'],
      [N, 'Ece donup kalıyor. Sen de. Defne fincanı tabağına bırakıyor, tıkırtısı bahçenin bütün gürültüsünü bastırıyor.'],
      ['defne', 'Kelimesi kelimesine, değil mi? Ben de öyle duydum. Babaannem hep öyle derdi.'],
      ['ece', 'Sen neden bahsediyorsun?'],
      ['defne', 'Seçmeden, Ece. Seçmeden bahsediyorum. Bol şans. Gerçekten.'],
      [N, 'Defne gülümsemiyor ama kızgın da değil. Yüzündeki ifade bir satranç oyuncusunun ifadesi: hamleyi yapmış, şimdi senin sıran, ve ne yapacağını aşağı yukarı biliyor.'],
      [N, 'Defne termosunu kapatıyor. Fincanını bir mendile sarıp çantasına koyuyor. Çok dikkatli, çok yavaş. Bir yara sarar gibi.'],
      [N, 'Yaldızın aşındığı yer bile aynı: kulpun dibinde, başparmağın her gün değdiği yerde. Senin fincanında o başparmak anneannenin. Defne’ninkinde kimin?'],
      [N, 'Bahçenin öteki ucunda Kaan duruyor. Defne’ye bakıyor. Defne de ona. Aralarından geçen bakış, iki yabancının bakışı değil.']],
      ipucu: 'Defne bir şey biliyor. Ona doğrudan sorarsan bir kapı açılır; kaçarsan Ece’yle kalırsın.',
      choices: [
        { t: 'Fincanını sor: “Güzel fincan. Nereden aldın?”', to: 'a8b', set: 'defne_soruldu', guven: { defne: +1 }, delil: 'ikiz_fincan' },
        { t: 'Ece’nin koluna gir, Defne’yi duymamış gibi yürü', to: 'a8b', set: 'defneden_kacti', guven: { ece: +1 } },
        { t: 'Kaan’ın yanına git: “Bu kızı tanıyor musun?”', to: 'a8b', set: 'kuzen_ogrendi', guven: { kaan: -1 } }] },

    a8b: { set: 'bahce', on: ['defne?defne_soruldu', 'kaan?kuzen_ogrendi', 'ece'], lines: [
      ['defne', 'Babaannemden. O da kendi arkadaşından almış, çok eskiden. Arkadaşı ona bir şey borçluymuş. Hâlâ borçlu.', 'defne_soruldu'],
      ['defne', 'Seninki de anneannenden, değil mi? İkisi aynı fırından çıkmış. Biri ne duyarsa öteki de duyar.', 'defne_soruldu'],
      [N, 'Defne ayağa kalkıyor. Yanından geçerken omzuna dokunuyor, toz silker gibi. Kokusu kahve ve kalem silgisi.', 'defne_soruldu'],
      [N, 'Ece’yle merdivenleri koşarak çıkıyorsunuz. Ece soluk soluğa. “O kız deli” diyor. Sonra: “Ama nereden biliyor?” Sonra hiçbir şey demiyor. Kolun hâlâ kolunda.', 'defneden_kacti'],
      [N, 'Merdivenin başında dönüp bakıyorsun. Defne bankta, fincanı yeniden çıkarmış. İçine bir şey fısıldıyor mu, yoksa sadece üflüyor mu, buradan görünmüyor.', 'defneden_kacti'],
      ['kaan', 'Defne mi? Tanıyorum. Kuzenim. Babalarımız kardeş.', 'kuzen_ogrendi'],
      ['kaan', 'Ona bakma. Yani bak, ama dikkatli bak. Bizim ailede herkes bir şeyler bilir. Defne biraz fazlasını.', 'kuzen_ogrendi'],
      [N, 'Kaan kuzenini anlatırken bir kere bile gülümsemiyor. Boncuğu çevirmeyi bırakmış. Elini cebine sokup orada tutuyor.', 'kuzen_ogrendi'],
      [N, 'Defne’nin bıraktığı yerde, bankın altında, buruşturulmuş bir kâğıt peçete duruyor. Kahve lekeli. Lekenin şekli bir fincan ağzı gibi yuvarlak, ortasında bir harf: senin adının baş harfi.'],
      [N, 'Zil ikinci kez çalıyor. Matematik. Konferans salonunda, bütün şubeler birlikte. Nurhan Hoca sınavlarını hep orada yaptırır: “Kimse kimsenin kâğıdını göremesin diye.”']],
      next: 'a9' },

    a9: { set: 'gazino', bolum: 'Konferans salonu · Matematik', mood: 'gergin', on: ['hoca', 'kaan'], lines: [
      [N, 'Konferans salonu. Sahnenin kırmızı perdesi kapalı, önüne sıralar dizilmiş. Her sıranın arasında bir boşluk. Tavandaki lambalardan biri cızırdıyor.'],
      [N, 'Öğrenciler sıralara dağılıyor. Biri son dakika formül tekrar ediyor, dudakları kıpırdıyor. Biri kalemlerini boy sırasına diziyor. Ece başka şubede; kapıdan geçerken sana iki parmağını çapraz yapıp gösteriyor.'],
      ['hoca', 'Telefonlar kutuya. Kalemler masaya. Konuşan, bakan, iç çeken kâğıdını verir çıkar. İç çekmek de kopyanın bir türüdür, bilmiş olun.'],
      [N, 'Nurhan Hoca kâğıtları dağıtıyor. Topuğunun sesi parkede saat gibi. Kaan iki sıra önünde, çaprazında oturuyor.'],
      [N, 'Kâğıdı çeviriyorsun. On iki soru. Cevaplar kafanda, sıra sıra, ama yalnız onlar değil. Salondaki herkesin cevabı kulağına fısıldanıyor gibi. Arka sıradaki çocuk dördüncüde takılacak. Nurhan Hoca öğle yemeğinde mercimek yiyecek ve kâğıtların kenarına şiir yazıyor.', 'dilek_sinav'],
      [N, 'Kâğıdı çeviriyorsun. Kafan bembeyaz. Fincanı dün gece ters çevirdin; cevaplar gitti. Yalnızca dördüncü sorunun ilk satırı aklında kalmış, bir şarkının ilk notası gibi.', 'ters_cevirdi'],
      [N, 'Kâğıdı çeviriyorsun. On iki soru, on iki cevap. Kafanda tam yerlerinde duruyorlar. Ne bir fazla ne bir eksik. Kalemin kendiliğinden yürümek istiyor.', 'dilek_dikkatli'],
      [N, 'Kâğıdı çeviriyorsun. Türev. Kafan bembeyaz. Dün gece cevapları dilemedin, Ece’nin sesini diledin. Pişman mısın? Pencereden içeri ince, altın bir nota süzülüyor; aşağıda müzik odasında Ece ısınıyor.', 'dilek_ses'],
      [N, 'Kaan kalemini masaya bırakıyor ve hiç yazmıyor. Kâğıdının köşesine bir fincan çiziyor. Fincanın içine küçük bir kalp. Kalbin ortasından bir çizik.'],
      [N, 'Sapın üstündeki kalbin aynısı. S ve N’nin arasındaki. Sen o kalbi dün gece gördün. Kaan’ın nereden gördüğünü bilmiyorsun.', 'harfleri_gordu'],
      [N, 'Kaan’ın çizdiği kalp, fotoğraflardan, masallardan, çok eskiden kalmış bir işaret gibi duruyor. Neden buraya, bu kâğıda, senin göreceğin yere çizdi?', '!harfleri_gordu'],
      [N, 'Salonun sessizliği kalınlaşıyor. Kalemlerin cızırtısı, birinin burnunu çekişi, dışarıda bir karganın inatçı sesi. Saatin yelkovanı bir çentik ilerliyor.'],
      [N, 'Kalemini sıkıyorsun. Nurhan Hoca senin sırana doğru yürüyor. Topuk sesleri yaklaşıyor, yavaşlıyor, tam arkanda duruyor.']],
      ipucu: 'Kâğıda ne yazarsan yaz, salon bunu görecek. Bazıları kâğıdın köşesine bakar, bazıları sonucuna.',
      choices: [
        { t: 'Yalnızca kendi bildiğini yaz, kalanını boş bırak', to: 'a9b', set: 'durust', guven: { anne: +1 } },
        { t: 'Ne biliyorsan yaz, hepsini, hiçbir boşluk bırakmadan', to: 'a9b', set: 'hepsini_yazdi', guven: { defne: -1 } },
        { t: 'Kâğıdın köşesine yaz, Kaan’a göster: “Bu kalbi nereden biliyorsun?”', to: 'a9b', set: 'kaana_not', guven: { kaan: +1 } }] },

    a9b: { set: 'gazino', on: ['hoca', 'kaan'], lines: [
      [N, 'Kalemin kâğıtta yalnızca bildiğin yerlerde yürüyor. Kalanı bembeyaz kalıyor. Boşluklar sana bakıyor. Garip bir şekilde, hepsi senin.', 'durust'],
      [N, 'Kalemin durmadan yürüyor. On iki soru, on iki temiz çözüm, hiç silinti yok. Bitirdiğinde salonun yarısı daha ikinci sorudaydı.', 'hepsini_yazdi'],
      ['hoca', 'Bitti mi? Bu kadar çabuk? Ver bakayım.', 'hepsini_yazdi'],
      [N, 'Nurhan Hoca kâğıdına bakıyor. Bir daha bakıyor. Gözlüğünü indiriyor. “Çok ilginç” diyor. Bunu bir öğretmen söylediğinde hiçbir zaman iyi bir şey olmaz.', 'hepsini_yazdi'],
      [N, 'Kâğıdın köşesine yazıyorsun, yırtıyorsun, kalemle iki sıra öteye itiyorsun. Kaan okuyor. Kulakları kızarıyor.', 'kaana_not'],
      [N, 'Cevabını kendi kâğıdının köşesine yazıp gösteriyor: “Babaannemin cezvesinde de vardı. Teneffüste anlatırım. Söz.” Söz kelimesinin altını iki kere çizmiş.', 'kaana_not'],
      ['hoca', 'Sen. Bir şey mi gördün? Kâğıdına bak lütfen.', 'kaana_not'],
      [N, 'Zil çalıyor. Kâğıtlar toplanıyor. Sıralar çekilip duvara dayanıyor; sahne perdesi açılıyor. Aynı salon, öğleden sonra seçmeye hazırlanıyor.'],
      [N, 'Nurhan Hoca kapıda durup arkandan sesleniyor: “Sonuçlar pazartesi.” Sonra, daha alçak sesle, kendine: “Bazıları daha erken.”']],
      next: 'a9c' },

    a9c: { set: 'bahce', bolum: 'Öğle teneffüsü', on: ['defne', 'ece'], lines: [
      [N, 'Öğle teneffüsü. Kantinin önünde kuyruk, bahçede top sesleri, bir köşede kâğıttan uçak yarışı. Ece bir tost alıp ikiye bölüyor; büyük yarısını sana uzatıyor, her zamanki gibi.'],
      [N, 'Nurhan Hoca öğretmenler odasının penceresinden seni işaretle çağırıyor. Odaya giriyorsun. Masasında tek bir kâğıt var. Seninki.', 'hepsini_yazdi'],
      ['hoca', 'Bütün dönem dördüncü sorunun tipini bir kere bile çözemedin. Bugün üç farklı yoldan çözmüşsün. Üçüncü yolu ben de bilmiyordum. Açıklar mısın?', 'hepsini_yazdi'],
      [N, 'Açıklayamıyorsun. Bildiğin şey, bildiğin bir şey değil. Kafanda duruyor ama kökü yok. Nurhan Hoca kâğıdı katlayıp çekmecesine koyuyor. “Pazartesi tekrar konuşacağız” diyor.', 'hepsini_yazdi'],
      [N, 'Kafanda başka cevaplar da dolaşıyor. Kantinci neden hep bozuk para eksik verir. Müdür yardımcısı hangi şarkıyla ağlar. Nurhan Hoca’nın çekmecesindeki şiirin son dizesi. Kafan bir kalabalık, susmuyor.', 'dilek_sinav'],
      [N, 'Kafanda yalnızca on iki cevap vardı. Şimdi o on iki cevap da sınav kâğıdıyla birlikte gitmiş. Kafan bomboş ve tertemiz. Bir de, dilinin ucunda o karıncalanma, geçmiyor.', 'dilek_dikkatli'],
      [N, 'Kantinin camında yansımana bakıyorsun. Bir şey değişmiş mi? Yüzün aynı. Ağzın aynı. Ama sabahtan beri bir şey söylemek istediğinde, ağzın bir kelimeyi aramaya gidiyor ve eli boş dönüyor.'],
      [N, 'Defne bahçenin ortasından geçiyor. Kantin kuyruğu ona yol açıyor. Kimse açmasını istemedi ama açıyor. Elinde termos, kolunun altında gösteri programı, bir kalem kulağının arkasında.'],
      ['defne', 'Ece. Seçme listesi. Sen dördüncüsün. Ben birinciyim. Sıra değişmez, sorma.'],
      ['ece', 'Sormadım ki.'],
      ['defne', 'Soracaktın.'],
      [N, 'Defne listeyi Ece’nin tostunun yanına bırakıp gidiyor. Gidip bankına oturuyor, fincanını çıkarıyor, içine bakıyor. Bir şey görüyor. Kaşları çatılıyor.'],
      [N, 'Sonra başını kaldırıp sana bakıyor ve fincanın içini parmağıyla gösteriyor. Sanki “burada sen varsın” der gibi.'],
      ['ece', 'Bu kız bana bakmıyor, biliyor musun. Bütün gün sana bakıyor. Bir şey mi yaptın ona?'],
      [N, 'Bir şey yapmadın. Ya da yaptın da bilmiyorsun. Tostun yarısı elinde soğuyor. Zil çalıyor. Seçme başlıyor.']],
      next: 'a10' },

    a10: { set: 'gazino', bolum: 'Seçme · Öğleden sonra', on: ['ece', 'defne', 'kaan'], lines: [
      [N, 'Sahnede tek bir mikrofon. Ön sırada müzik öğretmeni, yanında iki öğretmen daha, ellerinde kalem. Salonun arkası meraklılarla dolu.'],
      [N, 'Defne ilk çıkıyor. Kurdelesini çıkarıp mikrofonun ayağına bağlıyor. Sonra söylüyor.'],
      [N, 'Söylemeden önce gözlerini kapatıyor ve dudakları bir şey fısıldıyor. Sana uzaktan bir dua gibi görünüyor. Ya da bir dilek gibi. Ama elinde fincan yok; fincan çantasında, çanta ön sırada.'],
      [N, 'Sesi temiz, keskin, ölçülü. Her nota tam yerinde, bir cetvelle çizilmiş gibi. Kimse kıpırdamıyor. Bitirdiğinde kimse alkışlamayı akıl edemiyor, sonra herkes birden alkışlıyor.'],
      [N, 'Defne sahneden inerken senin sırana bakıyor. Gülümsemiyor. Fincanı çantasında; çantanın ağzı açık.'],
      [N, 'Ece’nin adı okunuyor. Yanında oturuyorsun; elini bir an elinin üstüne koyuyor. Avucu buz gibi. Kalkarken sana fısıldıyor: “Yüksek yerde bana bak. Sadece bana bak. Başka hiçbir yere değil.”'],
      [N, 'Sıra Ece’de. Mikrofona yürürken ayakkabısının bağcığına basıyor, sendeliyor. Arka sıralardan bir kıkırtı yükseliyor.'],
      [N, 'Ece ilk notayı veriyor ve salonun camları zangırdıyor. Dünyanın en güzel sesi. Öğretmenlerin kalemi elinden düşüyor. Arka sıradaki kıkırdayan çocuk ağlamaya başlıyor ve neden ağladığını bilmiyor.', 'dilek_ses'],
      [N, 'Sokaktan, açık pencereden, mahallenin sesi Ece’ye eşlik ediyor. Bakkal, postacı, bir apartman dolusu insan, aynı nakaratı, uzaktan, kusursuz bir koro.', 'pencere'],
      [N, 'Ece’nin sesi yalnızca şarkıda büyüyor. Altın, sıcak, kusursuz. Anneannenin kapağı yerinde. Ece’nin kendi şaşkınlığı yüzünde.', 'anne_ayar'],
      [N, 'Ece’nin sesi titriyor. İlk kıtayı geçiyor, nakarata yaklaşıyor. Yüksek yere geldiğinde gözlerini kapatıyor, nefesini tutuyor.', '!dilek_ses'],
      [N, 'Ece nakaratın başında duruyor. Mikrofonun önünde, salonun ortasında, gözleri seni arıyor. Defne en ön sırada bacak bacak üstüne atmış bekliyor.']],
      ipucu: 'Ece’nin yanında durmak da, yanından ayrılmak da bir şey söyler. Kaan’ın peşine düşersen bir cevaba yaklaşırsın.',
      choices: [
        { t: 'Sahneye çık, Ece’nin yanında ikinci sesi tut', to: 'a10b', set: 'duet', guven: { ece: +1 }, toast: 'Ece elini tuttu.' },
        { t: 'En arka sıradan ona işaretinizi yap: iki kısa, bir uzun', to: 'a10b', set: 'isaret', guven: { ece: +1 } },
        { t: 'Ece’yi bırak, salondan sessizce çıkan Kaan’ın peşine takıl', to: 'a10b', set: 'kaan_pesinde', guven: { kaan: +1, ece: -1 }, toast: 'Ece seni sahneden gördü.' }] },

    a10b: { set: 'gazino', on: ['ece', 'defne'], lines: [
      [N, 'Sahneye çıkıyorsun. Kimse seni durdurmuyor. Ece’nin yanına geçip nakaratın altındaki sesi tutuyorsun. Sesin kötü. Ama oradasın.', 'duet'],
      [N, 'Ece’nin omzu omzuna değiyor ve yüksek yere birlikte tırmanıyorsunuz. Bitirdiğinizde müzik öğretmeni gülüyor. “Bu bir düet seçmesi değildi” diyor. Sonra kalemiyle bir şey not ediyor.', 'duet'],
      [N, 'Arka sıradan iki eliyle masaya vuruyorsun. İki kısa, bir uzun. Ece’nin gözleri seni buluyor. Nefesini bırakıyor. Nakarata giriyor.', 'isaret'],
      [N, 'Yüksek yerde sesi yine çatlıyor. Ama bu sefer durmuyor, çatlağın içinden geçip devam ediyor. Bitirdiğinde sana bakıyor, sadece sana. Salonun alkışı umurunda değil.', 'isaret'],
      [N, 'Kapıdan çıkarken arkandan Ece’nin sesi geliyor. Nakaratın başı. Sonra bir sessizlik. Sonra bir ses daha. Dönüp bakmıyorsun. Bakmadığını sonradan çok düşüneceksin.', 'kaan_pesinde'],
      [N, 'Koridorda Kaan yok. Yalnızca yere düşmüş bir mavi boncuk var. Avucuna alıyorsun. Ilık.', 'kaan_pesinde'],
      [N, 'Salonun arka kapısında bir gölge kıpırdıyor. Kaan. Gitmemiş. Kapının camından izliyor. Göz göze geliyorsunuz; başını hafifçe eğiyor, selam verir gibi, özür diler gibi.', '!kaan_pesinde'],
      [N, 'Diğer adaylar birer birer söylüyor. Biri şarkının sözlerini unutuyor ve kalanını uydurarak bitiriyor. Biri öyle kısık söylüyor ki ön sıra bile eğiliyor. Kimse Defne gibi değil. Kimse Ece gibi değil.'],
      [N, 'Seçme bitiyor. Müzik öğretmeni sonuçları pazartesi asacağını söylüyor. Defne çantasını omzuna atıyor, Ece’ye bakıyor, sonra sana.'],
      ['defne', 'Pazartesi görürüz. Ya da ondan önce. Kelimeler bazen erken gelir.'],
      [N, 'Defne salondan çıkıyor. Ece ellerini dizlerine koyup sahnenin kenarına çöküyor. “Kızlar tuvaletinde ağlayacağım” diyor. “Sen bahçeye çık. Biri seni bekliyor.”']],
      next: 'a10c' },

    a10c: { set: 'gazino', bolum: 'Kulis', on: ['ece'], lines: [
      [N, 'Bahçeye çıkmıyorsun. Önce kulise gidiyorsun. Perdenin arkasında toz, eski dekor parçaları, bir köşede yarısı boyanmış karton bir ay.'],
      [N, 'Ece karton ayın önündeki sandalyede oturuyor. Ağlamıyor. Ayakkabısının bağcığını bağlıyor, çözüyor, yeniden bağlıyor.'],
      ['ece', 'Tuvalet çok kalabalıktı. Ağlamaya da sıra var. Bu okulda her şeye sıra var.'],
      ['ece', 'Duydun mu? Herkes duydu. Ben bile duydum ve hâlâ inanmıyorum. O ses benden çıkmadı. Benim içimden bir başkası söyledi.', 'dilek_ses'],
      ['ece', 'Yine çatladı. Ama bu sefer bitirdim. İlk defa bitirdim. Biliyor musun, çatlak yerden sonra sesin daha bir kendin oluyor.', '!dilek_ses'],
      ['ece', 'Bunu sen mi yaptın? Fincanla? Bana söylemeden mi?', 'ece_biliyor'],
      [N, 'Sesi kızgın değil. Daha kötüsü: kırgın. Bağcığı son bir kez çekiyor, kopuyor. İpin ucunu avucunda tutuyor.', 'ece_biliyor'],
      [N, 'Ece taşınacağını söylediğinden beri her cümlenin sonunda bir an susuyor. Sanki her cümle bir vedanın provası.', 'tasinma_acik'],
      [N, 'Ece bir şey söyleyecek gibi oluyor. Dün geceki yarım cümle yine dudaklarında. “Gösteriden sonra...” diyor ve gerisini bağcığa bağlıyor.', '!tasinma_acik'],
      [N, 'Karton ayın arkasından bir ses geliyor. Biri ayağını sürüyerek kapıdan çıkıyor. Ece irkiliyor. Gidip bakıyorsun. Kimse yok, yalnızca kapının kolu hâlâ sallanıyor ve havada kahve kokusu var.'],
      [N, 'Döndüğünde Ece yerden bir şey alıyor. Küçük, bordo bir kurdele parçası. Defne’nin kurdelesinin rengi. İkiniz de bir şey söylemiyorsunuz. Ece onu karton ayın üstüne bırakıyor, sanki ay onu saklayacakmış gibi.'],
      ['ece', 'Sen git. Ben biraz daha burada kalacağım. Karton ayla konuşacak çok şeyimiz var.'],
      [N, 'Ece sana bir şey uzatıyor. Kopan bağcığın yarısı. “Al” diyor. “Bunu ben bağlayamıyorum zaten. Sen bir şey bağlarsın belki.” Ne demek istediğini sormuyorsun. Cebine koyuyorsun.'],
      [N, 'Kapıdan çıkarken Ece’nin mırıldandığını duyuyorsun. Nakarat. Yüksek yerde duruyor. Bekliyor. Kimi?']],
      next: 'a11' },

    a11: { set: 'bahce', bolum: 'Okul bahçesi · Akşamüstü', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Akşamüstü. Bahçe boşalmış. Çınarın gölgesi bankın üstüne uzanıyor. Kaan bankta oturuyor; defteri kapalı, dizlerinin üstünde.'],
      [N, 'Boncuğu avucunda tutuyorsun. Ona uzatıyorsun. Kaan bir an boncuğa, bir an sana bakıyor. “Bunu kaybetmeyi hiç düşünmemiştim” diyor. Bileğine geri bağlarken parmakları titriyor.', 'kaan_pesinde'],
      ['kaan', 'Notunu cebimde taşıdım bütün gün. Söz vermiştim. Anlatacağım.', 'kaana_not'],
      ['kaan', 'Otur. Lütfen. Kısa sürecek. Yani uzun sürecek ama kısa anlatacağım.'],
      [N, 'Yanına oturuyorsun. Aranızda bir karış. Kaan defterini açıyor. Sayfalarının arasından bir fotoğraf çıkarıyor.'],
      [N, 'Siyah beyaz, köşeleri kıvrılmış bir fotoğraf. İki kız, okul önlüklü, bir sahnenin önünde kol kola. Biri elinde bakır bir cezve tutuyor. Öteki elinde mineli bir fincan.'],
      [N, 'Cezveyi tutan kızın yüzünü tanıyorsun. Gözlüğü yok, saçı kısa, ama o. Kırk yıldır her sabah kahvaltıda karşına oturan yüz.'],
      ['kaan', 'Arkasında yazıyor. Saniye ve Nermin. Okul gösterisi. 1974.'],
      ['kaan', 'Nermin benim babaannem. Yokuşun sonundaki yeşil kapılı evde oturan. Elli yıldır o bahçe kapısından dışarı adım atamayan.'],
      [N, 'Kaan bunu söylerken sesi değişmiyor. Bunu çok kez prova etmiş gibi. Ama elleri fotoğrafı tutarken bembeyaz.'],
      ['kaan', 'Elli yıl önce bir dilek tutuldu. Ondan beri babaannem nereye gitmeye kalksa bir şey oluyor. Otobüs bozuluyor, yollar kapanıyor, ayağı kırılıyor. Bir kere havalimanında bayıldı. Doktorlar bir şey bulamadı.'],
      ['kaan', 'Çocukken ona masal anlattırırdım. Hep aynı masal: bir cezve, iki fincan, iki kız. Masalın sonunu hiç anlatmadı.'],
      [N, 'Kaan fotoğrafı ikinizin arasına, banka koyuyor. Rüzgâr köşesini kaldırıyor. İkiniz aynı anda elinizi uzatıp bastırıyorsunuz. Parmaklarınız fotoğrafın üstünde, anneannenle Nermin’in arasında, üst üste.'],
      [N, 'Elinin sıcaklığı fotoğrafın içinden geçip parmaklarına ulaşıyor. Elli yıllık bir kâğıdın üstünde iki el. Çok saçma. Çok güzel. İkisi birden.'],
      [N, 'Kaan elini çekmiyor. Sen de çekmiyorsun. Bir otobüs daha geçiyor. Bu sefer ikiniz de bakmıyorsunuz.'],
      ['kaan', 'Biliyor musun, buraya gelmeden önce seni bir aptal sanıyordum. Elinde dünyanın en tehlikeli şeyi, haberin yok. Sonra seni sabah kaldırımda gördüm. Simitçinin camına bakıp saçını düzeltiyordun.'],
      [N, 'Yüzün yanıyor. Kaan da bunu söylediğine pişman, kulakları kıpkırmızı. Boncuğu çeviriyor, ters yönde, saat yönünün tersine.']],
      ipucu: 'Fotoğrafı alırsan Kaan’ın hikâyesini de alırsın. Geri itersen anneannenin hikâyesini önce ondan dinlemek istersin.',
      choices: [
        { t: 'Fotoğrafı al, ışığa tut, iki kızın yüzüne uzun uzun bak', to: 'a12', set: 'foto_sende', guven: { kaan: +1 }, delil: 'eski_fotograf', toast: 'Kaan fotoğrafı sana bıraktı.' },
        { t: 'Fotoğrafı geri it: “Anneanneme sormadan seni dinlemem.”', to: 'a12', set: 'anneye_sadik', guven: { anne: +1, kaan: -1 } }] },

    a12: { set: 'bahce', mood: 'gece', on: ['kaan'], son: true, lines: [
      [N, 'Fotoğrafı ışığa tutuyorsun. Anneannenin on altı yaşındaki yüzü gülüyor. Nermin’in yüzü de. İkisinin arasında, fincanın içinde, minicik bir kalp parlıyor.', 'foto_sende'],
      [N, 'Fotoğrafı ona geri itiyorsun. Kaan itiraz etmiyor. Fotoğrafı defterine koyarken bir an duraksıyor, sonra sayfayı kapatıyor. Kapatırken çok yavaş.', 'anneye_sadik'],
      [N, 'Kaan bir süre susuyor. Bahçenin öteki ucunda kapıcı süpürgesiyle yaprakları topluyor. Sokaktan bir otobüs geçiyor. Kaan arkasından bakıyor.'],
      [N, 'Kaan’ın dizindeki defter açık kalmış. Sayfada çizimler var: fincanlar, cezveler, ok işaretleri, üstü çizilmiş cümleler. Bir sayfanın başında büyük harflerle yazıyor: KELİMESİ KELİMESİNE NE DEMEK?'],
      ['kaan', 'Kurumuş bir dilek ancak o cezveyle bozulur. Babaannem öyle diyor. Sahibinin eliyle.'],
      ['kaan', 'Biliyorum, bunu sormaya hakkım yok. Daha iki gündür tanışıyoruz. Ama soracağım.'],
      [N, 'Sana dönüyor. Aranızdaki karış kapanıyor. Nefesinde nane şekeri var, bir de kahve.'],
      ['kaan', 'Cezveyi bana bir günlüğüne verir misin?'],
      [N, 'Cevabı biliyorsun. Anneannenin yüzü gözünün önünde, kadifedeki boş yuva, sapın üstündeki çizik kalp. Kısa, kolay bir kelime. Bu sabah annene, öğlen Ece’ye, dün gece fincana söyleyecektin.'],
      [N, 'Ağzını açıyorsun. “Hayır” diyeceksin. Dudakların kıpırdıyor. Dilin damağına değiyor. Ses yok.'],
      [N, 'Bir daha deniyorsun. Kelime boğazında, tam orada, bir fincanın dibine yapışmış telve gibi. Çıkmıyor.'],
      [N, 'Başka kelimeler var. Ağzında, hazır, sıra sıra. Bekle. Dur. Sonra. Ama hiçbiri o değil. O kelimenin yerinde yalnızca bir boşluk var, kadifedeki boş yuva gibi, şekli duruyor, kendisi yok.'],
      [N, 'Telve kuruyunca bir şey alıyor. Anneannen söylemişti. Ya da söylemeye çalışmıştı. Bir fincan, bir dilek. Ve bir kelime.'],
      [N, 'Kaan’ın yüzündeki ifade değişiyor. Gözleri dudaklarına iniyor, sonra boğazına. Bir şeyi tanıyor gibi. Bir şeyi çok iyi bildiği bir yerden tanıyor gibi.'],
      ['kaan', 'Bir şey söyleyecek misin?'],
      [N, 'Bahçenin demir kapısı rüzgârda gıcırdıyor. Okulun penceresinden biri bakıyor; bir gölge, kurdeleli bir saç, bir fincan. Sonra perde kapanıyor.'],
      [N, 'Kaan bekliyor. Gözleri umutlu, sonra şaşkın, sonra korkmuş. Sen de bekliyorsun. Kendi ağzından ne çıkacağını.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Kelimesi Kelimesine. “Hayır” diyemeyen birinden her şey istenebilir.' }
  }
};
