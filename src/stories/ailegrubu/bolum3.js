import { N } from '../_ortak.js';

// Sessize Al · Bölüm 3: "İğne İplik"
// Bayramın ikinci günü. Moda'da terzi Melahat Hanım'ın evi (atölye), gelinlik provası. Sevim Hanım "Karaca & Aydın Düğün"
// adlı yeni bir grup kurmuştur; annen Nurten Teyze'ye attığı, dünürü çekiştiren sesli mesajı yanlışlıkla o gruba atar.
// Prova odasında Selin'in korkusu, öğlen kafede Alaz'ın sorusu, Ege ile Alaz'ın ilk atışması (ilk dans şarkısı),
// akşam fırının camında annen, sokakta Arda ile Defne'ye az kalsın yakalanma. Bölüm apartman toplantısı duyurusuyla biter.
//
// EV SAHNESİ NOTU: Karacaların salonu ve mutfağı 'ev' mekânıyla; yatak odaları 'oda'. Terzinin dairesi ve apartmanın giriş katı/kapı önü 'apartman'.
// FIRIN NOTU: fırının önü 'sokak' (akşam).
// Mekânlar: apartman (terzi), ev, kafe, sokak.
// Terzi Melahat Hanım yalnızca anlatıcı ağzından konuşur (cast'ta yok).
// Önceki bölümlerden okunan bayraklar: anneanne_kal, son_vapur, eve_don, satma, bizimle_yasa, hile_ortak, alaz_bakis,
//   alaz_ters, ege_sen_gittin, ege_korktum, kare_alaz, kare_ege, arda_ifsa, arda_kendi, arda_kurtar, firin, anne_iz,
//   polaroid_selin, oy_selin, cemil_korkut, tabela_sok.
// Bu bölümün bayrakları:
//   sevim_karsi / selin_sor / yayin_kapat        gelinlik tartışması
//   mesaj_ben / anne_ozur / yorum_cevir          annenin yanlış sesli mesajı
//   fermuar_ege / ayna_alaz / kendim             nedime elbisesinin fermuarı
//   kacis_saka / kucuk_dugun / yanindayim        Selin'in korkusu (kucuk_dugun: 8. bölüm okur)
//   kalip_selin / kalip_surpriz / kalip_anne     annenin gelinlik kalıbı (anneannenin parmak izi; kalip_surpriz: 10. bölüm)
//   cevap_ev / cevap_alaz / cevap_ege            "Neye bakıyordun?"
//   sarki_ege / sarki_alaz / sarki_aile          ilk dans şarkısı (10. bölüm okur)
//   anne_yanina / babaya_haber / uzak_izle       fırının camında annen
//   kemal_oyala / firina_sakla / defne_tanis     sokakta Kemal Bey
//   pzt_anneanne / pzt_dayi / pzt_selin          pazartesi alıcı görüşmesine hazırlık

export const cast = {};

