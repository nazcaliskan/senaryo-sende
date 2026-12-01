import { N } from '../_ortak.js';

// Barış Masası · Bölüm 3: "Sabah Ezanı"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Sezon 10 bölüme uzatıldı: bu bölüm artık `son: true` (c7) ile biter.
// Yapı: iskele, ezana kırk dakika (iki ailenin farları arasında adım) -> Rüstem silah çeker, Kadir Baba alır ->
//   iskeleden gazinoya dönüş (kimin arabası) -> mahzen (Nejat: Tahsin'in notu) -> salon, sahne: Cevdet'in perde karnişindeki
//   yuvası (tespih ve Leyla'nın küpesi) -> üst kat (Tahsin'in teklifi) -> salonun penceresi (Leyla) -> masa, ezan.
// Bölüm sonu (c7, son: true): tespih masada, Şahin "kim aldı?" derken Cevdet "Yangın!" diye bağırır; Eski Ambar yanıyor,
//   Tahsin "ben yakmadım" der, tarifede olmayan beyaz bir vapur iskeleden ayrılır. Hesap ertelenir.
// Eski final kararı (hesap / eksik / blof_yon) ve sonlar (e1-e6) 10. bölüme ("Ezan") taşındı; sonlar artık sonlar.js'te.
//
// Mekânlar: iskele, mahzen, gazino, gazino_ust. YENİ MEKÂN YOK. YENİ KARAKTER YOK (saniye 2. bölümden).
// Önceki bölümlerden okunan bayraklar: blofcu, cevdet_dost, cakmak_leylada, leyla_yakin1, imame_sende, golge_takip,
//   kefil_leyla / rustem_yaninda / yalniz, rustem_teklif / rustem_ret / rustem_oyun, kadire_rustem / yemin / leyla_savundu,
//   sozlesme_sende / sozlesme_leylada / sozlesme_yerinde, leyla_sarki / leyla_biliyor / leyla_geri, makas_acik / makas_leyla,
//   nejat_acti / nejat_blof / nejat_korundu, saniye_para; deliller: vestiyer_defteri, puro_makasi, ambar_sozlesmesi, nejat_borc.
// Ölçerler: kadir, sahin, leyla ('sahin>=3', 'leyla>=4', 'leyla>=3').

export const cast = {
  saniye: { ad: 'Vestiyerci Saniye', renk: 0x5a2a36, sac: 0xa8a29a, ek: ['topuz'] }
};


