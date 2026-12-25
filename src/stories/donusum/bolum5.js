import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 5: "Müteahhidin Oğlu"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Cumartesi. Gece Tuncay Bey gruba "Oğlum Baran" yazdı; Baran binadan çıktı. Sabah grupta "casus" kavgası, Hayriye Teyze'nin
// kapalı kapısı ve Baran'ın annesi Nevin'in hikâyesi. Kurtuluş'taki pastanenin arka kapısında Baran. Yenibosna'daki yarım
// şantiyede Baran'ın teyzesi Melek. Kafede ilk gerçek buluşma. Akşam arka bahçede apartman toplantısı: Hayriye Teyze iki dairesini
// ve 1971 sözleşmesini açıklar. Gece Gülşen-Haldun, Necati Bey'in istifası. Son: pazar gecesi noter mesajı ve versiyon beş.
// Mekânlar: apartman, sokak, kafe, bahce.
// Akış: e0 grup > e1 teyzenin kapısı > e2 pastane > e3 Baran'ın hikâyesi > e4 Yenibosna > e5 kafe > e6 bahçe toplantısı
//   > e7 Hayriye'nin açıklaması > e8 4 numara > e9 Necati > e10 son.
// Bayraklar:
//   grup_baran_savun / grup_baran_bekle / grup_baran_sus   grupta "casus" kavgası
//   hayriye_baran_sor / hayriye_oy_konus / hayriye_teselli   teyzenin kapısında
//   baran_dinle / baran_kiz / baran_gul                     pastanenin arka kapısında
//   gidelim_simdi / teyze_davet / baran_anlatsin            Melek Teyze'ye gitmeden önce
//   melek_foto / melek_ses / melek_soz                      Yenibosna'da
//   flort_yanak / flort_el / flort_bina                     kafede
//   bahce_savun / bahce_baran_konus / bahce_hayriye         bahçe toplantısında Baran
//   oy_hayriye_karar / oy_baran_sor / kooperatif_fikri      Hayriye'nin iki oyu (+delil s1971)
//   cift_tek_ev / cift_iki_kapi / cift_hakem_yok            4 numaranın yeni planı
//   necati_istifa_kabul / necati_kal / secim_oner           Necati Bey'in istifası

