import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 4: "Vadesi Gelen"
// Biçim: bolum2.js'in başındaki açıklamayla aynı.
// Yapı: hastane (soğuk açılış: defterin son satırından bugüne dönüş) -> yalının bahçesi (Bekir'in adamı, bahçıvan
// kulübesi, Kuzguncuk faturaları) -> Kuzguncuk, Rıfat'ın evinin bahçesi (komşu Nadide, içeriden sürgülü kapı) ->
// Rıfat'ın evi (ikiz sandık; bilgi kırılması: Rıfat yalıyı bir gecede geri almadı, yirmi yıl Kumkapı'ya taksit ödedi;
// Hatice'nin kendi kararı: önlüğü çıkarır, hastaneye, Müzeyyen'in başına gider) -> yalı (tefeci Bekir; Kenan'ın ikinci
// borcu) -> gece: Kenan ortadan kaybolur, arabası Sarıyer sahilinde bulunur (`son: true`).
//
// YENİ KARAKTERLER (bu bölümün cast'ında): bekir (Bekir, Kumkapılı tefeci, 1984'teki Halim Efendi'nin oğlu),
// sahin (Şahin, Bekir'in adamı), nadide (Nadide Hanım, Rıfat'ın Kuzguncuk'taki komşusu). rifat 3. bölümden aynen
// alındı; burada yalnızca ödeme defterindeki notların sesi.
// MEKÂN (yapıldı): kuzguncuk_bahce — Kuzguncuk'ta yokuş üstünde iki katlı, boyası dökülmüş mavi ahşap ev;
//   bahçe duvarından sokağa sarkan incir, kapağı kilitli bir kuyu, sırıklı domates fideleri, yan bahçede komşunun
//   hasır sandalyeleri ve semaveri — k1, k2k, k2n, k2p, k3a, k3b (şimdilik 'bahce').
// MEKÂN (yapıldı): kuzguncuk_oda — aynı evin alt katında alçak tavanlı tek oda: eşyaların üstünde beyaz
//   çarşaflar, bir sedir, bir soba, pencerenin altında mahzendeki sandığın ikizi olan ceviz sandık — o1, o2s, o2, o3, o4
//   (şimdilik 'oda').
// Not: yalının bahçesi ve bahçıvan kulübesi (y1, y2) de şimdilik 'bahce' ile oynanıyor.
//
// Önceki bölümlerden okunan bayraklar: basucunda / kenan_cagrildi / selim_arandi, gercegi_soyledi / yalan_soyledi,
// duydu_sen / duydu_hatice / duydu_kenan, sayfa_cepte, kagit_sende / kagit_haticede / kagit_kul, anahtar, demir_kapi,
// nevzat_oyala, rifat_soz / rifat_mektup / rifat_ret, mendil_cepte / mendil_birakti, senet_bos, selim.
// Güven koşulları: 'hatice>=3' (Hatice kapıyı kendisi açar; akşam hastaneden arar), 'hatice<3'.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   kenan_masayi_bildi / kenan_bilmiyor / defter_kenanda   defterin son sayfası Kenan'a ne oldu (defter_kenanda:
//                                                          1984 defteri Kenan'la birlikte kayıp)
//   kapida_dogru / kapida_yalan / kartvizit                Bekir'in adamına kapıda ne denildi
//   kapida_bekledin / pencereden / nadide_anlatti          Rıfat'ın evine nasıl girildi
//   hatice_acti / sen_actin / kilit_kirildi / hatice_sordun  ikiz sandığı kim, nasıl açtı
//   onluk_sandikta / hatice_bekle / birlikte_soracagiz     Hatice'nin kararına cevap (önlük sandıkta mı)
//   odeme_defteri / sandik_kapali                          Rıfat'ın ödeme defteri oyuncuda mı, sandıkta mı
//   bekir_sure / borc_sende / kenan_yalniz                 Bekir'e cevap (bekir_sure: bir hafta süre)
//   kenan_sozu / soz_yok / tapu_piyanoda                   Kenan'ın "babaanneme söyleme" isteğine cevap
//   gece_hatice / gece_selim / kenan_cekmece               gece kime uzanıldı
// Güven: dört ölçerin hepsi oynar.

