import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 4: "Vadesi Gelen" (2026-12 yeniden yazım)
// Hastane sabahı -> yalının bahçe kapısında Şahin -> bahçıvan kulübesi (ara) -> Kuzguncuk, Rıfat'ın evi -> ikiz sandık
// (ödeme defteri; k3_rifat_mektup ile mektubun ikinci nüshası) -> Hatice'nin zarfı (BÜYÜK) -> yalıda Bekir (BÜYÜK) -> Kenan kaybolur.
// Rıfat'ın defteri artık anlatıcıdan okunur (eski sürümde Rıfat sahnede yokken konuşuyordu).
// Kanon: Rıfat yalıyı 1984'te birikimi, Martı, Sarıyer'deki bağ ve Kumkapılı tefeci Halim Efendi'den Kuzguncuk evini teminat
//   göstererek aldığı parayla geri aldı; Kasım 1984'ten Mart 2004'e her ayın birinde Kumkapı'ya yürüyerek ödedi. Son makbuzu
//   Halim'in oğlu Bekir imzaladı. Rıfat Nisan 2004'te kulübede öldü. Hatice 22 yıldır Kuzguncuk evinin faturalarını ödüyor.
//
// Büyük kararlar (sonraki bölümler okur):
//   k4_zarf_ac / k4_zarf_kapali   Rıfat'ın "Hatice'ye" zarfı bu gece açıldı mı (açıldıysa Hatice gerçeği Rıfat'tan öğrendi,
//                                 hastaneye gitmedi, Kuzguncuk'ta kaldı; kapalıysa önlüğünü çıkarıp babaannenin başına gitti)
//   k4_borc_ustlen / k4_borc_kenan  Bekir'in senedi: oyuncu kefil oldu (bir hafta süre) / borç Kenan'ın üstünde kaldı
// Yalnızca bu bölümde: d_kenan_gordu / d_kenan_gormedi, d_sahin_dogru / d_sahin_yalan, d_bekle / d_nadide, d_kilit_kirik.
// Okunanlar: anahtar, kagit_*, k3_rifat_mektup / k3_rifat_ret, duydu_hatice, c_kenan.

