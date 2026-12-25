import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 4: "Gaz Kokusu"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: apartman (merdiven, gece), sokak (karlı sokak, tahliye), kafe (sabah kahvecisi), ev (akşam).
// KARAKTERLER: arda, bulent, ceren, yigit, kaan, selin.
// Okunan önceki bayraklar: gece_ceren / gece_arda / gece_dost, anakart_al / anakart_birak, delil_fatura, hesap_gul / hesap_savun / hesap_sus,
//   dm_sil_ozur / dm_sil / dm_yok, is_hesap / is_reklam / is_roman, selin_hayir / selin_zaman / selin_metin, kaan_ceren / kaan_brosur.
// Bu bölümün bayrakları:
//   ara_187 / ara_ceren / ara_ikisi                ilk arama
//   yukari_ceren / yukari_komsu / yukari_cek       Ceren yukarı çıkarken
//   kaan_savun / kaan_kayit / kaan_sus2            Kaan Bey Ceren'i suçlayınca (kayit: delil kayit)
//   post_at / post_isimsiz / post_yok              sabah @KiraciGunlugu'nda bu gece

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev k4_gaz, yan k4_yan. d2 süreli karar (varsayılan kaan_sus2).
  //   d0b -> g4ara (ara): karanlık bina girişinde ışığa dokunmadan ana vana ve pencere -> g4_vana / g4_vana_yok (d1’de anılır) -> d1
  //   d2c -> g4salon: sabaha karşı dört, Bülent Abi’nin salonu (Bülent “binanın ustası Ceren”, Arda dörtte çello konseri, Yiğit kediyle uykuda) -> d2d
  //   d2d -> g4sohbet (sohbet): minibüs yokuşun dibinde kalmış, Ceren yazıyor, “adımı yazmasın” -> g4_ceren_gizli / g4_ceren_acik (d3’te anılır) -> d3
  start: 'g4soguk',
  onceki: [
    ['Gece Ceren’in yanında kaldın. Kombinin ışığında konuştunuz.', 'gece_ceren'],
    ['Gece Arda’nın kapısını çaldın. Çello susmuştu.', 'gece_arda'],
    ['Yanmış anakartı yanına aldın. Delil.', 'anakart_al'],
    ['Selin’in anlaşmasını reddettin.', 'selin_hayir'],
    ['Kaan Bey Ceren’i sordu. Bir şey söylemedin.', 'kaan_ceren'],
    ['IsıPlus faturası şişkin geldi. Bina yine üşüyor.']],
  gorevler: [
    { id: 'k4_gaz', ad: 'Gaz kokusu', alt: 'Gece yarısı merdiven boşluğu gaz kokuyor. Kar yağıyor, 187 kırk dakika uzakta.',
      adimlar: [{ id: 'ara', ad: 'Doğru kişiyi ara' }, { id: 'vana', ad: 'Işığa dokunmadan vanayı kapat' }, { id: 'fener', ad: 'Ceren’e fener tut' }, { id: 'kaan', ad: 'Kaan Bey’in yalanını kayda geçir' }], gerek: 3,
      odul: { set: 'k4_gaz', guven: { ceren: +1 }, not: 'Ceren minibüsün torpidosuna bir rakor koyacak. Sağlam. Yanına bir not: “Yarım tur değil.”' } },
    { id: 'k4_yan', ad: 'Bina bir aile', yan: true, alt: 'On iki daire, bir sokak, bir kar gecesi.',
      adimlar: [{ id: 'komsu', ad: 'Komşuları karda yalnız bırakma' }, { id: 'ceren', ad: 'Ceren’in adını koru' }], gerek: 1,
      odul: { not: 'İki numaradaki teyze apartman grubuna ilk mesajını atacak: bir kurabiye fotoğrafı. Odak yok, sevgi var.' } }],
  nodes: {
    g4soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Kar. Gece yarısı. On iki dairenin sakinleri pijamalarla sokakta.'],
      [N, 'Bir kedi bir battaniyenin içinde. Bir teyze dişsiz, dişleri yukarıda kalmış.'],
      [N, 'Yokuşun aşağısından eski, beyaz bir minibüs karın içinde kayarak, savrularak çıkıyor.'],
      [N, 'Bu kardan önce bir merdiven boşluğu gaz kokacak. Gece yarısını on geçe.']],
      next: 'd0' },

    d0: { set: 'apartman', mood: 'gergin', bolum: 'Bölüm 4 · Gaz Kokusu', on: ['arda'], lines: [
      [N, 'Gece yarısını on geçiyor. Merdiven boşluğu gaz kokuyor. Çürük yumurta, ağır, gözleri yakan. Işıklar kapalı, kimse düğmeye dokunmuyor. Telefon fenerleri, beyaz, titrek.'],
      [N, 'Arda kapı kapı dolaşıyor. Zillere basmıyor. Yumruğuyla vuruyor. “Kalkın! Gaz! Aşağı inin! Işığı yakmayın!” Pijamalı, terlikli, gözlükleri yamuk. Bir çellist bir alarm gibi.'],
      [N, 'Elinde telefon. İki numara. 187: doğalgaz acil. Resmi, kesin. Ama kar yağıyor, gece yarısı, İstanbul. Ne zaman gelir? Bir de Ceren. Beş dakika uzakta. Bir usta. Ama bir usta bir acil ekip değil.'],
      [N, 'Ya da ikisi birden. Arda bir numarayı arar, sen ötekini. Ama Arda kapıları çalıyor. Arda’yı durdurursan kapılar çalınmaz.']],
      ipucu: 'Gece yarısı, gaz kokusu, iki numara. Hangisini önce aradığın, bu gecenin kahramanının kim olacağını belirler.',
      choices: [
        { t: '187’yi ara. Önce resmi ekip.', to: 'd0b', set: 'ara_187' },
        { t: 'Ceren’i ara. Beş dakika uzakta.', to: 'd0b', set: 'ara_ceren', guven: { ceren: +1 }, adim: 'k4_gaz.ara' },
        { t: '“Arda, sen 187’yi ara. Ben Ceren’i.” Kapıları sonra çalarız.', to: 'd0b', set: 'ara_ikisi', guven: { arda: +1 }, adim: 'k4_gaz.ara' }] },

    d0b: { set: 'apartman', mood: 'gergin', on: ['arda', 'bulent'], lines: [
      [N, '187. Bir ses. Sakin, eğitimli. Adres, koku, kat. “Ekip yönlendiriliyor. Kar nedeniyle tahmini varış kırk dakika. Binayı tahliye edin. Elektrik düğmelerine dokunmayın. Ana vanayı kapatabiliyorsanız kapatın.”', 'ara_187'],
      [N, 'Kırk dakika. Ana vana. Bina girişinde, sayaçların orada. Nasıl kapatılır, bilmiyorsun. Kimse bilmiyor. Bülent Abi biliyor olmalı, yönetici. Bülent Abi merdivenin başında, elinde kedisi, “doğalgaz şirketi” diye bağırıyor.', 'ara_187'],
      [N, 'Ceren üçüncü çalışta açıyor. Uykulu. Sonra uyanık. Bir saniyede. “Gaz mı? Neresi? Beşinci kat mı? Bugün takılan kombi mi?” Susuyor. “Kimse ışığa dokunmasın. Binayı boşaltın. Geliyorum. Beş dakika.” Kapanıyor.', 'ara_ceren'],
      [N, 'Beş dakika. Kar yağıyor. Ceren’in minibüsü yokuşu çıkabilecek mi? Bilmiyorsun. Ama “geliyorum” dedi. Sesinde bir şey vardı. Bir babanın kızının sesi.', 'ara_ceren'],
      [N, 'Arda 187’yi arıyor, sen Ceren’i. Arda’nın sesi titrek ama net: adres, koku, kat. “Kırk dakika” diyor, telefonu kapatırken. Ceren “beş dakika” diyor. Kırk ile beş arasında bir apartman.', 'ara_ikisi'],
      [N, 'Kapılar açılıyor. Pijamalar, battaniyeler, kediler, bebekler. Merdivenden aşağı, fenerlerle, ışıklara dokunmadan. İki numaradaki yaşlı teyze takma dişini unutmuş, geri çıkmak istiyor. Arda onu kolundan tutuyor. “Dişler bekler teyze” diyor. “Siz beklemeyin.”'],
      [N, 'Bülent Abi en son iniyor. Kedisi kucağında, bir dosya koltuğunun altında. “Şirkete dava için evraklar” diyor. “Bu gece kanıt.” Kedisi tıslıyor.']],
      next: 'g4ara' },

    // Mini oyun (ara): karanlık bina girişi. Işığa dokunmadan.
    g4ara: { set: 'apartman', mood: 'gergin', lines: [
      [N, 'Bina girişi zifiri karanlık. Telefonunun feneri. Merdivenden pijamalı komşular iniyor, kimse ışığa dokunmuyor.'],
      [N, 'Sayaçların orada bir yerde ana vana var. Bir de bu kokunun çıkacağı bir yer lazım.']],
      ipucu: 'Gaz borusu ısınan yerin arkasından geçer. Koku ise ancak bir açıklıktan çıkar. Işığa dokunma.',
      oyun: { tur: 'ara', soru: 'Işığa dokunmadan ana vanayı ve bir çıkış bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'kalorifer', ad: 'Kalorifer', t: 'Kaloriferin arkasındaki boruda sarı bir kol: ana vana. Çeyrek tur, boruya dik. Kapalı.' },
          { yer: 'pencere', ad: 'Pencere', t: 'Pencereyi sonuna kadar açıyorsun. Kar içeri doluyor. Koku dışarı.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Işık zinciri. Dokunmuyorsun. Gaz varken ışık yakılmaz. Bunu bilen tek kişi sensin galiba.' },
          { yer: 'vazo', ad: 'Pervazdaki vazo', bos: true, t: 'Vazoda yapay bir çiçek. Kokusu yok. Bu gece kokusuz bir şey iyi geliyor.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda biri terliğini bırakmış. Tek. Gece yarısı tahliyesi böyle bir şey.' },
          { yer: 'telefon', ad: 'Yerdeki telefon', bos: true, t: 'Yerde biri telefonunu düşürmüş. Ekranda “Anne arıyor.” Merdivenden biri bağırıyor: “Telefonum!”' }],
        sonucMetni: { tamam: 'Vana kapalı, pencere açık. Koku hâlâ var ama artık bir yöne gidiyor.', eksik: 'Fenerin titriyor. Vanayı bulamadan dışarı çıkıyorsun. Kar.' } },
      choices: [
        { t: 'Ana vanayı kapattın, pencereyi açtın.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_vana', adim: 'k4_gaz.vana' },
        { t: 'Vanayı bulamadın.', to: 'g4ara_kotu', set: 'g4_vana_yok' }] },

    g4ara_iyi: { set: 'apartman', mood: 'gergin', on: ['arda'], lines: [
      ['arda', 'Kapattın mı? Nasıl bildin? Ben bunu çello dersinde öğrenmedim.'],
      [N, 'Arda feneriyle senin elini aydınlatıyor. Elin sarı kolun üstünde. Titremiyor. Sonra titriyor.']],
      next: 'd1' },

    g4ara_kotu: { set: 'apartman', mood: 'gergin', on: ['arda'], lines: [
      ['arda', 'Çık. Çık hadi. Vanayı usta kapatır. Biz çıkalım.'],
      [N, 'Arda kolundan çekiyor. Kapının eşiğinde kar yüzüne çarpıyor. Arkanda koku.']],
      next: 'd1' },
    d1: { set: 'sokak', mood: 'gece', on: ['ceren', 'yigit', 'bulent'], lines: [
      [N, 'Sokak. Kar. Gece yarısı. On iki dairenin sakinleri karın içinde, pijamalarla, battaniyelerle. Bir apartman bir sokağa taşınmış. Biri termosla çay getirmiş, nereden bulduysa.'],
      [N, 'Yokuşun aşağısından bir motor sesi. Bir korna. Eski, beyaz bir minibüs karın içinde kayarak, savrularak yokuşu çıkıyor. Kapısında kırmızı harfler. Apartmanın önünde duruyor, yarı kaldırımda.'],
      [N, 'Ceren iniyor. Tulumunun üstünde bir mont, başında bir bere. Elinde alet çantası ve bir gaz dedektörü. Yiğit arkasından, uykulu, ayakkabılarının bağcıkları açık. Ceren ona dönmeden “bağcık” diyor. Yiğit eğilip bağlıyor.', 'ara_ceren'],
      [N, 'Ceren iniyor. Tulumunun üstünde bir mont, başında bir bere. Elinde alet çantası ve bir gaz dedektörü. Yiğit arkasından, uykulu.', '!ara_ceren'],
      [N, 'Ceren apartmanın girişine yürüyor. Kimseye bir şey sormadan. Sayaçların olduğu dolabı açıyor. Ana vanayı buluyor. Çeviriyor. Bir tık. Bütün apartmanın gazı kesiliyor.'],
      ['ceren', 'Ana vana kapalı. Ama kaçak beşinci katta. Borularda kalan gaz hâlâ sızıyor. Yukarı çıkıp kaynağı bulmam lazım. Biri fener tutsun. Biri de burada kalsın, kimse içeri girmesin.'],
      [N, 'Ana vanayı sen kapatmıştın, çeyrek tur. Ceren vanaya, sonra sana bakıyor: “Doğru yön.”', 'g4_vana'],
      [N, 'Ana vanayı Ceren kapatmış. Sen o sırada pencerenin önündeydin, kar yüzüne çarpıyordu.', 'g4_vana_yok'],
      [N, 'Ceren sana bakıyor. Yiğit Bülent Abi’nin kedisini tutuyor, Bülent Abi’nin elleri dosyayla dolu. Arda iki numaradaki teyzenin yanında. Fener tutacak biri lazım. Ya da burada, karın içinde, on iki dairenin insanlarını sakinleştirecek biri.'],
      [N, 'Bir de telefonun cebinde. Kamerası açık. Bir usta, gece yarısı, karın içinde, bir yetkili servisin bıraktığı gaz kaçağına çıkıyor. Bu bir hesabın en büyük videosu olabilir.']],
      ipucu: 'Ceren bir fener istiyor. Ona fener tutmak, yanında olmak demek. Kalmak başka bir sorumluluk. Kaydetmek ise başka bir şey.',
      choices: [
        { t: 'Feneri al. “Ben tutarım. Önden git.”', to: 'd1b', set: 'yukari_ceren', guven: { ceren: +2 }, adim: 'k4_gaz.fener' },
        { t: '“Arda tutsun. Ben komşularla kalayım, iki numaradaki teyzenin dişleri yukarıda.”', to: 'd1b', set: 'yukari_komsu', guven: { arda: +1 }, adim: 'k4_yan.komsu' },
        { t: 'Telefonun kamerasını aç. “Ben arkadan gelirim, her şeyi kaydederim. Lazım olur.”', to: 'd1b', set: 'yukari_cek', guven: { hesap: +1, ceren: -1 }, adim: 'k4_gaz.fener' }] },

    d1b: { set: 'apartman', mood: 'gergin', on: ['ceren'], lines: [
      [N, 'Feneri alıyorsun. Ceren önden, sen arkadan. Merdiven. Beş kat. Gaz kokusu her katta biraz daha yoğun. Ceren bir maske takıyor, sana da bir tane veriyor, çantasından. Beşinci kat. Bülent Abi’nin kapısı açık.', 'yukari_ceren'],
      [N, 'Arda feneri alıyor. Ceren ile Arda merdivenden çıkıyor. Sen karın içinde, komşularla. İki numaradaki teyze ağlıyor, dişleri için. Bir çocuk korkmuş. Bülent Abi kedisini geri istiyor. Sen herkesi bir apartman girişinin saçağının altına topluyorsun. Biri çay dağıtıyor.', 'yukari_komsu'],
      [N, 'On dakika sonra Arda iniyor, yüzü bembeyaz ama gülümseyerek. “Buldu” diyor. “Bir rakor. Sıkılmamış. Ceren dedi ki bir anahtarla iki tur, yetkili servis yarım tur yapmış.” Arda bunu anlatırken elleri titriyor. “Ceren’i karanlıkta, maskeyle, fener ışığında gördün mü hiç? Bir orkestra şefi gibi.”', 'yukari_komsu'],
      [N, 'Kamerayı açıyorsun. Ceren önde. Merdiven. Kar ışığı pencerelerden. Kayıt. Ceren dönüp bakıyor. Kamerayı görüyor. Bir şey söylemiyor. Ama yüzünde bir şey kapanıyor. Sekiz ay önce bir mutfakta biri onu kaydetmişti.', 'yukari_cek'],
      [N, 'Bülent Abi’nin dairesi. Mutfak. Yeni kombi, turuncu logolu, parlak. Altında borular. Ceren fenerin ışığını bir bağlantıya tutuyor. Bir rakor. Gaz borusuyla kombinin birleştiği yer. Elini yaklaştırıyor, dedektör ötüyor, çılgınca.', '!yukari_komsu'],
      ['ceren', 'Rakor. Sıkılmamış. Yarım tur. Bir anahtarla iki tur sıkılması lazım. Bir de conta yok. Contayı takmamışlar. Yarım saatte takmışlar ya, acele.', '!yukari_komsu'],
      [N, 'Ceren anahtarını çıkarıyor. Contayı yerleştiriyor, çantasından. İki tur. Dedektör susuyor. Ceren pencereleri açıyor, birer birer. Kar içeri doluyor. Soğuk hava, gaz kokusunu dışarı itiyor.', '!yukari_komsu'],
      [N, 'Ceren kombinin önünde çömelmiş. Bir şey daha görüyor. Kombinin yan kapağında bir etiket. “Montaj: IsıPlus Beyoğlu. Teknisyen kodu: 14. Montaj kontrol: Kaan K.” İmza. Kaan Bey’in imzası. Kontrol etmiş.', '!yukari_komsu'],
      [N, 'Sokaktan siren sesi. Kırk dakika değil, otuz beş. 187. Kırmızı bir araç, kar zincirleriyle yokuşu çıkıyor. Ve arkasında bir araba daha. Siyah, parlak, kapısında turuncu bir logo.']],
      next: 'd2' },

    d2: { set: 'sokak', mood: 'gece', on: ['kaan', 'ceren', 'bulent'], sure: 10, lines: [
      [N, '187 ekibi yukarı çıkıyor. Ölçüm. Kontrol. On beş dakika sonra iniyor. Şef, elli yaşlarında, sakallı. “Kaçak kontrol altına alınmış” diyor. “Rakor gevşek bırakılmış, conta yok. Biri müdahale edip sıkmış, conta takmış. Doğru müdahale. Kim yaptı?”'],
      [N, 'Herkes Ceren’e bakıyor. Ceren bir şey söylemiyor. Alet çantasını kapatıyor.'],
      [N, 'Siyah arabadan Kaan Bey iniyor. Gece biri buçukta. Takım elbiseli. Bülent Abi onu aramış. Kaan Bey kar içinde, pahalı ayakkabılarıyla, gülümsemeye çalışarak yürüyor. Ceren’i görünce gülümsemesi değişiyor.'],
      ['kaan', 'Ne oldu? Bizim kombimizde mi? İmkânsız. Teknisyenlerimiz sertifikalı. Bir dakika... Ceren Hanım? Siz mi müdahale ettiniz? Yetkili servisin montajına yetkisiz müdahale. Garantiyi bozdunuz. Belki kaçağa da siz sebep oldunuz.'],
      [N, 'Bir sessizlik. 187 şefi kaşlarını kaldırıyor. Bülent Abi kedisini sıkıyor. Yiğit bir adım öne çıkıyor, Ceren onu koluyla durduruyor.'],
      ['kaan', 'Bülent Bey, bu konuyu şirket olarak inceleyeceğiz. Ama size tavsiyem: bundan sonra bağımsız ustaları binaya sokmayın. Ne olacağı belli olmaz.'],
      [N, 'Ceren dimdik duruyor. Kar saçlarına konuyor. Bir şey söylemiyor. Ama çenesi titriyor. Babası on yıl önce bu adamdan aynı cümleleri duymuş. Kızı şimdi duyuyor. Karın içinde, gece biri buçukta, bir binayı kurtardıktan sonra.'],
      [N, 'Telefonun elinde. Kaan Bey konuşmaya devam ediyor.']],
      ipucu: 'Kaan Bey bir yalanı kar içinde, herkesin önünde kuruyor. Ona nasıl karşılık verdiğin, Ceren’in bu geceyi nasıl hatırlayacağını belirler.',
      choices: [
        { t: '“Kaan Bey, ben oradaydım. Rakoru sizin teknisyeniniz yarım tur bıraktı. Etikette sizin imzanız var.”', to: 'd2b', set: 'kaan_savun', guven: { ceren: +2, yigit: +1 }, adim: 'k4_gaz.kaan' },
        { t: 'Telefonun kaydını başlat. Kaan Bey konuşsun. Ne kadar konuşursa o kadar iyi.', to: 'd2b', set: 'kaan_kayit', delil: 'kayit', adim: 'k4_gaz.kaan' },
        { t: 'Bir şey söyleme. 187 şefi gerçeği yazacak zaten.', to: 'd2b', set: 'kaan_sus2', guven: { ceren: -1 }, varsayilan: true }] },

    d2b: { set: 'sokak', mood: 'gece', on: ['kaan', 'ceren'], lines: [
      [N, 'Söylüyorsun. Karın içinde, herkesin önünde. Kaan Bey’in yüzü bir an donuyor. 187 şefi “etiket mi?” diyor, yukarı çıkıp bakıyor. İniyor. “Montaj kontrol: Kaan K.” diyor. “Tutanağa geçiyor.” Kaan Bey bir şey diyecek. Diyemiyor.', 'kaan_savun'],
      [N, 'Ceren sana bakıyor. Karın içinde. Bir şey söylemiyor. Ama eldivenini çıkarıyor, elini uzatıyor. Sıkıyorsun. Eli soğuk, nasırlı. Bırakmıyor bir süre.', 'kaan_savun'],
      [N, 'Kaydı başlatıyorsun. Kaan Bey konuşuyor. Ceren’e, Bülent Abi’ye, 187 şefine. “Bağımsız ustalar sigortasız.” “Kaçak işçilik.” “Bizim teknisyenlerimiz hata yapmaz.” Sonra telefonu çalıyor. Açıyor. Sesini alçaltıyor ama sen yakınsın.', 'kaan_kayit'],
      ['kaan', 'Evet. On dört numaralı teknisyen. Rakor. Hayır, söyleme kimseye. Raporda “müşteri müdahalesi” yaz. Bağımsız usta girmiş, ona yükleriz. Hedefimiz bu ay kırk değişim, bir kaçakla düşürmeyeceğiz.', 'kaan_kayit'],
      [N, 'Kaydı durduruyorsun. Kırk iki saniye. Kaan Bey telefonu kapatıp sana bakıyor. Seni görmüş mü? Bir telefon, elinde. Bilmiyor. Gülümsüyor. Sen de.', 'kaan_kayit'],
      [N, 'Bir şey söylemiyorsun. 187 şefi tutanak yazıyor. “Rakor gevşek, conta yok, montaj hatası.” Kaan Bey itiraz ediyor, şef dinlemiyor. Ama Kaan Bey’in “yetkisiz müdahale” cümlesi havada kalıyor. Ceren sana bir kere bakıyor. Sonra minibüsüne yürüyor.', 'kaan_sus2'],
      [N, 'Saat ikiyi geçiyor. Kaan Bey gidiyor. 187 gidiyor. Ana vana açılıyor, Ceren açıyor. Komşular birer birer içeri giriyor, soğuktan titreyerek. İki numaradaki teyze dişlerine kavuşuyor.'],
      [N, 'Bülent Abi apartmanın kapısında duruyor. Kedisi kucağında. Ceren’e bakıyor. Bir şey diyecek. Diyemiyor. Sonra kedisini yere bırakıyor, Ceren’in elini tutuyor. “Kızım” diyor. “Ben... doğalgaz şirketi sandım.” Ceren gülüyor. Yorgun, kar içinde. “Şirket değil Bülent Abi” diyor. “Bir rakor.”']],
      next: 'd2c' },

    d2c: { set: 'ev', mood: 'gece', on: ['bulent', 'ceren', 'arda'], lines: [
      [N, 'Gece üç. Bülent Abi’nin dairesi. Pencereler hâlâ açık, kar içeri giriyor, ama gaz kokusu gitmiş. Bülent Abi herkesi çaya çağırmış. Bir semaver, on iki bardak, bir tepsi kurabiye, karısının yaptığı, karısı İzmir’de, kurabiyeler geçen aydan.'],
      [N, 'Salonda on kişi. Pijamalar, battaniyeler. İki numaradaki teyze dişleriyle kurabiye yiyor, mutlu. Arda yere oturmuş, sırtını duvara vermiş, gözleri kapalı. Ceren kapının yanında, ayakta, alet çantası hâlâ elinde. Oturmuyor.'],
      ['bulent', 'Ceren kızım. Otur. Lütfen. Ben... ben bu apartmana on iki yıldır yöneticiyim. Her şeyi doğalgaz şirketine bağladım. Bu gece şirket değildi. Bu gece benim çağırdığım servisti. Ben getirdim onları. Ben.'],
      [N, 'Bülent Abi bunu söylerken kedisini okşuyor. Kedi ilk defa tıslamıyor. Bülent Abi’nin sesi kırılıyor. Elli beş yaşında, emekli bir trafik polisi, bir semaverin başında, bir ustadan özür diliyor.'],
      ['ceren', 'Abi, siz servisi çağırdınız. Servis rakoru gevşek bıraktı. Sizin suçunuz yok. Bir tek şeyiniz var. Doğalgaz şirketi.'],
      [N, 'Salon gülüyor. Bülent Abi de gülüyor, sonunda. Ceren oturuyor. Kapının yanındaki sandalyeye. Alet çantasını ayaklarının dibine koyuyor. Bir bardak çay alıyor. İki şeker.'],
      [N, 'Arda gözlerini açıyor. Ceren’e bakıyor. Sonra sana. “Konser cuma” diyor, kimseye. “Bu geceden sonra sahne korkusu biraz komik geliyor.” Ceren burnundan gülüyor. “Gaz kaçağı mı sahne korkusu mu?” diyor. “Gaz kaçağında en azından ne yapacağını bilirsin.”'],
      [N, 'Sabah dörtte herkes dairesine dönüyor. Ceren minibüsüne yürüyor, karın içinde. Kapıda bir an duruyor, apartmana bakıyor. Senin pencerene. Elini kaldırıyor bu sefer. Bir kere.']],
      next: 'g4salon' },


    // Sabaha karşı dört, Bülent Abi’nin salonu: ortasından başlayan dörtlü bir konuşma.
    g4salon: { set: 'ev', mood: 'gece', on: ['bulent', 'ceren', 'arda', 'yigit'], lines: [
      [N, 'Sabaha karşı dört. Bülent Abi’nin salonunda kimse uyumuyor. İki numaradaki teyze üçüncü kurabiyesinde.'],
      ['bulent', 'Bir karar aldım. Yöneticilik yetkimle. Bu binanın ustası bundan sonra Ceren.'],
      ['ceren', 'Bülent Abi, ben yetkili değilim. Şirket bunu sevmez.'],
      ['bulent', 'Şirket bu gece yoktu. Sen vardın. Tutanağa böyle yazarım.'],
      ['arda', 'Bir de teşekkür konseri. Şimdi. Çelloyu getiriyorum.'],
      ['ceren', 'Saat dört Arda. Herkes zaten zor nefes alıyor.'],
      ['arda', 'Çello nefes açar. Bilimsel.'],
      [N, 'Yiğit koltukta, Bülent Abi’nin kedisi göğsünde, uyuyakalmış. Kedi de. İkisi aynı anda horluyor.'],
      ['yigit', 'Usta... rakor... yarım tur...'],
      ['bulent', 'Bak. Çırak bile rüyasında çalışıyor. Bu bina sizin.'],
      [N, 'Ceren gülüyor. Bu gece ilk kez. Alet çantasını kucağına alıyor. Gitmeye hazır, gitmiyor.']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Konservatuvarda öğrettiler.' }, { t: '(çelloyu sakla)', y: 0 }, { t: 'Arda, otur.', y: -1, cevap: 'Oturuyorum. Kalbim ayakta.' }] }],
      next: 'd2d' },
    d2d: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Şafak. Bir saat uyudun ya da uyumadın. Pencereden bakıyorsun.'],
      [N, 'Yokuşta çocuklar. Kızakları yok. IsıPlus’ın dün kapı kapı dağıttığı plastik broşürlerin üstüne oturmuşlar. Turuncu, kaygan.'],
      [N, 'Bir çocuk aşağı kayıyor. Broşür uçuyor. Üstünde yazı: “Gönül Rahatlığı.” Çocuk kar yığınına gömülüyor. Gülüyor.'],
      [N, 'Kaldırımda bir kardan adam. Başında bir bere. Senin berene benziyor. Elinde bir kombi borusu. Bülent Abi’nin işi, belli.'],
      [N, 'Kardan adamın göğsüne biri bir kâğıt iğnelemiş: “Rakoru sıkılmış. Teşekkürler Ceren Usta.”'],
      [N, 'Kâğıdın fotoğrafını çekiyorsun. Elin titriyor. Soğuktan. Ya da başka bir şeyden.']],
      next: 'g4sohbet' },

    // Mini oyun (sohbet): şafakta Ceren minibüsten yazıyor.
    g4sohbet: { set: 'ev', mood: 'safak', lines: [
      [N, 'Kardan adamın fotoğrafını çekerken telefonun titriyor. Ceren. Minibüsten.']],
      ipucu: 'Bir usta görünmezse işini kaybetmez. Ceren’e ne dersen, sabah tweet kutusunun başında aklına o gelecek.',
      oyun: { tur: 'sohbet', kim: 'ceren', soru: 'Ceren minibüsten yazıyor.', akis: [
        ['ceren', 'minibüs yokuşun dibinde kaldı. kar zinciri bagajda. bagaj donmuş'],
        ['ceren', 'gülme. biliyorum gülüyorsun'],
        { secenek: [
          { t: 'Gülmüyorum. Geliyorum, iteriz.', y: 1, cevap: [['ceren', 'gelme. uyu. bir usta çağırdım. kendimi']] },
          { t: 'Gülüyorum.', y: 0, cevap: [['ceren', 'iyi. biri gülsün bu gece']] },
          { t: 'Taksi çağır Ceren.', y: -1, cevap: [['ceren', 'taksi minibüsü çekmez']] }] },
        ['ceren', 'bülent abi bu geceyi apartman grubuna yazacakmış. adımı yazmasın. şirket görür'],
        { secenek: [
          { t: 'Yazmasın. Ben söylerim.', y: 1, sonuc: 'koru', cevap: [['ceren', 'sağ ol. görünen usta işsiz kalır. babamdan biliyorum']] },
          { t: 'Yazsın. Herkes bilsin.', y: -1, sonuc: 'bilsin', cevap: [['ceren', 'herkes bilir zaten. bir de şirket bilir']] }] }],
        sonucMetni: { koru: 'Ceren bir rakor fotoğrafı atıyor. Altında: “sağlam.”', bilsin: 'Ceren çevrimdışı. Yokuşun dibinde bir minibüsün farları sönüyor.' } },
      choices: [
        { t: 'Ceren’in adını koruyacaksın.', to: 'g4sohbet_iyi', sonuc: 'koru', set: 'g4_ceren_gizli', adim: 'k4_yan.ceren' },
        { t: 'Herkesin bilmesini istedin.', to: 'g4sohbet_kotu', set: 'g4_ceren_acik' }] },

    g4sohbet_iyi: { set: 'ev', mood: 'safak', lines: [
      [N, 'Apartman grubuna yazıyorsun: “Bülent Abi, ustanın adını yazmayalım. Teşekkürü kardan adama iğneledik zaten.”'],
      [N, 'Bülent Abi bir başparmak atıyor. Sonra bir kar tanesi. Bülent Abi emoji öğreniyor.']],
      next: 'd3' },

    g4sohbet_kotu: { set: 'ev', mood: 'safak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Yokuşun dibinde bir minibüs, karın altında. Kapısında kar.'],
      [N, 'Kardan adamın göğsündeki kâğıt rüzgârda kıpırdıyor: “Teşekkürler Ceren Usta.” Adı orada zaten.']],
      next: 'd3' },
    d3: { set: 'kafe', mood: 'safak', on: ['selin'], lines: [
      [N, 'Sabah sekiz. Köşedeki kahveci. Uyumadın. Gözlerin kum. Önünde bir kahve, soğumuş. Telefonun önünde, açık. @KiraciGunlugu. Boş bir tweet kutusu.'],
      [N, 'Bu gece bir hikâye oldu. Bir yetkili servis bir rakoru yarım tur bıraktı, contayı unuttu. Gece yarısı gaz kaçtı. Bir bağımsız usta karın içinde geldi, bir binayı kurtardı. Sonra yetkili servisin müdürü ustayı suçladı.'],
      [N, 'Bu bir @KiraciGunlugu hikâyesi. Dört yüz bin takipçi. Bir saatte bir milyon görüntülenir. IsıPlus adı geçerse iki milyon. Ceren’in dükkânının telefonu çalmaya başlar. Sekiz ay önce susan telefon.'],
      [N, 'Ama Selin. Selin’in iki yüz elli binlik anlaşması. IsıPlus. Bu tweet’i atarsan anlaşma biter. Selin’in iki yıllık emeği. Selin seni affetmeyebilir.', '!selin_hayir'],
      [N, 'Ama Selin. Anlaşmayı reddettin. Selin iki gündür seninle konuşmuyor. Bu tweet’i atarsan IsıPlus Selin’in ajansıyla bir daha çalışmaz. Selin’in müdürü onu suçlar.', 'selin_hayir'],
      [N, 'Telefon titriyor. Selin. Sabah sekizde. “Dün gece bir şey mi oldu? IsıPlus’tan biri aradı, panik halinde. ‘Sizin hesap bir şey paylaşmasın’ diyorlar. Ne oluyor?”'],
      [N, 'Ceren’in sabaha karşı mesajı aklında: “Adımı yazmasın. Şirket görür.”', 'g4_ceren_gizli'],
      [N, 'Ceren’in sabaha karşı mesajı aklında: “Herkes bilir zaten.” Bir de şirket bilir.', 'g4_ceren_acik'],
      [N, 'Kahve soğuk. Tweet kutusu boş. İmleç yanıp sönüyor.']],
      ipucu: 'Bir hikâye bir hesabın elinde. Anlatırsan bir usta ayağa kalkar, bir dost küsebilir. Anlatmazsan bir yalan kar altında kalır.',
      choices: [
        { t: 'Hepsini yaz. IsıPlus adıyla, rakorla, Kaan Bey’le. “Bağımsız bir usta bir binayı kurtardı.” Gönder.', to: 'd3b', set: 'post_at', guven: { hesap: +2, yigit: +1, selin: -2 } },
        { t: 'Yaz ama isim verme. “Bir yetkili servis, bir usta, bir gece.” Herkes anlasın, kimse dava açmasın.', to: 'd3b', set: 'post_isimsiz', guven: { hesap: +1, selin: -1 } },
        { t: 'Yazma. Bu Ceren’in hikâyesi, senin hesabının değil.', to: 'd3b', set: 'post_yok', guven: { selin: +1 } }] },

    d3b: { set: 'kafe', mood: 'safak', on: ['selin'], lines: [
      [N, 'Yazıyorsun. On iki tweet’lik bir zincir. Karın içinde bir minibüs. Bir rakor, yarım tur. Bir etiket, bir imza. Bir müdür, bir yalan. “Bir usta bu gece bir binayı kurtardı. Adı Ceren. Dükkânı Usta Kemal Isı. Sekiz ay önce bu hesap onunla dalga geçmişti. Bugün bu hesap ondan özür diliyor.” Gönder.', 'post_at'],
      [N, 'Bir saat. Bir milyon görüntülenme. İki saat. Üç milyon. IsıPlus’ın hesabı yorumlara boğuluyor. Usta Kemal Isı’nın telefonu, Yiğit’in sonradan söyleyeceğine göre, o sabah kırk kere çalıyor.', 'post_at'],
      [N, 'Selin arıyor. Açmıyorsun. Bir mesaj: “Ne yaptın sen? Anlaşma bitti. Müdürüm beni çağırdı. Bu benim de hesabımdı, unutma.”', 'post_at'],
      [N, 'Yazıyorsun. İsim yok. “Dün gece bir binada gaz kaçtı. Bir yetkili servis bir rakoru gevşek bıraktı. Bir bağımsız usta karın içinde geldi. Sonra yetkili servis ustayı suçladı. Hangi servis, hangi usta, siz bulun.” Gönder.', 'post_isimsiz'],
      [N, 'Siz bulun. Dört yüz bin takipçi bir saatte buluyor. Biri Bülent Abi’nin kızı, apartmanın fotoğrafını atıyor. Biri Ceren’in minibüsünü tanıyor. Öğlene IsıPlus etiketleniyor, Usta Kemal Isı etiketleniyor. Sen kimseyi etiketlemedin. Herkes etiketledi.', 'post_isimsiz'],
      [N, 'Selin bir mesaj atıyor: “İsim vermemişsin. Akıllıca. Ama herkes biliyor. IsıPlus anlaşmayı askıya aldı. Teşekkürler. Gerçekten.” Sonuncu kelimede bir ironi mi var, bilmiyorsun.', 'post_isimsiz'],
      [N, 'Telefonu ters çeviriyorsun. Hesap sessiz. Selin’e yazıyorsun: “Bir şey yok. Gaz kaçtı, düzeldi.” Selin “Tamam” diyor. “Anlaşmayı konuşuruz. Cuma.” Tweet kutusu boş kalıyor. Ceren’in hikâyesi bir apartmanda, bir sokakta, on iki dairenin insanlarında kalıyor.', 'post_yok'],
      [N, 'Ama apartmanın WhatsApp grubu boş kalmıyor. Bülent Abi bir mesaj atıyor, sabah dokuzda: “Arkadaşlar. Dün gece Ceren Usta hepimizi kurtardı. Ben ondan özür diliyorum. Bundan sonra bu apartmanın kombileri ona emanet. Doğalgaz şirketi de bunu bilsin.”', 'post_yok'],
      [N, 'Kahveden çıkıyorsun. Kar durmuş. Cihangir bembeyaz. Bir minibüs yokuşun aşağısında, kar altında. Kapısında kırmızı harfler.']],
      next: 'd4' },

    d4: { set: 'ev', mood: 'gece', on: ['yigit'], son: true, lines: [
      [N, 'Akşam. Kapı çalıyor. Yiğit. Yalnız. Elinde bir poşet. İçinde iki boyoz. “Ustam yolladı” diyor. “Dün gece fener tuttun ya. Ya da tutmadın ama oradaydın. Teşekkür etmek istedi. Kendisi gelmedi. Utanır.”'],
      [N, 'Yiğit içeri giriyor. Salona. Masanın üstünde laptopun. Açık. Ekranında bir sekme. Mavi kuş değil artık, siyah bir logo. Bir profil. @KiraciGunlugu. Yönetim paneli. Bildirimler. Taslaklar.', 'post_yok'],
      [N, 'Yiğit içeri giriyor. Salona. Elinde telefon. Bu sabahki tweet zinciri açık. Okuyor, gözleri parlıyor. Sonra bir yerde duruyor. Tekrar okuyor. Yüzü değişiyor.', '!post_yok'],
      ['yigit', 'Bak. Bu cümle. “Kar yağınca kombiler dinlenir.” Bu cümleyi hesap yazmış. Bu cümle ustamın babasının sözü. Kemal Usta’nın. Bunu ustam dün akşam senin pencerenin önünde söylemişti. Ben yoktum ama ustam bana anlattı. Senin pencerende söylediğini.', 'post_at'],
      ['yigit', 'Bak. Bu cümle. “Kar yağınca kombiler dinlenir.” Hesap yazmış. İsim vermemiş ama bu cümleyi yazmış. Bu cümle ustamın babasının sözü. Ustam bunu dün akşam senin evinde söylemişti. Bana anlattı.', 'post_isimsiz'],
      [N, 'Yiğit ekrana bakıyor. Laptopuna. Panel. Dört yüz bin takipçi. Taslaklar klasöründe kırk iki tweet. En üstte: “Kombim öldü. Ev sahibim Antalya’da güneşleniyor.” Ötzi.', 'post_yok'],
      [N, 'Yiğit sana dönüyor. Yavaşça. On dokuz yaşında bir çırak. Sırık gibi, bereli. Elindeki boyoz poşeti titriyor.'],
      [N, 'Telefonu ya da laptopun ekranı aranızda. Yiğit bir şey soracak. Ağzını açıyor. Kapatıyor. Sonra açıyor.'],
      ['yigit', 'Sen misin? KiraciGunlugu sen misin?'],
      [N, 'Boyozlar poşette, sıcak. Kombi çalışıyor. Tavandan bir çello sesi, yarın akşamki konser için prova. Aynı parça. O notaya geliyor.'],
      [N, 'Ve duruyor.']],
      gelecek: 'Yiğit bir cevap bekliyor, İstanbul kara gömülüyor ve Ceren bir gece boyunca senin dairende mahsur kalıyor; Arda’nın konseri ise iptal olmak üzere.' }
  }
};
