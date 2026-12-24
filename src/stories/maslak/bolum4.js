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
// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev m4_vapur, yan m4_yan.
//   g4ara (ara): Hakan Bey büfedeyken montu ve halı -> g4_iki_telefon (d8'de "H." mesajında anılır) / g4_yakalandi (d3'te Hakan anar)
//   d3 süreli karar (varsayılan hakan_dusun). g4sira (sıra): vapuru not et -> g4_not_tam / g4_not_karisik (5. bölümde Nermin anar)
//   g4sarp: Sarp ve Eda aynı hatta (üçlü arama) -> g4_sarp_kopya / g4_nobet / g4_kapat (6. bölümde Sarp anar)

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Avukat Nermin Tok’a her şeyi anlattın. “Sus payı alacaksan bari pahalı sus” dedi.', 'nermin_her_sey'],
    ['Avukat Nermin Tok’a vekâlet verdin. Yarısını anlattın, yarısı sende kaldı.', 'nermin_az'],
    ['Netra senin pozisyonunu “kaldırdı”, iki gün sonra aynı unvanla acil ilan açtı.'],
    ['Deniz her şeyi biliyor. Bu sabah kapıda “kot giy” dedi.', 'deniz_bilir'],
    ['Deniz hâlâ bilmiyor. Takım elbise dolapta, yalan cebinde.', '!deniz_bilir'],
    ['Gece yarısı Hakan Bey aradı: “Cumartesi on, Beşiktaş iskelesi. Avukatlarla uğraşma.”']],
  gorevler: [
    { id: 'm4_vapur', ad: 'Vapurdan eli boş inme', alt: 'Yirmi dakika, bir eski patron, bir teklif. İnerken elinde bir şey olsun.',
      adimlar: [{ id: 'kayit', ad: 'Konuşmayı kayda al' }, { id: 'mont', ad: 'Hakan Bey çay alırken etrafa bak' }, { id: 'not', ad: 'Vapuru sırasıyla not et' }, { id: 'deniz', ad: 'Deniz’e tehdidi anlat' }], gerek: 3,
      odul: { set: 'm4_vapur', not: 'Nermin Hanım’ın dosyasına yeni bir sayfa açıldı. Başlığı tek harf: “H.”' } },
    { id: 'm4_yan', ad: 'Cumartesi mesaisi', yan: true, alt: 'Sarp cumartesi ofiste. Eda da bir şekilde haberdar.',
      adimlar: [{ id: 'hat', ad: 'Sarp’la Eda’yı aynı hatta tut' }, { id: 'kopya', ad: 'Sarp’a bir tavsiye ver' }],
      odul: { guven: { eda: +1 }, not: 'Eda pazartesi Sarp’ın masasının önünden üç kere geçecek. Tesadüfen.' } }],
  nodes: {
    g4soguk: { set: 'vapur', soguk: true, lines: [
      [N, 'Kâğıt bir çay bardağı iki parmağın arasında dönüyor. Vapurun motoru ahşap sıraları titretiyor.'],
      [N, 'Karşındaki adam kot pantolon giymiş. Altı yıldır onu ilk defa kotla görüyorsun. Gülümsemiyor.'],
      [N, '“Büyütürsen” diyor, “ben de büyütürüm.” Camın önünden bir martı geçiyor, kanadını bile oynatmadan.'],
      [N, 'Bu cümleyi duymadan önce bir susamlı simit yiyeceksin. Cumartesi, sabah dokuz elli.']],
      next: 'd0' },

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
        { t: 'Kırmızıya bas. Telefonu göğüs cebine koy.', to: 'd1', set: 'kayit_ac', adim: 'm4_vapur.kayit' },
        { t: 'Kaydetme. Hakan Bey’in seviyesine inme.', to: 'd1', set: 'kayit_yok' },
        { t: 'Önce Nermin Hanım’a yaz: “Hakan’la buluşuyorum. Kaydedeyim mi?”', to: 'd1', set: 'nermin_haber', adim: 'm4_vapur.kayit' }] },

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
      next: 'g4ara' },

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
      ['hakan', 'Az önce montuma bakıyordun. Ben de senin dosyana bakıyorum. Ödeştik, değil mi?', 'g4_yakalandi'],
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
      sure: 10,
      ipucu: 'Bir tehdide verilen cevap tehdidin kendisinden daha uzun yaşar. Ne dersen de, Hakan Bey onu bir yere not edecek.',
      choices: [
        { t: '“Düşüneceğim.” Başka bir şey deme.', to: 'd3r', set: 'hakan_dusun', varsayilan: true },
        { t: '“Hayır Hakan Bey. İmzalamayacağım.”', to: 'd3r', set: 'hakan_ret' },
        { t: '“Dört maaş, yazılı referans, kod dört kalacak. Yazılı.”', to: 'd3r', set: 'hakan_pazar' }] },

    // Mini oyun (ara): Hakan Bey büfe kuyruğunda; montu ve çantası sırada.
    g4ara: { set: 'vapur', on: ['hakan'], lines: [
      ['hakan', 'Dur, bunlar buz gibi oldu. Ben sıcak alayım. Simit de kalmış mı bakayım, sen otur.'],
      [N, 'Hakan Bey montunu sıranın üstüne bırakıp büfeye yürüyor. Kuyrukta dört kişi var. Bir direktör için dört kişi bir ömür.'],
      [N, 'Mont yanında duruyor. Lacivert, cepleri şişkin. Evrak çantası karşı sırada. Büfeye on adım, kuyruk iki dakika.']],
      ipucu: 'İnsanlar cumartesi giydikleri montun cebinde ne taşıdıklarını unutur. Ama boş yere bakmak da vakit yer.',
      oyun: { tur: 'ara', soru: 'Hakan Bey kuyrukta. İki dakikan var. Etrafa bak.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'sol_sira', ad: 'Hakan Bey’in montu', t: 'İç cepte ikinci bir telefon. Ucuz, tuşları aşınmış, şirketin değil. Ekranda tek satır: “Mesaj gönderildi.”' },
          { yer: 'koridor', ad: 'Kırmızı halı', t: 'Halıda montun cebinden düşmüş bir otopark fişi. Kristal Kule, perşembe, 23.12. Seni aradığı saatte ofisteymiş.' },
          { yer: 'sag_sira', ad: 'Evrak çantası', bos: true, t: 'Çantanın fermuarında minicik bir asma kilit. Cumartesi günü kim çantasına kilit takar?' },
          { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Saat on yedi geçiyor. Vapur saatleri hep üç dakika ileridir. Kimse bilmez neden, kimse de düzeltmez.' },
          { yer: 'can', ad: 'Can simidi', bos: true, t: 'Can simidi. Üstünde “Kadıköy” yazıyor. Sana bakıyor gibi. Yargılıyor gibi.' }],
        sonucMetni: { tamam: 'Hakan Bey kuyruktan dönerken sen camdan Sarayburnu’na bakıyorsun. Çok doğal. Fazla doğal.', eksik: 'Can simidiyle göz göze geldiğin sırada kuyruk bitiyor.' } },
      choices: [
        { t: 'Hakan Bey dönmeden iki şey gördün.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_iki_telefon', adim: 'm4_vapur.mont' },
        { t: 'Hakan Bey seni montunun başında yakaladı.', to: 'g4ara_kotu', set: 'g4_yakalandi' }] },

    g4ara_iyi: { set: 'vapur', on: ['hakan'], lines: [
      [N, 'Fişi halıdan alıp montun cebine geri sokuyorsun. Tam yerine. Altı yıl raporları yerli yerine koydun, bir fiş ne ki.'],
      ['hakan', 'Simit bitmiş. Poğaça aldım. Kaşarlı. Kaşarlıyı da seversin sen.'],
      [N, 'Sevmezsin. Ama başını sallıyorsun. Perşembe gece yarısı, ofisten, ikinci bir telefonla. Hakan Bey o gece eve gitmemiş.'],
      ['hakan', 'Ne oldu, yüzün bir tuhaf. Vapur mu tuttu?'],
      [N, 'Poğaçayı ikiye bölüyorsun. Yarısını martılara atmak için cama bakıyorsun. Cam kapalı.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Biraz tuttu.', y: 0, cevap: 'Ufka bak. Ben hep ufka bakarım. İşe de yarar.' }, { t: 'Poğaça tuttu.', y: 1, ifade: 'gulumse', cevap: 'Ha ha! İşte bu. Eski halin.' }, { t: '(cevap verme)', y: -1 }] }],
      next: 'd2' },

    g4ara_kotu: { set: 'vapur', on: ['hakan'], lines: [
      [N, 'Elin montun cebine doğru yarı yoldayken üstüne bir gölge düşüyor. İki çay, bir poğaça, bir Hakan Bey.'],
      ['hakan', 'Montu mu beğendin? Outlet. Yarı fiyatına aldım. İstersen yerini atarım.'],
      [N, 'Elini geri çekip montun yakasını düzeltiyorsun. Sanki tüy varmış. Hakan Bey çok yavaş oturuyor.'],
      ['hakan', 'Altı yıl her şeyin üstünü düzelttin zaten. Raporlarımı, sunumlarımı. Şimdi de montumu.'],
      [N, 'Gülüyor. Sen de gülüyorsun. İkiniz de ötekinin neden güldüğünü çok iyi biliyorsunuz.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Güzelmiş.', y: 1, ifade: 'gulumse', cevap: 'Değil mi? Kızım seçti.' }, { t: '(gülümse)', y: 0 }, { t: 'Tüy vardı.', y: -1, ifade: 'saskin', cevap: 'Tüy. Tabii. Vapurda çok tüy olur.' }] }],
      next: 'd2' },

    // Mini oyun (sıra): Kadıköy'den Hasanpaşa'ya yürürken vapuru Nermin Hanım için not et.
    g4sira: { set: 'sokak', lines: [
      [N, 'Hasanpaşa yokuşunun başında bir duvara yaslanıyorsun. Telefonun not defteri açık. Nermin Hanım’ın kuralı: “Ne olduysa aynı gün, sırasıyla yaz.”'],
      [N, 'Yirmi dakikada her şey birbirine girmiş. Simit tehdidin içinde, avize teklifin içinde.']],
      ipucu: 'Bir satışçı önce ikram eder, sonra laf arasında bilgi verir, sonra ister, en son korkutur. Tarih en sona kalır.',
      oyun: { tur: 'sira', soru: 'Vapurda olanları sırayla not et. İlk olandan başla.', hata: 3,
        kartlar: ['Susamlı simit, şekersiz çay', '“Herkes ilk hafta avukata gider.”', 'Üç maaş ve Fırat’a bir telefon', 'İmza ve “eylül meselesini unut”', '“Büyütürsen ben de büyütürüm.”', 'On altı Kasım ve avize'],
        sonucMetni: { dogru: 'Altı satır, sırasıyla. Nermin Hanım bunu okuyunca nane şekerini çatırdatacak.', yanlis: 'Notlar birbirine girdi. Otomatik düzeltme “avize”yi “avukat” yaptı, “avukat”ı “avize”.' } },
      choices: [
        { t: 'Vapuru sırasıyla not ettin.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_not_tam', adim: 'm4_vapur.not' },
        { t: 'Notların birbirine girdi.', to: 'g4sira_kotu', set: 'g4_not_karisik' }] },

    g4sira_iyi: { set: 'sokak', lines: [
      [N, 'Notu Nermin Hanım’a gönderiyorsun. Üç dakika sonra cevap: “Saat saat yazmışsın. Bunu çerçevelet.” Bir mesaj daha: “Şaka. Çerçeveletme. Bana getir.”'],
      [N, 'Manav önünden geçerken sana bir mandalina uzatıyor. “Tadına bak” diyor. Bugün herkes sana bir şey ikram ediyor. Biri karşılığında imza istedi.']],
      next: 'g4sarp' },

    g4sira_kotu: { set: 'sokak', lines: [
      [N, 'Notu baştan okuyorsun: “Avize. Simit. Avukat Fırat’ı arar.” Nermin Hanım bunu okursa Hakan Bey’e değil, sana dava açar.'],
      [N, 'Düzeltmeye üşeniyorsun. Başına yalnızca “VAPUR?” yazıp olduğu gibi gönderiyorsun. Soru işaretiyle.']],
      next: 'g4sarp' },

    // Üçlü arama: Sarp cumartesi ofiste, Eda menemen başında; ikisi aynı hatta düşüyor. Oyuncu çoğunlukla dinler.
    g4sarp: { set: 'sokak', adim: 'm4_yan.hat', lines: [
      [N, 'Telefonun çalıyor. Sarp. Cumartesi öğlen. Açıyorsun, “alo” demene kalmadan fısıltı başlıyor.'],
      ['sarp', 'Ofisteyim. Tek başıma. Klima kapalı, lambalar sensörlü. Her beş dakikada bir kollarımı sallıyorum ki kapanmasın.'],
      [N, 'Tam o sırada ekranda ikinci bir arama beliriyor. Eda. Parmağın yanlışlıkla “birleştir”e basıyor.'],
      ['eda', 'Vapur nasıldı? Kot giymiş mi? Fotoğraf çektin mi? Çekmediysen arkadaşlığımız biter.'],
      ['sarp', 'Eda?'],
      ['eda', 'Sarp? Sen nereden çıktın? Cumartesi günü? Ofiste misin? Kravat da var mı üstünde?'],
      ['sarp', 'Var. Cebimde. Bir şey olur diye.'],
      [N, 'Bir süre üçünüz de susuyorsunuz. Hattın bir ucunda ofisin kliması tıkırdıyor, öbür ucunda bir tava cızırdıyor.'],
      ['eda', 'Menemen yapıyorum, kusura bakma. Sarp, sen Hakan’ın raporunu mu hazırlıyorsun cumartesi cumartesi?'],
      ['sarp', 'Raporu değil. Sayfayı. Gizli sayfayı. Bana ne yapacağımı söylemiyor, ne yapmayacağımı söylüyor.'],
      ['eda', 'Ay, klasik Hakan. Yasak listesiyle yönetiyor. Benim annem de öyleydi.'],
      [N, 'Sensörlü lambalar yine kapanmış olmalı. Hattın öbür ucundan bir sandalye gıcırtısı ve Sarp’ın kollarını sallayışı geliyor. Kol sallamanın bir sesi varmış.'],
      ['sarp', 'Sen ne dersin? Sana sormak için aradım aslında. Eda olmadan.'],
      ['eda', 'Eda buradaydı ama. Eda hep burada.']],
      ipucu: 'Sarp bir şey soruyor ama asıl sorusu başka. Ne dersen pazartesi o sayfanın başında aklına gelecek.',
      choices: [
        { t: '“Sarp, o sayfanın bir kopyasını al. Kendine. Kimseye söyleme.”', to: 'g4sarp2', set: 'g4_sarp_kopya', adim: 'm4_yan.kopya' },
        { t: '“Eda, pazartesi Sarp’a göz kulak ol. Sarp, sen de Eda’ya.”', to: 'g4sarp2', set: 'g4_nobet', guven: { eda: +1 }, adim: 'm4_yan.kopya' },
        { t: '“Cumartesi bu. İkiniz de kapatın, eve gidin.”', to: 'g4sarp2', set: 'g4_kapat' }] },

    g4sarp2: { set: 'sokak', lines: [
      ['sarp', 'Kopya. Tamam. Kendime. Masaüstüne değil, değil mi? Tamam, masaüstüne değil.', 'g4_sarp_kopya'],
      ['eda', 'Kopyayı çorabına koy. Ben bordroları hep çorabımda taşırdım. Şaka. Yarısı şaka.', 'g4_sarp_kopya'],
      ['eda', 'Olur. Ben ona göz kulak olurum. Ama Sarp, sen bana olamazsın, kusura bakma. Seni camdan görürüm.', 'g4_nobet'],
      ['sarp', 'Peki. Ben de... bir şekilde. Sana. Olurum.', 'g4_nobet'],
      ['eda', 'Haklı. Sarp, kapat o bilgisayarı. Menemen soğuyor, hayat geçiyor.', 'g4_kapat'],
      ['sarp', 'Kapatamam. Ama lambalar kapandı, o doğru.', 'g4_kapat'],
      [N, 'Arama bitiyor. Ekranda “Üçlü görüşme: 6 dakika 40 saniye.” Altı yıl ikisini aynı masada hiç görmedin. Şimdi bir menemenle bir klimanın arasında bir şey oldu.'],
      [N, 'Apartmanın kapısı görünüyor. Kapının önünde biri var. Elinde sulama kabı.']],
      next: 'd5' },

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
      next: 'g4sira' },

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
        { t: 'Anlat. Tehdit dahil. “Büyütürsen ben de büyütürüm” dedi.', to: 'd7', set: 'hakan_anlat', guven: { deniz: +1 }, adim: 'm4_vapur.deniz' },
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
      [N, 'Montun iç cebindeki o ucuz telefon geliyor aklına. Tuşları aşınmış. “Mesaj gönderildi.” Demek bu numaraymış.', 'g4_iki_telefon'],
      [N, 'H. Hakan Bey artık kayıtsız bir numaradan yazıyor. Şirket telefonundan değil. İz bırakmamak için mi? Telefonu kapatıp balkon kapısını kilitliyorsun. Rüzgârdan. Sadece rüzgârdan.']],
      son: true,
      gelecek: 'Gelecek bölüm: Mülakatta Kırk Dakika. Fırat Ödeme’nin ziyaretçi kartı, bir vaka çalışması ve “Neden ayrıldınız?” sorusu. Annen Bursa’dan habersiz geliyor, çantasında bir kavanoz tarhana ve bir çift bilezikle. Ve Yusuf bir peçeteye bir rakam yazıyor.' }
  }
};
