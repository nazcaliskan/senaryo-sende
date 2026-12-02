import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 6: "Ödünç Bardaklar"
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

export const cast = {};

export const bolum6 = {
  start: 'v0',
  nodes: {
    v0: { set: 'iskele', bolum: 'Bölüm 6 · Ödünç Bardaklar', on: ['kaan', 'defne'], lines: [
      [N, 'Dün gece Nurten Abla’nın sesi titriyordu; bu sabah Karaköy iskelesinde herkes gülüyor. Biri mavi bir dosyayı çaldı ve şimdi seninle aynı vapura binecek. Güzel bir gezi olacak, belli.'],
      [N, 'Saat dokuz ve Karaköy iskelesinin önü kalabalık: simitçiler, çaycılar, sırt çantalı turistler, takım elbiseli adamlar. Martılar korkuluklarda rüzgâra karşı dizilmiş, Haliç’ten serin, tuzlu bir hava geliyor.'],
      [N, 'Kavanoz ekibi turnikelerin önünde toplanmış. Kaan’ın elinde bir kamera çantası, omzunda bir tripod; Defne termosuyla, yanında katlanır bir masa ve bir torba ince belli bardak. Bardaklar Feride Hanım’ın; Kavanoz’a ödünç verilmiş, bir de üstüne güven.'],
      [N, 'Rıhtımdaki saat dokuzu iki geçiyor. Bir vapur Üsküdar’a kalkıyor, biri Eminönü’nden geliyor ve körfezin ortasında birbirlerine düdükle selam veriyorlar. Turnikelerin önünde bir çocuk annesinin elinden kurtulup martılara koşuyor.'],
      [N, 'Kaan bu sabah siyah ceket yerine lacivert bir kazak giymiş, kollarını dirseklere kadar sıvamış. Seni görünce başını sallıyor. Dün gece iyi geceler yazmıştı; noktasıyla.', 'tesekkur_kaan'],
      [N, 'Kaan seni görünce başını sallıyor. Bu sabah siyah ceket yok, lacivert bir kazak var; gözlerinin altı mor, uyumamış.', '!tesekkur_kaan'],
      [N, 'Defne termosunu sana uzatıyor; bu sabah içinde nane var. Dün gece babası onu yemeğe çağırmıştı ve yüzünde üç aydır görmediğin bir şey var: tok bir uykunun izi.', 'tesekkur_defne'],
      [N, 'Defne termosunu uzatıyor; çayın içinde bu sabah nane var. Yüzü solgun ama gözleri dikkatli, etrafı tarıyor, her gelene bakıyor; insan değil, güvenlik kamerası.', '!tesekkur_defne'],
      [N, 'Nurten Abla burada değil; zaten gelmeyecekti, “Ben vapurda midem bulanır” demişti. Ama dün gece telefonda sesi titriyordu: mavi dosya, çekmece, iki dakika.'],
      [N, 'O dosyada ne yazdığını satır satır biliyorsun: 19.50, 22.00. Şimdi dosya yok ve bu bilgiyi taşıyan iki kişi kaldı: sen ve Nurten Abla.', '!bordro_al'],
      [N, 'O dosyaya bakmamış, bordronu alıp çıkmıştın. Şimdi dosya yok ve içinde ne olduğunu Nurten Abla’dan başka kimse bilmiyor; bir de dosyayı alan.', 'bordro_al'],
      [N, 'Kaan kamerayı kontrol edip objektifi siliyor, Defne bardakları sayıyor: on iki. Kimse Nurten Abla’dan söz etmiyor. Bilmiyorlar mı, yoksa biliyorlar da mı susuyorlar?'],
      [N, 'İskelenin ucundan simit kokusu ve tanıdık, kalın, bol bir kahkaha geliyor. Tolga elinde simit poşeti, omzunda çantası, çantanın ağzından görünen kırmızı harflerle geliyor.']],
      ipucu: 'Bir sırrı kimin kulağına koyduğun, o sırrın nasıl büyüyeceğini belirler. Bazen en güvenli yer, hiçbir kulak değildir.',
      choices: [
        { t: 'Tolga gelmeden Kaan’a fısılda: “Nurten Abla’nın dosyası çalınmış.”', to: 'v0b', set: 'nurten_kaana', guven: { kaan: +1 } },
        { t: 'Defne’nin koluna gir, yürürken anlat.', to: 'v0b', set: 'nurten_defneye', guven: { defne: +1 } },
        { t: 'Kimseye söyleme. Tolga’yı izle.', to: 'v0b', set: 'nurten_sakla' }] },

    v0b: { set: 'iskele', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kaan’ın kulağına eğiliyorsun. Kaan kamerayı indiriyor; yüzünde hiçbir şey değişmiyor, ama parmakları objektifin kapağını sıkıyor. “Sonra” diyor dudaklarını oynatmadan. “Vapurda.” Vantrolog olsa bu kadar başarılı olurdu.', 'nurten_kaana'],
      [N, 'Defne’nin koluna girip turnikelere doğru yürürken anlatıyorsun. Defne’nin adımları yavaşlıyor. “Çekmece mi?” diyor. “Nurten Abla’nın çekmecesi mi? O çekmeceyi Selma bile açamaz.” Kolunu sıkıyor.', 'nurten_defneye'],
      [N, 'Bir şey söylemiyor, Tolga’ya bakıyorsun. Tolga gülüyor, simit dağıtıyor, Defne’nin saçını karıştırıyor, Kaan’ın omzuna vuruyor; her zamanki Tolga. Fazla mı her zamanki?', 'nurten_sakla'],
      ['tolga', 'Günaydın Kavanoz! Kadıköy seferi! Simit bendendir, bugün vapur simidi, susamı bol! Kaan, kamera tamam mı? Çıraklar, uykunuz var mı? Benim yok, ben vapur görünce gençleşirim.'],
      [N, 'Tolga bütün ekibe tek tek sarılıyor; Defne’ye, Kaan’a, hatta Arda’ya. Arda önce şaşırıyor, sonra gülüyor. Tolga’nın kolları büyük ve sıcak, sarıldığı herkes bir an küçülüyor.'],
      [N, 'Tolga sana bir simit uzatırken çantası omzundan kayıyor ve ağzından kupası görünüyor: DÜNYANIN EN İYİ ABİSİ. Kupayı çekimde kullanacakmış, “şans getirir” diye.'],
      [N, 'Turnikelerin önünde biri daha var. Bu sefer yeşil önlük yok; kot bir ceket, sırtında bir çanta, elinde bir çizim defteri. Arda.'],
      [N, 'Arda seni görüp bir an duruyor, sonra Kaan’a dönüp elini uzatıyor. Kaan elini kısa ve sert sıkıyor; tokalaşmadan çok imza atar gibi.'],
      ['kaan', 'Arda. Storyboard için. Selma Hanım önerdi. Aşağıdaki kafeden, ucuz ve iyi, dedi. Tanışıyorsunuz galiba.'],
      [N, 'Kaan bunu sana bakmadan söylüyor, ama son cümlede sesi bir ton iniyor: “Tanışıyorsunuz galiba.” Arda yalnızca sol tarafıyla gülümsüyor.'],
      [N, 'Arda’nın cebinde yeni bir kalem duruyor: siyah, ince uçlu, kemirilmemiş. Senin aldığın.', 'arda_hediye'],
      [N, 'Arda’nın gözleri seninkilerde bir saniye fazla kalıyor; dün mumunu üflerken tuttuğu dilek hâlâ yüzünde yazılı.', 'arda_kutla'],
      [N, 'Vapur yanaşıyor, halatlar atılıyor ve iskele sallanıyor. Kalabalık bir dalga gibi ileri atılıyor, turnikeler biplemeye başlıyor ve hepiniz aynı vapura biniyorsunuz; dramatik gerilim için bundan iyi bir mekân olamazdı.']],
      next: 'v1' },

    v1: { set: 'vapur_guverte', on: ['kaan', 'arda', 'defne', 'tolga'], lines: [
      [N, 'Vapurun salonu ahşap sıralarla dolu. Çaycı tepsisiyle dolaşıp “Çay, simit, tost!” diye bağırıyor; camlar tuzlu ve buğulu, martılar vapurun arkasında bir bulut gibi.'],
      [N, 'Ekip dağılıyor. Tolga çaycının tepsisinden dört çay alıyor ve ödemenize izin vermiyor. Kaan iç salonda cam kenarında bir sıraya oturup kamerayı dizine koyuyor; yanı boş.'],
      [N, 'Arda arka güverteye çıkıp korkuluğa dayanıyor ve çizim defterini açıp martıları çiziyor. Rüzgâr saçlarını dağıtıyor; yanında yer var.'],
      [N, 'Defne pencerenin önünde yalnız, termosu kucağında, telefonu elinde. Bir şey okuyup telefonu ters çeviriyor; demini bekle, kendi kendine.'],
      [N, 'Kaan’a Nurten Abla’yı fısıldamıştın ve “vapurda” demişti. Şimdi yanındaki boş yer bir davet gibi duruyor.', 'nurten_kaana'],
      [N, 'Defne’ye Nurten Abla’yı anlatmıştın. Şimdi pencereden bakıyor, ama aklı o çekmecede.', 'nurten_defneye'],
      [N, 'Tolga salonun ortasında yaşlı bir teyzeyle sohbet ediyor, teyzenin torununu soruyor ve teyze gülüyor. Tolga her yerde biraz evinde; vapurda bile.'],
      [N, 'Ayakta kalıp bardağındaki çaya bakıyorsun; vapurun sallantısıyla çay bardağın içinde küçük dalgalar yapıyor. Tavşan kanı, Feride Hanım’ın sevdiği renk. Bir yudum alıyorsun, dilin yanıyor ama bırakmıyorsun.'],
      [N, 'Üç boş yer, üç kişi. Vapur Haydarpaşa’ya doğru dönerken güverte sallanıyor ve elinde çay bardağıyla ayakta durmak gittikçe zorlaşıyor; karar vermen lazım, yoksa çay senin yerine verecek.']],
      ipucu: 'Bir vapurda kimin yanına oturduğun, yirmi dakikalık bir yolculuk değil; bir günün rengi. Bunu herkes görecek.',
      choices: [
        { t: 'Kaan’ın yanına otur. İç salon.', to: 'v1b', set: 'koltuk_kaan', guven: { kaan: +1 } },
        { t: 'Arka güverteye çık. Arda’nın yanına.', to: 'v1b', set: 'koltuk_arda', guven: { arda: +1 } },
        { t: 'Defne’nin yanına otur. Pencere kenarı.', to: 'v1b', set: 'koltuk_defne', guven: { defne: +1 } }] },

    v1b: { set: 'vapur_guverte', on: ['kaan?koltuk_kaan', 'arda?koltuk_arda', 'defne?koltuk_defne'], lines: [
      [N, 'Kaan’ın yanına oturuyorsun. Kamerayı öbür dizine alıp aranızda yer açıyor ve bir süre ikiniz de pencereden bakıyorsunuz; Kız Kulesi geçiyor, küçük, beyaz, sisli.', 'koltuk_kaan'],
      ['kaan', 'Dün gece söylediklerin. Nurten Abla. Selma’ya söyleyeceğim. Ama önce Tolga’ya bakmak istiyorum. Bugün. Bütün gün. Kendi gözümle.', 'koltuk_kaan'],
      [N, 'Kaan bunu alçak sesle söylüyor, gözleri Tolga’da. Tolga teyzeye simit ikram ediyor; Kaan’ın kameranın üstündeki elleri bembeyaz.', 'koltuk_kaan'],
      [N, 'Kaan bir süre susuyor, sonra kamerayı açıp bu sabah çektiği bir kareyi gösteriyor: iskele, martılar ve bir köşede, bulanık, simidini yiyen sen. Kadrajın içinde olduğunu bilmiyordun.', 'koltuk_kaan'],
      [N, 'Arda’nın yanında korkuluğa dayanıyorsun. Arda rüzgârda çizmeye devam ediyor; bir martı, bir kuyruk, bir kanat. Sonra defteri sana uzatıyor. Sayfanın köşesinde, vapurun korkuluğunda küçük bir tilki oturuyor.', 'koltuk_arda'],
      ['arda', 'Kaan Bey bana tuhaf bakıyor. Sen ona bir şey mi anlattın? Benim hakkımda? Kızmam. Merak ediyorum.', 'koltuk_arda'],
      [N, 'Arda’ya bakıp ne diyeceğini düşünürken bir martı ikinizin arasına, korkuluğa konuyor. Arda gülüyor. “Çizeyim mi seni?” diyor martıya. Martı, telif hakkı istemeden uçup gidiyor.', 'koltuk_arda'],
      [N, 'Arda defterini kapatıp sesini alçaltıyor. “Kadıköy’de sana bir şey göstereceğim” diyor. “Açtım. Klasörü. Dün gece. Ama burada değil. Herkesin içinde değil.”', 'koltuk_arda'],
      [N, 'Defne’nin yanına oturuyorsun. Defne telefonunu ters çevirmiş, kapağına bakıyor; seni görünce telefonu çantasına koyuyor.', 'koltuk_defne'],
      ['defne', 'Annem aradı. Babam dün akşam bana eczanenin anahtarını verdi. Yedek anahtarı. “Bir gün lazım olursa” dedi. Bilmiyorum bunu nasıl anlamalıyım. Bir kapı mı, bir kafes mi?', 'koltuk_defne'],
      [N, 'Defne anahtarı cebinden çıkarıp gösteriyor: küçük, pirinç, ucunda yeşil bir haç anahtarlığı. Avucunda tartıyor, sonra yine cebine koyuyor.', 'koltuk_defne'],
      [N, 'Çaycı tepsiyle önünüzden geçerken bardaklar zil gibi şıngırdıyor. Biri simidini ikiye bölüyor, kırıntılar ahşap sıraya dökülüyor; bir çocuk camdan martı sayıyor: on bir, on iki, on üç.'],
      [N, 'Vapur Haydarpaşa’nın önünden geçerken çaycı yeniden bağırıyor ve arka güverteden Tolga’nın kahkahası geliyor. Biraz sonra Tolga yanında beliriyor; elinde iki çay, biri senin.']],
      next: 'v2' },

    v2: { set: 'vapur_guverte', on: ['tolga'], lines: [
      [N, 'Tolga seni arka güvertenin ucuna, vapurun kıçına çağırıyor. Pervanenin köpürttüğü su beyaz bir iz bırakıyor, iz uzayıp uzayıp kayboluyor; martılar izin üstünde dans ediyor.'],
      [N, 'Tolga çayını korkuluğa koyup kupasını çantasından çıkarıyor ve çayı bardaktan kupaya aktarıyor: DÜNYANIN EN İYİ ABİSİ. Kupayı yine gövdesinden tutuyor.'],
      ['tolga', 'Güzel değil mi? On dört yıldır bu vapura binerim, yine de bıkmam. Martılar aynı martılar mı acaba? Yoksa her sene yenileri mi?'],
      [N, 'Bir martıya simit atıyor, martı havada kapıyor ve Tolga gülüyor. Sonra gülüşü sönüyor ve sesini, rüzgârın içinde yalnızca sana ulaşacak kadar alçaltıyor.'],
      ['tolga', 'Çırak. Bir şey sorayım. Nurten aradı mı seni dün gece? Kızma. Bana da aradı sabaha karşı, ağlıyordu. Bir dosya kaybetmiş. Kimi aradığını sordum, söylemedi. Seni de aradı mı?'],
      [N, 'Rüzgâr bir an duruyor. Vapurun motoru homurdanıyor, köpüklü iz uzuyor. Bir martı korkuluğun üstünde Tolga’nın elindeki simide bakıyor; Tolga simidi vermiyor, sıkıyor ve susamlar yere dökülüyor.'],
      [N, 'Tolga’nın gözleri sıcak, ama altlarında bir kıpırtı var, bir hesap. Bunlar bir abinin gözleri mi, yoksa bir hesap makinesinin mi?'],
      [N, 'Nurten Abla sana “Tolga masama geldi, lokum istedi, iki dakika” demişti; Tolga’yı aradığını söylememişti. Aradı mı? Tolga bunu neden soruyor?'],
      [N, 'Geçen perşembe Tolga’nın kızını sormuştun: Elif, Milano, her ay bir fatura. Şimdi Tolga’nın elleri kupayı öyle sıkıyor ki parmak boğumları beyazlamış.', 'tolga_kizi'],
      [N, 'Tolga’ya neden döndüğünü sormuştun. “Bir fikir. Başkasının fikri. Ben getirdim.” O yarım kalan cümle şimdi vapurun izinde köpürüyor.', 'tolga_gecmis'],
      [N, 'İpi Tolga’ya bağlamıştın. O ip şimdi burada, vapurun kıçında, rüzgârda geriliyor.', 'supheli_tolga']],
      ipucu: 'Bir abinin sorusuna yalan söylemek kolay değil. Doğruyu söylemek de. Bazen en iyi cevap, soruyu sahibine geri vermektir; ama sahibi bunu fark eder.',
      choices: [
        { t: '“Aramadı abi. Ne dosyası?”', to: 'v2b', set: 'tolga_yalan2' },
        { t: '“Aradı. Puantaj dosyası çalınmış.”', to: 'v2b', set: 'tolga_dogru', guven: { kaan: -1 } },
        { t: '“Sen nereden biliyorsun abi, sabaha karşı aradığını?”', to: 'v2b', set: 'tolga_ters', guven: { kaan: +1 } }] },

    v2b: { set: 'vapur_guverte', on: ['tolga'], lines: [
      [N, 'Tolga başını sallıyor. “Puantaj” diyor. “Mavi dosya. Mesai saatleri, turnike. Sıkıcı şeyler. Nurten’e kıymetli.” Rahatlamış mı? Bir an. Sonra yüzüne yine üzgün bir ifade yerleşiyor.', 'tolga_yalan2'],
      ['tolga', 'Neyse. Bulunur. Nurten her şeyi bir yere koyar, sonra unutur. Yirmi altı yıldır. Lokum kutusunun altına bile koyar.', 'tolga_yalan2'],
      [N, 'Tolga’nın yüzü üzülüyor ve elini alnına götürüyor. “Vay” diyor. “Çalınmış mı? Kim çalar ki onu? Kimin işine yarar? Mesai saatleri...”', 'tolga_dogru'],
      [N, 'Sonra bir an duruyor. “Ama sen gördün değil mi o dosyayı? Maaş günü. Nurten sana gösterdi.” Sesi yumuşak, ama bu bir soru değil; bir tespit.', 'tolga_dogru'],
      [N, 'Tolga bir saniyeliğine donuyor, kupası havada. Sonra kalın ve bol bir kahkaha atıyor. “Sabaha karşı” diyor. “Ben mi dedim? Dili sürçtü yaşlı adamın. Sabah dedim. Sabah aradı. Yedide. Ağlıyordu.”', 'tolga_ters'],
      [N, 'Ama “sabaha karşı” demişti; duydun, Tolga da duyduğunu biliyor. İkiniz de gülüyorsunuz ve ikiniz de gülmüyorsunuz.', 'tolga_ters'],
      [N, 'Arkanızda bir çocuk annesine martıları gösteriyor ve annesi telefonunu kaldırıp fotoğraf çekiyor. Tolga başını çevirip telefona bir an fazla uzun bakıyor, sonra yeniden sana dönüyor.'],
      [N, 'Tolga çayını bitiriyor, ama kupayı çantasına koymuyor, elinde tutuyor. Kadıköy iskelesi yaklaşıyor, Haydarpaşa’nın kuleleri arkada kalıyor.'],
      ['tolga', 'Hadi, inelim. Bugün çay içireceğiz insanlara. Beş dakika bekleteceğiz. Ben beklemeyi sevmem, biliyorsun. Ama bugün bekleyeceğim. Söz.'],
      [N, 'Tolga kupayı şerefe der gibi kaldırıp sana gösteriyor. Güneş beyaz porselene vuruyor ve kulpun dibindeki yapıştırıcı çizgisi ışıkta parlıyor; ince, sarımsı, bir yara izi gibi.']],
      next: 'v3' },

    v3: { set: 'vapur_guverte', on: ['kaan'], lines: [
      [N, 'Vapur yanaşmadan önceki son iki dakika. Kalabalık ön tarafa yığılıyor, sen ön güvertenin korkuluğundasın; karşında Kadıköy: rıhtım, boğa heykeli, yürüyen kalabalık.'],
      [N, 'Kaan yanına gelip korkuluğa dayanıyor, kamerası boynunda asılı. Rüzgâr kazağının yakasını kaldırıyor ve bir süre konuşmuyor.'],
      ['kaan', 'Pazar sabahı menemene gittim. Annem kapıyı açınca bir şey demedi. İki tava vardı ocakta. Biri soğanlı. Üç yıl. Babam “Hoş geldin” dedi. Başka bir şey demedi. Ama tabağımı o doldurdu.', 'kaan_anne_git'],
      [N, 'Kaan bunu başkasına değil sana söylüyor. Rüzgâr cümlelerini kesiyor ama sen yine de bütün olarak duyuyorsun.', 'kaan_anne_git'],
      ['kaan', 'Biliyor musun, Tolga’yı düşünmek istemiyorum. On yıl önce Parlak’taydı. Döndü. Bana bir şey öğretmedi, ama beni hiç engellemedi de. Ben onu ezdim, Nurten öyle anlatır. Terfi etti çocuk, abiyi geçti. Ama ezmek istemedim.', 'kalem_sor'],
      [N, 'Kaan’ın yüzünde rüzgârın bıraktığı bir kızarıklık var, saçı alnına düşmüş ve geri itmiyor. Ofisteki planlanmış dağınıklık değil bu; gerçek, rüzgârın dağınıklığı. Ona yakışıyor ve bunu düşündüğün için kendine kızıyorsun.'],
      [N, 'Kaan’ın eli korkuluğun üstünde, seninki de; aralarında bir karış var. Vapur iskeleye yaklaşırken motorlar geri çalışıyor ve bütün gövde titriyor; korkuluk titriyor, elin titriyor. Fizik, bu konuda tarafsız değil.'],
      [N, 'Kaan sana değil Kadıköy’e bakıyor, ama elini de çekmiyor. Bir karış, bir vapurun titremesi, iki dakika.'],
      [N, 'Arka güverteden Arda’nın sesi geliyor; biriyle gülüyor, belki çaycıyla. Kaan bu sesi duyuyor ve çenesi bir milim kasılıyor.'],
      [N, 'Vapurun düdüğü uzun ve boğuk, bütün körfezi dolduruyor. Halatlar atılıyor.']],
      ipucu: 'Bir karış çok az bir mesafe; ama bazen bir ay kadar uzun. Ne yaparsan yap, bu iki dakika aklında kalacak. Kaan’ın da.',
      choices: [
        { t: 'Elini o bir karışın üstünden geçir. Onunkinin üstüne koy.', to: 'v3b', set: 'korkuluk_el', guven: { kaan: +2, arda: -1 } },
        { t: '“Kaan Bey, vapurda el ele tutuşmak deneme süresine dahil mi?”', to: 'v3b', set: 'korkuluk_saka', guven: { kaan: +1 } },
        { t: 'Elini korkuluktan çek. Kalabalığa karış.', to: 'v3b', set: 'korkuluk_geri', guven: { kaan: -1 } }] },

    v3b: { set: 'vapur_guverte', on: ['kaan'], lines: [
      [N, 'Elin onunkinin üstünde. Kaan’ın eli önce soğuk, sonra ısınıyor. Sana dönmüyor, ama başparmağı elinin üstünde bir kez kıpırdıyor; bir kez, bir imza gibi. K.', 'korkuluk_el'],
      [N, 'Vapur iskeleye hafifçe çarpıyor ve kalabalık sallanıyor. Kaan herkes inmeye başlasa bile elini çekmiyor; sonra, son anda çekip kalabalığın içine yürüyor. Kulaklarının ucu kıpkırmızı.', 'korkuluk_el'],
      [N, 'Kaan bir an donup kalıyor, sonra bu sefer saklamadan, bütün yüzüyle gülüyor. “Dahil” diyor. “Ama not vermiyorum. Kırmızı kalemim yok artık.”', 'korkuluk_saka'],
      [N, 'Kaan elini korkuluktan çekip yavaşça seninkinin yanına koyuyor; değmiyor, yarım karış. Vapur iskeleye çarpıyor, kalabalık ileri atılıyor ve Kaan gülümseyerek iniyor.', 'korkuluk_saka'],
      [N, 'Elini korkuluktan çekiyorsun ve Kaan bunu fark ediyor. Bir şey söylemeden kamerasını kaldırıp Kadıköy’ü çekiyor: rıhtımı, boğayı, kalabalığı. Seni değil.', 'korkuluk_geri'],
      [N, 'Kalabalığın içinde Arda’nın omzu omzuna çarpıyor. “Pardon” diyor, sonra seni görüp gülümsüyor. Kaan iskelenin ucundan bunu görüyor ve kamerasını indiriyor.', 'korkuluk_geri'],
      [N, 'İskelenin rampasında kalabalık seni sürükleyip götürüyor. Bir an Kaan’ı, Arda’yı, Tolga’yı, Defne’yi kaybediyorsun; yalnızca sırtlar, çantalar, simit poşetleri. Sonra kalabalık açılıyor ve hepsi rıhtımda, seni bekliyor; bir ekip gibi. Bir an için.'],
      [N, 'Kadıköy’de iskeleden çıkınca sokaklar balık, kahve ve kitap kokuyor. Çarşının girişinde Defne masayı çoktan kurmuş: katlanır masa, on iki ince belli bardak, bir demlik ve bir kum saati.']],
      next: 'v4' },

    v4: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kadıköy çarşısının girişi; balıkçılar, turşucular, bir sahaf, bir plakçı. Defne’nin masası tam ortada, üstünde bir karton tabela: “Bir çay. Beş dakika. Telefonu ters çevir.”'],
      [N, 'İnsanlar önce yürüyüp geçiyor; sonra biri duruyor, sonra biri daha. Kaan kamerayı tripoda takmış, biraz geride. Tolga demlikten çay döküyor ve her bardağı bir şakayla uzatıyor.'],
      [N, 'İlk misafir kaykaylı bir kız; on dokuz, yirmi yaşlarında, saçları yeşil, kulaklarında altı küpe. Kaykayını masaya yaslıyor. Telefonunu ters çevirmek ona fiziksel acı veriyor gibi, yüzünü buruşturuyor.'],
      [N, 'Kum saati dönüyor. Kız önce sabırsız, ayağını yere vuruyor; bir dakika, iki dakika. Sonra bardağa, rengin koyulaşmasına bakıyor. Üçüncü dakikada omuzları iniyor, dördüncüde gülümsüyor, beşincide bir şey söylüyor.'],
      ['defne', 'Ne dedi? Kaydettin mi Kaan? Ne dedi?'],
      [N, 'Kız “Annemi aramam lazım” dedi; hepsi bu. Çayını içti, telefonunu çevirdi ve masanın yanında, kaykayının üstünde oturarak annesiyle beş dakika konuştu. Kampanyanın ilk başarısı: bir anneye kavuşma.'],
      [N, 'Kalabalık toplanıyor. Bir balıkçı tezgâhından eğilip bakıyor, bir kadın alışveriş arabasını masanın yanına park ediyor, iki lise öğrencisi sizi telefonlarıyla çekiyor. Defne onlara da birer bardak uzatıyor. “Ters çevirin” diyor; gülerek çeviriyorlar.'],
      [N, 'İkinci misafir, yan dükkânın önünde plastik taburede rakipsiz tavla oynayan yetmiş beş yaşındaki Kemal Amca. Telefonu yok. “Ters çevirecek bir şeyim yok evladım” diyor. “Ama beş dakika beklerim. Ömrüm beklemekle geçti.”'],
      [N, 'Kemal Amca çayını içerken zarları avucunda çeviriyor ama beş dakika boyunca bir kez bile atmıyor. Sonra bardağı bırakıp “Hanım çayı böyle demlerdi” diyor ve gözleri ıslanıyor. Kaan kamerayı bir an yana kaydırıyor; bu ana saygıdan.'],
      [N, 'Üçüncü misafirler yirmi beş yaşlarında bir çift; masaya kavga ederek, fısıltıyla ama kavga ederek geliyorlar. Kız telefonunu ters çevirmeyi reddediyor, oğlan çeviriyor ve kum saati dönüyor.'],
      [N, 'Beş dakika boyunca ikisi de konuşmuyor; kız bardağına, oğlan kıza bakıyor. Dördüncü dakikada kız telefonunu ters çeviriyor, beşincide oğlanın elini tutuyor. Hiçbir şey söylemeden, el ele kalkıp gidiyorlar. Çay, evlilik danışmanlığında da iddialı.'],
      [N, 'Seçtiğiniz konsept bu sabah sokağa çıktı: demini bekle. Kum saatinin her dönüşü bir kanıt gibi.', 'konsept_koru'],
      [N, 'Seçtiğiniz konsept Çayın Saati’ydi, ama sokakta herkes aynı şeyi yaptı: bekledi. Saatler değil, bekleyiş. Tolga bunu görüyor ve yüzünde bir şey kıpırdıyor.', 'konsept_yeni'],
      [N, 'Seçtiğiniz konsept Defne’ninkiydi: annenin çayı değil, senin çayın. Kaykaylı kız annesini aradı, Kemal Amca karısını hatırladı. Defne bunu görünce dudağını ısırıyor.', 'konsept_defne'],
      [N, 'Kaan kamerayı tripoddan alıp kaydı geri sarıyor ve başlarınız ekranın üstünde, üç anı arka arkaya izliyorsunuz: kaykaylı kızın telefon konuşması, Kemal Amca’nın zarları, çiftin el ele kalkışı. Defne’nin burnunu çektiğini duyuyorsun.'],
      ['kaan', 'Üç an. Hepsi iyi. Ama sunumun kalbine bir tanesini koyacağız. Feride Hanım’a ilk göstereceğimiz kare. Hangisi?']],
      ipucu: 'Bir kampanyanın kalbi bir yüzdür. Seçtiğin yüz, finalde Feride Hanım’ın kime baktığını belirleyecek.',
      choices: [
        { t: 'Kaykaylı kız. Telefonunu çevirip annesini arayan.', to: 'v4b', set: 'roportaj_kaykay', guven: { defne: +1 } },
        { t: 'Kemal Amca. Telefonu olmayan, ömrü beklemekle geçen.', to: 'v4b', set: 'roportaj_tavla', guven: { kaan: +1 } },
        { t: 'Kavga eden çift. Beşinci dakikada el ele tutuşan.', to: 'v4b', set: 'roportaj_cift' }] },

    v4b: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kaan başını sallıyor. “Kaykaylı kız” diyor. “Genç. Sabırsız. Ve beşinci dakikada annesini arıyor. Feride Hanım’ın kendi cümlesi; gençleri çayın başına getirmek.” Defne bir yapışkan nota kızın adını yazıp kameraya yapıştırıyor: “Ece.”', 'roportaj_kaykay'],
      [N, 'Kaan kamerayı indiriyor. “Kemal Amca” diyor yavaşça. “Gençler için bir kampanyanın kalbine yetmiş beş yaşında birini koymak. Cesur. Feride Hanım’ın dedesi gibi.” Sana bakıyor ve gözlerinde ilk geceki beğeni var.', 'roportaj_tavla'],
      [N, 'Tolga gülüyor. “Aşk” diyor. “Aşk satar. Her zaman.” Kaan başını sallıyor ama ikna olmuş görünmüyor. “Aşk satar” diyor. “Ama beş dakikada barışmak... Feride Hanım buna inanır mı?” Yine de çifti seçiyor.', 'roportaj_cift'],
      [N, 'Kemal Amca giderken tavlasını koltuğunun altına alıp sana dönüyor. “Evlat” diyor. “Bu çay işinde bekleyen kazanır mı?” Ne diyeceğini bilemiyorsun. Amca gülüyor. “Kazanmaz” diyor. “Ama bekleyen, kazananı görür.” Pulları şıkırdatarak gidiyor.'],
      [N, 'Öğleye kadar çekiyorsunuz; on iki bardak, on iki misafir. Defne her birinin adını bir yapışkan nota yazıyor, Tolga her birine simit veriyor, Kaan her birini kadrajın içinden, hiç dışına çıkmadan çekiyor.'],
      [N, 'Saat birde Kaan “Yemek” diyor ve ekip Moda’daki deniz kenarı bir çay bahçesine doğru yürüyor. Sen geride kalıyorsun; ayakkabının bağcığı tam da zamanında çözülmüş.'],
      [N, 'Eğilip bağcığını bağlarken biri yanına çömeliyor: kot ceket, çizim defteri. Arda. Etrafına bakıyor; ekip ileride.']],
      next: 'v5' },

    v5: { set: 'sokak', on: ['arda'], lines: [
      [N, 'Kadıköy’ün arka sokaklarında bir sahafın önünde kitap kasaları var, birinde bir kedi uyuyor. Arda seni kasaların arasından sahafın tentesinin altına, gölgeye çekiyor.'],
      ['arda', 'Açtım. Kaynak_K. Şifre bir tarihti. Altı rakam. Bir, dokuz, sıfır, dokuz, bir, beş. On dokuz Eylül iki bin on beş. Ne demek bilmiyorum. Ama açıldı.'],
      [N, 'On dokuz Eylül iki bin on beş; bir tarih. Tolga’nın plaketi gözünün önüne geliyor: Yılın Metni 2015, Yalınkat. O ödül hangi gün verildi? Plakette gün yazmıyordu; ya da yazıyordu da sen mi görmedin?', 'plaket_gor'],
      [N, 'On dokuz Eylül iki bin on beş; on yıl önce. Ozan’ın sözleri aklına geliyor: “Sen hep aynısın, on yıl önce de böyleydin.” Kafandaki panoda bir kâğıt yerinden kıpırdıyor.', '!plaket_gor'],
      ['arda', 'K, Kavanoz demek. Klasörün içinde bir not dosyası var: “Kaynak: Kavanoz. İletişim: eski dost.” Otuz iki fotoğraf. Basılı sayfalar. Bir masanın üstünde, lambanın altında. Telefonla çekilmiş.'],
      [N, 'Arda telefonunu çıkarıyor, ama ekranı çevirmeden önce bir an duruyor. Gözlerinde bir kapıyı aralamanın korkusu var; bu fotoğrafları göstermek onun işini, belki daha fazlasını tehlikeye atıyor.'],
      ['arda', 'Bunu sana göstermemem lazım. Sözleşme. Yakalanırsam Parlak bir daha iş vermez, belki dava açar. Ama sen... Sana inanıyorum. Ya da inanmak istiyorum.'],
      [N, 'Fotoğrafları bulmasını bir hafta önce kafede sen istemiştin; “Senin için” demişti. Şimdi söz verdiği şey elinde.', 'arda_foto'],
      [N, 'Dün doğum gününü kutlamıştın: mum, kurabiye, şarkı. Arda’nın gözlerinde hâlâ o mumun ışığı var.', 'arda_kutla'],
      [N, 'Arda’nın parmakları ekranın kenarında; fotoğraflar otuz iki küçük kareden oluşan bir ızgara gibi sıralanmış. Sayfalar, sayfalar; ve bir tanesinin köşesinde beyaz bir şey parlıyor.'],
      [N, 'Sahafın içinden yaşlı bir adam başını uzatıp size bakıyor, sonra kitaplarına dönüyor; gençlerin gizli konuşmalarına alışık biri. Kasadaki kedi bir gözünü açıp kapatıyor, o da bu sahnelerden çok görmüş.'],
      [N, 'Arda’nın yüzü yakından bakınca yorgun. Bütün gece uyumamış, altı rakamlık bir şifreyi denemiş; senin için. Ya da kendisi için, Parlak’ın ona yaptırdığı şeyin ağırlığından kurtulmak için.'],
      [N, 'Uzaktan, çay bahçesinin oradan Kaan’ın sesi geliyor: “{ad}! Nerede kaldın?” Arda telefonu göğsüne bastırıyor.']],
      ipucu: 'Bir fotoğraf binlerce kelimedir; ama yalnızca, ona yeterince uzun bakarsan. Arda’ya ne kadar güvendiğin, ne kadar bakmana izin vereceğini belirler.',
      choices: [
        { t: '“Göster. Birlikte bakalım. Büyüt.”', to: 'v5b', set: 'kupa_bak', delil: 'kupa', if: 'arda>=3', guven: { arda: +1 } },
        { t: '“Bana gönder. Kimseye göstermeyeceğim. Söz.”', to: 'v5b', set: 'kupa_gonder', delil: 'kupa', if: 'arda_foto' },
        { t: '“Şimdi değil Arda. Kaan çağırıyor. Akşam.”', to: 'v5b', set: 'kupa_sonra', guven: { arda: -1, kaan: +1 } }] },

    v5b: { set: 'sokak', on: ['arda'], lines: [
      [N, 'Arda telefonu çeviriyor ve başlarınız birbirine değerek fotoğraflara bakıyorsunuz: sayfa bir, iki, üç; senin görsel akışın. Sayfa yedi: YALNIKAT. Arda’nın nefesi enseni yakıyor.', 'kupa_bak'],
      [N, 'Arda fotoğrafları gönderiyor ve telefonun titremeye başlıyor; otuz iki fotoğraf tek tek iniyor. Sayfa bir, iki, üç. Sayfa yedi: YALNIKAT. Arda’nın yüzü sana bakarken solgun.', 'kupa_gonder'],
      [N, 'On sekizinci fotoğraf. Parmağınla büyütüyorsun: sayfanın kenarı, masanın ahşabı ve sol üst köşede, kadrajın kenarında, yarısı dışarıda kalmış beyaz bir kupa.', '!kupa_sonra'],
      [N, 'Kupanın üstünde yarısı görünen kırmızı harfler: “...EN İYİ ABİSİ.” Ve kulpun dibinde ince, sarımsı bir çizgi; yapıştırıcının izi. Kırılmış ve onarılmış bir kulp.', '!kupa_sonra'],
      [N, 'Bu sabah vapurun kıçında güneşte parlayan aynı çizgi. Tolga’nın kupası; gövdesinden tutulan, kulpundan hiç tutulmayan kupa.', '!kupa_sonra'],
      ['arda', 'Ne oldu? Neden öyle bakıyorsun? Bu kupayı tanıyor musun?', '!kupa_sonra'],
      [N, 'Ağzını açıp kapatıyorsun. Bir kupa, bir abi, bir simit poşeti, bir lahmacun masası. Ağzının içinde bir isim büyüyor ve söyleyemiyorsun.', '!kupa_sonra'],
      [N, 'Arda başını sallayıp telefonu cebine koyuyor. “Akşam” diyor, gülümsemeden. “Ama akşam olunca belki ben korkarım. Belki silerim. Bilmiyorum.” Sahafın kedisi kasadan kalkıp uzaklaşıyor.', 'kupa_sonra'],
      [N, 'Arda gitmeni bekliyor ve gidiyorsun. Çay bahçesine doğru yürürken arkana bakıyorsun; Arda hâlâ sahafın tentesinin altında, telefonunu ekrana bakmadan elinde tutuyor.', 'kupa_sonra'],
      [N, 'Çay bahçesinde Kaan ayakta seni bekliyor. Arda’nın arkandan geldiğini, ikinizin arasında bir şey olduğunu da görüyor.']],
      next: 'v6' },

    v6: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Moda’nın çay bahçesi: denize bakan masalar, çınar gölgesi, çaycının bağırışı. Masada tost, gözleme ve bir demlik var; Tolga herkesin bardağını dolduruyor, kendisi kupasından içiyor.'],
      [N, 'Tolga’nın kupası masanın ortasında duruyor: DÜNYANIN EN İYİ ABİSİ, güneşte parlayan yapıştırıcı çizgisiyle. Bir saat önce telefonun ekranında gördüğün çizgi.', 'delil_kupa'],
      [N, 'Tolga’nın kupası masanın ortasında. Bugün masadaki herkes ondan bir yudum aldı; Tolga ikram etti, “şans getirir” dedi.', '!delil_kupa'],
      [N, 'Kaan yanına oturup sesini alçaltıyor, gözleri denizde.'],
      [N, 'Kaan’ın kolları sıvalı ve bileğinde kırmızı kalemin bıraktığı o ince iz artık yok; iki haftadır siyah kalem kullanıyor. İz kaybolmuş ve sen, bir şey kaybolmuş gibi bakıyorsun.'],
      ['kaan', 'O barmen sana ne gösterdi? Sahafın önünde. Gördüm. Kıskançlık değil bu. Ya da biraz. Ama asıl şu: bir şey bulduysan, bilmem lazım. Bugün Tolga’yı izledim. Bütün gün. Hiçbir şey görmedim. Ya da her şeyi gördüm, bilmiyorum.'],
      [N, 'Defne masanın öbür ucundan sana bakıyor; gözleri soruyor. Ortağın bir şey biliyor, yüzünden okunuyor.'],
      [N, 'Çınarın gölgesi masanın üstünde kıpırdıyor. Çaycı çocuk tepsisiyle masaların arasında bardakları birbirine çarptırmadan koşuyor. Denizden yosun ve tuz kokusu geliyor; karşı kıyıda Sarayburnu öğle sıcağında titreyen bir çizgi.'],
      [N, 'Tolga Kemal Amca’yı taklit ediyor: “Ömrüm beklemekle geçti evladım!” Herkes gülüyor, Kaan bile, istemeden. Tolga kupasını kaldırıyor: “Bekleyene!”'],
      [N, 'Elindeki şeyi kime söyleyeceksin? Bir kupa, bir köşe, bir yapıştırıcı çizgisi. Kanıt mı, tesadüf mü? Bir abinin kaderini değiştirecek bir şey.']],
      ipucu: 'Bir kanıtı kime gösterdiğin, onun nasıl kullanılacağını belirler. Elinde ne olduğunu bilmeyen biri ise yalnızca bir kupadan söz edemez.',
      choices: [
        { t: 'Kaan’ın kulağına: “Bir fotoğraf var. Tolga’nın kupası, sızan sayfaların yanında.”', to: 'v6b', set: 'kupa_kaan', if: 'delil_kupa', guven: { kaan: +1 } },
        { t: 'Defne’ye bir mesaj at: “Kupa. Fotoğrafta. Sonra anlatacağım.”', to: 'v6b', set: 'kupa_defne', if: 'delil_kupa', guven: { defne: +1 } },
        { t: '“Bir şey göstermedi. Eski bir arkadaş, o kadar.”', to: 'v6b', set: 'kupa_sakla' }] },

    v6b: { set: 'sokak', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Kaan’ın yüzü kıpırdamıyor, ama bardağını bırakırken bardak tabağa çarpıyor: tık. Kaan Tolga’ya uzun uzun bakıyor; Tolga baktığını fark edip kupasını kaldırıyor ve gülümsüyor.', 'kupa_kaan'],
      ['kaan', 'Kupa. Herkesin bildiği bir kupa. Bu bir kanıt mı, bir tuzak mı? Biri kupayı oraya koymuş olabilir. Ya da o. Bir hafta. Bana bir hafta ver. Ve kimseye söyleme. Selma’ya bile. Henüz.', 'kupa_kaan'],
      [N, 'Defne mesajı okuyunca yüzü bembeyaz oluyor. Tolga’ya bakıp hemen tabağına dönüyor; gözlemesini ikiye, sonra dörde, sonra sekize bölüyor ama yemiyor. Gözleme bu stresi hak etmedi.', 'kupa_defne'],
      [N, 'Telefonun titriyor. Defne: “Kupa mı? TOLGA’nın kupası mı? Emin misin? Ben emin değilim. Ben hiçbir şeyden emin değilim artık. Ama ortak. Ortak.”', 'kupa_defne'],
      [N, 'Kaan başını sallıyor ama bir şey söylemiyor; bakışı sende bir saniye fazla kalıyor. Yalan söylediğini biliyor gibi; ya da yalnızca bir şey sakladığını.', 'kupa_sakla'],
      [N, 'Masaya bir sessizlik çöküyor. Sonra Tolga kalkıp bardakları topluyor. “Dönüş vapuru beşte” diyor. “Ben bir kitapçıya uğrayacağım. Kızıma bir şey alacağım. Sizinle iskelede buluşurum.” Kupasını çantasına koyuyor.'],
      [N, 'Kaan ekibi dağıtıyor: kendisi kayıtları kontrol edecek, Arda çizimleri bitirecek; sen ve Defne iskeleye yürüyorsunuz. Saat dört buçuk, güneş alçalmış, deniz turuncu.']],
      next: 'v7' },

    v7: { set: 'vapur_guverte', mood: 'safak', on: ['defne'], lines: [
      [N, 'Dönüş vapuru. Güneş Sarayburnu’nun arkasına iniyor ve kubbelerle minareler kara bir kesik gibi duruyor. Su turuncudan mora dönüyor, vapurun ardındaki martılar son ışıkta altın rengi.'],
      [N, 'Defne’yle arka güvertede korkuluğa yaslanmışsınız, termosu aranızda. Bu sefer içinde çay değil, kendi yaptığı ıhlamur var; kokusu rüzgârda dağılıyor.'],
      [N, 'Defne’nin saçları at kuyruğundan kurtulup yüzüne yapışıyor, geri itmiyor. Kadıköy günü yüzünde bir yorgunluk bırakmış ama bir şeyi de açmış; sokakta on iki yabancıya çay uzatırken gülen bir Defne vardı bugün.'],
      [N, 'Kaan iç salonda kulaklıklarıyla kayıtları izliyor. Tolga son anda vapura yetişmiş, elinde bir kitapçı poşetiyle salonun öbür ucunda uyukluyor. Arda Kadıköy’de kaldı; çizimleri akşam yollayacak.'],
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
        { t: '“Söz. Bundan sonra her şeyi. Ne olursa olsun.”', to: 'v7b', set: 'defne_soz', guven: { defne: +1 } },
        { t: 'Şimdi anlat: Nurten’in dosyası, kupa, Tolga’nın vapurdaki sorusu. Her şey.', to: 'v7b', set: 'defne_hepsi', guven: { defne: +2, kaan: -1 } },
        { t: '“Defne, bazı şeyleri seni korumak için söylemiyorum.”', to: 'v7b', set: 'defne_mesafe', guven: { defne: -1 } }] },

    v7b: { set: 'vapur_guverte', mood: 'safak', on: ['defne'], lines: [
      [N, 'Defne sana uzun uzun bakıyor. Sonra eğilip termosun kapağını alıyor, siliyor ve kapatıyor. “Söz” diyor. “Bunu bir nota yazacağım.” Turuncu bir nota “Söz” yazıp ceketinin iç cebine, ilk notun yanına yapıştırıyor. Cebin artık küçük bir arşiv.', 'defne_soz'],
      [N, 'Anlatıyorsun, her şeyi: gece yarısı arama, mavi dosya, Tolga’nın “sabaha karşı” demesi, kupa, fotoğraf. Defne bir kez bile kesmeden dinliyor ve gözleri giderek büyüyor.', 'defne_hepsi'],
      ['defne', 'Benim adımı kullanmış. Ozan’ın patronuna. “Defne’nin ajansından.” Neden? Çünkü ben kuzeniyim. Kolay. Kolay bir isim. Ve Tolga ilk gün, o toplantıda, beni ortaya atan oydu.', 'defne_hepsi'],
      [N, 'Defne bir süre hiçbir şey demiyor. Vapurun düdüğü uzun uzun çalıyor, Sarayburnu’nun ışıkları birer birer yanıyor. Defne’nin elleri korkuluğun üstünde kenetli; parmak uçları morarmış, soğuktan değil.', 'defne_hepsi'],
      [N, 'Defne korkuluğu iki eliyle sıkıyor ama ağlamıyor. Onun yerine yapışkan notlarından birini çıkarıp üstüne tek bir isim yazıyor, katlayıp cebine koyuyor. İsmi görmüyorsun; görmen de gerekmiyor.', 'defne_hepsi'],
      [N, 'Defne yavaşça başını sallıyor. “Korumak” diyor. “Babam da öyle der. Eczaneyi korumak için. Beni korumak için.” Termosu çantasına koyup vapurun öbür ucuna yürüyor; yalnız.', 'defne_mesafe'],
      [N, 'Vapur Karaköy’e yanaşıyor: halatlar, iskele, kalabalık ve son ışıkta altın rengine bürünmüş martılar.']],
      next: 'v7c' },

    v7c: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'İskelede ekip dağılıyor. Tolga kitapçı poşetini koltuğunun altına sıkıştırıp herkese el sallıyor: “Pazartesi simit bendendir!” Kaan sana bir an bakıyor, sonra kalabalığa karışıyor.'],
      [N, 'Kalabalık dağılınca iskelede yalnız kalıyorsun; ya da öyle sanıyorsun. Simitçinin boş tablasının yanında elleri cebinde biri duruyor. Kaan. Gitmemiş.'],
      ['kaan', 'Seni tramvaya kadar götüreyim dedim. Ya da metroya. Ya da nereye gidiyorsan. Bugün uzun bir gündü.'],
      [N, 'Yürüyorsunuz. Karaköy’ün akşamı yine aynı: ızgara kokusu, bir meyhaneden fasıl, rıhtımda oltalar. Ama bu akşam her şey biraz daha yavaş akıyor.'],
      [N, 'Kaan bir süre konuşmuyor, sonra vapurdaki korkuluğu dolaylı yoldan anıyor. “Vapurlar titrer” diyor. “Yanaşırken. Bütün gövde. İnsan tutunacak bir şey arar.” Kulaklarının ucu yine kırmızı; bu adamın kulakları ondan daha dürüst.', 'korkuluk_el'],
      [N, 'Kaan bir süre konuşmuyor, sonra sabahki şakanı hatırlatarak gülüyor. “Deneme süresine dahil” diyor. “Not vermiyorum. Ama aklımda.”', 'korkuluk_saka'],
      [N, 'Kaan bir süre konuşmuyor. Vapurda elini çektiğini biliyor ama bunu söylemiyor; yalnızca aranızdaki mesafeyi bu akşam bir adım fazla tutuyor. Saygıdan mı, kırgınlıktan mı, bilemiyorsun.', 'korkuluk_geri'],
      ['kaan', 'Arda. İyi bir çizer. Gerçekten. Bugün on iki kare çizdi, hepsinde bir tilki var. Senin için mi çiziyor o tilkileri? Sorma, cevap verme. Yalnızca merak ettim. Bir kere sorayım dedim.'],
      [N, 'Tramvay durağına gelince Kaan duruyor ve sana bakıyor; gözlerinde bir soru, bir de onu sormamaya verilmiş bir söz. Sonra başını sallıyor, “Pazartesi” diyor ve Galata’ya doğru yokuşu tırmanıyor.'],
      [N, 'Kaan’ın son cümlesi kulağında kalıyor: bir kere sorayım dedim. Kaan bir şeyi bir kere sorar ve bir daha sormaz; bunu artık biliyorsun.'],
      [N, 'Kaan’ın sırtı yokuşta küçülüyor. Dönüp bakacak mı diye bekliyorsun; dönmüyor. Ama yokuşun başındaki sokak lambasının altında bir saniye duruyor, sonra köşeyi dönüyor.'],
      [N, 'Telefonun titriyor. Arda gürültülü bir yerden arıyor; arkada bir otobüs, bir satıcı. “Kadıköy’deyim hâlâ” diyor. “Bir şey diyeceğim. Fotoğrafları silmedim. Silemedim. Ne zaman istersen.”', 'kupa_sonra'],
      [N, 'Telefonun titriyor. Arda: “Eve vardım. Fermuar beni kapıda karşıladı, kuyruğunu helikopter gibi sallıyor. Fotoğraflar telefonumda değil artık. Bir yerde sakladım. Gerekirse.”', '!kupa_sonra'],
      [N, 'Arda sesini alçaltıyor. “Bir şey daha. O kupayı tanıdın, değil mi? Yüzünden anladım. Söyleme. Ama dikkat et. Kupası olan biri, kupasını kaybettiğini fark edince ne yapar?”', 'delil_kupa'],
      [N, 'Pazar. Annen evde düşünürken bileğindeki ince bileziği arada bir çeviriyor. Baban balkonda, dizinde gazete; gazetenin kenarında bir vapur, bir martı, bir kum saati.', 'maas_anne'],
      [N, 'Pazar. Baban balkonda, dizinde deri bir defter; ilk sayfada kurşun kalemle bir vapur ve yanında küçük harflerle bir not: “Kadıköy. Pazar. R.” Annen mutfaktan bakıyor ama bir şey sormuyor; henüz.', 'maas_baba'],
      [N, 'Pazar. Annen sessiz, baban gazetesinin kenarına bir vapur çiziyor, pencereden kiraz satıcısının sesi geliyor. Telefonun ekranında ise kafandaki panonun bütün kâğıtları.', '!maas_anne'],
      [N, 'Pazar sessiz geçiyor. Arda’nın çizimleri geliyor: on iki misafir, on iki bardak ve köşelerde on iki küçük tilki. Kaan’dan tek bir mesaj var: “Pazartesi erken gel. Selma’ya söyleyeceğim.”']],
      next: 'v8' },

    v8: { set: 'ofis', on: ['selma', 'defne', 'kaan', 'tolga', 'nurten'], lines: [
      [N, 'Pazartesi sabahı ofisin kapısını açtığında herkes ayakta, kimse masasında değil. Defne’nin masasının etrafında yarım bir daire oluşmuş ve ortasında, elinde mavi bir dosyayla Selma Hanım duruyor.'],
      [N, 'Mavi, köşeleri yıpranmış, kapağına elle yazılmış: “Puantaj. Bu ay.” Nurten Abla’nın dosyası.'],
      [N, 'Merdiveni çıkarken bir şey sezmiştin. Dördüncü katın kapısı ardına kadar açıktı ve Selma Hanım’ın sesi koridora taşıyordu. Simit kokusu yoktu; Tolga simitleri masasına bırakmış, dağıtmamış.'],
      [N, 'Defne’nin masasının alt çekmecesi açık: içinde yapışkan not desteleri, yedek termos kapağı, bir paket kraker ve dosyanın çıkarıldığı boşluk.'],
      ['selma', 'Bu sabah Nurten Hanım’la birlikte bütün masalara baktık. Herkesinkine. Kaan’ınkine de, Tolga’nınkine de, benimkine de. Dosya burada çıktı. Defne’nin çekmecesinde.'],
      [N, 'Defne bembeyaz; ağzını açıyor ama ses çıkmıyor. Termos elinden düşmek üzereyken Nurten Abla eğilip tutuyor ve Defne’nin eline geri koyuyor; Nurten Abla’nın gözleri kıpkırmızı.'],
      ['defne', 'Ben... ben almadım. Ben o dosyayı hiç görmedim. Çekmecem kilitli değil, herkes açabilir. Ben almadım Selma Hanım. Yemin ederim.'],
      [N, 'Tolga kalabalığın arkasında, elinde kupasıyla üzgün üzgün başını iki yana sallıyor. “Ah Defne” diyor yavaşça. “Ah kızım.” Kimse ona dönmüyor; herkes Defne’ye bakıyor.'],
      [N, 'Kaan’ın yüzü taş kesmiş, gözleri Tolga’da. Bir hafta istemişti; bir hafta dolmadı.', 'kupa_kaan'],
      [N, 'Defne’nin cebinde üstüne bir isim yazılmış katlanmış bir not var. Defne elini cebine sokuyor, ama çıkarmıyor.', 'defne_hepsi'],
      [N, 'Dosyanın Nurten Abla’nın çekmecesinden alındığı akşam Tolga lokum istemişti; iki dakika. Bunu Nurten Abla sana gece yarısı söyledi. Şimdi sana bakıyor ve ağzını açmıyor.'],
      ['selma', 'Defne. Bir hafta evde kalacaksın. Bu bir ceza değil. Bir ara. Bu dosyayı kimin koyduğunu bilmiyorum. Ama burada çıktı. Kadroya bir kişi alınacak ve bu ofiste kimin neyi sakladığını bilmeden kimseyi alamam.'],
      [N, 'Brif yazıcıdan inip Defne’nin ayaklarının dibine gelerek bacağına sürtünüyor. Defne eğilip kediyi okşamıyor, elleri termosta donmuş; ama kedi yine de yanından ayrılmıyor. Bu ofiste kimin suçsuz olduğunu bilen biri varsa, o da Brif.'],
      [N, 'Pencereden Haliç’in sabah ışığı giriyor; köprüde oltalar, bir vapur düdüğü. Dünya her zamanki gibi; bu oda hariç.'],
      [N, 'Herkes susuyor ve Defne başını eğiyor. Selma Hanım sana bakıyor, bütün ofis sana bakıyor; çünkü herkes Defne’yle ortak olduğunu biliyor, ya da tam tersini.']],
      ipucu: 'Bir arkadaşı herkesin önünde savunmak bir kalkandır; ama elinde bir kılıç yoksa kalkan kırılabilir. Yanlış zamanda söylenen doğru bir isim, doğru kişiyi uyarabilir.',
      choices: [
        { t: '“Defne almadı. Çekmeceye biri koydu. Bunu kanıtlayacağım.”', to: 'v8b', set: 'defne_kalkan', guven: { defne: +2, kaan: +1 } },
        { t: 'Sus. Şimdi değil. Defne’nin elini sık, bir kez.', to: 'v8b', set: 'defne_sessiz', guven: { defne: -1 } },
        { t: '“Tolga abi, dosyanın alındığı akşam Nurten Abla’nın masasındaydın.”', to: 'v8b', set: 'tolga_sucla', guven: { kaan: -1, defne: +1 } }] },

    v8b: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ofis', on: ['selma', 'defne', 'kaan', 'tolga', 'nurten'], lines: [
      [N, 'Sesin ofisin taş duvarlarında yankılanıyor. Selma Hanım gözlüğünü burnunun ucuna indiriyor. “Kanıtla” diyor. “Lütfen. Bir hafta. Sana da bir hafta.” Defne sana ıslak, şaşkın ve minnettar gözlerle bakıyor.', 'defne_kalkan'],
      [N, 'Kaan bir adım öne çıkıyor. “Ben de” diyor. “Ben de kanıtlayacağım.” Selma Hanım ikinize bakıyor ve bir şey söylemiyor, ama yüzünde bir şey yumuşuyor.', 'defne_kalkan'],
      [N, 'Defne’nin elini bulup bir kez sıkıyorsun. Defne elini çekmiyor ama sıkmıyor da; sonra elini bırakıp çantasını alıyor.', 'defne_sessiz'],
      [N, 'Ofis donuyor. Tolga’nın yüzü bir an hiçbir şey göstermiyor, sonra kırılıyor; üzgün, yaralı bir abi yüzü. “Ben mi?” diyor titreyen bir sesle. “Lokum istedim. Nurten, söyle. Lokum istedim. On dört yıldır her gün lokum isterim.”', 'tolga_sucla'],
      ['nurten', 'İstedi. Her gün ister. Doğru.', 'tolga_sucla'],
      [N, 'Selma Hanım sana sert bir bakış atıyor. “Kanıtı olmayan suçlama kavanoza bile atılmaz” diyor. Kaan gözlerini kapatıyor; bir hafta istemişti. Tolga artık birinin ona baktığını biliyor.', 'tolga_sucla'],
      [N, 'Defne çantasını, termosunu, yapışkan notlarını alıp kapıya yürüyor. Kapıda durup önce sana, sonra bütün ofise bakıyor; Tolga’da bir saniye kalıyor.'],
      [N, 'Merdivende topuk sesleri iniyor; seksen altı basamak. Bu sefer kimse saymıyor.'],
      [N, 'Nurten Abla mavi dosyayı Selma Hanım’ın elinden alıp göğsüne bastırıyor. Masasına götürüyor ama çekmecesine koymuyor, gözünün önüne, masanın üstüne bırakıyor ve üstüne lokum kutusunu koyuyor; bir ağırlık, bir mühür.'],
      [N, 'Selma Hanım odasına girip bu sefer kapıyı tamamen kapatıyor. Ofis yavaş yavaş masalarına dağılıyor; klavyeler, telefonlar, bir yazıcı homurtusu. Brif yazıcıya dönmüyor, Defne’nin boş sandalyesine kıvrılıyor; nöbeti devraldı.'],
      [N, 'Masana oturuyorsun. Feride Hanım’ın bardağı masanın üstünde; Kadıköy’den sonra şans getirsin diye bu sabah çantandan çıkarıp koymuştun. İçinde katlanmış turuncu bir yapışkan not var. Açıyorsun: “Seni bekliyorum. Ortak.” Defne bu sabah, her şeyden önce koymuş.'],
      [N, 'Masana oturduğunda ekranında Defne’nin merdivenden yazdığı bir mesaj bekliyor: “Seksen altı. Saydım. İnerken de sayılıyormuş. Bir hafta. Ortak.”'],
      [N, 'Sonra bir mesaj daha geliyor, bu sefer Kaan’dan, bir metre öteden: “Bu gece çık benimle. Mezarlık’ı açacağım. Hepsini. Bir şey bulmamız lazım. Ve Tolga’nın masasına yarın sabah ben bakacağım.”'],
      [N, 'Telefonu kapatıyorsun ve ekranın karanlığında kendi yüzünü görüyorsun: yorgun ama dik. Bir ay önce bu yüzü tanımazdın.'],
      [N, 'Kaan’ın mesajını okurken başını kaldırıyorsun. Kaan ekranına bakıyor ama gözünün ucuyla seni izliyor. Başını bir milim sallıyorsun; Kaan da.'],
      [N, 'Tolga masasında kupasına çay dolduruyor, kulpundan değil gövdesinden tutarak. Sana bakıp gülümsüyor; her zamanki gibi. Fazla her zamanki gibi.']],
      son: true,
      gelecek: 'Gelecek bölüm: Gömülü Fikirler. Kaan’ın çekmecesi açılıyor, babanın kutusu açılıyor ve bir ofisin en eski abisi sana bir teklifle geliyor. Ama Selma Hanım’ın kapısının önünde bu kez Kaan bekleyecek.' }
  }
};
