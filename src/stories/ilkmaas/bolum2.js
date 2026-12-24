import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 2: "Üçüncü Fikir"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ofis (ofis; gece 'gece' ışığı), kafe (Köşe Kahve), ev (ev), iskele (Karaköy iskelesi, gece).
// Okunan 1. bölüm bayrakları: slogan_cesur / slogan_guvenli / slogan_ortak, kaan_itiraz / kaan_kabul / kaan_saka,
//   mezarlik_ac / mezarlik_sor, arda_konus / arda_tanimaz / arda_kac, merdiven_yaris / merdiven_birlikte,
//   kpss_canta / kpss_birak / kpss_baba, anneye_durust / anneye_yalan / anneye_sus, gec_kal / eve_git, nurten_dinle, ogle_kedi.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   ucuncu_sus / ucuncu_kagit / ucuncu_yok      Kaan'a üçüncü slogan
//   feride_nine / feride_genc / feride_tat      Feride Hanım'a soru
//   fikir_tolga / fikir_kaan / fikir_defne      "Demini Bekle" fikrini ilk kime anlattın
//   kpss_kayit / kpss_ertele / kpss_ret         KPSS başvurusu
//   arda_fikir / arda_sir / arda_parlak         Arda'ya Yalınkat'tan söz ettin mi
//   kredi_takim / kredi_ben / kredi_defne       fikrin kimin adına yazıldığı
//   yazici_gordu / defneyle_oku / kaana_cay     baskı gecesi (yazici_gordu: yazıcı ekranında "misafir" yazısını gördün)
//   hata_ustlen / hata_inkar / hata_saka        "Yalnıkat" hatası
//   gece_kaan / gece_arda / gece_ev             gecenin sonu
// Kanon: Tolga baskı gecesi 19.50'de "yeğenimin doğum günü" deyip çıkar. Basılan dört kopya toplanıp imha edilir; dördü de tam.
//   Hata yalnızca basılı v3'te var; Kaan dosyada düzeltir (v4), v4 hiç basılmaz.

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR: g2soguk soğuk açılış (perşembe gecesi, yazıcı) -> f0 · g2ara Feride Hanım gelmeden ofisi topla (ara; ofis plakası)
//   g2tolga çay ocağında Tolga (uzun konuşma) · g2sira sunum sayfalarını sırala (sıra) · f8 süreli karar (varsayılan: eve git).
//   Yeni bayraklar (sonraki bölümler kullanmaz): g2_tolga_merdiven / g2_tolga_kupa / g2_tolga_sus
export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['İlk gün seksen altı basamak çıktın. Kaan’ın kırmızı kalemi sloganına “satmaz” dedi.'],
    ['Defne’yle merdiveni birlikte çıktınız.', 'merdiven_birlikte'],
    ['Kaan’ın alt çekmecesinde yüzlerce “satmaz” kâğıdı gördün.', 'mezarlik_ac'],
    ['Köşe Kahve’de Arda karşına çıktı. Hâlâ tilki çiziyor.', 'arda_konus'],
    ['Köşe Kahve’de Arda karşına çıktı. “Tanışıyor muyuz?” dedin.', 'arda_tanimaz'],
    ['Annene doğruyu söyledin: üç ay deneme, iki stajyer, bir kadro.', 'anneye_durust'],
    ['Annene “kadrolu” dedin. Yalan dolmanın içinde kaldı.', 'anneye_yalan']],
  gorevler: [
    { id: 'i2_fikir', ad: 'Üçüncü fikir', alt: 'Çay Ocağı sunumu pazartesi. Kaan iki fikri beğenmedi, üçüncüsünü bekliyor.',
      adimlar: [{ id: 'oda', ad: 'Feride Hanım gelmeden ofisi topla' }, { id: 'sir', ad: 'Ajansın fikrini dışarıda konuşma' }, { id: 'kredi', ad: 'Fikrin hakkını paylaş' },
        { id: 'sira', ad: 'Sunumu sıraya koy' }, { id: 'hata', ad: 'Hatanın arkasında dur' }], gerek: 3,
      odul: { guven: { defne: +1 }, not: 'Defne sana daha çok güveniyor · ipucu: basılı kopya ile ekrandaki dosya aynı değil.' } }],
  nodes: {
    g2soguk: { set: 'ofis', mood: 'gece', soguk: true, lines: [
      [N, 'Perşembe gecesi. Boş bir ofiste bir yazıcı homurdanıyor. Brif üstünden inmiş, uzaktan izliyor.'],
      [N, 'Kâğıtlar birer birer düşüyor. Yedinci sayfada bir kelime yanlış yazılmış. Kimse fark etmiyor.'],
      [N, 'Henüz.'],
      [N, 'O sayfa üç gün sonra başka bir ajansın masasında olacak. Ama bu sabah daha bir fikrin bile yok.']],
      next: 'f0' },

    // Mini oyun (ara): müşteri gelmeden ofisi topla.
    g2ara: { set: 'ofis', lines: [
      [N, 'Selma Hanım’ın sesi ofisin bir ucundan öbür ucuna: “Feride Hanım on dakikaya burada. Bu ofis toplansın!”'],
      [N, 'Kaan laptopuna gömülmüş, Tolga kayıp, Defne kendi masasını üç kere silmiş. Toplama işi sende.']],
      ipucu: 'Müşteri neyi görmemeli? Ajansın sırlarını ve kedisini.',
      oyun: { tur: 'ara', soru: 'Feride Hanım gelmeden ne kaldırılmalı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'buyuk_saksi', ad: 'Büyük saksının arkası', t: 'Saksının arkasında buruşuk “satmaz” kâğıtları. Bir müşteri bunları görürse ajans gerçekten satmaz. Çekmeceye.' },
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', t: 'Toplantı masasının tam ortasında Brif. Feride Hanım’ın oturacağı yerde. Kediyi kucaklayıp çıkarıyorsun; Brif buna razı değil.' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Kolonda Tolga’nın yazısı: “Asansör yoktur, umut vardır.” Müşteri gülebilir de, kaçabilir de. Söküyorsun.' },
          { yer: 'saksi', ad: 'Pencere önündeki saksı', bos: true, t: 'Nurten Abla’nın kaktüsü. “Sulamayın.” Sulamıyorsun. Hayatta kalmayı öğreniyorsun.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Karaköy’den bir vapur geçiyor. Feride Hanım belki o vapurda. Belki değil. Toplamaya devam.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda yine kedi tüyü. Bunu toplamanın yolu yok. Bu ofisin halısı Brif’in halısı.' }],
        sonucMetni: { tamam: 'Kâğıtlar çekmecede, kedi kapının dışında, tabela söküldü. Ofis on dakikalığına ciddi bir ajans.', eksik: 'Asansörsüz merdivenden ayak sesleri geliyor. Ofis yarı toplu. Brif hâlâ masada.' } },
      choices: [
        { t: 'Ofisi müşteriye hazırladın.', to: 'f1', sonuc: 'tamam', adim: 'i2_fikir.oda' },
        { t: 'Ofisi yarım topladın.', to: 'f1' }] },

    // Uzun, karşılıklı konuşma: çay ocağında Tolga.
    g2tolga: { set: 'ofis', on: ['tolga'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme çırak. Kupa kırıldı, ben yapıştırdım, şimdi ikimiz de çatlağız.' }, { t: '(gülümse)', y: 0 }, { t: 'Yeni kupa alın.', y: -1, ifade: 'saskin', cevap: 'Yeni kupa mı? Yeğenimi de yenileyeyim mi?' }] },
      { satir: 9, secenekler: [{ t: 'İnanıyorum.', y: 1, cevap: 'İnanma. Dene. Seksen altı basamak, seksen altı fikir.' }, { t: '(sus)', y: 0 }, { t: 'Asansör daha iyi.', y: -1, cevap: 'Asansörde fikir gelmez. Müzik gelir. Kötü müzik.' }] }],
      lines: [
      [N, 'Feride Hanım gidince ofis bir balon gibi sönüyor. Çay ocağında Tolga yapıştırılmış kupasına çay dolduruyor.'],
      ['tolga', 'Çırak, gel. Çay ocağı müşterisinden sonra çay ocağında çay içilir. Gelenek.'],
      [N, '“Kupanın çatlağından çay sızıyor” diyorsun.'],
      ['tolga', 'Sızar. Dokuz yıldır sızıyor. Ben de dokuz yıldır siliyorum. Bir çeşit evlilik.'],
      [N, 'Tolga kupanın dibini peçeteyle siliyor, gerçekten bir eşi siler gibi özenle.'],
      ['tolga', 'Kaan üçüncü fikri istedi değil mi? Hep üçüncüyü ister. İlk ikisini öldürmek için.'],
      [N, '“Sen üçüncü fikirleri nereden bulursun?”'],
      ['tolga', 'Merdivenden. Kırk ikinci basamakta bir fikir gelir, altmışıncıda gider. Seksen altıda yine gelir. Hep aynı fikir ama.'],
      [N, '“Aynı fikir mi?”'],
      ['tolga', 'Aynı fikir, başka kılıkta. İnsanlar da öyle. Aynı adam, başka ceket.'],
      [N, 'Tolga çayını üflüyor. Bir an susuyor, bakışları yazıcıya kayıyor. Sonra yine gülümsüyor.'],
      ['tolga', 'Neyse. Ben çok konuştum. Kaan duyarsa “Tolga yine felsefe yaptı” der. Sen ne diyorsun?']],
      ipucu: 'Tolga her şeyi bir hikâyeye bağlar. Hangi hikâyesini sorduğun onu açar.',
      choices: [
        { t: '“Bu akşam merdivenden birlikte inelim. Fikir avına.”', to: 'g2tolga2', set: 'g2_tolga_merdiven' },
        { t: '“Kupayı yeğenin mi yapıştırdı, sen mi?”', to: 'g2tolga2', set: 'g2_tolga_kupa' },
        { t: 'Bir şey deme. Çayını iç.', to: 'g2tolga2', set: 'g2_tolga_sus' }] },

    g2tolga2: { set: 'ofis', on: ['tolga'], lines: [
      ['tolga', 'Olur. Ama ben inerken konuşurum, çıkarken susarım. Nefes meselesi.', 'g2_tolga_merdiven'],
      [N, 'Tolga kupasıyla sana kadeh kaldırır gibi yapıyor. Çatlaktan bir damla daha sızıyor.', 'g2_tolga_merdiven'],
      ['tolga', 'Ben. Bir akşam oturdum, iki saat. Yeğenim hiç bilmedi kırıldığını. Bilmesine gerek yok.', 'g2_tolga_kupa'],
      [N, 'Tolga bunu söylerken kupayı iki eliyle tutuyor. Bir sırrı tutar gibi.', 'g2_tolga_kupa'],
      [N, 'Çayını içiyorsun. Tolga da içiyor. Bazen iki kişinin aynı anda susması en iyi toplantıdır.', 'g2_tolga_sus'],
      [N, 'Ofisin öbür ucundan Kaan’ın sesi geliyor: “Üçüncü fikir!” Tolga göz kırpıyor: “Merdiven.”']],
      next: 'f2' },

    // Mini oyun (sıra): sunumun sayfaları.
    g2sira: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Saat dokuz. Kaan çıktıları masaya fırlatıyor: “Sayfalar karışık. Sabaha basılacak. Sırala.”']],
      ipucu: 'Bir sunum hep aynı yoldan yürür: kim, ne derdi var, ne öneriyoruz, nasıl görünecek, kaça patlayacak.',
      oyun: { tur: 'sira', soru: 'Çay Ocağı sunumunun sayfalarını sırala.', hata: 3, kartlar: [
        'Kapak: Çay Ocağı', 'Sorun: gençler beklemeyi sevmiyor', 'Fikir: Demini bekle', 'Film taslağı: bir çay, beş dakika', 'Afişler ve sosyal medya', 'Bütçe'],
        sonucMetni: { dogru: 'Kaan sayfalara bakıyor, bir şey demiyor. Kaan’ın bir şey dememesi bir alkıştır.', yanlis: 'Bütçe kapaktan önce. Kaan “Müşteri önce faturayı görürse kaçar” diyor.' } },
      choices: [
        { t: 'Sunumu sıraladın.', to: 'f6', sonuc: 'dogru', adim: 'i2_fikir.sira' },
        { t: 'Sunumu Kaan’a bıraktın.', to: 'f6' }] },
    f0: { set: 'ofis', bolum: 'Bölüm 2 · Üçüncü Fikir', on: ['kaan'], lines: [
      [N, 'Sabah sekiz yirmi dokuz. Kaan’ın masasının önündesin ve Kaan direkt soruyor: üçüncü hâl nerde?'],
      [N, 'Ofis daha uyanmamış. Brif yazıcıda, kuyruğu burnunda. Kaan’ın bardağında bugün tek kelime var: “Duble.” Demek bugün konuşmak serbest.'],
      [N, 'Dün gece uyuyamadın. Önce Kaan’ın mesajı, sonra 01.12’de Arda’nın “Uyudun mu?”su. Kaan’a “Tamam” yazdın, Arda’ya hiçbir şey. Ya da yazıp sildin. Aynı şey değil mi? Değil.'],
      [N, 'Dünkü cümlen aklında: kırık olmayan tek şey sabah çayı. Kaan kaba ama akılda kalıcı demişti. Bu sabah gözü cebindeki kâğıtta.', 'slogan_cesur'],
      [N, 'Dünkü cümlen düzgündü, sigorta reklamı gibiydi. Bu sabah cebinde öyle bir şey yok. Gece üçte yazıp iki kere karaladığın, biraz yaralı bir cümle var.', 'slogan_guvenli'],
      [N, 'Dün Defne’yle birlikte yazmıştınız, bugün tek başınasın. Defne kulaklık takmış, sana bakmıyor. Ama kulaklıktan tek nota sızmıyor. Yani dinliyor.', 'slogan_ortak'],
      [N, 'Dün Kaan’a niye satamadığını sormuştun, o da söylemişti: söyle, sonra sus. Bugün ilk defa deneyeceksin. Susmak kâğıt üstünde kolay.', 'kaan_itiraz'],
      [N, 'Dünkü “Annene selam” yazılı kâğıt masasının köşesinde. Atmamış. Kaan için bu neredeyse müzeye koymak demek.', 'kaan_saka'],
      [N, 'Çekmecedeki kâğıdının arkasındaki cümle hâlâ kafanda: “Üçüncü fikri bekle.” Kaan okuduğunu bilmiyor sanıyor. Sen de bilmiyormuş gibi yapıyorsun.', 'mezarlik_ac'],
      [N, 'Dün gece çekmeceyi sormuştun. Bu sabah Kaan’ın bakışı bir milim yumuşak. Mikroskopla bakınca görülecek kadar.', 'mezarlik_sor'],
      ['kaan', 'Üçüncü hâl. Getirdin mi?'],
      [N, 'Cebinde üç saatlik uykuyla yazılmış üç kelime var. İyi mi? Bilmiyorsun. Kaan elini uzatmıyor, bekliyor.']],
      ipucu: 'Kaan dün bir şey öğretti. Onu bugün uygulayan, onun aklında kalır. Uygulamayan da kalır, başka türlü.',
      choices: [
        { t: 'Kâğıdı açmadan söyle: “Bu ocak bizi bekliyor.” Sonra sus.', to: 'f0b', set: 'ucuncu_sus', guven: { kaan: +1 } },
        { t: 'Kâğıdı masasına bırak. Okusun.', to: 'f0b', set: 'ucuncu_kagit' },
        { t: '“Üçüncüsü henüz yok. Ama yolda.”', to: 'f0b', set: 'ucuncu_yok', guven: { defne: +1 } }] },

    f0b: { set: 'ofis', on: ['kaan', 'tolga'], lines: [
      [N, 'Söylüyorsun ve susuyorsun. Kaan’ın parmakları kıpırdamıyor. İçinden biri “bir şey de, bir şey de” diye bağırıyor. Demiyorsun. Hayatının en uzun beş saniyesi.', 'ucuncu_sus'],
      ['kaan', 'Bizi bekliyor. Ocak. Bizi bekliyor.', 'ucuncu_sus'],
      [N, 'Kaan cümleni bir daha tekrarlıyor. Dudağının kenarı kıpırdıyor, kırmızı kalem cebinden çıkmıyor. Onun dilinde bu ayakta alkış.', 'ucuncu_sus'],
      [N, 'Kâğıdı bırakıyorsun. Kaan okuyor: “Bu ocak bizi bekliyor.” Kalemin kapağını açıp kâğıdın üstünde tutuyor. Sonra kapatıyor. Çizmiyor.', 'ucuncu_kagit'],
      ['kaan', 'Çizmedim. Ama söyleseydin daha iyiydi. Kâğıt her zaman biraz ölüdür.', 'ucuncu_kagit'],
      [N, 'Kaan bir süre sana bakıp omuz silkiyor. “Dürüst” diyor. “Bu ofiste nadir bulunur. Yolda olanı bekleriz. Ama yol uzun değil.”', 'ucuncu_yok'],
      [N, 'Kapı açılıyor, önce simit kokusu, sonra Tolga. Sesi yine ofisin yarısını tek başına dolduruyor.'],
      ['tolga', 'Günaydın! Bugün susamlı ve susamsız, iki çeşit. Çıraklar, size susamlı, çünkü yeni başlayanın dişi sağlam olur.'],
      [N, 'Tolga Kaan’ın masasına da simit bırakıyor. Kaan teşekkür etmiyor, Tolga beklemiyor. Aralarında eski bir sessizlik var, iki komşunun ortak duvarı gibi.'],
      [N, 'Tolga kupasına çay dolduruyor, yine gövdeden tutuyor, sana göz kırpıyor.'],
      ['tolga', 'Üçüncüye kadar gittin mi çırak? Gittin, yüzünden belli. Aferin. Bugün bir şey olacak, ben bilirim. Kavanoz kokusundan bilirim.'],
      [N, 'Dokuzu çeyrek geçe Selma Hanım geliyor, kapıda terliklerini giyiyor. Arkasında elinde karton kutuyla bir kadın var.']],
      next: 'g2ara' },

    f1: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'defne'], lines: [
      [N, 'Kırklarının ortasında bir kadın: lacivert ceket, sıkı topuz, bilekte kocaman bir saat. Gülmüyor ama göz kenarındaki çizgiler bir zamanlar çok güldüğünü söylüyor.'],
      ['selma', 'Feride Hanım. Yalınkat Çay’ın pazarlama müdürü. Brifi kendisi getirmek istedi. Kâğıtla değil. Kutuyla.'],
      [N, 'Herkes Demlik’e geçiyor, toplantı odasının adı bu. Ortada yuvarlak masa, üstünde gerçek bir demlik. Feride Hanım kutuyu açıyor: on iki ince belli bardak, bir paket çay, bir termos.'],
      [N, 'Kimseye sormadan herkese çay dolduruyor. Seninkini koyarken bir an gözüne bakıyor.'],
      ['feride', 'Altmış yıl. Dedem bu çayı Rize’de, bir yamaçta, kendi elleriyle topladı. Babam fabrikayı kurdu. Ben de şimdi bu çayı yirmi yaşındaki birine satmaya çalışıyorum. Ve o yirmi yaşındaki kişi bana “çay annemin içeceği” diyor.'],
      [N, 'Bardağı koklayıp bir yudum alıyor, sonra hepinize tek tek bakıyor. Sizi demliyor gibi.'],
      ['feride', 'Rakamlar şunu söylüyor: yirmi beş yaş altı, kahveyi seçiyor. Soğuk, buzlu, pipetli, adı yabancı. Çay evde kalıyor, annede kalıyor. Ben çayı evden çıkarmak istemiyorum. Ben gençleri eve getirmek istiyorum. Çayın başına.'],
      ['feride', 'Bir şey daha. Parlak Reklam’ı da dinleyeceğim. Onlar büyük, onlar hızlı. Siz küçüksünüz. Küçük olanın tek şansı, büyüğün göremediğini görmek.'],
      [N, 'Selma Hanım başını sallıyor, Kaan’ın çenesi kalkıyor. Tolga bardağını bırakırken bardak tabağa çarpıyor. Herkes o sesi biraz fazla duyuyor.'],
      [N, 'Kaan not almıyor, dinliyor. Defne mavi nota karınca harfleriyle yazıyor. Tolga bardağını iki eliyle tutmuş, buharına bakıyor.'],
      [N, 'Feride Hanım parmağıyla bardağın kenarında bir tur atıyor ve cam incecik bir ses çıkarıyor.'],
      ['feride', 'Sorusu olan var mı? Stajyerler. Siz. Sizin yaşınızdakiler için yapıyoruz bunu. Bir şey sorun bana. Gerçek bir şey.'],
      [N, 'Bütün masa sana dönüyor. Defne’nin kalemi duruyor, Kaan’ın parmakları donuyor. Çaydan ıslak toprak kokusu geliyor. Sınav sorusu kokusu.']],
      ipucu: 'Bir müşteri sorusundan çok, kimin neyi sorduğunu hatırlar. Sorunun nereye baktığı, fikrinin nereye bakacağını söyler.',
      choices: [
        { t: '“Dedenizin yamacında ilk demlenen çay nasıl kokardı?”', to: 'f1b', set: 'feride_nine', guven: { kaan: +1 } },
        { t: '“Gençler çaydan değil, beklemekten mi kaçıyor sizce?”', to: 'f1b', set: 'feride_genc', guven: { defne: +1 } },
        { t: 'Soru sorma. Çayından bir yudum al, gözlerini kapat.', to: 'f1b', set: 'feride_tat' }] },

    f1b: { set: 'ofis', on: ['feride', 'kaan', 'tolga'], lines: [
      [N, 'Feride Hanım’ın yüzü açılıyor, göz kenarındaki çizgiler geri geliyor.', 'feride_nine'],
      ['feride', 'Yağmur. Yağmurdan sonra çıkan toprak. Dedem çayı demlerken hep pencereyi açardı. “Çay dışarıyı da içine almalı” derdi. Bunu kimse sormadı bugüne kadar.', 'feride_nine'],
      [N, 'Feride Hanım uzun uzun sana, sonra Defne’ye, sonra Kaan’a bakıyor.', 'feride_genc'],
      ['feride', 'Beklemekten. Evet. Çay beş dakika demlenir. Kahve otuz saniyede elinizde. Bunu hiç böyle düşünmemiştim. Beklemek. Belki de beklemek kötü bir şey değildir?', 'feride_genc'],
      [N, 'Bir yudum alıp gözlerini kapatıyorsun. Önce acı, sonra yumuşak bir şey. Açtığında Feride Hanım sana bakıp ilk defa gülümsüyor.', 'feride_tat'],
      ['feride', 'İşte. Bunu istiyorum. Birinin gözlerini kapatmasını. Kimse artık bir şey içerken gözlerini kapatmıyor.', 'feride_tat'],
      [N, 'Toplantı bitiyor. Feride Hanım bardakları kutuya geri dizerken bir tanesini, seninkini, masada bırakıyor. “Hediye” diyor. “Ajansa değil. Sana.”'],
      [N, 'Kapıda Selma Hanım’la tokalaşıyor. “Yedi hafta” diyor. “Parlak’ı da dinleyeceğim. Ama önce sizden bir ön sunum isterim. Gelecek cuma.”'],
      [N, 'Kapı kapanınca Kaan kollarını kavuşturup Haliç’e bakıyor.'],
      ['kaan', 'Bir hafta. Ön sunum. Herkes fikir getirsin. Kavanoza atmayın. Doğrudan bana getirin. Ya da kime güveniyorsanız ona.'],
      [N, 'Feride Hanım’ın bıraktığı bardağa bakarken kafanda bir şey oturuyor: beklemek, beş dakika, demlenmek. Herkes her şeyi otuz saniyede istiyor. Ya beş dakika beklemek?'],
      [N, 'Daha slogan değil, bir his. İki kelime ağzında dönüyor: “Demini bekle.” Peki bunu kime söyleyeceksin?']],
      next: 'g2tolga' },

    f2: { set: 'ofis', on: ['tolga', 'kaan', 'defne'], lines: [
      [N, 'Öğlene kadar fikir büyüyor: bir gencin elinde ince belli bardak, masada ters çevrilmiş telefon, beş dakika. Ekranda sayaç değil, bardakta koyulaşan renk.'],
      [N, 'Birine anlatmazsan patlayacaksın. Ama kime?'],
      [N, 'Tolga her zamanki gibi kâğıda karalıyor. Göz göze geliyorsunuz: “Ne var çırak, yüzün fikir kokuyor.”'],
      [N, 'Kaan kulaklıkta, ekranında rakamlar. Yanına gidip “Bir fikrim var” desen ya kırmızı kalemi çıkarır ya hiç çıkarmaz. İkisi de ayrı korkunç.'],
      [N, 'Defne panoya not diziyor: “Hız.” “Buz.” “Pipet.” “Anne.” O da fikir arıyor. Seninkini duysa vazgeçer mi, yoksa daha sıkı mı rakip olur?'],
      [N, 'Bi dakka. Ofiste fikri herkes duyarsa, kimin fikri olduğu da tartışmaya açılır. Bunu da düşün.'],
      [N, 'Merdivende yarıştığın Defne bugün sana günaydın demedi. Skoru unutmamış.', 'merdiven_yaris'],
      [N, 'Defne’nin pembe notu hâlâ cebinde: “Ortak?” Soru işareti cevap bekliyor.', 'merdiven_birlikte'],
      [N, 'Nurten Abla seni izliyor. Dün dediği aklında: Kaan, Tolga’nın üstüne terfi etti. Burada fikir, kime söylediğine göre büyür ya da küçülür.', 'nurten_dinle'],
      [N, 'Brif bacağına sürtünüyor, dünkü pirinci unutmamış. Kaan kaşını kaldırıyor, sekiz yıllık istatistik bozuldu çünkü.', 'ogle_kedi'],
      [N, 'Elinde Feride Hanım’ın bardağı. Bir fikir ilk kime söylenirse biraz da onun olur. Bunu kimse öğretmedi ama biliyorsun.']],
      ipucu: 'Bir fikrin ilk dinleyeni, onun ilk sahibi gibidir. Bu sahiplik ileride sana dönebilir; iyi ya da kötü.',
      choices: [
        { t: 'Tolga’ya git. “Abi, bir dinler misin?”', to: 'f2t', set: 'fikir_tolga' },
        { t: 'Kaan’ın kulaklığına dokun. “İki kelimem var.”', to: 'f2k', set: 'fikir_kaan', guven: { kaan: +1 } },
        { t: 'Defne’nin panosuna yeni bir not iğnele: “Demini bekle.”', to: 'f2d', set: 'fikir_defne', guven: { defne: +1 } }] },

    f2t: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Tolga’nın masası ofisin en dağınığı: kâğıt yığınları, eski dergiler, simit poşeti ve tozlu bir plaket: “Yılın Metni.”'],
      [N, 'Tolga kalemi bırakıp bütün yüzüyle dinliyor. Bir kere bile araya girmiyor. Tolga için bu oruç tutmak gibi bir şey.'],
      [N, 'Bitirince susuyor, sonra masaya bir vuruyor, kupa zıplıyor, çay taşıyor.'],
      ['tolga', 'Bu o. Çırak, bu o! Demini bekle. Beş dakika. Kahve otuz saniye, çay beş dakika; ama beş dakika senindir. Telefon ters, dünya ters, bir tek çay düz. Vay be.'],
      [N, 'Önüne bir kâğıt çekip fikrini senin ağzından bir daha dinliyor, her kelimeyi yazıyor. Altına kendi eklemeleri: “Telefonu ters çevir.” “Beş dakikalık sessizlik.” “Demlik saat.”'],
      ['tolga', 'Bunu Kaan’a ben götürmeyeyim; sen götür. Ama önce ben bir cilalayayım. Yarın sabah sana bir sayfa getiririm. Senin fikrin, benim sözlerim. Anlaştık mı?'],
      [N, 'Elleri havada, slogan söylüyor, siliyor, yine söylüyor. On yıl önceki plaketin parıltısı gözlerinde.'],
      [N, 'Kâğıdı kalın, kahverengi defterine koyuyor. Sonra kupayla şerefe yapıyor. Tabii gövdeden tutarak.'],
      [N, 'İçinde tuhaf bir hafiflik var. Ama fikir artık iki yerde: senin kafanda ve Tolga’nın defterinde. Bunu bir kenara yaz.']],
      next: 'f3' },

    f2k: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Kaan kulaklığı çıkarıp bekliyor. İki kelime söylüyorsun: “Demini bekle.” Sonra susuyorsun. İkinci sefer daha az acıtıyor.'],
      [N, 'Kaan bir şey demiyor. Ekrana, sana, cama bakıyor.'],
      ['kaan', 'Açıkla. Bir dakika. Bir cümle fazla olursa keserim.'],
      [N, 'Açıklıyorsun: beş dakika, ters telefon, koyulaşan renk. Bir dakikayı on saniye geçiyorsun, Kaan kesmiyor. Kaan’ın kesmediği on saniye ofiste efsane olur.'],
      ['kaan', 'Bu iyi. Bunu kimseye söyleme. Bir hafta. Ön sunuma kadar. Bunu senden başkası duymadı, ben duydum. İkimiz biliyoruz. Bırak öyle kalsın.'],
      [N, 'Kaan kırmızı kalemle bir kâğıda yazıyor: “Demini bekle.” Ne çizgi var ne K. Kâğıdı katlayıp kendi cebine koyuyor. Mezarlığa değil, cebine.'],
      [N, 'Yüzünde yeni oyuncak almış çocuk ifadesi bir an beliriyor, hemen siliniyor.'],
      [N, 'Masana dönerken ensende bir sıcaklık var. Kaan’ın bakışı mı, güneş mi? İkisine de itirazın yok.']],
      next: 'f3' },

    f2d: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Notu Defne’nin “Hız” notunun karşısına iğneliyorsun. Defne uzun uzun bakıyor, sonra “Hız”ı söküp buruşturuyor.'],
      ['defne', 'Bu seninki mi? Demini bekle? Herkes hız diyor, sen bekle diyorsun. Bu ya çok aptalca ya da çok iyi.'],
      [N, 'Defne panosunu baştan diziyor, senin notunu ortaya koyup etrafını kendi notlarıyla çeviriyor: “Telefon.” “Sessizlik.” “Anne.”'],
      ['defne', 'Biliyor musun, bunu bana söylememen gerekirdi. İkimizden biri kalacak. Ben olsam kimseye söylemezdim. Ama söyledin. Bu ya aptallık ya da...'],
      [N, 'Cümlesini bitirmiyor. Yeşil bir nota yazıp masana yapıştırıyor: “Ortak. Bu sefer ben soruyorum.”'],
      [N, 'Panonun önünde yan yanasınız, Defne’nin omzu omzuna değiyor, çekmiyor. Kulağının arkasına kalem sıkıştırıp unutmuş. Söylemiyorsun.'],
      [N, 'Defne kulaklığı takıyor ve bu sefer gerçekten müzik açıyor. Sesi sana kadar geliyor.']],
      next: 'f3' },

    f3: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'On iki buçuk, telefon titriyor. Annen. Her gün on iki buçukta. Atom saatleri annene bakıp ayar yapıyor valla.'],
      [N, 'Mutfağa geçip açıyorsun. Annenin sesi taşıyor, arkada babanın radyosu.'],
      [N, 'Nurten Abla’nın kulağı mutfakta. Bu ofiste duvarların kulağı yok, Nurten Abla var.'],
      ['anne', 'Kabı açtın mı? Hepsini yedin mi? Bugün kaç kişi yedi? Anlatma, anladım. Dinle şimdi. KPSS başvurusunun son günü cuma. Bu cuma. Dayın her şeyi ayarlamış, sen yalnızca internetten gir, kaydol. Yarım saat.'],
      [N, 'Dün annene deneme süresini söylemiştin. Sesinde “ben demiştim” yok ama bir “üç ay sonra ne olacak” var.', 'anneye_durust'],
      [N, 'Dün annene kadrolu olduğunu söylemiştin. Şimdi “kadrolusun ama yine de kaydol” diyor. Yalanın üstüne bir sıra tuğla daha.', 'anneye_yalan'],
      [N, 'Dün annene hiçbir şey söylememiştin. Bugün daha çok konuşuyor, susulanın boşluğunu dolduruyor.', 'anneye_sus'],
      [N, 'Kitap hâlâ çantanda. Sen unuttun sanıyorsun, omzun unutmadı.', 'kpss_canta'],
      [N, 'Baban kitabı masadan alıp komodinine götürmüş. Annen söylerken sesi kırık: “Baban çözüyor. Senin yerine.”', 'kpss_birak'],
      [N, 'Annen kitabın gazetenin arasından çıktığını dayına da anlatmış. Dayın gülmemiş. Tapuda mizah dilekçeyle istenir.', 'kpss_baba'],
      ['anne', 'Bak, ben bir şey demiyorum. Reklamda kal, sevdiysen kal. Ama bir kapı da açık dursun. Devlet kapısı kapanmayan kapıdır. Kaydol, gir, gir girme, puanın olsun elinde.'],
      [N, 'Kapıda elinde boş kupayla Nurten Abla. Çay doldurmaya gelmiş ama doldurmuyor, dinliyor. Göz göze gelince omuz silkiyor. Saklamıyor bile.'],
      [N, 'Kulağında annen, yüzünde Nurten Abla’nın bakışı. İki cephe birden.']],
      ipucu: 'Bir başvuru formu yalnızca bir form değil; annenin gece rahat uyuması, belki de seninki. Ama bir gün o kapıdan geçmek isteyip istemediğine de karar vermen gerekecek.',
      choices: [
        { t: '“Tamam anne. Akşam kaydolurum.”', to: 'f3b', set: 'kpss_kayit', guven: { anne: +1 } },
        { t: '“Düşüneyim anne. Cumaya kadar söylerim.”', to: 'f3b', set: 'kpss_ertele' },
        { t: '“Kaydolmayacağım anne. Burada kalmak istiyorum.”', to: 'f3b', set: 'kpss_ret', guven: { anne: -1, kaan: +1 } }] },

    f3b: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Annen yumuşuyor. “Aferin. Akşam beraber doldururuz. Baban da bakar, gözlüğünü bulursa.” Telefon kapanıyor.', 'kpss_kayit'],
      [N, 'Annen “Düşün” diyor. “Ama cumadan sonra düşünecek bir şey kalmaz.” Telefon kapanıyor, kafanda bir saat tik taklamaya başlıyor.', 'kpss_ertele'],
      [N, 'Annen uzun süre susuyor. Sonra sadece “Peki” diyor. Bu evde en ağır kelime “peki”dir. Telefon kapanıyor.', 'kpss_ret'],
      ['nurten', 'Annen mi? Her gün on iki buçuk. Benimki de öyleydi. Yirmi altı yıl önce, ilk gün. “Muhasebe ne kızım, öğretmen ol.” Öğretmen olmadım. Annem hâlâ küs. Şaka. Değil.'],
      [N, 'Nurten Abla kupasını dolduruyor. Kupada solmuş bir fotoğraf: okul önlüğü, iki örgü, eksik ön diş. Baktığını görüp kupayı sana çeviriyor.'],
      ['nurten', 'Kızım. Şimdi otuz yaşında, Almanya’da. Mühendis. Annem razı oldu ona; torun mühendis olunca kız muhasebeci olsa da olur, dedi. Böyle işte bu aileler. Biri kapıdan girer, biri pencereden.'],
      [N, 'Lokum uzatıyor. Bu ofiste lokum, dedikodunun giriş bileti.'],
      ['nurten', 'Bak, sana bir şey söyleyeyim. Ben bir şey demiyorum ama... Kaan ile Tolga dün gece bir kavga ettiler. Merdivende. Ben çıkarken duydum. Tolga “Bu müşteri benim de müşterim” diyordu. Kaan bir şey demedi. Kaan hiç bir şey demez zaten, insanı öyle deler.'],
      [N, 'Lokum ağzında eriyor. Nurten Abla’nın gözü Tolga’nın boş masasında, kupası orada.'],
      ['nurten', 'Ben aşağı iniyorum. Örgümü bitireceğim. Sen de in istersen. Köşe Kahve’nin yeni barmeni, diyorlar, bardaklara tilki çiziyor. Kime çiziyor acaba? Ben bir şey demiyorum.'],
      [N, 'Nurten Abla bilmiş bilmiş gülümsüyor. Biliyor mu, yoksa olta mı atıyor? Bu ofiste kim neyi biliyor, en zor soru bu.']],
      next: 'f4' },

    f4: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve öğlen tıklım tıklım. Makine tıslıyor, tezgâhın arkasında yeşil önlük dönüp duruyor.'],
      [N, 'Arda seni görünce donuyor. Süt taşıyor, fark etmiyor. Bir baristanın sütü taşırması, cerrahın neşteri düşürmesi gibi.'],
      ['arda', 'Geldin. Sütlü, şekersiz, çok sıcak.'],
      [N, 'Dün ona gülümsemiştin. Bugün tezgâhta bir peçete var, üstünde tilki, patisinde küçük bir çay bardağı.', 'arda_konus'],
      [N, 'Dün “Tanışıyor muyuz?” demiştin. Bugün bardağına isim yazmamış, soru işareti koymuş. Noktası tilki burnu.', 'arda_tanimaz'],
      [N, 'Dün kahveni almadan kaçmıştın. Bugün bardağın sen gelmeden hazır. Her öğlen hazırlıyor olabilir mi? Hem sevin hem kork.', 'arda_kac'],
      [N, '01.12’deki mesajına cevap vermedin. Arda bir şey demiyor ama parmakları bardakta bir saniye fazla kalıyor.'],
      ['arda', 'Bir şey diyeceğim, kızma. Akşamları Parlak Reklam’a çizim yapıyorum. Storyboard. Kare kare reklam taslağı. Para iyi. Bugün bir mail geldi: “Yalınkat Çay için hazırlık.” Sizin ajans da mı giriyor?'],
      [N, 'Bunu süt köpüğü kadar hafif söylüyor ama gözü sende. Bekliyor.'],
      [N, 'Cebindeki fikir ağırlaşıyor. Arda iki yıl bütün sırlarını bilen kişiydi. Şimdi rakip ajansa çizim yapıyor. Hayat bazen fazla dizi gibi.'],
      [N, 'Eskişehir’de bir yurt odasında ona bütün hayallerini anlatmıştın: reklam, İstanbul, kendi ajansın. O da kendininkileri: çizgi roman, küçük bir stüdyo, bir köpek.'],
      [N, 'Makine yine tıslıyor, sipariş bekleyen var, Arda kıpırdamıyor. Ne diyeceksin?']],
      ipucu: 'Bir sır, kimle paylaşıldığına göre değil, kimin kulağına gidebileceğine göre ağırlaşır. Arda’ya ne kadar güveniyorsun?',
      choices: [
        { t: 'Anlat. “Demini bekle. Bir çay, beş dakika.” Ona güveniyorsun.', to: 'f4b', set: 'arda_fikir', guven: { arda: +1 } },
        { t: '“Ajans işi, konuşamam.” Kibarca gülümse.', to: 'f4b', set: 'arda_sir', adim: 'i2_fikir.sir' },
        { t: 'Soruyu çevir: “Parlak sana ne çizdiriyor peki?”', to: 'f4b', set: 'arda_parlak', guven: { arda: -1, kaan: +1 } }] },

    f4b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Anlatıyorsun. Arda’nın eli kendiliğinden peçeteye gidiyor: koyulaşan bir bardak, yanında ters telefon.', 'arda_fikir'],
      ['arda', 'Bu güzel. Bu çok sen. Sen hep beklerdin. Otobüsü, yağmurun dinmesini, benim... neyse. Bunu kimseye söylemem. Parlak’a hiç söylemem. Söz.', 'arda_fikir'],
      [N, 'Peçeteyi katlayıp veriyor, bir de söz. İki yıl önce otogarda da söz vermişti. Tutmuş muydu? Hatırlamıyorsun.', 'arda_fikir'],
      [N, 'Arda başını sallıyor. “Haklısın. Ben de söylemezdim.” Ama gözünde küçük bir kırgınlık var. Eskiden ona hava durumunu bile anlatırdın.', 'arda_sir'],
      [N, 'Bardağına ağzında fermuar olan bir tilki çiziyor. İstemeden gülüyorsun, o da gülüyor.', 'arda_sir'],
      [N, 'Arda’nın yüzü kapanıyor, sonra omuz silkiyor. “Kare kare ne derlerse. Bir bardak, bir genç, bir sahil. Henüz fikirleri yok. Bir yerden fikir bekliyorlar.”', 'arda_parlak'],
      ['arda', 'Bana casus muamelesi yapma {ad}. Ben kahve yapıyorum. Akşamları çizim yapıyorum. Kiramı ödüyorum. O kadar.', 'arda_parlak'],
      [N, 'Ofise dönüyorsun. Seksen altı basamak. Kırk üçüncüde durup bardaktaki çizime bakıyorsun.'],
      [N, 'Arda’ya ne kadar güveniyorsun? İki yıl önce düşünmeden cevap verirdin. Şimdi cevap yerine bir basamak daha çıkıyorsun.']],
      next: 'f5' },

    f5: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Pazartesi. Ön sunuma dört gün var. Demlik’te herkes toplanmış, pano fikir dolu, her kâğıt bir raptiyede idamını bekliyor.'],
      [N, 'Kaan kırmızı kalemle panoda tur atıyor. Defne’nin “Buz”u gidiyor, Tolga’nın “Anneanne çayı” gidiyor. Kalem bugün hasatta.'],
      [N, 'Sonra bir kâğıdın önünde duruyor. Üstünde iki kelime var: “Demini bekle.”'],
      [N, 'Kaan bu kâğıdı cuma akşamı, herkes gittikten sonra kendi eliyle iğnelemişti; senin söylediğin iki kelime, onun el yazısıyla.', 'fikir_kaan'],
      [N, 'Kâğıt Tolga’nın el yazısıyla, altında onun satırları: “Telefonu ters çevir. Beş dakikalık sessizlik.” Köşede “T.” Ama ilk iki kelime senin ağzından çıkmıştı.', 'fikir_tolga'],
      [N, 'Kâğıt Defne’nin panosundan, yeşil bir not ama yazı senin. Defne buraya kendisi taşımış, yanına da kendi notunu iğnelemiş: “Ortak.”', 'fikir_defne'],
      ['kaan', 'Bu. Ön sunumda bununla gidiyoruz. Demini bekle. Ana fikir bu. Geri kalanını bunun etrafına kuracağız. Kimin fikri bu?'],
      [N, 'Herkes susuyor. Selma Hanım kapıda, gözlüğünü burnuna indiriyor. Bunu sadece bir şeyi gerçekten görmek istediğinde yapar.'],
      [N, 'Tolga abi gibi gülüp bakıyor: “Söyle çırak.” Defne kalemini sıkıyor, Kaan kalemin kapağını parmağında döndürüyor. Herkes bir şey bekliyor, ama herkes başka bir şey.'],
      ['selma', 'Burada fikirler kimsenin değildir, derim hep. Ama kadroya bir kişi alınacak. Kimin fikri olduğu, kâğıda kimin adıyla yazılacağı... Bu sefer önemli. Söyleyin.'],
      [N, 'Panonun önündeki kâğıt pencereden gelen rüzgârla hafifçe kıpırdıyor. İki kelime; senin iki kelimen. Ya da artık hepinizin.']],
      ipucu: 'Bir fikre adını yazdırmak seni görünür kılar. Görünür olmak bu ofiste hem kalkan hem hedef.',
      choices: [
        { t: '“Takımın fikri. Ben yalnızca ilk iki kelimeyi söyledim.”', to: 'f5b', set: 'kredi_takim', guven: { defne: +1 }, adim: 'i2_fikir.kredi' },
        { t: '“Benim fikrim. Adımı yazın.”', to: 'f5b', set: 'kredi_ben', guven: { kaan: +1, defne: -1 } },
        { t: '“Defne’yle birlikte geliştirdik. İki adımızı yazın.”', to: 'f5b', set: 'kredi_defne', guven: { defne: +2, kaan: -1 }, adim: 'i2_fikir.kredi' }] },

    f5b: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Selma Hanım gözlüğünü kaldırıyor. “Takım. İyi. Ama ilk iki kelimeyi kimin söylediğini de hatırlarım.” Tolga göz kırpıyor, Kaan başını sallıyor.', 'kredi_takim'],
      [N, 'Kaan kâğıdın köşesine kırmızıyla senin adını yazıyor. Defne kalemi masaya biraz sert bırakıyor. Tolga’nın gülüşü bir an sönüyor, sonra yine yanıyor, ama daha kısık.', 'kredi_ben'],
      ['selma', 'Cesaret. Kaan’ın en sevdiği şey. Benim de. Ama cesaret yalnız da bırakır insanı. Bilerek yap.', 'kredi_ben'],
      [N, 'Defne şaşkın şaşkın bakıyor. Kaan kâğıda iki ad yazıyor, seninkini ve Defne’ninkini, araya bir artı.', 'kredi_defne'],
      ['kaan', 'İki stajyer bir kadro. Birlikte fikir. İlginç. Selma Hanım’a kolay gelmeyecek bu.', 'kredi_defne'],
      [N, 'Kaan görevleri dağıtıyor: Tolga metinler, Defne araştırma, sen görsel akış, sunumu Kaan toplayacak. Perşembe akşamı herkes kalacak: son prova, son baskı.'],
      [N, 'Dört gün böyle geçiyor: sabah simit, öğlen annenin araması, akşam Demlik’te uzayan ışıklar.'],
      [N, 'Bu hafta her gece kalıyorsun. Annen tabağını artık buzdolabına bırakıyor, üstünde not: “Isıt. Soğuk yeme.” Notlarla yönetilen bir ev.', 'gec_kal'],
      [N, 'İlk akşam eve gitmiştin, bu hafta gidemiyorsun. Baban saat yedide sofraya oturuyor ve boş kalacağını bile bile senin sandalyeni masaya doğru itiyor.', 'eve_git'],
      [N, 'Çarşamba gecesi on biri geçiyor, Demlik’te bir sen bir Kaan kaldınız. Masada soğumuş çaylar, karalanmış kâğıtlar.']],
      next: 'f5c' },

    f5c: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan ayaklarını masaya uzatmış, ceketsiz. Siyah tişörtünün omzunda küçük bir delik var. Demek o da insanmış.'],
      ['kaan', 'Bir şey sorayım mı? Neden reklam? Annen memur olmanı istiyor, biliyorum. Nurten Abla anlattı. Nurten Abla her şeyi anlatır.'],
      [N, 'Çocukken reklamlar başlayınca herkes mutfağa giderdi, sen kalırdın. Otuz saniyede bir hikâye. Bunu kimseye anlatmadın.'],
      [N, 'Anlatıyorsun. Kaan gülmüyor, dinliyor; ayaklarını masadan indirip öne eğiliyor ve lambanın ışığı şimdi yüzünün tamamına düşüyor.'],
      ['kaan', 'Ben de kalırdım. Babam kanalı değiştirirdi, ben ağlardım. Reklam yarıda kaldı diye. Annem “Bu çocuk deli” derdi. Haklıydı.'],
      [N, 'Bir an ikiniz de gülüyorsunuz. Sonra gülüş sönüyor ve yerine başka bir şey geliyor; bir sessizlik, ama boş değil, dolu dolu.'],
      [N, 'Kaan’ın gözü seninkinde biraz fazla kalıyor. İlk gece çekmeceyi sormuştun. Şimdi cevabın devamını söyleyecek gibi.', 'mezarlik_sor'],
      ['kaan', 'Geç oldu. Eve git. Yarın son gün. Ve... iyi iş çıkarıyorsun. Bunu söylemem gerekmiyordu. Söyledim. Unut.'],
      [N, 'Unutmuyorsun. Merdivenden inerken her basamakta bir kez daha duyuyorsun: iyi iş çıkarıyorsun. Seksen altı kez, ve hiçbirinde eskimiyor.'],
      [N, 'Ve perşembe akşamı geliyor. Saat yedi buçuk, sunum bitti: otuz iki sayfa. Kaan ekranın önünde sayfaları son kez çeviriyor.']],
      next: 'g2sira' },

    f6: { set: 'ofis', mood: 'gece', on: ['kaan', 'tolga', 'defne', 'nurten'], lines: [
      [N, 'Perşembe akşamı, ön sunumdan önceki son gece. Nurten Abla ceketini giyip kapıda bir dönüyor: kim kaldı, kim gidiyor, hepsini aklına yazıyor.'],
      ['nurten', 'Puantaja yazıyorum ha! Kim kaçta çıktı, turnike söyler zaten. Yalan yazmayın, Selma Hanım okur. İyi akşamlar çocuklar.'],
      [N, 'Merdivenden sesi geliyor: “Brif’e mama koydum, bir daha koymayın, şişmanlıyor!” Brif mamaya bakıyor, sonra yazıcıya. Yazıcıyı seçiyor.'],
      [N, 'Kaan pencereyi aralıyor, kâğıtlar kıpırdıyor. Pervaza bir martı konuyor, içeri bakıyor, sunumu beğenmemiş gibi uçup gidiyor.'],
      ['defne', 'Annem üç kez aradı. Babam bir kez. Babamın bir kez araması annemin on kez aramasına eşit. Eczanede sıra var, diyor. Ben de burada sıra var, dedim. Kapattı.'],
      [N, 'Kaan pencereyi kapatıyor. Saat yedi buçuk. Herkes yorgun, herkes aç, kimse kalkmıyor.'],
      [N, 'Defne gülerek söylüyor ama termosun kapağını açıp kapatıp duruyor. Herkesin evinde bir kitap, bir eczane, bir kapı var demek.'],
      [N, 'Kapı kapanıyor ve Brif yazıcının üstünde uyuyor. Kaan, Tolga, Defne ve sen: dört kişi, otuz iki sayfa, bir gece.'],
      ['tolga', 'Ben basayım bunu. Kâğıtta okumadan olmaz. Dört kopya. Her birimize. Kaan?'],
      ['kaan', 'Bas. Ama dört. Fazla değil. Bu fikir bu odadan çıkmayacak. Okuyup imha edeceğiz. Ben dijitalde düzeltirim.'],
      [N, 'Tolga dosyayı yazıcıya gönderiyor. Saat 19.42. Brif’i kucaklayıp yere bırakıyor, sırtı size dönük basıyor.'],
      [N, 'Yazıcı homurdanıp sayfaları düşürüyor, sıcak kâğıt kokusu yayılıyor. Tolga başında, sırtı size dönük, sayfaları topluyor.'],
      [N, 'Defne kalemi elinde ilk kopyayı bekliyor. Kaan ekranın önünde yorgun gözlerle Haliç’e bakıyor, pencerede kendi yansımasıyla göz göze.'],
      [N, 'Yazıcı uzun süre çalışıyor: dört kopya, otuz iki sayfa. Biraz fazla mı uzun sürdü? Hesap yapmaya üşeniyorsun. Ama bu saati aklında tut.']],
      ipucu: 'Bir akşamın sıradan anları, bir gün sıradan olmayacak. Nerede durduğun, neyi gördüğün demek.',
      choices: [
        { t: 'Kalk, Tolga’ya yazıcıda yardım et.', to: 'f6b', set: 'yazici_gordu' },
        { t: 'Defne’nin yanına geç. İlk kopyayı birlikte okuyun.', to: 'f6b', set: 'defneyle_oku', guven: { defne: +1 } },
        { t: 'Mutfaktan iki çay getir, birini Kaan’a bırak.', to: 'f6b', set: 'kaana_cay', guven: { kaan: +1 } }] },

    f6b: { set: 'ofis', mood: 'gece', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Yazıcının yanına gidiyorsun. Tolga sayfaları zımbalıyor ve seni görünce gülüyor, ama eli istemsizce sayfaların üstüne kapanıyor.', 'yazici_gordu'],
      [N, 'Yazıcının ekranı bir saniye yanıyor: “Kullanıcı: misafir. İş: 5 / 5.” Sonra kararıyor. Beş mi? Dört kopya değil miydi?', 'yazici_gordu'],
      ['tolga', 'Kâğıt sıkıştı bir kere, baştan bastım bir tane. Tutma çırak, sıcaktır. Al, bu senin kopyan.', 'yazici_gordu'],
      [N, 'Sandalyeni Defne’nin yanına çekiyorsun, ilk kopyayı birlikte çeviriyorsunuz. Defne’nin kalemi her sayfada bir yere dokunuyor: bir virgül, bir boşluk, kaçak bir harf.', 'defneyle_oku'],
      ['defne', 'Sen görsellere bak, ben metne. Dört göz. Bir sıfır değil, bir bir.', 'defneyle_oku'],
      [N, 'İki çay doldurup birini Kaan’ın klavyesinin yanına bırakıyorsun. Teşekkür etmiyor ama bardağı iki eliyle kavrıyor.', 'kaana_cay'],
      ['kaan', 'İlk gün sen bana dolma bıraktın, şimdi çay. Bu ofiste beni besleyen ikinci kişisin. Brif’ten sonra.', 'kaana_cay'],
      [N, 'Saat 19.50. Tolga ceketini giyiyor, defterini ve kupasını çantasına atıyor. Bir kopyayı masasına bırakıyor: “Burada kalsın. Siz imha edersiniz.”'],
      ['tolga', 'Ben kaçıyorum çocuklar. Yeğenimin doğum günü. Unuttum, ablam kafamı koparır. Yarın erkenden buradayım. Simit bendendir.'],
      [N, 'Tolga kapıdan çıkarken Brif arkasından miyavlıyor; Tolga dönüp kediye el sallıyor ve adım sesleri merdivende iniyor. Saat yedi elli.'],
      [N, 'Tolga gidince ofis bir anda sessizleşiyor: soğuyan yazıcının tıkırtısı, Kaan’ın klavyesi, uzakta vapur düdüğü.'],
      [N, 'Masasında bıraktığı kopya kenara itilmiş. Kupası yok. Her akşamki gibi onu da eve götürmüş.'],
      [N, 'Defne ilk kopyayı okumayı sürdürüyor: sayfa beş, sayfa altı, sayfa yedi. Kalemi duruyor, kaşları çatılıyor ve sayfayı ışığa tutuyor.'],
      ['defne', 'Kaan. Yedinci sayfa. Başlık. “Yalnıkat Çay.” Y-A-L-N-I. Markanın adını yanlış yazmışız.']],
      next: 'f7' },

    f7: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan sandalyesinden fırlayıp kâğıdı Defne’nin elinden alıyor. Bakıyor; yüzü önce kızarıyor, sonra bembeyaz oluyor, trafik ışığı gibi.'],
      ['kaan', 'Yalnıkat. Müşterinin adını. Altmış yıllık bir markanın adını. Feride Hanım bunu görse sunum orada biter. Yedinci sayfayı kim yazdı?'],
      [N, 'Yedinci sayfa senin sayfan, görsel akışın başı. Başlığı gece ikide sen yazdın. Yoksa Tolga mı düzeltmişti? Dosya üç kişiden geçti, hatırlamıyorsun.'],
      [N, 'Kaan sana bakıyor, Defne de; yazıcının üstünde Brif bile başını kaldırmış. Ofisin bütün ışıkları üstünde gibi, oysa yarısı kapalı.'],
      ['kaan', 'Kimin hatası olduğu önemli değil aslında. Ama bilmek istiyorum. Bu işte hata yapılır. Hatanın sahibi olunmazsa iş biter.'],
      [N, 'Kaan’ın elindeki kâğıt titriyor; öfkeden değil, yorgunluktan. Kırmızı kalemi cebinden çıkarıyor ama kapağını açmıyor, bekliyor.']],
      ipucu: 'Hatayı kim yaptı, belki hiç bilinmeyecek. Ama bu akşam kimin üstlendiği, bu ekibin aklında kalacak.',
      choices: [
        { t: '“Benim sayfam. Benim hatam. Düzeltirim.”', to: 'f7b', set: 'hata_ustlen', guven: { kaan: +1, defne: +1 }, adim: 'i2_fikir.hata' },
        { t: '“Ben öyle yazmadım. Dosya üç kişiden geçti.”', to: 'f7b', set: 'hata_inkar', guven: { kaan: -1 } },
        { t: '“Yalnıkat. Belki yeni slogan: Yalnız kalınca çay.”', to: 'f7b', set: 'hata_saka', guven: { defne: +1 } }] },

    f7b: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Söyleyince garip bir rahatlık geliyor. Belki sen yazdın, belki değil. Ama artık senin. Hatayı sahiplenmek, fikri sahiplenmekten kolaymış.', 'hata_ustlen'],
      [N, 'Kaan bir an sana bakıp kalemi cebine geri koyuyor. “Düzeltirsin” diyor. “Ama dijitalde. Kâğıtta değil. Kâğıtlar ölür.”', 'hata_ustlen'],
      [N, 'Defne bir nota yazıp masana yapıştırıyor: “Sahiplendin. Not ettim.” Altına gülen yüz çizmiş. Rakipten nadir nezaket.', 'hata_ustlen'],
      [N, 'Kaan’ın çenesi kasılıyor. “Üç kişi. Ben, sen, Tolga. Tolga gitti. Ben yazmadım, sen yazmadın. Hata kendi kendine mi oldu?” Sesi alçak ama sert.', 'hata_inkar'],
      [N, 'Defne bir sana bir Kaan’a bakıp sessizce ekranına dönüyor. Bu akşam sen ona bir şey söylemeyeceksin, o da sana.', 'hata_inkar'],
      [N, 'Bir an kimse gülmüyor. Sonra Defne’nin burnundan bir ses kaçıyor, ağzını kapatıp gülüyor. Kaan da tutamıyor: yorgun, kısa, gerçek bir gülüş.', 'hata_saka'],
      ['kaan', 'Yalnız kalınca çay. Bunu mezarlığa koyuyorum. Ama üstünü çizmeden.', 'hata_saka'],
      [N, 'Kaan dosyayı açıp “Yalnıkat”ı “Yalınkat” yapıyor, kaydediyor. Dosyanın adı değişiyor: “Yalinkat_On_Sunum_v4.”'],
      ['kaan', 'v4 basılmayacak. Yarın ekrandan sunacağız. Kâğıtları toplayın. Hepsi imha edilecek. Hemen.'],
      [N, 'Kopyaları topluyorsunuz: Kaan’ınki, Defne’ninki, seninki ve Tolga’nın masasında bıraktığı. Kaan sayıyor; bir, iki, üç, dört. Tam.'],
      [N, 'İmha makinesi sayfaları şerit şerit yapıyor. Yalnıkat kelimesi Y, A, L, N diye parçalanıp gidiyor. Kaan son sayfayı kendi eliyle atıyor, cenaze ciddiyetinde.'],
      [N, 'Makinenin haznesi dolunca Kaan şeritleri bir çöp torbasına boşaltıp ağzını bağlıyor ve torbayı kapının yanına koyuyor. Yarın sabah temizlikçi alacak.'],
      ['kaan', 'Bu fikir şimdi yalnızca iki yerde var. Benim bilgisayarımda ve bizim kafamızda. Böyle kalsın. Yarına kadar.'],
      [N, 'Dokuz buçuk. Defne termosunu kapatıyor. “Yarın dokuzda. Ben sekiz ellide buradayım.” Topuk sesleri aşağı iniyor.'],
      [N, 'Kaan ışıkları kapatıyor, hanın kapısındasınız. İskeleden vapur düdükleri. Kaan ellerini cebine sokuyor, bir şey diyecek gibi.'],
      [N, 'Telefon titriyor. Arda: “Kafeyi kapatıyorum. Son bir kahve? Ya da sadece bir merhaba.” Kaan ekranı görüyor mu? Görmemiş gibi yapıyor, hem de çok iyi.']],
      next: 'f8' },

    f8: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Karaköy iskelesi gece yarısına yakın. Son vapurların ışıkları suda titriyor, simitçi tablasını topluyor, bir balıkçı oltasını sarıyor.'],
      [N, 'Rüzgâr Boğaz’dan geliyor, tuzlu ve serin. Kaan yakasını kaldırıyor, bir süre ikiniz de konuşmadan suya bakıyorsunuz.'],
      [N, 'Kaan ağır adımlarla iskeleye yürüyor ve sana dönmeden konuşuyor, sanki söylediklerini Haliç’e emanet ediyormuş gibi.'],
      ['kaan', 'Yarın sunumu ben yapacağım. Ama ilk iki kelimeyi sen söyleyeceksin. Feride Hanım soracak, biliyorum. O kadın sorar.'],
      [N, 'Arkanda, hanın altındaki kafenin ışıkları hâlâ yanık. Pencerede bir gölge sandalyeleri masaların üstüne diziyor. Arda.'],
      [N, 'Önünde Kaan’ın sırtı, arkanda kafenin ışığı, cebinde annenin mesajı: “Uyumadan önce yaz.” Üç cephe, bir sen.'],
      [N, 'Kaan durup dönüyor. Yüzü yarı karanlık, yarı aydınlık; tıpkı ilk geceki gibi.'],
      [N, 'Kaan’ın gözü ekranındaki Arda mesajına bir saniye kayıyor. Sormuyor. Ama sesi bir ton iniyor.'],
      ['kaan', 'Vapura kadar yürüyeceğim. Kadıköy’e geçiyorum. Gelmek istersen, iskele yolu güzel. Gelmezsen de anlarım.']],
      sure: 8,
      ipucu: 'Gece bir yol ayrımı. Hangi ışığa doğru yürürsen, o ışık yarın sabah seni farklı karşılar.',
      choices: [
        { t: 'Kaan’la iskeleye kadar yürü.', to: 'f8k', set: 'gece_kaan', guven: { kaan: +1 } },
        { t: 'Kafeye dön. Arda’nın son kahvesine.', to: 'f8a', set: 'gece_arda', guven: { arda: +1 } },
        { t: 'İkisine de iyi geceler de. Eve git; annen bekliyor.', to: 'f8e', set: 'gece_ev', guven: { anne: +1 }, varsayilan: true }] },

    f8k: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Karaköy’ün gece kokusu: deniz, ızgara, kızarmış ekmek. Kaan’ın adımları seninkilere uyuyor. Ya da tersi. Kimse itiraf etmiyor.'],
      [N, 'İskelenin tahtaları ayaklarının altında gıcırdıyor. Kaan bir şey söylemiyor, sen de. Ama bu sessizlik sabahkinden farklı; içinde bir kıpırtı var.'],
      ['kaan', 'Biliyor musun, ilk sloganımı da bir stajyer çizmişti. On yıl önce. Kırmızı kalemle. “Bana satamadın.” O kâğıdı hâlâ saklıyorum. Mezarlığın en dibinde.'],
      [N, 'Vapur yanaşıyor. Kaan elini uzatıyor, ceketinin yakasından gri bir tüy alıyor. Brif’in. “Yarın dokuzda” deyip biniyor. Arkasına bakmıyor. Ya da bakıyor, sen görmüyorsun.']],
      next: 'f9' },

    f8a: { set: 'kafe', mood: 'gece', on: ['arda'], lines: [
      [N, 'Kafenin camına vuruyorsun. Arda kapıyı açıp makineyi yeniden çalıştırıyor. Bütün sandalyeler masalarda, sadece ikisi yerde. Ne tesadüf.'],
      ['arda', 'Gelmeyeceksin sandım. Ama bardağını hazırlamıştım. Tilkisi bile var.'],
      [N, 'Boş kafe bambaşka: tuğlalar daha kırmızı, ampuller daha sarı. Arda’nın önlüğü sandalyede, cebinde o kemirilmiş kalem.'],
      [N, 'Oturuyorsunuz. Arda konuşmuyor, peçeteye çiziyor: iskele, vapur, iki küçük gölge. Altında: “Sonra konuşuruz. Bu sefer kaçma.”']],
      next: 'f9' },

    f8e: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'İkisine de iyi geceler diyorsun. Kaan iskeleye, sen metroya. Annene “Geliyorum” yazıyorsun, cevap ışık hızında: “Çay demledim.”'],
      [N, 'Metro camında kendini görüyorsun: yorgun, saç dağınık, yakada kahve lekesi. Ama gözlerinde bir haftadır duran bir şey var.'],
      [N, 'Kurtuluş, gece on bir buçuk. Annenle baban mutfakta ayakta. Annen bir şey sormuyor, sadece bardağını dolduruyor.']],
      next: 'f9' },

    f9: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı, yatağındasın ve telefon elinde. Yarın sabah dokuzda ön sunum var: Feride Hanım, demini bekle.'],
      [N, 'Yarını kafanda kuruyorsun: Feride Hanım Demlik’te, Kaan sayfaları çeviriyor, yedinci sayfada doğru yazılmış bir isim ve ilk iki kelimeyi sen söylüyorsun.'],
      [N, 'Saat on ikiyi on iki geçe bir mail düşüyor; Selma Hanım’dan, bütün ofise. Konu satırı boş, mailin tek bir satırı var.'],
      [N, '“Yarın sabah dokuzda herkes Demlik’e. Telefonlar kapıda kalacak. Feride Hanım bu akşam Parlak Reklam’dan bir sunum almış. Konuşacağız.”'],
      [N, 'Ekranın ışığı yüzünde. Parlak bu akşam sunum yapmış. Bu akşam! Ve Selma Hanım niye “sunacağız” değil de “konuşacağız” yazmış?']],
      son: true,
      gelecek: 'Gelecek bölüm: Yedinci Sayfa. Feride Hanım bir sunum gösteriyor; senin iki kelimen, başka bir ajansın logosuyla. Ve yedinci sayfada, imha edilmiş bir yazım hatası.' }
  }
};
