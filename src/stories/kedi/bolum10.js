import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Kedi Gitti, Fidye Geldi · Bölüm 10 (final): "Sultan"
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Mekânlar: sariyer_sahil/gece (Anadolu Feneri, tekne), vapur_guverte/gece (karşıya geçiş), iskele/gece (Rumelifeneri), iskele/safak, sariyer_sahil/safak.
// KARAKTERLER: can, tolga, nihat, necmi, fikriye, begum, ali, lara.
// Okunan: tekne_atla / tekne_bagir, para_gercek, alici_kayit, delil_sigorta, kafes_bos_ara.
// Yeni bayraklar (Aralık 2026): yorum_oku / yorum_sus (balıkçı teknesinde Lara’nın yayını; j3’te görünür), haber_nihat / haber_sen (Begüm’e müjdeyi kim verir; j4’te görünür). Sonların route’u değişmedi.
// Ek sahneler: teknenin kedisi Kaptan ve Lara’nın yorumları (j1b-j1c), ağ kulübesinde Madam Pati’nin uçuşan falı (j1z), hamsi ve ‘Sultan’ın Kumu’ kavanozu (j3c), telefon (j3d).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'sariyer_sahil', mood: 'gece', bolum: 'Bölüm 10 · Sultan', on: ['can', 'tolga'], lines: [
      [N, 'Teknenin kıçındasın. Dizin kanıyor. Can direksiyonda, elleri havada.', 'tekne_atla'],
      [N, 'İskelenin ucundasın. Sesin kısılmış. Tekne boşta dönüyor. Can direksiyonda, elleri havada.', 'tekne_bagir'],
      [N, 'Tolga iskeleden tekneye bir halat atıyor. Can halatı tutuyor. Tekne iskeleye çekiliyor. Tolga Can’ın bileğine bir şey takıyor. Kelepçe değil. Kendi kemeri. Kelepçe arabada kalmış.'],
      ['can', 'Ben sadece borcumu ödeyecektim. Teyzem öderdi. Herkes kazanırdı. Kedi... kedi neden atladı?'],
      [N, 'Tolga Can’a bakıyor. Sonra denize. “Çünkü kediler kendi kararını verir” diyor. Hapşırıyor. “Sen hiçbir zaman kendi kararını vermedin.”'],
      [N, 'Dr. Ali karantinadan koşarak geliyor. Kucağında tilki yavrusu hâlâ. Lara arkasında, telefonu havada. Kayıtta.', 'kafes_bos_ara'],
      [N, 'Karşı yaka. Rumelifeneri. Bir kilometre. Bir ışık. Kırmızı. Beyaz.']],
      next: 'j0b' },

    j0b: { set: 'sariyer_sahil', mood: 'gece', on: ['tolga'], lines: [
      [N, 'İskele. Tolga cebinden bir mendil çıkarıyor. Temiz olanı. Dizine bastırıyor. “Kedi tırmığından derin değil” diyor. “Ama kedi için tekneye atlayan ilk insansın. Tutanağa yazacağım. Hapşu.”', 'tekne_atla'],
      [N, 'İskele. Sesin yok. Tolga cebinden bir pastil çıkarıyor. Ballı. “Antihistaminikle beraber alıyorum” diyor. “Sana lazım artık. Bütün Boğaz’a bağırdın.” Pastil dilinin üstünde eriyor.', 'tekne_bagir'],
      [N, 'Tolga Can’ı arabanın arka koltuğuna oturtuyor. Kemerle. Can camdan denize bakıyor. Hiç konuşmuyor. Kolundaki altın saat duruyor. Dalga ıslatmış. Saat dokuzu on iki geçe durmuş.'],
      [N, 'Can camı indiriyor. Sana bakıyor. “Kırmızı tekne” diyor. Sesi düz. “Nihat hep anlatırdı. Ben dinlemezdim. Kedi oraya gider. Hep oraya gider.”'],
      [N, 'Can camı kapatıyor. Bir yeğenin tek doğru cümlesi. Tolga motoru çalıştırmıyor. Bekliyor. Herkes bir tekneye bakıyor. Karşı kıyıya geçecek bir tekneye.']],
      next: 'j1' },

    j1: { set: 'vapur_guverte', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Anadolu Feneri’nden Rumelifeneri’ne vapur yok. Köprü uzak. Bir balıkçı. Teknesi küçük, motoru eski. Lara pembe bir yüz lira uzatıyor. Balıkçı almıyor. “Kedi için mi?” diyor. “Bedava.”'],
      [N, 'Tekne Boğaz’ın ağzını geçiyor. Gece. Dalgalar. Karadeniz’in nefesi. Herkes suya bakıyor. Bir beyaz baş. Bir köpük. Bir poşet. Bir martı uyuyor suyun üstünde.'],
      [N, 'Fenerinle suyu tarıyorsun. Dr. Ali öbür taraftan. Tolga ortada, burnunu siliyor, gözlerini kısıyor.'],
      [N, 'Telefonun titriyor. Fikriye Teyze’nin grubu. İki yüz teyze. Gece yarısı.'],
      [N, 'Fikriye Teyze: “Kızlar. Rumelifeneri’nden Kilyos’a kadar bütün kıyı. Her teyze bir fener. Görenler yazsın.” Bir dakika sonra fotoğraflar. Fenerler. Kıyı boyunca. Bir, beş, yirmi. Teyzeler. Gece yarısı. Sabahlıkla.']],
      next: 'j1b' },

    j1b: { set: 'vapur_guverte', mood: 'gece', on: ['tolga', 'lara'], tepki: [{ satir: 1, secenekler: [{ t: 'Kediler seni seviyor.', y: 1, ifade: 'kahkaha', cevap: 'Kediler beni cezalandırıyor.' }, { t: '(mendil uzat)', y: 0 }, { t: 'Sessiz ol, arıyoruz.', y: -1, cevap: 'Hapşırık sessiz olmaz.' }] }], lines: [
      [N, 'Teknenin dibinde bir kedi. Gri, tombul, tek kulaklı. Balıkçının kedisi. Adı Kaptan. Kaptan bütün tekneyi kokluyor. Sonra gidip Tolga’nın kucağına kuruluyor. Tolga donuyor.'],
      ['tolga', 'Kalkmıyor. Neden hep ben? Bütün Boğaz’da bir tane alerjik var, kediler gelip onu buluyor. Hapşu.'],
      [N, 'Balıkçı gülüyor. “Kaptan polis sever” diyor. “Bir kere sahil güvenliğin botuna atladı. Üç gün dönmedi. Rütbe aldı sandık.”'],
      [N, 'Lara pruvada. Telefonu bir selfie çubuğunun ucunda. Ekranda yorumlar şelale gibi akıyor. Bir milyon kişi. “Sağa bak!” “Orada bir şey var!” “Tolga’ya mendil verin!”'],
      ['lara', 'Yorumları okuyayım mı? Bir milyon göz. Biri bir şey görür. Ya da susturayım, sadece deniz kalsın. Sen söyle. Bakıcı sensin.'],
      [N, 'Tolga hapşırıyor. Kaptan irkiliyor, sonra yeniden yerleşiyor. Lara başparmağı ekranın üstünde bekliyor. Ne diyeceksin?']],
      ipucu: 'Bir milyon göz ya da gecenin sessizliği. Seçtiğin, şafakta o kıyıda kimin neyi duyacağını değiştirir.',
      choices: [
        { t: '“Oku. Herkes bir kıyıyı izlesin.”', to: 'j1c', set: 'yorum_oku', guven: { takip: +1 } },
        { t: '“Sustur. Sadece deniz. Sultan sesi duysun.”', to: 'j1c', set: 'yorum_sus' }] },

    j1c: { set: 'vapur_guverte', mood: 'gece', on: ['tolga', 'lara'], lines: [
      [N, 'Lara yüksek sesle okuyor. “Kilyos’tan Ayşe: kumsalda beyaz bir şey!” Poşetmiş. “Garipçe’den Mert: kayalıkta iki göz!” Martıymış. “Ankara’dan Serpil: Tolga evli mi?” Tolga duymazdan geliyor. Kulakları kızarıyor.', 'yorum_oku'],
      [N, 'Lara yorumları kapatıyor. Ekranda yalnız deniz, motorun sesi, Kaptan’ın mırıltısı. Bir milyon kişi bir dakika susuyor. Sonra tek bir mesaj düşüyor, özelden: “Teşekkürler. Uyuyamıyordum.”', 'yorum_sus'],
      [N, 'Rumelifeneri iskelesine yanaşıyorsunuz. Kayalar. Ve kıyıda, kayaların üstünde, yüzlerce küçük ışık. Teyzelerin fenerleri. Bir ışık zinciri. Karanlığın içinde.'],
      [N, 'Kaptan iskeleye atlıyor. Tolga’nın peşinden üç adım. Sonra fikrini değiştirip tekneye dönüyor. Tolga ilk defa bir kediye gücenmiş gibi bakıyor.']],
      next: 'j1x' },

    j1x: { set: 'iskele', mood: 'gece', on: ['fikriye'], lines: [
      [N, 'Rumelifeneri iskelesi. Teknenin yanaşması. Kıyıda teyzeler. Fenerleriyle. Biri bir termos uzatıyor, biri bir battaniye, biri bir kurabiye.'],
      [N, 'Fikriye Teyze en önde. Rıfat Usta’nın feneri elinde. Seni görünce feneri kaldırıyor. Bir selam.'],
      ['fikriye', 'Kızlar bütün kıyıyı taradı. Kilyos’tan buraya. Bir kedi bulduk. Üç tane aslında. Hiçbiri Sultan değil. Ama üçü de aç. Onları da besledik.'],
      [N, 'Bir teyze arkadan bağırıyor: “Fikriye! Benim fenerim bitti!” Bir başkası: “Benimki de!” Teyzeler fenerlerini birbirine uzatıyor. Pil alışverişi. Gece yarısı. Rumelifeneri’nde.'],
      [N, 'Bir teyze sana kurabiye uzatıyor. Kedi şeklinde. “Moral” diyor. Kulağından ısırıyorsun. Teyze yüzünü buruşturuyor. “Kulaktan başlanmaz” diyor. “Kuyruktan. Kuyruk şanstır.”'],
      [N, 'Rıfat Usta da gelmiş. Teknesiyle. Adı “Fikriye.” Fikriye Teyze tekneye bakıyor. Bir şey demiyor. Rıfat Usta da demiyor. İkisi de feneri tutuyor. Aynı feneri.']],
      next: 'j1y' },

    j1y: { set: 'iskele', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Barınağın ucunda Hasan Reis’in ağ kulübesi. Kapı açık. İçeride bir soba yanıyor. Hasan Reis teyzelere çay dağıtıyor. Ağların üstünde oturuyorlar. Sabahlıklarıyla.'],
      [N, 'Nihat Bey kulübenin önünde, sandalyesinde. Telefonunu çıkarıyor. Bir numara arıyor. Hoparlöre almıyor. Ama rüzgâr sesi taşıyor.', 'nihat_affet'],
      [N, '“Hanımefendi. Ben Nihat. Size bir şey söyleyeceğim. Söz vermiştim. Fidye notunu ben yazdım.” Sonra susuyor. Telefonun öbür ucunda bir sessizlik. Uzun.', 'nihat_affet'],
      [N, 'Nihat Bey telefonu kulağında tutuyor. Begüm Hanım’ın sesi çok alçak geliyor. Tek kelime duyuluyor. “Bekle.” Sonra arama kapanıyor. Nihat Bey telefona bakıyor. Neyi bekleyeceğini bilmiyor. Bekliyor.', 'nihat_affet'],
      [N, 'Nihat Bey sandalyesinde dimdik. Ellerinde eldiven yok. Sargılı ayağı kasanın üstünde. Bir uşak, gece yarısı, bir balıkçı kulübesinin önünde. Kırk yıldır ilk defa çalışmıyor. Bekliyor sadece.', '!nihat_affet'],
      [N, 'Hasan Reis Nihat Bey’e bir bardak çay uzatıyor. Nihat Bey alıyor. “Teşekkür ederim” diyor. Hasan Reis “Yedi yıl önce de bunu dedin” diyor. “Bu sefer kedi gelince ben de teşekkür edeceğim.”']],
      next: 'j1z' },

    j1z: { set: 'iskele', mood: 'gece', on: ['fikriye'], tepki: [{ satir: 2, secenekler: [{ t: 'Kurabiye de mi var?', y: 1, ifade: 'kahkaha', cevap: 'Var. Ama Sultan gelince.' }, { t: '(desteye bak)', y: 0 }, { t: 'Fal saçmalık teyze.', y: -1, cevap: 'Saçma ama tutuyor.' }] }], lines: [
      [N, 'Kulübenin köşesinde mor bir şal, kocaman küpeler, omzunda siyah bir kedi. Madam Pati. Rumelifeneri’ne nasıl geldi, kimse bilmiyor. Sabahlık giymiş. Küpeler yine de takılı.'],
      [N, '“Teyzelerin grubundayım” diyor. “Fikriye ekledi. Yüz liralık falı gruptan diye yirmiye bakıyorum.” Desteyi ağ yığınının üstüne seriyor.'],
      ['fikriye', 'Ekledim çünkü kartları tutuyor. Bir de kurabiyesi güzel. Ama bu gece fal yok Pati. Bu gece hepimiz bekliyoruz.'],
      [N, 'Madam Pati dinlemiyor. Siyah kediyi kartların üstüne bırakıyor. Kedi bir kartın üstüne yatıyor. Madam Pati altından çekiyor. Bir güneş. Altında iki kâse.'],
      [N, 'Tolga kulübenin kapısından bakıyor. Kartlara. Kediye. Hapşırıyor. Bütün deste havalanıyor. Kartlar teyzelerin sabahlıklarına yapışıyor.'],
      [N, 'Teyzeler kartları topluyor. Biri “Bende kraliçe çıktı” diyor. Biri “Bende tekne.” Madam Pati gülümsüyor. “Fal toplandı” diyor. “Kimin elinde ne kaldıysa o.”'],
      [N, 'Ayağının dibine bir kart düşmüş. Çeviriyorsun. Bir ayakkabı. Turuncu. Madam Pati göz kırpıyor. Hiçbir şey açıklamıyor. Bu sefer para da istemiyor.']],
      next: 'j2' },

    j2: { set: 'iskele', mood: 'gece', on: ['nihat', 'necmi', 'fikriye'], lines: [
      [N, 'Rumelifeneri balıkçı barınağı. Kırmızı tekne. Altında bir kâse. Porselen. Altın şeritli. Dolu. Yanında bir kâse daha. O da dolu.'],
      [N, 'Teknenin yanında bir sandalye. Plastik. Necmi getirmiş. Üstünde Nihat Bey. Turuncu sargılı ayağı bir kasanın üstünde. Bir battaniye. Gözleri kâsede.'],
      [N, 'Fikriye Teyze yanında. Bir termos. Kırk kedisinden üçü peşinden gelmiş. Kâselere bakıyorlar. Fikriye Teyze kovalıyor. “Sizin değil” diyor. “Kraliyet maması.”'],
      ['nihat', 'Yedi yıl önce bu teknenin altında buldum onu. Bir yavru. Islak. Burası onun evi. Gelirse buraya gelir.'],
      [N, 'Saat bir. İki. Üç. Kimse konuşmuyor. Dalgalar. Teyzelerin fenerleri birer birer sönüyor. Pilleri bitiyor. Fikriye Teyze bir şarkı mırıldanıyor. Eski bir şarkı. Rıfat Usta’nın teknesinin adını taşıyan kadın.'],
      [N, 'Ağların üstünde bir teyze horluyor. Yanındaki onu dürtüyor. Dürten de horlamaya başlıyor. Necmi aralarında oturmuş, ikisinin ritmine kasketiyle tempo tutuyor.'],
      [N, 'Saat üç buçuk. Kayaların arasında beyaz bir şey. Herkes kalkıyor. Nefesler tutuluyor. Rüzgâr esiyor. Beyaz bir poşet havalanıp denize gidiyor. Herkes yerine oturuyor. Kimse kimsenin yüzüne bakmıyor.'],
      [N, 'Saat dört. Şafak yaklaşıyor. Nihat Bey uyuklamış. Necmi kasketini yüzüne kapatmış. Tolga arabada, Can arka koltukta, kemerle bağlı.'],
      [N, 'Teknenin pruvasında Hasan Reis’in gaz lambası. Bütün gece yanıyor. Necmi iki kere fitilini düzeltiyor. Kimse ona söylemeden. Lamba sönmüyor.', 'reis_lamba'],
      [N, 'Boğaz’ın ağzında Hasan Reis’in projektörü. Bütün gece suyu tarıyor. Bir sağa, bir sola. Akü sabaha karşı bitiyor. Işık sararıyor, sönüyor. Hasan Reis karanlıkta küreğe geçiyor.', 'reis_motor'],
      [N, 'Cebinde Begüm Hanım’ın verdiği kırmızı tasma. Elinle yokluyorsun. Deri, basit. Boynunda onun şalı. Rüzgâr dinmiş. Deniz düzleşiyor.'],
      [N, 'Kâseler dolu. Kimse gelmedi.']],
      ipucu: 'Şafak geliyor ve kâseler dolu. Beklemek bir umut, gitmek bir kabul.',
      choices: [
        { t: 'Bekle. Nihat Bey’in yanına otur. Kâselere bak.', to: 'j3', set: 'bekle_safak' },
        { t: 'Kayalara in. Fenerinle her deliğe bak.', to: 'j3', set: 'ara_kaya', guven: { takip: +1 } },
        { t: 'Bu kadar yeter. Yalıya dön. Begüm Hanım’a söylemek lazım.', to: 'j_kayip', set: 'pes_et' }] },

    j3: { set: 'iskele', mood: 'safak', on: ['nihat', 'necmi'], lines: [
      [N, 'Şafak. Gökyüzü pembe. Martılar uyanıyor. Bir tekne motoru. Bir balıkçı ağlarını topluyor.', 'bekle_safak'],
      [N, 'Kayalar. Islak. Kaygan. Fenerinle her delik. Bir yengeç. Bir şişe. Bir terlik. Sonra bir şey. Bir iz. Kumda. Dört pati. Islak. Kırmızı teknenin altına doğru.', 'ara_kaya'],
      [N, 'Kırmızı teknenin altından bir ses. Bir hışırtı. Kâse kıpırdıyor.'],
      [N, 'Birinci kâse devriliyor. Mama kuma dökülüyor. Bir pati. Beyaz. Islak, tuzlu, kumlu.'],
      [N, 'İkinci kâse. Bir baş. Beyaz. Kulaklar. Biri çentikli. Daha çentikli. Bir göz mavi. Bir göz kehribar. Yiyor. İkinci kâseden. Protokol.'],
      [N, 'Nihat Bey uyanıyor. Bakıyor. Kıpırdamıyor. Nefes almıyor. Sonra fısıldıyor. Duyuyorsun.'],
      ['nihat', 'Balıkçı.'],
      [N, 'Sultan başını kaldırıyor. Nihat Bey’e bakıyor. Yedi yıl. Bir kâse. Bir tekne. Bir uşak. Sonra bir şey yapıyor, hiç yapmadığı bir şey. Teknenin altından çıkıyor. Nihat Bey’in turuncu sargılı ayağına sürünüyor.'],
      [N, 'Necmi kasketini çıkarıyor. Fikriye Teyze termosunu düşürüyor. Telefonun elinde. Lara yayında. Bir milyon kişi. Hepsi aynı anda susuyor.'],
      [N, 'Sonra yorumlar patlıyor. Kilyos’tan Ayşe, Garipçe’den Mert, Ankara’dan Serpil. Hepsi aynı kelimeyi yazıyor. Büyük harflerle. “SULTAN.”', 'yorum_oku'],
      [N, 'Yorumlar kapalı. Ama ekranın köşesindeki sayı sessizce artıyor. Bir milyon iki yüz bin. Kimse bir şey yazamıyor. Herkes izliyor.', 'yorum_sus']],
      next: 'j3b' },

    j3b: { set: 'iskele', mood: 'safak', on: ['nihat', 'necmi'], lines: [
      [N, 'Sultan Nihat Bey’in ayağının dibinde. Tüyleri ıslak, tuzlu, kumlu. Bir yerden bir yere bir kilometre yüzmüş bir kedi. Kraliyet değil şimdi. Bir sokak kedisi. Bir balıkçı.'],
      [N, 'Yavaşça eğiliyorsun. İki parmak. Sağ kulağın arkası. Nihat Bey’in hastanede söylediği yer. Dokunuyorsun. Sultan gözlerini kapatıyor. Mırlıyor. Dalgaların sesinin altında.'],
      [N, 'Ensesinde iki dikiş. Küçük, kötü atılmış. Çipin çıkarıldığı yer. Tuzlu suya rağmen temiz. Deniz yarayı yıkamış.'],
      [N, 'Necmi kasketini göğsüne bastırıyor. “Bu limanın kedisi” diyor. “Hep söyledim.” Sesi titriyor. Bir kedi hırsızı ağlıyor. Kimse ona bakmıyor. Herkes kediye bakıyor.'],
      [N, 'Nihat Bey ellerini uzatıyor. Eldivensiz. Sultan’ı kaldırmıyor. Sadece ellerini Sultan’ın iki yanına koyuyor. Isıtıyor. Bir kedi bir uşağın ellerinin arasında, şafakta, kendi doğduğu kıyıda.'],
      [N, 'Cebinden kırmızı tasmayı çıkarıyorsun. Begüm Hanım’ın. Basit, deri. Sultan’ın boynuna takıyorsun. Sultan bir kere başını sallıyor. Sonra unutuyor. Altın tasmayı hiç unutmamıştı.']],
      next: 'j3c' },

    j3c: { set: 'iskele', mood: 'safak', on: ['necmi', 'fikriye', 'nihat'], tepki: [{ satir: 3, secenekler: [{ t: 'Necmi, yapma ya!', y: 1, ifade: 'kahkaha', cevap: 'Yapmadım. Planladım.' }, { t: '(kavanoza bak)', y: 0 }, { t: 'Utanmıyor musun?', y: -1, cevap: 'Utanıyorum. Satınca geçer.' }] }], lines: [
      [N, 'Sabah altı. Köy uyanıyor. Kahveci kepengi yarıya kadar kaldırıp bakıyor, sonra sonuna kadar kaldırıyor. Bir balıkçı kasasından bir hamsi alıp kâsenin yanına koyuyor. Saygı.'],
      [N, 'Sultan hamsiye bakıyor. Yedi yıllık kraliyet maması protokolü. Bir saniye. İki. Hamsiyi kapıyor. Kafasıyla birlikte. Fikriye Teyze alkışlıyor. “Protokol bitti” diyor.'],
      [N, 'Necmi kayaların arasında eğilmiş. Elinde boş bir reçel kavanozu. Sultan’ın bastığı kumu kavanoza dolduruyor. Kapağına kurşun kalemle yazıyor: “Sultan’ın Kumu.”'],
      ['necmi', 'Ne? Hatıra. Bir milyon kişi izliyor. Kavanozu yüz liradan versem... Ben bir şey demedim. Kum zaten sahipsiz.'],
      [N, 'Fikriye Teyze kavanozu elinden alıyor. Kapağı açıyor. Kumu denize döküyor. Kavanozu Necmi’ye geri veriyor. Boş. “Al” diyor. “Bunu sat. Necmi’nin Vicdanı. Boş kavanoz.”'],
      [N, 'Nihat Bey telefonuna bakıyor. Sonra sana. Begüm Hanım’a bu haberi biri verecek. Nihat Bey’in parmağı ekranın üstünde, titriyor. Ne yapacaksın?']],
      ipucu: 'Bir telefon, bir haber, kırk yıllık bir hizmet. Haberi kimin verdiği, o yalının kapısının bundan sonra nasıl açılacağını değiştirir.',
      choices: [
        { t: '“Siz arayın Nihat Bey. Bu sizin haberiniz.”', to: 'j3d', set: 'haber_nihat', guven: { begum: +1 } },
        { t: '“Ben ararım. Kediyi ben kaybettim.”', to: 'j3d', set: 'haber_sen' }] },

    j3d: { set: 'iskele', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Nihat Bey numarayı çeviriyor. Bir çalış. Açılıyor. Nihat Bey bir şey diyemiyor. Boğazını temizliyor. Sonra telefonu Sultan’a tutuyor. Sultan iki heceli miyavlıyor. “Mi-yav.”', 'haber_nihat'],
      [N, 'Telefondan önce hiçbir şey. Sonra bir hıçkırık. Kırk yıl aynı evde, Nihat Bey onu ilk defa böyle duyuyor. “Geliyorum” diyor ses. “Nihat. Ayrılma ondan.”', 'haber_nihat'],
      [N, 'Numarayı çeviriyorsun. İlk çalışta açılıyor. Uyumamış. “Buldum” diyorsun. Başka kelime gelmiyor. Telefonun öbür ucunda bir şey düşüyor. Bir fincan. Kırılıyor.', 'haber_sen'],
      [N, '“Nerede?” diyor Begüm Hanım. “Kırmızı teknenin altında.” Uzun bir sessizlik. “Nihat haklıymış” diyor. “Hep haklıydı. Geliyorum.”', 'haber_sen'],
      [N, 'Fikriye Teyze grubun sesli mesaj düğmesine basıyor. “Kızlar. Bulduk.” İki yüz teyzenin cevabı aynı anda geliyor. Telefon titremekten elinden kayıp kuma düşüyor. Kumun içinde de titriyor.'],
      [N, 'Sultan hamsinin kuyruğunu da bitiriyor. Nihat Bey’in sargılı ayağına bir kere daha sürünüyor. Turuncu sargı. Senin cebinde Madam Pati’nin kartı. Turuncu bir ayakkabı.']],
      next: 'j4' },

    j4: { set: 'sariyer_sahil', on: ['begum', 'tolga', 'ali'], lines: [
      [N, 'Sabah yedi. Bir araba. Siyah. Begüm Hanım iniyor. Paltosuyla. Saçları topuz değil. Dağınık. Gece hiç uyumamış.'],
      [N, 'Arabadan inerken telefon hâlâ elinde. Nihat Bey’in aradığı numara ekranda. Yol boyu kapatmamış.', 'haber_nihat'],
      [N, 'Arabadan inerken elinde porselen bir fincan kulpu. Kırılan fincanın. Neden getirdiğini kendisi de bilmiyor.', 'haber_sen'],
      [N, 'Begüm Hanım iskeleye yürüyor. Topuklu ayakkabılarıyla kayalarda. Bir kere sendeliyor. Durmuyor.'],
      [N, 'Sultan Nihat Bey’in kucağında. Bir battaniyeye sarılı. Islak. Kızgın. Ama mırlıyor. Begüm Hanım duruyor. Bakıyor. Bir şey diyemiyor.'],
      [N, 'Arabada Can. Kemerle bağlı. Camdan bakıyor. Teyzesine. Kediye. Gözleri kırmızı.'],
      [N, 'Tolga elinde bir dosya. Her şey içinde. Kayıt, poliçe, tüy, çip, kamera, fidye notu. Ne topladıysan.', 'alici_kayit'],
      [N, 'Dr. Ali çantasını açmış. “İlk muayene” diyor. “Söz vermiştim.” Sultan’ın kulağına bakıyor. Ensesine. Çipin yerinde bir yara. Dikilmesi lazım. “Dayanıklı bir çocuk” diyor. “Kraliyet ama dayanıklı.”'],
      [N, 'Herkes sana bakıyor. Begüm Hanım, Nihat Bey, Tolga, Dr. Ali, Lara’nın telefonu. Bir hafta sonu bakıcısı. Bir kediyi kaybeden ve bulan.']],
      ipucu: 'Bu hafta sonunun son kararı. Sultan’ın, Can’ın ve senin bundan sonra nerede olacağını sen belirleyeceksin.',
      choices: [
        { t: 'Sultan’ı Begüm Hanım’ın kucağına ver. “Eve.”', to: 'e_sultan', set: 'son_sultan' },
        { t: '“Begüm Hanım. Belki burası onun evi.” Limanı göster.', to: 'e_sokak', set: 'son_sokak' },
        { t: 'Dr. Ali’nin çantasını tut. “Önce dikiş. Sonra ev. Barınakta.”', to: 'e_ali', set: 'son_ali', if: 'ali>=4' },
        { t: 'Arabaya yürü. Tolga’nın yanına. “Bitti mi?”', to: 'e_tolga', set: 'son_tolga', if: 'tolga>=4' },
        { t: 'Lara’nın kamerasına dön. “Bir kedi daha kayıpsa, beni arayın.”', to: 'e_viral', set: 'son_viral', if: 'takip>=4' },
        { t: 'Can’ın camına eğil. “Git. Parayla git. Bir daha gelme.”', to: 'e_fidye', set: 'son_fidye', if: 'para_gercek' }] },

    j_kayip: { set: 'iskele', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Kalkıyorsun. Nihat Bey uyuyor. Necmi uyuyor. Fikriye Teyze kıyıda, kediyi değil, denizi izliyor.'],
      [N, 'Yürüyorsun. Köyün yokuşu. Bir dolmuş. Arkana bakmıyorsun.'],
      [N, 'Kırmızı teknenin altında kâseler dolu. Bir martı iniyor. Bir kâseyi deviriyor. Sonra öbürünü. Uçuyor.']],
      choices: [
        { t: 'Dolmuşun camından denize bak.', to: 'e_kayip', set: 'son_kayip' }],
      ipucu: 'Bazen bir hikâye sen gittikten sonra devam eder.' },

    ...sonlar
  }
};
