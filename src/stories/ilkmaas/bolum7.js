import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 7: "Gömülü Fikirler"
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
    g0: { set: 'ofis', mood: 'gece', bolum: 'Bölüm 7 · Gömülü Fikirler', on: ['kaan'], lines: [
      [N, 'Kaan’ın mezarlığında sekiz yılın bütün reddedilmiş fikirleri yatıyor ve bu gece ikiniz o mezarlığı kazacaksınız. Bir yerde, bir kâğıdın altında, bir abinin eski bir sırrı bekliyor.'],
      [N, 'Saat on, ofis boş. Pazartesi gecesi; Defne’nin uzaklaştırıldığı günün gecesi. Bütün gün kimse kimseyle konuşmadı. Tolga altıda, turnikeden, herkesin gözü önünde el sallayarak çıktı.'],
      [N, 'Kaan yalnızca masasının üstündeki lambayı yakmış. Haliç karanlık, köprünün ışıkları suda sarı yılanlar gibi kıvrılıyor. Brif Defne’nin boş sandalyesinde uyuyor; bütün gün oradan kalkmadı, nöbet devam ediyor.'],
      [N, 'Kaan alt çekmeceyi rayından tamamen çıkarıyor; ağır, ikiniz birden halıya koyuyorsunuz. Kâğıtlar taşıyor: buruşuk, katlanmış, sararmış, bembeyaz. Bazıları kahve lekeli, bazıları belki gözyaşı.'],
      [N, 'İlk gece bu çekmecenin neden boşaltılamadığını sormuştun. Kaan bu gece cevabı tersinden veriyor: boşaltıyor. Senin için, Defne için.', 'mezarlik_sor'],
      [N, 'İlk gece bu çekmeceden kendi kâğıdını çıkarmıştın ve Kaan kızmıştı; mezarlıklar kazılmaz, demişti. Bu gece kazmayı kendisi eline almış.', 'mezarlik_ac'],
      ['kaan', 'Sekiz yıl. Her şey burada. Her reddettiğim slogan, her çizdiğim sayfa. Benimkiler de. Kimse bilmez; benimkileri de çizdim. Hepsini.'],
      [N, 'Kaan kâğıtları el yordamıyla üç yığına ayırıyor: biri stajyerlerin; biri ekibin, Tolga’nın yuvarlak el yazılı, köşesi küçük T’li kâğıtları da içinde; biri de en dipte, ayrı bir zarfta, üstünde yalnızca “K.” yazıyor.'],
      [N, 'Kendi kâğıdın da stajyer yığınında: “Bana satamadın. K.” İlk gün; iki ay önce, bir ömür önce.'],
      ['kaan', 'Ne arıyoruz bilmiyorum. Bir şey. Tolga’nın bir şeyi. Ya da benim bir şeyim. Ya da senin. Nereden başlayalım?'],
      [N, 'Kaan Kadıköy’de kupa hakkında bir hafta istemişti ve bir hafta dolmadan Defne gitti. Şimdi Kaan’ın elleri titriyor; öfkeden değil, aceleden.', 'kupa_kaan'],
      [N, 'Vapurda elin elinin üstündeydi ve iki gündür bundan hiç söz etmediniz. Şimdi aynı halının üstünde, bir mezarlığın başında dizleriniz neredeyse değiyor; romantizm için tuhaf bir mekân, ama bu ofiste başka türlüsü zaten olmaz.', 'korkuluk_el'],
      [N, 'Defne’yi herkesin önünde savunmuş, kanıtlayacağım demiştin. Selma Hanım bir hafta vermişti; sana da. Saat işliyor.', 'defne_kalkan'],
      [N, 'Kâğıtların kokusu odayı dolduruyor: eski mürekkep, kahve, toz ve biraz da nem; sekiz yılın kokusu. Bazı kâğıtlar birbirine yapışmış, ayırırken ince bir çıtırtı çıkarıyorlar.'],
      [N, 'Lamba bir an titriyor. Brif gözlerini açıp size bakıyor ve yeniden kapatıyor. Üç yığın, üç zaman.']],
      ipucu: 'Bir mezarlıkta hangi taşa önce bakarsan, gece o taşın hikâyesiyle geçer. Biri bir suçu, biri bir yarayı, biri bir başlangıcı saklıyor.',
      choices: [
        { t: 'Ekip yığınından Tolga’nın kâğıtlarını aç.', to: 'g0b', set: ['mezar_tolga', 'eski_sizinti'], guven: { kaan: +1 } },
        { t: 'Stajyer yığınından başla. Senden öncekilerin kâğıtları.', to: 'g0b', set: 'mezar_sen', guven: { defne: +1 } },
        { t: 'En dipteki “K.” zarfını aç.', to: 'g0b', set: 'mezar_kaan', guven: { kaan: +2 } }] },

    g0b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Tolga’nın kâğıtları; yüzlercesi, yuvarlak ve kalın el yazısıyla. Her birinde bir slogan, her birinde Kaan’ın kırmızı çizgisi. Tarih sırasıyla diziyorsunuz ve geçen yıla, Kaan’ın terfi ettiği aya geliyorsunuz.', 'mezar_tolga'],
      [N, 'Elindeki bir kâğıt duruyor: “Her yudum bir mola.” Altında Kaan’ın kırmızı kalemi: “Bana satamadın. K.” Tarih geçen yıl, mart; bir maden suyu müşterisi için. Kavanoz o işi kaybetmişti.', 'mezar_tolga'],
      ['kaan', 'Bu. Bunu hatırlıyorum. Maden suyu. Kaybettik. Üç ay sonra... Bekle.', 'mezar_tolga'],
      [N, 'Kaan telefonunu çıkarıp bir şey arıyor, bulunca ekranı sana çeviriyor: geçen yazdan, Parlak Reklam imzalı bir gazoz reklamı. Ekranın ortasında büyük harflerle: “HER YUDUM BİR MOLA.”', 'mezar_tolga'],
      [N, 'Aynı cümle, kelimesi kelimesine. Kavanoz’da reddedilip Kaan’ın çekmecesine gömülmüş bir cümle, üç ay sonra Parlak’ın reklamında dirilmiş. Kaan’ın yüzü lambanın ışığında bembeyaz.', 'mezar_tolga'],
      ['kaan', 'Ben bunu çizdim. Reddettim. O da... başka yere götürdü. Ben fikri öldürdüm, o da gömdüğüm yerden çıkarıp sattı. Bu bir kanıt değil. Bir cümle iki kişinin aklına gelebilir. Ama...', 'mezar_tolga'],
      [N, 'Stajyer yığını; sekiz yılın stajyerleri. Kâğıtlar tek tek açılıyor, her biri bir yüz, bir ilk gün. “Bunu annen bile almaz. K.” Ağlayan stajyerin kâğıdı; arkasında silik bir kurşun kalem notu var: “Ama ben alırdım.”', 'mezar_sen'],
      [N, 'Her stajyer kâğıdının arkasında Kaan’ın kurşun kalemle yazdığı silik bir not var ve kimse görmemiş: “Cesur ama erken.” “İkinci fikri bekle.” Seninkinde: “Üçüncü fikri bekle.” Herkese bir şey bırakmış; kimse kâğıdını çevirip bakmamış.', 'mezar_sen'],
      ['kaan', 'Çizgiyi önden çekerim. Notu arkaya yazarım. Kimse kâğıdı çevirmez. Çizgi acıtır, herkes çizgiye bakar. Bunu bilerek yaptım mı? Bilmiyorum. Belki korkudan.', 'mezar_sen'],
      [N, 'Zarfı açıyorsun. İçinde sararmış, köşeleri yumuşamış tek bir kâğıt var; genç, aceleci bir el yazısıyla: “Çay bekler. Sen de bekle.” Altında kırmızı değil, yeşil mürekkeple bir çizgi ve bir not: “Bana satamadın. S.”', 'mezar_kaan'],
      ['kaan', 'On yıl önce. İlk günüm. Stajyerdim. Selma çizdi. “Bana satamadın.” Ben bu cümleyi ondan aldım. On yıldır herkese onun cümlesini söylüyorum. Ve bak. Çay bekler. On yıl önce. Senin fikrin. Benim kâğıdımda.', 'mezar_kaan'],
      [N, 'Kaan kâğıdı sana uzatırken elleriniz değiyor. Kâğıdın arkasını çeviriyorsun; yeşil mürekkeple, Selma Hanım’ın yuvarlak el yazısıyla: “Fikir iyi. Sen henüz değil. Bekle.” Demek kırmızı kalemin de bir annesi varmış.', 'mezar_kaan'],
      [N, 'Kaan kâğıtların ortasında, sırtını masaya dayamış halıda oturuyor. Saat gece yarısı, lamba sarı; Haliç’ten son vapurun uzun, yorgun düdüğü geliyor.']],
      next: 'g1' },

    g1: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Bir süre ikiniz de konuşmuyorsunuz; sekiz yıl bir anda halının üstünde, gözünüzün önünde. Kaan bir kâğıdı kaldırıp okuyor ve gülümsüyor, bir başkasını kaldırıyor ve yüzü kararıyor. Her kâğıt bir gün, her gün bir yüz.'],
      [N, 'Kâğıtları yavaşça, bir mezarlığı toparlar gibi yeniden çekmeceye diziyorsunuz. Kaan her kâğıdı düzeltip yerine koyuyor; seninkini en üste.'],
      [N, 'Sonra çekmeceyi rayına sürmüyor; halının üstünde, aranızda, açık bırakıyor.'],
      ['kaan', 'Sana bir şey söyleyeyim. Kimseye söylemedim. İlk gün senin kâğıdını çizdiğimde elim titredi. Hiç titremez. Sekiz yılda bir kez bile. O gün titredi. Bilmiyorum neden. Belki sen bana bakıyordun; herkes kâğıda bakar, sen bana baktın.'],
      [N, 'Kaan bunu söylerken sana değil, çekmeceye bakıyor. Ama sesi ofiste hiç duymadığın bir yerden geliyor; derinden, kırık, yumuşak.'],
      ['kaan', 'Deneme süresindesin. Ben senin takım liderinim. Bu yanlış. Bunu biliyorum. Biliyorsun. Selma bilir. Nurten Abla zaten çoktan bilir. Ama bu gece her şey bir mezarlıktan çıktı, bu da çıksın istedim.'],
      [N, 'Vapurda elin onunkinin üstündeydi ve başparmağı bir imza gibi bir kez kıpırdamıştı. Şimdi aynı el halının üstünde açık, avucu yukarı dönük duruyor.', 'korkuluk_el'],
      [N, 'Vapurda “deneme süresine dahil mi” diye sormuştun ve Kaan şimdi aynı şakayı ciddiye çeviriyor: dahil. Her şey dahil.', 'korkuluk_saka'],
      [N, 'Vapurda elini çekmiştin ve Kaan bunu unutmadı. O yüzden şimdi söylerken sana bakmıyor; bir daha çekilmekten korkar gibi.', 'korkuluk_geri'],
      [N, 'Aşağıda, hanın kapısında bir ses: bekçi kapıyı kontrol ediyor; anahtar şıngırtısı, ayak sesleri, sonra sessizlik. Brif uyanıp geriniyor ve Kaan’ın kucağına atlıyor. Kaan kediyi okşuyor, gözleri sende.'],
      [N, 'Kaan’ın parmakları kedinin tüylerinde yavaşlıyor ve bir an gözlerini kapatıyor; lambanın ışığı göz kapaklarında. Yorgun, genç, savunmasız; ilk gün kırmızı kalemle kâğıdını çizen adama hiç benzemiyor.'],
      [N, 'Kaan’ın kirpiklerinde lambanın ışığı var. Bir şey bekliyor; ya da hiçbir şey beklemiyor, yalnızca söylediği için hafiflemiş.']],
      ipucu: 'Bir itirafa verilen cevap, yarının sabahını değiştirir. Ofiste her şey görülür; ama bu gece burada yalnızca bir kedi var.',
      choices: [
        { t: 'Ona sarıl. Uzun. Hiçbir şey söylemeden.', to: 'g1b', set: 'gece_saril', guven: { kaan: +2, arda: -1 } },
        { t: 'Elini tut. “Ben de baktım. Hâlâ bakıyorum.”', to: 'g1b', set: 'gece_el', guven: { kaan: +1 } },
        { t: '“Kaan... Önce bu iş bitsin. Sonra konuşalım.”', to: 'g1b', set: 'gece_ayril', guven: { defne: +1 } }] },

    g1b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Ona sarılıyorsun. Kaan bir an kaskatı kesiliyor, sonra gevşiyor. Kollarını sana dolarken Brif aranızdan homurdanarak kaçıyor; bu sahnede figüran olmayı reddediyor. Kaan’ın kazağı kahve ve kâğıt kokuyor.', 'gece_saril'],
      [N, 'Ne kadar öyle kaldığınızı bilmiyorsun. Haliç’ten bir vapur geçiyor, ışıkları tavanda kayıyor. Kaan’ın nefesi saçında. Sonunda çok alçak bir sesle “Sağ ol” diyor. “Sağ ol.”', 'gece_saril'],
      [N, 'Elini tutuyorsun. Kaan parmaklarını yavaşça, bir şeyi bozmaktan korkar gibi seninkilerin arasına geçiriyor ve gülümsüyor; bu sefer dudağının öbür kenarı da kalkıyor.', 'gece_el'],
      ['kaan', 'Hâlâ bakıyor musun? Ben de. Ama ofiste değil. Burada değil. Bu iş bitince. Söz.', 'gece_el'],
      [N, 'Kaan yavaşça başını sallıyor. Gözlerinde bir şey kapanıyor, ama kırgın değil, anlayışlı. “Haklısın” diyor. “Her zaman haklısın. Bu sinir bozucu.” Gülüyor; sen de.', 'gece_ayril'],
      [N, 'Kaan çekmeceyi rayına sürüyor ve kapatırken bir an duruyor. “Ama bu da mezarlığa girmiyor” diyor. “Bu çekmecenin dışında kalıyor.”', 'gece_ayril'],
      [N, 'Saat bir. Merdivenden iniyorsunuz ve Kaan ilk geceki gibi her katta ışığı yakıyor. Hanın kapısında duruyor.'],
      ['kaan', 'Yarın sabah erken geleceğim. Tolga’dan önce. Masasına bakacağım. Bir şey bulmam lazım. Bir şey. Sen gelme. Bu benim işim. Eğer yakalanırsam, sen orada olmamalısın.'],
      [N, 'Kaan bunu söylerken yüzü ciddi, bir takım lideri yüzü. Ama ceketinin yakasını düzeltirken parmakları bir saniyeliğine omzuna değiyor; sonra kendini toparlayıp telefonundan bir taksi çağırıyor.'],
      [N, 'Kaan taksiye binip pencereden el sallıyor ve taksi köprüye doğru kayboluyor. Sen hanın kapısında, Karaköy’ün gece yarısında, elinde bir kâğıt olmadan, avucunda bir sıcaklıkla kalıyorsun.']],
      next: 'g1c' },

    g1c: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Sabah yedi, Kurtuluş’taki mutfak; üç saat uyudun. Annen çayı demlemiş, peyniri kesmiş, domatesi dilimlemiş. Masada kapağında sarı kâğıt olan bir saklama kabı: “Öğlen. Hepsini ye.” Tıpkı iki ay önceki gibi.'],
      [N, 'Annen bu sabah konuşmuyor; ekmeği kızartıyor, çevirip yeniden kızartıyor. Bileğindeki ince bilezik tost makinesinin ışığında parlıyor.', 'maas_anne'],
      [N, 'Annen bu sabah konuşmuyor; ekmeği kızartıyor, çevirip yeniden kızartıyor. Babanın deri defterini dün akşam komodinde görmüş ama sormamış, bu sabah da sormuyor. Yine de defterin durduğu yöne iki kez bakıyor.', 'maas_baba'],
      [N, 'Baban gazetesini açmış ama kenarlarda bu sabah hiçbir şey yok; kalemi masada, kapağı kapalı. Baban bu sabah çizmiyor, bir şey bekliyor gibi.'],
      ['anne', 'Gece geç geldin. Yine. Ben bir şey demiyorum. Yalnızca... iki ay oldu. Bir ay daha. Sonra ne olacak, kim kalacak, bilmiyorsun. Ben de bilmiyorum. İkimiz de bilmiyoruz. Bu iyi bir şey değil.'],
      [N, 'Annenin sesi sert değil, yorgun. Bir aydır aynı cümleyi farklı kelimelerle söylüyor; bu sabah kelimeleri tükenmiş gibi.'],
      [N, 'Kaan’ın avucunun sıcaklığı hâlâ elinde; annenin mutfağında, peynir tabağının yanında, kimsenin bilmediği bir şey.', 'gece_el'],
      [N, 'Kaan’ın kazağının kahve ve kâğıt kokusu hâlâ üstünde. Annen bir an burnunu kırıştırıyor ama bir şey sormuyor; annelerin burnu dedektif köpeklerinden iyidir.', 'gece_saril'],
      [N, 'Kabı çantana koyuyorsun. Kapıdan çıkarken annen arkandan sesleniyor: “Kimseye verme!” Baban da gazetenin arkasından alçak sesle ekliyor: “Ver istersen.” Kapı kapanıyor.']],
      next: 'g2' },

    g2: { set: 'ofis', on: ['kaan', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Merdiveni çıkarken her katta içinde bir şey kıpırdıyor. Dövme stüdyosunun kapısı kapalı, avukatın paspası yerinde; ama üçüncü katın sahanlığında yere düşmüş bir susam var, sonra bir tane daha, yukarıya doğru bir iz gibi.'],
      [N, 'Salı sabahı, saat sekiz otuz bir. Kaan “gelme” demişti; geldin. Merdivenin son basamağında, mavi kapının önünde içeriden gelen sesleri duyuyorsun.'],
      [N, 'Tolga’nın sesi; ofiste hiç duymadığın kadar yüksek. Kapıyı itiyorsun.'],
      [N, 'Kaan Tolga’nın masasının başında; Tolga’nın çekmecesi açık, kâğıtlar masaya yayılmış. Tolga kapının yanında, simit poşeti elinden düşmüş, simitler yerde, susamlar halıya saçılmış.'],
      ['tolga', 'Ne yapıyorsun? Benim masamda ne yapıyorsun? On dört yıl! On dört yıldır bu masa benim! Kimse dokunmadı! Selma bile!'],
      ['kaan', 'Bir şey arıyordum.'],
      ['tolga', 'Ne arıyordun? Ne? Suçlu mu? Bir abi mi? Kendi suçunu birinin masasına gömmek mi?'],
      [N, 'Kaan bir şey demiyor, bir şey saklamadığını gösterir gibi ellerini iki yana açıyor. Ama yüzü kızarmış; ilk kez, herkesin önünde, yakalanmış bir çocuk gibi.'],
      [N, 'Tolga’nın yüzü kıpkırmızı. Ama gözleri bir an ofisi tarıyor, kimin orada olduğunu sayıyor; sana değiyor, sonra yeniden Kaan’a dönüyor. Sesi bir abinin yarası gibi kırılıyor.'],
      [N, 'Nurten Abla elinde lokum kutusuyla kapının yanında donup kalmış. Selma Hanım’ın odasının kapısı açılıyor ve terlikleri ayağında, gözlüğü başının üstünde çıkıyor; bir şey söylemiyor, yalnızca bakıyor.'],
      ['selma', 'Kaan. Bırak o kâğıtları.'],
      [N, 'Kaan kâğıtları bırakıyor ve elleri boş kalıyor. Tolga’nın masasında kupası yok; Tolga her akşam onu eve götürüyor. Bulunacak bir şey yoktu ve Kaan bunu şimdi anlıyor; yüzünden okunuyor.'],
      [N, 'Gece Mezarlık’ta Tolga’nın eski cümlesini bulmuştunuz: “Her yudum bir mola.” O kâğıt şu anda Kaan’ın masasında, bir dosyanın içinde duruyor ve Selma Hanım bunu bilmiyor.', 'mezar_tolga'],
      [N, 'Dün Defne’yi savunmuştun. Bugün aynı ofiste, aynı halının üstünde suçlu gibi duran Kaan.', 'defne_kalkan'],
      [N, 'Dün Tolga’yı herkesin önünde, kanıtsız suçlamıştın. Şimdi Tolga sana bakıyor; ama bu bir abinin bakışı değil, bir hesap.', 'tolga_sucla'],
      ['selma', 'Kaan, başka birinin masasını karıştırmak. Bu ofiste. Benim ofisimde. Bir açıklaman var mı?']],
      ipucu: 'Selma Hanım bir açıklama istiyor ama bir isim de dinler. Elindeki şey bir kanıt mı, yoksa yalnızca bir cümle mi? Yanlış anda söylenen bir cümle, doğru kişiyi uyandırır.',
      choices: [
        { t: '“Selma Hanım, Kaan’la dün gece birlikteydik. Bir şey bulduk. Gösterebilirim.”', to: 'g2b', set: 'kaan_eski', if: 'mezar_tolga', guven: { kaan: +1 } },
        { t: '“Kaan kendi için değil, Defne için aradı. Hepimiz için.”', to: 'g2b', set: 'kaan_savun', guven: { kaan: +1 } },
        { t: 'Sus. Kaan sana gelme dedi. Bu onun savaşı.', to: 'g2b', set: 'kaan_sus', guven: { kaan: -1 } }] },

    g2b: { set: 'ofis', on: ['kaan', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Kaan’ın masasındaki dosyayı alıp Selma Hanım’a uzatıyorsun: “Her yudum bir mola,” kırmızı çizgi, tarih. Kaan telefonunda Parlak’ın gazoz reklamını açıyor ve Selma Hanım ikisine uzun uzun bakıyor.', 'kaan_eski'],
      [N, 'Tolga’nın yüzü bir an donuyor, sonra acı ve kısa bir gülüşle çözülüyor. “Bir cümle” diyor. “Bir cümle. Herkesin aklına gelir. Her yudum bir mola. Çaycılar bile söyler bunu.”', 'kaan_eski'],
      ['selma', 'Belki. Belki de değil. Bunu saklayacağım. Ama bir cümle bir insanı suçlamaya yetmez. Yalnızca bir soru açar.', 'kaan_eski'],
      [N, 'Selma Hanım sana dönüyor ve “Defne için” diyorsun. Selma Hanım’ın kaşları kalkıyor; Tolga acı acı gülüyor. “Defne için birinin masası karıştırılır mı?” Kimse cevap vermiyor.', 'kaan_savun'],
      [N, 'Kaan sana bakıyor; gözlerinde bir teşekkür, bir de bir sitem var: gelme demiştim.', 'kaan_savun'],
      [N, 'Susuyorsun ve Kaan sana bir kez bile bakmıyor. Gelme demişti; geldin ve sustun. İkisi de doğru, ikisi de yanlış.', 'kaan_sus'],
      ['selma', 'Kaan, odama. Tolga, sen de. Ayrı ayrı. Önce Kaan. Diğerleri işinize dönün. Bu ofiste bugün kimse kimsenin masasına dokunmayacak.'],
      [N, 'Kaan Selma Hanım’ın odasına giriyor ve kapı kapanıyor. Tolga yere eğilip simitleri tek tek topluyor, susamları avucuna süpürüyor; kimse yardım etmiyor. Sonra Nurten Abla eğilip birini alıyor ve Tolga’ya uzatıyor.'],
      [N, 'Tolga Nurten Abla’ya, Nurten Abla ona bakıyor; yirmi altı yıl ile on dört yıl. Bir şey söylemiyorlar. Tolga simidi alıyor, Nurten Abla masasına dönüyor; ama lokum kutusunu açmıyor, kapalı.']],
      next: 'g2c' },

    g2c: { set: 'ofis', on: ['selma'], lines: [
      [N, 'Kaan yirmi dakika sonra yüzünde hiçbir şey olmadan çıkıyor. Masasına gidip laptopunu kapatıyor, çantasına koyuyor ve kimseye bakmadan kapıdan çıkıyor; merdivende ayak sesleri. Sonra odaya Tolga giriyor; on dakika sonra gülümseyerek çıkıyor.'],
      [N, 'Sonra Selma Hanım kapıda beliriyor ve parmağıyla seni çağırıyor; yalnızca seni.'],
      [N, 'Selma Hanım’ın odası fesleğen kokuyor, Brif hasır sepetinde. Selma Hanım masasının arkasına geçmiyor; pencerenin önündeki iki sandalyeden birine oturup öbürünü sana gösteriyor. İki sandalye, bir pencere, Haliç.'],
      ['selma', 'Sana bir şey anlatacağım. Bunu kimseye anlatmadım. Kaan’a bile. Çünkü sen bu ofise ilk gün kavanozu yıkayarak girdin. Yirmi beş yılda üçüncü kez yıkandı o kavanoz.'],
      [N, 'Selma Hanım gözlüğünü çıkarıp kucağına koyuyor; gözleri gözlüksüz yorgun ama keskin. Pencereden bir martı geçiyor ve gölgesi yüzünden kayıp gidiyor.'],
      ['selma', 'On yıl önce Tolga’yı ben geri çağırdım. Parlak’tan. Bir yıl orada kalmıştı. Bir şey olmuştu; ne olduğunu tam bilmiyorum, Cem bana anlatmadı, Tolga da anlatmadı. Ama Tolga döndüğünde utanıyordu. Bir insan utanınca ona ikinci bir şans verilir. Ben öyle düşünürüm.'],
      ['selma', 'Şimdi elimde bir cümle var. Her yudum bir mola. Bir kupa var, birinin söylediği. Bir yazıcı kaydı, bir turnike. Hepsi bir yöne bakıyor gibi. Ama ben yirmi beş yıldır bu kavanozu dolduruyorum ve bir şey öğrendim: insanlar bir yöne baktığında, asıl şey arkada olur.', 'kaan_eski'],
      ['selma', 'Kaan bir masayı karıştırdı. Bunun bir bedeli var. Tolga’nın masası on dört yıldır onun evi. Ama Kaan bunu kendisi için yapmadı, biliyorum. Bilmek yetmiyor. Bir ofiste herkesin aynı kurala uyması lazım. Yoksa kavanoz kırılır.'],
      [N, 'Selma Hanım bir süre susuyor, sonra elini dizine koyuyor; bir anne gibi değil, bir öğretmen gibi.'],
      ['selma', 'Sana bir şey sormayacağım. Ne bildiğini sormayacağım. Ama final sunumunda Feride Hanım bu odaya bir isim duymaya gelecek. Ya o ismi sen söylersin, ya ben. Ben söylersem, yanlış isim olabilir. Yaşlı kadınlar da yanılır.'],
      [N, 'Selma Hanım ayağa kalkıyor; görüşme bitti. Sen kapıya yürürken arkandan alçak, neredeyse kendi kendine bir şey söylüyor.'],
      ['selma', 'Bir de... Kaan iyi bir çocuk. Ona bunu söylemedim hiç. On yıl. Sen söyleme. Ama bil.'],
      [N, 'Odadan çıkınca Nurten Abla seni masasına çağırıyor; gözleri kızarık. Lokum kutusu bu sefer açık, ama içinde lokum değil, pahalı, kurdeleli bir şekerci kutusu var. Lokum kutusunun içinde başka bir kutu; Nurten Abla’nın dünyasında bu bir alarm.'],
      ['nurten', 'Tolga getirdi bunu dün akşam. Yirmi altı yılda bir kez bile lokum getirmedi bana, hep benimkinden yedi. Dün getirdi. “Abla, gönlünü alayım” dedi. Neyin gönlünü? Ben bir şey demiyorum.'],
      [N, 'Nurten Abla şekerci kutusuna dokunmuyor; kurdelesi hâlâ bağlı.'],
      ['nurten', 'Bir de geçen ay avans istedi benden. Maaş avansı. Kızının okulu için. Veremem dedim, Selma’nın imzası lazım. Selma’ya gitmedi. Gitmezdi, gururludur. Sonra bir hafta sonra hesabına bir para yattı, dışarıdan. Nereden bileyim? Ben bordroları görürüm, hesapları görmem. Ama o gün çok sevinçliydi. Herkese simit aldı, iki poşet.'],
      [N, 'Nurten Abla sana bakıyor; gözlerinde yirmi altı yılın bütün dedikoduları ve bir tanesinin ağırlığı var. Bu bir dedikodu değil; bunu ikiniz de biliyorsunuz.'],
      ['nurten', 'Ben bir şey demiyorum. Bu sefer gerçekten demiyorum. Yalnızca söylüyorum. Sen ne yaparsan yap. Ama Defne’yi o çekmeceye ben koymadım; bunu bil.'],
      [N, 'Kapıyı kapatırken Selma Hanım’ı son kez görüyorsun: pencerenin önünde, Brif kucağında, Haliç’e bakıyor; terlikleri halının üstünde yan yana. Bir kadın, yirmi beş yıl, bir kavanoz.']],
      next: 'g3' },

    g3: { set: 'kafe', on: ['tolga'], lines: [
      [N, 'Öğle. Tolga seni kapıda yakalıyor. “Gel” diyor. “Bir çay. Aşağıda. Konuşmamız lazım.” Sesi sakin, sabahki öfke yok; gözleri yorgun.'],
      [N, 'Köşe Kahve’de tezgâhta Arda yok; yeni bir kız sipariş alıyor. Tolga pencerenin yanındaki masaya oturup kupasını çantasından çıkarıyor ve çayını kupaya döküyor.'],
      [N, 'DÜNYANIN EN İYİ ABİSİ ve kulpun dibindeki yapıştırıcı çizgisi; masanın üstünde, aranızda, öğle ışığında.'],
      [N, 'Fotoğrafta gördüğün kupa şimdi bir kol boyu ötede. Tolga onu gövdesinden kavrayıp bir yudum alıyor ve bırakıyor.', 'delil_kupa'],
      ['tolga', 'Sana bir şey söyleyeceğim çırak. Kimseye söyleme. Ben gidiyorum. Final sunumundan sonra. Parlak. Cem bana kreatif direktörlük teklif etti. On dört yıl sonra. Bir tabela, bir oda, kızımın okulu. Hepsi.'],
      [N, 'Tolga kupasını kulpuna değmeden iki eliyle kavrıyor. Gözleri pencerede, Karaköy’ün öğle kalabalığında; bir çocuk dondurmasını düşürüyor, annesi eğilip topluyor.'],
      ['tolga', 'Biliyor musun, Elif dün aradı. “Baba, sergim var” dedi. Milano’da. İlk sergisi. Gidemem. Bilet yok, para yok, izin yok. “Gelemem kızım” dedim. “Biliyorum baba” dedi. Biliyorum baba. Bu iki kelime insanı bitirir çırak.'],
      [N, 'Tolga bunu söylerken bir abi gülümsemesiyle gülümsüyor, ama elleri kupanın etrafında sıkı sıkı kenetli.'],
      ['tolga', 'Seni de götürmek istiyorum. Çırağım olarak. Maaşının iki katı. Kadro. Deneme süresi yok. Kaan yok, Defne yok, kavga yok. Sen ve ben. Fikirlerin benim sözlerimle. İlk günkü gibi.'],
      [N, 'Fikrini ona anlattığın ilk gün gibi; kahverengi defterine yazdığı gün. Demini bekle.', 'fikir_tolga'],
      [N, 'Kızını anlatmıştı: Elif, Milano, faturalar. Şimdi bir tabela, bir oda, bir okul; her şey bir hesap gibi kapanıyor.', 'tolga_kizi'],
      [N, 'Neden döndüğünü sormuştun. “Bir fikir. Başkasının fikri. Ben getirdim.” Şimdi ikinci kez gidiyor. Bu sefer ne götürüyor?', 'tolga_gecmis'],
      [N, 'Dün gece Mezarlık’ta onun eski cümlesini gördün: her yudum bir mola. Şimdi o cümleyi yazan el karşında kupa tutuyor.', 'mezar_tolga'],
      [N, 'Kafenin yeni barmeni masanıza iki bardak su bırakıyor; bardakların üstünde hiçbir çizim yok. Tezgâhın arkasında Arda’nın kemirilmiş kalemlerinin kavanozu da yok. Bu kafede bir şey eksik; tilkiler göç etmiş.'],
      ['tolga', 'Düşün. Acele etme. Ama finalden önce söyle. Cem bekleyemez. Hızlı olan kazanır, biliyorsun.']],
      ipucu: 'Bir teklifi geri çevirmek bir kapıyı kapatır. Ama bazen bir kapıyı açık tutmak, içeride ne olduğunu görmenin tek yoludur. Bunun bir bedeli de olur.',
      choices: [
        { t: '“Hayır abi. Ben Kavanoz’da kalıyorum.”', to: 'g3b', set: 'tolga_red', guven: { anne: +1 } },
        { t: '“Düşüneyim abi.” Gerçekten düşün.', to: 'g3b', set: 'tolga_dusun' },
        { t: 'İlgileniyormuş gibi yap. “Anlat abi. Parlak’ta ne yapacağız?”', to: 'g3b', set: 'tolga_oyun', guven: { kaan: +1 } }] },

    g3b: { set: 'kafe', on: ['tolga', 'arda'], lines: [
      [N, 'Tolga başını sallıyor. “Bilirdim” diyor. “Sen sadık bir çıraksın. Kavanoz’un çırağı.” Gülümsüyor, ama gözleri kime sadık olduğunu ölçer gibi seni bir kez daha tartıyor.', 'tolga_red'],
      [N, 'Tolga elini omzuna koyuyor. “Düşün” diyor. “Ama hızlı düşün. Kavanoz batıyor çırak. Ben batan gemide kalmam, kızım var.” Kalkıp kupasını çantasına koyuyor.', 'tolga_dusun'],
      [N, 'Tolga’nın gözleri parlıyor ve anlatıyor: yirmi üçüncü katta cam duvarlı, deniz manzaralı bir ofis, bir espresso makinesi, onun odasının önünde senin masan. Final sunumundan bir hafta sonra.', 'tolga_oyun'],
      ['tolga', 'Bir şey daha. Final sunumunun dosyası artık şifreli, biliyorsun. Kaan’ın bilgisayarında. Kaan izne çıkarsa... Neyse. Sen bana yalnızca hangi sürümün son olduğunu söylersin. Ben gerisini hallederim. Bunu Parlak’a götürmem için değil, bizim için. Ne olur ne olmaz.', 'tolga_oyun'],
      [N, 'Tolga bunu bir şaka gibi, öylesine söylüyor. Ama söyledi ve sen duydun. İçinde bir şey buz kesiyor, yüzün ise gülümsemeye devam ediyor; oyunculuk kariyerin bugün başladı.', 'tolga_oyun'],
      [N, 'Tolga çıkıyor, kapının çanı çalıyor ve sen soğumuş kahvenle masada kalıyorsun. Kapı yeniden açılıyor: Arda. Önlüğü yok, elinde bir koli; kolinin içinde kalemler, bir kupa, bir çizim defteri.'],
      [N, 'Arda masana oturup koliyi yere bırakıyor. Yüzü solgun ama gülümsüyor; yalnızca sol tarafıyla.'],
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
      [N, 'Arda başını iki yana sallıyor. “Ben istedim” diyor. “Sen yalnızca sordun. Ben açtım. Gece üçte. Bunu kendim için yaptım. Biraz da senin için. Ama çoğu kendim için. Parlak’a çizdiğim her karede senin fikrin vardı.”', 'arda_ozur'],
      [N, 'Arda’nın gözleri büyüyor. “Kavanoz mu?” diyor. “Sizin Kavanoz mu? Selma Hanım’ın terliklerinin olduğu yer mi?” İlk kez bütün yüzüyle gülüyor. “Kaan Bey beni öldürür.” Ama gözlerinde bir umut var.', 'arda_is'],
      [N, 'Arda koliyi kucaklayıp kalkıyor ve kapıda duruyor. “Bir şey daha” diyor. “Kaynak_K’nin erişim kaydında bir şey gördüm, beni atarlarken kanıt diye yolladılar. Benim girişlerim. Bir de başka biri. Dosyayı yükleyen hesap. Rakamlardan bir adres. Dosyayı perşembe gecesi saat 20.31’de yüklemiş.”'],
      [N, '20.31. Tolga turnikeden 19.50’de çıktı. Karaköy’den bir yere kırk bir dakika: bir masa, bir lamba, bir kupa, bir telefon kamerası ve otuz iki fotoğraf.', 'delil_turnike'],
      [N, '20.31. O gece ofiste kim vardı? Kaan, Defne, sen. Kim yoktu? Kafandaki listede saatler yer değiştiriyor.', '!delil_turnike'],
      [N, 'Arda gidiyor. Kapının camından onu izliyorsun: koli kucağında, kaldırımda durup bir daha bakamayacakmış gibi Karaköy’e bakıyor, sonra Galata’ya doğru yürüyor. Kolinin içinde bir kavanoz kemirilmiş kalem tıkırdıyor.'],
      [N, 'Arda gidince telefonun titriyor. Defne: “Eczanedeyim. Moda. Gel. Bir fikrim var. Babamdan. Lütfen.”']],
      next: 'g4' },

    g4: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Moda’da bir ara sokak; Defne’nin babasının eczanesi. Yeşil haçlı tabela, vitrinde vitamin kutuları, kapının üstünde bir çan. Defne beyaz önlükle eczanenin önünde bekliyor; yedek anahtarı kullanmış.'],
      [N, 'Eczanenin içi serin, dezenfektan ve kâğıt kokuyor. Raflar tavana kadar uzanıyor ve her rafın kenarında küçük, el yazısı etiketler var; Defne’nin el yazısı. Bir haftada bütün eczaneyi yeniden etiketlemiş, çünkü Defne boş durursa raflar bile korkar.'],
      [N, 'İçeride gözlüklü, beyaz saçlı babası bir reçete okuyor ve seni görünce başını sallıyor. Defne arka odada demlediği çayı plastik bir bardakta getiriyor.'],
      ['defne', 'Babam bir haftadır benimle konuşuyor. Evde kalınca eczaneye geldim. Önlüğü giydim. İlk gün “Yakışıyor” dedi. Kızdım. Sonra baktım, yakışıyor. Bu da sinir bozucu.'],
      [N, 'Defne yorgun ama gerçek bir gülüşle gülüyor, sonra tezgâhı gösteriyor. Üstünde bir yığın reçete var ve her birinin köşesinde küçük, farklı bir işaret: bir nokta, bir çizgi, bir yıldız.'],
      ['defne', 'Babam her reçeteye küçük bir işaret koyar. Hangi kalfaya verdiğini bilsin diye. Bir ilaç yanlış giderse, kimin elinden geçtiğini bulur. Yirmi yıldır. Kimse fark etmez.'],
      [N, 'Defne köşesinde minicik bir yıldız olan bir reçeteyi kaldırıyor. Babası tezgâhın arkasından gözlüğünün üstünden bakıyor. “Kanarya” diyor. “Eskiden madenciler kafeste kanarya götürürdü. Kanarya susarsa gaz var demektir.”'],
      ['defne', 'Anladın mı? Final sunumunun dört farklı sürümünü yaparız. Her birinde küçük, farklı bir şey. Bir kelime, bir görsel, bir renk. Her şüpheliye bir sürüm. Parlak hangisini kullanırsa, sızdıran odur.'],
      [N, 'Defne’nin babası bir müşteriye ilaç veriyor ve kutuyu poşete koymadan önce, hiç bakmadan reçetenin köşesindeki işarete bir kez dokunuyor; yirmi yıllık bir el.'],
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
      [N, 'Defne başını sallayıp bir reçete kâğıdının arkasına dört satır yazıyor: A, B, C, D, her harfin yanına bir isim. “Dört kanarya” diyor. “Biri ötmeyecek.”', 'kanarya_dort'],
      [N, 'Defne iki satır yazıyor: A Kaan, B Tolga. “İki kanarya” diyor. “Az ama keskin. Yanlış yazdıysak... yanlış yazmadık.”', 'kanarya_iki'],
      [N, 'Defne bir süre bir şey demiyor, sonra reçete kâğıdını katlayıp önlüğünün cebine koyuyor. “Peki” diyor. “Bekleriz. Ama cebimde duruyor. Lazım olursa.”', 'kanarya_bekle'],
      [N, 'Defne’nin babası tezgâhın arkasından çıkıp kapıya kadar geliyor ve elini sıkıyor; avucu kuru ve sıcak. “Kızım senden çok söz ediyor” diyor. “Ortak, diyor. Ben de ortaklık bilirim. Otuz yıl bu eczanede annesiyle. Ortaklık, kimin ne zaman yorulduğunu bilmektir.”'],
      [N, 'Defne’nin babası sana naneli pastillerle dolu küçük bir kutu uzatıyor. “Sınav pastili” diyor. “Defne lise sınavlarında bunları yerdi. Sunum da bir sınav.” Defne gülerek gözlerini deviriyor; her babanın elinde utandırıcı bir arşiv vardır.'],
      [N, 'Defne babasına bakıp bir şey diyecek gibi oluyor, demiyor. Elini önlüğünün cebine sokup yeşil haçlı anahtarlığı sıkıyor.'],
      [N, 'Eczaneden çıktığınızda Moda’nın sokaklarına akşam serinliği çökmüş. Bir fırından son ekmekler çıkıyor, bir manav kasaları topluyor, bir kız balkondan sardunyalarını suluyor ve damlalar ayaklarının dibine düşüyor.'],
      [N, 'Yürürken kafanda tuzak kuruluyor: dört sürüm, ya da iki; her birinde küçük bir fark, bir kelime, bir renk, bir görsel. Kimin hangi kâğıdı alacağını yalnızca siz bileceksiniz, tıpkı bir eczacının reçete yıldızları gibi.'],
      [N, 'Ve Kaan. Kaan da şüpheliler listesinde, en azından bir sürümle; dün gece Mezarlık’ta elini tuttuğun ya da tutmadığın Kaan. Bir tuzak herkesi eşitler. Bu adil mi, acımasız mı?'],
      [N, 'Moda’dan Kadıköy iskelesine yürürken akşam iniyor ve telefonun titriyor. Annen; mesaj değil, arama. Bir kez, iki kez. Annen akşam yedide aramaz. Açıyorsun.'],
      ['anne', 'Eve gel. Hemen. Babanın dolabında bir kutu buldum. Ben bir şey demiyorum. Ama eve gel.']],
      next: 'g5' },

    g5: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kurtuluş’taki evin salonu bir sergi salonuna dönmüş. Halının, sehpanın, koltuğun kollarının üstüne yüzlerce sararmış kâğıt yayılmış; kurşun kalem karikatürler: martılar, bakanlar, postacılar, kuşlar.'],
      [N, 'Ortada eski bir ayakkabı kutusu duruyor, kapağında babanın el yazısıyla: “R. Eski.” Annen elinde bir kâğıtla koltukta oturuyor; baban pencerenin önünde, sırtı size dönük ayakta.'],
      [N, 'Kâğıtların bazıları o kadar eski ki kenarları un gibi dağılıyor; bazıları yeni, geçen yıldan, geçen aydan. Baban kırk yıl boyunca hiç durmamış; gazete kenarlarına çizdikleri buzdağının yalnızca görünen kısmıymış.'],
      [N, 'Annen kâğıtları tek tek kaldırıp bakıyor: bir martı, bir bakan, saçları topuz, elinde çaydanlık tutan genç bir kadın; altında “Hanım.” Annen bu kâğıda uzun uzun bakıyor.'],
      [N, 'Babanın deri defteri sehpanın üstünde açık duruyor; ilk sayfada Kadıköy vapuru. Annen kutuyu bu defterin peşine düşmüşken, babanın komodininde bulmuş.', 'maas_baba'],
      [N, 'Annen babanın gazete kenarlarındaki çizimleri yıllardır görüyordu; ama bu kutuyu hiç görmemişti. Kırk yıllık bir kutu.', '!maas_baba'],
      [N, 'Babanın sırrını biliyordun: mizah dergisi, on altı yaş, “Annene söyleme.” Söylemedin; annen yine de buldu.', 'baba_cizim'],
      [N, 'Annen bileğindeki küçük yapraklı ince bileziği durmadan çeviriyor. Bir kâğıdı kaldırıp önce bileziğe, sonra kâğıda bakıyor.', 'maas_anne'],
      ['anne', 'Kırk yıl. Bir kutu. Ben her bayram bu dolabı silerim. Hiç açmadım. Ama bugün açtım. Söyle bakalım. Sen biliyor muydun?'],
      [N, 'Annen bir kâğıt daha kaldırıyor: saçları dağınık, elinde uçurtma tutan bir çocuk, uçurtmanın ipi kâğıdın dışına taşıyor. Altında bir tarih var, senin doğduğun yıl. Annen kâğıdı göğsüne bastırıyor.'],
      [N, 'Annen sana bakıyor, baban dönmüyor. Pencerenin camındaki yansımasında bıyığının altında hiçbir şey kıpırdamıyor.'],
      [N, 'Pencerenin dışında akşam iniyor; karşı apartmanda bir kadın mandalları birer birer ağzına alarak çamaşır topluyor. Bu salonda ise kimse kıpırdamıyor; halının üstünde kırk yıl, bir nefeste.'],
      [N, 'Kutunun içinde, kâğıtların en altında henüz kimsenin açmadığı bir zarf var; üstünde eski bir dergi logosu. Annen zarfı görmüş, elini üstüne koymuş, ama açmamış.']],
      ipucu: 'Bir sırrı bilip söylememek de bir taraf tutmaktır. Bu salonda şimdi kimin yanında durduğun, bu evin kırk yılına bir şey ekleyecek.',
      choices: [
        { t: '“Biliyordum anne. Babam istemedi. Ama bence çok iyiler.”', to: 'g5b', set: 'kutu_baba', guven: { anne: -1 } },
        { t: 'Annenin yanına otur. “Bilmiyordum anne. Sen nasılsın?”', to: 'g5b', set: 'kutu_anne', guven: { anne: +1 } },
        { t: '“Baba, dön. Anneme sen anlat.”', to: 'g5b', set: 'kutu_ikisi', guven: { anne: +1 } }] },

    g5b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Annen sana bakıyor; gözleri bir an kısılıyor, sonra içinde bir şey çözülüyor. “Biliyordun” diyor. “Peki. İyi. Birinin bilmesi iyi.” Sesi beklediğin gibi değil; kızgın değil, yorgun.', 'kutu_baba'],
      [N, 'Annenin yanına oturuyorsun. Annen elini sıkı sıkı tutuyor ve bir şey demiyor; sonra başını omzuna yaslıyor. Annen başını kimsenin omzuna yaslamaz.', 'kutu_anne'],
      [N, 'Baban yavaşça dönüyor, gözleri ıslak. Annene bakıp yalnızca “Hanım” diyor; kırk yılda annene söylediği bütün cümleler bu tek kelimenin içinde.', 'kutu_ikisi'],
      [N, 'Kimse kıpırdamıyor. Koltuğun kolundan kayan bir kâğıt halıya düşüyor ve hışırtısı bütün odada duyuluyor; kimse eğilip almıyor.'],
      [N, 'Salonun saati tıkırdıyor. Duvarda düğün fotoğrafı asılı: beyaz elbisesiyle annen, postacı üniformasıyla baban, ikisi de çok genç ve ikisi de kameraya değil, birbirine bakıyor.'],
      [N, 'Annen titreyen elleriyle zarfı kaldırıyor, ama açmıyor; babana uzatıyor.'],
      ['anne', 'Bu zarfı ben getirdim bu eve. Kırk bir yıl önce. Nişanlıydık. Postacı senin yerine bana verdi, sen nöbetteydin. Açtım. Dergi seni istiyordu. Sözleşme. İstanbul. Bir oda. Ben... postaya vermedim. Sakladım. Sonra unuttum diye kendime söyledim.'],
      [N, 'Salon susuyor; mutfakta buzdolabının motoru, sokakta bir motosiklet. Zarf babanın elinde.'],
      ['anne', 'Korktum. Sen gidersin diye. Bir dergiye, bir şehre, bir hayata. Ben bir terzi kızıydım. Sen postacı olacaktın, ben de postacı karısı. Bu güvenliydi. Devlet kapısı. Kapanmayan kapı. Ben senin kapını kapattım Recep.'],
      [N, 'Baban zarfa bakıyor ama açmıyor. Zarfın kenarları sararmış, pulu solmuş; pulun üstünde eski bir kırlangıç resmi var. Kırk bir yıl önce bir postanede damgalanmış bir kırlangıç.'],
      [N, 'Annen ağlamıyor; annen hiç ağlamaz. Ama sesi bir yerden, kırk bir yıllık bir yerden kırılıyor.'],
      [N, 'Annenin “devlet kapısı” sözleri, senin için de söylediği. KPSS kitabı, tapu, dayın; şimdi hepsinin altında bir zarf yatıyor.'],
      [N, 'Annenin elleri kucağında; bir terzi kızının elleri, parmak uçlarında kırk yıl sonra bile iğne izleri. Bu eller seni giydirdi, besledi, saçını düzeltti; bir de bir zarfı sakladı.'],
      [N, 'Baban zarfa uzun uzun bakıyor, sonra sana dönüyor ve gözleriyle soruyor: ne yapmalı?']],
      ipucu: 'Annenin itirafı kırk bir yıl bekledi. Senin bir cümlen bu bekleyişi ya bitirir ya da uzatır. Burada kimse haklı değil, kimse haksız değil.',
      choices: [
        { t: '“Anne, seni affediyor. Bak yüzüne.” Babanı annene doğru it.', to: 'g6', set: 'mektup_affet', guven: { anne: +2 } },
        { t: '“Benim kapımı da kapatmaya çalışıyorsun anne. Aynı korku.”', to: 'g6', set: 'mektup_kiz', guven: { anne: -2, kaan: +1 } },
        { t: 'Bir şey deme. Mutfağa git, üç bardak çay doldur.', to: 'g6', set: 'mektup_sus', guven: { anne: +1 } }] },

    g6: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Babanı hafifçe annene doğru itiyorsun. Baban annenin yanına oturuyor; zarfı açmıyor, annenin eline geri koyup elini zarfın üstüne kapatıyor. “Kırk bir yıl” diyor. “İyi bir kırk bir yıl.” Annen bu sefer ağlıyor.', 'mektup_affet'],
      [N, 'Annen sana dönüyor ve gözleri bir anda kuruyor. “Benim kapım” diyor. “Benim kapım seni korudu.” Sonra duruyor, söylediği şeyi duyuyor ve elleri kucağına düşüyor. Baban bu sefer araya girmiyor.', 'mektup_kiz'],
      [N, 'Mutfakta üç ince belli bardağa çay doldurup tepsiyle salona getiriyorsun. Annenle baban koltukta yan yana, zarf aralarında; ikisi de birer bardak alıyor. Çaylar soğuyana kadar kimse bir şey söylemiyor.', 'mektup_sus'],
      [N, 'Gece, herkes odasında ve ev her zamankinden sessiz. Mutfak masasında, ekmek sepetinin yanında, bugün gelmiş bir zarf daha var; senin adına, resmi, tapu müdürlüğünün antetli kâğıdında.'],
      [N, 'Zarfı açıyorsun: “Sözleşmeli personel mülakatına davetlisiniz.” Bir tarih, saat 10.00, yer: Tapu Müdürlüğü, Hayati Bey’in odası.'],
      [N, 'Tarihe bir daha, bir daha bakıyorsun. Bu tarih, final sunumunun tarihi: Yalınkat, saat 11.00, Feride Hanım Kavanoz’a gelecek. Takvim seninle açıkça dalga geçiyor.'],
      [N, 'Annen başvurunu yapmıştı ve şimdi kâğıt geldi. Annen zarfı görmüş; köşesi bir kez açılıp kapatılmış.', 'kpss_kayit'],
      [N, 'Başvuru yapmamıştın. Ama dayın sınavsız bir sözleşmeli kadro için Hayati Bey’e senin adını vermiş ve kâğıt yine de gelmiş.', 'kpss_ret'],
      [N, 'Tapu müdürüyle kibarca tanışmıştın ve Hayati Bey seni unutmamış. Kâğıdın altına elle bir not düşülmüş: “Bekliyoruz. H.”', 'tapu_tanis'],
      [N, 'Tapu müdürüne açık konuşmuştun, Hayati Bey yine de seni çağırıyor. Kâğıdın altında elle yazılmış: “Kapı açık demiştim. H.”', 'tapu_acik'],
      [N, 'Annenin odasının kapısı aralık, ışığı yanık. Annen uyumuyor; bu zarfı ve o zarfı, iki zarfı aynı gece düşünüyor.']],
      ipucu: 'Aynı gün, iki kapı, bir saat arayla. Birine şimdiden söz vermek öbürünü kapatmaz; ama bu evde bir söz, kırk bir yıl sürebilir.',
      choices: [
        { t: 'Annenin kapısını çal. “Mülakata gideceğim anne.”', to: 'g7', set: 'mulakat_evet', guven: { anne: +2 } },
        { t: 'Annenin kapısını çal. “Gitmeyeceğim anne. Sunumum var.”', to: 'g7', set: 'mulakat_hayir', guven: { anne: -1, kaan: +1 } },
        { t: 'Kapıyı çalma. Zarfı katla, çantana koy. Sabaha kadar düşün.', to: 'g7', set: 'mulakat_belki' }] },

    g7: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['anne?mulakat_evet', 'anne?mulakat_hayir'], lines: [
      [N, 'Annen kapıyı açıyor, gözleri kırmızı. “Gideceğim” diyorsun. Annen bir şey demeden sana sarılıyor; kırk bir yıllık bir zarfın gecesinde yeni bir zarfa sarılır gibi.', 'mulakat_evet'],
      ['anne', 'Gidersen git. Ama ben bu sefer kapatmayacağım. Kapıyı sen seç. Bu bir söz.', 'mulakat_evet'],
      [N, 'Annen kapıyı açıyor. “Gitmeyeceğim” diyorsun. Annen yavaşça başını sallıyor, bir şey diyecek ama demiyor; bileğindeki bileziği çeviriyor.', 'mulakat_hayir'],
      ['anne', 'Peki. Ben bu sefer kapatmayacağım. Ama ağlarsam kızma. Kırk bir yıllık bir alışkanlık bu.', 'mulakat_hayir'],
      [N, 'Zarfı katlayıp çantana, KPSS kitabının yanına koyuyorsun; bir ağırlık daha. Annenin kapısının altından sızan ışığa bakıyorsun; sabaha kadar yanacak.', 'mulakat_belki'],
      [N, 'Salondan babanın çok alçak sesi geliyor; annene uzun uzun bir şey anlatıyor. Babanın bu kadar uzun konuştuğunu hiç duymamıştın. Arada annen bir şey soruyor ve baban gülüyor; kırk bir yıllık bir gülüş ilk kez duyuluyor.'],
      [N, 'Odana geçiyorsun. Saat on biri çeyrek geçe telefonuna bir mail düşüyor; Selma Hanım’dan, bütün ofise.'],
      [N, '“Kaan iki hafta izinde. Bugünden itibaren. Kendi isteğiyle değil, benim kararımla. Yalınkat dosyasını final sunumuna kadar Tolga yönetecek. Stajyerler Tolga’ya bağlı çalışacak. Defne pazartesi dönüyor. Kimse kimsenin masasına dokunmayacak. S.”'],
      [N, 'Maili bir daha okuyorsun: “Kendi isteğiyle değil, benim kararımla.” Selma Hanım bu cümleyi herkes okusun diye bilerek yazmış. Kaan için bir kalkan mı, bir ceza mı? İkisi birden.'],
      [N, 'Mail ekranda duruyor: Kaan izinde, Tolga dosyada. Dosya, yani şifreli son sürüm, final sunumu, artık Tolga’nın bilgisayarında olacak; Tolga’nın elinde.'],
      [N, 'Telefonun titriyor. Kaan: “Gördün. Söyleme bir şey. Ben iyiyim. Ama dikkat et. Şifreyi ona ben vermek zorundayım yarın. Selma istedi.”'],
      [N, 'Saat on biri yirmi geçe bir mesaj daha geliyor; Tolga: “Çırak. Yarından itibaren benimlesin. Bir ekip olacağız. Sabah simit bendendir. İlk işimiz: final sunumunun son sürümü. Bana kimden başka güvenirsin?”'],
      [N, 'Bir mesaj daha; Defne: “Maili gördüm. Tolga dosyada. Bu bizim kanaryamız için bir kapı. Her sürüm Tolga’nın elinden geçecek. Kime hangisi gidecek, sen ve ben bileceğiz. Yarın konuşalım. Uyu. Ya da uyuma, benim gibi.”'],
      [N, 'Bir mesaj daha; Arda: “Parlak’tan bir mail daha geldi. Avukat. Kaynak_K’ye eriştiğim için beni dava edebilirlermiş. Korkmuyorum. Ama Fermuar korktu, yatağımın altına girdi. Uyudun mu?” Ve klavyeyle çizilmiş iki kulak.'],
      [N, 'Ekranın ışığı yüzünde: bir abinin mesajı, bir ekip, bir son sürüm. Ve Defne’nin reçete kâğıdında dört harf: A, B, C, D.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kanarya Susunca. Kavanoz’un yirmi beşinci yılı bir gazinoda kutlanacak, dört farklı sürüm dört farklı kişiye gidecek ve bir kanarya susacak. Ama hangisi?' }
  }
};
