import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 8: "Kapora" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: ofis (Fırat Ödeme), kafe, iskele (Kadıköy), ev.
// Okunan: k5_ref_hakan / k5_ref_eda, secim_kafe, k5_ortak_*, kafe_sure, k4_dugun_*, k2_kumbara_*, k6_sarp_affet / k6_sarp_mesafe, deniz_bodrum_git / _kal,
//   delil_iptal, k7_burcu_bask, k7_mail_sil, k7_delil_*.
// Büyük kararlar: k8_firat_kabul / k8_firat_ret · k8_kapora_ver / k8_kapora_deniz / k8_kapora_yok
// Öteki bayraklar: eda_kasim / eda_koru (9-10. bölüm), pinar_yazi.
// Mini oyunlar: g8ara (ara), g8sohbet (sohbet). Görev m8_hafta.

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Belgelerini Nermin Hanım’a tutanakla teslim ettin.', 'k7_delil_teslim'],
    ['Belgelerini kendinde tuttun.', 'k7_delil_sakla'],
    ['Kişisel mailindeki her şeyi sildin.', 'k7_mail_sil'],
    ['Burcu Hanım çay makinesinin önünde itiraf etti; onu zorlamadın.', 'k7_burcu_birak'],
    ['Burcu Hanım’ı köşeye sıkıştırdın.', 'k7_burcu_bask'],
    ['Fırat iş teklif etti, ama davanın iki Aralık’tan önce kapanmasını istiyor.']],
  gorevler: [
    { id: 'm8_hafta', ad: 'Haftayı ayakta bitir', alt: 'Bir iş teklifi, bir kafe, bir yağmur. Pazartesi geceden önce hepsine bir cevap ver.',
      adimlar: [{ id: 'firat', ad: 'Fırat’a cevap ver' }, { id: 'kafe', ad: 'Kafede neyin satılık olmadığını bul' }, { id: 'deniz', ad: 'Deniz’le barış' }], gerek: 2,
      odul: { not: 'Haftayı ayakta bitirdin.' } }],
  nodes: {
    g8soguk: { set: 'iskele', mood: 'yagmur', soguk: true, lines: [
      [N, 'Kadıköy iskelesinde yağmur yere çarpıp geri sekiyor. Deniz şemsiyesiz, saçları alnına yapışmış.'],
      [N, '“Şemsiye aldın mı?” diye soruyor. Almadın. İkiniz de ıslanıyorsunuz ve ikiniz de kımıldamıyorsunuz.']],
      next: 'h0' },

    h0: { set: 'ofis', bolum: 'Bölüm 8 · Kapora', on: ['pinar'], soru: 'Orhan Bey’e ne diyorsun?', lines: [
      [N, 'Perşembe, on dokuz Kasım. Fırat Ödeme’nin yirminci katında genel müdür Orhan Bey’in odası. Duvarda çerçeveli bir golf sopası asılı.'],
      [N, 'Orhan Bey altmışlarında, bembeyaz saçlı, güneşte yanmış bir adam. Pınar Hanım köşede, not defteri dizinde.'],
      [N, '“Hakan’la Belek’te golf oynarız,” diyor Orhan Bey, sanki havadan sudan konuşuyormuş gibi. “Hakan iyi çocuktur. Biraz hırslı, o kadar.”'],
      [N, '“Seni de bana anlattı. Zor ama çalışkan dedi. Ben zor insanları severim.”', 'k5_ref_hakan'],
      [N, '“Şart değil tabii,” diye ekliyor. “Ama iki Aralık’ta o mesele kapansa, herkes için güzel olur.” Pınar Hanım not defterine bakıyor, bir şey yazmıyor.']],
      ipucu: 'Orhan Bey sana iş veriyor. Karşılığında ne istediğini açıkça söylemiyor.',
      choices: [
        { t: '“Davamın takvimini Hakan Bey’e göre ayarlamam Orhan Bey.”', to: 'h1', set: 'orhan_sert' },
        { t: '“Elimden geleni yaparım.”', to: 'h1', set: 'orhan_yumusak' }] },

    h1: { set: 'ofis', on: ['pinar'], soru: 'Pınar Hanım’a ne diyorsun?', lines: [
      [N, 'Orhan Bey bir an duraksıyor, sonra gülüyor. “Hakan seni anlatırken bunu söylememişti,” diyor.', 'orhan_sert'],
      [N, 'Orhan Bey memnun, elini omzuna koyuyor. “Güzel,” diyor. “Hakan’a selam söylerim.”', 'orhan_yumusak'],
      [N, 'Asansörde Pınar Hanım’la yalnız kalıyorsunuz. Kapılar kapanır kapanmaz kırmızı gözlüğünü çıkarıyor.'],
      ['pinar', 'O notu ben yazmadım. Orhan Bey yazdırdı. Teklifimiz şartsız; hukuken başka türlüsü olamaz zaten.'],
      ['pinar', 'İsterseniz bunu size yazılı olarak da gönderirim. Kendi adımla.']],
      ipucu: 'Bir sözü yazıya dökmek, sözü verenin ne kadar cesur olduğunu gösterir.',
      choices: [
        { t: '“Lütfen yazılı gönderin.”', to: 'h2', set: 'pinar_yazi' },
        { t: '“Teşekkür ederim. Size inanıyorum.”', to: 'h2', set: 'pinar_tesekkur' }] },

    h2: { set: 'sokak', soru: 'Fırat’ın teklifine ne diyorsun?', lines: [
      [N, 'Akşam Pınar Hanım’dan bir mail geliyor: “Teklifimiz, hukuki süreçlerinizden tamamen bağımsızdır.” Altında kendi imzası.', 'pinar_yazi'],
      [N, 'Fırat’ın binasından çıkıp Büyükdere’de yürüyorsun. Teklif telefonunda açık: başlangıç yedi Aralık, maaş Netra’dakinden biraz fazla.'],
      [N, 'Karşıda, eski beton plazanın altında Sıfırıncı Kat’ın ışığı yanıyor. Rıza Bey’in bir ay süresinin üçte biri geçti.', 'kafe_sure'],
      [N, 'Yusuf’a “ortak” dedin. Fırat’ı kabul edersen bunu yarım gün mü yapacaksın?', 'k5_ortak_evet'],
      [N, 'Deniz duvara “Fırat” yazmıştı. Sen söylemiştin.', 'secim_firat'],
      [N, 'Pınar Hanım cevabını pazartesiye kadar bekleyebileceğini yazmış. Ama sen cevabı şimdi biliyorsun gibi.']],
      ipucu: 'Fırat bir iş. Ama Orhan Bey de o işin içinde.',
      choices: [
        { t: 'Teklifi kabul et. Yedi Aralık’ta başlıyorsun.', set: 'k8_firat_kabul', adim: 'm8_hafta.firat',
          buyuk: 'Fırat’ı kabul ettin. Yedi Aralık’ta yeni bir turnikeden geçeceksin.', to: 'h2b' },
        { t: 'Teklifi reddet. Hakan Bey’in arkadaşının yanında çalışmayacaksın.', to: 'h2b', set: 'k8_firat_ret', guven: { yusuf: +1 }, adim: 'm8_hafta.firat',
          buyuk: 'Fırat’ı reddettin. Masaya işsiz oturacaksın.' }] },

    h2b: { set: 'ev', soru: 'Gönül Hanım’a ne diyorsun?', lines: [
      [N, 'Akşam telefonun çalıyor. Ekranda “Gönül Hanım” yazıyor: Deniz’in annesi. Seni ilk kez kendisi arıyor.'],
      [N, '“Deniz bana her şeyi anlattı,” diyor, emekli öğretmen sesiyle. “Ben kırk bin koydum o salona. Şimdi bir şey soracağım, dürüst cevap ver.”'],
      [N, '“Düğün olacak mı? Haziranda?”'],
      [N, 'Masanın üstünde salonun sözleşmesi duruyor. Tarih kırmızı kalemle daire içine alınmış.', 'k4_dugun_ayni'],
      [N, 'Salonun ertelenen tarihi için yeni sözleşme hâlâ imzasız. Deniz her akşam ona bakıp kaldırıyor.', 'k4_dugun_ertele'],
      [N, 'Küçültülen düğünün yeni listesi buzdolabının kapağında. Gönül Hanım’ın adının yanında bir soru işareti var; kaç kişi getireceği belli değil.', 'k4_dugun_kucuk']],
      ipucu: 'Deniz’in annesi bir söz istiyor. Verdiğin söz Deniz’e de ulaşacak.',
      choices: [
        { t: '“Olacak Gönül Hanım. Söz.”', to: 'h3', set: 'gonul_soz', guven: { deniz: +1 } },
        { t: '“Bilmiyorum. Önce bu işin bitmesi lazım.”', to: 'h3', set: 'gonul_durust' }] },

    h3: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Gönül Hanım bir süre susuyor. “Peki,” diyor. “Ben de bilmeden bekleyeyim o zaman.”', 'gonul_durust'],
      [N, 'Gönül Hanım “Bunu Deniz’e ben söylemeyeceğim,” diyor. “Sen söyleyeceksin.” Sesi biraz yumuşamış.', 'gonul_soz'],
      [N, 'Pazartesi sabahı bankadan bir mesaj geliyor: kıdem tazminatın hesabına yatmış. Rakam büyük, ama ömrünün altı yılı kadar büyük değil.'],
      [N, 'Sıfırıncı Kat’a girdiğinde içeride yeşil tişörtlü iki adam var. Biri metre çekiyor, öbürü tabletine bir şeyler yazıyor.'],
      [N, '“Bu tezgâh gider,” diyor metreli olan. “Şu saat de gider. Yedi dakika geri, atarız onu.”'],
      [N, 'Yusuf tezgâhın arkasında, elindeki bezi sıkıyor. Adamlar çıkınca sana dönüyor.'],
      ['yusuf', 'Zincircilermiş. Dayım ölçmelerine izin vermiş. Ben buna dayanamıyorum hocam.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Daha bitmedi.', y: 1, cevap: 'İnşallah.' }, { t: '(omzuna dokun)', y: 1 }, { t: 'Belki satmak iyidir.', y: -1, cevap: 'Siz de mi?' }] }],
      next: 'g8ara' },

    g8ara: { set: 'kafe', lines: [
      [N, 'Yusuf kasaya dönüyor. Sen dükkâna, zincircilerin baktığı gibi değil, Yusuf’un baktığı gibi bakmaya çalışıyorsun.'],
      [N, 'Neyin satılık olmadığını bulursan, kaporanın neye verildiğini de bilirsin.']],
      ipucu: 'Satılık olmayan şeyler genelde en küçük olanlardır.',
      oyun: { tur: 'ara', soru: 'Kafede neyin satılık olmadığını bul.', gerek: 2, hak: 4, noktalar: [
        { yer: 'raf', ad: 'Kavanoz rafı', t: 'Raftaki kavanozun üstünde “Askıda çay” yazıyor. İçinde kırk bir tane kâğıt fiş var. Parası olmayanın çayı.' },
        { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında takım elbise defteri. Nevzat Bey’in adının üstü çizili, yanına “İşe girdi!” yazılmış.' },
        { yer: 'tablo', ad: 'Küçük tablo', t: 'Duvardaki küçük çerçevenin içinde Deniz’in peçeteye çizdiği plan var. Yusuf çerçeveletmiş.' },
        { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menü tahtasında “Günün tatlısı: revani” yazıyor. Bu satılık.' },
        { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburenin ayağı sallanıyor. Zincirciler bunu da yazmış.' }] },
      choices: [
        { t: 'Satılık olmayanları buldun.', to: 'h3k', sonuc: 'tamam', set: 'g8_deger', adim: 'm8_hafta.kafe' },
        { t: 'Göremedin.', to: 'h3k', set: 'g8_deger_yok' }] },

    h3k: { set: 'kafe', on: ['kerem', 'yusuf'], soru: 'Kerem Sayın’a ne diyorsun?', lines: [
      [N, 'Salı öğleden sonra kapı açılıyor ve lacivert takım elbiseli genç bir adam giriyor. Av. Kerem Sayın. Masaya oturmadan önce sandalyenin tozunu peçeteyle siliyor.'],
      ['kerem', 'Merhaba. Burada olduğunuzu tahmin ettim. Avukatınız olmadan konuşmamamız gerekiyor, biliyorum. Ben sadece bir kahve içmeye geldim.'],
      ['kerem', 'Ama bir şey söyleyeyim: müvekkilim dört maaşa kadar çıkabilir. Bu rakamı Nermin Hanım’dan önce sizin duymanızı istedim.'],
      [N, 'Yusuf kahveyi getiriyor ve fincanın tabağına her zamanki gibi küçük bir kaktüs çikolatası koyuyor. Kerem Sayın çikolataya dokunmuyor.'],
      ['kerem', 'Rakamı duydunuz. Gerisi size kalmış.']],
      ipucu: 'Kerem Sayın Nermin Hanım’ı atlayarak sana geldi. Bunu kimin bileceği önemli.',
      choices: [
        { t: 'Telefonu çıkar, Nermin Hanım’ı ara ve hoparlöre al.', to: 'h3b', set: 'kerem_nermin' },
        { t: '“Kahveniz benden Kerem Bey. Rakamı da Nermin Hanım’a siz söyleyin.”', to: 'h3b', set: 'kerem_gonder' }] },

    h3b: { set: 'kafe', on: ['yusuf'], soru: 'Tezgâhta ne yapıyorsun?', lines: [
      [N, 'Nermin Hanım hoparlörden tek cümle söylüyor: “Kerem Bey, bu görüşmeyi tutanağa yazacağım.” Kerem Sayın kahvesini bitirmeden kalkıyor.', 'kerem_nermin'],
      [N, 'Kerem Sayın bir an ne diyeceğini bilemiyor. Sonra kalkıp kahvesini ödüyor; bahşiş bırakmıyor.', 'kerem_gonder'],
      [N, 'Akşamüstü kafe boşalınca Yusuf tezgâhın kapağını kaldırıp seni içeri çağırıyor. “Altı yıldır karşıda oturdun hocam. Bir de buradan bak.”'],
      [N, 'Tezgâhın arkasından kafe başka görünüyor: kapı, masalar, yedi dakika geri saat. Yusuf süt potunu eline veriyor.'],
      ['yusuf', 'Ya kahve yapmayı öğren ya kasaya bak. İkisini aynı anda yapan iflas eder, dayım öyle der.']],
      ipucu: 'Bir kafede iki iş vardır. Hangisini seçtiğin, Yusuf’a nasıl bir ortak olacağını söyler.',
      choices: [
        { t: 'Süt potunu al. Fincana bir kaktüs çizmeyi dene.', to: 'h4', set: 'barista_dene', guven: { yusuf: +1 } },
        { t: 'Kasanın raporunu aç. Saat saat satışlara bak.', to: 'h4', set: 'kasa_bak' }] },

    h4: { set: 'kafe', on: ['yusuf'], soru: 'Kaporayı veriyor musun?', lines: [
      [N, 'Üçüncü denemede fincanın üstünde kaktüse benzeyen bir şey çıkıyor. Yusuf fotoğrafını çekip duvara asıyor: “Ortağın ilk latte’si.”', 'barista_dene'],
      [N, 'Satış raporu sabah sekizle dokuz arasını gösteriyor: günün yarısı o bir saatte. Yusuf bunu hiç bilmiyormuş. “Sekizde iki kişi olmalıyız,” diyorsun.', 'kasa_bak'],
      ['yusuf', 'Dayım dün yine aradı. Bir hafta kaldı. Elli bin kapora olmazsa zincirciye verecek.'],
      [N, 'Kıdemin hesabında duruyor. Elli bini Rıza Bey’e yollarsan kafenin yarısına bir adım atmış olursun.'],
      [N, 'Ama salonun kalan yüz yirmi bini de aynı hesaptan çıkacaktı. Haziran on dört.', 'k4_dugun_ayni'],
      [N, 'Ertelediğiniz düğünün salonu kaporanın yarısını yaktı. Geri dönen otuz bin de bu hesapta.', 'k4_dugun_ertele'],
      [N, 'Kumbarada elli bin kalmıştı; o da düğüne. Elindeki tek para kıdem.', 'k2_kumbara_bozdur'],
      [N, 'Deniz’e sormadan bu parayı verirsen, bir daha sorulacak bir şey kalmaz.']],
      ipucu: 'Bu kapora bir kafeye gidiyor. Ama kimin parasından gittiği de önemli.',
      choices: [
        { t: 'Rıza Bey’e elli bini şimdi gönder.', to: 'h4b', set: 'k8_kapora_ver', guven: { yusuf: +2, deniz: -1 },
          buyuk: 'Kaporayı Deniz’e sormadan verdin. Sıfırıncı Kat’ın yarısı artık senin.' },
        { t: 'Deniz’i ara. “Birlikte karar verelim.”', to: 'h4b', set: 'k8_kapora_deniz', guven: { yusuf: +1, deniz: +1 }, if: 'deniz>=3',
          buyuk: 'Kaporayı Deniz’le birlikte verdiniz.' },
        { t: '“Yusuf, ben bu parayı veremem.”', to: 'h4b', set: 'k8_kapora_yok', guven: { yusuf: -1 },
          buyuk: 'Kaporayı vermedin. Rıza Bey’in süresi doluyor.' }] },

    h4b: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Havale onaylanınca Yusuf önlüğünü çıkarıp sana uzatıyor. “Bunu tak,” diyor. “Bugün tezgâh senin.”', 'k8_kapora_ver'],
      [N, 'Deniz telefonda bir süre susuyor. Sonra “Duvarın planı hazır zaten,” diyor. “Gönder.” Yusuf sevinçten bir bardak kırıyor.', 'k8_kapora_deniz'],
      [N, 'Yusuf başını sallıyor. “Anlıyorum hocam,” diyor ve bir müşteriye dönüyor. Seninle göz göze gelmiyor.', 'k8_kapora_yok'],
      [N, 'Öğleden sonra kapı açılıyor ve Sarp giriyor. Bu kez kravatı boynunda.'],
      ['sarp', 'Hakan Bey pazartesi gece için on iki latte istedi. Saat on bir. Kafeyi ben önerdim. Bilerek.', 'k6_sarp_affet'],
      ['sarp', 'Gelmek istersen bir sebebin olsun diye. Yirmi üçüncü kata giriş saat on ile on iki arası açık.', 'k6_sarp_affet'],
      [N, 'Sarp siparişi Yusuf’a veriyor ve sana bakmadan çıkıyor. Yusuf siparişi okuyor: “On iki latte, pazartesi 23.00, Netra, 23. kat. Hakan Bey’inki duble, sütü az.”', 'k6_sarp_mesafe'],
      [N, 'Pazartesi gece. Kasım kapanışı. On iki latte, yirmi üçüncü kata.']],
      next: 'g8sohbet' },

    g8sohbet: { set: 'iskele', mood: 'yagmur', lines: [
      [N, 'Cumartesi akşamı vapurdasın. Deniz Kadıköy’de seni bekliyor; dışarıda yağmur başlamış.']],
      ipucu: 'Deniz yazarken sinirli. Ama ilk sorusu yine de seni soruyor.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor.', akis: [
        ['deniz', 'şemsiye aldın mı'],
        { secenek: [
          { t: 'Almadım.', y: 0, cevap: [['deniz', 'tabii almadın']] },
          { t: 'Sen benim şemsiyemsin.', y: 1, cevap: [['deniz', 'bu çok kötüydü. ama güldüm']] }] },
        ['deniz', 'bu hafta hiç konuşmadık. kafe, fırat, kapora. ben hep sonradan öğreniyorum'],
        { secenek: [
          { t: 'Haklısın. Özür dilerim.', y: 1, cevap: [['deniz', 'iskeledeyim. gel']] },
          { t: 'Sen de Bodrum’u sonradan söyledin.', y: -1, cevap: [['deniz', 'ben sana sordum ama']] }] }] },
      choices: [
        { t: 'Deniz yumuşadı.', to: 'h5', sonuc: 'iyi', set: 'g8_deniz_yumusak', adim: 'm8_hafta.deniz' },
        { t: 'Deniz hâlâ kırgın.', to: 'h5', set: 'g8_deniz_sert' }] },

    h5: { set: 'iskele', mood: 'yagmur', on: ['deniz'], soru: 'Deniz’e ne yapıyorsun?', lines: [
      [N, 'Kadıköy iskelesinde yağmur yere çarpıp geri sekiyor. Deniz şemsiyesiz, saçları alnına yapışmış.'],
      ['deniz', 'Bodrum’u kabul ettim. Ocakta gidiyorum, nisanda dönüyorum. Sen git dedin, ben de dinledim.', 'deniz_bodrum_git'],
      ['deniz', 'Bodrum’a hayır dedim bugün. Patron şaşırdı. Ben de şaşırdım.', 'deniz_bodrum_kal'],
      [N, 'Deniz ıslak elleriyle yüzünü siliyor. Ağlıyor mu yağmur mu, anlamıyorsun.'],
      ['deniz', 'Ben senin yanındayım. Ama sen de benim yanımda ol. Bir şeye karar vermeden önce bana sor. Bu kadar.']],
      ipucu: 'Yağmurda verilen sözler genelde tutulur.',
      choices: [
        { t: 'Sarıl. “Söz. Bundan sonra her şeyi sana sorarak.”', to: 'h6', set: 'yagmur_saril', guven: { deniz: +1 } },
        { t: '“Ben de yoruldum Deniz. Bu hafta kimseye sormaya vaktim olmadı.”', to: 'h6', set: 'yagmur_ayri', guven: { deniz: -1 } }] },

    h6: { set: 'ev', mood: 'gece', on: ['eda'], soru: 'Eda’ya ne diyorsun?', lines: [
      [N, 'Pazar gecesi Eda elinde bir kutu pizza ve bir şişe şarapla kapında. Deniz ona bir bardak uzatıyor; Eda ilk yudumda yarısını içiyor.'],
      ['eda', 'Hakan beni Pınar Hanım’la konuşurken duymuş. Bu hafta iki kez masama geldi. Hiçbir şey demedi. Sadece baktı.', 'k5_ref_eda'],
      ['eda', 'Yarın gece kapanışta ben de oradayım. Onay ekranları finanstan geçiyor. Kimin onayladığını sistem yazıyor.'],
      ['eda', 'İstersen fotoğraflarını çekerim. Masanın altından, telefonla. Kimse fark etmez.'],
      [N, 'Eda bunu yaparsa ve biri fark ederse, Eda’nın işi biter. İki yıl sonra müdür yardımcılığı bekliyordu.']],
      ipucu: 'Eda’nın fotoğrafları seni güçlendirir. Ama bir gün kimin çektiği sorulur.',
      choices: [
        { t: '“Çek. Ama dikkat et.”', to: 'h6b', set: 'eda_kasim' },
        { t: '“Yapma Eda. Bu senin savaşın değil.”', to: 'h6b', set: 'eda_koru', guven: { eda: +1 } }] },

    h6b: { set: 'ev', mood: 'gece', on: ['eda'], lines: [
      ['eda', 'Dikkat ederim. Ben bordrocuyum, dikkat benim mesleğim.', 'eda_kasim'],
      ['eda', 'Benim savaşım değil mi? Altı yıldır aynı mutfakta kahve içiyoruz. Neyse. Sen bilirsin.', 'eda_koru'],
      [N, 'Eda çantasından katlanmış birkaç kâğıt çıkarıyor. “Bunlar yazıcıda kalmıştı geçen hafta,” diyor. “Üçüncü çeyreğin iptal listesi.”']],
      route: [['k7_mail_sil', 'h6d'], ['delil_iptal', 'h7'], ['', 'h6d']] },

    h6d: { set: 'ev', mood: 'gece', delil: 'iptal', lines: [
      [N, 'Kırk bir sözleşme, otuz sekiz iptal. Sildiğin ya da hiç almadığın liste, şimdi Eda’nın elinden masana geliyor.']],
      next: 'h7' },

    h7: { set: 'ev', mood: 'gece', lines: [
      [N, 'Eda gidince telefonun çalıyor. Baban. Annen hiç aramadan babanın araması hayatında ilk kez oluyor.'],
      [N, '“Sana bir şey anlatacağım,” diyor baban. “Ben dokuma fabrikasındayken ustabaşı bana ikinci kaliteyi birinci diye yazdırmak istedi. Yazmadım.”'],
      [N, '“Üç ay gece vardiyasına verdiler. Sonra ustabaşı gitti, ben kaldım.” Sustuktan sonra ekliyor: “Hadi.” Ve kapatıyor.'],
      [N, 'Gece yarısı Kerem Sayın’dan bir mail düşüyor. Konu: Nihai Teklif.'],
      [N, '“Müvekkilimiz dört brüt maaş ek ödeme, gizlilik ve karşılıklı ibra karşılığında ihtilafın iki Aralık’taki toplantıda imza ile sonlandırılmasını teklif etmektedir.”'],
      [N, '“Ayrıca müvekkilimizin çalışanlarına yönelik baskı girişimleriniz kayda geçirilmiştir.” Burcu Hanım konuşmuş.', 'k7_burcu_bask'],
      [N, '“İhtarnamede belirtilen belgelerin silinmiş olması, delil karartma girişimi olarak değerlendirilecektir.”', 'k7_mail_sil']],
      son: true, gelecek: 'Pazartesi gece Netra kasımı kapatıyor. On iki latte yirmi üçüncü kata çıkacak.' }
  }
};
