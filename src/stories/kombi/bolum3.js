import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 3: "Petek Temizliği"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen; gece), apartman (Bülent Abi'nin dairesi, merdiven).
// KARAKTERLER: yigit, ceren, arda, bulent, kaan.
// Okunan önceki bayraklar: kaan_ceren / kaan_sus / kaan_brosur, konser_evet / konser_hayir / konser_ceren, video_takip / video_sor,
//   selin_hayir / selin_zaman / selin_metin, nadir_kanun / nadir_tatli / nadir_tehdit, ceren_laf, minibus_sor.
// Bu bölümün bayrakları:
//   dm_sil_ozur / dm_sil / dm_yok                Yiğit'in mesajına @KiraciGunlugu olarak
//   is_hesap / is_reklam / is_roman              Ceren "ne iş yapıyorsun" diye sorunca
//   hesap_gul / hesap_savun / hesap_sus          Ceren "o hesabın sahibini bulsam" deyince
//   anakart_al / anakart_birak                   Bülent Abi'nin atılan anakartı (al: delil fatura)
//   gece_ceren / gece_arda / gece_dost           petek gününün akşamı

export const cast = {};

export const bolum3 = {
  start: 'c0',
  nodes: {
    c0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 3 · Petek Temizliği', on: [], lines: [
      [N, 'Gece birde Yiğit’in mesajları ekranında. Dört yüz bin takipçili bir hesap ve on dokuz yaşında bir çırak. Aranızda bir video, sekiz ay, bir cenaze.'],
      [N, 'Videoyu açıyorsun. Ceren bir mutfakta, bir kombinin önünde, telefonda. “Parça yok diyorum, parça yok! Babam olsa bulurdu ama babam yok!” Sekiz ay önce bu cümleyi bir şaka sandın. Şimdi bir cenazenin cümlesi.'],
      [N, 'Videonun altında üç milyon izlenme. Üç bin yorum. Paylaşım: on iki bin. Silsen bile on iki bin kişi bir yerde saklamış olabilir. Ama silmek bir şey. Sessizce silmek başka bir şey. Bir de bir özür.'],
      [N, 'Ve Yiğit’in mesajı. Bir çırak cesaretini toplamış. Cevap bekliyor. Belki sabaha kadar bekleyecek. Belki her gün mesaj kutusuna bakacak.']],
      ipucu: 'Bir hesap bir maske. Maskenin arkasından ne kadar konuşursan, maske o kadar ağırlaşır. Ya da hafifler.',
      choices: [
        { t: 'Videoyu sil. Yiğit’e yaz: “Haklısın. Sildim. Ustana benim yerime özür dile. Ya da dileme, ben bir gün dilerim.”', to: 'c0b', set: 'dm_sil_ozur', guven: { yigit: +2, hesap: +1 } },
        { t: 'Videoyu sil. Cevap yazma. Görüldü bile atma.', to: 'c0b', set: 'dm_sil', guven: { yigit: +1 } },
        { t: 'Hiçbir şey yapma. Mesaj kutusunu kapat. Kimse kimseyi tanımıyor.', to: 'c0b', set: 'dm_yok', guven: { yigit: -1 } }] },

    c0b: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Videoyu siliyorsun. Bir tık. “Bu gönderiyi silmek istediğinize emin misiniz?” Evet. Gitti. Sonra Yiğit’e yazıyorsun. Üç kere siliyorsun, dördüncüde gönderiyorsun. Mavi tik. Gece birde Yiğit uyanık.', 'dm_sil_ozur'],
      [N, 'Yiğit yazıyor: “Gerçekten mi? Sildiniz mi? Ben... ben inanamıyorum. Ustama söyleyemem, ama bilecek. Bir gün bilecek. Teşekkürler. Bir gün özür dilerseniz, ben de orada olmak isterim.” Sonra bir boru anahtarı emojisi.', 'dm_sil_ozur'],
      [N, 'Videoyu siliyorsun. Bir tık. Gitti. Mesaj kutusunu kapatıyorsun. Yiğit’in mesajı “görülmedi” olarak kalıyor. Yarın sabah Yiğit videonun silindiğini görecek. Neden, kim, bilmeyecek. Ama görecek.', 'dm_sil'],
      [N, 'Mesaj kutusunu kapatıyorsun. Video yerinde. Üç milyon izlenme. Yiğit’in mesajı “görülmedi.” Telefonu ters çeviriyorsun. Kombi çalışıyor. Ceren’in tamir ettiği kombi.', 'dm_yok'],
      [N, 'Sabah dokuz. Kapı çalıyor. Ceren. Bugün yalnız. Yiğit öğleden sonra gelecekmiş. Elinde alet çantası değil, bir kova, bir hortum, bir de bir şişe kimyasal. “Petek temizliği” diyor. “Ev sahibin ödüyor. Bütün gün sürer. Hazır mısın?”', '!nadir_tehdit'],
      [N, 'Sabah dokuz. Kapı çalıyor. Ceren. Bugün yalnız. Elinde bir kova, bir hortum, bir de bir şişe kimyasal. “Petek temizliği” diyor. “Ev sahibin ödemiyormuş. Bülent Abi söyledi, Nadir Bey seni ‘gazeteci’ sanmış. Ben indirim yaparım. Bütün gün sürer.”', 'nadir_tehdit'],
      [N, 'Bütün gün. Ceren, senin dairende, bütün gün. Peteklerin altında, kova kova kahverengi su. Ve senin telefonunda dört yüz bin takipçili bir sır.']],
      next: 'c0c' },

    c0c: { set: 'sokak', on: ['yigit'], lines: [
      [N, 'Sabah on. Hırdavatçı. Yiğit önde, sen arkada. Liste Ceren’den: iki kova, beş metre hortum, bir paket conta.'],
      ['yigit', 'Ustam “pazarlık yap” dedi. Ben pazarlık bilmem.'],
      [N, 'Hırdavatçı yetmiş yaşında. Yiğit’i görünce gülüyor. “Kemal’in çırağının çırağı” diyor. İndirim yapıyor. Pazarlıksız.'],
      [N, 'Dönüşte Yiğit kovaları taşıyor, sen hortumu. Hortum yokuşta açılıyor, bir yılan gibi kayıyor.'],
      [N, 'Bir taksi duruyor. Şoför hortumu topluyor, sana uzatıyor. “Kombi mi?” diyor. “Benimki de öldü. Kolay gelsin.”'],
      ['yigit', 'Bütün İstanbul’un kombisi ölmüş bu hafta. KiraciGunlugu bunu yazsa ya.'],
      [N, 'Hortumu omzuna atıyorsun. Bir şey demiyorsun.']],
      next: 'c1' },

    c1: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Öğlen. Salonda üç petek duvardan sökülmüş, yere yatırılmış. Hortumlar, kovalar, kahverengi, çamurlu su. Kırk yıllık bir apartmanın peteklerinden çıkan kir. Ceren ellerini yıkamıyor bile artık. Kollarına kadar siyah.'],
      [N, 'Ceren çalışırken konuşmuyor. Ama arada bir şey söylüyor, kendi kendine, peteğe. “Bak sen. Kireçlenmişsin. Kim bakmadı sana?” Peteklerle konuşuyor. Babası da öyle yaparmış, Yiğit söylemişti.'],
      [N, 'Öğle arası. Mutfakta, ayakta, iki tost. Ceren tostu ısırıyor, sana bakıyor. İlk defa gerçekten bakıyor. Bir kombiye değil, bir petek kirine değil. Sana.'],
      ['ceren', 'Sen ne iş yapıyorsun? Evdesin hep. Bilgisayar başında. Yazıyorsun. Ne yazıyorsun?'],
      [N, 'Ne yazıyorsun? Bir yoğurt markasının “sabahın en beyaz hali.” Bir de dört yüz bin takipçili bir hesapta ev sahiplerini, ustaları, apartman hayatını. Sekiz ay önce bu kadının babasının cenazesini.'],
      [N, 'Ceren tostunu bitirmiş. Bekliyor. Bir cevap. Basit bir soru. Ama senin için hiç basit değil.']],
      ipucu: 'Ceren basit bir soru sordu. Cevabın ne kadar gerçek olduğu, bir gün gerçek ortaya çıktığında ne kadar sarsılacağını belirler.',
      choices: [
        { t: '“İnternette bir hesabım var. Kiracılık üstüne. Komik şeyler.” Yarım bir gerçek.', to: 'c1b', set: 'is_hesap', guven: { ceren: +1 } },
        { t: '“Reklam metni. Yoğurt, deterjan. ‘Sabahın en beyaz hali’ benim.”', to: 'c1b', set: 'is_reklam' },
        { t: '“Bir roman yazmaya çalışıyorum. Yıllardır. Kimseye söylemedim.” Başka bir gerçek.', to: 'c1b', set: 'is_roman', guven: { ceren: +2 } }] },

    c1b: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Ceren kaşlarını kaldırıyor. “Komik şeyler mi?” diyor. “Ev sahipleriyle dalga mı geçiyorsun?” Başını sallıyorsun, yarım. Ceren gülüyor. “Nadir Bey’i yaz” diyor. “Antalya’da denize girip kombi ödemeyen adam. Çok güzel olur.” Sonra bir şey düşünüyor, yüzü değişiyor. “Ustalarla dalga geçme ama.”', 'is_hesap'],
      [N, 'Ceren tostunu yere bırakıyor. “Sabahın en beyaz hali mi?” diyor. “O reklamı biliyorum! Yiğit her sabah o yoğurdu yer, ‘beyaz hali’ der. Sen mi yazdın?” Kahkahayı basıyor. İlk defa böyle gülüyor. “Yiğit’e söyleyeceğim. Bayılacak.”', 'is_reklam'],
      [N, 'Ceren bir an duruyor. Sonra elindeki tostu masaya bırakıyor. “Roman mı?” diyor. Sesinde alay yok. “Ne hakkında?” Bilmiyorsun. Ya da biliyorsun ama söylemiyorsun. Ceren başını sallıyor. “Babam da bir defter tutardı” diyor. “Kırk yıl. Her kombiyi yazardı. Bir romandan uzun.”', 'is_roman'],
      ['ceren', 'Babamın defteri. Hâlâ dükkânda. Okuyamıyorum. Her sayfada onun el yazısı. Bir gün okuyacağım. Bir gün.', 'is_roman'],
      [N, 'Öğleden sonra üç. Kapı çalıyor. Yiğit. Nefes nefese, telefonu elinde, gözleri parlıyor. Ustasını görünce telefonu cebine sokmaya çalışıyor, beceremiyor.']],
      next: 'c1c' },

    c1c: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Öğleden sonra iki. Telefonun titriyor. Nadir Bey. Sesli mesaj. Bir dakika kırk saniye. Ceren peteğin başında, başını kaldırıyor. “Ev sahibi mi?” diyor. “Aç. Hoparlöre al. Merak ettim bu Antalya’yı.”'],
      [N, 'Açıyorsun. Nadir Bey’in sesi salonu dolduruyor, arkada martılar, dalga sesi. “Evladım, petek temizliği yaptırıyormuşsun. Bülent söyledi. Atalarımız ne demiş? ‘Petek temizlenir, cep kirlenir.’ Ben ödemem. Ama madem yaptırdın, kaliteli olsun. Kızı bulmuşsun, iyi. Bülent dedi ki kız iyiymiş. Kadın usta. Bizim zamanımızda yoktu. Olsun.”'],
      [N, 'Ceren gülmemek için dudağını ısırıyor. Mesaj devam ediyor. “Bir de evladım, Antalya’da bugün yirmi derece. Denize girdim yine. Sen de gel. Kombiye gerek kalmaz.” Mesaj bitiyor. Ceren kahkahayı basıyor, kovanın başında, elleri kahverengi.'],
      ['ceren', '“Petek temizlenir, cep kirlenir.” Bunu atölyenin duvarına yazacağım. Babam bayılırdı. Babam da ev sahiplerini taklit ederdi akşamları. Annem kızardı. Ben gülerdim.'],
      [N, 'Ceren bir peteği daha söküyor. İçinden kahverengi bir şelale. Kovayı değiştiriyor. Sonra sana dönüyor, kovayı uzatıyor. “Al” diyor. “Banyoya dök. Ama yavaş. Bu kir kırk yıllık. Saygı duy.”'],
      [N, 'Kovayı alıyorsun. Ağır. Kırk yıllık kir, kırk yıllık bir apartman. Banyoya taşırken Ceren arkandan sesleniyor: “Bir de şunu yaz bir gün. Sen yazarsın ya. Bir kiracının kovası. Kimse yazmaz.”'],
      [N, 'Banyoda kovayı boşaltırken kendi kendine gülüyorsun. Bir kiracının kovası. Bu bir tweet olur. Dört yüz bin kişi güler. Sonra gülmen duruyor. Ceren’in sana önerdiği şeyi bir hesapta yazarsan, Ceren o tweet’i okur. Ve bilmez kimin yazdığını.']],
      next: 'c2' },


    c2: { set: 'ev', on: ['yigit', 'ceren'], lines: [
      ['yigit', 'Ustam! Ustam bak! O hesap! KiraciGunlugu! Videoyu silmiş! Gece silmiş! Bana cevap da yazdı! “Haklısın” dedi! “Ustana özür dile” dedi!', 'dm_sil_ozur'],
      ['yigit', 'Ustam! Ustam bak! O hesap! KiraciGunlugu! Videoyu silmiş! Gece! Neden bilmiyorum! Ben bir mesaj atmıştım...', 'dm_sil'],
      ['yigit', 'Ustam, bir şey yaptım. Kızma. O hesaba mesaj attım. KiraciGunlugu’na. Videoyu silsin diye. Cevap vermedi. Görmedi bile. Ama ben attım.', 'dm_yok'],
      [N, 'Ceren peteğin başında donup kalıyor. Hortum elinde. Su akmaya devam ediyor, kovaya, kovadan taşarak yere. Ceren fark etmiyor.'],
      ['ceren', 'Sen ne yaptın? O hesaba mı yazdın? Benim adıma mı? Yiğit, ben sana kaç kere...'],
      [N, 'Ceren cümlesini bitirmiyor. Hortumu kapatıyor. Ellerini tulumuna siliyor. Yiğit’e bakıyor. Sonra yere. Sonra pencereye.'],
      ['ceren', 'Sekiz ay. O videodan sonra iki ay dükkândan çıkmadım. Babamın cenazesinin haftasıydı. Kimse bilmiyordu. Bir hesap dalga geçti, üç milyon kişi güldü. Şimdi silmiş. Neden şimdi? Vicdanı mı sızladı? Takipçi mi kaybetti?', '!dm_yok'],
      ['ceren', 'Görmedi bile. Tabii. Dört yüz bin takipçisi var. Bir çırağın mesajını mı görecek? Bir ustanın videosu onun için bir tweet. Benim için bir mevsim.', 'dm_yok'],
      ['ceren', 'O hesabın sahibini bir gün bulursam... Ona bir kombi kurardım. Kafasına. Yetkili servisli. Garantili.'],
      [N, 'Yiğit gülüyor, korkarak. Ceren gülmüyor. Sonra sana dönüyor. Sen petek kovasının yanında, ellerin kahverengi suyun içinde. Ceren bir şey bekliyor gibi. Bir yorum. Bir taraf.']],
      ipucu: 'Ceren o hesabın sahibinden bahsediyor ve o sahip karşısında duruyor. Ne söylediğin, ileride bu ana dönüp baktığında ne kadar acıtacağını belirler.',
      choices: [
        { t: 'Gül. “Kombiyi kafasına geçir. Ben de yardım ederim.”', to: 'c2b', set: 'hesap_gul', guven: { ceren: +1 } },
        { t: '“Belki gerçekten vicdanı sızlamıştır. İnsanlar değişebilir.”', to: 'c2b', set: 'hesap_savun', guven: { yigit: +1 } },
        { t: 'Bir şey söyleme. Ellerini kovanın içinde tut. Su soğuk.', to: 'c2b', set: 'hesap_sus' }] },

    c2b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Gülüyorsun. Ceren de gülüyor, sonunda. Yiğit rahatlıyor. “Yetkili servisli kombi kafaya” diye tekrarlıyor Ceren, gülmekten gözleri yaşararak. Sen gülüyorsun. İçinde bir şey çatlıyor. Kendi kafana bir kombi kurulmasına gülüyorsun.', 'hesap_gul'],
      [N, 'Ceren sana bakıyor. Uzun uzun. “Değişebilir mi?” diyor. “Belki. Babam derdi ki ‘kombi değişmez, usta değişir.’ Hesaplar da değişmez belki. Sahipleri değişir.” Sonra peteğe dönüyor. “Bir gün yüzüme söylerse inanırım. Yüzüme.”', 'hesap_savun'],
      [N, 'Bir şey söylemiyorsun. Ellerin kovanın içinde, kahverengi suda. Ceren sana bakıyor, bir an. Sonra peteğe dönüyor. Yiğit bir şey hissediyor, belli, ama ne olduğunu bilmiyor. Sessizlik. Hortumun sesi.', 'hesap_sus'],
      [N, 'Akşama doğru petekler duvara geri takılıyor. Kombi çalıştırılıyor. Peteklerin içinden su akıyor, yeni, temiz. Ev ısınıyor. Gerçekten ısınıyor. Bir aydır ilk defa.'],
      [N, 'Merdivenden bir gürültü. Bir şey sürükleniyor. Ağır, metal. Bülent Abi’nin sesi: “Yavaş! Yavaş! Duvarı çizmeyin!” Kapıyı açıyorsun.'],
      [N, 'Merdivende iki turuncu tulumlu teknisyen yeni bir kombiyi yukarı taşıyor. Bülent Abi’nin dairesine. Beşinci kat. IsıPlus. Kaan Bey arkada, tabletiyle, gülümseyerek.']],
      next: 'c3' },

    c3: { set: 'apartman', on: ['bulent', 'kaan', 'ceren'], lines: [
      [N, 'Ceren arkandan çıkıyor, alet çantasıyla. Kaan Bey’i görünce duruyor. Kaan Bey de Ceren’i görünce. Gülümsemesi yerinde, ama bir derece soğuk.'],
      ['kaan', 'Ceren Hanım. Yine bu apartmanda mısınız? Bütün kombilere tek tek mi bakıyorsunuz? Bülent Bey yenisini aldı. Kampanyalı. Altmış sekiz bin. Eskisinin anakartı yanmıştı.'],
      [N, 'Bülent Abi beşinci katın sahanlığında, gururla. “Doğalgaz şirketine karşı tek önlem” diyor. “Akıllı kombi. Çipi IsıPlus’ın. Şirket giremez.” Kimse ne demek olduğunu sormuyor.'],
      [N, 'Teknisyenler eski kombiyi aşağı taşıyor. Ceren eski kombinin yanından geçerken bir an duruyor. Eğiliyor. Kombinin altından bir kablo sarkıyor. Ceren dokunmuyor ama bakıyor. Yüzü değişiyor.'],
      [N, 'Eski kombi apartmanın önüne, çöp konteynerinin yanına bırakılıyor. Anakartı yanında, bir poşette. Kaan Bey teknisyenlere işaret ediyor, “Hurdacı alır” diyor. Gidiyorlar.'],
      [N, 'Ceren konteynerin yanında, poşete bakıyor. Anakart. Yeşil, küçük, bir avuç büyüklüğünde. “Yanmış” dediler. Ceren poşeti açmıyor. Sana bakıyor.'],
      ['ceren', 'Bu kart yanmamış. Bak. Yanık kokusu yok. Kondansatörleri şişmemiş. Bunu test etsem... Ama benim işim değil. Bülent Abi’nin kombisi. Bülent Abi’nin parası.'],
      [N, 'Poşet konteynerin yanında. Bir hurdacı birazdan geçer, alır, götürür. Ya da sen alırsın. Bir anakart, bir fatura, bir “yanmış.”']],
      ipucu: 'Bir çöp poşetinde bir yalan duruyor olabilir. Onu almak bir şey başlatır; bırakmak bir şeyi bitirmez.',
      choices: [
        { t: 'Poşeti al. “Test et Ceren. Ben de merak ediyorum.”', to: 'c3b', set: 'anakart_al', delil: 'fatura', guven: { ceren: +1 } },
        { t: 'Bırak. “Bülent Abi’nin işi. Karışmayalım.”', to: 'c3b', set: 'anakart_birak' }] },

    c3b: { set: 'ev', mood: 'gece', on: ['ceren'], lines: [
      [N, 'Poşeti alıyorsun. Ceren bir an şaşırıyor. Sonra dairene geri giriyorsunuz. Ceren alet çantasından bir test cihazı çıkarıyor, küçük, kırmızı, kabloları var. Anakartı mutfak masasına yatırıyor. On dakika.', 'anakart_al'],
      [N, 'Cihazın ekranında rakamlar. Ceren bir kabloyu bir noktaya, ötekini öbürüne. Rakamlar yeşil. Hepsi yeşil. Ceren arkasına yaslanıyor. “Çalışıyor” diyor. “Bu kart sapasağlam. Bülent Abi’ye on dört bin liralık bir anakart değişimi, altmış sekiz bin liralık bir kombi sattılar. Sağlam bir kartla.”', 'anakart_al'],
      [N, 'Ceren anakartı poşete geri koyuyor. Poşeti sana uzatıyor. “Sakla” diyor. “Bir gün lazım olur. Babam da saklardı. Defterine yazardı. Kırk yıl bu firmanın sağlam kombileri ‘bitti’ dediğini yazdı.”', 'anakart_al'],
      [N, 'Ceren bir an poşete bakıyor. Sonra başını sallıyor. “Haklısın” diyor. “Benim işim değil.” Dairene geri dönüyorsunuz. Ama Ceren mutfak penceresinden konteynere bakıyor. Bir hurdacı geliyor, poşeti alıyor, gidiyor. Ceren bir şey söylemiyor.', 'anakart_birak'],
      [N, 'Akşam. Petekler sıcak. Ev sıcak. Ceren alet çantasını topluyor. Yiğit gitmiş, annesinin yemeğine. Pencerenin dışında bir şey düşmeye başlıyor. Beyaz. Yavaş. Kar.'],
      [N, 'Ceren pencereye yaklaşıyor. Karın düşüşünü izliyor. Tulumu siyah, elleri siyah, yüzünde bir yağ izi. Kar ışığında. “İstanbul’da kar” diyor. “Babam karda hiç çalışmazdı. ‘Kar yağınca kombiler dinlenir’ derdi.”'],
      [N, 'Kapı çalıyor. Arda. Elinde bir tencere. Buharı tütüyor. “Mercimek çorbası” diyor. “Annemin tarifi. Telefonda anlattı. Çok yaptım. Konser yüzünden stres, stres olunca yemek yapıyorum. Kombiler de sıcak artık, birlikte içelim mi?”'],
      [N, 'Ceren pencerede. Arda kapıda. Sen ortada. Kar yağıyor. Bir çorba, bir pencere, bir akşam.']],
      ipucu: 'Bir kar akşamı. Bu akşamı kiminle geçirmek istediğin, bu hikâyenin kalbini nereye koyacağını belirler.',
      choices: [
        { t: '“Arda, çorbaya teşekkürler. Ama Ceren’le bir konuşmamız vardı.” Ceren’le kal.', to: 'c4', set: 'gece_ceren', guven: { ceren: +2, arda: -1 } },
        { t: '“Gel Arda. Çorba kar akşamına iyi gelir.” Ceren gitmeye hazırlanıyor.', to: 'c4', set: 'gece_arda', guven: { arda: +2 } },
        { t: '“Üçümüz içelim. Masa küçük ama sığarız.”', to: 'c4', set: 'gece_dost', guven: { ceren: +1, arda: +1 } }] },

    c4: { set: 'ev', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Arda bir an duruyor. Sonra gülümsüyor, biraz kırık. Tencereyi sana uzatıyor. “Al” diyor. “İkiniz için.” Gidiyor. Merdivenden çıkarken dördüncü katta bir kapı kapanıyor. Sonra çello. Aynı parça.', 'gece_ceren'],
      [N, 'Ceren pencereden dönüyor. Çorbaya bakıyor, sana bakıyor. “Ne konuşacaktık?” diyor. Bilmiyorsun. Ceren gülümsüyor. Bir kase çorba alıyor. Pencerenin önüne, yere oturuyor. Sen de yanına. Kar. Çorba. Bir çello, tavandan, uzaktan.', 'gece_ceren'],
      ['ceren', 'Babam öldükten sonra kimseyle böyle oturmadım. Hep kombiler. Hep çalıştım. Dükkân batmasın diye. Batmasın diye çalıştıkça batıyordu sanki.', 'gece_ceren'],
      [N, 'Ceren alet çantasını alıyor. “Ben gideyim” diyor. “Kar bastırmadan.” Arda kapıda ona yol veriyor. Ceren kapıda dönüp sana bakıyor. Bir şey söyleyecek. Demiyor. Merdivenden iniyor. Arda içeri giriyor. Çorbayı masaya koyuyor.', 'gece_arda'],
      [N, 'Arda çorbayı kaselere dolduruyor. Bir tanesini sana uzatıyor. Pencerenin önüne oturuyorsunuz. Kar. Arda cuma akşamından bahsediyor. Solodan. Korkusundan. “Ya o notada yine durursam?” diyor. “Sahnede. Herkesin önünde.”', 'gece_arda'],
      [N, 'Arda içeri giriyor. Ceren pencereden dönüyor. Üç kase. Masa küçük. Ceren tulumunu çıkarmıyor. Arda dağınık kazağıyla. Sen ortada. Çorba. Kar. Ceren Arda’nın petek videosuyla dalga geçiyor. Arda Ceren’in peteklerle konuşmasıyla. İkisi de sana bakıp gülüyor.', 'gece_dost'],
      [N, 'Gece yarısı. Herkes gitmiş ya da Ceren gitmiş ya da Arda gitmiş. Kar yağmaya devam ediyor. Kombi çalışıyor. Ev sıcak.'],
      [N, 'Sonra bir koku. Mutfakta. Hafif. Sonra koridorda. Daha güçlü. Bir çürük yumurta kokusu. Doğalgaz kokusu. Bu evden değil. Yukarıdan geliyor. Merdiven boşluğundan.'],
      [N, 'Telefonun titriyor. Apartman grubu. Gece yarısı. Arda yazmış: “Koku alan var mı? Merdivende gaz kokusu var. Çok.”']],
      next: 'c5' },

    c5: { set: 'apartman', mood: 'gergin', on: ['arda', 'bulent'], son: true, lines: [
      [N, 'Kapıyı açıyorsun. Merdiven boşluğu. Koku burada çok yoğun. Gözlerini yakıyor. Yukarıdan, beşinci kattan. Bülent Abi’nin dairesi. Yeni kombi. Bugün takılan kombi.'],
      [N, 'Arda dördüncü katın sahanlığında, pijamasıyla, elinde telefonu. Seni görünce “Işığı yakma!” diye bağırıyor. “Elektrik düğmesine dokunma! Kıvılcım!” Videoda görmüş, belli. Bu sefer doğru bir video.'],
      [N, 'Beşinci kattan Bülent Abi’nin sesi geliyor, uykulu, şaşkın. “Ne oluyor? Ne kokusu?” Kapısını açıyor. Koku dalga gibi aşağı iniyor.'],
      ['bulent', 'Doğalgaz şirketi! Ben demiştim! Basıncı artırdılar! Kombimi patlatacaklar!'],
      [N, 'Bülent Abi’nin kombisi bugün takıldı. IsıPlus. Turuncu tulumlu iki teknisyen, yarım saatte. Ceren eski kombinin kablosuna bakmıştı, yüzü değişmişti.'],
      [N, 'Telefonunda iki numara. 187, doğalgaz acil. Bir de Ceren. Cihangir’de, beş dakika uzakta, minibüsüyle. Kar yağıyor. Yollar kaygan.'],
      [N, 'Apartmanda on iki daire. Çoğu uyuyor. Gaz kokusu merdiven boşluğunda yükseliyor. Arda kapıları çalmaya başlıyor, birer birer. Sen merdivenin ortasındasın. Telefon elinde.'],
      [N, 'Bir arama yapacaksın. Belki iki. Ama önce hangisi?']],
      gelecek: 'Gece yarısı bir apartman tahliye ediliyor, karın altında bir usta yetkili servisin kombisini açıyor ve sabah olduğunda bir hesap bir şey yazmak zorunda kalıyor.' }
  }
};
