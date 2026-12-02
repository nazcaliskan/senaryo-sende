import { N } from '../_ortak.js';

// İlk Maaş · Sezonluk dizi · Bölüm 7: "Mezarlık"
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

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'ofis', mood: 'gece', bolum: 'Bölüm 7 · Mezarlık', on: ['kaan'], lines: [
      [N, 'Kaan’ın mezarlığında sekiz yılın bütün reddedilmiş fikirleri yatıyor. Bu gece ikiniz o mezarlığı kazıyacaksınız. Ve bir yerde, bir kâğıdın altında, bir abinin eski bir sırrı.'],
      [N, 'Saat on. Ofis boş. Pazartesi gecesi, Defne’nin uzaklaştırıldığı günün gecesi. Bütün gün kimse kimseyle konuşmadı. Tolga altıda çıktı; turnikeden, herkesin gözü önünde, el sallayarak.'],
      [N, 'Kaan yalnızca masasının üstündeki lambayı yakmış. Haliç karanlık, köprünün ışıkları suda sarı yılanlar gibi kıvrılıyor. Brif Defne’nin boş sandalyesinde uyuyor; bütün gün oradan kalkmadı.'],
      [N, 'Kaan alt çekmeceyi tamamen çıkarıyor, rayından. Ağır. İkiniz birden halıya koyuyorsunuz. Kâğıtlar taşıyor; buruşuk, katlanmış, sararmış, bembeyaz. Bazıları kahve lekeli, bazıları gözyaşı lekeli olabilir.'],
      [N, 'İlk gece bu çekmecenin neden boşaltılamadığını sormuştun. Kaan bu gece o sorunun cevabını tersinden veriyor: boşaltıyor. Senin için. Defne için.', 'mezarlik_sor'],
      [N, 'İlk gece bu çekmeceden kendi kâğıdını çıkarmıştın; Kaan kızmıştı. Mezarlıklar kazılmaz, demişti. Bu gece kendisi kazıyor.', 'mezarlik_ac'],
      ['kaan', 'Sekiz yıl. Her şey burada. Her reddettiğim slogan, her çizdiğim sayfa. Benimkiler de. Kimse bilmez; benimkileri de çizdim. Hepsini.'],
      [N, 'Kaan kâğıtları üç yığına ayırıyor, el yordamıyla. Biri stajyerlerin. Biri ekibin; Tolga’nınkiler de içinde, yuvarlak el yazısıyla, köşelerinde küçük bir T. Biri en dipte, ayrı bir zarfta; zarfın üstünde yalnızca “K.”'],
      [N, 'Kendi kâğıdın da stajyer yığınında. “Bana satamadın. K.” İlk gün. İki ay önce. Bir ömür önce.'],
      ['kaan', 'Ne arıyoruz bilmiyorum. Bir şey. Tolga’nın bir şeyi. Ya da benim bir şeyim. Ya da senin. Nereden başlayalım?'],
      [N, 'Kaan Kadıköy’de kupa hakkında bir hafta istemişti. Bir hafta dolmadan Defne gitti. Şimdi Kaan’ın elleri titriyor; öfkeden değil, aceleden.', 'kupa_kaan'],
      [N, 'Vapurda elin elinin üstündeydi. İki gündür bundan hiç söz etmediniz. Şimdi aynı halının üstünde, bir mezarlığın başında, dizleriniz neredeyse değiyor.', 'korkuluk_el'],
      [N, 'Defne’yi herkesin önünde savunmuştun. Kanıtlayacağım demiştin. Selma Hanım bir hafta vermişti. Sana da. Saat işliyor.', 'defne_kalkan'],
      [N, 'Kâğıtların kokusu odayı dolduruyor; eski mürekkep, kahve, toz, biraz da nem. Sekiz yılın kokusu. Bazı kâğıtlar birbirine yapışmış; ayırırken ince bir çıtırtı.'],
      [N, 'Lamba bir an titriyor. Brif gözlerini açıyor, size bakıyor, kapatıyor. Üç yığın. Üç zaman.']],
      ipucu: 'Bir mezarlıkta hangi taşa önce bakarsan, gece o taşın hikâyesiyle geçer. Biri bir suçu, biri bir yarayı, biri bir başlangıcı saklıyor.',
      choices: [
        { t: 'Ekip yığınından Tolga’nın kâğıtlarını aç.', to: 'g0b', set: ['mezar_tolga', 'eski_sizinti'], guven: { kaan: +1 } },
        { t: 'Stajyer yığınından başla. Senden öncekilerin kâğıtları.', to: 'g0b', set: 'mezar_sen', guven: { defne: +1 } },
        { t: 'En dipteki “K.” zarfını aç.', to: 'g0b', set: 'mezar_kaan', guven: { kaan: +2 } }] },

    g0b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Tolga’nın kâğıtları. Yüzlerce. Yuvarlak, kalın el yazısı. Her birinde bir slogan, her birinde Kaan’ın kırmızı çizgisi. Tarih sırasıyla diziyorsunuz. Geçen yıl. Kaan’ın terfi ettiği ay.', 'mezar_tolga'],
      [N, 'Bir kâğıt elinde duruyor. “Her yudum bir mola.” Altında Kaan’ın kırmızı kalemi: “Bana satamadın. K.” Tarih: geçen yıl, mart. Bir maden suyu müşterisi için. Kavanoz o işi kaybetmişti.', 'mezar_tolga'],
      ['kaan', 'Bu. Bunu hatırlıyorum. Maden suyu. Kaybettik. Üç ay sonra... Bekle.', 'mezar_tolga'],
      [N, 'Kaan telefonunu çıkarıyor. Bir şey arıyor. Bulup ekranı sana çeviriyor. Bir gazoz reklamı. Geçen yaz. Parlak Reklam imzalı. Ekranın ortasında büyük harflerle: “HER YUDUM BİR MOLA.”', 'mezar_tolga'],
      [N, 'Aynı cümle. Kelimesi kelimesine. Kavanoz’da reddedilmiş, Kaan’ın çekmecesine gömülmüş bir cümle, üç ay sonra Parlak’ın reklamında. Kaan’ın yüzü lambanın ışığında bembeyaz.', 'mezar_tolga'],
      ['kaan', 'Ben bunu çizdim. Reddettim. O da... başka yere götürdü. Ben fikri öldürdüm, o da gömdüğüm yerden çıkarıp sattı. Bu bir kanıt değil. Bir cümle iki kişinin aklına gelebilir. Ama...', 'mezar_tolga'],
      [N, 'Stajyer yığını. Sekiz yılın stajyerleri. Kâğıtlar bir bir açılıyor; her biri bir yüz, bir ilk gün. “Bunu annen bile almaz. K.” Ağlayan stajyerin kâğıdı. Arkasında silik bir kurşun kalem notu: “Ama ben alırdım.”', 'mezar_sen'],
      [N, 'Her stajyer kâğıdının arkasında Kaan’ın kurşun kalemle yazdığı silik bir not var. Kimse görmemiş. “Cesur ama erken.” “İkinci fikri bekle.” Seninkinde: “Üçüncü fikri bekle.” Herkese bir şey bırakmış; kimse çevirip bakmamış.', 'mezar_sen'],
      ['kaan', 'Çizgiyi önden çekerim. Notu arkaya yazarım. Kimse kâğıdı çevirmez. Çizgi acıtır, herkes çizgiye bakar. Bunu bilerek yaptım mı? Bilmiyorum. Belki korkudan.', 'mezar_sen'],
      [N, 'Zarfı açıyorsun. İçinde tek bir kâğıt. Sararmış, köşeleri yumuşamış. Genç, aceleci bir el yazısı: “Çay bekler. Sen de bekle.” Altında kırmızı değil, yeşil mürekkeple bir çizgi ve bir not: “Bana satamadın. S.”', 'mezar_kaan'],
      ['kaan', 'On yıl önce. İlk günüm. Stajyerdim. Selma çizdi. “Bana satamadın.” Ben bu cümleyi ondan aldım. On yıldır herkese onun cümlesini söylüyorum. Ve bak. Çay bekler. On yıl önce. Senin fikrin. Benim kâğıdımda.', 'mezar_kaan'],
      [N, 'Kaan kâğıdı sana uzatıyor. Ellerin değiyor. Kâğıdın arkasını çeviriyorsun. Yeşil mürekkeple, Selma Hanım’ın yuvarlak el yazısıyla: “Fikir iyi. Sen henüz değil. Bekle.”', 'mezar_kaan'],
      [N, 'Kaan kâğıtların ortasında, halıda, sırtını masaya dayamış oturuyor. Saat gece yarısı. Lamba sarı. Haliç’ten son vapurun düdüğü geliyor; uzun, yorgun.']],
      next: 'g1' },

    g1: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Kâğıtlar halının üstünde, sekiz yıl bir anda gözünüzün önünde. Kaan birini kaldırıyor, okuyor, gülümsüyor; bir başkasını kaldırıyor, yüzü kararıyor. Her kâğıt bir gün. Her gün bir yüz.'],
      [N, 'Kâğıtları yeniden çekmeceye diziyorsunuz. Yavaşça, bir mezarlığı toparlar gibi. Kaan her kâğıdı düzeltip koyuyor. Seninkini en üste koyuyor.'],
      [N, 'Sonra çekmeceyi rayına sürmüyor. Halının üstünde, aranızda bırakıyor. Açık.'],
      ['kaan', 'Sana bir şey söyleyeyim. Kimseye söylemedim. İlk gün senin kâğıdını çizdiğimde elim titredi. Hiç titremez. Sekiz yılda bir kez bile. O gün titredi. Bilmiyorum neden. Belki sen bana bakıyordun; herkes kâğıda bakar, sen bana baktın.'],
      [N, 'Kaan bunu söylerken sana bakmıyor. Çekmeceye bakıyor. Ama sesi, ofiste hiç duymadığın bir yerden geliyor; derinden, kırık, yumuşak.'],
      ['kaan', 'Deneme süresindesin. Ben senin takım liderinim. Bu yanlış. Bunu biliyorum. Biliyorsun. Selma bilir. Nurten Abla zaten çoktan bilir. Ama bu gece her şey bir mezarlıktan çıktı, bu da çıksın istedim.'],
      [N, 'Vapurda elin onunkinin üstündeydi. Başparmağı bir kez kıpırdamıştı. Bir imza gibi. Şimdi aynı el halının üstünde, açık, avucu yukarı.', 'korkuluk_el'],
      [N, 'Vapurda “deneme süresine dahil mi” diye sormuştun. Kaan şimdi aynı şakayı ciddiye çeviriyor. Dahil. Her şey dahil.', 'korkuluk_saka'],
      [N, 'Vapurda elini çekmiştin. Kaan bunu unutmadı. Bu yüzden şimdi söylerken sana bakmıyor; bir daha çekilmekten korkar gibi.', 'korkuluk_geri'],
      [N, 'Aşağıda, hanın kapısında bir ses. Bekçi kapıyı kontrol ediyor; anahtar şıngırtısı, ayak sesleri, sonra sessizlik. Brif uyanıp gerniyor ve Kaan’ın kucağına atlıyor. Kaan kediyi okşuyor, gözleri sende.'],
      [N, 'Kaan’ın parmakları kedinin tüylerinde yavaşlıyor. Bir an gözlerini kapatıyor. Lambanın ışığı göz kapaklarında. Yorgun, genç, savunmasız; ilk gün kırmızı kalemle kâğıdını çizen adama hiç benzemiyor.'],
      [N, 'Kaan’ın kirpiklerinde lambanın ışığı. Bir şey bekliyor. Ya da hiçbir şey beklemiyor; yalnızca söylediği için hafiflemiş.']],
      ipucu: 'Bir itirafa verilen cevap, yarının sabahını değiştirir. Ofiste her şey görülür; ama bu gece burada yalnızca bir kedi var.',
      choices: [
        { t: 'Ona sarıl. Uzun. Hiçbir şey söylemeden.', to: 'g1b', set: 'gece_saril', guven: { kaan: +2, arda: -1 } },
        { t: 'Elini tut. “Ben de baktım. Hâlâ bakıyorum.”', to: 'g1b', set: 'gece_el', guven: { kaan: +1 } },
        { t: '“Kaan... Önce bu iş bitsin. Sonra konuşalım.”', to: 'g1b', set: 'gece_ayril', guven: { defne: +1 } }] },

    g1b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Ona sarılıyorsun. Kaan bir an kaskatı kesiliyor, sonra gevşiyor. Kollarını sana dolarken Brif aranızdan kaçıyor, homurdanarak. Kaan’ın kazağından kahve ve kâğıt kokusu.', 'gece_saril'],
      [N, 'Ne kadar kalıyorsunuz öyle, bilmiyorsun. Haliç’ten bir vapur geçiyor, ışıkları tavanda kayıyor. Kaan’ın nefesi saçında. “Sağ ol” diyor sonunda, çok alçak. “Sağ ol.”', 'gece_saril'],
      [N, 'Elini tutuyorsun. Kaan parmaklarını seninkilerin arasına geçiriyor; yavaşça, sanki bir şeyi bozmaktan korkar gibi. Gülümsüyor. Bu sefer dudağının ikinci kenarı da kalkıyor.', 'gece_el'],
      ['kaan', 'Hâlâ bakıyor musun? Ben de. Ama ofiste değil. Burada değil. Bu iş bitince. Söz.', 'gece_el'],
      [N, 'Kaan başını sallıyor. Yavaşça. Gözlerinde bir şey kapanıyor ama kırgın değil; anlayışlı. “Haklısın” diyor. “Her zaman haklısın. Bu sinir bozucu.” Gülüyor. Sen de.', 'gece_ayril'],
      [N, 'Kaan çekmeceyi rayına sürüyor. Kapatırken bir an duruyor. “Ama bu da mezarlığa girmiyor” diyor. “Bu çekmecenin dışında kalıyor.”', 'gece_ayril'],
      [N, 'Saat bir. Merdivenden iniyorsunuz. Kaan her katta ışığı yakıyor. İlk geceki gibi. Hanın kapısında duruyor.'],
      ['kaan', 'Yarın sabah erken geleceğim. Tolga’dan önce. Masasına bakacağım. Bir şey bulmam lazım. Bir şey. Sen gelme. Bu benim işim. Eğer yakalanırsam, sen orada olmamalısın.'],
      [N, 'Kaan bunu söylerken yüzü ciddi; bir takım lideri yüzü. Ama ceketinin yakasını düzeltirken parmakları senin omzuna değiyor, bir saniye. Sonra kendini toparlıyor, telefonunu çıkarıp bir taksi çağırıyor.'],
      [N, 'Kaan taksiye biniyor. Pencereden el sallıyor. Taksi köprüye doğru kayboluyor. Sen hanın kapısında, Karaköy’ün gece yarısında, elinde bir kâğıt olmadan, avucunda bir sıcaklıkla duruyorsun.']],
      next: 'g1c' },

    g1c: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Sabah yedi. Kurtuluş’taki mutfak. Üç saat uyudun. Annen çay demlemiş, peyniri kesmiş, domatesi dilimlemiş. Masada bir saklama kabı, kapağında sarı kâğıt: “Öğlen. Hepsini ye.” İki ay önceki gibi.'],
      [N, 'Annen bu sabah konuşmuyor. Ekmeği kızartıyor, çevirip yeniden kızartıyor. Bileğindeki ince bilezik tost makinesinin ışığında parlıyor.', 'maas_anne'],
      [N, 'Annen bu sabah konuşmuyor. Ekmeği kızartıyor, çevirip yeniden kızartıyor. Babanın deri defterini dün akşam komodinde görmüş; sormadı. Bu sabah da sormuyor. Ama defterin olduğu yöne iki kez bakıyor.', 'maas_baba'],
      [N, 'Baban gazetesini açmış. Kenarlarda bu sabah bir şey yok. Kalemi masada, kapağı kapalı. Baban bu sabah çizmiyor; bir şey bekliyor gibi.'],
      ['anne', 'Gece geç geldin. Yine. Ben bir şey demiyorum. Yalnızca... iki ay oldu. Bir ay daha. Sonra ne olacak, kim kalacak, bilmiyorsun. Ben de bilmiyorum. İkimiz de bilmiyoruz. Bu iyi bir şey değil.'],
      [N, 'Annenin sesi sert değil. Yorgun. Bir aydır aynı cümleyi farklı kelimelerle söylüyor; bu sabah kelimeleri bitmiş gibi.'],
      [N, 'Kaan’ın avucunun sıcaklığı hâlâ elinde. Annenin mutfağında, peynir tabağının yanında, kimsenin bilmediği bir şey.', 'gece_el'],
      [N, 'Kaan’ın kazağının kahve ve kâğıt kokusu hâlâ üstünde. Annen bir an burnunu kırıştırıyor. Bir şey sormuyor.', 'gece_saril'],
      [N, 'Kabı çantana koyuyorsun. Kapıdan çıkarken annen arkandan sesleniyor: “Kimseye verme!” Baban da bir şey söylüyor, alçak, gazetenin arkasından: “Ver istersen.” Kapı kapanıyor.']],
      next: 'g2' },

    g2: { set: 'ofis', on: ['kaan', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Merdiveni çıkarken her katta bir şey hissediyorsun. Dövme stüdyosunun kapısı kapalı. Avukatın paspası yerinde. Ama üçüncü katın sahanlığında yere düşmüş bir susam. Bir tane daha. Bir iz gibi, yukarıya.'],
      [N, 'Salı sabahı. Saat sekiz otuz bir. Kaan “gelme” dedi. Geldin. Merdivenin son basamağında, mavi kapının önünde, içeriden sesler duyuyorsun.'],
      [N, 'Tolga’nın sesi. Yüksek. Ofiste hiç duymadığın kadar yüksek. Kapıyı itiyorsun.'],
      [N, 'Kaan Tolga’nın masasının başında. Tolga’nın çekmecesi açık. Kâğıtlar masanın üstüne yayılmış. Tolga kapının yanında, simit poşeti elinden düşmüş, simitler yerde, susamlar halıda.'],
      ['tolga', 'Ne yapıyorsun? Benim masamda ne yapıyorsun? On dört yıl! On dört yıldır bu masa benim! Kimse dokunmadı! Selma bile!'],
      ['kaan', 'Bir şey arıyordum.'],
      ['tolga', 'Ne arıyordun? Ne? Suçlu mu? Bir abi mi? Kendi suçunu birinin masasına gömmek mi?'],
      [N, 'Kaan bir şey demiyor. Ellerini iki yana açıyor; bir şey saklamadığını gösterir gibi. Ama yüzü kızarmış; ilk kez, herkesin önünde, yakalanmış bir çocuk gibi.'],
      [N, 'Tolga’nın yüzü kıpkırmızı. Ama gözleri; gözleri bir an ofisi tarıyor, kimin orada olduğunu sayıyor. Sana değiyor. Sonra yine Kaan’a. Sesi kırılıyor, bir abinin yarası gibi.'],
      [N, 'Nurten Abla kapının yanında donup kalmış. Elinde lokum kutusu. Selma Hanım’ın odasının kapısı açılıyor. Selma Hanım terlikleriyle çıkıyor. Gözlüğü başının üstünde. Bir şey söylemiyor; yalnızca bakıyor.'],
      ['selma', 'Kaan. Bırak o kâğıtları.'],
      [N, 'Kaan kâğıtları bırakıyor. Elleri boş. Kupası yok Tolga’nın masasında; Tolga her akşam eve götürüyor. Bulunacak bir şey yoktu. Kaan bunu şimdi anlıyor; yüzünden okunuyor.'],
      [N, 'Bu gece Mezarlık’ta Tolga’nın eski cümlesini buldunuz. “Her yudum bir mola.” Kâğıt şu anda Kaan’ın masasında, bir dosyanın içinde. Selma Hanım bunu bilmiyor.', 'mezar_tolga'],
      [N, 'Defne’yi savunmuştun dün. Bugün aynı ofiste, aynı halının üstünde, Kaan suçlu gibi duruyor.', 'defne_kalkan'],
      [N, 'Dün Tolga’yı herkesin önünde suçlamıştın. Kanıtsız. Şimdi Tolga sana bakıyor; bir abinin bakışı değil bu. Bir hesap.', 'tolga_sucla'],
      ['selma', 'Kaan, başka birinin masasını karıştırmak. Bu ofiste. Benim ofisimde. Bir açıklaman var mı?']],
      ipucu: 'Selma Hanım bir açıklama istiyor ama bir isim de dinler. Elindeki şey bir kanıt mı, yoksa yalnızca bir cümle mi? Yanlış anda söylenen bir cümle, doğru kişiyi uyandırır.',
      choices: [
        { t: '“Selma Hanım, Kaan’la dün gece birlikteydik. Bir şey bulduk. Gösterebilirim.”', to: 'g2b', set: 'kaan_eski', if: 'mezar_tolga', guven: { kaan: +1 } },
        { t: '“Kaan kendi için değil, Defne için aradı. Hepimiz için.”', to: 'g2b', set: 'kaan_savun', guven: { kaan: +1 } },
        { t: 'Sus. Kaan sana gelme dedi. Bu onun savaşı.', to: 'g2b', set: 'kaan_sus', guven: { kaan: -1 } }] },

    g2b: { set: 'ofis', on: ['kaan', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Kaan’ın masasındaki dosyayı alıp Selma Hanım’a uzatıyorsun. “Her yudum bir mola.” Kırmızı çizgi. Tarih. Kaan telefonunda Parlak’ın gazoz reklamını açıyor. Selma Hanım ikisine uzun uzun bakıyor.', 'kaan_eski'],
      [N, 'Tolga’nın yüzü bir an donuyor. Sonra gülüyor; acı, kısa. “Bir cümle” diyor. “Bir cümle. Herkesin aklına gelir. Her yudum bir mola. Çaycılar bile söyler bunu.”', 'kaan_eski'],
      ['selma', 'Belki. Belki de değil. Bunu saklayacağım. Ama bir cümle bir insanı suçlamaya yetmez. Yalnızca bir soru açar.', 'kaan_eski'],
      [N, 'Selma Hanım sana dönüyor. “Defne için” diyorsun. Selma Hanım’ın kaşları kalkıyor. Tolga gülüyor, acı acı. “Defne için birinin masası karıştırılır mı?” Kimse cevap vermiyor.', 'kaan_savun'],
      [N, 'Kaan sana bakıyor. Gözlerinde bir teşekkür, bir de bir sitem: gelme demiştim.', 'kaan_savun'],
      [N, 'Susuyorsun. Kaan sana bir kez bile bakmıyor. Gelme demişti; geldin ve sustun. İkisi de doğru, ikisi de yanlış.', 'kaan_sus'],
      ['selma', 'Kaan, odama. Tolga, sen de. Ayrı ayrı. Önce Kaan. Diğerleri işinize dönün. Bu ofiste bugün kimse kimsenin masasına dokunmayacak.'],
      [N, 'Kaan Selma Hanım’ın odasına giriyor. Kapı kapanıyor. Tolga yere eğilip simitleri topluyor. Birer birer. Susamları avucuna süpürüyor. Kimse yardım etmiyor. Sonra Nurten Abla eğiliyor, birini alıyor, Tolga’ya uzatıyor.'],
      [N, 'Tolga Nurten Abla’ya bakıyor. Nurten Abla ona. Yirmi altı yıl ile on dört yıl. Bir şey söylemiyorlar. Tolga simidi alıyor. Nurten Abla masasına dönüyor. Ama lokum kutusunu açmıyor; kapalı.']],
      next: 'g2c' },

    g2c: { set: 'ofis', on: ['selma'], lines: [
      [N, 'Kaan yirmi dakika sonra çıkıyor. Yüzünde hiçbir şey yok. Masasına gidip laptopunu kapatıyor, çantasına koyuyor. Kimseye bakmadan kapıdan çıkıyor. Merdivende ayak sesleri. Sonra Tolga giriyor odaya. On dakika. Sonra Tolga çıkıyor, gülümseyerek.'],
      [N, 'Sonra Selma Hanım kapıda beliriyor ve parmağıyla seni çağırıyor. Yalnızca seni.'],
      [N, 'Selma Hanım’ın odasında fesleğen kokusu. Brif hasır sepetinde. Selma Hanım masasının arkasına geçmiyor; pencerenin önündeki iki sandalyeden birine oturuyor, öbürünü sana gösteriyor. İki sandalye, bir pencere, Haliç.'],
      ['selma', 'Sana bir şey anlatacağım. Bunu kimseye anlatmadım. Kaan’a bile. Çünkü sen bu ofise ilk gün kavanozu yıkayarak girdin. Yirmi beş yılda üçüncü kez yıkandı o kavanoz.'],
      [N, 'Selma Hanım gözlüğünü çıkarıyor, kucağına koyuyor. Gözleri gözlüksüz yorgun, ama keskin. Pencereden bir martı geçiyor; gölgesi yüzünden kayıyor.'],
      ['selma', 'On yıl önce Tolga’yı ben geri çağırdım. Parlak’tan. Bir yıl orada kalmıştı. Bir şey olmuştu; ne olduğunu tam bilmiyorum, Cem bana anlatmadı, Tolga da anlatmadı. Ama Tolga döndüğünde utanıyordu. Bir insan utanınca ona ikinci bir şans verilir. Ben öyle düşünürüm.'],
      ['selma', 'Şimdi elimde bir cümle var. Her yudum bir mola. Bir kupa var, birinin söylediği. Bir yazıcı kaydı, bir turnike. Hepsi bir yöne bakıyor gibi. Ama ben yirmi beş yıldır bu kavanozu dolduruyorum ve bir şey öğrendim: insanlar bir yöne baktığında, asıl şey arkada olur.', 'kaan_eski'],
      ['selma', 'Kaan bir masayı karıştırdı. Bunun bir bedeli var. Tolga’nın masası on dört yıldır onun evi. Ama Kaan bunu kendisi için yapmadı, biliyorum. Bilmek yetmiyor. Bir ofiste herkesin aynı kurala uyması lazım. Yoksa kavanoz kırılır.'],
      [N, 'Selma Hanım bir süre susuyor. Sonra elini senin dizine koyuyor; bir anne gibi değil, bir öğretmen gibi.'],
      ['selma', 'Sana bir şey sormayacağım. Ne bildiğini sormayacağım. Ama final sunumunda Feride Hanım bu odaya bir isim duymaya gelecek. Ya o ismi sen söylersin, ya ben. Ben söylersem, yanlış isim olabilir. Yaşlı kadınlar da yanılır.'],
      [N, 'Selma Hanım ayağa kalkıyor. Görüşme bitti. Kapıya yürürken arkandan bir şey söylüyor; alçak, neredeyse kendi kendine.'],
      ['selma', 'Bir de... Kaan iyi bir çocuk. Ona bunu söylemedim hiç. On yıl. Sen söyleme. Ama bil.'],
      [N, 'Odadan çıkınca Nurten Abla seni masasına çağırıyor. Gözleri kızarık. Lokum kutusu bu sefer açık, ama içinde lokum değil; bir kutu daha. Pahalı, kurdeleli, bir şekerci kutusu.'],
      ['nurten', 'Tolga getirdi bunu dün akşam. Yirmi altı yılda bir kez bile lokum getirmedi bana, hep benimkinden yedi. Dün getirdi. “Abla, gönlünü alayım” dedi. Neyin gönlünü? Ben bir şey demiyorum.'],
      [N, 'Nurten Abla şekerci kutusuna dokunmuyor. Kurdelesi hâlâ bağlı.'],
      ['nurten', 'Bir de geçen ay avans istedi benden. Maaş avansı. Kızının okulu için. Veremem dedim, Selma’nın imzası lazım. Selma’ya gitmedi. Gitmezdi, gururludur. Sonra bir hafta sonra hesabına bir para yattı, dışarıdan. Nereden bileyim? Ben bordroları görürüm, hesapları görmem. Ama o gün çok sevinçliydi. Herkese simit aldı, iki poşet.'],
      [N, 'Nurten Abla sana bakıyor. Gözlerinde yirmi altı yılın bütün dedikoduları ve bir tanesinin ağırlığı. Bu bir dedikodu değil. Bunu ikiniz de biliyorsunuz.'],
      ['nurten', 'Ben bir şey demiyorum. Bu sefer gerçekten demiyorum. Yalnızca söylüyorum. Sen ne yaparsan yap. Ama Defne’yi o çekmeceye ben koymadım; bunu bil.'],
      [N, 'Kapıyı kapatırken Selma Hanım’ı son kez görüyorsun: pencerenin önünde, Brif kucağında, Haliç’e bakıyor. Terlikleri yan yana, halının üstünde. Bir kadın, yirmi beş yıl, bir kavanoz.']],
      next: 'g3' },

    g3: { set: 'kafe', on: ['tolga'], lines: [
      [N, 'Öğle. Tolga seni kapıda yakalıyor. “Gel” diyor. “Bir çay. Aşağıda. Konuşmamız lazım.” Sesi sakin. Sabahki öfke yok. Gözleri yorgun.'],
      [N, 'Köşe Kahve. Tezgâhta Arda yok; başka biri, yeni bir kız, sipariş alıyor. Tolga pencerenin yanındaki masaya oturuyor. Kupasını çantasından çıkarıp masaya koyuyor. Çayını kupaya döküyor.'],
      [N, 'DÜNYANIN EN İYİ ABİSİ. Kulpun dibinde yapıştırıcı çizgisi. Masanın üstünde, aranızda, öğle ışığında.'],
      [N, 'Fotoğrafta gördüğün kupa. Şimdi bir kol boyu ötede. Tolga onu gövdesinden kavrıyor, bir yudum alıyor, bırakıyor.', 'delil_kupa'],
      ['tolga', 'Sana bir şey söyleyeceğim çırak. Kimseye söyleme. Ben gidiyorum. Final sunumundan sonra. Parlak. Cem bana kreatif direktörlük teklif etti. On dört yıl sonra. Bir tabela, bir oda, kızımın okulu. Hepsi.'],
      [N, 'Tolga kupasını iki eliyle kavrıyor. Kulpuna değmeden. Gözleri pencerede, Karaköy’ün öğle kalabalığında; bir çocuk dondurma düşürüyor, annesi eğilip topluyor.'],
      ['tolga', 'Biliyor musun, Elif dün aradı. “Baba, sergim var” dedi. Milano’da. İlk sergisi. Gidemem. Bilet yok, para yok, izin yok. “Gelemem kızım” dedim. “Biliyorum baba” dedi. Biliyorum baba. Bu iki kelime insanı bitirir çırak.'],
      [N, 'Tolga bunu söylerken gülümsüyor. Abi gülümsemesi. Ama elleri kupanın etrafında, sıkı.'],
      ['tolga', 'Seni de götürmek istiyorum. Çırağım olarak. Maaşının iki katı. Kadro. Deneme süresi yok. Kaan yok, Defne yok, kavga yok. Sen ve ben. Fikirlerin benim sözlerimle. İlk günkü gibi.'],
      [N, 'İlk günkü gibi. Fikrini ona anlattığın gün. Kahverengi defterine yazdığı gün. Demini bekle.', 'fikir_tolga'],
      [N, 'Kızını anlatmıştı sana. Elif. Milano. Faturalar. Şimdi bir tabela, bir oda, bir okul. Her şey bir hesap gibi kapanıyor.', 'tolga_kizi'],
      [N, 'Neden döndüğünü sormuştun. “Bir fikir. Başkasının fikri. Ben getirdim.” Şimdi ikinci kez gidiyor. Bu sefer ne getiriyor?', 'tolga_gecmis'],
      [N, 'Dün gece Mezarlık’ta onun eski cümlesini gördün. Her yudum bir mola. Şimdi o cümleyi yazan el, karşında kupa tutuyor.', 'mezar_tolga'],
      [N, 'Kafenin yeni barmeni masanıza iki bardak su bırakıyor. Bardakların üstünde hiçbir çizim yok. Tezgâhın arkasındaki kavanoz da yok; Arda’nın kemirilmiş kalemlerinin kavanozu. Bir şey eksik bu kafede.'],
      ['tolga', 'Düşün. Acele etme. Ama finalden önce söyle. Cem bekleyemez. Hızlı olan kazanır, biliyorsun.']],
      ipucu: 'Bir teklifi geri çevirmek bir kapıyı kapatır. Ama bazen bir kapıyı açık tutmak, içeride ne olduğunu görmenin tek yoludur. Bunun bir bedeli de olur.',
      choices: [
        { t: '“Hayır abi. Ben Kavanoz’da kalıyorum.”', to: 'g3b', set: 'tolga_red', guven: { anne: +1 } },
        { t: '“Düşüneyim abi.” Gerçekten düşün.', to: 'g3b', set: 'tolga_dusun' },
        { t: 'İlgileniyormuş gibi yap. “Anlat abi. Parlak’ta ne yapacağız?”', to: 'g3b', set: 'tolga_oyun', guven: { kaan: +1 } }] },

    g3b: { set: 'kafe', on: ['tolga', 'arda'], lines: [
      [N, 'Tolga başını sallıyor. “Bilirdim” diyor. “Sen sadık bir çıraksın. Kavanoz’un çırağı.” Gülümsüyor ama gözleri seni bir kez daha tartıyor; kime sadık olduğunu ölçer gibi.', 'tolga_red'],
      [N, 'Tolga elini omzuna koyuyor. “Düşün” diyor. “Ama hızlı düşün. Kavanoz batıyor çırak. Ben batan gemide kalmam, kızım var.” Kalkıyor, kupasını çantasına koyuyor.', 'tolga_dusun'],
      [N, 'Tolga’nın gözleri parlıyor. Anlatıyor: yirmi üçüncü katta bir ofis, cam duvarlar, deniz manzarası, bir espresso makinesi. Senin masan, onun odasının önünde. Final sunumundan bir hafta sonra.', 'tolga_oyun'],
      ['tolga', 'Bir şey daha. Final sunumunun dosyası artık şifreli, biliyorsun. Kaan’ın bilgisayarında. Kaan izne çıkarsa... Neyse. Sen bana yalnızca hangi sürümün son olduğunu söylersin. Ben gerisini hallederim. Bunu Parlak’a götürmem için değil, bizim için. Ne olur ne olmaz.', 'tolga_oyun'],
      [N, 'Tolga bunu öylesine söylüyor, bir şaka gibi. Ama söyledi. Sen de duydun. İçinde bir şey buz kesiyor; yüzün gülümsüyor.', 'tolga_oyun'],
      [N, 'Tolga çıkıyor. Kapının çanı. Sen masada kalıyorsun. Kahven soğumuş. Kapı yeniden açılıyor. Arda. Önlüğü yok. Elinde bir koli, kolinin içinde kalemler, bir kupa, bir çizim defteri.'],
      [N, 'Arda masana oturuyor. Koliyi yere bırakıyor. Yüzü solgun ama gülümsüyor; yalnızca sol tarafı.'],
      ['arda', 'Parlak beni attı. Bu sabah. Bir mail. “Erişim kayıtlarınızda olağandışı bir hareket tespit edilmiştir. Sözleşmeniz feshedilmiştir.” Kaynak_K. Kim açmış, saat kaçta. Ben açtım. Gece üçte.'],
      [N, 'Arda koliden bir kalem çıkarıyor. Seninki; kemirilmemiş, siyah. Masaya koyuyor.', 'arda_hediye'],
      ['arda', 'Kafe de beni bu ay çıkarıyor. Kafe sahibi Parlak’ın ofisine kahve veriyormuş, haberleri gelmiş. Kira var. Fermuar var. Bir de... sen varsın. Gerçi sen var mısın, onu da bilmiyorum.']],
      ipucu: 'Arda senin için bir kapı açtı ve o kapı onun üstüne kapandı. Ona ne vereceğin, ne kadar yakın duracağını da söyleyecek.',
      choices: [
        { t: 'Elini tut. “Buradayım. Bir şey bulacağız.”', to: 'g3c', set: 'arda_teselli', guven: { arda: +2, kaan: -1 } },
        { t: '“Özür dilerim Arda. Senden ben istedim. Benim yüzümden.”', to: 'g3c', set: 'arda_ozur', guven: { arda: +1 } },
        { t: '“Selma Hanım’la konuşacağım. Kavanoz’a bir çizer lazım.”', to: 'g3c', set: 'arda_is', guven: { arda: +1, kaan: +1 } }] },

    g3c: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Elini tutuyorsun. Arda’nın eli sıcak, mürekkepli. Parmakları bir an duruyor, sonra seninkileri sıkıyor. İki yıl önceki otogarda tutmadığın el.', 'arda_teselli'],
      ['arda', 'Buradasın. Bunu iki yıldır duymak istiyordum. Kirayı halletmem bu kadar kolay olsaydı.', 'arda_teselli'],
      [N, 'Arda başını iki yana sallıyor. “Ben istedim” diyor. “Sen yalnızca sordun. Ben açtım. Gece üçte. Bunu kendim için yaptım. Biraz da senin için. Ama çoğu kendim için. Parlak’a çizdiğim her karede senin fikrin vardı.”', 'arda_ozur'],
      [N, 'Arda’nın gözleri büyüyor. “Kavanoz mu?” diyor. “Sizin Kavanoz mu? Selma Hanım’ın terliklerinin olduğu yer mi?” Gülüyor, ilk kez bütün yüzüyle. “Kaan Bey beni öldürür.” Ama gözlerinde bir umut.', 'arda_is'],
      [N, 'Arda koliyi kucaklıyor, kalkıyor. Kapıda duruyor. “Bir şey daha” diyor. “Kaynak_K’nin erişim kaydında bir şey gördüm, beni atarlarken yolladılar, kanıt diye. Benim girişlerim. Bir de başka biri. Dosyayı yükleyen hesap. Rakamlardan bir adres. Dosyayı perşembe gecesi saat 20.31’de yüklemiş.”'],
      [N, '20.31. Tolga turnikeden 19.50’de çıktı. Karaköy’den bir yere, kırk bir dakika. Bir masa, bir lamba, bir kupa. Bir telefon kamerası. Otuz iki fotoğraf.', 'delil_turnike'],
      [N, '20.31. O gece ofiste kim vardı? Kaan, Defne, sen. Kim yoktu? Kafandaki listede saatler yer değiştiriyor.', '!delil_turnike'],
      [N, 'Arda gidiyor. Kapının camından onu izliyorsun; koli kucağında, kaldırımda duruyor, bir an Karaköy’e bakıyor; sanki bir daha bakamayacakmış gibi. Sonra Galata’ya doğru yürüyor. Kolinin içinde bir kavanoz kemirilmiş kalem tıkırdıyor.'],
      [N, 'Arda gidiyor. Telefonun titriyor. Defne: “Eczanedeyim. Moda. Gel. Bir fikrim var. Babamdan. Lütfen.”']],
      next: 'g4' },

    g4: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Moda. Bir ara sokak. Defne’nin babasının eczanesi; yeşil haçlı tabela, vitrinde vitamin kutuları, kapının üstünde bir çan. Defne eczanenin önünde, beyaz önlükle. Yedek anahtarı kullanmış.'],
      [N, 'Eczanenin içi serin, dezenfektan ve kâğıt kokuyor. Raflar tavana kadar; her rafın kenarında küçük, el yazısı etiketler. Defne’nin el yazısı. Bir haftada bütün eczaneyi yeniden etiketlemiş.'],
      [N, 'İçeride babası, gözlüklü, saçları beyaz, bir reçeteyi okuyor. Seni görünce başını sallıyor. Defne sana çay getiriyor; eczanenin arka odasında demlenmiş, plastik bir bardakta.'],
      ['defne', 'Babam bir haftadır benimle konuşuyor. Evde kalınca eczaneye geldim. Önlüğü giydim. İlk gün “Yakışıyor” dedi. Kızdım. Sonra baktım, yakışıyor. Bu da sinir bozucu.'],
      [N, 'Defne gülüyor; yorgun ama gerçek. Sonra eczanenin tezgâhını gösteriyor. Tezgâhın üstünde bir yığın reçete; her birinin köşesinde küçük, farklı bir işaret. Bir nokta, bir çizgi, bir yıldız.'],
      ['defne', 'Babam her reçeteye küçük bir işaret koyar. Hangi kalfaya verdiğini bilsin diye. Bir ilaç yanlış giderse, kimin elinden geçtiğini bulur. Yirmi yıldır. Kimse fark etmez.'],
      [N, 'Defne bir reçeteyi kaldırıyor. Köşede minicik bir yıldız. Babası tezgâhın arkasından bakıyor, gözlüğünün üstünden. “Kanarya” diyor. “Eskiden madenciler kafeste kanarya götürürdü. Kanarya susarsa gaz var demektir.”'],
      ['defne', 'Anladın mı? Final sunumunun dört farklı sürümünü yaparız. Her birinde küçük, farklı bir şey. Bir kelime, bir görsel, bir renk. Her şüpheliye bir sürüm. Parlak hangisini kullanırsa, sızdıran odur.'],
      [N, 'Defne’nin babası bir müşteriye ilaç veriyor; kutuyu poşete koymadan önce reçetenin köşesindeki işarete bir kez dokunuyor. Hiç bakmadan. Yirmi yıllık bir el.'],
      [N, 'Defne’nin gözleri parlıyor. Bir haftalık uzaklaştırma yüzünden değil; bir fikrin parıltısı bu. İlk gün çay ocağının önündeki Defne.'],
      [N, 'Kupayı ona anlatmıştın. Her şeyi. Defne’nin cebindeki katlanmış notta bir isim vardı. Şimdi o ismi bir tuzağa koymak istiyor.', 'defne_hepsi'],
      [N, 'Ona söz vermiştin: her şeyi. Defne bu sözü tutmanı bekliyor; tuzağın planını seninle kuruyor.', 'defne_soz'],
      [N, 'Ona bazı şeyleri söylemediğini söylemiştin. Defne yine de seni çağırdı. Bir ortak bulamadı mı, yoksa hâlâ sana mı inanıyor?', 'defne_mesafe'],
      [N, 'Tolga’ya ilgileniyormuş gibi yaptın. Tolga sana hangi sürümün son olduğunu soracak. Bu bir kapı. Kanarya için mükemmel bir kapı.', 'tolga_oyun'],
      ['defne', 'Ama kime? Kaç sürüm? Dört şüpheli: Tolga, Kaan, Nurten Abla, Arda. Ya da yalnızca ikisi. Ya da hiç yapmayız, beklemeyi seçeriz. Sen söyle. Benim adım zaten kirli.']],
      ipucu: 'Bir tuzak ne kadar genişse o kadar çok insanı yaralar. Ne kadar darsa, yanlış kişiyi yakalama ihtimali o kadar büyük. Beklemek de bir seçim; ama saat işliyor.',
      choices: [
        { t: '“Dört sürüm. Herkese. Kaan dahil. Kendimize bile güvenmemeliyiz.”', to: 'g4b', set: 'kanarya_dort', guven: { defne: +1, kaan: -1 } },
        { t: '“İki sürüm. Tolga ve Kaan. Sonuçta iki ihtimal var.”', to: 'g4b', set: 'kanarya_iki' },
        { t: '“Bekleyelim. Kaan izindeyken dosyaya kimse dokunamaz.”', to: 'g4b', set: 'kanarya_bekle', guven: { kaan: +1, defne: -1 } }] },

    g4b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Defne başını sallıyor. Bir reçete kâğıdının arkasına dört satır yazıyor: A, B, C, D. Her harfin yanına bir isim. “Dört kanarya” diyor. “Biri ötmeyecek.”', 'kanarya_dort'],
      [N, 'Defne iki satır yazıyor: A Kaan, B Tolga. “İki kanarya” diyor. “Az ama keskin. Yanlış yazdıysak... yanlış yazmadık.”', 'kanarya_iki'],
      [N, 'Defne bir süre bir şey demiyor. Sonra reçete kâğıdını katlayıp önlüğünün cebine koyuyor. “Peki” diyor. “Bekleriz. Ama cebimde duruyor. Lazım olursa.”', 'kanarya_bekle'],
      [N, 'Defne’nin babası tezgâhın arkasından çıkıp kapıya kadar geliyor. Elini sıkıyor. Avucu kuru, sıcak. “Kızım senden çok söz ediyor” diyor. “Ortak, diyor. Ben de ortaklık bilirim. Otuz yıl bu eczanede annesiyle. Ortaklık, kimin ne zaman yorulduğunu bilmektir.”'],
      [N, 'Defne’nin babası sana bir şey daha uzatıyor: küçük bir kutu, içinde naneli pastiller. “Sınav pastili” diyor. “Defne lise sınavlarında bunları yerdi. Sunum da bir sınav.” Defne gözlerini deviriyor, gülerek.'],
      [N, 'Defne babasına bakıyor. Bir şey diyecek gibi oluyor; demiyor. Önlüğünün cebine elini sokuyor, yeşil haçlı anahtarlığı sıkıyor.'],
      [N, 'Eczaneden çıkınca Moda’nın sokakları akşam serinliğinde. Bir fırından son ekmekler çıkıyor, bir manav kasaları topluyor, bir kız balkondan sardunyalarını suluyor; su damlaları kaldırıma düşüyor, ayaklarının dibine.'],
      [N, 'Yürürken kafanda tuzak kuruluyor. Dört sürüm. Ya da iki. Her birinde küçük bir fark. Bir kelime. Bir renk. Bir görsel. Kimin hangi kâğıdı alacağını yalnızca siz bileceksiniz. Bir eczacının reçete yıldızları gibi.'],
      [N, 'Ve Kaan. Kaan da şüpheliler listesinde, en azından bir sürümle. Dün gece Mezarlık’ta elini tuttuğun ya da tutmadığın Kaan. Bir tuzak herkesi eşitler. Bu adil mi, acımasız mı?'],
      [N, 'Moda’dan Kadıköy iskelesine yürüyorsun. Akşam. Telefonun titriyor. Annen. Mesaj değil, arama. Bir kez. İki kez. Annen akşam yedide aramaz. Açıyorsun.'],
      ['anne', 'Eve gel. Hemen. Babanın dolabında bir kutu buldum. Ben bir şey demiyorum. Ama eve gel.']],
      next: 'g5' },

    g5: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kurtuluş’taki evin salonu bir sergi gibi. Halının üstüne, sehpanın üstüne, koltuğun kollarına yüzlerce kâğıt yayılmış. Sararmış, kurşun kalem. Karikatürler. Martılar, bakanlar, postacılar, kuşlar.'],
      [N, 'Ortada eski bir ayakkabı kutusu. Kapağında babanın el yazısıyla: “R. Eski.” Annen koltukta oturuyor, elinde bir kâğıt. Baban pencerenin önünde ayakta, sırtı size dönük.'],
      [N, 'Kâğıtların bazıları o kadar eski ki kenarları un gibi dağılıyor. Bazıları yeni; geçen yıl, geçen ay. Baban kırk yıl boyunca hiç durmamış. Gazete kenarlarına çizdikleri yalnızca görünen kısmıymış.'],
      [N, 'Annen kâğıtları tek tek kaldırıp bakıyor. Bir martı. Bir bakan. Bir genç kadın, saçları topuz, elinde bir çaydanlık; altında “Hanım.” Annen bu kâğıda uzun uzun bakıyor.'],
      [N, 'Babanın deri defteri sehpanın üstünde, açık. İlk sayfada Kadıköy vapuru. Annen kutuyu bu defterin peşinden bulmuş; babanın komodininde, defteri ararken.', 'maas_baba'],
      [N, 'Babanın gazete kenarlarındaki çizimleri annen yıllardır görüyordu. Ama bu kutuyu hiç görmemişti. Kırk yıllık bir kutu.', '!maas_baba'],
      [N, 'Babanın sırrını biliyordun. Mizah dergisi. On altı yaş. “Annene söyleme.” Söylemedin. Annen yine de buldu.', 'baba_cizim'],
      [N, 'Annenin bileğinde ince bir bilezik, küçük bir yaprak. Bileziği çeviriyor, durmadan. Bir kâğıdı kaldırıyor, bileziğe bakıyor, kâğıda bakıyor.', 'maas_anne'],
      ['anne', 'Kırk yıl. Bir kutu. Ben her bayram bu dolabı silerim. Hiç açmadım. Ama bugün açtım. Söyle bakalım. Sen biliyor muydun?'],
      [N, 'Annen bir kâğıdı daha kaldırıyor. Bir çocuk; saçları dağınık, elinde bir uçurtma, uçurtmanın ipi kâğıdın dışına taşıyor. Altında bir tarih: senin doğduğun yıl. Annen kâğıdı göğsüne bastırıyor.'],
      [N, 'Annen sana bakıyor. Baban dönmüyor. Pencerenin camında yansıması; bıyığının altında hiçbir şey kıpırdamıyor.'],
      [N, 'Pencerenin dışında akşam iniyor. Karşı apartmanda bir kadın çamaşır topluyor, mandalları birer birer ağzına alıyor. Bu salonda ise kimse kıpırdamıyor; kâğıtlar halının üstünde, kırk yıl, bir nefeste.'],
      [N, 'Kutunun içinde, kâğıtların en altında, bir zarf. Henüz kimse açmamış. Zarfın üstünde eski bir dergi logosu. Annen zarfı görmüş; elini üstüne koymuş, açmamış.']],
      ipucu: 'Bir sırrı bilip söylememek de bir taraf tutmaktır. Bu salonda şimdi kimin yanında durduğun, bu evin kırk yılına bir şey ekleyecek.',
      choices: [
        { t: '“Biliyordum anne. Babam istemedi. Ama bence çok iyiler.”', to: 'g5b', set: 'kutu_baba', guven: { anne: -1 } },
        { t: 'Annenin yanına otur. “Bilmiyordum anne. Sen nasılsın?”', to: 'g5b', set: 'kutu_anne', guven: { anne: +1 } },
        { t: '“Baba, dön. Anneme sen anlat.”', to: 'g5b', set: 'kutu_ikisi', guven: { anne: +1 } }] },

    g5b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Annen sana bakıyor. Gözleri bir an kısılıyor; sonra bir şey içinde çözülüyor. “Biliyordun” diyor. “Peki. İyi. Birinin bilmesi iyi.” Sesi beklediğin gibi değil. Kızgın değil. Yorgun.', 'kutu_baba'],
      [N, 'Annenin yanına oturuyorsun. Annen elini tutuyor; sıkı. Bir şey demiyor. Sonra başını omzuna yaslıyor. Annen hiç başını kimsenin omzuna yaslamaz.', 'kutu_anne'],
      [N, 'Baban dönüyor. Yavaşça. Gözleri ıslak. Annene bakıyor. “Hanım” diyor. Yalnızca bu. Kırk yılda annene söylediği bütün cümleler bu kelimede.', 'kutu_ikisi'],
      [N, 'Kimse kıpırdamıyor. Bir kâğıt koltuğun kolundan kayıp halıya düşüyor, hışırtısı bütün odada duyuluyor. Kimse eğilip almıyor.'],
      [N, 'Salonun saati tıkırdıyor. Duvardaki düğün fotoğrafı: annen beyaz bir elbise içinde, baban postacı üniformasıyla, ikisi de çok genç, ikisi de kameraya değil birbirine bakıyor.'],
      [N, 'Annen zarfı kaldırıyor. Elleri titriyor. Zarfı açmıyor. Babana uzatıyor.'],
      ['anne', 'Bu zarfı ben getirdim bu eve. Kırk bir yıl önce. Nişanlıydık. Postacı senin yerine bana verdi, sen nöbetteydin. Açtım. Dergi seni istiyordu. Sözleşme. İstanbul. Bir oda. Ben... postaya vermedim. Sakladım. Sonra unuttum diye kendime söyledim.'],
      [N, 'Salon susuyor. Mutfakta buzdolabının motoru. Sokakta bir motosiklet. Babanın elinde zarf.'],
      ['anne', 'Korktum. Sen gidersin diye. Bir dergiye, bir şehre, bir hayata. Ben bir terzi kızıydım. Sen postacı olacaktın, ben de postacı karısı. Bu güvenliydi. Devlet kapısı. Kapanmayan kapı. Ben senin kapını kapattım Recep.'],
      [N, 'Baban zarfa bakıyor ama açmıyor. Zarfın kenarları sararmış, pulu solmuş. Pulun üstünde eski bir kuş resmi. Bir kırlangıç. Kırk bir yıl önce bir postanede damgalanmış bir kırlangıç.'],
      [N, 'Annen ağlamıyor. Annen hiç ağlamaz. Ama sesi bir yerden kırılıyor; kırk bir yıllık bir yerden.'],
      [N, 'Annenin “devlet kapısı” sözleri. Senin için de söylediği. KPSS kitabı. Tapu. Dayın. Şimdi hepsinin altında bir zarf.'],
      [N, 'Annenin elleri kucağında. Terzi kızının elleri; iğne izleri parmak uçlarında hâlâ, kırk yıl sonra bile. Bu eller seni giydirdi, besledi, saçını düzeltti. Bir de bir zarfı sakladı.'],
      [N, 'Baban zarfa bakıyor. Uzun uzun. Sonra sana bakıyor. Gözleriyle bir şey soruyor; ne yapmalı?']],
      ipucu: 'Annenin itirafı kırk bir yıl bekledi. Senin bir cümlen bu bekleyişi ya bitirir ya da uzatır. Burada kimse haklı değil, kimse haksız değil.',
      choices: [
        { t: '“Anne, seni affediyor. Bak yüzüne.” Babanı annene doğru it.', to: 'g6', set: 'mektup_affet', guven: { anne: +2 } },
        { t: '“Benim kapımı da kapatmaya çalışıyorsun anne. Aynı korku.”', to: 'g6', set: 'mektup_kiz', guven: { anne: -2, kaan: +1 } },
        { t: 'Bir şey deme. Mutfağa git, üç bardak çay doldur.', to: 'g6', set: 'mektup_sus', guven: { anne: +1 } }] },

    g6: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Babanı annene doğru itiyorsun, hafifçe. Baban annenin yanına oturuyor. Zarfı açmıyor; annenin eline geri koyuyor ve annenin elini zarfın üstüne kapatıyor. “Kırk bir yıl” diyor. “İyi bir kırk bir yıl.” Annen bu sefer ağlıyor.', 'mektup_affet'],
      [N, 'Annen sana dönüyor. Gözleri bir anda kuruyor. “Benim kapım” diyor. “Benim kapım seni korudu.” Sonra duruyor. Söylediği şeyi duyuyor. Elleri kucağına düşüyor. Baban araya girmiyor. Bu sefer girmiyor.', 'mektup_kiz'],
      [N, 'Mutfakta üç bardak çay dolduruyorsun. İnce belli. Tepside salona getiriyorsun. Annen ve baban koltukta yan yana. Zarf aralarında. İkisi de bir bardak alıyor. Kimse bir şey söylemiyor. Çaylar soğuyana kadar.', 'mektup_sus'],
      [N, 'Gece. Herkes odasında. Ev her zamankinden sessiz. Mutfak masasının üstünde, ekmek sepetinin yanında, bugün gelmiş bir zarf daha. Senin adına. Resmi. Tapu müdürlüğünün antetli kâğıdı.'],
      [N, 'Zarfı açıyorsun. “Sözleşmeli personel mülakatına davetlisiniz.” Tarih. Saat 10.00. Yer: Tapu Müdürlüğü, Hayati Bey’in odası.'],
      [N, 'Tarihe bir daha bakıyorsun. Bir daha. Bu tarih. Final sunumunun tarihi. Yalınkat. Saat 11.00. Feride Hanım Kavanoz’a gelecek.'],
      [N, 'Annen başvurunu yapmıştı. Şimdi kâğıt geldi. Annen zarfı görmüş; zarfın köşesi bir kez açılıp kapatılmış.', 'kpss_kayit'],
      [N, 'Başvuru yapmamıştın. Ama dayın Hayati Bey’e senin adını vermiş, sınavsız bir sözleşmeli kadro için. Kâğıt geldi yine de.', 'kpss_ret'],
      [N, 'Tapu müdürüyle kibarca tanışmıştın. Hayati Bey seni unutmamış. Kâğıdın altında elle yazılmış bir not: “Bekliyoruz. H.”', 'tapu_tanis'],
      [N, 'Tapu müdürüne açık konuşmuştun. Hayati Bey yine de seni çağırıyor. Kâğıdın altında elle yazılmış: “Kapı açık demiştim. H.”', 'tapu_acik'],
      [N, 'Annenin odasının kapısı aralık. Işığı yanık. Annen uyumuyor. Bu zarfı ve o zarfı, iki zarfı aynı gece düşünüyor.']],
      ipucu: 'Aynı gün, iki kapı, bir saat arayla. Birine şimdiden söz vermek öbürünü kapatmaz; ama bu evde bir söz, kırk bir yıl sürebilir.',
      choices: [
        { t: 'Annenin kapısını çal. “Mülakata gideceğim anne.”', to: 'g7', set: 'mulakat_evet', guven: { anne: +2 } },
        { t: 'Annenin kapısını çal. “Gitmeyeceğim anne. Sunumum var.”', to: 'g7', set: 'mulakat_hayir', guven: { anne: -1, kaan: +1 } },
        { t: 'Kapıyı çalma. Zarfı katla, çantana koy. Sabaha kadar düşün.', to: 'g7', set: 'mulakat_belki' }] },

    g7: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['anne?mulakat_evet', 'anne?mulakat_hayir'], lines: [
      [N, 'Annen kapıyı açıyor. Gözleri kırmızı. “Gideceğim” diyorsun. Annen bir şey demiyor. Sana sarılıyor. Kırk bir yıllık bir zarfın gecesinde, yeni bir zarfa sarılır gibi.', 'mulakat_evet'],
      ['anne', 'Gidersen git. Ama ben bu sefer kapatmayacağım. Kapıyı sen seç. Bu bir söz.', 'mulakat_evet'],
      [N, 'Annen kapıyı açıyor. “Gitmeyeceğim” diyorsun. Annen başını sallıyor. Yavaşça. Bir şey diyecek; demiyor. Bileğindeki bileziği çeviriyor.', 'mulakat_hayir'],
      ['anne', 'Peki. Ben bu sefer kapatmayacağım. Ama ağlarsam kızma. Kırk bir yıllık bir alışkanlık bu.', 'mulakat_hayir'],
      [N, 'Zarfı katlayıp çantana koyuyorsun. KPSS kitabının yanına. Bir ağırlık daha. Annenin kapısının altından sızan ışığa bakıyorsun. Sabaha kadar yanacak.', 'mulakat_belki'],
      [N, 'Salondan babanın sesi geliyor, çok alçak. Annene bir şey anlatıyor. Uzun. Babanın bu kadar uzun konuştuğunu hiç duymadın. Arada annen bir şey soruyor; baban gülüyor. Kırk bir yıllık bir gülüş, ilk kez duyuluyor.'],
      [N, 'Odana geçiyorsun. Telefonunda bir mail. Saat on biri çeyrek geçiyor. Selma Hanım’dan. Bütün ofise.'],
      [N, '“Kaan iki hafta izinde. Bugünden itibaren. Kendi isteğiyle değil, benim kararımla. Yalınkat dosyasını final sunumuna kadar Tolga yönetecek. Stajyerler Tolga’ya bağlı çalışacak. Defne pazartesi dönüyor. Kimse kimsenin masasına dokunmayacak. S.”'],
      [N, 'Maili bir daha okuyorsun. “Kendi isteğiyle değil, benim kararımla.” Selma Hanım bu cümleyi bilerek yazmış. Herkes okusun diye. Kaan için bir kalkan mı, bir ceza mı? İkisi birden.'],
      [N, 'Mail ekranda. Kaan izinde. Tolga dosyada. Dosya artık Tolga’nın bilgisayarında olacak; şifreli, son sürüm, final sunumu. Tolga’nın elinde.'],
      [N, 'Telefonun titriyor. Kaan: “Gördün. Söyleme bir şey. Ben iyiyim. Ama dikkat et. Şifreyi ona ben vermek zorundayım yarın. Selma istedi.”'],
      [N, 'Bir mesaj daha. Tolga. Saat on biri yirmi geçiyor. “Çırak. Yarından itibaren benimlesin. Bir ekip olacağız. Sabah simit bendendir. İlk işimiz: final sunumunun son sürümü. Bana kimden başka güvenirsin?”'],
      [N, 'Bir mesaj daha. Defne: “Maili gördüm. Tolga dosyada. Bu bizim kanaryamız için bir kapı. Her sürüm Tolga’nın elinden geçecek. Kime hangisi gidecek, sen ve ben bileceğiz. Yarın konuşalım. Uyu. Ya da uyuma, benim gibi.”'],
      [N, 'Bir mesaj daha. Arda: “Parlak’tan bir mail daha geldi. Avukat. Kaynak_K’ye eriştiğim için beni dava edebilirlermiş. Korkmuyorum. Ama Fermuar korktu, yatağımın altına girdi. Uyudun mu?” İki kulak. Klavyeyle.'],
      [N, 'Ekranın ışığı yüzünde. Bir abinin mesajı. Bir ekip. Bir son sürüm. Ve Defne’nin reçete kâğıdında dört harf: A, B, C, D.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kanarya. Kavanoz’un yirmi beşinci yılı bir gazinoda kutlanacak, dört farklı sürüm dört farklı kişiye gidecek ve bir kanarya susacak. Ama hangisi?' }
  }
};
