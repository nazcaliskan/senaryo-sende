import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 2: "Menüde Avokado Yok"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/DUKKAN_KANON.md
// Mekânlar: apartman (Bomonti'de Hikmet Bey'in sitesi), sokak, kafe.
// KARAKTERLER: ozan, riza, emre, melis, sevgul, tuncay, kerem.
// Okunan önceki bayraklar: k1_tabela_eski / k1_tabela_yeni, k1_emekli_soz / k1_emekli_zam, tuncay_ziyaret, kerem_tost, melis_fikir.
// Büyük kararlar: k2_emre_al / k2_emre_yok (b1), k2_menu_klasik / k2_menu_avokado (b2).
// Sonraki bölümlerin okuduğu küçük bayraklar: ozan_soru, kasar_ortak.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  gorevler: [
    { id: 'd2_menu', ad: 'Menü ve eleman', alt: 'Kira üç katına çıkıyor. Dükkânı ayakta tutacak birini ve doğru menüyü bul; zabıtayı da atlat.',
      adimlar: [{ id: 'emre', ad: 'Bir eleman bul' }, { id: 'denetim', ad: 'Zabıta denetiminden alnının akıyla çık' }, { id: 'video', ad: 'Emre’nin videosuna doğru ayarı ver' }], gerek: 2,
      odul: { guven: { kasa: +1 }, not: 'Kasan biraz nefes aldı · sezon ipucu: Hikmet Bey’in kapısını açan yeğen bir şirket kartı taşıyor.' } }],
  onceki: [
    ['Maslak’taki işini bırakıp Rıza Dayı’nın kırk yıllık büfesini devraldın.'],
    ['Eski tabelanın düşen i’sini taktın. Rıza Dayı “toz kaçtı” dedi.', 'k1_tabela_eski'],
    ['Kırk yıllık tabelayı indirip yeni logoyu astın.', 'k1_tabela_yeni'],
    ['Emekli tostunu otuz liradan sattın. Söz söz.', 'k1_emekli_soz'],
    ['Emekli tostuna zam yaptın. Nuri Bey lokumunu cebine koydu.', 'k1_emekli_zam'],
    ['Gece kepengin altından Hikmet Bey’in zarfı çıktı: ya kırk beş bin kira ya üç ayda tahliye.']],
  nodes: {
    g2soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on. Bir kepenk gıcırdayarak iniyor ve sesi bütün sokağa yayılıyor.'],
      [N, 'Karşı kaldırımdan biri gülerek bağırıyor: “Avokado ha? Rıza abi duysa kalp krizini bir daha geçirir!”'],
      [N, 'Kokoreççi önlüğünü çıkarıp kapısının önüne asıyor. Bu dükkânda bir menü kavgası başlamak üzere ve daha kimse hangi tarafta olduğunu bilmiyor.']],
      next: 'b0' },

    b0: { set: 'apartman', bolum: 'Bölüm 2 · Menüde Avokado Yok', on: ['ozan'], lines: [
      [N, 'Sabah yedi. Hikmet Bey Bomonti’deki yeni bir sitede oturuyor; lobide yapay bir şelale var, asansörde hafif bir caz çalıyor.'],
      [N, 'On dördüncü kattaki kapıyı çalıyorsun. Bir süre ses gelmiyor, sonra kapı aralanıyor. Karşında Hikmet Bey değil, yirmili yaşlarının sonunda, jöleli saçlı bir genç var.'],
      ['ozan', 'Buyurun? Ha, Rıza dayımın yeğeni. Ben Ozan, Hikmet Bey’in yeğeniyim. Dayım dinleniyor, kimseyi kabul etmiyor.'],
      [N, 'Ozan kapıyı yarım açık tutuyor. Elinde protein içeceği var, ceketinin cebinden turuncu bir yaka kartının ucu görünüyor.'],
      ['ozan', 'Zam meselesi için geldiyseniz, bölgede çok hareket var. Büyük markalar Feriköy’le ilgileniyor. Dayım da artık yaşlandı, garanti istiyor.'],
      [N, '“Hangi büyük markalar?” diye soracakken Ozan saatine bakıyor. Kapıyı kapatmak için bahane aradığı belli.']],
      ipucu: 'Ozan’ın cebindeki kart sana bir şey söylüyor. Ona ne kadar belli edeceğine karar ver.',
      choices: [
        { t: '“Dayınıza bir not bırakayım.” Kibarca git.', to: 'b0b', set: 'ozan_not', guven: { kasa: +1 } },
        { t: '“Siz nerede çalışıyorsunuz Ozan Bey? Kartınız tanıdık geldi.”', to: 'b0b', set: 'ozan_soru', guven: { riza: +1 } },
        { t: 'Kapıya bir adım at: “Hikmet Bey’le kendim konuşmak istiyorum.”', to: 'b0b', set: 'ozan_kapi', guven: { kasa: -1, mahalle: +1 } }] },

    b0b: { set: 'apartman', on: ['ozan'], lines: [
      [N, 'Ozan notu alıp katlıyor ve okumadan cebine koyuyor. “İletirim” diyor, kapı yavaşça kapanıyor.', 'ozan_not'],
      [N, 'Ozan kartı cebine itip gülümsüyor. “Danışmanlık” diyor. “Gayrimenkul tarafı. Sıkıcı işler.” Kapı yüzüne kapanıyor ama kartın rengi aklında kalıyor: turuncu.', 'ozan_soru'],
      [N, 'Ozan bir an geri çekiliyor, sonra kapıyı göğsüyle kapatıyor. İçeriden yaşlı bir adam sesi “Kim o?” diye soruyor. “Kimse dayı” diyor Ozan.', 'ozan_kapi'],
      [N, 'Asansörde caz çalmaya devam ediyor. Aynadaki yüzün yorgun; saat yediyi çeyrek geçiyor ve dükkân hâlâ kapalı.'],
      [N, 'Telefonun titriyor. Bilinmeyen bir numaradan mesaj var: “Merhaba! Barista ilanınızı gördüm. Kendi kahve makinem var. Emre ben.”'],
      [N, 'İlanı daha cama asmadın bile. Gece Rıza Dayı’nın taslağını mahalle grubuna yollamışsın, o da yayılmış.']],
      next: 'b0c' },

    b0c: { set: 'sokak', on: ['riza'], lines: [
      [N, 'Dükkâna döndüğünde Rıza Dayı taburesinde. Kepengi Sevgül Teyze’yle birlikte kaldırmışlar, ikisi de nefes nefese.'],
      ['riza', 'Ozan’ı mı gördün? O çocuk küçükken buraya gelirdi, tostunu yerdi, parasını Hikmet öderdi. Şimdi kapıyı mı kapattı?'],
      [N, 'Ozan’ın turuncu kartını anlatıyorsun. Rıza Dayı kaşlarını çatıyor ama bir şey demiyor, bastonunu iki elinin arasında çeviriyor.', 'ozan_soru'],
      ['riza', 'Hikmet hastaymış, duydum. Yeğeni de işlerine bakıyormuş. Bakmasa daha iyi.'],
      [N, 'Camın kenarına keçeli kalemle yazılmış bir kâğıt yapıştırıyorsun: “Eleman aranıyor. Tost bilmesi yeter.”'],
      ['riza', 'Eleman aranıyor, bu kadar mı? Ben kırk yılda üç eleman aldım. Üçü de bu yazıyla gelmedi.'],
      [N, 'Birinci aday sekiz buçukta geliyor: takım elbiseli, elinde dosya, otuz beş yaşında. Tost makinesini görünce dosyasını geri çantasına koyup kibarca çıkıyor.'],
      ['riza', 'Gördün mü? Makineyi görünce kaçtı. Asıl eleman makineyi görünce yaklaşır.'],
      [N, '“Peki o üç eleman nasıl geldi?” diye soruyorsun. Rıza Dayı bastonunu dizlerinin arasına alıp anlatmaya hazırlanıyor.']],
      next: 'b0e' },

    b0e: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      ['riza', 'Birincisi seksen altıda yağmurdan kaçıp girdi. Yağmur üç gün dinmedi, o da üç gün çıkmadı. Sonra on yıl çalıştı.'],
      ['sevgul', 'Yaşar. Sonra evlendi, Bursa’ya gitti. Her bayram kartpostal atar hâlâ.'],
      ['riza', 'İkincisi gece kasayı soymaya geldi. Kepengin altından girdi, ben de içerideydim. Bir çay koydum, oturduk konuştuk. Ertesi gün işe başladı.'],
      [N, 'Sevgül Teyze “O da Cevdet” diyor. “Şimdi Kurtuluş’ta kendi fırını var. Ekmeklerini hâlâ buraya o gönderiyor.”'],
      [N, '“Üçüncüsü?” diye soruyorsun. Rıza Dayı bir süre sana bakıyor.'],
      ['riza', 'Üçüncüsü yeğenimdi. Bir sabah plazadan istifa edip kapıma geldi. Daha işe almadım, deneme süresindesin.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Ne zaman bitiyor?', y: 1, ifade: 'gulumse', cevap: 'Kırk yıl sonra bakarız.' }, { t: '(gül)', y: 0 }, { t: 'Ben patronum artık.', y: -1, cevap: 'Patron olabilirsin. Usta değilsin daha.' }] }],
      next: 'b1' },

    b1: { set: 'kafe', on: ['emre', 'riza'], soru: 'Emre’yi işe alacak mısın?', lines: [
      [N, 'Saat onda kapıda sırık gibi uzun, saçını tepede topuz yapmış bir genç beliriyor. Elinde bir kahve makinesi, sırtında bir halka ışık var.'],
      ['emre', 'Merhaba! Emre ben, mesaj atmıştım. Vay, burası çok gerçek. Şu semaver! Şu tabure! Bir story atabilir miyim?'],
      [N, 'Rıza Dayı taburesinden doğruluyor. “Story ne?” diye soruyor, Emre telefonunu çevirip gösteriyor: üç yüz bin takipçi.'],
      ['emre', 'Barista sertifikam var. Latte art yaparım. Şu an Atatürk silueti çalışıyorum, biraz zor ama oluyor.'],
      [N, 'Makineyi tezgâha koyup priz arıyor. Parlak kahve makinesi, Rıza Dayı’nın kararmış semaverinin yanında misafir gibi duruyor.'],
      ['riza', 'Kahve mi satacağız şimdi? Bu dükkânda kırk yıl çay içildi.'],
      [N, 'Emre’nin asgari ücreti ve sigortası Melis’in tablosuna göre ayda otuz bin demek. Kira üç katına çıkmışken bu az para değil.']],
      ipucu: 'Emre’yi alırsan dükkânın bir eli daha olur. Almazsan bütün yük sende kalır.',
      choices: [
        { t: '“Sigortalı, asgari ücret. Makineni bırak, yarın başla.”', to: 'b1b', set: 'k2_emre_al', guven: { kasa: -1, mahalle: +1 }, adim: 'd2_menu.emre',
          buyuk: 'Emre artık bu dükkânın bir parçası.' },
        { t: '“Kusura bakma Emre, şu an kimseyi alamam. Ama gel, tost ye, istediğin kadar çek.”', to: 'b1b', set: 'k2_emre_yok', guven: { kasa: +1 },
          buyuk: 'Emre’ye kapıyı kapattın. Dükkânın yükü sende.' }] },

    b1b: { set: 'kafe', on: ['emre', 'melis'], lines: [
      [N, 'Emre sevinçten tezgâha vuruyor, sonra yanlışlıkla semaverin musluğunu açıyor. Rıza Dayı “Başladık” diye söyleniyor ama bıyığının altında gülüyor.', 'k2_emre_al'],
      [N, 'Emre’nin yüzü bir an düşüyor, sonra toparlanıyor. “Tamam patron” diyor. “Ama her gün gelirim, bir tost yerim, çekerim.”', 'k2_emre_yok'],
      [N, 'Öğlen Melis geliyor. Bugün daha yorgun; laptopunu açmadan önce ayakkabılarını tezgâhın altında çıkarıyor.'],
      ['melis', 'Hesapladım. Kira kırk beş bin olursa, emekli tostu otuzda kalırsa ve kahve satmazsan üç ay sonra kasan sıfır.', '!k1_emekli_zam'],
      ['melis', 'Emekli tostuna zam yaptın, kasa biraz düzeldi. Ama gelen emekli sayısı yarıya inmiş. Üç buçuk ay sonra kasan sıfır.', 'k1_emekli_zam'],
      ['melis', 'Danışman ücretim olan tostu da yiyeyim. Bir önerim var, ama Rıza Dayı’yı dışarı çıkar önce.', 'melis_fikir'],
      [N, 'Melis ekranı sana çeviriyor. Tablonun en altında yeşil bir satır var: “Avokadolu tost, 180 lira. Kâr marjı: çok.”'],
      ['melis', 'Mahalle değişiyor. Karşı köşeye rezidans yapıldı, oradakiler sabah sekizde avokado arıyor.']],
      next: 'b2' },

    b2: { set: 'kafe', on: ['riza', 'melis', 'sevgul'], soru: 'Menüye avokado girecek mi?', lines: [
      [N, 'Rıza Dayı ekrana bakmak için gözlüğünü takıyor. Sonra “avokado” kelimesini sesli okuyor, iki kere, sanki yabancı bir hastalığın adıymış gibi.'],
      ['riza', 'Kırk yıl bu dükkânda kaşar, sucuk, yumurta yapıldı. Ton balığını anlattım sana, mahalle bir hafta selamımı almadı.'],
      ['melis', 'Rıza Bey, ton balığı yanlış zamandı. Avokado tam zamanı.'],
      ['sevgul', 'Avokado ne? O yeşil, ortasında top olan şey mi? Kızım bir kere aldı, üç gün pencerede bekletti.'],
      [N, 'Herkes sana dönüyor. Dışarıda Tuncay kaldırımda sigara içiyor, kulağı bu tarafta.'],
      [N, 'Avokado kasayı doldurabilir. Ama menü tahtası Rıza Dayı’nın kırk yıllık el yazısıyla duruyor ve sen tebeşiri elinde tutuyorsun.']],
      ipucu: 'Bu tahtayı herkes okuyacak: emekliler, rezidanstakiler ve tabelanın sahibi.',
      choices: [
        { t: '“Menü aynı kalıyor. Kaşar, sucuk, yumurta. Rıza’nın tostu.”', to: 'b2b', set: 'k2_menu_klasik', guven: { riza: +1, mahalle: +1, kasa: -1 },
          buyuk: 'Menü kırk yıllık hâliyle kaldı. Rıza Dayı bunu unutmayacak.' },
        { t: '“Avokado giriyor. Mahalle değişiyor dayı, biz de değişeceğiz.”', to: 'b2b', set: 'k2_menu_avokado', guven: { kasa: +1, riza: -1, melis: +1, turuncu: +1 },
          buyuk: 'Menü tahtasına avokado yazıldı. Rıza Dayı kapıya çıkıp oturdu.' }] },

    b2b: { set: 'kafe', on: ['riza', 'melis'], lines: [
      [N, 'Melis laptopunu kapatıp omuz silkiyor. “Tamam” diyor. “O zaman başka bir yerden keseriz. Kaşardan mesela.”', 'k2_menu_klasik'],
      ['riza', 'Kaşardan kesilmez. Kaşar bu dükkânın kalbidir. Kesilecekse benim ilaçlarımdan kesin.', 'k2_menu_klasik'],
      [N, 'Tahtanın en altına küçük harflerle “Avokadolu tost 180” yazıyorsun. Rıza Dayı kalkıp kapının önüne, taburesine gidiyor ve sırtını dükkâna dönüyor.', 'k2_menu_avokado'],
      ['melis', 'Bir hafta bekle. Kasaya bakınca o da yumuşar.', 'k2_menu_avokado'],
      [N, 'Öğleden sonra Kars’tan bir telefon geliyor. Rıza Dayı’nın kırk yıllık kaşarcısı Bayram Usta, kaşarın kilosunu üç yüz otuza çıkardığını söylüyor.'],
      [N, 'Melis telefonunda Trakya’dan bir toptancı buluyor, kilosu iki yüz. Rıza Dayı “Bayram’ın babası Kâzım’dan alırdım” diyor. “Kırk yıl. Bir kere bile kötü kaşar göndermedi.”'],
      [N, 'Karşı kaldırımda Tuncay kepçeyle kokoreçini çeviriyor. Onun da tostları var ve onun da kaşarı pahalı.']],
      next: 'b2c' },

    b2c: { set: 'kafe', on: ['sevgul', 'riza'], lines: [
      [N, 'Tam o sırada kapıdan spor tayt giymiş, kulaklıklı bir kadın giriyor. Köşedeki yeni rezidanstan geldiği her hâlinden belli.'],
      [N, 'Kadın tahtaya bakıp “Avokadolu olsun, ekşi mayalı ekmekle” diyor. Ekşi maya yok ama avokado var; ilk satışı yapıyorsun, yüz seksen lira.', 'k2_menu_avokado'],
      [N, 'Kadın tahtaya uzun uzun bakıp “Avokado yok mu?” diye soruyor. Yok diyorsun. Bir an duraksıyor, sonra kaşarlı istiyor.', 'k2_menu_klasik'],
      ['sevgul', 'Kızım, sen Necla’nın kızı değil misin? Annen bu dükkânda sucuklu yerdi, sen de karnındaydın.', 'k2_menu_klasik'],
      [N, 'Kadın şaşkınlıkla gülüyor. Tostunu orada, tezgâhın önünde ayakta yiyor ve bir fotoğraf çekmeden gidiyor.', 'k2_menu_klasik'],
      [N, 'Kadın avokadolu tostun fotoğrafını çekip “Feriköy’ün gizli hazinesi” diye paylaşıyor. Rıza Dayı kapıda, fotoğrafın kadrajına girmemek için taburesini çekiyor.', 'k2_menu_avokado'],
      ['riza', 'Yüz seksen lira. Seksen dörtte bu parayla bu dükkânı alırdım.', 'k2_menu_avokado'],
      [N, 'Kadın çıkarken kapıdaki boş tabureye, Sevgül Teyze’nin yerine bakıp “Ne kadar otantik” diyor. Sevgül Teyze sesini çıkarmıyor, ama çayını o gün iki kere tazeletiyor.']],
      next: 'b2d' },

    b2d: { set: 'kafe', on: ['riza'], soru: 'Nuri Bey’e veresiye yazacak mısın?', lines: [
      [N, 'Öğleden sonra ikide Nuri Bey geliyor. Bu kez cebinden para çıkarmıyor, ceketinin düğmesiyle oynayıp duruyor.'],
      [N, 'Bankamatik sabah kartını yutmuş, maaşı da yarın yatacakmış. Sesini alçaltıp “Bir tost, bir çay” diyor. “Yarın getiririm.”'],
      ['riza', 'Veresiye defteri tezgâhın altında, mavi kapaklı olan. Kırk yıldır o defterden kimse kaçmadı.'],
      [N, 'Melis’in tablosunda veresiye diye bir satır yok. Nuri Bey kapıda bekliyor, gözü menü tahtasında.']],
      ipucu: 'Mavi defter kırk yıldır bu tezgâhın altında. Mahalle onu senden daha iyi tanıyor.',
      choices: [
        { t: 'Mavi defteri aç, Nuri Bey’in adını yaz: “Bir emekli tostu, bir çay.”', to: 'b2e', set: 'veresiye_nuri', guven: { mahalle: +1 } },
        { t: '“Bugün benden Nuri Bey. Defter falan yok.”', to: 'b2e', set: 'nuri_ikram', guven: { riza: +1, kasa: -1 } },
        { t: '“Kusura bakmayın, artık veresiye yok. Yarın gelin, çayınız benden.”', to: 'b2e', set: 'veresiye_yok', guven: { kasa: +1, mahalle: -1 } }] },

    b2e: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Defterin son dolu sayfası geçen aydan. Nuri Bey’in adını yazarken bir üst satırda Şükrü Kaya adını görüyorsun; dört aydır kapanmamış.', 'veresiye_nuri'],
      [N, 'Nuri Bey tostunu yerken hiçbir şey söylemiyor. Çıkarken tezgâha bir değil, iki lokum bırakıyor.', 'nuri_ikram'],
      [N, 'Nuri Bey başını sallayıp çıkıyor. Kaldırımda Sevgül Teyze’nin yanında durup bir şey söylüyor; Sevgül Teyze dönüp sana bakıyor.', 'veresiye_yok'],
      ['sevgul', 'Nuri otuz yıl bu mahallenin mektubunu taşıdı. Bir çay için defter mi açılır, kapanır mı, sen bilirsin.', 'veresiye_yok'],
      [N, 'Rıza Dayı defteri tezgâhın altına geri koyuyor. Karşı kaldırımdan Tuncay’ın sesi geliyor; birine kaşarın fiyatını anlatıyor.']],
      next: 'b3' },

    b3: { set: 'sokak', on: ['tuncay', 'riza'], lines: [
      [N, 'Karşıya geçip Tuncay’ın tezgâhının önünde duruyorsun. Tuncay seni görünce ızgaranın kapağını kapatıyor.', '!tuncay_ziyaret'],
      [N, 'Karşıya geçiyorsun. Tuncay dünkü tepsiyi yıkayıp geri vermek üzereymiş, seni görünce tepsiyi uzatıyor.', 'tuncay_ziyaret'],
      ['tuncay', 'Kaşar mı? Duydum, Bayram Usta zam yapmış. Bana da yaptı. Bu memlekette her şey artar, bir tek bizim sabrımız azalır.'],
      [N, 'Tuncay’ın kaşarı da Kars’tan geliyor. İkiniz birlikte alırsanız toptan fiyatı düşer, ama o zaman Tuncay’la aynı kasadan para çıkar.'],
      ['riza', 'Ben Tuncay’la kırk yıl aynı toptancıdan bir şey almadım. Ama kırk yıl önce kaşar da yüz liraydı.']],
      ipucu: 'Kaşarın kalitesi tostun kendisi. Fiyatı da kasanın kendisi.',
      choices: [
        { t: 'Kars kaşarı, Bayram Usta, yeni fiyatıyla. Tost tosttur.', to: 'b3b', set: 'kasar_kars', guven: { riza: +1, kasa: -1 } },
        { t: 'Melis’in toptancısı, Trakya kaşarı. Kasa nefes alsın.', to: 'b3b', set: 'kasar_ucuz', guven: { kasa: +1, riza: -1 } },
        { t: '“Tuncay abi, kaşarı birlikte alalım mı? Kırk kilo, toptan.”', to: 'b3b', set: 'kasar_ortak', guven: { mahalle: +1, kasa: +1 } }] },

    b3b: { set: 'sokak', on: ['tuncay', 'kerem'], lines: [
      [N, 'Bayram Usta’yı arayıp siparişi veriyorsun. Telefonun öbür ucunda yaşlı bir adam “Rıza’nın yerine selam söyle” diyor, sesi titriyor.', 'kasar_kars'],
      [N, 'Trakya kaşarı öğleden sonra geliyor. Rıza Dayı bir dilimini kopartıp kokluyor, sonra hiçbir şey demeden taburesine dönüyor.', 'kasar_ucuz'],
      [N, 'Tuncay bir süre bıyığını çekiştiriyor, sonra elini uzatıyor. “Kırk kilo” diyor. “Ama faturayı ben keserim, sen hesap bilmezsin.” El sıkışıyorsunuz.', 'kasar_ortak'],
      ['tuncay', 'Bak bu Rıza abiye bile nasip olmadı. Yirmi beş yıl kavga ettik, bir kilo kaşar ortak almadık.', 'kasar_ortak'],
      [N, 'Saat dörtte beyaz zabıta arabası köşeyi dönüyor. Kerem iniyor ama bugün elinde metre yok, bir dosya var.'],
      ['kerem', 'İyi günler. Belediye yeni işletmeleri ilk hafta denetler. Mutfağa ve evraka bakmam gerekiyor.'],
      ['kerem', 'Dünkü tost için de teşekkür ederim. Bu resmî ziyaret ama, onu ayrı tutalım.', 'kerem_tost'],
      [N, 'Rıza Dayı taburesinden “Kerem oğlum, buzdolabının arkasına bakma” diye sesleniyor. Kerem durup Rıza Dayı’ya bakıyor.']],
      next: 'b4' },

    b4: { set: 'kafe', on: ['kerem', 'riza'], lines: [
      [N, 'Mutfak tezgâhın arkası demek: kırk yıllık makine, iki semaver, bir buzdolabı ve bir lavabo. Kerem kasketini çıkarıp koltuğunun altına alıyor.'],
      ['kerem', 'Neden buzdolabının arkasına bakmayayım Rıza Amca?'],
      ['riza', 'Kırk yıldır kimse bakmadı. Ne çıkacağını ben de bilmiyorum.'],
      [N, 'Kerem bunun şaka mı itiraf mı olduğunu çözemiyor. Sana dönüp dosyasını açıyor.']],
      ipucu: 'Kerem kurala bakar. Ama kuralı nasıl karşıladığına da bakar.',
      choices: [
        { t: '“Buyurun, mutfak sizin. Buzdolabının arkasına da bakın, ben de merak ediyorum.”', to: 'b4b', set: 'kerem_mutfak', guven: { kerem: +2 } },
        { t: 'Resmî ol. Belgeleri tek tek çıkar, bir şey söyleme.', to: 'b4b', set: 'kerem_resmi', guven: { kerem: +1, kasa: +1 } },
        { t: '“Her gün geleceğinize göre size bir abonelik yapalım. Ayda otuz tost, yüzde on indirim.”', to: 'b4b', set: 'kerem_saka', guven: { kerem: +1, mahalle: +1 } }] },

    b4b: { set: 'kafe', on: ['kerem', 'riza'], lines: [
      [N, 'Buzdolabını birlikte duvardan çekiyorsunuz. Arkadan 1987 tarihli bir takvim, iki çay kaşığı ve bir piyango bileti çıkıyor. Kerem bileti Rıza Dayı’ya uzatıyor.', 'kerem_mutfak'],
      ['riza', 'Bu bilet bana yüz lira çıkmıştı! Kırk yıldır bunu arıyordum.', 'kerem_mutfak'],
      [N, 'Sağlık raporunu, sicili ve vergi levhasını tek tek tezgâha diziyorsun. Kerem her birini okuyup başını sallıyor, kâğıtların köşelerini de düzeltiyor.', 'kerem_resmi'],
      [N, 'Kerem gülmemeye çalışıyor ama kulakları kızarıyor. “İndirim rüşvet sayılır” diyor. “Ama abonelik... yönetmelikte abonelik yok.”', 'kerem_saka'],
      [N, 'Mutfak temiz çıkıyor. Kerem dosyasında bir sayfa çevirip kaşlarını kaldırıyor.'],
      ['kerem', 'Mutfak tamam. Ama işletme ruhsatı dosyada yok. Belediye kaydında bu dükkân sanki hiç açılmamış gibi görünüyor.']],
      next: 'g2kanit' },

    g2kanit: { set: 'kafe', on: ['kerem', 'riza'], lines: [
      [N, 'Rıza Dayı tezgâhın altındaki çekmeceyi gösteriyor. İçi kâğıt dolu: faturalar, lokum kutuları, eski fotoğraflar, bir de katlanmış sarı bir belge.'],
      ['kerem', 'Ruhsatı göremezsem tutanak yazmak zorundayım. Bana gösterebileceğiniz bir belge var mı?']],
      ipucu: 'Kerem kâğıda inanır. Kırk yıllık bir dükkânın en eski kâğıdı hangisi?',
      oyun: { tur: 'kanit', kim: 'kerem', soru: 'Zabıta Kerem’e hangi belgeyi gösteriyorsun?', esyalar: [
        { id: 'ruhsat', ad: 'Sarı belge', t: '1984 tarihli, Şişli Belediyesi mühürlü işletme ruhsatı. Köşesinde çay lekesi var.', sonuc: 'dogru', tepki: 'Kerem belgeyi ışığa tutuyor. “1984” diyor. “Benim doğduğum yıldan önce. Bu hâlâ geçerli.”' },
        { id: 'foto', ad: 'Eski fotoğraf', t: 'Genç Rıza, genç Hikmet ve yeni bir tost makinesi, 1984 yazı.', sonuc: 'yanlis', tepki: 'Kerem fotoğrafa uzun uzun bakıyor. “Çok güzel” diyor. “Ama fotoğraf ruhsat değil.”' },
        { id: 'lokum', ad: 'Lokum kutusu', t: 'Nuri Bey’in kırk yıldır bıraktığı lokumlar.', sonuc: 'komik', tepki: 'Kerem kutuya bakıyor, sonra sana. “Bunu tutanağa nasıl yazayım?” Bir lokum alıyor.' }] },
      choices: [
        { t: 'Zabıta denetiminden alnının akıyla çıktın.', to: 'b4c', sonuc: 'dogru', adim: 'd2_menu.denetim', guven: { kerem: +1 } },
        { t: 'Kerem gülümseyerek bir uyarı yazdı: “Ruhsat bir hafta içinde gösterilecek.”', to: 'b4c', set: 'g2_ruhsat_uyari' }] },

    b4c: { set: 'kafe', on: ['emre', 'riza'], lines: [
      [N, 'Kerem gidince dükkân bir an sessizleşiyor. Rıza Dayı sarı belgeyi çekmeceye değil, gömleğinin cebine koyuyor.'],
      [N, 'Akşama doğru Emre tezgâhın arkasında ilk latte art denemesini yapıyor. Fincanın içinde Atatürk silueti olması gereken şey daha çok bir patatese benziyor.', 'k2_emre_al'],
      [N, 'Akşama doğru Emre müşteri olarak geliyor, emekli tostunu alıp kapının önüne oturuyor. Halka ışığını kaldırıma kurmuş, Rıza Dayı’yı çekiyor.', 'k2_emre_yok'],
      ['emre', 'Rıza Dede, bir şey sorabilir miyim? Kameraya bakmadan cevap verin. Avokadolu tost yapar mısınız?'],
      ['riza', 'Avokado ne lan?'],
      [N, 'Emre kahkahayı basıyor, telefonu indiriyor. Rıza Dayı hiçbir şey anlamamış, kaşları çatık, tost makinesinin kapağını kapatıyor.'],
      ['emre', 'Bu altın değerinde. Bunu yükleyeceğim ama önce size gösteririm, söz.']],
      next: 'b4m' },

    b4m: { set: 'kafe', on: ['melis', 'riza'], lines: [
      [N, 'Akşam kepengi yarıya indirirken Melis yeniden uğruyor. İşten çıkmış, yaka kartı hâlâ boynunda, elinde iki simit var.'],
      ['melis', 'Bugünün rakamlarına baktım. Kerem cezası yok, kaşar meselesi hallolmuş. Yine de kira kalemi bütün tabloyu kırmızıya boyuyor.'],
      [N, 'Melis simitlerden birini ikiye bölüp yarısını Rıza Dayı’ya uzatıyor. Rıza Dayı reddediyor, sonra yine de alıyor.'],
      ['melis', 'Bir şey daha var. Hikmet Bey kirayı neden bu kadar artırdı, onu sordum etrafa. Bölgede bir zincir yer arıyormuş. Adını kimse söylemiyor.'],
      [N, 'Rıza Dayı simidini bırakıp Melis’e bakıyor. “Zincir mi?” diyor. “Bizim sokağa zincir girmez. Kırk yılda bir eczane zincir oldu, o da kapandı.”']],
      ipucu: 'Melis kazmaya hazır. Ama kazdıkça bu iş onun da işi olacak.',
      choices: [
        { t: '“Melis, o zinciri bulabilir misin? Plazadaki tanıdıklarına sor.”', to: 'b4m2', set: 'melis_arastir', guven: { melis: +1 } },
        { t: '“Boş ver. Önce kirayı düşünelim, zincir sonra.”', to: 'b4m2', set: 'melis_birak', guven: { kasa: +1 } }] },

    b4m2: { set: 'kafe', on: ['melis', 'riza'], lines: [
      [N, 'Melis telefonunu çıkarıp hemen birine yazıyor. “Eski stajyerim emlak tarafında” diyor. “Bir haftaya bilirim.”', 'melis_arastir'],
      ['melis', 'Ama bir şartım var. Bulursam bir avokadolu tost hakkım olacak. Klasik menüde olmasa bile.', 'melis_arastir'],
      [N, 'Melis omuz silkiyor. “Sen bilirsin” diyor, ama tablosunda bir hücreyi sarıya boyuyor ve yanına küçük bir soru işareti koyuyor.', 'melis_birak'],
      [N, 'Rıza Dayı kepengin altından çıkıp eve giderken Melis arkasından bakıyor. “Senin dayın bir şey biliyor” diyor. “Zincir deyince eli titredi.”'],
      [N, 'Sen de görmüştün. Rıza Dayı simidi bırakınca gömleğinin cebinden sarı ruhsatı çıkarmış, avucunda sıkı sıkı tutuyordu.']],
      next: 'b4n' },

    b4n: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Kepengi indirirken eğiliyorsun. Alt çıtada, dün gece zarfın düştüğü yerde yeni bir turuncu çıkartma var.'],
      [N, 'Aynı tost dilimi, aynı tek kelime: “Yakında.” Dün gece gördüğün çıkartma bu sabah yoktu; biri sökmüş, akşam da yenisini yapıştırmış.'],
      [N, 'Sokakta kimse yok. Tuncay’ın kepengi inik, fırının ışığı sönük; yalnızca köşedeki rezidansın lobisi aydınlık.']],
      ipucu: 'Çıkartmayı kim yapıştırdıysa yarın da gelecek. Ondan elinde ne kalacağına karar ver.',
      choices: [
        { t: 'Tırnağınla kazı, çöpe at.', to: 'g2emre', set: 'cikartma_at' },
        { t: 'Bıçağın ucuyla dikkatle kaldır, katlamadan çekmeceye koy.', to: 'g2emre', set: 'cikartma_sakla' },
        { t: 'Fotoğrafını çekip Melis’e gönder: “Bu kimin logosu?”', to: 'g2emre', set: 'cikartma_melis', guven: { melis: +1 } }] },

    g2emre: { set: 'kafe', on: ['emre'], lines: [
      [N, 'Gece dokuzda telefonun titriyor. Emre üç metre ötede oturuyor ama yüz yüze konuşmak yerine yazmayı seçmiş.']],
      ipucu: 'Emre bir şeyi doğru yaparsa milyonlar izler. Yanlış yaparsa da.',
      oyun: { tur: 'sohbet', kim: 'emre', soru: 'Emre video taslağını onaya gönderdi.', akis: [
        ['emre', 'patron videoyu kurguladım. 15 saniye. bak'],
        ['emre', 'başlık: “avokado ne lan” 😂 altına da dükkânın adı'],
        { secenek: [
          { t: 'Başlık iyi. Ama Rıza Dayı’yı alay konusu yapma.', y: 1, cevap: [['emre', 'tamam. alay değil, sevgi. altına “kırk yıllık tost” yazarım']] },
          { t: 'Yükle gitsin. Ne olursa olsun.', y: 0, cevap: [['emre', 'yüklüyorum 🚀']] },
          { t: 'Kimseye gösterme bunu.', y: -1, cevap: [['emre', 'ama patron... tamam. taslakta duruyor']] }] },
        ['emre', 'bir de menüyü çeksem mi? tahtayı?'],
        { secenek: [
          { t: 'Çek. Emekli tostu 30 yazısı görünsün.', y: 1, cevap: [['emre', 'o yazı efsane, görünür']] },
          { t: 'Tahtayı çekme, dükkânın içini çek.', y: 0 }] }] },
      choices: [
        { t: 'Emre’nin videosuna doğru ayarı verdin.', to: 'b5', sonuc: 'iyi', adim: 'd2_menu.video', guven: { mahalle: +1 } },
        { t: 'Emre videoyu kendi bildiği gibi yükledi.', to: 'b5', set: 'g2_video_kendi' }] },

    b5: { set: 'kafe', mood: 'gece', on: ['riza', 'emre'], son: true, lines: [
      [N, 'Gece on bir. Kepenk yarıya inik, dükkânda tek başınasın; zonklayan ayaklarını karşı tabureye uzatmışsın. On beş saat ayakta durmak plazadaki toplantılara hiç benzemiyor.'],
      [N, 'Melis’ten bir link geliyor, altında tek kelime: “Bak.” Linki açıyorsun.'],
      [N, 'On beş saniyelik video. Rıza Dayı tost makinesinin başında, kaşları çatık. Arkadan Emre’nin sesi: “Avokadolu tost yapar mısınız?” Rıza Dayı: “Avokado ne lan?”'],
      [N, 'Altında sayaç dönüyor: yüz bin, üç yüz bin, bir milyon. Yorumlar Türkçe, Almanca, İspanyolca. Biri “Bu adam benim dedem” yazmış.'],
      [N, 'Gece yarısını geçerken Rıza Dayı arıyor. Sesi uykulu ve şaşkın.'],
      ['riza', 'Yeğenim, Sevgül aradı. Torunu aramış, ben televizyona çıkmışım. Hangi televizyon? Ben bugün hiç televizyona çıkmadım.'],
      [N, 'Telefonu kapatınca mahalle grubunda mesajlar birikmiş. Tuncay “Rıza abi ünlü oldu, kokoreçte de çekim var mı?” yazmış, Sevgül Teyze üç tane dua emojisi göndermiş.'],
      [N, 'Grupta Nuri Bey’in ilk mesajı da duruyor: “Kartım çıktı. Borcum yarın sabah tezgâhta.”', 'veresiye_nuri'],
      [N, 'Sevgül Teyze gruba bir şey yazmamış. Sana ayrıca yazmış: “Nuri bugün eve çaysız döndü.”', 'veresiye_yok'],
      [N, 'Melis’in linkinin altında bir mesaj daha var: “Çıkartmadaki logo bir yerden tanıdık. Yarın bakarım.”', 'cikartma_melis'],
      [N, 'Bir de bilinmeyen bir hesaptan özel mesaj gelmiş, turuncu bir profil resmiyle: “Harika içerik! Bir görüşme ayarlayalım mı?” Mesajı açmadan bırakıyorsun.'],
      [N, 'Sayaç bir buçuk milyonu geçiyor. Yarın sabah altıda kepengi kaldırdığında karşında kaç kişi olacağını düşünüyorsun. Kalkıp eve gitmek aklına bile gelmiyor.']],
      gelecek: 'Kuyruk köşeyi dönüyor, kaşar bitiyor, Zabıta Kerem kaldırımı ölçüyor ve kalabalığın içinde siyah takım elbiseli bir kadın kartvizit dağıtıyor.' }
  }
};
