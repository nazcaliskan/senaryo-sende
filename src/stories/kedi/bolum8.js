import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 8: "Uşağın Sırrı"
// Mekânlar: sokak (Rumelifeneri yolu), iskele (Rumelifeneri barınağı, kayalar), hastane (köy sağlık ocağı), yali (Begüm'le), resmi_daire (banka şubesi), yali/gece.
// KARAKTERLER: nihat, necmi, ali, begum, tolga.
// Okunan: delil_fidye, delil_mama, gece_ali, alici_kayit, alici_tolga, kar_yem.
// Bu bölümün bayrakları:
//   nihat_affet / nihat_tolga / nihat_begum     uşağın itirafından sonra
//   para_gercek / para_sahte                    fidye çantası
//   gorev_vapur / gorev_karantina               bu gece sen nerede olacaksın

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'sokak', bolum: 'Bölüm 8 · Uşağın Sırrı', on: ['necmi'], lines: [
      [N, 'Öğleden sonra dört. Rumelifeneri. Taksi köyün girişinde bırakıyor. Rüzgâr. Fener. Martılar.'],
      [N, 'Necmi yolun kenarında bekliyor. Kasketi elinde. “Ben attım mesajı” diyor. “Sabah balığa çıktım. Kayalarda bir adam. Takım elbiseli. Eldivenin teki taşta. Öbürü elinde.”'],
      [N, 'Necmi önden yürüyor. Kayalar. Dalgalar. Islak taşlar. Barınağın arkası. Eski kırmızı teknenin yanı.'],
      [N, 'Teknenin gölgesinde biri oturuyor. Sırtını tekneye vermiş. Siyah takım, ıslak. Bir ayakkabısı yok. Ayak bileği şiş. Saçları dağınık. Nihat Bey. İlk defa saçları dağınık.']],
      next: 'h0x' },

    h0x: { set: 'sariyer_sahil', on: ['necmi'], lines: [
      [N, 'Kayalara inen yol. Kaygan. Necmi önde. Kasketini tutuyor, rüzgâr. “Buradan dikkat” diyor. “Geçen yıl bir gelin düştü. Fotoğraf çekiliyordu. Benim kedilerimle.”'],
      [N, 'Bir kaya. Bir yengeç. Bir martı. Bir terlik, tek. Necmi terliği alıyor. Bakıyor. Atıyor. “Bu değil” diyor. “Yaşlı beyin ayakkabısı siyahtı. Rugan.”'],
      [N, 'Dalgalar kayalara vuruyor. Köpük. Necmi bir kayanın üstüne çıkıyor. Bakıyor. Eliyle gösteriyor. Aşağıda, teknenin gölgesinde, siyah bir şey. Bir ayakkabı. Rugan.'],
      [N, 'Necmi aşağı iniyor. Bir genç gibi. Elli yaşında. Kedi hırsızlığı çevik tutuyor insanı.']],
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
      next: 'h3c' },

    h3c: { set: 'sariyer_sahil', on: ['fikriye'], lines: [
      [N, 'Akşam altı. Sahil. Kırk kedinin akşam yemeği. Fikriye Teyze bankta. Seni görünce kalkıyor. “Bu gece mi?” diyor. Haberi almış. İki yüz teyze her şeyi duyar.'],
      [N, 'Fikriye Teyze çantasından bir şey çıkarıyor. Bir fener. Eski, metal, büyük. “Rıfat’ın” diyor. “Gençken bunu bana vermişti. Gece balığa çıkardı. ‘Kaybolursan bunu yak, seni bulurum’ derdi.”'],
      [N, 'Feneri sana uzatıyor. Ağır. Pilleri yeni. “Bu gece sen yak” diyor. “Kedi de ışığa gelir. Yorgun kedi ışığa gelir.”'],
      [N, 'Kırk kedi kâselerinin başında. Tek kulaklı başını kaldırıyor. Sana bakıyor. Sonra yemeğine dönüyor.'],
      ['fikriye', 'Ben de çıkacağım bu gece. Bütün teyzeler. Kıyı boyunca. Her birinin elinde bir fener. Kilyos’tan Rumelifeneri’ne. Bir zincir. Kediler bizi bilir.']],
      next: 'h3d' },

    h3d: { set: 'yali', mood: 'gece', on: ['lara'], lines: [
      [N, 'Yalının önünde bir korna. Pembe. Lara’nın arabası. Lara iniyor. Pembe ceket yok. Siyah bir eşofman. Saçlarını toplamış. Bir görev kılığı.'],
      [N, 'Lady Fıstık arka koltukta. Sırtında küçük bir yelek. Üstünde yazıyor: “K9.” Lara “köpek yeleği” diyor. “Kedi yeleği bulamadım. Fıstık umursamıyor.”'],
      ['lara', 'Ben gelmesem olmazdı. Vapur ile fener arasında bir araba lazım. Ben de araba kullanıyorum. Fıstık da burnunu.', 'lara_baris'],
      ['lara', 'Kavgalıyız biliyorum. Bu gece değil. Bu gece bir kedi var. Yarın kavga ederiz. Söz.', 'lara_kavga'],
      [N, 'Lara bagajı açıyor. İçinde iki fener, bir battaniye, bir kutu kedi maması, bir de bir paket kurabiye. “Teyzelerden” diyor. “Gruptan. Her birimize bir paket. Kurabiyesiz operasyon olmaz dediler.”'],
      [N, 'Lady Fıstık camdan yalıya bakıyor. Kar pencerede. İki kedi birbirine bakıyor. Hiçbiri tıslamıyor. Bir şey değişiyor.', 'kar_yem'],
      [N, 'Lady Fıstık camdan yalıya bakıyor. Boş pencerelere. Kulaklarını dikiyor. Bir kedi kokusu arıyor. Bulamıyor.', '!kar_yem']],
      next: 'h4' },

    h4: { set: 'yali', mood: 'gece', on: ['tolga', 'ali', 'nihat'], lines: [
      [N, 'Akşam altı buçuk. Salon. Bir harita. Boğaz. Sarıyer iskelesi. Anadolu Kavağı. Anadolu Feneri. Üç nokta.'],
      [N, 'Tolga haritanın başında. Burnu kızarmış. Bir plan. İki yer, aynı saat. Vapur 19.45. Karantina 21.00. Can ikisinde de olamaz. Biri tuzak.'],
      ['tolga', 'Resmi ekip çağırırsam Can kaçar. Necmi söyledi, Can’ın polislerde tanıdığı var. Ben, Ali, sen. Bir de Lara arabasıyla. Dört kişi. İki yer.', 'nihat_tolga'],
      ['tolga', 'Resmi ekip yok. Kaçıranlar izliyor. Ben, Ali, sen. Bir de Lara arabasıyla. Dört kişi. İki yer.', '!nihat_tolga'],
      [N, 'Nihat Bey sandalyede. Turuncu sargı. Bir şey söylüyor. “Karantina binasının arka kapısı denize açılıyor. Bir iskele var. Sabah oradan sandalla yaklaştım. Kapı 3. Anahtar...” Can’ın düşürdüğü anahtar cebinde. Kapı 3.'],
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
      [N, 'Saat yedi on beş. Sarıyer iskelesi. Son vapur yanaşıyor. Beyaz, eski, adı “Kavak.” Güvertede yirmi yolcu. Arka bank boş.']],
      gelecek: 'Son vapur: 19.45, bir spor çantası, bir arka bank, Boğaz’ın en kuzeyinde bir karantina binası, bir kapı numarası ve aynı anda iki yerde olmak zorunda kalan dört kişi.' }
  }
};
