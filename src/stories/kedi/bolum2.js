import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 2: "Polis Yok"
// Mekânlar: yali/safak, sokak (yalının kapısı, polis), yali (kütüphane), sariyer_sahil (Fikriye Teyze), kafe (Sarıyer'de bir kahveci), yali/gece.
// KARAKTERLER: tolga, nihat, fikriye, lara, begum.
// Okunan: kural_harfiyen / kural_esnek, can_supheli, sabah_ara.
// Bu bölümün bayrakları:
//   tolga_anlat / tolga_sakla          polise fidye notunu söylemek
//   not_isik / not_birak               notu ışığa tutmak (isik: delil fidye)
//   fikriye_soz / fikriye_gec          Fikriye Teyze'nin şartı
//   lara_ortak / lara_sus              rakip influencer

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Bir hafta sonu için İstanbul’un en ünlü kedisi Sultan Mahmut’a bakıcı oldun.'],
    ['Kırk maddelik listeyi harfiyen uygulayacağına söz verdin.', 'kural_harfiyen'],
    ['Gece iskelede Begüm Hanım’ın yeğeni Can’la karşılaştın. Bot kullanıyordu.'],
    ['Can’a Sultan’ın fırtınada nereye saklandığını anlattın.', 'can_bilgi'],
    ['Can’a “Madde kırk, söyleyemem” dedin.', 'can_yalan'],
    ['Fırtına gecesi Sultan kayboldu. Kapının altında fidye notu: iki milyon, yetmiş iki saat, polis yok.']],
  gorevler: [
    { id: 'k2_polis', ad: 'Polis yok', alt: 'Fidyeci polis istemiyor, Begüm Hanım da. Yetmiş iki saatin ilk gününde iz topla.',
      adimlar: [{ id: 'not', ad: 'Notun sırrını çöz' }, { id: 'kayikhane', ad: 'Kayıkhanede eksik olanı bul' }, { id: 'tolga', ad: 'Komiser yardımcısının önünde soğukkanlı kal' }], gerek: 2,
      odul: { guven: { takip: +1 }, not: 'Sultan’ın takipçileri sana daha çok güveniyor · sezon ipucu: fidye notunun kâğıdı bu evden çıktı.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g2soguk, yazıcının son işi), Tolga kapıdayken süreli karar (b1), kayıkhane
    // (g2ara, iskele plakası), Paris'ten Begüm Hanım'la yazışma (g2begum), Lara'yla pembe kafede uzun konuşma (g2lara).
    g2soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, 'Bir kütüphane. Bin kitap ve bir yazıcı. Yazıcının küçük ekranı karanlıkta yeşil yanıyor.'],
      [N, 'Ekranda son iş: beş elli iki. Tek sayfa. Çekmece iki.'],
      [N, 'Çekmece ikide armalı kâğıtlar duruyor. Begüm Hanım’ın arması. Bir taç, bir kedi patisi.'],
      [N, 'Bu ekrana bakmak için önce kapıyı çalan bir komiser yardımcısına yalan söyleyip söylemeyeceğine karar vermen gerekecek.']],
      next: 'b0' },

    g2ara: { set: 'iskele', mood: 'safak', lines: [
      [N, 'Kayıkhanenin kapısı aralık. İçeride rutubet, halat ve benzin kokusu. Dün geceden beri bir şey değişmiş. Ne olduğunu bulman lazım.']],
      ipucu: 'Dün gece ne gördüysen bugün yerinde mi, bak. Bir de yere: yosun, iplik, iz.',
      oyun: { tur: 'ara', soru: 'Kayıkhanede ve iskelede eksik olanı bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'gise', ad: 'Kayıkhane kapısı', t: 'İçeride katlanır bir merdiven, ters duruyor. Ayaklarında taze iskele yosunu. Biri bunu bu gece pencereye dayamış.' },
          { yer: 'kova', ad: 'Beyaz kova', t: 'Kovada bir yağmurluk askısı var. Yağmurluk yok. Sarı, çok büyük bir yağmurluk fırtınada birine lazım olmuş.' },
          { yer: 'tabure', ad: 'Tabure', t: 'Taburenin çivisine takılmış kırmızı bir kadife iplik. Sultan’ın tasması kırmızı kadife. Çok kırmızı. Çok kadife.' },
          { yer: 'fener', ad: 'Fener direği', bos: true, t: 'Fenerin camında bir kedi pati izi. Hayır, martı. Hayır, bir yaprak. Yorgunsun.' },
          { yer: 'paspas', ad: 'Islak tahtalar', bos: true, t: 'Tahtada yağ lekesi. Tolga sabah fotoğrafını çekti zaten. Hapşırarak.' }],
        sonucMetni: { tamam: 'Ters bir merdiven, eksik bir yağmurluk, kırmızı bir iplik. Sultan pencereden atlamadı. Pencereden alındı.', eksik: 'Nihat Bey kayıkhanenin kapısında beliriyor. “Madde otuz: bakıcı kayıkhaneye girmez.” Çıkıyorsun.' } },
      choices: [
        { t: 'Kayıkhanede eksik olanı buldun.', to: 'b3', sonuc: 'tamam', adim: 'k2_polis.kayikhane' },
        { t: 'Kayıkhaneye yarım baktın.', to: 'b3' }] },

    g2begum: { set: 'sariyer_sahil', lines: [
      [N, 'Sahilden kalkarken tablet değil, telefon titriyor. Begüm Hanım. Paris’ten. Büyük harflerle, noktalama işaretleriyle, sinirle.']],
      ipucu: 'Begüm Hanım korkuyor ama korktuğunu yazmaz. Yazdığı şeyin altını oku.',
      oyun: { tur: 'sohbet', kim: 'begum', soru: 'Begüm Hanım Paris’ten yazıyor.', akis: [
        ['begum', 'Takipçiler soruyor. Sultan neden paylaşım yapmıyor? Ne diyeceğiz?'],
        ['begum', 'Polis yok. Hatırlatırım. Madde kırk.'],
        { secenek: [
          { t: 'Begüm Hanım, iz buldum. Pencereye merdiven dayamışlar.', y: 1, cevap: [['begum', 'Merdiven mi? Bizim kayıkhanedeki mi?'], ['begum', 'Nihat’a sormayın. Nihat’ı üzmeyin. Lütfen.']] },
          { t: 'Takipçilere “Sultan dinleniyor” diyelim.', y: 0, cevap: [['begum', 'Sultan hiç dinlenmez. Sultan poz verir.'], ['begum', 'Ama olur. Dinleniyor.']] },
          { t: 'Polisi aramamız lazım.', y: -1, cevap: [['begum', 'HAYIR.'], ['begum', 'Notu okudunuz. Yetmiş iki saat. Lütfen.']] }] },
        ['begum', 'Ben yarın sabah dönüyorum. İlk uçak. Sultan’ın mamasını oda sıcaklığında tutun.'],
        { secenek: [
          { t: 'Tutuyorum. Kâsesi de yerinde.', y: 1, cevap: [['begum', 'Teşekkür ederim. Kâsesinin yeri değişmesin. Kokusunu bilsin.']] },
          { t: 'Sultan burada değil ki...', y: -1, cevap: [['begum', 'Biliyorum.'], ['begum', 'Ama dönecek. Mama hazır olsun.']] },
          { t: 'İyi yolculuklar.', y: 0, cevap: [['begum', 'Uçakta uyuyamam. Yedi yıldır Sultan’sız uçmadım.']] }] }],
        sonucMetni: { iyi: 'Begüm Hanım bir kalp gönderiyor. Sonra siliyor. Sonra bir daha gönderiyor.', orta: 'Begüm Hanım çevrimdışı. Paris’te saat geç. Uyumuyor ama.', kotu: 'Begüm Hanım bir tek nokta gönderiyor. Begüm Hanım’ın noktası bir duvardır.' } },
      choices: [
        { t: 'Begüm Hanım’la yazıştın.', to: 'b4' }] },

    g2lara: { set: 'kafe', on: ['lara'], tepki: [
      { satir: 3, secenekler: [{ t: 'Gerçekten mi?', y: 0, ifade: 'saskin', cevap: 'Gerçekten. Dört yüz bin kişi.' }, { t: 'Çok tatlı.', y: 1, ifade: 'gulumse', cevap: 'Tatlı değil, strateji.' }, { t: 'Çok saçma.', y: -1, cevap: 'Saçma ama çalışıyor.' }] },
      { satir: 9, secenekler: [{ t: 'Birlikte buluruz.', y: 1, ifade: 'gulumse', cevap: 'Buluruz. Sonra paylaşırız.' }, { t: '(pastayı ye)', y: 0 }, { t: 'Paylaşım yok.', y: -1, cevap: 'Tamam. Yok. Şimdilik.' }] }], lines: [
      [N, 'Lara şekerden kediyi pastanın üstünden alıyor, avucunda tutuyor. Yemiyor. Fotoğrafını da çekmiyor. Bu, Lara için büyük bir fedakârlık.'],
      ['lara', 'Sultan’la ilk tanıştığımda bana tısladı. Kameraya değil, bana. Sonra kameraya döndü ve gülümsedi. Kediler gülümser mi? O gülümser.'],
      [N, '“Kaç kere birlikte çekim yaptınız?” diyorsun.'],
      ['lara', 'On dört. On dördünde de beni görmezden geldi. Takipçiler buna “düşman kardeşler” dedi. En çok izlenen videom, bir kedinin beni umursamaması.'],
      [N, '“Peki onu kim kaçırmak ister?” diyorsun. Sesini alçaltıyorsun. Pembe kafede pembe bir fısıltı.'],
      ['lara', 'Herkes. Mama markaları, rakip kediler, rakip kedilerin anneleri. Geçen ay bir İran kedisinin sahibi Sultan’a beddua etti. Canlı yayında.'],
      [N, '“Beddua mı?” diyorsun. Lara başını sallıyor. Ciddi.'],
      ['lara', 'Ama asıl şunu söyleyeyim: Sultan’ın hesabını yöneten ajans geçen hafta değişti. Begüm Hanım bilmiyor. Can Bey değiştirdi.'],
      [N, 'Şekerden kedi Lara’nın avucunda erimeye başlıyor. Lara fark etmiyor. Sana bakıyor, bir şey söyleyip söylememek arasında.'],
      ['lara', 'Bunu benden duymadın. Ben bir şey söylemedim. Bir pasta yedim, o kadar. Bir de şekerden bir kedi.'],
      [N, 'Avucunu açıyor. Kedi erimiş, şekilsiz, pembe bir leke. Lara peçeteyle siliyor, gülüyor, gözleri gülmüyor.'],
      ['lara', 'Bulursan önce bana söyle. Ağlamak istiyorum. Kamerasız.']],
      next: 'b4x' },

    b0: { set: 'yali', mood: 'safak', bolum: 'Bölüm 2 · Polis Yok', on: ['nihat'], lines: [
      [N, 'Sabah sekiz. Salonda telefon elinde. Sultan’ın hesabı. Siyah fotoğraf. “Özledim? 🐾” Yorumlar akıyor: “Sultan iyi mi?”, “ne oldu”, “kapak fotoğrafı mı bu?”'],
      [N, 'Ayarlar. Oturumlar. Bir cihaz daha giriş yapmış. Gece 03.40. Konum: belirsiz. Cihaz: “iPhone (Can)”.'],
      [N, 'Can. İsmini değiştirmemiş bile. Ya çok aptal ya çok emin.'],
      [N, 'Nihat Bey omzunun üstünden bakıyor. Gözlüğünü takmış. Ekrana dokunmadan okuyor. Bir şey demiyor. Dudakları bir an sıkılıyor.'],
      ['nihat', 'Can Bey dün gece burada değildi. Begüm Hanım’a öyle söyleyeceğim. Burada değildi.'],
      [N, 'Nihat Bey bunu bir emir gibi söylüyor. Ya da bir rica gibi. Ya da bir yalan gibi.']],
      next: 'b0x' },

    b0x: { set: 'yali', mood: 'safak', on: [], lines: [
      [N, 'Telefonun durmuyor. Sultan’ın hesabına yorumlar. Beş yüz. Bin. Biri bir haber sitesinden: “Sultan Mahmut’un hesabında gizemli paylaşım.”'],
      [N, 'Bir mail. Begüm Hanım’ın PR ajansından. Konu satırı büyük harf: “ACİL. SULTAN’IN İMAJI.” İçinde bir plan: bugün bir “sanat fotoğrafı” açıklaması, yarın bir mama reklamı.'],
      [N, 'Bir mail daha. Bir mama markası. Sözleşme. Sultan’ın bu ay üç fotoğraf borcu var. Gecikirse ceza.'],
      [N, 'Bir mail daha. Bir televizyon programı. Sabah kuşağı. “Sultan’ı stüdyoya getirebilir misiniz? Salı.” Salı. Sultan nerede, kimse bilmiyor.'],
      [N, 'Mutfaktan Nihat Bey’in sesi. Kahvaltı hazır. Tek kişilik. Ama iki kâse var tezgâhta. Biri yerde. Boş.']],
      next: 'b0y' },

    b0y: { set: 'yali', mood: 'safak', on: ['nihat'], tepki: [{ satir: 3, secenekler: [{ t: 'Taht mı? Hahaha!', y: 1, ifade: 'gulumse', cevap: 'Kadife. El işi.' }, { t: '(kutuyu kapat)', y: 0 }, { t: 'Bu biraz fazla.', y: -1, ifade: 'kizgin', cevap: 'Sultan Bey için az bile.' }] }], lines: [
      [N, 'Kapı zili. Bir kurye. Elinde kocaman bir kutu. Kurdeleli. Üstünde altın harflerle: “Sultan Mahmut Bey’e. Sevgilerle, bir hayranı.” Kurye kutuyu uzatıyor, imza istiyor.'],
      [N, '“Sultan Bey imza atamaz” diyor Nihat Bey. Kurye bir an düşünüyor. “Pati izi de olur” diyor. Nihat Bey bir stampa çıkarıyor. Mürekkepli. Kutunun içinde bir pati şeklinde kaşe. Sultan’ın patisi. Yedi yıldır kaşe olarak kullanılıyor.'],
      [N, 'Kutu açılıyor. İçinde küçük bir taht. Kadife, mor, altın kenarlı. Bir kedi boyunda. Bir kart: “Kral tahtına layık.” Arkasında bir mama markasının logosu.'],
      ['nihat', 'Bu ay üçüncü taht. Birini Sultan Bey tırmaladı, birini kustu. Üçüncüsünü bodruma koyarım. Sultan Bey tahta oturmaz. Sultan Bey pencereye oturur.'],
      [N, 'Kurye gitmiyor. Kapıda duruyor. “Bir fotoğraf çekebilir miyim?” diyor. “Sultan’la. Kızım bayılır.” Nihat Bey kapıyı yavaşça kapatıyor. Kurye kapanan kapının önünde, telefonu havada.'],
      [N, 'Nihat Bey kapıya sırtını veriyor. Bir an gözlerini kapatıyor. Sonra açıyor. “Kahvaltı soğuyor” diyor. Ses tonu her sabahki gibi. Elleri değil.']],
      next: 'b0c' },

    b0c: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Mutfak. Nihat Bey yerdeki boş kâseye bakıyor. Yedi yıllık alışkanlık. Her sabah önce bir kâse yere. Bu sabah da koymuş. Kimse itmedi.'],
      [N, 'Nihat Bey kâseyi kaldırmıyor. Yerde bırakıyor. Önlüğünü düzeltiyor. Sana bir çay koyuyor. Bardağın altına bir peçete. Sonra bir tane daha. Elleri meşgul olsun diye.'],
      [N, 'Yatak odasına dönüyorsun. Açık pencere. Aşağısı iskele. Pencerenin altında yağmurdan ıslanmış bir saçak. Saçağın ucunda iki iz. Yuvarlak, derin. Bir merdivenin ayakları.'],
      [N, 'Pencerenin pervazında çamur. Küçük bir parça. Kuruyor. Bir ayakkabı ucu gibi. Kedinin değil. Kedi çamura basmaz. Kedi pervazdan atlar.'],
      [N, 'Pervazın dış kenarında bir çizik. Taze. Sanki biri pencereyi dışarıdan bir aletle açmış. Ya da açılmış pencereyi zorlamış gibi göstermek istemiş.'],
      [N, 'Aşağıda iskelede bir martı. Bir şeyi gagalıyor. Kırmızı bir şey. Kumaş. Martı kumaşı alıp uçuyor. Denize düşürüyor.']],
      next: 'b1' },

    b1: { sure: 10, set: 'sokak', on: ['tolga', 'nihat'], tepki: [{ satir: 2, secenekler: [{ t: 'Çok yaşa!', y: 1, ifade: 'gulumse', cevap: 'Sağ olun. Hapşu! Bir daha söylemeyin, yine hapşırırım.' }, { t: '(mendil uzat)', y: 1 }, { t: 'Kedi yok burada.', y: -1, ifade: 'saskin', cevap: 'Burnum yalan söylemez.' }] }], lines: [
      [N, 'Kapı çalıyor. Zil değil. Tokmak. Üç kere. Resmi.'],
      [N, 'Kapıda biri. Otuzlarında, ceketli, rozetli. Komiser yardımcısı Tolga. Elinde bir defter. Burnunda bir mendil.'],
      ['tolga', 'Günaydın. Komşunuz aradı. Gece ikide yalının iskelesinden fırtınada bir bot çıkmış. Bir kontrol. Her şey yolunda mı? Hapşu!'],
      [N, 'Tolga kapının eşiğinde hapşırıyor. Bir kere. İki kere. Üçüncüde gözleri yaşarıyor.'],
      ['tolga', 'Pardon. Kedi alerjim var. Bu evde kedi mi var? Hapşu! Çok kedi mi var?'],
      [N, 'Nihat Bey arkanda. Bir şey söylemiyor. Ama sana bakıyor. Fidye notunda üç kelime: “Polis yok.”'],
      [N, 'Tolga defterine bir şey yazıyor. Sonra sana bakıyor. Gözleri kızarmış ama keskin. “Bir şey mi var?” diyor. “Yüzünüz bir şey söylüyor.”'],
      [N, 'Tolga’nın gözü salondaki portreye kayıyor. Sultan. Yağlıboya, altın çerçeveli, insan boyunda. Tolga portreye bakıp bir daha hapşırıyor. “Resme de mi?” diyorsun. “Psikolojik” diyor Tolga. “Sekiz yıldır.”']],
      ipucu: 'Not “polis yok” diyor. Ama polis kapıda, hapşırıyor. Söylemek bir risk, saklamak başka bir risk.',
      choices: [
        { t: 'Tolga’yı içeri al. Kapıyı kapat. Fısılda: “Bir kedi kaçırıldı.”', to: 'b1b', set: 'tolga_anlat', adim: 'k2_polis.tolga', guven: { tolga: +2, begum: -1 } },
        { t: '“Her şey yolunda. Fırtınada bot kontrolü. Teşekkürler.”', to: 'b1b', set: 'tolga_sakla', varsayilan: true, adim: 'k2_polis.tolga', guven: { begum: +1 } }] },

    b1b: { set: 'yali', on: ['tolga', 'nihat'], lines: [
      [N, 'Tolga içeri giriyor. Mendil burnunda. Notu okuyor. Hapşırıyor. Notun üstüne değil, kenara, dikkatle. Bir profesyonel.', 'tolga_anlat'],
      ['tolga', 'İki milyon. Bir kedi için. Ben polis olalı sekiz yıl. Kuyumcu, banka, bir kere bir köpek. Kedi ilk. Resmi kayıt açmayacağım. Henüz. Siz de kimseye söylemeyin. Kaçıranlar izliyorsa izliyordur.', 'tolga_anlat'],
      [N, 'Tolga kartını bırakıyor. Arkasına cep numarası. “Antihistaminik alacağım” diyor. “Sonra döneceğim. Sivil.”', 'tolga_anlat'],
      [N, 'Tolga başını sallıyor. İnanmıyor. Belli. Ama kartını yine de bırakıyor. “Bir şey olursa” diyor. Hapşırıyor. Gidiyor. Kapıda dönüyor. “Bu evde kedi var değil mi? Burnum yalan söylemez.”', 'tolga_sakla'],
      [N, 'Kapı kapanıyor. Nihat Bey kütüphaneye yürüyor. Sana da gel işareti yapıyor. Masada fidye notu.']],
      next: 'b1c' },

    b1c: { set: 'iskele', mood: 'safak', on: ['tolga?tolga_anlat'], lines: [
      [N, 'İskele. Islak tahta. Tolga eğiliyor. Mendil burnunda. Tahtadaki yağ lekesine bakıyor. Bir bot motoru. Benzin. Taze.', 'tolga_anlat'],
      ['tolga', 'Fırtınada bu iskeleye bot yanaştırmak deliliktir. Ya çok iyi denizci ya çok borçlu biri. Hapşu! Bu da kedi tüyü. Rüzgâr bile kedi tüyü taşıyor.', 'tolga_anlat'],
      [N, 'Tolga bir babanın dibinden bir şey çekiyor. Bir parça kumaş. Kırmızı kadife. Bir tasmanın parçası. Bir naylon poşete koyuyor. Cebinden çıkardığı poşet. Hep yanında taşıyormuş.', 'tolga_anlat'],
      ['tolga', 'Resmi değil bu. Ben sadece kumaş topluyorum. Hobim. Hapşu!', 'tolga_anlat'],
      [N, 'İskele. Islak tahta. Tek başınasın. Tahtada bir yağ lekesi. Bir bot motoru. Benzin kokusu hâlâ havada.', 'tolga_sakla'],
      [N, 'Bir babanın dibinde kırmızı bir şey. Kadife. Sultan’ın tasmasının parçası. Cebine koyuyorsun. Sabah merdivende bulduğun tokanın yanına.', 'tolga_sakla'],
      [N, 'İskelenin ucunda bir sigara izmariti. Islak. Filtresi altın şeritli. Pahalı. Dün gece birinin Boğaz’a fırlattığı sigaranın kardeşi.']],
      next: 'b2' },

    b2: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Kütüphane. Bin kitap, bir pencere, bir masa. Masada not. Nihat Bey eldivenlerini takmış. Notun yanında bir büyüteç. Begüm Hanım’ın kocasından kalma.'],
      [N, 'Not kısa. Büyük harfler. Lazer yazıcı. Kâğıt kalın. Krem rengi. Bir otel kâğıdı gibi.'],
      ['nihat', 'Bu kâğıdı tanıyorum galiba. Ama emin değilim. Yaşlandım.'],
      [N, 'Pencereden sabah güneşi geliyor. Notu güneşe tutabilirsin. Ya da büyütece bakarsın. Ya da notu çantana koyup bir uzmana götürürsün.']],
      ipucu: 'Bir kâğıt bazen yazısından çok kendisiyle konuşur.',
      choices: [
        { t: 'Notu pencereye, güneşe tut.', to: 'b2b', set: 'not_isik', adim: 'k2_polis.not', delil: 'fidye', guven: { takip: +1 } },
        { t: 'Notu zarfına koy. “Bunu bir uzmana götüreceğim.”', to: 'b2b', set: 'not_birak' }] },

    b2b: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Güneş kâğıdın içinden geçiyor. Köşede bir şey beliriyor. Bir filigran. Bir arma. Bir taç, bir kedi, iki harf: “B.H.”', 'not_isik'],
      [N, 'Nihat Bey büyüteci bırakıyor. Yüzü beyaz. “Begüm Hanım’ın kâğıdı” diyor. “Kendi armalı. Bu yalıdan başka hiçbir yerde yok. Çekmecesinde. Kilitli.”', 'not_isik'],
      [N, 'Not içeriden yazılmış. Bu yalıdan. Bu yalının kâğıdıyla.', 'not_isik'],
      [N, 'Notu zarfına koyuyorsun. Nihat Bey bakıyor. “Hangi uzman?” diyor. Bilmiyorsun. Nihat Bey başını sallıyor. “Sarıyer’de bir uzman var” diyor. “Kedi uzmanı. Fikriye Hanım. Sahilde. Kırk kedisi var. Polisten iyi.”', 'not_birak'],
      [N, 'Nihat Bey pencereye yürüyor. Boğaz’a bakıyor. “Sahilde bir kadın var” diyor. “Fikriye Hanım. Sultan’ı bulduğumuz gece o da oradaydı. Sarıyer’deki her kediyi bilir.”'],
      [N, 'Nihat Bey kütüphanenin kapısında duruyor bir an. “Bakıcı” diyor. Ses tonu değişiyor. “Hanımefendiye notu ışığa tuttuğunuzu söylemeyin. Daha değil. Önce Sultan Bey.” Kapıdan çıkıyor. Ayak sesleri koridorda hızlanıyor.']],
      next: 'b2c' },

    b2c: { set: 'yali', on: ['nihat'], tepki: [{ satir: 4, secenekler: [{ t: 'Siz de mi uyanıktınız?', y: -1, ifade: 'saskin', cevap: 'Ben her sabah beşte uyanırım.' }, { t: '(ekrana bak)', y: 0 }, { t: 'Yazıcı bozuktur belki.', y: 1, ifade: 'gulumse', cevap: 'Belki. Makineler de yaşlanır.' }] }], lines: [
      [N, 'Kütüphanenin köşesinde yazıcı. Dün gece ışığı yanıp sönen yazıcı. Ekranına dokunuyorsun. Bir menü. Son işler.'],
      [N, 'Son iş: Cumartesi, 05.52. Bir sayfa. Belge adı yok. Kâğıt kaynağı: Çekmece 2.'],
      [N, 'Çekmece 2. Açıyorsun. Krem rengi kâğıtlar. Köşelerinde altın kabartma. Arma. Çekmecenin kilidi var. Kilit açık. Anahtar üstünde.'],
      [N, 'Beşi elli iki geçe biri bu yazıcıdan bir sayfa bastı. Altıda kapının altında bir zarf vardı. Sekiz dakika. Bir yalının içinden kapısına sekiz dakika.'],
      ['nihat', 'Ben altıda kapıyı açtım. Gazeteyi almak için. Zarf oradaydı. Beşte uyanırım ama altıya kadar mutfaktan çıkmam.'],
      [N, 'Nihat Bey bunu sormadan söylüyor. Sen bir şey sormadın. Nihat Bey anahtarı çekmeceden alıyor. Cebine koyuyor. Kilitliyor. “Bundan sonra kilitli” diyor.']],
      next: 'b2d' },

    b2d: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Yalının iskelesinin yanında bir kayıkhane. Ahşap, eski, kapısı aralık. İçeride bir sandal, ters çevrilmiş. Kürekler duvarda. Bir de bir merdiven. Alüminyum, katlanır.'],
      [N, 'Merdiven duvara yaslı. Ama yanlış duruyor. Ters. Ayakları yukarıda. Ayaklarında çamur, kurumamış. Bir de yeşil bir şey. Yosun. İskelenin taşlarındaki yosun.'],
      [N, 'Merdivenin boyunu ölçüyorsun gözünle. Yatak odasının penceresine kadar. Tam. Saçağın ucundaki iki yuvarlak iz. Bu merdivenin ayakları.'],
      [N, 'Kapının yanında bir askı. Bir yağmurluk. Siyah, eski, Nihat Bey’in. Kuru. Dün gece fırtınada kimse giymemiş. Yanındaki askı boş. Bir yağmurluk eksik. Kimin?'],
      [N, 'Kayıkhanenin kapısı rüzgârla çarpıyor. Bir martı içeri bakıyor. Sana. Sonra merdivene. Martılar her şeyi görür. Ama kimseye söylemez.']],
      next: 'g2ara' },

    b3: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Sarıyer sahili. Öğle. Bir bank. Bankın etrafında kırk kedi. Gerçekten kırk. Siyah, sarı, tekir, üç renkli, tek kulaklı, kuyruksuz.'],
      [N, 'Bankın üstünde bir kadın. Yetmişlerinde. Bir alışveriş arabası, içinde kırk kutu mama. Bir pazar çantası. Bir telefon, bir kulaklık, ikisi birden kullanılıyor.'],
      ['fikriye', 'Sultan mı? Biliyorum. Herkes biliyor. Sabah Instagram’da siyah fotoğraf. Kedi annelerinin grubunda konuşuldu. İki yüz teyze. Sarıyer’den Beşiktaş’a.'],
      [N, 'Fikriye Teyze bir kutu mamayı açıyor. Kırk kedi aynı anda başını çeviriyor. Bir orkestra gibi.'],
      ['fikriye', 'Bulurum. İki yüz teyzem var. Her sokağın bir teyzesi. Ama bir şartım var. Bu kırk kediye bir hafta sen bakacaksın. Sabah yedide, akşam yedide. Ben arayacağım, sen besleyeceksin.'],
      [N, 'Kırk kedi sana bakıyor. Seksen göz. Biri, tek kulaklı olan, ayakkabını kokluyor. Hapşırıyor.']],
      ipucu: 'Fikriye Teyze’nin ağı bir istihbarat servisi. Bedeli kırk kedi. Ödersen bu sahil seninle konuşur.',
      choices: [
        { t: '“Anlaştık. Sabah yedide buradayım.”', to: 'b3b', set: 'fikriye_soz', guven: { fikriye: +2 } },
        { t: '“Teyze, zamanım yok. Yetmiş iki saat. Sadece bir haber verin.”', to: 'b3b', set: 'fikriye_gec', guven: { fikriye: -1 } }] },

    b3b: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Tek kulaklı kedi Fikriye Teyze’nin ayakkabısının üstüne oturuyor. Fikriye Teyze kımıldamıyor. “Bunun adı Ferdi” diyor. “Kulağını bir kavgada kaybetti. Kavgayı kazandı ama. Bunu unutma. Kaybeden her zaman kaybetmez.”'],
      [N, 'Fikriye Teyze telefonu kulağına götürüyor. “Kızlar” diyor. “Beyaz Van. Bir mavi bir kehribar göz. Görenler yazsın. Bakıcı bizden.” Sonra telefonu kapatıyor. “Bir saat” diyor. “İki yüz teyze bir saatte bir şehri tarar.”', 'fikriye_soz'],
      [N, 'Fikriye Teyze sana bakıyor. Uzun. “Yetmiş iki saat” diyor. “Kediler zamana bakmaz. Teyzeler de.” Bir mama kutusu daha açıyor. Seni görmezden geliyor. Kırk kedi de.', 'fikriye_gec'],
      [N, 'Sahilin ilerisinde bir kafe. Pembe tenteli. Önünde bir kalabalık. Telefonlar havada. Ortada biri, bir kedi taşıma çantasıyla.']],
      next: 'b3c' },

    b3c: { set: 'sariyer_sahil', on: ['fikriye?fikriye_soz'], lines: [
      [N, 'Fikriye Teyze bir mama kutusunu eline tutuşturuyor. “İlk ders” diyor. “Önce Tarkan. Sonra Sezen. Sonra Barış. Sırayı bozarsan kavga çıkar.”', 'fikriye_soz'],
      [N, 'Tarkan sarı, tombul. Sezen üç renkli, bir gözü kapalı, bütün mamaya göz diker. Barış siyah, yaşlı, diğerlerini bekler. Kırk kedi, kırk şarkıcı.', 'fikriye_soz'],
      [N, 'Sırayı bozuyorsun. Sezen Tarkan’ın kâsesine dalıyor. Kavga. Tüyler. Fikriye Teyze tek bir ıslık çalıyor. Kırk kedi duruyor. Bir orkestra şefi gibi.', 'fikriye_soz'],
      ['fikriye', 'Kedi kendi adını bilir. Sultan’ın da başka bir adı vardı. Nihat biliyor. Sor ona. İnsan kaybolunca eski adıyla aranır.', 'fikriye_soz'],
      [N, 'Sahil boyunca yürüyorsun. Tek başına. Arkandan bir kedi geliyor. Tek kulaklı olan. Ayakkabını kokladığı. On adım arkada. Durunca duruyor. Yürüyünce yürüyor.', 'fikriye_gec'],
      [N, 'Telefonuna bir mesaj. Bilinmeyen numara. “Fikriye’nin kızlarındanım. Fikriye kızdı. Ama ben söyleyeyim: dün gece Rumelifeneri yolunda bir bot. Işıksız. Fırtınada.”', 'fikriye_gec'],
      [N, 'Pembe tenteli kafenin önündeki kalabalık büyüyor. Biri bağırıyor: “Lady Fıstık canlı yayında!”']],
      next: 'g2begum' },

    b4: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Kafe. Pembe. Her şey pembe. Masalar, sandalyeler, latte’ler. Bir masada bir genç kadın. Yirmilerinde, pembe saç, pembe ceket. Kucağında bir kedi. Pembe değil. Ama tasması pembe. Lady Fıstık.'],
      [N, 'Lara. Lady Fıstık’ın sahibi. Sekiz yüz bin takipçi. Sultan’ın ezeli rakibi. Instagram’da. İki kedi hiç karşılaşmadı. Ama hesapları savaşta.'],
      ['lara', 'Sen Sultan’ın bakıcısısın değil mi? Gördüm seni dün, Begüm’ün hikâyesinde. Siyah fotoğraf ne? Ne oluyor? Sultan öldü mü?'],
      [N, 'Lara’nın telefonu masada. Kamera açık. Bir yayın mı? Bir video mu? Belli değil.'],
      ['lara', 'Bak. Ben Sultan’ı sevmem. Herkes biliyor. Ama bir kedinin başına bir şey gelirse... ben de bir kedi annesiyim. Söyle.']],
      ipucu: 'Lara bir rakip, bir megafon. Ona söylemek bütün İstanbul’a söylemek demek. Söylememek onu daha meraklı yapar.',
      choices: [
        { t: 'Telefonunu kapattır. Sonra fısılda. “Kaçırıldı. Yardım et ama sus.”', to: 'b4b', set: 'lara_ortak', guven: { takip: +1 } },
        { t: '“Kapak fotoğrafı denemesi. Sanat. Sultan iyi.”', to: 'b4b', set: 'lara_sus' }] },

    b4b: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Lara telefonunu kapatıyor. Ters çeviriyor. Dinliyor. Gözleri kocaman. Sonra Lady Fıstık’ı göğsüne bastırıyor. “Biri bir kediyi kaçırdı mı?” diyor. “Bir kedi annesinin en büyük kâbusu. Ne lazım? Takipçi mi? Para mı? Lady Fıstık’ın da bir stilisti var, kedi kokusunu bilir.”', 'lara_ortak'],
      [N, 'Lara gözlerini kısıyor. “Sanat” diyor. “Tamam.” Telefonunu alıyor. Bir şey yazıyor. Paylaşmıyor. Henüz. “Sultan iyi olsun” diyor. Gülümsüyor. Bir rakip gülümsemesi.', 'lara_sus'],
      [N, 'Lady Fıstık Lara’nın kucağından atlıyor. Masanın altına. Ayakkabını kokluyor. Uzun uzun. Sultan’ın kokusu. Sonra tıslıyor.']],
      next: 'b4c' },

    b4c: { set: 'kafe', on: ['lara'], tepki: [{ satir: 2, secenekler: [{ t: 'Fıstık bir yıldız!', y: 1, ifade: 'kahkaha', cevap: 'Bunu bilmeyen kalmadı.' }, { t: '(Fıstık’ı sev)', y: 0 }, { t: 'Kedi bıkmış ama.', y: -1, ifade: 'kizgin', cevap: 'Bıkmadı. Odaklandı.' }] }], lines: [
      [N, 'Kafenin garsonu bir tabak getiriyor. Pembe bir pasta. Üstünde şekerden bir kedi. Lady Fıstık. “Müessesenin ikramı” diyor garson. “Lara Hanım her gelişinde biz pasta yapıyoruz. Kendisi yemiyor. Fotoğrafını çekiyor.”'],
      [N, 'Lara pastanın fotoğrafını çekiyor. Dokuz kere. Farklı açılardan. Sonra pastayı sana itiyor. “Sen ye” diyor. “Ben üç yıldır şeker yemiyorum. Fıstık da yemiyor. Ama ikimiz de şeker gibiyiz. Marka bu.”'],
      ['lara', 'Fıstık’ın günde dört çekimi var. Sabah ışığı, öğle ışığı, altın saat, bir de yatmadan. Yatmadan çekimde pijama giyiyor. Pijamayı sevmiyor. Ama takipçiler seviyor.'],
      [N, 'Lady Fıstık masanın altından çıkıyor. Ayakkabına geri dönüyor. Bir kere daha kokluyor. Bu sefer tıslamıyor. Oturuyor. Ayakkabına bakıyor. Bir dedektif gibi.'],
      [N, 'Lara bunu görüyor. Telefonunu kaldırıyor. Bir video. “Fıstık bir ipucu buldu” diye mırıldanıyor. Sonra sana bakıyor. Telefonu indiriyor. Paylaşmıyor. Şimdilik.', 'lara_ortak'],
      [N, 'Lara bunu görüyor. Telefonunu kaldırıyor. Bir video. “Fıstık rakibinin kokusunu aldı” diye yazıyor. Paylaşıyor. Gülümsüyor. Sana değil. Kameraya.', 'lara_sus']],
      next: 'g2lara' },

    b4x: { set: 'sokak', on: [], lines: [
      [N, 'Kafeden yalıya dolmuş. Şoförün aynasından bir kedi biblosu sallanıyor. Beyaz. Bir gözü mavi.'],
      [N, 'Telefonun titriyor. Fikriye Teyze’nin numarası. Bir sesli mesaj. Bir dakika. Rüzgâr sesi, martılar, bir teyzenin sesi: “Kızlar uyandı. Rumelikavağı’ndan biri yazdı. Beyaz bir şey gördüm diyor. Ama poşet olabilir. Bakacağız.”'],
      [N, 'Dolmuş Tarabya’da duruyor. Bir teyze biniyor. Elinde bir kedi maması poşeti. Seni görüyor. “Bakıcı!” diyor. “Gruptayım! Sultan bulunacak, merak etme.” Yanına oturuyor. Bir kurabiye uzatıyor.'],
      [N, 'İki durak sonra bir teyze daha. Yine gruptan. Sonra bir tane daha. Dolmuş Sarıyer’e varınca içinde dört teyze, bir sen, dört kurabiye. Şoför “bu ne toplantı?” diyor. Teyzeler “gizli” diyor.'],
      [N, 'Teyzelerden biri telefonunu uzatıyor. Grupta senin bir fotoğrafın. Sahilde, Fikriye Teyze’nin bankında, kırk kedinin ortasında. Altında: “Bakıcı. Yakışıklı mı güzel mi, karar veremedik. Kedileri sevdi.” Altına yüz kalp.'],
      [N, 'Şoför aynadan bakıyor. “Siz o bakıcı mısınız?” diyor. Teyzeler aynı anda “Gizli!” diye bağırıyor. Şoför radyonun sesini açıyor. Bir şey duymamış gibi. Dolmuş yokuşu tırmanıyor.']],
      next: 'b4v' },

    b4v: { set: 'yali', on: ['nihat'], tepki: [{ satir: 2, secenekler: [{ t: 'Geri geri mi? Ciddi mi?', y: 1, ifade: 'kahkaha', cevap: 'Madde 9. Çok ciddi.' }, { t: '(geri geri yürü)', y: 0 }, { t: 'Kedi bunu anlamaz.', y: -1, ifade: 'kizgin', cevap: 'Sultan Bey her şeyi anlar.' }] }], lines: [
      [N, 'Yalının girişi. Nihat Bey seni bekliyor. Elinde kırk maddelik liste. “Begüm Hanım bu akşam bağlanacak” diyor. “Bazı maddeleri bilmeniz lazım. Sultan Bey yokken bile.”'],
      [N, '“Madde 9: Sultan Bey’e sırt dönülmez. Odadan çıkarken geri geri çıkılır.” Nihat Bey gösteriyor. Salondan geri geri çıkıyor. Bir sandalyeye çarpmadan. Kırk yılın ustalığıyla.'],
      ['nihat', 'Siz de deneyin lütfen. Sultan Bey döndüğünde hazırlıklı olmalısınız. Begüm Hanım ilk gün bunu fark eder. Ben ilk yıl üç vazo kırdım.'],
      [N, 'Geri geri yürüyorsun. Bir halı. Bir sehpa. Bir kedi oyuncağı. Ayağın oyuncağa basıyor. Oyuncak ötüyor. Gık. Nihat Bey gözlerini kapatıyor. “Madde 22” diyor. “Sultan Bey’in oyuncaklarına basılmaz.”'],
      [N, 'Nihat Bey oyuncağı yerden alıyor. Bir fare. Tüylü. Yarısı kopmuş. Bir an elinde tutuyor. Sonra yerine koyuyor. Tam aynı yere. Aynı açıyla. Sultan dönünce bulsun diye.']],
      next: 'b4y' },

    b4y: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Akşamüstü. Yalı. Tablet çalıyor. Begüm Hanım değil. Bir adam. Gözlüklü, saçları jöleli. Begüm Hanım’ın PR danışmanı. Arkasında bir beyaz tahta. Üstünde yazıyor: “SULTAN KRİZİ.”'],
      [N, 'Danışman hızlı konuşuyor. Bugün bir fotoğraf lazım. Mama sözleşmesi. Ceza maddesi. Takipçi kaybı. Algoritma. Algoritma kelimesini dört kere söylüyor.'],
      [N, 'Begüm Hanım ekranın köşesinde. Küçük bir kutu. Sessiz. Gözleri kızarık. Danışman konuşuyor, o bakıyor.'],
      [N, 'Nihat Bey bir albüm getiriyor. Kalın, deri. İçinde Sultan’ın yedi yılı. Fotoğraf fotoğraf. İlk sayfa: ıslak, sıska, bir gözü kapalı bir yavru. Bir balıkçı teknesinin altında.'],
      [N, 'Danışman albümü görüyor. “Mükemmel!” diyor. “Eski bir fotoğraf. Yeniymiş gibi. Kimse anlamaz. Bugünün tarihi, eski bir Sultan.”']],
      ipucu: 'Bir milyon iki yüz bin kişi bir kediyi bekliyor. Eski bir fotoğraf zaman kazandırır; doğru bir cümle güven kazandırır. İkisi aynı anda olmaz.',
      choices: [
        { t: 'Eski bir fotoğraf seç. Yeni gibi paylaş. Danışman haklı.', to: 'b4z', set: 'eski_foto', guven: { begum: +1, takip: -1 } },
        { t: 'Fotoğraf yok. Tek cümle yaz: “Sultan dinleniyor. Bekleyin.”', to: 'b4z', set: 'durust_not', guven: { takip: +1 } }] },

    b4z: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Albümden bir fotoğraf. Geçen bahar. Sultan bir manolya dalının altında. Paylaşıyorsun. Yüz bin beğeni. Danışman alkışlıyor. Begüm Hanım alkışlamıyor.', 'eski_foto'],
      [N, 'Bir saat sonra bir yorum. En üstte. “Bu fotoğraf geçen nisandan. Manolya kasımda açmaz.” Beş bin beğeni. Danışman ekranı kapatıyor.', 'eski_foto'],
      [N, 'Tek cümle. Siyah zemin, beyaz harf. “Sultan dinleniyor. Bekleyin.” Danışman başını tutuyor. Algoritma. Ama yorumlar başka akıyor: “Bekliyoruz.” “Sultan’a iyi dinlenmeler.” “Biz buradayız.”', 'durust_not'],
      [N, 'Begüm Hanım ekranda. Kendi küçük kutusundan. İlk defa konuşuyor. Alçak sesle. “Bekliyoruz” diyor. Danışmana değil. Sana.', 'durust_not'],
      [N, 'Nihat Bey albümün ilk sayfasını açık bırakıyor. Islak yavru. Balıkçı teknesi. Fotoğrafın altında kurşun kalemle bir kelime. Nihat Bey’in el yazısı: “Balıkçı.”']],
      next: 'b5' },

    b5: { set: 'yali', mood: 'gece', on: ['nihat', 'begum'], son: true, lines: [
      [N, 'Gece. Yalı. Salon. Tablet masada. Begüm Hanım Paris’ten bağlı. Uyumamış. Gözlükleri yok. Yaşlı görünüyor. Sadece yaşlı.'],
      [N, 'Sultan’ın hesabına bir DM. Bilinmeyen hesap: “sultan_bizde_72.” Bir video. On saniye.'],
      [N, 'Videoda Sultan. Bir taşıma çantasının içinde. Uyanık. Kızgın. Kulakları geride. Önünde bir kâse. Mama. Sultan kokluyor. Yiyor.'],
      ['begum', 'Yiyor mu? Yiyor! Sultan Japon mamasından başka bir şey yemez! O mamayı nereden buldular? Nişantaşı’nda tek bir dükkânda var!'],
      [N, 'Video bitiyor. Bir mesaj daha: “İki milyon. Kripto. Cüzdan adresi yarın. Yarın akşam ikinci kanıt.”'],
      [N, 'Nihat Bey videoyu bir kere daha izliyor. Gözlüğünü takmış. Kâseye bakıyor. Kâse beyaz, porselen, kenarında altın bir şerit.'],
      [N, 'Nihat Bey ekrandan başını kaldırıyor. Bir şey söyleyecek. Begüm Hanım’a bakıyor. Söylemiyor. “İyi geceler hanımefendi” diyor. Salondan çıkıyor.'],
      [N, 'Telefonuna bir mesaj. Tolga: “Antihistaminik aldım. Yarın sabah sivil geliyorum. Videoyu gördüm mü? Hayır. Ama görmem lazım. Hapşu.” Mesajda gerçekten hapşu yazıyor.', 'tolga_anlat'],
      [N, 'Telefonuna bir mesaj. Lara: “Videoyu gördüm. Fıstık’ın stilisti o çantayı tanıdı. Lüks marka değil. Pet shop malı. Ucuz. Kaçıran zengin değil.”', 'lara_ortak'],
      [N, 'Tablet kararıyor. Begüm Hanım bağlantıyı kesmiş. Son karede yüzü. Paris’te bir otel odası. Arkasında bir pencere. Pencerede Eyfel değil, bir duvar. Lüks bir otelin arka odası. Sultan’ın annesi ağlamak için arka odayı seçmiş.'],
      [N, 'Kayıkhanedeki merdiveni düşünüyorsun. Ters duran ayakları. Yeşil yosun. Eksik yağmurluk. Bir de 05.52. Gece birileri gelmiş, birileri gitmiş. Ve biri de içeride kalmış.'],
      [N, 'Mutfaktan bir ses. Bir dolap. Açılıyor, kapanıyor. Gidip bakıyorsun. Mutfak boş. Kâse dolabı açık. Bir raf. Beyaz porselen kâseler. Kenarlarında altın şerit. On iki tane olmalı. On bir tane var.']],
      gelecek: 'Mama teyzeler: iki yüz kadının Sarıyer’den Beşiktaş’a uzanan WhatsApp ağı, bir balıkçının kamerası, Nişantaşı’nda bir mama dükkânı ve eksik bir kâse.' }
  }
};
