import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 3: "Teslimat Noktası"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: ev (dairen, Sabahat Teyze’nin salonu), ofis, vapur_guverte, sokak (Kadıköy rıhtımı, Karaköy), iskele (saat kulesi), vapur, apartman.
// KARAKTERLER: sabahat, kuzey, fusun, duru, serkan, rustem (telefonda ve iskelede), tayfun.
// Okunan önceki bayraklar: k2_yem_sen / k2_yem_kuzey / k2_yem_yok, k2_teyze_teselli / k2_teyze_dogru / k2_teyze_soru, muzik_serkan, fusun_dogru.
// Büyük kararlar: k3_izin_dogru / k3_izin_yalan / k3_izin_duru (c2b), k3_teslim_kod / k3_teslim_yas / k3_teslim_numara (c4).
// Küçük bayraklar: kart_al / kart_kuzey / kart_kos (c6; kart_al: delil kart), gece_saril / gece_soz / gece_saka, g3_meydan_tamam.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  gorevler: [
    { id: 'c3_teslim', ad: 'Teslimat noktası', alt: 'Perşembe saat beş, Kadıköy saat kulesi. Bir kurye gelecek.',
      adimlar: [{ id: 'izin', ad: 'İşten izin al' }, { id: 'meydan', ad: 'Meydanı ezberle' }, { id: 'kart', ad: 'Kuryenin izini bul' }], gerek: 2,
      odul: { guven: { rustem: +1 }, not: 'Başkomiser sana daha çok güveniyor · sezon ipucu: kurye her sabah dokuzu çeyrek geçe Mecidiyeköy’den geçiyor.' } }],
  onceki: [
    ['Sabahat Teyze’ye “dolandırılmadınız” dedin.', 'k2_teyze_teselli'],
    ['Sabahat Teyze’ye doğruyu, olduğu gibi söyledin.', 'k2_teyze_dogru'],
    ['Sabahat Teyze Savcı Bey’i kelime kelime anlattı.', 'k2_teyze_soru'],
    ['Savcı Bey’in yemini kendin taşımayı seçtin.', 'k2_yem_sen'],
    ['Keseyi Kuzey taşıyacak, telefonda sen teyze olacaksın.', 'k2_yem_kuzey'],
    ['Rüstem’in yem planına hayır dedin. Keseyi bir memur taşıyacak.', 'k2_yem_yok'],
    ['Savcı Bey’in hattında biri “kat dokuz” dedi.']],
  nodes: {
    g3soguk: { set: 'iskele', soguk: true, lines: [
      [N, 'Kadıköy’de taştan bir saat kulesi. Saati hep beş dakika geri; kimse düzeltmiyor, herkes alışmış.'],
      [N, 'Kulenin dibinde kapüşonlu, genç bir çocuk bekliyor. Bir ayağını hafifçe sürüyor; sırtında siyah bir çanta, elinde bir telefon.'],
      [N, 'Saat beşi gösterdiğinde çocuk telefonuna bir kelime yazıyor: “Geldim.”']],
      next: 'c0' },

    c0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 3 · Teslimat Noktası', lines: [
      [N, 'Perşembe sabahı altı. Mutfakta çay ve telefonunda dün geceki kayıt: “Kat dokuz, hat iki.” On kez dinliyorsun. Sesin sahibi kadın; Savcı Bey değil.'],
      [N, 'Kargoyol’un plazasında dokuzuncu katta Netiş Çağrı Hizmetleri var. Asansördeki kibar adam orada indi. Bir tesadüf olabilir. Ya da hiç olmayabilir.'],
      [N, 'Rüstem’in planı belli: saat beşte saat kulesi, keseyi sen vereceksin, kulağında onun sesi olacak.', 'k2_yem_sen'],
      [N, 'Rüstem’in planı belli: saat beşte saat kulesi, keseyi Kuzey verecek, sen telefonda Sabahat Teyze olacaksın.', 'k2_yem_kuzey'],
      [N, 'Rüstem’in planı belli: saat beşte saat kulesi, keseyi Memur Elif verecek, sen uzaktan izleyeceksin.', 'k2_yem_yok'],
      [N, 'Telefonun titriyor. Sabahat Teyze: “Erkenden gel. Bir dikiş işim var.”']],
      next: 'c1' },

    c1: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Huzur Apartmanı, üçüncü kat. Sabahat Teyze dikiş makinesinin örtüsünü beş yıl sonra ilk kez kaldırmış. Masada bordo kese ve Rüstem’in yolladığı kibrit kutusu büyüklüğünde bir takip cihazı.'],
      ['sabahat', 'Kırk yıl gelinliklere gizli cep diktim. Gelinler oraya mendil koyar, bazen kocasından sakladığı para. Bu keseye de bir gizli cep dikeceğim.'],
      [N, 'İğneyi bir hamlede ipliğe geçiriyor; gözlüğünü takmadan. Kuzey arkasında durup babaannesinin ellerine bakıyor.'],
      ['sabahat', 'Altınlar gerçek olacak. Savcı Bey dün bileziğin içindeki yazıyı sordu. “Saadet’e, kırkıncı yılımızda.” Sahte koyarsak anlar.', 'k2_yem_yok'],
      ['sabahat', 'Bir terzi yalan söylemez, ama bir terzi gizli cep diker. İkisi aynı şey değil evladım.', 'k2_teyze_teselli'],
      ['sabahat', 'Dün akşam Saadet’i aradım. Söyledim. Ağladı, sonra güldü. “Kırkıncı yılımızda bir dolandırıcı yakalarız” dedi.', 'k2_teyze_dogru'],
      ['sabahat', 'Bu sabah bir şey hatırladım. Savcı Bey beni beklemeye alınca hep bir kadın sesi “hat iki” derdi. Sana söylemem lazım dedim.', 'k2_teyze_soru']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gizli cep mi?', y: 1, cevap: 'Gizli cep. Her gelinde bir tane.' }, { t: '(iğneye bak)', y: 0 }, { t: 'Gözlüğünüzü takın.', y: -1, cevap: 'Kırk yıl taktım mı? Takmadım.' }] }],
      next: 'g3fusun' },

    g3fusun: { set: 'ev', mood: 'safak', on: ['fusun', 'sabahat'], lines: [
      [N, 'Kapı çalıyor. Füsun Hanım, ruju kırmızı, topuzu sıkı, elinde şerbetli bir revani tepsisi.'],
      ['fusun', 'Kuzey’in yüzünden anladım bir şey olduğunu. Bir kargocu meselesi mi? Gerçek kargocuysa adını sorun. Kargocunun adı olur.'],
      [N, 'Sabahat Teyze dikişten başını kaldırmıyor. Füsun Hanım revaniyi masaya bırakıp bir an sana bakıyor; gözleri bir şey söylemek istiyor.'],
      ['fusun', 'İki yıl önce bir kargocu… Neyse. Revani soğumadan yiyin. Şerbeti az koydum, Sabahat şekerli sevmez.'],
      [N, 'Füsun Hanım giderken kapıda duruyor ve dikiş makinesinin sesine kulak veriyor; sanki kırk yıl öncesine bakıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'İki yıl önce ne oldu?', y: 1, cevap: 'Bir şey olmadı. Revani ye.' }, { t: '(revani al)', y: 0 }, { t: 'Siz de mi aradınız?', y: 0, cevap: 'Ben kimseyi aramam evladım.' }] }],
      next: 'c2' },

    c2: { set: 'ofis', on: ['duru'], lines: [
      [N, 'Sabah sekiz. On ikinci kat. Duru’nun gözlerinin altı mor, önünde üç boş kahve bardağı.'],
      ['duru', 'Bütün gece düşündüm. Bizim bekleme müziği bir dolandırıcının hattında. Ve dokuzuncu katta bir çağrı merkezi var. Bu bir dizi olsa ben senaristi kovardım, çok bariz.'],
      ['duru', 'Bugün saat dörtte çıkman lazım. Serkan Bey izin vermez. Perşembe, kampanya günü.'],
      [N, 'Cam bölmede Serkan Bey tabletine bakıyor. Bugün rakamlar yeşil. Masasında bir banka zarfı daha var.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Çok bariz, evet.', y: 1, cevap: 'Değil mi? Ama gerçek hayat bariz.' }, { t: '(kahve al)', y: 0 }, { t: 'Belki tesadüftür.', y: -1, cevap: 'Tesadüf mü? Dört nota tesadüf olmaz.' }] }],
      next: 'c2b' },

    c2b: { set: 'ofis', on: ['serkan', 'duru'], lines: [
      [N, 'Öğlen Serkan Bey’in cam bölmesine giriyorsun. Tableti yine elinde.'],
      ['serkan', 'Dörtte mi? Bugün mü? Kampanya günü. Bir sebep söyle, iyi bir sebep.'],
      ['serkan', 'Dün bana bekleme müziğini sormuştun. Bugün de erken çıkmak istiyorsun. Bir şey mi oluyor?', 'muzik_serkan'],
      [N, 'Duru cam bölmenin dışında, sana bakıyor. Serkan Bey’e doğruyu söylemek kolay; ama Serkan Bey dün bir dahili numarayı açmadan önce kapıyı kapatmıştı.']],
      ipucu: 'Serkan Bey’e söylediğin şey, bu akşam bir iskelede kimin neyi bildiğini belirleyebilir.',
      choices: [
        { t: '“Bir yakınım dolandırılmak üzere. Polisle bir işim var.”', to: 'c2c', set: 'k3_izin_dogru', adim: 'c3_teslim.izin', guven: { rustem: -1 },
          buyuk: 'Serkan Bey’e polisle bir işin olduğunu söyledin.' },
        { t: '“Doktor. Kan tahlili. Ateşim var.”', to: 'c2c', set: 'k3_izin_yalan', adim: 'c3_teslim.izin',
          buyuk: 'Serkan Bey’e hastayım dedin.' },
        { t: 'Bir şey deme. Duru’ya bak.', to: 'c2c', set: 'k3_izin_duru', adim: 'c3_teslim.izin', guven: { duru: +2 },
          buyuk: 'Duru’nun seni kurtarmasına izin verdin.' }] },

    c2c: { set: 'ofis', on: ['serkan', 'duru'], lines: [
      [N, 'Serkan Bey’in tableti bir an havada duruyor. “Polis mi?” diyor. Sonra gülümsüyor. “Tabii, git. Aile önemli.” Sen çıkarken telefonunu alıp bir numara çeviriyor.', 'k3_izin_dogru'],
      [N, 'Serkan Bey ekrana bakmadan “Git” diyor. “Ama yarın raporunu getir. Bir de ortalamanı düşür.”', 'k3_izin_yalan'],
      [N, 'Duru içeri girip Serkan Bey’in masasının önünde dizlerinin üstüne çöküyor. “Serkan Bey, babaannemin kedisi öldü” diyor, titreyen bir teyze sesiyle. “Arkadaşım beni götürecek.”', 'k3_izin_duru'],
      ['serkan', 'Duru, senin babaannen yok. Geçen ay öldü demiştin. Neyse, gidin. İkiniz de. Yarın tablet konuşacak.', 'k3_izin_duru'],
      [N, 'Asansöre binerken dokuzuncu kat düğmesi yanıyor. Biri dokuza basmış. Kapı dokuzda açılıyor; koridorda kimse yok, yalnızca limon kolonyası kokusu.']],
      next: 'g3rustem' },

    g3rustem: { set: 'vapur_guverte', lines: [
      [N, 'Beşiktaş–Kadıköy vapurunda telefonun titriyor. Başkomiser Rüstem; mesajları dürüm gibi, kısa ve acı.']],
      ipucu: 'Rüstem’in talimatları kısa. Hangisine evet dediğin, iskelede ne kadar serbest kalacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'rustem', soru: 'Başkomiser talimat veriyor.', akis: [
        ['rustem', 'saat kulesinin önü. dört elli beşte orada ol'],
        ['rustem', 'kese sende. ver, arkanı dön, yürü', 'k2_yem_sen'],
        ['rustem', 'kuzey teslim edecek. sen telefondasın. sesin titremesin', 'k2_yem_kuzey'],
        ['rustem', 'elif teslim edecek. sen bankta otur, simit ye', 'k2_yem_yok'],
        ['rustem', 'kahramanlık yok'],
        { secenek: [
          { t: 'Anlaşıldı. Kahramanlık yok.', y: 1, cevap: [['rustem', 'aferin']] },
          { t: 'Ya kurye kaçarsa?', y: 0, cevap: [['rustem', 'kaçsın. biz takip ederiz. sen etmezsin']] },
          { t: 'Biraz kahramanlık olabilir.', y: -1, cevap: [['rustem', 'olamaz']] }] },
        ['rustem', 'bir şey daha. sabah biri bizim santralin numarasını sordu. sen mi söyledin birine', 'k3_izin_dogru'],
        { secenek: [
          { t: 'Takım liderime polis dedim.', y: 1, cevap: [['rustem', 'bir dahakine bana sor']] },
          { t: 'Hayır.', y: 0, cevap: [['rustem', 'peki']] }] }],
        sonucMetni: { iyi: 'Rüstem bir dürüm emojisi gönderiyor. Ondan beklenebilecek en sıcak şey bu.', orta: 'Rüstem “tamam” yazıyor.', kotu: 'Rüstem “görüldü”.' } },
      choices: [
        { t: 'Başkomiser’in talimatını aldın.', to: 'c3', sonuc: 'iyi', set: 'g3_rustem_tamam', guven: { rustem: +1 } },
        { t: 'Başkomiser’le yazıştın.', to: 'c3', set: 'g3_rustem_yazisti' }] },

    c3: { set: 'sokak', on: ['rustem', 'kuzey'], lines: [
      [N, 'Kadıköy rıhtımı, saat dört buçuk. Güneş Haydarpaşa’nın arkasına iniyor. Martılar, simitçiler, bir sokak çalgıcısı.'],
      [N, 'Rüstem gri bir arabanın içinde, rıhtımın ucunda. Kuzey yanında, pazar çantasını kucağına almış; çantanın gizli cebinde Sabahat Teyze’nin diktiği takip cihazı var.'],
      ['rustem', 'Etrafı ezberle. Kim nerede, kim neye bakıyor. Bir yabancı bir şeyi hep yanlış tutar. Gazeteyi, oltayı, telefonu.'],
      [N, 'Teslimata yirmi dakika var. Saat kulesi beş dakika geride, yani yirmi beş.']],
      next: 'g3ara' },

    g3ara: { set: 'iskele', lines: [
      [N, 'Saat kulesinin önüne yürüyorsun. Kulaklığında Rüstem nefes alıyor.']],
      ipucu: 'Rüstem’in adamları bir şeyi yanlış tutar. Kuryenin de bir yolu vardır.',
      oyun: { tur: 'ara', soru: 'Teslimattan önce meydanı ezberle.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'gise', ad: 'İskele gişesi', t: 'Gişenin önünde gazete okuyan bir adam. Gazete ters. Rüstem’in adamı.' },
          { yer: 'can', ad: 'Can simidi', t: 'Can simidinin yanında olta atan biri. Oltanın ucunda yem yok. O da Rüstem’in adamı.' },
          { yer: 'fener', ad: 'Fener direği', t: 'Fener direğinin tepesinde yeni bir kamera. Belediyenin değil; kablosu Rüstem’in arabasına gidiyor.' },
          { yer: 'mavi_kova', ad: 'Mavi kova', bos: true, t: 'Mavi bir kovanın içinde balıkçının bıraktığı iki istavrit. Sana bakıyorlar.' },
          { yer: 'paspas', ad: 'İskele tahtaları', bos: true, t: 'İskele tahtalarının arasından deniz görünüyor. Bir martı tahtaları sayıyor.' }] },
      choices: [
        { t: 'Teslimattan önce meydanı ezberledin.', to: 'c3b', sonuc: 'tamam', set: 'g3_meydan_tamam', adim: 'c3_teslim.meydan', guven: { rustem: +1 } },
        { t: 'Meydana dalgın baktın.', to: 'c3b', set: 'g3_meydan_yarim' }] },

    c3b: { set: 'iskele', on: ['tayfun'], lines: [
      [N, 'Saat beş. Kulenin dibinde kapüşonlu bir çocuk duruyor. Yirmi üç yaşında var yok; bir ayağını hafifçe sürüyor, telefonunu iki eliyle tutuyor.'],
      ['tayfun', 'Savcı Bey’in selamı var.'],
      [N, 'Sesi çatlak; ezberlenmiş bir cümle. Gözleri pazar çantasında, sonra iskelede, sonra bir an sende.'],
      [N, 'Keseyi kendin uzatacaksın. Kulaklığında Rüstem: “Ver ve yürü.”', 'k2_yem_sen'],
      [N, 'Kuzey keseyi uzatacak. Sen telefondasın; Savcı Bey’in hattında, Sabahat Teyze’nin sesiyle: “Kuryeniz geldi mi oğlum?”', 'k2_yem_kuzey'],
      [N, 'Memur Elif keseyi uzatacak. Sen bankta, bir simitle. Kulaklığında Rüstem: “Kimse kıpırdamasın.”', 'k2_yem_yok']],
      next: 'c4' },

    c4: { set: 'iskele', on: ['tayfun', 'kuzey?k2_yem_kuzey'], lines: [
      [N, 'Çocuk kesenin sapına uzanıyor. Parmakları titriyor; tırnakları yenmiş. Bileğinde bir hastane bilekliğinin izi var.'],
      [N, 'Bu çocuk bir dolandırıcı değil, bir dolandırıcının ayak işlerini yapan biri. Bunu yüzünden okuyabiliyorsun. Bir saniyen var.']],
      ipucu: 'Bu çocuğa bir saniyede söylediğin şey, onun bir gün sana dönüp dönmeyeceğini belirler.',
      choices: [
        { t: 'Kurala uy: keseyi verdir, arkanı dön, yürü.', to: 'c5', set: 'k3_teslim_kod', guven: { rustem: +1 },
          buyuk: 'Teslimatta kurala uydun. Çocukla tek kelime konuşmadın.' },
        { t: 'Alçak sesle sor: “Kaç yaşındasın sen?”', to: 'c5', set: 'k3_teslim_yas', guven: { tayfun: +1 },
          buyuk: 'Kuryeye yaşını sordun.' },
        { t: 'Keseyle birlikte avucuna bir kâğıt sıkıştır: numaran. “Bir gün lazım olur.”', to: 'c5', set: 'k3_teslim_numara', guven: { tayfun: +2, rustem: -1 },
          buyuk: 'Kuryenin avucuna kendi numaranı sıkıştırdın.' }] },

    c5: { set: 'vapur', on: ['tayfun', 'kuzey'], lines: [
      [N, 'Çocuk keseyi alıp hiçbir şey söylemeden yürüyor. Kulaklığında Rüstem: “Aferin. Kurye vapura biniyor. Karaköy.”', 'k3_teslim_kod'],
      [N, '“Yirmi üç” diyor çocuk, sesi kırılarak. Sonra keseyi kapıp koşar adım vapura yürüyor. Sırtındaki çanta omzundan kayıyor.', 'k3_teslim_yas'],
      [N, 'Çocuk avucundaki kâğıda bakıyor, sonra sana. Kâğıdı cebine koyup keseyi alıyor. Kulaklığında Rüstem: “Ne yaptın sen?”', 'k3_teslim_numara'],
      [N, 'Kadıköy–Karaköy vapuru kalkıyor. Siz de biniyorsunuz; Kuzey iki sıra arkada, sen kıç tarafta. Çocuk kesenin kurdelesini çözmeden tuvalete giriyor.'],
      [N, 'Üç dakika sonra çıkıyor. Pazar çantası elinde değil; sırtındaki siyah çanta daha ağır. Kese boşaltılmış, gizli cebiyle tuvaletin çöp kutusunda.'],
      ['kuzey', 'Takip cihazı keseyle birlikte çöpte. Babaannem bu dikişe bir saat verdi.']],
      next: 'c6' },

    c6: { set: 'vapur_guverte', mood: 'gece', on: ['tayfun', 'kuzey'], lines: [
      [N, 'Kıç güverte, rüzgâr. Karaköy’ün ışıkları yanıyor; Galata Kulesi bir mum gibi. Çocuk korkuluğa yaslanmış, iskeleyi bekliyor.'],
      [N, 'Kuzey bir anda öne çıkıp çocuğun önüne geçiyor. Çocuk geri çekiliyor, sırtı korkuluğa dayanıyor.'],
      ['tayfun', 'Yapmayın. Gelmeyin. Benim borcum var. Yüz kırk bin. Bir uygulama, maç. Annem bilmiyor. Bayrampaşa’da oturuyor, bilmiyor.'],
      [N, 'Vapur iskeleye yanaşmadan çocuk korkuluğa çıkıp atlıyor. İskele tahtalarına düşüyor, topallayarak kalkıyor. Cebinden mavi bir şey düşüp tahtaların arasında kalıyor.'],
      [N, 'Kuzey korkuluğa doğru bir adım atıyor; o da atlayacak. Mavi şey suya düşmek üzere.']],
      ipucu: 'Bir kart, bir arkadaş, bir çocuk. Yalnızca birine yetişebilirsin.',
      choices: [
        { t: 'İskele tahtası konunca koş. Mavi şeyi kap.', to: 'c7', set: 'kart_al', delil: 'kart', adim: 'c3_teslim.kart', guven: { rustem: +1 } },
        { t: 'Kuzey’in koluna sarıl: “Atlama!”', to: 'c7', set: 'kart_kuzey', guven: { kuzey: +2 } },
        { t: 'Çocuğun arkasından bağır: “Anneni düşün!”', to: 'c7', set: 'kart_kos', guven: { tayfun: +2 } }] },

    c7: { set: 'iskele', mood: 'gece', on: ['rustem', 'kuzey'], lines: [
      [N, 'İskele tahtası konunca koşuyorsun. Mavi şey tahtaların arasından kayarken parmakların yakalıyor: kişiye özel bir öğrenci İstanbulkart’ı. Fotoğraflı. “Tayfun K.”', 'kart_al'],
      [N, 'Kuzey’in koluna sarılıyorsun. Kuzey bir an direniyor, sonra duruyor. Çocuk karanlıkta kayboluyor. Mavi şey tahtaların arasından suya düşüyor.', 'kart_kuzey'],
      [N, 'Bağırıyorsun. Çocuk iskelenin ucunda bir an duruyor, dönüp sana bakıyor. Sonra kalabalığa karışıyor. Mavi şey suya düşüyor ama çocuğun yüzünü gördün.', 'kart_kos'],
      ['rustem', 'Kahramanlık yok demiştim. Neyse. Kurye kaçtı, altınlar gitti, takip cihazı çöpte. Bir yarım gün iş.'],
      ['rustem', 'Ama bir kart var. Bu kart her sabah Mecidiyeköy’den geçmiş, dokuzu çeyrek geçe. Senin plazan.', 'kart_al'],
      [N, 'Rüstem arabasına dönüyor. Kuzey iskele tahtalarına çökmüş, elleri yüzünde.']],
      next: 'c7b' },

    c7b: { set: 'sokak', mood: 'gece', on: ['kuzey'], sure: 10, lines: [
      [N, 'Karaköy, gece dokuz. Balıkçı lokantalarının ışıkları, rıhtımda oltalar, bir sokak köpeği. Kuzey bir bankta oturmuş, gri bandı parmağından söküyor.'],
      ['kuzey', 'Babaannemin altınları gitti. Saadet Teyze’nin kırkıncı yıl bileziği gitti. Cumartesi altın günü. Ne diyeceğim ona?'],
      [N, 'Kuzey’in sesi çatlıyor. Bandı yere atıp ellerini dizlerinin arasına sıkıştırıyor.']],
      ipucu: 'Bir insan çöktüğünde ona söyleyecek doğru bir cümle yoktur. Ama bir şey söylemek zorundasın.',
      choices: [
        { t: 'Sarıl. Bir şey söylemeden.', to: 'c7c', set: 'gece_saril', varsayilan: true, guven: { kuzey: +2 } },
        { t: '“O altınları bulacağız. Cumartesiye kadar değilse de. Söz.”', to: 'c7c', set: 'gece_soz', guven: { kuzey: +1, sabahat: +1 } },
        { t: '“En azından maydanozlar kurtuldu.”', to: 'c7c', set: 'gece_saka', guven: { duru: +1 } }] },

    c7c: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Sarılıyorsun. Kuzey bir an kaskatı, sonra başını omzuna bırakıyor; ağırlığının hepsini. Bir süre öyle kalıyorsunuz, köpek ayaklarınızın dibinde.', 'gece_saril'],
      [N, 'Kuzey başını kaldırıp sana bakıyor. “Söz mü?” diyor. “Bu şehirde kimse söz vermez.” Sonra elini uzatıp serçe parmağını kaldırıyor, çocuk gibi.', 'gece_soz'],
      [N, 'Kuzey bir an sana bakıyor, sonra gülmeye başlıyor; önce sessiz, sonra yüksek sesle. Gözleri doluyor ama gülüyor. “Maydanozlar” diyor. “Babaannem buna bayılacak.”', 'gece_saka'],
      [N, 'Telefonun titriyor. Duru: “Ne oldu? Yazmadın. Korkuyorum.”']],
      next: 'c8' },

    c8: { set: 'apartman', mood: 'gece', son: true, on: ['sabahat', 'fusun'], lines: [
      [N, 'Gece on bir. Huzur Apartmanı’nın merdivenlerini Kuzey’le sessizce çıkıyorsunuz. Sabahat Teyze kapıda bekliyor; arkasında Füsun Hanım.'],
      [N, 'Sabahat Teyze yüzünüze bakıp her şeyi anlıyor. Bir şey sormuyor. Kuzey’in yanağını tutup “Sen iyisin ya” diyor. “Altın ne ki.”'],
      ['sabahat', 'Cumartesi altın günü. Saadet’in kırkıncı yılı. On iki kadın gelecek. Kese boş.'],
      ['fusun', 'Sabahat, bir şey diyeceğim. Ben iki yıl önce…'],
      [N, 'Füsun Hanım’ın cümlesi merdiven boşluğunda asılı kalıyor. Sonra kapısına dönüp yavaşça kapatıyor.']],
      gelecek: 'Cumartesiye iki gün var ve kese boş. Kuryenin kartı her sabah senin plazandan geçiyor. Füsun Hanım bir şey anlatmak istiyor.' }
  }
};
