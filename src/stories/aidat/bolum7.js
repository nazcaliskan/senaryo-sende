import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 7: "Vişneli Tütün"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: resmi_daire (karakol), sokak (Moda, tütüncü), apartman (lobi, Selim), ev (gece).
// KARAKTERLER: nalan, remzi, gulseren, ferruh, burak, ezgi, lal, kaya, hulusi.
// Okunan önceki bayraklar: delil_ampul, delil_kamera, delil_fatura, delil_anahtar, delil_klasor, delil_sesli_mesaj, delil_tutanak,
//   oy_ferruh / oy_lal / oy_sen, gece_kamera, mik_saksi / mik_yaka / mik_kaya, gulseren_nalan / gulseren_rahat / gulseren_kayit,
//   teklif_kabul / teklif_kayit, lal_yakin, kaya_flort, remzi_sus.
// Bu bölümün bayrakları:
//   once_kamera / once_fatura / once_anahtar       Komiser'e ilk neyi verdin
//   tutun_sor / tutun_satin / tutun_gulseren       tütüncüde (sor ve satin: delil pipo)
//   selim_yuz / selim_kaya / selim_birak           Selim lobide
//   burak_tanik / burak_rahat                      Burak deneyde tanık olsun mu
//   gece_lal / gece_kaya2 / gece_yalniz            gece kimle

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'resmi_daire', bolum: 'Bölüm 7 · Vişneli Tütün', on: ['nalan'], lines: [
      [N, 'Cumartesi sabahı. Moda Karakolu. Komiser Nalan’ın odası. Sardunya hâlâ kurumuş. Sakız paketi bu sefer tamamen boş. Komiser yeni bir paket açıyor, iki tane birden atıyor ağzına.'],
      ['nalan', 'Pazartesi sabah dokuzda amirim bir dosya kapatacak. Ya kaza, ya kapıcı. Benim elimde bir ampul, bir kapı zili kaydı, bir zimmet defteri, bir de senin kulağın var. Bunlar bir hikâye. Mahkeme hikâye istemez. Zincir ister.'],
      [N, 'Komiser masaya bir poşet koyuyor. Şeffaf, mühürlü. İçinde siyah, küçük, kavisli bir şey. Bir ucu kırık. Plastik ya da kemik. Üstünde diş izleri.'],
      ['nalan', 'Sığınakta, dolabın altında bulduk. Adli tıp ekibi ikinci aramada. Pipo ağızlığı. Kırık. Vişne kokuyor. Laboratuvar tükürük analizi yapacak ama iki hafta sürer. İki haftam yok.'],
      [N, 'Pipo. Vişne. Ferruh Bey’in ceketinin cebinde her zaman bir pipo. Burak sığınakta vişne kokusu demişti. Gülseren Hanım merdivende.'],
      ['nalan', 'Ferruh Bey parmak izi vermeyi reddetti. Hâkim emeklisi. Haklarını biliyor. Makul şüphe olmadan zorlayamam. Bana makul şüphe ver. Bir parça. En sağlam parça. Amirime bugün götüreceğim.'],
      [N, 'Masanın üstünde topladığın her şey. Telefonunda, dizüstünde, bir bellekte. Komiser bir tanesini götürecek. En sağlamını.']],
      ipucu: 'Komiser bir parça istiyor, ilk parça. Zincirin ilk halkası. Hangisini seçersen, amirin bugün neye bakacağını belirler.',
      choices: [
        { t: 'Kapı zili kaydı ve ses karşılaştırması: “Salı gecesinin tık sesi ile Ferruh Bey’in bastonu.”', to: 'g0b', set: 'once_kamera', if: 'delil_kamera', guven: { nalan: +1 } },
        { t: 'Faturalar ve damat: “Dört yüz bin lira, Selim Aksoy’un şirketi, Ferruh Bey’in imzası.”', to: 'g0b', set: 'once_fatura', if: 'delil_fatura', guven: { nalan: +1 } },
        { t: 'Zimmet defteri: “İkinci anahtar altı yıldır onda. Sığınağın kilidi kırılmamış.”', to: 'g0b', set: 'once_anahtar', if: 'delil_anahtar', guven: { nalan: +1 } },
        { t: '“Elimde en sağlam olan bir sesli mesaj ve bir ampul. Ama biliyorum, yetmez.”', to: 'g0b', set: 'once_anahtar' }] },

    g0b: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Ses programını açıyorsun, Komiser’in bilgisayarında. İki dalga formu. Salı gecesi, kapı zili. Perşembe gecesi, toplantı. İki dizi diken, üst üste. Komiser gözlüğünü takıyor, ekrana eğiliyor.', 'once_kamera'],
      ['nalan', 'Bunlar aynı mı? Bana aynı gibi geliyor. Ama ben polisim, sesçi değilim. Bir avukat bunlara bakıp “benzer” der. Benzer, aynı değil. Ve bu perşembe kaydını nasıl aldın?', 'once_kamera'],
      [N, 'Faturaları açıyorsun. Necdet Bey’in kasasındaki kopyalar. Yükselen Asansör. Selim Aksoy. Düğün fotoğrafı. Komiser her birine tek tek bakıyor. Sakızını çiğnemeyi bırakıyor.', 'once_fatura'],
      ['nalan', 'Dolandırıcılık. Bu çok sağlam. Mali şube bunu sever. Ama ben cinayet arıyorum. Bir adam dört yüz bin çaldı diye bir adamı öldürdü mü? Bir motif. Ama bir eylem değil.', 'once_fatura'],
      [N, 'Zimmet defterinin fotoğrafını gösteriyorsun. Komiser başını sallıyor. “Bunu zaten biliyorum” diyor. “Ben de gördüm. Anahtar onda. Ama ‘anahtarım çalındı’ derse? ‘Kaybettim’ derse? Anahtar bir kapı açar. Bir kafayı açmaz.”', 'once_anahtar'],
      [N, 'Komiser arkasına yaslanıyor. Tavana bakıyor. Sonra sana dönüyor. Yüzünde bir şey var. Haber vermek istemediği bir şey.'],
      ['nalan', 'Bir şey daha. Ferruh Bey dün akşam şikâyette bulundu. Senin hakkında. “Gizli ses kaydı, özel hayatın ihlali.” Toplantıyı kaydetmişsin. İzinsiz. Avukatı da var. Damadının avukatı.', 'mik_saksi'],
      ['nalan', 'Bir şey daha. Ferruh Bey dün akşam şikâyette bulundu. Senin hakkında. “Gizli ses kaydı, özel hayatın ihlali.” Yakanda mikrofon görmüş. Avukatı da var. Damadının avukatı.', 'mik_yaka'],
      ['nalan', 'Bir şey daha. Ferruh Bey dün akşam şikâyette bulundu. Kaya hakkında ve senin hakkında. “Kapı zili kamerasıyla gizli kayıt, özel hayatın ihlali.” Kameraya doğrudan bakmıştı, hatırlıyor musun?', 'mik_kaya'],
      ['nalan', 'Yani o kayıtlar mahkemede geçmeyebilir. Hukuka aykırı delil. Ferruh Bey bunu biliyor. Otuz bir yıl bu salonlarda oturdu. Delilin yarısını çöpe atmayı bilir.'],
      [N, 'Kayıtlar çöp. Belki. En azından toplantıdaki kayıt. Bir deney lazım. Hukuka uygun. Komiser’in gözetiminde. Ama Komiser’in amiri izin vermez, kaza dosyası için deney yapılmaz.'],
      ['nalan', 'Ben o deneyi yaparım. Ama resmi bir sebep lazım. Bir keşif kararı. Bir savcı. Savcıya bir şey götürmem lazım. Bugün. Senin kulağın yetmez. Başka bir şey. Bir tanık. Bir nesne. Bir yalan.'],
      [N, 'Bir yalan. Ferruh Bey ifadesinde ne demişti? “Saat on buçukta uyku ilacımı aldım. On bire çeyrek kala yattım.” Ve pipo. Kırık bir ağızlık. Bir pipo içicisi pipo olmadan bir gün bile durmaz.']],
      next: 'g0c' },

    g0c: { set: 'resmi_daire', on: ['remzi'], lines: [
      [N, 'Karakolun alt katı. Nezarethane. Demir parmaklıklar, bir bank, bir battaniye. Remzi Efendi bankın kenarında oturuyor. Kasketi dizinde. İki gecedir burada. Pazartesi tutuklama istenecek.', 'remzi_sus'],
      [N, 'Seni görünce ayağa kalkıyor. Parmaklıklara yaklaşıyor. Yüzü çökmüş. Ama gözlerinde kızgınlık yok. Sadece yorgunluk. Bir de bir şey anlatma isteği.', 'remzi_sus'],
      ['remzi', 'Konuşmadın o gün. Biliyorum. Herkes konuşmadı. Kapıcı için kim konuşur? Ama bak, bir şey söyleyeceğim. Belki işine yarar.', 'remzi_sus'],
      [N, 'Karakolun önü. Remzi Efendi bir bankta oturuyor, ifadesini yeni vermiş. Burak’ın beş yüz liraları yüzünden. Bir rüşvet ifadesi. Kasketi elinde. Seni görünce kalkıyor.', '!remzi_sus'],
      ['remzi', 'Yedi numara. İyi ki geldin. Bir şey söyleyeceğim, komisere söyledim ama yazmadı, önemsiz dedi. Belki sen önemsersin.', '!remzi_sus'],
      ['remzi', 'Benim dairemde bir pano var. Anahtar panosu. Bütün anahtarlar orada: çatı, kazan dairesi, bahçe kapısı. Polis perşembe günü dairemi aradı, kapıyı açık bıraktılar. Akşam baktım, kazan dairesinin anahtarı yerinde yoktu.'],
      ['remzi', 'Sabah yerindeydi. Cuma sabahı. Yerinde. Ama asılı olduğu çivi değişmişti. Ben onu hep soldan ikinci çiviye asarım. Yirmi iki yıl. Cuma sabahı üçüncü çividaydı.'],
      [N, 'Remzi Efendi’nin titizliği. Yirmi iki yıl aynı çivi. Bir hırsız bunu bilmez. Anahtarı alır, geri koyar, yanlış çiviye.'],
      ['remzi', 'Bir de koku. Perşembe gece dairemde uyurken bir koku geldi. Kazan dairesinden, havalandırmadan. Yanık kâğıt. Ağustosta. Ben rüya sandım.'],
      [N, 'Yanık kâğıt. Perşembe gecesi. Kazan dairesi. Ağustosta. Bir şey yakmak isteyen biri.'],
      [N, 'Remzi Efendi kasketini başına geçiriyor. “Yirmi iki yıl” diyor. “O apartmana kendi dairem gibi baktım. Şimdi biri benim panomdan anahtar alıyor, benim kazanımda bir şey yakıyor ve ben burada oturuyorum.”']],
      next: 'g1' },

    g1: { set: 'sokak', on: ['gulseren'], lines: [
      [N, 'Moda. Cumartesi öğleni. Sahil yolu, kafeler, köpekler, bisikletliler. Bir hafta önce burada bir apartman tutmak hayatının en mantıklı kararıydı. Şimdi her köşede bir tık sesi duyuyorsun.'],
      [N, 'Gülseren Hanım yanında. Bir çantası, bir bastonu, bir de kararlılığı. Sabah kapını çaldı. “Ben de geliyorum” dedi. “Kırk yıldır Moda’dayım. Her dükkânı bilirim. Ferruh’un tütün aldığı yeri de.”'],
      [N, 'Gülseren Hanım dün akşam lobide denetim kurulundan neden ayrıldığını söyledi ya da söylemedi. Ama bugün Ferruh Bey’den korkmuyor. Bastonunu yere vurarak yürüyor. Sessiz, kauçuk uç, ama kararlı.', 'gulseren_rahat'],
      [N, 'Bahariye Caddesi’nin bir arka sokağında küçük bir dükkân. Camında pipolar, purolar, tütün kavanozları. Tabelası eski, harfleri solmuş: “Tütüncü Hayri. 1968.”'],
      [N, 'İçeride yaşlı bir adam. Hayri Bey. Gözlüklü, yeleği tütün lekeli, arkasındaki rafta yüzlerce kavanoz. Her birinin üstünde bir etiket. Vanilya, bal, rom, vişne.'],
      [N, 'Gülseren Hanım tezgâha yaslanıyor. “Hayri” diyor. “Kırk yıllık komşum. Bir şey soracağım, kimseye söylemeyeceksin.” Hayri Bey gözlüğünü indiriyor. Gülseren Hanım’ı tanıyor. Herkes tanıyor.'],
      [N, 'Hayri Bey konuşmaya hazır. Ama ne soracaksın? Ferruh Bey’i mi? Pipoyu mu? Bir tütüncü müşterisini korur, bir eczacı gibi. Ya da başka bir yol var. Bir müşteri gibi davranmak.']],
      ipucu: 'Bir tütüncü bir müşterinin sırrını tutar. Ama bir sırrı başka bir sırla, ya da doğru soruyla açabilirsin.',
      choices: [
        { t: 'Doğrudan sor: “Hayri Bey, Ferruh Bey bu hafta buraya geldi mi? Pipo aldı mı?”', to: 'g1b', set: 'tutun_sor', delil: 'pipo' },
        { t: 'Müşteri ol: “Bir pipo almak istiyorum. Vişneli tütün için. Ferruh Bey’in kullandığı gibi.”', to: 'g1b', set: 'tutun_satin', delil: 'pipo', guven: { kaya: +1 } },
        { t: 'Sözü Gülseren Hanım’a bırak.', to: 'g1b', set: 'tutun_gulseren', guven: { gulseren: +1 } }] },

    g1b: { set: 'sokak', on: ['gulseren'], lines: [
      [N, 'Hayri Bey bir an düşünüyor. Gülseren Hanım’a bakıyor. Gülseren Hanım başını sallıyor. Hayri Bey iç çekiyor.', 'tutun_sor'],
      [N, 'Hayri Bey anlatıyor. Çarşamba sabahı. Saat dokuz. Dükkânı yeni açmış. Ferruh Bey gelmiş. Takım elbiseli, papyonlu, ama yüzü solgun. Yeni bir pipo istemiş. “Eskisi kırıldı” demiş. Hangi pipo, sormuş Hayri Bey. Ferruh Bey cevap vermemiş.', 'tutun_sor'],
      [N, 'Hayri Bey raftaki bir pipoyu indiriyor. Kahverengi, kavisli, ağızlığı siyah. “Bu” diyor. “Bu modelden. Ferruh Bey otuz yıldır aynı modeli kullanır. Ağızlığı kırılmış. Bu model ağızlıkları sert düşerse kırılır.”', 'tutun_satin'],
      [N, 'Hayri Bey pipoyu paketlerken konuşuyor, sormadan. Ferruh Bey çarşamba sabahı aynısını almış. Saat dokuzda. “Eskisi kırıldı” demiş. Yirmi yıldır her ay vişneli tütün alır, ilk defa pipo aldı. Hayri Bey bunu not etmiş, defterine. Tütüncüler de defter tutar.', 'tutun_satin'],
      [N, 'Pipoyu alıyorsun. Kahverengi, kavisli. Bunu bir gün bir masaya koyabilirsin. Sığınaktaki kırık ağızlığın yanına.', 'tutun_satin'],
      [N, 'Gülseren Hanım tezgâha eğiliyor, sesini alçaltıyor. Kırk yıllık bir komşuluğun bütün ağırlığıyla. “Hayri, çarşamba sabahı Ferruh geldi mi?” Hayri Bey başını sallıyor. Yavaşça.', 'tutun_gulseren'],
      [N, 'Ama başka bir şey de söylüyor. Ferruh Bey çarşamba sabahı yeni pipo almış, evet. Ama ondan önce, salı akşamı da gelmiş. Saat dokuzu çeyrek geçe. Toplantıdan hemen sonra. Dükkânı kapatıyormuş. Ferruh Bey kapıyı çalmış. Bir paket vişneli tütün almış. “Bu gece uzun olacak” demiş.', 'tutun_gulseren'],
      ['gulseren', 'Bu gece uzun olacak. Uyku ilacı alıp on bire çeyrek kala yatan bir adam, saat dokuzda “bu gece uzun olacak” der mi, Hayri?', 'tutun_gulseren'],
      [N, 'Hayri Bey gözlüğünü siliyor. “Ben bir şey demedim” diyor. “Ama sorarlarsa, hatırlarım.” Gülseren Hanım ona teşekkür ediyor, kedi madalyonunu öpüyor, dükkândan çıkıyor.', 'tutun_gulseren'],
      [N, 'Dışarıda, kaldırımda, Gülseren Hanım sana dönüyor. Gözleri parlıyor. Yetmiş bir yaşında, kırk yıldır kimsenin dinlemediği bir kadın, birden bir davanın tanığı.'],
      ['gulseren', 'Necdet’e söylerdim hep. “Ferruh’a güvenme.” Gülerdi. “Gülseren, sen herkese şüpheyle bakarsın.” Şimdi bak. Kim haklıymış?'],
      [N, 'Kırık bir ağızlık. Yeni bir pipo. Bir alibi, bir uyku ilacı, bir uzun gece. Ferruh Bey’in hikâyesi bir çatlak verdi. Küçük, ama bir çatlak.', '!tutun_gulseren'],
      [N, 'Bir uzun gece. Bir uyku ilacı. İkisi aynı geceye sığmıyor. Ferruh Bey’in ifadesinde bir yalan var. Komiser’in istediği yalan.', 'tutun_gulseren']],
      next: 'g2' },

    g2: { set: 'apartman', on: ['hulusi', 'kaya'], lines: [
      [N, 'Apartmana dönüyorsunuz. Lobide bir kalabalık. Ortada biri. Otuzlarında, takım elbiseli, jöleli saçlı. Elinde bir dosya. Yanında Emlakçı Hulusi, ellerini ovuşturarak.'],
      ['hulusi', 'Kardeşim! Gel, gel. Tanıştırayım. Selim Bey. Ferruh Bey’in damadı. On bir numarayı satıyoruz. Alıcı da hazır. Pazartesi tapuda. Peşin!'],
      [N, 'Selim Aksoy. Necdet Bey’in duvarındaki düğün fotoğrafındaki damat. Yükselen Asansör Limited Şirketi’nin tek ortağı. Dün gece senin kapını zorlayan adam belki.', 'gece_kamera'],
      [N, 'Selim Aksoy. Necdet Bey’in duvarındaki düğün fotoğrafındaki damat. Yükselen Asansör Limited Şirketi’nin tek ortağı.', '!gece_kamera'],
      [N, 'Selim sana bakıyor. Gülümsüyor. Bir sigortacının, bir bankacının, bir satıcının gülümsemesi. Elini uzatıyor.'],
      ['hulusi', 'Selim Bey kayınpederini Bodrum’a götürüyor. Hava değişimi. Yaşlı adam, bu olaylardan çok etkilenmiş. Değil mi Selim Bey?'],
      [N, 'Pazartesi tapuda. Pazartesi Komiser’in amiri dosyayı kapatacak. Pazartesi Ferruh Bey İstanbul’dan gidecek. Bodrum’a. Bir sahil, bir ev, bir mesafe.'],
      [N, 'Kaya merdivenin başında duruyor. Kollarını kavuşturmuş. Telefonu elinde, kamera açık. Sana bakıyor. Bir işaret bekliyor.'],
      [N, 'Selim’in eli hâlâ havada. Uzatılmış. Bekliyor.']],
      ipucu: 'Selim, Ferruh’un elinin uzantısı. Bu elle nasıl karşılaştığın, pazartesiye kadar kimin hızlı hareket edeceğini belirler.',
      choices: [
        { t: 'Eli sıkma. “Selim Bey, Yükselen Asansör’ün teknisyenleri nerede? Altı yılda bir kere bile gelmediler.”', to: 'g2b', set: 'selim_yuz', guven: { nalan: -1, lal: +1 } },
        { t: 'Eli sık, gülümse. Kaya’ya göz kırp: kaydet.', to: 'g2b', set: 'selim_kaya', guven: { kaya: +1 } },
        { t: 'Eli sık, bir şey söyleme. Hemen yukarı çık, Komiser’e yaz: “Pazartesi tapu. Kaçıyor.”', to: 'g2b', set: 'selim_birak', guven: { nalan: +1 } }] },

    g2b: { set: 'apartman', on: ['hulusi', 'kaya'], lines: [
      [N, 'Selim’in eli havada kalıyor. Gülümsemesi donuyor. Hulusi’nin ağzı açık. Lobide bir sessizlik. Sonra Selim elini indiriyor, dosyasını koltuğunun altına alıyor.', 'selim_yuz'],
      [N, 'Selim sana yaklaşıyor. Sesini alçaltıyor, Hulusi duymasın diye. “Avukatım sizinle konuşacak” diyor. “Gizli kayıt, iftira, taciz. Pazartesi. Tapudan sonra.” Kapıdan çıkıyor. Hulusi arkasından koşuyor, “Selim Bey, komisyon!”', 'selim_yuz'],
      [N, 'Ama artık biliyor. Ferruh Bey de akşama bilecek. Biri faturaları biliyor. Pazartesi daha hızlı gelecek.', 'selim_yuz'],
      [N, 'Selim’in elini sıkıyorsun. Gülümsüyorsun. Kaya merdivenin başında, telefonu yüksekte. Selim Hulusi’yle konuşmaya devam ediyor, sesi yüksek, kendinden emin. “Pazartesi on birde tapuda. Kayınpederim imzayı atar, ben parayı alırım, akşama Bodrum.”', 'selim_kaya'],
      [N, 'Selim gidiyor. Kaya merdivenden iniyor, telefonu sana gösteriyor. “Tapu, Bodrum, para” diyor. “Hepsi kayıtta. Ama bu da gizli kayıt, değil mi?” Gülüyor, acı acı. “Bu apartmanda herkes herkesi kaydediyor artık.”', 'selim_kaya'],
      [N, 'Selim’in elini sıkıyorsun. Bir şey söylemeden merdivene yürüyorsun. Komiser’e yazıyorsun. Cevap bir dakikada geliyor: “Biliyorum. Tapuya yazı yazamam, elimde karar yok. Pazar akşamına kadar bana bir şey getir. Yoksa pazartesi on birde Ferruh Bey Bodrum yolunda.”', 'selim_birak'],
      [N, 'Kaya yanından geçerken fısıldıyor: “Bir şey biliyorum. Kazan dairesi. Perşembe gecesi biri kazanı yaktı. Ağustosta. Bacadan duman çıkıyordu, kamera görmüş. Saat ikide.”'],
      [N, 'Kazan dairesi. Perşembe gecesi. Remzi Efendi o gece karakoldaydı ya da kendi dairesinde, uyuyordu. Kazan dairesinin anahtarı Remzi’nin anahtarlığında. Ama Remzi’nin dairesinin kapısı o gece açıktı, polis aramıştı.', 'remzi_sus'],
      [N, 'Kazan dairesi. Perşembe gecesi. Ağustosta kim kazan yakar? Bir şey yakmak isteyen.', '!remzi_sus']],
      next: 'g2c' },

    g2c: { set: 'apartman', on: ['burak', 'ezgi'], lines: [
      [N, 'İkinci kat. Merdivende Burak ve Ezgi. Yan yana oturmuşlar, basamakta, kapılarının önünde. Bir haftadır ilk defa yan yanalar. Ezgi’nin elinde bir dosya. Burak’ın elinde bir fincan çay, Ezgi’nin fincanı.'],
      ['ezgi', 'Ticaret Sicil Gazetesi’nin resmi çıktısı. Yükselen Asansör. Kuruluş, ortaklık, sermaye. Bürodan aldım. Bu sefer resmi yazıyla, kaşeli. Patronum imzaladı. Ona her şeyi anlattım.'],
      ['burak', 'Ezgi patronuna “kocam elektrik hırsızı” dedi. Biliyor musun? Ben söyleyemezdim. Ezgi söyledi. Sonra “ama bir tanık” dedi.'],
      [N, 'Burak gülüyor. Utanarak. Ezgi omzuna yaslanıyor. Bir hafta önce matkap sesleri ve kavga. Şimdi bir merdivende bir çay.'],
      ['burak', 'Bak, ben o gece sığınakta o sesi duydum. Tık tık. Bir de “sen beni bilirsin Necdet.” Ben korkak biriyim. Kaçtım. Ama yarın bir deney olacakmış, duydum. Ben de orada olurum. İstersen. O sesi bir kere daha duyarsam tanırım.'],
      [N, 'Burak tanık olmak istiyor. Bir deneyde, bir savcının önünde, Ferruh Bey’in avukatının karşısında. Bir elektrik hırsızının tanıklığı mahkemede ne kadar sayılır? Ama bir kulak, bir kulaktır.']],
      ipucu: 'Burak yarın bir tanık olmayı teklif ediyor. Onu oraya koymak riskli; ama bir sesin iki kulakla duyulması, bir kulakla duyulmasından ağır basar.',
      choices: [
        { t: '“Gel Burak. Yarın akşam dokuzda merdivende ol.”', to: 'g2d', set: 'burak_tanik', guven: { nalan: +1 } },
        { t: '“Sen yeterince yaşadın Burak. Ezgi’yle kal. Bu işi ben hallederim.”', to: 'g2d', set: 'burak_rahat' }] },

    g2d: { set: 'apartman', on: ['burak', 'ezgi'], lines: [
      [N, 'Burak başını sallıyor. Ezgi elini sıkıyor. “Ben de gelirim” diyor Ezgi. “Bir avukat olacaksa, bir kâtip de olsun. Usulü ben de bilirim.” Burak gülüyor. Bu sefer utanmadan.', 'burak_tanik'],
      [N, 'Burak bir an itiraz edecek gibi oluyor. Sonra Ezgi’ye bakıyor. Omuzları gevşiyor. “Sağ ol” diyor. “Gerçekten.” Ezgi sana dosyayı uzatıyor. “Bunu al. En azından bu senin yanında olsun.”', 'burak_rahat'],
      [N, 'Merdivenden yukarı çıkıyorsun. Beşinci kattan bir ses. Ferruh Bey’in kapısı aralık. İçeriden kolilerin sesi, bant sesi. Taşınıyor. Pazartesi Bodrum.'],
      [N, 'Kapının aralığından bir an görüyorsun. Salonda koliler. Bir piyano, örtülü. Duvarda bir hâkim cübbesi, çerçevede. Bir de bastonu, kapının yanında, şemsiyeliğin içinde. Pirinç ucu ışıkta parlıyor.'],
      [N, 'Ferruh Bey kapıda beliriyor. Seni görüyor. Bir şey demiyor. Kapıyı yavaşça kapatıyor. İki kere tıkırdayarak kilitleniyor.']],
      next: 'g3' },

    g3: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], lines: [
      [N, 'Akşam. Dairende. Masanın üstünde yeni pipo, kırık ağızlığın fotoğrafının yanında. Bir zincir. Halka halka.', 'delil_pipo'],
      [N, 'Akşam. Dairende. Masanın üstünde her şey. Bir zincir. Halka halka. Ama hepsi birbirine kenetlenmiyor henüz.', '!delil_pipo'],
      [N, 'Lal kapıda. Elinde bir poşet, poşette iki dürüm. “Yemek yemedin, biliyorum” diyor. Bir de dedesinin zili koltuğunun altında. Yönetici seçildi ya da seçilmedi, ama zili bırakmıyor.'],
      [N, 'Kaya da kapıda. Elinde bir şişe şarap, iki kadeh. Lal’i görünce bir an duruyor. Lal de Kaya’yı görünce. İkisi birbirine bakıyor. Sonra ikisi birden sana.'],
      ['kaya', 'Ben... sonra uğrarım. Ya da şimdi. Sen bilirsin.'],
      ['lal', 'Ben de... yemek getirdim sadece. Kalmam şart değil.'],
      [N, 'İkisi kapıda, sen içeride. Bir dürüm, bir şarap. Bir veteriner, bir Airbnb hilecisi. Bir hafta önce ikisini de tanımıyordun. Şimdi ikisi de kapında, ikisi de bir şey bekliyor.'],
      [N, 'Bu gece pazar gecesinden önceki son gece. Yarın bir deney. Bir baston, bir merdiven, bir mikrofon. Bu gece kimin yanında olmak istiyorsun?']],
      ipucu: 'Bu gece kimin kalacağı, son günde kimin elini tutacağını belirleyebilir. Ya da kimseyi seçmezsin, kulağın sana yeter.',
      choices: [
        { t: '“Lal, gel. Dürümler soğumasın.”', to: 'g3b', set: 'gece_lal', guven: { lal: +2 } },
        { t: '“Kaya, şarabı aç. Bu gece biraz nefes alalım.”', to: 'g3b', set: 'gece_kaya2', guven: { kaya: +2 } },
        { t: '“İkiniz de gelin. Ama erken gidin. Yarın uzun gün.”', to: 'g3b', set: 'gece_yalniz' }] },

    g3b: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], son: true, lines: [
      [N, 'Kaya gülümsüyor. Bir saniye. Sonra şişeyi Lal’e uzatıyor. “Al” diyor. “Dürümün yanına iyi gider.” Gidiyor. Merdivenden iniyor. Tık tık değil, spor ayakkabı. Sessiz.', 'gece_lal'],
      [N, 'Lal ile koliler arasında oturuyorsunuz. Dürümler. Lal dedesinden anlatıyor. Pazar kahvaltıları, kurabiyeler, para üstünü iki kere sayması. Bir yerde gülüyor, bir yerde ağlıyor. Sonra başını omzuna yaslıyor. Uyuyakalıyor. Sen uyumuyorsun. Uyumak istemiyorsun.', 'gece_lal'],
      [N, 'Lal bir an duruyor. Sonra dürüm poşetini Kaya’ya uzatıyor. “Al” diyor. “Şarabın yanına iyi gider.” Gidiyor. Dedesinin zili koltuğunun altında, merdivenden iniyor.', 'gece_kaya2'],
      [N, 'Kaya ile balkonda oturuyorsunuz. Şarap. Moda’nın çatıları. Uzakta Kadıköy iskelesi, son vapurlar. Kaya anlatıyor. Teyzesi, Almanya, babası, hiç tutunamadığı işler. “Ben hep bir otel gibi yaşadım” diyor. “Herkes gelir, gider. Sen gelmedin. Kaldın.” Elini omzuna koyuyor.', 'gece_kaya2'],
      [N, 'İkisi de içeri giriyor. Bir dürüm, bir şarap, üç kişi. Koliler sandalye olmuş. Kaya fıkra anlatıyor, Lal gülüyor, sen dinliyorsun. Bir saat. Sonra ikisi birden kalkıyor, aynı anda. Birbirine bakıyorlar. “İyi geceler” diyorlar. Aynı anda.', 'gece_yalniz'],
      [N, 'Gece yarısı. Herkes gitmiş ya da uyuyor. Kulaklığı takıyorsun. Ses programı. Yarın Komiser bir keşif kararı getirebilirse, merdivende bir deney yapacaksınız. İki baston, aynı basamaklar, aynı mikrofon.'],
      [N, 'Ama bastonlardan biri Ferruh Bey’in. Bir hâkimin bastonunu bir deney için nasıl alırsın?'],
      [N, 'Telefonun titriyor. Komiser Nalan. Bu sefer bir mesaj değil, bir arama. Sesi alçak, hızlı.'],
      [N, 'Komiser anlatıyor: savcıya gitti. Tütüncünün ifadesi, kırık ağızlık, zimmet defteri. Savcı keşif kararı verdi. Yarın akşam, pazar, saat dokuzda. Merdivende ses deneyi. Ferruh Bey’in bastonuna el konulacak. Ama Ferruh Bey’in avukatı da orada olacak. Damadının avukatı.'],
      [N, 'Ve bir şey daha. Komiser’in sesi daha da alçalıyor. Kazan dairesi. Kaya’nın kamerası perşembe gecesi bacadan duman görmüş. Komiser bu akşam kazana bakmış. Kazanın küllüğünde kül. Kâğıt külü. Ve bir parça. Yanmamış bir köşe.'],
      [N, 'Yarın akşam dokuz. Bir merdiven. Bir baston. Bir avukat. Bir küllük. Ve bir mikrofon, senin elinde.']],
      gelecek: 'Pazar akşamı merdivende savcılık gözetiminde bir deney: iki baston, on dört basamak, bir avukat ve sesin ancak kulağı olanın duyabileceği bir farkı.' }
  }
};
