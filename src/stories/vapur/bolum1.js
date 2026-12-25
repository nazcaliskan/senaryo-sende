import { N } from '../_ortak.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 1: "Telsiz Sustu"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: iskele/gece (Karaköy), vapur/gece ve vapur/gergin (yolcu salonu, büfe), vapur_guverte/gece, oda/gergin (Birinci Mevki).
// KARAKTERLER: metin, nazli, ece, sevim, bora, hayri, kemal, cemal. Sahnede ama konuşmayan: Fehime Teyze, martı Fikret.
// Büyük kararlar: k1_dosya_bak / k1_dosya_kapali (a5: Nazlı’nın dosyası), k1_metinle / k1_salonda (a11: karanlıkta nerede).
// Sonraki bölümlerin okuduğu küçük bayraklar: metinle_bindin, nazli_yaninda, ece_yaninda, kapiyi_caldin, mesaj_attin,
//   guvertede, mesaji_gordun. Ölçer: fikret (gizli; Fikret’e simit ufalarsan artar, 10. bölümde komik sonu açar).
// Mini oyunlar: v1sira (geceyi sırala), v1ara (salonda iz). Süreli karar: a11.

export const bolum1 = {
  start: 'v1soguk',
  gorevler: [
    { id: 'v1_iz', ad: 'Son vapurun tanığı', alt: 'Bir yapımcı, kilitli bir kapı, yedi yolcu. Polis Kadıköy’de bekliyor. O zamana kadar gözün sende.',
      adimlar: [{ id: 'kemal', ad: 'Çaycıyla tanış' }, { id: 'iz', ad: 'Cesedin yanında bir iz bul' }, { id: 'saat', ad: 'Geceyi saat saat sırala' },
        { id: 'salon', ad: 'Sorgudan önce salona bak' }], gerek: 3,
      odul: { guven: { metin: +1 }, not: 'Metin sana daha çok güveniyor.' } }],
  nodes: {
    v1soguk: { set: 'vapur', mood: 'gergin', soguk: true, lines: [
      [N, 'Gece yarısını beş geçiyor. İnce belli bir bardak, tepside titriyor. Üç kesme şeker, yan yana.'],
      [N, 'Bir koridor, bir kapı, bir yedek anahtar. Anahtar kilitte iki kez dönüyor.'],
      [N, 'Kapı açılıyor ve tepsi yere düşüyor. Çay halıya yayılıyor, şekerler bir yana kaçıyor.'],
      [N, 'Bir saat önce o odadaki adam hâlâ bağırıyordu. Sen de iskelede ıslanıyordun.']],
      next: 'a1' },

    a1: { set: 'iskele', mood: 'gece', bolum: 'Bölüm 1 · Telsiz Sustu', on: ['metin'], delil: 'ihbar', lines: [
      [N, 'Bu gece son vapura yedi yolcu binecek, ama Kadıköy’e yalnızca altı kişi inecek.'],
      [N, 'Karaköy iskelesi. Kasım, saat on biri beş. Yağmur yatay yağıyor. Simitçi son iki simidi poşete atıp tezgâhı kapatıyor.'],
      [N, 'Sen {ad}, Kıyı Haber’in muhabirisin. Buraya bir e-posta yüzünden geldin. Gönderenin adı yok, altında imza yok.'],
      [N, 'Mesaj tek cümle: “Son vapur kimseyi beklemez; bu gece Cemal Ulubay her şeyi anlatacak. Karaköy, 23.15. Kapalı salon.”'],
      [N, 'Cemal Ulubay yirmi yıldır akşam dizilerinin patronu. Altı aydır setlerinde parası ödenmeyen ışıkçıların, sakatlanan işçilerin peşindesin; eksik olan tek şey onun ağzından çıkacak bir cümle.'],
      [N, 'Kalasın başında lacivert tulumlu genç bir adam halatı babaya sarıyor. Elleri gres içinde.'],
      ['metin', 'Son vapur bu. Binecek misin, bakacak mısın? Bakacaksan çay ocağı kapandı, haberin olsun.'],
      [N, 'İskelenin girişinde siyah bir araba duruyor, şemsiyeler açılıyor. En önde Cemal Ulubay yürüyor; koltuğunun altındaki kadife kesenin ağzından bronz bir vapur maketinin bacası görünüyor.']],
      ipucu: 'Bu gece ilk kime yaklaştığın, karanlıkta kimin yanında duracağını değiştirebilir.',
      choices: [
        { t: 'Cemal Ulubay’ın önüne çık, kendini tanıt.', to: 'a2', set: 'tanistin' },
        { t: 'Makiniste dön: “Bu kalabalık her gece mi biner?”', to: 'a2', set: 'metinle_bindin', guven: { metin: +1 } },
        { t: 'Simitçinin tentesinin altına çekil, kimin kime nasıl baktığını izle.', to: 'a2', set: 'izledin_karakoy' }] },

    a2: { set: 'iskele', mood: 'gece', on: ['cemal', 'metin', 'hayri'], lines: [
      [N, 'Cemal’in arkasında karısı Sevim, telefonuna gömülmüş oğlu Bora ve dizinin yeni yüzü Ece Dalgıç var. En arkada şemsiyesiz, koyu paltolu bir kadın kalın bir dosyayı göğsüne bastırıyor.'],
      ['cemal', 'Kıyı Haber. Işıkçıların avukatı sensin, değil mi?', 'tanistin'],
      [N, 'Cevap beklemiyor. Kalası geçerken omzunun üstünden söylüyor: “Vapur herkesin. Bin. Ama kapımı çalma.”', 'tanistin'],
      ['metin', 'Her perşembe. Adam bu vapuru kiralamış gibi biner. Kaptana para verir, yukarıdaki kapalı salonu açtırır.', 'metinle_bindin'],
      ['metin', 'Ben Metin, bu arada. Makinist. Motorun nabzını tutan.', 'metinle_bindin'],
      [N, 'Sevim kocasının şemsiyesine bir kez bile girmiyor. Şemsiyesiz kadın kalasın başında durup vapurun adına bakıyor. Dudakları kıpırdıyor.', 'izledin_karakoy'],
      [N, 'Kaptan Hayri köşkten inip Cemal’i köşkün dibindeki ahşap kapıya götürüyor. Pirinç tabelada eski harflerle “Birinci Mevki” yazıyor.'],
      ['cemal', 'Saat on ikiye kadar kimse rahatsız etmesin. Kim olursa olsun. Sevim, sen de.'],
      [N, 'Kilit içeriden iki kez dönüyor. Vapur düdüğünü çalıp iskeleden ayrılıyor.'],
      [N, 'Yolcu salonu yarı karanlık. Floresanların yarısı yanmıyor, yarısı titriyor. Tezgâhın arkasında pirinç bir çivi. Çivide “B. Mevki” yazan tek bir anahtar. Yedek anahtar.']],
      ipucu: 'Yanına oturduğun kişi bu gece senin gözün olacak.',
      choices: [
        { t: 'Sobanın yanındaki şemsiyesiz kadının yanına otur.', to: 'a3n', set: 'nazli_yaninda', guven: { nazli: +1 } },
        { t: 'Cam kenarında ezber yapan genç oyuncunun karşısına geç.', to: 'a3e', set: 'ece_yaninda', guven: { ece: +1 } },
        { t: 'En arkaya, mataralı oğlun bir sıra önüne otur.', to: 'a3b', set: 'bora_yaninda' }] },

    a3n: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Yanına oturuyorsun ve sobanın sıcağı yüzüne vuruyor. Kadın başını kaldırmadan defterini kapatıyor. Ama önce sayfanın sonuna kararlı, tek bir nokta koyuyor.'],
      ['nazli', 'Gazetecisin. Yüzünden belli. Gazeteciler yolcu gibi oturmaz; bir şey olacakmış gibi otururlar.'],
      ['nazli', 'Nazlı Erk. Senaristim. Yirmi yıldır Cemal Bey’in dizilerini yazarım.'],
      ['nazli', 'Jeneriklerde adımı ararsan bulamazsın. Küçük harflerle, en sonda, ışıkçıdan sonra.'],
      [N, 'Gülümsüyor, ama yalnızca ağzıyla. Paltosundan limon kabuğunu andıran, ondan da keskin bir koku geliyor: bergamot.']],
      ipucu: 'Nazlı adını yirmi yıldır kimseye söyletmemiş. Sana söyledi.',
      choices: [
        { t: '“Adınızı ben yazarım. Büyük harflerle.”', to: 'v1kemal', set: 'v1_nazli_ad', guven: { nazli: +1 } },
        { t: '“Yirmi yıl çok uzun. Neden bırakmadınız?”', to: 'v1kemal', set: 'v1_nazli_neden' }] },

    a3e: { set: 'vapur', mood: 'gece', on: ['ece'], lines: [
      [N, 'Karşısına oturuyorsun. Ece seni tanımaya çalışıyor, tanıyamıyor. Rahatlıyor.'],
      ['ece', 'Hayranı değilsin, değil mi? Hayranlar bu saatte vapura binmez. Gazetecisin.'],
      ['ece', 'Allahım. Bu gece olmaz.'],
      [N, 'Tırnaklarını yemiş. Sol elinin yüzük parmağında yeni çıkarılmış bir yüzüğün beyaz izi var, kulaklarında incecik gümüş damla küpeler.'],
      [N, 'Senaryonun kapağında yeni dizinin adı: “Kırk Bir.” Altına biri el yazısıyla not düşmüş: “Sahne 41 perşembe gecesi, salonda.”']],
      ipucu: 'Ece bir şeyden korkuyor. Neyden korktuğunu sorarsan kaçabilir.',
      choices: [
        { t: '“Korkma. Bu gece senin hakkında yazmıyorum.”', to: 'v1kemal', set: 'v1_ece_soz', guven: { ece: +1 } },
        { t: '“Sahne 41 ne? Bu gece burada mı çekiliyor?”', to: 'v1kemal', set: 'v1_ece_sahne' }] },

    a3b: { set: 'vapur', mood: 'gece', on: ['bora'], lines: [
      [N, 'Bir sıra önüne oturuyorsun. Arkandan matara kapağı dönüyor, konyak kokusu ensene geliyor.'],
      ['bora', 'Babamla röportaj yapmaya mı geldin? Kolay gelsin. Ben otuz bir yıldır deniyorum.'],
      [N, 'Telefonunu omzunun üstünden uzatıyor. Gönderen “Babam”: “BİNMEDİYSEN BİNME BORA PARA YOK KONUŞMAYACAĞIM”.'],
      ['bora', 'Babamın bütün mesajları böyle. Hep büyük harf, ne nokta var ne virgül. Bağırarak yazar.'],
      ['bora', 'Yarın vasiyetini değiştirecekmiş. Annem söyledi. Beni de, annemi de.']],
      ipucu: 'Bora babasının mesajlarını gösteriyor. Neden gösterdiğini düşün.',
      choices: [
        { t: '“Bunu bana neden gösteriyorsun?”', to: 'v1kemal', set: 'v1_bora_neden' },
        { t: 'Matarayı elinden al, kapağını kapat.', to: 'v1kemal', set: 'v1_bora_matara' }] },

    v1kemal: { set: 'vapur', mood: 'gece', on: ['kemal'], adim: 'v1_iz.kemal', lines: [
      [N, 'Nazlı kalemini kaldırıp bekliyor. “Bakarız” diyor sonunda, ama defterini sana doğru biraz açık bırakıyor.', 'v1_nazli_ad'],
      [N, 'Nazlı uzun süre camdan dışarı bakıyor. “Bazı insanlar bir vapuru kaçırır” diyor, “ben yirmi yıl önce birini kaçırdım. Hâlâ iskelede bekliyorum.”', 'v1_nazli_neden'],
      [N, 'Ece’nin omuzları biraz iniyor. Senaryoyu kucağına bırakıp ilk kez gözünün içine bakıyor.', 'v1_ece_soz'],
      [N, 'Ece senaryoyu kapatıp çantasına sokuyor. “Bir sahne” diyor, “o kadar.”', 'v1_ece_sahne'],
      [N, 'Bora omuz silkiyor. “Biri görsün istedim” diyor. “Yarın ne olursa olsun, babamı böyle hatırlayacağım.”', 'v1_bora_neden'],
      [N, 'Bora bir an sana bakakalıyor, sonra gülüyor. Matarayı geri istemiyor.', 'v1_bora_matara'],
      [N, 'Büfede semaver fokurduyor. Kemal Usta üç parmaklı eliyle demliği çeviriyor, damla düşürmüyor. Sormadan önüne bir bardak koyuyor, yanına da iki şeker.'],
      ['kemal', 'İki. Biliyordum. Bir alan sinirlidir, üç alan Cemal Bey’dir. İki alan, işini yapan.'],
      ['kemal', 'Bu da onun. İnce belli, üç şeker. On altı yıldır aynı bardak. Bir gün de “eline sağlık” demedi.'],
      [N, 'Camın dışında, köşkün korkuluğunda tek ayaklı bir martı. Kemal Usta “Fikret yine bindi” diye mırıldanıp tezgâhın altından son simidi çıkarıyor.']],
      ipucu: 'Kemal Usta bu vapurun bütün müdavimlerini tanır. Biletsizleri de.',
      choices: [
        { t: 'Simidi ikiye böl, yarısını camın dışına, Fikret’e uzat.', to: 'a4', set: 'v1_fikret', guven: { fikret: +1 } },
        { t: '“Usta, sağ elin. 2009, ışık direği. Dosyamda varsın.”', to: 'a4', set: 'v1_kemal_dosya' },
        { t: 'Bir şey sorma. Çayını iç, bardağı kendin yıka.', to: 'a4', set: 'v1_kemal_sus' }] },

    a4: { set: 'vapur', mood: 'gece', on: ['kemal', 'nazli'], lines: [
      [N, 'Martı simidi havada kapıyor ve kanadını bir kez açıp kapatıyor. Kemal Usta’nın bıyığının ucu kıpırdıyor.', 'v1_fikret'],
      ['kemal', 'Dosyanda varım demek. İyi. Bir yerde varmışım bari. Jenerikte yoktum.', 'v1_kemal_dosya'],
      [N, 'Bardağı yıkayıp ters çeviriyorsun. Kemal Usta bir şey demiyor ama bezini sana uzatıyor.', 'v1_kemal_sus'],
      [N, 'On biri yirmi iki. Kemal Usta tepsiye ince belli bir bardak ve üç kesme şeker koyup koridora dönüyor. İki dakika sonra boş tepsiyle geri geliyor.'],
      ['kemal', 'Telefonda. Bağırıyor. “Yirmi yıl oldu, kimse hatırlamıyor” diyor.'],
      ['kemal', 'Çayına bakmadı bile. Gece yarısı bir tane daha istedi.'],
      [N, 'Sobanın yanında Nazlı’nın telefonu titriyor. Ekranda isim yok, tek bir harf var. İki dakika hiç konuşmadan dinliyor, sonra yalnızca “Tamam” deyip kapatıyor.'],
      [N, 'Birinci Mevki koridorun sonunda, on adım. E-posta “bu gece her şeyi anlatacak” diyordu. Adamın kendisi ise gece yarısına kadar kimseyi görmek istemediğini söyledi.']],
      ipucu: 'Kapıyı çalarsan bir ses duyarsın. Yazarsan bir iz bırakırsın.',
      choices: [
        { t: 'Koridora çık, kapıyı çal.', to: 'a4k', set: 'kapiyi_caldin' },
        { t: 'Kapıyı çalma, ona kısa bir mesaj yaz.', to: 'a4m', set: 'mesaj_attin' }] },

    a4k: { set: 'vapur', mood: 'gergin', on: ['cemal'], delil: 'nazli_bekleniyor', lines: [
      [N, 'Koridorun halısı ıslak ayak izleriyle kararmış. Kapının altından sarı bir ışık sızıyor. İçeriden Cemal’in sesi geliyor.'],
      [N, '“Güverteden gel dedim. Koridorda Sevim görür.” Sonra sessizlik. Telefon masaya bırakılıyor. İki kez tıklatıyorsun.'],
      ['cemal', 'Kim o? Ece, sen misin yine?'],
      [N, 'Adını, gazeteden olduğunu, beş dakika istediğini söylüyorsun.'],
      ['cemal', 'Bir de sen mi? Bu gece herkes mi kapımda? Git, Nazlı’ya söyle, cevabım aynı.'],
      [N, 'Bir sandalye çekiliyor, sonra hiçbir ses gelmiyor. Saatine bakıyorsun: on biri yirmi dört.']],
      next: 'a5' },

    a4m: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Numarasını aylar önce bir set işçisinden almıştın. Hiç cevap vermemişti. Yine de yazıyorsun: “Vapurdayım. Salonunuzun on adım ötesindeyim. Beş dakikanızı istiyorum. Işıkçılar için.”'],
      [N, 'On biri yirmi dört. İki gri tik, sonra ikisi de maviye dönüyor. Okudu.'],
      [N, 'Ekranda “yazıyor” beliriyor, kayboluyor, bir daha beliriyor. Cevap gelmiyor.']],
      next: 'a5' },

    a5: { set: 'vapur', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'On biri yirmi sekiz. Fırtına vapurun böğrüne omuz atıyor, salon sağa yatıyor. Bardaklar kayıyor, Fehime Teyze’nin filesinden üç mandalina sıraların altına yuvarlanıyor.'],
      [N, 'Nazlı ayağa kalkıp paltosunu düzeltiyor. Bir an etrafına bakınıyor, sonra dosyasını senin dizine bırakıyor.'],
      ['nazli', 'Midem. Bu vapurlar her seferinde. Lavaboya gidiyorum. Dosyama göz kulak olur musun?'],
      [N, 'Arkasından bakıyorsun. Önce lavabo koridoruna değil, salonun arka kapısına yürüyor. Sonra fikrini değiştirip koridora dönüyor. Belki de sana öyle geliyor.'],
      [N, 'Dosya dizinde ağır duruyor ve bergamot kokuyor. Lastiği gevşek; kenarından sararmış, daktiloyla yazılmış sayfalar taşıyor.']],
      soru: 'Nazlı’nın dosyasını açacak mısın?',
      ipucu: 'Bir senaristin dosyasında bu gecenin cevabı olabilir. Ama sana emanet edildi.',
      choices: [
        { t: 'Lastiği kaldır, ilk sayfaya bak. Kimse görmüyor.', to: 'a5b', set: 'k1_dosya_bak', delil: 'ilk_cumle',
          buyuk: 'Nazlı’nın dosyasını açtın. Sayfaların sırası değişti.' },
        { t: 'Dosyaya dokunma. Emanet emanettir.', to: 'a5b', set: 'k1_dosya_kapali', guven: { nazli: +1 },
          buyuk: 'Nazlı’nın dosyasını açmadın. Bunu fark edecek.' }] },

    a5b: { set: 'vapur', mood: 'gergin', on: ['ece', 'bora', 'sevim'], lines: [
      [N, 'İlk sayfada büyük harflerle “SON VAPUR · Roman” yazıyor. Altındaki ilk cümleyi okuyunca elin donuyor: “Son vapur kimseyi beklemez.” Sana gelen e-postanın ilk cümlesi bu.', 'k1_dosya_bak'],
      [N, 'Sayfaları aceleyle yerine sokuyorsun. Biri ters girmiş olabilir; düzeltecek vaktin yok.', 'k1_dosya_bak'],
      [N, 'Dosyayı kapalı tutuyorsun. Ellerini üstüne koyup bekliyorsun; lastik bir kez bile kaymıyor.', 'k1_dosya_kapali'],
      [N, 'Ece arka kapıdan giriyor. Sırılsıklam, rimeli akmış. Koyu vişne rujunun bir yanı silinmiş, çenesine kaymış. Kimseye bakmadan yerine oturup elini kulağına götürüyor.'],
      ['bora', 'Ne o yıldız hanım? Babam sözleşmeni yırttı mı, yoksa sen mi onunkini?'],
      ['sevim', 'Bora. Sus.'],
      [N, 'Altı dakika sonra Nazlı dönüyor. Saçları ıslak. Kulaklarının arkasından boynuna su iniyor. Ama lavabo vapurun içinde, koridorun ortasında.']],
      ipucu: 'İçeride bir lavabodan dönen birinin saçı ıslanmaz.',
      choices: [
        { t: '“Saçlarınız ıslanmış.”', to: 'a6n', set: 'v1_sac_sordun', delil: 'islak_sac' },
        { t: 'Bir şey deme, dosyayı uzat. Ellerine bak.', to: 'a6n', set: 'v1_ellere_baktin', delil: 'islak_sac' }] },

    a6n: { set: 'vapur', mood: 'gergin', on: ['nazli'], lines: [
      ['nazli', 'Lavabonun penceresi açıkmış. Rüzgâr içeriyi yağmurla doldurmuş. Bu vapurda hiçbir şey kapanmıyor.', 'v1_sac_sordun'],
      [N, 'Elleri hiç titremiyor. Dosyayı alırken parmağı lastiğin altında bir an duruyor.', 'v1_ellere_baktin'],
      [N, 'Peçeteyle boynunu siliyor, sonra peçeteyi dört kez katlayıp kenarlarını tırnağıyla bastırıyor ve cebine koyuyor.'],
      [N, 'Dosyayı açıp sayfaları parmağıyla sayıyor. Bir sayfada duruyor, onu düzeltiyor. Sana bakmıyor.', 'k1_dosya_bak'],
      ['nazli', 'Teşekkür ederim. Bu vapurda emanete bakan son kişi sensin herhalde.', 'k1_dosya_kapali'],
      [N, 'On biri otuz sekiz. Ayağının altındaki o tanıdık titreşim, vapurun kalbi, bir kez takılıyor. İki kez. Ve duruyor. Floresanlar sönüp yanıyor.'],
      [N, 'Metin elinde kocaman bir fenerle salondan koşarak geçiyor. “Kimse ayağa kalkmasın! Motor sustu, yakıt borusu olabilir!” Kapıda durup gözleriyle seni buluyor.']],
      ipucu: 'Fırtınada dışarıda olan görür. İçeride kalan dinler.',
      choices: [
        { t: 'Metin’in peşinden güverteye çık.', to: 'a7g', set: 'guvertede', guven: { metin: +1 } },
        { t: 'Salonda kal. Floresan titrerken yüzleri izle.', to: 'a7s', set: 'izledin', delil: 'islak_ayakkabi' }] },

    a7g: { set: 'vapur_guverte', mood: 'gece', on: ['metin', 'hayri'], lines: [
      ['metin', 'Halatı tut. Bırakma. Ben söyleyince sar.'],
      [N, 'Halatı tutuyorsun ve avuçların alev alev yanıyor. Metin zinciri çözüyor, çapa gürültüyle denize iniyor. Vapur bir silkinip yerinde kalıyor.'],
      [N, 'Yukarıda, köşkün camında Kaptan Hayri telsizin ahizesini ağzına dayamış bağırıyor. Ahizenin kablosu kopuk gibi sallanıyor.'],
      [N, 'Köşkün dibinde Birinci Mevki’nin güverteye açılan ikinci kapısı: sürgülü, camlı. Kapı aralık. Perdesi dışarı taşmış, bayrak gibi çırpınıyor.'],
      ['metin', 'Cemal Bey kapıyı açık bırakmış. Sayfaları uçacak, sonra bizi suçlar.'],
      [N, 'Metin kapıyı itip kapatıyor ama sürgü dışarıdan oturmuyor. Elini saçına uzatacak gibi oluyor, gresi görüp vazgeçiyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Tamam!', y: 1, cevap: 'Aferin. Sıkı tut.' }, { t: '(halata sarıl)', y: 0 }, { t: 'Ben gazeteciyim!', y: -1, cevap: 'Bu gece tayfasın.' }] }],
      next: 'a8' },

    a7s: { set: 'vapur', mood: 'gergin', on: ['sevim', 'bora', 'ece'], lines: [
      [N, 'Floresan her sönüşte salon başka bir fotoğrafa dönüyor. Sevim telefona fısıldıyor: “Yarın sabah dokuzda. Evet. İmzalamadan önce.”'],
      [N, 'Bora kalkıp matarayı cebine sokuyor ve koridora yürüyor. Üç dakika sonra bembeyaz bir yüzle geri geliyor; süet ayakkabılarının burnundan su damlıyor.'],
      [N, 'Koridor kupkuru. Ece camdan dışarı bakıyor, bir eli kulağında.']],
      next: 'a8' },

    a8: { set: 'vapur', mood: 'gece', on: ['sevim', 'nazli', 'kemal'], lines: [
      [N, 'On biri elli. İki telefon aynı anda titriyor: Sevim’inki ve Nazlı’nınki. Sevim ekrana bakıp kaşlarını kaldırıyor, herkes duysun diye okuyor.'],
      ['sevim', '“Kapıyı kilitledim; kimse gelmesin. Sahne kırk biri bitiriyorum. Rüzgâr sayfaları alıyor.”'],
      ['sevim', 'Tamam Cemal. Sen bilirsin Cemal. Kim geliyor ki zaten?'],
      ['nazli', 'Bana da. Demek bitirmek üzere. Sahne kırk bir, ikinci perdenin sonu. Bilirim; ben yazdım.'],
      ['kemal', 'Gece yarısı çayını istedi. Rüzgâr sayfaları alıyorsa kapıyı kapatsın, ben ne diyeyim.'],
      [N, 'Salon rahatlıyor. Adam yukarıda. Kızgın, kibirli, ama sağ. Bir tek senin kulağına bir şey takılıyor.']],
      ipucu: 'Bir mesajı kimin yazdığını bazen tek bir işaret söyler.',
      choices: [
        { t: 'Sevim Hanım’a yaklaş: “Mesajı görebilir miyim?”', to: 'a8a', set: 'mesaji_gordun', delil: 'noktali_virgul' },
        { t: 'Mesajı alan ikinci kişinin, Nazlı’nın yüzüne bak.', to: 'a8b', set: 'nazli_yuzu' },
        { t: 'Koridora çık, kapalı salonun kapısına seslen.', to: 'a8c', set: 'seslendin' }] },

    a8a: { set: 'vapur', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Sevim sana böceğe bakar gibi bakıyor. Sonra omuz silkip telefonu uzatıyor. Üstünde dünkü bir mesaj daha: “AKŞAM GELMİYORUM YEMEĞİ BEKLEME”. Hepsi büyük harf. Tek bir noktalama yok.'],
      [N, 'Bu gecenin mesajında ise küçük harfler, noktalar ve “kilitledim” kelimesinden sonra minicik, kıvrık bir işaret var. Noktalı virgül.'],
      ['sevim', 'Ne bakıyorsun öyle? Asistanına yazdırmıştır. Cemal ömründe virgül koymadı, noktalı virgülün ne olduğunu bilmez.'],
      [N, 'Asistanı bu vapurda değil. Telefon kendi düzeltiyorsa dünkü mesajı neden düzeltmedi?']],
      next: 'a9' },

    a8b: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Herkes Sevim’e bakarken sen Nazlı’ya bakıyorsun. Telefonu titrediğinde ekrana bakmadan önce saatine baktı. Sonra telefona.'],
      [N, 'Sonra başını salladı. Bir şeyin tam olması gereken saatte olduğunu gören biri gibi.'],
      [N, 'Göz göze geliyorsunuz. Gülümsüyor.'],
      ['nazli', 'Yorgunsun. Bu saatte herkes her şeyden şüphelenir. Bir çay iç. Kemal Usta’nın çayı iyi gelir.']],
      next: 'a9' },

    a8c: { set: 'vapur', mood: 'gergin', lines: [
      [N, 'Kapının altından hâlâ sarı ışık sızıyor. İçeriden kâğıt hışırtısı geliyor. “Cemal Bey” diyorsun, “mesajınızı aldık. Bir şeye ihtiyacınız var mı?”'],
      [N, 'Ses yok. Ne küfür ne sandalye gıcırtısı. Bir dakika önce mesaj yazan adam tek kelime etmiyor. Kolu yokluyorsun. Kilitli.']],
      next: 'a9' },

    a9: { set: 'oda', mood: 'gergin', on: ['sevim', 'bora', 'nazli', 'kemal'], lines: [
      [N, 'Gece yarısını beş geçe Kemal Usta ikinci çayı koridora götürüyor. Sonra tepsinin yere düşüşü, cam sesi ve bir çığlık. Kemal Usta’nın sesi ama çok küçük bir çocuk gibi.'],
      [N, 'Birinci Mevki’nin kapısı ardına kadar açık, kilitte çividen alınmış yedek anahtar sallanıyor. Güverteye açılan sürgülü kapının perdesi içeri şişip iniyor.'],
      [N, 'Cemal Ulubay masayla koltuk arasında, yüzükoyun. Gri saçlarının arasında koyu bir leke var, başının yanında bronz vapur ödülü duruyor.'],
      ['sevim', 'Cemal?'],
      ['bora', 'Baba. Baba, kalk. Şaka yapıyor. Bu da bir sahne, değil mi? Nazlı, söyle!'],
      [N, 'Nazlı kapının eşiğinde duruyor, içeri girmiyor. Kaptanın ağır adımları merdivende. Kaptan gelince bu oda kapanacak.']],
      sure: 12, soru: 'Kaptan gelmeden neye bakıyorsun?',
      ipucu: 'Bir bakışlık vaktin var. Ne gördüğün, kimden şüphelendiğini belirleyecek.',
      choices: [
        { t: 'Masadaki dağınık senaryo sayfalarına bak.', to: 'a9a', set: 'sayfalara_baktin', delil: 'sahne41', adim: 'v1_iz.iz' },
        { t: 'Dokunulmamış çay bardağına eğil.', to: 'a9b', set: 'caya_baktin', delil: 'soguk_cay', adim: 'v1_iz.iz' },
        { t: 'Aralık duran güverte kapısına ve yere bak.', to: 'a9c', set: 'kapiya_baktin', delil: 'topuk_izi', adim: 'v1_iz.iz' },
        { t: 'Donup kal. Gözünü cesetten ayıramıyorsun.', to: 'a10', set: 'v1_dondun', varsayilan: true }] },

    a9a: { set: 'oda', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'En üstteki sayfada “Sahne 41. Gece. Son vapur. Kapalı salon” yazıyor. Altında: “Yapımcı yere yığılır. Herkes onu ölü sanır. Rüzgâr sayfaları alıyor.”'],
      [N, 'Kenarda iki ayrı el yazısı var. Biri büyük, eğri, hepsi büyük harf: “BU SAHNE BENİM.” Öbürü küçük, dik, düzenli.'],
      ['nazli', 'Kırk birinci sahne. Final sahnesiydi. Ben yazdım, o imzaladı.']],
      next: 'a10' },

    a9b: { set: 'oda', mood: 'gergin', on: ['kemal'], lines: [
      [N, 'Çayın yüzeyi incecik bir zarla kaplanmış, buz gibi. Üç şeker tabakta duruyor, kaşık kuru.'],
      ['kemal', 'Her perşembe bardağı koyar koymaz üç şekeri atar, karıştırır. On altı yıldır hep böyle.'],
      ['kemal', 'Ben bu çayı on biri yirmi ikide koydum. Bir yudum almamış.'],
      [N, 'Ama on biri ellide mesaj yazmış. Çayını karıştırmaya vakti olmayan adam, mesajına noktalama koymaya vakit bulmuş.', 'delil_noktali_virgul']],
      next: 'a10' },

    a9c: { set: 'oda', mood: 'gergin', on: ['ece'], lines: [
      [N, 'Kapının önü sırılsıklam. Kapıdan masaya halıda ıslak izler: küçük, dar, burnu geniş, arkası tek bir nokta. İnce topuklu bir ayakkabı.'],
      [N, 'Başını kaldırıyorsun. Kapının eşiğinde Ece. İnce topuklu çizmelerinden su damlıyor. Bir adım geri çekilip kalabalığın arkasında kayboluyor.']],
      next: 'a10' },

    a10: { set: 'vapur', mood: 'gergin', on: ['hayri', 'metin'], lines: [
      [N, 'Kaptan Hayri odayı boşaltıyor. Kapıyı kendi anahtarıyla kilitleyip anahtarı göğüs cebine koyuyor, düğmesini ilikliyor. Kemal Usta yedek anahtarı herkesin gözü önünde pirinç çiviye geri asıyor. Eli titriyor.'],
      ['hayri', 'Telsiz yok. Bozuk. Bir kere düştü hat, polise ulaştım. Kadıköy iskelesinde bekleyecekler.'],
      ['hayri', 'Motor çalışana kadar buradayız. Kimse salondan çıkmayacak.'],
      ['metin', 'Kaptanım, polis iskelede bekleyecekse vardığımızda herkes hikâyesini ezberlemiş olur. Burada soru sormayı bilen bir kişi var.'],
      [N, 'Herkes sana dönüyor. Kaptan uzun uzun bakıyor.'],
      ['hayri', 'Gazeteci. Peki. Ama ben de dinleyeceğim. Ve kimseyi suçlamayacaksın; suçlamayı polis yapar.']],
      next: 'v1sira' },

    v1sira: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Boş bir sıraya oturup defterini açıyorsun. Yazı titremesin diye kalemi sıkı tutuyorsun. Önce saatler.']],
      ipucu: 'Saatler yalan söylemez, insanlar söyler. Neyin neyden önce olduğunu bilirsen yalanı yakalarsın.',
      oyun: { tur: 'sira', soru: 'Bu gece ne zaman ne oldu? Sırayla yaz.', hata: 3,
        kartlar: ['Cemal salona girip kapıyı içeriden kilitliyor', 'Kemal Usta ilk çayı götürüyor', 'Fırtına çıkıyor, senarist lavaboya gidiyor', 'Motor duruyor, vapur denizin ortasında kalıyor', 'İki telefona aynı mesaj düşüyor', 'Kemal Usta yedek anahtarla kapıyı açıyor'],
        sonucMetni: { dogru: 'Saat saat, dakika dakika. On biri elliyle gece yarısı arasında on beş dakikalık bir boşluk var.', yanlis: 'Saatler birbirine giriyor. Defterin yarısı karalama. Yine de bir şey göze batıyor.' } },
      choices: [
        { t: 'Geceyi sıraladın.', to: 'a10b', sonuc: 'dogru', set: 'v1_sira_tam', adim: 'v1_iz.saat' },
        { t: 'Saatleri kabaca yazdın.', to: 'a10b', set: 'v1_sira_kaba' }] },

    a10b: { set: 'vapur', mood: 'gece', on: ['metin'], lines: [
      [N, 'On biri ellide mesaj geldi, gece yarısını beş geçe kapı açıldı. O on beş dakikada herkes buradaydı.', 'v1_sira_tam'],
      [N, 'Metin yanına çömelip defterin yanına bir çay koyuyor, şekerleri tabağa diziyor. İki tane. Sormamış, tahmin etmiş.'],
      ['metin', 'Kaptana kızma. Yirmi yıl önce bu vapurda bir kaptan daha öldü, dümende. O zamandan beri kasım gecelerini sevmez.'],
      ['metin', 'Bir de şunu bil. Telsiz bu gece bozulmadı. Üç haftadır bozuk. Sorarsan bu gece bozuldu der.'],
      [N, 'Kalkarken parmağıyla defterindeki bir saate dokunuyor: on biri elli. Sonra makine dairesine iniyor.']],
      next: 'v1ara' },

    v1ara: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Kaptan kapıda kollarını kavuşturmuş duruyor. Kimse salondan çıkamıyor, ama salonun içinde yürümek yasak değil.']],
      ipucu: 'İnsanlar susar, eşyalar susmaz. Kimin nerede oturduğuna, neyi nerede unuttuğuna bak.',
      oyun: { tur: 'ara', soru: 'Sorgudan önce salonda ne var, ne yok?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_sira', ad: 'Saksıların yanı', t: 'Saksıların yanındaki koltukta dosya, defter ve dolma kalemden bir kule. En üst sayfanın sonunda tek, kararlı bir nokta.' },
          { yer: 'can', ad: 'Mor lambanın altı', t: 'Mor lambanın altındaki küllükte ıslak bir izmarit var. Filtresinde koyu kırmızı ruj. Biri güverteden döndü ve bunu attı.' },
          { yer: 'koridor', ad: 'Merdiven', t: 'Islak merdivenin ortasında gümüş bir matara kapağı duruyor. Matara Bora’nın cebinde, kapağı burada. Acelesi varmış.' },
          { yer: 'saat', ad: 'Hoparlör', bos: true, t: 'Hoparlör cızırdıyor ama anons yok. Bu gece herkes saate telefonundan bakıyor.' },
          { yer: 'sag_sira', ad: 'Koltuklar', bos: true, t: 'Koltuğun altında bir mandalina var. Fehime Teyze’nin. Bu gece kaybolan tek şey bu olsaydı keşke.' }],
        sonucMetni: { tamam: 'Bir nokta, bir ruj, bir matara kapağı. Herkes bu salonda bir iz bırakmış.', eksik: 'Kaptan öksürüyor: “Gazeteci, otur artık.” Turun yarım kalıyor.' } },
      choices: [
        { t: 'Salona baktın.', to: 'hub1', sonuc: 'tamam', set: 'v1_salon_tam', adim: 'v1_iz.salon' },
        { t: 'Salona şöyle bir göz attın.', to: 'hub1', set: 'v1_salon_yarim' }] },

    hub1: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Dört şüpheli salonun dört ayrı köşesine dağılmış. Jeneratör homurdanıyor; ışıklar her an gidebilir. Ancak ikisiyle konuşmaya vaktin var.']],
      soru: 'Kiminle başlayacaksın?',
      ipucu: 'Kime önce sorduğun, kimin hikâyesini ezberlemeye vakit bulacağını belirler.',
      choices: [
        { t: 'Ece Dalgıç: cam kenarında, eli kulağında.', to: 'q_ece', set: 'sorgu_ece' },
        { t: 'Sevim Ulubay: en önde, dimdik.', to: 'q_sevim', set: 'sorgu_sevim' },
        { t: 'Bora Ulubay: boş matarasıyla.', to: 'q_bora', set: 'sorgu_bora' },
        { t: 'Kemal Usta: çay ocağının başında.', to: 'q_kemal', set: 'sorgu_kemal' }] },

    hub2: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Jeneratör bir kez öksürüyor ve floresanlar titreşip toparlanıyor. Bir konuşmaya daha vaktin var.']],
      ipucu: 'İkinci konuşma çoğu zaman birincinin yalanını ortaya çıkarır.',
      choices: [
        { t: 'Ece Dalgıç ile konuş.', to: 'q_ece', set: ['sorgu_ece', 'ikinci'], if: '!sorgu_ece' },
        { t: 'Sevim Ulubay ile konuş.', to: 'q_sevim', set: ['sorgu_sevim', 'ikinci'], if: '!sorgu_sevim' },
        { t: 'Bora Ulubay ile konuş.', to: 'q_bora', set: ['sorgu_bora', 'ikinci'], if: '!sorgu_bora' },
        { t: 'Kemal Usta ile konuş.', to: 'q_kemal', set: ['sorgu_kemal', 'ikinci'], if: '!sorgu_kemal' }] },

    q_ece: { set: 'vapur', mood: 'gece', on: ['ece'], delil: 'kupe', lines: [
      ['ece', 'Salona girmedim. Biliyorum, soracaksın. Girmedim. Güvertede sigara içtim. İki tane.'],
      [N, 'Sol kulağı boş. Sağda gümüş damla küpe sallanıyor. Sol kulak memesi biri çekiştirmiş gibi kızarmış.'],
      ['ece', 'Düşürdüm. Güvertede, rüzgârda. Olur böyle şeyler.'],
      ['ece', 'O adam bana iki milyonluk dava açacaktı, başka bir platformla imzaladım diye. Ölmesine sevindiğimi de söyleyebilirim. Ama sevinmek öldürmek değil.'],
      [N, 'Sesi kırılıyor, toparlanıyor. Yüzünü cama çeviriyor.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    q_sevim: { set: 'vapur', mood: 'gece', on: ['sevim'], delil: 'vasiyet', lines: [
      ['sevim', 'Otuz iki yıl evli kaldım. Sorularını biliyorum. Nefret ediyor muydum? Ediyordum. Otuz yıldır her sabah.'],
      [N, 'Eldivenini çıkarıyor. Yüzük parmağında alyans yok, yerinde ince beyaz bir çizgi var.'],
      ['sevim', 'Dün avukatını aramış. Yarın vasiyetini değiştirecekmiş. Benim ve Bora’nın payı bir vakfa gidecekmiş. Cemal hayır işi yapmazdı.'],
      ['sevim', 'Benim avukatım da yarın dokuzda boşanma dilekçesini verecekti. Artık hiçbirimizin acelesi yok.'],
      [N, 'Telefonunu çantasına koyuyor. Konuşma bitti.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    q_bora: { set: 'vapur', mood: 'gece', on: ['bora'], lines: [
      ['bora', 'Hiçbir yere gitmedim. Babamın kapısına da gitmedim. Gitsem açmazdı zaten.'],
      [N, 'Ayakkabılarına bakıyorsun: açık kahve, İtalyan süet, sırılsıklam.'],
      ['bora', 'Ayakkabı mı? Güverteye çıktım. Hava almaya. Herkes hava alıyor bu gece.'],
      ['bora', 'Borcum var, evet. Yarın beni vasiyetinden silecekti. Tebrikler, gazeteci: motif buldun. Yaz.'],
      [N, 'Yalan söylerken gözünü kırpmıyor. Kırpmamak için o kadar uğraşıyor ki gözleri sulanıyor.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    q_kemal: { set: 'vapur', mood: 'gece', on: ['kemal'], lines: [
      ['kemal', 'Ne gördüysem söylerim. Görmediğimi söylemem.'],
      ['kemal', 'On biri yirmi ikide çayı götürdüm. Kapıyı kendisi açtı, beni içeri aldı, arkamdan yine kilitledi. Telefondaydı.'],
      ['kemal', 'Gece yarısı ikincisini götürdüm. Kapı kilitli. Seslendim. Ses yok. Yedek anahtarı çividen aldım. Gerisini gördün.'],
      [N, 'Bezi pırıl pırıl bardağın içinde bir tur daha döndürüyor.'],
      ['kemal', 'On altı yılda bir kere bile “Kemal” demedi. “Çaycı” derdi. Ustalık da bende kalmadı ya.']],
      route: [['ikinci', 'a11'], ['', 'hub2']] },

    a11: { set: 'vapur', mood: 'gergin', on: ['metin', 'hayri'], lines: [
      [N, 'Saat biri on geçiyor. Jeneratör bir kez daha öksürüyor, bu sefer toparlanmıyor. Floresanlar turuncuya, sonra bal rengine dönüyor.'],
      ['metin', 'Kaptanım, jeneratör gidiyor. Akü bitti. Aşağıda bana bir el lazım, bir de fener tutacak biri. Beş dakika karanlık olacak.'],
      ['hayri', 'Herkes yerinde kalacak. Ben kapıdayım.'],
      [N, 'Metin sana bakıyor, kapıyı kapatmadan bir an bekliyor. Montun sıranın arkasında asılı; yedek anahtar pirinç çivide.']],
      sure: 10, soru: 'Işıklar gitmek üzere. Nerede olacaksın?',
      ipucu: 'Karanlıkta yanında olan, sonra senin tanığın olur. Yanında olmayan ise bir şey yapar.',
      choices: [
        { t: 'Metin’in peşinden makine dairesine in.', to: 'a12m', set: ['metinle_gittin', 'k1_metinle'], guven: { metin: +1 },
          buyuk: 'Karanlıkta Metin’in yanındaydın. Salonda olanı görmedin.' },
        { t: 'Salonda kal. Gözün yedek anahtarda olsun.', to: 'a12s', set: ['salonda_kaldin', 'k1_salonda'], delil: 'bergamot', varsayilan: true,
          buyuk: 'Karanlıkta salonda kaldın. Montunun yanından geçen eli hissettin.' }] },

    a12m: { set: 'vapur_guverte', mood: 'gece', on: ['metin'], lines: [
      [N, 'Makine dairesinin merdiveni demir, dik, ıslak. On dördüncü basamakta ışıklar gidiyor; geriye yalnızca fenerin yuvarlak ışığı kalıyor.'],
      ['metin', 'Elini ver. Korkma. Bu merdivenleri gözüm kapalı inerim.'],
      [N, 'Avucu sıcak, nasırlı, gresli. Merdiven bitince bile bir an bırakmıyor.'],
      ['metin', 'Sen niye bindin bu vapura? Röportaj için kimse bu havada denize çıkmaz.'],
      [N, 'İsimsiz e-postayı anlatıyorsun: son vapur kimseyi beklemez. Fenerin ışığı titriyor.'],
      ['metin', 'O sözü bu vapurda bir kişi söylerdi. Ben çocuktum o zaman; babam bu vapurda tayfaydı. Sonra anlatırım. Şimdi kolu tut.'],
      [N, 'Yukarıdan, karanlıktan koşan topukların sesi. Sonra başka bir adım. Daha yavaş, daha emin. Üç deyince jeneratör dönüyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Haber için.', y: 0, cevap: 'Haber için. Peki.' }, { t: 'Sen niye bu vapurdasın?', y: 1, ifade: 'gulumse', cevap: 'Babamın vapuru bu. Bir yere gidemedim.' }, { t: 'Seni ilgilendirmez.', y: -1, cevap: 'Haklısın. Tut şunu.' }] }],
      next: 'a13' },

    a12s: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Bir saniye sonra ışıklar gidiyor. Kapkaranlıkta tezgâhın yanından tek, keskin bir şıkırtı geliyor: bir anahtar çividen kayıyor.'],
      [N, 'İnce topuklar koşuyor, arka kapı açılıp kapanıyor. Sonra çok yakında başka bir hareket oluyor; biri senin sıranın yanından yavaşça geçiyor.'],
      [N, 'Topuksuz. Asılı montun hışırdıyor, biri omuz atmış gibi. Yağmur ve bergamot kokusu geçiyor.'],
      [N, 'Elini uzatıyorsun. Avucunda hiçbir şey yok. Montunun yakası yerinde. Ağırlığı aynı mı? Bilmiyorsun.']],
      next: 'a13' },

    a13: { set: 'oda', mood: 'gergin', on: ['hayri', 'metin'], son: true, lines: [
      [N, 'Işıklar yanıyor. Pirinç çivi boş, yedek anahtar yok. Cam kenarı da boş; Ece’nin senaryosu sırada açık duruyor.'],
      [N, 'Sobanın yanında Nazlı oturuyor, defteri dizinde. Saçı kurumuş, elleri kucağında.'],
      [N, 'Kaptanla birlikte koridora koşuyorsun. Birinci Mevki’nin kapısı ardına kadar açık, kilitte anahtar yok. Masanın ortasındaki telefon da yok.'],
      [N, 'Güverteye açılan kapının dışında, ıslak tahtada ince topuklu tek bir çizme yan yatmış. Köşkün korkuluğunda Fikret gözünü kırpmadan sana bakıyor.', '!k1_metinle'],
      [N, 'Güverteye açılan kapının dışında, ıslak tahtada ince topuklu tek bir çizme yan yatmış. Arkanda Metin nefes nefese duruyor.', 'k1_metinle'],
      ['metin', 'Telefon. Telefon neredeydi?']],
      gelecek: 'Ece nerede? Telefon kimde? Ve karanlıkta montunun yanından geçen o el neden durdu?' }
  }
};
