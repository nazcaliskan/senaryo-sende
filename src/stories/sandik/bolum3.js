import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 3: "Afiş Gecesi"
// Mekânlar: sokak (Üsküdar matbaası), kuzguncuk/gece (afiş asma), iskele/gece (Deniz'le karşılaşma), sokak/gergin (sabotaj), kuzguncuk/safak (gözleme tezgâhı), kafe.
// KARAKTERLER: tahsin, nuran, semih, deniz, cevdet, hayriye.
// Okunan: foto_ciddi / foto_gulen, ekip_semih / ekip_anne, deniz_tebrik / deniz_igne.
// Bu bölümün bayrakları:
//   afis_cok / afis_az                    matbaada kaç afiş
//   iskele_yardim / iskele_rekabet        gece iskelede Deniz
//   intikam_var / intikam_yok             yırtılan afişlerin cevabı

export const cast = {};

export const bolum3 = {
  start: 'c0',
  nodes: {
    c0: { set: 'sokak', bolum: 'Bölüm 3 · Afiş Gecesi', on: ['semih', 'tahsin'], lines: [
      [N, 'Üsküdar. Bir arka sokak. “Doğan Matbaa · Düğün Davetiyesi, Kartvizit, Seçim.”'],
      [N, 'Matbaacı Doğan Bey seçimleri sever. Seçim zamanı makineleri gece gündüz çalışır. Duvarda yirmi yılın afişleri. Kazananlar, kaybedenler. Hepsi gülümsüyor.'],
      [N, 'Semih’in tasarımı ekranda. Babanın vesikalığı, mor fon, kocaman harfler.', 'foto_gulen'],
      [N, 'Ekranda babanın gülen fotoğrafı. Bir gözü kapalı. Doğan Bey bakıyor. “Bu adam göz mü kırpıyor?” diyor. “Seçim afişinde göz kırpılmaz.” Semih “kırpılır” diyor. “Viral olur.”', 'foto_gulen'],
      [N, 'Ekranda babanın ciddi fotoğrafı. Doğan Bey bakıyor. “Bu adam beni cezalandıracak gibi bakıyor” diyor. “Bunu sevdim. Muhtar dediğin böyle bakar.”', 'foto_ciddi'],
      ['tahsin', 'Kaç tane basalım?'],
      [N, 'Doğan Bey bir fiyat söylüyor. Yüz afiş bir fiyat. Beş yüz afiş daha az fiyat, tanesi. Ama bütçe bir. Excel’in kırmızı hücresi.']],
      ipucu: 'Bütçe tek, duvar çok. Çokluk mu, isabet mi? Mahalle ikisini de fark eder.',
      choices: [
        { t: '“Beş yüz. Kuzguncuk’ta bakmadık duvar kalmasın.”', to: 'c0b', set: 'afis_cok', guven: { oy: +1 } },
        { t: '“Yüz. Ama her biri doğru yere.” Babanın defterini aç.', to: 'c0b', set: 'afis_az', guven: { baba: +1 } }] },

    c0b: { set: 'sokak', on: ['semih', 'tahsin'], lines: [
      [N, 'Makine çalışıyor. Bir ses. Tak tak tak. Afişler birer birer düşüyor. Baban her birini alıp bakıyor. Kendi yüzü. Beş yüz kere.', 'afis_cok'],
      [N, 'Makine çalışıyor. Yüz afiş. Baban defterini açmış. Bir liste: “Hamdi’nin fırın camı. Hayriye’nin bahçe duvarı. Kilisenin panosu, papaz izin verir, 1998’de mektubunu kurtardım.”', 'afis_az'],
      [N, 'Doğan Bey bir rulo bant uzatıyor. Bedava. “Seçim hediyesi” diyor. “Her adaya bir rulo veririm. Cevdet’e de verdim. Cevdet üç rulo aldı.”'],
      [N, 'Afişler bir çuvala giriyor. Semih çuvalı omzuna alıyor. Baban kapıda dönüyor. Duvardaki yirmi yılın afişlerine bakıyor.'],
      ['tahsin', 'Benimki de buraya asılır mı?'],
      [N, 'Doğan Bey bir afişi alıp duvara bantlıyor. En üste. Kazananların yanına. “Şimdilik” diyor. “Kazanırsan kalır.”']],
      next: 'c0c' },

    c0c: { set: 'vapur', on: ['semih', 'tahsin'], lines: [
      [N, 'Vapur. Bir çuval afiş. Güvertede yağmur başlıyor. Çuval ıslanıyor.'],
      [N, 'Semih çuvalı kucaklıyor. Montunu üstüne atıyor. Baban şemsiyesini açıyor, çuvalın üstüne tutuyor. Kendisi ıslanıyor.'],
      ['tahsin', 'Kırk yıl mektupları böyle taşıdım. Kendim ıslanırım, mektup ıslanmaz.'],
      [N, 'Bir yolcu çuvala bakıyor. Bir afiş ucu görünüyor. Babanın yüzü. Yolcu babana bakıyor. Sonra afişe. “Siz misiniz?” diyor. Baban başını sallıyor. Islak.'],
      [N, 'Yolcu bir afiş istiyor. Evine asacakmış. Baban bir tane veriyor. Sonra bir kadın. Sonra bir öğrenci. Kuzguncuk iskelesine varmadan on afiş gidiyor. Üsküdar’a, Beşiktaş’a, Kadıköy’e.'],
      ['semih', 'Amca, bunlar Kuzguncuk’ta oy veremez.'],
      ['tahsin', 'Olsun. Duvarlarına assınlar. Belki bir gün buraya taşınırlar. Kira inerse.']],
      next: 'c1' },

    c1: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran', 'semih'], lines: [
      [N, 'Gece on. Afiş gecesi. Kuzguncuk sessiz. Sadece bir bant sesi: cırrr.'],
      [N, 'Annen önde. Elinde bir tepsi gözleme. Her duvarın sahibine bir tane. İzin parası.'],
      [N, 'Fırıncı Hamdi’nin camı. Annen gözlemeyi uzatıyor. Hamdi camı açıyor. Afiş yapışıyor.'],
      [N, 'Hayriye Teyze’nin bahçe duvarı. Hayriye Teyze pencerede. “Kedimin görmediği yere as” diyor. “Kedim ciddi yüzlerden korkar.”'],
      [N, 'Kilisenin panosu. Papaz kapıda. Baban selam veriyor. Papaz gülümsüyor. “1998” diyor sadece. Pano açılıyor.'],
      [N, 'Semih bir duvara tırmanıyor. Afişi en yükseğe yapıştırıyor. İniyor. Telefonla çekiyor. “Drone çekimi gibi oldu” diyor. Drone yok.'],
      [N, 'Baban her afişten sonra geri çekiliyor. Bakıyor. Düzeltiyor. Bir milim sağa. Bir milim sola. Otuz sekiz yıl zarfların pulunu da böyle düz yapıştırdı.']],
      next: 'c1b' },

    c1b: { set: 'kuzguncuk', mood: 'gece', on: ['semih'], tepki: [{ satir: 3, secenekler: [{ t: 'Bant hırsızı!', y: 1, ifade: 'kahkaha', cevap: 'Bülbül! Geri ver!' }, { t: '(Bülbül’ü kovala)', y: 0 }, { t: 'Bırak, kedi bu.', y: -1, cevap: 'Kampanya bandı ama!' }] }], lines: [
      [N, 'Gece yarısına doğru. Sokağın köşesinde bir gölge. Bir genç. Telefonu kulağında. Sizi izliyor. Cevdet’in yeğeni Selçuk.'],
      [N, 'Selçuk telefonda fısıldıyor. Her afişten sonra. “Bir tane daha. Fırının camı.”'],
      [N, 'Bülbül bir duvarın üstünde. Bandın rulosunu görüyor. Atlıyor. Rulo ağzında. Kaçıyor.'],
      ['semih', 'Bülbül bandı kaptı! Son ruloydu!'],
      [N, 'Kovalamaca. Bülbül çatıya. Semih duvara. Bant çatıdan sokağa yuvarlanıyor, açılarak. Bir şerit. Elli metre. Sokak bir hediye paketi gibi.'],
      [N, 'Selçuk köşede gülüyor. Sonra kendini tutuyor. Telefona: “Bir kedi... boş ver.” Kayboluyor.']],
      next: 'c2' },

    c2: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece yarısı. İskele. Son afiş için. İskelenin panosu mahallenin en görünür yeri. Vapur bekleyen herkes bakar.'],
      [N, 'Panonun önünde biri. Bir merdiven, bir kova tutkal, bir rulo afiş. Deniz. Keten ceket yok. Eşofman, saçları toplanmış, eli tutkallı.'],
      ['deniz', 'Ah. Sen. Pano dolu sayılır. Yarısı benim. Yarısı...'],
      [N, 'Panonun yarısında Deniz’in afişleri. Turuncu, QR kodlu. Öbür yarısında Cevdet. On sekiz yıllık gülüşüyle. Bir boşluk kalmış. Bir afişlik.'],
      [N, 'Deniz merdivenden iniyor. Tutkallı eliyle yüzüne düşen saçı itiyor. Yanağı tutkal oluyor. Fark etmiyor.'],
      ['deniz', 'Boşluk bir tane. Ya sen ya ben. Taş kağıt makas mı?']],
      ipucu: 'Gece yarısı, bir iskelede, bir rakiple bir boşluk. Nasıl paylaştığın, bu yarışın tonunu belirler.',
      choices: [
        { t: 'Boşluğa onun afişini as. Sonra babanınkini Cevdet’inkinin yarısının üstüne.', to: 'c2b', set: 'iskele_yardim', guven: { deniz: +2 } },
        { t: '“Taş kağıt makas.” Oyna.', to: 'c2b', set: 'iskele_rekabet', guven: { deniz: +1 } }] },

    c2b: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz’in afişini boşluğa yapıştırıyorsun. Deniz bir an bakıyor. Sonra kahkahayı basıyor. Babanın afişini Cevdet’in alnının üstüne yapıştırıyorsun. Cevdet’in sadece tespihi görünüyor.', 'iskele_yardim'],
      ['deniz', 'Bu kötü bir şey mi, iyi bir şey mi bilmiyorum. Ama çok komik.', 'iskele_yardim'],
      [N, 'Taş, kağıt, makas. Sen taş. Deniz kağıt. Deniz kazanıyor. Afişini yapıştırıyor. Sonra bir afişini geri söküyor. Senin afişini koyuyor yerine. “Kağıt taşı sarar” diyor. “Ben de sardım.”', 'iskele_rekabet'],
      [N, 'İskele boş. Bir martı. Son vapur gitmiş. Deniz merdivenin basamağına oturuyor. Tutkallı ellerine bakıyor.'],
      ['deniz', 'Biliyor musun, ben Kuzguncuk’ta doğmadım. Beş yıl önce geldim. Kira ucuzdu. Şimdi pahalı. Benim yüzümden belki. Kafeler, influencerlar. Ben bunu düzeltmek için aday oldum. Ya da kendimi affettirmek için.'],
      [N, 'Uzaktan bir ses. Yokuştan. Bir şey yırtılıyor. Kâğıt. Uzun bir cırrrr. Sonra bir tane daha.'],
      [N, 'Deniz ayağa kalkıyor. “Bu ne?” Siz koşuyorsunuz.']],
      next: 'c3' },

    c3: { set: 'sokak', mood: 'gergin', on: ['semih', 'tahsin'], lines: [
      [N, 'Yokuşta üç gölge. Kapüşonlu. Ellerinde maket bıçağı. Duvardan duvara koşuyorlar. Afişler iniyor. Babanın yüzü yere düşüyor. Bir kere. On kere.'],
      [N, 'Semih köşeden çıkıyor. Bağırıyor. Gölgeler dağılıyor. Biri düşüyor. Kalkıyor. Kaçarken bir şey düşürüyor.'],
      [N, 'Bir anahtarlık. Üstünde bir logo: “Cevdet Market · 1989.”'],
      [N, 'Baban yokuşun başında. Pijamasının üstüne montu. Uyuyamamış. Afişlerin yarısı yerde. Ayağının dibinde kendi yüzü, ikiye bölünmüş.'],
      [N, 'Baban eğiliyor. Afişin iki parçasını alıyor. Birleştiriyor. Bakıyor. Bir şey demiyor.'],
      ['semih', 'Amca, bu Cevdet’in yeğeni Selçuk. Kesin. Anahtarlık onun. Gidip onlarınkini yırtalım. Hepsini. Şimdi.'],
      [N, 'Semih maket bıçağını yerden almış. Gölgelerden biri düşürmüş. Sana uzatıyor. Baban sana bakıyor.']],
      ipucu: 'Yırtılan bir afiş bir afiştir. Ama cevabın, bu mahallenin seni nasıl bir aday ailesi olarak hatırlayacağını belirler.',
      choices: [
        { t: '“Yırtmıyoruz. Yenisini asıyoruz. Bu gece.”', to: 'c3b', set: 'intikam_yok', guven: { baba: +1, oy: +1 } },
        { t: 'Bıçağı al. “Bir tanesi. Bakkalın camındaki.”', to: 'c3b', set: 'intikam_var', guven: { oy: -1 } }] },

    c3b: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'semih'], lines: [
      [N, 'Bıçağı yere bırakıyorsun. Çuvalda kalan afişler. Gece ikide yeniden asıyorsunuz. Baban her birini bir milim düzeltiyor. Semih bandı kesiyor. Saat dört.', 'intikam_yok'],
      [N, 'Bakkalın camı. Cevdet’in gülüşü. Bıçak bir çizgi çiziyor. Cevdet’in yüzü ikiye ayrılıyor. Hayriye Teyze’nin penceresinde bir perde kıpırdıyor.', 'intikam_var'],
      [N, 'Baban senin elindeki bıçağa bakıyor. Bir şey demiyor. Arkasını dönüyor. Eve yürüyor.', 'intikam_var'],
      [N, 'Sabah. Ezan. Bir kuş. Yokuşun başında bir köpek, yerdeki afişlerden birinin üstünde uyuyor. Babanın yüzü köpeğin altında. Köpek huzurlu.']],
      next: 'c3c' },

    c3c: { set: 'kuzguncuk_oda', on: ['nuran'], lines: [
      [N, 'Sabah altı. Mutfak. Annen hamur açıyor. Saat altıda. Bir kilo un. İki kilo. Üç.'],
      ['nuran', 'Afiş yırtılır. Gözleme yırtılmaz. Yırtılırsa da yenir.'],
      [N, 'Annen seni yardıma çağırıyor. Hamuru açıyorsun. Yırtılıyor. Annen gülüyor. “Proje yöneticisi” diyor. “Bir hamuru yönetemiyorsun.”'],
      [N, 'Pencereden baban görünüyor. Bahçede. Elinde yırtık afişler. Birini bir masaya koymuş, bantla yapıştırıyor. Yüzünün iki yarısını birleştiriyor. Dikkatle.'],
      [N, 'Annen pencereden bakıyor. Hamurdan elini çekmeden. “Kırk iki yıl” diyor. “Hiçbir şeyi atmaz bu adam. Yırtık bir zarfı bile.”']],
      next: 'c3d' },

    c3d: { tel: { ad: 'Kuzguncuk Dayanışma 🌳', tur: 'grup' }, set: 'kuzguncuk', mood: 'safak', on: ['hayriye', 'cevdet'], lines: [
      [N, 'Sabah yedi. Grup. Fırıncı Hamdi bir fotoğraf atıyor. Yerde yırtık afişler. “Bu ne ayıp?”'],
      ['hayriye', 'Gece kapüşonlular vardı. Gördüm. Biri Selçuk’tu. Yürüyüşünden tanırım.'],
      ['cevdet', 'Komşular, yeğenim bütün gece evdeydi. Ben de evdeydim. Kınıyorum.'],
      [N, 'Kahveci Rıza: “Cevdet abi, Selçuk sabaha karşı kahveye geldi, elinde maket bıçağı vardı, çay içti.” Grup susuyor.'],
      ['cevdet', 'Maket bıçağı... ekmek kesmek için.'],
      [N, 'Hayriye Teyze bir gülen yüz atıyor. Sonra bir tane daha. Sonra bir ekmek. Sonra bir bıçak. Hayriye Teyze emojiyi yeni öğrendi.']],
      next: 'c4' },

    c4: { set: 'kuzguncuk', mood: 'safak', on: ['nuran', 'hayriye', 'cevdet'], lines: [
      [N, 'Sabah sekiz. İskelenin önü. Annen bir tezgâh kurmuş. Bir sac, bir tahta, bir tencere peynir. Bir karton: “Tahsin’in Gözlemesi · Bedava · Oy Yok, Afiyet Var.”'],
      [N, 'Kuyruk. Vapur bekleyenler. İşe gidenler. Öğrenciler. Annen açıyor, katlıyor, çeviriyor. Bir gözleme bir dakika.'],
      [N, 'Hayriye Teyze kuyruğun başında. Kedisi kucağında. Bir gözleme alıyor. Isırıyor. Gözlerini kapatıyor.'],
      ['hayriye', 'Nuran. Kırk yıldır senin gözlemeni yerim. Oyumu kocana vermem. Sana veririm. Ama sen aday değilsin.'],
      [N, 'Bakkalın kapısında Cevdet. Camdaki afişine bakıyor.', 'intikam_var'],
      [N, 'Cevdet camdaki yırtık afişe bakıyor. Sonra iskeleye. Sonra sana. Gülümsüyor. Telefonunu çıkarıyor. Bir fotoğraf çekiyor. Afişin.', 'intikam_var'],
      [N, 'Bakkalın kapısında Cevdet. Duvarlarda babanın afişleri. Yeniden asılmış. Düz. Bir milim bile eğri değil. Cevdet bir afişe yaklaşıyor. Bakıyor. Elini kaldırıyor. İndiriyor. Bakkala giriyor.', 'intikam_yok']],
      next: 'c4b' },

    c4b: { set: 'iskele', on: ['nuran', 'deniz'], tepki: [{ satir: 2, secenekler: [{ t: 'Afiyet olsun!', y: 1, ifade: 'gulumse', cevap: 'Annen bir dahi.' }, { t: '(peynir ekle)', y: 0 }, { t: 'Rakibe gözleme mi?', y: -1, cevap: 'Gözlemenin rakibi olmaz.' }] }], lines: [
      [N, 'Sabah dokuz. Tezgâhın önünde bir turist grubu. Japon. Rehberin elinde bir bayrak. Hepsi gözleme istiyor. Annen kırk gözleme açıyor.'],
      [N, 'Kuyrukta Deniz. Spor kıyafetli. Koşudan dönmüş. Bir gözleme istiyor. Annen bir an duruyor. Rakip aday. Sonra en iyisini veriyor. Bol peynirli.'],
      ['deniz', 'Bu gözleme... bu benim kafemdeki her şeyden iyi. Nuran Hanım, tarifi satar mısınız?'],
      ['nuran', 'Satmam kızım. Ama öğretirim. Salı günleri. Bedava. Oy yok.'],
      [N, 'İmam kuyruğa giriyor. Arkasından papaz. İkisi bir gözlemeyi bölüşüyor. Japon turistler fotoğraf çekiyor. Rehber bir şey anlatıyor. “Kuzguncuk’ta dinler bir gözlemeyi paylaşır.” Turistler alkışlıyor.'],
      [N, 'Kuyruğun sonunda Selçuk. Başı önde. Bir gözleme istiyor. Annen bakıyor. Bir şey demiyor. Gözlemeyi uzatıyor. Selçuk alıyor. Parasını vermek istiyor. Annen almıyor. Selçuk gidiyor. Kızarmış.']],
      next: 'c5' },

    c5: { set: 'kafe', on: ['semih', 'tahsin'], son: true, lines: [
      [N, 'Öğlen. Kahvehane. Semih telefonunu masaya koyuyor. Bir video. Gece. Afiş asma. Rap fonda: “Kapını bilen adam, kapını çalan adam.”'],
      [N, 'İzlenme: yüz bin. Yorumlar: “bu amca benim dedem gibi”, “gözleme teyzeye oy”, “Kuzguncuk’a taşınmak istiyorum”, “kira kaç?”'],
      [N, 'Ve bir video daha. Cevdet’in hesabından. Yırtık bir afiş. Bakkalın camı. Başlık: “Rakiplerimizin seviyesi bu. Biz hizmete devam.” Yüz yirmi bin izlenme.', 'intikam_var'],
      [N, 'Kahvehane bölünmüş. Yarısı bir videoyu izliyor, yarısı öbürünü. Okey taşları masada, kimse oynamıyor.', 'intikam_var'],
      [N, 'Ve bir video daha. Cevdet’in hesabından. Bakkalın önü. Cevdet gülümsüyor. “Gençler afiş yırtmış, kınıyorum. Ben kimsenin afişine dokunmam.” Altında yorumlar: “Selçuk senin yeğenin değil mi abi?” Cevdet videoyu bir saat sonra siliyor.', 'intikam_yok'],
      [N, 'Baban videoyu izliyor. Semih’in telefonunda. Kendi yüzü. Gece. Bir milim sağa, bir milim sola.'],
      ['tahsin', 'Bu adam kim? Ben miyim?'],
      [N, 'Kahveci bir çay koyuyor babanın önüne. Bedava. İlk defa kırk yılda. “Muhtarım” diyor. Şaka mı ciddi mi, belli değil.'],
      [N, 'Telefonun titriyor. Bilinmeyen numara. Bir mesaj: “Cuma akşamı kahvehanede açık oturum. Üç aday. Mahalle soracak. Katılım zorunlu değil ama katılmayan kaybeder. —Muhtarlık.”']],
      gelecek: 'Kahvehane münazarası: üç aday, otuz okey masası, bir televizyonsuz akşam; Hayriye Teyze’nin tek bir sorusu ve babanın kâğıdından okuyamadığı bir cevap.' }
  }
};
