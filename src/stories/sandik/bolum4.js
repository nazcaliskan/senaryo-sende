import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 4: "Kahvehane Münazarası"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Prova, Hayriye Teyze'nin tavlası, sıkışan minibüs, berber, münazara, kesilen elektrik, Cevdet'in tespihi, Deniz ve Oğuz arasında bir gece.
// Büyük kararlar: k4_cevap_durust / k4_cevap_saldir / k4_cevap_incir (d3), k4_tane_ver / k4_tane_sakla (d3y).
// Sonraki bölümlerin okuduğu küçük bayraklar: kart_al, gece_deniz4 / gece_oguz4, berber_sor.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 's4_munazara', ad: 'Münazara gecesi', alt: 'Babanı cuma akşamı kahvehanede üç adayın karşısında ayakta tut.',
      adimlar: [{ id: 'prova', ad: 'Babana kâğıtsız konuşmayı dene' }, { id: 'minibus', ad: 'Sıkışan minibüsü kurtar' }, { id: 'cevap', ad: 'Hayriye Teyze’nin sorusuna cevap fısılda' },
        { id: 'kurgu', ad: 'Semih’in kurgusunu sırayla kur' }, { id: 'tane', ad: 'Kehribar taneyi sahibine göster' }], gerek: 3,
      odul: { guven: { oy: +1 }, not: 'Münazaranın en çok izlenen anı babanın karanlıkta konuştuğu yer oldu.' } },
    { id: 's4_yan', ad: 'Oğuz ne gördü?', yan: true, alt: 'Münazarada kapıdan kaybolan Oğuz bir şey biliyor.',
      adimlar: [{ id: 'oguz', ad: 'Oğuz’la yazış' }], odul: { not: 'Bostanın telinin bir köşesi pense ile kesilmiş. Biri içeri girip çıkıyor.' } }],
  onceki: [
    ['Yırtılan afişlerin yerine yenilerini astın; kimsenin afişine dokunmadın.', 'k3_intikam_yok'],
    ['Bakkalın camındaki Cevdet afişini kendi elinle kestin.', 'k3_intikam_var'],
    ['Zabıtanın karşısında kuyruğu annenin arkasına topladın.', 'k3_zabita_dir'],
    ['Annenin tezgâhını kaldırdın; gözlemeler kapı kapı gitti.', 'k3_zabita_kapi'],
    ['Cevdet kırk yıl sonra ilk kez annenin gözlemesinden bir lokma yedi.', 'cevdet_gozleme'],
    ['Cuma akşamı kahvehanede üç aday karşı karşıya gelecek.']],
  nodes: {
    g4soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Bir çay kaşığı bardağa iki kez vuruyor ve kırk yıllık kahvehane susuyor.'],
      [N, 'Sehpaya dikilmiş bir telefonun ekranında izleyici sayısı büyüyor: beş bin.'],
      [N, 'Sonra elektrik kesiliyor. Karanlıkta yalnızca babanın sesi duyuluyor.'],
      [N, 'O karanlığa gelmeden önce babanın dört sayfalık bir konuşmayı ezberlemesi gerekiyor.']],
      next: 'd0' },

    d0: { set: 'kuzguncuk_oda', bolum: 'Bölüm 4 · Kahvehane Münazarası', on: ['tahsin', 'nuran'], lines: [
      [N, 'Cuma sabahı baban salonun ortasında ayakta duruyor. Elinde kendi el yazısıyla doldurduğu dört sayfa var.'],
      ['tahsin', '“Değerli Kuzguncuklular. Ben Tahsin. Otuz sekiz yıl…”'],
      [N, 'Annen koltukta örgü örüyor. Şişlerin sesi babanın her duraksamasında biraz hızlanıyor.'],
      ['nuran', 'Otuz sekiz yılı dördüncü kez söyledin Tahsin. Daha ilk sayfadasın.'],
      ['tahsin', 'Otuz sekiz yıl, Nuran. Kısaltamam ki. Kaç yılsa o.'],
      ['nuran', 'Söyleme o zaman. Herkes biliyor zaten. Kapıyı kim çaldı, herkes biliyor.'],
      ['tahsin', 'İmzayı sen attın. Konuşmayı da sen yaz o zaman.', 'munazara_sen'],
      [N, 'Baban kâğıtları sana uzatıyor. Kenarlarında silgi izleri var.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Anne!', y: 0, cevap: 'Ne? Saydım.' }, { t: 'Haha, doğru.', y: 1, ifade: 'kahkaha' }] }],
      ipucu: 'Kâğıt bir kalkan da olabilir, bir duvar da.',
      choices: [
        { t: '“Kâğıttan oku baba. Ama yarısını silelim.”', to: 'd0b', set: 'prova_kagit', guven: { baba: +1 } },
        { t: '“Kâğıdı bırak. Postacıyken kapıda nasıl konuşuyorsan öyle konuş.”', to: 'd0b', set: 'prova_kalp', guven: { oy: +1 }, adim: 's4_munazara.prova' }] },

    d0b: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Kalemle iki sayfayı karalıyorsun. Baban kalanları cebine katlayıp koyuyor; kâğıdın orada olduğunu bilmek ona yetiyor gibi.', 'prova_kagit'],
      [N, 'Baban kâğıtları masaya bırakıyor. Bir süre pencereden sokağa bakıyor, sonra konuşmaya başlıyor: “On yedi numarada Ayten Hanım oturur…”', 'prova_kalp'],
      [N, 'Annen örgüyü dizine bırakıp dinliyor. Baban bitirdiğinde bir şey demiyor, yalnızca başını sallıyor.', 'prova_kalp'],
      [N, 'Pencereden bir ses geliyor. Kapı varken Semih yine pencereden giriyor.']],
      next: 'd0c' },

    d0c: { set: 'kuzguncuk_oda', on: ['tahsin', 'semih', 'nuran'], lines: [
      [N, 'Semih’in elinde pazardan alınmış plastik bir tespih ve kâğıttan kesilmiş bir bıyık var. Bıyığı dudağının üstüne yapıştırıp koltuğa kuruluyor.'],
      ['semih', 'Prova. Ben Cevdet’im. Tahsin abi, hizmet süreklidir. Sen ne hizmet ettin bu mahalleye?'],
      ['tahsin', 'Ben senin mektubunu getirdim Cevdet. Otuz sekiz yıl. Sen benim ne getirdin?'],
      ['semih', 'Ekmek getirdim! Veresiye! Yüzde on indirim!'],
      [N, 'Annen kahkahayı basıyor. Baban da gülüyor, kırk günden beri ilk kez sesli.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Bak, gülüyorsun. Tutuyor.' }, { t: 'Abartma Semih.', y: 0 }] }],
      ipucu: 'Provada kimin kimi oynadığı, akşam kimin neye hazır olduğunu belirler.',
      choices: [
        { t: '“Şimdi ben Deniz’im. QR kod soracağım baba, hazır ol.”', to: 'd0d', set: 'prova_deniz', guven: { baba: +1 } },
        { t: '“Anne, sen de Hayriye Teyze ol. En zor soru ondan gelir.”', to: 'd0d', set: 'prova_hayriye', guven: { anne: +1 } }] },

    d0d: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran', 'semih'], lines: [
      [N, 'Telefonunu QR kod gibi babana tutuyorsun. “Tahsin amca, dijital muhtarlık hakkında ne düşünüyorsunuz?” Baban telefona uzun uzun bakıyor. “Hangi düğmesine basılıyor?” diyor.', 'prova_deniz'],
      [N, 'Annen başına bir eşarp bağlayıp bastonu yere vuruyor. “Tahsin, evlendin mi?” diyor. Baban “Seninle” diyor; annen rolünü bozup gülüyor.', 'prova_hayriye'],
      [N, 'Telefonun titriyor. Hayriye Teyze: “Babanı bana gönder. Konuşmadan önce benimle tavla oynasın. Bütün adaylar oynar.”']],
      next: 'd1' },

    d1: { set: 'bahce', on: ['hayriye', 'tahsin'], sure: 8, lines: [
      [N, 'Hayriye Teyze’nin bahçesinde iki erik ağacı, bir çardak ve 1961’den kalma bir tavla var. Tavla kocasınınmış.'],
      ['hayriye', 'Cevdet her seçimden önce gelir, oynar, kaybeder. On sekiz yıldır. Bilerek kaybeder, ben bilmiyorum sanır.'],
      ['tahsin', 'İsmail Bey’in tavlası bu, değil mi? Ben her ay mektubunu getirirdim, hep bu tahtanın başındaydı.'],
      ['hayriye', 'Hep kazanırdı. Mektubu okumadan önce bir el atardı, kazanırsa iyi haber derdi.'],
      [N, 'Baban zarları avucunda sallıyor. Elinde dü şeş var, kapı alacak. Hayriye Teyze’nin gözü tahtada değil, sende.'],
      ['hayriye', 'Bakalım Tahsin bilerek mi oynuyor?'],
      [N, 'Baban sana bakıyor, bir işaret bekliyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bilerek mi?', y: 0, cevap: 'Bilerek. Ben aptal mıyım?' }, { t: 'Vay be.', y: 1 }] }],
      ipucu: 'Hayriye Teyze kaybetmeyi sevmez. Bilerek kazandırılmayı hiç sevmez.',
      choices: [
        { t: 'Başınla işaret et: oyna, kazan.', to: 'd1b', set: 'tavla_yen', guven: { baba: +1, oy: +1 } },
        { t: 'Gözünü kaçır. Baban ne yaparsa yapsın.', to: 'd1b', set: 'tavla_yenil', varsayilan: true }] },

    d1b: { set: 'bahce', on: ['hayriye', 'tahsin'], lines: [
      [N, 'Baban pulu vuruyor ve oyunu alıyor. Hayriye Teyze tahtayı sertçe kapatıyor ama gülümsüyor. “On sekiz yıl sonra biri beni yendi” diyor.', 'tavla_yen'],
      [N, 'Baban bir yanlış hamle yapıyor. Hayriye Teyze kazanıyor ve babana tepeden bakıyor. “Cevdet de böyle yapar” diyor.', 'tavla_yenil'],
      ['hayriye', 'Bu akşam bir soru soracağım, üçünüze de. Cevabı kâğıttan okuyana oy vermem.']],
      next: 'd1d' },

    d1d: { set: 'kuzguncuk', on: ['tahsin', 'semih'], lines: [
      [N, 'Hayriye Teyze’nin kapısından çıkarken sokağın başından davul zurna sesi geliyor. Hoparlörden bir ses bağırıyor: “Cevdet yine Cevdet!”'],
      [N, 'Cevdet’in seçim minibüsü dar sokağa girmiş ve iki ahşap evin arasında sıkışmış. Ne ileri gidebiliyor ne geri.'],
      [N, 'Direksiyonda Selçuk var, kapüşonu bu sefer inik. Camdan size bakıp gözünü kaçırıyor.'],
      [N, 'Evlerden birinin balkonundan bir teyze “Hizmet sürekli ama sokak dar Cevdet!” diye bağırıyor. Hoparlör susmuyor.'],
      ['semih', 'Abi bunu çekmezsem kendimi affetmem.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Çekme Semih.', y: 0, cevap: 'Abi tarih bu, tarih.' }, { t: 'Çek çek.', y: 1 }] }],
      ipucu: 'Rakibin minibüsü sıkıştığında herkes seni izliyor.',
      choices: [
        { t: 'Babanla minibüsün arkasına geç: “Üç deyince!”', to: 'd1e', set: 'minibus_it', guven: { baba: +1, cevdet: +1 }, adim: 's4_munazara.minibus' },
        { t: '“Çek Semih. Hizmet süreklidir, minibüs değil.”', to: 'd1e', set: 'minibus_cek', guven: { oy: +1 } }] },

    d1e: { set: 'kuzguncuk', on: ['tahsin', 'semih'], lines: [
      [N, 'Üçe kadar sayıp itiyorsunuz. Minibüs geri geri kurtuluyor. Selçuk camdan uzanıp sessizce “sağ ol” diyor; hoparlör hâlâ “Cevdet yine Cevdet” diye bağırıyor.', 'minibus_it'],
      [N, 'Semih’in videosu bir saatte on bin kez izleniyor: “Hizmet süreklidir ama sokak dar.” Selçuk minibüsü itmek için tek başına iniyor.', 'minibus_cek'],
      [N, 'Baban saatine bakıyor. “Berber” diyor. “Münazaraya bu kulakla çıkılmaz.”']],
      next: 'd1x' },

    d1x: { set: 'sokak', on: ['tahsin'], lines: [
      [N, 'Berber Nihat’ın dükkânında bir koltuk, bir ayna, bir radyo ve kırk yıllık bir kolonya şişesi var. Baban koltuğa oturuyor, Nihat makası şaklatıyor.'],
      [N, 'Nihat konuşmayı sever; makasın ritmi sözlerinin ritmine uyuyor.'],
      [N, '“Dün akşam Cevdet buradaydı” diyor. “Yanında lacivert takımlı biri vardı, Ataşehirli. Enseyi sıfır aldırdı, bahşişi iki yüz.”'],
      [N, '“İki yüz lira bahşiş veren adam Kuzguncuk’ta saç kestirmez” diyor Nihat. “Bir şey kestirmeye gelmiştir.”']],
      ipucu: 'Berberin bildiği, muhtarın söylemediğidir.',
      choices: [
        { t: '“Adını duydun mu Nihat Abi?”', to: 'd1y', set: 'berber_sor', guven: { oy: +1 } },
        { t: '“Babamın ensesine bak sen, dedikoduya değil.”', to: 'd1y', set: 'berber_sus', guven: { baba: +1 } }] },

    d1y: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Nihat makası bir an durduruyor. “Murat Bey” diyor. “Cevdet ona ‘Murat Bey’ dedi. O da Cevdet’e ‘muhtarım’ dedi, ama gülerek.”', 'berber_sor'],
      [N, 'Nihat omuz silkip ensesini düzeltiyor. Baban aynada sana göz kırpıyor; kulakları kıpkırmızı.', 'berber_sus'],
      [N, 'Akşam altıda annen 1994’ün kravatını ütülüyor. Buharı her basışında kravat biraz daha düzleşiyor.'],
      ['tahsin', 'Rozetim nerede? Postane rozetim. Otuz sekiz yıl yakamdaydı.'],
      [N, 'Rozet teslim defterinin arka kapağına iğnelenmiş. Babanın yakasına takıyorsun.']],
      next: 'd1z' },

    d1z: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Annen ütülenmiş kravatı babanın boynuna asıyor ama bağlamıyor. Baban aynanın karşısında iki kez deneyip ikisinde de beceremiyor.'],
      ['tahsin', 'Kırk iki yıl annen bağladı bunu. Ben bir kere bile bağlamadım.'],
      ['nuran', 'Bu akşam ben bağlamıyorum. Ellerim titriyor, düğüm yamuk olur.'],
      [N, 'İkisi de sana bakıyor. Kravatın iki ucu babanın göğsünde sallanıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kırk iki yıl mı?', y: 1, cevap: 'Kırk iki. Saydım.' }, { t: '(gülümse)', y: 0 }] }],
      ipucu: 'Bir kravat düğümü kimin elinden çıkarsa babanın boynunda o el kalır.',
      choices: [
        { t: 'Kravatı kendin bağla, düğümü sık.', to: 'd1w', set: 'kravat_sen', guven: { baba: +1 } },
        { t: 'Annenin ellerini tut: “Birlikte bağlayalım.”', to: 'd1w', set: 'kravat_anne', guven: { anne: +1 } }] },

    d1w: { set: 'kuzguncuk_oda', on: ['tahsin', 'nuran'], lines: [
      [N, 'Düğüm biraz kalın oluyor ama düz. Baban aynada kendine bakıp başını sallıyor. “Proje yöneticisi” diyor, ilk kez gururla.', 'kravat_sen'],
      [N, 'Annenin ellerinin üstünden kravatı bağlıyorsunuz. Düğüm yamuk oluyor; baban düzeltmiyor. “Böyle kalsın” diyor.', 'kravat_anne'],
      [N, 'Saat yedi. Kahvehaneye yürüme vakti.']],
      next: 'd1v' },

    d1v: { set: 'kafe', on: ['semih', 'tahsin', 'deniz'], lines: [
      [N, 'Kahvehanede herkes yerini alırken Semih yüzü bembeyaz yanına geliyor. Telefonunun şarjı yüzde dört.'],
      ['semih', 'Abi, şarj aletini evde unuttum. Yayın on dakikaya başlıyor. Beş bin kişi bekliyor.'],
      [N, 'Kahvehanede tek bir priz var, o da semaverin. Deniz köşede halka ışığını kuruyor; ışığın altında kocaman bir taşınabilir şarj var.'],
      [N, 'Yokuşun başındaki bakkalın ışığı hâlâ yanıyor.']],
      ipucu: 'Bu gece kimin şarjıyla yayına çıktığını herkes görecek. Kimseden bir şey almamak da bir seçim.',
      choices: [
        { t: 'Kendi telefonunu ver: “Benimkinden yayınla. Ben idare ederim.”', to: 'd2', set: 'sarj_benim' },
        { t: 'Deniz’e git: “Rakip olarak soruyorum. Şarjın bize de yeter mi?”', to: 'd2', set: 'sarj_deniz', guven: { deniz: +1 } },
        { t: 'Bakkala koş, tezgâhtaki Selçuk’tan bir şarj aleti al.', to: 'd2', set: 'sarj_cevdet' }] },

    d2: { set: 'kafe', mood: 'gece', on: ['cevdet', 'deniz', 'tahsin'], lines: [
      [N, 'Akşam sekizde kahvehane tıklım tıklım dolu. Okey masaları yan yana dizilmiş, önlerine üç sandalye konmuş. Televizyon kırk yılda ilk kez kapalı.'],
      [N, 'Rıza Abi çay kaşığını bardağa vuruyor. Semih’in telefonu sehpada; ekranda beş bin kişi izliyor.'],
      ['cevdet', 'Komşularım, on sekiz yıldır hizmetteyim. Yolunuz, suyunuz, ekmeğiniz. Hizmet süreklidir.'],
      ['cevdet', 'Kapım her zaman açık. Bakkal da benim, muhtarlık da. Gece dokuza kadar.'],
      [N, 'Arka masadan biri “Dokuzdan sonra?” diye soruyor. Gülüşmeler oluyor; Cevdet de gülüyor, ama geç.'],
      ['deniz', 'Kuzguncuk’un şeffaf bir muhtarlığa ihtiyacı var. Her harcama bir QR kodda, her karar internette.'],
      ['cevdet', 'Rakibimin ekibi benim afişimi bıçakla kesti. Ben kimsenin afişine dokunmadım. Bunu da bilin.', 'k3_intikam_var'],
      [N, 'Sıra babana geliyor. Cebindeki kâğıt bir an elinin altında hışırdıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: '(göz devir)', y: -1, cevap: 'Göz devirme evlat, bak buradayım.' }, { t: '(dinle)', y: 0 }] }],
      next: 'd2a' },

    d2a: { set: 'kafe', mood: 'gece', on: ['tahsin', 'cevdet', 'deniz'], lines: [
      [N, 'Baban kâğıdı çıkarıyor ve okumaya başlıyor. İkinci cümlede kaybolup aynı satırı iki kez okuyor; arka masada biri öksürüyor.', 'prova_kagit'],
      [N, 'Baban kâğıdı katlayıp cebine geri koyuyor ve ilk kez başını kaldırıyor. “Kısa keseyim” diyor. Kimse buna inanmıyor.', 'prova_kagit'],
      [N, 'Baban kâğıdı çıkarmıyor. “On yedi numarada Ayten Hanım oturur” diye başlıyor. Kahvehane susuyor.', 'prova_kalp'],
      [N, 'Yirmi iki numaranın kedisini, fırının arka kapısını, Necati amcanın kızının mektuplarını anlatıyor. Kimse okey taşına dokunmuyor.', 'prova_kalp']],
      next: 'd2b' },

    d2b: { set: 'kafe', mood: 'gece', on: ['tahsin', 'cevdet', 'deniz'], lines: [
      [N, 'Rıza Abi halk sorularına geçiyor. Birinci masadan bir kadın kedilerin mamasını soruyor, ikinci masadan bir genç kiraları.'],
      ['deniz', 'Kiralar konusunda bir önerim var. Ama önce Tahsin amcaya bir şey soracağım.'],
      ['deniz', 'Tahsin amca, e-Devlet şifrenizi biliyor musunuz?']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Ayıp oluyor!', y: -1, cevap: 'Soru soru, ayıp değil.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Deniz babanı güldürmek mi istiyor, utandırmak mı?',
      choices: [
        { t: 'Babana fısılda: “Gül baba. Doğrusunu söyle.”', to: 'd2c', set: 'sifre_gul', guven: { oy: +1 } },
        { t: 'Babana fısılda: “Ona kendi sorusunu sor.”', to: 'd2c', set: 'sifre_karsi', guven: { baba: +1, deniz: -1 } }] },

    d2c: { set: 'kafe', mood: 'gece', on: ['tahsin', 'deniz'], lines: [
      ['tahsin', 'Bilmiyorum kızım. Karım biliyor. Ben onun şifresini biliyorum, o benimkini. Kırk iki yıldır böyle.', 'sifre_gul'],
      [N, 'Kahvehane kahkahayla yıkılıyor. Deniz de gülüyor ve gülerek alkışlıyor.', 'sifre_gul'],
      ['tahsin', 'Sen de bir şey söyle kızım. Hayriye Hanım’ın kapısı hangi sokakta?', 'sifre_karsi'],
      [N, 'Deniz bir an duraksıyor. Bilmiyor. Arka masadan biri “Bizim sokakta!” diye bağırıyor; Deniz kızarıp gülümsüyor.', 'sifre_karsi'],
      [N, 'Rıza Abi beş dakika ara veriyor. Çay ocağının önünde Cevdet yanına sokuluyor.']],
      next: 'd2x' },

    d2x: { set: 'kafe', mood: 'gece', on: ['cevdet'], lines: [
      ['cevdet', 'Baban iyi gidiyor. İyi gitsin. Ama bir şey söyleyeyim, sen ona söyle.'],
      ['cevdet', 'Bostanı karıştırmasın. Kendi iyiliği için. Orası büyük işler, postacı işi değil.'],
      [N, 'Sesi sakin, yüzü gülümsüyor. Tespihi bu sefer elinde değil; masada bıraktığını sonradan fark ediyorsun.'],
      [N, 'Çaycı iki bardağı tezgâha bırakıyor. Biri senin, biri Cevdet’in.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Neden?', y: 0, cevap: 'Nedeni yok. Öyle.' }, { t: '(yüzüne bak)', y: 0 }] }],
      ipucu: 'Cevdet bunu bir komşu olarak mı söylüyor, bir muhtar olarak mı?',
      choices: [
        { t: '“Tehdit mi bu muhtarım?”', to: 'd2y', set: 'cevdet_tehdit_sor', guven: { oy: +1, cevdet: -1 } },
        { t: '“Söylerim. Ama babam dinlemez, bilirsiniz.”', to: 'd2y', set: 'cevdet_iletirim', guven: { cevdet: +1 } }] },

    d2y: { set: 'kafe', mood: 'gece', on: ['cevdet', 'hayriye'], lines: [
      ['cevdet', 'Tehdit değil evlat, tavsiye. Bu mahallede tehdit eden olmaz. Tavsiye eden çok olur.', 'cevdet_tehdit_sor'],
      ['cevdet', 'Bilirim. Otuz sekiz yıl hiç dinlemedi. Mektubumu da istediği saatte getirdi.', 'cevdet_iletirim'],
      [N, 'Cevdet çayını alıp yerine dönüyor. Rıza Abi kaşığı bardağa vuruyor.'],
      [N, 'Sonra Hayriye Teyze bastonuna dayanarak ayağa kalkıyor. Kahvehane bir anda susuyor.']],
      next: 'd3' },

    d3: { set: 'kafe', mood: 'gergin', on: ['tahsin', 'hayriye', 'cevdet', 'deniz'], soru: 'Babana ne fısıldayacaksın?', lines: [
      ['hayriye', 'Benim sorum bir tane. Bostan. Tel örgü çekildi. Kim çekti? Neden?'],
      ['hayriye', 'Bu bostanda kocam bana evlenme teklif etti. Kırk yıl önce, incirin altında. Şimdi o incire numara vurmuşlar.'],
      [N, 'Cevdet tespihini çevirmeyi bırakıyor. Deniz telefonuna bakıyor.'],
      [N, 'Baban kâğıda bakmıyor. Sana bakıyor; bir fısıltı bekliyor.']],
      ipucu: 'Bu sorunun cevabı bu odada kimin neyi sakladığını gösterecek.',
      choices: [
        { t: 'Fısılda: “Bilmiyorum de. Ama öğreneceğim de.”', to: 'd3a', set: 'k4_cevap_durust', guven: { baba: +1, oy: +1 }, adim: 's4_munazara.cevap',
          buyuk: 'Münazarada babana “bilmiyorum, öğreneceğim” dedirttin.' },
        { t: 'Fısılda: “Cevdet’e sor. Tel örgüyü kim imzaladı?”', to: 'd3a', set: 'k4_cevap_saldir', guven: { oy: +1, cevdet: -1 }, adim: 's4_munazara.cevap',
          buyuk: 'Münazarada babana tel örgünün hesabını Cevdet’e sordurdun.' },
        { t: 'Fısılda: “İnciri anlat. Saklambacı.”', to: 'd3a', set: 'k4_cevap_incir', guven: { oguz: +1, anne: +1 }, adim: 's4_munazara.cevap',
          buyuk: 'Münazarada babana incir ağacını anlattırdın.' }] },

    d3a: { set: 'kafe', mood: 'gergin', on: ['tahsin', 'hayriye', 'cevdet'], lines: [
      ['tahsin', 'Bilmiyorum Hayriye Hanım. Otuz sekiz yılda ilk defa bir şeyi bilmiyorum. Ama öğreneceğim. Söz.', 'k4_cevap_durust'],
      [N, 'Hayriye Teyze bir süre babana bakıyor, sonra yavaşça oturuyor. “Kâğıttan okumadı” diyor yanındakine.', 'k4_cevap_durust'],
      ['tahsin', 'Bunu Cevdet’e soralım. Muhtarlığın kaşesi ondadır. Tel örgü kaşesiz çekilmez.', 'k4_cevap_saldir'],
      [N, 'Bütün başlar Cevdet’e dönüyor. Cevdet gülümsüyor ama tespihi avucunun içinde sıkıyor.', 'k4_cevap_saldir'],
      ['tahsin', 'O incirin arkasında bu mahallenin bütün çocukları saklandı. Benimki de. Ağaca numara vurulmaz Hayriye Hanım.', 'k4_cevap_incir'],
      [N, 'Kapının yanında biri başparmağını kaldırıyor: Oğuz. Sonra kalabalığın arasında kayboluyor.', 'k4_cevap_incir']],
      next: 'd3b' },

    d3b: { set: 'kafe', mood: 'gergin', on: ['cevdet', 'deniz', 'tahsin'], lines: [
      ['cevdet', 'Bostan belediyenin işi. Muhtarlık görüş verir, karar vermez. Ben görüşümü de vermedim daha.'],
      ['deniz', 'O zaman görüşünüzü şimdi verin. Canlı yayındayız.'],
      [N, 'Kapının yanında, kurulda çarpıştığın lacivert takımlı adam duruyor. Kulaklığına bir şey söylüyor.'],
      [N, 'Cevdet’in telefonu çalıyor. Ekrana bakıp yüzünü çeviriyor ve alçak sesle “Şimdi değil Murat Bey” diyor.'],
      [N, 'Telefonun ışığı kesildiği anda kahvehanenin bütün lambaları da sönüyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Vay, Deniz!', y: 1, cevap: 'Ne var? Sorulacaktı.' }, { t: '(gerilme)', y: 0 }] }],
      next: 'd3w' },

    d3w: { set: 'kafe', mood: 'gece', on: ['tahsin', 'cevdet'], lines: [
      [N, 'Karanlıkta bir çay bardağı düşüp kırılıyor. Sonra kırk telefonun ışığı aynı anda yanıyor.'],
      [N, 'Baban konuşmayı bırakmıyor. Karanlıkta, kimsenin yüzünü görmeden, kapıları tek tek sayıyor: on yedi numara, yirmi iki numara, fırının arkası.'],
      ['tahsin', 'Karanlıkta da bilirim bu kapıları. Otuz sekiz yıl gece de yürüdüm.'],
      [N, 'Karanlıkta senin telefonun Semih’in elinde, yayında. Kendi elin boş; babanın koluna giriyorsun, o da bırakmıyor.', 'sarj_benim'],
      [N, 'Kahvehanede tek gerçek ışık Deniz’in halka ışığı. Deniz ışığı çevirip babanın yüzüne tutuyor; yayında baban ay gibi parlıyor.', 'sarj_deniz'],
      [N, 'Semih’in telefonuna takılı şarj aleti karanlıkta yeşil yanıyor. Üstünde küçük bir etiket var: “Cevdet Market.”', 'sarj_cevdet'],
      [N, 'Elektrik geldiğinde Cevdet’in sandalyesi boş. Masada kehribar tespihi duruyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Bravo baba!', y: 1, cevap: 'Daha bitmedi.' }, { t: '(alkışla)', y: 1 }] }],
      next: 'g4sira' },

    g4sira: { set: 'kafe', mood: 'gece', on: ['semih', 'tahsin'], lines: [
      ['semih', 'Yayın bitmeden kısa bir kurgu atacağım. En iyi anları sırayla söyle, ben keseyim.'],
      ['tahsin', 'Benim on iki kere otuz sekiz yıl dediğim yerleri kes.']],
      ipucu: 'Kurgu olduğu sırayla gider. Ne önce oldu?',
      oyun: { tur: 'sira', soru: 'Münazaranın anlarını olduğu sırayla diz.', hata: 3,
        kartlar: ['Rıza Abi kaşığı bardağa vuruyor', 'Deniz e-Devlet şifresini soruyor', 'Hayriye Teyze bostanı soruyor', 'Cevdet “Şimdi değil Murat Bey” diyor', 'Elektrik kesiliyor, baban karanlıkta konuşuyor'],
        sonucMetni: { dogru: 'Semih kurguyu atıyor. Son kare karanlık, altında tek bir soru: “Murat Bey kim?”', yanlis: 'Kurgu birbirine giriyor. Yorumlarda biri sırayı düzeltiyor bile.' } },
      choices: [
        { t: 'Kurguyu sırayla kurdun.', to: 'd3x', sonuc: 'dogru', adim: 's4_munazara.kurgu', set: 'g4_kurgu_dogru', guven: { oy: +1 } },
        { t: 'Kurgu birbirine girdi.', to: 'd3x', set: 'g4_kurgu_karisik' }] },

    d3x: { set: 'kafe', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Münazara bitiyor ama kahvehane boşalmıyor. Herkes ayakta, herkes konuşuyor; bir okey masası devriliyor, taşlar yere saçılıyor.'],
      ['hayriye', 'Tahsin kâğıttan okumadı. Karanlıkta bile okumadı. Bunu yazın bir yere.'],
      ['semih', 'Teyze, yazdım. Yüz bin kişi okudu.'],
      [N, 'İki amca yerdeki taşları topluyor ve kimin kaç puanı olduğunu tartışmaya başlıyor. Rıza Abi ikisine de çay söylüyor.'],
      ['hayriye', 'Cevdet’in sandalyesi neden boş? Elektrik gidince o da mı gitti?'],
      [N, 'Kalabalık yavaş yavaş dağılıyor. Masadaki kehribar tespih yerinde duruyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Yazdık teyze.', y: 1, cevap: 'İyi. Ben de yazdım.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'd3y' },

    d3y: { set: 'kafe', mood: 'gece', on: ['cevdet'], soru: 'Taneyi ne yapacaksın?', lines: [
      [N, 'Kapı açılıyor; Cevdet geri gelmiş. Gözleri masada.'],
      [N, 'Tespihi alıp tanelerini parmaklarıyla sayıyor. Otuz bire gelince duruyor, bir daha sayıyor.'],
      ['cevdet', 'Annemin tespihi. Otuz üç taneydi. Birini kaybettim, yerini de bilmiyorum.'],
      ['cevdet', 'Annem bu tespihle kırk yıl dua etti. Bana kaldı, ben dua etmeyi bilmem, sallarım sadece.'],
      [N, 'Elin cebinde. Bostanda, fenerin söndüğü yerde bulduğun tane parmaklarının arasında.']],
      ipucu: 'Bir tanenin nerede bulunduğunu söylemek, sahibinin gece nerede olduğunu söylemektir.',
      choices: [
        { t: 'Taneyi masaya koy: “Bostanda buldum. Fenerin söndüğü yerde.”', to: 'd3z', set: 'k4_tane_ver', guven: { cevdet: +2 }, adim: 's4_munazara.tane',
          buyuk: 'Cevdet’in tespih tanesini ona verdin ve nerede bulduğunu söyledin.' },
        { t: 'Elini cebinden çıkarma: “Bulunur muhtarım. Kayıp olan bulunur.”', to: 'd3z', set: 'k4_tane_sakla', guven: { baba: +1 },
          buyuk: 'Cevdet’in bostanda düşürdüğü taneyi kendine sakladın.' }] },

    d3z: { set: 'kafe', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Cevdet taneyi alıyor ama hemen ipe geçirmiyor. Bir süre avucunda tutuyor.', 'k4_tane_ver'],
      ['cevdet', 'Bostanda. Tabii. Bulduğun yeri kimseye söyleme. Ben de sana bir şey söylemeyeceğim. Ödeştik.', 'k4_tane_ver'],
      [N, 'Kapıda bir an durup dönüyor. “Baban iyi konuştu” diyor, “karanlıkta.”', 'k4_tane_ver'],
      [N, 'Cevdet sana uzun uzun bakıyor. Sonra tespihi cebine koyup çıkıyor; kapıyı arkasından sessizce kapatıyor.', 'k4_tane_sakla'],
      [N, 'Rıza Abi masaları siliyor ve sana bir çay uzatıyor. “Muhtarlar gelir geçer” diyor, “çay kalır.”']],
      next: 'g4sohbet' },

    g4sohbet: { set: 'kuzguncuk', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Kahvehanenin önünde kalabalık dağılıyor. Telefonun titriyor: Oğuz.']],
      ipucu: 'Oğuz münazarada bir şey gördü ve kapıdan kayboldu.',
      oyun: { tur: 'sohbet', kim: 'oguz', soru: 'Oğuz bostandan yazıyor.', akis: [
        ['oguz', 'bostandayım'],
        ['oguz', 'münazara bitince geldim. telin köşesi kesilmiş. pense ile'],
        ['oguz', 'bizim delik değil. başka bir yer. düzgün kesilmiş, biri girip çıkıyor'],
        { secenek: [
          { t: 'Kim olabilir?', y: 0, cevap: [['oguz', 'fenerle ölçen kimse o'], ['oguz', 'cevdet’in telefonu çaldığında yüzünü gördüm. korkmuştu']] },
          { t: 'Yalnız kalma orada. Geliyorum.', y: 1, cevap: [['oguz', 'bu gece gelme. yarın gece gel'], ['oguz', 'çay getir. annenin bardaklarından']] },
          { t: 'Polise söyle.', y: -1, cevap: [['oguz', 'polis tel örgüyü korur. bostanı değil']] }] },
        ['oguz', 'yarın gece gelir misin?'],
        { secenek: [
          { t: 'Gelirim. Fenerini yanında tut.', y: 1, cevap: [['oguz', 'tamam']] },
          { t: 'Bakarız Oğuz.', y: -1, cevap: [['oguz', 'peki']] }] }],
        sonucMetni: { iyi: 'Oğuz yarın gece bostanda seni bekleyecek.', orta: 'Oğuz “bakarız”ı bir kenara yazdı.', kotu: 'Oğuz bir daha yazmıyor.' } },
      choices: [
        { t: 'Oğuz’a yarın gece geleceğini yazdın.', to: 'd4', sonuc: 'iyi', adim: 's4_yan.oguz', set: 'g4_oguz_gel', guven: { oguz: +1 } },
        { t: 'Oğuz’a söz vermedin.', to: 'd4', set: 'g4_oguz_uzak', adim: 's4_yan.oguz' }] },

    d4: { set: 'kuzguncuk', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Kahvehanenin önünde Deniz yanına geliyor. Saçlarını toplamış, yüzünde yorgun bir gülümseme var.'],
      ['deniz', 'Baban karanlıkta harikaydı. Ben de şeffaflıktan bahsettim, sonra ışıklar gitti. Evren bir mesaj veriyor galiba.'],
      [N, 'Çantasından bir kartvizit çıkarıyor: “Kuzguncuk Yapı · Murat Kaya · Genel Müdür.” Arkasına elle bir adres yazılmış: Ataşehir.'],
      ['deniz', 'Sponsorluk teklifinden sonra bunu gönderdi. Toplantıya çağırıyor. Ben gitmem. Ama biri gidip ne istediklerini görmeli.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Evren mi?', y: 1, ifade: 'gulumse', cevap: 'Evren. Ya da Cevdet’in telefonu.' }, { t: 'Haklısın.', y: 0 }] }],
      ipucu: 'Bir kartvizit bir kapıdır. Kim çalacak?',
      choices: [
        { t: 'Kartı al: “Ben giderim. Yazılımcı kılığında.”', to: 'd4w', set: 'kart_al', guven: { deniz: +1 } },
        { t: '“Neden bana veriyorsun? Rakibim değil misin?”', to: 'd4w', set: 'kart_sor', guven: { deniz: -1, oy: +1 } }] },

    d4w: { set: 'kuzguncuk', mood: 'gece', on: ['deniz', 'oguz'], lines: [
      ['deniz', 'Çünkü sen gidersen bir müteahhit görürsün. Ben gidersem bir sponsor görürüm. Fark bu.', 'kart_sor'],
      [N, 'Kartı alıp cebine koyuyorsun. Deniz başını sallıyor ve kartı bıraktığın eli bir an fazla tutuyor.', 'kart_al'],
      [N, 'Köşede bir fener yanıyor. Oğuz duvara yaslanmış, bostandan dönmüş. Sana bakıyor, sonra Deniz’e.'],
      [N, 'Deniz büfeye doğru başını eğiyor. “Yarım kokoreç?” diyor. “Rakip kokoreçi.” Oğuz fenerini söndürüyor.']],
      ipucu: 'Bu gece kiminle yürüdüğünü ikisi de görecek.',
      choices: [
        { t: 'Deniz’le büfeye yürü.', to: 'd4x', set: 'gece_deniz4', guven: { deniz: +1, oguz: -1 } },
        { t: 'Oğuz’un yanına git: “Telin kesildiği yeri göster.”', to: 'd4y', set: 'gece_oguz4', guven: { oguz: +1, deniz: -1 } }] },

    d4x: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Büfede iki tabure, bir tezgâh ve sesi kapalı bir maç tekrarı var. Deniz yarım kokoreç söylüyor, sonra bir yarım daha.'],
      ['deniz', 'Kimseye söyleme. Profilimde vegan yazıyor.'],
      [N, 'Kokoreçi ikiye bölüp yarısını sana uzatıyor. Ekrandaki maçta biri gol atıyor, büfeci sesi açmadan bağırıyor.'],
      ['deniz', 'Bazen düşünüyorum, kazansam ne yapacağım? Kafemi kapatıp muhtarlıkta mı oturacağım? Kaybetsem daha kolay.'],
      ['deniz', 'Sen ne yapacaksın peki? Seçimden sonra. Levent’e dönecek misin?'],
      [N, 'Cevap vermeden kokoreçinden bir ısırık alıyorsun. Deniz gülüyor; cevabı beklemiyordu zaten.'],
      [N, 'İskeleye kadar aynı yoldan yürüyorsunuz. Deniz evinin önünde duruyor ve “Ataşehir’e gidersen yaz bana” diyor.']],
      next: 'd4z' },

    d4y: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Oğuz seni telin kesik köşesine götürüyor. Kesik düzgün, tellerin uçları parlak; yeni kesilmiş.'],
      ['oguz', 'Gelmeyeceksin sanmıştım. Kokoreç kokusu buraya kadar geliyordu.'],
      [N, 'Fenerini yere doğru tutuyor. Telin dibinde taze bir sigara izmariti var; Oğuz sigara içmez.'],
      ['oguz', 'Babam bu bostanda çalışırdı. Ben de onun yanında. Burası gidince benim de bir şeyim gidecek, bilmiyorum ne.'],
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Uzakta bir vapur düdük çalıyor.'],
      [N, 'Fenerin ışığında toprakta iki çift ayak izi var. Biri ağır bir ayakkabı, biri pahalı bir mokasen.']],
      next: 'd4z' },

    d4z: { set: 'kuzguncuk', mood: 'gece', on: ['hayriye'], lines: [
      [N, 'Yokuşu çıkarken Hayriye Teyze’nin penceresi açılıyor. Kucağında Bülbül, avucunda iki zar.'],
      ['hayriye', 'Babanı bugün tavlada yenemedim. Söyle bakalım, sen mi işaret ettin?', 'tavla_yen'],
      ['hayriye', 'Baban bugün bana bilerek yenildi, Cevdet gibi. Sen mi söyledin ona?', 'tavla_yenil'],
      [N, 'Zarları avucunda sallıyor. Cevabını tavla kadar ciddiye alacağı belli.']],
      ipucu: 'Hayriye Teyze yalanı tavladan tanır. Gece yarısı ne dersen sabah bütün grup bilir.',
      choices: [
        { t: '“Ben işaret ettim teyze. Kusura bakmayın.”', to: 'd5', set: 'hayriye_itiraf', guven: { anne: +1 } },
        { t: '“Tavla babamın işi teyze, ben karışmam.”', to: 'd5', set: 'hayriye_kacamak' },
        { t: '“Pazar rövanş. Bu sefer ben oynarım.”', to: 'd5', set: 'hayriye_rovans' }] },

    d5: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran'], son: true,
      tepki: [{ satir: 1, secenekler: [{ t: 'Rekor!', y: 1, ifade: 'kahkaha', cevap: 'Bir dahakine beş.' }, { t: '(gülümse)', y: 0 }] }],
      lines: [
      [N, 'Eve yürürken annen babanın koluna girmiş. Babanın kravatı gevşemiş, rozeti yakasında.'],
      ['nuran', 'İyiydin Tahsin. Otuz sekiz yılı dört kere söyledin, rekor.'],
      ['tahsin', 'Beş dedim. Biri karanlıktaydı, saymadın.'],
      ['nuran', 'Karanlıktakini de saydım. Dört.'],
      [N, 'Annen gülüyor ve babanın kolunu biraz daha sıkı tutuyor. Yokuşun başında Semih hâlâ telefonuna bakıyor, yorumları okuyor.'],
      ['tahsin', 'Balkonda bana inanan biri vardı. Ben ona inandım bu akşam.', 'k1_aday_destek'],
      [N, 'Baban bostanın önünde duruyor. Tel örgünün üstündeki belediye tabelasına uzun uzun bakıyor.'],
      ['tahsin', 'Hayriye haklı. Bu teli kim çektiyse öğreneceğim. Postacı adresi bulamazsa adresi aramaya devam eder.'],
      [N, 'Gece yarısı mahalle grubunda Hayriye Teyze’nin mesajı var: “Tahsin’in çocuğu dürüst. Babası da karanlıkta dürüsttü.”', 'hayriye_itiraf'],
      [N, 'Hayriye Teyze grupta yalnızca bir zar fotoğrafı paylaşıyor: dü şeş. Kimse ne demek istediğini anlamıyor; Cevdet altına bir soru işareti koyuyor.', 'hayriye_kacamak'],
      [N, 'Kapının altına Hayriye Teyze’nin el yazısıyla bir not sıkıştırılmış: “Pazar saat dört. Kaybeden incire su taşır.”', 'hayriye_rovans']],
      gelecek: 'Bostan: Ataşehir’de otuz ikinci katta bir maket, bir müteahhidin masasında unutulmuş bir imar taslağı ve gece yarısı incirin dibinde yirmi turuncu kazık.' }
  }
};
