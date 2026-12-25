import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 5: "Fare Kimin?"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: sokak (arka avlu, gece), kafe (dükkân; denetim), sokak (dükkân önü, akşam).
// KARAKTERLER: kerem, riza, sevgul, tuncay, hikmet, emre, melis.
// Okunan önceki bayraklar: kerem_gec / kerem_dinle / kerem_sor, riza_anlat / riza_sor / riza_sakla, makine_tuncay / makine_tava,
//   melis_git, teklif_rakam, yorum_incele, emre_yok.
// Bu bölümün bayrakları:
//   gece_bekle / gece_iceri / gece_kerem          gece ikide arka avluda (iceri ve kerem: delil fare)
//   fare_birak / fare_goster / fare_tuzak         kutudaki fareyle ne yaptın
//   denetim_anlat / denetim_sus                   denetimde
//   hikmet_pazarlik / hikmet_red / hikmet_yuz     Hikmet Bey'in telefonu (yuz: delil anahtar)

export const cast = {};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev d5_fare, yan d5_yan. e2 süreli karar (varsayılan denetim_sus).
  //   e0b (doğrudan) ve e0c -> g5sohbet (sohbet): gece üçte Emre yazıyor, yayın açılsın mı ->
  //     g5_emre_kamerasiz / g5_emre_canli (e2’de anılır) -> e1
  //   e1c -> g5kavga: sabah yedi buçukta Tuncay fareye talip (Emre, Sevgül Teyze) -> g5ara (ara): Sevgül’ün gördüğü beyaz-turuncu ayakkabının izi;
  //     taburenin dibinde bağcık, rafta kartsız turuncu yaka ipi -> g5_bagcik / g5_iz_yok (e3’te anılır) -> e1d
  start: 'g5soguk',
  onceki: [
    ['TostLab bir buçuk milyon teklif etti. Slaytta Rıza Dayı’nın yüzü bir tost paketinin üstündeydi.'],
    ['Teklifin rakamını sordun: yüzde yirmi peşin, kira sözleşmesi onların.', 'teklif_rakam'],
    ['Rıza Dayı’ya her şeyi anlattın. “Bıyığımı mı çizmişler?” dedi.', 'riza_anlat'],
    ['Kerem gece dükkânın önünden geçeceğini söyledi.', 'kerem_gec'],
    ['Tezgâhın altında turuncu bir fare kapanı buldun.', 'g4_tuzak'],
    ['Belediyeye fotoğraflı bir fare ihbarı geldi. Sabah dokuzda denetim.']],
  gorevler: [
    { id: 'd5_fare', ad: 'Fare kimin?', alt: 'Gece ikide arka avluda biri, sabah dokuzda denetim. Kırk yılda bu dükkânda fare görülmedi.',
      adimlar: [{ id: 'tanik', ad: 'Gece arka avluyu gözetle' }, { id: 'sakla', ad: 'Fareyi ve fişi delil olarak sakla' }, { id: 'iz', ad: 'Kapüşonlunun izini bul' }, { id: 'anlat', ad: 'Denetimde her şeyi anlat' }, { id: 'hikmet', ad: 'Hikmet Bey’e anahtarı sor' }], gerek: 3,
      odul: { set: 'd5_fare', guven: { mahalle: +1 }, not: 'Sevgül Teyze tezgâha bir kâğıt yapıştırdı: “Bu dükkânda fare yoktur. Olsa ben bilirdim.”' } },
    { id: 'd5_yan', ad: 'Rıza Dayı’nın kalbi', yan: true, alt: 'Doktor “stres yok” dedi. Bu dükkânda stres kaşardan bol.',
      adimlar: [{ id: 'emre', ad: 'Denetimde kamerayı kapat' }, { id: 'riza', ad: 'Rıza Dayı’ya doğruyu söyle' }], gerek: 1,
      odul: { not: 'Rıza Dayı taburesinin altına bir yastık koyacak. Kırk yılın ilk yastığı.' } }],
  nodes: {
    g5soguk: { set: 'kafe', soguk: true, lines: [
      [N, 'Sabah dokuz. Bir denetçi fenerini tezgâhın altına tutuyor. Uzun uzun.'],
      [N, 'Bir zabıta tutanağın başında, kalemi havada. Bir dede taburesinde, bastonu iki elinde.'],
      [N, 'Bir teyze bastonunu sallıyor: “Kırk yıl! Kırk yıl bu dükkânda fare görülmedi!”'],
      [N, 'Bu fenerden önce gece ikide bir arka avluda bir motor sesi olacak.']],
      next: 'e0' },

    e0: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 5 · Fare Kimin?', on: [], lines: [
      [N, 'Gece ikiyi kırk geçiyor. Feriköy’ün arka sokağı. Sokak lambalarının yarısı yanmıyor. Bir çöp konteyneri, bir kedi, bir de dükkânın arka avlusunun demir kapısı.'],
      [N, 'Siyah araba yok. Gitmiş. Ama sokağın köşesinde, bir apartmanın gölgesinde, bir motor sesi var. Düşük, sabırlı. Biri bekliyor.'],
      [N, 'Avlu kapısı kapalı. Kilitli. Avlunun içinde dükkânın arka kapısı. Gaz vanası, çöp kovaları, kırk yıllık bir bisiklet. Rıza Dayı’nın bisikleti. Seksen dörtte ekmekleri onunla taşırdı.'],
      [N, 'Kerem gelmiş. Nöbeti bitmiş, sivil kıyafetle. Kot, tişört, ceket. İlk defa üniformasız görüyorsun onu. Daha genç. Avlu kapısının önünde, elleri cebinde, bekliyor. “Plakayı sorgulattım” diyor fısıltıyla. “Bir şirket aracı. Adını söyleyemem.”', 'kerem_gec'],
      [N, 'Anahtarın cebinde. Avlu kapısını açıp içeri girebilirsin. Ya da karşı apartmanın gölgesine saklanıp beklersin. Köşedeki motor sesi hâlâ çalışıyor. Biri gelecekse, yakında gelecek.']],
      ipucu: 'Gece yarısı bir avlu. İçeri girersen bir şey bulursun, beklersen birini görürsün. İkisini birden yapmak zor.',
      choices: [
        { t: 'Karşı apartmanın gölgesine saklan. Bekle. Telefonun kamerası hazır.', to: 'e0b', set: 'gece_bekle', adim: 'd5_fare.tanik' },
        { t: 'Avlu kapısını aç, içeri gir, arka kapıyı kontrol et.', to: 'e0b', set: 'gece_iceri', delil: 'fare' },
        { t: '“Kerem, birlikte girelim. Bir zabıta tanık olsun.”', to: 'e0b', set: 'gece_kerem', delil: 'fare', if: 'kerem_gec', guven: { kerem: +1 }, adim: 'd5_fare.tanik' }] },

    e0b: { set: 'sokak', mood: 'gece', on: ['kerem'], lines: [
      [N, 'Karşı apartmanın gölgesine saklanıyorsun. Bir kapı girişinin içine. Bekliyorsun. On dakika. Yirmi. Saat üçü on geçe köşedeki motor susuyor. Ayak sesleri. Spor ayakkabı, yeni, gıcırdayan.', 'gece_bekle'],
      [N, 'Kapüşonlu biri. Elinde bir ayakkabı kutusu. Avlu kapısının önünde duruyor, etrafına bakıyor. Cebinden bir anahtar çıkarıyor. Avlu kapısını açıyor. Kilit kırılmıyor, zorlanmıyor. Anahtarla.', 'gece_bekle'],
      [N, 'Telefonla çekiyorsun. Karanlık, bulanık. Ama kapüşonun altından bir an bir yüz: genç, saçları yanlardan kazınmış. Bir saniye. Ve ayakkabılar: beyaz, turuncu şeritli, yepyeni.', 'gece_bekle'],
      [N, 'Kapüşonlu avluya giriyor. Arka kapıyı da açıyor. Anahtarla. İki dakika içeride kalıyor. Çıkıyor. Elleri boş. Kutu içeride. Avlu kapısını kilitliyor, köşeye yürüyor. Motor çalışıyor, araba gidiyor.', 'gece_bekle'],
      [N, 'Avlu kapısını açıyorsun. Gaz vanası, çöp kovaları, Rıza Dayı’nın bisikleti. Arka kapı kilitli. Açıyorsun. Dükkânın içi karanlık. Telefonunun feneri. Tezgâhın arkası, buzdolabı, raflar.', 'gece_iceri'],
      [N, 'Tezgâhın altında bir şey. Bir ayakkabı kutusu. Beyaz, spor ayakkabı markalı. Kapağında delikler, bıçakla açılmış. Kutunun içinden bir tıkırtı. Bir kıpırtı. Bir cıyaklama.', 'gece_iceri'],
      [N, 'Kapağı açıyorsun. İçinde bir fare. Beyaz, kırmızı gözlü, titreyen. Bir laboratuvar faresi gibi. Bir pet shop faresi. Bir yılanın yemi. Kutunun dibinde talaş. Bir de bir peynir parçası.', 'gece_iceri'],
      [N, 'Avlunun çöp kovasında, en üstte, buruşuk bir kâğıt. Bir fiş. Açıyorsun. “PetDünya Bomonti. Yem fare, canlı, 1 adet. 45 TL. Kredi kartı.” Dün akşam, saat yedi.', 'gece_iceri'],
      [N, 'Kerem’le avluya giriyorsunuz. Kerem fenerini yakıyor. Profesyonel. Bir zabıta bir avluyu nasıl tarar, bunu biliyor. Gaz vanasına bakıyor, çöp kovalarına, arka kapının kilidine. “Kırılmamış” diyor. “Anahtarla açılmış. Kilidin içinde taze çizik yok.”', 'gece_kerem'],
      [N, 'İçeride Kerem tezgâhın altını buluyor. Bir ayakkabı kutusu, delikli. İçinde beyaz bir fare. Kerem kutuya bakıyor, sonra sana. “Bu bir sokak faresi değil” diyor. “Bu bir pet shop faresi. Sokak faresi gri olur, böyle kırmızı gözlü olmaz.”', 'gece_kerem'],
      [N, 'Avlunun çöp kovasından Kerem bir fiş çıkarıyor. Eldivenle. “PetDünya Bomonti. Yem fare, canlı, 1 adet.” Dün akşam yedi. Kerem fişi bir poşete koyuyor. “Bu bir delil” diyor. “Resmi değil. Ama bir delil.”', 'gece_kerem'],
      [N, 'Fare kutuda titriyor. Kırmızı gözleri feneri yansıtıyor. Sabah dokuzda denetim. Bu kutu tezgâhın altında olsaydı, bir tarım müdürlüğü memuru bulacaktı. Ve dükkân kapanacaktı.'],
      [N, 'Şimdi kutu senin elinde. Bir hayat, bir tuzak, bir delil. Ne yapacaksın?']],
      route: [['gece_bekle', 'e0c'], ['', 'g5sohbet']] },

    e0c: { set: 'kafe', mood: 'gece', on: [], delil: 'fare', lines: [
      [N, 'Dükkâna giriyorsun, kapüşonlunun açıp kapattığı arka kapıdan. Telefonunun feneri. Tezgâhın altında bir ayakkabı kutusu. Beyaz, turuncu şeritli bir marka. Kapüşonlunun ayakkabıları gibi.'],
      [N, 'Kutunun içinde bir fare. Beyaz, kırmızı gözlü. Talaş, bir peynir parçası. Bir yılan yemi. Bir pet shop faresi.'],
      [N, 'Avluya çıkıp çöp kovasına bakıyorsun. En üstte buruşuk bir fiş. “PetDünya Bomonti. Yem fare, canlı, 1 adet.” Kapüşonlu fişi bile çöpe atmış. Senin çöpüne. Aceleyle.'],
      [N, 'Telefonunda bir video, bir yüz, bir anahtar. Elinde bir kutu, bir fare, bir fiş. Sabah dokuzda denetim.']],
      next: 'g5sohbet' },

    // Mini oyun (sohbet): gece üçte Emre yazıyor.
    g5sohbet: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Saat üç. Telefonun titriyor. Emre. Emre gece üçte uyumaz, montaj yapar. Bu gece montaj da yapmıyor.']],
      ipucu: 'Emre her şeyi çeker. Ona bu sefer kamerayı kapatmasını söylemek, denetimde kimin konuşacağını da belirler.',
      oyun: { tur: 'sohbet', kim: 'emre', soru: 'Emre gece üçte yazıyor.', akis: [
        ['emre', 'abi uyudun mu'],
        ['emre', 'yarın denetim varmış. kerem abi sevgül teyzeye söylemiş. sevgül teyze bütün mahalleye'],
        { secenek: [
          { t: 'Uyumadım Emre. Bir fare buldum.', y: 1, cevap: [['emre', 'FARE MI. canlı mı. adı var mı']] },
          { t: 'Uyu Emre. Sabah yedide dükkândasın.', y: 0, cevap: [['emre', 'yedide mi. ben yedide rüya görüyorum']] },
          { t: 'Mahalleye sen mi söyledin?', y: -1, cevap: [['emre', 'ben değil. sevgül teyze. yemin. yayında da söylemedim']] }] },
        ['emre', 'yarın yayın açayım mı. denetimi canlı verelim. şeffaflık'],
        { secenek: [
          { t: 'Açma. Bu sefer kamera kapalı.', y: 1, sonuc: 'kapali', cevap: [['emre', 'tamam. halka ışığı bile getirmem. sadece gelirim']] },
          { t: 'Aç. Herkes görsün.', y: -1, sonuc: 'acik', cevap: [['emre', 'açıyorum. başlık hazır: fare kimin']] }] }],
        sonucMetni: { kapali: 'Emre bir uyuyan yüz atıyor. Sonra bir fare. Sonra bir kalp.', acik: 'Emre bir başlık görseli atıyor: “FARE KİMİN?” Kocaman, turuncu harflerle.' } },
      choices: [
        { t: 'Emre kamerayı kapalı tutacak.', to: 'g5sohbet_iyi', sonuc: 'kapali', set: 'g5_emre_kamerasiz', adim: 'd5_yan.emre' },
        { t: 'Emre denetimi canlı verecek.', to: 'g5sohbet_kotu', set: 'g5_emre_canli' }] },

    g5sohbet_iyi: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. Kutuda fare dönüyor. Bir tur, iki tur. Sonra talaşın içine gömülüyor.'],
      [N, 'Bu dükkânda bu gece iki kişi uyumuyor: sen ve bir fare.']],
      next: 'e1' },

    g5sohbet_kotu: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. Turuncu bir başlık. Bu hikâyede her şey turuncuya çalıyor.'],
      [N, 'Kutuda fare dönüyor. O da yayında olacak. Ona kimse sormadı.']],
      next: 'e1' },
    e1: { set: 'kafe', mood: 'gece', on: ['kerem'], lines: [
      [N, 'Fare kutunun içinde dönüyor. Küçük, beyaz, korkmuş. O da bir tuzağın parçası. Kimse ona sormadı.'],
      [N, 'Kerem yanında. Sana bakıyor. Bir zabıta ne derdi? Bir kanıtı korumak lazım. Ama bir zabıta da bir faresiz dükkânı denetlemek ister.', 'gece_kerem'],
      [N, 'Üç yol var. Fareyi uzak bir parka bırakırsın, kutuyu atarsın, sabah denetim temiz geçer. Kimse bir şey öğrenmez. Ya da fareyi, kutuyu, fişi saklarsın, sabah denetçilere her şeyi anlatırsın. Ya da fareyi kutusuyla tezgâhın altına geri koyarsın. Denetçiler bulsun. Ama telefonunun kamerası kayıtta olsun. Kim ihbar ettiyse, kim bekliyorsa, görsün.'],
      [N, 'Saat üç buçuk. Sabaha beş buçuk saat.']],
      ipucu: 'Bir fare bir tuzak. Onu nasıl kullandığın, sabah dokuzda kimin yüzünün kızaracağını belirler.',
      choices: [
        { t: 'Fareyi Maçka Parkı’na götür, bırak. Kutuyu at. Sabah temiz olsun.', to: 'e1b', set: 'fare_birak', guven: { kasa: +1 } },
        { t: 'Fareyi, kutuyu, fişi sakla. Sabah denetçilere her şeyi anlat.', to: 'e1b', set: 'fare_goster', guven: { kerem: +1 }, adim: 'd5_fare.sakla' },
        { t: 'Kutuyu geri koy. Tezgâhın üstüne telefonu yerleştir, kayıtta. Bekle, kim gelecek görelim.', to: 'e1b', set: 'fare_tuzak', guven: { mahalle: +1 }, adim: 'd5_fare.sakla' }] },

    e1b: { set: 'kafe', mood: 'safak', on: ['riza', 'kerem'], lines: [
      [N, 'Maçka Parkı. Sabah dört. Kutuyu bir ağacın dibine koyuyorsun, kapağı açıyorsun. Fare bir an duruyor. Sonra talaştan çıkıyor, çimenlere atlıyor, kayboluyor. Kutuyu bir çöp kutusuna atıyorsun. Fişi cebine koyuyorsun. Belki bir gün.', 'fare_birak'],
      [N, 'Kutuyu poşete koyuyorsun. Fişi bir zarfa. Fareye biraz su veriyorsun, bir kapağa. Fare içiyor. Sonra kutuyu buzdolabının üstüne koyuyorsun. Sabah dokuzda denetçiler görsün. Kimden, nereden, nasıl.', 'fare_goster'],
      [N, 'Kutuyu tezgâhın altına, bulduğun yere geri koyuyorsun. Telefonunu rafın üstüne, bir çay kutusunun arkasına yerleştiriyorsun. Kamera tezgâhın altına bakıyor. Kayıt başlıyor. Sabaha beş saat var. Pil yüzde altmış.', 'fare_tuzak'],
      [N, 'Sabah altı. Kepengi açıyorsun. Rıza Dayı taburesinde. Erken gelmiş. Gece aradığın için uyuyamamış, belli.'],
      [N, 'Rıza Dayı’ya anlatıyorsun. Fare, kutu, fiş, anahtar. Rıza Dayı dinliyor. Sonra bıyığını sıvazlıyor. “Kırk yıl” diyor. “Bu dükkânda bir fare görmedim. Bir fare. Sokakta gördüm, avluda gördüm. Ama içeride, bir kere bile.”', 'riza_anlat'],
      [N, 'Rıza Dayı’ya anlatıyorsun. Fare, kutu, fiş, anahtar. Rıza Dayı dinliyor. “Bana söylemediğin bir şey daha var gibi” diyor. “Dünkü haber gibi.” Sonra bıyığını sıvazlıyor. “Neyse. Kırk yıl bu dükkânda bir fare görmedim.”', 'riza_sakla'],
      [N, 'Rıza Dayı’ya anlatıyorsun. Fare, kutu, fiş, anahtar. Rıza Dayı dinliyor. Dün ona ne istediğini sordun. “Bu taburede oturmak” dedi. Şimdi taburesi bir fareyle tehdit ediliyor. Rıza Dayı’nın yüzü kızarıyor.', 'riza_sor'],
      [N, 'Saat sekiz. Emekliler geliyor. Kuyruk dünkünden az ama yine de var. Yeni ikinci el makine çalışıyor. Ya da Tuncay’ın ızgarası hâlâ dükkânda. Ya da tava tostlar ocakta. Kaşar eriyor.'],
      [N, 'Saat dokuz. Beyaz araba geliyor. Arkasında bir araba daha. Kapısında “İlçe Tarım ve Orman Müdürlüğü” yazıyor. İki kişi iniyor, önlüklü, ellerinde dosyalar. Önden Kerem. Bu sefer üniformalı. Yüzü ciddi.']],
      next: 'e1c' },

    e1c: { set: 'kafe', mood: 'safak', on: ['emre', 'sevgul'], lines: [
      [N, 'Sabah altı. Hiç uyumadın. Kepengi kaldırıyorsun. Dükkânı temizliyorsun. Her köşeyi. Buzdolabının arkasını, tezgâhın altını, kara tahtanın arkasını. Bir denetimden önce bir dükkân ameliyat masası gibi temizlenir.'],
      [N, 'Emre yedide geliyor. Seni görüyor. Yüzüne bakıyor. “Abi” diyor. “Sen uyumadın.” Söylüyorsun. Fare, kapüşonlu, arka kapı, Maçka Parkı. Emre ağzı açık dinliyor.'],
      ['emre', 'Fareyi parka mı bıraktın? Gece dörtte? Bunu yayınlamam lazım. Yani yayınlamam. Ama lazım.'],
      [N, 'Sevgül Teyze sekizde. Taburesine oturuyor. Sana bakıyor. Emre’ye bakıyor. Bir şey olduğunu anlıyor. Sevgül Teyze her şeyi anlar. Sonra bir şey söylüyor, kendiliğinden.'],
      ['sevgul', 'Dün gece saat on bir buçukta biri arka sokaktan geçti. Kapüşonlu. Ben balkondaydım, uyuyamadım, dizim ağrıyordu. Elinde bir kutu vardı. Ayakkabı kutusu gibi. Delikli.'],
      ['sevgul', 'Ben de dedim ki, bu saatte kim ayakkabı alır? Sonra unuttum. Şimdi hatırladım. Neden hatırladım bilmiyorum.'],
      [N, 'Sevgül Teyze kapüşonlunun yüzünü görmemiş. Ama yürüyüşünü görmüş. “Spor ayakkabılı” diyor. “Beyaz-turuncu. Bir de yürürken telefona bakıyordu. Bu zamanın gençleri hep telefona bakar.”'],
      [N, 'Beyaz-turuncu spor ayakkabı. Turuncu. Emre sana bakıyor. Sen Emre’ye. Sevgül Teyze ikinize. “Ne?” diyor. “Bir şey mi dedim?”'],
      ['emre', 'Teyze, bunu Kerem abiye de söyler misin? Denetim gelince?'],
      ['sevgul', 'Zabıtaya mı? Ben zabıtaya kırk yıldır bir şey söylemem. Ama Kerem iyi çocuk. Babasını da tanırdım. Söylerim. Ama önce çayım.']],
      next: 'g5kavga' },

    // Sabah yedi buçuk: Tuncay fareye talip. Ortasından başlayan üçlü bir kavga.
    g5kavga: { set: 'kafe', mood: 'safak', on: ['tuncay', 'emre', 'sevgul'], lines: [
      [N, 'Sabah yedi buçuk. Karşıdan Tuncay geliyor. Elinde kokoreç tepsisi değil, bir ayakkabı kutusu. Boş.'],
      ['tuncay', 'Duydum. Fare varmış. Emre söylemiş. Yani söylememiş ama yüzünden belliymiş.'],
      ['emre', 'Ben bir şey söylemedim! Sadece bugün çok heyecanlı bir gün dedim.'],
      ['sevgul', 'Heyecanlı gün fare demek. Bunu herkes bilir.'],
      ['tuncay', 'Fareyi bana verin. Kokoreççinin faresi olur, kimse şaşırmaz. Tostçunun faresi olmaz.'],
      ['sevgul', 'Tuncay, sen yirmi beş yıldır bu dükkânın düşmanısın. Şimdi faresine mi talipsin?'],
      ['tuncay', 'Düşman başka, fare başka teyze. Düşmanımın faresini düşmanıma bırakmam.'],
      [N, 'Emre bunu not ediyor. Telefonuna değil, eline, tükenmez kalemle: “Düşmanımın faresini düşmanıma bırakmam.”'],
      ['emre', 'Bu cümle bir milyon izlenir.'],
      ['sevgul', 'Bir milyon kişi fare mi izler? Ne günlere kaldık.'],
      [N, 'Tuncay boş kutuyu tezgâhın kenarına bırakıp kapıya yürüyor. Eşikte duruyor: “Denetimde yanınızdayım. Uzaktan.”']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Ciddiyim. Adını bile koydum: Kaşar.' }, { t: '(kutuyu al)', y: 0 }, { t: 'Git işine Tuncay.', y: -1, cevap: 'Gidiyorum. Kutu kalsın.' }] }],
      next: 'g5ara' },

    // Mini oyun (ara): Sevgül Teyze’nin gördüğü beyaz-turuncu ayakkabının izi.
    g5ara: { set: 'kafe', mood: 'safak', on: ['emre'], lines: [
      [N, 'Beyaz-turuncu bir spor ayakkabı, demişti Sevgül Teyze. Gece biri bu dükkâna o ayakkabıyla girdi.'],
      ['emre', 'Abi, dizilerde hep bir şey düşürürler. Bir düğme, bir bağcık. Biz de bakalım mı?']],
      ipucu: 'Aceleyle eğilen biri, eğildiği yerin dibine bir şey bırakır. Boynundan sarkan bir şeyi ise bir rafa takar.',
      oyun: { tur: 'ara', soru: 'Rıza Dayı gelmeden kapüşonlunun izini bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'tabure', ad: 'Bar taburesi', t: 'Taburenin dibinde bir ayakkabı bağcığı. Beyaz-turuncu. Sevgül Teyze’nin dediği renk.' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Kavanoz rafında, çay kutusunun arkasında bir yaka kartı ipi takılı kalmış. Turuncu. Kartı yok.' },
          { yer: 'tezgah', ad: 'Tezgâhın altı', bos: true, t: 'Tezgâhın altı bomboş. Gece kutunun durduğu yerde tek bir talaş.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Tuğlada Emre’nin yapıştırdığı bir çıkartma: “Tost Bir Duygudur.” Rıza Dayı daha görmemiş.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menü tahtasının köşesine biri tebeşirle küçük bir fare çizmiş. Emre. Kesin Emre.' }],
        sonucMetni: { tamam: 'Bağcık ve yaka ipi bir poşette. Emre poşetin fotoğrafını çekiyor, paylaşmıyor.', eksik: 'Kapıda bastonun sesi. Rıza Dayı geliyor. Aramayı bırakıyorsunuz.' } },
      choices: [
        { t: 'Kapüşonlunun izini buldun.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_bagcik', adim: 'd5_fare.iz' },
        { t: 'İz bulunamadı.', to: 'g5ara_kotu', set: 'g5_iz_yok' }] },

    g5ara_iyi: { set: 'kafe', mood: 'safak', on: ['emre'], lines: [
      ['emre', 'Turuncu. Dün yirminci kat da turuncuydu demiştin. Abi, bu bir dizi olsa şimdi müzik girerdi.'],
      [N, 'Müzik girmiyor. Sadece Sevgül Teyze’nin çay kaşığı bardağa vuruyor. Tık tık.']],
      next: 'e1d' },

    g5ara_kotu: { set: 'kafe', mood: 'safak', on: ['emre'], lines: [
      ['emre', 'Dizilerde bulurlar ama. Bizim dizi bütçesiz galiba.'],
      [N, 'Emre menü tahtasındaki fareyi siliyor. Yarısını. Kuyruğu kalıyor.']],
      next: 'e1d' },
    e1d: { set: 'kafe', mood: 'safak', on: ['riza', 'emre'], lines: [
      [N, 'Sekiz buçuk. Rıza Dayı geliyor. Bastonuyla. Doktor “gelme” dedi. Geldi. Taburesine oturuyor. Sana bakıyor. Uykusuz gözlerine. Sonra Emre’ye. Sonra temizlenmiş, parlayan dükkânına.'],
      ['riza', 'Bu ne temizlik? Kırk yılda bu dükkân bu kadar temiz olmadı. Bir şey mi var?'],
      [N, 'Rıza Dayı’ya söylemek lazım mı? Bir fare, bir tuzak, dokuzda bir denetim. Kalbi yorgun. Doktor “stres yok” dedi. Ama bu onun dükkânı. Kırk yılı.']],
      ipucu: 'Rıza Dayı’nın kalbi yorgun ama dükkânı onun. Söylemek bir saygı; saklamak bir koruma.',
      choices: [
        { t: 'Söyle. Hepsini. Fareyi, kapüşonluyu, denetimi.', to: 'e1e', set: 'riza_bilsin', guven: { riza: +1 }, adim: 'd5_yan.riza' },
        { t: '“Bir şey yok dayı. Emre temizlik videosu çekecek.”', to: 'e1e', set: 'riza_bilmesin' }] },

    e1e: { set: 'kafe', mood: 'safak', on: ['riza', 'emre'], lines: [
      [N, 'Anlatıyorsun. Rıza Dayı dinliyor. Bastonunu iki eliyle tutmuş. Yüzü değişmiyor. Bitince bir süre bir şey söylemiyor. Sonra kalkıyor. Tezgâhın arkasına geçiyor. Yanık makinenin yanına.', 'riza_bilsin'],
      ['riza', 'Kırk yıl. Kırk yılda bir kere bile bu dükkânda fare görülmedi. Bir kere bile. Şimdi biri bir fare getiriyor, benim dükkânıma. Bir kutuyla. Gece. Kalbim mi? Kalbim iyi. Kalbim kızgın. Kızgın kalp durmaz.', 'riza_bilsin'],
      [N, 'Rıza Dayı bir sandalye çekip tezgâhın önüne oturuyor. Kapıya dönük. “Dokuzda gelecekler değil mi?” diyor. “Ben karşılarım. Kırk yıl bu kapıyı ben açtım. Bugün de ben açarım.”', 'riza_bilsin'],
      [N, 'Rıza Dayı Emre’ye bakıyor. Emre telefonunu çıkarıyor, temizlik videosu çeker gibi yapıyor. Rıza Dayı izliyor. Kaşları çatık. “Temizlik videosu mu?” diyor. “Kim izler bunu?” Emre “yüz bin kişi” diyor. Rıza Dayı başını sallıyor, inanmayarak.', 'riza_bilmesin'],
      [N, 'Ama Rıza Dayı bir şey fark ediyor. Senin elinin titrediğini. Emre’nin sana bakışını. Sevgül Teyze’nin taburesinde fazla sessiz oturduğunu. Kırk yıllık esnaf. Bir dükkânın havasını kokusundan anlar. Bir şey demiyor. Ama taburesini kapının önüne çekiyor. Bekçi gibi.', 'riza_bilmesin'],
      [N, 'Saat dokuza beş var. Kapının önünde bir araç duruyor. Beyaz. Kapısında bir logo.']],
      next: 'e2' },

    e2: { set: 'kafe', on: ['kerem', 'riza', 'sevgul'], sure: 10, lines: [
      [N, 'Kerem resmi bir sesle konuşuyor. Bir ihbar, bir denetim, bir tutanak. Tarım müdürlüğünden gelen iki kişi önlüklerini düzeltiyor, eldiven takıyor. Biri genç, biri yaşlı. Yaşlı olan sert yüzlü.'],
      [N, 'Emre köşede. Telefonu cebinde, halka ışığı yok. Sadece izliyor. Bu bir ilk.', 'g5_emre_kamerasiz'],
      [N, 'Emre köşede, yayında. Üç bin kişi denetimi izliyor. Denetçilerden biri kameraya bakıp yakasını düzeltiyor.', 'g5_emre_canli'],
      [N, 'Sevgül Teyze taburesinden kalkıyor. Bastonunu sallıyor. “Kırk yıl!” diyor. “Bu dükkânda kırk yıl bir fare görülmedi! Ben görürdüm! Ben her şeyi görürüm!” Yaşlı denetçi ona bakıyor, bir şey not ediyor.'],
      [N, 'Denetçiler tezgâhın arkasına geçiyor. Buzdolabı, raflar, lavabo. Feneriyle tezgâhın altına bakıyor biri. Uzun uzun.'],
      [N, 'Tezgâhın altında hiçbir şey yok. Temiz. Denetçi doğruluyor, formuna bir tik atıyor. Kerem sana bakmıyor. Bilerek bakmıyor.', 'fare_birak'],
      [N, 'Buzdolabının üstünde bir poşet. Denetçi poşete bakıyor. İçinde bir ayakkabı kutusu. Delikli. Kıpırdıyor. Denetçi geri çekiliyor.', 'fare_goster'],
      [N, 'Tezgâhın altında bir ayakkabı kutusu. Delikli. Denetçi feneri tutuyor. Kutu kıpırdıyor. Denetçi geri çekiliyor. “Haşere!” diyor genç olan. Yaşlı olan kutuyu açıyor. Beyaz bir fare. Kırmızı gözlü.', 'fare_tuzak'],
      [N, 'Herkes sana bakıyor. Denetçiler, Kerem, Rıza Dayı, Sevgül Teyze, emekliler. Şimdi konuşma sırası sende.']],
      ipucu: 'Denetim bir sahne. Bu sahnede ne söylediğin, tutanağa neyin geçeceğini ve kimin yüzünün kızaracağını belirler.',
      choices: [
        { t: 'Her şeyi anlat. Gece ikide arka avlu, siyah araba, anahtar, kutu, fiş.', to: 'e2b', set: 'denetim_anlat', guven: { kerem: +1, mahalle: +1 }, adim: 'd5_fare.anlat' },
        { t: 'Bir şey söyleme. Denetim kendi kendine sonuçlansın.', to: 'e2b', set: 'denetim_sus', varsayilan: true }] },

    e2b: { set: 'kafe', on: ['kerem', 'riza'], lines: [
      [N, 'Anlatıyorsun. Denetçiler dinliyor. Yaşlı olan kaşlarını kaldırıyor. Bir fareyi ihbar eden biri, bir fareyi satın alan biri, bir anahtarla giren biri. Bir denetçi otuz yıllık meslek hayatında bunu duymamış.', 'denetim_anlat'],
      [N, 'Fişi gösteriyorsun. PetDünya Bomonti. Yem fare. Denetçi fişe bakıyor. Sonra fareye. “Bu bir yem faresi” diyor. “Yılanlara verilir. Bir tost dükkânına kendi kendine gelmez.” Formuna bir şey yazıyor. “Haşere tespit edilmedi. Şüpheli ihbar. Savcılığa bildirilecek.”', 'denetim_anlat'],
      [N, 'Kerem not alıyor. Tutanak. Bir zabıta, bir ihbarın sahte olduğunu yazıyor. Resmi olarak. Kerem tutanağı imzalarken sana bakıyor. Bir saniye. Sonra resmi yüzüne dönüyor.', 'denetim_anlat'],
      [N, 'Bir şey söylemiyorsun. Denetim devam ediyor.', 'denetim_sus'],
      [N, 'Tezgâhın altı temiz. Denetçi formu dolduruyor. “Haşere tespit edilmedi.” İmzalıyor. İhbar asılsız. Ama kim, neden, ihbar etti? Denetçi soruyor. Sen bilmiyormuş gibi omuz silkiyorsun. Fiş cebinde.', 'fare_birak'],
      [N, 'Kutu buzdolabının üstünde. Denetçi soruyor: bu ne? Bir şey söylemiyorsun. Denetçi kutuya bakıyor, sonra sana. Bir fareyi bir poşette, buzdolabının üstünde saklayan bir tostçu. Denetçinin yüzü karışıyor. Kerem araya giriyor, bir şey fısıldıyor. Denetçi kaşlarını kaldırıyor.', 'fare_goster'],
      [N, 'Tezgâhın altında fare. Denetçi tutanağa yazmaya başlıyor: “Haşere tespit edildi.” Kerem araya giriyor. “Bir dakika” diyor. Telefonunu istiyor senden, rafın üstündeki, çay kutusunun arkasındaki. Kayıt. Beş saat. Kerem ileri sarıyor. Kimse gelmemiş. Kimse kutuya dokunmamış. Kutuyu sen koydun.', 'fare_tuzak'],
      [N, 'Denetçi kaşlarını çatıyor. Bir fareyi tezgâhın altına kendisi koyan bir tostçu. Kerem açıklıyor, fişi, gece avluyu. Denetçi yine de bir şey yazıyor. “Haşere tespit edildi, işletme sahibinin beyanına göre dışarıdan getirilmiş. İnceleme sürecek.” Dükkân bir gün kapanacak. Bugün. Kerem’in yüzü kızarıyor, senin yerine.', 'fare_tuzak'],
      [N, 'Denetçiler gidiyor. Kerem kapıda kalıyor. Kaskeyi çıkarıyor. Sana bakıyor. “Bunu bir daha yapma” diyor. Ya da “iyi yaptın” diyor. Ya da hiçbir şey demiyor, sadece başını sallıyor. Senin yaptığına göre.'],
      [N, 'Telefonun çalıyor. Bilinmeyen numara. Bir erkek sesi. Altmışlarında, kibar, yumuşak. Bir para hesabının yumuşaklığı.'],
      ['hikmet', 'Merhaba. Hikmet. Ev sahibiniz. Rıza’nın yeğeni değil mi? Bugün dükkânda bir denetim olmuş, duydum. Üzüldüm. Konuşalım mı? Belki bir orta yol buluruz.']],
      next: 'e2c' },

    e2c: { set: 'kafe', on: ['sevgul', 'emre'], lines: [
      [N, 'Denetçiler gidiyor. Kerem en son çıkıyor. Kapıda duruyor, sana bakıyor, bir şey demeden başını sallıyor. Bir zabıta selamı. Sonra arabaya biniyor.'],
      [N, 'Dükkânda sessizlik. Sonra Sevgül Teyze taburesinden kalkıyor. Bir şey yapıyor, kırk yılda yapmadığı. Tezgâhın arkasına geçiyor. Bir önlük alıyor. Takıyor. “Öğle kalabalığı geliyor” diyor. “Sen otur. Ben tost yaparım.”'],
      [N, 'Sevgül Teyze tost yapamıyor. Hiç yapmamış. Kırk yıl yemiş, hiç yapmamış. Kaşarı fazla koyuyor, ekmek taşıyor, makine cızırdıyor. İlk tost yanıyor. İkincisi çiğ. Üçüncüsü bir mucize. Kusursuz.'],
      ['sevgul', 'Gördün mü? Üçüncüde öğrendim. Kırk yıl izledim, üçüncüde öğrendim.'],
      [N, 'Emre kasaya geçiyor. Albay geliyor, ikinci aday, emekli albay, kimse çağırmadan. Önlük takıyor. Çay demliyor. Askerî düzende. Bardaklar sıra sıra, çaylar aynı renk.'],
      [N, 'Öğle kalabalığı geliyor. Sevgül Teyze tost yapıyor, Albay çay, Emre kasa. Sen bir köşede oturuyorsun. Rıza Dayı taburesinde. İkiniz bir dükkânın sizsiz nasıl döndüğünü izliyorsunuz.'],
      ['riza', 'Kırk yıl bu dükkânı ben tek başıma çevirdim sanıyordum. Meğer mahalle çeviriyormuş. Ben sadece kepengi açıyormuşum.'],
      [N, 'Müşterilerden biri, bir genç kadın, Sevgül Teyze’nin tostunu yiyor. “Bu tost farklı” diyor. Sevgül Teyze geriliyor. “Kötü mü?” Kadın gülüyor. “Daha iyi. İçinde bir şey var. Kekik mi?” Sevgül Teyze yanlışlıkla kekik koymuş. Tuncay’ın kekiği, sabah ödünç almış.'],
      [N, 'Sevgül Teyze bunu kimseye söylemiyor. Ama bir sonraki tosta da kekik koyuyor. Ve bir sonrakine. Sonra karşıdan Tuncay bağırıyor: “Kekiğimi kim aldı?!” Sevgül Teyze tost yapmaya devam ediyor. Duymamış gibi. Kırk yıllık mahalle tecrübesi.']],
      next: 'e3' },

    e3: { set: 'sokak', on: ['hikmet', 'riza'], lines: [
      [N, 'Hikmet Bey. İlk defa sesini duyuyorsun. Kibar. Yorgun. Bir ev sahibi, bir kiracının kapısında bir fare bulunduğunu duymuş, arıyor.'],
      [N, 'Denetimi nereden biliyor? Kimse söylemedi. Kerem’in tutanağı daha yeni imzalandı. Denetçiler daha yeni gitti.'],
      ['hikmet', 'Bakın, ben de istemezdim böyle olsun. Rıza’yla yirmi beş yıl iyi geçindik. Kira konusunda belki esneyebilirim. Kırk beş değil, otuz beş. Ama üç ay değil, iki ay içinde. Ya da... TostLab’in teklifini değerlendirin. Herkes kazanır.'],
      [N, 'Rıza Dayı taburesinden konuşmayı dinliyor. Telefon hoparlörde değil ama Rıza Dayı’nın kulakları kırk yılda bu sokağın her sesini duymayı öğrenmiş.'],
      [N, 'Elinde ne var? Bir video, bir kapüşonlu, bir yüz. Bir fiş. Bir anahtar, kırılmamış bir kilit. Rıza Dayı’nın gece söylediği: yedek anahtar kırk yıldır yalnızca Hikmet’te.', 'gece_bekle'],
      [N, 'Elinde ne var? Bir fiş. Bir anahtar, kırılmamış bir kilit. Rıza Dayı’nın gece söylediği: yedek anahtar kırk yıldır yalnızca Hikmet’te.', '!gece_bekle'],
      [N, 'Cebinde bir de beyaz-turuncu bir bağcık ve kartsız bir yaka ipi. Turuncu. Ozan’ın yaka kartı da turuncuydu.', 'g5_bagcik'],
      [N, 'Kapüşonlunun bir izini bulamamıştın. Sadece Sevgül Teyze’nin gördüğü bir renk var: beyaz-turuncu.', 'g5_iz_yok'],
      [N, 'Hikmet Bey bekliyor. Telefonun öbür ucunda. Bir orta yol, bir pazarlık, bir tehdit. Hepsi aynı kibar seste.']],
      ipucu: 'Hikmet Bey bir masa kurdu. Pazarlık edebilirsin, masayı devirebilirsin ya da masaya bir anahtar koyabilirsin.',
      choices: [
        { t: '“Otuz beş, ama altı ay. Ve sözleşme yazılı.” Pazarlık et.', to: 'e3b', set: 'hikmet_pazarlik', guven: { kasa: +1 } },
        { t: '“Hiçbir orta yol yok Hikmet Bey. Kontrat kontrat.” Kapat.', to: 'e3b', set: 'hikmet_red', guven: { riza: +1 } },
        { t: '“Hikmet Bey, arka kapının yedek anahtarı kimde? Dün gece biri o anahtarla girdi.”', to: 'e3b', set: 'hikmet_yuz', delil: 'anahtar', guven: { mahalle: +1 }, adim: 'd5_fare.hikmet' }] },

    e3b: { set: 'sokak', on: ['hikmet', 'riza', 'tuncay'], lines: [
      [N, 'Hikmet Bey bir an duraksıyor. Sonra gülüyor, yumuşak. “Rıza’nın yeğenisin” diyor. “O da pazarlık ederdi.” Altı ay kabul etmiyor. Dört ay diyor. Otuz sekiz bin. Yazılı. “Avukatıma hazırlatırım.” Kapatıyor.', 'hikmet_pazarlik'],
      [N, 'Dört ay. Otuz sekiz bin. Bir nefes. Ama Rıza Dayı başını iki yana sallıyor. “Hikmet hiç bu kadar çabuk pazarlık etmezdi” diyor. “Biri arkasında duruyor.”', 'hikmet_pazarlik'],
      [N, 'Telefonun öbür ucunda bir sessizlik. Sonra Hikmet Bey’in sesi, artık o kadar kibar değil. “Kontrat mı? Rıza’nın kontratı. Sizin değil. Avukatım size yazacak.” Kapatıyor.', 'hikmet_red'],
      [N, 'Rıza Dayı taburesinden “aferin” diyor. Ama sesi titrek. “Kontrat” diye tekrarlıyor. “Bir yerde bir kontrat var. Doksan sekiz. Avukat yeğenim yazmıştı. Ben hiç okumadım.”', 'hikmet_red'],
      [N, 'Telefonun öbür ucunda uzun bir sessizlik. Hikmet Bey’in nefesi. Sonra sesi, alçak, temkinli. “Anahtar mı? Benim anahtarım... benim anahtarım evde. Bir yerde. Bilmiyorum. Yeğenim düzenler evraklarımı.”', 'hikmet_yuz'],
      [N, 'Yeğenim. Ozan. Hikmet Bey bunu fark etmeden söylüyor. Sonra fark ediyor. “Neyse” diyor hızla. “Avukatım sizi arar.” Kapatıyor. Rıza Dayı taburesinden kalkıyor. “Yeğeni mi?” diyor. “Hikmet’in yeğeni mi?”', 'hikmet_yuz'],
      [N, 'Öğleden sonra Tuncay karşıdan geliyor. Elinde iki ayran. Birini Rıza Dayı’ya uzatıyor, birini sana. Bir şey söylemiyor. Yanına oturuyor, kaldırımın kenarına. Üçünüz sokağa bakıyorsunuz.'],
      ['tuncay', 'Fareyi duydum. Bütün mahalle duydu. Sevgül söyledi. Kırk yıllık dükkâna fare. Biri sana kötülük yapıyor. Ben de bir ara bedava ayran dağıttım, biliyorum. Ama fare? Fare olmaz. Fare esnaf işi değil.'],
      ['tuncay', 'Bir şey söyleyeyim mi? Geçen ay o turuncu zincir bana da geldi. “Dükkânını sat” dediler. Ben sattım mı? Ben Tuncay’ım. Ben kimseye bir şey satmam. Kokoreçten başka.'],
      [N, 'Akşam oluyor. Güneş Feriköy’ün çatılarının arkasına iniyor. Sokak lambaları yanıyor. Emekliler evlerine gidiyor. Sevgül Teyze taburesinden kalkıyor, fileli çantasını alıyor.'],
      [N, 'Rıza Dayı taburesinde. Ayranını bitirmiş. Bardağı elinde. Sokağa bakıyor. Bir şey düşünüyor. Sonra elini göğsüne götürüyor.']],
      next: 'e4' },

    e4: { set: 'sokak', mood: 'gece', on: ['riza', 'tuncay', 'sevgul'], son: true, lines: [
      [N, 'Rıza Dayı’nın elindeki ayran bardağı kaldırıma düşüyor. Plastik. Kırılmıyor. Yuvarlanıyor. Kaldırımın kenarında duruyor.'],
      [N, 'Rıza Dayı elini göğsüne bastırıyor. Yüzü beyaz. Sonra gri. Ağzını açıyor, bir şey söyleyecek. Ses çıkmıyor. Taburesinden yana kayıyor.'],
      [N, 'Tuncay ondan önce davranıyor. Rıza Dayı’yı kollarından tutuyor, taburenin düşmesine izin vermeden. Sevgül Teyze çığlık atıyor. Bastonunu atıyor, Rıza Dayı’nın başını tutuyor.'],
      ['tuncay', 'Ambulans! Ambulans çağırın! Rıza abi! Rıza abi, bak bana!'],
      [N, 'Telefonunu çıkarıyorsun. 112. Elin titriyor. Numarayı iki kere yanlış basıyorsun. Üçüncüde doğru. Bir ses. “112 acil.” Adresi söylüyorsun. Sesin titriyor. “Kalp” diyorsun. “Kalp krizi geçirmişti. Daha önce.”'],
      [N, 'Rıza Dayı gözlerini açıyor. Sana bakıyor. Elini kaldırıyor, yavaşça. Yeleğinin cebine götürüyor. Bir şey çıkarıyor. Turuncu bir kartvizit. Cansu’nun kartviziti. Sen ona vermiştin, ya da o almıştı, ya da Cansu ona da vermişti.', 'kart_riza'],
      [N, 'Rıza Dayı gözlerini açıyor. Sana bakıyor. Elini kaldırıyor, yavaşça. Yeleğinin cebine götürüyor. Bir şey çıkarıyor. Bir kâğıt. Sararmış, katlanmış. Bir kontratın bir sayfası.', '!kart_riza'],
      [N, 'Rıza Dayı kartı ya da kâğıdı sana uzatıyor. Ağzı bir şey söylüyor. Ses çıkmıyor. Dudakları kıpırdıyor. Bir kelime. İki.'],
      [N, 'Eğiliyorsun. Kulağını dudaklarına yaklaştırıyorsun. Rıza Dayı’nın nefesi. Kaşar, çay, kırk yıl.'],
      ['riza', 'Kepengi... kapatma.'],
      [N, 'Siren sesi. Sokağın başında. Mavi ışıklar Feriköy’ün duvarlarında yanıp sönüyor. Ambulans dükkânın önünde duruyor. İki görevli sedyeyle iniyor.'],
      [N, 'Rıza Dayı’yı sedyeye koyuyorlar. Tabure boş kalıyor. Kırk yıldır her sabah dolu olan tabure.'],
      [N, 'Ambulansın kapısı kapanmadan önce bir görevli soruyor: “Yakını kim? Biri gelsin.”'],
      [N, 'Kepenk açık. Dükkânın ışıkları yanık. Tost makinesi sıcak. Kasada günün parası. Ve ambulansın kapısı açık, seni bekliyor.']],
      gelecek: 'Rıza Dayı yoğun bakımda, dükkân sahipsiz ve elinde sararmış bir kâğıt var: 1998 tarihli bir kira kontratının yedinci maddesi.' }
  }
};
