import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 6: "İkinci Toplantı"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: apartman (lobi, gece), ev (senin dairen, gece).
// KARAKTERLER: ferruh, gulseren, burak, ezgi, kaya, lal, remzi, nalan.
// Okunan önceki bayraklar: teklif_kabul / teklif_red / teklif_kayit, remzi_savun / remzi_sus / remzi_burak, burak_savun, delil_fatura,
//   kamera_sakla / kamera_nalan, lal_yakin, kaya_flort, gulseren_rahat / gulseren_kayit, kedi_lal.
// Bu bölümün bayrakları:
//   mik_saksi / mik_yaka / mik_kaya                mikrofonu nereye sakladın
//   burak_kalk / burak_otur / burak_ferruh         Burak suçlanırken
//   mektup_lal / mektup_bekle / mektup_sen         Necdet'in yarım mektubu toplantıda
//   oy_ferruh / oy_lal / oy_sen                    yönetici seçimi
//   gece_kamera / gece_kapi                        dönüşte kapın

export const cast = {};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev a6_toplanti, yan a6_yan. f1 süreli karar (varsayılan burak_otur).
  //   f0b -> g6kanit (kanıt): saygı duruşundan önce Ferruh Bey elindeki telefonu soruyor; Gülseren Hanım’ın baklavası dikkatini dağıtır ->
  //     g6_ferruh_baklava / g6_ferruh_gordu (f4’te mikrofonu toplarken) -> f1
  //   f3d -> g6sira (sıra): merdivende Lal ve Kaya’yla iki saatlik kaydı işaretlemek için toplantıyı sırala ->
  //     g6_kayit_isaret / g6_kayit_karisik (f4b’de dalga formunda) -> f4
  start: 'g6soguk',
  onceki: [
    ['Kartal’da yarım bir tabela: “YÜKSELEN ASAN…” Altı yıldır ne asansörcü var ne asansör.'],
    ['Çaycı düğün fotoğrafındaki damadı tanıdı: Selim Aksoy.', 'g5_cayci_tanidi'],
    ['Ezgi’nin bürosunda vekâlet çıktı: Ferruh Bey’den damadına.', 'selim_ezgi'],
    ['Ferruh Bey’in uzattığı anahtarı aldın. Parmak izlerin üstünde.', 'teklif_kabul'],
    ['Ferruh Bey’in anahtarına elini sürmedin.', 'teklif_red'],
    ['Ferruh Bey’i sahanlıkta kaydettin. “Merdivenlerde dikkatsiz” dedi.', 'teklif_kayit'],
    ['Komiser’i bu akşamki toplantıya çağırdın.', 'g5_nalan_gelir']],
  gorevler: [
    { id: 'a6_toplanti', ad: 'İkinci toplantı', alt: 'Saat dokuz. Lobi. Necdet Bey’in zili. Aday: Ferruh. Bir de düğme kadar bir mikrofon.',
      adimlar: [{ id: 'mik', ad: 'Mikrofonu merdivene yakın koy' }, { id: 'gizle', ad: 'Ferruh Bey’in gözünü telefondan al' }, { id: 'burak', ad: 'Ferruh Bey’e ifadeyi nereden bildiğini sor' },
        { id: 'oy', ad: 'Oyunu Ferruh Bey’e verme' }, { id: 'sira', ad: 'Kaydı işaretle' }], gerek: 3,
      odul: { set: 'a6_toplanti', guven: { kaya: +1 }, not: 'Kaya kapı zilinin ayarına bir not ekledi: “Yedi numara: her zaman kaydet.” Sonra bir kalp. Sonra kalbi sildi.' } },
    { id: 'a6_yan', ad: 'Necdet Bey’in sesi', yan: true, alt: 'Bir mektup, bir kapı, bir torun.',
      adimlar: [{ id: 'mektup', ad: 'Lal’i mektupla yalnız bırakma' }, { id: 'kapi', ad: 'Zorlanan kapını kayda geçir' }], gerek: 1,
      odul: { not: 'Lal dedesinin zilini kendi çantasına koydu. “Bir sonraki toplantıyı ben açacağım” dedi. “Ding.”' } }],
  nodes: {
    g6soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Bir masa. Üstünde eski, pirinç bir zil. Bir parmak ona dokunuyor. Ding.'],
      [N, 'Merdivenin dibinde yorgun bir kauçuk ağacı. Bir yaprağının arkasında düğme kadar bir şey kırmızı yanıyor.'],
      [N, 'Yukarıdan, beşinci kattan, beş basamak kala: tık. Tık. Tık.'],
      [N, 'Bu zilden önce bir cenaze olacak. Sabah on bir. Moda Camii’nin avlusu.']],
      next: 'f00a' },

    f00a: { set: 'sokak', bolum: 'Bölüm 6 · İkinci Toplantı', on: ['lal', 'ferruh'], lines: [
      [N, 'Sabah on bir. Necdet Bey’in cenazesi. Moda Camii’nin avlusu. Bütün apartman burada. Gülseren Hanım siyah başörtüsüyle, Burak ve Ezgi yan yana ama birbirine değmeden, Kaya güneş gözlüğüyle.'],
      [N, 'Remzi Efendi de burada, takım elbisesiyle. Yirmi iki yılın takım elbisesi. Her bayram giydiği. Kasketini elinde tutuyor, avluya girdiğinden beri.', '!remzi_sus'],
      [N, 'Remzi Efendi yok. Karakolda. Hatice Hanım gelmiş, başörtüsüyle, tek başına. Kocasının yerine. Kimseyle konuşmuyor. Necdet Bey’in tabutuna bir avuç Sivas toprağı serpiyor, bir mendilden.', 'remzi_sus'],
      [N, 'Necdet Bey’in eski bankasından üç kişi gelmiş. Kır saçlı, emekli, kravatlı. Biri “Necdet Bey kırk yıl boyunca bir kuruş açık vermedi” diyor. Öbürü “bir kere verdi, 1994’te, kendi cebinden kapattı” diyor. Üçüncüsü ağlıyor.'],
      [N, 'Lal tabutun başında. Yanında kimse yok. Annesi babası yurt dışında, uçak yetişmemiş. Dedesinin tek torunu. Tek başına. Sen yanına gidiyorsun. Ya da Kaya gidiyor. Ya da Gülseren Hanım. Birileri gidiyor.'],
      [N, 'Namazdan sonra mezarlık. Karacaahmet. Toprak, selviler, bir imam. Ve Ferruh Bey. Bastonuyla, siyah takım elbisesiyle. İmam duasını bitirince Ferruh Bey öne çıkıyor. Bir konuşma yapacak.'],
      ['ferruh', 'Necdet Bey bir bankacıydı. Ama her şeyden önce bir komşuydu. Altı yıl birlikte çalıştık. Hesapları birlikte tuttuk. O titizdi, ben sabırlıydım. İyi bir ekiptik.'],
      [N, 'Lal’in elleri yumruk oluyor. Gülseren Hanım’ın bastonu toprağa batıyor. Remzi Efendi başını eğiyor. Ferruh Bey devam ediyor.'],
      ['ferruh', 'Bazen yanlış anlaşıldı. Bazen fazla şüpheciydi. Ama dürüsttü. Allah rahmet eylesin. Apartmanımız onun mirasını yaşatacak. Ben yaşatacağım.'],
      [N, 'Ferruh Bey bastonunu toprağa vuruyor. Toprakta ses çıkmıyor. Pirinç uç toprağa gömülüyor, sessiz. Mermerde olsa tık derdi. Burada hiçbir şey demiyor. Bir hâkim, bir mezarlık, sessiz bir baston.'],
      [N, 'Lal kürek alıyor. Gelenek. İlk toprağı yakınlar atar. Lal toprağı atıyor. Sonra küreği sana uzatıyor. İki haftalık komşu. Bir mesajın şahidi. Sen de atıyorsun. Toprak tabutun üstüne düşüyor. Ses çıkarıyor. Boğuk, ağır.']],
      next: 'f00a2' },

    f00a2: { set: 'sokak', on: ['lal'], lines: [
      [N, 'Herkes gittikten sonra mezarlıkta Lal kalıyor. Sen de. Toprak yeni, nemli. Bir tahta, üstünde bir isim, geçici. Taş sonra gelecek. Lal tahtanın yanına çömeliyor.'],
      ['lal', 'Dede. Toprak attım. Bir kürek. Sen olsan iki kürek der, simetri için. Ben bir attım. Kusura bakma.'],
      [N, 'Lal cebinden bir şey çıkarıyor. Bir bozuk para. Bir lira. 2003. Kavanozdan almış. Toprağın üstüne koyuyor, tahtanın dibine.'],
      ['lal', 'Senin kuruşun. Bir kuruş eksik olursa bütün defter yanlış olur demiştin. Bu kuruş sende kalsın. Defterini ben tamamlayacağım.'],
      [N, 'Rüzgâr esiyor. Selviler sallanıyor. Karacaahmet’in binlerce mezarı, binlerce isim. Bir kargadan başka kimse yok. Karga paraya bakıyor. Lal kargaya bakıyor. “Alma” diyor. Karga almıyor.'],
      ['lal', 'Biliyor musun, ben dedemle hiç kavga etmedim. Bir kere bile. Annem babam onunla hep kavga ederdi, para yüzünden, Almanya yüzünden. Ben etmedim. Çünkü o bana para saymayı öğretti, ben ona kedi sevmeyi.'],
      [N, 'Lal kalkıyor. Dizlerindeki toprağı silkeliyor. Sana bakıyor. Gözleri kuru. Bir veterinerin gözleri, ama bir torunun yorgunluğuyla.'],
      ['lal', 'Ferruh Bey konuşurken ne düşündüğümü biliyor musun? Dedemin defterinde onun sayfası boştu. Bir soru işareti. Kırmızı. Üç kere üstünden geçilmiş. Dedem o soruyu sormaya cesaret edemedi. Ben edeceğim.'],
      [N, 'Mezarlıktan çıkıyorsunuz. Kapıda bir çiçekçi. Lal bir saksı alıyor. Sardunya. Kırmızı. “Komiser’in odasındaki kurumuş” diyor. “Bunu ona götüreceğim. Biri bir şeyi canlı tutmalı bu hikâyede.”']],
      next: 'f00b' },

    f00b: { set: 'apartman', on: ['gulseren', 'hulusi'], lines: [
      [N, 'Öğleden sonra. Apartmanda bir telaş. Toplantı akşam dokuzda. Gülseren Hanım baklava açıyor. Kırk kat. Kendi elleriyle. Kedileri mutfaktan kovmuş, kapıyı kapatmış. Kediler kapının önünde, protesto ediyor.'],
      ['gulseren', 'Toplantıya baklava götürülür. Necdet Bey her toplantıya baklava isterdi. “Tatlı yiyen kavga etmez” derdi. Sonra kavga ederdi.'],
      [N, 'Lobide Hulusi. Elinde bir liste. Kapı kapı dolaşıyor. Kayıtlı değil, oy hakkı yok, ama dolaşıyor. Senin kapını da çalıyor.'],
      ['hulusi', 'Komşum! Bu akşamki oylama. Ferruh Bey’e oy vereceksin değil mi? Tecrübeli adam. Hâkim. Apartman emin ellerde olur.'],
      [N, 'Hulusi neden Ferruh Bey’i destekliyor? Soruyorsun. Hulusi bir an duraksıyor. Sonra gülümsüyor. Emlakçı gülümsemesi.'],
      ['hulusi', 'Ferruh Bey asansör ihalesini bana verecek. Yani benim önerdiğim firmaya. Komisyon yüzde beş. Asansör yüz seksen bin. Dokuz bin lira. Bir asansör için. Güzel para.'],
      ['hulusi', 'Bir de... Ferruh Bey yönetici olursa daireler değerlenir. “Hâkimin yönettiği apartman.” Bunu ilana yazarım. Yüzde on fazla.'],
      [N, 'Hulusi listesini gösteriyor. On bir daire. Yanlarında işaretler. Altı tik. İki çarpı. Üç soru işareti. Seninki soru işareti. Lal’in yanında çarpı. Gülseren Hanım’ın yanında çarpı, iki kere çizilmiş.'],
      ['hulusi', 'Gülseren Hanım bana baklava vermedi. Kırk yıldır. Ben de ona çarpı koydum.'],
      [N, 'Hulusi gidiyor. Gülseren Hanım’ın kapısı aralanıyor. Bir baklava tabağı uzanıyor, yalnızca senin için. Gülseren Hanım’ın sesi: “Hulusi’ye söyleme.” Kapı kapanıyor.']],
      next: 'f00c' },

    f00c: { set: 'ev', on: ['nalan'], lines: [
      [N, 'Saat yedi. Komiser Nalan arıyor. Sesi bir arabanın içinden. Motor çalışıyor, bir radyo kısık.'],
      ['nalan', 'Bu akşam toplantı var. Duydum. Ben de geleceğim. İçeri değil. Dışarıda olacağım. Sokağın köşesinde, sivil arabada. Bir şey olursa bir mesaj at. Tek kelime yeter. “Gel.”'],
      [N, 'Dün gece ona “siz de gelin” yazmıştın. Geliyor. Sivil arabada, sakızıyla.', 'g5_nalan_gelir'],
      [N, 'Dün gece “ben hallederim” yazmıştın. Komiser yine de geliyor. Halletmene güvenmiyor.', 'g5_nalan_uzak'],
      ['nalan', 'Bir de şu. Kayıt yapacaksan bil: kendi bulunduğun bir konuşmayı kaydetmek suç değil. Ama gizli mikrofonu bir yere bırakıp gidersen başka. Avukat lafı. Ben avukat değilim. Sakızım var.'],
      [N, 'Komiser bir an susuyor. Radyoda bir şarkı. Eski bir şarkı. Komiser sesini açıyor biraz. Sonra kısıyor.'],
      ['nalan', 'Babam bu şarkıyı severdi. Polis değildi. Kapıcıydı. Bir apartmanda. Kırk yıl. Biliyor musun, Remzi Efendi’ye bakınca babamı görüyorum. Bu yüzden zarfı sordum, sert sordum. Babam olsa ben de öyle sorardım.'],
      [N, 'Komiser Nalan bunu neden anlatıyor, bilmiyorsun. Belki yorgun. Belki üç aydır sigara içmiyor. Belki bir apartman kapıcısının kızı, bir apartman cinayetinde.'],
      ['nalan', 'Neyse. Dikkatli ol. Ferruh Bey bu akşam yönetici olursa bütün kayıtlara, bütün anahtarlara, bütün klasörlere erişir. Yarım kalan ne varsa tamamlar. Ya da yok eder.'],
      [N, 'Telefon kapanıyor. Saatine bakıyorsun. Yedi on. İki saat. Masanın üstünde küçük, siyah, düğme büyüklüğünde bir mikrofon. Bir podcast mikrofonu. Bu akşam başka bir iş için.']],
      next: 'f00d' },

    f00d: { set: 'ev', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Saat sekiz. Banyoda mikrofonu test ediyorsun. Banyo en iyi akustik. Fayans, ayna, küçük alan. Mikrofonu yakana takıyorsun, kayıt, “bir, iki, üç.” Dinliyorsun. Temiz. Bir de “Ferruh Bey” diyorsun. Neden bilmiyorsun. Ses biraz titrek çıkıyor.'],
      [N, 'Kapı çalıyor. Kaya. Elinde iki çay. Erken gelmiş. “Gerginim” diyor. “Senin yanında gerginlik daha az.” İçeri giriyor. Kolilere oturuyor. Çaylardan birini uzatıyor.'],
      ['kaya', 'Ne yapıyorsun?'],
      [N, 'Mikrofonu gösteriyorsun. Kaya bakıyor. “Casus gibi” diyor. “Ama casuslar daha iyi giyinir.” Pijama altındasın. Üstüne gömlek giymişsin. Toplantı lobide, kim görecek bacaklarını.'],
      ['kaya', 'Bir şey itiraf edeyim mi? Ben bu apartmana taşındığımda Necdet Bey bana bir kâğıt verdi. “Apartman Kuralları.” Kırk madde. On yedinci madde: “Misafir kabulü kat maliklerine bildirilir.” Ben kâğıdı katlayıp çekmeceye koydum. Hiç okumadım.'],
      ['kaya', 'Dün okudum. Kırkıncı madde: “Bu apartman bir ailedir. Aile üyeleri birbirini korur.” El yazısıyla eklemiş. Sonradan. Kırk maddenin sonuna.'],
      [N, 'Kaya çayından bir yudum alıyor. Kapı zilindeki kameranın uygulaması telefonunda açık. Merdiven boş. Işık sönük.'],
      ['kaya', 'Ben bu apartmanda hiç kimseyi korumadım. Altı ay. Kimsenin adını bilmiyordum. Gülseren teyzenin kedileri bana tıslıyordu. Şimdi Hâkim bile tıslamıyor. Bir haftada.'],
      [N, 'Saat sekiz yirmi. Kaya kalkıyor. “Hadi” diyor. “Mikrofonu sakla. Ben gözcülük yaparım.” Kapıdan çıkarken pantolonuna bakıyor, pijamana. “Bir de pantolon giy” diyor. “Ferruh Bey bacaklara bakar. Hâkimler her şeye bakar.”']],
      next: 'f0' },

    f0: { set: 'apartman', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Saat sekiz buçuk. Toplantıya yarım saat var. Lobi boş. Plastik sandalyeler dizilmiş. Masanın üstünde Necdet Bey’in zili. Kimse kaldırmamış. Kimse dokunmamış.'],
      [N, 'Elinde küçük, siyah, düğme büyüklüğünde bir mikrofon. Kablosuz. Bir podcast kaydında konuğun yakasına takılan türden. Telefonuna bağlı, kayıt uygulaması hazır.'],
      [N, 'Plan basit. Ferruh Bey beşinci kattan inecek. Asansör bozuk. Merdivenden. Mermerden. Tık, tık. Gülseren Hanım giriş katından gelecek, kauçuk ucuyla, sessiz. İki ses, aynı merdiven, aynı mermer. Kayıttaki sesle karşılaştıracaksın.'],
      [N, 'Kaya yanında. Bir bardak çay elinde, gözcülük yapıyor. Merdivenin başına bakıyor, biri iner mi diye.'],
      ['kaya', 'Bunu nereye saklayacaksın? Herkes seni izliyor artık. Ferruh Bey kayıt cihazını ceketin cebinden tanırım dedi ya.', 'teklif_kayit'],
      ['kaya', 'Bunu nereye saklayacaksın? Ferruh Bey hâkim. Mahkemede gizli mikrofonları bulan adamlarla otuz yıl çalışmış.', '!teklif_kayit'],
      [N, 'Merdivenin dibinde bir saksı. Yorgun bir kauçuk ağacı. Yaprakları tozlu. Mikrofonu bir yaprağın arkasına sıkıştırırsan merdivenin son beş basamağını en yakından duyar.'],
      [N, 'Ya da yakana takarsın, ceketin altına. Seninle hareket eder. Ama Ferruh Bey sana yakın durursa, görebilir.'],
      [N, 'Ya da Kaya’nın kapı zilindeki kamera. Zaten mikrofonu var. Birinci katın sahanlığını kaydediyor. Ferruh Bey oradan da geçecek. Ama kalitesi düşük, bir kapı zili mikrofonu.']],
      ipucu: 'Mikrofonun yeri, ne kadar temiz bir ses alacağını ve kimin onu fark edeceğini belirler. Temiz ses, sağlam delil demek.',
      choices: [
        { t: 'Saksıya, merdivenin dibine. En temiz ses oradan gelir.', to: 'f0b', set: 'mik_saksi', adim: 'a6_toplanti.mik' },
        { t: 'Yakana, ceketin altına. Seninle olsun.', to: 'f0b', set: 'mik_yaka', adim: 'a6_toplanti.mik' },
        { t: '“Kaya, kapı zilinin kaydını bu gece bana ver.” Güvenli ama bulanık.', to: 'f0b', set: 'mik_kaya', guven: { kaya: +1 } }] },

    f0b: { set: 'apartman', mood: 'gece', on: ['ferruh', 'gulseren'], lines: [
      [N, 'Mikrofonu saksıdaki yaprağın arkasına sıkıştırıyorsun. Yeşil yaprak, siyah mikrofon, toz. Kimse fark etmez. Telefonda kayıt başlıyor. Ses seviyesi çubukları kıpırdıyor.', 'mik_saksi'],
      [N, 'Mikrofonu yakana, gömleğinin altına takıyorsun. Ceketin düğmesini kapatıyorsun. Telefonda kayıt başlıyor. Kendi kalp atışını duyuyorsun kulaklıkta. Hızlı.', 'mik_yaka'],
      [N, 'Kaya telefonundan kapı zilinin ayarlarını açıyor. “Ses kaydı: yüksek kalite” diyor. “Bunu hiç açmamıştım. Misafirler şarkı söylerken kim dinler?” Bir düğmeye basıyor.', 'mik_kaya'],
      [N, 'Saat dokuza on var. Komşular gelmeye başlıyor. Burak ve Ezgi, yan yana ama birbirine değmeden. Burak’ın gözlerinin altı mosmor. Kaya, şarap şişesiz bu sefer. Lal, siyahlar içinde, dedesinin yeşil defteri koltuğunun altında.'],
      [N, 'Remzi Efendi kapının yanında, çay tepsisiyle. Karakoldan dönmüş. Kasketi yamuk. Kimseye bakmıyor. Çay dağıtıyor. Ellerinde hafif bir titreme.', '!remzi_sus'],
      [N, 'Remzi Efendi yok. Kapının yanındaki çay tepsisinin başında kimse yok. Karakolda. Pazartesi tutuklanabilir. Kimse çay dağıtmıyor. Bu apartmanda ilk defa.', 'remzi_sus'],
      [N, 'Sonra giriş katından Gülseren Hanım. Lobiye doğru yürüyor. Bastonu mermerde. Kauçuk uç. Ses yok. Sadece bir sürtünme, terliklerin hışırtısı. Yetmiş bir yaşında bir kadın hayalet gibi geçiyor.'],
      [N, 'Ve saat tam dokuzda, yukarıdan. Beşinci kat. Bir kapı açılıyor. Kilitleniyor, iki kere tıkırdayarak. Sonra merdivenden aşağı. Tık. Tık. Tık.'],
      [N, 'Ses her katta biraz daha yaklaşıyor. Dördüncü. Üçüncü, senin katın. İkinci. Birinci, Kaya’nın kapı zilinin önü. Son beş basamak. Tık. Tık. Tık. Tık. Tık.'],
      [N, 'Ferruh Bey lobiye giriyor. Takım elbise, papyon, cebinde pipo. Masaya yürüyor. Necdet Bey’in zilini alıyor. Bir kere basıyor. Ding.'],
      ['ferruh', 'Toplantı açılmıştır. Rahmetli Necdet’in anısına bir dakikalık saygı duruşu.']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): Ferruh Bey telefonu soruyor.
    g6kanit: { set: 'apartman', mood: 'gece', on: ['ferruh', 'gulseren'], lines: [
      [N, 'Herkes ayağa kalkıyor. Ferruh Bey zili bırakıp sıraların arasından yürüyor. Senin önünde duruyor.'],
      ['ferruh', 'Saygı duruşunda telefon elde tutulmaz, yedi numara. Ne var o ekranda?'],
      [N, 'Telefonun elinde. Kayıt açık. Gülseren Hanım iki sandalye ötede, kucağındaki tabağın örtüsünü kaldırıyor.']],
      ipucu: 'Bir hâkimin gözü kanıtı arar. Bir de Necdet Bey’in toplantılarını hatırlar. Ona hatırladığı bir şeyi uzat.',
      oyun: { tur: 'kanit', kim: 'ferruh', soru: 'Ferruh Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'baklava', ad: 'Gülseren’in baklavası', t: 'Öğleden sonra kapıdan uzandı. “Hulusi’ye söyleme.”', sonuc: 'dogru', tepki: 'Telefonu cebine koyup tabağı uzatıyorsun. “Necdet Bey toplantıya baklava isterdi.” Ferruh Bey bir dilim alıyor. Gözü telefondan tabağa kayıyor.' },
        { id: 'ekran', ad: 'Kayıt ekranı', t: 'Kırmızı bir nokta. Saniyeler akıyor.', sonuc: 'yanlis', tepki: 'Ekranı çeviriyorsun. Kırmızı nokta. Ferruh Bey gülümsüyor. “Otuz bir yıl” diyor. Cümlenin gerisini söylemiyor.' },
        { id: 'tutanak', delil: 'tutanak', sonuc: 'komik', tepki: 'Toplantı kaydını açıyorsun. Ferruh Bey eğilip bakıyor. “Usul” diyor. “Usule saygınız hoşuma gitti.” Bir an duruyor. “Fazla saygı da şüphelidir.”' }],
        sonucMetni: { dogru: 'Ferruh Bey baklavayı bitirmeden masaya dönüyor. Telefon cebinde, kırmızı nokta yanmaya devam ediyor.', yanlis: 'Ferruh Bey masaya dönüyor. Bastonun ucu her adımda biraz daha sert iniyor.', komik: 'Ferruh Bey masaya dönüyor. Arkasından Gülseren Hanım tabağı sana uzatıyor: “Geç kaldın evladım.”' } },
      choices: [
        { t: 'Ferruh Bey’in gözünü baklavaya çektin.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_ferruh_baklava', adim: 'a6_toplanti.gizle' },
        { t: 'Ferruh Bey telefonu gördü.', to: 'g6kanit_kotu', set: 'g6_ferruh_gordu' }] },

    g6kanit_iyi: { set: 'apartman', mood: 'gece', on: ['ferruh', 'gulseren'], lines: [
      ['gulseren', 'Kırk kat. Kendi ellerimle. Hulusi’ye söylemeyin.'],
      ['ferruh', 'Necdet de kırk kat isterdi. Otuz dokuzu fark ederdi.'],
      [N, 'Ferruh Bey zili yeniden eline alıyor. Baklavanın şerbeti parmağında. Zil yapış yapış ötüyor.']],
      next: 'f1' },

    g6kanit_kotu: { set: 'apartman', mood: 'gece', on: ['ferruh', 'gulseren'], lines: [
      ['gulseren', 'Ferruh Bey, saygı duruşu başladı. Siz konuşuyorsunuz.'],
      [N, 'Ferruh Bey bir şey demeden masaya dönüyor. Yürürken bir kez sana dönüp bakıyor. Gözü cebinde.']],
      next: 'f1' },

    f1: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'burak', 'ezgi'], lines: [
      [N, 'Bir dakika. Herkes ayakta. Kimse konuşmuyor. Lal’in gözleri kapalı. Gülseren Hanım kedi madalyonunu sıkıyor. Ferruh Bey başını eğmiş, saatine bakıyor. Bir dakikayı saniyesi saniyesine sayıyor.'],
      ['ferruh', 'Teşekkürler. Gündem tek madde. Yeni yönetici. Ama önce bilmeniz gereken bir şey var. Apartmanımızda son bir haftada yaşananlar ortada. Bir ölüm. Bir polis soruşturması. Ve iki komşumuzun, bu apartmanın kaynaklarını kötüye kullandığı ortaya çıktı.'],
      [N, 'Ferruh Bey Burak’a dönüyor. Yavaşça. Bir hâkimin sanığa dönüşü.'],
      ['ferruh', 'Dokuz numara. Sığınakta bir yıl boyunca apartmanın elektriğiyle bir makine çalıştırdınız. Bunun bedeli bütün kat maliklerine fatura edildi. Kapıcımız da buna göz yumdu, karşılığında para aldı.'],
      [N, 'Lobide bir uğultu. Biri “Ayıp!” diyor. Biri “Ben de diyordum fatura niye bu kadar” diyor. Burak yerinde küçülüyor. Ezgi dimdik oturuyor, ama elleri dizinde yumruk.'],
      ['ferruh', 'Ben yönetici olursam, ilk iş bu iki kişi hakkında hukuki süreç başlatacağım. Bir de... Necdet’in ölüm gecesi sığınakta bulunan tek kişinin Burak Bey olduğunu da hatırlatayım. Polis ifadesinde kendisi söylemiş.'],
      [N, 'Lobi donuyor. Herkes Burak’a bakıyor. Burak ağzını açıyor, kapatıyor. Ezgi ayağa kalkıyor. Ferruh Bey eliyle onu oturtuyor. “Söz sizde değil Ezgi Hanım.”'],
      [N, 'Ferruh Bey sığınaktaki ifadeyi biliyor. Burak’ın orada olduğunu. Nereden biliyor? Komiser Nalan bunu kimseye söylemedi. Ferruh Bey’in amirlerin amirlerini tanıdığını söylemişti.'],
      [N, 'Burak sana bakıyor. Yardım istiyor. Sığınakta sen onun yanındaydın. Makinenin fişini çeken, ya da onu tanık gibi dinlenmesini isteyen sendin. Ezgi de sana bakıyor.']], sure: 10,
      ipucu: 'Burak suçlanıyor ve Ferruh Bey bunu herkesin önünde yapıyor. Şimdi kalkmak, bir savaş ilan etmek demek. Oturmak, bir müttefik kaybetmek.',
      choices: [
        { t: 'Ayağa kalk: “Burak o gece sığınaktaydı, evet. Ve orada başka birinin sesini duydu. Bir tık sesi.”', to: 'f1b', set: 'burak_kalk', guven: { nalan: -1 } },
        { t: 'Otur. Bir şey söyleme. Ferruh Bey konuştukça kayıt devam ediyor.', to: 'f1b', set: 'burak_otur', varsayilan: true },
        { t: '“Ferruh Bey, bir polis ifadesinin içeriğini nereden biliyorsunuz?”', to: 'f1b', set: 'burak_ferruh', adim: 'a6_toplanti.burak', guven: { nalan: +1 } }] },

    f1b: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'burak', 'ezgi'], lines: [
      [N, 'Ayağa kalkıyorsun. Söylüyorsun. Lobi sana dönüyor. “Tık sesi mi?” diye fısıldıyor biri. Ferruh Bey kıpırdamıyor. Ama bastonu yere vuruyor, bir kere. Tık. Herkes o sesi duyuyor. Bir sessizlik.', 'burak_kalk'],
      ['ferruh', 'Tık sesi. Yedi numara, bu apartmanda bir sürü ses var. Kalorifer boruları tıkırdar. Saatler tıkırdar. Ben tıkırdarım, evet, bastonumla. Bir ses bir delil değildir. Otuz bir yıl. Bunu bilirim.', 'burak_kalk'],
      [N, 'Ferruh Bey seni hedef aldı artık. Herkesin önünde. Ama Burak sana bakıyor, ilk defa başını kaldırıyor. Ezgi masanın altından elini tutuyor.', 'burak_kalk'],
      [N, 'Oturuyorsun. Ferruh Bey konuşmaya devam ediyor. Burak hakkında, Remzi hakkında, kat maliklerinin hakları hakkında. Her cümlesi mikrofona gidiyor. Her tık sesi de.', 'burak_otur'],
      [N, 'Burak sana bakıyor. Bir şey bekliyor. Sen gözlerini kaçırıyorsun. Burak başını öne eğiyor. Ezgi sana bakıyor, uzun uzun. Bir şey kırılıyor gözlerinde. Toplantıdan sonra seninle konuşmayacak, belli.', 'burak_otur'],
      [N, 'Soruyu soruyorsun. Lobi susuyor. Ferruh Bey sana dönüyor. Bir saniye. İki. Sonra gülümsüyor.', 'burak_ferruh'],
      ['ferruh', 'Bir hâkim emekli olur, yedi numara. Ama dostları emekli olmaz. Bir komşum polise ifade verdiyse, kat maliki olarak bilmeye hakkım var. Usule uygun.', 'burak_ferruh'],
      [N, 'Ama “usule uygun” değil. Bir polis ifadesi gizlidir. Ezgi bunu biliyor, hukuk bürosunda çalışıyor. Ezgi ayağa kalkıyor, bu sefer kimse oturtamıyor. “Usule aykırı” diyor. “Bunu bir hâkim bilir.” Lobide bir uğultu. Bu sefer Ferruh Bey’e doğru.', 'burak_ferruh'],
      [N, 'Ferruh Bey zile basıyor. Ding. “Adaylık” diyor. “Benden başka aday var mı?”'],
      [N, 'Lobi susuyor. Sonra Lal kıpırdıyor. Koltuğunun altındaki yeşil deftere dokunuyor. Dedesinin yarım mektubu içinde, katlanmış. “Denetim kurulu başkanı...” Lal sana bakıyor. Şimdi mi?']],
      next: 'f2' },

    f2: { set: 'apartman', mood: 'gergin', on: ['lal', 'ferruh'], lines: [
      [N, 'Lal’in elinde mektup. Necdet Bey’in son mektubu. “Sayın komşularım. Yedek akçemizden dört yüz bin lira...” Herkesin önünde okunursa, Ferruh Bey seçilemez belki. Kimse ona oy vermez.'],
      [N, 'Ama Ferruh Bey de bilir o zaman. Her şeyi. Kasadaki kopyaları, damadını, şirketi. Ve bir hâkim, bir şey bildiğinde hızlı hareket eder. Belgeleri yok eder. Avukatını arar. Bodrum’a taşınır.'],
      [N, 'Komiser Nalan’ın mesajı aklında: “Pazartesiden önce somut bir şey.” Mektup bir şey. Ama somut mu? Bir cinayeti ispat ediyor mu?'],
      [N, 'Lal mektubu açmış, gözleri satırlarda. Sesi titriyor. Kararını vermek üzere. Sana bakıyor bir daha.']],
      ipucu: 'Bir mektup bir silah. Şimdi ateşlenirse herkes duyar, Ferruh da. Beklersen, onu doğru anda kullanabilirsin. Ya da kendin tutarsın.',
      choices: [
        { t: 'Başınla onayla. “Oku Lal. Dedenin sesi bu lobide son kez duyulsun.”', to: 'f2b', set: 'mektup_lal', adim: 'a6_yan.mektup', guven: { lal: +1 } },
        { t: 'Elini mektubun üstüne koy, fısılda: “Şimdi değil. Bir hâkim bunu duyarsa her şeyi yok eder.”', to: 'f2b', set: 'mektup_bekle', guven: { nalan: +1 } },
        { t: 'Mektubu Lal’den nazikçe al: “Ben okuyayım. Sen okursan Ferruh Bey sana dava açar. Ben yeniyim, kaybedecek bir şeyim yok.”', to: 'f2b', set: 'mektup_sen', adim: 'a6_yan.mektup', guven: { lal: +1, kaya: +1 } }] },

    f2b: { set: 'apartman', mood: 'gergin', on: ['lal', 'ferruh', 'gulseren'], lines: [
      [N, 'Lal ayağa kalkıyor. Mektubu okuyor. Sesi önce titrek, sonra sağlam. “Yedek akçemizden dört yüz bin lira, 2019’dan bu yana Yükselen Asansör Limited Şirketi’ne ödenmiştir. Asansörümüz bu süre içinde hiç bakım görmemiştir.”', 'mektup_lal'],
      [N, 'Lal son satıra geliyor. “Denetim kurulu başkanı...” Duruyor. Herkes bekliyor. Lal mektubu katlıyor. “Dedem burada bitirmiş” diyor. “Yazamadan öldü.” Bütün lobi Ferruh Bey’e dönüyor.', 'mektup_lal'],
      ['ferruh', 'Yükselen Asansör. Faturalar. Ben denetledim, evet. Bakım yapıldığı söylendi, ben de onayladım. Necdet de onayladı, her ay ödemeyi o yaptı. Sorumluluk ortaktır, kızım. Rahmetli bunu yazmamış.', 'mektup_lal'],
      [N, 'Ama Ferruh Bey’in sesi bir milim değişmiş. Bir milim. Mikrofon bunu duyuyor. Senin kulağın da.', 'mektup_lal'],
      [N, 'Lal’in elini tutuyorsun, mektubun üstünde. Lal bir an direniyor. Sonra mektubu katlayıp deftere geri koyuyor. Oturuyor. Ferruh Bey bunu görüyor. Bir şey görüyor ama ne olduğunu bilmiyor. Bir kâğıt. Bir an.', 'mektup_bekle'],
      [N, 'Lal fısıldıyor: “Haklısın. Ama dedem bunu bir lobide okumak için yazmıştı.” Haklı. İkiniz de haklısınız. Biri bugün için, biri yarın için.', 'mektup_bekle'],
      [N, 'Mektubu alıyorsun. Ayağa kalkıyorsun. Okuyorsun. Sesin bir reklam seslendirmesi gibi net, ölçülü. Her kelime lobinin mermerine çarpıp dönüyor. “Faturalar denetim kurulunca onaylanmıştır.”', 'mektup_sen'],
      [N, 'Ferruh Bey sana bakıyor. Bir hâkimin, bir tanığa bakışı. Tartıyor. Bir sonraki hamleyi düşünüyor. “Yedi numara” diyor sonra, sakin. “Siz bu apartmanda iki haftalık birisiniz. Ama iyi okuyorsunuz. Seslendirme mi yapıyordunuz?”', 'mektup_sen'],
      [N, 'Gülseren Hanım ayağa kalkıyor. Bastonu mermerde, sessiz. “Ben denetim kurulundaydım” diyor. “İki yıl önce istifa ettim. Gözlerim görmüyor dedim. Yalan. Gözlerim görüyordu. O faturaları imzalamak istemedim. Necdet’e söyleyemedim. Korktum.”', 'gulseren_rahat'],
      [N, 'Lobi bir kere daha donuyor. Ferruh Bey Gülseren Hanım’a dönüyor. Yavaşça. Gülseren Hanım dimdik duruyor. Yetmiş bir yaşında, on üç kedisi, bir kauçuk uçlu bastonu ve sonunda bir cesareti olan bir kadın.', 'gulseren_rahat'],
      [N, 'Ferruh Bey zile basıyor. Ding. Sesi ilk defa sert. “Oylama” diyor. “Aday benim. Başka aday var mı?”']],
      next: 'f3' },

    f3: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'lal', 'kaya'], lines: [
      [N, 'Oylama. On iki daire. Necdet Bey’in oyu Lal’de, varis olarak. Remzi Efendi’nin oyu yok, kapıcı kat maliki değil. Kaya’nın oyu teyzesinden vekâleten. Senin oyun yok, kiracısın. Ama ev sahibin Hulusi’ye vekâlet bırakmış, Hulusi de sana devretti telefonda. “Kardeşim, sen ver oyu, nasılsa aynı şey.”'],
      [N, 'Ferruh Bey sayıyor. Kendisi bir. Damadının Kartal’dan gelen vekâleti, üç numara, iki. Birkaç komşu daha, baklavalı söz verilmiş. Beş. Altıya ihtiyacı var. Altı olursa kazanır.'],
      [N, 'Bir aday daha lazım. Lal olabilir. Necdet Bey’in torunu. Ya da biri kendini aday gösterebilir. Bir yeni gelen. Kaybedecek bir şeyi olmayan.'],
      [N, 'Kaya sana bakıyor. Lal sana bakıyor. Ferruh Bey sana bakıyor. Oyun senin elinde. Ya da adaylık senin ağzında.']],
      ipucu: 'Bu oy apartmanın anahtarlarını kime vereceğini belirliyor. Ama aynı zamanda Ferruh Bey’in bir sonraki hamlesini de.',
      choices: [
        { t: 'Ferruh Bey’e oy ver. Bırak kazansın. Yakın dursun, gözünün önünde.', to: 'f3b', set: 'oy_ferruh' },
        { t: '“Lal’i aday gösteriyorum. Necdet Bey’in torunu. Oyum onun.”', to: 'f3b', set: 'oy_lal', adim: 'a6_toplanti.oy', guven: { lal: +2 } },
        { t: 'Elini kaldır: “Ben adayım. İki haftalık kiracıyım ama kulağım iyi.”', to: 'f3b', set: 'oy_sen', adim: 'a6_toplanti.oy', guven: { kaya: +1 } }] },

    f3b: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'lal', 'gulseren'], lines: [
      [N, 'Elini kaldırıyorsun, Ferruh Bey için. Lal sana dönüyor, gözleri inanmaz. Kaya kaşlarını kaldırıyor. Ferruh Bey sana bakıyor. Bir an. Bir hâkim, bir tanığın neden yalan söylediğini anlamaya çalışıyor.', 'oy_ferruh'],
      [N, 'Altı oy. Ferruh Bey kazanıyor. Zile basıyor. Ding. “Yönetici seçildim” diyor. “Teşekkürler.” Lal masadan kalkıp çıkıyor, merdivenden yukarı, ağlamadan. Ama sana bakmadan.', 'oy_ferruh'],
      [N, 'Kaya yanına eğiliyor, fısıldıyor: “Ne yaptın sen?” Ona fısıldıyorsun: “Yönetici olunca yeşil defteri isteyecek. Sığınağın anahtarlarını teslim alacak. Herkesin önünde. Bir hâkim, bir yönetici gibi hareket ederse, iz bırakır.” Kaya gülümsüyor. Yavaşça.', 'oy_ferruh'],
      [N, 'Lal’i aday gösteriyorsun. Lal şaşırıyor, sonra doğruluyor. Oylama. Gülseren Hanım Lal’e. Burak ve Ezgi Lal’e. Kaya Lal’e. Sen Lal’e. Ferruh Bey beş. Lal beş. İki daire boş.', 'oy_lal'],
      [N, 'Sonra Gülseren Hanım çantasından bir kâğıt çıkarıyor. Altı numaranın sahibi, Almanya’daki yaşlı bir kadın, yıllar önce kapıcıya vekâlet bırakmış, “acil durumlar için”. Remzi Efendi kâğıdı Gülseren Hanım’a emanet etmiş. “Altı numara Lal Hanım’a” diyor Gülseren Hanım. Altıya beş.', 'oy_lal'],
      [N, 'Ferruh Bey kâğıdı inceliyor. Uzun uzun. Bir hâkim, bir belgenin geçerliliğine bakıyor. Sonra bırakıyor. “Geçerli” diyor. Sesi soğuk. Lal yönetici seçiliyor. Zile Lal basıyor. Ding. Dedesinin zili.', 'oy_lal'],
      [N, 'Elini kaldırıyorsun. Lobi kahkahaya boğuluyor. Kaya alkışlıyor. Gülseren Hanım “Ben ona veriyorum!” diye bağırıyor. Burak gülüyor, ilk defa. Ferruh Bey kaşlarını kaldırıyor.', 'oy_sen'],
      [N, 'Oylama. Ferruh Bey beş. Sen beş. Lal sana veriyor. Altı. Ferruh Bey beş. İki haftalık kiracı, emekli hâkimi yeniyor. Lobide bir şaşkınlık, sonra alkış. Sen zile basıyorsun. Ding. Bu sesi bir reklamda kullanmalısın.', 'oy_sen'],
      ['ferruh', 'Tebrik ederim. Yönetici. İki haftalık. Ama yöneticiliğin yükünü bilmezsiniz. Defterler, faturalar, anahtarlar. Bir apartman insanı ezebilir, yedi numara. Merdivenleri bile.', 'oy_sen'],
      [N, 'Toplantı dağılıyor. Ferruh Bey merdivenden çıkıyor. Tık, tık. Saksının önünden geçerken bir an duruyor. Bir yaprağa bakıyor. Sonra devam ediyor.', 'mik_saksi'],
      [N, 'Toplantı dağılıyor. Ferruh Bey merdivenden çıkıyor. Tık, tık. Senin yanından geçerken bir an duruyor, ceketinin yakasına bakıyor. Sonra devam ediyor. Mikrofon kalp atışını kaydediyor. Hızlı.', 'mik_yaka'],
      [N, 'Toplantı dağılıyor. Ferruh Bey merdivenden çıkıyor. Tık, tık. Birinci katta Kaya’nın kapı zilinin önünde duruyor. Kameraya bakıyor. Doğrudan. Bir saniye. Sonra devam ediyor.', 'mik_kaya']],
      route: [['remzi_sus', 'f3d'], ['', 'f3c']] },

    f3c: { set: 'apartman', mood: 'gece', on: ['remzi'], lines: [
      [N, 'Toplantıdan sonra lobi dağınık. Remzi Efendi sandalyeleri topluyor. Tek tek, katlayarak, üst üste. Yirmi iki yıldır her toplantıdan sonra bunu yapar. Yardım ediyorsun. Remzi Efendi itiraz etmiyor.'],
      ['remzi', 'Evladım. Bir şey söyleyeceğim. Ferruh Bey toplantıdan önce beni çağırdı. Kazan dairesinin anahtarını istedi.'],
      [N, 'Remzi Efendi bir sandalyeyi katlarken duruyor. Elleri sandalyenin üstünde.'],
      ['remzi', '“Kazanı yakacağım” dedi. “Yarın akşam. Bina nem tuttu.” Ağustosta. Kazan kasımda yanar. On beş kasımda. Yirmi iki yıldır on beş kasımda yakarım. Necdet Bey öyle karar verdi, yönetim kararı.'],
      ['remzi', 'Ben “yönetim kararı yok” dedim. “Ben yönetimim” dedi. Henüz seçilmemişti. Ama dedi.'],
      [N, 'Remzi Efendi sandalyeyi katlıyor. Yığına koyuyor. Bir sonrakine geçiyor.'],
      ['remzi', 'Anahtarı verdim. Ne yapacaktım? Hâkim. Kapıcı bir hâkime hayır diyebilir mi? Diyemez. Ama bir şey düşündüm. Ağustosta kazan yakılmaz. Biri bir şey yakmak istiyorsa kazanı yakar.'],
      [N, 'Remzi Efendi bunu söyledikten sonra sana bakıyor. Uzun. Yirmi iki yıllık kapıcı, bir şey biliyor ama söylemeye cesaret edemiyor. Bir kere söyledi. İkinci kez söylemeyecek.'],
      ['remzi', 'Kazanın küllüğünü ben temizlerim. Her sabah. Yarın da temizleyeceğim. Sonraki gün de. Bir şey bulursam... kime vereyim?'],
      [N, 'Sandalyelerin yarısını katlıyorsunuz. Remzi Efendi “gerisi sabaha” diyor, yığını duvara yaslıyor. Lobinin büyük ışığını söndürüyor. Karanlıkta Necdet Bey’in zili masanın üstünde parlıyor. Remzi Efendi zile dokunuyor. Çalmıyor. Sadece dokunuyor.']],
      next: 'f3c2' },

    f3c2: { set: 'ev', mood: 'gece', on: ['burak', 'ezgi'], lines: [
      [N, 'Yukarı çıkarken ikinci katta, dokuz numaranın kapısının önünden geçiyorsun. Kapı kapalı. Ama ince. Bu apartmanın kapıları ince. İçeriden sesler. Bir ses kurgucusu duymamak için kulaklarını tıkamak zorundadır. Tıkamıyorsun.'],
      ['ezgi', 'Burak. Bugün lobide ayağa kalktın. Özür diledin. Herkesin önünde. Bunu hiç yapmamıştın. On iki yılda.'],
      ['burak', 'Korktum. Kafamı kaldıramadım. Gülseren teyze bana kurabiye verdi. Kedi şeklinde. Cebimde hâlâ.'],
      ['ezgi', 'Cebinde mi? Yemedin mi?'],
      ['burak', 'Yiyemedim. Bir hatıra gibi geldi. Bir kedi kurabiyesi. Affedildiğim gün.'],
      [N, 'Bir sessizlik. Sonra Ezgi’nin gülüşü. Kısa, burnundan. Sonra uzun. Sonra Burak da gülüyor. Bir şey düşüyor, bir tabak belki. İkisi de gülmeye devam ediyor.'],
      ['ezgi', 'Bir buçuk milyon borç. Sığınakta bitcoin. Elektrik hırsızlığı. Bir cinayet tanıklığı. Ve sen bir kedi kurabiyesini cebinde saklıyorsun. Ben nasıl bir adamla evlendim?'],
      ['burak', 'Kötü bir adamla değil. Aptal bir adamla.'],
      ['ezgi', 'Biliyorum. Aptal olduğunu biliyorum. Kötü olmadığını da biliyorum. Bu yüzden boşanmıyorum. Henüz.'],
      [N, 'Başka bir şey duymamak için merdivenden çıkmaya devam ediyorsun. Arkanda bir kapı aralanıyor. Ezgi başını uzatıyor. Seni görüyor. Bir an. Sonra gülümsüyor, utanarak. “İnce kapılar” diyor. “Bu apartmanda her şey duyuluyor.” Kapıyı kapatıyor. Bir kere kilitliyor. Sonra açıyor, bir daha kilitliyor. İki kere.']],
      next: 'f3d' },

    f3d: { set: 'apartman', mood: 'gece', on: ['lal', 'kaya'], lines: [
      [N, 'Merdivende Lal oturuyor. İkinci katla üçüncü kat arasında. Basamakta. Dizlerini karnına çekmiş. Kaya iki basamak aşağıda, elinde üç bardak çay. Biri Lal’e, biri sana, biri kendine.'],
      ['kaya', 'Teyzemin çayı. Almanya’dan getirdi. Doğu Frizya çayı. Kaymakla içilir. Kaymak yok. Süt koydum. Doğu Frizyalılar beni öldürür.'],
      [N, 'Lal çaydan bir yudum alıyor. Yüzünü buruşturuyor. Sonra bir yudum daha. “Kötü” diyor. “Ama sıcak.” Kaya gülüyor. Sen de oturuyorsun, bir basamak arasında. Üç kişi, bir merdiven, üç bardak kötü çay.'],
      ['lal', 'Bugün dedemi gömdüm. Sonra bir toplantıda dedemin mektubunu okudum. Ya da okumadım. Sonra bir oylamaya katıldım. Bütün bunlar bir günde. Normal mi bu?'],
      ['kaya', 'Değil. Ama bu apartmanda hiçbir şey normal değil. Ben altı aydır kaçak otel işletiyorum. Kimse fark etmedi. Gülseren Hanım hariç.'],
      ['lal', 'Gülseren Hanım her şeyi fark eder.'],
      ['kaya', 'Gülseren Hanım benim misafirlerime kedi kurabiyesi veriyormuş. Norveçliler bana yazdı. “Komşu teyze çok tatlı, kedi şeklinde kurabiye verdi.” Beş yıldızın bir yıldızı onun.'],
      [N, 'Lal gülüyor. Bugün ilk defa. Bir mezarlıktan sonra, bir toplantıdan sonra, bir merdivende, kötü bir çayla. Kaya’ya bakıyor. Sonra sana. Gözleri ıslak, ama gülüyor.'],
      ['lal', 'Teşekkürler. İkinize de. Dedem olsa ikinize de aidat indirimi yapardı.'],
      [N, 'Yukarıdan bir kapı. Beşinci kat. On bir numara. Açılıyor, kapanıyor. İki kere kilitleniyor. Üçünüz de susuyorsunuz. Kaya çay bardağını basamağa koyuyor. “Kayda bakalım mı?” diyor. “Bu gece. Kapının önünü. Kim girdi, kim çıktı.”']],
      next: 'g6sira' },

    // Mini oyun (sıra): kaydı işaretlemek için toplantıyı sırala.
    g6sira: { set: 'apartman', mood: 'gece', on: ['lal', 'kaya'], lines: [
      [N, 'Önce senin kaydın. İki saati baştan dinlemek yerine nereye bakacağını bilmen lazım.'],
      ['lal', 'Ben yazarım. Dedem her toplantıyı yazardı. Söyle, sırayla.'],
      ['kaya', 'Ben de hatırlarım. Ben hep kapıya bakarım. Kim girdi, kim çıktı. Meslek hastalığı.']],
      ipucu: 'Önce sessiz bir iniş, sonra sesli bir iniş. Zil saygı duruşundan önce çaldı. Mektup oylamadan önce açıldı.',
      oyun: { tur: 'sira', soru: 'Toplantıyı Lal’in defterine sırayla yazdır.', hata: 3, kartlar: [
        'Gülseren Hanım iniyor. Kauçuk uç, ses yok.',
        'Saat dokuz: beşinci kattan tık tık.',
        'Ferruh Bey Necdet Bey’in zilini çalıyor.',
        'Ferruh Bey Burak’ı herkesin önünde suçluyor.',
        'Lal dedesinin mektubunu açıyor.',
        'Oylama: eller kalkıyor.'] },
      choices: [
        { t: 'Toplantıyı sırayla işaretledin.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_kayit_isaret', guven: { lal: +1 }, adim: 'a6_toplanti.sira' },
        { t: 'Lal’in defterinde saatler birbirine girdi.', to: 'g6sira_kotu', set: 'g6_kayit_karisik' }] },

    g6sira_iyi: { set: 'apartman', mood: 'gece', on: ['lal', 'kaya'], lines: [
      ['lal', 'Dedem de böyle yazardı. Saat, olay, kim. Bir de en altta “çay içildi.”'],
      ['kaya', 'Çay içildi. Doğu Frizya usulü, sütlü, kötü.'],
      [N, 'Lal sayfanın altına yazıyor: “Çay içildi.” Sonra ekliyor: “Kötü.”']],
      next: 'f4' },

    g6sira_kotu: { set: 'apartman', mood: 'gece', on: ['lal', 'kaya'], lines: [
      ['kaya', 'Mektup oylamadan sonra mıydı? Ben oy verirken Lal ağlıyordu ama.'],
      ['lal', 'Ağlamıyordum. Gözüme baklava şerbeti kaçtı.'],
      [N, 'Lal sayfayı çeviriyor. Boş sayfa. İki saat on dört dakika, baştan.']],
      next: 'f4' },

    f4: { set: 'apartman', mood: 'gece', on: ['kaya', 'lal'], lines: [
      [N, 'Saat on bir. Lobi boş. Sandalyeler dağınık. Baklava tepsisi yarı boş. Necdet Bey’in zili masada.'],
      [N, 'Mikrofonu saksıdan çıkarıyorsun. Yaprak titriyor. Mikrofon sağlam. Telefonda iki saat on dört dakikalık bir kayıt.', 'mik_saksi'],
      [N, 'Mikrofonu yakandan çıkarıyorsun. Ter içinde. Telefonda iki saat on dört dakikalık bir kayıt. Arka planda sürekli bir ses: senin kalbin.', 'mik_yaka'],
      [N, 'Kaya kapı zilinin kaydını sana gönderiyor. Birinci katın sahanlığı, iki saat. Ses kalitesi bir telefon görüşmesi gibi ama tık sesleri orada.', 'mik_kaya'],
      [N, 'Ferruh Bey baklavayı yerken mikrofonun bir metre ötesindeydi. Hiç bakmadı. Gülseren Hanım’ın kırk katı işe yaradı.', 'g6_ferruh_baklava'],
      [N, 'Ferruh Bey saygı duruşunda telefonunu görmüştü. Yine de konuştu, iki saat. Bir hâkim kaydedildiğini bilerek ne söyler?', 'g6_ferruh_gordu'],
      [N, 'Merdivenden yukarı çıkıyorsunuz. Kaya ve sen. Lal önden gitmiş, ya da hâlâ lobide, dedesinin zilini koltuğunun altına almış.'],
      [N, 'Üçüncü kat. Senin kapın. Kaya bir şey söyleyecek, iyi geceler gibi, ama durup kapıya bakıyor. Kapının kilidinin etrafında çizikler. Yeni. Parlak. Biri kilidi açmaya çalışmış. Bir tornavida, ya da bir tel.'],
      ['kaya', 'Bu sabah yoktu bunlar. Ben geçerken bakmıştım. Toplantıdayken biri gelmiş.'],
      [N, 'Toplantıdayken. Bütün apartman lobideydi. Ferruh Bey de. Burak, Ezgi, Gülseren Hanım, Lal, Kaya, sen. Kim?'],
      [N, 'Kapıyı açıyorsun. Kilit dönüyor, sağlam. Açamamışlar. İçerisi aynı. Koliler, mikrofon standı, ses kabini, bilgisayar masada. Kimse girmemiş.'],
      [N, 'Ama Kaya telefonunu çıkarıyor. Kapı zili kamerası. Toplantı saatleri. Birinci katın sahanlığı. İleri sarıyor. Dokuz buçuk. Dokuz kırk.']],
      ipucu: 'Biri kapını zorladı. Kim olduğunu bulmak bu gece bir şey değiştirebilir, ama bir başka şeyi kaçırmana da sebep olabilir.',
      choices: [
        { t: '“Kaya, kaydı aç. Şimdi bakalım.”', to: 'f4b', set: 'gece_kamera', adim: 'a6_yan.kapi', guven: { kaya: +1 } },
        { t: '“Önce kapıyı fotoğrafla, Komiser’e gönder. Kayda sonra bakarız.”', to: 'f4b', set: 'gece_kapi', adim: 'a6_yan.kapi', guven: { nalan: +1 } }] },

    f4b: { set: 'ev', mood: 'gece', on: ['kaya'], son: true, lines: [
      [N, 'Kaya kaydı oynatıyor. Dokuz kırk iki. Apartmanın ana kapısı açılıyor. Biri giriyor. Genç, otuzlarında, takım elbiseli, jöleli saç. Lobideki toplantının sesini duyuyor, duruyor. Sonra merdivenden yukarı çıkıyor. Hızlı, sessiz.', 'gece_kamera'],
      [N, 'Kameranın önünden geçerken yüzü bir an görünüyor. Kendinden emin, jöleli, otuzlarında. Necdet Bey’in duvarındaki düğün fotoğrafındaki damat. Selim Aksoy.', 'gece_kamera'],
      [N, 'Dokuz elli beş. Selim aşağı iniyor. Elinde bir şey yok. Yüzünde bir sinir. Ana kapıdan çıkıyor. On dakika. Senin kapında, ya da beşinci katta, kayınpederinin dairesinde.', 'gece_kamera'],
      [N, 'Kapının fotoğrafını çekip Komiser’e gönderiyorsun. Cevap bir dakikada geliyor: “Kimseyi içeri alma. Yarın sabah parmak izi ekibi gelir. Kapıyı iki kere kilitle. Bu sefer ciddiyim.”', 'gece_kapi'],
      [N, 'Kaya kaydı sonra açıyor. Dokuz kırk iki. Biri giriyor. Takım elbiseli, otuzlarında. Yüzü kameraya dönmüyor. Merdivenden yukarı. On dakika sonra aşağı. Kim? Bilmiyorsun. Ama Komiser’e de gönderiyorsun.', 'gece_kapi'],
      [N, 'Kaya gidiyor. Kapıyı iki kere kilitliyorsun. Sandalyeyi kapının koluna dayıyorsun. Film gibi. Ama işe yarar.'],
      [N, 'Ses programını açıyorsun. Bu gecenin kaydı. Dalga formu. Bölüm bölüm işaretliyorsun. Saat dokuz: Ferruh Bey merdivenden iniyor. Tık. Tık. Dikenler. Keskin, yüksek, yankılı. Saat sekiz elli: Gülseren Hanım. Hiçbir diken yok. Sadece bir sürtünme, düz bir çizgi.'],
      [N, 'Merdivende Lal’in defterine yazdırdığın sıra ekranın kenarında. Dikenleri aramıyorsun; nerede olduklarını biliyorsun.', 'g6_kayit_isaret'],
      [N, 'Lal’in defterindeki sıra karışık. İki saat on dört dakikayı baştan dinliyorsun. Gece uzuyor.', 'g6_kayit_karisik'],
      [N, 'Kapı zili kaydını açıyorsun. Salı gecesi, on biri elli iki. Gece görüşü. Bir figür, bir klasör, bir baston. Ses: tık, tık. Dikenler.'],
      [N, 'İki dosyayı üst üste koyuyorsun. Salı gecesinin dikenleri ve bu gecenin dikenleri. Frekans. Yükselme süresi. Yankı. Mermerden yansıma. Ekranda iki şekil. Neredeyse aynı.'],
      [N, 'Neredeyse. Ama bir ses kurgucusu “neredeyse”yi mahkemeye götüremez. Bir mahkeme “aynı” ister. Aynı merdiven, aynı basamak, aynı baston, aynı mikrofon. Kontrollü bir kayıt. Bir deney.'],
      [N, 'Bastonu ödünç alman lazım. Ferruh Bey’in bastonunu. Bir gece. Merdivende, aynı basamaklarda, kendin yürüyerek.'],
      [N, 'Telefonun titriyor. Komiser Nalan: “Amirim pazartesi Remzi’yi tutuklayacak. Ya da Burak’ı. Hangisi kolaysa. Somut bir şey getir. Pazartesiye üç gün var.”'],
      [N, 'Ve beşinci kattan, gece yarısında, bir koku. Vişne. Pipo. Ferruh Bey balkonda. Uyumuyor. Sen de uyumayacaksın.']],
      gelecek: 'Bir pipo tütünü, bir alibi ve bir uyku ilacı: Ferruh Bey’in o gece uyuduğunu söylediği saatte, Moda’da bir eczane başka bir şey hatırlıyor.' }
  }
};
