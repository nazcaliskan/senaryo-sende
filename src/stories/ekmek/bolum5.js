import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 5: "Sekiz On İki"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: ev/safak (mutfak, kargo), sokak (Levent metrosu, Maslak), avukat_burosu (Viral Medya, kat 14), avukat_burosu/gergin (asansör önü),
//   resmi_daire (marka ofisi), sokak/gece (Beşiktaş), kafe/gece (Hamdi Fırını), apartman/gece.
// KARAKTERLER: anne, tuna, doruk (doruk_birlikte ise Maslak’ta), gamze, hamdi, berk (mesajla).
// Okunan önceki bayraklar: doruk_*, kart_*, sahte_*, anne_*, mujgan_*, ucu_*, uc_fikir.
// Bu bölümün bayrakları:
//   video_soyle / video_sakla                annene mutfak videosu (6, 9. bölüm)
//   sozlesme_imza / sozlesme_oku / sozlesme_yok   Viral Medya sözleşmesi (buruk ve karanlık sonlar)
//   kanit_foto / kanit_tisort / kanit_yok    Viral Medya’da gördüğün (9. bölüm)
//   itiraz_anne / itiraz_bekle               marka başvurusuna itiraz (9, 10. bölüm)
//   gamze_dayan / gamze_tescil / gamze_sat   Altın Başak teklifi (8, 9. bölüm)
//   ufuk_ders / ufuk_kendi                   asansörde dublör Ufuk’a tüyo (8. bölümde iskele büfesinde görünür)
// Deliller: adres (kargo etiketi), basvuru (marka başvurusu).
// Ek sahneler (Aralık 2026): merdivende Şükran Teyze’nin defteri (e0c), asansörde Ufuk (e1b-e1c), Maslak dürümcüsü (e4c), iskelede Altın Başak tadım standı (e5f).

