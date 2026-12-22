import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 8: "Uşağın Sırrı"
// Mekânlar: sokak (Rumelifeneri yolu), iskele (Rumelifeneri barınağı, kayalar), hastane (köy sağlık ocağı), yali (Begüm'le), resmi_daire (banka şubesi), yali/gece.
// KARAKTERLER: nihat, necmi, ali, begum, tolga.
// Okunan: delil_fidye, delil_mama, gece_ali, alici_kayit, alici_tolga, kar_yem.
// Bu bölümün bayrakları:
//   nihat_affet / nihat_tolga / nihat_begum     uşağın itirafından sonra
//   para_gercek / para_sahte                    fidye çantası
//   gorev_vapur / gorev_karantina               bu gece sen nerede olacaksın
//   reis_lamba / reis_motor                     Hasan Reis: kırmızı teknenin pruvasına gaz lambası mı, gece Boğaz'ın ağzında motor mu (9-10'da döner)
// Okunan (yeni): necmi_anlas / necmi_polis, alici_iz / alici_foto, kilyos_tolga / kilyos_begum, kar_yem. Yan: Necmi'nin kiralık kedi defteri, Hasan Reis'in yün kazağı (Sultan yavruyken), Nihat'ın zarfı ('Döndüm, yırtarım').

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'sokak', bolum: 'Bölüm 8 · Uşağın Sırrı', on: ['necmi'], lines: [
      [N, 'Öğleden sonra dört. Rumelifeneri. Taksi köyün girişinde bırakıyor. Rüzgâr. Fener. Martılar.'],
      [N, 'Necmi yolun kenarında bekliyor. Kasketi elinde. “Ben attım mesajı” diyor. “Sabah balığa çıktım. Kayalarda bir adam. Takım elbiseli. Eldivenin teki taşta. Öbürü elinde.”'],
      [N, 'Necmi önden yürüyor. Kayalar. Dalgalar. Islak taşlar. Barınağın arkası. Eski kırmızı teknenin yanı.'],
      [N, 'Teknenin gölgesinde biri oturuyor. Sırtını tekneye vermiş. Siyah takım, ıslak. Bir ayakkabısı yok. Ayak bileği şiş. Saçları dağınık. Nihat Bey. İlk defa saçları dağınık.']],
      next: 'h0a' },

    h0a: { set: 'sokak', on: ['necmi'], tepki: [{ satir: 3, secenekler: [{ t: 'Kiralık kedi ne ya!', y: 1, ifade: 'kahkaha', cevap: 'Sektör bu, sektör!' }, { t: '(telefona bak)', y: 0 }, { t: 'Utanmıyor musun?', y: -1, ifade: 'utangac', cevap: 'Utanıyorum. Ama kira var.' }] }], lines: [
      [N, 'Necmi’nin telefonu çalıyor. Zil sesi bir miyav. Necmi açmadan önce kasketini düzeltiyor. “İş” diyor. “Kusura bakma.” Hoparlörü açık kalıyor.'],
      [N, 'Telefondaki ses heyecanlı. “Necmi Abi, yarın klip çekimi var. Bir siyah kedi lazım. Ama uğursuz görünmesin. Bir de rap yapan bir kedi lazım. Var mı?”'],
      [N, 'Necmi bir defter çıkarıyor. Cebinden. Kenarları kıvrık. Kediler, adlar, fiyatlar. “Siyah var” diyor. “Adı Hayri. Uğurludur. Rap yapan yok. Rap yapan kedi bu ülkede yok kardeşim. Bir tane vardı, o da Almanya’ya gitti.”'],
      ['necmi', 'Kiralık kedi işi de bitti zaten. Herkes kendi kedisini çekiyor artık. Telefonla. Ben bu işe başladığımda bir kedinin fotoğrafı için ajans tutarlardı. Şimdi kedi kendi ajansı.'],
      [N, 'Necmi telefonu kapatıyor. Defteri cebine koyuyor. Sonra bir an duruyor. Defteri yine çıkarıyor. Bir sayfayı yırtıyor. Sana uzatıyor. “Sultan” yazıyor üstünde. Altında: “Kiralama değil. Satış. Ben almadım.”', 'necmi_anlas'],
      [N, 'Necmi telefonu kapatıyor. Sana bakıyor. “Polise ifade verdim ya” diyor. “Artık her kiralamada fatura kesiyorum. Kediler de vergi veriyor. Rumelifeneri’nde ilk.”', 'necmi_polis']],
      next: 'h0x' },

    h0x: { set: 'sariyer_sahil', on: ['necmi'], lines: [
      [N, 'Kayalara inen yol. Kaygan. Necmi önde. Kasketini tutuyor, rüzgâr. “Buradan dikkat” diyor. “Geçen yıl bir gelin düştü. Fotoğraf çekiliyordu. Benim kedilerimle.”'],
      [N, 'Bir kaya. Bir yengeç. Bir martı. Bir terlik, tek. Necmi terliği alıyor. Bakıyor. Atıyor. “Bu değil” diyor. “Yaşlı beyin ayakkabısı siyahtı. Rugan.”'],
      [N, 'Dalgalar kayalara vuruyor. Köpük. Necmi bir kayanın üstüne çıkıyor. Bakıyor. Eliyle gösteriyor. Aşağıda, teknenin gölgesinde, siyah bir şey. Bir ayakkabı. Rugan.'],
      [N, 'Necmi aşağı iniyor. Bir genç gibi. Elli yaşında. Kedi hırsızlığı çevik tutuyor insanı.'],
      [N, 'Necmi’nin arkasından iniyorsun. Bir taş kayıyor. Necmi elini uzatıyor, seni tutuyor. Kedi hırsızının eli sıcak, kuru. “Düşme” diyor. “Bu hikâyede bir kişi düştü zaten. Yaşlı bey. Yetmiş yaşında. Ben olsam düşmezdim. Ama ben de yetmiş değilim.”'],
      [N, 'Aşağıdan bir ses. Zayıf, ama dimdik. “Necmi Bey, lütfen bağırmayın. Ayağım kırık değil. Gururum kırık.” Necmi duruyor. Sana bakıyor. “Bu adam düşmüş de yine böyle konuşuyor” diyor. “Ben bu adama hayranım.”']],
      next: 'h1' },

    h1: { set: 'iskele', on: ['nihat', 'necmi'], lines: [
      [N, 'Nihat Bey seni görüyor. Doğrulmaya çalışıyor. Yapamıyor. Bir uşak, bir misafirin önünde oturamaz. Oturuyor.'],
      ['nihat', 'Affedersiniz. Ayağa kalkamıyorum. Kırk yılda ilk defa.'],
      [N, 'Necmi bir şişe su uzatıyor. Nihat Bey eldivensiz eliyle alıyor. İçiyor. Sonra konuşuyor. Bakmadan. Denize.'],
      ['nihat', 'Sabah sandalla karşıya geçtim. Anadolu Feneri. Karantina binası. Pencereden gördüm. Sultan Bey. Bir kafeste. Beni gördü. Miyavladı. Hiç miyavlamaz.'],
      ['nihat', 'İçeri girmeye çalıştım. Bir bekçi. Köpekli. Kaçtım. Sandala. Dalgalar. Kayalar. Ayağım. Sonra bir balıkçı beni buraya bıraktı. Sultan’ı bulduğum yere.'],
      [N, 'Nihat Bey eldivenini çıkarıyor cebinden. Islak. Taşın üstüne koyuyor. Yan yana iki eldiven.'],
      ['nihat', 'Bir şey söylemem lazım. Kırk yıl bu evde hiçbir şey söylemedim. Şimdi söyleyeceğim.']],
      next: 'h1b' },

    h1b: { set: 'iskele', on: ['nihat'], lines: [
      ['nihat', 'Fidye notunu ben yazdım.'],
      [N, 'Dalga. Martı. Necmi kasketini düşürüyor.'],
      ['nihat', 'Can Bey bir gece bana geldi. Ağlıyordu. Üç milyon borç. Kumar. Kötü insanlara. “Beni öldürecekler Nihat amca” dedi. Beni amca derdi küçükken.'],
      ['nihat', 'Bir plan dedi. Sultan’ı üç gün saklarız. Fidye isteriz. Begüm Hanım öder. Borç kapanır. Sultan döner. Kimse incinmez. Ben de... Begüm Hanım’ın kâğıdının çekmecesinin anahtarı bende. Kırk yıldır. Notu ben bastım. Kendi ellerimle.'],
      ['nihat', 'Sonra her gece Necmi’nin mahzenine gittim. Mama götürdüm. Kâse. Sultan Bey yalnız yemez. Bunu bilen tek kişi benim.'],
      ['nihat', 'Sonra Necmi söyledi. Dubai. Bir şeyh. Can Bey Sultan’ı satacakmış. Fidyeden sonra. Bir de sigorta. Üç para. Bir kedi. Bana yalan söyledi. Kırk yıl büyüttüğüm çocuk.'],
      [N, 'Nihat Bey ağlamıyor. Bir uşak ağlamaz. Ama elleri titriyor. İki eli. Eldivensiz.'],
      ['nihat', 'Ben yaşlı bir aptalım. Begüm Hanım’a söyleyin. Ya da söylemeyin. Sizin kararınız. Ben artık hiçbir şeye karar veremem.']],
      ipucu: 'Kırk yıllık bir sadakat bir hatayla kırıldı. Nihat Bey’i ne yapacağın, bu evin bundan sonra nasıl bir ev olacağını belirler.',
      choices: [
        { t: 'Yanına otur. “Sultan’ı birlikte geri getireceğiz. Sonra Begüm Hanım’a sen söyleyeceksin.”', to: 'h1c', set: 'nihat_affet', guven: { begum: +1 } },
        { t: 'Tolga’yı ara. “Bir ifade var. Fidye notunun yazarı.”', to: 'h1c', set: 'nihat_tolga', guven: { tolga: +2 } },
        { t: '“Kalkın Nihat Bey. Yalıya gidiyoruz. Begüm Hanım’a şimdi söyleyeceksiniz.”', to: 'h1c', set: 'nihat_begum', guven: { begum: +2 } }] },

    h1c: { set: 'iskele', on: ['nihat', 'necmi'], lines: [
      [N, 'Ağ kulübesinin kapısı açılıyor. Hasan Reis. Elinde bir demlik, üç bardak. Kimse çağırmadı. Gelmiş. Kıyıda her şey duyulur.'],
      [N, 'Hasan Reis bir bardağı Nihat Bey’e uzatıyor. Sonra eğiliyor. Nihat Bey’in tek kalan ayakkabısının bağcığını bağlıyor. Çözülmüş. Nihat Bey itiraz etmek istiyor. Edemiyor.'],
      [N, 'Hasan Reis “Yedi yıl önce de böyleydin” diyor. “Çamurun içinde, takım elbiseyle. Bir kedi için. Ben o gün sana çay verdim. Bugün de veriyorum.”'],
      [N, 'Nihat Bey çayı içiyor. Bir yudum. İki. Sonra kırmızı teknenin altına bakıyor. Kâse orada. Sabah koyduğu. Dolu. Dokunulmamış.'],
      [N, 'Necmi kasketini yerden alıyor. Silkeliyor. Takıyor. Bir şey söylemiyor. Ama kâseyi teknenin altına, biraz daha derine itiyor. Martılar görmesin. Sultan görsün.']],
      next: 'h1d' },

    h1d: { set: 'iskele', on: ['nihat', 'necmi'], lines: [
      [N, 'Hasan Reis ağ kulübesinin kapısını sonuna kadar açıyor. İçeride ağlar, şamandıralar, bir soba. Sobanın yanında bir kutu. Karton, eski. İçinde bir yün kazak, kedi tüyüyle kaplı. Beyaz.'],
      [N, '“Yedi yıl önce” diyor Hasan Reis. “Bir fırtına sabahı. Kırmızı teknenin altında bir yavru. Sırılsıklam. Bir gözü mavi, bir gözü sarı. Annesi yoktu. Ben bu kazağa sardım. Bu adam geldi, aldı götürdü.” Nihat Bey’i gösteriyor.'],
      [N, 'Nihat Bey kazağa bakıyor. “O gün Hanımefendi’nin doğum günüydü” diyor. “Bir hediye arıyordum. Bir kolye bakıyordum Rumelifeneri’nde. Kolye yoktu. Kedi vardı.”'],
      [N, 'Hasan Reis gülüyor. “Bu kedi her gece teknenin altına giderdi” diyor. “Korkunca oraya. Dalga sesi onu uyuturdu. Kedi büyür, huy büyümez.” Sonra Boğaz’a bakıyor. Kuzeye. “Bu gece fırtına yok. Ama dalga var.”'],
      [N, 'Hasan Reis sana dönüyor. “Bir şey isteyeceksen iste evlat” diyor. “Benim bir motorum var. Bir de bu kulübenin bir lambası. İkisi aynı anda yanmaz. Akü bir tane.”']],
      ipucu: 'Bir motor denizde bir kediyi arar; bir lamba bir kediyi eve çağırır. Akü bir tane.',
      choices: [
        { t: '“Lambayı yak Reis. Teknenin üstüne as. Bütün gece.”', to: 'h1e', set: 'reis_lamba', guven: { begum: +1 } },
        { t: '“Motoru hazırla. Gece Boğaz’ın ağzında bekle.”', to: 'h1e', set: 'reis_motor', guven: { tolga: +1 } }] },

    h1e: { set: 'iskele', on: ['nihat', 'necmi'], lines: [
      [N, 'Hasan Reis bir şey demiyor. Kulübeden eski bir gaz lambası çıkarıyor. Akülü bir projektör değil, eski, camlı. “Akü de sağlam kalsın” diyor. “Bu lambayı yedi yıl önce de yakmıştım. Yavru bu ışığa gelmişti.”', 'reis_lamba'],
      [N, 'Lambayı kırmızı teknenin pruvasına asıyor. Henüz yakmıyor. “Karanlık basınca” diyor. Nihat Bey lambaya bakıyor. Uzun. Bir şey yutkunuyor.', 'reis_lamba'],
      [N, 'Hasan Reis motorun kapağını açıyor. Yağ. Mazot. Bir anahtar. Motor bir öksürüyor, bir öksürüyor, sonra çalışıyor. Martılar havalanıyor. “Dokuzda Boğaz’ın ağzındayım” diyor. “Fikriye’nin Rıfat’ı da orada olacak. İki yaşlı, iki tekne. Yetmez mi?”', 'reis_motor'],
      [N, 'Necmi kasketini çıkarıyor. Hasan Reis’e bakıyor. “Reis” diyor, “ben de gelebilir miyim?” Hasan Reis bir süre ona bakıyor. Yukarıdan aşağıya. “Kedi kaçırmazsan” diyor. Necmi başını sallıyor. Ciddi. “Bu gece kaçırmam.”']],
      next: 'h2' },

    h2: { set: 'hastane', on: ['nihat', 'ali'], lines: [
      [N, 'Köyün sağlık ocağı. Kapalı. Pazar. Dr. Ali’yi arıyorsun. Kırk dakikada geliyor. Barınağın arabasıyla. Bir veteriner çantası.'],
      ['ali', 'Ben veterinerim. İnsan... insan da bir hayvan sayılır. Biyolojik olarak. Ayağınızı görebilir miyim?'],
      [N, 'Nihat Bey bir an tereddüt ediyor. Sonra çorabını çıkarıyor. Dr. Ali bakıyor. Bastırıyor. Nihat Bey bir ses çıkarmıyor. Kırk yıllık disiplin.'],
      ['ali', 'Kırık değil. Burkulma. Kötü bir burkulma. Bir sargı. Bir de buz. Atlar için kullandığım sargı bu, ama işe yarar.'],
      [N, 'Dr. Ali bileği sarıyor. Turuncu bir sargı, at sargısı. Nihat Bey turuncuya bakıyor. Yüzünü buruşturuyor. Siyah takımla turuncu sargı. Ama bir şey demiyor.'],
      [N, 'Tolga kapıda. Burnunda mendil. Defterini çıkarıyor. Nihat Bey’e bakıyor. Nihat Bey başını kaldırıyor. “Ben hazırım” diyor. “Ama önce kedi. Sonra ifade. Bir uşak işini bitirmeden gitmez.”', 'nihat_tolga'],
      ['ali', 'Nihat Bey yürüyemez. Bu gece bir yere gidemez. Kim gidecek?']],
      next: 'h2b' },

    h2b: { set: 'hastane', on: ['nihat', 'ali'], tepki: [{ satir: 2, secenekler: [{ t: 'Bu çok önemli bilgi!', y: 1, ifade: 'saskin', cevap: 'Yedi yıllık bilgi.' }, { t: '(not al)', y: 0 }, { t: 'Şimdi bunun sırası mı?', y: -1, ifade: 'kizgin', cevap: 'Tam sırası. Bu gece lazım.' }] }], lines: [
      [N, 'Dr. Ali sargının ucunu bir çengelli iğneyle tutturuyor. Nihat Bey turuncu sargıya bakıyor. Sonra Dr. Ali’ye. “Teşekkür ederim doktor bey” diyor. “At olarak muamele gördüğüm için de.”'],
      [N, 'Dr. Ali gülüyor. Nihat Bey gülmüyor. Ama gözlerinin kenarı kıpırdıyor. Sonra ciddileşiyor. Sana dönüyor.'],
      ['nihat', 'Bir şey bilmeniz lazım. Sultan Bey korkunca sağ kulağının arkası kaşınır. Oraya iki parmakla dokunursanız sakinleşir. Kimse bilmez. Begüm Hanım bile.'],
      [N, 'Dr. Ali çantasından bir kalem çıkarıyor. Eline yazıyor. Avucuna. “Sağ kulak, iki parmak.” Gösteriyor. “Unutmam artık” diyor.'],
      ['nihat', 'Bir de. Japon mamasını sevmez. Hamsiyi sever. Dolapta kavanoz. Anahtarı yeleğimin cebinde. Alın.']],
      next: 'h2c' },

    h2c: { set: 'sokak', on: ['nihat', 'ali'], tepki: [{ satir: 2, secenekler: [{ t: 'Gazla Ali, gazla!', y: 1, ifade: 'kahkaha', cevap: 'Bu araba gazı bilmez.' }, { t: '(Nihat Bey’e bak)', y: 0 }, { t: 'Yavaş sür biraz.', y: -1, ifade: 'endiseli', cevap: 'Zaten yavaş.' }] }], lines: [
      [N, 'Barınağın minibüsü. Arkada kafes askıları, ön koltukta sen, arka koltukta Nihat Bey, ayağı bir mama çuvalının üstünde. Dr. Ali direksiyonda. Minibüs her virajda bir ses çıkarıyor. Bir inilti.'],
      [N, 'Nihat Bey pencereden bakıyor. Bahçeköy. Orman. Sonra Sarıyer’e iniş. Elleri dizinde. Hâlâ eldivensiz. “Hanımefendi zarfı buldu mu?” diyor birden.'],
      ['ali', 'Hangi zarf? Kimse bana zarf söylemedi. Bu hikâyede herkes bir şey biliyor, bir tek ben kedilerin ateşini biliyorum.'],
      [N, '“Buldu” diyorsun. “Açmadı. Çantasında. Bütün gün omzunda taşıdı.” Nihat Bey bir şey söylemiyor. Gözlerini kapatıyor. Bir süre.'],
      [N, '“Açmasın” diyor sonra. “Ben dönünce yırtarım. Dönmezsem diye yazmıştım. Döndüm.” Dr. Ali aynadan Nihat Bey’e bakıyor. Sonra sana. Minibüs bir çukura giriyor. Kafes askıları zil gibi çalıyor.'],
      [N, 'Yalının kapısında bir kalabalık. Üç teyze, bir muhabir, bir de pizza kuryesi. Kimse pizza istememiş. Kurye yine de bekliyor. “Sultan’a dua ettim” diyor. “Pizzayı da bırakayım mı?”']],
      next: 'h3' },

    h3: { set: 'yali', on: ['begum', 'nihat'], lines: [
      [N, 'Akşam beş. Yalı. Nihat Bey’i bir sandalyede taşıyorsunuz. Sen ve Dr. Ali. İskeleden salona.'],
      [N, 'Begüm Hanım salonda. Kar kucağında. Nihat Bey’i görüyor. Turuncu sargıyı. Islak takımı. Dağınık saçları. Ayağa kalkıyor.'],
      [N, 'Nihat Bey sandalyede doğruluyor. Söylüyor. Her şeyi. Not, anahtar, kâse, Can. Begüm Hanım dinliyor. Kıpırdamadan.', 'nihat_begum'],
      [N, 'Begüm Hanım bir adım atıyor. Nihat Bey’in önünde duruyor. Elini kaldırıyor. Bir tokat mı? Elini Nihat Bey’in dağınık saçına koyuyor. Düzeltiyor.', 'nihat_begum'],
      ['begum', 'Kırk yıl. Kırk yıl saçın hiç dağılmadı Nihat. Bugün dağıldı. Bir kedi için. Ve bir çocuk için. İkisi de benim.', 'nihat_begum'],
      [N, 'Nihat Bey bir şey söyleyecek gibi oluyor. Begüm Hanım’a bakıyor. Sonra sana. Söylemiyor. Sen söylemedin. O söylemedi. Begüm Hanım bir şeyler sezmiş gibi, ama soruyor sadece: “Ayağın ne oldu Nihat?” “Kayalar hanımefendi.”', '!nihat_begum'],
      [N, 'Masada fidye talimatı. 19.45. Sarıyer-Anadolu Kavağı son vapuru. Arka bank. Spor çantası. İki milyon.'],
      ['begum', 'İki milyon. Bankada var. Ama bankalar pazar açık değil. Ve iki milyonu bir spor çantasına koymak... Kocam olsa güler.']],
      ipucu: 'Gerçek para bir kedinin hayatını garanti etmez. Sahte para bir kedinin hayatını riske atar.',
      choices: [
        { t: '“Gerçek para. Risk almayalım. Bir yolunu buluruz.”', to: 'h3b', set: 'para_gercek', guven: { begum: +1 } },
        { t: '“Sahte. Üstte gerçek birkaç deste, altı kâğıt. Zaten Anadolu Feneri’ne gidiyoruz.”', to: 'h3b', set: 'para_sahte', guven: { takip: +1 } }] },

    h3b: { set: 'resmi_daire', on: ['begum'], lines: [
      [N, 'Begüm Hanım bir telefon açıyor. Bir bankanın genel müdürü. Pazar akşamı. “Kerim Bey, kızınızın düğününe ben geldim, hatırlar mısınız? Bir şube açtırmanız lazım. Şimdi.” Kırk dakika sonra Sarıyer şubesi açılıyor. Bir müdür, pijama üstüne ceket. İki milyon. Desteler. Bir spor çantası.', 'para_gercek'],
      [N, 'Begüm Hanım çekmecesinden bir deste çıkarıyor. Gerçek. Bir tane daha. Sonra Nihat Bey yazıcıdan A4 kâğıtları getiriyor, aynı boyda kesilmiş. Bir saat. Salonda, halının üstünde, üçünüz para boyunda kâğıt kesiyorsunuz. Kar kâğıtların üstünde yuvarlanıyor.', 'para_sahte'],
      [N, 'Spor çantası hazır. Ağır. Begüm Hanım fermuarı çekiyor. Sonra açıyor. İçine bir şey koyuyor. Sultan’ın tasması. Altın, taşlı. “Kaçıranlar alırsa” diyor, “Sultan’ın kokusunu taşısınlar. Utansınlar.”']],
      next: 'h3g' },

    h3g: { set: 'resmi_daire', on: ['begum'], tepki: [{ satir: 0, secenekler: [{ t: 'Spor çantası şık ama.', y: 1, ifade: 'kahkaha', cevap: 'Şık değil. Spor.' }, { t: '(fermuarı çek)', y: 0 }, { t: 'Valiz daha iyiydi.', y: -1, ifade: 'kizgin', cevap: 'Talimat spor çantası!' }] }], lines: [
      ['begum', 'Hayatımda ilk defa bir spor çantası alıyorum. Mor. Başka renk yoktu. Kasiyer kız “Sizde mor olur” dedi. Bu cümle bir hakaret mi bilmiyorum.'],
      [N, 'Çantanın etiketi sallanıyor. “Spor Dünyası · Sarıyer.” Begüm Hanım etiketi koparmıyor. “Kaçıranlar baksın” diyor. “Mor bir çanta. Sarıyer’den. Bir teyzeden.”'],
      [N, 'Şubenin müdürü pijamasının paçalarını çorabının içine sokmuş. Kimse fark etmesin diye. Herkes fark ediyor. Bir kasiyer çağrılmış, o da terlikle gelmiş. Gece yarısı açılan bir banka şubesi, pazar günü, bir kedi için.', 'para_gercek'],
      [N, 'Para sayma makinesi dönüyor. Tırr. Tırr. Begüm Hanım makineye bakıyor. “Nihat bu makineden daha hızlı sayardı” diyor. “Bozuk parayı bile. Kırk yıl hiç bir kuruş eksik çıkmadı.”', 'para_gercek'],
      [N, 'Halının üstünde son kâğıt destesi. Kenarları biraz yamuk. Nihat Bey turuncu sargılı ayağını uzatmış, makası tutuyor. Elleri titremiyor artık. “Kırk yıl gümüş parlattım” diyor. “Kâğıt kesmek bunun yanında hiç.”', 'para_sahte'],
      [N, 'Begüm Hanım bir desteyi kaldırıyor. Işığa tutuyor. Gerçek paranın filigranı. Sahte kâğıdın hiçbir şeyi. “Fidye notunu da böyle ışığa tutmuştuk” diyor. Sonra Nihat Bey’e bakıyor. Uzun. Nihat Bey makası bırakıyor.', 'para_sahte']],
      next: 'h3c' },

    h3c: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Akşam altı. Sahil. Kırk kedinin akşam yemeği. Fikriye Teyze bankta. Seni görünce kalkıyor. “Bu gece mi?” diyor. Haberi almış. İki yüz teyze her şeyi duyar.'],
      [N, 'Fikriye Teyze çantasından bir şey çıkarıyor. Bir fener. Eski, metal, büyük. “Rıfat’ın” diyor. “Gençken bunu bana vermişti. Gece balığa çıkardı. ‘Kaybolursan bunu yak, seni bulurum’ derdi.”'],
      [N, 'Feneri sana uzatıyor. Ağır. Pilleri yeni. “Bu gece sen yak” diyor. “Kedi de ışığa gelir. Yorgun kedi ışığa gelir.”'],
      [N, 'Kırk kedi kâselerinin başında. Tek kulaklı başını kaldırıyor. Sana bakıyor. Sonra yemeğine dönüyor.'],
      ['fikriye', 'Ben de çıkacağım bu gece. Bütün teyzeler. Kıyı boyunca. Her birinin elinde bir fener. Kilyos’tan Rumelifeneri’ne. Bir zincir. Kediler bizi bilir.']],
      next: 'h3e' },

    h3e: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Fikriye Teyze telefonunu çıkarıyor. Grup. “Sarıyer Kedi Gönüllüleri.” Dört yüz on iki üye. Sesli mesaj basıyor. Telefonu ağzına çok yakın tutuyor. Bağırıyor.'],
      [N, '“Yoklama! Kilyos!” Cevaplar yağıyor. “Saadet burada, gözlüğüm takılı!” “Garipçe, Nermin, iki fener, bir termos.” “Rumelifeneri, Hasan Reis’in kulübesinin önü, ben ve kızım ve kızımın kaynanası.”'],
      [N, 'Bir mesaj daha. Bir erkek sesi. “Teyze ben Emre. Nişantaşı’ndaki Neko, mama dükkânı. Fenerim yok. Ama dükkânın vitrinindeki bütün mumları getiriyorum. Yetmiş iki tane.” Fikriye Teyze başını sallıyor. “Yetmiş iki” diyor. “Hesabı tuttu.”'],
      [N, 'Fikriye Teyze telefonu cebine koyuyor. Tek kulaklı kedi ayaklarının dibinde. Fikriye Teyze ona bakıyor. “Sen de gelir misin?” Tek kulaklı yürüyüp gidiyor. “Gelmez” diyor Fikriye Teyze. “Ama nöbet tutar. Benim kediler böyledir.”']],
      next: 'h3d' },

    h3d: { set: 'yali', mood: 'gece', on: ['lara'], lines: [
      [N, 'Yalının önünde bir korna. Pembe. Lara’nın arabası. Lara iniyor. Pembe ceket yok. Siyah bir eşofman. Saçlarını toplamış. Bir görev kılığı.'],
      [N, 'Lady Fıstık arka koltukta. Sırtında küçük bir yelek. Üstünde yazıyor: “K9.” Lara “köpek yeleği” diyor. “Kedi yeleği bulamadım. Fıstık umursamıyor.”'],
      ['lara', 'Ben gelmesem olmazdı. Vapur ile fener arasında bir araba lazım. Ben de araba kullanıyorum. Fıstık da burnunu.', 'lara_baris'],
      ['lara', 'Kavgalıyız biliyorum. Bu gece değil. Bu gece bir kedi var. Yarın kavga ederiz. Söz.', 'lara_kavga'],
      [N, 'Lara bagajı açıyor. İçinde iki fener, bir battaniye, bir kutu kedi maması, bir de bir paket kurabiye. “Teyzelerden” diyor. “Gruptan. Her birimize bir paket. Kurabiyesiz operasyon olmaz dediler.”'],
      [N, 'Lady Fıstık camdan yalıya bakıyor. Kar pencerede. İki kedi birbirine bakıyor. Hiçbiri tıslamıyor. Bir şey değişiyor.', 'kar_yem'],
      [N, 'Lady Fıstık camdan yalıya bakıyor. Boş pencerelere. Kulaklarını dikiyor. Bir kedi kokusu arıyor. Bulamıyor.', '!kar_yem']],
      next: 'h3h' },

    h3h: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Mutfak. Begüm Hanım ocağın başında. Bir demlik. Bu sabah Fikriye Teyze’den öğrendiği gibi. Su, çay, bekleme. Nihat Bey kapıda, sandalyesinde. Kendisi istemiş buraya getirilmeyi.'],
      [N, 'Begüm Hanım iki bardak dolduruyor. İnce belli. Üst raf, sol. Birini Nihat Bey’e uzatıyor. Nihat Bey bardağa bakıyor. Kırk yılda bir kere bile ona çay uzatılmamış.'],
      [N, 'Begüm Hanım bir zeytin tabağı koyuyor. Üç zeytin. “Üçüncüyü hep istedim” diyor. “Hiç söylemedim. Sen de hiç sormadın. Kırk yıl. İki zeytin.”'],
      [N, 'Nihat Bey üçüncü zeytine bakıyor. Sonra Begüm Hanım’a. “Hanımefendi defteri okumuş” diyor. Begüm Hanım çayından bir yudum alıyor. “Kürek yazıyordu” diyor. “Bir de affedin yazıyordu. Çizmişsin. Okunuyor.”'],
      [N, 'Kimse bir şey demiyor. Kar mutfağa giriyor. Nihat Bey’in turuncu sargısını kokluyor. Sonra sargının üstüne kıvrılıyor. Nihat Bey kımıldamıyor. Bir kedi uyuyor. Bir uşak çayını içiyor. Bir hanımefendi bekliyor.', 'kar_yem'],
      [N, 'Kimse bir şey demiyor. Dışarıda Lara’nın arabasının kornası. Bir kere, kısa. Begüm Hanım bardağını bırakıyor. “Git” diyor sana. “Ben burada beklerim. Nihat’la. Kırk yıldır beklemeyi bilmiyordum. Şimdi öğreniyorum.”']],
      next: 'h4' },

    h4: { set: 'yali', mood: 'gece', on: ['tolga', 'ali', 'nihat'], lines: [
      [N, 'Akşam altı buçuk. Salon. Bir harita. Boğaz. Sarıyer iskelesi. Anadolu Kavağı. Anadolu Feneri. Üç nokta.'],
      [N, 'Tolga haritanın başında. Burnu kızarmış. Bir plan. İki yer, aynı saat. Vapur 19.45. Karantina 21.00. Can ikisinde de olamaz. Biri tuzak.'],
      ['tolga', 'Resmi ekip çağırırsam Can kaçar. Necmi söyledi, Can’ın polislerde tanıdığı var. Ben, Ali, sen. Bir de Lara arabasıyla. Dört kişi. İki yer.', 'nihat_tolga'],
      ['tolga', 'Resmi ekip yok. Kaçıranlar izliyor. Ben, Ali, sen. Bir de Lara arabasıyla. Dört kişi. İki yer.', '!nihat_tolga'],
      [N, 'Nihat Bey sandalyede. Turuncu sargı. Bir şey söylüyor. “Karantina binasının arka kapısı denize açılıyor. Bir iskele var. Sabah oradan sandalla yaklaştım. Kapı 3. Anahtar...” Can’ın düşürdüğü anahtar cebinde. Kapı 3.'],
      [N, 'Lara telefonunu masaya koyuyor. Haritada pembe nokta. Anadolu Feneri. Kıpırdamıyor. “Alıcı orada” diyor. “İki saattir. Ya uyuyor ya bekliyor. Ben uyumuyor diyorum.”', 'alici_iz'],
      [N, 'Tolga kargo formunun fotoğrafını büyütüyor. “Uçak yok” diyor. “Can henüz bilmiyor. Bilince kediyi karadan taşıyamaz. Tekneyle taşır. Bu gece. Ağızdan çıkacak.”', 'alici_foto'],
      [N, 'Tolga defterine bakıyor. “Kilyos’taki büfe, Hilton’daki kahvaltı, Kilyos 3 şamandırası. Can bu üç gün Boğaz’ın ağzından hiç ayrılmamış. İzmir yalan. Bunu mahkemede söyletirim.”', 'kilyos_tolga'],
      [N, 'Begüm Hanım bir köşede. Elinde Can’ın Instagram hikâyesi, ekran görüntüsü, kendi çekmiş. “Kilyos” diyor. “Benim götürdüğüm yer. Oradan saklanıyor benden. Oradan.”', 'kilyos_begum'],
      [N, 'Kilyos’taki büfecinin sözünü anlatıyorsun. Şans adlı bir tekne. Gece yarısı, Anadolu tarafına. Tolga haritaya bir ok çiziyor. Kilyos’tan Anadolu Feneri’ne. “Kedi karadan değil, denizden gidip geliyor” diyor. “Bu gece de denizden gidecek.”', 'bufe_ode'],
      [N, 'Dr. Ali çantasını kontrol ediyor. Bir sakinleştirici. Bir taşıma çantası. Bir battaniye. Bir de bir kutu Japon maması.'],
      [N, 'Herkes sana bakıyor. Sen nerede olacaksın? Vapurda, çantayla, Can’ın karşısında? Yoksa karantinada, kapı 3’ün önünde, Sultan’ın kafesinin karşısında?']],
      ipucu: 'Bu gece iki yer var. Seçtiğin yer, Sultan’ı ilk kimin göreceğini belirler.',
      choices: [
        { t: 'Vapurda olacağım. Çanta bende. Can’ın yüzünü göreceğim.', to: 'h4b', set: 'gorev_vapur', guven: { begum: +1 } },
        { t: 'Karantinada olacağım. Anahtar bende. Sultan’ı ben alacağım.', to: 'h4b', set: 'gorev_karantina', guven: { ali: +1 } }] },

    h4b: { set: 'iskele', mood: 'gece', on: ['nihat', 'begum'], son: true, lines: [
      [N, 'Çantayı omzuna alıyorsun. Ağır. Begüm Hanım elini omzuna koyuyor. “Dikkat et” diyor. “Bir kedi için insan ölmez. Ölmesin.”', 'gorev_vapur'],
      [N, 'Anahtarı cebine koyuyorsun. Demir, soğuk. Kapı 3. Dr. Ali yanında, çantasıyla. Tolga vapurda olacak, çantayla. Lara arabada, iki yer arasında.', 'gorev_karantina'],
      [N, 'İskelede Nihat Bey. Sandalyesinde. Buraya taşıtmış. Boğaz’a bakıyor. Kuzey. Anadolu Feneri’nin ışığı yanıp sönüyor. Kırmızı beyaz.'],
      ['nihat', 'Yedi yıl önce bu ışığı görerek bir yavru getirdim bu eve. Bu gece aynı ışık. Getirin onu. Lütfen.'],
      [N, 'Nihat Bey’in telefonu titriyor. Hasan Reis’ten. Bir fotoğraf. Kırmızı tekne, pruvasında bir gaz lambası. Henüz yanmamış. Altında: “Hazır.”', 'reis_lamba'],
      [N, 'Uzakta, Boğaz’ın ağzında, bir motor sesi. Küçük. Öksürerek. Hasan Reis. Erkenden çıkmış. Nihat Bey kafasını sesin geldiği yöne çeviriyor.', 'reis_motor'],
      [N, 'Lara arabanın camını indiriyor. “Kim nereye?” diyor. Kimse cevap vermeden Lady Fıstık camdan başını çıkarıyor. K9 yeleğiyle. Bir kere miyavlıyor. Uzun. Bir sefer düdüğü gibi. Tolga hapşırıyor. Plan başlıyor.'],
      [N, 'Telefonunda Fikriye Teyze’nin grubu. Bir fotoğraf. İskelenin bankları, bir sıra teyze, kucaklarında fenerler. Altında tek kelime: “Hazırız.” Dört yüz on iki kişi aynı mesajı beğenmiş.'],
      [N, 'Saat yedi on beş. Sarıyer iskelesi. Son vapur yanaşıyor. Beyaz, eski, adı “Kavak.” Güvertede yirmi yolcu. Arka bank boş.']],
      gelecek: 'Son vapur: 19.45, bir spor çantası, bir arka bank, Boğaz’ın en kuzeyinde bir karantina binası, bir kapı numarası ve aynı anda iki yerde olmak zorunda kalan dört kişi.' }
  }
};