export const cast = {
  bekir: { ad: 'Bekir', renk: 0x3a3632, sac: 0xb9b6b0, ek: ['ceket', 'biyik'] },
  sahin: { ad: 'Şahin', renk: 0x18181c, sac: 0x1c1410, ek: ['ceket'] },
  nadide: { ad: 'Nadide Hanım', renk: 0x7a5a6a, sac: 0xdcd8d2, ek: ['topuz', 'baston'] },
  rifat: { ad: 'Rıfat Efendi', renk: 0x5a4a32, sac: 0xb9b6b0, ek: ['biyik'] }
};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış y4soguk (salonda çakıl tozu, Bekir); görev y4_vade, yan y4_yan.
//   h2 -> y4kenan (sohbet): taksiden Kenan otoparktaki arabasından yazıyor (“babaanne uyanırsa ilk kimi sorar?”) -> y4kenan_iyi / _kotu
//     -> y1; y4_kenan_sen / _hatice / _dede s3’te Kenan.
//   y2 bölündü (Şahin kısmı y2’de) -> y4ara (ara, bahçe plakası): Hatice’nin aceleyle çıkışı (çakılda terlik izi, yarım sulanmış fesleğen,
//     kapı mandalında önlük ipi) -> y4ara_iyi / _kotu -> y2k (kulübe); y4_iz_tam / y4_iz_eksik o1’de Hatice.
//   k1 bölündü (Nadide’nin sorusu k1’de) -> y4kanit (kanıt): Nadide Hanım “sen kimsin?”: Rıfat’ın faturanın arkasındaki notu her yolda
//     doğru, anahtar ve Bekir’in kartı yanlış, boş çay bardağı komik -> y4kanit_iyi / _kotu -> k1k; y4_nadide_acik / _suphe k2k, k2n, k2p’de.
//   o3 süreli karar (10 sn, varsayılan hatice_bekle). k1’de Nadide’nin dört satırı bir anlatıcı vuruşuyla bölündü.
//   Bayraklar bölüm içinde kalır; 8. bölüm ipuçlarına dokunulmaz.
export const bolum4 = {
  start: 'y4soguk',
  onceki: [
    ['Dedenin defteri: son el kaybedildi, senet imzalandı.'],
    ['Hile vardı ama dedenin lehineydi. Biri onu önce kazandırıyordu.'],
    ['Lavanta kokulu mendili cebine koydun.', 'mendil_cepte'],
    ['“M. bilmemeli” yazan sayfa cüzdanında.', 'sayfa_cepte'],
    ['Defterin son satırı: masada üçüncü bir sandalye var.']],
  gorevler: [
    { id: 'y4_vade', ad: 'Vadesi gelen', alt: 'Bir defter, bir tefeci, bir kapı. Hatice nereye gitti, Kenan kime borçlu?',
      adimlar: [{ id: 'kenan', ad: 'Kenan’a son sayfayı söyle' }, { id: 'kapi', ad: 'Kapıdaki adama cevap ver' }, { id: 'iz', ad: 'Hatice’nin izini bul' },
        { id: 'nadide', ad: 'Nadide Hanım’a kim olduğunu göster' }, { id: 'sandik', ad: 'İkiz sandığa bir şey yap' }, { id: 'karar', ad: 'Hatice’nin önlüğüne cevap ver' },
        { id: 'defter', ad: 'Rıfat’ın defterine karar ver' }, { id: 'bekir', ad: 'Bekir’e cevap ver' }], gerek: 4,
      odul: { not: 'Gece Nadide Hanım Kuzguncuk’taki evin bahçesini kendisi suladı. Kırk yıldır ilk kez, pazar olmadığı hâlde.' } },
    { id: 'y4_yan', ad: 'Kenan’ın gecesi', yan: true, alt: 'Kenan bir arabada, bir salonda, bir piyanonun başında. Ona ne kadar yaklaşacaksın?',
      adimlar: [{ id: 'mesaj', ad: 'Kenan’ın mesajına cevap ver' }, { id: 'soz', ad: 'Kenan’ın ricasına cevap ver' }, { id: 'gece', ad: 'Gece yarısı bir şey yap' }], gerek: 2,
      odul: { not: 'Sabah Kenan’ın odasının kapısında bir not vardı: “Kahve yaptım. Soğumadan iç.” Kahve soğumuştu.' } }],
  nodes: {
    y4soguk: { set: 'yali', mood: 'gergin', soguk: true, lines: [
      [N, 'Akşamüstü. Yalının salonunda halının üstünde çakıl tozu. Kimse ayakkabısını silmemiş.'],
      [N, 'Piyanonun yanında yaşlı bir adam, elinde kırk yıllık bir kâğıt.'],
      [N, '“Kim konuşacak benimle?” diye soruyor. Sesi hiç yükselmiyor.'],
      [N, 'Bundan önce bir hastane camı var. Bir defterin son sayfası.']],
      next: 'h1' },

    // ---------- Hastane: soğuk açılış ----------
    h1: { set: 'hastane', bolum: 'Bölüm 4 · Vadesi Gelen', mood: 'hastane', on: ['muzeyyen?basucunda', 'kenan'], lines: [
      [N, 'Masada üçüncü bir sandalye var ve o sandalyede Müzeyyen oturuyor.'],
      [N, 'Defterin son yazılı satırı bu. Sayfayı çeviriyorsun, boş. Bir sonraki de boş. Deden o geceden sonra tek kelime yazmamış.'],
      [N, 'Koridorun sesi geri geliyor: floresan vızıltısı, çay arabası, otomatik kapı. Bankoda bir telefon çalıyor, kimse açmıyor.'],
      [N, 'Saat on bir. Tahliyeye sekiz gün. Sabahtan beri her saat başı yeniden hesaplıyorsun; sonuç inatla aynı.'],
      [N, 'Torbadaki terlikler, gözlük, alyans dizinin dibinde. Gözlüğün camında babaannenin parmak izi var. Silmiyorsun.'],
      [N, 'Defteri babaannenin yatağının yanında kapatıyorsun; kapağın sesi fazla yüksek çıkıyor. Monitör ötmeye devam ediyor, kirpikleri kıpırdamıyor.', 'basucunda'],
      [N, 'Camın ardında yastığın içinde küçücük kalmış bir yüz. Az önce okuduğun kadın. Aranızda kırk iki yıl ve bir cam var.', '!basucunda'],
      [N, 'Lacivert döpiyes, topuz, kapağı açık dolma kalem. Kandilli’de ablasının yanında olması gereken gece, yeşil çuhanın başında. Yok artık.'],
      [N, 'Seni büyüten, okul sabahı “Karahanlılar eğri yakayla sokağa çıkmaz” deyip yakanı düzelten kadın. O gece kocasının kravatını düzeltmiş, sonra arkasından gitmiş.'],
      [N, 'Geçen bir hemşire, sen sormuşsun gibi “Uyuyor” diyor, “rüya görüyor olabilir.” Göz kapaklarına bakıyorsun. Kıpırdamıyor.'],
      [N, 'O akşam deden ona doğruyu söylemiş. O da kravatını düzeltmiş, sonra kocasının kaybedeceği masaya gitmiş.', 'gercegi_soyledi'],
      [N, 'O akşam deden “Bankaya” diye yalan söylemişti. Ama kadın Tarabya’yı biliyordu. Nereden bildiğini artık sen de biliyorsun.', 'yalan_soyledi'],
      [N, '“Masayı ben kurdurdum.” Ambulansta üç kere duyduğun cümle artık sayıklama değil.', 'duydu_sen'],
      [N, 'Cüzdanındaki katlı sayfayı yokluyorsun: “M. bilmemeli.” M. o gece masadaydı. Neyi bilmemeliydi?', 'sayfa_cepte'],
      [N, 'Hat hâlâ açık. Selim “Orada mısın?” diyor. “Son sayfada ne yazıyor?” Cevap vermeden kapatıyorsun.', 'selim_arandi'],
      [N, 'Omzunun üstünden okumaya çalışan Kenan, defteri kapattığın an başını kaldırıyor.', 'kenan_cagrildi'],
      [N, 'Koridorun ucunda Kenan beliriyor: dünkü gömlek, tıraşsız yüz, saçında tuz. Ceketini alıp cebini yokluyor, cüzdanını bulunca bir an gözünü kapatıyor.', '!kenan_cagrildi'],
      ['kenan', 'Gece Sarıyer’e gittim. Sahilde, arabada oturdum. Telefonu kapattım. Biri beni aramasın diye değil. Ben birini aramayayım diye.', '!kenan_cagrildi'],
      [N, 'Dün gece mektubu onun istediği gibi yaktın. O andan beri sana borcunu nasıl ödeyeceğini hesaplayan biri gibi bakıyor.', 'kagit_kul'],
      [N, 'Dün gece mahzende bileğini tutmuştun. O eli senden uzakta, cebinde tutuyor.', 'kagit_sende'],
      [N, 'Kenan önce dedenin defterine, sonra sana, sonra yine deftere bakıyor.'],
      [N, 'Hatice’nin sandalyesi boş. Ayağının dibinde kırk yıldır aynı siyah, sade saç tokası.'],
      ['kenan', 'Yüzün değişti {ad}. Son sayfayı çevirdiğin an değişti. Dedem kaybetti, bunu zaten biliyorduk. Başka ne var?']],
      ipucu: 'Kenan’a ne anlatırsan, akşam yalıda o bilgiyle konuşacak. Bir defter bir insanın cebinde ağırlaşabilir.',
      choices: [
        { t: 'Doğruyu söyle: “Babaannem o masadaydı. Üçüncü sandalyede.”', to: 'h2', set: 'kenan_masayi_bildi', adim: 'y4_vade.kenan', guven: { kenan: +1, muzeyyen: -1 }, toast: 'Kenan uzun süre camın ardındaki yatağa baktı.' },
        { t: 'Sakla: “Dedem kaybetmiş. Başka bir şey yok.”', to: 'h2', set: 'kenan_bilmiyor', adim: 'y4_vade.kenan', guven: { muzeyyen: +1 }, toast: 'Kenan sana inanmadı. Sormadı da.' },
        { t: 'Defteri ona uzat: “Kendin oku. Ben bir daha okuyamam.”', to: 'h2', set: 'defter_kenanda', adim: 'y4_vade.kenan', guven: { kenan: +1 }, toast: 'Defter artık Kenan’ın ceketinin iç cebinde.' }] },

    h2: { set: 'hastane', mood: 'hastane', on: ['kenan'], lines: [
      [N, 'Kenan bir şey demeden camın önüne yürüyüp yatağa bakıyor. Elini cama koyup çekiyor ve camda avucunun buğusu kalıyor.', 'kenan_masayi_bildi'],
      ['kenan', 'Yirmi yaşımdaydım. Bir arkadaşın evinde kâğıt oynadığımı duymuş. Beni salona çağırdı. “Bu evde bir kere daha kart tutarsan kapı orada” dedi. Kibrit çöpüne oynuyorduk.', 'kenan_masayi_bildi'],
      ['kenan', 'Kendisi masa kurdurmuş. Bu evde herkesin bir masası varmış. Bir benim yok sanıyordum.', 'kenan_masayi_bildi'],
      [N, 'Kenan defterin kapağına, kapağın üstünde parmak uçları beyazlamış eline bakıyor, sonra bakışını kaldırıyor.', 'kenan_bilmiyor'],
      ['kenan', 'Peki.', 'kenan_bilmiyor'],
      [N, 'Poşetten bir simit çıkarıp sana uzatıyor; kendi simidini ise yemeden, bir şeyi tutması gerekiyormuş gibi dizinin üstünde iki eliyle tutuyor.', 'kenan_bilmiyor'],
      [N, 'Kenan defteri alıp çocukken olduğu gibi dudakları kıpırdayarak okuyor. Son satırı bir daha okuyor, sonra defteri iç cebine koyuyor.', 'defter_kenanda'],
      ['kenan', 'Bu bende kalsın. Sende durmasın. Sen zaten her şeyi taşıyorsun.', 'defter_kenanda'],
      [N, 'Kenan’ın telefonu titriyor; ekrana bakıp ters çeviriyor. Yine titriyor, yine ters çeviriyor.'],
      ['kenan', 'Banka.'],
      [N, 'Çok hızlı söylüyor, tıpkı ambulanstan indiği gece “Bir şey demedi” derkenki gibi.', 'duydu_kenan'],
      ['kenan', 'Ben önce şirkete uğrayacağım. Sonra yalıya. Biri evde olmalı. İcra memuru gelir de kapıyı kimse açmazsa, tutanağa öyle yazarlar.'],
      [N, 'Gidiyor. Koridorun ucunda dönüp bir şey söyleyecek gibi oluyor, söylemiyor; kapı açılıyor, kapı kapanıyor.'],
      [N, 'Kenan’ın oturduğu plastik sandalye hâlâ ılık; altında buruşturulmuş bir kâğıt mendil ve yarısı yenmiş bir simit var.'],
      [N, 'Defteri dizine koyuyorsun. Başparmağın kapaktaki 1984’ün üstünde; deden bastırarak yazmış, mürekkep kabarık.'],
      [N, 'Hatice’nin notu: “Beni aramayın. Babamın evine gidiyorum. Sormam gereken biri var.” Babası dediği Rıfat. Rıfat’ın evi, bahçedeki kulübe mi? Başka nerede olabilir?'],
      [N, 'Boynundaki anahtar göğsüne vuruyor. Hatice “anahtar artık benim değil” yazmıştı; o zaman kimin?', 'anahtar'],
      [N, 'Hemşire bankosunda “Hatice Hanım’a” yazılı şeffaf bir zarf, içinde pirinç anahtar. Hemşire çekmeceye kaldırıyor: “Sahibi gelince.”', '!anahtar'],
      [N, 'Yoğun bakımın kapısında duruyorsun. Doktor “duyuyormuş gibi konuşun” demişti. Ağzını açıyorsun, ne diyeceğini bilemeyip kapatıyorsun.'],
      [N, 'Asansörle iniyorsun. Otoparkın ucunda Kenan’ın lacivert arabası duruyor; motor çalışmıyor ve Kenan içinde. Başı direksiyonun üstünde mi?']],
      next: 'y4kenan' },

    // Mini oyun (sohbet): yalıya dönen taksiden; Kenan otoparktaki arabasından yazıyor.
    y4kenan: { set: 'sokak', on: [], lines: [
      [N, 'Taksi sahil yoluna çıkarken telefonun titriyor. Kenan. Otoparktan, direksiyonun başından.']],
      ipucu: 'Kenan bir şey sormuyor gibi yapıyor, ama soruyor. Cevabın gece salonda onu nasıl bulacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'kenan', soru: 'Kenan yazıyor.', akis: [
        ['kenan', 'beni gördün. biliyorum. camdan baktın'],
        ['kenan', 'şirkete gidiyorum dedim. gitmedim. bir saat oturacağım burada. sonra giderim. belki'],
        { secenek: [
          { t: 'Otur. Bir saat senin.', y: 1, cevap: [['kenan', 'sağ ol. kimse bana bir saat vermedi bu ay']] },
          { t: 'Kenan, neler oluyor?', y: 0, cevap: [['kenan', 'hiçbir şey. her şey. ikisi aynı şey bu ara']] },
          { t: 'Hastaneye dön.', y: -1, cevap: [['kenan', 'dönerim. yüzüm düzelsin önce']] }] },
        ['kenan', 'bir şey soracağım. saçma. babaanne uyanırsa ilk kimi sorar sence'],
        { secenek: [
          { t: 'Seni.', y: 1, sonuc: 'sen', cevap: [['kenan', 'yalancı. ama iyi yalancı']] },
          { t: 'Hatice’yi.', y: 0, sonuc: 'hatice', cevap: [['kenan', 'doğru. herkes hatice’yi sorar. hatice kimi sorar acaba']] },
          { t: 'Dedemi.', y: -1, sonuc: 'dede', cevap: [['kenan', 'dedemi. tabii. ölüleri sormak kolay']] }] },
        ['kenan', 'tamam. git sen. yalıya biri gelirse kapıyı açma. ya da aç. bilmiyorum']],
        sonucMetni: { sen: 'Kenan bir süre yazıyor, siliyor. Sonra tek kelime: “belki.”', hatice: 'Kenan bir soru işareti atıyor. Sonra bir tane daha.', dede: 'Kenan “görüşürüz” yazıyor. Noktası var.' } },
      choices: [
        { t: 'Kenan’a “seni sorar” dedin.', to: 'y4kenan_iyi', sonuc: 'sen', set: 'y4_kenan_sen', adim: 'y4_yan.mesaj' },
        { t: 'Kenan’a Hatice’yi söyledin.', to: 'y4kenan_iyi', sonuc: 'hatice', set: 'y4_kenan_hatice', adim: 'y4_yan.mesaj' },
        { t: 'Kenan’a dedeni söyledin.', to: 'y4kenan_kotu', set: 'y4_kenan_dede' }] },

    y4kenan_iyi: { set: 'sokak', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Şoför radyonun sesini kısıyor; yolcusunun bir şey düşündüğünü fark eden şoförler yapar bunu.']],
      next: 'y1' },

    y4kenan_kotu: { set: 'sokak', on: [], lines: [
      [N, 'Ekran kararıyor. Kenan çevrim dışı. Ölüleri sormak kolay; dirileri sormak, bir otoparkta bir saat oturmak gibi.']],
      next: 'y1' },

    // ---------- Yalının bahçesi ----------
    y1: { set: 'bahce', bolum: 'Yeniköy · Yalının bahçesi · Öğle', on: ['sahin'], lines: [
      [N, 'Taksi yalının bahçe kapısında duruyor ve kapının önünde motoru çalışan, camları koyu siyah bir araba var.'],
      [N, 'Kaputa yaslanmış bir adam ince, kahverengi filtreli bir sigara içiyor: otuzlarında, pahalı takımlı, tozlu ayakkabılı. Seni görünce sigarayı yere atıp acele etmeden eziyor.'],
      [N, 'Gündüz bahçe başka bahçe. Dün gece siren ve mavi ışık, şimdi manolyanın altında serçeler kavga ediyor. Çimenler biçilmemiş; Hatice biçerdi.'],
      [N, 'İskelenin halatları gevşek. Pencerelerin hepsi kapalı, bir tek mutfağınki aralık. Hatice hiçbir şeyi kapatmayı unutmaz ama.'],
      [N, 'Siyah arabanın plakası İstanbul plakası ve arka camında bir oto yıkama etiketi var. Kapının önünde durmasa tamamen sıradan bir araba.'],
      ['sahin', 'Günaydın. Kenan Bey’i arıyoruz. Sabahtan beri telefonu kapalı. Evde mi?'],
      [N, 'Sesi kibar, fazla kibar. Elleri cebinde ve bir eli cebinde bir şeyi tutuyor.'],
      ['sahin', 'Korkmayın. Bir emanetimiz var, onu teslim edeceğiz. Bir de bir tarih hatırlatacağız. Bugünün tarihi.'],
      [N, 'Nevzat’ın hastanede bıraktığı imzasız teklif hâlâ çantanda. Bu adam da mı bir kâğıt getirdi?', 'nevzat_oyala'],
      [N, 'Kapının iç tarafındaki çakıllarda küçük, düz tabanlı, yeni ayak izleri bahçenin dibine, bahçıvan kulübesine doğru gidiyor; Hatice’nin terlikleri.'],
      [N, 'Adam bir adım yaklaşıyor ve sen kapıyla onun arasında duruyorsun. Gülümsüyor.'],
      ['sahin', 'Kenan Bey nerede?']],
      ipucu: 'Bu adama ne söylersen akşam sana geri dönecek. Bazen bir isim, bir kapıdan çok şey açar.',
      choices: [
        { t: 'Doğruyu söyle: “Hastanede. Babaannemizin yanında.”', to: 'y2', set: 'kapida_dogru', adim: 'y4_vade.kapi', guven: { kenan: -1 }, toast: 'Adam başını salladı. Teşekkür eder gibi değil, not alır gibi.' },
        { t: 'Yalan söyle: “Kenan yurt dışında. Bir hafta yok.”', to: 'y2', set: 'kapida_yalan', adim: 'y4_vade.kapi', guven: { kenan: +1 }, toast: 'Adam gülümsedi. İnanmadığını saklamadı.' },
        { t: 'Soruyu çevir: “Kim soruyor?”', to: 'y2', set: 'kartvizit', adim: 'y4_vade.kapi', toast: 'Adam iç cebinden bir kartvizit çıkardı.' }] },

    y2: { set: 'bahce', on: ['sahin'], lines: [
      ['sahin', 'Hastanede. Allah şifa versin. Hangi hastane, sormayacağım. Biz buluruz.', 'kapida_dogru'],
      ['sahin', 'Yurt dışında. Peki. Bu sabah Sarıyer’de, sahilde gördüğüm araba onun arabasına çok benziyordu. Bu şehirde her şey birbirine benziyor.', 'kapida_yalan'],
      [N, 'Adam uzattığı kalın, krem rengi kartvizitte yalnızca bir isim ve bir semt var: “Bekir. Kumkapı.” Ne soyadı var, ne telefon, ne adres.', 'kartvizit'],
      ['sahin', 'Bekir Bey’i arayan bulur. Kenan Bey de buldu zamanında. Bu kartı ona verin. O anlar.', 'kartvizit'],
      ['sahin', 'Akşam yine uğrarız. Kenan Bey’e söyleyin: Bekir Bey bugünü unutmadı.'],
      [N, 'Arabanın kapısını açıyor ama binmeden önce yalıya, pencereden pencereye, çatıya, iskeleye bir şeyi ezberler gibi bakıyor.'],
      [N, 'Arka koltukta, koyu camın ardında biri daha var. Cam bir parmak iniyor, yaşlı bir adam öksürüyor, cam kapanıyor.'],
      [N, 'Araba çakılları sıçratıp geri çıkıyor. Kapının önünde ezilmiş, kahverengi filtreli bir izmarit kalıyor.'],
      [N, 'Araba gidince bahçe birden çok sessiz. Hatice bu sabah buradan geçti. Hatice bir yerden geçtiyse, düzgün geçer. Bugün düzgün geçmemiş.']],
      next: 'y4ara' },

    // Mini oyun (ara): Hatice’nin sabah yalıdan aceleyle çıkışı.
    y4ara: { set: 'bahce', on: [], lines: [
      [N, 'Kırk yıl her şeyi yerli yerinde bırakan bir kadın, acele edince ne bırakır?']],
      ipucu: 'Hatice her sabah fesleğeni sular, önlüğünü kapının mandalında çıkarır. Bir de çakıl her ayağı hatırlar.',
      oyun: { tur: 'ara', soru: 'Hatice’nin bu sabah nereden, nasıl çıktığını bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'yol', ad: 'Bahçe yolu', t: 'Çakılda küçük, düz tabanlı izler. Terlik. Hatice terlikle sokağa çıkmaz. Bu sabah çıkmış.' },
          { yer: 'sag_saksi', ad: 'Sağdaki saksı', t: 'Fesleğenin toprağı yarısına kadar ıslak. Sulamaya başlamış, bitirmemiş. Kırk yılda ilk kez.' },
          { yer: 'kapi', ad: 'Bahçe kapısı', t: 'Kapının mandalında bir önlük ipi. Önlük yok, ipi kopmuş. Çekip gitmiş.' },
          { yer: 'sacak', ad: 'Saçak', bos: true, t: 'Saçakta bir kumru. Hatice ona her sabah ekmek ufalar. Bugün ufalamamış; kumru yalıya küs.' },
          { yer: 'sol_tarh', ad: 'Soldaki tarh', bos: true, t: 'Lalelerin soğanları toprağın altında, kasımı bekliyor. Bir şey söylemiyorlar, kış uykusundalar.' }],
        sonucMetni: { tamam: 'Terlik, yarım fesleğen, kopuk ip. Hatice bu sabah kaçmamış; kopmuş.', eksik: 'Bahçe toplu. Hatice’nin izleri kulübeye doğru gidiyor; o kadarını görüyorsun.' } },
      choices: [
        { t: 'Hatice’nin izini okudun.', to: 'y4ara_iyi', sonuc: 'tamam', set: 'y4_iz_tam', adim: 'y4_vade.iz' },
        { t: 'Bahçe sana az şey söyledi.', to: 'y4ara_kotu', set: 'y4_iz_eksik' }] },

    y4ara_iyi: { set: 'bahce', on: [], lines: [
      [N, 'Önlük ipini mandaldan alıp cebine koyuyorsun. Kırk yılın bir ucu bu, Hatice’nin bıraktığı tek ucu.']],
      next: 'y2k' },

    y4ara_kotu: { set: 'bahce', on: [], lines: [
      [N, 'Fesleğene bakıp geçiyorsun. Toprağının yarısı kuru; bunu ancak dönüşte fark edeceksin.']],
      next: 'y2k' },

    y2k: { set: 'bahce', on: [], lines: [
      [N, 'Hatice’nin izlerini manolyanın altından, iskeleye inen merdivenin yanından bahçenin dibine kadar takip ediyorsun. Kulübenin kapısı aralık.'],
      [N, 'Kulübe tek göz: sedir, soba, çivilerde makaslar, tırmıklar, bir kasket. Rıfat yirmi iki yıl önce öldü ama kasket hâlâ çivide, tozu alınmış.'],
      [N, 'Sobanın üstündeki cezvede bu sabah pişirilmiş, soğumuş kahve var ve yanında tek bir fincan. Ağzında ruj yok; Hatice ruj sürmez.'],
      [N, 'Sedirde battaniye düzgün katlı. Yastığın yanında kararmış taneli bir tespih. Rıfat’ın mı, Hatice’nin mi?'],
      [N, 'Kasketin yanında duvarda, bir çerçevenin yıllarca asılı durduğu açık renkli bir dikdörtgen var. Bu sabah indirilmiş; çivi yerinde.'],
      [N, 'Masanın açık çekmecesinde lastikle bağlanmış kalın bir deste elektrik faturası duruyor; en eskisi 2004, en yenisi geçen ayın.'],
      [N, 'Abone: Rıfat. Adres: Kuzguncuk, bir yokuş, bir kapı numarası. Her faturada ödeme damgası; yirmi iki yılda bir ay bile atlanmamış.'],
      [N, 'Aralarında aynı adrese, aynı damgalı bir su faturası da var. Kimsenin oturmadığı bir evde bahçeyi sulamak için su da akıyormuş.'],
      [N, 'Yeniköy’den Kuzguncuk’a bir köprü, bir yokuş. Hatice yirmi iki yıl, her ay, kimsenin oturmadığı bir evin ışık parasını ödemiş. Kimin için?'],
      [N, 'En eski faturanın arkasında, Hatice’ninki olmayan iri, eğri harflerle bir not: “Kapı sıkışıyor. İtme, kaldır.” Kime yazılmış?']],
      next: 'k1' },

    // ---------- Kuzguncuk: Rıfat'ın evinin bahçesi ----------
    k1: { set: 'kuzguncuk', bolum: 'Kuzguncuk · Öğleden sonra', on: ['nadide'], lines: [
      [N, 'Taksi köprüden geçiyor; aşağıda Boğaz gri ve düz, dün geceki deniz değil. Bir şilep bütün suyu tek başına çiziyor.'],
      [N, 'Taksi seni dar yokuşun dibinde bırakıyor. Ahşap evler birbirine yaslı, cumbalar neredeyse değiyor, bir kedi eşikten eşiğe geçiyor.'],
      [N, 'Fırının kapısında tavla oynayan iki adamdan biri sana bakıyor. Bu sokakta yabancı hemen belli olur. Sen de yabancısın.'],
      [N, 'Kapı numarası iki katlı, boyası pul pul dökülen eski mavi bir ahşap eve ait. Duvarın üstünden sokağa bir incir sarkıyor.'],
      [N, 'Bahçe kapısı açık. İçeride kapağı kilitli bir kuyu ve sırıklara bağlanmış bir sıra domates fidesi var; toprak ıslak, biri bu sabah sulamış.'],
      [N, 'Kuyunun kapağındaki asma kilit yeni yağlanmış ve dokununca parmağına siyah bir iz bulaşıyor. Bu kilidi kim, neden yağlıyor?'],
      [N, 'Kapıyı itiyorsun, kıpırdamıyor. İtme, kaldır; kolu kaldırıyorsun, yine yok. İçeriden sürgülü.'],
      [N, 'Pencerelerin perdeleri kapalı, yalnızca birinin kenarı bir parmak aralık ve arkası karanlık.'],
      ['nadide', 'Boşuna uğraşma {evlat}. Açmaz.'],
      [N, 'Ses yan bahçeden geliyor: Rıfat’ın eski komşusu, seksenini geçmiş, başında beyaz yazma, bir eli bastonda, duvarın üstünden bakıyor.'],
      ['nadide', 'Ben Nadide. Elli yıldır buradayım. Sabah ezanıyla geldi. Kapıyı içeriden sürgüledi. O kapı kırk yıldır hiç içeriden sürgülenmedi. Ben bilirim. Sürgünün sesini bilirim.'],
      ['nadide', 'Rıfat Efendi her pazar gelirdi. Bahçeyi sular, kuyunun kapağını yağlar, akşam ezanından önce dönerdi. Bir gece bile kalmadı. Kırk yıl.'],
      [N, 'Nadide Hanım bastonunu duvarın taşına yaslıyor. Kırk yıldır bu duvarın üstünden konuşan biri; duvar ona alışmış.'],
      ['nadide', 'O öldükten sonra kızı gelmeye başladı. Her pazar. O da sular, döner. Kapıya hiç dokunmadı. Bugün pazar değil.'],
      ['nadide', 'Sen kimsin {evlat}? Yalıdan mı? Yüzün tanıdık değil ama yürüyüşün tanıdık. Rıfat Efendi’nin beyi böyle yürürdü. Bir kere gelmişti buraya. Kapıya kadar. İçeri girmedi.']],
      next: 'y4kanit' },

    // Mini oyun (kanıt): Nadide Hanım yabancıya kapı göstermiyor. Rıfat’ın notu y2k’de her yolda faturanın arkasında.
    y4kanit: { set: 'kuzguncuk', on: ['nadide'], lines: [
      [N, 'Nadide Hanım gözlüğünü yazmasının altından çıkarıp takıyor. Bu sokakta yüz okumak için de gözlük gerekiyormuş.'],
      ['nadide', 'Yürüyüş tanıdık ama yürüyüşle kapı açılmaz {evlat}. Bana bir şey göster.']],
      ipucu: 'Nadide Hanım bu kapıyı kırk yıl Rıfat’la birlikte izledi. Rıfat’ın sözünü tanır.',
      oyun: { tur: 'kanit', kim: 'nadide', soru: 'Nadide Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'not', ad: 'Faturanın arkasındaki not', t: 'Kulübedeki en eski faturanın arkasında iri, eğri harfler: “Kapı sıkışıyor. İtme, kaldır.”', sonuc: 'dogru', tepki: 'Nadide notu görünce bastonunu duvara bırakıyor. “İtme, kaldır” diyor. “Rıfat Efendi bunu bu kapı için yazdı. Bana da her pazar söylerdi, sanki ben açacakmışım gibi.”' },
        { id: 'anahtar', if: 'anahtar', ad: 'Pirinç anahtar', t: 'Boynunda. Başında küçük bir çapa kabartması.', sonuc: 'yanlis', tepki: 'Nadide anahtara bakıyor. “Anahtarın varsa aç evladım. Açamıyorsan anahtar değil, kolye.”' },
        { id: 'kart', if: 'kartvizit', ad: 'Krem rengi kartvizit', t: 'Kapıdaki adamın verdiği. Tek bir ad ve bir semt.', sonuc: 'yanlis', tepki: 'Nadide kartı tutmuyor bile. “Ben kart okumam evladım. Yüz okurum. Kartını cebine koy.”' },
        { id: 'bardak', ad: 'Boş bir çay bardağı', t: 'Duvarın üstünden uzatıyorsun, gözün semaverde.', sonuc: 'komik', tepki: 'Nadide bardağa bakıyor, sonra sana. “Çay istiyorsan iste evladım, bardak göstermek ayıp.” Bardağı dolduruyor ama soruyu unutmuyor.' }],
        sonucMetni: { dogru: 'Nadide Hanım duvara yaslanıp bir süre perdeye bakıyor. Sonra sana.', yanlis: 'Nadide Hanım gözlüğünü çıkarıyor. Görmek istediğini görmedi.', komik: 'Çay tavşan kanı. Nadide Hanım hâlâ bekliyor.' } },
      choices: [
        { t: 'Nadide Hanım Rıfat’ın sözünü tanıdı.', to: 'y4kanit_iyi', sonuc: 'dogru', set: 'y4_nadide_acik', adim: 'y4_vade.nadide' },
        { t: 'Nadide Hanım seni tartmaya devam ediyor.', to: 'y4kanit_kotu', set: 'y4_nadide_suphe' }] },

    y4kanit_iyi: { set: 'kuzguncuk', on: ['nadide'], lines: [
      ['nadide', 'Rıfat Efendi’nin notunu taşıyan bu sokakta yabancı sayılmaz. Otur dersem otur. Kalk dersem kalkma.'],
      [N, 'Nadide Hanım gülüyor; ağzında iki altın diş parlıyor.']],
      next: 'k1k' },

    y4kanit_kotu: { set: 'kuzguncuk', on: ['nadide'], lines: [
      [N, 'Nadide Hanım başını sallıyor; hayır mı evet mi, belli değil.'],
      ['nadide', 'Yalıdan geleni kırk yılda bir gördüm. O da kapıdan döndü. Sen de dönersin belki.']],
      next: 'k1k' },

    k1k: { set: 'kuzguncuk', on: ['nadide'], lines: [
      [N, 'Dün gece Hatice sana değil mektubun külüne bakmıştı. Şimdi perdenin aralığından bakıyor; sana mı?', 'kagit_kul'],
      [N, 'Dün gece mahzende kâğıtları ona uzatıp “Karar senin” demiştin. Şimdi o kararı içeride, tek başına veriyor.', 'kagit_haticede'],
      [N, 'Perdenin aralığında bir gölge kıpırdıyor, sonra kıpırdamıyor.'],
      [N, 'Hatice içeride ve senin burada olduğunu biliyor, ama kapıyı açmıyor. Kapıya bir adım atıyorsun ve elin kalkıyor; ne yapacaksın?']],
      ipucu: 'Hatice kapıyı sana ancak hazırsa açar. Acele edersen içeri girersin; nasıl girdiğini o unutmaz.',
      choices: [
        { t: 'Kapıyı çal. Adını söyle. Sonra bekle.', to: 'k2k', set: 'kapida_bekledin', guven: { hatice: +1 }, toast: 'Kapının ardında bir sandalye gıcırdadı.' },
        { t: 'Evin arkasına dolaş. İncirin dalından mutfak penceresine tırman.', to: 'k2p', set: 'pencereden', guven: { hatice: -1 }, toast: 'İncirin dalı seni taşıdı. Pencerenin mandalı taşımadı.' },
        { t: 'Önce Nadide Hanım’ın çayını iç. Bu evi o tanıyor.', to: 'k2n', set: 'nadide_anlatti', toast: 'Nadide Hanım ikinci bardağı da doldurdu.' }] },

    k2k: { set: 'kuzguncuk', on: [], lines: [
      [N, 'Kapıyı hafifçe üç kere çalıyorsun.'],
      [N, 'Duvarın üstünden Nadide Hanım fısıldıyor: “İtme, kaldır demiş Rıfat Efendi. Sen de sesini kaldır.”', 'y4_nadide_acik'],
      [N, 'Duvarın üstünden Nadide Hanım’ın gözlüğü parlıyor. Kim olduğuna hâlâ karar vermemiş; kapıya da.', 'y4_nadide_suphe'],
      [N, '“Hatice. Benim. {ad}.”'],
      [N, 'Cevap yok ve bekliyorsun. Nadide Hanım duvarın arkasından çekiliyor, bir pencere kapanıyor ve sokak susuyor.'],
      [N, 'Sırtını kapıya dayayıp önündeki taşa oturuyorsun; güneş bütün sabah ona vurduğu için tahta ılık.'],
      [N, 'Bir simitçi geçiyor, bir kadın balkondan sepet sarkıtıyor, ezan başlıyor. Kapının ardından ses yok.'],
      [N, 'Telefonun titriyor, bakmıyorsun. Bir daha titriyor, yine bakmıyorsun.'],
      [N, 'Sonra kapının ardında bir sandalye gıcırdıyor, ayak sesleri. Biri kapının hemen arkasında; nefesini duyacak kadar yakın.'],
      [N, 'Kapının ardından Hatice’nin sesi: “Gelmeni istemedim {kh}. Notta yazıyordu.”'],
      [N, 'Bir nefes. Sonra yine o ses, daha alçak: “Ama geldin. Kapının önüne oturdun. Babam da otururdu. Pazarları. Kapıyı açmadan, o taşın üstünde.”'],
      [N, 'Sürgünün demirine bir el dokunuyor ve duruyor.']],
      route: [['hatice>=3', 'k3a'], ['', 'k3b']] },

    k2n: { set: 'kuzguncuk', on: ['nadide'], lines: [
      [N, 'Duvarın öbür yanındaki Nadide Hanım’ın bahçesinde bir masa, iki hasır sandalye ve bir semaver var; ince belli bardaktaki çayın rengi tavşan kanı.'],
      ['nadide', 'Rıfat Efendi’yi gelin geldiğim yıl tanıdım. O zaman bu evde karısıyla otururdu. Karısı erken gitti. Sonra kızıyla. Saliha. Güzel kızdı. Yalıda, mutfakta çalışmaya başladı.'],
      ['nadide', 'Saliha hastalandı. Rıfat Efendi bu yokuşu gece yarısı ilaç için kaç kere indi çıktı, ben saydım. Sonra bu eve bir bebek geldi. Saliha gelmedi.'],
      ['nadide', 'Rıfat Efendi bebeği alıp yalıya gitti. Bu evi kapattı ama satmadı. Seksen dörtte, bir sonbahar gecesi geldi. Sabaha kadar ışığı yandı. Sabah çıktı, kapıyı dışarıdan kilitledi. O günden sonra bir gece bile kalmadı.'],
      [N, 'Nadide Hanım semaverin musluğunu açıp kapatıyor. Çay taşmıyor; elli yıllık el.'],
      ['nadide', 'Bir de... Söylesem mi bilmiyorum. Her yıl, eylülde, bir hanım gelirdi. Taksiyle. Yokuşun dibinde iner, yürüyerek çıkardı. Rıfat Efendi’yle bahçede otururlardı. Konuşmazlardı. Bir saat. Sonra giderdi.'],
      ['nadide', 'Hanım gittikten sonra bahçede bir koku kalırdı. Lavanta. Rıfat Efendi öldükten sonra bir daha gelmedi. Ondan sonra kimse gelmedi. Bugüne kadar.'],
      [N, 'Nadide Hanım çay bardağını tabağına koyup kaşığı kenarına iki kere vuruyor; bir şey daha söyleyecek, söylemiyor.'],
      [N, 'Lavanta; gazinonun bahçesindeki bank, üçüncü sandalyenin arkalığı. Nadide Hanım’a hiçbir şey söylemeden çayını bitiriyorsun.'],
      [N, 'Duvarın öbür yanında, evin içinde metal bir şey yere düşüyor. Nadide Hanım bardağını bırakıp kaşlarıyla kapıyı gösteriyor.'],
      ['nadide', 'Rıfat Efendi’nin notunu taşıyan çocuğa çay ikinci bardaktan verilir. Kuralı ben koydum. Şimdi.', 'y4_nadide_acik'],
      [N, 'Nadide Hanım bardağını doldururken gözü sende. Çay veriyor ama kapıyı göstermiyor henüz.', 'y4_nadide_suphe'],
      ['nadide', 'Ne bekliyorsun {evlat}?']],
      route: [['hatice>=3', 'k3a'], ['', 'k3b']] },

    k2p: { set: 'kuzguncuk', on: ['nadide'], lines: [
      [N, 'Evin arkasına dolaşıyorsun. İncirin kalın dalı mutfak penceresinin hizasına uzanmış ve kabuğu avuçlarını çize çize dala tırmanıyorsun.'],
      [N, 'Macunu dökülmüş eski pencere kanadını omzunla itince mandal yerinden çıkıyor; cam titriyor ama kırılmıyor.'],
      [N, 'Mutfağa atlarken ayağın bir leğene çarpıyor ve ses bütün evde yankılanıyor. Gizlilik konusunda daha çok çalışman gerekecek.'],
      ['nadide', 'Hırsız gibi girdin {evlat}. Rıfat Efendi görse ne derdi?'],
      ['nadide', 'Pencereden mi? Rıfat Efendi’nin notunu okuyan biri pencereden girmez {evlat}! Kaldır demiş, tırman dememiş!', 'y4_nadide_acik'],
      ['nadide', 'Hırsız! Ya da değil. Bilmiyorum. Hatice kızım! Biri pencerende!', 'y4_nadide_suphe'],
      [N, 'Nadide Hanım’ın sesine cevap vermeden mutfaktan koridora çıkıyorsun. Koridorun ucundaki aralık kapıdan bir ışık sızıyor ve kapıyı itiyorsun.']],
      next: 'o1' },

    k3a: { set: 'kuzguncuk', on: ['hatice'], lines: [
      [N, 'Sürgü çekiliyor ve kapı içeri doğru açılırken menteşeler kırk yılın pasını bir seferde döküyor.'],
      [N, 'Hatice eşikte duruyor; dünkü elbisesi, dünkü önlüğü ve topuzundan çözülüp omzuna dökülmüş saçlarıyla. Kırk yıl hep topuzluydu.'],
      ['hatice', 'Babamın notunu buldun demek. Faturanın arkasındakini. Bana yazmış. Yirmi iki yıl okudum. Bir kere bile kapıyı kaldırmadım.'],
      ['hatice', 'Gir {kh}. Ayakkabılarını çıkarma. Bu evde kimse çıkarmazdı.'],
      [N, 'Eşikte ikiniz de duruyorsunuz. Hatice önce yokuşa, komşunun penceresine, tavlacılara bakıyor. Kimse bakmıyor. Ya da bakmıyormuş gibi yapıyorlar.'],
      [N, 'Kenara çekiliyor. Yanından geçerken eli bir an koluna değip çekiliyor ve içeri adım attığında arkanda kapı yavaş yavaş kapanmaya başlıyor.']],
      next: 'o1' },

    k3b: { set: 'kuzguncuk', on: ['nadide'], lines: [
      [N, 'Sürgü çekilmiyor. Ayak sesleri kapıdan uzaklaşıyor ve evin içinde bir kapı kapanıyor.'],
      ['nadide', 'Açmayacak. Rıfat Efendi’nin kızı. İnatta babasına çekmiş.'],
      [N, 'Nadide Hanım duvarın üstünden ucuna mavi bir kurdele bağlanmış kara, iri, eski bir anahtar uzatıyor.'],
      ['nadide', 'Arka kapının anahtarı. Rıfat Efendi “bir gün lazım olur” diye bana bırakmıştı. Yirmi iki yıl lazım olmadı.'],
      ['nadide', 'Kızına vermedim, çünkü istemedi. Anahtarı olan bir evin kapısında oturmak başka, anahtarı olmayan bir evin kapısında oturmak başka, derdi.'],
      ['nadide', 'Al. Ama ben vermedim. Sen de benden almadın.'],
      [N, 'Arkaya dolaşıp mutfak kapısının paslı kilidini zorla çeviriyorsun. Kâfur ve toz kokusu. Koridorun ucundaki aralık kapıdan bir ses mi geliyor?']],
      next: 'o1' },

    // ---------- Rıfat'ın evi ----------
    o1: { set: 'kuzguncuk_oda', bolum: 'Rıfat’ın evi', on: ['hatice'], lines: [
      [N, 'Oda tek pencereli, alçak tavanlı ve bütün eşyalar, dolap, masa, soba, kırk yılın tozunu taşıyan beyaz çarşafların altında. Biri hariç.'],
      ['hatice', 'İzimi bulmuşsun. Önlüğümün ipini kapıda bıraktım, biliyorum. Kırk yıl o kapıdan önlüklü çıktım; bu sabah önlüksüz.', 'y4_iz_tam'],
      [N, 'Hatice terliklerini sedirin altına itiyor. Terlikle yokuş çıkmış. Bunu ancak şimdi görüyorsun.', 'y4_iz_eksik'],
      [N, 'Duvarda yaprakları sararmış, Ekim 1984’te kalmış bir takvim asılı ve yanındaki çivide paslanmış bir anahtar demeti var.'],
      [N, 'Sedirin örtüsü kaldırılıp katlanarak yere konmuş ve Hatice sedirde oturuyor. Önünde, pencerenin altında bir sandık var.'],
      [N, 'Hatice’nin elinde Rıfat’ın bahçe makası; pencereden girdiğini duymuş, makası sana doğrultmuş. Seni tanıyınca hemen indirmiyor; bir süre tutup sedire bırakıyor.', 'pencereden'],
      ['hatice', 'Kapı vardı {kh}. Kapıyı çalsaydın belki açardım. Belki.', 'pencereden'],
      [N, 'Hatice sana yer açmadan sedirin ortasında oturuyor ve sen ayakta kalıyorsun.', 'hatice<2'],
      [N, 'Sandığa bakınca bir an kendini mahzende sanıyorsun: aynı ceviz, aynı demir köşebentler, aynı yay biçimi kapak. Mahzendeki sandığın ikizi bu.'],
      [N, 'Kilidin üstündeki pirinçten küçük çapa kabartması boynundaki anahtarın başındakinin aynısı.', 'anahtar'],
      [N, 'Kilidin üstünde pirinç bir çapa kabartması. Anahtar hastanede, bankonun çekmecesinde; Hatice “artık benim değil” diye bırakmıştı.', '!anahtar'],
      [N, 'Aynı çapa mahzendeki demir kapının üstünde de vardı; bu ailenin bütün kilitleri aynı elden çıkmış gibi.', 'demir_kapi'],
      ['hatice', 'Babam derdi ki iki sandık varmış. İkiz. Dedenin dedesi denizciymiş, yaptırmış. Biri yalıda kaldı, biri babama verildi. Ben masal sandım. Sabah ezanından beri bu masalın karşısında oturuyorum.'],
      [N, 'Sedirin üstünde, Hatice’nin dizinin yanında, eli yetişecek yerde tapu ve dedenin mektubu duruyor; onları bir an bile uzağa koymamış.', 'kagit_haticede'],
      ['hatice', 'Mektubu yaktınız. Ben de babamın sandığına bakmaya geldim. Belki burada bir tane daha vardır. Yakılmamış bir tane.', 'kagit_kul'],
      ['hatice', 'Mektup sende {kh}. Ben bir kere okudum. Bir kere yetti. Ezberledim.', 'kagit_sende'],
      ['hatice', 'Hanımım ambulansta elimi tuttu. “Masayı ben kurdurdum” dedi. “Nevzat söz vermişti.” Sonra bir şey daha dedi: “Rıfat’a söyleme.” Babam yirmi iki yıldır toprakta. Kime söyleyecektim?', 'duydu_hatice'],
      [N, 'Sedirde kulübenin duvarından indirilmiş bir çerçeve: önlüklü genç bir kadın, kucağında bebek, yanında kasketi elinde Rıfat.'],
      ['hatice', 'Annem. Saliha. Ben bir yaşındayken ölmüş. Bu fotoğraftan başka bir şeyini bilmem. Yüzünü bile bu fotoğraftan bildim.'],
      [N, 'Hatice fotoğrafı yüzü aşağı sedire koyuyor, sonra yeniden yüzü yukarı çeviriyor.'],
      ['hatice', 'Babam bu fotoğrafı kırk yıl kulübede asılı tuttu. Her sabah önünden geçtim. Her sabah “günaydın anne” dedim. İçimden. Şimdi düşünüyorum: babam da bir şey diyor muydu? Ne diyordu?'],
      [N, 'Pencerenin dışında incir dalı cama sürtünüyor ve Hatice o sese bir an Rıfat gelmiş gibi dönüp bakıyor.'],
      ['hatice', 'Notu yazınca sandım ki biri peşimden gelmez. Kırk yıl kimse peşimden gelmedi. Pazara gidersem, mezarlığa gidersem. Bu sabah sen geldin.'],
      ['hatice', 'Gelme diye yazdım. Yine de kapıyı... Neyse. Geldin.'],
      ['hatice', 'Açalım mı {kh}? Açarsak geri kapanmaz. Biliyorum, kapanmaz.']],
      ipucu: 'Sandığı kimin elinin açtığı, Hatice’nin içindekini seninle nasıl paylaşacağını değiştirir.',
      choices: [
        { t: 'Anahtarı boynundan çıkar, Hatice’nin avucuna koy.', to: 'o2', if: 'anahtar', set: 'hatice_acti', adim: 'y4_vade.sandik', guven: { hatice: +1 }, toast: 'Hatice anahtarı avucunda bir süre tarttı.' },
        { t: 'Anahtarı kendin çevir: “Senin elin titrer. Benimki de titrer ama ben çeviririm.”', to: 'o2', if: 'anahtar', set: 'sen_actin', adim: 'y4_vade.sandik', toast: 'Kilit, kırk yıllık bir sesle açıldı.' },
        { t: 'Mutfaktan Rıfat’ın keserini getir: “Kilidi kıralım. Baban bunu kilit için değil, içindeki için yaptırdı.”', to: 'o2', if: '!anahtar', set: 'kilit_kirildi', adim: 'y4_vade.sandik', toast: 'Pirinç çapa yere yuvarlandı.' },
        { t: 'Hiçbir şeye dokunma. Sor: “Sen açmak istiyor musun? Yoksa gideyim mi?”', to: 'o2s', set: 'hatice_sordun', adim: 'y4_vade.sandik', guven: { hatice: +1 }, toast: 'Hatice ilk kez sana doğrudan baktı.' }] },

    o2s: { set: 'kuzguncuk_oda', on: ['hatice'], lines: [
      [N, 'Hatice sana bakıyor; bu evde ona bunu kimse sormamış gibi bir süre susuyor.'],
      ['hatice', 'İstiyorum. Ama ben açacağım. Babamın sandığını babamın kızı açar.'],
      [N, 'Elini avucu açık uzatıyor. Anahtarı boynundan çıkarıp avucuna bırakıyorsun ve kilidi titremeyen elleriyle tek seferde çeviriyor.', 'anahtar'],
      [N, 'Hatice mutfaktan Rıfat’ın keserini getirip sırtıyla kilide vuruyor: bir, iki, üçüncüde dili kırılıyor. Yere düşen pirinç çapayı önlüğünün cebine koyuyor.', '!anahtar'],
      [N, 'Kapağı kaldırıyor.']],
      next: 'o2' },

    o2: { set: 'kuzguncuk_oda', on: ['hatice'], lines: [
      [N, 'Hatice anahtarı sokuyor, çeviremiyor. Elin onunkinin üstüne gidiyor; birlikte çeviriyorsunuz. Kilit uzun bir iç çekişle açılıyor.', 'hatice_acti'],
      [N, 'Anahtarı sen çeviriyorsun ve kilit önce direnip sonra bırakıyor. Hatice ellerini dizlerinin arasına sıkıştırmış, kapağı kaldırmanı izliyor.', 'sen_actin'],
      [N, 'Keserin sırtıyla iki kere vuruyorsun, üçüncüde kilit kırılıyor. Pirinç çapa yuvarlanıyor; Hatice alıp avucunda saklıyor.', 'kilit_kirildi'],
      [N, 'Kapağın altından kâfur, toprak ve eski kâğıt kokusu yükseliyor.'],
      [N, 'En üstte dirsekleri yamalı bir yün yelek, Rıfat’ın. Altında el örgüsü minicik bir çift patik. Hatice’nin avucuna sığıyorlar.'],
      [N, 'Bir noter kâğıdı: Ekim 1984, “Martı adlı motor teknenin satışı.” Bir kâğıt daha: aynı hafta, Sarıyer’deki bağın satışı.'],
      [N, 'Bunları biliyorsun; gazinonun bahçesinde Rıfat dedene saymıştı: birikim, tekne, bağ. “Hepsi bir araya gelirse karşılar. Sordum, ettim.”'],
      [N, 'Kâğıtların altında köşeleri kırılmış, muşamba kaplı, kalın, siyah bir defter var ve kapağına bıçak ucuyla bir tarih kazınmış: 1984.'],
      [N, 'Hatice defteri sana uzatıyor: “Sen oku. Ben babamın yazısını okuyamam.”'],
      [N, 'İlk sayfada iri, kara, eğri harfler; faturanın arkasındaki notla aynı el.'],
      ['rifat', 'Ekim 1984. Birikim yetmedi. Martı yetmedi. Bağ yetmedi. Gerisini Kumkapı’dan, Halim Efendi’den aldım. Teminat bu ev.'],
      ['rifat', 'Bey’in Kumkapı’ya olan borcu da bu deftere geçti. Halim Efendi ikisini bir yazdı. İkisini de ben ödeyeceğim.'],
      ['rifat', 'Bey bilmeyecek. Hanım bilmeyecek. Hatice hiç bilmeyecek.'],
      [N, 'Sütunlar: tarih, rakam, imza, her ayın biri. Kasım 1984, Aralık, Ocak 1985... Her satırın sonunda başka bir elden: “Alındı. H.”'],
      [N, 'Sayfaları çeviriyorsun: 1987, 1991, rakamlar değişmiyor. 1996’da imza daha genç, daha sert bir ele geçiyor: “Alındı. B.”'],
      [N, 'Kenarlarda Rıfat’ın notları: “Kar. Yürüdüm.” “Hatice’nin ortaokul kaydı. Ay sonu sıkışık.” “Bey yine hasta. Hanım sordu, nereye gidiyorsun dedi. Pazara dedim.”'],
      [N, '1991’in bir satırında rakamın yanında küçük bir çarpı ve altında bir not var: “Eksik. Ay sonu tamamlandı. Martı’yı alan adama bahçesini budadım.”'],
      [N, '1999 ağustosundaki bir satırın yanında tek bir kelime var: “Deprem.” O ayın rakamı da tam; Rıfat o ay da yürümüş.'],
      [N, 'Dün geceye kadar bildiğin hikâyede Rıfat her şeyini verip yalıyı bir gecede geri almıştı. Dedenin mektubu da öyle diyordu.'],
      [N, 'Yetmemiş. Rıfat dedene yalan söylemiş. Yalıyı bir gecede değil, yirmi yılda almış; kendi borcunu da dedeninkini de ayda bir Kumkapı’ya yürüyerek ödemiş.'],
      ['hatice', 'Babama cimri derlerdi. Yalıda, mahallede. Kışın sobayı yakmazdı. Bayramda bana ayakkabı almazdı; ayakkabımı Hanımım alırdı. Ben de derdim. İçimden. Cimri.'],
      ['hatice', 'Bir kış ayaklarım üşüdü diye ağladım. On iki yaşındaydım. Babam sobayı yakmadı. Gece yorganının yarısını benim üstüme attı. Sabah öksürüyordu. Bir hafta öksürdü.'],
      [N, 'Hatice defteri elinden alıp bir satırı parmağıyla takip ediyor, dudakları rakamları sayıyor ve duruyor.'],
      [N, 'Son sayfa, Mart 2004, son taksit. Altında aynı sert el: “Hesap kapandı. Alındı. Bekir.”'],
      [N, 'Bekir. Sabah yalının kapısındaki adamın uzattığı krem rengi kartvizit hâlâ cebinde, “Bekir. Kumkapı.” Parmakların cebe gidiyor.', 'kartvizit'],
      [N, 'Bekir, Kumkapı. Sabah yalının kapısındaki adam kimin adına geldiğini söylememişti ama giderken “Bekir Bey bugünü unutmadı” demişti.', '!kartvizit'],
      ['rifat', 'Ev benim oldu. Bu akşam burada yatacağım.'],
      ['hatice', 'Nisanda öldü. Bir ay sonra. Yalıdaki kulübede, sedirin üstünde. Bu eve bir gece bile gelemedi.'],
      [N, 'Defterde dedenin yazısıyla “Rıfat’a” yazılmış boş bir zarf. Arkasına Rıfat bir satır eklemiş: “Bey mektubunu yazdı. Yalıda kim kalırsa o okusun. Ben okumadım.”', 'rifat_mektup'],
      [N, 'Defterin iç kapağında Rıfat’ın bir notu var: “Bey elimi sıktı, söz verdi. Ben de verdim. İkimiz de tuttuk. Bu defter sözün faturasıdır.”', 'rifat_soz'],
      [N, 'İç kapakta Rıfat’ın notu: “Bey elimi sıkmadı. İyi etti. Gururlu adamdır. Ben yine yaptım. Bu defter onun gururunun faturasıdır.”', 'rifat_ret'],
      [N, 'Defterin altında köşesi menekşe işlemeli, ütülü bir kadın mendili. Kokusu kırk yılda uçmamış: lavanta. Gazinonun bahçesindeki bankta bıraktığın mendili Rıfat almış. Neden saklamış?', 'mendil_birakti'],
      [N, 'Defterin arasında kısa bir not var: “Bey’in göğüs cebinde bir kadın mendili vardı. Gördüm. Sormadım. Kimseye söylemedim.”', 'mendil_cepte'],
      [N, 'Dörde katlanmış bir not daha: “Senedin öbür nüshası Nevzat Bey’de kaldı. Geri istedim. ‘Lazım olur’ dedi. Ne için lazım olur?”', 'senet_bos'],
      [N, 'En dipte, Rıfat’ın iri, kara yazısıyla “Hatice’ye” yazılmış mühürlü bir zarf var; arkasında bir tarih, Nisan 2004.'],
      [N, 'Hatice zarfı alıp çeviriyor, parmağını kapağın altına sokuyor ve duruyor.']],
      next: 'o2b' },

    o2b: { set: 'kuzguncuk_oda', on: ['hatice'], lines: [
      [N, 'Zarfı açmadan dizine bırakıp avucundaki patiklere, sonra sana bakıyor.'],
      ['hatice', 'Hanımım bilmiyor muydu? Kırk yıl aynı evde. Her ayın birinde babam sabah erkenden çıkardı. Öğlene dönerdi. Ayakkabıları tozlu. Hanımım hiç sormadı mı?'],
      [N, 'Cevap vermiyorsun. Rıfat o gece dedene “Hanımınıza bir şey söylemeyin, sabah ben söylerim, ya da hiç söylemem” demişti. Söyledi mi?'],
      ['hatice', 'Yirmi yıl. Ben o yirmi yılda okula gittim, ilk maaşımı aldım, Hanımımın saçını taradım, sizi büyüttüm. Babam her ay yürüdü. Ben fark etmedim.'],
      ['hatice', 'Neden yaptı {kh}? Dedenin hatırına mı? Hanımımın? Benim mi?'],
      [N, 'Rıfat’ın sesi kulağında: “Hatice o evin mutfağında büyüdü, o bahçede ilk adımını attı. Siz o evi bir masada kaybedemezsiniz. Onun evini.”'],
      [N, 'Bunu Hatice’ye söylemiyorsun, çünkü söylersen nereden bildiğini soracak ve dedenin defterini, babaannenin sandalyesini anlatman gerekecek.'],
      ['hatice', 'Bekir. Kumkapı. Babam hiç adını anmadı. Yirmi yıl, bir kere bile. Ben o adamı görsem tanır mıyım?'],
      [N, 'Yalının kapısındaki siyah arabayı, Şahin’i, “Bekir Bey bugünü unutmadı”yı anlatacaksın. Hatice’nin yüzüne bakınca vazgeçiyorsun.'],
      [N, 'Hatice kalkıp pencereye gidiyor ve perdeyi bir parmak aralıyor. Yokuşta bisikletini iten bir çocuk köşeyi dönene kadar onu izliyor ve perdeyi bırakmıyor.']],
      next: 'o3' },

    o3: { set: 'kuzguncuk_oda', on: ['hatice'], sure: 10, lines: [
      [N, 'Hatice zarfı açmadan elbisesinin içine, göğsünün üstüne koyuyor ve bir süre elini üstünde tutuyor.'],
      ['hatice', 'Bunu burada açmayacağım. Babam kırk yıl sustu. Bir gün daha susabilir.'],
      [N, 'Kalkıp önlüğünün bağını çözüyor, önlüğü başından çıkarıyor. Kenan bir keresinde “Hatice uyurken bile önlüğünü çıkarmaz” demişti. Şakaydı. Belki değildi.'],
      [N, 'Önlüğü bir masa örtüsünü katlar gibi dikkatle, köşe köşe katlayıp sandığın kenarına koyuyor.'],
      ['hatice', 'Kırk yıl o evin merdivenlerini sildim {kh}. Babam yirmi yıl o ev için Kumkapı’ya yürüdü. O evin borcu bizde değilmiş. O ev bize borçluymuş.'],
      ['hatice', 'Hastaneye gidiyorum. Hanımımın başına oturacağım. Gözünü açınca ilk beni görecek. Kalfasını değil. Beni.'],
      [N, 'Önlüksüz duruyor; lacivert, eski, yakası ütülü bir elbise. Kırk yıldır önlüğün altında bu elbiseler varmış ve kimse görmemiş.'],
      [N, 'Elleri önlüğün cebine gidecek gibi oluyor, ama cep yok; ellerini birbirine kenetliyor.'],
      ['hatice', 'Hanımım bana bir kere “sen bu evin kızısın” dedi. Ben on dokuz yaşındaydım. Mutfakta ağlıyordum, bir tabak kırmıştım. “Ağlama, sen bu evin kızısın, bu evin tabağı senin tabağın.” Ben laf olsun diye söyledi sandım.'],
      ['hatice', 'Kırk yıl o lafı düşündüm. Laf olsun diye mi söyledi? Bilerek mi?'],
      ['hatice', 'Ona soracağım. Masayı neden kurdurdu. Babam biliyor muydu. Bu defteri o da biliyor muydu.', 'duydu_hatice'],
      ['hatice', 'Ona bir şey soracağım. Ne soracağımı daha bilmiyorum. Kırk yıl hiçbir şey sormadım. Bir yol boyu düşünürüm.', '!duydu_hatice'],
      ['hatice', 'Tapuyu da yanımda götürüyorum. Kimseye vermeyeceğim. Ne Nevzat Bey’e ne bankaya ne Kenan Bey’e. Önce o uyanacak.', 'kagit_haticede'],
      ['hatice', 'Tapuyu sen sakla {kh}. Ben o kâğıda dokunursam babamın yürüdüğü yolları sayarım. Saymak istemiyorum.', 'kagit_sende'],
      ['hatice', 'Mektup yandı. Tapu sende. Bari onu yakma.', 'kagit_kul'],
      ['hatice', 'Sen gelme. Taksiye kendim binerim. Nadide Hanım çağırır.', 'hatice<3'],
      ['hatice', 'Sen sonra gel. Önce bir saat onunla yalnız oturayım. Bir saat {kh}. Kırk yılın yanında bir saat.', 'hatice>=3'],
      [N, 'Önlük sandığın kenarında katlı duruyor. Hatice ona elini uzatıyor; içine mi koyacak, geri mi alacak?']],
      ipucu: 'Hatice kararını verdi; onu sen değiştiremezsin. Senin cevabın, babaannen gözünü açtığında odada kimin kimin yanında duracağını değiştirir.',
      choices: [
        { t: '“Doğru. Kalfa değil, Hatice gitsin.” Önlüğü sandığa koymasına yardım et.', to: 'o4', set: 'onluk_sandikta', adim: 'y4_vade.karar', guven: { hatice: +1 }, toast: 'Önlük sandığın içinde, siyah defterin yanında.' },
        { t: '“Babaannem uyanır uyanmaz bunu kaldıramaz. Biraz bekle.”', to: 'o4', set: 'hatice_bekle', adim: 'y4_vade.karar', varsayilan: true, guven: { hatice: -1, muzeyyen: +1 }, toast: 'Hatice önlüğü yeniden boynuna geçirdi. Bağlamadı.' },
        { t: '“Uyandığında ben de orada olacağım. Bunu ona ikimiz soracağız.”', to: 'o4', set: 'birlikte_soracagiz', adim: 'y4_vade.karar', guven: { hatice: +1, muzeyyen: -1 }, toast: 'Hatice başını salladı. İmzası olmayan bir anlaşma.' }] },

    o4: { set: 'kuzguncuk_oda', on: ['hatice'], lines: [
      [N, 'Önlüğü birlikte sandığa, siyah defterin yanına koyuyorsunuz. Hatice kapağı kapatmıyor: “Sen kapat. Benim elim gitmez.”', 'onluk_sandikta'],
      [N, 'Hatice önlüğü sandığın kenarından alıp yeniden boynuna geçiriyor, ama bağını bağlamıyor ve uçları sallanıyor.', 'hatice_bekle'],
      ['hatice', 'Bekleyeyim. Kırk yıl bekledim. Biraz daha beklerim.', 'hatice_bekle'],
      [N, 'Hatice sana uzun uzun bakıp önlüğü sandığa bırakıyor.', 'birlikte_soracagiz'],
      ['hatice', 'İkimiz. Ama ilk soruyu ben soracağım.', 'birlikte_soracagiz'],
      [N, 'Nadide Hanım yokuşun başından bir taksi çağırıyor. Hatice fotoğrafı ve patikleri bir bez çantaya koyup kapıda duruyor, dönüp odaya bakıyor ve çıkıyor.'],
      [N, 'Nadide Hanım koluna giriyor ve biri bastonlu, biri önlüksüz iki yaşlı kadın yokuştan iniyor. Yokuşun dibinde taksinin kapısı açılıp kapanıyor.'],
      [N, 'Rıfat’ın evinde, açık bir sandığın başında yalnızsın. Pencereden incirin camı sıyıran yaprakları görünüyor.'],
      [N, 'Telefonun titriyor: Kenan.'],
      [N, 'Telefon. Kenan, nefes nefese: “Neredesin? Yalıya gel. Şimdi. Burada... Adamlar var. Ben... Gel {ad}. Lütfen.”'],
      [N, 'Kenan seni çocukken bile “lütfen” diye çağırmadı. Hat kesilmeden, arkada bir adamın güldüğünü duyuyorsun.'],
      [N, 'Geri arıyorsun, kapalı; bir daha, yine kapalı.'],
      [N, 'Sandığın içinde yirmi yıllık taksitlerin siyah defteri duruyor ve son sayfasında bir imza var: Bekir. Elin deftere uzanıyor; alacak mısın?']],
      ipucu: 'Bu defter akşam birinin karşısında kalkan olabilir. Ya da Hatice’nin kimseyle paylaşmak istemediği bir yara.',
      choices: [
        { t: 'Rıfat’ın ödeme defterini al, ceketinin iç cebine koy. Sandığı kapat.', to: 'y3', set: 'odeme_defteri', adim: 'y4_vade.defter', toast: 'Yirmi yıllık taksit artık senin cebinde.' },
        { t: 'Defteri yerine bırak. Kapağı kapat. Bu Rıfat’ın sırrı, Hatice’nin mirası.', to: 'y3', set: 'sandik_kapali', adim: 'y4_vade.defter', guven: { hatice: +1 }, toast: 'Sandık kapandı. İçinden kimse bir şey almadı.' }] },

    y3: { set: 'bahce', bolum: 'Yeniköy · Akşamüstü', mood: 'gergin', on: ['sahin'], lines: [
      [N, 'Taksi köprüden geri dönerken güneş Rumeli yakasının tepelerine inmiş ve su turuncu. Şoför radyoda maç dinliyor ve her golde direksiyona vuruyor.'],
      [N, 'Siyah defter ceketinin iç cebinde ve muşambası göğsüne değiyor; her virajda biraz kayıyor, elinle yerine itiyorsun.', 'odeme_defteri'],
      [N, 'Sandığın kapağını kapattığın ses hâlâ kulağında. Kilit artık kilitlemiyor, ama kapak kapandı.', 'sandik_kapali'],
      [N, 'Kenan’ı arıyorsun; çalıyor, açılmıyor. Bir daha arıyorsun, bu sefer meşgul; biri onu arıyor ya da o birini arıyor.'],
      [N, 'Bahçe kapısı ardına kadar açık. Siyah araba ön kapının dibinde, yanında Kenan’ın lacivert arabası; kaputu sıcak, motor tıkırdıyor.'],
      [N, 'Şahin merdivenin başında, bu sefer sigarasız; elindeki sarı şerit metrenin makarası avucunda dönüp duruyor.'],
      ['sahin', 'Hoş geldiniz. İçeride bekliyorlar. Ayakkabılarınızı silin; halılar kıymetli. Biz de bugün öğrendik.'],
      [N, 'Kapının yanındaki mermer basamakta Hatice’nin sabah unuttuğu süt şişesi duruyor; kimse içeri almamış ve süt kesilmiş.'],
      [N, 'Çiçeklikteki babaannenin sardunyaları susuz kalmış, yaprakları sarkık. Dün sabah sulanmışlardı; bir evin dağılması için bir gün yetiyor.'],
      [N, 'Holün aynasında saçında incir yaprağının tozuyla kendini görüyorsun ve silkelemiyorsun.'],
      [N, 'Kapının tokmağı soğuk. İçeriden yabancı bir erkeğin alçak, sakin, acelesi olmayan sesi geliyor; kapıyı itiyor musun?']],
      next: 's1' },

    // ---------- Yalı: tefeciler ----------
    s1: { set: 'yali', bolum: 'Karahanlı Yalısı · Akşamüstü', mood: 'gergin', on: ['bekir', 'sahin', 'kenan'], lines: [
      [N, 'Kapıyı itip holden salona geçiyorsun ve halının üstünde çakıl tozu görüyorsun; ayakkabılarını kimse silmemiş, kibar Şahin’in uyarısına rağmen.'],
      [N, 'Şahin senden önce girmiş; piyanonun önünde diz çökmüş, kalemi kulağında, boyunu ölçüp deftere yazıyor. Babaannenin piyanosu bu.'],
      [N, 'Masanın başında, babaannenin sandalyesinde, gri ceketli, bembeyaz bıyıklı, altmışlarında bir adam oturuyor. Önünde Hatice’nin fincanlarından birinde kahve. Kahveyi kim koydu?'],
      [N, 'Kenan kravatsız, kollarını göğsünde kavuşturmuş, ellerini koltuk altlarına sıkıştırmış, pencerenin önünde ayakta duruyor.'],
      [N, 'Kenan’ın arkasında, pencerenin pervazında köşesi kıvrılmış, buruşmuş, açılmamış bir banka zarfı duruyor. Kenan onu bugün kaç kere eline aldı?'],
      ['bekir', 'Gelin. Gelin, oturun. Kendi evinizde ayakta durmayın. Ben Bekir. Kumkapı’dan. Kenan Bey’in alacaklısıyım.'],
      [N, 'Kalkmıyor, elini de uzatmıyor; masanın öbür ucundaki, dün akşam senin oturduğun sandalyeyi gösteriyor.'],
      ['bekir', 'Kartımı almışsınız. İyi. İnsan kiminle oturduğunu bilmeli.', 'kartvizit'],
      ['bekir', 'Sabah hastaneye uğradık. Kenan Bey’i otoparkta bulduk. Arabasında oturuyordu. Uyuyor sandık. Uyumuyordu.', 'kapida_dogru'],
      ['bekir', 'Kenan Bey yurt dışındaymış. Şahin öyle dedi. Bakın, dönmüş. Ne çabuk. Sarıyer’den buraya yirmi dakika.', 'kapida_yalan'],
      [N, 'Kenan sana neden yalan söylediğini anlamaya çalışarak bakıyor, anlıyor ve başını çeviriyor.', 'kapida_yalan'],
      [N, 'Bekir ceketinin iç cebinden katlanmış bir kâğıt çıkarıp masanın üstünde açıyor ve avucuyla iki kere bastırıp düzeltiyor.'],
      ['bekir', 'Senet. Sekiz ay önce. Kenan Bey’in imzası. Rakamı söylemeyeyim; ayıp olur. Teminat da yazılı: bu evdeki menkuller. Piyano. Yağlı boya portre. Yemek takımı. Gümüşler. Bir de bu masa.'],
      [N, 'Bu masa. Dün babaannen bu masanın başında “bu gece açıklayacağım” dedi. Meğer bu masa da bir senedin teminatıymış.'],
      [N, 'Bekir dünkü yemekten kalma gümüş tuzluğu parmağıyla çevirip altındaki damgaya bakıyor ve gülümsüyor.'],
      ['bekir', 'Vade bugün.'],
      [N, 'Dün bu masada Kenan ipoteği itiraf etmişti: banka, şirket, maaşlar, “Sen üzülme diye.” Bütün borç bu sanmıştın.'],
      [N, 'Meğer bu masada sekiz aydır, her akşam yemeğinde ikinci bir borç oturuyormuş.'],
      ['kenan', 'Bankanın taksitlerini ödeyecektim. Babaannem bankadan mektup görmesin diye. Bir taksit, iki taksit. Sonra işler düzelecekti.'],
      ['bekir', 'Bankaya üç aydır tek kuruş yatmamış. Ben bakarım, merak ederim. Para nereye gitti? Bana ne. Ben sormam. Ama siz sorun.'],
      [N, 'Şahin portrenin önüne geçip metreyi çerçevenin köşesinden köşesine geriyor, rakamı yüksek sesle okuyor. Bekir aklına yazıyor.'],
      [N, 'Portredeki dede, gözleri kadrajın dışına bakan adam, şimdi eniyle, boyuyla, çerçevesiyle ölçülüyor.'],
      [N, 'Kenan’a bakıyorsun, Kenan pencereye. Camın ardında Boğaz’dan bir yük gemisi geçiyor ve camlar ince ince titriyor.'],
      ['kenan', 'Babaannem bile masa kurdurmuş. Ben bir senet imzaladım. Hangimiz bu eve daha çok kaybettirdi?', 'kenan_masayi_bildi'],
      [N, 'Kenan’ın ceketinin iç cebi dedenin defteriyle şişkin ve elini oraya bastırıyor. Bekir’in gözü bir an o cebe kayıyor.', 'defter_kenanda'],
      ['bekir', 'Bu evle bizim ailenin tanışıklığı eskidir. Babam Halim Efendi dedenizi bilirdi. Seksen dörtte iki adamını Tarabya’ya göndermişti; dedeniz arka kapıdan çıkmış. Sonra bahçıvanınızı tanıdık. Rıfat Efendi.'],
      ['bekir', 'Yirmi yıl. Her ayın birinde. Bir gün şaşmadan. Kumkapı’ya yürüyerek gelirdi. Babam ona çay ısmarlardı. İçmezdi.'],
      ['bekir', 'Ben o zaman yirmi yaşındaydım. Babamın yanında defter tutardım. Bir gün sordum: “Bu adam neden başkasının borcunu ödüyor?” Babam güldü. “Oğlum, o adam borç ödemiyor. Bir şey satın alıyor. Ne aldığını da bize söylemez.”'],
      [N, 'Bekir sigarasını yakmadan parmaklarının arasında çeviriyor. Şahin kapıda kıpırdamıyor.'],
      ['bekir', 'Bir şey satın alıyordu. Yirmi yılda. Ben hâlâ ne aldığını bilmiyorum. Siz biliyor musunuz?'],
      [N, 'Kenan pencereden dönüyor: “Rıfat Efendi mi? Bizim Rıfat mı? Ne borcu?” Kimse cevap vermiyor; Kenan yine pencereye dönüyor.'],
      ['bekir', 'Bilmiyormuşsunuz. Olur. Bu evde kimse kimseye bir şey söylemiyor. Kumkapı’da derler: “Karahanlı Yalısı’nın duvarları kalındır.”'],
      [N, 'Ceketinin iç cebinde, son sayfasında bu adamın imzası olan Rıfat’ın siyah muşamba defteri duruyor.', 'odeme_defteri'],
      [N, 'Rıfat’ın defteri Kuzguncuk’ta, kapalı bir sandığın içinde, ama son sayfasındaki imza gözünün önünde: bu adamın imzası.', 'sandik_kapali'],
      ['bekir', 'Şimdi. Kim konuşacak benimle? Kenan Bey mi, siz mi?']],
      ipucu: 'Bekir’in asıl istediği para değil; bir isim. Kimin adını verirsen bu borç o adla anılacak.',
      choices: [
        { t: 'Rıfat’ın defterini senedin üstüne koy: “Bu evin borcunu sizin aileniz bir kere tahsil etti. Yirmi yıl.”', to: 's2', if: 'odeme_defteri', set: 'bekir_sure', adim: 'y4_vade.bekir', guven: { kenan: +1 }, toast: 'Bekir son sayfayı açtı ve kendi imzasını buldu.' },
        { t: '“Benimle konuşun. Bu ailenin borcu.”', to: 's2', set: 'borc_sende', adim: 'y4_vade.bekir', guven: { kenan: +1 }, toast: 'Kenan sana baktı. Sonra yere.' },
        { t: '“Kenan’la konuşun. O senette benim imzam yok.”', to: 's2', set: 'kenan_yalniz', adim: 'y4_vade.bekir', guven: { kenan: -1 }, toast: 'Kenan’ın omuzları bir parmak düştü.' }] },

    s2: { set: 'yali', mood: 'gergin', on: ['bekir', 'sahin', 'kenan'], lines: [
      [N, 'Bekir defteri açıp okumadan parmağıyla sayfaları geçiyor. Sona gelince yirmi iki yıl önceki kendi imzasına, kendi eline bakıyor.', 'bekir_sure'],
      ['bekir', 'O gün Rıfat Efendi bana bir torba incir getirmişti. Bahçesinden. “Hesap kapandı” dedim. “Hesap kapanır” dedi, “borç kapanmaz.” Anlamamıştım.', 'bekir_sure'],
      ['bekir', 'Rıfat Efendi’nin hatırına. Bir hafta. Bir gün fazla değil.', 'bekir_sure'],
      ['bekir', 'Güzel. Yarın akşam size gelirim. Kenan Bey de olsun. Bir senet iki imzayla daha rahat uyur.', 'borc_sende'],
      ['bekir', 'Duydunuz Kenan Bey. Yarın akşam. Siz ve ben. Nerede olacağınızı ben bilirim.', 'kenan_yalniz'],
      [N, 'Kenan hiçbir şey söylemeden ellerini koltuk altlarına daha sıkı bastırıyor.', 'kenan_yalniz'],
      [N, 'Bekir kahvesine dokunmadan kalkıyor; Şahin metreyi topluyor. Giderken portrenin çerçevesine toz var mı diye bakar gibi parmağıyla dokunuyor.'],
      ['bekir', '{Kh}, adınızı bilmiyorum, sormadım. Bir şey söyleyeyim. Babam derdi ki: “Karahanlılar borcu ödemez, borcu bir başkasına ödetir.” Ben inanmazdım. Rıfat Efendi’yi görünce inandım.'],
      [N, 'Bekir kapıda dönüp uzun masaya bakıyor.'],
      ['bekir', 'Güzel masa. On iki kişilik. Şimdi kaç kişi oturuyor?'],
      [N, 'Cevap beklemiyor: çakıllar, motor sesi, kapı. Salonda Kenan’la kalıyorsun; o pencerenin önünde, sırtı sana dönük. Omuzları kıpırdıyor mu?']],
      next: 's3' },

    s3: { set: 'yali', bolum: 'Gece', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Hava kararıyor ama kimse salonun ışığını yakmıyor. Boğaz’ın öbür yakasında ışıklar birer birer yanıyor.'],
      ['kenan', 'Sabah yazdın: ilk beni sorar. Yalan söyledin, biliyorum. Ama iyi bir yalandı. Bütün gün onunla durdum.', 'y4_kenan_sen'],
      ['kenan', 'Sabah Hatice’yi sorar dedin. Haklısın. Ben de Hatice’yi sorardım. Hatice yok. Kimse yok.', 'y4_kenan_hatice'],
      ['kenan', 'Sabah dedemi sorar dedin. Ölüleri. Bütün gün bunu düşündüm. Ben ölü müyüm bu evde?', 'y4_kenan_dede'],
      [N, 'Kenan piyanonun taburesine oturup kapağı açıyor ve bir tuşa basıyor; ses salonda uzun süre asılı kalıyor.'],
      ['kenan', 'Sekiz ay önce bankadan ilk mektup geldi. Babaannem mektupları açmaz; Hatice getirir, ben alırım. O sabah Hatice hastaydı. Mektubu babaannem aldı. Gözlüğünü aradı. Ben elinden aldım.'],
      ['kenan', 'O gün anladım: bir mektup daha gelirse ölür. Sonra Bekir’i buldum. Bulmak zor değil. Bekir’i herkes bulur.'],
      [N, 'Kenan bir tuşa, bir daha basıyor. Çocukken babaannen ikinizi bu tabureye oturturdu; Kenan hiç öğrenemedi. Şimdi bildiği tek notayı arıyor.'],
      ['kenan', 'Biliyor musun, ben bu evi hiç sevmedim. Rutubet, gıcırdayan merdiven, her şeyin bir hikâyesi var, her şeye dokunmak yasak. Sen severdin. Ben senin sevdiğin için kurtarmaya çalıştım.'],
      [N, 'Bunu ilk kez söylüyor. Otuz yıldır aynı evdesiniz ve bunu ilk kez söylüyor.'],
      ['kenan', 'Hatırlıyor musun, sekiz yaşındaydın, iskeleden düştün. Ben atladım. Yüzme bilmiyordum. Rıfat Efendi ikimizi birden çıkardı. Babaannem bana bir hafta konuşmadı. “Yüzme bilmeyen adam denize atlamaz” dedi.'],
      ['kenan', 'Ben yine atladım {ad}. Sekiz aydır suyun içindeyim. Kimse çıkarmıyor.'],
      [N, 'Kenan güler gibi oluyor ama gülmüyor ve piyanonun kapağını tuşlara değmesin diye yavaşça kapatıyor.'],
      ['kenan', 'Babaannem uyanınca ne diyeceğim? “Senin masanı ben de kurdum” mu? Senin ağzından duymak istemem. Kendi ağzımdan da duymak istemem.'],
      [N, 'Kenan’ın gözü dedenin bıyıklı, ciddi portresine kayıyor; Şahin’in metresinin çerçevede bıraktığı ince toz izi hâlâ orada.'],
      [N, '“Para nerede ağabey?” diyorsun. Kenan elini piyanonun kapağının üstünde tutuyor ve kaldırmıyor.'],
      ['kenan', 'Sorma. Bir gün söylerim. Bugün değil.'],
      [N, 'Telefonu yine titriyor ve bakmıyor. Titremeye devam ediyor, sonunda susuyor.'],
      ['kenan', 'Sabah bir şey sakladın. Defterin son sayfasında. Yüzünden okudum. Ben de sakladım. Ödeştik mi?', 'kenan_bilmiyor'],
      ['kenan', 'Babaannem kırk yıl sustu. Ben sekiz ay. Az bile.', 'kenan_masayi_bildi'],
      [N, 'Kenan dedenin defterini cebinden çıkarıp piyanonun üstüne koyuyor, bakıyor, sonra alıp yine cebine koyuyor.', 'defter_kenanda'],
      ['kenan', 'Bir hafta. Yirmi iki yıl önce ölmüş bir bahçıvan bize bir hafta kazandırdı. Ben sekiz ayda ne kazandırdım?', 'bekir_sure'],
      ['kenan', 'Benim borcumu üstüne aldın. Neden? Sen bu evde hiç borç almadın. Bir kalem bile.', 'borc_sende'],
      ['kenan', 'Haklıydın. Benim imzam. Benim borcum. Haklıydın.', 'kenan_yalniz'],
      [N, 'Kenan’ın gözü ceketinin iç cebine, tapunun durduğu yere gidip bir an orada kalıyor.', '!kagit_haticede'],
      ['kenan', 'Tapu Hatice’de. Hatice nerede?', 'kagit_haticede'],
      ['kenan', 'Önlüğü çıkardı mı? Hatice? Ben onu önlüksüz hiç görmedim. Sen gördün mü?', 'onluk_sandikta'],
      [N, 'Hatice’nin hastanede babaannenin başında beklediğini söylüyorsun. Kenan başını sallıyor: “Bekler. Hatice bekler.”', 'hatice_bekle'],
      ['kenan', 'Ne soracaksınız? İkiniz? Ona? O hâldeyken?', 'birlikte_soracagiz'],
      [N, 'Kenan tabureden kalkıp sana bir adım yaklaşıyor; bir şey isteyeceği yüzünden belli.'],
      ['kenan', 'Babaanneme söyleme. Bekir’i. Senedi. Uyanınca ben söyleyeceğim. Kendi ağzımla. Söz verir misin?']],
      ipucu: 'Kenan bir şey istiyor ama asıl istediğini söylemiyor. Ona ne verirsen bu gece onunla birlikte gidecek.',
      choices: [
        { t: 'Söz ver: “Senin borcun, senin ağzından.”', to: 's4', set: 'kenan_sozu', adim: 'y4_yan.soz', guven: { kenan: +1 }, toast: 'Kenan elini omzuna koydu. Bir an bıraktı.' },
        { t: '“Söz yok. Bu evde herkes birbirine söz verdi. Bak ne oldu.”', to: 's4', set: 'soz_yok', adim: 'y4_yan.soz', guven: { kenan: -1 }, toast: 'Kenan bir şey diyecekti. Demedi.' },
        { t: 'Tapuyu cebinden çıkar, piyanonun üstüne koy: “Bunu mu istiyorsun? Söyle.”', to: 's4', if: '!kagit_haticede', set: 'tapu_piyanoda', adim: 'y4_yan.soz', toast: 'Kenan tapuya baktı. Uzanmadı.' }] },

    s4: { set: 'yali', mood: 'gece', on: ['kenan'], lines: [
      ['kenan', 'Sağ ol. Ben söyleyeceğim. Ama önce...', 'kenan_sozu'],
      [N, 'Cümlenin sonu gelmiyor. Kenan elini omzuna koyup bir an bırakıyor, sonra çekiyor.', 'kenan_sozu'],
      ['kenan', 'Peki. O zaman sen söylersin. Ben söyleyemem zaten. Hiçbir zaman söyleyemedim.', 'soz_yok'],
      [N, 'Ceketini alıp iç cebini, bir şeyin yerinde olduğundan emin olmak ister gibi yokluyor.', 'soz_yok'],
      [N, 'Kenan tapuya bakıyor ama uzanmıyor; sonra iki parmağıyla piyanonun üstünde sana doğru itiyor.', 'tapu_piyanoda'],
      ['kenan', 'Dün gece bunun yanındaki mektubu yakmanı istedim. Şimdi bunu alırsam ne olurum? Bekir mi?', 'tapu_piyanoda'],
      ['kenan', 'Biraz hava alacağım. Arabayla. Bir saat. Kapıyı kilitle. Bekir’in adamları gece gelmez ama yine de kilitle.'],
      [N, 'Konsolun üstünden arabanın anahtarını alıp holde, dedenin portresinin önünde bir an duruyor ve onun baktığı yere, kadrajın dışına bakıyor.'],
      [N, 'Kapı kapanıyor, motor çalışıyor ve farlar bahçe duvarında bir yay çizip gidiyor.'],
      [N, 'Kapıyı iki kere çevirerek kilitliyor, sonra bir daha deniyorsun; kilitli.'],
      [N, 'Salonun ışığını yakıyorsun: piyano, portre, gümüşler, uzun masa. Hepsi yerinde, hepsi bir senedin satırında. Her şeye bir rakam yapışmış gibi.'],
      [N, 'Boynundaki anahtarı avucunda tartıyorsun: iki sandık, iki kilit ve mahzendeki demir kapı. Bu evin altında başka ne var?', 'anahtar'],
      [N, 'Mutfağın ışığını yakıyorsun. Hatice’nin tezgâhı tertemiz, ekmek kutusunda dünden kalma yarım ekmek. Bu evde bu akşam kimse yemek yemedi.'],
      [N, 'Salona dönüp Bekir’in oturduğu sandalyeyi masaya itiyorsun; bir parmak dışarıda kalıyor ve bir daha itiyorsun.'],
      [N, 'Telefonunu yüzü yukarı masaya koyuyorsun. Ekran kararıyor, dokunup yakıyorsun; kararıyor, yine yakıyorsun.'],
      [N, 'Dışarıdan bir motor sesi gelince pencereye gidiyorsun. Yoldan geçen bir taksi durmuyor ve farları yalının duvarını yalayıp geçiyor.'],
      [N, 'Saat sekiz, dokuz, on ve Kenan’ın telefonu kapalı. Masada Bekir’in dokunmadığı kahve soğumuş, kenarında kahverengi bir halka kalmış.'],
      [N, 'Hatice hastaneden alçak sesle arıyor: “Kenan Bey buraya uğradı. Dokuzda. Hanımımın elini öptü. Hiç öpmezdi. Sonra gitti. Bir şey demedi.”', 'hatice>=3'],
      [N, 'Hatice’yi arıyorsun, açmıyor; bir daha arıyorsun ve hastanenin bankosu açıyor: “Hatice Hanım hastanın yanında. Telefonunu kapattı.”', 'hatice<3'],
      [N, 'Selim’den bir mesaj geliyor: “Neredesin? Kenan’la ilgili bir şey duydum. Arayabilir misin?”', 'selim'],
      [N, 'Saat on bir. Salonun ışığını ne zaman söndürdüğünü hatırlamıyorsun. Piyanonun kapağında, tozun içinde Kenan’ın elinin izi var; ne yapıyorsun?']],
      ipucu: 'Bu gece bir haber gelecek. Şimdi kime uzandığın, o haberi kiminle karşılayacağını belirler.',
      choices: [
        { t: 'Hastaneyi ara, Hatice’yi buldur: “Kenan sana bir şey söyledi mi?”', to: 's5', set: 'gece_hatice', adim: 'y4_yan.gece', guven: { hatice: +1 }, toast: 'Hatice telefona geldi. Fısıldıyordu.' },
        { t: 'Selim’i ara: “Ne duydun?”', to: 's5', if: 'selim', set: 'gece_selim', adim: 'y4_yan.gece', guven: { selim: +1 }, toast: 'Selim ilk çalışta açtı.' },
        { t: 'Kenan’ın odasına çık. Çekmecelerini aç.', to: 's5', set: 'kenan_cekmece', adim: 'y4_yan.gece', guven: { kenan: -1 }, toast: 'Kenan’ın çekmecesi kilitli değildi.' }] },

    s5: { set: 'yali', mood: 'gece', on: [], son: true, lines: [
      [N, 'Hatice babaannenin odasından fısıldıyor: “Bir şey demedi {kh}. Sadece Hanımımın yastığını düzeltti. Kenan Bey hiç yastık düzeltmezdi.”', 'gece_hatice'],
      [N, '“Burada biri durmalı” diyor Hatice telefonda. “Ben duruyorum. Sen Kenan Bey’i bul.”', 'gece_hatice'],
      [N, 'Selim arabada, arkada sinyal tıkırtısı. “Bir arkadaşım akşam Kenan’ın arabasını Sarıyer yolunda görmüş. Tek başınaymış. Belki bir şey değildir. Geliyorum.”', 'gece_selim'],
      [N, 'Kenan’ın yatağı bozulmamış. Çekmecede lastikle bağlı bir deste Sarıyer sahil otoparkı fişi. Her biri bir gece; giriş ikiyi geçiyor, çıkış sabaha karşı. Üç ay, hemen her gece.', 'kenan_cekmece'],
      [N, 'Destenin altında bir fotoğraf: iskelede iki çocuk, büyüğü küçüğün elini suya düşmesin diye tutuyor. Arkasında babaannenin yazısı: “Kenan ve {ad}. Bırakma.”', 'kenan_cekmece'],
      [N, 'Telefonun tanımadığın bir numarayla çalıyor.'],
      [N, '“Sarıyer Karakolu’ndan arıyorum. Kenan Karahanlı’nın yakını mısınız?”'],
      [N, '“Aracı Sarıyer sahilinde bulundu. Sürücü kapısı açık. Anahtar kontakta. Telefonu ve cüzdanı ön koltukta. Kendisi yok.”'],
      [N, '“Bir balıkçı görmüş. Saat on gibi. Farları yanıyormuş. Gece yarısı hâlâ yanıyormuş, o yüzden haber verdi. Ekip bakıyor, sahil güvenliğe de bildirdik.”'],
      [N, 'Memur son görüldüğü saati, üstünde ne olduğunu, derdi olup olmadığını soruyor. Sesin sana başkasının sesi gibi geliyor. Derdi var mıydı? Hangisini söyleyeceksin?'],
      [N, 'Sarıyer. Kenan sabah gece sahilde, arabada oturduğunu ve telefonu kapattığını söylemişti; biri onu aramasın diye değil.'],
      [N, '“Arabada bir defter var mı? Kahverengi, eski, kapağında 1984.” Memur susuyor: “Hayır. Başka bir şey yok.”', 'defter_kenanda'],
      [N, 'Tapu hâlâ piyanonun üstünde, Kenan’ın sana doğru ittiği yerde duruyor; almayı unutmuşsun.', 'tapu_piyanoda'],
      [N, 'Mutfağın penceresinden halatları gevşek iskele ve siyah su görünüyor; Kenan’ın sekiz yaşında atladığı yer.'],
      [N, 'Elin farkında olmadan pencerenin mandalına gidiyor ama açmıyorsun; camın soğuğu avucuna geçiyor.'],
      [N, 'Bekir bir hafta demişti ve haftanın ilk gecesi bitmeden Kenan yok.', 'bekir_sure'],
      [N, 'Bekir “yarın akşam” demişti: “Nerede olacağınızı ben bilirim.”', 'kenan_yalniz'],
      [N, 'Bekir yarın akşam gelecek ve “Kenan Bey de olsun” demişti. O masada yarın akşam kaç kişi oturacak?', 'borc_sende'],
      [N, 'Kenan’a söz vermiştin: onun borcu, onun ağzından. O ağız şimdi nerede?', 'kenan_sozu'],
      [N, '“Söz yok” demiştin, Kenan da “o zaman sen söylersin” demişti. Şimdi kime, neyi söyleyeceksin?', 'soz_yok'],
      [N, '“Kenan’ın arabası Sarıyer sahilinde” diye kendi sesini duymak için tekrarlıyorsun. Memur “evet” diyor, sonra bir şey daha ekliyor.'],
      [N, 'Kumda iki kişinin ayak izi var: biri yola çıkıyor, öbürü suyun kenarında bitiyor.']],
      gelecek: 'Gelecek bölümde: Avukat Perihan Sayar icra dosyasını açıyor ve tapu kaydında tanıdık bir imza var.' }
  }
};
