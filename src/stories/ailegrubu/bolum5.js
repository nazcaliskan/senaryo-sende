import { N } from '../_ortak.js';

// Sessize Al · Bölüm 5: "İskelede Gece Yarısı"
// Gece yarısı Ege Kuzguncuk iskelesinde bekliyor; annesi istifasını öğrenmiş. Cumartesi Selin'in bekârlığa vedası:
// karaoke ya da sürprizse eski bir gazinoda, sakinse anneannenin bahçesinde. Telefonlar sepette. Ama sepetten bir telefon
// eksik: Selin'in. Gece yarısı Selin, en yakın arkadaşı Gizem'e yazdığı mesajı yanlışlıkla sana atar ve sonra herkesten
// siler: "Ege'nin mektubu yedi yıldır bende. Açmadım bile." Bildirimin önizlemesi ekranında kalır.
//
// Mekânlar: sokak (apartman önü, gece), iskele (Kuzguncuk iskelesi), gazino (karaoke gecesi, 'disko'), kuzguncuk (anneannenin bahçesi, gece).
// Anlatıcı ağzından: Gizem (Selin'in en yakın arkadaşı), gazinonun sahibi Necla Abla.
// Önceki bölümlerden okunan bayraklar: veda_karaoke, veda_sakin, veda_surpriz, ege_kal, ege_neden, ege_onur, oy_kemal,
//   alaz_firin_davet, alaz_madde, alaz_uzak, sarki_ege, sarki_alaz, sarki_aile, kucuk_dugun, kacis_saka, okuma_ders,
//   defne_tanis, gurultu_arda, oy_defne, cevap_alaz, ayna_alaz, fermuar_ege.
// Bu bölümün bayrakları:
//   iskele_git / sevime_yaz / ege_yaz            gece yarısı Ege'nin çağrısı
//   ege_anne / ege_anneanne / ege_onur_ara       Ege'yi nereye götürdün (ege_anneanne: anneannenin sedirinde uyur)
//   sepet_ben / sepet_gizli / sepet_anneanne     telefon sepeti
//   dc_sir / dc_onur / dc_sen                    doğruluk mu cesaret mi: Selin'e ne sordun
//   v_alaz_dans / v_alaz_foto / v_alaz_kac       vedada Alaz
//   v_ege_sarki / v_ege_selin / v_ege_disari     vedada Ege'nin şarkısı
//   mektup_sor / mektup_sus / mektup_ege         Selin'in yanlış mesajı (6-7. bölüm okur)
//   sabah_firin / sabah_selin / sabah_yalniz     gecenin sonu

export const cast = {};

