import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 4: "Eski Patronla Vapur"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: iskele (Beşiktaş, sonra Kadıköy), vapur (Beşiktaş-Kadıköy), apartman (Cevdet Bey), ev.
// KARAKTERLER: hakan, nermin (telefonda), eda (telefonda), cevdet, deniz.
// Okunan önceki bayraklar: mail_ima, dosya_mail, dosya_foto, ilan_alinti, makro_sifre, nermin_her_sey, nermin_az, deniz_bilir, yalan_inat,
//   itiraf3, cevdet_bilir, cevdet_erteleme, anne_bilir, eda_bilir, strateji_iade, pazarlik, tam_ode, asgari, kafe_fikir.
// Bu bölümün bayrakları:
//   kayit_ac / kayit_yok / nermin_haber        vapurda kayıt (nermin_haber da kaydı açar)
//   hakan_direkt / hakan_samimi / hakan_sessiz iskelede ilk tavır
//   dogrudan_sor / referans_yazili / dinle     vapurda Hakan'ın teklifine
//   hakan_dusun / hakan_ret / hakan_pazar      son cevap
//   nermin_ara / eda_ara / eve_kos             Kadıköy iskelesinde
//   kira_kabul / kira_cikis / kira_erte        Cevdet Bey'le kira
//   itiraf4 / koruma_bahane                    (Deniz bilmiyorsa) Deniz öğrenir; ikisi de deniz_bilir set eder
//   hakan_anlat / hakan_gizle                  Deniz'e vapuru anlattın mı
//   dugun_ertele / dugun_ayni / dugun_kucuk    düğün ve kapora kararı

export const cast = {};

