import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 7: "Ortalama Görüşme Süresi"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ofis (Serkan Bey'in cam bölmesi), ofis (masan, çağrı geçmişi), sokak (Mecidiyeköy), bahce (Üsküdar'da çay bahçesi),
//   vapur_guverte (Üsküdar-Beşiktaş), resmi_daire (Rüstem), apartman/gece (Huzur Apartmanı), ev/gece.
// KARAKTERLER: serkan, duru, tayfun, rustem, kuzey, sabahat, fusun.
// Okunan önceki bayraklar: izin_dogru / izin_yalan / izin_duru, serkan_takip / serkan_kuzey / serkan_masa, delil_liste, kart_sende,
//   teslim_numara / teslim_yas, nevin_sen, cagri_uzun, hat_kur, duru_saril.
// Bu bölümün bayrakları:
//   serkan_kabul / serkan_red / serkan_oyna      Serkan Bey'in terfi teklifi (kabul: sonlar e_terfi / e_dokuzuncu)
//   kayit_ekran / kayit_bak                      14 Kasım'daki çağrı kaydı (ekran: delil kayit)
//   tayfun_rustem / tayfun_kart / tayfun_anne    çay bahçesinde Tayfun
//   rustem_plan_sen / rustem_plan_teyze          17'si için plan

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'ofis', bolum: 'Bölüm 7 · Ortalama Görüşme Süresi', on: ['serkan'], lines: [
      [N, 'Salı. Sabah dokuz. Serkan Bey’in cam bölmesi. Panjurlar inik. İlk defa. Dışarıdan bakan sadece iki gölge görür.'],
      [N, 'Masada iki kahve. Biri senin için. Yanında bir kurabiye. Fıstıklı. Serkan Bey kurabiyeyi sana doğru itiyor. Sonra fark ediyor, geri çekiyor.'],
      ['serkan', 'Dün dokuzuncu katı bastılar. Duydun. Herkes duydu. Bugün bizim denetim geri geliyor. Diyorlar ki bir veri sızdı. Bizim sistemden. Müşteri listesi.'],
      ['serkan', 'Sistemde her şey kayıtlı biliyorsun. Kim hangi kaydı açmış, kim hangi müşteriyle kaç dakika konuşmuş. Sen on dört kasımda bir teyzeyle konuşmuşsun. Sabahat Aydın. Yetmiş dört. Dört dakika on saniye.'],
      [N, 'On dört kasım. Bir kumaş kargosu. Gelmemiş bir kumaş. “Kargocular yalan söylemez” demişti telefonda. “Hep yarın derler, yarın gelir.” Sen “yarın gelecek” demiştin. Gelmişti.'],
      ['serkan', 'Polisle bir işin olduğunu söylemiştin. Bir yakınının dolandırıldığını. Ben de yukarıya söyledim. Görevim. Şimdi yukarısı soruyor: o yakının bizim sistemdeki teyze mi?', 'izin_dogru'],
      ['serkan', 'Kan tahlili için izin almıştın. Raporunu getirmedin. Ben yukarıya bir şey yazmadım. Yazabilirdim. Yazmadım. Bunu bil.', 'izin_yalan'],
      ['serkan', 'Duru senin sesinle yetmiş iki çağrı aldı. Sistemde senin adınla. Bu bir ihlal. Ben yukarıya yazmadım. Yazabilirdim. Bunu bil.', 'izin_duru'],
      [N, 'Serkan Bey kahvesinden bir yudum alıyor. Fincanı bırakırken eli titriyor. Kahve tabağa taşıyor. Bakmıyor bile.']],
      next: 'g0b' },

    g0b: { set: 'ofis', on: ['serkan'], lines: [
      ['serkan', 'Sana bir şey teklif edeceğim. Bölge takım lideri pozisyonu açılıyor. Avrupa yakası. Maaş iki katı. Benim önerim. Yarın imzalanır. Ama bu hafta bir şey görmediysen. Bir şey bilmiyorsan. Bir teyze tanımıyorsan.'],
      [N, 'Serkan Bey bir zarf uzatıyor. İçinde bir sözleşme taslağı. Bir maaş. Bir unvan. Senin adın, kalın harflerle.'],
      [N, 'Masanın köşesinde mavi bir USB bellek. Kargoyol’un promosyon belleklerinden. Dün avucunda olan.'],
      [N, 'Serkan Bey’in gözleri belleğe kayıyor. Sonra sana. Sonra kapıya. Panjurların arasından açık ofis. Yüz yirmi masa. Yüz yirmi kulaklık.'],
      ['serkan', 'Bir şey diyeceğim. Kimseye söyleme. Benim bir kızım var. Dört yaşında. Bir de bir kredi. Bir de bir adam. Kibar bir adam. Bir gün asansörde tanıştık. Bana bir iş teklif etti. Sadece bir liste. İsimler. Telefonlar. Zararsız dedi. Reklam için dedi.'],
      [N, 'Serkan Bey susuyor. Kendi söylediğine şaşırmış. Söylememesi gerekiyordu. Bir an çok genç görünüyor. Ortalama görüşme süresinden önceki bir hâli gibi.'],
      [N, 'Zarf masada. Bellek masada. Senin elin masada. Serkan Bey bekliyor.']],
      ipucu: 'Bir zarf, bir bellek, bir itiraf yarımı. Ne cevap verdiğin, bu hikâyenin sonunda hangi masada oturacağını belirleyebilir.',
      choices: [
        { t: 'Zarfı al. “Bir şey görmedim Serkan Bey.”', to: 'g0c', set: 'serkan_kabul', guven: { rustem: -2, duru: -1 } },
        { t: 'Zarfı geri it. “Sabahat Teyze otuz yedinci satırdaydı. Ben onu tanıyorum.”', to: 'g0c', set: 'serkan_red', guven: { sabahat: +1, duru: +1 } },
        { t: 'Zarfı al. Cebindeki telefonun kayıt tuşuna bas. “Kibar adamı anlatın biraz.”', to: 'g0c', set: 'serkan_oyna', guven: { rustem: +2 } }] },

    g0c: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'Zarfı alıyorsun. Serkan Bey’in omuzları iniyor. Bir yük gitmiş gibi. “Güzel” diyor. “Doğru karar. Bu şehirde doğru karar budur.” Kapıyı açıyor. Panjuru kaldırmıyor.', 'serkan_kabul'],
      [N, 'Masana dönerken zarfın ağırlığı cebinde. Bir sözleşme hafiftir. Bu ağır.', 'serkan_kabul'],
      [N, 'Zarfı geri itiyorsun. Serkan Bey zarfa bakıyor. Sonra sana. Yüzü kızarıyor, sonra sararıyor. “Otuz yedinci satır” diyor. “Sen listeyi gördün.” Ayağa kalkıyor. Sesini alçaltıyor.', 'serkan_red'],
      ['serkan', 'O adam benim adımı biliyor. Kızımın kreşini biliyor. Seninkini de bilir. Bir annen var mı? Bir anneannen? Bir lokum kutusu?', 'serkan_red'],
      [N, 'Lokum kutusu. Anneannenin. Masanın üstünde dururdu. Serkan Bey her gün görürdü. Bir adam da öğrenmiş.', 'serkan_red'],
      [N, 'Zarfı alıyorsun. Cebinde telefonun, kırmızı bir nokta. Kayıt. “Kibar adam” diyorsun. “Anlatın biraz. Ne istiyor, ne kadar ödüyor? Bölge takım lideriysem bilmem lazım.”', 'serkan_oyna'],
      [N, 'Serkan Bey rahatlıyor. Konuşuyor. Bir isim: Cüneyt Bey. Bir ücret: liste başına otuz bin. Bir tarih: on beş kasım, ilk liste. Bir yer: dokuzuncu kat, sonra artık başka bir yer. “Bayrampaşa’da bir salon” diyor. “Düğün salonu. Şaka gibi.”', 'serkan_oyna'],
      [N, 'Kapıdan çıkarken telefonun cebinde ısınmış. Yedi dakika on bir saniye. Ortalamanın çok üstünde.', 'serkan_oyna'],
      [N, 'Masana dönüyorsun. Duru’nun masası hâlâ boş. Ekranın kenarında bir yapışkan not. Yeni. Duru’nun el yazısı: “Hasta değilim. Korkuyorum. Akşam ararım.”']],
      next: 'g0d' },

    g0d: { set: 'ofis', mood: 'gergin', on: [], lines: [
      [N, 'On. Toplantı odası. Camlı, soğuk, bir masa, iki denetçi. Biri kadın, gözlüklü, bir dosya. Biri erkek, genç, bir laptop. İkisi de gülümsemiyor. Gülümsemek denetimde yoktur.'],
      [N, 'Kadın soruyor: “Son bir ayda yetkiniz dışında bir müşteri kaydına eriştiniz mi?” Hayır. Kendi kayıtlarına. Kendi müşterilerine. Kendi teyzelerine.'],
      [N, 'Genç soruyor: “Takım liderinizin toplu dışa aktarma yaptığını hiç gördünüz mü?” Laptopunun ekranı sana dönük değil. Ama ekranın camında bir yansıma. Bir liste. Bir isim. “ssezer.”'],
      [N, 'Ne diyeceksin? Cebinde bir zarf.', 'serkan_kabul'],
      [N, '“Hayır” diyorsun. Zarf cebinde ağırlaşıyor. Kadın bir şey yazıyor. Kalemi kâğıtta duruyor bir an. Sonra devam ediyor.', 'serkan_kabul'],
      [N, '“Bugün değil ama dün gördüm” diyorsun. “Bir USB bellek. Mavi. Dokuzuncu kata indi.” Kadın kalemini bırakıyor. Genç laptopunu sana çeviriyor. “Anlatın” diyor. “Baştan.”', 'serkan_red'],
      [N, '“Bilmiyorum” diyorsun. Cebinde telefon, bir kayıt. Daha erken. Rüstem’e gitmeden değil. Kadın sana bakıyor. Uzun uzun. “Bir şey bilirseniz” diyor, bir kart uzatarak. “Bilgi güvenliği. Gece de açar.”', 'serkan_oyna'],
      [N, 'Kapıdan çıkarken cam bölmenin arkasında Serkan Bey’i görüyorsun. Bir dosyayı yeniden düzenliyor. Hep aynı dosyayı. Üç kere.']],
      next: 'g1' },
    g1: { set: 'ofis', on: [], lines: [
      [N, 'On bir. Ekranında kendi çağrı geçmişin. Bunu açmaya yetkin var. Her temsilci kendi geçmişini görür. Kimse açmaz.'],
      [N, 'On dört kasım. On dört on iki. “Sabahat Aydın · 74 · Gelmeyen kumaş · 4 dk 10 sn · Çözüldü.” Sen yazmışsın: “Müşteri çok kibar. Kumaş gelinlik için değil, torununun ceketi için.”'],
      [N, 'Kaydın altında küçük bir bağlantı. “Kayıt geçmişi.” Hiç tıklamadığın bir bağlantı. Tıklıyorsun.'],
      [N, '“15 Kasım · 08.12 · Dışa aktarıldı · Kullanıcı: ssezer · Toplu işlem: 42 kayıt.”'],
      [N, 'Kırk bir diğer kaydı açıyorsun. Hepsi senin değil. Başka temsilciler, başka günler. Ama hepsi aynı filtre: altmış beş üstü, telefon tercihli. Nevin Hanım bu kırk ikide yok. Ama dün onu aradılar. Demek bir liste daha var. Daha yeni. Dünkü mavi bellek kadar yeni.'],
      [N, 'ssezer. Serkan Sezer. Kırk iki kayıt. Kırk bir fotoğraf, bir soru işareti. Kırk iki.'],
      [N, 'Rüstem’in panosu. Kırk bir fotoğraf. Kırk ikincinin yerinde bir kâğıt: “Sabahat.” Bu ekranda da kırk iki. Aynı sayı. Aynı kırk iki.'],
      [N, 'Ekranın sağ altında bir uyarı yanıp sönüyor: “Oturumunuz bilgi güvenliği tarafından izlenmektedir.” Belki herkesinki öyle. Belki seninki bugün.']],
      ipucu: 'Bir ekran bir isim söylüyor. Bunu nasıl tuttuğun, bu ismin bir dosyada mı yoksa sadece aklında mı kalacağını belirler.',
      choices: [
        { t: 'Ekranın fotoğrafını çek. Kayıt geçmişiyle birlikte.', to: 'g1b', set: 'kayit_ekran', delil: 'kayit', guven: { rustem: +1 } },
        { t: 'Bak. Kapat. İzleniyorsan iz bırakma.', to: 'g1b', set: 'kayit_bak' }] },

    g1b: { set: 'sokak', on: [], lines: [
      [N, 'Telefonunla çekiyorsun. Bir kere. İki kere. “ssezer.” “42 kayıt.” “08.12.” Ekranı kapatıyorsun. Uyarı hâlâ yanıp sönüyor. Bir saniye daha bakıyorsun, sonra kalkıyorsun.', 'kayit_ekran'],
      [N, 'Ekranı kapatıyorsun. Ama “ssezer” gözlerinin önünde. “08.12.” Bir sabahın sekizi on iki geçe. Sen o saatte metrobüsteydin. Mandalinasız.', 'kayit_bak'],
      [N, 'Öğlen. Mecidiyeköy. Plazanın önü. Telefonuna bir mesaj. Bilinmeyen numara. Tayfun’dan bir mesaj: “Üsküdar. Mihrimah Sultan’ın yanındaki çay bahçesi. Bir saat sonra. Yalnız gel. Polis gelirse kaçarım. Bu sefer atlamam, koşarım.”'],
      [N, 'Metrobüs. Bu sefer öğlen, yarı boş. Bir yer bile buluyorsun. Yanında bir teyze, kucağında bir pazar arabası. Mandalina yok. Pırasa.'],
      [N, 'Teyze sana bakıyor. “Kızım, oğlum” diyor. “Ben seni bir yerden tanıyorum.” Tanımıyor. Ama gülümsüyorsun. Teyze bir pırasayı uzatıyor. “Al” diyor. “Çorba yap. Yorgunsun.”'],
      [N, 'Pırasayı çantana koyuyorsun. Anneannenin lokum kutusunun yanına. Bir pırasa ve bir lokum kutusu. Bir kibar adam ikisini de biliyor mu?']],
      next: 'g2' },

    g2: { set: 'bahce', on: ['tayfun'], lines: [
      [N, 'Üsküdar. Bir çay bahçesi. Denize bakan plastik sandalyeler, çınarlar, bir semaver. Karşıda Kız Kulesi. Masalarda tavla, gazete, emekliler.'],
      [N, 'En köşe masada Tayfun. Kapüşon yok. Bir mont, eski. Sol dizi hâlâ sargılı, pantolonun altından belli. Önünde iki çay. Biri soğumuş.'],
      [N, 'Seni görünce kalkıyor. Sonra oturuyor. Sonra yine kalkıyor. Sonra oturuyor. “Oturun” diyor. “Lütfen. Çay. Soğudu. Yenisini isterim.”'],
      ['tayfun', 'Kaç yaşındasın demiştiniz. Saat kulesinde. Kimse sormamıştı. Bir haftadır kimse kaç yaşında olduğumu sormamıştı. Annem bile. Annem “yemek yedin mi” diye soruyor.', 'teslim_yas'],
      ['tayfun', 'Kâğıdınızı sakladım. Numaranızı. Cüzdanımın arkasında. Neden verdiniz bilmiyorum. Ama sakladım.', 'teslim_numara'],
      ['tayfun', 'Numaranızı nereden bulduğumu sormayın. Sizi saat kulesinde gördüm. Sonra o katta biri sizin fotoğrafınızı gösterdi. “Kargoyol’dan biri” dedi. Ben de buldum. Bizi böyle eğitiyorlar.', '!teslim_numara'],
      [N, 'Tayfun çayını karıştırıyor. Şeker atmadan. Kaşık bardağa vuruyor. Tın. Tın. Tın.'],
      ['tayfun', 'Altınlar. Sizin keseniz. Ben teslim ettim. Düğün salonunda. Bayrampaşa. “Altın Saray.” Bodrum katta bir oda var. Bir kasa. Cüneyt Bey orada. Kuyumcuya götürmediler. Bekletiyorlar. Bir şeyi bekliyorlar.'],
      ['tayfun', 'On yedisi. Emekli maaşı günü. Bütün gün arayacaklar. Yüzlerce kişiyi. Sonra akşam her şeyi toplayıp gidecekler. Londra. Cüneyt Bey’in bir şirketi var orada. Ben duydum.']],
      next: 'g2b' },

    g2b: { set: 'bahce', on: ['tayfun'], tepki: [{ satir: 1, secenekler: [{ t: 'Annen güvende olacak.', y: 1, ifade: 'endiseli', cevap: 'Söz mü? Gerçekten söz mü?' }, { t: '(çay iste)', y: 0 }, { t: 'Sen de suçlusun ama.', y: -1, cevap: 'Biliyorum. Biliyorum.' }] }], lines: [
      [N, 'Tayfun bir süre denize bakıyor. Bir vapur geçiyor. Martılar.'],
      ['tayfun', 'Annem Bayrampaşa’da. Salonun üç sokak ötesinde. Annemin adresini biliyorlar. Ben bırakırsam... Ben bıraksam bile. Ama bırakmak istiyorum. Yüz kırk bin. Bir uygulama. Bir maç. Bir gece. Yüz kırk bin.'],
      [N, 'Tayfun cüzdanını çıkarıyor. Boş. Bir fotoğraf var içinde. Bir kadın, ellilerinde, bir balkonda, çamaşır asıyor. Gülerek. Biri çekmiş ona bakarken.'],
      [N, 'Elinde ne var? Bir kart, belki. Tayfun’un kartı. Rüstem’den aldığın.', 'kart_sende'],
      [N, 'Tayfun sana bakıyor. Bir şey bekliyor. Bir kapı. Bir şey.']],
      ipucu: 'Tayfun bir çıkış arıyor. Ona hangi kapıyı gösterdiğin, on yedisinde bir düğün salonunda kimin yanında duracağını belirler.',
      choices: [
        { t: '“Benimle Rüstem’e gel. Tanık ol. Annenin kapısına polis koyduralım.”', to: 'g2c', set: 'tayfun_rustem', guven: { tayfun: +1, rustem: +1 } },
        { t: 'Kartını cebinden çıkar. Masaya koy. “Bu senin. Kendi adınla bir yere git.”', to: 'g2c', set: 'tayfun_kart', guven: { tayfun: +2 }, if: 'kart_sende' },
        { t: '“Annene söyle. Her şeyi. Bugün. Sonra ne yapacağına birlikte karar verin.”', to: 'g2c', set: 'tayfun_anne', guven: { tayfun: +1, sabahat: +1 } }] },

    g2c: { set: 'bahce', on: ['tayfun'], lines: [
      [N, 'Tayfun sana bakıyor. Uzun uzun. “Polis” diyor. “Polis beni alır.” Bir süre susuyor. “Alsın. Ama annemi korusunlar.” Telefonunu çıkarıyor. Rüstem’in numarasını sana uzatıyor. Sen arıyorsun.', 'tayfun_rustem'],
      [N, 'Kartı masaya koyuyorsun. Tayfun kartı alıyor. Fotoğrafa bakıyor. Kendi yüzüne. Daha genç, saçları kısa. Üniversitenin ilk günü. Ağlamaya başlıyor. Sessizce. Çay bahçesinde bir emekli tavlayı bırakıp ona bakıyor.', 'tayfun_kart'],
      ['tayfun', 'Bunu geri vereceğinizi düşünmemiştim. Polise verirsiniz sandım. Bu kartla okula gidiyordum. Bir yıl önce. İşletme. Babam istemişti. Babam öldü.', 'tayfun_kart'],
      [N, 'Tayfun telefonunu çıkarıyor. Annesini arıyor. Ayağa kalkıyor, korkuluğa yürüyor, denize karşı. Konuşuyor. Bir dakika. Beş dakika. Sonra korkuluğa yaslanıp ağlıyor. Telefon hâlâ kulağında.', 'tayfun_anne'],
      [N, 'Tayfun dönüyor. Gözleri kırmızı. “Annem kızmadı” diyor. “Bir şey sordu sadece. ‘Yemek yedin mi?’” Gülüyor, ağlarken.', 'tayfun_anne'],
      [N, 'Tayfun bir şey daha söylüyor, giderken. “Bir şey daha var. Kuryelerden biri. Bir kız. Benim yaşımda. Perşembe bir teyzenin kapısına gidecek. Kadıköy’de. Yeldeğirmeni. Bir apartman. Adı Huzur.”'],
      [N, 'Huzur Apartmanı. Sabahat Teyze. Bir daha.'],
      [N, '“Kimin kapısı?” diyorsun. Tayfun omuz silkiyor. “Bilmiyorum” diyor. “İkinci kat dediler. Moda’dan taşınmış bir teyze. İki yıl önce bir kere vermiş. Verenler bir daha verir dediler.”'],
      [N, 'İkinci kat. Moda’dan taşınmış. İki yıl önce bir kere vermiş. Füsun Hanım.']],
      next: 'g2d' },

    g2d: { set: 'sokak', on: ['tayfun'], tepki: [{ satir: 2, secenekler: [{ t: 'Annen sevinir.', y: 1, ifade: 'gulumse', cevap: 'Simide sevinir. Bana değil.' }, { t: '(simidi al)', y: 0 }, { t: 'Acele et, Tayfun.', y: -1, cevap: 'Tamam. Tamam abla, abi.' }] }], lines: [
      [N, 'Üsküdar iskelesi. Tayfun bir simitçinin önünde duruyor. İki simit alıyor. Bir de bir poğaça. Kese kâğıdına koyduruyor. “Anneme” diyor.'],
      [N, 'Simitçi Tayfun’un dizine bakıyor. Sargıya. “Düştün mü delikanlı?” Tayfun başını sallıyor. “Vapurdan” diyor. Simitçi gülüyor. “Vapurdan herkes düşer bir gün” diyor. “Önemli olan iskeleye düşmek.”'],
      ['tayfun', 'Annem poğaçayı sever. Peynirli. Ben her sabah alırdım. Okula giderken. Sonra okulu bıraktım. Sonra poğaçayı. Sonra her şeyi. Bugün alayım.'],
      [N, 'Tayfun kese kâğıdını göğsüne bastırıyor. Kesenin bordo olanı gibi değil. Kahverengi, ince, buruşuk. Ama aynı şekilde.'],
      [N, 'Bir vapur yanaşıyor. Tayfun iskele tahtasının konmasını bekliyor. Bu sefer atlamıyor. Bekliyor. Herkes indikten sonra biniyor.'],
      [N, 'Kapıda dönüp el sallıyor. Simit kesesiyle. Vapurun düdüğü.']],
      next: 'g3' },
    g3: { set: 'vapur_guverte', on: [], lines: [
      [N, 'Üsküdar–Beşiktaş vapuru. Öğleden sonra üç. Güverte boş. Bir martı korkuluğun üstünde, rüzgâra karşı, yerinde duruyor.'],
      [N, 'Füsun Hanım’ı arıyorsun. Açmıyor. Bir daha. Açmıyor. Sabahat Teyze’yi arıyorsun. Açıyor.'],
      [N, 'Sabahat Teyze dinliyor. Bir şey demiyor. Sonra: “Füsun pazarda. Telefonu evde unutur hep. Ben söylerim. Zinciri de çalıştırırım. Altın Günü Hattı. İlk sınavımız.”', 'hat_kur'],
      [N, 'Sabahat Teyze dinliyor. Bir şey demiyor. Sonra: “Füsun pazarda. Telefonu evde unutur hep. Ben söylerim. Defterdeki herkesi ararım. Duru kızın fikri.”', '!hat_kur'],
      [N, 'Vapur Beşiktaş’a yanaşıyor. Telefonun titriyor. Kuzey’den bir mesaj: “Kolum iyi. Sete döndüm. Tek kolla ışık çeviriyorum. Babaannem aradı. Füsun Hanım’ı. Yarın. Ben de oradayım. Tek kolla da kapı tutulur.”'],
      [N, 'Bir mesaj daha. Duru: “Uyandım. Uyudum mu bilmiyorum. Rüstem’e gidiyorsun değil mi? Ben de geliyorum. Korkuyorum ama kanaryamı da getireceğim.” Bir saniye sonra: “Kanaryam yok. Şaka. Biliyorsun.”']],
      next: 'g4' },

    g4: { set: 'resmi_daire', on: ['rustem', 'duru', 'tayfun?tayfun_rustem'], lines: [
      [N, 'Vatan. Akşam beş. Rüstem’in odası. Panoda kırk iki fotoğraf. Kırk üçüncü bir kâğıt: “Cüneyt.” Altında bir soyad. Kalemle yazılmış, sonra üstü çizilmiş, sonra yine yazılmış. “Aksoy.”'],
      ['rustem', 'Plaka. Bir harf, iki rakam. Bir kiralık araç şirketi. Kiralayan: C. Aksoy. Cüneyt Aksoy. Kırk dokuz. Eski avukat stajyeri. Sonra bir sigorta çağrı merkezi. Sonra Londra’da bir şirket. Danışmanlık. Ne danışmanlığı, belli değil.'],
      [N, 'Tayfun Rüstem’in karşısında. Bir su bardağı elinde, içmiyor. Rüstem ona bir dürüm uzatıyor. “Ye” diyor. “Konuşmadan önce ye. Aç adamla konuşulmaz.” Sabahat Teyze’nin babası da öyle dermiş.', 'tayfun_rustem'],
      [N, 'Rüstem’e anlatıyorsun. Serkan Bey’i. Zarfı. Kırk iki kaydı. Altın Saray’ı. On yedisini. Londra’yı. Huzur Apartmanı’nın ikinci katını.'],
      [N, 'Telefonunu Rüstem’e uzatıyorsun. Yedi dakika on bir saniyelik bir kayıt. Serkan Bey’in sesi. “Liste başına otuz bin.”', 'serkan_oyna'],
      [N, 'Telefonunu Rüstem’e uzatıyorsun. Bir ekran fotoğrafı. “ssezer · 42 kayıt · 08.12.”', 'kayit_ekran'],
      [N, 'Zarf cebinde. Rüstem’e göstermiyorsun. Bir şey söylemiyorsun. Rüstem bir şey sormuyor. Ama gözleri bir an cebine kayıyor.', 'serkan_kabul'],
      ['rustem', 'On yedisi perşembe. Üç gün. Altın Saray’a bir baskın. Ama Cüneyt Aksoy bir kere kaçtı. Bir daha kaçmasın. İçeride bir göz lazım. Ya da kapıda bir yem. Ya da ikisi.'],
      ['duru', 'Ben o kabine bir daha girmem. Ama bir telefona girebilirim. O gün bütün gün arayacaklar, değil mi? Ararlarsa açacağız. Bütün teyzeler açacak. Ve oyalayacak.']],
      next: 'g4b' },

    g4b: { set: 'resmi_daire', on: ['rustem', 'duru'], lines: [
      [N, 'Rüstem Duru’ya bakıyor. Sonra sana. Bir dürüm bitiyor. Bir peçete. Bir sessizlik.'],
      ['rustem', 'İki plan var. Birincisi: biri Altın Saray’a girer. Bir kurye gibi. Kuryeleri tanıyor, Tayfun gibi biri ya da sen. Cüneyt Aksoy’u içeride tutar, biz kapıyı kapatırız.'],
      ['rustem', 'İkincisi: teyzeler. O gün kim aranırsa açacak, oyalayacak. Yüz kişi, iki yüz kişi. Bütün hatlar meşgul. Bir dolandırıcı bütün gün bir teyzeyle fasulye konuşursa akşam salonda kimse olmaz, sadece o olur. Ve bekler. Bekleyen adamı yakalamak kolaydır.'],
      [N, 'Panoda kırk iki fotoğraf. Kırk üçüncü bir isim. Bir düğün salonu. Bir perşembe.']],
      ipucu: 'İki plan. Biri bir kapıdan girer, öbürü yüz kapıdan. Hangisini seçtiğin, perşembe günü kimin nerede olacağını belirler.',
      choices: [
        { t: '“Ben gireceğim. Kurye olarak. Yüzümü biliyor ama kurye beklemiyor.”', to: 'g4c', set: 'rustem_plan_sen', guven: { rustem: +1, kuzey: -1 } },
        { t: '“Teyzeler. Altın Günü Hattı. Bütün Kadıköy fasulye pişirsin.”', to: 'g4c', set: 'rustem_plan_teyze', guven: { sabahat: +1, duru: +1 } }] },

    g4c: { set: 'sokak', mood: 'gece', on: ['duru'], tepki: [{ satir: 3, secenekler: [{ t: 'Sen de çok önemlisin.', y: 1, ifade: 'utangac', cevap: 'Biliyorum. Ama söyle yine.' }, { t: '(elini tut)', y: 0 }, { t: 'Kıskançlık mı bu?', y: -1, cevap: 'Değil. Biraz. Değil.' }] }], lines: [
      [N, 'Vatan Caddesi. Gece. Emniyetin önünde bir otobüs durağı. Duru bankta. Elinde bir dürüm, Rüstem’in. Yemiyor.'],
      [N, 'Bir otobüs geçiyor. Duru’nunki değil. Bir tane daha. O da değil.'],
      [N, 'Duru dürümü yarıya kadar açıyor. Sonra kapatıyor. Sana bakmadan konuşuyor.'],
      ['duru', 'Bir şey söyleyeceğim. Bir kere. Sonra unutursun. Sette yağmurun altında mıydınız? Kuzey’le? Ben merdivende yufka açarken? Sormamam lazım. Soruyorum.'],
      [N, 'Duru’nun burnu kızarmış. Soğuktan, ya da acıdan, ya da başka bir şeyden. Dürümün acısından olabilir. Rüstem’in dürümü hep acı.'],
      ['duru', 'Ben bir haftadır her şeyi oynuyorum. Teyze, aday, Sabahat. Bir tek kendimi oynamadım. Kendim şu: korkuyorum ve senin yanında daha az korkuyorum. Bu kadar.'],
      [N, 'Duru’nun otobüsü geliyor. Kalkıyor. Dürümü sana uzatıyor. “Sen ye” diyor. “Benim midem kaldırmaz. Teyzeler kaldırır.” Biniyor. Camdan bakmıyor. Bakıyor. Bir kere.']],
      next: 'g5' },
    g5: { set: 'apartman', mood: 'gece', on: ['sabahat', 'fusun', 'kuzey'], lines: [
      [N, 'Gece dokuz. Huzur Apartmanı. İkinci kat. Füsun Hanım’ın salonu. İlk defa içeride. Her yer menekşe. Afrika menekşesi, kaprisli, yirmi saksı.'],
      [N, 'Sabahat Teyze bir koltukta, Füsun Hanım öbüründe. Aralarında bir sehpa, iki fincan, bir tabak kurabiye. Lacivert elbise bir askıda, kapının arkasında.'],
      [N, 'Kuzey pencerenin yanında. Kolu askıda. Sağlam eliyle bir telefon tutuyor. Telefonun ekranında bir liste. Altın Günü Hattı. On iki isim. Her ismin yanında bir yeşil tik.'],
      ['fusun', 'Perşembe bir kız gelecekmiş. Kapıma. Bir kurye. Benim yaşımda bir kadını, ikinci kez. “Verenler bir daha verir” demişler. Haklılar. Bir kere verdim. Bir daha vermem ama. Bir daha açarım ama.'],
      ['sabahat', 'Açacaksın Füsun. Ben de yanında olacağım. Bütün zincir telefonun başında olacak. Kız kapıdan girerken yüz kırk dört teyze bir şey bilecek.'],
      [N, 'Kuzey telefonu kaldırıyor. “Deneme” diyor. Bir tuşa basıyor. Zincirin ilk halkası: Nermin Hanım. Nermin Hanım ilk çalışta açıyor. “Savcı mı aradı?” diyor. “Hayır teyze, deneme.” “Deneme mi? Ben de Saadet’i arayayım o zaman.”'],
      [N, 'Yedi dakika sonra Kuzey’in telefonu çalıyor. Saadet Hanım’ın kızkardeşi. Bursa’dan. “Bir deneme varmış, bize de geldi. Ben de Mudanya’dakileri aradım. Doğru mu yaptım?” Kuzey sana bakıyor. Gözleri kocaman. “Zincir Bursa’ya ulaştı” diyor. “Yedi dakikada.”'],
      [N, 'Füsun Hanım bir menekşenin yaprağını siliyor. Parmağıyla. Yavaşça. Sonra sana bakıyor.'],
      ['fusun', 'Kızım Almanya’ya döndü. Giderken bana bir şey dedi. “Anne, bir daha bir şey olursa önce bana söyle.” Ben de ona dedim ki “Önce Sabahat’a söylerim.” Dokuz yıl rakip olduk. Bir haftada.'],
      [N, 'Füsun Hanım cümlesini bitirmiyor. Sabahat Teyze de bitirmiyor. İkisi birden kurabiyeye uzanıyor. Aynı kurabiyeye. İkisi de çekiyor. Kurabiye ikiye bölünüyor.']],
      next: 'g5b' },

    g5b: { set: 'apartman', mood: 'gece', on: ['kuzey'], tepki: [{ satir: 2, secenekler: [{ t: 'Tek kol yeter.', y: 1, ifade: 'gulumse', cevap: 'Yeter. Öbürü de sende.' }, { t: '(basamağa otur)', y: 0 }, { t: 'Dinlen biraz Kuzey.', y: -1, cevap: 'Perşembeden sonra.' }] }], lines: [
      [N, 'Gece on bir. Huzur Apartmanı’nın merdiveni. Otomatik ışık her otuz saniyede bir sönüyor. Kuzey her seferinde sağlam koluyla düğmeye uzanıyor.'],
      [N, 'İkinci katla üçüncü katın arası. Bir basamak. Kuzey oturuyor. Sen de yanına. Işık sönüyor. Bu sefer kimse uzanmıyor.'],
      ['kuzey', 'Perşembe sen bir yerde olacaksın, ben bir yerde. Babaannem bir salonda. Füsun Hanım bir mutfakta. Hepimiz bir yerde. Sette buna “tek çekim” derler. Kesmeden, bir kerede. Hata yaparsan baştan.'],
      [N, 'Karanlıkta Kuzey’in nefesi. Sardunya kokusu. Bir kapının arkasında bir televizyon, bir dizi, birileri birbirine bağırıyor.'],
      ['kuzey', 'Bu bir haftada bir şey fark ettim. Gölgeleri kovalamaktan yoruldum. Bazen bir gölgenin yanında durmak lazım. Söndürmeden. Sadece yanında.'],
      [N, 'Işık yanıyor. Üst kattan biri düğmeye basmış. Sabahat Teyze merdivenin başında, mor hırkasıyla, elinde iki bardak ıhlamur. “Uyumadan için” diyor. “Perşembe uzun bir gün.” Kapısını kapatıyor. Kapalı kapının arkasında bir gülüş.']],
      next: 'g6' },
    g6: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece yarısı. Evin. Mutfak masasında bir zarf. Bir sözleşme taslağı. Bölge takım lideri. İki kat maaş. Senin adın kalın harflerle.', 'serkan_kabul'],
      [N, 'Gece yarısı. Evin. Mutfak masasında bir pırasa. Metrobüsteki teyzenin pırasası. Çorba yapmadın. Yorgunsun.', '!serkan_kabul'],
      [N, 'Telefonun titriyor. Serkan Bey’den bir mesaj: “Sözleşme yarın öğlen imzaya gidiyor. Teşekkürler. Doğru karar. Bir de, C. Bey selam söyledi. Senden memnun.”', 'serkan_kabul'],
      [N, 'Telefonun titriyor. Serkan Bey’den bir mesaj: “Yarın denetime bir şey söylemeyeceksin değil mi? Kızımın kreşi. Lütfen.” Altında üç nokta. Sonra hiçbir şey.', 'serkan_red'],
      [N, 'Telefonun titriyor. Serkan Bey’den bir mesaj: “Bölge takım lideri. Hayırlı olsun. Bugün çok güzel konuştuk. Kimseye söylemedin değil mi?” Telefonunda yedi dakika on bir saniyelik bir kayıt. Rüstem’in bilgisayarında bir kopyası.', 'serkan_oyna'],
      [N, 'Pencereden sokağa bakıyorsun. Beyaz araba yok. Bir simitçi değil, gece. Bir kedi. Bir çöp kamyonu. Bir de karşı apartmanın balkonunda bir teyze, telefonla konuşuyor, gece yarısı. Zincirin bir halkası mı, sadece bir teyze mi?'],
      [N, 'Tuşlu telefon masada. Çalıyor. Ekranda yine o numara. Artı kırk dört.'],
      [N, 'Açıyorsun. Bu sefer müzik var. Dört nota. Hıçkırık. Sonra o ses. Ama bu sefer arkasında başka bir ses. Uzaktan. Bir düğün salonunun hoparlöründen. Bir ses kontrolü. “Bir, iki. Bir, iki. Gelin hanım, damat bey.”'],
      [N, 'Cüneyt Bey: “Perşembe çok güzel bir gün olacak. Emekli maaşları yatacak. Teyzeler bankaya gidecek. Biz de onları arayacağız. Siz de arayın isterseniz. Bakalım kim önce ulaşacak.”'],
      [N, 'Hat kapanıyor. Sonra bir mesaj. Bir fotoğraf. Kadife bir örtü. Üstünde altınlar. Çeyrekler, bilezikler. Bir bileziğin iç yüzünde bir yazı, flaşta parlıyor: “Saadet’e, kırkıncı yılımızda.”', '!yem_yok'],
      [N, 'Hat kapanıyor. Sonra bir mesaj. Bir fotoğraf. Kadife bir örtü. Üstünde çeyrekler, bilezikler. Sarı, parlak. Bir çeyreğin üstünde bir diş izi. Altında tek bir satır: “Pirinç. Ayıp ettiniz. Perşembe gerçeğini konuşuruz.”', 'yem_yok']],
      gelecek: 'Perşembe sabah dokuzda emekli maaşları yatıyor; Yeldeğirmeni’nde yüz kırk dört teyze telefonlarının başında, bir kurye kız Füsun Hanım’ın kapısına yürüyor ve Bayrampaşa’da bir düğün salonunun bodrumunda bir kese bekliyor.' }
  }
};