export const cast = {};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev e5_marka, yan e5_yan. e4 süreli karar (varsayılan kanit_yok).
  //   e0c -> g5sohbet (sohbet): metroda Müjgan Hanım “otuz yedinci maddeye bakın” -> g5_mujgan_uyardi / g5_mujgan_sustu (e2’de sözleşmede anılır) -> e1
  //   e5 bölündü: marka ofisi e5’te, itiraz formu e5m’de. Arada g5kanit (kanıt): Memur Bey “Bir şey gösterebilir misiniz?” ->
  //     g5_memur_not / g5_memur_bos (e5d’de annen anar)
  start: 'g5soguk',
  onceki: [
    ['Tuna’dan bir video geldi: senin mutfağın, annen ocağın başında, sırtı dönük.'],
    ['Reklamda kendi cümleni söyledin: “Ekmek almaya çıktım. Yatağa döndüm.”', 'sahne_kendi'],
    ['Annene “Devam et hocam” dedin. Edebiyat hesabı büyüyor.', 'anne_destek'],
    ['Müjgan Hanım’ın gizli mizah sayfasını kimseye söylemedin.', 'mujgan_sir'],
    ['Doruk’un odasında Berk’in kablolu kulaklığını buldun.', 'g4_kulaklik'],
    ['Doruk’la yarın Maslak’a beraber gidecektiniz.', 'doruk_birlikte']],
  gorevler: [
    { id: 'e5_marka', ad: 'Cümlenin sahibi', alt: 'Biri “Ucunu da yedim”i tescil ettirmeye çalışıyor. Kat on dört, Maslak.',
      adimlar: [{ id: 'video', ad: 'Annene videoyu göster' }, { id: 'sozlesme', ad: 'Sözleşmeyi imzalamadan çık' }, { id: 'kanit', ad: 'Kat on dörtten bir kanıt al' }, { id: 'memur', ad: 'Memura delil göster' }, { id: 'itiraz', ad: 'İtirazı annenle yap' }], gerek: 3,
      odul: { set: 'e5_marka', guven: { hamdi: +1 }, not: 'Hamdi Usta fırının camına bir kâğıt yapıştıracak: “Ucunu da yedim. Tescilsiz. Bizim.”' } },
    { id: 'e5_yan', ad: 'Taklitler', yan: true, alt: 'Bir dublör, bir dürümcü, bir ekmek kostümü. Herkes senin cümleni söylüyor.',
      adimlar: [{ id: 'ufuk', ad: 'Ufuk’a kendi cümlesini buldur' }, { id: 'mujgan', ad: 'Müjgan Hanım’ın uyarısını dinle' }, { id: 'gamze', ad: 'Fırına bir yol göster' }], gerek: 2,
      odul: { not: 'Ufuk günlüğüne yeni bir cümle yazacak: “Ucunu ben bıraktım.” Kendi cümlesi. Kötü ama onun.' } }],
  nodes: {
    g5soguk: { set: 'avukat_burosu', mood: 'gergin', soguk: true, lines: [
      [N, 'Bir masa, bir dönen sandalye. Ekranda senin yüzün, pijamayla, bir ekmekle.'],
      [N, 'Yerde altı karton kutu. Birinin ağzı açık. İçinde lacivert tişörtler, sarı ördekler.'],
      [N, 'Koridorun ucundan ayak sesleri. Bir kahve bardağı, bir yaka kartı. On saniye.'],
      [N, 'Bu on saniyeden önce bir annenin poşetinden bir tişört çıkacak. Sabah yedi, mutfak.']],
      next: 'e0' },

    e0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 5 · Sekiz On İki', on: ['anne'], lines: [
      [N, 'Sabah yedi. Mutfak. Annen ocağın başında, sırtı dönük. Aynı yer. Aynı hırka. Dün gece telefonda gördüğün kare, şimdi gerçek.'],
      [N, 'Pencereye bakıyorsun. Karşı apartman. Dördüncü kat. Perdeler kapalı. Üçüncü katta bir pencere aralık, içi karanlık. Bir şey parlıyor mu? Parlamıyor mu?'],
      [N, 'Perdeyi çekiyorsun. Annen dönüyor. “Ne yapıyorsun? Güneş girsin, fesleğen ölecek.” Perdeyi açıyor. Fesleğene su veriyor.'],
      [N, 'Telefonda o üç saniye hâlâ duruyor. Annen, ocak, sırtı dönük. Altında Tuna’nın cümlesi. Annen çaydanlığı kaldırıyor, sana bakıyor. Bir şey var der gibi.'],
      ['anne', 'Yüzün sarı. Dün de sarıydı. Ne oldu? Anlat. Kısa anlat, uzun anlat, ama anlat.']],
      ipucu: 'Bir video, bir anne, bir pencere. Ne söylediğin, annenin bu hikâyede seyirci mi oyuncu mu olacağını belirler.',
      choices: [
        { t: 'Telefonu uzat. Videoyu göster. Her şeyi anlat.', to: 'e0b', set: 'video_soyle', guven: { anne: +1 }, adim: 'e5_marka.video' },
        { t: '“Bir şey yok anne. Yorgunum.” Videoyu sil.', to: 'e0b', set: 'video_sakla' }] },

    e0b: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Annen videoyu izliyor. Bir kere. İki kere. Kendi sırtına bakıyor. Sonra pencereye. Sonra karşı apartmana. Gözlüğünü takıyor.', 'video_soyle'],
      ['anne', 'Beni mi çekmişler? Benim mutfağımı? Fesleğenimi? Ben otuz yıl lise öğretmenliği yaptım. Arka sırada telefonla çekeni kırk metreden görürüm.', 'video_soyle'],
      [N, 'Annen kendi telefonunu alıyor. Karşı apartmanın penceresini çekiyor, yakınlaştırarak. “Delil” diyor. “Bunu da kayda geçiyorum. Deftere.”', 'video_soyle'],
      [N, 'Videoyu siliyorsun. Çöp kutusundan da. Annen bir şey sormuyor. Çayını koyuyor. Ama kaşığı bardağa üç kere vuruyor. Üç vuruş. Anlarsın diye.', 'video_sakla'],
      [N, 'Kapı zili. Kurye. Elinde küçük, şeffaf bir poşet. İçinde lacivert bir tişört, sarı ördekler. Annenin üç yüz kırk dokuz lirası.'],
      [N, 'Annen poşeti alıyor. Tişörtü çıkarıyor. Ördekler yamuk basılmış. Biri ters. “Bu benim aldığım ördek değil” diyor. “Benim ördeklerim düzdü.”'],
      [N, 'Poşetin üstünde kargo etiketi. Gönderen: “UDY Mağaza.” Adres: “Ayazağa Mah., Gökdelen Plaza, Kat 14, Maslak.”'],
      [N, 'Kat on dört. Maslak. Tuna’nın mesajındaki kat. Aynı bina. Sahte hesap ile siyah kartvizit aynı kapının iki yüzü.']],
      next: 'e0c', delil: 'adres' },

    e0c: { set: 'apartman', on: [], lines: [
      [N, 'Sekiz buçuk. Merdiven. Elinde çöp poşeti, cebinde kargo etiketinin fotoğrafı. İkinci katta bir kapı aralanıyor. Tabii ki aralanıyor.'],
      [N, 'Şükran Teyze. Üstünde lacivert bir tişört, sarı ördekler. Yamuk. Biri ters. Yeni yıkanmış, hâlâ limon kolonyası kokuyor.'],
      [N, '“Üç tane aldım” diyor. “Biri bana, biri torunuma, biri Şevket’e. Şevket giymedi. Kedisine yatak yaptı.”'],
      [N, 'Kapının arkasından bir kedi çıkıyor. Şevket Amca’nın kedisi. Sırtında ikinci tişört, kıvrılmış, ördek yine ters. Kedi sana bakıyor. Yargılıyor.'],
      [N, 'Şükran Teyze ters ördeği okşuyor. “Para senin cebine gitti, değil mi?” diyor. Gitmedi. Bir kuruş gitmedi. Söylemiyorsun. Yüzün söylüyor.'],
      [N, 'Şükran Teyze gözlüğünü indiriyor. Kulağının arkasından kurşun kalemi alıyor. Önlüğünün cebinden kareli, kenarı yağlı bir defter çıkıyor.'],
      [N, '“Kim bunlar? Adres ver” diyor. “O köpeğe ben ad koydum. Bunları da deftere yazarım. Kırk yıllık defter. Kapıcı Recep’i bile bu defter emekli etti.”'],
      [N, '“Maslak” diyorsun. “Kat on dört.” Şükran Teyze harf harf yazıyor, dilinin ucu dışarıda. Defteri kapatıyor. “Tamam” diyor. “Artık onlar da benim defterimde. Yandılar.”'],
      [N, 'Kedi tişörtün içine geri giriyor. Kapı kapanıyor. Sen çöple merdivende kalıyorsun. Biraz daha cesur. Biraz daha kolonya kokulu.']],
      next: 'g5sohbet' },

    // Mini oyun (sohbet): metroda Müjgan Hanım yazıyor.
    g5sohbet: { set: 'sokak', lines: [
      [N, 'Metroda telefonun titriyor. Müjgan Hanım. Müjgan Hanım mesaj atmaz, fiş ister. Bugün yazıyor.']],
      ipucu: 'Müjgan Hanım fişleri de şakaları da sayar. Onun bir uyarısı, sözleşmenin bir sayfası kadar ağırdır.',
      oyun: { tur: 'sohbet', kim: 'mujgan', soru: 'Müjgan Hanım yazıyor.', akis: [
        ['mujgan', 'günaydın. bugün maslaka gidiyormuşsunuz. kulağıma geldi'],
        ['mujgan', 'sözleşme verirlerse otuz yedinci maddeye bakın. muhasebeci olarak söylüyorum, mizahçı olarak değil'],
        { secenek: [
          { t: 'Sağ olun. Neden otuz yedi?', y: 1, cevap: [['mujgan', 'kimse otuz altıdan sonrasını okumaz. sayfamın en çok beğenilen şakası buydu']] },
          { t: 'Siz nereden biliyorsunuz?', y: 0, cevap: [['mujgan', 'fiş toplayan her şeyi bilir']] },
          { t: 'Gerek yok, okumayacağım zaten.', y: -1, cevap: [['mujgan', 'okumayan imzalar. imzalayan öder']] }] },
        ['mujgan', 'sayfamı kimseye söylemediniz. teşekkür ederim', 'mujgan_sir'],
        ['mujgan', 'bugün okuyun. satır satır'],
        { secenek: [
          { t: 'Okuyacağım. Satır satır.', y: 1, sonuc: 'oku', cevap: [['mujgan', 'güzel. bir de fişini saklayın. her şeyin fişi var']] },
          { t: 'Bakarız.', y: -1, sonuc: 'bak', cevap: [['mujgan', 'bakarız diyenin fişi olmaz']] }] }],
        sonucMetni: { oku: 'Müjgan Hanım bir fiş fotoğrafı atıyor. Üstünde yazıyor: “Bir uyarı. Ücretsiz.”', bak: 'Müjgan Hanım çevrimdışı. Bir yerde bir fiş defteri kapanıyor.' } },
      choices: [
        { t: 'Müjgan Hanım’ın uyarısını dinledin.', to: 'g5sohbet_iyi', sonuc: 'oku', set: 'g5_mujgan_uyardi', guven: { mujgan: +1 }, adim: 'e5_yan.mujgan' },
        { t: 'Müjgan Hanım’ın uyarısını geçtin.', to: 'g5sohbet_kotu', set: 'g5_mujgan_sustu' }] },

    g5sohbet_iyi: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Otuz yedi. Avucuna tükenmez kalemle yazıyorsun, ilkokuldaki gibi.'],
      [N, 'Metro Levent’e giriyor. Karşındaki kadın telefonunda senin videonu izliyor. Sesi kapalı.']],
      next: 'e1' },

    g5sohbet_kotu: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Mesajın yarısı ekranda kalıyor: “otuz yedinci...”'],
      [N, 'Metro Levent’e giriyor. Karşındaki kadın telefonunda senin videonu izliyor. Sesi kapalı.']],
      next: 'e1' },
    e1: { set: 'sokak', on: ['doruk?doruk_birlikte'], lines: [
      [N, 'Sabah on. Levent. Metro. Merdivenlerden çıkıyorsun, yukarıda Maslak’ın camdan kuleleri. Her biri kendi yansımasına bakıyor.'],
      [N, 'Doruk metro çıkışında bekliyor. Pamuk yok. İlk defa Pamuk yok. “Bugün dinlemeye değil, okumaya geldim” diyor. Elinde bir kalem. Bir de cetvel.', 'doruk_birlikte'],
      [N, 'Doruk’tan bir mesaj: “Ben gelmiyorum. Kafam karışık. Bir şey olursa yaz.” Altında bir lahmacun fotoğrafı. Soğumuş.', 'doruk_destek'],
      [N, 'Doruk’tan bir mesaj: “Ben teklifi reddettim. Bu sabah aradım. Tuna güldü. ‘Fikrin değişir’ dedi. Dikkat et.”', 'doruk_vazgec'],
      [N, 'Metroda karşında bir kadın. Elinde bir dosya, dosyanın üstünde “Özgeçmiş.” Seni tanıyor. Gülümsüyor. Sonra eğilip fısıldıyor.'],
      [N, '“Pazartesi işten çıkarıldım” diyor. “Akşam eve gittim, videonu izledim. Ağlamayı bıraktım, güldüm. Bugün üç mülakatım var.” Dosyayı göğsüne bastırıyor. “Ucunu da yedim” diyor. “Ama gerisi duruyor.”'],
      [N, 'Kadın Gayrettepe’de iniyor. Kapı kapanırken el sallıyor. Dört milyon kişiden biri daha. Bir kişi daha. Tam bir kişi.'],
      [N, 'Gökdelen Plaza. Kırk iki kat. Girişte bir güvenlik görevlisi seni tanıyor. “Ucunu da yedim” diyor ve turnikeyi açıyor. Kimliğine bakmıyor.'],
      [N, 'Asansör. On dördüncü kat. Asansörün aynasında kendi yüzün. Takım, kravat. Babanın kravatı. Uğurlu.']],
      next: 'e1b' },

    e1b: { set: 'avukat_burosu', on: ['doruk?doruk_birlikte'], lines: [
      [N, 'Kapı kapanırken araya bir el giriyor. Kapı geri açılıyor. İçeri biri giriyor. Lacivert pijama, sarı ördekler. Ördekler düz. Hiçbiri ters değil.'],
      [N, 'Yirmi beş yaşlarında. Senin boyunda. Saçı senin saçın gibi taranmış, senden iyi. Koltuğunun altında plastik bir ekmek. Aynada ikiniz yan yana. Biri orijinal, biri bakımlı.'],
      [N, '“Ufuk” diyor, elini uzatıyor. “Sarıyer’deki setteydim. Ceset olan. İki dizide de ceset oldum. Şimdi siz oluyorum. Terfi.”'],
      [N, 'Asansör üçüncü katta duruyor. Biri binmeye kalkıyor, ikinizi görüyor, binmiyor. Kapı kapanıyor.'],
      [N, 'Doruk ikinize bakıyor. Sonra aynaya. Sonra yine ikinize. “Ben hangisiyle röportaj yaptım?” diyor. Kimse gülmüyor. Ufuk gülüyor. Fazla.', 'doruk_birlikte'],
      [N, 'Ufuk plastik ekmeği kaldırıyor. Ucunu koparır gibi yapıyor. Plastik kopmuyor. “Festival provası” diyor. “Tuna Bey her gün bir saat çalıştırıyor. Ucu hangi elle koparılır, bilen yok.”'],
      [N, '“Ucunu da yedim” diyor aynaya. Sonra tekrar. “Ucunu da yedim.” Her seferinde başka bir kelimeye basıyor. Hiçbiri senin sabahın değil.'],
      [N, 'Yedinci kat. Sekizinci. Ufuk sana dönüyor. Gözleri bir köpek yavrusu gibi. “Hocam bir tüyo” diyor. “Ruhu nerede bunun?” Ne diyeceksin?']],
      ipucu: 'Bir dublör, bir plastik ekmek, altı kat. Ona verdiğin cevap, bir gün sahnede senin cümleni kimin nasıl söyleyeceğini değiştirir.',
      choices: [
        { t: '“Sabah aç olacaksın. Ekmek sıcak. Elin kendisi koparır.”', to: 'e1c', set: 'ufuk_ders' },
        { t: '“Bu benim cümlem. Sen kendi cümleni bul.”', to: 'e1c', set: 'ufuk_kendi', adim: 'e5_yan.ufuk' }] },

    e1c: { set: 'avukat_burosu', on: ['doruk?doruk_birlikte'], lines: [
      [N, 'Ufuk gözlerini kapatıyor. Aç olduğunu düşünüyor. Karnı guruldıyor, gerçekten. Plastik ekmeğe bakıyor. “Bu sıcak değil ki” diyor, üzgün. Çok yakın. Bir milim.', 'ufuk_ders'],
      [N, 'Ufuk bir an bozuluyor. Sonra başını sallıyor. “Haklısınız” diyor. “Bende hiç cümle olmadı. Cesetler konuşmaz.” Plastik ekmeği koltuğunun altına geri sokuyor. Yavaşça.', 'ufuk_kendi'],
      [N, 'On dördüncü kat. Kapı açılıyor. Ufuk önce çıkıyor. Kapıdaki görevli ona “Hoş geldiniz efendim” diyor. Sana bakmıyor bile.']],
      next: 'e2' },

    e2: { set: 'avukat_burosu', on: ['tuna', 'doruk?doruk_birlikte'], lines: [
      [N, 'Kat on dört. Kapıda neon bir yazı: “VİRAL.” İçeride cam duvarlar, armut koltuklar, bir masa tenisi masası. Kimse masa tenisi oynamıyor. Herkes ekranda.'],
      [N, 'Duvarda büyük bir ekran. Üstünde bir liste: “Bu Hafta Yükselenler.” Bir numara: “UCUNU DA YEDİM.” Altında bir grafik. Kırmızı çizgi dağ gibi. Zirvede bir bayrak: “Sözleşme.”'],
      [N, 'Bir duvar daha. Fotoğraflarla dolu. Yüzler. Altlarında isimler ve sayılar. “Halay Teyze · 11 gün.” “Ağlayan Kaleci · 9 gün.” “Asansörde Şarkı Söyleyen Amca · 14 gün.” Bazılarının üstünde kırmızı bir çarpı.'],
      [N, 'Bir stajyer yanından geçerken duvarı gösteriyor. Gururla. “Mezarlık” diyor. “Biz trend üretmeyiz, trend yakalarız. Bunlar yakaladıklarımız. Çarpı olanlar sözleşmesi bitenler.”'],
      [N, 'Duvarın en sağında boş bir çerçeve. Altında kâğıt bant, üstünde kurşun kalemle: “Ucunu da Yedim · ? gün.”'],
      [N, 'Tuna cam bir odadan çıkıyor. Beyaz spor ayakkabılar. Bugün takım bordo. Elinde bir dosya. Dosyanın üstünde senin adın yazılı, yanlış yazılmış.'],
      ['tuna', 'Geldin. Biliyordum. Herkes gelir. Ben gelenleri severim, gelmeyenleri daha çok severim, çünkü sonra gelirler ve daha ucuza.'],
      [N, 'Cam odaya giriyorsunuz. Masada bir sürahi su, içinde limon dilimleri. İki bardak. Bir sözleşme. Kırk üç sayfa.'],
      [N, 'Doruk sözleşmeyi alıyor. Cetveli satırların altına koyuyor. Okuyor. Satır satır. Tuna bunu izliyor, gülümsemesi biraz incelerek.', 'doruk_birlikte'],
      ['tuna', 'Özetleyeyim. Yüzde otuz. Bütün reklamlar, bütün markalar, bütün televizyonlar bizden geçer. Yedi yüz elli bin avans. Yarın hesabında.'],
      ['tuna', 'Bir de koruma. Cümlen çalınıyor. Görüyorsun. Sahte hesaplar, tişörtler, kurslar. Biz senin için bir şey yaptık. Cümleni tescil ettirdik. Salı sabahı. Senin adına değil, bizim adımıza, çünkü sen o sırada uyuyordun.'],
      [N, 'Salı sabahı. Salı sabahı Tuna seni tanımıyordu. Salı akşamı iskelede tanıştınız.'],
      ['tuna', 'Üç yıl sonra cümle senin olur. Sözleşmenin otuz yedinci maddesi. Yazıyor. Bak.'],
      [N, 'Otuz yedinci madde. “Taraflar uygun görürse.” Taraflar uygun görürse. Bir de otuz sekizinci madde, küçük harflerle: “Yüz, ses, kıyafet ve evcil hayvan dahil.” Evcil hayvan.', 'doruk_birlikte'],
      [N, 'Müjgan Hanım’ın sabahki mesajı aklında: “Otuz yedinci madde. Kimse otuz altıdan sonrasını okumaz.”', 'g5_mujgan_uyardi'],
      [N, 'Müjgan Hanım’ın sabahki mesajını yarım okumuştun. Otuz bir şey. Otuz kaç?', 'g5_mujgan_sustu'],
      [N, 'Sözleşmenin son sayfasında bir boşluk. İmza yeri. Tuna kalemi uzatıyor. Altın bir kalem. Ağır. Ne yapacaksın?']],
      ipucu: 'Kırk üç sayfa, altın bir kalem, yedi yüz elli bin. Ne yaptığın, bu dalganın sonunda kimin sahilde duracağını belirler.',
      choices: [
        { t: 'İmzala. Yedi yüz elli bin. Kira, annen, fırın. Ne olacak ki?', to: 'e3', set: 'sozlesme_imza', guven: { doruk: -1 } },
        { t: '“Eve götürüp okuyacağım. Kırk sekiz saat.”', to: 'e3', set: 'sozlesme_oku', adim: 'e5_marka.sozlesme' },
        { t: 'Kalemi masaya bırak. “Hayır.”', to: 'e3', set: 'sozlesme_yok', guven: { doruk: +1 }, adim: 'e5_marka.sozlesme' }] },

    e3: { set: 'avukat_burosu', on: ['tuna', 'doruk?doruk_birlikte'], lines: [
      [N, 'Kalem kâğıdın üstünde kayıyor. Adın. Soyadın. Tuna sözleşmeyi kendine çekiyor, imzayı üflüyor, mürekkep kurusun diye. “Hoş geldin” diyor. “Dalgaya.”', 'sozlesme_imza'],
      [N, 'Tuna başını sallıyor. “Kırk sekiz saat” diyor. “Pazar öğlene kadar. Sonra fiyat düşer. Sen de düşersin.”', 'sozlesme_oku'],
      [N, 'Tuna kalemi alıyor. Ceketinin iç cebine koyuyor. Gülümsemesi yerinde. Gözleri yerinde değil. “Peki” diyor. “O zaman dalga seni boğar. Ben izlerim. Ben iyi izlerim.”', 'sozlesme_yok'],
      [N, 'Tuna kapıyı açıyor. “Asansör sağda” diyor. Sağa dönüyorsun. Koridorun sonunda asansör. Asansörün önünde bir masa. Masada bir ekran.']],
      next: 'e4' },

    e4: { set: 'avukat_burosu', mood: 'gergin', on: [], sure: 8, lines: [
      [N, 'Masada kimse yok. Çalışan kahve almaya gitmiş, sandalyesi hâlâ dönüyor. Ekran açık. Bir sosyal medya paneli.'],
      [N, 'Ekranın sol üstünde bir profil fotoğrafı. Sen. Pijama, ördekler, ekmek. “@ucunudayedim.resmi · Yönetici: VM-Sosyal.” Gelen mesajlar: dört bin. Satışlar: bin iki yüz on bir.'],
      [N, 'Masanın yanında karton kutular. Üst üste. Altı tane. Birinin ağzı açık. İçinde lacivert tişörtler, sarı ördekler, yamuk. Biri ters.'],
      [N, 'Kutuların üstünde aynı etiket. Annenin poşetindeki etiket. “UDY Mağaza. Kat 14.”'],
      [N, 'Koridorun ucundan ayak sesleri. Bir kahve bardağı, bir el, bir yaka kartı. On saniye. Belki sekiz. Ne yapacaksın?']],
      ipucu: 'On saniye, bir ekran, bir kutu. Ne aldığın, bir gün herkesin önünde neyi gösterebileceğini belirler.',
      choices: [
        { t: 'Telefonunu çıkar. Ekranın fotoğrafını çek.', to: 'e4b', set: 'kanit_foto', adim: 'e5_marka.kanit' },
        { t: 'Kutudan bir tişört al, ceketinin içine sok.', to: 'e4b', set: 'kanit_tisort', adim: 'e5_marka.kanit' },
        { t: 'Hiçbir şeye dokunma. Asansöre bin.', to: 'e4b', set: 'kanit_yok', varsayilan: true }] },

    e4b: { set: 'avukat_burosu', mood: 'gergin', on: [], lines: [
      [N, 'Çek. Bir. İki. Ekranın parlaması fotoğrafın yarısını kapatıyor. Üçüncüde net. “Yönetici: VM-Sosyal.” Ayak sesleri köşede. Telefonu cebine.', 'kanit_foto'],
      [N, 'Kutuya uzanıyorsun. Bir tişört. Ceketin içine. Ceket bir beden büyük, babanınki. Ördekler göğsünde, ceketin altında, ters.', 'kanit_tisort'],
      [N, 'Ellerini cebine sokuyorsun. Asansörün düğmesine dirseğinle basıyorsun. Bazen hiçbir şeye dokunmamak da bir karardır.', 'kanit_yok'],
      [N, 'Çalışan geliyor. Yirmi iki, yirmi üç yaşında. Seni görünce duruyor. Kahvesini masaya bırakıyor. Ekrana bakıyor, sana bakıyor. “Ucunu da yedim” diyor. Fısıltıyla. Gülümsemiyor.'],
      [N, 'Asansör geliyor. Kapılar kapanırken çalışanın ekranı kapattığını görüyorsun. Elleri titriyor. Senin de.']],
      next: 'e4c' },

    e4c: { set: 'sokak', on: ['doruk?doruk_birlikte'], lines: [
      [N, 'Öğlen on iki. Maslak. Plazanın arkasında bir dürümcü. Tek masa, iki tabure, bir tüp. Plaza çalışanları ayakta yiyor, yaka kartları soslu.'],
      [N, 'Menüde el yazısıyla yeni bir satır. “Ucunu Da Yedim Dürüm. Ucu yok. Yüz yirmi lira.” Normal dürüm doksan.'],
      [N, '“Farkı ne?” diyorsun. Dürümcü bıçağı bilerken omuz silkiyor. “Ucunu ben yiyorum” diyor. “Otuz lira benim ucuma. Moda bu abi.”'],
      [N, 'Sonra yüzüne bakıyor. Bıçak duruyor. Tüpün sesi duruyor. “Yok artık” diyor. Kalkıyor, menüdeki satırın üstünü bir kalemle çiziyor. Kalın kalın.'],
      [N, '“Sana bedava” diyor. “Ucuyla. Ama bir şartla. Burada ye. Fotoğraf çekeceğim, duvara asacağım. Altına yazacağım: Orijinali burada yedi.”'],
      [N, 'Doruk kendi dürümünü yarıya kadar yiyor. Sonra ucunu koparıp sana uzatıyor. “Al” diyor. “Bugün senin günün değil. Bari ucun olsun.”', 'doruk_birlikte'],
      [N, 'Ağzın dolu. Telefon titriyor. Annen. “Marka ofisi saat ikide. Ben sıra numarası aldım bile. Seksen yedi. Gel. Dürüm yiyorsan çabuk ye, kokunu memura duyurma.”'],
      [N, 'Annen nereden bildi? Bilmiyorsun. Duvarda flaş patlıyor. Fotoğrafta ağzın dolu, gözlerin kocaman. Orijinal.']],
      next: 'e5' },

    e5: { set: 'resmi_daire', on: ['anne'], tepki: [{ satir: 2, secenekler: [{ t: 'Anne, sakin.', y: 0, cevap: 'Sakinim. Öğretmen sakinliği.' }, { t: 'Söyle hocam!', y: 1, ifade: 'kahkaha', cevap: 'Söylerim. Hep söylerim.' }, { t: 'Rezil etme beni.', y: -1, cevap: 'Rezil olan ben değilim.' }] }], lines: [
      [N, 'Öğleden sonra iki. Bir devlet dairesi. Bekleme salonu, numaratör, bir ficus. Ficusun yaprakları tozlu. Numaratör seksen yedide takılmış.'],
      [N, 'Annen yanında. Çantasında bir dosya, dosyada bir defter, defterde bugünün tarihi altı çizili. Öğle yemeğini yememiş, “savaşta yemek olmaz” demiş.'],
      ['anne', 'Bu ülkede bir cümle tescil ettirilebiliyor mu? Benim çocuğumun cümlesi? Dilbilgisi kimseye ait değildir. Türk Dil Kurumu bile cümle satmaz.'],
      [N, 'Sıra geliyor. Memur Bey gözlüklü, sakin, kırk yıllık bir sabırla. Ekrana bir şey yazıyor. Döndürüyor.'],
      [N, 'Ekranda: “UCUNU DA YEDİM. Başvuru sahibi: Viral Medya İletişim Ltd. Şti. Sınıflar: 25 giyim, 30 ekmek ve unlu mamuller, 41 eğlence. Başvuru tarihi ve saati: Salı, 08.12.”'],
      [N, 'Sekiz on iki. Videonun ertesi sabahı. Sen o saatte uyuyordun. Tuna seninle ondan on bir saat sonra tanıştı. İskelede, beyaz ayakkabılarla, sörf tahtası satarak.'],
      [N, 'Memur Bey bir satır aşağı iniyor. “Bir başvuru daha var aynı şirketten. Çarşamba. UCU. Sınıf otuz bir. Evcil hayvan maması.”'],
      ['anne', 'Köpeği de mi? Köpeğin adını da mı? O köpeğin adını Şükran koydu! Kurşun kalemle!'],
      ], next: 'g5kanit' },

    // Mini oyun (kanıt): Memur Bey bir delil istiyor.
    g5kanit: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Memur Bey gözlüğünü indiriyor. “İtiraz edecekseniz” diyor, “bir şey gösterin. Laf değil. Tarih, adres, ne varsa.”'],
      ['anne', 'Göster evladım. Ödevini getirdin mi?']],
      ipucu: 'Memur tarihe ve adrese bakar. Başvurunun adresiyle aynı adresi taşıyan bir şey, ya da başvurudan önceki bir tarih.',
      oyun: { tur: 'kanit', soru: 'Memur Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'adres', delil: 'adres', sonuc: 'dogru', tepki: 'Memur kargo etiketine bakıyor. “Kat on dört. Başvuru da kat on dört.” Kaşını kaldırıyor.' },
        { id: 'video', ad: 'İskele videosu', t: 'Telefonunda. Dört milyon izlenme. Altında tarih.', sonuc: 'dogru', tepki: 'Memur videonun tarihine, sonra başvurunun tarihine bakıyor. “Video önce.” Bir şey not ediyor.' },
        { id: 'tisort', ad: 'Ördekli tişört', t: 'Kat on dörtteki kutudan. Ceketinin içinde.', if: 'kanit_tisort', sonuc: 'dogru', tepki: 'Memur tişörtün etiketine bakıyor: “UDY Mağaza.” Başvurudaki firma adına bakıyor. Aynı harfler.' },
        { id: 'kravat', ad: 'Babanın kravatı', t: 'Boynunda. Bugün ilk kez taktın.', sonuc: 'yanlis', tepki: '“Güzel kravat” diyor Memur Bey. “Delil değil.”' },
        { id: 'uc', ad: 'Bir ekmeğin ucu', t: 'Cebinde. Sabahtan kalma.', sonuc: 'komik', tepki: 'Memur Bey ekmeğin ucuna bakıyor. “Bunu tescil edemeyiz” diyor. “Ama yiyebilirim.” Yiyor.' }],
        sonucMetni: { dogru: 'Memur Bey bir şey not ediyor. Altını çiziyor. Annen bunu görüyor ve dikleşiyor.', yanlis: 'Memur Bey kalemini bırakıyor. “Başka bir şey var mı?”', komik: 'Memur Bey ucu bitiriyor. “Formu vereyim” diyor. “Gerisi size kalmış.”' } },
      choices: [
        { t: 'Memur Bey delili not aldı.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_memur_not', adim: 'e5_marka.memur' },
        { t: 'Memur Bey’e bir şey kanıtlayamadın.', to: 'g5kanit_kotu', set: 'g5_memur_bos' }] },

    g5kanit_iyi: { set: 'resmi_daire', on: ['anne'], lines: [
      ['anne', 'Gördün mü? Altını çizdi. Bir öğretmen altını çiziyorsa iş bitmiştir.'],
      [N, 'Annen çantasındaki defterde aynı satırın altını kendisi de çiziyor. Bir kere de senin için.']],
      next: 'e5m' },

    g5kanit_kotu: { set: 'resmi_daire', on: ['anne'], lines: [
      ['anne', 'Ödevini getirmemişsin. Olsun. Ben getirdim.'],
      [N, 'Annen defterini açıp memura uzatıyor. Memur Bey deftere bakıyor, bir şey anlamıyor, kibarca geri veriyor.']],
      next: 'e5m' },

    e5m: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Memur Bey annene bakıyor. Bir şey söylemiyor. Bir kâğıt çıkarıyor. “Marka İtiraz Formu.” “Yayından sonra iki ay içinde itiraz edilebilir” diyor. “Ama itiraz edenin elinde delil olmalı. Cümlenin size ait olduğunu, onlardan önce kullandığınızı gösteren bir şey.”'],
      [N, 'Delil. Cümlenin ilk söylendiği an. O an iskelede iki kamerada kaldı. Biri Doruk’ta. Biri, kesilmemiş hâliyle, bir başkasında. Ne yapacaksın?']],
      ipucu: 'Bir form, bir saat, bir dava. Ne zaman başladığın, bu cümlenin bir gün kimin ağzında kalacağını belirler.',
      choices: [
        { t: 'Formu şimdi doldur. Annen imzalasın tanık olarak.', to: 'e5b', set: 'itiraz_anne', guven: { anne: +1 }, adim: 'e5_marka.itiraz' },
        { t: 'Formu al, katla. Önce delili bul. Kesilmemiş kayıt.', to: 'e5b', set: 'itiraz_bekle' }] },

    e5b: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Formu dolduruyorsun. Annen tanık olarak imzalıyor. İmzası bir el yazısı dersinden çıkma: eğik, düzgün, sonunda bir kıvrım. Memur Bey mühür basıyor. Ses yankılanıyor.', 'itiraz_anne'],
      [N, '“Delil sonra eklenebilir” diyor Memur Bey. “Ama dosya açıldı. Karşı taraf bugün bildirim alır.” Bugün. Tuna bugün bilecek.', 'itiraz_anne'],
      [N, 'Formu katlayıp cebine koyuyorsun. Annen sana bakıyor. “Akıllıca” diyor. “Ama yavaş. Yavaş akıllılık bazen akılsızlıktır.” Bunu da bir derste söylemişti, yirmi yıl önce.', 'itiraz_bekle'],
      [N, 'Dışarı çıkıyorsunuz. Annen merdivende duruyor. Ficus’a bakıyor. Sonra sana. “Sekiz on iki” diyor. “Bunu unutma. Saatler yalan söylemez. İnsanlar söyler.”']],
      next: 'e5d', delil: 'basvuru' },

    e5d: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Dairenin önünde bir merdiven. Annen bir basamağa oturuyor. Çantasından bir ayran, bir de kâğıda sarılı iki poğaça çıkarıyor. “Savaş bitti” diyor. “Şimdilik. Yemek vakti.”'],
      ['anne', 'İlk öğretmenlik yılımda bir öğrencim bir şiir getirdi. Çok güzel bir şiir. Okudum, ağladım. Sonra bir kitapta buldum aynısını. Başka birinin şiiri.'],
      ['anne', 'Çocuğu çağırdım. Kızmadım. Sordum: “Neden?” Dedi ki: “Hocam, benimki kimsenin umurunda olmaz.” Otuz yıl o cümleyi düşündüm.'],
      [N, 'Annen defterine bakıyor: “Memur not aldı. Not alan memur unutmaz. Ben öğretmenim, bilirim.”', 'g5_memur_not'],
      [N, 'Annen defterini kapatıyor: “Delilsiz itiraz, ödevsiz derse girmek gibi. Ama girdik.”', 'g5_memur_bos'],
      [N, 'Annen ayranı açıyor, kapağını yalamıyor, ilk defa. Sana uzatıyor. “Senin cümlen herkesin umurunda oldu” diyor. “Bu yüzden çaldılar. Sen değerli bir şey söyledin. Kendi haberin olmadan.”'],
      ['anne', 'O çocuk sonra kendi şiirini yazdı. Çok kötü bir şiirdi. Ama onundu. Ben ona tam not verdim. Müdür kızdı. Yine verdim.']],
      next: 'e5f' },

    e5f: { set: 'iskele', on: ['anne'], tepki: [{ satir: 3, secenekler: [{ t: 'Ver hocam ayarını!', y: 1, ifade: 'kahkaha', cevap: 'Veriyorum zaten.' }, { t: '(standa bak)', y: 0 }, { t: 'Anne, yapma.', y: -1, cevap: 'Yaparım. Emekliyim.' }] }], lines: [
      [N, 'Akşamüstü beş. Beşiktaş iskelesi. Her şeyin başladığı yer. Bugün yerinde bir stant var. Sarı tente, kocaman harfler: “Altın Başak · Ücretsiz Tadım.”'],
      [N, 'Standın önünde dev bir ekmek kostümü. İçinde biri terliyor. Kostümün tepesinde koparılmış bir uç, süngerden. Kostüm el sallıyor. Kimse el sallamıyor.'],
      [N, 'Tezgâhta paketli dilimler. Bir kadın tabelayı okuyor: “Yakında: Ucunu Da Yedim Ekmeği.” Annen tabelayı okuyor. Gözlüğünü takıyor. Bir daha okuyor.'],
      ['anne', 'Yakında mı? Yakında kimin? Bu cümle benim evimden çıktı, menemen için. Menemenin hakkı da mı onlarda?'],
      [N, 'Ekmek kostümü annene bir dilim uzatıyor. Annen dilimi alıyor. Kokluyor. Esnetiyor. Bırakıyor, dilim geri dönmüyor. “Bu ekmek değil” diyor. “Bu sünger.”'],
      [N, 'Şevket Amca bankta. Bedava dilimleri toplamış, güvercinlere atıyor. Güvercinler geliyor. Kokluyor. Geri çekiliyorlar. Bir tanesi bile yemiyor.'],
      [N, '“Bak” diyor Şevket Amca, sana. “Güvercin bile yemiyor. Güvercin her şeyi yer. Geçen hafta benim takma dişimi yemeye çalıştı.”'],
      [N, 'Kostümün içinden kısık bir ses geliyor. “Hocam ben de yemiyorum” diyor. “Günlüğüm bin iki yüz. Çıkınca Hamdi Fırını’na gideceğim.” Kostüm sana el sallıyor. Bu sefer sen de sallıyorsun.']],
      next: 'e5c' },


    e5c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Akşam yedi. Beşiktaş. Çarşının ışıkları yanmış. Kartal heykelinin önünde bir sokak çalgıcısı “Ucunu da yedim” diye bir şarkı uydurmuş, saz eşliğinde. Üç kişi para atıyor.'],
      [N, 'Bir dükkânın vitrininde tişörtler. Lacivert, sarı ördek. “Ucunu da yedim. Orijinal.” Hiçbiri orijinal değil. Hepsi aynı yamuk ördek.'],
      [N, 'Bir simitçi tablasına bir karton dikmiş: “Ucunu yemediğimiz simit.” Kartonun altında bir ok, simitlere doğru. Herkes bir şey satıyor. Senin hiçbir şeyin satılmıyor.'],
      [N, 'Telefonun titriyor. Necdet Bey. Yatağın üstünden aradığı belli, sesi yastığa gömülü. “Reklam montajda” diyor. “Pazartesi akşam ana haberden önce. Martı da var, Paşa da var, devrilen yatak da var. Muhteşem. Bir de Müjgan Hanım fişleri bitirdi. Martı çekicisine bir fiş daha yazdırmış. Kadın bir dahi.”'],
      [N, 'Fırının sokağına dönüyorsun. Kuyruk yok. Kepenk yarıya inik. İçeriden bir ses. Gamze’nin sesi. Yüksek. Sonra alçak. Sonra hiç.']],
      next: 'e6' },

    e6: { set: 'kafe', mood: 'gece', on: ['gamze', 'hamdi'], lines: [
      [N, 'Fırın. Raflar boş. Tezgâhta bir dosya, bir kalem, bir hesap makinesi. Hamdi Usta tabureye oturmuş. Sağ eli titriyor. Sol eliyle sağ elini tutuyor.'],
      ['hamdi', 'Bir şey yok. Bir şey yok dedim. Dört günde on iki bin ekmek. Kırk beş yılda bir günde bu kadar ekmek yapmadım. El de yoruldu. El de insan.'],
      [N, 'Gamze tezgâhın arkasında. Gözleri kızarık. Önünde yeni bir e-posta çıktısı. Altın Başak. Bu sefer altı milyon.'],
      ['gamze', 'Altı milyon. Bir de yeni bir ürün istiyorlar. “Ucunu Da Yedim Ekmeği. Hamdi Fırını tarifiyle. Yüz kırk şubede.” Babamın adı, babamın tarifi, senin cümlen. Hepsi bir ambalajda.'],
      [N, 'E-postanın altında imzalar. Altın Başak Genel Müdürü. Bir de altında küçük, gri harfler: “İletişim ve marka ortağımız: Viral Medya.”'],
      [N, 'Viral Medya. Cümleyi Salı sabahı tescil ettiren şirket. Ekmeği satacak şirketin ortağı. Cümle de, ekmek de, köpek de aynı kat on dörtte.'],
      ['gamze', 'Babamın elleri titriyor. Kira üç kat. Makine öksürüyor. Ben bir otopark rampası çizerken bile bu kadar korkmadım.'],
      ['hamdi', 'Tarifimi istiyorlarmış. Tarif ne? Un, su, tuz, maya. Herkes biliyor. Tarif el. Tarif saat dörtte kalkmak. Tarif kırk beş yıl. Bunu ambalaja nasıl koyacaklar?'],
      ['hamdi', 'Rahmetli Saniye derdi ki: “Hamdi, ekmeğin ucu en çok kızaranıdır. Sen de kızarırsın, ucu olursun.” Ne demek istediğini bilmezdim. Şimdi biliyorum. Bilmek istemiyorum.'],
      [N, 'Hamdi Usta kalkmaya çalışıyor. Kalkamıyor. Yeniden oturuyor. Önlüğünün cebinden bir bez çıkarıp elini siliyor. Temiz elini.'],
      [N, 'Gamze sana bakıyor. Bu sefer kaşında un yok. Ne diyeceksin?']],
      ipucu: 'Altı milyon, titreyen bir el, kırk beş yıllık bir tabela. Ne önerdiğin, bu fırının kapısının bir yıl sonra açık olup olmayacağını belirler.',
      choices: [
        { t: '“Dayanın. Bir hafta. Bu adamı ben tanıyorum. Bir hafta.”', to: 'e6b', set: 'gamze_dayan', guven: { hamdi: +1 }, adim: 'e5_yan.gamze' },
        { t: '“Önce siz tescil edin. Yarın sabah. Hamdi Fırını adını, kendi adınıza.”', to: 'e6b', set: 'gamze_tescil', guven: { gamze: +1 }, adim: 'e5_yan.gamze' },
        { t: '“Satın. Altı milyon. Ustanın eli için. Kimse sizi suçlayamaz.”', to: 'e6b', set: 'gamze_sat', guven: { hamdi: -1 } }] },

    e6b: { set: 'kafe', mood: 'gece', on: ['gamze', 'hamdi'], lines: [
      [N, 'Hamdi Usta başını kaldırıyor. “Bir hafta” diyor. “Kırk beş yıl dayandım. Bir hafta daha dayanırım. Ama sen de dayan.” Bunu sana söylüyor. Gözleri seninkinde.', 'gamze_dayan'],
      [N, 'Gamze kalemi alıyor. Bir kâğıda yazıyor: “Hamdi Fırını. 1979. Tescil.” Sonra altına: “Yarın sabah dokuz.” Kâğıdı kasanın üstüne bantlıyor. Hamdi Usta okuyor. “Bizim adımızı bize mi satacaklar?” diyor. “Yok. Önce biz alırız.”', 'gamze_tescil'],
      [N, 'Gamze sana bakıyor. Uzun. “Sen de mi?” diyor. Sonra başını çeviriyor. “Haklısın belki. Haklısın da.” Hamdi Usta hiçbir şey söylemiyor. Hamdi Usta tabureden kalkıyor bu sefer. Merdivenden aşağı iniyor. Tek başına.', 'gamze_sat'],
      [N, 'Merdivenin dibinden bir havlama. Ucu. Hamdi Usta’nın adımlarını tanıyor.', 'ucu_sakla'],
      [N, 'Gamze tezgâhın altından iki sıcak ekmek çıkarıyor. Son tepsiden ayırmış. Birini sana veriyor. “Annene” diyor. “Bugün yine pijamayla çıkmadın. Aferin.”']],
      next: 'e6c' },

    e6c: { set: 'ev', mood: 'gece', on: ['anne'], tepki: [{ satir: 1, secenekler: [{ t: 'Harikasın hocam.', y: 1, ifade: 'gulumse', cevap: 'Biliyorum. Yine de söyle.' }, { t: '(ekmeği uzat)', y: 0 }, { t: 'Yeter artık anne.', y: -1, cevap: 'Daha üçüncü dersteyiz.' }] }], lines: [
      [N, 'Ev. Annen salonda, karton tahtanın önünde. Telefon bir tripodda. Tripodu kim aldı? Annen aldı. Bugün. Kırk dokuz liraya.'],
      ['anne', 'Üçüncü ders: İntihal. Başkasının cümlesini kendi cümlesiymiş gibi satmak. Örnek: bir şirket. Kat on dört. Adını vermiyorum. Henüz.'],
      [N, 'Annen kartona tebeşirle yazıyor: “KOPYA = HIRSIZLIK.” Altını iki kere çiziyor. Telefona dönüyor. “Bu dersin ödevi: bir sahte hesabı şikâyet edin. Yarın kontrol edeceğim.”'],
      [N, 'Takipçi sayısı ekranın köşesinde: iki yüz on bin. Annen seni görünce kaydı durduruyor. Ekmeği alıyor, ucuna bakıyor. Ucu duruyor.'],
      ['anne', 'Ucunu yememişsin. Büyüdün demek.'],
      [N, 'Annen ekmeği mutfağa götürüyor. Mutfaktan sesi geliyor: “Ama büyümek de bir şey kaybetmektir. Bunu da dördüncü derste anlatacağım.”']],
      next: 'e7' },

    e7: { set: 'apartman', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece on bir. Merdiven. Çöpü atmaya iniyorsun. Şükran Teyze’nin kapısının önünde bir tabak: iki dilim ekmek, bir kâse su. Ucu için. Ucu burada olsun olmasın, tabak her gece orada.'],
      [N, 'Telefon titriyor. Doruk: “Yarın gece. Gece Kuşu. Canlı yayın. Bizi çağırdılar. İkimizi. Yapımcı Viral Medya’nın müşterisiymiş.”'],
      [N, 'Bir mesaj daha: “Sunucu bir soru soracakmış. Önceden söylediler. ‘Video kurgu mu?’ Tuna bana dedi ki: ‘Evet de. Kurgu de. İkinci dalga öyle gelir.’”'],
      [N, 'Sonra başka bir numara. Kayıtlı değil. Profil fotoğrafı yok. Sadece bir isim: “Kadraj Dışı.”'],
      [N, 'Kadraj Dışı’ndan mesaj: “Kesilmemiş kayıt bende. Doruk olmadan konuşalım. Pazar. Kadıköy.”']],
      gelecek: 'Canlı yayında bir stüdyo, masalarda seyirciler, bir sunucunun hazır sorusu; bir de kulisten bir milyon yüz bin kişiye yazan biri.' }
  }
};