export const cast = {
  bekir: { ad: 'Bekir', renk: 0x3a3632, sac: 0xb9b6b0, ek: ['ceket', 'biyik'] },
  sahin: { ad: 'Şahin', renk: 0x18181c, sac: 0x1c1410, ek: ['ceket'] },
  nadide: { ad: 'Nadide Hanım', renk: 0x7a5a6a, sac: 0xdcd8d2, ek: ['topuz', 'baston'] }
};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR: d0 soğuk açılış · d3 bahçıvan kulübesi (ara; bahce plakası) · d6 Hatice'ye ne gösteriyorsun (kanıt)
  //   d7b Bekir'in sorusu (süreli). Kanıtta koşulsuz eşyalar var: her yolda kazanılabilir.
  start: 'd0',
  onceki: [
    ['Dedenin defterinde 1984’ü oynadın: yalı bir gecede, dört papazla kaybedildi.'],
    ['Senedin altındaki boşluğu çizdin.', 'k3_senet_ciz'],
    ['Senedin altındaki boşluğu boş bıraktın.', 'k3_senet_bos'],
    ['Rıfat’la anlaştın: Hatice bir gün bir mektupla öğrenecek.', 'k3_rifat_mektup'],
    ['Rıfat’ın elini geri çevirdin. O yine de yalıyı geri aldı.', 'k3_rifat_ret'],
    ['Masada üçüncü bir sandalye vardı. Üstünde Müzeyyen oturuyordu.']],
  gorevler: [
    { id: 'y4_iz', ad: 'Hatice’nin izi', alt: 'Hatice “babamın evine” gitti. Rıfat’ın evi nerede, içinde ne var?',
      adimlar: [{ id: 'kulube', ad: 'Bahçıvan kulübesini ara' }, { id: 'kapi', ad: 'Mavi kapıdan içeri gir' }, { id: 'sandik', ad: 'İkiz sandığı aç' }, { id: 'hatice', ad: 'Hatice’yi konuştur' }],
      gerek: 3, odul: { guven: { hatice: +1 }, not: 'Hatice sana bir şey daha anlattı: Rıfat her ayın birinde Kumkapı’ya yürürdü.' } }],
  nodes: {
    d0: { set: 'kuzguncuk', mood: 'gece', soguk: true, lines: [
      [N, 'Kuzguncuk’ta dar bir yokuş, yokuşun ortasında boyası dökülmüş mavi bir kapı var.'],
      [N, 'Kapının tokmağında kırk yıllık bir pas var ama bu sabah biri onu tutmuş, pas avuç izi kadar silinmiş.'],
      [N, 'İçeriden bir sürgünün çekildiği duyuluyor. Kırk yıldır bu kapı hiç içeriden kilitlenmemişti.']],
      next: 'd1' },

    d1: { set: 'hastane', bolum: 'Bölüm 4 · Vadesi Gelen', mood: 'safak', on: ['kenan'], lines: [
      [N, 'Defteri kapattığında saat sekizi geçiyor. Müzeyyen’in o sandalyede ne aradığını defter söylemiyor; son sayfa yırtılmış.'],
      [N, 'Defterin arasındaki mendil kayıyor. Menekşe işlemesi, defterdeki bahçede Cevdet’in bulduğu mendilin aynısı.', 'c_bugun_mendil'],
      [N, 'Lavanta kokusu hâlâ parmaklarında. Defterdeki bahçe de aynı lavantayla kokuyordu.', 'c_bugun_kokla'],
      [N, 'Koridorun ucunda Kenan beliriyor. Dünkü gömleği üstünde, tıraşsız; ceketini sandalyeden alıp giyiyor.', '!c_kenan'],
      [N, 'Kenan yine geliyor. Bu sefer elinde iki simit var; birini sana uzatıyor.', 'c_kenan'],
      ['kenan', 'Gece bir işi halletmem lazımdı. Halledemedim. Babaannem?'],
      [N, '“Uyutuyorlar” diyorsun. Kenan başını sallıyor ama gözü defterde.'],
      ['kenan', 'Dedemin defteri mi o? 1984 yazıyor. Son sayfada ne var?']],
      ipucu: 'Kenan’a defteri gösterirsen bildiklerini paylaşırsın; gizlersen bugün yalnız yürürsün.',
      choices: [
        { t: 'Defteri uzat: “Babaannem o masadaymış. Üçüncü sandalyede.”', to: 'd1b', set: 'd_kenan_gordu', guven: { kenan: +1 }, toast: 'Kenan defteri iki eliyle tuttu.' },
        { t: 'Defteri çantana koy: “Henüz bitirmedim.”', to: 'd1b', set: 'd_kenan_gormedi', guven: { kenan: -1 }, toast: 'Kenan bir şey demedi. Çenesi kasıldı.' }] },

    d1b: { set: 'hastane', mood: 'safak', on: ['kenan'], lines: [
      ['kenan', 'Babaannem mi? Kumar masasında mı? Yok artık.', 'd_kenan_gordu'],
      [N, 'Kenan kasadaki zarfın satırında duruyor: Edirne’ye tek kişilik bir bilet. “Babaannem dedemi bırakıp gidecek miymiş?” diye soruyor. Cevabı sen de bilmiyorsun.', 'c_kasa_ac'],
      [N, 'Kenan dedenin zarfı açmadan cebinde taşıdığını okuyunca başını sallıyor. “Dedem açmamış” diyor. “Ben olsam açardım.”', 'c_kasa_al'],
      [N, 'Sayfayı iki kere okuyor, sonra defteri kapatıp sana geri veriyor. Elleri titriyor.', 'd_kenan_gordu'],
      ['kenan', 'Peki. Sen bilirsin. Bu evde herkes bir şey saklıyor, bir sen eksiktin.', 'd_kenan_gormedi'],
      [N, 'Telefonu çalıyor. Ekrana bakıp reddediyor, sonra tekrar çalınca kalkıyor.'],
      ['kenan', 'Şirkete gidiyorum. Akşama yalıda olurum. Biri gelir sorarsa ben yokum.'],
      [N, 'Koridorda uzaklaşırken iki kere omzunun üstünden geriye bakıyor. Takip edildiğini sanan biri gibi.'],
      [N, 'Hastaneden çıkarken vezneden adın okunuyor.']], next: 'd1v' },

    d1v: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Veznedeki görevli bir kâğıt uzatıyor: yoğun bakımın iki günlük ücreti. Kenan Bey’in kartı dün gece geçmemiş.'],
      [N, '“Bugün öğlene kadar ödenmezse başka bir hastaneye sevk yazmamız gerekebilir” diyor. Sesi kibar, kâğıt değil.'],
      [N, 'Kendi hesabında kırk bin lira var. Rakam otuz sekiz bin.']],
      ipucu: 'Bu kâğıdı kimin ödediğini Kenan da öğrenecek, babaannen de.',
      choices: [
        { t: 'Kendi kartını uzat. Hepsini öde.', to: 'd1w', set: 'd_hastane_ode', guven: { muzeyyen: +1, kenan: -1 } },
        { t: 'Kenan’ı ara: “Hastane ödenmemiş ağabey.”', to: 'd1w', set: 'd_hastane_kenan', guven: { kenan: +1 } },
        { t: '“Akşama kadar süre verin. Ailece konuşalım.”', to: 'd1w', set: 'd_hastane_sure' }] },

    d1w: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Kart makinesi uzun süre düşünüyor, sonra fişi veriyor. Hesabında iki bin lira kalıyor.', 'd_hastane_ode'],
      [N, 'Kenan ikinci çalışta açıyor. Bir süre susuyor. “Hallederim” diyor. “Öğlene kadar. Söz.”', 'd_hastane_kenan'],
      [N, 'Görevli kâğıdın köşesine bir saat yazıyor: 18.00. “Daha fazla olmaz” diyor.', 'd_hastane_sure'],
      [N, 'Kâğıdı katlayıp dedenin defterinin arasına, sayfaların en sonuna koyuyorsun. Çıkışa yürürken bankodaki hemşire seni durduruyor.']], next: 'd1c' },

    d1c: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Hemşire bir poşet uzatıyor: “Hatice Hanım gece bunu unuttu. Kimse almadı.” İçinde katlanmış bir önlük ve bir dua kitabı var.'],
      [N, 'Önlüğün cebinde bir vapur jetonu ve buruşmuş bir kâğıt duruyor. Kâğıtta bir semt adı yazıyor, gerisi silinmiş: “Kuzg...”'],
      [N, 'Telefonunda Selim’den bir mesaj: “Babam bu sabah bir avukatla görüştü. Perihan Sayar. Adını duydun mu?”', 'selim'],
      [N, 'Selim’den mesaj yok. Yalnızca bankadan otomatik bir hatırlatma: “Tahliyeye 8 gün.”', '!selim']],
      ipucu: 'Hatice’nin önlüğü sana bir yol gösteriyor. Onu yanında götürebilir ya da yerine bırakabilirsin.',
      choices: [
        { t: 'Önlüğü çantana koy. Hatice’ye götüreceksin.', to: 'd1d', set: 'd_onluk_sende', guven: { hatice: +1 } },
        { t: 'Önlüğü bankoya geri bırak: “Kendisi gelip alsın.”', to: 'd1d', set: 'd_onluk_banko', guven: { muzeyyen: +1 } }] },

    d1d: { set: 'sokak', mood: 'normal', on: [], lines: [
      [N, 'Taksi sahil yolundan yalıya doğru ilerliyor. Şoför radyoda bir türkü açmış, sesini kısmıyor.'],
      [N, 'Rıfat’ın bir evi olduğunu bilmiyordun. Kırk yıl bahçede yaşayan bir adamın Kuzguncuk’ta bir kapısı varmış.'],
      [N, 'Yalının yokuşunu çıkarken bahçe kapısının önünde siyah ceketli bir adam görüyorsun. Biri seni bekliyor.']], next: 'd2' },

    d2: { set: 'bahce', bolum: 'Yalının bahçe kapısı · 10.00', mood: 'normal', on: ['sahin'], lines: [
      [N, 'Adam genç; sigarasını gözünü senden ayırmadan söndürüyor.'],
      ['sahin', 'Kenan Bey’i arıyorum. Adım Şahin. Bekir Bey gönderdi.'],
      ['sahin', 'Bekir Bey bugünü unutmadı, onu söyleyin. Akşam altıda kendisi gelecek.'],
      [N, 'Ceketinin altından bir şey görünmüyor ama duruşu yeterince açık. Kenan’ın telefonuna gelen mesajı hatırlıyorsun: “Vade yaklaşıyor.”']],
      ipucu: 'Doğruyu söylersen Şahin gider. Yalan söylersen bir süre daha burada kalır.',
      choices: [
        { t: '“Kenan hastanede. Babaannemiz yoğun bakımda.”', to: 'd2b', set: 'd_sahin_dogru', toast: 'Şahin başını eğip “Geçmiş olsun” dedi.' },
        { t: '“Kenan diye birini tanımıyorum. Yanlış kapı.”', to: 'd2b', set: 'd_sahin_yalan', guven: { kenan: +1 }, toast: 'Şahin güldü. İnanmadı.' }] },

    d2b: { set: 'bahce', mood: 'normal', on: ['sahin'], lines: [
      ['sahin', 'Geçmiş olsun. Allah şifa versin. Ama vade vadedir, hastane dinlemez.', 'd_sahin_dogru'],
      ['sahin', 'Karahanlı Yalısı’nda Kenan Karahanlı’yı tanımıyorsunuz. Tamam. Ben de sizi görmedim o zaman.', 'd_sahin_yalan'],
      [N, 'Şahin kartını kapının demirine sıkıştırıp gidiyor. Kartta yalnızca bir telefon numarası ve Kumkapı yazıyor.'],
      [N, 'Kumkapı. Dedenin defterinde de vardı bu semt; Halim Efendi’nin semti.'],
      [N, 'Bahçenin ucundaki bahçıvan kulübesinin kapısı aralık. Rıfat öldüğünden beri kimse girmezdi, Hatice’den başka.']], next: 'd2c' },

    d2c: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Şahin’in arabası yokuşu dönerken kapının önünde bir motosiklet duruyor. Postacı bir zarf uzatıyor: icra dairesinden tebligat, Kenan Karahanlı adına.'],
      [N, '“İmza lazım” diyor. “Hane halkından biri yeter. İmzalamazsanız kapıya yapıştırırım, o da tebliğ sayılır.”'],
      [N, 'Zarfın köşesinde kırmızı bir damga var: “Tahliye.”']],
      ipucu: 'Bu zarf bir yolla Kenan’a ulaşacak. Hangi yolla ulaştığı onun yüzünde görünecek.',
      choices: [
        { t: 'İmzala, zarfı al.', to: 'd2d', set: 'd_teblig_imza' },
        { t: '“Kenan yok. Kapıya yapıştırın.”', to: 'd2d', set: 'd_teblig_kapi', guven: { kenan: -1 } },
        { t: 'Postacıya çay koy: “Bir dakika oturun, Kenan’ı arayayım.”', to: 'd2d', set: 'd_teblig_cay', guven: { kenan: +1 } }] },

    d2d: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Zarfı açıyorsun. Tahliye tarihi sekiz gün sonra; alacaklı olarak Bekir’in değil, bir bankanın adı yazıyor.', 'd_teblig_imza'],
      [N, 'Bankanın adının altında küçük harflerle bir not var: “Alacak devredilmiştir.” Kime devredildiği yazmıyor.', 'd_teblig_imza'],
      [N, 'Postacı zarfı bantla kapıya yapıştırıyor. Rüzgâr zarfın köşesini kaldırıp kaldırıp indiriyor.', 'd_teblig_kapi'],
      [N, 'Kenan telefonu açmıyor. Postacı çayını bitirip zarfı kapıya yapıştırıyor; giderken “Geçmiş olsun” diyor.', 'd_teblig_cay'],
      [N, 'Kulübenin kapısı hâlâ aralık. İçeriden bir saatin tik takı geliyor; Rıfat öleli yirmi yıl olmuş ama biri o saati kurmaya devam etmiş.']], next: 'd3' },

    d3: { set: 'bahce', mood: 'normal', lines: [
      [N, 'Kulübede toprak ve makine yağı kokusu var. Hatice’nin bir şey ararken bıraktığı izler her yerde.']],
      ipucu: 'Hatice buradan bir şey alıp çıktı. Geride kalan ne?',
      oyun: { tur: 'ara', soru: 'Kulübede Hatice’nin nereye gittiğini gösteren bir şey ara.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'kapi', ad: 'Taş duvar', t: 'Taş duvara çakılı bir çivide bir zarf asılı. İçinde Kuzguncuk’taki bir evin elektrik ve su faturaları var; yirmi iki yıldır Hatice ödüyor.' },
          { yer: 'sol_tarh', ad: 'Çiçek tarhı', t: 'Tarhın kenarına Rıfat’ın el yazısıyla bir kâğıt sıkıştırılmış: “Kapı sıkışıyor. İtme, kaldır.”' },
          { yer: 'sag_saksi', ad: 'Kırmızı çiçekler', t: 'Kırmızı çiçeklerin arasına tahtadan oyulmuş martılar dizilmiş. Bir tanesi eksik; toprakta yeri duruyor.' },
          { yer: 'yol', ad: 'Toprak yol', bos: true, t: 'Toprak yolda bir kedi yatıyor. Kalkmaya hiç niyeti yok.' },
          { yer: 'sacak', ad: 'Ağaç', bos: true, t: 'Ağacın dalında bir kırlangıç yuvası. Boş.' }],
        sonucMetni: { tamam: 'Faturaların üstünde bir adres yazıyor: Kuzguncuk, mavi kapılı ev.', eksik: 'Faturalardan birinde adresi seçiyorsun, gerisi tozun içinde kalıyor.' } },
      choices: [
        { t: 'Adresi buldun.', to: 'd3k', sonuc: 'tamam', adim: 'y4_iz.kulube', set: 'd_fatura' },
        { t: 'Adresi zor seçtin.', to: 'd3k', set: 'd_fatura_yarim' }] },

    d3k: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Faturanın altında tozlu bir gazete küpürü var: Ekim 1984, “Tarabya’da kumar baskını: gazino mühürlendi.”'],
      [N, 'Fotoğrafta kelepçeli iki adam var. Birinin uzun parmakları kameraya dönük; altında adı yazıyor: krupiye Vahap Ş.'],
      [N, 'Rıfat bu küpürü kırk yıl saklamış, bir fatura destesinin altında.']],
      ipucu: 'Rıfat bu kâğıdı kimseye göstermedi. Sen kime göstereceksin?',
      choices: [
        { t: 'Küpürü katla, çantana koy.', to: 'd3l', set: 'd_kupur_al' },
        { t: 'Fotoğrafını çek, Selim’e gönder: “Bu adamı tanıyor musun?”', to: 'd3l', set: 'd_kupur_selim', guven: { selim: +1 } },
        { t: 'Küpürü olduğu yere bırak.', to: 'd3l', set: 'd_kupur_birak', guven: { hatice: +1 } }] },

    d3l: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Küpür çantanda, dedenin defterinin arasında. Kulübeden çıkarken kapıyı arkandan çekiyorsun.', 'd_kupur_al'],
      [N, 'Fotoğraf gidiyor. Selim’in ekranında “yazıyor” bir beliriyor, bir kayboluyor; cevap gelmiyor.', 'd_kupur_selim'],
      [N, 'Küpürü faturaların altına geri koyuyorsun. Rıfat kırk yıl neyi sakladıysa yerinde dursun.', 'd_kupur_birak'],
      [N, 'Faturadaki adres Kuzguncuk. Vapura yetişirsen bir saat sonra oradasın. Kapı numarası on yedi, kapının rengi mavi.']], next: 'd4' },

    d4: { set: 'kuzguncuk', bolum: 'Kuzguncuk · 13.00', mood: 'normal', on: ['nadide'], lines: [
      [N, 'Kuzguncuk’ta yokuşun ortasında, boyası dökülmüş mavi bir kapı buluyorsun. Faturadaki adres bu.'],
      [N, 'Kapıyı itiyorsun, açılmıyor. Kaldırıp itmeyi deniyorsun; içeriden sürgülü.'],
      [N, 'Karşı evin penceresinden bastonlu, ak saçlı bir kadın sesleniyor.'],
      ['nadide', 'O kapı kırk yıldır hiç kilitlenmezdi evladım. Bu sabah bir hanım geldi, içeri girip sürgüledi.'],
      [N, 'Basamakta iki simit kâğıdı ve boş bir karton bardak duruyor. Nadide Hanım çenesiyle gösteriyor: “Bir genç bey de bekledi sabah. Hanım ona çay verdi.”', 'c3_selim_bekle'],
      [N, 'Nadide Hanım ekliyor: “Sabah bir genç bey kapının altından bir kâğıt itti. Sonra kâğıt geri çıktı.”', 'c3_selim_not'],
      ['nadide', 'Rıfat Efendi’nin evi orası. Ben Nadide. Kırk yıl karşılıklı oturduk, bir kere bile içine girmedim.']],
      ipucu: 'Kapının önünde beklemek sabır ister. Nadide Hanım’ı dinlemek başka bir kapı açar.',
      choices: [
        { t: 'Kapının önüne otur. “Hatice, benim. Açana kadar buradayım.”', to: 'd5f', set: 'd_bekle', adim: 'y4_iz.kapi', guven: { hatice: +1 }, toast: 'Yarım saat sonra sürgü çekildi.' },
        { t: 'Nadide Hanım’ın kapısına git: “Rıfat Efendi’yi anlatır mısınız?”', to: 'd4b', set: 'd_nadide', toast: 'Nadide Hanım çay koydu.' }] },

    d4b: { set: 'kuzguncuk', mood: 'normal', on: ['nadide'], tepki: [
      { satir: 2, secenekler: [{ t: 'Neden yürüyerek?', y: 1, cevap: 'Parası vapura yetmezdi herhalde. Ya da yetsin istemezdi.' }, { t: '(çayını iç)', y: 0 }, { t: 'Kumkapı uzak.', y: 0, cevap: 'Uzak. Yirmi yıl gitti geldi.' }] }],
      lines: [
      [N, 'Nadide Hanım’ın evi naftalin ve kolonya kokuyor. Önüne ince belli bir bardak koyuyor.'],
      ['nadide', 'Rıfat Efendi her ayın biri sabah karanlığında çıkardı. Elinde bir zarf, ayağında hep aynı ayakkabı.'],
      ['nadide', 'Kumkapı’ya yürürdü. Yirmi yıl. Bir kere sordum, “Borcum var Nadide Hanım” dedi. Kimin borcu, demedi.'],
      ['nadide', 'O kız da her pazar gelir, bahçeyi sular, içeri girmez. Bugün ilk kez girdi.'],
      [N, 'Nadide Hanım’ın penceresinden mavi kapı görünüyor. Kapı aralanıyor; Hatice eşikte durmuş, sana bakıyor.']], next: 'd5f' },

    d5f: { set: 'kuzguncuk_oda', mood: 'normal', on: ['hatice'], lines: [
      [N, 'Hatice kenara çekilip seni içeri alıyor. Kapının arkasındaki çivide solmuş bir fotoğraf asılı: kırklarında bir Rıfat, yanında kucağında bebeğiyle genç bir kadın.'],
      [N, 'Köşesine mürekkeple yazılmış: “Saliha ve Hatice, 1967.” Hatice fotoğrafa bakmamak için başını çeviriyor.']],
      ipucu: 'Hatice kırk yıl bu kapının arkasını görmedi. Bu fotoğrafı ona nasıl göstereceğin sana kalmış.',
      choices: [
        { t: '“Annen mi bu Hatice?”', to: 'd5g', set: 'd_saliha_sor', guven: { hatice: -1 } },
        { t: 'Fotoğrafı çividen al, Hatice’nin eline ver.', to: 'd5g', set: 'd_saliha_ver', guven: { hatice: +1 } },
        { t: 'Bir şey sorma. Fotoğrafa bakıp geç.', to: 'd5g', set: 'd_saliha_sus' }] },

    d5g: { set: 'kuzguncuk_oda', mood: 'normal', on: ['hatice'], lines: [
      ['hatice', 'Annem. Ben bir yaşındayken öldü. Bu fotoğrafı ilk kez görüyorum; kırk yıl bu kapının arkasındaymış.', 'd_saliha_sor'],
      [N, 'Hatice fotoğrafı iki eliyle alıyor. Uzun süre bakıyor, sonra hırkasının iç cebine koyuyor.', 'd_saliha_ver'],
      ['hatice', 'Sonra {kh}. Şimdi değil.', 'd_saliha_sus'],
      [N, 'Divanın başucunda Rıfat’ın gözlüğü katlanmış duruyor. Camlarında ince bir toz var; yirmi yıldır kimse dokunmamış.'],
      [N, 'Sobanın üstündeki çaydanlık soğumuş. Hatice sobayı yakmayı unutmuş, ya da yakmak istememiş.']], next: 'd5' },

    d5: { set: 'kuzguncuk_oda', bolum: 'Rıfat’ın evi', mood: 'normal', on: ['hatice'], lines: [
      [N, 'İçerisi tek oda. Bir divan, bir soba, duvarda Hatice’nin ilkokul diploması çerçevelenmiş.'],
      [N, 'Hatice’nin önlüğünü çantandan çıkarıp uzatıyorsun. Hatice önlüğe bakıyor ama almıyor.', 'd_onluk_sende'],
      [N, 'Odanın ortasında mahzendeki sandığın ikizi duruyor. Aynı ceviz, aynı demir köşeler, kilidinde aynı pirinç çapa.'],
      ['hatice', 'Kırk yıl bu sandığın burada olduğunu bilmedim. Rıfat Efendi kimseyi içeri almazdı. Beni bile.'],
      ['hatice', 'Anahtarım yok artık. Hastanede bıraktım.'],
      [N, 'Boynundaki zincir ağırlaşıyor. Anahtar sende.', 'anahtar'],
      [N, 'Anahtar hastanede, Hatice’nin sandalyesinde kaldı. Sobanın yanında bir demir maşa duruyor.', '!anahtar']],
      ipucu: 'Bu sandığı açmanın bir yolu var. Ama açtıktan sonra içindekini kimin okuyacağı ayrı bir soru.',
      choices: [
        { t: 'Anahtarı boynundan çıkar, Hatice’nin avucuna koy. “Sen aç.”', to: 'd5b', if: 'anahtar', adim: 'y4_iz.sandik', set: 'd_hatice_acti', guven: { hatice: +1 }, toast: 'Hatice anahtarı kilide soktu.' },
        { t: 'Anahtarla kendin aç.', to: 'd5b', if: 'anahtar', adim: 'y4_iz.sandik', set: 'd_sen_actin', toast: 'Kilit tıkladı.' },
        { t: 'Maşayı al, kilidi kır.', to: 'd5b', if: '!anahtar', adim: 'y4_iz.sandik', set: 'd_kilit_kirik', guven: { hatice: -1 }, toast: 'Pirinç çapa yere düştü. Hatice onu cebine koydu.' },
        { t: '“Kırmayalım. Hastaneden anahtarı getiririm.”', to: 'd5b', if: '!anahtar', adim: 'y4_iz.sandik', set: 'd_bekledin', guven: { hatice: +1 }, toast: 'Hatice başını iki yana salladı ve maşayı kendisi aldı.' }] },

    d5b: { set: 'kuzguncuk_oda', mood: 'normal', on: ['hatice'], lines: [
      [N, 'Kapak gıcırdayarak açılıyor. İçinde katlanmış giysiler, bir kasket ve kalın, siyah kaplı bir defter var.'],
      [N, 'Defterin her sayfası aynı: bir tarih, bir tutar, bir imza. Kasım 1984’ten başlıyor, her ayın birinde.'],
      [N, 'İmzaların yanında hep aynı isim: Halim Efendi, Kumkapı. Son sayfada Mart 2004 yazıyor ve imza değişmiş: Bekir.'],
      [N, 'Rıfat yalıyı bir gecede geri almamış. Yetmeyen parayı bir tefeciden almış, bu evi teminat göstermiş ve yirmi yıl her ay yürüyerek ödemiş.'],
      [N, 'Defterin ilk sayfasının köşesinde Rıfat’ın eğri yazısı var: “Bey bilmeyecek. Hanım bilmeyecek. Hatice hiç bilmeyecek.”'],
      [N, 'Defterin altında ikinci bir zarf daha var: dedenin el yazısı, mahzendeki mektubun aynısı. Üstünde “İkinci nüsha” yazıyor.', 'k3_rifat_mektup'],
      [N, 'Ve en dipte, Hatice’nin adı yazılı, mühürlenmiş bir zarf.']], next: 'd6' },

    d6: { set: 'kuzguncuk_oda', mood: 'normal', on: ['hatice'], lines: [
      [N, 'Hatice zarfı alıyor ama açmıyor. Divana oturup dizlerine koyuyor; bir şey söylemesi için bir şey görmesi lazım.']],
      ipucu: 'Hatice’yi konuşturan şey kâğıt değil. Ona Rıfat’ı hatırlatan bir şey göster.',
      oyun: { tur: 'kanit', kim: 'hatice', soru: 'Hatice’ye ne gösteriyorsun?', esyalar: [
        { id: 'not', ad: 'Rıfat’ın notu', t: '“Kapı sıkışıyor. İtme, kaldır.”', sonuc: 'dogru', tepki: 'Hatice notu görünce gülüyor, sonra gülmesi ağlamaya dönüyor. “Bunu bana her pazar söylerdi.”' },
        { id: 'fatura', ad: 'Faturalar', t: 'Yirmi iki yıllık faturalar.', sonuc: 'yanlis', tepki: 'Hatice faturaları geri itiyor. “Onları ben ödedim. Biliyorum.”' },
        { id: 'marti', ad: 'Tahta martı', t: 'Rafta eksik olan martı Hatice’nin cebinde mi?', sonuc: 'komik', tepki: 'Hatice cebinden eksik martıyı çıkarıyor. “Bunu ben aldım. Sen de görmüşsün.”' }],
        sonucMetni: { dogru: 'Hatice anlatmaya başlıyor.', yanlis: 'Hatice susuyor, ama zarfı bırakmıyor.', komik: 'İkiniz de martıya bakıyorsunuz. Buz biraz çözülüyor.' } },
      choices: [
        { t: 'Hatice’yi konuşturdun.', to: 'd6b', sonuc: 'dogru', adim: 'y4_iz.hatice', guven: { hatice: +1 } },
        { t: 'Hatice biraz yumuşadı.', to: 'd6b', set: 'd_hatice_sus' }] },

    d6b: { set: 'kuzguncuk_oda', mood: 'normal', on: ['hatice'], tepki: [
      { satir: 1, secenekler: [{ t: 'O seni çok severdi.', y: 1, cevap: 'Bilirim. Sevgisini de saklardı.' }, { t: '(elini tut)', y: 1 }, { t: 'Ne değişecek?', y: -1, cevap: 'Hiçbir şey. Her şey.' }] }],
      lines: [
      [N, 'Hatice zarfı dizinin üstünde çeviriyor. Mühür Rıfat’ın kasketindeki rozetle basılmış.'],
      ['hatice', 'Babam sandığım adam dedemmiş. “Beyim” dediğim adam da babammış. Kırk yıl bir mutfakta böyle yaşadım.'],
      ['hatice', 'Bu zarfı açarsam Rıfat Efendi’nin sesini bir kere daha duyacağım. Açmazsam hep susacak.'],
      ['hatice', 'Hanımım hastanede. Gözünü açınca karşısında kimi görecek? Kalfasını mı, kocasının kızını mı?'],
      [N, 'Sana bakıyor. Kırk yıldır bu evde kimse ona ne yapacağını sormadı; şimdi soruyu o soruyor.'],
      [N, 'Hatice’nin eli hırkasının cebine gidiyor; annesinin fotoğrafı orada.', 'd_saliha_ver'],
      [N, 'Hatice’nin gözü bir an kapının arkasındaki çiviye kayıyor, sonra yeniden zarfa dönüyor.', 'd_saliha_sor']],
      ipucu: 'Zarfı açarsa gerçeği Rıfat’ın ağzından duyar. Açmazsa onu babaannenin ağzından duymayı bekler.',
      choices: [
        { t: '“Aç Hatice. Onun sesini duymaya hakkın var.”', to: 'd6c', set: 'k4_zarf_ac', guven: { hatice: +1, muzeyyen: -1 }, toast: 'Hatice mührü kırdı.',
          buyuk: 'Hatice Rıfat’ın zarfını açtı. Gerçeği kimseden değil, onun ağzından duydu.' },
        { t: '“Açma. Önce Hanımın gözüne bak. Onu ondan duy.”', to: 'd6c', set: 'k4_zarf_kapali', guven: { muzeyyen: +1 }, toast: 'Hatice zarfı önlüğünün cebine koydu.',
          buyuk: 'Hatice zarfı açmadı. Gerçeği babaannenin ağzından duymayı bekleyecek.' }] },

    d6c: { set: 'kuzguncuk_oda', mood: 'normal', on: ['hatice'], lines: [
      [N, 'Hatice mektubu sesli okuyor. Rıfat’ın eğri yazısı tek sayfa: “Kızım, seni ben büyüttüm ama baban ben değilim. Annen Saliha, baban Bey.”', 'k4_zarf_ac'],
      [N, '“Yalı senin. Kâğıtta da benim adım var, benden sonra senin. Kimseye borçlu değilsin. Bunu bilesin diye yazdım. Kalfalık senin işindi, kimliğin değil.”', 'k4_zarf_ac'],
      ['hatice', 'Kalfalık işimdi, kimliğim değil. Bunu kırk yıl sonra mı söylüyor?', 'k4_zarf_ac'],
      [N, 'Hatice mektubu katlayıp önlüğünün cebine koyuyor. Sonra önlüğü çıkarıp divanın üstüne bırakıyor.', 'k4_zarf_ac'],
      ['hatice', 'Ben bu gece burada kalacağım {kh}. Babamın evinde. Bir gece olsun burada uyuyayım.', 'k4_zarf_ac'],
      [N, 'Hatice zarfı cebine koyup önlüğünü çıkarıyor, katlıyor, sandığın üstüne bırakıyor.', 'k4_zarf_kapali'],
      ['hatice', 'Hastaneye gidiyorum. Hanımım gözünü açınca ilk beni görecek. Kalfasını değil.', 'k4_zarf_kapali'],
      [N, 'Telefonun titriyor. Kenan yazmış: “Yalıya gel. Hemen.”']], next: 'd6v' },

    d6v: { set: 'vapur_guverte', mood: 'normal', on: [], lines: [
      [N, 'Kuzguncuk iskelesinden Boğaz’ın yukarısına giden ilk vapura biniyorsun.'],
      [N, 'Turnikeden Hatice’nin önlüğünden çıkan jetonla geçiyorsun.', 'd_onluk_sende'],
      [N, 'Yanındaki koltukta pazar filesiyle bir teyze oturuyor. Seni bir süre süzüp “Sen Karahanlıların torunu değil misin?” diyor.'],
      [N, '“Yalıyı satıyormuşsunuz” diye ekliyor, sesini hiç alçaltmadan. “Otelcilerin adamları geçen hafta bahçeyi metreyle ölçmüş. Bizim gelinin kardeşi görmüş.”']],
      ipucu: 'Vapurda söylenen her şey akşama Boğaz’ın iki yakasına da yayılır.',
      choices: [
        { t: '“Satılık değil teyze. Kimseye satılmayacak.”', to: 'd6w', set: 'd_vapur_ilan', guven: { muzeyyen: +1 } },
        { t: '“Ne zaman ölçmüşler? Kaç kişiydiler?”', to: 'd6w', set: 'd_vapur_sor' },
        { t: '“Yanlış kişi teyze. Ben Karahanlı değilim.”', to: 'd6w', set: 'd_vapur_inkar', guven: { muzeyyen: -1 } }] },

    d6w: { set: 'vapur_guverte', mood: 'normal', on: [], lines: [
      [N, 'Teyze dudak büküyor ama arkadaki iki kadın başını sallıyor. Vapur Kandilli’ye yanaşırken biri “Kolay gelsin evladım” diyor.', 'd_vapur_ilan'],
      [N, '“Salı günüydü” diyor teyze. “Üç kişi. Biri yaşlıca, bıyıklı, kravatlı. Arabadan hiç inmedi, camdan baktı.”', 'd_vapur_sor'],
      [N, 'Teyze “Benziyorsun ama” diyor ve filesini dizine çekiyor. Yolun geri kalanında sana bir daha bakmıyor.', 'd_vapur_inkar'],
      [N, 'Kandilli iskelesinde taksiye biniyorsun; şoföre yalının adını söylemen yetiyor. Kenan’dan bir mesaj daha: “Neredesin?”']], next: 'd6x' },

    d6x: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Yalının bahçe kapısında bir çiçekçi kamyoneti duruyor. Çocuk kucağında kocaman beyaz bir orkideyle bekliyor.'],
      [N, 'Kartta yaldızlı bir logo, altında tek satır: “Hanımefendiye geçmiş olsun. Teklifim geçerli. N. A.”'],
      [N, 'Çocuk imza için kalemini uzatıyor. Salondan Kenan’ın sesi geliyor; biriyle konuşuyor, sesi gergin.']],
      ipucu: 'Bu orkideyi Nevzat Arslan gönderdi. Ona ne döneceği bir gün kapında karşına çıkacak.',
      choices: [
        { t: '“Geri götür. Gönderene de geldiği gibi döndüğünü söyle.”', to: 'd6y', set: 'd_orkide_iade', guven: { muzeyyen: +1 } },
        { t: 'İmzala, orkideyi babaannenin boş sandalyesinin yanına koy.', to: 'd6y', set: 'd_orkide_salon' },
        { t: 'Orkideyi al, iskeleye yürü, suya bırak.', to: 'd6y', set: 'd_orkide_deniz', guven: { kenan: +1 } }] },

    d6y: { set: 'bahce', mood: 'normal', on: [], lines: [
      [N, 'Çocuk omuz silkip orkideyi kamyonete geri koyuyor. “Abi bana kızar” diyor, ama motoru çalıştırıyor.', 'd_orkide_iade'],
      [N, 'Orkide babaannenin boş sandalyesinin yanında duruyor. Kart saksının toprağına batırılmış, yaldızı ışıkta parlıyor.', 'd_orkide_salon'],
      [N, 'Orkide saksısıyla birlikte suya düşüyor, bir süre yüzüyor, sonra akıntı onu Rumeli kıyısına doğru götürüyor.', 'd_orkide_deniz'],
      [N, 'Salonun kapısı aralık. İçeride Kenan’dan başka iki kişi daha var; birinin sesini tanımıyorsun, ötekinin sesi sabah bahçe kapısındaydı.']], next: 'd7' },

    d7: { set: 'yali', bolum: 'Yalı · 18.00', mood: 'gergin', on: ['bekir', 'sahin', 'kenan'], lines: [
      [N, 'Yalının salonunda babaannenin sandalyesinde yaşlı bir adam oturuyor. Gri bıyıklı, ceketinin düğmeleri iliklenmiş.'],
      [N, 'Şahin kapının yanında duruyor. Kenan piyanonun başında, sırtı duvara dayalı, beti benzi atmış.'],
      [N, 'Piyanonun üstünde sabah açtığın tebligat duruyor. Kenan zarfı görmüş ama dokunmamış.', 'd_teblig_imza'],
      [N, 'Kenan’ın elinde kapıdan söktüğü tebligat var, buruşturup avucunda sıkmış.', 'd_teblig_kapi'],
      [N, 'Kenan’ın elinde kapıdan söktüğü tebligat var. Seni görünce “Postacıya çay mı verdin?” diye fısıldıyor; neredeyse gülüyor.', 'd_teblig_cay'],
      ['bekir', 'Ben Bekir. Kumkapı’dan. Babam Halim Efendi’yi bilirsiniz belki.'],
      ['bekir', 'Ağabeyiniz sekiz ay önce benden para aldı. Teminat bu evin menkulleri: piyano, portre, gümüşler, yemek takımı. Vade bugün.'],
      ['kenan', 'Parayı bankanın taksitleri için aldım. Ev gitmesin diye.'],
      ['bekir', 'Bankaya üç aydır tek kuruş yatmamış Kenan Bey. Ben sordum. Para nereye gitti?'],
      [N, 'Kenan cevap vermiyor. Bakışları piyanodan portreye, portreden sana geçiyor.']],
      next: 'd7b' },

    d7b: { set: 'yali', mood: 'gergin', on: ['bekir', 'kenan'], lines: [
      [N, 'Rıfat’ın ödeme defteri çantanda. Son sayfadaki imza bu adamın imzası.'],
      ['bekir', 'Bu gece ya parayı alırım ya eşyaları. Ya da biri imza atar, bir hafta beklerim. Kim imza atacak?'],
      [N, 'Kenan’ın ağzı açılıyor ama ses çıkmıyor. Bekir sana bakıyor.']],
      ipucu: 'Kefil olursan Kenan’ın yükü senin de yükün olur. Olmazsan Kenan bu gece yalnız kalır.',
      sure: 12,
      choices: [
        { t: 'Kalemi al: “Kefil benim. Bir hafta.”', to: 'd8', set: 'k4_borc_ustlen', guven: { kenan: +2, muzeyyen: -1 }, toast: 'Bekir senedi katladı.',
          buyuk: 'Kenan’ın borcuna kefil oldun. Bekir artık senin de kapını çalacak.' },
        { t: 'Kenan’a dön: “Bu senin imzan ağabey. Sen konuş.”', to: 'd8', set: 'k4_borc_kenan', guven: { kenan: -1 }, varsayilan: true, toast: 'Kenan gözlerini yere indirdi.',
          buyuk: 'Kenan’ın borcunu ona bıraktın. Bu gece kendi başının çaresine bakacak.' }] },

    d8: { set: 'yali', mood: 'gece', on: ['bekir', 'kenan'], lines: [
      [N, 'Bekir senedi cebine koyup kalkıyor. “Bir hafta” diyor. “Rıfat Efendi de bir hafta derdi. Yirmi yıl sürdü.”', 'k4_borc_ustlen'],
      [N, 'Rıfat’ın defterini Bekir’e gösteriyorsun. Bekir son sayfadaki imzasına uzun uzun bakıyor ama hiçbir şey söylemiyor.', 'k4_borc_ustlen'],
      ['bekir', 'Yarın akşam yine gelirim Kenan Bey. Şahin kapıda bekler.', 'k4_borc_kenan'],
      [N, 'Bekir’in arabası yokuştan iniyor. Kenan piyanonun kapağını kapatıyor, parmaklarını kapağın üstünde tutuyor.'],
      [N, 'Kenan sandalyenin yanındaki orkideye bakıp kartı okuyor. Hiçbir şey söylemeden saksıyı kapının dışına koyuyor.', 'd_orkide_salon'],
      ['kenan', 'Biraz hava alacağım. Babaanneme söyleme.'],
      [N, 'Ceketini almadan çıkıyor. Bahçe kapısında arabasının farları yanıyor, sonra yokuşun dibinde kayboluyor.'],
      [N, 'Yalı bomboş. Hatice hastanede, babaannenin başında.', 'k4_zarf_kapali'],
      [N, 'Yalı bomboş. Hatice Kuzguncuk’ta, babasının evinde.', 'k4_zarf_ac'],
      [N, 'Telefonu elinde tutuyorsun. Bu gece kimi arayacaksın?']],
      ipucu: 'Gece yalnız geçmeyecek. Kimi ararsan yarın sabah yanında o olacak.',
      choices: [
        { t: 'Hatice’yi ara.', to: 'd9', set: 'd_gece_hatice', guven: { hatice: +1 } },
        { t: 'Selim’i ara.', to: 'd9', set: 'd_gece_selim', guven: { selim: +1 } },
        { t: 'Kimseyi arama. Kenan’ın çalışma odasındaki çekmeceye bak.', to: 'd9', set: 'd_gece_cekmece', guven: { kenan: -1 } }] },

    d9: { set: 'sariyer_sahil', bolum: 'Sarıyer · 23.40', mood: 'gece', on: [], son: true, lines: [
      [N, 'Hatice ilk çalışta açıyor: “Kenan Bey’i buldunuz mu?” Sen bir şey söylemeden biliyor.', 'd_gece_hatice'],
      [N, 'Selim’in sesi uykulu değil: “Babamın arabası bu akşam Sarıyer’e gitti. Kenan’la ilgisi var mı bilmiyorum.”', 'd_gece_selim'],
      [N, 'Çekmecede banka dekontları yok. Bir tek, Sarıyer’de bir otoparkın aylık abonman kartı var.', 'd_gece_cekmece'],
      [N, 'Telefonuna Selim’in cevabı düşüyor; küpürün fotoğrafının altına yazmış: “Vahap. Babamın şoförü. Yirmi yıldır.”', 'd_kupur_selim'],
      [N, 'Vapurdaki teyzenin sözleri aklında: yaşlıca, bıyıklı, kravatlı, arabadan hiç inmeyen bir adam.', 'd_vapur_sor'],
      [N, 'Gece yarısına yirmi kala telefon yine çalıyor. Arayan Sarıyer Karakolu.'],
      [N, 'Sahilde, deniz kenarında Kenan’ın arabası bulunmuş. Kapısı açık, motoru çalışıyor, içinde kimse yok.'],
      [N, 'Polis memuru son bir şey söylüyor: “Kumda iki kişinin ayak izi var.”']],
      gelecek: 'Gelecek bölümde: Kumdaki İzler. Kenan’ın arabasında kimin kartviziti var?' }
  }
};
