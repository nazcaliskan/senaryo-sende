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
      [N, 'Perşembe sabahı altı. Mutfakta çay ve telefonunda dün akşamki kayıt: “Kat dokuz, hat iki.” On kez dinliyorsun. Sesin sahibi kadın; Savcı Bey değil.'],
      [N, 'Kargoyol’un plazasında dokuzuncu katta Netiş Çağrı Hizmetleri var. Asansördeki kibar adam orada indi. Bir tesadüf olabilir. Ya da hiç olmayabilir.'],
      [N, 'Rüstem’in planı belli: saat beşte saat kulesi, keseyi sen vereceksin, kulağında onun sesi olacak.', 'k2_yem_sen'],
      [N, 'Rüstem’in planı belli: saat beşte saat kulesi, keseyi Kuzey verecek, sen telefonda Sabahat Teyze olacaksın.', 'k2_yem_kuzey'],
      [N, 'Rüstem’in planı belli: saat beşte saat kulesi, keseyi Memur Elif verecek, sen uzaktan izleyeceksin.', 'k2_yem_yok'],
      [N, 'Telefonun titriyor. Sabahat Teyze: “Erkenden gel. Bir dikiş işim var.”']],
      next: 'c0b' },

    c0b: { set: 'ev', mood: 'safak', on: ['duru'], lines: [
      [N, 'Telefonun çalıyor. Ekranda Duru. Açınca titrek, tatlı bir teyze sesi: “Kızım, oğlum, Savcı Bey’e ne diyeyim ben şimdi?”'],
      [N, 'Bir saniye Sabahat Teyze sanıyorsun. Sonra Duru gülüyor. “Bütün gece börek tabağının başında dinledim” diyor. “Nasıl?”', 'c2_duru_ses'],
      [N, 'Sonra Duru gülüyor. “Karışmıyorum, merak etme” diyor. “Ama sesini bir kere yapmadan duramadım.”', '!c2_duru_ses'],
      ['duru', 'Bir şey eksik ama. Neyi eksik, bulamıyorum.'],
      [N, 'Sabahat Teyze hep önce “oğlum”, sonra “kızım” der; hiç tersini söylemez. Duru ise tersini söyledi.']],
      ipucu: 'Duru bir sesi neredeyse buldu. Ne yaptığın, bir gün o sesin kimin yerine konuşacağını değiştirebilir.',
      choices: [
        { t: '“Önce oğlum de, sonra kızım. Sabahat Teyze hep öyle der.”', to: 'c1', set: 'c3_duru_ders', guven: { duru: +1 } },
        { t: '“Kaydet bunu. Bir gün lazım olur.”', to: 'c1', set: 'c3_duru_kayit' },
        { t: '“Yapma Duru. Bu ses birinin acısı.”', to: 'c1', set: 'c3_duru_birak', guven: { sabahat: +1 } }] },

    c1: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Huzur Apartmanı, üçüncü kat. Sabahat Teyze dikiş makinesinin örtüsünü beş yıl sonra ilk kez kaldırmış. Masada bordo kese ve Rüstem’in yolladığı kibrit kutusu büyüklüğünde bir takip cihazı.'],
      ['sabahat', 'Kırk yıl gelinliklere gizli cep diktim. Gelinler oraya mendil koyar, bazen kocasından sakladığı para. Bu keseye de bir gizli cep dikeceğim.'],
      [N, 'İpliği bir hamlede iğneye geçiriyor; gözlüğünü takmadan. Kuzey arkasında durup babaannesinin ellerine bakıyor.'],
      ['sabahat', 'Altınlar gerçek olacak. Savcı Bey dün bileziğin içindeki yazıyı sordu. “Saadet’e, kırkıncı yılımızda.” Sahte koyarsak anlar.', 'k2_yem_yok'],
      ['sabahat', 'Bir terzi yalan söylemez, ama bir terzi gizli cep diker. İkisi aynı şey değil evladım.', 'k2_teyze_teselli'],
      ['sabahat', 'Dün akşam Saadet’i aradım. Söyledim. Ağladı, sonra güldü. “Kırkıncı yılımızda bir dolandırıcı yakalarız” dedi.', 'k2_teyze_dogru'],
      ['sabahat', 'Bu sabah bir şey hatırladım. Savcı Bey beni beklemeye alınca hep bir kadın sesi “hat iki” derdi. Sana söylemem lazım dedim.', 'k2_teyze_soru']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gizli cep mi?', y: 1, cevap: 'Gizli cep. Her gelinde bir tane.' }, { t: '(iğneye bak)', y: 0 }, { t: 'Gözlüğünüzü takın.', y: -1, cevap: 'Kırk yıl taktım mı? Takmadım.' }] }],
      next: 'c1b' },

    c1b: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Gizli cep kapanır kapanmaz kesenin içinden ince bir bip sesi geliyor. Sonra bir tane daha, her on saniyede bir.'],
      ['sabahat', 'Kulağım mı çınlıyor? Kırk yıl makine sesi dinledim, şimdi kulağım da bip diyor.'],
      [N, 'Sabahat Teyze işitme cihazını kulağından çıkarıp avucunda sallıyor. Bip sesi devam ediyor; cihaz suçsuz.'],
      [N, 'Kuzey keseyi kulağına götürüyor. Takip cihazı; Rüstem açık bırakmış. Bir kuryenin duyacağı kadar yüksek.'],
      ['kuzey', 'Bu sesle saat kulesine gidersek kurye bizi Haydarpaşa’dan duyar.'],
      [N, 'Teslimata on saat var. Kese masanın ortasında, her on saniyede bir ötüyor.'],
      [N, 'Sabahat Teyze iğneyi yakasına iliştirip keseye bakıyor. “Kırk yıldır hiçbir dikişim ötmedi” diyor. Kuzey gülmemek için dudağını ısırıyor.']],
      ipucu: 'Bir bip sesi her şeyi bozabilir. Nasıl susturduğun, teslimatta neyin sağlam kalacağını değiştirir.',
      choices: [
        { t: 'Rüstem’i ara, sesi nasıl kapatacağını sor.', to: 'g3fusun', set: 'c3_cihaz_rustem', guven: { rustem: +1 } },
        { t: 'Sabahat Teyze’nin pamuğunu iste, cihazı pamuğa sar.', to: 'g3fusun', set: 'c3_cihaz_pamuk', guven: { sabahat: +1 } },
        { t: 'Kuzey’e ver. “Işıkçısın, kabloyu sen bilirsin.”', to: 'g3fusun', set: 'c3_cihaz_kuzey', guven: { kuzey: +1 } }] },

    g3fusun: { set: 'ev', mood: 'safak', on: ['fusun', 'sabahat'], lines: [
      [N, 'Kapı çalıyor. Füsun Hanım, ruju kırmızı, topuzu sıkı, elinde şerbetli bir revani tepsisi.'],
      ['fusun', 'Kuzey’in yüzünden anladım bir şey olduğunu. Bir kargocu meselesi mi? Gerçek kargocuysa adını sorun. Kargocunun adı olur.'],
      [N, 'Sabahat Teyze dikişten başını kaldırmıyor. Füsun Hanım revaniyi masaya bırakıp bir an sana bakıyor; gözleri bir şey söylemek istiyor.'],
      ['fusun', 'İki yıl önce bir kargocu… Neyse. Revani soğumadan yiyin. Şerbeti az koydum, Sabahat şekerli sevmez.'],
      [N, 'Füsun Hanım giderken kapıda duruyor ve dikiş makinesinin sesine kulak veriyor; sanki kırk yıl öncesine bakıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'İki yıl önce ne oldu?', y: 1, cevap: 'Bir şey olmadı. Revani ye.' }, { t: '(revani al)', y: 0 }, { t: 'Sizi de mi aradılar?', y: 0, cevap: 'Beni kimse aramaz evladım.' }] }],
      next: 'c1c' },

    c1c: { set: 'apartman', mood: 'safak', on: ['fusun'], lines: [
      [N, 'Merdivenden inerken Füsun Hanım ikinci katın sahanlığında seni bekliyor. Revani tepsisini bırakmış, elleri boş.'],
      ['fusun', 'Dün kapımın önünde bir kâğıt vardı. Geri bırakan sen miydin? Sağ ol. Okudun mu?', 'c2_fis_geri'],
      ['fusun', 'Kapımın önünden bir kâğıt kayboldu. Kargo fişi. Kimseye lazım olmaz, bana lazım. Sen gördün mü?', 'c2_fis_rustem'],
      ['fusun', 'Dün kapımın önünde bir kâğıt vardı, geri geldi. Ama katlanışı değişmişti. Fotoğrafını mı çektin?', 'c2_fis_foto'],
      ['fusun', 'Sabahat’e bir şey söyleyecektim, dilim varmadı. Sana söylesem mi, onu da bilmiyorum.', '!c2_fis_geri'],
      [N, 'Füsun Hanım’ın sesi ilk kez alçak. Kırmızı rujunun kenarı hafifçe dağılmış; bu sabah aynaya bakmadan sürmüş.'],
      [N, 'Yukarıdan dikiş makinesinin sesi geliyor. Füsun Hanım bir an susup o sese kulak veriyor.']],
      ipucu: 'Füsun Hanım bir şey taşıyor. Ne dediğin, onun bunu kime ve ne zaman anlatacağını değiştirir.',
      choices: [
        { t: '“Gördüm Füsun Hanım. Kimseye söylemedim. Anlatmak isterseniz buradayım.”', to: 'c2', set: 'c3_fusun_sen', guven: { sabahat: +1 } },
        { t: '“Görmedim.” Gülümse, in.', to: 'c2', set: 'c3_fusun_yalan' },
        { t: '“İki yıl önce bir kargocu size ne yaptı?”', to: 'c2', set: 'c3_fusun_sor' }] },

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
      ['serkan', 'Duru, senin babaannen yok. Geçen ay öldü demiştin. Neyse, gidin. İkiniz de. Yarın rakamlar konuşacak.', 'k3_izin_duru'],
      [N, 'Saat dörtte Duru seni asansöre kadar geçiriyor. Kabinde dokuzuncu katın düğmesi yanıyor; kapı dokuzda açılıyor, koridorda kimse yok, yalnızca limon kolonyası kokusu.']],
      next: 'c2d' },

    c2d: { set: 'ofis', lines: [
      [N, 'Dokuzuncu katın kapısı açık kalıyor. Koridorun sonunda buzlu cam bir kapı, üstünde “Netiş” yazıyor. Kapının yanında bir vardiya çizelgesi asılı.'],
      [N, 'Bir temizlik görevlisi paspas kovasını sürüyerek geçiyor. Sana bakıp “Hat ikinin kızları erken çıktı bugün” diyor, sen sormadan.'],
      [N, 'Koridorun duvarında bir askılık var; üstünde kömür grisi bir takım ceketi. Limon kolonyası oradan geliyor.'],
      [N, 'Asansörün kapısı kapanmak üzere. Duru içeriden “Gel!” diye fısıldıyor, düğmeye basılı tutuyor.']],
      ipucu: 'Dokuzuncu kat bir an açık. Ne yaptığın, oraya bir gün girmen gerektiğinde ne bileceğini değiştirir.',
      choices: [
        { t: 'Vardiya çizelgesinin fotoğrafını çek, asansöre koş.', to: 'g3rustem', set: 'c3_cizelge_foto' },
        { t: 'Temizlikçiye sor: “Hat iki ne demek?”', to: 'g3rustem', set: 'c3_temizlik_sor' },
        { t: 'Hemen asansöre dön.', to: 'g3rustem', set: 'c3_asansor_don', guven: { duru: +1 } }] },

    g3rustem: { set: 'vapur_guverte', lines: [
      [N, 'Telefonundaki fotoğrafı büyütüyorsun: “Hat 1: 09.00-17.00. Hat 2: 08.00-16.00. Sorumlu: C.” Çizelgenin köşesine limon kolonyası lekesi düşmüş.', 'c3_cizelge_foto'],
      [N, 'Temizlikçinin cevabı kulağında: “Hat iki, yaşlıları arayanlar. Kibar kızlar. Öğlen hep pasta yerler.” Asansörün kapısı tam o anda kapandı.', 'c3_temizlik_sor'],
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
        ['rustem', 'bir şey daha. öğlen biri bizim santralin numarasını sordu. sen mi söyledin birine', 'k3_izin_dogru'],
        { secenek: [
          { t: 'Takım liderime polis dedim.', y: 1, cevap: [['rustem', 'bir dahakine bana sor']] },
          { t: 'Hayır.', y: 0, cevap: [['rustem', 'peki']] }] }],
        sonucMetni: { iyi: 'Rüstem bir dürüm emojisi gönderiyor. Ondan beklenebilecek en sıcak şey bu.', orta: 'Rüstem “tamam” yazıyor.', kotu: 'Rüstem “görüldü”.' } },
      choices: [
        { t: 'Başkomiser’in talimatını aldın.', to: 'c3', sonuc: 'iyi', set: 'g3_rustem_tamam', guven: { rustem: +1 } },
        { t: 'Başkomiser’le yazıştın.', to: 'c3', set: 'g3_rustem_yazisti' }] },

    c3: { set: 'sokak', on: ['rustem', 'kuzey'], lines: [
      [N, 'Kadıköy rıhtımı, saat dört buçuk. Güneş Haydarpaşa’nın arkasına iniyor. Martılar, simitçiler, bir sokak çalgıcısı.'],
      [N, 'Rüstem gri bir arabanın içinde, rıhtımın ucunda. Kuzey yanında, pazar çantasını kucağına almış; çantadaki kesenin gizli cebinde Sabahat Teyze’nin diktiği takip cihazı var.'],
      ['rustem', 'Etrafı ezberle. Kim nerede, kim neye bakıyor. Bir yabancı bir şeyi hep yanlış tutar. Gazeteyi, oltayı, telefonu.'],
      [N, 'Teslimata yarım saat var. Kulenin saatine bakarsan otuz beş dakika.']],
      next: 'c3c' },

    c3c: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Rıhtımda bir simitçi tablasını tam yanına kuruyor. “Sıcak simit, taze simit!” diye bağırıyor; kulaklığında Rüstem’in sesi kayboluyor.'],
      ['rustem', 'Al şu simidi. Simit alan kimseden şüphelenmez. Simit almayan herkesten şüphelenilir.'],
      [N, 'Simitçi bir simidi gazete kâğıdına sarıp uzatıyor bile. Yanında sokak çalgıcısı akordeonunu çekiyor; aynı şarkının ilk iki ölçüsünü üçüncü kez çalıyor.'],
      [N, 'Rüstem’in arabası rıhtımın ucunda, camları buğulu. Kulaklıktan bir dürüm kâğıdının hışırtısı geliyor.'],
      [N, 'Rüstem kulaklıkta bir şey daha ekliyor: “Plakasız beyaz arabayı devriye bulamadı. Bugün burada da olabilir. Gözünü dört aç.”', 'c2_araba_rustem']],
      ipucu: 'Bir simit, bir akordeon, bir kulaklık. Ne yaptığın, teslimat anında nerede, nasıl görüneceğini değiştirir.',
      choices: [
        { t: 'Simidi al, bir ısırık al, kuleye yürü.', to: 'g3ara', set: 'c3_simit_al', guven: { rustem: +1 } },
        { t: 'Çalgıcının şapkasına para at: “Biraz daha yüksek.”', to: 'g3ara', set: 'c3_calgici' },
        { t: 'Simitçiye “Sonra” de, tabladan uzaklaş.', to: 'g3ara', set: 'c3_simit_yok' }] },

    g3ara: { set: 'iskele', lines: [
      [N, 'Saat kulesinin önüne yürüyorsun. Kulaklığında Rüstem nefes alıyor.']],
      ipucu: 'Rüstem’in adamları bir şeyi yanlış tutar. Kuryenin de bir yolu vardır.',
      oyun: { tur: 'ara', soru: 'Teslimattan önce meydanı ezberle.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'gise', ad: 'Kıyıdaki bina', t: 'Binanın önünde gazete okuyan bir adam. Gazete ters. Rüstem’in adamı.' },
          { yer: 'can', ad: 'Beyaz tekne', t: 'Beyaz teknenin güvertesinden olta atan biri. Oltanın ucunda yem yok. O da Rüstem’in adamı.' },
          { yer: 'fener', ad: 'Yelken direği', t: 'Yelken direğinin tepesinde yeni bir kamera. Teknenin değil; kablosu Rüstem’in arabasına gidiyor.' },
          { yer: 'mavi_kova', ad: 'Teknelerin arkası', bos: true, t: 'Teknelerin arkasında balıkçının bıraktığı bir kovada iki istavrit. Sana bakıyorlar.' },
          { yer: 'paspas', ad: 'Deniz', bos: true, t: 'Deniz yağ gibi. Bir martı suyun üstünde tekneleri sayıyor.' }] },
      choices: [
        { t: 'Teslimattan önce meydanı ezberledin.', to: 'c3b', sonuc: 'tamam', set: 'g3_meydan_tamam', adim: 'c3_teslim.meydan', guven: { rustem: +1 } },
        { t: 'Meydana dalgın baktın.', to: 'c3b', set: 'g3_meydan_yarim' }] },

    c3b: { set: 'iskele', on: ['tayfun'], lines: [
      [N, 'Saat beş. Kulenin dibinde kapüşonlu bir çocuk duruyor. Yirmi yaşlarında; bir ayağını hafifçe sürüyor, telefonunu iki eliyle tutuyor.'],
      ['tayfun', 'Savcı Bey’in selamı var.'],
      [N, 'Sesi çatlak; ezberlenmiş bir cümle. Gözleri pazar çantasında, sonra iskelede, sonra bir an sende.'],
      [N, 'Keseyi kendin uzatacaksın. Kulaklığında Rüstem: “Ver ve yürü.”', 'k2_yem_sen'],
      [N, 'Kuzey keseyi uzatacak. Sen telefondasın; Savcı Bey’in hattında, Sabahat Teyze’nin sesiyle: “Kuryeniz geldi mi oğlum?”', 'k2_yem_kuzey'],
      [N, 'Memur Elif keseyi uzatacak. Sen bankta, bir simitle. Kulaklığında Rüstem: “Kimse kıpırdamasın.”', 'k2_yem_yok'],
      [N, 'Elindeki simidin yarısı yenmiş. Çocuk simide bakıyor; bir an, aç bir çocuğun bakışıyla.', 'c3_simit_al'],
      [N, 'Akordeon arkanda yükseliyor. Çalgıcı attığın paranın hakkını veriyor; kulaklıkta Rüstem “Kıs şunu!” diye homurdanıyor.', 'c3_calgici'],
      [N, 'Duru’nun sabahki hatası aklına geliyor: Sabahat Teyze önce “oğlum” der, sonra “kızım”. Bunu Savcı Bey bilmiyor; sen artık biliyorsun.', 'c3_duru_ders']],
      next: 'c4' },

    c4: { set: 'iskele', on: ['tayfun', 'kuzey?k2_yem_kuzey'], lines: [
      [N, 'Çocuk kesenin sapına uzanıyor. Parmakları titriyor; tırnakları yenmiş. Bileğinde bir hastane bilekliğinin izi var.'],
      [N, 'Bu çocuk bir dolandırıcı değil, bir dolandırıcının ayak işlerini yapan biri. Bunu yüzünden okuyabiliyorsun. Bir saniyen var.']],
      ipucu: 'Bu çocuğa bir saniyede söylediğin şey, onun bir gün sana dönüp dönmeyeceğini belirler.',
      choices: [
        { t: 'Kurala uy: kese el değiştirsin, arkanı dön, yürü.', to: 'c5', set: 'k3_teslim_kod', guven: { rustem: +1 },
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
      [N, 'Üç dakika sonra çıkıyor. Kese elinde değil; sırtındaki siyah çanta daha ağır. Kese boşaltılmış, gizli cebiyle tuvaletin çöp kutusunda.'],
      ['kuzey', 'Takip cihazı keseyle birlikte çöpte. Babaannem bu dikişe bir saat verdi.'],
      [N, 'Çöp kutusunun kenarından Sabahat Teyze’nin sardığı pamuğun bir ucu görünüyor. Cihaz hâlâ sessiz; çocuk onu hiç duymadı.', 'c3_cihaz_pamuk'],
      [N, 'Rüstem kulaklıkta homurdanıyor: “Sesini kapattırdım ama yerini değiştiremedim. Çocuk keseyi boşaltırken cihazı görmedi bile, çöpe gitti.”', 'c3_cihaz_rustem'],
      [N, 'Kuzey’in sabah kablosunu kestiği cihaz çöpte. “Sesini kapattım ama yerini değiştirmedim” diye mırıldanıyor.', 'c3_cihaz_kuzey']],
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
      ['rustem', 'Kahramanlık yok demiştim. Neyse. Kurye kaçtı, altınlar gitti, takip cihazı çöpte. Yarım günlük emek çöpe gitti.'],
      ['rustem', 'Ama bir kart var. Bu kart her sabah Mecidiyeköy’den geçmiş, dokuzu çeyrek geçe. Senin plazan.', 'kart_al'],
      [N, 'Rüstem arabasına dönüyor. Kuzey iskele tahtalarına çökmüş, elleri yüzünde.'],
      ['rustem', 'Bir de dokuzuncu kattaki çizelgeyi bana at. Sorumlu C. Kim bu C, bakacağım.', 'c3_cizelge_foto']],
      next: 'c7b' },

    c7b: { set: 'sokak', mood: 'gece', on: ['kuzey'], sure: 10, lines: [
      [N, 'Karaköy, akşam sekiz. Balıkçı lokantalarının ışıkları, rıhtımda oltalar, bir sokak köpeği. Kuzey bir bankta oturmuş, gri bandı parmağından söküyor.'],
      ['kuzey', 'Babaannemin altınları gitti. Saadet Teyze’nin kırkıncı yıl bileziği gitti. Cumartesi altın günü. Ne diyeceğim ona?'],
      [N, 'Kuzey’in sesi çatlıyor. Bandı yere atıp ellerini dizlerinin arasına sıkıştırıyor.']],
      ipucu: 'Bir insan çöktüğünde ona söyleyecek doğru bir cümle yoktur. Ama bir şey söylemek zorundasın.',
      choices: [
        { t: 'Sarıl. Bir şey söylemeden.', to: 'c7c', set: 'gece_saril', varsayilan: true, guven: { kuzey: +2 } },
        { t: '“O altınları bulacağız. Cumartesiye kadar değilse de. Söz.”', to: 'c7c', set: 'gece_soz', guven: { kuzey: +1, sabahat: +1 } },
        { t: '“En azından maydanozlar kurtuldu.”', to: 'c7c', set: 'gece_saka', guven: { duru: +1 } }] },

    c7c: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Sarılıyorsun. Kuzey bir an kaskatı, sonra başını senin omzuna bırakıyor; ağırlığının hepsini. Bir süre öyle kalıyorsunuz, köpek ayaklarınızın dibinde.', 'gece_saril'],
      [N, 'Kuzey başını kaldırıp sana bakıyor. “Söz mü?” diyor. “Bu şehirde kimse söz vermez.” Sonra elini uzatıp serçe parmağını kaldırıyor, çocuk gibi.', 'gece_soz'],
      [N, 'Kuzey bir an sana bakıyor, sonra gülmeye başlıyor; önce sessiz, sonra yüksek sesle. Gözleri doluyor ama gülüyor. “Maydanozlar” diyor. “Babaannem buna bayılacak.”', 'gece_saka'],
      [N, 'Telefonun titriyor. Duru: “Ne oldu? Yazmadın. Korkuyorum.”']],
      next: 'c7e' },

    c7e: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Duru’nun mesajının altında üç nokta beliriyor, kayboluyor, yine beliriyor. Sonra bir mesaj daha: “Bir şey yaz. Bir harf.”'],
      [N, 'Kuzey ekrana bakıp başını sallıyor. “Arkadaşın mı?” diyor. “İyi bir arkadaş. Benimkiler bu saatte uyur.”'],
      [N, 'Köpek ayağının dibinde uyuyakalmış. Bir vapur düdüğü Karaköy’den Kadıköy’e doğru uzanıyor.'],
      [N, 'Ekranın üstünde bir bildirim daha: Duru, sabah kaydettiği teyze sesini sana göndermiş. Adı “Yedek.”', 'c3_duru_kayit']],
      ipucu: 'Duru korkuyor. Ne yazdığın, bu gecenin onun için nasıl biteceğini değiştirir.',
      choices: [
        { t: 'Ara. “İyiyiz. Altınlar gitti ama iyiyiz.”', to: 'c7d', set: 'c3_duru_ara', guven: { duru: +1 } },
        { t: 'Yaz: “İyiyiz. Yarın anlatırım.”', to: 'c7d', set: 'c3_duru_kisa' },
        { t: 'Bir sesli mesaj gönder: “Maydanozlar kurtuldu, Duru.”', to: 'c7d', set: 'c3_duru_maydanoz', guven: { duru: +1 } }] },

    c7d: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Duru telefonda bir süre bir şey demiyor, sonra burnunu çekiyor. “Yaşıyorsun” diyor. “Gerisi kolay.”', 'c3_duru_ara'],
      [N, 'Duru’nun cevabı tek kelime: “Tamam.” Sonra bir mesaj daha: “Hayır, tamam değil. Ama tamam.”', 'c3_duru_kisa'],
      [N, 'Duru’dan bir kahkaha sesi geliyor, sonra bir mesaj: “Maydanozlar mı? Sen delisin. Yarın sabah anlatacaksın.”', 'c3_duru_maydanoz'],
      [N, 'Kuzey’in telefonu titriyor. Set amiri: “Yarın beşte Beykoz’dayız. Gelmezsen yerine başka ışıkçı.”'],
      ['kuzey', 'Üç gündür setten kaçıyorum. Babaannemi bu gece yalnız bırakamam. Ama bu işi de kaybedemem.'],
      [N, 'Kuzey telefonu avucunda çeviriyor. Bir bankta, bir köpek ve iki yorgun insan; köprünün ışıkları suda kırılıyor.'],
      ['kuzey', 'Işıkçı olmadan çekim olmaz derler. Olur. Herkes olmadan olur.']],
      ipucu: 'Kuzey iki yerde birden olamaz. Ne önerdiğin, bu gece Sabahat Teyze’nin yanında kimin uyuyacağını belirler.',
      choices: [
        { t: '“Sen sete git. Bu gece babaannenin yanında ben kalırım.”', to: 'c8', set: 'c3_gece_sabahat', guven: { sabahat: +1, kuzey: +1 } },
        { t: '“Duru’yu çağıralım. Bir gece onun.”', to: 'c8', set: 'c3_gece_duru', guven: { duru: +1 } },
        { t: '“Seti bir gün at. Yarın başka iş bulursun.”', to: 'c8', set: 'c3_set_atla' }] },

    c8: { set: 'apartman', mood: 'gece', son: true, on: ['sabahat', 'fusun'], lines: [
      [N, 'Gece on. Huzur Apartmanı’nın merdivenlerini Kuzey’le sessizce çıkıyorsunuz. Sabahat Teyze kapıda bekliyor; arkasında Füsun Hanım.'],
      [N, 'Sabahat Teyze yüzünüze bakıp her şeyi anlıyor. Bir şey sormuyor. Kuzey’in yanağını tutup “Sen iyisin ya” diyor. “Altın ne ki.”'],
      ['sabahat', 'Cumartesi altın günü. Saadet’in kırkıncı yılı. On iki kadın gelecek. Kese boş.'],
      ['fusun', 'Sabahat, bir şey diyeceğim. Ben iki yıl önce…'],
      [N, 'Füsun Hanım’ın cümlesi merdiven boşluğunda asılı kalıyor. Sonra kapısına dönüp yavaşça kapatıyor.'],
      [N, 'Kapanmadan önce sana bakıyor. Sabah merdivende ona “Buradayım” demiştin; bakışı onu hatırlıyor.', 'c3_fusun_sen'],
      [N, 'Sabahat Teyze’nin kanepesine bir yastık, bir battaniye seriyorsun. Kuzey sabah beşte sete gidecek; bu gece bu evde sen varsın.', 'c3_gece_sabahat'],
      [N, 'Telefonun titriyor. Duru: “Yoldayım. Pijamamı aldım. Sabahat Teyze’ye ıhlamur yapacağım, korkmasın.”', 'c3_gece_duru'],
      [N, 'Kuzey set amirine tek kelime yazıyor: “Gelemiyorum.” Cevap gelmiyor. Babaannesinin kapısının önüne oturuyor.', 'c3_set_atla']],
      gelecek: 'Cumartesiye iki gün var ve kese boş. Kuryenin kartı her sabah senin plazandan geçiyor. Füsun Hanım bir şey anlatmak istiyor.' }
  }
};
