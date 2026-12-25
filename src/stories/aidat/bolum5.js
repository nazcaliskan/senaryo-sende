import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 5: "Yeşil Defter"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: ev (12 numara, Necdet Bey’in dairesi; 7 numara), kafe (Moda kahvecisi), sokak (Kartal), apartman (lobi, gece).
// KARAKTERLER: lal, ferruh, remzi, hulusi, ezgi, kaya, gulseren.
// Okunan önceki bayraklar: k4_burak_savun / k4_burak_teslim, k4_kamera_nalan / k4_kamera_sakla / k4_kamera_kes, k3_kaya_*,
//   k2_lal_dogru / k2_lal_sakla, g4_makbuz, supheli_ferruh.
// Büyük kararlar: k5_lal_yakin / k5_lal_is / k5_lal_ani (e1), k5_teklif_kabul / k5_teklif_red / k5_teklif_kayit (e4, süreli).
// Küçük bayraklar: ev_foto / ev_mektup / ev_dosya, kapi_sakla / kapi_lal / kapi_soru, selim_hulusi / selim_ezgi,
//   g5_cayci_tanidi / g5_cayci_tanimadi, kaya_lal_arkadas / kaya_lal_bilmem / kaya_lal_sen.
// Delil: fatura (e3c, her yolda).

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 'a5_defter', ad: 'Yeşil defter', alt: 'Necdet Bey’in kasası açılıyor. S. A. kim, F. ne imzaladı?',
      adimlar: [{ id: 'kasa', ad: 'Kasayı aç' }, { id: 'selim', ad: 'S. A.’nın adını bul' }, { id: 'cayci', ad: 'Kartal’daki dükkânı sor' }], gerek: 2,
      odul: { guven: { lal: +1 }, not: 'Lal sana daha çok güveniyor · sezon ipucu: Yükselen Asansör’ün posta kutusunu hep aynı adam boşaltıyor.' } }],
  onceki: [
    ['Burak’ı komisere karşı savundun. Burak o gece duyduğu sesi anlatacağını söyledi.', 'k4_burak_savun'],
    ['Burak’ı komisere teslim ettin. Gece karakolda kaldı.', 'k4_burak_teslim'],
    ['Burak sana baktığında sustun.', 'k4_burak_sus'],
    ['Kapı zili kaydını hemen, olduğu gibi komisere yolladın.', 'k4_kamera_nalan'],
    ['Kapı zili kaydını bir gece sakladın.', 'k4_kamera_sakla'],
    ['Kapı zili kaydını Kaya için kestin.', 'k4_kamera_kes'],
    ['Kayıttaki baston ucu metal ve gevşek: her vuruşta iki tık, aralarında on bir milisaniye.']],
  nodes: {
    g5soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Kartal’da bir ara sokak. Kepengi inik bir dükkânın üstünde yarısı düşmüş bir tabela duruyor: “YÜKSELEN ASAN…” Gerisi yerde, bir su birikintisinin içinde.'],
      [N, 'Kepengin yanındaki posta kutusu ağzına kadar dolu. İçinden faturalar, reklam broşürleri ve bir sigorta poliçesi taşıyor.'],
      [N, 'Altı yıldır her ay bu kutuyu biri boşaltıyor. Bugün kim olduğunu öğrenmek için bir fotoğraf ve bir çaycı yetecek.']],
      next: 'e0' },

    e0: { set: 'ev', bolum: 'Bölüm 5 · Yeşil Defter', on: ['lal'], adim: 'a5_defter.kasa', lines: [
      [N, 'Sabah on. On iki numaranın kapısında Lal’le duruyorsunuz. Lal’in avucunda dün gece kapının önüne bırakılmış zarftan çıkan küçük bir anahtar var.'],
      [N, 'Necdet Bey’in dairesi bir müze gibi. Her çekmecenin üstünde bir etiket, her etiketin altında bir tarih. Kitaplıkta yirmi iki yıllık yeşil defterler sıra sıra duruyor.'],
      ['lal', 'Kasa yatak odasında, dolabın içinde. Şifresi olduğunu sanıyordum. Meğer sadece anahtar istiyormuş. Dedem şifrelere güvenmezdi, unutulur derdi.'],
      [N, 'Anahtar dönüyor. Kasanın içinde üç şey var: bir düğün fotoğrafı, yarım kalmış bir mektup ve banka dekontlarıyla dolu ince bir dosya.'],
      [N, 'Fotoğrafta bir gelin ve jöleli saçlı, papyonlu, otuzlarında bir damat var. Gelinin yanında Ferruh Bey duruyor, bastonsuz ve gülümseyerek. Arkasında “Defne ile Selim, 2019” yazıyor.'],
      [N, 'Lal kasanın önünde diz çökmüş, hiçbirine dokunmuyor. Sana bakıp “Sen al” diyor.']],
      ipucu: 'Bir kasada üç şey varsa, ilk hangisine uzandığın bugünün geri kalanını belirler.',
      choices: [
        { t: 'Düğün fotoğrafını al. Damadın yüzüne iyi bak.', to: 'e0b', set: 'ev_foto' },
        { t: 'Yarım kalan mektubu al.', to: 'e0b', set: 'ev_mektup', guven: { lal: +1 } },
        { t: 'Dekont dosyasını al. Rakamlara bak.', to: 'e0b', set: 'ev_dosya', guven: { nalan: +1 } }] },

    e0b: { set: 'ev', on: ['lal'], lines: [
      [N, 'Damadın yüzü sana tanıdık geliyor. Kahvecideki gazete ilanında bir isim yırtılmıştı, ama Ezgi “S. A.” demişti. Selim A.', 'ev_foto'],
      [N, 'Mektup Necdet Bey’in el yazısıyla: “Sayın komşularım. Yedek akçemizden dört yüz bin lira…” İkinci paragrafın ortasında kesiliyor. Lal mektubu okumak istemiyor, “Sonra” diyor.', 'ev_mektup'],
      [N, 'Dekontlar altı yıl boyunca her ay aynı hesaba gitmiş: Yükselen Asansör Ltd. Şti. Her birinin köşesinde Necdet Bey kırmızı kalemle “onay: F.” yazmış.', 'ev_dosya'],
      [N, 'Kasanın kapağının iç yüzüne bir kâğıt yapıştırılmış: “Lal’e. Yeşil defterlerin hepsi senin. Para üstünü iki kere say.”'],
      [N, 'Kasanın en dibinde, yeşil kadife bir kılıfın içinde bir de pirinç zil duruyor. Toplantı zilinin eski, ilk hâli. Lal zile dokununca küçük bir “ding” çıkıyor.'],
      ['lal', 'Bu zili ben çocukken çalardım. Dedem “toplantı açıldı” derdi. Sonra bana para üstü verirdi. İki kere sayarak.']],
      next: 'e1' },

    e1: { set: 'ev', on: ['lal'], lines: [
      [N, 'Lal dedesinin koltuğuna oturuyor. Kahverengi, kolları aşınmış bir koltuk; tam Necdet Bey’in kollarının durduğu yerde deri incelmiş.'],
      ['lal', 'Son konuşmamızda ona bağırdım. Dört yüz bin lirayı polise söyle dedim, kendin uğraşma. “Önce kendim bakarım” dedi. Ben de “inatçı ihtiyar” dedim.'],
      ['lal', 'Son sözüm buydu. İnatçı ihtiyar. Sonra telefonunu açmadım.'],
      [N, 'Sehpanın üstünde Necdet Bey’in okuma gözlüğü duruyor; camları silinmiş, sapları katlanmış.'],
      [N, 'Lal koltuğun kollarını sıkıyor. Ağlamıyor; ağlamamak için bütün gücünü kullandığı belli.'],
      [N, 'Kasadaki fotoğraf, mektup ve dekontlar kucağında duruyor. Lal’e şimdi ne söyleyeceğin, bundan sonra ona nasıl yaklaşacağını belirleyecek.']],
      ipucu: 'Lal sana iki şey verebilir: güvenini ve yasını. Hangisini istediğini seç.',
      choices: [
        { t: 'Koltuğun yanına diz çök, elini tut. “O apartmanı sana bıraktı. Seni de bana.”', to: 'e1b', set: 'k5_lal_yakin', guven: { lal: +2 },
          buyuk: 'Lal’in elini tuttun.' },
        { t: '“Özür dilemek için geç ama hesap sormak için değil. Onun işini bitirelim.”', to: 'e1b', set: 'k5_lal_is', guven: { lal: +1, nalan: +1 },
          buyuk: 'Lal’e “onun işini bitirelim” dedin.' },
        { t: '“Bana onu anlat. İnatçı ihtiyardan önce kimdi?”', to: 'e1b', set: 'k5_lal_ani', guven: { lal: +1, gulseren: +1 },
          buyuk: 'Lal’e dedesini anlattırdın.' }] },

    e1b: { set: 'ev', on: ['lal'], lines: [
      [N, 'Lal bir an şaşırıyor. Sonra parmakları seninkilerin arasına giriyor ve uzun süre öyle kalıyorsunuz. Sonra ağlıyor, sessizce, bir kez.', 'k5_lal_yakin'],
      ['lal', 'Bir haftadır kimse bana dokunmadı. Herkes “başın sağ olsun” diyor ve elini cebine koyuyor.', 'k5_lal_yakin'],
      [N, 'Lal başını kaldırıyor. Gözleri kuru. “Tamam” diyor. “İnatçı ihtiyarın işini bitirelim.” Dekontları sırayla yere diziyor.', 'k5_lal_is'],
      ['lal', 'Sen ölçersin, ben sayarım. Dedem de öyle yapardı. Kuruşu kuruşuna.', 'k5_lal_is'],
      [N, 'Lal gülümsüyor, ilk kez. Dedesinin gençken Haydarpaşa’da bankacı olduğunu, her pazar onu vapura bindirip simit aldığını anlatıyor.', 'k5_lal_ani'],
      ['lal', 'Simitçiye bile fiş keserdi. Simitçi gülerdi, dedem de gülerdi. Sonra fişi saklardı. Hepsi bir kutuda duruyor.', 'k5_lal_ani'],
      [N, 'Tam o sırada kapı çalıyor. Üç kez, kibarca. Lal elini çekip kapıya bakıyor.']],
      next: 'e2' },

    e2: { set: 'ev', on: ['ferruh', 'lal'], lines: [
      [N, 'Kapının arkasından yumuşak, saygılı bir ses geliyor: “Lal Hanım, benim, Ferruh. Bir dakikanızı alabilir miyim?”'],
      [N, 'Masanın üstünde Ferruh Bey’in kızının düğün fotoğrafı, dekontlar ve yarım mektup açık duruyor. Kapı kilitli değil.'],
      ['ferruh', 'Yönetici olarak Necdet’in bazı dosyalarını teslim almam gerekiyor. Usulen. Bir de başsağlığına geldim tabii.'],
      [N, 'Lal kapıya, sonra masaya bakıyor. Sonra sana. Elinin kapı koluna doğru uzandığını görüyorsun.']],
      ipucu: 'Ferruh Bey bu masada neyi görürse ona göre davranır. Görmediği şeyden korkar.',
      choices: [
        { t: 'Masadaki her şeyi hızla kasaya koy. Sonra Lal açsın.', to: 'e2b', set: 'kapi_sakla' },
        { t: '“Lal, senin deden, senin kapın. Sen karar ver.”', to: 'e2b', set: 'kapi_lal', guven: { lal: +1 } },
        { t: 'Kapıyı sen aç. “Ferruh Bey, ikinci anahtarı getirdiniz mi?”', to: 'e2b', set: 'kapi_soru', guven: { nalan: -1, gulseren: +1 } }] },

    e2b: { set: 'ev', on: ['ferruh', 'lal'], lines: [
      [N, 'Kasanın kapağı kapanıyor. Lal kapıyı açıyor; Ferruh Bey içeri bakıyor, boş masayı görünce bir an duraklıyor. “Ne düzenli bir ev” diyor.', 'kapi_sakla'],
      [N, 'Lal kapıyı açıp eşikte duruyor, içeri almıyor. “Dosya yok Ferruh Bey” diyor. “Polis aldı.” Ferruh Bey’in gözü Lal’in omzunun üstünden masadaki fotoğrafa kayıyor.', 'kapi_lal'],
      [N, 'Ferruh Bey bir an yüzünü kızının düğün fotoğrafına çeviriyor. Rengi değişmiyor ama bastonunu tutan eli sıkılaşıyor.', 'kapi_lal'],
      [N, 'Kapıyı açıp soruyu soruyorsun. Ferruh Bey hiç kıpırdamıyor. Sonra gülümsüyor, sabırlı bir öğretmen gibi.', 'kapi_soru'],
      ['ferruh', 'İkinci anahtar mı? Denetim kurulunun anahtarı benim. Bu bir sır değil yedi numara. Usulen bende durur. Size neden getireyim?', 'kapi_soru'],
      ['ferruh', 'Lal Hanım, başınız sağ olsun. Cuma cenazede görüşürüz. Akşam da lobide kısa bir toplantı var, yönetici seçimi. Katılmanızı rica ederim.'],
      [N, 'Ferruh Bey merdivene dönüyor. Tık, tık. Lal kapıyı kapatıp sırtını kapıya yaslıyor.']],
      next: 'e2r' },

    e2r: { set: 'apartman', on: ['remzi'], lines: [
      [N, 'Merdivenden inerken Remzi Efendi’yi dördüncü katta, elinde bir paspasla görüyorsun. Seni görünce paspası bırakıp sesini alçaltıyor.'],
      ['remzi', 'Zarfı ben bıraktım. Kasanın anahtarını. O gece toplantıdan sonra Necdet Bey bana verdi. “Remzi, bana bir şey olursa bunu Lal’e ver” dedi.'],
      ['remzi', 'Korktum. Bir gün sakladım. Polis zarfımı alınca bunu da alır diye. Sonra kapının önüne koydum. Lal Hanım’a söylemeye yüzüm olmadı.'],
      [N, 'Toplantı akşamı Necdet Bey’in Remzi Efendi’ye fısıldadığı kelimeyi hatırlıyorsun: “anahtar.” Kulağın yanılmamış.'],
      [N, 'Remzi Efendi makbuzların fotoğrafını çektiğini biliyor. “Sen de bana inandın” diyor, “şimdi ben sana bir şey vereyim.”', 'g4_makbuz']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Doğru yapmışsın.', y: 1, cevap: 'Geç yaptım ama.' }, { t: '(başını salla)', y: 0 }, { t: 'Neden bir gün bekledin?', y: -1, cevap: 'Korktum. Bu binada herkes korkuyor.' }] }],
      next: 'e2n' },

    e2n: { set: 'apartman', on: ['nalan'], lines: [
      [N, 'Apartmanın önünde telefonun çalıyor. Komiser Nalan, arabanın içinden; arkada telsiz cızırtısı ve bir simitçinin bağırışı var.'],
      ['nalan', 'Kayıt laboratuvarda. Teşekkür ederim kulak, olduğu gibi gelmesi işimi kolaylaştırdı. Amirim bile bir şey diyemedi.', 'k4_kamera_nalan'],
      ['nalan', 'Kayıt bir gün geç geldi. Bir gün çok uzun bir süre kulak. Bir avukat o günü sorar. Bir daha yapma.', 'k4_kamera_sakla'],
      ['nalan', 'Gelen dosyanın adında “düzenlenmiş” yazıyor. Ne kestin? Bir avukat bunu görürse bütün kaydı çöpe atar. Aslını istiyorum.', 'k4_kamera_kes'],
      ['nalan', 'Amirim pazartesi dosyayı kapatıyor. Dört günüm var. Elinde yeni bir şey var mı?'],
      [N, 'Kasadaki fotoğraf, dekontlar ve mektup cebinde değil ama aklında. Kartal’a gitmeden komisere söylersen, belki Kartal’a o gider.']],
      ipucu: 'Komisere şimdi söylemek onu da yola çıkarır. Sonra söylemek ise elinde daha çok şey olur.',
      choices: [
        { t: '“Necdet Bey’in kasasını açtık. Bir düğün fotoğrafı ve dekontlar var.”', to: 'e2o', set: 'kasa_nalan', guven: { nalan: +1 } },
        { t: '“Akşama kadar bekleyin. Size bir isim getireceğim.”', to: 'e2o', set: 'kasa_sonra', guven: { lal: +1 } }] },

    e2o: { set: 'apartman', on: ['nalan'], lines: [
      ['nalan', 'Düğün mü? Kimin düğünü? Tamam, söyleme, fotoğrafı yolla. Ben bakarım. Sen de bak.', 'kasa_nalan'],
      ['nalan', 'Bir isim. Güzel. Getiremezsen akşam sekizde ben gelirim, kapını çalarım.', 'kasa_sonra'],
      [N, 'Komiserin sesinin arkasında telsiz bir plaka okuyor, sonra susuyor.'],
      [N, 'Komiserin arabasından yükselen simitçi sesi bir an telefonu dolduruyor: “Taze simit!”'],
      [N, 'Lal kapının eşiğinde ayakkabılarını bağlıyor, iki kere, dedesi gibi sıkı.'],
      [N, 'Telefon kapanıyor. Sokağın köşesinde, Moda’daki kahvecinin camında Hulusi’nin el salladığını görüyorsun.']],
      next: 'e3' },

    e3: { set: 'kafe', on: ['hulusi', 'ezgi'], lines: [
      [N, 'Öğleden sonra Moda’daki kahvecide bir masada oturuyorsun. Bir yanında Hulusi çayına üçüncü şekeri atıyor, öbür yanında Ezgi dizüstüsünü açmış.'],
      [N, 'Kahvecinin radyosunda haber bülteni bitip bir türkü başlıyor. Hulusi türküye eşlik ediyor, yanlış sözlerle.'],
      [N, 'Ezgi’nin gözlerinin altı mor. Burak dün gece uyumamış, o da uyumamış.'],
      ['ezgi', 'Ticaret sicilinde tam adı var ama büronun sistemi yarına kadar kapalı. Nüfus kaydından bakabilirim, biraz sürer.'],
      ['hulusi', 'Bırak nüfusu. Bana fotoğrafı göster, ben yüzünden tanırım. Bu semtte ev alan, kiralayan, düğün yapan herkesi tanırım.'],
      [N, 'Kasadaki düğün fotoğrafı telefonunda duruyor. Hulusi’ye göstermek hızlı ama dedikodu olur. Ezgi’nin yolu yavaş ama sessiz.']],
      ipucu: 'Bir şeyi hızlı öğrenmenin bedeli, onu herkesin öğrenmesidir.',
      choices: [
        { t: 'Fotoğrafı Hulusi’ye göster.', to: 'e3b', set: 'selim_hulusi', adim: 'a5_defter.selim', guven: { kaya: +1 } },
        { t: '“Ezgi, nüfustan bak. Sessiz olsun.”', to: 'e3b', set: 'selim_ezgi', adim: 'a5_defter.selim', guven: { nalan: +1 } }] },

    e3b: { set: 'kafe', on: ['hulusi', 'ezgi'], lines: [
      [N, 'Hulusi fotoğrafı görünce kahkahayı basıyor; bütün kahveci dönüp bakıyor. “Selim mi? Tanımaz mıyım! Ferruh Bey’in damadı. Düğününe ben de gittim, baklava taşıdım.”', 'selim_hulusi'],
      ['hulusi', 'Ama bu Selim asansörcü falan değil. Sigortacıydı, battı. Şimdi ne iş yapıyor bilmem. Ferruh Bey damadını hiç sevmezdi ama kızı için her şeyi yapardı.', 'selim_hulusi'],
      [N, 'Kahvecideki emekliler fısıldaşmaya başlıyor. Akşama kadar bütün Moda Ferruh Bey’in damadını konuşacak.', 'selim_hulusi'],
      [N, 'Ezgi yirmi dakika yazıyor, siliyor, bir yeri arıyor. Sonra ekranı sana çeviriyor: “Selim Aksoy. Evli: Defne Aksoy. Defne’nin babası: Ferruh.” Hulusi çayını bitirip sıkılarak gidiyor.', 'selim_ezgi']],
      next: 'e3c' },

    e3c: { set: 'kafe', on: ['ezgi'], delil: 'fatura', lines: [
      ['ezgi', 'Yükselen Asansör Ltd. Şti. Tek ortağı Selim Aksoy. Altı yıl boyunca tek müşterisi var: Lale Apartmanı. Bakım faturalarını denetim kurulu başkanı onaylamış.'],
      [N, 'Ezgi ekranı kapatıp bir süre susuyor. Sonra sesini alçaltıyor.'],
      ['ezgi', 'Bir damat, kayınpederinin denetlediği bir apartmana hiç yapılmamış bakımlar için fatura kesiyor. Kayınpeder de imzalıyor. Bu dolandırıcılık. Bu ağır.'],
      ['ezgi', 'Ve Necdet Bey bunu açıklayacağı gecenin sabahında ölü bulunuyor. Burak o gece aşağıdaydı. Burak’ı bu işten çıkarmamız lazım.'],
      [N, 'Kartal’daki adresi düşünüyorsun. Kepengi kapalı bir dükkân ve dolu bir posta kutusu. Kaya’dan mesaj geliyor: “Teyzemin arabası bende. Kartal mı? Geliyorum.”']],
      next: 'e3k' },

    e3d: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      [N, 'Kartal’daki ara sokak. Kaya’nın teyzesinin küçük kırmızı arabası iki kez stop ettikten sonra kaldırıma yanaşıyor. Arka koltukta Airbnb çarşafları yığılı.'],
      ['kaya', 'Teyzem arabayı “sadece pazar alışverişi” diye verdi. Bu pazar alışverişi sayılır mı sence?'],
      [N, 'Kaya bugün sana bakarken gözünü kaçırmıyor. Kaydı olduğu gibi komisere yolladığını biliyor ve sana yine de geldi.', 'k4_kamera_nalan'],
      [N, 'Kaya kesilmiş kayıttan hiç bahsetmiyor ama sana uzattığı simitten belli. Borcunu ödemeye başlamış.', 'k4_kamera_kes'],
      [N, 'Kaya park ederken kaldırımdaki bir kedi kaputa atlıyor. “Bu da mı Gülseren Hanım’ın?” diyor Kaya.'],
      [N, 'Yükselen Asansör’ün kepengi inik, tabelası yarım. Yan tarafta bir çaycı ocağı var; çaycı yetmişlerinde, kalın camlı gözlüklü bir adam.'],
      ['ezgi', 'Amca, şu dükkânın sahibini tanır mısınız? Posta kutusunu kim boşaltıyor?'],
      [N, 'Çaycı gözlüklerini alnına kaldırıyor. “Yüz okurum ben” diyor. “Göster bana bir yüz, söyleyeyim.”']],
      next: 'g5kanit' },

    g5kanit: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      [N, 'Telefonunda ve cebinde ne varsa çaycının önüne koyuyorsun.']],
      ipucu: 'Çaycı kâğıt okumaz, yüz okur.',
      oyun: { tur: 'kanit', kim: 'kaya', soru: 'Çaycıya ne gösteriyorsun?', esyalar: [
        { id: 'dugun', ad: 'Düğün fotoğrafı', t: 'Necdet Bey’in kasasından: Defne ile Selim, 2019.', sonuc: 'dogru', tepki: 'Çaycı papyonlu damadı parmağıyla gösteriyor. “Bu. Her ayın beşinde gelir, kutuyu boşaltır, çay bile içmez. Jöleli.”' },
        { id: 'fatura', delil: 'fatura', sonuc: 'yanlis', tepki: 'Çaycı kâğıda bakıp başını sallıyor. “Ben yazı okumam evladım. Yüz okurum.”' },
        { id: 'kedi', ad: 'Kaya’nın kedi fotoğrafı', t: 'Kaya’nın ekran kilidindeki sarı kedi.', sonuc: 'komik', tepki: 'Çaycı kediye uzun uzun bakıyor. “Bu kedi buraya hiç gelmedi” diyor ciddi ciddi. Kaya kahkahayı basıyor.' }] },
      choices: [
        { t: 'Çaycı damadı tanıdı.', to: 'e3p', sonuc: 'dogru', set: 'g5_cayci_tanidi', adim: 'a5_defter.cayci', guven: { nalan: +1 } },
        { t: 'Çaycı kediyi tanımadı.', to: 'e3p', sonuc: 'komik', set: 'g5_cayci_kedi', guven: { kaya: +1 } },
        { t: 'Çaycıya bir yüz gösteremedin.', to: 'e3p', set: 'g5_cayci_tanimadi' }] },

    e3e: { set: 'sokak', on: ['kaya'], lines: [
      ['kaya', 'Demek bu adam altı yıldır buraya posta kutusu boşaltmaya geliyor. Benim Airbnb’den daha kârlı bir iş.', 'g5_cayci_tanidi'],
      [N, 'Dönüş yolunda E-5 kilitleniyor. Ezgi arka koltukta Burak’la telefonda; sen ön koltukta, camdan Marmara’ya bakıyorsun.'],
      [N, 'Kaya arada bir “Building management speaking” diye taklit ediyor, sonra kendi kendine gülüyor.', 'kombi_yonetici'],
      [N, 'Kaya radyoyu kısıyor. Bir süre konuşmuyor, sonra direksiyona bakarak soruyor.'],
      ['kaya', 'Lal’le aranız ne? Yani merak ediyorum. Bu hafta hep onun yanındasın. Ben de buradayım ama, onu da söyleyeyim.']],
      ipucu: 'Kaya sorusunu bir kez sorar. Cevabı da bir kez duyar.',
      choices: [
        { t: '“Arkadaşız. Dedesini kaybetti, yanında duruyorum.”', to: 'e4', set: 'kaya_lal_arkadas', guven: { kaya: +1 } },
        { t: '“Bilmiyorum Kaya. Şu an hiçbir şeyi bilmiyorum.”', to: 'e4', set: 'kaya_lal_bilmem' },
        { t: '“Seninle de arkadaşız. Ama sen başka türlü soruyorsun, değil mi?”', to: 'e4', set: 'kaya_lal_sen', guven: { kaya: +2, lal: -1 } }] },

    e4: { set: 'apartman', mood: 'gece', on: ['ferruh'], sure: 12, lines: [
      [N, 'Kaya dürüstlüğüne gülümseyip radyoyu yeniden açıyor.', 'kaya_lal_arkadas'],
      [N, 'Kaya bir şey demiyor. Radyo bir eski şarkı çalıyor, ikiniz de dinlemiyorsunuz.', 'kaya_lal_bilmem'],
      [N, 'Kaya direksiyonu sıkıyor, sonra yüzünü sana çevirmeden gülüyor. “Evet” diyor. “Başka türlü soruyorum.”', 'kaya_lal_sen'],
      [N, 'Akşam apartmana döndüğünde lobide bir masa kurulmuş, üstünde bir kâğıt: “Yarın 21.00 olağanüstü toplantı. Gündem: yönetici seçimi.” Masanın başında Ferruh Bey oturuyor.'],
      ['ferruh', 'Yedi numara. Bir dakikanızı alayım. Yarın denetim kurulu da yeniden kurulacak. Gülseren Hanım yaşlandı. Genç, dikkatli bir kulağa ihtiyacımız var.'],
      ['ferruh', 'Sığınağın ikinci anahtarı denetim kurulunda durur. Altı yıl bende durdu. Artık sizde dursun.'],
      [N, 'Masanın üstüne küçük, pirinç bir anahtar koyuyor. Kapı zili kaydındaki adam bu anahtarla sığınağı açmış olabilir. Ferruh Bey bunu sana veriyor.'],
      [N, 'Kartal’daki zarf aklına geliyor: “F. Bey, Denetim Kurulu Başkanı.” Moda’da oturan bir adamın mektupları Kartal’da bir kepengin arkasına gidiyor.', 'zarf_foto'],
      [N, 'Zarfın içinde ışıkta okunan tek satır aklında: “Poliçe yenileme: asansör sorumluluk sigortası.” Hiç yapılmamış bir bakımın sigortası.', 'zarf_isik'],
      [N, 'Telefonun cebinde. Ferruh Bey’in gözleri seninkilerde. Cevap bekliyor.']],
      ipucu: 'Bir anahtarı almak bir şeye ortak olmak demek olabilir. Almamak da bir düşman edinmek.',
      choices: [
        { t: 'Anahtarı al. “Teşekkür ederim Ferruh Bey. Onur duyarım.”', to: 'e4b', set: 'k5_teklif_kabul', guven: { nalan: -1 },
          buyuk: 'Ferruh Bey’in uzattığı ikinci anahtarı aldın.' },
        { t: 'Elini uzatma. “Bu anahtar altı yıldır sizde. Sizde kalsın.”', to: 'e4b', set: 'k5_teklif_red', guven: { nalan: +1 }, varsayilan: true,
          buyuk: 'Ferruh Bey’in anahtarını almadın.' },
        { t: 'Cebinde kaydı başlat, konuşmayı uzat: “Neden bana veriyorsunuz?”', to: 'e4b', set: 'k5_teklif_kayit', guven: { nalan: +1 },
          buyuk: 'Ferruh Bey’i gizlice kaydettin.' }] },

    e4b: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Anahtar avucunda soğuk ve ağır. Ferruh Bey gülümsüyor. “Akıllısınız” diyor. “Yarın toplantıda yanımda oturursunuz.”', 'k5_teklif_kabul'],
      [N, 'Ferruh Bey anahtarı alıp cebine koyuyor. Gülümsemesi bozulmuyor. “Peki” diyor. “Teklifim her zaman geçerli.” Sesinde bir şey soğuyor.', 'k5_teklif_red'],
      ['ferruh', 'Neden mi? Çünkü bu binada sizi tanımayan bir ben kaldım. Tanımak istiyorum. Necdet de sizi tanımak istemişti. Erken gitti.', 'k5_teklif_kayit'],
      [N, 'Ferruh Bey anahtarı masada bırakıp kalkıyor. Kayıt çalışıyor. “Düşünün” diyor. “Anahtar burada kalacak, kimse almaz.” Anahtarı almadan uzaklaşıyorsun.', 'k5_teklif_kayit'],
      [N, 'Kayıt telefonda dört dakika on bir saniye. Ferruh Bey’in sesi hiç yükselmiyor; yalnızca “Necdet” derken bir an duruyor.', 'k5_teklif_kayit'],
      [N, 'Merdivenin başında Gülseren Hanım’ın kapısı aralık duruyor. Kauçuk uçlu bastonun ucu eşikte görünüyor.']],
      next: 'e4c' },

    e4c: { set: 'apartman', mood: 'gece', on: ['gulseren'], lines: [
      ['gulseren', 'Gördüm. Sana bir şey verdi, ya da vermek istedi. O adam kimseye bir şey vermez evladım. Kırk yıl komşuyuz, bana bir tabak baklava bile vermedi.'],
      [N, 'Gülseren Hanım kapıyı biraz daha açıyor. Kucağında Necdet adlı sarı kedi var; kedi sana bu sefer tıslamıyor.', 'k3_kedi_koru'],
      [N, 'Gülseren Hanım kapıyı yarıya kadar açıp orada bırakıyor. Sana güvenmiyor ama yine de konuşuyor.', 'k3_kedi_soyle'],
      ['gulseren', 'Yarın oylamada aklını kullan. Necdet’in koltuğuna kim oturursa, o merdivenin anahtarı da onda olur.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Haklısınız.', y: 1, cevap: 'Ben hep haklıyım. Kimse dinlemez.' }, { t: '(kediye bak)', y: 0 }, { t: 'Belki iyi niyetlidir.', y: -1, cevap: 'İyi niyet mi? Kırk yılda bir kere görmedim.' }] }],
      next: 'e5' },

    e5: { set: 'ev', mood: 'gece', son: true, on: ['lal', 'kaya'], lines: [
      [N, 'Gece yarısı. Dairende kolilerden açtığın ambalaj kâğıdını duvara yapıştırmışsın. Üstünde saatler, isimler, oklar.'],
      [N, 'Lal kolilerin arasında oturmuş dedesinin yarım mektubunu okuyor. Kaya kapının eşiğinde, elinde iki dürüm.'],
      ['lal', 'Yarın toplantı. Ferruh Bey yönetici olmak istiyor. Dedemin koltuğuna oturmak istiyor.'],
      ['kaya', 'Oturur da. Herkes ondan korkuyor. Bir sen korkmuyorsun, bir de Gülseren Hanım.'],
      [N, 'Lal mektubu yüksek sesle okumaya başlıyor, sonra ikinci cümlede duruyor. “Yarın” diyor. “Bunu yarın okumalıyım. Ya da birisi okumalı.”'],
      [N, 'Duvardaki kâğıtta ortada bir isim yok, bir soru işareti var. Mektubun son satırı yarım: “Ve kimin imzası varsa, ben dahil, hesap…”']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Korkuyorum aslında.', y: 1, cevap: 'Korkuyorsun ama yine de soruyorsun. O başka.' }, { t: '(dürümü al)', y: 0 }, { t: 'Ben korkmam.', y: 0, cevap: 'Biliyorum. O yüzden sana dürüm aldım.' }] }],
      gelecek: 'Yarın cenaze, akşam toplantı. Necdet Bey’in koltuğuna kim oturacak ve yarım mektubu kim okuyacak?' },

    // ---- genişletme (2026-12): arabada Norveçli misafirin kombisi, Kartal'daki posta kutusu
    e3k: { set: 'sokak', on: ['kaya', 'ezgi'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Kaya’nın teyzesinin arabası Kadıköy çıkışında ikinci kez stop ediyor. Tam o sırada Kaya’nın telefonu çalıyor; hoparlöre alıyor.'],
      [N, 'Dört numaradaki yeni misafirler, iki Alman. Kombi çalışmıyormuş, sıcak su yokmuş. Kadın İngilizce, çok hızlı ve çok kızgın konuşuyor.'],
      [N, 'Kaya telefonu sana uzatıyor. “Sen yöneticiymiş gibi konuş,” diye fısıldıyor. “Ciddi ses. Ben gülerim, belli olur.”'],
      [N, 'Ezgi arka koltukta kaşlarını kaldırıyor. Arabanın arkasında biri korna çalıyor.']],
      ipucu: 'Bir telefon. Kaya’nın derdi küçük, ama bu hafta kimin yalanına ortak olduğunu herkes sayıyor.',
      choices: [
        { t: 'Telefonu al. En resmî sesinle: “Building management speaking.”', to: 'e3k2', set: 'kombi_yonetici', guven: { kaya: +1 } },
        { t: '“Kombinin düğmesi solda, mavi olan. Basılı tutsunlar.” Sadece bunu söyle.', to: 'e3k2', set: 'kombi_tarif' },
        { t: '“Kendi misafirin Kaya.” Telefonu geri it.', to: 'e3k2', set: 'kombi_ret' }] },

    e3k2: { set: 'sokak', on: ['kaya', 'ezgi'], lines: [
      [N, '“Building management speaking.” Kadın bir an susuyor, sonra çok kibarlaşıyor. Kombinin mavi düğmesini tarif ediyorsun; arkadan suyun aktığını duyuyorsunuz.', 'kombi_yonetici'],
      [N, 'Kaya direksiyona kapanıp gülüyor. “Yönetici seçimi yarın,” diyor. “Ben sana oy veririm.”', 'kombi_yonetici'],
      [N, 'Kaya senin dediğini İngilizceye çeviriyor. Kombi çalışıyor. Kadın “thank you” diyor, kime dediği belli olmadan.', 'kombi_tarif'],
      [N, 'Kaya telefonu kulağına alıp on dakika özür diliyor. Kartal’a varana kadar bir daha konuşmuyor.', 'kombi_ret'],
      [N, 'Ezgi arkadan “Burak bunu yapamazdı,” diyor, kimseye bakmadan. “Kombiyi bile.”']],
      next: 'e3d' },

    e3p: { set: 'sokak', on: ['kaya', 'ezgi'], soru: 'Zarfı ne yapıyorsun?', lines: [
      [N, 'Çaycı gidince posta kutusunun önünde kalıyorsunuz. Kutunun ağzından bir zarf yarıya kadar sarkıyor.'],
      [N, 'Zarfın üstünde daktiloyla yazılmış bir ad: “Sayın F. Bey, Lale Apt. Denetim Kurulu Başkanı.” Gönderen bir sigorta şirketi. Adres Moda değil, burası.'],
      [N, 'Ezgi zarfa bakıp başını sallıyor. “Başkasının mektubunu açmak suç,” diyor. “Ben hukuk bürosunda çalışıyorum, bunu söylemek zorundayım.”'],
      [N, 'Kaya ise elini çoktan uzatmış.']],
      ipucu: 'Bir zarfın içinde ne yazdığını bilmek bir şeyi değiştirir. Ama zarfı kimin açtığını bilmek de bir şeyi değiştirir.',
      choices: [
        { t: 'Açma. Zarfın üstünün fotoğrafını çek, komisere yolla.', to: 'e3e', set: 'zarf_foto', guven: { nalan: +1 } },
        { t: 'Kaya’nın elini tut. “Dokunma.” Zarfı kutuya geri it.', to: 'e3e', set: 'zarf_geri' },
        { t: 'Zarfı ışığa tut. Açmadan içini okumaya çalış.', to: 'e3e', set: 'zarf_isik' }] }
  }
};
