import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 8: "Elektrik Kesildi"
// 2026-12 yeniden yazım; bu bölüme ilk kez görev ve mini oyunlar eklendi (g8sira, g8ara). Kanon: docs/DUKKAN_KANON.md
// Mekânlar: sokak, apartman (Şükrü Hoca'nın merdiveni), kafe, ev (annenin evi).
// KARAKTERLER: sevgul, melis, ozan, tuncay, kerem, emre, riza, anne, cansu.
// Okunan önceki bayraklar: k7_kavanoz_ortak / borc / red, k7_cansu_dinle / k7_cansu_red, k2_emre_al, k6_plan_cansu, ozan_af,
//   ozan_polis, k5_denetim_anlat.
// Büyük kararlar: k8_plaza_dusun / k8_plaza_red (h1c), k8_cansu_guven / k8_cansu_guvenme (h4).
// Sonraki bölümlerin okuduğu küçük bayraklar: ozan_dinle.

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  gorevler: [
    { id: 'd8_isik', ad: 'Gece festivali', alt: 'Yirmi dokuz günde on buçuk milyon. Bu gece festivalde ışıklar yanık kalmalı.',
      adimlar: [{ id: 'kapi', ad: 'Kapı kapı hisse topla' }, { id: 'jenerator', ad: 'Tuncay’ın jeneratörünü çalıştır' }, { id: 'vana', ad: 'Gaz vanasındaki izi bul' }], gerek: 2,
      odul: { guven: { kasa: +1 }, not: 'Kasan nefes aldı · sezon ipucu: vananın mührünü kesen, arka avluya anahtarla giriyor.' } }],
  onceki: [
    ['Rıza Dayı ameliyattan çıktı. İlk sorduğu şey dükkândı.'],
    ['Tuncay’ın kavanozunu ortaklık olarak aldın. Tabelaya onun adı da yazılacak.', 'k7_kavanoz_ortak'],
    ['Tuncay’ın kavanozunu borç olarak aldın.', 'k7_kavanoz_borc'],
    ['Tuncay’ın kavanozunu geri verdin. Kapağı açık duruyor.', 'k7_kavanoz_red'],
    ['TostLab’in sözleşmesi tezgâhının altında duruyor.', 'k7_cansu_dinle'],
    ['Cansu’ya kapıyı kapattın. “Müdürüm kişisel alır” dedi.', 'k7_cansu_red'],
    ['Satış bildirimi geldi: on milyon beş yüz bin. Yirmi dokuz gün.']],
  nodes: {
    g8soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Bir sokak boyunca iki kaldırımın arasına gerilmiş ampuller yanıyor ve yüzlerce kişi masalarda tost yiyor.'],
      [N, 'Bir kadın megafonla rakamları okuyor; bir tahtada tebeşirle yazılmış bir sayı her saat büyüyor.'],
      [N, 'Sonra bütün ampuller aynı anda sönüyor. Karanlıkta yalnızca birinin kahkahası duyuluyor, sonra o da kesiliyor.']],
      next: 'h0' },

    h0: { set: 'sokak', bolum: 'Bölüm 8 · Elektrik Kesildi', on: ['sevgul', 'melis'], lines: [
      [N, 'Yirmi dokuz gün, on milyon beş yüz bin lira. Melis’in sayacı iki milyon dolayında duruyor; kapıya bir kara tahta asmış, her akşam güncelliyor.'],
      [N, 'Sevgül Teyze bir liste yapmış: Feriköy’ün bütün kapıları sokak sokak, apartman apartman. Yanına kimin ne kadar verebileceğini de yazmış, kurşun kalemle.'],
      ['sevgul', 'Bugün bir yerden başlayacağız. Her yere birden gidemeyiz, ayaklarım yetmez.'],
      ['melis', 'Rezidanslar büyük hisse alır, hızlı da. Emekliler az verir ama hepsi verir. Esnaf da birbirini çeker.']],
      ipucu: 'Kimin kapısını önce çaldığın, kimin dükkânı olacağını da belirler.',
      choices: [
        { t: 'Rezidanslar. Hızlı para, büyük hisseler.', to: 'h0b', set: 'kapi_rezidans', guven: { kasa: +1 }, adim: 'd8_isik.kapi' },
        { t: 'Emekliler. Kırk yıllık müşteriler. Önce onların izni.', to: 'h0b', set: 'kapi_emekli', guven: { mahalle: +1, riza: +1 }, adim: 'd8_isik.kapi' },
        { t: 'Esnaf. Berber, eczacı, fırıncı. Bir dükkân bir dükkâna yardım eder.', to: 'h0b', set: 'kapi_esnaf', guven: { mahalle: +1 }, adim: 'd8_isik.kapi' }] },

    h0b: { set: 'apartman', on: ['sevgul'], lines: [
      [N, 'Rezidansın lobisinde güvenlik görevlisi sizi içeri almıyor. Sevgül Teyze görevliye annesinin adını soruyor; annesi Feriköylü çıkıyor ve kapı açılıyor.', 'kapi_rezidans'],
      [N, 'Emekliler kapıyı açınca önce Rıza Dayı’nın sağlığını soruyor, sonra çekmeceden zarf çıkarıyor. Kimi iki yüz lira veriyor, kimi bin.', 'kapi_emekli'],
      [N, 'Berber Kâmil tıraş makinesini bırakıp kasasını açıyor. “Bin” diyor. “Ama ben Rıza’ya kırk yıl bedava tıraş ettim, onu da hisseye say.”', 'kapi_esnaf'],
      [N, 'Akşama doğru son bir apartman kalıyor: asansörsüz, beş katlı. Sevgül Teyze her sahanlıkta bir dakika durup soluklanıyor.'],
      [N, 'Dördüncü katta kapıda bir isim var: “Şükrü Kaya, emekli öğretmen.” Rıza Dayı’nın veresiye defterinde dört aydır bu ad yazıyor.'],
      [N, 'Kapıyı açan adam seksenlerinde, hırkası düğmeli. Elinde bir zarf var ve zarfı uzatırken eli titriyor.'],
      ['sevgul', 'Şükrü Hoca, sen dört aydır tost borçlusun. Rıza bilmiyor sanma, biliyor. Zarfı kendine sakla.']],
      next: 'h0c' },

    h0c: { set: 'apartman', on: ['sevgul'], lines: [
      [N, 'Şükrü Hoca zarfı geri çekmiyor. “Borcumu ödemiyorum” diyor. “Hisse alıyorum. Bir öğretmen borcunu hisseyle öder.”'],
      [N, 'Zarfın içinden iki bin lira ve küçük bir not çıkıyor: “Rıza’nın Yeri’ne. Kırk yıldır her sabah. Şükrü.”'],
      [N, 'Veresiye defterini çantandan çıkarıyorsun. Şükrü Hoca’nın sayfası dört aylık, toplam üç bin iki yüz lira.'],
      [N, 'Bir alt satırda Nuri Bey’in adı var, üstü çizili. Kartı çıktığı sabah gelip ödemişti.', 'veresiye_nuri'],
      [N, 'Defterin son satırını sen kapatmıştın: “Veresiye yok.” Şükrü Hoca’nın sayfası ondan önce açılmış, hâlâ açık.', 'veresiye_yok']],
      ipucu: 'Rıza Dayı kırk yıl bu defteri tuttu, ama kimseye göstermedi.',
      choices: [
        { t: 'Veresiye sayfasını Şükrü Hoca’nın önünde yırt: “Borç yok, hisse var.”', to: 'h0d', set: 'veresiye_sil', guven: { mahalle: +1, kasa: -1 } },
        { t: 'Zarfı al ve deftere yaz: “Borç kapandı, fazlası hisse.”', to: 'h0d', set: 'veresiye_yaz', guven: { kasa: +1 } }] },

    h0d: { set: 'sokak', on: ['kerem', 'sevgul'], lines: [
      [N, 'Şükrü Hoca’nın apartmanından çıkarken sokağın başında beyaz zabıta arabasını görüyorsun. Kerem içinde, motoru kapatmış, telefonuna bakıyor.'],
      [N, 'Camı indiriyor. Yüzü yorgun; bugün müdürlüğe çağrılmış.'],
      ['kerem', 'Müdür “Feriköy’de çok vakit geçiriyorsun” dedi. Festival, gece nöbetleri, tutanak. Güzergâhımı değiştirmeyi düşünüyormuş.'],
      ['kerem', 'Yanlış bir şey yapmadım. Ama kural kuraldır. Görüntü de bir kuraldır.']],
      ipucu: 'Kerem bu sokağı kendi isteğiyle güzergâh yaptı. Onu burada tutacak ya da gönderecek olan sensin.',
      choices: [
        { t: '“Müdürüne mahalle adına bir teşekkür dilekçesi yazalım. Herkes imzalasın.”', to: 'h0e', set: 'kerem_dilekce', guven: { kerem: +1, mahalle: +1 } },
        { t: '“O zaman bir süre gelme Kerem. Senin işin benim dükkânımdan önemli.”', to: 'h0e', set: 'kerem_uzak', guven: { riza: +1 } },
        { t: '“Müdürünü bir tosta çağır. Kendi gözüyle görsün.”', to: 'h0e', set: 'kerem_mudur', guven: { mahalle: +1 } }] },

    h0e: { set: 'sokak', on: ['kerem', 'sevgul'], lines: [
      [N, 'Sevgül Teyze dilekçeyi o gece yazdırıyor; sabaha kırk iki imza toplanıyor. En altta Rıza Dayı’nın titrek imzası var.', 'kerem_dilekce'],
      [N, 'Kerem bir süre direksiyona bakıyor. “Haklısınız” diyor; sesi kırgın. Arabayı çalıştırıp gidiyor.', 'kerem_uzak'],
      [N, 'Kerem gülmeye başlıyor. “Müdür kokoreççidir” diyor. “Tuncay’a giderse bizim tost unutulur.”', 'kerem_mudur'],
      [N, 'Araba köşeyi dönüyor. Sevgül Teyze bastonuna dayanıp “Hadi” diyor. “Daha bir sokak var, ayaklarım daha bitmedi.”']],
      next: 'h1' },

    h1: { set: 'sokak', mood: 'gece', on: ['ozan'], lines: [
      [N, 'Dükkânın önüne döndüğünde biri bekliyor: kaldırımın kenarında, kapüşonlu, başı önde. Ozan.'],
      [N, 'Kapüşonunu indiriyor. Saçında jöle yok, bir haftada beş yaş yaşlanmış gibi.'],
      ['ozan', 'Bir şey söyleyeceğim, sonra gideceğim. Şirketten çıkarıldım. Ama gitmeden önce bir mesaj gördüm.', '!ozan_polis'],
      ['ozan', 'Savcılık ifademi aldı. Şirket beni hemen çıkardı. Ama gitmeden önce bir mesaj gördüm.', 'ozan_polis'],
      ['ozan', 'Yarın gece festivaldeymişsiniz. Elektriği kesecekler. Pano yan duvarda, birini gönderdiler, fotoğrafını çekti.'],
      [N, 'Telefonundaki festival fotoğrafını açıp uzatıyorsun. Ozan bir bakışta tanıyor: “Bu o. Benim yerime gelen.”', 'askili_foto'],
      [N, 'Ozan cebinden bir anahtar çıkarıyor. Arka avlunun yedek anahtarı; Hikmet Bey’in dosyasından aldığı.'],
      ['ozan', 'Bunu da geri vermem lazım. Ama dayıma veremem. Size veriyorum.']],
      ipucu: 'Ozan bir kez yalan söyledi. Bu kez doğru söylüyor olabilir.',
      choices: [
        { t: 'Anahtarı al: “Teşekkürler Ozan. Neden yapıyorsun bunu?”', to: 'h1b', set: 'ozan_dinle', guven: { mahalle: +1 } },
        { t: '“Sana inanmıyorum Ozan. Git.” Anahtarı alma.', to: 'h1b', set: 'ozan_kov', guven: { riza: +1 } }] },

    h1b: { set: 'sokak', mood: 'gece', on: ['ozan', 'tuncay'], lines: [
      ['ozan', 'Çünkü Rıza Amca bana tost yapardı. Ben küçükken. Parasını dayım öderdi ama Rıza Amca hep bir dilim fazla kaşar koyardı.', 'ozan_dinle'],
      [N, 'Ozan anahtarı avucuna bırakıp karanlıkta uzaklaşıyor. Anahtar soğuk, ucu biraz eğri.', 'ozan_dinle'],
      [N, 'Ozan anahtarı cebine geri koyuyor. Bir an bekliyor, sonra başını sallayıp gidiyor. Ama söyledikleri kafanda kalıyor: pano, yan duvar.', 'ozan_kov'],
      [N, 'Tuncay karşıdan geliyor; Ozan’ı görmüş. “Bu çocuk mu?” diyor. “Fare çocuğu mu?” Anlattıklarını anlatıyorsun.'],
      ['tuncay', 'Elektrik mi keseceklermiş? Benim bir jeneratörüm var. Doksan dokuzda deprem için aldım, bir kere bile çalıştırmadım.'],
      ['tuncay', 'Yarın deneriz. Çalışırsa çalışır. Çalışmazsa mum yakarız, Rıza abinin annesi gibi.']],
      next: 'h1c' },

    h1c: { set: 'kafe', on: ['melis', 'emre'], soru: 'Selçuk Bey’e ne diyeceksin?', lines: [
      [N, 'Ertesi sabah dükkân bir operasyon merkezine dönmüş. Melis kasada, Emre tezgâhta, Albay kapıda nöbette.'],
      [N, 'Kapıdan okul önlüklü Defne giriyor. Makbuzunu tezgâha koyuyor, sonra kumbarayı yeniden uzatıyor: “Bu da ikinci hisse.”', 'kumbara_iade'],
      [N, 'Telefonun çalıyor. Ekranda bir isim: Selçuk Bey. Eski müdürün.'],
      [N, 'Selçuk Bey videoyu görmüş, festivali görmüş. “Esnaf deneyimi olan bir iletişim direktörü” arıyorlarmış. Maaş eskisinin iki katı, yirmi ikinci kat.'],
      [N, 'Melis tezgâhın öbür ucundan sana bakıyor. Kimin aradığını anlamış.'],
      ['emre', 'Patron, sen gidersen dükkânı ben mi açacağım?', 'k2_emre_al'],
      [N, 'Selçuk Bey cevap bekliyor. Hattın arkasında, bir toplantı odasından “sinerji” kelimesi duyuluyor.']],
      ipucu: 'Bu kapı bir kez açıldı. Kapatırsan bir daha açılmayabilir.',
      choices: [
        { t: '“Düşüneceğim Selçuk Bey. Bir ay sonra arayın.”', to: 'h1d', set: 'k8_plaza_dusun', if: 'k2_emre_al', guven: { kasa: +1 },
          buyuk: 'Plazaya dönüş kapısını aralık bıraktın. Emre bunu duydu.' },
        { t: '“Teşekkürler ama hayır. Benim yerim burası.”', to: 'h1d', set: 'k8_plaza_red', guven: { riza: +1, mahalle: +1 },
          buyuk: 'Plazaya kesin olarak hayır dedin.' }] },

    h1d: { set: 'kafe', on: ['melis', 'emre'], lines: [
      [N, 'Telefonu kapatınca Emre bir şey demiyor, latte’sini yapmaya devam ediyor. Fincanın içinde ilk kez düzgün bir kalp çıkıyor.', 'k8_plaza_dusun'],
      ['melis', 'Bir ay sonra mı? Bir ay sonra bu dükkân ya senin olur ya kimsenin.', 'k8_plaza_dusun'],
      [N, 'Melis başını eğip tablosuna dönüyor ama gülümsediğini görüyorsun. Emre semaverin yanında bir dans figürü yapıyor.', 'k8_plaza_red'],
      ['melis', 'Elektrik meselesi. Geçen sefer makine yandı. Bu sefer Tuncay’ın jeneratörünü önceden deneyelim, gece panik yapmayalım.'],
      [N, 'Tam o sırada Emre’nin telefonu art arda titriyor. Emre ekrana bakıp yüzünü buruşturuyor.']],
      next: 'h1e' },

    h1e: { set: 'kafe', on: ['emre', 'melis'], lines: [
      ['emre', 'Videolarıma şikâyet gelmiş. “Marka ihlali.” “Rıza’nın Klasikleri” diye bir marka varmış, TostLab adına tescilli.'],
      [N, 'Melis laptopunu açıp marka sorgusuna bakıyor. Başvuru, Rıza Dayı’nın videosunun yayınlandığı hafta yapılmış.'],
      ['melis', 'Rıza Dayı’nın adını tabelada kullanmaya devam edersen bir gün bize de yazarlar. Dükkânın adı hiç tescil edilmemiş.'],
      [N, 'Emre’nin üç videosu çoktan kaldırılmış. Rıza Dayı’nın “Avokado ne lan?” videosu da onların arasında.']],
      ipucu: 'Rıza Dayı’nın adı kırk yıldır tabelada. Kâğıt üstünde kimin olacağı bugün belli olacak.',
      choices: [
        { t: '“Melis, bugün ‘Rıza’nın Yeri’ için marka başvurusu yap. Parası benden.”', to: 'h1f', set: 'marka_basvuru', guven: { kasa: -1, riza: +1 } },
        { t: 'Emre’nin yayınında anlat: “Bir dedenin adını çaldılar.”', to: 'h1f', set: 'marka_yayin', guven: { mahalle: +1 } },
        { t: '“Uğraşmayalım. Emre, Rıza Dayı’nın adını kullanma bir süre.”', to: 'h1f', set: 'marka_sil', guven: { kasa: +1 } }] },

    h1f: { set: 'kafe', on: ['emre', 'melis'], lines: [
      [N, 'Melis formu yirmi dakikada dolduruyor. Başvuru numarası ekranda çıkınca çıktısını alıp tezgâhın camının altına koyuyor.', 'marka_basvuru'],
      [N, 'Emre yayını kepengin önünde açıyor. Bir saatte kırk bin kişi TostLab’in sayfasına “Rıza’nın adı Rıza’nındır” yazıyor.', 'marka_yayin'],
      [N, 'Emre başını sallıyor ama bir şey demiyor. Akşama kadar hiçbir şey paylaşmıyor; halka ışığı kapalı duruyor.', 'marka_sil'],
      [N, 'Öğleden sonra dört buçukta iki dükkânın arasındaki dar arka avludasınız. Çamaşır ipleri, kırık bir sandalye, bir de brandanın altında Tuncay’ın jeneratörü.']],
      next: 'g8sira' },

    g8sira: { set: 'sokak', on: ['tuncay'], lines: [
      [N, 'Tuncay brandayı kaldırıyor. Jeneratör yeşil boyalı, üstünde 1999 tarihli bir etiket var ve kullanım kılavuzu Almanca.'],
      ['tuncay', 'Kılavuzu okuyamıyorum. Ama satıcı bana göstermişti. Bir sırası vardı. Sırayı şaşırırsan bir daha çalışmaz, öyle demişti.']],
      ipucu: 'Önce yakıt, sonra hava. İp en son çekilir; şalter de makine ısındıktan sonra.',
      oyun: { tur: 'sira', soru: 'Tuncay’ın jeneratörünü çalıştır.', hata: 3, kartlar: [
        'Yakıt musluğunu aç', 'Jikle kolunu kapat', 'İpi sert ve kısa çek', 'Jikleyi yavaşça aç', 'Şalteri kaldır'],
        sonucMetni: { dogru: 'Jeneratör öksürüyor, titriyor ve sonunda homurdanarak çalışıyor. Tuncay iki elini havaya kaldırıyor: “Yirmi beş yıl!”', yanlis: 'Jeneratör bir kez öksürüp susuyor. Tuncay bujiyi söküp kendisi uğraşıyor; akşama ancak yetişecek.' } },
      choices: [
        { t: 'Jeneratörü çalıştırdın.', to: 'h2', sonuc: 'dogru', set: 'g8_jenerator_hazir', adim: 'd8_isik.jenerator', guven: { mahalle: +1 } },
        { t: 'Jeneratör inat etti.', to: 'h2', set: 'g8_jenerator_inat' }] },

    h2: { set: 'sokak', mood: 'gece', on: ['sevgul', 'tuncay', 'kerem', 'melis'], lines: [
      [N, 'Akşam sekiz. Gece festivali başlıyor. İki kaldırım arasına gerilmiş ampuller yanıyor, Tuncay’ın hoparlöründen eski bir düğün şarkısı çalıyor.'],
      [N, 'Melis kara tahtayı kaldırımın ortasına kurmuş, her saat başı rakamı tebeşirle güncelliyor: üç milyon, üç buçuk, dört.'],
      [N, 'Kalabalığın arasında göbekli bir adam ikinci porsiyon kokoreçini yiyor: Kerem’in müdürü. Kerem ona bir tost götürüp yanına oturuyor.', 'kerem_mudur'],
      [N, 'İki ampulün arasına biri bir çarşaf asmış. Üstünde boyayla yazılmış: “Rıza’nın adı Rıza’nındır.”', 'marka_yayin'],
      [N, 'Tezgâhın camının altında marka başvurusunun çıktısı duruyor. Rıza Dayı’nın adı kırk yıl sonra bir kâğıda yazılmış.', 'marka_basvuru'],
      [N, 'Panonun yanında Kerem nöbet tutuyor. Üniformasını giymiş, bu gece görevde olduğunu söylüyor, ama kimse görevlendirmemiş.', 'ozan_dinle'],
      [N, 'Panonun kapağına bir mühür bandı yapıştırılmış. Kerem festivalde o adamı gördüğünden beri gözü orada.', 'askili_kerem'],
      [N, 'Saat on biri yirmi geçe bütün ampuller birden sönüyor. Hoparlör susuyor; karanlıkta bir bardak kırılıyor.'],
      ['sevgul', 'Kimse yerinden kalkmasın! Rıza’nın annesi elektriksiz tost yapardı, biz de yaparız!'],
      [N, 'Panonun yanında bir gölge kıpırdıyor ve arka sokağa doğru koşuyor. Elinde bir şey parlıyor; bir pense olabilir.']],
      ipucu: 'Karanlık uzarsa kalabalık dağılır. Kalabalık dağılırsa sayaç durur.',
      choices: [
        { t: '“Tuncay abi! Jeneratör!”', to: 'h2b', set: 'karanlik_jenerator', if: 'g8_jenerator_hazir', guven: { mahalle: +1 } },
        { t: '“Tuncay abi! Jeneratörü bir daha dene!”', to: 'h2b', set: 'karanlik_inat', if: '!g8_jenerator_hazir', guven: { kasa: -1 } },
        { t: 'Masalardaki mumları yak, tavayı al: “Bu gece eski usul tost.”', to: 'h2b', set: 'karanlik_mum', guven: { mahalle: +2, riza: +1 } },
        { t: 'Kerem’le birlikte gölgenin peşinden arka sokağa koş.', to: 'h2b', set: 'karanlik_kovala', guven: { kerem: +1 } }] },

    h2b: { set: 'sokak', mood: 'gece', on: ['tuncay', 'kerem', 'sevgul'], lines: [
      [N, 'Tuncay avluya koşuyor. Bir dakika sonra jeneratörün homurtusu duyuluyor ve ampuller birer birer yanıyor. Kalabalık tezahürat yapıyor.', 'karanlik_jenerator'],
      [N, 'Tuncay avluya koşuyor ama jeneratör bir kez öksürüp susuyor. Kalabalık ampullerin altında, karanlıkta bekliyor. Sonra biri masadaki mumu yakıyor, ardından bir başkası.', 'karanlik_inat'],
      [N, 'Mumlar masadan masaya yanıyor. Rıza Dayı’nın annesinin ütüsü yeniden tavanın üstünde; sokak bir anda seksenlerin bir yaz gecesine dönüyor.', 'karanlik_mum'],
      [N, 'Kerem’le arka sokağa koşuyorsunuz. Gölge motosiklete atlayıp gidiyor, ama yere bir pense düşürüyor. Kerem penseyi mendiliyle alıp poşete koyuyor.', 'karanlik_kovala'],
      [N, 'Gölge sokak lambasının altından geçerken sırtındaki turuncu askıları görüyorsun. Festivalde peşinden yürüdüğün adam.', 'askili_takip'],
      ['kerem', 'Bunu tutanağa yazarım. Panonun kablosu kesilmiş. Pense de burada.', 'karanlik_kovala'],
      [N, 'Festival gece yarısına kadar sürüyor. Melis’in tahtasında sayı beş milyona yaklaşıyor.'],
      [N, 'Gece yarısı bir taksi duruyor. Kapısı açılıyor; önce bir baston, sonra bir terlik, sonra hastane önlüğünün üstüne giyilmiş bir yelek görünüyor.'],
      ['sevgul', 'Rıza! Sen deli misin? Doktor ne dedi?']],
      next: 'h2c' },

    h2c: { set: 'sokak', mood: 'gece', on: ['riza', 'sevgul', 'tuncay'], lines: [
      ['riza', 'Doktor uyu dedi. Uyuyamadım. Yayında gördüm, ışıklar söndü. Kalktım geldim.'],
      [N, 'Rıza Dayı taburesine yürüyor, oturuyor ve sokağa bakıyor. Ampuller, masalar, yüzlerce kişi. Kırk yılda bu sokağı hiç bu kadar kalabalık görmemiş.'],
      ['riza', 'Bu kadar insan benim için mi? Benim bir tost dükkânım var sadece.'],
      [N, 'Annen arkadaki taksiden iniyor; hem kızgın hem gözleri dolu. “Yarım saat” diyor. “Sonra hastaneye geri dönüyor.”'],
      [N, 'Yarım saat bir saate, bir saat iki saate dönüyor. Rıza Dayı taburesinden kalkmıyor.']],
      next: 'h2e' },

    h2e: { set: 'sokak', mood: 'gece', on: ['riza', 'sevgul', 'tuncay', 'anne'], lines: [
      [N, 'Gece biri geçiyor. Annen saatine üçüncü kez bakıyor; Rıza Dayı kalkmamak için bastonunu kaldırım taşlarının arasına sıkıştırmış.'],
      [N, 'Nöbetçi hemşire aramış. Annen telefonu sana uzatıyor; hemşirenin sesi sert: “Bir saate yatağında değilse sorumluluk sizde.”'],
      ['riza', 'Beni geri mi çağırıyorlar? Ben zaten kaçmışım, daha ne?']],
      ipucu: 'Rıza Dayı’yı bu tabureden kimse kaldıramaz. Belki kaldırmak değil, ikna etmek lazım.',
      choices: [
        { t: 'Taburenin yanına çömel: “Dayı, kepengi ben indireceğim. Sen hastaneye, ben buraya. Söz.”', to: 'h2f', set: 'riza_ikna', guven: { riza: +1 } },
        { t: 'Sevgül Teyze’ye göz kırp. Bu işi o bilir.', to: 'h2f', set: 'riza_sevgul', guven: { mahalle: +1 } },
        { t: 'Tuncay’la tabureyi Rıza Dayı’yla birlikte kaldırıp taksiye taşı.', to: 'h2f', set: 'riza_tasi', guven: { riza: -1, mahalle: +1 } }] },

    h2f: { set: 'sokak', mood: 'gece', on: ['riza', 'sevgul', 'tuncay', 'anne'], lines: [
      [N, 'Rıza Dayı kepengin anahtarını cebinden çıkarıp avucuna bırakıyor. “Okşayarak indir” diyor ve taksiye kendi yürüyor.', 'riza_ikna'],
      [N, 'Sevgül Teyze Rıza Dayı’nın kulağına bir şey fısıldıyor. Rıza Dayı kızarıp kalkıyor; ne dediğini ikisi de söylemiyor.', 'riza_sevgul'],
      [N, 'Tuncay’la tabureyi kaldırıyorsunuz. Rıza Dayı taburenin üstünde taksinin kapısına kadar söyleniyor; sokak alkışlıyor.', 'riza_tasi'],
      [N, 'Taksi uzaklaşırken annen camdan elini sallıyor. Ampuller hâlâ yanıyor; Melis tahtadaki rakamı bir kez daha siliyor.']],
      next: 'h2d' },

    h2d: { set: 'ev', mood: 'gece', on: ['anne', 'melis'], lines: [
      [N, 'Gece ikide annenin mutfağında festivalin kasası sayılıyor. Bozukluklar, onluklar, yüzlükler ve birkaç döviz; biri bir avuç euro bırakmış.'],
      ['anne', 'Beş milyon iki yüz bin. Otuz yıl bankada çalıştım, bir gecede bu kadar bozukluk görmedim.'],
      ['melis', 'Bir de havaleler var. Almanya’dan, Kars’tan, İzmir’den. Biri açıklamaya “emekli tostunun hatırına” yazmış.'],
      [N, 'Annen deftere ayrı bir satır ekliyor: “Defne, 3-B. İki yüz on dört lira, bir düğme.” Düğmeyi de defterin arasına koyuyor.', 'kumbara_say'],
      [N, 'Annen sayıyı deftere yazıyor, altını iki kez çiziyor. Sonra gözlüğünü çıkarıp masaya bırakıyor.'],
      ['anne', 'Abim bu gece hastaneden kaçtı. Doktor beni arayıp azarladı. Ben de “Ne yapayım, dükkânı orada” dedim.'],
      [N, 'Melis gülüyor, annen de. Sabah altıda kepengi açman gerekiyor ve uyumak için iki saatin var.']],
      next: 'h3' },

    h3: { set: 'kafe', mood: 'safak', lines: [
      [N, 'Sabah altı. İki saat uyumuşsun. Kepengi açıp semaverin altındaki ocağı yakmaya çalışıyorsun.'],
      [N, 'Ocak yanmıyor. Çakmağı bir kez, iki kez çakıyorsun. Gaz yok, hiç. Semaver sessiz.'],
      [N, 'Tezgâhın altındaki gaz vanasına bakıyorsun. Vana kapalı. Ama vanayı akşam sen açık bıraktın, eminsin.']],
      next: 'g8ara' },

    g8ara: { set: 'kafe', mood: 'safak', lines: [
      [N, 'Emekliler yedide gelecek. Çaysız bir sabah Feriköy’de bir dükkânın sonu olabilir. Ama önce vanaya kimin dokunduğunu anlamalısın.']],
      ipucu: 'Gaz şirketinin vanalarında bir mühür olur. Mührün yanında da hep bir iz kalır.',
      oyun: { tur: 'ara', soru: 'Gaz vanasına kim dokundu? İzi bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Gri sandalyenin arkası', t: 'Gri sandalyenin arkasından geçen gaz borusu tezgâhın altındaki vanaya iniyor. Vananın mührü kesilmiş ve yeniden yapıştırılmış. Yapıştırıcı daha kurumamış.' },
          { yer: 'duvar', ad: 'Beyaz duvar', t: 'Beyaz duvardaki havalandırma deliğinden arka avluya bakılıyor. Vanaya dışarıdan, avludan uzun bir maşayla ulaşılabiliyor; duvarda taze çizikler var.' },
          { yer: 'raf', ad: 'Asma kattaki masa', bos: true, t: 'Asma kattaki masada yedek bir çakmak. Gaz yoksa çakmak da bir işe yaramıyor.' },
          { yer: 'menu', ad: 'Askılık', bos: true, t: 'Askılıktaki kara tahtada Melis’in dünkü rakamı. Biri gece altına bir şey eklememiş, şükür.' },
          { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Kanepenin altında Rıza Dayı’nın dün geceden kalan terliği. Taksiye tek ayakla binmiş.' }],
        sonucMetni: { tamam: 'Kesik bir mühür ve avludan uzanan bir iz. Biri bu vanaya dışarıdan, gece dokundu.', eksik: 'Vanayı açıyorsun ve çay demleniyor. Ama mühre dikkatle bakmadın.' } },
      choices: [
        { t: 'Kesik mührü buldun.', to: 'h3b', sonuc: 'tamam', delil: 'vana', adim: 'd8_isik.vana', set: 'g8_muhur' },
        { t: 'Vanayı açtın, çay demlendi.', to: 'h3b', set: 'g8_muhur_yok' }] },

    h3b: { set: 'kafe', on: [], lines: [
      [N, 'Mührün her açısından fotoğraf çekip vanayı açıyorsun. Saat yedide emekliler geldiğinde çay demde; kimse bir şey fark etmiyor.', 'g8_muhur'],
      [N, 'Vanayı açıyorsun, çay yetişiyor. Ama kafanın bir köşesinde vanayı kimin kapattığı sorusu duruyor.', 'g8_muhur_yok'],
      [N, 'Albay emeklilerin çayını dağıtırken arka kapıya bakıyor. “Vanaya avludan ulaşılıyor” diyor. “Avlunun anahtarı kimde?”'],
      [N, 'Ozan’ın getirdiği yedek anahtar çekmecende. Ama bir anahtar daha olup olmadığını kimse bilmiyor.', 'ozan_dinle'],
      [N, 'Necmettin Bey gazetesinin arkasından “Kilitçi Hasan dokuzda açar” diyor. “Gaz şirketi de öğlene gelir.”']],
      ipucu: 'Vanayı kapatan bu gece de gelebilir. Ona hangi kapıyı kapatacağını seç.',
      choices: [
        { t: 'Kilitçi Hasan’ı çağır, avlunun kilidini bugün değiştir.', to: 'h3c', set: 'kilit_degis', guven: { kasa: -1 } },
        { t: 'Gaz şirketini ara: kesik mühür için tutanak tutulsun.', to: 'h3c', set: 'vana_tutanak', guven: { kerem: +1 } },
        { t: '“Albayım, bu vana artık sizin karakolunuz.”', to: 'h3c', set: 'vana_albay', guven: { mahalle: +1 } }] },

    h3c: { set: 'kafe', on: ['cansu'], lines: [
      [N, 'Kilitçi Hasan dokuzu beş geçe geliyor. Eski kilidi sökünce içinden pas değil, yeni yağ kokusu çıkıyor; biri yakın zamanda yağlamış.', 'kilit_degis'],
      [N, 'Gaz şirketinin görevlisi mührü büyüteçle inceleyip tutanağa “dışarıdan müdahale” yazıyor. Bir kopyasını sana bırakıyor.', 'vana_tutanak'],
      [N, 'Albay avluya bir tabure çekip vananın yanına oturuyor. “Benim nöbetimde kimse geçmez” diyor ve gazetesini açıyor.', 'vana_albay'],
      [N, 'Saat onda dükkânın önünde siyah bir araba duruyor. Cansu iniyor; yalnız, elinde tablet yok, gözleri şiş.'],
      [N, 'Tezgâha oturup bir çay istiyor. Bir süre sana bakıyor, sonra çantasından telefonunu çıkarıp ekranı sana çeviriyor.'],
      ['cansu', 'Bunları görmeniz lazım. Müdürüm ile Ozan arasındaki yazışmalar. Fare, yorumlar, kablo, elektrik. Hepsi. Benim haberim yoktu, yemin ederim.'],
      ['cansu', 'Bir şey daha. Fiyatı neden on buçuğa çıkardık, biliyor musunuz? Siz yetiştiremeyesiniz diye. Hikmet Bey’e başka bir şey söylemediler.']],
      next: 'h4' },

    h4: { set: 'kafe', on: ['cansu', 'riza'], soru: 'Cansu’ya güvenecek misin?', lines: [
      [N, 'Cansu’nun elleri çay bardağının etrafında titriyor. Bir büyüme müdürü, bir tost dükkânında, sabahın onunda ağlamamaya çalışıyor.'],
      ['cansu', 'Yüzü bir tost paketine çizilen adamın kalbi iki kere durdu. Ben o slaytı hazırladım. Bunu taşıyamıyorum.'],
      ['riza', 'Kızım, o bıyık sağa değil sola kıvrıktır. Bari onu düzelt.', 'k4_riza_anlat'],
      [N, 'Rıza Dayı taburesinden sana bakıyor, bekliyor. Kararı yine sana bırakıyor.'],
      [N, 'Bu mesajlar mahkemede de Hikmet Bey’in salonunda da her şeyi değiştirebilir. Ama Cansu daha geçen hafta Rıza Dayı’yı bir pakete çizdi.']],
      ipucu: 'Cansu’ya güvenmek, onun da hikâyeye girmesi demek.',
      choices: [
        { t: '“Sana güveniyorum Cansu. Bu mesajları birlikte Hikmet Bey’e götürelim.”', to: 'h4b', set: 'k8_cansu_guven', guven: { kasa: +1 },
          buyuk: 'Cansu’ya güvendin. Artık senin tarafında.' },
        { t: '“Teşekkürler. Mesajların fotoğrafını bırak ve git. Gerisini ben yaparım.”', to: 'h4b', set: 'k8_cansu_guvenme', guven: { riza: +1 },
          buyuk: 'Cansu’ya güvenmedin. Mesajlar sende, Cansu yalnız.' }] },

    h4b: { set: 'sokak', mood: 'gece', on: ['riza', 'anne', 'sevgul', 'tuncay'], son: true, lines: [
      [N, 'Cansu ağlayarak gülüyor ve elini uzatıyor. Telefonundaki bütün yazışmaları sana gönderiyor, sonra Melis’e. “Mahkemede de söylerim” diyor.', 'k8_cansu_guven'],
      [N, 'Cansu başını sallayıp fotoğrafları gönderiyor ve gidiyor. Kapıda bir an duruyor ama arkasına dönmüyor.', 'k8_cansu_guvenme'],
      [N, 'Akşam Rıza Dayı hastaneden resmen taburcu oluyor. Annen taksiyle doğruca Feriköy’e, dükkânın önüne getiriyor.'],
      [N, 'Sokak alkışlıyor; emekliler, esnaf, Sevgül Teyze, Tuncay. Rıza Dayı taburesine yürüyor, oturuyor ve telefonunu senden istiyor.'],
      [N, 'Taburesine bu kez kendi yürüyor. “Bu sefer beni kimse taşımayacak” diyor; Tuncay gülüyor.', 'riza_tasi'],
      [N, 'Sevgül Teyze’ye bir bakıyor, hâlâ biraz kızarıyor. Sevgül Teyze başka tarafa bakıyor.', 'riza_sevgul'],
      [N, 'Ekrandaki mesajları tek tek okuyor. Son mesajda Ozan’ın adı, Hikmet Bey’in evinin adresi ve “anahtar” kelimesi var.'],
      ['riza', 'Hikmet bunları biliyor mu?'],
      [N, '“Bilmiyor” diyorsun. Rıza Dayı telefonu geri veriyor ve bastonuna dayanarak kalkıyor.'],
      ['riza', 'O zaman öğrenecek. Yarın sabah Bomonti’ye gidiyoruz. Kırk yıldır o kapıyı çalmadım. Yarın çalacağım.']],
      gelecek: 'Rıza Dayı kırk yıllık ortağının kapısını çalıyor; masada bir telefon dolusu mesaj, bir kesik mühür ve iki yaşlı adamın gençlik fotoğrafı var.' }
  }
};