export const bolum3 = {
  start: 'c1',
  nodes: {
    // ---------- İskele, ezana kırk dakika ----------
    c1: { set: 'iskele', bolum: 'Bölüm 3 · Sabah Ezanı', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'rustem', 'tahsin'], lines: [
      [N, 'Ezana kırk dakika var. Bu kırk dakikada üç kişi yalan söyleyecek, bir kişi silah çekecek, bir kuş şarkı söyleyecek.'],
      [N, 'Ve sen, iki farın tam ortasında, hâlâ ilk adımını atmadın.'],
      [N, 'Işık gözlerini yakıyor. Farların arasında toz değil, deniz serpintisi uçuşuyor; ince, tuzlu, soğuk. İskelenin tahtaları ayaklarının altında hafifçe inliyor.'],
      [N, 'Kadir Baba solda, arabasının kapısının önünde. Paltosunun yakası kalkık, elleri ceplerinde. Rüstem onun bir adım önünde, kolunu yine dayısının önüne uzatmış.'],
      [N, 'Şahin Reis sağda. Paltosunu bu gece hiç çıkarmadı. Tahsin bir adım arkasında; gözlüğünün camları farların ışığında iki beyaz daire.'],
      [N, 'Leyla yanında. Omzu omzuna değiyor. Bir saat önce ambarın eşiğinde elini tutmuştu; elini hâlâ bırakmadı.'],
      [N, 'Ceketinin iç cebinde sözleşme. Kâğıdın köşesi göğsüne batıyor. Her nefeste.', 'sozlesme_sende'],
      [N, 'Leyla’nın paltosunun içinde sözleşme. Bir elini göğsüne bastırmış; sanki kalbini değil, kâğıdı tutuyor.', 'sozlesme_leylada'],
      [N, 'Sözleşme arkandaki ambarda, gaz lambasının yanında. Tuzak yerinde. Aklında her satırı, her imza, her eksik nokta.', 'sozlesme_yerinde'],
      [N, 'Rüstem’le sokakta el sıkışmıştın. Rüstem şimdi sana bakıyor ve hafifçe başını sallıyor. Anlaşma yerinde. Senin için de mi?', 'rustem_teklif'],
      [N, 'Rüstem’in elini havada bırakmıştın. Şimdi onun eli ceketinin içinde. Bir şey tutuyor; çıkarmıyor.', 'rustem_ret'],
      [N, 'Rüstem’e “düşüneyim” demiştin. Rüstem sana bakıyor ve bekliyor. Düşündüğün şeyi yüzünde arıyor.', 'rustem_oyun'],
      [N, 'Kadir Baba’ya Rüstem’in adını vermiştin. Kadir Baba şimdi yeğeninin sırtına bakıyor; uzun uzun, bir şey ölçer gibi.', 'kadire_rustem'],
      [N, 'Kadir Baba’ya yemin etmiştin. Gerisini ezanda görürsün demiştin. Ezan yaklaşıyor. Kadir Baba bekliyor.', 'yemin'],
      [N, 'Kadir Baba’nın karşısında Leyla’yı savunmuştun. Şimdi Leyla yanında. Kadir Baba ikinize birden bakıyor ve gözlerini kaçırmıyor.', 'leyla_savundu'],
      [N, 'Kefaletini Leyla üstlenmişti. Kefil, kefil olduğu kişiyi teslim edene kadar bırakmaz. Leyla seni teslim etmedi. Etmeyecek gibi duruyor.', 'kefil_leyla'],
      [N, 'Seninle yürüyen Rüstem’di; şimdi karşında, dayısının önünde duruyor. Bir saat önce kefilindi. Şimdi seni gösteren parmak onun.', 'rustem_yaninda'],
      [N, 'Seni uzaktan izleyen Şahin Reis’in adamı arabanın yanında. Sigarasını söndürmüş. Gördüğü her şeyi reisine anlattı. Ne gördü?', 'yalniz'],
      [N, 'Cebinde iki ceviz birbirine değiyor. Tık. Kadir Baba bu sesi duyamayacak kadar uzakta. Ama sanki duyuyor; elini paltosunun cebinden çıkarıyor.', 'yemin'],
      ['kadir', '{evlat}. Yanıma gel. Bir kere söyledim. İkinci kere söyletme.'],
      ['sahin', 'Leyla. Yanıma.'],
      ['leyla', 'Hayır baba.'],
      [N, 'İki kelime. Şahin Reis’in yüzünde bir şey kırılıyor, sonra yeniden taşa dönüyor. Leyla’nın eli elinin içinde titriyor ama çekilmiyor.'],
      [N, 'Leyla’nın parmakları parmaklarının arasında sıkılaşıyor. Babasına bakıyor, sonra sana. Yüzünde korku yok. Kararını vermiş birinin yorgunluğu var.'],
      [N, 'Rüstem dayısının kulağına bir şey fısıldıyor. Kadir Baba başını çevirmiyor. Fısıltı kulağına giriyor ve orada kalıyor; cevap çıkmıyor.'],
      [N, 'Yokuşun başındaki minarede ışık yanıyor. Müezzin ezana hazırlanıyor. Bir adım atman lazım. Hangi yöne?']],
      ipucu: 'Bu adım bir ailenin sana güvenini, öbür ailenin şüphesini artırır. Yerinde kalmak ise ikisini birden beklemeye alır; yanındaki kişi hariç.',
      choices: [
        { t: 'Leyla’nın elini bırak, Kadir Baba’ya yürü', to: 'c2', set: 'kadire_yurudu', guven: { kadir: +1, leyla: -1 } },
        { t: 'Leyla’yı babasına götür: “Kefilim kefaletini tamamladı.”', to: 'c2', set: 'sahine_yurudu', guven: { sahin: +1, kadir: -1 } },
        { t: 'Yerinde kal, Leyla’nın elini sık: “Kimse bir yere yürümüyor. Herkes masaya.”', to: 'c2', set: 'ortada_kaldi', guven: { leyla: +1 } }] },

    // ---------- İskele: silah ----------
    c2: { set: 'iskele', mood: 'gergin', on: ['kadir', 'rustem', 'sahin', 'leyla'], lines: [
      [N, 'Leyla’nın parmakları parmaklarının arasından kayıyor. Kadir Baba’nın yanına yürüyorsun. Kadir Baba elini omzuna koyuyor; ağır, sıcak. Arkanda Leyla’nın nefesini duymuyorsun artık.', 'kadire_yurudu'],
      [N, 'Leyla’yı babasının önüne kadar götürüyorsun. Şahin Reis kızının koluna giriyor. Leyla sana dönmüyor. Kadir Baba’nın cevizi avucunda bir kere dönüyor; sert, öfkeli.', 'sahine_yurudu'],
      [N, 'Yerinde kalıyorsun. Sesin iskelenin üstünde, iki farın arasında yankılanıyor. İki reis de kıpırdamıyor. Leyla’nın eli elinde ısınıyor.', 'ortada_kaldi'],
      [N, 'Ve Rüstem kıpırdıyor.'],
      [N, 'Eli ceketinin içinden çıkıyor. Elinde siyah, küçük bir tabanca. Namlusu yere bakıyor. Sonra yavaşça kalkıyor. Sana doğru.'],
      ['rustem', 'Kuzum. O kâğıdı ver. Sende olduğunu biliyorum. Ver, herkes evine gitsin.', 'sozlesme_sende'],
      ['rustem', 'Leyla Hanım. Paltonuzun içindekini verin. Kimse incinmesin. Ben kimseyi incitmek istemiyorum.', 'sozlesme_leylada'],
      ['rustem', 'Ambarda ne gördün kuzum? Ne aldın? Kimse kıpırdamasın; önce ben bakacağım.', 'sozlesme_yerinde'],
      [N, 'Şahin Reis’in adamları ellerini ceketlerine götürüyor. Kadir Baba’nın adamları da. İskelenin üstünde on iki el, on iki ceket, bir tabanca.'],
      [N, 'Leyla’nın nefesi kesiliyor. Elin kendiliğinden ona gidiyor; tutmuyorsun, yalnızca orada olduğunu biliyorsun.'],
      [N, 'Tahsin bir adım geri çekiliyor. Ağabeyinin arkasına. Kardeşinin elindeki silahı değil, kendi gözlüğünü düşünüyor gibi; camını parmağıyla itiyor.'],
      [N, 'Kadir Baba yürüyor. Yavaş. Acele etmeden. Rüstem’in namlusuyla senin arana giriyor. Göğsü namlunun ucunda.'],
      ['kadir', 'Bana mı doğrultuyorsun Rüstem? Yedi yaşındaydın, annen seni eşiğime bıraktı. Bu eli ben büyüttüm. Bu el bana kalkar mı?'],
      [N, 'Rüstem’in eli titriyor. Namlu bir aşağı bir yukarı. Gözleri dayısının yüzünde, sonra sende, sonra yeniden dayısında.'],
      ['rustem', 'Çekil dayı. Çekil. Sen bitmişsin. Herkes biliyor. Bir sen bilmiyorsun.'],
      [N, 'Bir el ateş. Ses iskelenin altında, suyun üstünde patlıyor, ambarın taş duvarlarına çarpıp geri dönüyor.'],
      [N, 'Kimse düşmüyor. Namlu son anda yana kaymış; kurşun denize gidiyor. Suyun üstünde küçük bir sıçrama. O kadar. Martılar havalanıyor.'],
      [N, 'Leyla’nın tırnakları kolunun içine batıyor. Acıtmıyor. Acıtsa bile fark etmeyeceksin.'],
      [N, 'Kadir Baba elini uzatıp tabancayı yeğeninin elinden alıyor. Bir oyuncağı bir çocuğun elinden alır gibi. Rüstem bırakıyor. Parmakları açılıyor, kendi kendine.'],
      ['kadir', 'Bu el benim elim. Benim elim bana kalkmaz. Kalkarsa ben keserim.'],
      [N, 'Kadir Baba tabancayı paltosunun cebine koyuyor. Rüstem bir adım geri çekiliyor. Bileğindeki saat farların ışığında parlıyor. Gözleri bir yere kaçmak ister gibi; her yer ışık.'],
      [N, 'Şahin Reis bir şey demiyor. Ama elini ceketinin içinden çıkarıp boş avucunu yukarı kaldırıyor; adamlarına, bir şey yapmayın diyor. Yirmi yılın düşmanı, karşısındakinin kendi evini temizlemesini bekliyor.'],
      [N, 'Denizden soğuk bir rüzgâr geliyor. Barut kokusu bir an burnuna doluyor, sonra yosunun kokusu onu yutuyor. Martılar bir tur atıp iskelenin direklerine geri konuyor. Sanki hiçbir şey olmamış.'],
      [N, 'Rüstem dizlerinin bağı çözülmüş gibi duruyor. Ama hâlâ ayakta. Hâlâ kaçabilir. Hâlâ konuşabilir. Ne yapacaksın?']],
      ipucu: 'Elinden silahı alınan bir adam ya susar ya her şeyi anlatır ya da bir daha deneyecek bir an bekler. Hangisini yapacağını, ona en yakın duranın sesi belirler.',
      choices: [
        { t: 'Rüstem’in üstüne yürü, bileğini kavra: “Saatin sende kalsın. Gerisini ver.”', to: 'c2b', set: 'rustemi_tuttu', guven: { kadir: +1 } },
        { t: 'Leyla’nın önüne geç, onu arkana al', to: 'c2b', set: 'leylayi_korudu', guven: { leyla: +1 } },
        { t: '“Rüstem. Ezandan önce masaya dönersen hâlâ dayının yeğenisin.”', to: 'c2b', set: 'rustemi_konustu', guven: { sahin: +1 } }] },

    // ---------- İskele: dönüş ----------
    c2b: { set: 'iskele', mood: 'gece', on: ['sahin', 'tahsin', 'kadir'], lines: [
      [N, 'Rüstem’e sokakta “düşüneyim” demiştin. Şimdi bileğini tuttuğun an, düşündüğünü anlıyor.', 'rustem_oyun'],
      [N, 'Bileğini kavrıyorsun. Saat avucunun içinde tıkırdıyor. Rüstem silkinmiyor. Gözünü senden kaçırıyor. Ceketinin cebinden, sen istemeden, paslı büyük bir anahtar çıkıp tahtaların üstüne düşüyor. Ambarın anahtarı.', 'rustemi_tuttu'],
      [N, 'Kadir Baba eğilip anahtarı alıyor. Halkasının boş yerine takıyor. Bir şey demiyor. Demesine gerek yok.', 'rustemi_tuttu'],
      [N, 'Leyla’yı arkana alıyorsun. Leyla elini sırtına koyuyor. Bir dakika önce bir namlu sana bakıyordu; şimdi sırtında bir el var. Hangisi daha çok titretiyor?', 'leylayi_korudu'],
      ['leyla', 'Beni korumana gerek yok. Ama korudun. Bunu unutmayacağım.', 'leylayi_korudu'],
      [N, 'Rüstem sana bakıyor. Gözlerinde bir an çocukluğunuz geçiyor; yokuşta top oynadığınız, kaybedince kuralları değiştirdiği günler. Sonra başını eğiyor. “Masaya” diyor. “Masaya döneriz.”', 'rustemi_konustu'],
      [N, 'Şahin Reis kardeşine dönüyor. Tahsin gözlüğünü çıkarıp siliyor. Bu gece kaçıncı kez sildiğini sayamıyorsun. Camlar zaten temiz.'],
      ['sahin', 'Burada konuşulmaz. Silah çekilen yerde barış konuşulmaz. Herkes masaya. Ezan masada okunacak. Hesap masada görülecek.'],
      [N, 'Kadir Baba başını sallıyor. Paltosunun cebindeki tabancanın ağırlığı bir yanını aşağı çekiyor. Yürürken o yana biraz eğiliyor; yaşlı bir adam gibi. Bu gece ilk kez yaşlı görünüyor.'],
      ['kadir', 'Masaya. Herkes kendi arabasıyla.'],
      ['tahsin', 'Ağabey, Leyla bizim arabayla gelsin. Kadir’in sağ kolu da kendi tarafına binsin. Herkes kendi yerine.'],
      [N, 'Tahsin bunu söylerken gözü bir an ambarın aralık kapısına kayıyor. Sonra hızla Leyla’ya dönüyor.'],
      [N, 'Kadir Baba yeğenine bakmıyor. “Sen benim arabama bin” diyor. “Önüme. Benim göreceğim yere.” Rüstem başını eğip arabaya yürüyor. Bileğindeki saati çıkarıp cebine koyuyor; neden, kimse sormuyor.'],
      [N, 'İki arabanın kapıları açılıyor. Kadir Baba’nınki solda, Şahin Reis’inki sağda. Bir de yokuş var; yürüyerek on dakika, ezana otuz beş dakika.'],
      [N, 'Leyla sana bakıyor. Kadir Baba sana bakıyor. Bir arabanın kapısı açık bekliyor, öbürününki de. Hangisine bineceksin?']],
      ipucu: 'Yol kısa ama bir arabanın içi, bir masadan daha çok şey duyar. Kiminle yol aldığın, masada kimin yanına oturacağını belirler.',
      choices: [
        { t: 'Kadir Baba’nın arabasına bin; Rüstem’in yanına otur', to: 'c3', set: 'kadirle_dondu', guven: { kadir: +1 } },
        { t: 'Şahin Reis’in arabasına bin; Tahsin’in tam karşısına', to: 'c3', set: 'sahinle_dondu', guven: { sahin: +1 } },
        { t: 'İkisine de binme; Leyla’yla yokuşu yürüyerek çık', to: 'c3', set: 'yurudu', guven: { leyla: +1, kadir: -1 } }] },

    // ---------- Mahzen: Nejat ----------
    c3: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Arabanın içinde kimse konuşmuyor. Rüstem camdan dışarı bakıyor. Kadir Baba ön koltukta, tabancayı paltosunun cebinde tutuyor. Bir kere, yalnızca bir kere, dikiz aynasından sana bakıyor.', 'kadirle_dondu'],
      [N, 'Tahsin karşında oturuyor. Puroyu ısırıyor. Arabanın her sarsılışında makas zincirinde tınlıyor. Şahin Reis yolu seyrediyor. “Kardeşim” diyor bir ara, kimseye bakmadan. “Sabah konuşacağız.” Tahsin cevap vermiyor.', 'sahinle_dondu'],
      [N, 'İki araba yanınızdan geçiyor; biri soldan, biri sağdan. Farlar sırtınızı yalıyor, sonra yokuşun başında kayboluyor. Bir süre yalnızca iki kişinin ayak sesi.', 'yurudu'],
      [N, 'Yokuş dik. Leyla bir yerde durup nefesleniyor. Ayakkabılarını çıkarıp eline alıyor, çorapla yürüyor. “Hiç böyle yürümemiştim” diyor. “Bir gece yarısı, karşı tarafın sağ koluyla.” Gülüyor. Sen de.', 'yurudu'],
      [N, 'Gazinonun önüne vardığınızda Nejat kapının önünde değil. Salon ışıkları yanıyor ama kapıda kimse yok. Arka kapı aralık. Mahzenin merdiveninden bir fener ışığı titriyor.'],
      [N, 'Merdiven bu sefer daha kısa geliyor. Bu gece ikinci kez iniyorsun; basamakların hangisinin kaygan olduğunu artık ayakların biliyor.'],
      [N, 'Aşağı iniyorsun. Fıçılar, kasalar, tozdan grileşmiş yıldız. Mavi Körfez’in sandıkları hâlâ köşede. Nejat sandıklardan birinin kapağını bir levyeyle kaldırmış.'],
      ['nejat', 'Bak. Bak şunlara. Bir gece boyu bunlar için korktum.'],
      [N, 'Sandığın içi boş. Talaş, saman, bir de taş. Sandığı ağır göstermek için konmuş, denizden toplanmış yuvarlak taşlar.'],
      ['nejat', 'Hepsi böyle. Ambara bir şey taşınmıyormuş. Ambar dolu görünsün diye taşınıyormuş. Alıcı gelip baksın, dolu sansın, işlek sansın, parayı bassın.'],
      [N, 'Taşlardan birini eline alıyorsun. Pürüzsüz, yuvarlak, hâlâ nemli. Bu sabah iskelenin dibinden toplanmış. Bir ambar dolusu taş; bir ambar dolusu para.'],
      [N, 'Nejat levyeyi bırakıyor. Yeleğinin cebinden katlanmış küçük bir kâğıt çıkarıyor. Elinde tutuyor; verse mi vermese mi bilmiyor.'],
      [N, 'Şalter kutusunun kapağı kapalı. Biri, belki Nejat, kolun üstündeki tozu silmiş. Parmak izi yok artık. İz silinir; kâğıt kalır.'],
      ['nejat', 'Tahsin Bey bunu bana akşamüstü yolladı. Kendi eliyle yazmış. “İki öksürük. On bir saniye. Plak hazır olsun. Borcundan düşerim.” Ben bunu saklamıştım. Ne olur ne olmaz diye.'],
      ['nejat', 'Senetleri gördün zaten. Bu da onların kardeşi. Al istersen.', 'delil_nejat_borc'],
      ['nejat', 'Sana söylemem gerekirdi. Söylemedim. Korktum. Hâlâ korkuyorum ama artık korkudan yoruldum.', 'nejat_korundu'],
      ['nejat', 'Halam derdi ki: Nejat, sahne ışığı söndüğünde seyirciye bakma, sahneye bak. Asıl oyun karanlıkta oynanır. Ben bu gece seyirciye baktım. Hep seyirciye baktım.'],
      [N, 'Yukarıdan, salondan, sandalyelerin sürüklenme sesi geliyor. Masa yeniden kuruluyor. Ezana yarım saat.'],
      [N, 'Nejat elindeki kâğıda bakıyor, sonra arka kapıya, sonra sana. Kâğıdı mı alacaksın, adamı mı?']],
      ipucu: 'Korkudan yorulmuş bir adam üç şey isteyebilir: affedilmek, dinlenmek ya da kaçmak. Ona hangisini verdiğin, masada kimin konuşacağını değiştirir.',
      choices: [
        { t: 'Kâğıdı al, katlayıp cebine koy', to: 'c3r', set: 'not_alindi', delil: 'nejat_borc', guven: { sahin: +1 } },
        { t: '“Kâğıdı sen tut Nejat. Masaya sen getireceksin. Tanık olarak.”', to: 'c3r', set: 'nejat_tanik', guven: { kadir: +1 } },
        { t: 'Arka kapıyı göster: “Git Nejat. Ezandan önce bu semtten çık.”', to: 'c3r', set: 'nejat_kacti', guven: { sahin: -1, kadir: +1 } }] },

    // ---------- Salon, sahne: Cevdet'in yuvası ----------
    c3r: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Kâğıt cebinde. Mahzenden çıkarken Nejat arkandan bakıyor; ellerini önlüğüne siler gibi pantolonuna siliyor. Elleri ilk kez boş.', 'not_alindi'],
      [N, 'Nejat kâğıdı göğsüne bastırıp başını sallıyor. “Tanık” diyor. “Kırk yıldır bu salonda tanık olmayan bir şey kalmadı. Bir ben kalmıştım.”', 'nejat_tanik'],
      [N, 'Nejat sana bir an bakıyor. Sonra levyeyi bırakıp arka kapıdan çıkıyor. Ayak sesleri yokuşta kayboluyor. Kâğıt da onunla gidiyor.', 'nejat_kacti']],
      next: 'c4' },

    c4: { set: 'gazino', on: ['leyla'], lines: [
      [N, 'Merdivenin başında bir an duruyorsun. Yukarıda salonun ışığı, aşağıda mahzenin karanlığı. Bu gece bu iki kat arasında kaç kere gidip geldin? Her seferinde bir şey biraz daha açıldı.'],
      [N, 'Salonun kapısında Kadir Baba’nın adamlarından biri bekliyor. Seni görünce kenara çekiliyor. Şahin Reis’in adamlarından biri de öbür kanatta. İkisi aynı anda başlarıyla selam veriyor; sana mı, birbirlerine mi, belli değil.'],
      [N, 'Salona çıkıyorsun. Masa yeniden kurulmuş. Beyaz örtü, iki sürahi, yarım K harfli senet. Lacivert mendil Şahin Reis’in önünde katlı. İçinde imame ve bir tane.'],
      [N, 'Saniye Hanım vestiyerin önünde ayakta. Bu gece hiç oturmadı. Kareli defteri göğsünde, iki eliyle tutuyor. Gözü sende, sonra kafeste, sonra yine sende.'],
      [N, 'Herkes yerine oturuyor. Ama tespih hâlâ yok. Ezanda masada ya tespih olacak ya sen. Tespih nerede?'],
      [N, 'Sahnenin dibinde Cevdet’in kafesi. Örtü kaymış. Cevdet tünekte değil; kafesin tavanında, eğrilmiş telin arasından başını çıkarmaya çalışıyor. Gözü yukarıda.'],
      [N, 'Gözünü onun gözünün gittiği yere kaldırıyorsun. Sahnenin bordo perdesi. Perdenin karnişi. Avizenin ışığının yetişmediği, tozun ve gölgenin yuvası.'],
      [N, 'Nejat ilk gece söylemişti: geçen ay bir garsonun yüzüğü kayboldu, perdenin karnişinde, Cevdet’in yuvasında çıktı. Parlak ne görse kapar.', 'cevdet_dost'],
      [N, 'Kafesin mandalı yukarıda. Telin eğikliği, bir şeyin zorla geçirildiğini söylüyor. Bir kuş, gagasında ağır, parlak bir şeyle, bu telin arasından kaç kere geçer?'],
      [N, 'Rüstem’in gözü de yukarıda. Bir saattir kafesin yem kabına bakıyordu; şimdi ilk kez yukarı bakıyor ve anlıyor. Yüzünden geçen şey, hesabın nerede şaştığını gören bir adamın yüzü.'],
      [N, 'Leyla yanına geliyor. O da yukarı bakıyor. Sonra gözleri büyüyor.'],
      ['leyla', 'Geçen hafta ben bu salondaydım. Tespihin ipini sahnenin önündeki masada dizdim. Küpemi o gün kaybettim. Burada. Bu perdenin dibinde.'],
      [N, 'Karniş yerden üç insan boyu yukarıda. Sahnenin kenarında eski bir dekor merdiveni duruyor; basamaklarının yarısı çürük. Cevdet kafesin içinden bir kere bağırıyor: “Hoş geldin!”'],
      [N, 'Masadaki herkes dönmüş, sizi izliyor. Tahsin ayağa kalkıyor. Rüstem’in yüzü bembeyaz. Ezana yirmi beş dakika. Nasıl çıkacaksın?']],
      ipucu: 'Yuvaya giden üç yol var: kuşun yolu, merdivenin yolu, bir başkasının omzunun yolu. Hangisini seçtiğin, yukarıda ne bulursan bul, onu kimin elinin indireceğini belirler.',
      choices: [
        { t: 'Cebinden leblebi çıkar, kafesi aç: “Hadi Cevdet. Göster.”', to: 'c4b', set: 'cevdet_rehber', delil: 'leyla_kupe', guven: { leyla: +1 }, if: 'cevdet_dost' },
        { t: 'Çürük dekor merdivenine kendin tırman', to: 'c4b', set: 'karnise_cikti', delil: 'leyla_kupe', guven: { kadir: +1 } },
        { t: 'Leyla’ya dön, eğil: “Omzuma çık. Senden hafif kimse yok bu salonda.”', to: 'c4b', set: 'leyla_cikti', delil: 'leyla_kupe', guven: { leyla: +2, sahin: -1 }, if: 'leyla>=3' }] },

    // ---------- Üst kat: Tahsin ----------
    // ---------- Salon: tespih bulundu ----------
    c4b: { set: 'gazino', on: ['leyla', 'rustem', 'sahin', 'kadir'], lines: [
      [N, 'Kafesin kapısını açıyorsun. Cevdet eşikte bir an bekliyor, avucundaki leblebiye bakıyor. Sonra kanatlarını açıp salonun üstünde bir tur atıyor ve perdenin karnişine konuyor. Gagasıyla bir şeyi çekiştiriyor.', 'cevdet_rehber'],
      [N, 'Yerden bakınca yalnızca bir parıltı. Sonra Cevdet karnişin ucuna yürüyüp bir şeyi aşağı bırakıyor. Bal rengi bir dizi, havada kıvrılarak, avuçlarının içine düşüyor.', 'cevdet_rehber'],
      [N, 'Merdivenin üçüncü basamağı ayağının altında çatırdıyor. Dördüncüsü kırılıyor. Perdeye tutunuyorsun; toz yüzüne yağıyor. Bütün salon nefesini tutuyor.', 'karnise_cikti'],
      [N, 'Karnişin ucunda, tozun ve tüylerin arasında, bir yuva. Kibrit çöpleri, bir sim parçası, bir şişe kapağı. Ve ortasında, kıvrılmış bir yılan gibi, bal rengi bir dizi kehribar.', 'karnise_cikti'],
      [N, 'Leyla omzuna çıkıyor. Ayakkabılarını yine çıkarmış; çoraplı ayakları omuzlarında. Ağırlığı hiç yok gibi. Saçları yüzüne değiyor. Salonda kimse konuşmuyor; Şahin Reis bile.', 'leyla_cikti'],
      [N, 'Şahin Reis yerinden kalkıyor. Kızının ayaklarına, senin omuzlarına bakıyor. Bir şey diyecek gibi oluyor, sonra elini iki yanına indiriyor. Yalnızca seyrediyor.', 'leyla_cikti'],
      [N, 'Leyla elini karnişin içine sokuyor. Bir şey çıkarıyor, sonra bir şey daha. Aşağı inerken gülüyor; korkudan mı sevinçten mi, kendisi de bilmiyor.', 'leyla_cikti'],
      [N, 'Tespih. Yirmi dokuz tane, bal rengi ipeğin üstünde. Ucu kesik, düğümleri yerinde. Leyla’nın attığı düğümler.'],
      [N, 'Ve tespihin ilmeğine takılmış küçük, gümüş, eski bir küpe. Leyla’nın kulağındakinin eşi. Bir hafta önce bu salonda kaybolan.'],
      [N, 'Leyla küpeyi avucuna alıyor. Bir şey söylemiyor. Gözleri dolu. Avucunu kapatıyor.'],
      [N, 'Salonda bir uğultu yükseliyor. Şahin Reis yerinden kalkmıyor ama gözleri tespihte. Babasının tespihi, yirmi dokuz tane, bir yabancının avucunda.'],
      [N, 'Rüstem’in yüzü bembeyaz. Bir saattir aradığı şeyi, başkasının elinde görüyor. Kafesin yem kabını o boşaltmıştı; içi boştu. Kuşun yuvasını aklına getirmemişti.'],
      [N, 'Kadir Baba cevizini bir kere döndürüyor. Bir kere. Sonra duruyor. Sana bakıyor; “Şimdi ne yapacaksın?” der gibi.'],
      ['sahin', 'Tespihi bulan, tespihi alan olabilir. Bunu biliyorsun, değil mi? Kuşun yuvasına kim koydu, sen mi, kuş mu?'],
      [N, 'Cevdet karnişin ucunda tüylerini kabartıyor. “Hoş geldin!” diye bağırıyor salona. Sonra, kimse beklemezken: “Sus kuzum!” Rüstem’in omuzları bir karış iniyor.'],
      [N, 'Leyla küpeyi parmaklarının arasında çeviriyor. Annesinin küpesi. Kırık değil, eğri değil; bir kuşun yuvasında bir hafta beklemiş, hepsi bu. Bir şeyin kaybolması, bozulması demek değilmiş.'],
      [N, 'Tahsin masada oturuyor. Kıpırdamıyor. Yalnızca purosunu ağzından alıp masaya, makasın yanına koyuyor. Elleri boş kalınca ne yapacağını bilmiyor gibi; dizlerinin üstünde birleştiriyor.'],
      [N, 'Tespihi avucunda kapatıyorsun. Ezana kadar masaya koymayacaksın. Şahin Reis bunu anlıyor ve başını hafifçe sallıyor: ezanda.'],
      [N, 'Merdivenin başında Tahsin duruyor. “Bir dakika” diyor sana. “Yalnızca bir dakika. Yukarıda. Şahin ağabey izin verdi.” Şahin Reis başını sallıyor; bir şey bilmiyor gibi, ya da bilmek istemiyor gibi.']],
      next: 'c5' },

    c5: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Üst kat. Lamba sallanıyor. Yeşil çuhanın üstünde iskambil destesi. Tahsin kapıyı kapatıyor. Purosunu ağzından alıp masaya koyuyor. Bu gece ilk kez ağzı boş.'],
      [N, 'Duvarda, kumar masasının üstünde, eski fotoğraf. Mualla Hanım sahnede, Hüsnü Reis ön masada tespihiyle, genç Kadir arka masada. Tahsin fotoğrafa bir an bakıyor, sonra sırtını dönüyor.'],
      ['tahsin', 'Babam o gece beni de götürmüştü. On yaşındaydım. Ağabeyim ön masada babamın yanındaydı, ben arkada, garsonların yanında. Hep arkadaydım. Hesap tutan arkada durur.'],
      ['tahsin', 'Evladım. Kısa konuşacağım. Ben kâtibim. Kâtipler uzun konuşmaz, uzun yazar.'],
      [N, 'Masanın üstünde iskambil destesi hâlâ duruyor. En üstteki kâğıdı Kadir Baba gece kapatmıştı. Tahsin parmağının ucuyla çeviriyor: maça kızı. Gülümsüyor.'],
      ['tahsin', 'Elinde ne olduğunu biliyorum. Tespih elinde. Kâğıt elinde ya da aklında. Benim makasımı gördün. Saniye’nin defterini gördün ya da görmedin, fark etmez; Rüstem gördüğünü sanıyor, o da yeter.'],
      ['tahsin', 'Makasımı herkesin önünde istedin. Ağabeyim bunu sana affetmeyecek. Ben ettim bile. Kâtipler kin tutmaz, kayıt tutar.', 'makas_acik'],
      ['tahsin', 'Yeğenimi kullandın. Tırnağı kırılmış. Leyla’nın tırnağı hiç kırılmaz; onarım yapan eller kırılmaz. Akıllıca. Ağabeyim fark etmedi. Ben ettim.', 'makas_leyla'],
      ['tahsin', 'Makasımı istemedin. Nejat’ı gösterdin. Belki hâlâ öyle düşünüyorsundur. Belki bu odaya bunun için çağırdım seni; düşünmeye devam et diye.', 'nejat_suclandi'],
      ['tahsin', 'Şimdi bana bir şey söyle. Sen bu gece kimi kurtarmak istiyorsun? Kadir’i mi? Şahin’i mi? Yoksa kendini mi?'],
      [N, 'Tahsin yeleğinin cebinden bir zarf çıkarıp masaya, iskambil destesinin yanına koyuyor. Kalın. Ağzı açık değil.'],
      ['tahsin', 'Ambarın parası çok. İki aileye kalsa yirmi yıl daha kavga ederlerdi, ambar çürürdü. Biz onu kurtardık. Mavi Körfez ödedi. Bu zarf senin payın. Tespihi bana ver. Ezanda masaya ben koyarım; derim ki karnişte buldum. Herkes barışır. Kimse hırsız olmaz. Sen de, ben de.'],
      [N, 'Tahsin bunu söylerken sesi hiç yükselmiyor. Gözlüğünün arkasındaki gözler sakin. Tek kıpırdayan şey, parmağı; puro makasının zincirini çeviriyor.'],
      ['tahsin', 'Sözleşme mi? Sözleşme kimsenin görmediği bir kâğıt olarak kalır. Ambar Mavi Körfez’in olur. Barış imzalanır. Kimse ölmez. Rüstem gider, ben kalırım. Hesap ortada.'],
      [N, 'Tahsin’in arkasındaki pencereden Eski Ambar görünüyor. Çatısının üstünde gökyüzü ağarmaya başlamış. Yirmi yıl çürümüş bir bina; bir gecede herkesin onu istediği bir bina.'],
      [N, 'Zarf masada. Tespih avucunda. Aşağıdan ezanın ilk cızırtısı geliyor; müezzin mikrofonu deniyor. Ne yapacaksın?']],
      ipucu: 'Bu adam sana iki şey satıyor: bir zarf ve bir sessizlik. Hangisini aldığın, masada kimin konuşacağını; hangisini reddettiğin, kimin susacağını belirler.',
      choices: [
        { t: 'Zarfı masadan Tahsin’in önüne it: “Hesap ezanda ortada olacak.”', to: 'c5r', set: 'tahsin_ret', guven: { sahin: +1 } },
        { t: 'Zarfı al, cebine koy; tespihi vermeden kapıya yürü', to: 'c5r', set: 'tahsin_oyun', guven: { kadir: +1, sahin: -1 } },
        { t: 'Tespihi havaya kaldır: “Bu benim elimde. Ezanda kimin elinde olacağına ben karar veririm.”', to: 'c5r', set: 'tespih_gosterdi', guven: { kadir: -1 } }] },

    // ---------- Salonun penceresi: Leyla ----------
    c5r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin zarfı geri alıyor. Cebine koymuyor; masanın üstünde, elinin altında tutuyor. “Yazık” diyor. Rüstem de böyle demişti. İki aileden iki adam, aynı kelime.', 'tahsin_ret'],
      [N, 'Zarfı cebine koyuyorsun. Tahsin’in yüzünde bir rahatlama. Sonra tespihi vermeden kapıya yürüdüğünü görünce rahatlama donuyor. “Evladım” diyor. Kapıyı arkandan kapatıyorsun.', 'tahsin_oyun'],
      [N, 'Tespih lambanın altında, avucunun içinde sallanıyor. Tahsin ona bakıyor. Uzanmıyor. Uzanmayacağını biliyorsun; ellerini kirletmeyi sevmez. “Peki” diyor. “Ezanda.”', 'tespih_gosterdi'],
      [N, 'Kapıdan çıkarken arkana bakıyorsun. Tahsin masada oturuyor, iskambil destesini toplarken. Kartları tek tek, köşelerini hizalayarak diziyor. Kâtip gibi. Son kâğıdı koyarken eli bir an duruyor.']],
      next: 'c6' },

    c6: { set: 'gazino', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Merdivenin ortasında duruyorsun. Avucundaki tespih ılık. Kehribar insan elinde ısınır, derdi Kadir Baba; bu yüzden tespih taşınır, cepte unutulmaz. Bu tespih bu gece kaç elde ısındı?'],
      [N, 'Merdivenden iniyorsun. Salonun büyük penceresinin perdesi aralanmış. Gökyüzü deniz tarafında morarmaya başlamış. Gece bitmiyor; yalnızca rengi değişiyor.'],
      [N, 'Salonun içinde herkes kendi yerine çekilmiş. Kimse kimseyle konuşmuyor. Garsonlardan biri masaya taze su getiriyor; Şahin Reis kadehini kendisi dolduruyor.'],
      [N, 'Leyla pencerenin önünde. Sırtı salona dönük. Küpeyi takmamış; avucunda tutuyor. Camın üstünde nefesinin buğusu.'],
      [N, 'Yanına geçiyorsun. İkiniz de denize bakıyorsunuz. Eski Ambar’ın çatısı aydınlanan gökyüzüne karşı simsiyah. İskelede hâlâ arabaların farları yanık; kimse söndürmeyi düşünmemiş.'],
      ['leyla', 'Annemin küpesi bir kuşun yuvasında bir hafta bekledi. Dedemin tespihi bir gece. İkisini de aynı gün geri aldım. Sence bu bir şey mi demek?'],
      [N, 'Leyla senin çakmağını cebinden çıkarıyor. Bu gece ilk kez yakıyor. Alev camda iki kere görünüyor; bir içeride, bir dışarıda, denizin üstünde.', 'cakmak_leylada'],
      ['leyla', 'Geri vermeyeceğim dedim. Ama artık bir sebebi kalmadı. Bir daha konuşmamız için bir bahane lazımdı. Bahaneye gerek kalmadı galiba.', 'cakmak_leylada'],
      ['leyla', 'Arka sokakta sordun ya. Bu gece biterse yine düşman mı olacağız diye. Bitiyor. Cevabı hâlâ bilmiyorum. Ama sormanı sevdim.', 'leyla_yakin1'],
      ['leyla', 'Şarkının devamını uydurmuştun. Kimse eğilip almadı, kaldı orada sabaha. Sabah oldu. Biri eğilip aldı.', 'leyla_sarki'],
      ['leyla', 'Rüstem’i bana söylemiştin. Kendi ailene rağmen. Bunu kimseye anlatmadım. Anlatmayacağım da.', 'leyla_biliyor'],
      ['leyla', 'İşin var demiştin. İşin bitiyor. Sonra ne yapacaksın?', 'leyla_geri'],
      [N, 'Leyla başını camdan çekip sana dönüyor. Yüzü pencerenin morumsu ışığında yorgun ve çok genç. Bu gece kimsenin yaşı kendi yaşı değil.'],
      ['leyla', 'Bir şey söyleyeyim mi? Avrupa’da eski eşya onarmayı öğrendim. Kırık bir şeyi onarırken yeni gibi yapmazsın. Kırığı görünür bırakırsın; bu bir kere kırıldı, ama hâlâ burada, dersin.'],
      ['leyla', 'Dedemin tespihini yeniden dizerken düğümleri babaannemin ipeğiyle attım. Babam görmedi bile. Bu gece belki ailelerimiz de böyle. Kırık ama burada.'],
      [N, 'Masadan Kadir Baba’nın sesi geliyor: “{evlat}. Vakit.” Şahin Reis’in sesi: “Leyla.” İki ses, iki ayrı taraftan, aynı anda.'],
      [N, 'Pencerenin pervazında, Leyla’nın elinin yanında, senin elin. Aralarında bir parmak boşluk. Kimse o boşluğu kapatmıyor. Kimse de açmıyor.'],
      [N, 'Leyla avucunu açıyor. Küpe orada. Sana uzatıyor; kulağına takmanı mı istiyor, yoksa saklamanı mı, anlamıyorsun. Ezana on beş dakika. Ne yapacaksın?']],
      ipucu: 'Ezan okunduğunda bu kadın ya senin yanında olacak ya babasının. Şimdi ona söylediğin şey, ezanda kendi ayaklarının nereye gideceğini belirler.',
      choices: [
        { t: 'Küpeyi kulağına tak: “Bir hafta yetti. Bir daha kaybolmasın.”', to: 'c7', set: 'kupe_takti', guven: { leyla: +1 } },
        { t: '“Ezandan sonra, ne olursa olsun, benimle gel.”', to: 'c7', set: 'leyla_davet', guven: { leyla: +1, kadir: -1 } },
        { t: 'Avucunu kapat, elini geri it: “Ezandan sonra yine iki ayrı masadayız Leyla.”', to: 'c7', set: 'leyla_veda', guven: { kadir: +1, leyla: -1 } }] },

    // ---------- Masa, ezan ----------
    c7: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'tahsin', 'rustem', 'leyla'], son: true, lines: [
      [N, 'Küpeyi kulağına takıyorsun. Parmakların titriyor; kilidi iki kere ıskalıyorsun. Leyla gülmüyor, kıpırdamıyor, bekliyor. Üçüncüde oluyor. İki küpe, yıllar sonra ilk kez aynı yüzde.', 'kupe_takti'],
      [N, 'Leyla bir süre cevap vermiyor. Sonra küpeyi senin avucuna bırakıyor ve avucunu kendi eliyle kapatıyor. “Bunu ezandan sonra bana geri verirsin” diyor. “O zaman cevabımı da veririm.”', 'leyla_davet'],
      [N, 'Leyla elini geri çekiyor. Küpeyi kendi kulağına takıyor, kendi eliyle, tek seferde. “Haklısın” diyor. Sonra babasının yanına yürüyor. Arkasına bakmıyor.', 'leyla_veda'],
      [N, 'Salonun ışıkları bu sefer bütün avizede yanıyor. Nejat gece boyunca patlak ampulleri değiştirmiş; kimse ne zaman yaptığını görmemiş. Yirmi yıl sonra avize ilk kez tam.'],
      [N, 'Masa. Son kez. Beyaz örtünün üstünde yarım bir K harfi, lacivert bir mendil, bir imame, bir tane. Bir de senin avucunda yirmi dokuz tane daha.'],
      [N, 'Kadir Baba bir uçta. Elinde tek ceviz. Öbür ceviz senin cebinde. Şahin Reis öbür uçta, su kadehi önünde, yüzüğü parmağında; çevirmiyor.'],
      [N, 'Tahsin ağabeyinin sağında. Purosu ağzında değil; masanın üstünde, makasın yanında. Rüstem kapının yanında değil bu sefer; dayısının arkasında, Kadir Baba’nın adamlarından ikisinin arasında.'],
      [N, 'Saniye Hanım vestiyerin önünde. Kareli defter göğsünde, iki elinin altında. Sana bakıyor ve bir kere, yalnızca bir kere, başını sallıyor.', 'saniye_para'],
      [N, 'Saniye Hanım vestiyerin önünde. Kareli defter göğsünde. Sana bakmıyor; defterine bakıyor. Defter zaten konuştu.', '!saniye_para'],
      [N, 'Nejat sahnenin kenarında, Mualla Hanım’ın plak kabını tutuyor. Elinde bir kâğıt daha var; Tahsin’in kendi eliyle yazdığı not. Tanık olarak geldi.', 'nejat_tanik'],
      [N, 'Nejat yok. Pikabın başı boş. Kaçtı mı, yokuşun başında mı bekliyor, kimse bilmiyor.', 'nejat_kacti'],
      [N, 'Ceketinin iç cebinde Tahsin’in zarfı var. Ağırlığı göğsünde. Tahsin sana bakmıyor; bakmasına gerek yok.', 'tahsin_oyun'],
      [N, 'Kadir Baba’ya iskelede yürümüştün. Şimdi onun sağındasın; on iki yıldır durduğun yerde değil, masada, yanında. Sandalyeyi kendisi çekti.', 'kadire_yurudu'],
      [N, 'Leyla’yı babasına sen teslim etmiştin. Şahin Reis bunu unutmadı; masaya otururken sana kısa bir baş selamı verdi. Kadir Baba bunu da gördü.', 'sahine_yurudu'],
      [N, 'İskelede iki ailenin arasında kalmıştın. Masada da öyle; sandalyen tam ortada, iki reisin arasında, kimsenin tarafında değil.', 'ortada_kaldi'],
      [N, 'Kadir Baba’ya Rüstem’in adını gece söylemiştin. Kanıtın varsa getir demişti. Şimdi Kadir Baba yeğenine değil, senin ellerine bakıyor. Getirdin mi?', 'kadire_rustem'],
      [N, 'Kadir Baba’ya Leyla için kafa tutmuştun. Şimdi Leyla masanın öbür ucunda, Kadir Baba senin tarafında. İkisi de sana bakıyor; ikisi de bekliyor.', 'leyla_savundu'],
      [N, 'Kafeste Cevdet yeniden tünekte. Kapısı açık kalmış ama çıkmıyor. Başını bir yana yatırmış, masayı izliyor.'],
      [N, 'Leyla’nın gözü sende. Kendi ayaklarının hangi tarafa gideceğini bilmiyor; seninkileri bekliyor.', 'leyla>=4'],
      [N, 'Kadir Baba’nın gözü yeğeninde değil, sende. On iki yıldır kapıya o bakar, sen onun sırtına. Bu sabah ilk kez ikisi birden sana bakıyor.', 'kadir>=4'],
      [N, 'Ve ezan başlıyor.'],
      [N, 'Önce yokuşun başındaki minareden, ince ve uzun. Sonra iskelenin öbür yakasından, daha kalın, daha yakın. Sonra bir üçüncüsü, uzaktan. Sesler pencerelerden girip salonun tavanında birbirine karışıyor.'],
      [N, 'Kimse kıpırdamıyor. Şahin Reis gözlerini kapatıyor; dudakları kıpırdıyor. Kadir Baba cevizini masaya bırakıyor, ellerini dizlerinin üstüne koyuyor. Ezan okunurken iki adam aynı şeyi yapıyor; bunu yirmi yıl önce de yapmışlardı, aynı salonda.'],
      ['sahin', 'Ezan okunuyor. Racon belli. Bu masada ya tespih var ya sen. Hangisi?'],
      [N, 'Avucunu açıp tespihi masaya, lacivert mendilin üstüne bırakıyorsun. Yirmi dokuz tane. Salonda bir uğultu. Şahin Reis’in eli bir an havada kalıyor; dokunmuyor.'],
      [N, 'Leyla’nın dudaklarından bir ses çıkıyor; ne kelime ne nefes. Tespih otuz üç taneydi. Burada yirmi dokuz var, mendilde bir, masanın altında üç kalmıştı. Hepsi bu salonda. Hiçbiri bu salondan çıkmadı.'],
      ['sahin', 'Tespih masada. Ama tespihi masaya koyan, onu almış olabilir. Şimdi söyle: kim aldı? Kanıtınla söyle. Kanıtın yoksa sus. Susarsan seni alırım.'],
      ['kadir', 'Söyle {evlat}. Kim olursa olsun.'],
      [N, 'Masadaki herkes sana bakıyor. Rüstem’in çenesi kıpırdıyor; nane şekeri yok bu sefer. Tahsin’in parmağı makasın zincirinde. Ağzını açıyorsun.'],
      [N, 'Ve Cevdet bağırıyor.'],
      [N, 'Hoş geldin demiyor. Barış demiyor. Kırk yıldır bu salonda kimsenin ondan duymadığı bir kelime: “Yangın! Yangın!”'],
      [N, 'Herkes kafese dönüyor. Cevdet tünekte kanatlarını çırpıyor, başı pencereye dönük. Leyla’nın yüzü pencerenin camında turuncu.'],
      ['leyla', 'Ambar.'],
      [N, 'Pencereye koşuyorsun. Aşağıda, denizin kenarında, Eski Ambar’ın çökük çatısından alev çıkıyor. Önce bir dil, sonra bir duvar. Kıvılcımlar morarmış gökyüzüne doğru uçuyor.'],
      [N, 'İskelenin tahtaları alevin ışığında kızıl. Hâlâ yanık duran araba farları, yangının yanında birden sönük ve gülünç görünüyor.'],
      [N, 'Masada sandalyeler devriliyor. Şahin Reis’in adamları kapıya koşuyor, Kadir Baba’nınkiler arkalarından. Yirmi yılın iki düşman ordusu aynı kapıdan, omuz omuza çıkıyor.'],
      ['kadir', 'Ambarda kimse var mı? Bizden kimse kaldı mı orada?'],
      ['rustem', 'Ben buradayım dayı! Bütün gece buradaydım, herkes gördü, ben buradayım!'],
      [N, 'Kimse ona bir şey sormadı. Rüstem bunu söyledikten sonra fark ediyor; ağzını kapatıyor.'],
      [N, 'Tahsin yerinden kalkmamış. Yüzü kâğıt gibi. Bu gece ilk kez gözlüğünü silmeyi unutuyor. Sonra kalkıp yanına geliyor ve kolunu tutuyor. Parmakları soğuk.'],
      ['tahsin', 'Ben yakmadım. Duyuyor musun evladım? Bu benim hesabımda yoktu. Bu benim defterimde hiç yoktu.'],
      [N, 'Tahsin’in gözlerinde gördüğün şey yalan değil. Korku. Hesabın bir satırının, kendi elinden çıkıp başka bir ele geçtiğini gören bir kâtibin korkusu.'],
      [N, 'Şahin Reis lacivert mendilin uçlarını tespihin üstüne kapatıyor. Mendili düğümleyip paltosunun iç cebine koyuyor. Sana bakıyor.'],
      ['sahin', 'Ezan bitti. Hesap bitmedi. Kimse bu salondan benim iznim olmadan bir yere kaybolmasın. Sen hele hiç.'],
      [N, 'Denizden uzun, tek bir düdük sesi geliyor. Pencereden bakıyorsun. Ambarın iskelesinden beyaz bir vapur ayrılıyor; ışıkları yanık, bacası dumansız. Bu saatte bu iskeleye hiçbir vapur uğramaz.'],
      [N, 'Leyla da görüyor. Elini cama koyuyor. Vapur yangının ışığında bir an pembeleşiyor, sonra sisin içine giriyor.'],
      [N, 'Kafeste Cevdet sesini alçaltıyor. Artık bağırmıyor; kendi kendine, bir şarkının ilk notası gibi, aynı kelimeyi tekrarlıyor: “Yangın. Yangın.”'],
      [N, 'Eski Ambar yanıyor. Yirmi yıldır kimsenin girmediği, bu gece herkesin girdiği bina. İçinde ne vardı? Ve onu, tam ezan okunurken, kim yaktı?']],
      gelecek: 'Gelecek bölümde: Eski Ambar kül oluyor, Şahin Reis yedi günlük bir mühlet veriyor ve dumanın içinden iskeleye beyaz bir vapur yanaşıyor. Mavi Körfez’in sahibi sonunda yüzünü gösteriyor.' }
  }
};
