import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 9: "Yasak Başladı"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Sabah bakkalda zarf ya da avukat bürosunda zarf, Şükrü Bey ve kedisi Mahkeme, Beylerbeyi'nde gazinoda erken zafer kutlaması, balkonda Cevdet,
// postacı bisikletiyle son tur, yasaktan yarım saat önce Semih'in videosu, mavi çamaşırlar, babanın mektubu, son gece.
// Büyük kararlar: k9_yayin_hepsi / k9_yayin_resmi / k9_yayin_yok (i2), k9_para_iade / k9_para_sakla (i2c, yalnızca k7_rusvet_al),
// k9_gece_oguz / k9_gece_deniz / k9_gece_aile (i3).

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  gorevler: [
    { id: 's9_yasak', ad: 'Son gün', alt: 'Akşam altıda propaganda yasağı başlıyor. O saate kadar elindekini doğru yere teslim et.',
      adimlar: [{ id: 'sukru', ad: 'Şükrü Bey’e en sağlam belgeyi göster' }, { id: 'gazino', ad: 'Gazinoda masa planını bul' }, { id: 'tur', ad: 'Babanın son turuna yetiş' }, { id: 'mektup', ad: 'Babanın mektubuna dokunma' }], gerek: 2,
      odul: { guven: { baba: +1 }, not: 'Yasak başladığında elindeki her şey yerli yerindeydi. Baban “postacı gibi” dedi.' } }],
  onceki: [
    ['Tapu zarfını kapalı hâliyle bir avukata götürmeye karar verdin.', 'k8_zarf_avukat'],
    ['Babanın üç yıl teslim etmediği zarfı Cevdet’e kendi elinle teslim etmeye karar verdin.', 'k8_zarf_iade'],
    ['Levent’teki sunuma gittin. Annen o gün yirmi bir kapı çaldı.', 'k8_is_git'],
    ['Levent’teki işini bıraktın.', 'k8_is_birak'],
    ['Murat’ın baklava kutusu hâlâ odanda.', 'k7_rusvet_al'],
    ['Baban taburcu oldu. Seçime bir gün var; akşam altıda yasak başlıyor.']],
  nodes: {
    g9soguk: { set: 'gazino', soguk: true, lines: [
      [N, 'Beylerbeyi’nde bir gazinoda beyaz örtülü masalar diziliyor. Sahnenin üstüne bir pankart asılmış: “Zafer Cevdet’in.” Seçim yarın.'],
      [N, 'Orkestra bir jingle’ı prova ediyor. Klarnetçi her seferinde notayı kaçırıyor ve neşeli şarkı bir cenaze marşına dönüyor.'],
      [N, 'Masaların birinin üstünde bir isim kartı duruyor. Garson önlüğü giymiş biri kartı çevirip okuyor.'],
      [N, 'O önlüğü giymeden önce sabahın erken saatinde bir zarfı teslim etmen gerekiyor.']],
      route: [['k8_zarf_iade', 'i0z'], ['', 'i0']] },

    i0z: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 9 · Yasak Başladı', on: ['cevdet'], lines: [
      [N, 'Sabah yedide bakkalın kepengi yeni kalkmış. Cevdet tezgâhta, gözleri kızarık; uyumadığı belli.'],
      [N, 'Zarfı tezgâha koyuyorsun. Kapalı, üç yıllık, köşesinde babanın kırmızı notu: “Teslim edilmedi. T.”'],
      [N, 'Cevdet zarfa bakıyor. Gönderen satırında kendi el yazısını tanıyor ve bir adım geri çekiliyor.'],
      ['cevdet', 'Bu… Bunu Tahsin’e ben verdim. Üç yıl önce. Gitti sanıyordum. Tapu da gelmedi diye ikinci kez istemedi.'],
      ['cevdet', 'Üç yıldır bostan bu yüzden duruyor demek. Postacı Tahsin yüzünden. Ben de başka bir şeye bağlıyordum.'],
      [N, 'Zarfı açmıyor. İki eliyle tutup tezgâhın altındaki çekmeceye koyuyor ve kilitliyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Babam teslim etmedi.', y: 0, cevap: 'Biliyorum. Görüyorum.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Bir zarfı teslim etmek de bir şey söylemektir. Ne söyleyeceksin?',
      choices: [
        { t: '“Babam sizden özür dilemiyor. Ama yüzünüze bakarak verin dedi.”', to: 'i0y', set: 'zarf_teslim_yuz', guven: { cevdet: +1, baba: +1 } },
        { t: '“Bunu yine Tapu’ya gönderecek misiniz?”', to: 'i0y', set: 'zarf_teslim_soru', guven: { oy: +1 } }] },

    i0y: { set: 'kuzguncuk', mood: 'safak', on: ['cevdet'], lines: [
      [N, 'Cevdet uzun süre sana bakıyor. Sonra başını sallıyor; yüzünde ilk kez yorgun bir gülümseme var.', 'zarf_teslim_yuz'],
      ['cevdet', 'Baban otuz sekiz yıl kapımı çaldı. Bir kere çalmadı. O bir kere bugün çaldı demek.', 'zarf_teslim_yuz'],
      ['cevdet', 'Göndermem. Kilitli kalsın. Kimseye de söyleme, ben de söylemeyeceğim. Bu zarf seçimden sonra konuşulsun.', 'zarf_teslim_soru'],
      [N, 'Kapıdan çıkarken annen arıyor. “Şükrü Bey’e gidiyoruz” diyor. “Sandık görevlileri için. Hazırlan.”']],
      next: 'i0' },

    i0: { set: 'avukat_burosu', bolum: 'Bölüm 9 · Yasak Başladı', on: ['nuran'], lines: [
      [N, 'Üsküdar’da eski bir hanın üçüncü katında kapıda pirinç bir tabela var: “Av. Şükrü Erdem.” Annenin kırk yıllık gözleme müşterisi.'],
      [N, 'Şükrü Bey yetmişlerinde, gözlüğü burnunun ucunda. Masasında dosyalar ve dosyaların üstünde uyuyan sarman bir kedi var: Mahkeme.'],
      ['nuran', 'Şükrü Bey, sizi tanırım. Kırk yıldır her cumartesi iki gözleme, biri peynirli biri patatesli. Şimdi sıra sizde.'],
      [N, 'Zarfı kapalı hâliyle masaya koyuyorsun. Şükrü Bey zarfı kedinin altından çekmeye çalışıyor; kedi kalkmıyor.', 'k8_zarf_avukat'],
      [N, 'Şükrü Bey, yarın sandık başında itiraz edebilmeleri için görevlilerin elinde ne olması gerektiğini soruyor.', 'k8_zarf_iade'],
      ['nuran', 'Peynirli ve patatesli. Yanlış hatırladığımı düşünme Şükrü.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne…', y: 0, cevap: 'Ne? Kırk yıl. Hatırlatıyorum.' }, { t: 'Haha!', y: 1 }] }],
      next: 'i0b' },

    i0b: { set: 'avukat_burosu', on: ['nuran'], lines: [
      [N, 'Şükrü Bey sonunda zarfı kedinin altından alıyor ve açıyor. İçinden tek sayfa çıkıyor: Kuzguncuk Muhtarlığı’nın bostanın Kuzguncuk Yapı’ya kiralanmasına “olumlu” görüşü. Kaşeli, imzalı, üç yıl önceki tarihle.', 'k8_zarf_avukat'],
      [N, 'Şükrü Bey gözlüğünü çıkarıyor. “Bu bir görüş, suç değil” diyor. “Ama bir planla, bir sesle, bir seçmen listesiyle yan yana koyarsan suç gibi durur.”', 'k8_zarf_avukat'],
      [N, 'Şükrü Bey kalemini dosyanın üstüne bırakıyor. “Elinizde ne varsa gösterin” diyor. “Hepsi değil, en sağlamı.”']],
      next: 'g9kanit' },

    g9kanit: { set: 'avukat_burosu', on: ['nuran'], lines: [
      [N, 'Mahkeme bir dosyadan ötekine geçip tam ortaya kuruluyor. Şükrü Bey bekliyor.']],
      ipucu: 'Bir avukat hatırayı değil kâğıdı, ama en çok da birinin kendi sözünü sever.',
      oyun: { tur: 'kanit', kim: 'nuran', soru: 'Şükrü Bey’e en sağlam belgeyi göster.', esyalar: [
        { id: 'ses', delil: 'ses', sonuc: 'dogru', tepki: 'Şükrü Bey kaydı iki kez dinliyor. “Seçimden sonra bostan bizim.” Kalemini bırakıyor. “Kendi sesi” diyor. “Bundan sağlamı olmaz.”' },
        { id: 'plan', delil: 'plan', sonuc: 'dogru', tepki: 'Şükrü Bey fotoğrafı büyütüyor. “Kaşe kutusu boş” diyor. “Boş kutu bazen dolusundan çok konuşur.”' },
        { id: 'hayalet', delil: 'hayalet', sonuc: 'dogru', tepki: 'Kırk bir isim, kurulun mührü. Şükrü Bey başını sallıyor. “Kurul baktıysa savcı da bakar.”' },
        { id: 'kart', ad: 'Murat’ın kartı', t: 'Vapurda buldun. Arkasında Cevdet’in el yazısı: “41 · tamam · seçimden sonra.”', if: 'g7_kart41', sonuc: 'dogru', tepki: 'Şükrü Bey kartı ışığa tutuyor. “El yazısı bilirkişiye gider” diyor. “Kırk bir rakamı da gider.”' },
        { id: 'dilekce', ad: 'Bostan dilekçesi', t: 'Babanın topladığı imzalar. Yüz on iki isim, en üstte Hayriye Teyze.', sonuc: 'dogru', tepki: 'Şükrü Bey imzaları sayıyor. “Yüz on iki komşu” diyor. “Bir mahallenin sesi. Savcı bunu da okur.”' },
        { id: 'baklava', ad: 'Murat’ın baklava kutusu', t: 'Yeşil kurdeleli. Altında hâlâ zarf var.', if: 'k7_rusvet_al', sonuc: 'komik', tepki: 'Şükrü Bey kutuyu açıp zarfa bakıyor ve kutuyu yavaşça kapatıyor. “Bunu bana göstermedin” diyor. “Ben de görmedim.”' }],
        sonucMetni: { dogru: 'Şükrü Bey bir dosya açıyor, sırtına yazıyor: “Kuzguncuk Bostanı.” Mahkeme dosyanın üstüne yatıyor.', yanlis: 'Şükrü Bey “Başka?” diyor. Mahkeme esniyor.', komik: 'Şükrü Bey kutuyu masanın altına itiyor. Mahkeme kutunun üstüne yatıyor.' } },
      choices: [
        { t: 'Şükrü Bey’e en sağlam belgeyi gösterdin.', to: 'i0x', sonuc: 'dogru', adim: 's9_yasak.sukru', set: 'g9_sukru_dosya', guven: { anne: +1 } },
        { t: 'Şükrü Bey ikna olmadı.', to: 'i0x', set: 'g9_sukru_kusku' }] },

    i0x: { set: 'sokak', on: ['nuran'], lines: [
      [N, 'Üsküdar çarşısında cumartesi kalabalığı var. Balıkçılar, kasaplar, pazarcılar bağırıyor; annen bir domates tezgâhının önünde duruyor.'],
      [N, 'Domatesleri tek tek eline alıp kokluyor. “Bu domates Kuzguncuk bostanının domatesi değil” diyor pazarcıya. “Bostanınki gibi kokmuyor.”'],
      ['nuran', 'Seçim bitince Oğuz’dan alacağım domatesi. Bostan kalırsa.'],
      [N, 'Telefonun titriyor. Bilinmeyen bir numara: “Beylerbeyi, gazino. Bu akşam zafer kutlaması. Garson eksik. Selçuk.”', 'selcuk_konus'],
      [N, 'Semih yazıyor: “Cevdet Beylerbeyi’nde gazino tutmuş, zafer kutlaması. Yarın seçim, bugün kutluyor. Garson arıyorlarmış.”', 'selcuk_birak']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kalacak anne.', y: 1, cevap: 'İnşallah.' }, { t: '(domatesi kokla)', y: 0 }] }],
      ipucu: 'Cevdet’in kutlamasına garson olarak girmek. Annen ne der?',
      choices: [
        { t: 'Anneni motora bindir, sen Beylerbeyi’ne git.', to: 'i0w', set: 'gazino_git', guven: { oy: +1 } },
        { t: 'Annene söyle: “Gazinoya gidiyorum. Garson olarak.”', to: 'i0w', set: 'gazino_soyle', guven: { anne: +1 } }] },

    i0w: { set: 'sokak', lines: [
      [N, 'Beylerbeyi otobüsündeyken telefonun çalıyor. Bir kurye: “Levent’ten adınıza bir koli var. Masanızdaki eşyalar. Kuzguncuk’ta kimse kapıyı açmıyor.”', 'k8_is_birak'],
      [N, 'Beylerbeyi otobüsündeyken telefonun çalıyor. Kaan: “Pazartesi sabah yeni müşteri, dokuzda. Yarınki sonuçla uğraşma, erken yat.”', 'k8_is_git'],
      [N, 'Otobüs Kuzguncuk’tan geçiyor. Pencereden bakkalın camı, babanın afişi ve yokuşun başı bir an görünüp kayboluyor.']],
      ipucu: 'Levent seni bir kez daha arıyor. Bu sefer cevabın küçük, ama yarın akşam hatırlayacaksın.',
      choices: [
        { t: '“Fırının yanına bırakın. Hamdi abi alır.”', to: 'i1d', set: 'koli_hamdi', if: 'k8_is_birak' },
        { t: '“Geri götürün. İçinde benden bir şey kalmadı.”', to: 'i1d', set: 'koli_iade', if: 'k8_is_birak' },
        { t: '“Dokuzda oradayım Kaan.”', to: 'i1d', set: 'kaan_tamam', if: 'k8_is_git' },
        { t: '“Pazartesi öğlen geleyim Kaan. Sabah sayım var.”', to: 'i1d', set: 'kaan_oglen', if: 'k8_is_git' }] },

    i1d: { set: 'gazino', lines: [
      [N, 'Annenin sözü aklında: “Önlüğü düzgün bağla. Garson önlüğü yamuk bağlanmaz.”', 'gazino_soyle'],
      [N, 'Beylerbeyi’nde gazinonun önünde asmalar, fenerler ve beyaz örtülü masalar var. Kapıda kırmızı yelekli bir vale duruyor: Selçuk.'],
      [N, 'Selçuk seni görünce bir an duraksıyor, sonra mutfak kapısını gösterip başını eğiyor.', 'selcuk_konus'],
      [N, 'Selçuk seni görünce gözünü kaçırıyor ama durdurmuyor. Mutfak kapısı açık.', 'selcuk_birak'],
      [N, 'Mutfakta buhar ve tencere sesleri var. Biri sana bir önlük fırlatıyor ve bir tepsi bardak tutuşturuyor: “Salona. Çabuk.”']],
      next: 'g9ara' },

    g9ara: { set: 'gazino', lines: [
      [N, 'Salonda garsonlar masaları diziyor. Sahnenin önündeki uzun masanın üstüne isim kartları konmuş.']],
      ipucu: 'Bir zafer kutlamasında en önemli bilgi, kimin nerede oturacağıdır.',
      oyun: { tur: 'ara', soru: 'Tepsiyi taşırken masa planını bul.', gerek: 1, hak: 3,
        noktalar: [
          { yer: 'ortu', ad: 'Sahne', t: 'Sahneye kurulan uzun masanın örtüsünde isim kartları: “Murat Kaya · Cevdet Bey · İmar Müdürü.” Üçü yan yana, en önde.' },
          { yer: 'mum', ad: 'Sahne ışıkları', bos: true, t: 'Sahne ışıklarının hepsine turuncu jelatin geçirilmiş. Kuzguncuk Yapı’nın rengi. Tesadüf olduğuna kimse inanmaz.' },
          { yer: 'sandalye', ad: 'Basamaklar', bos: true, t: 'Sahnenin basamaklarına kurdele bağlanmış. Kurdelelerin ucunda küçük, plastik palmiyeler.' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdenin kenarında bir yangın tüpü asılı. Perde yamuk, yangın tüpü düz.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede bir peçete. Üstünde bir telefon numarası ve bir kalp. Başka bir hikâye.' }],
        sonucMetni: { tamam: 'Kartların fotoğrafını çekip tepsiyi masaya bırakıyorsun. Murat, Cevdet ve İmar Müdürü aynı masada.', eksik: 'Şef garson tepsiyi elinden alıp seni mutfağa geri yolluyor.' } },
      choices: [
        { t: 'Masa planını buldun.', to: 'i0p', sonuc: 'tamam', adim: 's9_yasak.gazino', set: 'g9_masa_plani', guven: { oy: +1 } },
        { t: 'Masa planını bulamadın.', to: 'i0p', set: 'g9_masa_yok' }] },

    i0p: { set: 'gazino', lines: [
      [N, 'Mutfakta pastacı seni kolundan çekiyor. Önünde üç katlı bir pasta var, üstünde kremayla yazılmış: “Hizmet Sürekdir.”'],
      [N, '“Bir harf eksik” diyor. “Benim elim titriyor, sabahtan beri ayaktayım. Sen genç bir garsonsun, düzelt şunu.”'],
      [N, 'Krema torbasını eline tutuşturuyor. Salonun kapısı açılmak üzere.']],
      ipucu: 'Bir pastanın üstündeki yazı yarın kimsenin aklında kalmaz. Ama bu akşam birinin gözüne çarpabilir.',
      choices: [
        { t: 'Eksik harfi ekle: “Hizmet Süreklidir.”', to: 'i1', set: 'pasta_duzelt' },
        { t: 'Torbayı geri ver: “Böyle daha doğru usta.”', to: 'i1', set: 'pasta_birak' },
        { t: 'Altına küçük harflerle ekle: “Sandık yarın.”', to: 'i1', set: 'pasta_sandik' }] },

    i1: { set: 'gazino', on: ['cevdet', 'murat'], lines: [
      [N, 'Kapı açılıyor; Murat Bey ve Cevdet giriyor. Murat Bey güneş gözlüğünü başına itmiş, Cevdet’in koluna girmiş.'],
      ['murat', 'Yarın bu saatte kaşe hazır, değil mi Cevdet Bey? Pazartesi iş makineleri.'],
      ['cevdet', 'Yarın sandık var Murat Bey. Sandıktan önce kutlama olmaz, uğursuzluktur.'],
      [N, 'Pasta sahnenin önünde duruyor; yazısı düzgün. Cevdet yazıya bakıp başını hafifçe sallıyor, sanki birinin doğru yazdığını fark etmiş gibi.', 'pasta_duzelt'],
      [N, 'Cevdet pastanın önünden geçerken duruyor. “Sürekdir” diye okuyor, yüksek sesle. Murat Bey duymuyor; Cevdet ilk kez gülüyor.', 'pasta_birak'],
      [N, 'Murat Bey pastanın altındaki “Sandık yarın” yazısını görünce gülümsemesi donuyor. Cevdet yazıya uzun uzun bakıyor ve hiçbir şey söylemiyor.', 'pasta_sandik'],
      ['murat', 'Uğur bizde. Hayaletler bizde, kaşe bizde. Postacı yatakta.', 'k6_itiraz_basin'],
      ['murat', 'Hayaletler gitti, olsun. Kaşe bizde. Postacı yatakta.', 'k6_itiraz_resmi'],
      [N, 'Bir garson Cevdet’in kulağına bir şey fısıldıyor. Cevdet salona göz gezdiriyor, tepsi tutan elinde duruyor.']],
      ipucu: 'Cevdet seni tanıdı mı?',
      choices: [
        { t: 'Başını kaldır, Cevdet’le göz göze gel.', to: 'i1b', set: 'gazino_goz', guven: { cevdet: +1 } },
        { t: 'Tepsiyi bırakıp mutfağa geri dön.', to: 'i1b', set: 'gazino_kac' }] },

    i1b: { set: 'gazino_ust', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Akşamüstü bir garson sana katlanmış bir kâğıt uzatıyor: “Balkona gel.” Üst kattaki balkonda Cevdet yalnız, Boğaz’a bakıyor.'],
      ['cevdet', 'Garson olmuşsun. Yakışmış. Baban da yakışırdı, her şey yakışır ona.'],
      ['cevdet', 'Kırk bir ismi sana bir kere söyledim, bir daha söylemem. On sekiz yıl sildirmedim; ben biliyordum, sen öğrendin. Ödeştik.', 'cevdet>=4'],
      ['cevdet', 'Zarfı getirdin bu sabah. Murat bilmiyor. Bilmeyecek de.', 'k8_zarf_iade'],
      ['cevdet', 'Ne arıyorsun burada? Yarın sandık var. Git, babanın yanında ol.', 'cevdet<=3'],
      [N, 'Cevdet tespihini korkuluğun üstüne bırakıyor. Aşağıda orkestra yine notayı kaçırıyor.'],
      ['cevdet', 'Bir dakika. Bir telefon edeceğim.']],
      next: 'i1r' },

    i1r: { set: 'gazino_ust', mood: 'gece', lines: [
      [N, 'Cevdet içeri girip kapıyı kapatıyor. Balkonda yalnız kalıyorsun.']],
      route: [['k4_tane_sakla', 'i1e'], ['', 'i1e2']] },

    i1e: { set: 'gazino_ust', mood: 'gece', lines: [
      [N, 'Korkulukta tespih duruyor. Kehribar taneler akşam ışığında bal gibi parlıyor. İpin bir yerinde bir boşluk var; bir tane eksik.'],
      [N, 'Cebindeki tane parmaklarının arasında. Bostanda, fenerin söndüğü yerde bulduğun tane.'],
      [N, 'İçeriden Cevdet’in sesi geliyor; telefonda “Hayır Murat Bey” diyor, sonra susuyor.']],
      ipucu: 'Bir tespihi tamamlamak bir şeyi affetmek midir?',
      choices: [
        { t: 'Taneyi ipe geçir, düğümle. Tespihi korkulukta bırak.', to: 'i1f', set: 'tespih_tamam', guven: { cevdet: +1, oy: +1 }, adim: 's9_yasak.mektup' },
        { t: 'Tespihi al. Babana götür. Ne yapacağını o bilir.', to: 'i1f', set: 'tespih_al', guven: { baba: +1 } },
        { t: 'Dokunma. Korkulukta kalsın, tane de cebinde.', to: 'i1f', set: 'tespih_birak' }] },

    i1e2: { set: 'gazino_ust', mood: 'gece', lines: [
      [N, 'Korkulukta tespih duruyor; otuz üç tane, eksiksiz. Münazara gecesi verdiğin tane yerine geçmiş.'],
      [N, 'İçeriden Cevdet’in sesi geliyor; telefonda “Hayır Murat Bey” diyor, sonra susuyor.'],
      [N, 'Kapı açılıyor. Cevdet tespihi korkuluktan alıp sana uzatıyor. “Babana ver” diyor. “Annemin tespihi. O bilir ne yapacağını.”']],
      ipucu: 'Cevdet sana annesinin tespihini uzatıyor.',
      choices: [
        { t: 'Tespihi al: “Veririm muhtarım.”', to: 'i1f', set: 'tespih_emanet', guven: { cevdet: +1, baba: +1 } },
        { t: '“Kendiniz verin. Yarın sandık başında.”', to: 'i1f', set: 'tespih_kendin', guven: { cevdet: +1 } }] },

    i1f: { set: 'gazino_ust', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Cevdet balkona dönüyor, tespihi görüyor. Taneleri tek tek sayıyor; otuz üçe gelince duruyor ve gözlerini kapatıyor.', 'tespih_tamam'],
      [N, 'Cevdet balkona dönüyor ve korkuluğun boş olduğunu görüyor. Sana bakıyor, bir şey sormuyor.', 'tespih_al'],
      [N, 'Cevdet tespihini alıyor, saymadan cebine koyuyor. Eksik tanenin nerede olduğunu biliyor; söylemiyor.', 'tespih_birak'],
      [N, 'Cevdet başını sallayıp tespihi cebine koyuyor. “Yarın” diyor. “Sandık başında. Tamam.”', 'tespih_kendin'],
      [N, 'Aşağıda orkestra şefi bağırıyor: “Neşeli çalın! Zafer bu!” Klarnet bir daha deniyor; yine cenaze marşı çıkıyor.']],
      next: 'i1c' },

    i1c: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Gazinodan çıkıyorsun; garson önlüğü hâlâ üstünde. Beylerbeyi sahilinde balıkçılar oltalarını topluyor.'],
      [N, 'Bir balıkçı önlüğüne bakıp gazinoda mı çalıştığını soruyor. “Bir akşamlığına” diyorsun.'],
      [N, 'Balıkçı ağına bakarak Cevdet’in on sekiz yıldır aynı gazinoda kutlama yaptığını anlatıyor. “Her seferinde bir gün önce” diyor. “Uğur getirsin diye.”'],
      [N, 'Balıkçı gülüyor. “Bir akşamlık iş en iyisi” diyor. “Sabah kimse hatırlamaz.” Saat dört buçuk; yasağa bir buçuk saat var.'],
      [N, 'Kuzguncuk’un girişinde afiş ekibinin üç çocuğu bir basamakta oturmuş, son raporu okuyor: yüz on iki afiş ayakta, iki yüz otuz gözleme dağıtıldı.'],
      [N, 'Kısa boylu çocuk raporu katlayıp sana uzatıyor. “Yasak başlayınca afişleri biz mi sökeceğiz?” diye soruyor. “Kanun öyle diyormuş.”']],
      ipucu: 'Bir afişi sökmek de asmak kadar emek ister.',
      choices: [
        { t: '“Sökmeyin. Seçimden sonra hepimiz birlikte sökeriz.”', to: 'i1h', set: 'afis_kalsin', guven: { oy: +1 } },
        { t: '“Kanun ne diyorsa. Ama yavaş sökün, yırtmayın.”', to: 'i1h', set: 'afis_sok', guven: { baba: +1 } }] },

    i1h: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Bakkalın köşesinde bir bisiklet zili çalıyor. Baban eski postacı bisikletinin üstünde, ter içinde; kravatı gevşek, doktorun yasakladığı her şeyi yapıyor.'],
      [N, 'Bisikletin sepetinde bir kavanoz reçel, iki paket çay ve bir fesleğen saksısı var. Hepsi kapılardan.'],
      ['tahsin', 'Son tur. Postacı emekli olurken son turunu atar. Benimki kırk gün gecikti.'],
      ['tahsin', 'Ayten Hanım fesleğen verdi. Oğlunun ağzından yazdığım o mektubu biliyormuş, kırk yıldır. Bugün söyledi.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Baba, doktor!', y: 0, cevap: 'Doktor da postacı değil.' }, { t: 'Helal baba.', y: 1 }] }],
      ipucu: 'Babanın son turu. Doktor ne derse desin.',
      choices: [
        { t: 'Bisikletin gidonunu tut: “Yeter baba. İn, yürüyerek gidelim.”', to: 'i1i', set: 'baba_durdur', guven: { anne: +1 }, adim: 's9_yasak.tur' },
        { t: 'Bisikleti arkadan it: “Son üç kapı. Ben iterim.”', to: 'i1i', set: 'baba_eslik', guven: { baba: +1 }, adim: 's9_yasak.tur' }] },

    i1i: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Baban bisikletten iniyor, nefes nefese. Fesleğeni kucağına alıp yanında yürüyor; bisikleti sen sürüyorsun.', 'baba_durdur'],
      [N, 'Son üç kapıyı birlikte çalıyorsunuz. Üçüncü kapıyı Necati amca açıyor, telefonunda kocaman harflerle bir yazı: “YARIN SANDIKTA.”', 'baba_eslik'],
      [N, 'Saat beş buçuk. Yasağa yarım saat var. Semih yokuşun başından koşarak geliyor, telefonu havada.']],
      next: 'i2' },

    i2: { set: 'kuzguncuk', mood: 'gece', on: ['semih'], soru: 'Semih’in videosunu ne yapacaksın?', lines: [
      [N, 'Afişler duvarlarda son kez duruyor: babanın yüzü, Cevdet’in yüzü, Deniz’in QR kodu.'],
      ['semih', 'Hazır. Her şey bir videoda. Yarım saat sonra yasak, sonra hiçbir şey atamayız.'],
      [N, 'Videoda kırk bir hayalet, Ataşehir’deki plan, gazinodaki masa kartları var.'],
      [N, 'Murat’ın vapurdaki sesi de var: “Seçimden sonra bostan bizim.”', 'k7_rusvet_kayit'],
      ['semih', 'Bir tık. Mahalle bu gece görür, yarın sandığa gider. Ya da hiç görmez.']],
      ipucu: 'Bir video bir gecede bir seçimi değiştirebilir. Ya da bir savcılığı.',
      choices: [
        { t: '“Gönder. Hepsini. Şimdi.”', to: 'i2b', set: 'k9_yayin_hepsi', guven: { oy: +1, baba: -1 },
          buyuk: 'Yasaktan yarım saat önce her şeyi internete verdin.' },
        { t: '“Atmıyoruz. Pazartesi savcılığa, Şükrü Bey’le. Usulüyle.”', to: 'i2b', set: ['k9_yayin_resmi', 'hukuk'], guven: { baba: +1 },
          buyuk: 'Videoyu yayınlamadın; her şeyi Şükrü Bey’le savcılığa götürmeye karar verdin.' },
        { t: '“Sil. Babam kendi yüzüyle kazansın ya da kaybetsin.”', to: 'i2b', set: 'k9_yayin_yok', guven: { baba: +1, oy: -1 },
          buyuk: 'Semih’in videosunu sildirdin; sandığa yalnızca babanın yüzü kaldı.' }] },

    i2b: { set: 'kuzguncuk', mood: 'gece', on: ['semih', 'nuran'], lines: [
      [N, 'Semih tuşa basıyor. Yirmi dakikada yüz bin izlenme. Bakkalın camındaki ışık söndüğü anda mahallenin bütün telefonları titriyor.', 'k9_yayin_hepsi'],
      [N, 'Semih telefonu cebine koyuyor. “Usulüyle” diyor, kelimeyi ilk kez söylüyormuş gibi. “Babanın lafı bu.”', 'k9_yayin_resmi'],
      [N, 'Semih bir süre ekrana bakıyor, sonra siliyor. “Yazık” diyor. “Ama haklısın. Galiba.”', 'k9_yayin_yok'],
      [N, 'Annen kapıda elinde bir tepsiyle bekliyor. Gözleme değil, kurabiye. Yasaktan sonra propaganda yok, ama kurabiye propaganda sayılmaz.'],
      ['nuran', 'Komşuya kurabiye götürmek kanunda var mı? Yok. O zaman serbest.']],
      route: [['k7_rusvet_al', 'i2c'], ['', 'i2e']] },

    i2c: { set: 'kuzguncuk_oda', mood: 'gece', lines: [
      [N, 'Odanın köşesinde yeşil kurdeleli kutu duruyor. Kurdeleyi çözüyorsun; içinden fıstık ve şerbet kokusu yükseliyor.'],
      [N, 'Baklavaların altında beyaz bir zarf var, kalın. Saymaya gerek yok.'],
      [N, 'Pencereden bir arı giriyor, kutunun üstünde dönüyor. Yarın sandık var.']],
      ipucu: 'Bu kutu bu odada bir gece daha kalırsa, yarın sabah sandığa seninle gelir.',
      choices: [
        { t: 'Kutuyu kapat. Bir kuryeyle Murat’a geri gönder. Bir not ekle.', to: 'i2e', set: 'k9_para_iade', guven: { baba: +1 },
          buyuk: 'Murat’ın parasını seçimden önceki gece geri gönderdin.' },
        { t: 'Kutuyu dolaba koy. Yarın düşünürsün.', to: 'i2e', set: 'k9_para_sakla', guven: { oy: -1 },
          buyuk: 'Murat’ın parasını dolapta sakladın.' }] },

    i2e: { set: 'kuzguncuk', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Notu yazıyorsun: “Baklavayı annem yapar.” Kurye kutuyu alıp yokuşu iniyor.', 'k9_para_iade'],
      [N, 'Dolabın kapağını kapatıyorsun. Kapak bir türlü tam kapanmıyor.', 'k9_para_sakla'],
      [N, 'Kutu kapının arkasında, sen sokaktasın. Saat altıya iki dakika var.', 'k9_para_sakla']],
      next: 'i2h' },

    i2h: { set: 'kuzguncuk', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Saat altı. Yasak başladı. Cevdet’in minibüsü sokağın başında duruyor; hoparlörler sustu, şoför camdan sarkmış simit yiyor.'],
      [N, 'Balkonlarda çamaşır ipleri asılı ve hepsinde aynı renk var: mavi. Babanın afişlerinin rengi.'],
      ['hayriye', 'Çamaşır asmak yasak değil. Benim çamaşırlarım hep maviydi zaten.'],
      [N, 'Zabıta minibüsü yokuştan geçiyor. Memurların gömlekleri de mavi; ikisi de balkonlara bakıp gülüyor.'],
      [N, 'Hayriye Teyze penceresinden iple bir sepet sarkıtıyor. İçinde bir termos çay ve bir tabak börek var; üstünde bir not: “Oğuz’a. Nöbet yemeği.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Haha, teyze!', y: 1, ifade: 'kahkaha', cevap: 'Ne gülüyorsun? Çamaşır bu.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'i2z' },

    i2z: { set: 'kuzguncuk', on: ['hayriye'], lines: [
      [N, 'Zabıta minibüsü Hayriye Teyze’nin kapısının önünde duruyor. İnen tombul memuru tanıyorsun: iskeledeki gözleme tezgâhını kaldırmaya gelen.'],
      [N, 'Memur balkonlara bakıp kâğıdını çıkarıyor, sonra geri koyuyor. “O gün kuyrukta kimse el kaldırmamıştı” diyor sana. “Ben de bugün kaldırmayayım diyorum.”', 'k3_zabita_dir'],
      [N, 'Memur balkonlara bakıp kâğıdını çıkarıyor. “O gün tezgâhı kaldırdınız, gözlemeler kapı kapı gitti” diyor. “Bizim eve de geldi. Annem hâlâ anlatıyor.”', 'k3_zabita_kapi'],
      [N, '“Ama şikâyet var” diyor. “Biri aramış, mavi çamaşır propaganda sayılır mı diye. Ben de size soruyorum.”']],
      ipucu: 'Yasak başladı. Bir zabıtaya vereceğin cevap bütün yokuşun balkonlarını ilgilendiriyor.',
      choices: [
        { t: '“Çamaşır çamaşırdır memur bey. Sizin gömleğiniz de mavi.”', to: 'i2y', set: 'mavi_gomlek' },
        { t: '“Kuruyunca toplarız memur bey. Gece nem olur.”', to: 'i2y', set: 'mavi_topla' },
        { t: 'Hayriye Teyze’nin penceresine bak. Cevabı o versin.', to: 'i2y', set: 'mavi_hayriye' }] },

    i2y: { set: 'kuzguncuk', on: ['hayriye'], lines: [
      [N, 'Memur kendi gömleğine bakıyor, sonra gülüyor. “Bu devletin rengi” diyor ve minibüse binip gidiyor.', 'mavi_gomlek'],
      [N, 'Memur başını sallıyor. “Nem olur, doğru” diyor. Minibüs uzaklaşırken balkonlarda kimse çamaşır toplamıyor.', 'mavi_topla'],
      ['hayriye', 'Benim çamaşırım kırk yıldır mavi! Kırk yıldır propaganda mı yapıyorum ben?', 'mavi_hayriye'],
      [N, 'Memur pencereye selam verip minibüse biniyor. Hayriye Teyze perdeyi kapatmadan önce sana göz kırpıyor.', 'mavi_hayriye'],
      [N, 'Minibüsün arkasından Hayriye Teyze’nin ipi yeniden sallanıyor.']],
      next: 'i2k' },

    i2k: { set: 'kuzguncuk', mood: 'gece', on: ['hayriye'], lines: [
      ['hayriye', 'Götür şunu bostana. Bu gece o çocuk aç kalmasın. Ben inemiyorum, dizim.'],
      [N, 'Sepeti alıyorsun. Börek sıcak; Hayriye Teyze onu sabahtan beri saklıyormuş gibi bir hâli var.'],
      ['hayriye', 'Bir de söyle ona: kocam İsmail de o incirin altında nöbet tutardı. Kırk yıl önce, belediye ilk geldiğinde. Kazandık o zaman.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kazandınız mı?', y: 1, cevap: 'Kazandık. Bir incirle, bir tavlayla.' }, { t: '(gülümse)', y: 0 }] }],
      ipucu: 'Hayriye Teyze’nin sepeti bostana gidecek. Kiminle?',
      choices: [
        { t: 'Sepeti hemen bostana götür, Oğuz’a ver.', to: 'i2m', set: 'sepet_oguz', guven: { oguz: +1 } },
        { t: 'Sepeti evde babana göster: “Hayriye Teyze’den.”', to: 'i2m', set: 'sepet_baba', guven: { baba: +1 } }] },

    i2m: { set: 'kuzguncuk', mood: 'gece', lines: [
      [N, 'Oğuz sepeti tel örgünün deliğinden alıyor. Böreği ikiye bölüp yarısını sana uzatıyor. “Sonra gel” diyor. “Gece uzun.”', 'sepet_oguz'],
      [N, 'Baban sepeti görünce gülüyor. “Hayriye kırk yıl önce de böyle yapardı” diyor. “Bostana böreği ben taşırdım, postacı diye.”', 'sepet_baba'],
      [N, 'Mutfaktan dolmakalemin kâğıda sürtünme sesi geliyor.']],
      next: 'i2f' },

    i2f: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      [N, 'Mutfak masasında baban dolmakalemle bir mektup yazıyor. Kâğıt annenin çeyiz sandığından; kenarı dantelli.'],
      ['nuran', 'Tahsin, yasak başladı. Mektup da mı yasak değil?'],
      ['tahsin', 'Mektup hiçbir zaman yasak değildir Nuran. Otuz sekiz yıl dağıttım, bir tanesine yasak demediler.'],
      [N, 'Zarfın üstüne tek bir isim yazıyor: Cevdet. Pul yapıştırmıyor; elden verilecek.'],
      [N, 'Masada Cevdet’in annesinin tespihi duruyor. Baban yazarken tanelere bir kez dokunuyor.', 'tespih_al'],
      [N, 'Masada Cevdet’in annesinin tespihi duruyor. Baban yazarken tanelere bir kez dokunuyor.', 'tespih_emanet']],
      ipucu: 'Bir postacının yazdığı mektup.',
      choices: [
        { t: '“Ne yazıyorsun baba? Okuyabilir miyim?”', to: 'i2g', set: 'mektup_oku', guven: { anne: +1 } },
        { t: 'Bir şey sorma. Mektup onun.', to: 'i2g', set: 'mektup_saygi', guven: { baba: +1 }, adim: 's9_yasak.mektup' }] },

    i2g: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      ['tahsin', 'Okuyamazsın. Mektubu yalnızca alıcısı okur. Ama bir cümlesini söyleyeyim: “Kapını yine ben çalarım, Cevdet.”', 'mektup_oku'],
      [N, 'Baban zarfı yapıştırıp yeleğinin iç cebine koyuyor. Sana bakıp başını sallıyor; bir şey sormadığın için.', 'mektup_saygi'],
      [N, 'Telefonun titriyor. Oğuz: “Bostandayım.” Bir dakika sonra Deniz: “Bostanın önündeyim, bankta.”']],
      next: 'i3' },

    i3: { set: 'bahce', mood: 'gece', on: ['oguz', 'deniz'], soru: 'Son gece nerede olacaksın?', lines: [
      [N, 'Gece bostanın tel örgüsünde Oğuz’un tabelası hâlâ asılı: “1904 · Halkındır.” Kimse sökmemiş.'],
      [N, 'İncirin dibinde Oğuz bir fenerle nöbet tutuyor. Tel örgünün dışında, bankta Deniz elinde bir termosla oturuyor; aralarında yirmi metre ve bir tel var.'],
      ['deniz', 'Yarın sana destek açıklaması yaptığım için kafem bombalanacak diye bekliyordum. Yorum bombası. Olmadı.', 'k7_ittifak_evet'],
      ['deniz', 'Yarın üçümüz de sandıktayız. Biri kazanacak. Bu gece kimse kazanmasın, olur mu?', 'k7_ittifak_hayir'],
      ['oguz', 'Sokağın sonundaki kepçe hâlâ orada. Branda altında. Sabaha kadar burada olacağım.'],
      [N, 'Deniz termosu dizine koyup tel örgüye doğru bakıyor. Oğuz fenerini bir an Deniz’e çeviriyor, sonra yere indiriyor.'],
      [N, 'İkisi de sana bakıyor. Yokuşun yukarısında annenin mutfağının ışığı yanıyor; baban yarın için kravatını hazırlıyor.']],
      ipucu: 'Bu gece kimin yanında olduğun, yarın kimin yanında duracağını söyleyecek.',
      choices: [
        { t: 'Tel örgünün deliğinden geç. Oğuz’un yanına, incirin dibine.', to: 'i3c', set: 'k9_gece_oguz', guven: { oguz: +2 },
          buyuk: 'Seçimden önceki son geceyi bostanda, Oğuz’un yanında geçirdin.' },
        { t: 'Deniz’in termosundan bir bardak al. Onunla bankta otur.', to: 'i3c', set: 'k9_gece_deniz', guven: { deniz: +2 },
          buyuk: 'Seçimden önceki son geceyi Deniz’le bankta geçirdin.' },
        { t: 'İkisine de iyi geceler de. Eve, babanın kravatına.', to: 'i3c', set: 'k9_gece_aile', guven: { baba: +1, anne: +1 },
          buyuk: 'Seçimden önceki son gece eve, ailenin yanına döndün.' }] },

    i3c: { set: 'bahce', mood: 'gece', on: ['oguz?k9_gece_oguz', 'deniz?k9_gece_deniz'], lines: [
      [N, 'Delikten geçerken montun yine tele takılıyor. Oğuz bu sefer gülmüyor, eliyle teli çözüyor.', 'k9_gece_oguz'],
      ['oguz', 'Yarın ne olursa olsun bu incir burada kalacak. Ben de kalacağım. Sen?', 'k9_gece_oguz'],
      [N, 'Cevap vermiyorsun. Yanına oturup sırtını incire veriyorsun; ikiniz de sabaha kadar uyumuyorsunuz.', 'k9_gece_oguz'],
      [N, 'Deniz termostan bir bardak ıhlamur dolduruyor. Bankın soğuk tahtasında omuz omuza oturuyorsunuz.', 'k9_gece_deniz'],
      ['deniz', 'Seçimden sonra konuşalım demiştin. Seçimden önceki gece de sayılır mı?', 'k9_gece_deniz'],
      [N, 'Deniz başını omzuna yaslıyor. Kafenin karanlık neonu karşıda duruyor; bu gece hiç yanmıyor.', 'k9_gece_deniz'],
      [N, 'Eve dönüyorsun. Baban kravatını sandalyenin arkasına asmış, annen yeleğini ütülüyor. Üçünüz sabaha kadar mutfakta oturup konuşuyorsunuz.', 'k9_gece_aile'],
      [N, 'Sokağın sonunda brandayla örtülü kepçe duruyor. Rüzgâr örtünün ucunu kaldırıyor; ay ışığında sarı bir dişli kova görünüyor.']],
      next: 'i3b' },

    i3b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Gece yarısı mahalle grubuna Hayriye Teyze bir fotoğraf atıyor: sokağın sonundaki brandalı kepçe.'],
      [N, 'Örtünün üstüne biri çamaşır mandalıyla mavi bir kâğıt tutturmuş. Kâğıtta tek bir kelime yazıyor: “Salı?”'],
      [N, 'Altına Hayriye Teyze yazmış: “Pazartesi değil, salı. Kepçe de bizim çamaşır gibi bekleyecek.”'],
      [N, 'Fırının önünden aldığın koli kapının yanında duruyor; üstüne un bulaşmış. En üstte Levent’teki masandan bir kupa: “Dünyanın En İyi Proje Yöneticisi.” Baban kupaya bakıp gülüyor.', 'koli_hamdi'],
      [N, 'Kaan’dan bir mesaj var: “Koli geri geldi. Kupanı da mı istemiyorsun?” Cevap vermiyorsun.', 'koli_iade'],
      [N, 'Telefonunda iki alarm kurulu: biri yarın sabah altıda, sandık için; biri pazartesi yedide, Levent için.', 'kaan_tamam'],
      [N, 'Kaan’ın son mesajı ekranda duruyor: “Öğlen olsun. Ama son kez.” Telefonu ters çevirip masaya bırakıyorsun.', 'kaan_oglen'],
      [N, 'Baban yatmadan önce mutfakta kimliğini bir daha yokluyor. Cüzdan, defter, kalem, mektup. Hepsi yerinde.'],
      ['tahsin', 'Postacı sandığa gider gibi gitmez. Teslimata gider gibi gider. Yarın sabah altıda kapıdayız.']],
      gelecek: 'Final: sandık. Kuzguncuk İlkokulu’nda üç sandık, bir sayım, kırk bir hayaletin boş sandalyeleri ve bir incir ağacının kaderi.' }
  }
};