export const cast = {
  melek: { ad: 'Melek Teyze', renk: 0x5a6a8a, sac: 0x8a8680, ek: [] }
};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev d5_baran, yan d5_yan. e0 süreli karar (varsayılan grup_baran_sus).
  //   e1 bölündü -> g5ara (ara): teyze Muhtar’ın mamasına inince salon; vazoda lacivert makara ve 1998 tarihli ölçü kâğıdı, yerdeki
  //     telefonda gönderilmemiş “Gel yavrum. Kapı açık.” -> g5_teyze_mesaj / g5_salon_bos (e2b’de Baran’la) -> e1b
  //   e2 bölündü -> g5sohbet (sohbet): Kurtuluş yolunda Doğan Bey Antalya’dan büyük harfle yazıyor -> g5_dogan_dinler / g5_dogan_vekil (e6’da) -> e2b
  //   e4 bölündü -> g5sira (sıra): Melek Teyze’nin beş yılını sırala, Baran peçeteye yazıyor -> g5_sira_dogru / g5_sira_karisik (e6’da) -> e4b
  start: 'g5soguk',
  onceki: [
    ['Gece biri on geçe Tuncay Bey gruba yazdı: “Oğlum Baran yedi numarada oturuyor.”'],
    ['Baran’a “Kapım açık” yazmıştın. Zil hiç çalmadı.', 'g4_baran_bekle'],
    ['Sahanlıkta “matbaa hatası”nı iki maddeyle çürüttün.', 'g4_matbaa_coktu'],
    ['Gece kapıda Tuncay Bey’e “Ben satılık değilim” dedin.', 'rusvet_ret'],
    ['Tuncay Bey’in gece teklifini cebinde kayda aldın.', 'rusvet_kayit'],
    ['Yirmi üçüncü sayfayı herkesin önünde sordun.', 'soz_sayfa23'],
    ['Belediyede tapuya baktın: 3 ve 7, aynı isim.', 'belediye_tapu'],
    ['Belediyede Tuncer Yapı’nın Bahçelievler dosyasını sordun.', 'belediye_bahce']],
  gorevler: [
    { id: 'd5_baran', ad: 'Müteahhidin oğlu', alt: 'Bütün bina onu casus sanıyor. Akşam yedide bahçede ya konuşacak ya gidecek.',
      adimlar: [{ id: 'grup', ad: 'Grupta Baran’ı yalnız bırakma' }, { id: 'teyze', ad: 'Teyzenin salonunda izi bul' }, { id: 'dinle', ad: 'Un çuvallarında Baran’ı dinle' },
        { id: 'sira', ad: 'Melek Teyze’nin beş yılını sırala' }, { id: 'bahce', ad: 'Bahçede Baran’ın sesi duyulsun' }], gerek: 3,
      odul: { set: 'd5_baran', guven: { baran: +1 }, not: 'Gece yarısı kapı kolunda bir poşet: iki poğaça ve un çuvalından kesilmiş bir kâğıt. “Teşekkürler. B.”' } },
    { id: 'd5_yan', ad: 'Bina ayakta kalsın', yan: true, alt: 'Antalya’daki bir büyük harf, dördüncü kattaki bir çift, kırk yıllık bir yönetici.',
      adimlar: [{ id: 'dogan', ad: 'Doğan Bey’e kendi oyunu düşündür' }, { id: 'cift', ad: '4 numaraya bir yol göster' }, { id: 'necati', ad: 'Necati Bey’i defteriyle yalnız bırakma' }], gerek: 2,
      odul: { not: 'Doğan Bey gruba küçük harfle yazdı: “iyi geceler nilüfer.” Herkes ekran görüntüsü aldı.' } }],
  nodes: {
    g5soguk: { set: 'sokak', mood: 'sokak', soguk: true, lines: [
      [N, 'Teneke bir çit. Üstünde sprey boyayla: “5 YIL.” Altında başka bir el: “6 OLDU.”'],
      [N, 'Çitin arkasında dört kat beton, göğe uzanan paslı demirler. Dördüncü katın köşesinde bir kuş yuvası.'],
      [N, 'Karşı binanın penceresinde bir kadın el sallıyor. Her sabah aynı saatte. Kime sallıyor, kimse bilmiyor.'],
      [N, 'Bu çitten önce bir grup sabah altıda alev alacak. Cumartesi. Feriköy.']],
      next: 'e0' },

    e0: { tel: { ad: 'Nilüfer Apt. Kat Malikleri', tur: 'grup' }, set: 'apartman', mood: 'safak', bolum: 'Bölüm 5 · Müteahhidin Oğlu', on: [], sure: 12, lines: [
      [N, 'Cumartesi sabahı. Kapı kolu boş. İki yıldır ilk kez kapı kolunda poğaça yok. Kol, çıplak ve soğuk.'],
      [N, 'Merdivende un izi de yok. Çatı katının kapısı kapalı. Gece yarısı çarpan sokak kapısından sonra kimse geri gelmemiş.'],
      [N, 'Grup sabah altıdan beri yanıyor. Gülşen yazıyor: “Yani bu çocuk iki yıldır aramızda casus muymuş????” Dört soru işareti.'],
      [N, 'Doğan Bey: “CASUS MU ARKADAŞLAR. BEN DE DİYORDUM ÇATI KATI NİYE BU KADAR UCUZ.” Doğan Bey çatı katının kirasını nereden biliyor? Doğan Bey her şeyi Antalya’dan bilir.'],
      [N, 'Haldun: “Çocuk iyi çocuk. Bana iki kere poğaça verdi.” Gülşen: “Poğaçayla mı adam tanınır?” Haldun: “Sen saçla tanıyorsun ama.” Kavga gruba taşınmış. Saat dokuzu beklememiş.'],
      [N, 'Tuncay Bey grupta. Gece gruba eklenmişti. Şimdi sessiz. Mesajların hepsini okuyor, mavi tik mavi tik, ama yazmıyor.'],
      [N, 'Necati Bey de sessiz. Onu gruba ekleyen oydu. Bu sabah günaydın görseli yok. Kırk yıldır ilk kez bir cumartesi, görselsiz.'],
      [N, 'Ablan Ankara’dan yazıyor: “Kim Baran?” Ablan her şeyi en son ve en net sorar.'],
      [N, 'Baran sana gece kapında yirmi üçüncü sayfayı anlatmıştı. Elini tutmuştun. Şimdi bu grupta herkes onu casus ilan ediyor ve sen o masada oturduğunu biliyorsun.', 'baran_yakin'],
      [N, 'Bir sabah annenin mutfağında çay içmiştiniz, delik çorabıyla. Bir casus delik çorapla gelir mi? Gelir belki. Ama o çay casus çayı değildi.', 'baran_cay'],
      [N, 'Baran’a “babacığın” demiştin, ağzından kaçmıştı. Haklı çıktın. Ama haklı çıkmak, bu sabah, hiç iyi hissettirmiyor.', 'baran_kayit'],
      [N, 'Pastanenin sekreter Pınar’dan sözleşmeyi Baran getirmişti, un lekeli zarfla. Babasının ofisinden, babasının taslağını. Bir casus bunu yapar mı?', 'taslak_baran'],
      [N, 'Gülşen sana özelden yazıyor: “Sen bişey biliyon mu?” Sonra: “Biliyosun.” Sonra: “Söyle.” Üç mesaj, üç ruh hâli, otuz saniyede.'],
      [N, 'Hayriye Teyze’nin kapısının önünde tabure yok. Muhtar’ın mama kabı boş. Bu binanın sabah rutini bir gecede iki yerden kırılmış: poğaça yok, teyze yok.'],
      [N, 'Ablan bir mesaj daha atıyor: “Bu müteahhit oğlunu da mı satıyor?” Ablan bazen en sert cümleyi en sakin sesle yazar. Grup bu cümlenin altında bir dakika susuyor.'],
      [N, 'Telefonda bir de Baran’ın son görülmesi: gece 01.14. O saatten beri çevrimiçi olmamış. İnsan bir gecede bu kadar sessizleşebilir mi?'],
      [N, 'Grupta herkes seni bekliyor. Bu bina artık her olayın sonunda senin yazmanı bekliyor. Bir altyazıcı için tuhaf bir görev: herkesin cümlesini sen kuruyorsun.']],
      ipucu: 'Baran grupta değil, kendini savunamaz. Senin yazdığın şey, onun bu binaya dönüp dönemeyeceğini etkiler.',
      choices: [
        { t: 'Yaz: “Baran o sözleşmeyi bulmamıza yardım etti. Casus değil. Babası başka, o başka.”', to: 'e1', set: 'grup_baran_savun', guven: { baran: 1 }, adim: 'd5_baran.grup', toast: 'Haldun: “+1.” Gülşen: “Kanıt?” Doğan Bey: “KİM?”' },
        { t: 'Yaz: “Kimseyi yargılamayalım. Akşam bahçede herkes konuşsun, Baran da.”', to: 'e1', set: 'grup_baran_bekle', guven: { komsu: 1 }, adim: 'd5_baran.grup', toast: 'Necati Bey yazdı: “Akşam yedi. Bahçe.” Görselsiz.' },
        { t: 'Hiçbir şey yazma; telefonu kapat, Baran’ı bul', to: 'e1', set: 'grup_baran_sus', varsayilan: true, toast: 'Telefon karardı. Grup kendi kendine yanmaya devam etti.' }] },

    e1: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Yazıyorsun. Haldun artı bir atıyor. Gülşen “Kanıt?” diyor. Doğan Bey “KİM?” Tuncay Bey hâlâ yazmıyor. Ama bir mesajı beğeniyor: seninkini. Bir kalp. Müteahhidin kalbi. Kimse bunu istemezdi.', 'grup_baran_savun'],
      [N, 'Necati Bey ilk kez görselsiz yazıyor: “Akşam yedi. Bahçe.” Sonra bir mesaj daha: “Herkes.” Sonra bir daha: “Baran da.”', 'grup_baran_bekle'],
      [N, 'Telefonu kapatıyorsun. Ekran kararıyor. Annenin evinin sessizliği. Bu sessizlikte bir şey duyuluyor: aşağıda bir kapı açılmıyor. Teyzenin kapısı.', 'grup_baran_sus'],
      [N, 'Birinci kat. Hayriye Teyze’nin kapısı. Kapalı. Tamamen kapalı. Bu kapı kırk yıldır hep aralıktır. Bugün kilidin dili yuvaya oturmuş.'],
      [N, 'Kapının önünde Muhtar’ın mama kabı. Boş. Tabure yok. Teyze bu sabah sahanlığa çıkmamış.'],
      [N, 'Zile basıyorsun. Bekliyorsun. Bir daha basıyorsun. İçeriden terlik sesi. Kapı yavaşça açılıyor. Teyze. Gözleri kırmızı, saçı topuzsuz, beyaz ve dağınık.'],
      ['hayriye', 'Gel. Ayakkabını çıkarma. Bugün ev temiz değil.'],
      [N, 'Teyzenin salonu. Duvarlarda eski fotoğraflar. Bir dikiş makinesi; annenin Singer’ının ablası gibi, daha eski. Bir köşede manken, üstünde yarım bir ceket. Teyze terziymiş.'],
      [N, 'Kırk yıldır bu binadasın ve teyzenin terzi olduğunu bilmiyordun. Annen biliyordu tabii. Annenin bütün bayramlıkları bir yerden geliyordu.']],
      next: 'g5ara' },

    // Mini oyun (ara): teyze Muhtar’ın mamasına inince salon.
    g5ara: { set: 'apartman', mood: 'apartman', on: [], lines: [
      [N, 'Muhtar kapıda miyavlıyor. Teyze “Mamasını unuttum, bir dakika” deyip terlikleriyle sahanlığa çıkıyor.'],
      [N, 'Salonda yalnızsın. Kırk yıllık bir terzinin salonu. Burada hiçbir şey rastgele durmaz; her şey bir yere iğnelenmiştir.']],
      ipucu: 'Bir terzi sırlarını makaraların arasında saklar. Bir yaşlı kadın da göndermeye kıyamadığı mesajları telefonunda.',
      oyun: { tur: 'ara', soru: 'Teyze dönmeden salona bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'vazo', ad: 'Pervazdaki vazo', t: 'Vazoda çiçek yok, makara var. Lacivert en önde. Altında bir ölçü kâğıdı: “Tuncay. Göğüs 102. 1998. N.” Nevin’in el yazısı.' },
          { yer: 'telefon', ad: 'Yerdeki telefon', t: 'Teyzenin telefonu şarjda. Ekranda yazılmış, gönderilmemiş bir mesaj. Alıcı: Baran. “Gel yavrum. Kapı açık.”' },
          { yer: 'kalorifer', ad: 'Kalorifer', bos: true, t: 'Kaloriferin üstünde yünden bir minder. Muhtar’ın. Sıcak. Kedi yokken bile kedi var.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencereden 6 numaranın balkonu görünüyor. Balkonda bir VR gözlüğü kutusu, yağmurda kalmış.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Tavanda bayramdan kalma bir ışık zinciri. Yarısı yanmıyor. Teyze yanmayan yarısını değiştirmemiş.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının kenarında iğneler. Üç tanesi ayağına batıyor. Terzi evinde çorapla yürünmez.' }],
        sonucMetni: { tamam: 'Telefonun ekranı kararıyor. Mesaj orada, gönderilmemiş, bekliyor. Sahanlıktan terlik sesi.', eksik: 'Sahanlıktan terlik sesi. Teyze dönüyor. Elinde mama, yüzünde dört yıl.' } },
      choices: [
        { t: 'Teyzenin göndermediği mesajı gördün.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_teyze_mesaj', adim: 'd5_baran.teyze' },
        { t: 'Salonda bir şey bulamadın.', to: 'g5ara_kotu', set: 'g5_salon_bos' }] },

    g5ara_iyi: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      ['hayriye', 'Makaralara mı baktın? Lacivert hep en önde durur. Bitmeyen iş önde durur.'],
      [N, 'Teyze telefonunu yerden alıp ekranına bakmadan cebine koyuyor. Gördüğünü biliyor mu? Bilmiyor gibi yapıyor.']],
      next: 'e1b' },

    g5ara_kotu: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      ['hayriye', 'Halıya mı bastın? İğne var orada. Kırk yıldır var. Ben de basarım.'],
      [N, 'Teyze mamayı kaba boşaltıyor. Muhtar sana bakıyor; sen de bir şey bulamamışsın der gibi.']],
      next: 'e1b' },

    e1b: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      ['hayriye', 'Nevin benim çırağımdı. Baran’ın annesi. On altı yaşında geldi bana. İğneyi tutmayı bilmiyordu. Sonra benden iyi dikti.'],
      ['hayriye', 'Bir gün bir adam geldi, ceket diktirmeye. Genç, hırslı, ayakkabısı çamurlu. Tuncay. Nevin ona ceketi dikti. Sonra evlendiler. Ben düğününde gelinliğini diktim.'],
      [N, 'Teyze mankendeki yarım cekete bakıyor. Ceket lacivert. Bir müteahhidin rengi.'],
      ['hayriye', 'Nevin dört sene önce gitti. Kanser. Son gününde bana dedi ki, Hayriye Abla, oğlum yalnız kalmasın. Ben de yedi numarayı verdim çocuğa. Yarı kirasına. Nevin’in hatırına.'],
      ['hayriye', 'Yedi numara benim. Bilmiyordun değil mi? Kimse bilmiyordu. Bilmesinler istedim. Çünkü bilirlerse, beni bir oy diye değil, iki oy diye severler.'],
      [N, 'Belediyede memur ekranı sana çevirmişti. 3 ve 7, aynı isim. Biliyordun. Ama teyzenin ağzından duymak başka. Bir tapu kaydı değil, bir yas gibi geliyor.', 'belediye_tapu'],
      [N, 'İlk gece bahçede “oylarım” demişti. Şimdi anlıyorsun. Teyze o gece ağzından kaçırmadı. Sana bir anahtar uzattı. Sen almadın.', 'hayriye_oy_sor'],
      [N, 'Teyzenin salonunda bir duvar saati. Durmuş. Saat on biri on yedi geçeyi gösteriyor. Teyze “Nevin gittiği gün durdu” diyor. “Kurmadım. Kurmayacağım.”'],
      [N, 'Dikiş makinesinin yanındaki sepette makaralar. Her renk. Lacivert makara en önde, yarısı bitmiş. Teyze o lacivert ceketi dört yıldır bitiremiyor.'],
      ['hayriye', 'Tuncay o ceketi Nevin’in cenazesinden sonra getirdi. Düzelt dedi. Ben de başladım. Sonra bıraktım. Bazı şeyler düzelmez yavrum.'],
      [N, 'Teyze konuşurken bir yandan iğneliği düzeltiyor. Domates şeklinde, kırmızı, eski. Her iğneyi tek tek yerine itiyor. Elleri bir işe tutunmak istiyor.'],
      [N, 'Muhtar teyzenin dizine çıkıyor. Teyze kediyi okşarken elleri titriyor. Bir terzinin elleri. Kırk yıl iğne tutmuş, şimdi bir kedinin tüyünde duramıyor.']],
      ipucu: 'Teyze bir kapıyı açtı, bir yarayı da. Neyi sorduğun, ondan ne alacağını belirler: bir adres mi, bir oy mu, bir çay mı.',
      choices: [
        { t: '“Baran nerede teyze? Gece çıktı, dönmedi.”', to: 'e2', set: 'hayriye_baran_sor', guven: { baran: 1 }, toast: 'Teyze: “Pastanenin arka kapısında. Hep oraya gider.”' },
        { t: '“İki oyunla ne yapacaksın teyze?”', to: 'e2', set: 'hayriye_oy_konus', toast: 'Teyze uzun süre sustu. “Akşam söylerim. Herkese.”' },
        { t: 'Bir şey sorma; çay koy, teyzenin saçını topla', to: 'e2', set: 'hayriye_teselli', guven: { komsu: 1 }, toast: 'Tarağı aldın. Teyze gözlerini kapattı.' }] },

    e2: { set: 'sokak', mood: 'sokak', on: ['baran'], lines: [
      ['hayriye', 'Pastanenin arka kapısı. Un çuvallarının orası. Küçükken de oraya kaçardı. Nevin ararken ben bilirdim nerede olduğunu.', 'hayriye_baran_sor'],
      ['hayriye', 'Akşam söylerim. Herkese. Bir kere söyleyeceğim, iki kere değil. Bu yaşta iki kere söyleyecek nefesim yok.', 'hayriye_oy_konus'],
      [N, 'Teyze bir şey söylemeden ekliyor: “Çocuk muhtemelen pastanededir. Arka kapıda. Git bak. Bana da bir açma getir.”', 'hayriye_oy_konus'],
      [N, 'Tarağı alıp teyzenin saçını tarıyorsun. Beyaz, ince, uzun. Topuz yapıyorsun; beceremiyorsun. Teyze gülüyor. “Annen de beceremezdi” diyor. “Gel otur, ben yaparım. Sonra git, çocuğu bul. Pastanenin arka kapısında.”', 'hayriye_teselli']],
      next: 'g5sohbet' },

    // Mini oyun (sohbet): Kurtuluş yolunda Doğan Bey Antalya’dan yazıyor.
    g5sohbet: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Kurtuluş yokuşunu çıkarken telefonun titriyor. Özel mesaj. Doğan Bey. Antalya’dan. Büyük harfle.']],
      ipucu: 'Doğan Bey kararı sana bırakmak istiyor. Ona kendi kulağıyla dinlemeyi öğretirsen, akşam dalın ucundan başka bir adam bakar.',
      oyun: { tur: 'sohbet', kim: 'dogan', soru: 'Doğan Bey Antalya’dan yazıyor.', akis: [
        ['dogan', 'BARAN KİMİN OĞLU ŞİMDİ'],
        ['dogan', 'AKŞAM TOPLANTI VARMIŞ. BEN ANTALYADAN NE OY VERİYORUM'],
        { secenek: [
          { t: 'Oy yok abi, konuşma var. Baran’ı dinleyeceğiz.', y: 1, cevap: [['dogan', 'DİNLERİM. PORTAKAL TOPLARKEN DİNLERİM']] },
          { t: 'Abi önce büyük harfi kapat.', y: 0, cevap: [['dogan', 'KAPATTIM'], ['dogan', 'KAPANMIYOR']] },
          { t: 'Sen hep Tuncay’a oy verirsin zaten.', y: -1, cevap: [['dogan', 'ADAM ASANSÖR DEDİ. ASANSÖR']] }] },
        ['dogan', 'SEN NE DERSEN ONU DİYECEĞİM. PORTAKAL BİLE SEÇEMİYORUM ARTIK'],
        { secenek: [
          { t: 'Kendi kararını ver abi. Ama önce dinle.', y: 1, sonuc: 'dinler', cevap: [['dogan', 'TAMAM. ÖNCE DİNLE SONRA BAĞIR. ANLADIM']] },
          { t: 'Tamam abi, oyunu bana bırak.', y: 0, sonuc: 'vekil', cevap: [['dogan', 'ANLAŞTIK. SEN BENİM ASANSÖRÜMSÜN']] }] }],
        sonucMetni: { dinler: 'Doğan Bey bir portakal ağacı fotoğrafı atıyor. Altında: “DİNLİYORUM.”', vekil: 'Doğan Bey bir başparmak atıyor. Sonra bir tane daha. Sonra yedi tane.' } },
      choices: [
        { t: 'Doğan Bey’e önce dinlemesini söyledin.', to: 'g5sohbet_iyi', sonuc: 'dinler', set: 'g5_dogan_dinler', guven: { komsu: +1 }, adim: 'd5_yan.dogan' },
        { t: 'Doğan Bey oyunu sana bıraktı.', to: 'g5sohbet_kotu', set: 'g5_dogan_vekil' }] },

    g5sohbet_iyi: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Antalya’da bir adam, portakal ağacının altında, ilk kez dinlemeye hazırlanıyor.'],
      [N, 'Yokuşun başında pastanenin tabelası. Un kokusu sokağa kadar taşmış.']],
      next: 'e2b' },

    g5sohbet_kotu: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Cebinde artık iki oy var: seninki ve Antalya’daki bir portakal bahçesininki.'],
      [N, 'Yokuşun başında pastanenin tabelası. Un kokusu sokağa kadar taşmış.']],
      next: 'e2b' },

    e2b: { set: 'sokak', mood: 'sokak', on: ['baran'], lines: [
      [N, 'Kurtuluş. Öğlene doğru. Pastanenin önü kalabalık, cumartesi. Vitrinde dört katlı bir pasta, üstünde iki şeker bebek. Baran’ın dün geceki düğün siparişinin ikizi.'],
      [N, 'Arka sokağa dolanıyorsun. Bir çöp konteyneri, bir merdiven, bir de istif edilmiş un çuvalları. Çuvalların üstünde biri oturuyor. Önlüklü, unlu, yorgun.'],
      [N, 'Baran. Sabah vardiyasını bitirmiş, eve gitmemiş. Elinde soğumuş bir çay. Seni görünce kalkmıyor. Sadece bakıyor.'],
      ['baran', 'Teyze söyledi değil mi? Başka kimse bilmez burayı.'],
      [N, 'Teyzenin telefonunda gönderilmemiş bir mesaj görmüştün: “Gel yavrum. Kapı açık.” Teyze mesajı göndermemiş. Seni göndermiş.', 'g5_teyze_mesaj'],
      [N, 'Teyzenin salonunda bir şey bulamamıştın. Ama teyze seni buraya yolladı. Kırk yıllık bir terzi, iğneyi nereye batıracağını bilir.', 'g5_salon_bos'],
      [N, 'Yanına, bir başka un çuvalının üstüne oturuyorsun. Çuval yumuşak, beyaz bir toz kalkıyor. Siyah pantolonun bir anda gri oluyor.'],
      ['baran', 'Söyleyecektim. Bir gün. Doğru bir günde. Ama babam doğru günü hiç beklemez. Kendi gününü seçer. Bu da onun günüydü.'],
      [N, 'Baran çayı yere bırakıyor. Elinin üstündeki yanık izi gün ışığında daha belirgin. Ofisteki fotoğraftaki yara bandının yeri.'],
      ['baran', 'Bu yanık değil aslında. Yani yanık ama fırından değil. On yaşındaydım, şantiyede bir demire elimi değdirdim. Babam “erkek adam ağlamaz” dedi. Ağlamadım. Sonra her yanıkta ağlamadım.'],
      [N, 'Baran gülüyor. Gülüşü çuvalın tozuna karışıyor.'],
      ['baran', 'Yirmi dört yaşında evden çıktım. Babam bana şirketi verecekti. Ben pasta yapmak istedim. Annem “Yap” dedi. Babam o gün annemle de konuşmayı bıraktı. Yarım konuştu yani. Müteahhit gibi.'],
      [N, 'Arka sokakta un çuvallarının kokusu. Maya, şeker, yanık kenar. Annen pazar sabahları kek yapardı; mutfak bu kokuya bürünürdü. Baran’ın dünyası annenin pazarları gibi kokuyor.'],
      ['baran', 'Bütün gece aklımda grup vardı. Ben grupta değilim ama biliyordum. Necati Abi’nin eklediği ilk dakika telefonum titredi. Babam bana da yazmıştı: “Artık saklanmana gerek yok.”'],
      [N, 'Artık saklanmana gerek yok. Bir baba oğluna bunu gece birde yazıyor. Saklanan çocuk değilmiş meğer; çocuk saklanılan yer olmuş.'],
      [N, 'Pastanenin arka kapısı açılıyor. Usta Arşak, yaşlı, beyaz önlüklü, başını uzatıyor. Seni görüyor, Baran’ı görüyor. “Ha, demek bu” diyor. Kapıyı kapatıyor. Bu ne demek, sormuyorsun.']],
      ipucu: 'Baran bir yarayı gösterdi, saklamak yerine. Ne yaptığın, bundan sonra sana kaç yara göstereceğini belirler.',
      choices: [
        { t: 'Sadece dinle; elini tut, bırakma', to: 'e3', set: 'baran_dinle', guven: { baran: 1 }, adim: 'd5_baran.dinle', toast: 'Baran elini çekmedi. Çuvaldan biraz daha toz kalktı.' },
        { t: '“Bana söyleyebilirdin Baran. Ben söylemezdim kimseye.”', to: 'e3', set: 'baran_kiz', toast: 'Baran yere baktı. “Biliyorum. Ondan korktum.”' },
        { t: '“Usta Arşak ‘demek bu’ dedi. Ben neyim? Bunu bir açıkla önce.”', to: 'e3', set: 'baran_gul', guven: { baran: 1 }, adim: 'd5_baran.dinle', toast: 'Baran kıpkırmızı oldu. Unun altından bile görünüyordu.' }] },

    e3: { set: 'sokak', mood: 'sokak', on: ['baran'], lines: [
      [N, 'Elini tutuyorsun. Unlu, sıcak. Baran bırakmıyor. Bir süre hiç konuşmuyorsunuz. Arka sokakta bir kedi çöp kutusunu deviriyor, ikiniz de bakmıyorsunuz.', 'baran_dinle'],
      ['baran', 'Biliyorum. Ondan korktum. Sen söylemezdin. Ama bilseydin bana başka bakardın. Babamın gözüyle. Ben o gözü kendi aynamda bile görmek istemiyorum.', 'baran_kiz'],
      [N, 'Baran kıpkırmızı. Unun altından bile görünüyor. “Usta herkese anlatıyorum sanıyor” diyor. “Yani… bazen anlatıyorum. Merdivendeki kişiyi.” Merdivendeki kişi. Sabah dört buçuk ile altı buçuk arasındaki kişi.', 'baran_gul'],
      [N, 'Baran ayağa kalkıyor. Önlüğünü çıkarıp katlıyor. Bir şeye karar vermiş gibi.'],
      ['baran', 'Bahçelievler’i biliyorsun. Belediyede sormuşsun, Necati Abi söyledi. O binada benim teyzem oturuyordu. Annemin kız kardeşi. Melek Teyze.'],
      [N, 'Melek Teyze. Baran’ın annesinin kız kardeşi. Babası kendi baldızının binasını yıkmış ve dördüncü katta bırakmış.'],
      ['baran', 'Babam, annem hastayken o binaya girdi. Teyzem imzaladı. “Enişte” dedi, “aileyiz.” Beş yıl oldu. Teyzem kirada. Babam aramıyor.'],
      [N, 'Aileyiz. Tuncay Bey’in ilk toplantıdaki ilk cümlesi. Biz müteahhit değiliz, biz aileyiz. Bu cümlenin bir kurbanı varmış, Yenibosna’da.'],
      [N, 'İlk gece sokakta Baran babasına “Bahçelievler’e de gezdirmiştin o maketi” demişti. Konteynerin arkasından duymuştun. Şimdi o cümlenin içi doluyor.', 'dinle_gizli'],
      [N, 'Pınar’ın fısıltısını hatırlıyorsun: sakinler ofise gelip bağırmış. Belki Melek Teyze de oradaydı. Belki çerçeveyi o yüzden kaldırttılar.', 'sekreter_sor'],
      ['baran', 'Teyzem anlatır. İstersen. Ama bu sefer sana sormadan bir şey yapmayacağım. Sen söyle.'],
      [N, 'Baran’ın sesi değişiyor. Usta Arşak’ın pastanesinin arka kapısında, un çuvallarının üstünde, ilk kez babasından değil, annesinin tarafından konuşuyor.'],
      ['baran', 'Annem dikiş dikerken şarkı söylerdi. Hep aynı şarkı. Teyzem de bilir. Ben hamur yoğururken aynısını mırıldanıyorum. Usta ilk günden fark etti: Sen bu şarkıyı nereden biliyorsun dedi.'],
      [N, 'Baran bunu anlatırken parmağıyla un çuvalının üstüne bir şey çiziyor. Bir ev. Dört pencere. Çatıda bir baca. Çocukların çizdiği ev. Sonra eliyle siliyor.'],
      [N, 'Baran sana bakıyor. Bir öneriyle değil, bir soruyla. İki yıldır kapına poğaça bırakan adam, ilk kez senden bir şey istiyor: karar.']],
      ipucu: 'Melek Teyze bu hikâyenin kanıtı ve yarası. Ona nasıl ulaştığın, akşam bahçede kimin sesinin duyulacağını belirler.',
      choices: [
        { t: '“Şimdi gidelim. Yenibosna. Senin teyzen, benim de tanığım.”', to: 'e4', set: 'gidelim_simdi', guven: { baran: 1 }, toast: 'Baran önlüğü ustasına bıraktı. “Akşam gelmeyebilirim” dedi.' },
        { t: '“Melek Teyze’yi akşam bahçeye getirelim. Herkes kendi kulağıyla duysun.”', to: 'e4', set: 'teyze_davet', guven: { komsu: 1 }, toast: 'Baran teyzesini aradı. “Gelemem oğlum” dedi. “Sen gel.”' },
        { t: '“Önce sen anlat. Bu akşam bahçede, herkese. Sonra teyzene gideriz.”', to: 'e4', set: 'baran_anlatsin', toast: 'Baran yutkundu. “Tamam” dedi. “Ama önce teyzeme. Cesaret için.”' }] },

    e4: { set: 'sokak', mood: 'sokak', on: ['baran', 'melek'], lines: [
      [N, 'Metrobüs. Cumartesi öğleden sonra, tıklım tıklım. Baran ile yan yana ayakta, aynı demire tutunuyorsunuz. Her frende omzu omzuna çarpıyor. Kimse özür dilemiyor.', 'gidelim_simdi'],
      [N, 'Baran teyzesini arıyor. Melek Teyze telefonda “Gelemem oğlum, o binanın kapısından geçemem” diyor. “Siz gelin. Ben buradayım. Hep buradayım.” Metrobüse biniyorsunuz.', 'teyze_davet'],
      [N, '“Önce teyzeme” diyor Baran. “Cesaret için. Sonra bina.” Metrobüs. Baran pencereden dışarı bakıyor, dudakları kıpırdıyor. Akşam söyleyeceği şeyi prova ediyor.', 'baran_anlatsin'],
      [N, 'Yenibosna. Bir ara sokak. Sokağın ortasında bir bina, yarım. Dört kat beton iskelet, üstünde paslı demirler göğe uzanmış. Pencere yok, kapı yok, sadece delikler.'],
      [N, 'Binanın etrafında teneke bir çit. Çitin üstünde solmuş bir afiş: Tuncer Yapı. “Yeni hayatınıza hoş geldiniz.” Afişteki gülen aile beş yılda güneşten soluklaşmış. Çocuğun yüzü kaybolmuş.'],
      [N, 'Çitin üstüne biri sprey boyayla yazmış: “5 YIL.” Altında başka bir el: “6 OLDU.” Altında daha yeni bir el: “BİZ HÂLÂ BURADAYIZ.”'],
      ['melek', 'Gelin. Ayakkabı çıkarmayın. Burası benim evim değil zaten. Benim evim karşıda. Dördüncü katta durdu.'],
      [N, 'Karşı binada, ikinci katta bir pencere açık. Bir kadın elini sallıyor. Melek Teyze. Yarım binanın tam karşısına kiraya çıkmış. Her sabah evinin iskeletine bakıyor.'],
      [N, 'Melek Teyze’nin evi küçük, temiz. Duvarda Nevin’in fotoğrafı: Baran’ın annesi. Elinde bir iğne, ağzında toplu iğneler, gülüyor. Hayriye Teyze’nin atölyesinde çekilmiş.'],
      [N, 'Melek Teyze bir dosya getiriyor. Aynı kalınlıkta. Tuncer Yapı. Kat karşılığı inşaat sözleşmesi. Kırk iki sayfa.'],
      ['melek', 'Bakın. Madde on dört. Ruhsattan itibaren. Avukat demişti, sorun yok. Enişte demişti, aileyiz. Ruhsat geldi, iptal oldu. Proje değişti. Dava açıldı. Sayfa yirmi üç vardı bende. Cayma bedeli. İmzadan dönersem ben ödeyecektim.']],
      next: 'g5sira' },

    // Mini oyun (sıra): Melek Teyze’nin beş yılı.
    g5sira: { set: 'sokak', mood: 'sokak', on: ['baran', 'melek'], lines: [
      ['baran', 'Teyze, yavaş. Akşam bahçede anlatacağım. Karıştırırsam babam “görüyorsunuz, çocuk bilmiyor” der.'],
      [N, 'Baran masadan bir peçete çekiyor. Kalemi sana uzatıyor. Melek Teyze kahve fincanını iki eliyle tutup bekliyor.']],
      ipucu: 'Önce imza, sonra yıkım. Ruhsat yıkımdan sonra gelir; İpek tahtaya öyle çizmişti. Dördüncü kat ruhsatsız çıkılmaz.',
      oyun: { tur: 'sira', soru: 'Melek Teyze’nin beş yılını peçeteye sırayla yaz.', hata: 3, kartlar: [
        'Enişte geldi: “Aileyiz.” Teyze imzaladı.',
        'Eski bina yıkıldı.',
        'Ruhsat geldi, beton döküldü.',
        'Dördüncü katta ruhsat iptal oldu.',
        'Proje değişti, dava açıldı.',
        'Çite yazdılar: “6 OLDU.”'] },
      choices: [
        { t: 'Beş yılı doğru sıraladın.', to: 'g5sira_iyi', sonuc: 'dogru', set: 'g5_sira_dogru', adim: 'd5_baran.sira' },
        { t: 'Peçetede oklar birbirine girdi.', to: 'g5sira_kotu', set: 'g5_sira_karisik' }] },

    g5sira_iyi: { set: 'sokak', mood: 'sokak', on: ['baran', 'melek'], lines: [
      ['melek', 'Aynen böyle. Avukat bile bu kadar düzgün anlatmadı. O da benden para aldı.'],
      [N, 'Baran peçeteyi katlayıp cüzdanına koyuyor. Annesinin fotoğrafının arkasına.']],
      next: 'e4b' },

    g5sira_kotu: { set: 'sokak', mood: 'sokak', on: ['baran', 'melek'], lines: [
      ['melek', 'Yok yavrum, ruhsat yıkımdan sonra. Önce evini alıyorlar, sonra kâğıdını.'],
      [N, 'Baran peçetedeki okları siliyor, yeniden çiziyor. Peçete delinmek üzere.']],
      next: 'e4b' },

    e4b: { set: 'sokak', mood: 'sokak', on: ['baran', 'melek'], lines: [
      [N, 'Melek Teyze ince, kısa saçlı, altmışlarında. Sesi Hayriye Teyze kadar yaşlı değil, ama yorgunluğu daha eski. Beş yıllık bir yorgunluk; her sabah pencereden bakılarak büyümüş.'],
      [N, 'Dosyanın içinde yirmi üçüncü sayfa. Sende eksik olan sayfa. Cayma bedeli: “İmzadan sonra sözleşmeden dönen malik, müteahhidin o güne kadarki masraflarını ve kâr kaybını öder.” Masrafları müteahhit hesaplar.'],
      [N, 'Baran teyzesinin elini tutuyor. Melek Teyze ona “Annen olsa senden razı olurdu” diyor. Tuncay Bey de aynı cümleyi kurmuştu, tersinden. İki kişi, bir anne, iki ayrı vasiyet.'],
      [N, 'Yarım binanın girişinde bir posta kutusu. Teneke, paslı. Hâlâ asılı. Üstünde isimler: Melek Kurt, Daire 6. Beş yıldır kimse oraya mektup atmıyor ama kutu orada, dördüncü katın altında.'],
      [N, 'Melek Teyze kahve yapıyor. Fincanlar eski binadan kurtarılmış; birinin kulpu yapıştırılmış. “Yıkımdan önce ne alabildiysek” diyor. “Fincan, ayna, bir de şu.” Duvarda bir kapı zili. Sökülmüş. Asılmış.'],
      ['melek', 'Her sabah o zile bakarım. Çalmaz tabii. Ama bakarım. Bir gün yeni kapıya takacağım diye.'],
      [N, 'Baran teyzesinin mutfağında, buzdolabının üstündeki bir kavanozu indiriyor. İçinde düğmeler. Nevin’in düğmeleri. Baran bir tane alıp cebine koyuyor. Melek Teyze görüyor, bir şey demiyor.'],
      [N, 'Pencereden yarım bina görünüyor. Dördüncü katın bir köşesinde, betonun üstünde, bir kuş yuva yapmış. Beş yılda bina değil ama bir yuva tamamlanmış.']],
      ipucu: 'Melek Teyze’nin dosyası bir kanıt, kendisi bir tanık. Neyi alıp götürdüğün, akşam bahçede hangi gerçeğin konuşacağını belirler.',
      choices: [
        { t: 'Yirmi üçüncü sayfanın ve şantiyenin fotoğrafını çek', to: 'e5', set: 'melek_foto', delil: 'bahcelievler', toast: 'Çek. Yirmi üç. Çek. Dördüncü kat. Çek. “6 OLDU.”' },
        { t: '“Teyze, apartman grubuna bir sesli mesaj atar mısın? Kendi sesinle.”', to: 'e5', set: 'melek_ses', delil: 'bahcelievler', guven: { komsu: 1 }, toast: 'Melek Teyze telefonu ağzına yaklaştırdı. İki dakika. Hiç durmadan.' },
        { t: '“Sizin bina da bitecek. Söz.” de, elini tut', to: 'e5', set: 'melek_soz', delil: 'bahcelievler', guven: { baran: 1 }, toast: 'Melek Teyze güldü. “Herkes söz veriyor” dedi. Ama elini bırakmadı.' }] },

    e5: { set: 'kafe', mood: 'kafe', on: ['baran'], lines: [
      [N, 'Fotoğraflar telefonunda. Yirmi üçüncü sayfa. Dördüncü kat. “6 OLDU.” Galerinde Kore dizilerinin arasında artık başka bir dizi var: senin dizin.', 'melek_foto'],
      [N, 'Melek Teyze sesli mesajı kaydediyor. İki dakika. Hiç durmadan. “Ben Melek. Tuncay’ın baldızıyım. Size bir şey anlatacağım.” Baran ses dosyasını sana atıyor. Elleri titriyor.', 'melek_ses'],
      [N, '“Söz” diyorsun. Melek Teyze “Herkes söz veriyor” diyor ama elini bırakmıyor. Kapıda Baran’a dönüp “Bu iyi biri” diyor. “Bunu bırakma.” Baran kızarıyor. Yine.', 'melek_soz'],
      [N, 'Akşamüstü beş. Feriköy’e dönüş. Baran “Bir kahve” diyor. “Bahçe toplantısına iki saat var. Bir kahve.”'],
      [N, 'Köşedeki kafe değil; o Necati Bey’in kafesi. Başka bir kafe. Küçük, kitaplı, pencereleri buğulu. Baran’ın seçtiği yer. “Burada kimse kimseyi tanımaz” diyor.'],
      [N, 'İki kahve. Baran’ınki sade. Seninki sütlü. Baran sütlüyü sipariş eden kişiye hep şaşırır. “Kahveyi neden kahve olmaktan çıkarıyorsun?” diye soruyor. Bu, iki yılın ilk tartışması.'],
      ['baran', 'Bir şey söyleyeceğim. Bugün söyleme günü galiba. Babamın oğlu olduğumu öğrendin. Şimdi bir şey daha öğren.'],
      ['baran', 'Ben iki yıldır sabah altı buçukta değil, altıda çıkıyorum pastaneden. Yarım saat yolda oyalanıyorum. Merdivende denk gelelim diye. İki yıl.'],
      [N, 'İki yıl. Merdivende tesadüf sandığın her sabah. Her poğaça. Bir hamurcu, yarım saat kaldırımda yürümüş. Yağmurda da.'],
      [N, 'Kafenin penceresinde buğu. Baran parmağıyla buğunun üstüne bir şey çiziyor. Bir merdiven. Yedi basamak. En üstte iki çöp adam.'],
      [N, 'Merdiven ışığı otuz saniyede söner. Bu kafede ışık sönmüyor. Bu sefer karanlık bahanesi yok.'],
      [N, 'Kafede eski bir radyo çalıyor. Şarkı tanıdık. Baran fincanını bırakıp dinliyor. “Bu” diyor. “Annemin şarkısı.” Tesadüf mü? İstanbul’da tesadüfler bazen bir mahallenin bütün radyolarında aynı anda olur.'],
      [N, 'Garson ikinizi bir sevgili sanıyor, tatlıyı ortaya koyuyor, iki kaşıkla. Kimse düzeltmiyor. Baran kaşığı alıyor, sonra sana uzatıyor. “Sen başla” diyor. “Sen hep ilk yazıyorsun gruba.”'],
      [N, 'Baran’ın elleri masada, fincanın iki yanında. Yanık izi yukarı bakıyor. Bugün o izin hikâyesini anlattı. Şimdi sana bakıyor; bir sonraki hikâyeyi bekliyor gibi.']],
      ipucu: 'Bu kafede ışık sönmüyor. Ne yaptığın, merdivendeki o iki yılın nasıl devam edeceğini belirler.',
      choices: [
        { t: 'Masanın üstünden eğil, yanağını öp', to: 'e6', set: 'flort_yanak', guven: { baran: 1 }, toast: 'Baran fincanı devirdi. Sade kahve, masanın kenarından sütlüye aktı.' },
        { t: 'Elini yanık izinin üstüne koy: “İki yıl çok. Yarım saat yeter artık.”', to: 'e6', set: 'flort_el', guven: { baran: 1 }, toast: 'Baran güldü. “Yarım saat kaldırım. Tamam. Anlaştık.”' },
        { t: '“Önce bu bina, Baran. Sonra biz. Sırayla.”', to: 'e6', set: 'flort_bina', toast: 'Baran başını salladı. “Sıra. Tamam. Ben sıra beklemeyi bilirim.”' }] },

    e6: { set: 'bahce', mood: 'bahce', on: ['baran', 'gulsen', 'haldun', 'necati', 'hayriye'], lines: [
      [N, 'Yanağını öpüyorsun. Baran fincanı deviriyor. Sade kahve masanın kenarından sütlüye akıyor, karışıyor. “İşte” diyor Baran. “Sütlü oldu. Senin yüzünden.”', 'flort_yanak'],
      [N, 'Elini yanık izinin üstüne koyuyorsun. Baran gülüyor. “Yarım saat kaldırım. Tamam.” Sonra ciddileşiyor: “Ama bugün bahçeye beraber gidelim. Yan yana.”', 'flort_el'],
      [N, '“Sıra” diyor Baran. “Ben sıra beklemeyi bilirim. Pastanede bütün gece hamurun mayalanmasını beklerim.” Kahvesini bitiriyor. “Ama mayalanınca da beklemem.”', 'flort_bina'],
      [N, 'Akşam yedi. Arka bahçe. Dut ağacı, teneke saksılar, Hayriye Teyze’nin taburesi. Bu sefer bir tabure değil, yedi sandalye. Herkes kendi sandalyesini getirmiş.'],
      [N, 'Necati Bey yine kravatsız. Gülşen ve Haldun yan yana, iki ayrı sandalyede ama sandalyeler birbirine değiyor. Öğrenciler kapı eşiğinde, çekirdek çitliyor.'],
      [N, 'Tuncay Bey yok. Gruba yazdı: “Ailemle ilgili özel bir meseledir, katılmayacağım. Saygılarımla.” Saygılarımla. Bir müteahhit böyle bir kelimeyi kendi oğlunu satarken kullanıyor.'],
      [N, 'Baran bahçenin kapısında. Arkasında. Girmiyor. Eşikte. Herkes ona bakıyor. İki yıldır poğaça dağıttığı insanlar.'],
      [N, 'Gülşen grupta “casus” yazmıştı. Şimdi Baran’a bakmıyor. Saçıyla oynuyor. Saçı bugün sarı. Sarının anlamı: emin değilim.'],
      [N, 'Grupta onu savunmuştun. Haldun sana göz kırpıyor. Haldun da savunmuştu. Bahçede en az iki kişi Baran’ın yanında.', 'grup_baran_savun'],
      [N, 'Bahçeyi sen istemiştin. Herkes konuşsun demiştin. Şimdi herkes burada. Konuşacak kişi kapıda duruyor.', 'grup_baran_bekle'],
      [N, 'Grupta bir şey yazmamıştın. Kimse senin ne düşündüğünü bilmiyor. Gülşen sana bakıyor: “Sen ne diyon?” Sen ne diyorsun?', 'grup_baran_sus'],
      [N, 'Baran kafede, burada konuşacağına söz vermişti. Önce teyzesi, cesaret için. Şimdi eşikte. Cesaret kapının dışında kalmış gibi.', 'baran_anlatsin'],
      [N, 'Melek Teyze’nin sesli mesajı yolda gruba gitmişti. Herkes dinlemiş. Necati Bey dinlerken gözlüğünü çıkarmış. Gülşen iki kere dinlemiş. Bahçede o ses hâlâ dolaşıyor.', 'melek_ses'],
      [N, 'Cebinde Baran’ın peçetesi duruyor: imza, yıkım, ruhsat, dördüncü kat, iptal, dava. Sırası doğru. Bu akşam bu sırayı herkes duyacak.', 'g5_sira_dogru'],
      [N, 'Cebinde Baran’ın peçetesi duruyor. Oklar birbirine girmiş. Yıkım mı önceydi, ruhsat mı? Melek Teyze bilir. Melek Teyze burada değil.', 'g5_sira_karisik'],
      ['necati', 'Baran, oğlum. Gir. Burası senin de bahçen. Kiracı da olsan.'],
      [N, 'Necati Bey bunu söylüyor ve herkes ona bakıyor. Yönetici, müteahhidin oğlunu bahçeye davet ediyor. Bu binanın hiçbir sırası mantıklı değil, ama işliyor.'],
      [N, 'Dut ağacının altına biri bir lamba asmış. Uzatma kablosuyla, Haldun’un balkonundan. Lamba sallanıyor; herkesin yüzü bir aydınlanıp bir kararıyor.'],
      [N, 'Öğrencilerden biri telefonunu kaldırmış, video çekiyor. Gülşen bakınca indiriyor. Bu binada artık herkes kaydın ne demek olduğunu biliyor.'],
      [N, 'Doğan Bey görüntülü bağlı, telefon dut ağacının bir dalına dayanmış. Antalya’dan bağırıyor: “BARAN OĞLUM, SEN PASTACI MISIN? BANA BİR KUTU YOLLA.” Gerilim bir anlığına dağılıyor.'],
      [N, 'Öğlen sana “SEN NE DERSEN” yazmıştı. Şimdi daldan sana bakıyor. Bu akşam Antalya’nın oyu da senin ağzından çıkacak.', 'g5_dogan_vekil'],
      [N, 'Öğlen ona “önce dinle” yazmıştın. Doğan Bey bir kere bağırdı, sonra sustu. Daldaki telefonda yalnızca bir kulak görünüyor.', 'g5_dogan_dinler'],
      [N, 'Baran bir adım atıyor. Bahçeye. Herkesin bakışı üstünde. Bakışların bir kısmı sana kayıyor. Yanında durursan, onunla birlikte bakılırsın.']],
      ipucu: 'Baran bahçeye adım attı. Kimin onun yerine, kimin onunla, kimin ondan önce konuşacağını sen belirleyebilirsin.',
      choices: [
        { t: 'Yanına geç: “Baran’ın söyleyeceklerini ben de duydum. Hepsi doğru.”', to: 'e7', set: 'bahce_savun', guven: { baran: 1 }, adim: 'd5_baran.bahce', toast: 'Gülşen saçını bıraktı. Haldun bir sandalye çekti.' },
        { t: 'Geri çekil; Baran kendi anlatsın, sen sadece dinle', to: 'e7', set: 'bahce_baran_konus', guven: { komsu: 1 }, adim: 'd5_baran.bahce', toast: 'Baran anlattı. On dakika. Bir kere bile babası demedi. “Tuncay Bey” dedi.' },
        { t: '“Önce Hayriye Teyze konuşsun. Bu hikâye onunla başlıyor.”', to: 'e7', set: 'bahce_hayriye', toast: 'Bütün sandalyeler dut ağacının dibindeki tabureye döndü.' }] },

    e7: { set: 'bahce', mood: 'gece', on: ['hayriye', 'baran', 'necati', 'gulsen', 'haldun'], lines: [
      [N, 'Baran’ın yanında duruyorsun. Gülşen saçını bırakıyor. Haldun bir sandalye daha çekiyor. Baran oturuyor; ilk kez bu binanın bir toplantısında, bir sandalyede.', 'bahce_savun'],
      [N, 'Baran anlatıyor. On dakika. Bir kere bile “babam” demiyor. “Tuncay Bey” diyor. Bitirdiğinde Gülşen kalkıp ona bir mendil uzatıyor. Baran ağlamıyor. Mendili alıyor. Bu binada mendil, bir özürdür.', 'bahce_baran_konus'],
      [N, 'Bütün sandalyeler dut ağacına dönüyor. Hayriye Teyze. Taburesinde. Muhtar dizinde.', 'bahce_hayriye'],
      ['hayriye', 'Benim söyleyeceklerim var. Bir kere söyleyeceğim. Sonra yatacağım.'],
      [N, 'Teyze koltuğunun altından sararmış bir zarf çıkarıyor. Zarfın üstünde mürekkeple “1971” yazıyor. Zarftan kalın, kenarları yıpranmış bir kâğıt.'],
      ['hayriye', 'Bu bir sözleşme. Benim babam Rıfat Hacıoğlu ile kalfa Cevat Bey arasında. Bu bahçe bostandı. Babam bostanı verdi, karşılığında üç daire. Yazıyor, bakın. Üç.'],
      ['hayriye', 'Cevat binayı bitirdi. Üç değil iki daire verdi. Üçüncüsü “ortak alana gitti” dedi. Merdiven büyüdü dedi. Babam dava açacaktı, parası yetmedi. Kalbi yetmedi.'],
      [N, 'Ortak alana gitti. Elli beş yıl önce. Aynı hile. Brüt ve net. Sadece kelimeler eskiydi.'],
      ['hayriye', 'Bu iki daire benim. 3 ve 7. Yani iki oy. Bu çocuğun oturduğu ev benim. Nevin’in hatırına verdim. Ve şimdi diyorum ki: iki oyumu bu bina için kullanacağım. Bir kere. Doğru.'],
      [N, 'Sessizlik. Necati Bey hesap yapıyor, dudakları kıpırdıyor. Beş imza lazım. Tuncer, Necati, Doğan. Üç. Teyzenin iki oyu. Beş. Teyze bir cümleyle bütün dönüşümü yapabilir ya da bitirebilir.'],
      [N, 'Necati Bey’in elleri dizinde. Tuncay Bey’e beş imzayı sözünü vermişti. Teyze tek başına beşi getirebilir. Necati Bey bunu anlıyor ve yüzü bir anda yaşlanıyor.'],
      [N, 'Ve 1971 sözleşmesi. İpek görse ne derdi? “Tarih tekerrür eder, ama kâğıt da tekerrür eder.”'],
      [N, 'İlk gece bahçede sana bostanı anlatmıştı. Cevat’ın altın dişini. Babasına getirdiği baklavaları. Şimdi o hikâye bir kâğıt oldu, herkesin önünde.', 'bostan_sor'],
      [N, 'Kâğıdın altında iki imza. Biri kalın, köylü eliyle: Rıfat Hacıoğlu. Biri ince, süslü: Cevat Altan. Cevat Altan’ın imzası bir müteahhit imzası; Tuncay Bey’inkiyle aynı eğimde.'],
      [N, 'Gülşen kâğıda eğilip okuyor. “Üç daire” diye fısıldıyor. Haldun da eğiliyor. Elli beş yıllık bir sözleşmeye bütün bahçe eğiliyor; dut ağacı da eğiliyor gibi.'],
      [N, 'Teyze konuşurken Baran yanında duruyor. Teyze bir an elini Baran’ın koluna koyuyor. Kiracının değil; çırağının oğlunun koluna.'],
      [N, 'Teyze sana bakıyor. Bütün bahçe sana bakıyor. Teyze iki oyunu açıkladı. Ama kime vereceğini söylemedi. Söylemeden önce, sanki senden bir cümle bekliyor.']],
      ipucu: 'Teyzenin iki oyu bütün binanın kaderi. Ne önerdiğin, sezonun sonunda kimin binayı yapacağını belirler.',
      choices: [
        { t: '“Teyze, karar senin. Kimse sana baskı yapmasın. Ben de yapmam.”', to: 'e8', set: 'oy_hayriye_karar', delil: 's1971', guven: { komsu: 1 }, toast: 'Teyze başını salladı. “Bu yüzden annen gibisin.”' },
        { t: '“Teyze, yedi numaranın oyunu Baran’a sor. Orası onun evi.”', to: 'e8', set: 'oy_baran_sor', delil: 's1971', guven: { baran: 1 }, toast: 'Baran’ın nefesi kesildi. Teyze: “İyi fikir. Ama zor.”' },
        { t: '“Ya müteahhidi biz seçersek? Ya da kendimiz yaptırırsak? Kooperatif gibi.”', to: 'e8', set: 'kooperatif_fikri', delil: 's1971', guven: { komsu: 1 }, toast: 'Haldun: “Biz mi yapıcaz binayı?” Gülşen: “Neden olmasın?”' }] },

    e8: { set: 'bahce', mood: 'gece', on: ['gulsen', 'haldun'], lines: [
      ['hayriye', 'Bu yüzden annen gibisin. Annen de bana hiç baskı yapmazdı. Ben de ona her şeyi anlatırdım. Bu oyu daha kimseye söylemeyeceğim. Ama sana söz, doğru olanı.', 'oy_hayriye_karar'],
      [N, 'Teyze Baran’a dönüyor. “Yedi numara. Senin evin. Ne dersen o.” Baran’ın nefesi kesiliyor. “Teyze, ben kiracıyım.” “Sen Nevin’in oğlusun” diyor teyze. “Orada kiracı yok.”', 'oy_baran_sor'],
      [N, '“Kooperatif” diyorsun. Haldun “Biz mi yapıcaz binayı?” diyor. Gülşen “Neden olmasın?” diyor. Necati Bey yönetim defterini açıyor. İlk kez bir şey eklemek için değil, hesap yapmak için.', 'kooperatif_fikri'],
      [N, 'Necati Bey defterde rakamlar yazıyor. Yedi daire. Arsa değeri. İnşaat maliyeti. Banka kredisi. “Zor” diyor. “Ama imkânsız değil. Ben bankacıydım. İmkânsız nedir bilirim.”', 'kooperatif_fikri'],
      [N, 'Teyze kalkıyor, Muhtar’ı alıp içeri giriyor. Toplantı dağılmıyor. Kimse sandalyesini toplamıyor. Bahçede bir rahatlama var; bir sır daha az.'],
      [N, 'Gülşen ve Haldun sana yaklaşıyor. Birlikte. İki kişinin birlikte yaklaşması, bu binada iki yılda ilk kez oluyor.'],
      ['gulsen', 'Bir şey soracağız. Hakem gibi. Annen yapardı bunu. Sen yap.'],
      ['haldun', 'Yeni binada… iki 1+1 almıyoruz. Hesabı yaptık. Bu ayıp. Bir 3+1 alıyoruz. Ama…'],
      ['gulsen', 'Ama iki kapılı olsun istiyoruz. Bir salon, iki yatak odası, ama her odanın koridora ayrı kapısı. Mimar yapar mı böyle bir şey? Haldun saçmalık diyor.'],
      ['haldun', 'Saçmalık demedim. Pahalı dedim. Saçmalık başka.'],
      [N, 'İkisi birbirine bakıyor. Dokuzdaki kavgaların provası gibi. Ama bu sefer kavga değil. Bu sefer plan. Boşanmış iki insan, bir evde iki kapı istiyor. Birlikte ama ayrı.'],
      [N, 'Teyzeyle kiralık ev baktığınız gün Gülşen’e “birlikte tutalım” demiştin. Gülşen “Kanepe benim” demişti. Şimdi hatırlayıp gülüyor: “Senin kanepeden iyidir.”', 'kira_paylas'],
      [N, 'Bahçede lamba sallanmaya devam ediyor. Öğrenciler çekirdek kabuklarını bir poşete topluyor. Necati Bey poşeti tutuyor. Yönetici çöp topluyor. Bu da bir ilk.'],
      [N, 'Gülşen’in sarı saçı lambanın altında neredeyse beyaz görünüyor. Haldun’un bıyığı da. Lamba bir an ikisini yaşlı gösteriyor; birlikte yaşlanmış iki insan gibi.'],
      ['haldun', 'Bak, ben taksiciyim. Gece eve geç gelirim. Kapı ses yapar, o uyanır. Ayrı kapı olursa uyanmaz. Bunu düşünen var mı? Yok. Ben düşündüm.'],
      [N, 'Haldun’un taksi anahtarı boynunda sallanıyor. Gülşen eğilip düzeltiyor. Alışkanlık. İki yıl, yirmi iki yıl; eller bazı şeyleri unutmuyor.']],
      ipucu: 'İki kişi senden hakemlik istiyor. Neyi önerdiğin, 4 numaranın yeni binada nasıl yaşayacağını belirler.',
      choices: [
        { t: '“Tek ev, tek kapı. Belki bir gün yeniden.”', to: 'e9', set: 'cift_tek_ev', adim: 'd5_yan.cift', toast: 'Gülşen “Hadi ya” dedi. Haldun hiçbir şey demedi. Ama gülümsedi.' },
        { t: '“İki kapı. Mimar yapar. İpek de sözleşmeye yazdırır.”', to: 'e9', set: 'cift_iki_kapi', guven: { komsu: 1 }, adim: 'd5_yan.cift', toast: 'Gülşen Haldun’a döndü: “Gördün mü?” Haldun: “Pahalı dedim sadece.”' },
        { t: '“Bunu ben söyleyemem. Siz konuşun. Dokuzda.”', to: 'e9', set: 'cift_hakem_yok', toast: 'Saat dokuz. Bahçede, iki sandalyede, ilk kez gerçek bir konuşma.' }] },

    e9: { set: 'apartman', mood: 'gece', on: ['necati'], lines: [
      [N, '“Tek ev” diyorsun. Gülşen “Hadi ya” diyor. Haldun bir şey demiyor ama gülümsüyor; bıyığın altında saklı bir gülümseme. Gülşen onu görüyor. Konu kapanıyor. Ama açık kalıyor.', 'cift_tek_ev'],
      [N, '“İki kapı” diyorsun. Gülşen “Gördün mü?” diyor Haldun’a. Haldun “Pahalı dedim sadece” diyor. Sonra ikisi aynı anda gülüyor. İki kapı, tek gülüş.', 'cift_iki_kapi'],
      [N, '“Siz konuşun” diyorsun. Saat dokuz. Bahçede iki sandalye. Kavga yok. Konuşma var. Yarım saat sonra Gülşen sana bir mesaj atıyor: “Konuştuk. Ağladık. Kavga etmedik. İlk defa.”', 'cift_hakem_yok'],
      [N, 'Gece on bir. Merdiven. Necati Bey kapında. Elinde annenin tansiyon aleti. Hayır; kendi tansiyon aleti. Annenin aletinin aynısı. Annen ona da almış.'],
      ['necati', 'Ölçer misin? On beşi gelmedi ama… bugün gerekli gibi.'],
      [N, 'Mutfakta oturuyorsunuz. Manşeti koluna sarıyorsun. Pompalıyorsun. Necati Bey gözlerini kapatıyor. Rakam: on yedi buçuk, on bir. Yüksek. Annen olsa “Necati, tuzu bırak” derdi.'],
      [N, 'Necati Bey’in tansiyonunu ilk gün sokakta, bakkalın önünde ölçmeyi teklif etmiştin. Bugün o teklifin gecesi geldi.', 'tansiyon'],
      ['necati', 'Ben yöneticilikten çekiliyorum. Kırk yıl. Yeter. Tuncay’ı bu binaya ben getirdim. Teyzenin kapısına onu ben gönderdim. Grubuna ben ekledim.'],
      ['necati', 'Oğlumun borcu için kendi binamı sattım. Daha yıkılmadan. Annen olsa bana konuşmazdı. Belki konuşurdu. Konuşurdu. Ama kızardı.'],
      [N, 'Necati Bey kafede “bir hafta sus” demişti. Sustun. Bir hafta dolmadan kendisi konuşuyor. Bu belki de ilk gerçek yönetici kararı.', 'necati_soz'],
      [N, 'Protokolü gruba sen atmıştın. Necati Bey bunu biliyor. Ama şimdi kapında, tansiyon aletiyle. Kin değil, yorgunluk var yüzünde.', 'necati_ifsa'],
      [N, 'Necati Bey cebinden bir kâğıt çıkarıyor: İpek’in kartvizitini. “Aradım” diyor. “Yapılandırma dedi. Oğlanın borcu için. Belki olur.” Başka bir yol bakalım demiştin. Bakmış.', 'necati_yardim'],
      [N, 'Necati Bey’in eli manşetin içinde titriyor. Aletin ekranındaki rakamlar bir an duraksıyor, sonra tekrar düşüyor. Mutfakta sadece pompanın sesi ve takvimin hışırtısı.'],
      [N, 'Takvimde bugünün kutusu: “Necati — tansiyon” değil. Bugünün kutusu boş. Ama yarının kutusunda annenin yazısı: “Tülay’ı ara.” Ayın ilk pazarı değil. Annen bunu neden buraya yazmış?'],
      [N, 'Kırmızı kaplı Yönetim Defteri masada. Necati Bey defteri sana doğru itiyor. Bir yöneticinin defteri. 1998’den beri her kuruş.']],
      ipucu: 'Necati Bey defteri masaya bıraktı. Kabul edersen bir şey biter, etmezsen bir şey devam eder. Ya da üçüncü bir yol açılır.',
      choices: [
        { t: 'Kabul et: “Haklısın abi. Dinlen biraz.”', to: 'e10', set: 'necati_istifa_kabul', toast: 'Necati Bey ayağa kalktı. İlk kez terliklerini numarasız bıraktı.' },
        { t: '“Kal abi. Ama bu sefer bizim için. Tuncay için değil.”', to: 'e10', set: 'necati_kal', guven: { komsu: 1 }, adim: 'd5_yan.necati', toast: 'Necati Bey defteri geri aldı. Kapağını eliyle sildi.' },
        { t: '“Seçim yapalım. Herkes oy versin. Sen de aday ol istersen.”', to: 'e10', set: 'secim_oner', guven: { komsu: 1 }, adim: 'd5_yan.necati', toast: 'Necati Bey güldü. “Seçim mi? Bu binada?” Sonra: “Olabilir.”' }] },

    e10: { tel: { ad: 'Tülay', tur: 'dm' }, set: 'apartman', mood: 'gece', son: true, on: [], lines: [
      [N, 'Necati Bey kalkıyor. Kapıda terliklerine bakıyor; numaralı terlikler. Bırakıyor. Kendi ayakkabılarını giyip iniyor. Kırk yıl sonra numarasız bir adım.', 'necati_istifa_kabul'],
      [N, 'Necati Bey defteri geri alıyor. Kapağını eliyle siliyor. “Bizim için” diyor. “Tamam. Bu sefer annen gibi tutarım bu defteri. Her kuruş, herkes görsün.”', 'necati_kal'],
      [N, '“Seçim” diyorsun. Necati Bey gülüyor: “Bu binada mı? Kırk yıldır kimse aday olmadı.” Sonra kapıda dönüyor: “Ama sen olursan, ben oy veririm.”', 'secim_oner'],
      [N, 'Pazar bütün gün sessiz geçiyor. Bina dinleniyor. Baran pazar sabahı yine kapına poğaça bırakıyor. Bu sefer zile basıyor. Kısa, utangaç değil. Kısa ve emin.'],
      [N, 'Pazar gecesi on bir. Telefon. Ablan. Mesaj.'],
      [N, 'Tülay: “Yarın saat 10. Şişli 14. Noterlik. Hakan da gelecek. Tuncay Bey de. Gelmek istiyorsan gel. Karışma demiyorum artık. Ama karar benim.”'],
      [N, 'Ablana her şeyi anlatmıştın. Yetmiş sekiz, kırmızı alan. Yine de noter randevusu iptal olmamış. Ablan bir şey biliyor ki sen bilmiyorsun.', 'abla_hile_anlat'],
      [N, 'Ablana “noterde ben de olacağım” demiştin. Ablan şimdi bunu yazılı olarak hatırlatıyor. Bir davet ve bir uyarı.', 'abla_noter_dur'],
      [N, 'Ablanın telefonunu açmamıştın. Ablan bu mesajı yazmadan önce üç kez aramış. Cevapsız çağrılar ekranda üst üste duruyor.', 'abla_kapat'],
      [N, 'Sonra bir mail. Tuncer Yapı. Konu: Nilüfer Apartmanı Sözleşme Taslağı — Versiyon 5. Ek: kırk üç sayfa. Bir sayfa fazla.'],
      [N, 'İpek’ten mesaj, gece yarısını beş geçe: “V5’e baktım. Brüt yerine net yazmışlar, aferin. Ama madde 14 aynı. Ruhsattan başlıyor. Ceza yok. Teminat yok. Ve yeni sayfa: yirmi üç. Cayma bedeli. Masrafları müteahhit hesaplar. Yani matbaa hatası düzelmiş, hile kalmış.”'],
      [N, 'Mesajın son cümlesinde bir şey var. Karar benim. Ablan hayatında hiç “karar benim” dememişti. Hep “Hakan diyor ki” derdi. Bu cümle yeni.'],
      [N, 'Pencereden çatı katının ışığı yanıp sönüyor. Baran işe gitmemiş bu gece. Ya da gidecek, son bir kez pencereden bakıyor. Sana bakıyor olabilir mi? Olabilir.'],
      [N, 'Son bir mesaj daha. Bilinmeyen bir numaradan. Fotoğraf. Bir noterlik kapısı. Yarın sabah onun saati. Altında tek satır: “Ablan yarın imzalarsa ortağız. Tuncay.”']],
      gelecek: 'Yarın sabah onda, Şişli 14. Noterliği’nde, ablan annenin evinin yarısını satacak. Ya da satmayacak. Ve ablanın çantasında Hakan’ın bilmediği bir zarf var.' }
  }
};
