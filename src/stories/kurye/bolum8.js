import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 8: "Uygulamayı Kapat"
// Mekânlar: resmi_daire (karakol), ofis (Kapıda plazası), sokak (Mecidiyeköy eylemi), kafe (Lezzet Durağı).
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   ifade_el / ifade_rauf / ifade_sus            Saadet Hanım ifade verirken
//   sali_mutfak / sali_sokak / sali_balkon       salı günü senin yerin (9. bölüm)
//   burak_is / burak_ret2 / burak_pazarlik       Burak'ın "daha büyük" teklifi (burak_is: karanlık yol)
//   kapicik_dans / kapicik_konus / kapicik_kamera   eylemde Kapıcık kostümü
//   kamera_kol / kamera_hakan / kamera_askiya (if burak_is) / kamera_sigorta (if burak_pazarlik)   canlı yayında
//   burak_bozuldu: Burak'la sözleşmeyi imzalayıp kamerada sözünü bozdun
//   mert_soz / mert_omuz (kutlama_mert), selin_soz / selin_limon (kutlama_selin)
//   kutlama_mert / kutlama_selin / kutlama_santral   eylem gecesi Lezzet Durağı'nda
//   hesap_itiraz / hesap_koop / hesap_sus        cumartesi: hesabın

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g8soguk (dört yüz ekran); görev k8_kapat, yan k8_yan.
//   h0 süreli karar (varsayılan ifade_sus). g8sira (sıra): Hülya'nın kurallarıyla salı planı -> g8_plan_tam / g8_plan_yok (h0c'de anılır).
//   h0c'de Saadet, h0d'de annen sahnede. g8ara (ara): perşembe gecesi santralde cuma için üç şey -> g8_santral_hazir / g8_santral_eksik (h2, h4).
//   g8sohbet (sohbet): cuma öğleden sonra Burak yazıyor -> g8_burak_mesafe / g8_burak_yakin (h1'de anılır). h2'de 6. bölümün g6_karsi_bonus'u.
export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Volkan’a “pazartesi beraber karakola gidelim” dedin.', 'volkan_birlikte'],
    ['Volkan’a “bekle” dedin. Kanalı sessize aldı.', 'volkan_bekle'],
    ['Volkan Esra’ya söyledi. Esra “polise gitsin” dedi.', 'volkan_esra'],
    ['Hülya Komiser üç şey istedi: mağdur, kurye, ses.'],
    ['Cemo’nun kurallarıyla cuma akşamını sıraladın.', 'g7_plan_tam'],
    ['Burak’tan kişisel bir not: “Cuma saat yedide ofise gel. Kimseye söyleme.”']],
  gorevler: [
    { id: 'k8_kapat', ad: 'Ekranlar kararsın', alt: 'Çarşamba ifade, perşembe santral, cuma sekizde dört yüz ekran.',
      adimlar: [{ id: 'saadet', ad: 'Saadet Hanım’ın yanında dur' }, { id: 'plan', ad: 'Salı planını sırala' }, { id: 'santral', ad: 'Santrali cumaya hazırla' }, { id: 'burak', ad: 'Burak’a kapıyı aralık bırakma' }], gerek: 3,
      odul: { set: 'k8_kapat', not: 'Santralin mandallı ipine bir kâğıt daha takıldı. Üstünde tek kelime: “Sekiz.”' } },
    { id: 'k8_yan', ad: 'Kapıcık', yan: true, alt: 'Kostümün içinde biri var. Gece bir de kutlama.',
      adimlar: [{ id: 'kapicik', ad: 'Kapıcık’la bir şey yap' }, { id: 'kutlama', ad: 'Gecenin sonunu birine ayır' }],
      odul: { not: 'Tuba kristal kürenin yanına küçük bir Kapıcık çizdi. Kanatlı.' } }],
  nodes: {
    g8soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Köprünün altında dört yüz motor. Farlar yanık, motorlar kapalı.'],
      [N, 'Biri “Şimdi” diye bağırıyor. Ekranlar birer birer kararıyor. Ters bir yıldız yağmuru.'],
      [N, 'O bağırıştan iki gün önce bir karakol koridorunda biri yüze kadar sayıyor.']],
      next: 'h0' },

    h0: { set: 'resmi_daire', bolum: 'Bölüm 8 · Uygulamayı Kapat', on: ['saadet', 'hulya'], lines: [
      [N, 'Çarşamba sabahı, on. Saadet Hanım karakolun koridorunda, plastik bir sandalyede oturuyor. Lacivert elbise. Elinde çantası, çantanın içinde bir mendil, bir gözlük, bir de buzdolabındaki not.'],
      [N, 'Sen yanındasın. Alçılı kolun babanın lacivert gömleğinden dikilmiş askıda. Saadet Hanım askıya bakıyor. “Güzel” diyor. “Annen mi dikti? Çizgileri eşit.”'],
      [N, 'Cengiz de yanında. Ankara’yı bir hafta bekletiyor. Takım elbisesini çıkarmış, bir kazak giymiş. Halasının elini tutuyor. Saadet Hanım elini çekmiyor.', 'cengiz_kal'],
      [N, 'Cengiz de yanında. Halası anlatmıştı ona her şeyi, çay masasında. Şimdi Cengiz bir not defteri tutuyor. Bürokrat alışkanlığı. Her şeyi yazıyor.', 'cengiz_saadet'],
      [N, 'Cengiz Ankara’ya döndü. Pazar akşamı otobüsü vardı. Saadet Hanım ona hâlâ bir şey söylemedi. Koridorda yalnızca sen varsın. Bir de Pamuk’un tüyleri, elbisesinin eteğinde.', 'cengiz_git'],
      [N, 'Hülya Komiser kapıyı açıyor. “Saadet Hanım?” diyor. Saadet Hanım kalkıyor. Sana bakıyor. Gel mi diyor, kal mı, belli değil. Ama elini koluna takıyor. Girersen birlikte gireceksiniz.'],
      [N, 'Oda küçük. Masa, iki sandalye, bir bilgisayar, kaktüs. Hülya Komiser yavaş konuşuyor. Bir öğretmene konuşur gibi. Belki gerçekten bir öğretmenle konuştuğunu biliyor.'],
      ['hulya', 'Saadet Hanım, en baştan anlatın. Acele yok. Çay da var. Kötü çay ama sıcak.'],
      [N, 'Saadet Hanım anlatmaya başlıyor. Gece birde gelen arama. Telsiz sesi. Terör örgütü. Banka. Memur kızın üç kere “emin misiniz” demesi. Şifre. Ankara. Gardırobun üst rafı.'],
      [N, 'Sesi bir yerde kırılıyor. Rauf’un bileziklerini anlatırken. Bin dokuz yüz seksen yedi. Seksen sekiz. Saymaya başlıyor ve duramıyor. Seksen dokuz. Doksan. Doksan bir.'],
      [N, 'Hülya Komiser yazmayı bırakıyor. Bekliyor. Saadet Hanım sayıyor. Elleri dizlerinin üstünde, parmakları her yılda bir kıpırdıyor. Doksan iki. Doksan üç.'],
      [N, 'Hülya Komiser’in bilgisayarının ekranında bir ekran koruyucu dönüyor: bir kız çocuğu, bir kaktüs tutuyor. Hülya Komiser ekrana bakmıyor. Saadet Hanım’a bakıyor. Bu odada yirmi yıldır kaç kişi saydı, bilmiyorsun.'],
      [N, 'Sen yanındasın. Bir şey yapabilirsin. Ya da hiçbir şey yapmamak da bir şeydir.']],
      sure: 10,
      ipucu: 'Bir kadın bir ömrü sayarken yanında durmanın birkaç yolu var. Hangisi onu bu odada tutar, hangisi saymayı durdurur; ikisi aynı şey değil.',
      choices: [
        { t: 'Elini tut. Saymayı onunla birlikte sürdür. “Doksan dört.”', to: 'h0b', set: 'ifade_el', guven: { saadet: +2 }, adim: 'k8_kapat.saadet' },
        { t: '“Rauf Bey bu odada olsaydı ne derdi Saadet Hanım?”', to: 'h0b', set: 'ifade_rauf', guven: { saadet: +1 }, adim: 'k8_kapat.saadet' },
        { t: 'Hiçbir şey deme. Bekle. Bitmesine izin ver.', to: 'h0b', set: 'ifade_sus', guven: { saadet: +1 }, adim: 'k8_kapat.saadet', varsayilan: true }] },

    h0b: { set: 'resmi_daire', on: ['saadet', 'hulya'], lines: [
      [N, 'Saadet Hanım’ın elini tutuyorsun. Sağ elinle, alçısız elinle. “Doksan dört” diyorsun. O “Doksan beş” diyor. Sen “Doksan altı.” Birlikte iki bin on ikiye kadar sayıyorsunuz. Hülya Komiser kalemini masaya bırakmış, gözleri başka yerde.', 'ifade_el'],
      [N, 'Saadet Hanım duruyor. Gözlüğünü çıkarıyor. Siliyor. Takıyor. “Rauf” diyor, “derdi ki matematikte hata utanılacak bir şey değil. Hatayı saklamak utanılacak şey.” Sonra Hülya Komiser’e dönüyor. “Yazın. Devam ediyorum.”', 'ifade_rauf'],
      [N, 'Saadet Hanım iki bin on ikiye kadar sayıyor. Son yılda duruyor. Derin bir nefes. “Otuz sekiz olması lazımdı” diyor. “Yirmi dokuz var. Hiç olmazsa yirmi dokuz kalsın.” Hülya Komiser başını sallıyor. “Kalacak” diyor.', 'ifade_sus'],
      [N, 'İfade bitiyor. Saadet Hanım imzalıyor. Kırk yıl öğrenci karnesi imzalamış bir el. İmzası düzgün, eğik, sonunda küçük bir kıvrım.'],
      [N, 'Hülya Komiser ifadeyi yazıcıdan çıkarıyor. Yazıcı üç kere sıkışıyor. Hülya Komiser yazıcıya bir yumruk atıyor. Yazıcı çalışıyor. “Devletin teknolojisi” diyor. Saadet Hanım ilk defa gülüyor bu odada.'],
      ['hulya', 'Şimdi plan. Salı saat üç. Siz her şeyi normal yapacaksınız. Savcı aradığında “peki efendim” diyeceksiniz. Bankadan gelen paranın yerine bizim hazırladığımız zarfı vereceksiniz. İçinde işaretli kâğıt. Bileziklerin yerine bizim kutumuz.'],
      ['hulya', 'Görevli gelecek, şifre diyecek, alacak, gidecek. Biz izleyeceğiz. Gri araca kadar. Gri araçtan da nereye giderse oraya kadar. Zincirin başına kadar.'],
      ['saadet', 'Ya görevli içeri girerse? Ya bir şey anlarsa? Ya bana bir şey yaparsa?'],
      ['hulya', 'Yan dairede iki ekibim olacak. Merdivende bir. Sokakta iki araç. Siz kapıyı açacaksınız, zarfı vereceksiniz, kapıyı kapatacaksınız. On saniye.'],
      [N, 'Saadet Hanım sana dönüyor. Bakışı aynı soru: sen nerede olacaksın?'],
      ['hulya', 'Kurye arkadaşımız evde olmamalı. Dolandırıcılar senin yüzünü biliyor. Banka önündeki fotoğraf. Görürlerse operasyon biter. Ama yakında olabilirsin. Nerede olmak istersin?'],
      [N, 'Salı günü saat üçte senin yerin neresi? Saadet Hanım cevabı bekliyor. Hülya Komiser de.']],
      ipucu: 'Salı saat üçte kapıya en yakın yer en tehlikeli yer de olabilir. Saadet Hanım seni görmek isteyecek; dolandırıcılar ise hiç görmemek.',
      choices: [
        { t: '“Mutfakta saklanırım. Kapıdan görünmeyen yerde. Saadet Hanım beni duysun.”', to: 'g8sira', set: 'sali_mutfak', guven: { saadet: +1 } },
        { t: '“Sokakta, santralde olurum. Cemo’nun haritasıyla. Gri aracı ben de izlerim.”', to: 'g8sira', set: 'sali_sokak', guven: { cemo: +1 } },
        { t: '“Karşı apartmanın balkonunda. Komşu teyzenin. Oradan her şeyi görürüm.”', to: 'g8sira', set: 'sali_balkon', guven: { saadet: +1 } }] },

    h0c: { set: 'resmi_daire', on: ['volkan', 'hulya', 'saadet'], lines: [
      [N, 'Hülya Komiser senin sıraladığın planın fotoğrafını çekiyor. “Bunu ekibe atıyorum” diyor. “Kuryeden plan. İlk defa.”', 'g8_plan_tam'],
      [N, 'Hülya Komiser planı kendi baştan anlatıyor, bu sefer yavaş. Kutu, telefon, şifre, teslim, takip. Parmaklarıyla sayıyor.', 'g8_plan_yok'],
      [N, 'Hülya Komiser kabul ediyor. Saadet Hanım bir şey demiyor ama çantasının fermuarını kapatırken eli bir an duruyor. Sonra kapatıyor. Anlaşma imzalandı.'],
      [N, 'Koridora çıkıyorsunuz. Bankta Volkan oturuyor. Yanında genç bir kadın, karnı burnunda. Esra. Elinde bir dosya, dosyanın içinde ultrason fotoğrafları.', 'volkan_birlikte'],
      [N, 'Koridora çıkıyorsunuz. Bankta Volkan oturuyor. Gelmiş. Kendisi. Kimse çağırmadan. Yanında genç bir kadın, karnı burnunda. Esra.', '!volkan_birlikte'],
      [N, 'Esra seni görünce kalkıyor. Zorlanarak. Volkan kolundan tutuyor. Esra sana bakıyor, alçına, askına. Sonra hiçbir şey söylemeden sana sarılıyor. Kısa. Karnı arada.'],
      [N, 'Esra kulağına fısıldıyor: “Ben ona dedim, bu iş kokuyor. Dinlemedi. Sen söyleyince dinledi. Erkekler başkasından duyunca dinler.” Sonra geri çekiliyor, gülümsüyor. Yorgun bir gülüş.'],
      [N, 'Saadet Hanım Volkan’a bakıyor. Volkan Saadet Hanım’a. Hülya Komiser ikisini tanıştırmadı ama ikisi biliyor. Kapının deliğinden bakan göz, kapıyı üç kere çalan el.'],
      ['volkan', 'Teyze. Ben. O perşembe. Ben çaldım kapınızı. Bilmiyordum. Yemin ederim bilmiyordum. Evrak dediler.'],
      [N, 'Saadet Hanım uzun süre bakıyor. Sonra Volkan’ın elini alıyor, avucunu açıyor, içine bir şey koyuyor. Bir akide şekeri. Çantasından çıkarmış.'],
      ['saadet', 'Bilmemek suç değil, evladım. Öğrenmemek suç. Sen öğrendin. Bebeğin ne zaman?'],
      ['volkan', 'Haftaya. Salı.'],
      [N, 'Salı. Herkes susuyor. Salı saat üç. Volkan’ın bebeği, Saadet Hanım’ın kapısı. Aynı gün.'],
      ['hulya', 'Volkan Bey kanalda kalacak. Bize yeni kuryenin, K’nin, kim olduğunu öğrenmeye çalışacak. Ama salı hastanede olacak. Bebeğin yanında. Orası pazarlık konusu değil.'],
      [N, 'Hülya Komiser bunu söyleyip kaktüsünün yanına dönüyor. Esra ona bakıyor. Bir polis bir bebek için pazarlığı reddetti. Esra’nın gözleri doluyor. Sonra gülüyor, karnını tutarak.']],
      next: 'h0d' },

    h0d: { set: 'kafe', on: ['tuba', 'cemo', 'nazmi', 'anne'], lines: [
      [N, 'Perşembe. Lezzet Durağı. Santral. Duvarda Cemo’nun haritası, önünde eski kablolu telefon, yanında bir defter. Minderli sandalyede sen, ya da senin yerinde Tuba. Telefon hiç susmuyor.'],
      ['tuba', 'Mahalle kuryesi, buyurun! Mercimek mi? Kaç kişi? Kedi var mı kapıda? Bir kedi. Tamam, basmayacağız. Adres? Bozkurt Caddesi, numara? Tamam teyzem, yirmi dakika.'],
      [N, 'Tuba ahizeyi kapatıp kâğıdı mandala takıyor. Cemo kâğıdı alıp haritaya bakıyor. “Rahim” diye bağırıyor. Rahim kapıdan giriyor, kâğıdı alıyor, çıkıyor. Bir algoritma. İnsanlı.'],
      [N, 'Ama bazı siparişler bir algoritmayı da, bir insanı da zorlar. Telefon çalıyor. Bir amca: “Bir pide, az pişmiş, ama yanık olsun.” Tuba ahizeyi sana uzatıyor. “Sen mühendissin, sen çöz.”'],
      [N, 'Bir başkası: “Bir çorba, ama kurye oğlan gelsin, geçen sefer gelen. Kıvırcık saçlı. Benim torunum gibi.” Kıvırcık saçlı kim? Rahim. Rahim’in yeni bir babaannesi var artık.'],
      [N, 'Bir başkası: “Kapıda’dan sipariş verdim, gelmedi, siz getirir misiniz?” Tuba ahizeyi kapatıp kahkahayı basıyor. “Biz Kapıda’nın siparişini getirmeyiz teyzem, biz kendi siparişimizi getiririz.” Sonra bir mercimek yazıyor. Kapıda’nın müşterisi mahallenin müşterisi oluyor.'],
      [N, 'Bir başkası: “Ben sipariş vermeyeceğim. Sadece biriyle konuşmak istedim. Bugün kimse aramadı.” Tuba ahizeyi bir an tutuyor. Sonra on dakika konuşuyor. Sonra bir mercimek yazıyor kâğıda, “ikram” diye. Nazmi Usta görüyor. Bir şey demiyor.'],
      [N, 'Annen öğlen geliyor. Elinde bir rulo kumaş. Açıyor. Bir pankart. Dikilmiş. Harf harf. “Uygulamayı kapat, kapıyı aç.” Tuba’nın çizdiği telefon da var, nakışla.'],
      ['anne', 'Dikiş makinesi yirmi yıl bekledi. İlk siparişi bir pankart oldu. Bedava. Ama gelecek sefer ücretli.'],
      ['cemo', 'Teyzem, sen bizim terzimiz misin artık? Kuryelerin terzisi?'],
      ['anne', 'Ben herkesin terzisiyim. Paça, fermuar, pankart. Kim gelirse.'],
      [N, 'Cemo annenin elini öpüyor. Annen elini çekmiyor. Nazmi Usta kepçeyi üç kere vuruyor. Bu sefer “geldin mi” değil. Bu sefer “hoş geldin.”'],
      [N, 'Telefonuna bir mesaj düşüyor. Burak: “Yarın saat yedi. Unutma. Kimseye söyleme.” Mesajı siliyorsun. Ama aklından silinmiyor.']],
      next: 'g8ara' },

    // Mini oyun (sıra): Hülya Komiser’in kurallarıyla salı günkü kontrollü teslimat.
    g8sira: { set: 'resmi_daire', on: ['hulya', 'saadet'], lines: [
      ['hulya', 'Salı. Kurallar şu. Kutu telefondan önce hazır olacak. Telefon gelince uzatacaksınız. Şifreyi kapıda görevli söyler, siz değil.'],
      ['saadet', 'Kutuyu ne zaman veriyorum?'],
      ['hulya', 'Şifreden sonra. Verince kimse kıpırdamıyor. Arabamız görevliyi gri araca kadar izliyor. En son.']],
      ipucu: 'Kutu ilk. Telefon ikinci. Şifre kapıda, kutu şifreden sonra. Takip en sonda.',
      oyun: { tur: 'sira', soru: 'Salı planını Hülya Komiser’in kurallarıyla sırala.', hata: 2,
        kartlar: ['Kutu hazır: işaretli kâğıt, üstte iki gerçek banknot', 'Telefon gelir, Saadet Hanım konuşmayı uzatır', 'Görevli kapıda şifreyi söyler: Ankara', 'Kutu teslim edilir, kimse kıpırdamaz', 'Sivil araç görevliyi gri araca kadar izler'],
        sonucMetni: { dogru: 'Beş adım. Hülya Komiser parmaklarını tek tek kapatıyor. Beşinci parmakta yumruk oluyor.', yanlis: 'Kutu şifreden önce verildi. Hülya Komiser kalemi masaya bırakıyor. “Böyle olursa zinciri değil, kutuyu kaybederiz.”' } },
      choices: [
        { t: 'Salı planı yerinde.', to: 'g8sira_iyi', sonuc: 'dogru', set: 'g8_plan_tam', adim: 'k8_kapat.plan' },
        { t: 'Plan karıştı.', to: 'g8sira_kotu', set: 'g8_plan_yok' }] },

    g8sira_iyi: { set: 'resmi_daire', on: ['hulya', 'saadet'], lines: [
      ['saadet', 'Şifreden sonra. Kırk yıl sınav yaptım. Cevap kâğıdı sorudan önce verilmez.'],
      [N, 'Hülya Komiser gülüyor. İlk defa. Kaktüs bile şaşırmış gibi.']],
      next: 'h0c' },

    g8sira_kotu: { set: 'resmi_daire', on: ['hulya', 'saadet'], lines: [
      ['saadet', 'Bir daha anlatın. Ben not alayım. Öğretmenler not almadan öğrenemez.'],
      [N, 'Saadet Hanım çantasından bir kalem çıkarıyor. Hülya Komiser yavaşça, beşe kadar sayıyor.']],
      next: 'h0c' },

    // Mini oyun (ara): perşembe gecesi santralde cuma için üç şey.
    g8ara: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Perşembe gecesi. Lokanta kapandı. Mandallı ip boş, mutfakta yalnız buzdolabının sesi.'],
      [N, 'Cemo’nun listesi tezgâhta: harita, yedek pil, megafon. Cuma sekizde üçü de sokakta olmalı.']],
      ipucu: 'Harita duvarda asılı kalmaz, katlanıp gelir. Piller kavanozlarda. Nazmi Usta eski şeyleri tezgâhın altında saklar.',
      oyun: { tur: 'ara', soru: 'Santralden cuma için üç şeyi topla.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'duvar', ad: 'Tuğla duvar', t: 'Cemo’nun haritası. İğneleri tek tek çıkarıp katlıyorsun. Kırmızılar lokanta, yeşiller kurye. Bir de senin iğnen, sarı.' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Turşu kavanozunun arkasında iki yedek pil. Tuba saklamış, üstüne “astrolojik acil durum” yazmış.' },
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında bir megafon. Nazmi Usta’nın, doksanlardan. Pili yok, sesi var.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menü tahtasında “Kurye çorbası: bedava.” Altına biri “Cuma iki tane” yazmış.' },
          { yer: 'tabela', ad: 'Neon tabela', bos: true, t: 'Neon tabelanın fişi sarkıyor. Cuma akşamı tabela da kapalı olacak. Nazmi Usta söz verdi, tabela vermedi.' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburenin üstünde Rahim’in kaskı. İçinde bir mercimek fişi, katlı. Babaannesinin siparişi.' }],
        sonucMetni: { tamam: 'Harita, pil, megafon. Santral bir çantaya sığdı.', eksik: 'Çanta yarım. Buzdolabı motoru bir kere hıçkırıyor, sonra susuyor.' } },
      choices: [
        { t: 'Santral cumaya hazır.', to: 'g8ara_iyi', sonuc: 'tamam', set: 'g8_santral_hazir', adim: 'k8_kapat.santral' },
        { t: 'Bir şey eksik kaldı.', to: 'g8ara_kotu', set: 'g8_santral_eksik' }] },

    g8ara_iyi: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Çantayı kapının yanına koyuyorsun. Nazmi Usta’nın kepçesi çantanın üstüne asılı. Kimse koymadı, yine de orada.']],
      next: 'g8sohbet' },

    g8ara_kotu: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Işığı kapatıyorsun. Karanlıkta tezgâhın altından bir şey parlıyor. Bakmıyorsun. Yarın bakarsın.']],
      next: 'g8sohbet' },

    // Mini oyun (sohbet): cuma öğleden sonra Burak yazıyor.
    g8sohbet: { set: 'sokak', lines: [
      [N, 'Cuma öğleden sonra dört. Santralin önünde bir taburede oturuyorsun. Telefon titriyor. Burak. Büyük harf yok, ünlem yok.']],
      ipucu: 'Burak bir kapı açıyor. Her “tamam” o kapıyı biraz daha açar. Kapıyı açık tutmadan da gidebilirsin.',
      oyun: { tur: 'sohbet', kim: 'burak', soru: 'Burak yazıyor. Ne kadar yaklaşacaksın?', akis: [
        ['burak', 'saat yedi. unutmadın değil mi'],
        ['burak', 'kimseye söylemedin umarım. bu senin için'],
        { secenek: [
          { t: 'Cemo’ya söylemedim. Ama söylemem gerekirdi.', y: 1, cevap: [['burak', 'cemal bey iyi biri. ama bu onun kapısı değil']] },
          { t: 'Söylemedim. Merak etme.', y: -1, cevap: [['burak', 'güzel. biz bir aileyiz']] },
          { t: 'Neden gizli Burak Bey?', y: 0, cevap: [['burak', 'gizli değil. özel. fark var']] }] },
        ['burak', 'bu akşam sokakta olmana gerek yok. içeride daha çok şey değiştirirsin'],
        { secenek: [
          { t: 'Gelirim. Ama dinlemeye.', y: 1, cevap: [['burak', 'dinlemek de bir başlangıç']] },
          { t: 'Geliyorum. Kalemi hazırlayın.', y: -1, cevap: [['burak', 'kalem hazır. latte da']] },
          { t: 'Sonra konuşuruz.', y: 0, cevap: [['burak', 'sonra diye bir şey yok bu akşam']] }] }],
      sonucMetni: { iyi: 'Burak “görüşürüz” yazıyor. Kapı aralık, ama sen eşikte duruyorsun.', orta: 'Burak çevrimdışı. Mesajın okunmuş.', kotu: 'Burak bir el sıkışma emojisi atıyor. Daha imza yok, el sıkışma var.' } },
      choices: [
        { t: 'Burak’la arana mesafe koydun.', to: 'g8sohbet_iyi', sonuc: 'iyi', set: 'g8_burak_mesafe', adim: 'k8_kapat.burak' },
        { t: 'Burak’a bir adım yaklaştın.', to: 'g8sohbet_kotu', set: 'g8_burak_yakin' }] },

    g8sohbet_iyi: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Santralden Tuba’nın sesi geliyor: “Mahalle kuryesi, buyurun!” Burak’ın sesinden daha yüksek.']],
      next: 'h1' },

    g8sohbet_kotu: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Cemo kapıdan sana bakıyor. Bir şey sormuyor. Sormaması daha kötü.']],
      next: 'h1' },

    h1: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Cuma akşamı, saat yedi. Maslak. Yirmi ikinci kat. Bir saat sonra İstanbul’daki kuryelerin bir kısmı uygulamayı kapatacak. Sen buradasın. Burak’ın odasında.'],
      [N, 'Cemo’ya söylemedin buraya geldiğini. Kimseye söylemedin. Burak “kimseye söyleme” demişti. Saadet Hanım’ın savcısı da aynı cümleyi kurmuştu. Bunu düşünüyorsun asansörde.'],
      [N, 'Burak bugün tişört değil gömlek giymiş. Kravatsız. Masasında yulaf sütlü latte yok. Su var. Bir de bir dosya, kalın, senin adın yazılı.'],
      [N, 'Öğleden sonraki mesajlarına “sonra konuşuruz” yazmıştın. Burak o “sonra”yı bugün masasına koymuş.', 'g8_burak_mesafe'],
      [N, 'Öğleden sonra ona “geleceğim” yazmıştın. Burak kapıyı açarken gülümsüyor. Bir satıcının ilk gülümsemesi.', 'g8_burak_yakin'],
      ['burak', 'Geldiğin için teşekkürler. Açık konuşacağım. Bu gece eylem var. Biliyoruz. Kaç kişi olacağını da biliyoruz. Yaklaşık dört yüz. Haritada görüyoruz.'],
      ['burak', 'Üst yönetim rahatsız. Basında Kapıcık’ın bandajı dolaşıyor. Ama ben üst yönetime dedim ki bu çocuklar haklı. Bir kısmı haklı. Bir köprü lazım. Gerçek bir köprü.'],
      [N, 'Burak dosyayı açıyor. Bir iş sözleşmesi. “Saha Deneyimi Analisti.” Tam zamanlı. Maaşlı. Sigortalı. SGK’lı. Plazada bir masa. Maaşın rakamına bakıyorsun. Kapıda’da üç ayda kazandığının iki katı.'],
      ['burak', 'Sen mühendissin. Ya da olacaksın. Sahayı biliyorsun, kodu biliyorsun. Algoritmayı kuryeler için düzeltmeye yardım edersin. İçeriden. Gerçek değişim içeriden olur.'],
      ['burak', 'Tek bir şey istiyorum. Bu akşam sekizde Mecidiyeköy’de bir kamera olacak. Sen o kameraya çıkıp “Kapıda’yla görüşmeye başladık, eylemi askıya alıyoruz” diyeceksin. Bu kadar. Herkes evine gider. Kimse yanmaz. Sen de içeride değişim için çalışırsın.'],
      [N, 'Burak bir an pencereye dönüyor. Aşağıda Maslak’ın ışıkları, yolda küçük küçük motorlar. “Babam taksiciydi” diyor, sana dönmeden. “Otuz yıl. Bir gün plakayı sattı, beni okuttu. Ben buraya geldim. Yirmi ikinci kat. Babam hâlâ taksiye biniyor. Arka koltuğa.”'],
      ['burak', 'Senin annen hasta bakıcı. Benim babam taksici. Biz aynı yerden geliyoruz. Ben yukarı çıktım. Sen de çıkabilirsin. Aşağıda kalmak kahramanlık değil.'],
      [N, 'Burak bunu inanarak söylüyor. Bunu görüyorsun. Bu daha zor. Bir yalanı reddetmek kolay. Birinin inandığı şeyi reddetmek zor.'],
      [N, 'Burak sözleşmeyi önüne itiyor. Bir kalem. Mavi. Kapıda turuncusu değil.'],
      [N, 'Annen bir işini kaybetti. Hastane faturası bin sekiz yüz elli. Fıstık’ın tamiri altı bin. Sigorta. Bir masa. Annenin yüzü. Annenin “aferin”i.'],
      [N, 'Burak’ın Kaptan teklifine evet demiştin. İskeleyi haber vermiştin. Burak seni tanıyor. Bu sefer teklif daha büyük çünkü daha büyük bir şey istiyor.', 'iskele_burak'],
      [N, 'Dayanışma fonunun beş yüz liralık çekini almıştın. Kod hâlâ telefonunda. Burak bunu biliyor. Sana bakarken bir terazi görüyor.', 'fon_al'],
      [N, 'Burak’ın odasında annenin önünde kayıt açmıştın. Burak telefonuna bakıyor bu sefer. “Kayıt mı?” diye soruyor. “Kaydet. Saklayacak bir şeyim yok bu sefer.”', 'fon_kayit'],
      [N, 'Burak’ın arkasındaki duvarda bir çerçeve. Bir ödül. “Yılın Operasyon Yöneticisi.” Altında küçük bir fotoğraf: Burak, bir kurye ve Kapıcık kostümlü biri. Kuryenin yüzü bulanık. Kimse hatırlamıyor, kim olduğunu.'],
      [N, 'Saat yedi on. Elli dakika sonra telefonlar kararacak. Ya da kararmayacak.']],
      ipucu: 'Bir sözleşme, bir kamera, bir saat. Burak ilk defa gerçek bir şey teklif ediyor; ama karşılığında senden de gerçek bir şey istiyor. İkisi aynı ağırlıkta mı?',
      choices: [
        { t: 'Kalemi al. İmzala. “Kameraya çıkarım.”', to: 'h2', set: 'burak_is', guven: { puan: +3, cemo: -3, anne: +1 } },
        { t: 'Kalemi bırak. “Benim yerim bu akşam sokakta Burak Bey.”', to: 'h2', set: 'burak_ret2', guven: { cemo: +1, puan: -1 } },
        { t: '“Sigortayı herkese verin. Sözleşmeye yazın. O zaman kameraya çıkarım.”', to: 'h2', set: 'burak_pazarlik', guven: { cemo: +1 } }] },

    h2: { set: 'sokak', mood: 'gece', on: ['cemo', 'ali', 'volkan?volkan_birlikte'], lines: [
      [N, 'İmzalıyorsun. Tek elle, sağ elinle. İmzan titrek. Burak sözleşmeyi alıp dosyaya koyuyor. Elini sıkıyor. “Hoş geldin” diyor. “Biz bir aileyiz.” Asansörde aynaya bakmıyorsun.', 'burak_is'],
      [N, 'Kalemi bırakıyorsun. Burak bir süre sana bakıyor. Sonra kalemi alıp ceketinin cebine koyuyor. “Anlıyorum” diyor. Sonra bir şey ekliyor, alçak sesle. “Ben de senin yaşında böyle düşünürdüm.” Asansöre binerken arkandan bakıyor. Ne düşündüğünü bilmiyorsun.', 'burak_ret2'],
      [N, 'Burak gülüyor. Sonra gülmüyor. “Bunu ben veremem” diyor. “Üst yönetim verir.” Telefonunu alıp odadan çıkıyor. On dakika. Dönüyor. “Bir pilot program” diyor. “Üç ay. Kaza sigortası. İstanbul’da. Herkese.” Kâğıda bir şey yazıyor. İmzalıyor. “Bunu kameraya söyle. Eylemi askıya almadan önce.”', 'burak_pazarlik'],
      [N, 'Maslak’tan Mecidiyeköy’e taksiyle iniyorsun. Taksici radyoyu açmış. Spiker: “Bu akşam İstanbul’da kuryelerin eylemi bekleniyor.” Taksici aynadan alçına bakıyor. “Sen de mi” diyor. Başını sallıyorsun. Taksimetreyi kapatıyor. “Bu yol benden” diyor.'],
      [N, 'Saat sekiz. Mecidiyeköy. Köprünün altı, metrobüs durağının yanı. Motorlar. Dört yüz motor. Belki daha fazla. Her renkten çanta. Farlar yanık, motorlar kapalı.'],
      [N, 'Burak’ın katında gördüğün tablo aklında: cuma yirmi ile yirmi iki, üç kat bonus. O iki saat şimdi burada, karanlık ekranlarla.', 'g6_karsi_bonus'],
      [N, 'Cebindeki yedek pil sıcak. Nazmi Usta’nın megafonu Ali’nin elinde. Santralin haritası kafanda, iğne iğne.', 'g8_santral_hazir'],
      [N, 'Megafon santralde kaldı. Ali avuçlarını ağzına götürüp bağırıyor. Dört yüz kişiye avuç yetmiyor.', 'g8_santral_eksik'],
      [N, 'Ve telefonlar. Dört yüz telefon. Saat sekiz olduğunda biri “Şimdi” diye bağırıyor. Dört yüz ekran birer birer kararıyor. Bir yıldız yağmuru gibi, ters.'],
      [N, 'Ali kolunu kaldırıyor. Cemo bir benzin bidonunun üstünde. Rahim bir pankart tutuyor, Tuba’nın çizdiği: bir telefon, üstünde bir çarpı. “Uygulamayı kapat, kapıyı aç.”'],
      [N, 'Volkan da burada. Kırmızı ceketi yok. Gri montuyla, kalabalığın arkasında. Telefonunu çıkarıyor, herkesin göreceği şekilde havaya kaldırıyor, kapatıyor. Cemo onu görüyor. İkisi bir saniye bakışıyor. Cemo başını sallıyor. Bu kadar.', 'volkan_birlikte'],
      [N, 'Annenin diktiği pankart iki motorun arasına gerilmiş. Rüzgâr kumaşı şişiriyor, harfler dalgalanıyor. “Kapıyı aç” kısmı tam ışığın altında. Annen burada değil. Ama dikişleri burada.'],
      [N, 'Mor çantalı, yeşil çantalı, kırmızı çantalı kuryeler yan yana. Normalde trafikte birbirini sıkıştıran, aynı müşteri için yarışan, benzinlikte ayrı masalarda çay içen insanlar. Bu akşam aynı karanlık ekranın başında.'],
      [N, 'Metrobüsten inen insanlar duruyor. Biri soruyor: “Ne oluyor?” Ali cevap veriyor: “Siparişiniz gecikecek abla. İki saat. Kuryeniz bugün insan.” Kadın bir an bakıyor. Sonra çantasından bir paket bisküvi çıkarıp Ali’ye veriyor.'],
      [N, 'Bir üniversite öğrencisi telefonunu kaldırıyor, kuryeleri çekiyor. Bir başkası. Bir başkası. Şimdi kuryeler değil, kuryeleri çekenler çok. Bu şehirde birinin görünür olması için önce susması gerekiyormuş.'],
      [N, 'Kalabalığın arasından turuncu bir şey beliriyor. Büyük. Kanatlı. Bir paket. Kapıcık. Biri Kapıcık kostümü giymiş, elinde bir sepet, sepette lahmacun. Kalabalığın içine yürüyor.'],
      [N, 'Kostümün göğsünde bir yazı: “Bu akşam üç kat bonus! Bir lahmacun da benden!” Kostümün içindeki kişi bir eliyle sepeti uzatıyor, öbür eliyle el sallıyor.'],
      [N, 'Kuryeler bir an donuyor. Sonra biri gülüyor. Sonra biri yuhalıyor. Sonra biri lahmacunu alıyor. Ali “Lahmacun güzel, ama sigorta daha güzel” diye bağırıyor.'],
      [N, 'Kostümlü Kapıcık’ın arkasında iki genç daha var, ellerinde Kapıda logolu bez çantalar. Çantalardan anahtarlık dağıtıyorlar. Kanatlı paket anahtarlıkları. Bir kurye anahtarlığı alıp motorunun anahtarına takıyor. Sonra çıkarıp Rahim’e uzatıyor. Rahim yere atıyor.'],
      [N, 'Kapıcık sana doğru geliyor. Kostümün kafasında iki delik var, gözler için. Deliklerden iki göz bakıyor. Genç gözler. Korkmuş gözler.'],
      [N, 'Kalabalığın kenarında bir kamera ışığı yanıyor. Bir muhabir. Kapıcık’ı çekiyor. Seni çekiyor. İkinizi yan yana.']],
      ipucu: 'Bir maskotun içinde bir insan var. Ona nasıl davrandığın bu gecenin haberini değiştirir: bir şaka mı, bir öfke mi, bir hikâye mi.',
      choices: [
        { t: 'Kapıcık’la dans et. Kalabalık gülsün. Kamera çeksin.', to: 'h3', set: 'kapicik_dans', guven: { puan: +1 }, adim: 'k8_yan.kapicik' },
        { t: 'Kostümün kafasına eğil: “Kardeşim, içeride kimsin? Sigortan var mı?”', to: 'h3', set: 'kapicik_konus', guven: { cemo: +1 }, adim: 'k8_yan.kapicik' },
        { t: 'Kameraya dön. Kapıcık’ı göster. “Bu kostümün içindekinin de sigortası yok.”', to: 'h3', set: 'kapicik_kamera', guven: { cemo: +2, puan: -2 }, adim: 'k8_yan.kapicik' }] },

    h3: { set: 'sokak', mood: 'gece', on: ['cemo', 'ali'], lines: [
      [N, 'Kapıcık’ın kanadını tutuyorsun, alçısız elinle. Bir tur dönüyorsunuz. Kalabalık gülüyor, alkışlıyor. Kostümün içinden bir kahkaha geliyor. Gerçek bir kahkaha. Kamera her şeyi çekiyor. Bu görüntü bu gece bir milyon kez izlenecek.', 'kapicik_dans'],
      [N, 'Kostümün içinden bir ses: “Üniversite öğrencisiyim. Ajans günlük üç yüz lira veriyor. Sigortam yok. Kostüm çok sıcak.” Kafayı çıkarıyor. On dokuz yaşında bir çocuk. Saçları terden yapışmış. Kuryeler ona su veriyor.', 'kapicik_konus'],
      [N, 'Muhabir kamerayı Kapıcık’a çeviriyor. Kostümün içindeki çocuk kafayı çıkarıyor. On dokuz yaşında. “Üç yüz lira” diyor kameraya. “Sigorta yok.” Canlı yayında. Kapıda’nın maskotu, Kapıda’yı anlatıyor.', 'kapicik_kamera'],
      [N, 'Kapıcık kostümünün içindeki çocuğa biri bir şişe su uzatıyor. Çocuk kafayı koltuğunun altına alıp içiyor. Kafasız bir maskot, bir şişe suyla, dört yüz kuryenin ortasında. Ajans bunu planlamamıştı.'],
      [N, 'Muhabir şimdi sana dönüyor. Mikrofon. Kamera. Kırmızı ışık. “Canlı yayındayız” diyor. “Kapıda’ya ne söylemek istersiniz?”'],
      [N, 'Burak’a söz vermiştin. Kameraya çıkıp “eylemi askıya alıyoruz” diyecektin. İşte kamera. İşte kırmızı ışık. Cemo bidonun üstünde, sana bakıyor. Henüz bilmiyor.', 'burak_is'],
      [N, 'Burak’ın imzaladığı kâğıt cebinde. Üç ay. Kaza sigortası. Herkese. Pilot program. Bunu söyleyebilirsin. Söylersen eylem askıya alınır. Ama bir şey kazanılmış olur.', 'burak_pazarlik'],
      [N, 'İskelede sözcü olacağını söylemiştin. İşte o an. Cemo bidonun üstünden iniyor, sana yer açıyor.', 'sozcu_evet'],
      [N, 'Santralde olacaktın. Ama santralin kendisi bu akşam kapalı: Lezzet Durağı telefonla sipariş alıyor, Tuba başında. Sen buradasın. Kameranın önündesin.', 'eylem_lojistik'],
      [N, 'Evde olacaktın. Annen “git” dedi. “Ben bir işimi kaybettim, sen bir sesini kaybetme.” Geldin. Arkada duruyordun. Kamera seni buldu.', 'eylem_geri'],
      [N, 'Rahim pankartı biraz daha yukarı kaldırıyor. Ali kolunu kaldırmış, bekliyor. Cemo bidonun yanında, kasketini eline almış. Metrobüs durağındaki insanlar bile susmuş.'],
      [N, 'Kalabalık susuyor. Dört yüz kurye, karanlık dört yüz ekran. Bir de alçılı bir kol, babanın lacivert gömleğinden dikilmiş bir askıda.']],
      ipucu: 'Kırmızı ışık yanıyor. Bir cümle söyleyeceksin ve o cümle senden önce eve, plazaya, hastaneye varacak. Hangi hikâyeyi anlattığın, kimin hikâyesi olduğunu da belirler.',
      choices: [
        { t: 'Alçılı kolu kameraya kaldır. “Bu kol kırıldı. Kapıda bana bandajlı bir resim yolladı.”', to: 'h4', set: 'kamera_kol', guven: { cemo: +1, puan: -1 }, if: '!burak_is' },
        { t: '“Bir arkadaşımız vardı. Hakan. Üç yıl önce. Sigortası yoktu. Çelengi logoluydu.”', to: 'h4', set: 'kamera_hakan', guven: { cemo: +2, puan: -1 }, if: '!burak_is' },
        { t: 'Sözleşmeyi unut. Alçılı kolu kameraya kaldır. “Bu kol kırıldı. Kapıda bana bandajlı bir resim yolladı.”', to: 'h4', set: ['kamera_kol', 'burak_bozuldu'], guven: { cemo: +2, puan: -3 }, if: 'burak_is' },
        { t: '“Burak Bey’le görüştük. Eylemi askıya alıyoruz. Teşekkürler.”', to: 'h4', set: 'kamera_askiya', guven: { puan: +2, cemo: -2 }, if: 'burak_is' },
        { t: '“Kapıda üç aylık kaza sigortasını kabul etti. Herkese. Bu bir başlangıç.”', to: 'h4', set: 'kamera_sigorta', guven: { cemo: +1, puan: +1 }, if: 'burak_pazarlik' }] },

    h4: { set: 'kafe', mood: 'gece', on: ['nazmi', 'tuba', 'cemo'], lines: [
      [N, 'Kolu kaldırıyorsun. Kamera alçıya yaklaşıyor. Babanın gömleğinin çizgileri, alçının üstünde Ali’nin keçeli kalemle yazdığı “Kaynar” yazısı. Dört yüz kurye kollarını kaldırıyor. Kırık olanlar, kırık olmayanlar. Hepsi.', 'kamera_kol'],
      [N, 'Hakan’ı anlatıyorsun. Dolmabahçe. Yağmur. Minibüs. Logolu çelenk. Cemo’nun kaskının içindeki yazı. Cemo bidonun yanında, başını eğmiş. Muhabir bir an mikrofonu indiriyor. Sonra yeniden kaldırıyor. Canlı yayın bitmiyor.', 'kamera_hakan'],
      [N, 'Kelimeler ağzından çıkıyor. “Askıya alıyoruz.” Kalabalık bir an anlamıyor. Sonra anlıyor. Cemo bidonun üstünden iniyor. Sana bakmıyor. Motoruna doğru yürüyor. Dört yüz ekran birer birer yeniden yanıyor. Burak’tan bir mesaj: “Harika aksiyon.”', 'kamera_askiya'],
      [N, 'Kâğıdı kameraya gösteriyorsun. Burak’ın imzası. Üç ay. Herkese. Cemo kâğıdı okuyor, kaşları kalkıyor. “Bu bir başlangıç” diyor, kalabalığa. “Ama biz buradayız. Üç ay sonra da buradayız.” Eylem bitiyor. Ama kimse dağılmıyor. Bir saat daha, kapalı ekranlarla duruyorlar.', 'kamera_sigorta'],
      [N, 'Gece on bir. Lezzet Durağı. Kapılar kapalı ama içerisi kalabalık. Nazmi Usta söz verdiği gibi bütün kuryelere bedava çorba dağıtıyor. Tuba kristal küreyi tezgâhın ortasına koymuş, yanında bir not: “Tahmin ettim.”'],
      [N, 'Duvardaki mandallı ip dolu. Seksen dört sipariş. Eylem saatinde mahallenin teyzeleri, amcaları telefonla sipariş vermiş. Uygulamadan değil. Lokantadan. Cemo ve üç motor iki saatte seksen dört kapı.'],
      ['tuba', 'Seksen dört! Seksen dört kapı. Hiçbirinde bir yıldız yok. Ama hepsinde bir “Allah razı olsun” var. Ben saydım. Altmış yedi “Allah razı olsun,” on iki “Sağ ol evladım,” beş tane “Nazmi’ye selam söyle.”'],
      [N, 'Mandallı ipin en ucunda bir kâğıt: “Sekiz.” Kimin taktığını kimse söylemiyor. Herkes biliyor.', 'k8_kapat'],
      [N, 'Cemo telefonunu gösteriyor. Bir haber sitesi. Manşet: “Kuryeler uygulamayı kapattı: İstanbul’da iki saatlik sessizlik.” Altında fotoğraf. Mecidiyeköy. Dört yüz karanlık ekran. Ve ortada, alçılı bir kol. Ya da bir Kapıcık dansı.'],
      [N, 'Kapıcık’la dansın videosu bir milyon izlenmeyi geçmiş bile. Altındaki yorum: “Bu kurye Kapıda’nın reklam yüzü olmalı.” Bir başkası: “Kapıcık’ın içindeki çocuğa da sigorta.” Tuba her yorumu yüksek sesle okuyor.', 'kapicik_dans'],
      [N, 'Cemo kaskını çıkarıp tezgâhın üstüne koyuyor. İçindeki yazı ışıkta görünüyor: “Hakan. Yavaş git. Yalnız gitme.” Cemo kaska bakıyor. “Bu gece yalnız gitmedik” diyor kaska. Sonra kaskı ters çeviriyor, sanki Hakan duysun diye.'],
      [N, 'Kapının camına biri vuruyor. Tuba açıyor. İçeri biri giriyor, sonra bir başkası.']],
      ipucu: 'Bu gece bir şey kazanıldı ya da kaybedildi. Kiminle kutladığın, o kazancın ya da kaybın kime ait olduğunu söyler.',
      choices: [
        { t: 'Mert’in yanına git. Kulaklıkları boynunda, elinde bir limon.', to: 'h4m', set: 'kutlama_mert', guven: { mert: +1 }, adim: 'k8_yan.kutlama' },
        { t: 'Selin’in yanına git. Nöbetten kaçmış, önlüğü üstünde.', to: 'h4s', set: 'kutlama_selin', guven: { selin: +1 }, adim: 'k8_yan.kutlama' },
        { t: 'Santral sandalyesine otur. Seksen dört kâğıdı tek tek oku.', to: 'h5', set: 'kutlama_santral', guven: { cemo: +1 }, adim: 'k8_yan.kutlama' }] },

    h4m: { set: 'kafe', mood: 'gece', on: ['mert'], lines: [
      [N, 'Mert kapının yanında duruyor. Bütün eylemi kaydetmiş. Dört yüz motorun susuşunu. Ekranların kararma sesini, eğer bir sesi varsa. Bir sesi varmış. Mert buldu.'],
      ['mert', 'Dört yüz telefonun aynı anda kapanması bir ses çıkarıyor biliyor musun? Bir tık. Çok küçük. Ama dört yüz tane olunca bir yağmur gibi. Ben buna “ters yağmur” dedim.'],
      [N, 'Mert sana bir kulaklık uzatıyor. Tek kulak. Öbürü kendi kulağında. Kafalarınız yan yana. Ters yağmuru dinliyorsunuz. Sonra senin sesin, canlı yayında. Sonra kalabalığın sessizliği.'],
      ['mert', 'Senin sesin kırılmadı bu sefer. Saadet Hanım’ı anlatırken kırılmıştı. Bu sefer kırılmadı. Bunu kaydettim. Ama bunu da satmam.'],
      [N, 'Tuba arkanızdan geçerken fısıldıyor: “Venüs.” Sonra bir daha: “Venüs, Venüs.” Nazmi Usta bir kaşık fırlatıyor. Tuba kaşığı havada yakalıyor. Otuz yıllık lokanta refleksi, Tuba’da yirmi dört yılda gelişmiş.'],
      [N, 'Mert kulaklığı çıkarıp sana bakıyor. Lokantanın floresanı altında yüzü sarımsı. Yorgun. Mutlu. Bir şey söyleyecek gibi.'],
      [N, 'Burak’ın sözleşmesini imzaladığını Mert biliyor. Canlı yayını izledi. “Askıya alıyoruz” dediğini duydu. Şimdi sana bakarken o sesi de düşünüyor.', 'kamera_askiya']],
      ipucu: 'Mert seni bir kayıt gibi dinliyor; ama bu sefer bir cevap bekliyor, bir ses değil.',
      choices: [
        { t: '“Salı günü bir kayıt daha yapacağız Mert. Sonra bütün kayıtlar bitsin. Sadece biz.”', to: 'h5', set: 'mert_soz', guven: { mert: +2 } },
        { t: 'Hiçbir şey deme. Başını omzuna koy. Bir dakika.', to: 'h5', set: 'mert_omuz', guven: { mert: +1 } }] },

    h4s: { set: 'kafe', mood: 'gece', on: ['selin'], lines: [
      [N, 'Selin kapının yanında. Yeşil önlüğün üstüne bir mont geçirmiş. Nöbetten bir saat izin almış. “Bir saat” diyor. “Kliniğe bir kaplumbağa geldi, Sezar’ın kuzeni. Ama ben buradayım.”'],
      ['selin', 'Canlı yayını klinikte izledik. Bütün bekleme salonu. Bir teyze kedisini kucağından indirip alkışladı. Kedi kaçtı. Yakaladık. Alkışa devam ettik.'],
      [N, 'Selin tezgâhın kenarına yaslanıyor. Nazmi Usta önüne bir kâse çorba koyuyor. Selin çorbayı içiyor, gözleri kapanıyor. “Bu çorbanın bir kalbi var” diyor. “Veteriner olarak söylüyorum.”'],
      ['selin', 'Biliyor musun, gece nöbetinde en çok neyi beklerim? Sabahı değil. Sabah gelir. Ben birinin kapıdan girip “Kahve makinesi çalışıyor mu” diye sormasını beklerim.'],
      [N, 'Tuba arkanızdan geçerken fısıldıyor: “Kahve makinesi kodu.” Kimse ne demek istediğini anlamıyor. Selin anlıyor. Selin Tuba’ya kaşığıyla tehdit eder gibi bir hareket yapıyor. Tuba kaçıyor.'],
      [N, 'Selin bunu söylerken sana bakmıyor. Çorbaya bakıyor. Ama kulakları kızarmış. Gece nöbetçileri utandığında kulaklarından belli eder.'],
      [N, 'Canlı yayında “askıya alıyoruz” dediğini Selin duydu. Bekleme salonundaki teyze o an alkışı kesti. Selin bunu sana söylemiyor. Ama çorbayı bitirmeden kaşığı bırakıyor.', 'kamera_askiya']],
      ipucu: 'Selin bir saatlik izinle geldi. O bir saati nasıl geçireceğin, onun nöbetlerinin bundan sonra nasıl geçeceğini değiştirebilir.',
      choices: [
        { t: '“Kahve makinesi çalışıyor mu doktor? Yarın gece gelip bakayım.”', to: 'h5', set: 'selin_soz', guven: { selin: +2 } },
        { t: 'Kaşığı al, çorbasına bir dilim limon sık. “Nazmi Usta’nın sırrı.”', to: 'h5', set: 'selin_limon', guven: { selin: +1 } }] },

    h5: { tel: { ad: 'Kapıda', tur: 'dm' }, set: 'kafe', mood: 'gece', on: [], lines: [
      [N, 'Mert bir an hiçbir şey demiyor. Sonra gülümsüyor. “Sadece biz” diyor. “Bunun sesi yok. Kaydedemem. İyi.” Elini masanın altında tutuyor. Tuba görüyor. Tuba her şeyi görüyor. Ama bu sefer susuyor.', 'mert_soz'],
      [N, 'Başını Mert’in omzuna koyuyorsun. Mert kıpırdamıyor. Bir dakika. Nazmi Usta kepçeyi tencereye vurmak üzereyken duruyor, kepçeyi sessizce bırakıyor.', 'mert_omuz'],
      [N, 'Selin kaşığı bırakıyor. “Yarın gece” diyor. “Saat iki. Kahve makinesi her gece ikide bozuluyor. Bilimsel.” Kulakları hâlâ kırmızı.', 'selin_soz'],
      [N, 'Selin çorbayı tadıyor. Gözlerini açıyor. “Limon” diyor. “Asit. Böbrek dostu değil ama kalp dostu.” Gülüyor. Bir saat izin bitiyor. Kapıda dönüp el sallıyor.', 'selin_limon'],
      [N, 'Lokantanın camında bir kuryenin motorunun farı yanıp sönüyor, gidiyor. Gece yarısı. Uygulamalar yeniden açık. Şehir yeniden aç. Ama bu gece iki saat boyunca bir şey susmuştu ve herkes duymuştu.'],
      [N, 'Seksen dört kâğıdı okuyorsun. Her kâğıtta bir isim, bir adres, bir sipariş. “Hatice Teyze, mercimek, kapının önünde bir kedi var, basmasınlar.” “Rıfat Amca, iki pide, merdivende bekletmesinler, kalbi var.” Seksen dört insan. Seksen dört kapı.', 'kutlama_santral'],
      [N, 'Cemo yanına oturuyor. Kâğıtları alıp senin gibi okuyor. “Bunları bir defterde tutalım” diyor. “Kapıda’nın tablosu var, bizim de defterimiz olsun.”', 'kutlama_santral'],
      [N, 'Nazmi Usta tezgâhın arkasında kepçeyi yıkıyor. Bu gece yüz yirmi kâse çorba çıktı. Otuz yılın rekoru. Hamza bulaşıkların başında, bu gece ilk defa ıslık çalıyor. Kimse onun ıslık çaldığını bilmiyordu.'],
      [N, 'Gece yarısı. Herkes dağılıyor. Telefonunu açıyorsun. Kapıda uygulaması. Bir bildirim, kırmızı.'],
      [N, '“Hesabınız topluluk kurallarının ihlali nedeniyle kalıcı olarak devre dışı bırakılmıştır. Biz bir aileyiz.” Kapıcık el sallıyor.', '!kamera_askiya'],
      [N, 'Burak’tan ayrı bir mesaj: “Pilot sigorta programı başlıyor. Söz verdiğim gibi. Ama sözcüleri tutamadılar. Üzgünüm. Gerçekten.”', 'burak_pazarlik'],
      [N, 'Burak’tan ayrı bir mesaj: “Kameraya başka şey söyledin. Sözleşme iptal. Bunu bekliyordum aslında. Ben de senin yaşındayken böyle yapardım herhalde.”', 'burak_bozuldu'],
      [N, '“Hesabınız yeni pozisyonunuz nedeniyle kurumsal hesaba dönüştürülmüştür. Ailemize hoş geldiniz.” Kapıcık bir kravat takmış.', 'kamera_askiya'],
      [N, 'Grupta Cemo’nun son mesajı: “Otuz iki kişinin hesabı kapatıldı. Hepsi sözcü ya da organizatör. Ama haber her yerde. Pazartesi bir milletvekili soru önergesi veriyormuş. Kapanan hesaplar için Lezzet Durağı’nın kapısı açık. Santral iş arıyor.”'],
      [N, 'Grupta otuz iki kişi birer birer aynı ekran görüntüsünü paylaşıyor. Aynı kırmızı kutu, aynı Kapıcık. Otuz iki el sallayan paket. Ali bir mesaj atıyor: “Kapıcık’a bir el sallayalım biz de.” Otuz iki el resmi. Gece yarısı, bir grupta, bir veda.'],
      [N, 'Kapanan otuz iki hesaptan biri seninki. Dört ay, dört virgül sekiz yedi, bir kırık kol. Bir tuşla.', '!kamera_askiya']],
      ipucu: 'Uygulama sana son sözünü söyledi. Sen de ona bir şey söyleyebilirsin; ya da söyleyecek sözünü başka bir yere saklayabilirsin.',
      choices: [
        { t: 'İtiraz formunu aç. Yüz kırk karakter: “Ben Fıstık’ın sahibiyim. Fıstık hâlâ yolda.”', to: 'h6', set: 'hesap_itiraz', guven: { puan: -1 } },
        { t: 'Uygulamayı sil. Cemo’ya yaz: “Santral iş arıyormuş. Ben buradayım.”', to: 'h6', set: 'hesap_koop', guven: { cemo: +2 } },
        { t: 'Telefonu kapat. Yarın düşün. Salı var.', to: 'h6', set: 'hesap_sus', guven: { saadet: +1 } }] },

    h6: { tel: { ad: 'Saadet Hanım', tur: 'dm' }, set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'İtiraz gidiyor. Bir saniye sonra cevap: “İtirazınız alınmıştır.” Kapıcık bir zarf sallıyor. Gülüyorsun. Gece yarısı, Lezzet Durağı’nın kapısında, bir paketin el sallamasına gülüyorsun.', 'hesap_itiraz'],
      [N, 'Uygulama siliniyor. Turuncu ikon titriyor, sonra kayboluyor. Ekranın köşesinde bir boşluk kalıyor. Cemo hemen cevap yazıyor: “Santral sandalyesi minderli. Tuba söyledi. Pazartesi sabah dokuz.”', 'hesap_koop'],
      [N, 'Telefonu kapatıyorsun. Ekran karanlık. Ama bir saniye sonra yeniden açıyorsun. Salı var. Saadet Hanım’ın telefonu her an çalabilir.', 'hesap_sus'],
      [N, 'Kurumsal hesabının ilk bildirimi düşüyor: “Pazartesi saat dokuzda oryantasyon. Beyaz spor ayakkabı önerilir.” Burak’ın şakası mı bu, şirketin ciddiyeti mi, bilmiyorsun.', 'kamera_askiya'],
      [N, 'Lokantanın kapısında Fıstık kumbarası duruyor. Tuba sallıyor. Ağır. “Dört bin iki yüz” diyor. “Bugün sayılır. Eylem gecesi herkes bir şey attı. Rahim bile. Kapıcık kostümündeki çocuk bile, elli lira.” Fıstık’ın tamirine bin sekiz yüz lira kaldı.'],
      [N, 'Fıstık’ın yokluğu Lezzet Durağı’nın kapısında daha belli. Yürüyerek eve dönüyorsun. Kurtuluş Caddesi gece yarısı. Fırıncı Rıza ilk ekmekleri çıkarıyor. Sana bir tane uzatıyor, sıcak. Babanın fırını iki sokak ötede. Şimdi orada başka biri.'],
      [N, 'Eve vardığında annen salonda, televizyonun karşısında oturuyor. Gece haberlerinde Mecidiyeköy. Karanlık ekranlar. Bir alçılı kol, ya da bir Kapıcık dansı, ya da bir “askıya alıyoruz.” Annen televizyonu kapatmıyor.'],
      [N, 'Annen sana bakıyor. Uzun uzun. Sonra kalkıp mutfağa gidiyor. Çay koyuyor. İki bardak. Babanın sandalyesini çekiyor masadan. Oturman için.'],
      ['anne', 'Seni televizyonda gördüm. Hastanedeki kızlar mesaj attı. “Gülten Abla, çocuğun!” Ben de dedim ki evet. Benim çocuğum.'],
      [N, 'Annen bunu söyleyip çayını karıştırıyor. Kaşık bardağın kenarına bir kere çarpıyor. Bir kere. Bu evde bir çarpma bir aferin demek.'],
      [N, 'Pazar geçiyor. Pazartesi geçiyor. Santral, ders kitapları, alçı kaşıntısı, annenin dikiş makinesi.'],
      [N, 'Pazartesi öğleden sonra Hülya Komiser arıyor. “Yarın için her şey hazır” diyor. “İşaretli zarf, sahte kutu, iki ekip, iki araç. Bir de kayıt. Saadet Hanım’ın telefonuna bu gece bizim cihazı takacağız. Arkadaşın ses mühendisi de gelsin istersen. İki kayıt bir kayıttan iyidir.”'],
      [N, 'Mert’e yazıyorsun. Mert bir dakikada cevap veriyor: “Kablolar hazır. Limon da.” Mert her şeye limon getiriyor. Belki bir gün sorarsın neden. Belki hiç sormazsın.'],
      [N, 'Volkan’dan bir mesaj: “Esra’nın sancısı başladı. Erken. Hastanedeyiz. Şişli. Annenin hastanesi. Kanalda K sessiz. Bir şey yazmıyor. Korkuyorum.” Annenin hastanesi. Annen yarın gece nöbette.'],
      [N, 'Pazartesi gecesi, saat on bir. Telefon titriyor. Saadet Hanım.'],
      [N, '“EVLADIM. SAVCI BEY ARADI. YARIN SAAT ÜÇ. HER ŞEY YERİNDE DEDİ. SONRA BİR ŞEY DAHA DEDİ.”'],
      [N, 'Bir dakika boşluk. Saadet Hanım yazmakta zorlanıyor. Sonra mesaj geliyor.'],
      [N, '“DEDİ Kİ: KURYE ARKADAŞINIZIN ANNESİ ŞİŞLİ’DEKİ HASTANEDE ÇALIŞIYORMUŞ, DEĞİL Mİ? GÜLTEN HANIM. ÇOK ÇALIŞKAN BİR KADINMIŞ. GECE NÖBETLERİNDE DİKKAT ETSİN. SONRA KAPATTI. EVLADIM BU NE DEMEK?”'],
      [N, 'Annenin adı. Gülten. Bu ismi annenin hastanesinden başka kim bilir? Komşular, Nazmi Usta, Tuba, Cemo. Bir de belki bir kanal, bir gri araç, bir kibar ses. Banka önündeki fotoğraftan bir kask, bir kasktan bir isim, bir isimden bir anne.'],
      [N, 'Annenin adı. Bir dolandırıcının ağzında. Annenin adı, annenin hastanesi, annenin nöbetleri. Kibar bir ses. Kibar bir tehdit.'],
      [N, 'Saadet Hanım bir mesaj daha yazıyor: “POLİS HANIMA SÖYLEDİM. TELEFONUMDA BİR ALET VAR ARTIK. KÜÇÜK. SİYAH. KİBAR ADAM ONU DA DUYDU MU ACABA?” Duymadı. Herhalde. Hülya Komiser’in cihazı ses çıkarmaz.'],
      [N, 'Hülya Komiser’i arıyorsun. Gece on biri on geçiyor. İlk çalışta açıyor. Dinliyor. “Tamam” diyor. “Annenin hastanesine bu gece bir ekip yollarım. Sivil. Annene söyleme. Korkmasın. Sen de uyu.” Uyumayacağını ikiniz de biliyorsunuz.'],
      [N, 'Telefonun ekranı elinde parlıyor. Yan odada annen uyuyor. Yarın akşam yedide nöbete gidecek. Gece nöbeti. Ondan önce, saat üç.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kontrollü Teslimat. Salı, saat üç. İşaretli bir zarf, sahte bir kutu, kurye kılığında bir yabancı ve “Ankara.” Bu sefer kibar sesin bir yüzü olacak. Ve akşam yedide annen gece nöbetine gidecek.' }
  }
};
