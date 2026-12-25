import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 9: "Kontrollü Teslimat"
// Mekânlar: apartman (Saadet Hanım, karşı balkon), sokak (Feriköy, takip), resmi_daire (karakol), hastane (doğum).
// Yeni yan karakter: Kerem ("K"), 19, yeşil çantalı kurye (4. bölümde otobüs durağında naneli şeker alıp yağmura çıkan genç). Anlatıcı anlatır.
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   anneye_tehdit / anneye_izin / anneye_sus      sabah, annene tehdidi söylemek
//   soru_ad / soru_gorevli / soru_para            kayıt sırasında Saadet Hanım'a sordurduğun soru (delil: kayit)
//   an_sakin / an_mudahale / an_isaret            teslim anında
//   takip_ag / takip_hulya / takip_birak          gri araç
//   kerem_savun / kerem_kanun / kerem_davet       karakolda Kerem
//   bebek_hakan / bebek_osman / bebek_volkan      Volkan'ın oğlunun adı
//   gece_mert / gece_selin / gece_yalniz          gece yarısı

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g9soguk (gizli numara); görev k9_teslim, yan k9_yan.
//   i1 bölündü (i1s: saat bir, telefon). g9ara (ara): sabah sekiz buçuk, Saadet Hanım'ın salonunu hazırla -> g9_salon_hazir / g9_salon_eksik (i1s, i1b).
//   g9bekle: Saadet Hanım, Mert ve Hülya Komiser telefonu bekliyor (uzun karşılıklı konuşma). i3 süreli karar (varsayılan takip_birak).
//   i4 sonuna g9kanit (kanıt): Kerem’in bilmediğini gösteren şey -> g9_kerem_kurallar / g9_kerem_yok (i5'te anılır); karar i4b'de.
//   g9sohbet (sohbet): gece hastanede Hülya Komiser yazıyor -> g9_hulya_iyi / g9_hulya_kotu (i7'de anılır).
export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Çarşamba Saadet Hanım ifade verdi. Yüze kadar saydı.'],
    ['Salı planını Hülya Komiser’in kurallarıyla sıraladın.', 'g8_plan_tam'],
    ['Burak’ın sözleşmesini imzaladın. Kameraya “askıya alıyoruz” dedin.', 'kamera_askiya'],
    ['Alçılı kolunu kameraya kaldırdın. Dört yüz ekran karardı.', 'kamera_kol'],
    ['Cemo’nun hikâyesini anlattın: Hakan, logolu çelenk.', 'kamera_hakan'],
    ['Kapanan otuz iki hesaptan biri seninki.']],
  gorevler: [
    { id: 'k9_teslim', ad: 'Kontrollü teslimat', alt: 'Saat bir telefon, saat üç kapı. Salonda bir komiser, bir ses mühendisi, bir öğretmen.',
      adimlar: [{ id: 'salon', ad: 'Salonu telefondan önce hazırla' }, { id: 'soru', ad: 'Savcıya bir soru sordur' }, { id: 'kerem', ad: 'Kerem’in bilmediğini göster' }, { id: 'hulya', ad: 'Gece Hülya Komiser’e cevap ver' }], gerek: 3,
      odul: { set: 'k9_teslim', not: 'Hülya Komiser’in dosyasının kapağına biri bir kaktüs çizdi. Komiser silmedi.' } },
    { id: 'k9_yan', ad: 'Doğumhane koridoru', yan: true, alt: 'Annen nöbette ya da değil. Bir bebeğin adı yok.',
      adimlar: [{ id: 'anne', ad: 'Annene doğruyu söyle' }, { id: 'bebek', ad: 'Bebeğin adı için bir şey söyle' }],
      odul: { not: 'Annen hastanenin çay ocağından iki bardak getirdi. Birini Cemo’ya verdi.' } }],
  nodes: {
    g9soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Dantel örtünün üstünde bir telefon titriyor. Gizli numara.'],
      [N, 'Bir komiser bir parmağını kaldırıyor: bekle. Bir ses mühendisi gözlerini kapatıyor.'],
      [N, 'Yetmiş dokuz yaşında bir öğretmen telefonu açmak için elini uzatıyor. Eli titremiyor.']],
      next: 'i0' },

    i0: { tel: { ad: 'Annen', tur: 'dm' }, set: 'apartman', bolum: 'Bölüm 9 · Kontrollü Teslimat', on: [], lines: [
      [N, 'Salı, sabah yedi. Uyumadın. Annenin hastanesinin önünde bütün gece sivil bir araba bekledi. Hülya Komiser yazdı: “Her şey sakin.” Sakin. Bu kelime bu sabah çok uzak.'],
      [N, 'Annen mutfakta. Sabah nöbeti yok, gece nöbeti var. Akşam yedide çıkacak. Saat üçe sekiz saat var. Annenin nöbetine on iki.'],
      [N, 'Kurtuluş Caddesi sabah yedide sakin. Fırıncı Rıza kepengi açıyor. Çiçekçi Zehra Abla kovalarına su dolduruyor. Kapıcı Hasan kaldırımı yıkıyor. Cemo’nun haritasındaki herkes yerinde. Sana başını sallıyorlar. Bugün ne olduğunu biliyorlar. Mahalle bilir.'],
      [N, 'Sen Kurtuluş’a gidiyorsun erkenden. Saadet Hanım’ın kapısını Hülya Komiser’in ekibi dokuzda kuracak. Merdivenleri çıkarken annen arıyor.'],
      ['anne', 'Kahvaltı etmeden çıktın. Peynir masada kaldı. Bu evde peynir masada kalmaz. Bir şey mi var?'],
      [N, 'Annenin sesi her zamanki gibi. Ama annen “bir şey mi var” diye sormaz. Annen bilir. Sormaması bilmesindendir. Bugün soruyor.'],
      [N, 'Annen her şeyi biliyor. Liste, Burak, savcı, Saadet Hanım. Bunu sen anlattın. Şimdi bir tek şeyi bilmiyor: kendi adının bir dolandırıcının ağzında olduğunu.', 'anne_liste_sor'],
      [N, 'Annen kayıt dondurmayı biliyor, kazayı biliyor, eylemi biliyor. Ama bugünü bilmiyor. Bugünkü kapıyı. Bir de dün gece Saadet Hanım’a gelen mesajı.', '!anne_liste_sor'],
      [N, 'Annenin adı. Gülten. Kibar ses dün gece onu söyledi. Gece nöbetlerinde dikkat etsin. Annen bu akşam gece nöbetinde.'],
      ['anne', 'Konuş. Telefonda nefesin geliyor. Nefesini tanırım. Doğduğundan beri dinliyorum.']],
      ipucu: 'Annen bir soru sordu; tehdit ise henüz sormadı. Ona ne kadarını söylersen bu akşam nöbetine o kadar hazır gidecek ya da o kadar az uyuyacak.',
      choices: [
        { t: '“Anne, dün gece adını söylediler. Dolandırıcılar. Bu gece dikkatli ol.”', to: 'i1', set: 'anneye_tehdit', guven: { anne: +2 }, adim: 'k9_yan.anne' },
        { t: '“Anne, bu gece nöbete gitme. İzin al. Bir gece. Lütfen.”', to: 'i1', set: 'anneye_izin', guven: { anne: +1 }, adim: 'k9_yan.anne' },
        { t: '“Bir şey yok anne. Peyniri akşam yerim.”', to: 'i1', set: 'anneye_sus', guven: { anne: -1 } }] },

    i1: { set: 'apartman', on: ['saadet', 'hulya', 'mert'], lines: [
      [N, 'Annen bir süre susuyor. Sonra “Tamam” diyor. “Yirmi yıldır hastanedeyim. Beni bıçaklı adamlar tehdit etti, sarhoşlar, hasta yakınları. Bir telefoncu da tehdit etsin. Ben dikkatliyim. Sen ol.” Telefonu kapatıyor. Sesi titremedi. Ama kapatmadan önce bir nefes aldı. Onu sen de duydun.', 'anneye_tehdit'],
      [N, 'Annen gülüyor. “Gitme mi? Yirmi yılda bir gece bile gitmeme demedin. Ne oldu?” Söylemiyorsun. Annen bir süre bekliyor. “Peki” diyor. “Başhemşireyi ararım. Bir gece. Ama yarın anlatacaksın.” Telefon kapanıyor.', 'anneye_izin'],
      [N, 'Annen “Peki” diyor. Telefon kapanıyor. Peynir masada kalacak. Annen de bu akşam yedide nöbete gidecek. Bilmeden.', 'anneye_sus']],
      next: 'g9ara' },

    i1s: { set: 'apartman', on: ['saadet', 'hulya', 'mert'], lines: [
      [N, 'Kalorifer petekleri tıkırdıyor. İşaretli kutu kapının yanında, gerçek bilezikler vazoda. Salon hazır.', 'g9_salon_hazir'],
      [N, 'İşaretli kutu hâlâ kaloriferin üstünde, ısınıyor. Hülya Komiser onu kendisi kapının yanına taşıyor. Bir şey demiyor.', 'g9_salon_eksik'],
      [N, 'Sabah dokuz. Saadet Hanım’ın salonu bir karakol odasına dönüşmüş. Sehpada dantel örtünün üstünde bir dizüstü bilgisayar, iki telsiz, bir termos. Hülya Komiser kaktüsünü getirmemiş. Ama aklı kaktüste belli, iki kere “Sulandı mı” diye telefonla soruyor.'],
      [N, 'Mert’in bir hafta önce koyduğu isim aklına geliyor: “Savcı Bey, Son Ses.” Bugün o albümün kaydı. Mert de hatırlıyor, sana göz kırpıyor.', 'mert_kayit_hazir'],
      [N, 'Mert pencerenin önünde, yere bağdaş kurmuş. Saadet Hanım’ın cep telefonuna ince bir kablo takmış, kablonun öbür ucu kulaklığında. Polisin cihazı bir yanda, Mert’inki bir yanda. İki kayıt.'],
      [N, 'Mert Saadet Hanım’a tek tek anlatıyor. “Hiçbir şey değişmeyecek. Telefon aynı. Ses aynı. Ben sadece dinleyeceğim. Bir müzisyenin şarkısını dinler gibi.” Saadet Hanım “Ben şarkı söylemem” diyor. Mert “Herkes söyler” diyor.'],
      [N, 'Cengiz mutfakta çay demliyor. Bakanlıkta şube müdürü, halasının mutfağında demlik başında. Bir de Pamuk’u kucaklamaya çalışıyor. Pamuk izin vermiyor.', 'cengiz_kal'],
      [N, 'Cengiz mutfakta çay demliyor. Elinde not defteri yok bugün. Bir tepsi var. Halası anlatmıştı, şimdi o dinliyor.', 'cengiz_saadet'],
      [N, 'Cengiz Ankara’da. Saadet Hanım ona dün akşam telefonda her şeyi anlattı. Cengiz ağladı, telefonda. Bugün gelemedi. Ama her saat başı arıyor. Hülya Komiser “Bir kere daha ararsa telefonu kapatırım” diyor.', 'cengiz_git'],
      [N, 'Saadet Hanım karakolda ifade verirken elini tutmuştun, birlikte saymıştınız. Bugün Saadet Hanım yanına oturuyor, elini kendisi tutuyor. “Bugün ben sayarım” diyor. “Sen dinle.”', 'ifade_el'],
      [N, 'Saat bir. Saadet Hanım’ın telefonu çalıyor. Gizli numara. Odadaki herkes donuyor. Hülya Komiser bir parmağını kaldırıyor: bekle. Bir çalış. İki. Üç. “Şimdi” diyor dudaklarıyla.'],
      [N, 'Saadet Hanım açıyor. Hoparlör son ses, her zamanki gibi. Kibar ses. “Saadet Hanım, Savcı Kemal. Günaydın. Bugün büyük gün. Hazır mısınız?”'],
      [N, 'Saadet Hanım “Hazırım efendim” diyor. Sesi titremiyor. Kırk yıl öğretmenlik. Mert kulaklığın içinde gözlerini kapatmış, parmağıyla bir şeyi takip ediyor, bir dalga çizgisini.'],
      [N, 'Hülya Komiser bir kâğıda hızlı hızlı yazıyor ve sana uzatıyor: “Konuşturmamız lazım. Ne kadar uzun, o kadar iyi. Ona bir soru sordur. Ne soralım?” Kâğıdı Saadet Hanım’a gösterebilirsin. Bir soru. Saadet Hanım okuyacak, soracak.']],
      ipucu: 'Bir sorunun cevabı bazen bir isimdir, bazen bir adres, bazen sadece bir sesin daha uzun konuşması. Hangisini istersen kayıt ona göre dolar.',
      choices: [
        { t: 'Yaz: “Tutanak için adınızı ve sicil numaranızı tam söyler misiniz?”', to: 'i1b', set: 'soru_ad', delil: 'kayit', guven: { saadet: +1 }, adim: 'k9_teslim.soru' },
        { t: 'Yaz: “Gelecek görevlinin adı ne? Kimliğini nasıl tanıyacağım?”', to: 'i1b', set: 'soru_gorevli', delil: 'kayit', adim: 'k9_teslim.soru' },
        { t: 'Yaz: “Paramı nereye götüreceksiniz? Hangi emanet dairesi? Adresi?”', to: 'i1b', set: 'soru_para', delil: 'kayit', guven: { saadet: +1 }, adim: 'k9_teslim.soru' }] },

    // Mini oyun (ara): sabah sekiz buçuk, telefondan önce Saadet Hanım’ın salonu.
    g9ara: { set: 'apartman', lines: [
      [N, 'Sabah sekiz buçuk. Kurtuluş, sarı apartman, kat dört. Hülya Komiser’in ekibi yarım saat sonra gelecek.'],
      [N, 'Saadet Hanım bir liste yazmış, öğretmen el yazısıyla: “Gerçek bilezikler saklı. Sahte kutu kapıda. Telefon şarjda.”']],
      ipucu: 'Rauf Bey çiçek almazdı, vazoya başka şey koyardı. Kutu sıcakta kalmamalı. Telefon yerde, kablosunun ucunda.',
      oyun: { tur: 'ara', soru: 'Telefondan önce salonu hazırla: bilezikler, kutu, telefon.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'vazo', ad: 'Pervazdaki vazo', t: 'Vazonun dibinde kadife kese. Rauf’un yirmi dokuz bileziği. Saadet Hanım saklamış, “çiçek yerine” demiş.' },
          { yer: 'kalorifer', ad: 'Kalorifer', t: 'Kaloriferin üstünde işaretli kutu, ısınmış. Alıp kapının yanına koyuyorsun. Görevli sıcak kutudan şüphelenir.' },
          { yer: 'telefon', ad: 'Yerdeki telefon', t: 'Saadet Hanım’ın telefonu yerde, şarjda. Yüzde doksan bir. Mert’in kablosu yanında kıvrılmış bekliyor.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencereden sokak görünüyor. Karşı balkonda bigudili teyze, elinde bir dürbün. Bugün herkes polis.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının köşesi kalkık. Görevli takılırsa plan değişir. Düzeltiyorsun, tek elle, olmuyor.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Tavandaki ışık zincirinde Pamuk’un tüyleri. Pamuk bugün herkesten önce gergin.' }],
        sonucMetni: { tamam: 'Bilezikler saklı, kutu kapıda, telefon dolu. Saadet Hanım listenin üç satırını da çiziyor.', eksik: 'Listede bir satır çizilmeden kaldı. Kapı çalıyor. Ekip erken geldi.' } },
      choices: [
        { t: 'Salon hazır.', to: 'g9ara_iyi', sonuc: 'tamam', set: 'g9_salon_hazir', adim: 'k9_teslim.salon' },
        { t: 'Bir şey eksik kaldı.', to: 'g9ara_kotu', set: 'g9_salon_eksik' }] },

    g9ara_iyi: { set: 'apartman', on: ['saadet'], lines: [
      ['saadet', 'Aferin evladım. Çiz bakalım. Üç satır, üç çizgi. Ben kırk yıl böyle ders bitirdim.']],
      next: 'g9bekle' },

    g9ara_kotu: { set: 'apartman', on: ['saadet'], lines: [
      ['saadet', 'Bir satır kaldı. Olsun. Kırk yıl öğretmenlik, hiçbir ders tam bitmedi.']],
      next: 'g9bekle' },

    // Telefonu beklerken: Saadet Hanım, Mert, Hülya Komiser.
    g9bekle: { set: 'apartman', on: ['saadet', 'mert', 'hulya'], lines: [
      [N, 'Saat on iki elli. Saadet Hanım üçüncü kez dantel örtüyü düzeltiyor. Mert kulaklığını takıp çıkarıyor.'],
      ['saadet', 'Mert evladım, bu kablo halıyı deliyor mu?'],
      ['mert', 'Delmiyor teyze. Sadece dinliyor. Halı da dinlemiyor zaten.'],
      ['hulya', 'Konuşmayın. Telefon bir dakika erken de çalabilir. Dolandırıcılar dakiktir.'],
      ['saadet', 'Benim öğrencilerim de dakikti. Sınavdan bir dakika önce gelip kopya sorarlardı.'],
      [N, 'Hülya Komiser gülmemek için kaktüsünü arıyor. Kaktüs karakolda. Gözü pencereye kayıyor.'],
      ['mert', 'Teyze, konuşurken sesinizi değiştirmeyin. Ben sizi her zamanki sesinizle kaydediyorum.'],
      ['saadet', 'Benim bir sesim yok ki evladım. Kırk yıl sınıfta bağırdım. Hepsi bu ses.'],
      ['hulya', 'O ses yeter. Kibar adam o sesten korkacak.'],
      [N, 'Saadet Hanım gözlüğünü takıyor, sonra çıkarıyor, sonra yine takıyor. Pamuk kucağına atlıyor.']],
      next: 'i1s' },

    i1b: { set: 'apartman', on: ['saadet', 'hulya', 'mert'], lines: [
      [N, 'Saadet Hanım kâğıdı okuyor. Gözlüğünü burnunun ucuna indiriyor, tam bir öğretmen gibi. “Savcı Bey” diyor, “tutanak için adınızı ve sicil numaranızı tam söyler misiniz? Ben her şeyi kayda geçiririm. Kırk yıl öyle yaptım.”', 'soru_ad'],
      [N, 'Kibar ses bir an duraksıyor. Sonra gülüyor. “Kemal Yıldırım. Sicil üç yüz on iki bin...” Bir rakam dizisi sayıyor. Hülya Komiser yazıyor. Sonra başını iki yana sallıyor. Uydurma. Ama ses sayarken bir yerde takılıyor, bir rakamı iki kere söylüyor. Mert parmağını kaldırıyor. Yakaladı.', 'soru_ad'],
      [N, 'Saadet Hanım soruyor. “Görevlinin adı ne? Nasıl tanıyacağım?” Kibar ses rahat. “Genç bir arkadaş. Kurye kıyafetinde. Yeşil çanta. Size Ankara diyecek. Siz zarfı ve kutuyu verip kapıyı kapatacaksınız. Adını sormayın. Gizlilik.”', 'soru_gorevli'],
      [N, 'Yeşil çanta. Hülya Komiser kâğıda yazıp altını iki kere çiziyor. Telsizine fısıldıyor: “Yeşil çantalı kurye. Sokaktaki ekipler dikkat.”', 'soru_gorevli'],
      [N, 'Saadet Hanım soruyor. “Paramı nereye götüreceksiniz? Adresi nedir?” Kibar ses bir an fazla susuyor. “Adliyenin emanet bürosu efendim. Çağlayan.” Hülya Komiser gülüyor, sessizce. “Çağlayan’da emanet bürosu öyle çalışmaz” diye yazıyor kâğıda. Ama ses bir hata yaptı: arkada bir anons duyuldu. Bir metrobüs anonsu.', 'soru_para'],
      [N, 'Mert kulaklığı bastırıyor. Bir şey duymuş. Bir kâğıda yazıyor: “Arkada metrobüs anonsu. Avcılar yönü. Bu bir ofis değil, bir ev. Yakınında metrobüs durağı.” Hülya Komiser kâğıda bakıp Mert’e bakıyor. “Bizim teknik ekip bunu bulamazdı” diyor.', 'soru_para'],
      [N, 'Konuşma on dört dakika sürüyor. Kibar ses her şeyi tekrar ediyor. Saat üç. Görevli. Ankara. Kapıyı kapatın. Kimseye söylemeyin. Hesabınız temizlenecek.'],
      [N, 'Sonra kapanmadan önce bir şey ekliyor. “Saadet Hanım, bir de. O kurye arkadaşınız. Banka önündeki. Bugün orada olmasın. Olursa anlarız. Annesine de selam söyleyin.”'],
      [N, 'Hat kapanıyor. Odada kimse konuşmuyor. Saadet Hanım telefonu dizlerinin üstüne koyuyor. Elleri şimdi titriyor. Kayıt bitince titriyor.'],
      [N, 'Mert kulaklığı çıkarıyor. “On dört dakika iki saniye” diyor. “Temiz. Her nefes.” Hülya Komiser Mert’in omzuna vuruyor. “Seni işe alayım mı?” Mert “Limon getirir miyim?” diyor. Hülya Komiser anlamıyor. Sen anlıyorsun.'],
      [N, 'Saat iki. Bir saat kaldı. Hülya Komiser ekiplerini yerleştiriyor. Yan dairede iki kişi. Merdivende biri, elinde bir boya kovası, boyacı kılığında. Sokakta iki araç. Herkes kılık değiştirmiş. Bugün bu apartmanda kimse kendisi değil.'],
      [N, 'Hülya Komiser sana dönüyor. “Yerine geç” diyor. “Ve bir şey daha. Ne olursa olsun, kimse kahraman olmayacak. Kahramanlar dosyayı bozar. Ben dosya istiyorum, kahraman değil.”'],
      [N, 'Saadet Hanım lacivert elbisesini düzeltiyor. Aynaya bakıyor. Gözlüğünü takıyor, çıkarıyor, takıyor. “Kırk yıl önce ilk derse girerken de böyle yapmıştım” diyor. “Gözlüğü taktım, çıkardım, taktım. Sonra kapıyı açtım. Otuz çocuk.”'],
      [N, 'Sen de yerine geçiyorsun. Geçen hafta karakolda seçtiğin yere.']],
      route: [['sali_mutfak', 'i2m'], ['sali_balkon', 'i2b'], ['', 'i2s']] },

    i2m: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Mutfak. Kapının arkası. Buzdolabının yanında, kapıdan görünmeyen bir köşe. Yanında Pamuk. Saadet Hanım salonun kapısından sana bakıyor. Bir kere. Sonra kapıya dönüyor.'],
      [N, 'Buzdolabının kapağında hâlâ o not. Savcı Kemal Bey. Şifre Ankara. Saadet Hanım kaldırmadı. Hülya Komiser “Dursun” dedi. “Görevli görürse rahatlar.”'],
      [N, 'Saat ikiyi elli sekiz geçiyor. Zil çalıyor. Bir kere. Uzun. Saadet Hanım kalkıyor. Mutfağın kapısının aralığından onu görüyorsun. Yavaş yürüyor. Bilerek yavaş.'],
      [N, 'Kapı açılıyor. Zincir takılı. Bir ses. Genç. Çok genç. “Ankara.” Sesi tanıyorsun. Bir yerden. Bir otobüs durağından. Bir yağmurdan.'],
      [N, 'Saadet Hanım zinciri çıkarıyor. Kapının aralığında yeşil bir çanta görünüyor. Bir yüz. On dokuz yaşında belki. Sırılsıklam değil bugün. Ama aynı yüz. Teyzenin naneli şekerini alıp yağmura çıkan kurye.'],
      [N, 'Saadet Hanım zarfı uzatıyor. İşaretli zarf. Sonra kadife kutuyu. Sahte kutu. Çocuk alıyor. Çantasına koyuyor. Saadet Hanım ona bakıyor. Bakmaya devam ediyor. Kapıyı kapatmıyor.'],
      [N, 'Saadet Hanım konuşuyor. Plan dışı. “Evladım” diyor. “Sen biliyor musun ne taşıdığını?” Çocuk donuyor. Merdivendeki boyacı fırçasını bırakıyor. Hülya Komiser yan dairede telsize eğiliyor.'],
      [N, 'Pamuk mutfaktan fırlıyor, kapıya, çocuğun bacaklarının arasından merdivene. Bir saniye. Her şey bir saniyede bozulabilir.']],
      ipucu: 'Plan bir kapının açılıp kapanmasından ibaretti. Şimdi kapı açık duruyor ve bir kedi merdivende. Saklı kalmak planı korur; çıkmak bir insanı.',
      choices: [
        { t: 'Saklı kal. Kıpırdama. Plan bu.', to: 'i3', set: 'an_sakin', guven: { saadet: -1 } },
        { t: 'Mutfaktan çık. Pamuk’u yakala. Saadet Hanım’ın yanına geç.', to: 'i3', set: 'an_mudahale', guven: { saadet: +2 } },
        { t: 'Telefondan Hülya Komiser’e tek kelime yaz: “Kedi.”', to: 'i3', set: 'an_isaret', guven: { saadet: +1 } }] },

    i2b: { set: 'apartman', on: [], lines: [
      [N, 'Karşı apartman. Üçüncü kat. Bigudili teyzenin balkonu. Teyze yanında, bigudiler bugün yok, saçları yapılmış. “Polis işi” diyor. “Ben polis işine bigudiyle çıkmam.”'],
      [N, 'Teyzenin adı Nermin. Kırk yıldır bu balkonda oturuyor. “Hocanın kapısını kırk yıldır buradan görürüm” diyor. “Rauf Bey her akşam çiçekle girerdi. Ben saydım. On binden fazla çiçek.”'],
      [N, 'Balkondan Saadet Hanım’ın merdiven penceresi görünüyor. Dördüncü katın sahanlığı. Bir de sokak. Sokağın başında bir araç, sonunda bir araç. Merdivende bir boyacı.'],
      [N, 'Saat ikiyi elli sekiz geçiyor. Sokağın başından bir motor giriyor. Yeşil çanta. Apartmanın önünde duruyor. Kaskını çıkarıyor. Bir yüz. Genç. Çok genç.'],
      [N, 'Tanıyorsun. Yağmurlu salı, otobüs durağı, naneli şeker. Başını sallayıp yağmura çıkan kurye. On dokuz yaşında belki.'],
      [N, 'Merdiven penceresinden çocuğu görüyorsun, çıkıyor. Dördüncü kat. Kapı. Bir dakika. İki. Çocuk inmiyor. Kapı kapanmamış olmalı. Bir şey oluyor.'],
      [N, 'Nermin Teyze dürbününü uzatıyor. Kırk yıllık dürbün. Bakıyorsun. Kapının aralığında Saadet Hanım. Konuşuyor. Plan dışı. Çocuk donmuş. Bir şey merdivenden aşağı fırlıyor. Beyaz. Pamuk.'],
      [N, 'Sokağın başındaki araçta biri telsizine eğiliyor. Sokağın sonunda gri bir araba yavaşlıyor. Mezarlık tarafından gelmiş. Plaka sahte olmalı. Durmuyor. Yavaşlıyor sadece. İzliyor.']],
      ipucu: 'Balkondan her şeyi görüyorsun ama hiçbir şeye dokunamıyorsun. Ne gördüğünü kime, ne zaman söylediğin, bir saniyeyi değiştirebilir.',
      choices: [
        { t: 'Hülya Komiser’i ara: “Gri araç sokağın sonunda. Kapıyı izliyor.”', to: 'i3', set: 'an_isaret', guven: { saadet: +1 } },
        { t: 'Kıpırdama. Dürbünle izle. Plan bu.', to: 'i3', set: 'an_sakin' },
        { t: 'Balkondan aşağı in. Koş. Kedi için, Saadet Hanım için.', to: 'i3', set: 'an_mudahale', guven: { saadet: +1 } }] },

    i2s: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Sokak. Fırıncı Rıza’nın dükkânının önü. Tabureye oturmuşsun, elinde bir simit, kolunda alçı. Kimse alçılı bir insana bakmaz. Cemo bunu söyledi. Cemo haklı.'],
      [N, 'Cemo lokantanın motoruyla sokağın öbür ucunda. Rahim mantıcının önünde. Ali Sivas’tan değil, bugün burada. Herkes bir köşede. Cemo’nun haritası canlanmış.'],
      [N, 'Telefonunda grup açık. Mesajlar akıyor. Ali: “Bozkurt Caddesi temiz.” Rahim: “Mezarlık tarafından bir gri araba geldi. Durmadı. Döndü.” Cemo: “Gözünüz arabada.”'],
      [N, 'Saat ikiyi elli sekiz geçiyor. Sokağın başından bir motor giriyor. Yeşil çanta. Sarı apartmanın önünde duruyor. Kaskını çıkarıyor. Genç bir yüz.'],
      [N, 'Tanıyorsun. Yağmurlu salı, otobüs durağı, naneli şeker. Teyzenin şekerini alıp yağmura çıkan çocuk. On dokuz yaşında belki.'],
      [N, 'Çocuk apartmana giriyor. Bir dakika. İki. Üç. Çıkmıyor. Bir şey oluyor. Merdiven penceresinde bir hareket. Bir beyaz şey merdivenden aşağı fırlıyor.'],
      [N, 'Sokağın sonunda gri araba yeniden görünüyor. Bu sefer yavaşlıyor. Apartmanın önünde durmuyor. Ama yavaşlıyor. İçinde iki kişi. İzliyorlar.'],
      [N, 'Grupta Cemo yazıyor: “Gri araç sokakta. Polis arabası sokağın başında, çöp kamyonunun arkasında kaldı. Görmüyorlar galiba. Ne yapalım?”']],
      ipucu: 'Polisin gözü bir çöp kamyonunun arkasında kaldı. Sokağın gözleri ise kuryeler. Hangisini kullanacağın, gri aracın bugün nereye gideceğini belirleyebilir.',
      choices: [
        { t: 'Gruba yaz: “Kimse kıpırdamasın. Hülya Komiser’e ben haber veririm.”', to: 'i3', set: 'an_isaret', guven: { saadet: +1 } },
        { t: 'Kıpırdama. Simidini ye. Plan bu.', to: 'i3', set: 'an_sakin' },
        { t: 'Kalk, apartmana yürü. Merdivendeki kediyi yakala, çocuğun yanına geç.', to: 'i3', set: 'an_mudahale', guven: { saadet: +1 } }] },

    i3: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Kıpırdamıyorsun. Saniyeler. Saadet Hanım kendi başına toparlıyor. “Neyse evladım” diyor, “git.” Kapıyı kapatıyor. Pamuk merdivende boyacının ayaklarına çarpıyor, boyacı onu kucaklıyor. Plan bozulmadı. Ama Saadet Hanım kapının arkasında, yalnız, bir an duvara yaslanıyor.', 'an_sakin'],
      [N, 'Çıkıyorsun. Pamuk’u merdivende yakalıyorsun, tek elinle. Çocuk sana bakıyor. Tanıyor seni. O da tanıyor. Saadet Hanım senin koluna tutunuyor. Çocuğun yüzü bembeyaz. “Ben” diyor, “ben sadece kuryeyim.” Sonra merdivenden aşağı koşuyor. Paketle. Plan devam ediyor. Ama bir yüz gördü. Seninkini.', 'an_mudahale'],
      [N, 'Hülya Komiser’in telsizi cızırdıyor. Mesajın gitti. Yan dairenin kapısı bir santim aralanıyor. Merdivendeki boyacı Pamuk’u yakalayıp kucaklıyor, kediyi Saadet Hanım’a uzatıyor, “Hanımefendi kediniz” diyor, sanki boyacıymış gibi. Çocuk rahatlıyor. Merdivenden iniyor. Paket çantasında.', 'an_isaret'],
      [N, 'Yeşil çantalı çocuk motoruna biniyor. Feriköy’e doğru. Mezarlığa doğru. Planın ikinci yarısı başlıyor.'],
      [N, 'Ama sokağın başındaki polis aracı bir çöp kamyonunun arkasında. Kamyon geri geri manevra yapıyor. Polis aracı kıpırdayamıyor. Telsizden Hülya Komiser’in sesi: “Kim görüyor? Kim görüyor motoru?”'],
      [N, 'Bir çöp kamyonu. Bütün planın, bütün telsizlerin, bütün sivil araçların önünde bir çöp kamyonu. Tuba burada olsa “tekerlekli bir şey” derdi. Bu sefer de haklı olurdu.'],
      [N, 'Cemo görüyor. Rahim görüyor. Ali görüyor. Sokağın her köşesinde bir kurye. Hepsi bir şey görüyor. Gruba yazıyorlar, birbirine, sana.'],
      [N, 'Rahim: “Motor mezarlık duvarına gidiyor. Gri araç orada. Bekliyor.” Ali: “Gri araç şimdi çalıştı.” Cemo: “Polis hâlâ kamyonun arkasında.”'],
      [N, 'Grupta bir mesaj daha. Kerem’in motoru mezarlık duvarında durmuş. Rahim yazıyor: “Çocuk paketi gri arabaya verdi. Gri araba çalıştı. Çocuk motorun üstünde oturuyor. Ağlıyor galiba. Başı önde.”'],
      [N, 'Elinde telefon. Bir yanda grup. Bir yanda Hülya Komiser’in numarası. Gri araç bir dakika sonra paketi alacak ve gidecek. Polis bir dakika uzakta. Kuryeler on saniye.'],
      [N, 'Zincirin başı o araçta. Ya da o aracın gideceği yerde. Bu bir dakikada ne yapacaksın?']],
      sure: 10,
      ipucu: 'Bir şehrin en görünmez insanları bugün bir aracın en görünür takipçileri olabilir. Ama takip etmek bir risk; söylemek başka bir risk.',
      choices: [
        { t: 'Gruba yaz: “Takip edin. Uzaktan. Konumu bana atın, ben Hülya’ya iletirim.”', to: 'i3b', set: 'takip_ag', guven: { cemo: +2 } },
        { t: 'Hülya Komiser’i ara. Rahim’in mesajını oku. Bırak polis halletsin.', to: 'i3b', set: 'takip_hulya', guven: { anne: +1 } },
        { t: 'Hiçbir şey yapma. Gri araç gitsin. Saadet Hanım’ın parası güvende ya.', to: 'i3b', set: 'takip_birak', guven: { saadet: +1, cemo: -1 }, varsayilan: true }] },

    i3b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Yazıyorsun. Bir saniye sonra gruba bir konum düşüyor. Sonra bir başkası. Cemo, Rahim, Ali, iki eski Kapıda kuryesi. Beş motor, beş farklı sokaktan, beş farklı renkte çanta. Gri araç Kurtuluş’tan Dolapdere’ye iniyor. Her ışıkta bir kurye. Sen konumları Hülya Komiser’e okuyorsun. Santral gibi.', 'takip_ag'],
      [N, 'Dolapdere’de gri araç bir benzinliğe giriyor. Bir kuryenin benzinliğine. Çay ocağındaki adam kuryeleri tanıyor. Aracın plakasının fotoğrafını çekip Cemo’ya atıyor. Gerçek plaka. Arka tamponun altına saklanmış. Polis aracı dört dakika sonra geliyor. Gri araç benzinlikten çıkamıyor. Beş motor çıkışı kapatmış.', 'takip_ag'],
      [N, 'Hülya Komiser’i arıyorsun. Rahim’in mesajını okuyorsun. Hülya Komiser “Tamam” diyor ve kapatıyor. On dakika. Yirmi. Sonra bir mesaj: “Takipteyiz. Merak etme.” Gri araç Dolapdere’de, kırmızı ışıkta, bir polis aracının önünde yakalanıyor. Şans. Ya da plan. Hülya Komiser hangisi olduğunu söylemiyor.', 'takip_hulya'],
      [N, 'Hiçbir şey yapmıyorsun. Gri araç gidiyor. Kayboluyor. Bir saat sonra Hülya Komiser arıyor. “Kaybettik” diyor. “Paketin içindeki işaretli kâğıt bize Esenyurt’a kadar sinyal verdi, sonra kesildi. Ama ses kaydı var. Numara var. Bulacağız. Bir hafta. İki hafta.” Sesi yorgun.', 'takip_birak'],
      [N, 'Saat dört. Sarı apartmanın merdiveni. Saadet Hanım dördüncü katın sahanlığında, en üst basamakta oturuyor. Kucağında Pamuk. Yetmiş dokuz yaşında bir kadın bir merdiven basamağına oturmuş. Kırk yıldır oturmamış olmalı.'],
      [N, 'Yanına oturuyorsun. Bir basamak aşağıya. Saadet Hanım elini omzuna koyuyor. Bir süre hiçbir şey söylemiyor. Merdiven boşluğunda boyacı kılığındaki polisin bıraktığı boya kovası duruyor. İçi boş. Hiç boya olmamış.'],
      ['saadet', 'O çocuğun yüzünü gördüm. On dokuz yaşında. Benim son sınıfım o yaştaydı. Bir tanesi bana her sabah bir karanfil getirirdi. Zehra. Şimdi çiçekçi. Bu çocuk bana bir zarf için geldi.'],
      ['saadet', 'Ona sordum, biliyor musun ne taşıdığını, diye. Bilmiyordu. Gözlerinden okudum. Kırk yıl yalan söyleyen çocuklara baktım. Bu çocuk yalan söylemiyordu. Sadece bilmiyordu. Bu daha kötü.'],
      [N, 'Pamuk Saadet Hanım’ın kucağından inip senin dizine geçiyor. Alçının üstüne patisini koyuyor. Saadet Hanım gülüyor. “Kedi bilir” diyor. “Ben sana söylemiştim.”'],
      [N, 'Bigudili komşu Nermin Teyze kapısını açıyor. Elinde bir tepsi. Üç fincan kahve. “Polisler gitti mi?” diyor. “Gitti. İyi. Kahve içelim.” Merdivende, üç kişi, üç fincan. Bir apartman, bir öğleden sonra.'],
      ['saadet', 'Nermin, kırk yıldır bu merdivende kahve içmedik seninle. Bugün içiyoruz.'],
      ['saadet', 'Ben bu adamın sesine aylarca inandım. Kibar ses. Şimdi bir kâğıttan okuyormuş. Bir kâğıt beni korkuttu, bir kâğıt beni bankaya götürdü. Bir kâğıt da kurtardı. Buzdolabındaki not. Sen fotoğrafını çekmiştin, değil mi?', 'delil_dolap_notu'],
      [N, 'Hülya Komiser’den mesaj düşüyor: “Karakola gelin. Saadet Hanım da. Kutuyu getirsin. Gerçek kutuyu. Tutanak için.” Saadet Hanım kalkıyor. Merdivenin tırabzanına tutunarak. “Gardırobun rafı” diyor. “Bir daha oraya bir şey koymayacağım. Oraya çarşaf konur.”']],
      next: 'i4' },

    i4: { set: 'resmi_daire', on: ['hulya', 'saadet'], lines: [
      [N, 'Akşam altı. Karakol. Hülya Komiser’in odası. Kaktüs hayatta. Hülya Komiser bunu ilk iş kontrol ediyor. Sonra oturuyor. Önünde bir dosya, kalın. Bugün kalınlaşmış.'],
      [N, 'Gri aracın sürücüsü konuşmuş. Ya da konuşacak. İkisi aynı şey, Hülya Komiser’in deyişiyle. Esenyurt’ta bir daire. Dokuz telefon. Üç genç adam. Bir masa, bir senaryo kâğıdı. “Savcı Kemal” bir kişi değilmiş. Üç kişiymiş. Sırayla.', '!takip_birak'],
      [N, 'Hülya Komiser senaryoyu gösteriyor. Fotoğrafı. Bir kâğıt, bilgisayarda yazılmış, bir çağrı merkezinin müşteri hizmetleri metni gibi. “Kibar ol. Sakin konuş. Telsiz sesini aç. Kimseye söyleme cümlesini en az üç kere kur. Kurye kılığını vurgula.”', '!takip_birak'],
      [N, 'Kibar ses bir metinmiş. Yazılı. Okunan. Saadet Hanım’ı aylarca korkutan şey, bir kâğıda yazılmış kibarlıkmış.', '!takip_birak'],
      [N, 'Mert’in kaydı. On dört dakika iki saniye. Savcı Kemal’in sesi, bir sicil numarasını iki kere söyleyen, metrobüs anonsunun önünde konuşan ses. Hülya Komiser “Mahkemede bunu dinletirken o çocuğun yüzünü görmek istiyorum” diyor.'],
      [N, 'Saadet Hanım odanın köşesinde. Kadife kutu kucağında. Gerçek kutu. Yirmi dokuz bilezik. Gardıroptan çıkarıp getirmiş. Bir de zarf. Dört yüz bin. Kimseye teslim edilmemiş.'],
      [N, 'Hülya Komiser kutuyu açıyor, bileziklere bakıyor. Bir tanesini ışığa tutuyor. İç yüzünde bir yıl. “Doksan bir” diyor. “Ben o yıl doğdum.” Saadet Hanım gülümsüyor. “O yıl Rauf bileziği almayı unuttu” diyor. “İki gün geç aldı. Ben iki gün konuşmadım onunla.”'],
      [N, 'Hülya Komiser bileziği yerine koyuyor. Kutuyu kapatıyor. Saadet Hanım’a uzatıyor. “Tutanak tamam” diyor. “Bunu bir daha kimseye vermeyin. Bana bile.”'],
      [N, 'Ve koridorda biri oturuyor. Bir bankta, tek başına. Yeşil çanta yanında. Elleri dizlerinin üstünde. On dokuz yaşında. Adı Kerem. Kanalda K.'],
      [N, 'Kerem’in yeşil çantası yanında. Çantanın üstünde bir uygulamanın logosu var, yarısı sökülmüş. Hesabı kapanınca logoyu sökmeye başlamış, bitirememiş. Yarım bir logo. Yarım bir kurye.'],
      ['hulya', 'Kerem kuryelik yapıyormuş bir uygulamada. Hesabı geçen hafta kapatılmış, eylem yüzünden değil, kabul oranı yüzünden. Telegram’da ilanı görmüş. İlk işiymiş bu. İlk iş. Gri araca vereceği paketin içinde ne olduğunu bilmiyormuş. Çoğu bilmez. Ama bilmemek dosyayı kapatmaz.'],
      [N, 'Kerem başını kaldırıyor. Kapının aralığından seni görüyor. Bir saniye. Seni tanıyor. Otobüs durağı. Naneli şeker. Yağmur. Başını tekrar eğiyor.']],
      next: 'g9kanit' },

    i4b: { set: 'resmi_daire', on: ['hulya'], lines: [
      [N, 'Hülya Komiser dosyayı kapatmıyor. Kalemi parmaklarının arasında döndürüyor. “Sen ne diyorsun?”']],
      ipucu: 'Kerem bir halka; ama bir insan da. Hülya Komiser’e onun için ne söylediğin, onun önümüzdeki yıllarının ilk cümlesi olabilir.',
      choices: [
        { t: '“Komiserim, bu çocuk da bilmiyordu. Volkan gibi. İfadesine benim de yazmamı istiyorum.”', to: 'i5', set: 'kerem_savun', guven: { cemo: +1 } },
        { t: '“Kanun neyse o. Ben bir şey diyemem.”', to: 'i5', set: 'kerem_kanun', guven: { puan: +1 } },
        { t: 'Koridora çık, Kerem’in yanına otur. “Çıkınca Lezzet Durağı’na gel. Santral sana iş bulur.”', to: 'i5', set: 'kerem_davet', guven: { cemo: +2 } }] },

    i5: { set: 'hastane', mood: 'gece', on: ['volkan', 'anne', 'cemo'], lines: [
      [N, 'Hülya Komiser seni uzun uzun süzüyor. “Yaz” diyor. “Ama sen avukat değilsin. Ona bir avukat lazım. Barodan isteriz.” Bir form uzatıyor. Tek elle yazıyorsun. “Bu çocuk yağmurda bir teyzenin şekerini aldı ve teşekkür etti.” Hülya Komiser okuyor. “Mahkemeye yazılacak cümle bu mu” diyor. Sonra formu dosyaya koyuyor.', 'kerem_savun'],
      [N, 'Hülya Komiser başını sallıyor. “Kanun neyse o” diyor. Sonra kendi kendine ekliyor: “Ama kanunun yazmadığı bir şey var. Bu çocuklar neden bu ilanlara tıklıyor?” Kimse cevap vermiyor. Kaktüs de.', 'kerem_kanun'],
      [N, 'Kerem’in yanına oturuyorsun. Kerem sana bakmıyor. “Lezzet Durağı” diyorsun. “Kurtuluş’ta. Arka kapıdan gir. Kurye çorbası bedava.” Kerem bir şey demiyor. Ama başını sallıyor. Bir kere.', 'kerem_davet'],
      [N, 'Karakoldan çıkarken Saadet Hanım’ı Cengiz’in taksisine bindiriyorsun, ya da Nermin Teyze’nin koluna veriyorsun. Saadet Hanım camı indiriyor. “Merci” diyor. Yazmadan. İlk defa sesli.'],
      [N, 'Hülya Komiser kapıda kanalın beş kuralını bir daha okuyor. “Paketi açma. Soru sorma.” Kerem’in dosyasına bir sayfa ekliyor.', 'g9_kerem_kurallar'],
      [N, 'Kerem’in dosyası ince kalıyor. Hülya Komiser “avukatı ne derse” diyor, kapıyı kapatırken.', 'g9_kerem_yok'],
      [N, 'Gece on. Şişli’deki devlet hastanesi. Doğumhanenin koridoru. Annenin hastanesi. Annen bu gece nöbette. Ya da değil.'],
      [N, 'Annen izin almıştı. Ama Esra’nın doğum haberini duyunca gelmiş. Nöbetsiz. Hırkasıyla. Elinde bir termos çorba. Nazmi Usta’nın.', 'anneye_izin'],
      [N, 'Annen nöbette. Koridorda, hasta bakıcı önlüğüyle. Dolandırıcıların adını söylediği gece. Sivil bir polis koridorun ucunda oturuyor, bir gazete okuyormuş gibi. Annen onu fark etmiş, bir çay götürmüş.', '!anneye_izin'],
      [N, 'Esra’yı geçen hafta karakolda görmüştün, karnı burnunda, sana sarılmıştı. Şimdi bir kapının arkasında, bir bebekle. Volkan’ın kanaldan çıkarken yaptığı ilk şey o koridorda oturmak olmuştu. Bugün de bir koridorda.', 'volkan_birlikte'],
      [N, 'Volkan koridorda bir aşağı bir yukarı yürüyor. Gri mont, saçları darmadağın. Seni görünce duruyor. Gözleri kıpkırmızı. Ama gülüyor.'],
      ['volkan', 'Oğlan! Üç kilo iki yüz. Burnu bana benziyor. Doktor öyle dedi. Ben göremedim, ağlıyordum. Esra iyi. Bebek iyi. Her şey iyi.'],
      [N, 'Volkan sana sarılıyor. Alçına dikkat etmeden. Alçı acıyor. Umursamıyorsun.'],
      [N, 'Koridorun ucunda Cemo beliriyor. Kasketi elinde. Volkan Cemo’yu görüyor. Duruyor. İkisi bir süre bakışıyor. Altı yıl. Bir sarı kask. Bir Telegram kanalı. Bir eylem gecesi kapatılan telefon.'],
      [N, 'Cemo yürüyor. Volkan’ın önünde duruyor. Kasketini Volkan’ın kafasına koyuyor. “Baba olmuşsun lan” diyor. Volkan ağlamaya başlıyor. Cemo da. Annen bir mendil paketi uzatıyor, ikisine birden.'],
      [N, 'Annen Volkan’ın elinden kasketi alıp Cemo’ya geri veriyor. “Hastanede kasket olmaz” diyor. “Mikrop.” Cemo kasketi cebine tıkıyor. Volkan gülüyor, ağlarken. Bir koridor dolusu yorgun insan gülüyor.'],
      ['volkan', 'Adını koyamadık. Esra “sen koy” dedi. Ben koyamıyorum. Bu hafta çok şey oldu. Adını sen koy. Sen. Sen olmasan ben şu an burada olmazdım. Bir karakolda olurdum. Ya da daha kötü.'],
      [N, 'Volkan sana bakıyor. Cemo da. Annen de. Bir bebeğin adı. Bir koridorda, gece onda, bir hastanede.'],
      [N, 'Kafanda isimler. Hakan, Cemo’nun kaskındaki isim. Osman, babanın adı, fırıncı Osman. Bir de Volkan. Babasının adı.']],
      ipucu: 'Bir isim bir hatıradır, bir söz ya da bir başlangıç. Hangisini verirsen bu koridordaki herkes onu bir şekilde taşıyacak.',
      choices: [
        { t: '“Hakan.” Cemo’ya bak.', to: 'g9sohbet', set: 'bebek_hakan', guven: { cemo: +2 }, adim: 'k9_yan.bebek' },
        { t: '“Osman.” Annene bak.', to: 'g9sohbet', set: 'bebek_osman', guven: { anne: +2 }, adim: 'k9_yan.bebek' },
        { t: '“Benim koyacağım bir isim değil abi. Esra’yla ikiniz koyun. Ama Volkan olmasın, bir tane yeter.”', to: 'g9sohbet', set: 'bebek_volkan', guven: { anne: +1, cemo: +1 }, adim: 'k9_yan.bebek' }] },

    // Mini oyun (kanıt): Kerem’in bilmediğini gösteren şey.
    g9kanit: { set: 'resmi_daire', on: ['hulya'], lines: [
      ['hulya', 'Herkes bilmiyordum der. Bana bilmediğini gösteren bir şey getir. Hissiyat değil.'],
      [N, 'Koridorda Kerem’in yeşil çantası. Yarım sökülmüş logo. Telefonunda pazar gecesinin ekran görüntüleri.']],
      ipucu: 'Kanal kuryelere ne söylüyordu? İlk kuralı hatırla. Bir sesi kimin söylediğine bak.',
      oyun: { tur: 'kanit', kim: 'hulya', soru: 'Hülya Komiser’e Kerem için ne gösteriyorsun?', esyalar: [
        { id: 'kurallar', ad: 'Kanalın beş kuralı', t: 'Volkan’ın kanalından ekran görüntüsü: “Bir: paketi açma. İki: soru sorma.”', sonuc: 'dogru', tepki: 'Hülya Komiser ekranı Kerem’in dosyasının yanına koyuyor. “Soru sorma diye kural koyan, soru sorulmasın diye koyar.”' },
        { id: 'telegram', delil: 'telegram', sonuc: 'dogru', tepki: 'Hülya Komiser son mesajı okuyor. “Paket: nakit ve takı. Kuryeye paketi açma deniyor. Tamam. Not aldım.”' },
        { id: 'kayit', delil: 'kayit', sonuc: 'yanlis', tepki: 'Hülya Komiser başını sallıyor. “Bu savcının sesi. Kerem’in değil. Başka dosya.”' },
        { id: 'alci', ad: 'Alçın', t: 'Üstünde Ali’nin yazısı: “Kaynar.”', sonuc: 'komik', tepki: 'Hülya Komiser alçıya bakıyor. “Duygusal kanıt. Mahkemede ağlatır, ikna etmez.”' }] },
      choices: [
        { t: 'Kerem’in bilmediğini gösterdin.', to: 'g9kanit_iyi', sonuc: 'dogru', set: 'g9_kerem_kurallar', adim: 'k9_teslim.kerem' },
        { t: 'Hülya Komiser ikna olmadı.', to: 'g9kanit_kotu', set: 'g9_kerem_yok' }] },

    g9kanit_iyi: { set: 'resmi_daire', on: ['hulya'], lines: [
      [N, 'Hülya Komiser koridora bakıyor. Kerem başını kaldırmıyor. Bilmediğini kanıtlayan biri bilmiyormuş gibi oturmaz, gerçekten bilmez.']],
      next: 'i4b' },

    g9kanit_kotu: { set: 'resmi_daire', on: ['hulya'], lines: [
      [N, 'Hülya Komiser telefonu sana geri uzatıyor. Kerem’in dosyası masada, ince, açık.']],
      next: 'i4b' },

    // Mini oyun (sohbet): gece, doğumhane koridorunda Hülya Komiser yazıyor.
    g9sohbet: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Gece on bir. Koridorun ucundaki sivil polis gazetesinin sayfasını çeviriyor. Telefonun titriyor. Hülya Komiser.']],
      ipucu: 'Hülya Komiser bir şey söylemiyor, soruyor. Kimseye söylememek de bir cevap.',
      oyun: { tur: 'sohbet', kim: 'hulya', soru: 'Hülya Komiser yazıyor.', akis: [
        ['hulya', 'uyanık mısın'],
        ['hulya', 'gri aracın sürücüsü konuşuyor. bir adres verdi. sabaha karşı giriyoruz'],
        ['hulya', 'senin motorcular olmasa aracı fırıncının önünde kaybediyorduk', 'takip_ag'],
        { secenek: [
          { t: 'Kimseye söylemem. Söz.', y: 1, cevap: [['hulya', 'biliyorum. o yüzden sana yazıyorum']] },
          { t: 'Ben de geleyim mi?', y: -1, cevap: [['hulya', 'alçıyla mı. hayır']] },
          { t: 'Bebek doğdu. Üç kilo iki yüz.', y: 0, cevap: [['hulya', 'hayırlı olsun. ben de onun için giriyorum zaten']] }] },
        ['hulya', 'bir şey daha. kaktüsü kim suladı bugün bilmiyorum. iki kişi suladıysa ölür'],
        { secenek: [
          { t: 'Sulamayın. Yarın ben bakarım.', y: 1, cevap: [['hulya', 'tamam. kurye kaktüs de taşır']] },
          { t: 'Ölmez. Dört kere öldü zaten.', y: 0, cevap: [['hulya', 'üç. dördüncüsü bu']] }] }],
      sonucMetni: { iyi: 'Hülya Komiser bir polis arabası emojisi atıyor. Sonra siliyor. Sonra yine atıyor.', orta: 'Hülya Komiser çevrimdışı. Sabaha karşı bir kapı kırılacak.', kotu: 'Hülya Komiser “iyi geceler” yazıyor. Komiserler iyi geceler yazmaz.' } },
      choices: [
        { t: 'Hülya Komiser’e cevap verdin.', to: 'g9sohbet_iyi', sonuc: 'iyi', set: 'g9_hulya_iyi', adim: 'k9_teslim.hulya' },
        { t: 'Mesajlar havada kaldı.', to: 'g9sohbet_kotu', set: 'g9_hulya_kotu' }] },

    g9sohbet_iyi: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. Koridorun ucundaki sivil polis başını kaldırıp sana bir kere bakıyor. Biliyor.']],
      next: 'i6' },

    g9sohbet_kotu: { set: 'hastane', mood: 'gece', lines: [
      [N, 'Ekran kararıyor. Doğumhanenin camının arkasında bir bebek ağlıyor, sonra bir başkası. Sıra gibi.']],
      next: 'i6' },

    i6: { set: 'hastane', mood: 'gece', on: ['anne'], lines: [
      [N, 'Cemo’nun yüzü bir an hiçbir şey göstermiyor. Sonra kırılıyor. Kasketini Volkan’ın kafasından alıp kendi göğsüne bastırıyor. “Hakan” diyor. “Hakan.” Volkan başını sallıyor. “Hakan Cemal” diyor. “İkisi de olsun.” Cemo duvara yaslanıyor. Konuşamıyor.', 'bebek_hakan'],
      [N, 'Annen elindeki termosu bırakıyor. Sana bakıyor. Sonra Volkan’a. “Osman” diyor, sesi bir fısıltı. Volkan “Osman kim?” diyor. Annen “Fırıncıydı” diyor. “Ekmeği sıcak verirdi.” Volkan “Osman” diyor. “Sıcak ekmek gibi.” Annen ağlamıyor. Hastanede ağlamaz. Ama koridordan çıkıp merdivene gidiyor. Bir dakika sonra dönüyor. Gözleri kırmızı.', 'bebek_osman'],
      [N, 'Volkan gülüyor. “Volkan olmasın” diyor. “Doğru. Bir tane yeter.” Esra’nın odasına giriyor. Beş dakika sonra çıkıyor. “Esra dedi ki adı Umut olsun” diyor. Mert duysa bayılırdı. Her dosyaya umut yazıyor.', 'bebek_volkan'],
      [N, 'Gece yarısı. Koridor sakinleşiyor. Cemo gidiyor, Volkan odaya giriyor. Annen bir sedyenin kenarına oturuyor, sen yanına. Hastanenin floresanı. Uzakta bir bebek ağlıyor. Belki o bebek.'],
      [N, 'Bir hemşire geçiyor, annene bir şey fısıldıyor, annen başını sallıyor. Hemşire sana bakıyor, alçına. “Televizyondaki sen misin?” diyor. Annen cevap veriyor, senin yerine: “O. Benim.” Hemşire gülümseyip gidiyor.'],
      [N, 'Annen başını omzuna koyuyor. İlk defa. Hep sen annenin omzuna koyardın. Şimdi annen. Yirmi yılın yorgunluğu, bir haftanın korkusu, bir isim.'],
      ['anne', 'Bu hafta sana kızmam lazımdı. Okul, yalan, kaza, televizyon, dolandırıcılar. Kızamadım. Neden biliyor musun? Baban da böyleydi. Fırının sahibi kızdığında baban hep bir çocuğun ekmeğini bedava verdiği için kızardı.'],
      [N, 'Annen saatine bakıyor. Hastanenin saati. Gece yarısı. “Bir hafta önce bu saatte sen acildeydin” diyor. “Ben de plastik sandalyede.” Bir hafta. Bir ömür kadar uzun bir hafta.'],
      [N, 'Telefonun titriyor. Gece yarısını üç geçiyor. İki mesaj. Biri Mert’ten, biri Selin’den. Aynı dakikada.'],
      [N, 'Mert: “Kaydı Hülya Komiser’e teslim ettim. Bir kopyasını sildim. Bir kopyasını tuttum. Senin sesin var içinde, en sonda. ‘Merci’ diyorsun Saadet Hanım’a. Duymadın herhalde kendini. Ben duydum.”'],
      [N, 'Selin: “Klinikte sabahlıyorum. Bir yaşlı teyze kedisini getirdi. Dedi ki bugün televizyonda bir polis haberi vardı, kurye kılığında dolandırıcılar yakalanmış. Dedi ki bir kurye kahramanmış. Ben dedim ki o kuryeyi tanıyorum. Kahve makinesini tamir eder. Teyze inanmadı.”'],
      [N, 'Annen başını kaldırmıyor omzundan. Ama gözü ekranda. “Kim” diyor. Annen bu soruyu bir haftadır soruyor. Bu sefer cevabını bekliyor.']],
      ipucu: 'Gece yarısı iki mesaj ve omzunda annenin başı. Bu gece kime cevap verirsen, yarın neyin başlayacağını da söylemiş olursun.',
      choices: [
        { t: 'Mert’e yaz: “O kopyayı silme. Bir gün birlikte dinleyelim.”', to: 'i7', set: 'gece_mert', guven: { mert: +2 } },
        { t: 'Selin’e yaz: “Kahve makinesi yarın gece ikide bozulacak. Biliyorum.”', to: 'i7', set: 'gece_selin', guven: { selin: +2 } },
        { t: 'Telefonu ters çevir. “Kimse anne. Sen.”', to: 'i7', set: 'gece_yalniz', guven: { anne: +2 } }] },

    i7: { set: 'hastane', mood: 'safak', on: ['anne'], lines: [
      [N, 'Mert’e yazıyorsun. Cevap hemen geliyor: “Silmiyorum. Söz. Ama dinlerken limon getireceğim.” Annen ekrana bakıyor. “Limoncu mu?” diyor. “Limoncu” diyorsun. Annen gülüyor. “Bağışıklık” diyor.', 'gece_mert'],
      [N, 'Selin’e yazıyorsun. Cevap bir dakika sonra: “Bilimsel olarak doğru. Gel. Ama önce uyu. Veteriner tavsiyesi.” Annen ekrana bakıyor. “Hayvan doktoru mu?” Başını sallıyorsun. “Uyu demiş” diyor annen. “Haklı.”', 'gece_selin'],
      [N, 'Telefonu ters çeviriyorsun. Annen bir şey demiyor. Ama başını omzundan kaldırmıyor. Koridorun ucundaki sivil polis gazetesini katlıyor, gidiyor. Bu gece bitti.', 'gece_yalniz'],
      [N, 'Koridorun camından doğumhanenin içi görünüyor. Bir sıra küçük yatak. Birinin üstünde mavi bir kart. Volkan’ın oğlu. Annen kalkıp cama gidiyor, bakıyor. “Burnu” diyor. “Babasına benziyor. Zavallı.” Gülüyorsunuz. Gece yarısı, bir hastanede, sessizce.'],
      [N, 'Sabah altı. Hastanenin bahçesi. Annen nöbetini bitirmiş ya da hiç başlamamış. İkiniz bankta oturuyorsunuz. Güneş Şişli’nin binalarının arasından çıkmaya çalışıyor. Simitçi geçiyor. Annen iki simit alıyor.'],
      [N, 'Telefonun titriyor. Hülya Komiser: “Esenyurt’taki daireye girdik. Üç kişi gözaltında. Dokuz telefon. Bir senaryo. Saadet Hanım’ın adı listede. Senin annenin adı da. Yanında yirmi iki yaşlı kadının adı daha. Hepsi bu ay aranacakmış. Aranmayacaklar artık. Teşekkürler. Uyu.”', '!takip_birak'],
      [N, 'Gece yazdığın “kaktüsü sulamayın” mesajına bir cevap daha: “Sulamadık. Yaşıyor.”', 'g9_hulya_iyi'],
      [N, 'Gece mesajlarına cevap vermemiştin. Hülya Komiser yine de yazmış. Komiserler cevap beklemez.', 'g9_hulya_kotu'],
      [N, 'Bir fotoğraf daha geliyor: dosyanın kapağı. Biri köşesine bir kaktüs çizmiş. Altında: “Kurye, gönüllü. Tamamlandı.”', 'k9_teslim'],
      [N, 'Telefonun titriyor. Hülya Komiser: “İşaretli kâğıdın sinyalini Esenyurt’ta yeniden yakaladık. Gece girdik. Üç kişi gözaltında. Senin annenin adı da listedeydi. Yanında yirmi iki yaşlı kadın daha. Aranmayacaklar artık. Bir hafta değil, bir gece sürdü. Şanslıyız. Uyu.”', 'takip_birak'],
      [N, 'Yirmi iki yaşlı kadın. Yirmi iki gardırop. Yirmi iki kadife kutu, belki. Yirmi iki buzdolabının kapağında bir not, belki. Hiçbiri yazılmayacak artık.'],
      [N, 'Annen mesajı okuyor. Kendi adını görüyor. Bir süre simidine bakıyor. Sonra bir parça koparıp bir güvercine atıyor. Güvercin simidi alıp gidiyor.'],
      [N, 'Telefon bir kez daha titriyor. Saadet Hanım. Büyük harflerle.'],
      [N, '“EVLADIM. CUMA AKŞAMI HERKESİ YEMEĞE ÇAĞIRIYORUM. NAZMİ’NİN LOKANTASINDA. BEN ISMARLIYORUM. BİR ŞEY AÇIKLAYACAĞIM. ANNENİ DE GETİR. LİMONCUYU DA. VETERİNERİ DE. HERKESİ.”'],
      [N, 'Sonra bir e-posta. Üniversiteden. “Kayıt yenileme son günü: Cuma, saat on yedi.” Cuma. Saat beş.'],
      [N, 'Sonra bir e-posta daha. Kapıda’dan. Burak değil. Pazarlama Müdürü imzalı. Konu: “Seni yeni yüzümüz yapmak istiyoruz.” İçinde Kapıcık’la dans ettiğin video. Ya da alçılı kolunu kaldırdığın kare. “Cuma öğlen görüşelim mi?”'],
      [N, 'Kapıcık’la dans ettiğin video bir buçuk milyon izlenmiş. Reklamcılar bunu sevmiş belli. E-postada bir slogan önerisi bile var: “Kapıda, dansla kapında.” Okuyunca gülüyorsun. Sonra gülmüyorsun.', 'kapicik_dans'],
      [N, 'Kurumsal hesabın hâlâ açık. Burak’ın sözleşmesi hâlâ geçerli. Pazarlama müdürünün e-postası Burak’ın da bilgisi dahilinde, en altta “bilgi: Burak B.” yazıyor. Şirket seni hem masada hem reklamda istiyor.', 'kamera_askiya'],
      [N, 'Alçılı kolunu kaldırdığın kare bir haber sitesinin manşetinde kalmış. Kapıda şimdi o kareyi kendi reklamında kullanmak istiyor. Bandajlı Kapıcık’ın yerine senin alçın. Bir şirket, kendisine karşı söylenen bir cümleyi satın almaya çalışıyor.', 'kamera_kol'],
      [N, 'Cemo’dan bir sesli mesaj: “Kardeşimmm. Altı lokanta on iki oldu. Bir kooperatif kuruyoruz. Gerçek. Kâğıtlı. Kurucu ortak lazım. Cuma imza. Sen var mısın?”'],
      [N, 'Santral sandalyesi minderli, demişti Tuba. Bir haftadır o sandalyedesin. Cemo’nun teklifi bir sandalyeyi bir masaya çeviriyor. Bir masayı bir şirkete. Bir şirketi bir mahalleye.', 'santral_evet'],
      [N, 'Tablo yapacağını, sonra kodunu yazacağını söylemiştin. Bir haftada tablo bitti. Kod yarım. İlk satırında bir yorum var: “Kurye çorbası, her siparişte bir.” Nazmi Usta’nın şartı.', 'santral_kod'],
      [N, 'Baharda okula döneceğine söz vermiştin annene. Kayıt yenilemenin son günü cuma. Annen bunu biliyor. E-postayı görmüş, gözünü kaçırıyor.', 'okul_don'],
      [N, 'Annen simidin son parçasını sana uzatıyor. “Cuma” diyor. “Hepsi cuma.” Güneş binaların arasından çıkıyor. Şişli parlıyor. Bir kurye motoru geçiyor bahçenin önünden. Turuncu çanta. Siparişi yolda.']],
      son: true,
      gelecek: 'Final bölümü: Son Teslimat. Cuma. Saat beşte kapanan bir kayıt, öğlende bir reklam masası, akşam bir kooperatif imzası ve Lezzet Durağı’nda Saadet Hanım’ın açıklaması. Bir sezon, bir şehir, bir son teslimat. Kapıyı kim açacak?' }
  }
};
