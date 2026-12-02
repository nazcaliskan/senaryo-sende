import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 3: "Gelinlik Provası"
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
    c0: { set: 'apartman', bolum: 'Bölüm 3 · Gelinlik Provası', on: ['selin', 'sevim', 'anne'], lines: [
      [N, 'Bayramın ikinci günü, sabah on. Moda’da eski bir apartmanın dördüncü katı. Kapıyı açan kadının ağzında on iki toplu iğne var ve hiçbirini düşürmeden “Hoş geldiniz” diyor.'],
      [N, 'Terzi Melahat Hanım. Annenin gelinliğini anneannenle birlikte diken kadının kızı. Annesi öleli on yıl; makinesi hâlâ salonun köşesinde, pencerenin önünde. Bayram olduğu hâlde atölyeyi sizin için açmış. Annen ona iki kutu baklava getirmiş.'],
      [N, 'Daire yüksek tavanlı. Kartonpiyerlerin arasından bir avize sarkıyor, ampullerinin yarısı yanmıyor. Parkeler eski, her adımda başka bir nota veriyor. Salonun ortasında bir kürsü, kürsünün üstünde Selin.'],
      [N, 'Selin gelinlikte. Sade, düz, ipek bir elbise. Kolsuz, eteği yere değen. Selin bunu dört ay önce seçti, üç kez değiştirtti, şimdi dördüncü kez kürsüde. Melahat Hanım eteğin ucunu iğneliyor.'],
      [N, 'Kürsünün yanında bir sandalye, sandalyenin üstünde Selin’in dizüstü bilgisayarı açık. Tablo ekranda. Bugünün satırı: “Prova dört. Durum: son.” Yanında küçük bir not: “Gerçekten son.” Selin bunu kendine yazmış. Kendine yazdığı notlara da altını üç kez çizer.'],
      [N, 'Avucunda bir şey var. Dün okey masasında anneannenin uzattığı ojeli kırmızı yedi. Sabah çıkarken cebine koymuştun. Bir okey taşıyla gelinlik provasına gelmek. Anneannen buna uğur der.', 'hile_ortak'],
      [N, 'Cebinde katlanmış kırmızı bir levha. “Satılık.” Bir gün önce bahçe parmaklığından söktüğün. Evde bırakamadın. Atamadın da.', 'tabela_sok'],
      [N, 'Pencerenin tam karşısında öbür apartmanın penceresi. İçeride bir piyano, piyanonun başında bir siluet. Her sabah onda çalarmış, Melahat Hanım öyle söylüyor. Bu sabah da çalıyor. Prova bir piyanonun eşliğinde yapılıyor.'],
      [N, 'Kucağında bir paket var. Anneannenin dün gece alt katta, makinenin tablasından çözüp sana verdiği dantel. Annenin gelinliğinin artakalan parçası. “Selin’e götür” demişti. “Duvağın kenarına. Ben dikemiyorum, Melahat diker.”', 'anneanne_kal'],
      [N, 'Boynunda Ege’nin kulaklığı. Dün gece son vapurda takmıştın, çıkarmayı unuttun. Ya da unutmadın. Kulaklıktan hâlâ hafif bir ses geliyor; şarj bitmek üzere. Taraf B’nin son şarkısı.', 'son_vapur'],
      [N, 'Arda arabada omzunda uyuduğundan beri sana sıcak davranıyor. Bu sabah kahvaltıda reçel kavanozunu sana uzattı. Kendiliğinden. Bu evde bir ilk.', 'eve_don'],
      [N, 'Sevim Hanım salonun öbür ucunda. Telefonu yine çubuğun ucunda, ama bu sefer yayında değil. Henüz. Elinde bir dergi, derginin bir sayfası kıvrılmış. Kıvrık sayfada kabarık, katlı, inci işlemeli, prenses biçimli bir gelinlik.'],
      ['sevim', 'Selinciğim, çok güzel olmuş ama bu bir gecelik değil mi? Bu bir düğün. Düğün biraz kabarık olur. Benim düğünümde eteğimin altına iki kuzenim saklanmıştı, kimse fark etmedi. Ona kabarıklık derim ben.'],
      [N, 'Annen kanepenin ucunda, çantasını dizlerine koymuş. Dudakları kapalı. Bu sabah evden çıkarken sana ve babana bir kural söyledi: “Dünürle kavga etmem.” Bu kuralı kendine söyledi, ama sesli.'],
      [N, 'Annenin çantasının fermuarı yarım açık. İçinden bir cam bezi görünüyor. Annen bu sabah cam bezini çantasına koymuş. Bir terzinin evinde silinecek bir cam bulacağını biliyor.'],
      [N, 'Selin kürsünün üstünde dönüp aynaya bakıyor. Aynada kendini, arkasında Sevim Hanım’ın dergisini görüyor. Kalem kapağına uzanıyor; ama gelinlikte cep yok. Eli havada kalıyor.'],
      ['sevim', 'Ben bir şey demiyorum. Ben karışmam. Sadece fotoğraflarda biraz düz durur diye. Fotoğraflar ömür boyu. Gelin bir gün. Ama fotoğraf ömür boyu.'],
      [N, 'Melahat Hanım ağzındaki iğneleri tek tek çıkarıp yastığa batırıyor. Bir şey söylemeyecek. Terziler dünür kavgasına girmez; yalnızca dikişleri sökerler. Gözleri sana dönüyor. Herkesin gözü sana dönüyor. Ne yapacaksın?']],
      ipucu: 'Bir gelinliğin kumaşı bir kez kesilir. Kimin sözünü dinleteceğini sen seçersen, bu odadaki herkes o sözü kimin söylediğini unutmaz.',
      choices: [
        { t: '“Sevim Hanım, çok güzel bir elbise. Ama bu Selin’in düğünü.”', to: 'c1', set: 'sevim_karsi', guven: { selin: +1 }, toast: 'Sevim Hanım dergiyi kapattı.' },
        { t: 'Selin’e dön: “Sen ne istiyorsun abla?”', to: 'c1', set: 'selin_sor', guven: { selin: +1 }, toast: 'Selin aynada sana baktı.' },
        { t: '“Sevim Hanım, telefonunuz yayında galiba!” de ve kapattır', to: 'c1', set: 'yayin_kapat', toast: 'Sevim Hanım telefonuna dalıp gitti.' }] },

    c1: { tel: { ad: 'Karaca ve Aydın Düğün 💍', tur: 'grup' }, set: 'apartman', on: ['sevim', 'anne', 'selin'], lines: [
      [N, 'Sevim Hanım dergiyi kapatıyor. Kıvrık sayfa düzelmiyor. “Tabii canım” diyor. “Tabii ki. Ben sadece söyledim.” Annen sana bir saniye bakıyor; dünürle kavga etmeyen bir annenin, kavga edene teşekkür eden bakışı.', 'sevim_karsi'],
      [N, 'Selin aynada sana bakıyor. Uzun uzun. Sonra Sevim Hanım’a dönmeden, aynaya konuşuyor: “Ben bunu istiyorum. Düz. Ben düz bir insanım.” Melahat Hanım bir iğneyi yastığa batırıp gülümsüyor.', 'selin_sor'],
      [N, 'Sevim Hanım telefonuna bakıyor. “Yayında mıyım? Değilim. Ay, şarjım yüzde on. Melahat Hanım, priziniz nerede?” Ve prizin peşinde mutfağa kayboluyor. Gelinlik konusu prizle birlikte unutuluyor.', 'yayin_kapat'],
      [N, 'Selin’in eli titrek. Dün senin fotoğrafınla yan yana çantasına koyduğu gülmeyen fotoğrafını hâlâ taşıyor. Prova masasının üstünde duruyor; ters değil. Yüzü yukarı.', 'polaroid_selin'],
      [N, 'Telefonlar titriyor. Hepsi birden. Ama bu sefer bildirim sesi farklı. Yeni bir grup. Sevim Hanım dün gece kurmuş: “Karaca ve Aydın Düğün.” Yirmi iki kişi. İki ailenin bütün kadınları ve şaşkın birkaç adam.'],
      [N, 'Grubun profil fotoğrafı Selin ile Onur’un nişan fotoğrafı. Altında Sevim Hanım’ın ilk mesajı: “Canlarım, düğün hazırlıkları artık burada! Her şey şeffaf olsun!” Yanında yedi tane kalp. Kırmızı, pembe, mor.'],
      [N, 'Annen kanepeden kalkıyor, banyoya gidiyor. Kapıyı kapatmıyor tam; aralık bırakıyor. İçeriden musluk sesi, sonra annenin alçak, öfkeli, telefona konuşan sesi geliyor. Bir sesli mesaj kaydediyor. Nurten Teyze’ye. Belli.'],
      [N, 'Annen çıkıyor. Yüzü rahatlamış. Telefonunu çantasına koyuyor. Bir dakika sonra, salonda, yirmi iki telefon aynı anda titriyor. Yeni grupta yeni bir sesli mesaj. Gönderen: Gülten.'],
      [N, 'Sevim Hanım mutfaktan elinde şarj kablosuyla çıkıyor, telefonunu açıyor, mesajı hoparlörden dinlemeye başlıyor. Annenin yüzü bir an önce bembeyaz, sonra kırmızı, sonra hiçbir renk.'],
      ['anne', 'Nurten, bu dünür hanım kendini kraliçe sanıyor. Gelinlik beğenmiyormuş. Kendi oğlunun kedi tüyünden aksırdığını bilmiyor, kızımın eteğine karışıyor. Ben dünürle kavga etmem, ama bu kadın beni kavgaya zorluyor. Bir de o telefon çubuğu. Allah aşkına, o çubuğu kim aldı ona?'],
      [N, 'Mesaj bitiyor. Salon sessiz. Piyano bile susmuş; karşı penceredeki siluet bir anlığına durmuş, sanki o da duymuş gibi.'],
      [N, 'Melahat Hanım’ın ağzındaki iğnelerden biri düşüyor ve parkede bir ses çıkarıyor. Bu salonda o iğnenin sesi bir bomba sesinden yüksek. Selin kürsüde kıpırdamıyor. Gelinliğin eteği bile kıpırdamıyor.'],
      [N, 'Sevim Hanım telefonuna bakıyor. Sonra çubuğuna. Sonra annene. Ağzını açıyor. Kapatıyor. Onur’un kedi alerjisi. Oğlunun kedi tüyünden aksırdığını gerçekten bilmiyormuş; yüzünden belli.'],
      [N, 'Annen sana bakıyor. Bu bakışı bu hafta üçüncü kez görüyorsun: önce babanda, sonra Arda’da, şimdi annende. Bu ailede yanlış mesajın bir bayrak yarışı var ve sopa her seferinde senin eline geçiyor. Ne yapacaksın?']],
      ipucu: 'Bir sesli mesaj geri alınamaz; ama nasıl anlaşılacağı değiştirilebilir. Bu krizi kimin üstüne yazdığın, iki ailenin ilk kez nasıl el sıkışacağını belirler.',
      choices: [
        { t: '“O benim sesim değil ama mesajı ben gönderdim. Annemin telefonundan. Yanlışlıkla.”', to: 'c2', set: 'mesaj_ben', toast: 'Annen sana bir kez gözlerini kırptı.' },
        { t: 'Annene dön: “Anne. Bence özür dilemenin tam sırası.”', to: 'c2', set: 'anne_ozur', guven: { selin: +1 }, toast: 'Annen derin bir nefes aldı.' },
        { t: '“Sevim Hanım, annem size kraliçe dedi. Bu bizim ailede en büyük iltifattır.”', to: 'c2', set: 'yorum_cevir', toast: 'Sevim Hanım’ın kaşları yukarı kalktı. İnmedi.' }] },

    c2: { set: 'apartman', on: ['sevim', 'anne', 'ege', 'alaz'], lines: [
      [N, '“Ben gönderdim” diyorsun. “Annemin telefonundan. Yanlışlıkla.” Sevim Hanım sana bakıyor; mesajdaki sesin senin sesin olmadığını biliyor, senin de bunu bildiğini biliyor. Kimse bir şey demiyor. Bir yalanın en çok kibarlık olduğu anlar vardır.', 'mesaj_ben'],
      [N, 'Annen sana bir kez gözlerini kırpıyor. Hızlı, kimse görmeden. Sonra Sevim Hanım’a dönüp “Çocuklar” diyor, “telefonla oynuyorlar.” Sevim Hanım başını sallıyor. Çubuğunu çantasına koyuyor. İlk kez.', 'mesaj_ben'],
      [N, 'Annen derin bir nefes alıyor. Elindeki çantayı kanepeye bırakıyor. Sevim Hanım’ın yanına gidiyor. “Sevim Hanım” diyor, “ben yaşlı bir kadınım, ağzım bozuktur. Kusura bakmayın.” Sevim Hanım bir an duruyor. Sonra gülüyor. “Siz yaşlıysanız ben neyim?” diyor. “Çubuğu oğlum aldı. Ege. Doğum günümde.”', 'anne_ozur'],
      [N, 'İki kadın bir süre yan yana duruyor. Sonra Sevim Hanım, çok alçak sesle: “Onur kedilere mi alerjik? Veteriner oldu ama. Bana hiç söylemedi.” Annen omuz silkiyor. “Çocuklar her şeyi söylemez” diyor. “Bizim evde bir hafta içinde üç sır çıktı.”', 'anne_ozur'],
      [N, '“Kraliçe” diyorsun. “Bizim ailede en büyük iltifattır. Anneanneme de kraliçe deriz. Bayramda okey masasında taş dağıtırken.” Sevim Hanım sana bakıyor, kaşları kalkık. Annen arkada bir öksürük krizine giriyor. Selin kürsüde aynaya dönüp gülüşünü saklıyor.', 'yorum_cevir'],
      [N, 'Sevim Hanım bir süre düşünüyor. Sonra çubuğunu çıkarıp tutuyor. “O zaman çubuk da asam olsun” diyor. Gülüyor. Annen de gülüyor; ama annen gülerken dişlerini göstermez. Bugün gösteriyor.', 'yorum_cevir'],
      [N, 'Kapı çalıyor. Melahat Hanım ağzına yeni iğneler doldurmuş, kapıyı açamıyor. Sen açıyorsun. Kapıda iki kişi. Biri elinde bir kahve tepsisi, öbürü boynunda iki makine. Aynı anda gelmişler. Birbirlerine bakmıyorlar.'],
      [N, 'Merdiven boşluğunda bir an duruyorlar; kim önce girecek diye. Ege tepsiyi bir elinden öbürüne alıyor. Alaz makinelerden birini omzundan indirip öbürüne asıyor. Sonra ikisi birden adım atıyor ve kapının pervazına aynı anda çarpıyorlar. Kahvelerden biri taşıyor.'],
      ['ege', 'Annemi almaya geldim. Bir de kahve getirdim. Herkese. Gelin hanıma ıhlamur. Onur söyledi, stres olunca ıhlamur içermişsin abla.'],
      ['alaz', 'Ben de prova kamera arkasına geldim. Selin Hanım’ın tablosunda yazıyor: prova, saat on bir, arka sahne. Saat on bire üç var. İki gün üst üste erkenci oldum. Bu beni korkutuyor.'],
      [N, 'Ege boynundaki kulaklığa bakıyor. Senin boynundakine. Dün akşam vapurda taktığı kulaklık. Bir şey söylemiyor; ama gülümsemesi cümlesinin sonunu yine yukarı kaldırıyor.', 'son_vapur'],
      [N, 'Alaz seni görünce cebine dokunuyor. Dün yakından çektiği fotoğraf. Sonra Ege’ye bakıyor ve kahve tepsisinden bir bardak alıyor. Kahve içmez Alaz; çay da içmez. Bardağı yalnızca elinde tutuyor.', 'alaz_bakis'],
      [N, 'Alaz seninle göz göze gelmiyor. Dün kareyi sildirmeye çalıştığından beri sana karşı fazla kibar. Kibarlık bir fotoğrafçının en uzak çekimidir.', 'alaz_ters'],
      [N, 'Melahat Hanım iğneleri ağzından çıkarıp seni gösteriyor. Nedime elbisesi. Selin’in nedimesi sensin, tablonun yedinci satırı. Elbise hazır; deneme vakti. Melahat Hanım seni yatak odasına itiyor. Elbise yeşil, ipek, arkası uzun bir fermuarlı.'],
      [N, 'Elbiseyi giyiyorsun. Fermuar sırtının ortasında takılıyor. Uzanamıyorsun. Kapı aralık. Melahat Hanım salonda Selin’in eteğine gömülmüş. Annen ile Sevim Hanım mutfakta, ıhlamur demliyor. Kapının önünde yalnızca iki kişi kalmış. Ege, kahve tepsisini bırakacak yer arıyor. Alaz, makinesinin ayarlarıyla oynuyor. Fermuar sırtında asılı. Ne yapacaksın?']],
      ipucu: 'Bir fermuar küçük bir iş. Ama kime arkanı döndüğün, kime güvendiğini söyler. Bazen de kimseye dönmemek bir cevaptır.',
      choices: [
        { t: '“Ege, fermuara bakar mısın?”', to: 'c3', set: 'fermuar_ege', guven: { ege: +1 }, toast: 'Kahve tepsisi komodinin üstünde kaldı.' },
        { t: '“Alaz, fermuar. Sonra bu elbiseyi bir de aynadan çek.”', to: 'c3', set: 'ayna_alaz', guven: { alaz: +1 }, toast: 'Alaz makinesini omzuna attı.' },
        { t: 'Kapıyı kapat. Fermuarı askının ucuyla kendin çek.', to: 'c3', set: 'kendim', toast: 'Askı fermuarı yakaladı. Üçüncü denemede.' }] },

    c3: { set: 'apartman', on: ['selin'], lines: [
      [N, 'Ege kahve tepsisini komodinin üstüne bırakıyor. Yaklaşıyor. Fermuarın ucunu tutuyor, çekmiyor. Bir an parmaklarının ucu sırtının ortasına, yedi yıl önce de bildiği bir yere değiyor. Sonra fermuar yukarı kayıyor. “Takılmıştı” diyor. Sesi biraz kısık.', 'fermuar_ege'],
      [N, 'Fermuar yukarı çıkıyor. Ege geri çekilmiyor hemen. Aynada ikinizin yüzü yan yana. Lisede okul fotoğrafında da böyleydiniz; iki sıra arka arkaya, ama aynada bir. Ege aynadan kaçıyor. “Yeşil sana yakışıyor” diyor. “Hep yakıştı.”', 'fermuar_ege'],
      [N, 'Alaz makinesini omzuna atıyor, fermuarı tek hamlede çekiyor. “Fermuarcıyım” diyor. “Rize’de halamın dükkânı vardı.” Sonra aynanın karşısına geçip makineyi kaldırıyor. Aynada sen, arkanda Alaz, Alaz’ın makinesinde ikiniz. Bir kare. Flaş yok. “Bu kareyi ben satmam” diyor. “Bunu kimseye satmam.”', 'ayna_alaz'],
      [N, 'Kapıyı kapatıyorsun. Bir askıyı çözüp ucuyla fermuarı yakalamaya çalışıyorsun. Birinci deneme, ikinci deneme. Üçüncüde fermuar yukarı kayıyor. Kendinle gurur duyuyorsun. Kapının öbür yanında iki kişinin aynı anda nefes verdiğini duyuyorsun.', 'kendim'],
      [N, 'Yatak odasının kapısı açılıyor. Selin. Gelinlikle. Eteğini iki eliyle toplamış, içeri giriyor ve kapıyı arkasından kapatıyor. Kilitliyor. Sırtını kapıya yaslıyor. Kapının öbür yanında herkes var. Burada ikiniz.'],
      [N, 'Selin’in yüzü bembeyaz. Gelinlikten de beyaz. Yatağın kenarına oturuyor, eteği etrafında bir göl gibi açılıyor. Ellerini dizlerine koyuyor. Eller titriyor.'],
      ['selin', 'Bir dakika. Sadece bir dakika. Nefes alacağım. Tabloda bir satır var: Gelin nefes alır. Saat on bir yirmi. Şu an on bir on sekiz. İki dakika erkenim.'],
      [N, 'Yanına oturuyorsun. Yeşil elbiseyle, beyaz elbisenin yanında. Melahat Hanım’ın aynasında ikiniz, iki kardeş, iki prova. Selin aynaya bakmıyor.'],
      ['selin', 'Ben Onur’u istiyorum. Onur’la evlenmek istiyorum. Ama ben bu düğünü istemiyorum. Üç yüz kişi. İki grup. Bir canlı yayın. Bir dünür çubuğu. Bir fırın. Bir satılık ev. Bir kardeşin sevgilisi. Bir de...'],
      [N, 'Selin susuyor. “Bir de” diye başladığı cümlenin sonunu getirmiyor. Gözleri bir an kulaklığa kayıyor; senin boynundaki kulaklığa ya da onun yokluğuna. Sonra yere bakıyor.'],
      [N, 'Sana dün iskelede “Bir gün bir şey anlatacağım” demişti. Şimdi yarım bir cümlede duruyor. Bu, o şey mi? Sormuyorsun. Selin elini tutuyor.'],
      [N, 'Dün tablosunun satırlarından birini kırmızıdan sarıya çevirmişti. Şimdi o satırın ne olduğunu tahmin ediyorsun: bir sırrın satırı. Selin kendi tablosunda kendine bile adını yazmamış.', 'ege_sen_gittin'],
      ['selin', 'Bazen düşünüyorum. Belediyeye gidip on dakikada evlensek. İkimiz. İki şahit. Sonra herkese bir mesaj atsak: evlendik, kusura bakmayın. Bir de bir pasta resmi. Sonra telefonları kapatsak.'],
      [N, 'Selin gelinliğin eteğini avucunda buruşturuyor. Melahat Hanım görse bayılır. Sonra eteği bırakıp avucuyla düzeltiyor, düzeltiyor. “Biliyor musun” diyor, “Onur bana evlenme teklifini bir veteriner kliniğinde etti. Bir kediyi aşılarken. Kedi tırmaladı. Onur aksırdı. Yüzük yere düştü, kedi üstüne yattı.”'],
      [N, '“Ben evet dedim” diyor Selin. “Kedinin altından yüzüğü çekerken. O an tablo yoktu. Kimse yayında değildi. Kimse grup kurmamıştı. Ben o anı istiyorum. Düğünü değil. O anı.”'],
      [N, 'Kapının öbür yanından Sevim Hanım’ın sesi geliyor: “Gelin nerede? Canlar, gelin kayboldu!” Annenin sesi: “Sevim Hanım, lütfen.” Melahat Hanım’ın sesi yok; ağzında iğneler. Selin gözlerini kapatıyor. Ne diyeceksin?']],
      ipucu: 'Ablanın korkusuna bir şaka, bir plan ya da bir omuz verebilirsin. Hangisini verirsen, düğünün nasıl biçimleneceğine o da bir dikiş atar.',
      choices: [
        { t: '“Kaçalım mı? Pencereden. Ben arabayı çalıştırırım.”', to: 'c3b', set: 'kacis_saka', guven: { selin: +1 }, toast: 'Selin kahkahayı eline gömdü.' },
        { t: '“Küçült o zaman. Sen istemiyorsan kimse istemesin.”', to: 'c3b', set: 'kucuk_dugun', toast: 'Selin gözlerini açtı. Uzun uzun baktı.' },
        { t: '“Ben yanındayım. Üç yüz kişinin ortasında da, belediyede de.”', to: 'c3b', set: 'yanindayim', guven: { selin: +1 }, toast: 'Selin başını omzuna koydu.' }] },

    c3b: { set: 'apartman', on: ['selin', 'anne'], lines: [
      [N, '“Kaçalım mı?” diyorsun. “Pencereden. Ben arabayı çalıştırırım.” Selin önce bakıyor, sonra kahkahayı eline gömüyor. “Arabamız yok” diyor. “Senin ehliyetin bile yok.” “O zaman koşarız” diyorsun. Selin gülerken ağlıyor, ağlarken gülüyor. Gelinliğin eteği titriyor.', 'kacis_saka'],
      [N, '“Küçült o zaman” diyorsun. Selin gözlerini açıyor. Uzun uzun bakıyor. “Annem beni öldürür” diyor. “Sevim Hanım iki kere öldürür. Tablo... tablo da ölür.” Ama bunu söylerken bir şey hesaplıyor. Selin hesaplarken kaşının ucu kıpırdar. Kıpırdıyor.', 'kucuk_dugun'],
      [N, '“Ben yanındayım” diyorsun. Selin başını omzuna koyuyor. Gelinliğin ipeği yeşil ipeğe değiyor. Bir süre öyle kalıyorsunuz. Kapının öbür yanında dünya bekliyor. Bu kapının bu yanında yalnızca iki kardeş ve on bir yirminin geçmesini bekleyen bir tablo.', 'yanindayim'],
      [N, 'Kapıyı açıyorsunuz. Salon birden üstünüze yürüyor: Sevim Hanım’ın “Canlar, gelin bulundu!” çığlığı, annenin elindeki ıhlamur, Melahat Hanım’ın ağzındaki iğneler, Ege’nin kahve tepsisi, Alaz’ın makinesinin tıkırtısı. Selin bir saniye kapının eşiğinde duruyor ve gülümsüyor. Gelin gülümsemesi. Kimse farkı anlamıyor.'],
      [N, 'Melahat Hanım herkes mutfağa çekilince seni pencerenin önündeki eski makinenin yanına çağırıyor. Makinenin çekmecesini açıyor. İçinde sararmış, katlanmış kâğıtlar. Kalıplar. Annesinin elinden çıkmış kalıplar. Birinin üstünde kurşun kalemle bir isim: Gülten.'],
      [N, 'Annenin gelinliğinin kalıbı. Otuz iki yıl önce bu çekmeceye girmiş, hiç çıkmamış. Kâğıdın kenarında bir not: “Bel iki parmak daralt. Gelin heyecandan zayıfladı.” Altında anneannenin el yazısı değil, bir parmak izi. Mavi mürekkepli bir başparmak. Anneannen imza yerine parmak basmış.'],
      [N, 'Melahat Hanım iğneleri ağzından çıkarıp konuşuyor, ilk kez bu sabah. “Annem derdi ki, Saniye Hanım hiçbir şeye imza atmaz. Parmak basar. Okumayı sevmez, derdi.” Sonra gülüyor. Sen gülmüyorsun. Sandıktaki mavi defter, titrek büyük harfler, yarısı aşınmış silgi aklına geliyor.'],
      [N, 'Elindeki paket hâlâ duruyor. Anneannenin dantel parçası. Melahat Hanım paketi açıp danteli kalıbın üstüne koyuyor. Uyuyor. Otuz iki yıl önceki gelinliğin eteğinden kesilmiş bir parça. Duvağın kenarına mükemmel oturur, diyor Melahat Hanım.', 'anneanne_kal'],
      [N, 'Melahat Hanım kalıbı sana uzatıyor. “Bunu ne yapalım?” diyor. “Selin’in gelinliği bitti sayılır. Ama bu kâğıdı kim saklayacak? Ben yaşlanıyorum. Çekmecede kalırsa bir gün çöpe gider.” Kâğıt elinde. Annenin bel ölçüsü, anneannenin parmağı. Ne yapacaksın?']],
      ipucu: 'Eski bir kalıp üç kuşağın ölçüsünü taşıyor. Onu kime, ne zaman verdiğin, düğün gecesi bir sandığın açılıp açılmayacağını değiştirebilir.',
      choices: [
        { t: 'Selin’e götür, hemen göster', to: 'c4', set: 'kalip_selin', guven: { selin: +1 }, toast: 'Selin kâğıdı iki eliyle tuttu.' },
        { t: 'Sakla. Düğün sabahı sürpriz olsun.', to: 'c4', set: 'kalip_surpriz', toast: 'Kalıp çantanın en iç gözüne girdi.' },
        { t: 'Annene ver: “Bu senin, anne.”', to: 'c4', set: 'kalip_anne', toast: 'Annen ıhlamur bardağını bıraktı.' }] },

    c4: { set: 'kafe', on: ['alaz'], lines: [
      [N, 'Öğle. Prova bitti. Moda’da, bir hafta önce fotoğrafçı görüştüğünüz kafedesin. Aynı masa. Aynı tuğla duvar. Aynı vitrin, camında aynı parmak kalbi. Kimse silmemiş. Kafe sahibi de silmemiş. Belki kafe sahibi çizdi.'],
      [N, 'Selin kalıbı iki eliyle tuttu, okudu, “Bel iki parmak daralt” yazısına parmağını koyup güldü. “Annem zayıflamış” dedi. “Heyecandan. Annem heyecanlanır mıydı?” Sonra kalıbı tablosunun bulunduğu dosyanın en arkasına koydu. Dosyanın en önemli sayfası artık en arkada.', 'kalip_selin'],
      [N, 'Kalıp çantanın en iç gözünde. Çantayı her açtığında katlanmış kâğıdın köşesi parmağına değiyor. Düğün sabahına kadar orada kalacak. Kimseye söylemedin. Bu ailede artık senin de bir sırrın var.', 'kalip_surpriz'],
      [N, 'Annen kalıbı alınca ıhlamur bardağını bıraktı. Kâğıdı açtı, “Bel iki parmak daralt” satırını okudu ve hiçbir şey söylemeden kâğıdı göğsüne bastırdı. Sevim Hanım bir şey soracaktı. Annen ilk kez bir dünüre “Sonra” dedi, kibarca, ve Sevim Hanım sustu.', 'kalip_anne'],
      [N, 'Selin annenle ve Sevim Hanım’la öğle yemeğine gitti; iki dünürün ilk ortak yemeği. Selin bunu tabloya “Barış görüşmesi” diye yazdı. Ege annesinin arabasını kullanıyor; onları o götürdü. Sen kafeye geldin. Alaz da geldi. Ayrı ayrı. Ama aynı masaya.'],
      [N, 'Garson masaya iki bardak su bırakıyor. Alaz suyuna bir dilim limon istiyor. Limon geliyor. Alaz limonu sıkmıyor; bardağın kenarına takıp bakıyor. “Rize’de her şeyin yanında çay olur” diyor. “Ben çay içmeyince annem bana limon verirdi. Elinde bir şey olsun diye.”'],
      [N, 'Kafenin köşesinde eski bir pikap duruyor, üstünde bir plak, iğnesi kalkık. Alaz pikaba bakıyor, sonra sana. “Senin üst kattaki komşu bunu duysa ağlar” diyor. Defne’nin plaklarını nereden bildiğini soruyorsun. “Bayramda Arda anlattı” diyor. “Bana her şeyi anlattı. Fotoğrafçılara herkes her şeyi anlatır. Biz susarız diye.”'],
      [N, 'Alaz makinesini masaya koyuyor. Ekranda provadan kareler. Selin kürsüde. Selin aynada. Sevim Hanım çubuğuyla. Annen ve Sevim Hanım mutfak kapısında, ilk kez yan yana, ikisi de ıhlamur bardağı tutuyor. Alaz bu kareyi büyütüyor. “Bu albümün ilk sayfası” diyor.'],
      [N, 'Bir kare daha: Melahat Hanım, ağzında iğnelerle, Selin’in eteğinin ucunda diz çökmüş. Yüzünü göremiyorsun; yalnızca elleri ve iğneler. Alaz bu kareye uzun bakıyor. “Annesinin makinesi de kadrajda” diyor. “Pencerenin önündeki. Fark ettin mi? Her karede bir köşede. Kimse onu çekmek istemedi, ama hep orada.”'],
      [N, 'Sonra yeşil elbiseli bir kare. Sen. Aynada. Arkanda bir şey bulanık. Alaz bunu hızla geçiyor. Sonra geri gelip bir saniye bakıyor. Sonra yine geçiyor.'],
      ['alaz', 'Dün sana bir soru sordum. Mesajla. Kırmızı daireyle. Cevap vermedin. Görüldü attın. Bunu beklemiyordum ama bir şekilde de bekliyordum.'],
      [N, 'Alaz gülüyor. Ama elindeki bardağı çevirip duruyor. Kafenin garsonu “Çay?” diye soruyor. Alaz “Hayır” diyor. Garson “Rizeli misiniz?” diyor. Alaz “Evet” diyor. Garson bir süre şaşkın bakıyor ve gidiyor.'],
      ['alaz', 'Bayram fotoğrafında herkes telefona bakıyordu. Sen de bakmıyordun. Kimseye bakmıyordun. Gözlerin kadrajın dışındaydı. Fotoğrafçı olarak soruyorum: neye bakıyordun?'],
      [N, 'Bayramda Alaz’ın kadrajının dışında, makinenin yanında duruyordun. Uzaktan kumanda elindeydi. Flaş patladığında sen de kadrajın içinde değildin. Ama Alaz o kareyi de çekmiş; makineyi çevirip, sayarken. Ekranda gösteriyor şimdi: kumandayı tutan bir el, bir yüz yarısı, bir erik çiçeği.', 'kare_alaz'],
      [N, 'Bayram fotoğrafında Ege’nin yanında durmuştun. Arada bir parmak boşluk. Alaz o boşluğu yakınlaştırıp sana gösteriyor. “Bu boşluk” diyor, “fotoğraftaki en kalabalık yer.”', 'kare_ege'],
      [N, 'Hatırlıyorsun. Flaş patlamadan önce. Erik ağacının gövdesi, çivideki paslı kova, kovanın içindeki kuş yuvası. Bir de, yokuşun aşağısında, kapının önünde duran, kulaklığını eline almış biri. Ya da makinenin arkasında, sayan biri. Bir... iki...'],
      [N, 'Alaz cevabı beklerken makinesinin kayışını parmağına doluyor. Yine üç kez. Parmağının ucu yine kızarıyor. Bunu yaptığını bilmiyor. Sen biliyorsun. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı sana bir kadraj sordu. Ona doğruyu da söyleyebilirsin, hoşuna gidecek olanı da. İkisinin aynı şey olup olmadığını yalnızca sen biliyorsun.',
      choices: [
        { t: '“Kovaya. Erik ağacındaki kovaya. O ev satılırsa kova da gider.”', to: 'c5', set: 'cevap_ev', guven: { alaz: +1 }, toast: 'Alaz kayışı çözdü.' },
        { t: '“Sana. Sayıyordun. Bir, iki. Üçü hiç saymadın.”', to: 'c5', set: 'cevap_alaz', guven: { alaz: +1 }, toast: 'Alaz’ın elinden bardak kaydı. Masa yakaladı.' },
        { t: '“Ege’ye. Doğrusu bu.”', to: 'c5', set: 'cevap_ege', guven: { ege: +1 }, toast: 'Alaz başını salladı. “Teşekkürler. Dürüstlük pahalıdır.”' }] },

    c5: { set: 'kafe', on: ['alaz', 'ege'], lines: [
      [N, '“Kovaya” diyorsun. “Erik ağacındaki kovaya. Kuş yuva yapmış. O ev satılırsa kova da gider, yuva da.” Alaz kayışı çözüyor. Uzun süre bir şey demiyor. Sonra “Ben o kovayı çekeceğim” diyor. “Ev satılsa da kova bir yerde kalsın.” Telefonuna bir not yazıyor: Kova.', 'cevap_ev'],
      [N, '“Sana” diyorsun. “Sayıyordun. Bir, iki. Üçü hiç saymadın. Telefonlar çaldı.” Alaz’ın elinden bardak kayıyor; masanın kenarı yakalıyor. Alaz bardağa bakıyor, sonra sana. “Üçü sayardım” diyor. “Sayacaktım. Sen bakınca unuttum.”', 'cevap_alaz'],
      [N, '“Ege’ye” diyorsun. Alaz başını sallıyor. “Teşekkürler” diyor. “Dürüstlük pahalıdır. Ben de pahalı fotoğrafları severim.” Ama makinesini masadan alıp çantasına koyuyor. Fermuarı çekmiyor. Çanta açık kalıyor.', 'cevap_ege'],
      [N, 'Kafenin kapısı açılıyor. Ege. Annesini lokantaya bırakmış, arabayı park etmiş, buraya gelmiş. Kimse ona nerede olduğunuzu söylemedi. Ama burası yedi yıl önce de oturduğunuz kafe. Aynı tuğla duvar. Aynı vitrin. Vitrindeki kalbi kim çizdi, şimdi biraz daha merak ediyorsun.'],
      ['ege', 'Selin’in tablosunda bir satır daha varmış. Annem söyledi. İlk dans şarkısı. Yanında senin adın yazıyormuş. “{ad} seçecek.” Ben de müziği çalacağım. Yani... konuşmamız lazım. İş olarak.'],
      [N, 'Ege sandalyeyi çekip oturuyor. Alaz’la göz göze geliyorlar. Alaz elini uzatıyor. “Alaz. Fotoğraf.” Ege elini sıkıyor. “Ege. Ses.” İkisi bir süre el sıkışıyor. Çok uzun bir süre. Sonra aynı anda bırakıyorlar.'],
      [N, 'Garson üçüncü bir bardak su getiriyor. Ege bardağı alıp bir dikişte içiyor. Alaz suyunun kenarındaki limona bakıyor. Masada üç bardak, iki erkek kılıklı sessizlik ve sen. Garson masanın başında bir an daha duruyor, bir şey olacakmış gibi. Olmuyor. Gidiyor.'],
      [N, 'Ege’nin gözü Alaz’ın makinesinin ekranına kayıyor. Yeşil elbiseli kare hâlâ açık. Alaz ekranı kapatmıyor. Ege de bakmayı bırakmıyor. Bir süre ikisi de aynı fotoğrafa bakıyor; senin fotoğrafına, sen ortalarında otururken.'],
      ['alaz', 'Bir düğünün en önemli anı ilk danstır. Ben ışığı ayarlarım. Siz şarkıyı. Benim önerim: yavaş bir şey. Ama Karadeniz’den. Kemençe girsin araya. Herkes ağlasın, sonra horona kalksın. Duygu yönetimi.'],
      ['ege', 'İlk dans şarkısı bir hikâye anlatır. Kemençe hikâye anlatmaz, bağırır. Benim önerim başka. Bir kaset vardı. Taraf B’nin dördüncü şarkısı. Onu biliyorsun.'],
      [N, 'Biliyorsun. Dördüncü şarkı. Lise bahçesinde, bankta, tek kulaklığı sana uzatıp öbürünü kendine taktığı şarkı. İlk kez elini tuttuğu şarkı. Selin’in ilk dansında o şarkı çalarsa, kimse fark etmez. Sen fark edersin.'],
      [N, 'Telefonun titriyor. Annen. Gruptan değil, özelden. Bir fotoğraf: Fethi Bey’in albümünden, annenle babanın ilk dansı. Altında: “Selin’e söyleme. Bizim şarkımız ‘Bir Bahar Akşamı’ydı. Baban bastı ayağıma. Ama güzeldi.”'],
      [N, 'İki kişi sana bakıyor. Biri ışığı, biri şarkıyı tutuyor. Telefonunda annenle babanın otuz iki yıllık şarkısı. Hangisini seçeceksin?']],
      ipucu: 'İlk dans şarkısı ablanın; ama seçen sensin. Seçtiğin şarkı o gece kimin kulağında çalacak, düğün gecesi onu göreceksin.',
      choices: [
        { t: '“Taraf B, dördüncü şarkı.”', to: 'c6', set: 'sarki_ege', guven: { ege: +1 }, toast: 'Ege gözlerini bir an kapattı.' },
        { t: '“Kemençe girsin. Herkes ağlasın.”', to: 'c6', set: 'sarki_alaz', guven: { alaz: +1 }, toast: 'Alaz masaya iki kez vurdu.' },
        { t: '“Bir Bahar Akşamı. Annemle babamın şarkısı.”', to: 'c6', set: 'sarki_aile', guven: { selin: +1 }, toast: 'İkisi de bir an sustu. Sonra ikisi de gülümsedi.' }] },

    c6: { set: 'sokak', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, '“Taraf B” diyorsun. “Dördüncü şarkı.” Ege elini boynuna götürüyor, orada olmayan bir şeye dokunur gibi. Gülüyor. Alaz bir sana, bir Ege’ye bakıyor ve hiçbir şey sormuyor. Fotoğrafçı sormaz, yakalar.', 'sarki_ege'],
      [N, '“Kemençe girsin” diyorsun. “Herkes ağlasın.” Alaz masaya iki kez vuruyor. Ege kaşlarını kaldırıyor, sonra gülüyor. “Tamam” diyor. “Kemençe. Ama ben düzenlerim. Kemençe bağırmasın, anlatsın.” Alaz ona el sıkışmak için yeniden elini uzatıyor. Bu sefer kısa.', 'sarki_alaz'],
      [N, '“Bir Bahar Akşamı” diyorsun. “Annemle babamın şarkısı.” İkisi de bir an susuyor. Sonra ikisi birden gülümsüyor. Ege “Eski kayıt bulurum” diyor. Alaz “Fethi Abi’nin karelerini perdeye yansıtırız” diyor. Bir anlığına ikisi aynı ekibin iki parçası.', 'sarki_aile'],
      [N, 'Akşam. Moda’dan eve yürüyorsun. Sokaklar bayram akşamı sessizliğinde; kapı önlerinde ayakkabılar, pencerelerden televizyon sesi. Fırının sokağına sapıyorsun. Bilerek değil. Ayakların seni oraya getiriyor.'],
      [N, 'Yolda Selin’den bir mesaj geliyor: “Barış görüşmesi bitti. Sevim Hanım ile annem aynı tatlıyı paylaştı. Kazandibi. Kaşıklar ayrı. Ama aynı tabak. Tabloya yeşil yazdım.” Bir dakika sonra: “Sevim Hanım masada Onur’a kedi alerjisini sordu. Onur ağladı. Annesi de. Garson da.”'],
      [N, 'Bir köşe başında simitçi tablasını topluyor. Son üç simit kalmış. Birini alıyorsun; Alaz’ın minibüs simidi aklına geliyor. Bayat değil bu. Ama yine de bir yarısını cebine koyuyorsun. Neden koyduğunu bilmiyorsun.'],
      [N, 'Sabah dörtte bu fırının hamurunu yoğurdun. Ellerin hâlâ hatırlıyor. Kepenge yaklaşınca avuçların hamurun sıcaklığını arıyor.', 'firin'],
      [N, 'Fırının ışığı yanıyor. Kepenk yarıya kadar açık. Camın arkasında baban, akşam ekmeği için yoğuruyor. Rıza Usta tabureye oturmuş, gazete okuyor. Fırının içi turuncu, sokak mavi.'],
      [N, 'Ama sokakta yalnız değilsin. Fırının karşı kaldırımında, bir apartman kapısının gölgesinde, biri duruyor. Elinde alışveriş filesi. Başında başörtüsü değil, saçında topuz. Annen.'],
      [N, 'Annen camın arkasındaki babana bakıyor. Hiç kıpırdamadan. Filenin içinde bir paket un var. Kayalar Un. Bakkaldan almış olmalı. Annen fırına un taşımak için mi gelmiş, yoksa babanın yüzünü görmek için mi, bilmiyorsun.'],
      [N, 'İki aydır babanın saçının fırın koktuğunu bildiğini sana söylemişti. Şimdi o kokunun geldiği yerin karşısında duruyor. İçeri girmiyor. Bekliyor. Kırgınlık da bir kapının önünde bekler.', 'anne_iz'],
      [N, 'Annen seni görmüyor. Baban annenin orada olduğunu bilmiyor. Rıza Usta gazetesini indiriyor, bir an kapıya bakıyor, sonra yine gazetesine dönüyor. Rıza Usta her şeyi görür.'],
      [N, 'Baban hamuru tezgâha vuruyor. Hamur kabarıyor. Baban sevinçle ellerini çırpıyor, un havalanıyor. Annen karşı kaldırımda elini ağzına götürüyor. Gülüşünü mü tutuyor, ağlamasını mı? Ne yapacaksın?']],
      ipucu: 'İki kişi otuz iki yıldır aynı evde ve şimdi bir sokağın iki yakasında. Aradaki yolu kim geçecek, sen mi, onlar mı?',
      choices: [
        { t: 'Annenin yanına git, filesini al: “Hadi anne. Un taşıyalım.”', to: 'c7', set: 'anne_yanina', guven: { selin: +1 }, toast: 'Annen önce irkildi. Sonra filenin sapını bıraktı.' },
        { t: 'Fırına gir, babana fısılda: “Karşı kaldırıma bak.”', to: 'c7', set: 'babaya_haber', toast: 'Babanın elleri unlu kaldı.' },
        { t: 'Uzaktan izle. Bu onların sokağı.', to: 'c7', set: 'uzak_izle', toast: 'Annen bir adım attı. Sonra bir adım geri.' }] },

    c7: { set: 'sokak', mood: 'gece', on: ['arda', 'anne', 'baba'], lines: [
      [N, 'Annenin yanına gidiyorsun. Annen irkiliyor; seni görünce bir an çocuk gibi yakalanmış bakıyor. Sonra filenin sapını bırakıyor. “Un ağır” diyor. “Ben kendim için almadım.” Fileyi taşıyıp karşıya geçiyorsunuz. Kapıyı sen açıyorsun.', 'anne_yanina'],
      [N, 'Baban başını kaldırıyor. Annen kapıda, elleri boş, sen arkasında, elinde un. Baban unlu ellerini önlüğüne siliyor, siliyor, siliyor. Annen “Hamurun kabarmış” diyor. Baban “İlk kez akşam” diyor. Rıza Usta gazetesini kaldırıp yüzünü saklıyor.', 'anne_yanina'],
      [N, 'Fırına girip babana fısıldıyorsun: “Karşı kaldırıma bak.” Baban bakıyor. Ellerindeki hamur yere düşüyor. Unlu elleriyle kapıya koşuyor. Karşıya geçiyor. Annen kaçmıyor. Baban annenin önünde duruyor, elleri havada; dokunsa unlanacak.', 'babaya_haber'],
      [N, 'Annen babanın bıyığındaki una bakıyor. Sonra parmağının ucuyla babanın kaşındaki unu siliyor. Hiçbir şey söylemiyor. Baban da. Sokağın ortasında, bir bayram akşamı, otuz iki yıl sonra.', 'babaya_haber'],
      [N, 'Uzaktan izliyorsun. Annen bir adım atıyor. Sonra bir adım geri. Sonra fileyi kapının önüne bırakıp gidiyor. Hızlı. Baban akşam kepengi indirirken kapının önünde bir paket un bulacak. Kim bıraktı diye soracak. Rıza Usta bilmiyorum diyecek. Rıza Usta her şeyi bilir.', 'uzak_izle'],
      [N, 'Fırının sokağının köşesinde bir gülüşme sesi. Sokak lambasının altında iki kişi. Biri Arda, kulaklığı boynunda, eli cebinde değil; eli birinin elinde. Öbürü kızıl saçlı, uzun etekli, kolunda bir plak kabı. Defne.'],
      [N, 'Defne’yi ilk kez bu kadar yakından görüyorsun. Merdivenlerde yıllardır gördüğün, selam vermediğin, Kayalar’ın sessiz kızı. Gülerken başını geriye atıyor. Arda ona bir şey anlatıyor, elleriyle. Arda kimseye elleriyle bir şey anlatmaz.'],
      [N, 'Defne’nin kolundaki plak kabının üstünde eski bir kadın şarkıcının yüzü var; saçları kabarık, gözleri kapalı. Defne plağı göğsüne bastırıp gülüyor. Arda plağın köşesini tutuyor, sanki plak bir eldir.'],
      [N, 'Bayram ziyaretinde Defne’nin adını bütün bahçeye sen söylemiştin. Arda o günden beri seninle konuşmuyor. Ama şimdi seni görünce elini Defne’nin elinden çekmiyor. Bunun bir meydan okuma olduğunu biliyorsun.', 'arda_ifsa'],
      [N, 'Bayram ziyaretinde Arda bütün bahçenin önünde Defne’nin adını kendisi söylemişti. Soyadını sormayın demişti. Şimdi soyadı sokağın öbür ucundan, iki ağır adımla geliyor.', 'arda_kendi'],
      [N, 'Bayram ziyaretinde Arda’nın mesajını sen yazdım demiştin. Annen sana kime Defterim dediğini sormuştu. Arda o gece kapına bir çikolata bırakmıştı, üstünde “Borcum yarıya indi” yazıyordu.', 'arda_kurtar'],
      [N, 'Ve sokağın öbür ucundan, ağır adımlarla, elinde bir poşet ekmekle, biri geliyor. Kalın kaşlı, gri bıyıklı, şapkalı bir adam. Kemal Bey. Defne’nin babası. Babanın on iki yıllık balkon düşmanı. Fırının un tedarikçisi.'],
      [N, 'Kemal Bey’i on iki yıldır merdivenlerde görüyorsun ama hiç bu kadar dikkatli bakmadın. Ceketinin dirseklerinde un var. Babanınkiler gibi. Şapkasının kenarında da. İki adam aynı unun içinde, iki ayrı katta, on iki yıldır birbirine selam vermeden yaşıyor.'],
      [N, 'Kemal Bey henüz Arda’yı görmedi. Ekmek poşetine bakıyor; poşetin içindeki ekmeğin üstünde Karaca Fırını’nın küçük kâğıt etiketi var. Fırının önüne geldiğinde başını kaldıracak. Ve sokak lambasının altındaki iki kişiyi görecek. Arda seni görüyor. Defne seni görüyor. Kemal Bey yirmi adım uzakta. Ne yapacaksın?']],
      ipucu: 'Bir baba, bir kız, bir sokak lambası. Kardeşinin gecesini bir oyalamayla, bir saklanmayla ya da bir tanışmayla kurtarabilirsin. Ama her kurtarış bir şeyi değiştirir.',
      choices: [
        { t: 'Kemal Bey’in önüne çık: “Kemal Bey, iyi bayramlar! Ekmeğinizi nereden aldınız?”', to: 'c8', set: 'kemal_oyala', toast: 'Kemal Bey durdu. Ekmeğine baktı.' },
        { t: 'Arda ile Defne’yi fırının içine it: “Rıza Usta, bunlar çırak!”', to: 'c8', set: 'firina_sakla', toast: 'Rıza Usta iki önlük fırlattı.' },
        { t: 'Defne’nin yanına git, elini sık: “Memnun oldum. Ben {ad}. Arda’nın kardeşi. Büyük olanı.”', to: 'c8', set: 'defne_tanis', toast: 'Defne güldü. Arda gözlerini kapattı.' }] },

    c8: { set: 'ev', mood: 'gece', on: ['arda'], lines: [
      [N, 'Kemal Bey’in önüne çıkıyorsun. “İyi bayramlar! Ekmeğinizi nereden aldınız?” Kemal Bey duruyor, ekmeğine bakıyor, etikete bakıyor. “Bu fırın yeni açılmış” diyor. “Eski Karaca Fırını. Sahibini tanımıyorum. Unu benden alıyor. Ekmeği iyi.” Arkasında sokak lambası boşalıyor; Arda ile Defne köşeyi dönmüş.', 'kemal_oyala'],
      [N, 'Kemal Bey ekmeği koklayıp bir parça koparıyor. “Bu fırının sahibini bir gün görmek isterim” diyor. “On iki yıldır benim ununu kimse bu kadar iyi kabartmadı.” Ona sahibinin baban olduğunu söylemiyorsun. Şimdilik.', 'kemal_oyala'],
      [N, 'Arda ile Defne’yi fırının içine itiyorsun. Rıza Usta tek bir soru sormadan iki önlük fırlatıyor. Kemal Bey fırının önünden geçerken camdan bakıyor: un içinde iki çırak, bir ustası, bir de babanın sırtı. Kemal Bey kızını tanımıyor. Unlu bir kızı hiç görmemiş.', 'firina_sakla'],
      [N, 'Baban Defne’nin elindeki hamura bakıyor. Sonra kızın yüzüne. Sonra Arda’nın yüzüne. Kimseye bir şey sormuyor. Yalnızca Defne’nin hamuruna biraz un serpiyor. “Yapışmasın” diyor. Bu, babanın bir Kayalar’la konuştuğu ilk cümle. On iki yıl sonra.', 'firina_sakla'],
      [N, 'Defne’nin elini sıkıyorsun. “Memnun oldum. Ben {ad}. Arda’nın kardeşi. Büyük olanı.” Defne gülüyor; başını geriye atarak. Arda gözlerini kapatıyor. Kemal Bey yaklaşıyor, kızını görüyor, Arda’yı görüyor, seni görüyor. Duruyor.', 'defne_tanis'],
      [N, 'Kemal Bey bir süre hiçbir şey söylemiyor. Sonra Defne’ye “Eve” diyor. Defne gidiyor; ama giderken Arda’ya değil, sana el sallıyor. Kemal Bey Arda’ya bakıyor, uzun uzun. Sonra sana bakıyor. “Karacalar” diyor. Bir soyadı, bir hüküm gibi. Sonra yürüyor.', 'defne_tanis'],
      [N, 'Gece. Ev. Arda odasında. Kapısındaki levha değişmiş: “Rahatsız etmeyin” silinmiş, altına bir şey yazılmış ama yine silinmiş. Kalorifer borusundan ses gelmiyor. Bu gece boru susuyor.'],
      [N, 'Salonda baban televizyonun karşısında. Bu sefer televizyon açık; maç var. Baban maça bakmıyor. Elindeki telefonda bir şey okuyor, okudukça bıyığını sıvazlıyor. Annen mutfakta. Cam silmiyor. Hamur yoğuruyor. Annenin evde hamur yoğurduğunu en son ilkokulda görmüştün.'],
      [N, 'Annen hamuru tezgâha vuruyor. Hamur oturuyor. Annen hamura bakıp “Bu nasıl kabarıyor?” diye soruyor, kimseye. Salondan babanın sesi geliyor: “Kızma hamura, Gülten. Hamur kızgın eli bilir.” Annen bir an duruyor. Sonra hamuru yeniden yoğurmaya başlıyor, bu sefer yavaşça.'],
      [N, 'Telefonun titriyor. Karacalar Resmi değil. Karaca ve Aydın Düğün de değil. Bir üçüncü grup. Yeni. Adı: “Moda Sokağı Apartmanı Sakinleri.” Yönetici: Kemal Kaya.'],
      [N, 'Seni bu gruba kim eklemiş, bilmiyorsun. Gruptakiler on iki daire: ikinci kattaki emekli öğretmen, beşinci kattaki yeni evli çift, giriş kattaki kapıcı Hasan Efendi ve onun profil fotoğrafı olan kedi. Annen de burada. Baban da. Arda da. Defne de. Herkes birbirini görüyor ve kimse bir şey yazmıyor.'],
      [N, 'İlk mesaj Kemal Bey’den: “Sayın komşular. Olağanüstü apartman toplantısı pazar akşamı sekizde, giriş katında. Gündem: Bir, balkon suyu. İki, otopark. Üç, apartmanımızın üçüncü katından gelen gece gürültüleri. Dört, yönetici seçimi.” Üçüncü kat sizsiniz.'],
      [N, 'Ardından babanın mesajı, aynı grupta. Baban bu gruptan haberdar mıymış? Mesaj tek satır: “Dört numara için ben de adayım. Nihat Karaca.” Grup bir dakika susuyor. Sonra on iki daireden on bir mesaj.'],
      [N, 'Arda kapını tıklatıyor. İçeri girmiyor; kapıda duruyor. Elinde telefonu. “Pazartesi anneannenin evine alıcı geliyormuş” diyor. “Pazar akşamı da babam ile Defne’nin babası yönetici seçimine giriyor. Ben de bu evde yaşıyorum. Hatırlatırım.”'],
      [N, 'Pazartesi on bir. Anneannenin evi. Turgut Dayı, Cemil Bey, bir müteahhit. Anneannen “Hayır” dedi; ama sesli mesajlar mahkemede geçmez. Pazartesi sabahı nerede olacaksın, kiminle olacaksın? Arda kapıda bekliyor.']],
      ipucu: 'Pazartesi sabahı anneannenin evinde bir masa kurulacak. O masaya kimin yanında oturacağını şimdiden seçiyorsun.',
      choices: [
        { t: '“Pazar gecesi anneanneye gidiyorum. Sabah onun yanında olacağım.”', to: 'c9', set: 'pzt_anneanne', guven: { selin: +1 }, toast: 'Arda başını salladı. “Ben de gelirim.”' },
        { t: '“Turgut Dayı’yı arayacağım. Önceden. Yüz yüze.”', to: 'c9', set: 'pzt_dayi', toast: 'Arda kaşlarını kaldırdı.' },
        { t: '“Selin’i alacağım. Selin tabloyla gelir, dayı tablodan korkar.”', to: 'c9', set: 'pzt_selin', guven: { selin: +1 }, toast: 'Selin o gece tabloya bir sayfa ekledi.' }] },

    c9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Arda “Ben de gelirim” diyor. “Anneannemin evini birine satacaklarsa ben de oradayım. Bir de, anneannem bana okeyde hile yapmayı öğretmişti. Bunu kimse bilmez.” Arda gülüyor. Sonra ciddileşiyor. “Sana hâlâ kızgınım bu arada.”', 'pzt_anneanne'],
      [N, 'Turgut Dayı’ya mesaj atıyorsun: “Dayı, pazartesiden önce konuşabilir miyiz? Yüz yüze.” Dayı “Görüldü” atıyor. Bir saat sonra yazıyor: “Cumartesi. Kadıköy iskelesi. Çay benden.” Turgut Dayı’nın çay ısmarlaması ailede bir efsanedir. Kimse görmedi.', 'pzt_dayi'],
      [N, 'Selin’e yazıyorsun. Selin üç saniyede cevap veriyor: “Tamam. Tablo hazırlıyorum. Evin değeri, satış vergisi, Turgut Dayı’nın borçları, anneannenin göz ameliyatı masrafı. Bir de bir pasta grafiği.” Pasta grafiğinin neyi göstereceğini sormuyorsun.', 'pzt_selin'],
      [N, 'Gece yarısı. Herkes uyuyor. Ya da herkes uyuyor gibi yapıyor. Koridorda babanın ayakkabıları yine kapının önünde, yine unlu. Ama yanlarında bu sefer bir çift daha var. Annenin terlikleri değil, annenin sokak ayakkabıları. Onlar da unlu.', 'anne_yanina'],
      [N, 'Koridorda babanın ayakkabıları kapının önünde. Unlu. Yanlarında annenin terlikleri, burunları babanın ayakkabılarına dönük. Annen terliklerini hep duvara dönük bırakırdı. Bu gece değil.', 'babaya_haber'],
      [N, 'Koridorda babanın ayakkabıları kapının önünde. Unlu. Ayakkabıların yanında, kimin bıraktığını kimsenin sormadığı bir paket un duruyor. Kayalar Un.', 'uzak_izle'],
      [N, 'Telefonun bir kez daha titriyor. Alaz. Bir fotoğraf. Bugünden, provadan. Yeşil elbiseli biri, aynada. Fotoğrafın arkasında, aynanın içinde, bulanık bir şekil daha: Alaz’ın kendisi, makinesinin arkasında, sana bakarken.'],
      [N, 'Altında bir cümle: “On dördüncü maddeyi okudum. Tekrar okudum. Bir daha okudum. ‘Aile bireyleriyle duygusal ilişkiye girmez.’ Sen aile bireyi misin, yoksa nedime mi? Hukuken soruyorum.”'],
      [N, 'Hemen ardından Ege’den bir mesaj: “Kulaklığım sende kaldı. Acele etme. Ama içinde bir kayıt var ki sana değil, Selin’e ait. Taraf B’nin son şarkısı değil. Ondan sonraki. Kasette olmayan. Dinlersen anlarsın. Ya da anlamazsın. İkisi de olur.”', 'son_vapur'],
      [N, 'Kulaklığı boynundan çıkarıp elinde tutuyorsun. Şarjı bitmek üzere. Taraf B’den sonra bir kayıt. Selin’e ait. Kasette olmayan. Boynunda iki gündür taşıdığın şeyin içinde senin bilmediğin bir şey var.', 'son_vapur'],
      [N, 'Hemen ardından Ege’den bir mesaj: “Sana bir dosya yollayacaktım. Yollamıyorum. Henüz. İçinde bir kayıt var ki sana değil, Selin’e ait. Taraf B’nin son şarkısından sonra, kasette olmayan bir şey. Bir gün dinlersin. Ya da dinlemezsin. İkisi de olur.”', '!son_vapur'],
      [N, 'Ekrana bakıyorsun. Selin’e ait bir kayıt. Ege’nin elinde. Yedi yıldır. Selin’in yarım bıraktığı cümle aklına geliyor: “Bir de...” Cümlenin sonu bir kulaklığın içinde mi duruyor?', '!son_vapur'],
      [N, 'Üst kattan bir ses geliyor. Kalorifer borusu. Tık. Tık. Tık. Üç kez. Arda’nın odasından cevap gelmiyor. Sonra bir kez daha. Tık, tık, tık. Sonra yine sessizlik. Sonra, çok yavaş, bir pikabın iğnesi plağa değiyor ve yukarıda biri, bütün apartmana, bir şarkı çalıyor.'],
      [N, 'Şarkı eski. Kadın sesi, bir kemanla. Defne’nin plak kabındaki kadının sesi olmalı. Arda’nın kapısının altındaki ışık yanıyor. Sonra, çok hafif, Arda’nın odasından boruya bir cevap geliyor. Tık. Bir kez. Bu kodu bilmiyorsun. Ama bütün apartman o gece aynı şarkıyı dinleyerek uyuyor.']],
      gelecek: 'Pazar akşamı giriş katında olağanüstü apartman toplantısı: balkon suyu, otopark, gece gürültüsü ve yönetici seçiminde baban ile Kemal Bey karşı karşıya. Pazartesi sabahı ise anneannenin evine alıcı geliyor.' }
  }
};
