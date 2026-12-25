import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 6: "Kırk Bir Hayalet"
// Mekânlar: kuzguncuk/safak (bakkalın arkası), apartman (kapı kapı), sokak (Üsküdar mezarlığı yolu), kafe (kahvehane), resmi_daire (seçim kurulu), kuzguncuk/gece, kuzguncuk_oda/gece.
// KARAKTERLER: tahsin, semih, aysen, cevdet, nuran, hayriye.
// Okunan: aysen_sabir / aysen_israr, baba_bilsin, intikam_var.
// Bu bölümün bayrakları:
//   itiraz_resmi / itiraz_basin         hayalet seçmenler (resmi: delil hayalet)
//   teklif_red / teklif_dusun           Cevdet'in gece teklifi

export const cast = {};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev s6_hayalet. f4 süreli karar (varsayılan teklif_dusun).
  //   f1f -> g6sira (sıra): duvarın dibinde baban itiraz için kapıları sırayla yazdırıyor -> g6_dilekce_sira / g6_dilekce_karisik (f3’te ve f3b’de) -> f1b
  //   f3 bölündü -> g6kanit (kanıt): Ayşen Hanım “ne var elinizde?” diyor; hayalet listesi ya da Hakan’ın videosu doğru, babanın defteri
  //     kişisel not -> g6_aysen_ikna / g6_aysen_kusku (f3x’te iskelede) -> f3r
  start: 'g6soguk',
  onceki: [
    ['Bülbül’ün tasmasından gece görüntüsü: bostanda iki adam, bir ölçüm aleti, bir tespih.'],
    ['Murat Bey’in masasındaki planın fotoğrafını çektin. Kaşe yeri boş.', 'plan_foto'],
    ['Deniz planı gördü. Neon tabelasının fişini çekti.', 'g5_deniz_gordu'],
    ['Bostanda bir kazık konuştu: “aplikasyon, kaşe bekleniyor.”', 'g5_kazik_etiket'],
    ['Gece babana her şeyi anlattın. Maketi, kazıkları, palmiyeyi.', 'baba_bilsin'],
    ['Babana domates diktiğinizi söyledin. Yattın.', 'baba_bilmesin']],
  gorevler: [
    { id: 's6_hayalet', ad: 'Kırk bir hayalet', alt: 'Bakkalın üstünde kırk bir seçmen. Bir postacı hepsinin mektubunu taşımış.',
      adimlar: [{ id: 'selcuk', ad: 'Depodaki tek gerçek kişiyle konuş' }, { id: 'dilekce', ad: 'Kapıları dilekçeye sırayla yaz' }, { id: 'itiraz', ad: 'Resmi itiraz et' },
        { id: 'aysen', ad: 'Ayşen Hanım’a delili göster' }, { id: 'teklif', ad: 'Cevdet’in gece teklifini geri çevir' }], gerek: 3,
      odul: { set: 's6_hayalet', guven: { oy: +1 }, not: 'Antalya’dan bir kartpostal geldi. Hakan yazmış, yine yamuk: “Silindim amca. Antalyalı gibi.”' } }],
  nodes: {
    g6soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Bir kapı açılıyor. Bir arsa. Adresin yerinde bir kedi.'],
      [N, 'Bir kangal ön patilerini emekli bir postacının omzuna koyuyor. Bıyık ıslak.'],
      [N, 'Bir telefonda plajda bir adam dalış maskesi takıyor: “Hayalet seçmen konuşuyor.”'],
      [N, 'Bu hayaletlerden önce bir bakkalın arkasındaki merdivende bir kapı vurulacak. Şafak. Kuzguncuk.']],
      next: 'f0' },

    f0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 6 · Kırk Bir Hayalet', on: ['tahsin', 'semih'], lines: [
      [N, 'Sabah altı. Bakkalın arkası. Bir demir merdiven, bir kapı. Üst kat. Penceresi karton kaplı.'],
      [N, 'Semih liste elinde. Kırk bir isim. Baban defteri elinde. Otuz sekiz yıl.'],
      ['tahsin', 'Oku.'],
      ['semih', 'Bir. Halil Sarıkaya.'],
      ['tahsin', 'Halil. 2011’de öldü. Cenazesine gittim. Mektuplarını kızı alıyordu.'],
      ['semih', 'İki. Nebahat Sarıkaya.'],
      ['tahsin', 'Halil’in karısı. Almanya’da. Duisburg. Her yılbaşı kart atar. Kartı ben getirirdim.'],
      ['semih', 'Üç. Sultan Sarıkaya.'],
      [N, 'Baban duruyor. Düşünüyor. Sonra gülüyor. Kahkaha.'],
      ['tahsin', 'Sultan Halil’in kedisiydi. Ölünce bakkala geçti. Cevdet besledi. Kedi seçmen olmuş!'],
      ['semih', 'Dört. Ahmet Sarıkaya.'],
      ['tahsin', 'Kanada. Toronto. Kar fotoğrafı yollardı annesine. Annesi karı görmeden öldü, fotoğraflarını gördü.'],
      ['semih', 'Beş. Yusuf Sarıkaya. Altı. İbrahim Sarıkaya. Yedi. Hatice...'],
      [N, 'Baban elini kaldırıyor. Semih susuyor. Baban defteri kapatıyor. Gerek yok. Hepsini ezbere biliyor. Kırk bir kapı, kırk bir hikâye. Biri kedi.']],
      next: 'f0b' },

    f0b: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'semih'], lines: [
      [N, 'Demir merdiven gıcırdıyor. Üst kattaki kapı açılıyor. İçeriden biri çıkıyor. Esniyor. Kapüşonlu. Elinde bir diş fırçası. Selçuk. Cevdet’in yeğeni.'],
      [N, 'Selçuk sizi görüyor. Diş fırçası ağzında kalıyor. Arkasındaki oda görünüyor. Bir portatif yatak, bir ocak, bir duvar dolusu bakkal kolisi. Bir de bir ayna. Kırık.'],
      ['semih', 'Kırk bir kişi burada mı yaşıyor?'],
      [N, 'Selçuk diş fırçasını ağzından çıkarıyor. Köpükler yanağında. “Kırk bir kişi değil” diyor. “Bir kişi. Ben. Babam evden attı. Amcam buraya koydu. Kira yok. Karşılığında koli taşıyorum.”'],
      [N, 'Baban Selçuk’a bakıyor. Uzun. Postacı bakışı değil bu. Başka bir bakış. Selçuk’un ayakkabılarına bakıyor. Bağcıkları yok.'],
      ['tahsin', 'Sen Gülten’in oğlusun. Sana doğum günü kartı getirmiştim. Yedi yaşındaydın. Kartın içinde para vardı, sen parayı değil kartı sevmiştin.'],
      [N, 'Selçuk bir şey diyemiyor. Köpüğü siliyor. Merdivenin başında, diş fırçası elinde, bir afiş yırtan çocuk değil şimdi.']],
      ipucu: 'Afiş gecesinin kapüşonlusu şimdi bir diş fırçasıyla karşında. Konuşursan bir kapı açılır; bırakırsan bir çocuk rahat nefes alır.',
      choices: [
        { t: '“Selçuk, bir çay içelim. Sadece konuşalım.”', to: 'f0c', set: 'selcuk_konus', adim: 's6_hayalet.selcuk', guven: { baba: +1 } },
        { t: '“Kusura bakma, uyandırdık.” Merdivenden in.', to: 'f0c', set: 'selcuk_birak', guven: { oy: +1 } }] },

    f0c: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin', 'semih'], lines: [
      [N, 'Selçuk bir an duruyor. Sonra içeri giriyor. Bir çaydanlık çıkarıyor. Üç bardak. Biri çatlak. Çatlağı kendine alıyor.', 'selcuk_konus'],
      [N, 'Selçuk listeye bakıyor. “Ben bilmiyordum bunu” diyor. “Amcam bir kere ‘Bu adresler silinecek’ dedi. Telefonla biri ‘Dokunma’ dedi. Ben duydum. ‘Bey’ diyordu amcam ona. ‘Bey, peki Bey.’”', 'selcuk_konus'],
      [N, 'Selçuk afiş gecesini anlatmıyor. Siz de sormuyorsunuz. Bardağı yıkarken bir şey söylüyor arkasını dönmeden: “Kusura bakmayın.” Duyulacak kadar.', 'selcuk_konus'],
      [N, 'Merdivenden iniyorsunuz. Arkada kapı kapanmıyor. Selçuk kapıda duruyor, diş fırçasıyla. Sonra kapıyı yavaşça, sessizce kapatıyor. Teşekkür gibi.', 'selcuk_birak'],
      [N, 'Semih listeye bir not düşüyor: “Bir: Selçuk. Gerçek. Yaşıyor.” Sonra siliyor. “O kayıtlı değil” diyor. “Burada yaşayan tek kişi listede yok.”']],
      next: 'f1' },

    f1: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      [N, 'Kırk bir isim. Baban hepsini biliyor. Kapı kapı dolaşıyorsunuz. Mahallenin her ucu.'],
      [N, 'Bir apartman. Üçüncü kat. Bir teyze kapıyı açıyor. “Oğlum Hakan mı? Hakan on yıldır Antalya’da. Seçmen mi? Burada mı? Bakkalda mı?” Teyze telefonu kapıyor, Hakan’ı arıyor.'],
      [N, 'Bir başka kapı. Bir delikanlı. “Benim adım Kemal ama ben Kemal değilim, ben Mert. Kemal dedem. 2015’te öldü.”'],
      [N, 'Bir başka kapı. Hiç kapı yok. Bir arsa. Bir kedi. Adresin yerinde bir kedi. Semih kediye bakıyor. “Bu da mı seçmen?”'],
      [N, 'Öğlene kadar on dokuz kapı. On dokuz hayalet. Yedi ölü. Dokuz yurt dışında. İki taşınmış. Bir kedi.'],
      [N, 'Baban bir duvarın dibine oturuyor. Defterini açıyor. Her ismin yanına bir işaret koyuyor. Kırmızı kalem. Otuz sekiz yılda kırmızı kalemi hiç kullanmamış. İade edilen mektuplar için almıştı.']],
      next: 'f1c' },

    f1c: { set: 'apartman', on: ['tahsin', 'semih'], tepki: [{ satir: 5, secenekler: [{ t: 'Paşa seni sevdi baba!', y: 1, ifade: 'kahkaha', cevap: 'Otuz sekiz yıl köfte verdim ona.' }, { t: '(geri çekil)', y: 0 }, { t: 'Köpek ısırır baba!', y: -1, ifade: 'endiseli', cevap: 'Paşa ısırmaz. Sadece öper.' }] }], lines: [
      [N, 'Bir başka kapı. Bahçeli. Kapının önünde bir köpek. Kocaman. Kangal. Dişleri görünüyor. Semih iki adım geri çekiliyor. Sonra üç.'],
      [N, 'Baban duruyor. Defterine bakmıyor bile. “Paşa” diyor. Alçak sesle. Köpek kulaklarını kaldırıyor. Dişler kayboluyor.'],
      [N, 'Baban cebinden bir şey çıkarıyor. Kâğıda sarılı. Bir köfte. Sabahtan cebine koymuş. Bu kapıya geleceğini biliyormuş.'],
      [N, 'Paşa köfteyi alıyor. Sonra ayağa kalkıyor. Ön patilerini babanın omzuna koyuyor. Boyu babandan uzun. Babanın yüzünü yalıyor. Bıyık ıslak.'],
      [N, 'Kapıyı bir adam açıyor. Atlet, terlik, şaşkınlık. “Paşa kimseyi sevmez” diyor. “Bir tek postacıyı severdi.” Babana bakıyor. “Siz misiniz?”'],
      ['tahsin', 'Benim. Babanız Rüştü Bey. Listede. Rüştü Bey hâlâ burada mı?'],
      [N, 'Adam başını iki yana sallıyor. “Babam Bodrum’da” diyor. “On iki yıldır. Balık tutuyor. Seçmen mi? Burada mı? Bakkalda mı?” Adam terliklerini çıkarıyor, ayakkabılarını giyiyor. “Cevdet’le bir konuşacağım.”'],
      [N, 'Semih köpeğe yaklaşmaya çalışıyor. Paşa ona bakıyor. Hırlamıyor ama dişlerini hatırlatıyor. Semih yine üç adım geri.']],
      next: 'f1f' },

    f1f: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      [N, 'Merdivende bir ses. Üçüncü kattaki teyze. Telefonu havada. Görüntülü arama. Ekranda bir adam, güneş gözlüklü, arkasında bir plaj.'],
      [N, 'Teyze telefonu babanın yüzüne tutuyor. “Hakan, bu Tahsin amca. Postacı. Seni o buldu. Bakkalda kayıtlıymışsın!”'],
      [N, 'Hakan gözlüğünü çıkarıyor. “Tahsin amca? Ben bakkalda mı yaşıyorum? Antalya’da dalış hocasıyım. On yıldır. Bir kere bile Kuzguncuk’ta oy vermedim.”'],
      [N, 'Baban ekrana eğiliyor. Ekran babanın yalnızca burnunu gösteriyor. “Hakan” diyor burnuyla. “Yazıların hâlâ yamuk mu? Kartpostalda adresi yamuk yazardın.”'],
      [N, 'Hakan kahkahayı basıyor. Plajda biri dönüp bakıyor. “Hâlâ yamuk” diyor. “Amca, ben bir dilekçe yazayım mı? Silinmek istiyorum. Ölü gibi değil, Antalyalı gibi.”'],
      [N, 'Semih ekrana yaklaşıyor. “Abi, bunu çekebilir miyim?” Hakan gözlüğünü takıyor. Poz veriyor. Bir dalış maskesi kafasına geçiriyor. “Hayalet seçmen konuşuyor” diyor. Ses maskede boğuk.']],
      next: 'g6sira' },

    // Mini oyun (sıra): itiraz için kapıları sırala.
    g6sira: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      ['tahsin', 'Kurul kâğıt ister. Kâğıt da sıra ister. Hangi kapı önce, hangisi sonra. Sen yaz, benim elim titriyor.'],
      ['semih', 'Ben de videoyu aynı sırayla keserim. İki iş birden.'],
      [N, 'Baban kırmızı kalemi sana uzatıyor. Otuz sekiz yılda ilk kez kullandığı kalem.']],
      ipucu: 'Sabah üçüncü kattaki teyzeyle başladınız. Arsa öğleden önceydi. Paşa’nın kapısı Bodrum’dan önce; Hakan’ın görüntülü araması en son, merdivende.',
      oyun: { tur: 'sira', soru: 'Kapıları babanın dilekçesine sırayla yaz.', hata: 3, kartlar: [
        'Üçüncü kattaki teyze: “Hakan Antalya’da.”',
        'Kemal değil Mert: dede 2015’te öldü.',
        'Adresin yerinde bir arsa ve bir kedi.',
        'Paşa köfteyi alıyor.',
        'Rüştü Bey Bodrum’da balık tutuyor.',
        'Hakan görüntülü: “Silinmek istiyorum.”'] },
      choices: [
        { t: 'Kapıları dilekçeye sırayla yazdın.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_dilekce_sira', guven: { baba: +1 }, adim: 's6_hayalet.dilekce' },
        { t: 'Dilekçede kapılar birbirine girdi.', to: 'g6sira_kotu', set: 'g6_dilekce_karisik' }] },

    g6sira_iyi: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      ['tahsin', 'Tamam. Bir dağıtım listesi gibi. Postacı listesiz yola çıkmaz.'],
      [N, 'Baban kâğıdı katlayıp defterin arasına koyuyor. Kartpostalların yanına.']],
      next: 'f1b' },

    g6sira_kotu: { set: 'apartman', on: ['tahsin', 'semih'], lines: [
      ['semih', 'Paşa Rüştü Bey’in kapısıydı abi. Bodrum ondan sonra çıktı. Köpek önce, balık sonra.'],
      ['tahsin', 'Köpek önce. Her zaman köpek önce. Otuz sekiz yılın kuralı.']],
      next: 'f1b' },
    f1b: { set: 'sokak', on: ['tahsin'], lines: [
      [N, 'Öğle. Üsküdar. Baban bir mezarlığın önünde duruyor. Listedeki yedi ölüden üçü burada. Karacaahmet’in bir köşesi.'],
      [N, 'Baban mezar taşlarını buluyor. Halil Sarıkaya. 1938–2011. Taşın üstünde bir kumru.'],
      ['tahsin', 'Halil’e son mektubunu ben getirdim. Hastanedeydi. Bir oğlundan. “Baba, geliyorum” yazıyordu. Oğlu gelmedi. Halil mektubu yastığının altında tuttu.'],
      [N, 'Baban taşın tozunu siliyor. Mendiliyle. Sonra cebinden bir kalem çıkarıyor. Defterindeki ismin yanına bir şey yazıyor. Kırmızı değil. Mavi. “Rahmet olsun.”'],
      [N, 'Mezarlığın kapısında bir simitçi. Baban iki simit alıyor. Birini sana veriyor. Birini Halil’in taşının üstüne bırakıyor. Kumruya.']],
      next: 'f1e' },

    f1e: { tel: { ad: 'Deniz', tur: 'dm' }, set: 'sokak', on: ['deniz'], lines: [
      ['deniz', 'Semih’in hikâyesini gördüm. Bir kapı, bir köpek, bir liste. Ne arıyorsunuz?'],
      [N, 'Kafenin arka kapısında planı görmüştü. Kaşe yerini. Bu sabah ilk yazan o.', 'g5_deniz_gordu'],
      [N, 'Kafede sana inanmamıştı. Bu sabah yine de ilk yazan o. Bir kapı, bir köpek ona plandan daha çok şey söylemiş.', 'g5_deniz_inanmadi'],
      [N, 'Yazıyorsun: “Kırk bir isim. Bakkalın üstünde. Yarısı ölü.”'],
      ['deniz', 'Ciddi misin? Benim üç yüz bin takipçim var. Bir saatte bütün İstanbul bilir.'],
      ['deniz', 'Ama dikkat et. Bir saatte bilen, bir saatte unutur. Kurul unutmaz. Ben olsam ikisini de düşünürdüm.'],
      [N, 'Deniz bir fotoğraf atıyor. Kendi seçmen kâğıdı. Adresi, adı. “Ben buradayım en azından” diye yazmış. “Yaşıyorum, kira ödüyorum, oy veriyorum.”'],
      ['deniz', 'Bir şey daha. Lacivert takımlı adam bu sabah yine geldi. “Seçmen listesi” diye bir şey sordu. Neden sorduğunu bilmiyorum.']],
      next: 'f2' },

    f2: { set: 'kafe', on: ['semih', 'hayriye'], lines: [
      [N, 'Kahvehane. Öğle. Semih laptopunda. Bir tablo. Kırk bir isim. Yanlarında babanın notları. Bir de yeni bir sütun: soyadlar.'],
      ['semih', 'Bak. Yirmi üçü Sarıkaya. Cevdet’in annesinin kızlık soyadı. Sivaslılar. Hepsi akraba. Hepsi bakkalın üstünde. Bir odada.'],
      [N, 'Kahvehanenin kapısında Hayriye Teyze. Bülbül kucağında. Duyuyor.'],
      ['hayriye', 'On sekiz yıl. Her seçimde Cevdet kırk oy farkla kazandı. Kırk. Ben hep “mahalle seviyor” derdim. Meğer mahalle değilmiş. Mezarlıkmış.'],
      [N, 'Kahvehane susuyor. Okey taşları masada. Kahveci Rıza Abi çay bardağını bırakıyor.'],
      [N, 'İtiraz süresi: seçimden on beş gün önce. Bugün. Saat beşe kadar. Seçim kurulu. Üsküdar. Saat bir buçuk.']],
      ipucu: 'Kırk bir hayalet ya bir kurulun masasında ya bir telefonun ekranında ortaya çıkacak. Biri yavaş ve kesin, öbürü hızlı ve gürültülü.',
      choices: [
        { t: '“Seçim kuruluna. Şimdi. Resmi itiraz.”', to: 'f3', set: 'itiraz_resmi', adim: 's6_hayalet.itiraz', delil: 'hayalet', guven: { baba: +1 } },
        { t: '“Semih, listeyi paylaş. Bütün Kuzguncuk görsün.”', to: 'f3b', set: 'itiraz_basin', guven: { oy: +2 } }] },

    f3: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Üsküdar Seçim Kurulu. Saat dört. Numaratör: 211. Ekranda: 140.'],
      [N, 'Babanın dilekçesinde kapılar sırayla: teyze, Mert, arsa, Paşa, Bodrum, Hakan. Kırmızı kalemle, senin el yazınla.', 'g6_dilekce_sira'],
      [N, 'Babanın dilekçesinde oklar var. Paşa ile Bodrum yer değiştirmiş. Semih düzeltti, kenara.', 'g6_dilekce_karisik'],
      [N, 'Ayşen Hanım masasından seni görüyor. Bir saniye. Sonra eliyle işaret ediyor. “Gelin.” Sıra beklemeden. “Kolay gelsin demiştiniz” diyor. “Unutmadım.”', 'aysen_sabir'],
      [N, 'Yetmiş bir numara bekleniyor. Saat dört kırk. Baban numaratöre bakıyor. Sonra saatine. Sonra numaratöre. Dört elli beşte kalkıyor, masaya yürüyor. Ayşen Hanım kaşlarını çatıyor. Baban listeyi masaya koyuyor. Kırmızı işaretli. Ayşen Hanım bakıyor. Uzun. Sonra kâğıdı alıyor. “Bu sırayı beklemez” diyor.', 'aysen_israr'],
      ['aysen', 'Kırk bir. Hepsi aynı adreste. Siz bunları nereden...'],
      ['tahsin', 'Otuz sekiz yıl postacıydım hanımefendi. Hepsinin mektubunu ben taşıdım. Ölenlerinkini de.']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): Ayşen Hanım delil istiyor.
    g6kanit: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      ['aysen', 'Taşımak başka, ispat başka Tahsin Bey. İtiraz için belge lazım. Elinizde ne var?'],
      [N, 'Ayşen Hanım gözlüğünü burnunun ucuna indiriyor. Mühür masada, bekliyor.']],
      ipucu: 'Bir kurul hatırayı değil belgeyi mühürler. Listenin kendisi ya da yaşayan bir hayaletin kendi sesi işe yarar.',
      oyun: { tur: 'kanit', kim: 'aysen', soru: 'Ayşen Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'liste', delil: 'hayalet', sonuc: 'dogru', tepki: 'Kırk bir isim, tek adres. Ayşen Hanım parmağını satırların üstünde gezdiriyor. Yedi ölünün yanında duruyor. Bir şey demiyor.' },
        { id: 'video', ad: 'Hakan’ın videosu', t: 'Semih çekti. Antalya, plaj, dalış maskesi: “Silinmek istiyorum.”', sonuc: 'dogru', tepki: 'Ayşen Hanım videoyu izliyor. Dalış maskesinde gülmemek için dudağını ısırıyor. “Kendi sesi” diyor. “Bu bir beyan.”' },
        { id: 'defter', ad: 'Babanın defteri', t: 'Kırmızı işaretli on dokuz isim. Otuz sekiz yıllık el yazısı.', sonuc: 'yanlis', tepki: 'Ayşen Hanım defteri saygıyla kapatıyor. “Bu bir hatıra Tahsin Bey. Kurul hatırayı mühürlemez. Ben mühürlemek isterdim ama.”' },
        { id: 'kedi', ad: 'Arsadaki kedinin fotoğrafı', t: 'Adresin yerinde oturan tek canlı. Semih çekti.', sonuc: 'komik', tepki: 'Ayşen Hanım fotoğrafa bakıyor. “Bu da mı listede?” Baban: “Adreste oturan tek seçmen.” Ayşen Hanım mührün sapına bakıyor, gülmemek için.' }],
        sonucMetni: { dogru: 'Ayşen Hanım belgeyi dosyanın en üstüne koyuyor. Mührü eline alıyor.', yanlis: 'Ayşen Hanım listeye dönüyor. “Siz bunları nereden” cümlesinin devamını bekliyor.', komik: 'Ayşen Hanım fotoğrafı geri veriyor. “Kediyi kayda alamam” diyor. “Ama unutmam.”' } },
      choices: [
        { t: 'Ayşen Hanım’a belgeyi gösterdin.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_aysen_ikna', adim: 's6_hayalet.aysen' },
        { t: 'Ayşen Hanım belge bekliyor.', to: 'g6kanit_kotu', set: 'g6_aysen_kusku' }] },

    g6kanit_iyi: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      ['aysen', 'Bu yeter. Fazlası da var.'],
      [N, 'Baban ellerini masanın kenarına koyuyor. Bir postacı teslim imzasını bekler gibi.']],
      next: 'f3r' },

    g6kanit_kotu: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      ['tahsin', 'Hepsinin mektubunu ben taşıdım. Bu da bir belge değil mi?'],
      [N, 'Ayşen Hanım bir süre babana bakıyor. Sonra listeye. Belge masada zaten. Kırk bir isim, tek adres.']],
      next: 'f3r' },

    f3r: { set: 'resmi_daire', on: ['aysen', 'tahsin'], lines: [
      [N, 'Ayşen Hanım gözlüğünü çıkarıyor. Babana bakıyor. Sonra listeye. Bir mühür. Tak. “İtiraz kayda alındı. Üç gün içinde inceleme.”'],
      [N, 'Baban mührün sesini duyunca gözlerini kapatıyor. İkinci kez bu ay.']],
      next: 'f3c' },

    f3b: { set: 'kuzguncuk', on: ['semih', 'cevdet'], lines: [
      [N, 'Semih paylaşıyor. Bir video. Kapı kapı. Ölüler, Almanya’dakiler, kedi. Başlık: “Kuzguncuk’un 41 Hayaleti 👻”'],
      [N, 'Semih videoyu senin yazdığın sırayla kesmiş. Kedi tam ortada. Hakan en sonda, maskesiyle.', 'g6_dilekce_sira'],
      [N, 'Semih videoyu kendi sırasıyla kesmiş. Köpek önce, balık sonra. Yorumlarda kimse fark etmiyor.', 'g6_dilekce_karisik'],
      [N, 'Bir saatte elli bin. İki saatte iki yüz bin. Bir haber sitesi alıyor. Akşam bir televizyon.'],
      [N, 'Bakkalın önünde kalabalık. Telefonlar. Cevdet kapıda. Kepengi yarıya indirmiş. Tespih durmuş.'],
      ['cevdet', 'Bu bir karalama kampanyası! Listeyi ben yapmadım! Nüfus müdürlüğü yaptı!'],
      [N, 'Biri bağırıyor: “Kedin de mi nüfus müdürlüğünden?” Kahkaha. Cevdet kepengi tamamen indiriyor.'],
      [N, 'Ama resmi bir itiraz yok. Süre saat beşte doldu. Liste aynen kalıyor. Kırk bir hayalet, viral ama sandıkta.']],
      next: 'f3d' },

    f3c: { set: 'resmi_daire', mood: 'gergin', on: ['aysen', 'tahsin'], lines: [
      [N, 'Kurulun koridoru. Çıkıyorsunuz. Bankta biri oturuyor. Lacivert takım. Parlak ayakkabı. Kablosuz kulaklık. Telefonda.'],
      [N, 'Adam seni görüyor. Babanı görüyor. Babanın elindeki itiraz makbuzunu görüyor. Telefona bir şey söylüyor. Çok alçak sesle. Bir kelime duyuluyor: “Mühür.”'],
      [N, 'Ayşen Hanım odasının kapısında. Adamı da görüyor. Gözlüğünün üstünden bakıyor. Sonra sesini yükseltmeden söylüyor: “Beyefendi, numaranız yok. Koridor numaralı insanlar içindir.”'],
      [N, 'Adam kalkıyor. Gülümsüyor. Gidiyor. Ayşen Hanım arkasından bakıyor. Sonra babana dönüyor. “Bu itiraz bende” diyor. “Kimseye vermem. Kanun bende.”'],
      [N, 'Baban başını eğiyor. Hafifçe. Bir postacı selamı. Ayşen Hanım kapıyı kapatıyor. Kapının arkasından bir mühür sesi daha. Belki başka bir dosya. Belki değil.']],
      next: 'f3x' },

    f3x: { set: 'iskele', on: ['tahsin'], tepki: [{ satir: 2, secenekler: [{ t: 'Afiyet olsun baba!', y: 1, ifade: 'gulumse', cevap: 'Sağ ol. Bu zafer balığı.' }, { t: '(limon sık)', y: 0 }, { t: 'Tansiyonun baba!', y: -1, cevap: 'Bir balık bir şey yapmaz.' }] }], lines: [
      [N, 'Üsküdar iskelesi. Akşamüstü. Balık-ekmek teknesi sallanıyor. Baban iki tane söylüyor. Bol soğan.'],
      [N, 'Bir bank. Baban balığı ısırıyor. Ekmek dağılıyor. Bıyığına soğan.'],
      ['tahsin', 'Mühür. Duydun mu sesini? İkinci kez bu ay. Postacıyken her gün mühür sesi duyardım. Hiç böyle gelmemişti.'],
      [N, 'Bir martı bankın arkasında bekliyor. Baban ekmeğin ucunu atıyor. Martı yakalıyor. Bir başka martı geliyor. Baban bir parça daha.'],
      [N, 'Baban balığını bitiriyor. Sonra bir şey yapıyor, hiç yapmadığı bir şey. Telefonunu çıkarıyor. Semih’in hesabına bakıyor. Kendi videosuna. Yorumları okuyor. Yavaşça. Gözlüğünü takarak.'],
      [N, '“Kırk bir hayalet, bir postacı. Film gibi.” “Tahsin amcaya oy yoksa ben de yokum.” “Benim dedem de postacıydı.”'],
      ['tahsin', 'Bunlar kim? Tanımıyorum. Beni tanıyorlar mı?'],
      [N, 'Kurulda Ayşen Hanım Hakan’ın videosunu da listeyi de dosyanın en üstüne koymuştu. Baban bunu yorumlardan daha çok hatırlıyor.', 'g6_aysen_ikna'],
      [N, 'Kurulda Ayşen Hanım belge istemişti. Baban mektup taşıdığını söylemişti. Şimdi denize bakıp bunun belge olup olmadığını düşünüyor.', 'g6_aysen_kusku'],
      [N, 'Telefonu cebine koyuyor. Denize bakıyor. Bir vapur geçiyor. Baban el sallıyor. Vapurdan biri el sallıyor. Tanımıyorlar birbirlerini. Sallıyorlar.']],
      next: 'f4' },

    f3d: { set: 'kuzguncuk', on: ['nuran', 'tahsin', 'semih'], tepki: [{ satir: 4, secenekler: [{ t: 'Annem yıldız!', y: 1, ifade: 'kahkaha', cevap: 'Tarifi vermem ama!' }, { t: '(kameraya el salla)', y: 0 }, { t: 'Konu gözleme değil!', y: -1, ifade: 'kizgin', cevap: 'Her konu gözlemeye çıkar.' }] }], lines: [
      [N, 'Akşamüstü. Bir televizyon aracı sokağa giremiyor. Dar. Muhabir yürüyerek geliyor. Topuklu. Merdivenli sokakta topuklu. Her basamakta bir tereddüt.'],
      [N, 'Muhabir mikrofonu babana uzatıyor. “Tahsin Bey, kırk bir hayalet seçmen. Ne diyorsunuz?” Baban kameraya bakıyor. Kamera ona bakıyor. Baban dondu.'],
      [N, 'Otuz saniye. Baban hiçbir şey demiyor. Bıyığı kıpırdıyor. Muhabir bekliyor. Kameraman bekliyor. Mahalle pencerelerde bekliyor.'],
      [N, 'Annen kapıdan çıkıyor. Elinde bir tepsi. Muhabirin elinden mikrofonu alıp yerine bir gözleme koyuyor. Muhabir şaşkın. Isırıyor. Gözleri kapanıyor.'],
      ['nuran', 'Hayaletler gözleme yemez kızım. Bu mahallede gözleme yiyen kim varsa, oyu odur.'],
      [N, 'Akşam haberinde baban yok. Annen var. Gözleme tepsisiyle. Altyazı: “Kuzguncuk’ta seçim gerginliği: Teyze muhabire gözleme yedirdi.”'],
      [N, 'Semih haberi izliyor. Başını tutuyor. “Hayalet seçmenler gözlemeye yenildi” diyor. Ama izlenme rekor.']],
      next: 'f4' },

    f4: { sure: 10, set: 'kuzguncuk', mood: 'gece', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Gece. Yokuş. Baban ekmek almaya çıkmış. Sen yanında. Fırının önünde bir gölge. Cevdet. Tek başına. Tespihsiz.'],
      ['cevdet', 'Tahsin. Bir dakika. İki eski komşu.'],
      [N, 'Cevdet fırının duvarına yaslanıyor. Yorgun. On sekiz yılın yorgunluğu.'],
      ['cevdet', 'O isimler... annemin akrabaları. Sivas’tan geldiklerinde ilk benim üstümde kaldılar. Sonra gittiler, öldüler, ben silmedim. Silemedim. Annemin akrabaları.'],
      ['cevdet', 'Bir teklif. Çekil. Seçimden sonra seni aza yaparım. İhtiyar heyeti. Maaşı var. Az ama var. Emekli maaşına ek. Nuran da sevinir.'],
      [N, 'Baban ekmeği tutuyor. Sıcak. Buharı soğuk havada yükseliyor. Sana bakıyor.']],
      ipucu: 'Cevdet bir yorgunluk ve bir teklif. Babana ne söyleyeceğini sen söyleyemezsin. Ama gözünle söylersin.',
      choices: [
        { t: 'Babana bak, başını iki yana salla.', to: 'f4b', set: 'teklif_red', adim: 's6_hayalet.teklif', guven: { baba: +1, oy: +1 } },
        { t: 'Babana bak. “Düşünürüz” de. Zaman kazan.', to: 'f4b', set: 'teklif_dusun', varsayilan: true }] },

    f4b: { set: 'kuzguncuk', mood: 'gece', on: ['cevdet', 'tahsin'], lines: [
      ['tahsin', 'Cevdet. Aza olmam. Otuz sekiz yıl postacıydım, aza olmak için değil. Ekmeğim sıcak. Gidiyorum.', 'teklif_red'],
      [N, 'Cevdet başını sallıyor. Bir şey diyecek. Demiyor. Fırının ışığı yüzünde. Sonra tespihini cebinden çıkarıyor. Sallamıyor. Tutuyor.', 'teklif_red'],
      ['tahsin', 'Düşünürüz Cevdet. İyi geceler.', 'teklif_dusun'],
      [N, 'Cevdet gülümsüyor. Tespihini çıkarıyor. Şıkır şıkır. “Düşünün” diyor. “Murat Bey de düşünsün diyor. Hepimiz düşünelim.” Gidiyor. Murat Bey. Adını ilk defa senin önünde söyledi.', 'teklif_dusun'],
      [N, 'Fırının camında Hamdi. Hamuru bırakmış, izliyor. Cevdet gidince kapıyı aralıyor. “Tahsin abi” diyor. “Bir şey söyleyeyim mi?”'],
      [N, 'Hamdi sesini alçaltıyor. “Cevdet bu sabah üç ekmek veresiye yazdırdı. Bana. On sekiz yılda ilk defa kendi borçlandı. Kasası boş diyorlar. Seçime kadar bir şeyler bekliyormuş.”'],
      [N, 'Eve yürüyorsunuz. Baban ekmeği koltuğunun altına sıkıştırmış. Sıcaklığından.']],
      next: 'f4d' },

    f4d: { set: 'sokak', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Yokuşun dibi. Sokak lambası bozuk. Bir gölge peşinizde. Baban duruyor. Gölge de duruyor.'],
      [N, 'Gölge yaklaşıyor. Kapüşon. Selçuk. Elinde bir poşet. İçinde bir paket bisküvi ve bir defter. Bakkal defteri değil. Küçük, spiralli.', 'selcuk_konus'],
      [N, 'Selçuk defteri babana uzatıyor. “Amcam telefonda konuştuklarını buraya yazdırır bana” diyor. “Saatleri. Kim aradı. Unutmasın diye. Kırk sekiz yazıyor bir yerde. Kırk sekiz ne bilmiyorum.”', 'selcuk_konus'],
      [N, 'Baban defteri almıyor. Elini kaldırıyor. “Bu senin amcanın” diyor. “Bir postacı başkasının defterini taşımaz. Sakla. Lazım olursa sen getir. Kendi elinle.” Selçuk defteri cebine koyuyor. Gidiyor. Yavaş.', 'selcuk_konus'],
      [N, 'Gölge yaklaşıyor. Bir kedi. Sultan. Listedeki kedi. Şimdi yaşlı, tombul, bakkalın kedisi. Babanın bacağına sürtünüyor.', 'selcuk_birak'],
      [N, 'Baban eğiliyor. Kediyi okşuyor. “Seçmen hanım” diyor. “Oyunu kime vereceksin?” Kedi miyavlıyor. Bir kere. Baban “Kayda geçti” diyor.', 'selcuk_birak'],
      [N, 'Ekmek hâlâ sıcak. Baban koltuğunun altından çıkarıp bir ucunu koparıyor. Sana veriyor. Yokuşu çıkıyorsunuz. Yavaş.']],
      next: 'f4c' },

    f4c: { set: 'kafe', mood: 'gece', on: ['semih', 'hayriye'], lines: [
      [N, 'Eve dönmeden kahvehane. Saat on. Kepenk yarıda. İçeride Semih ve Hayriye Teyze. Bir masada. Tavla. Hayriye Teyze kazanıyor. Semih telefonuna bakıyor, zar atmayı unutuyor.'],
      ['hayriye', 'Bu çocuk zar atmayı bilmiyor. Telefon atmayı biliyor.'],
      [N, 'Semih telefonu çeviriyor. Hayalet seçmenler videosu. Ya da kurulun mühürlü itirazının fotoğrafı. Yorumlar. Biri Duisburg’dan: “Ben Nebahat Sarıkaya. Hâlâ seçmen miyim? Ben Almanya vatandaşıyım otuz yıldır.”'],
      [N, 'Hayriye Teyze gözlüğünü takıyor. Okuyor. Gülüyor. “Nebahat’ı bilirim” diyor. “Halil’in karısı. Kocası ölünce Almanya’ya gitti. Her yılbaşı bana da kart atar. Tahsin getirirdi.”'],
      [N, 'Kahveci Rıza Abi tezgâhın arkasından üç çay koyuyor. Kendine de. Oturuyor. Bir şey söylemiyor. Sonra söylüyor: “Kırk yıldır Cevdet’e oy verdim. Kahvehanenin ruhsatını o hallederdi. Bu sefer düşüneceğim.”'],
      [N, 'Hayriye Teyze zarları atıyor. Dü-şeş. Semih’in bütün taşları kırılıyor. Semih telefonunu bırakıyor. İlk defa oyuna bakıyor. “Bir daha” diyor.']],
      next: 'f4e' },

    f4e: { set: 'kuzguncuk_oda', mood: 'gece', on: ['semih'], lines: [
      [N, 'Odan. Laptop. Excel. Sütun: Oy tahmini. Semih bir sütun ekliyor yanına. Kırmızı. Başlığı: “Hayalet.”'],
      [N, 'Semih rakamları giriyor. Son seçimde Cevdet kırk iki oy farkla kazanmış. Kırk bir hayalet. Bir de kedi. Kırk iki.'],
      ['semih', 'Hayaletler olmasa Cevdet abi her seçimde berabere kalıyormuş. Kırk bir ölü, bir kedi. On sekiz yıl.'],
      [N, 'Excel’in köşesinde bir grafik. Semih çizmiş. Üç çizgi. Turuncu Deniz, mor baban, gri Cevdet. Gri çizgi hayaletlerle yukarıda, hayaletsiz aşağıda.'],
      [N, 'Semih laptopu kapatıyor. Pencereye yürüyor. Çıkmadan dönüyor. “Bu bir dizi olsa” diyor, “burada müzik girerdi.” Pencereden atlıyor. Bir saksı düşüyor. Müzik yok. Saksı var.']],
      next: 'f5' },

    f5: { set: 'kuzguncuk_oda', mood: 'gece', on: ['nuran', 'tahsin'], son: true, lines: [
      [N, 'Mutfak. Masada o zarf. Tapu Müdürlüğü. Annen elinde. Işığa tutuyor.'],
      ['nuran', 'Tahsin. Aç şunu. Üç yıldır bu zarf bu evde. Ne var içinde, bilelim.'],
      ['tahsin', 'Açmam. Postacı zarf açmaz. Suç bu. Kanun.'],
      ['nuran', 'Kırk bir ölü seçmen de suç. Kanun.'],
      [N, 'Baban zarfı annenin elinden alıyor. Defterin arasına koyuyor. Lastiği takıyor. İki kere. Üç kere.'],
      [N, 'Annen önlüğünü çıkarıyor. Katlıyor. Masaya bırakıyor. “Ben yatıyorum” diyor. Saat dokuz. Annen dokuzda hiç yatmaz.'],
      [N, 'Baban mutfakta yalnız. Defter önünde. Lastikli. Sana bakıyor. “Kanun kanundur” diyor. “Ama annen haklı galiba. Ben otuz sekiz yıl başkalarının sırlarını taşıdım. Bir kere bile birinin sırrını açmadım. Şimdi açarsam ne olurum?”'],
      [N, 'Telefonun titriyor. Deniz: “Cumartesi vapurda miting yapıyorum. Kiraladım. Bir fikrim var. Sen de gel. Baban da. İkimiz Cevdet’e karşı tek başımıza kaybederiz.”']],
      gelecek: 'Vapurda miting: Deniz’in kiraladığı bir şehir hatları vapuru, bir ittifak teklifi, güvertede baklavayla dolaşan bir müteahhit ve bir zarfın içinden çıkan bir isim.' }
  }
};
