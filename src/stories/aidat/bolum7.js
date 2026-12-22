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
      next: 'g0e' },

    g0e: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Komiser’in odasına geri çıkıyorsun, bir imza için. Komiser telefonda. Amiri. Sesi yükselmiyor ama sakızı hızlanıyor. Telefonun öbür ucundan bir erkek sesi, kalın, sabırsız.'],
      ['nalan', 'Amirim, kaza değil. Ampul gevşetilmiş. Hayır, ampul kendiliğinden gevşemez. Kırk watt. Necdet Bey değiştirirdi. Evet, kapıcı ifade verdi. Hayır, kapıcı yapmadı.'],
      [N, 'Komiser dinliyor. Bir süre. Sonra pencereye dönüyor. Masanın kenarında kurumuş sardunya. Komiser bir yaprağına dokunuyor. Yaprak kırılıyor, toz gibi.'],
      ['nalan', 'Emekli bir hâkim olduğunu biliyorum amirim. Dosyada yazıyor. Evet, biliyorum kimlerle tanıştığını. Pazartesi. Pazartesiye kadar bana süre verin. Bir şey getirmezsem kaza yazarım. Söz.'],
      [N, 'Komiser telefonu kapatıyor. Masaya bırakıyor. Sert değil. Yavaş. Sonra sana dönüyor. Seni görüyor. Duyduğunu anlıyor.'],
      ['nalan', 'Pazartesi. Amirim pazartesi dosyayı kapatmak istiyor. Bir emekli hâkim bir arkadaşını aramış. O arkadaş benim amirimi aramış. İstanbul böyle. Herkes birini arar.'],
      [N, 'Komiser kurumuş sardunyaya bakıyor. “Bunu bana annem verdi” diyor. “Karakola ilk atandığım gün. ‘Sula’ dedi. Sulamadım. Üç yıl oldu. Hâlâ atamıyorum.”'],
      ['nalan', 'Her şeyi yarım bırakırım ben. Sigarayı yarım bıraktım, cebimde bir tane. Sardunyayı yarım bıraktım. Evliliği yarım bıraktım. Bu dosyayı yarım bırakmayacağım.'],
      [N, 'İmzayı atıyorsun. Komiser kâğıdı alıyor, dosyaya koyuyor. “Git” diyor. “Simitçi aşağıda. Bir simit al. Benim hesabıma. Ben iki dakika sonra iniyorum. Bir nefes almam lazım.”']],
      next: 'g0d' },

    g0d: { set: 'sokak', on: ['nalan'], lines: [
      [N, 'Karakolun önünde, merdivenlerde. Komiser Nalan bir simitçiden iki simit alıyor. Birini sana uzatıyor. Sakız paketini cebine koyuyor. “Simit sakızdan iyidir” diyor. “Sigaradan da. Ama sigara gibi değil.”'],
      [N, 'Merdivene oturuyorsunuz. Komiser simidinden bir parça koparıyor, bir güvercine atıyor. Güvercin geliyor. Sonra on güvercin. Komiser daha fazla atmıyor. “Bir kere verirsen hep beklerler” diyor. “Güvercin de, muhbir de.”'],
      ['nalan', 'Ferruh Bey’i biliyor musun? Yani eskiden. Hâkimken.'],
      [N, 'Bilmiyorsun. Komiser anlatıyor. Kadıköy Ağır Ceza. Yirmi yıl. Adliyede ona “Demir Hâkim” derlermiş. Hiç gülmez, hiç tahliye etmez, hiç kimseye torpil yapmaz. Polisler ondan korkarmış. Avukatlar da.'],
      ['nalan', 'Ben stajyer polisken onun duruşmasına bir sanık götürdüm. Bir çocuk. On dokuz yaşında. Bir telefon çalmış. Ferruh Bey çocuğa iki yıl verdi. “Kanun kanundur” dedi. Çocuğun annesi koridorda bayıldı.'],
      ['nalan', 'Sonra 2010’da bir müteahhit davası. Bir bina çökmüştü, üç kişi ölmüştü. Müteahhit beraat etti. Delil yetersiz. Ferruh Bey’in kararıyla. Bir hafta sonra Ferruh Bey Moda’da yeni bir araba aldı. Kimse bir şey demedi.'],
      [N, 'Komiser simidini bitiriyor. Susamları dizinden silkeliyor. Güvercinler susamları yiyor.'],
      ['nalan', 'Kanıt yok. Dedikodu. Adliye dedikodusu. Ama iki yıl telefon için, sıfır gün üç ölü için. Ben bunu unutmadım. Yirmi yıl oldu.'],
      [N, 'Komiser kalkıyor. Ceketini düzeltiyor. Sana bakıyor. “Benim kişisel bir meselem yok bu adamla” diyor. “Bunu sana söylüyorum ki benim kişisel bir meselem olduğunu düşünme. Bir meselem var. Kişisel değil. Mesleki. Kanun kanundur. Herkes için.”'],
      [N, 'Komiser içeri giriyor. Sen merdivende kalıyorsun, yarım bir simitle. Telefonun titriyor. Gülseren Hanım: “Sabah sana uğradım, yoktun. Yarım saate Bahariye’de ol. Bir tütüncü var. Ben de geliyorum, itiraz istemem.”']],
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
      next: 'g1c' },

    g1c: { set: 'kafe', on: ['gulseren'], lines: [
      [N, 'Tütüncüden çıkınca Gülseren Hanım bir pastaneye giriyor. Kırk yıllık bir pastane, vitrinde profiterol, kadayıf, bir de “Moda’nın meşhur” yazan bir pasta. Gülseren Hanım iki profiterol söylüyor. Sana sormadan.'],
      ['gulseren', 'Ferruh bu apartmana 1994’te geldi. Karısıyla. Nermin Hanım. Güzel kadındı. Piyano çalardı. Akşamları penceresi açık olurdu, bütün bahçe dinlerdi. Kediler bile.'],
      ['gulseren', 'Ferruh o zaman gülerdi. İnanmazsın. Merdivende selam verirdi, şakalar yapardı. Bir kere Halit’le tavla oynadı, yendi, Halit’e bir şişe rakı borçlu kaldı. Hâlâ borçlu. Halit öldü, rakı kaldı.'],
      [N, 'Gülseren Hanım profiterolünden bir kaşık alıyor. Çikolata bigudisiz saçlarına bulaşmış gibi. Fark etmiyor.'],
      ['gulseren', '2015’te Nermin öldü. Kanser. Altı ay. Ferruh emekli oldu, aynı yıl. Bir daha piyano çalınmadı o evde. Bir daha gülmedi. Sadece pipo içti. Vişneli. Nermin vişneyi severdi.'],
      ['gulseren', 'Kızı Selim’le evlendi 2017’de. Ferruh istemedi. Herkes duydu, kavga ettiler merdivende. Kız ağladı. Sonra düğün oldu. Ferruh gitti, oturdu, gülmedi. Necdet Bey de oradaydı. Fotoğraf oradan.'],
      [N, 'Necdet Bey’in duvarındaki düğün fotoğrafı. Papyonlu bir Ferruh, jöleli bir damat. Bir hâkimin istemediği bir damat. Bir yıl sonra damadın şirketi apartmanın asansörüne bakmaya başlıyor.'],
      ['gulseren', 'Bir babanın kızı için yapamayacağı şey yoktur derler. Ben inanmam. Halit kızımız için hiçbir kanunu çiğnemezdi. Ama Halit Ferruh değildi. Ferruh karısını kaybetmiş bir adam. Elinde bir kızı kalmış. O kız ağlıyorsa...'],
      [N, 'Gülseren Hanım kaşığını bırakıyor. Profiterolün yarısı tabakta. Pencereden dışarı bakıyor. Bahariye Caddesi, cumartesi kalabalığı. Bir yaşlı adam bastonuyla yürüyor. Ferruh Bey değil. Ama Gülseren Hanım bir an irkiliyor.'],
      ['gulseren', 'Bunu kimseye anlatmadım. Kırk yıl. Bir komşu bir komşunun acısını anlatmaz. Ama Necdet Bey öldü. Artık anlatmak lazım.']],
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
      next: 'g2b2' },

    g2b2: { set: 'apartman', on: ['hulusi', 'kaya'], lines: [
      [N, 'Selim gittikten sonra lobide Hulusi kalıyor. Dosyasını açıyor, kapatıyor, açıyor. Yüzü kızarmış. Kaya yanında, telefonunda bir şey arıyor. Bulunca gülmeye başlıyor.'],
      ['kaya', 'Hulusi Bey. Sizin asansör ihalesine önerdiğiniz firma. Adı neydi?'],
      ['hulusi', 'Yükseliş Lift. Çok iyi firma. Profesyonel. Bana teklif getirdiler, ben de yönetime önerdim. Komisyon yüzde beş.'],
      [N, 'Kaya telefonunu çeviriyor. Bir web sitesi. Yükseliş Lift. “Hakkımızda.” Kurucu: Selim Aksoy. Kuruluş: geçen ay. Kaya ekrana dokunuyor. “Yükselen Asansör battı, Yükseliş Lift kuruldu. Aynı adam. Bir harf değiştirmiş.”'],
      [N, 'Hulusi telefona bakıyor. Uzun uzun. Yüzü önce kırmızı, sonra beyaz, sonra tekrar kırmızı. Bir emlakçının yüz renkleri.'],
      ['hulusi', 'Bu adam bana geldi. “Abi, benim firmam var, sen öner, komisyon senin.” Ben de önerdim. Bir de daire satacaktık. İki komisyon. Bir aile.'],
      ['hulusi', 'Bir dakika. Yani bu adamın eski şirketi sahte faturalar kesmiş. Yeni şirketiyle de yeni asansörü alacakmış. Yüz seksen bin. Ve ben aracı. Ben!'],
      [N, 'Hulusi dosyayı masaya çarpıyor. Kâğıtlar saçılıyor. Hulusi onları toplamıyor. Kendini plastik bir sandalyeye bırakıyor. Sandalye gıcırdıyor.'],
      ['hulusi', 'Otuz yıl emlakçılık yaptım. Herkes beni dolandırıcı sanar. Ben kimseyi dolandırmadım. Abartırım, evet. Deniz manzarası derim, duvar çıkar. Ama dolandırmam. Bu adam beni dolandırıcının ortağı yapacaktı.'],
      [N, 'Kaya Hulusi’nin omzuna vuruyor. “Hulusi Bey” diyor. “Siz bu apartmanın en dürüst insanısınız. Yalanlarınız herkesin önünde.” Hulusi buna ne diyeceğini bilmiyor. Sonra gülüyor. Sonra ciddileşiyor.'],
      ['hulusi', 'Pazartesi tapu yok. Ben o daireyi satmam. Komisyon da istemem. Bir kere istemem. Ömrümde bir kere. Yazın bunu bir yere.']],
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
      next: 'g2e' },

    g2e: { set: 'sokak', on: ['kaya'], lines: [
      [N, 'Akşamüstü. Bakkala iniyorsun, ekmek için. Apartmanın köşesinde, sokak lambasının altında Selim. Telefonla konuşuyor. Sırtı sana dönük. Sesi alçak, sinirli. Ama sen alçak sesleri duyarsın. Mesleğin bu.'],
      [N, 'Selim: “Baba, sakin ol. Klasör güvende. Kimse bilmiyor. Hayır, sığınakta değil artık. Senin dediğin yerde. Evet. Yarın gece hallederim. Kazan. Remzi’nin anahtarı sende değil mi? Tamam.”'],
      [N, 'Bir duraklama. Öbür taraf konuşuyor. Selim dinliyor, ayağıyla kaldırımı tekmeliyor.'],
      [N, 'Selim: “Baba, o yeni gelen kiracı... evet, kulaklı olan. Hulusi her şeyi söylemiş ona. Hayır, bir şey yapmayacağım. Sen de yapma. Bir tane yeter.”'],
      [N, 'Bir tane yeter. Selim telefonu kapatıyor. Sigarasını yere atıyor, ezmiyor, yanarken bırakıyor. Arabasına biniyor. Bir BMW. Siyah. Kiralık, plakasından belli. Gidiyor.'],
      [N, 'Bakkalın kapısında donup kalıyorsun. Telefonun cebinde. Kayıt açık mıydı? Hayır. Ne yazık. Ya da iyi ki. Bir telefon konuşması gizlice kaydedilirse mahkemede ne olur, Komiser söylemişti.'],
      [N, 'Kaya arkandan yetişiyor. Elinde iki poşet. Teyzesinin arabasının bagajından Airbnb çarşafları. Senin yüzüne bakıyor. “Ne oldu? Hayalet mi gördün?”'],
      [N, 'Anlatıyorsun. Kaya dinliyor. “Kazan” diyor. “Yarın gece.” Telefonunu çıkarıyor. Bir not alıyor. “Pazar. Gece. Kazan. Selim.” Sonra sana bakıyor. “Komiser’e söyleyecek misin?”'],
      [N, 'Kaya cevabını beklemeden bir şey daha söylüyor. “Ben söylerim” diyor. “Benim kapı zilim, benim kameram, benim apartmanım. Teyzemin yani. Bu sefer silmeyeceğim. Bu sefer kaydedeceğim.”']],
      next: 'g2f' },

    g2f: { set: 'ev', on: ['kaya'], lines: [
      [N, 'Kaya’nın dairesine çıkıyorsunuz. Çarşafları bırakmak için. Kaya’nın telefonu çalıyor. Görüntülü. Almanya’dan. Ekranda bir kadın, ellilerinde, sarı boyalı saç, ciddi gözlük. Teyze.'],
      [N, 'Teyze Almanca bir şey söylüyor, sonra Türkçe: “Kaya! Gülseren Hanım aradı beni! Ne oluyor orada? Cinayet mi? Polis mi? Bir de... Airbnb mi?”'],
      ['kaya', 'Teyze! Ne Airbnb’si? Kuzenler. Kuzenlerimiz.'],
      [N, 'Teyze gözlüğünü indiriyor. “Kaya. Benim Norveç’te kuzenim yok. Hiçbir yerde kuzenim yok. Ben tek çocuğum.” Kaya telefonu sana çeviriyor, panikle. Teyze seni görüyor. “Bu kim? Bu da mı kuzen?”'],
      [N, 'Kendini tanıtıyorsun. Yedi numara. Yeni kiracı. Teyze bir an düşünüyor. “Kulaklı olan mı? Gülseren Hanım anlattı. Sen iyi bir çocukmuşsun. Kaya’ya göz kulak ol.”'],
      ['kaya', 'Teyze, ben otuz yaşındayım. Bana göz kulak olunmaz.'],
      [N, 'Teyze Kaya’yı duymuyor. Sana konuşuyor. Kaya’nın on yaşındayken pencereden balon attığını anlatıyor. On beşinde motosikletle kaza yaptığını. Yirmisinde bir kızın peşinden Bodrum’a gidip parasız kaldığını. Kaya kıpkırmızı.'],
      [N, 'Sonra teyze ciddileşiyor. “Kaya. Airbnb’yi kapat. Ama o kayıtları sakla. Kameradakileri. Gülseren Hanım dedi ki bir şey var o kayıtlarda. Necdet Bey benim de dostumdu. Bir şey varsa çıkar ortaya.”'],
      ['kaya', 'Kapatacağım teyze. Söz. Bu ayın sonunda. Son misafirler gelince.'],
      [N, 'Teyze “Kaya!” diye bağırıyor. Kaya “bu hafta” diyor. Teyze kapatıyor. Kaya telefonu kanepeye atıyor. Sana bakıyor. “Altı ay” diyor. “Altı ay kimse fark etmedi. Bir cinayet oldu, herkes her şeyi öğrendi.”']],
      next: 'g2g' },

    g2g: { set: 'apartman', on: ['gulseren', 'burak'], lines: [
      [N, 'Kaya’nın dairesinden inerken lobide bir tören. Burak, elinde bir buket. Papatya, Gülseren Hanım’ın kapısının önünde. Kapıyı çalıyor. Gülseren Hanım açıyor. Burak buketi uzatıyor.'],
      ['burak', 'Gülseren teyze. Elektrik için. Kurabiye için. Her şey için.'],
      [N, 'Gülseren Hanım buketi alıyor. Kokluyor. Tam bir şey söyleyecekken bacaklarının arasından üç kedi fırlıyor. Kadir, Ayhan, Fatma Girik. Buketin kurdelesine saldırıyorlar. Papatyalar yere saçılıyor.'],
      ['gulseren', 'Kadir! Bırak! Ayhan! Fatma, sen de mi?'],
      [N, 'Kediler papatyaları sürüklüyor. Lobiye. Merdivene. Bir tanesi bir papatyayı ağzına alıp bahçeye kaçıyor. Burak elinde kalan kurdeleyle duruyor. Gülseren Hanım elinde kalan tek papatyayla.'],
      ['burak', 'Ben bir şeyi de düzgün yapamıyorum değil mi?'],
      [N, 'Gülseren Hanım tek papatyayı saçına takıyor. Bigudilerin arasına. Gülümsüyor. “Düzgün yaptın oğlum” diyor. “Bir papatya yeter. Halit bana bir kere bir buket getirdi, kediler yedi. Kırk yıl evli kaldık.”'],
      [N, 'Burak bir şey diyemiyor. Gülseren Hanım ona bir kurabiye daha veriyor. Kedi şeklinde. Burak alıyor. Bunu da cebine koyuyor. Gülseren Hanım görüyor. “Ye onu” diyor. “Cebinde biriktirme. Kurabiye yemek içindir.”'],
      [N, 'Burak kurabiyeyi cebinden çıkarıyor. Bakıyor. Sonra ısırıyor. Çiğniyor. Gözleri doluyor yine. “Çok güzel” diyor. Gülseren Hanım “tabii güzel” diyor. “Kırk yıllık tarif. Kediler de sever ama vermem.”']],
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