export const bolum3 = {
  start: 'c0',
  nodes: {
    c0: { set: 'apartman', bolum: 'Bölüm 3 · İğne İplik', on: ['selin', 'sevim', 'anne'], lines: [
      [N, 'Bayramın ikinci günü, sabah on. Moda’da eski bir apartmanın dördüncü katındasın ve kapıyı açan kadının ağzında on iki toplu iğne var. Hiçbirini düşürmeden “Hoş geldiniz” diyor; bu, sirkte bile alkış alacak bir numara.'],
      [N, 'Terzi Melahat Hanım, annenin gelinliğini anneannenle birlikte diken kadının kızı. Annesi öleli on yıl olmuş, makinesi hâlâ salonun köşesinde, pencerenin önünde duruyor. Bayram olduğu hâlde atölyeyi sizin için açmış; annen de karşılığında iki kutu baklavayla gelmiş, çünkü bu ailede minnet kiloyla ödenir.'],
      [N, 'Daire yüksek tavanlı; kartonpiyerlerin arasından ampullerinin yarısı yanmayan bir avize sarkıyor. Eski parkeler her adımda başka bir nota veriyor, salon kendi kendine bir piyano gibi. Ortada bir kürsü, kürsünün üstünde de Selin.'],
      [N, 'Selin gelinlikte: sade, düz, kolsuz, eteği yere değen ipek bir elbise. Dört ay önce seçti, üç kez değiştirtti, şimdi dördüncü kez kürsüde. Melahat Hanım eteğin ucunu, sabrının ucunu korumaya çalışarak iğneliyor.'],
      [N, 'Kürsünün yanındaki sandalyede Selin’in bilgisayarı açık, tablo ekranda. Bugünün satırı: “Prova dört. Durum: son.” Yanında küçük bir not: “Gerçekten son.” Selin bunu kendine yazmış ve tabii ki kendine yazdığı notun da altını üç kez çizmiş.'],
      [N, 'Avucunda dün anneannenin okey masasında uzattığı ojeli kırmızı yedi var; sabah çıkarken cebine atmıştın. Bir okey taşıyla gelinlik provasına gelmek garip görünebilir, ama anneannen buna uğur der ve anneanneyle tartışılmaz.', 'hile_ortak'],
      [N, 'Cebinde katlanmış kırmızı bir levha duruyor: “Satılık.” Dün bahçe parmaklığından söktüğün levha. Evde bırakamadın, atamadın da; artık cebinin kalıcı kiracısı.', 'tabela_sok'],
      [N, 'Pencerenin tam karşısında öbür apartmanın penceresi var; içeride bir piyano, başında bir siluet. Melahat Hanım’ın dediğine göre her sabah onda çalarmış. Bu sabah da çalıyor, yani prova kendi canlı orkestrasıyla yapılıyor.'],
      [N, 'Kucağında anneannenin dün gece alt katta makinenin tablasından çözüp sana verdiği dantel var; annenin gelinliğinden artakalan bir parça. “Selin’e götür” demişti. “Duvağın kenarına. Ben dikemiyorum, Melahat diker.”', 'anneanne_kal'],
      [N, 'Boynunda hâlâ Ege’nin kulaklığı var. Dün gece son vapurda takmış, çıkarmayı unutmuştun; ya da unutmamıştın, kim bilir. Kulaklıktan, şarjı bitmek üzereyken, Taraf B’nin son şarkısı fısıltıyla geliyor.', 'son_vapur'],
      [N, 'Arda arabada omzunda uyuduğundan beri sana sıcak davranıyor. Bu sabah kahvaltıda reçel kavanozunu, hiç istemeden, kendiliğinden sana uzattı. Bu evde bu bir ilk; neredeyse bir resmî ziyaret.', 'eve_don'],
      [N, 'Sevim Hanım salonun öbür ucunda; telefonu yine çubuğun ucunda ama bu sefer yayında değil. Henüz. Elinde bir dergi var ve bir sayfası kıvrılmış: kabarık, katlı, inci işlemeli, prenses biçimli bir gelinlik. Bir pastaya daha çok benziyor.'],
      ['sevim', 'Selinciğim, çok güzel olmuş ama bu bir gecelik değil mi? Bu bir düğün. Düğün biraz kabarık olur. Benim düğünümde eteğimin altına iki kuzenim saklanmıştı, kimse fark etmedi. Ona kabarıklık derim ben.'],
      [N, 'Annen kanepenin ucunda, çantası dizlerinde, dudakları sımsıkı kapalı. Bu sabah evden çıkarken sana ve babana bir kural söyledi: “Dünürle kavga etmem.” Aslında kendine söyledi, ama yüksek sesle, yemin eder gibi.'],
      [N, 'Annenin çantasının fermuarı yarı açık ve içinden bir cam bezi görünüyor. Annen bir terzinin evinde bile silinecek bir cam bulacağını biliyordu; sinirlerinin yedek lastiği bu.'],
      [N, 'Selin kürsüde dönüp aynaya bakıyor; aynada kendini ve arkasında Sevim Hanım’ın dergisini görüyor. Eli kalem kapağına uzanıyor, ama gelinlikte cep yok ve eli havada, çaresiz kalıyor.'],
      ['sevim', 'Ben bir şey demiyorum. Ben karışmam. Sadece fotoğraflarda biraz düz durur diye. Fotoğraflar ömür boyu. Gelin bir gün. Ama fotoğraf ömür boyu.'],
      [N, 'Melahat Hanım ağzındaki iğneleri tek tek çıkarıp yastığa batırıyor. Terziler dünür kavgasına girmez, yalnızca dikiş sökerler. Gözleri sana dönüyor, sonra herkesin gözü sana dönüyor; salon seni bir hakem gibi bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir gelinliğin kumaşı bir kez kesilir. Kimin sözünü dinleteceğini sen seçersen, bu odadaki herkes o sözü kimin söylediğini unutmaz.',
      choices: [
        { t: '“Sevim Hanım, çok güzel bir elbise. Ama bu Selin’in düğünü.”', to: 'c1', set: 'sevim_karsi', guven: { selin: +1 }, toast: 'Sevim Hanım dergiyi kapattı.' },
        { t: 'Selin’e dön: “Sen ne istiyorsun abla?”', to: 'c1', set: 'selin_sor', guven: { selin: +1 }, toast: 'Selin aynada sana baktı.' },
        { t: '“Sevim Hanım, telefonunuz yayında galiba!” de ve kapattır', to: 'c1', set: 'yayin_kapat', toast: 'Sevim Hanım telefonuna dalıp gitti.' }] },

    c1: { tel: { ad: 'Karaca ve Aydın Düğün 💍', tur: 'grup' }, set: 'apartman', on: ['sevim', 'anne', 'selin'], lines: [
      [N, 'Sevim Hanım dergiyi kapatıyor, ama kıvrık sayfa düzelmiyor. “Tabii canım” diyor, “tabii ki, ben sadece söyledim.” Annen sana bir saniye bakıyor; dünürle kavga etmeyen bir annenin, kavgayı onun yerine edene teşekkür eden bakışı.', 'sevim_karsi'],
      [N, 'Selin aynada sana uzun uzun bakıyor. Sonra Sevim Hanım’a dönmeden, doğrudan aynaya konuşuyor: “Ben bunu istiyorum. Düz. Ben düz bir insanım.” Melahat Hanım bir iğneyi yastığa batırıp gizlice gülümsüyor.', 'selin_sor'],
      [N, 'Sevim Hanım telefonuna bakıyor: “Yayında mıyım? Değilim. Ay, şarjım yüzde on! Melahat Hanım, priziniz nerede?” Ve prizin peşinde mutfakta kayboluyor. Gelinlik meselesi de prizle birlikte unutuluyor; teknoloji bazen diplomasiden hızlıdır.', 'yayin_kapat'],
      [N, 'Selin’in eli titriyor. Dün senin fotoğrafınla birlikte çantasına koyduğu gülmeyen fotoğrafını hâlâ taşıyor; şimdi prova masasında duruyor, ama ters değil. Yüzü yukarı.', 'polaroid_selin'],
      [N, 'Telefonlar birden titriyor, ama bu sefer bildirim sesi farklı: yeni bir grup. Sevim Hanım dün gece kurmuş, adı “Karaca ve Aydın Düğün.” Yirmi iki kişi var: iki ailenin bütün kadınları ve ne aradığını bilmeyen birkaç şaşkın adam.'],
      [N, 'Grubun fotoğrafı Selin ile Onur’un nişan fotoğrafı. Altında Sevim Hanım’ın ilk mesajı: “Canlarım, düğün hazırlıkları artık burada! Her şey şeffaf olsun!” Yanında kırmızı, pembe, mor, tam yedi kalp. Şeffaflık hiç bu kadar renkli olmamıştı.'],
      [N, 'Annen kanepeden kalkıp banyoya gidiyor ve kapıyı tam kapatmıyor. İçeriden musluk sesi, ardından annenin alçak, öfkeli, telefona konuşan sesi geliyor. Bir sesli mesaj kaydediyor; muhatap belli, Nurten Teyze.'],
      [N, 'Annen yüzü rahatlamış hâlde çıkıp telefonunu çantasına koyuyor. Bir dakika sonra salondaki yirmi iki telefon aynı anda titriyor. Yeni grupta yeni bir sesli mesaj var ve gönderen: Gülten. Felaketler hep böyle sessizce gelir, bir bildirim sesiyle.'],
      [N, 'Sevim Hanım mutfaktan elinde şarj kablosuyla çıkıyor, mesajı açıp hoparlörden dinlemeye başlıyor. Annenin yüzü önce bembeyaz, sonra kıpkırmızı, sonra da hiçbir rengin karşılayamayacağı bir tona dönüyor.'],
      ['anne', 'Nurten, bu dünür hanım kendini kraliçe sanıyor. Gelinlik beğenmiyormuş. Kendi oğlunun kedi tüyünden aksırdığını bilmiyor, kızımın eteğine karışıyor. Ben dünürle kavga etmem, ama bu kadın beni kavgaya zorluyor. Bir de o telefon çubuğu. Allah aşkına, o çubuğu kim aldı ona?'],
      [N, 'Mesaj bitiyor ve salonu ölüm sessizliği kaplıyor. Piyano bile susmuş; karşı penceredeki siluet bir anlığına durmuş, sanki o da duymuş gibi.'],
      [N, 'Melahat Hanım’ın ağzındaki iğnelerden biri parkeye düşüyor. Bu salonda o iğnenin sesi bir bombadan daha yüksek çıkıyor. Selin kürsüde kıpırdamıyor; gelinliğin eteği bile nefesini tutmuş.'],
      [N, 'Sevim Hanım önce telefonuna, sonra çubuğuna, sonra annene bakıyor. Ağzını açıp kapatıyor. Onur’un kedi alerjisi; oğlunun kedi tüyünden aksırdığını gerçekten bilmiyormuş, yüzünde bu haberin bütün manşetleri var.'],
      [N, 'Annen sana bakıyor. Bu bakışı bu hafta üçüncü kez görüyorsun: önce babanda, sonra Arda’da, şimdi annende. Bu ailede yanlış mesajın bir bayrak yarışı var ve sopa her seferinde, nedense, senin eline geçiyor. Ne yapacaksın?']],
      ipucu: 'Bir sesli mesaj geri alınamaz; ama nasıl anlaşılacağı değiştirilebilir. Bu krizi kimin üstüne yazdığın, iki ailenin ilk kez nasıl el sıkışacağını belirler.',
      choices: [
        { t: '“O benim sesim değil ama mesajı ben gönderdim. Annemin telefonundan. Yanlışlıkla.”', to: 'c2', set: 'mesaj_ben', toast: 'Annen sana bir kez gözlerini kırptı.' },
        { t: 'Annene dön: “Anne. Bence özür dilemenin tam sırası.”', to: 'c2', set: 'anne_ozur', guven: { selin: +1 }, toast: 'Annen derin bir nefes aldı.' },
        { t: '“Sevim Hanım, annem size kraliçe dedi. Bu bizim ailede en büyük iltifattır.”', to: 'c2', set: 'yorum_cevir', toast: 'Sevim Hanım’ın kaşları yukarı kalktı. İnmedi.' }] },

    c2: { set: 'apartman', on: ['sevim', 'anne', 'ege', 'alaz'], lines: [
      [N, '“Ben gönderdim” diyorsun. “Annemin telefonundan. Yanlışlıkla.” Sevim Hanım sana bakıyor; mesajdaki sesin senin sesin olmadığını biliyor, senin de bunu bildiğini biliyor. Kimse bir şey demiyor. Bazen bir yalan, kibarlığın en kibar hâlidir.', 'mesaj_ben'],
      [N, 'Annen sana hızlıca, kimse görmeden bir kez göz kırpıyor. Sonra Sevim Hanım’a dönüp “Çocuklar” diyor, “telefonla oynuyorlar.” Sevim Hanım başını sallıyor ve çubuğunu çantasına koyuyor; bunu ilk kez yapıyor.', 'mesaj_ben'],
      [N, 'Annen derin bir nefes alıp çantasını kanepeye bırakıyor ve Sevim Hanım’ın yanına gidiyor: “Sevim Hanım, ben yaşlı bir kadınım, ağzım bozuktur. Kusura bakmayın.” Sevim Hanım bir an duruyor, sonra gülüyor: “Siz yaşlıysanız ben neyim? Çubuğu oğlum aldı. Ege. Doğum günümde.”', 'anne_ozur'],
      [N, 'İki kadın bir süre yan yana duruyor. Sonra Sevim Hanım çok alçak sesle soruyor: “Onur kedilere mi alerjik? Veteriner oldu ama. Bana hiç söylemedi.” Annen omuz silkiyor: “Çocuklar her şeyi söylemez. Bizim evde bir hafta içinde üç sır çıktı.”', 'anne_ozur'],
      [N, '“Kraliçe” diyorsun. “Bizim ailede en büyük iltifattır. Anneanneme de kraliçe deriz, bayramda okey masasında taş dağıtırken.” Sevim Hanım kaşları havada sana bakıyor. Annen arkada ani bir öksürük krizine giriyor, Selin aynaya dönüp gülüşünü saklıyor.', 'yorum_cevir'],
      [N, 'Sevim Hanım bir süre düşünüyor, sonra çubuğunu çıkarıp tutuyor: “O zaman çubuk da asam olsun.” Gülüyor ve annen de gülüyor. Annen gülerken dişlerini göstermez; bugün gösteriyor, tarihe not düşülsün.', 'yorum_cevir'],
      [N, 'Kapı çalıyor. Melahat Hanım ağzını yeni iğnelerle doldurduğu için açamıyor, sen açıyorsun. Kapıda iki kişi var: biri elinde kahve tepsisiyle, öbürü boynunda iki makineyle. Aynı anda gelmişler ve birbirlerine bakmamak için büyük çaba harcıyorlar.'],
      [N, 'Merdiven boşluğunda kim önce girecek diye bir an duruyorlar. Ege tepsiyi bir elinden ötekine alıyor, Alaz makinelerden birini bir omzundan ötekine asıyor. Sonra ikisi birden adım atıp kapının pervazına aynı anda çarpıyor ve kahvelerden biri, olay yerini terk eder gibi, taşıyor.'],
      ['ege', 'Annemi almaya geldim. Bir de kahve getirdim. Herkese. Gelin hanıma ıhlamur. Onur söyledi, stres olunca ıhlamur içermişsin abla.'],
      ['alaz', 'Ben de prova kamera arkasına geldim. Selin Hanım’ın tablosunda yazıyor: prova, saat on bir, arka sahne. Saat on bire üç var. İki gün üst üste erkenci oldum. Bu beni korkutuyor.'],
      [N, 'Ege senin boynundaki kulaklığa bakıyor; dün akşam vapurda taktığı kulaklığa. Bir şey söylemiyor, ama gülümsemesi cümlesinin sonunu yine yukarı kaldırıyor.', 'son_vapur'],
      [N, 'Alaz seni görünce cebine dokunuyor; dün yakından çektiği fotoğraf orada. Sonra Ege’ye bakıp kahve tepsisinden bir bardak alıyor. Alaz kahve içmez, çay da içmez; bardağı yalnızca elinde bir şey olsun diye tutuyor.', 'alaz_bakis'],
      [N, 'Alaz seninle göz göze gelmiyor. Dün kareyi sildirmeye kalktığından beri sana fazla kibar. Ve kibarlık, bir fotoğrafçının en uzak çekimidir.', 'alaz_ters'],
      [N, 'Melahat Hanım iğneleri ağzından çıkarıp seni işaret ediyor: nedime elbisesi. Selin’in nedimesi sensin, tablonun yedinci satırı. Elbise hazır, deneme vakti. Melahat Hanım seni yatak odasına itiyor; elbise yeşil, ipek ve arkasında uzun, sinsi bir fermuar var.'],
      [N, 'Elbiseyi giyiyorsun ve fermuar, tam beklediğin gibi, sırtının ortasında takılıyor. Uzanamıyorsun. Melahat Hanım Selin’in eteğine gömülmüş, annenle Sevim Hanım mutfakta ıhlamur demliyor. Kapının önünde yalnızca iki kişi kalmış: tepsiye yer arayan Ege ve makinesiyle oynayan Alaz. Ne yapacaksın?']],
      ipucu: 'Bir fermuar küçük bir iş. Ama kime arkanı döndüğün, kime güvendiğini söyler. Bazen de kimseye dönmemek bir cevaptır.',
      choices: [
        { t: '“Ege, fermuara bakar mısın?”', to: 'c3', set: 'fermuar_ege', guven: { ege: +1 }, toast: 'Kahve tepsisi komodinin üstünde kaldı.' },
        { t: '“Alaz, fermuar. Sonra bu elbiseyi bir de aynadan çek.”', to: 'c3', set: 'ayna_alaz', guven: { alaz: +1 }, toast: 'Alaz makinesini omzuna attı.' },
        { t: 'Kapıyı kapat. Fermuarı askının ucuyla kendin çek.', to: 'c3', set: 'kendim', toast: 'Askı fermuarı yakaladı. Üçüncü denemede.' }] },

    c3: { set: 'apartman', on: ['selin'], lines: [
      [N, 'Ege tepsiyi komodinin üstüne bırakıp yaklaşıyor. Fermuarın ucunu tutuyor ama hemen çekmiyor; parmak uçları bir an sırtının ortasına, yedi yıl önce de bildiği bir yere değiyor. Sonra fermuar yukarı kayıyor. “Takılmıştı” diyor, sesi biraz kısık.', 'fermuar_ege'],
      [N, 'Ege hemen geri çekilmiyor. Aynada yüzleriniz yan yana; lisedeki okul fotoğrafında da böyleydiniz, iki sıra arka arkaya. Ege aynadan kaçıyor. “Yeşil sana yakışıyor” diyor. “Hep yakıştı.”', 'fermuar_ege'],
      [N, 'Alaz makinesini omzuna atıp fermuarı tek hamlede çekiyor: “Fermuarcıyım. Rize’de halamın dükkânı vardı.” Sonra aynanın karşısına geçip makineyi kaldırıyor. Aynada sen, arkanda Alaz, Alaz’ın makinesinde ikiniz; flaşsız tek bir kare. “Bu kareyi kimseye satmam” diyor.', 'ayna_alaz'],
      [N, 'Kapıyı kapatıp bir askıyı çözüyorsun ve ucuyla fermuarı yakalamaya çalışıyorsun. Birinci deneme, ikinci deneme, üçüncüde fermuar yukarı kayıyor ve kendinle gurur duyuyorsun. Kapının öbür yanında iki kişinin aynı anda nefes verdiğini duyuyorsun; hayal kırıklığı mı, rahatlama mı, bilinmez.', 'kendim'],
      [N, 'Yatak odasının kapısı açılıyor ve gelinliğiyle Selin giriyor. Eteğini iki eliyle toplamış; kapıyı arkasından kapatıp kilitliyor, sırtını kapıya yaslıyor. Kapının öbür yanında bütün dünya var, bu yanında yalnızca siz ikiniz.'],
      [N, 'Selin’in yüzü gelinliğinden bile beyaz. Yatağın kenarına oturuyor, eteği etrafında bir göl gibi açılıyor. Ellerini dizlerine koyuyor; eller, tablonun hiçbir satırına uymayacak biçimde titriyor.'],
      ['selin', 'Bir dakika. Sadece bir dakika. Nefes alacağım. Tabloda bir satır var: Gelin nefes alır. Saat on bir yirmi. Şu an on bir on sekiz. İki dakika erkenim.'],
      [N, 'Yanına oturuyorsun; yeşil elbise beyaz elbisenin yanında. Melahat Hanım’ın aynasında iki kardeş, iki prova. Selin aynaya bakmıyor.'],
      ['selin', 'Ben Onur’u istiyorum. Onur’la evlenmek istiyorum. Ama ben bu düğünü istemiyorum. Üç yüz kişi. İki grup. Bir canlı yayın. Bir dünür çubuğu. Bir fırın. Bir satılık ev. Bir kardeşin sevgilisi. Bir de...'],
      [N, 'Selin susuyor; “Bir de” diye başladığı cümleyi bitirmiyor. Gözleri bir an kulaklığa kayıyor, senin boynundaki kulaklığa ya da onun yokluğuna. Sonra yere bakıyor.'],
      [N, 'Dün iskelede sana “Bir gün bir şey anlatacağım” demişti; şimdi yarım bir cümlenin ucunda duruyor. Bu, o şey mi? Sormuyorsun. Selin elini tutuyor.'],
      [N, 'Dün tablosundaki bir satırı kırmızıdan sarıya çevirmişti. Şimdi o satırın ne olduğunu tahmin ediyorsun: bir sırrın satırı. Selin kendi tablosunda adını kendine bile yazmamış.', 'ege_sen_gittin'],
      ['selin', 'Bazen düşünüyorum. Belediyeye gidip on dakikada evlensek. İkimiz. İki şahit. Sonra herkese bir mesaj atsak: evlendik, kusura bakmayın. Bir de bir pasta resmi. Sonra telefonları kapatsak.'],
      [N, 'Selin gelinliğin eteğini avucunda buruşturuyor; Melahat Hanım görse bayılır. Sonra bırakıp avucuyla düzeltiyor, düzeltiyor. “Biliyor musun” diyor, “Onur bana evlenme teklifini bir veteriner kliniğinde etti, bir kediyi aşılarken. Kedi tırmaladı, Onur aksırdı, yüzük yere düştü, kedi de üstüne yattı.”'],
      [N, '“Ben evet dedim” diyor Selin, “kedinin altından yüzüğü çekerken. O an tablo yoktu, kimse yayında değildi, kimse grup kurmamıştı. Ben o anı istiyorum. Düğünü değil. O anı.”'],
      [N, 'Kapının öbür yanından Sevim Hanım’ın sesi geliyor: “Gelin nerede? Canlar, gelin kayboldu!” Annenin sesi: “Sevim Hanım, lütfen.” Melahat Hanım’dan ses yok, ağzı iğne dolu. Selin gözlerini kapatıyor. Ne diyeceksin?']],
      ipucu: 'Ablanın korkusuna bir şaka, bir plan ya da bir omuz verebilirsin. Hangisini verirsen, düğünün nasıl biçimleneceğine o da bir dikiş atar.',
      choices: [
        { t: '“Kaçalım mı? Pencereden. Ben arabayı çalıştırırım.”', to: 'c3b', set: 'kacis_saka', guven: { selin: +1 }, toast: 'Selin kahkahayı eline gömdü.' },
        { t: '“Küçült o zaman. Sen istemiyorsan kimse istemesin.”', to: 'c3b', set: 'kucuk_dugun', toast: 'Selin gözlerini açtı. Uzun uzun baktı.' },
        { t: '“Ben yanındayım. Üç yüz kişinin ortasında da, belediyede de.”', to: 'c3b', set: 'yanindayim', guven: { selin: +1 }, toast: 'Selin başını omzuna koydu.' }] },

    c3b: { set: 'apartman', on: ['selin', 'anne'], lines: [
      [N, '“Kaçalım mı?” diyorsun. “Pencereden. Ben arabayı çalıştırırım.” Selin önce bakıyor, sonra kahkahasını avucuna gömüyor: “Arabamız yok. Senin ehliyetin bile yok.” “O zaman koşarız” diyorsun. Selin gülerken ağlıyor, ağlarken gülüyor; gelinliğin eteği onunla birlikte titriyor.', 'kacis_saka'],
      [N, '“Küçült o zaman” diyorsun. Selin gözlerini açıp sana uzun uzun bakıyor: “Annem beni öldürür. Sevim Hanım iki kere öldürür. Tablo da ölür.” Ama bunu söylerken bir şey hesaplıyor; Selin hesap yaparken kaşının ucu kıpırdar, ve şu an kıpırdıyor.', 'kucuk_dugun'],
      [N, '“Ben yanındayım” diyorsun. Selin başını omzuna koyuyor, gelinliğin ipeği yeşil ipeğe değiyor. Bir süre öyle kalıyorsunuz. Kapının öbür yanında dünya bekliyor; bu yanında yalnızca iki kardeş ve on bir yirminin geçmesini bekleyen bir tablo var.', 'yanindayim'],
      [N, 'Kapıyı açıyorsunuz ve salon üstünüze yürüyor: Sevim Hanım’ın “Canlar, gelin bulundu!” çığlığı, annenin elindeki ıhlamur, Melahat Hanım’ın iğneleri, Ege’nin tepsisi, Alaz’ın makinesinin tıkırtısı. Selin eşikte bir saniye durup gülümsüyor; bir gelin gülümsemesi. Farkı senden başka kimse anlamıyor.'],
      [N, 'Herkes mutfağa çekilince Melahat Hanım seni pencerenin önündeki eski makineye çağırıyor ve çekmecesini açıyor. İçinde sararmış, katlanmış kâğıtlar var: annesinin elinden çıkmış kalıplar. Birinin üstünde kurşun kalemle bir isim yazıyor: Gülten.'],
      [N, 'Annenin gelinliğinin kalıbı bu; otuz iki yıl önce bu çekmeceye girmiş ve hiç çıkmamış. Kenarında bir not: “Bel iki parmak daralt. Gelin heyecandan zayıfladı.” Altında anneannenin imzası değil, mavi mürekkepli bir başparmak izi var.'],
      [N, 'Melahat Hanım iğneleri ağzından çıkarıp bu sabah ilk kez uzun uzun konuşuyor: “Annem derdi ki, Saniye Hanım hiçbir şeye imza atmaz, parmak basar. Okumayı sevmez, derdi.” Gülüyor. Sen gülmüyorsun; sandıktaki mavi defter, titrek büyük harfler ve yarısına kadar aşınmış silgi aklına geliyor.'],
      [N, 'Elindeki paket hâlâ duruyor; anneannenin dantel parçası. Melahat Hanım paketi açıp danteli kalıbın üstüne koyuyor ve parça tıpatıp oturuyor. Otuz iki yıl önceki gelinliğin eteğinden kesilmiş bu dantel, Melahat Hanım’a göre duvağın kenarına mükemmel yakışacak.', 'anneanne_kal'],
      [N, 'Melahat Hanım kalıbı sana uzatıyor: “Bunu ne yapalım? Selin’in gelinliği bitti sayılır. Ama bu kâğıdı kim saklayacak? Ben yaşlanıyorum. Çekmecede kalırsa bir gün çöpe gider.” Elinde annenin bel ölçüsü ve anneannenin parmağı duruyor. Ne yapacaksın?']],
      ipucu: 'Eski bir kalıp üç kuşağın ölçüsünü taşıyor. Onu kime, ne zaman verdiğin, düğün gecesi bir sandığın açılıp açılmayacağını değiştirebilir.',
      choices: [
        { t: 'Selin’e götür, hemen göster', to: 'c4', set: 'kalip_selin', guven: { selin: +1 }, toast: 'Selin kâğıdı iki eliyle tuttu.' },
        { t: 'Sakla. Düğün sabahı sürpriz olsun.', to: 'c4', set: 'kalip_surpriz', toast: 'Kalıp çantanın en iç gözüne girdi.' },
        { t: 'Annene ver: “Bu senin, anne.”', to: 'c4', set: 'kalip_anne', toast: 'Annen ıhlamur bardağını bıraktı.' }] },

    c4: { set: 'kafe', on: ['alaz'], lines: [
      [N, 'Öğle oluyor, prova bitiyor. Moda’da, bir hafta önce fotoğrafçı görüştüğünüz kafedesin: aynı masa, aynı tuğla duvar, camında aynı parmak kalbi olan aynı vitrin. Kimse silmemiş, kafe sahibi bile; belki de kalbi kafe sahibi çizdi.'],
      [N, 'Selin kalıbı iki eliyle tutmuş, “Bel iki parmak daralt” yazısına parmağını koyup gülmüştü: “Annem zayıflamış. Heyecandan. Annem heyecanlanır mıydı?” Sonra kalıbı dosyanın en arkasına koymuştu. Dosyanın en önemli sayfası artık en arkada duruyor.', 'kalip_selin'],
      [N, 'Kalıp çantanın en iç gözünde. Çantayı her açtığında katlanmış kâğıdın köşesi parmağına değiyor. Düğün sabahına kadar orada kalacak ve kimseye söylemedin; bu ailede artık senin de bir sırrın var, hoş geldin kulübe.', 'kalip_surpriz'],
      [N, 'Annen kalıbı alınca ıhlamur bardağını bırakmıştı. Kâğıdı açıp “Bel iki parmak daralt” satırını okumuş ve tek kelime etmeden göğsüne bastırmıştı. Sevim Hanım bir şey sormaya yeltenmiş, annen ilk kez bir dünüre kibarca “Sonra” demiş ve Sevim Hanım susmuştu.', 'kalip_anne'],
      [N, 'Selin, annen ve Sevim Hanım’la öğle yemeğine gitti; iki dünürün ilk ortak yemeği, tablodaki adıyla “Barış görüşmesi.” Onları annesinin arabasıyla Ege götürdü. Sen kafeye geldin, Alaz da geldi; ayrı ayrı, ama nedense aynı masaya.'],
      [N, 'Garson iki bardak su bırakıyor, Alaz suyuna bir dilim limon istiyor. Limon geliyor ama Alaz sıkmıyor, bardağın kenarına takıp bakıyor. “Rize’de her şeyin yanında çay olur” diyor. “Ben çay içmeyince annem bana limon verirdi. Elinde bir şey olsun diye.”'],
      [N, 'Kafenin köşesinde iğnesi kalkık bir pikap duruyor. Alaz pikaba, sonra sana bakıyor: “Senin üst kattaki komşu bunu duysa ağlar.” Defne’nin plaklarını nereden bildiğini soruyorsun. “Bayramda Arda anlattı” diyor. “Fotoğrafçılara herkes her şeyi anlatır. Biz susarız diye.”'],
      [N, 'Alaz makinesini masaya koyuyor; ekranda provadan kareler var. Selin kürsüde, Selin aynada, Sevim Hanım çubuğuyla. Bir de annen ile Sevim Hanım mutfak kapısında, ilk kez yan yana, ellerinde ıhlamur bardakları. Alaz bu kareyi büyütüyor: “Bu albümün ilk sayfası.”'],
      [N, 'Bir kare daha: ağzında iğnelerle Selin’in eteğinin ucunda diz çökmüş Melahat Hanım; yalnızca elleri ve iğneler görünüyor. Alaz bu kareye uzun bakıyor: “Annesinin makinesi de kadrajda. Fark ettin mi? Her karede bir köşede. Kimse onu çekmek istemedi, ama hep orada.”'],
      [N, 'Sonra yeşil elbiseli bir kare geliyor: sen, aynada, arkanda bulanık bir şey. Alaz bunu hızla geçiyor, sonra geri gelip bir saniye bakıyor, sonra yine geçiyor. Bu kadar hızlı geçilen bir kare, aslında en uzun bakılan karedir.'],
      ['alaz', 'Dün sana bir soru sordum. Mesajla. Kırmızı daireyle. Cevap vermedin. Görüldü attın. Bunu beklemiyordum ama bir şekilde de bekliyordum.'],
      [N, 'Alaz gülüyor ama elindeki bardağı durmadan çeviriyor. Garson gelip “Çay?” diye soruyor; Alaz “Hayır” diyor. “Rizeli misiniz?” Alaz “Evet” diyor. Garson bir süre bu ulusal çelişkiye şaşkın şaşkın bakıp uzaklaşıyor.'],
      ['alaz', 'Bayram fotoğrafında herkes telefona bakıyordu. Sen de bakmıyordun. Kimseye bakmıyordun. Gözlerin kadrajın dışındaydı. Fotoğrafçı olarak soruyorum: neye bakıyordun?'],
      [N, 'Bayramda Alaz’ın kadrajının dışında, makinenin yanında duruyordun; kumanda elindeydi ve flaş patladığında kadrajda değildin. Ama Alaz o anı da çekmiş, makineyi çevirip sayarken. Şimdi ekranda gösteriyor: kumandayı tutan bir el, yarım bir yüz, bir erik çiçeği.', 'kare_alaz'],
      [N, 'Bayram fotoğrafında Ege’nin yanında durmuştun, aranızda bir parmak boşluk vardı. Alaz o boşluğu yakınlaştırıp sana gösteriyor: “Bu boşluk, fotoğraftaki en kalabalık yer.”', 'kare_ege'],
      [N, 'Hatırlıyorsun; flaş patlamadan hemen önceki anı. Erik ağacının gövdesi, çivideki paslı kova, kovanın içindeki kuş yuvası. Bir de yokuşun aşağısında kulaklığını eline almış biri, ya da makinenin arkasında sayan biri. Bir, iki.'],
      [N, 'Alaz cevabı beklerken kayışı yine parmağına doluyor, yine üç kez, ve parmak ucu yine kızarıyor. Bunu yaptığından haberi yok; senin ise var. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı sana bir kadraj sordu. Ona doğruyu da söyleyebilirsin, hoşuna gidecek olanı da. İkisinin aynı şey olup olmadığını yalnızca sen biliyorsun.',
      choices: [
        { t: '“Kovaya. Erik ağacındaki kovaya. O ev satılırsa kova da gider.”', to: 'c5', set: 'cevap_ev', guven: { alaz: +1 }, toast: 'Alaz kayışı çözdü.' },
        { t: '“Sana. Sayıyordun. Bir, iki. Üçü hiç saymadın.”', to: 'c5', set: 'cevap_alaz', guven: { alaz: +1 }, toast: 'Alaz’ın elinden bardak kaydı. Masa yakaladı.' },
        { t: '“Ege’ye. Doğrusu bu.”', to: 'c5', set: 'cevap_ege', guven: { ege: +1 }, toast: 'Alaz başını salladı. “Teşekkürler. Dürüstlük pahalıdır.”' }] },

    c5: { set: 'kafe', on: ['alaz', 'ege'], lines: [
      [N, '“Kovaya” diyorsun. “Erik ağacındaki kovaya. Kuş yuva yapmış. O ev satılırsa kova da gider, yuva da.” Alaz kayışı çözüyor ve uzun süre susuyor. Sonra “Ben o kovayı çekeceğim” diyor. “Ev satılsa da kova bir yerde kalsın.” Telefonuna tek kelimelik bir not yazıyor: Kova.', 'cevap_ev'],
      [N, '“Sana” diyorsun. “Sayıyordun. Bir, iki. Üçü hiç saymadın, telefonlar çaldı.” Alaz’ın elinden bardak kayıyor, son anda masanın kenarı yakalıyor. Alaz önce bardağa, sonra sana bakıyor: “Üçü sayardım. Sayacaktım. Sen bakınca unuttum.”', 'cevap_alaz'],
      [N, '“Ege’ye” diyorsun. Alaz başını sallıyor: “Teşekkürler. Dürüstlük pahalıdır, ben de pahalı fotoğrafları severim.” Ama makinesini masadan alıp çantasına koyuyor ve fermuarı çekmiyor; çanta açık, bir yara gibi kalıyor.', 'cevap_ege'],
      [N, 'Kafenin kapısı açılıyor ve Ege giriyor. Annesini lokantaya bırakmış, arabayı park etmiş, buraya gelmiş. Kimse ona nerede olduğunuzu söylemedi, ama burası yedi yıl önce de oturduğunuz kafe. Vitrindeki kalbi kimin çizdiğini şimdi biraz daha fazla merak ediyorsun.'],
      ['ege', 'Selin’in tablosunda bir satır daha varmış. Annem söyledi. İlk dans şarkısı. Yanında senin adın yazıyormuş. “{ad} seçecek.” Ben de müziği çalacağım. Yani... konuşmamız lazım. İş olarak.'],
      [N, 'Ege sandalyeyi çekip oturuyor ve Alaz’la göz göze geliyor. Alaz elini uzatıyor: “Alaz. Fotoğraf.” Ege sıkıyor: “Ege. Ses.” El sıkışma çok, çok uzun sürüyor; iki ülkenin anlaşma imzalaması bile bu kadar sürmez. Sonra aynı anda bırakıyorlar.'],
      [N, 'Garson üçüncü bir bardak su getiriyor; Ege bir dikişte içiyor, Alaz ise limonuna bakmaya devam ediyor. Masada üç bardak, iki adam kılığına girmiş bir sessizlik ve sen varsınız. Garson bir şey olacakmış gibi bir an bekliyor; olmuyor, gidiyor.'],
      [N, 'Ege’nin gözü Alaz’ın ekranına kayıyor; yeşil elbiseli kare hâlâ açık. Alaz ekranı kapatmıyor, Ege de bakmayı bırakmıyor. Bir süre ikisi de aynı fotoğrafa, senin fotoğrafına bakıyor; sen tam ortalarında otururken.'],
      ['alaz', 'Bir düğünün en önemli anı ilk danstır. Ben ışığı ayarlarım. Siz şarkıyı. Benim önerim: yavaş bir şey. Ama Karadeniz’den. Kemençe girsin araya. Herkes ağlasın, sonra horona kalksın. Duygu yönetimi.'],
      ['ege', 'İlk dans şarkısı bir hikâye anlatır. Kemençe hikâye anlatmaz, bağırır. Benim önerim başka. Bir kaset vardı. Taraf B’nin dördüncü şarkısı. Onu biliyorsun.'],
      [N, 'Biliyorsun. Dördüncü şarkı, lise bahçesinde, bankta, tek kulaklığı sana uzatıp ötekini kendine taktığı şarkı; ilk kez elini tuttuğu şarkı. Selin’in ilk dansında o şarkı çalarsa kimse fark etmez. Sen fark edersin.'],
      [N, 'Telefonun titriyor; annen, bu kez özelden. Fethi Bey’in albümünden bir fotoğraf atmış: annenle babanın ilk dansı. Altında: “Selin’e söyleme. Bizim şarkımız ‘Bir Bahar Akşamı’ydı. Baban bastı ayağıma. Ama güzeldi.”'],
      [N, 'İki kişi sana bakıyor; biri ışığı tutuyor, biri şarkıyı. Telefonunda da annenle babanın otuz iki yıllık şarkısı. Bir ilk dans şarkısı seçmek, bir yüzük seçmekten daha tehlikeli olabilir. Hangisini seçeceksin?']],
      ipucu: 'İlk dans şarkısı ablanın; ama seçen sensin. Seçtiğin şarkı o gece kimin kulağında çalacak, düğün gecesi onu göreceksin.',
      choices: [
        { t: '“Taraf B, dördüncü şarkı.”', to: 'c6', set: 'sarki_ege', guven: { ege: +1 }, toast: 'Ege gözlerini bir an kapattı.' },
        { t: '“Kemençe girsin. Herkes ağlasın.”', to: 'c6', set: 'sarki_alaz', guven: { alaz: +1 }, toast: 'Alaz masaya iki kez vurdu.' },
        { t: '“Bir Bahar Akşamı. Annemle babamın şarkısı.”', to: 'c6', set: 'sarki_aile', guven: { selin: +1 }, toast: 'İkisi de bir an sustu. Sonra ikisi de gülümsedi.' }] },

    c6: { set: 'sokak', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, '“Taraf B” diyorsun. “Dördüncü şarkı.” Ege elini boynuna, orada olmayan bir şeye dokunur gibi götürüp gülüyor. Alaz bir sana, bir Ege’ye bakıyor ve hiçbir şey sormuyor; fotoğrafçı sormaz, yakalar.', 'sarki_ege'],
      [N, '“Kemençe girsin” diyorsun. “Herkes ağlasın.” Alaz masaya iki kez vuruyor. Ege kaşlarını kaldırıp sonra gülüyor: “Tamam. Kemençe. Ama ben düzenlerim; kemençe bağırmasın, anlatsın.” Alaz el sıkışmak için yine elini uzatıyor; bu sefer kısa bir sıkışma, neyse ki.', 'sarki_alaz'],
      [N, '“Bir Bahar Akşamı” diyorsun. “Annemle babamın şarkısı.” İkisi de bir an susuyor, sonra birlikte gülümsüyorlar. Ege “Eski bir kayıt bulurum” diyor, Alaz “Fethi Abi’nin karelerini perdeye yansıtırız.” Bir anlığına ikisi aynı ekibin iki parçası oluyor.', 'sarki_aile'],
      [N, 'Akşam olunca Moda’dan eve yürüyorsun. Sokaklar bayram akşamının sessizliğinde; kapı önlerinde ayakkabılar, pencerelerden televizyon sesleri. Fırının sokağına sapıyorsun; bilerek değil, ayakların seni oraya götürüyor.'],
      [N, 'Yolda Selin yazıyor: “Barış görüşmesi bitti. Sevim Hanım ile annem aynı tatlıyı paylaştı. Kazandibi. Kaşıklar ayrı ama aynı tabak. Tabloya yeşil yazdım.” Bir dakika sonra: “Sevim Hanım masada Onur’a kedi alerjisini sordu. Onur ağladı. Annesi de. Garson da.”'],
      [N, 'Bir köşede simitçi tablasını topluyor, son üç simit kalmış. Birini alıyorsun ve aklına Alaz’ın minibüs simidi geliyor. Bu simit bayat değil, ama yine de yarısını cebine koyuyorsun; neden koyduğunu kendine bile açıklayamıyorsun.'],
      [N, 'Sabah dörtte bu fırının hamurunu yoğurmuştun ve ellerin hâlâ hatırlıyor. Kepenge yaklaştıkça avuçların hamurun sıcaklığını arıyor.', 'firin'],
      [N, 'Fırının ışığı yanıyor, kepenk yarıya kadar açık. Camın arkasında baban akşam ekmeği için hamur yoğuruyor, Rıza Usta tabureye oturmuş gazete okuyor. Fırının içi turuncu, sokak mavi; iki renk arasında bir cam var.'],
      [N, 'Ama sokakta yalnız değilsin. Karşı kaldırımda, bir apartman kapısının gölgesinde, elinde alışveriş filesi, saçında topuzla biri duruyor: annen.'],
      [N, 'Annen camın arkasındaki babana kıpırdamadan bakıyor. Filenin içinde bir paket un var: Kayalar Un, bakkaldan alınmış. Annen fırına un taşımaya mı gelmiş, babanın yüzünü görmeye mi, anlayamıyorsun; belki annen de bilmiyor.'],
      [N, 'İki aydır babanın saçının fırın koktuğunu bildiğini sana söylemişti. Şimdi o kokunun geldiği yerin tam karşısında duruyor, ama içeri girmiyor; kırgınlık da bir kapının önünde bekler.', 'anne_iz'],
      [N, 'Annen seni görmüyor, baban da annenin orada olduğunu bilmiyor. Rıza Usta gazetesini indirip bir an kapıya bakıyor, sonra yine gazetesine dönüyor. Rıza Usta her şeyi görür, ama yalnızca gerekeni söyler.'],
      [N, 'Baban hamuru tezgâha vuruyor ve hamur, bu sefer, kabarıyor. Baban sevinçle ellerini çırpıyor, un havalanıyor. Karşı kaldırımda annen elini ağzına götürüyor; gülüşünü mü tutuyor, ağlamasını mı, bilinmez. Ne yapacaksın?']],
      ipucu: 'İki kişi otuz iki yıldır aynı evde ve şimdi bir sokağın iki yakasında. Aradaki yolu kim geçecek, sen mi, onlar mı?',
      choices: [
        { t: 'Annenin yanına git, filesini al: “Hadi anne. Un taşıyalım.”', to: 'c7', set: 'anne_yanina', guven: { selin: +1 }, toast: 'Annen önce irkildi. Sonra filenin sapını bıraktı.' },
        { t: 'Fırına gir, babana fısılda: “Karşı kaldırıma bak.”', to: 'c7', set: 'babaya_haber', toast: 'Babanın elleri unlu kaldı.' },
        { t: 'Uzaktan izle. Bu onların sokağı.', to: 'c7', set: 'uzak_izle', toast: 'Annen bir adım attı. Sonra bir adım geri.' }] },

    c7: { set: 'sokak', mood: 'gece', on: ['arda', 'anne', 'baba'], lines: [
      [N, 'Annenin yanına gidiyorsun. Annen irkiliyor, seni görünce bir an yakalanmış bir çocuk gibi bakıyor. Sonra filenin sapını bırakıyor: “Un ağır. Ben kendim için almadım.” Fileyi taşıyıp karşıya geçiyorsunuz ve kapıyı sen açıyorsun.', 'anne_yanina'],
      [N, 'Baban başını kaldırıyor: annen kapıda, elleri boş, sen arkasında, elinde un. Baban unlu ellerini önlüğüne siliyor, siliyor, siliyor. Annen “Hamurun kabarmış” diyor, baban “İlk kez akşam” diyor. Rıza Usta gazetesini kaldırıp yüzünü saklıyor; bazı anlara tanık olmak bile fazla gelir.', 'anne_yanina'],
      [N, 'Fırına girip babana fısıldıyorsun: “Karşı kaldırıma bak.” Baban bakıyor ve elindeki hamur yere düşüyor. Unlu elleriyle kapıdan fırlayıp karşıya geçiyor. Annen kaçmıyor. Baban annenin önünde, elleri havada duruyor; dokunsa anneni baştan aşağı unlayacak.', 'babaya_haber'],
      [N, 'Annen babanın bıyığındaki una bakıyor, sonra parmağının ucuyla babanın kaşındaki unu siliyor. Hiçbir şey söylemiyor, baban da. Sokağın ortasında, bir bayram akşamında, otuz iki yıl sonra.', 'babaya_haber'],
      [N, 'Uzaktan izliyorsun. Annen bir adım atıyor, bir adım geri çekiliyor, sonra fileyi kapının önüne bırakıp hızla gidiyor. Baban akşam kepengi indirirken kapının önünde bir paket un bulacak ve kimin bıraktığını soracak. Rıza Usta bilmiyorum diyecek. Rıza Usta her şeyi bilir.', 'uzak_izle'],
      [N, 'Fırının sokağının köşesinden bir gülüşme sesi geliyor. Sokak lambasının altında iki kişi var: biri Arda, kulaklığı boynunda, eli cebinde değil, birinin elinde. Öbürü kızıl saçlı, uzun etekli, kolunda bir plak kabı olan Defne.'],
      [N, 'Defne’yi ilk kez bu kadar yakından görüyorsun; merdivenlerde yıllardır selam vermeden geçtiğin, Kayalar’ın sessiz kızı. Gülerken başını geriye atıyor. Arda ona elleriyle bir şey anlatıyor; Arda kimseye elleriyle bir şey anlatmaz, demek ki iş ciddi.'],
      [N, 'Defne’nin plak kabının üstünde, saçları kabarık, gözleri kapalı eski bir kadın şarkıcının yüzü var. Defne plağı göğsüne bastırıp gülüyor, Arda da plağın köşesini, sanki plak bir elmiş gibi, tutuyor.'],
      [N, 'Bayram ziyaretinde Defne’nin adını bütün bahçeye sen söylemiştin ve Arda o günden beri seninle konuşmuyor. Ama şimdi seni görünce elini Defne’nin elinden çekmiyor; bunun bir meydan okuma olduğunu çok iyi biliyorsun.', 'arda_ifsa'],
      [N, 'Bayram ziyaretinde Arda bütün bahçenin önünde Defne’nin adını kendisi söylemiş, soyadını sormayın demişti. Şimdi o soyadı, sokağın öbür ucundan, iki ağır adımla geliyor.', 'arda_kendi'],
      [N, 'Bayram ziyaretinde Arda’nın mesajını ben yazdım demiştin ve annen sana kime Defterim dediğini sormuştu. Arda o gece kapına bir çikolata bırakmıştı, üstünde “Borcum yarıya indi” yazıyordu. Kardeş muhasebesi bu kadar titiz tutulur.', 'arda_kurtar'],
      [N, 'Ve sokağın öbür ucundan, elinde bir poşet ekmekle, ağır adımlarla biri geliyor: kalın kaşlı, gri bıyıklı, şapkalı bir adam. Kemal Bey. Defne’nin babası, babanın on iki yıllık balkon düşmanı ve fırının un tedarikçisi.'],
      [N, 'Kemal Bey’i on iki yıldır merdivenlerde görüyorsun ama hiç bu kadar dikkatli bakmamıştın. Ceketinin dirseklerinde, babanınkiler gibi, un var; şapkasının kenarında da. İki adam aynı unun içinde, iki ayrı katta, on iki yıldır selamlaşmadan yaşıyor.'],
      [N, 'Kemal Bey henüz Arda’yı görmedi, ekmek poşetine bakıyor; ekmeğin üstünde Karaca Fırını’nın küçük kâğıt etiketi var. Fırının önüne gelince başını kaldıracak ve lambanın altındaki iki kişiyi görecek. Arda seni görüyor, Defne seni görüyor, Kemal Bey yirmi adım uzakta. Ne yapacaksın?']],
      ipucu: 'Bir baba, bir kız, bir sokak lambası. Kardeşinin gecesini bir oyalamayla, bir saklanmayla ya da bir tanışmayla kurtarabilirsin. Ama her kurtarış bir şeyi değiştirir.',
      choices: [
        { t: 'Kemal Bey’in önüne çık: “Kemal Bey, iyi bayramlar! Ekmeğinizi nereden aldınız?”', to: 'c8', set: 'kemal_oyala', toast: 'Kemal Bey durdu. Ekmeğine baktı.' },
        { t: 'Arda ile Defne’yi fırının içine it: “Rıza Usta, bunlar çırak!”', to: 'c8', set: 'firina_sakla', toast: 'Rıza Usta iki önlük fırlattı.' },
        { t: 'Defne’nin yanına git, elini sık: “Memnun oldum. Ben {ad}. Arda’nın kardeşi. Büyük olanı.”', to: 'c8', set: 'defne_tanis', toast: 'Defne güldü. Arda gözlerini kapattı.' }] },

    c8: { set: 'ev', mood: 'gece', on: ['arda'], lines: [
      [N, 'Kemal Bey’in önüne çıkıyorsun: “İyi bayramlar! Ekmeğinizi nereden aldınız?” Kemal Bey durup etikete bakıyor: “Bu fırın yeni açılmış. Eski Karaca Fırını. Sahibini tanımıyorum, unu benden alıyor. Ekmeği iyi.” Arkasında sokak lambasının altı boşalıyor; Arda ile Defne çoktan köşeyi dönmüş.', 'kemal_oyala'],
      [N, 'Kemal Bey ekmeği koklayıp bir parça koparıyor: “Bu fırının sahibini bir gün görmek isterim. On iki yıldır benim unumu kimse bu kadar iyi kabartmadı.” Ona sahibinin baban olduğunu söylemiyorsun. Şimdilik; bu bilgiyi doğru an için saklamak lazım.', 'kemal_oyala'],
      [N, 'Arda ile Defne’yi fırının içine itiyorsun ve Rıza Usta tek soru sormadan iki önlük fırlatıyor. Kemal Bey camın önünden geçerken içeri bakıyor: un içinde iki çırak, bir usta ve babanın sırtı. Kızını tanımıyor; çünkü hayatında unlu bir Defne hiç görmemiş.', 'firina_sakla'],
      [N, 'Baban Defne’nin elindeki hamura, sonra kızın yüzüne, sonra Arda’nın yüzüne bakıyor. Kimseye bir şey sormuyor; yalnızca Defne’nin hamuruna biraz un serpip “Yapışmasın” diyor. Bu, on iki yıl sonra babanın bir Kayalar’la konuştuğu ilk cümle.', 'firina_sakla'],
      [N, 'Defne’nin elini sıkıyorsun: “Memnun oldum. Ben {ad}. Arda’nın kardeşi. Büyük olanı.” Defne başını geriye atarak gülüyor, Arda gözlerini kapatıp dünyanın bitmesini bekliyor. Kemal Bey yaklaşıyor; kızını görüyor, Arda’yı görüyor, seni görüyor ve duruyor.', 'defne_tanis'],
      [N, 'Kemal Bey bir süre susuyor, sonra Defne’ye yalnızca “Eve” diyor. Defne gidiyor, ama giderken Arda’ya değil sana el sallıyor. Kemal Bey Arda’ya uzun uzun, sonra sana bakıyor: “Karacalar.” Bir soyadı, ama bir hüküm gibi. Sonra yürüyüp gidiyor.', 'defne_tanis'],
      [N, 'Gece, ev. Arda odasında. Kapısındaki levha değişmiş: “Rahatsız etmeyin” silinmiş, altına bir şey yazılmış ve o da silinmiş. Kalorifer borusundan ses gelmiyor; bu gece boru, yas tutar gibi susuyor.'],
      [N, 'Salonda baban televizyonun karşısında; bu sefer televizyon açık, maç var, ama baban maça bakmıyor. Telefonunda bir şey okuyor ve okudukça bıyığını sıvazlıyor. Annen mutfakta; cam silmiyor, hamur yoğuruyor. Annenin evde hamur yoğurduğunu en son ilkokuldayken görmüştün.'],
      [N, 'Annen hamuru tezgâha vuruyor ve hamur oturuyor. “Bu nasıl kabarıyor?” diye soruyor, kimseye. Salondan babanın sesi geliyor: “Kızma hamura, Gülten. Hamur kızgın eli bilir.” Annen bir an duruyor, sonra hamuru yeniden, bu kez yavaşça yoğurmaya başlıyor.'],
      [N, 'Telefonun titriyor. Ne Karacalar Resmi, ne Karaca ve Aydın Düğün; üçüncü, yepyeni bir grup bu. Adı “Moda Sokağı Apartmanı Sakinleri,” yöneticisi Kemal Kaya. Bir haftada üç grup; artık bir grup koleksiyoncususun.'],
      [N, 'Seni bu gruba kim eklemiş, bilmiyorsun. On iki daire burada: ikinci kattaki emekli öğretmen, beşinci kattaki yeni evli çift, giriş kattaki kapıcı Hasan Efendi ve profil fotoğrafı olan kedisi. Annen, baban, Arda ve Defne de burada. Herkes birbirini görüyor ve kimse tek harf yazmıyor.'],
      [N, 'İlk mesaj Kemal Bey’den geliyor: “Sayın komşular. Olağanüstü apartman toplantısı pazar akşamı sekizde, giriş katında. Gündem: Bir, balkon suyu. İki, otopark. Üç, apartmanımızın üçüncü katından gelen gece gürültüleri. Dört, yönetici seçimi.” Üçüncü kat, tabii ki, sizsiniz.'],
      [N, 'Ardından aynı grupta babanın mesajı geliyor; baban bu gruptan haberdarmış meğer. Tek satır: “Dört numara için ben de adayım. Nihat Karaca.” Grup bir dakika susuyor, sonra on iki daireden on bir mesaj birden yağıyor.'],
      [N, 'Arda kapını tıklatıyor ama içeri girmiyor, kapıda duruyor, elinde telefonuyla. “Pazartesi anneannenin evine alıcı geliyormuş” diyor. “Pazar akşamı da babam ile Defne’nin babası yönetici seçimine giriyor. Ben de bu evde yaşıyorum. Hatırlatırım.”'],
      [N, 'Pazartesi on bir, anneannenin evi: Turgut Dayı, Cemil Bey ve bir müteahhit. Anneannen “Hayır” dedi, ama sesli mesajlar tapu dairesinde geçmez. Pazartesi sabahı nerede, kiminle olacaksın? Arda kapıda bekliyor.']],
      ipucu: 'Pazartesi sabahı anneannenin evinde bir masa kurulacak. O masaya kimin yanında oturacağını şimdiden seçiyorsun.',
      choices: [
        { t: '“Pazar gecesi anneanneye gidiyorum. Sabah onun yanında olacağım.”', to: 'c9', set: 'pzt_anneanne', guven: { selin: +1 }, toast: 'Arda başını salladı. “Ben de gelirim.”' },
        { t: '“Turgut Dayı’yı arayacağım. Önceden. Yüz yüze.”', to: 'c9', set: 'pzt_dayi', toast: 'Arda kaşlarını kaldırdı.' },
        { t: '“Selin’i alacağım. Selin tabloyla gelir, dayı tablodan korkar.”', to: 'c9', set: 'pzt_selin', guven: { selin: +1 }, toast: 'Selin o gece tabloya bir sayfa ekledi.' }] },

    c9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Arda “Ben de gelirim” diyor. “Anneannemin evini birine satacaklarsa ben de oradayım. Bir de, anneannem bana okeyde hile yapmayı öğretmişti, bunu kimse bilmez.” Gülüyor, sonra ciddileşiyor: “Sana hâlâ kızgınım bu arada.”', 'pzt_anneanne'],
      [N, 'Turgut Dayı’ya yazıyorsun: “Dayı, pazartesiden önce konuşabilir miyiz? Yüz yüze.” Dayı “Görüldü” atıyor, bir saat sonra da yazıyor: “Cumartesi. Kadıköy iskelesi. Çay benden.” Turgut Dayı’nın çay ısmarlaması bu ailede bir efsanedir; gören olmamıştır.', 'pzt_dayi'],
      [N, 'Selin’e yazıyorsun ve üç saniyede cevap geliyor: “Tamam. Tablo hazırlıyorum. Evin değeri, satış vergisi, Turgut Dayı’nın borçları, anneannenin göz ameliyatı masrafı. Bir de pasta grafiği.” Pasta grafiğinin neyi göstereceğini sormuyorsun; bazı şeyleri bilmemek huzur verir.', 'pzt_selin'],
      [N, 'Gece yarısı herkes uyuyor, ya da uyuyor gibi yapıyor. Koridorda babanın ayakkabıları yine kapının önünde, yine unlu. Ama yanlarında bu sefer bir çift daha var: annenin sokak ayakkabıları, onlar da unlu.', 'anne_yanina'],
      [N, 'Koridorda babanın unlu ayakkabıları kapının önünde duruyor. Yanlarında annenin terlikleri var ve burunları babanın ayakkabılarına dönük. Annen terliklerini hep duvara dönük bırakırdı; bu gece bırakmamış.', 'babaya_haber'],
      [N, 'Koridorda babanın unlu ayakkabıları kapının önünde duruyor. Yanlarında, kimin bıraktığını kimsenin sormadığı bir paket un var: Kayalar Un.', 'uzak_izle'],
      [N, 'Telefonun bir kez daha titriyor: Alaz. Bugünkü provadan bir fotoğraf; yeşil elbiseli biri aynada. Aynanın içinde, arkada bulanık bir şekil daha var: makinesinin arkasında, sana bakarken Alaz’ın kendisi.'],
      [N, 'Altında bir cümle: “On dördüncü maddeyi okudum. Tekrar okudum. Bir daha okudum. ‘Aile bireyleriyle duygusal ilişkiye girmez.’ Sen aile bireyi misin, yoksa nedime mi? Hukuken soruyorum.” Bu adam bir sözleşmeyi bile flört aracına çevirmeyi başardı.'],
      [N, 'Hemen ardından Ege yazıyor: “Kulaklığım sende kaldı. Acele etme. Ama içinde bir kayıt var ki sana değil, Selin’e ait. Taraf B’nin son şarkısı değil, ondan sonraki. Kasette olmayan. Dinlersen anlarsın. Ya da anlamazsın. İkisi de olur.”', 'son_vapur'],
      [N, 'Kulaklığı boynundan çıkarıp elinde tutuyorsun, şarjı bitmek üzere. Taraf B’den sonra, Selin’e ait, kasette olmayan bir kayıt. İki gündür boynunda taşıdığın şeyin içinde senin bilmediğin bir şey varmış.', 'son_vapur'],
      [N, 'Hemen ardından Ege yazıyor: “Sana bir dosya yollayacaktım. Yollamıyorum. Henüz. İçinde bir kayıt var ki sana değil, Selin’e ait. Taraf B’nin son şarkısından sonra, kasette olmayan bir şey. Bir gün dinlersin. Ya da dinlemezsin. İkisi de olur.”', '!son_vapur'],
      [N, 'Ekrana bakıyorsun: Selin’e ait bir kayıt, Ege’nin elinde, yedi yıldır. Selin’in yarım bıraktığı “Bir de” aklına geliyor. O cümlenin sonu bir kulaklığın içinde mi duruyor?', '!son_vapur'],
      [N, 'Üst kattan kalorifer borusuna üç vuruş geliyor; tık, tık, tık. Arda’nın odasından cevap yok. Bir kez daha, tık, tık, tık, sonra yine sessizlik. Sonra çok yavaş bir pikabın iğnesi plağa değiyor ve yukarıda biri bütün apartmana bir şarkı çalmaya başlıyor.'],
      [N, 'Eski bir şarkı bu; bir kadın sesi ve bir keman, belki de Defne’nin plak kabındaki kadın. Arda’nın kapısının altındaki ışık yanıyor ve çok hafifçe boruya bir cevap gidiyor: tek bir tık. Bu kodu bilmiyorsun. Ama o gece bütün apartman, düşmanlar dahil, aynı şarkıyla uyuyor.']],
      gelecek: 'Pazar akşamı giriş katında olağanüstü apartman toplantısı: balkon suyu, otopark, gece gürültüsü ve yönetici seçiminde baban ile Kemal Bey karşı karşıya. Pazartesi sabahı ise anneannenin evine alıcı geliyor.' }
  }
};
