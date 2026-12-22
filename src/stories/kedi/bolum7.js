import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 7: "Güzellik Yarışması"
// Mekânlar: yali/safak (boş sandal), sokak (otelin önü), gazino (balo salonu, kedi şovu), gazino_ust (kulis), gazino_bahce/gece (teras), iskele/gece.
// KARAKTERLER: lara, can, tolga, begum, ali.
// Okunan: lara_baris / lara_kavga, gece_tolga, gece_ali, delil_sigorta, necmi_polis.
// Bu bölümün bayrakları:
//   kilik_lara / kilik_juri          kedi şovuna nasıl girdin
//   sahne_fistik / sahne_bekle       Lady Fıstık'ın sahnesi
//   alici_kayit / alici_tolga        teras konuşması
//   can_yuzles / can_saklan          Can seni görünce

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'yali', mood: 'safak', bolum: 'Bölüm 7 · Güzellik Yarışması', on: ['begum'], lines: [
      [N, 'Sabah. Yalının iskelesi. Sandal geri gelmiş. Boş. Kürekleri içinde. Bir kâse. Porselen. Altın şeritli. Boş.'],
      [N, 'Nihat Bey yok. Odası toplu. Yatağı yapılmış. Gümüş tepsi yerinde. Eldivenleri yok.'],
      ['begum', 'Nihat kırk yıldır bir sabah bile kahvaltımı geciktirmedi. Kırk yıl. Saat yedi. Tepsi. Çay. Bir gül. Bugün yok.'],
      [N, 'Begüm Hanım mutfakta. Hayatında ilk defa. Çay demlemeye çalışıyor. Demliği bulamıyor. Bir tencereye su koyuyor. Kar tezgâhta, izliyor.'],
      [N, 'Telefonun titriyor. Lara. “Bugün Hilton’da uluslararası kedi şovu var. Lady Fıstık yarışıyor. Katılımcı listesinde bir isim var: ‘Gulf Pets · Gözlemci.’ Bir de bir başka isim: ‘C. B.’ Gel.”']],
      next: 'g0b' },

    g0b: { set: 'yali', mood: 'safak', on: ['begum'], lines: [
      [N, 'Nihat Bey’in odası. Mutfağın arkasında. Küçük. Bir yatak, bir dolap, bir masa. Duvarda tek bir resim. Bir yavru kedi. Islak. Bir balıkçı teknesinin altında. Albümdeki fotoğrafın aynısı.'],
      [N, 'Masada her şey düzgün. Bir kalem, bir gözlük kılıfı, bir dua kitabı. Bir de bir zarf. Krem rengi. Kalın. Arma köşede. Üstünde Nihat Bey’in el yazısı: “Hanımefendiye. Dönmezsem açınız.”'],
      [N, 'Begüm Hanım zarfı alıyor. Elleri titriyor. Zarfı ışığa tutuyor. İçinde bir kâğıt, katlı. Bir şey daha. Sert, küçük. Bir anahtar gibi.'],
      ['begum', 'Dönmezsem açınız. Dönecek. Açmayacağım. Kırk yıldır bu evden bir gece bile ayrılmadı. Dönecek.'],
      [N, 'Begüm Hanım zarfı açmadan çantasına koyuyor. Sonra çantayı omzuna asıyor. Bütün gün çantayı bırakmayacak. Bunu biliyorsun.'],
      [N, 'Dolabın kapağı aralık. İçinde Nihat Bey’in takımları. Beş tane. Hepsi siyah. Bir askı boş. Bir de en altta bir çift lastik çizme. Kuru. Balıkçı çizmesi. Kimse Nihat Bey’i çizmeyle görmedi.']],
      next: 'g0x' },

    g0x: { set: 'yali', on: ['begum'], tepki: [{ satir: 2, secenekler: [{ t: 'Peruk çok güzel!', y: 1, ifade: 'kahkaha', cevap: 'Değil mi? Bir opera prensesi.' }, { t: '(aynaya bak)', y: 0 }, { t: 'Beni tanırlar ama.', y: -1, cevap: 'Kimse bakıcılara bakmaz.' }] }], lines: [
      [N, 'Begüm Hanım’ın giyinme odası. Bir oda kadar dolap. Şapkalar, şallar, eldivenler. Bir çekmece dolusu peruk.'],
      [N, 'Begüm Hanım bir peruk çıkarıyor. Kızıl, kıvırcık. Sana uzatıyor. “Kedi şovuna gidiyorsan tanınmamalısın” diyor. “Can seni Kilyos’ta gördü.”'],
      ['begum', 'Bu peruğu 1989’da Viyana’da taktım. Bir operada. Kocam beni tanımadı, yanıma oturdu, flört etti. Sonra evlendik. Yani yine.'],
      [N, 'Peruğu takıyorsun. Aynada bir yabancı. Kızıl, kıvırcık, biraz dramatik. Begüm Hanım bir gözlük ekliyor. Mor çerçeve. “Mükemmel” diyor. “Bir kedi jürisi gibi.”'],
      [N, 'Kapının yanında Nihat Bey’in sandalyesi. Boş. Kırk yıldır her sabah o sandalyede ayakkabılarını bağlardı. Begüm Hanım sandalyeye bakıyor. Peruğu düzeltiyor. Senin değil, kendi saçını.']],
      next: 'g0y' },

    g0y: { set: 'sokak', on: [], lines: [
      [N, 'Taksi. Kızıl peruk, mor gözlük. Taksici aynadan bakıyor. Bir kere. İki kere. Üçüncüde soruyor: “Opera mı? Harbiye’de konser mi var?”'],
      [N, 'Kedi şovu diyorsun. Taksici başını sallıyor. Anlamış gibi. “Benim kayınvalidem de kedi sever” diyor. “Kırk kedisi var. Sarıyer’de. Fikriye Hanım. Tanır mısınız?”'],
      [N, 'Taksici Fikriye Teyze’nin damadı çıkıyor. Bu şehirde her yol bir teyzeye çıkıyor. Taksimetreyi kapatıyor. “Kayınvalidem duysa beni eve almaz” diyor. “Bakıcıdan para almışım diye.”'],
      [N, 'Harbiye. Taksi duruyor. Taksici bir şey uzatıyor. Bir kurabiye. Kâğıda sarılı. “Kayınvalidem sabah verdi” diyor. “Bakıcı binerse ver dedi. Nereden bildi, bilmiyorum.”'],
      [N, 'Kurabiye kedi şeklinde. Bir gözüne kuru üzüm, bir gözüne kayısı. Mavi ve kehribar olmuyor. Ama olmaya çalışmış.']],
      next: 'g1' },

    g1: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Öğle. Harbiye. Bir otel. Kapıda bir pankart: “İstanbul International Cat Show · Güzellik, Zarafet, Kraliyet.” Önünde bir kuyruk. Taşıma çantaları. Kedi arabaları. Bir kedi bebek arabasında, güneş gözlüklü.'],
      [N, 'Lara kapıda. Pembe bir ceket, pembe bir tasma, kucağında Lady Fıstık. Lady Fıstık’ın başında bir taç. Küçük, pembe, plastik.', 'lara_baris'],
      [N, 'Lara kapıda. Seni görüyor. Gözlerini deviriyor. Ama bir yaka kartı uzatıyor. “Asistan” yazıyor. “Dün kavga ettik. Bugün bir kediyi kurtarıyoruz. Yarın tekrar kavga ederiz.”', 'lara_kavga'],
      [N, 'Kapıdaki görevli giriş kartı istiyor. Yarışmacı, jüri, basın, asistan. İçeri nasıl gireceksin?']],
      ipucu: 'Bir kedi şovuna girmek bir kimlik seçmek demek. Hangi kimlikle girersen salonda o kişi olarak dolaşacaksın.',
      choices: [
        { t: 'Lara’nın asistanı ol. Kedi fırçası elinde, Lady Fıstık’ın taşıyıcısı.', to: 'g1b', set: 'kilik_lara', guven: { takip: +1 } },
        { t: 'Masadaki “Jüri Asistanı” kartlarından birini al. Bir dosya, bir kalem.', to: 'g1b', set: 'kilik_juri' }] },

    g1b: { set: 'gazino', on: ['lara'], lines: [
      [N, 'Lady Fıstık’ın taşıma çantası elinde. Bir fırça cebinde. Lara önde, sen arkada. Görevli bakmıyor bile. Asistanlar görünmezdir.', 'kilik_lara'],
      [N, 'Bir kart, bir dosya, bir kalem. Masadan alıyorsun. Kimse bir şey demiyor. Bir jüri üyesi geçiyor, sana bir bardak su uzatıyor. “Tut” diyor. Tutuyorsun. Artık jüri asistanısın.', 'kilik_juri'],
      [N, 'Balo salonu. Avizeler. Kırmızı halı. Bir sahne. Sahnede bir masa, masada bir kedi, kedinin etrafında üç jüri. Biri kedinin dişlerine bakıyor. Biri kuyruğunu ölçüyor. Biri bir şey yazıyor.'],
      [N, 'Salonun etrafında stantlar. Mamalar, tasmalar, kedi kumları, bir de kedi falcısı. Bir stant: turuncu, logolu. “Gulf Pets · Global Premium Pets.” Standın başında iki adam. Takım elbiseli. Biri Arapça konuşuyor, telefonda.'],
      [N, 'Ve standın yanında, bir şampanya bardağıyla, sarı saçlı, beyaz keten ceketli biri. Kolunda bir altın saat. Can.']],
      next: 'g1c' },

    g1c: { set: 'gazino', on: ['lara'], tepki: [{ satir: 4, secenekler: [{ t: 'Kedi falı ne ya!', y: 1, ifade: 'kahkaha', cevap: 'Kediler her şeyi bilir canım.' }, { t: '(falcıyı dinle)', y: 0 }, { t: 'Saçmalık bunlar.', y: -1, ifade: 'kizgin', cevap: 'Saçmalık da bir fal.' }] }], lines: [
      [N, 'Stantların arasında mor bir çadır. Bir tabela: “Madam Pati · Kedi Falı.” İçeride bir kadın. Türban gibi bağlanmış bir şal, kocaman küpeler. Kucağında siyah bir kedi.'],
      [N, 'Madam Pati seni çağırıyor. Elini. Kızıl peruğuna bakıyor. “Sen jüri değilsin” diyor. “Sen bir şey arıyorsun.” Lara arkandan iteliyor. “Otur” diyor. “İki dakika. Fıstık yorgun.”'],
      [N, 'Madam Pati siyah kediyi masaya koyuyor. Kedi bir iskambil destesinin üstüne yatıyor. Madam Pati kedinin altından bir kart çekiyor. Bir deniz feneri resmi. Kırmızı beyaz.'],
      [N, 'Madam Pati bir kart daha çekiyor. Bir dalga. Bir tane daha. Bir tekne. Kırmızı. Ters çevrilmiş.'],
      ['lara', 'Madam, bunlar fal kartı mı, Boğaz turu broşürü mü?'],
      [N, 'Madam Pati Lara’ya bakmıyor. Sana bakıyor. Sesi alçalıyor. “Beyaz bir kedi denize atlayacak” diyor. “Korkma. Kediler suyu sevmez ama evlerini daha çok sever.”'],
      [N, 'Madam Pati elini uzatıyor. “Yüz lira” diyor. Lara ödüyor. Çadırdan çıkarken siyah kedi arkandan miyavlıyor. Bir kere. Uzun.']],
      next: 'g2' },

    g2: { set: 'gazino', on: ['lara', 'can'], lines: [
      [N, 'Anons: “Uzun tüylü kategorisi. Lady Fıstık, sahneye.”'],
      [N, 'Lara sana dönüyor. Lady Fıstık’ı uzatıyor. “Taşıyıcı sensin” diyor. “Sahneye sen çıkaracaksın.” Bütün salon sahneye bakacak. Can da.', 'kilik_lara'],
      [N, 'Jüri başkanı sana dönüyor. “Asistan, kategori listesi” diyor. Listeyi uzatıyorsun. Başkan okuyor. “Lady Fıstık.” Sahnenin kenarında duruyorsun. Bütün salon sahneye bakacak. Can da.', 'kilik_juri'],
      [N, 'Can stantta. Arapça konuşan adamla bir şey konuşuyor. Bir tablet. Bir fotoğraf. Beyaz bir kedi. Adam başını sallıyor. Bir zarf. Can zarfı ceketinin iç cebine koyuyor.']],
      ipucu: 'Sahne bir dikkat dağıtıcı. Herkes sahneye bakarken kimse stanta bakmaz. Ya da tam tersi.',
      choices: [
        { t: 'Sahneye çık. Lady Fıstık’la. Herkes sana baksın, Lara stanta gitsin.', to: 'g2b', set: 'sahne_fistik', guven: { takip: +1 } },
        { t: 'Sahneye çıkma. Kalabalığın arasından standa yaklaş.', to: 'g2b', set: 'sahne_bekle', guven: { tolga: +1 } }] },

    g2b: { set: 'gazino', on: ['lara', 'can'], lines: [
      [N, 'Sahne. Işıklar. Lady Fıstık’ı masaya koyuyorsun. Lady Fıstık jüriye bakıyor. Jüriye tıslıyor. Salon gülüyor. Jüri başkanı Lady Fıstık’ın dişlerine bakmak istiyor. Lady Fıstık başkanın parmağını ısırıyor. Hafifçe. Salon alkışlıyor.', 'sahne_fistik'],
      [N, 'Salonun öbür ucunda Lara stantta. Telefonu elinde, Can’ın arkasında. Bir fotoğraf. Can, zarf, Arapça konuşan adam. Lara sana bir başparmak kaldırıyor.', 'sahne_fistik'],
      [N, 'Kalabalık. Herkes sahneye bakıyor, Lady Fıstık’a. Sen stanta yaklaşıyorsun. Bir broşür alıyorsun. Can’ın sesi iki adım ötede. “...akşam dokuzda Anadolu Feneri’nde... kargo uçağı yarın sabah altıda...” Adam “cash” diyor. Can “önce fidye” diyor.', 'sahne_bekle'],
      [N, 'Jüri karar veriyor. Lady Fıstık: “En Karakterli Kedi.” Bir rozet. Lara sahneye koşuyor, ağlıyor, Lady Fıstık’ı öpüyor. Lady Fıstık onu da ısırıyor.'],
      [N, 'Can terasa çıkıyor. Arapça konuşan adamla. Bir sigara.']],
      next: 'g2c' },

    g2c: { set: 'gazino_ust', on: ['lara'], lines: [
      [N, 'Kulis. Dar bir koridor. Kafesler, fırçalar, saç kurutma makineleri. Bir İran kedisinin sahibi kedisinin tüyünü fönlüyor. Kedi uyuyor. Sahibi ağlıyor. “Üçüncü oldu” diyor. “Üç yıldır üçüncü.”'],
      [N, 'Bir Bengal kedisi kafesinden kaçmış, koridorda koşuyor. Arkasında üç kişi. Biri sana çarpıyor. Lady Fıstık’ın rozeti yere düşüyor. Alıyorsun.'],
      [N, 'Koridorun sonunda Gulf Pets’in adamı. Telefonda. Arapça. Sonra İngilizce, kısa: “Tonight. Nine. Fener.” Telefonu kapatıyor. Seni görüyor. Bir kulis görevlisi sanıyor. Boş kahve bardağını uzatıyor. Alıyorsun.'],
      [N, 'Lara arkandan yetişiyor. Nefes nefese. “Can terasa çıktı” diyor. “Yalnız değil.”']],
      next: 'g2d' },

    g2d: { set: 'gazino_ust', on: ['lara', 'tolga?gece_tolga'], lines: [
      [N, 'Kulisin kapısında bir garson. Siyah yelek, papyon, tepside şampanya. Burnu kıpkırmızı. Tolga. Gece nöbetinden beri uyumamış. Gülmemek için tepsiye bakıyorsun.', 'gece_tolga'],
      ['tolga', 'Garson kılığı. Kedi şovunda polis kılığı olmaz. Hapşu! Bu salonda üç yüz kedi var. Ben ölüyorum. Ama buradayım.', 'gece_tolga'],
      [N, 'Telefonuna bir mesaj. Dr. Ali: “Gece düşündüm. Biri çipi çıkarırsa ensede bir kesik kalır. Küçük. İki dikiş. Bir veteriner yapmıştır. Ben o dikişi görsem tanırım. Kimin dikişi olduğunu da.”', 'gece_ali'],
      [N, 'Telefonuna bir mesaj. Begüm Hanım: “Çantam omzumda. Zarf içinde. Açmadım. Sen de açma dersen açmam. Sultan’ı bul.”', 'gece_begum'],
      [N, 'Lara Lady Fıstık’ı bir fön makinesinin önüne tutuyor. Fıstık’ın tüyleri havalanıyor. Bir aslan gibi. “Sakin ol” diyor Lara. Kime söylediği belli değil. Kediye, sana, kendine.'],
      [N, 'Terasın kapısı aralık. Dışarıdan bir duman. Bir kahkaha. Can’ın kahkahası. Bir de bir ses. Arapça. Rüzgâr sesleri karıştırıyor.']],
      next: 'g3' },

    g3: { set: 'gazino_bahce', mood: 'gece', on: ['can'], lines: [
      [N, 'Teras. Boğaz manzarası. Akşamüstü. Can ve alıcı korkuluğa yaslanmış. Bir saksının arkasındasın. Bir palmiye. Plastik.'],
      [N, 'Alıcı İngilizce konuşuyor. “Kedi sağlıklı mı? Şeyh hasta kedi istemez.” Can: “Japon maması yiyor. Uşak getiriyordu. Artık getirmiyor. Uşak dün gece...” Duruyor. “Uşak sorun değil artık.”'],
      [N, 'Uşak sorun değil artık. Nihat Bey. Sabah boş sandal.'],
      [N, 'Alıcı bir şey daha soruyor. “Çip?” Can gülüyor. “Çip çıkarıldı. Bu gece. Bir veteriner. Para verdim. Kedi artık kimsenin değil. Kayıtsız bir kraliyet.”'],
      [N, 'Telefonun cebinde. Kayıt bir dokunuş uzakta. Ya da Tolga’nın numarası.']],
      ipucu: 'Bir teras, bir yeğen, bir alıcı. Kaydetmek bir delil, aramak bir müdahale.',
      choices: [
        { t: 'Kaydı başlat. Kımıldama.', to: 'g3b', set: 'alici_kayit', guven: { takip: +1 } },
        { t: 'Tolga’ya yaz: “Hilton terası. Şimdi.”', to: 'g3b', set: 'alici_tolga', guven: { tolga: +2 } }] },

    g3b: { set: 'gazino_bahce', mood: 'gece', on: ['can', 'tolga'], lines: [
      [N, 'Kayıt. Can’ın sesi. “Bu gece dokuzda Anadolu Feneri. Eski karantina binası. Kargo sabah altıda.” Alıcı: “Fidye?” Can: “Teyzem öder. Sigorta öder. Kedi uçar. Üç para. Bir kedi.” Kahkaha.', 'alici_kayit'],
      [N, 'Mesaj gidiyor. Yirmi dakika. Tolga terasın kapısında. Sivil. Burnunda mendil. Can’ı görüyor. Can Tolga’yı görüyor. Bir saniye. Can sigarasını bırakıyor.', 'alici_tolga'],
      [N, 'Saksı devriliyor. Plastik palmiye yere düşüyor. Ses. Can dönüyor. Seni görüyor. Saksının arkasında, yerde, telefonunla.']],
      ipucu: 'Can seni gördü. Şimdi ya bir yüzleşme ya bir kaçış.',
      choices: [
        { t: 'Ayağa kalk. “Can. Sultan nerede?”', to: 'g4', set: 'can_yuzles', guven: { begum: +1 } },
        { t: 'Kalkma. Saksının arkasında sürünerek kapıya.', to: 'g4', set: 'can_saklan' }] },

    g4: { set: 'gazino_ust', mood: 'gece', on: ['can', 'lara'], son: true, lines: [
      ['can', 'Bakıcı! Sen her yerdesin. Kilyos, Hilton. Sultan mı? Sultan bir yolculukta. Teyzeme söyle, akşam sekiz. Son vapur. Yoksa...', 'can_yuzles'],
      [N, 'Can bunu söylerken geri geri yürüyor. Terasın kapısına. Alıcı başka bir kapıdan çıkıyor. Can koşuyor. Merdiven. Kulis. Kedi kafesleri. Can kafeslerin arasından geçiyor. Bir kafesi deviriyor. Bir Sfenks kaçıyor. Salon çığlık.', 'can_yuzles'],
      [N, 'Kapıya sürünüyorsun. Kapı. Kulis. Can arkandan geçiyor. Seni görmüyor. Koşuyor. Kafeslerin arasından. Bir kafes devriliyor. Bir Sfenks kaçıyor. Salon çığlık.', 'can_saklan'],
      [N, 'Kaçan Sfenks balo salonuna giriyor. Sahneye. Jürinin masasına. Jüri başkanı Sfenks’i kucaklıyor. “En Cesur Kedi” diye bağırıyor biri. Alkış.'],
      [N, 'Can arka kapıdan çıkıyor. Bir taksi. Gidiyor. Tolga koşuyor, yetişemiyor. Hapşırıyor. Bir Sfenks’in yanından geçmiş. Sfenks tüysüz. Ama Tolga yine de hapşırıyor. Psikolojik.'],
      [N, 'Kulis. Lara yanında. Lady Fıstık’ın rozeti elinde. Nefes nefese. Yerde bir şey. Can’ın düşürdüğü. Bir anahtarlık. Bir anahtar. Eski, demir, büyük. Bir etiket: “Karantina · Kapı 3.”'],
      ['lara', 'Anadolu Feneri. Dokuzda. Ama fidye sekizde. Vapurda. İkisi aynı anda olamaz.'],
      [N, 'Telefonun titriyor. Bilinmeyen numara. Bir mesaj. Tek kelime: “Rumelifeneri.” Altında bir fotoğraf. Bir sandal. Bir eldiven. Beyaz. Bir taşın üstünde.']],
      gelecek: 'Uşağın sırrı: Rumelifeneri’nde bir taşın üstünde bir eldiven, kırk yıllık bir sadakat ve Nihat Bey’in kimseye söylemediği bir gece.' }
  }
};
