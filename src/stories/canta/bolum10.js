import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 10 (final): "Son Durak"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ev/safak, sokak/safak (Söğütlüçeşme durağı), sokak (metrobüs, köprü), ofis (Kargoyol, bölge müdürü), resmi_daire (Rüstem),
//   vapur_guverte (dönüş), ev (Huzur Apartmanı, gerçek altın günü); karanlık yol: ofis/gece.
// KARAKTERLER: kuzey, duru, sabahat, fusun, rustem, serkan, tayfun.
// Okunan önceki bayraklar: serkan_kabul, masa_anlasma, hat_kur, yem_yok, tayfun_*, kiz_*, takim_*, nevin_sen, delil_kayit.
// Bu bölümün bayrakları: son_* (son karar).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Son Durak', on: [], lines: [
      [N, 'Pazartesi. Sabah yedi. Bir hafta önce bir salı akşamı bir metrobüste bir çanta karıştı. Bugün yine metrobüse bineceksin.'],
      [N, 'Mutfak masasında siyah bir atkı. Yün. Ucunda gizli dikişle mavi bir boncuk. Sabahat Teyze’nin annesinin yünü.'],
      [N, 'Masada bir de tuşlu telefon. Rüstem cumartesi geri verdi. “Delil olarak kopyasını aldım” dedi. “Aslı sende kalsın. Hatıra. Ya da bir ders.” Telefon sessiz. Üç gündür sessiz.'],
      [N, 'Telefonunda bir mesaj. Rüstem’den bir mesaj: “Cüneyt Aksoy tutuklandı. Hâkim kibar bulmuş. Kibarlık tutuklamaya engel değilmiş. Bugün on birde Kargoyol’a savcıyla geliyorum. Orada ol.”'],
      [N, 'Bir mesaj daha. Serkan Bey’den bir mesaj: “Dokuzda odamdayım. Sözleşme masamda. Gel.”', 'serkan_kabul'],
      [N, 'Bir mesaj daha. Kargoyol’un insan kaynaklarından: “Sayın çalışanımız, bugün saat dokuzda bölge müdürümüzün katılımıyla tüm ekip toplantısı yapılacaktır.”', '!serkan_kabul'],
      [N, 'Atkıyı boynuna sarıyorsun. Düğüm atmadan. Sarılır. Kapıyı bir kere kilitliyorsun. Bir kere yetiyor artık.']],
      next: 'j1' },

    j1: { set: 'sokak', mood: 'safak', on: ['kuzey'], tepki: [{ satir: 3, secenekler: [{ t: 'Erken kalktın.', y: 1, ifade: 'gulumse', cevap: 'Uyumadım. Işıkçılar uyumaz.' }, { t: '(simidi al)', y: 0 }, { t: 'Sette olman lazım.', y: -1, cevap: 'Set beni bekler. Metrobüs beklemez.' }] }], lines: [
      [N, 'Söğütlüçeşme. Metrobüs durağı. Sabahın ilk kalabalığı. Turnikeler, bip, bip, bip. Bir kartın bakiyesi yetmiyor, arkadaki dört kişi aynı anda iç çekiyor.'],
      [N, 'Peronda biri. Siyah bir sırt çantası. Askısında gri bir bant. Elinde iki simit. Kuzey.'],
      [N, 'Kuzey’in seti Kuzguncuk’ta. Ters yön. Saat yedi buçuk. Burada olmaması gerekiyor.'],
      ['kuzey', 'Sana bir simit getirdim. Bir de bir şey sormaya geldim. Bugün plazaya giriyorsun. Ondan sonra ne yapacaksın? Bir hafta önce bir çanta karıştı. Bir hafta sonra ne karışacak?'],
      [N, 'Kuzey simidi uzatıyor. Sen alıyorsun. Bir metrobüs yanaşıyor. Zincirlikuyu. Kapılar açılıyor. Kalabalık bir dalga gibi seni içeri taşıyor. Kuzey de aynı dalgada. Kuzguncuk’un tam tersi.'],
      [N, 'İçerisi bir konserve. Bir pazar arabası. Bir teyze. Mandalina değil. Elma. Kuzey teyzeye bakıyor, sonra sana. Gülüyor. Pazar arabasının kulpunu tutuyor, metrobüs fren yaparsa diye.']],
      next: 'j1b' },

    j1b: { set: 'sokak', on: ['kuzey', 'tayfun'], lines: [
      [N, 'Köprü. Boğaz’ın üstünde bir metrobüs. Camdan güneş, mor değil, yeşil değil, sadece güneş.'],
      [N, 'Altunizade. Kapılar açılıyor. Kuzey inmiyor. “Benim durak değil” diyor. “Bugün değil.”'],
      [N, 'Kapıdan biri biniyor. Topallamıyor artık. Bir mont, eski ama temiz. Cebinden mavi bir kart sarkıyor. Kendi kartı. Tayfun.'],
      [N, 'Tayfun seni görüyor. Bir an. Sonra yanına geliyor. Kalabalığın arasından. “Marmara’ya gidiyorum” diyor. “Kaydımı açtırmaya. Annem gönderdi. Rüstem Bey de bir dilekçe yazdı. Tanık korumada değilim ama tanık olarak bir kâğıdım var.”', 'tayfun_kart'],
      [N, 'Tayfun seni görüyor. Bir an. Sonra yanına geliyor. “İfade verdim” diyor. “Üç gün. Her şeyi. Rüstem Bey annemin kapısına bir polis koydu. Annem polise çay veriyor. Polis kilo aldı.”', 'tayfun_rustem'],
      [N, 'Tayfun seni görüyor. Bir an. Sonra yanına geliyor. Elinde bir poğaça poşeti. “Annemle konuştum” diyor. “Her şeyi. Bir de borcu. Annem bir altın günü bilmiyor ama bir gün biliyor. Yüz kırk bini ayda üç bin, kırk yedi ay. Hesapladı.”', 'tayfun_anne'],
      [N, 'Tayfun Zincirlikuyu’da iniyor. Kapıda dönüyor. Bir şey söylemiyor. Sadece elini kaldırıyor. Beş parmak. Kaç yaşındasın demek değil. Merhaba demek.'],
      [N, 'Mecidiyeköy. Kuzey seninle iniyor. Peronda bir an duruyorsunuz. Kuzey üst geçide bakıyor. Plazaya. On dokuz kat. Dokuzuncu kat karanlık.']],
      next: 'j2' },

    j2: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'On ikinci kat. Dokuz. Serkan Bey’in cam bölmesi. Panjurlar inik. Kapı aralık. İçeride Serkan Bey. Kravatsız. Masada bir zarf. Senin adın kalın harflerle.', 'serkan_kabul'],
      ['serkan', 'İmzaladım. Sen de imzalarsan bölge takım liderisin. On birde bir savcı geliyormuş. Bana değil. Şirkete. Ben ifademi verdim zaten, perşembe. Ne dediğimi bilmiyorlar ama. Senin ne diyeceğini de bilmiyorlar.', 'serkan_kabul'],
      [N, 'Serkan Bey kalemi sana uzatıyor. Mavi. Bir mürekkepli kalem. Islak imza için.', 'serkan_kabul'],
      [N, 'On ikinci kat. Dokuz. Serkan Bey’in cam bölmesi. Panjurlar açık. İçeride kimse yok. Masada bir tablet, kapalı. Bir kupa, plastik, altın renkli. “Ayın takım lideri.” Bir de bir çocuk çizimi, dört yaşında birinin. Bir ev, bir güneş, bir baba.', '!serkan_kabul'],
      [N, 'Toplantı odasında yüz yirmi kişi. Bölge müdürü, ellilerinde bir kadın, bir mikrofon. Duru en arkada, ayakta. Seni görünce bir yapışkan not kaldırıyor havaya. Ne yazdığını okuyamıyorsun. Bir yüz çizmiş.', '!serkan_kabul'],
      [N, 'Bölge müdürü konuşuyor. Bir veri sızıntısı. Bir takım lideri. Kırk iki kayıt. Sonra durup salona bakıyor. “Bu sızıntıyı bulan bir çalışanımız var” diyor. “Burada mı?” Yüz yirmi kişi sana dönüyor.', '!serkan_kabul'],
      [N, 'Masanda bir şey var. Bir lokum kutusu. Anneanneninki değil, yeni. Üstünde bir yapışkan not, Duru’nun el yazısı: “Sabır lokumu. Son kutu. Bundan sonra lokumu dışarıda yiyeceğiz.”'],
      [N, 'Yanındaki masada yeni stajyer. Kulaklığı ters takmış. Sana bakıyor, çaresiz. Kulaklığını çevirip takıyorsun. “Gülümseyerek konuş” diyorsun. Sonra durup ekliyorsun: “Ama sayaca bakma.”'],
      [N, 'Pencereden metrobüs yolu görünüyor. Kırmızı stop lambaları. Bir nehir.']],
      route: [['masa_anlasma', 'j2k'], ['', 'j3']] },

    j2k: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'Cebinde bir gümüş anahtar. Cumartesiden beri. Kasanın anahtarı. Bir anlaşmanın anahtarı.'],
      [N, 'Rüstem cuma bir mesaj atmıştı: “Cüneyt’in avukatı masa on dördün kaydını istiyor. Senin sesin var o kayıtta. ‘Altınlar, gerisi umurumda değil.’ Mahkemede bunu kullanacaklar.”'],
      [N, 'Bir anlaşma. Bir kayıt. Bir tanıklık. Bir gümüş anahtar ve kalın harflerle bir ad.']],
      route: [['serkan_kabul', 'j_kara'], ['', 'j3']] },

    j_kara: { set: 'ofis', mood: 'gece', on: ['serkan'], lines: [
      [N, 'Serkan Bey zarfı masanın ortasına itiyor. Kalem zarfın üstünde. Mavi.'],
      ['serkan', 'Bak. Bu şehirde iki tür insan var. Bekleyenler ve bekletenler. Cüneyt Bey bekletti, yakalandı. Ben bekledim, yakalanmadım. Sen de anahtarı aldın. Sen de bir anlaşma yaptın. Bizden birisin artık.'],
      [N, 'Pencereden metrobüs yolu. Kırmızı stop lambaları. On birde bir savcı gelecek. Rüstem gelecek. Senin bir anahtarın ve bir kaydın var. Bir de bir sözleşmen.'],
      [N, 'Serkan Bey gülümsüyor. Gülümsemesi yüzüne oturuyor bu sefer. İlk defa.']],
      ipucu: 'İki anlaşma bir masada. Hangisinin altına adını yazdığın, bu hikâyenin hangi katta biteceğini belirler.',
      choices: [
        { t: 'Kalemi al. İmzala. Anahtarı cebinde tut. Kimseye bir şey söyleme.', to: 'e_dokuzuncu', set: 'son_dokuzuncu' },
        { t: 'İmzala. Ama on birde Rüstem’e anahtarı ve kaydı ver. Geç ama ver.', to: 'e_terfi', set: 'son_terfi' }] },

    j3: { set: 'resmi_daire', on: ['rustem', 'duru'], lines: [
      [N, 'On bir. Kargoyol’un toplantı odası bir anlığına bir adliye koridoru. Rüstem, yanında gerçek bir savcı. Kırklarında bir kadın, bir dosya, bir sicil numarası. Kimse sormuyor, ama söylüyor.'],
      [N, 'Rüstem seni görüyor. Bir dürüm yok elinde. Plazaya dürüm sokmamışlar. Gülümsüyor. Bıyığının altında. “Bir saat” diyor. “Bir saat sonra çiğ köfteciye.”'],
      [N, 'Savcı ifadeni alıyor. Bir masa, bir kâğıt, bir kalem. Bir haftayı anlatıyorsun. Bir çanta. Bir mandalina. Bir defter. Dört nota. Bir kanarya. Bir yazıcı, bir kaktüs. Bir anahtar. Bir düğün.'],
      [N, 'Savcı kalemini bırakıyor. “Delillerinizi biz topladık sanıyorduk” diyor. “Siz toplamışsınız.” Sonra bir şey daha: “Dört nota mı? Bizim adliyenin santrali de aynı müziği çalıyor. Hıçkırığıyla.”'],
      [N, 'Duru kapıda. Kulaklığı boynunda değil. Çantasında. Yapışkan notlarını masasından toplamış, bir zarfa koymuş. “İstifa ettim” diyor. “Bu sabah. Bir yapışkan nota yazdım. Bölge müdürünün ekranına yapıştırdım.” Ne yazdığını sormuyorsun. Biliyorsun.'],
      ['duru', 'Sen ne yapacaksın? Ben bir oyun yazacağım. Adı belli. Ama oynayacak biri lazım. Bir de dinleyecek biri. Akşam Sabahat Teyze’de altın günü varmış. Gerçek altınlarla. Gidiyor musun?']],
      next: 'j3b' },

    j3b: { set: 'kafe', on: ['rustem'], tepki: [{ satir: 2, secenekler: [{ t: 'Pano boşalacak mı?', y: 1, ifade: 'notr', cevap: 'Boşalmaz. Ama yer açılır.' }, { t: '(ayran iç)', y: 0 }, { t: 'Bu iş bitmez ki.', y: -1, cevap: 'Bitmez. Ama yavaşlar.' }] }], lines: [
      [N, 'Öğlen bir. Vatan’daki çiğ köfteci. Duvarda Rüstem’in fotoğrafı. Altında yeni bir fotoğraf daha asılmış. Rüstem, bir gelinin arkasında, bir düğün salonunda, elinde bir dürüm. Biri çekmiş, garson asmış.'],
      [N, 'Rüstem iki dürüm söylüyor. Acılı. Seninkini az acılı istiyor. Garson başını sallıyor. Az acılı yok. Rüstem biliyor. Her seferinde soruyor.'],
      ['rustem', 'Otuz yıl. Kırk üç fotoğraf bir ayda. Yüz kırk üç zarf bir gecede. Bir de yüz yirmi bir teyze. Ben bu işi otuz yıldır yanlış yapıyormuşum. Teyzeleri hiç aramamışım.'],
      [N, 'Rüstem dürümünü ısırıyor. Gözleri sulanıyor. Acıdan. Bıyığını peçeteyle siliyor.'],
      ['rustem', 'Bir şey düşünüyorum. Afişler işe yaramıyor. “Polis telefonla para istemez.” Kimse okumuyor. Ama herkes metrobüste. Herkes kulaklıklı. Herkes bir ses duyuyor. Bir ses lazım. Güven veren bir ses.'],
      [N, 'Rüstem sana bakıyor. Bir şey demiyor. Dürümünü bitiriyor. Bir ayran. Bir peçete. Bir de bir kartvizit, masanın üstünde, sana doğru itilmiş. “Emniyet · Halkla İlişkiler.”'],
      [N, 'Kafenin televizyonunda bir haber: “Kendini savcı olarak tanıtan şebeke çökertildi. Yüzlerce yaşlıya altınları iade edilecek.” Garson sesi açıyor. Bu sefer kısmıyor.']],
      next: 'j4' },
    j4: { set: 'vapur_guverte', on: ['kuzey', 'duru'], lines: [
      [N, 'Akşam beş. Beşiktaş–Kadıköy vapuru. Güverte. Güneş suyun üstünde bir yol çiziyor, vapur o yolun üstünden gidiyor.'],
      [N, 'Kuzey bir yanında, Duru öbür yanında. Kuzey sete gitmedi, “hasta” dedi. Duru işe gitmeyecek bir daha. Sen bir haftanın sonunda bir vapurdasın, Sabahat Teyze’nin atkısıyla.'],
      [N, 'Bir simitçi. Bir çaycı. Bir martı korkuluğun üstünde. Kuzey üç simit alıyor. Biri martıya. Martı simidi havada kapıyor. Duru alkışlıyor.'],
      [N, 'Haydarpaşa. Kız Kulesi solda. Duru bir şey söylüyor, kendi kendine. “Bekleme müziği” diyor. “Hayatımın bir haftası. Dört nota.” Kuzey ıslıkla dört notayı çalıyor. Yanlış. Hıçkırığı da yapıyor. Doğru.'],
      [N, 'İkisi de gülüyor. Sonra ikisi de sana bakıyor. Bir vapurun güvertesinde, bir haftanın sonunda. Bir soru yok yüzlerinde. Bir bekleyiş var. Kimse kimseyi beklemeye almıyor. Sadece bekliyorlar.']],
      next: 'j4b' },

    j4b: { set: 'iskele', on: ['kuzey', 'duru'], lines: [
      [N, 'Kadıköy iskelesi. Saat kulesi. Saati hâlâ beş dakika ileri. Altında kimse yok bugün. Sadece bir bank.'],
      [N, 'Bankın koluna biri bir şey bağlamış. Mavi bir atkı. Etiketi hâlâ üstünde. Rüzgârda sallanıyor.'],
      [N, 'Kuzey atkıya bakıyor. Bir şey diyecek. Demiyor. Duru atkının etiketini okuyor. “Yüzde elli indirimli” diyor. “Bir kurye atkısını bile indirimde almış.”'],
      [N, 'Simitçi aynı simitçi. Midyeci aynı midyeci. Saksafoncu aynı saksafoncu, aynı kötülükte. Kuzey saksafoncunun şapkasına bir yirmilik atıyor. “Gerçek bir saksafoncu” diyor. “Kötü ama gerçek.”'],
      [N, 'Yeldeğirmeni’ne yürüyorsunuz. Duvarlarda grafitiler. Balina, kedi, dev göz. Göz bu sefer seni izlemiyor gibi. Sadece bakıyor.'],
      [N, 'Huzur Apartmanı. Kapının üstünde mermer bir levha: “Huzur Apartmanı · 1968.” Altındaki sprey yazının üstüne biri bir kâğıt yapıştırmış. Sabahat Teyze’nin el yazısıyla: “Huzur var. Ama zile üç kısa, bir uzun.”']],
      next: 'j5a' },

    j5a: { set: 'apartman', on: ['fusun'], lines: [
      [N, 'Huzur Apartmanı’nın merdiveni. Sardunya kokusu. İkinci kat. Füsun Hanım’ın kapısı açık. Kapının önünde yirmi saksı menekşe, merdivene dizilmiş. “Güneş alsınlar” diyor. “Bugün bayram.”'],
      ['fusun', 'Üç kısa, bir uzun. Şifreyi öğrendim. Sabahat söyledi. Dokuz yılda ilk defa. Şimdi ben de kullanıyorum. Kendi kapıma bile.'],
      [N, 'Füsun Hanım Kuzey’in koluna bakıyor. Sonra Duru’nun saçına. Sonra senin atkına. Atkının ucundaki mavi boncuğa. Bir an duruyor. Bir şey biliyor.'],
      [N, '“Gizli dikiş” diyor. “Sabahat bana hiç dikmedi.” Sonra gülüyor. “Diksin. Bel seksen iki.” Kapısını kapatmadan merdiveni çıkıyor, önünüzden.'],
      [N, 'Üçüncü kat. Kapının üstünde pirinç bir zil. Yanındaki kâğıt değişmiş. “Dikiş alınmaz” yok. “Kimseye açmıyorum” yok. Yeni bir kâğıt: “Altın günü. İçeri gel.”']],
      next: 'j5' },
    j5: { set: 'ev', on: ['sabahat', 'fusun', 'kuzey', 'duru'], lines: [
      [N, 'Akşam yedi. Huzur Apartmanı, üçüncü kat. Gerçek altın günü. On iki kadın, on iki fincan, otuz altı börek. Bir de Kuzey, Duru ve sen.'],
      [N, 'Masanın ortasında bordo kese. Ağzı kurdeleyle bağlı. Gizli dikişiyle. Rüstem öğlen getirdi, bir tutanakla. Kesenin içinde kırk çeyrek, on iki bilezik. Mor ışıkta parlayan bir “S.”', '!yem_yok'],
      [N, 'Masanın ortasında bordo kese. Ağzı kurdeleyle bağlı. Rüstem öğlen emanetten getirdi, bir tutanakla. Kesenin içinde kırk çeyrek, on iki bilezik. Hiç yola çıkmamışlar. Sabahat Teyze yine de saydı. Üç kere.', 'yem_yok'],
      [N, 'Nevin Hanım da gelmiş. Moda’dan. Kanaryası Paşa kafesiyle pencerenin önünde. Kanarya dört notayı ıslıkla çalıyor. Kimse öğretmedi. Bir haftada telefondan öğrenmiş.', 'nevin_sen'],
      [N, 'Füsun Hanım’ın kızı Almanya’dan görüntülü bağlanıyor. Bir tablette, masanın başında, bir böreğin arkasında. “Anne, bel?” diyor. Füsun Hanım “Seksen iki” diyor. Kimse itiraz etmiyor.'],
      [N, 'Sabahat Teyze keseyi açıyor. Altınları masaya dökmüyor. Tek tek çıkarıyor. Her birini bir kadının önüne koyuyor. “Saadet’e, kırkıncı yılımızda.” Saadet Hanım bileziği eline alıyor. Ağlıyor. Sessizce.'],
      ['fusun', 'Bu ay ben almıyorum. Ben iki yıl ödünç aldım, sizden, size söylemeden. Bu ay başkası alsın. Defterde yeni biri var mı Sabahat?'],
      [N, 'Sabahat Teyze defteri açıyor. Kareli sayfalar. On iki isim. Bir de bir sayfa: “Altın Günü Hattı.” Bir de en son sayfada, mavi kalemle yazılmış, boş bırakılmış bir satır.'],
      [N, 'Tuşlu telefon dikiş makinesinin üstünde. Kapalı. Bir kedi biblosunun yanında. Arkasındaki kâğıt hâlâ orada.'],
      [N, 'Pencereden sokak. Bir simitçi. Bir kedi. Beyaz araba yok. Bir hafta önce bir çanta karıştı. Şimdi bir salonda on iki kadın, bir ışıkçı, bir oyuncu ve sen.'],
      [N, 'Sabahat Teyze sana bakıyor. Gözlüğünü indiriyor. “Evladım” diyor. “Bir şey söyle. Herkes bekliyor.”']],
      ipucu: 'Bir haftanın sonu, bir salonun ortası. Ne söylediğin, bu hikâyenin kimin yanında, hangi sesle biteceğini belirler.',
      choices: [
        { t: 'Kuzey’e dön. “Bir ışık lazım bu salona. Gölgesiz.”', to: 'e_kuzey', set: 'son_kuzey', if: 'kuzey>=4' },
        { t: 'Duru’ya dön. “Oyunun adı belli. Oynayacak biri de belli.”', to: 'e_duru', set: 'son_duru', if: 'duru>=4' },
        { t: '“Hattı büyütelim. Bütün İstanbul fasulye pişirsin.”', to: 'e_hat', set: 'son_hat', if: 'hat_kur' },
        { t: 'Telefonunu çıkar, Rüstem’i ara. “Bir ses lazım demiştiniz. Benimki olur mu?”', to: 'e_ses', set: 'son_ses', if: 'rustem>=4' },
        { t: 'Cebindeki zarfı çıkar. “Yarın bölge takım lideriyim. Bunu da defterinize yazın.”', to: 'e_terfi', set: 'son_terfi', if: 'serkan_kabul' },
        { t: 'Kalemi al. Defterin boş satırına adını yaz. “On üçüncü kadın değilim ama on üçüncü sandalye olurum.”', to: 'e_altin', set: 'son_altin' }] },

    ...sonlar
  }
};
