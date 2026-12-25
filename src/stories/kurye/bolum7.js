import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 7: "Kırmızı Ceket"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümlerden okunan: k6_volkan_polis / k6_volkan_icerde, k5_ankara_soyle / k5_ankara_oyna, k2_savci_*,
//   k6_fon_imza / k6_fon_ret, k4_sozcu_*.
// Büyük kararlar:
//   k7_santral_evet / k7_santral_hayir                      Mahalle Kuryesi'nin santrali
//   k7_aksam_mert / k7_aksam_selin / k7_aksam_yalniz        pazartesi akşamı kiminle
// Mini oyunlar: g7kanit Hülya Komiser'e ne gösteriyorsun (kanıt) · g7sira cuma akşamının planı (sıra).

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Burak’ın fonunu imzaladın: kaza senin dikkatsizliğinmiş. Beş bin lira aldın.', 'k6_fon_imza'],
    ['Burak’ın fonunu reddettin. Fıstık sanayide bekliyor.', 'k6_fon_ret'],
    ['Gece merdivende Volkan’ı buldun ve onu karakola götürdün.', 'k6_volkan_polis'],
    ['Gece merdivende Volkan’ı buldun. Kanalda kalıp sana haber verecek.', 'k6_volkan_icerde'],
    ['Annenin çöpte bulduğu listede “Devre dışı bırakma önceliği” yazıyordu.'],
    ['Savcı Saadet Hanım’ı aradı: operasyon bir hafta ertelendi.']],
  gorevler: [
    { id: 'k7_halka', ad: 'Zincirin halkası', alt: 'Bir savcı sesi, bir kanal, bir gri araba. Zinciri polise götürecek kadar topla.',
      adimlar: [{ id: 'volkan', ad: 'Volkan’ın kanalını gör' }, { id: 'hulya', ad: 'Hülya Komiser’i ikna et' }, { id: 'plan', ad: 'Cuma akşamını planla' }], gerek: 2,
      odul: { not: 'Zincirin iki ucu artık elinde.' } }],
  nodes: {
    g7soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Bir masanın köşesinde küçük bir kaktüs. Saksısının üstüne biri “Fazla sulama” yazmış.'],
      [N, 'Masanın arkasındaki kadın üç parmağını kaldırıyor. “Bana üç şey lazım. Bir mağdur, bir kurye, bir kayıt.”'],
      [N, 'Dördüncü parmağı da kaldırıyor. “Bir de şans.”']],
      next: 'g0' },

    g0: { set: 'ev', bolum: 'Bölüm 7 · Kırmızı Ceket', on: ['volkan'], lines: [
      [N, 'Cumartesi öğlen Volkan sizin eve geliyor. İlk kez. Annenin uzattığı terlikleri giyip salonun ortasında ayakta kalıyor.'],
      [N, 'Volkan dün gece ifade vermiş. Telefonunu karakolda bırakmış, eşinin telefonundan yazıyor. Kanalın ekran görüntülerini Hülya Komiser ona geri göndermiş, sana da gösteriyor.', 'k6_volkan_polis'],
      [N, 'Volkan kanala hâlâ bağlı. Telefonunu sehpaya koyup kanalı açıyor; mesajları birlikte, en baştan okuyorsunuz.', 'k6_volkan_icerde'],
      [N, 'Kanalın adı “VIP Özel Teslimat.” On iki kurye var, kuralları sabit: paketi açma, soru sorma, polis yok, kimseye anlatma, ödeme sonra.'],
      [N, 'Her kurbana bir şehir şifresi verilmiş. Bomonti İzmir, Bozkurt Caddesi Sivas, Saadet Hanım Ankara. Paketler Feriköy Mezarlığı’nın yanındaki gri bir arabaya veriliyor.'],
      ['volkan', 'Ben bunların üçünü taşıdım. Bomonti’deki amcanın zarfını. Kadıköy’de bir teyzenin kutusunu. Bir de… bilmiyorum, hatırlamıyorum.'],
      ['volkan', 'Esra bilmiyor. Bebek bir ay sonra geliyor. Ben ona ne diyeceğim?']],
      delil: 'telegram', adim: 'k7_halka.volkan',
      ipucu: 'Volkan bir şey sormuyor aslında. Biri ona ne yapacağını söylesin istiyor.',
      choices: [
        { t: '“Esra’ya bu akşam söyle abi. Benden duymasın, senden duysun.”', to: 'g0b', set: 'volkan_esra', guven: { cemo: +1 } },
        { t: '“Önce bu işi bitirelim. Sonra Esra’ya beraber anlatırız.”', to: 'g0b', set: 'volkan_sonra' },
        { t: '“Cemo abiye anlat. Senin ilk kaskını o almıştı.”', to: 'g0b', set: 'volkan_cemo', guven: { cemo: +1 } }] },

    g0b: { set: 'ev', on: ['volkan', 'anne'], lines: [
      [N, 'Volkan başını sallıyor. “Bu akşam” diyor. Sonra telefonunu cebine koyup bir süre halıya bakıyor.', 'volkan_esra'],
      ['volkan', 'Tamam. Ama sen de yanımda ol o zaman.', 'volkan_sonra'],
      [N, 'Volkan gülümsüyor, ilk defa. “Sarı bir kasktı” diyor. “Üstünde acemi yazıyordu. Hâlâ dolapta duruyor.”', 'volkan_cemo'],
      [N, 'Annen mutfaktan iki bardak çayla geliyor. Volkan bardağı iki eliyle alıp “Sağ ol teyze” diyor, sesi bir çocuğun sesi gibi incelmiş.'],
      [N, 'Kanalın son mesajlarından birinde gözün takılıyor: “Kurtuluş işi ertelendi. Yeni eleman alınıyor. Yeni tarih yakında.”']],
      next: 'g0c' },

    g0c: { set: 'sokak', on: ['cemo', 'volkan'], lines: [
      [N, 'Akşamüstü benzinliğin arkasında Cemo, Volkan’ı bekliyor. Volkan geliyor, motorunu kapatıyor ama inmiyor. İkisi bir süre birbirine bakıyor; çay ocağındaki adam demliği bırakıyor.'],
      [N, 'Cemo motorunun arka kutusundan sarı, çizik bir kask çıkarıyor. Üstünde silik harflerle “ACEMİ” yazıyor. Altı yıl önce Volkan’a aldığı kask; Volkan yeni kask alınca Cemo’ya geri vermiş.'],
      ['cemo', 'Bunu sakladım. Neden sakladım bilmiyordum. Şimdi biliyorum.'],
      ['volkan', 'Abi ben… Ben bilmiyordum. Yemin ederim bilmiyordum.'],
      [N, 'Cemo kaskı Volkan’ın kucağına bırakıyor. Volkan kaska bakıyor, sonra sana.']],
      ipucu: 'İki eski arkadaşın arasında duruyorsun. Konuşursan bir şey değişir, susarsan başka bir şey.',
      choices: [
        { t: '“Abi, bilmediğini ben de biliyorum. Ama artık biliyor.”', to: 'g0d', set: 'kask_savun', guven: { cemo: +1 } },
        { t: '“Siz konuşun.” Biraz uzaklaş.', to: 'g0d', set: 'kask_uzak' },
        { t: 'Volkan’a: “Tak şunu abi. Bir de bu kaskla gülümse.”', to: 'g0d', set: 'kask_tak' }] },

    g0d: { set: 'sokak', on: ['cemo', 'volkan'], lines: [
      [N, 'Cemo başını sallıyor. “Biliyorum” diyor. “Bilmemek suç değil. Öğrendikten sonra susmak suç.”', 'kask_savun'],
      [N, 'Çay ocağının arkasına geçiyorsun. Sesleri duyamıyorsun, yalnızca Volkan’ın omuzlarının sarsıldığını, Cemo’nun bir eliyle onun ensesini tuttuğunu görüyorsun.', 'kask_uzak'],
      [N, 'Volkan sarı kaskı başına geçiriyor. Kask ona artık küçük, kulakları dışarıda kalıyor. Cemo kahkahayı basıyor, sonra Volkan da.', 'kask_tak'],
      [N, 'Akşam Volkan eve dönerken sarı kaskı yanına alıyor. “Oğlum büyüyünce bunu takar” diyor.']],
      next: 'g0x' },

    g0x: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece on bir. Telefonunda bilmediğin bir numara: Esra, Volkan’ın eşi. Numaranı Volkan’ın rehberindeki “Kurye kardeşim” kaydından bulmuş.'],
      [N, 'Volkan bu akşam her şeyi anlatmış. Esra’nın sesi fazla sakin: “Paralar benim hesabıma yatıyormuş. Bugün bankadan aradılar, hesaba gelen paraları sordular. Ben de suçlu muyum?”', 'volkan_esra'],
      [N, 'Esra’nın sesi kısık: “Telegram’dan gelen paralar benim hesabıma yatıyordu. Bugün bankadan aradılar, o paraları sordular. Volkan bir şey saklıyor. Sen biliyor musun?”', '!volkan_esra'],
      [N, 'Arkada bir televizyon açık, bir de bulaşık makinesinin sesi. Esra cevabını bekliyor.']],
      ipucu: 'Esra’nın bu gece öğrendiği şey bebeğin doğacağı evi değiştirecek. Kimden öğreneceği de.',
      choices: [
        { t: '“Pazartesi Hülya Komiser’e beraber gidelim abla. Hesap senin, sen anlatırsın.”', to: 'g1', set: 'esra_hulya' },
        { t: '“Volkan’a sor abla. Benden duyma, ondan duy.”', to: 'g1', set: 'esra_volkan', if: '!volkan_esra' },
        { t: '“Bilmiyorum abla. Bir yanlışlık olmuştur.”', to: 'g1', set: 'esra_yalan' }] },

    g1: { set: 'apartman', on: ['saadet', 'cengiz?k2_savci_cengiz'], lines: [
      [N, 'Pazar sabahı Saadet Hanım’ın salonu. Çay masasında Cengiz oturuyor; kırklarında, kravatlı, Ankara’da bir bakanlıkta şube müdürü. Halasının elini tutuyor.', 'k2_savci_cengiz'],
      ['cengiz', 'Halam bana her şeyi anlattı. Kusura bakma, ilk aradığında abartıyor sandım.', 'k2_savci_cengiz'],
      [N, 'Saadet Hanım bugün eski hâline dönmüş: saçları sıkı bir topuz, dudağında ruj. “Bu adamlar beni kandırmaya çalıştı” diyor. “Şimdi ben onları kandıracağım.”', 'k5_ankara_soyle'],
      [N, 'Saadet Hanım seni kapıda karşılamıyor. Salonda oturmuş, önünde Nazmi Usta’nın kasasından getirdiği çanta duruyor. Usta bu sabah ona her şeyi anlatmış.', 'k5_ankara_oyna'],
      ['saadet', 'Ankara dedim sana. Sen de Ankara dedin. Beni de mi kandırdın yavrum?', 'k5_ankara_oyna'],
      [N, 'Polisi çağırdığın günden beri Saadet Hanım’la aranızda bir soğukluk var. Bugün o soğukluk biraz kırılmış; fincanını sana kendi doldurup uzatıyor.', 'k2_savci_polis'],
      ['saadet', 'Yarın Lezzet Durağı’na gideceğim. On yıldır gitmedim. Rauf öldükten sonra bir kere gittim, bir daha gidemedim.']],
      ipucu: 'Saadet Hanım sana bir şey söylemiyor, bir şey soruyor. Cevabın onun yarın kapıdan çıkıp çıkmayacağını belirler.',
      choices: [
        { t: '“Özür dilerim. Size söyleseydim korkardınız sandım. Yanlış yaptım.”', to: 'g1b', set: 'saadet_ozur', guven: { saadet: +1 }, if: 'k5_ankara_oyna' },
        { t: '“Kandırmadım. Paranızı korudum. Başka çarem yoktu.”', to: 'g1b', set: 'saadet_savun', if: 'k5_ankara_oyna' },
        { t: '“Yarın sizi ben götürürüm. Kolumda alçı var ama koluma girebilirsiniz.”', to: 'g1b', set: 'saadet_gotur', guven: { saadet: +1 } },
        { t: '“Gidin Saadet Hanım. Nazmi Usta’nın sizin için sakladığı bir şey var.”', to: 'g1b', set: 'saadet_tabak' }] },

    g1b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım bir süre seni süzüyor. Sonra çantayı açıp bileziklerin arasından 1987’yi çıkarıyor ve bileğine takıyor. “Rauf da yanlış yapardı” diyor. “Hatayı saklamak utanılacak şey, hatanın kendisi değil.”', 'saadet_ozur'],
      [N, 'Saadet Hanım gözlüğünü düzeltiyor. “Paramı korudun, kalbimi korumadın” diyor. “İkisi aynı şey değil.” Yine de çayını uzatıyor.', 'saadet_savun'],
      [N, 'Saadet Hanım gülüyor, sesli. Pamuk bile şaşırıp kafasını kaldırıyor. “Alçılı bir kurye, bastonsuz bir hoca” diyor. “Mahalle bize bakacak.”', 'saadet_gotur'],
      ['saadet', 'Ne saklamış? Ne saklayabilir ki bir aşçı?', 'saadet_tabak'],
      [N, 'Cengiz dönüş biletini cebinden çıkarıp yırtıyor. “Bir hafta daha kalıyorum” diyor. “Halamı bir daha yalnız bırakmam.”', 'k2_savci_cengiz'],
      [N, 'Mutfakta buzdolabının kapağında yalnızca Eyfel Kuleli mıknatıs kalmış. Not yok.']],
      next: 'g1c' },

    g1c: { set: 'sokak', lines: [
      [N, 'Pazar akşamı bilmediğin bir numara arıyor. Kibar, tatlı bir kadın sesi: “Kapıda İş Ortağı Destek Hattı. Hesabınız inceleme altında. Size birkaç soru sormamız gerekiyor.”'],
      [N, '“Kaza sırasında kask takılı mıydı? Hız sınırına uyuyor muydunuz? Sosyal medyada şirketimizle ilgili bir paylaşım yaptınız mı?” Sorular bir listeden okunuyor.'],
      [N, 'Ses o kadar kibar ki bir an Saadet Hanım’ın salonundaki telefonu hatırlıyorsun. Aynı tonda, aynı sabırla konuşuyor.']],
      ipucu: 'Kibar bir ses her zaman dost değildir. Her zaman düşman da değildir.',
      choices: [
        { t: 'Her soruya kısa ve doğru cevap ver.', to: 'g1d', set: 'destek_dogru', guven: { puan: +1 } },
        { t: '“Bu görüşmeyi kaydediyorum, sizin de kaydettiğiniz gibi.”', to: 'g1d', set: 'destek_kayit' },
        { t: '“Sorularınızı yazılı gönderin.” Kapat.', to: 'g1d', set: 'destek_kapat', guven: { puan: -1 } }] },

    g1d: { set: 'sokak', lines: [
      [N, 'Kadın teşekkür ediyor. “Değerlendirme süreci on dört iş günü sürer” diyor. On dört iş günü. O zamana kadar bileğin hâlâ alçıda olacak.', 'destek_dogru'],
      [N, 'Hat bir an sessizleşiyor. Sonra kadın “Elbette” diyor, sesi biraz daha resmi. Görüşme iki dakika sonra bitiyor; son soruyu sormuyor.', 'destek_kayit'],
      [N, 'Telefonu kapatıyorsun. Bir dakika sonra bir e-posta geliyor: “Görüşme talebinize yanıt veremediğiniz için değerlendirme ertelenmiştir.”', 'destek_kapat'],
      [N, 'Pazartesi sabahı Lezzet Durağı’na gidiyorsun. Mutfağın kapısından içeri girer girmez telefon sesleri duyuyorsun.']],
      next: 'g2' },

    g2: { set: 'kafe', on: ['cemo', 'nazmi', 'tuba'], lines: [
      [N, 'Pazartesi sabahı Lezzet Durağı’nın mutfağının bir duvarına ip gerilmiş. İpe mandallarla sipariş kâğıtları takılı; altı lokantanın siparişleri.'],
      [N, 'Cemo, Kapıda’dan atılan iki eski kurye ve Bangladeşli Rahim dört motorla çalışıyor. Komisyon yok, her sipariş için lokanta kuryeye doğrudan ödüyor. Adını Tuba koymuş: Mahalle Kuryesi.'],
      ['cemo', 'İlk hafta yüz on sipariş. Fena değil. Ama telefonlar birbirine giriyor. Kim neyi aldı, kim nereye gitti, kimse bilmiyor.'],
      ['nazmi', 'Dün bir müşteriye üç kere aynı pideyi götürdük. Adam üçünü de yedi ama.'],
      [N, 'Cemo sana dönüyor. Alçılı bileğine bakıyor, sonra yüzüne.'],
      ['cemo', 'Sen motor süremezsin, altı hafta. Ama kafan çalışıyor. Santrale geç. Telefonları sen aç, siparişleri sen dağıt. Sonra da şu işi bir yazılıma dök, yarım mühendis.'],
      [N, 'Kapıda’ya dönmen şimdilik imkânsız, Fıstık da hâlâ sanayide.', 'k6_fon_ret'],
      [N, 'Fıstık beş bin lirayla tamire girdi, haftaya dönüyor. Kapıda’nın kapısı da hâlâ açık.', 'k6_fon_imza']],
      ipucu: 'Santral sandalyesi bir sandalyeden fazlası. O sandalyeye oturan, bu mahallenin hafızası olur.',
      choices: [
        { t: 'Mandalların önündeki sandalyeye otur. “Telefonları bana bağlayın abi.”', to: 'g2b', set: 'k7_santral_evet', guven: { cemo: +2 },
          buyuk: 'Santralin başındasın. Mahalle Kuryesi artık senin sesinle konuşuyor.' },
        { t: '“Abi, alçı çıkınca Kapıda’ya döneceğim. Bunu yarım bırakmak istemem.”', to: 'g2b', set: 'k7_santral_hayir', guven: { cemo: -1, puan: +1 },
          buyuk: 'Santrale oturmadın. Alçı çıkınca yolun yine Kapıda’nın haritasından geçecek.' }] },

    g2b: { set: 'kafe', on: ['cemo', 'nazmi', 'tuba'], lines: [
      [N, 'Cemo sana bir defter ve bir kalem uzatıyor. Tuba duvara bir kâğıt yapıştırıyor: “Santral. Kibar konuşun.” Altına bir de kristal küre çizmiş.', 'k7_santral_evet'],
      [N, 'İlk telefonu açıyorsun. Yaşlı bir adam “Az pişmiş ama biraz yanık bir pide” istiyor. Defterine yazıyorsun, Rahim kahkahayla çıkıyor.', 'k7_santral_evet'],
      [N, 'İkinci telefonda bir kadın yarım saattir aynı siparişi değiştiriyor: önce lahmacun, sonra pide, sonra “Siz ne önerirsiniz?” Sonunda “Kurye çorbası” diyorsun. Kadın “O ne?” diyor. “Gelince görürsünüz.”', 'k7_santral_evet'],
      [N, 'Cemo omuz silkiyor. “Anlarım” diyor. “Ama alçı çıkana kadar zaten boştasın. Otur, sonra gidersin.” Sandalyeyi kimse almıyor; boş duruyor.', 'k7_santral_hayir'],
      [N, 'Öğleye doğru lokantanın kapısı açılıyor. İçeri Saadet Hanım giriyor, mantosunu giymiş, koluna da Cengiz girmiş.', 'k2_savci_cengiz'],
      [N, 'Öğleye doğru lokantanın kapısı açılıyor. İçeri Saadet Hanım giriyor, tek başına, mantosunu giymiş.', '!k2_savci_cengiz'],
      [N, 'Mutfakta bütün sesler bir an kesiliyor. Nazmi Usta kepçeyi bırakıp önlüğünü düzeltiyor.']],
      next: 'g3' },

    g3: { set: 'kafe', on: ['saadet', 'nazmi'], lines: [
      [N, 'Nazmi Usta mutfağın en arka rafından gazete kâğıdına sarılmış bir tabak çıkarıyor. Çiçekli, kenarı biraz kırık.'],
      ['nazmi', 'Rauf Bey’in tabağı. Her gün bu tabakta yerdi. On yıldır kimseye vermedim.'],
      [N, 'Saadet Hanım tabağa dokunuyor. Önce kenarına, sonra ortasına. Nazmi Usta tabağa mercimek koyuyor, bir dilim de limon.'],
      ['saadet', 'Limonu siz mi koyuyordunuz? On yıldır? Ben kurye çocuk koyuyor sanıyordum.'],
      ['nazmi', 'Limonsuz mercimek olmaz hocam. Rauf Bey de limonsuz yemezdi.'],
      [N, 'Saadet Hanım kaşığını bırakıp sana dönüyor. “Karakola gideceğim” diyor. “Korkunun çaresi, onu söylemektir. Bunu çocuklara kırk yıl ben öğrettim.”']],
      next: 'g3x' },

    g3x: { set: 'kafe', on: ['saadet'], lines: [
      [N, 'Saadet Hanım çorbasını bitirirken santralin telefonu çalıyor. En yakın sen olduğun için sen açıyorsun.'],
      [N, 'Kibar bir erkek sesi: “Kurtuluş, sarı apartman, dördüncü kat. Bir mercimek gönderin. Zili çalmasın, kapıya bıraksın. Ödeme kapıda.”'],
      [N, 'Sesi tanıyorsun. Saadet Hanım’ın salonunu dolduran ses. Saadet Hanım iki metre ötede, Rauf Bey’in tabağının başında oturuyor.'],
      [N, 'Hattın arkasında bir anons başlıyor: “Sıradaki durak…” Ses kesiliyor.']],
      ipucu: 'Bu adam evde kimin olduğunu yokluyor. Ona ne verirsen, o da sana bir şey verir.',
      choices: [
        { t: '“Tabii efendim. Siparişi kimin adına yazayım?”', to: 'g4', set: 'ses_ad' },
        { t: 'Ahizeyi Saadet Hanım’ın kulağına tut. Bir şey söyleme.', to: 'g4', set: 'ses_saadet', guven: { saadet: +1 } },
        { t: 'Telefonu kapat. Rahim’i hemen sarı apartmanın önüne yolla.', to: 'g4', set: 'ses_rahim' }] },

    g4: { set: 'resmi_daire', on: ['hulya', 'saadet'], lines: [
      [N, 'Şişli Emniyeti, dolandırıcılık bürosu. Hülya Aydın kırklarında, saçı sıkı bir topuz, masasında küçük bir kaktüs var. Bu ay on yedinci dosyası olduğunu söylüyor.'],
      [N, 'Hülya Komiser kaktüsün yanından bir dosya çekiyor. “Bu adres bende var” diyor. “İki hafta önce biri 155’i aramış, ekip gitmiş, hanımefendi kapıyı kapatmış. O arayan sendin.”', 'k2_savci_polis'],
      [N, 'Hülya Komiser Volkan’ın ifadesinin dosyasını açıyor. “Arkadaşın iyi bir şey yaptı” diyor. “Geç yaptı ama iyi yaptı.”', 'k6_volkan_polis'],
      [N, 'Termosunu açıp bir yudum alıyor. Lezzet Durağı’nın çorbası, limonsuz.'],
      ['hulya', 'Gri araç üç dosyada var. Ama plakasını hiç alamadık. Kontrollü teslimat yapmamız lazım.'],
      [N, 'Lokantaya gelen siparişi anlatıyorsun. Adam “Kemal Bey adına” demişti. Hülya not alıyor: “Kapıya bırakılan çorba duruyorsa evde kimse yok demektir. Seni de kullanmış.”', 'ses_ad'],
      [N, 'Saadet Hanım Hülya’nın masasına eğiliyor. “O sesi bir saat önce yine duydum” diyor. “Lokantanın telefonundan. Bu sefer korkmadım.”', 'ses_saadet'],
      [N, 'Telefonunda Rahim’in mesajı var: “Kapının önünde kimse yok. Karşıda gri bir araba vardı, ben gelince gitti. Plakanın sonu 47.” Hülya ilk kez gülümsüyor: “İlk defa bir parça.”', 'ses_rahim'],
      ['hulya', 'Önce bana bu dosyanın gerçek olduğunu göster. Elinde ne var?']],
      next: 'g7kanit' },

    g7kanit: { set: 'resmi_daire', on: ['hulya'], lines: [
      [N, 'Hülya Komiser kalemini kaktüsün yanına bırakıp bekliyor.']],
      ipucu: 'Polise bir his değil, bir iz göster. Yazılı, tarihli, birinin elinden çıkmış.',
      oyun: { tur: 'kanit', kim: 'hulya', soru: 'Hülya Komiser’e ne gösteriyorsun?', esyalar: [
        { id: 'telegram', delil: 'telegram', sonuc: 'dogru', tepki: 'Hülya Komiser ekrana eğiliyor. “Şehir şifreleri” diyor. “Üç dosyada aynı düzen var. Bunlar aynı adamlar.”' },
        { id: 'not', delil: 'dolap_notu', sonuc: 'dogru', tepki: 'Hülya Komiser notu okuyor. “Kimseye söyleme cümlesini üç kez kurmuşlar” diyor. “Hep böyle yaparlar.”' },
        { id: 'zarf', delil: 'zarf', sonuc: 'dogru', tepki: 'Hülya banka zarfına bakıyor. “Şube kaydı” diyor. “Bu bize zamanı verir.”' },
        { id: 'sms', delil: 'sms', sonuc: 'yanlis', tepki: 'Hülya omuz silkiyor. “Bundan günde milyon tane gönderiyorlar. Bu bir şey söylemez.”' },
        { id: 'kase', ad: 'Nazmi Usta’nın termosu', t: 'Masada, kapağı açık.', sonuc: 'komik', tepki: 'Hülya termosu koklayıp “Limonsuz” diyor. “Usta beni tanıyor.”' }] },
      choices: [
        { t: 'Hülya Komiser ikna oldu.', to: 'g5', sonuc: 'dogru', set: 'g7_hulya_ikna', adim: 'k7_halka.hulya' },
        { t: 'Hülya Komiser hâlâ temkinli.', to: 'g5', set: 'g7_hulya_suphe' }] },

    g5: { set: 'resmi_daire', on: ['hulya', 'saadet'], lines: [
      ['hulya', 'Tamam. Bu dosya gerçek. Sana üç şey lazım dedim: mağdur, kurye, kayıt.', 'g7_hulya_ikna'],
      ['hulya', 'Bana bunlar yetmez. Ama hanımefendinin kendisi burada. Bir mağdur, bir kurye, bir kayıt lazım.', 'g7_hulya_suphe'],
      [N, 'Saadet Hanım çantasını dizine koyup dikleşiyor. “Mağdur benim” diyor. “Ama bundan sonra mağdur değil, tanığım.”'],
      ['hulya', 'Kurye onların kuryesi olacak. Sen kapıda olamazsın, yüzünü biliyorlar. Kayıt ise savcının sesi. Telefonunu bizim cihazla kaydedeceğiz.'],
      [N, 'Karakoldan çıkınca telefonuna Kapıda’dan bir duyuru düşüyor: “Cuma akşamı 20.00-22.00 arası üç kat bonus! Çevrimdışı olan iş ortaklarımızın hesapları değerlendirmeye alınacaktır.”'],
      [N, 'Grupta Rahim yazıyor: “Üç kat bonus mu? Biz sigorta istiyoruz, bonus değil.” Tuba hemen altına bir slogan atıyor: “Uygulamayı kapat, kapıyı aç.”'],
      [N, 'Saadet Hanım’ı otobüs durağına kadar götürüyorsun. Bankta yan yana oturuyorsunuz, otobüs gecikiyor.']],
      next: 'g5c' },

    g5c: { set: 'sokak', on: ['saadet'], lines: [
      [N, 'Saadet Hanım çantasından bir mendil çıkarıp alçının kenarındaki tozu siliyor. “Okulun ne olacak?” diyor. Kimse ona söylememiş, kendisi anlamış.'],
      ['saadet', 'Kırk yıl öğrenci gördüm. Gündüz derste uyuyanın gece çalıştığını yüzünden bilirim. Sen hiç derste uyumadın, çünkü derse gitmiyorsun.'],
      [N, 'Otobüs köşeden görünüyor. Saadet Hanım ayağa kalkmıyor; cevabını bekliyor.']],
      ipucu: 'Bir öğretmen sorduysa, cevabın bir ödev gibi aklında kalır.',
      choices: [
        { t: '“Dondurdum hocam. Dönmek istiyorum ama nasıl, bilmiyorum.”', to: 'g5d', set: 'hoca_dogru', guven: { saadet: +1 } },
        { t: '“Önce sizin işiniz bitsin hocam.”', to: 'g5d', set: 'hoca_sonra' },
        { t: '“Okul bekler hocam. Kira beklemiyor.”', to: 'g5d', set: 'hoca_kira' }] },

    g5d: { set: 'sokak', on: ['saadet'], lines: [
      ['saadet', 'Nasılını bilmemek, yolun yarısıdır. Öbür yarısı birine sormaktır. Bana sordun bak.', 'hoca_dogru'],
      [N, 'Saadet Hanım başını iki yana sallıyor. “Benim işim bitti yavrum” diyor. “Ben kırk yıl önce mezun oldum. Sıra sende.”', 'hoca_sonra'],
      [N, 'Saadet Hanım bir süre susuyor. “Rauf da gençken öyle derdi” diyor. “Sonra hem kirayı ödedi hem okulu bitirdi. Gece derse gider, gündüz dershanede ders verirdi.”', 'hoca_kira'],
      [N, 'Otobüse binerken arkasını dönüp sesleniyor: “Cuma günü bir şey göstereceğim sana. Unutma.”'],
      [N, 'Cemo cuma akşamı için sana bir plan yazmanı istiyor. Sırası önemli.']],
      next: 'g7sira' },

    g7sira: { set: 'kafe', lines: [
      [N, 'Santral defterinin arka sayfasına cuma akşamını yazıyorsun.']],
      ipucu: 'Önce mahalle bilsin. Sonra ekranlar kararsın. Kamera en son gelir.',
      oyun: { tur: 'sira', soru: 'Cuma akşamını sırayla planla.', hata: 3,
        kartlar: ['Lokantalara haber ver: sekizde siparişler telefondan', 'Saat sekiz: bütün uygulamalar kapanıyor', 'Kuryelere kurye çorbası, Mecidiyeköy’de', 'Kamera geldiğinde tek bir kişi konuşuyor', 'Saat on: uygulamalar açılıyor, herkes evine'] },
      choices: [
        { t: 'Planı yazdın.', to: 'g6r', sonuc: 'dogru', set: 'g7_plan_tam', adim: 'k7_halka.plan' },
        { t: 'Planın yarım kaldı.', to: 'g6r', set: 'g7_plan_yok' }] },

    g6r: { set: 'kafe', lines: [
      [N, 'Santralin önünden geçerken Rahim seni kenara çekiyor. Bangladeşli, yirmi altı yaşında, dört yıldır İstanbul’da; Türkçeyi kuryelikte, adresleri okurken öğrenmiş.'],
      [N, 'Rahim çantasından plastik bir dosya çıkarıyor. İçinde ikamet izni var; süresi üç ay sonra doluyor. “Cuma eylemde polis olursa” diyor, “benim kartıma bakarlar. Ben sorun istemem.”'],
      [N, '“Ama ben de bir kat istiyorum” diyor. “Bir kat ama sigortalı bir kat. Ben gelmezsem başkası benim yerime bağırır, o da olmaz.”'],
      [N, 'Rahim dosyayı kapatıp sana bakıyor.']],
      ipucu: 'Bir arkadaşının riskini sen taşıyamazsın. Ama nasıl taşıyacağını onunla düşünebilirsin.',
      choices: [
        { t: '“Gelme Rahim. Santralde kal, sekizden onda telefonları sen aç.”', to: 'g6s', set: 'rahim_santral', guven: { cemo: +1 } },
        { t: '“Gel. Yanımda dur, kimse sana bir şey sormaz.”', to: 'g6s', set: 'rahim_gel' },
        { t: '“Hülya Komiser’e soralım. Senin gibi olanlar ne yapmalı, o bilir.”', to: 'g6s', set: 'rahim_hulya' }] },

    g6s: { set: 'kafe', lines: [
      [N, 'Rahim rahatlıyor. “Telefonda ben iyiyim” diyor. “Benim Türkçem telefonda daha güzel.” Defterin ilk sayfasına adını yazıyor.', 'rahim_santral'],
      [N, 'Rahim bir süre düşünüyor, sonra başını sallıyor. “Senin yanında” diyor. “Ama kaskımı çıkarmam.”', 'rahim_gel'],
      [N, 'Hülya Komiser’e mesaj atıyorsun. Cevap beş dakikada geliyor: “Kimliğini yanında taşısın, ön sıraya geçmesin, bir sorun olursa beni arasın.” Rahim mesajı ekran görüntüsü olarak kaydediyor.', 'rahim_hulya'],
      [N, 'Akşam oluyor.']],
      next: 'g6' },

    g6: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Cemo planı okuyup gruba atıyor. Bir saat içinde yüz yirmi kişi “Varım” yazıyor.', 'g7_plan_tam'],
      [N, 'Cemo planı okuyup bir yerine bir şey ekliyor: “Kimse polise laf atmasın.” Yine de gruba atıyor.', 'g7_plan_yok'],
      [N, 'Pazartesi akşamı. Alçılı bileğinle bir otobüs durağında oturuyorsun. Telefonunda üç mesaj var.'],
      [N, 'Mert: “Bir şarkı yaptım. Adı Siparişin Yolda. İçinde senin motorun, yağmur, Saadet Hanım’ın zili var. İlk dinleyen sen olmalısın.”'],
      [N, 'Selin: “Yağmur büyüdü. Bu gece kliniğe gelirsen onu annene götürelim mi? Annen kedi sever mi bilmiyorum, ama denemeye değer.”'],
      [N, 'Annen: “Dikiş makinesini çıkardım. Mahalleden üç sipariş aldım. Gel de babanın gömleğini beraber kesip askı yapalım.”']],
      ipucu: 'Bu gece kimin kapısına gidersen, cuma akşamı ve sonrası kimin yanında olacağını belirler.',
      choices: [
        { t: 'Cihangir’e. Mert’in şarkısını dinlemeye.', to: 'g7', set: 'k7_aksam_mert', guven: { mert: +1 },
          buyuk: 'Bu gece Mert’i seçtin. Yedi kat merdiven artık senin yolun.' },
        { t: 'Feriköy’e. Selin ve Yağmur’la annene.', to: 'g7', set: 'k7_aksam_selin', guven: { selin: +1 },
          buyuk: 'Bu gece Selin’i seçtin. Kliniğin camındaki kelime artık senin için.' },
        { t: 'Eve. Annenle babanın gömleğine.', to: 'g7', set: 'k7_aksam_yalniz', guven: { anne: +1 },
          buyuk: 'Bu gece annenin yanında kaldın. Kalbin şimdilik evde.' }] },

    g7: { set: 'apartman', mood: 'gece', on: ['mert?k7_aksam_mert', 'selin?k7_aksam_selin', 'anne?k7_aksam_yalniz'], lines: [
      [N, 'Yedi kat. Mert kapıyı açıyor, elinde iki kulaklık. Salonun ortasında iki sandalye, aralarında bir hoparlör.', 'k7_aksam_mert'],
      [N, 'Şarkı Fıstık’ın öksürüğüyle başlıyor. Sonra yağmur, seksen iki basamak, iki zil, bir kedi miyavlaması ve en sonda kısa bir gülüş. Senin gülüşün.', 'k7_aksam_mert'],
      [N, 'Selin Yağmur’u bir sepete koymuş, sepetin üstüne bir havlu örtmüş. Eve girdiğinizde annen sepete bakıp bir adım geri çekiliyor.', 'k7_aksam_selin'],
      [N, 'Sonra yavru kafasını havlunun altından çıkarıyor. Annen elini uzatıyor, yavru annenin parmağını kokluyor. Annen ilk kez bir kediyi kucağına alıyor.', 'k7_aksam_selin'],
      [N, 'Annen dikiş makinesinin başında. Babanın lacivert cuma gömleği masada, makas annenin elinde. Bir süre kesmiyor.', 'k7_aksam_yalniz'],
      [N, 'Sonunda kumaşa ilk makası sen vuruyorsun, annen elini elinin üstüne koyuyor. Gömlek eylem pankartını taşıyacak bir askıya dönüşüyor.', 'k7_aksam_yalniz']],
      ipucu: 'Bir an kalır, bir an geçer. Hangisi olacağı söyleyeceğin şeye bağlı.',
      choices: [
        { t: 'Mert’e: “Bu şarkıyı kimseye satma.”', to: 'g8', set: 'mert_satma', guven: { mert: +1 }, if: 'k7_aksam_mert' },
        { t: 'Mert’in elini tut, bir şey deme.', to: 'g8', set: 'mert_el', guven: { mert: +1 }, if: 'k7_aksam_mert' },
        { t: 'Selin’e: “Annem kediyi senden çok sevecek, haberin olsun.”', to: 'g8', set: 'selin_anne', guven: { selin: +1 }, if: 'k7_aksam_selin' },
        { t: 'Selin’e: “Kal biraz. Çay koyarım.”', to: 'g8', set: 'selin_kal', guven: { selin: +1 }, if: 'k7_aksam_selin' },
        { t: 'Annene: “Pankartı sen dik, ama yazıyı ben yazacağım.”', to: 'g8', set: 'anne_pankart', guven: { anne: +1 }, if: 'k7_aksam_yalniz' },
        { t: 'Bir şey deme, anı bekle.', to: 'g8', set: 'an_bekle' }] },

    g8: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Mert şarkıyı bilgisayarından silmiyor, ama hiçbir yere de yüklemiyor. Dosyanın adını değiştiriyor: “Bizim.”', 'mert_satma'],
      [N, 'Mert elini çekmiyor. Şarkı bitiyor, tekrar başlıyor, ikiniz de durdurmuyorsunuz.', 'mert_el'],
      [N, 'Selin gülüyor. “Haberim var” diyor. “Kediler zaten benden çok herkesi seviyor.”', 'selin_anne'],
      [N, 'Selin kalıyor. Annen üçünüze çay koyuyor, Yağmur annenin kucağında uyuyor.', 'selin_kal'],
      [N, 'Annen sana bakıp gülümsüyor. “Yazın güzel olsun” diyor. “Bütün Mecidiyeköy okuyacak.”', 'anne_pankart'],
      [N, 'Önce Esra’dan bir mesaj geliyor: “Hülya Hanım’la konuştum. Dökümleri verdim. Bebek tekmeledi bütün gün, o da kızgın.”', 'esra_hulya'],
      [N, 'Önce Volkan yazıyor: “Esra her şeyi benden duydu. Kanepede yatıyorum ama evdeyim. Sağ ol kardeşim.”', 'esra_volkan'],
      [N, 'Önce Esra’dan tek bir mesaj geliyor: “Öğrendim. Senden değil.”', 'esra_yalan'],
      [N, 'Gece yarısı telefonuna iki mesaj daha düşüyor.'],
      [N, 'Volkan kanaldan bir ekran görüntüsü yolluyor: “Kurtuluş işi. Yeni tarih salı, saat on beş. Şifre Ankara. Görevli: K.” Kanala dün katılmış biri, adı yalnızca K.', 'k6_volkan_icerde'],
      [N, 'Hülya Komiser yazıyor: “Volkan’ın telefonundaki kanala bizim bir hesabımızla girdik. Salı saat üç. Şifre Ankara. Görevli yeni biri, adı K.”', 'k6_volkan_polis'],
      [N, 'İkinci mesaj Burak’tan: “Cuma akşamı saat yedide ofise gel. Daha büyük bir şey konuşacağız. B.”']],
      gelecek: 'Cuma akşamı saat sekizde ekranlar kararacak. Saat yedide Burak’ın masasında yeni bir kâğıt olacak.' }
  }
};