export const bolum4 = {
  start: 'd0',
  nodes: {
    d0: { set: 'iskele', bolum: 'Bölüm 4 · Eski Patronla Vapur', lines: [
      [N, 'Cumartesi, dokuz elli. Beşiktaş iskelesi. Eski patronunla randevun var ve on dakika erken geldin. Altı yıllık refleks: Hakan Bey’e hiç geç kalınmaz.'],
      [N, 'Martılar simitçinin tepesinde tur atıyor. Vapur iskeleye yanaşıyor, halatlar atılıyor, bir görevli “Kadıköy! Kadıköy!” diye bağırıyor. Cumartesi sabahı İstanbul hep biraz tatil kokar.'],
      [N, 'Hakan Bey perşembe gece yarısı aramıştı. “Aramızda” demişti. “İş dışında.” Bir de: “Avukatlarla uğraşma.” Avukattan nasıl haberi olduğunu iki gündür düşünüyorsun.'],
      [N, 'Deniz sabah kapıda “dikkat et” dedi. Sonra “kot giy, takım giyme, o adam takımını görünce güç alır” dedi. Deniz insanları kıyafetlerinden okur. İç mimarlar mekânı, nişanlılar insanı.', 'deniz_bilir'],
      [N, 'Deniz’e “bir arkadaşla kahve” dedin. Deniz “hangi arkadaş?” diye sormadı. Perşembeden beri bir şey sormuyor. Sormaması, sormasından daha gürültülü.', '!deniz_bilir'],
      [N, 'Simitçi tablasını düzeltiyor. Bir turist grubu fotoğraf çekiyor. Bir adam iskele korkuluğuna yaslanmış, oltasını Boğaz’a sallamış. Oltanın ucunda ne var bilinmez. Senin elinde de bir olta var gibi.'],
      [N, 'Telefonun elinde. Ses kaydedici uygulaması ekranda. Kırmızı bir yuvarlak. Bas, başlasın. Kimse bilmez. Ya da herkes bilir, sonradan.'],
      [N, 'Nermin Hanım’a cuma noterde vekâlet verirken ne demişti? “Biri seninle buluşmak isterse bana haber ver. Kimseyle yalnız konuşma.” Şimdi yalnızsın. Martılar sayılmazsa.', 'nermin_her_sey'],
      [N, 'Nermin Hanım’a cuma noterde vekâlet verdin. O sana sadece bir şey söyledi: “Bir şey imzalama.” Kayıt hakkında bir şey söylemedi. Sen de sormadın.', 'nermin_az'],
      [N, 'Gizli ses kaydı. Bir yerde okumuştun: bazen delil olur, bazen olmaz. Bazen de kaydı yapanın başını yakar. Ama hiçbir zaman unutulmaz.'],
      [N, 'İskelenin kalabalığında bir yüz arıyorsun. Gümüş saç, lacivert takım. Yok. Saat dokuz elli dört. Kırmızı yuvarlak ekranda bekliyor.']],
      ipucu: 'Bir kayıt, söylenen şeyi değiştirmez. Ama söylenen şeyin kime ait olduğunu bir gün hatırlatır.',
      choices: [
        { t: 'Kırmızıya bas. Telefonu göğüs cebine koy.', to: 'd1', set: 'kayit_ac' },
        { t: 'Kaydetme. Hakan Bey’in seviyesine inme.', to: 'd1', set: 'kayit_yok' },
        { t: 'Önce Nermin Hanım’a yaz: “Hakan’la buluşuyorum. Kaydedeyim mi?”', to: 'd1', set: 'nermin_haber' }] },

    d1: { set: 'iskele', on: ['hakan'], lines: [
      [N, 'Kırmızıya basıyorsun. 00:01. 00:02. Telefonu göğüs cebine koyuyorsun, ekran içe dönük. Kalbin telefonun hemen arkasında atıyor. Kayıtta en çok o duyulacak.', 'kayit_ac'],
      [N, 'Kaydetmiyorsun. Telefonu montunun cebine koyuyorsun. Ellerin boş. İçin rahat mı? Bilmiyorsun. Ama ellerin boş.', 'kayit_yok'],
      [N, 'Nermin Hanım cumartesi sabahı bile üç dakikada cevap yazıyor: “Kaydet. Mahkeme kabul eder mi tartışılır. Ama masada işe yarar. Ve hiçbir şey imzalama. Hiçbir şey. Peçeteye bile.”', 'nermin_haber'],
      [N, 'Kırmızıya basıyorsun. Nermin Hanım’ın izniyle. Bu biraz daha iyi hissettiriyor. Biraz.', 'nermin_haber'],
      [N, 'Kalabalığın içinden biri sana el sallıyor. Kot pantolon. Lacivert mont. Spor ayakkabı. Elinde iki simit ve iki kâğıt bardak çay. Hakan Bey. Hafta sonu Hakan Bey.'],
      [N, 'Altı yıldır onu hiç kot pantolonla görmedin. Bir anda yaşlı görünüyor. Ya da gerçek yaşında. Takım elbise insanı on yaş genç gösterir, kot pantolon gerçeği söyler.'],
      ['hakan', '{ad}! Geldin. Al, simit. Susamlı. Sen susamlıyı seversin, hatırlıyorum. Çay da şekersiz.'],
      [N, 'Susamlıyı sevdiğini hatırlıyor. Altı yıl önce işe başladığın ilk hafta bir toplantıda söylemiştin. O zaman not almış. Satışçı hafızası. İnsanları değil, kaldıraçlarını hatırlar.'],
      ['hakan', 'Bu arada şu avukat meselesi... Kızma. Bilmiyordum. Tahmin ettim. Herkes ilk hafta avukata gider. Ben de giderdim. Seni tanıyorum.'],
      [N, 'Tahmin etmiş. Kimse söylememiş. İki gün boyunca kim sızdırdı diye uyuyamadın. Eda’dan şüphelendin, Yusuf’tan şüphelendin, Cevdet Bey’in saksılarından bile şüphelendin. Hakan Bey sadece blöf yapmış.'],
      ['hakan', 'Paylaşımını da gördüm bu arada. İlan meselesi. Komikti. Ben güldüm. Ama hukuk gülmedi. Hukuk departmanı hiçbir şeye gülmez, biliyorsun.', 'ilan_alinti'],
      [N, 'Hakan Bey bir simiti ikiye bölüp yarısını martılara atıyor. Martılar havada kapışıyor. Hakan Bey gülüyor. Kendi attığı şeyin kapışılmasını izlemeyi seviyor.'],
      ['hakan', 'Hadi binelim. Kadıköy’e geçiyorum zaten, Moda’da oturuyorum, biliyorsun. Vapur yirmi dakika. Yirmi dakikada her şeyi konuşuruz.']],
      ipucu: 'Hakan Bey bir satışçı. İlk dakikada ona ne gösterirsen, yirmi dakika boyunca onu kullanır.',
      choices: [
        { t: '“Ne istiyorsunuz Hakan Bey? Direkt söyleyin.”', to: 'd1b', set: 'hakan_direkt' },
        { t: 'Simidi al. Gülümse. “Moda’ya mı taşındınız? Güzel.”', to: 'd1b', set: 'hakan_samimi' },
        { t: 'Bir şey deme. Çayını al, vapura yürü.', to: 'd1b', set: 'hakan_sessiz' }] },

    d1b: { set: 'vapur', on: ['hakan'], lines: [
      [N, 'Vapura biniyorsunuz. Hakan Bey turnikede İstanbulkart’ını basıyor. Bip. Bir direktör de herkes gibi bip sesiyle geçiyor. Bu sabah bunu görmek tuhaf bir teselli.'],
      [N, 'Alt salon. Kalorifer kokusu, ıslak paltolar, bir köşede uyuyan bir öğrenci, kulağında kulaklık. Çaycı tepsisiyle geçiyor, “çaylaaar” diyor, bir notayı uzatarak.'],
      [N, 'Hakan Bey iki çay daha alıyor. Elindeki kâğıt bardakları sana veriyor, “bunlar soğudu” diyor. Hakan Bey hiçbir şeyi soğuk içmez. Eski şeyleri sana verir.'],
      [N, 'Telefonu çalıyor. Ekrana bakıyor, yüzünü buruşturuyor, açıyor. Hoparlör kapalı ama ses yüksek. Vapurun içinde herkes duyuyor. Sen de duyuyorsun. Sarp.'],
      ['hakan', 'Sarp, cumartesi. Cumartesi Sarp. Ne demek açılmıyor? Altı yıllık dosya nasıl açılmaz? IT’ye söyle, şifreyi kırsınlar. Kıramıyorlarsa yenisini yazsınlar. Pazartesi masamda olacak.', 'makro_sifre'],
      [N, 'Makro. Pazartesi.xlsm. Hâlâ açılmıyor. Kimse Pamuk’u bilmiyor. Hakan Bey’in yüzünde bir damar atıyor. Sana bakmıyor. Bakarsa şifreyi senden isteyecek. İstemek zor geliyor.', 'makro_sifre'],
      ['hakan', 'Sarp, o sayfa gizli kalsın dedim, gizli kalsın. Biri bakarsa baksın, gizli sayfaya kim bakar? Tamam. Pazartesi konuşuruz. Cumartesi Sarp.', 'iptal_sayfa_sil'],
      [N, 'O sayfa. İptaller. Sarp’a gizlemeyi sen öğretmiştin. Sayfa hâlâ orada, gizli, her raporun içinde. Hakan Bey bunu senin önünde, farkında olmadan, telefonda söyledi.', 'iptal_sayfa_sil'],
      ['hakan', 'Sarp, silmeyeceğim ne demek? Sana silmeni söylemedim, düzenlemeni söyledim. Düzenle. Kim sana ne dedi? Bir şey mi dediler sana? Pazartesi konuşuruz.', 'sarp_uyar'],
      [N, 'Sarp silmemiş. Senin bir cümlen yüzünden. Hakan Bey’in sesi bir an çatallaşıyor. Sonra telefonu kapatıp cebine koyuyor ve sana gülümsüyor. Gülümseme geç geliyor yine.', 'sarp_uyar'],
      ['hakan', 'Sarp. Evet. Pazartesi. Rapor. Tamam. Cumartesi Sarp, cumartesi.', 'sarp_ret'],
      [N, 'Hakan Bey kapatıyor. “Gençler” diyor, sana. “Cumartesiyi bilmiyorlar.” Altı yıl boyunca cumartesi sabahları sana mail atan adam bu.', 'sarp_ret'],
      [N, 'Yandaki sırada bir anne, kucağında bir bebekle. Bebek Hakan Bey’e bakıyor ve gülüyor. Hakan Bey de bebeğe gülüyor. Gerçek bir gülüş bu. Bir saniye. Sonra sana dönüyor ve gülüş takım elbisesini giyiyor.'],
      ['hakan', 'Kızım da böyleydi. Şimdi on yedi. Bana sadece para lazım olunca gülüyor. Öyle işte. Hayat bir satış hunisi. Bebekken bedava, sonra her şeyin fiyatı var.'],
      [N, 'Hayat bir satış hunisi. Hakan Bey bunu bir sunumda da söylemişti, iki yıl önce. Slaytı sen hazırlamıştın. Huni görseli, renk geçişli. Hakan Bey şimdi o slaydı kendi hayatına uyguluyor.'],
      [N, 'Vapurun düdüğü uzun uzun çalıyor. Kalkıyoruz demek. Sen ve eski patronun, bir cumartesi sabahı, Boğaz’ın ortasına doğru.']],
      next: 'd2' },

    d2: { set: 'vapur', on: ['hakan'], lines: [
      ['hakan', 'Direkt. Bak, bunu severim. Altı yıl bunu sevdim sende. Direkt söyleyeceğim. Ama önce oturalım. Ayakta direkt konuşulmaz.', 'hakan_direkt'],
      [N, 'Hakan Bey gülümsüyor, Moda’yı anlatıyor. Sahil, köpek parkı, kızının okulu. Sen dinliyorsun. Bir satışçı sana hayatını anlatıyorsa, faturası sonra gelir.', 'hakan_samimi'],
      ['hakan', 'Kızım lise son. Üniversite. Yurt dışı istiyor. Hollanda. Biliyor musun Hollanda’da üniversite ne kadar? Neyse. Herkesin bir yükü var.', 'hakan_samimi'],
      [N, 'Hiçbir şey demiyorsun. Hakan Bey yanında yürüyor, sessizlikten rahatsız. Sessizlik satışçının en büyük düşmanı. Hakan Bey hemen konuşmaya başlıyor, boşluğu dolduruyor.', 'hakan_sessiz'],
      [N, 'Vapurun içi. Ahşap sıralar, eski motor kokusu, bir çaycı tepsisiyle dolaşıyor. Cam kenarında oturuyorsunuz. Hakan Bey cama, sen ona dönük.'],
      [N, 'Vapur iskeleden ayrılıyor. Motor homurdanıyor, bütün sıralar titriyor. Göğüs cebindeki telefon da titriyor mu? Yok. Sadece sen titriyorsun.', 'kayit_ac'],
      [N, 'Sarayburnu’nun silueti sisin içinden çıkıyor. Bir martı vapurla yarış yapıyor. Martı kazanıyor. Her zaman kazanır.'],
      [N, 'Bir çocuk martılara simit atıyor, annesi “atma” diyor, çocuk atıyor. Hakan Bey çocuğa bakıp gülümsüyor. Sonra sana. Gülümsemenin hangisi gerçek, bilemiyorsun artık.'],
      [N, 'Vapurun camında ikinizin yansıması. Eski patron, eski çalışan. Biri kotlu, biri değil. Bu sabah takım elbise giymediğine seviniyorsun. En azından kostümler eşit.', 'rahat_giy'],
      [N, 'Vapurun camında ikinizin yansıması. Eski patron kotlu, sen takım elbiseli. Alışkanlık. Cumartesi sabahı bile takım elbiseyle çıktın. Hakan Bey bunu fark ediyor, kaşını kaldırıyor. Bir puan ona.', 'takim_giy'],
      ['hakan', 'Bak {ad}. Seni seviyorum. Gerçekten. Bu karar benim kararım değildi, ama arkasında duruyorum. Çünkü lider böyle yapar.'],
      ['hakan', 'Şimdi bir şey öneriyorum. Burcu’yla konuştum. Üç maaş. Dört değil, üç, ama üç. Artı benden çok güçlü bir referans. Fırat Ödeme’nin genel müdürü benim eski arkadaşım. Bir telefon açarım.'],
      [N, 'Fırat. Ece’nin mesajı iki gün önceydi. Hakan Bey Fırat’ı nereden biliyor? Sen kimseye söylemedin. Bu şehirde herkes her şeyi biliyor ve hiç kimse bir şey söylemiyor.'],
      ['hakan', 'Ne, şaşırdın mı? Sektör küçük. Ece kimlerle görüşüyor, ben duyarım. Bunu kötü anlama. Senin için iyi bir şey bu.'],
      [N, 'Hakan Bey çayını yudumluyor. Sonra bardağını sıranın kenarına koyuyor, sana doğru eğiliyor. Sesini alçaltıyor. Radyo spikeri sesi gece yayınına geçiyor.'],
      ['hakan', 'Karşılığında tek bir şey istiyorum. Anlaşmayı imzala. Ve şu eylül meselesini, şu iptal hikâyesini, unut. O bir yanlış anlamaydı. Çeyrek sonu işi böyle. Sen operasyondaydın, satışı bilmezsin.'],
      [N, 'Operasyondaydın, satışı bilmezsin. Altı yıl satışın bütün rakamlarını sen döktün. Hakan Bey’in her sunumundaki her grafiği sen çizdin. Satışı bilmezsin.']],
      ipucu: 'Bir teklif genelde neyi istemediğini söyler. Hakan Bey’in neyi istemediğini duymak için doğru soruyu sorman lazım.',
      choices: [
        { t: '“O sözleşmeler primler için mi girildi, Hakan Bey?”', to: 'd3', set: 'dogrudan_sor' },
        { t: '“Referansı yazılı isterim. İmzalı. Bugün.”', to: 'd3', set: 'referans_yazili' },
        { t: 'Bir şey sorma. Bırak o konuşsun.', to: 'd3', set: 'dinle' }] },

    d3: { set: 'vapur', on: ['hakan'], lines: [
      [N, 'Hakan Bey bir saniye donuyor. Pazartesiki gibi. Ama bu sefer gülümseme gelmiyor. Vapurun motoru bir an susuyor gibi geliyor, aslında susmuyor.', 'dogrudan_sor'],
      ['hakan', 'Primler mi? Ya {ad}. Herkes primle çalışır. Sen de primle çalıştın. Senin primin de o rakamlardan geldi, biliyor musun? Az da olsa.', 'dogrudan_sor'],
      [N, 'Senin primin. Yılda bir, küçük, “ekip başarısı” diye. Hakan Bey sana bunu hatırlatıyor. Sen de kirlisin, diyor aslında. Hepimiz kirliyiz.', 'dogrudan_sor'],
      ['hakan', 'Yazılı? Bugün mü? Cumartesi? Ha ha. Bak sen. Avukatın iyi bir avukat galiba. Olur. İmzaladığın gün yazılı referansın masanda.', 'referans_yazili'],
      [N, 'İmzaladığın gün. Her şeyin bir karşılığı var. Referans bir ödül değil. Bir rehine.', 'referans_yazili'],
      [N, 'Hiçbir şey sormuyorsun. Hakan Bey konuşmaya devam ediyor. Kızını anlatıyor, Hollanda’yı, arabanın taksitlerini. Sonra bir anda kendini yakalıyor. Fazla konuştuğunu fark ediyor.', 'dinle'],
      ['hakan', 'Neyse. Araba. Ekimde aldım. Herkes bir şey alır ekimde. Prim ayı. Neyse.', 'dinle'],
      [N, 'Prim ayı. Kendi ağzıyla. Ekimde. Çeyrek primi. Beyaz araba.', 'dinle'],
      [N, 'Vapur Haydarpaşa’nın önünden geçiyor. Hakan Bey camdan dışarı bakıyor, sonra sana dönüyor. Gülümseme gitmiş. Yüzünde başka bir şey var. Daha soğuk. Daha gerçek.'],
      ['hakan', 'Bak, sana bir şey söyleyeyim, açık açık. Bu iptal hikâyesini büyütmezsen referansın benden. Büyütürsen ben de büyütürüm.'],
      [N, 'Büyütürsen ben de büyütürüm. Ne büyütecek? Hakan Bey çay bardağını parmaklarıyla çeviriyor.'],
      ['hakan', 'IT bana bir şey gösterdi. Pazartesi öğlen. Kişisel mail adresine giden bir dosya. Şirket verisi. Bu ne demek biliyor musun? Sadakat yükümlülüğünün ihlali. Haklı fesih. Kod yirmi dokuz.', 'dosya_mail'],
      ['hakan', 'Kod yirmi dokuz olursa ne tazminat kalır, ne işsizlik maaşı, ne referans. Ben bunu istemem. Ama Burcu ister. Hukuk ister. Ben aradayım. Anlıyor musun? Aradayım.', 'dosya_mail'],
      [N, 'Yirmi dokuz. Ahlak ve iyi niyet kurallarına aykırılık. Hırsızlık koduna en yakın kod. Midende bir şey düğümleniyor. O mail. O tek tık. Sunucu söylemişti.', 'dosya_mail'],
      ['hakan', 'Ben de büyütürüm derken... Sektör küçük. Fırat’ın genel müdürü benim arkadaşım dedim. Arkadaşlar birbirine bir şey sorar. Ben de dürüst cevap veririm. Dürüstlük önemli, değil mi?', '!dosya_mail'],
      [N, 'Dürüstlük. Hakan Bey bu kelimeyi bir silah gibi tutuyor. Namlusu sende değil, Fırat’ın telefonunda.', '!dosya_mail'],
      [N, 'Kadıköy’ün kubbeleri, Haydarpaşa’nın kuleleri, rıhtımda bekleyen insanlar görünüyor. Yirmi dakika bitmek üzere. Hakan Bey yirmi dakikada her şeyi söyledi ve hiçbir şeyi imzalamadı.'],
      [N, 'Vapur Kadıköy’e yaklaşıyor. Görevli halatı hazırlıyor. Hakan Bey ayağa kalkıyor, montunun fermuarını çekiyor.'],
      [N, 'Vapurun içinde bir çocuk ağlıyor. Annesi susturmaya çalışıyor. Hakan Bey o tarafa bakmıyor bu sefer. Bebeklere bakma vakti geçti. Şimdi kapanış vakti.'],
      ['hakan', 'On altı Kasım. Teklif o güne kadar. Düşün. Benim için değil. Kendin için. Deniz için. Düğün için. Avize falan... Hepsi pahalı.'],
      [N, 'Avize. Deniz’in avizesini biliyor. Nereden? Sen anlatmadın. Deniz anlatmadı. Belki Burcu. Belki LinkedIn. Belki Hakan Bey herkesi Sarp’ın makroyu izlediği gibi izliyor.']],
      ipucu: 'Bir tehdide verilen cevap tehdidin kendisinden daha uzun yaşar. Ne dersen de, Hakan Bey onu bir yere not edecek.',
      choices: [
        { t: '“Düşüneceğim.” Başka bir şey deme.', to: 'd3r', set: 'hakan_dusun' },
        { t: '“Hayır Hakan Bey. İmzalamayacağım.”', to: 'd3r', set: 'hakan_ret' },
        { t: '“Dört maaş, yazılı referans, kod dört kalacak. Yazılı.”', to: 'd3r', set: 'hakan_pazar' }] },

    d3r: { set: 'iskele', route: [['kayit_ac', 'd4k'], ['nermin_haber', 'd4k'], ['', 'd4']] },

    d4k: { set: 'iskele', delil: 'kayit', lines: [
      [N, 'Hakan Bey iskelede kalabalığa karışıp Moda’ya doğru yürüyor. Arkasından bakıyorsun. Kot pantolonuyla bir emekli öğretmen gibi. Kimse onun bir direktör olduğunu bilmiyor.'],
      [N, 'Göğüs cebinden telefonu çıkarıyorsun. Ekranda kırmızı yuvarlak hâlâ dönüyor. 24:17. Durduruyorsun. Kaydet. Adı: “Vapur.”'],
      [N, 'Kulaklığını takıp sonunu dinliyorsun. Motor sesi, martı, çaycının “çaylar” diye bağırması. Ve sonra, net, gece yayını sesiyle: “Bu iptal hikâyesini büyütmezsen referansın benden. Büyütürsen ben de büyütürüm.”'],
      [N, 'Dosyayı iki yere yedekliyorsun. Buluta. Bir de kendine mail atıyorsun, kişisel adresine. Bu sefer kimsenin sunucusu kaydetmiyor. Bu sefer dosya senin.'],
      [N, 'Nermin Hanım’a kısa bir mesaj: “Kaydettim.” Cevap üç dakika sonra: “Bana getir. Pazartesi. Bir de kimseye dinletme. Nişanlına bile.” Nişanlına bile. Avukatlar sırları kıskanır.', 'nermin_haber']],
      next: 'd4' },

    d4: { set: 'iskele', on: ['hakan?hakan_ret'], lines: [
      [N, '“Düşüneceğim” diyorsun. Hakan Bey gülümsüyor, omzuna vuruyor. “Aferin” diyor. Herkes bu hafta sana aferin diyor. Hiçbiri aynı anlamda değil.', 'hakan_dusun'],
      [N, 'Hakan Bey sana bakıyor. Uzun. Gülümseme gelmiyor. “Peki” diyor. “Sen bilirsin.” Sonra iskeleden iniyor, arkasına bakmadan. Kot pantolonu bile kızgın.', 'hakan_ret'],
      [N, 'Hakan Bey kahkahayı basıyor. İskeledeki birkaç kişi dönüp bakıyor. “Kod dört kalır” diyor. “Dört maaş, bakarız. Yazılı... yazılıyı Burcu bilir.” Kahkahası, Kadıköy iskelesinin martılarına karışıyor.', 'hakan_pazar'],
      [N, 'Kadıköy iskelesi. Cumartesi öğlen. Kalabalık. Balıkçılar, simitçiler, kitapçı tezgâhları, sokak müzisyeni bir bağlamayla bir şey çalıyor. Herkesin bir yere gidecek vakti var.'],
      [N, 'Bankın birine oturuyorsun. Ellerin hâlâ titriyor. Hakan Bey yirmi dakikada üç şey söyledi. Üç maaş. Fırat. Ve büyütürsen ben de büyütürüm.'],
      [N, 'Telefonunda üç kişi var. Nermin Hanım, her şeyi bir dosyaya çevirir. Eda, her şeyi bir hikâyeye çevirir. Deniz, eve beş dakika, her şeyi bir sarılmaya çevirir.'],
      [N, 'Martı bir tanesi bankın ucuna konuyor. Elindeki simidin kalanına bakıyor. Susamlı. Hakan Bey’in simidi. Martıya veriyorsun. Martı alıp gidiyor. En azından biri bu simitten memnun.']],
      ipucu: 'Bu öğleden sonra kimin sesini duyarsan, akşamki kararını o ses şekillendirecek.',
      choices: [
        { t: 'Nermin Hanım’ı ara. Hepsini anlat.', to: 'd4b', set: 'nermin_ara' },
        { t: 'Eda’yı ara. “Hakan’la vapurdaydım.”', to: 'd4b', set: 'eda_ara', guven: { eda: +1 } },
        { t: 'Kimseyi arama. Eve yürü. Deniz’e.', to: 'd4b', set: 'eve_kos', guven: { deniz: +1 } }] },

    d4b: { set: 'iskele', lines: [
      ['nermin', 'Üç maaş, Fırat ve tehdit. Güzel. Yani kötü ama güzel. Panik yapma. Yirmi dokuz kodu öyle kolay konmaz. İspat ister. Pazartesi bana gel. Bir de o hafta sonu hiçbir şey imzalama.', 'nermin_ara'],
      ['nermin', 'Bir de... şu mail meselesi. Kişisel adresine gönderdiğin. Konuşacağız. Ama sakın silme. Silersen daha kötü. Silmek, saklamaktan beter.', 'dosya_mail'],
      ['eda', 'Ne? Vapurda mı? Kot pantolonla mı? Hakan’ı kotla düşünemiyorum. Dur dur, Fırat’ı nereden biliyor? Ece mi? Ece benim kuzenimin arkadaşı. Yok, Ece değil. Ece iyi kız.', 'eda_ara'],
      ['eda', 'Bak bir şey söyleyeyim. Pazartesi Hakan Burcu’yla yine kapandı. Bu sefer hukuktan biri de vardı. Bir avukat. Takım elbise, siyah çanta. Bir şey hazırlıyorlar.', 'eda_ara'],
      [N, 'Kimseyi aramıyorsun. Moda’dan Hasanpaşa’ya yürüyorsun. Yirmi beş dakika. Bahariye, Kuşdili, Hasanpaşa yokuşu. Yürürken Hakan Bey’in sesi kafanda dönüp duruyor, bir vapur pervanesi gibi.', 'eve_kos'],
      [N, 'Nermin Hanım’ın arkasında bir televizyon sesi var. Cumartesi öğlen yemek programı. Avukatlar da cumartesi yemek programı izler. Bu bilgi seni bir şekilde rahatlatıyor.', 'nermin_ara'],
      ['nermin', 'Sana bir şey söyleyeceğim. Bu adamlar korktukları zaman nazik olur. Simit almış, çay almış. Korkuyor. Kim korkuyorsa, masada o kaybeder. Sen korkma. Ben senin yerine korkarım, o da ücrete dahil.', 'nermin_ara'],
      [N, 'Eda dinliyor ama bir yandan bir şey yiyor. Çatal sesi. Eda cumartesi öğlen menemen yapar, tavadan yer. Bunu altı yıldır biliyorsun. Bu bilgi de bir dostluk belgesi.', 'eda_ara'],
      ['eda', 'Bak, ben pazartesi bir şey deneyeceğim. Bordroda Q3 prim dökümü var. Ben görmüştüm ya. Bir daha bakacağım. Belki bir yerde dosya kalmıştır. Ama söz vermiyorum. Benim de kiram var.', 'eda_ara'],
      [N, 'Eda “kiram var” cümlesini bu hafta üçüncü kez söylüyor. İstanbul’da herkesin vicdanı bir kira sözleşmesine bağlı.', 'eda_ara'],
      [N, 'Moda Caddesi’nden geçerken bir vitrin görüyorsun. Avize satan bir dükkân. Vitrinde Deniz’in salonundakine benzeyen bir avize. Etiket: “Kristal, el yapımı.” Fiyat yok. Fiyat yazmayan her şey pahalıdır.', 'eve_kos'],
      [N, 'Kuşdili’nde bir çiçekçi. Bir demet papatya alıyorsun. Yirmi lira. Deniz papatya sevmez aslında. Ama papatya yirmi lira ve bugün yirmi liralık bir jest yapabilirsin.', 'eve_kos'],
      [N, 'Telefon kapanınca bir süre iskeleye bakıyorsun. Bir vapur geliyor, bir vapur gidiyor. Herkes bir yerden bir yere taşınıyor. Kimse burada kalmıyor. Sen de kalkıyorsun.'],
      [N, 'Hasanpaşa yokuşu. Bir manav, bir eczane, bir de berber. Berber kapıda sigara içiyor. Sana “Abi, abla, saç?” diyor. Sonra kendi kendine gülüyor. Bu şehir herkesi aynı anda iki türlü çağırmayı öğrendi.']],
      next: 'd5' },

    d5: { set: 'apartman', on: ['cevdet'], lines: [
      [N, 'Apartmanın kapısı. Merdiven. Saksılar. Ve Cevdet Bey. Bu adam merdivende yaşıyor olabilir. Elinde sulama kabı yok bu sefer. Elinde bir kâğıt var.'],
      ['cevdet', 'Seni bekliyordum. Gel, iki dakika. Murat’la konuştum dün akşam. Düğün nisanda. Evi hazırlayacaklar.'],
      [N, 'Kâğıt bir hesap. Cevdet Bey el yazısıyla yazmış, fizik öğretmeni el yazısı, her rakam ayrı bir kutuda. Ocak zammı. Nisan. Çıkış ihtimali.'],
      ['cevdet', 'İşini kaybettin, biliyorum. Söyledin, sağ ol. Ben de dürüst olayım. Murat isterse evi vermem lazım. Ama Murat da daha karar vermedi. Kızın ailesi Ataşehir’de istiyor.', 'cevdet_bilir'],
      ['cevdet', 'Şubat demiştin. Düşündüm. Şubata kadar eski kira. Ama şubattan sonra yeni oran, artı ne yaparsın, bilmiyorum. Murat’ın işi var.', 'cevdet_erteleme'],
      ['cevdet', 'Bir de... Bu sabah sen çıktıktan sonra bankadan biri aradı ev telefonuna. Seni sordu. Kart borcu mu ne. Ben bir şey demedim tabii. Ama numarayı not ettim.', 'asgari'],
      [N, 'Banka ev telefonunu arıyor. Ev telefonu Cevdet Bey’in adına. Banka Cevdet Bey’le konuşuyor. Senin kart borcun ev sahibinin kulağında. Dünya bundan daha küçük olamaz.', 'asgari'],
      [N, 'Cevdet Bey kâğıdı katlayıp açıyor. Bir öğretmen sınav kâğıdını öğrenciye uzatmadan önce böyle yapar. Not belli ama yine de bir an tutar.'],
      ['cevdet', 'Bak, ben kırk yıl öğretmenlik yaptım. Maaşım hiç yetmedi. Bu daireyi öğretmen maaşıyla, kırk yıl biriktirip aldım. Kirası benim emekli maaşım gibi. Anlıyor musun?'],
      [N, 'Anlıyorsun. Cevdet Bey kötü biri değil. Bu şehirde kimse tam kötü değil. Herkes bir başkasının kirasını ödüyor, bir başkasının avizesini, bir başkasının Hollanda’sını.'],
      [N, 'İkinci katın kapısı aralanıyor. Bir göz. Sonra kapanıyor. İkinci kat her şeyi duydu. Yarın bütün apartman duyacak. Apartmanlar bu şehrin en hızlı WhatsApp grubu.'],
      ['cevdet', 'Ocak zammı belli. Ben fazla istemem dedim, istemiyorum da. Ama Murat’ın düğünü var. Herkesin bir düğünü var bu sene.'],
      [N, 'Herkesin bir düğünü var. Hakan Bey de avize demişti. Cevdet Bey düğün diyor. Deniz salon diyor. Bu şehirde düğünler insanların kira sözleşmelerinden daha önemli.'],
      [N, 'Cevdet Bey kâğıdı uzatıyor. Kalemi de. Fizik öğretmeni kalemi, kurşun kalem, ucu sivri. İmza değil istediği. Bir söz.']],
      ipucu: 'Ev sahibine verilen söz, nisanda nerede olacağını belirler. Ama söz vermemek de bir söz.',
      choices: [
        { t: '“Ocak zammını kabul ediyorum. Ödeyeceğim.”', to: 'd6r', set: 'kira_kabul' },
        { t: '“Murat’ın düğününe kadar kalalım. Nisanda çıkarız.”', to: 'd6r', set: 'kira_cikis' },
        { t: '“Kıdemim yatınca üç ayı peşin vereyim, zamsız. Olur mu?”', to: 'd6r', set: 'kira_erte' }] },

    d6r: { set: 'ev', route: [['deniz_bilir', 'd6b'], ['', 'd6y']] },

    d6y: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Kapıyı açıyorsun. Deniz salonda. Ayakta. Elinde telefonu. Yüzü bembeyaz. Bir şey öğrenmiş. Senin yüzüne bakarken bir şeyi doğruluyor.'],
      ['deniz', 'Bugün Netra’yı aradım. Santrali. Sürpriz yapacaktım. Ofisine çiçek gönderecektim, perşembe için özür. Adresi doğrulamak için aradım.'],
      [N, 'Çiçek. Özür. Deniz perşembe lobideki o koli yüzünden sana küsmüş, bugün barışmak istemiş. Barışmak için bir telefon açmış. Ve telefon her şeyi söylemiş.'],
      ['deniz', 'Kız dedi ki: “{ad} artık bizimle çalışmıyor efendim. Pazartesi itibarıyla.” Pazartesi. On iki gün önce değil, beş gün önce değil. Pazartesi. Mercimek pazartesi.'],
      [N, 'Deniz telefonu kanepeye atıyor. Telefon sekip yere düşüyor. Ekranı çatlamıyor. Deniz’in yüzü çatlıyor.'],
      ['deniz', 'Beş gün. Beş gün her sabah takım elbiseyle çıktın. Beş gün her akşam “iyiydi” dedin. Masa değiştirdik, dedin. Sarp karıştırdı, dedin. Ben de inandım. Ben aptal mıyım?'],
      [N, 'Deniz’in sesi kırılıyor ama ağlamıyor. Bir iç mimar bir yapının çöktüğünü ilk kez kendi evinde görüyor. Taşıyıcı duvar sanıyordu seni.'],
      ['deniz', 'Annemler pazar yemeğe gelecekti. Annem sana börek yapacaktı. Ben ne diyecektim? Benim nişanlım beş gündür kafede oturuyor ve bana bir şey söylemiyor mu?'],
      [N, 'Takım elbise. Kafe. Yusuf’un defteri. Nevzat Bey. “Evdekine bu hafta söyle.” Bu hafta bitti. Söylemedin. Telefon söyledi.'],
      [N, 'Deniz ağlamıyor. Kollarını kavuşturmuş, pencereye bakıyor. Pencerenin kenarında Bütçe. Kaktüs her şeyi biliyordu. Kaktüs pazartesiden beri burada.']],
      ipucu: 'Artık bilmiyor değil. Artık nasıl öğrendiği değil, senden ne duyacağı önemli.',
      choices: [
        { t: '“Haklısın. Korktum. Hepsini anlatacağım. Bu sefer hepsini.”', to: 'd6b', set: ['deniz_bilir', 'itiraf4'], guven: { deniz: +1 } },
        { t: '“Seni korumak istedim. Avize, düğün, annen... Bozmak istemedim.”', to: 'd6b', set: ['deniz_bilir', 'koruma_bahane'], guven: { deniz: -1 } }] },

    d6b: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Anlatıyorsun. Bu sefer hepsini. Deniz bir kere bile sözünü kesmiyor. Sadece Nevzat Bey kısmında dönüp sana bakıyor. “Dört ay mı?” diyor. “Dört ay.” Sonra bir daha pencereye dönüyor.', 'itiraf4'],
      [N, 'Anlatıyorsun. Deniz dinliyor ama “seni korumak istedim” cümlesi aranızda duruyor. Deniz bir yerde, sessizce, “ben korunacak bir şey değilim” diyor. Sonra bir daha söylemiyor.', 'koruma_bahane'],
      [N, 'Deniz kapıda seni karşılıyor. “Nasıldı?” diyor. “Kot pantolon muydu?” Gülüyorsun. Deniz Hakan Bey’in hafta sonu hâlini merak ediyormuş. Dünden beri.', 'itiraf3'],
      [N, 'Deniz kapıda seni karşılıyor. Pazartesiden beri her şeyi biliyor ve bu sabah sen çıkarken “dikkat et” demişti. Şimdi yüzüne bakıp dikkat edip etmediğini okumaya çalışıyor.', 'kafe_fikir'],
      [N, 'Deniz kapıda seni karşılıyor. Pazartesi akşamı mercimeğin başında öğrenmişti, o günden beri her sabah sana sarılarak uğurluyor. Bu sabah da sarılmıştı. Şimdi bir daha sarılıyor.', 'deniz_bas'],
      [N, 'Mutfakta oturuyorsunuz. Masa. İki bardak çay. Deniz’in laptopu açık, “Düğün Bütçesi v5.” Bir sürüm daha. Her kötü haberde bir sürüm.'],
      ['deniz', 'Hakan’la ne konuştunuz? Hepsini söyle. Ama gerçekten hepsini. Bu evde artık yarım cümle yok.'],
      [N, 'Hakan Bey. Üç maaş. Fırat. Kod yirmi dokuz. Avize. Avizeyi bilmesi. Ve en son o cümle: büyütürsen ben de büyütürüm.'],
      [N, 'Deniz’in bütçe tablosu bir yandan, Hakan Bey’in sesi öbür yandan. Deniz bunları duyarsa ne yapar? Belki korkar. Belki öfkelenir. Belki “imzala” der. Belki “sakın” der.'],
      [N, 'Bir de şunu düşünüyorsun: ses kaydı. Nermin Hanım “kimseye dinletme” demişti. Ama Deniz kimse değil.', 'delil_kayit']],
      ipucu: 'Paylaşılan bir korku yarıya iner, derler. Ama bazen ikiye de katlanır.',
      choices: [
        { t: 'Anlat. Tehdit dahil. “Büyütürsen ben de büyütürüm” dedi.', to: 'd7', set: 'hakan_anlat', guven: { deniz: +1 } },
        { t: '“Teklifini tekrar etti, o kadar.” Tehdidi kendine sakla.', to: 'd7', set: 'hakan_gizle' }] },

    d7: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Anlatıyorsun. Deniz’in yüzü değişiyor. Önce kızarıyor, sonra beyazlıyor. Sonra çay bardağını öyle bir sıkıyor ki ince bel bardak çatlayacak sanıyorsun.', 'hakan_anlat'],
      ['deniz', 'Avizeyi mi biliyor? Avizeyi? Benim avizemi? O adam benim avizemi ağzına alıp seni mi tehdit etti?', 'hakan_anlat'],
      [N, 'Deniz için en büyük hakaret bu: avizesinin bir pazarlık kozu olması. Deniz şimdi kızgın. Sana değil. Hakan Bey’e. Bu hafta ilk defa ikiniz aynı taraftasınız.', 'hakan_anlat'],
      [N, '“O kadar” diyorsun. Deniz başını sallıyor. İnanıyor. Ya da inanmak istiyor. Bu akşam inanmak, sorgulamaktan daha az yorucu.', 'hakan_gizle'],
      [N, 'Ama gece, yatağa girdiğinde, Hakan Bey’in sesi kafanda. Deniz’in yanında yatıyorsun ve onun bilmediği bir cümleyi taşıyorsun. Yine.', 'hakan_gizle'],
      [N, 'Deniz bütçe tablosunu ekrana getiriyor. En üstte kırmızı bir satır: “Salon kaporası: 60.000. İade: yok. Ertelemede: %50 yanar.”'],
      [N, 'Kartın ödendi. Ama içindeki altmış bin hâlâ orada, bir avizenin altında, haziranın on dördünde. Birikim hesabı bir yamaydı ve yama artık bitti.', 'tam_ode'],
      [N, 'Kartın asgarisi ödendi. Kalan elli iki bin büyüyor. Faiz her gece birkaç yüz lira ekliyor. Kart borcu bir bebek gibi. Uyurken bile büyüyor.', 'asgari'],
      [N, 'Kart borcun altı taksit. Her ay on beş bin artı faiz. Altı ay boyunca bir avizeyi ödeyeceksin. Avize her ay bir kere daha yanacak.', 'taksit'],
      [N, 'Deniz ekranı sana çeviriyor. Altında küçük bir satır daha: “Annemlerin katkısı: 40.000.” Deniz’in annesi Gönül Hanım emekli öğretmen. Kırk bin, onun bir yıllık ikramiye birikimi.'],
      [N, 'O satıra bakıyorsun. Deniz de bakıyor. Kimse bir şey demiyor. Bazı rakamlar konuşulmaz, sadece okunur.'],
      [N, 'Bütçe pencerenin kenarından bakıyor. Kaktüsün adını altı yıl önce sen koydun, şaka olsun diye. Şimdi kaktüs bu evde konuşulan tek konunun adı.'],
      ['deniz', 'Üç seçenek var. Erteleriz, kaporanın yarısı yanar, düğün bir yıl sonra. Aynı tarih, ne olursa. Ya da salonu bırakırız, küçük bir şey yaparız. Bir bahçe. Bir balkon. Ne bileyim.'],
      [N, 'Deniz bunu söylerken sesi titremiyor. Ama elleri titriyor. Salonun fotoğrafı telefonunda hâlâ duvar kâğıdı. Avize, beyaz sandalyeler, pasta maketi.'],
      ['deniz', 'Ben ne istediğimi biliyorum. Ama ilk sen söyle. Bu sefer ilk sen. Sen ne istiyorsun?']],
      ipucu: 'Bir düğün tarihi, bir kariyerden daha kolay değişir. Ama bir sözden daha zor.',
      choices: [
        { t: '“Erteleyelim. Önce ayağa kalkayım. Sonra avize.”', to: 'd7b', set: 'dugun_ertele', guven: { deniz: -1 } },
        { t: '“Aynı tarih. On dört haziran. Ne olursa olsun.”', to: 'd7b', set: 'dugun_ayni', guven: { deniz: +1 } },
        { t: '“Salonu bırakalım. Küçük yapalım. Bizim gibi.”', to: 'd7b', set: 'dugun_kucuk' }] },

    d7b: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Saat sekiz. Haberler bitti. Telefon titriyor. Annen. Deniz ekrana bakıyor, sonra sana. “Aç” diyor, dudaklarıyla.'],
      ['anne', 'Nasılsın {evlat}? İş bulabildin mi? Baban her sabah gazetede ilanlara bakıyor, senin için. Bursa’da bir tekstil firması muhasebeci arıyormuş. Gülme, ciddiyim.', 'anne_bilir'],
      [N, 'Baban ilanlara bakıyor. Kırk yıl fabrikada çalışmış adam, her sabah gazetenin ilan sayfasını kalemle işaretliyor. Senin için. Bir yerde, bir muhasebeci ilanının yanında, kurşun kalemle bir yıldız.', 'anne_bilir'],
      ['anne', 'Bu çarşamba İstanbul’a geliyorum. Baban da gelecekti, dizi bırakmıyor. Tek başıma. Otobüsle. Bir kavanoz tarhana, bir de... bir şey getiriyorum. Görürsün.', 'anne_bilir'],
      ['anne', 'Nasılsın {evlat}? Teyzen geçen gün senin LinkedIn’ine bakmış. Yeşil bir şey varmış fotoğrafının etrafında. Ne o? Bayram süsü mü?', 'yesil_cerceve'],
      [N, 'Yeşil çerçeve teyzene kadar ulaşmış. Teyzenin LinkedIn’i var. Teyzen emekli bir ev hanımı. Ama LinkedIn’i var. Kim açtı, ne için? Bilinmiyor. Ama yeşili gördü.', 'yesil_cerceve'],
      ['anne', 'Bu çarşamba İstanbul’a geliyorum. Teyzenle. Onun göz kontrolü var Çapa’da. Sizde kalırız bir gece. Deniz kızıma söyle, zahmet etmesin, biz yer yatağında yatarız.', '!anne_bilir'],
      [N, 'Teyzen. Senin evinde. Bir gece. Teyzenin göz kontrolü var ama teyzenin gözü her şeyi görür. Yeşil çerçeveyi bile görür. Kontrolden önce senin dolabını kontrol eder.', '!anne_bilir'],
      ['anne', 'Bu arada değişiklik dediğin ne oldu? Yeni yer mi? Maaş arttı mı? Teyzene söyleyeyim mi?', 'anne_yarim'],
      [N, 'Deniz yanında oturuyor, annenin sesini duyuyor. Elini koluna koyuyor. Bir şey demiyor. Ama eli bir şey diyor: yalanlar bu evde azalıyor, bunu da azalt.'],
      ['anne', 'Neyse, uzatmayayım. Haberlerde Maslak’ta trafik var diyorlar. Cumartesi bile. O Maslak seni bitirecek, ben demiştim. Allah rahatlık versin. Deniz kızıma da selam.'],
      [N, 'Telefon kapanıyor. Annen çarşamba geliyor. Çarşamba Fırat’ın mülakatı da var mı? Henüz bilmiyorsun. Ama çarşamba günü evrenin seni sınadığı bir gün olacak gibi.']],
      next: 'd8' },

    d8: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz uzun uzun bakıyor. Sonra “peki” diyor. “Bir yıl.” Sonra kalkıp salon müdürünü aramak için telefonu alıyor. Yarın arayacak. Bu akşam sadece telefonu elinde tutuyor.', 'dugun_ertele'],
      [N, 'Deniz’in gözleri doluyor. Sonra gülüyor. Sonra boynuna sarılıyor. “Aynı tarih” diyor, kulağına. “Haziran on dört. Ne olursa olsun.” Avize, bir yerde, uzakta, ışıl ışıl yanıyor.', 'dugun_ayni'],
      [N, 'Deniz bir an susuyor. Sonra telefonunun duvar kâğıdını değiştiriyor. Salonun fotoğrafı gidiyor. Yerine boş bir balkonun fotoğrafı geliyor. Hasanpaşa’daki balkonunuz. “Bunu çizebilirim” diyor.', 'dugun_kucuk'],
      [N, 'Gece. Deniz uyuyor. Sen balkondasın. Kasım rüzgârı. Hasanpaşa’nın damlarında televizyon antenleri, bir tanesine bir martı konmuş. Vapurdaki martı mı? Değildir. Ama belki.'],
      [N, 'Karşı apartmanda biri balkonda çamaşır asıyor. Gece yarısı. Bu şehirde herkesin mesaisi bir başka saate kaymış. Kimse kendi saatinde yaşamıyor.'],
      [N, 'Telefonda ses kaydı klasörü. “Vapur.” Yirmi dört dakika on yedi saniye. Açmıyorsun. Biliyorsun içinde ne olduğunu. Bazen bir şeyin var olduğunu bilmek, onu dinlemekten daha ağır.', 'delil_kayit'],
      [N, 'Telefonda ses kaydı klasörü boş. Yirmi dakika konuştunuz ve elinde hiçbir şey yok. Sadece hafızan. Hafıza mahkemede tanık sayılır mı? Sayılır. Ama hafıza da yorulur.', '!delil_kayit'],
      [N, 'Telefonun titriyor. Mail. Burcu Tezel. “Hatırlatma: teklifimiz 16 Kasım’da sona erecektir.” Altında Hakan Bey’in de bilgi olarak eklendiğini görüyorsun. Hakan Bey artık her maile bakıyor.'],
      [N, 'Bir mail daha. Ece. Büyük harflerle ve bir sürü emojiyle: “FIRAT ÖDEME ÇARŞAMBA 10.00 GÖRÜŞME ONAYLANDI 🎉🎉 İK’dan Pınar Hanım ve operasyon direktörü sizi bekliyor!”'],
      [N, 'Çarşamba. Fırat. Pınar Hanım. Ve Hakan Bey’in arkadaşı genel müdür. Hakan Bey o telefonu açtı mı? Açacak mı? Çarşamba sabahı o odaya girdiğinde, odada senden önce kim olacak?'],
      [N, 'Son bir mesaj. WhatsApp. Kayıtlı olmayan bir numara. Fotoğrafı yok. Sadece bir cümle: “Vapurda iyi görünüyordun. Kot pantolon sana da yakışır. H.”'],
      [N, 'H. Hakan Bey artık kayıtsız bir numaradan yazıyor. Şirket telefonundan değil. İz bırakmamak için mi? Telefonu kapatıp balkon kapısını kilitliyorsun. Rüzgârdan. Sadece rüzgârdan.']],
      son: true,
      gelecek: 'Gelecek bölüm: Mülakatta Kırk Dakika. Fırat Ödeme’nin ziyaretçi kartı, bir vaka çalışması ve “Neden ayrıldınız?” sorusu. Annen Bursa’dan habersiz geliyor, çantasında bir kavanoz tarhana ve bir çift bilezikle. Ve Yusuf bir peçeteye bir rakam yazıyor.' }
  }
};
