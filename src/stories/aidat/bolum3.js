import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 3: "Kediler Ne Gördü"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: ev (7 numara sabah; Gülseren'in dairesi), apartman (bahçe kapısı, sahanlıklar), kafe (Moda kahvecisi), ev (gece).
// KARAKTERLER: lal, gulseren, kaya, ezgi, nalan (telefonda), hulusi.
// Okunan önceki bayraklar: lal_teselli / lal_anlat / lal_bosluk, izle_gulseren, kedi_evet / kedi_hayir, gece_gulseren / gece_kaya,
//   airbnb_savun / airbnb_necdet, ifade_yardim / ifade_geri, nalan_mesaj, izle_burak, hulusi_sor.
// Bu bölümün bayrakları:
//   defter_fatura / defter_anahtar / defter_kiraci   yeşil defterde neye baktın
//   kedi_telefon / kedi_lal / kedi_once             belediye kedileri toplamaya gelince
//   gulseren_rahat / gulseren_nalan / gulseren_kayit   Gülseren'in tanıklığı
//   kaya_flort / kaya_tehdit / kaya_anlasma          silinen kamera kaydı
//   ezgi_yardim / ezgi_nalan / ezgi_uzak             Ezgi'nin ricası

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Necdet Bey öldü. Polis kaza diyor.'],
    ['Sığınak merdiveninin ampulünü sıktın. Yandı. Yanmamış, gevşetilmişti.', 'ampul_vida'],
    ['Komiser Nalan seni gayriresmî kulağı yaptı.', 'ifade_yardim'],
    ['Lal dedesinin yeşil defterini getirdi: “Asansör bakım faturaları: 2019’dan beri hiç teknisyen görmedim.”'],
    ['Gece Ferruh Bey kapını çaldı.']],
  gorevler: [
    { id: 'a3_kedi', ad: 'Kediler ne gördü?', alt: 'Bu apartmanda herkes bir şey biliyor, herkes bir şey satıyor. Birini konuştur.',
      adimlar: [{ id: 'fatura', ad: 'Yükselen Asansör’ün peşine düş' }, { id: 'kahveci', ad: 'Kahvecide seni izleyeni fark et' }, { id: 'nalan', ad: 'Komiser’e kısa bir rapor ver' }], gerek: 2,
      odul: { guven: { gulseren: +1 }, not: 'Gülseren Hanım sana daha çok güveniyor · sezon ipucu: kauçuk uç iz bırakır ama ses bırakmaz.' } },
    { id: 'a3_yan', ad: 'Remzi’nin zarfı', yan: true, alt: 'Remzi Efendi bir zarfı ceketinin iç cebinde taşıyor. Seni görünce eli duruyor.',
      adimlar: [{ id: 'zarf', ad: 'Zarfı fark et' }],
      odul: { not: 'Remzi Efendi’nin zarfını fark ettin. Ne olduğunu henüz bilmiyorsun.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g3soguk, bahçede belediye arabası), lobide Remzi Efendi'yle uzun konuşma
    // (g3remzi, zarf), kahvecide izleyen (g3ara), Komiser'le yazışma (g3nalan, sohbet).
    g3soguk: { set: 'apartman', mood: 'bahce', soguk: true, lines: [
      [N, 'Sabah yedi. Bir bahçe, iki çam, bir konteyner, on üç kedi. Kediler bir şeyi bekliyor.'],
      [N, 'Köşeyi bir belediye arabası dönüyor. Arkasında kafesler. Bir kafes, iki kafes, on üç kafes.'],
      [N, 'Yetmiş bir yaşında bir kadın bahçe kapısının önüne geçiyor. Bastonunu kaldırıyor. Ucu kauçuk. Ses etmiyor. Ama kimse geçemiyor.'],
      [N, 'Bu bahçeye inmeden önce bir ölünün defterinde kırmızı kalemle yazılmış bir soruyu okuman gerekecek.']],
      next: 'c0' },

    g3remzi: { set: 'apartman', on: ['remzi'], adim: 'a3_yan.zarf', tepki: [
      { satir: 3, secenekler: [{ t: 'Tek zarf mı?', y: 0, ifade: 'saskin', cevap: 'Tek zarf. Moda usulü.' }, { t: 'Hadi ya.', y: -1, cevap: 'Hadi ya değil, tasarruf.' }, { t: 'Tamam Remzi Efendi.', y: 1, cevap: 'Sağ ol evladım.' }] },
      { satir: 9, secenekler: [{ t: 'Haklısın.', y: 1, ifade: 'uzgun', cevap: 'Haklıyım ama içim rahat değil.' }, { t: '(sus)', y: 0 }, { t: 'Bu bir tehdit mi?', y: -1, ifade: 'kizgin', cevap: 'Tehdit değil. Tavsiye. Kapıcı tavsiyesi.' }] }], lines: [
      [N, 'Lobiden geçerken Remzi Efendi’yi görüyorsun. Posta kutularının önünde. Bir zarfı ceketinin iç cebine sokuyor. Seni görünce eli duruyor.'],
      ['remzi', 'Yedi numara! Erken kalkmışsın. Çay? Demledim. Demlemedim. Demleyeyim.'],
      [N, '“O zarf ne Remzi Efendi?” diyorsun. Remzi Efendi ceketini düzeltiyor.'],
      ['remzi', 'Zarf mı? Hangi zarf? Fatura. Elektrik, doğalgaz, su. Hepsi bir arada, tek zarf. Tasarruf.'],
      [N, '“Elektrik, doğalgaz ve su tek zarfta mı geliyor?” diyorsun.'],
      ['remzi', 'Bu apartmanda geliyor. Moda’dayız evladım. Burada her şey başka.'],
      [N, 'Remzi Efendi gülmeye çalışıyor. Bıyığı gülüyor, gözleri gülmüyor. Sol eli hâlâ cebinin üstünde.'],
      ['remzi', 'Bak. Sen iyi birisin. Kurabiye getirdin. Ama bazı şeyleri sorma. Ben yirmi iki yıldır sormuyorum, hâlâ buradayım.'],
      [N, '“Necdet Bey sorardı ama” diyorsun. Sesin istemeden sertleşiyor.'],
      ['remzi', 'Sorardı. Kuruşu kuruşuna sorardı. Bak şimdi nerede.'],
      [N, 'Bir an ikiniz de susuyorsunuz. Yukarıda bir kapı kapanıyor. Remzi Efendi irkiliyor, elindeki bardağı tepsiye bırakıyor.'],
      ['remzi', 'Çayını koyayım. Şekerli mi? Necdet Bey şekersiz içerdi. Ben hep iki şeker koyardım, fark etmezdi. Ederdi aslında.']],
      next: 'c1' },

    g3ara: { set: 'kafe', lines: [
      [N, 'Moda. Köşedeki kahveci. Lal’den on dakika önce varıyorsun. Kulağın her zamanki gibi önden giriyor: fincanlar, kaşıklar, bir gazete hışırtısı.']],
      ipucu: 'Biri seni izliyorsa ya camda görünür ya geride bir şey bırakır. Gazeteler de konuşur.',
      oyun: { tur: 'ara', soru: 'Kahvecide biri seni izliyor gibi. Etrafa bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tabure', ad: 'Bar taburesi', t: 'Taburede unutulmuş bir gazete. Ticaret Sicil Gazetesi. Bir ilan daire içine alınmış: “Yükselen Asansör Ltd.”' },
          { yer: 'tablo', ad: 'Küçük tablo', t: 'Tablonun camında bir yansıma: arkandaki masada papyonlu bir adam. Gazetesi ters. Sen dönünce o da dönüyor.' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Kavanozların arasında, kasanın yanında bir kartvizit: “Hulusi Emlak. Olaysız evler.” Hulusi burada da.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menüde “Moda usulü kahve” var. Ne olduğunu kimse bilmiyor. Garson da bilmiyor.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarda bir afiş: “Kayıp kedi.” Gülseren Hanım’ın kedilerinden biri değil. Onun kedileri kaybolmaz, kaybettirir.' },
          { yer: 'tezgah', ad: 'Tezgâhın altı', bos: true, t: 'Tezgâhın altında bir köpek uyuyor. Sana bir göz açıyor. Bir şey görmedi. Görse de söylemez.' }],
        sonucMetni: { tamam: 'Bir gazete ilanı, camda bir papyon. Biri bu dosyayı senden önce okumuş.', eksik: 'Lal kapıdan giriyor, el sallıyor. Papyonlu masa boş.' } },
      choices: [
        { t: 'Kahvecide seni izleyeni fark ettin.', to: 'c4', sonuc: 'tamam', adim: 'a3_kedi.kahveci' },
        { t: 'Kahvecide kahveni içtin.', to: 'c4' }] },

    g3nalan: { set: 'sokak', on: ['lal'], lines: [
      [N, 'Sahilden dönerken telefonun titriyor. Komiser Nalan. Mesajlarında nokta yok, virgül yok, selam yok.']],
      ipucu: 'Komiser uzun mesaj okumaz. Ona yalnızca yeni olanı yaz.',
      oyun: { tur: 'sohbet', kim: 'nalan', soru: 'Komiser Nalan rapor istiyor. Kısa.', akis: [
        ['nalan', 'ne buldun'],
        ['nalan', 'kısa yaz podcast değil'],
        { secenek: [
          { t: 'Yükselen Asansör. Sahibi Selim A. diye biri.', y: 1, if: 'defter_fatura', cevap: [['nalan', 'selim a kim'], ['nalan', 'tamam ben bakarım sen bakma']] },
          { t: 'Gülseren Hanım gece bahçedeymiş. Kedi besliyormuş.', y: 1, cevap: [['nalan', 'ifadede yalan söylemiş yani'], ['nalan', 'kedileri almam merak etme']] },
          { t: 'Kahvecide papyonlu biri beni izledi.', y: 0, cevap: [['nalan', 'papyon mu'], ['nalan', 'modada herkes papyonlu']] }] },
        ['nalan', 'bir şey daha'],
        ['nalan', 'apartmanda kimseye güvenme. kediler dahil'],
        { secenek: [
          { t: 'Size güvenebilir miyim?', y: 1, cevap: [['nalan', 'bana da güvenme'], ['nalan', 'ama bana söyle']] },
          { t: 'Tamam komiserim.', y: 0, cevap: [['nalan', 'aferin']] },
          { t: 'Siz de bir şey bulun artık.', y: -1, cevap: [['nalan', 'buluyorum'], ['nalan', 'sen bana söyledikçe buluyorum']] }] }],
        sonucMetni: { iyi: 'Komiser Nalan bir başparmak gönderiyor. Nalan’dan alınabilecek en sıcak cevap bu.', orta: 'Nalan “görüldü” bıraktı. Bir komiserden beklenen.', kotu: 'Nalan yazmayı bıraktı. Sakızını çiğniyordur.' } },
      choices: [
        { t: 'Komiser’e kısa bir rapor verdin.', to: 'c4d', sonuc: 'iyi', adim: 'a3_kedi.nalan' },
        { t: 'Komiser’le yazıştın.', to: 'c4d' }] },

    c0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 3 · Kediler Ne Gördü', on: ['lal'], lines: [
      [N, 'Sabah altı. Lal gece burada kaldı. Koltukta, kolilerin arasında, yeşil defter kucağında uyuyakalmış. Sen hiç uyumadın. Defterin sayfaları masanın üstünde, telefonla tek tek fotoğrafladın.'],
      [N, 'Necdet Bey’in defteri bir apartmanın yirmi iki yıllık hafızası. Her aidat, her makbuz, her ampul. Kim hangi ay geç ödedi, kim hangi bayram çikolata getirdi. Bir sayfada “Gülseren Hanım: Kedi tüyü şikâyeti, 14. kez” yazıyor.'],
      [N, 'Lal uyanıyor. Gözleri şiş. Bir an nerede olduğunu hatırlamıyor. Sonra defteri görüyor, hatırlıyor. Yüzü kararıyor.'],
      ['lal', 'Uyumadın mı? Ne buldun?'],
      [N, 'Üç şey var defterde. Üç ayrı iz. Birincisi asansör faturaları: Yükselen Asansör Ltd., 2019’dan beri her ay altı bin lira, “aylık bakım”. Asansör iki yıldır bozuk. Her faturanın yanında küçük bir not: “Denetlendi. F.”'],
      [N, 'İkincisi bir sayfa, başlığı “Anahtarlar”. Ana kapı, çatı, kazan dairesi, sığınak. Sığınak satırında iki anahtar: “1. Yönetici. 2. Denetim kurulu, 2019, zimmet defteri sığınakta, dolabın üst rafında.”'],
      [N, 'Üçüncüsü kenar notları. Her dairenin yanında Necdet Bey’in küçük, kırmızı notları. Dokuz numara: “Burak, elektrik?” Dört numara: “Kaya, ilan, belediye.” İki numara: “Gece besleme. Ceza.” On bir numara: hiçbir şey yazmıyor. Boş. Bu deftere göre en sorunsuz komşu Ferruh Bey.'],
      ['lal', 'Dedem her şeyi yazardı. Her şeyi. Ferruh Bey için hiçbir şey yazmamış. Ya Ferruh Bey melek, ya da dedem onu yazmaya korkmuş.'],
      [N, 'Lal kahve istiyor. Mutfağa gidiyorsun. Döndüğünde Lal sayfaları dizmiş, üç kümeye ayırmış. Hangisinden başlayacağınızı bekliyor.']],
      ipucu: 'Defter üç kapı açıyor. Birinden geçersen, ötekiler daha sonra açılır ama bu sabah bir yön seçmelisin.',
      choices: [
        { t: 'Faturalar. Yükselen Asansör kim, bunu bulmak lazım.', to: 'c0b', set: 'defter_fatura', adim: 'a3_kedi.fatura' },
        { t: 'Anahtarlar. Zimmet defteri sığınakta. İkinci anahtar kimde, oradan anlaşılır.', to: 'c0b', set: 'defter_anahtar', guven: { nalan: +1 } },
        { t: 'Kenar notları. Her komşunun bir sırrı var, dedenin kırmızı kalemi biliyor.', to: 'c0b', set: 'defter_kiraci', guven: { lal: +1 } }] },

    c0b: { set: 'ev', mood: 'safak', on: ['lal'], lines: [
      [N, 'Telefonda “Yükselen Asansör Ltd.” yazıyorsun. Bir web sitesi yok. Bir adres var, Kartal’da bir apartman dairesi. Bir telefon, aradığında “kullanılmamaktadır” diyor. Altı yılda dört yüz bin lira kazanan bir şirketin telefonu yok.', 'defter_fatura'],
      ['lal', 'Şirket sahibini bulmak lazım. Bunlar Ticaret Sicil Gazetesi’nde yazar. Ama ben veterinerim, gazeteden anlamam. Hukukçu biri lazım.', 'defter_fatura'],
      [N, 'Hukukçu biri. Dokuz numarada, Ezgi. Bir hukuk bürosunda kâtip. Ama Ezgi’nin kocasının dizinde dün sığınağın tozu vardı.', 'defter_fatura'],
      [N, 'Zimmet defteri sığınakta. Sığınak mühürlü. Komiser Nalan’ın mührü. Kırmızı mum. Kimse giremez. Ama komiser girebilir. Komiser’e mesaj atıyorsun.', 'defter_anahtar'],
      [N, 'Cevap çabuk geliyor: “Mühür yarın açılacak, adli tıp tekrar bakacak. Sen de gel. Sessiz ol. Ve kimseye söyleme o deftere baktığını.”', 'defter_anahtar'],
      [N, 'Kırmızı notları tek tek okuyorsun. Lal yanında. Dokuz numara: “Burak, elektrik? Sığınakta uğultu. Gece ikide merdivende.” Dört numara: “Kaya. İlan fotoğrafında lobi avizesi. Misafir listesi: haftada üç.”', 'defter_kiraci'],
      [N, 'İki numara: “Gülseren Hanım. Gece besleme. Ama pencereden her şeyi görür. Bir gün işe yarar.” Lal bu satırı okurken gülümsüyor. “Dedem kızardı ona” diyor. “Ama güvenirdi de.”', 'defter_kiraci'],
      [N, 'Kapının altından bir şey kayıyor. Bir kâğıt. Bir mama paketinin arkasına yazılmış, titrek bir el yazısı: “Yedi numara. Saat onda belediye geliyor kedileri toplamaya. Necdet Bey geçen ay şikâyet etmiş. Kurtarırsan anlatırım. G.”'],
      [N, 'Gülseren Hanım. Dün terlikleri ıslak, çam iğneli. Bir şey gördüm demişti, ama söyleyemem. Şimdi bir şart koyuyor.', 'izle_gulseren'],
      [N, 'Gülseren Hanım. Dün lobide terliklerine çam iğnesi yapışmıştı ve bacaklarını sandalyenin altına çekmişti. Şimdi bir şart koyuyor.', '!izle_gulseren'],
      [N, 'Saat dokuz buçuk. Belediye arabasının sireni yok ama korna sesi Moda’nın dar sokağında yankılanıyor. Bahçe kapısının önünde duruyor. Kafesler. İki görevli. Bir de elinde liste tutan bir memur.']],
      next: 'c0c' },

    c0c: { set: 'ev', mood: 'safak', on: ['lal'], lines: [
      [N, 'Belediye arabası gelmeden önce on dakika var. Lal yeşil defterin kenar notlarını okuyor, yüksek sesle, kahvesini içerken. Necdet Bey her komşu hakkında bir şey yazmış. Kırmızı kalemle. Bir bankacının titizliğiyle, bir dedikoducunun zevkiyle.'],
      ['lal', '“Dokuz numara, Burak. Matkap: pazar sabahı dokuz. Yönetmelikte pazar yasağı yok. Ceza yazılamadı. Yönetmelik değişmeli.”'],
      ['lal', '“Dört numara, Kaya. Misafir bavulu: günde ortalama üç. Teyzesi Almanya’da. Kuzen sayısı: belirsiz. Hepsi sarışın.”'],
      [N, 'Gülüyorsun. Lal de gülüyor, kahvesinin köpüğü burnuna bulaşıyor. Bir dedenin notları, bir torunun sesiyle.'],
      ['lal', '“İki numara, Gülseren Hanım. Kedi sayısı: beyan altı. Gerçek: on dört. Biri benim adımı taşıyor. Sarı. Huysuz. Bana benziyormuş. İtiraz ettim. Kabul edilmedi.”'],
      ['lal', 'Dedem bir kedinin adını taşıyormuş. Hiç söylememişti bana.'],
      [N, 'Lal sayfayı çeviriyor. “Yedi numara.” Senin dairen. Not iki gün önce yazılmış, mürekkep taze: “Yeni kiracı. Hulusi’den. Ses işleri yapıyormuş. Kulağı iyi olmalı. Belki lazım olur.”'],
      [N, 'Lal sana bakıyor. Sen nota bakıyorsun. Necdet Bey seni iki gün önce not etmiş. Kulağın için. Neden? Lazım olur diye. Ne için?'],
      ['lal', 'Dedem seni seçmiş. Şahit olarak. Taşındığın gün. Bunu bilmiyordun değil mi?'],
      [N, 'Bilmiyordun. Lal son sayfayı açıyor. “On bir numara. Ferruh Bey.” Altında hiçbir şey yok. Boş. Sadece bir soru işareti. Kırmızı. Kalın. Üç kere üstünden geçilmiş.'],
      [N, 'Dışarıdan bir korna sesi. Belediye. Lal defteri kapatıyor. “Kediler” diyor. “Önce kediler.”']],
      next: 'g3remzi' },

    c1: { set: 'apartman', mood: 'bahce', on: ['gulseren', 'lal'], lines: [
      [N, 'Bahçe. İki çam, bir konteyner, on üç kedi. Kediler bir şey sezmiş, çamların altında, konteynerin arkasında, çalıların içinde saklanıyorlar. Bir tek Necdet adlı sarı kedi ortada oturuyor, görevlilere tıslıyor.'],
      [N, 'Gülseren Hanım bahçe kapısının önünde, bastonuyla kapıyı tutuyor. Kauçuk ucu toprağa gömülmüş. Yetmiş bir yaşında bir kadın, bir belediye arabasına barikat kurmuş.'],
      ['gulseren', 'Geçemezsiniz! Bu bahçe kat maliklerinindir! Kediler de bu apartmanın sakinleri!'],
      [N, 'Memur listesine bakıyor. Kibar ama yorgun. Şikâyet yönetici Necdet Bey tarafından yapılmış. Başvuru resmi. Kediler toplanıp barınağa götürülecek.'],
      ['gulseren', 'Necdet Bey öldü! Dün! Şikâyet eden öldü, şikâyet de ölsün!'],
      [N, 'Memur bir an duraksıyor. Sonra listeyi tekrar okuyor. Şikâyet geçerli, diyor. Şikâyetçinin ölmesi başvuruyu iptal etmez. Ancak yeni yönetici geri çekerse. Ya da bir veteriner kedilerin tedavi altında olduğunu belgelerse.'],
      [N, 'Gülseren Hanım sana dönüyor. Gözlerinde yaşlar. Sonra Lal’e. Lal’in sırtında veteriner çantası. Lal sana bakıyor. Necdet Bey’in torunu, dedesinin son şikâyetini iptal mi edecek?'],
      [N, 'Telefonun elinde. Belediyenin numarası memurun yakasındaki kartta yazılı. Yönetici olarak arayabilirsin belki. Kimse seni tanımıyor. Ya da Lal’den rica edersin. Ya da Gülseren Hanım’a önce konuşmasını söylersin, kediler sonra.']],
      ipucu: 'Gülseren Hanım’ın tanıklığı bir pazarlık. Bu pazarlığı nasıl kapattığın, sadece kedileri değil, onun sana anlatacaklarının ne kadar dolu olacağını da belirler.',
      choices: [
        { t: 'Belediyeyi ara: “Lale Apartmanı yönetimi adına arıyorum. Şikâyeti geri çekiyoruz.”', to: 'c1b', set: 'kedi_telefon', guven: { gulseren: +1, nalan: -1 } },
        { t: '“Lal, sen veterinersin. Kedileri tedavi altına alır mısın?”', to: 'c1b', set: 'kedi_lal', guven: { gulseren: +2, lal: +1 } },
        { t: '“Gülseren Hanım, önce anlatın. Kedileri sonra hallederiz.”', to: 'c1b', set: 'kedi_once', guven: { gulseren: -1, nalan: +1 } }] },

    c1b: { set: 'apartman', mood: 'bahce', on: ['gulseren', 'lal'], lines: [
      [N, 'Belediyeyi arıyorsun. Bir santral, bir müzik, bir memur. “Lale Apartmanı yönetimi” diyorsun. Sesin kendinden emin. Reklam seslendirmesi yaparken öğrendiğin tonda. Memur not alıyor. Bir dakika sonra bahçedeki memurun telefonu çalıyor.', 'kedi_telefon'],
      [N, 'Memur telefonu kapatıyor, sana bakıyor. “Yönetici siz misiniz?” diye soruyor. “Vekâleten” diyorsun. Memur omuz silkiyor. Kafesleri arabaya geri koyuyorlar. Gülseren Hanım sana sarılıyor. Ama bir yalan söyledin. Bir polis dosyası açıkken.', 'kedi_telefon'],
      [N, 'Lal çantasını açıyor. Bir reçete defteri çıkarıyor. Hızlı hızlı yazıyor. On üç kedi, on üç isim, “üst solunum yolu enfeksiyonu, tedavi altında, karantina, transfer edilemez.” İmzalıyor, kaşesini basıyor.', 'kedi_lal'],
      ['lal', 'Dedem bu kedileri sevmezdi. Ama Necdet adlı olanı severdi. Gizlice mama verirdi, gördüm. Kimseye söylemezdi.', 'kedi_lal'],
      [N, 'Memur reçeteyi okuyor, başını sallıyor. Kafesler arabaya. Araba gidiyor. Gülseren Hanım Lal’e sarılıyor, sonra sana. Kedi madalyonu yanağına batıyor. Lal ilk defa gülümsüyor, iki gündür ilk defa.', 'kedi_lal'],
      [N, 'Gülseren Hanım sana bakıyor. Gözleri bir an kırılıyor. Sonra başını sallıyor. “Peki” diyor. “Önce ben.” Memur bekliyor. Gülseren Hanım konuşmaya başlamadan kediler kafeslere giriyor. Biri, ikisi, üçü.', 'kedi_once'],
      [N, 'Lal dayanamıyor. Reçete defterini çıkarıp yazmaya başlıyor. Yarısı kurtuluyor, yarısı kafeste kalıyor. Barınağa giden yedi kedi. Gülseren Hanım arabanın arkasından bakıyor, bir şey söylemiyor. Ama artık sana bakarken gözlerinde bir şey eksik.', 'kedi_once'],
      [N, 'Necdet adlı sarı kedi bahçenin ortasında, hâlâ oturuyor. Hiçbir kafese girmemiş. Hiç kımıldamamış. Belediye arabasının arkasından tıslıyor.'],
      ['gulseren', 'Gel. Gel içeri. Anlatacağım. Ama kapıyı kapat. Perdeyi çek. Bu apartmanda duvarların kulağı var.']],
      next: 'c1c' },

    c1c: { set: 'apartman', mood: 'bahce', on: ['gulseren', 'lal'], lines: [
      [N, 'Belediye arabası gittikten sonra Gülseren Hanım kedilerini tanıtıyor. Tek tek. Bir tören gibi. On dört kedi, on dört isim. Hepsi Yeşilçam’dan.'],
      ['gulseren', 'Bu Türkan. Kraliçe. Bu Kadir, kavgacı. Bu Filiz, utangaç. Bu Ayhan, Türkan’a âşık, Türkan yüz vermiyor. Bu Fatma Girik, adı soyadıyla, saygı.'],
      [N, 'Lal veteriner gözüyle bakıyor. Bir kedinin kulağını kaldırıyor, birinin dişine bakıyor. “Bu Kadir’in kulağında akar var” diyor. Gülseren Hanım “Kadir kavga etti, Ayhan’la” diyor. “Türkan yüzünden.”'],
      ['gulseren', 'Bu da Necdet. Sarı, huysuz. Necdet Bey’in adını ben koydum. O kızardı, ben gülerdim. Şimdi... şimdi bu adı nasıl söyleyeceğim?'],
      [N, 'Necdet adlı kedi bir çamın dibinde. Kimseye yaklaşmıyor. Gözleri sığınağın penceresinde. Bahçeye açılan küçük, demir parmaklıklı pencere. Kedi oraya bakıyor. Bütün sabah oraya bakmış.'],
      [N, 'Sonra bir kedi daha. Gri, iri, tek gözü kör. Gülseren Hanım onu kucağına alıyor. “Bu Hâkim” diyor. Lal kaşlarını kaldırıyor. “Neden Hâkim?”'],
      ['gulseren', 'Çünkü kimseyi sevmez. Herkesi yargılar. Bir de bir huyu var. Ferruh Bey merdivenden inince tıslar. Her seferinde. Başka kimseye tıslamaz.'],
      ['lal', 'Belki pipo kokusundan.'],
      ['gulseren', 'Belki. Ya da baston sesinden. Hâkim baston sesinden korkar. Benim bastonumdan korkmaz, benimki kauçuk. Ferruh Bey’inki öyle değil. Tık tık. Hâkim kaçar.'],
      [N, 'Kulağın bir şey yakalıyor. Bastonlar. İki baston. Biri kauçuk, biri değil. Dün gece merdivende bir tık. Telefonundaki ses haritasında bir not: “2 bahçeye çıktı, kauçuk.”'],
      [N, 'Gülseren Hanım Hâkim’i yere bırakıyor. Hâkim kaçmıyor. Seni kokluyor. Sonra Lal’i. Sonra sığınağın penceresine gidiyor, Necdet adlı kedinin yanına oturuyor. İki kedi, bir pencereye bakıyor.']],
      next: 'c1d' },

    c1d: { set: 'apartman', mood: 'bahce', on: ['gulseren'], lines: [
      [N, 'Gülseren Hanım bahçedeki tahta sandalyeye oturuyor. Kauçuk uçlu bastonunu dizine dayıyor. Lal kedilerle meşgul. Gülseren Hanım sana dönüyor, alçak sesle.'],
      ['gulseren', 'Benim rahmetli kocam komiserdi. Biliyor musun? Yirmi beş yıl. Kadıköy Emniyet. İfade nasıl alınır bilirim. Komiser Hanım bana dün sordu, “Saat kaçta yattınız?” Dedim “on birde.”'],
      [N, 'Gülseren Hanım duraksıyor. Bastonunun kauçuk ucunu toprağa bastırıyor. Bir iz bırakıyor. Yuvarlak.'],
      ['gulseren', 'Yalan söyledim. On birde yatmadım. Kocam olsa kızardı. “Gülseren, ifadede yalan söylenmez” derdi. Ama ben yalan söyledim. Çünkü gece yarısı bahçedeydim.'],
      ['gulseren', 'Belediye kedileri toplayacak diye. Komşular şikâyet etti. Ben de gece besliyorum, gündüz görmesinler diye. Kimse bilmiyor sanıyorum.'],
      [N, 'Telefonundaki not. “23.20. 2 bahçeye çıktı, kauçuk.” Doğru söylüyor. Bunu biliyorsun. Gülseren Hanım bunu bilmiyor.'],
      ['gulseren', 'Komiser Hanım bunu öğrenirse kedileri alırlar. Kanunsuz besleme. Ama başka bir şey gördüm o gece. Söylemem lazım. Kime söyleyeceğimi bilmiyorum.'],
      [N, 'Gülseren Hanım yukarı bakıyor. Pencerelere. Her pencerenin arkasında bir komşu. Perdeler kıpırdıyor. Bir tanesi en üst katta, on bir numarada. Perde açılıyor, kapanıyor.'],
      ['gulseren', 'Burada değil. İçeride. Kediler duymasın. Bazıları geveze.']],
      next: 'c2' },

    c2: { set: 'ev', on: ['gulseren', 'lal'], lines: [
      [N, 'İki numara. Gülseren Hanım’ın dairesi. Her yerde kediler, ya da kedilerin izleri. Kanepede tüy, halıda tüy, perdede tüy. Duvarda bir düğün fotoğrafı, siyah beyaz. Bir de bir pencere. Bahçeye bakan pencere. Pencerenin önünde bir koltuk, koltuğun yanında bir dürbün.'],
      [N, 'Gülseren Hanım koltuğa oturuyor. Dürbünü dizine alıyor. Kedilerden biri kucağına atlıyor. Gülseren Hanım konuşmaya başlıyor, yavaşça, kelimeleri tartarak.'],
      ['gulseren', 'On biri yirmi geçe bahçeye çıktım. Mamayla. Necdet Bey yasaklamıştı, gece beslersem ceza yazacaktı. Ben de gece çıktım. Kimse görmesin diye.'],
      ['gulseren', 'Sığınağın bahçeye bakan küçük bir penceresi var. Yerde, toprak seviyesinde, demir parmaklıklı. Kedilerin yarısı onun önünde yatar, sıcak gelir. On bire çeyrek kala o pencereden bir ışık gördüm. Bir el feneri. Aşağıda biri vardı.'],
      ['gulseren', 'Sonra sesler. İki ses. Biri Necdet Bey’di, tanırım, kırk yıldır tanırım o sesi. Kızgındı. “Bunları görmedin mi altı yıl boyunca?” diyordu. Öbür ses alçaktı, ağırdı. “Sen beni bilirsin Necdet. Sen beni bilirsin.”'],
      [N, 'Gülseren Hanım duruyor. Kediyi okşuyor. Elleri titriyor.'],
      ['gulseren', 'Sonra bir ses. Bir şey düştü. Ağır bir şey. Bir de ondan önce, bir an önce, bir şey bir şeye çarptı. Kuru bir ses. Bir kitap kapanır gibi. Sonra ışık söndü. Fener değil, merdivenin ışığı. Sığınağın penceresinden merdiven ışığı gelirdi, o söndü.'],
      ['gulseren', 'Ben korktum. Mamayı bıraktım, eve koştum. Kapıyı kilitledim. On iki olmadan birkaç dakika önce merdivenden biri çıktı. Kapı deliğinden baktım. Karanlıktı, ışığı yakmamıştı. Ama sesini duydum. Tık. Tık. Yukarı doğru.'],
      [N, 'Tık. Tık. Gülseren Hanım’ın bastonu kauçuk. Ses çıkarmaz. Dün gece senin katından geçen ses de tık tıktı.', 'kapi_delik'],
      [N, 'Tık. Tık. Gülseren Hanım’ın bastonu kauçuk. Ses çıkarmaz. Necdet Bey’in mesajının son iki saniyesi de tık tıktı.', 'mesaj_dinle'],
      ['gulseren', 'Polise söylemedim. Gece kedi beslediğimi söylesem ceza yazarlar diye korktum. Sonra korktum ki o tık tık benim kapımı da çalar. Yetmiş bir yaşındayım. Yalnızım. On üç kedim var. Sen olsan söyler miydin?'],
      [N, 'Gülseren Hanım sana bakıyor. Bir itiraf yaptı. Bir tanıklık. Ama bir de suçluluk taşıyor, korkuyla birlikte. Şimdi sen ne yapacaksın, onu bekliyor.']],
      ipucu: 'Bu tanıklık ya bir dosyaya girer ya bir kalbe. Ya da bir kayda. Gülseren Hanım’ın bir daha konuşup konuşmayacağı buna bağlı.',
      choices: [
        { t: 'Elini tut: “Söylemezdim. Şimdi söylediniz, bu yeter. Kimse size ceza yazmayacak.”', to: 'c2b', set: 'gulseren_rahat', guven: { gulseren: +2 } },
        { t: '“Bunu Komiser Nalan’a anlatmanız lazım. Ben yanınızda olurum.”', to: 'c2b', set: 'gulseren_nalan', guven: { nalan: +1 } },
        { t: '“İzin verirseniz bunu kaydedeyim. Sesinizle. Bir gün lazım olursa.”', to: 'c2b', set: 'gulseren_kayit' }] },

    c2b: { set: 'ev', on: ['gulseren', 'lal'], lines: [
      [N, 'Gülseren Hanım’ın elini tutuyorsun. Eli kuru, ince, kedi tüylü. Bir süre öyle kalıyorsunuz. Sonra Gülseren Hanım gülümsüyor. “Sen iyi birisin” diyor. “Kediler bilir. Necdet bile sana tıslamadı.”', 'gulseren_rahat'],
      ['gulseren', 'Bir şey daha var. Kimseye söylemedim. Sabah, polis gelmeden önce, Ferruh Bey merdivenden iniyordu. Takım elbiseyle. Ama bastonu yoktu elinde. Bastonsuz. Ferruh Bey bastonsuz tek adım atmaz. Sonra lobiye geldiğinde bastonu vardı. Parlak.', 'gulseren_rahat'],
      [N, 'Gülseren Hanım başını iki yana sallıyor, korkuyla. Sonra derin bir nefes alıyor. “Peki” diyor. “Ama sen de gel. Bir de o kızı getir. Necdet’in torunu. O olursa korkmam.”', 'gulseren_nalan'],
      [N, 'Komiser Nalan’a mesaj atıyorsun. Cevap çabuk: “Öğleden sonra gelirim. Kimseye söylemeyin.” Gülseren Hanım kedisini sıkıyor. Kararını verdi. Ama gözleri pencereye kayıyor, merdivene, yukarıya.', 'gulseren_nalan'],
      [N, 'Telefonu çıkarıyorsun, kaydı açıyorsun. Gülseren Hanım tekrar anlatıyor, bu sefer daha düzenli, daha net. Bir kedi miyavlıyor araya, sen o miyavlamayı daha sonra temizleyeceksin.', 'gulseren_kayit'],
      [N, 'Kaydı durduruyorsun. Dört dakika on yedi saniye. Gülseren Hanım’ın sesi, “sen beni bilirsin Necdet” cümlesi, “tık tık”. Bir tanıklık, bir dosya. Gülseren Hanım ise sana bakıyor, biraz yorgun, biraz kırgın. “Kaset gibi oldum” diyor. “Eskiden radyoda masal okurdum ben.”', 'gulseren_kayit'],
      [N, 'Lal pencerenin önünde, dürbünle bahçeye bakıyor. Sığınağın küçük penceresine. Demir parmaklıklar, toprak, birkaç kedi. Lal dürbünü indiriyor, sana dönüyor.'],
      ['lal', '“Sen beni bilirsin Necdet.” Dedem herkesi bilirdi. Ama bunu söyleyen biri, dedemin onu çok uzun zamandır bildiğini düşünüyor. Yeni biri değil. Eski biri.'],
      [N, 'Eski biri. Bu apartmanda en eskiler kim? Gülseren Hanım kırk yıl. Remzi Efendi yirmi iki yıl. Ferruh Bey otuz yıl. Necdet Bey kırk yıl.'],
      [N, 'Ve Kaya, dört numaradan. Kapı zilinde bir kamera. Merdiveni görüyor. Dün gece on ikiye birkaç dakika kala merdivenden biri çıktıysa, Kaya’nın kamerası onu görmüş olmalı.']],
      next: 'c2c' },

    c2c: { set: 'ev', on: ['gulseren', 'lal'], lines: [
      [N, 'Gülseren Hanım anlattıktan sonra çay koyuyor. Bir tepsi, üç bardak, bir tabak kurabiye. Kurabiyeler kedi şeklinde. “Torunum için yaptım” diyor. “Gelmedi. Antalya’da. Siz yiyin.”'],
      [N, 'Duvarda bir fotoğraf. Siyah beyaz. Genç bir Gülseren, yanında üniformalı, bıyıklı bir adam. Kocası. Komiser Halit. Fotoğrafın köşesinde bir madalya asılı. “Görev Şehitleri Anısına.” Lal fotoğrafa bakıyor.'],
      ['gulseren', 'Halit 1988’de öldü. Bir soygunda. Bir kuyumcu. Bana bıraktığı tek şey bir nasihat. “Gülseren, bir şey görürsen yaz. Kafana güvenme. Kafa unutur, kâğıt unutmaz.”'],
      [N, 'Gülseren Hanım bir çekmece açıyor. İçinden bir defter çıkarıyor. Küçük, kareli, spiral. Sayfalar dolu. Tarih, saat, olay. “12 Mart, 14.20, Kaya’ya 2 sarışın.” “3 Nisan, 09.00, Burak matkap.” “17 Haziran, 22.10, Ferruh Bey sığınağa indi, 20 dk.”'],
      ['lal', 'Gülseren Hanım... siz bütün apartmanı mı yazıyorsunuz?'],
      ['gulseren', 'Kırk yıldır. Halit öyle dedi. Kimse bilmez. Herkes beni kedili bunak sanar. Ben de öyle kalırım. İşime gelir.'],
      [N, 'Lal kahkahayı basıyor. İlk defa iki gündür. Gülseren Hanım da gülüyor. Bir kedi kucağına atlıyor. Türkan. Kraliçe.'],
      [N, 'Gülseren Hanım defteri sana uzatıyor. Son sayfa. Dünkü tarih. “23.20, bahçe, kedi. 23.45, sığınak penceresinde ışık. 23.52, merdivende tık tık, aşağıdan yukarı. Kim? Görmedim. Perde.”'],
      ['gulseren', 'Görmedim. Duydum. Ama ben kulağıma güvenmem. Yaşlandım. Sen güvenir misin kendi kulağına?'],
      [N, 'Defterin o sayfasına bakıyorsun. 23.52. Merdivende tık tık. Senin ses haritan. Senin kapı deliğin. Senin uykusuz gecen. İki kayıt, iki kulak, aynı dakika.']],
      next: 'c3' },

    c3: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Dört numaranın kapısı. Kapı zilinde küçük, siyah, yuvarlak bir kamera. Kırmızı ışık yanıp sönüyor. Zile basıyorsun. Kapı hemen açılıyor, sanki Kaya kapının arkasında bekliyormuş gibi.'],
      [N, 'Kaya duştan yeni çıkmış, saçları ıslak, tişörtü ters. Elinde bir fincan kahve. Gülümsüyor. Ama gözlerinin altı mor. O da uyumamış.'],
      ['kaya', 'Yeni komşu! Dedektif oyunu mu oynuyoruz? Bütün apartman konuşuyor. Komiser’in yanında dolaşıyormuşsun. Necdet Bey’in torunuyla birlikte. Hızlısın.'],
      [N, 'Kaya içeri buyur ediyor. Salon bir otel lobisi gibi. Bir köşede bavullar, misafirlerin unuttuğu. Duvarda “Welcome to Istanbul” yazan bir tablo. Kaya telefonunu açıyor, kamera uygulamasını.'],
      ['kaya', 'Bakmak istediğin şeyi biliyorum. Dün gece. On bir ile yarım arası. Al bak.'],
      [N, 'Kayıtlar. On bir buçuk: Kaya’nın Alman misafirleri iniyor, gülüşerek, ellerinde şişeler. On biri otuz beş: boş merdiven. On biri kırk: boş merdiven. Sonra kayıt atlıyor. On biri kırk birden doğrudan yarım biri on beşe.'],
      [N, 'Kırk dakika yok. Tam on biri kırk ile yarım arası. Komiser’in dediği ölüm saati. Tam o kırk dakika.'],
      ['kaya', 'Kamera bazen atlar. Wi-Fi gidiyor. Teknoloji. Bilirsin.'],
      [N, 'Kaya bunu söylerken gülümsüyor. Ama sağ eli, kahve fincanını tutan eli, bir an titriyor. Kahve tabağa dökülüyor. Kaya fincanı bırakıyor. Gülümsemeye devam ediyor.'],
      [N, 'Kaya yalan söylüyor. Bunu biliyorsun. Bir ses kurgucusu bir kaydın nasıl kesildiğini bilir. Kesik düz, temiz, bilerek yapılmış. Wi-Fi gitse kayıt titrer, parçalanır. Bu kayıt silinmiş.']],
      ipucu: 'Kaya bir şey saklıyor. Belki katili, belki kendini. Onu açmanın üç yolu var, ama her biri aranızda başka bir iz bırakır.',
      choices: [
        { t: 'Gülümse, yanına otur: “Kaya, sen yalan söylerken çok tatlı oluyorsun. Ama yalan söylüyorsun.”', to: 'c3b', set: 'kaya_flort', guven: { kaya: +2 } },
        { t: '“Bu kayıt silinmiş Kaya. Komiser bunu benden önce anlarsa, belediye en küçük derdin olur.”', to: 'c3b', set: 'kaya_tehdit', guven: { kaya: -1, nalan: +1 } },
        { t: '“Airbnb’yi kimseye söylemem. Sen de o kırk dakikayı bana ver. Anlaştık mı?”', to: 'c3b', set: 'kaya_anlasma', guven: { kaya: +1 } }] },

    c3b: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Kaya gülüyor. Gerçekten gülüyor, bu sefer gözleriyle. Kanepeye yaslanıyor, sana bakıyor. “Tatlı” diyor. “Bunu ilk defa biri yüzüme söyledi. Genelde arkamdan söylerler.”', 'kaya_flort'],
      ['kaya', 'Tamam. Sildim. Ama katil için değil. Misafirlerim için. On biri kırkta iki Alman çift merdivende şarkı söyleyerek döndü, sonra bir parti verdik, sonra biri merdivende kustu. Necdet Bey görse belediyeye yollardı. Sildim.', 'kaya_flort'],
      [N, 'Kaya’nın yüzü kızarıyor. Gülümsemesi düşüyor, tamamen. İlk defa. “Tehdit mi ediyorsun beni?” diyor. Sonra omuzları düşüyor.', 'kaya_tehdit'],
      ['kaya', 'Peki. Sildim. Ama katili saklamak için değil. Misafirlerim için. On biri kırkta merdivende parti, şarkı, sarhoş Almanlar. Necdet Bey görse belediyeye yollardı. Ben de sildim. Aptallık.', 'kaya_tehdit'],
      [N, 'Kaya sana uzun uzun bakıyor. Sonra elini uzatıyor. Sıkışıyorsunuz. Bir anlaşma. Kaya bir anlaşmayı her zaman anlar. İşi bu.', 'kaya_anlasma'],
      ['kaya', 'Anlaştık. Sildim, evet. Misafirlerim yüzünden. On biri kırkta merdivende parti. Şarkı. Biri kustu. Necdet Bey görse belediyeye giderdi. Sildim.', 'kaya_anlasma'],
      ['kaya', 'Ama bir şey var. Kamera her şeyi buluta da yüklüyor. Otomatik. Telefondan sildim ama bulutta otuz gün duruyor. Şifremi unuttum. Teyzemin e-postasıyla açılmış hesap. Teyzem Almanya’da. Yarın arar, sıfırlatırım.'],
      [N, 'Bulut. Otuz gün. Kırk dakika bir yerlerde, bir sunucuda, bekliyor. Yarın.'],
      ['kaya', 'Bir şey daha. Silmeden önce o kaydı bir kere izledim. Partinin olduğu kısmı. Hızlı hızlı. Bir an, on iki olmadan birkaç dakika önce, merdivende biri vardı. Partinin arkasında, karanlıkta. Yukarı çıkıyordu. Ben misafir sandım. Ama misafirlerimin hepsi içerideydi o sırada.'],
      [N, 'Kaya bunu söylerken sesini alçaltıyor. İlk defa korkmuş görünüyor. Bir yabancı merdivende, bir parti, bir cinayet, bir silinmiş kayıt. Kaya fark etmeden bir katili silmiş olabilir.'],
      ['kaya', 'Yarın. Teyzem arar, şifreyi alırım, sana gösteririm. Söz. Ama Komiser’e söyleme. Lütfen. Önce sen bak.']],
      next: 'c3c' },

    c3c: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Kaya telefonunu açıyor. Bir uygulama. Airbnb. Bir bildirim. Norveçlilerin yorumu. Beş yıldız. Kaya okumak istemiyor. Sen istiyorsun.'],
      [N, 'Yorum İngilizce. Kaya tercüme ediyor, utanarak: “Harika bir Moda deneyimi! Ev sahibi Kaya çok sevimli. Bina tarihi ve karakterli. Tek tuhaflık: gece yarısından hemen önce merdivende bir baston sesi, sanki bir hayalet. Çok atmosferik! Kesinlikle tavsiye ederiz.”'],
      ['kaya', 'Hayalet. Beş yıldız ama hayalet. Teyzem okursa ne der?'],
      [N, 'Gece yarısından hemen önce. Merdivende bir baston sesi. Norveçliler duymuş. Yabancılar. Kimseyi tanımayan, hiçbir şeyden haberi olmayan iki turist.'],
      ['kaya', 'Biliyor musun, onlar o sırada balkondaydı. Sigara içiyorlardı. Balkon merdiven boşluğunun penceresine bakar. Bir şey görmüşler mi bilmiyorum. Yorumda yazmamışlar.'],
      [N, 'Kaya bir an düşünüyor. Sonra Norveçlilere mesaj yazıyor. İngilizce. “Merdivendeki hayaleti gördünüz mü? Merak ettim.” Gönder.'],
      [N, 'Cevap beş dakikada geliyor. Norveç’te saat sabahın onu. “Görmedik, sadece duyduk. Tık tık, yukarı doğru. Bir de bir koku. Vişne gibi. Tatlı. Hayaletler tütün içer mi? Haha.”'],
      ['kaya', 'Vişne. Bu ne demek şimdi?'],
      [N, 'Kaya bilmiyor. Sen biliyorsun. Asansör. Bir kabin. Bir baston. Vişneli tütün. Ama bir koku bir delil değil. Bir turistin şakası bir delil değil. Hepsi bir his.'],
      ['kaya', 'Bu yorumu silmem lazım değil mi? Airbnb kaçak, yorum delil. Belediye görürse.'],
      [N, 'Kaya parmağını “Sil” düğmesinin üstünde tutuyor. Sana bakıyor. “Ekran görüntüsü alayım mı önce?” diyor. Cevabını beklemeden alıyor. “Sende dursun” diyor, sana gönderiyor. “Bende durursa silerim. Biliyorum kendimi.”']],
      next: 'c3d' },

    c3d: { set: 'apartman', on: ['hulusi'], lines: [
      [N, 'Kaya’nın kapısından çıkarken merdivende Hulusi. Bekliyormuş. Elinde bir dosya, yüzünde emlakçı gülümsemesi. “Komşum!” diyor. “Sana bir teklifim var.”'],
      ['hulusi', 'Bu apartman artık “olaylı.” Biliyor musun ne demek? Olaylı apartmanın kirası düşer. Ama senin kiran düşmez, sözleşme bir yıllık. Sana daha iyi bir yer bulayım. Olaysız. Fenerbahçe’de bir daire. Deniz manzaralı. Komisyon yarım.'],
      [N, 'Hulusi dosyayı açıyor. Fotoğraflar. Deniz yok. Bir duvar. Hulusi bir fotoğrafı yakına tutuyor, köşede mavi bir leke. “Bu deniz” diyor. “Biraz uzak ama deniz.”'],
      [N, 'Reddediyorsun. Hulusi omuz silkiyor. Dosyayı kapatıyor. Sonra sesini alçaltıyor. Bir emlakçı fısıltısı, bir dedikodu kokusu.'],
      ['hulusi', 'Bak sana bir şey söyleyeyim. Ferruh Bey geçen ay beni çağırdı. Kızının dairesini değerlendirmemi istedi. Burada, on bir numaranın yanındaki. Damadı satmak istiyormuş. Acil.'],
      ['hulusi', 'Damadı bir şirket kurmuş. Asansör şirketi. Batmış galiba. Borçlar. Ferruh Bey çok sinirliydi. “Satılmayacak” dedi. Sonra “satılacak” dedi. Sonra beni kovdu.'],
      [N, 'Asansör şirketi. Hulusi bunu bir dedikodu olarak söylüyor. Önemini bilmiyor. Ya da biliyor ve satmaya çalışıyor. Hulusi her şeyi satar.'],
      ['hulusi', 'Bunu kimseye söyleme. Ferruh Bey hâkimdi. Hâkimler emlakçılara dava açar. Ben bir daha dava istemem. Geçen yıl bir tane yedim, bir kiracı bir balkonun deniz görmediğini ispatladı.'],
      [N, 'Hulusi merdivenden iniyor. Bir basamakta dönüyor. “Fenerbahçe’deki daire” diyor. “Düşün. Komisyon yarım. Olaysız.” Gidiyor. Bu apartmanda herkes bir şey biliyor. Herkes bir şey satıyor. Kimse bir şey söylemiyor.']],
      next: 'g3ara' },

    c4: { set: 'kafe', on: ['ezgi', 'lal'], lines: [
      [N, 'Moda. Köşedeki kahveci. Öğlen. Lal ile bir masaya oturuyorsunuz. İkiniz de yorgunsunuz. Lal kahvesine dokunmuyor, fincanını iki eliyle tutuyor, ısınmak için. Ağustosta.'],
      ['lal', 'Dedem her pazar beni buraya getirirdi. Küçükken. Kurabiye alırdı bana, kendine sade kahve. Hep aynı masa. Bu masa. Hep para üstünü sayardı, iki kere.'],
      [N, 'Lal gülümsüyor, ağlarken. Sonra gözlerini siliyor. Kafenin kapısı açılıyor. İçeri biri giriyor, koşarak. Ezgi. Takım elbiseli, saçları dağılmış, telefonu elinde.'],
      [N, 'Ezgi seni görüyor. Masaya geliyor. Oturmuyor. Ayakta, sesi titreyerek konuşuyor.'],
      ['ezgi', 'Burak dün gece eve gelmedi. Polis ifadesinden sonra çıktı, gitmedi. Telefonu kapalı. Ben biliyorum ki sığınakta bir şey yapıyor. Aylardır gece ikide kalkıp aşağı iniyor. Ben sormadım. Sormamam gerektiğini düşündüm. Şimdi bir adam öldü.'],
      ['ezgi', 'Burak katil değil. Biliyorum. Bir örümceği bile öldüremez, camdan dışarı atar. Ama bir şey saklıyor. Sığınakta. Sen Komiser’le konuşuyorsun. Ne yapmalıyım?'],
      [N, 'Ezgi hukuk bürosunda kâtip. Ticaret Sicil Gazetesi’ni okumayı bilir. Yükselen Asansör’ün sahibini bulabilir. Ama şu an tek düşündüğü kocası.', 'defter_fatura'],
      [N, 'Ezgi’nin gözleri yardım istiyor. Ama bir yandan kocasını polise vermekten korkuyor. Bir yandan da onu kaybetmekten.']],
      ipucu: 'Ezgi’ye nasıl yardım ettiğin, Burak’ın sırrının nasıl ortaya çıkacağını belirler. Bir de Ezgi’nin sana hangi kapıyı açacağını.',
      sure: 10,
      choices: [
        { t: '“Burak’ı bulalım. Önce biz konuşalım onunla. Sonra Komiser.”', to: 'c4b', set: 'ezgi_yardim', guven: { lal: +1 } },
        { t: '“Komiser Nalan’a söylemeliyiz. Şimdi. Burak’ın iyiliği için.”', to: 'c4b', set: 'ezgi_nalan', guven: { nalan: +1 } },
        { t: '“Ezgi, bu sizin aranızda. Ben karışamam.”', to: 'c4b', set: 'ezgi_uzak', varsayilan: true }] },

    c4b: { set: 'kafe', on: ['ezgi', 'lal'], lines: [
      [N, 'Ezgi derin bir nefes alıyor. Oturuyor. Lal ona kahvesini uzatıyor. Ezgi bir yudum alıyor. “Teşekkürler” diyor. “Bir yer biliyorum. Burak üzülünce oraya gider. Fenerbahçe’de, sahilde, bir bank.”', 'ezgi_yardim'],
      ['ezgi', 'Bir şey daha. Sen bana yardım edersen, ben de sana ederim. Lal söyledi, bir şirket arıyormuşsunuz. Yükselen Asansör. Ben Ticaret Sicil Gazetesi’nde bakarım. Bürodan. Yarın sabah.', 'ezgi_yardim'],
      [N, 'Ezgi bir an düşünüyor. Sonra başını sallıyor. “Haklısın” diyor. “Ama ben arayamam. Sen ara.” Komiser’e mesaj atıyorsun. Ezgi masaya bakıyor, kocasını ihbar etmiş gibi.', 'ezgi_nalan'],
      [N, 'Komiser’in cevabı çabuk: “Burak’ı bulduk. Fenerbahçe sahilinde, bir bankta uyuyordu. Karakola getiriyoruz. Konuşacağız. Ezgi Hanım da gelsin.” Ezgi okurken yüzü bembeyaz.', 'ezgi_nalan'],
      [N, 'Ezgi sana bakıyor. Sonra Lal’e. Bir şey söylemiyor. Sonra çantasını alıp çıkıyor. Kapıda duruyor, dönüyor. “Haklısın” diyor. “Benim aramda. Ama bu apartmanda kimse kimsenin arasında değil artık.”', 'ezgi_uzak'],
      [N, 'Ezgi gidiyor. Lal sana bakıyor. Bir şey diyecek, demiyor. Ama kahvesini masaya bırakış şekli bir şey söylüyor.', 'ezgi_uzak'],
      [N, 'Kafenin camından sokağa bakıyorsun. Karşı kaldırımda biri duruyor, bir an. Yaşlı bir adam. Takım elbise, papyon. Bastonuna dayanmış. Kafeye bakıyor. Ferruh Bey. Göz göze geliyorsunuz. Sonra Ferruh Bey bastonunu kaldırıp selam veriyor, yavaşça. Ve yürüyüp gidiyor.'],
      [N, 'Tık. Tık. Kaldırımda. Moda’nın taşlarında. Ses kafenin içine kadar geliyor. Ya da sen öyle sanıyorsun.']],
      next: 'c4c' },

    c4c: { set: 'sokak', on: ['lal'], lines: [
      [N, 'Kafeden çıkıyorsunuz. Papyonlu adam gitmiş. Ya da hiç orada değilmiş. Moda’nın sokakları. Lal yanında, ellerini montunun cebine sokmuş. Sahile doğru yürüyorsunuz.'],
      [N, 'Bir dondurmacı. Ağustosun son sıcakları. Lal durup iki dondurma alıyor. Kendisine fıstık, sana sormadan limon. “Dedem limon severdi” diyor. “Sen de seversin gibi geldi.” Seviyor musun? Şimdi seviyorsun.'],
      ['lal', 'Biliyor musun, dedemin bir papağanı var. Kliniğimde kalıyor. Adı Faiz. Bankacı papağanı. Bir tek kelime biliyor.'],
      ['lal', '“Aidat.” Sabahları bağırıyor. “Aidat! Aidat!” Kliniğe gelen müşteriler kendilerine söylendiğini sanıyor. Bir teyze geçen ay borcunu ödemeye kalktı.'],
      [N, 'Kahkahayı basıyorsun. Lal de. Dondurma elinden düşecek gibi oluyor. Bir martı yaklaşıyor, umutla. Lal martıyı kovalamıyor. “Martılar da canlı” diyor. “Ben veterinerim. Martıyı da tedavi ederim. Ama dondurmamı vermem.”'],
      [N, 'Sahile varıyorsunuz. Moda iskelesi. Bir bank. Oturuyorsunuz. Deniz gri. Karşıda Sarayburnu. Lal dondurmasını bitirip külahı martıya atıyor. Martı yakalıyor.'],
      ['lal', 'Dedem her pazar buraya gelirdi. Bu banka. Simit alırdı, yarısını martılara verirdi. Kuruşu kuruşuna hesap yapan adam, simidin yarısını martıya verirdi. Bunu hiç anlamadım.'],
      ['lal', 'Belki hesap yapmayı sevmiyordu. Belki hesap yapmak zorundaydı. Martılar onun hesap dışı tek şeyiydi.'],
      [N, 'Lal başını omzuna yaslıyor. Bir an. Sonra kaldırıyor. “Pardon” diyor. “Yoruldum.” Sen bir şey demiyorsun. Deniz bir şey demiyor. Martı bir şey bekliyor.']],
      next: 'g3nalan' },

    c4d: { set: 'apartman', on: ['burak'], lines: [
      [N, 'Apartmana dönüyorsun. Lobide Burak. Elinde bir çuval, içinde moloz. Üstü başı toz. Seni görünce duruyor. Gülümsüyor. Gergin.'],
      ['burak', 'Selam. Bir şey soracağım. Senin işin ses değil mi? Ses yalıtımı falan bilir misin?'],
      [N, 'Ses yalıtımı bilmiyorsun. Ses kurgusu biliyorsun. Farklı şeyler. Burak bunu dinlemiyor. Devam ediyor.'],
      ['burak', 'Çünkü bir makinem var. Bir bilgisayar. Gürültü yapıyor. Uğulduyor. Komşular duyarsa şikâyet ederler. Necdet Bey zaten... yani Necdet Bey zaten şikâyetçiydi. Allah rahmet eylesin.'],
      [N, 'Bir uğultu. Bodrumdan. Kalorifer dairesinden. Ağustosta. Telefonundaki ses haritası: “Bodrumda motor?” Burak’ın yüzü terli. Lobi serin, ama terli.'],
      ['burak', 'Neyse. Unut. Önemli değil. Ezgi’ye söyleme ama. Yani söyle, ama sorma. Yani... boş ver.'],
      [N, 'Burak çuvalı omzuna alıyor. Merdivenden iniyor. Aşağıya. Bodruma. Sığınağın olduğu kata. Ama sığınak mühürlü. Polis şeridi var. Burak şeridin önünde duruyor. Bakıyor. Sonra geri çıkıyor. Çuvalı sokaktaki konteynere atıyor.'],
      [N, 'Konteynerin yanından geçerken çuvala bakıyorsun. Moloz. Ama molozun arasında bir şey parlıyor. Bir kablo. Kalın, siyah. Bir de bir kutu. Üstünde bir yazı: “ASIC Miner.” Ne olduğunu bilmiyorsun. Telefonuna fotoğrafını çekiyorsun. Alışkanlık.']],
      next: 'c5' },

    c5: { set: 'ev', mood: 'gece', on: ['lal'], son: true, lines: [
      [N, 'Gece on bir. Dairende. Lal bu gece kendi evine gitti. Kurtuluş’ta, kliniğin üstünde. Gitmeden önce kapıda durdu, “Kapını kilitle” dedi. “İki kere.” Herkes aynı şeyi söylüyor.'],
      [N, 'Ses programı açık. Önünde iki dosya. Biri Necdet Bey’in mesajı, sonundaki iki tık. Ötekini henüz bilmiyorsun.', 'mesaj_dinle'],
      [N, 'Ses programı açık. Önünde Necdet Bey’in mesajı. Dün dinleyip bıraktığın mesaj. Şimdi programa atıyorsun. Dalga formu. Sonunda iki küçük diken. Büyütüyorsun. Tık. Tık. Metalik. Bir baston ucu gibi.', '!mesaj_dinle'],
      [N, 'Ve Gülseren Hanım’ın kaydı. Dört dakika on yedi saniye. “Tık. Tık. Yukarı doğru.” Gülseren Hanım sesi taklit ederken masaya vurmuş, parmağıyla. Kayıtta duyuluyor.', 'gulseren_kayit'],
      [N, 'Bir şey düşünüyorsun. Tık sesleri bir parmak izi gibidir. Her ayakkabının, her topuğun, her bastonun sesi farklı. Mermerde, betonda, tahtada. Bir ses kurgucusu bunu bilir. Bir reklamda topuk sesini on kere değiştirirsin, müşteri hep fark eder.'],
      [N, 'Ama karşılaştırmak için bir şey lazım. Kayıtta olan bir sesi, gerçekte olan bir sesle. Bir baston. Mermerde. Kaydedilmiş.'],
      [N, 'Kapının altından bir şey kayıyor. Bir kâğıt. Bu sefer mama paketi değil. Beyaz, düzgün katlanmış, kalın bir kâğıt. Pahalı. Bir zarf değil, bir kartvizit kâğıdı gibi.'],
      [N, 'Açıyorsun. Mavi mürekkep. Dolmakalem. Eğik, düzgün, eski usul bir el yazısı. Bir hâkimin yazısı gibi. Ya da bir öğretmenin.'],
      [N, 'Kâğıtta yazıyor: “Ses işine bak, yedi numara. Bazı sesler susmalı. Bazı kulaklar da.”'],
      [N, 'Kapı deliğine koşuyorsun. Merdiven karanlık. Işık yanmamış. Kimse yok. Ama yukarıdan, iki kat yukarıdan, bir kapının kapanma sesi. Yavaşça. İki kere tıkırdayarak kilitleniyor.'],
      [N, 'Ve merdiven boşluğunda, karanlıkta, vişne kokusu. Ağır, tatlı, pipo tütünü. Yavaş yavaş dağılıyor.'],
      [N, 'Telefonuna bakıyorsun. Komiser Nalan’ın numarası. Lal’in numarası. Kaya’nın, bugün kapıda verdiği numara. Saat gece yarısına dokuz var.'],
      [N, 'Yarın sığınağın mührü açılıyor. Yarın Kaya’nın bulutu açılıyor. Yarın Ezgi bir şirketin sahibini bulacak. Ve bu gece, birisi senin kulaklarının susmasını istiyor.']],
      gelecek: 'Sığınağın mührü kırılıyor: bir dolapta boş bir raf, bir köşede uğuldayan gizemli bir makine ve Remzi Efendi’nin yatağının altında kalın bir zarf.' }
  }
};
