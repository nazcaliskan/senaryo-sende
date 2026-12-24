import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 2: "Savcı Bey Hatta"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ev/safak (dairen), sokak/safak (Yeldeğirmeni), apartman (Sabahat Teyze'nin apartmanı), ev (Sabahat Teyze'nin salonu),
//   vapur_guverte (Kadıköy-Eminönü), resmi_daire (Vatan, Dolandırıcılık Büro), kafe (çiğ köfteci), ofis (Kargoyol), sokak/gece.
// KARAKTERLER: kuzey, duru, sabahat, fusun, rustem, serkan, cuneyt (telefonda).
// Okunan önceki bayraklar: kapi_iceri / kapi_esik / kapi_duru, tel_oyna / tel_gercek / tel_155, cagri_uzun.
// Bu bölümün bayrakları:
//   fusun_tatli / fusun_kacamak                 merdivende Füsun Hanım'ın sorgusu
//   teyze_teselli / teyze_dogru / teyze_soru    Sabahat Teyze'nin utancına
//   savci_not / savci_sabahat / savci_sen       Savcı Bey arayınca (not: delil script)
//   yem_sen / yem_kuzey / yem_yok               Rüstem'in planı (3. bölümde teslimatı kim yapacak)
//   vapur_simit / vapur_sus                     vapurda Kuzey

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Metrobüste çantan Kuzey’inkiyle karıştı. İçinden bir altın günü kasası çıktı.'],
    ['Arkasında “SAVCI BEY ARARSA AÇ” yazan bir telefon da.'],
    ['Telefonu açtın, yaşlı bir sesle “Buyurun Savcı Bey” dedin.', 'tel_oyna'],
    ['Gece Kuzey kapına geldi. İçeri aldın.', 'kapi_iceri'],
    ['Gece Kuzey kapına geldi. Çantaları eşikte değiştiniz.', 'kapi_esik'],
    ['Kuzey’in babaannesi Sabahat Teyze, Savcı Bey denen birine altınları vermek üzereydi.']],
  gorevler: [
    { id: 'c2_savci', ad: 'Savcı Bey hatta', alt: 'Dolandırıcı bir çağrı merkezi gibi çalışıyor. Sen de bir çağrı merkezinde çalışıyorsun. Metni çöz.',
      adimlar: [{ id: 'fusun', ad: 'Füsun Hanım’ı kapıda atlat' }, { id: 'not', ad: 'Savcı Bey’in metnini yaz' }, { id: 'rustem', ad: 'Başkomiser’e doğru şeyi göster' }], gerek: 2,
      odul: { guven: { rustem: +1 }, not: 'Başkomiser sana daha çok güveniyor · sezon ipucu: Savcı Bey’in bekleme müziğinin on dördüncü saniyesinde bir hıçkırık var.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g2soguk, bekleme müziği), Sabahat Teyze'yle börek başında uzun konuşma
    // (g2sabahat), vapurda süreli karar (b6), Başkomiser'e göster (g2kanit), Duru'yla yazışma (g2duru).
    g2soguk: { set: 'ev', mood: 'safak', soguk: true, lines: [
      [N, 'Bir telefon hoparlörde. Bir bekleme müziği. Dört nota, sonra yine aynı dört nota.'],
      [N, 'On dördüncü saniyede bir hıçkırık. Müzik bir an tökezliyor, sonra devam ediyor.'],
      [N, 'Bu hıçkırığı bir yerden tanıyorsun. Nereden olduğunu henüz bilmiyorsun. Kulağın biliyor.'],
      [N, 'Bu müziği dinlemek için önce Yeldeğirmeni’nde ikinci kattaki menekşeli bir kapıyı geçmen gerekecek.']],
      next: 'b0' },

    g2sabahat: { set: 'ev', on: ['sabahat', 'kuzey'], tepki: [
      { satir: 3, secenekler: [{ t: 'Kırk yıl mı!', y: 1, ifade: 'saskin', cevap: 'Kırk bir. Biri yarım kaldı.' }, { t: '(börek al)', y: 0 }, { t: 'Gelinlik eski moda.', y: -1, cevap: 'Eski değil. Zamansız.' }] },
      { satir: 9, secenekler: [{ t: 'Sizin suçunuz değil.', y: 1, ifade: 'uzgun', cevap: 'Öyle diyorlar. İnanmak zor.' }, { t: '(elini tut)', y: 1, ifade: 'gulumse' }, { t: 'Dikkat etmek lazımdı.', y: -1, ifade: 'kizgin', cevap: 'Biliyorum. Kırk yıl iğneye dikkat ettim.' }] }], lines: [
      [N, 'Sabahat Teyze bir börek daha koyuyor tabağına. Sen daha birincisini bitirmedin. Bu evde tabak boş kalmaz.'],
      ['sabahat', 'Ye. Zayıfsın. Çağrı merkezinde yemek molası kaç dakika? On beş mi? On beş dakikada insan yemek yemez, yutar.'],
      [N, '“On iki” diyorsun. Sabahat Teyze dilini şaklatıyor.'],
      ['sabahat', 'Ben kırk yıl gelinlik diktim. Bir gelinlik iki ay sürer. Acele eden gelinin eteği kısa kalır.'],
      [N, '“Kaç gelinlik diktiniz?” diyorsun. Sabahat Teyze dikiş makinesine bakıyor. Örtüsünün altında bir şekil.'],
      ['sabahat', 'Dört yüz on iki. Bir tanesini bitiremedim. Kız düğünden bir hafta önce vazgeçti. Gelinlik hâlâ dolapta.'],
      [N, 'Kuzey pencereden bakıyor. Bu hikâyeyi biliyor. Bir şey demiyor. Babaannesinin sesine bırakıyor.'],
      ['sabahat', 'Savcı Bey ilk aradığında çok kibardı. Kırk yılda bana kimse “efendim” demedi o kadar. Kibarlığa kandım.'],
      [N, '“Kibar biri dolandırıcı olamaz diye mi düşündünüz?” diyorsun. Yavaşça.'],
      ['sabahat', 'Kibar biri kötü olamaz sandım. Yetmiş dört yaşında öğrendim. Kibarlık da bir kumaş. Altına ne dikersen.'],
      [N, 'Sabahat Teyze çayını karıştırıyor. Kaşık bardağa değmiyor. Kırk yıllık bir terzinin eli titremez. Bugün titriyor.'],
      ['sabahat', 'Sen o telefonu açınca ne diyecekmişim, öğret bana. Bu sefer metni ben bileyim.']],
      next: 'b4' },

    g2kanit: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      ['rustem', 'Hoş geldiniz. Panoda kırk bir fotoğraf var, kırk bir dosya. Hepsi aynı Savcı Bey. Elinizde ne var? Yeni bir şey göster bana.']],
      ipucu: 'Başkomiser altını gördü, defteri gördü. Görmediği şey Savcı Bey’in kendisine ulaşan hat.',
      oyun: { tur: 'kanit', kim: 'rustem', soru: 'Başkomiser Rüstem’e ne gösteriyorsun?', esyalar: [
        { id: 'telefon', ad: 'Tuşlu telefon', t: 'Arkasında “SAVCI BEY ARARSA AÇ.” Gelen arama listesinde hep aynı numara.', sonuc: 'dogru', tepki: 'Rüstem telefonu çeviriyor. “İlk defa” diyor. “İlk defa hattın öbür ucu bizim elimizde.” Dürümünü bırakıyor.' },
        { id: 'metin', ad: 'Savcı Bey’in metni', t: 'Sabahat Teyze anlattı, sen yazdın: karşılama, kimlik doğrulama, korkutma, kapanış.', if: 'savci_not', sonuc: 'dogru', tepki: 'Rüstem kâğıdı okuyor. “Bu bir çağrı metni” diyor. “Bunu bir çağrı merkezi yazmış.” Sana bakıyor. Sen de ona.' },
        { id: 'defter', ad: 'Altın günü defteri', t: 'On iki kadın, her ay biri. Kareli sayfalar, kurşun kalem.', sonuc: 'yanlis', tepki: 'Rüstem defteri karıştırıyor. “Güzel bir altın günü” diyor. “Ama Savcı Bey burada yok.”' },
        { id: 'mandalina', ad: 'Ezik bir mandalina', t: 'Metrobüsten kalma. Çantanın dibinde.', sonuc: 'komik', tepki: 'Rüstem mandalinayı soyuyor. Yarısını Kuzey’e veriyor. “Delil değil” diyor. “Ama tatlı.”' }],
        sonucMetni: { dogru: 'Rüstem panoya kırk ikinci fotoğrafı asmıyor. Bir telefon numarası asıyor. Kırmızı iple.', yanlis: 'Rüstem defteri geri veriyor. Kibarca. Kibarlıktan artık tedirgin oluyorsun.', komik: 'Mandalina bitti. Başkomiser bir şey yazmadı ama gülümsedi.' } },
      choices: [
        { t: 'Başkomiser’e doğru şeyi gösterdin.', to: 'b7b', sonuc: 'dogru', adim: 'c2_savci.rustem' },
        { t: 'Başkomiser’e gösterecek bir şey bulamadın.', to: 'b7b' }] },

    g2duru: { set: 'sokak', on: ['kuzey'], lines: [
      [N, 'Çiğ köfteciden çıkarken telefonun titriyor. Duru. On ikinci kattan, kulaklığın altından, müşteri beklemedeyken yazıyor.']],
      ipucu: 'Duru seni koruyor. Ona yalan söylemek kolay, ama Duru yalanı sesinden değil, yazından da anlar.',
      oyun: { tur: 'sohbet', kim: 'duru', soru: 'Duru mesaide, sen yoksun.', akis: [
        ['duru', 'neredesin. serkan bey iki kere sordu'],
        ['duru', 'migren dedim. senin sesinle. telefonda. inandı'],
        { secenek: [
          { t: 'Benim sesimle mi? Duru sen bir dahisin.', y: 1, cevap: [['duru', 'biliyorum. tiyatro okulu yarım kaldı ama ses kaldı']] },
          { t: 'Emniyetteydim. Dolandırıcılık bürosunda.', y: 1, cevap: [['duru', 'NE'], ['duru', 'altınlar mı? akşam her şeyi anlatıyorsun']] },
          { t: 'Önemli değil, geliyorum.', y: -1, cevap: [['duru', 'önemli değilse neden migren dedim ben']] }] },
        ['duru', 'bu arada bekleme müziğimiz değişti mi sence. bugün bir yerden tanıdık geldi'],
        { secenek: [
          { t: 'Hangi müzik?', y: 0, cevap: [['duru', 'dört nota. hep aynı. bir yerde tökezliyor']] },
          { t: 'Dur. Ben de bir yerden tanıyorum.', y: 1, sonuc: 'muzik', cevap: [['duru', 'nereden?'], ['duru', 'akşam konuşalım. serkan geliyor']] },
          { t: 'Bütün bekleme müzikleri aynı.', y: -1, cevap: [['duru', 'değil. bizimki hıçkırıyor']] }] }],
        sonucMetni: { iyi: 'Duru bir kulaklık emojisi gönderiyor. Sonra bir kalp. Sonra “çabuk gel”.', orta: 'Duru “tamam” yazdı. Müşteri hattan düşmüş olmalı.', kotu: 'Duru yazmayı bıraktı. Yan masada bir sandalye boş, bir kulaklık sinirli.', muzik: 'Dört nota, bir hıçkırık. İki kulak aynı şeyi duydu.' } },
      choices: [
        { t: 'Duru’yla yazıştın.', to: 'b9' }] },

    b0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 2 · Savcı Bey Hatta', on: ['kuzey?kapi_iceri', 'duru?kapi_duru'], lines: [
      [N, 'Sabah altı buçuk. Uyumadın. Ya da uyudun ama rüyanda da bir telefon çaldı.'],
      [N, 'Kanepede Kuzey. Ayakkabıları kapının yanında, çorabındaki delik tavana bakıyor. Göğsünün üstünde bordo kese, iki eliyle tutuyor. Uykusunda bile.', 'kapi_iceri'],
      [N, 'Gece birde Kuzey gitti, altınlarla. Üçte bir mesaj attı: “Eve vardım. Araba peşimden gelmedi. Galiba.” “Galiba” kelimesi dört saattir ekranında.', 'kapi_esik'],
      [N, 'Yerde, kilimin üstünde Duru. Gece birde taksiyle geldi, pijamasının üstüne mont giyip. “Tanık yerinde durur” dedi. Şimdi horluyor. Yüzünde yeşil maskenin kalıntıları.', 'kapi_duru'],
      [N, 'Pencereden sokağa bakıyorsun. Beyaz araba yok. Sadece bir simitçi, bir çöp kamyonu, bir de iki kedi bir çöp poşetini paylaşamıyor.'],
      [N, 'Telefonun titriyor. Kuzey’den bir mesaj: “Babaannem seni görmek istiyor. Defteri okuyan kişiyi. Kahvaltıya. Sekizde. Kaçamazsın, adresini biliyor, sorma nereden.”', 'kapi_esik'],
      ['kuzey', 'Babaannem seni kahvaltıya çağırıyor. Defteri okuyan kişiyi görmek istiyormuş. Gece mesaj atmış: “O evladı getir. Kaçamaz, adresini biliyorum.” Nereden biliyor, bilmiyorum.', 'kapi_iceri'],
      ['duru', 'Altın günü teyzesi kahvaltıya mı çağırıyor? Ben de geliyorum. Teyzeler beni sever. Ben teyzelerin sevdiği tipim. Hep börekten bir dilim daha veriyorlar.', 'kapi_duru'],
      [N, 'Saat yedi. Bugün işe dokuzda gitmen lazım. Bugün denetim var. Bir de bir teyze, bir kese altın ve bir savcı.']],
      next: 'b1' },

    b1: { set: 'sokak', mood: 'safak', on: ['kuzey'], tepki: [{ satir: 3, secenekler: [{ t: 'Işıkçı titizliği.', y: 1, ifade: 'gulumse', cevap: 'Gölge sevmem. Hepsi bu.' }, { t: '(sokağa bak)', y: 0 }, { t: 'Paranoyak olmuşsun.', y: -1, cevap: 'Farları gördün mü dün?' }] }], lines: [
      [N, 'Yeldeğirmeni. Sabahın ilk güneşi duvarlardaki balinanın gözüne vuruyor. Bir fırının önünde kuyruk. Bir köpek kuyruğun en önünde, sırasını bekliyor.'],
      [N, 'Kuzey yanında yürüyor. Sırtında siyah çanta, askısında bant. Her köşede bir an duruyor. Arkasına bakıyor. Sonra yürüyor.'],
      [N, 'Bir apartmanın camında bir araba yansıyor. Beyaz. Kuzey donuyor. Araba geçiyor. İçinde bir anne, arka koltukta iki çocuk, biri camı yalıyor.'],
      ['kuzey', 'Dün gece dört kere pencereye baktım. Her geçen beyaz arabayı saydım. Kadıköy’de kırk bir beyaz araba var. Biri de bir cenaze arabasıydı.'],
      [N, 'Köşede bir simitçi. Kuzey iki simit alıyor. Birini sana uzatıyor. Kendisininkini ısırmıyor. Elinde tutuyor.'],
      [N, 'Bir apartman. Beş katlı, eski, cephesi pembe, sıvası dökülmüş. Kapının üstünde mermer bir levha: “Huzur Apartmanı · 1968.” Biri altına sprey boyayla yazmış: “Huzur yok.”']],
      next: 'b2' },

    b2: { set: 'apartman', on: ['fusun', 'kuzey'], tepki: [{ satir: 3, secenekler: [{ t: 'Çok güzel menekşeler.', y: 1, ifade: 'gulumse', cevap: 'Afrika menekşesi. Kaprisli.' }, { t: '(Kuzey’e bak)', y: 0 }, { t: 'Acelemiz var.', y: -1, cevap: 'Herkesin acelesi var.' }] }], lines: [
      [N, 'Merdiven boşluğu. Mermer, aşınmış. Bir sardunya kokusu. İkinci katta bir kapı aralık. Aralıkta bir göz.'],
      [N, 'Kapı tam açılıyor. Yetmişlerinde bir kadın. Sarıya boyalı saçlar sımsıkı bir topuzda. Kırmızı ruj, sabahın yedisinde. Elinde bir saksı menekşe, öbüründe bir su şişesi.'],
      [N, 'Kuzey kısık sesle: “Füsun Hanım.” Sonra daha kısık: “Bu ay altınları o alacak.”'],
      ['fusun', 'Kuzey! Sabahın köründe? Yanındaki kim? Nişanlın mı? Sabahat söylemedi. Sabahat bana hiçbir şey söylemiyor zaten. Dokuz yıldır kasa ama bir kere bile defteri göstermedi.'],
      [N, 'Füsun Hanım menekşeyi pervaza koyuyor. Seni baştan aşağı süzüyor. Ayakkabılarından başlıyor. Saçlarında bitiriyor.'],
      ['fusun', 'Sabahat üç gündür kapıyı açmıyor. Pazara inmiyor. Dün akşam kapının önünde bir saat bekledi, elinde bir kese, bir şey bekler gibi. Ne bekliyordu? Siz kimsiniz?'],
      [N, 'Kuzey bir şey diyecek. Diyemiyor. Füsun Hanım sana bakıyor. Sorunun sahibi sensin artık.']],
      ipucu: 'Füsun Hanım bir şey seziyor. Ona ne söylediğin, altın günü haberini kimden ne zaman alacağını belirler.',
      choices: [
        { t: '“Sabahat Teyze’nin dikiş müşterisiyim. Bir elbise.” Gülümse.', to: 'b2b', set: 'fusun_tatli', adim: 'c2_savci.fusun', guven: { sabahat: +1 } },
        { t: '“Bir kargo meselesi Füsun Hanım. Ben kargodanım.”', to: 'b2b', set: 'fusun_kacamak' }] },

    b2b: { set: 'apartman', on: ['fusun', 'kuzey'], lines: [
      [N, 'Füsun Hanım’ın gözleri kısılıyor. “Elbise mi?” diyor. “Sabahat beş yıldır dikiş dikmiyor. Gözleri. Ama sana dikiyorsa...” Bir an duruyor. “Bana da diksin. Bel seksen iki.”', 'fusun_tatli'],
      [N, 'Kuzey öksürüyor. Defterin arka kapağı aklına geliyor: “Yalan. 86.” Gülmemek için dudağını ısırıyorsun.', 'fusun_tatli'],
      [N, 'Füsun Hanım’ın kaşları kalkıyor. “Kargo” diyor. “Sabah yedide kargo. Ne kargosu? Sabahat bir şey mi sipariş etti? Sabahat internetten bir şey almaz, korkar.” Kapısını yarıya kadar kapatıyor. Gözü aralıkta kalıyor.', 'fusun_kacamak'],
      [N, 'Merdivenden çıkarken arkanızda Füsun Hanım’ın kapısı hiç kapanmıyor. Bir göz, bir menekşe, bir sessizlik.', 'fusun_kacamak'],
      [N, 'Üçüncü kat. Bir kapı. Kapının üstünde pirinç bir zil, yanında küçük bir kâğıt: “Dikiş alınmaz.” Kâğıdın altında bir kâğıt daha, yenisi: “Kimseye açmıyorum.”'],
      [N, 'Kuzey anahtarını çıkarıyor. Kapı içeriden zincirli. Kuzey zile basıyor. Üç kısa, bir uzun. Bir şifre.'],
      [N, 'İçeriden terlik sesleri. Yavaş. Zincir çözülüyor. Kapı aralanıyor.']],
      next: 'b3' },

    b3: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze. Küçük, ince, dimdik. Bembeyaz saç sımsıkı bir topuz. Mor bir hırka, düğmeleri ilikli, en üstteki dahil. Gözlerinin altı mor.'],
      [N, 'Salon. Dantel örtüler, bir duvar saati, bir vitrin dolusu fincan. Pencerenin önünde eski, siyah bir dikiş makinesi, üstünde bir örtü. Örtünün üstünde bir kedi değil, bir kedi biblosu.'],
      [N, 'Masada bir kahvaltı. Dokuz kişilik. Peynir, zeytin, reçel, börek, haşlanmış yumurta, bir de sigara böreği, hâlâ sıcak. Üç kişiye.'],
      ['sabahat', 'Otur evladım. Ye. Bir şey söylemeden önce ye. Aç adamla konuşulmaz. Benim babam öyle derdi. Rahmetli terziydi. Ben de terziyim. Emekli.'],
      [N, 'Oturuyorsun. Sabahat Teyze çayını dolduruyor. Elinin titrediği çaydanlığın ağzından belli. Bir damla örtüye düşüyor. Sabahat Teyze damlaya bakıyor. Uzun uzun.'],
      ['sabahat', 'Ben dolandırıldım mı evladım? Söyle. Kuzey söylüyor, inanmıyorum. Sen söyle. Sen kargodansın. Kargodakiler yalan söylemez. Hep “yarın gelecek” derler, yarın gelir.'],
      [N, 'Sabahat Teyze’nin elleri masanın üstünde. Kırışık, kemikli, iğne izli. Elli yıl başkalarının düğün elbisesini dikmiş eller.'],
      [N, 'Kuzey sana bakıyor. Bir şey istemiyor. Sadece bakıyor.']],
      ipucu: 'Bir kadın utancını masaya koydu. Ona nasıl cevap verdiğin, bu evin kapısının sana ne kadar açık kalacağını belirler.',
      choices: [
        { t: '“Siz dolandırılmadınız teyze. Altınlar burada. Dolandırılmak üzereydiniz. Fark büyük.”', to: 'b3b', set: 'teyze_teselli', guven: { sabahat: +2 } },
        { t: '“Evet teyze. Dolandırıldınız. Ama son anda Kuzey yetişti.”', to: 'b3b', set: 'teyze_dogru', guven: { sabahat: +1, kuzey: +1 } },
        { t: '“Önce bana anlatın. İlk telefon. Ne dedi, nasıl dedi, kelimesi kelimesine.”', to: 'b3b', set: 'teyze_soru', guven: { rustem: +1 } }] },

    b3b: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze bir şey demiyor. Bir sigara böreğini tabağına koyuyor. Sonra bir tane daha. Sonra sana bakıyor. “Fark büyük” diyor. “Doğru. Terzilikte de öyle. Kesilmeden önce kumaş kurtarılır. Kesildikten sonra ağlarsın.”', 'teyze_teselli'],
      [N, 'Sabahat Teyze başını eğiyor. Topuzu bir milim kayıyor. “Dolandırıldım” diye tekrarlıyor, kendi kendine. Sonra Kuzey’e dönüyor. “Sen yetiştin.” Elini Kuzey’in yanağına koyuyor. Dünkü tokadın olduğu yanağa.', 'teyze_dogru'],
      [N, 'Kuzey kıpırdamıyor. Gözleri bir anda doluyor. Başka yere bakıyor. Pencereye. Dikiş makinesine.', 'teyze_dogru'],
      [N, 'Sabahat Teyze gözlüğünü takıyor. Bir çekmeceden bir kâğıt çıkarıyor. Notlar. Her telefonun saati, kelimeleri. “Terziyim” diyor. “Ölçü alırım. Her şeyi yazarım.”', 'teyze_soru'],
      [N, 'Anlatıyor. Üç gün önce. Saat on bir. Önce bir kadın aramış, “Emniyetten arıyorum” demiş. Sonra bağlamış. Sonra bir erkek. Kibar. Çok kibar. Savcı Bey.'],
      ['sabahat', 'Önce bir müzik çaldı. Beklerken. “Hattınız aktarılıyor.” Sonra o geldi. “Sabahat Hanım, görüşmemiz kayıt altındadır” dedi. Ben de “Peki oğlum” dedim. Kayıt altındaymış. Ben de düzgün konuştum.'],
      ['sabahat', 'Kimliğim bir terör soruşturmasında çıkmış. Altınlarım şüpheliymiş. Emanete vermezsem el konulacakmış. Kimseye söylemeyecekmişim. Torunuma bile. Torunum da işin içinde olabilirmiş.'],
      [N, 'Sabahat Teyze Kuzey’e bakıyor. Kuzey ona. “Ben mi babaanne?” diyor. “Ben terör örgütünde mi?” Sabahat Teyze omuz silkiyor. “Sen dizide çalışıyorsun” diyor. “Ne bileyim. Dizide her şey olur.”']],
      next: 'g2sabahat' },

    b4: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Saat sekiz. Masanın ortasında tuşlu telefon. Kahvaltının ortasında. Bir zeytin tabağının yanında.'],
      [N, 'Telefon çalıyor. O marş. Ekranda: “SAVCI BEY.” Sabahat Teyze çayını bırakıyor. Kuzey ayağa kalkıyor. Sen elini uzatıyorsun.'],
      [N, 'Hoparlör. Önce bir müzik. Hafif bir piyano, bir keman, hep aynı dört nota. Sonra bir kadın sesi: “Hattınız aktarılıyor, lütfen bekleyiniz.”'],
      [N, 'Bu müziği bir yerden tanıyorsun. Bir yerden. Ama nereden?'],
      ['cuneyt', 'Sabahat Hanım, günaydın. Görüşmemiz kayıt altındadır. Dün akşam teslimat gerçekleşmedi. Sizi anlıyorum. Korkuyorsunuz. Korkmanız doğal. Ama bu korku soruşturmaya zarar veriyor.'],
      ['cuneyt', 'Dün akşam sesiniz biraz farklıydı Sabahat Hanım. Üşütmüşsünüz. Geçmiş olsun. Bol limonlu bir çay için.', 'tel_oyna'],
      ['cuneyt', 'Dün akşam telefonunuzu bir yabancı açtı. Bunu soruşturma dosyasına yazmak zorundayım. Yazmamamı istiyorsanız, bugün işbirliği yapacaksınız.', 'tel_gercek'],
      ['cuneyt', 'Dün akşam telefonu açmadınız. Ben de bir tutanak tuttum. “Şüpheli işbirliğinden kaçındı.” Bu tutanağı yırtmak benim elimde, Sabahat Hanım.', 'tel_155'],
      [N, 'Ses duruyor. Bir nefes. Bekliyor. Bir cevap bekliyor. Senden, Sabahat Teyze’den, birinden.']],
      ipucu: 'Bir ses konuşuyor ve bir cevap bekliyor. Kimin konuştuğu, bu sesin ne kadarını kayda geçirebileceğini belirler.',
      choices: [
        { t: 'Telefonu sessize al. Not defterini aç. Her kelimesini yaz. Sabahat Teyze konuşsun.', to: 'b4b', set: 'savci_not', adim: 'c2_savci.not', delil: 'script', guven: { rustem: +1 } },
        { t: 'Sabahat Teyze’ye fısılda: “Ona kızın. Kırk yılın terzisi gibi.”', to: 'b4b', set: 'savci_sabahat', guven: { sabahat: +2 } },
        { t: 'Telefonu al. Kendi sesinle: “Savcı Bey, sicil numaranız nedir?”', to: 'b4b', set: 'savci_sen', guven: { kuzey: +1 } }] },

    b4b: { set: 'ev', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze konuşuyor. Sen yazıyorsun. Karşılama. Kimlik doğrulama: “Doğum tarihinizi teyit eder misiniz?” Korku cümlesi. Rahatlatma cümlesi. Gizlilik cümlesi.', 'savci_not'],
      [N, 'Sabahat Teyze “Polise giderim” diyor, senin fısıltınla. Ses bir saniye bile duraksamıyor: “Polis de bizim ekipte hanımefendi. Gittiğiniz karakol da bu dosyayı biliyor.”', 'savci_not'],
      [N, 'Yazdıklarına bakıyorsun. Bir yerden tanıyorsun bunu da. Her şirketin eğitim günü. “İtiraz karşılama.” Müşteri “iptal” derse ne dersin. Müşteri “müdürünüzü isterim” derse ne dersin. Bu bir metin. Bir çağrı merkezi metni.', 'savci_not'],
      [N, 'Sabahat Teyze telefona eğiliyor. Gözlüğünü indiriyor. Kırk yıllık terzi sesiyle: “Bana bak oğlum. Ben kırk yıl gelinlik diktim. Kırk yıl kayınvalidelerle pazarlık ettim. Sen bana kayıttan bahsetme. Benim de defterim var.”', 'savci_sabahat'],
      [N, 'Hat bir an susuyor. Sonra ses, biraz daha yavaş: “Sabahat Hanım, sinirlenmeniz anlaşılır. Sizi yarım saat sonra yeniden arayacağım. Sakinleşin.” Hat kapanıyor. Sabahat Teyze telefona bakıyor. “Kapattı” diyor. Gururla.', 'savci_sabahat'],
      [N, '“Savcı Bey, sicil numaranız nedir?” Bir sessizlik. Sonra çok tatlı bir ses: “Sicil numaram dosyanızda yazılı, hanımefendi. Dosyanızı açarsanız görürsünüz.” Sabahat Teyze’nin dosyası yok.', 'savci_sen'],
      [N, '“Hangi adliye?” diye soruyorsun. “İstanbul” diyor. “Hangisi? Anadolu mu, Bakırköy mü, Çağlayan mı?” Bir saniyelik boşluk. Hat kapanıyor. Kuzey sana bakıyor. Bir kaşı kalkmış. “Bunu nereden öğrendin?”', 'savci_sen'],
      [N, '“Çağrı merkezinde çalışıyorum” diyorsun. “Biri metinden çıkınca hemen anlarız.” Kuzey yavaşça başını sallıyor. Bir şey not eder gibi.', 'savci_sen'],
      [N, 'Telefon ekranında bir mesaj beliriyor: “Bugün saat on yedide yeni talimat. Emanet hazır olsun. Aksi halde tutuklama kararı çıkacaktır.”']],
      next: 'b4c' },

    b4c: { set: 'ev', on: ['sabahat', 'kuzey'], tepki: [{ satir: 2, secenekler: [{ t: 'Gideceğiz teyze.', y: 1, ifade: 'endiseli', cevap: 'Gitmeyeceksiniz dedim!' }, { t: '(çayını iç)', y: 0 }, { t: 'Sizin kararınız.', y: -1, cevap: 'Benim kararım, benim kasam.' }] }], lines: [
      [N, 'Kuzey ceketini alıyor. “Polise gidiyorum” diyor. “Şimdi. Altınlarla.”'],
      [N, 'Sabahat Teyze kalkıyor. Küçük ama kapının önüne geçiyor. Kollarını açıyor. Bir kapı gibi.'],
      ['sabahat', 'Gitmeyeceksin. Polis gelirse apartman görür. Apartman görürse Füsun görür. Füsun görürse altın günü dağılır. Dokuz yıl, on iki kadın. Bir kere bile bir çeyrek eksik olmadı.'],
      ['kuzey', 'Babaanne, adam tutuklama kararı diyor. Sana. Yetmiş dört yaşında bir terziye.'],
      ['sabahat', 'Tutuklasın. Ben de ona bir tutanak tutarım.'],
      [N, 'Kuzey sana bakıyor. Yardım istiyor. Sabahat Teyze de sana bakıyor. O da yardım istiyor. Aynı odada, iki ayrı yardım.'],
      [N, 'Telefonuna bir bildirim düşüyor. Bilinmeyen bir numara. “Başkomiser Rüstem. Dün gece 155’ten konuştuk. Dokuzda bekliyorum. Çanta da gelsin.”', 'tel_155'],
      [N, '“Polise değil” diyorsun sonunda. “Polis gelmeyecek. Biz gideceğiz. Kimse görmeden. Vapurla. Ben gelirim, Kuzey gelir. Apartmandan kimse bilmez.”'],
      [N, 'Sabahat Teyze bir süre sana bakıyor. Sonra kollarını indiriyor. “Kimse görmeden” diyor. “Füsun da görmeden.” Keseyi bir pazar çantasına koyuyor, üstüne bir demet maydanoz. “Kamuflaj” diyor. “Dizilerde öyle yapıyorlar.”']],
      next: 'b5' },

    b5: { set: 'apartman', on: ['fusun'], lines: [
      [N, 'Merdivenden iniyorsunuz. Pazar çantası Kuzey’in elinde. Maydanozlar her basamakta sallanıyor.'],
      [N, 'İkinci kat. Kapı aralık. Göz aralıkta.'],
      ['fusun', 'Kuzey, pazara mı? Sabah sekizde? Pazar perşembe. Bugün salı.'],
      [N, 'Kuzey donuyor. Maydanozlara bakıyor. Füsun Hanım da maydanozlara bakıyor. Uzun bir sessizlik.'],
      [N, '“Eminönü’ne” diyorsun. “Mısır Çarşısı. Sabahat Teyze bir elbise için düğme istedi. Sedef.” Füsun Hanım’ın gözleri parlıyor. “Sedef mi?” diyor. “Bana da al. Yedi tane. Küçük.” Kapı kapanıyor.', 'fusun_tatli'],
      [N, '“Kargo” diyorsun yine. Füsun Hanım bir şey demiyor. Kapısı kapanmıyor. Merdivenin sonuna kadar o gözün ensende olduğunu biliyorsun.', 'fusun_kacamak'],
      [N, 'Apartmanın kapısında Kuzey duruyor, nefes veriyor. “Sedef” diyor. “Yedi tane, küçük. Bunu da unutmayacağız şimdi.”']],
      next: 'b6' },

    b6: { sure: 10, set: 'vapur_guverte', mood: 'safak', on: ['kuzey'], lines: [
      [N, 'Kadıköy–Eminönü vapuru. Sabah sekiz kırk. Güverte yarı dolu, yarı rüzgâr. Martılar vapurun hızında, havada asılı.'],
      [N, 'Kuzey pazar çantasını iki dizinin arasına sıkıştırmış. Bir eli çantanın kulpunda. Maydanozlar rüzgârda dans ediyor. Bir martı maydanozlara bakıyor. İlgisini kaybediyor.'],
      [N, 'Bir çaycı geliyor. İnce belli bardaklar, bir tepsi. Kuzey iki çay alıyor. Birini sana uzatırken çay tabağa taşıyor. Kuzey tabağı yalıyor gibi yapıyor, yapmıyor.'],
      ['kuzey', 'Ben ışıkçıyım. Dizi setinde. Kuzguncuk’ta bir yalı dizisi çekiyoruz. Ben gölgeleri kovalarım. Oyuncunun yüzüne bir gölge düşerse benim suçum.'],
      ['kuzey', 'Üç gündür bir gölge babaannemin yüzünde. Ben fark etmedim. Üç gün. Her akşam yemekte karşımdaydı. Ben dizideki gölgeleri fark ediyorum, babaannemi fark etmedim.'],
      [N, 'Kuzey çayını içiyor. Haydarpaşa geride kalıyor. Kız Kulesi solda, küçük, sabırlı.'],
      [N, 'Yan bankta bir simitçi, tablasını dizine koymuş, kendi simidini yiyor. Martılar ona bakıyor. Simitçi martılara bakıyor. Bir anlaşma var aralarında.']],
      ipucu: 'Bir vapur, bir yabancı, bir pazar çantası dolusu altın. Bu yolculuğu nasıl geçirdiğin, bu yabancının yanında ne kadar rahat olacağını belirler.',
      choices: [
        { t: 'Simitçiden bir simit al, martılara at. “Bir anlaşma yapalım.”', to: 'b6b', set: 'vapur_simit', guven: { kuzey: +1 } },
        { t: 'Bir şey söyleme. Yanında otur. Kız Kulesi’ne bak.', to: 'b6b', set: 'vapur_sus', varsayilan: true, guven: { kuzey: +1 } }] },

    b6b: { set: 'vapur_guverte', mood: 'safak', on: ['kuzey'], lines: [
      [N, 'Simidi koparıp havaya atıyorsun. Bir martı havada kapıyor. Bir başkası. Bir başkası. Vapurun arkasında beyaz bir bulut. Kuzey gülüyor. Bu sabah ilk defa sesli.', 'vapur_simit'],
      [N, 'Bir şey söylemiyorsun. Kız Kulesi’ne bakıyorsun. Kuzey de bakıyor. Bir süre sonra omzu omzuna değiyor. Çekmiyor. Vapur sallanıyor, ondan herhalde.', 'vapur_sus'],
      [N, 'Kuzey cebinden telefonunu çıkarıyor. Bir fotoğraf gösteriyor. Sabahat Teyze, genç, otuzlarında, bir terzi dükkânının önünde. Arkasında bir tabela: “Terzi Sabahat · Gelinlik · Abiye.”'],
      ['kuzey', 'Annemle babam ben dokuz yaşındayken ayrıldı. Biri Almanya’ya, biri Antalya’ya. Ben babaannemde kaldım. Bana kırk yıllık terziliğinden kalan bütün sabrı harcadı. Bir de kızılcık reçeli.'],
      [N, 'Eminönü yaklaşıyor. Yeni Cami, Galata Köprüsü, oltalar, bir tramvayın çanı. Vapur iskeleye yanaşırken bir sarsıntı. Kuzey pazar çantasını kucağına alıyor.'],
      [N, 'Telefonun titriyor. Duru’dan bir mesaj: “Denetim başladı. Serkan Bey ter içinde. Sen neredesin? Hastasın. Ben söyledim. Ateşin var. Otuz dokuz. Yalan söyledim, borcun var.”'],
      [N, 'Bir mesaj daha: “Bir de bir şey var. Denetçiler dokuzuncu kata da çıktı. Dokuzuncu kat kapılarını açmadı.”']],
      next: 'b7' },

    b7: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      [N, 'Vatan Caddesi. Emniyet Müdürlüğü. Dolandırıcılık Büro Amirliği. Dördüncü kat. Bir koridor, plastik sandalyeler, bir su sebili, bir de duvarda bir afiş: “Polis telefonla para istemez.”'],
      [N, 'Afişin altındaki sandalyelerde altı kişi. Hepsi altmış beşin üstünde. Biri ağlıyor, sessizce. Biri bir dosyayı göğsüne bastırmış. Biri uyuyor.'],
      [N, 'Bir kapı açılıyor. Ellilerinde bir adam. Kırlaşmış saçlar, kalın bir bıyık, kolları sıvalı bir gömlek. Elinde bir dürüm, yarısı yenmiş. Çiğ köfte. Kapıda bir an duruyor, size bakıyor.'],
      ['rustem', 'Siz çantalılar mısınız? Gelin. Dürüm yer misiniz? Yemeyin. Acı. Ben bile ağlıyorum.'],
      [N, 'Oda küçük. Bir masa, bir bilgisayar, bir duvar panosu. Panoda kırk bir fotoğraf, kırk bir isim, kırk bir tarih. Hepsinin altında aynı iki kelime: “Savcı Bey.”'],
      ['rustem', 'Bu ay kırk bir. Geçen ay otuz yedi. Hepsi aynı ses. Hepsi aynı cümle. “Görüşmemiz kayıt altındadır.” Kayıt altında, değil mi? Bizim kayıtlarımızda da. Ama bir türlü bulamıyoruz kayıt yapanı.'],
      [N, 'Başkomiser Rüstem keseyi masaya koyduruyor. Açmıyor. Sadece bakıyor. Sonra Kuzey’e. Sonra sana.'],
      ['rustem', 'Kuryeyi hiç yakalamadık. Çünkü kurye her seferinde başka biri. Bir öğrenci, bir işsiz, bir borçlu. İlanla buluyorlar. “Günlük nakit, kolay iş.” Kurye zinciri tanımaz. Ama bir kurye, bir sonraki halkaya götürür.']],
      next: 'g2kanit' },

    b7b: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      [N, 'Rüstem dürümünü bitiriyor. Peçeteyle bıyığını siliyor. Masanın çekmecesinden bir şey çıkarıyor. Küçük, siyah, bir düğme kadar. Bir takip cihazı.'],
      ['rustem', 'Size bir şey önereceğim. İstemezseniz istemezsiniz. Kontrollü teslimat. Altınları işaretleriz. Keseye bunu dikeriz. Savcı Bey bir teslimat noktası verir. Biri teslim eder. Kurye alır. Biz kuryeyi izleriz. Kurye bir sonraki halkaya gider.'],
      [N, 'Kuzey keseye bakıyor. Dokuz yıl, on iki kadın. Bir takip cihazı. Bir kurye.'],
      ['rustem', 'Ama biri teslim etmeli. Telefonda Sabahat Hanım’ın sesi olmalı. Teslimatta Sabahat Hanım ya da onun gönderdiği biri. Sabahat Hanım’ı göndermem. Yetmiş dört yaşında. Kalp.'],
      [N, 'Rüstem sana bakıyor. Ne yaptığını biliyor. 155’te sesini duydu ya da Kuzey anlattı.'],
      ['rustem', 'Çağrı merkezindesiniz. Ses işiniz. Telefonda Sabahat Hanım olabilir misiniz? Teslimatta da Sabahat Hanım’ın gönderdiği komşu olursunuz. Ya da bu genç adam gider. Ya da hiç kimse. Altınları emanete alırız, dosya kapanmaz, kurye bulunmaz. Kırk ikinci fotoğraf.'],
      [N, 'Panoda kırk bir fotoğraf. Kırk ikinci boşluk. Raptiyesi hazır.']],
      ipucu: 'Bir başkomiser bir plan sunuyor. Teslimatı kimin yapacağı, yarın bir iskelede kimin yüzünün bir kuryeye görüneceğini belirler.',
      choices: [
        { t: '“Ben yaparım. Telefonda da, iskelede de.”', to: 'b7c', set: 'yem_sen', guven: { rustem: +2, kuzey: -1 } },
        { t: '“Kuzey teslim etsin. Ben telefonda Sabahat Teyze olurum.”', to: 'b7c', set: 'yem_kuzey', guven: { kuzey: +1, rustem: +1 } },
        { t: '“Kimse yapmasın. Altınlar emanette kalsın. Risk almayalım.”', to: 'b7c', set: 'yem_yok', guven: { sabahat: +1, rustem: -1 } }] },

    b7c: { set: 'resmi_daire', on: ['rustem', 'kuzey'], lines: [
      [N, 'Rüstem başını sallıyor. Yavaşça. “Cesur” diyor. “Ya da deli. Bu işte ikisi aynı.” Bir kâğıt uzatıyor. Bir gönüllü tanık formu. Adını yazıyorsun.', 'yem_sen'],
      [N, 'Kuzey sana dönüyor. “Sen mi?” diyor. “Benim babaannem. Benim çantam. Benim mandalinalarım.” Bir şey daha diyecek. Demiyor. Ama yüzü kararmış.', 'yem_sen'],
      [N, 'Kuzey bir an bekliyor. Sonra başını sallıyor. “Tamam” diyor. “Ben teslim ederim. Sen arkamda ol. Telefonda.” Rüstem ikinize de bir form uzatıyor.', 'yem_kuzey'],
      [N, 'Rüstem omuz silkiyor. Kırk bir fotoğrafa bakıyor. “Anlıyorum” diyor. “Herkes öyle diyor.” Keseyi bir torbaya koyuyor, bir tutanak yazıyor. “Emanet. Altın günü ne zaman?”', 'yem_yok'],
      [N, '“On gün sonra” diyor Kuzey. Rüstem tutanağı imzalatıyor. “On gün” diyor. “Sabahat Hanım altınlarını on günde alır. Ama Savcı Bey bu on günde başka birini arar. Kırk ikinci.”', 'yem_yok'],
      [N, 'Rüstem yine de takip cihazını sana uzatıyor. “Fikrin değişirse” diyor. “Telefonu kapatma. Savcı Bey seni arayacak. Bir saat de olsa konuşturursan, biz de bir saat dinleriz.”', 'yem_yok'],
      [N, 'Rüstem tuşlu telefonu alıyor. Bir kablo takıyor, bir bilgisayara. Bir dakika. Geri veriyor. “Artık o çaldığında biz de duyacağız” diyor. “Siz yine de not alın. Makine bazen duymaz. İnsan duyar.”'],
      [N, 'Kapıda Rüstem bir şey daha söylüyor, sana. “Bekleme müziği” diyor. “Hepsi aynı müziği dinlemiş. Kırk bir kişi. Bir piyano, bir keman, dört nota. Bilen var mı diye sordum. Kimse bilmiyor.”']],
      next: 'b8' },

    b8: { set: 'kafe', on: ['kuzey'], tepki: [{ satir: 4, secenekler: [{ t: 'Acı ama güzel.', y: 1, ifade: 'gulumse', cevap: 'Rüstem Abi gibi.' }, { t: '(ayran iç)', y: 0 }, { t: 'İşe geç kaldım.', y: -1, cevap: 'Ben de. Sette yine bağıracaklar.' }] }], lines: [
      [N, 'Emniyetin karşısında bir çiğ köfteci. Rüstem’in dürümünün geldiği yer. Duvarda bir fotoğraf: Rüstem, gülümseyen, elinde bir dürüm, altında “Müdavimimiz Rüstem Abi.”'],
      [N, 'Kuzey iki dürüm söylüyor. Acısız. Garson “acısız yok abi” diyor. “Az acılı” diyor Kuzey. Garson başını sallıyor. Az acılı da yok.'],
      [N, 'Dürümler geliyor. Kuzey ilk ısırıkta gözlerini kapatıyor. Burnu kızarıyor. Ayranı tek dikişte içiyor.'],
      [N, 'Kafenin televizyonunda bir haber: “Kendini savcı olarak tanıtan dolandırıcılar yaşlıları hedef alıyor.” Altında bir telefon numarası. Garson televizyonun sesini açıyor. Sonra kısıyor. Sonra Kuzey’in yüzüne bakıyor.'],
      ['kuzey', 'Bir müzik dedi. Dört nota. Ben o müziği... yok. Bilmiyorum. Bütün bekleme müzikleri aynı.'],
      [N, 'Dört nota. Bir piyano, bir keman. Kulaklığını taktığın her sabah. Biri seni beklemeye aldığında değil. Sen birini beklemeye aldığında.'],
      [N, 'Ama tam hatırlayamıyorsun. Bir dürüm kadar acı bir şey, dilinin ucunda.']],
      next: 'g2duru' },

    b9: { set: 'ofis', on: ['duru', 'serkan'], lines: [
      [N, 'Öğleden sonra iki. Mecidiyeköy. On ikinci kat. Asansörden iniyorsun. Duru seni görüyor. Masasının arkasından elleriyle bir işaret yapıyor. Öksür. Hasta ol.'],
      [N, 'Öksürüyorsun. Bir kere. İki kere. Duru başını sallıyor. “Daha çok” diyor dudaklarıyla. Öksürüyorsun. Biri sana bir mendil uzatıyor.'],
      [N, 'Serkan Bey cam bölmenin önünde. Kravatı gevşek. Gömleğinin koltuk altları ıslak. Tableti yok elinde. İlk defa.'],
      ['serkan', 'Geçmiş olsun. Ateşin var mıymış? Otuz dokuz? Otuz dokuzla gelinmez. Ama geldin. Sağ ol. Bugün herkes lazım.'],
      [N, 'Serkan Bey gülümsüyor. Gülümsemesi yüzüne oturmuyor. Gözleri bir an asansörlerin olduğu tarafa kayıyor.'],
      ['serkan', 'Denetçiler sabah veri güvenliğine baktı. Kim hangi kaydı açmış, kim neyi indirmiş. Rutin. Bir şey sorarlarsa, müşteri memnuniyeti. Başka bir şey bilmiyorsun. Ben de bilmiyorum.'],
      [N, 'Serkan Bey gidiyor. Duru sandalyesini yaklaştırıyor. “Veri güvenliği” diyor. “Rutin. Rutinse niye ter döküyor?”'],
      [N, 'Duru’ya anlatıyorsun. Teyze, Füsun, Savcı Bey, Rüstem, takip cihazı. Duru’nun gözleri her cümlede biraz daha büyüyor.']],
      next: 'b9b' },

    b9b: { set: 'ofis', on: ['duru'], tepki: [{ satir: 1, secenekler: [{ t: 'Sen bir dâhisin.', y: 1, ifade: 'utangac', cevap: 'Biliyorum. Kimse söylemiyor.' }, { t: '(not al)', y: 0 }, { t: 'Saçmalama Duru.', y: -1, cevap: 'Saçmalık benim mesleğim.' }] }], lines: [
      [N, 'Duru bir süre bir şey söylemiyor. Sonra kulaklığını takıyor. Sana bakıyor. Gözleri parlıyor. Bir oyun bulmuş bir çocuk gibi.'],
      ['duru', 'Ben tiyatro okudum. Üç yıl. Son yıl bıraktım, kira. Yetmiş yaşında bir kadını oynadım bitirme oyununda. Hoca “sesinden kırışıklık duyuluyor” dedi. Bu benim hayatımın en güzel iltifatıydı.'],
      ['duru', 'Savcı Bey bir teyze arıyorsa, bir teyze ona cevap verebilir. Bir teyze ona saatlerce cevap verebilir. Teyzeler bitmez.'],
      [N, 'Duru sesini değiştiriyor. Bir anda yetmiş yaşında. “Savcı Bey oğlum, bir dakika, ocakta fasulye var. Bir dakika. Fasulye taştı. Sen bekle.” Sonra kendi sesi: “Bir saat. Bir saat beklerler. Para için beklerler.”'],
      [N, 'Ekranında bir çağrı yanıp sönüyor. Bir müşteri. Duru kendi sesine dönüyor, tatlı ve profesyonel: “Kargoyol Müşteri Hizmetleri, size nasıl yardımcı olabilirim?” Müşteriyi beklemeye alıyor.'],
      [N, 'Ve kulaklığından, Duru’nun kulaklığından taşan küçük bir ses. Bir piyano. Bir keman. Dört nota.'],
      [N, 'Kalbin bir an duruyor. Duru’nun kulaklığını kapıyorsun. Kulağına bastırıyorsun. Dört nota. Aynı dört nota.']],
      next: 'b10' },

    b10: { set: 'sokak', mood: 'gece', on: [], son: true, lines: [
      [N, 'Akşam altı. Mecidiyeköy. Metrobüs durağının üst geçidi. Altında kırmızı stop lambaları.'],
      [N, 'Kargoyol’un bekleme müziği. Her gün, yüz yirmi masada, binlerce kere. Savcı Bey’in hattında da o çalıyor. Tesadüf mü? Bekleme müzikleri birbirine benzer. Ama dört nota da mı?'],
      [N, 'Cebindeki tuşlu telefon çalıyor. Kuzey Rüstem’den aldıktan sonra sana bıraktı. “Sen konuşursun” dedi. “Ben konuşursam bağırırım.”'],
      [N, 'Ekranda: “SAVCI BEY.” Kulağına götürüyorsun. Sesini titretmeden önce bir nefes.'],
      [N, 'Önce müzik. Piyano. Keman. Dört nota. Sonra bir cızırtı, kısa, bir plağın çizik yeri gibi. Sonra yine dört nota.'],
      [N, 'O cızırtıyı da biliyorsun. Kargoyol’un müziğinin on dördüncü saniyesinde de aynı cızırtı var. Duru ona “müziğin hıçkırığı” diyor.'],
      [N, 'Sonra o ses. Kibar, düzgün, bir radyo spikeri gibi.'],
      [N, 'Savcı Bey konuşuyor: “Sabahat Hanım, yarın saat on yedide Kadıköy iskelesi, saat kulesinin önü. Mavi atkılı bir genç. Kimseye söylemeyin. Görüşmemiz kayıt altındadır. İyi akşamlar.”'],
      [N, '“İyi akşamlar.” Bu sesi bir yerden daha tanıyorsun. Dün akşam. Bir asansörde. Limon kolonyası.']],
      gelecek: 'Kadıköy iskelesinde saat kulesinin önü: bir pazar çantası, bir takip cihazı, mavi atkılı bir kurye; bir de üst geçitten seni izleyen biri.' }
  }
};
