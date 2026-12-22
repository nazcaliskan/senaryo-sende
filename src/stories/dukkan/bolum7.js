import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 7: "Emekli Tostu Günü"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: hastane (ameliyat sabahı, gece), sokak (dükkân önü, festival), kafe (dükkân içi).
// KARAKTERLER: riza, anne, tuncay, sevgul, emre, melis, kerem, cansu.
// Okunan önceki bayraklar: plan_hisse / plan_kredi / plan_cansu, yardim_kabul / yardim_red / yardim_ode, ozan_koz / ozan_polis / ozan_af,
//   fenomen_mutfak / fenomen_red, kasar_ortak, makine_tuncay, kerem_yardim, kerem_gec, melis_git, emre_yok.
// Akış: hastane/safak → sokak/safak (yürüyüş, Emre) → sokak (kavanoz, hazırlık, festival) → sokak (Sevgül Teyze yayında, panodaki yabancı)
//   → kafe (Cansu) → sokak/gece (ortak masa) → sokak/gece (dolmuş, tost) → hastane/gece.
// Bu bölümün bayrakları:
//   soz_dukkan / soz_yaninda / soz_saka            ameliyat öncesi Rıza'ya
//   kavanoz_ortak / kavanoz_borc / kavanoz_red     Tuncay'ın kavanozu
//   festival_bedava / festival_gonul / festival_yaris   festivalin biçimi
//   cansu_dinle / cansu_red / cansu_karsi          Cansu'nun yüzde kırk dokuz teklifi
//   koridor_melis / koridor_kerem / koridor_yalniz  gece hastane koridorunda

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'hastane', mood: 'safak', bolum: 'Bölüm 7 · Emekli Tostu Günü', on: ['riza', 'anne'], lines: [
      [N, 'Sabah yedi. Rıza Dayı bir sedyede, ameliyathanenin kapısının önünde. Önlüğü mavi, başlığı mavi, bıyığı her zamanki gibi beyaz ve gür. Hemşire bıyığı kesmek istemiş. Rıza Dayı “bıyık giderse ben de giderim” demiş. Bıyık kalmış.'],
      [N, 'Annen sedyenin yanında. Elini tutuyor. Bileziği kolunda değil artık. Bir hisse olarak bir kâğıdın üstünde. Bileği çıplak. Rıza Dayı bunu fark ediyor.', 'plan_hisse'],
      [N, 'Annen sedyenin yanında. Elini tutuyor. Bileziği kolunda. Rıza Dayı bileziğe bakıyor, gülümsüyor.', '!plan_hisse'],
      ['riza', 'Bilezik nerede kız? Kırk yıl sakladın, şimdi mi kaybettin?', 'plan_hisse'],
      ['anne', 'Kaybetmedim. Dükkânına döndü. Senin bileziğin, senin dükkânın. Bir hisse oldu.', 'plan_hisse'],
      [N, 'Rıza Dayı bir şey söylemiyor. Ama gözleri doluyor. Annen gözlerini siliyor. Hemşire sedyeyi itmeye hazırlanıyor.', 'plan_hisse'],
      ['riza', 'Bak sana bir şey söyleyeyim. Altı saat sürecekmiş. Altı saat bir tost makinesinin kırk yılda yaptığı tostu yaparsın. Ben altı saat uyuyacağım. Uyanınca bana bir tost getir. Kaşarlı. Avokadosuz.'],
      [N, 'Sedye kıpırdıyor. Rıza Dayı elini uzatıyor, seninkini tutuyor. Sıkıyor. Eli kuru, sıcak, kırk yıllık bir tost makinesinin sapını tutmuş bir el.'],
      ['riza', 'Bir şey söyle bana. Bir söz. Kapıdan girmeden önce. Kırk yıl önce annem bana bir söz vermişti, bu dükkânı açarken. Şimdi sen ver.']],
      ipucu: 'Rıza Dayı bir söz istiyor. Bir kapıdan girerken. Verdiğin söz, uyandığında ona ne hatırlatacağını belirler.',
      choices: [
        { t: '“Dükkânı alacağım dayı. Yedinci madde. Kepenk hiç inmeyecek.”', to: 'g0b', set: 'soz_dukkan', guven: { riza: +2 } },
        { t: '“Ne olursa olsun yanındayım. Dükkân olsun, olmasın.”', to: 'g0b', set: 'soz_yaninda', guven: { riza: +1 } },
        { t: '“Uyanınca avokadolu tost yiyeceksin. Söz. İlk iş.”', to: 'g0b', set: 'soz_saka', guven: { riza: +1, mahalle: +1 } }] },

    g0b: { set: 'hastane', mood: 'safak', on: ['riza', 'anne'], lines: [
      [N, 'Rıza Dayı gülümsüyor. “Yedinci madde” diyor. “Kemal’in maddesi. Kemal derdi ki ‘Rıza, bir gün bu madde birini kurtarır.’ Ben kendimi sandım. Meğer seni.” Sedye kapıdan giriyor.', 'soz_dukkan'],
      [N, 'Rıza Dayı başını sallıyor. “Dükkân olmasın” diyor. “Olmasın da. Ama sen ol.” Gözlerini kapatıyor. Sedye kapıdan giriyor. Annen sana sarılıyor.', 'soz_yaninda'],
      [N, 'Rıza Dayı kahkahayı basıyor. Hemşire bile gülüyor. “Avokado ne lan!” diye bağırıyor Rıza Dayı, sedye kapıdan girerken. Ameliyathanenin koridorunda yankılanıyor. Bir doktor dönüp bakıyor. Rıza Dayı’yı tanıyor. “Videodaki amca!” diyor. Gülüyor.', 'soz_saka'],
      [N, 'Kapı kapanıyor. Altı saat. Annen plastik sandalyeye çöküyor. Sen de yanına.'],
      [N, 'Telefonun titriyor. Tuncay: “Dükkânın önüne gel. Bir şey göstereceğim. Rıza abi ameliyattayken. Annen orada kalsın. Altı saat. Gel.”'],
      [N, 'Annen sana bakıyor. “Git” diyor. “Ben buradayım. Rıza uyanınca ilk beni görsün. Sonra seni. Sonra tostu.”']],
      next: 'g0c' },

    g0c: { set: 'sokak', mood: 'safak', on: ['emre'], lines: [
      [N, 'Sabah yedi. Hastaneden Feriköy’e yürüyorsun. Taksiye para vermek istemedin. Her kuruş lazım. Bir saat yürüyüş. Şişli, Kurtuluş, Feriköy. Uyanan bir şehir. Simitçiler, servis otobüsleri, köpekler.'],
      [N, 'Kurtuluş’ta bir fırının önünde duruyorsun. Kuyruk. Herkes bir şey alıyor. Fırıncı seni tanıyor. “Rıza’nın yeğeni değil misin?” diyor. “Rıza nasıl?” Söylüyorsun. Fırıncı iki simit veriyor, para almıyor. “Rıza’ya selam” diyor. “Bir de bu.” Bir zarf. İçinde iki yüz lira. “Hisse” diyor. “Esnaf grubunda gördüm.”'],
      [N, 'Feriköy’ün girişinde bir eczane. Eczacı Nermin Hanım kapıyı açıyor. Seni görüyor. İçeri çağırıyor. Bir tansiyon aleti. “Otur” diyor. “Senin de tansiyonuna bakayım. Rıza’nın yeğenisin, genetik.” Bakıyor. On dört. “Yüksek” diyor. “Tost ye. Az tuzlu.” Bir zarf da o veriyor.'],
      [N, 'Dükkâna vardığında Emre kaldırımda. Erken gelmiş. Telefonunda bir şey. Seni görünce ekranı çeviriyor. Bir web sitesi. Kendisi yapmış, gece. Turuncu değil. Kırmızı. Rıza’nın Yeri’nin tabelasının rengi.'],
      ['emre', 'Bütün gece yaptım. Kodlamayı YouTube’dan öğrendim. Üç saat. Bir sayaç koydum. İnsanlar bir tost ısmarlayabiliyor. Otuz lira. Para dükkânın hesabına gidiyor. Annenin hesabına yani. Annen kontrol ediyor.'],
      [N, 'Sitenin altında bir fotoğraf. Rıza Dayı taburesinde, bir tost elinde, gülerek. Emre’nin çektiği. Altında bir yazı: “Kırk yıllık tabure. Kırk yıllık tost. Bir dükkân satılık değil.”'],
      ['emre', 'Sayaç şu an sekiz yüz lira. Gece yarısından beri. Kim olduğunu bilmediğim insanlar. Biri Almanya’dan. Biri Ankara’dan. Biri “küçükken buradan tost yerdim” yazmış. 1992.'],
      [N, 'Emre’nin gözleri kırmızı. Uykusuzluktan. Ya da başka bir şeyden. On dört yaşında babasını kaybetmiş bir çocuk. Rıza Dayı ona “oğlum” demişti, ilk hafta. Emre bunu kimseye söylemedi. Sana bile.']],
      next: 'g1' },

    g1: { set: 'sokak', on: ['tuncay', 'sevgul'], lines: [
      [N, 'Feriköy. Sabah dokuz. Dükkânın önünde Tuncay. Önlüğü yok bugün. Bir gömlek giymiş, ütülü. Saçlarını taramış. Elinde bir kavanoz.'],
      [N, 'Bir turşu kavanozu. Büyük, beş kiloluk. İçinde turşu yok. Para var. Rulo rulo, lastikli. Yüzlükler, iki yüzlükler. Ve kavanozun dibinde, kırmızı bir kumaşa sarılı, altın bir şey parlıyor. Çeyrekler. Bilezikler.'],
      ['tuncay', 'Yirmi beş yıl. Her ay bir rulo. Kokoreççinin birikimi. Bankaya güvenmem. Kavanoza güvenirim. Babam da öyleydi. Kızımın düğünü için biriktirdim. Kızım evlenmedi. Hukuk okuyor. Burslu. Para lazım olmadı.'],
      ['tuncay', 'Dört yüz on iki bin lira. Bir de on dört çeyrek, iki bilezik. Saydım dün gece. Üç kere. Bu benim hissem. Rıza’nın Yeri’ne.'],
      [N, 'Sevgül Teyze taburesinden ağzı açık bakıyor. Mahallenin dört kadını arkada. Emekliler. Bütün sokak bir turşu kavanozuna bakıyor.'],
      [N, 'Tuncay kavanozu tezgâhın üstüne koyuyor. Elini kapağın üstünde tutuyor. Bırakmıyor henüz. Sana bakıyor.'],
      ['tuncay', 'Ama bir şartım var. Ya da yok. Sen söyle. Ben bir ortak mıyım, bir borç veren mi, yoksa bir komşu mu? Ona göre veririm.']],
      ipucu: 'Tuncay yirmi beş yılını bir kavanoza koymuş. Onu nasıl alacağın, karşı kaldırımla aranda neyin kurulacağını belirler.',
      choices: [
        { t: '“Ortak. Tabelaya senin adın da yazılır. ‘Rıza’nın Yeri & Tuncay.’”', to: 'g1b', set: 'kavanoz_ortak', guven: { mahalle: +1, kasa: +1 } },
        { t: '“Borç. Faiziyle öderim. Kızının düğününe yetişir.”', to: 'g1b', set: 'kavanoz_borc', guven: { kasa: +1 } },
        { t: '“Abi, alamam. Bu kızının parası. Ben başka yerden bulurum.”', to: 'g1b', set: 'kavanoz_red', guven: { mahalle: +1, kasa: -1 } }] },

    g1b: { set: 'sokak', on: ['tuncay', 'sevgul', 'emre'], lines: [
      [N, 'Tuncay bir an donuyor. “Tabelaya mı?” diyor. “Benim adım? Rıza’nın tabelasına?” Sonra kahkahayı basıyor. Gözleri doluyor. Kapağı açıyor. Kavanozu sana itiyor. “Ortağız” diyor. “Ama arabeski ben seçerim.”', 'kavanoz_ortak'],
      [N, 'Tuncay başını sallıyor. “Faiziyle” diyor. “Kızımın düğününe. Ya da mezuniyetine. Hangisi önce gelirse.” Kapağı açıyor. Bir kâğıt istiyor, bir kalem. Senet yazıyorsunuz, tezgâhın üstünde. Sevgül Teyze şahit.', 'kavanoz_borc'],
      [N, 'Tuncay’ın yüzü düşüyor. Sonra kızarıyor. “Alamaz mısın?” diyor. “Kokoreççinin parası mı kirli?” Sonra anlıyor. Kızını düşündüğün için. Kavanozun kapağını kapatıyor. Ama tezgâhın üstünde bırakıyor. “Burada dursun” diyor. “Fikrin değişirse. Değişir.”', 'kavanoz_red'],
      [N, 'Emre dükkândan çıkıyor. Elinde telefon, halka ışık, bir de laptop, Melis’in laptopu. Ekranda bir web sitesi. Turuncu değil. Kırmızı. Rıza’nın tabelasının kırmızısı.', '!emre_yok'],
      [N, 'Emre koşarak geliyor sokağın başından. Elinde telefon, halka ışık. Melis onu dün gece arayıp çağırmış. Ekranda bir web sitesi. Kırmızı. Rıza’nın tabelasının kırmızısı.', 'emre_yok'],
      [N, 'Sitenin adı: “Rıza’nın Yeri · Mahalle Hissesi.” Altında bir sayaç. Hedef: sekiz milyon. Toplanan: sıfır. Bir buton: “Hisse al. Bir tost, bir hisse.” Bir hisse bin lira.', 'plan_hisse'],
      [N, 'Sitenin adı: “Rıza’nın Yeri · Destek.” Altında bir sayaç. Hedef: yedek fon. Bir buton: “Bir tost ısmarla.” Bir tost bin lira. Kredi başvurusu bankada, ama teminat için bir yedek lazım.', 'plan_kredi'],
      [N, 'Sitenin adı: “Rıza’nın Yeri · Destek.” Altında bir sayaç. Cansu’yla pazarlıkta elini güçlendirmek için. “Mahalle arkamda” diyebilmek için. Bir buton: “Bir tost ısmarla.”', 'plan_cansu'],
      ['emre', 'Abi/abla, bugün Emekli Tostu Günü yapıyoruz. Sevgül Teyze’nin fikri. Bütün emekliler davetli. Ben yayın yapacağım. Bütün gün. Sayaç canlı. Herkes izlesin.']],
      next: 'g1c' },

    g1c: { set: 'sokak', on: ['sevgul', 'tuncay'], lines: [
      [N, 'Sabah on. Emekli Tostu Günü hazırlığı. Sevgül Teyze bir komutan. Taburesinden emir veriyor. “Masaları buraya. Sandalyeleri şuraya. Necmettin’in masası gölgeye, güneşte terler. Cemal’in masası kapıya yakın, gazetesini rüzgâr uçurmasın.”'],
      [N, 'Albay geliyor. Emekli albay. Bir tahta, bir tebeşir, bir plan. Dükkânın önünü bir askerî harekât gibi bölüyor. “Tost hattı. Çay hattı. Kasa hattı. Lojistik.” Sevgül Teyze albaya bakıyor. “Albayım, bir tost günü bu. Savaş değil.” Albay: “Her tost günü bir savaştır hanımefendi.”'],
      [N, 'Tuncay kendi kaldırımını boşaltıyor. Izgarasını kenara çekiyor. Masalarını senin tarafa taşıyor. Yirmi beş yılda ilk defa iki kaldırım birleşiyor. Feriköy’ün en uzun masası oluyor. Elli metre.'],
      ['tuncay', 'Bugün kokoreç yok. Bugün tost günü. Ama kokoreççi de tost yer. Ben de oturacağım. Masaya. Müşteri gibi.'],
      [N, 'Manav Hilmi bir kasa domates getiriyor. Kasap Necati bir kilo sucuk. “Sucuklu tost” diyor. “Bugün özel.” Fırıncı Kemal elli ekmek. Eczacı Nermin Hanım bir kutu tansiyon ölçer, masanın ucuna. “Her emekli tostunu yemeden önce tansiyonunu ölçtürecek” diyor. “Rıza’dan sonra bir kriz daha istemem.”'],
      [N, 'Örgülü kız okul çantasıyla geliyor. Okul tatil. Elinde bir kâğıt, kocaman, renkli kalemlerle: “RIZA DEDE ÇABUK İYİLEŞ.” Altında on iki imza, okul arkadaşları. Bir de bir çizim. Bir tost. Gülen bir tost.'],
      ['sevgul', 'O pankartı tabelanın altına asın. Rıza görsün. Görüntülü arayacağız onu. Hastaneden izlesin.'],
      [N, 'Kerem geliyor. Üniformalı. Elinde bir kâğıt. Etkinlik izni. Kendisi almış, belediyeden, kendi adına. “Kaldırım masası cezası bugün yok” diyor. “Bugün kaldırım bir şenlik alanı. Yönetmelik madde otuz iki. Ben buldum.”']],
      next: 'g2' },

    g2: { set: 'sokak', on: ['sevgul', 'kerem', 'emre'], lines: [
      [N, 'Öğlen. Sokak bir festival alanı. Kaldırımlar masalarla dolu. Tuncay’ın kaldırımı da, seninki de. Arada sokağın kendisi. Belediyenin izniyle trafiğe kapatılmış. Bir kâğıt, bir mühür, bir imza.'],
      [N, 'Kerem dün gece belediyede kalmış. Bir “etkinlik izni” almak için. Normalde iki hafta sürer. Kerem bir günde almış. Sabah altıda gelip sokağın girişine bariyer koymuş, kendi elleriyle.', 'kerem_yardim'],
      [N, 'Kerem sabah gelmiş. Elinde bir kâğıt. “Etkinlik izni” diyor. “Normalde iki hafta sürer. Bir günde aldım. Bunu yapmamam lazımdı. Ama Rıza Amca ameliyatta.”', '!kerem_yardim'],
      [N, 'Sevgül Teyze sokağın ortasında, bir sandalyenin üstünde. Megafon elinde. Tuncay’ın megafonu. Yetmiş iki yaşında, bir mahalle festivalini yönetiyor.'],
      ['sevgul', 'Feriköy halkı! Rıza ameliyatta! Dükkânı satılıyor! Turuncu bir zincire! Biz izin verir miyiz? Vermeyiz! Bugün Emekli Tostu Günü! Herkes gelsin, herkes yesin, herkes bir hisse alsın!'],
      [N, 'Kalabalık büyüyor. Emekliler, çocuklar, rezidanslardan gelen gençler, Bomonti’den, Nişantaşı’ndan. Emre’nin yayınında on bin kişi. Sayaç kıpırdıyor.'],
      [N, 'Fenomen geliyor. Güneş gözlüklü, bir milyon iki yüz bin takipçili. Bu sefer kuyruğu delmiyor. Kuyruğun sonuna giriyor. Önlüğünü kendisi getirmiş. “Bugün ben de tost yaparım” diyor. “Gönüllü.”', 'fenomen_mutfak'],
      [N, 'Fenomenin ekibinden biri geliyor. Fenomen gelmemiş. Ama bir video atmış: “Geçen hafta bana kuyruğun sonunu gösteren tostçu. Haklıydı. Şimdi dükkânını kurtarmaya çalışıyorlar. Link profilimde.” Bir milyon iki yüz bin kişi link’e tıklıyor.', 'fenomen_red'],
      [N, 'Bir festivalin bir biçimi olmalı. Bir tema. Bir şey ki insanlar konuşsun, paylaşsın, gelsin. Sevgül Teyze megafonu sana uzatıyor. “Sen söyle” diyor. “Bugün ne yapıyoruz?”']],
      ipucu: 'Bir festival bir hikâye anlatır. Hangi hikâyeyi anlattığın, sayacın nasıl yükseleceğini ve mahallenin seni nasıl hatırlayacağını belirler.',
      choices: [
        { t: '“Bugün bütün emeklilere tost bedava! Diğerleri istediği kadar ödesin!”', to: 'g2b', set: 'festival_bedava', guven: { mahalle: +2, kasa: -1 } },
        { t: '“Gönlünden ne koparsa! Bir tost, bir fiyat yok. Herkes kalbine göre!”', to: 'g2b', set: 'festival_gonul', guven: { mahalle: +1, kasa: +1 } },
        { t: '“Tost yarışması! Rıza’nın Yeri’ne karşı Tuncay Kokoreç! Kim kazanırsa sokak onun!”', to: 'g2b', set: 'festival_yaris', guven: { mahalle: +1 } }] },

    g2b: { set: 'sokak', on: ['sevgul', 'tuncay', 'emre'], lines: [
      [N, 'Megafondan bağırıyorsun. Bir alkış kopuyor. Emekliler kuyruğun önüne geçiyor, gururla. Bir dede “Kırk yıldır emekliyim, ilk defa öne geçtim” diyor. Kuyruktaki gençler alkışlıyor. Sonra ödüyorlar. Bir tosta yüz lira. Beş yüz. Bin. Bir hisse. Sayaç dönüyor.', 'festival_bedava'],
      [N, 'Megafondan bağırıyorsun. Kalabalık bir an şaşırıyor. Sonra bir kutu beliriyor tezgâhın üstünde. Bir ayakkabı kutusu. Delikli değil bu sefer. Üstünde “Gönlünden ne koparsa” yazıyor, Sevgül Teyze’nin el yazısıyla. Bir çocuk on lira atıyor. Bir dede elli. Bir rezidans gencinin attığı zarf açılınca içinden on bin çıkıyor.', 'festival_gonul'],
      [N, 'Megafondan bağırıyorsun. Tuncay karşıdan duyuyor. Ağzı açık. Sonra kahkahayı basıyor. Önlüğünü kapıyor. “Kabul!” diye bağırıyor. İki tezgâh sokağın ortasına taşınıyor. İki makine. Bir tost, bir kokoreç-tost. Kalabalık ikiye bölünüyor, tezahürat yapıyor.', 'festival_yaris'],
      [N, 'Jüri Sevgül Teyze. Kırk yıllık resmi tadımcı. Bir ısırık senden, bir ısırık Tuncay’dan. Uzun uzun çiğniyor. Kalabalık nefesini tutuyor. Sevgül Teyze megafonu alıyor. “Berabere” diyor. “Çünkü ikisi de Rıza’dan öğrendi.” Kalabalık çıldırıyor. Bir tosta iki hisse alan çıkıyor.', 'festival_yaris'],
      [N, 'Öğleden sonra üç. Emre’nin yayınında elli bin kişi. Sayaç bir milyonu geçiyor. Sonra bir buçuk. Sonra iki. Bir haber kanalı arıyor. Bir sabah programı. Sevgül Teyze telefonu alıp “Rıza ameliyatta, şimdi konuşamayız” diyip kapatıyor.'],
      [N, 'Ve kalabalığın ortasında bir siyah takım elbise, bir beyaz spor ayakkabı, sıkı bir at kuyruğu. Elinde bir tablet. Cansu. Gülümseyerek, kalabalığı yararak tezgâha yaklaşıyor.']],
      next: 'g2c' },

    g2c: { set: 'sokak', on: ['emre', 'sevgul'], tepki: [{ satir: 2, secenekler: [{ t: 'Teyze yayına çıktı!', y: 1, ifade: 'kahkaha', cevap: 'Takipçi bende artık!' }, { t: '(telefonu tut)', y: 0 }, { t: 'Emre, al telefonu.', y: -1, cevap: 'Alamıyorum, bırakmıyor!' }] }], lines: [
      [N, 'Öğleden sonra iki. Emre’nin yayını. Halka ışık bir sandalyeye bantlı. Emre tost hattıyla çay hattı arasında koşuyor.'],
      [N, 'Sevgül Teyze telefonu Emre’nin elinden alıyor. Ekrana yaklaşıyor. Burnu kadrajın yarısı.'],
      ['sevgul', 'Gençler! Emekli tostunun sırrını söylüyorum! Kaşar iki gün bekleyecek! Ekmek dünkü olacak! Taze ekmekle tost olmaz, hamur olur!'],
      [N, 'Yayına yorumlar yağıyor. “Teyze efsane.” “Teyzeyi başkan yapın.” “Dünkü ekmek mi? Annem de öyle derdi.” Biri kalp gönderiyor. Bin kişi kalp gönderiyor.'],
      [N, 'Emre telefonu geri almak için uzanıyor. Sevgül Teyze bırakmıyor. “Daha bitmedi” diyor. “Şimdi tereyağı.”'],
      [N, 'O sırada gözün kalabalığın kenarına kayıyor. Dükkânın yan duvarı. Elektrik panosu. Gri, paslı bir kutu, kapağı yarı açık.'],
      [N, 'Panonun önünde biri. Kapüşonlu. Telefonuyla panonun içinin fotoğrafını çekiyor. Bir. İki. Sigortaların. Kabloların.'],
      [N, 'Kapüşon bir an dönüyor. Tanımadığın bir yüz. Yirmilerinde. Boynunda bir kart askısı, turuncu. Kartı ters çevrilmiş. Seni görünce telefonu cebine sokuyor, kalabalığa karışıyor. Bir tost kuyruğunun arkasında kayboluyor.'],
      [N, 'Panonun kapağını kapatıyorsun. Menteşesi gıcırdıyor. Kapakta eski bir etiket, Rıza Dayı’nın el yazısı: “Dokunma. Rıza.”']],
      next: 'g3' },
    g3: { set: 'kafe', on: ['cansu', 'melis'], lines: [
      ['cansu', 'Muhteşem. Gerçekten. Bir kampanya ajansına bu festivali yaptırmak bir milyon tutardı. Siz bedavaya yaptınız. Organik. Otantik. Bayıldım.'],
      [N, 'Cansu tezgâhın arkasına, dükkânın içine geçmek istiyor. Melis önüne çıkıyor. Kollarını kavuşturmuş. İki eski plaza çalışanı, bir tezgâhın iki yanında.'],
      ['cansu', 'Bir teklifim var. Yeni bir teklif. Siz bu dükkânı alın. Önalım hakkınızla. TostLab size dört milyon versin. Karşılığında yüzde kırk dokuz hisse. Siz yüzde elli bir. Dükkân sizin. Ama menüde bizim ürünlerimiz de olsun. Tabelada küçük bir logo. Turuncu.'],
      [N, 'Dört milyon. Sayaç şu an iki milyon. Tuncay’ın kavanozu dört yüz bin, ya da yok. Annenin bileziği. Senin birikimin. Hepsi üç buçuk milyon civarı. Dört milyon daha, ve dükkân senin. Yüzde elli bir.'],
      [N, 'Melis bir şey fısıldıyor kulağına: “Yüzde kırk dokuz. Ortaklık sözleşmelerinde azınlık hissedarın veto hakkı olur genelde. Menüye, fiyata, kiraya. Okumadan imzalama.”'],
      [N, 'Cansu bekliyor. Gülümsüyor. Bir festivalin ortasında, bir tost kokusunun içinde, bir turuncu logo.']],
      ipucu: 'Cansu bir köprü uzatıyor. Ama köprünün öbür ucu turuncu. Ona nasıl cevap verdiğin, yedinci maddenin sonunu değiştirebilir.',
      choices: [
        { t: '“Sözleşmeyi gönderin. Melis okusun. Sonra konuşuruz.”', to: 'g3b', set: 'cansu_dinle', guven: { kasa: +1 } },
        { t: '“Hayır Cansu. Ne yüzde kırk dokuz, ne yüzde bir. Turuncu yok.”', to: 'g3b', set: 'cansu_red', guven: { mahalle: +1, riza: +1 } },
        { t: '“Dört milyon borç olsun. Faizli. Hisse yok, logo yok. Beş yılda öderim.”', to: 'g3b', set: 'cansu_karsi', guven: { kasa: +1, melis: +1 } }] },

    g3b: { set: 'kafe', on: ['cansu', 'melis'], lines: [
      [N, 'Cansu gülümsüyor. “Harika” diyor. “Bu akşam e-postanızda.” Gidiyor. Melis sana bakıyor. “Okuyacağım” diyor. “Her kelimesini. Ama biliyorsun, değil mi? Bunlar küçük harflerle yazılır.”', 'cansu_dinle'],
      [N, 'Cansu’nun gülümsemesi ilk defa titriyor. Bir saniye. Sonra toparlanıyor. “Peki” diyor. “O zaman yarışırız. Önalım hakkınız var, evet. Ama hakkınızın bir fiyatı var. O fiyatı biz belirliyoruz.” Gidiyor. Kalabalığın içinde kayboluyor. Melis gülümsüyor. Sonra gülümsemesi düşüyor. “Bir şey yapacak” diyor.', 'cansu_red'],
      [N, 'Cansu bir an duraksıyor. Kimse ona borç teklif etmemiş. Bir büyüme müdürüne, borç. “Biz banka değiliz” diyor. Ama tabletine bir not yazıyor. “Düşünürüz” diyor. Gidiyor. Melis sana dönüyor, gözleri parlıyor. “Bunu ben de düşünemezdim” diyor. “Plazada bunu kimse söylemez.”', 'cansu_karsi'],
      [N, 'Akşam altı. Annen arıyor. Hastaneden. Sesi titriyor ama bu sefer başka türlü. “Çıktı” diyor. “Ameliyattan çıktı. Doktor başarılı dedi. Uyuyor. Gece uyanacakmış. Seni soruyor. Daha uyanmadan seni soruyor. Bir de tostu.”'],
      [N, 'Sokakta bir alkış kopuyor. Biri duymuş, biri söylemiş, Sevgül Teyze megafonu almış. “Rıza ameliyattan çıktı!” Bütün sokak alkışlıyor. Tuncay hoparlörden bir şarkı çalıyor. Arabesk değil. Bir düğün şarkısı. Rıza Dayı’nın düğün şarkısı. Seksen dört.'],
      [N, 'Sayaç: iki milyon dört yüz bin. Bir günde.']],
      next: 'g3c' },

    g3c: { set: 'sokak', mood: 'gece', on: ['tuncay', 'kerem'], lines: [
      [N, 'Gece on. Festival bitiyor. Elli metrelik masa dağınık. Peçeteler, bardaklar, bir unutulmuş baston, Necmettin Bey’in. Sevgül Teyze taburesinde uyuyakalmış. Biri üstüne bir battaniye örtmüş.'],
      [N, 'Tuncay masaları topluyor. Kendi masalarını kendi kaldırımına. Senin masalarını senin kaldırımına. Yirmi beş yıllık sınır tekrar çiziliyor. Ama Tuncay bir masayı ortada bırakıyor. Tam yolun ortasında değil, kaldırımın kenarında. “Bu ortak masa” diyor. “Kalsın. Yarın da kalsın.”'],
      ['kerem', 'O masa kaldırım işgali. Yönetmelik madde on dört.'],
      ['tuncay', 'Kerem kardeşim. O masa yirmi beş yıllık bir barışın masası. Ceza yazarsan barış bozulur.'],
      [N, 'Kerem masaya bakıyor. Tuncay’a. Sana. Kalemini çıkarıyor. Makbuz koçanını açıyor. Bir şey yazıyor. Uzatıyor. Tuncay alıyor, okuyor. Makbuz değil. Bir not. “Ortak masa. Belediye bilgisi dahilinde. Z. Kerem.”'],
      [N, 'Tuncay notu okuyor. Sonra Kerem’e sarılıyor. Kerem kaskatı. Bir zabıta, bir kokoreççinin kollarında. Tuncay bırakmıyor. Kerem sonunda Tuncay’ın sırtına bir kere vuruyor. Resmi bir vuruş. Ama vuruyor.'],
      [N, 'Sonra Kerem sana dönüyor. Kasketini çıkarıyor. Saçı terden yapışmış. Bütün gün buradaydı. Nöbeti sabah bitmişti. “Bir tost kaldı mı?” diyor. “Bütün gün yemedim. Zabıta görev başında yemez.”'],
      [N, 'Son tostu yapıyorsun. Son kaşar, son ekmek. Kerem yiyor. Ayakta, ortak masanın başında. Tuncay çay getiriyor. Üçünüz bir masada. Sevgül Teyze horluyor. Bir kedi Necmettin Bey’in bastonunun yanında uyuyor.'],
      ['kerem', 'Babam görse inanmazdı. Rıza amca ile Tuncay abi bir masada. Zabıta da yanında. Babam yirmi yıl ikisine ceza yazdı. Bir kere bile aynı gün değil. Sırayla.']],
      next: 'g3d' },

    g3d: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Gece on buçuk. Feriköy’den hastaneye. Elinde folyoya sarılı bir tost. Ceketinin içinde, göğsünün üstünde, sıcak kalsın diye.'],
      [N, 'Bir dolmuş. Şoför dikiz aynasından bakıyor. “Rıza’nın Yeri’nden misin?” diyor. “Festivali gördüm. Yayında. Karım yayından tost ısmarladı. Bin lira. Bana sormadan.”'],
      [N, 'Şoför parayı almıyor. “Rıza’ya götürüyorsun değil mi o tostu?” diyor. “O tostu taşıyandan para alınmaz.”'],
      [N, 'Dolmuşun radyosunda bir haber. “Feriköy’de bir tostçu için bir günde iki milyon lira toplandı.” Arka koltuktaki iki genç kadın dönüp sana bakıyor. Biri telefonunu kaldırıyor. Fotoğraf çekecek. Vazgeçiyor. Gülümsüyor sadece.'],
      [N, 'Hastanenin önünde iniyorsun. Tost hâlâ ılık. Göğsünün üstünde, bir kalp gibi atıyor sanki. Kaşar kalbi.']],
      next: 'g4' },
    g4: { set: 'hastane', mood: 'gece', on: ['riza', 'melis', 'kerem'], lines: [
      [N, 'Gece on bir. Hastane. Yoğun bakımın önündeki koridor. Annen eve gitti, sabah gelecek. Sen kaldın. Elinde bir tost, folyoya sarılı, hâlâ ılık. Kaşarlı. Avokadosuz. Ya da avokadolu, söz verdiysen.'],
      [N, 'Rıza Dayı bir kere uyandı. Seni gördü. Tostu gördü. Gülümsedi. “Yarın” dedi. “Yarın yerim.” Sonra uyudu. Hemşire tostu almadı, “yoğun bakıma yiyecek giremez” dedi. Tost elinde.'],
      [N, 'Koridorda biri. Ayak sesleri. Plastik sandalyenin yanına geliyor.'],
      [N, 'Melis. Elinde iki kahve, otomattan. Laptopu kolunun altında. “Sözleşmeyi okuyordum” diyor, “sonra düşündüm, sen burada yalnızsın.” Yanına oturuyor. Kahveyi uzatıyor.', 'melis_git'],
      [N, 'Melis. Elinde iki kahve. Ofisten çıkmış, metroyla gelmiş. “Yarın sabah toplantım var” diyor. “Ama uyuyamazdım zaten.” Yanına oturuyor.', '!melis_git'],
      [N, 'Ve koridorun öbür ucunda bir başka ayak sesi. Kerem. Sivil kıyafet. Elinde bir poşet. İçinde iki simit, bir ayran. Kerem Melis’i görünce bir an duruyor. Melis de Kerem’i görünce.'],
      [N, 'Kerem yaklaşıyor. Simit poşetini uzatıyor. “Nöbetten çıktım” diyor. “Feriköy yolumun üstünde değil burası. Ama geldim.”'],
      [N, 'İkisi de yanında. Biri bir kahve, biri bir simit. Bir koridor, gece yarısı. Biri plazanın grisinden gelmiş, biri belediyenin kurallarından. İkisi de sana bakıyor. Sonra birbirine. Sonra yine sana.']],
      ipucu: 'Gece yarısı bir hastane koridoru. Kimin yanında kalmasını istediğin, bu hikâyenin sonunda kimin yanında olacağını belirleyebilir.',
      choices: [
        { t: 'Melis’in kahvesini al. “Kal Melis. Sözleşmeyi birlikte okuyalım.”', to: 'g4b', set: 'koridor_melis', guven: { melis: +2 } },
        { t: 'Kerem’in simidini al. “Kal Kerem. Kural dışı bir gece.”', to: 'g4b', set: 'koridor_kerem', guven: { kerem: +2 } },
        { t: '“İkiniz de gidin, dinlenin. Ben Rıza Dayı’yla kalacağım.”', to: 'g4b', set: 'koridor_yalniz', guven: { riza: +1 } }] },

    g4b: { set: 'hastane', mood: 'gece', on: ['melis', 'kerem'], son: true, lines: [
      [N, 'Kerem bir an duruyor. Sonra gülümsüyor. Simit poşetini sandalyenin yanına bırakıyor. “Sabah yine geçerim” diyor. “Güzergâhımda değil ama.” Gidiyor. Melis yanında. Laptopunu açıyor. Cansu’nun sözleşmesi ya da bir başka tablo. Omzun omzuna değiyor. Melis çekmiyor.', 'koridor_melis'],
      ['melis', 'Biliyor musun, altı yıl yan masandaydım. Hiç böyle oturmadık. Yan yana. Ekran olmadan.', 'koridor_melis'],
      [N, 'Melis bir an duruyor. Sonra gülümsüyor, küçük. Kahveyi sandalyenin yanına bırakıyor. “Sözleşmeyi gece bitiririm” diyor. “Sabah gönderirim.” Gidiyor. Kerem yanına oturuyor. Simidi ikiye bölüyor. Yarısını sana uzatıyor.', 'koridor_kerem'],
      ['kerem', 'Babam bu hastanede öldü. Bu koridorda. Rıza Amca gelmişti. Elinde bir tost. Folyoya sarılı. Yoğun bakıma sokmadılar. Rıza Amca tostu bana verdi. Ben yedim. On beş yaşındaydım. O tostu hiç unutmadım.', 'koridor_kerem'],
      [N, 'Kerem elindeki tosta bakıyor, senin elindekine. Bir şey diyecek. Demiyor. Başını omzuna yaslıyor, yorgunluktan, ya da başka bir şeyden.', 'koridor_kerem'],
      [N, 'İkisi de gidiyor. Kerem önce, Melis sonra. Koridorda yalnızsın. Tost elinde. Yoğun bakımın kapısındaki camdan Rıza Dayı’yı görüyorsun. Uyuyor. Bıyığı yerinde. Monitördeki yeşil çizgi düzenli.', 'koridor_yalniz'],
      [N, 'Telefonun titriyor. Gece yarısı. Bir e-posta. Hikmet Bey’den. Konu: “Satış Bildirimi · Madde 7 · Güncelleme.”'],
      [N, 'Açıyorsun. Hikmet Bey’in avukatından resmi bir yazı. “TostLab Gıda A.Ş. teklifini güncellemiştir. Yeni satış bedeli on milyon beş yüz bin liradır. Önalım hakkınız bu bedel üzerinden, işbu bildirim tarihinden itibaren otuz gün geçerlidir.”'],
      [N, 'On milyon beş yüz bin. Bir buçuk milyon daha. Sayaç iki milyon dört yüz bindeydi. Bir festival, bir mahalle, bir gün. Şimdi hedef bir buçuk milyon uzaklaştı. Cansu söylemişti: “Hakkınızın bir fiyatı var. O fiyatı biz belirliyoruz.”'],
      [N, 'Ama bir satır daha var e-postanın sonunda. Hikmet Bey’in kendi eliyle eklediği, avukatın yazısının altına. “Not: Rıza’ya geçmiş olsun. Hikmet.”'],
      [N, 'Rıza Dayı camın arkasında uyuyor. Folyodaki tost soğumuş. Sayaç yeniden başladı, otuz gün, on milyon beş yüz bin.']],
      gelecek: 'Hedef on buçuk milyona çıkıyor, Feriköy her kapıdan bir hisse topluyor ve elektrikler tam festivalin ortasında kesiliyor.' }
  }
};
