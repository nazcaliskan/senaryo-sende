import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 3: "Dört Dakikalık Sesli Mesaj"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Gece 02.14'te Hayriye Teyze'nin cebinden gruba düşen kayıt: Necati Bey ile Tuncay Bey, bodrumdaki dükkân.
// Sabah kayıt ne olacak; Baran'ın poğaçası; grup alev alır ya da alevlenmez; köşedeki kafede Necati Bey'in itirafı;
// avukat İpek; Gülşen'le kiralık ev turu; akşam Haldun'un "iki küçük daire" sırrı; gece tam metin taslak elde.
// Mekânlar: ev, apartman, kafe, sokak.
// Akış: c0 kayıt > c1 kapıda Baran > c2 grup > c3 kafede Necati > c4 İpek > c5 kiralık ev > c6 emlakçı > c7 Haldun
//   > c8 taslak geldi > c9 gece kapıda Baran > c10 son.
// Bayraklar:
//   kayit_sil / kayit_birak / kayit_indir         sesli mesaj
//   baran_cay / baran_kapi / baran_kayit          sabah kapıda Baran
//   grup_hesap / grup_bekle / grup_gizli          grupta ne yazdın (grup_gizli: Necati'siz yeni grup)
//   necati_soz / necati_ifsa / necati_yardim      kafede Necati Bey
//   taslak_necati / taslak_abla / taslak_baran    tam metni kimden istedin
//   kira_pazarlik / kira_vazgec / kira_paylas     emlakçıda
//   ev_bak_hayriye / ev_bak_gulsen / ev_bak_yok   kiralık ev turu dönüşü
//   haldun_dinle / haldun_gulsen / haldun_tuncay  Haldun'un "iki küçük daire"si
//   oku_kendin / ipek_gonder / hayriye_goster     taslak elinde
//   baran_yakin / baran_espri / baran_gonder      gece kapıda Baran

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Numune dairede VR gözlüğüyle Boğaz’a baktın. Duvar nemliydi.', 'vr_dene'],
    ['Hakan dairenin ölçüsünü aldı. Sen her rakamı yazdın.', 'hakan_olc'],
    ['Tuncay Bey’in ofisinde sözleşmenin yalnızca özetini aldın.', 'ozet_al'],
    ['Tuncay Bey’den tam metni istedin.', 'tam_iste'],
    ['Yedinci maddenin fotoğrafını gizlice çektin.', 'madde_foto'],
    ['Gece gruba dört dakikalık bir sesli mesaj düştü.']],
  gorevler: [
    { id: 'd3_mesaj', ad: 'Dört dakika', alt: 'Bir sesli mesaj bütün binayı uyandırdı. Kimin neyi bildiğini, kimin neyi sakladığını bul.',
      adimlar: [{ id: 'kafe', ad: 'Necati Bey’den önce kafeye var' }, { id: 'necati', ad: 'Necati Bey’den bir söz al' }, { id: 'haldun', ad: 'Haldun’u sonuna kadar dinle' }], gerek: 2,
      odul: { guven: { komsu: +1 }, not: 'Komşular sana daha çok güveniyor · sezon ipucu: yönetici dükkânı için ayrı bir kâğıt imzalamış.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g3soguk, kulaklıkta sesli mesaj), Baran kapıdayken süreli karar (c1),
    // Necati Bey'den önce kafe (g3ara).
    g3soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Gece iki yirmi. Bir kulaklık. Dört dakikalık bir sesli mesaj. Arkada bir televizyon, bir çay kaşığı, bir öksürük.'],
      [N, 'Sesler tanıdık. Biri “imzalar” diyor, biri “dükkân” diyor, biri gülüyor. Gülen sesi en iyi sen tanıyorsun.'],
      [N, 'Mesaj bitiyor. Ekranda bir yazı: “Nilüfer Apt. Kat Malikleri, 7 kişi dinledi.” Yedi. Bütün bina.'],
      [N, 'Bu kulaklığı çıkarmak için önce sabah altıda bir kapıyı çalıp çalmayacağına karar vermen gerekecek.']],
      next: 'c0' },

    g3ara: { set: 'kafe', lines: [
      [N, 'Necati Bey’den on dakika önce kafeye varıyorsun. Pencere kenarında onun her zamanki masası. Masada henüz kimse yok ama birinin dosyası var.']],
      ipucu: 'Bir yönetici dosyasını taburede unutur. Bir müteahhit kartvizitini rafta bırakır. Gerisi kahve.',
      oyun: { tur: 'ara', soru: 'Necati Bey gelmeden kafeye bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tabure', ad: 'Bar taburesi', t: 'Taburede bir dosya, köşesi açık. İlk sayfada büyük harfle: “PROTOKOL. Zemin kat dükkân.” Gerisi kapalı.' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Kavanozların arasında bir kartvizit: “Tuncer Yapı. Tuncay Bey.” Arkasında kurşun kalemle: “Necati’ye, dükkân için teşekkürler.”' },
          { yer: 'menu', ad: 'Menü tahtası', t: 'Menünün altında tebeşirle bir not: “Necati Bey’in hesabı Tuncay Bey’e.” Garson silmeyi unutmuş.' },
          { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Eski Feriköy fotoğrafı. Bostan, dut ağacı, iki katlı bir ev. Nilüfer Apartmanı’ndan önce. Herkesten önce.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarda bir priz. Şarjın yüzde on iki. Ama şimdi değil.' },
          { yer: 'tezgah', ad: 'Tezgâhın altı', bos: true, t: 'Tezgâhın altında bir kedi uyuyor. Gülşen’in olmayan kedisi bu olmalı. Her yerde.' }],
        sonucMetni: { tamam: 'Bir protokol, bir kartvizit, bir hesap. Kapı açılıyor. Necati Bey giriyor, dosyasına bakmadan sana bakıyor.', eksik: 'Necati Bey kapıda. Dosyasını alıp oturuyor. Bakacak vaktin bitti.' } },
      choices: [
        { t: 'Necati Bey’den önce kafeye vardın.', to: 'c3', sonuc: 'tamam', adim: 'd3_mesaj.kafe' },
        { t: 'Kafede kahveni beklerken oyalandın.', to: 'c3' }] },

    c0: { tel: { ad: 'Nilüfer Apt. Kat Malikleri', tur: 'grup' }, set: 'ev', mood: 'gece', bolum: 'Bölüm 3 · Dört Dakikalık Sesli Mesaj', on: [], lines: [
      [N, 'Gece 02.20. Kulaklık hâlâ kulağında. Kayıt bitti ama kafanda dönmeye devam ediyor: beş imza, bodrumdaki dükkân, kimse bilmeyecek.'],
      [N, 'Grupta dokuz kişi var. Hepsi uyuyor. Sabah yedide Necati Bey’in “Hayırlı Sabahlar” görseli gelmeden herkes bu kaydı açacak. Ya da açmayacak.'],
      [N, 'Necati Bey’in özel mesajı hâlâ ekranda: “Sabah konuşalım. Lütfen. Grupta değil.” Lütfen. Kırk yıllık yönetici, ilk kez lütfen diyor.'],
      [N, 'Seçeneklerin belli. Hayriye Teyze sabah altıda uyanır, Muhtar’a mama verir. Altıda kapısını çalarsın, telefonundan mesajı “herkesten sil” dedirtirsin. Kimse duymaz.'],
      [N, 'Ya da hiçbir şey yapmazsın. Mesaj orada kalır. Sabah dokuz kişi uyanır, dinler. Bina kendi kararını verir.'],
      [N, 'Ya da bir üçüncüsü: kaydı telefonuna indirirsin. Sonra ne olacağını sonra düşünürsün. Elinde bir koz olur.'],
      [N, 'Masanın üstünde Sözleşme Özeti duruyor. Yeşil tikler. Kayıttaki “kimse bilmeyecek” lafı o tiklerin üstüne bir gölge gibi düşüyor.', 'ozet_al'],
      [N, 'Telefonunda bulanık bir sayfa daha var: yedinci madde, brüt doksan beş. İki sır tek bir telefonda. Telefon ısınıyor; belki şarjdan, belki ondan.', 'madde_foto'],
      [N, 'Sabah Necati Bey’in tansiyonunu ölçmeyi teklif etmiştin. Kayıttaki sesi titriyordu. Oğlu icradaymış. Tansiyon aletini dolaptan çıkarıp masaya koyuyorsun, neden bilmeden.', 'tansiyon'],
      [N, 'Karşı kapının altından hâlâ ince bir ışık sızıyor. 6 numara. Tuncay Bey gitmedi mi? Yoksa ışığı açık mı unuttu? Bu saatte bir müteahhit ne unutur?'],
      [N, 'Telefonu bırakıp mutfağa gidiyorsun. Su içiyorsun. Geri dönüyorsun. Kayıt hâlâ orada, Hayriye Teyze’nin minik profil fotoğrafının yanında. Fotoğrafta Muhtar var, teyze yok.'],
      [N, 'Teyzenin hiçbir haberi yok. Seksen bir yaşında bir kadın, cebindeki telefonla bütün apartmanın en büyük sırrını kaydetmiş ve şu an horul horul uyuyor.'],
      [N, 'Annen olsa ne yapardı? Annen önce çay koyardı. Sonra Necati Bey’i arardı. Sonra herkese ayrı ayrı anlatırdı, her birine başka bir yerinden. Annenin yöntemi buydu: sır değil, sıra.'],
      [N, 'Pencereden vinç görünüyor. Kırmızı ışık yanıp sönüyor. Horoz uyumuyor. Senin de uykun yok. Ama bir karar var önünde.']],
      ipucu: 'Bu kayıt sabaha kadar bir sırdır, sabahtan sonra bir olay. Ne yaptığın, Necati Bey’in seninle nasıl konuşacağını belirler.',
      choices: [
        { t: 'Sabah altıda teyzenin kapısını çal, mesajı birlikte silin', to: 'c1', set: 'kayit_sil', toast: 'Silindi. Mesajın yerinde gri bir yazı kaldı.' },
        { t: 'Dokunma. Bina uyansın, kendi duysun', to: 'c1', set: 'kayit_birak', guven: { komsu: 1 }, toast: 'Telefonu ters çevirdin. Kayıt orada.' },
        { t: 'Kaydı telefonuna indir; sonra ne olacağına bakarsın', to: 'c1', set: 'kayit_indir', toast: 'Ses dosyası galerinde. Adı: AUD-0214.' }] },

    c1: { sure: 10, set: 'apartman', mood: 'safak', on: ['hayriye', 'baran'], lines: [
      [N, 'Altı. Teyzenin kapısını çalıyorsun. Muhtar önce çıkıyor, sonra teyze. Telefonu ona uzatıyorsun, “Sil” diyorsun. Teyze bakıyor: “Ne kaydetmişim ben?”', 'kayit_sil'],
      [N, 'Teyzenin parmakları telefonda yavaş. “Herkesten sil.” Bir kere yanlış basıyor, “Benden sil” çıkıyor. Bir daha. Sonunda gri yazı: Bu mesaj silindi.', 'kayit_sil'],
      ['hayriye', 'Ne vardı içinde? Necati mi? Tuncay mı? Söyleme. Söyleme, ben bilirim. Bu merdiven her şeyi kaydeder zaten.', 'kayit_sil'],
      [N, 'Dokunmuyorsun. Altıda uyanıyorsun ama telefona bakmıyorsun. Çay koyuyorsun. Mutfaktan aşağıya, teyzenin kapısına bakıyorsun. Teyzenin kapısı her sabahki gibi aralık.', 'kayit_birak'],
      [N, 'Ses dosyası galerinde, Kore dizisi ekran görüntülerinin arasında. AUD-0214. Bir dosya adı bu kadar ağır olmamalı. Altıda teyzeye inip hiçbir şey söylemeden bir günaydın diyorsun.', 'kayit_indir'],
      [N, 'Altıyı yirmi geçe. Merdiven. Yukarıdan değil, aşağıdan ayak sesi. Baran vardiyadan dönüyor. Elinde poşet.'],
      [N, 'Dün gece “Bas zile” demiştin. Ayak sesleri senin kapının önünde duruyor. Bir saniye. İki saniye. Zil çalıyor. Kısa, utangaç bir zil.', 'baran_flort'],
      [N, 'Kapıyı açıyorsun. Baran kapıda; saçında un, elinde poşet, yüzünde “gerçekten bastım” şaşkınlığı. Arkasında, alt kattan, Hayriye Teyze kapısını aralamış, bakıyor.', 'baran_flort'],
      [N, 'Ayak sesleri senin kapının önünde duruyor. Zil çalmıyor. Bir hışırtı: poşet kapı koluna asılıyor. Sonra ayak sesleri yukarı çıkmaya başlıyor. Kapıyı açıyorsun.', '!baran_flort'],
      [N, 'Baran iki basamak yukarıda donuyor. Yakalanmış. Elinde boş poşetin sapı, kapı kolunda dolu poşet. Gülüyor: “Zile basmadım. Bak, basmadım.”', '!baran_flort'],
      ['baran', 'Bugün açmalı var. Ustanın annesi yapmış, zeytinli. Bir tane fazla vardı. Yani iki tane fazla vardı. Birini teyzeye bıraktım.'],
      [N, 'Baran’ın gözü telefonunda. Dün gece onun da telefonuna bildirim düştü mü? Kiracılar grupta yok. Baran grupta yok. Baran hiçbir şey bilmiyor.', 'kayit_birak'],
      [N, 'Dün sabah poğaçayı almamıştın. Bugün Baran sana poşeti uzatırken bir adım geride duruyor. Reddedilmeye hazır bir uzaklık.', 'pogaca_ret'],
      [N, 'Merdivende un kokusu. Annenin evinin kapısında, sabahın altısında, gece hamurcusu bir adam. Bu binada her şey yanlış saatte oluyor ama doğru oluyor.'],
      [N, 'Baran’ın göz altları her sabahkinden koyu. Pastanede bu gece düğün siparişi varmış, dört kat pasta. “Dört kat” diyor, “sizin bina gibi. Ama asansörsüz. Merdivenden taşıdık.”'],
      [N, 'Poşetten zeytin ve sıcak hamur kokusu geliyor. Mutfaktaki çaydanlık tam o an ötmeye başlıyor. Zamanlama o kadar iyi ki ikiniz de gülüyorsunuz.'],
      [N, 'Teyze aşağıdan sesleniyor: “Çocuk yorgun, bırak gitsin yatsın!” Sonra kapısını kapatıyor. Aralık bırakarak tabii.']],
      ipucu: 'Baran sabah altıda kapında. İçeri buyur edersen bir şey başlar; söylediğin şey ise başka bir şeyi başlatır.',
      choices: [
        { t: '“Gel, çay demli. Açmalıyı birlikte yiyelim.”', to: 'c2', set: 'baran_cay', guven: { baran: 1 }, toast: 'Baran ayakkabılarını çıkardı. Çorabının biri delik.' },
        { t: 'Poşeti al, gülümse, kapıyı kapat', to: 'c2', set: 'baran_kapi', varsayilan: true, toast: 'Kapının arkasında bir süre ayak sesi duymadın. Sonra duydun.' },
        { t: '“Baran, gece gruba bir kayıt düştü. Babacığın da var içinde. Yani Tuncay Bey.”', to: 'c2', set: 'baran_kayit', guven: { baran: -1 }, toast: '“Babacığın” dedin. Neden öyle dedin?' }] },

    c2: { tel: { ad: 'Nilüfer Apt. Kat Malikleri', tur: 'grup' }, set: 'ev', mood: 'ev', on: ['baran?baran_cay'], lines: [
      [N, 'Baran mutfakta, annenin sandalyesinde. Çayı iki eliyle tutuyor. Gözü takvimde; bütün o doğum günleri. “Annen herkesi yazmış” diyor. “Beni yazmamış.” Gelmeden gitti, demiyorsun.', 'baran_cay'],
      [N, 'Baran çorabındaki deliği fark edip ayağını sandalyenin altına çekiyor. Gülüyorsun. O da gülüyor. Annenin mutfağında sabah yedide biri gülüyor; on dört ay sonra ilk kez.', 'baran_cay'],
      [N, 'Kapıyı kapatıyorsun. Kapının arkasında bir süre duruyorsun. Baran da duruyor; ayak sesi gelmiyor. Sonra geliyor. Yukarı, yavaş.', 'baran_kapi'],
      [N, '“Babacığın” diyorsun. Ağzından öyle çıkıyor. Baran donuyor. “Ne dedin?” diye soruyor, sesi buz. “Tuncay Bey” diyorsun. “Yani…” Baran poşeti bırakıp yukarı çıkıyor. Hiçbir şey söylemeden.', 'baran_kayit'],
      [N, 'Neden öyle dedin? Ofisteki fotoğraf. Baretli çocuk. Kafanda iki şey birleşmiş, ağzından çıkmış. Yanlış mı? Baran’ın yüzü yanlış olmadığını söylüyordu.', 'baran_kayit'],
      [N, 'Saat yedi. Grup.'],
      [N, 'Grup sessiz. Necati Bey’in “Hayırlı Sabahlar” görseli düşüyor: bir fincan kahve, bir gül, bir yazı: “Yeni gün, yeni umut.” Altında kimse bir şey yazmıyor. Kimse bir şey duymadı.', 'kayit_sil'],
      [N, 'Ama Gülşen sana özelden yazıyor: “Gece bi kayıt vardı teyzeden, açamadan silindi. Ne vardı? Sen biliyosun bence.” Gülşen kuaför. Kuaförden sır kaçmaz.', 'kayit_sil'],
      [N, 'Grup patlıyor. Yediyi beş geçe Gülşen dinlemiş: “NE DÜKKANI????” Dört soru işareti. Gülşen’in soru işareti sayısı, öfkesinin ölçüsü.', '!kayit_sil'],
      [N, 'Doğan Bey Antalya’dan: “NE OLUYOR ARKADAŞLAR SESLER ÇOK KÖTÜ GELİYOR NECATİ DÜKKAN DİYOR GALİBA.” Doğan Bey tüm mesajı tek nefeste yazmış.', '!kayit_sil'],
      [N, 'Haldun: “Necati Abi bir açıklama yapsın.” Bir dakika sonra Haldun: “Lütfen.” Haldun lütfen diyorsa iş ciddi.', '!kayit_sil'],
      [N, 'Ablan Ankara’dan: “Bu kayıt hukuken delil olmaz bu arada. Ama ahlaken olur.” Ablan her şeyi iki sütuna ayırır.', '!kayit_sil'],
      [N, 'Necati Bey yazmıyor. Çevrimiçi. Yazmıyor. Çevrimiçi. Yazmıyor.', '!kayit_sil'],
      [N, 'Kayıt senin galerinde de duruyor. Grupta olan herkesin elinde var artık; ama senin elindeki ayrı. Seninki bir dosya. Onlarınki bir kavga.', 'kayit_indir'],
      [N, 'Necati Bey’in parlak görseli yine de geliyor, dokuzu çeyrek geçe: “Sabır, her kapının anahtarıdır.” Gülşen altına bir anahtar emojisi ve bir kilit emojisi koyuyor.', '!kayit_sil'],
      [N, 'Gruba bakıyorsun. Toplantıda Tuncay Bey’in her sözünü kaydetmiştin. Şimdi bir de bu var. Bir telefonda iki kayıt: vaat ve pazarlık.', 'video_cek'],
      [N, 'Ekranın üstünden Baran’a bakıyorsun. Ekmeği dişliyor, bir yandan da takvimdeki doğum günlerini okuyor. Grup ekranında bir kavga büyüyor, mutfakta biri sakin sakin açmalı yiyor.', 'baran_cay'],
      [N, 'Hayriye Teyze gruba bir sesli mesaj daha atıyor, bu sefer bilerek. Kırk saniye. “Ne oldu? Herkes neden bağırıyor? Ben bir şey mi yaptım?” Kimse cevap vermiyor. Ne cevap verilir ki?', '!kayit_sil'],
      [N, 'Necati Bey hâlâ çevrimiçi. Özel mesajına cevap vermedin. Sabah konuşalım demişti. Sabah oldu.'],
      [N, 'Herkes seni bekliyor gibi. İlk toplantıda en çok soruyu sen sordun. Şimdi de bir şey yazmanı bekliyorlar.']],
      ipucu: 'Grup bir mahkeme gibi kuruldu. Sen hâkim olabilirsin, avukat olabilirsin ya da salonu boşaltıp yeni bir salon açabilirsin.',
      choices: [
        { t: 'Gruba yaz: “Necati Abi, bugün akşam herkesin önünde açıklama bekliyoruz.”', to: 'g3ara', set: 'grup_hesap', guven: { komsu: 1 }, toast: 'Gülşen: “İŞTE BU.” Haldun: “+1.”' },
        { t: 'Gruba yaz: “Kimse kimseyi asmasın. Önce Necati Abi’yi dinleyelim.”', to: 'g3ara', set: 'grup_bekle', toast: 'Necati Bey: “Teşekkür ederim 5 numara.” Gülşen sustu.' },
        { t: 'Necati Bey’siz yeni bir grup kur: “Gerçek Nilüfer”', to: 'g3ara', set: 'grup_gizli', guven: { komsu: 1 }, toast: 'Gülşen, Haldun ve teyze katıldı. Doğan Bey yanlışlıkla iki kez katıldı.' }] },

    c3: { set: 'kafe', mood: 'kafe', on: ['necati'], lines: [
      [N, 'Gülşen büyük harfle yazıyor. Haldun artı bir atıyor. Hayriye Teyze bir sesli mesaj daha atıyor, bu sefer bilerek: “Necati, akşam yedide salonuna geliyoruz. Çay koy.”', 'grup_hesap'],
      [N, 'Necati Bey sana teşekkür ediyor. Gülşen sana özelden yazıyor: “Sen de mi?” Bu soru bu hafta ikinci kez geliyor. Cevabı hâlâ bilmiyorsun.', 'grup_bekle'],
      [N, 'Yeni grup kuruluyor. Adı: Gerçek Nilüfer. Gülşen grup fotoğrafı yapıyor: Muhtar. Doğan Bey katılıyor ve ilk mesajı: “BU HANGİ GRUP ARKADAŞLAR.”', 'grup_gizli'],
      [N, 'Saat on. Köşedeki kafe. Necati Bey’in seçtiği yer: ne apartmana yakın ne uzak. Bir tavla masası, iki çay, bir de hiç açılmamış bir dosya.'],
      [N, 'Necati Bey kravatsız. İlk kez. Boynu çıplak, gömleğin üst düğmesi açık. Yetmiş dört yaşında bir adam ilk kez savunmasız görünüyor.'],
      ['necati', 'Oğlum Serkan. Bir lokanta açtı Ataşehir’de. Kapandı. Kefil oldum. Bilmeden. Bilerek de olsa olurdum. Oğlum o.'],
      [N, 'Necati Bey çay kaşığını bardağın kenarına vuruyor. Tık, tık. Annen de böyle yapardı. Bu kasabada herkes annenin bir hareketini yapıyor sanki.'],
      ['necati', 'Bankanın icrası geldi. Evime haciz gelir. Kırk yıllık evime. Eşimin öldüğü eve. Tuncay dedi ki, dükkân olursa kira gelir, borç kapanır.'],
      ['necati', 'Ben kimseyi kandırmadım. Sadece söylemedim. Bunlar ayrı şeyler. Değil mi? Ayrı şeyler değil mi?'],
      [N, 'Ayrı şeyler değil mi diye soruyor ve sana bakıyor. Gerçekten bilmiyor. Yetmiş dört yıl yaşamış, emekli banka şefi, bunu bilmiyor.'],
      [N, 'Dosyayı açıyor. İçinde bir sayfa. Ek Protokol. Tuncer Yapı ve Necati Abacı. Yeni binanın zemin katındaki dükkân, “yönetim ve koordinasyon hizmetleri karşılığı.”'],
      ['necati', 'Bunu kimse görmedi. Sen gör. Annen olsa görürdü. Ona her şeyi gösterirdim. Faturaları bile.'],
      [N, 'Bakkal Şükrü kafenin önünden geçiyor, camdan Necati Bey’i görüp başını sallıyor. Necati Bey de sallıyor. Mahalle her şeyi biliyor ama yüzüne vurmuyor.'],
      [N, 'Necati Bey gözlüklerini çıkarıp siliyor. Gözlükler temiz. Silmeye devam ediyor.'],
      [N, 'Kafenin sahibi Necati Bey’e “Her zamankinden mi abi?” diye soruyor. Necati Bey başını sallıyor. Her zamanki: açık çay, iki şeker, bir de su. Yönetim defterindeki gibi düzenli.'],
      [N, 'Necati Bey sana bakmadan konuşuyor. Gözü tavla masasında. Zarlar orada duruyor, bir altı bir bir. Kötü bir atış.'],
      ['necati', 'Sen o kaydı dinledin. Biliyorum. İki mavi tik. Gece ikide ikimiz uyanıktık. Ben uyuyamıyorum zaten, aylardır.'],
      ['necati', 'Annenle her ayın on beşinde tansiyonumu ölçerdik. Bir keresinde bana dedi ki, Necati, senin tansiyonun para görünce çıkıyor. Gülmüştüm. Haklıymış.'],
      ['necati', 'Bir hafta. Sadece bir hafta sus. Ben toparlarım. Serkan’la konuşurum. Bir yol bulurum.']],
      ipucu: 'Yönetici ilk kez yalvarıyor. Susarsan ona zaman verirsin; konuşursan apartmana. İkisi de bir bedel.',
      choices: [
        { t: '“Bir hafta. Ama sonra herkese sen anlatacaksın.” Söz ver', to: 'c4', set: 'necati_soz', adim: 'd3_mesaj.necati', delil: 'protokol', toast: 'Necati Bey protokolün fotoğrafını çekmene izin verdi.' },
        { t: '“Bu protokol bu akşam gruba gidiyor abi. Kusura bakma.”', to: 'c4', set: 'necati_ifsa', delil: 'protokol', guven: { komsu: 1 }, toast: 'Necati Bey dosyayı kapattı. Kapatamadı. Elin dosyanın üstündeydi.' },
        { t: '“Oğlunun borcu için başka yol bakalım. Bir avukat arkadaşım var.”', to: 'c4', set: 'necati_yardim', delil: 'protokol', guven: { komsu: 1 }, toast: 'Necati Bey gözlüklerini bıraktı. Sana baktı. Uzun uzun.' }] },

    c4: { set: 'kafe', mood: 'kafe', on: ['ipek'], lines: [
      [N, '“Bir hafta” diyorsun. Necati Bey elini uzatıyor. Sıkıyorsun. Eli soğuk, nemli. Bir sözleşme imzalamış gibi. Belki de imzaladı.', 'necati_soz'],
      [N, '“Bu akşam” diyorsun. Necati Bey dosyayı kapatmaya çalışıyor ama elin üstünde. “Fotoğrafını çekiyorum abi” diyorsun. Çekiyorsun. Necati Bey bakmıyor. Kalkıyor. Çayının parasını bırakıp çıkıyor.', 'necati_ifsa'],
      [N, '“Başka bir yol bakalım” diyorsun. Necati Bey gözlüklerini masaya koyuyor ve uzun uzun bakıyor. “Annen de böyle derdi” diyor. “Başka bir yol. Hep bir yol bulurdu.”', 'necati_yardim'],
      [N, 'Necati Bey gidiyor. Masada yalnızsın. Telefonunu açıp İpek’i arıyorsun. Lise arkadaşın. Avukat. Son mesajınız iki yıl önce bir doğum günü kutlaması.'],
      [N, 'İpek üçüncü çalışta açıyor. Ağzı dolu. “Simit yiyorum, konuş.” İki yıl geçmemiş gibi. İpek için zaman, dava dosyası gibidir: açarsın, kaldığın yerden devam edersin.'],
      [N, 'Yarım saat sonra kafede. Siyah ceket, kırmızı ruj, elinde simit. Şişli’de küçük bir büro açmış, kentsel dönüşüm davalarına bakıyor. “Altın madeni” diyor. “Herkes okumadan imzalıyor.”'],
      ['ipek', 'Okumadan imza atan, okuyana kira öder. Bunu kartvizitime yazdıracağım bir gün.'],
      [N, 'Ona anlatıyorsun. Toplantı, baklava, niyet kâğıdı, Necati Bey, dükkân. İpek dinlerken simitten susam topluyor; masada küçük bir susam tepesi büyüyor.'],
      [N, 'Ona özeti gösteriyorsun. İpek yeşil tiklere bakıp gülüyor. “Bu özet değil, broşür. Tam metin nerede?”', 'ozet_al'],
      [N, 'Ona bulanık yedinci maddeyi gösteriyorsun. İpek telefonu iki parmağıyla büyütüyor, kaşları yukarı kalkıyor. “Brüt doksan beş. Ortak alan dahil. Hmm. Tam metin lazım. Hepsi.”', 'madde_foto'],
      [N, 'Ona maili göstermek istiyorsun ama mail gelmedi. Tuncay Bey “avukatlar bitirince” demişti. İpek gülüyor: “Avukatlar hiç bitirmez. Bitirmiş gibi yapar.”', 'tam_iste'],
      ['ipek', 'Tam metni bul. Bütün sayfalarıyla. Eklerle. Eksik sayfa varsa o sayfa en önemlisidir. Kuraldır.'],
      [N, 'Tam metin nerede? Tuncay Bey’in ofisinde. Necati Bey’in dosyasında; çünkü yönetici her şeyi önce görür. Belki ablanın mailinde. Belki 6 numarada, gece ışığı sızan o odada.'],
      [N, 'İpek sana bakıyor, simiti bırakıyor. “Bu Necati Bey’in protokolü bir ek sözleşme. Ana sözleşmede yoksa, diğer maliklerden saklanmışsa, bu ciddi. Ama önce ana metin.”', 'necati_soz'],
      [N, 'İpek protokolün fotoğrafına bakıyor. Kaşlarını kaldırıyor: “Yönetim hizmetleri karşılığı dükkân. Hizmet ne? İmza toplamak. Bunu mahkemede güzel anlatırız.”', 'necati_ifsa'],
      [N, 'İpek “Oğlunun borcu için başka yol mu?” diye gülüyor. “Sen avukatlık yapmaya başlamışsın bile. Benim ücretimi yarı yarıya bölelim.” Sonra ciddileşiyor: “Yapılandırma olabilir. Bakarız.”', 'necati_yardim'],
      ['ipek', 'Bir de şunu bil. Üçte iki kuralı doğru. Ama imza vermeyenin payı hemen elinden alınmaz. Süreç var, teklif var, değerleme var. Necati Bey’in korkuttuğu kadar değil.'],
      [N, 'İpek’in telefonu üç kez çalıyor. Üçünde de “Kentsel dönüşüm müvekkili” diye kaydedilmiş biri. İpek gülüyor: “Bu şehirde herkes birbirinin müvekkili artık.”'],
      [N, 'Ve bir de Baran var. Babasının ofisini bilen, ama babasından kaçan biri. Eğer gerçekten babasıysa.']],
      ipucu: 'Tam metin üç yerde olabilir. Kimden istediğin, o kişiyle aranda bir borç ya da bir yara açar.',
      choices: [
        { t: 'Necati Bey’e yaz: “Abi, dosyandaki tam metni bir gece ödünç ver.”', to: 'c5', set: 'taslak_necati', guven: { komsu: 1 }, toast: 'Necati Bey: “Akşam kapına bırakırım.” Hemen yazdı.' },
        { t: 'Ablanı ara: “Tuncay Bey sana tam metni attı mı? At bana.”', to: 'c5', set: 'taslak_abla', guven: { tulay: 1 }, toast: 'Ablan: “Akşam bakarım. Hakan’ın mailine gelmiş olabilir.”' },
        { t: 'Baran’a yaz: “Ofise girebileceğin biri var mı? Sekreter Pınar mesela?”', to: 'c5', set: 'taslak_baran', guven: { baran: -1 }, toast: 'Baran’ın mesajı iki saat görülmedi. Sonra: “Bakarım.”' }] },

    c5: { set: 'sokak', mood: 'sokak', on: ['gulsen'], lines: [
      [N, 'İpek gidiyor; masada susam tepesi kalıyor. Kapıda dönüp “Bir şey daha” diyor. “Kiralık ev bakmaya şimdiden başla. Yıkım tarihi gelince bütün mahalle aynı anda ev arar. Fiyatlar uçar.”'],
      [N, 'Öğleden sonra iki. Feriköy sokakları. Yanında Gülşen. Bugün saçı mor; morun anlamını bilmiyorsun ama bordodan iyi.'],
      [N, 'Gülşen dün gece senin kanepende uyudu. Bu sabah yorganı katlamış, üstüne bir not bırakmış: “Teşekkürler. Kanepen yamuk.” Gülşen teşekkürü bile eleştiriyle verir.', 'gulsen_misafir'],
      [N, 'Gülşen dün gece Hayriye Teyze’de kaldı. “Teyze sabah beşte okey açıyor” diyor. “Botlara bağırıyor. Ben de bağırdım. Terapi gibi.”', 'gulsen_hayriye'],
      [N, 'Gülşen salonunu öğlen kapatmış. “Kuaförü kapatırsan mahallede dedikodu durur” diyor. “Bugün dedikodu bize lazım değil. Ev lazım.”'],
      [N, 'Emlakçı ofisi köşede. Camda ilanlar: “Satılık 2+1, kentsel dönüşüme girmiş.” “Kiralık 1+1, öğrenciye uygun değil.” “Kiralık 3+1, evcil hayvan yok, sigara yok, çocuk yok.”'],
      [N, 'Gülşen ilana bakıyor: “Çocuk yok, hayvan yok, sigara yok. İnsan da yok bence. Bu ev boş durmak istiyor.”'],
      [N, 'Emlakçı içeride: Murat Bey. Altın yüzük, iki telefon, ikisi de çalıyor. Birini açıyor: “Abi o daire gitti, bugün üç kişi geldi.” Kapatıyor. Sana dönüyor.'],
      ['gulsen', 'Murat, 3+1 bir şey lazım. Bu mahallede. Uygun.'],
      [N, 'Murat Bey gülüyor. Gülüşü uzun. Sonra bir dosya açıyor. Fotoğraflar. Bir daire, Kurtuluş, rutubetli. Kira: Tuncay Bey’in verdiği kira yardımının iki katı.'],
      [N, 'Bir başkası. Bomonti, yeni bina, havuzlu. Kira: kira yardımının üç katı. Murat Bey “Bu güzel” diyor. Güzel. Senin aylık kazancının neredeyse tamamı.'],
      [N, 'Bir başkası. Okmeydanı. Uygun. Ama ev sahibi “Kentsel dönüşümden gelene vermem, işleri uzar, çıkmazlar” demiş. Bu da bir kural. Yazılı değil, ama her yerde.'],
      [N, 'Gülşen sandalyede kayıyor. “Bunlar uçuk” diyor. Murat Bey omuz silkiyor: “Abla, sizin bina yıkılınca, yan sokak da yıkılacak, üst sokak da. Herkes aynı anda ev arayacak. Bu fiyatlar bugünkü. Yarın daha çok.”'],
      [N, 'Murat Bey’in masasında bir hesap makinesi ve bir tespih. İkisi de sürekli kullanılıyor. Hesap makinesi fiyat için, tespih sabır için. Hangisi kime ait, belli değil.'],
      ['gulsen', 'Murat, sen bana geçen sene saç boyası borcunu ödemedin. Hatırlatayım dedim. Bir indirim yaparsın belki.'],
      [N, 'Murat Bey öksürüyor. Telefonlardan biri yine çalıyor. Açıyor: “Abi, Nilüfer Apartmanı’ndan mı? Evet, burada iki tanesi. Evet. Peki.” Kapatıyor. Kimdi, söylemiyor.'],
      [N, 'Gülşen yürürken mor saçını tokayla topluyor, sonra bozuyor, sonra yine topluyor. Gergin olduğunda saçıyla konuşur. Bugün saçı epey konuştu.'],
      [N, 'İpek’in sözü kafanda: fiyatlar uçar. İpek bunu iki saat önce söyledi. İki saat içinde haklı çıktı.']],
      ipucu: 'Kira yardımı bir yerde bitiyor, kira bir yerde başlıyor. Arayı nasıl kapattığın, kimle aynı çatıyı paylaşacağını belirler.',
      choices: [
        { t: 'Pazarlık et: “Kentsel dönüşüm mağduruyuz Murat Bey. Bir indirim.”', to: 'c6', set: 'kira_pazarlik', toast: 'Murat Bey: “Herkes mağdur abla. Herkes.”' },
        { t: '“Kalkalım Gülşen Abla. Bu fiyatlarla bakmayalım bile.”', to: 'c6', set: 'kira_vazgec', toast: 'Gülşen kapıda dönüp Murat Bey’e bir bakış attı. Ödenmeyen bir fatura gibi.' },
        { t: '“Gülşen Abla, bir 3+1’i birlikte tutsak? Yarı yarıya.”', to: 'c6', set: 'kira_paylas', guven: { komsu: 1 }, toast: 'Gülşen bir saniye sustu. Sonra “Kanepe benim” dedi.' }] },

    c6: { set: 'sokak', mood: 'sokak', on: ['gulsen'], lines: [
      [N, 'Pazarlık ediyorsun. Murat Bey dinliyor, başını sallıyor, sonra telefonu açıyor: “Abi o Kurtuluş’takini beşe ver, burada biri pazarlık yapıyor.” Fiyat düşmedi. Yükseldi.', 'kira_pazarlik'],
      [N, 'Kalkıyorsunuz. Kapıda Gülşen dönüp Murat Bey’e “Saçların dökülüyor, haberin olsun” diyor. Murat Bey eliyle tepesini yokluyor. İntikam kuaför usulü.', 'kira_vazgec'],
      [N, '“Birlikte tutalım” diyorsun. Gülşen bir saniye susuyor. Sonra “Kanepe benim” diyor. Sonra “Haldun gelmez ama” diyor. Sonra “Neden gelsin ki zaten” diyor. Üç cümlede üç ruh hâli.', 'kira_paylas'],
      [N, 'Sokakta yürüyorsunuz. Feriköy’ün dar yokuşları. Her sokakta en az bir bina iskele içinde. Yeşil file, toz, “Burada inşaat var, dikkat” levhası.'],
      [N, 'Bir apartmanın önünde yaşlı bir adam oturuyor; taburesinde, Hayriye Teyze gibi. Arkasındaki bina yıkılmış, sadece kapı eşiği kalmış. Adam eşiğin önünde oturuyor.'],
      [N, 'Gülşen adamın önünde yavaşlıyor. “Bu Remzi Amca” diyor. “Yıllardır saçını keserim. Binası yıkıldı, oğlunun yanına gitti. Her gün geliyor, eşikte oturuyor.”'],
      [N, 'Remzi Amca Gülşen’i görüp el sallıyor. Gülşen el sallıyor. Kimse bir şey demiyor. Gülşen’in gözleri doluyor. Mor saç ile dolu göz yan yana tuhaf duruyor.'],
      ['gulsen', 'Sana bir şey söyleyeyim mi? Ben bu binadan korkmuyorum. Yıkılmasından da korkmuyorum. Ben ondan sonrasından korkuyorum. Haldun’la ne olacağız.'],
      ['gulsen', 'Yeni dairede bir oda mı, iki oda mı… Tuncay bize bir şey teklif etti. Haldun’a. Bana değil. Haldun bilir. Sor ona.'],
      [N, 'Gülşen bunu söylüyor ve hemen konu değiştiriyor: “Şu kadının saçına bak, kim boyamış bunu?” Gülşen acıyı hep başkasının saçına yönlendirir.'],
      [N, 'Eve dönerken bir sokak arası. Bir daire daha: kapıda “Kiralık. Sahibinden.” Gülşen numarayı arıyor. Kadın soruyor: “Kentsel dönüşümden mi? Kaç yıl kalacaksınız?” Gülşen telefonu kapatıyor.'],
      [N, 'Bir köşede bir inşaat işçisi oturmuş, öğle yemeği yiyor. Ekmek arası domates. Arkasındaki levhada şirketin adı: Tuncer Yapı. Adam sana gülümsüyor, sen de ona. İkiniz de neyin parçası olduğunuzu bilmiyorsunuz.'],
      [N, 'Gülşen bir apartman kapısının önünde duruyor, kapı ziline bakıyor. Bütün isimler yeni. “Burada eskiden Saadet Hanım otururdu” diyor. “Şimdi hepsi kısa isim. Ece, Can, Ada. Yeni binalar kısa isim sever.”'],
      [N, 'Feriköy mezarlığının duvarı boyunca yürüyorsunuz. Annen orada. Gülşen bunu biliyor. Duvarın yanında duruyor ve bir şey demeden bekliyor.']],
      ipucu: 'Eve dönüş yolunda bir durak var. Kiminle dönersen, akşam o kişinin derdi senin derdin olur.',
      choices: [
        { t: 'Mezarlığa uğra; Gülşen’e “Beş dakika” de', to: 'c7', set: 'ev_bak_yok', guven: { komsu: 1 }, toast: 'Gülşen dışarıda bekledi. Beş dakika. Sonra on.' },
        { t: '“Hayriye Teyze’yi düşündün mü? O nereye taşınacak?”', to: 'c7', set: 'ev_bak_hayriye', toast: 'Gülşen durdu. “Hiç düşünmedim” dedi. “Kimse düşünmedi.”' },
        { t: '“Haldun Abi’yle konuşayım mı? Akşam.”', to: 'c7', set: 'ev_bak_gulsen', guven: { komsu: 1 }, toast: 'Gülşen: “Konuş. Ama ben yokum orada.”' }] },

    c7: { set: 'apartman', mood: 'apartman', on: ['haldun'], lines: [
      [N, 'Mezarlıktasın. Annenin taşı sade. Ablan seçmişti, sen itiraz etmemiştin. Taşın dibine biri bir saksı koymuş; sardunya. Kim koymuş? Belki Hayriye Teyze. Belki Necati Bey.', 'ev_bak_yok'],
      [N, '“Anne” diyorsun, “bina yıkılıyor.” Dün gece mutfakta da söylemiştin. Burada daha kolay. Burada en azından birisi dinliyor gibi.', 'ev_bak_yok'],
      [N, 'Hayriye Teyze. Seksen bir yaşında. Kira yardımıyla hangi ev sahibi seksen bir yaşında bir kadına ev verir? Kedisiyle? Taburesiyle? Gülşen yürürken bunu düşünüyor; sen de.', 'ev_bak_hayriye'],
      [N, '“Konuş” diyor Gülşen. “Ama ben yokum orada.” Sonra ekliyor: “Ona söyle, balkon kapısını kilitlemesin. Gece çıkarsa üşür.”', 'ev_bak_gulsen'],
      [N, 'Akşam yedi. 4 numaranın kapısı. Haldun açıyor. Atlet değil bu sefer, gömlek giymiş. Taksiden yeni dönmüş, gözleri kırmızı, yorgun.'],
      [N, 'İçerisi dağınık. İki çay bardağı lavaboda. Biri yıkanmış, biri yıkanmamış. Haldun yalnız yaşamayı öğreniyor ve henüz yarıda.'],
      ['haldun', 'Gel. Otur. Ne sorcaksan sor. Gülşen gönderdi değil mi? Gönderdi. Belli.'],
      [N, 'Duvarda bir düğün fotoğrafı. Gülşen ile Haldun, 2004. Gülşen’in saçı o zaman sarıymış. Haldun’un bıyığı aynı. Bıyık yirmi iki yıla dayanmış.'],
      ['haldun', 'Biz boşandık. İki sene önce. Kimse bilmiyor. Bilmesin diye her akşam dokuzda kavga ettik. Normal görünsün diye.'],
      [N, 'Bir an anlamıyorsun. Her akşam dokuzda kavga. Normal görünsün diye. Bina iki yıldır bir boşanmayı evlilik sanıyormuş.'],
      ['haldun', 'Ev ikimizin. Yarı yarıya. Satamadık. Kimse alamadı, kimse çıkamadı. Ayrı odalarda yaşıyoruz. Sonra dokuzda kavga ediyoruz, onda barışmış gibi yapıyoruz.'],
      ['haldun', 'Tuncay dedi ki, yeni binada size bir 3+1 yerine iki tane 1+1 yapayım. Ayrı ayrı. İki tapu. Bu yüzden imzaladım. Gülşen bilmiyordu.'],
      [N, 'İki tane 1+1. Bir 3+1’den daha küçük toplam. Haldun’un bunu hesapladığı belli değil. Senin aklında Hakan’ın lazeri: metrekare konuşur.'],
      [N, 'Posta kutusundaki etiket. Gülşen Yılmaz. Şimdi anlaşılıyor. Etiket bir yıllık değil; bir boşanma kadar yaşlı.', 'cift_ara'],
      [N, 'Haldun gömleğinin kolunu sıvıyor, sonra indiriyor. Elleri bir yerde durmuyor. Taksicinin elleri direksiyon arar.'],
      ['haldun', 'Komşulara söyleme. Ayıp oluyor. Bu yaşta boşanmak ayıp. Kavga etmek ayıp değil ama. Ne tuhaf, değil mi?'],
      [N, 'Fotoğrafın altında, rafta, Gülşen’in eski fön makinelerinden biri duruyor. Bozuk. Haldun atmamış. “Tamir ederim diye” diyor. “İki senedir.”'],
      [N, 'Haldun bunu söylerken sesi kısılıyor. Taksici sesi, gün boyu müşteriyle konuşmaktan kısılmış bir ses. Ama şimdi başka bir şeyden kısılıyor.'],
      [N, 'Haldun balkon kapısına bakıyor. Kilitli değil.']],
      ipucu: 'Haldun bir sırrı yirmi iki yıllık bir fotoğrafın altında söyledi. Ne yaptığın, 4 numaranın yeni binada bir mi iki mi kapısı olacağını etkiler.',
      choices: [
        { t: 'Sadece dinle. Haldun’un bitirmesine izin ver', to: 'c8', set: 'haldun_dinle', adim: 'd3_mesaj.haldun', guven: { komsu: 1 }, toast: 'Haldun bir saat konuştu. Sonra çay koydu. İki bardak.' },
        { t: '“Bunu Gülşen’e sen söyle Haldun Abi. 1+1 işini. Bugün.”', to: 'c8', set: 'haldun_gulsen', toast: 'Haldun telefonu aldı. Bıraktı. Aldı.' },
        { t: '“İki 1+1 bir 3+1’den küçük abi. Tuncay seni kazıklıyor.”', to: 'c8', set: 'haldun_tuncay', guven: { komsu: 1 }, toast: 'Haldun hesap makinesini açtı. Uzun süre kapatmadı.' }] },

    c8: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Haldun konuşuyor. Düğünden, Gülşen’in ilk salonundan, bir de çocukları olmamasından. “Olmadı” diyor. “Sonra biz de olmadık.” Sonra çay koyuyor. İki bardak. Bir tanesi şekersiz.', 'haldun_dinle'],
      [N, 'Haldun telefonu alıp bırakıyor. Sonra mesaj yazıyor. Yazıp siliyor. Sonunda tek kelime gönderiyor: “Konuşalım.” Bir dakika sonra cevap: “Dokuzda mı?”', 'haldun_gulsen'],
      [N, 'Haldun hesap makinesini açıyor. İki kere elli beş. Bir kere yüz yirmi. Hesap makinesi kapanmıyor. Haldun “Ulan” diyor. Sadece “ulan.”', 'haldun_tuncay'],
      [N, 'Gece on. Kapına bir şey bırakılıyor. Ses yok, zil yok. Bir zarf. Kalın.'],
      [N, 'Necati Bey’in zarfı. İçinde tam metin. Kırk iki sayfa. Kapağında Necati Bey’in el yazısıyla tek satır: “Sabaha geri ver. Annen olsa okurdu.”', 'taslak_necati'],
      [N, 'Ablanın maili. Ek: Nilüfer_taslak_v4.pdf. Kırk iki sayfa. Mesaj: “Hakan’ın mailine gelmiş. Hakan bilmiyor attığımı. İyi geceler.”', 'taslak_abla'],
      [N, 'Kapıda bir zarf. Üstünde un. İçinde kırk iki sayfanın fotokopisi, renkli, köşesi Tuncer Yapı fotokopisinin damgalı. Bir not: “Pınar’a bir pasta borçluyum artık. B.”', 'taslak_baran'],
      [N, 'Kırk iki sayfa. Küçük punto. “İşbu sözleşme” ile başlıyor, “işbu sözleşme” ile devam ediyor. Bir hukuk metni, kendi kendine konuşan bir yaşlı adam gibi.'],
      [N, 'Madde bir: taraflar. Madde iki: konu. Madde yedi. Tamam, işte orada. Brüt doksan beş, ortak alan dahil. Ne demek bu? Senin dairen net doksan bir.'],
      [N, 'Hakan’ın lazeri. Doksan bir virgül iki. Kâğıdı cebinden çıkarıp sözleşmenin yanına koyuyorsun. Sayılar birbirine bakıyor.', 'hakan_olc'],
      [N, 'Madde on dört. Teslim. “Yapı ruhsatının alındığı tarihten itibaren otuz ay.” Ruhsat ne zaman alınacak? Yazmıyor. Hiçbir yerde.'],
      [N, 'Madde on beş. Kira yardımı. On sekiz ay. Sonra? Sonrası yok. Gecikme cezası? Arıyorsun. Kırk iki sayfa. Yok.'],
      [N, 'Sayfa yirmi üç eksik. Yirmi ikiden yirmi dörde atlıyor. İpek ne demişti? Eksik sayfa varsa o sayfa en önemlisidir.'],
      [N, 'Kırk iki sayfanın kenarında silik bir mavi damga: TASLAK. Damga her sayfada aynı yerde. Biri bu metni çok dikkatle hazırlamış, ama özensizce saklamış.'],
      [N, 'Madde dokuz: “Müteahhit, gerekli gördüğü hallerde proje üzerinde değişiklik yapabilir.” Gerekli gördüğü haller. Kim görecek? Kendisi.'],
      [N, 'Telefon titriyor. Gülşen’den, yeni gruptan: “Haldun dokuzda konuşalım dedi. Ne giyeyim.” Saat on. Dokuz geçti. Demek ki konuşmuşlar. Ya da konuşamamışlar.', 'haldun_gulsen'],
      [N, 'Masada annenin okuma gözlüğü. Takıyorsun. Sana büyük. Harfler bulanıklaşıyor. Çıkarıyorsun. Ama bir an, annenin gözünden okumuş gibi oluyorsun.']],
      ipucu: 'Kırk iki sayfa, bir eksik sayfa, bir gece. Kimin gözüyle okuduğun, yarın kimin elinde ne olacağını belirler.',
      choices: [
        { t: 'Sabaha kadar kendin oku; her maddeyi not et', to: 'c9', set: 'oku_kendin', toast: 'Saat üç. Yirmi madde. Kahve bitti.' },
        { t: 'Her sayfayı tarayıp hemen İpek’e gönder', to: 'c9', set: 'ipek_gonder', toast: 'İpek: “Aldım. Yatma.”' },
        { t: 'Aşağı in, Hayriye Teyze’ye göster; o da kat karşılığı yaşadı', to: 'c9', set: 'hayriye_goster', guven: { komsu: 1 }, toast: 'Teyze gözlüğünü taktı. “Cevat da böyle yazmıştı” dedi.' }] },

    c9: { set: 'ev', mood: 'gece', on: ['baran', 'hayriye?hayriye_goster'], lines: [
      [N, 'Okuyorsun. Not alıyorsun. Bir sayfaya “brüt?”, bir sayfaya “ruhsat ne zaman?”, bir sayfaya “ceza yok!” yazıyorsun. Üç ünlem. Gülşen’in soru işaretleri gibi.', 'oku_kendin'],
      [N, 'Tarayıp gönderiyorsun. Telefonun kamerası her sayfada titriyor. Kırk iki fotoğraf. İpek her on sayfada bir yazıyor: “Hmm.” “Hmm!” “HMM.”', 'ipek_gonder'],
      [N, 'Teyzenin salonu. Televizyon kapalı, Muhtar sehpanın üstünde. Teyze kalın gözlüğünü takmış, sayfaları teker teker çeviriyor. Parmağı yedinci maddede duruyor.', 'hayriye_goster'],
      ['hayriye', 'Cevat da böyle yazmıştı. Brüt, net, bilmem ne. Babam okumadı. Ben okudum, on dokuz yaşındaydım, bir şey anlamadım. Sonra anladım. Bir daire eksik gelince anladım.', 'hayriye_goster'],
      [N, 'Gece on bire on var. Kapın çalıyor. Bu sefer gerçek zil. Uzun. Kapıyı açıyorsun.'],
      [N, 'Baran. İşe gidiyor, bez çanta sırtında. Ama kapında. Elinde poşet yok bu sefer. Elinde bir şey yok. Sadece kendisi.'],
      ['baran', 'Işığın yanıyordu. Çalışıyorsun sandım. Sonra kâğıtları gördüm, camdan. Sözleşme mi o?'],
      [N, 'Sabah ona “babacığın” demiştin. Bütün gün tek mesaj atmadı. Şimdi kapında. Gözlerinde hâlâ sabahki buz, ama erimiş, su olmuş.', 'baran_kayit'],
      [N, 'Sabah annenin mutfağında çay içmiştiniz. Şimdi kapıdan içeri bakıyor; masayı, takvimi, kâğıtları. Sanki bir yere geri dönmek istiyormuş gibi.', 'baran_cay'],
      [N, 'Kapının eşiğinde duruyor. İçeri girmiyor. Bu binada eşik önemli; kim içeri girer, kim dışarıda kalır.'],
      ['baran', 'Yirmi üçüncü sayfa eksik, değil mi? Hep eksiktir. Orada genellikle cayma bedeli olur. Sen imzadan vazgeçersen ne ödersin, o yazar.'],
      [N, 'Nereden biliyor? Pastacı biri bunu nereden bilir? Baran senin yüzündeki soruyu okuyor ve gözlerini kaçırıyor.'],
      ['baran', 'Ben sana bir gün anlatacağım. Söz. Ama bugün işe geç kalıyorum. Sadece… o sayfayı bul. Bulmazsan imzalama.'],
      [N, 'Teyzenin parmakları sayfanın üstünde. Kâğıdı okşar gibi. “Benim babam da böyle bir kâğıda imza attı” diyor. “Mürekkebi parmağına bulaşmıştı. Bir hafta çıkmadı.”', 'hayriye_goster'],
      [N, 'Baran’ın kapıda durduğu her saniye, alt kattan Hayriye Teyze’nin kapısının aralığı biraz daha büyüyor. Teyzenin bu bina üzerindeki son bilgisi sizsiniz.'],
      [N, 'Baran’ın elleri bez çantanın sapında. Çantanın içinden bir önlüğün ucu görünüyor, unlu. Bu adam gece boyunca hamur yoğuracak, ama şu an aklı yirmi üçüncü sayfada.'],
      [N, 'Merdiven ışığı sönüyor. Otuz saniye doldu. Yine. İkiniz karanlıkta, kapının eşiğinde. Arkanda masada kırk iki sayfa, önünde bir adam.']],
      ipucu: 'Eşikte duran biri ya içeri girer ya gider. Senin bir cümlen bunu belirler.',
      choices: [
        { t: 'Elini tut: “Geç kal bir kere. Gir.”', to: 'c10', set: 'baran_yakin', guven: { baran: 1 }, toast: 'Baran ustasına mesaj attı: “Yarım saat geç.”' },
        { t: '“Pastacı mısın, avukat mı? Hangisi?” diye takıl', to: 'c10', set: 'baran_espri', guven: { baran: 1 }, toast: 'Baran güldü. “Hamurcu. Ama okumayı biliyorum.”' },
        { t: '“Git, geç kalma. Yarın anlatırsın.”', to: 'c10', set: 'baran_gonder', toast: 'Baran gitti. İki basamakta bir dönüp baktı.' }] },

    c10: { set: 'ev', mood: 'gece', son: true, on: ['baran?baran_yakin'], lines: [
      [N, 'Elini tutuyorsun. Unlu, sıcak, yanık izli. Baran içeri giriyor. Masaya oturuyor, kırk iki sayfayı önüne çekiyor. “Yarım saat” diyor. Yarım saat bir saat oluyor.', 'baran_yakin'],
      [N, 'Baran madde on dörtte parmağını tutuyor: “Ruhsat. Bunu hep yaparlar. Ruhsat iki yıl sürer, saat işlemez.” Hep yaparlar. Kimler? Sormuyorsun. Henüz.', 'baran_yakin'],
      [N, '“Hamurcu” diyor Baran. “Ama okumayı biliyorum. Babam bana okumayı sözleşmeyle öğretti.” Sonra dili sürçmüş gibi susuyor. Merdivenlerden aşağı koşuyor.', 'baran_espri'],
      [N, 'Baran gidiyor. Her iki basamakta bir dönüp bakıyor. Sen kapıyı kapatmıyorsun, o kat kaybolana kadar.', 'baran_gonder'],
      [N, 'Gece bir. Telefon çalıyor. İpek. Bu saatte. Avukatlar gece bir arar mı? Bu avukat arar.'],
      ['ipek', 'Uyanık mısın? Uyanıksın. Dinle. Yarın sabah dokuzda büroya gel. Herkesi getirmeye çalış. Kat maliklerini.'],
      ['ipek', 'Yedinci madde var, on dördüncü madde var, on beşinci madde var. Bir de olmayan yirmi üçüncü sayfa var. Bu adam sizi otuz ay değil, beş yıl kirada tutabilir. Yasal olarak.'],
      ['ipek', 'Ama hile yok. Yani hile var ama yasal. En kötüsü bu. Kimse dava açamaz, herkes imzalamış olur. Kendi eliyle.'],
      [N, 'İpek telefonu kapatıyor. Masada kırk iki sayfa ve bir eksik. Annenin gözlüğü kâğıtların üstünde. Gözlüğün camında karşı kapının ışığı yansıyor.'],
      [N, 'Karşı kapı. 6 numara. Işık hâlâ yanıyor. Ve şimdi kapının arkasından bir ses geliyor: telefonla konuşan bir adam, alçak sesle.'],
      [N, 'Tuncay Bey’in sesi. “Pınar fotokopi çekmiş diyorlar. Kime? Bul.” Sonra sessizlik.', 'taslak_baran'],
      [N, 'Tuncay Bey’in sesi. “Necati Abi dosyayı bir geceliğine birine vermiş. Kime? Öğren.” Sonra sessizlik.', 'taslak_necati'],
      [N, 'Tuncay Bey’in sesi. “Hakan Bey’in maili açılmış, bir yere iletilmiş. Hakan bilmiyor. Kim iletti? Öğren.” Sonra sessizlik.', 'taslak_abla'],
      [N, 'Sonra aynı ses, daha sert: “Beşinci imzayı bu hafta bitiriyoruz. Kimin kapısını çalmak gerekiyorsa.”'],
      [N, 'Gece ikiye doğru ışığı kapatıyorsun. Tavandan ses yok, Baran işte. Aşağıdan ses yok. Ama bina sanki nefesini tutuyor, sabahki o dokuzu bekliyor.'],
      [N, 'Kapının deliğinden bakıyorsun. 6 numaranın kapısı açılıyor. Tuncay Bey çıkıyor. Senin kapına bakıyor. Uzun uzun. Sonra merdivenden iniyor.']],
      gelecek: 'Sabah dokuzda İpek’in bürosunda küçük puntolar büyüyecek. Ama Tuncay Bey de kapı kapı dolaşmaya başladı.' }
  }
};
