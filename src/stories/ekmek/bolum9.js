import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 9: "Yedi Saniye"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: ev/safak (cumartesi sabahı, haftanın özeti), kafe/safak (fırında savaş meclisi), sokak/safak (Beşiktaş Meydanı, kurulum),
//   iskele (sahne arkası, Tuna), sokak/disko (festival sahnesi), sokak/gece (meydan dağılırken), iskele/gece (rıhtım).
// KARAKTERLER: anne, gamze, hamdi, doruk, tuna, berk, mujgan, necdet.
// Okunan önceki bayraklar: sozlesme_*, doruk_kurgu, doruk_sadik, canli_*, berk_affet, berk_tehdit, halay_yardim, mujgan_dur, mujgan_kaldir,
//   mujgan_yaninda, protokol_*, uyuyan_*, ucu_*, itiraz_*, kanit_*, anne_destek, tram_poz, reklam_*.
// Bu bölümün bayrakları:
//   plan_kayit / plan_mikrofon / plan_firin / plan_metin   festival planı (plan_metin yalnızca sozlesme_imza ile)
//   son_imza / tuna_red                    sahne arkasında Tuna’nın son teklifi (son_imza da sozlesme_imza koyar)
//   fisilti_kes / fisilti_birak            ham kayıttaki Berk’in fısıltısı (plan_kayit)
//   mik_hamdi / mik_sevim                  mikrofonu ilk kime verdiğin (plan_mikrofon)
//   tuna_el / tuna_soz                     meydanda Tuna’yla son an

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 9 · Yedi Saniye', on: ['anne'], lines: [
      [N, 'Cumartesi. Sabah altı. Beş gün geçti. Beş günde şunlar oldu.'],
      [N, 'Salı: Hamdi Usta doktoru dinlemedi, fırına döndü. Gamze bir tabure koydu fırının önüne. Usta oturarak çalışıyor artık. Oturarak bile kırk beş yıl.'],
      [N, 'Çarşamba: Berk, Doruk’un kapısını çaldı. Lahmacunsuz. Bir saat kaldı. Doruk sonra sana tek kelime yazdı: “Konuştuk.” Ertesi gün kanalın açıklamasında yeni bir satır: “Kamera: Berk.”', 'berk_affet'],
      [N, 'Çarşamba: Berk’ten haber yok. Kulaklığının kopuk kablosu Doruk’un masasında duruyor. Doruk onu atmıyor.', 'berk_tehdit'],
      [N, 'Perşembe: Sevim Teyze’nin sözleşmesini okudun. Üç yıl münhasırlık, karşılığında ödeme yok. Bir avukata gösterdin. Avukat güldü. “Bu sözleşme değil, dilek kipi” dedi.', 'halay_yardim'],
      [N, 'Cuma: Annenin hesabı dört yüz bin oldu. Dördüncü ders: “Büyümek bir şey kaybetmektir.” Beşinci ders, bugün, canlı: “Kopya nasıl yakalanır.”'],
      [N, 'Ve bu sabah: Necdet Bey’den bir mesaj. “Meydana elli yatak gönderiyorum. Uyku köşesi. Tuna bana itibar dersi verdi. Ben de ona yatak dersi vereceğim.”'],
      ['anne', 'Kalk. Yüzünü yıka. Ördekli pijamayı giy. Evet, pijamayı. Bugün o pijama bir bayrak.']],
      next: 'i1' },

    i1: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi', 'doruk', 'anne'], lines: [
      [N, 'Sabah yedi. Hamdi Fırını. Tezgâhın etrafında bir meclis. Gamze, Hamdi Usta taburesinde, Doruk Pamuk’la, annen defteriyle. Ucu tezgâhın altında.'],
      [N, 'Tezgâhın üstünde bir kâğıt. İrem’in gönderdiği festival akışı. On bir: açılış. On iki: Altın Başak lansmanı, usta ekmek keser. On iki on beş: “tescil töreni.” On iki yirmi: sen, mikrofon, yedi saniye.'],
      ['hamdi', 'Ben o sahneye çıkmam. Fabrika hamurunu ben kesmem. Bıçağım kırk beş yıllık. Fabrika hamuruna değerse körelir.'],
      ['gamze', 'Ön protokolü imzaladım. Yedi gün. Bugün son gün. Sahnede “evet” dersem bitiyor. “Hayır” dersem altı milyon gidiyor. Ama babamın adı kalıyor.', 'protokol_imza'],
      ['gamze', 'İmzalamadım. Ama onlar sahnede imzalatacak. Kameraların önünde. Tuna öyle dedi: “Kimse kameraların önünde hayır demez.”', 'protokol_dur'],
      ['doruk', 'Ham kayıt bende. Laptopta. Sahnedeki ekrana bağlanabilirim. İrem’in yaka kartı var, sahne arkasına girer. Yedi saniye yayına, meydana değil. Meydan canlı duyar.'],
      ['anne', 'Ben kalabalığın içindeyim. Telefon tripodda. Dört yüz bin kişi. Benim yayınımda düğme yok. Benim yayınımda sadece tebeşir var.'],
      [N, 'Telefonun titriyor. Müjgan Hanım: “Sayfa açık. Bir milyon yüz bin kişi bekliyor. Ne olursa olsun, kelimesi kelimesine.”', 'mujgan_dur'],
      [N, 'Telefonun titriyor. Müjgan Hanım: “Eski sayfayı kapattım. Necdet Bey şirketin hesabını verdi. ‘Uykum Yatak · Resmi.’ İki yüz bin takipçi. Az ama dürüst. Meydandayım.”', 'mujgan_kaldir'],
      [N, 'Herkes sana bakıyor. Ucu bile tezgâhın altından başını çıkarmış. Plan senin. Ne yapacaksınız?']],
      ipucu: 'Bir meydan, bir sahne, yedi saniyelik bir düğme. Seçtiğin yol, bu cümlenin bugünden sonra kimin cümlesi olarak anılacağını belirler.',
      choices: [
        { t: '“Ham kaydı ekrana veriyoruz. Sekiz sıfır üç. Herkes görsün.”', to: 'i2', set: 'plan_kayit', guven: { doruk: +1 } },
        { t: '“Pamuk’u bana ver. Mikrofonu ben tutacağım, kalabalık konuşacak.”', to: 'i2', set: 'plan_mikrofon', guven: { anne: +1 } },
        { t: '“Sahneye çıkmıyoruz. Gerçek ekmek burada. Meydanı fırına getiriyoruz.”', to: 'i2', set: 'plan_firin', guven: { hamdi: +1 } },
        { t: '“Sözleşmem var. Ben Tuna’nın metnini okuyacağım. Siz karışmayın.”', to: 'i2', set: 'plan_metin', if: 'sozlesme_imza', guven: { gamze: -1, doruk: -1 } }] },

    i2: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Sabah on. Beşiktaş Meydanı. Kartal heykelinin önüne dev bir sahne kurulmuş. Sahnenin arkasında üç kat yüksekliğinde bir ekran. Ekranda dönen bir yazı: “UCUNU DA YEDİM FESTİVALİ.”'],
      [N, 'Sahnenin yanında şişme bir ördek. Sarı, iki kat boyunda. Rüzgârda sallanıyor. Bir kere öne eğiliyor, kalabalık “ooo” diyor.'],
      [N, 'Altın Başak’ın üç kamyonu. Kamyonlardan paketli ekmek dağıtılıyor. Ambalajda Hamdi Usta’nın yüzü, çizim, gülümsüyor. Hamdi Usta hiç böyle gülümsemedi.'],
      [N, 'Meydanın bir köşesinde elli yatak. Uykum Yatak. Bir tabela: “Uyku Köşesi · Ücretsiz · Ayakkabılarla Uzanılır.” Necdet Bey birinin üstünde, uzanmış, elinde termos.'],
      [N, 'Kalabalık beş bin. Belki daha. Ördekli pijamalılar, ellerinde ekmek uçları. Bir grup lise öğrencisi bir pankart açıyor: “MİGRENİMİZ VAR, BURADAYIZ.”'],
      [N, 'Tramvaydaki çocuk annesinin omzunda. Seni görüyor. İki parmağını kaldırıyor. Sen de kaldırıyorsun. Beş bin kişinin içinde iki parmak.', 'tram_poz'],
      [N, 'Kalabalığın içinde renkli bir başörtüsü, elinde püsküllü bir mendil. Sevim Teyze. Sana başını sallıyor. Mendilini cebinden çıkarmış.', 'halay_yardim'],
      [N, 'Sahnenin önünde Ufuk. Ördekli pijama, babanın montunun aynısı. Prova ediyor. “Ucunu da yedim.” Artık çok iyi söylüyor. Senden iyi.']],
      next: 'i2b' },

    i2b: { set: 'sokak', mood: 'safak', on: ['necdet', 'mujgan'], lines: [
      [N, 'Uyku Köşesi. Necdet Bey yatağından doğruluyor, seni yanına çağırıyor. Yandaki yatakta Müjgan Hanım. Uzanmamış. Oturuyor, dimdik, kahve kupası elinde. Ayakkabıları yatağın altında, yan yana.'],
      ['necdet', 'Tuna bu meydanı kiraladı. Ben de yarısını kiraladım. Belediye “ikiniz de ödediniz” dedi. Şimdi yarım meydan benim. Elli yatak. Kimse ayakta karar vermeyecek bugün.'],
      ['mujgan', 'Telefonum şarjda. Powerbank iki tane. Bir de yedek telefon. Ne olursa olsun, kelimesi kelimesine. Muhasebeci yedeksiz çıkmaz.'],
      [N, 'Ufuk yatakların arasından geçiyor. Ördekli pijamayla. Seni görünce duruyor. “Hocam” diyor. “Bugün sahnede sizin cümlenizi söyleyeceğim. Ama bir şey söyleyeyim mi? Ben hep ceset oynadım. İlk defa konuşan biri oldum. Sizin sayenizde.”'],
      [N, '“Ama” diyor Ufuk. “Konuşan biri olunca ne diyeceğini de bilmen lazımmış. Bunu bilmiyordum.” Pijamasının ördeklerine bakıyor. Senin ördeklerine. Gidiyor.']],
      next: 'i3' },


    i3: { set: 'iskele', on: ['tuna'], lines: [
      [N, 'Sahne arkası. İskeleye bakan bir çadır. Kablolar, kasalar, bir jeneratör. Çadırın içinde Tuna. Bugün takım altın rengi. Ayakkabılar yine beyaz.'],
      ['tuna', 'Geldin. Herkes gelir. Bak, şu düğme. Yedi saniye. Benim elimde. Sen ne dersen de, yayına benim dediğim gider. Bu modern bir sözleşme. Kâğıtsız.'],
      ['tuna', 'Metin hazır. “Ucunu da yedim artık resmi. Altın Başak’la her sabah.” On iki kelime. Ufuk da ezberledi. Sen söylemezsen Ufuk söyler. Kimse farkı anlamaz.'],
      [N, 'Tuna bir kâğıt uzatıyor. Metin. Altında küçük bir not: “Gülümse. Dişler görünsün.”'],
      ['tuna', 'Son bir teklif. Sözleşme. Avans iki katı. Bir buçuk milyon. Şimdi. Burada. Meydanın arkasında, iskelenin önünde. Her şeyin başladığı yer.', 'sozlesme_oku'],
      ['tuna', 'Son bir teklif. Sözleşme. Avans iki katı. Bir buçuk milyon. Hayır dedin bir kere. İnsanlar ikinci kere farklı der.', 'sozlesme_yok'],
      ['tuna', 'Sözleşmen var zaten. Madde on dört. İçerik. Madde otuz sekiz. Yüz, ses, kıyafet. Bugün senin değil, bizim günümüz. Gülümse.', 'sozlesme_imza'],
      [N, 'Çadırın dışında kalabalığın uğultusu. Bir davul. Biri mikrofonu deniyor: “Bir, iki. Bir, iki.” Tuna altın kalemi uzatıyor. Ne yapacaksın?']],
      ipucu: 'Bir kalem, bir buçuk milyon, her şeyin başladığı iskele. Ne yaptığın, sahneye kimin adına çıkacağını belirler.',
      choices: [
        { t: 'Kalemi al. İmzala. Bir buçuk milyon. Planı da unut.', to: 'i3b', set: ['son_imza', 'sozlesme_imza', 'plan_metin'], guven: { doruk: -1, gamze: -1 } },
        { t: 'Kâğıdı katla, Tuna’nın cebine koy. “Ben sadece ekmek almaya çıkmıştım.”', to: 'i3b', set: 'tuna_red' }] },

    i3b: { set: 'iskele', on: ['tuna'], lines: [
      [N, 'İmzalıyorsun. Tuna imzayı üflüyor. Her imzayı üfler. “Hoş geldin” diyor. “Bu sefer gerçekten.” Telefonun titriyor. Doruk. Açmıyorsun.', 'son_imza'],
      [N, 'Tuna kâğıda bakıyor. Cebine. Sana. Gülüyor. İlk defa gerçekten. “Bu cümleyi de tescil ettirmeliyim” diyor. Sonra gülmeyi bırakıyor. “Sahneye çık. Yedi saniye benim.”', 'tuna_red'],
      [N, 'Bir asistan çadırın kapısını açıyor. “Usta nerede?” diye soruyor. “Ekmek kesimi on ikide. Usta yok!” Tuna’nın yüzünde ilk çatlak.']],
      route: [['plan_metin', 'i4d'], ['plan_kayit', 'i4a'], ['plan_mikrofon', 'i4b'], ['', 'i4c']] },

    i4a: { set: 'sokak', mood: 'disko', on: ['tuna', 'doruk'], lines: [
      [N, 'On iki yirmi. Sahne. Işıklar. Beş bin kişi. Sana bir mikrofon uzatılıyor. Sunucu bağırıyor: “Ve cümlenin sahibi!”'],
      [N, 'Mikrofonu alıyorsun. Ağzını açmıyorsun. Arkandaki dev ekran kararıyor. Bir saniye. Sonra bir görüntü. İskele. Sabah. Köşede saat damgası: “Pazartesi 08:03.”'],
      [N, 'Sahne arkasında Doruk, İrem’in yaka kartıyla, bir laptopun başında. Pamuk boynunda asılı. Başparmağını kaldırıyor.'],
      [N, 'Ekranda sen. Ördekler. “Abi ben sadece ekmek almaya çıktım. Ucunu da yedim.” Beş bin kişi aynı anda söylüyor, ekranla birlikte. Bir koro.'],
      [N, 'Görüntünün yanına bir belge geliyor. Annenin fotoğrafladığı ekran. “Başvuru sahibi: Viral Medya. Salı 08:12.” Doruk iki tarihi yan yana koymuş. Aralarında kırmızı bir ok: “Bir gün dokuz dakika.”'],
      [N, 'Bir belge daha. Bir ekran fotoğrafı. “@ucunudayedim.resmi · Yönetici: VM-Sosyal.” Kalabalıkta bir uğultu. Biri bağırıyor: “Tişörtümün parası!”', 'kanit_foto'],
      [N, 'Ceketinin içinden bir tişört çıkarıyorsun. Yamuk ördekler, biri ters. Etiketini kaldırıyorsun: “UDY Mağaza · Kat 14.” Kalabalıkta biri kendi tişörtünü çıkarıp aynı etiketi kaldırıyor. Sonra yüz kişi.', 'kanit_tisort'],
      [N, 'Bir ekran görüntüsü daha. Berk’le Tuna. “Hesabı biz açarız, sen karışma.” Tuna’nın adı ekranda, üç kat boyunda.', 'delil_dm'],
      [N, 'Tuna sahnenin kenarında. Düğmeye basıyor. Yayın kesiliyor. Televizyonlarda yedi saniyelik bir siyah ekran. Ama meydan siyah değil. Meydan canlı. Annenin yayını canlı.'],
      [N, 'Ekranda kayıt devam ediyor. Telefonun cebe girdiği an. Karanlık. Ve o fısıltı geliyor, sırada. Doruk sana bakıyor. Laptopun başında, parmağı tuşun üstünde. Kesmek mi, bırakmak mı?']],
      ipucu: 'Kayıtta bir fısıltı var. Onu duyurmak ya da susturmak, kablolu kulaklıklı bir çocuğun bundan sonraki hayatını belirler.',
      choices: [
        { t: 'Başını salla: kes. Fısıltı onun derdi, meydanın değil.', to: 'i5', set: 'fisilti_kes', guven: { doruk: +1 } },
        { t: 'Bırak. Her şey duyulsun. Kesilmemiş kayıt, kesilmemiş.', to: 'i5', set: 'fisilti_birak' }] },

    i4b: { set: 'sokak', mood: 'disko', on: ['tuna', 'hamdi'], lines: [
      [N, 'On iki yirmi. Sahne. Işıklar. Sunucu bir mikrofon uzatıyor. Almıyorsun. Cebinden Pamuk’u çıkarıyorsun. Gri, tüylü. Kalabalıkta bir çığlık: “Pamuuuk!”'],
      [N, 'Sahneden iniyorsun. Kalabalığın içine. Pamuk elinde. Bir saniye düşünüyorsun. Sonra soruyu soruyorsun. Doruk’un sorusunu. “Hayatta en büyük pişmanlığınız ne?”'],
      [N, 'Ördekli pijamalı bir genç: “Bu festivale gelmek. Ekmekleri plastik.” Bir kadın: “Tişörtü almak. Üç yüz kırk dokuz lira.” Bir öğrenci: “Kursa yazılmak. Harçlığımla.”'],
      [N, 'Yanında annen, telefon tripodda. Dört yüz bin kişi her cevabı duyuyor. Gecikmesiz.'],
      [N, 'Sahnenin kenarında Tuna düğmeye basıyor. Televizyonlar yedi saniye kararıyor. Ama sen sahnede değilsin. Sen kalabalıktasın. Kalabalığın düğmesi yok.'],
      [N, 'Kalabalık yarılıyor. Bir tabure taşıyan bir kız. Gamze. Taburenin üstüne bir adam oturtuyor. Önlüklü. Beyaz bıyıklı. Hamdi Usta.'],
      [N, 'Kalabalıkta renkli bir başörtüsü öne çıkıyor. Sevim Teyze. Tuna onu bugün de ısınma bölümüne yazmış. Mendil elinde. Pamuk’a bakıyor.'],
      [N, 'Pamuk elinde. İki kişi önünde. Kime uzatacaksın?']],
      ipucu: 'Bir mikrofon, iki ses. Hangisini önce duyurduğun, bu meydanın bugünü nasıl hatırlayacağını belirler.',
      choices: [
        { t: 'Hamdi Usta’ya uzat. “Usta, bu ekmek sizin mi?”', to: 'i5', set: 'mik_hamdi', guven: { hamdi: +1 } },
        { t: 'Sevim Teyze’ye uzat. “Teyze, sizin pişmanlığınız ne?”', to: 'i5', set: 'mik_sevim', guven: { anne: +1 } }] },

    i4c: { set: 'sokak', mood: 'disko', on: ['tuna', 'hamdi'], lines: [
      [N, 'On iki. Sahne. Sunucu bağırıyor: “Ve şimdi ustamız ekmeği kesecek!” Spot ışığı sahnenin ortasına düşüyor. Bir tezgâh, bir bıçak, paketli bir ekmek. Kimse yok.'],
      [N, 'Sunucu bir daha bağırıyor. “Ustamız!” Kimse yok. Kalabalık uğulduyor. Sahnenin kenarında Tuna telefonda, kulağı kırmızı.'],
      [N, 'Ve meydanın öbür ucundan, çarşıdan, bir koku geliyor. Sıcak ekmek. Gerçek ekmek. Rüzgâr dönmüş. Beş bin kişi aynı anda burnunu kaldırıyor.'],
      [N, 'Annenin yayını. Dört yüz bin kişi. Annen fırının önünde. Arkasında açık bir kepenk, raflarda somunlar, tezgâhta Hamdi Usta taburesinde, bıçağı elinde. “Gerçek ekmek burada” diyor annen. “İki yüz metre. Ücretsiz. Kuyruk yok, mahalle var.”'],
      [N, 'Kalabalığın kenarı kıpırdıyor. Önce on kişi. Sonra yüz. Sonra ördekli pijamalılar, lise öğrencileri, bir çocuk babasının omzunda. Meydan boşalıp çarşıya akıyor. Bir nehir gibi.'],
      [N, 'Sevim Teyze akışın başında. Mendil havada. Bir halay başlıyor, kendiliğinden. Yüz kişi. Sözleşme değil, halay.', 'halay_yardim'],
      [N, 'Necdet Bey yataktan doğruluyor. Kalabalığa bakıyor. Termosunu alıyor. O da yürüyor. Ayakkabılarıyla.'],
      [N, 'Fırının önüne vardığında Hamdi Usta ilk somunu kesiyor. Ucunu sana uzatıyor. Tuna meydanda, boş bir sahnenin önünde, şişme bir ördeğin gölgesinde. Ne yapacaksın?']],
      ipucu: 'Bir ekmeğin ucu uzatılıyor. Onu kime verdiğin, bu günün kimin günü olarak hatırlanacağını belirler.',
      choices: [
        { t: 'Ucu ye. Kameraya bak. “Ucunu da yedim.” Annenin yayınında.', to: 'i5', set: 'firin_ye', guven: { anne: +1 } },
        { t: 'Ucu kalabalığın ilk sırasındaki çocuğa ver. “Bugün senin.”', to: 'i5', set: 'firin_cocuk', guven: { hamdi: +1 } }] },

    i4d: { set: 'sokak', mood: 'disko', on: ['tuna'], lines: [
      [N, 'On iki yirmi. Sahne. Işıklar. Beş bin kişi. Mikrofon. Kâğıt cebinde. On iki kelime. Ezberledin.'],
      [N, 'Kalabalığın içinde bir tripod. Annen. Telefonu sana çevrili. Annen bir şey yapmıyor. Sadece bakıyor. Gözlüğünü çıkarmış.'],
      [N, 'Sahne arkasında Doruk yok. Gamze yok. Hamdi Usta yok. Fırının kepengi kapalı. Bir not: “Bugün kapalıyız. Usta dinleniyor.”'],
      [N, 'Mikrofonu kaldırıyorsun. “Ucunu da yedim” diyorsun. Kalabalık bağırıyor. “Artık resmi.” Kalabalık bağırıyor, biraz daha az. “Altın Başak’la her sabah.” Kalabalık susuyor.'],
      [N, 'Tuna sahneye çıkıyor. Elinde bir belge, çerçeveli. Kaldırıyor. “Ucunu da yedim artık bizim!” Bizim. Herkesin değil. Bizim. Belgenin üstünde küçük harflerle “başvuru” yazıyor. Kimse okumuyor.'],
      [N, 'Ekranda bir ekmek ambalajı. Hamdi Usta’nın çizilmiş yüzü, gülümsüyor. Altında: “Ucunu Da Yedim Ekmeği. Usta tarifiyle.”'],
      [N, 'Kalabalığın arasından bir ses. Bir lise öğrencisi. “Usta nerede?” Bir başkası: “Usta nerede?” Sonra beş yüz kişi. “U-STA-NE-RE-DE!”'],
      [N, 'Tuna düğmeye basıyor. Televizyonlar kararıyor. Ama meydan kararmıyor. Tuna sana dönüyor. “Bir şey söyle” diyor. “Bir şey söyle, sustur onları.” Ne yapacaksın?']],
      ipucu: 'Beş bin kişi bir ustayı soruyor. Ne söylediğin, bu hikâyenin hangi karanlıkta biteceğini belirler.',
      choices: [
        { t: '“Usta tükendi!” Telefonunu kaldır. Un çuvallarının üstündeki videoyu göster.', to: 'i5k', set: 'metin_video', if: 'uyuyan_cek' },
        { t: 'Mikrofona eğil. “Usta fırında. Ekmek de orada.” Sahneden in.', to: 'i5k', set: 'metin_don', guven: { hamdi: +1 } },
        { t: 'Gülümse. Dişler görünsün. Bir şey söyleme. Tuna konuşsun.', to: 'i5k', set: 'metin_sus' }] },

    i5k: { set: 'sokak', mood: 'gece', on: ['tuna'], lines: [
      [N, 'Telefonunu kaldırıyorsun. Ekranda Hamdi Usta, un çuvallarının üstünde, uyuyor. Kalabalık bir saniye susuyor. Sonra uğulduyor. “Ayıp!” Biri. “Ayıp!” Beş yüz kişi. Sana. Tuna gülümsüyor. Düğmeye basmıyor.', 'metin_video'],
      [N, 'Annenin tripodu kalabalığın içinde bir an sallanıyor. Sonra ekran kararıyor. Annen yayını kapatmış. Dört yüz bin kişinin önünde. Hiçbir şey söylemeden.', 'metin_video'],
      [N, 'Sahneden iniyorsun. Mikrofon elinde değil artık. Kalabalık sana yol açıyor. Kimse alkışlamıyor. Kimse yuhalamıyor. Bir yol açıyorlar sadece. Çarşıya doğru. Fırının kepengi kapalı. Not hâlâ orada.', 'metin_don'],
      [N, 'Gülümsüyorsun. Dişler görünüyor. Tuna konuşuyor. Kalabalık dağılıyor, yavaş yavaş, ellerinde paketli ekmeklerle. Ekmeklerin çoğu çöpe gidiyor. Ucu bile koparılmadan.', 'metin_sus'],
      [N, 'Akşam. Meydan dağılıyor. Şişme ördek yarı sönmüş, boynu bükük. Altın Başak’ın kamyonları paketli ekmekleri geri topluyor. Tuna sahnenin arkasında, kasaların arasında, telefonuyla.'],
      ['tuna', 'İyi iş çıkardın. Gördün mü? Dalgayı sen değil ben sürdüm. Ama sen de tahtanın üstündeydin. Pazartesi sabah ofiste ol. Yeni yüzler bulacağız. Senin gibi. Senin gözünle.'],
      [N, 'Tuna elini uzatıyor. Altın bir kalem gibi. Ağır. Ne yapacaksın?']],
      ipucu: 'Bir el uzatıldı. Onu sıkıp sıkmadığın, bu adamın yanında mı karşısında mı uyanacağını belirler.',
      choices: [
        { t: 'Elini sık. “Pazartesi sabah.”', to: 'i6', set: 'tuna_el' },
        { t: 'Elini sıkma. Dön, git. Cebindeki sözleşme ağır.', to: 'i6', set: 'tuna_soz' }] },

    i5: { set: 'sokak', mood: 'gece', on: ['tuna'], lines: [
      [N, 'Fısıltı ekrandan kesiliyor. Kayıt bitiyor. Doruk laptopu kapatıyor. Kalabalıkta biri “Kameraman kim?” diye bağırıyor. Bir başkası: “Kamera: Berk!” Kanalı izleyen biri. Bir alkış.', 'fisilti_kes'],
      [N, 'Fısıltı meydana yayılıyor. “Bu para eder.” Beş bin kişi duyuyor. Kalabalığın arka sırasında kapüşonlu biri dönüp gidiyor. Kablolu kulaklık.', 'fisilti_birak'],
      [N, 'Kalabalığın arasından Berk sahneye çıkıyor. Kimse çağırmadı. Pamuk’u Doruk’tan alıyor. “Ben çektim” diyor. “Ben sattım. Yirmi bine. Tuna’ya.” Meydan susuyor. Sonra alkış. Bir itirafa alkış.', 'fisilti_kes'],
      [N, 'Hamdi Usta Pamuk’u alıyor. İki eliyle. Bir somun tutar gibi. “Bu ekmek benim değil” diyor. “Benim ekmeğim fabrikada yapılmaz. Benim ekmeğim sabah dörtte yapılır. Gelin, görün. İki yüz metre.”', 'mik_hamdi'],
      [N, 'Gamze arkasından bir kâğıt kaldırıyor. Ön protokol. İkiye yırtıyor. Sonra dörde. Kalabalığa atıyor. Konfeti gibi.', 'protokol_imza'],
      [N, 'Gamze sahnenin önüne çıkıyor. Tuna’ya bakıyor. Kameralar ona dönüyor. “Hayır” diyor. Tek kelime. Kameraların önünde. Tuna’nın “kimse hayır demez”i meydanın taşlarına düşüyor.', 'protokol_dur'],
      [N, 'Sevim Teyze Pamuk’u alıyor. “Benim pişmanlığım” diyor. “On bir gün ünlü olmak. Sonra üç yıl halay çekememek.” Mendilini kaldırıyor. “Bugün çekiyorum.” Davulcu ne yapacağını bilemiyor. Sonra vuruyor.', 'mik_sevim'],
      [N, 'Halay başlıyor. Yüz kişi, beş yüz kişi, bin kişi. Meydanın ortasında, Altın Başak kamyonlarının önünde, şişme ördeğin altında. Sözleşme değil, halay.', 'mik_sevim'],
      [N, 'Ucu koparıp ağzına atıyorsun. Annenin telefonuna bakıyorsun. “Ucunu da yedim” diyorsun. Dört yüz bin kişi duyuyor. Yedi saniye gecikmeden. Hamdi Usta ikinci somunu kesiyor, ucunu kendisi yiyor.', 'firin_ye'],
      [N, 'Ucu kalabalığın ilk sırasındaki çocuğa uzatıyorsun. Tramvaydaki çocuk mu, kuyruktaki kız mı, bilmiyorsun. Çocuk ucu iki eliyle alıyor. Isırıyor. “Ucunu da yedim!” diye bağırıyor. Bütün çarşı gülüyor.', 'firin_cocuk'],
      [N, 'Altın Başak’ın genel müdürü sahnenin kenarında. Telefonunu kulağından indiriyor. Gri yüzü bir ton daha griye dönmüş. Kamyonlar kapılarını kapatıyor. Akşam bir açıklama gelecek: “Viral Medya’yla iş birliğimiz sona ermiştir.”'],
      [N, 'Akşam. Meydan dağılıyor. Yerde pankartlar, ekmek kırıntıları, şişme ördek yarı sönmüş, boynu bükük. Tuna sahnenin arkasında, kasaların arasında, telefonuyla.'],
      [N, 'Tuna seni görüyor. Telefonu indiriyor. Beyaz ayakkabıların ucunda ekmek kırıntısı. İlk defa kirlenmiş.'],
      ['tuna', 'Bir şey öğrendim bugün. İnternet unutur. Ama meydan unutmaz. Meydanı hesaba katmamışım. Bir dahakine katarım.'],
      [N, 'Tuna’nın telefonu çalıyor. Ekrana bakıyor. “Savcılık” yazmıyor. Ama bir avukatın adı yazıyor, kendi avukatının. Açmıyor.'],
      [N, 'Tuna elini uzatıyor. Ne yapacaksın?']],
      ipucu: 'Bir el uzatıldı. Onu sıkıp sıkmadığın, bu adamın hikâyede bir dahaki sefere nerede duracağını belirler.',
      choices: [
        { t: 'Elini sık. “Bir dahakine sen de ekmek almaya çık.”', to: 'i6', set: 'tuna_el' },
        { t: 'Elini sıkma. “Ucunu da yedin, Tuna.” Dön, git.', to: 'i6', set: 'tuna_soz', guven: { doruk: +1 } }] },

    i6: { set: 'iskele', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece on bir. Beşiktaş iskelesi. Rıhtımın kenarı. Bir hafta önce burada bir köpek ekmeğini aldı. Bir hafta önce burada biri sana en büyük pişmanlığını sordu.'],
      [N, 'Telefonda annenin yayını hâlâ dönüyor. Kayıt. Bir milyon izlenme. Altında tebeşir yazısı: “Beşinci ders: Kopya nasıl yakalanır. Cevap: Saatlere bak.”'],
      [N, 'Müjgan Hanım’dan mesaj: “Paylaştım. Kelimesi kelimesine. Bir şey daha: Necdet Bey yarın beni yönetim kuruluna çağırdı. Sosyal medya müdürü. On bir yıl muhasebe. Şimdi bu.”', 'mujgan_yaninda'],
      [N, 'Müjgan Hanım’dan mesaj: “Paylaştım. Kelimesi kelimesine.” Başka bir şey yazmıyor. Yazıyor, siliyor. Yazıyor, siliyor.', 'mujgan_masa'],
      [N, 'Bir e-posta. Marka ofisinden. “İtirazınız değerlendirmeye alınmıştır. Ekli delil: saat damgalı kayıt. Ön inceleme sonucu: itirazın kabulü yönünde.”', 'itiraz_anne'],
      [N, 'Bir e-posta. Marka ofisinden. “Başvuru yayımlanmıştır. İtiraz süresi: iki ay.” Formu hâlâ cebinde taşıyorsun. Katlanmış. Kenarları yumuşamış.', 'itiraz_bekle'],
      [N, 'Rıhtımda yalnızsın. Sonra değilsin. Yanına sarı bir şey oturuyor. Bir kulağı dik, öbürü katlı. Ağzında bir şey. Bir ekmeğin ucu. Ayağının dibine bırakıyor.'],
      [N, 'Ucu sana bakıyor. Bekliyor. Bir hafta önce senin ekmeğini aldı. Şimdi geri veriyor. Ucunu.']],
      gelecek: 'İki hafta sonra. Unutulmuş bir cümle, yeni bir pazartesi, bir son karar; bir de bir ekmeğin ucunun kime düşeceği.' }
  }
};
