import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 7: "Gömülü Fikirler"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ofis (ofis, gece ve sabah), kafe (Köşe Kahve), sokak (Moda'da Defne'nin babasının eczanesi önü), ev (ev).
// Okunan önceki bayraklar: korkuluk_el / korkuluk_saka / korkuluk_geri, kupa_kaan / kupa_defne / kupa_sakla, defne_kalkan / defne_sessiz / tolga_sucla,
//   defne_hepsi / defne_soz / defne_mesafe, tolga_gecmis / tolga_kizi, maas_baba / maas_anne, baba_cizim / baba_memur, tapu_tanis / tapu_acik,
//   kpss_kayit / kpss_ret, arda_kutla / arda_hediye, kupa_sonra, mezarlik_sor / mezarlik_ac (1. bölüm), roportaj_*, kalem_sor.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   mezar_tolga / mezar_sen / mezar_kaan        Mezarlık'ta hangi kâğıtları açtın (mezar_tolga: Tolga'nın eski sızıntısı, eski_sizinti)
//   gece_saril / gece_el / gece_ayril           Mezarlık gecesinin sonu
//   kaan_savun / kaan_sus / kaan_eski           Selma, Kaan'ı Tolga'nın masasında yakalayınca (kaan_eski yalnızca mezar_tolga ile)
//   tolga_red / tolga_dusun / tolga_oyun        Tolga'nın "benimle Parlak'a gel" teklifi
//   arda_teselli / arda_ozur / arda_is          Arda Parlak'tan atılınca
//   kanarya_dort / kanarya_iki / kanarya_bekle  Defne'nin eczanesinde doğan tuzak planı
//   kutu_baba / kutu_anne / kutu_ikisi          annen babanın kutusunu bulunca
//   mektup_affet / mektup_kiz / mektup_sus      annenin itirafı
//   mulakat_evet / mulakat_hayir / mulakat_belki   tapu mülakatı final sunumuyla aynı gün
// Kanon: Mezarlık'ta Tolga'nın geçen yılki kâğıdı: "Her yudum bir mola." (Kaan çizdi: "Bana satamadın. K."); üç ay sonra Parlak bir gazoz
//   reklamında aynı cümleyi kullandı. Kaan'ın en dipteki kâğıdı: kendi ilk sloganı, on yıl önce bir stajyer olarak; üstünü çizen Selma.
//   Tolga'nın teklifi: final sunumundan sonra Parlak'a geçiyor, kreatif direktör; oyuncuyu "çırağı" olarak götürmek istiyor, maaşın iki katı.
//   Arda'yı Parlak, Kaynak_K'nin erişim kaydı yüzünden işten çıkardı.
//   Annenin itirafı: kırk yıl önce, nişanlıyken, mizah dergisinin babana yazdığı ikinci mektubu (sözleşme teklifi) postaya vermedi, sakladı.
//   Tapu mülakatı: final sunumuyla aynı gün, sabah 10.00. Final sunumu 11.00, Yalınkat'ın Levent'teki merkezinde değil, Kavanoz'da.
//   Bitiş: Selma'nın maili: Kaan iki hafta izinde; Yalınkat dosyasını Tolga yönetecek.

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g7soguk (halıda çekmece); görev i7_mezar, yan i7_yan.
//   g0 bölündü (g0c: hangi yığın). g7ara (ara): Brif Mezarlık'tan üç kâğıt kaçırıyor -> g7_mezar_toplu / g7_mezar_dagik (g1'de anılır)
//   g7sohbet (sohbet): gece 01.12, Arda "uyudun mu" -> g7_arda_gece / g7_arda_kisa (g3b'de anılır)
//   g1c bölündü (g1d: kap çantada). g7kanit (kanıt): annene bu işin senin işin olduğunu göster -> g7_anne_bardak / g7_anne_sus (g5'te anılır)
//   g2 süreli karar (varsayılan kaan_sus). Geri çağrı: g6_nurten_beraber (g2c). Gizeme yeni ipucu eklenmedi; oyunların içeriği tarafsız.
export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Kadıköy çekimi bitti. Arda Kaynak_K’yi açtı: sızan otuz iki fotoğraf.'],
    ['On sekizinci fotoğrafta kulpu yapıştırılmış bir kupa vardı.', 'delil_kupa'],
    ['Mavi puantaj dosyası Defne’nin çekmecesinden çıktı. Defne bir hafta evde.'],
    ['Kaan: “Bu gece Mezarlık’ı açacağım.”']],
  gorevler: [
    { id: 'i7_mezar', ad: 'Mezarlık gecesi', alt: 'Sekiz yılın kâğıtları halıda. Sabah da bir anne sofrada bekliyor.',
      adimlar: [{ id: 'kagit', ad: 'Brif’in kaçırdığı kâğıtları topla' }, { id: 'mezar', ad: 'Bir yığından başla' }, { id: 'anne', ad: 'Annene bir işaret göster' }, { id: 'selma', ad: 'Selma Hanım’ın önünde bir tavır al' }], gerek: 3,
      odul: { set: 'i7_mezar', not: 'Bu gece kimse senin yerine bir şeyi çözmedi.' } },
    { id: 'i7_yan', ad: 'Gece yarısından sonra', yan: true, alt: 'Biri saat 01.12’de yazar. Biri de mektupla gelir.',
      adimlar: [{ id: 'arda', ad: 'Arda’nın 01.12 mesajına cevap ver' }, { id: 'mulakat', ad: 'Mülakat için bir karar ver' }],
      odul: { not: 'Telefonunda Arda’nın yeni çizdiği tilki: elinde bir zarf.' } }],
  nodes: {
    g7soguk: { set: 'ofis', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on. Halının ortasında bir çekmece, ağzına kadar kâğıt.'],
      [N, 'Sekiz yılın reddedilmiş fikirleri. Gri bir kedi en üstteki kâğıdın üstünde uyuyor.'],
      [N, 'Birinin elinde bir kurşun kalem titriyor. Kimse görmüyor sanıyor.']],
      next: 'g0' },

    g0: { set: 'ofis', mood: 'gece', bolum: 'Bölüm 7 · Gömülü Fikirler', on: ['kaan'], lines: [
      [N, 'Bu gece Kaan’ın “Mezarlık” çekmecesini açıyorsunuz: sekiz yılın reddedilmiş bütün fikirleri. Bir kâğıdın altında bir abinin eski sırrı bekliyor olabilir.'],
      [N, 'Saat on, ofis boş. Pazartesi, Defne’nin uzaklaştırıldığı gün. Bütün gün kimse kimseyle konuşmadı. Tolga altıda herkese el sallayarak çıktı.'],
      [N, 'Sadece Kaan’ın lambası yanıyor. Köprünün ışıkları suda kıvrılıyor. Brif Defne’nin boş sandalyesinde, nöbet devam.'],
      [N, 'Kaan alt çekmeceyi rayından çıkarıyor, ağır, ikiniz birden halıya koyuyorsunuz. Kâğıtlar taşıyor: buruşuk, sararmış, kahve lekeli. Belki biraz da gözyaşı.'],
      [N, 'İlk gece bu çekmecenin neden boşaltılamadığını sormuştun. Kaan bu gece cevabı tersinden veriyor: boşaltıyor. Senin için, Defne için.', 'mezarlik_sor'],
      [N, 'İlk gece bu çekmeceden kendi kâğıdını çıkarmıştın ve Kaan kızmıştı; mezarlıklar kazılmaz, demişti. Bu gece kazmayı kendisi eline almış.', 'mezarlik_ac'],
      ['kaan', 'Sekiz yıl. Her şey burada. Her reddettiğim slogan, her çizdiğim sayfa. Benimkiler de. Kimse bilmez; benimkileri de çizdim. Hepsini.'],
      [N, 'Kaan kâğıtları üç yığına ayırıyor: stajyerlerinki, ekibinki, Tolga’nın T’li kâğıtları dahil. Bir de en dipte ayrı bir zarf, üstünde sadece “K.”'],
      [N, 'Kendi kâğıdın da stajyer yığınında: “Bana satamadın. K.” İlk gün; iki ay önce, bir ömür önce.'],
      ['kaan', 'Ne arıyoruz bilmiyorum. Bir şey. Tolga’nın bir şeyi. Ya da benim bir şeyim. Ya da senin. Nereden başlayalım?'],
      [N, 'Kaan Kadıköy’de kupa hakkında bir hafta istemişti ve bir hafta dolmadan Defne gitti. Şimdi Kaan’ın elleri titriyor; öfkeden değil, aceleden.', 'kupa_kaan'],
      [N, 'Vapurda elin elinin üstündeydi, iki gündür hiç bahsetmediniz. Şimdi bir mezarlığın başında dizleriniz neredeyse değiyor. Romantizm için tuhaf mekân ama bu ofiste başkası olmaz.', 'korkuluk_el'],
      [N, 'Defne’yi herkesin önünde savunmuş, kanıtlayacağım demiştin. Selma Hanım bir hafta vermişti; sana da. Saat işliyor.', 'defne_kalkan'],
      [N, 'Oda sekiz yılın kokusuyla doluyor: eski mürekkep, kahve, toz. Yapışmış kâğıtlar ayrılırken çıtırdıyor.'],
      [N, 'Lamba bir an titriyor. Brif gözlerini açıp size bakıyor ve yeniden kapatıyor. Üç yığın, üç zaman.']],
      next: 'g7ara' },

    g0c: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kâğıtlar yeniden üç yığın. Kaan hangisinden başlayacağını sana bırakıyor.']],
      ipucu: 'Bir mezarlıkta hangi taşa önce bakarsan, gece o taşın hikâyesiyle geçer. Biri bir suçu, biri bir yarayı, biri bir başlangıcı saklıyor.',
      choices: [
        { t: 'Ekip yığınından Tolga’nın kâğıtlarını aç.', to: 'g0b', set: ['mezar_tolga', 'eski_sizinti'], guven: { kaan: +1 }, adim: 'i7_mezar.mezar' },
        { t: 'Stajyer yığınından başla. Senden öncekilerin kâğıtları.', to: 'g0b', set: 'mezar_sen', guven: { defne: +1 }, adim: 'i7_mezar.mezar' },
        { t: 'En dipteki “K.” zarfını aç.', to: 'g0b', set: 'mezar_kaan', guven: { kaan: +2 }, adim: 'i7_mezar.mezar' }] },

    // Mini oyun (ara): Brif Mezarlık'tan üç kâğıt kaçırıyor.
    g7ara: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Sonra Brif kalkıyor, gerineyim derken yığının ortasına atlıyor. Üç kâğıt havada, üçü de ofisin bir köşesine süzülüyor.'],
      [N, 'Mezarlıktan kaçak vermek olmaz. Kaan yorgun, kalkmıyor. Sana bakıyor.']],
      ipucu: 'Kâğıt hafif, pencereden esen hava onu saksıya, kolonun dibine, cam odanın kapısına iter.',
      oyun: { tur: 'ara', soru: 'Brif’in kaçırdığı üç kâğıdı bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'saksi', ad: 'Pencere önündeki saksı', t: 'Saksının dibinde bir kâğıt: “Kedi maması. Brif onaylıyor.” Altında kırmızı çizgi: “Brif onaylamaz. K.”' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Kolonun dibinde bir sakız reklamı: “Çiğne, unut.” Kaan’ın notu: “Unuttum bile. K.”' },
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', t: 'Demlik’in kapısında Kaan’ın el yazısıyla bir liste: “Kahve. Kalem. Uyku.” Uyku’nun üstü çizili.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencerede köprünün ışıkları. Kâğıt yok, sadece gece.' },
          { yer: 'buyuk_saksi', ad: 'Büyük saksı', bos: true, t: 'Büyük saksıda Brif’in tüyleri. Kâğıt yok ama suç ortağı burada uyumuş.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda sekiz yıllık bir kahve lekesi. Çıkmaz. Çıkmayacak.' }],
        sonucMetni: { tamam: 'Üç kaçak kâğıt yeniden yığında. Brif bu sefer kımıldamıyor.', eksik: 'Bir kâğıt kayıp. Brif hiçbir şey bilmiyormuş gibi esniyor.' } },
      choices: [
        { t: 'Kaçak kâğıtlar toplandı.', to: 'g7ara_iyi', sonuc: 'tamam', set: 'g7_mezar_toplu', adim: 'i7_mezar.kagit' },
        { t: 'Bir kâğıt kayıp.', to: 'g7ara_kotu', set: 'g7_mezar_dagik' }] },

    g7ara_iyi: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      ['kaan', 'Uyku’nun üstünü ben çizmişim. Hatırlamıyorum bile.'],
      [N, 'Kaan listeyi katlayıp cebine koyuyor. O kâğıt mezarlığa geri dönmüyor.']],
      next: 'g0c' },

    g7ara_kotu: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      ['kaan', 'Bırak. Brif neyin gömüleceğini bizden iyi biliyor.'],
      [N, 'Brif Defne’nin sandalyesine dönüp kuyruğunu sallıyor. Kaçak kâğıdın yerini bir tek o biliyor.']],
      next: 'g0c' },

    g0b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Tolga’nın kâğıtları, yüzlercesi. Hepsinde Kaan’ın kırmızı çizgisi. Tarihe göre diziyorsunuz ve geçen yıla, Kaan’ın terfi ettiği aya geliyorsunuz.', 'mezar_tolga'],
      [N, 'Bir kâğıt elinde kalıyor: “Her yudum bir mola.” Altında Kaan’ın kırmızısı: “Bana satamadın. K.” Geçen mart, bir maden suyu işi. Kavanoz o işi kaybetmişti.', 'mezar_tolga'],
      ['kaan', 'Bu. Bunu hatırlıyorum. Maden suyu. Kaybettik. Üç ay sonra... Bekle.', 'mezar_tolga'],
      [N, 'Kaan telefonda bir şey arayıp ekranı çeviriyor: geçen yazdan Parlak imzalı bir gazoz reklamı. Ortada kocaman: “HER YUDUM BİR MOLA.”', 'mezar_tolga'],
      [N, 'Kelimesi kelimesine. Burada reddedilip çekmeceye gömülen cümle, üç ay sonra Parlak’ta dirilmiş. Yani sızıntı yeni değil. Kaan bembeyaz.', 'mezar_tolga'],
      ['kaan', 'Ben bunu çizdim. Reddettim. O da... başka yere götürdü. Ben fikri öldürdüm, o da gömdüğüm yerden çıkarıp sattı. Bu bir kanıt değil. Bir cümle iki kişinin aklına gelebilir. Ama...', 'mezar_tolga'],
      [N, 'Stajyer yığını. “Bunu annen bile almaz. K.” Ağlayan stajyerin kâğıdı. Arkasında silik bir kurşun kalem notu: “Ama ben alırdım.”', 'mezar_sen'],
      [N, 'Her stajyer kâğıdının arkasında Kaan’ın kurşun kalem notu var ve kimse görmemiş: “Cesur ama erken.” “İkinci fikri bekle.” Seninkinde: “Üçüncü fikri bekle.” Kimse kâğıdını çevirip bakmamış.', 'mezar_sen'],
      ['kaan', 'Çizgiyi önden çekerim. Notu arkaya yazarım. Kimse kâğıdı çevirmez. Çizgi acıtır, herkes çizgiye bakar. Bunu bilerek yaptım mı? Bilmiyorum. Belki korkudan.', 'mezar_sen'],
      [N, 'Zarfı açıyorsun. Sararmış tek bir kâğıt, aceleci bir el yazısı: “Çay bekler. Sen de bekle.” Altında kırmızı değil, yeşil mürekkeple: “Bana satamadın. S.”', 'mezar_kaan'],
      ['kaan', 'On yıl önce. İlk günüm. Stajyerdim. Selma çizdi. “Bana satamadın.” Ben bu cümleyi ondan aldım. On yıldır herkese onun cümlesini söylüyorum. Ve bak. Çay bekler. On yıl önce. Senin fikrin. Benim kâğıdımda.', 'mezar_kaan'],
      [N, 'Kâğıdın arkasını çeviriyorsun. Yeşil mürekkep, Selma Hanım’ın yazısı: “Fikir iyi. Sen henüz değil. Bekle.” Demek kırmızı kalemin de bir annesi varmış.', 'mezar_kaan'],
      [N, 'Kaan kâğıtların ortasında, sırtını masaya dayamış halıda oturuyor. Saat gece yarısı, lamba sarı; Haliç’ten son vapurun uzun, yorgun düdüğü geliyor.']],
      next: 'g1' },

    g1: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Bir süre konuşmuyorsunuz. Sekiz yıl halının üstünde. Kaan bir kâğıda bakıp gülümsüyor, bir başkasına bakıp kararıyor.'],
      [N, 'Kâğıtları yavaşça, bir mezarlığı toparlar gibi yeniden çekmeceye diziyorsunuz. Kaan her kâğıdı düzeltip yerine koyuyor; seninkini en üste.'],
      [N, 'Brif’in kaçırdığı üç kâğıt da yerinde: kedi maması, sakız, Kaan’ın listesi. Hiçbir şey dışarıda kalmıyor.', 'g7_mezar_toplu'],
      [N, 'Brif’in kaçırdığı kâğıtlardan biri hâlâ bir yerde. Sabah temizlikçi bulursa çöpe gider. Kaan omuz silkiyor.', 'g7_mezar_dagik'],
      [N, 'Sonra çekmeceyi rayına sürmüyor; halının üstünde, aranızda, açık bırakıyor.'],
      ['kaan', 'Sana bir şey söyleyeyim. Kimseye söylemedim. İlk gün senin kâğıdını çizdiğimde elim titredi. Hiç titremez. Sekiz yılda bir kez bile. O gün titredi. Bilmiyorum neden. Belki sen bana bakıyordun; herkes kâğıda bakar, sen bana baktın.'],
      [N, 'Kaan bunu söylerken sana değil, çekmeceye bakıyor. Ama sesi ofiste hiç duymadığın bir yerden geliyor; derinden, kırık, yumuşak.'],
      ['kaan', 'Deneme süresindesin. Ben senin takım liderinim. Bu yanlış. Bunu biliyorum. Biliyorsun. Selma bilir. Nurten Abla zaten çoktan bilir. Ama bu gece her şey bir mezarlıktan çıktı, bu da çıksın istedim.'],
      [N, 'Vapurda elin onunkinin üstündeydi ve başparmağı bir imza gibi bir kez kıpırdamıştı. Şimdi aynı el halının üstünde açık, avucu yukarı dönük duruyor.', 'korkuluk_el'],
      [N, 'Vapurda “deneme süresine dahil mi” diye sormuştun ve Kaan şimdi aynı şakayı ciddiye çeviriyor: dahil. Her şey dahil.', 'korkuluk_saka'],
      [N, 'Vapurda elini çekmiştin ve Kaan bunu unutmadı. O yüzden şimdi söylerken sana bakmıyor; bir daha çekilmekten korkar gibi.', 'korkuluk_geri'],
      [N, 'Aşağıda bekçi kapıyı kontrol ediyor, anahtar şıngırtısı, sonra sessizlik. Brif uyanıp Kaan’ın kucağına atlıyor. Kaan kediyi okşuyor, gözleri sende.'],
      [N, 'Kaan’ın parmakları kedinin tüylerinde yavaşlıyor, gözlerini kapatıyor. Yorgun, genç, savunmasız. İlk gün kâğıdını çizen adama hiç benzemiyor.'],
      [N, 'Kaan’ın kirpiklerinde lambanın ışığı var. Bir şey bekliyor; ya da hiçbir şey beklemiyor, yalnızca söylediği için hafiflemiş.']],
      ipucu: 'Bir itirafa verilen cevap, yarının sabahını değiştirir. Ofiste her şey görülür; ama bu gece burada yalnızca bir kedi var.',
      choices: [
        { t: 'Ona sarıl. Uzun. Hiçbir şey söylemeden.', to: 'g1b', set: 'gece_saril', guven: { kaan: +2, arda: -1 } },
        { t: 'Elini tut. “Ben de baktım. Hâlâ bakıyorum.”', to: 'g1b', set: 'gece_el', guven: { kaan: +1 } },
        { t: '“Kaan... Önce bu iş bitsin. Sonra konuşalım.”', to: 'g1b', set: 'gece_ayril', guven: { defne: +1 } }] },

    g1b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Ona sarılıyorsun. Kaan bir an kaskatı, sonra gevşiyor. Brif homurdanarak aradan kaçıyor, figüran olmayı reddediyor. Kaan’ın kazağı kahve ve kâğıt kokuyor.', 'gece_saril'],
      [N, 'Ne kadar öyle kaldınız, bilmiyorsun. Bir vapurun ışıkları tavanda kayıyor. Kaan çok alçak sesle “Sağ ol” diyor. “Sağ ol.”', 'gece_saril'],
      [N, 'Elini tutuyorsun. Kaan parmaklarını, bir şeyi bozmaktan korkar gibi, seninkilerin arasına geçiriyor. Bu sefer dudağının iki kenarı da kalkıyor.', 'gece_el'],
      ['kaan', 'Hâlâ bakıyor musun? Ben de. Ama ofiste değil. Burada değil. Bu iş bitince. Söz.', 'gece_el'],
      [N, 'Kaan başını sallıyor. Kırgın değil, anlayışlı. “Haklısın. Her zaman haklısın. Bu sinir bozucu.” Gülüyor, sen de.', 'gece_ayril'],
      [N, 'Kaan çekmeceyi rayına sürüyor ve kapatırken bir an duruyor. “Ama bu da mezarlığa girmiyor” diyor. “Bu çekmecenin dışında kalıyor.”', 'gece_ayril'],
      [N, 'Saat bir. Merdivenden iniyorsunuz ve Kaan ilk geceki gibi her katta ışığı yakıyor. Hanın kapısında duruyor.'],
      ['kaan', 'Yarın sabah erken geleceğim. Tolga’dan önce. Masasına bakacağım. Bir şey bulmam lazım. Bir şey. Sen gelme. Bu benim işim. Eğer yakalanırsam, sen orada olmamalısın.'],
      [N, 'Bunu takım lideri yüzüyle söylüyor. Ama yakasını düzeltirken parmakları bir saniye omzuna değiyor. Sonra toparlanıp taksi çağırıyor.'],
      [N, 'Kaan taksiden el sallıyor, köprüye doğru kayboluyor. Hanın kapısında kalıyorsun, avucunda bir sıcaklık.']],
      next: 'g7sohbet' },

    g1c: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Sabah yedi, Kurtuluş. Üç saat uyudun. Annen kahvaltıyı hazırlamış. Masada sarı notlu saklama kabı: “Öğlen. Hepsini ye.” İki ay önceki gibi.'],
      [N, 'Annen bu sabah konuşmuyor; ekmeği kızartıyor, çevirip yeniden kızartıyor. Bileğindeki ince bilezik tost makinesinin ışığında parlıyor.', 'maas_anne'],
      [N, 'Annen bu sabah konuşmuyor, ekmeği kızartıp çevirip yine kızartıyor. Babanın deri defterini dün komodinde görmüş, sormamış. Ama o yöne iki kere bakıyor.', 'maas_baba'],
      [N, 'Baban gazetesini açmış ama kenarlarda bu sabah hiçbir şey yok; kalemi masada, kapağı kapalı. Baban bu sabah çizmiyor, bir şey bekliyor gibi.'],
      ['anne', 'Gece geç geldin. Yine. Ben bir şey demiyorum. Yalnızca... iki ay oldu. Bir ay daha. Sonra ne olacak, kim kalacak, bilmiyorsun. Ben de bilmiyorum. İkimiz de bilmiyoruz. Bu iyi bir şey değil.'],
      [N, 'Annenin sesi sert değil, yorgun. Bir aydır aynı cümleyi farklı kelimelerle söylüyor; bu sabah kelimeleri tükenmiş gibi.'],
      [N, 'Kaan’ın avucunun sıcaklığı hâlâ elinde; annenin mutfağında, peynir tabağının yanında, kimsenin bilmediği bir şey.', 'gece_el'],
      [N, 'Kaan’ın kazağının kahve kokusu hâlâ üstünde. Annen burnunu kırıştırıyor, sormuyor. Annelerin burnu dedektif köpeğinden iyidir.', 'gece_saril'],
      [N, 'Annen kızarmış ekmeği tabağa bırakıp sana bakıyor. Bir cevap bekliyor, ama cümleyle değil.']],
      next: 'g7kanit' },

    g1d: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kabı çantana koyuyorsun. Annen arkandan: “Kimseye verme!” Baban gazetenin arkasından alçak sesle: “Ver istersen.”']],
      next: 'g2' },

    // Mini oyun (sohbet): gece 01.12, Arda.
    g7sohbet: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Taksi köprüde kayboluyor. Telefonun titriyor. Saat 01.12. Bu saatte tek bir kişi yazar.']],
      ipucu: 'Arda bir şey söylemek istiyor ama mesajla değil. Kapıyı kapatma, aralık bırak.',
      oyun: { tur: 'sohbet', kim: 'arda', soru: 'Arda yazıyor. Cevap ver.', akis: [
        ['arda', 'uyudun mu'],
        ['arda', '01.12. biliyorum. geleneği bozmayayım dedim'],
        { secenek: [
          { t: 'Uyumadım. Gelenek gelenektir.', y: 1, cevap: [['arda', 'fermuar da uyumadı. sol çorabımı yedi']] },
          { t: 'Arda saat bir.', y: 0, cevap: [['arda', 'bir on iki. fark var']] },
          { t: 'Uyuyordum.', y: -1, cevap: [['arda', 'çevrimiçisin ama']] }] },
        ['arda', 'yarın kafeye uğrar mısın. sana bir tilki çizdim'],
        { secenek: [
          { t: 'Uğrarım. Tilkiyi sakla.', y: 1, cevap: [['arda', 'tilki bekler. ben de bekleyebilirim galiba']] },
          { t: 'Fotoğrafını at.', y: 0, cevap: [['arda', 'olmaz. tilki yüz yüze görülür']] },
          { t: 'Yarın yoğunum.', y: -1, cevap: [['arda', 'tamam']] }] },
        ['arda', 'iyi geceler. kalemini kemirme']],
      sonucMetni: { iyi: 'Arda bir tilki emojisi gönderiyor. Sonra emojinin yetmediğini düşünüp bir tane daha.', orta: 'Arda “iyi geceler” yazıp çıkıyor.', kotu: 'Ekranda 01.14: “tamam.” Arda iki yıl boyunca hiç “tamam” yazmamıştı.' } },
      choices: [
        { t: 'Arda’nın 01.12’sine cevap verdin.', to: 'g7sohbet_iyi', sonuc: 'iyi', set: 'g7_arda_gece', adim: 'i7_yan.arda' },
        { t: 'Arda’yla yazışma kısa kaldı.', to: 'g7sohbet_kotu', set: 'g7_arda_kisa' }] },

    g7sohbet_iyi: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyup Karaköy’ün boş sokağında yürüyorsun. Biri taksiyle köprüye gitti, biri bir köpekle uyumuyor.'],
      [N, 'Bunların hiçbiri deneme süresine dahil değil. Umarım.']],
      next: 'g1c' },

    g7sohbet_kotu: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. Ekranda kısacık bir “tamam”.'],
      [N, 'Kaldırımda bir an duruyorsun. Sonra eve yürüyorsun, yarın bakarım diye.']],
      next: 'g1c' },

    // Mini oyun (kanıt): annene bu işin senin işin olduğunu göster.
    g7kanit: { set: 'ev', on: ['anne', 'baba'], lines: [
      ['anne', 'Bir şey göster bana. Bu işin senin işin olduğunu. Göster, susayım.'],
      [N, 'Baban gazetenin üstünden bakıyor. Annenin susma teklifi bu evde her gün gelmez.']],
      ipucu: 'Annen para ya da unvan aramıyor. Biri sana bir şey emanet ettiyse, biri sana “ortak” dediyse, annen onu anlar.',
      oyun: { tur: 'kanit', kim: 'anne', soru: 'Annene ne gösteriyorsun?', esyalar: [
        { id: 'bardak', ad: 'Feride Hanım’ın bardağı', t: 'İnce belli, Rize’den. “Bir şeyin başı olsun” demişti.', sonuc: 'dogru', tepki: 'Annen bardağı ışığa tutuyor. “Müşteri mi verdi? Dedemin dükkânındaki bardaklar gibi.” Bırakmıyor.' },
        { id: 'ortak', ad: 'Defne’nin turuncu notu', t: 'Köprüde verdiği not: “Ortak.”', if: 'ittifak', sonuc: 'dogru', tepki: 'Annen notu okuyor. “Rakibin mi yazdı bunu? Rakibin sana ortak diyorsa iyisindir.”' },
        { id: 'bordro', ad: 'İlk maaş bordrosu', t: 'Yirmi sekiz bin dört yüz elli. Köşesinde: Deneme süresi 1/3.', sonuc: 'yanlis', tepki: 'Annen bordroya bakıyor. “Deneme süresi üçte bir. Devlette deneme yok.”' },
        { id: 'not', ad: 'Kurşun kalem notu', t: 'Mezarlık’tan, stajyer kâğıdının arkasından: “Üçüncü fikri bekle. K.”', if: 'mezar_sen', sonuc: 'komik', tepki: 'Annen notu okuyor. “K. kim? Gece geç gelmenin sebebi bu mu?” Baban gazetenin arkasında öksürüyor.' },
        { id: 'lokum', ad: 'Gül lokumu', t: 'Nurten Abla’nın çekmecesinden. Cebinde iki tane.', sonuc: 'komik', tepki: 'Annen lokumu yiyor. “Güzel. Bu iş değil ama güzel.”' }] },
      choices: [
        { t: 'Annen işaretini gördü.', to: 'g7kanit_iyi', sonuc: 'dogru', set: 'g7_anne_bardak', adim: 'i7_mezar.anne' },
        { t: 'Annen ikna olmadı.', to: 'g7kanit_kotu', set: 'g7_anne_sus' }] },

    g7kanit_iyi: { set: 'ev', on: ['anne', 'baba'], lines: [
      ['anne', 'Peki. Bir ay daha. Susuyorum. Bir ay.'],
      [N, 'Annen hiç susmaz. Ama bardağı rafa, kendi bardaklarının yanına koyuyor.']],
      next: 'g1d' },

    g7kanit_kotu: { set: 'ev', on: ['anne', 'baba'], lines: [
      ['anne', 'Peki. Ben bir şey demiyorum.'],
      [N, 'Annen bir şey demiyor ama ekmeği üçüncü kere kızartıyor. Baban gazetenin sayfasını okumadan çeviriyor.']],
      next: 'g1d' },

    g2: { set: 'ofis', on: ['kaan', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Merdiveni çıkarken üçüncü katın sahanlığında yerde bir susam görüyorsun, sonra bir tane daha. Yukarı doğru bir iz gibi.'],
      [N, 'Salı sabahı, saat sekiz otuz bir. Kaan “gelme” demişti; geldin. Merdivenin son basamağında, mavi kapının önünde içeriden gelen sesleri duyuyorsun.'],
      [N, 'Tolga’nın sesi; ofiste hiç duymadığın kadar yüksek. Kapıyı itiyorsun.'],
      [N, 'Kaan Tolga’nın masasının başında, çekmece açık, kâğıtlar yayılmış. Tolga kapıda, simit poşeti elinden düşmüş, susamlar halıda.'],
      ['tolga', 'Ne yapıyorsun? Benim masamda ne yapıyorsun? On dört yıl! On dört yıldır bu masa benim! Kimse dokunmadı! Selma bile!'],
      ['kaan', 'Bir şey arıyordum.'],
      ['tolga', 'Ne arıyordun? Ne? Suçlu mu? Bir abi mi? Kendi suçunu birinin masasına gömmek mi?'],
      [N, 'Kaan bir şey demiyor, ellerini iki yana açıyor. Ama yüzü kızarmış. Herkesin önünde, yakalanmış bir çocuk gibi.'],
      [N, 'Tolga kıpkırmızı. Ama gözleri bir an ofiste kimin olduğunu sayıyor, sana değiyor, Kaan’a dönüyor. Sesi abi yarası gibi kırılıyor.'],
      [N, 'Nurten Abla elinde lokum kutusuyla donmuş. Selma Hanım’ın kapısı açılıyor, terlikli, gözlüğü başında çıkıyor. Bir şey demiyor, bakıyor.'],
      ['selma', 'Kaan. Bırak o kâğıtları.'],
      [N, 'Kaan kâğıtları bırakıyor, elleri boş. Kupa yok, Tolga her akşam eve götürüyor. Bulunacak bir şey yoktu. Kaan bunu şimdi anlıyor.'],
      [N, 'Dün gece Mezarlık’ta Tolga’nın eski cümlesini bulmuştunuz: “Her yudum bir mola.” O kâğıt şu an Kaan’ın masasında. Selma Hanım bilmiyor.', 'mezar_tolga'],
      [N, 'Dün Defne’yi savunmuştun. Bugün aynı ofiste, aynı halının üstünde suçlu gibi duran Kaan.', 'defne_kalkan'],
      [N, 'Dün Tolga’yı herkesin önünde, kanıtsız suçlamıştın. Şimdi Tolga sana bakıyor; ama bu bir abinin bakışı değil, bir hesap.', 'tolga_sucla'],
      ['selma', 'Kaan, başka birinin masasını karıştırmak. Bu ofiste. Benim ofisimde. Bir açıklaman var mı?']],
      sure: 8,
      ipucu: 'Selma Hanım bir açıklama istiyor ama bir isim de dinler. Elindeki şey bir kanıt mı, yoksa yalnızca bir cümle mi? Yanlış anda söylenen bir cümle, doğru kişiyi uyandırır.',
      choices: [
        { t: '“Selma Hanım, Kaan’la dün gece birlikteydik. Bir şey bulduk. Gösterebilirim.”', to: 'g2b', set: 'kaan_eski', if: 'mezar_tolga', guven: { kaan: +1 }, adim: 'i7_mezar.selma' },
        { t: '“Kaan kendi için değil, Defne için aradı. Hepimiz için.”', to: 'g2b', set: 'kaan_savun', guven: { kaan: +1 }, adim: 'i7_mezar.selma' },
        { t: 'Sus. Kaan sana gelme dedi. Bu onun savaşı.', to: 'g2b', set: 'kaan_sus', guven: { kaan: -1 }, varsayilan: true, adim: 'i7_mezar.selma' }] },

    g2b: { set: 'ofis', on: ['kaan', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Kaan’ın masasındaki dosyayı Selma Hanım’a uzatıyorsun: “Her yudum bir mola,” kırmızı çizgi, tarih. Kaan Parlak’ın gazoz reklamını açıyor. Selma Hanım ikisine uzun uzun bakıyor.', 'kaan_eski'],
      [N, 'Tolga donuyor, sonra acı bir gülüşle çözülüyor. “Bir cümle. Herkesin aklına gelir. Her yudum bir mola. Çaycılar bile söyler.”', 'kaan_eski'],
      ['selma', 'Belki. Belki de değil. Bunu saklayacağım. Ama bir cümle bir insanı suçlamaya yetmez. Yalnızca bir soru açar.', 'kaan_eski'],
      [N, '“Defne için” diyorsun. Selma Hanım’ın kaşları kalkıyor. Tolga acı acı gülüyor. “Defne için masa mı karıştırılır?” Kimse cevap vermiyor.', 'kaan_savun'],
      [N, 'Kaan sana bakıyor; gözlerinde bir teşekkür, bir de bir sitem var: gelme demiştim.', 'kaan_savun'],
      [N, 'Susuyorsun ve Kaan sana bir kez bile bakmıyor. Gelme demişti; geldin ve sustun. İkisi de doğru, ikisi de yanlış.', 'kaan_sus'],
      ['selma', 'Kaan, odama. Tolga, sen de. Ayrı ayrı. Önce Kaan. Diğerleri işinize dönün. Bu ofiste bugün kimse kimsenin masasına dokunmayacak.'],
      [N, 'Kaan Selma Hanım’ın odasına giriyor, kapı kapanıyor. Tolga yere eğilip simitleri topluyor, kimse yardım etmiyor. Sonra Nurten Abla eğilip birini alıp Tolga’ya uzatıyor.'],
      [N, 'Tolga Nurten Abla’ya, o da ona bakıyor. Konuşmuyorlar. Tolga simidi alıyor, Nurten Abla masasına dönüyor. Ama lokum kutusunu açmıyor.']],
      next: 'g2c' },

    g2c: { set: 'ofis', on: ['selma', 'nurten'], lines: [
      [N, 'Kaan yirmi dakika sonra boş bir yüzle çıkıyor. Laptopunu çantasına koyup kimseye bakmadan gidiyor. Sonra odaya Tolga giriyor, on dakika sonra gülümseyerek çıkıyor.'],
      [N, 'Sonra Selma Hanım kapıda beliriyor ve parmağıyla seni çağırıyor; yalnızca seni.'],
      [N, 'Selma Hanım’ın odası fesleğen kokuyor. Masasının arkasına geçmiyor, pencerenin önündeki iki sandalyeden birine oturup öbürünü gösteriyor.'],
      ['selma', 'Sana bir şey anlatacağım. Bunu kimseye anlatmadım. Kaan’a bile. Çünkü sen bu ofise ilk gün kavanozu yıkayarak girdin. Yirmi beş yılda üçüncü kez yıkandı o kavanoz.'],
      [N, 'Selma Hanım gözlüğünü çıkarıp kucağına koyuyor; gözleri gözlüksüz yorgun ama keskin. Pencereden bir martı geçiyor ve gölgesi yüzünden kayıp gidiyor.'],
      ['selma', 'On yıl önce Tolga’yı ben geri çağırdım. Parlak’tan. Bir yıl orada kalmıştı. Bir şey olmuştu; ne olduğunu tam bilmiyorum, Cem bana anlatmadı, Tolga da anlatmadı. Ama Tolga döndüğünde utanıyordu. Bir insan utanınca ona ikinci bir şans verilir. Ben öyle düşünürüm.'],
      ['selma', 'Şimdi elimde bir cümle var. Her yudum bir mola. Bir kupa var, birinin söylediği. Bir yazıcı kaydı, bir turnike. Hepsi bir yöne bakıyor gibi. Ama ben yirmi beş yıldır bu kavanozu dolduruyorum ve bir şey öğrendim: insanlar bir yöne baktığında, asıl şey arkada olur.', 'kaan_eski'],
      ['selma', 'Kaan bir masayı karıştırdı. Bunun bir bedeli var. Tolga’nın masası on dört yıldır onun evi. Ama Kaan bunu kendisi için yapmadı, biliyorum. Bilmek yetmiyor. Bir ofiste herkesin aynı kurala uyması lazım. Yoksa kavanoz kırılır.'],
      [N, 'Selma Hanım bir süre susuyor, sonra elini dizine koyuyor; bir anne gibi değil, bir öğretmen gibi.'],
      ['selma', 'Sana bir şey sormayacağım. Ne bildiğini sormayacağım. Ama final sunumunda Feride Hanım bu odaya bir isim duymaya gelecek. Ya o ismi sen söylersin, ya ben. Ben söylersem, yanlış isim olabilir. Yaşlı kadınlar da yanılır.'],
      [N, 'Selma Hanım ayağa kalkıyor; görüşme bitti. Sen kapıya yürürken arkandan alçak, neredeyse kendi kendine bir şey söylüyor.'],
      ['selma', 'Bir de... Kaan iyi bir çocuk. Ona bunu söylemedim hiç. On yıl. Sen söyleme. Ama bil.'],
      [N, 'Odadan çıkınca Nurten Abla seni çağırıyor, gözleri kızarık. Lokum kutusunun içinde bu sefer lokum değil, pahalı, kurdeleli bir şekerci kutusu var. Nurten Abla’nın dünyasında bu bir alarm.'],
      [N, 'Pazar gecesi anahtarı onunla beraber aramıştın. Nurten Abla seni o yüzden çağırıyor, başkasını değil.', 'g6_nurten_beraber'],
      ['nurten', 'Tolga getirdi bunu dün akşam. Yirmi altı yılda bir kez bile lokum getirmedi bana, hep benimkinden yedi. Dün getirdi. “Abla, gönlünü alayım” dedi. Neyin gönlünü? Ben bir şey demiyorum.'],
      [N, 'Nurten Abla şekerci kutusuna dokunmuyor; kurdelesi hâlâ bağlı.'],
      ['nurten', 'Bir de geçen ay avans istedi benden. Maaş avansı. Kızının okulu için. Veremem dedim, Selma’nın imzası lazım. Selma’ya gitmedi. Gitmezdi, gururludur. Sonra bir hafta sonra hesabına bir para yattı, dışarıdan. Nereden bileyim? Ben bordroları görürüm, hesapları görmem. Ama o gün çok sevinçliydi. Herkese simit aldı, iki poşet.'],
      [N, 'Nurten Abla sana bakıyor. Gözlerinde yirmi altı yılın bütün dedikoduları ve bir tanesinin ağırlığı. Bu dedikodu değil. İkiniz de biliyorsunuz.'],
      ['nurten', 'Ben bir şey demiyorum. Bu sefer gerçekten demiyorum. Yalnızca söylüyorum. Sen ne yaparsan yap. Ama Defne’yi o çekmeceye ben koymadım; bunu bil.'],
      [N, 'Kapıyı kapatırken son kez Selma Hanım’a bakıyorsun: pencerenin önünde, Brif kucağında, terlikleri yan yana. Bir kadın, yirmi beş yıl, bir kavanoz.']],
      next: 'g3' },

    g3: { set: 'kafe', on: ['tolga'], lines: [
      [N, 'Öğle. Tolga seni kapıda yakalıyor. “Gel” diyor. “Bir çay. Aşağıda. Konuşmamız lazım.” Sesi sakin, sabahki öfke yok; gözleri yorgun.'],
      [N, 'Köşe Kahve’de Arda yok, yeni bir kız sipariş alıyor. Tolga cam kenarına oturup kupasını çıkarıyor, çayını içine döküyor.'],
      [N, 'DÜNYANIN EN İYİ ABİSİ ve kulpun dibindeki yapıştırıcı çizgisi; masanın üstünde, aranızda, öğle ışığında.'],
      [N, 'Fotoğrafta gördüğün kupa şimdi bir kol boyu ötede. Tolga onu gövdesinden kavrayıp bir yudum alıyor ve bırakıyor.', 'delil_kupa'],
      ['tolga', 'Sana bir şey söyleyeceğim çırak. Kimseye söyleme. Ben gidiyorum. Final sunumundan sonra. Parlak. Cem bana kreatif direktörlük teklif etti. On dört yıl sonra. Bir tabela, bir oda, kızımın okulu. Hepsi.'],
      [N, 'Tolga kupayı iki eliyle kavrıyor. Gözü pencerede: bir çocuk dondurmasını düşürüyor, annesi eğilip topluyor.'],
      ['tolga', 'Biliyor musun, Elif dün aradı. “Baba, sergim var” dedi. Milano’da. İlk sergisi. Gidemem. Bilet yok, para yok, izin yok. “Gelemem kızım” dedim. “Biliyorum baba” dedi. Biliyorum baba. Bu iki kelime insanı bitirir çırak.'],
      [N, 'Tolga bunu söylerken bir abi gülümsemesiyle gülümsüyor, ama elleri kupanın etrafında sıkı sıkı kenetli.'],
      ['tolga', 'Seni de götürmek istiyorum. Çırağım olarak. Maaşının iki katı. Kadro. Deneme süresi yok. Kaan yok, Defne yok, kavga yok. Sen ve ben. Fikirlerin benim sözlerimle. İlk günkü gibi.'],
      [N, 'Fikrini ona anlattığın ilk gün gibi; kahverengi defterine yazdığı gün. Demini bekle.', 'fikir_tolga'],
      [N, 'Kızını anlatmıştı: Elif, Milano, faturalar. Şimdi bir tabela, bir oda, bir okul; her şey bir hesap gibi kapanıyor.', 'tolga_kizi'],
      [N, 'Neden döndüğünü sormuştun. “Bir fikir. Başkasının fikri. Ben getirdim.” Şimdi ikinci kez gidiyor. Bu sefer ne götürüyor?', 'tolga_gecmis'],
      [N, 'Dün gece Mezarlık’ta onun eski cümlesini gördün: her yudum bir mola. Şimdi o cümleyi yazan el karşında kupa tutuyor.', 'mezar_tolga'],
      [N, 'Yeni barmen iki bardak su bırakıyor, bardaklarda çizim yok. Arda’nın kalem kavanozu da yok. Tilkiler göç etmiş.'],
      ['tolga', 'Düşün. Acele etme. Ama finalden önce söyle. Cem bekleyemez. Hızlı olan kazanır, biliyorsun.']],
      ipucu: 'Bir teklifi geri çevirmek bir kapıyı kapatır. Ama bazen bir kapıyı açık tutmak, içeride ne olduğunu görmenin tek yoludur. Bunun bir bedeli de olur.',
      choices: [
        { t: '“Hayır abi. Ben Kavanoz’da kalıyorum.”', to: 'g3b', set: 'tolga_red', guven: { anne: +1 } },
        { t: '“Düşüneyim abi.” Gerçekten düşün.', to: 'g3b', set: 'tolga_dusun' },
        { t: 'İlgileniyormuş gibi yap. “Anlat abi. Parlak’ta ne yapacağız?”', to: 'g3b', set: 'tolga_oyun', guven: { kaan: +1 } }] },

    g3b: { set: 'kafe', on: ['tolga', 'arda'], lines: [
      [N, 'Tolga başını sallıyor. “Bilirdim. Sadık bir çıraksın. Kavanoz’un çırağı.” Gülümsüyor ama kime sadık olduğunu bir kez daha tartıyor.', 'tolga_red'],
      [N, 'Tolga elini omzuna koyuyor. “Düşün. Ama hızlı düşün. Kavanoz batıyor çırak. Ben batan gemide kalmam, kızım var.” Kupayı çantasına koyup kalkıyor.', 'tolga_dusun'],
      [N, 'Tolga’nın gözleri parlıyor: yirmi üçüncü kat, deniz manzaralı cam ofis, espresso makinesi, onun odasının önünde senin masan. Finalden bir hafta sonra.', 'tolga_oyun'],
      ['tolga', 'Bir şey daha. Final sunumunun dosyası artık şifreli, biliyorsun. Kaan’ın bilgisayarında. Kaan izne çıkarsa... Neyse. Sen bana yalnızca hangi sürümün son olduğunu söylersin. Ben gerisini hallederim. Bunu Parlak’a götürmem için değil, bizim için. Ne olur ne olmaz.', 'tolga_oyun'],
      [N, 'Bunu öylesine, şaka gibi söylüyor. Ama söyledi. İçin buz kesiyor, yüzün gülümsemeye devam ediyor. Oyunculuk kariyerin bugün başladı.', 'tolga_oyun'],
      [N, 'Tolga çıkıyor. Soğumuş kahvenle kalıyorsun. Kapı yine açılıyor: Arda. Önlüğü yok, elinde bir koli. İçinde kalemler, bir kupa, bir çizim defteri.'],
      [N, 'Arda masana oturup koliyi yere bırakıyor. Yüzü solgun ama gülümsüyor; yalnızca sol tarafıyla.'],
      [N, 'Koliden gece söz verdiği tilkili bardak çıkıyor. Bu sefer tilki üzgün çizilmiş.', 'g7_arda_gece'],
      [N, 'Gece mesajına doğru dürüst cevap vermemiştin. Arda sormuyor ama koliyi senden biraz uzağa koyuyor.', 'g7_arda_kisa'],
      ['arda', 'Parlak beni attı. Bu sabah. Bir mail. “Erişim kayıtlarınızda olağandışı bir hareket tespit edilmiştir. Sözleşmeniz feshedilmiştir.” Kaynak_K. Kim açmış, saat kaçta. Ben açtım. Gece üçte.'],
      [N, 'Arda koliden bir kalem çıkarıp masaya koyuyor: seninki, kemirilmemiş, siyah.', 'arda_hediye'],
      ['arda', 'Kafe de beni bu ay çıkarıyor. Kafe sahibi Parlak’ın ofisine kahve veriyormuş, haberleri gelmiş. Kira var. Fermuar var. Bir de... sen varsın. Gerçi sen var mısın, onu da bilmiyorum.']],
      ipucu: 'Arda senin için bir kapı açtı ve o kapı onun üstüne kapandı. Ona ne vereceğin, ne kadar yakın duracağını da söyleyecek.',
      choices: [
        { t: 'Elini tut. “Buradayım. Bir şey bulacağız.”', to: 'g3c', set: 'arda_teselli', guven: { arda: +2, kaan: -1 } },
        { t: '“Özür dilerim Arda. Senden ben istedim. Benim yüzümden.”', to: 'g3c', set: 'arda_ozur', guven: { arda: +1 } },
        { t: '“Selma Hanım’la konuşacağım. Kavanoz’a bir çizer lazım.”', to: 'g3c', set: 'arda_is', guven: { arda: +1, kaan: +1 } }] },

    g3c: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Elini tutuyorsun. Arda’nın eli sıcak ve mürekkepli; parmakları bir an duruyor, sonra seninkileri sıkıyor. İki yıl önce otogarda tutmadığın el.', 'arda_teselli'],
      ['arda', 'Buradasın. Bunu iki yıldır duymak istiyordum. Kirayı halletmem bu kadar kolay olsaydı.', 'arda_teselli'],
      [N, 'Arda başını sallıyor. “Ben istedim. Sen sadece sordun. Ben açtım, gece üçte. Biraz senin için, çoğu kendim için. Parlak’a çizdiğim her karede senin fikrin vardı.”', 'arda_ozur'],
      [N, 'Arda’nın gözleri büyüyor. “Kavanoz mu? Sizin Kavanoz? Terlikli Selma Hanım’ın yeri?” Bütün yüzüyle gülüyor. “Kaan Bey beni öldürür.” Ama gözünde umut var.', 'arda_is'],
      [N, 'Arda koliyi kucaklayıp kapıda duruyor. “Bir şey daha. Beni atarken erişim kaydını kanıt diye yolladılar. Benim girişlerim, bir de dosyayı yükleyen hesap. Rakamlardan bir adres. Perşembe gecesi 20.31’de yüklemiş.” Tolga 19.50’de çıkmıştı. Kırk bir dakika.'],
      [N, '20.31. Tolga 19.50’de turnikeden çıktı. Kırk bir dakika: bir masa, bir lamba, bir kupa, bir telefon kamerası ve otuz iki fotoğraf.', 'delil_turnike'],
      [N, '20.31. O gece ofiste kim vardı? Kaan, Defne, sen. Kim yoktu? Kafandaki listede saatler yer değiştiriyor.', '!delil_turnike'],
      [N, 'Arda gidiyor. Kaldırımda durup bir daha bakamayacakmış gibi Karaköy’e bakıyor, sonra Galata’ya yürüyor. Kolide bir kavanoz kemirilmiş kalem tıkırdıyor.'],
      [N, 'Arda gidince telefonun titriyor. Defne: “Eczanedeyim. Moda. Gel. Bir fikrim var. Babamdan. Lütfen.”']],
      next: 'g4' },

    g4: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Moda’da bir ara sokak, Defne’nin babasının eczanesi. Yeşil haçlı tabela, kapıda çan. Defne beyaz önlükle önde bekliyor. Bu hafta uzaklaştırıldığı için burada.'],
      [N, 'Eczane serin, dezenfektan kokuyor. Her rafta Defne’nin el yazısıyla yeni etiketler. Bir haftada bütün eczaneyi etiketlemiş. Defne boş durursa raflar bile korkar.'],
      [N, 'İçeride gözlüklü, beyaz saçlı babası reçete okuyor, seni görünce başını sallıyor. Defne plastik bardakta çay getiriyor.'],
      ['defne', 'Babam bir haftadır benimle konuşuyor. Evde kalınca eczaneye geldim. Önlüğü giydim. İlk gün “Yakışıyor” dedi. Kızdım. Sonra baktım, yakışıyor. Bu da sinir bozucu.'],
      [N, 'Defne yorgun ama gerçek bir gülüşle tezgâhı gösteriyor. Bir yığın reçete, her birinin köşesinde küçük bir işaret: nokta, çizgi, yıldız.'],
      ['defne', 'Babam her reçeteye küçük bir işaret koyar. Hangi kalfaya verdiğini bilsin diye. Bir ilaç yanlış giderse, kimin elinden geçtiğini bulur. Yirmi yıldır. Kimse fark etmez.'],
      [N, 'Defne köşesinde minicik yıldız olan bir reçete kaldırıyor. Babası gözlüğünün üstünden bakıyor. “Kanarya. Madenciler kafeste kanarya götürürdü. Kanarya susarsa gaz var demektir.”'],
      ['defne', 'Anladın mı? Final sunumunun dört farklı sürümünü yaparız. Her birinde küçük, farklı bir şey. Bir kelime, bir görsel, bir renk. Her şüpheliye bir sürüm. Parlak hangisini kullanırsa, sızdıran odur.'],
      [N, 'Babası bir müşteriye ilaç verirken, hiç bakmadan reçetenin köşesindeki işarete dokunuyor. Yirmi yıllık el.'],
      [N, 'Defne’nin gözleri parlıyor; bir haftalık uzaklaştırmanın değil, bir fikrin parıltısı bu. İlk gün çay ocağının önündeki Defne geri dönmüş.'],
      [N, 'Kupayı ona anlatmıştın, her şeyi. Defne’nin cebindeki katlanmış notta bir isim vardı; şimdi o ismi bir tuzağa koymak istiyor.', 'defne_hepsi'],
      [N, 'Ona söz vermiştin: her şeyi. Defne bu sözü tutmanı bekliyor ve tuzağın planını seninle kuruyor.', 'defne_soz'],
      [N, 'Ona bazı şeyleri söylemediğini söylemiştin, Defne yine de seni çağırdı. Başka ortak bulamadı mı, yoksa hâlâ sana mı inanıyor?', 'defne_mesafe'],
      [N, 'Tolga’ya teklifiyle ilgileniyormuş gibi yaptın ve Tolga sana hangi sürümün son olduğunu soracak. Bu bir kapı; kanarya için mükemmel bir kapı.', 'tolga_oyun'],
      ['defne', 'Ama kime? Kaç sürüm? Dört şüpheli: Tolga, Kaan, Nurten Abla, Arda. Ya da yalnızca ikisi. Ya da hiç yapmayız, beklemeyi seçeriz. Sen söyle. Benim adım zaten kirli.']],
      ipucu: 'Bir tuzak ne kadar genişse o kadar çok insanı yaralar. Ne kadar darsa, yanlış kişiyi yakalama ihtimali o kadar büyük. Beklemek de bir seçim; ama saat işliyor.',
      choices: [
        { t: '“Dört sürüm. Herkese. Kaan dahil. Kendimize bile güvenmemeliyiz.”', to: 'g4b', set: 'kanarya_dort', guven: { defne: +1, kaan: -1 } },
        { t: '“İki sürüm. Tolga ve Kaan. Sonuçta iki ihtimal var.”', to: 'g4b', set: 'kanarya_iki' },
        { t: '“Bekleyelim. Kaan izindeyken dosyaya kimse dokunamaz.”', to: 'g4b', set: 'kanarya_bekle', guven: { kaan: +1, defne: -1 } }] },

    g4b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Defne bir reçetenin arkasına dört satır yazıyor: A, B, C, D, her harfin yanına bir isim. “Dört kanarya. Biri ötmeyecek.”', 'kanarya_dort'],
      [N, 'Defne iki satır yazıyor: A Kaan, B Tolga. “İki kanarya” diyor. “Az ama keskin. Yanlış yazdıysak... yanlış yazmadık.”', 'kanarya_iki'],
      [N, 'Defne bir süre bir şey demiyor, sonra reçete kâğıdını katlayıp önlüğünün cebine koyuyor. “Peki” diyor. “Bekleriz. Ama cebimde duruyor. Lazım olursa.”', 'kanarya_bekle'],
      [N, 'Defne’nin babası kapıda elini sıkıyor. “Kızım senden çok bahsediyor. Ortak, diyor. Ben de ortaklık bilirim. Ortaklık, kimin ne zaman yorulduğunu bilmektir.”'],
      [N, 'Sana naneli pastil kutusu uzatıyor. “Sınav pastili. Defne lise sınavında bunları yerdi.” Defne göz deviriyor. Her babanın elinde utandırıcı bir arşiv vardır.'],
      [N, 'Defne babasına bakıp bir şey diyecek gibi oluyor, demiyor. Elini önlüğünün cebine sokup yeşil haçlı anahtarlığı sıkıyor.'],
      [N, 'Moda’ya akşam serinliği çökmüş. Fırından son ekmekler çıkıyor, bir kız balkondan sardunya suluyor.'],
      [N, 'Yürürken kafanda tuzak kuruluyor. Olay şu: her şüpheliye kapanış sayfasının farklı bir sürümünü vereceksiniz. Parlak hangisini kullanırsa, sızdıran o sürümü alan kişidir.'],
      [N, 'Kaan da listede, en azından bir sürümle. Dün gece elini tuttuğun ya da tutmadığın Kaan. Tuzak herkesi eşitler. Adil mi, acımasız mı?'],
      [N, 'İskeleye yürürken telefon titriyor. Annen, mesaj değil, arama. Annen akşam yedide aramaz. Açıyorsun.'],
      [N, 'Annenin sesi telefonda alçak: “Eve gel. Hemen. Babanın dolabında bir kutu buldum. Ben bir şey demiyorum. Ama eve gel.”']],
      next: 'g5' },

    g5: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kurtuluş’taki salon sergi gibi. Halıya, sehpaya, koltuk kollarına yüzlerce sararmış karikatür yayılmış: martılar, bakanlar, postacılar, kuşlar.'],
      [N, 'Ortada eski bir ayakkabı kutusu, kapağında babanın yazısı: “R. Eski.” Annen elinde bir kâğıtla koltukta. Baban pencerenin önünde, sırtı size dönük.'],
      [N, 'Bazı kâğıtların kenarı un gibi dağılıyor, bazıları geçen aydan. Baban kırk yıl hiç durmamış. Gazete kenarları buzdağının görünen kısmıymış.'],
      [N, 'Annen kâğıtları tek tek kaldırıyor: martı, bakan, elinde çaydanlık tutan topuzlu genç bir kadın. Altında: “Hanım.” Annen ona uzun uzun bakıyor.'],
      [N, 'Babanın deri defteri sehpada açık. Annen defterin peşine düşmüş, kutuyu babanın komodininde bulmuş.', 'maas_baba'],
      [N, 'Annen babanın gazete kenarlarındaki çizimleri yıllardır görüyordu; ama bu kutuyu hiç görmemişti. Kırk yıllık bir kutu.', '!maas_baba'],
      [N, 'Babanın sırrını biliyordun: mizah dergisi, on altı yaş, “Annene söyleme.” Söylemedin; annen yine de buldu.', 'baba_cizim'],
      [N, 'Annen bileğindeki küçük yapraklı ince bileziği durmadan çeviriyor. Bir kâğıdı kaldırıp önce bileziğe, sonra kâğıda bakıyor.', 'maas_anne'],
      ['anne', 'Kırk yıl. Bir kutu. Ben her bayram bu dolabı silerim. Hiç açmadım. Ama bugün açtım. Söyle bakalım. Sen biliyor muydun?'],
      [N, 'Bir kâğıt daha: elinde uçurtma tutan saçı dağınık bir çocuk. Altında senin doğduğun yıl. Annen kâğıdı göğsüne bastırıyor.'],
      [N, 'Annen sana bakıyor, baban dönmüyor. Pencerenin camındaki yansımasında bıyığının altında hiçbir şey kıpırdamıyor.'],
      [N, 'Dışarıda akşam iniyor, karşıda bir kadın çamaşır topluyor. Salonda kimse kıpırdamıyor. Halıda kırk yıl.'],
      [N, 'Feride Hanım’ın bardağı rafta, annenin kırk yıllık bardaklarının arasında. Annen sabah oraya koymuş.', 'g7_anne_bardak'],
      [N, 'Annenin sabahki “Ben bir şey demiyorum”u hâlâ evde asılı. Şimdi dediği her şey oradan geliyor.', 'g7_anne_sus'],
      [N, 'Kutunun dibinde açılmamış bir zarf, üstünde eski bir dergi logosu. Annen elini üstüne koymuş ama açmamış.']],
      ipucu: 'Bir sırrı bilip söylememek de bir taraf tutmaktır. Bu salonda şimdi kimin yanında durduğun, bu evin kırk yılına bir şey ekleyecek.',
      choices: [
        { t: '“Biliyordum anne. Babam istemedi. Ama bence çok iyiler.”', to: 'g5b', set: 'kutu_baba', guven: { anne: -1 } },
        { t: 'Annenin yanına otur. “Bilmiyordum anne. Sen nasılsın?”', to: 'g5b', set: 'kutu_anne', guven: { anne: +1 } },
        { t: '“Baba, dön. Anneme sen anlat.”', to: 'g5b', set: 'kutu_ikisi', guven: { anne: +1 } }] },

    g5b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Annen gözlerini kısıyor, sonra içinde bir şey çözülüyor. “Biliyordun. Peki. Birinin bilmesi iyi.” Kızgın değil, yorgun.', 'kutu_baba'],
      [N, 'Annenin yanına oturuyorsun. Annen elini sıkı sıkı tutuyor ve bir şey demiyor; sonra başını omzuna yaslıyor. Annen başını kimsenin omzuna yaslamaz.', 'kutu_anne'],
      [N, 'Baban yavaşça dönüyor, gözleri ıslak. Annene bakıp yalnızca “Hanım” diyor; kırk yılda annene söylediği bütün cümleler bu tek kelimenin içinde.', 'kutu_ikisi'],
      [N, 'Kimse kıpırdamıyor. Koltuğun kolundan kayan bir kâğıt halıya düşüyor ve hışırtısı bütün odada duyuluyor; kimse eğilip almıyor.'],
      [N, 'Saat tıkırdıyor. Duvarda düğün fotoğrafı: beyaz gelinlik, postacı üniforması. İkisi de kameraya değil, birbirine bakıyor.'],
      [N, 'Annen titreyen elleriyle zarfı kaldırıyor, ama açmıyor; babana uzatıyor.'],
      ['anne', 'Bu zarfı ben getirdim bu eve. Kırk bir yıl önce. Nişanlıydık. Postacı senin yerine bana verdi, sen nöbetteydin. Açtım. Dergi seni istiyordu. Sözleşme. İstanbul. Bir oda. Ben... postaya vermedim. Sakladım. Sonra unuttum diye kendime söyledim.'],
      [N, 'Salon susuyor; mutfakta buzdolabının motoru, sokakta bir motosiklet. Zarf babanın elinde.'],
      ['anne', 'Korktum. Sen gidersin diye. Bir dergiye, bir şehre, bir hayata. Ben bir terzi kızıydım. Sen postacı olacaktın, ben de postacı karısı. Bu güvenliydi. Devlet kapısı. Kapanmayan kapı. Ben senin kapını kapattım Recep.'],
      [N, 'Baban zarfa bakıyor, açmıyor. Kenarları sararmış, pulunda bir kırlangıç. Kırk bir yıl önce damgalanmış.'],
      [N, 'Annen ağlamıyor; annen hiç ağlamaz. Ama sesi bir yerden, kırk bir yıllık bir yerden kırılıyor.'],
      [N, 'Annenin “devlet kapısı” sözleri, senin için de söylediği. KPSS kitabı, tapu, dayın; şimdi hepsinin altında bir zarf yatıyor.'],
      [N, 'Annenin elleri kucağında. Terzi kızının elleri, parmak uçlarında iğne izleri. Bu eller seni giydirdi, besledi. Bir de bir zarfı sakladı.'],
      [N, 'Baban zarfa uzun uzun bakıyor, sonra sana dönüyor ve gözleriyle soruyor: ne yapmalı?']],
      ipucu: 'Annenin itirafı kırk bir yıl bekledi. Senin bir cümlen bu bekleyişi ya bitirir ya da uzatır. Burada kimse haklı değil, kimse haksız değil.',
      choices: [
        { t: '“Anne, seni affediyor. Bak yüzüne.” Babanı annene doğru it.', to: 'g6', set: 'mektup_affet', guven: { anne: +2 } },
        { t: '“Benim kapımı da kapatmaya çalışıyorsun anne. Aynı korku.”', to: 'g6', set: 'mektup_kiz', guven: { anne: -2, kaan: +1 } },
        { t: 'Bir şey deme. Mutfağa git, üç bardak çay doldur.', to: 'g6', set: 'mektup_sus', guven: { anne: +1 } }] },

    g6: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Babanı hafifçe annene doğru itiyorsun. Baban yanına oturuyor, zarfı açmıyor, annenin eline geri koyup elini üstüne kapatıyor. “Kırk bir yıl. İyi bir kırk bir yıl.” Annen bu sefer ağlıyor.', 'mektup_affet'],
      [N, 'Annen sana dönüyor, gözleri kuruyor. “Benim kapım seni korudu.” Sonra söylediğini duyuyor, elleri kucağına düşüyor. Baban araya girmiyor.', 'mektup_kiz'],
      [N, 'Üç bardak çay doldurup salona getiriyorsun. Annenle baban yan yana, zarf aralarında. Çaylar soğuyana kadar kimse konuşmuyor.', 'mektup_sus'],
      [N, 'Gece, ev sessiz. Mutfak masasında bugün gelmiş bir zarf daha: senin adına, tapu müdürlüğünden.'],
      [N, 'Zarfı açıyorsun: “Sözleşmeli personel mülakatına davetlisiniz.” Bir tarih, saat 10.00, yer: Tapu Müdürlüğü, Hayati Bey’in odası.'],
      [N, 'Tarihe bir daha bakıyorsun. Final günü. Yalınkat sunumu saat 11.00’de, mülakat 10.00’da. Takvim resmen dalga geçiyor.'],
      [N, 'Annen başvurunu yapmıştı ve şimdi kâğıt geldi. Annen zarfı görmüş; köşesi bir kez açılıp kapatılmış.', 'kpss_kayit'],
      [N, 'Başvuru yapmamıştın. Ama dayın sınavsız bir sözleşmeli kadro için Hayati Bey’e senin adını vermiş ve kâğıt yine de gelmiş.', 'kpss_ret'],
      [N, 'Tapu müdürüyle kibarca tanışmıştın ve Hayati Bey seni unutmamış. Kâğıdın altına elle bir not düşülmüş: “Bekliyoruz. H.”', 'tapu_tanis'],
      [N, 'Tapu müdürüne açık konuşmuştun, Hayati Bey yine de seni çağırıyor. Kâğıdın altında elle yazılmış: “Kapı açık demiştim. H.”', 'tapu_acik'],
      [N, 'Bir şey fark ediyorsun: iki aydır ilk kere kimse senin yerine bir şeyi çözmüyor. Sen çözüyorsun. Sırayla.', 'i7_mezar'],
      [N, 'Annenin odasının kapısı aralık, ışığı yanık. Annen uyumuyor; bu zarfı ve o zarfı, iki zarfı aynı gece düşünüyor.']],
      ipucu: 'Aynı gün, iki kapı, bir saat arayla. Birine şimdiden söz vermek öbürünü kapatmaz; ama bu evde bir söz, kırk bir yıl sürebilir.',
      choices: [
        { t: 'Annenin kapısını çal. “Mülakata gideceğim anne.”', to: 'g7', set: 'mulakat_evet', guven: { anne: +2 }, adim: 'i7_yan.mulakat' },
        { t: 'Annenin kapısını çal. “Gitmeyeceğim anne. Sunumum var.”', to: 'g7', set: 'mulakat_hayir', guven: { anne: -1, kaan: +1 }, adim: 'i7_yan.mulakat' },
        { t: 'Kapıyı çalma. Zarfı katla, çantana koy. Sabaha kadar düşün.', to: 'g7', set: 'mulakat_belki', adim: 'i7_yan.mulakat' }] },

    g7: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['anne?mulakat_evet', 'anne?mulakat_hayir'], lines: [
      [N, 'Annen kapıyı açıyor, gözleri kırmızı. “Gideceğim” diyorsun. Annen bir şey demeden sarılıyor.', 'mulakat_evet'],
      ['anne', 'Gidersen git. Ama ben bu sefer kapatmayacağım. Kapıyı sen seç. Bu bir söz.', 'mulakat_evet'],
      [N, 'Annen kapıyı açıyor. “Gitmeyeceğim” diyorsun. Annen yavaşça başını sallıyor, bir şey diyecek ama demiyor; bileğindeki bileziği çeviriyor.', 'mulakat_hayir'],
      ['anne', 'Peki. Ben bu sefer kapatmayacağım. Ama ağlarsam kızma. Kırk bir yıllık bir alışkanlık bu.', 'mulakat_hayir'],
      [N, 'Zarfı katlayıp çantana, KPSS kitabının yanına koyuyorsun; bir ağırlık daha. Annenin kapısının altından sızan ışığa bakıyorsun; sabaha kadar yanacak.', 'mulakat_belki'],
      [N, 'Salondan babanın alçak sesi geliyor, annene uzun uzun bir şey anlatıyor. Babanın bu kadar uzun konuştuğunu hiç duymamıştın. Annen bir şey soruyor, baban gülüyor.'],
      [N, 'Odana geçiyorsun. Saat on biri çeyrek geçe telefonuna bir mail düşüyor; Selma Hanım’dan, bütün ofise.'],
      [N, '“Kaan iki hafta izinde. Bugünden itibaren. Kendi isteğiyle değil, benim kararımla. Yalınkat dosyasını final sunumuna kadar Tolga yönetecek. Stajyerler Tolga’ya bağlı çalışacak. Defne pazartesi dönüyor. Kimse kimsenin masasına dokunmayacak. S.”'],
      [N, 'Bi dakka. Selma Hanım bugün “hepsi bir yöne bakıyor” dedi, şimdi dosyayı o yöne veriyor. Ya Tolga’ya son bir şans veriyor, ya da onu en yakından izlemek istiyor. Yanlış isim söylemekten korkan biri böyle test eder.'],
      [N, 'Kaan izinde, Tolga dosyada. Yani şifreli son sürüm, final sunumu, artık Tolga’nın elinde.'],
      [N, 'Telefonun titriyor. Kaan: “Gördün. Söyleme bir şey. Ben iyiyim. Ama dikkat et. Şifreyi ona ben vermek zorundayım yarın. Selma istedi.”'],
      [N, 'On biri yirmi geçe Tolga: “Çırak. Yarından itibaren benimlesin. Sabah simit bendendir. İlk işimiz: final sunumunun son sürümü. Bana kimden başka güvenirsin?”'],
      [N, 'Defne: “Maili gördüm. Tolga dosyada. Kanarya için kapı açıldı. Her sürüm Tolga’nın elinden geçecek. Kime hangisi gidecek, sen ve ben bileceğiz. Uyu. Ya da uyuma, benim gibi.”'],
      [N, 'Arda: “Parlak’tan avukat maili geldi. Klasöre girdiğim için dava edebilirlermiş. Korkmuyorum. Ama Fermuar korktu, yatağın altına girdi. Uyudun mu?” Ve klavyeyle çizilmiş iki kulak.'],
      [N, 'Ekranın ışığı yüzünde: bir abinin mesajı, bir ekip, bir son sürüm. Ve Defne’nin reçete kâğıdında dört harf: A, B, C, D.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kanarya Susunca. Kavanoz’un yirmi beşinci yılı bir gazinoda kutlanacak, dört farklı sürüm dört farklı kişiye gidecek ve bir kanarya susacak. Ama hangisi?' }
  }
};
