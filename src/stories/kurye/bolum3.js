import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 3: "Bir Yıldız"
// Mekânlar: ofis (Kapıda, Maslak), sokak, apartman (Saadet Hanım), kafe (Lezzet Durağı), ev.
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   burak_kanit / burak_nasil / burak_saka        algoritma konuşması
//   burak_ret / burak_dusun / burak_kayit         "Kaptan Kurye" teklifi (grubu ispiyonla)
//   saadet_kos / saadet_ara / saadet_tuba         Saadet Hanım sipariş vermeyince
//   not_foto / not_sor / not_cengiz               buzdolabındaki not (delil: dolap_notu)
//   banka_birlikte / banka_polis / banka_ogret    çarşamba bankası
//   volkan_yuz / volkan_ozel / volkan_lahmacun    Volkan'ın kutlaması
//   anne_isme / anne_tamam / anne_dogru           annenin ek iş haberi
//   mesaj_mert / mesaj_selin / mesaj_yok          gece mesajı
//   iskele_evet / iskele_hayir / iskele_burak     Karaköy toplantısı

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   g3soguk soğuk açılış (buzdolabındaki not) -> c0 · g3ara Burak gelmeden toplantı odasına bak (ara)
//   g3sira notun planını sırala (sıra) · g3tuba kasada Tuba (uzun konuşma) · c5 süreli karar (varsayılan: lahmacun, sus)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g3_tuba_goz / g3_tuba_burc / g3_tuba_hayal
export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Gece “Savcı Kemal Bey” Saadet Hanım’ı aradı: “Kimseye söylemeyin. Polisin içinde de onlar var.”'],
    ['Arama geçmişinde bir numara gördün: 0850 ile başlıyor, 4417 ile bitiyor.', 'numara_gordu'],
    ['Puanın 4,74’e düştü. Burak seni pazartesi Maslak’a çağırdı: “Aile olarak.”'],
    ['Saadet Hanım büyük harflerle yazdı: “PAZARTESİ BANKAYA GİDECEĞİM. SEN GELME.”']],
  gorevler: [
    { id: 'k3_not', ad: 'Perşembeye iki gün', alt: 'Kapıda seni izliyor, “Savcı Bey” Saadet Hanım’ı. Sen de izle: plazayı, notu, planı.',
      adimlar: [{ id: 'ofis', ad: 'Plazada etrafa bak' }, { id: 'kayit', ad: 'Burak’ın teklifini kaydet' }, { id: 'not', ad: 'Buzdolabındaki notu kaydet' }, { id: 'plan', ad: 'Dolandırıcının planını çöz' }], gerek: 3,
      odul: { guven: { cemo: +1 }, not: 'Cemo sana daha çok güveniyor · sezon ipucu: “görevli”nin ceketine bak.' } },
    { id: 'k3_yan', ad: 'Akrep gözlemi', yan: true, alt: 'Tuba her şeyi görür. Ona neye bakacağını söyle.',
      adimlar: [{ id: 'tuba', ad: 'Tuba’yı gözcü yap' }],
      odul: { not: 'Lezzet Durağı’nda bir çift göz artık senin için açık.' } }],
  nodes: {
    g3soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Bir buzdolabının kapağı. Mıknatısların arasında titrek bir el yazısı.'],
      [N, '“Kimseye söyleme.” Altında bir gün, bir saat, bir şifre. Kâğıdın köşesi buzdolabının soğuğundan kıvrılmış.'],
      [N, 'Bu notu okuyan sen olacaksın. Ama önce Maslak’ta, yirmi ikinci katta, biri sana yulaf sütlü bir aile masalı anlatacak.']],
      next: 'c0' },
    c0: { set: 'ofis', bolum: 'Bölüm 3 · Bir Yıldız', on: ['burak'], lines: [
      [N, 'Pazartesi, dokuz elli beş. Maslak’ta cam bir plaza. Turnikede güvenlik kaskına bakıp “Kurye girişi arkada” diyor. Sen kurye girişinden değil, randevudan geliyorsun.'],
      [N, 'Asansör yirmi ikinci kata çıkıyor. Kapı açılınca karşında kocaman bir duvar yazısı: “Biz bir aileyiz.” Altında Kapıcık, kanatlarını açmış, sarılmaya hazır.'],
      [N, 'Pazar gecesi hedefi tutturdun. İki yüz bir teslimat. Üç bin lira prim hesabına yattı. Fıstık’ın taksidi çıktı. Bunun için cuma gecesini sokakta geçirdin.', 'cuma_prim'],
      [N, 'Pazar gecesi hedefi tutturamadın. Yüz doksan yedi. Üç teslimat. Üç bin lira, üç teslimat yüzünden yok. Kapıcık sana “Bir dahakine şampiyon!” dedi. Kapıcık’ı silmeyi düşündün.', '!cuma_prim'],
      [N, 'Volkan’la iddia da bitti. O iki yüz elli üçte kapattı. Bu hafta her gün ona çay ısmarlayacaksın. Volkan çayı şekersiz içiyor ama iki şeker istiyor. İntikam bu.', 'volkan_yaris'],
      [N, 'Plazanın önüne gelirken aşağıda yedi motor gördün. Cemo, Ali alçılı koluyla, beş kişi daha. Senin mesajınla başlayan yedi kişi. Güvenlik onları içeri almadı. Seni aldı, çünkü randevun var.', 'grup_itiraz'],
      [N, 'Aşağıda kimse yoktu. Sessiz geldin, sessiz çıktın asansöre. Cemo’nun grubunda yedi kişi “beraber gidelim” demişti. Onlar saat on bire randevulu. Sen dokuz elli beşe.', 'grup_sessiz'],
      [N, 'Koridorda yürürken cam bölmelerin arkasında yüzlerce ekran görüyorsun. Haritalar, grafikler, renkli noktalar. Bir ekranda kocaman bir sayaç: “Bugün teslim edilen sipariş: 48.211.” Sayaç sen bakarken kırk sekiz bin iki yüz on ikiye çıkıyor.']],
      next: 'g3ara' },

    // Mini oyun (ara): Burak gelmeden toplantı odasına bak.
    g3ara: { set: 'ofis', lines: [
      [N, 'Seni toplantı odasına alıp “Burak Bey hemen geliyor” diyorlar. Hemen, plazada on dakika demek. Oda cam, masa beyaz, her şey seni izliyor gibi.']],
      ipucu: 'Bir şirket kimi izlediğini duvara yazmaz. Tahtaya yazar, yazıcıda unutur, takvime not eder.',
      oyun: { tur: 'ara', soru: 'Burak gelmeden odaya bak. Kapıda seni ne kadar tanıyor?', gerek: 2, hak: 3,
        noktalar: [
          { x: 30, y: 30, ad: 'Beyaz tahta', t: 'Yarım silinmiş bir liste: “Bu hafta: Dayanışma grubu, 11 aktif. Lider: C.D.” Altı iki kere çizilmiş.' },
          { x: 74, y: 44, ad: 'Yazıcı', t: 'Tepside bir çıktı: “Kabul oranı yüzde doksanın altı: 41 kurye. Kaptan Kurye adayları.” Listede senin adın da var. Yanında soru işareti.' },
          { x: 52, y: 62, ad: 'Masa takvimi', t: 'Cuma kutusuna yeşil kalemle: “Kaptan Kurye lansmanı. Basın.” Cuma, bir şeyin son günü gibi duruyor.' },
          { x: 14, y: 56, ad: 'Duvar yazısı', bos: true, t: '“Biz bir aileyiz.” Harfler yapışkan. “Aileyiz”in y’si hafifçe düşmüş. Kimse yapıştırmamış.' },
          { x: 86, y: 70, ad: 'Mini buzdolabı', bos: true, t: 'Yulaf sütü. Kutunun üstünde kâğıt: “Burak’ın, dokunmayın.” Aile ama süt ayrı.' },
          { x: 40, y: 78, ad: 'Kapıcık peluşu', bos: true, t: 'Turuncu, kanatlı, gülümseyen bir peluş. Kanadının birinin dikişi atmış. Kapıcık da yoruluyor.' }],
        sonucMetni: { tamam: 'Kapıda seni bir nokta olarak görmüyor. Seni bir liste olarak görüyor. Bu daha da kötü.', eksik: 'Kapı açılıyor. Burak giriyor, elinde iki bardak. Bakacak vaktin bitti.' } },
      choices: [
        { t: 'Toplantı odasında gözünü dört açtın.', to: 'c0b', sonuc: 'tamam', adim: 'k3_not.ofis' },
        { t: 'Toplantı odasında Burak’ı bekledin.', to: 'c0b' }] },

    c0b: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak Bey seni toplantı odasında karşılıyor. Otuz dört yaşında. Beyaz spor ayakkabı, lacivert ceket, ceketin altında tişört. Tişörtte “Hustle” yazıyor. Üstüne bir de gülümseme giymiş.'],
      ['burak', 'Hoş geldin! Otur, otur. Kahve? Oat milk var. Yulaf sütü. Bilmiyorsan söyleyeyim, çok sağlıklı.'],
      [N, 'Masada senin ekran görüntülerin. Bir grafik. Kırmızı çizgi aşağı iniyor. Grafiğin adı “Kurye Performans Eğrisi: {ad}.”'],
      ['burak', 'Bak, seni buraya azarlamak için çağırmadık. Aile gibiyiz biz. Ama kabul oranın yüzde seksen altı. Algoritma bunu görüyor. Algoritma kimseyi cezalandırmaz. Sadece optimize eder.'],
      ['burak', 'Bir de puan. Dört virgül yetmiş dört. Müşterilerimiz soğuk çorbadan şikâyetçi. Bir de teslim edilmeyen bir sipariş var.'],
      [N, 'Telefonunda o fotoğraf duruyor: paspas, poşet, kapı numarası. Bebek uyuyan ev. Bir de çorbanın soğuk olduğu söylenen gece, kimseye çorba götürmediğin bir saat var.']],
      ipucu: 'Burak Bey bir grafik getirmiş, sen bir fotoğraf. Hangisinin bu odada daha ağır geleceği, ne kadar ses çıkardığına bağlı.',
      choices: [
        { t: 'Fotoğrafı masaya koy. “Teslim ettim. Kanıtım bu. Puanım haksız düştü.”', to: 'c1', set: 'burak_kanit', guven: { cemo: +1, puan: -1 } },
        { t: '“Haklısınız. Puanımı nasıl yükseltirim?”', to: 'c1', set: 'burak_nasil', guven: { puan: +1 } },
        { t: '“Algoritmayla tanışabilir miyim? Bir çay ısmarlayayım, anlaşırız belki.”', to: 'c1', set: 'burak_saka' }] },

    c1: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak fotoğrafa bakıyor. Gülümsemesi bir milim incelir. “Fotoğraf her şeyi kanıtlamaz” diyor. “Belki yanlış kapıdır.” Kapı numarası fotoğrafta. Okunuyor. Burak okumuyor.', 'burak_kanit'],
      ['burak', 'Ama itirazını not aldım. Değerlendirilecek. Biz her itirazı ciddiye alırız.', 'burak_kanit'],
      [N, 'Burak’ın yüzü aydınlanıyor. Sanki yıllardır biri ona bu soruyu sormamış gibi. Tableti çeviriyor, sana bir sunum gösteriyor. Sunumun adı “Kendi Kendinin Patronu Ol.”', 'burak_nasil'],
      ['burak', 'Kabul oranı. Her siparişi kabul et. Uzak, yakın, yokuş, yağmur. Hayır deme. Algoritma hayır diyenleri unutur. Evet diyenleri hatırlar.', 'burak_nasil'],
      [N, 'Burak bir saniye ne diyeceğini bilemiyor. Sonra gülüyor, sahte değil, gerçekten. “İyi espri” diyor. “Algoritma çay içmez ama ben içerim.” Bir an, sadece bir an, insan gibi görünüyor.', 'burak_saka'],
      [N, 'Burak sandalyesini sana doğru çekiyor. Sesini alçaltıyor. Toplantı odasının camından koridordaki insanlar görünüyor, hepsi kulaklıklı, hepsi ekrana bakıyor.'],
      ['burak', 'Sana açık konuşacağım. Senin potansiyelin var. Gençsin, akıllısın, mühendislik okuyorsun, değil mi? Formunda yazıyordu. Senin yerin sokakta değil.'],
      ['burak', 'Yeni bir program başlatıyoruz. Adı “Kaptan Kurye.” Öncelikli sipariş, yüzde yirmi fazla prim, bir de rozet. Ama kaptanlar sahayı bize anlatır. Sahada neler konuşuluyor, kimler ne planlıyor.'],
      [N, 'Burak bir şey demeden tabletinde bir ekran görüntüsü açıyor. Kuryeler Dayanışma grubunun adı. Üye sayısı. Cemo’nun profil fotoğrafı.'],
      ['burak', 'Bu grup. Cemal Bey iyi biri, eminim. Ama bazı arkadaşlar şirketi zor durumda bırakacak şeyler planlıyor. Biz aileyiz. Aile içinde konuşuruz. Dışarıda değil.'],
      ['burak', 'Sen sadece bize ne konuşulduğunu iletirsin. Kimseye zarar gelmez. Sadece, bilirsin, iletişim. Kaptanlık bu.'],
      [N, 'Burak’ın arkasındaki camda yağmur damlaları birikmeye başlıyor. Maslak’ta yağmur. Bir saat sonra Şişli’ye de gelir. Uygulama şimdiden bilir, sen henüz bilmiyorsun.'],
      [N, 'Burak kahvesinden bir yudum alıyor. Yulaf sütlü. Bardağın üstünde onun adı yazıyor, yanlış yazılmış: “Burk.” Kimse düzeltmemiş. Burak da düzeltmemiş.'],
      [N, 'Tablette Cemo’nun yüzü. Kırık dişini gösteren o geniş gülüşü. Altı yıldır bu şehrin yokuşlarında. “Yavaş, Fıstık” etiketini kaskına yapıştıran adam.'],
      [N, 'Cebinde telefon. Ekran kilidi açık. Ses kaydı uygulaması bir dokunuş uzakta.']],
      ipucu: 'Bir rozet, bir yüzde yirmi ve bir isim listesi. Bu odada verdiğin cevap, benzinliğin arkasında da duyulur. Duyulmayan cevaplar ise daha uzun yaşar.',
      choices: [
        { t: '“Ben ispiyoncu değilim Burak Bey. Teşekkürler.”', to: 'c1b', set: 'burak_ret', guven: { cemo: +1, puan: -1 } },
        { t: '“Düşüneyim.” Ve gerçekten düşün.', to: 'c1b', set: 'burak_dusun', guven: { puan: +1 } },
        { t: 'Cebindeki telefonda kaydı başlat. “Biraz daha anlatır mısınız?”', to: 'c1b', set: 'burak_kayit', guven: { cemo: +1 }, adim: 'k3_not.kayit' }] },

    c1b: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak’ın gülümsemesi yerinde duruyor ama gözleri bir şey kaydediyor. “Saygı duyarım” diyor. “Ama teklif cumaya kadar geçerli. Belki fikrin değişir. Herkesin fikri değişir.”', 'burak_ret'],
      [N, 'Burak elini sıkıyor. Sıkı, kuru bir el. “Cumaya kadar” diyor. “Seni seçtim çünkü sen anlarsın.” Asansöre binerken midende bir şey dönüyor. Anlıyor musun? Anlamak istiyor musun?', 'burak_dusun'],
      [N, 'Burak anlatıyor. İsimleri soruyor. Toplantı tarihlerini. Kimlerin sesli mesaj attığını. Telefonun cebinde, ekranı aşağıda, her kelimeyi alıyor. Kırk iki dakikalık bir kayıt.', 'burak_kayit'],
      [N, 'Kayıt dosyasının adını değiştiriyorsun: “Aile Toplantısı.” Sonra bir yedeğini e-postana yolluyorsun. Mühendislik birinci sınıf, ders bir: her şeyin yedeğini al.', 'burak_kayit'],
      [N, 'Asansörün önünde telefonun titriyor. Yeni sipariş. Kabul oranın takipteyken hayır diyemezsin. Açıyorsun.'],
      [N, 'Restoran: plazanın giriş katındaki kahveci. Teslimat adresi: aynı plaza, yirmi ikinci kat. Müşteri: Burak B. Sipariş: “Yulaf sütlü latte, tek şot, ılık. Lütfen ılık. Sıcak değil.”'],
      [N, 'Bir saniye ekrana bakıyorsun. Sonra gülmeye başlıyorsun. Asansörün içinde, tek başına, kaskın kolunun altında, gülüyorsun. Güvenlik kamerası seni çekiyor. Çeksin.'],
      [N, 'Aşağı iniyorsun, latteyi alıyorsun, kurye girişinden dolaşıp yeniden yirmi ikinci kata çıkıyorsun. Bu sefer turnikede seni durduran güvenlik “Randevu mu, teslimat mı” diye soruyor. İkisi de diyorsun.'],
      [N, 'Burak kapıyı açıyor. Seni görünce bir an donuyor. Sonra latteyi alıyor ve hiçbir şey olmamış gibi “Süper, teşekkürler” diyor. Bardağa dokunuyor. “Ilık” diyor. “Mükemmel.”'],
      [N, 'Kapı kapanmadan önce arkasındaki ekranı görüyorsun. Bir harita. Üstünde yüzlerce küçük nokta. Her nokta bir kurye. Bazı noktaların etrafında kırmızı bir halka.'],
      [N, 'Bir tanesinin üstünde bir isim yazıyor. Cemal D. Cemo. Halkanın içinde, kırmızı.'],
      [N, 'Uygulama teslimatı onaylıyor. Burak sana beş yıldız veriyor. Bir de yorum yazıyor: “Hızlı ve güler yüzlü. Potansiyel var.” Puanın bir milim kıpırdıyor. Dört virgül yetmiş beş.'],
      [N, 'Asansörde aynaya bakıyorsun. Bugün bir müdür sana hem rozet teklif etti hem de kahve siparişi verdi. Bu şehirde iki şey aynı anda olabiliyor. Bunu kimse sana okulda öğretmedi.']],
      next: 'c2' },

    c2: { set: 'ofis', on: ['cemo?grup_itiraz'], lines: [
      [N, 'Plazanın önünde Cemo bekliyor. Yedi motor yan yana. Ali alçılı koluyla bir kola içiyor. Güvenlik onlara üç kere “Burada durmayın” demiş, onlar üç kere “Biz de aileyiz” demiş.', 'grup_itiraz'],
      ['cemo', 'Ne dedi o ak ayakkabılı? Ne teklif etti? Bize de bir şey teklif edecekler mi, yoksa sadece seni mi seçtiler?', 'grup_itiraz'],
      [N, 'Plazanın önü boş. Cemo’nun grubu on birde gelecek. Sen motora binerken ekranda Cemo’dan bir mesaj beliriyor: “Nasıl geçti kardeşim? Bir şey dediler mi?” Cevap yazmıyorsun. Henüz.', 'grup_sessiz'],
      [N, 'Plazadan çıkıp Fıstık’ın yanına yürüyorsun. Yanındaki motor park yerinde başka bir kurye, başka bir uygulamanın yeşil çantasıyla, telefonuna bağırıyor: “Abi algoritma beni Sarıyer’e yolladı, ben Pendik’teyim!” Bütün uygulamalar aynı dili konuşuyor.'],
      [N, 'Yolda Kapıda bildirimi: “Saat 12.40. Saadet K. siparişi.” Hayır, dur. Yanlış okudun. Bildirim değil, senin kendi kurduğun hatırlatma. Dört aydır her gün çalan alarm.'],
      [N, 'Ama bugün Lezzet Durağı’nda Saadet Hanım’ın siparişi yok. Uygulamada yok. Telefonla da gelmemiş. Nazmi Usta mutfaktan seni arıyor.'],
      ['nazmi', 'Hoca sipariş vermedi. Dört aydır ilk defa. Telefonu da açmıyor. Aslanım, neredesin?'],
      [N, 'Bugün pazartesi. Saadet Hanım “Pazartesi bankaya gideceğim” demişti. “Sen gelme” demişti.'],
      [N, 'Telefonda yeni siparişler düşüyor. Uygulama: “Kabul oranına dikkat! Burak Bey’le görüşmeniz sonrası takibe alındınız.” Takip. Kapıcık bu sefer bir dürbünle bakıyor.']],
      ipucu: 'Bir sipariş verilmediğinde de bir şey söylenmiştir. Ama uygulama sadece verilen siparişleri sayar.',
      choices: [
        { t: 'Siparişleri reddet. Doğruca Saadet Hanım’ın kapısına.', to: 'c3', set: 'saadet_kos', guven: { puan: -1, saadet: +1 } },
        { t: 'İki siparişi teslim et, arada Saadet Hanım’ı ara.', to: 'c3', set: 'saadet_ara', guven: { puan: +1 } },
        { t: 'Tuba’yı ara: “Hamza’nın kuzeni o sokakta kapıcı mı? Bir baksın.”', to: 'c3', set: 'saadet_tuba' }] },

    c3: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Üç siparişi reddediyorsun. Uygulamada kabul oranın yüzde seksen dörde iniyor. Fıstık’la Kurtuluş’a uçuyorsun.', 'saadet_kos'],
      [N, 'İki teslimat. Arada üç kez arıyorsun. Saadet Hanım açmıyor. Üçüncüde hat meşgul. Biriyle konuşuyor. Kimle?', 'saadet_ara'],
      [N, 'Tuba beş dakika sonra arıyor. “Hamza’nın kuzeni dedi ki teyze sabah dokuzda takım elbiseli genç bir adamla taksiye binmiş. Adam kibarmış. Kolundan tutmuş.” Takım elbiseli, kibar. Yine kibar.', 'saadet_tuba'],
      [N, 'Sarı apartman. Dördüncü kat. Zili iki kere çalıyorsun. Ses yok. İçeriden sadece Pamuk’un miyavlaması. Uzun, telaşlı.'],
      [N, 'Karşı dairenin kapısı açılıyor. Saçları bigudili bir teyze başını uzatıyor. “Hoca sabah çıktı” diyor. “Yanında bir delikanlı vardı. Avukatıymış. Ben avukat görsem tanırım, öyle değildi.”'],
      [N, 'Merdivenin başında oturup bekliyorsun. Yirmi dakika. Kırk. Bir saat. Kapıda dört bildirim yolluyor, sen dördünü de görmezden geliyorsun.'],
      [N, 'Beklerken Kapıda’nın “Kurye Akademisi” videolarından biri otomatik açılıyor. Bir oyuncu, kask takmış, gülümsüyor: “Müşteri memnuniyeti bir gülümsemeyle başlar!” Arkasında güneşli, boş bir yol. İstanbul’da öyle bir yol yok.'],
      [N, 'Videoyu kapatıyorsun. Merdiven boşluğunda bir yerden radyo sesi geliyor, bir türkü. Bigudili teyzenin kapısı aralık. Seni izliyor. Sen de onun seni izlediğini izliyorsun.'],
      [N, 'Teyze sonunda kapıyı açıp bir tabak uzatıyor. İçinde iki dilim kek. “Bekleyen aç kalmasın” diyor. Bu mahallenin anayasası tek maddeden ibaret: kimse aç kalmasın.'],
      [N, 'Saat iki. Merdivenden ağır ağır ayak sesleri. Saadet Hanım. Elinde bir banka poşeti, poşetin üstünde bir bankanın logosu. Seni görünce duruyor. Yüzü bembeyaz.'],
      [N, 'Telefonunu kaptığın günden beri Saadet Hanım sana bakarken bir şey saklıyor. Şimdi o bakış daha sert.', 'telefon_al'],
      [N, 'Kâğıda “KAPATIN” yazdığın günden beri Saadet Hanım o kâğıdı cebinde taşıyor. Şimdi elini cebine götürüyor, sanki kâğıt hâlâ orada mı diye kontrol ediyor.', 'telefon_isaret'],
      ['saadet', 'Sen burada ne arıyorsun? Gel dedim mi? Gelme dedim. Neyse. Gir içeri. Merdivende oturma, komşular konuşur.'],
      [N, 'İçerisi aynı. Fotoğraflar, akide şekeri, dantel. Ama mutfak masasında bir yığın kâğıt, bankadan. Saadet Hanım poşeti masaya koyuyor ve hemen bir örtüyle kapatıyor.'],
      [N, 'Su içmek için buzdolabını açıyorsun. Saadet Hanım “Dur, ben vereyim” diyor ama geç kalıyor. Buzdolabının kapağında, mıknatısın altında bir not.'],
      [N, 'Titrek el yazısı: “Savcı Kemal Bey. Kimseye söyleme. Çarşamba banka, büyük para. Perşembe saat üç. Altınlar da. Görevli gelecek. Şifre: Ankara.”'],
      [N, 'Saadet Hanım arkanda duruyor. Notu gördüğünü görüyor. Mutfakta sadece buzdolabının vınlaması. Bir de Pamuk, kapının arkasında.']],
      ipucu: 'Bir not, bir mıknatıs ve bir kadının gözleri. Bazı kanıtlar bir telefona girer; bazıları ancak sorulunca anlam kazanır.',
      choices: [
        { t: 'Saadet Hanım bakmazken notun fotoğrafını çek.', to: 'c4', set: 'not_foto', delil: 'dolap_notu', guven: { saadet: -1 }, adim: 'k3_not.not' },
        { t: '“Görevli kim, Saadet Hanım? Perşembe kim gelecek?”', to: 'c4', set: 'not_sor', delil: 'dolap_notu', guven: { saadet: +1 }, adim: 'k3_not.not' },
        { t: 'Hiçbir şey deme. Notu hafızana yaz. Sonra Cengiz’i bul.', to: 'c4', set: 'not_cengiz' }] },

    c4: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım su bardağını almaya döndüğünde telefonunu kaldırıyorsun. Bir çıt. Fotoğraf. Saadet Hanım dönüyor. Telefonun cebinde. Kalbin ağzında.', 'not_foto'],
      [N, 'Saadet Hanım irkiliyor. Sonra yavaşça sandalyeye oturuyor. Gözlüğünü çıkarıp siliyor, siliyor, siliyor. Sonra konuşuyor, sesi ince.', 'not_sor'],
      ['saadet', 'Savcılıktan biri gelecek. Paramı ve altınlarımı koruma altına alacaklar. Hesabım temizlenince geri verecekler. Tutanak tutacaklar. Hepsi resmi.', 'not_sor'],
      [N, 'Notu bir kez okuyorsun. Bir kez daha. Ankara. Perşembe. Üç. Kafanın içine kazınıyor. Cengiz Ankara’da. Şifre Ankara. Dolandırıcı Saadet Hanım’ın hayatını iyi öğrenmiş.', 'not_cengiz'],
      [N, 'Saadet Hanım örtünün altındaki poşeti gösteriyor. Boş. Sadece birkaç kâğıt.'],
      ['saadet', 'Bugün çekemedim zaten. Memur kız sordu, “Bu kadar parayı ne yapacaksınız teyzeciğim?” dedi. Ben de torunuma ev alıyorum dedim. Torunum yok. İlk defa yalan söyledim. Kırk yıl öğrencilere yalan söylemeyin dedim.'],
      ['saadet', 'Kız dedi ki büyük para için önceden bildirmek gerekiyormuş. Çarşamba gel dedi. Çarşamba gideceğim.'],
      [N, 'Bankadaki memur bir şeyden şüphelenmiş. Ama sadece bir gün kazandırmış. Çarşamba. Sonra perşembe.'],
      [N, 'Saadet Hanım masanın üstüne bir kutu koyuyor. Kadife, eski, kenarları aşınmış. Açmıyor. Ama elini üstünde tutuyor, sanki ısıtıyormuş gibi.'],
      ['saadet', 'Bunlar Rauf’un bana aldıkları. Her evlilik yıldönümünde bir bilezik. Otuz sekiz yıl, otuz sekiz bilezik. Değil, bir kısmını sattık, bir kısmı kaldı. Savcı Bey dedi ki koruma altına almazsak örgüt bunları da alır.'],
      [N, 'Kutunun üstünde Saadet Hanım’ın eli titriyor. Bu bir para değil. Bu bir hayat. Bir de buzdolabının kapağında çarşamba ve perşembe.'],
      [N, 'Banka çarşamba. Perşembe saat üç. Senin elinde iki gün var. Bir de Saadet Hanım’ın sana hâlâ, zor da olsa, açılan bir kapısı.']],
      ipucu: 'Çarşambaya iki gün var. Saadet Hanım’a nasıl yaklaştığın, perşembe saat üçte kapının kime açılacağını belirleyebilir.',
      choices: [
        { t: '“Çarşamba bankaya ben de geleyim. Sadece yanınızda dururum.”', to: 'c4b', set: 'banka_birlikte', guven: { saadet: +1 } },
        { t: '“Siz istemeseniz de polise gideceğim. Kızarsanız kızın.”', to: 'c4b', set: 'banka_polis', guven: { saadet: -2, anne: +1 } },
        { t: 'Telefonda bir haber videosu aç. “Bakın, aynısı. Gerçek savcı para istemez.”', to: 'c4b', set: 'banka_ogret', guven: { saadet: +1 } }] },

    c4b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım uzun süre düşünüyor. Sonra “Kapıda dur” diyor. “İçeri girme. Memur kız seni görmesin. Ama kapıda dur.” Bir adım. Küçük ama bir adım.', 'banka_birlikte'],
      [N, 'Saadet Hanım ayağa kalkıyor, sana kapıyı gösteriyor. Hiç bağırmadan. Öğretmenlerin en korkuncu bağırmayanlardır. “Polise gidersen” diyor, “bir daha bu kapı açılmaz.”', 'banka_polis'],
      [N, 'Video oynuyor. Bir haber spikeri: “Kendini savcı olarak tanıtan dolandırıcılar yaşlıları...” Saadet Hanım izliyor. Sonra “Bu başka” diyor. “Benimki gerçek savcı.” Ama videoyu bir daha açmanı istiyor. İkinci kez izliyor.', 'banka_ogret'],
      [N, 'Kapıdan çıkmadan Saadet Hanım seni durduruyor. Kadife kutuyu açıyor. İçinde ince ince bilezikler, her birinin iç yüzüne bir yıl kazınmış. Bin dokuz yüz seksen yedi. Seksen sekiz. Seksen dokuz.', '!banka_polis'],
      ['saadet', 'Rauf matematikçiydi, romantik değildi. Ama her yıl aynı kuyumcuya giderdi, Kapalıçarşı’da. Aynı bileziği alırdı. Ben “Başka bir şey al” derdim. “Bu bir dizi” derdi. “Diziyi bozmayız.”', '!banka_polis'],
      [N, 'Saadet Hanım gülüyor. Uzun zamandır gülmemiş birinin gülüşü, paslı bir kapı gibi.', '!banka_polis'],
      ['saadet', 'Son bilezik iki bin on iki. Ondan sonra dizi bitti. Ama ben bilezikleri saymaya devam ediyorum. Her gece. Otuz sekiz olması lazım, yirmi dokuz tane var. Dokuzunu Rauf’un hastalığında sattık.', '!banka_polis'],
      [N, 'Dolandırıcı bu kutuyu biliyor muydu? Belki bilmiyor. Belki her yaşlı evinde böyle bir kutu olduğunu biliyor. Bu şehirde her yaşlının bir kadife kutusu vardır.', '!banka_polis'],
      [N, 'Pamuk masaya atlıyor, kutuyu kokluyor. Saadet Hanım kutuyu kapatıp göğsüne bastırıyor. “Perşembe” diyor, sana değil, kutuya. “Perşembe sizi koruyacaklar.”', '!banka_polis'],
      [N, 'Kapı arkandan kapanıyor. Zincir. Kilit. Bir kilit daha. Pamuk kapının arkasında bir kere miyavlıyor, sonra susuyor.', 'banka_polis'],
      [N, 'Merdivenlerden iniyorsun. Seksen iki basamak. Üçüncü katta bigudili komşu teyze kapısını aralamış, seni bekliyor. “Hocanın bir derdi var” diyor. “Sen biliyorsun. Ben de bilmek istiyorum.” Kapısını kapatıyor, cevabını beklemeden. Bu mahallede bir sır, bir merdivende bile duramıyor.']],
      next: 'g3sira' },

    c5: { set: 'kafe', on: ['nazmi', 'tuba', 'volkan', 'cemo'], lines: [
      [N, 'Akşamüstü beş. Lezzet Durağı’nın arka kapısı. Mutfakta bir kalabalık. Tuba bir tepsi lahmacun taşıyor, Nazmi Usta tezgâhta, Cemo bir köşede, plazadan dönmüş.'],
      [N, 'Ve Volkan. Kırmızı ceket. Yüzünde kocaman bir gülüş. Elinde bir tomar para, banknotlar yeni, kokusu buraya kadar geliyor.'],
      ['volkan', 'Bugün herkese lahmacun benden! Bebek odasının boyası alındı. Mavi. Esra pembe istiyordu ama doktor oğlan dedi. Hadi, yiyin, yiyin!'],
      [N, 'Cumartesi saat üçte Kurtuluş’ta iki bin liralık iş. Volkan’ın peşinden gidip o binayı görmüştün. İki sokak ötede. Şimdi o iki bin lira masada, lahmacun oluyor.', 'prim_volkan'],
      [N, 'Tuba’nın anlattığı Bomonti hikâyesi aklına geliyor. Yaşlı bir adam, bir zarf, plakasız bir araba. Volkan lahmacunu dürüyor ve gülüyor.', 'tuba_ogren'],
      [N, 'Cumartesi Volkan’ın telefonunda gördüğün mesajı Cemo’ya anlatmıştın. Cemo şimdi Volkan’a bakıyor, hiç konuşmuyor. Lahmacununa dokunmuyor.', 'prim_cemo'],
      ['nazmi', 'Eline sağlık Volkan. Hayırlı olsun. Ama söyle bakayım, bu kadar para avukat evrakından mı çıkar?'],
      ['volkan', 'Usta, modern dünya. Evrak dijitalleşti ama imza hâlâ kâğıtta. Biri taşıyacak. Ben taşıyorum.'],
      [N, 'Saadet Hanım’ın buzdolabındaki not gözünün önünde: “Görevli gelecek.” Volkan’ın telefonu masada, ekranı yukarıda. Bir Telegram bildirimi beliriyor. Görmüyorsun ne yazdığını. Ama Volkan hemen ters çeviriyor.'],
      [N, 'Cemo sana bakıyor. Nazmi Usta sana bakıyor. Tuba bir lahmacunu ağzına götürmüş, ısırmadan bekliyor. Herkes bir şey biliyor, ama kimse aynı şeyi bilmiyor.']],
      ipucu: 'Bir masada herkesin önünde sormak bir şeydir, kulağına eğilmek başka. Volkan’ın bu akşam neyi duyacağı, perşembe neyi yapacağını değiştirebilir.',
      sure: 8,
      choices: [
        { t: 'Herkesin önünde: “Volkan, o evrakı kimden alıp kime veriyorsun?”', to: 'c5b', set: 'volkan_yuz', guven: { cemo: +1 } },
        { t: 'Dışarı çağır. Sigara içmediğin hâlde “bir sigara” de.', to: 'c5b', set: 'volkan_ozel' },
        { t: 'Bir lahmacun al. Sus. Şimdilik.', to: 'c5b', set: 'volkan_lahmacun', guven: { puan: +1 }, varsayilan: true }] },

    c5b: { set: 'kafe', on: ['volkan', 'nazmi', 'tuba'], lines: [
      [N, 'Mutfak donuyor. Volkan’ın elindeki lahmacun havada kalıyor. Sonra yüzü kızarıyor. “Sana ne lan?” diyor. “Ben senin evrakına karışıyor muyum? Sen çorba taşı, ben evrak taşırım.”', 'volkan_yuz'],
      [N, 'Volkan paraları cebine tıkıp çıkıyor. Arka kapı çarpıyor. Nazmi Usta kepçeyi bir kere vuruyor. Tek vuruş. Yeter. Ama kime yeter, belli değil.', 'volkan_yuz'],
      [N, 'Arka kapının önünde Volkan’la iki kişisiniz. Sigara içmiyorsun. Volkan da içmiyor. İkiniz de duvara yaslanıp İstanbul’un akşam trafiğine bakıyorsunuz.', 'volkan_ozel'],
      ['volkan', 'Biliyorum ne soracağını. Bilmiyorum. Gerçekten bilmiyorum. Bir kanal var, iş atıyorlar. Adres veriyorlar. Kapıdan bir zarf ya da kutu alıyorum, bir arabaya veriyorum. Sormuyorum.', 'volkan_ozel'],
      ['volkan', 'Sorsam ne olacak? İşi başkasına verirler. Esra’nın doktoru da bedava değil.', 'volkan_ozel'],
      [N, 'Volkan’ın sesi bir an çatlıyor. Sonra toparlanıyor. “Bir şey olursa ilk ben bilirim” diyor. Ama sen artık emin değilsin, kimin ilk bileceğinden.', 'volkan_ozel'],
      [N, 'Lahmacunu dürüyorsun. Limon sıkıyorsun. Volkan gülüyor, sırtına vuruyor. “Bak, bu adam anlıyor” diyor. Cemo masadan kalkıp çıkıyor. Lahmacunun tadı yok.', 'volkan_lahmacun'],
      [N, 'Hamza bulaşıkhaneden başını uzatıyor, elinde köpüklü bir tencere. Hiçbir şey söylemiyor ama sana bir göz kırpıyor. Bu mahallede Hamza’nın göz kırpması bir ifade, bir tanıklık ve bir gizlilik sözleşmesi.'],
      [N, 'Tuba seni bulaşıkhanenin önünde yakalıyor. “Boğa” diyor, “bugün ay akrepte. Akrep sır saklar ama sır da akrebi sokar.” Ne demek istediğini anlamıyorsun. Galiba Tuba da anlamıyor.'],
      [N, 'Nazmi Usta önüne bir kâse çorba koyuyor. Kurye çorbası. Mercimek. Limonlu. Saadet Hoca’nın limonu.'],
      ['nazmi', 'Hocanın derdi ne, bilmiyorum. Sen biliyorsun. Bilen yük taşır. İç bunu. Yük taşıyan aç olmaz.', 'nazmiye_soyle'],
      ['nazmi', 'Hocanın derdi ne, söylemiyorsun. Söyleme. Ama çorbanı iç. Söylemeyen de aç olmaz.', '!nazmiye_soyle']],
      next: 'g3tuba' },

    c5c: { set: 'kafe', on: ['cemo'], lines: [
      [N, 'Dışarıda, kurye taburelerinin birinde Cemo oturuyor. Kaskı dizlerinin üstünde. Çay ocağından getirdiği bardak elinde soğumuş.'],
      [N, 'Yanına oturuyorsun. Bir süre ikiniz de konuşmuyorsunuz. Kurtuluş Caddesi’nden bir otobüs geçiyor, camlar titriyor.'],
      ['cemo', 'Sana hiç Hakan’ı anlattım mı? Anlatmadım. Kimseye anlatmam. Bugün anlatayım.'],
      ['cemo', 'Hakan benimle aynı gün başladı bu işe. Altı yıl önce. Adanalı değildi, Rizeliydi ama Adanalı gibi gülerdi. Üç yıl önce Dolmabahçe’de bir minibüs çarptı. Yağmurluydu.'],
      [N, 'Cemo bardağı iki elinin arasında çeviriyor. Çay soğuk, ama o ısınmak için tutmuyor bardağı. Tutacak bir şey lazım.'],
      ['cemo', 'Hakan’ın sigortası yoktu. O zamanki uygulamanın adı başkaydı, ama aynı uygulama. Bağımsız iş ortağı. Cenazesine şirketten bir çelenk geldi. Çelengin üstünde logo. Logolu çelenk, kardeşim.'],
      ['cemo', 'O gün dedim ki ben bu işi ya bırakacağım ya da değiştireceğim. Bırakamadım. Annem var, kız kardeşim okuyor. Değiştirmeye çalışıyorum. Kaskıma Hakan’ın adını yazdım, bak.'],
      [N, 'Kaskın iç tarafında, alnın değdiği yerde, keçeli kalemle yazılmış, yarısı silinmiş: “Hakan. Yavaş git.” Senin kaskındaki “Yavaş, Fıstık” etiketinin nereden geldiğini şimdi anlıyorsun.'],
      ['cemo', 'Ben sana yavaş git dedim, sen hiç yavaş gitmedin. Kimse gitmiyor. Uygulama yavaş gidene sipariş vermiyor. İşte mesele bu.'],
      [N, 'Cemo kalkıyor, kaskını takıyor. Gözlerinin içine bakmıyor, çünkü Cemo duygusal anlarda hep motorunun aynasına bakar. “Hadi” diyor. “Annen bekler. Benim annem de bekler. Bütün anneler bekler.”']],
      next: 'c6' },

    // Mini oyun (sıra): merdivenden inerken notun planını kafanda sırala.
    g3sira: { set: 'apartman', lines: [
      [N, 'Seksen iki basamak. Her basamakta notun bir kelimesi. Kafanda bir takvim kuruluyor, ama sayfalar karışık.']],
      ipucu: 'Dolandırıcının planı da bir teslimat rotası. Önce telefon, sonra banka, en son kapı.',
      oyun: { tur: 'sira', soru: '“Savcı Bey”in planını sırala. İlk adımdan başla.', hata: 3,
        kartlar: ['Gece telefon: “Ben Savcı Kemal Bey.”', 'Pazartesi bankada: “Torunuma ev alıyorum.”', 'Çarşamba: bankadan büyük para', 'Perşembe saat üç: altınlar da hazır', 'Kapıda “görevli”: “Şifre: Ankara.”'],
        sonucMetni: { dogru: 'Plan bir teslimat rotası gibi önünde duruyor. Son durak bir kapı. Kapıyı çalacak kişi bir kurye.', yanlis: 'Sayfalar karışıyor. Ama bir şey kesin: perşembe saat üç.' } },
      choices: [
        { t: 'Dolandırıcının planını çözdün. Son durak bir kapı.', to: 'c5', sonuc: 'dogru', adim: 'k3_not.plan' },
        { t: 'Planı kafanda toparlayamadın.', to: 'c5' }] },

    // Kasada Tuba: uzun, karşılıklı konuşma.
    g3tuba: { set: 'kafe', on: ['tuba'], lines: [
      [N, 'Lahmacun tepsileri boşalıyor. Kalabalık dağılıyor. Tuba kasanın arkasında, fişleri sayıyormuş gibi yapıp seni bekliyor.'],
      ['tuba', 'Kanka. Volkan’ın parası yeni. Yeni para kokar. Ben bilirim, bayramda dayım yeni para dağıtır.'],
      [N, 'Tuba burnunu kırıştırıyor. Bir dedektif gibi değil, bir kedi gibi.'],
      ['tuba', 'Bir de bugün Hoca sipariş vermedi. Hiç vermez mi? Her gün mercimek, küçük ayran. Bugün yok. Akrep bunu not eder.'],
      ['tuba', 'Hoca terazi bu arada. Ben sordum doğum gününü. Terazi denge ister. Hoca’nın dengesi bozuk bu hafta, yüzünden belli.'],
      [N, 'Tuba bunu çok ciddi söylüyor. Gülmek istiyorsun. Ama Tuba haklı. Burç yüzünden değil, gözlerinden.'],
      ['tuba', 'Sen bir şey biliyorsun. Yüzün öyle diyor. Söylemezsin, biliyorum. Ama ben gözümü nereye dikeyim, onu söyle.']],
      tepki: [
        { satir: 1, secenekler: [{ t: 'Yeni para kokar mı?', y: 0, ifade: 'saskin', cevap: 'Kokar! Mürekkep kokusu. Bir de yalan kokusu.' }, { t: '(gül)', y: 1, ifade: 'kahkaha' }, { t: 'Saçmalama Tuba.', y: -1, ifade: 'kizgin', cevap: 'Saçmalamıyorum, gözlem yapıyorum.' }] },
        { satir: 4, secenekler: [{ t: 'Terazi, demek.', y: 1, ifade: 'gulumse', cevap: 'Terazi. Bak sen de inanmaya başladın.' }, { t: '(başını salla)', y: 0 }, { t: 'Burçla olmaz bu iş.', y: -1, cevap: 'Olur kanka. Her işin bir burcu var.' }] }],
      ipucu: 'Tuba’nın gözü her yerde. Ona tek bir yer göster, oraya yapışır.',
      choices: [
        { t: '“Volkan’ın telefonuna bir mesaj düşerse adresi aklında tut.”', to: 'g3tuba2', set: 'g3_tuba_goz', adim: 'k3_yan.tuba' },
        { t: '“Perşembe için bir burç yorumu yap. Saat üç.”', to: 'g3tuba2', set: 'g3_tuba_burc' },
        { t: '“Sen gözlem yapmayı bırakıp ne olmak istiyorsun Tuba?”', to: 'g3tuba2', set: 'g3_tuba_hayal' }] },

    g3tuba2: { set: 'kafe', on: ['tuba'], lines: [
      ['tuba', 'Tamam. Akrep moduna geçiyorum. Volkan lahmacunu bitirmeden telefonu masaya koyar. Hep koyar. Ben de tepsiyle geçerim.', 'g3_tuba_goz'],
      [N, 'Tuba boş tepsiyi kaldırıp bir kalkan gibi göğsüne tutuyor. Gizli görev, Lezzet Durağı şubesi.', 'g3_tuba_goz'],
      ['tuba', 'Perşembe saat üç. Ay oğlakta. Oğlak inatçı. Kapı açılmamalı. Bunu ben söylemiyorum, gökyüzü söylüyor.', 'g3_tuba_burc'],
      [N, 'Gökyüzü ne derse desin, Tuba’nın cümlesinde doğru bir kelime var: kapı. Perşembe saat üçte o kapı açılmamalı.', 'g3_tuba_burc'],
      ['tuba', 'Ne olmak mı? Kimse sormaz bunu. Veri bilimci. Gülme. Yıldızlar da veri. Ben sadece eski usul tutuyorum.', 'g3_tuba_hayal'],
      [N, 'Gülmüyorsun. Bilgisayar mühendisliği üçüncü sınıf, donmuş bir kayıt. Tuba’nın hayaliyle seninki aynı binada, farklı katlarda.', 'g3_tuba_hayal'],
      ['tuba', 'Sen de bir şey ol ama. Kurye olarak kalma. Bunu dayım değil, ben söylüyorum.', 'g3_tuba_hayal'],
      [N, 'Nazmi Usta mutfaktan kepçeyi tencereye bir kere vuruyor. Tuba susuyor, ama sana göz kırpıyor. Akrep anlaşması imzalandı.']],
      next: 'c5c' },

    c6: { set: 'ev', on: ['anne'], lines: [
      [N, 'Akşam sekiz. Feriköy. Annen masayı kurmuş. Sana söz verdiği gibi. Kuru fasulye, pilav, turşu. Babanın en sevdiği. Babanın tabağı yok ama sandalyesi masada.'],
      ['anne', 'Gel otur. Ellerini yıkadın mı? Yıka. Motor yağı kokuyorsun. Kütüphanede motor yağı mı var?'],
      [N, 'Annen gülüyor ama gözleri gülmüyor. Kaşığını alıyor, sonra bırakıyor.'],
      [N, 'Cuma sabahı annene Saadet Hanım’dan bahsetmiştin. Annen şimdi ilk onu soruyor. “O teyze ne oldu?” Ona notu, bankayı, perşembeyi anlatıyorsun. Annenin kaşları çatılıyor.', 'anneye_saadet'],
      ['anne', 'Yalnız bırakma dedim, değil mi? Bırakmamışsın. Ama tek başına da yapma. Bu işler tek başına yapılmaz.', 'anneye_saadet'],
      ['anne', 'Sana bir şey söyleyeceğim. Hastanenin temizlik şirketi gece ofis temizliği için adam arıyor. Haftada üç gece. Nöbetten sonra. Başvurdum. Yarın başlıyorum.'],
      [N, 'Kaşık elinde donuyor. Nöbetten sonra. Yani annen sabah sekizde hastaneden çıkıp akşama kadar uyuyacak, sonra gece ofis silecek. Haftada üç gece.'],
      ['anne', 'Babanın kredisi. Biliyorsun. Bir de senin okul masrafların. Kitaplar, yemek. Sen okulunu bitir, ben hallederim. Ben bir şey demiyorum, sadece söylüyorum.'],
      [N, 'Senin okul masrafların. Senin olmayan okul masrafların. Kayıt dondurmuş birinin kitabı olmaz. Annen gece ofis silecek, senin yalanını beslemek için.'],
      [N, 'Annen ellerine bakıyor. Hasta bakıcı elleri. Tırnakları kısacık kesilmiş, parmak boğumları kızarık, sabundan, çamaşır suyundan, dezenfektandan. Gece ofis silmek bu ellere bir katman daha ekleyecek.'],
      ['anne', 'Baban fırında çalışırken ben evde dikiş yapardım. Hatırlıyor musun? Sen makinenin altında uyurdun. Tıkırtıyla uyurdun. Şimdi de öyle olacak. Ben tıkırdarım, sen uyursun.'],
      [N, 'Annen bunu gülerek söylüyor. Senin boğazında bir düğüm. Düğüm fasulyeden değil.'],
      [N, 'Masanın köşesinde bir zarf var. Üniversitenin logosu. Annen bunu fark ediyor, zarfı sana doğru itiyor.'],
      ['anne', 'Bu bugün geldi. Senin adına. Açmadım. Ben senin mektuplarını açmam. Baban açardı, ben açmam.'],
      [N, 'Zarf masada. Annen sana bakıyor. Annenin ek iş haberi masada. İkisi aynı masada, aynı fasulyenin yanında.']],
      ipucu: 'Bu masada bir zarf, bir ek iş, bir boş sandalye var. Söylediğin her cümle annenin uykusundan bir saat alır ya da ona bir saat geri verir.',
      choices: [
        { t: '“Anne, ek işe girme. Ben çalışıyorum. Daha fazla çalışırım.”', to: 'c7', set: 'anne_isme', guven: { anne: +1, puan: +1 } },
        { t: 'Zarfı al, çantana koy. “Tamam anne. Sağ ol.”', to: 'c7', set: 'anne_tamam', guven: { anne: -1 } },
        { t: 'Zarfı aç. Annenin önünde. “Anne, sana bir şey söylemem lazım.”', to: 'c7', set: 'anne_dogru', guven: { anne: +2 } }] },

    c7: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Annen sana uzun uzun bakıyor. “Daha fazla mı?” diyor. “Okulun?” Bir şey söylemiyorsun. Annen başını sallıyor. “Peki” diyor. “Bir ay. Bir ay sen çalış, ben bakarım. Sonra konuşuruz.” Bir ay. Annenin uykusu için bir ay.', 'anne_isme'],
      [N, 'Zarfı çantana koyuyorsun. Annen hiçbir şey demiyor. Fasulyesini bitiriyor, tabağını yıkıyor. Yatağa gitmeden önce babanın sandalyesini masanın altına itiyor. Bu akşam ilk defa.', 'anne_tamam'],
      [N, 'Zarfı açıyorsun. İçinde resmi bir yazı: “Kayıt dondurma süreniz bahar dönemi başında sona erecektir.” Annen okuyor. Bir kez. Bir kez daha. Yüzü değişiyor, ama kızgınlıkla değil.', 'anne_dogru'],
      ['anne', 'Dört ay. Dört aydır. Kütüphane. Motor yağı. Ben gerizekalı mıyım? Biliyordum. Bir yerde biliyordum. Ama bilmek istemedim.', 'anne_dogru'],
      [N, 'Annen kalkıp mutfağa gidiyor. Çay koyuyor. İki bardak. Biri önüne. Sonra oturup ellerini bardağına sarıyor. Kızmıyor. Ağlamıyor. Sadece “Anlat” diyor. Ve sen anlatıyorsun. Hepsini.', 'anne_dogru'],
      [N, 'Gece on bir. Odanda tavana bakıyorsun. Telefonun titriyor. Mesajlar arka arkaya.'],
      [N, 'Mert’ten: “Çatıda bir martıyı kaydettim. Bence o da senin gibi gece mesaisinde. Çarşamba stüdyoya gelir misin? Bir sahne var, motorlu biri lazım. Ücretli. Ciddiyim.”', 'cuma_mert'],
      [N, 'Mert’ten: “Cuma gelmedin. Sorun değil. Ama kayıt bekliyor. Çarşamba stüdyoya gelir misin? Bir sahne var, motorlu biri lazım. Ücretli.”', '!cuma_mert'],
      [N, 'Selin’den: “Fıstık İki bugün mamasını yedi. Kendi kendine. İlk defa. Bunu sana söylemem gerektiğini hissettim, nedenini bilmiyorum. Gece buradayım.”', 'selin_dikis'],
      [N, 'Selin’den: “Kahve makinesi hâlâ çalışıyor. Herkes bana teşekkür ediyor. Ben de onlara yarım mühendisi anlatıyorum. Gece buradayım.”', 'selin_kahve'],
      [N, 'Selin’den: “Elin nasıl? Bu bir veteriner sorusu. Başka bir şey değil. Gece buradayım.”', '!cuma_selin'],
      [N, 'Selin’den: “Kaçtın. Kaçanlar da geri gelir mi? Bu da bir veteriner sorusu.”', 'selin_kac'],
      [N, 'Odanın duvarında hâlâ birinci sınıftan kalma bir poster var: bir devre şeması, altında “Her sistem, içindeki en zayıf bağlantı kadar güçlüdür.” Kapıda’nın en zayıf bağlantısı kim? Sen mi, algoritma mı, Burak mı?'],
      [N, 'Çantanın içinde üniversitenin zarfı duruyor, açılmış ya da açılmamış. Masanın üstünde Saadet Hanım’ın “Merci” zarfları, bir lastikle toplanmış. Yirmi üç tane. Saymıştın. Neden saydığını bilmiyorsun.'],
      [N, 'İki mesaj, iki ekran ışığı. Bir de Burak’tan bir mesaj, en altta: “Teklifim cumaya kadar geçerli. Kaptan rozeti seni bekliyor.”']],
      ipucu: 'Gece yarısına bir saat var. Kime cevap verirsen o konuşma uzar; cevapsız kalan da bir cevaptır.',
      choices: [
        { t: 'Mert’e yaz: “Çarşamba gelirim. Ama motoru ben kullanırım.”', to: 'c8', set: 'mesaj_mert', guven: { mert: +1 } },
        { t: 'Selin’e yaz: “Gece neredeysen ben oradayım. Bu da bir kurye sorusu.”', to: 'c8', set: 'mesaj_selin', guven: { selin: +1 } },
        { t: 'İkisine de yazma. Telefonu kapat. Uyu.', to: 'c8', set: 'mesaj_yok', guven: { anne: +1 } }] },

    c8: { tel: { ad: 'Kuryeler Dayanışma', tur: 'grup' }, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Mert hemen cevap yazıyor: “Anlaştık. Kask getir. Ben limon getiririm.” Sonra bir ses kaydı: martı. Gerçekten bir martı. Sinir bozucu derecede güzel bir martı.', 'mesaj_mert'],
      [N, 'Selin üç dakika sonra cevap yazıyor: “Bu kurye sorusu değil.” Bir dakika sonra: “Ama cevap evet.” Bir dakika sonra: “Bu da veteriner cevabı değil.”', 'mesaj_selin'],
      [N, 'Telefonu kapatıyorsun. Ama uyuyamıyorsun. Saat on ikide kalkıp mutfağa gidiyorsun. Annenin odasının ışığı yanık. Kapıyı aralıyorsun. Annen uyuyor, elinde bir dua kitabı.', 'mesaj_yok'],
      [N, 'Gece biri on geçe telefonu tekrar açıyorsun. Grup kaynıyor. Cemo bir mesaj sabitlemiş:'],
      ['cemo', 'Kardeşlerim. Bugün plazaya yedi kişi gittik. Bizi içeri almadılar. Kırk kişiyiz artık. Yarın gece on birde Karaköy iskelesi. Herkes gelsin. Bir karar vereceğiz.'],
      ['cemo', 'Bir şey daha. Bugün birine “Kaptan Kurye” teklifi yapılmış. Grubu ispiyonlasın diye. Kim olduğunu biliyorum, söylemeyeceğim. Ama bilin ki aramızda kulak var.'],
      [N, 'Cemo kimden bahsediyor? Senden mi? Burak bu teklifi kaç kişiye yaptı? Grubun içinde kaç kişi şu an aynı ekrana bakıp aynı soruyu soruyor?'],
      [N, 'Burak’ın teklifini ve kaydı grupla paylaşabilirsin. Kırk iki dakikalık “Aile Toplantısı.” Ama Burak senin kaydettiğini anlar.', 'burak_kayit'],
      [N, 'Burak’ın teklifini düşüneceğini söylemiştin. Şimdi o düşünce grubun içinde, Cemo’nun mesajının altında, kendi adını arıyor.', 'burak_dusun'],
      [N, 'Grupta birisi Cemo’ya soruyor: “Abi hesabın nasıl? Sen de takipte misin?” Cemo cevap vermiyor. Sadece bir yüz ifadesi gönderiyor, omuz silken bir adam. Cemo’nun bu resmi gönderdiği hiç görülmemiştir.'],
      ['ali', 'Ben Sivas’tan bağlanırım. Kolum alçıda ama telefonum değil. Biri canlı yayın açsın.'],
      [N, 'Ali’nin mesajının altına on beş kişi kalp bırakıyor. Kolu kırılınca uygulamanın ona attığı bandajlı Kapıcık bildirimini hepsi hatırlıyor.'],
      ['volkan', 'Ben gelmem. İskelede toplanıp ne olacak? Uygulama bizi bir tuşla kapatır. Ben ayın sonunu görmek istiyorum.'],
      ['cemo', 'Volkan, sen gelmezsen gelme. Ama bir gün sana da lazım olacak bu grup. O gün kapı açık olacak.'],
      [N, 'Yarın gece on bir, Karaköy iskelesi. Perşembe saat üç, Kurtuluş. İkisinin arasında bir çarşamba ve bir banka.']],
      ipucu: 'İskeleye gitmek bir yüz göstermektir. Gitmemek de bir yüz. Burak’a söylemek ise iki yüz.',
      choices: [
        { t: 'Gruba yaz: “Yarın iskeledeyim.”', to: 'c9', set: 'iskele_evet', guven: { cemo: +1, puan: -1 } },
        { t: 'Yazma. Yarın akşam nöbetçi eczanelere teslimat var, para iyi.', to: 'c9', set: 'iskele_hayir', guven: { puan: +1 } },
        { t: 'Burak’a özelden yaz: “Yarın iskelede toplantı var.” Sonra telefonu kapat.', to: 'c9', set: 'iskele_burak', guven: { puan: +2, cemo: -2 } }] },

    c9: { set: 'ev', mood: 'safak', on: [], lines: [
      [N, 'Mesajı gönderiyorsun. Cemo bir saniye sonra bir sesli mesaj atıyor. Açıyorsun. Sadece gülüyor. Sonra “Kardeşimmm” diyor. Sonra yine gülüyor. Sesli mesajın tamamı bu.', 'iskele_evet'],
      [N, 'Yazmıyorsun. Grup senin adın olmadan akmaya devam ediyor. Otuz bir kişi “varım” diyor. Otuz bir isim. Seninki yok. Bunu kimse sormuyor. Ama Cemo’nun gözü sayıyor, biliyorsun.', 'iskele_hayir'],
      [N, 'Mesajı gönderiyorsun. Burak bir dakika içinde cevap yazıyor: “Harika aksiyon. Ailemize hoş geldin Kaptan.” Bir rozet resmi. Telefonu kapatıyorsun. Ekran kararıyor. Yüzün ekranın camında. Tanıyamıyorsun.', 'iskele_burak'],
      [N, 'Uyuyamıyorsun. Gece boyunca Cemo’nun kaskındaki yazı aklından çıkmıyor. Hakan. Yavaş git. Bir de Burak’ın ekranındaki kırmızı halka. Cemal D.'],
      [N, 'Saat dört. Annen ofis temizliğine bu hafta başlamıyor, ama yine de erkenden uyanmış. Mutfaktan çay kokusu geliyor. Annenin uykusuzluğu da bu evin bir alışkanlığı.'],
      [N, 'Kapıcık sabaha karşı bir bildirim gönderiyor: “Haftalık puan raporun hazır!” Açıyorsun. Kurye Skoru. Kabul oranı. Müşteri yıldızları. Bir de yeni bir satır: “Topluluk katılımı.”'],
      [N, 'Topluluk katılımı. Bu satır önceki raporlarda yoktu. Yanında bir renk var. Yeşil mi kırmızı mı, karanlıkta seçemiyorsun. Gözlerin yorgun.'],
      [N, 'Topluluk katılımı. Bir uygulama, sokakta kiminle çay içtiğini de mi sayıyor artık? Mühendis tarafın cevabı biliyor. Konum verisi, grup üyelikleri, aynı noktada aynı saatte duran telefonlar. Hepsi bir tablo. Tablo da bir karar.'],
      [N, 'Pencereden Feriköy’ün sokaklarına bakıyorsun. Aşağıda Fıstık’ın sele kılıfı çiğden ıslanmış. Sabah altı. Bugün salı. Yarın çarşamba. Banka günü.'],
      [N, 'Masada annenin bıraktığı not: “Ellerini yıka. Motor yağı kokma. Kütüphane kokmasan da olur.” Not yeni. Dün geceki konuşmadan sonra yazılmış. Annenin espri yapması ender bir olay. Hava durumu gibi bir şey.', 'anne_dogru'],
      [N, 'Masada annenin bıraktığı not: “Kahvaltını et. Kütüphanede aç kalma.” Kütüphane kelimesinin altı çizili değil. Ama kalemin bastırdığı yer, kâğıdı biraz yırtmış.', '!anne_dogru'],
      [N, 'Tam ayakkabılarını bağlarken grupta bir mesaj patlıyor. Ali yazıyor, kolu alçıda olan Ali.'],
      [N, 'Mesaj tek satır: “Cemo abinin hesabı kapatılmış. Sabah dörtte. Sebep: topluluk kurallarının ihlali.”'],
      [N, 'Altında bir ekran görüntüsü. Cemo’nun uygulaması. Kırmızı bir kutu. “Hesabınız kalıcı olarak devre dışı bırakılmıştır. Biz bir aileyiz.” Altında Kapıcık, kanatlarını kapatmış, el sallıyor.']],
      son: true,
      gelecek: 'Gelecek bölüm: Yağmur Primi. Altı yıllık bir kurye bir gecede silindi, İstanbul’a sağanak geliyor ve Kapıda yağmur bonusunu ikiye katlıyor. Çarşamba bankanın kapısında bir yaşlı kadın, kalın bir zarf ve ona dışarıdan bakan biri.' }
  }
};
