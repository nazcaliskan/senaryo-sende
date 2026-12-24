import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 1: "Kombi Öldü"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/KOMBI_KANON.md
// Mekânlar: ev (Cihangir'deki dairen, gece / sabah), apartman (merdiven, apartman grubu), sokak (servis minibüsü).
// KARAKTERLER: arda, bulent, nadir (sesli mesaj), selin (telefonda), ceren, yigit, anne (telefonda).
// Ölçerler: ceren, arda (kalp), selin, yigit, hesap (güven).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   tweet_at / tweet_sil / tweet_taslak          gece üçte @KiraciGunlugu
//   arda_kiz / arda_yardim / arda_saka           tavandan damlayan su
//   grup_yaz / grup_sus / grup_bulent            apartman grubu
//   usta_yetkili / usta_bagimsiz / usta_anne     kimi çağırdın
//   ceren_kahve / ceren_izle / ceren_laf         usta çalışırken
//   minibus_sus / minibus_sor                    minibüsün üstündeki yazı

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'k1_sicak', ad: 'Bu gece donma', alt: 'Eksi yedi derece, ölü bir kombi, üst katta sızdıran bir petek. Sabaha sıcak çıkmak senin elinde.',
      adimlar: [{ id: 'vana', ad: 'Üst kattaki sızıntıyı durdur' }, { id: 'usta', ad: 'Aynı gün bir usta bul' }, { id: 'alet', ad: 'Ustaya aletleri doğru sırayla uzat' }], gerek: 2,
      odul: { guven: { yigit: +1 }, not: 'Yiğit sana daha çok güveniyor · sezon ipucu: kombiler hep İstanbul’da, ev sahipleri hep Antalya’da.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g1soguk, sekiz ay önceki video), Selin'le gece üçte yazışma (g1selin), Arda'yla
    // merdivende uzun konuşma (g1arda), Ceren'e aletleri sırayla uzat (g1sira), minibüs kararı süreli (a6).
    g1soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Sekiz ay önce. Bir telefon ekranında titrek bir video. Bir banyo, bir kombi, iş tulumlu genç bir kadın.'],
      [N, 'Kadın kombiye bağırıyor: “Sen benimle inatlaşma!” Videonun başlığı: “Babasının dükkânını kızı batırıyor.”'],
      [N, 'Video dört milyon kez izleniyor. Paylaşan hesabın yüzü yok, adı var: KiraciGunlugu.'],
      [N, 'O hesabın arkasındaki kişi bu gece donuyor. Ve kapısını çalacak ustanın kim olduğunu henüz bilmiyor.']],
      next: 'a0' },

    g1selin: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefon bir daha titriyor. Gece üç. Selin. Hesabın şifresini bilen tek insan. Uyumaz, uyutmaz.']],
      ipucu: 'Selin iki şeyi sever: etkileşim ve sen. Hangisini önce koruyacağına sen karar ver.',
      oyun: { tur: 'sohbet', kim: 'selin', soru: 'Selin gece üçte yazıyor.', akis: [
        ['selin', 'uyumadın biliyorum. hesap hareketlendi'],
        ['selin', 'kombi şakası mı yaptın, kombin mi bozuldu. ikisi aynı şey mi'],
        { secenek: [
          { t: 'Kombim öldü Selin. Eksi yedi. Bere taktım.', y: 1, cevap: [['selin', 'bereli selfie at. içerik bu'], ['selin', 'şaka şaka. üşüme. yorgan iki kat']] },
          { t: 'Şakaydı. Uyu.', y: 0, cevap: [['selin', 'gece üçte şaka yapan uyumaz']] },
          { t: 'Hesabı bırakıyorum galiba.', y: -1, cevap: [['selin', 'DUR'], ['selin', 'gece üçte hayati karar yok. sabah konuşuruz']] }] },
        ['selin', 'bu arada bir marka yazdı. kombi markası. iş birliği istiyorlar'],
        ['selin', 'sabah anlatırım. sen ısın'],
        { secenek: [
          { t: 'Hangi marka?', y: 0, cevap: [['selin', 'sabah dedim. ama büyük. çok büyük']] },
          { t: 'Kombi markasıyla iş yapmam, yakışmaz.', y: 1, cevap: [['selin', 'kombin bozukken söylemesi kolay']] },
          { t: 'Kaç para?', y: -1, cevap: [['selin', 'işte bu benim yazarım'], ['selin', 'sabah']] }] }],
        sonucMetni: { iyi: 'Selin bir yorgan emojisi gönderiyor. Sonra bir tane daha. Selin sevgisini emojiyle ölçer.', orta: 'Selin “sabah” yazıp çevrimdışı oluyor. Sabahı kim bilir kaçta.', kotu: 'Selin bir dakika boyunca “yazıyor” görünüyor. Sonra hiçbir şey yazmıyor.' } },
      choices: [
        { t: 'Selin’le gece üçte yazıştın.', to: 'a1' }] },

    g1arda: { set: 'apartman', mood: 'gece', on: ['arda'], tepki: [
      { satir: 3, secenekler: [{ t: 'Çok güzel çalıyorsun.', y: 1, ifade: 'gulumse', cevap: 'Yarısını çalıyorum aslında.' }, { t: '(esne)', y: 0 }, { t: 'Gece dörtte mi?', y: -1, ifade: 'kizgin', cevap: 'Haklısın. Gece dörtte değil.' }] },
      { satir: 9, secenekler: [{ t: 'Bitir artık o parçayı.', y: 1, cevap: 'Bitireceğim. Biri dinlerse.' }, { t: 'Neden ki?', y: 0, ifade: 'saskin' }, { t: 'Tavanımı bitirdin ama.', y: -1, cevap: 'Onu da ödeyeceğim. Söz.' }] }], lines: [
      [N, 'Su duruyor. Arda merdiven basamağına oturuyor, ıslak çoraplarıyla. Elinde bir havlu, havlunun ucunda bir nota baskısı.'],
      ['arda', 'Sana bir çay borçluyum. Bir de tavan. Tavan daha pahalı galiba.'],
      [N, '“Çay yeter” diyorsun. “Tavan zaten eskiydi. Senin peteğin sadece hatırlattı.”'],
      ['arda', 'Her gece aynı parçayı çalıyorum, biliyorum. Duvardan duyuyorsundur. Özür dilerim.'],
      [N, '“Hep aynı yerde duruyorsun” diyorsun. “Tam güzelleşecekken.”'],
      ['arda', 'Fark ettin mi? Kimse fark etmez. Herkes “yine mi” der, kimse “neden orada” demez.'],
      [N, '“Neden orada?” diyorsun. Arda havluyu katlıyor, açıyor, yine katlıyor.'],
      ['arda', 'Hocam derdi ki, bu parçanın sonunu birine çalmadan bitirme. Ben de kimseye çalmadım. On iki yıl.'],
      [N, 'Merdiven boşluğunun ışığı sönüyor. Otomatik. Karanlıkta ikiniz de kımıldamıyorsunuz. Arda gülüyor, sesinden belli.'],
      ['arda', 'Biri o düğmeye basana kadar karanlıkta oturabiliriz. Ben alışkınım. Dört yıldır bu apartmanda kimse basmıyor.'],
      [N, 'Elini uzatıp düğmeye basıyorsun. Işık yanıyor. Arda gözlerini kısıyor, sonra sana bakıyor. Çorabından hâlâ su damlıyor.'],
      ['arda', 'Teşekkür ederim. Işık için de. Yarın sana çay getiririm. Bir de havlu. Bu havlu senin galiba.']],
      next: 'a2' },

    g1sira: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      ['ceren', 'Banyo nerede? Tamam. Yiğit, dinle. Önce gaz. Sonra elektrik. Sonra kapak. Sonra fener. En son yedilik. Sırayla. Sen de dinle, yardım edeceksen.']],
      ipucu: 'Ceren sıralamayı söyledi: gaz, elektrik, kapak, fener, yedilik. Kombi tamirinde önce güvenlik.',
      oyun: { tur: 'sira', soru: 'Ceren’e aletleri ve adımları sırayla uzat.', hata: 3, kartlar: [
        'Gaz vanasını kapat', 'Kombinin fişini çek', 'Kapağı aç', 'Feneri uzat', 'Yedilik anahtarı ver'],
        sonucMetni: { dogru: 'Ceren bir an sana bakıyor. “Fena değil” diyor. Ceren’in sözlüğünde bu bir madalya.', yanlis: 'Yiğit yedilik yerine sekizliği uzatıyor. Sen de feneri gazdan önce. Ceren iç çekiyor.' } },
      choices: [
        { t: 'Ceren’e aletleri doğru sırayla uzattın.', to: 'a5', sonuc: 'dogru', adim: 'k1_sicak.alet', guven: { ceren: +1 } },
        { t: 'Aletleri karıştırdın.', to: 'a5' }] },

    a0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 1 · Kombi Öldü', on: [], lines: [
      [N, 'İstanbul’un son otuz yılın en soğuk gecesi. Dışarıda eksi yedi. İçeride eksi bir. Kombin öldü.'],
      [N, 'Saat ikiyi kırk geçiyor. Cihangir’de, 1962 yapımı bir apartmanın üçüncü katında, battaniyenin altındasın. İki battaniye. Bir de montun. Bir de berende. Bere evin içinde.'],
      [N, 'Banyonun duvarındaki kombi kırmızı bir ışıkla yanıp sönüyor. Ekranında iki harf: E04. Kılavuzu buldun. E04: “Ateşleme hatası. Yetkili servisi arayınız.” Yetkili servis gece üçte telefon açmıyor.'],
      [N, 'Mesleğin serbest metin yazarlığı. Bir yoğurt markası için “sabahın en beyaz hali” cümlesini yazdın bu hafta. Bir de kimsenin bilmediği bir işin var. Telefonunda dört yüz bin takipçili anonim bir hesap: @KiraciGunlugu.'],
      [N, 'Ev sahiplerini, ustaları, aidat toplantılarını, “depozito geri gelmez” efsanesini tiye alıyorsun. Bir tweet’in üç milyon görüntülendi geçen ay. Kimse senin kim olduğunu bilmiyor. Annen bile. Özellikle annen.'],
      [N, 'Ve şimdi parmakların donuk, ekran parlak. Hesabın açık. Bir cümle yazılmış, gönderilmeyi bekliyor: “Kombim öldü. Ev sahibim Antalya’da güneşleniyor. Ben burada battaniyenin içinde Ötzi gibi bekliyorum. Bulursanız beni beş bin yıl sonra müzeye koyun.”'],
      [N, 'Komik. Biliyorsun. Dört yüz bin kişi gülecek. Ama ev sahibin Nadir Bey de takipçin olabilir mi? Kimse bilmiyor ki. Kimse senin kim olduğunu bilmiyor.']],
      ipucu: '@KiraciGunlugu bu hikâyede hep yanında olacak. Onu ne kadar beslediğin, ileride kimin seni tanıyacağını belirler.',
      choices: [
        { t: 'Gönder. Dört yüz bin kişi sıcacık güler.', to: 'a0b', set: 'tweet_at', guven: { hesap: +1 } },
        { t: 'Sil. Gece üçte kombi şakası yapacak kadar üşümedin daha.', to: 'a0b', set: 'tweet_sil' },
        { t: 'Taslaklara at. Sabah bakarsın. Ötzi kaçmıyor.', to: 'a0b', set: 'tweet_taslak' }] },

    a0b: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gönder. Tweet gidiyor. Bir dakika: yüz beğeni. Beş dakika: bin. Yorumlar: “Ötzi kardeşim dayan.” “Benim de E04 veriyor, kader birliği.” “Ev sahibi Antalya’da, klasik.” Battaniyenin altında gülüyorsun. Isınmıyorsun ama gülüyorsun.', 'tweet_at'],
      [N, 'Siliyorsun. Hesap sessiz kalıyor. Dört yüz bin kişi bu gece senin donduğunu bilmeyecek. Biraz yalnız hissediyorsun. Ama biraz da gururlu. Her soğuk tweet’lik değil.', 'tweet_sil'],
      [N, 'Taslaklara atıyorsun. Taslaklarında kırk iki tweet var. Kırk biri yarın atılacak, hiçbiri atılmayacak. Biliyorsun.', 'tweet_taslak'],
      [N, 'Tavandan bir ses. Bir damla. Sonra bir tane daha. Yatağın hemen yanına, parkeye. Tık. Tık.'],
      [N, 'Telefonun fenerini tavana tutuyorsun. Tavanın köşesinde bir leke. Kahverengi, büyüyen, yuvarlak. Ortasından su damlıyor. Üst kattan. Dört numara.'],
      [N, 'Dört numaraya altı ay önce biri taşındı. Görmedin hiç. Sadece duydun. Her gece aynı saatte bir çello. Aynı parça. Hep aynı yerde kesiliyor. Bir notada. Sonra sessizlik. Sonra baştan.'],
      [N, 'Şu an da çalıyor. Gece üçte. Ve su damlıyor. Bir çello, bir damla, bir çello, bir damla.'],
      [N, 'Montunu giyiyorsun. Battaniyeyi omzuna alıyorsun. Bereyle merdivenden çıkıyorsun. Dört numaranın kapısı. Çello sesi kapının arkasından, yüksek, yanık. Zile basıyorsun.']],
      next: 'g1selin' },

    a1: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Çello duruyor. Tam o notada. Ayak sesleri. Kapı açılıyor.'],
      [N, 'Otuzlarının başında bir adam. Dağınık saç, iki ayrı renk çorap, bir kazak, kazağın üstünde bir hırka, hırkanın üstünde bir battaniye. Elinde yay. Çellonun yayı. Gözlükleri buğulu.'],
      ['arda', 'Pardon. Çok mu yüksek çaldım? Hep çok yüksek çalıyorum. Komşular hiç söylemedi. Bu apartmanda kimse kimseye bir şey söylemiyor.'],
      [N, 'Tavanını, suyu, lekeyi anlatıyorsun. Adam önce anlamıyor. Sonra anlıyor. Gözleri büyüyor. İçeri koşuyor. Sen de arkasından giriyorsun.'],
      [N, 'Daire senin dairenin aynısı, ters çevrilmiş. Her yerde notalar, kitaplar, bir piyano, bir çello kılıfı. Ve salonun köşesinde bir petek. Peteğin vanasından su fışkırıyor, ince, düzenli, bir çeşme gibi. Altına bir tencere koymuş. Tencere taşmış.'],
      ['arda', 'Kombi bozulunca peteği kendim açmaya çalıştım. Hava alsın diye. Bir videoda gördüm. Vana kırıldı. Tencere koydum. Tencere taştı. Ben de çalmaya devam ettim. Stres olunca çalıyorum.'],
      [N, 'Adının Arda olduğunu söylüyor. Çellist. Bir orkestrada. Elini uzatıyor, yay hâlâ elinde. Yayı sana uzatıyor yanlışlıkla. Sonra fark ediyor, kızarıyor.'],
      [N, 'Su fışkırmaya devam ediyor. Senin tavanına. Senin yatağının yanına. Gece üçte, eksi bir derecede.']],
      ipucu: 'Arda sakar ama nazik. Ona ilk gece nasıl davrandığın, apartmanın merdiveninde neyin kurulacağını belirler.',
      choices: [
        { t: '“Bir videoyla petek mi açılır? Tavanım çürüdü!” Kızgınlığını saklama.', to: 'a1b', set: 'arda_kiz', guven: { arda: -1 } },
        { t: 'Vanayı bir bezle sar, ana su vanasını bul, kapat. “Bezin var mı?”', to: 'a1b', set: 'arda_yardim', adim: 'k1_sicak.vana', guven: { arda: +2 } },
        { t: '“Çellon güzel ama tavanım ağlıyor. İkisini birlikte duymak zorunda mıyım?”', to: 'a1b', set: 'arda_saka', guven: { arda: +1 } }] },

    a1b: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Arda başını önüne eğiyor. “Haklısın” diyor. “Haklısın. Tavanını ben öderim. Boyasını. Her şeyini.” Mutfaktan bir havlu getiriyor, vanaya sarıyor. Su yine sızıyor. Ama az. Arda sana bakmıyor. Utanıyor. Çello köşede, sessiz.', 'arda_kiz'],
      [N, 'Bezi alıyorsun, vanaya sarıyorsun. Mutfağın altında ana su vanasını buluyorsun. Kapatıyorsun. Fışkırma duruyor. Arda sana bakıyor, ağzı açık. “Nereden bildin?” diyor. “Kiracıyım” diyorsun. “Kiracılar her şeyi bilir.” Arda gülüyor. İlk defa.', 'arda_yardim'],
      [N, 'Arda bir an duruyor. Sonra kahkahayı basıyor. Gece üçte, yay elinde. “Tavanın ağlıyor” diyor. “Bunu bir besteye koymalıyım.” Sonra ciddileşip vanayı bir havluyla sarıyor. “Özür dilerim” diyor. “Gerçekten.”', 'arda_saka'],
      [N, 'Kapıda Arda soruyor: “O parça. Hep yarıda kesiyorum. Rahatsız ediyor mu?” Bir an düşünüyorsun. Altı aydır her gece. Aynı notada. “Neden yarıda kesiyorsun?” diye soruyorsun. Arda gülümsüyor. “Sonrasını bilmiyorum” diyor. “Bestecisi yazmamış. Ya da yazmış ama kaybolmuş. Ben de bekliyorum.”'],
      [N, 'Kendi dairene iniyorsun. Damla durmuş. Leke kalmış. Saat dördü çeyrek geçiyor. Telefonun titriyor. Apartmanın WhatsApp grubu. Gece dörtte.']],
      next: 'g1arda' },

    a2: { set: 'ev', mood: 'gece', tel: { ad: 'Tavşan Apt. Sakinleri 🐰', tur: 'grup' }, on: ['bulent'], lines: [
      ['bulent', 'Arkadaşlar uyanık olan var mı? Benim kombi E04 veriyor.'],
      ['bulent', 'Bu bir tesadüf değil. Doğalgaz şirketi basıncı düşürüyor. Sayaçları değiştirmek için. Haberlerde söylemezler.'],
      ['bulent', 'Kimse ustaları aramasın. Hepsi şirketle anlaşmalı. Ben yarın sabah şirketi arayacağım. Dilekçe yazacağım.'],
      [N, 'Bülent Abi. Apartmanın yöneticisi. Elli beş yaşında, emekli bir trafik polisi. Her şeyin arkasında bir doğalgaz şirketi görür. Asansör bozulsa doğalgaz şirketi. Kedi kaybolsa doğalgaz şirketi.'],
      [N, 'Grup sessiz. On iki daire. Herkes uyuyor ya da herkes donuyor ve kimse yazmak istemiyor. Bir tek Bülent Abi.'],
      [N, 'Senin kombin de E04. Arda’nınki de bozuk. Bülent Abi’ninki de. Belki gerçekten bir şey var. Ya da sadece eksi yedi derece ve 1962 yapımı bir apartman.'],
      [N, 'Parmakların klavyenin üstünde. Gece dört. Bir grup, on iki daire, bir yönetici.']],
      ipucu: 'Apartman grubu, bu binanın sinir sistemi. Yazdığın her şey, yarın merdivende kimin sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Yaz: “Benim de E04. Üst kattaki peteği patladı, tavanım su aldı. Yarın birlikte usta çağıralım mı?”', to: 'a2b', set: 'grup_yaz', guven: { arda: +1 } },
        { t: 'Bir şey yazma. Gece dörtte Bülent Abi’yle doğalgaz komplosu tartışılmaz.', to: 'a2b', set: 'grup_sus' },
        { t: 'Yaz: “Bülent Abi, şirket bizim kombilerin içine mi girdi? Nasıl girdi?”', to: 'a2b', set: 'grup_bulent', guven: { hesap: +1 } }] },

    a2b: { set: 'ev', mood: 'gece', tel: { ad: 'Tavşan Apt. Sakinleri 🐰', tur: 'grup' }, on: ['bulent', 'arda'], lines: [
      ['arda', 'Benim petek benim suçum. Ben öderim her şeyi. Ama evet, usta çağıralım. Birlikte. Ucuzlar belki.', 'grup_yaz'],
      ['bulent', 'Usta mı? Sakın. Hepsi şirketle anlaşmalı. Ama yetkili servis olursa tamam. Yetkili servis devlete bağlı.', 'grup_yaz'],
      [N, 'Yetkili servis devlete bağlı değil. Ama Bülent Abi’ye kimse bunu söylemiyor. On iki yıldır.', 'grup_yaz'],
      [N, 'Bir şey yazmıyorsun. Grup sessiz kalıyor. Bülent Abi üç mesaj daha atıyor, cevapsız, kendi kendine. Sonra bir ses kaydı. Kırk saniye. Dinlemiyorsun.', 'grup_sus'],
      ['bulent', 'Basınçla girdiler. Gaz borusundan. Sinyal gönderiyorlar. Kombinin çipine. Akıllı kombiler var artık, haberin yok mu?', 'grup_bulent'],
      [N, 'Altına Arda bir gülme emojisi atıyor. Sonra siliyor. Sonra bir başkası, iki numaradan biri, bir gülme emojisi atıyor ve silmiyor. Bülent Abi hepsini görüyor. “Gülün gülün” diyor. “Sonra ben demiştim.”', 'grup_bulent'],
      [N, 'Sabah yedi. Bir saat uyudun. Belki. Telefonun çalıyor. Ev sahibin değil. Annen. Görüntülü. İzmir’den. Saat yedide.'],
      [N, 'Annenin yüzü ekranda. Arkasında güneş. İzmir. Ocakta on dört derece. Senin yüzünü görünce donuyor. “Neden bereyle uyuyorsun?” diyor.']],
      next: 'a3' },

    a3: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      ['anne', 'Kombi mi? Bozuldu mu? Ben sana dedim. İstanbul’da eski apartmanda oturulmaz. Kombi otuz yaşındaysa insanı öldürür. Gelsene İzmir’e. Burada kombiye bile gerek yok.'],
      [N, 'Annen her telefonda İzmir’e çağırır. İzmir’de her şey daha iyidir. Hava, deniz, boyoz, kombi.'],
      ['anne', 'Yetkili servisi ara. Sakın merdiven altı ustaya verme. Geçen ay komşunun oğlunun kombisini bir usta tamir etti, ertesi gün patladı. Patladı! Yetkili servis olsun. Garantili.'],
      [N, 'Yetkili servisi arıyorsun. Yirmi dakika müzik. Sonra bir ses. “Kış yoğunluğu nedeniyle ilk randevu dokuz gün sonra.” Dokuz gün. Eksi yedi derecede.'],
      [N, 'Telefonda başka bir numara. Dün gece bir yorumda biri yazmıştı, tweet’inin altına ya da bir başka tweet’in altına: “Bağımsız usta arayın, aynı gün gelir. Cihangir’de Usta Kemal Isı var, kadın usta, çok iyi.”', 'tweet_at'],
      [N, 'Telefonda başka bir numara. Kapının altına sıkıştırılmış bir el ilanı. Sararmış, köşesi yırtık: “Usta Kemal Isı · Kombi · Petek · Tesisat · Aynı Gün Servis · 1987’den beri.”', '!tweet_at'],
      [N, 'Annen ekranda bekliyor. Yetkili servis dokuz gün. Bağımsız usta aynı gün. Bir de annenin “patladı!” hikâyesi.']],
      ipucu: 'Kimi çağırdığın, kapından kimin gireceğini belirler. Ve bu hikâyede kapıdan girecek kişi çok önemli.',
      choices: [
        { t: 'Yetkili servise dokuz gün sonra için randevu al. Annen haklı, garanti önemli.', to: 'a3b', set: 'usta_yetkili', guven: { hesap: -1 } },
        { t: 'Usta Kemal Isı’yı ara. Aynı gün. Eksi yedi derece garanti tanımaz.', to: 'a3b', set: 'usta_bagimsiz', adim: 'k1_sicak.usta' },
        { t: '“Anne, sen bir usta bul. Uzaktan. İzmir’den. Hadi bakalım.”', to: 'a3b', set: 'usta_anne' }] },

    a3b: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Randevuyu alıyorsun. Dokuz gün sonra, salı, sabah dokuz ile akşam altı arası. Annen memnun. “Aferin” diyor. “Dokuz gün geçer. Sen de bu arada İzmir’e gel.” Telefonu kapatıyor.', 'usta_yetkili'],
      [N, 'Bir saat sonra, montla, bereyle kahveni yudumlarken kapı çalıyor. Arda. Elinde bir kâğıt. “Benim bir usta tanıdığım yok” diyor, “ama kapının altına bu ilan atılmış, benimkine de. Aradım. Yarım saate geliyormuş. İkimizinkine de bakarmış. Sen de ister misin?”', 'usta_yetkili'],
      [N, 'Numarayı arıyorsun. İkinci çalışta bir kadın sesi açıyor. Sert, kısa, arkada bir motor sesi. “Usta Kemal Isı. Adres? Marka? Hata kodu?” Söylüyorsun. “E04. Ateşleme. Kırk dakikaya oradayım.” Kapanıyor. Ne bir “merhaba,” ne bir “iyi günler.”', 'usta_bagimsiz'],
      [N, 'Annen bir an şaşırıyor. Sonra gözleri parlıyor. “Tamam!” diyor. Telefonu kapatıyor. On dakika sonra bir mesaj atıyor: “Komşumun kızının kayınbiraderi İstanbul’da usta. Cihangir’de. Usta Kemal. Adı Kemal ama kızı bakıyormuş artık. Aradım. Geliyorlar.”', 'usta_anne'],
      [N, 'Annenin komşusunun kızının kayınbiraderi. Bir İzmir zinciri, bir İstanbul ustası. Annen bunu yirmi dakikada halletti. Yetkili servis dokuz gün demişti.', 'usta_anne'],
      [N, 'Kırk dakika sonra sokaktan bir korna sesi. Pencereden bakıyorsun. Dar yokuşta, iki arabanın arasına sıkışmış eski, beyaz bir minibüs. Kapısı açılıyor. Biri iniyor.']],
      next: 'a4' },

    a4: { set: 'sokak', mood: 'safak', on: ['ceren', 'yigit'], lines: [
      [N, 'İnen kişi kısa boylu, iş tulumu giymiş, tulumun üstünde bir mont. Saçları kısa, kulaklarının arkasına sıkıştırılmış. Elinde büyük, kırmızı bir alet çantası. Bir eldiveni ağzında, öbür elini giyiyor.'],
      [N, 'Arkasından bir çocuk iniyor. On dokuz yaşlarında, sırık gibi, bereli. Elinde bir boru anahtarı ve telefon. Telefonun ekranına bakarak yürüyor, bir kaldırım taşına takılıyor, düşmüyor.'],
      ['ceren', 'Yiğit. Telefon cebe. Kaç kere söyleyeceğim. Kombinin içine telefona bakarak girersen kombi seni yer.'],
      ['yigit', 'Ustam, bir hesap var, bugün kombilerle ilgili bir şey atmış, Ötzi falan, çok komik...', 'tweet_at'],
      ['yigit', 'Ustam bir saniye, takip ettiğim hesap yeni bir şey attı mı diye bakıyordum...', '!tweet_at'],
      [N, 'Kadın usta çantasını yere bırakıp çırağının telefonunu elinden alıyor. Kendi cebine koyuyor. Çırak itiraz etmiyor. Alışmış.'],
      [N, 'Sonra kapıya yürüyor. Sana bakıyor. Bereli, montlu, battaniyeli, gözaltları mor. Sana bakıyor ve kaşını kaldırıyor.'],
      ['ceren', 'E04 sen misin? Ceren. Usta. Kombine bakacağız. Çay varsa çay, yoksa gerek yok. Kombi nerede?'],
      [N, 'Ceren. Usta. Otuzlarının başında. Elleri nasırlı, tırnakları kısa, birinin kenarında siyah bir yağ izi. Gözleri hızlı. Banyoya bakıyor, koridora, tavandaki lekeye. Bir saniyede her şeyi görüyor.']],
      next: 'g1sira' },

    a5: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Banyo. Ceren kombinin kapağını açıyor. İçi bir şehir: borular, kablolar, küçük kutular, bir alev penceresi. Ceren fenerini dişlerinin arasına alıyor, eğiliyor. Yiğit arkasında, alet çantasını tutuyor, bir cerrahın hemşiresi gibi.'],
      ['ceren', 'Yiğit. Yedilik. Hayır, yedilik dedim, bu sekizlik. Yedilik. Aferin.'],
      [N, 'Ceren bir şey söküyor. Küçük, metal, bir çubuk. Fenerin ışığında çeviriyor. “İyonizasyon elektrodu” diyor, kimseye değil, kendine. “Kirlenmiş. Ateşleme algılamıyor. Bu kombi on beş yaşında. Hiç bakım görmemiş. Ev sahibin kim?”'],
      [N, 'Nadir Bey, diyorsun. Antalya’da. Ceren gülmüyor ama dudağının kenarı kıvrılıyor. “Ev sahipleri hep Antalya’da” diyor. “Bodrum’da, Antalya’da, Datça’da. Kombiler hep İstanbul’da.”'],
      [N, 'Ceren elektrodu zımparalıyor, ince bir zımpara kâğıdıyla, sabırla. Bir saat ustası gibi. Sonra takıyor. Kombiyi çalıştırıyor. Bir tık. Bir vınlama. Bir puf. Alev. Mavi, küçük, titrek.'],
      [N, 'Kombi çalışıyor. Ama Ceren yüzünü buruşturuyor. “Bu geçici” diyor. “Elektrot değişmeli. Bir de eşanjör kireç tutmuş. Bir haftaya yine durur. Parça lazım. Yarın getiririm.”'],
      [N, 'Banyonun kapısında duruyorsun. İki saattir. Ceren çalışırken. Bu iki saatte bir kahve yaptın ya da yapmadın, izledin ya da izlemedin, bir şey söyledin ya da söylemedin.']],
      ipucu: 'Bir usta çalışırken onu nasıl karşıladığın, bir sonraki gelişinde kapını nasıl çalacağını belirler.',
      choices: [
        { t: 'İki kahve yap. Birini Ceren’e, birini Yiğit’e. Bir şey sormadan.', to: 'a5b', set: 'ceren_kahve', guven: { ceren: +1, yigit: +1 } },
        { t: 'Kapıda dur, izle. “Bunu nereden öğrendin? Baban mı öğretti?”', to: 'a5b', set: 'ceren_izle', guven: { ceren: +1 } },
        { t: '“Kadın usta görmemiştim hiç. Ciddi ciddi tamir ettin.”', to: 'a5b', set: 'ceren_laf', guven: { ceren: -2 } }] },

    a5b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'İki kahve. Türk kahvesi, orta. Ceren fincanı alıyor, kokluyor. Bir yudum. Bir an gözlerini kapatıyor. “İyi” diyor. Sadece bu. Ama fincanı bitiriyor. Yiğit iki fincan istiyor.', 'ceren_kahve'],
      [N, 'Ceren kombinin içinden başını çıkarıyor. Sana bakıyor. Bir saniye. “Babam” diyor. “Kemal Usta. Kırk yıl bu mahallede. Ben on iki yaşında onun alet çantasını taşırdım. Yiğit gibi.” Başını kombiye geri sokuyor. “Geçen yıl öldü. Dükkân bende.”', 'ceren_izle'],
      [N, 'Ceren kombinin içinden başını yavaşça çıkarıyor. Sana bakıyor. Gözleri kısılıyor. Yiğit bir adım geri çekiliyor, alet çantasını göğsüne bastırıyor.', 'ceren_laf'],
      ['ceren', 'Ciddi ciddi. Evet. Ben her şeyi ciddi ciddi tamir ederim. Bir de kadın usta görmediyseniz, şimdi gördünüz. Fatura altı yüz lira. Kadın usta indirimi yok.', 'ceren_laf'],
      [N, 'Ceren faturayı yazıyor. Elle, bir koçana. Altı yüz lira. Yetkili servis dokuz gün sonra iki bin isterdi. Ödüyorsun. Ceren parayı sayıyor, iki kere, tulumunun cebine koyuyor.'],
      ['ceren', 'Yarın parçayla gelirim. Öğleden sonra. Bir de üst kattaki petekçiye bakacağım, o da aradı. Sizin apartmanda herkes aynı gün mü donmaya karar verdi?'],
      [N, 'Yiğit telefonunu ustasının cebinden geri almış, çaktırmadan. Kapıda ekrana bakıyor. Sonra gülüyor, kendi kendine. “Ustam bak” diyor. “Bu hesap bugün de bir şey atmış. Kombiler hakkında. Ötzi diyor.” Ceren bakmıyor bile.', 'tweet_at'],
      [N, 'Ceren alet çantasını kapatıyor. Kapıya yürüyor. Kapıda duruyor, dönüp tavandaki lekeye bakıyor. “O leke” diyor. “Üst kattaki petekten. Kuruyunca boya tutmaz. Ev sahibine söyle. Ya da söyleme. Antalya’da nasılsa.”']],
      next: 'a6' },

    a6: { sure: 10, set: 'sokak', mood: 'safak', on: ['ceren', 'yigit'], lines: [
      [N, 'Pencereden bakıyorsun. Ceren ve Yiğit yokuştan iniyor, minibüse doğru. Ceren önde, alet çantası elinde. Yiğit arkada, telefona bakarak. Minibüsün kapısını açıyorlar.'],
      [N, 'Minibüs eski, beyaz, kapısında el yazısıyla boyanmış harfler. Soluk, yer yer dökülmüş. Kırmızı: “Usta Kemal Isı · 1987.” Ve altında, daha yeni, siyah bir boyayla eklenmiş: “Kızı Ceren.”'],
      [N, 'Bir şey kıpırdıyor kafanın içinde. Bir anı. Sekiz ay önce. Bir video. Bir takipçinin gönderdiği bir video. Bir kadın usta bir kombinin önünde, telefonda bağırıyor: “Parça yok diyorum, parça yok! Babam olsa bulurdu ama babam yok!” Arkasında bir minibüs. Beyaz.'],
      [N, 'Sen o videoyu paylaştın. @KiraciGunlugu. Başlık: “Babasının dükkânını kızı batırıyor, kombiyle kavga ediyor.” Üç milyon izlenme. Yorumlar: “Usta mı bu?” “Kadından usta olmaz.” “Bu dükkânı biliyorum, bir daha çağırmam.”'],
      [N, 'Sonra unuttun. Bir hafta sonra başka bir video, başka bir tweet. Dört yüz bin takipçi. Sekiz ay.'],
      [N, 'Minibüsün kapısında: “Usta Kemal Isı.” Videonun arkasındaki minibüste ne yazıyordu? Bulanıktı. Ama kırmızıydı. Ve “1987.”'],
      [N, 'Ceren minibüse binmeden önce bir an duruyor. Yokuşun üstüne, senin pencerene bakıyor. Seni görüyor. Elini kaldırıyor mu? Kaldırmıyor. Sadece bakıyor.']],
      ipucu: 'Bir şeyi hatırladın. Şimdi onu bir kenara mı itersin, yoksa ilk adımı mı atarsın? Bu soru bütün sezon peşinden gelecek.',
      choices: [
        { t: 'Perdeyi çek. Belki aynı minibüs değil. Belki aynı usta değil. Belki.', to: 'a7', set: 'minibus_sus', varsayilan: true },
        { t: 'Telefonu aç, hesabına gir, sekiz ay önceki o tweet’i bul.', to: 'a7', set: 'minibus_sor', guven: { hesap: -1 } }] },

    a7: { set: 'ev', mood: 'gece', on: ['selin'], son: true, lines: [
      [N, 'Perdeyi çekiyorsun. Kombi çalışıyor. Ev ısınıyor yavaş yavaş. Bereyi çıkarıyorsun. Montu çıkarıyorsun. Ama aklın minibüste. Kırmızı harflerde. “Babam olsa bulurdu ama babam yok.”', 'minibus_sus'],
      [N, 'Hesabına giriyorsun. Arama. “Kombi.” Sekiz ay önce. Bir video. Bir kadın usta. Bulanık bir minibüs. Durduruyorsun. Büyütüyorsun. Minibüsün kapısındaki kırmızı yazı, bulanık ama okunuyor: “...sta Kemal Is...”', 'minibus_sor'],
      [N, 'Tweet’in altındaki yorumlar. Üç bin yorum. Bir tanesi en üstte, en çok beğenilen: “Bu dükkân Cihangir’de, babası geçen ay ölmüş, kızı devralmış, artık kimse çağırmıyor, iyi oldu.” Altında iki bin beğeni.', 'minibus_sor'],
      [N, 'İki bin beğeni. Senin hesabının bir videosu. Kimse çağırmıyor. Bugün çağıran sendin.', 'minibus_sor'],
      [N, 'Akşam. Telefonun çalıyor. Selin. En yakın arkadaşın. Bir fenomen menajerlik ajansında çalışıyor. Hesabın şifresini bilen tek kişi. İki yıl önce sen ona söyledin, bir gece, bir şarap şişesinin dibinde: “Bir gün bu hesap çok büyüyecek, sen yönetirsin.”'],
      ['selin', 'Otur. Oturdun mu? Bir teklif var. @KiraciGunlugu’na. Bir marka. Kombi markası değil, servis zinciri. IsıPlus. Yetkili servis. Bir paylaşım için iki yüz bin lira.'],
      ['selin', 'Tek bir tweet. Senin tarzında. Komik. Hazırladılar bile. “Merdiven altı ustaya kombini emanet edersen, kombin de seni emanet eder.” Altına bir link. Bu kadar. İki yüz bin.'],
      [N, 'Merdiven altı usta. Bugün kapından giren usta. Kombini zımparayla, sabırla, bir saat ustası gibi tamir eden usta. Minibüsünde “Kızı Ceren” yazan usta.'],
      ['selin', 'Düşün. Bir hafta süren var. Ama düşünme çok. İki yüz bin bu, bir yoğurt reklamının beyaz cümlesi değil.'],
      [N, 'Telefonu kapatıyorsun. Kombi çalışıyor. Mavi alev, küçük, titrek. Tavandan bir çello sesi geliyor. Aynı parça. Aynı notada kesiliyor. Sonra sessizlik.'],
      [N, 'Yarın öğleden sonra Ceren parçayla gelecek. Ve sen hâlâ ona “o hesap benim” demedin. Henüz.']],
      gelecek: 'Ceren parçayla geliyor, ev sahibi Antalya’dan sesli mesajla “kombi kiracıya aittir” diyor ve Yiğit bir hesabın sekiz ay önceki bir videosundan bahsetmeye başlıyor.' }
  }
};
