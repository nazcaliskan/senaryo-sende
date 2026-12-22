import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 5: "Yeşil Defter"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: ev (Necdet'in dairesi, 12 numara; senin dairen), apartman (sahanlık), kafe (Moda kahvecisi).
// KARAKTERLER: lal, ferruh, hulusi, ezgi, kaya, gulseren.
// Okunan önceki bayraklar: ezgi_yardim, hulusi_sor, delil_kamera / kamera_nalan / kamera_sakla, delil_anahtar, delil_klasor,
//   lal_anlat / lal_teselli, remzi_savun / remzi_sus / remzi_burak, kaya_flort, gulseren_rahat.
// Bu bölümün bayrakları:
//   ev_foto / ev_masa / ev_kasa                    Necdet'in dairesinde ilk neye baktın
//   lal_yakin / lal_is                             Lal'le mektubun başında
//   kapi_sakla / kapi_lal / kapi_soru              Ferruh kapıda
//   selim_hulusi / selim_ezgi                      Selim'i doğrulamak (ikisi de delil fatura)
//   teklif_kabul / teklif_red / teklif_kayit       Ferruh'un denetim kurulu teklifi

export const cast = {};

export const bolum5 = {
  start: 'e0',
  nodes: {
    e0: { set: 'ev', bolum: 'Bölüm 5 · Yeşil Defter', on: ['lal'], lines: [
      [N, 'On iki numara. Necdet Bey’in dairesi. Lal anahtarı çeviriyor. Kapı açılıyor. İçerisi tertemiz. Yastıklar düzgün, halı fırçalanmış, masada tek bir toz yok. Bir bankacının evi.'],
      [N, 'Lal eşikte duruyor. İçeri adım atamıyor. Dedesinin terlikleri kapının yanında, yan yana, burunları içeri dönük. Yarın sabah giyilecekmiş gibi.'],
      ['lal', 'Babaannem öldüğünden beri böyle. On yıl. Her şey yerinde. Bir bardak bile yıkanmadan durmazdı. Ben gelince ayakkabılarımı düzeltirdi, ben görmeden.'],
      [N, 'Salon. Bir kitaplık, bir masa, bir koltuk. Masada bir dizüstü bilgisayar, kapalı. Yanında bir kalem kutusu: mavi, kırmızı, kurşun. Bir de bir mektup kâğıdı, yarım yazılmış.'],
      [N, 'Duvarda fotoğraflar. Lal’in mezuniyeti. Babaannesiyle düğün. Apartmanın ilk günü, 1974, inşaat iskelesinin önünde genç bir Necdet. Bir de bir düğün fotoğrafı, renkli, yeni. Bir otel salonu, beyaz gelinlik, siyah smokin, ve gelinin yanında papyonlu, bastonlu bir adam.'],
      [N, 'Köşede, kitaplığın alt rafında, küçük, gri bir kasa. Duvara vidalı. Şifreli. Necdet Bey her şeyi kasada tutardı, bankacı.'],
      [N, 'Lal sana bakıyor. “Nereden başlayalım?” diye soruyor. Sesi titriyor. Dedesinin evinde bir yabancı gibi.']],
      ipucu: 'Necdet Bey’in evi üç sır saklıyor. Hangisini önce açarsan, bir sonraki kapı ona göre aralanacak.',
      choices: [
        { t: 'Duvardaki yeni düğün fotoğrafına bak. Papyonlu adam tanıdık.', to: 'e0b', set: 'ev_foto' },
        { t: 'Masaya git. Yarım kalan mektubu oku.', to: 'e0b', set: 'ev_masa', guven: { lal: +1 } },
        { t: 'Kasaya bak. “Lal, deden şifreleri neye koyardı?”', to: 'e0b', set: 'ev_kasa' }] },

    e0b: { set: 'ev', on: ['lal'], lines: [
      [N, 'Fotoğrafı duvardan indiriyorsun. Gelin genç, gülümsüyor. Damat otuzlarında, jöleli, kendinden emin. Gelinin yanında Ferruh Bey, papyonu, bastonu, gururlu yüzü. Bir baba.', 'ev_foto'],
      [N, 'Fotoğrafın arkasında Necdet Bey’in düzgün el yazısı: “Ferruh’un kızı Zerrin ile Selim Aksoy’un düğünü. Hilton. Haziran 2018. Takı: çeyrek altın.” Takıyı bile yazmış.', 'ev_foto'],
      [N, 'Selim Aksoy. Selim A. Bir isim, bir harf.', 'ev_foto'],
      [N, 'Mektup kâğıdı. Necdet Bey’in el yazısı, mavi kalem, düzgün satırlar. Başlık: “Lale Apartmanı Kat Malikleri Kuruluna.” Salı günü yazılmış, toplantıdan önce.', 'ev_masa'],
      [N, '“Sayın komşularım. Yedek akçemizden dört yüz bin lira, 2019’dan bu yana Yükselen Asansör Limited Şirketi’ne ‘aylık bakım’ adı altında ödenmiştir. Asansörümüz bu süre içinde hiç bakım görmemiştir. Faturalar denetim kurulunca onaylanmıştır. Denetim kurulu başkanı...” Cümle orada bitiyor.', 'ev_masa'],
      [N, 'Lal mektubu okurken ağlamaya başlıyor. Sonra bir yerde gülüyor. “Bak” diyor. Kenarda küçük bir not, kurşun kalemle: “Lal’e pazar kurabiyesi almayı unutma.”', 'ev_masa'],
      [N, 'Lal kasanın önüne çömeliyor. Düşünüyor. Sonra parmaklarını tuşlara koyuyor. 1, 9, 7, 4. Apartmanın yılı. Bip. Hata. 0, 6, 1, 2. Babaannesinin doğum günü. Bip. Hata.', 'ev_kasa'],
      ['lal', 'Bir hakkım kaldı. Üçüncüde kilitlenir.', 'ev_kasa'],
      [N, 'Kasanın üstünde, toz olmayan yüzeyde, bir kedi tüyü. Sarı. Necdet adlı kedi. Dedesi onu gizlice beslerdi, Lal söylemişti. Lal tuşlara basıyor: N-E-C-D-E-T. Altı harf. Telefon tuş takımı gibi rakamlarla. Bip. Bip. Klik. Açılıyor.', 'ev_kasa'],
      [N, 'İçinde bir dosya. Faturaların fotokopileri. Yükselen Asansör, 2019’dan 2024’e, ay ay. Her birinin altında aynı imza: “Denetlendi. F.” Necdet Bey kopyalamış. Klasörün aslı sığınakta, kopyası kasada. Katil aslını aldı. Kopyayı bilmiyordu.', 'ev_kasa'],
      [N, 'Lal dosyayı göğsüne bastırıyor. “Dedem” diyor. “Dedem bankacıydı. Hep bir kopya.”', 'ev_kasa']],
      route: [['ezgi_yardim', 'e1s'], ['hulusi_sor', 'e1s'], ['', 'e1']] },

    e1s: { set: 'ev', on: ['lal'], delil: 'fatura', lines: [
      [N, 'Selim A. Ezgi’nin dün attığı mesaj geliyor aklına: “Yükselen Asansör’ün sahibi Selim A. Tek ortak.”', 'ezgi_yardim'],
      [N, 'Ve Emlakçı Hulusi’nin sözleri: “Satarsam tapuda kimin adı görünür, damadımınki görünmez değil mi?” Ferruh Bey sormuş. Bir damat.', 'hulusi_sor'],
      [N, 'Selim Aksoy. Ferruh Bey’in damadı. Yükselen Asansör’ün tek ortağı. Asansör iki yıldır bozuk. Altı yıldır her ay bakım faturası kesilmiş. Ferruh Bey her birini imzalamış. Para kızının kocasının şirketine gitmiş.'],
      [N, 'Lal’e anlatıyorsun. Lal bir süre konuşmuyor. Sonra fotoğrafı elinden alıp yüzüne bakıyor. Gelinin yanındaki gururlu babaya.'],
      ['lal', 'Dedem bu düğüne gitti. Çeyrek altın taktı. Yazmış bile. Altı yıl sonra o damadın faturalarını buldu. Ve o babanın imzasını.'],
      [N, 'Bir şey birleşiyor. Ama tam değil. Bir şirket, bir damat, bir imza. Para nereye gittiyse, Ferruh Bey bunu bilerek imzalamış olmalı. Ama bir cinayet? Bir hâkim? Bir merdiven?'],
      [N, 'Masanın üstünde yarım kalan mektup duruyor. “Denetim kurulu başkanı...” Necdet Bey adını yazamamış.']],
      next: 'e1' },

    e1: { set: 'ev', on: ['lal'], lines: [
      [N, 'Lal dedesinin koltuğuna oturuyor. Koltuk eski, kahverengi, kolları aşınmış. Lal kollarını koltuğun kollarına koyuyor, dedesinin ellerinin durduğu yere.'],
      ['lal', 'Biliyor musun, ben dedemle en son kavga ettim. Geçen hafta. Telefonda. Evi satmasını istedim. Kurtuluş’a, yanıma taşınsın diye. Yalnız yaşamasın diye. Bağırdı bana. “Bu apartman benim” dedi. “Kırk yıl. Ben gidersem kim bakacak?”'],
      ['lal', 'Ben de kapattım telefonu. Son konuşmamız buydu. Sonra salı akşamı aradı, barıştık, sana bahsetti. Ama ben özür dilemedim. O da dilemedi. Kimse dilemedi.'],
      [N, 'Lal’in sesi kırılıyor. Koltukta, dedesinin yerinde, yirmi sekiz yaşında bir kadın, bir özür borcuyla oturuyor. Pencereden Moda’nın çatıları görünüyor, ötede deniz.'],
      [N, 'Lal sana bakıyor. Yorgun, ıslak gözlerle. Bir şey istemiyor. Ama bir şey bekliyor.']],
      ipucu: 'Lal sana bir yasın içini açtı. Bu anı nasıl taşıdığın, onunla aranda ne kalacağını belirler.',
      choices: [
        { t: 'Koltuğun yanına diz çök, elini tut: “O apartmanı sana bıraktı Lal. Bakacak biri lazım dedi. Sensin.”', to: 'e1b', set: 'lal_yakin', guven: { lal: +2 } },
        { t: '“Özür dilemek için biraz geç ama hesap sormak için değil. Onun işini bitirelim.”', to: 'e1b', set: 'lal_is', guven: { lal: +1, nalan: +1 } }] },

    e1b: { set: 'ev', on: ['lal'], lines: [
      [N, 'Lal’in elini tutuyorsun. Lal bir an şaşırıyor. Sonra parmakları seninkilerin arasına kayıyor. Sıkıyor. Ağlamıyor artık. Sadece bakıyor.', 'lal_yakin'],
      ['lal', 'Ben veterinerim. Kediler, köpekler, bir kere bir papağan. Bir apartmana bakmayı bilmem.', 'lal_yakin'],
      [N, 'Sonra gülümsüyor, küçük bir gülümseme. “Ama on üç kediye bakabiliyorsam, on iki daireye de bakarım herhalde.” Elini bırakmıyor. Sen de bırakmıyorsun.', 'lal_yakin'],
      [N, 'Lal başını kaldırıyor. Gözlerini siliyor. Bir şey değişiyor yüzünde. Yas bir kenara çekiliyor, öfke öne geçiyor.', 'lal_is'],
      ['lal', 'Haklısın. Ağlamak sonra. Dedem bir mektup yazıyordu, bitiremedi. Ben bitireceğim. Ve imzasını da atacağım. Torunu olarak.', 'lal_is'],
      [N, 'Tam o sırada kapı çalıyor. Üç kere. Yavaş, aralıklı, saygılı. Bir zil değil, bir parmak boğumu. Eski usul.'],
      [N, 'Lal irkiliyor. Sen kapı deliğine gidiyorsun. Gözünü yaklaştırıyorsun.'],
      [N, 'Ferruh Bey. Takım elbiseli, papyonlu. Bir elinde bastonu, öbür elinde bir tepsi. Tepside baklava, üstü örtülü. Yüzünde başsağlığı ifadesi, ölçülü, resmi.'],
      [N, 'Ve masanın üstünde, açıkta, yeşil defter. Necdet Bey’in faturalar dosyası. Yarım mektup. Düğün fotoğrafı. Her şey ortada.']],
      next: 'e2' },

    e2: { set: 'ev', on: ['ferruh', 'lal'], lines: [
      [N, 'Ferruh Bey bir kere daha çalıyor. Üç kere. Kapının arkasından sesi geliyor, yumuşak, kibar.'],
      ['ferruh', 'Lal kızım. Ferruh amcan. Başsağlığına geldim. Baklava getirdim. Rahmetli severdi. Açar mısın?'],
      [N, 'Lal sana bakıyor. Panik içinde. Masadaki her şey. Ferruh Bey içeri girerse görecek. Bir hâkimin gözü. Bir kâğıdı otuz metreden okur.'],
      [N, 'Ama kapıyı açmamak da bir şey söyler. Ferruh Bey kapının önünde bekliyor. Bastonunu yere vuruyor, bir kere. Tık. Sabırlı ama ısrarcı.']],
      ipucu: 'Bir kapının arkasında katil olabilecek biri, önünde de onun aradığı her şey. Kapıyı nasıl açtığın, Ferruh’un sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Masadaki her şeyi hızla toplayıp kasaya koy. Sonra Lal kapıyı açsın.', to: 'e2b', set: 'kapi_sakla' },
        { t: '“Lal, sen karar ver. Senin deden, senin kapın.”', to: 'e2b', set: 'kapi_lal', guven: { lal: +1 } },
        { t: 'Kapıyı sen aç. Doğrudan: “Ferruh Bey, ikinci anahtarı getirdiniz mi?”', to: 'e2b', set: 'kapi_soru', guven: { nalan: -1 } }] },

    e2b: { set: 'ev', on: ['ferruh', 'lal'], lines: [
      [N, 'Defteri, dosyayı, mektubu, fotoğrafı kasaya tıkıyorsun. Kapak kapanıyor. Klik. Lal kapıyı açıyor. Ferruh Bey içeri giriyor, tepsiyi masaya koyuyor. Masa boş. Tertemiz. Bir bankacının masası.', 'kapi_sakla'],
      [N, 'Ferruh Bey masaya bakıyor. Sonra duvara. Düğün fotoğrafının olduğu yerde bir çivi, boş. Çivinin etrafında duvarda daha açık renkli bir dikdörtgen. Ferruh Bey bir saniye ona bakıyor. Sonra sana.', 'kapi_sakla'],
      ['ferruh', 'Fotoğraflar. Ne çabuk kalkıyor insanın duvardan. Değil mi?', 'kapi_sakla'],
      [N, 'Lal bir an düşünüyor. Sonra kapıyı açıyor. Masaya hiç dokunmadan. Ferruh Bey içeri giriyor. Tepsiyi masanın kenarına koyuyor. Gözü yeşil deftere kayıyor. Faturalara. Fotoğrafa. Duruyor.', 'kapi_lal'],
      ['lal', 'Ferruh amca, dedemin evraklarına bakıyorduk. Asansör faturaları. Biliyor musunuz, dedem hepsinin kopyasını almış. Kasasında. Bankacı ya.', 'kapi_lal'],
      [N, 'Ferruh Bey’in yüzü değişmiyor. Otuz bir yıllık hâkim. Hiçbir şey göstermemeyi bilir. Ama bastonu tutan eli bir an kasılıyor. Pirinç uç yere bir kere vuruyor, istemsizce. Tık.', 'kapi_lal'],
      [N, 'Kapıyı açıyorsun. Ferruh Bey seni görünce bir an şaşırıyor. Lal’i bekliyordu. Soruyu soruyorsun. Ferruh Bey gülümsüyor. Yavaş, sakin, bir hâkimin sanığa gülümsemesi.', 'kapi_soru'],
      ['ferruh', 'İkinci anahtar mı? Hangi ikinci anahtar, yedi numara? Siz iki gündür burada oturuyorsunuz ve benim kırk yıllık apartmanımın anahtarlarını mı soruyorsunuz? Ne kadar ilginç.', 'kapi_soru'],
      ['ferruh', 'Bir tavsiye vereyim. Gençler bazen fazla merak eder. Merak güzeldir. Ama bazı kapılar merakla açılmaz. Hukukla açılır. Ben hukuku bilirim.', 'kapi_soru'],
      [N, 'Ferruh Bey baklavayı bırakıyor. Lal’in elini tutuyor, iki eliyle. “Baş sağlığı kızım” diyor. “Rahmetli bu apartmanın direğiydi. Şimdi biz taşıyacağız.” Lal elini çekiyor.'],
      ['ferruh', 'Yarın akşam toplantıya gelin. İkiniz de. Lal kızım, sen artık kat malikisin, dedenin yerine. Senin oyun da önemli.'],
      [N, 'Ferruh Bey kapıdan çıkıyor. Tık, tık. Karşı daireye, kendi kapısına. Anahtarını çıkarıyor. Bir anahtarlık. Birkaç anahtar. Biri diğerlerinden farklı. Eski, uzun, demir. Bir sığınak anahtarı gibi.'],
      [N, 'Kapı kapanıyor. İki kere tıkırdayarak kilitleniyor. Aynı ses. Salı gecesi yarım saat önce duyduğun ses.']],
      next: 'e3' },

    e3: { set: 'kafe', on: ['hulusi', 'ezgi'], lines: [
      [N, 'Öğleden sonra. Moda’daki kahveci. Bir masa, iki çay. Bir tarafında Emlakçı Hulusi, öbür tarafında Ezgi. İkisini de sen çağırdın. İkisi de birbirine bakmıyor.'],
      [N, 'Hulusi parfümünü sıkmış, ceketini ütületmiş. Bir müşteri toplantısına gelmiş gibi. Ezgi takım elbiseli, telefonu elinde, yüzünde iki günlük uykusuzluk. Burak bu sabah karakoldan döndü. Hırsız sayıldı. Ama tutuklanmadı.'],
      ['hulusi', 'Kardeşim, ne istersen sor. Ben bu mahallenin hafızasıyım. Kim kime ev sattı, kim kimden kira aldı, kim kimin damadı, hepsi bende. Komisyonsuz söylerim, bu sefer.'],
      ['ezgi', 'Ben de bürodan baktım. Yükselen Asansör. 2018’de kurulmuş. Tek ortak, Selim Aksoy. Sermaye on bin lira. Hiç personeli yok. Hiç aracı yok. Bir asansör şirketinin hiç teknisyeni yok.'],
      [N, 'Selim Aksoy. Ferruh Bey’in damadı. Ama bunu doğrulamak lazım. Necdet Bey’in fotoğrafının arkasındaki not bir düğün kaydı, bir delil değil. Bir resmi bağ lazım.', 'ev_foto'],
      [N, 'Selim Aksoy. Ezgi’nin bulduğu isim. Ama bu kim? Bir isim, bir şirket. Bir bağ lazım. Ferruh Bey’le, imzayla, faturalarla.', '!ev_foto'],
      [N, 'İki kaynağın var. Hulusi mahallenin dedikodusunu bilir. Ezgi resmi kayıtları. Hangisine soracaksın? Hulusi her şeyi bilir ama her şeyi de anlatır. Ezgi az bilir ama doğru bilir.']],
      ipucu: 'Bir isim bir delile dönüşecek. Ama nasıl doğrulandığı, kimin bunu bileceğini ve yarın toplantıda kimin ağzının sıkı olacağını belirler.',
      choices: [
        { t: '“Hulusi Bey, Selim Aksoy diye birini tanıyor musun? Ferruh Bey’in damadı mı?”', to: 'e3b', set: 'selim_hulusi', delil: 'fatura' },
        { t: '“Ezgi, nüfus ya da evlilik kaydından bakabilir misin? Selim Aksoy kiminle evli?”', to: 'e3b', set: 'selim_ezgi', delil: 'fatura', guven: { nalan: +1 } }] },

    e3b: { set: 'kafe', on: ['hulusi', 'ezgi'], lines: [
      [N, 'Hulusi kahkahayı basıyor. Bütün kafe dönüp bakıyor. “Selim mi?” diyor. “Tanımaz mıyım! Ferruh Bey’in damadı! Zerrin Hanım’ın kocası! Geçen yıl ona Kartal’da ev sattım, peşin! Peşin, kardeşim! Bir asansör şirketinin sahibi, ama asansörü olmayan bir binada oturuyor!”', 'selim_hulusi'],
      ['hulusi', 'Bir de... ben söylemedim ama... Selim geçen ay bana geldi, “acil satılık ev var mı Bodrum’da” dedi. Kayınpederi için. Ferruh Bey için. “Babam İstanbul’dan uzaklaşmak istiyor” dedi.', 'selim_hulusi'],
      [N, 'Hulusi bunu bütün kafeye söylüyor. Yan masadaki iki kadın dönüp bakıyor. Akşama Moda’nın yarısı bilecek. Ferruh Bey de.', 'selim_hulusi'],
      [N, 'Ezgi telefonunda bir şeyler yazıyor. Büronun sistemi. Beş dakika. Sonra ekranı sana çeviriyor. Bir boşanma davası değil, bir miras dosyası değil. Bir vekâlet. Selim Aksoy, eşi Zerrin Aksoy adına, babası Ferruh adına.', 'selim_ezgi'],
      ['ezgi', 'Ferruh Bey 2019’da damadına vekâlet vermiş. Banka hesapları için. Yani Yükselen Asansör’e ödenen her kuruş Selim’in hesabına, Selim’in hesabından... Ferruh Bey’e. Resmi kayıt. Bunu ben söylemedim. Bürom öğrenirse işimi kaybederim.', 'selim_ezgi'],
      [N, 'Ezgi telefonunu kapatıyor. Sana bakıyor. “Burak bir hırsız” diyor. “Elektrik çaldı. Ama bu adam altı yıl, dört yüz bin lira, bir apartmanın çatısından, kazanından, depreminden çaldı.”', 'selim_ezgi'],
      [N, 'Bir şirket, bir damat, bir imza. Para Ferruh Bey’in imzasıyla çıkmış, damadının şirketine gitmiş. Necdet Bey bunu bulmuş. Ve bir gece sonra ölmüş.'],
      [N, 'Ama bir dolandırıcılık bir cinayet değil. Ferruh Bey’i bir faturayla bağlayabilirsin. Bir merdivenle bağlamak için başka bir şey lazım. Bir ses. Bir baston. Bir an.']],
      next: 'e4' },

    e4: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Akşam. Apartmana dönüyorsun. Lobide bir masa kurulmuş. Üstünde bir kâğıt: “Yarın 21.00. Yeni Yönetici Seçimi. Aday: Ferruh.” Yanında bir tepsi baklava. Ferruh Bey bütün gün kapı kapı dolaşmış, baklava dağıtmış.'],
      [N, 'Merdivende Gülseren Hanım’la karşılaşıyorsun. Fısıldıyor: “Bana da geldi. Baklava getirdi. Kedilere dokunmayacakmış, söz vermiş. Yönetici olursa. Bilmiyorum ne yapacağım.”'],
      [N, 'Üçüncü kat. Senin kapın. Kapının önünde biri. Ferruh Bey. Merdivenin sahanlığında, bastonuna dayanmış, seni bekliyor. Işık yanmış. Kırk saniye.'],
      ['ferruh', 'Yedi numara. Sizi bekliyordum. Bir dakikanızı alabilir miyim?'],
      [N, 'Elinde baklava yok. Sadece bastonu. Pirinç ucu mermerde. Sesi yumuşak, ölçülü. Bir mahkeme salonunda, uzlaşma teklif eden bir hâkim gibi.'],
      ['ferruh', 'Bu apartmanın yeni bir denetim kuruluna ihtiyacı var. Gülseren Hanım gözlerinden istifa etti. Ben yönetici olursam denetçi olamam, usulen. Genç, akıllı, kulağı iyi birine ihtiyacımız var. Sizin gibi.'],
      ['ferruh', 'Denetim kurulu üyesi olursunuz. Aidattan muaf olursunuz, yönetim kararıyla. Sığınağın anahtarını da teslim alırsınız. Benimkini. Artık bana gerek yok.'],
      [N, 'Ferruh Bey cebinden bir anahtar çıkarıyor. Eski, uzun, demir. Sana uzatıyor. Sığınağın ikinci anahtarı. Altı yıldır onda olan, zimmet defterinde imzalı olan anahtar.'],
      [N, 'Ferruh Bey bekliyor. Gözleri sakin. Bir teklif yaptı. Ama teklifin arkasında bir şey var. Anahtarı sana verirse, anahtar artık sende. Zimmet defterinde senin adın olur. Bir hâkim bunu bilir.'],
      [N, 'Telefonun cebinde. Ses kayıt uygulaması bir dokunuş uzakta.']],
      ipucu: 'Ferruh Bey sana bir anahtar uzatıyor. Bu anahtar bir ödül mü, bir tuzak mı, bir delil mi? Elini nasıl uzattığın, sonunu değiştirebilir.',
      choices: [
        { t: 'Anahtarı al. “Teşekkür ederim Ferruh Bey. Onur duyarım.”', to: 'e4b', set: 'teklif_kabul', guven: { nalan: -1 } },
        { t: 'Elini uzatma. “Bu anahtar altı yıldır sizde Ferruh Bey. Sizde kalsın. Komiser sorabilir.”', to: 'e4b', set: 'teklif_red', guven: { nalan: +1 } },
        { t: 'Cebinde kaydı başlat. Sonra konuşmayı uzat: “Neden bana veriyorsunuz? Necdet Bey bu anahtarın kimde olduğunu biliyordu, değil mi?”', to: 'e4b', set: 'teklif_kayit' }] },

    e4b: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Anahtarı alıyorsun. Soğuk, ağır. Ferruh Bey gülümsüyor. “Akıllısınız” diyor. “Yarın toplantıda sizi önereceğim.” Merdivenden yukarı çıkıyor. Tık, tık.', 'teklif_kabul'],
      [N, 'Elinde anahtar. Sığınağın ikinci anahtarı. Salı gecesi kim kullandıysa, şimdi senin elinde. Parmak izlerin üstünde. Yarın birisi zimmet defterini sorarsa, son teslim alan sen olacaksın.', 'teklif_kabul'],
      [N, 'Ferruh Bey anahtarı bir süre havada tutuyor. Sonra cebine koyuyor. Yavaşça. Yüzünde bir şey kırılıyor, bir saniye. Sonra toparlanıyor.', 'teklif_red'],
      ['ferruh', 'Komiser. Evet. Komiser sorabilir. Ama komiserin amirleri de var, yedi numara. Ben otuz bir yıl bu sistemin içindeydim. Amirlerin amirlerini tanırım.', 'teklif_red'],
      [N, 'Ferruh Bey merdivenden çıkıyor. Ama bu sefer her basamakta daha yavaş. Tık. Tık. Sanki her basamakta bir şey düşünüyor.', 'teklif_red'],
      [N, 'Kayıt başlıyor. Soruyorsun. Ferruh Bey bir an duruyor. Gözleri kısılıyor. Sonra gülümsüyor, daha geniş.', 'teklif_kayit'],
      ['ferruh', 'Necdet her şeyi bilirdi. Ya da bildiğini sanırdı. Kırk yıl bir defterle yaşadı. Defterler insanı bilge yapmaz, yedi numara. Sadece titiz yapar. Titizlik de bazen insanı... merdivenlerde dikkatsiz yapar.', 'teklif_kayit'],
      [N, 'Ferruh Bey anahtarı cebine geri koyuyor. “Kayıt cihazınızı kapatabilirsiniz” diyor. “Otuz bir yıl. Kayıt cihazını çeketin cebinden tanırım.” Merdivenden çıkıyor. Tık, tık. Kaydı durduruyorsun. Elin titriyor.', 'teklif_kayit'],
      [N, 'Merdivenden yukarıdan bir ses. Kapı. İki kere tıkırdayarak kilitleniyor. Sonra piyano. Aynı eski parça. Ama bu gece yarım kalıyor. Bir yerde duruyor. Bir daha başlamıyor.']],
      next: 'e5' },

    e5: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], son: true, lines: [
      [N, 'Gece. Dairende. Lal burada, kolilerin arasında oturuyor, dedesinin kasasından aldığı dosyayla. Kaya da gelmiş, bir şişe şarap ve iki tabak yemekle. “Kimse aç dedektiflik yapmasın” demiş.'],
      [N, 'Masada her şey. Bir zimmet defterinin fotoğrafı. Bir kapı zili kaydı. Bir sesli mesaj. Bir düğün fotoğrafı. Bir fatura dosyası. Yarım bir mektup. Ve senin ses programın, ekranda iki dalga formu.'],
      ['kaya', 'Bu bir dizi gibi. Ciddi söylüyorum. Ben izleyici olarak bunu izlesem “abartmışlar” derdim.'],
      ['lal', 'Dedem yaşasaydı bu masaya bakıp her şeyi bir deftere yazardı. Satır satır. Sonra bir tane kırmızı daire çizerdi. Bir ismin etrafına.'],
      [N, 'Kırmızı daire. Bir isim. Herkes aynı ismi düşünüyor. Ama bir isim yetmez. Bir hâkim, bir avukat, bir amir. Ferruh Bey sistemi bilir. Bir delil zinciri lazım. Kopmaz bir zincir.'],
      [N, 'Faturalar Ferruh Bey’i paraya bağlıyor. Zimmet defteri anahtara. Kamera kaydı bir bastona, bir klasöre, bir saate. Ama yüz yok. Ses var.', 'delil_kamera'],
      [N, 'Ses. Kayıttaki tık. Bu apartmanda iki baston var. Birinin ucu kauçuk, öbürünün pirinç. Eğer o iki bastonun sesini aynı merdivende kaydedersen, kayıttaki sesle karşılaştırırsın. Bir ses parmak izi.'],
      ['kaya', 'Yani yarın toplantıda Ferruh Bey’in bastonunu mu kaydedeceksin? Herkesin önünde?'],
      [N, 'Yarın toplantı. Bütün apartman lobide. Ferruh Bey merdivenden inecek. Tık, tık. Mermerde. Gülseren Hanım da inecek. Kauçuk ucuyla, sessizce. Mikrofonun hazırsa, iki sesi de alırsın.'],
      [N, 'Lal sana bakıyor. Kaya sana bakıyor. Telefonun titriyor. Komiser Nalan: “Amirim dosyayı pazartesi kapatmak istiyor. Kaza ya da kapıcı. Bana pazartesiden önce bir şey lazım. Somut bir şey.”', '!remzi_sus'],
      [N, 'Lal sana bakıyor. Kaya sana bakıyor. Telefonun titriyor. Komiser Nalan: “Remzi Efendi hâlâ karakolda. Amirim pazartesi tutuklama istiyor. Bana somut bir şey lazım. Pazartesiden önce.”', 'remzi_sus'],
      [N, 'Yarın akşam dokuz. Bir lobi, bir seçim, bir baston. Ve senin kulağın.']],
      gelecek: 'İkinci olağanüstü toplantıda Ferruh Bey yönetici seçilmek üzere, Burak herkesin önünde suçlanıyor ve sen lobinin köşesinde gizli bir mikrofonla bir bastonun sesini bekliyorsun.' }
  }
};