export const bolum5 = {
  start: 'e0',
  nodes: {
    e0: { tel: { ad: 'Karaca ve Aydın Düğün 💍', tur: 'grup' }, set: 'sokak', mood: 'gece', bolum: 'Bölüm 5 · İskelede Gece Yarısı', on: [], lines: [
      [N, 'Gece on biri yirmi geçe apartmanın basamağında oturuyorsun ve telefonunda iki mesaj yan yana duruyor: biri bir annenin yalvarışı, öbürü bir iskelenin adresi. İkisinin arasında da sen varsın, her zamanki gibi.'],
      [N, 'Sevim Hanım’ın mesajının altında yirmi iki kişilik bir sessizlik var. Selin yazıp siliyor, Onur yazıp siliyor, annen bir kalp atıp sonra geri alıyor. Bu ailede bu gece kalpler bile kararsız.'],
      [N, 'Ege’nin mesajı tek satır: “Sen bilen tek kişisin.” Bunu sana daha dün, basamakta, sokak lambasının altında söylemişti. Bir gün, bir sırrın ömrü için ne kadar kısa bir süre.'],
      [N, 'Dün gece ona “Kal” demiştin ve Ege gülümseyip gitmişti. Şimdi kaldığı yerden yazıyor: bir iskeleden, tek başına, annesi bütün aileye basın açıklaması yaparken.', 'ege_kal'],
      [N, 'Dün gece ona “Neden bana söylüyorsun?” diye sormuştun, cevabı “Sen kimseye söylemezsin” olmuştu. Şimdi herkes biliyor ve sen hâlâ kimseye söylemedin. Ege bunu biliyor mu acaba?', 'ege_neden'],
      [N, 'Dün gece ona “Onur’a söyle” demiştin, ama Ege söyleyemeden annesi zarfı açtı. Bazen bir sırrı söylemeye karar verdiğin gece, sır seni beklemeden kendi ağzını açar.', 'ege_onur'],
      [N, 'Son otobüs on bir buçukta; on dakika var, durak iki sokak ötede. Arda merdivenin başında, telefonu elinde, sana bakmadan bekliyor. Yukarıdan, açık bir pencereden, Defne’nin plağı çalıyor; bu sefer daha hızlı bir şarkı, sanki saat de acele ediyor.'],
      [N, 'Alaz’ın mesajı hâlâ okunmamış duruyor. Önizlemede yalnızca ilk kelimeler var: “Yarın sabah dörtte...” Gerisini görmek için açman gerek, ama açmıyorsun; bir gecede kaldırabileceğin sırrın da bir sınırı var.'],
      [N, 'Sokak lambası bir kez yanıp sönüyor; karşı kaldırımdan kayıp ilanı olmayan bir kedi geçiyor. Telefonun yine titriyor. Sevim Hanım, özelden: “Ege seninle mi? Lütfen söyle.” Ne yapacaksın?']],
      ipucu: 'Bir anne oğlunu arıyor, oğul seni çağırıyor. Hangisine cevap verirsen, bu gece iki ailenin arasında bir köprü ya da bir duvar olacaksın.',
      choices: [
        { t: 'Kalk. Son otobüse koş. Kuzguncuk’a git.', to: 'e1', set: 'iskele_git', guven: { ege: +1 }, toast: 'Otobüsün kapısı arkandan kapandı.' },
        { t: 'Sevim Hanım’a yaz: “Kuzguncuk iskelesinde. Ben de geliyorum.”', to: 'e1b', set: 'sevime_yaz', guven: { selin: +1 }, toast: 'Sevim Hanım üç saniyede “Seni alıyorum” yazdı.' },
        { t: 'Ege’ye yaz: “Gelemem. Ama annene sen söyle. Bu gece.”', to: 'e1c', set: 'ege_yaz', guven: { ege: -1 }, toast: 'Mesajın yanında iki mavi tik. Sonra hiçbir şey.' }] },

    e1: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Son otobüs bomboş, şoför radyoda maç dinliyor. Üsküdar’dan Kuzguncuk’a sahil yolu, karanlık su, karşı kıyının ışıkları. Camda kendi yüzünü görüyorsun: saçın dağınık, montun ters. Fark etmiyorsun bile; aceleyle çıkan herkes böyle görünür.'],
      [N, 'Kuzguncuk iskelesinde fener yanıyor. İskelenin ucunda, babaya oturmuş biri var; kulaklığı boynunda, bir elinde ekranı kapalı telefonu, öbüründe yarım kalmış bir simit.'],
      [N, 'Ege seni duyunca dönmüyor; ayak seslerini yedi yıl önce de bu tahtaların üstünde tanımıştı. “Geldin” diyor. Soru değil, ama cümlenin sonu yine, inatla, yukarı kalkıyor.'],
      [N, 'Yanına oturuyorsun. Ege simidi ikiye bölüp yarısını sana uzatıyor; simit soğuk, susamları dökülmüş. Anneannenin yokuşundaki bakkaldan almış; bakkal kapatırken son simidi bedava vermiş. “Yüzümden anlamış” diyor Ege. Bakkallar her şeyi anlar.']],
      next: 'e1d' },

    e1d: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Ege arabadaki annesine bir kez bakıyor. Sevim Hanım direksiyonun arkasında, elleri dizinde, kıpırdamadan bekliyor. Ege bakışını suya çeviriyor; suyla konuşmak her zaman daha kolay.', 'sevime_yaz'],
      ['ege', 'Annem yirmi iki kişiye yazdı. Ben bunu kırk yaşına kadar ona söylemeyecektim. Belki elli. Şimdi otuz bir kişi biliyor; grupta yirmi iki, ama Nurten Teyze’n dokuzuna daha iletmiş.'],
      [N, 'Ege gülüyor, ama gülüşü suyun üstünde yankılanmıyor; su bu gece sessiz. Telefonunun ekranı yanıyor: “Anne arıyor.” Ege ekrana bakıp telefonu ters çeviriyor. İki ailede de herkes telefonunu ters çeviriyor; bu artık bir akım.'],
      ['ege', 'Eve gidersem annem ağlar. Babam bir şey demez, televizyonu açar. Onur gelir, “efendim” der, aksırır. Ben de bir çocuk gibi odama girerim. Otuz bir yaşında. Berlin’den çocuk odasına.'],
      [N, 'Ege ayaklarını iskelenin ucundan sallıyor; ayakkabısının bağcığı çözülmüş ve bağlamıyor. Lisede de hiç bağlamazdı; teneffüslerde, sınıf penceresinin önünde sen bağlardın.'],
      [N, 'Yokuşun yukarısında anneannenin evinin alt katında bir ışık yanıyor, bu saatte. Anneannen çarşamba kursunun ödevini yapıyor olmalı; A harfleri, belki de artık B’ye geçmiştir.', 'okuma_ders'],
      [N, 'Yokuşun yukarısında anneannenin evinin bir ışığı yanıyor, bu saatte. Anneannen uyumaz; televizyonun karşısında dizi izler ve dizinin sonunu kendi uydurur, genellikle senaristinkinden iyi.', '!okuma_ders'],
      ['ege', 'Bir yer söyle bana. Bu gece. Bir yer. Annemin evi değil, Berlin değil, bu iskele değil. Üşüdüm.'],
      [N, 'Ege kulaklığını çıkarıp sana uzatıyor: “Tut. Biraz.” Kulaklık bir saattir boynunda taşınmış, sıcacık. Kulak yastığındaki yarım kaset çıkartmasının kenarı biraz daha kalkmış; parmağınla bastırıyorsun, yapışmıyor.'],
      [N, 'Ege’nin elleri cebinde, dizleri titriyor. Rüzgârdan değil, yorgunluktan; üç haftadır bavulla yaşayan birinin titremesi bu. Onu nereye götüreceksin?']],
      ipucu: 'Bir gecelik bir yer bir ömürlük bir hatıradır. Onu annesine, anneanneye ya da abisine teslim etmek; her biri Ege’nin bu ailede nerede duracağını değiştirir.',
      choices: [
        { t: '“Annene. Birlikte gideceğiz. Ben kapıda olacağım.”', to: 'e2', set: 'ege_anne', guven: { selin: +1 }, toast: 'Ege ayakkabısının bağcığını bağladı.' },
        { t: '“Anneanneme. Yukarıda. Sedir boş.”', to: 'e2', set: 'ege_anneanne', guven: { ege: +1 }, toast: 'Yokuşun yukarısında bir perde aralandı.' },
        { t: 'Onur’u ara: “Kardeşin burada. Gel al.”', to: 'e2', set: 'ege_onur_ara', toast: 'Onur ilk çalışta açtı. Aksırarak.' }] },

    e1b: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Yedi dakika sonra apartmanın önüne beyaz, küçük, bir yanı ezik bir araba yanaşıyor. Direksiyonda Sevim Hanım var: makyajsız, saçı dağınık. Telefonu çubuğunda değil, torpidoda, ekranı aşağı bakıyor. Bu kadını hiç böyle görmemiştin.'],
      [N, 'Arabaya biniyorsun; içerisi lavanta ve eski dergi kokuyor. Arka koltukta bayram ziyaretinden kalmış, açılmamış iki kutu çikolata duruyor. Sevim Hanım tek kelime etmeden gaza basıyor.'],
      ['sevim', 'Ben onu yayınlayınca neden kızar, bilirim. Ama ben yayınlamazsam unutur. Babası ameliyattayken ben yayın yaptım, o Berlin’den izledi, bana tek mesaj attı: anne, babamın elini tutan hemşire kim? Ben ona hemşirenin adını bulup gönderdim. Yayın olmasa, babasını hiç göremeyecekti.'],
      [N, 'Sevim Hanım ağlamıyor; direksiyonu iki eliyle sımsıkı tutuyor. Kırmızı ışıkta duruyor, ışık yeşile dönüyor ve Sevim Hanım kıpırdamıyor. Arkadan korna çalan yok; gece yarısı, boş bir sahil yolu.'],
      [N, 'Torpidodaki telefon titriyor, Sevim Hanım bakmıyor; bir daha titriyor, yine bakmıyor. “Takipçiler” diyor. “Merak ediyorlar. Bu gece onlara bir şey göstermeyeceğim. Bu gece benim.” Sonra ışık yine kırmızıya dönüyor ve Sevim Hanım nihayet gaza basıyor. Kırmızıda.'],
      ['sevim', 'Neden bana söylemedi? Ben onun annesiyim. Çubuğum var, telefonum var, yüz on dört takipçim var. Ama oğlum istifa etti ve bunu bir zarftan öğrendim.'],
      [N, 'Kuzguncuk iskelesine geliyorsunuz. Sevim Hanım arabayı kaldırımın üstüne park ediyor; fener yanıyor ve iskelenin ucunda biri oturuyor. Sevim Hanım inmiyor, ellerini direksiyondan çekmiyor.'],
      ['sevim', 'Sen git. Ben buradan bakarım. Beni görürse kaçar. Sen git, ona ne istiyorsa onu söyle. Ben burada beklerim. Ne kadar sürerse.'],
      [N, 'İskelenin tahtalarında yürüyorsun. Ege seni duyup dönüyor, arkana, kaldırımdaki arabaya bakıyor. Yüzünden önce bir kızgınlık, sonra bir teslimiyet geçiyor. “Annemi sen mi getirdin?” diye soruyor, sakin bir sesle.'],
      [N, '“O beni getirdi” diyorsun ve Ege gülüyor. Arabaya bakıyor; Sevim Hanım direksiyonun arkasından elini kaldırıp sallıyor. Utangaç bir el bu; yüz on dört takipçili bir annenin, hiç görmediğin bir eli.']],
      next: 'e1d' },

    e1c: { set: 'sokak', mood: 'gece', on: ['arda'], lines: [
      [N, 'Mesajı gönderiyorsun. İki gri tik, sonra iki mavi tik, sonra hiçbir şey. Ege yazmıyor, “yazıyor” bile değil. Yedi yıl önce senin bıraktığın sessizlik, şimdi kendi ekranına, iade olarak geri dönüyor.'],
      [N, 'Arda merdivenden inip yanına oturuyor ve telefonuna bakmadan “Yazdın mı?” diye soruyor. Başını sallıyorsun. “Gelmeyeceğini mi?” Yine sallıyorsun. Arda bir şey söylemiyor; bir süre sonra omzunu omzuna yaslıyor. Bir kardeş bir kardeşe bundan fazlasını söyleyemez.'],
      ['arda', 'Bilmen gereken bir şey var. Defne’nin babası Kemal Bey yarın sabah dörtte babamla fırında çay içecekmiş. Defne söyledi. İki baba. Bir çay. Ben bunu dünyanın sonu sanıyordum. Meğer başlangıçmış.', 'oy_kemal'],
      [N, 'Bir saat sonra telefonun titriyor; Ege değil, Onur. “Efendim, kardeşim eve geldi. Annemle konuştu. Annem ağladı. Ben de aksırdım. Kardeşim sizin söylediğinizi söyledi: annene bu gece söyle. Teşekkür ederim efendim.”'],
      [N, 'Bir dakika sonra bir mesaj daha: “Kardeşim bir şey daha söyledi. ‘Gelmedi ama doğru söyledi.’ Ne demek istediğini bilmiyorum efendim. Siz bilirsiniz.”'],
      [N, 'Telefonu kapatıyorsun; biliyorsun. Bu gece gitmedin, ama gitmeyerek bir şey söyledin ve Ege onu duydu. İskelede yalnız oturan biri kendi ayağıyla eve dönmeye karar verdi. Belki doğru olan buydu, belki değildi.'],
      [N, 'Arda kalkıp yukarı çıkıyor ve merdivenin başında, karanlıkta, kalorifer borusuna üç kez vuruyor. Yukarıdan çok hafif bir cevap geliyor: üç kez. Kemal Bey bu gece ya uyuyor ya da artık umursamıyor.'],
      [N, 'Günler geçiyor ve cumartesi, bekârlığa veda günü geliyor. Ege’den hâlâ tek kelime yok. Ama sabah dokuzda bir ses dosyası geliyor, yedi dakika, başlığı “Veda gecesi için. Ege.” İçinde Selin’in sevdiği şarkılardan bir karaoke listesi var; hem de doğru sırayla.']],
      next: 'e2' },

    e2: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Annesinin evine gidiyorsunuz; Sevim Hanım’ın evi Moda’da, size iki sokak. Kapıyı makyajsız, sabahlıklı Sevim Hanım açıyor. Ege eşikte duruyor ve Sevim Hanım hiçbir şey söylemeden oğluna sarılıyor. Telefonu elinde değil; bu sarılmayı kimse yayınlamıyor.', 'ege_anne'],
      [N, 'Söz verdiğin gibi kapıda bekliyorsun, yarım saat. İçeriden önce bir televizyon sesi, sonra kapanan bir televizyon, sonra Ege’nin babasının, ilk kez duyduğun sesi: “Oğlum, bir çay koyayım mı?” Ardından Onur’un aksırığı ve en sonunda bir kahkaha.', 'ege_anne'],
      [N, 'Anneannenin kapısını gece yarısı çalıyorsunuz. Anneannen sabahlıkla, gözlüğü alnında açıyor; Ege’yi görünce hiçbir şey sormuyor. “Gel oğlum. Sedir boş, çarşaf temiz. Kolonya ister misin?” Ege’nin iki eline kolonya döküyor ve Ege ağlamaya başlıyor. Neden ağladığını kimse sormuyor.', 'ege_anneanne'],
      [N, 'Anneannen mutfağa gidip ıhlamur koyuyor. Ege sedirde, dedenin çarşafının altında, dizlerini kucaklamış. Anneannen ıhlamuru uzatırken mavi defteri masanın köşesinden kapıp çekmeceye koyuyor; çok hızlı, kimse görmesin diye. Ege görmüyor, sen görüyorsun.', 'ege_anneanne'],
      [N, 'Onur on beş dakikada geliyor; pijamasının üstüne bir mont, ayağında terlik. Kardeşini görünce tek kelime etmeden yanına oturup bir mendil uzatıyor. Bu sefer kendi burnu için değil, Ege’nin gözleri için.', 'ege_onur_ara'],
      ['onur', 'Kardeşim. Bana söyleseydin. Ben de sana kedi alerjimi yedi yaşında söyledim. Sıra sendeydi. Yedi yıldır sıra sendeydi.', 'ege_onur_ara'],
      [N, 'İskelenin ışığında Ege’nin ağladığı mı güldüğü mü anlaşılmıyor. Onur kolunu kardeşinin omzuna atıyor: iki kardeş, bir iskele, bir pijama. Sen biraz geri çekiliyorsun; bu kare senin değil.', 'ege_onur_ara'],
      [N, 'Gece Ege’den tek satırlık bir mesaj geliyor: “Teşekkür ederim. Cumartesi Selin’in vedasında müziği ben yaparım. Kimse bana sormadı ama ben yaparım.”'],
      [N, 'Cumartesi, bekârlığa veda. Sabah dokuzda Selin yazıyor: “Hatırlatma: telefon yasak. Saat sekizde başlıyoruz. Organizatör sensin. Panik yok.” Altı üç kez çizilmiş; Selin’in el yazısı artık mesajlara bile sızıyor.'],
      [N, 'Telefonunda sabah dörtten kalma bir mesaj daha var, Alaz’dan: “Fırının önündeyim. Işık çok güzel. Rıza Usta bana simit verdi, Rizeli olduğumu duyunca çay vermedi. Baban gülüyor. Sen uyuyor musun?” Altında bir fotoğraf: turuncu fırın camı, içeride babanın sırtı.', 'alaz_firin_davet'],
      [N, 'Telefonunda bir mesaj daha var, Alaz’dan: “Ablan beni vedaya çağırmadı. On dördüncü madde. Ama Sevim Hanım çağırdı. Gizlice. Fotoğraf çekmeyeceğim. Söz. Sadece bakacağım.”', '!alaz_firin_davet'],
      [N, 'Öğlene doğru Selin kapına boş bir hasır sepet getiriyor; kulpuna bir kâğıt bağlanmış: “Burası telefonsuz bölge. Yanlış mesaj yok. İhlal eden şarkı söyler.” Sepeti eline tutuşturuyor: “Bu gece herkes telefonunu buraya koyacak. Sepet sende. Organizatör sensin.”'],
      [N, 'Sepet şimdilik hafif, akşam yirmi üç telefonla ağırlaşacak; bir ailenin bütün sırları, iki ailenin bütün grupları. Hasırın bir yeri sökülmüş, içinden bir parmak geçer. Selin her şeyi fark eder, ama bunu fark etmemiş. Sepeti ne yapacaksın?']],
      ipucu: 'Bir sepet dolusu telefon bir sepet dolusu sırdır. Onu kimin koruyacağı, bu gece kimin hangi sırrını kaybedeceğini değiştirebilir.',
      choices: [
        { t: 'Kendi telefonunu da koyacaksın. Sepeti gece boyunca saklayacaksın.', to: 'e2r', set: 'sepet_ben', guven: { selin: +1 }, toast: 'Selin sana parmağıyla bir kalp yaptı.' },
        { t: 'Herkesinkini toplayacaksın. Kendininkini cebinde tutacaksın.', to: 'e2r', set: 'sepet_gizli', toast: 'Cebindeki telefon bir kez titredi. Duymadın gibi yaptın.' },
        { t: 'Sepeti anneanneye vereceksin: “Bu gece bekçi sensin.”', to: 'e2r', set: 'sepet_anneanne', toast: 'Anneannen sepeti dizine koydu, üstüne kolunu.' }] },

    e2r: { set: 'iskele', route: [['veda_sakin', 'e3k'], ['', 'e3g']] },

    e3g: { set: 'gazino', mood: 'disko', on: ['selin', 'anne', 'sevim'], lines: [
      [N, 'Cumartesi akşamı sekiz. Moda sahilinde eski bir gazino: kadife perdeler, pembe neon, sahnede bir mikrofon ve bir karaoke ekranı. Avizenin yarısı yanıyor. Barın arkasında bir papağan kafesi var; içinde papağan yok, bir saksı var. Herkes bir gün emekli olur.'],
      [N, 'Gazinonun sahibi Necla Abla altmışlarında, kırmızı saçlı, kolunda on iki bilezikle tam bir gazino efsanesi. Selin’in sınıf arkadaşının teyzesi. Gazino haftanın altı günü kapalı, bu gece yalnızca sizin için açık; tek şartı, ilk şarkıyı onun söylemesi.'],
      [N, 'Karaoke senin fikrin, çünkü Selin şarkı söylemez; tam da bu yüzden. Selin kapıdan girince şarkı listesine bakıp sana dönüyor: “Nefret ediyorum.” Ve gülüyor.', 'veda_karaoke'],
      [N, 'Sürpriz senin fikrin. Selin gözleri bağlı geldi, arabadan inerken Gizem’in koluna tutunuyordu. Gözlerini açınca neon tabelayı, karaoke ekranını ve sahnede elinde mikrofonla yan yana duran annesiyle Sevim Hanım’ı görüyor. “Hayır” diyor. “Hayır hayır hayır.” Ve gülüyor.', 'veda_surpriz'],
      [N, 'Kapının yanında, bir taburenin üstünde sabahki hasır sepet duruyor: Selin’in şartı. Herkes telefonunu buraya koyacak. Üstündeki kâğıtta Selin’in el yazısı: “Burası telefonsuz bölge. Yanlış mesaj yok. İhlal eden şarkı söyler.”'],
      [N, 'Kadınlar sırayla telefonlarını bırakıyor. Annen bırakmadan önce gruba son bir kez, veda eder gibi bakıyor. Sevim Hanım telefonuyla birlikte çubuğunu da bırakıyor. Selin’in en yakın arkadaşı Gizem telefonunu iki kez öpüp bırakıyor. Defne de bırakıyor; dün toplantıdan sonra annen davet etmiş.'],
      [N, 'Selin telefonunu en son koyuyor, sepetin kapağını kapatıp sana uzatıyor: “Organizatör.” Sepet senin elinde: yirmi üç telefon, sabahki planını bekliyor.']],
      next: 'e4g' },

    e4g: { set: 'gazino', mood: 'disko', on: ['selin', 'anne', 'sevim', 'anneanne'], lines: [
      [N, 'Kendi telefonunu da sepete koyuyorsun ve sepeti barın arkasına, Necla Abla’nın papağansız kafesinin altına saklıyorsun. Selin parmaklarıyla sana küçük bir kalp yapıyor. Telefonsuz kalan elin gece boyunca cebine üç kez boşuna gidiyor; hayalet uzuv sendromu.', 'sepet_ben'],
      [N, 'Telefonunu cebinde tutuyorsun; kimse görmüyor, ama cebin ağır. Her titreşimde içinde bir şey kıpırdıyor. Selin bir kez cebine bakıyor ve hiçbir şey demiyor. Selin her şeyi görür, ama bu gece görmezden gelmeyi seçiyor.', 'sepet_gizli'],
      [N, 'Sepeti anneannene veriyorsun. Anneannen köşedeki koltukta, mavi tarağı saçında, sepeti dizine koyup üstüne kolunu yerleştiriyor: “Telefonu okuyamam ama tutarım.” Bunu yalnızca sen anlıyorsun ve gülüyorsun; anneannen de gülüyor.', 'sepet_anneanne'],
      [N, 'Necla Abla ilk şarkıyı söylüyor: eski bir gazino şarkısı, kalın, titrek, güzel bir sesle. On iki bilezik her nakaratta şıkırdıyor, ritim bölümü onlar. Selin bu gece ilk kez rahatlıyor; omuzları kulaklarından aşağı iniyor.'],
      [N, 'Şarkının ortasında Necla Abla mikrofonu Selin’e uzatıyor. Selin geri çekiliyor, Necla Abla bırakmıyor. Selin yanlış notadan, yanlış yerden, kıpkırmızı bir satır söylüyor ve herkes alkışlıyor. Sonra mikrofonu iki eliyle tutup bir satır daha söylüyor; bu sefer doğru notadan.'],
      [N, 'Defne sahnenin kenarında Arda’nın gönderdiği bir plağı elinde çeviriyor. Arda bu gece gelemedi, kadınlar gecesi; ama kapağın içine bir not koymuş: “Üç kez.” Defne notu sana gösterip gülüyor.'],
      [N, 'Sonra annen ile Sevim Hanım, kimse istemeden, birlikte sahneye çıkıyor ve düet seçiyorlar. Annen birinci kıtayı, Sevim Hanım ikinciyi söylüyor; nakaratta birbirlerine bakıp gülüyorlar. Bir hafta önce biri öbürüne kraliçe demişti; bu gece aynı mikrofonu paylaşıyorlar.'],
      [N, 'Ve sahnenin yanında bir ses masası var: başında Ege, kulaklığın bir tarafı kulağında, öbürü boşta. Düğmelere dokunuyor; annesinin sesini biraz kısıyor, annenin sesini biraz açıyor, sonra ikisini eşitliyor. Dünür diplomasisi, ses mühendisliğiyle.'],
      [N, 'Ege’yi kimse çağırmadı, ama geldi; kadınlar gecesinin tek erkeği, sahne ışığının dışında, gölgede. Selin onu görünce bir an duruyor, sonra başını sallıyor; Ege de başını sallıyor. Bu iki baş sallamanın arasında bir şey var ve sen henüz ne olduğunu bilmiyorsun.'],
      [N, 'Sevim Hanım sahnede oğlunu görünce mikrofonu bir an indiriyor. Sonra yeniden kaldırıp nakarata devam ediyor, bu kez daha yüksek. Ege annesinin sesini biraz daha açıyor. Bir oğul annesinin sesini açıyor; bu gece barışma böyle oluyor.'],
      [N, 'Gece ilerliyor ve Gizem bir oyun öneriyor: doğruluk mu cesaret mi. Herkes yuvarlak bir masanın etrafında. Annen cesaret seçip Necla Abla’nın bileziklerinden birini takıyor ve sahnede bir tur dönüyor. Sevim Hanım doğruluk seçip ilk aşkının bir otobüs şoförü olduğunu itiraf ediyor.'],
      [N, 'Sıra sana geliyor, ama soru sorma sırası. Şişe Selin’i gösteriyor; Selin “Doğruluk” diyor, çünkü Selin asla cesaret seçmez. Herkes sana bakıyor, Selin de. Ne soracaksın?']],
      ipucu: 'Ablanın bir sırrı var; bunu biliyorsun. Bu gece ona bir soru sorabilirsin: doğrudan, yumuşak ya da kendine dönen. Hangi soruyu sorarsan, cevabı o kadar yakın olur.',
      choices: [
        { t: '“Kimseye söylemediğin en büyük sırrın ne?”', to: 'e5g', set: 'dc_sir', toast: 'Selin’in gülüşü bir an dondu.' },
        { t: '“Onur’u ilk ne zaman sevdin?”', to: 'e5g', set: 'dc_onur', guven: { selin: +1 }, toast: 'Selin kızardı. Gizem çığlık attı.' },
        { t: '“Sen bana bir soru sor. Doğruluk.”', to: 'e5g', set: 'dc_sen', toast: 'Selin şişeyi tuttu. Uzun uzun baktı.' }] },

    e5g: { set: 'gazino', mood: 'disko', on: ['selin', 'alaz', 'ege'], lines: [
      [N, '“Kimseye söylemediğin en büyük sırrın ne?” Selin’in gülüşü bir an donuyor; gözleri ses masasına, Ege’ye kayıp geri geliyor. “Ben” diyor, “yedi yaşındayken senin oyuncak ayını balkondan attım. Kayboldu dedim. Ben attım.” Herkes gülüyor, sen de. Ama Selin’in gözleri gülmüyor.', 'dc_sir'],
      [N, '“Onur’u ilk ne zaman sevdin?” Selin kızarıyor, Gizem çığlık atıyor. “Kedi tırmaladığında” diyor Selin. “Yüzüğü kedinin altından çekerken. Onur aksırdı ve özür diledi. Kediden. Bir kediden özür dileyen bir adam. O an.” Kimse gülmüyor, herkes “Ahh” diyor. Annen gözünü siliyor.', 'dc_onur'],
      [N, '“Sen bana bir soru sor.” Selin şişeyi tutup sana uzun uzun bakıyor, sonra soruyor: “Ege mi, Alaz mı?” Masa susuyor; annen bile. Ses masasında Ege’nin eli bir düğmenin üstünde donuyor. Sen cevap vermeden Gizem “Cesaret!” diye bağırıp seni sahneye itiyor; cevap havada kalıyor.', 'dc_sen'],
      [N, 'Gazinonun arka kapısı aralanıyor; önce bir baş, sonra bir makine, sonra Alaz’ın tamamı beliriyor. Sevim Hanım gizlice el sallıyor. Alaz parmaklarının ucunda, bir kiliseye girer gibi içeri süzülüyor; makinesini sırtına çevirmiş. “Çekmiyorum” diye fısıldıyor. “Söz. Bakıyorum sadece.”'],
      [N, 'Selin Alaz’ı görüyor; on dördüncü maddenin sahibi, on dördüncü maddenin konusuna bakıyor. Sonra sana. Sonra omuz silkiyor: “Bu gece madde yok. Tablo kapalı.” Selin’in tablosunun kapandığı ilk gece; tarihe not düşülsün.'],
      [N, 'Alaz bara yaslanıp Necla Abla’dan bir bardak su istiyor. Necla Abla sormadan içine bir dilim limon atıyor; Alaz limona bakıp gülüyor: “Annem gibisiniz.” Necla Abla bileziklerini şıkırdatıyor: “Herkesin annesiyim burada.”'],
      [N, 'Selin ile Alaz bir an göz göze geliyor. Selin iki parmağıyla önce kendi gözlerini, sonra Alaz’ı gösteriyor: seni izliyorum. Alaz ellerini teslim olur gibi kaldırıyor ve Gizem kahkahayı patlatıyor.'],
      [N, 'Kafede Alaz’a “Sana bakıyordum” demiştin. Alaz şimdi kalabalığın arasından sana bakıyor ve dudakları yine kıpırdıyor: bir, iki.', 'cevap_alaz'],
      [N, 'Terzinin aynasında Alaz ikinizin flaşsız bir karesini çekmişti. Şimdi gazinonun aynalı duvarında yine yan yanasınız; Alaz aynaya bakıyor, sonra hızla başka yere, suçüstü yakalanmış gibi.', 'ayna_alaz'],
      [N, 'Necla Abla mikrofona yavaş bir şarkının adını söylüyor ve kadınlar çift çift dansa kalkıyor: annen ile Sevim Hanım, Gizem ile Defne, anneannen ile Necla Abla. Selin ayakta, tek başına gülüyor. Alaz bir sütunun yanında, makinesi hâlâ sırtında.'],
      [N, 'Alaz sana doğru bir adım atıyor, sonra bir adım daha, sonra duruyor. Elini uzatmıyor; ama elleri yanlarında, açık ve bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı makinesini sırtına çevirdi. Ona yaklaşmak, makinesini geri vermek ya da uzak durmak; hepsi bir kare kadar küçük, hepsi bir kare kadar kalıcı.',
      choices: [
        { t: 'Elini tut. Dans et.', to: 'e6', set: 'v_alaz_dans', guven: { alaz: +1 }, toast: 'Alaz iki kez ayağına bastı. Özür dilemedi.' },
        { t: 'Makinesini çevir: “Bu geceyi kimse çekmezse kimse hatırlamaz. Çek.”', to: 'e6', set: 'v_alaz_foto', guven: { alaz: +1, selin: -1 }, toast: 'Alaz’ın ilk karesi: Selin, gülerken.' },
        { t: 'Gülümse ve Selin’in yanına git', to: 'e6', set: 'v_alaz_kac', guven: { selin: +1 }, toast: 'Alaz elini cebine soktu.' }] },

    e3k: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'anneanne'], lines: [
      [N, 'Cumartesi akşamı sekiz, Kuzguncuk’ta anneannenin bahçesi. Erik ağacının dallarına Arda’nın odasındaki ip ışıkları asılmış; Arda dün kendisi getirip asmış, Defne de merdiveni tutmuş. Kovadaki kuş yuvası ışıkların arasında bir yıldız gibi parlıyor.'],
      [N, 'Bahçe masasında yine bayram örtüsü, yine kahve lekesi. Üstünde anneannenin börekleri, annenin dolmaları, Sevim Hanım’ın getirdiği ve kimsenin adını telaffuz edemediği bir kutu Fransız tatlısı. Bir de babanın fırınından bir tepsi, kırk tane susamlı minik çörek.'],
      [N, 'Sakin bir gece senin fikrin; yalnızca kadınlar. Selin bahçe kapısından girip ışıklara, masaya, kovaya bakınca gözleri doluyor. “Ev daha satılmadı” diyor. “Satılmadan bir gece.” Sana sarılıyor; uzun uzun.', 'veda_sakin'],
      [N, 'Bahçe kapısının yanındaki taburede sabahki hasır sepet duruyor: Selin’in şartı. Üstündeki kâğıtta “Burası telefonsuz bölge. Yanlış mesaj yok. İhlal eden erik toplar.” yazıyor. Ağaçta erik yok, daha çiçekten yeni çıkmış; ceza, tam bir Selin cezası.'],
      [N, 'Kadınlar sırayla telefonlarını bırakıyor. Annen bırakıyor; Sevim Hanım bırakıyor ve çubuğunu kapının yanına bir şemsiye gibi dayıyor. Gizem telefonunu iki kez öpüp bırakıyor. Defne de bırakıyor; annen davet etmiş.'],
      [N, 'Anneannenin telefonu yok, ama Turgut Dayı’dan ödünç aldığı telefonu sepete koyuyor: “Turgut’unki. Bu gece onun da telefonu dinlensin.” Avukat aramaları da dinlensin.'],
      [N, 'Selin telefonunu en son koyuyor, sepetin kapağını kapatıp sana uzatıyor: “Organizatör.” Sepet senin elinde: yirmi üç telefon, sabahki planını bekliyor.']],
      next: 'e4k' },

    e4k: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'sevim', 'anneanne'], lines: [
      [N, 'Kendi telefonunu da koyuyorsun ve sepeti alt kata, sandığın yanına taşıyorsun. Sandığın kapağı hâlâ açık, mavi defter içeride. Sepeti yanına bırakıp çıkıyorsun: bir sırrın yanında yirmi üç sır.', 'sepet_ben'],
      [N, 'Telefonunu cebinde tutuyorsun; kimse görmüyor, ama cebin ağır. Her titreşimde içinde bir şey kıpırdıyor. Selin bir kez cebine bakıyor ve hiçbir şey demiyor. Selin her şeyi görür, ama bu gece görmezden gelmeyi seçiyor.', 'sepet_gizli'],
      [N, 'Sepeti anneannene veriyorsun; anneannen dizine koyup üstüne kolunu yerleştiriyor: “Telefonu okuyamam ama tutarım.” Bunu yalnızca sen anlıyorsun ve gülüyorsun; anneannen de gülüyor.', 'sepet_anneanne'],
      [N, 'Gece ilerliyor; kadınlar erik ağacının altında, minderlerin üstünde. Gizem eski bir radyo getirmiş, bir kanalda eski şarkılar çalıyor. Annen ile Sevim Hanım radyoya birlikte eşlik ediyor; bir hafta önce biri öbürüne kraliçe demişti, bu gece aynı nakaratı söylüyorlar.'],
      [N, 'Sevim Hanım ilk aşkını anlatıyor: bir otobüs şoförü. Annen ilk aşkını anlatıyor: Fethi Bey’in albümündeki adamdan önce, bir mahalle bakkalının oğlu. Anneannen ise yalnızca “Deden” diyor. “İlki de sonu da.”'],
      [N, 'Defne bir minderin üstünde Arda’nın verdiği plağı elinde çeviriyor. Pikap yok, dinleyemiyor; ama kapağın içinde bir not var: “Üç kez.” Defne notu sana gösterip gülüyor. Arda bu gece gelemedi; kadınlar gecesi, erkek kardeşler kapı dışarı.'],
      [N, 'Annen kalkıp erik ağacının gövdesine, kovaya, çiviye dokunuyor. “Babam bu çiviyi ben doğduğum gün çakmış” diyor. “Bana salıncak asacakmış. Asmadı. Kova astı.” Herkes gülüyor; annen önce gülmüyor, sonra gülüyor.'],
      [N, 'Bahçe duvarının üstünden bir ses geliyor: kötü akort edilmiş bir gitar. Duvarın öbür yanında, yokuşta, kucağında anneannenin bodrumdan çıkardığı, dededen kalma eski bir gitarla Ege oturuyor. Anneannen gülüyor: “Ben verdim. Biri çalsın diye.”'],
      [N, 'Ege duvarın arkasında kalıyor, içeri girmiyor, sadece çalıyor; akort kötü ama notalar doğru. Selin bir an durup duvara bakıyor, Ege de duvarın üstünden ona bakıyor. Bu iki bakışın arasında bir şey var ve sen henüz ne olduğunu bilmiyorsun.'],
      [N, 'Gizem bir oyun öneriyor: doğruluk mu cesaret mi. Minderlerin ortasında boş bir gazoz şişesi dönüyor. Annen cesaret seçip erik ağacına ikinci dala kadar tırmanıyor; Defne doğruluk seçip Arda’ya kalorifer borusundan âşık olduğunu itiraf ediyor.'],
      [N, 'Şişe dönüyor ve soru sorma sırası sana geliyor. Şişe Selin’i gösteriyor; Selin “Doğruluk” diyor, çünkü Selin asla cesaret seçmez. Herkes sana bakıyor, duvarın arkasında gitar susuyor. Ne soracaksın?']],
      ipucu: 'Ablanın bir sırrı var; bunu biliyorsun. Bu gece ona bir soru sorabilirsin: doğrudan, yumuşak ya da kendine dönen. Hangi soruyu sorarsan, cevabı o kadar yakın olur.',
      choices: [
        { t: '“Kimseye söylemediğin en büyük sırrın ne?”', to: 'e5k', set: 'dc_sir', toast: 'Selin’in gülüşü bir an dondu.' },
        { t: '“Onur’u ilk ne zaman sevdin?”', to: 'e5k', set: 'dc_onur', guven: { selin: +1 }, toast: 'Selin kızardı. Gizem çığlık attı.' },
        { t: '“Sen bana bir soru sor. Doğruluk.”', to: 'e5k', set: 'dc_sen', toast: 'Selin şişeyi tuttu. Uzun uzun baktı.' }] },

    e5k: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'alaz'], lines: [
      [N, '“Kimseye söylemediğin en büyük sırrın ne?” Selin’in gülüşü bir an donuyor; gözleri gitarın sustuğu duvara kayıp geri geliyor. “Ben” diyor, “yedi yaşındayken senin oyuncak ayını balkondan attım. Kayboldu dedim.” Herkes gülüyor. Ama Selin’in gözleri gülmüyor.', 'dc_sir'],
      [N, '“Onur’u ilk ne zaman sevdin?” Selin kızarıyor: “Kedi tırmaladığında. Yüzüğü kedinin altından çekerken. Onur aksırdı ve kediden özür diledi.” Anneannen “Kediden özür dileyen adamdan zarar gelmez” diye hükmediyor. Herkes gülüyor; annen gözünü siliyor.', 'dc_onur'],
      [N, '“Sen bana bir soru sor.” Selin şişeyi tutup soruyor: “Ege mi, Alaz mı?” Bahçe susuyor; duvarın arkasında gitarın bir teli kendi kendine titriyor. Sen cevap vermeden anneannen bağırıyor: “Erik! Ağaçta bir erik gördüm! Biri toplasın!” Ağaçta erik yok, ama herkes ağaca bakıyor. Cevap havada kalıyor; anneannenin kurtarma operasyonu başarılı.', 'dc_sen'],
      [N, 'Bahçe kapısı gıcırdıyor; önce bir baş, sonra bir makine uzanıyor: Alaz. Sevim Hanım gizlice el sallıyor. Alaz parmaklarının ucunda içeri giriyor, makinesi sırtında: “Çekmiyorum. Söz. Bakıyorum sadece. Kova için geldim.”'],
      [N, 'Selin Alaz’ı görüyor, sonra sana bakıyor, sonra omuz silkiyor: “Bu gece madde yok. Tablo kapalı.” Selin’in tablosunun kapandığı ilk gece; tarihe not düşülsün.'],
      [N, 'Alaz kovanın yanına çömelip içindeki yuvaya bakıyor; yuvada üç küçük, benekli yumurta var. Söz verdiği için makinesini kaldırmıyor, sadece bakıyor. Sonra sana dönüp “Üç” diyor. “Üçü saydım bu sefer.”'],
      [N, 'Kafede Alaz’a “Sana bakıyordum” demiştin. Alaz şimdi ip ışıklarının arasından sana bakıyor ve dudakları yine kıpırdıyor: bir, iki.', 'cevap_alaz'],
      [N, 'Terzinin aynasında ikinizin flaşsız bir karesini çekmişti. Şimdi kovanın parlak tenekesinde yansımanız var; eğri, küçük, yan yana. Alaz tenekeye bakıyor, sonra hızla başka yere, suçüstü yakalanmış gibi.', 'ayna_alaz'],
      [N, 'Gizem radyoyu açıyor, yavaş bir şarkı çalıyor. Kadınlar erik ağacının etrafında, minderlerin arasında çift çift sallanıyor: annen ile Sevim Hanım, Gizem ile Defne, anneannen de tek başına, gözleri kapalı, dedenle. Alaz kovanın yanında, makinesi sırtında.'],
      [N, 'Duvarın arkasından gitar yeniden başlıyor; radyonun şarkısını yakalamaya çalışıyor ama hep iki ölçü geriden geliyor. Ege yakalayamıyor, vazgeçmiyor. Anneannen gözlerini açmadan “Zafer de böyle çalardı” diyor. “Hep iki ölçü geriden. Ben beklerdim.”'],
      [N, 'Alaz sana doğru bir adım atıyor, sonra bir adım daha, sonra duruyor. Elini uzatmıyor; ama elleri yanlarında, açık ve bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı makinesini sırtına çevirdi. Ona yaklaşmak, makinesini geri vermek ya da uzak durmak; hepsi bir kare kadar küçük, hepsi bir kare kadar kalıcı.',
      choices: [
        { t: 'Elini tut. Dans et.', to: 'e6', set: 'v_alaz_dans', guven: { alaz: +1 }, toast: 'Alaz iki kez ayağına bastı. Özür dilemedi.' },
        { t: 'Makinesini çevir: “Bu geceyi kimse çekmezse kimse hatırlamaz. Çek.”', to: 'e6', set: 'v_alaz_foto', guven: { alaz: +1, selin: -1 }, toast: 'Alaz’ın ilk karesi: Selin, gülerken.' },
        { t: 'Gülümse ve Selin’in yanına git', to: 'e6', set: 'v_alaz_kac', guven: { selin: +1 }, toast: 'Alaz elini cebine soktu.' }] },

    e6: { set: 'iskele', mood: 'gece', on: ['ege', 'selin'], lines: [
      [N, 'Alaz’ın elini tutuyorsun ve dans ediyorsunuz. Alaz iki kez ayağına basıyor ve özür dilemiyor; üçüncüde sen onun ayağına basıyorsun ve ikiniz birden gülmeye başlıyorsunuz. “Rize’de horon öğrettiler” diyor. “Yavaşı öğretmediler.” Şarkı bitiyor; elini bırakmıyor. Sonra bırakıyor.', 'v_alaz_dans'],
      [N, 'Makinesini çeviriyorsun: “Çek.” Alaz bir an tereddüt ediyor, sonra makineyi kaldırıp ilk kareyi çekiyor: Selin, gülerken, başı geride. Flaş patlıyor ve Selin sana dönüp “Sen!” diyor. Kızgın değil, gözleri parlıyor. Ama madde de orada duruyor; tablo kapalı olsa bile.', 'v_alaz_foto'],
      [N, 'Gülümseyip Selin’in yanına gidiyorsun; Alaz elini cebine sokuyor. Selin seni koluna alıyor ve sallanmaya başlıyorsunuz. Omzunun üstünden Alaz’a, sonra sana bakıyor: “Madde yoktu bu gece.” “Biliyorum” diyorsun. Selin bir şey demiyor, ama kolunu daha sıkı tutuyor.', 'v_alaz_kac'],
      [N, 'Gece yarısına doğru kalabalık dağılıyor. Annen ile Sevim Hanım aynı taksiyi paylaşıyor, Gizem bir yerlerde kaybolmuş. Herkes sepetten telefonunu alıyor ve ekranına bakıp donuyor: yüz kırk iki bildirim. Telefonsuz bir gecenin faturası.'],
      [N, 'Necla Abla bilezikleriyle kapıyı kilitliyor, neon tabela sönüyor, papağansız kafesteki saksı karanlıkta kalıyor. Gazinonun arkasından basamaklar denize iniyor.', '!veda_sakin'],
      [N, 'Anneannen sedire çekiliyor; ip ışıkları erik ağacında yanık kalıyor. Kovadaki kuş bir kez uyanıp ötüyor, sonra yine susuyor. Herkes yokuştan aşağı, iskeleye iniyor.', 'veda_sakin'],
      [N, 'Gecenin sonunda herkes suyun kıyısına iniyor; bu şehirde her gece bir iskelede biter. Fener yanıyor. Selin iskelenin ucunda, ayakkabıları elinde; Ege sahilde, kucağında bir gitar.'],
      [N, 'Gitar Necla Abla’nın; gazinonun duvarından indirilmiş, telleri kırk yıllık. Ege çıkarken ödünç istedi, Necla Abla da “Geri getir, kocamındı” deyip bileziklerini şıkırdattı.', '!veda_sakin'],
      [N, 'Gitar dedenin; anneannen bodrumdan çıkarıp verdi. Ege onu duvarın arkasından yokuşun dibine kadar, bir çocuk taşır gibi, kucağında taşıdı.', 'veda_sakin'],
      [N, 'Ege bir şarkı çalmaya başlıyor: Taraf B, dördüncü şarkı, ilk dans için seçtiğin şarkı. Selin onu ilk kez duyuyor ve durup dinliyor.', 'sarki_ege'],
      [N, 'Ege bir şarkı çalmaya başlıyor: yavaş, Karadeniz’den, kemençenin yerine gitarla. İlk dans için seçtiğin, Alaz’ın önerdiği şarkı. Ege onu sevmemişti; şimdi çalıyor ve kemençe bağırmıyor, anlatıyor.', 'sarki_alaz'],
      [N, 'Ege bir şarkı çalmaya başlıyor: Bir Bahar Akşamı, annenle babanın şarkısı, ilk dans için seçtiğin şarkı. Selin ilk notada donup kalıyor: “Bu annemlerin şarkısı. Bunu nereden biliyorsun?” Ege sana bakıyor.', 'sarki_aile'],
      [N, 'Ege çalarken gözlerini kapatmıyor, Selin’e bakıyor; şarkının içinden, notaların arasından bir şey soruyor gibi. Selin başını sallamıyor, iki yana da sallamıyor; yalnızca dinliyor.'],
      [N, 'Selin Ege’ye, Ege Selin’e bakıyor ve şarkı devam ediyor. Selin’in elindeki ayakkabılardan biri iskelenin tahtasına düşüyor; Selin almıyor. Ne yapacaksın?']],
      ipucu: 'Bir şarkı iki kişiyi aynı anda bir yere götürüyor; ama aynı yere değil. Ona katılmak, aradaki bakışı izlemek ya da uzaklaşmak: her biri, bu gecenin son mesajını nasıl okuyacağını değiştirir.',
      choices: [
        { t: 'Ege’nin yanına otur, şarkıya eşlik et', to: 'e7', set: 'v_ege_sarki', guven: { ege: +1 }, toast: 'Ege bir an çalmayı unuttu.' },
        { t: 'Selin’in düşen ayakkabısını al, yanına git', to: 'e7', set: 'v_ege_selin', guven: { selin: +1 }, toast: 'Selin ayakkabıyı almadı. Elini tuttu.' },
        { t: 'İkisini bırak, iskelenin öbür ucuna yürü', to: 'e7', set: 'v_ege_disari', toast: 'Şarkı arkanda devam etti.' }] },

    e7: { tel: { ad: 'Selin', tur: 'dm' }, set: 'iskele', mood: 'gece', on: ['selin'], lines: [
      [N, 'Ege’nin yanına oturup şarkıya eşlik ediyorsun. Sözleri yedi yıl önceki gibi biliyorsun, yanlış yerde nefes alıyorsun ve Ege bir an çalmayı unutuyor, sonra devam ediyor. Bir kıta boyunca ikiniz birlikte söylüyorsunuz. Selin iskelenin ucunda, sırtı size dönük, dinliyor.', 'v_ege_sarki'],
      [N, 'Selin’in ayakkabısını alıp yanına gidiyorsun. Selin ayakkabıyı almıyor, elini tutuyor, sımsıkı, ve şarkı bitene kadar bırakmıyor. Sonra “Bu şarkıyı bir daha duymak istemiyorum” diyor, sonra “Hayır, istiyorum,” sonra da hiçbir şey demiyor.', 'v_ege_selin'],
      [N, 'İkisini bırakıp iskelenin öbür ucuna yürüyorsun; şarkı arkanda devam ediyor. Fenerin altında durup suya bakıyorsun. Arkanda iki kişi bir şarkının içinde, sen bir şarkının dışındasın. Bu ailenin içinde ilk kez kendini dışarıda hissediyorsun.', 'v_ege_disari'],
      [N, 'Gece bir, herkes dağılmış. Taksiye mi biniyorsun, yokuşu mu yürüyorsun, sonra hatırlamayacaksın. Telefon elinde; sepetten aldığın ya da hiç sepete girmemiş olan telefon. Ekranında yüz kırk iki bildirim var.'],
      [N, 'Gece biri on yedi geçe ekranın yanıyor; Selin’den bir bildirim. Önizleme kilit ekranında iki satır olarak beliriyor, sonra kesiliyor:'],
      [N, '“Gizem, ona söylemem lazım. Yedi yıldır o mektup bende. Ege’nin mektubu. Açmadım bile. Kutunun içinde, eski odamda. Düğünden önce vermezsem ben bu düğüne...”'],
      [N, 'Önizleme orada bitiyor. Kilidi açmak için parmağını koyuyorsun, açılıyor, Selin’le sohbetine giriyorsun. Mesajın olduğu yerde gri, eğik bir satır duruyor: “Bu mesaj silindi.”'],
      [N, 'Selin, bu ailede mesajı herkesten silmeyi bilen tek kişi. Ama kilit ekranının önizlemesinden silemedi; bu gece teknoloji bile Selin’in tablosuna uymuyor.'],
      [N, 'İskelede Ege mektubu elden verdiğini söylemişti, sen de kime verdiğini sormamıştın. Şimdi cevap ekranında, silinmiş bir satırın arkasında saklanıyor.', 'ege_sen_gittin'],
      [N, 'Doğruluk mu cesaret mi oyununda ona en büyük sırrını sormuştun ve oyuncak ayı demişti; gözleri gülmüyordu. Şimdi biliyorsun ki o ayı değildi.', 'dc_sir'],
      [N, 'Bir dakika sonra Selin yazıyor; normal, sakin, tablo gibi: “Yanlışlıkla bir şey attım, sildim. Önemli değil. İyi geceler. Teşekkürler bu gece için. En güzel vedaydı.” Sonra bir kalp, sonra “çevrimiçi” yazısı kayboluyor.'],
      [N, 'Selin bu gece telefonunu sepete en son koymuş, herkes ekranına bakarken de ilk o almıştı. Sepetin söküğünden bir parmak geçerdi; sepet sendeydi, ama Selin’in telefonu belki hiç sepete girmedi. Selin kendi kuralını çiğnedi. Selin kural çiğnemez; bu gece çiğnedi.', 'sepet_ben'],
      [N, 'Cebindeki telefon bütün gece titremişti; kuralı sen çiğnemiştin. Meğer çiğneyen tek kişi sen değilmişsin. Selin de telefonunu bir yerde, bir an için, sepetin dışında tutmuş.', 'sepet_gizli'],
      [N, 'Anneannen sepeti bütün gece dizinde tutmuştu. Bir ara Selin gelip “Anneanne, bir saniye” deyip kendi telefonunu almıştı. Anneannen kimin aldığını göremedi ama sesini tanıdı. Gece sonunda sana “Selin bir kere aldı. Kimseye söyleme” dedi.', 'sepet_anneanne'],
      [N, 'Yedi yıl önceki o geceyi hatırlıyorsun, Ege’nin gidişinden önceki akşamı. Selin kapını tıklatmış, “Uyuyor musun?” demişti; sen uyuyor gibi yapmıştın. Selin kapıda bir süre durup gitmişti. O gece elinde bir şey var mıydı? Hatırlamıyorsun, ama hatırlamak için her şeyini verirsin.'],
      [N, 'Ertesi sabah Selin sana kahvaltı hazırlamıştı; hayatında sana tek bir kez kahvaltı hazırladı, o sabah. Yumurtayı fazla pişirmişti, sen yememiştin. Ege’nin uçağı on birdeydi.'],
      [N, 'Yedi yıl, bir mektup, açılmamış, bir kutunun içinde, eski odasında. Selin’in eski odası şimdi senin odanın yanındaki boş oda; içinde koliler, eski bir koşu bandı ve üst rafta kimsenin dokunmadığı kutular var. Ne yapacaksın?']],
      ipucu: 'Bir sır silinmeye çalışıldı ama sana ulaştı. Onu ablanın kendisine götürebilir, şimdilik içinde tutabilir ya da asıl sahibine taşıyabilirsin. Hangisi olursa, gelecek haftalarda bir kutu açılacak.',
      choices: [
        { t: 'Selin’e yaz: “Gördüm. Önizlemede. Konuşalım.”', to: 'e8', set: 'mektup_sor', guven: { selin: +1 }, toast: 'Selin çevrimiçi oldu. Yazmadı.' },
        { t: 'Hiçbir şey yazma. Bir kalp at. Bekle.', to: 'e8', set: 'mektup_sus', toast: 'Kalbin yanında iki mavi tik.' },
        { t: 'Ege’ye yaz: “Yedi yıl önce o mektubu kime verdin?”', to: 'e8', set: 'mektup_ege', guven: { ege: +1, selin: -1 }, toast: 'Ege “yazıyor”. Uzun süre.' }] },

    e8: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, '“Gördüm. Önizlemede. Konuşalım.” Selin çevrimiçi oluyor ve on dakika boyunca hiçbir şey yazmadan çevrimiçi kalıyor. Sonra tek kelime: “Yarın.” Sonra bir kelime daha: “Lütfen.” Sonra çevrimdışı.', 'mektup_sor'],
      [N, 'Bir kalp atıyorsun ve hiçbir şey yazmıyorsun. Kalbin yanında iki mavi tik beliriyor, Selin gördü; senin kalbinin altına bir kalp de o atıyor. Bu bir anlaşma mı, bir yalvarma mı, bilmiyorsun. İki kalp, tek bir sır.', 'mektup_sus'],
      [N, 'Ege’ye yazıyorsun: “Yedi yıl önce o mektubu kime verdin?” Ege uzun süre “yazıyor”; silip yeniden yazıyor. Sonra tek satır geliyor: “Selin’e. Sana vermesi için. Bir gün önce. O da söz verdi. Neden soruyorsun?” Ardından bir satır daha: “Vermedi, değil mi?”', 'mektup_ege'],
      [N, 'Uyuyamıyorsun. Sabaha karşı dörde doğru evden çıkıyorsun; sokaklar boş ve ayakların seni yine oraya götürüyor: Karaca Fırını. Kepenk yarıda, içeride ışık, içeride sesler.'],
      [N, 'Kaldırımlar ıslak; gece yağmur yağmış ve sen fark etmemişsin. Bir apartmanın girişine gazeteler bırakılıyor, içinde uyuyan bir yolcuyla bir taksi yavaşça geçiyor. Şehrin bu saati kimsenin değil; belki biraz fırıncıların.'],
      [N, 'Telefon cebinde ağır. Silinmiş satırı bir kez daha açıyorsun: gri, eğik. Bu ay bu ailede herkes bir mesajı silmeye çalıştı ve kimse başaramadı; Selin başardı. Ama başardığı için en çok o yakalandı.'],
      [N, 'İçeride baban ve yanında Kemal Bey; ikisi un çuvallarının üstüne oturmuş, ellerinde ince belli çay bardakları. Rıza Usta aralarında bir tepsi simitle duruyor. Kemal Bey şapkasını dizine koymuş, baban bıyığını sıvazlıyor ve ikisi gülüyor. On iki yıllık savaş, bir tepsi simitle bitmiş.', 'oy_kemal'],
      [N, 'İçeride baban ve Rıza Usta var; Rıza Usta tabureye oturmuş, baban hamurun başında. Kapının önünde bir paket un ve üstünde bir not: “Yarı fiyatına değil. Bedava. Bu seferlik. K.” Baban notu tezgâhın üstüne, dedenin önlüğünün yanına iliştirmiş.', '!oy_kemal'],
      [N, 'Fırının önündeki kaldırımda, makinesi kucağında biri oturuyor: Alaz. Işığı izliyor ama çekmiyor. Seni görünce yerinden kalkmıyor. “Burası güzel” diyor. “Burası her sabah güzel.”', 'alaz_firin_davet'],
      [N, 'Baban seni görünce kapıyı açıp “Gel” diyor, elleri unlu. “Uyuyamadın” diyor; soru değil. “Ben de uyuyamazdım senin yaşında. Hamur gibiydim, hep oturuyordum.” Gülüp sana bir önlük uzatıyor.'],
      [N, 'Tezgâhta babanın kırmızı rakamlı defteri açık duruyor. En alttaki satır hâlâ orada: “Selin’in salon kaporası. Dokunma.” Baban dokunmamış; satırın yanına küçük bir tik atmış. Ödendi, iki ay önce.'],
      [N, 'Telefon cebinde, ekranında silinmiş bir satır. Mahallenin üstünde gökyüzü maviden griye dönüyor, uzaktan bir ezan başlıyor; sabah oluyor. Ne yapacaksın?']],
      ipucu: 'Sabahın ilk saati. Bir önlük, bir abla, bir de kendi sessizliğin. Sabahı kiminle geçirirsen, o kişi bu sırrın ağırlığını seninle taşıyacak.',
      choices: [
        { t: 'Önlüğü bağla. Hamura gir.', to: 'e9', set: 'sabah_firin', toast: 'Rıza Usta hamuru sana doğru itti.' },
        { t: 'Babana teşekkür et, Selin’in evine yürü', to: 'e9', set: 'sabah_selin', guven: { selin: +1 }, toast: 'Baban bir simit sarıp eline verdi. “Ablana.”' },
        { t: 'Sahile in. Yalnız kal.', to: 'e9', set: 'sabah_yalniz', toast: 'Martılar bile susuyordu.' }] },

    e9: { tel: { ad: 'Karacalar Resmi 👨‍👩‍👧‍👦', tur: 'grup' }, set: 'sokak', mood: 'safak', on: [], son: true, lines: [
      [N, 'Önlüğü bağlıyorsun ve Rıza Usta hamuru sana doğru itiyor. Yoğuruyorsun; sırrı da hamurla birlikte katlayıp açıyorsun. Hamur oturmuyor. Rıza Usta “Aklın başka yerde ama elin burada” diyor. “Bu iyi. Hamur ikisini de sever.”', 'sabah_firin'],
      [N, 'Alaz kaldırımdan kalkıp kapıda duruyor, içeri girmiyor. Makineyi kaldırıp un bulutunun içinde, turuncu ışıkta senin ellerini çekiyor; yalnızca ellerini. “Bu kareyi kimseye vermeyeceğim” diyor. “Sana bile.”', 'alaz_firin_davet'],
      [N, 'Selin’in evine yürüyorsun; Onur’la düğünden sonra taşınacakları ev, ama Selin şimdiden koliler arasında orada uyuyor. Kapıyı çalmıyorsun. Babanın simidini kapının koluna asıp yanına bir not bırakıyorsun: “Yarın.” Altını, tabii ki, üç kez çiziyorsun.', 'sabah_selin'],
      [N, 'Sahile inip Moda’nın taşlarına oturuyorsun. Su sakin, martılar bile susuyor. Telefonu çıkarıp silinmiş satıra bakıyorsun: bir mektup, yedi yıl, bir kutu, bir abla, bir eski aşk. Hepsi bir ekranda, gri ve eğik.', 'sabah_yalniz'],
      [N, 'Bir balıkçı oltasını atarken sana bakmadan “Erken kalkmışsın” diyor. “Ya da hiç yatmamışsın.” Cevap vermiyorsun; balıkçı da beklemiyor. Balıkçılar cevap beklemeyi balıktan öğrenmiştir.', 'sabah_yalniz'],
      [N, 'Telefonun titriyor: Karacalar Resmi, annen, sabah altı. Bir dakika on saniyelik bir sesli mesaj; annenin sesi hem heyecanlı hem korkmuş.'],
      [N, 'Annen sabah altıda asla sesli mesaj atmaz; altıda cam siler, çay koyar, radyoyu açar. Bu evde sabah altıda gelen sesli mesaj bir yangın alarmıdır.'],
      ['anne', 'Herkese günaydın. Bir haber vermem lazım. Selin’in düğün salonu aradı. Gece yarısı. Salonun sahibi... salonu kapatmış. İflas. Kapora... kapora gitmiş. Babanın fırındaki defterinde yazan kapora. Kimse panik yapmasın. Ben yapıyorum. Siz yapmayın.'],
      [N, 'Mesajın altı bir süre boş kalıyor. Sonra Selin tek satır yazıyor: “Panik yok.” Bu kez altını çizmiyor. Bir dakika sonra sana, özelden yazıyor: “Yarın değil. Bugün. Benim eski odama gel. Bir kutu var. Sana göstermem gereken.”'],
      [N, 'Yetmiş altı gün kaldı; salon yok, kapora yok, ama bir kutu ve bir mektup var. Güneş Kadıköy’ün çatılarının üstünden yükselirken bu ailede herkes aynı şeyi düşünüyor: bir düğün bir salonda mı yapılır, yoksa insanların içinde mi?']],
      gelecek: 'Salon battı, kapora gitti; Selin’in eski odasında bir kutu açılmayı bekliyor. Ama önce bir sesli mesaj: bu sefer yanlış gruba mesajı atan sensin.' }
  }
};
