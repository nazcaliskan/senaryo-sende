import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 6: "Ödünç Bardaklar"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: iskele (Karaköy iskelesi, sabah), vapur_guverte (Kadıköy vapuru, gidiş ve dönüş), sokak (Kadıköy çarşısı, Moda), ofis (pazartesi).
// Okunan önceki bayraklar: puantaj_bak / puantaj_yardim / bordro_al, tesekkur_kaan / tesekkur_arda / tesekkur_defne, kaan_anne_git, kalem_sor / kalem_inan,
//   arda_kutla / arda_hediye / arda_foto, konsept_koru / konsept_yeni / konsept_defne, tolga_gecmis / tolga_kizi, maas_ofis, ittifak / tek_basina,
//   selma_ozan, supheli_tolga, plaket_gor.
// Delil: kupa (v5'te, arda>=3 ya da arda_foto ile açılan kararlarda).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   nurten_kaana / nurten_defneye / nurten_sakla   Nurten'in gece aramasını kime söyledin
//   koltuk_kaan / koltuk_arda / koltuk_defne       vapurda kimin yanına oturdun
//   tolga_yalan2 / tolga_dogru / tolga_ters        Tolga "Nurten aradı mı?" diye sorunca
//   korkuluk_el / korkuluk_saka / korkuluk_geri    Kaan'la korkulukta
//   roportaj_kaykay / roportaj_tavla / roportaj_cift   final sunumunun ana karesi
//   kupa_bak / kupa_gonder / kupa_sonra            Arda'nın fotoğrafı (ilk ikisi delil kupa)
//   kupa_kaan / kupa_defne / kupa_sakla            fotoğrafı kime anlattın (ilk ikisi yalnızca delil_kupa ile)
//   defne_soz / defne_hepsi / defne_mesafe         dönüş vapurunda Defne'ye
//   defne_kalkan / defne_sessiz / tolga_sucla      pazartesi, Defne'nin çekmecesi
// Kanon: Kaynak_K'nin şifresi 190915 (19 Eylül 2015, Tolga'nın Yılın Metni ödül gecesi). K = Kavanoz. Klasörde 32 fotoğraf;
//   18. fotoğrafın sol üst köşesinde beyaz bir kupanın yarısı: kırmızı harflerle "...EN İYİ ABİSİ", kulpun dibinde sarımsı bir yapıştırıcı çizgisi.
//   Kaan Arda'yı storyboard çizeri olarak tuttu (Selma önerdi). Röportajlar: kaykaylı kız Ece, tavla oynayan Kemal Amca, ayrılmak üzere olan bir çift.
//   Bitiş: pazartesi mavi puantaj dosyası Defne'nin çekmecesinden çıkar; Selma Defne'yi bir haftalığına uzaklaştırır.

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev i6_bardak, yan i6_yan. v8 süreli karar (varsayılan defne_sessiz).
//   v0b -> g6ara (ara): vapurda Defne bardakları sayıyor, on bir; tabak sıranın altında, bardak büfede çay satılıyor -> g6_bardak_tam / g6_bardak_eksik (v4’te anılır) -> v1
//   v3b -> g6kavga: Kadıköy’de masa kurulmadan kavga (Tolga simit ister, Defne brifi, Kaan kadrajı; balıkçı “Belediye mi dağıtıyor?”) -> v4
//   v7c -> g6sohbet (sohbet): pazar gecesi Nurten Abla yazıyor, Selma’ya kim söyleyecek -> g6_nurten_beraber / g6_nurten_yalniz (v8’de anılır) -> v8
export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Gece yarısı Nurten Abla aradı: puantaj dosyası çekmecesinden alınmış.'],
    ['Turnike Tolga’nın 19.50’de çıktığını söylüyor. Puantajda 19.00-22.00 mesai yazıyor.', 'puantaj_bak'],
    ['Nurten Abla’yla dosyayı satır satır okudun. Tolga’nın satırında 19.50.', 'puantaj_yardim'],
    ['Nurten Abla’ya kanıtını gösterdin. Lokum kutusunu sana doğru itti.', 'g5_nurten_ortak'],
    ['Arda’nın doğum gününde mumu sen yaktın.', 'arda_kutla'],
    ['Annene ilk maaşı doğru söyledin.', 'rakam_dogru']],
  gorevler: [
    { id: 'i6_bardak', ad: 'On iki bardak, on iki yüz', alt: 'Kadıköy’de çekim günü. Feride Hanım’ın bardakları ödünç, Nurten Abla’nın dosyası kayıp.',
      adimlar: [{ id: 'bardak', ad: 'On ikinci bardağı bul' }, { id: 'kaan', ad: 'Korkulukta Kaan’dan kaçma' }, { id: 'kupa', ad: 'Arda’nın fotoğrafına bak' }, { id: 'defne', ad: 'Dönüşte Defne’ye söz ver' }], gerek: 3,
      odul: { set: 'i6_bardak', guven: { arda: +1 }, not: 'Arda pazartesi sabahı bir çizim gönderecek: on iki bardak, birinin dibinde küçük bir tilki.' } },
    { id: 'i6_yan', ad: 'Nurten Abla’yı yalnız bırakma', yan: true, alt: 'Yirmi altı yılın ilk kaybolan dosyası.',
      adimlar: [{ id: 'soyle', ad: 'Gece aramasını birine anlat' }, { id: 'nurten', ad: 'Selma’ya beraber gitmeyi teklif et' }], gerek: 1,
      odul: { not: 'Nurten Abla çekmecesine ikinci bir kilit taktıracak. Anahtarını sana gösterecek, vermeyecek.' } }],
  nodes: {
    g6soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Kadıköy çarşısının girişi. Bir katlanır masa, on iki ince belli bardak, bir kum saati.'],
      [N, 'Bir balıkçı önlüğüyle oturmuş, telefonu ters çevrilmiş. Kum akıyor. Adam uyuyor.'],
      [N, 'Kamera kayıtta değil. Herkes balıkçıya bakıyor, kimse kameraya.'],
      [N, 'Bu kum saatinden önce bir vapur kalkacak. Cumartesi sabahı, Karaköy, saat dokuz.']],
      next: 'v0' },

    v0: { set: 'iskele', bolum: 'Bölüm 6 · Ödünç Bardaklar', on: ['kaan', 'defne'], lines: [
      [N, 'Nurten Abla’nın mavi puantaj dosyası dün gece kayboldu. Bu sabah Karaköy iskelesinde herkes gülüyor. Ve dosyayı alan kişi büyük ihtimalle seninle aynı vapura binecek.'],
      [N, 'Saat dokuz, iskele kalabalık: simitçi, çaycı, turist, takım elbiseli adamlar. Martılar korkulukta dizili.'],
      [N, 'Bugün Kadıköy’de reklam çekimi var. Kaan’ın omzunda tripod, Defne’nin yanında katlanır masa ve bir torba ince belli bardak. Bardaklar Feride Hanım’ın, ödünç. Üstüne bir de güven.'],
      [N, 'Saat dokuzu iki geçiyor. Bir vapur kalkıyor, biri yanaşıyor, ortada düdükle selamlaşıyorlar.'],
      [N, 'Kaan bu sabah siyah ceket yerine lacivert bir kazak giymiş, kollar sıvalı. Seni görünce başını sallıyor. Dün gece iyi geceler yazmıştı, noktasıyla.', 'tesekkur_kaan'],
      [N, 'Kaan seni görünce başını sallıyor. Bu sabah siyah ceket yok, lacivert bir kazak var; gözlerinin altı mor, uyumamış.', '!tesekkur_kaan'],
      [N, 'Defne termosunu uzatıyor, bu sabah içinde nane var. Dün gece babası onu yemeğe çağırmıştı. Yüzünde üç aydır görmediğin bir şey: tok bir uyku.', 'tesekkur_defne'],
      [N, 'Defne termosunu uzatıyor, içinde nane. Yüzü solgun ama gözleri her gelene bakıyor. İnsan değil, güvenlik kamerası.', '!tesekkur_defne'],
      [N, 'Nurten Abla burada değil, “Vapurda midem bulanır” demişti. Ama dün gece telefonda sesi titriyordu: mavi dosya, çekmece, iki dakika.'],
      [N, 'O dosyada ne yazdığını satır satır biliyorsun: 19.50, 22.00. Şimdi dosya yok ve bu bilgiyi taşıyan iki kişi kaldı: sen ve Nurten Abla.', '!bordro_al'],
      [N, 'O dosyaya bakmamış, bordronu alıp çıkmıştın. Şimdi dosya yok ve içinde ne olduğunu Nurten Abla’dan başka kimse bilmiyor; bir de dosyayı alan.', 'bordro_al'],
      [N, 'Kaan objektifi siliyor, Defne bardakları sayıyor: on iki. Kimse Nurten Abla’dan bahsetmiyor. Bilmiyorlar mı, yoksa susuyorlar mı?'],
      [N, 'İskelenin ucundan simit kokusu ve o kalın kahkaha. Tolga geliyor, elinde poşet, omzunda çanta.']],
      ipucu: 'Bir sırrı kimin kulağına koyduğun, o sırrın nasıl büyüyeceğini belirler. Bazen en güvenli yer, hiçbir kulak değildir.',
      choices: [
        { t: 'Tolga gelmeden Kaan’a fısılda: “Nurten Abla’nın dosyası çalınmış.”', to: 'v0b', set: 'nurten_kaana', guven: { kaan: +1 }, adim: 'i6_yan.soyle' },
        { t: 'Defne’nin koluna gir, yürürken anlat.', to: 'v0b', set: 'nurten_defneye', guven: { defne: +1 }, adim: 'i6_yan.soyle' },
        { t: 'Kimseye söyleme. Tolga’yı izle.', to: 'v0b', set: 'nurten_sakla' }] },

    v0b: { set: 'iskele', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kaan’ın kulağına eğiliyorsun. Yüzü değişmiyor ama parmakları objektif kapağını sıkıyor. “Sonra” diyor dudaklarını oynatmadan. “Vapurda.”', 'nurten_kaana'],
      [N, 'Defne’nin koluna girip anlatıyorsun. Adımları yavaşlıyor. “Çekmece mi? Nurten Abla’nın çekmecesi mi? Onu Selma bile açamaz.” Kolunu sıkıyor.', 'nurten_defneye'],
      [N, 'Bir şey demiyorsun, Tolga’ya bakıyorsun. Simit dağıtıyor, Defne’nin saçını karıştırıyor, Kaan’ın omzuna vuruyor. Her zamanki Tolga. Fazla mı her zamanki?', 'nurten_sakla'],
      ['tolga', 'Günaydın Kavanoz! Kadıköy seferi! Simit bendendir, bugün vapur simidi, susamı bol! Kaan, kamera tamam mı? Çıraklar, uykunuz var mı? Benim yok, ben vapur görünce gençleşirim.'],
      [N, 'Tolga herkese tek tek sarılıyor, Arda’ya bile. Arda önce şaşırıyor, sonra gülüyor. Tolga’nın kolları büyük ve sıcak.'],
      [N, 'Tolga simit uzatırken çantası kayıyor, ağzından kupası görünüyor: DÜNYANIN EN İYİ ABİSİ. Çekimde kullanacakmış, “şans getirir” diye.'],
      [N, 'Turnikelerin önünde biri daha var. Bu sefer yeşil önlük yok; kot bir ceket, sırtında bir çanta, elinde bir çizim defteri. Arda.'],
      [N, 'Arda seni görüp bir an duruyor, sonra Kaan’a dönüp elini uzatıyor. Kaan elini kısa ve sert sıkıyor; tokalaşmadan çok imza atar gibi.'],
      ['kaan', 'Arda. Storyboard için. Selma Hanım önerdi. Aşağıdaki kafeden, ucuz ve iyi, dedi. Tanışıyorsunuz galiba.'],
      [N, 'Kaan bunu sana bakmadan söylüyor, ama son cümlede sesi bir ton iniyor: “Tanışıyorsunuz galiba.” Arda yalnızca sol tarafıyla gülümsüyor.'],
      [N, 'Arda’nın cebinde yeni bir kalem duruyor: siyah, ince uçlu, kemirilmemiş. Senin aldığın.', 'arda_hediye'],
      [N, 'Arda’nın gözleri seninkilerde bir saniye fazla kalıyor; dün mumunu üflerken tuttuğu dilek hâlâ yüzünde yazılı.', 'arda_kutla'],
      [N, 'Vapur yanaşıyor, iskele sallanıyor, turnikeler bipliyor. Hepiniz aynı vapura biniyorsunuz. Dram için daha iyi mekân olamazdı.']],
      next: 'g6ara' },

    // Mini oyun (ara): vapurun salonunda Defne bardakları sayıyor. On bir.
    g6ara: { set: 'vapur', lines: [
      [N, 'Vapur iskeleden ayrılıyor. Defne torbayı açıp bardakları sayıyor. On bir. Bir daha sayıyor. Yine on bir.'],
      [N, '“Feride Hanım’ın bardakları” diyor Defne, sesi incelmiş. “Ödünç. On iki. Kendi elimle saydım.”']],
      ipucu: 'İnce belli bir bardak tabağından ayrı düşer. Bir vapurda kaybolan bardak ise hep çay kokan yere gider.',
      oyun: { tur: 'ara', soru: 'Vapur Kadıköy’e varmadan on ikinci bardağı bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'sol_sira', ad: 'Ahşap sıra', t: 'Sıranın altında ince belli bir bardağın tabağı. Altın yaldızlı kenar. Feride Hanım’ın. Tabak burada, bardak yok.' },
          { yer: 'sise', ad: 'Büfedeki şişe', t: 'Büfede, şişelerin yanında, altın kenarlı bir bardak. Çaycı içine çay koymuş, satıyor. “Kimin bu? Güzelmiş.”' },
          { yer: 'can', ad: 'Can simidi', bos: true, t: 'Can simidinin altında Tolga’nın çantası. Ağzından beyaz bir kupanın kulpu görünüyor. Bardak değil.' },
          { yer: 'sag_sira', ad: 'Sağdaki sıra', bos: true, t: 'Sırada bir teyze örgü örüyor. Senin bardağa baktığını görüp yünü ona doğru çekiyor.' },
          { yer: 'koridor', ad: 'Kırmızı halı', bos: true, t: 'Halıda bir simit susamı yolu. Biri salonu boydan boya yiyerek geçmiş. Tolga, kesin.' }],
        sonucMetni: { tamam: 'Bardağı çaycıdan geri alıyorsun, bir çay parası karşılığında. Tabağına oturuyor. On iki.', eksik: 'Vapur yanaşıyor. Tabak elinde, bardak hâlâ bir yerde.' } },
      choices: [
        { t: 'On ikinci bardağı buldun.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_bardak_tam', adim: 'i6_bardak.bardak' },
        { t: 'On ikinci bardak bulunamadı.', to: 'g6ara_kotu', set: 'g6_bardak_eksik' }] },

    g6ara_iyi: { set: 'vapur', on: ['defne'], lines: [
      [N, 'Bardağı Defne’nin avucuna koyuyorsun. Defne bardağı tabağına oturtuyor, tıklayan sesi dinliyor.'],
      ['defne', 'On iki. Çaycıya çay parası mı verdin? Kendi bardağımıza? Bunu bütçeye yazacağım.']],
      next: 'v1' },

    g6ara_kotu: { set: 'vapur', on: ['defne'], lines: [
      [N, 'Defne tabağı torbaya geri koyuyor, bardaksız. Dudaklarını sıkıyor.'],
      ['defne', 'Feride Hanım’a ben söylerim. Sen söyleme. Benim elimden çıktı.']],
      next: 'v1' },
    v1: { set: 'vapur_guverte', on: ['kaan', 'arda', 'defne', 'tolga'], lines: [
      [N, 'Vapurun salonu ahşap sıralarla dolu. Çaycı “Çay, simit, tost!” diye bağırıyor. Camlar tuzlu, martılar arkada bulut gibi.'],
      [N, 'Ekip dağılıyor. Tolga dört çay alıyor, ödemenize izin vermiyor. Kaan cam kenarında oturmuş, kamera dizinde. Yanı boş.'],
      [N, 'Arda arka güverteye çıkıp korkuluğa dayanıyor ve çizim defterini açıp martıları çiziyor. Rüzgâr saçlarını dağıtıyor; yanında yer var.'],
      [N, 'Defne pencerenin önünde yalnız, termosu kucağında, telefonu elinde. Bir şey okuyup telefonu ters çeviriyor; demini bekle, kendi kendine.'],
      [N, 'Kaan’a Nurten Abla’yı fısıldamıştın ve “vapurda” demişti. Şimdi yanındaki boş yer bir davet gibi duruyor.', 'nurten_kaana'],
      [N, 'Defne’ye Nurten Abla’yı anlatmıştın. Şimdi pencereden bakıyor, ama aklı o çekmecede.', 'nurten_defneye'],
      [N, 'Tolga salonun ortasında yaşlı bir teyzeyle sohbet ediyor, teyzenin torununu soruyor ve teyze gülüyor. Tolga her yerde biraz evinde; vapurda bile.'],
      [N, 'Bardaktaki çaya bakıyorsun, vapurla birlikte dalgalanıyor. Bir yudum alıyorsun, dilin yanıyor, bırakmıyorsun.'],
      [N, 'Üç boş yer, üç kişi. Vapur dönerken güverte sallanıyor, elinde çayla ayakta durmak zorlaşıyor. Karar ver, yoksa çay senin yerine verecek.']],
      ipucu: 'Bir vapurda kimin yanına oturduğun, yirmi dakikalık bir yolculuk değil; bir günün rengi. Bunu herkes görecek.',
      choices: [
        { t: 'Kaan’ın yanına otur. İç salon.', to: 'v1b', set: 'koltuk_kaan', guven: { kaan: +1 } },
        { t: 'Arka güverteye çık. Arda’nın yanına.', to: 'v1b', set: 'koltuk_arda', guven: { arda: +1 } },
        { t: 'Defne’nin yanına otur. Pencere kenarı.', to: 'v1b', set: 'koltuk_defne', guven: { defne: +1 } }] },

    v1b: { set: 'vapur_guverte', on: ['kaan?koltuk_kaan', 'arda?koltuk_arda', 'defne?koltuk_defne'], lines: [
      [N, 'Kaan’ın yanına oturuyorsun. Kamerayı öbür dizine alıp yer açıyor. Bir süre camdan bakıyorsunuz. Kız Kulesi geçiyor.', 'koltuk_kaan'],
      ['kaan', 'Dün gece söylediklerin. Nurten Abla. Selma’ya söyleyeceğim. Ama önce Tolga’ya bakmak istiyorum. Bugün. Bütün gün. Kendi gözümle.', 'koltuk_kaan'],
      [N, 'Kaan bunu alçak sesle söylüyor, gözleri Tolga’da. Tolga teyzeye simit ikram ediyor; Kaan’ın kameranın üstündeki elleri bembeyaz.', 'koltuk_kaan'],
      [N, 'Kaan kamerayı açıp bu sabah çektiği bir kareyi gösteriyor: iskele, martılar ve köşede, bulanık, simit yiyen sen. Kadrajda olduğunu bilmiyordun.', 'koltuk_kaan'],
      [N, 'Arda’nın yanında korkuluğa dayanıyorsun. Rüzgârda çiziyor: martı, kanat. Defteri uzatıyor. Sayfanın köşesinde korkulukta oturan küçük bir tilki.', 'koltuk_arda'],
      ['arda', 'Kaan Bey bana tuhaf bakıyor. Sen ona bir şey mi anlattın? Benim hakkımda? Kızmam. Merak ediyorum.', 'koltuk_arda'],
      [N, 'Bir martı aranıza, korkuluğa konuyor. Arda gülüyor: “Çizeyim mi seni?” Martı telif istemeden uçup gidiyor.', 'koltuk_arda'],
      [N, 'Arda defterini kapatıp sesini alçaltıyor. “Kadıköy’de sana bir şey göstereceğim. Klasörü açtım. Dün gece. Ama burada değil.”', 'koltuk_arda'],
      [N, 'Defne’nin yanına oturuyorsun. Defne telefonunu ters çevirmiş, kapağına bakıyor; seni görünce telefonu çantasına koyuyor.', 'koltuk_defne'],
      ['defne', 'Annem aradı. Babam dün akşam bana eczanenin anahtarını verdi. Yedek anahtarı. “Bir gün lazım olursa” dedi. Bilmiyorum bunu nasıl anlamalıyım. Bir kapı mı, bir kafes mi?', 'koltuk_defne'],
      [N, 'Defne anahtarı cebinden çıkarıp gösteriyor: küçük, pirinç, ucunda yeşil bir haç anahtarlığı. Avucunda tartıyor, sonra yine cebine koyuyor.', 'koltuk_defne'],
      [N, 'Çaycı geçerken bardaklar zil gibi şıngırdıyor. Bir çocuk camdan martı sayıyor: on bir, on iki, on üç.'],
      [N, 'Arka güverteden Tolga’nın kahkahası geliyor. Biraz sonra yanında beliriyor, elinde iki çay.']],
      next: 'v2' },

    v2: { set: 'vapur_guverte', on: ['tolga'], lines: [
      [N, 'Tolga seni vapurun kıçına çağırıyor. Pervanenin köpüğü beyaz bir iz bırakıyor, martılar izin üstünde dans ediyor.'],
      [N, 'Tolga çantasından kupasını çıkarıp çayını içine aktarıyor. DÜNYANIN EN İYİ ABİSİ. Yine gövdeden tutuyor.'],
      ['tolga', 'Güzel değil mi? On dört yıldır bu vapura binerim, yine de bıkmam. Martılar aynı martılar mı acaba? Yoksa her sene yenileri mi?'],
      [N, 'Bir martıya simit atıyor, martı havada kapıyor. Tolga gülüyor, sonra gülüşü sönüyor, sesini alçaltıyor.'],
      ['tolga', 'Çırak. Bir şey sorayım. Nurten aradı mı seni dün gece? Kızma. Bana da aradı sabaha karşı, ağlıyordu. Bir dosya kaybetmiş. Kimi aradığını sordum, söylemedi. Seni de aradı mı?'],
      [N, 'Rüzgâr bir an duruyor. Tolga elindeki simidi sıkıyor, susamlar yere dökülüyor.'],
      [N, 'Tolga’nın gözleri sıcak, ama altlarında bir kıpırtı var, bir hesap. Bunlar bir abinin gözleri mi, yoksa bir hesap makinesinin mi?'],
      [N, 'Nurten Abla sana “Tolga masama geldi, lokum istedi, iki dakika” demişti; Tolga’yı aradığını söylememişti. Aradı mı? Tolga bunu neden soruyor?'],
      [N, 'Geçen hafta Tolga’ya kızını sormuştun: Elif, Milano, her ay fatura. Şimdi kupayı öyle sıkıyor ki parmak boğumları bembeyaz.', 'tolga_kizi'],
      [N, 'Tolga’ya neden döndüğünü sormuştun. “Bir fikir. Başkasının fikri. Ben getirdim.” O yarım kalan cümle şimdi vapurun izinde köpürüyor.', 'tolga_gecmis'],
      [N, 'İpi Tolga’ya bağlamıştın. O ip şimdi burada, vapurun kıçında, rüzgârda geriliyor.', 'supheli_tolga']],
      ipucu: 'Bir abinin sorusuna yalan söylemek kolay değil. Doğruyu söylemek de. Bazen en iyi cevap, soruyu sahibine geri vermektir; ama sahibi bunu fark eder.',
      choices: [
        { t: '“Aramadı abi. Ne dosyası?”', to: 'v2b', set: 'tolga_yalan2' },
        { t: '“Aradı. Puantaj dosyası çalınmış.”', to: 'v2b', set: 'tolga_dogru', guven: { kaan: -1 } },
        { t: '“Sen nereden biliyorsun abi, sabaha karşı aradığını?”', to: 'v2b', set: 'tolga_ters', guven: { kaan: +1 } }] },

    v2b: { set: 'vapur_guverte', on: ['tolga'], lines: [
      [N, 'Tolga başını sallıyor. “Puantaj. Mavi dosya. Turnike, mesai. Sıkıcı şeyler. Nurten’e kıymetli.” Rahatlamış mı? Bir an. Sonra yüzüne yine üzgün ifade oturuyor.', 'tolga_yalan2'],
      ['tolga', 'Neyse. Bulunur. Nurten her şeyi bir yere koyar, sonra unutur. Yirmi altı yıldır. Lokum kutusunun altına bile koyar.', 'tolga_yalan2'],
      [N, 'Tolga’nın yüzü üzülüyor ve elini alnına götürüyor. “Vay” diyor. “Çalınmış mı? Kim çalar ki onu? Kimin işine yarar? Mesai saatleri...”', 'tolga_dogru'],
      [N, 'Sonra bir an duruyor. “Ama sen gördün değil mi o dosyayı? Maaş günü. Nurten sana gösterdi.” Sesi yumuşak, ama bu bir soru değil; bir tespit.', 'tolga_dogru'],
      [N, 'Tolga donuyor, kupa havada. Sonra kahkaha atıyor. “Sabaha karşı mı dedim? Dil sürçtü. Sabah dedim. Yedide aradı. Ağlıyordu.” Ama sen kimseye gece aradığını söylemedin.', 'tolga_ters'],
      [N, 'Ama “sabaha karşı” demişti; duydun, Tolga da duyduğunu biliyor. İkiniz de gülüyorsunuz ve ikiniz de gülmüyorsunuz.', 'tolga_ters'],
      [N, 'Arkada bir anne martıların fotoğrafını çekiyor. Tolga telefona bir an fazla bakıyor, sonra sana dönüyor.'],
      [N, 'Tolga çayını bitiriyor, ama kupayı çantasına koymuyor, elinde tutuyor. Kadıköy iskelesi yaklaşıyor, Haydarpaşa’nın kuleleri arkada kalıyor.'],
      ['tolga', 'Hadi, inelim. Bugün çay içireceğiz insanlara. Beş dakika bekleteceğiz. Ben beklemeyi sevmem, biliyorsun. Ama bugün bekleyeceğim. Söz.'],
      [N, 'Tolga kupayı şerefe kaldırıyor. Güneş porselene vuruyor, kulpun dibindeki yapıştırıcı çizgisi parlıyor. İnce, sarımsı, yara izi gibi.']],
      next: 'v3' },

    v3: { set: 'vapur_guverte', on: ['kaan'], lines: [
      [N, 'Vapur yanaşmadan önceki son iki dakika. Kalabalık öne yığılıyor. Karşıda Kadıköy: rıhtım, boğa heykeli.'],
      [N, 'Kaan yanına gelip korkuluğa dayanıyor, kamerası boynunda asılı. Rüzgâr kazağının yakasını kaldırıyor ve bir süre konuşmuyor.'],
      ['kaan', 'Pazar sabahı menemene gittim. Annem kapıyı açınca bir şey demedi. İki tava vardı ocakta. Biri soğanlı. Üç yıl. Babam “Hoş geldin” dedi. Başka bir şey demedi. Ama tabağımı o doldurdu.', 'kaan_anne_git'],
      [N, 'Kaan bunu başkasına değil sana söylüyor. Rüzgâr cümlelerini kesiyor ama sen yine de bütün olarak duyuyorsun.', 'kaan_anne_git'],
      ['kaan', 'Biliyor musun, Tolga’yı düşünmek istemiyorum. On yıl önce Parlak’taydı. Döndü. Bana bir şey öğretmedi, ama beni hiç engellemedi de. Ben onu ezdim, Nurten öyle anlatır. Terfi etti çocuk, abiyi geçti. Ama ezmek istemedim.', 'kalem_sor'],
      [N, 'Kaan’ın yüzü rüzgârdan kızarmış, saçı alnına düşmüş. Ofisteki planlı dağınıklık değil, gerçeği. Yakışıyor. Bunu düşündüğün için kendine kızıyorsun.'],
      [N, 'Kaan’ın eli korkulukta, seninki de. Arada bir karış. Vapur yanaşırken bütün gövde titriyor. Korkuluk titriyor, elin titriyor. Fizik bu konuda tarafsız değil.'],
      [N, 'Kaan sana değil Kadıköy’e bakıyor, ama elini de çekmiyor. Bir karış, bir vapurun titremesi, iki dakika.'],
      [N, 'Arka güverteden Arda’nın sesi geliyor; biriyle gülüyor, belki çaycıyla. Kaan bu sesi duyuyor ve çenesi bir milim kasılıyor.'],
      [N, 'Vapurun düdüğü uzun ve boğuk, bütün körfezi dolduruyor. Halatlar atılıyor.']],
      ipucu: 'Bir karış çok az bir mesafe; ama bazen bir ay kadar uzun. Ne yaparsan yap, bu iki dakika aklında kalacak. Kaan’ın da.',
      choices: [
        { t: 'Elini o bir karışın üstünden geçir. Onunkinin üstüne koy.', to: 'v3b', set: 'korkuluk_el', guven: { kaan: +2, arda: -1 }, adim: 'i6_bardak.kaan' },
        { t: '“Kaan Bey, vapurda el ele tutuşmak deneme süresine dahil mi?”', to: 'v3b', set: 'korkuluk_saka', guven: { kaan: +1 }, adim: 'i6_bardak.kaan' },
        { t: 'Elini korkuluktan çek. Kalabalığa karış.', to: 'v3b', set: 'korkuluk_geri', guven: { kaan: -1 } }] },

    v3b: { set: 'vapur_guverte', on: ['kaan'], lines: [
      [N, 'Elin onunkinin üstünde. Kaan’ın eli önce soğuk, sonra ısınıyor. Dönmüyor ama başparmağı bir kere kıpırdıyor. İmza gibi. K.', 'korkuluk_el'],
      [N, 'Vapur iskeleye çarpıyor. Kaan herkes inerken bile elini çekmiyor. Son anda çekip kalabalığa karışıyor. Kulakları kıpkırmızı.', 'korkuluk_el'],
      [N, 'Kaan bir an donup kalıyor, sonra bu sefer saklamadan, bütün yüzüyle gülüyor. “Dahil” diyor. “Ama not vermiyorum. Kırmızı kalemim yok artık.”', 'korkuluk_saka'],
      [N, 'Kaan elini korkuluktan çekip seninkinin yanına koyuyor. Değmiyor, yarım karış. Vapur çarpıyor, Kaan gülümseyerek iniyor.', 'korkuluk_saka'],
      [N, 'Elini çekiyorsun, Kaan fark ediyor. Bir şey demeden kamerayı kaldırıp Kadıköy’ü çekiyor. Seni değil.', 'korkuluk_geri'],
      [N, 'Kalabalıkta Arda’nın omzu omzuna çarpıyor. “Pardon.” Seni görüp gülümsüyor. Kaan iskelenin ucundan görüyor, kamerasını indiriyor.', 'korkuluk_geri'],
      [N, 'İskelede kalabalık seni sürüklüyor, bir an herkesi kaybediyorsun. Sonra kalabalık açılıyor, hepsi rıhtımda seni bekliyor. Bir ekip gibi. Bir anlığına.'],
      [N, 'Kadıköy balık, kahve ve kitap kokuyor. Çarşının girişinde Defne masayı kurmuş: on iki bardak, demlik, kum saati.']],
      next: 'g6kavga' },

    v4: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kadıköy çarşısının girişi: balıkçı, turşucu, sahaf. Defne’nin masası ortada, karton tabelada: “Bir çay. Beş dakika. Telefonu ters çevir.”'],
      [N, 'İnsanlar önce geçip gidiyor. Sonra biri duruyor, sonra biri daha. Kaan biraz geride kamerada. Tolga her bardağı bir şakayla uzatıyor.'],
      [N, 'Masada on iki bardak. Hepsi Feride Hanım’ın. Defne her misafirden sonra bir daha sayıyor.', 'g6_bardak_tam'],
      [N, 'Masada on bir ince belli bardak, bir de kâğıt bardak. Defne kâğıt bardağı en arkaya, utanarak koyuyor.', 'g6_bardak_eksik'],
      [N, 'İlk misafir kaykaylı bir kız: on dokuz yaşında, yeşil saç, altı küpe. Telefonu ters çevirmek ona fiziksel acı veriyor, yüzünü buruşturuyor.'],
      [N, 'Kum saati dönüyor. Kız önce ayağını yere vuruyor. Sonra bardağa, koyulaşan renge bakıyor. Üçüncü dakikada omuzları iniyor, beşincide bir şey söylüyor.'],
      [N, 'Defne her misafirden sonra bir not alıyor. Kaan kayıttan başını kaldırmıyor. Tolga çaycı gibi koşturuyor.'],
      ['defne', 'Ne dedi? Kaydettin mi Kaan? Ne dedi?'],
      [N, 'Kız “Annemi aramam lazım” dedi, o kadar. Çayını içti, telefonu çevirdi, kaykayın üstünde annesiyle beş dakika konuştu. Kampanyanın ilk başarısı: anne kavuşması.'],
      [N, 'Kalabalık toplanıyor. Bir balıkçı eğilip bakıyor, iki liseli sizi çekiyor. Defne onlara da bardak uzatıyor. “Ters çevirin.” Gülerek çeviriyorlar.'],
      [N, 'İkinci misafir yan dükkânın önünde tavla oynayan yetmiş beşlik Kemal Amca. Telefonu yok. “Ters çevirecek bir şeyim yok evladım. Ama beş dakika beklerim. Ömrüm beklemekle geçti.”'],
      [N, 'Kemal Amca zarları avucunda çeviriyor ama beş dakika hiç atmıyor. Sonra “Hanım çayı böyle demlerdi” diyor, gözleri doluyor. Kaan kamerayı bir an yana çeviriyor. Saygıdan.'],
      [N, 'Üçüncüler yirmi beşlik bir çift, fısıltıyla kavga ederek geliyor. Kız telefonu çevirmiyor, oğlan çeviriyor. Kum saati dönüyor.'],
      [N, 'Beş dakika ikisi de konuşmuyor. Dördüncü dakikada kız telefonu ters çeviriyor, beşincide oğlanın elini tutuyor. El ele kalkıp gidiyorlar. Çay evlilik danışmanlığında da iddialı.'],
      [N, 'Seçtiğiniz konsept bu sabah sokağa çıktı: demini bekle. Kum saatinin her dönüşü bir kanıt gibi.', 'konsept_koru'],
      [N, 'Seçtiğiniz konsept Çayın Saati’ydi ama sokakta herkes aynı şeyi yaptı: bekledi. Tolga bunu görüyor, yüzünde bir şey kıpırdıyor.', 'konsept_yeni'],
      [N, 'Seçtiğiniz konsept Defne’ninkiydi: annenin çayı değil, senin çayın. Kaykaylı kız annesini aradı, Kemal Amca karısını hatırladı. Defne dudağını ısırıyor.', 'konsept_defne'],
      [N, 'Kaan kaydı geri sarıyor, kafalarınız ekranın üstünde: kaykaylı kızın telefonu, Kemal Amca’nın zarları, çiftin el ele kalkışı. Defne burnunu çekiyor.'],
      ['kaan', 'Üç an. Hepsi iyi. Ama sunumun kalbine bir tanesini koyacağız. Feride Hanım’a ilk göstereceğimiz kare. Hangisi?']],
      ipucu: 'Bir kampanyanın kalbi bir yüzdür. Seçtiğin yüz, finalde Feride Hanım’ın kime baktığını belirleyecek.',
      choices: [
        { t: 'Kaykaylı kız. Telefonunu çevirip annesini arayan.', to: 'v4b', set: 'roportaj_kaykay', guven: { defne: +1 } },
        { t: 'Kemal Amca. Telefonu olmayan, ömrü beklemekle geçen.', to: 'v4b', set: 'roportaj_tavla', guven: { kaan: +1 } },
        { t: 'Kavga eden çift. Beşinci dakikada el ele tutuşan.', to: 'v4b', set: 'roportaj_cift' }] },

    v4b: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kaan başını sallıyor. “Kaykaylı kız. Genç, sabırsız, beşinci dakikada annesini arıyor. Feride Hanım’ın tam istediği.” Defne nota kızın adını yazıp kameraya yapıştırıyor: “Ece.”', 'roportaj_kaykay'],
      [N, 'Kaan kamerayı indiriyor. “Kemal Amca. Gençler için bir kampanyanın kalbine yetmiş beş yaşında birini koymak. Cesur.” Gözlerinde ilk geceki beğeni var.', 'roportaj_tavla'],
      [N, 'Tolga gülüyor. “Aşk satar. Her zaman.” Kaan pek ikna değil. “Ama beş dakikada barışmak... Feride Hanım inanır mı?” Yine de çifti seçiyor.', 'roportaj_cift'],
      [N, 'Kemal Amca tavlasını koltuğunun altına alıp dönüyor. “Evlat, bu işte bekleyen kazanır mı?” Ne diyeceğini bilemiyorsun. “Kazanmaz. Ama bekleyen, kazananı görür.” Gidiyor.'],
      [N, 'Öğlene kadar çekiyorsunuz: on iki bardak, on iki misafir. Defne her birinin adını not ediyor, Tolga simit dağıtıyor, Kaan çekiyor.'],
      [N, 'Saat birde Kaan “Yemek” diyor, ekip Moda’ya yürüyor. Sen geride kalıyorsun. Bağcığın tam zamanında çözüldü.'],
      [N, 'Eğilip bağcığını bağlarken biri yanına çömeliyor: kot ceket, çizim defteri. Arda. Etrafına bakıyor; ekip ileride.']],
      next: 'v5' },

    // Kadıköy’de masa kurulmadan kavga kurulmuş.
    g6kavga: { set: 'sokak', on: ['tolga', 'defne', 'kaan'], lines: [
      [N, 'Kadıköy çarşısının girişi, sabah on. Masa daha kurulmadan kavga kurulmuş.'],
      ['tolga', 'Masaya simit koyalım. Çayın yanında simit olmazsa insan durmaz.'],
      ['defne', 'Brifte simit yok. Brifte çay var, beş dakika var, ters telefon var.'],
      ['tolga', 'Brifler değişir kızım. Simit değişmez.'],
      ['kaan', 'Simit kadraja girerse reklam simidin olur. Kadrajda bardak olacak.'],
      [N, 'Kaan tripodu üçüncü kere yer değiştiriyor. Bir balıkçı tezgâhından eğilip bakıyor: “Belediye mi dağıtıyor bunu?”'],
      ['defne', 'Hayır amca. Reklam.'],
      ['tolga', 'Evet amca. Bedava. Gel otur.'],
      [N, 'Balıkçı oturuyor. Önlüğü ıslak, eli balık kokuyor. Defne kum saatini çeviriyor. Kaan kamerayı açıp kapatıyor, yine açıyor.'],
      ['kaan', 'Tolga, bu ilk misafirimiz değil. Bu prova.'],
      ['tolga', 'Prova da insandır Kaan. Amca, simit?'],
      ['defne', 'Simit yok!'],
      [N, 'Balıkçı simidi alıyor, çayı alıyor, telefonunu ters çeviriyor. Beşinci dakikada uyuyor. Kaan çekmeyi unutmuş.']],
      tepki: [{ satir: 7, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme çırak. Reklamın ilk kuralı: otur.' }, { t: '(kum saatini çevir)', y: 0 }, { t: 'Abi, yapma.', y: -1, cevap: 'Yaparım. On dört yıldır yapıyorum.' }] }],
      next: 'v4' },
    v5: { set: 'sokak', on: ['arda'], lines: [
      [N, 'Arka sokakta bir sahafın önünde kitap kasaları, birinde bir kedi uyuyor. Arda seni tentenin altına, gölgeye çekiyor.'],
      ['arda', 'Açtım. Kaynak_K. Şifre bir tarihti. Altı rakam. Bir, dokuz, sıfır, dokuz, bir, beş. On dokuz Eylül iki bin on beş. Ne demek bilmiyorum. Ama açıldı.'],
      [N, 'On dokuz Eylül iki bin on beş. Tolga’nın plaketi geliyor aklına: Yılın Metni 2015, Yalınkat. Ödül hangi gün verildi? Plakette gün var mıydı?', 'plaket_gor'],
      [N, 'On dokuz Eylül iki bin on beş, on yıl önce. Ozan’ın lafı geliyor aklına: “Sen hep aynısın, on yıl önce de böyleydin.”', '!plaket_gor'],
      ['arda', 'K, Kavanoz demek. Klasörün içinde bir not dosyası var: “Kaynak: Kavanoz. İletişim: eski dost.” Otuz iki fotoğraf. Basılı sayfalar. Bir masanın üstünde, lambanın altında. Telefonla çekilmiş.'],
      [N, 'Arda telefonu çıkarıyor ama çevirmeden duruyor. Bu fotoğrafları göstermek işini, belki daha fazlasını riske atıyor.'],
      ['arda', 'Bunu sana göstermemem lazım. Sözleşme. Yakalanırsam Parlak bir daha iş vermez, belki dava açar. Ama sen... Sana inanıyorum. Ya da inanmak istiyorum.'],
      [N, 'Fotoğrafları bulmasını bir hafta önce kafede sen istemiştin; “Senin için” demişti. Şimdi söz verdiği şey elinde.', 'arda_foto'],
      [N, 'Dün doğum gününü kutlamıştın: mum, kurabiye, şarkı. Arda’nın gözlerinde hâlâ o mumun ışığı var.', 'arda_kutla'],
      [N, 'Ekranda otuz iki küçük kare. Sayfalar, sayfalar. Birinin köşesinde beyaz bir şey parlıyor.'],
      [N, 'Sahafın içinden yaşlı bir adam kafasını uzatıp bakıyor, sonra kitaplarına dönüyor. Kasadaki kedi bir gözünü açıp kapatıyor.'],
      [N, 'Arda yorgun. Bütün gece altı rakamlık bir şifreyi denemiş. Senin için. Ya da Parlak’a çizdiklerinin ağırlığından kurtulmak için.'],
      [N, 'Uzaktan, çay bahçesinin oradan Kaan’ın sesi geliyor: “{ad}! Nerede kaldın?” Arda telefonu göğsüne bastırıyor.']],
      ipucu: 'Bir fotoğraf binlerce kelimedir; ama yalnızca, ona yeterince uzun bakarsan. Arda’ya ne kadar güvendiğin, ne kadar bakmana izin vereceğini belirler.',
      choices: [
        { t: '“Göster. Birlikte bakalım. Büyüt.”', to: 'v5b', set: 'kupa_bak', delil: 'kupa', if: 'arda>=3', guven: { arda: +1 }, adim: 'i6_bardak.kupa' },
        { t: '“Bana gönder. Kimseye göstermeyeceğim. Söz.”', to: 'v5b', set: 'kupa_gonder', delil: 'kupa', if: 'arda_foto', adim: 'i6_bardak.kupa' },
        { t: '“Şimdi değil Arda. Kaan çağırıyor. Akşam.”', to: 'v5b', set: 'kupa_sonra', guven: { arda: -1, kaan: +1 } }] },

    v5b: { set: 'sokak', on: ['arda'], lines: [
      [N, 'Başlarınız değerek fotoğraflara bakıyorsunuz: sayfa bir, iki, üç. Senin görsel akışın. Sayfa yedi: YALNIKAT.', 'kupa_bak'],
      [N, 'Arda gönderiyor, otuz iki fotoğraf tek tek iniyor. Sayfa yedi: YALNIKAT. Arda solgun.', 'kupa_gonder'],
      [N, 'On sekizinci fotoğraf. Büyütüyorsun: sayfanın kenarı, masanın ahşabı ve sol üst köşede, yarısı kadraj dışında, beyaz bir kupa.', '!kupa_sonra'],
      [N, 'Kupada yarım harfler: “...EN İYİ ABİSİ.” Kulpun dibinde ince, sarımsı bir çizgi. Yapıştırıcı. Kırılıp onarılmış bir kulp.', '!kupa_sonra'],
      [N, 'Bu sabah vapurun kıçında güneşte parlayan aynı çizgi. Tolga’nın kupası; gövdesinden tutulan, kulpundan hiç tutulmayan kupa.', '!kupa_sonra'],
      ['arda', 'Ne oldu? Neden öyle bakıyorsun? Bu kupayı tanıyor musun?', '!kupa_sonra'],
      [N, 'Ağzını açıp kapatıyorsun. Bir kupa, bir abi, bir simit poşeti, bir lahmacun masası. Ağzının içinde bir isim büyüyor ve söyleyemiyorsun.', '!kupa_sonra'],
      [N, 'Arda telefonu cebine koyuyor. “Akşam. Ama akşam olunca belki korkarım. Belki silerim. Bilmiyorum.”', 'kupa_sonra'],
      [N, 'Gidiyorsun. Arkana bakıyorsun: Arda hâlâ tentenin altında, telefonu ekranına bakmadan elinde tutuyor.', 'kupa_sonra'],
      [N, 'Çay bahçesinde Kaan ayakta seni bekliyor. Arda’nın arkandan geldiğini, ikinizin arasında bir şey olduğunu da görüyor.']],
      next: 'v6' },

    v6: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Moda’da deniz kenarı bir çay bahçesi. Masada tost, gözleme, demlik. Tolga herkesin bardağını dolduruyor, kendisi kupasından içiyor.'],
      [N, 'Kupa masanın ortasında, yapıştırıcı çizgisi güneşte parlıyor. Bir saat önce ekranda gördüğün çizgi.', 'delil_kupa'],
      [N, 'Kupa masanın ortasında duruyor ve sen gözünü ondan alamıyorsun. Bir saat önce bu kupayı bir fotoğrafın köşesinde gördün.'],
      [N, 'Tolga’nın kupası masanın ortasında. Bugün masadaki herkes ondan bir yudum aldı; Tolga ikram etti, “şans getirir” dedi.', '!delil_kupa'],
      [N, 'Kaan yanına oturup sesini alçaltıyor, gözleri denizde.'],
      [N, 'Kaan’ın bileğindeki kalem izi gitmiş. İki haftadır siyah kalem kullanıyor. Bir şey kaybolmuş gibi bakıyorsun.'],
      ['kaan', 'O barmen sana ne gösterdi? Sahafın önünde. Gördüm. Kıskançlık değil bu. Ya da biraz. Ama asıl şu: bir şey bulduysan, bilmem lazım. Bugün Tolga’yı izledim. Bütün gün. Hiçbir şey görmedim. Ya da her şeyi gördüm, bilmiyorum.'],
      [N, 'Defne masanın öbür ucundan sana bakıyor; gözleri soruyor. Ortağın bir şey biliyor, yüzünden okunuyor.'],
      [N, 'Çınarın gölgesi masada kıpırdıyor. Çaycı çocuk tepsisiyle bardakları çarptırmadan koşturuyor. Denizden yosun ve tuz kokusu.'],
      [N, 'Tolga Kemal Amca’yı taklit ediyor: “Ömrüm beklemekle geçti evladım!” Herkes gülüyor, Kaan bile, istemeden. Tolga kupasını kaldırıyor: “Bekleyene!”'],
      [N, 'Elindeki şeyi kime söyleyeceksin? Bir kupa, bir köşe, bir yapıştırıcı çizgisi. Kanıt mı, tesadüf mü? Bir abinin kaderini değiştirecek bir şey.']],
      ipucu: 'Bir kanıtı kime gösterdiğin, onun nasıl kullanılacağını belirler. Elinde ne olduğunu bilmeyen biri ise yalnızca bir kupadan söz edemez.',
      choices: [
        { t: 'Kaan’ın kulağına: “Bir fotoğraf var. Tolga’nın kupası, sızan sayfaların yanında.”', to: 'v6b', set: 'kupa_kaan', if: 'delil_kupa', guven: { kaan: +1 } },
        { t: 'Defne’ye bir mesaj at: “Kupa. Fotoğrafta. Sonra anlatacağım.”', to: 'v6b', set: 'kupa_defne', if: 'delil_kupa', guven: { defne: +1 } },
        { t: '“Bir şey göstermedi. Eski bir arkadaş, o kadar.”', to: 'v6b', set: 'kupa_sakla' }] },

    v6b: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kaan’ın yüzü kıpırdamıyor ama bardağı tabağa çarpıyor: tık. Tolga’ya uzun uzun bakıyor. Tolga fark edip kupasını kaldırıyor, gülümsüyor.', 'kupa_kaan'],
      ['kaan', 'Kupa. Herkesin bildiği bir kupa. Bu bir kanıt mı, bir tuzak mı? Biri kupayı oraya koymuş olabilir. Ya da o. Bir hafta. Bana bir hafta ver. Ve kimseye söyleme. Selma’ya bile. Henüz.', 'kupa_kaan'],
      [N, 'Defne mesajı okuyunca bembeyaz. Gözlemesini ikiye, dörde, sekize bölüyor, yemiyor. Gözleme bu stresi hak etmedi.', 'kupa_defne'],
      [N, 'Telefonun titriyor. Defne: “Kupa mı? TOLGA’nın kupası mı? Emin misin? Ben emin değilim. Ben hiçbir şeyden emin değilim artık. Ama ortak. Ortak.”', 'kupa_defne'],
      [N, 'Kaan bir şey demiyor ama bakışı sende bir saniye fazla kalıyor. Bir şey sakladığını biliyor gibi.', 'kupa_sakla'],
      [N, 'Masaya bir sessizlik çöküyor. Tolga kalkıp bardakları topluyor. “Dönüş vapuru beşte. Ben kızıma bir kitap alacağım. İskelede buluşuruz.” Kupasını çantasına koyuyor.'],
      [N, 'Kaan işleri dağıtıyor: kendisi kayıtlara bakacak, Arda çizimleri bitirecek. Sen ve Defne iskeleye. Saat dört buçuk, deniz turuncu.']],
      next: 'v7' },

    v7: { set: 'vapur_guverte', mood: 'safak', on: ['defne'], lines: [
      [N, 'Dönüş vapuru. Güneş Sarayburnu’nun arkasına iniyor, kubbeler kara bir kesik gibi.'],
      [N, 'Defne’yle arka güvertede korkuluğa yaslanmışsınız, termosu aranızda. Bu sefer içinde çay değil, kendi yaptığı ıhlamur var; kokusu rüzgârda dağılıyor.'],
      [N, 'Defne’nin saçı at kuyruğundan kurtulmuş, yüzüne yapışıyor. Bugün sokakta on iki yabancıya çay uzatırken gülen bir Defne vardı.'],
      [N, 'Kaan iç salonda kulaklıkla kayıt izliyor. Tolga son anda yetişmiş, elinde kitapçı poşeti, öbür uçta uyukluyor. Arda Kadıköy’de kaldı.'],
      ['defne', 'Bir şey söyleyeceğim. Ama önce bana bir şey söyle. Bana her şeyi anlatıyor musun? Gerçekten her şeyi?'],
      [N, 'Defne’nin sesi sakin, gözleri suda; elleri termosun kapağını açıp kapatıp duruyor.'],
      [N, 'Selma Hanım’ın odasında onun sırrını, Ozan’ı anlatmıştın. Defne o günü unutmadı; bu soru oradan geliyor.', 'selma_ozan'],
      [N, 'Ortaksınız: Defne’nin listeleri, senin soruların. Ama her ortaklık, iki kişiden birinin bir şey saklamasıyla sınanır.', 'ittifak'],
      [N, 'Ortaklığı reddetmiştin, Defne yine de burada, yanında. Belki yalnız kalanın kaybedeceği sözünü kendisi de sınıyordur.', 'tek_basina'],
      [N, 'Nurten Abla’nın aramasını bu sabah, kupayı biraz önce ona anlatmıştın. Defne her şeyi bildiğini sanıyor. Biliyor mu?', 'nurten_defneye'],
      ['defne', 'Çünkü ben sana bir şey anlatmadım. Ozan bana dün gece bir şey daha yazdı. “Kuzen, dikkat et. Senin ajansta biri, senin adını kullanmış. Patron ‘Defne’nin ajansından’ diye konuşuyor.” Benim adımı. Neden?'],
      [N, 'Defne’nin adı. Bir haftadır şüphenin gölgesi kuzeni yüzünden onun üstündeydi; şimdi o gölgenin biri tarafından bilerek üstüne çekildiği anlaşılıyor.'],
      [N, 'Defne’nin sesi çatlıyor. Termosun kapağı elinden kayıp güverteye düşüyor ve yuvarlanıyor; ikiniz de eğilmiyorsunuz.']],
      ipucu: 'Defne her şeyi istiyor. Bazen her şeyi vermek bir kalkan olur, bazen bir yük. Bir söz ise ancak tutulursa bir şeydir.',
      choices: [
        { t: '“Söz. Bundan sonra her şeyi. Ne olursa olsun.”', to: 'v7b', set: 'defne_soz', guven: { defne: +1 }, adim: 'i6_bardak.defne' },
        { t: 'Şimdi anlat: Nurten’in dosyası, kupa, Tolga’nın vapurdaki sorusu. Her şey.', to: 'v7b', set: 'defne_hepsi', guven: { defne: +2, kaan: -1 }, adim: 'i6_bardak.defne' },
        { t: '“Defne, bazı şeyleri seni korumak için söylemiyorum.”', to: 'v7b', set: 'defne_mesafe', guven: { defne: -1 } }] },

    v7b: { set: 'vapur_guverte', mood: 'safak', on: ['defne'], lines: [
      [N, 'Defne uzun uzun bakıyor. Sonra turuncu bir nota “Söz” yazıp ceketinin iç cebine, ilk notun yanına yapıştırıyor. Cebi artık küçük bir arşiv.', 'defne_soz'],
      [N, 'Anlatıyorsun, her şeyi: gece yarısı arama, mavi dosya, Tolga’nın “sabaha karşı”sı, kupa, fotoğraf. Defne hiç kesmiyor. Gözleri büyüdükçe büyüyor.', 'defne_hepsi'],
      ['defne', 'Benim adımı kullanmış. Ozan’ın patronuna. “Defne’nin ajansından.” Neden? Çünkü ben kuzeniyim. Kolay. Kolay bir isim. Ve Tolga ilk gün, o toplantıda, beni ortaya atan oydu.', 'defne_hepsi'],
      [N, 'Defne bir süre hiçbir şey demiyor. Vapur düdüğü uzun uzun çalıyor. Defne’nin elleri korkulukta kenetli, parmak uçları morarmış. Soğuktan değil.', 'defne_hepsi'],
      [N, 'Defne korkuluğu iki eliyle sıkıyor, ağlamıyor. Bir nota tek bir isim yazıp cebine koyuyor. Görmüyorsun. Gerek de yok.', 'defne_hepsi'],
      [N, 'Defne başını sallıyor. “Korumak. Babam da öyle der. Eczaneyi korumak için. Beni korumak için.” Vapurun öbür ucuna yürüyor. Yalnız.', 'defne_mesafe'],
      [N, 'Vapur Karaköy’e yanaşıyor: halatlar, iskele, kalabalık ve son ışıkta altın rengine bürünmüş martılar.']],
      next: 'v7c' },

    v7c: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'İskelede ekip dağılıyor. Tolga el sallıyor: “Pazartesi simit bendendir!” Kaan sana bir an bakıp kalabalığa karışıyor.'],
      [N, 'Kalabalık dağılınca iskelede yalnız kalıyorsun; ya da öyle sanıyorsun. Simitçinin boş tablasının yanında elleri cebinde biri duruyor. Kaan. Gitmemiş.'],
      ['kaan', 'Seni tramvaya kadar götüreyim dedim. Ya da metroya. Ya da nereye gidiyorsan. Bugün uzun bir gündü.'],
      [N, 'Yürüyorsunuz. Karaköy’ün akşamı yine aynı: ızgara kokusu, bir meyhaneden fasıl, rıhtımda oltalar. Ama bu akşam her şey biraz daha yavaş akıyor.'],
      [N, 'Kaan bir süre konuşmuyor, sonra korkuluğu dolaylı yoldan anıyor. “Vapurlar titrer. Yanaşırken. İnsan tutunacak bir şey arar.” Kulaklarının ucu kırmızı. Bu adamın kulakları ondan daha dürüst.', 'korkuluk_el'],
      [N, 'Kaan bir süre konuşmuyor, sonra sabahki şakanı hatırlatarak gülüyor. “Deneme süresine dahil” diyor. “Not vermiyorum. Ama aklımda.”', 'korkuluk_saka'],
      [N, 'Kaan konuşmuyor. Vapurda elini çektiğini biliyor, söylemiyor. Bu akşam aradaki mesafeyi bir adım fazla tutuyor.', 'korkuluk_geri'],
      ['kaan', 'Arda. İyi bir çizer. Gerçekten. Bugün on iki kare çizdi, hepsinde bir tilki var. Senin için mi çiziyor o tilkileri? Sorma, cevap verme. Yalnızca merak ettim. Bir kere sorayım dedim.'],
      [N, 'Tramvay durağında Kaan duruyor. Gözlerinde bir soru ve onu sormama sözü. “Pazartesi” deyip Galata yokuşunu tırmanıyor.'],
      [N, 'Kaan’ın son cümlesi kulağında kalıyor: bir kere sorayım dedim. Kaan bir şeyi bir kere sorar ve bir daha sormaz; bunu artık biliyorsun.'],
      [N, 'Kaan’ın sırtı yokuşta küçülüyor. Dönecek mi? Dönmüyor. Ama lambanın altında bir saniye duruyor, sonra köşeyi dönüyor.'],
      [N, 'Arda arıyor, arkada otobüs sesi. “Kadıköy’deyim hâlâ. Fotoğrafları silmedim. Silemedim. Ne zaman istersen.”', 'kupa_sonra'],
      [N, 'Arda’dan mesaj: “Eve vardım. Fermuar kuyruğunu helikopter gibi sallıyor. Fotoğraflar telefonumda değil artık. Bir yerde sakladım.”', '!kupa_sonra'],
      [N, 'Arda sesini alçaltıyor. “O kupayı tanıdın, değil mi? Yüzünden anladım. Söyleme. Ama dikkat et. Kupası olan biri kupasını kaybettiğini fark edince ne yapar?”', 'delil_kupa'],
      [N, 'Pazar. Annen düşünürken bileziğini çeviriyor. Baban balkonda, gazetenin kenarında bir vapur, bir martı, bir kum saati.', 'maas_anne'],
      [N, 'Pazar. Baban balkonda, dizinde deri defter. İlk sayfada bir vapur ve not: “Kadıköy. Pazar. R.” Annen mutfaktan bakıyor, sormuyor. Henüz.', 'maas_baba'],
      [N, 'Pazar. Annen sessiz, baban gazeteye vapur çiziyor. Senin kafanda panonun bütün kâğıtları.', '!maas_anne'],
      [N, 'Pazar sessiz geçiyor. Arda’nın çizimleri geliyor: on iki misafir, on iki bardak, on iki küçük tilki. Kaan’dan tek mesaj: “Pazartesi erken gel. Selma’ya söyleyeceğim.”']],
      next: 'g6sohbet' },

    // Mini oyun (sohbet): pazar gecesi Nurten Abla yazıyor.
    g6sohbet: { set: 'ev', mood: 'gece', lines: [
      [N, 'Pazar gecesi, on bir. Telefonun titriyor. Nurten Abla. Nurten Abla mesaj yazmaz, arar. Bu gece yazıyor, harf harf.']],
      ipucu: 'Nurten Abla yirmi altı yıldır o masada yalnız. Ona yarın sabah yanında olacağını söylemek, bir dosyadan çok şey bulur.',
      oyun: { tur: 'sohbet', kim: 'nurten', soru: 'Nurten Abla yazıyor. Cevap ver.', akis: [
        ['nurten', 'uyumadın değil mi. ben de uyumadım'],
        ['nurten', 'anahtar bulundu. yeleğimin öbür cebindeymiş. dosya yok ama'],
        { secenek: [
          { t: 'Abla, kendini suçlama. Dosya bulunur.', y: 1, cevap: [['nurten', 'bulunur da kimin elinden bulunur']] },
          { t: 'Selma Hanım biliyor mu?', y: 0, cevap: [['nurten', 'bilmiyor. yarın söyleyeceğim. ya da söyleyemeyeceğim']] },
          { t: 'Abla, belki kendin kaldırdın.', y: -1, cevap: [['nurten', 'ben bir şey kaldırırsam yerini bilirim evladım. yirmi altı yıldır']] }] },
        ['nurten', 'yarın selma’ya ben mi söyleyeyim. sen mi'],
        { secenek: [
          { t: 'Beraber söyleyelim. Sabah, ilk iş.', y: 1, sonuc: 'beraber', cevap: [['nurten', 'beraber. tamam. lokum getiririm. iki kutu']] },
          { t: 'Sen söyle abla. Senin dosyan.', y: -1, sonuc: 'yalniz', cevap: [['nurten', 'tamam. ben söylerim. ben bir şey demiyorum ama söylerim']] }] }],
        sonucMetni: { beraber: 'Nurten Abla bir gül atıyor. Sonra bir lokum. Emoji kullanmayı bu gece öğrenmiş.', yalniz: 'Nurten Abla “tamam” yazıyor. Sonra çevrimdışı. Sonra yine çevrimiçi.' } },
      choices: [
        { t: 'Nurten Abla’yla Selma’ya beraber gideceksiniz.', to: 'g6sohbet_iyi', sonuc: 'beraber', set: 'g6_nurten_beraber', adim: 'i6_yan.nurten' },
        { t: 'Nurten Abla Selma’ya yalnız gidecek.', to: 'g6sohbet_kotu', set: 'g6_nurten_yalniz' }] },

    g6sohbet_iyi: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonu komodine bırakıyorsun. Yarın erken çıkacaksın. Annen bunu bilmiyor ama kahvaltını şimdiden hazırlamış.'],
      [N, 'Buzdolabında sarı bir not: “Erken çıkarsan bunu ye.” Annen her şeyi senden önce biliyor.']],
      next: 'v8' },

    g6sohbet_kotu: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonu komodine bırakıyorsun. Ekran bir süre daha yanıyor. Nurten Abla hâlâ çevrimiçi.'],
      [N, 'Yirmi altı yıldır o masada. Yarın sabah da orada olacak. Yalnız.']],
      next: 'v8' },
    v8: { set: 'ofis', on: ['selma', 'defne', 'kaan', 'tolga', 'nurten'], sure: 10, lines: [
      [N, 'Pazartesi sabahı. Herkes ayakta, kimse masasında değil. Defne’nin masasının etrafında yarım daire, ortada elinde mavi dosyayla Selma Hanım.'],
      [N, 'Mavi, köşeleri yıpranmış, kapağına elle yazılmış: “Puantaj. Bu ay.” Nurten Abla’nın dosyası.'],
      [N, 'Merdivende bir şey sezmiştin. Kapı ardına kadar açıktı, Selma Hanım’ın sesi koridora taşıyordu. Tolga simitleri bırakmış, dağıtmamış.'],
      [N, 'Defne’nin masasının alt çekmecesi açık: içinde yapışkan not desteleri, yedek termos kapağı, bir paket kraker ve dosyanın çıkarıldığı boşluk.'],
      ['selma', 'Bu sabah Nurten Hanım’la birlikte bütün masalara baktık. Herkesinkine. Kaan’ınkine de, Tolga’nınkine de, benimkine de. Dosya burada çıktı. Defne’nin çekmecesinde.'],
      [N, 'Defne bembeyaz, sesi çıkmıyor. Termos elinden düşmek üzere, Nurten Abla tutup eline geri veriyor. Nurten Abla’nın gözleri kıpkırmızı.'],
      ['defne', 'Ben... ben almadım. Ben o dosyayı hiç görmedim. Çekmecem kilitli değil, herkes açabilir. Ben almadım Selma Hanım. Yemin ederim.'],
      [N, 'Tolga arkada, kupası elinde, başını iki yana sallıyor. “Ah Defne. Ah kızım.” Kimse ona dönmüyor.'],
      [N, 'Kaan’ın yüzü taş kesmiş, gözleri Tolga’da. Bir hafta istemişti; bir hafta dolmadı.', 'kupa_kaan'],
      [N, 'Defne’nin cebinde üstüne bir isim yazılmış katlanmış bir not var. Defne elini cebine sokuyor, ama çıkarmıyor.', 'defne_hepsi'],
      [N, 'Dosyanın kaybolduğu akşam Tolga Nurten Abla’dan lokum istemişti. İki dakika. Nurten Abla sana bakıyor, ağzını açmıyor.'],
      ['selma', 'Defne. Bir hafta evde kalacaksın. Bu bir ceza değil. Bir ara. Bu dosyayı kimin koyduğunu bilmiyorum. Ama burada çıktı. Kadroya bir kişi alınacak ve bu ofiste kimin neyi sakladığını bilmeden kimseyi alamam.'],
      [N, 'Brif yazıcıdan inip Defne’nin bacağına sürtünüyor. Defne okşamıyor, elleri termosta donmuş. Kedi yine de ayrılmıyor. Kimin suçsuz olduğunu bilen biri varsa o da Brif.'],
      [N, 'Pencereden Haliç’in sabah ışığı giriyor; köprüde oltalar, bir vapur düdüğü. Dünya her zamanki gibi; bu oda hariç.'],
      [N, 'Defne başını eğiyor. Bütün ofis sana bakıyor. Herkes Defne’yle ortak olduğunu biliyor. Ya da tersini.'],
      [N, 'Nurten Abla kalabalığın arkasından sana bakıyor. Selma Hanım’a beraber gidecektiniz. Selma Hanım sizden önce davranmış.', 'g6_nurten_beraber'],
      [N, 'Nurten Abla kalabalığın arkasında, yalnız. Dün gece “Ben söylerim” demişti. Söyleyememiş.', 'g6_nurten_yalniz']],
      ipucu: 'Bir arkadaşı herkesin önünde savunmak bir kalkandır; ama elinde bir kılıç yoksa kalkan kırılabilir. Yanlış zamanda söylenen doğru bir isim, doğru kişiyi uyarabilir.',
      choices: [
        { t: '“Defne almadı. Çekmeceye biri koydu. Bunu kanıtlayacağım.”', to: 'v8b', set: 'defne_kalkan', guven: { defne: +2, kaan: +1 } },
        { t: 'Sus. Şimdi değil. Defne’nin elini sık, bir kez.', to: 'v8b', set: 'defne_sessiz', guven: { defne: -1 }, varsayilan: true },
        { t: '“Tolga abi, dosyanın alındığı akşam Nurten Abla’nın masasındaydın.”', to: 'v8b', set: 'tolga_sucla', guven: { kaan: -1, defne: +1 } }] },

    v8b: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ofis', on: ['selma', 'defne', 'kaan', 'tolga', 'nurten'], lines: [
      [N, 'Sesin taş duvarlarda yankılanıyor. Selma Hanım gözlüğünü indiriyor. “Kanıtla. Lütfen. Bir hafta. Sana da bir hafta.” Defne ıslak, şaşkın, minnettar bakıyor.', 'defne_kalkan'],
      [N, 'Kaan bir adım öne çıkıyor. “Ben de” diyor. “Ben de kanıtlayacağım.” Selma Hanım ikinize bakıyor ve bir şey söylemiyor, ama yüzünde bir şey yumuşuyor.', 'defne_kalkan'],
      [N, 'Defne’nin elini bulup bir kez sıkıyorsun. Defne elini çekmiyor ama sıkmıyor da; sonra elini bırakıp çantasını alıyor.', 'defne_sessiz'],
      [N, 'Ofis donuyor. Tolga’nın yüzü önce boş, sonra kırılıyor. Üzgün abi yüzü. “Ben mi? Lokum istedim. Nurten, söyle. On dört yıldır her gün lokum isterim.”', 'tolga_sucla'],
      ['nurten', 'İstedi. Her gün ister. Doğru.', 'tolga_sucla'],
      [N, 'Selma Hanım sert bakıyor. “Kanıtsız suçlama kavanoza bile atılmaz.” Kaan gözlerini kapatıyor, bir hafta istemişti. Tolga artık birinin ona baktığını biliyor.', 'tolga_sucla'],
      [N, 'Defne çantasını, termosunu, yapışkan notlarını alıp kapıya yürüyor. Kapıda durup önce sana, sonra bütün ofise bakıyor; Tolga’da bir saniye kalıyor.'],
      [N, 'Merdivende topuk sesleri iniyor; seksen altı basamak. Bu sefer kimse saymıyor.'],
      [N, 'Nurten Abla mavi dosyayı Selma Hanım’ın elinden alıp göğsüne bastırıyor. Çekmeceye koymuyor, masanın üstüne bırakıp üstüne lokum kutusunu koyuyor. Mühür gibi.'],
      [N, 'Selma Hanım odasına girip kapıyı tamamen kapatıyor. Brif yazıcıya dönmüyor, Defne’nin boş sandalyesine kıvrılıyor. Nöbeti devraldı.'],
      [N, 'Masana oturuyorsun. Feride Hanım’ın bardağının içinde katlanmış turuncu bir not var: “Seni bekliyorum. Ortak.” Defne bu sabah, her şeyden önce koymuş.'],
      [N, 'Masana oturduğunda ekranında Defne’nin merdivenden yazdığı bir mesaj bekliyor: “Seksen altı. Saydım. İnerken de sayılıyormuş. Bir hafta. Ortak.”'],
      [N, 'Bir mesaj daha, Kaan’dan, bir metre öteden: “Bu gece Mezarlık’ı açacağım. Hepsini. Bir şey bulmamız lazım. Tolga’nın masasına da yarın sabah ben bakacağım.”'],
      [N, 'Telefonu kapatıyorsun ve ekranın karanlığında kendi yüzünü görüyorsun: yorgun ama dik. Bir ay önce bu yüzü tanımazdın.'],
      [N, 'Kaan’ın mesajını okurken başını kaldırıyorsun. Kaan ekranına bakıyor ama gözünün ucuyla seni izliyor. Başını bir milim sallıyorsun; Kaan da.'],
      [N, 'Tolga masasında kupasına çay dolduruyor, kulpundan değil gövdesinden tutarak. Sana bakıp gülümsüyor; her zamanki gibi. Fazla her zamanki gibi.']],
      son: true,
      gelecek: 'Gelecek bölüm: Gömülü Fikirler. Kaan’ın çekmecesi açılıyor, babanın kutusu açılıyor ve bir ofisin en eski abisi sana bir teklifle geliyor. Ama Selma Hanım’ın kapısının önünde bu kez Kaan bekleyecek.' }
  }
};
