import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 3: "Kırk Dakika"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Sezon 10 bölüme uzatıldı: bu bölüm artık `son: true` (c7) ile biter.
// Yapı: iskele, ezana kırk dakika (iki ailenin farları arasında adım) -> Rüstem silah çeker, Kadir Baba alır ->
//   iskeleden gazinoya dönüş (kimin arabası) -> mahzen (Nejat: Tahsin'in notu) -> salon, sahne: Cevdet'in perde karnişindeki
//   yuvası (tespih ve Leyla'nın küpesi) -> üst kat (Tahsin'in teklifi) -> salonun penceresi (Leyla) -> masa, ezan.
// Bölüm sonu (c7, son: true): tespih masada, Şahin "kim aldı?" derken Cevdet "Yangın!" diye bağırır; Eski Ambar yanıyor,
//   Tahsin "ben yakmadım" der, tarifede olmayan beyaz bir vapur iskeleden ayrılır. Hesap ertelenir.
// Eski final kararı (hesap / eksik / blof_yon) ve sonlar (e1-e6) 10. bölüme ("Tespih Masada") taşındı; sonlar artık sonlar.js'te.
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
    c1: { set: 'iskele', bolum: 'Bölüm 3 · Kırk Dakika', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'rustem', 'tahsin'], lines: [
      [N, 'Ezana kırk dakika var. Bu kırk dakikada üç kişi yalan söyleyecek, bir kişi silah çekecek ve bir kuş, hiç beklenmedik bir anda, şarkı söyleyecek.'],
      [N, 'Ve sen, iki farın tam ortasında, hâlâ ilk adımını atmadın; ayakların bile hangi tarafa ait olduğunu düşünüyor gibi.'],
      [N, 'Işık gözlerini yakıyor ve farların arasında toz değil ince, tuzlu, soğuk bir deniz serpintisi uçuşuyor. İskelenin tahtaları ayaklarının altında hafifçe inliyor, bu gece yükü ağır.'],
      [N, 'Kadir Baba solda, arabasının kapısının önünde; paltosunun yakası kalkık, elleri ceplerinde. Rüstem onun bir adım önünde, kolunu yine dayısının önüne uzatmış, sanki bir kalkanmış gibi.'],
      [N, 'Şahin Reis sağda, bu gece hiç çıkarmadığı paltosuyla. Tahsin bir adım arkasında; gözlüğünün camları farların ışığında iki beyaz daireye dönmüş, gözleri tamamen kaybolmuş.'],
      [N, 'Leyla yanında, omzu omzuna değiyor. Bir saat önce ambarın eşiğinde elini tutmuştu ve hâlâ bırakmadı.'],
      [N, 'Ceketinin iç cebindeki sözleşmenin köşesi her nefeste göğsüne batıyor. Kâğıt, sanki varlığını unutmana izin vermek istemiyor.', 'sozlesme_sende'],
      [N, 'Sözleşme Leyla’nın paltosunun içinde. Bir elini göğsüne bastırmış; kalbini değil de kâğıdı tutuyor gibi.', 'sozlesme_leylada'],
      [N, 'Sözleşme arkandaki ambarda, gaz lambasının yanında duruyor; tuzak yerinde. Aklında her satırı, her imzası ve o eksik nokta.', 'sozlesme_yerinde'],
      [N, 'Rüstem’le sokakta el sıkışmıştın. Şimdi sana bakıp hafifçe başını sallıyor; anlaşma onun için yerinde, peki senin için de mi?', 'rustem_teklif'],
      [N, 'Rüstem’in elini havada bırakmıştın. Şimdi onun eli ceketinin içinde bir şey tutuyor ve çıkarmıyor; henüz.', 'rustem_ret'],
      [N, 'Rüstem’e “düşüneyim” demiştin. Şimdi sana bakıp bekliyor, düşündüğün şeyi yüzünde bir harita gibi arıyor.', 'rustem_oyun'],
      [N, 'Kadir Baba’ya Rüstem’in adını vermiştin. Şimdi yeğeninin sırtına uzun uzun bakıyor, bir terzi ölçü alır gibi.', 'kadire_rustem'],
      [N, 'Kadir Baba’ya yemin etmiş, gerisini ezanda görürsün demiştin. Ezan yaklaşıyor ve Kadir Baba bekliyor.', 'yemin'],
      [N, 'Kadir Baba’nın karşısında Leyla’yı savunmuştun. Şimdi Leyla yanında ve Kadir Baba ikinize birden bakıyor, gözlerini de hiç kaçırmıyor.', 'leyla_savundu'],
      [N, 'Kefaletini Leyla üstlenmişti ve kefil, kefil olduğu kişiyi teslim edene kadar bırakmaz. Leyla seni teslim etmedi; edecek gibi de durmuyor.', 'kefil_leyla'],
      [N, 'Seninle yürüyen Rüstem’di ve şimdi karşında, dayısının önünde duruyor. Bir saat önce kefilindi; şimdi seni gösteren parmak onun parmağı.', 'rustem_yaninda'],
      [N, 'Seni uzaktan izleyen Şahin Reis’in adamı arabanın yanında, sigarasını söndürmüş. Gördüğü her şeyi reisine anlattı; peki ne gördü, ve ne kadarını doğru gördü?', 'yalniz'],
      [N, 'Cebindeki iki ceviz birbirine değiyor, tık. Kadir Baba bu sesi duyamayacak kadar uzakta, ama sanki duymuş gibi elini paltosunun cebinden çıkarıyor.', 'yemin'],
      ['kadir', '{evlat}. Yanıma gel. Bir kere söyledim. İkinci kere söyletme.'],
      ['sahin', 'Leyla. Yanıma.'],
      ['leyla', 'Hayır baba.'],
      [N, 'İki kelime, ama Şahin Reis’in yüzünde bir şeyi kırmaya yetiyor; sonra yüz yeniden taşa dönüyor. Leyla’nın eli elinin içinde titriyor ama çekilmiyor.'],
      [N, 'Leyla’nın parmakları parmaklarının arasında sıkılaşıyor; babasına, sonra sana bakıyor. Yüzünde korku yok, yalnızca kararını vermiş birinin yorgunluğu var.'],
      [N, 'Rüstem dayısının kulağına bir şey fısıldıyor ama Kadir Baba başını çevirmiyor. Fısıltı kulağına giriyor ve orada kalıyor; cevap çıkmıyor.'],
      [N, 'Yokuşun başındaki minarede ışık yanıyor, müezzin ezana hazırlanıyor. Bir adım atman lazım; hangi yöne?']],
      ipucu: 'Bu adım bir ailenin sana güvenini, öbür ailenin şüphesini artırır. Yerinde kalmak ise ikisini birden beklemeye alır; yanındaki kişi hariç.',
      choices: [
        { t: 'Leyla’nın elini bırak, Kadir Baba’ya yürü', to: 'c2', set: 'kadire_yurudu', guven: { kadir: +1, leyla: -1 } },
        { t: 'Leyla’yı babasına götür: “Kefilim kefaletini tamamladı.”', to: 'c2', set: 'sahine_yurudu', guven: { sahin: +1, kadir: -1 } },
        { t: 'Yerinde kal, Leyla’nın elini sık: “Kimse bir yere yürümüyor. Herkes masaya.”', to: 'c2', set: 'ortada_kaldi', guven: { leyla: +1 } }] },

    // ---------- İskele: silah ----------
    c2: { set: 'iskele', mood: 'gergin', on: ['kadir', 'rustem', 'sahin', 'leyla'], lines: [
      [N, 'Leyla’nın parmakları parmaklarının arasından kayıyor ve Kadir Baba’nın yanına yürüyorsun. Kadir Baba ağır ve sıcak elini omzuna koyuyor; arkanda artık Leyla’nın nefesini duymuyorsun.', 'kadire_yurudu'],
      [N, 'Leyla’yı babasının önüne kadar götürüyorsun ve Şahin Reis kızının koluna giriyor. Leyla sana dönmüyor; Kadir Baba’nın cevizi ise avucunda bir kere, sert ve öfkeli dönüyor.', 'sahine_yurudu'],
      [N, 'Yerinde kalıyorsun ve sesin iskelenin üstünde, iki farın arasında yankılanıyor. İki reis de kıpırdamıyor; Leyla’nın eli ise elinin içinde yavaş yavaş ısınıyor.', 'ortada_kaldi'],
      [N, 'Ve Rüstem kıpırdıyor.'],
      [N, 'Eli ceketinin içinden siyah, küçük bir tabancayla çıkıyor. Namlu önce yere bakıyor, sonra yavaşça, çok yavaşça sana doğru kalkıyor.'],
      ['rustem', 'Kuzum. O kâğıdı ver. Sende olduğunu biliyorum. Ver, herkes evine gitsin.', 'sozlesme_sende'],
      ['rustem', 'Leyla Hanım. Paltonuzun içindekini verin. Kimse incinmesin. Ben kimseyi incitmek istemiyorum.', 'sozlesme_leylada'],
      ['rustem', 'Ambarda ne gördün kuzum? Ne aldın? Kimse kıpırdamasın; önce ben bakacağım.', 'sozlesme_yerinde'],
      [N, 'Şahin Reis’in adamları ellerini ceketlerine götürüyor, Kadir Baba’nınkiler de. İskelenin üstünde on iki el, on iki ceket ve tek bir tabanca var; matematik bu gece hiç iç açıcı değil.'],
      [N, 'Leyla’nın nefesi kesiliyor. Elin kendiliğinden ona gidiyor; tutmuyorsun, yalnızca orada olduğunu bilmek istiyorsun.'],
      [N, 'Tahsin bir adım geri çekilip ağabeyinin arkasına geçiyor. Elindeki silahı değil kendi gözlüğünü düşünüyor gibi, camı parmağıyla itiyor.'],
      [N, 'Kadir Baba yürüyor; yavaş, acele etmeden, sanki çarşıda geziniyormuş gibi. Rüstem’in namlusuyla senin arana giriyor ve göğsünü namlunun ucuna dayıyor.'],
      ['kadir', 'Bana mı doğrultuyorsun Rüstem? Yedi yaşındaydın, annen seni eşiğime bıraktı. Bu eli ben büyüttüm. Bu el bana kalkar mı?'],
      [N, 'Rüstem’in eli titriyor, namlu bir aşağı bir yukarı oynuyor. Gözleri dayısının yüzünde, sonra sende, sonra yeniden dayısında; hangi hedefin daha ağır geldiğine karar veremiyor.'],
      ['rustem', 'Çekil dayı. Çekil. Sen bitmişsin. Herkes biliyor. Bir sen bilmiyorsun.'],
      [N, 'Bir el ateş. Ses iskelenin altında, suyun üstünde patlıyor, ambarın taş duvarlarına çarpıp geri dönüyor.'],
      [N, 'Kimse düşmüyor; namlu son anda yana kaymış ve kurşun denize gidiyor. Suyun üstünde küçük bir sıçrama, o kadar; martılar havalanıyor.'],
      [N, 'Leyla’nın tırnakları kolunun içine batıyor. Acıtmıyor; acıtsa bile şu an fark edecek hâlde değilsin.'],
      [N, 'Kadir Baba elini uzatıp tabancayı yeğeninin elinden alıyor, bir oyuncağı bir çocuğun elinden alır gibi. Rüstem bırakıyor; parmakları kendi kendine açılıyor.'],
      ['kadir', 'Bu el benim elim. Benim elim bana kalkmaz. Kalkarsa ben keserim.'],
      [N, 'Kadir Baba tabancayı paltosunun cebine koyuyor ve Rüstem bir adım geri çekiliyor. Bileğindeki saat farların ışığında parlıyor; gözleri kaçacak bir yer arıyor ama her yer ışık.'],
      [N, 'Şahin Reis bir şey demiyor, ama elini ceketinin içinden çıkarıp boş avucunu adamlarına doğru kaldırıyor: bir şey yapmayın. Yirmi yılın düşmanı, karşısındakinin önce kendi evini temizlemesini bekliyor.'],
      [N, 'Denizden soğuk bir rüzgâr geliyor; barut kokusu bir an burnunu dolduruyor, sonra yosunun kokusu onu yutuyor. Martılar bir tur atıp iskelenin direklerine geri konuyor, sanki hiçbir şey olmamış gibi.'],
      [N, 'Rüstem dizlerinin bağı çözülmüş gibi duruyor ama hâlâ ayakta; hâlâ kaçabilir, hâlâ konuşabilir. Ne yapacaksın?']],
      ipucu: 'Elinden silahı alınan bir adam ya susar ya her şeyi anlatır ya da bir daha deneyecek bir an bekler. Hangisini yapacağını, ona en yakın duranın sesi belirler.',
      choices: [
        { t: 'Rüstem’in üstüne yürü, bileğini kavra: “Saatin sende kalsın. Gerisini ver.”', to: 'c2b', set: 'rustemi_tuttu', guven: { kadir: +1 } },
        { t: 'Leyla’nın önüne geç, onu arkana al', to: 'c2b', set: 'leylayi_korudu', guven: { leyla: +1 } },
        { t: '“Rüstem. Ezandan önce masaya dönersen hâlâ dayının yeğenisin.”', to: 'c2b', set: 'rustemi_konustu', guven: { sahin: +1 } }] },

    // ---------- İskele: dönüş ----------
    c2b: { set: 'iskele', mood: 'gece', on: ['sahin', 'tahsin', 'kadir'], lines: [
      [N, 'Rüstem’e sokakta “düşüneyim” demiştin. Şimdi bileğini tuttuğun an, ne düşündüğünü sonunda anlıyor.', 'rustem_oyun'],
      [N, 'Bileğini kavrıyorsun ve saat avucunun içinde tıkırdıyor. Rüstem silkinmiyor, gözünü kaçırıyor; ceketinin cebinden, sen hiçbir şey istemeden, paslı büyük bir anahtar kayıp tahtaların üstüne düşüyor: ambarın anahtarı.', 'rustemi_tuttu'],
      [N, 'Kadir Baba eğilip anahtarı alıyor ve halkasının boş yerine takıyor. Bir şey demiyor; anahtar zaten yeterince konuştu.', 'rustemi_tuttu'],
      [N, 'Leyla’yı arkana alıyorsun ve Leyla elini sırtına koyuyor. Bir dakika önce bir namlu sana bakıyordu, şimdi sırtında bir el var; hangisi daha çok titretiyor, söylemesi zor.', 'leylayi_korudu'],
      ['leyla', 'Beni korumana gerek yok. Ama korudun. Bunu unutmayacağım.', 'leylayi_korudu'],
      [N, 'Rüstem sana bakıyor ve gözlerinden bir an çocukluğunuz geçiyor; yokuşta top oynadığınız, kaybedince kuralları değiştirdiği günler. Sonra başını eğip “Masaya” diyor, “masaya döneriz.”', 'rustemi_konustu'],
      [N, 'Şahin Reis kardeşine dönüyor ve Tahsin gözlüğünü çıkarıp siliyor. Bu gece kaçıncı kez sildiğini artık sayamıyorsun; camlar zaten pırıl pırıl, kirli olan başka bir şey.'],
      ['sahin', 'Burada konuşulmaz. Silah çekilen yerde barış konuşulmaz. Herkes masaya. Ezan masada okunacak. Hesap masada görülecek.'],
      [N, 'Kadir Baba başını sallıyor. Cebindeki tabancanın ağırlığı bir yanını aşağı çekiyor ve yürürken o yana biraz eğiliyor; bu gece ilk kez yaşlı görünüyor.'],
      ['kadir', 'Masaya. Herkes kendi arabasıyla.'],
      ['tahsin', 'Ağabey, Leyla bizim arabayla gelsin. Kadir’in sağ kolu da kendi tarafına binsin. Herkes kendi yerine.'],
      [N, 'Tahsin bunu söylerken gözü bir an ambarın aralık kapısına kayıyor, sonra hızla Leyla’ya dönüyor.'],
      [N, 'Kadir Baba yeğenine bakmadan “Sen benim arabama bin” diyor, “önüme, benim göreceğim yere.” Rüstem başını eğip arabaya yürürken bileğindeki saati çıkarıp cebine koyuyor; neden, kimse sormuyor.'],
      [N, 'İki arabanın kapıları açılıyor; Kadir Baba’nınki solda, Şahin Reis’inki sağda. Bir de yokuş var: yürüyerek on dakika, ezana ise otuz beş dakika.'],
      [N, 'Leyla sana bakıyor, Kadir Baba sana bakıyor ve iki arabanın kapısı da açık bekliyor. Bu semtte hangi arabaya bindiğin, kimin olduğunu söyler; hangisine bineceksin?']],
      ipucu: 'Yol kısa ama bir arabanın içi, bir masadan daha çok şey duyar. Kiminle yol aldığın, masada kimin yanına oturacağını belirler.',
      choices: [
        { t: 'Kadir Baba’nın arabasına bin; Rüstem’in yanına otur', to: 'c3', set: 'kadirle_dondu', guven: { kadir: +1 } },
        { t: 'Şahin Reis’in arabasına bin; Tahsin’in tam karşısına', to: 'c3', set: 'sahinle_dondu', guven: { sahin: +1 } },
        { t: 'İkisine de binme; Leyla’yla yokuşu yürüyerek çık', to: 'c3', set: 'yurudu', guven: { leyla: +1, kadir: -1 } }] },

    // ---------- Mahzen: Nejat ----------
    c3: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Arabada kimse konuşmuyor. Rüstem camdan dışarı bakıyor, Kadir Baba ön koltukta tabancayı paltosunun cebinde tutuyor ve bir kere, yalnızca bir kere, dikiz aynasından sana bakıyor.', 'kadirle_dondu'],
      [N, 'Tahsin karşında puroyu ısırıyor ve arabanın her sarsılışında makas zincirinde tınlıyor. Şahin Reis yolu seyrederken bir ara kimseye bakmadan “Kardeşim, sabah konuşacağız” diyor; Tahsin cevap vermiyor.', 'sahinle_dondu'],
      [N, 'İki araba yanınızdan geçiyor, biri soldan, biri sağdan. Farlar sırtınızı yalayıp yokuşun başında kayboluyor ve bir süre yalnızca iki kişinin ayak sesi kalıyor.', 'yurudu'],
      [N, 'Yokuş dik; Leyla bir yerde durup nefesleniyor, ayakkabılarını çıkarıp eline alıyor ve çorapla yürüyor. “Hiç böyle yürümemiştim” diyor, “gece yarısı, karşı tarafın sağ koluyla”; gülüyor, sen de gülüyorsun.', 'yurudu'],
      [N, 'Gazinonun önüne vardığınızda Nejat kapıda değil. Salonun ışıkları yanıyor ama kapı bomboş, arka kapı aralık ve mahzenin merdiveninden bir fener ışığı titriyor.'],
      [N, 'Merdiven bu sefer daha kısa geliyor. Bu gece ikinci kez iniyorsun ve hangi basamağın kaygan olduğunu artık ayakların ezbere biliyor.'],
      [N, 'Aşağıda fıçılar, kasalar ve tozdan grileşmiş yıldız seni bekliyor. Mavi Körfez’in sandıkları hâlâ köşede ve Nejat birinin kapağını bir levyeyle kaldırmış.'],
      ['nejat', 'Bak. Bak şunlara. Bir gece boyu bunlar için korktum.'],
      [N, 'Sandığın içi boş; talaş, saman ve taş. Sandığı ağır göstermek için denizden toplanmış yuvarlak taşlar konmuş.'],
      ['nejat', 'Hepsi böyle. Ambara bir şey taşınmıyormuş. Ambar dolu görünsün diye taşınıyormuş. Alıcı gelip baksın, dolu sansın, işlek sansın, parayı bassın.'],
      [N, 'Taşlardan birini eline alıyorsun; pürüzsüz, yuvarlak, hâlâ nemli, belli ki bu sabah iskelenin dibinden toplanmış. Bir ambar dolusu taş, bir ambar dolusu para; denizden kâr eden ilk balıkçılar bunlar olmalı.'],
      [N, 'Nejat levyeyi bırakıp yeleğinin cebinden katlanmış küçük bir kâğıt çıkarıyor. Elinde tutuyor; versin mi vermesin mi, bir türlü karar veremiyor.'],
      [N, 'Şalter kutusunun kapağı kapalı ve biri, belki Nejat, kolun üstündeki tozu silmiş; parmak izi artık yok. İz silinir, ama kâğıt kalır.'],
      ['nejat', 'Tahsin Bey bunu bana akşamüstü yolladı. Kendi eliyle yazmış. “İki öksürük. On bir saniye. Plak hazır olsun. Borcundan düşerim.” Ben bunu saklamıştım. Ne olur ne olmaz diye.'],
      ['nejat', 'Senetleri gördün zaten. Bu da onların kardeşi. Al istersen.', 'delil_nejat_borc'],
      ['nejat', 'Sana söylemem gerekirdi. Söylemedim. Korktum. Hâlâ korkuyorum ama artık korkudan yoruldum.', 'nejat_korundu'],
      ['nejat', 'Halam derdi ki: Nejat, sahne ışığı söndüğünde seyirciye bakma, sahneye bak. Asıl oyun karanlıkta oynanır. Ben bu gece seyirciye baktım. Hep seyirciye baktım.'],
      [N, 'Yukarıdan, salondan sandalyelerin sürüklenme sesi geliyor; masa yeniden kuruluyor. Ezana yarım saat var.'],
      [N, 'Nejat elindeki kâğıda, sonra arka kapıya, sonra sana bakıyor. Kâğıdı mı alacaksın, adamı mı?']],
      ipucu: 'Korkudan yorulmuş bir adam üç şey isteyebilir: affedilmek, dinlenmek ya da kaçmak. Ona hangisini verdiğin, masada kimin konuşacağını değiştirir.',
      choices: [
        { t: 'Kâğıdı al, katlayıp cebine koy', to: 'c3r', set: 'not_alindi', delil: 'nejat_borc', guven: { sahin: +1 } },
        { t: '“Kâğıdı sen tut Nejat. Masaya sen getireceksin. Tanık olarak.”', to: 'c3r', set: 'nejat_tanik', guven: { kadir: +1 } },
        { t: 'Arka kapıyı göster: “Git Nejat. Ezandan önce bu semtten çık.”', to: 'c3r', set: 'nejat_kacti', guven: { sahin: -1, kadir: +1 } }] },

    // ---------- Salon, sahne: Cevdet'in yuvası ----------
    c3r: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Kâğıt artık cebinde. Mahzenden çıkarken Nejat arkandan bakıyor ve ellerini önlüğüne siler gibi pantolonuna siliyor; bu gece ilk kez elleri boş.', 'not_alindi'],
      [N, 'Nejat kâğıdı göğsüne bastırıp başını sallıyor. “Tanık” diyor, “kırk yıldır bu salonda tanık olmayan bir şey kalmadı. Bir ben kalmıştım.”', 'nejat_tanik'],
      [N, 'Nejat sana bir an bakıyor, sonra levyeyi bırakıp arka kapıdan çıkıyor. Ayak sesleri yokuşta kayboluyor ve kâğıt da onunla birlikte gidiyor.', 'nejat_kacti']],
      next: 'c4' },

    c4: { set: 'gazino', on: ['leyla'], lines: [
      [N, 'Merdivenin başında bir an duruyorsun; yukarıda salonun ışığı, aşağıda mahzenin karanlığı. Bu gece bu iki kat arasında kaç kere gidip geldin bilmiyorsun, ama her seferinde bir kapı biraz daha açıldı.'],
      [N, 'Salonun kapısında Kadir Baba’nın adamlarından biri bekliyor ve seni görünce kenara çekiliyor; Şahin Reis’in adamlarından biri de öbür kanatta. İkisi aynı anda başlarıyla selam veriyor; sana mı, birbirlerine mi, belli değil.'],
      [N, 'Salona çıkıyorsun ve masa yeniden kurulmuş: beyaz örtü, iki sürahi, yarım K harfli senet. Lacivert mendil Şahin Reis’in önünde katlı duruyor, içinde imame ve bir tane.'],
      [N, 'Saniye Hanım vestiyerin önünde ayakta; bu gece bir kere bile oturmadı. Kareli defteri iki eliyle göğsüne bastırmış, gözü sende, sonra kafeste, sonra yine sende.'],
      [N, 'Herkes yerine oturuyor, ama tespih hâlâ yok. Ezanda masada ya tespih olacak ya da sen; tespih nerede?'],
      [N, 'Sahnenin dibinde Cevdet’in kafesinin örtüsü kaymış. Cevdet tünekte değil, kafesin tavanında, eğrilmiş telin arasından başını çıkarmaya çalışıyor ve gözü yukarıda.'],
      [N, 'Gözünü onun baktığı yere kaldırıyorsun: sahnenin bordo perdesi, perdenin karnişi. Avizenin ışığının yetişmediği yer; tozun ve gölgenin yuvası.'],
      [N, 'Nejat ilk gece söylemişti: geçen ay bir garsonun yüzüğü kaybolmuş ve perdenin karnişinde, Cevdet’in yuvasında çıkmıştı. Parlak ne görse kapar.', 'cevdet_dost'],
      [N, 'Kafesin mandalı yukarıda ve telin eğikliği oradan bir şeyin zorla geçirildiğini söylüyor. Bir kuş, gagasında ağır ve parlak bir şeyle, bu telin arasından kaç kere geçer?'],
      [N, 'Rüstem’in gözü de yukarıda. Bir saattir kafesin yem kabına bakıyordu, şimdi ilk kez yukarı bakıyor ve anlıyor; yüzü, hesabın nerede şaştığını sonunda gören bir adamın yüzü.'],
      [N, 'Leyla yanına gelip o da yukarı bakıyor ve gözleri büyüyor.'],
      ['leyla', 'Geçen hafta ben bu salondaydım. Tespihin ipini sahnenin önündeki masada dizdim. Küpemi o gün kaybettim. Burada. Bu perdenin dibinde.'],
      [N, 'Karniş yerden üç insan boyu yukarıda. Sahnenin kenarında basamaklarının yarısı çürük eski bir dekor merdiveni duruyor; Cevdet de kafesin içinden destek verircesine bir kere bağırıyor: “Hoş geldin!”'],
      [N, 'Masadaki herkes dönmüş, sizi izliyor; Tahsin ayağa kalkıyor, Rüstem’in yüzü bembeyaz. Ezana yirmi beş dakika var; oraya nasıl çıkacaksın?']],
      ipucu: 'Yuvaya giden üç yol var: kuşun yolu, merdivenin yolu, bir başkasının omzunun yolu. Hangisini seçtiğin, yukarıda ne bulursan bul, onu kimin elinin indireceğini belirler.',
      choices: [
        { t: 'Cebinden leblebi çıkar, kafesi aç: “Hadi Cevdet. Göster.”', to: 'c4b', set: 'cevdet_rehber', delil: 'leyla_kupe', guven: { leyla: +1 }, if: 'cevdet_dost' },
        { t: 'Çürük dekor merdivenine kendin tırman', to: 'c4b', set: 'karnise_cikti', delil: 'leyla_kupe', guven: { kadir: +1 } },
        { t: 'Leyla’ya dön, eğil: “Omzuma çık. Senden hafif kimse yok bu salonda.”', to: 'c4b', set: 'leyla_cikti', delil: 'leyla_kupe', guven: { leyla: +2, sahin: -1 }, if: 'leyla>=3' }] },

    // ---------- Üst kat: Tahsin ----------
    // ---------- Salon: tespih bulundu ----------
    c4b: { set: 'gazino', on: ['leyla', 'rustem', 'sahin', 'kadir'], lines: [
      [N, 'Kafesin kapısını açıyorsun. Cevdet eşikte bir an avucundaki leblebiye bakıyor, sonra kanatlarını açıp salonun üstünde bir tur atıyor ve perdenin karnişine konup gagasıyla bir şeyi çekiştiriyor.', 'cevdet_rehber'],
      [N, 'Yerden bakınca yalnızca bir parıltı görünüyor. Sonra Cevdet karnişin ucuna yürüyüp bir şeyi aşağı bırakıyor ve bal rengi bir dizi, havada kıvrılarak avuçlarının içine düşüyor.', 'cevdet_rehber'],
      [N, 'Merdivenin üçüncü basamağı ayağının altında çatırdıyor, dördüncüsü kırılıyor. Perdeye tutunuyorsun, toz yüzüne yağıyor ve bütün salon nefesini tutuyor.', 'karnise_cikti'],
      [N, 'Karnişin ucunda, tozun ve tüylerin arasında bir yuva var: kibrit çöpleri, bir sim parçası, bir şişe kapağı. Ve ortasında, kıvrılmış bir yılan gibi, bal rengi bir dizi kehribar.', 'karnise_cikti'],
      [N, 'Leyla omzuna çıkıyor; ayakkabılarını yine çıkarmış, çoraplı ayakları omuzlarında ve ağırlığı hiç yok gibi. Saçları yüzüne değiyor ve salonda kimse konuşmuyor, Şahin Reis bile.', 'leyla_cikti'],
      [N, 'Şahin Reis yerinden kalkıp kızının ayaklarına, senin omuzlarına bakıyor. Bir şey diyecek gibi oluyor, sonra ellerini iki yanına indirip yalnızca seyrediyor.', 'leyla_cikti'],
      [N, 'Leyla elini karnişin içine sokup bir şey çıkarıyor, sonra bir şey daha. Aşağı inerken gülüyor; korkudan mı sevinçten mi, kendisi de bilmiyor.', 'leyla_cikti'],
      [N, 'Tespih bu: yirmi dokuz tane, bal rengi ipeğin üstünde. Ucu kesik, düğümleri yerinde; Leyla’nın attığı düğümler.'],
      [N, 'Tespihin ilmeğine küçük, gümüş, eski bir küpe takılmış. Leyla’nın kulağındakinin eşi; bir hafta önce bu salonda kaybolan.'],
      [N, 'Leyla küpeyi avucuna alıyor ve hiçbir şey söylemiyor. Gözleri doluyor; avucunu kapatıyor.'],
      [N, 'Salonda bir uğultu yükseliyor. Şahin Reis yerinden kalkmıyor ama gözü tespihte; babasının tespihi, yirmi dokuz tane, bir yabancının avucunda.'],
      [N, 'Rüstem’in yüzü bembeyaz; bir saattir aradığı şeyi başkasının elinde görüyor. Kafesin yem kabını o boşaltmıştı ve içi boştu; kuşun yuvası aklına hiç gelmemişti.'],
      [N, 'Kadir Baba cevizini bir kere döndürüp duruyor ve sana bakıyor. Bakışı, “Şimdi ne yapacaksın?” diye soruyor.'],
      ['sahin', 'Tespihi bulan, tespihi alan olabilir. Bunu biliyorsun, değil mi? Kuşun yuvasına kim koydu, sen mi, kuş mu?'],
      [N, 'Cevdet karnişin ucunda tüylerini kabartıp salona “Hoş geldin!” diye bağırıyor. Sonra kimse beklemezken “Sus kuzum!” diyor ve Rüstem’in omuzları bir karış aşağı iniyor.'],
      [N, 'Leyla annesinin küpesini parmaklarının arasında çeviriyor; kırık değil, eğri değil, bir kuşun yuvasında bir hafta beklemiş, hepsi bu. Bir şeyin kaybolması, bozulması demek değilmiş.'],
      [N, 'Tahsin masada kıpırdamadan oturuyor, yalnızca purosunu ağzından alıp makasın yanına koyuyor. Elleri boş kalınca ne yapacağını bilemiyor ve onları dizlerinin üstünde birleştiriyor.'],
      [N, 'Tespihi avucunda kapatıyorsun; ezana kadar masaya koymayacaksın. Şahin Reis bunu anlıyor ve başını hafifçe sallıyor: ezanda.'],
      [N, 'Merdivenin başında Tahsin duruyor. “Bir dakika” diyor sana, “yalnızca bir dakika, yukarıda; Şahin ağabey izin verdi.” Şahin Reis başını sallıyor; bir şey bilmiyor gibi, ya da bilmek istemiyor gibi.']],
      next: 'c5' },

    c5: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Üst katta lamba sallanıyor, yeşil çuhanın üstünde iskambil destesi duruyor. Tahsin kapıyı kapatıp purosunu ağzından alıyor ve masaya koyuyor; bu gece ilk kez ağzı boş.'],
      [N, 'Duvardaki eski fotoğrafta Mualla Hanım sahnede, Hüsnü Reis ön masada tespihiyle, genç Kadir arka masada. Tahsin fotoğrafa bir an bakıp sırtını dönüyor.'],
      ['tahsin', 'Babam o gece beni de götürmüştü. On yaşındaydım. Ağabeyim ön masada babamın yanındaydı, ben arkada, garsonların yanında. Hep arkadaydım. Hesap tutan arkada durur.'],
      ['tahsin', 'Evladım. Kısa konuşacağım. Ben kâtibim. Kâtipler uzun konuşmaz, uzun yazar.'],
      [N, 'Kadir Baba’nın gece kapattığı en üstteki kâğıdı Tahsin parmağının ucuyla çeviriyor: maça kızı. Gülümsüyor, sanki eski bir tanıdığı görmüş gibi.'],
      ['tahsin', 'Elinde ne olduğunu biliyorum. Tespih elinde. Kâğıt elinde ya da aklında. Benim makasımı gördün. Saniye’nin defterini gördün ya da görmedin, fark etmez; Rüstem gördüğünü sanıyor, o da yeter.'],
      ['tahsin', 'Makasımı herkesin önünde istedin. Ağabeyim bunu sana affetmeyecek. Ben ettim bile. Kâtipler kin tutmaz, kayıt tutar.', 'makas_acik'],
      ['tahsin', 'Yeğenimi kullandın. Tırnağı kırılmış. Leyla’nın tırnağı hiç kırılmaz; onarım yapan eller kırılmaz. Akıllıca. Ağabeyim fark etmedi. Ben ettim.', 'makas_leyla'],
      ['tahsin', 'Makasımı istemedin. Nejat’ı gösterdin. Belki hâlâ öyle düşünüyorsundur. Belki bu odaya bunun için çağırdım seni; düşünmeye devam et diye.', 'nejat_suclandi'],
      ['tahsin', 'Şimdi bana bir şey söyle. Sen bu gece kimi kurtarmak istiyorsun? Kadir’i mi? Şahin’i mi? Yoksa kendini mi?'],
      [N, 'Tahsin yeleğinin cebinden kalın, ağzı kapalı bir zarf çıkarıp masaya, iskambil destesinin yanına koyuyor. Zarf, içindekinin ağırlığıyla çuhaya hafifçe gömülüyor.'],
      ['tahsin', 'Ambarın parası çok. İki aileye kalsa yirmi yıl daha kavga ederlerdi, ambar çürürdü. Biz onu kurtardık. Mavi Körfez ödedi. Bu zarf senin payın. Tespihi bana ver. Ezanda masaya ben koyarım; derim ki karnişte buldum. Herkes barışır. Kimse hırsız olmaz. Sen de, ben de.'],
      [N, 'Tahsin bunu söylerken sesi hiç yükselmiyor, gözlüğünün arkasındaki gözleri sakin. Tek kıpırdayan şey parmağı; puro makasının zincirini çevirip duruyor.'],
      ['tahsin', 'Sözleşme mi? Sözleşme kimsenin görmediği bir kâğıt olarak kalır. Ambar Mavi Körfez’in olur. Barış imzalanır. Kimse ölmez. Rüstem gider, ben kalırım. Hesap ortada.'],
      [N, 'Tahsin’in arkasındaki pencereden Eski Ambar görünüyor ve çatısının üstünde gökyüzü ağarmaya başlamış. Yirmi yıl çürümüş bir bina, bir gecede herkesin peşine düştüğü bir hazine oluvermiş.'],
      [N, 'Zarf masada, tespih avucunda. Aşağıdan ezanın ilk cızırtısı geliyor, müezzin mikrofonu deniyor; ne yapacaksın?']],
      ipucu: 'Bu adam sana iki şey satıyor: bir zarf ve bir sessizlik. Hangisini aldığın, masada kimin konuşacağını; hangisini reddettiğin, kimin susacağını belirler.',
      choices: [
        { t: 'Zarfı masadan Tahsin’in önüne it: “Hesap ezanda ortada olacak.”', to: 'c5r', set: 'tahsin_ret', guven: { sahin: +1 } },
        { t: 'Zarfı al, cebine koy; tespihi vermeden kapıya yürü', to: 'c5r', set: 'tahsin_oyun', guven: { kadir: +1, sahin: -1 } },
        { t: 'Tespihi havaya kaldır: “Bu benim elimde. Ezanda kimin elinde olacağına ben karar veririm.”', to: 'c5r', set: 'tespih_gosterdi', guven: { kadir: -1 } }] },

    // ---------- Salonun penceresi: Leyla ----------
    c5r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin zarfı geri alıyor ama cebine koymuyor, masanın üstünde, elinin altında tutuyor. “Yazık” diyor; Rüstem de aynen böyle demişti, iki aileden iki adam, aynı kelime.', 'tahsin_ret'],
      [N, 'Zarfı cebine koyuyorsun ve Tahsin’in yüzüne bir rahatlama yayılıyor. Sonra tespihi vermeden kapıya yürüdüğünü görünce o rahatlama donuyor; “Evladım” diyor ve sen kapıyı arkandan kapatıyorsun.', 'tahsin_oyun'],
      [N, 'Tespih lambanın altında, avucunun içinde sallanıyor. Tahsin ona bakıyor ama uzanmıyor, uzanmayacağını da biliyorsun, çünkü ellerini kirletmeyi sevmez; “Peki” diyor, “ezanda.”', 'tespih_gosterdi'],
      [N, 'Kapıdan çıkarken arkana bakıyorsun. Tahsin iskambil destesini topluyor, kartları tek tek, köşelerini hizalayarak diziyor ve son kâğıdı koyarken eli bir an duruyor.']],
      next: 'c6' },

    c6: { set: 'gazino', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Merdivenin ortasında duruyorsun ve avucundaki tespih ılık. Kehribar insan elinde ısınır, derdi Kadir Baba; bu tespih bu gece kaç elde ısındı, kim bilir?'],
      [N, 'Merdivenden iniyorsun. Salonun büyük penceresinin perdesi aralanmış ve deniz tarafında gökyüzü morarmaya başlamış; gece bitmiyor, yalnızca rengini değiştiriyor.'],
      [N, 'Salonda herkes kendi yerine çekilmiş, kimse kimseyle konuşmuyor. Garsonlardan biri masaya taze su getiriyor ve Şahin Reis kadehini kendisi dolduruyor.'],
      [N, 'Leyla pencerenin önünde, sırtı salona dönük. Küpeyi takmamış, avucunda tutuyor ve camın üstünde nefesinin buğusu duruyor.'],
      [N, 'Yanına geçiyorsun ve ikiniz de denize bakıyorsunuz. Eski Ambar’ın çatısı aydınlanan gökyüzüne karşı simsiyah; iskelede arabaların farları hâlâ yanık, kimse söndürmeyi akıl etmemiş.'],
      ['leyla', 'Annemin küpesi bir kuşun yuvasında bir hafta bekledi. Dedemin tespihi bir gece. İkisini de aynı gün geri aldım. Sence bu bir şey mi demek?'],
      [N, 'Leyla senin çakmağını cebinden çıkarıp bu gece ilk kez yakıyor. Alev camda iki kere görünüyor; biri içeride, öbürü dışarıda, denizin üstünde.', 'cakmak_leylada'],
      ['leyla', 'Geri vermeyeceğim dedim. Ama artık bir sebebi kalmadı. Bir daha konuşmamız için bir bahane lazımdı. Bahaneye gerek kalmadı galiba.', 'cakmak_leylada'],
      ['leyla', 'Arka sokakta sordun ya. Bu gece biterse yine düşman mı olacağız diye. Bitiyor. Cevabı hâlâ bilmiyorum. Ama sormanı sevdim.', 'leyla_yakin1'],
      ['leyla', 'Şarkının devamını uydurmuştun. Kimse eğilip almadı, kaldı orada sabaha. Sabah oldu. Biri eğilip aldı.', 'leyla_sarki'],
      ['leyla', 'Rüstem’i bana söylemiştin. Kendi ailene rağmen. Bunu kimseye anlatmadım. Anlatmayacağım da.', 'leyla_biliyor'],
      ['leyla', 'İşin var demiştin. İşin bitiyor. Sonra ne yapacaksın?', 'leyla_geri'],
      [N, 'Leyla başını camdan çekip sana dönüyor; pencerenin morumsu ışığında yüzü yorgun ve çok genç. Bu gece kimse kendi yaşında değil.'],
      ['leyla', 'Bir şey söyleyeyim mi? Avrupa’da eski eşya onarmayı öğrendim. Kırık bir şeyi onarırken yeni gibi yapmazsın. Kırığı görünür bırakırsın; bu bir kere kırıldı, ama hâlâ burada, dersin.'],
      ['leyla', 'Dedemin tespihini yeniden dizerken düğümleri babaannemin ipeğiyle attım. Babam görmedi bile. Bu gece belki ailelerimiz de böyle. Kırık ama burada.'],
      [N, 'Masadan Kadir Baba’nın sesi geliyor, “{evlat}, vakit”; aynı anda Şahin Reis’in sesi, “Leyla.” İki ses, iki ayrı taraftan, tıpatıp aynı anda.'],
      [N, 'Pencerenin pervazında Leyla’nın elinin yanında senin elin duruyor, aralarında bir parmaklık boşluk var. Kimse o boşluğu kapatmıyor, kimse de açmıyor.'],
      [N, 'Leyla avucunu açıyor, küpe orada ve onu sana uzatıyor; kulağına takmanı mı istiyor, saklamanı mı, anlamıyorsun. Ezana on beş dakika var; ne yapacaksın?']],
      ipucu: 'Ezan okunduğunda bu kadın ya senin yanında olacak ya babasının. Şimdi ona söylediğin şey, ezanda kendi ayaklarının nereye gideceğini belirler.',
      choices: [
        { t: 'Küpeyi kulağına tak: “Bir hafta yetti. Bir daha kaybolmasın.”', to: 'c7', set: 'kupe_takti', guven: { leyla: +1 } },
        { t: '“Ezandan sonra, ne olursa olsun, benimle gel.”', to: 'c7', set: 'leyla_davet', guven: { leyla: +1, kadir: -1 } },
        { t: 'Avucunu kapat, elini geri it: “Ezandan sonra yine iki ayrı masadayız Leyla.”', to: 'c7', set: 'leyla_veda', guven: { kadir: +1, leyla: -1 } }] },

    // ---------- Masa, ezan ----------
    c7: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'tahsin', 'rustem', 'leyla'], son: true, lines: [
      [N, 'Küpeyi kulağına takıyorsun; parmakların titriyor ve kilidi iki kere ıskalıyorsun. Leyla gülmüyor, kıpırdamıyor, bekliyor; üçüncüde oluyor ve iki küpe yıllar sonra ilk kez aynı yüzde buluşuyor.', 'kupe_takti'],
      [N, 'Leyla bir süre cevap vermiyor, sonra küpeyi senin avucuna bırakıp avucunu kendi eliyle kapatıyor. “Bunu ezandan sonra bana geri verirsin” diyor, “o zaman cevabımı da veririm.”', 'leyla_davet'],
      [N, 'Leyla elini geri çekip küpeyi kendi kulağına, kendi eliyle, tek seferde takıyor. “Haklısın” diyor, sonra babasının yanına yürüyor ve arkasına bakmıyor.', 'leyla_veda'],
      [N, 'Salonun ışıkları bu sefer bütün avizede yanıyor; Nejat gece boyunca patlak ampulleri değiştirmiş ve kimse ne zaman yaptığını görmemiş. Yirmi yıl sonra avize ilk kez tam.'],
      [N, 'Masa, son kez. Beyaz örtünün üstünde yarım bir K harfi, lacivert bir mendil, bir imame, bir tane; senin avucunda da yirmi dokuz tane daha.'],
      [N, 'Kadir Baba bir uçta, elinde tek ceviz; öbür ceviz senin cebinde. Şahin Reis öbür uçta, su kadehi önünde, yüzüğü parmağında, ama çevirmiyor.'],
      [N, 'Tahsin ağabeyinin sağında, purosu ağzında değil, masanın üstünde makasın yanında. Rüstem bu sefer kapının yanında değil; dayısının arkasında, Kadir Baba’nın adamlarından ikisinin arasında duruyor.'],
      [N, 'Saniye Hanım vestiyerin önünde, kareli defter göğsünde, iki elinin altında. Sana bakıp bir kere, yalnızca bir kere başını sallıyor.', 'saniye_para'],
      [N, 'Saniye Hanım vestiyerin önünde, kareli defteri göğsünde. Sana bakmıyor, defterine bakıyor; defter zaten konuştu.', '!saniye_para'],
      [N, 'Nejat sahnenin kenarında, Mualla Hanım’ın plak kabını tutuyor. Elinde bir kâğıt daha var, Tahsin’in kendi eliyle yazdığı not; tanık olarak geldi.', 'nejat_tanik'],
      [N, 'Nejat yok, pikabın başı boş. Kaçtı mı, yokuşun başında mı bekliyor, kimse bilmiyor.', 'nejat_kacti'],
      [N, 'Ceketinin iç cebinde Tahsin’in zarfı var ve ağırlığı göğsüne çöküyor. Tahsin sana bakmıyor; bakmasına gerek yok.', 'tahsin_oyun'],
      [N, 'Kadir Baba’ya iskelede yürümüştün ve şimdi onun sağındasın; on iki yıldır durduğun yerde değil, masada, yanında. Sandalyeyi kendisi çekti.', 'kadire_yurudu'],
      [N, 'Leyla’yı babasına sen teslim etmiştin ve Şahin Reis bunu unutmadı; masaya otururken sana kısa bir baş selamı verdi. Kadir Baba bunu da gördü, tabii ki.', 'sahine_yurudu'],
      [N, 'İskelede iki ailenin arasında kalmıştın, masada da öyle; sandalyen tam ortada, iki reisin arasında, kimsenin tarafında değil.', 'ortada_kaldi'],
      [N, 'Kadir Baba’ya Rüstem’in adını gece söylemiştin ve kanıtın varsa getir demişti. Şimdi yeğenine değil, senin ellerine bakıyor; getirdin mi?', 'kadire_rustem'],
      [N, 'Kadir Baba’ya Leyla için kafa tutmuştun. Şimdi Leyla masanın öbür ucunda, Kadir Baba senin tarafında ve ikisi de sana bakıp bekliyor.', 'leyla_savundu'],
      [N, 'Kafeste Cevdet yeniden tünekte. Kapısı açık kalmış ama çıkmıyor; başını bir yana yatırmış, masayı bir hakem gibi izliyor.'],
      [N, 'Leyla’nın gözü sende. Kendi ayaklarının hangi tarafa gideceğini bilmiyor; seninkileri bekliyor.', 'leyla>=4'],
      [N, 'Kadir Baba’nın gözü yeğeninde değil, sende. On iki yıldır kapıya o bakar, sen onun sırtına; bu sabah ilk kez ikisi birden sana bakıyor.', 'kadir>=4'],
      [N, 'Ve ezan başlıyor.'],
      [N, 'Önce yokuşun başındaki minareden, ince ve uzun; sonra iskelenin öbür yakasından, daha kalın ve daha yakın; sonra uzaktan bir üçüncüsü. Sesler pencerelerden girip salonun tavanında birbirine karışıyor.'],
      [N, 'Kimse kıpırdamıyor. Şahin Reis gözlerini kapatıp dudaklarını kıpırdatıyor, Kadir Baba cevizini masaya bırakıp ellerini dizlerinin üstüne koyuyor; iki adam aynı anda aynı şeyi yapıyor, tıpkı yirmi yıl önce bu salonda yaptıkları gibi.'],
      ['sahin', 'Ezan okunuyor. Racon belli. Bu masada ya tespih var ya sen. Hangisi?'],
      [N, 'Avucunu açıp tespihi lacivert mendilin üstüne bırakıyorsun; yirmi dokuz tane. Salonda bir uğultu yükseliyor ve Şahin Reis’in eli bir an havada kalıyor, ama dokunmuyor.'],
      [N, 'Leyla’nın dudaklarından ne kelime ne nefes olan bir ses çıkıyor. Tespih otuz üç taneydi: burada yirmi dokuz, mendilde bir, masanın altında üç kalmıştı; hepsi bu salonda ve hiçbiri bu salondan çıkmadı.'],
      ['sahin', 'Tespih masada. Ama tespihi masaya koyan, onu almış olabilir. Şimdi söyle: kim aldı? Kanıtınla söyle. Kanıtın yoksa sus. Susarsan seni alırım.'],
      ['kadir', 'Söyle {evlat}. Kim olursa olsun.'],
      [N, 'Masadaki herkes sana bakıyor. Rüstem’in çenesi kıpırdıyor ama bu sefer nane şekeri yok; Tahsin’in parmağı makasın zincirinde. Ağzını açıyorsun.'],
      [N, 'Ve Cevdet bağırıyor.'],
      [N, 'Hoş geldin demiyor, Barış demiyor; kırk yıldır bu salonda kimsenin ondan duymadığı bir kelime çıkıyor gagasından: “Yangın! Yangın!”'],
      [N, 'Herkes kafese dönüyor. Cevdet tünekte kanatlarını çırpıyor, başı pencereye dönük ve Leyla’nın yüzü pencerenin camında turuncuya boyanmış.'],
      ['leyla', 'Ambar.'],
      [N, 'Pencereye koşuyorsun. Aşağıda, denizin kenarında, Eski Ambar’ın çökük çatısından alev çıkıyor; önce bir dil, sonra bir duvar, kıvılcımlar morarmış gökyüzüne uçuşuyor.'],
      [N, 'İskelenin tahtaları alevin ışığında kıpkızıl. Hâlâ yanık duran araba farları, yangının yanında birden sönük ve gülünç görünüyor.'],
      [N, 'Masada sandalyeler devriliyor. Şahin Reis’in adamları kapıya koşuyor, Kadir Baba’nınkiler arkalarından; yirmi yılın iki düşman ordusu aynı kapıdan, omuz omuza çıkıyor.'],
      ['kadir', 'Ambarda kimse var mı? Bizden kimse kaldı mı orada?'],
      ['rustem', 'Ben buradayım dayı! Bütün gece buradaydım, herkes gördü, ben buradayım!'],
      [N, 'Ona kimse bir şey sormamıştı. Rüstem bunu söyledikten sonra fark ediyor ve ağzını kapatıyor; ama söz bir kere çıktı.'],
      [N, 'Tahsin yerinden kalkmamış, yüzü kâğıt gibi. Bu gece ilk kez gözlüğünü silmeyi unutuyor; sonra kalkıp yanına geliyor ve buz gibi parmaklarıyla kolunu tutuyor.'],
      ['tahsin', 'Ben yakmadım. Duyuyor musun evladım? Bu benim hesabımda yoktu. Bu benim defterimde hiç yoktu.'],
      [N, 'Tahsin’in gözlerinde gördüğün şey yalan değil, korku. Hesabının bir satırının kendi elinden çıkıp başka bir ele geçtiğini gören bir kâtibin korkusu.'],
      [N, 'Şahin Reis lacivert mendilin uçlarını tespihin üstüne kapatıp düğümlüyor ve paltosunun iç cebine koyuyor. Sonra sana bakıyor.'],
      ['sahin', 'Ezan bitti. Hesap bitmedi. Kimse bu salondan benim iznim olmadan bir yere kaybolmasın. Sen hele hiç.'],
      [N, 'Denizden uzun, tek bir düdük sesi geliyor. Pencereden baktığında ambarın iskelesinden ayrılan beyaz bir vapur görüyorsun; ışıkları yanık, bacası dumansız ve bu saatte bu iskeleye hiçbir vapur uğramaz.'],
      [N, 'Leyla da görüyor ve elini cama koyuyor. Vapur yangının ışığında bir an pembeleşiyor, sonra sisin içine girip kayboluyor.'],
      [N, 'Kafeste Cevdet sesini alçaltıyor. Artık bağırmıyor; kendi kendine, bir şarkının ilk notası gibi aynı kelimeyi tekrarlıyor: “Yangın. Yangın.”'],
      [N, 'Eski Ambar yanıyor; yirmi yıldır kimsenin girmediği, bu gece ise herkesin girdiği bina. İçinde ne vardı, ve onu tam ezan okunurken kim yaktı?']],
      gelecek: 'Gelecek bölümde: Eski Ambar kül oluyor, Şahin Reis yedi günlük bir mühlet veriyor ve dumanın içinden iskeleye beyaz bir vapur yanaşıyor. Mavi Körfez’in sahibi sonunda yüzünü gösteriyor.' }
  }
};
