import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 5: "Bekârlığa Veda"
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
    e0: { tel: { ad: 'Karaca ve Aydın Düğün 💍', tur: 'grup' }, set: 'sokak', mood: 'gece', bolum: 'Bölüm 5 · Bekârlığa Veda', on: [], lines: [
      [N, 'Gece on biri yirmi geçe, apartmanın basamağında oturuyorsun ve telefonunda iki mesaj yan yana duruyor. Biri bir annenin yalvarışı. Öbürü bir iskelenin adresi.'],
      [N, 'Sevim Hanım’ın mesajının altında yirmi iki kişilik bir sessizlik var. Kimse yazmıyor. Selin yazıp siliyor. Onur yazıp siliyor. Annen bir kalp atıyor; sonra kalbi geri alıyor. Bu ailede kalpler bile emin değil bu gece.'],
      [N, 'Ege’nin mesajı tek satır. “Sen bilen tek kişisin.” Sana basamakta, sokak lambasının altında söyledi. Bir gün önce. Bir gün bir sırrın ömrü için ne kadar kısa.'],
      [N, 'Dün gece ona “Kal” demiştin. Ege gülümseyip gitmişti. Şimdi kaldığı yerden yazıyor: bir iskeleden, tek başına, annesi bütün aileye açıklama yaparken.', 'ege_kal'],
      [N, 'Dün gece ona “Neden bana söylüyorsun?” diye sormuştun. Cevabı “Sen kimseye söylemezsin” olmuştu. Şimdi herkes biliyor ve sen hâlâ kimseye söylemedin. Ege bunu biliyor mu?', 'ege_neden'],
      [N, 'Dün gece ona “Onur’a söyle” demiştin. Ege söyleyemeden annesi zarfı açtı. Bazen bir sırrı söylemeye karar verdiğin gece sır kendi ağzını açar.', 'ege_onur'],
      [N, 'Son otobüs on bir buçukta. On dakika var. Durak iki sokak ötede. Arda merdivenin başında, telefonu elinde, sana bakmadan bekliyor. Yukarıdan, açık bir pencereden, Defne’nin plağı çalıyor; bu sefer daha hızlı bir şarkı.'],
      [N, 'Alaz’ın mesajı hâlâ okunmamış duruyor. Bildirim önizlemesinde yalnızca ilk kelimeleri görünüyor: “Yarın sabah dörtte...” Gerisini görmek için açman gerek. Açmıyorsun.'],
      [N, 'Sokak lambası bir kez yanıp sönüyor. Bir kedi karşı kaldırımdan geçiyor; Paşa değil, başka bir kedi, kayıp ilanı olmayan. Telefonun yine titriyor. Sevim Hanım, özelden: “Ege seninle mi? Lütfen söyle.” Ne yapacaksın?']],
      ipucu: 'Bir anne oğlunu arıyor, oğul seni çağırıyor. Hangisine cevap verirsen, bu gece iki ailenin arasında bir köprü ya da bir duvar olacaksın.',
      choices: [
        { t: 'Kalk. Son otobüse koş. Kuzguncuk’a git.', to: 'e1', set: 'iskele_git', guven: { ege: +1 }, toast: 'Otobüsün kapısı arkandan kapandı.' },
        { t: 'Sevim Hanım’a yaz: “Kuzguncuk iskelesinde. Ben de geliyorum.”', to: 'e1b', set: 'sevime_yaz', guven: { selin: +1 }, toast: 'Sevim Hanım üç saniyede “Seni alıyorum” yazdı.' },
        { t: 'Ege’ye yaz: “Gelemem. Ama annene sen söyle. Bu gece.”', to: 'e1c', set: 'ege_yaz', guven: { ege: -1 }, toast: 'Mesajın yanında iki mavi tik. Sonra hiçbir şey.' }] },

    e1: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Son otobüs boş. Şoför radyoda bir maç dinliyor. Üsküdar’dan Kuzguncuk’a sahil yolu, karanlık su, karşı kıyının ışıkları. Camda kendi yüzün. Saçın dağınık, montun ters. Fark etmiyorsun.'],
      [N, 'Kuzguncuk iskelesi. Fener yanıyor. İskelenin ucunda, babaya oturmuş, biri. Kulaklığı boynunda. Bir elinde telefonu, ekranı kapalı. Öbür elinde bir simit. Bitmemiş.'],
      [N, 'Ege seni duyunca dönmüyor. Ayak seslerini tanıyor; yedi yıl önce de bu tahtaların üstünde tanımıştı. “Geldin” diyor. Soru değil. Ama sonu yine yukarı kalkıyor.'],
      [N, 'Yanına oturuyorsun. Ege simidi ikiye bölüp yarısını uzatıyor. Simit soğuk, susamları dökülmüş. Anneannenin yokuşundaki bakkaldan almış; bakkal kapatırken son simidi ona vermiş, bedava. “Yüzümden anlamış” diyor Ege.']],
      next: 'e1d' },

    e1d: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Arabadaki annesine bir kez bakıyor Ege. Sevim Hanım direksiyonun arkasında, ellerini dizine koymuş, kıpırdamadan bekliyor. Ege bakışını suya çeviriyor.', 'sevime_yaz'],
      ['ege', 'Annem yirmi iki kişiye yazdı. Ben bunu kırk yaşına kadar ona söylemeyecektim. Belki elli. Şimdi otuz bir kişi biliyor; grupta yirmi iki, ama Nurten Teyze’n dokuzuna daha iletmiş.'],
      [N, 'Ege gülüyor. Gülüşü suyun üstünde yankılanmıyor; su bu gece sessiz. Telefonunun ekranı yanıyor. “Anne arıyor.” Ege ekrana bakıp telefonu ters çeviriyor. Bu ailede, iki ailede, herkes telefonunu ters çeviriyor.'],
      ['ege', 'Eve gidersem annem ağlar. Babam bir şey demez, televizyonu açar. Onur gelir, “efendim” der, aksırır. Ben de bir çocuk gibi odama girerim. Otuz bir yaşında. Berlin’den çocuk odasına.'],
      [N, 'Ege ayaklarını iskelenin ucundan sallıyor. Ayakkabısının bağcığı çözülmüş. Bağlamıyor. Lisede de hiç bağlamazdı; sen bağlardın, teneffüslerde, sınıf penceresinin önünde.'],
      [N, 'Yokuşun yukarısında anneannenin evinin bir ışığı yanıyor. Alt kat. Bu saatte. Anneannen çarşamba kursunun ödevini yapıyor olmalı. A harfleri. Belki B’ye geçmiştir.', 'okuma_ders'],
      [N, 'Yokuşun yukarısında anneannenin evinin bir ışığı yanıyor. Bu saatte. Anneannen uyumaz; televizyonun karşısında dizi seyreder, dizinin sonunu kendi uydurur.', '!okuma_ders'],
      ['ege', 'Bir yer söyle bana. Bu gece. Bir yer. Annemin evi değil, Berlin değil, bu iskele değil. Üşüdüm.'],
      [N, 'Ege kulaklığını boynundan çıkarıp sana uzatıyor. “Tut” diyor. “Biraz.” Kulaklık sıcak. Boynunda bir saattir taşınmış. Kulak yastığındaki yarım kaset çıkartmasının kenarı biraz daha kalkmış. Parmağınla bastırıyorsun. Yapışmıyor.'],
      [N, 'Ege’nin elleri cebinde. Dizleri titriyor. Rüzgâr değil, yorgunluk. Üç haftadır bavulla yaşayan birinin titremesi. Nereye götüreceksin?']],
      ipucu: 'Bir gecelik bir yer bir ömürlük bir hatıradır. Onu annesine, anneanneye ya da abisine teslim etmek; her biri Ege’nin bu ailede nerede duracağını değiştirir.',
      choices: [
        { t: '“Annene. Birlikte gideceğiz. Ben kapıda olacağım.”', to: 'e2', set: 'ege_anne', guven: { selin: +1 }, toast: 'Ege ayakkabısının bağcığını bağladı.' },
        { t: '“Anneanneme. Yukarıda. Sedir boş.”', to: 'e2', set: 'ege_anneanne', guven: { ege: +1 }, toast: 'Yokuşun yukarısında bir perde aralandı.' },
        { t: 'Onur’u ara: “Kardeşin burada. Gel al.”', to: 'e2', set: 'ege_onur_ara', toast: 'Onur ilk çalışta açtı. Aksırarak.' }] },

    e1b: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Yedi dakika sonra apartmanın önüne beyaz, küçük, bir yanı ezik bir araba yanaşıyor. Sevim Hanım direksiyonda. Makyajı yok. Saçı dağınık. Telefonu çubuğunda değil, torpidoda, ekranı aşağı.'],
      [N, 'Arabaya biniyorsun. Arabanın içi lavanta ve eski bir dergi kokuyor. Arka koltukta iki kutu bayram çikolatası, açılmamış. Bayram ziyaretinden kalmış. Sevim Hanım bir şey söylemeden gaza basıyor.'],
      ['sevim', 'Ben onu yayınlayınca neden kızar, bilirim. Ama ben yayınlamazsam unutur. Babası ameliyattayken ben yayın yaptım, o Berlin’den izledi, bana tek mesaj attı: anne, babamın elini tutan hemşire kim? Ben ona hemşirenin adını bulup gönderdim. Yayın olmasa, babasını hiç göremeyecekti.'],
      [N, 'Sevim Hanım ağlamıyor. Direksiyonu iki eliyle sıkıca tutuyor. Kırmızı ışıkta duruyor; ışık yeşile dönüyor; Sevim Hanım kıpırdamıyor. Arkadan kimse korna çalmıyor. Gece yarısı, boş bir sahil yolu.'],
      [N, 'Torpidodaki telefon titriyor. Sevim Hanım bakmıyor. Bir daha titriyor. Bakmıyor. “Takipçiler” diyor. “Merak ediyorlar. Bu gece onlara bir şey göstermeyeceğim. Bu gece benim.” Sonra ışık yine kırmızıya dönüyor ve Sevim Hanım nihayet gaza basıyor. Kırmızıda.'],
      ['sevim', 'Neden bana söylemedi? Ben onun annesiyim. Çubuğum var, telefonum var, yüz on dört takipçim var. Ama oğlum istifa etti ve bunu bir zarftan öğrendim.'],
      [N, 'Kuzguncuk iskelesine geliyorsunuz. Sevim Hanım arabayı kaldırımın üstüne park ediyor. Fener yanıyor. İskelenin ucunda biri oturuyor. Sevim Hanım arabadan inmiyor. Ellerini direksiyondan çekmiyor.'],
      ['sevim', 'Sen git. Ben buradan bakarım. Beni görürse kaçar. Sen git, ona ne istiyorsa onu söyle. Ben burada beklerim. Ne kadar sürerse.'],
      [N, 'İskelenin tahtalarında yürüyorsun. Ege seni duyuyor; dönüyor, arkana, kaldırımdaki arabaya bakıyor. Yüzünden bir şey geçiyor; bir kızgınlık, sonra bir teslimiyet. “Annemi sen mi getirdin?” diyor. Sesi sakin.'],
      [N, '“O beni getirdi” diyorsun. Ege gülüyor. Arabaya bakıyor. Sevim Hanım direksiyonun arkasında, elini kaldırıp sallıyor. Utangaç bir el. Yüz on dört takipçili bir annenin hiç görmediğin bir eli.']],
      next: 'e1d' },

    e1c: { set: 'sokak', mood: 'gece', on: ['arda'], lines: [
      [N, 'Mesajı gönderiyorsun. İki gri tik. Sonra iki mavi tik. Sonra hiçbir şey. Ege yazmıyor. Ege “yazıyor” bile değil. Yedi yıl önce senin attığın sessizlik şimdi senin ekranına geri dönüyor.'],
      [N, 'Arda merdivenden iniyor, yanına oturuyor. Telefonuna bakmıyor. “Yazdın mı?” diyor. Başını sallıyorsun. “Gelmeyeceğini mi?” Başını sallıyorsun. Arda bir şey söylemiyor. Bir süre sonra omzunu omzuna yaslıyor. Bir kardeş bir kardeşe bundan fazla bir şey söyleyemez.'],
      ['arda', 'Bilmen gereken bir şey var. Defne’nin babası Kemal Bey yarın sabah dörtte babamla fırında çay içecekmiş. Defne söyledi. İki baba. Bir çay. Ben bunu dünyanın sonu sanıyordum. Meğer başlangıçmış.', 'oy_kemal'],
      [N, 'Bir saat sonra telefonun titriyor. Ege değil. Onur. “Efendim, kardeşim eve geldi. Annemle konuştu. Annem ağladı. Ben de aksırdım. Kardeşim sizin söylediğinizi söyledi: annene bu gece söyle. Teşekkür ederim efendim.”'],
      [N, 'Altında bir mesaj daha, bir dakika sonra: “Kardeşim bir şey daha söyledi. ‘Gelmedi ama doğru söyledi.’ Ne demek istediğini bilmiyorum efendim. Siz bilirsiniz.”'],
      [N, 'Telefonu kapatıyorsun. Biliyorsun. Bu gece gitmedin. Ama gitmeyerek bir şey söyledin. Ege onu duydu. İskelede yalnız oturan biri, kendi ayağıyla eve dönmeye karar verdi. Bu, belki de doğru olandı. Belki de değil.'],
      [N, 'Arda kalkıp yukarı çıkıyor. Merdivenin başında, karanlıkta, kalorifer borusuna üç kez vuruyor. Yukarıdan, çok hafif, bir cevap: üç kez. Kemal Bey bu gece uyuyor. Ya da artık umursamıyor.'],
      [N, 'Günler geçiyor. Cumartesi geliyor. Bekârlığa veda. Telefonunda Ege’den hâlâ hiçbir şey yok. Ama sabah dokuzda bir dosya geliyor: bir ses dosyası, yedi dakika. Başlığı: “Veda gecesi için. Ege.” Bir karaoke listesi. Selin’in sevdiği şarkılar. Yanlış sırayla değil, doğru sırayla.']],
      next: 'e2' },

    e2: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Annesinin evine gidiyorsunuz. Sevim Hanım’ın evi Moda’da, sizin eve iki sokak. Kapıyı Sevim Hanım açıyor; makyajsız, sabahlıklı. Ege eşikte duruyor. Sevim Hanım hiçbir şey söylemeden oğluna sarılıyor. Telefonu elinde değil. Bu sarılmayı kimse yayınlamıyor.', 'ege_anne'],
      [N, 'Sen kapıda bekliyorsun, söz verdiğin gibi. Yarım saat. İçeriden bir televizyon sesi, sonra kapanıyor. Sonra Ege’nin babasının sesi, ilk kez duyduğun ses: “Oğlum, bir çay koyayım mı?” Sonra Onur’un aksırığı. Sonra kahkaha.', 'ege_anne'],
      [N, 'Anneannenin kapısını gece yarısı çalıyorsunuz. Anneannen sabahlıkla açıyor, gözlüğü alnında. Ege’yi görünce bir şey sormuyor. “Gel oğlum” diyor. “Sedir boş. Çarşaf temiz. Kolonya ister misin?” Ege’nin iki eline kolonya döküyor. Ege ağlamaya başlıyor. Neden ağladığını kimse sormuyor.', 'ege_anneanne'],
      [N, 'Anneannen mutfağa gidip ıhlamur koyuyor. Ege sedirde, dedenin çarşafının altında, dizlerini kucaklamış. Anneannen ıhlamuru ona uzatırken mavi defteri masanın köşesinden alıp çekmeceye koyuyor; hızlı, kimse görmesin diye. Ege görmüyor. Sen görüyorsun.', 'ege_anneanne'],
      [N, 'Onur on beş dakikada geliyor. Pijamasıyla. Üstünde bir mont, ayağında terlik. Kardeşini görünce hiçbir şey söylemeden yanına oturuyor ve bir mendil uzatıyor. Kendi burnu için değil. Ege’nin gözleri için.', 'ege_onur_ara'],
      ['onur', 'Kardeşim. Bana söyleseydin. Ben de sana kedi alerjimi yedi yaşında söyledim. Sıra sendeydi. Yedi yıldır sıra sendeydi.', 'ege_onur_ara'],
      [N, 'Ege ağlıyor mu gülüyor mu, iskelenin ışığında anlaşılmıyor. Onur kolunu kardeşinin omzuna atıyor. İki kardeş, bir iskele, bir pijama. Sen biraz geri çekiliyorsun. Bu kare senin değil.', 'ege_onur_ara'],
      [N, 'Gece Ege’den bir mesaj. Tek satır: “Teşekkür ederim. Cumartesi Selin’in vedasında müziği ben yaparım. Kimse bana sormadı ama ben yaparım.”'],
      [N, 'Cumartesi. Bekârlığa veda. Sabah dokuzda telefonun titriyor. Selin. “Hatırlatma: telefon yasak. Saat sekizde başlıyoruz. Organizatör sensin. Panik yok.” Altı çizili, üç kez. Selin’in el yazısı mesajlara da geçiyor.'],
      [N, 'Telefonunda bir mesaj daha var, sabah dörtten kalma. Alaz. “Fırının önündeyim. Işık çok güzel. Rıza Usta bana simit verdi, çay vermedi, Rizeli olduğumu duyunca. Baban gülüyor. Sen uyuyor musun?” Altında bir fotoğraf: fırının camı, turuncu, içeride babanın sırtı.', 'alaz_firin_davet'],
      [N, 'Telefonunda bir mesaj daha var. Alaz. “Ablan beni vedaya çağırmadı. On dördüncü madde. Ama Sevim Hanım çağırdı. Gizlice. Fotoğraf çekmeyeceğim. Söz. Sadece bakacağım.”', '!alaz_firin_davet'],
      [N, 'Öğlene doğru Selin bir hasır sepet getiriyor kapına. İçi boş. Kulpuna bir kâğıt bağlanmış: “Burası telefonsuz bölge. Yanlış mesaj yok. İhlal eden şarkı söyler.” Selin sepeti eline tutuşturuyor. “Bu gece herkes telefonunu buraya koyacak. Sepet sende. Organizatör sensin.”'],
      [N, 'Sepet hafif. Akşam yirmi üç telefonla ağırlaşacak. Bir ailenin bütün sırları, iki ailenin bütün grupları. Sepetin hasırı bir yerinden sökülmüş; içinden bir parmak geçer. Selin bunu fark etmemiş. Selin her şeyi fark eder. Bugün etmemiş. Sepeti ne yapacaksın?']],
      ipucu: 'Bir sepet dolusu telefon bir sepet dolusu sırdır. Onu kimin koruyacağı, bu gece kimin hangi sırrını kaybedeceğini değiştirebilir.',
      choices: [
        { t: 'Kendi telefonunu da koyacaksın. Sepeti gece boyunca saklayacaksın.', to: 'e2r', set: 'sepet_ben', guven: { selin: +1 }, toast: 'Selin sana parmağıyla bir kalp yaptı.' },
        { t: 'Herkesinkini toplayacaksın. Kendininkini cebinde tutacaksın.', to: 'e2r', set: 'sepet_gizli', toast: 'Cebindeki telefon bir kez titredi. Duymadın gibi yaptın.' },
        { t: 'Sepeti anneanneye vereceksin: “Bu gece bekçi sensin.”', to: 'e2r', set: 'sepet_anneanne', toast: 'Anneannen sepeti dizine koydu, üstüne kolunu.' }] },

    e2r: { set: 'iskele', route: [['veda_sakin', 'e3k'], ['', 'e3g']] },

    e3g: { set: 'gazino', mood: 'disko', on: ['selin', 'anne', 'sevim'], lines: [
      [N, 'Cumartesi akşamı sekiz. Moda sahilinde eski bir gazino. Kadife perdeler, pembe neon, sahnede bir mikrofon ve bir karaoke ekranı. Avizenin yarısı yanıyor. Barın arkasında bir papağan kafesi; içinde papağan yok, bir saksı var.'],
      [N, 'Gazinonun sahibi Necla Abla, altmışlarında, kırmızı saçlı, kolunda on iki bilezik. Selin’in sınıf arkadaşının teyzesi. Gazino haftanın altı günü kapalı; bu gece yalnızca sizin için açık. Necla Abla’nın şartı: ilk şarkıyı o söyleyecek.'],
      [N, 'Karaoke senin fikrin. Selin şarkı söylemez. Bu yüzden. Selin kapıdan girince ekrandaki şarkı listesine bakıyor, sana dönüyor. “Nefret ediyorum” diyor. Gülüyor.', 'veda_karaoke'],
      [N, 'Sürpriz senin fikrin. Selin’in gözleri bağlı geldi; arabadan inerken Gizem’in koluna tutunuyordu. Gözlerini açınca neon tabelayı, karaoke ekranını, annesini ve Sevim Hanım’ı yan yana sahnede, ellerinde mikrofonla görüyor. “Hayır” diyor. “Hayır hayır hayır.” Gülüyor.', 'veda_surpriz'],
      [N, 'Kapının yanında, bir taburenin üstünde, sabah Selin’in getirdiği hasır sepet duruyor. Selin’in şartı. Herkes telefonunu sepete koyacak. Sepetin üstünde Selin’in el yazısıyla bir kâğıt: “Burası telefonsuz bölge. Yanlış mesaj yok. İhlal eden şarkı söyler.”'],
      [N, 'Kadınlar sırayla telefonlarını bırakıyor. Annen bırakıyor; bırakmadan önce son bir kez gruba bakıyor. Sevim Hanım bırakıyor; çubuğunu da. Gizem, Selin’in en yakın arkadaşı, telefonunu iki kez öpüp bırakıyor. Defne bırakıyor. Davetli. Annen davet etti; dün apartman toplantısından sonra.'],
      [N, 'Selin telefonunu sepete en son koyuyor. Sepetin kapağını kapatıp sana uzatıyor. “Organizatör” diyor. Sepet senin elinde. Yirmi üç telefon. Akşamın sabah yaptığın planını bekliyor.']],
      next: 'e4g' },

    e4g: { set: 'gazino', mood: 'disko', on: ['selin', 'anne', 'sevim', 'anneanne'], lines: [
      [N, 'Kendi telefonunu da sepete koyuyorsun. Sepeti barın arkasına, Necla Abla’nın papağansız kafesinin altına saklıyorsun. Selin parmaklarıyla sana küçük bir kalp yapıyor. Telefonsuz kalınca elin cebine boşuna gidiyor; üç kez.', 'sepet_ben'],
      [N, 'Telefonunu cebinde tutuyorsun. Kimse görmüyor. Ama cebin ağır. Her titreşimde içinden bir şey kıpırdıyor. Selin bir kez cebine bakıyor; bir şey demiyor. Selin her şeyi görür. Bu gece görmezden geliyor.', 'sepet_gizli'],
      [N, 'Sepeti anneannene veriyorsun. Anneannen köşedeki koltukta, mavi tarağı saçında. Sepeti dizine koyuyor, üstüne kolunu. “Telefonu okuyamam ama tutarım” diyor. Bunu yalnızca sen anlıyorsun. Gülüyorsun. Anneannen de.', 'sepet_anneanne'],
      [N, 'Necla Abla ilk şarkıyı söylüyor. Eski bir gazino şarkısı. Sesi kalın, titrek, güzel. On iki bileziği her nakaratta şıkırdıyor. Selin ilk kez bu gece rahatlıyor; omuzları iniyor.'],
      [N, 'Şarkının ortasında Necla Abla mikrofonu Selin’e uzatıyor. Selin geri çekiliyor. Necla Abla mikrofonu bırakmıyor. Selin bir satır söylüyor; yanlış notadan, yanlış yerden, kıpkırmızı. Herkes alkışlıyor. Selin mikrofonu iki eliyle tutup bir satır daha söylüyor. Doğru notadan.'],
      [N, 'Defne sahnenin kenarında, Arda’nın verdiği bir şeyi elinde çeviriyor: bir plak. Arda bu gece gelemedi; kadınlar gecesi. Ama Defne’ye bir plak göndermiş, kapağının içine bir not: “Üç kez.” Defne notu sana gösterip gülüyor.'],
      [N, 'Sonra annen ile Sevim Hanım sahneye çıkıyor. Birlikte. Kimse istemedi. İkisi bir şarkı seçiyor, düet. Annen birinci kıtayı söylüyor, Sevim Hanım ikinciyi. Nakaratta birbirlerine bakıp gülüyorlar. Bir hafta önce biri öbürüne kraliçe demişti. Bu gece ikisi aynı mikrofonu tutuyor.'],
      [N, 'Ve sahnenin yanında, bir masanın başında, bir ses masası. Ege. Kulaklığı bir kulağında, öbürü boşta. Ses düğmelerine dokunuyor. Annesinin sesini biraz kısıyor, annenin sesini biraz açıyor. Sonra ikisini eşitliyor.'],
      [N, 'Ege’yi kimse çağırmadı. Ama geldi. Kadınlar gecesinde tek erkek; ama sahnenin ışığının dışında, gölgede. Selin onu görünce bir an duruyor, sonra başını sallıyor. Ege de başını sallıyor. Bu iki baş sallama arasında bir şey var; sen henüz bilmiyorsun ne olduğunu.'],
      [N, 'Sevim Hanım sahnede oğlunu görünce mikrofonu indiriyor. Bir an. Sonra yeniden kaldırıp nakaratı söylemeye devam ediyor; bu sefer daha yüksek. Ege annesinin sesini biraz daha açıyor. Bir annenin sesini bir oğul açıyor. Bu gece barışma böyle oluyor.'],
      [N, 'Gece ilerliyor. Gizem bir oyun öneriyor: doğruluk mu cesaret mi. Herkes yuvarlak bir masada. Sıra dönüyor. Annen cesaret seçiyor ve Necla Abla’nın bileziklerinden birini takıp sahnede bir tur dönüyor. Sevim Hanım doğruluk seçiyor ve ilk aşkının bir otobüs şoförü olduğunu söylüyor.'],
      [N, 'Sıra sana geliyor. Ama sen sormuyorsun; soru sorma sırası sende. Şişe Selin’i gösteriyor. Selin “Doğruluk” diyor; çünkü Selin cesaret seçmez. Herkes sana bakıyor. Selin sana bakıyor. Ne soracaksın?']],
      ipucu: 'Ablanın bir sırrı var; bunu biliyorsun. Bu gece ona bir soru sorabilirsin: doğrudan, yumuşak ya da kendine dönen. Hangi soruyu sorarsan, cevabı o kadar yakın olur.',
      choices: [
        { t: '“Kimseye söylemediğin en büyük sırrın ne?”', to: 'e5g', set: 'dc_sir', toast: 'Selin’in gülüşü bir an dondu.' },
        { t: '“Onur’u ilk ne zaman sevdin?”', to: 'e5g', set: 'dc_onur', guven: { selin: +1 }, toast: 'Selin kızardı. Gizem çığlık attı.' },
        { t: '“Sen bana bir soru sor. Doğruluk.”', to: 'e5g', set: 'dc_sen', toast: 'Selin şişeyi tuttu. Uzun uzun baktı.' }] },

    e5g: { set: 'gazino', mood: 'disko', on: ['selin', 'alaz', 'ege'], lines: [
      [N, '“Kimseye söylemediğin en büyük sırrın ne?” Selin’in gülüşü bir an donuyor. Gözleri bir an ses masasına, Ege’ye kayıyor. Sonra geri geliyor. “Ben” diyor, “yedi yaşındayken senin oyuncak ayını balkondan attım. Kayboldu dedim. Ben attım.” Herkes gülüyor. Sen de gülüyorsun. Ama Selin’in gözleri gülmüyor.', 'dc_sir'],
      [N, '“Onur’u ilk ne zaman sevdin?” Selin kızarıyor. Gizem çığlık atıyor. Selin “Kedi tırmaladığında” diyor. “Yüzüğü kedinin altından çekerken. Onur aksırdı ve özür diledi. Kediden. Bir kediden özür dileyen bir adam. O an.” Kimse gülmüyor. Herkes “Ahh” diyor. Annen gözünü siliyor.', 'dc_onur'],
      [N, '“Sen bana bir soru sor.” Selin şişeyi tutuyor. Uzun uzun bakıyor. Sonra soruyor: “Ege mi, Alaz mı?” Masa susuyor. Annen bile. Ses masasında Ege’nin eli bir düğmenin üstünde duruyor. Sen cevap vermeden Gizem “Cesaret!” diye bağırıyor ve seni sahneye itiyor. Cevap havada kalıyor.', 'dc_sen'],
      [N, 'Gazinonun arka kapısı aralanıyor. Bir baş uzanıyor; sonra bir makine. Sonra Alaz’ın tamamı. Sevim Hanım ona el sallıyor, gizlice. Alaz parmaklarının ucunda içeri giriyor; sanki bir kilisedeymiş gibi. Makinesini sırtına çevirmiş. “Çekmiyorum” diye fısıldıyor sana. “Söz. Bakıyorum sadece.”'],
      [N, 'Selin Alaz’ı görüyor. On dördüncü maddenin sahibi on dördüncü maddenin konusuna bakıyor. Sonra sana. Sonra omuz silkiyor. “Bu gece madde yok” diyor. “Tablo kapalı.” Selin’in tablosunun kapandığı ilk gece.'],
      [N, 'Alaz bara yaslanıp Necla Abla’dan bir bardak su istiyor. Necla Abla suyun içine bir dilim limon atıyor; sormadan. Alaz limona bakıp gülüyor. “Annem gibisiniz” diyor. Necla Abla bileziklerini şıkırdatıp “Herkesin annesiyim burada” diyor.'],
      [N, 'Selin ile Alaz bir an göz göze geliyor. Selin elini havaya kaldırıp iki parmağıyla gözlerini, sonra Alaz’ı gösteriyor: Seni izliyorum. Alaz ellerini teslim olur gibi kaldırıyor. Gizem kahkahayı patlatıyor.'],
      [N, 'Kafede Alaz’a “Sana bakıyordum” demiştin. Alaz şimdi kalabalığın arasından sana bakıyor ve dudakları yine kıpırdıyor. Bir, iki.', 'cevap_alaz'],
      [N, 'Terzinin aynasında Alaz bir kare çekmişti; ikiniz, aynada, flaşsız. Şimdi gazinonun aynalı duvarında yine yan yanasınız. Alaz aynaya bakıyor, sonra hızla başka yere.', 'ayna_alaz'],
      [N, 'Necla Abla mikrofona bir şarkı adı söylüyor. Yavaş bir şarkı. Kadınlar çiftler hâlinde dans etmeye başlıyor: annen ile Sevim Hanım, Gizem ile Defne, anneannen ile Necla Abla. Selin ayakta, tek başına, gülerek. Alaz bir sütunun yanında, makinesini sırtına çevirmiş.'],
      [N, 'Alaz sana doğru bir adım atıyor. Bir adım daha. Sonra duruyor. Elini uzatmıyor. Ama elleri yanlarında, açık. Bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı makinesini sırtına çevirdi. Ona yaklaşmak, makinesini geri vermek ya da uzak durmak; hepsi bir kare kadar küçük, hepsi bir kare kadar kalıcı.',
      choices: [
        { t: 'Elini tut. Dans et.', to: 'e6', set: 'v_alaz_dans', guven: { alaz: +1 }, toast: 'Alaz iki kez ayağına bastı. Özür dilemedi.' },
        { t: 'Makinesini çevir: “Bu geceyi kimse çekmezse kimse hatırlamaz. Çek.”', to: 'e6', set: 'v_alaz_foto', guven: { alaz: +1, selin: -1 }, toast: 'Alaz’ın ilk karesi: Selin, gülerken.' },
        { t: 'Gülümse ve Selin’in yanına git', to: 'e6', set: 'v_alaz_kac', guven: { selin: +1 }, toast: 'Alaz elini cebine soktu.' }] },

    e3k: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'anneanne'], lines: [
      [N, 'Cumartesi akşamı sekiz. Kuzguncuk. Anneannenin bahçesi. Erik ağacının dallarına Arda’nın odasındaki ip ışıkları asılı; Arda dün getirip kendisi astı, Defne merdiveni tuttu. Kovanın içindeki kuş yuvası ışıkların arasında bir yıldız gibi.'],
      [N, 'Bahçe masasında yine bayram örtüsü, yine kahve lekesi. Masada anneannenin börekleri, annenin dolmaları, Sevim Hanım’ın getirdiği bir kutu Fransız tatlısı ki kimse adını söyleyemiyor. Bir de babanın fırınından, tek bir tepsi, kırk tane susamlı minik çörek.'],
      [N, 'Sakin bir gece senin fikrin. Yalnızca kadınlar. Selin bahçe kapısından girince ışıklara, masaya, kovaya bakıyor ve gözleri doluyor. “Ev daha satılmadı” diyor. “Satılmadan bir gece.” Sana sarılıyor. Uzun.', 'veda_sakin'],
      [N, 'Bahçe kapısının yanında, bir taburenin üstünde, sabah Selin’in getirdiği hasır sepet duruyor. Selin’in şartı. Herkes telefonunu sepete koyacak. Sepetin üstünde Selin’in el yazısıyla bir kâğıt: “Burası telefonsuz bölge. Yanlış mesaj yok. İhlal eden erik toplar.” Ağaçta erik yok; daha çiçekten yeni çıkmış.'],
      [N, 'Kadınlar sırayla telefonlarını bırakıyor. Annen bırakıyor. Sevim Hanım bırakıyor; çubuğunu da, kapının yanına, bir şemsiye gibi dayıyor. Gizem, Selin’in en yakın arkadaşı, telefonunu iki kez öpüp bırakıyor. Defne bırakıyor. Davetli. Annen davet etti.'],
      [N, 'Anneannenin telefonu yok; ama anneannen Turgut Dayı’dan ödünç aldığı telefonu sepete koyuyor. “Turgut’unki” diyor. “Bu gece onun da telefonu dinlensin.”'],
      [N, 'Selin telefonunu sepete en son koyuyor. Sepetin kapağını kapatıp sana uzatıyor. “Organizatör” diyor. Sepet senin elinde. Yirmi üç telefon. Akşamın sabah yaptığın planını bekliyor.']],
      next: 'e4k' },

    e4k: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'sevim', 'anneanne'], lines: [
      [N, 'Kendi telefonunu da koyuyorsun. Sepeti alt kata, sandığın yanına götürüyorsun. Sandığın kapağı hâlâ açık. Mavi defter içeride. Sepeti yanına bırakıp çıkıyorsun; bir sırrın yanına yirmi üç sır.', 'sepet_ben'],
      [N, 'Telefonunu cebinde tutuyorsun. Kimse görmüyor. Ama cebin ağır. Her titreşimde içinden bir şey kıpırdıyor. Selin bir kez cebine bakıyor; bir şey demiyor. Selin her şeyi görür. Bu gece görmezden geliyor.', 'sepet_gizli'],
      [N, 'Sepeti anneannene veriyorsun. Anneannen sepeti dizine koyuyor, üstüne kolunu. “Telefonu okuyamam ama tutarım” diyor. Bunu yalnızca sen anlıyorsun. Gülüyorsun. Anneannen de.', 'sepet_anneanne'],
      [N, 'Gece ilerliyor. Kadınlar erik ağacının altında, minderlerin üstünde. Gizem eski bir radyo getirmiş; bir kanalda eski şarkılar çalıyor. Annen ile Sevim Hanım radyoya eşlik ediyor. Birlikte. Bir hafta önce biri öbürüne kraliçe demişti. Bu gece aynı nakaratı söylüyorlar.'],
      [N, 'Sevim Hanım ilk aşkını anlatıyor: bir otobüs şoförü. Annen ilk aşkını anlatıyor: Fethi Bey’in albümündeki adam değil, ondan önce, bir mahalle bakkalının oğlu. Anneannen ilk aşkını anlatmıyor. “Deden” diyor sadece. “İlki de sonu da.”'],
      [N, 'Defne bir köşede minderin üstünde, Arda’nın verdiği bir plağı elinde çeviriyor. Pikap yok. Plağı dinleyemiyor. Ama kapağının içinde bir not var: “Üç kez.” Defne notu sana gösterip gülüyor. Arda bu gece gelemedi. Kadınlar gecesi.'],
      [N, 'Annen kalkıp erik ağacının gövdesine dokunuyor. Kovaya. Çiviye. “Babam bu çiviyi ben doğduğum gün çakmış” diyor. “Bana bir salıncak asacakmış. Asmadı. Kova astı.” Herkes gülüyor. Annen gülmüyor. Sonra gülüyor.'],
      [N, 'Bahçe duvarının üstünden bir ses geliyor. Bir gitar. Kötü akort edilmiş. Duvarın öbür yanında, yokuşta, biri oturuyor. Kadınlar gecesine davetsiz. Ege. Kucağında anneannenin bodrumdan çıkardığı dedenin eski gitarı. Anneannen gülüyor: “Ben verdim. Biri çalsın diye.”'],
      [N, 'Ege duvarın arkasında kalıyor. İçeri girmiyor. Sadece çalıyor. Ses buraya kadar geliyor; kötü akort, ama doğru notalar. Selin bir an duruyor, duvara bakıyor. Ege de duvarın üstünden bakıyor. Bu iki bakış arasında bir şey var; sen henüz bilmiyorsun ne olduğunu.'],
      [N, 'Gizem bir oyun öneriyor: doğruluk mu cesaret mi. Bir boş gazoz şişesi, minderlerin ortasında. Sıra dönüyor. Annen cesaret seçip erik ağacına tırmanıyor, ikinci dala kadar. Defne doğruluk seçip Arda’yı ilk kez kalorifer borusundan sevdiğini söylüyor.'],
      [N, 'Şişe dönüyor. Soru sorma sırası sende. Şişe Selin’i gösteriyor. Selin “Doğruluk” diyor; çünkü Selin cesaret seçmez. Herkes sana bakıyor. Duvarın arkasında gitar susuyor. Ne soracaksın?']],
      ipucu: 'Ablanın bir sırrı var; bunu biliyorsun. Bu gece ona bir soru sorabilirsin: doğrudan, yumuşak ya da kendine dönen. Hangi soruyu sorarsan, cevabı o kadar yakın olur.',
      choices: [
        { t: '“Kimseye söylemediğin en büyük sırrın ne?”', to: 'e5k', set: 'dc_sir', toast: 'Selin’in gülüşü bir an dondu.' },
        { t: '“Onur’u ilk ne zaman sevdin?”', to: 'e5k', set: 'dc_onur', guven: { selin: +1 }, toast: 'Selin kızardı. Gizem çığlık attı.' },
        { t: '“Sen bana bir soru sor. Doğruluk.”', to: 'e5k', set: 'dc_sen', toast: 'Selin şişeyi tuttu. Uzun uzun baktı.' }] },

    e5k: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'alaz'], lines: [
      [N, '“Kimseye söylemediğin en büyük sırrın ne?” Selin’in gülüşü bir an donuyor. Gözleri bir an duvara, gitarın sustuğu yere kayıyor. Sonra geri geliyor. “Ben” diyor, “yedi yaşındayken senin oyuncak ayını balkondan attım. Kayboldu dedim.” Herkes gülüyor. Ama Selin’in gözleri gülmüyor.', 'dc_sir'],
      [N, '“Onur’u ilk ne zaman sevdin?” Selin kızarıyor. “Kedi tırmaladığında” diyor. “Yüzüğü kedinin altından çekerken. Onur aksırdı ve kediden özür diledi.” Anneannen “Kediden özür dileyen adamdan zarar gelmez” diyor. Herkes gülüyor. Annen gözünü siliyor.', 'dc_onur'],
      [N, '“Sen bana bir soru sor.” Selin şişeyi tutuyor. Sonra soruyor: “Ege mi, Alaz mı?” Bahçe susuyor. Duvarın arkasında gitarın bir teli kendi kendine titriyor. Sen cevap vermeden anneannen “Erik!” diye bağırıyor. “Ağaçta bir erik gördüm! Biri toplasın!” Ağaçta erik yok. Herkes ağaca bakıyor. Cevap havada kalıyor.', 'dc_sen'],
      [N, 'Bahçe kapısı gıcırdıyor. Bir baş uzanıyor; sonra bir makine. Alaz. Sevim Hanım ona el sallıyor, gizlice. Alaz parmaklarının ucunda içeri giriyor. Makinesini sırtına çevirmiş. “Çekmiyorum” diye fısıldıyor sana. “Söz. Bakıyorum sadece. Kova için geldim.”'],
      [N, 'Selin Alaz’ı görüyor. Sonra sana. Sonra omuz silkiyor. “Bu gece madde yok” diyor. “Tablo kapalı.” Selin’in tablosunun kapandığı ilk gece.'],
      [N, 'Alaz kovanın yanına çömeliyor. İçindeki yuvaya bakıyor. Yuvada üç küçük, benekli yumurta var. Alaz makinesini kaldırmıyor; söz vermiş. Yalnızca bakıyor. Sonra sana dönüp “Üç” diyor. “Üçü saydım bu sefer.”'],
      [N, 'Kafede Alaz’a “Sana bakıyordum” demiştin. Alaz şimdi ip ışıklarının arasından sana bakıyor ve dudakları yine kıpırdıyor. Bir, iki.', 'cevap_alaz'],
      [N, 'Terzinin aynasında bir kare çekmişti; ikiniz, aynada, flaşsız. Şimdi kovanın parlak tenekesinde ikinizin yansıması, eğri, küçük, yan yana. Alaz tenekeye bakıyor, sonra hızla başka yere.', 'ayna_alaz'],
      [N, 'Gizem radyoyu açıyor. Yavaş bir şarkı. Kadınlar çiftler hâlinde, erik ağacının etrafında, minderlerin arasında sallanıyor: annen ile Sevim Hanım, Gizem ile Defne, anneannen tek başına, gözleri kapalı, dedesiyle. Alaz kovanın yanında, makinesini sırtına çevirmiş.'],
      [N, 'Duvarın arkasından gitar yeniden başlıyor; radyonun şarkısına uymaya çalışıyor, iki ölçü geriden. Ege radyoyu yakalamaya çalışıyor, yakalayamıyor, vazgeçmiyor. Anneannen gözlerini açmadan “Zafer de böyle çalardı” diyor. “Hep iki ölçü geriden. Ben beklerdim.”'],
      [N, 'Alaz sana doğru bir adım atıyor. Bir adım daha. Sonra duruyor. Elini uzatmıyor. Ama elleri yanlarında, açık. Bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı makinesini sırtına çevirdi. Ona yaklaşmak, makinesini geri vermek ya da uzak durmak; hepsi bir kare kadar küçük, hepsi bir kare kadar kalıcı.',
      choices: [
        { t: 'Elini tut. Dans et.', to: 'e6', set: 'v_alaz_dans', guven: { alaz: +1 }, toast: 'Alaz iki kez ayağına bastı. Özür dilemedi.' },
        { t: 'Makinesini çevir: “Bu geceyi kimse çekmezse kimse hatırlamaz. Çek.”', to: 'e6', set: 'v_alaz_foto', guven: { alaz: +1, selin: -1 }, toast: 'Alaz’ın ilk karesi: Selin, gülerken.' },
        { t: 'Gülümse ve Selin’in yanına git', to: 'e6', set: 'v_alaz_kac', guven: { selin: +1 }, toast: 'Alaz elini cebine soktu.' }] },

    e6: { set: 'iskele', mood: 'gece', on: ['ege', 'selin'], lines: [
      [N, 'Alaz’ın elini tutuyorsun. Dans ediyorsunuz. Alaz iki kez ayağına basıyor. Özür dilemiyor. Üçüncüde sen onun ayağına basıyorsun; o zaman ikiniz birden gülüyorsunuz. “Rize’de horon öğrettiler” diyor. “Yavaşı öğretmediler.” Şarkı bitiyor. Elini bırakmıyor. Sonra bırakıyor.', 'v_alaz_dans'],
      [N, 'Makinesini çeviriyorsun. “Çek” diyorsun. Alaz bir an tereddüt ediyor; sonra makineyi kaldırıp ilk kareyi çekiyor: Selin, gülerken, başı geride. Flaş patlıyor. Selin sana dönüp “Sen!” diyor. Kızgın değil. Gözleri parlıyor. Ama madde de orada; tablo kapalı olsa bile.', 'v_alaz_foto'],
      [N, 'Gülümsüyorsun ve Selin’in yanına gidiyorsun. Alaz elini cebine sokuyor. Selin seni koluna alıyor, sallanmaya başlıyorsunuz. Selin omzunun üstünden Alaz’a bakıyor, sonra sana. “Madde yoktu bu gece” diyor. “Biliyorum” diyorsun. Selin bir şey demiyor. Ama kolunu daha sıkı tutuyor.', 'v_alaz_kac'],
      [N, 'Gece yarısına doğru. Kalabalık dağılıyor. Annen ile Sevim Hanım bir taksiyi paylaşıyor. Gizem kaybolmuş. Herkes sepetten telefonunu alıyor. Herkes bir an ekranına bakıp donuyor; yüz kırk iki bildirim.'],
      [N, 'Necla Abla bilezikleriyle kapıyı kilitliyor. Neon tabela sönüyor. Papağansız kafesteki saksı karanlıkta kalıyor. Gazinonun arkasından basamaklar denize iniyor.', '!veda_sakin'],
      [N, 'Anneannen sedire çekiliyor. İp ışıkları erik ağacında yanık kalıyor. Kovanın içindeki kuş uyanıp bir kez ötüyor, sonra yine susuyor. Yokuştan aşağı, iskeleye iniliyor.', 'veda_sakin'],
      [N, 'İskele. Gecenin sonunda herkes suyun kıyısına iniyor; bu şehirde her gece bir iskelede biter. Fener yanıyor. Selin iskelenin ucunda, ayakkabıları elinde. Ege sahilde, kucağında bir gitar.'],
      [N, 'Gitar Necla Abla’nın; gazinonun duvarından indirilmiş, telleri kırk yıllık. Ege onu kapıdan çıkarken ödünç istedi. Necla Abla “Geri getir, kocamındı” dedi ve bilezikleri şıkırdadı.', '!veda_sakin'],
      [N, 'Gitar dedenin; anneannen bodrumdan çıkarıp verdi. Ege onu duvarın arkasından yokuşun dibine kadar taşıdı, çocuk taşır gibi.', 'veda_sakin'],
      [N, 'Ege bir şarkı çalmaya başlıyor. Taraf B. Dördüncü şarkı. İlk dans için seçtiğin şarkı. Selin ilk kez duyuyor. Durup dinliyor.', 'sarki_ege'],
      [N, 'Ege bir şarkı çalmaya başlıyor. Yavaş, Karadeniz’den, kemençenin yerine gitarla. İlk dans için seçtiğin şarkı; Alaz’ın önerisi. Ege onu sevmemişti. Şimdi çalıyor ve kemençe bağırmıyor, anlatıyor.', 'sarki_alaz'],
      [N, 'Ege bir şarkı çalmaya başlıyor. Bir Bahar Akşamı. Annenle babanın şarkısı. İlk dans için seçtiğin. Selin ilk notada donup kalıyor. “Bu annemlerin şarkısı” diyor. “Bunu nereden biliyorsun?” Ege sana bakıyor.', 'sarki_aile'],
      [N, 'Ege çalarken gözlerini kapatmıyor. Selin’e bakıyor. Bir şey soruyor gibi; şarkının içinden, notaların arasından. Selin başını sallamıyor. Başını iki yana da sallamıyor. Yalnızca dinliyor.'],
      [N, 'Selin Ege’ye bakıyor. Ege Selin’e bakıyor. Şarkı devam ediyor. Selin’in elindeki ayakkabılardan biri iskelenin tahtasına düşüyor. Selin almıyor. Ne yapacaksın?']],
      ipucu: 'Bir şarkı iki kişiyi aynı anda bir yere götürüyor; ama aynı yere değil. Ona katılmak, aradaki bakışı izlemek ya da uzaklaşmak: her biri, bu gecenin son mesajını nasıl okuyacağını değiştirir.',
      choices: [
        { t: 'Ege’nin yanına otur, şarkıya eşlik et', to: 'e7', set: 'v_ege_sarki', guven: { ege: +1 }, toast: 'Ege bir an çalmayı unuttu.' },
        { t: 'Selin’in düşen ayakkabısını al, yanına git', to: 'e7', set: 'v_ege_selin', guven: { selin: +1 }, toast: 'Selin ayakkabıyı almadı. Elini tuttu.' },
        { t: 'İkisini bırak, iskelenin öbür ucuna yürü', to: 'e7', set: 'v_ege_disari', toast: 'Şarkı arkanda devam etti.' }] },

    e7: { tel: { ad: 'Selin', tur: 'dm' }, set: 'iskele', mood: 'gece', on: ['selin'], lines: [
      [N, 'Ege’nin yanına oturuyorsun. Şarkıya eşlik ediyorsun; sözleri yedi yıl önceki gibi biliyorsun, yanlış yerde nefes alıyorsun, Ege bir an çalmayı unutuyor. Sonra devam ediyor. Bir kıta boyunca ikiniz birlikte söylüyorsunuz. Selin iskelenin ucunda, sırtını size dönmüş, dinliyor.', 'v_ege_sarki'],
      [N, 'Selin’in ayakkabısını alıp yanına gidiyorsun. Selin ayakkabıyı almıyor. Elini tutuyor. Sıkıca. Şarkı bitene kadar bırakmıyor. Şarkı bitince “Bu şarkıyı bir daha duymak istemiyorum” diyor. Sonra “Hayır, istiyorum” diyor. Sonra hiçbir şey demiyor.', 'v_ege_selin'],
      [N, 'İkisini bırakıp iskelenin öbür ucuna yürüyorsun. Şarkı arkanda devam ediyor. Fenerin altında durup suya bakıyorsun. Arkanda iki kişi bir şarkının içinde duruyor; sen bir şarkının dışında. Bu ailenin içinde ilk kez kendini dışarıda hissediyorsun.', 'v_ege_disari'],
      [N, 'Gece biri. Herkes dağılmış. Taksiye biniyorsun, ya da yokuşu yürüyorsun; hangisi olduğunu sonra hatırlamayacaksın. Telefonun elinde. Sepetten aldığın, ya da hiç sepete girmemiş. Ekranında yüz kırk iki bildirim.'],
      [N, 'Gece biri on yedi geçe ekranın yanıyor. Bir bildirim. Selin’den. Önizleme kilit ekranında beliriyor, iki satır, sonra kesiliyor:'],
      [N, '“Gizem, ona söylemem lazım. Yedi yıldır o mektup bende. Ege’nin mektubu. Açmadım bile. Kutunun içinde, eski odamda. Düğünden önce vermezsem ben bu düğüne...”'],
      [N, 'Önizleme orada bitiyor. Ekranın kilidini açmak için parmağını koyuyorsun. Açılıyor. Selin’le olan sohbete giriyorsun. Mesajın olduğu yerde gri, eğik bir satır: “Bu mesaj silindi.”'],
      [N, 'Selin. Bu ailede mesajı herkesten silmeyi bilen tek kişi. Ama kilit ekranının önizlemesinden silemedi. Teknoloji bile bu gece Selin’in tablosuna uymuyor.'],
      [N, 'İskelede Ege, mektubu elden verdiğini söylemişti. Kime verdiğini sormamıştın. Şimdi cevap ekranında, silinmiş bir satırın arkasında duruyor.', 'ege_sen_gittin'],
      [N, 'Doğruluk mu cesaret mi oyununda ona en büyük sırrını sormuştun. Oyuncak ayı demişti. Gözleri gülmüyordu. Şimdi biliyorsun ki ayı değildi.', 'dc_sir'],
      [N, 'Bir dakika sonra Selin yazıyor. Normal, sakin, tablo gibi: “Yanlışlıkla bir şey attım, sildim. Önemli değil. İyi geceler. Teşekkürler bu gece için. En güzel vedaydı.” Sonra bir kalp. Sonra çevrimiçi yazısı kayboluyor.'],
      [N, 'Selin bu gece telefonunu sepete en son koymuştu. Sepetten de ilk o almıştı; herkes ekranına bakarken. Sepetin söküğünden bir parmak geçerdi. Sepet sendeydi ama Selin’in telefonu belki hiç sepete girmedi. Selin kendi kuralını çiğnedi. Selin kuralları çiğnemez.', 'sepet_ben'],
      [N, 'Cebindeki telefon bütün gece titremişti. Sen kuralı çiğnemiştin. Meğer tek çiğneyen sen değilmişsin. Selin de telefonunu bir yerde, bir an için, sepetin dışında tutmuş.', 'sepet_gizli'],
      [N, 'Anneannen sepeti bütün gece dizinde tutmuştu. Bir ara Selin gelip “Anneanne, bir saniye” deyip kendi telefonunu almıştı. Anneannen göremedi kimin aldığını. Ama sesini tanıdı. Gece sonunda sana “Selin bir kere aldı” dedi. “Kimseye söyleme.”', 'sepet_anneanne'],
      [N, 'O gece hatırlıyorsun. Yedi yıl önce. Ege’nin gittiği gecenin bir önceki akşamı. Selin kapını tıklatmış, “Uyuyor musun?” demişti. Sen uyuyor gibi yapmıştın. Selin kapıda bir süre durmuş, sonra gitmişti. O gece Selin’in elinde bir şey var mıydı? Hatırlamıyorsun. Hatırlamak istiyorsun.'],
      [N, 'Ertesi sabah Selin sana kahvaltı hazırlamıştı. Selin hayatında sana bir kere kahvaltı hazırladı. O sabah. Yumurtayı fazla pişirmişti. Sen yememiştin. Ege’nin uçağı on birdeydi.'],
      [N, 'Yedi yıl. Bir mektup. Açılmamış. Kutunun içinde. Eski odasında. Selin’in eski odası şimdi senin odanın yanındaki boş oda; içinde koliler, eski bir koşu bandı, bir de üst rafta kimsenin dokunmadığı kutular. Ne yapacaksın?']],
      ipucu: 'Bir sır silinmeye çalışıldı ama sana ulaştı. Onu ablanın kendisine götürebilir, şimdilik içinde tutabilir ya da asıl sahibine taşıyabilirsin. Hangisi olursa, gelecek haftalarda bir kutu açılacak.',
      choices: [
        { t: 'Selin’e yaz: “Gördüm. Önizlemede. Konuşalım.”', to: 'e8', set: 'mektup_sor', guven: { selin: +1 }, toast: 'Selin çevrimiçi oldu. Yazmadı.' },
        { t: 'Hiçbir şey yazma. Bir kalp at. Bekle.', to: 'e8', set: 'mektup_sus', toast: 'Kalbin yanında iki mavi tik.' },
        { t: 'Ege’ye yaz: “Yedi yıl önce o mektubu kime verdin?”', to: 'e8', set: 'mektup_ege', guven: { ege: +1, selin: -1 }, toast: 'Ege “yazıyor”. Uzun süre.' }] },

    e8: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, '“Gördüm. Önizlemede. Konuşalım.” Selin çevrimiçi oluyor. Yazmıyor. On dakika boyunca çevrimiçi kalıyor ve hiçbir şey yazmıyor. Sonra tek kelime: “Yarın.” Sonra bir kelime daha: “Lütfen.” Sonra çevrimdışı.', 'mektup_sor'],
      [N, 'Bir kalp atıyorsun. Hiçbir şey yazmıyorsun. Kalbin yanında iki mavi tik. Selin gördü. Selin bir kalp daha atıyor; senin kalbinin altına. Bu bir anlaşma mı, bir yalvarma mı, bilmiyorsun. İki kalp, bir sır.', 'mektup_sus'],
      [N, 'Ege’ye yazıyorsun: “Yedi yıl önce o mektubu kime verdin?” Ege “yazıyor”. Uzun süre. Silip yeniden yazıyor. Sonra tek satır geliyor: “Selin’e. Sana vermesi için. Bir gün önce. O da söz verdi. Neden soruyorsun?” Sonra: “Vermedi, değil mi?”', 'mektup_ege'],
      [N, 'Uyuyamıyorsun. Sabaha karşı dörde doğru evden çıkıyorsun. Sokaklar boş. Ayakların seni yine oraya götürüyor. Karaca Fırını. Kepenk yarıda. İçeride ışık. İçeride sesler.'],
      [N, 'Kaldırımlar ıslak; gece yağmur yağmış, fark etmemişsin. Bir apartmanın girişinde gazeteci gazeteleri bırakıyor. Bir taksi yavaşça geçiyor, içinde uyuyan bir yolcu. Şehrin bu saati kimsenin değil. Belki fırıncıların.'],
      [N, 'Telefonun cebinde ağır. Silinmiş satırı bir kez daha açıp bakıyorsun. Gri, eğik. Bu ay bu ailede herkes bir mesajı silmeye çalıştı ve kimse başaramadı. Selin başardı. Ama başardığı için en çok o yakalandı.'],
      [N, 'İçeride baban. Yanında Kemal Bey. İkisi un çuvallarının üstüne oturmuş, ellerinde ince belli çay bardakları. Rıza Usta aralarında, bir tepsi simit. Kemal Bey şapkasını dizine koymuş. Baban bıyığını sıvazlıyor. İkisi gülüyor.', 'oy_kemal'],
      [N, 'İçeride baban ve Rıza Usta. Rıza Usta tabureye oturmuş, baban hamurun başında. Kapının önünde bir paket un, üstünde bir not: “Yarı fiyatına değil. Bedava. Bu seferlik. K.” Baban notu tezgâhın üstüne, dedenin önlüğünün yanına iliştirmiş.', '!oy_kemal'],
      [N, 'Fırının önündeki kaldırımda biri oturuyor. Makinesi kucağında. Alaz. Işık çekiyor; ama çekmiyor. Seni görünce yerinden kalkmıyor. “Burası güzel” diyor. “Burası her sabah güzel.”', 'alaz_firin_davet'],
      [N, 'Baban seni görüyor. Kapıyı açıp “Gel” diyor. Elleri unlu. “Uyuyamadın” diyor. Soru değil. “Ben de uyuyamazdım senin yaşında. Hamur gibiydim. Hep oturuyordum.” Gülüyor. Sana bir önlük uzatıyor.'],
      [N, 'Tezgâhın üstünde babanın kırmızı rakamlı defteri açık. En alttaki satır hâlâ orada: “Selin’in salon kaporası. Dokunma.” Baban dokunmamış. Satırın yanına küçük bir tik atmış. Ödendi. İki ay önce.'],
      [N, 'Telefonun cebinde. Ekranda silinmiş bir satır. Yukarıda, mahallenin üstünde, gökyüzü maviden griye dönüyor. Bir ezan başlıyor, uzaktan. Sabah. Ne yapacaksın?']],
      ipucu: 'Sabahın ilk saati. Bir önlük, bir abla, bir de kendi sessizliğin. Sabahı kiminle geçirirsen, o kişi bu sırrın ağırlığını seninle taşıyacak.',
      choices: [
        { t: 'Önlüğü bağla. Hamura gir.', to: 'e9', set: 'sabah_firin', toast: 'Rıza Usta hamuru sana doğru itti.' },
        { t: 'Babana teşekkür et, Selin’in evine yürü', to: 'e9', set: 'sabah_selin', guven: { selin: +1 }, toast: 'Baban bir simit sarıp eline verdi. “Ablana.”' },
        { t: 'Sahile in. Yalnız kal.', to: 'e9', set: 'sabah_yalniz', toast: 'Martılar bile susuyordu.' }] },

    e9: { tel: { ad: 'Karacalar Resmi 👨‍👩‍👧‍👦', tur: 'grup' }, set: 'sokak', mood: 'safak', on: [], son: true, lines: [
      [N, 'Önlüğü bağlıyorsun. Rıza Usta hamuru sana doğru itiyor. Yoğuruyorsun. Sırrı yoğuruyorsun; içine katıp katıp açıyorsun. Hamur oturmuyor. Rıza Usta “Aklın başka yerde ama elin burada” diyor. “Bu iyi. Hamur ikisini de sever.”', 'sabah_firin'],
      [N, 'Alaz kaldırımdan kalkıp kapıda duruyor. İçeri girmiyor. Makineyi kaldırıyor; un bulutunun içinde, turuncu ışıkta senin ellerini çekiyor. Yalnızca ellerini. “Bu kareyi kimseye vermeyeceğim” diyor. “Sana bile.”', 'alaz_firin_davet'],
      [N, 'Selin’in evine yürüyorsun. Selin ile Onur’un düğünden sonra taşınacakları ev, ama Selin şimdiden orada uyuyor; koliler arasında. Kapıyı çalmıyorsun. Babanın simidini kapının koluna asıyorsun. Bir de bir not: “Yarın.” Altını üç kez çiziyorsun.', 'sabah_selin'],
      [N, 'Sahile iniyorsun. Moda’nın taşlarına oturuyorsun. Su sakin. Martılar bile susuyor. Telefonunu çıkarıp silinmiş satıra bakıyorsun. Bir mektup, yedi yıl, bir kutu. Bir abla. Bir eski aşk. Hepsi bir ekranda, gri, eğik.', 'sabah_yalniz'],
      [N, 'Bir balıkçı oltasını atıyor, sana bakmadan “Erken kalkmışsın” diyor. “Ya da hiç yatmamışsın.” Cevap vermiyorsun. Balıkçı da beklemiyor.', 'sabah_yalniz'],
      [N, 'Telefonun titriyor. Karacalar Resmi. Annen. Sabah altı. Bir sesli mesaj, bir dakika on saniye. Annenin sesi heyecanlı ve korkmuş, ikisi birden.'],
      [N, 'Annen sabah altıda hiç sesli mesaj atmaz. Altıda annen cam siler, çay koyar, radyoyu açar. Altıda sesli mesaj, bu evde bir alarmdır.'],
      ['anne', 'Herkese günaydın. Bir haber vermem lazım. Selin’in düğün salonu aradı. Gece yarısı. Salonun sahibi... salonu kapatmış. İflas. Kapora... kapora gitmiş. Babanın fırındaki defterinde yazan kapora. Kimse panik yapmasın. Ben yapıyorum. Siz yapmayın.'],
      [N, 'Mesajın altında hiçbir şey yok. Sonra Selin yazıyor. Tek satır. “Panik yok.” Altını çizmiyor. Bir dakika sonra bir mesaj daha, Selin’den, bu sefer sana, özelden: “Yarın değil. Bugün. Benim eski odama gel. Bir kutu var. Sana göstermem gereken.”'],
      [N, 'Yetmiş altı gün. Bir salon yok. Bir kapora yok. Bir kutu var. Ve bir mektup. Güneş Kadıköy’ün çatılarının üstünden çıkıyor. Bu ailede herkes bu sabah aynı şeyi düşünüyor: bir düğün yerinde mi yapılır, yoksa insanların içinde mi?']],
      gelecek: 'Salon battı, kapora gitti; Selin’in eski odasında bir kutu açılmayı bekliyor. Ama önce bir sesli mesaj: bu sefer yanlış gruba mesajı atan sensin.' }
  }
};
