import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 6: "Işıklar Sönmeden"
// Gece dörtte fırında Haydar Bey ve "214" yazılı zarf: Ekin'in oda arkadaşına mektubu ve içinde mühürlü "Babama" zarfı. Moda'da
// şafak. 214'te mavi defter (düğüm delil: burs_defteri): vakıf bursu kuruşu kuruşuna, hiç harcanmamış, "Geri ödenecek". Grup Barış'ı
// arar. Cuma gecesi kulüpte "Kuzey Gecesi" partisi, Sarp DJ kabininde. Fısıltı Kutusu ilk kez canlı yazar: Sarp'ın İstatistik sırrı.
// Fotoğrafın camındaki sarı yansıma (delil sari_kilif). Kaldırımda Sarp, durakta Barış. Gece Ekin'in yeni numarasından mesaj.
//
// Mekânlar: kafe (Sabah Fırını), sokak (Moda'nın şafakta sokakları; kulübün önü, gece), oda (214), gazino (kulüp, mood disko).
// Önceki bölümlerden okunan bayraklar: haydar_firin, haydar_kayit, haydar_sustu, soz_verdi, not_birakti, dokunmadi, foto_cekti,
//   vakif_geciktir, vakif_dogru, vakif_kim, gulay_sor, gulay_ekin, su_sarildi, su_bastir, su_zaman, kavga_ilgaz, kavga_baris,
//   telefon_iste, mektup_oku, mektup_itiraf, mektup_onemsiz, radyo_yakin, radyo_iddia, radyo_ayril, defter_gordu, gormezden.
// Bu bölümün bayrakları:
//   zarf_haydar / zarf_aldi / zarf_birlikte        fırında zarf
//   moda_girdi / moda_foto / moda_gec              şafakta Moda Kahve'nin camında Su (barista)
//   haydar_yurudu / haydar_remzi / babama_sakla    şafakta Haydar Bey ve "Babama" zarfı
//   defter_foto / defter_kapali / defter_sarp      mavi defter
//   baris_ara / baris_birak / baris_mesaj          Barış iki gündür yok
//   dans_sarp / dans_ilgaz / bar_baris             partide
//   foto_incele / sarp_pesinden / mikrofon         Fısıltı'nın canlı gönderisi (foto_incele: delil sari_kilif)
//   sarp_teselli / sarp_not / sarp_yalniz          kaldırımda Sarp
//   baris_durak / baris_foto / baris_git           durakta Barış

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev o6_gece, yan o6_yan. f8 süreli karar (varsayılan baris_git).
//   f3 bölündü: Moda Kahve f3’te, 214 ve mavi defter f3b’de (delil burs_defteri f3b’ye taşındı). Arada g6sohbet (sohbet): Su yazıyor,
//     “kimseye söyleme, Fısıltı’ya hiç” -> g6_su_sir / g6_su_soguk (f5’te Su’nun bakışında anılır)
//   f4b -> g6kuyruk: kulübün kapısında kuyruk (Su listede, Ilgaz değil; kapı görevlisi “Sekiz yıl?”) -> f5
//   f5 bölündü: kulüp f5’te, Barış’ın görünmesi f5b’de. Arada g6ara (ara): Su’nun ezik altın bileziği pistte düştü ->
//     g6_bilezik / g6_bilezik_yok (f9’da Su’nun gece mesajında anılır)
export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Gece dörtte Remzi Usta aradı: fırına üstünde 214 yazan bir zarf bırakılmış.'],
    ['Haydar Bey’e Ekin’in fırında çalıştığını söyledin.', 'haydar_firin'],
    ['Haydar Bey’e Ekin’in kaydını dondurduğunu söyledin.', 'haydar_kayit'],
    ['Haydar Bey’den iki gün istedin. Perşembe akşamına kadar.', 'haydar_sustu'],
    ['Su’ya sarıldın. “Ekin beni bir yerde gördü ve ben korktum” dedi.', 'su_sarildi'],
    ['Gülay Hoca anlattı: ocak sonuna kadar bir dilekçe, kayıt komisyonu.', 'gulay_sor']],
  gorevler: [
    { id: 'o6_gece', ad: 'Işıklar sönmeden', alt: 'Bir zarf, bir defter, iki gündür kayıp bir Barış ve bütün kampüsün gittiği bir gece.',
      adimlar: [{ id: 'zarf', ad: 'Zarfı Haydar Bey’le aç' }, { id: 'babama', ad: '“Babama” zarfını Ekin’e sakla' }, { id: 'defter', ad: 'Mavi defteri belgele' }, { id: 'bilezik', ad: 'Su’nun bileziğini bul' }, { id: 'baris', ad: 'Barış’ı gece yalnız bırakma' }], gerek: 3,
      odul: { set: 'o6_gece', guven: { baris: +1 }, not: 'Barış gece bir pilav fotoğrafı atacak. Altında tek kelime: “Herkese.” Doğru yazılmış.' } },
    { id: 'o6_yan', ad: 'Sabahın sırları', yan: true, alt: 'Moda’da şafakta herkes başka biri.',
      adimlar: [{ id: 'su', ad: 'Su’nun sırrını tut' }, { id: 'sarp', ad: 'Kaldırımda Sarp’ı bırakma' }], gerek: 1,
      odul: { not: 'Remzi Usta sabah tezgâhın kenarına bir simit daha ayıracak. Kimin için olduğunu söylemeyecek.' } }],
  nodes: {
    g6soguk: { set: 'gazino', mood: 'disko', soguk: true, lines: [
      [N, 'Bodrum bir kulüp. Disko topu duvarlara pembe ve mavi saçıyor. Bütün kampüs burada.'],
      [N, 'Saat 23:40. Bütün telefonlar aynı anda titriyor. Fısıltı Kutusu ilk kez canlı yazıyor.'],
      [N, 'Barın en ucunda sarı bir kapüşon. Önünde bir kola, elinde bir telefon.'],
      [N, 'Bu titreşimden önce bir fırının kapısında bir zarf açılacak. Salı, sabaha karşı dört kırk.']],
      next: 'f0' },

    f0: { set: 'kafe', mood: 'gece', bolum: 'Bölüm 6 · Işıklar Sönmeden', on: ['remzi', 'haydar'], lines: [
      [N, '“Zarfı ona mı vereyim, sana mı saklayayım?” Remzi Usta’nın sorusu telefonda asılı kalıyor. Arkada hamur makinesi dönüyor. “Geliyorum” diyorsun. Başka cevabın yok.'],
      [N, 'Yurdun kapısı kilitli, gece görevlisi uyuyor. Yangın merdiveninin bozuk kapısı yine sana sadık. Taksi, köprü, Kadıköy, Moda. Saat 04:40’ta fırının buğulu camının önündesin.'],
      [N, 'Kapının çanı çalıyor, içerinin sıcağı yüzüne çarpıyor. Fırının ağzı kıpkırmızı, kedi Hamur bir un çuvalının yanında uyuyor.'],
      [N, 'Tezgâhın önündeki tek taburede, ceketi omuzlarında, kareli çantası ayağının dibinde Haydar Bey oturuyor. Önünde dokunulmamış bir bardak çay ve bardağın yanında bir zarf duruyor.'],
      [N, 'Beyaz, sade, kenarları biraz unlu bir zarf bu. Üstünde Ekin’in eğik el yazısıyla tek bir büyük sayı var: 214.'],
      [N, 'Haydar Bey bir saattir zarfa dokunmamış. Ellerini avuçları aşağı bakacak şekilde dizlerine koymuş, tıpkı Nurten Abla’nın camın önündeki elleri gibi.'],
      ['remzi', 'Geldin. Bak. Ben dokunmadım. Beyefendi de dokunmadı. Zarf senin adına. Ekin senin adını bilmiyor muydu? Bilmiyordu herhâlde. Oda numarası yazmış.'],
      [N, 'Duvardaki saat dördü kırk beş geçiyor, camındaki çatlak tam on ikinin üstünden.'],
      [N, 'Remzi Usta’nın gözlerinin altı kızarmış. Gece vardiyası, sabaha karşı gelen bir baba ve bir zarf, bir fırıncı için fazla yük. Önlüğünü iki eliyle sıkıyor.'],
      [N, 'Haydar Bey başını kaldırıp sana bakıyor, bir şey diyecek gibi oluyor, sonra çay bardağını alıp bir yudum içiyor. Soğumuş. Bardağı bırakıyor.'],
      ['haydar', 'Bütün gün Moda’yı dolaştım. Akşam bu kapının önünden geçtim. Camda simitler. Bir de bir takvim. Takvimde her güne bir E yazılmış. Durdum. Bir daha geçtim. Bir daha. Üçüncüde içeri girdim.'],
      [N, 'Ona fırını sen söylemiştin ve Moda neresi diye sormuştu. Şimdi Moda’nın en ucunda, bir fırının içinde, bir taburede oturuyor.', 'haydar_firin'],
      [N, 'Ona kaydı sen söylemiştin, iki kere gelen bursu. Bütün gün o cümleyi yürüyerek taşımış ve sonunda bir fırının takvimi onu buraya getirmiş.', 'haydar_kayit'],
      [N, 'Ondan perşembeye kadar iki gün istemiştin, ama Haydar Bey beklememiş. Bir baba beklemeyi ancak bir yere kadar bilir.', 'haydar_sustu'],
      ['haydar', 'Usta bana bir şey söylemedi. Ama arkada bir battaniye gördüm. Bir kitap. Ekin’in kitabı. Kenarında üç renk kalem. Ekin hep üç renk kalem kullanırdı. İlkokulda da.'],
      [N, 'Remzi Usta yüzünü buruşturuyor. Bir şey açıklamak istiyor ama açıklayamıyor. Haydar Bey elini kaldırıyor, gerek yok der gibi.'],
      [N, 'Kitabın arasına bıraktığın not geliyor aklına, “Baban burada.” Haydar Bey kitabı açtı mı, kendi varlığını başkasının el yazısından mı okudu?', 'not_birakti'],
      ['haydar', 'Zarfı açmadım. Senin adına. Ben başkasının mektubunu açmam. Ama burada oturacağım. Açtığında yüzüne bakacağım. Yüzün bana ne derse, onu bileceğim.'],
      [N, 'Tezgâhın üstündeki takvimde bugünün kutusuna biri, belki Remzi Usta, belki Haydar Bey, kurşun kalemle küçük, kapağı kapalı bir zarf çizmiş.'],
      [N, 'Arka kapı aralığından on altılık bir çırak bakıyor, unlu elleriyle. Haydar Bey’i görünce kafasını çekiyor. Bu gece herkes birinden saklanıyor.'],
      [N, 'Fırının ağzından gelen ışık zarfın içini aydınlatıyor. İçinde katlanmış bir kâğıt ve daha küçük bir şey seçiliyor. Bir zarfın içinde bir zarf.'],
      [N, 'Remzi Usta, Haydar Bey ve kedi, üçü de sana bakıyor. Kedinin bakışı en az yargılayıcı olanı. Ne yapacaksın?']],
      ipucu: 'Zarf sana yazıldı ama bu odada bir baba var. Onu kimin açtığı ve kimin önünde açıldığı, bundan sonra Haydar Bey’in sana ne kadar güveneceğini değiştirir.',
      choices: [
        { t: 'Zarfı Haydar Bey’e uzat: “Siz açın. Ekin sizin.”', to: 'f1', set: 'zarf_haydar', guven: { ekin: -1 }, adim: 'o6_gece.zarf' },
        { t: 'Zarfı al, cebine koy: “Bunu yalnız açmam lazım. Özür dilerim.”', to: 'f1', set: 'zarf_aldi', guven: { ekin: +1 } },
        { t: 'Tabureyi çek, Haydar Bey’in yanına otur, zarfı ikinizin arasında aç.', to: 'f1', set: 'zarf_birlikte', toast: 'Haydar Bey gözlüğünü çıkardı.', adim: 'o6_gece.zarf' }] },

    f1: { set: 'kafe', mood: 'safak', on: ['haydar', 'remzi'], lines: [
      [N, 'Haydar Bey zarfa bakıyor ama elini uzatmıyor. “Senin adına” diyor yine, sonra yavaşça alıyor, parmakları kenarında kalıyor, açmadan sana geri uzatıyor. “Oku. Sesli. Ben gözlerimle okuyamam şimdi.”', 'zarf_haydar'],
      [N, 'Zarfı cebine koyuyorsun. Haydar Bey “Doğru. Benim çocuğum seni seçmiş” diyor ama gözü cebinde. Remzi Usta seni arka odaya, un çuvallarının arasına götürüyor: “Burada aç. O dışarıda beklesin.”', 'zarf_aldi'],
      [N, 'Tabureyi çekip oturuyorsun ve dizlerin Haydar Bey’in dizine değiyor. Haydar Bey gözlüğünü çıkarıp ceketinin cebinden bir okuma gözlüğü takıyor. Zarfı açıyorsun ve ikiniz birden eğiliyorsunuz.', 'zarf_birlikte'],
      [N, 'Kâğıt mavi defterden yırtılmış bir sayfa. Ekin’in eğik yazısı bu sefer çok düz. Her harf dikkatle, yazarken defalarca durmuş birinin eliyle yazılmış.'],
      [N, '“214. Adını bilmediğimden değil, zarf başkasına geçerse diye yazmadım. Notunu okudum, kitabın arasında. Profesör iyiymiş. Baban burada demişsin. Biliyorum. İskelede gördüm. Martılara simit atıyordu.”', 'not_birakti'],
      [N, '“214. Adını bilmediğimden değil, zarf başkasına geçerse diye yazmadım. Usta, Profesör’ü bilen biri geldi dedi. Sen olduğunu bildim. Babam da burada, biliyorum. İskelede gördüm. Martılara simit atıyordu.”', '!not_birakti'],
      [N, '“Ona yaklaşamadım. İskelenin öbür ucundaydım. Üç metre. Üç metre yürüyemedim. Bir yıldır her pazar ona yalan söyledim, üç metreyi yürüyemedim.”'],
      [N, '“Kaydımı dondurdum. Artık biliyorsundur, Fısıltı söyledi. Burs yatmaya devam etti, ben vakfa söylemedim. Ama o parayı hiç harcamadım. Mavi defterde yazıyor. Üçüncü maddeyi kaldırıyorum. Senin için.”'],
      [N, '“İçindeki zarf babam için. Ona verme. Henüz. Ben vereceğim. Ama veremezsem, bir gün sen ver. Ne zaman, sen karar ver. Senin yüzüne güveniyorum, nedense. İlk gün bana bağcık bıraktın. Sen hatırlamazsın. Ben hatırlıyorum.”'],
      [N, '“Beni arama. Ama Profesör’ü sula. E.”'],
      [N, 'İlk gün, valizin kırık tekerleği ve Ekin’in kendi ayakkabısından çıkarıp bağladığı bağcık. O bağcığı sen bırakmadın, Ekin verdi. Ekin bunu tersinden hatırlıyor, belki de doğru hatırlıyor.'],
      [N, 'Zarfın içindeki ikinci zarf daha küçük ve kahverengi. Ağzı yapıştırılmış, üstüne bant çekilmiş ve üstünde tek bir kelime yazıyor: “Babama.”'],
      [N, 'Haydar Bey okuduklarını ya duydu ya da yüzünden okudu. Okuma gözlüğünü çıkarıp gözlerini ovuşturuyor. “Üç metre” diyor, “Ben de onu görmedim. Üç metre.”'],
      [N, 'Remzi Usta sıcak bir tepsi simit çıkarıyor. Birini Haydar Bey’e, birini sana sarıyor. Bir tane fazladan sarıp kenara koyuyor. Her sabahki gibi.'],
      [N, 'Haydar Bey simidin yarısını kediye uzatıyor. Hamur koklayıp yemiyor, onun da standartları var. Haydar Bey yarımı tezgâha bırakıyor: “Ekin de böyle yapardı. Hep yarısını birine verirdi. Kendine yarım kalırdı.”'],
      [N, 'Radyoda gece programının tekrarı bitip sabah haberleri başlıyor ve Remzi Usta sesi kısıyor. Fırında yalnızca hamur makinesinin uğultusuyla kedinin mırlaması kalıyor.'],
      [N, 'Kahverengi zarf elinde, üstünde “Babama.” Haydar Bey zarfı da, üstündeki kelimeyi de gördü. Hiçbir şey istemiyor, yalnızca bakıyor. Pencerenin dışında gökyüzü açılıyor. Ne yapacaksın?']],
      ipucu: 'Ekin sana bir karar bıraktı: o zarfın ne zaman verileceği. Şimdi vermek, saklamak, ya da Haydar Bey’i başka bir yere götürmek. Ekin’e ve babasına farklı şeyler söyler.',
      choices: [
        { t: 'Zarfı cebine koy. Haydar Bey’e: “Sizi pansiyona yürüteyim.”', to: 'f2', set: 'haydar_yurudu', guven: { ekin: +1 } },
        { t: 'Haydar Bey’i Remzi Usta’yla bırak: “Usta, bir çay daha. Ben gidiyorum.” Zarf cebinde.', to: 'f2', set: 'haydar_remzi' },
        { t: '“Ekin bunu size kendisi verecek. Ben sadece taşıyorum. Söz.” Zarfı ona göster ama verme.', to: 'f2', set: 'babama_sakla', guven: { ekin: +1 }, toast: 'Haydar Bey başını salladı.', adim: 'o6_gece.babama' }] },

    f2: { set: 'sokak', mood: 'safak', on: ['haydar?haydar_yurudu'], lines: [
      [N, 'Moda’nın sokaklarından iskeleye yavaş yavaş yürüyorsunuz. Haydar Bey camlara, zillere bakıyor, bir ağaca elini koyuyor. Çocuğunun bir yıldır yaşadığı şehri ezberliyor.', 'haydar_yurudu'],
      [N, 'Pansiyonun kapısında duruyor. “Benim de bir mektubum vardı. Ekin’e. Hiç yazmadım. Yazamam ki. Ama kafamda var. Her gün biraz değişiyor.” Kapıyı açıyor: “Sen git uyu. Senin de bir okulun var.”', 'haydar_yurudu'],
      [N, 'Çıkarken arkana bakıyorsun. Camın arkasında iki yaşlı adam, iki bardak çay. Remzi Usta elleriyle hamur yoğurur gibi anlatıyor, Haydar Bey dinliyor. Kedi ortada.', 'haydar_remzi'],
      [N, 'Haydar Bey kahverengi zarfa uzun uzun bakıyor, sonra elini zarfın değil, senin elinin üstüne koyuyor, bir saniyeliğine. “Taşı. İyi taşı. Ekin seni seçmiş” diyor ve elini çekiyor.', 'babama_sakla'],
      [N, 'Cebindeki iki zarfın ağırlığı birbirinden farklı: “214” hafif, açılmış ve okunmuş. “Babama” ağır, kapalı ve bantlı. İkisi aynı kâğıttan, aynı elden, ama biri sana, öbürü bir ömre yazılmış.'],
      [N, 'Sabahın altısında Moda’nın sokakları yeni uyanıyor. Bir çöp kamyonu geçiyor, bir köpek kaldırımın kenarında esniyor, bir balkonda pijamalı bir adam sigara içiyor. Deniz sokağın sonunda gri ve sakin.'],
      [N, 'Bir hafta önce fırının kapısındaki bankta telefonunu kaldırıp tabelaya bakan biri oturuyordu, sen. Ve deniz tarafından biri seni çekmişti. Şimdi aynı sokaktasın ve gözün deniz tarafına kayıyor.'],
      [N, 'Sokağın aşağısında, deniz kenarına inen merdivenlerin başında küçük bir kafe var. Kepengi yarı açık, içeride ışık yanıyor. Biri makineyi ısıtıp bardakları diziyor.'],
      [N, 'Camdan önlüklü, saçları topuz bir siluet görüyorsun. Tezgâhın arkasında hızlı hızlı bir şeyler yapıyor. Bir an cama yaklaşıp bir tabelayı ters çeviriyor, sonra içeri dönüyor.'],
      [N, 'Uzak, bulanık ve sabahın griliği içinde. Ama o hareket, o saç atılışı tanıdık. Kampüste bir ağacın altında, bir battaniyenin üstünde gördüğün bir hareket bu.'],
      [N, 'Telefonunu çıkarıp kamerayı açıyorsun, sonra duruyorsun. Bir hafta önce biri sana bunu yapmıştı. Telefonu cebine koyuyorsun.'],
      [N, 'Kafenin tabelasında “Moda Kahve. 06:00’da açılır” yazıyor. Kepengin önünde bir bisiklet var ve sepetinde pembe bir şey duruyor. Bir çanta, bir kılıf ya da bir şemsiye.'],
      [N, 'Telefonun titriyor ve bildirimlere Su’nun hikâyesi düşüyor: “Günaydın Nişantaşı. İlk kahve.” Bir kahve fincanı, bir mermer masa. Konum Nişantaşı, saat 06:04.'],
      [N, 'Kafenin içindeki siluet bir an telefonuna eğiliyor, sonra telefonu önlüğünün cebine koyup makinenin başına dönüyor.'],
      [N, 'Cebinde “214” ve “Babama”, kafenin kapısı on adım ötede. Kepengin altından sıcak bir kahve kokusu sızıyor ve içerideki siluetin mırıldandığı şarkı sokağa kadar geliyor. Ne yapacaksın?']],
      ipucu: 'Camın arkasındaki kişi bir sırrı her sabah altıda açıyor. Kapıyı itmek, uzaktan kanıt almak ya da hiç görmemiş gibi yürümek. O kişinin sana bakışını değiştirir.',
      choices: [
        { t: 'Kapıyı it: “Açık mısınız? Bir kahve alabilir miyim?”', to: 'f3', set: 'moda_girdi', guven: { su: +1 } },
        { t: 'Telefonunu kaldır. Bir kare. Sadece kanıt olsun diye.', to: 'f3', set: 'moda_foto', guven: { su: -1 } },
        { t: 'Hiçbir şey görmemiş gibi yokuşu çık. Yurda dön.', to: 'f3', set: 'moda_gec' }] },

    f3: { set: 'oda', on: [], lines: [
      [N, 'Kapının çanı çalıyor. Tezgâhtaki kişi “Daha açmadık” diye dönüyor: Su. Önlüklü, topuzlu, elinde süt potu. Bir süre ikiniz de susuyorsunuz. Sonra bir fincan koyuyor: “Sade. Sen sade içersin.” Uzatırken elleri titriyor: “Kimseye. Lütfen.”', 'moda_girdi'],
      [N, 'Su alçak sesle ekliyor: “Her sabah beşte. Esenyurt’tan. İki otobüs bir metrobüs. Altıda açarım, dokuzda çıkıp derse koşarım. Nişantaşı benim öğle arası hayalim.” Gülmeye çalışıyor. Kapıyı açıyor: “Git. Müşteri gelecek.”', 'moda_girdi'],
      [N, 'Kepengin aralığından bir kare çekiyorsun: önlüklü bir siluet, bir süt potu. Deklanşör sesi sokakta yankılanıyor, siluet dönüyor. Sen çoktan yokuştasın. Kalbin ağzında. Bir hafta önce sana yapılanı, şimdi sen birine yaptın.', 'moda_foto'],
      [N, 'Yokuşu çıkıyorsun ve arkana bakmıyorsun. Bir şeyi bilmekle bir şeyi görmek arasında ince bir fark var. Bu sabah yalnızca biliyorsun ve bu yetiyor.', 'moda_gec'],
      ], next: 'g6sohbet' },

    // Mini oyun (sohbet): yokuşu çıkarken Su yazıyor.
    g6sohbet: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Yokuşun ortasında telefonun titriyor. Su. Hikâyesindeki “Nişantaşı” hâlâ ekranın üstünde duruyor.']],
      ipucu: 'Su herkesin sırrını yayınlayan bir hesabın kampüsünde kendi sırrını saklıyor. Ona ne söylersen bu gece kulüpte nereye bakacağını o seçer.',
      oyun: { tur: 'sohbet', kim: 'su', soru: 'Su yazıyor. Cevap ver.', akis: [
        ['su', 'sabah gördüğün kişi bendim. biliyorum gördün', 'moda_girdi'],
        ['su', 'sabah kepengin önünde bir flaş patladı. sen miydin', 'moda_foto'],
        ['su', 'erken kalkmışsın bugün. modada biri seni görmüş', 'moda_gec'],
        ['su', 'nişantaşında kahve içmedim bu sabah. kahve yaptım'],
        { secenek: [
          { t: 'Biliyorum Su. Sorun değil.', y: 1, cevap: [['su', 'sorun. benim için gerçekten çok kritik. ama sağ ol']] },
          { t: 'Kahve güzel kokuyordu.', y: 0, cevap: [['su', 'iki otobüs bir metrobüsün kokusu o']] },
          { t: 'Neden herkese yalan söylüyorsun?', y: -1, cevap: [['su', 'herkes söylüyor. ben sadece fotoğrafını çekiyorum']] }] },
        ['su', 'kimseye söyleme. lütfen. fısıltıya hiç'],
        { secenek: [
          { t: 'Söylemem. Söz.', y: 1, sonuc: 'sir', cevap: [['su', 'tamam. yarın kahven benden']] },
          { t: 'Bakarız Su.', y: -1, sonuc: 'soguk', cevap: [['su', 'bakarız. tamam. ben de bakarım']] }] }],
        sonucMetni: { sir: 'Su bir kahve fincanı atıyor. Fincanın yanında mermer masa değil, tahta bir tezgâh.', soguk: 'Su çevrimdışı. Hikâyesindeki Nişantaşı kayboluyor.' } },
      choices: [
        { t: 'Su’nun sırrını tutacaksın.', to: 'g6sohbet_iyi', sonuc: 'sir', set: 'g6_su_sir', guven: { su: +1 }, adim: 'o6_yan.su' },
        { t: 'Su’ya söz vermedin.', to: 'g6sohbet_kotu', set: 'g6_su_soguk' }] },

    g6sohbet_iyi: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Cebinde “214” ve “Babama” zaten var. Bir sır daha sığıyor. Ağırlaşıyor ama sığıyor.'],
      [N, 'Yokuşun başında bir martı çöp kutusunun kapağında. Sana bakıyor. Bu şehirde martılar her şeyi bilir.']],
      next: 'f3b' },

    g6sohbet_kotu: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Telefonu cebine koyuyorsun. “Bakarız” bu kampüste bir tehdit gibi duruyor. Fark ediyorsun, geri alamıyorsun.'],
      [N, 'Yokuşun başında bir martı çöp kutusunun kapağında. Sana bakıyor, sonra uçuyor.']],
      next: 'f3b' },

    f3b: { set: 'oda', on: [], delil: 'burs_defteri', lines: [
      [N, 'Öğleden sonra 214’te birkaç saat uyuyup uyanıyorsun. Güneş pervazda, Profesör’ün gölgesi masanın üstünde uzamış ve mavi defterin kapağına düşüyor.'],
      [N, 'Üçüncü madde, masamdaki mavi deftere dokunma. Ama Ekin mektubunda yazdı: “Senin için kaldırıyorum.”'],
      [N, 'Bir gece defterin bir sütununu görmüştün, “Yıldız”, “Dokunulmadı”, ve Ekin’in avucu sayfanın üstündeydi. Şimdi o avuç yok.', 'defter_gordu'],
      [N, 'O gece hiçbir şey görmemiş gibi yapıp çayını doldurmuştun. Ekin bunu unutmamış olmalı. Defteri sana bırakan biri o geceyi hatırlıyor.', 'gormezden'],
      [N, 'Lastiği çekiyorsun, tık. Kapak yumuşak, köşeleri yıpranmış. İlk sayfada Ekin’in üç renkli yazısıyla bir başlık var: “Yıldız Vakfı bursu. Hesap: ayrı. Kart: yok. Kullanılmaz.”'],
      [N, 'Altında ay ay ilerleyen bir tablo, geçen yılın eylülünden başlıyor. Her ayın yanında aynı rakam ve bir tik var. Nisana kadar siyah kalemle, nisandan sonra kırmızıyla.'],
      [N, 'Nisanın yanında kırmızıyla bir not düşülmüş: “Kayıt donduruldu. Vakfa bildirilmedi. Bu aydan itibaren bu para benim değil.”'],
      [N, 'Mayıs, haziran, temmuz... ekim. Hepsi kırmızı, yanlarında aynı not: “Benim değil.” En altta çift çizgi, toplam ve: “Geri ödenecek. Hepsi. Kuruşu kuruşuna.”'],
      [N, 'Sonraki sayfada “Fırın” diye bir tablo. Haftalık ücret ve üç sütun: Eve, Bana, Vakfa. Eve giden hep en büyük. Bana giden hep en küçük, bazen sıfır. Vakfa her hafta biraz.'],
      [N, 'Ekin kimse ondan istemeden, kendi kendine vakfa geri ödemeye başlamış. Fırın parasından, haftada birkaç yüz lira. Ödenen her taksitin yanında bir banka dekontu numarası yazılı.'],
      [N, 'Bir hesap: kalan borç bölü haftalık ödeme. Kırk bir hafta. Yanına kurşun kalemle: “Mezuniyetten önce biter. Belki.” Belki’nin altı iki kere çizili.'],
      [N, 'Arka kapakta yapışık bir zarf: annesinin hastane çıkışı, babasının işten çıkarılma yazısı ve yarım bir dilekçe. “Fen Fakültesi Dekanlığına. Kayıt yenileme ve yeniden başlama talebi.”'],
      [N, 'Taslak yarım kalmış ve son cümle şöyle bitiyor: “Bu süreçte bursumla ilgili yaptığım hatayı da düzeltmek istiyorum ve...” Gerisi yok. Kalem tam orada durmuş.'],
      [N, 'Sayfalardan bir polaroid kayıyor. Hastane odası, yatakta solgun ama gülen bir kadın, yanında elinde pasta tutan Ekin. Altında: “Annemin ilk yemeği. Nisan.” Ekin’in kayıp haftası buymuş.'],
      [N, 'Fotoğrafın arkasında eğik, kıvrık, harfleri küçülerek giden başka bir yazı var, annenin yazısı olmalı: “Doktorum benim.” Pastadaki yazıyla aynı el.'],
      [N, 'Fısıltı Kutusu bizim paramızla demişti ve altı bin kişi buna inanmıştı. Bu defterin her sayfası o cümleye verilmiş bir cevap, ama kimse bu defteri görmedi.'],
      [N, 'Son sayfada tek satır: “Babama ne zaman söyleyeceğim? Borç bitince. Kayıt açılınca. Annem iyileşince. Hepsi aynı anda olunca.” Altına başka kalemle: “Hiçbir şey aynı anda olmaz.”'],
      [N, 'Koridordan geçen biri kapının önünde bir an durup dinliyor gibi, sonra yürüyor. Bu kattaki herkes bu odanın içinde ne olduğunu merak ediyor. Oysa içeride yalnızca bir defter ve bir kaktüs var.'],
      [N, 'Pencereden bahçe ve banktaki kedi görünüyor, masada açık defter duruyor. Kırk bir hafta. Ne yapacaksın?']],
      ipucu: 'Bu defter Ekin’i hem suçlayabilir hem kurtarabilir. Onu belgeye dönüştürmek, kapalı tutmak ya da birine danışmak. İleride kimin elinde ne olacağını belirler.',
      choices: [
        { t: 'Her sayfanın fotoğrafını çek. Dekont numaralarıyla birlikte. Bir gün lazım olacak.', to: 'f4', set: 'defter_foto', adim: 'o6_gece.defter' },
        { t: 'Defteri kapat, lastiğini tak, Ekin’in masasına, tam yerine koy.', to: 'f4', set: 'defter_kapali', guven: { ekin: +1 } },
        { t: 'Sarp’ı ara: “Vakfa borcunu ödeyen biri için bir şey değişir mi?”', to: 'f4', set: 'defter_sarp', guven: { sarp: +1 } }] },

    f4: { set: 'kafe', on: ['ilgaz', 'su'], lines: [
      [N, 'Her sayfayı çekiyorsun ve elin bu sefer titremiyor: tablolar, kırmızı notlar, dekont numaraları, yarım dilekçe. Bir klasör açıp adını düşünüyorsun ve koyuyorsun: “Kırk Bir Hafta.”', 'defter_foto'],
      [N, 'Defteri kapatıyorsun, lastik tık diye oturuyor. Tam eskisi gibi kalem kutusunun yanına koyuyorsun. Madde kalktı ama sen yine de uyuyorsun.', 'defter_kapali'],
      [N, 'Sarp ilk çalışta açıyor. “Değişir. Vakıflar dava açmaz, para ister. Ödeyeni affeder, çoğu zaman. Bir mektup, bir plan, dekontlar. Ekin’de var mı?” Var. “O zaman Ekin suçlu değil. Borçlu. Çok farklı.”', 'defter_sarp'],
      [N, 'Akşam kantinde grubun masasındaki dört sandalyeden ikisi dolu: Ilgaz ve Su. Barış’ın sandalyesi boş. Su’nun yanındaki sandalyede Barış’ın unuttuğu sarı bere duruyor, biri oraya koymuş.'],
      [N, 'Barış iki gündür yok. Derse gelmedi, odaya dönmedi. Telefonu kapalı değil ama mesajlar tek tik, gruptaki son mesaj da hâlâ onun: başında kimse olmayan bir tencere pilav.'],
      [N, 'Fısıltı Kutusu da iki gecedir hiçbir şey yazmadı. 03:17 iki kez gelip geçti ve altı bin kişi boşuna bekledi. Yorumlarda insanlar soruyor: “Öldü mü?” “Kapattılar mı?” “Bıktı mı?”'],
      ['su', 'Annesini aradım. Barış’ın annesini. Numara grupta var, bir kere annesi yanlışlıkla gruba yazmıştı, hatırlıyor musunuz? “Barış iyi mi?” dedim. “İyi kızım, her akşam arıyor” dedi. Her akşam arıyormuş. Bize hiç yazmıyor.'],
      [N, 'Su’nun gözlerinin altı mor, bugün rimel yok. Pembe kılıf masanın üstünde ve eksik taşın yerine biri küçük bir yıldız çıkartması yapıştırmış.'],
      [N, 'Dün gece Su’ya sarılmıştın ve bugün Su sana daha yakın oturuyor, omzu omzuna değiyor. Hiçbir şey anlatmıyor, ama yakın.', 'su_sarildi'],
      [N, 'Dün gece Su’ya ne yaptın diye sormuştun ve bugün masanın öbür ucunda oturuyor. Sana bakmıyor ama kalkmıyor da.', 'su_bastir'],
      [N, 'Dün gece onu otobüse kadar yürütmüştün, Esenyurt, kimseye söyleme. Bugün Su sana bir şey sorar gibi bir kez bakıyor, söylemediğini anlıyor ve gözlerini indiriyor.', 'su_zaman'],
      [N, 'Ilgaz laptopunu açmış, Barış’ın açık bıraktığı sekmeleri tek tek kapatıyor: bir dizi, bir pilav tarifi, bir burs başvuru formu, bir ders notu. Bir sekmede duruyor, onu kapatmıyor, ekranı kapatıyor.'],
      [N, 'Kantinin televizyonunda haberler: “Üniversitelerde anonim itiraf hesapları yaygınlaşıyor. Uzmanlar uyarıyor.” Kimse bakmıyor. Herkes telefonda aynı hesaba bakıyor. Uyarı da bu kadar etkili.'],
      [N, 'Su sarı bereyi eline alıp farkında olmadan kokluyor. Pilav ve şampuan. Hemen yerine bırakıyor, yüzü kızarıyor. Ilgaz görmüyor, sen görüyorsun.'],
      ['ilgaz', 'Ben ona “git” dedim. Kantinde. Herkesin önünde. Sarı terlik yüzünden. O da gitti. İki gündür benim laptopuma dokunmadı. Laptopum hiç bu kadar temiz olmamıştı. Hiç bu kadar sinir bozucu olmamıştı.'],
      [N, 'Kantinde Ilgaz’ın yanında durmuştun ve Barış git denince gitmişti.', 'kavga_ilgaz'],
      [N, 'Kantinde Barış’ın yanında durmuştun ve Ilgaz gitmişti. Ama bugün aynı masadalar. Bir şey değişmiş.', 'kavga_baris'],
      [N, 'Barış’tan telefonunu istemiştin ve o koşarak kaçmıştı. Telefon da Barış da gitti, ikisi bir yerde birlikte.', 'telefon_iste'],
      [N, 'Masanın ortasında sarı bere duruyor, sahibini bekleyen bir kedi gibi. Ne yapacaksın?']],
      ipucu: 'Barış kayıp. Onu aramak, bırakmak ya da ona yalnızca bir kapı aralamak. Barış’ın döndüğünde kime gideceğini belirler.',
      choices: [
        { t: '“Arayalım. Bu gece. Kampüsü, yurdu, kantinin arkasını. Hep beraber.”', to: 'f4b', set: 'baris_ara', guven: { baris: +1, su: +1 } },
        { t: '“Fısıltı iki gündür susuyor. Barış iki gündür yok. Bırakın, susması iyi.”', to: 'f4b', set: 'baris_birak', guven: { baris: -1 } },
        { t: 'Telefonunu al, sadece Barış’a yaz: “Pilav soğuyor. Kimse kızgın değil. Ben değilim en azından.”', to: 'f4b', set: 'baris_mesaj', guven: { baris: +1 }, toast: 'Mesajın yanında ikinci tik belirdi.' }] },

    f4b: { set: 'oda', mood: 'gece', on: [], next: 'g6kuyruk', lines: [
      [N, 'O gece kantinin arkası, kütüphanenin bodrumu, spor salonu, her yeri geziyorsunuz. Barış yok. Tribünde boş bir tencere buluyorsunuz. Kapağında not: “Kimse yemedi.”', 'baris_ara'],
      [N, 'Ilgaz sana bakıp “Susması iyi” diye tekrarlıyor, “Barış’ın mı, Fısıltı’nın mı?” Cevap vermiyorsun, Su laptopun kapağına bakıyor ve kimse bir şey demiyor. Bere masada kalıyor.', 'baris_birak'],
      [N, 'Mesajının yanında ikinci tik beliriyor ve maviye dönüyor. Okudu, ama cevap yok. Bir saat sonra bir fotoğraf geliyor: bir otobüs camı ve camda yağmur. Hiçbir yazı yok, ama bir şey.', 'baris_mesaj'],
      [N, 'Cuma akşamı 214, aynanın önü. Su’nun iki gün önceki daveti telefonda: “Kuzey Gecesi. Herkes gelir. Gelmeyen konuşulur.” O gün kimse cevap vermemişti. Bu akşam herkes “geliyorum” yazmış. Konuşulma korkusu en iyi davetiye.'],
      [N, 'Ne giyeceğini bilmiyorsun. Valizinin dibinden annenin koyduğu, hiç giymediğin, katlanma izleri hâlâ üstünde bir gömlek çıkarıyorsun. Ütü yok. Ekin’in dolabında belki vardır, ama bakmıyorsun.'],
      [N, 'Annen arıyor, hoparlöre alıyorsun. “Ilgaz’ın annesi bir şey anlattı. Mektup falan. Biliyor muydun?” Gömleğin düğmesi elinde kalıyor. “Anne, kapatmam lazım.” “Biliyordun” diyor annen, gülerek. “Ben de biliyordum. Sekiz yıldır.”'],
      [N, 'Telefon kapanıyor. Aynada yüzün kızarmış, düğme hâlâ elinde. Profesör pervazdan sana bakıyor. Şapkası yamuk, ifadesi her zamanki gibi hafif alaycı.'],
      [N, 'Haydar Bey yazıyor: “Remzi Usta’yla çay içtik. Bana hamur yoğurttu. Beceremedim. Ekin beceriyormuş.” Altında unlu iki el, bir hamur topağı. Biri yaşlı, öbürü daha da yaşlı.'],
      [N, 'Sarp yazmış: “Bu gece DJ’im. Kuzey Gecesi. Gel. Sana bir şarkı ayırdım. Neden diye sorma.” Ilgaz da yazmış: “Su beni de sürüklüyor. Ben dans etmem. Ama sen gelirsen kenarda dururum.”'],
      [N, 'Düğmeyi Ekin’in kalem kutusundan bir çengelli iğneyle içeriden tutturuyorsun. Çıkarken odaya bakıyorsun. Mavi defter, Profesör, boş yatak.']] },

    // Kulübün kapısında kuyruk: Su listede, Ilgaz değil.
    g6kuyruk: { set: 'sokak', mood: 'gece', on: ['ilgaz', 'su'], lines: [
      [N, 'Cuma gecesi, Kadıköy. Kulübün önünde kuyruk köşeyi dönmüş. Kapı görevlisi listeye bakıyor, kimseye bakmıyor.'],
      ['su', 'İsmim listede. Su. İki harf. Bulamıyorsa gerçekten çok kritik bir sorun var.'],
      ['ilgaz', 'Benim ismim listede değil. Ben dönsem mi?'],
      ['su', 'Dönmüyorsun. Seni ben sürükledim. Sürüklenen dönmez.'],
      ['ilgaz', 'Ben dans etmem. Sekizinci sınıf gösterisinde bir kere ettim. Hâlâ konuşuluyor.'],
      [N, 'Kapı görevlisi Ilgaz’a bakıyor. “Sekiz yıl?” diyor. Ilgaz’ın kulakları kızarıyor. Bütün kampüs o gönderiyi okumuş.'],
      ['su', 'Bak, ünlüsün. Ünlüler sıra beklemez.'],
      ['ilgaz', 'Ünlü değilim. Rezilim. Arada fark var.'],
      ['su', 'Fark takipçi sayısı. O kadar.'],
      [N, 'Görevli listenin altına bir şey yazıp kordonu kaldırıyor. Su içeri süzülüyor. Ilgaz kapıda durup sana dönüyor.'],
      ['ilgaz', 'Sen girersen girerim. Girmezsen bu kaldırımda bir mektup daha yazarım.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. O gösteride sen de vardın.' }, { t: '(koluna gir)', y: 0 }, { t: 'Ne halin varsa gör.', y: -1, cevap: 'Görüyorum. Kaldırımda.' }] }],
      next: 'f5' },
    f5: { set: 'gazino', mood: 'disko', on: ['sarp', 'ilgaz', 'su', 'baris?bar_baris'], lines: [
      [N, 'Cuma gecesi, Kadıköy’de bir bodrum kulüp. Neon: “Kuzey Gecesi. Dönem Ortası.” Kuyruk köşeyi dönmüş, bütün kampüs burada.'],
      [N, 'İçerisi karanlık, sıcak, gürültülü. Disko topu duvarlara pembe ve mavi saçıyor, bas göğsünde atıyor. Herkes ya dans ediyor ya telefona bakıyor. Bazıları ikisini birden.'],
      [N, 'Sahnenin yanındaki yükseltilmiş kabinde Sarp duruyor. Lacivert ceket yok, siyah bir tişört var, kulaklığın bir tarafı kulağında. Elleri mikserin üstünde ve kalabalık onun her geçişinde bağırıyor.'],
      [N, 'Kalabalığın arasında kendine yer açmaya çalışırken tanımadığın biri gülümseyerek sana bir bardak uzatıyor. Almıyorsun, o da omuz silkip kendisi içiyor. Bu gece herkes herkese bir şey uzatıyor.'],
      [N, 'Sarp kabinden seni görüp başıyla selam veriyor, müziği değiştiriyor: Gece Yarısı Treni’nin remiksi. Kalabalık tanımıyor. Sen tanıyorsun.'],
      [N, 'Stüdyoda omzunun onun omzuna değdiği gece geliyor aklına, kitap dizlerinizin üstündeydi. Şimdi o omuz bir kabinin içinde, binlerce kişinin gözü önünde.', 'radyo_yakin'],
      [N, 'İddianızı hatırlıyorsun, finalden yetmiş, bütün dönem kahve. Sarp kabinden sana bir bardak kaldırıyor. İçinde kahve değil su var, belli ki iddiayı ciddiye almış.', 'radyo_iddia'],
      [N, 'Ilgaz barın yanında elinde bir şişe suyla duruyor. Etrafındakiler onu tanıyor, “sekiz yıl” diye fısıldayıp gülüyor, bakıyor. Ilgaz bakmıyor, suyunu içiyor. Seni görünce şişeyi indiriyor.'],
      [N, 'Sabah çimlerde, kutunun yanında ona bir şey yazdığını, bir kere, göndermediğini söylemiştin. Ilgaz bütün hafta bunu sormadı, ama şimdi ışıkların arasında gözleri soruyor.', 'mektup_itiraf'],
      [N, 'Kutudan sana bir mektup okumuştu. Bisiklet, kanayan diz. Ilgaz o sabahtan beri sana biraz daha yakın, biraz daha korkmuş.', 'mektup_oku'],
      [N, 'Su dans pistinin ortasında telefonunu havaya kaldırıp kendini çekiyor, sonra indirip yalnızca dans ediyor, gözleri kapalı. İlk kez kimseye göstermeden.'],
      [N, 'Tuvaletlerin önündeki kuyrukta iki kız Fısıltı Kutusu’nu konuşuyor. “İki gündür yazmıyor, sıkıldım” diyor biri, öbürü gülüyor, “Bağımlı olduk ya.” Biri seni tanıyıp susuyor, sonra fısıldıyor: “214.”'],
      [N, 'Işık üstüne düşüyor: pembe, mavi, pembe. Gülay Hoca’nın asistanı kravatını kafasına bağlamış dans ediyor. Bütün kampüs bir bodruma sığmış.'],
      ], next: 'g6ara' },

    // Mini oyun (ara): pistte Su’nun bileziği düştü.
    g6ara: { set: 'gazino', mood: 'disko', lines: [
      [N, 'Şarkı değişirken Su bileğini yokluyor. Boş. Ezik altın bilezik yok. Su fark ediyor, kimseye bir şey demiyor, dans etmeye devam ediyor.'],
      [N, 'Herkes ekranına bakarken sen yere bakıyorsun.']],
      ipucu: 'Pistte düşen bir şey ayaklarla bir masanın dibine sürüklenir. Bir kart ise hep bir örtünün kenarında unutulur.',
      oyun: { tur: 'ara', soru: 'Şarkı bitmeden Su’nun bileziğini bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'ayak', ad: 'Masanın ayağı', t: 'Masanın ayağının dibinde ezik altın bilezik. Biri basmış, biraz daha ezilmiş.' },
          { yer: 'ortu', ad: 'Masa örtüsü', t: 'Örtünün kenarında Su’nun ulaşım kartı. Arkasında kalemle: “Esenyurt, aylık.” Bileziğin yanına koyuyorsun.' },
          { yer: 'mum', ad: 'Masadaki mum', bos: true, t: 'Mum söndürülmüş. Fitilin yanında biri ağzından sakız çıkarıp yapıştırmış.' },
          { yer: 'sandalye', ad: 'Sandalye', bos: true, t: 'Sandalyede bir ceket. Cebinden bir istatistik formülü çıkıyor. Kimin olduğunu tahmin ediyorsun.' },
          { yer: 'duvar', ad: 'Kadife duvar', bos: true, t: 'Kadife duvara biri “herkez buradaydı” yazmış. Sonra “herkes” diye düzeltmiş.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede bir parti bileti, ezilmiş. Üstünde bir ayakkabı izi, iki numara büyük.' }],
        sonucMetni: { tamam: 'Bilezik avucunda, kart cebinde. Su gözlerini açıyor, seni görüyor.', eksik: 'Şarkı bitiyor. Işıklar maviye dönüyor. Bilezik hâlâ bir yerde.' } },
      choices: [
        { t: 'Su’nun bileziğini buldun.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_bilezik', adim: 'o6_gece.bilezik' },
        { t: 'Bilezik bulunamadı.', to: 'g6ara_kotu', set: 'g6_bilezik_yok' }] },

    g6ara_iyi: { set: 'gazino', mood: 'disko', on: ['su'], lines: [
      [N, 'Bileziği ve kartı Su’nun avucuna bırakıyorsun. Su karta bakıyor, sonra sana. Kartı hemen cebine sokuyor.'],
      ['su', 'Teyzemin bileziği. Bunu kaybetseydim eve dönemezdim. İki otobüs, bir metrobüs.']],
      next: 'f5b' },

    g6ara_kotu: { set: 'gazino', mood: 'disko', on: ['su'], lines: [
      [N, 'Su pistin ortasında durup bileğine bakıyor. Sonra yine dans ediyor, gözleri kapalı, bileği boş.'],
      ['su', 'Önemli değil. Gerçekten. Çok kritik değil.']],
      next: 'f5b' },

    f5b: { set: 'gazino', mood: 'disko', on: ['sarp', 'ilgaz', 'su', 'baris?bar_baris'], lines: [
      [N, 'Su sana pistin öbür ucundan bir an bakıyor. Sabahki söz ikinizin arasında, müziğin altında.', 'g6_su_sir'],
      [N, 'Su seni görünce başını çeviriyor. Sabahki “bakarız” hâlâ aranızda.', 'g6_su_soguk'],
      [N, 'Barın en ucunda sarı bir şey. Bere değil, o kantinde kaldı. Sarı kapüşonlu. Barış. Önünde kola, elinde telefon, yüzü ekranın ışığında.'],
      [N, 'Kimse onu fark etmemiş, Ilgaz bile. Barış omuzlarını çökertmiş, bir şey okuyor ya da yazıyor. Parmakları duruyor, başlıyor, yine duruyor.'],
      [N, 'Müzik bir an yavaşlıyor ve Sarp mikrofona eğiliyor: “Bu şarkı makinistler için.” Kalabalık anlamıyor ama yine de alkışlıyor. Ne yapacaksın?']],
      ipucu: 'Gece kimin yanında geçecek? Sarp şarkısını sana çaldı, Ilgaz seni bekliyor, Barış ise kimsenin görmediği bir köşede.',
      choices: [
        { t: 'Kabine doğru yürü. Sarp elini uzatırsa tut.', to: 'f6', set: 'dans_sarp', guven: { sarp: +1, ilgaz: -1 } },
        { t: 'Ilgaz’ın elinden su şişesini al, onu pistin ortasına çek.', to: 'f6', set: 'dans_ilgaz', guven: { ilgaz: +1, sarp: -1 } },
        { t: 'Barın en ucuna git. Barış’ın yanındaki tabureye otur. Hiçbir şey söyleme.', to: 'f6', set: 'bar_baris', guven: { baris: +1 }, adim: 'o6_gece.baris' }] },

    f6: { set: 'gazino', mood: 'disko', on: ['sarp', 'baris?bar_baris', 'ilgaz?dans_ilgaz'], lines: [
      [N, 'Kabine çıkıyorsun. Sarp elini uzatıp seni içeri çekiyor. Aşağıda ışıklar yüzlerde dalga dalga. Kulağına eğiliyor: “Buradan herkes aynı görünüyor. Herkes bir şeyi unutmak için burada.”', 'dans_sarp'],
      [N, 'Ilgaz önce şaşırıyor, sonra gülüyor. İkiniz de dans etmeyi bilmiyorsunuz, kollar çarpışıyor, tıpkı sekizinci sınıf gösterisi. Biri “Sekiz yıl!” diye bağırıyor. Ilgaz bu sefer dönüp gülerek “Evet. Sekiz” diyor.', 'dans_ilgaz'],
      [N, 'Barış’ın yanındaki tabureye oturuyorsun. Başını çevirmiyor. Bir süre öyle. Sonra kolasını sana itiyor. Bir yudum alıyorsun. “Sağ ol” diyor. Neye, bilmiyorsun.', 'bar_baris'],
      [N, 'Saat 23:40. Kulübün arkasındaki dev ekranda partiye gelenlerin etiketlediği fotoğraflar otomatik olarak akıyor. Herkesin yüzü bir saniyeliğine ekrana geliyor, sonra sıradakine yer açıyor.'],
      [N, 'Su nefes nefese yanına gelip müziğin üstünden kulağına bağırıyor: “Barış’ı gördün mü? Kapıda gördüm sandım.” Başını sallıyorsun ya da sallamıyorsun. Su zaten cevabı beklemeden kalabalığa dönüyor.'],
      [N, 'Ilgaz barın kenarından sana bakıyor. Bir elinde su şişesi, öbürü cebinde, cebinde de hâlâ o kâğıt. Kulübün gürültüsünün içinde o cep çok sessiz görünüyor.'],
      [N, 'Ve ekran kararıyor. Kalabalıktan bir ıslık yükseliyor, sonra tanıdık bir yazı tipiyle beyaz harfler beliriyor. Biri kulübün akışına bir etiketle sızmış ve Fısıltı Kutusu’nun gönderisi düşüyor.'],
      [N, 'Bütün telefonlar aynı anda titriyor. İlk kez 03:17 değil. İlk kez canlı.'],
      [N, 'Fotoğraf yarım saat önce, bu kulüpte çekilmiş: kabinde gülen Sarp. Altında: “Kampüsün sesi bu gece burada. Ama finalde yine elli beş. Dördüncü kez İstatistik. Mezun olamayan yıldız. Herkez dans etsin, sesinin tadını çıkarsın. Şubatta yok.”'],
      [N, 'Bir saniye içinde fotoğrafın altına yüzlerce kalp ve yüzlerce gülen surat yağıyor. Kulübün içi bir an telefon ekranlarının mavisiyle, disko topundan daha parlak bir ışıkla aydınlanıyor.'],
      [N, 'Kalabalığın bir kısmı gülüyor, bir kısmı kime olduğu belirsiz bir “Yuh” çekiyor. Biri ıslık çalıyor, biri telefonunu kabine doğru kaldırıyor, sonra bir başkası, sonra yüz kişi.'],
      [N, 'Sarp ekrana bakıyor, elleri mikserin üstünde donmuş. Müzik bir döngüye girmiş, aynı dört vuruş, aynı dört vuruş. Sarp’ın yüzünde hiçbir şey yok, tam bir radyo sessizliği.'],
      [N, 'Sonra kulaklığı çıkarıp masaya bırakıyor ve kabinin merdiveninden iniyor. Kalabalık açılıyor, kimse ona dokunmuyor. Kapıya yürüyor ve arkasında döngü devam ediyor, aynı dört vuruş.'],
      [N, 'Su pistin ortasında donmuş, telefon elinde ama kaldırmıyor. Kalabalıkta seni buluyor. Bu sefer bakışını kaçırmıyor. Çok hafif başını sallıyor: ben değilim.'],
      [N, 'Fotoğrafa bakıyorsun. Kabinin arkasında duvara monte bir ayna var. Sağ üst köşede, aynanın içinde bulanık bir yansıma: fotoğrafı çeken. Yüzü yok, ama telefonu var.'],
      [N, 'Barış’ın yanındaydın, telefonu elindeydi, ekranın ışığı yüzündeydi. Gönderi düştüğünde herkesin telefonu titredi, onunki titremedi.', 'bar_baris'],
      [N, 'Barış barın ucundaki taburede artık yok. Kola bardağı yarım kalmış, tabure hâlâ yavaşça dönüyor.'],
      [N, 'Ilgaz yanında, önce telefonuna, sonra kapıya bakıyor. “Bu Barış’ın yazımı. Herkez” diyor ve sesi çok düz.', 'dans_ilgaz'],
      [N, 'Kulübün kapısı aralık, dışarıda bir sokak lambası yanıyor. Sarp’ın siyah tişörtü bir an kapının aralığında görünüp kayboluyor. Ne yapacaksın?']],
      ipucu: 'Fotoğrafta bir iz var, kapıdan biri çıkıyor, mikrofon sahipsiz. Hangisine yöneldiğin, bu gecenin sende neyi bırakacağını belirler.',
      choices: [
        { t: 'Fotoğrafı büyüt. Aynanın içindeki yansımayı, telefonun rengini incele.', to: 'f7', set: 'foto_incele', delil: 'sari_kilif', toast: 'Defterine yeni bir şey eklendi.' },
        { t: 'Kapıya koş. Sarp’ın peşinden.', to: 'f7', set: 'sarp_pesinden', guven: { sarp: +1 } },
        { t: 'Kabine çık, mikrofonu al, döngüyü durdur: “Bu hesap bir korkak.”', to: 'f7', set: 'mikrofon', guven: { sarp: +1, baris: -1 } }] },

    f7: { set: 'sokak', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Fotoğrafı sonuna kadar büyütüyorsun: ayna, bir el, bir telefon, kılıfı. Bulanık ama belli: okul otobüsü sarısı, köşesinde siyah bir çizgi, kırık. Sarı, köşesi kırık bir kılıf. Kantinde masada dönüp duruyordu.', 'foto_incele'],
      [N, 'Ekran görüntüsünü alıp kaydediyorsun. Elinde artık bir yansıma ve bir renk var. Sonra kapıya koşuyorsun.', 'foto_incele'],
      [N, 'Kalabalığın arasından kapıya koşuyorsun. Biri omzunu itiyor, biri içkisini döküyor. Kapı, soğuk hava, merdivenler ve sokak.', 'sarp_pesinden'],
      [N, 'Kabine çıkıp müziği kesiyorsun. Kalabalık sana dönüyor. Sesin hoparlörde kocaman: “Bu hesap bir korkak. Kimsenin yüzüne bakmadan yazıyor. Sarp’ın notu kimseyi ilgilendirmez.” Sessizlik. Biri alkışlıyor, biri daha. Sen kapıya koşuyorsun.', 'mikrofon'],
      [N, 'Merdivenleri çıkarken arkandan biri adını söylüyor ama dönüp bakmıyorsun. Kapıdaki görevli damga diye elini uzatıp seni durdurmak istiyor. Elindeki damga ıslanmış, okunmuyor ve görevli vazgeçiyor.'],
      [N, 'İçerinin sıcağından sonra dışarının soğuğu bir tokat gibi çarpıyor, nefesin buğulanıyor. Sokağın iki ucuna bakıyorsun. Sağda bir dönerci, solda karanlık.'],
      [N, 'Kadıköy’ün bu arka sokağında asfalt ıslak, dükkânlar kapalı, yalnızca dönerci hâlâ açık. Kaldırımın kenarında, bir elektrik direğinin dibinde ceketsiz, siyah tişörtlü biri soğukta oturuyor.'],
      [N, 'Kulübün kapısından hâlâ aynı döngü sızıyor, aynı dört vuruş. Birileri onu durdurmayı unutmuş ya da durdurmak istememiş. Kaldırımda o dört vuruş bir kalp atışı gibi duyuluyor.'],
      [N, 'Sarp dizlerini yukarı çekmiş, kollarını dizlerine dayamış oturuyor, tıpkı Ilgaz’ın çimlerdeki oturuşu gibi. Ama elinde kutu yok, elleri boş. Telefonu yanında, ekranı aşağı.'],
      [N, 'Yanına, soğuk ve ıslak kaldırıma oturuyorsun. Sarp kıpırdamıyor. Dönercinin radyosundan bambaşka bir kanaldan bir şarkı geliyor. Radyo Kuzey değil.'],
      ['sarp', 'Dört yıl. Dört yıl bu kampüsün en sevilen sesi oldum. Bir cümle. Bir cümleyle bitti. Hepsi bir cümleymiş.'],
      [N, 'Sesi radyo sesi değil. Kısık, çatlak, burnunu çekiyor. Yüzüne bakmıyorsun, o da bunu istemiyor gibi.'],
      ['sarp', 'Bunu kim bilebilir biliyor musun? Ekin. Bir de öğrenci işlerinden iki kişi. Bir de babam. Bir de... sen. Sana kafede söyledim.'],
      [N, 'Kafede söylenen kafede kalır demiştin. Sarp şimdi sana bakıyor. Gözlerinde bir soru var, ama sormamaya çalışıyor.', 'sarp_sir'],
      [N, 'Ama bunu kim yazdı? Fotoğraf bu gece bu kulüpte çekildi ve herkes buradaydı. Sırrı bilenler ise birkaç kişi. Ekin burada değildi, sen buradaydın.'],
      [N, 'Telefonundaki ekran görüntüsünde ayna ve köşesi kırık sarı bir kılıf duruyor. Bunu Sarp’a gösterebilir, bir isim söyleyebilirsin.', 'foto_incele'],
      [N, 'Mikrofonda söylediklerini ve kalabalığın alkışını Sarp kapıdan çıkarken duymuş. Başını hafifçe sana çeviriyor: “Korkak. İyi kelime.”', 'mikrofon'],
      [N, 'Dönerci iki çay getirip tek kelime etmeden kaldırıma, aranıza bırakıyor. Sarp bardağa bakıyor: “Bu şehir bazen böyle yapıyor. Tam her şey bittiğinde bir çay.”'],
      ['sarp', 'Babam yarın arayacak. Biri ona da yollamıştır bunu. Herkes herkese yollar. Babam “Ben demiştim” demeyecek. Daha kötüsünü yapacak. Hiçbir şey demeyecek.'],
      ['sarp', 'Biliyor musun, ilk program gecemde kimse dinlemiyordu. Sıfır dinleyici. Bir saat konuştum. Sonra telefon çaldı. Bir istek. Gece Yarısı Treni. Neden diye sordum. “Çünkü sen kimse dinlemezken konuşuyorsun” dedi. Ekin’di.'],
      [N, 'Elini kaldırıp yüzünü hızlıca siliyor, sonra dizine geri koyuyor. Tırnakları kemirilmiş, biri kanamış.'],
      [N, 'Kulüpten çıkan bir grup geçiyor, biri Sarp’ı tanıyıp bağırıyor: “Abi, elli beş!” Arkadaşları susturuyor. Ama söylendi bir kere. Ne yapacaksın?']],
      ipucu: 'Sarp’ın en kötü gecesi. Ona yanında olduğunu göstermek, ona bir şey hatırlatmak ya da onu yalnız bırakmak. Bu gecenin onda nasıl bir iz bırakacağını belirler.',
      choices: [
        { t: 'Ceketini çıkar, omuzlarına koy: “Finale altı hafta var. Elli beş bir sayı. Sen bir sayı değilsin.”', to: 'f8', set: 'sarp_teselli', guven: { sarp: +1 }, adim: 'o6_yan.sarp' },
        { t: '“Kitabının son sayfasında Ekin’in bir notu var. ‘Geçeceksin. Ben söylüyorum.’ Hatırla.”', to: 'f8', set: 'sarp_not', guven: { sarp: +1, ekin: +1 }, adim: 'o6_yan.sarp' },
        { t: '“Bu gece yalnız kalmak istersin belki. Yarın ararım.” Kalk.', to: 'f8', set: 'sarp_yalniz', guven: { sarp: -1 } }] },

    f8: { set: 'sokak', mood: 'gece', on: ['baris'], sure: 10, lines: [
      [N, 'Ceketini çıkarıp omuzlarına koyuyorsun. Sarp yakasını iki eliyle tutup “Bir sayı değilim” diye tekrarlıyor, ezberler gibi. Sonra başını bir, iki saniye omzuna dayayıp kaldırıyor: “Altı hafta. Tamam.”', 'sarp_teselli'],
      [N, 'Sarp sana dönüyor. “Biliyorum. O sayfayı hiç açmıyorum. Açarsam geçmek zorundayım” diyor ve ağlarken gülünür gibi gülüyor. “Yarın açacağım. Belki.” Belki’nin altını iki kez çizer gibi söylüyor.', 'sarp_not'],
      [N, 'Kalkıyorsun. Sarp “Haklısın” diye başını sallıyor. Köşede dönüp bakıyorsun: hâlâ kaldırımda, dönercinin ışığında, yalnız. Birini arıyor. Ulaşamıyor.', 'sarp_yalniz'],
      [N, 'Gece yarısını yirmi geçe Kadıköy’ün otobüs durağındaki kalabalık dağılmış. Durağın camlı bölmesinde tek bir kişi oturuyor. Sarı kapüşonlu, başı öne eğik.'],
      [N, 'Barış, elinde köşesi kırık sarı kılıflı telefonu, yüzünde ekranın ışığı. Sessizce, omuzları sarsılarak ağlıyor. Ekrana bir şey yazıyor, siliyor, yeniden yazıyor.'],
      [N, 'Seni fark etmiyor. Durağın camında kendi yansıması var ve yansımada da bir telefon, sarı bir kılıf, kırık bir köşe. Kulübün aynasındaki yansımanın aynısı.'],
      [N, 'Aynanın içindeki o küçük, bulanık, sarı yansıma telefonunda duruyor. Şimdi gerçeği önünde, bir otobüs durağında ağlıyor.', 'foto_incele'],
      [N, 'Kantinde bu çocuktan telefonunu istemiştin ve “Benim annem var içinde” demişti. Şimdi o telefona bakıp ağlıyor.', 'telefon_iste'],
      [N, 'Ona pilav soğuyor, kimse kızgın değil diye yazmıştın. İkinci tik maviye dönmüş ve bir otobüs camı fotoğrafı gelmişti. Bu durak, bu cam.', 'baris_mesaj'],
      [N, 'Durağın reklam panosunda bir burs başvurusu ilanı asılı, “Geleceğine yatırım yap”, gülümseyen bir öğrenci ve bir mezuniyet kepi. Barış’ın başı tam o kepin altında duruyor, panonun ışığı titriyor.'],
      [N, 'Barış telefonu kulağına götürüyor. Sesli mesaj dinliyor, gözleri kapalı. Uzak bir kadın sesi sızıyor: “Oğlum, yemek yedin mi?” Sonra bir kahkaha. Barış mesajı bir daha dinliyor.'],
      [N, 'Yaklaşan bir otobüsün farları durağı aydınlatıyor. Barış başını kaldırıp numarasına bakıyor. Onunki değil, başını yeniden indiriyor.'],
      [N, 'Ekrana ne yazdığını göremiyorsun, ama bir an bir uygulamanın simgesi seçiliyor: siyah bir kare, profil fotoğrafı siyah olan bir hesap.'],
      [N, 'Telefonunu yarı yarıya kaldırıyorsun. Bir fotoğraf, bir kanıt. Ya da yalnızca birinin en kötü anının fotoğrafı, tam da bu hesabın yaptığı şey. Ne yapacaksın?']],
      ipucu: 'Bir arkadaş bir durakta ağlıyor. Bir kanıt önünde duruyor. Yaklaşmak, kayda almak ya da gitmesine izin vermek. Barış’la sonraki konuşmanızın hangi tonda geçeceğini belirler.',
      choices: [
        { t: 'Durağa gir, yanına otur: “Benim otobüsüm de gelmedi.”', to: 'f9', set: 'baris_durak', guven: { baris: +1 }, adim: 'o6_gece.baris' },
        { t: 'Bir fotoğraf çek. Ağlayan Barış, sarı kılıf, ekrandaki siyah kare.', to: 'f9', set: 'baris_foto', guven: { baris: -1 } },
        { t: 'Hiçbir şey yapma. Bir sonraki otobüs onunki olsun. Bin, git.', to: 'f9', set: 'baris_git', varsayilan: true }] },

    f9: { tel: { ad: 'Bilinmeyen numara', tur: 'dm' }, set: 'oda', mood: 'gece', on: [], son: true, lines: [
      [N, 'Durağa girip yanına oturuyorsun. Barış irkiliyor, telefonu ters çevirip kucağına bastırıyor. “Benimki de gelmedi. Hiç gelmeyecek galiba.” Otobüsü geliyor, binmiyor. Bir sonrakini konuşmadan beraber bekliyorsunuz.', 'baris_durak'],
      [N, 'Barış otobüse binerken sana dönüyor. “Sen iyisin. Sen çok iyisin. Bu yüzden...” Duruyor, kapı kapanıyor, elini cama koyuyor ve otobüs gidiyor.', 'baris_durak'],
      [N, 'Fotoğrafı çekiyorsun. Flaş kapalı, ses açık. Barış seni ve telefonu görüyor, yüzünde bir şey kırılıyor. Kalkıp karanlığa yürüyor. Fotoğraf telefonunda. Kanıt mı, başka bir şey mi.', 'baris_foto'],
      [N, 'Bir otobüs geliyor ve Barış seni görmeden biniyor. Camda bir an sarı bir kapüşon, sonra karanlık. Durak boş kalıyor, bankın üstünde bir kola kutusu.', 'baris_git'],
      [N, 'Yurda dönen son otobüs neredeyse boş. Köprüde şehir aşağıda ışık ışık. Cebinde iki zarf.'],
      [N, 'Saat 02:50’de yurttasın. Yangın merdiveninin bozuk kapısı bu sefer de alarm çalmıyor, karanlık koridorda sensörlü lambalar adımlarınla yanıp sönüyor.'],
      [N, '214’te ışığı yakmadan yatağına oturuyorsun. Cebinde “214” ve “Babama”, iki zarf. Kenarları hâlâ biraz unlu.'],
      [N, 'Ceketin üstünde değil, Sarp’ın omuzlarında kaldı. Bir kaldırımda, bir dönercinin ışığında. Sabah geri getirir mi bilmiyorsun, biraz da getirmesin istiyorsun.', 'sarp_teselli'],
      [N, 'Haydar Bey’i pansiyonun kapısına kadar yürütmüştün. Benim de bir mektubum vardı demişti, kafasında, her gün biraz değişen.', 'haydar_yurudu'],
      [N, 'Defterin fotoğrafları, Kırk Bir Hafta klasörü telefonunda duruyor. Belki Barış’ın fotoğrafı da, aynı galeride.', 'defter_foto'],
      [N, 'Pervazdaki Profesör’ün toprağı kuru. Bir bardak su, fazla değil, ve su toprağın içinde kayboluyor.'],
      [N, 'Üçe doğru Ilgaz: “Eve geldim. Barış’ın yatağı boş. Yastığında not var: Özür dilerim kanka. Her şey için. Ama asıl şey için değil, o daha büyük. Ne demek bu?” Cevap vermiyorsun. Bilmiyorsun. Ya da biliyorsun.'],
      [N, 'Saat 03:17 ve ekran yanmıyor. Fısıltı Kutusu bu gece canlı yazdı, 03:17’ye ihtiyacı kalmadı. Ya da biri bu gece o alarmı kapattı.'],
      [N, 'Pencerenin dışında bahçe karanlık ve banktaki kedi bu gece orada, kıvrılmış uyuyor, ya da uyuyor gibi yapıyor. Birinci madde.'],
      [N, 'Saat 03:40’ta telefonun bir kez, kısa titriyor. Bilinmeyen bir numaradan bir mesaj.'],
      [N, '“Profesör’ü suluyor musun?”'],
      [N, 'Telefonu iki elinle tutuyorsun. Ekin. Bir hafta, iki hafta, kapalı bir numara, bir zarf, bir defter ve şimdi ekranında kendi kelimeleriyle bir soru.'],
      [N, 'Nefesini tutarak ekrana bakıyorsun. Numaranın profil fotoğrafı yok, son görülmesi gizli. Bir mesaj daha düşüyor.'],
      [N, 'Su gece yarısı yazmış: “Bilezik teyzemindi. Sağ ol. Kimseye söyleme bunu da.”', 'g6_bilezik'],
      [N, 'Su gece yarısı yazmış: “Bileziğimi kaybettim. Teyzemin.” Başka bir şey yazmamış.', 'g6_bilezik_yok'],
      [N, '“Usta zarfı verdi dedi. Babamın elinde değil, senin elinde olduğunu da söyledi. Teşekkür ederim. Kimseye söyleme. Yarın sabah altıda. Kadıköy iskelesi. İlk vapur. Yalnız gel. E.”'],
      [N, 'Ekran kararıyor ve bir daha yanmıyor. Numara çevrimiçi değil, yazmıyor, gitmiş.'],
      [N, 'Saat 03:42. Altıya iki saat on sekiz dakika: yangın merdiveni, taksi, köprü, Kadıköy, ilk vapur. Ve belki, Ekin’in kendisi.']],
      gelecek: 'Sabah altıda Kadıköy iskelesinde, ilk vapurda, Ekin. Yalnız gelecek misin? Ve Ekin sana neyi anlatmaya hazır?' }
  }
};
