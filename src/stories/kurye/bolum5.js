import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 5: "Savcılıktan Gelen Kurye"
// Mekânlar: apartman (Saadet Hanım), kafe (Lezzet Durağı), sokak (perşembe yağmuru, kaza), hastane (acil servis).
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   ben_degilim / ben_merci / ben_polis           "Görevli sen misin?" (delil: altin)
//   yarin_burada / yarin_lokanta / yarin_klinik   perşembe saat üç planı (yarin_klinik: Pamuk muayeneye)
//   ikili_mert / ikili_selin / ikili_ekip         Lezzet Durağı'nda Mert ve Selin
//   plan_ag / plan_155 / plan_tek                 perşembe için plan
//   anne_liste_sor / anne_liste_birak / anne_liste_cek   annenin plazada gördüğü liste (delil: liste)
//   uzak_kabul / uzak_ret / uzak_cemo             algoritmanın Sarıyer siparişi
//   hizli_git / dur_ara / cemo_kos                yağmurda saat üç
//   ilk_saadet / ilk_anne / ilk_fistik            acilde ilk sözler
//   kapida_itiraz / kapida_sus / kapida_paylas    Kapıda'nın "geçmiş olsun"u

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev k5_uc, yan k5_yan.
//   g5sohbet (sohbet): Volkan gece yazıyor, Kurtuluş’ta “sarı bir apartman” soruyor -> g5_volkan_iz (e4 ve e7'de anılır) / g5_volkan_sal
//   g5kanit (kanıt): Nazmi Usta’ya elindekini göster -> g5_usta_ikna (Nazmi’nin “çorba müşterisi” komiser; e2'de anılır) / g5_usta_suphe
//   g5mutfak: Tuba “Ankara”nın burcunu soruyor, Nazmi Usta kepçeyle cevap veriyor (karşılıklı, tepkili). e5 süreli karar (varsayılan dur_ara).
//   e3'te annen 4. bölümün sabah yazışmasını (g4_anne_goz / g4_anne_birak) anar.
export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Saadet Hanım bankadan dört yüz bin lira çekti. Zarfın kenarı yırtıktı.', 'delil_zarf'],
    ['Bankanın güvenliğine haber verdin. Saadet Hanım sana dönmeden yürüdü.', 'banka_155'],
    ['İskelede Cemo sözcü aradı. Kırk kask sana döndü.'],
    ['Gizli numara aradı: “Yarın saat üçte görevlimiz gelecek. Şifre Ankara.”'],
    ['Görevli kurye kılığında gelecekmiş. Saadet Hanım senin turuncu çantana baktı.']],
  gorevler: [
    { id: 'k5_uc', ad: 'Saat üçe yetiş', alt: 'Perşembe saat üçte biri Saadet Hanım’ın kapısını çalacak ve “Ankara” diyecek.',
      adimlar: [{ id: 'ankara', ad: 'Saadet Hanım’a kim olduğunu göster' }, { id: 'usta', ad: 'Nazmi Usta’yı ikna et' }, { id: 'volkan', ad: 'Volkan’ın izini sür' }, { id: 'cemo', ad: 'Cemo’yu sokağa gönder' }], gerek: 3,
      odul: { set: 'k5_uc', guven: { saadet: +1 }, not: 'Saadet Hanım gardırobun anahtarını bir yere sakladı. Nereye, yalnızca Pamuk biliyor.' } },
    { id: 'k5_yan', ad: 'İki masa, bir mutfak', yan: true, alt: 'Mert ve Selin aynı anda Lezzet Durağı’nda.',
      adimlar: [{ id: 'ekip', ad: 'İkisini aynı masaya oturt' }],
      odul: { not: 'Mert ile Selin’in telefonlarında artık aynı grup var: “Perşembe 15.00”.' } }],
  nodes: {
    g5soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Dördüncü katın zili üç kere çalıyor. Kısa, kısa, uzun.'],
      [N, 'Kapının önünde kırmızı ceketli biri. Islak. Elinde paket yok, gözünde bir adres.'],
      [N, 'İçeride bir kedi kapıya doğru yürüyor. Bir kadın kedinin önüne geçiyor. Kapıyı açmıyor. Henüz.'],
      [N, 'O kapıya yetişmeye çalışacaksın. Ama önce bir kadın masaya bir zarf ve bir kutu itecek. Çarşamba.']],
      next: 'e0' },

    e0: { set: 'apartman', bolum: 'Bölüm 5 · Savcılıktan Gelen Kurye', on: ['saadet'], lines: [
      [N, 'Saadet Hanım mutfak masasından kalkıyor. Kadife kutuyu alıyor. Zarfın yanına koyuyor. İkisini birlikte sana doğru itiyor.'],
      ['saadet', 'Sen misin? Savcı Bey’in görevlisi? O yüzden mi hep buradaydın? O yüzden mi telefonumu okudun, bankaya geldin, defterime baktın?'],
      [N, 'Sesi titremiyor. Bu daha korkunç. Bir öğretmen bir öğrenciden cevap istiyor. Cevabın ne olursa olsun, not verecek.'],
      [N, 'Zarfı eve kadar sen taşımıştın. Saadet Hanım o yirmi dakikada senin kolunda yürüdü. Şimdi o yirmi dakikayı başka bir gözle düşünüyor. Görüyorsun.', 'banka_tasi'],
      [N, 'Bankanın önünde fotoğraf çekmiştin. Saadet Hanım görmüştü. Şimdi o fotoğrafı hatırlıyor. Bir görevli tutanak için fotoğraf çeker, değil mi?', 'banka_izle'],
      [N, 'Bankada güvenliğe söylemiştin. Saadet Hanım bunu affetmedi. Ama şimdi o kızgınlığın altında başka bir şey var: belki de o gün beni test ediyordun, diye düşünüyor.', 'banka_155'],
      ['saadet', 'Ankara.'],
      [N, 'Tek kelime. Şifre. Saadet Hanım şifreyi söyledi ve bekliyor. Kutunun üstünde eli. Zarfın üstünde Pamuk’un tüyleri.'],
      [N, 'Kadife kutunun kapağı aralık. İçinde yirmi dokuz bilezik. Bin dokuz yüz seksen yedi. Seksen sekiz. Rauf’un dizisi. Dört yüz bin lira. Bir ömür.'],
      [N, 'Mutfağın penceresinden aşağıda Fıstık görünüyor. Yanından bir başka kurye geçiyor, yeşil çantalı. Saadet Hanım da pencereye bakıyor. Sonra sana. Sonra tekrar pencereye. Bu şehirde kurye çok. Görevli kaç tane?'],
      [N, 'Buzdolabının kapağındaki not hâlâ orada. Mıknatısın altında. Şifre: Ankara. Saadet Hanım notu kaldırmamış. Bir öğretmen notlarını kaldırmaz, sınav bitene kadar.'],
      [N, 'Sen bir kuryesin. Saadet Hanım şu an sana hayatını teslim etmeye hazır. Çünkü telefondaki ses ona “kurye kılığında” dedi ve sen kurye kılığındasın.'],
      [N, 'Bu bir sınav. Ama sorular onun değil. Senin.']],
      ipucu: 'Bir şifreye verilen cevap bazen bir şifredir. Saadet Hanım bir kelime söyledi; ona hangi kelimeyle döndüğün, yarın kapıyı kime açacağını belirleyebilir.',
      choices: [
        { t: '“Ben değilim Saadet Hanım. Yarın gelecek olan da savcılıktan değil.”', to: 'e0b', set: 'ben_degilim', delil: 'altin', guven: { saadet: +1 }, adim: 'k5_uc.ankara' },
        { t: 'Cebinden “Merci” zarflarını çıkar. Masaya koy. “Ben buyum.”', to: 'e0b', set: 'ben_merci', delil: 'altin', guven: { saadet: +2 }, adim: 'k5_uc.ankara' },
        { t: 'Telefonunu çıkar, yüz elli beşi tuşla. “Şimdi gerçek polis gelsin.”', to: 'e0b', set: 'ben_polis', delil: 'altin', guven: { saadet: -1, anne: +1 } }] },

    e0b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım sana uzun uzun bakıyor. “Değilsin” diyor. “Biliyordum. Ama emin olmak istedim.” Sonra oturuyor. Bir anda yaşlanıyor. Sanki seksen iki basamağı şimdi çıkmış gibi.', 'ben_degilim'],
      [N, 'Lastikle toplanmış yirmi üç zarf. Her birinin üstünde “Merci.” Bir tanesinde “À demain.” Saadet Hanım zarfları tek tek açıyor, bakıyor. Bazılarının içinde hâlâ beş lira var. Harcamamışsın.', 'ben_merci'],
      ['saadet', 'Bunları sakladın mı? Neden? Beş lira. Neden harcamadın?', 'ben_merci'],
      [N, 'Cevabın yok. Sadece omuz silkiyorsun. Saadet Hanım ağlıyor. Sessiz. Gözlüğünü çıkarmadan. Kırk yıl sınıfta hiç ağlamamış bir öğretmenin ağlaması. Sonra gülüyor. İkisi birden.', 'ben_merci'],
      [N, 'Polis hattı açılıyor. “Yüz elli beş, buyurun.” Saadet Hanım telefonuna atılıyor ama bu sefer elini çekiyor. Dinliyor. Polis memuru adres soruyor, sen veriyorsun. “Ekip yönlendireceğiz” diyor memur. “Ama mağdur şikâyetçi olmalı.”', 'ben_polis'],
      [N, 'Yarım saat sonra iki polis geliyor. Saadet Hanım onlara kapıyı açıyor, eşikte konuşuyor. “Bir yanlış anlaşılma” diyor. “Benim kimseye param yok.” Polisler sana bakıyor. Gidiyorlar. Bir kâğıda numaralarını bırakıyorlar.', 'ben_polis'],
      ['saadet', 'Savcı Bey dedi ki polisin içinde de varlar. O iki polis gerçek miydi? Nereden bileyim? Sen bilir misin? Kimse bilmez.', 'ben_polis'],
      [N, 'Saadet Hanım zarfı ve kutuyu yatak odasına götürüyor. Gardırobun en üst rafına. Çarşafların arasına. Sonra dönüp mutfak kapısına yaslanıyor.'],
      ['saadet', 'Peki. Ya sen haklıysan? Ya Savcı Bey haklıysa? Biri yalan söylüyor. Ben yetmiş dokuz yaşındayım, yalanı yüzünden bilirdim. Telefonda yüz yok, evladım. Telefonda sadece ses var.'],
      [N, 'Pamuk mutfak masasına atlayıp senin kaskının içine kıvrılıyor. Saadet Hanım bunu görüyor. Bir şey söylemiyor. Ama yüzündeki bir çizgi yumuşuyor.'],
      ['saadet', 'Yarın saat üç. Ne yapayım? Söyle. Bir kere. Ben de düşüneyim.'],
      [N, 'Yarın saat üçte biri o kapıyı çalacak ve “Ankara” diyecek. O saatte Saadet Hanım’ın nerede olacağı belki her şeyi değiştirir.']],
      ipucu: 'Bir kapıyı korumanın en iyi yolu bazen kapının önünde durmaktır, bazen kapının arkasında kimseyi bırakmamaktır.',
      choices: [
        { t: '“Yarın üçte ben buradayım. Kapıyı ben açarım.”', to: 'e0c', set: 'yarin_burada', guven: { saadet: +1 } },
        { t: '“Yarın öğlen Nazmi Usta’nın lokantasına gelin. Yemek bizden. Üçe kadar.”', to: 'e0c', set: 'yarin_lokanta', guven: { saadet: +1 } },
        { t: '“Pamuk’un tırnakları uzamış. Yarın üçte veterinere götürelim.”', to: 'e0c', set: 'yarin_klinik', guven: { saadet: +1, selin: +1 } }] },

    e0c: { set: 'sokak', on: [], lines: [
      [N, 'Saadet Hanım’dan çıkıp Fıstık’a biniyorsun. Lezzet Durağı’na giderken Kapıda iki sipariş yolluyor. Reddetmiyorsun. Kabul oranı. Burak. Liste. Kafanda bir çark dönüyor.'],
      [N, 'İlk sipariş Pangaltı. Kapıyı genç bir kadın açıyor, telefonu elinde, kamerası sana dönük. “Merhaba! Canlı yayındayız!” diyor. “Kurye arkadaşımız bize paketimizi getirdi! Bir selam verir misin?”'],
      [N, 'Selam veriyorsun. Kadın paketi açıyor, kameraya bir ruj gösteriyor, sonra sana dönüyor. “Bir dans eder misin? Takipçilerim bayılır. Beş yıldız veririm!” Beş yıldız karşılığında dans. Kapıda Akademisi bunu öğretmemişti.'],
      [N, 'Kafanı sallayıp merdivenden iniyorsun. Arkandan kadın kameraya anlatıyor: “Kurye arkadaşımız biraz utangaç! Ama çok tatlı!” Dört yıldız. Yorum: “Dans etmedi ama tatlıydı.”'],
      [N, 'İkinci sipariş Feriköy. Bir adam kapıyı açıyor, omzunda yeşil bir papağan. Papağan sana bakıp bağırıyor: “Kurye geldi! Kurye geldi! Bahşiş yok!”'],
      [N, 'Adam utanıyor. “Ben öğretmedim” diyor. “Eski sahibinden kalma.” Sonra cüzdanından yirmi lira çıkarıyor, papağanın gagasının önünde sallayarak sana veriyor. Papağan susuyor. Kuş, para gördü mü susuyor.'],
      [N, 'Bu şehirde her kapının arkasında başka bir hikâye var. Bir dans isteyen, bir bahşiş vermeyen papağan, bir de bilezik sayan bir öğretmen. Kapıda bunların hepsini aynı yıldızla ölçüyor.']],
      next: 'g5sohbet' },

    e1: { set: 'kafe', on: ['tuba', 'mert', 'selin'], lines: [
      [N, 'Saadet Hanım “Olur” diyor. Bu kadar. Kırk yıl öğretmenlik yapmış birinin “olur”u bir sözleşmedir.'],
      [N, 'Akşamüstü beş. Lezzet Durağı. Arka kapıdan giriyorsun ve Tuba seni kapının önünde, bir garson tepsisi kalkan gibi, durduruyor.'],
      ['tuba', 'Boğa. Dur. İçeride iki kişi var. İkisi de seni sordu. İkisi de birbirini bilmiyor. Venüs bugün ikizlerde. Bu ne demek biliyor musun? Kaos demek.'],
      [N, 'Mutfak kapısının camından salona bakıyorsun. Pencere kenarındaki masada Mert, önünde bir file limon. Kapının yanındaki masada Selin, kucağında katlanmış bir ceket. Senin ceketin.'],
      [N, 'Dün “yarın dörtte stüdyo” demişti Mert. Gitmedin. Banka, Saadet Hanım, zarf. Mert stüdyodan çıkıp limonlarıyla buraya gelmiş.', 'yagmur_mert'],
      [N, 'Selin ceketini getirmiş. “Belki vermem” demişti. Getirmiş. Yıkanmış, katlanmış, üstünde hâlâ birkaç kedi tüyü.', 'selin_ceket'],
      [N, 'Selin’in çantasından küçük bir kafa çıkıyor. Bir yavru kedi. Yağmur. Ya da Kapıcık. Selin onu klinikte bırakamamış.', 'yagmur_selin'],
      [N, 'Mert seni görüyor ve kocaman bir gülüşle el sallıyor. Selin seni görüyor ve kaşını kaldırıyor. Sonra Mert’in el salladığı yöne bakıyor. Sonra Mert’e. Sonra sana.'],
      ['mert', 'Stüdyoya gelmedin, ben de dedim limonu ayağına getireyim. Nazmi Usta’nın çorbası için. Bir de, şey, merhaba.'],
      ['selin', 'Ceketini getirdim. Ödünç verilen ceketler iade edilir. Bu bir veteriner kuralı. Ben de kurallara uyarım.'],
      [N, 'Mert Selin’e bakıyor. Selin Mert’e bakıyor. İkisi aynı anda “Siz?” diyor. Tuba mutfak kapısının arkasında bir patlamış mısır yer gibi lahmacun yiyor.'],
      ['tuba', 'Dayı gel bak. Dizi başladı.'],
      ['nazmi', 'Kız, işine bak. Müşterilere karışma.'],
      [N, 'Nazmi Usta bunu söyleyip kendisi de mutfak kapısının camına yaslanıyor. Hamza bulaşığı bırakmış. Bütün mutfak seni izliyor. Kurye çorbası soğuyor.'],
      [N, 'Bir an kaçmayı düşünüyorsun. Arka kapıdan, Fıstık’a, Sarıyer’e, Ankara’ya. Ama ayağındaki Tuba’nın ay yıldızlı çorapları hâlâ ıslak ve Nazmi Usta mutfak kapısının önünde kollarını kavuşturmuş duruyor. Kaçış yolu kapalı.'],
      [N, 'Mert limonlardan birini eline alıp sallıyor, sanki bir zil. Selin ceketi kucağında düzeltiyor, sanki bir kedi. İkisi de bekliyor. Biri gülümseyerek, biri kaşını kaldırarak.'],
      [N, 'Ve kafanın içinde tek bir şey: yarın saat üç.']],
      ipucu: 'İki masa, bir mutfak dolusu seyirci ve yarın saat üç. Kime oturacağın bir şey söyler; ikisine birden yardım istemek de başka bir şey.',
      choices: [
        { t: 'Mert’in masasına otur. Limonlara bak. “Stüdyo için özür.”', to: 'e1b', set: 'ikili_mert', guven: { mert: +1, selin: -1 } },
        { t: 'Selin’in masasına otur. Ceketi al. “Kedi tüyü kalsın.”', to: 'e1b', set: 'ikili_selin', guven: { selin: +1, mert: -1 } },
        { t: 'İki sandalye çek, ikisini aynı masaya oturt. “Yardımınıza ihtiyacım var.”', to: 'e1b', set: 'ikili_ekip', adim: 'k5_yan.ekip', guven: { saadet: +1 } }] },

    e1b: { set: 'kafe', on: ['mert', 'selin', 'tuba'], lines: [
      [N, 'Mert’in karşısına oturuyorsun. Mert limonları tek tek masaya diziyor, yedi tane. “Yedi kat” diyor. Gülüyorsun. Selin kalkıyor, ceketi sandalyenin arkasına asıyor, çıkıyor. Kapıda bir an duruyor. Dönmüyor.', 'ikili_mert'],
      [N, 'Mert biraz sonra fısıldıyor: “Kimdi o?” Veteriner diyorsun. Mert “Ha” diyor. Sonra limonlardan birini sana uzatıyor. “Sana” diyor. “Asit iyidir. Ruh için.”', 'ikili_mert'],
      [N, 'Selin’in karşısına oturuyorsun. Ceketi alıyorsun. Kedi tüyleri parmaklarına yapışıyor. Selin gülüyor. Mert pencere kenarında limonları poşete geri koyuyor, Nazmi Usta’ya bırakıyor, sessizce çıkıyor.', 'ikili_selin'],
      [N, 'Selin kapıya bakıyor. “Ses mühendisi mi?” diyor. “Kulaklıklı tipler hep ses mühendisi.” Sonra çantadaki yavruya bakıyor. “Biz de veterineriz. Kulaklığa ihtiyacımız yok. Biz kalbi dinleriz.”', 'ikili_selin'],
      [N, 'Mert’in masasından sandalye alıp Selin’in masasına çekiyorsun. İkisi de sana bakıyor. Sonra anlatıyorsun. Saadet Hanım. Savcı. Zarf. Şifre. Yarın saat üç.', 'ikili_ekip'],
      [N, 'Mert hemen telefonunu çıkarıyor. “Ses kaydı” diyor. “Bir dahaki aramada konuşmayı kaydedebilirsek polis için kanıt olur. Ben kayıt yaparım. Hem de temiz kayıt.”', 'ikili_ekip'],
      [N, 'Selin kollarını kavuşturuyor. “Klinikte yaşlı müşterilerimiz var. Bu dolandırıcılar onları da arıyor. Bir tanesi geçen ay kedisinin ameliyat parası diye para gönderdi birine.” Kısa bir sessizlik. “Ben de varım.”', 'ikili_ekip'],
      [N, 'Mert ve Selin birbirine bakıyor. Bir saniye. Mert elini uzatıyor. “Mert.” Selin sıkıyor. “Selin. Gece nöbeti.” Mert gülüyor. “Ben de gece nöbetçiyim. Sesler için.” Tuba mutfakta tepsiyi düşürüyor.', 'ikili_ekip'],
      [N, 'Tuba tepsiyi yerden alırken bağırıyor: “Ben söyledim! Venüs ikizlerde!” Kimse ne demek istediğini anlamıyor. Tuba da anlamıyor. Ama haklı çıkmış gibi hissediyor.']],
      next: 'g5kanit' },

    e2: { set: 'kafe', on: ['nazmi', 'cemo'], lines: [
      [N, 'Akşam yedi. Lokanta kapanınca Nazmi Usta mutfağın ortasına bir masa çekiyor. Cemo geliyor. Kasket kafasında, yanında lokantanın eski motorunun anahtarı.'],
      ['nazmi', 'Bir de benim bir müşterim var. Çorbasını hep aynı saatte içer, hep limonsuz. Dolandırıcılık masasında. Yarın ona da söyleyeceğim.', 'g5_usta_ikna'],
      [N, 'Nazmi Usta masaya otururken sana değil, Cemo’ya bakıyor. Az önce gösterdiğin şey ikisini de ikna etmedi.', 'g5_usta_suphe'],
      [N, 'Cemo iki gündür Nazmi Usta’nın telefon siparişlerini taşıyor. Bugün on dokuz sipariş. On dokuz yaşlı müşteri. Hepsinin kapısında beş dakika durmuş. Hepsine adını söylemiş.', 'koop_evet'],
      [N, 'Cemo iki gündür Nazmi Usta’nın telefon siparişlerini taşıyor. Sen “uygulamasız dönmez” demiştin. Döndü. Bugün on dokuz sipariş. Cemo bunu sana söylerken bir kaşını kaldırıyor.', 'koop_suphe'],
      [N, 'Cemo iki gündür lokantanın siparişlerini taşıyor. Tuba bir kâğıda kristal küre çizip motorun kutusuna yapıştırmış. Cemo sökmemiş. “Şans getiriyor” diyor.', 'koop_tuba'],
      [N, 'Anlatıyorsun. Saadet Hanım. Şifre. Yarın saat üç. Nazmi Usta kepçesini bırakmış, Cemo kasketini çıkarmış.'],
      ['nazmi', 'Hoca otuz yıldır benim müşterim. Otuz yıl önce Rauf Bey’le gelirlerdi. Kuru fasulye yerlerdi, ikisi bir tabak. Rauf Bey derdi ki “İki kişiye bir tabak yeter, sevgi bölünmez.” Ben o tabağı hâlâ ayrı tutarım.'],
      ['cemo', 'Kardeşim, kurye kılığında geliyorlarsa kuryeleri tanırız. Bu şehirde kim hangi çantayla gezer, kim nerede çay içer, biliriz. Bir kurye ağı kuralım. O sokağın her köşesine bir motor.'],
      [N, 'Cemo cebinden katlanmış bir kâğıt çıkarıyor. Kurtuluş’un elle çizilmiş bir haritası. Sokaklar, köşeler, bir benzinlik, bir fırın, bir cami. Saadet Hanım’ın apartmanı bir yıldızla işaretli.'],
      ['cemo', 'Altı yıl bu sokaklarda. Ezbere çizdim. Her köşede bir çay ocağı, her çay ocağında bir tanıdık. Fırıncı Rıza, kapıcı Hasan, çiçekçi Zehra Abla. Hepsi kurye görür, hepsi kurye bilir.'],
      ['cemo', 'Kimse bize bakmaz demişler ya? İşte bu yüzden. Kimse bize bakmaz. Ama biz her şeye bakarız.'],
      [N, 'Cemo grupta sözcü olmanı istemişti. Sen kabul etmiştin. Şimdi bu sözcünün ilk işi bir yaşlı kadının kapısını korumak mı olacak, bir uygulamayla kavga etmek mi?', 'sozcu_evet'],
      [N, 'Cemo grupta sözcü olmanı istemişti. Hayır demiştin. Cemo bunu hiç anmıyor. Ama planı anlatırken sana değil, Nazmi Usta’ya bakıyor.', 'sozcu_hayir'],
      ['nazmi', 'Polise de söylemek lazım. Ben polise güvenirim. Mahallenin karakolu ahbabımızdır.'],
      ['cemo', 'Usta, polis mağdur şikâyet etmeden bir şey yapamaz. Hoca şikâyet etmiyor. Kendi parası. Kendi kapısı.'],
      [N, 'Hamza bulaşıkhaneden çıkıp masanın kenarına bir tabak baklava koyuyor. Kimse sipariş etmedi. Hamza konuşmaz, ama bu mutfakta her toplantıya bir tatlıyla katılır. Bugün baklava. Demek ki toplantı ciddi.'],
      [N, 'Tuba telefonunda bir şey arıyor. Sonra ekranı herkese gösteriyor. Bir haber: “Kendini savcı olarak tanıtan çete çökertildi. Paraları kurye kılığındaki üyeler topluyormuş.” Haberin tarihi geçen ay. Başka bir çete. Aynı oyun.'],
      ['tuba', 'Bakın. Kurye kılığında. Hepimizi zan altında bırakıyorlar. Ben kurye değilim ama kızdım.'],
      [N, 'Masada üç fikir var. Bir kurye ağı. Bir telefon. Bir de senin, sadece senin, kapının önünde durman.']],
      ipucu: 'Yarın saat üçte kaç kişi o sokakta olursa o kadar göz olur. Ama her göz bir de ağız demektir.',
      choices: [
        { t: '“Kurye ağı. Cemo abi, beş motor yeter. Köşelerde durun.”', to: 'e3', set: 'plan_ag', guven: { cemo: +1 }, adim: 'k5_uc.cemo' },
        { t: '“Polise ben gideceğim. Yarın sabah. Dilekçeyle.”', to: 'e3', set: 'plan_155', guven: { anne: +1 } },
        { t: '“Kimse gelmesin. Hoca korkar. Ben tek başıma hallederim.”', to: 'e3', set: 'plan_tek', guven: { saadet: +1, cemo: -1 } }] },

    // Mini oyun (sohbet): Lezzet Durağı’na giderken Volkan yazıyor.
    g5sohbet: { set: 'sokak', lines: [
      [N, 'Kırmızı ışıkta telefon gidonda titriyor. Volkan. Volkan hiç yazmaz, sesli mesaj atar. Bugün yazıyor.']],
      ipucu: 'Volkan bir şey soruyor ama bir şey de söylüyor. Ne sorduğunu değil, neyi sormadığını dinle.',
      oyun: { tur: 'sohbet', kim: 'volkan', soru: 'Volkan yazıyor. Cevap ver.', akis: [
        ['volkan', 'kanka kurtuluşu iyi bilirsin sen'],
        ['volkan', 'sarı bi apartman var mı oralarda. dört katlı. önünde kedi maması kabı olan'],
        { secenek: [
          { t: 'Çok var. Hangi sokak?', y: 1, cevap: [['volkan', 'bilmiyom daha. adres son anda gelir. hep son anda']] },
          { t: 'Ne paketi bu Volkan?', y: 0, cevap: [['volkan', 'sorma dediler. sormuyom. para iyi']] },
          { t: 'Bırak o işi.', y: -1, cevap: [['volkan', 'esranın sezaryeni var kanka. bırakamam'], ['volkan', 'sen de bırakamazdın']] }] },
        ['volkan', 'neyse. yarın öğlen benzinlikte çay içelim mi'],
        ['volkan', 'ultrason çıktısını göstercem. kafası var artık. benim kafam'],
        { secenek: [
          { t: 'Yarın üçte nerdesin, bana yaz.', y: 1, sonuc: 'iz', cevap: [['volkan', 'neden üç'], ['volkan', 'tamam yazarım. belki']] },
          { t: 'Kendine dikkat et.', y: 0, sonuc: 'sal', cevap: [['volkan', 'ederim. kask bende. biberonlu çıkartma da bende']] }] }],
        sonucMetni: { iz: 'Volkan “görüldü” bırakıyor. Üç dakika sonra bir biberon emojisi atıyor. Üç sorusuna cevap yok.', sal: 'Volkan bir kalp atıyor. Volkan kalp atmaz.' } },
      choices: [
        { t: 'Volkan’a yarın üçte nerede olacağını sordun.', to: 'e1', sonuc: 'iz', set: 'g5_volkan_iz', adim: 'k5_uc.volkan' },
        { t: 'Volkan’a dikkat etmesini söyledin.', to: 'e1', sonuc: 'sal', set: 'g5_volkan_sal' },
        { t: 'Işık yeşile döndü. Cevap yazamadın.', to: 'e1' }] },

    // Mini oyun (kanıt): akşam, Cemo gelmeden; Nazmi Usta elindekini görmek istiyor.
    g5kanit: { set: 'kafe', on: ['nazmi'], lines: [
      [N, 'Akşam altı buçuk. Müşteriler gitti. Nazmi Usta önlüğünü çıkarıp bir sandalyenin arkasına asıyor. Usta önlüğünü çıkarınca iş ciddidir.'],
      ['nazmi', 'Otur. Cemo gelmeden bana göster. Laf değil, kâğıt. Otuz yıl bu kapıdan dolandırıcı da girdi, ben hepsine çorba verdim.']],
      ipucu: 'Usta laf sevmez, tarih sever. Bir saat, bir şifre, bir görevli. Eski bir mesaj herkese gelir.',
      oyun: { tur: 'kanit', kim: 'nazmi', soru: 'Nazmi Usta’ya ne gösteriyorsun?',
        esyalar: [
          { id: 'not', delil: 'dolap_notu', sonuc: 'dogru', tepki: 'Nazmi Usta notu iki kere okuyor. “Perşembe saat üç. Görevli.” Gözlüğünü çıkarıyor. “Bu bir sipariş fişi” diyor. “İnsan siparişi.”' },
          { id: 'altin', delil: 'altin', sonuc: 'dogru', tepki: 'Ankara. Nazmi Usta’nın yüzü kararıyor. “Kadın sana bileziklerini uzattı ha” diyor. “Rauf Hoca’nın bileziklerini.”' },
          { id: 'zarf', delil: 'zarf', sonuc: 'dogru', tepki: 'Dört yüz bin. Nazmi Usta ıslık çalmıyor, ıslığı yutuyor. “Bu lokantanın on yıllık cirosu” diyor.' },
          { id: 'sms', delil: 'sms', sonuc: 'yanlis', tepki: 'Nazmi Usta mesajı okuyor, omuz silkiyor. “Bu bana da geldi. Bana her hafta e-Devlet askıya alınıyor. Hâlâ buradayım.”' },
          { id: 'kure', ad: 'Tuba’nın kristal küresi', t: 'Tezgâhın üstünde duruyor. Tuba’ya göre yarını biliyor.', sonuc: 'komik', tepki: 'Nazmi Usta küreye bakıyor, sonra sana. “Bunu Tuba’ya gösterirsin” diyor. “Bana kâğıt göster.”' }],
        sonucMetni: { dogru: 'Nazmi Usta kepçeyi eline alıyor. Kepçe tezgâha vurulmuyor. Bu, ustanın en ciddi hâli.', yanlis: 'Nazmi Usta başını sallıyor ama ikna olmuş bir sallama değil bu. Çorba sallaması.', komik: 'Tuba mutfaktan bağırıyor: “Küre her şeyi biliyor dayı!” Nazmi Usta bağırmıyor. Bu daha kötü.' } },
      choices: [
        { t: 'Nazmi Usta’yı ikna ettin.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_usta_ikna', adim: 'k5_uc.usta' },
        { t: 'Nazmi Usta’ya kristal küreyi gösterdin.', to: 'g5kanit_kotu', sonuc: 'komik', set: 'g5_usta_suphe' },
        { t: 'Nazmi Usta’yı ikna edemedin.', to: 'g5kanit_kotu', set: 'g5_usta_suphe' }] },

    g5kanit_iyi: { set: 'kafe', on: ['nazmi'], lines: [
      ['nazmi', 'Tamam. Yarın üçe kadar bu lokantadan çorba değil, göz çıkar. Hamza bile.'],
      [N, 'Nazmi Usta telefonunu çıkarıyor, rehberde uzun uzun bir isim arıyor. Bulamıyor. “Ben onu ‘Limonsuz’ diye kaydetmişim” diyor.']],
      next: 'g5mutfak' },

    g5kanit_kotu: { set: 'kafe', on: ['nazmi'], lines: [
      ['nazmi', 'Evladım, ben sana inanıyorum. Ama ben inanınca kimse bir şey yapmıyor. Kâğıt inandırır.'],
      [N, 'Nazmi Usta önlüğünü sandalyenin arkasından alıp yeniden bağlıyor. İş ciddi değilmiş gibi. Sana öyle geliyor.']],
      next: 'g5mutfak' },

    // Tuba ile Nazmi Usta: "Ankara"nın burcu. Karşılıklı, tepkili.
    g5mutfak: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Mutfak kapısı açılıyor. Tuba elinde kristal küreyle, ayağında ay yıldızlı çoraplarla içeri giriyor. Kapının arkasından dinlediği belli.'],
      ['tuba', 'Ankara bir şifreyse Ankara’nın burcu önemli. Ankara oğlak. Oğlak inatçıdır. Yarın biri inat edecek.'],
      ['nazmi', 'Kız, Ankara bir şehir. Şehrin burcu olmaz.'],
      ['tuba', 'Her şeyin burcu olur dayı. Senin kepçenin bile. Kepçe koç. Hep vurmaya hazır.'],
      [N, 'Nazmi Usta kepçeyi yavaşça tezgâhın üstüne bırakıyor. Vurmamak için.'],
      ['nazmi', 'Bak. Yarın saat üçte bir kadın kapısını açacak ya da açmayacak. Burç değil bu, bu kader bile değil. Bu ahlak.'],
      ['tuba', 'Tamam. Ahlakın burcu ne?'],
      ['nazmi', 'Terazi. Yazdım ben de. Sen bana bunu üç yıl önce söylemiştin.'],
      [N, 'Tuba bir an susuyor. Sonra küreyi tezgâhın arkasındaki rafa, kavanozların yanına koyuyor. İlk defa küresinden ayrılıyor.'],
      ['tuba', 'Yarın ne olursa olsun ben de bir yerde olacağım. Küresiz. Gözlerim var benim de.']],
      tepki: [
        { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme Boğa, sen de toprak burcusun, ağırsın.' }, { t: '(kepçeye bak)', y: 0 }, { t: 'Tuba, yeter.', y: -1, cevap: 'Yetmez. Ankara oğlak.' }] },
        { satir: 7, secenekler: [{ t: 'Usta haklı.', y: 0, ifade: 'gulumse', cevap: 'Haklıyım. Ama çorbayı yine o pişiriyor, ben değil.' }, { t: '(gülümse)', y: 0 }, { t: 'Terazi mi?', y: 0, ifade: 'saskin', cevap: 'Terazi. Otuz yıldır un tartıyorum.' }] }],
      next: 'e2' },

    e3: { tel: { ad: 'Annen', tur: 'dm' }, set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Cemo sesli bir mesaj atıyor gruba. Beş kişi hemen “varım” diyor. Kimse sebebini sormuyor. “Bir teyzenin kapısı” demesi yetiyor.', 'plan_ag'],
      [N, 'Nazmi Usta bir kâğıda karakolun numarasını yazıyor. Bir de komiserin adını. “Benim ahbabım” diyor. “Söyle, Nazmi’nin kuryesiyim de.”', 'plan_155'],
      [N, 'Cemo omzunu silkiyor. “Sen bilirsin kardeşim” diyor. Ama motor anahtarını cebine koyarken sana bakmıyor. Nazmi Usta kepçeyi bir kere vuruyor.', 'plan_tek'],
      [N, 'Gece on bir. Fıstık’la eve dönerken telefonun titriyor. Annen. Plaza temizliğinin ikinci gecesi.'],
      ['anne', 'Uyudun mu? Uyuma. Sana bir şey göstereceğim. Kızma. Ben kimsenin evrakına bakmam. Ama çöpe atılmıştı.'],
      ['anne', 'Sen dedin ya, gözünü açık tut diye. Açtım. Çöpte buldum.', 'g4_anne_goz'],
      ['anne', 'Gözünü kapat dedin. Kapattım. Ama çöp açık kalmış.', 'g4_anne_birak'],
      [N, 'Bir fotoğraf geliyor. Bir kâğıt, buruşturulmuş, sonra düzeltilmiş. Kâğıtta bir tablo. Başlık: “Topluluk Katılımı Yüksek Kuryeler. Devre Dışı Bırakma Önceliği.”'],
      [N, 'Fotoğrafı büyütüyorsun. Parmakların titriyor, ekranı iki kez yanlış yere dokunuyorsun. Tablonun sütunları: isim, katılım puanı, grup üyeliği, iskele katılımı. İskele katılımı. Salı gecesinin iskelesi. Kimin orada olduğunu biliyorlar.'],
      [N, 'Listede on iki isim. Birincisi Cemal D. Yanında bir tarih: dün. Üstü çizilmiş. Yapıldı. Ali’nin adı dördüncü sırada. Sekizinci sırada senin adın.', 'iskele_konus'],
      [N, 'Listede on iki isim. Birincisi Cemal D. Yanında bir tarih: dün. Üstü çizilmiş. Yapıldı. Ali’nin adı dördüncü sırada. On birinci sırada senin adın, yanında bir soru işareti.', '!iskele_konus'],
      [N, 'Ama en altta el yazısıyla bir not daha: “Kaptan adayı: {ad}. Listeden çıkar. Cumaya kadar bekle.” Burak’ın el yazısı. Kırmızı kalem. Adının üstünde bir ok, listeden dışarıyı gösteriyor.', 'iskele_burak'],
      ['anne', 'Bu senin adın, değil mi? Ben senin adını bilirim. Ben koydum o adı. Bu ne listesi? Seni kovacaklar mı?'],
      [N, 'Fotoğrafın köşesinde bir bardak görünüyor. Kâğıt bardak. Üstünde kalemle yazılmış bir isim: “Burk.” Annen Burak’ın çöpünü karıştırmış. Annen bunu bilmeden yapmış. Ya da bilerek.'],
      [N, 'Fıstık’ı bir kaldırıma çekip duruyorsun. Kurtuluş Caddesi gece yarısı sakin. Bir fırının ışığı yanık, ilk ekmekler çıkıyor. Fırıncı sana el sallıyor. Kurye görmüş, kurye bilir.'],
      [N, 'Annen bunu yazarken uzun süre “yazıyor” yazısı ekranda kalıyor. Sonra kısa bir mesaj geliyor.'],
      ['anne', 'Ben bir şey demiyorum. Sadece soruyorum. Annenim.'],
      [N, 'Annen sana kayıt dondurmayı sormadı, şimdi bir listeyi soruyor. Bu evde sorular her zaman en beklenmedik yerden geliyor. Bir çöp kutusundan bile.', 'anne_dogru']],
      ipucu: 'Annen bir çöp kutusunda senin adını buldu. Ona ne kadarını anlatırsan, o da o plazada o kadar gözünü açar ya da kapatır.',
      choices: [
        { t: 'Ara. Her şeyi anlat. Kapıda’yı, Cemo’yu, Burak’ı.', to: 'e4', set: 'anne_liste_sor', delil: 'liste', guven: { anne: +2 } },
        { t: 'Yaz: “Anne, o kâğıda bir daha dokunma. Senin işin gider.”', to: 'e4', set: 'anne_liste_birak', delil: 'liste', guven: { anne: -1 } },
        { t: 'Yaz: “Anne, yarın gece başka kâğıt varsa fotoğrafla. Çok dikkatli.”', to: 'e4', set: 'anne_liste_cek', delil: 'liste', guven: { anne: +1, cemo: +1 } }] },

    e4: { set: 'sokak', on: ['volkan'], lines: [
      [N, 'Annenle bir saat konuşuyorsun. Sen anlatıyorsun, annen dinliyor. Bir ara “Ah” diyor, bir ara “Vah,” bir ara hiçbir şey demiyor. Sonunda “Benim oğlum, benim kızım” diye başlayan bir cümle kuruyor, bitirmiyor. Bitirmesine gerek yok.', 'anne_liste_sor'],
      [N, 'Annen cevap yazmıyor. Mesaj okunuyor, iki mavi tik. Sonra annen çevrimdışı. Sabaha kadar. Sen de uyumuyorsun.', 'anne_liste_birak'],
      [N, 'Annen “Tamam” yazıyor. Sonra bir ekleme: “Ben yirmi yıldır hastanede çalışıyorum. Müdürlerin çöpü her şeyi anlatır.” Annenin bir dedektif tarafı olduğunu yirmi iki yıldır bilmiyormuşsun.', 'anne_liste_cek'],
      [N, 'Perşembe. Sabah on bir. Gökyüzü yine kurşun rengi. Bugün saat üç. Telefonunda Saadet Hanım’dan bir mesaj: “GÜNAYDIN. HAZIRIM. PAMUK DA.”'],
      [N, 'Kahvaltıda annen yok. Plazadan sabah altıda dönmüş, uyuyor. Buzdolabında bir not: “Kaskını tak. Aklını da. Bugün ikisini birden.” Altında bir kalp. Annen kalp çizmez. Hiç çizmedi.'],
      [N, 'Pencereden bakıyorsun. Gökyüzü ağır, bulutlar Haliç’in üstünde birikiyor. Hava durumu öğleden sonra sağanak diyor. Kapıda şimdiden bir bildirim yollamış: “Yağmur bonusu hazır! Bugün de kazandır!”'],
      [N, 'Benzinliğin arkasında bir çay. Volkan geliyor. Kırmızı ceket. Yüzü solgun. Bir eli sürekli cebinde, telefonun üstünde.'],
      ['volkan', 'Bugün iş yok bana. Uygulamada yani. Kapattım. Başka bir iş var. Öğleden sonra. Sonra bir ay Esra’nın yanından ayrılmayacağım. Sezaryen haftaya.'],
      [N, 'Dün gece ona sormuştun: yarın üçte neredesin. Cevap vermemişti. Şimdi de vermiyor. Ceketinin fermuarıyla oynuyor.', 'g5_volkan_iz'],
      [N, 'Öğleden sonra. Kafanda bir saat çalışmaya başlıyor. Volkan çayını içmiyor. Telefonuna bakıyor. Bakıyor. Bakıyor.'],
      [N, 'Volkan cebinden bir fotoğraf çıkarıyor. Siyah beyaz, bulanık bir ultrason. “Bak” diyor. “Burnu. Burnu bana benziyor. Doktor öyle diyor.” Burnun nerede olduğunu göremiyorsun. Ama başını sallıyorsun.'],
      ['volkan', 'Motoruma da yapıştırdım bak. Esra aldı. Biberon. Çamurluğa. Herkes gülüyor. Gülsünler. Ben baba oluyorum.'],
      [N, 'Volkan’ın siyah, arkası sepetli motorunun çamurluğunda mavi bir biberon çıkartması. Yeni. Kenarları daha kalkmamış. Volkan ona bakarken yüzü yumuşuyor, sonra telefon titriyor, yüzü yeniden sertleşiyor.'],
      ['volkan', 'Sen dua et benim için. Bugünkü iş iyi geçsin. Sonra Cemo’ya da söyle, ben grubuna dönerim belki. Bir ay sonra. Belki.'],
      [N, 'Volkan çayını yarım bırakıp kalkıyor. Motorun çalıştırırken sana bir an bakıyor. Bir şey söyleyecek gibi. Söylemiyor. Gaz. Kırmızı ceket Ergenekon’a karışıyor.'],
      [N, 'Telefonuna bir bildirim geliyor. Kapıda. Sipariş. Ama Kurtuluş’tan değil. Sarıyer. Yirmi iki kilometre. Teslim süresi kırk dakika. Bir saat gidiş, bir saat dönüş.'],
      [N, 'Altında kırmızı bir uyarı: “Kabul oranınız yüzde seksen birin altına düşerse hesabınız inceleme sürecine alınacaktır.” Yüzde seksen bir. Bu siparişi reddedersen yüzde yetmiş dokuz.'],
      [N, 'Uygulama bugün seni Sarıyer’e mi yolluyor? Bugün? Algoritma bir şey biliyor mu, yoksa sadece bir algoritma mı?'],
      [N, 'Saat on bir beş. Sarıyer’e gidip dönersen saat bir buçukta Kurtuluş’tasın. Yetişirsin. Trafik izin verirse. Yağmur izin verirse.']],
      ipucu: 'Bir algoritmanın sana verdiği yol ile senin gitmek istediğin yol bugün çakışıyor. Reddetmek bir rakamı düşürür, kabul etmek bir saati.',
      choices: [
        { t: 'Kabul et. Sarıyer’e git, hızlı dön.', to: 'e5', set: 'uzak_kabul', guven: { puan: +1 } },
        { t: 'Reddet. Yüzde yetmiş dokuz olsun. Kurtuluş’a git.', to: 'e5', set: 'uzak_ret', guven: { puan: -2, saadet: +1 } },
        { t: 'Kabul et ama Cemo’yu ara: “Abi, saat üçe kadar sen o sokaktasın.”', to: 'e5', set: 'uzak_cemo', guven: { cemo: +1, puan: +1 }, adim: 'k5_uc.cemo' }] },

    e5: { set: 'sokak', mood: 'yagmur', on: [], lines: [
      [N, 'Sarıyer. Bir yalının arka kapısı. Bir paket organik kinoa. Kapıyı açan kadın paketi alıp “Neden bu kadar uzun sürdü” diyor. Kırk dakika. Tam kırk dakika. Bir yıldız.', 'uzak_kabul'],
      [N, 'Reddediyorsun. Ekranda kırmızı bir kutu: “Hesabınız inceleme sürecine alınmıştır.” Kapıcık bir büyüteçle bakıyor. Uygulamayı kapatıyorsun. Bugün Kapıda’nın değil, Kurtuluş’un kuryesisin.', 'uzak_ret'],
      [N, 'Cemo telefonu ilk çalışta açıyor. “Tamam kardeşim” diyor. “Lokantanın motoruyla köşedeyim. Kristal küreli motorla. Kimse anlamaz.”', 'uzak_cemo'],
      [N, 'Saat iki kırk. Yağmur yeniden başlıyor. Önce birkaç damla, sonra kova kova. Ergenekon Caddesi bir nehir. Fıstık’ın tekerlekleri suyu iki yana yarıyor.'],
      [N, 'Sarıyer’den dönüş bir saat on dakika sürdü. Trafik. Yağmur. Bir kaza. Bir de taksi. Hep bir taksi.', 'uzak_kabul'],
      [N, 'Kurtuluş’a on dakika var. Telefon gidonda çalıyor. Saadet Hanım. Açıyorsun, hoparlöre veriyorsun. Kaskın içinde sesi titrek, yağmurun arasından.'],
      ['saadet', 'Evladım. Kapı çalıyor. Erken geldi. Saat üç değil, iki kırk. Zil iki kere değil, bir kere çaldı. Kurye kılığında. Kapının deliğinden bakıyorum. Kırmızı bir ceket.'],
      [N, 'Kırmızı bir ceket. Kalbin bir vuruş atlıyor. Bu şehirde binlerce kırmızı ceket var. Ama sen bir tanesini tanıyorsun.'],
      [N, 'Pamuk’u veterinere götürecektiniz. Saadet Hanım hâlâ evde. Kedi kutusunu hazırlamış, ayakkabılarını giymiş, ama kapı çalınca donmuş.', 'yarin_klinik'],
      [N, 'Saadet Hanım lokantaya gelecekti. Gelmedi. Yağmur yüzünden mi, korkudan mı, bilmiyorsun. Hâlâ evde.', 'yarin_lokanta'],
      [N, 'Kapıyı ben açarım demiştin. Kapının önünde olacaktın. Değilsin. On dakika uzaktasın.', 'yarin_burada'],
      ['saadet', 'Ne yapayım? Açayım mı? Ankara mı diyeyim? Ses çıkarmıyor. Bekliyor. Kapıyı bir daha çaldı.'],
      [N, 'Önünde bir kırmızı ışık. Sağında boş bir kaldırım. Elinde telefon. Bir de gidonda, ıslak, kayan bir dünya.']],
      sure: 8,
      ipucu: 'On dakika bazen bir ömür kadar uzundur. Bu yağmurda neyi önce yapacağın, nereye ilk varacağını belirler. Ama hiçbir yol kuru değil.',
      choices: [
        { t: '“Açmayın! Geliyorum!” Kırmızıda geç. Kaldırımdan kestir.', to: 'e5b', set: 'hizli_git', guven: { saadet: +1 } },
        { t: 'Kenara çek. Yüz elli beşi ara, adresi ver. Sonra Saadet Hanım’a dön.', to: 'e5b', set: 'dur_ara', guven: { anne: +1 }, varsayilan: true },
        { t: 'Cemo’yu ara: “Abi, kırmızı ceket kapıda. Dördüncü kat. Koş.”', to: 'e5b', set: 'cemo_kos', guven: { cemo: +1 } }] },

    e5b: { set: 'sokak', mood: 'yagmur', on: [], lines: [
      [N, '“Açmayın” diye bağırıyorsun kaskın içinde. Gaza basıyorsun. Kırmızı ışık. Bir dolmuş frene basıyor, sen geçiyorsun. Kaldırıma çıkıyorsun. Bir teyze şemsiyesiyle geri çekiliyor.', 'hizli_git'],
      [N, 'Kenara çekiyorsun. Yüz elli beş. “Kurtuluş’ta bir yaşlı kadın dolandırılıyor, dolandırıcı şu an kapıda.” Adresi veriyorsun. Memur “Ekip yönlendiriyorum” diyor. Sonra yeniden yola çıkıyorsun.', 'dur_ara'],
      [N, 'Cemo açıyor. “Görüyorum” diyor. “Sokağın başındayım. Kırmızı ceketli biri apartmana girdi. Koşuyorum.” Hat kapanıyor. Sen gaza basıyorsun.', 'cemo_kos'],
      [N, 'Telefon hâlâ gidonda. Saadet Hanım’ın nefesi geliyor. Sonra Pamuk’un miyavlaması. Sonra kapının zili, bir kere daha. Saadet Hanım fısıldıyor: “Açmıyorum. Açmıyorum. Sen gel.”'],
      [N, 'Kurtuluş’a iki sokak var. Ergenekon’un sonu. Sağda park etmiş bir sıra araba. Su birikintileri. Yağmur camına yapışıyor, sileceği olmayan bir cam.'],
      [N, 'Park etmiş bir siyah cipin kapısı açılıyor. Aniden. Sürücü aynaya bakmadan. Kapı tam önünde. Bir metre.'],
      [N, 'Frene basıyorsun. Ön tekerlek suyun üstünde kayıyor. Fıstık yan yatıyor. Dünya döndü mü, sen mi döndün, bilmiyorsun.'],
      [N, 'Asfalt. Soğuk. Islak. Kaskın camı çatlıyor. Sol bileğinde bir şey kırılıyor. Sesini duyuyorsun. Mert duysa kaydederdi. Bu sesin adı ne olurdu?'],
      [N, 'Fıstık iki metre ötede, motor hâlâ çalışıyor, arka tekerlek boşlukta dönüyor. Benzin kokusu. Yağmur. Biri bağırıyor.'],
      [N, 'Telefonun yerde, ekranı yukarıda, hâlâ açık. Saadet Hanım’ın sesi çok uzaktan geliyor: “Evladım? Evladım? Ne oldu? Kapıya bir daha vurdu.”'],
      [N, 'Cipin sürücüsü yanında diz çökmüş. Takım elbiseli, elinde telefon. “Görmedim” diyor. “Görmedim, yemin ederim görmedim.” Bu şehirde kimse kuryeleri görmez. Dolandırıcılar haklı. Ama bu sefer bunun bedelini sen ödüyorsun.'],
      [N, 'Bir kadın şemsiyesini senin üstüne tutuyor. Yağmur kesiliyor. Sadece senin için, bir metrekare. Kadının yüzünü göremiyorsun. Sadece şemsiyenin çiçekli kumaşını.'],
      [N, 'Sonra her şey bir ambulans sireni oluyor. Sonra bir yüz, şapkalı, sana bakıyor. Sonra karanlık.']],
      next: 'e6' },

    e6: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Floresan ışığı. Bir perde. Bir monitörün bip sesi. Sol kolun bir şeyin içinde, ağır. Ağzında demir tadı.'],
      [N, 'Şişli’deki devlet hastanesinin acil servisi. Burası annenin hastanesi. Annen bu hafta gündüz vardiyasında, öğleden sonra. Plazadan sabah dönüp üç saat uyuyup gelmiş.'],
      [N, 'Perde açılıyor. Önlüğün üstünde hastanenin kimlik kartı. Elinde bir sedye çarşafı. Annen. Sana bakıyor. Elindeki çarşaf yere düşüyor.'],
      [N, 'Annenin arkasında acil servisin bütün gürültüsü: bir bebek ağlıyor, bir teyze “Oğlum nerede” diye soruyor, bir görevli sedyeyi itiyor ve sedyenin tekerleği gıcırdıyor. Tekerlekli bir şey. Tuba haklıymış.'],
      [N, 'Annen hiçbir şey söylemiyor. Bir hasta bakıcı nasıl bakarsa öyle bakıyor: kola, alçıya, dizdeki bandaja, kaskın çatlağına, sonra yüzüne. En son yüzüne.'],
      ['anne', 'Bilek. Çatlak. Dizinde altı dikiş. Kafanda bir şey yok. Kask. Kaskını takmışsın. Aklını takmamışsın ama kaskını takmışsın.'],
      [N, 'Annenin sesi titriyor ama elleri titremiyor. Yirmi yıl acilde çalışan elleri. Çarşafı yerden alıyor, katlıyor, bir kenara koyuyor.'],
      [N, 'Dün gece telefonda her şeyi anlatmıştın. Annen şimdi bunun ne demek olduğunu biliyor. Kapıda, liste, Saadet Hanım. Kazanın neden bu kadar acele olduğunu biliyor.', 'anne_liste_sor'],
      [N, 'Dün gece annene “o kâğıda dokunma” yazmıştın. Annen şimdi sana sadece bakıyor. Seni hiç tanımamış gibi. Belki gerçekten tanımıyor. Belki sen de kendini tanımıyorsun.', 'anne_liste_birak'],
      [N, 'Annen kayıt dondurmayı biliyor. Dört ayı biliyor. Şimdi bir de bunu öğreniyor. Çatlak bir bilek, altı dikiş. Bu da listeye eklendi.', 'anne_dogru'],
      [N, 'Annen kayıt dondurmayı bilmiyor. Ama şimdi motorunu biliyor, kaskını biliyor, Kapıda yağmurluğunu biliyor. Önündeki yalanların hepsi şu sedyenin üstünde yatıyor.', '!anne_dogru'],
      [N, 'Bir doktor perdeyi aralıyor. Genç, yorgun, gözlüklü. Röntgeni ışığa tutuyor. “Distal radius çatlağı” diyor, sonra annene bakıyor, “Gülten Abla’nın çocuğu mu bu?” Annen başını sallıyor. Doktor sesini yumuşatıyor. “Altı hafta alçı. Motor yok.”'],
      [N, 'Altı hafta. Motor yok. Altı hafta, kırk iki gün, Kapıda’da kaç teslimat eder? Kafan hesap yapmaya başlıyor, sonra duruyor. Ağrı hesap yaptırmıyor.'],
      [N, 'Doktor gidiyor. Annen perdeyi kapatıyor. Sedyenin kenarına oturuyor. Bir eli alçının üstünde, alçıyı okşuyor sanki, alçı bir kediymiş gibi.'],
      [N, 'Yan perdede biri inliyor. Bir doktor seslendiriyor: “Hemşire!” Annen “Hasta bakıcı” diye mırıldanıyor, kalkmıyor. Bugün ilk defa çağrıya gitmiyor.'],
      [N, 'Ağzını açıyorsun. İlk kelimen ne olacak?']],
      ipucu: 'Bir sedyenin üstünde söylenen ilk cümle uzun süre hatırlanır. Annen bunu bilir; yirmi yıldır bu ilk cümleleri dinliyor.',
      choices: [
        { t: '“Saadet Hanım. Anne, Saadet Hanım’ı biri arasın.”', to: 'e7', set: 'ilk_saadet', guven: { saadet: +1, anne: -1 } },
        { t: '“Özür dilerim anne.”', to: 'e7', set: 'ilk_anne', guven: { anne: +2 } },
        { t: '“Fıstık nasıl?”', to: 'e7', set: 'ilk_fistik', guven: { anne: +1 } }] },

    e7: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'hastane', on: ['anne'], lines: [
      [N, 'Annen bir an duruyor. Sonra telefonunu çıkarıyor. “Numarasını söyle” diyor. Söylüyorsun. Annen arıyor. Açılmıyor. Bir daha arıyor. Açılmıyor. Annen telefonu tutmaya devam ediyor.', 'ilk_saadet'],
      [N, 'Annen başını iki yana sallıyor. Sonra eğilip alnını alnına dayıyor. Bir saniye. İki. “Dilersin” diyor. “Hepsini dilersin. Sonra. Şimdi iyileş.”', 'ilk_anne'],
      [N, 'Annen gülmekle ağlamak arasında bir ses çıkarıyor. “Fıstık” diyor. “Fıstık çekicide. Ön çatal eğrilmiş. Ayna kırık. Sen ondan beter misin daha iyi misin, karar veremedim.”', 'ilk_fistik'],
      [N, 'Annen sedyenin başını biraz kaldırıyor. Yastığı düzeltiyor. Bunu bin kere, bin hasta için yaptı. Bu sefer elleri bir saniye fazla kalıyor. Yastığın kenarını düzeltiyor, düzeltiyor, bir daha düzeltiyor.'],
      [N, 'Telefonun annende. Ekranı çatlak, ama çalışıyor. Annen sana uzatıyor. Ekranda bildirimler birikmiş.'],
      [N, 'Kapıda’dan: “Geçmiş olsun şampiyon! Teslimatın iptal edildi. Müşteri iptal ücreti hesabına yansıtılmıştır. Çabuk iyileş!” Altında Kapıcık, bir bandajla. Ali’ye attıkları resmin aynısı.'],
      [N, 'Müşteri iptal ücreti. Kaza yaptın. Uygulama sana ceza kesti. Bandajlı bir paket resmiyle.'],
      [N, 'Mert’ten: “Neredesin? Saadet Hanım’ın sokağından ambulans geçti dediler. Sen misin? Lütfen sen olma.”', 'ikili_mert'],
      [N, 'Selin’den: “Hangi hastane? Söyle. Geliyorum. Bu bir veteriner sorusu değil.”', 'ikili_selin'],
      [N, 'Mert’ten: “Ambulans mı? Selin’le beraber geliyoruz. Hangi hastane?” Altında Selin’den, aynı grupta: “Geliyoruz. Kımıldama.” İkisi aynı anda yazmış.', 'ikili_ekip'],
      [N, 'Cemo’dan bir sesli mesaj. Açıyorsun. Arkada motor sesi, yağmur, bir siren. Cemo bağırıyor: “Kardeşim! Hangi hastane? Annenin hastanesi mi? Geliyorum! Kımıldama!” Mesaj on iki saniye. On iki saniyenin dokuzu “kardeşim.”'],
      [N, 'Nazmi Usta’dan tek bir mesaj. Usta mesaj yazmayı bilmez. Tuba yazmış belli, ama Ustanın ağzından: “Çorba yolda. Sen dur. Çorba bekler, sen bekle.” Usta sonunda kendi sözünü değiştirmiş.'],
      [N, 'Burak’tan: “Kaza haberini aldım. Çok üzüldüm. Bağımsız iş ortaklarımızın kazaları için şirketimizin bir sorumluluğu olmadığını hatırlatırım. Kaptan teklifim yarına kadar geçerli. Geçmiş olsun.”'],
      [N, 'Ve en altta, bilmediğin bir numaradan, iki dakika önce gelmiş bir mesaj. Büyük harflerle. Saadet Hanım’ın numarası değil. Ama yazı stili aynı. Bigudili komşu teyze.'],
      [N, '“HOCANIN KAPISINA SAAT İKİ KIRKTA KIRMIZI CEKETLİ BİR KURYE GELDİ. ÜÇ KERE ÇALDI. HOCA AÇMADI. ADAM GİTTİ. AMA YARIN YİNE GELECEKMİŞ. HOCA AĞLIYOR. SEN NEREDESİN.”'],
      [N, 'Kurtuluş. Sarı bir apartman, dört kat. Volkan’ın dün geceki sorusu. Kırmızı ceket. Bir şey yerine oturuyor ve oturduğu yer acıtıyor.', 'g5_volkan_iz']],
      ipucu: 'Kapıda sana bir bandaj resmi yolladı. Ona cevap vermenin de, vermemenin de bir bedeli var; bu bedel başkalarının ekranına da düşebilir.',
      choices: [
        { t: 'Kapıda’ya itiraz yaz: “Kaza yaptım. Ceza mı kesiyorsunuz?”', to: 'e8', set: 'kapida_itiraz', guven: { puan: -1 } },
        { t: 'Hiçbir şey yazma. Telefonu ters çevir.', to: 'e8', set: 'kapida_sus', guven: { anne: +1 } },
        { t: 'Bildirimin ekran görüntüsünü al. Gruba at: “Kapıcık bandaj yolladı.”', to: 'e8', set: 'kapida_paylas', guven: { cemo: +2, puan: -1 } }] },

    e8: { set: 'hastane', mood: 'gece', on: ['anne'], lines: [
      [N, 'İtiraz formu açılıyor. Yüz kırk karakter. “Kaza yaptım, kolum kırık, ceza mı kesiyorsunuz?” Gönder. Otomatik cevap bir saniyede geliyor: “İtirazınız alınmıştır. Geçmiş olsun!” Kapıcık bandajını sallıyor.', 'kapida_itiraz'],
      [N, 'Telefonu ters çeviriyorsun. Annen telefonu alıp çantasına koyuyor. “Bugün yoksun” diyor. “Kimseye. Bana bile.” Sonra sana bir bardak su veriyor, pipetle.', 'kapida_sus'],
      [N, 'Ekran görüntüsünü gruba atıyorsun. İki dakikada kırk kişi görüyor. Bir saatte başka gruplara geçiyor. Gece yarısı bir haber sitesinin kurye muhabiri seni arıyor. Ali yazıyor: “Bu benimkinin aynısı!”', 'kapida_paylas'],
      [N, 'Gece. Acil servisin koridorunda bir sedye, sedyenin üstünde sen. Annen yanındaki plastik sandalyede, başı duvara yaslı, uyuyor. Nöbeti bitmiş. Gitmemiş.'],
      [N, 'Koridorun ucundaki otomatik kapı açılıyor. İçeri yağmur kokusu giriyor. Bir de birileri.'],
      [N, 'Cemo. Kasketi ıslak. Elinde bir poşet. İçinde Nazmi Usta’nın çorbası, bir termosta. Arkasında Tuba, elinde bir kristal küre. Gerçek bir kristal küre. Hediyelikçiden almış.'],
      ['cemo', 'Kardeşim. Hocanın komşu teyzesi Nazmi Usta’yı aradı. Kırmızı ceketli bir kurye. Motorunu tarif etti. Siyah, arkası sepetli, çamurluğunda bir çıkartma. Bir biberon çıkartması.'],
      ['cemo', 'Ben de oradaydım. Ambulansa bindirirken seni gördüm. Kırmızı ceketli biri apartmandan çıktı. Koştum. Yetişemedim. Motoruna binip gitti.', 'cemo_kos'],
      ['cemo', 'Ben sokağın başındaydım. Yağmurda yüzünü göremedim. Ama motoru gördüm. Biberonu gördüm.', 'plan_ag'],
      [N, 'Cemo bunu söyleyip susuyor. Sonra başını iki yana sallıyor. Kasketini çıkarıyor. Bu şehirde çamurluğuna biberon yapıştıran tek bir kurye tanıyor. Bir şey biliyor. Ya da bilmek istemediği bir şeyi bilmekten korkuyor.'],
      [N, 'Cemo motoru tanıyor. Sen de bir kırmızı ceket tanıyorsun. İkiniz aynı ismi düşünüyorsunuz. Ama ikiniz de söylemiyorsunuz. Acil servisin koridorunda, bir yaşlı kadının dört yüz bin lirası, bir bebeğin sezaryeni ve bir arkadaşlık aynı anda duruyor.'],
      [N, 'Annen uyanıyor. Cemo’yu görüyor. Cemo kasketini çıkarıp önünde eğiliyor, Adana usulü, sanki bir hanımefendinin elini öpecekmiş gibi. “Teyzem” diyor. “Ben Cemo. Bunun abisiyim. Sokakta.” Annen Cemo’ya uzun uzun bakıyor. Sonra başını sallıyor. “Biliyorum” diyor. “Anlattı.”', 'anne_liste_sor'],
      [N, 'Annen uyanıyor. Cemo’yu görüyor. Cemo kasketini çıkarıp “Teyzem, ben Cemo, bunun abisiyim, sokakta” diyor. Annen bir süre bakıyor. “Hoş geldin evladım” diyor. “Otur. Ayakta durma. Sokakta yeterince duruyorsunuz.”', '!anne_liste_sor'],
      [N, 'Tuba kristal küreyi komodinin üstüne koyuyor. “Boğa” diyor. “Tekerlekli bir şey dedim. Dedim mi? Dedim.” Sonra ağlamaya başlıyor. Tuba’yı hiç ağlarken görmemiştin.']],
      son: true,
      gelecek: 'Gelecek bölüm: Bağımsız İş Ortağı. Alçılı bir kol, çekicideki bir motor ve “şirketimizin sorumluluğu yoktur” diyen bir e-posta. SGK’nın kuyruğunda bir numara, annenin gözlerinde dört ayın hesabı. Ve yarın, aynı kapıya, aynı kırmızı ceket.' }
  }
};
