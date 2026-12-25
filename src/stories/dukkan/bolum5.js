import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 5: "Fare Kimin?"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/DUKKAN_KANON.md
// Zaman çizgisi (düzeltildi, tek yönlü): 02.40 arka sokak → 02.50 dükkânın içi → 03.00 Emre yazıyor → 03.20 fare kararı
//   → 06.00 kepenk ve temizlik → 07.00 Emre gelir → 07.30 Tuncay → 08.00 iz araması → 08.30 Rıza Dayı gelir → 09.00 denetim
//   → 12.00 Hikmet Bey arar → 15.00 Tuncay’ın ayranı → Rıza Dayı fenalaşır.
// Mekânlar: sokak (arka sokak, dükkân önü), kafe.
// KARAKTERLER: kerem, emre, tuncay, sevgul, riza, hikmet.
// Okunan önceki bayraklar: kerem_gec, g4_tuzak, k4_riza_anlat / k4_riza_sakla, k2_emre_al.
// Büyük kararlar: k5_fare_sakla / k5_fare_birak (e1), k5_denetim_anlat / k5_denetim_sus (e2, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: gece_bekle, g5_bagcik, hikmet_yuz.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 'd5_fare', ad: 'Fare kimin?', alt: 'Biri gece dükkâna bir fare bıraktı. Sabah dokuzda denetim var. Fareyi, fişi ve izi kaybetme.',
      adimlar: [{ id: 'tanik', ad: 'Gece arka avluyu gözetle' }, { id: 'sakla', ad: 'Fareyi ve fişi delil olarak sakla' }, { id: 'iz', ad: 'Kapüşonlunun izini bul' }, { id: 'anlat', ad: 'Denetimde her şeyi anlat' }], gerek: 3,
      odul: { guven: { mahalle: +1 }, not: 'Mahalle sana daha çok güveniyor · sezon ipucu: arka kapının yedek anahtarı kırk yıldır tek bir kişide.' } },
    { id: 'd5_yan', ad: 'Sabahın iki sırrı', yan: true, alt: 'Emre kamera açmak istiyor, Rıza Dayı da bir şeylerin döndüğünü sezdi.',
      adimlar: [{ id: 'emre', ad: 'Denetimde kamerayı kapat' }, { id: 'riza', ad: 'Rıza Dayı’ya doğruyu söyle' }], gerek: 2,
      odul: { guven: { riza: +1 }, not: 'Rıza Dayı sana daha çok güveniyor.' } }],
  onceki: [
    ['TostLab bir buçuk milyon teklif etti. Slaytta Rıza Dayı’nın yüzü bir tost paketinin üstündeydi.'],
    ['Melis istifa mektubunu asansörde gönderdi.', 'k4_melis_git'],
    ['Rıza Dayı’ya her şeyi anlattın. “Bıyığımı yanlış çizmişler” dedi.', 'k4_riza_anlat'],
    ['Rıza Dayı’ya “haber yalan” dedin, fazlasını söylemedin.', 'k4_riza_sakla'],
    ['Tezgâhın altında turuncu bir fare kapanı buldun.', 'g4_tuzak'],
    ['Gece ikide kapüşonlu biri arka avlunun kapısını anahtarla açtı. Elinde bir kutu vardı.']],
  nodes: {
    g5soguk: { set: 'kafe', soguk: true, lines: [
      [N, 'Sabah dokuz. Bir denetçi fenerini tezgâhın altına tutuyor ve uzun süre öyle bekliyor.'],
      [N, 'Bir zabıta tutanağın başında, kalemi havada. Kapının yanındaki taburede bastonunu iki eliyle kavramış bir dede oturuyor.'],
      [N, 'Fenerin ışığı duvarın dibindeki tuğlada duruyor. Herkes nefesini tutmuş.']],
      next: 'e0' },

    e0: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 5 · Fare Kimin?', on: ['kerem?kerem_gec'], lines: [
      [N, 'Gece ikiyi kırk geçiyor. Arka sokaktaki lambaların yarısı yanmıyor; avlunun kapısı yeniden kapanmış.'],
      [N, 'Kapüşonlu az önce avludan eli boş çıktı ve sokağın köşesine yürüdü. Siyah araba gitmiş, köşede bir motosiklet bekliyor.'],
      ['kerem', 'Şimdi girersek yakalarız belki. Ama ben görevde değilim. Görevde olmayan zabıta, zabıta değildir.', 'kerem_gec'],
      [N, 'Kapüşonlu motosikletin yanında duruyor, telefonunda bir şeye bakıyor. Gitmek için birini ya da bir mesajı bekliyor gibi.'],
      [N, 'Karşıda Tuncay’ın arka penceresinde ışık yanıyor. Perde bir an aralanıp yeniden kapanıyor.', 'tuncay_nobet'],
      [N, 'Kapüşonlunun ayağında sokak lambasının altında parlayan beyaz bir spor ayakkabı var; yanında turuncu bir şerit.']],
      ipucu: 'Kapüşonlu henüz gitmedi. Neyi görmek istediğine karar ver: onu mu, bıraktığı şeyi mi?',
      choices: [
        { t: 'Karşı apartmanın gölgesine saklan. Telefonun kamerası hazır, bekle.', to: 'e0b', set: 'gece_bekle', adim: 'd5_fare.tanik' },
        { t: 'Avlu kapısına koş, içeri gir, tezgâhın altına bak.', to: 'e0c', set: 'gece_iceri', guven: { kasa: +1 } },
        { t: '“Kerem, birlikte bakalım. Bir zabıta tanık olsun.”', to: 'e0b', set: 'gece_kerem', if: 'kerem_gec', guven: { kerem: +1 }, adim: 'd5_fare.tanik' }] },

    e0b: { set: 'sokak', mood: 'gece', on: ['kerem?gece_kerem'], lines: [
      [N, 'Gölgede nefesini tutup bekliyorsun. Kapüşonlu telefonuna bir şey yazıyor, sonra başını kaldırıp kapüşonunu biraz geriye itiyor.', 'gece_bekle'],
      [N, 'Yüzü yarım saniye lambanın altına giriyor: genç, jöleli saçlı. Kamera bu yarım saniyeyi bulanık da olsa kaydediyor.', 'gece_bekle'],
      [N, 'Kerem’le birlikte duvar dibinden ilerliyorsunuz. Kerem telefonunu çıkarıp motosikletin fotoğrafını çekiyor, plakasında çamur var ama son iki rakam okunuyor.', 'gece_kerem'],
      ['kerem', 'Otuz dört, sonu yedi sekiz. Bu kadarı tutanağa girer. Resmî değil ama yazarım.', 'gece_kerem'],
      [N, 'Plakanın sonu yedi sekiz. Dün gece telefonuna çektiğin bulanık plakanın sonu da yedi sekizdi.', 'motor_foto'],
      [N, 'Cansu’nun beyaz tahtası aklına geliyor: “saha: O., gece.” Gece buradaymış.', 'tahta_foto'],
      [N, 'Motosiklet çalışıp uzaklaşıyor. Sokak yeniden sessizleşiyor ve sen avlu kapısına yürüyorsun.']],
      next: 'e0c' },

    e0c: { set: 'kafe', mood: 'gece', delil: 'fare', lines: [
      [N, 'Arka kapı kilitli değil; kapüşonlu kilitlemeye gerek görmemiş. Telefonunun feneriyle içeri giriyorsun.'],
      [N, 'Tezgâhın altında, beyaz duvarın dibindeki köşe tuğlasının yanında delikli bir karton kutu duruyor. İçinde beyaz, kırmızı gözlü bir fare talaşın üstünde dönüp duruyor.'],
      [N, 'Kutunun yanında yere düşmüş buruşuk bir kâğıt var. Bir pet shop fişi: “Yem fare, canlı, 1 adet.” Dün akşam, Bomonti şubesi, kartla ödenmiş.'],
      [N, 'Fare fenerin ışığına bakıp burnunu oynatıyor. O da bu işin içinde, ama kimse ona sormamış.']],
      next: 'g5sohbet' },

    g5sohbet: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Saat üç. Telefonun titriyor. Emre gece üçte uyumaz, montaj yapar; bu gece montaj yapmıyor, belli.']],
      ipucu: 'Emre sana yardım etmek istiyor. Ama onun yardımı herkesin göreceği türden.',
      oyun: { tur: 'sohbet', kim: 'emre', soru: 'Emre gece üçte yazıyor.', akis: [
        ['emre', 'patron uyudun mu. sevgül teyze aradı, sabah denetim varmış'],
        ['emre', 'şöyle düşündüm: denetimi canlı verelim. şeffaflık. insanlar bayılır'],
        { secenek: [
          { t: 'Kamera kapalı kalacak Emre. Bu bizim işimiz, herkesin değil.', y: 1, cevap: [['emre', 'tamam. ama bir gün bunun belgeselini çekeceğim']] },
          { t: 'Aç gitsin. Saklayacak bir şeyimiz yok.', y: -1, cevap: [['emre', 'yaşasın! sabah yedide oradayım 🎥']] }] },
        ['emre', 'bir şey daha. dükkânın önünden turuncu bir motor geçti az önce. kafamda kurdum herhalde'],
        { secenek: [
          { t: 'Kurmadın. Sabah anlatırım.', y: 1, cevap: [['emre', 'ooo. tamam. uyumuyorum artık']] },
          { t: 'Kurdun. Uyu.', y: 0 }] }] },
      choices: [
        { t: 'Emre kamerayı kapalı tutacak.', to: 'e1', sonuc: 'iyi', set: 'g5_emre_kamerasiz', adim: 'd5_yan.emre' },
        { t: 'Emre denetimi canlı verecek.', to: 'e1', sonuc: 'kotu', set: 'g5_emre_canli' },
        { t: 'Emre’yle kısa yazıştın.', to: 'e1', set: 'g5_emre_kamerasiz' }] },

    e1: { set: 'kafe', mood: 'gece', soru: 'Fareyi ne yapacaksın?', lines: [
      [N, 'Saat üçü yirmi geçiyor. Fare kutunun içinde dönmeye devam ediyor; küçük, beyaz ve korkmuş.'],
      [N, 'Fareyi uzak bir parka bırakırsan sabah denetim temiz geçer ama elinde bir fişten başka bir şey kalmaz.'],
      [N, 'Fareyi kutusuyla saklarsan sabah denetçilerin önüne kendin koyarsın. O zaman ya sana inanırlar ya da dükkânı mühürlerler.'],
      [N, 'Fişi cebine koyuyorsun. Fişin arkasında kartın son dört hanesi yazıyor: 4417.']],
      ipucu: 'Fare bir yük. Ama aynı zamanda bir tanık.',
      choices: [
        { t: 'Fareyi, kutuyu ve fişi sakla. Sabah denetçilere kendin göster.', to: 'e1b', set: 'k5_fare_sakla', guven: { kerem: +1 }, adim: 'd5_fare.sakla',
          buyuk: 'Fareyi sakladın. Sabah denetçilerin önüne kendin koyacaksın.' },
        { t: 'Fareyi Maçka Parkı’na götürüp bırak. Kutuyu at, dükkân temiz olsun.', to: 'e1b', set: 'k5_fare_birak', guven: { kasa: +1 },
          buyuk: 'Fareyi bıraktın. Geriye yalnızca bir fiş kaldı.' }] },

    e1b: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Kutuyu buzdolabının üstüne koyup içine bir dilim ekmek atıyorsun. Fare ekmeğe uzun süre bakıyor, sonra yemeye başlıyor.', 'k5_fare_sakla'],
      [N, 'Kutunun üstüne kâğıt bantla bir not yapıştırıyorsun: “Delil. Dokunmayın.” Altına saati yazıyorsun.', 'k5_fare_sakla'],
      [N, 'Gece taksisiyle Maçka Parkı’na gidip kutuyu bir çalılığın dibine bırakıyorsun. Fare önce çıkmıyor, sonra bir anda otların arasında kayboluyor.', 'k5_fare_birak'],
      [N, 'Taksici dönüşte dikiz aynasından sana bakıyor ama bir şey sormuyor. Gece üçte bir fareyi parka bırakan kaç kişiyi taşımıştır, merak ediyorsun.', 'k5_fare_birak'],
      [N, 'Uyumaya vaktin yok ama başını bir dakikalığına tezgâha koyuyorsun. Gözlerini açtığında kepengin aralığından ilk ışık sızıyor.']],
      next: 'e1f' },

    e1f: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Saat beş buçukta biri kepenge vuruyor. Fikriye Teyze sabahlığının üstüne bir hırka almış, nefes nefese.'],
      [N, 'Torunu gece ateşlenmiş, şurubu bitmiş. Köşedeki eczane kapalı; nöbetçi eczane Kurtuluş’ta ve Fikriye Teyze o yokuşu tek başına çıkamıyor.'],
      [N, 'Saat dokuzda denetim var ve dükkânın bir köşesini bile silmedin.']],
      ipucu: 'Dokuzda bu kapıya denetçiler gelecek. Fikriye Teyze de kırk yıldır bu kapıya geliyor.',
      choices: [
        { t: 'Bezi bırak, Fikriye Teyze’nin koluna gir: “Hadi teyze, birlikte gidelim.”', to: 'e1g', set: 'fikriye_yardim', guven: { mahalle: +1 } },
        { t: 'Eczacı Nermin Hanım’ı ara. Eczanenin üstünde oturuyor.', to: 'e1g', set: 'fikriye_nermin', guven: { mahalle: +1 } },
        { t: '“Taksi çağırayım teyze, parası benden.”', to: 'e1g', set: 'fikriye_taksi', guven: { kasa: -1 } }] },

    e1g: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Kurtuluş yokuşunu Fikriye Teyze’yle kol kola çıkıyorsunuz. Dönüşte gün ağarmış; temizliğe yarım saat geç başlıyorsun.', 'fikriye_yardim'],
      [N, 'Nermin Hanım telefonu üçüncü çalışta açıyor. On dakika sonra eczanenin kepengi yarıya kadar kalkıyor, Nermin Hanım sabahlığıyla şurubu uzatıyor.', 'fikriye_nermin'],
      [N, 'Taksi beş dakikada geliyor. Fikriye Teyze binerken elini sıkıp “Allah razı olsun” diyor; camı kapatmadan gidiyor.', 'fikriye_taksi'],
      [N, 'Bez yine elinde. Sokak lambaları birer birer sönüyor.']],
      next: 'e1c' },

    e1c: { set: 'kafe', mood: 'safak', on: ['emre?k2_emre_al'], lines: [
      [N, 'Saat altı. Kepengi kaldırıp dükkânı baştan sona temizlemeye başlıyorsun; her köşeyi, her rafı, köşe tuğlasının yanındaki taze sıvayı.'],
      [N, 'Sıvanın içine kürdanla dokununca küçük bir delik açılıyor. Fareyi bırakacakları yer önceden hazırlanmış.', 'g4_tuzak'],
      [N, 'Saat yedide Emre geliyor. Yüzüne bir bakıp “Sen uyumadın” diyor. Cevap beklemeden önlüğünü bağlayıp paspası alıyor.', 'k2_emre_al'],
      [N, 'Saat yedide Emre kaldırımda beliriyor. İşi yok ama “Sevgül Teyze çağırdı” diyor ve paspası senin elinden alıyor.', 'k2_emre_yok'],
      ['emre', 'Menü tahtasına bir şey yazmışlar, gördün mü? Biri gece tebeşirle fare çizmiş. Bıyıklı bir fare.'],
      [N, 'Tahtanın köşesinde tebeşirle çizilmiş küçük bir fare var. Kuyruğu “Emekli tostu 30” yazısının altına uzanıyor.']],
      next: 'e1h' },

    e1h: { set: 'kafe', mood: 'safak', on: ['emre'], lines: [
      [N, 'Emre tahtadaki fareye bakıp gülmemek için dudağını ısırıyor. Çizen eli iyi; farenin bıyıkları bile sola kıvrık.'],
      ['emre', 'Silelim mi? Yoksa bir şey ekleyelim mi? Denetçiler dokuzda gelince ilk bunu görecek.']],
      ipucu: 'Bu tahtayı dokuzda denetçiler, sekiz buçukta Rıza Dayı okuyacak.',
      choices: [
        { t: 'Islak bezle sil. İz kalmasın.', to: 'g5kavga', set: 'tahta_sil', guven: { kasa: +1 } },
        { t: 'Altına yaz: “Bu dükkânın tek faresi budur.”', to: 'g5kavga', set: 'tahta_espri', guven: { mahalle: +1 } },
        { t: '“Önce çek, sonra sil. Delil olsun.”', to: 'g5kavga', set: 'tahta_cek' }] },

    g5kavga: { set: 'kafe', on: ['tuncay', 'emre'], lines: [
      [N, 'Saat yedi buçukta Tuncay karşıdan geliyor. Elinde kokoreç tepsisi yok, boş bir ayakkabı kutusu var.'],
      ['tuncay', 'Duydum, fare varmış. Emre söylemedi ama yüzünden belliydi. Ver o fareyi bana.'],
      [N, '“Ne yapacaksın fareyi?” diye soruyorsun. Tuncay kutunun kapağını açıp kapatıyor.'],
      ['tuncay', 'Düşmanımın faresini düşmanıma bırakmam. Sen benim düşmanımsın, Rıza abi de öyle. Ama o turuncu tabelalılar daha büyük düşman.'],
      [N, 'Fareyi parka bıraktığını söylüyorsun. Tuncay kutuyu koltuğunun altına sıkıştırıp başını sallıyor. “Yazık” diyor. “Bir fare kanıt olurdu.”', 'k5_fare_birak'],
      [N, 'Fareyi buzdolabının üstünde gösteriyorsun. Tuncay eğilip bakıyor. “Bu dükkân faresi değil” diyor. “Bu dükkân faresi kaşardan şişmanlar. Bu pet shop faresi.”', 'k5_fare_sakla'],
      ['tuncay', 'Haritada benim dükkân da varmış. Bu fare artık benim de faremdir.', 'tuncay_harita'],
      ['tuncay', 'Gece pencereden gördüm. Kapüşonlu, motor, ayakkabı kutusu. Saatini de yazdım: iki otuz sekiz.', 'tuncay_nobet'],
      ['tuncay', 'Sevgül dün gece bir şey görmüş. Ona sor. Beyaz ayakkabı, turuncu şerit diyordu.']],
      next: 'g5ara' },

    g5ara: { set: 'kafe', on: ['emre', 'sevgul'], lines: [
      [N, 'Saat sekiz. Sevgül Teyze erkenden gelip anlatıyor: gece balkondan bakmış, beyaz-turuncu ayakkabılı biri arka kapıdan girip çıkmış, çıkmadan önce kanepenin yanında eğilip bir şey toplamış.'],
      ['emre', 'Dizilerde hep bir şey düşürürler. Bir düğme, bir bağcık. Biz de bakalım mı? Rıza Dede gelmeden.']],
      ipucu: 'Sevgül Teyze onu kanepenin yanında eğilirken görmüş. Eğilen biri bir şey toplar ya da bir şey düşürür.',
      oyun: { tur: 'ara', soru: 'Rıza Dayı gelmeden kapüşonlunun izini bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tabure', ad: 'Kanepe', t: 'Kanepenin ayağına dolanmış beyaz bir bağcık. Ucundaki plastikte turuncu bir şerit var.' },
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masanın altına sıkışmış turuncu bir yaka ipi. Kartı yok, ama ipin üstünde bir logo basılı: tost dilimi.' },
          { yer: 'tablo', ad: 'Duvardaki fotoğraf', bos: true, t: 'Fotoğrafın çerçevesindeki 1984’ün ilk lirası yerinde. Kimse onu istememiş; sevindin mi üzüldün mü, emin değilsin.' },
          { yer: 'menu', ad: 'Askılık', bos: true, t: 'Askılıktaki kara tahtaya tebeşirle bir fare çizilmiş. Emre siliyor, kuyruğu kalıyor.' },
          { yer: 'duvar', ad: 'Duvarın dibi', bos: true, t: 'Köşe tuğlasının yanındaki taze sıva. Kapüşonlu buraya bir şey bırakmış ama kendinden bir şey bırakmamış.' }],
        sonucMetni: { tamam: 'Bir bağcık, bir yaka ipi. Kapüşonlu buradaydı ve aceleyle çıktı.', eksik: 'Hiçbir şey bulamadınız. Kapüşonlu dikkatliymiş.' } },
      choices: [
        { t: 'Kapüşonlunun izini buldun.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_bagcik', adim: 'd5_fare.iz' },
        { t: 'İz bulamadın.', to: 'g5ara_kotu', set: 'g5_iz_yok' }] },

    g5ara_iyi: { set: 'kafe', on: ['emre'], lines: [
      ['emre', 'Turuncu. Yirminci kat da turuncuydu demiştin. Bu bir dizi olsa şimdi gerilim müziği girerdi.'],
      [N, 'Müzik girmiyor. Sadece Sevgül Teyze’nin çay kaşığı bardağa vuruyor. Bağcığı ve ipi bir poşete koyup çekmeceye saklıyorsun.']],
      next: 'e1d' },

    g5ara_kotu: { set: 'kafe', on: ['emre'], lines: [
      ['emre', 'Dizilerde bulurlar ama. Bizim dizi bütçesiz galiba.'],
      [N, 'Emre tahtadaki farenin kuyruğunu da siliyor. Tebeşir tozu tezgâha dökülüyor, sen yine silmeye başlıyorsun.']],
      next: 'e1d' },

    e1d: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Sekiz buçukta Rıza Dayı bastonuyla geliyor. Doktor “gelme” dedi, geldi. Taburesine oturmadan önce dükkânın içine uzun uzun bakıyor.'],
      ['riza', 'Bu ne temizlik? Kırk yılda bu dükkân bu kadar temiz olmadı. Bir şey mi var?'],
      [N, 'Rıza Dayı tahtadaki yazıyı okuyunca bıyığının altından gülüyor. “Bunu yazana aferin” diyor. “Bıyığı da doğru çizmiş.”', 'tahta_espri'],
      [N, 'Rıza Dayı tahtanın köşesindeki ıslak lekeye bakıyor. Bir şey silindiğini anlıyor ama sormuyor.', 'tahta_sil'],
      ['riza', 'Bana her şeyi anlatacağına söz vermiştin. Unutmadım.', 'k4_riza_anlat'],
      ['riza', 'Geçen gün de “haber yalan” dedin. Yüzün yine aynı.', 'k4_riza_sakla'],
      [N, 'Sevgül Teyze sana bakıyor ve yavaşça başını iki yana sallıyor. “Söyleme” mi demek istiyor, “söyle” mi, anlaşılmıyor.'],
      [N, 'Dokuza yarım saat var. Rıza Dayı’nın kalbi zayıf ve denetçiler kapıya geldiğinde onun ne yapacağını kimse bilmiyor.']],
      ipucu: 'Rıza Dayı denetimde orada olacak. Hazırlıklı mı olsun, habersiz mi?',
      choices: [
        { t: 'Söyle. Hepsini: fareyi, kapüşonluyu, denetimi.', to: 'e1e', set: 'riza_bilsin', guven: { riza: +1 }, adim: 'd5_yan.riza' },
        { t: '“Bir şey yok dayı. Emre temizlik videosu çekecek.”', to: 'e1e', set: 'riza_bilmesin', guven: { riza: -1 } }] },

    e1e: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Rıza Dayı dinlerken bastonunu iki elinin arasında sıkıyor. Anahtarı söylediğinde başını kaldırıyor.', 'riza_bilsin'],
      ['riza', 'Anahtarla mı girdi? Kırılmadan mı? O kapının iki anahtarı var. Biri bende, öteki kırk yıldır Hikmet’te.', 'riza_bilsin'],
      [N, 'Rıza Dayı başını sallayıp taburesine oturuyor. Ama bastonunu bırakmıyor ve gözünü kapıdan ayırmıyor.', 'riza_bilmesin'],
      [N, 'Saat dokuza beş var. Kapının önünde iki beyaz araba duruyor: biri zabıtanın, öteki tarım müdürlüğünün.'],
      [N, 'Kerem öbür arabadan inen iki denetçiyle birlikte geliyor. Yüzü resmî, sesi daha da resmî.']],
      next: 'e2' },

    e2: { set: 'kafe', on: ['kerem', 'riza', 'sevgul'], sure: 12, soru: 'Denetçilere ne anlatacaksın?', lines: [
      ['kerem', 'Bir ihbar üzerine ortak denetim yapıyoruz. Tutanak tutulacak. İşletme sahibinin söylemek istediği bir şey varsa şimdi söylesin.'],
      [N, 'Sevgül Teyze taburesinden kalkıp bastonunu sallıyor: “Kırk yıl! Bu dükkânda kırk yıl fare görmedim!” Denetçilerden biri kulağını kaşıyor.'],
      [N, 'Denetçi fenerini tezgâhın altına tutuyor. Işık beyaz duvarın dibinde, köşe tuğlasının yanındaki taze sıvada duruyor.'],
      [N, 'Buzdolabının üstünde içinde fare olan bir kutu duruyor, üstünde “Delil” yazıyor. Kimse henüz oraya bakmadı.', 'k5_fare_sakla'],
      [N, 'Kapıda Fikriye Teyze torunuyla duruyor. Denetçiye dönüp “Torunum bu dükkânın tostuyla büyüdü, bir kere midesi bozulmadı” diyor.', 'fikriye_yardim'],
      [N, 'Nermin Hanım beyaz önlüğüyle kapıda beliriyor. “Yirmi yıldır karşıda eczacıyım” diyor. “Bu dükkân benim eczanemden temizdir.”', 'fikriye_nermin'],
      [N, 'Genç denetçi menü tahtasındaki yazıyı okuyunca öksürür gibi yapıp gülmesini saklıyor.', 'tahta_espri'],
      [N, 'Cebinde pet shop fişi var. Kerem’in gözü bir an sende duruyor.']],
      ipucu: 'Konuşursan tutanağa girer. Susarsan denetim kendi yolunu bulur.',
      choices: [
        { t: 'Her şeyi anlat: gece ikide arka avlu, anahtar, kutu, fiş.', to: 'e2b', set: 'k5_denetim_anlat', guven: { kerem: +1, mahalle: +1 }, adim: 'd5_fare.anlat',
          buyuk: 'Her şeyi tutanağa geçirttin. Artık bu bir kayıt.' },
        { t: 'Bir şey söyleme. Denetim kendi kendine sonuçlansın.', to: 'e2c', set: 'k5_denetim_sus', varsayilan: true,
          buyuk: 'Sustun. Tutanakta senin anlattığın hiçbir şey yok.' }] },

    e2b: { set: 'kafe', on: ['kerem', 'riza'], lines: [
      [N, 'Sen anlattıkça Kerem yazıyor; ilk kez yazarken başını kaldırıp sana bakıyor.'],
      [N, 'Kutuyu indirip denetçilerin önüne koyuyorsun. Fişi yanına bırakıyorsun. Denetçi fişi okuyup sesli tekrarlıyor: “Yem fare, canlı, bir adet.”', 'k5_fare_sakla'],
      [N, 'Fareyi parka bıraktığını söylediğinde denetçi kaşlarını çatıyor. Ama fişi okuyunca çatık kaşları yavaşça açılıyor.', 'k5_fare_birak'],
      [N, 'Emre’nin sabah çektiği tahta fotoğrafını da uzatıyorsun. Denetçi çizime bakıp saatini soruyor; gece çizildiğini not ediyor.', 'tahta_cek'],
      [N, 'Denetçi köşe tuğlasının yanındaki sıvayı kürdanla deliyor. Sıva yumuşak, delik yeni.'],
      ['kerem', 'Tutanağa yazıyorum: İhbar asılsız. İşletmeye dışarıdan fare bırakılmış olma ihtimali yüksek. Savcılığa bildirim önerilir.'],
      [N, 'Denetçilerden biri giderken kapıda dönüp “Kırk yıllık dükkânsınız” diyor. “Kırk yılda hakkınızda tek şikâyet yok, kayıtlara baktık.”'],
      [N, 'Kerem’in arabası köşeyi dönerken dükkânın önünde bir taksi duruyor.']],
      next: 'e2d' },

    e2c: { set: 'kafe', on: ['kerem', 'riza', 'sevgul'], lines: [
      [N, 'Denetçi tezgâhın altını, buzdolabının arkasını, rafları tek tek kontrol ediyor. Fare yok.', 'k5_fare_birak'],
      [N, 'Denetçi buzdolabının üstündeki kutuyu görüyor. Kapağı açıp bakıyor, sonra sana. Kimse bir şey söylemiyor.', 'k5_fare_sakla'],
      ['kerem', 'Tutanağa yazıyorum: Denetim sırasında işletmede bir adet canlı fare tespit edildi. Açıklama yapılmadı. Bir hafta sonra tekrar denetim.', 'k5_fare_sakla'],
      ['kerem', 'Tutanağa yazıyorum: Denetimde bulguya rastlanmadı. İhbar sonuçsuz.', 'k5_fare_birak'],
      [N, 'Kerem en son çıkıyor. Kapıda durup sana bakıyor ve bir şey söylemeden gidiyor. Bakışında bir hayal kırıklığı var.'],
      [N, 'Dükkânda sessizlik. Sonra Sevgül Teyze kalkıp kırk yıldır hiç yapmadığı bir şeyi yapıyor: kendi çayını kendi koyuyor.'],
      [N, 'Kerem’in arabası köşeyi dönerken dükkânın önünde bir taksi duruyor.']],
      next: 'e2d' },

    e2d: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Saat on bir buçuk. Taksiden Melis iniyor.'],
      [N, 'Kucağında bir karton kutu var: bir kupa, bir kaktüs, altı yıllık yaka kartı. Kutuyu tezgâha koyup “İlk işsiz günüm” diyor.', 'k4_melis_git'],
      [N, 'Öğle arasında kaçmış; yaka kartı boynunda, gözü saatinde. “On beş dakikam var” diyor. “Denetim nasıl geçti?”', 'k4_melis_sus'],
      ['melis', 'Pet shop fişi sende mi? Kartın son dört hanesi yazıyorsa bir şey yapabilirim. Eski stajyerim o bankada.']],
      ipucu: 'Fiş küçük bir kâğıt. Kimin elinde durduğu, kimin yüzünü göstereceğini değiştirir.',
      choices: [
        { t: 'Fişi Melis’e ver: “Bu kartın sahibini bul.”', to: 'e2e', set: 'melis_fis', guven: { melis: +1 } },
        { t: '“Önce otur, bir tost ye. Fiş bende kalsın.”', to: 'e2e', set: 'melis_tost', guven: { kasa: +1 } },
        { t: '“Melis, bu işten uzak dur. Senin başın yanmasın.”', to: 'e2e', set: 'melis_uzak', guven: { melis: -1 } }] },

    e2e: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Melis fişin fotoğrafını çekip birine yazıyor. “Kart sahibini söylemezler” diyor. “Ama şubenin kamerası başka konu.”', 'melis_fis'],
      [N, 'Melis tostunu yerken bir şey sormuyor. Giderken kapıda dönüp “Fişi kaybetme” diyor.', 'melis_tost'],
      [N, 'Melis bir süre sana bakıyor. “Bunu da sen mi karar vereceksin?” diyor. Çantasını alıp çıkıyor.', 'melis_uzak'],
      [N, 'Telefonun çalıyor. Bilinmeyen bir numara. Altmışlarında, kibar, yorgun bir erkek sesi.']],
      next: 'e3' },

    e3: { set: 'sokak', on: ['riza'], lines: [
      [N, 'Öğlen on iki. Hikmet Bey’in sesini ilk kez duyuyorsun. Kibar, yorgun; bir kiracıyı değil de eski bir öğrencisini arar gibi konuşuyor.'],
      [N, '“Denetimi duydum, geçmiş olsun” diyor. “Size bir orta yol önermek istiyorum: otuz beş bin, altı aylık kontrat. Daha fazlasını yapamam.”'],
      [N, 'Denetimi nereden duyduğunu sormak istiyorsun. Tutanak daha birkaç saat önce imzalandı.'],
      [N, 'Rıza Dayı taburesinden seni izliyor. Kimin aradığını anlamış; yüzü gergin, eli göğsüne gidiyor, sonra geri iniyor.']],
      ipucu: 'Hikmet Bey kibar ama acelesi var. Neden acelesi olduğunu sorabilirsin.',
      choices: [
        { t: '“Otuz beş, ama bir yıl. Ve sözleşme yazılı olsun.” Pazarlık et.', to: 'e3b', set: 'hikmet_pazarlik', guven: { kasa: +1 } },
        { t: '“Hiçbir orta yol yok Hikmet Bey. Kontrat kontrattır.” Kapat.', to: 'e3b', set: 'hikmet_red', guven: { riza: +1 } },
        { t: '“Hikmet Bey, arka kapının yedek anahtarı kimde? Dün gece biri o anahtarla girdi.”', to: 'e3b', set: 'hikmet_yuz', guven: { mahalle: +1 }, delil: 'anahtar' }] },

    e3b: { set: 'sokak', on: ['riza', 'tuncay', 'sevgul'], lines: [
      [N, 'Hikmet Bey bir süre susuyor. “Düşüneyim” diyor ve kapatıyor. Telefonun ekranında konuşma süresi: iki dakika on bir saniye.', 'hikmet_pazarlik'],
      [N, 'Hikmet Bey’in nefesi değişiyor. “Kontrat da bir gün biter” diyor. Sesinde bir kırgınlık var, ama kime olduğunu anlamıyorsun.', 'hikmet_red'],
      [N, 'Hat uzun süre sessiz kalıyor. Sonra Hikmet Bey kısık bir sesle “Anahtar evraklarımın arasındaydı” diyor ve telefonu kapatıyor.', 'hikmet_yuz'],
      [N, 'Saat birde dükkânın önünde bir tur otobüsü duruyor. Bayraklı bir rehberin peşinden otuz kişi iniyor; hepsinin telefonu havada.'],
      [N, 'Rehber tezgâha gelip kibarca soruyor: Rıza Bey videodaki cümleyi bir kez daha söyleyebilir mi? Grup sırf bunun için Sultanahmet’ten gelmiş.'],
      ['riza', 'Hangi cümle? Ben bugün hiçbir şey söylemedim.']],
      ipucu: 'Otuz telefon Rıza Dayı’ya dönük. Ne çekeceklerine sen karar ver.',
      choices: [
        { t: '“Dayı, bir kere söyle. Otuz tost satarız.”', to: 'e3c', set: 'turist_soyle', guven: { kasa: +1, riza: -1 } },
        { t: '“Kusura bakmayın, Rıza Dayı bugün dinleniyor. Tostlarınızı yapalım.”', to: 'e3c', set: 'turist_red', guven: { riza: +1 } },
        { t: 'Gruba dön: “Hep birlikte söyleyelim. Üç deyince: Avokado ne?”', to: 'e3c', set: 'turist_hep', guven: { mahalle: +1 } }] },

    e3c: { set: 'sokak', on: ['riza', 'tuncay', 'sevgul'], lines: [
      [N, 'Rıza Dayı kameraya bakmadan “Avokado ne lan?” diyor. Otuz kişi alkışlıyor; Rıza Dayı alkış bitmeden içeri girip bir süre çıkmıyor.', 'turist_soyle'],
      [N, 'Rehber anlayışla başını sallıyor. Grup otuz kaşarlı tost alıp kaldırımda yiyor; Rıza Dayı taburesinden onlara el sallıyor.', 'turist_red'],
      [N, 'Rehber giderken kartını tezgâha bırakıyor. Haftaya bir grup daha getirecekmiş; bu kez cümle istemeden, yalnızca tost için.', 'turist_red'],
      [N, 'Grubun yarısı videoyu daha otobüse binmeden paylaşıyor. Akşama kadar kasaya otuz tostun parası giriyor, Rıza Dayı’nın yüzü asık.', 'turist_soyle'],
      [N, 'Otuz kişi aynı anda “Avokado ne?” diye bağırıyor. Rıza Dayı kahkahayı basıyor, karşıda Tuncay kepçesini düşürüyor.', 'turist_hep'],
      [N, 'Saat üçte Tuncay karşıdan iki bardak ayranla geliyor. Birini Rıza Dayı’ya uzatıyor. Rıza Dayı yirmi beş yıldır ilk kez Tuncay’ın ayranını alıyor.'],
      ['tuncay', 'Fareyi duydum. Bütün mahalle duydu. Kırk yıllık dükkâna fare bırakmışlar. Kim yaptıysa önce benimle konuşsun.'],
      ['riza', 'Konuşacak kimse yok Tuncay. Bunlar konuşmaz. Bunlar yazar, imzalar, gider.'],
      [N, 'Tuncay ayranının bardağını sıkarken Rıza Dayı’ya bir şey anlatıyor: doksan dokuzda kendi dükkânına da biri gece çöp dökmüş, kim olduğunu hiç bulamamış.'],
      ['riza', 'Bulsan ne yapacaktın?'],
      ['tuncay', 'Bir porsiyon kokoreç verirdim. Utansın diye. Ama bulamadım, kendim yedim.'],
      [N, 'Sevgül Teyze gülüyor, Rıza Dayı da. Ama Rıza Dayı’nın gülüşü yarıda kalıyor; eli yine göğsüne gidiyor.'],
      [N, 'Rıza Dayı ayrandan bir yudum alıyor. Sonra bardağı yavaşça indiriyor ve sana bakıyor.']],
      next: 'e4' },

    e4: { set: 'sokak', on: ['riza', 'tuncay', 'sevgul'], son: true, lines: [
      [N, 'Ayran bardağı Rıza Dayı’nın elinden kaldırıma düşüyor. Plastik bardak kırılmıyor, yuvarlanıyor.'],
      [N, 'Rıza Dayı elini göğsüne bastırıyor. Yüzü önce beyazlıyor, sonra griye dönüyor; bir şey söylemek için ağzını açıyor ama ses çıkmıyor.'],
      [N, 'Tuncay onu düşmeden yakalıyor. Sevgül Teyze bağırarak telefonunu arıyor; eczacı Nermin Hanım tansiyon aletini kapıp koşuyor.'],
      [N, 'Nermin Hanım Rıza Dayı’nın gömlek cebinden dünkü kâğıdı çıkarıyor. “Dün on yediydi” diye bağırıyor telefona. “Kalp hastası, iki ilaç kullanıyor.”', 'tansiyon_olc'],
      ['tuncay', 'Ambulans! Biri ambulans çağırsın! Rıza abi, bana bak!'],
      [N, 'On iki dakika sonra ambulans geliyor. Sedyeye yatırırlarken Rıza Dayı elini gömleğinin cebine sokup bir kâğıt çıkarıyor.'],
      [N, 'Sararmış, dört katlı, kenarları yumuşamış bir kâğıt. Avucuna bırakıp parmaklarını kâğıdın üstüne kapatıyor.'],
      ['riza', 'Yedinci madde. Oku.'],
      [N, 'Ambulansın kapısı kapanıyor. Sirenler Feriköy’ün içinde uzaklaşırken elinde 1998 tarihli bir kira kontratı var.']],
      gelecek: 'Rıza Dayı yoğun bakımda, dükkân sahipsiz ve elindeki sararmış kâğıdın yedinci maddesinde kimsenin aklına gelmeyen bir hak yazıyor.' }
  }
};
