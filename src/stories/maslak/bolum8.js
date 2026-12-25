import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 8: "Kapora"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: ofis (Fırat Ödeme, genel müdür odası), kafe (Sıfırıncı Kat), iskele (Kadıköy, yağmur), ev.
// KARAKTERLER: pinar, yusuf, deniz, eda, anne (telefonda), sarp (mesaj).
// Okunan önceki bayraklar: maas_yuksek / maas_dusuk, ref_hakan / ref_eda, vaka_cesur, kafe_bekle / kafe_rakam / kafe_hayir, kafe_ilgi, foodtruck,
//   secim_kafe / secim_firat / ruya_ortak, deniz_yuru / deniz_dur, dugun_ayni / dugun_ertele / dugun_kucuk, nevzat_yardim, delil_iptal,
//   kapanis_dis / kapanis_uzak / kapanis_etik, burcu_nermin, bilezik_al / bilezik_borc / bilezik_ret, anne_bilir, alti_maas, sarp_kaydet, sarp_etik.
// Bu bölümün bayrakları:
//   firat_kabul / firat_dusun / firat_ret      genel müdürün "davayı kapat" şartı
//   pinar_yazi / pinar_tesekkur                Pınar'la asansörde
//   kafe_kapora / kafe_hayir2 / kafe_deniz     Rıza Bey'in kaporası (kafe_kapora: 50 bin kıdemden)
//   barista_dene / kasa_bak                    Yusuf'un tezgâhında
//   kavga_firat / kavga_kafe / kavga_sus       iskelede Deniz'le
//   yagmur_saril / yagmur_ayri                 yağmurun altında
//   eda_kasim / eda_iptal / eda_koru           Eda'nın teklifi (eda_iptal: delil iptal)
//   baba_kafe / baba_firat / baba_sor          babanla telefonda

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g8soguk (şemsiyesiz iskele); görev m8_hafta, yan m8_yan.
//   h1 bölündü (h1b: kapora kararı). g8ara (ara): zincirciler çıkınca kafenin değeri (kavanoz, saat, defter) -> g8_deger / g8_deger_yok (h1b'de anılır);
//   h1b'de 5. bölümün g5_eda_finans'ı anılır. g8sohbet (sohbet): Kadıköy vapurunda Deniz yazıyor -> g8_deniz_yumusak / g8_deniz_sert (h4'te anılır).
//   h4 süreli karar (varsayılan kavga_sus). h7 bölündü (h7b: Kerem'in maili, bölüm sonu). g8sira (sıra): önündeki haftayı takvime diz -> g8_takvim / g8_takvim_karisik (h7b).
//   h3'teki "akşam altı" telefonu beşe alındı (Sarp beş buçukta geliyor).
export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Arabulucu masasında Kerem Sayın üçe çıktı. İkinci toplantı iki Aralık.'],
    ['Çay makinesinin önünde Burcu Hanım fısıldadı: “Senin adın yoktu. Hakan ekledi.”'],
    ['Deniz’e “Git, Bodrum senin işin” dedin.', 'deniz_yuru'],
    ['Deniz’e “Kal” dedin. Bencilce ama dürüst.', 'deniz_dur'],
    ['Okun ucuna Hakan Bey’in imzası asıldı.', 'g7_imza'],
    ['Gece Fırat’ın teklif mektubu geldi. Altında bir not: “İki Aralık’tan önce.”']],
  gorevler: [
    { id: 'm8_hafta', ad: 'Haftayı ayakta bitir', alt: 'Fırat’ın şartı, Yusuf’un kaporası, Deniz’in yağmuru. Bir hafta, bir sürü kapı.',
      adimlar: [{ id: 'pinar', ad: 'Pınar Hanım’ı asansörde dinle' }, { id: 'deger', ad: 'Kafenin değerini say' }, { id: 'deniz', ad: 'Vapurda Deniz’e doğruyu yaz' }, { id: 'takvim', ad: 'Haftayı takvime diz' }], gerek: 3,
      odul: { set: 'm8_hafta', not: 'Buzdolabındaki takvimin köşesine küçük bir yıldız düştü.' } },
    { id: 'm8_yan', ad: 'Tezgâhın arkası', yan: true, alt: 'Yusuf sana bir önlük uzatıyor. Eda akşam pizzayla geliyor.',
      adimlar: [{ id: 'onluk', ad: 'Önlüğü bağla, bir sipariş al' }, { id: 'eda', ad: 'Eda’nın teklifini dinle' }],
      odul: { not: 'Takım elbise defterinin sekizinci satırına Yusuf kurşun kalemle bir önlük çizdi.' } }],
  nodes: {
    g8soguk: { set: 'iskele', mood: 'yagmur', soguk: true, lines: [
      [N, 'Kadıköy iskelesi. Yağmur yandan vuruyor. Saat kulesinin altında biri kapüşonunu sıkıyor.'],
      [N, 'Telefonunda yarım bir mesaj: “şemsiye getir.” Gönderilmiş, okunmuş.'],
      [N, 'Bir simitçi tablasını naylonla örtüyor. Martılar bile çatının altında.'],
      [N, 'Şemsiye o sırada bir kafenin askısında asılı. Sabah on, Fırat’ın yirminci katından önce.']],
      next: 'h0' },

    h0: { set: 'ofis', bolum: 'Bölüm 8 · Kapora', on: ['pinar'], lines: [
      [N, 'Perşembe, sabah on. Fırat Ödeme, yirminci kat, genel müdürün odası. Karşında Hakan Bey’in arkadaşı oturuyor ve ilk cümlesi “Hakan iyi çocuktur” oluyor.'],
      [N, 'Orhan Bey. Genel müdür. Altmış yaşlarında, saçları bembeyaz, kravatı yok, gömleğinin kolları kıvrık. Masasında bir golf topu, bir çerçevede torunu, bir de sıfır kâğıt. Kâğıtsız bir masa, güçlü bir adam demek.'],
      [N, 'Pınar Hanım yan koltukta, kırmızı gözlüğüyle, not defteri dizinde. Bu sefer not almıyor. Kalemi kapalı. Pınar Hanım kalemini kapatınca bir şey resmî değil demek.'],
      ['pinar', 'Orhan Bey, {ad} teklifimizi aldı. Başlangıç tarihi konusunda bir iki sorusu vardı. Ben de dedim ki doğrudan konuşsunlar.'],
      [N, 'Orhan Bey gülümsüyor. Hakan Bey’in gülümsemesine benziyor. Aynı okulda mı öğrenmişler? Bu kuşağın yöneticileri gülümsemeyi bir seminerde öğrenmiş olmalı.'],
      [N, 'Orhan Bey sana bir golf hikâyesi anlatıyor. Belek’te, Hakan’la, on yıl önce. Hakan on sekizinci delikte topu suya atmış ve “su da bir hedeftir” demiş. Orhan Bey kahkahayla gülüyor. Sen gülmüyorsun.'],
      ['pinar', 'Vaka çalışmanız Selim Bey’in hâlâ dilinde. Mükerrer kayıtları temizledik, rakamlarımız küçüldü ama doğru oldu. Orhan Bey de biliyor.', 'vaka_cesur'],
      [N, 'Orhan Bey’in sekreteri iki kahve getiriyor. Fincan, tabak, yanında bir lokum. Sıfırıncı Kat’ın lokumu gibi. Belki aynı yerden alıyorlar. Bu caddede her şey aynı yerden gelir: halılar, gülümsemeler, lokumlar.'],
      [N, 'Orhan Bey sonra ciddileşiyor. Ellerini masaya koyuyor. Gömleğinin kolunda bir kahve lekesi var. Kâğıtsız masa, lekeli gömlek. Güçlü ama dikkatsiz.'],
      [N, 'Orhan Bey Hakan Bey’in referansından bahsediyor. “Çok iyi şeyler söyledi” diyor. “Ama bir de dedi ki, aranızda küçük bir anlaşmazlık var. Hukuki. Arabulucu falan.”', 'ref_hakan'],
      [N, 'Orhan Bey Eda Hanım’ın referansından bahsediyor. “Çok iyi şeyler söylemiş” diyor. “Ama Hakan’la da konuştum tabii. Eski dostum. O da iyi şeyler söyledi. Ama bir de dedi ki aranızda küçük bir anlaşmazlık var.”', 'ref_eda'],
      [N, 'Orhan Bey ellerini açıyor, avuçları yukarı. Satıcının en eski hareketi. “Saklayacak bir şeyim yok” hareketi. Hakan Bey de yapardı.'],
      [N, 'Orhan Bey diyor ki: “Biz bir sektörüz. Hepimiz birbirimizi tanırız. Yarın Netra’yla bir projede ortak olabiliriz. Senin Hakan’la bir davan devam ederken bu biraz garip olur. Anlarsın.”'],
      [N, 'Orhan Bey diyor ki: “Ben bunu şart olarak koymuyorum. Pınar bana kızar. Ama iki Aralık’ta o arabulucu meselesi kapansa, yedi Aralık’ta temiz bir sayfayla başlasan, hepimiz için güzel olur.”'],
      [N, 'Şart değil, ama güzel olur. Pınar Hanım’ın kalemi hâlâ kapalı. Pınar Hanım pencereye bakıyor. Pencerede Kristal Kule. Yirmi üçüncü kat. Yine. Bu şehirde her pencere aynı binaya bakıyor.']],
      ipucu: 'Bir iş teklifi bir sözleşmedir. Ama içine gizlenmiş bir istek, sözleşmeden daha uzun yaşar.',
      choices: [
        { t: '“Anladım Orhan Bey. İki Aralık’ta kapatırım. Yedisinde buradayım.”', to: 'h0b', set: 'firat_kabul' },
        { t: '“İki Aralık’a kadar düşüneyim. O gün size cevap vereyim.”', to: 'h0b', set: 'firat_dusun' },
        { t: '“Dava kapanmalıysa, ben bu işi alamam. Kusura bakmayın.”', to: 'h0b', set: 'firat_ret' }] },

    h0b: { set: 'ofis', on: ['pinar'], lines: [
      [N, 'Orhan Bey ellerini çırpıyor. “İşte bu!” diyor. “Hakan’a söyleyeceğim, çok sevinecek.” Hakan Bey’e söyleyecek. Sen ona bir şey söyledin ve o hemen Hakan Bey’e söyleyecek. Bu cümlede kimin kimin için çalıştığı belli değil.', 'firat_kabul'],
      [N, 'Orhan Bey başını sallıyor. “Tabii, tabii” diyor. Ama gözlerinde bir şey değişiyor. Bir satıcı “düşüneyim” kelimesini sevmez. “Düşüneyim” bir “hayır”ın ön sevişmesidir.', 'firat_dusun'],
      [N, 'Orhan Bey’in yüzü bir saniye donuyor. Sonra gülüyor, ama kuru. “Prensip” diyor. “Gençler prensip sever. Ben de severdim.” Pınar Hanım kalemini açıp kapatıyor. Tık. Tık.', 'firat_ret'],
      ['pinar', 'Orhan Bey, teklif teklif olarak duruyor. Hukuki süreç kişisel bir konu. Bunu biz şart koyamayız. Koymadık zaten, değil mi?', 'firat_ret'],
      [N, 'Orhan Bey bir an Pınar Hanım’a bakıyor. Sonra omuz silkiyor. “Değil tabii” diyor. “Teklif duruyor. Düşün.” Pınar Hanım’ın kalemi tekrar kapanıyor. Ama yüzünde küçük bir zafer.', 'firat_ret'],
      [N, 'Odadan çıkıyorsunuz. Pınar Hanım seni asansöre kadar götürüyor. Koridor uzun, halı gri, Netra’nın halısıyla aynı marka. Bu şehirde bütün plazalar aynı halıya basar.'],
      [N, 'Asansör geliyor. İçeri giriyorsunuz. Kapı kapanıyor. Pınar Hanım aynaya bakıyor, gözlüğünü düzeltiyor, sonra sana dönüyor. Sesi alçak.'],
      ['pinar', 'Bir şey söyleyeyim. Bunu ben söylemedim. O mektubun altındaki not, iki Aralık notu, onu ben yazmadım. Orhan Bey yazdırdı. Benim mektuplarımda şart olmaz. İK’da on beş yıldır şart yazmadım.'],
      ['pinar', 'Siz o masaya ne istiyorsanız onunla gidin. Teklif şart değil. Ben öyle biliyorum. Ama Orhan Bey Hakan’ın arkadaşı. Bunu da bilin.'],
      [N, 'Asansör aşağı iniyor. On dokuz, on sekiz, on yedi. Pınar Hanım sustu. Ama söyledikleri asansörün içinde, kapalı bir kutuda, aşağı iniyor.'],
      [N, 'On, dokuz, sekiz. Asansörün ekranında bir reklam dönüyor. Fırat’ın reklamı. “Her işlem bir güven.” Pınar Hanım ekrana bakıp hafifçe gülüyor. Kendi şirketinin sloganına gülen bir İK. Bu da bir güven.'],
      [N, 'Pınar Hanım’ın söyledikleri kayıtlı değil. Bir asansörde, yirmi saniyede söylendi. Burcu Hanım’ınki gibi. Bu şehirde gerçekler hep bir makinenin önünde ya da bir asansörün içinde söyleniyor. Kayıt dışı.']],
      ipucu: 'Bir insan sana kapalı bir kapının arkasından yardım ediyorsa, onu kapının önüne çağırmak yardımı bitirebilir.',
      choices: [
        { t: '“Bunu bir mail olarak yazar mısınız? Sadece ‘teklifimiz şartsızdır’ diye.”', to: 'h1', set: 'pinar_yazi', adim: 'm8_hafta.pinar' },
        { t: '“Teşekkür ederim Pınar Hanım. Gerçekten.” Başka bir şey isteme.', to: 'h1', set: 'pinar_tesekkur', adim: 'm8_hafta.pinar' }] },

    h1: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Pınar Hanım bir an düşünüyor. Asansör beşinci katta duruyor, biri biniyor, iniyor. Kapı kapanınca Pınar Hanım “olur” diyor. “Standart bir mail. ‘Teklifimiz hukuki süreçlerinizden bağımsızdır.’ Bu benim cümlem. Bunu yazarım.”', 'pinar_yazi'],
      [N, 'Pınar Hanım gülümsüyor. “Rica ederim” diyor. Asansör zemine iniyor. Kapı açılıyor. Pınar Hanım çıkmıyor, yukarı dönüyor. Kapı kapanırken el sallıyor. Kırmızı gözlük, kapı aralığından son bir kez parlıyor.', 'pinar_tesekkur'],
      [N, 'Sıfırıncı Kat. Saat on bir buçuk. Kapının çanı. Ama içeri girer girmez bir şey farklı. Kafede iki adam var. Takım elbiseli değil, polo yakalı, aynı yeşil tişört. Ellerinde metre ve tablet.'],
      [N, 'Zincirci. Yeşil logolu kahve zinciri. Ölçüyorlar. Tezgâhı, pencereyi, tavanı. Biri tablete bir şey yazıyor: “Tezgâh sökülecek.” Öbürü duvardaki saate bakıyor. “Bu saat yedi dakika geri” diyor. “Atarız.”'],
      [N, 'Yusuf tezgâhın arkasında, süt köpürtücüyü tutuyor ama çalıştırmıyor. Yüzü bembeyaz. Seni görünce bir şey diyemiyor. Sadece başıyla adamları gösteriyor.'],
      ['yusuf', 'Dayım gönderdi. “Sadece ölçecekler” dedi. Sadece ölçecekler. İki haftadır bu lafı duyuyorum. Önce senin ev, şimdi benim kafe. Bu şehirde herkes metreyle geziyor.'],
      [N, 'Adamlardan biri sana dönüyor. “Siz müşteri misiniz?” diyor. “Burası bir ay sonra kapanıyor, haberiniz olsun. Yeni yerimizde mobil uygulamamız olacak. Puan biriktirebilirsiniz.”'],
      [N, 'Puan. Yusuf’un askıda çay kavanozu, takım elbise defteri, yedi dakika geri saati. Hepsinin yerine puan. Adamlar ölçmeyi bitirip çıkıyor. Kapının çanı. Yusuf çanın sesine bile bakmıyor.']],
      next: 'g8ara' },

    h1b: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Kavanoz, saat, defter. Hiçbiri tablete girmedi. Yusuf üçüne de bir kere bakıyor, sonra sana.', 'g8_deger'],
      [N, 'Tablette “Tezgâh sökülecek” yazıyordu. Senin aklında daha kısa bir liste yok. Yusuf tezgâhı siliyor, siliyor.', 'g8_deger_yok'],
      [N, 'Telefonun titriyor. Eda: “peçete v2 hazır. kapora diye bir satır ekledim. sarı hücre. sarı hücreye dokunma.”', 'g5_eda_finans'],
      ['yusuf', 'Dayım yarın akşama kadar elli bin kapora istiyor. Elli bin verirsek zincirciye “hayır” diyecek. Bir ay süre. Bir ayda gerisini bulursak bizim. Bulamazsak kapora yanar. Ama zincirci gider.'],
      [N, 'Elli bin. Kıdem tazminatın hesabına yattı. Pazartesi. Burcu Hanım söz verdiği gibi. Hesapta bir rakam var ve o rakam bu sabahtan beri çok büyük görünüyor. Kart borcu, kira, düğün. Bir de şimdi bu.'],
      [N, 'Dayınla telefonda iki hafta konuştunuz. Rıza Bey sözünü tuttu. On beşinci gün bugün. Zincirci de geldi. Kim önce gelirse.', 'kafe_bekle'],
      [N, 'Rıza Bey’in yirmi yıllık defterini Excel’e döktün. Kafe her ay kâr ediyor. Az ama ediyor. Kahve lekeli sayfa en iyi ay. Rakamlar yalan söylemiyor. Sen rakamlara inanırsın.', 'kafe_rakam'],
      [N, 'Rıza Bey’e “ortak değilim” demiştin. Ama Yusuf şimdi sana bakıyor ve bir ortağa bakar gibi bakıyor. Bazen “değilim” demek, olmamak için yetmez.', 'kafe_hayir'],
      [N, 'Deniz’in eskizi buzdolabının kapağında. Mıknatısla tutturulmuş. “Sadece hayal.” Yusuf’un eklediği: “Belki.”', 'kafe_fikir'],
      [N, 'Askıda çay kavanozunda bugün yedi kâğıt var. Yedi kişi, kimin içeceğini bilmeden bir çay ödemiş. Zincirci gelirse kavanoz gider. Kavanozun yerine bir QR kod. Kod kimseye çay ısmarlamaz.'],
      [N, 'Yusuf peçeteyi açıyor. Eski peçete. Senin cebinde taşıdığın. Sen ona geri vermiştin, o saklamış. “ORTAK?” Soru işareti iki haftada biraz silinmiş.']],
      ipucu: 'Bir kapora, bir sözün parayla mühürlenmesidir. Yanarsa sadece para yanmaz.',
      choices: [
        { t: '“Elli bini veriyorum. Kıdemden. Dayına söyle, zincirciye hayır desin.”', to: 'h2', set: 'kafe_kapora', guven: { yusuf: +1 } },
        { t: '“Yusuf, yapamam. Kira, kart, düğün. Gerçekten yapamam.”', to: 'h2', set: 'kafe_hayir2', guven: { yusuf: -1 } },
        { t: '“Akşama kadar bekle. Deniz’le konuşmam lazım. Bu ikimizin parası.”', to: 'h2', set: 'kafe_deniz', guven: { deniz: +1 } }] },

    // Mini oyun (ara): zincirciler çıktı; kafenin tablete girmeyen değeri.
    g8ara: { set: 'kafe', lines: [
      [N, 'Yusuf tezgâhın arkasında donup kalmış. Tablette “stok” diye bir liste vardı. Sen başka bir liste tutuyorsun.'],
      [N, 'Rıza Bey birazdan arayacak. Ona “bir kafe” demek yetmez. Ne olduğunu saymak lazım.']],
      ipucu: 'Zincircinin “atarız” dediği şeye bak. Kâğıtlar kavanozda birikir. Defterler tezgâhın altında durur.',
      oyun: { tur: 'ara', soru: 'Tablete girmeyen üç şeyi bul. Rıza Bey’e sayacaksın.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Askıda çay kavanozu. İçinde yedi kâğıt. Yedi kişi, kimin içeceğini bilmeden bir çay ödemiş.' },
          { yer: 'tablo', ad: 'Küçük tablo', t: 'Tablonun yanında yedi dakika geri saat. Zincirci “atarız” dedi. Yirmi yıldır kimse atamadı.' },
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Takım elbise defteri. Sekiz satır. Üçüncü satırda Nevzat Bey. Sekizincide sen, yanında bir soru işareti.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menü tahtasında “Günün çorbası: yok.” Yusuf hiç çorba yapmadı. Tahta yine de soruyor.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Tuğla duvarda boş bir çivi. Zincirci oraya bir ekran asacakmış. Çivi şimdiden utanıyor.' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburenin altında bir metre. Zincircininki. Unutmuşlar. Demek geri gelecekler.' }],
        sonucMetni: { tamam: 'Kavanoz, saat, defter. Hiçbiri bir tablete sığmaz. Rıza Bey’e sayacak bir şeyin var.', eksik: 'Elinde bir çivi ve bir metre kaldı. Rıza Bey bunlarla ikna olmaz.' } },
      choices: [
        { t: 'Kafenin değerini saydın.', to: 'g8ara_iyi', sonuc: 'tamam', set: 'g8_deger', adim: 'm8_hafta.deger' },
        { t: 'Liste yarım kaldı.', to: 'g8ara_kotu', set: 'g8_deger_yok' }] },

    g8ara_iyi: { set: 'kafe', on: ['yusuf'], lines: [
      ['yusuf', 'Hocam ne yazıyorsun öyle? Envanter mi? Kavanoz, saat, defter. Bunlar satılık değil ki.'],
      [N, 'Kâğıdın başına bir başlık atıyorsun: “Satılık olmayanlar.” Yusuf okuyor, bir şey demiyor, burnunu çekiyor.']],
      next: 'h1b' },

    g8ara_kotu: { set: 'kafe', on: ['yusuf'], lines: [
      ['yusuf', 'Metreyi buldun, çiviyi buldun. Hocam, zincirci olsan işe alırlardı seni.'],
      [N, 'Metreyi taburenin üstüne bırakıyorsun. Yusuf onu tutup çöpe atıyor, sonra çöpten geri alıp kapının yanına koyuyor.']],
      next: 'h1b' },

    // Mini oyun (sohbet): Kadıköy vapurunda Deniz yazıyor.
    g8sohbet: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Karaköy’den Kadıköy vapuru. Camlar buğulu, dışarısı yağmur. Şemsiyen kafenin askısında kaldı.'],
      [N, 'Telefonun titriyor. Deniz. Üç nokta beliriyor, kayboluyor, yine beliriyor.']],
      ipucu: 'Deniz bir şemsiye sormuyor. Bugün sana doğruyu söyleyip söylemeyeceğini soruyor.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor. Vapur yanaşmadan cevap ver.', akis: [
        ['deniz', 'iskeledeyim'],
        ['deniz', 'şemsiye aldın mı'],
        { secenek: [
          { t: 'Unuttum. Islanırız.', y: 1, cevap: [['deniz', 'biliyordum'], ['deniz', 'kapüşonum var. ikimize yetmez']] },
          { t: 'Aldım tabii.', y: -1, cevap: [['deniz', 'yalan'], ['deniz', 'yusuf az önce fotoğrafını attı. askıda']] },
          { t: 'Sarp geldi, sonra anlatırım.', y: 0, cevap: [['deniz', 'sarp şemsiye mi'], ['deniz', 'tamam. sonra']] }] },
        ['deniz', 'bugün yusufa ne dedin'],
        { secenek: [
          { t: 'Gelince yüzüne söyleyeceğim. Mesajla değil.', y: 1, cevap: [['deniz', 'tamam. yüzüme']] },
          { t: 'Önemli bir şey değil.', y: -1, cevap: [['deniz', 'yusuf ağlamaklı bir kalp attı bana. önemli bir şey']] },
          { t: 'Rakam konuştuk.', y: 0, cevap: [['deniz', 'rakamı da konuşuruz']] }] },
        ['deniz', 'vapur görünüyor. el sallıyorum. görmezsin ama sallıyorum']],
      sonucMetni: { iyi: 'Vapur yanaşıyor. Deniz’in son mesajında bir şemsiye emojisi var. Üstü çizili.', orta: 'Vapur yanaşıyor. Deniz son mesajına bir şey eklemiyor.', kotu: 'Deniz yazmayı bırakıyor. Vapur yanaşıyor, iskele ıslak, ekran kara.' } },
      choices: [
        { t: 'Deniz’e doğruyu yazdın.', to: 'g8sohbet_iyi', sonuc: 'iyi', set: 'g8_deniz_yumusak', adim: 'm8_hafta.deniz' },
        { t: 'Mesajlar yarım kaldı.', to: 'g8sohbet_kotu', set: 'g8_deniz_sert' }] },

    g8sohbet_iyi: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Telefonu cebine koyuyorsun. Yanındaki teyze sana bakıyor. “Gülüyorsun” diyor. “Vapurda kimse gülmez.”'],
      [N, 'Vapur iskeleye sürtünüyor. Halat atılıyor. Saat kulesinin altında kapüşonlu biri, el sallıyor.']],
      next: 'h4' },

    g8sohbet_kotu: { set: 'vapur', mood: 'gece', lines: [
      [N, 'Son mesaj okunmuş. Cevap yok. Deniz’in iki gri tiki, bir yargıç kadar sessiz.'],
      [N, 'Vapur iskeleye sürtünüyor. Herkes kapıya yığılıyor. Sen en sona kalıyorsun, nedenini bilerek.']],
      next: 'h4' },

    h2: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Yusuf bir saniye donuyor. Sonra tezgâhın üstünden atlıyor. Gerçekten atlıyor, tezgâhın üstünden, bir film sahnesi gibi. Sana sarılıyor. Un ve kahve kokuyor. Önlüğü yüzüne yapışıyor.', 'kafe_kapora'],
      ['yusuf', 'Hocam! Hocam. Ben... Dayımı arıyorum. Şimdi. Hayır, önce sana bir çay. Hayır, önce dayım. Bir dakika. Hocam!', 'kafe_kapora'],
      [N, 'Banka uygulaması. Havale. Rıza Bey’in IBAN’ı. Açıklama kısmına ne yazacaksın? “Kapora” yazıyorsun. Sonra siliyorsun. “Saat yedi dakika geri” yazıyorsun. Gönder.', 'kafe_kapora'],
      [N, 'Yusuf başını sallıyor. “Anlıyorum” diyor. Anlıyor. Ama süt köpürtücüyü çalıştırıyor ve sesi bütün kafeyi dolduruyor. Konuşmak istemediğinde makineyi çalıştırır Yusuf. Sen de bunu biliyorsun artık.', 'kafe_hayir2'],
      [N, 'Yusuf bir şey demiyor. Peçeteyi katlayıp önlüğünün cebine koyuyor. Ama çöpe atmıyor. Peçeteler bu kafede kolay atılmaz.', 'kafe_hayir2'],
      [N, 'Yusuf başını sallıyor. “Deniz Abla” diyor. “Tabii. Akşama kadar. Dayıma söylerim.” Sonra gülüyor. “Deniz Abla evet derse, ben buzdolabındaki resmi çerçeveletirim.”', 'kafe_deniz'],
      [N, 'Öğleden sonra. Kafe sakin. Yusuf sana bir önlük uzatıyor. Siyah. Kendi önlüğünün aynısı. “Gel” diyor. “Tezgâhın arkasına. Bugün sana bir şey öğreteyim.”'],
      [N, 'Tezgâhın arkası. İlk defa. Buradan kafe başka görünüyor. Kapı, pencere, cam kenarındaki masa. Senin masan. Buradan bakınca küçük, yalnız, sabahtan beri oturan biri görünüyor. İki haftadır sen oydun.'],
      [N, 'Önlüğü bağlıyorsun. Bel bağı biraz uzun. Yusuf iki kere dolayıp bağlıyor, arkadan. “Böyle” diyor. “Önlük sıkı olacak. Gevşek önlük, gevşek kahve.” Bunu da kendi uydurmuş. Belli.'],
      [N, 'Tezgâhın altında bir defter görüyorsun. Takım elbise defteri. Açık. Senin adın sekizinci sırada. Yanında bir çizgi yok. Bir soru işareti var. Yusuf senin hikâyeni daha kapatmamış.'],
      ['yusuf', 'Espresso. Önce öğüt. Sonra bastır. Ama çok değil. Yumuşak. Sonra makineye tak. Yirmi beş saniye. Fazlası acı, azı ekşi. Kahve de insan gibi, zamanında çıkarsan iyi.'],
      [N, 'Yusuf süt köpürtmeyi gösteriyor. Sütün sesi değişiyor, önce hışırtı, sonra bir fısıltı. “Bu ses” diyor Yusuf. “Bu sesi duyunca dur.” Sen duymuyorsun. Süt taşıyor. Yusuf gülüyor.'],
      [N, 'Kapının çanı. Bir müşteri. Plazadan biri, mavi kordonlu, kulaklıklı. Netra’dan değil, başka bir şirketten. “Bir latte” diyor, telefonuna bakarak. Yusuf sana bakıyor. Kaşlarını kaldırıyor. Senin sıran.']],
      ipucu: 'Bir tezgâhın arkasında durmak bir karar değil. Ama orada ne yaptığın, bir gün nerede durmak istediğini söyler.',
      choices: [
        { t: 'Latteyi yap. Üstüne bir şey çizmeye çalış. Bir kalp. Ya da kalbe benzeyen bir şey.', to: 'h3', set: 'barista_dene', guven: { yusuf: +1 }, adim: 'm8_yan.onluk' },
        { t: '“Ben kasaya bakayım Yusuf. Sen yap. Ben rakamları tutarım.”', to: 'h3', set: 'kasa_bak', adim: 'm8_yan.onluk' }] },

    h3: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Latteyi yapıyorsun. Espresso yirmi altı saniye, bir fazla. Süt biraz taşıyor. Sonra bardağa döküyorsun ve bileğini sallamaya çalışıyorsun. Ortaya bir şey çıkıyor. Kalp değil. Bir kaktüs belki. Bir bulut.', 'barista_dene'],
      [N, 'Müşteri bardağa bakıyor. Telefonunu indiriyor. “Bu ne?” diyor. “Kaktüs” diyorsun. Müşteri bir saniye bakıyor, sonra gülüyor. Fotoğrafını çekiyor. “Bunu paylaşacağım” diyor. Yusuf arkada kahkahayı basıyor.', 'barista_dene'],
      [N, 'Kasaya geçiyorsun. Kasa eski, tuşları sert, fiş yazıcısı her fişte bir kere takılıyor. Ama rakamlar senin dilin. İki saatte kasanın yanına bir kâğıt yapıştırıyorsun: “Saatlik satış. Öğle zirvesi 12.20-12.50. Simit yetmiyor, otuz fazla al.”', 'kasa_bak'],
      [N, 'Yusuf kâğıda bakıyor. “Hocam bu ne?” diyor. “Rapor” diyorsun. Yusuf gülüyor. “Pazartesi raporu mu?” “Perşembe” diyorsun. Yusuf kâğıdı oradan kaldırmıyor.', 'kasa_bak'],
      [N, 'Kapının çanı. Takım elbiseli biri. Gri takım. Kravatlı. Elinde gazete yok. Yanında bir kadın var. Altmış yaşlarında, şık, elinde bir kek kutusu.'],
      [N, 'Nevzat Bey. Eşiyle. Kravatı bağlı, düzgün. Eşi bağlamış, belli. Nevzat Bey sana doğru geliyor, elini uzatıyor. Kek kutusunu eşi tezgâha koyuyor.', 'nevzat_yardim'],
      ['yusuf', 'Hocam, bak kim gelmiş! Takım elbise defterinin üçüncüsü. Kapandı mı defter Nevzat Bey?', 'nevzat_yardim'],
      [N, 'Nevzat Bey gülüyor. “Kapandı” diyor. “O akşam söyledim. Hanım bir saat ağladı, sonra bir saat güldü, sonra bana dört aylık çay parasının hesabını sordu.” Eşi koluna vuruyor. Hafifçe. Sevgiyle.', 'nevzat_yardim'],
      [N, 'Nevzat Bey’in eşi sana dönüyor. “Siz misiniz?” diyor. “Söyle diyen? Teşekkür ederim. Bu kek sizin. Bir de Yusuf’un. Dört ay bu çocuk benim kocama çay vermiş, ben bilmiyormuşum.”', 'nevzat_yardim'],
      [N, 'Nevzat Bey. Eşiyle. Kravatı bağlı. Sana bakıp başını bir kere eğiyor. Bir şey söylemiyor. Ama eşi Yusuf’a kek kutusunu veriyor. “Dört ay çay” diyor. “Hesabı bu.” Demek söylemiş. Kendi başına.', 'nevzat_karisma'],
      [N, 'Kafede bir an herkes duruyor. Bir takım elbise, bir kek kutusu, bir kadının gülüşü. Yusuf’un takım elbise defterinde ilk defa bir hikâye mutlu bitiyor.'],
      [N, 'Akşam beş. Telefon. Deniz. “Kadıköy iskelesinde buluşalım mı? Konuşmamız lazım. Yağmur yağıyor, şemsiye getir.”'],
      [N, 'Konuşmamız lazım. Deniz bu iki kelimeyi pazartesi akşamı da söylemişti, mercimeğin başında. O zamandan beri “konuşmamız lazım” bu evde bir alarm sesi.']],
      next: 'h3b' },

    h3b: { set: 'kafe', on: ['sarp', 'yusuf'], lines: [
      [N, 'Kapının çanı bir kere daha. Saat beş buçuk. Sarp. Kravatı cebinde, ceketi kolunda. Koşarak gelmiş, nefes nefese. Beş dakikası var, belli. Turnikeden kaçmış.'],
      ['sarp', 'Beş dakika. Hakan Bey toplantıda. Liste masamda. Altmış isim, bayi kodlarıyla. Pazartesi gece saat onda giriş başlıyor. On ikiye kadar bitecek. Sonra pizza. Sonra herkes eve.'],
      ['sarp', 'Bir şey daha. Hakan Bey “gece kahve söyleyelim, ekip uyanık kalsın” dedi. Nereden diye sordu. Ben... Ben buranın adını söyledim. Sıfırıncı Kat. Karşıdaki. On iki latte. Gece on bir.'],
      [N, 'Yusuf süt köpürtücüyü bırakıyor. Sarp’a bakıyor. Sonra sana. On iki latte. Gece on bir. Kristal Kule, yirmi üçüncü kat. Yusuf’un kafesi, Hakan Bey’in kapanış gecesine kahve taşıyacak.'],
      ['yusuf', 'Gece on birde ben açık değilim normalde. Ama on iki latte. Hocam, on iki latte bir haftalık kira gibi. Açarım. Kepenk yarım, ışık yanık.'],
      [N, 'Sarp neden bu kafeyi söyledi? Ağzından mı kaçtı? Yoksa bilerek mi? Sarp sana bakıyor ve gözlerinde bir şey var. Bir davet. Bir kapı aralığı.'],
      ['sarp', 'Ben Hollanda’ya yazdım. Etik hattına. Dün gece. İngilizce. Üç kere okudum, gönderdim. Anonim. Ama kimse cevap vermedi daha. Belki vermez. Belki pazartesiye kadar okumazlar.', 'sarp_etik'],
      ['sarp', 'Eda Hanım bana bir şey söyledi. Sen “etik hattı” demişsin. Kapanıştan önce. Ben de... düşünüyorum. Yazdım ama göndermedim. Taslakta duruyor. Bir tuş.', 'kapanis_etik'],
      ['sarp', 'Telefonuma her şeyi yazıyorum. Senin dediğin gibi. Saat, kim, ne dedi. Bugün Hakan Bey “otuzunda kimse hasta olmaz” dedi. Onu da yazdım. Saat on dört yirmi iki.', 'sarp_kaydet'],
      ['yusuf', 'Sarp Bey, siz ne içiyorsunuz? Gece on bir için soruyorum. Listede on ikinci bardak sizin.'],
      ['sarp', 'Yağsız latte. Ama gece on birde içersem sabaha kadar uyumam.'],
      [N, 'Yusuf kaşlarını kaldırıyor, kalemi kulağının arkasından alıyor.'],
      ['yusuf', 'Uyumayacaksın zaten. Hakan Bey duble içiyor, sütü az. Sen onunkini içersen sabaha kadar titrersin.'],
      ['sarp', 'Zaten titriyorum.'],
      [N, 'Sarp ellerini ceplerine sokuyor. Kravat bir cepte, eller öbüründe.'],
      ['yusuf', 'Yağsız yazıyorum. Altına da bir kaktüs çizerim. Kimse anlamaz, sen anlarsın.'],
      ['sarp', 'Kaktüs. Tamam. Bütçe’ye selam söyle.'],
      [N, 'Sarp saatine bakıyor. “Gitmem lazım” diyor. Kapıda duruyor, cebinden kravatını çıkarıp takıyor. Bir zırh daha. “Pazartesi gece” diyor. “Camdan bakarsın, değil mi?” Sonra koşarak gidiyor, yağmurun altında, ceketi hâlâ kolunda.'],
      [N, 'Yusuf bir süre kapıya bakıyor. Sonra sana dönüyor. “Hocam” diyor. “On iki latte için iki kişi lazım. Tepsiler ağır. Bir de önlüğün var artık.” Gülmüyor. Ciddi.'],
      [N, 'Siyah önlük, tezgâhın üstünde, katlanmış. Yusuf’un verdiği. Pazartesi gece on bir. Bir tepsi kahve. Yirmi üçüncü kat. Bunu düşünmek bile kalbini hızlandırıyor. Ama düşünüyorsun.']],
      next: 'g8sohbet' },

    h4: { set: 'iskele', mood: 'yagmur', on: ['deniz'], lines: [
      [N, 'Kadıköy iskelesi. Yağmur yandan geliyor, Maslak yağmuru gibi ama tuzlu. Martılar çatıların altına sığınmış. Deniz saat kulesinin altında, şemsiyesiz, kapüşonlu.'],
      [N, 'Şemsiyeyi unuttun. Deniz söylemişti. Unuttun. Deniz şemsiyesiz sana bakıyor ve “tabii ki” der gibi başını sallıyor.'],
      [N, 'Vapurda yazdığın “unuttum, ıslanırız” Deniz’in yüzünde duruyor. Kızgın ama dudağının ucu kıpırdıyor.', 'g8_deniz_yumusak'],
      [N, 'Vapurdaki mesajlarına Deniz “tamam” bile yazmamıştı. Kızgınlığını iskeleye kadar taşımış, kapüşonun altında.', 'g8_deniz_sert'],
      ['deniz', 'Pınar Hanım’ın teklifi. Orhan Bey’in şartı. Yusuf’un kaporası. Eda’nın kapanışı. Nermin Hanım’ın arabulucusu. Bir de Bodrum. Bütün bunlar aynı haftada. Ben artık takip edemiyorum.'],
      [N, 'Deniz kapüşonunu çıkarıyor. Saçları ıslanıyor. Umursamıyor. Deniz iç mimar ama yağmurda bir bina gibi duruyor. Taşıyıcı.'],
      ['deniz', 'Bugün Yusuf’a elli bin verdin. Kıdemden. Bana sormadan. Kira beş Aralık’ta. Kart borcu. Annemin kırk bini. Bir de Fırat varken, maaş varken, sen bir kafeye kapora veriyorsun.', 'kafe_kapora'],
      ['deniz', 'Yusuf’a hayır dedin. İyi. Mantıklı. Ama yüzün. Yüzün bütün gün düştü. Ben yüzünü tanırım. Mantıklı olan şey seni mutsuz ediyorsa, mantık neye yarar?', 'kafe_hayir2'],
      ['deniz', 'Yusuf’a beni sor dedin. Bana. Bizim paramız dedin. Bu güzeldi. Ama şimdi ben de bilmiyorum. Kafe mi? Fırat mı? Sen bana söyle, ben sana söyleyeyim. Aynı anda.', 'kafe_deniz'],
      [N, 'Deniz’in sesi titremiyor ama çok hızlı konuşuyor. Deniz hızlı konuşursa, uzun zamandır içinde tutuyordur. Bu cümleleri bütün gün kafasında ölçmüş, kesmiş, birleştirmiş. Bir iç mimar gibi.'],
      [N, 'Bir vapur yanaşıyor. Motorların sesi her şeyi bastırıyor. Görevli halatı atıyor, “Karaköy! Karaköy!” diye bağırıyor. Deniz bağırmıyor. Deniz vapur sesinin bitmesini bekliyor.'],
      ['deniz', 'Ben Bodrum’u reddettim bugün. Patronuma söyledim. Gitmiyorum. Sana söylemedim çünkü sen “git” demiştin. Ama ben senin “git”ini kabul edemedim. Burada olmam lazım. Bu kış.', 'deniz_yuru'],
      ['deniz', 'Ben Bodrum’u reddettim bugün. Sen “kal” dedin, ben de kaldım. Ama içimde bir şey kırıldı. Senin suçun değil. Benim seçimim. Ama kırıldı. Bilmeni istedim.', 'deniz_dur'],
      [N, 'Deniz Bodrum’u bırakmış. Senin için. Ya da ikiniz için. Bir otelin üç ayı, bir kafenin elli bini, bir Fırat’ın yedi Aralık’ı. Bu şehirde her şey bir şeyin karşılığında.'],
      [N, 'Bir adam iskelenin bankında oturuyor, elinde bir poşet, poşette ekmek. Martılara atıyor. Martılar yağmurda bile geliyor. Martılar bu şehirde hiçbir şeyden ama hiçbir şeyden korkmaz. Ne yağmurdan, ne direktörden.'],
      [N, 'Yağmur hızlanıyor. İskelenin çatısından su şırıl şırıl akıyor. Bir simitçi tablasını naylonla kapatıyor. Deniz sana bakıyor. Gözleri kırmızı. Yağmurdan mı, değil mi, bilemiyorsun.'],
      ['deniz', 'Bir şey söyle. Ama gerçek bir şey. Bu sefer ne istediğini söyle. Sadece ne yapacağını değil.']],
      sure: 10,
      ipucu: 'Bir kavgada ne söylediğin değil, kavgadan sonra kimin yanında yürüdüğün önemlidir.',
      choices: [
        { t: '“Fırat. Güvenli. Kira, kart, annenin parası. Önce bunları kapatalım.”', to: 'h4b', set: 'kavga_firat' },
        { t: '“Kafe. Biliyorum delice. Ama altı yıldır ilk defa bir sabah uyanmak istiyorum.”', to: 'h4b', set: 'kavga_kafe', guven: { yusuf: +1 } },
        { t: 'Bir şey söyleme. Deniz’in ıslak saçlarını alnından çek.', to: 'h4b', set: 'kavga_sus', varsayilan: true }] },

    h4b: { set: 'iskele', mood: 'yagmur', on: ['deniz'], lines: [
      [N, 'Deniz başını sallıyor. “Fırat” diyor. Sonra bir daha: “Fırat.” Sanki kelimeyi tadına bakıyor. Tadı tuzlu. Yağmurdan. “Peki ya Hakan?” diyor. “Orhan Bey’in şartı? Davayı kapatırsan Hakan kazanır.”', 'kavga_firat'],
      [N, 'Deniz bir süre bir şey demiyor. Sonra gülmeye başlıyor. Yağmurun altında. Kahkahayla. “Altı yıldır ilk defa” diyor. “Altı yıldır her sabah alarmla uyandın, ben de seninle uyandım. Hiç uyanmak istemedin. Biliyordum.”', 'kavga_kafe'],
      [N, 'Deniz’in saçlarını alnından çekiyorsun. Islak, soğuk. Deniz gözlerini kapatıyor. Bir şey demiyor. Ama omuzları iniyor. Bazen bir el bir cümleden fazlasını söyler.', 'kavga_sus'],
      [N, 'Bir vapur daha yanaşıyor. Görevli yine bağırıyor. Bu sefer “Beşiktaş! Beşiktaş!” Hakan Bey’in vapuru. Üç hafta önce o vapurda bir cümle duydun. Şimdi o vapur boş, yağmurda sallanıyor.'],
      [N, 'Bir çocuk annesinin elinden kurtulup bir su birikintisine atlıyor. Annesi bağırıyor. Çocuk gülüyor. Islanmak, çocukken bir zaferdir. Büyüyünce bir kaza. Deniz çocuğa bakıp gülümsüyor. İlk gülümseme bu akşam.'],
      [N, 'Deniz’in gülümsemesi uzun sürmüyor ama yeter. Bir an. Bu ayın bütün “konuşmamız lazım”larının arasında bir an, bir su birikintisi, bir çocuk.'],
      [N, 'Deniz’in telefonu titriyor. Bakıyor. Annesi. Gönül Hanım. Açmıyor. Mesaj yazıyor: “Sonra anne.” Herkes annesine “sonra” diyor bu ay.'],
      [N, 'Yağmur durmuyor. Deniz’le aranızda bir metre var. Ya da bir adım. Ya da bir şemsiye, eğer getirseydin. Ama getirmedin.']],
      ipucu: 'Yağmurda yan yana yürümek de bir cevaptır. Ayrı yürümek de.',
      choices: [
        { t: 'Bir adım at. Deniz’e sarıl. İkiniz de ıslanın.', to: 'h5', set: 'yagmur_saril', guven: { deniz: +1 } },
        { t: '“Sen git, ben biraz yürüyeceğim.” Ayrı eve dönün.', to: 'h5', set: 'yagmur_ayri', guven: { deniz: -1 } }] },

    h5: { set: 'ev', on: ['eda', 'deniz?yagmur_saril'], lines: [
      [N, 'Sarılıyorsun. Deniz’in kapüşonu kayıyor, saçları yüzüne yapışıyor. İkiniz de sırılsıklam. Bir simitçi naylonun altından size bakıp gülümsüyor. Kadıköy iskelesinde, yağmurda, iki kişi, bir şemsiye eksik.', 'yagmur_saril'],
      [N, 'Eve yürüyorsunuz. Yan yana. Bahariye’den. Vitrinlerdeki yılbaşı süsleri yağmurda bulanık. Deniz bir ara “şemsiyeyi bir daha unutma” diyor. “Unutmam” diyorsun. İkiniz de biliyorsunuz ki unutacaksın.', 'yagmur_saril'],
      [N, 'Deniz vapura biniyor. Karaköy’e. Annesine gidecek bu gece. “Bir gece” diyor. “Düşünmem lazım.” Sen Hasanpaşa’ya doğru yürüyorsun. Yağmurda. Tek başına. Üç haftadır ilk defa gerçekten tek başına.', 'yagmur_ayri'],
      [N, 'Eve geliyorsun. Islak, soğuk. Deniz’in yapışkan notlu duvarı karanlıkta. Kapı zili. Eda. Elinde bir şişe şarap ve bir pizza kutusu. “Kapanışa provadır” diyor. “Pizza.”'],
      [N, 'Eda montunu çıkarıyor, duvara bakıyor. Yapışkan notlara. Uzun uzun. “Bu ne?” diyor. “Deniz yaptı” diyorsun. Eda başını sallıyor. “Bu Deniz benim tipim” diyor.'],
      ['eda', 'Bak. Pazartesi gece. Kapanış. Hakan bütün ekibi tutuyor. Ben finanstan oradayım, kapanış rakamlarını ben onaylıyorum. Sarp sistemde. Ben ekranda. Her şeyi göreceğim.'],
      ['eda', 'Bir şey yapabilirim. Kasım listesini. Girilen altmış sözleşmeyi. Saat saat. Sistemden bir rapor. Benim yetkim var. Bir tık. Ama tık benim adımla olur. Hukuk görür. Ben de sen olurum.', 'delil_iptal'],
      ['eda', 'Bir şey daha. Yazıcının çekmecesinde bir şey buldum bugün. Kimse almamış. Q3 iptal listesi. Eylül. Kırk bir satır. Biri basmış, unutmuş. Belki Hakan. Belki Sarp. Çantamda.', '!delil_iptal'],
      [N, 'Eda çantasını açmıyor. Sadece elini çantanın üstüne koyuyor. Çantanın içinde bir kâğıt var. Kırk bir satır. Senin kırmızın değil, ama aynı rakamlar.', '!delil_iptal'],
      [N, 'Eda şarabı açıyor. İki bardak. Birini sana uzatıyor. Kendi bardağına bakıyor ama içmiyor. Eda içmeden önce düşünür. Finansçı.'],
      [N, 'Eda Bütçe’ye bakıyor. “Bu kaktüs hâlâ yaşıyor mu?” diyor. “Altı yıl masanda ölmedi, iki ayda evde ölür sanıyordum.” Bütçe pencerenin kenarında, bir dikenini Eda’ya doğrultmuş gibi. Yaşıyor.'],
      ['eda', 'Benim de kiram var. Biliyorsun. Bunu çok söyledim. Ama bugün bir şey düşündüm. Ben altı yıl bordroyu gördüm, kimseye söylemedim. Kiram yüzünden. Kira hep vardı. Ben hep sustum. Ne zamana kadar?']],
      ipucu: 'Eda bir şey teklif ediyor. Kabul etmek Eda’yı senin yanına koyar. Reddetmek Eda’yı korur. İkisi de bir tür sevgi.',
      choices: [
        { t: '“Kasım listesini al. Pazartesi gece. Ama sadece güvendeysen.”', to: 'h6', set: 'eda_kasim', guven: { eda: +1 }, if: 'delil_iptal', adim: 'm8_yan.eda' },
        { t: '“O kâğıdı ver Eda. Çantandaki.”', to: 'h6', set: 'eda_iptal', delil: 'iptal', guven: { eda: +1 }, if: '!delil_iptal', adim: 'm8_yan.eda' },
        { t: '“Hiçbir şey alma. Senin kiran, senin hayatın. Bende yeterince var.”', to: 'h6', set: 'eda_koru', adim: 'm8_yan.eda' }] },

    h6: { set: 'ev', on: ['eda'], lines: [
      [N, 'Eda başını sallıyor. “Pazartesi” diyor. “Gece on bir civarı. Pizza geldikten sonra. Herkes pizzaya bakarken.” Pizzadan bir dilim alıyor. Kapanışa prova, gerçekten.', 'eda_kasim'],
      [N, 'Eda çantasını açıp katlanmış bir kâğıt çıkarıyor. A4. Biraz buruşuk. Kırk bir satır, iki sütun. Tarih ve durum. Otuz sekiz “iptal.” Senin kafandaki rakamlar şimdi elinde. Kâğıt sıcak, Eda’nın çantasından.', 'eda_iptal'],
      [N, 'Kâğıdı alıyorsun. Eda “benden çıkmadı” diyor. “Yazıcıdan çıktı. Ben sadece taşıdım.” Sonra şarabından ilk yudumu alıyor. Büyük bir yudum.', 'eda_iptal'],
      [N, 'Eda bir süre sana bakıyor. Sonra gülüyor, hafifçe. “Beni koruyorsun” diyor. “Sarp’ı da korudun. Herkesi koruyorsun. Seni kim koruyacak?” Cevap vermiyorsun. Eda pizzanın kutusunu kapatıyor.', 'eda_koru'],
      [N, 'Eda duvara bir yapışkan not daha ekliyor. Sarı. Kendi el yazısıyla: “Eda. Altı yıl sustu. Pazartesi susmayacak.” Sonra notun köşesine küçük bir kalp çiziyor. Eda kalpleri sadece bordroda “yıllık izin onaylandı” görünce çizer.', 'eda_kasim'],
      [N, 'Eda duvara bakıp bir süre bir şey söylemiyor. Sonra “Deniz bu duvarı çerçeveletsin” diyor. “Kazanırsan salona, kaybedersen tuvalete. Kaybedersen ben de gelirim, tuvalette beraber bakarız.”'],
      [N, 'Eda’ya Sarp’ın on iki lattesini anlatıyorsun. Eda pizzayı ağzında unutuyor. “Yusuf mu getirecek?” diyor. “Gece on birde? Yirmi üçe?” Sonra gözleri parlıyor. Bir dedikodu servisi, en büyük haberini sezmiş.'],
      [N, 'Saat on. Eda gidiyor. Kapıda duruyor. “Pazartesi gece” diyor. “Camdan bak.” Merdivenden iniyor. Cevdet Bey’in kapısı aralanıyor, kapanıyor. Cevdet Bey Eda’yı da gördü. Apartman bir kişiyi daha tanıdı.'],
      [N, 'Pizzanın son dilimi kutuda kalıyor. Kimse almıyor. Son dilim her zaman kalır. Bir ofis kuralı, evlere de taşınmış. Altı yılın en kalıcı alışkanlığı belki de bu: son dilime kimse dokunmaz.'],
      [N, 'Telefon. Saat on bir. Annen. Bu saatte? Annen haberlerden sonra arar, on birde aramaz. Bir şey mi oldu? Açıyorsun.'],
      [N, 'Annen değil. Baban. Babanın sesi. Annenin telefonundan. Baban telefonda konuşmaz. Kırk yıl fabrikada makine sesinin içinde konuştu, telefon ona fazla sessiz gelir. Ama bu gece arıyor.'],
      [N, '“Annen uyudu” diyor. “Ben uyuyamadım. Senin şu iş. Annen anlattı. Fırat mı, kahve mi, mahkeme mi. Annen kafası karışık. Benimki de.”'],
      [N, 'Babanın sesi yorgun ama net. Telefona çok yakın konuşuyor. Makine sesinin içinde konuşmaya alışmış biri, sessizlikte bile bağırır gibi konuşur. Ama bu gece fısıldıyor.'],
      [N, 'Baban bir süre susuyor. Telefonun öbür ucunda bir çaydanlık sesi. Gece on birde baban çay demliyor. Uyuyamayınca çay demler. Hep öyleydi.'],
      [N, '“Ben kırk yıl aynı fabrikada çalıştım” diyor. “Dokuma. Bir gün ustabaşı dedi ki, şu kumaşlar ikinci kalite ama birinci diye yazacağız. Ben yazmadım. Beni üç ay gece vardiyasına verdiler. Üç ay. Sonra ustabaşı gitti. Ben kaldım.”'],
      [N, 'Baban bu hikâyeyi hiç anlatmadı. Otuz yıl. Bu gece, gece on birde, annenin telefonundan anlatıyor. Bir çaydanlık ötüyor arkada. Baban çaydanlığı kapatmıyor.'],
      [N, '“Neyse” diyor baban. “Senin işin başka. Sen bilirsin. Ama bir şey sor bana. Bir şey sorarsan söylerim. Sormazsan da kapatırım, uyurum.”']],
      ipucu: 'Bir babanın kırk yılda bir anlattığı hikâyenin bir sorusu vardır. Sen ona hangi soruyu sorarsan, o gece onu düşünür.',
      choices: [
        { t: '“Baba. Bir kafe açsam? Kahve. Küçük bir yer. Deli mi olurum?”', to: 'h7', set: 'baba_kafe', guven: { anne: +1 } },
        { t: '“Baba. Fırat’ı alsam? Güvenli. Ama davayı bırakmam lazım.”', to: 'h7', set: 'baba_firat' },
        { t: '“Baba. Sen olsan ne yapardın? Benim yerimde?”', to: 'h7', set: 'baba_sor', guven: { anne: +1 } }] },

    h7: { set: 'ev', mood: 'gece', on: ['deniz?yagmur_saril'], lines: [
      [N, 'Baban gülüyor. Telefonda ilk defa babanın gülüşünü duyuyorsun. Kısa, öksürük gibi. “Kahve mi?” diyor. “Ben çaycıyım. Ama annen kahve sever. Annenin kahvesini yapacak bir yer olsa, ben her sabah giderdim.”', 'baba_kafe'],
      [N, 'Baban bir süre susuyor. “Güvenli” diyor. “Fabrika da güvenliydi. Kırk yıl. Güvenli bir yer seni güvende tutmaz. Sadece seni orada tutar.” Sonra “ama kira da var” diyor. “Kira da gerçek.”', 'baba_firat'],
      [N, 'Baban uzun süre susuyor. Çaydanlık ötmeyi bırakıyor. “Ben ikinci kalite yazmadım” diyor. “Üç ay gece vardiyası. Sonra kaldım. Sen de yazma. Ne yazmayacaksan onu yazma. Gerisi gelir.”', 'baba_sor'],
      [N, 'Telefon kapanıyor. Baban “iyi geceler” demiyor. Baban hiç demedi. Sadece “hadi” der. Bu gece de “hadi” dedi. Ama sesi farklıydı. Bir hikâye anlatmış bir adamın sesi.'],
      [N, 'Deniz yanına geliyor, kurulanmış, pijamalı. “Kimdi?” diyor. “Babam” diyorsun. Deniz kaşlarını kaldırıyor. Deniz babanın sesini sekiz yılda üç kere duydu. “Ne dedi?” “Bir hikâye anlattı.”', 'yagmur_saril'],
      [N, 'Ev boş. Deniz annesinde. Bir mesaj atıyor gece yarısı: “Uyudun mu?” Yazıyorsun: “Hayır.” Cevap: “Ben de. Yarın dönüyorum. Ayrı uyumak saçma.” Bir kalp. Küçük. Ama kırmızı.', 'yagmur_ayri'],
      [N, 'Cumartesi böyle geçiyor. Pazar da. Bir hafta sonu, iki gün, ama her saati bir hafta gibi. Cumartesi sabah Hasanpaşa pazarına gidiyorsun. Annenin fotoğrafını çektiği pazar. Maydanoz alıyorsun. Annene fotoğraf atıyorsun. Kulak yok bu sefer.'],
      [N, 'Pazar öğlen Yusuf bir fotoğraf atıyor. On iki tane kâğıt bardak değil, on iki ince belli bardak, tepsiye dizilmiş. “Prova” yazmış. “Ama bardakla götürmem lazım, kâğıt bardak bizim tarzımız değil. Kırılırsa kırılsın, hocam, biz de kırılırız zaten.”'],
      [N, 'Pazar akşam Nermin Hanım’dan kısa bir mesaj: “Çarşamba saat dokuzda büroda ol. Her şeyi bir daha konuşacağız. Pazartesi gece bir şey yapma. Bir şey yapacaksan bana sormadan yapma. N.” Nermin Hanım bir şey seziyor. Avukatlar sezer.'],
      [N, 'Pazar gecesi. Yarın otuz Kasım. Pazartesi. Kapanış gecesi. İki gün sonra arabulucu. Beş gün sonra kira. Yedi gün sonra Fırat. Takvim bir şelale gibi akıyor, Pazartesi.xlsm gibi.'],
      [N, 'Buzdolabının kapağında annenin tarhana kavanozu. Kapağında “Sınavdan önce.” Bir kaşık kalmış. Son kaşık. Yarın değil, çarşamba için saklıyorsun. Arabulucu bir sınav. Annen de öyle derdi.'],
      [N, 'Kıdem hesabına bakıyorsun. Kart borcu, kira, kapora ya da kapora değil. Rakam her seferinde biraz daha küçük. Bir hesap makinesi gibi düşünüyorsun ama kalbin hesap makinesi değil. Kalbin bir kafe saati: yedi dakika geri.']],
      next: 'g8sira' },

    h7b: { set: 'ev', mood: 'gece', on: ['deniz?yagmur_saril'], lines: [
      [N, 'Takvimin köşesinde küçük bir yıldız. Kimin çizdiğini hatırlamıyorsun. Sen çizdin.', 'm8_hafta'],
      [N, 'Telefon titriyor. Mail. Gönderen: Av. Kerem Sayın. Konu: “Nihai Teklif.” Kibar, kısa, kalın harfli bir mail.'],
      [N, 'Takvimde iki Aralık’ın kutusu zaten dolu. Kerem’in maili oraya sığmıyor, kenara taşıyor.', 'g8_takvim'],
      [N, 'Takvimde iki Aralık’ı perşembeye yazmışsın. Kerem’in maili düzeltiyor: çarşamba. Avukatlar tarihi şaşırmaz.', 'g8_takvim_karisik'],
      [N, '“Müvekkil şirket, iki Aralık tarihli toplantıda imzalanmak kaydıyla, dört brüt maaş iyi niyet ödemesini kabul etmektedir. Teklif, gizlilik ve karşılıklı ibra hükümlerini içermektedir. Bu teklif nihaidir.”'],
      [N, 'Dört maaş. Gizlilik. Karşılıklı ibra. Yani: dört maaş al, bir daha hiçbir şey söyleme, hiçbir şey sorma. Nihai. Nermin Hanım ne demişti? Son teklif hiçbir zaman son değildir. Ta ki gerçekten son olana kadar.', 'alti_maas'],
      [N, 'Dört maaş. Gizlilik. Karşılıklı ibra. Yani: al, sus, unut. Hakan Bey vapurda üç demişti. Kerem dört diyor. Hakan Bey’in sessizliği her hafta bir maaş daha pahalı.', '!alti_maas'],
      [N, 'Bir mesaj daha. WhatsApp. Sarp. Gece on bir on dört. Yine. “Yarın gece. Liste masamda. Altmış isim. Ne yaparsam yapayım, sana yazacağım. Uyuyamıyorum. Sen de uyuma.”'],
      [N, 'Sarp “sen de uyuma” diyor. Uyumuyorsun zaten. Pencerede Bütçe. Dışarıda yağmur dinmiş, sokak lambası parlıyor, kaktüsün gölgesi duvara, yapışkan notların üstüne düşüyor. Yarın gece Kristal Kule’nin yirmi üçüncü katında ışıklar sabaha kadar yanacak.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kapanış Gecesi. Otuz Kasım. Hakan Bey on iki pizza söylüyor, Yusuf on iki latte. Bir tepsi kahve, bir siyah önlük ve yirmi üçüncü kata çıkan bir asansör. Sarp’ın parmağı bir tuşun üstünde. Ve gece yarısı, telefonunda yazılmış ama gönderilmemiş bir paylaşım.' },

    // Mini oyun (sıra): önündeki haftayı buzdolabındaki takvime diz.
    g8sira: { set: 'ev', mood: 'gece', lines: [
      [N, 'Buzdolabının kapağına boş bir takvim yaprağı yapıştırıyorsun. Deniz’in yapışkan notlarından beş tane kalmış.'],
      [N, 'Pazartesi kapanış. Çarşamba sabahı Nermin Hanım. Kira beşinde. Fırat yedisinde. Hepsi kafanda, hiçbiri yerinde.']],
      ipucu: 'Nermin Hanım’ın bürosu masadan önce, aynı sabah. Kira cumartesi, Fırat pazartesi. Kapanış hepsinden önce.',
      oyun: { tur: 'sira', soru: 'Notları takvime diz. Pazartesiden başla.', hata: 2,
        kartlar: ['Yusuf’un on iki lattesi, yirmi üçüncü kat', 'Nermin Hanım’ın bürosu, sabah dokuz', 'Levent Bey’in çayı, oda dört', 'Cevdet Bey’in kapısında kira zarfı', 'Fırat’ın turnikesi, ilk gün'],
        sonucMetni: { dogru: 'Beş not, beş kutu. Takvim bir şelale gibi değil, bir merdiven gibi duruyor.', yanlis: 'Kira Fırat’tan sonraya kaydı. Cevdet Bey bunu görse sulama kabını bırakırdı.' } },
      choices: [
        { t: 'Haftayı takvime dizdin.', to: 'g8sira_iyi', sonuc: 'dogru', set: 'g8_takvim', adim: 'm8_hafta.takvim' },
        { t: 'Takvim karıştı.', to: 'g8sira_kotu', set: 'g8_takvim_karisik' }] },

    g8sira_iyi: { set: 'ev', mood: 'gece', lines: [
      [N, 'Geri çekilip bakıyorsun. Çarşambanın kutusu en kalabalığı. Pembe bir notun yanına bir nane şekeri yapıştırıyorsun, bantla.'],
      [N, 'Tarhana kavanozu takvimin altında. “Sınavdan önce.” İkisi aynı haftayı gösteriyor.']],
      next: 'h7b' },

    g8sira_kotu: { set: 'ev', mood: 'gece', lines: [
      [N, 'Notlar birbirinin üstüne binmiş. Kira zarfı Fırat’ın turnikesinin altında kalmış. Düzeltmeye üşeniyorsun.'],
      [N, 'Buzdolabının motoru çalışıyor, kapak titriyor. Bir not yere düşüyor. Almıyorsun.']],
      next: 'h7b' }
  }
};
