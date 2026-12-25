import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 4: "Barınak"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Pazartesi: Fikriye Teyze'yle Bahçeköy ormanındaki barınağa; kaz Hatice, Dr. Ali, Sultan'a benzeyen Kar, çip okuyucu,
// ameliyat, Tolga'nın mesajı, gece yalıda Paris'ten dönen Begüm Hanım.
// Mekânlar: sokak, sariyer_barinak (safak, gece), hastane, yali/gece, iskele/gece.
// Büyük kararlar: k4_kar_yali / k4_kar_kal (d3), k4_begum_gercek / k4_begum_soz (d4).
// Sonraki bölümlerin okuduğu küçük bayraklar: cip_sorgu, ali_yardim, g4_tolga_plan / g4_tolga_tek, g4_kar_dosya.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Rıfat Usta’nın kaydını Tolga’ya verdin.', 'k3_kamera_tolga'],
    ['Rıfat Usta’nın kaydını Begüm Hanım’a gönderdin. Can’ı kendi gözleriyle gördü.', 'k3_kamera_begum'],
    ['Rıfat Usta’nın kaydını kimseye göstermedin.', 'k3_kamera_sakla'],
    ['Gece mutfakta Nihat Bey’e mamayı sordun. Yalan söyledi, sonra sandala bindi.', 'k3_nihat_sor'],
    ['Gece Nihat Bey’in peşinden gittin. Sandalla kuzeye kürek çekti, sabaha karşı döndü.', 'k3_nihat_izle'],
    ['Son fotoğraf: Sultan taş duvarlı bir mahzende, paslı bir kafeste.']],
  gorevler: [
    { id: 'k4_barinak', ad: 'Barınak', alt: 'Sultan’ın çipi bir yerde okunduysa barınağın cihazı bilir. Dr. Ali’yi yanına al.',
      adimlar: [{ id: 'kaz', ad: 'Kapıdaki kazı geç' }, { id: 'ameliyat', ad: 'Dr. Ali’ye yardım et' }, { id: 'dosya', ad: 'Kar’ın dosyasını bul' }], gerek: 2,
      odul: { guven: { ali: +1 }, not: 'Dr. Ali seni sevdi · ipucu: çipi okuyan cihaz bir veterinere ait değil.' } }],
  nodes: {
    g4soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on. Yalının salonunda altı bavul ve bir şapka kutusu duruyor; üstlerinde hâlâ Paris etiketleri var.'],
      [N, 'Begüm Hanım paltosunu çıkarmamış. Sultan’ın kadife yatağının yanındaki sandalyede, elinde kırmızı bir tasma tokasıyla oturuyor.'],
      [N, 'Sana bakmadan tek bir şey soruyor: “Kim?”'],
      [N, 'Bu soruyu duymadan önce ormandaki bir barınakta bir kazla karşılaşacaksın.']],
      next: 'd00' },

    d00: { set: 'yali', mood: 'safak', bolum: 'Bölüm 4 · Barınak', on: ['nihat'], lines: [
      [N, 'Sabah yedi. Nihat Bey kahvaltı masasını her zamanki gibi kurmuş: bir fincan, bir peçete, bir de yerde boş bir kâse.'],
      [N, 'Pantolonunun paçaları ütülü ama ayakkabılarının burnunda hâlâ kurumuş tuz izleri var.', 'k3_nihat_izle'],
      [N, 'Dün gece mutfakta sorduğun soruyu hiç sormamışsın gibi davranıyor. Çayını koyarken eli bir an titriyor.', 'k3_nihat_sor'],
      ['nihat', 'Begüm Hanım bu akşam geliyor. Altı bavulla. Bavulların biri yalnızca şapka.'],
      ['nihat', 'Fikriye Hanım kapıda bekliyor. Sizi ormana götürecekmiş. Ben de… ben de yalıda olurum.'],
      [N, 'Nihat Bey peçeteyi katlarken gözünü kaçırıyor.']],
      ipucu: 'Bir adamın ne sakladığını sormak, ona sakladığını bildiğini söylemektir.',
      choices: [
        { t: '“Dün gece sandalı gördüm Nihat Bey.”', to: 'd00b', set: 'sandal_soyle', guven: { nihat: -1, takip: +1 } },
        { t: '“Çay çok güzel olmuş.” Bir şey sorma.', to: 'd00b', set: 'sandal_sus', guven: { nihat: +1 } }] },

    d00b: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Nihat Bey çaydanlığı masaya bırakıyor. “Sandal eskidir” diyor. “Bazen kendi kendine iskeleden kayar. Gece bağladım.” Sesinde tek bir çatlak yok.', 'sandal_soyle'],
      [N, 'Nihat Bey hafifçe başını eğiyor. “Demlik kırk yaşında” diyor. “Begüm Hanım’ın çeyizinden.” Gözlerindeki yorgunluk bir anlığına geçiyor.', 'sandal_sus'],
      [N, 'Kapının önünde Fikriye Teyze bastonuyla kaldırımı tıkırdatıyor. “Dolmuş kaçıyor evladım!”']],
      next: 'd0m' },

    d0m: { set: 'sokak', mood: 'safak', on: ['fikriye'], lines: [
      [N, 'Bahçeköy dolmuşunda Fikriye Teyze cam kenarına oturuyor, alışveriş arabası ikinizin dizlerinin arasında.'],
      [N, 'Dün Rıfat Usta’nın teknesinin adını sorduğunda kızardığını anlatıyorsun. Fikriye Teyze camdan dışarı bakıyor.'],
      ['fikriye', 'Kırk yıl önce bana evlenme teklif etti. Ben öğretmendim, o balıkçı. Annem “Balıkçıya kız verilmez” dedi.'],
      ['fikriye', 'Ben de vermedim kendimi. Kimseye. Kediler geldi sonra. Rıfat da tekneye benim adımı koydu. Ahmak.'],
      [N, 'Dolmuş bir virajı dönüyor. Fikriye Teyze’nin gözleri gülüyor ama ağzı gülmüyor.']],
      ipucu: 'Kırk yıllık bir hikâyeye ne söylediğin, bir teyzenin sana neyi anlatacağını belirler.',
      choices: [
        { t: '“Ahmak değil. Bekliyor.”', to: 'd0', set: 'rifat_bekliyor', guven: { fikriye: +1 } },
        { t: '“Kediler daha iyi teyzeciğim.”', to: 'd0', set: 'rifat_kedi' }] },

    d0: { set: 'sokak', on: ['fikriye'], lines: [
      [N, 'Fikriye Teyze bir süre susuyor. “Kırk yıl beklenir mi?” diyor sonunda, kendi kendine. Dolmuş son durakta duruyor.', 'rifat_bekliyor'],
      [N, 'Fikriye Teyze kahkahayı basıyor. “Kediler cevap vermez” diyor. “En iyisi o.” Dolmuş son durakta duruyor.', 'rifat_kedi'],
      [N, 'Sabah dokuz. Dolmuşun son durağında inip Bahçeköy ormanına çıkan yolu Fikriye Teyze’yle yürüyorsunuz. Çam kokusu, uzaktan köpek havlamaları geliyor.'],
      [N, 'Bir virajda çalıların arasından üç köpek fırlıyor: sarı, benekli ve kocaman. Sana doğru koşuyorlar, olduğun yerde kalıyorsun.'],
      ['fikriye', 'Kontes, Bey, Ufaklık! Yavaş. Misafirimiz var.'],
      [N, 'Üçü de Fikriye Teyze’nin önünde durup kuyruk sallıyor. Kocaman olanın adı Ufaklık.'],
      ['fikriye', 'Bunlar benim orman çocuklarım. Barınaktan kaçtılar, ben de onlara her sabah buraya ekmek getiriyorum.'],
      [N, 'Ufaklık burnunu elinin içine sokuyor.']],
      ipucu: 'Bir teyzenin köpeklerine ne yaptığın, teyzeye ne yaptığındır.',
      choices: [
        { t: 'Çömel, Ufaklık’ın kulaklarını kaşı.', to: 'd0b', set: 'kopek_sev', guven: { fikriye: +1 } },
        { t: 'Ellerini cebine koy, yürümeye devam et.', to: 'd0b', set: 'kopek_gec' }] },

    d0b: { set: 'sokak', on: ['fikriye'], lines: [
      [N, 'Ufaklık sırtüstü yere yatıyor. Fikriye Teyze gülüyor. “Seni seçti” diyor. “Bu köpek kimseyi seçmez.”', 'kopek_sev'],
      [N, 'Ufaklık bir süre arkandan geliyor, sonra vazgeçip ağaçların arasına dönüyor. Fikriye Teyze bir şey demiyor.', 'kopek_gec'],
      [N, 'Barınağın demir kapısı yarı açık. Kapıdaki tabelada “Gönüllü aranıyor. Maaş: sevgi” yazıyor; altına biri kurşun kalemle “Bir de çay” eklemiş.'],
      [N, 'Kapının önünde koca, beyaz bir kaz dikiliyor. Boynunu uzatıp tıslıyor ve sana doğru yürümeye başlıyor.'],
      ['fikriye', 'Hatice. Barınağın bekçisi. Kimseyi sevmez, beni bile.']],
      next: 'g4kaz' },

    g4kaz: { set: 'sokak', on: ['fikriye'], sure: 8, lines: [
      [N, 'Hatice kanatlarını açıyor. Fikriye Teyze torbasıyla uğraşıyor, bastonu koltuğunun altında işe yaramıyor.'],
      [N, 'Cebinde sabahtan kalma yarım bir simit var.']],
      ipucu: 'Bir kaz korkuyu da rüşveti de tanır.',
      choices: [
        { t: 'Simidi uzat: “Al, barış simidi.”', to: 'g4kaz2', set: 'g4_kaz_simit', adim: 'k4_barinak.kaz' },
        { t: 'Sen de tısla. Kaz dilinde.', to: 'g4kaz2', set: 'g4_kaz_tisla', guven: { fikriye: +1 }, adim: 'k4_barinak.kaz' },
        { t: 'Kıpırdama. Taş kesil.', to: 'g4kaz2', set: 'g4_kaz_don', varsayilan: true }] },

    g4kaz2: { set: 'sokak', on: ['fikriye'], lines: [
      [N, 'Hatice simidi gagasıyla alıp yere atıyor ve üstüne basıyor. Kabul mü ret mi, belli değil; ama yolu açıyor.', 'g4_kaz_simit'],
      [N, 'Tıslıyorsun. Hatice duruyor, başını yana eğiyor, sonra arkasını dönüp gidiyor. Fikriye Teyze dizlerine vura vura gülüyor.', 'g4_kaz_tisla'],
      [N, 'Taş kesiliyorsun. Hatice paçanı çekiştiriyor, ayakkabını gagalıyor, sonra sıkılıp gidiyor. Paçan ıslak.', 'g4_kaz_don'],
      [N, 'Avludan lastik çizmeli, elinde hortumlu bir adam koşarak geliyor. “Hatice! Misafire saldırılmaz!”']],
      next: 'd1' },

    d1x: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Ali seni bölmelerin arasında gezdiriyor. Elli köpek, kırk kedi, bir kaplumbağa ve üç bacaklı, gözleri hep gülen bir köpek.'],
      ['ali', 'Bu Kaptan. Bir yıldır burada. Herkes onu sever, kimse almaz. Üç bacak fotoğrafta iyi durmuyormuş.'],
      ['ali', 'Bu da Şimşek. Kaplumbağa. Adını çocuklar koydu, ironiyi anlamadılar.'],
      [N, 'Kaptan kafesinin kapısına dayanıp sana bakıyor. Kuyruğu bir saniye bile durmuyor.'],
      ['ali', 'Çay ister misin? Barınakta her şey eksik ama çay hiç bitmez. Gönüllüler kaçar, çay kalır.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme, o duyuyor. Alınır.' }, { t: '(Şimşek’e bak)', y: 0 }, { t: 'Zavallı kaplumbağa.', y: -1, cevap: 'Zavallı değil. Burada herkesten mutlu o.' }] }],
      next: 'd1k' },

    d1k: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Dönüşte Kar’ın kafesinin önünden geçiyorsun. Kar başını parmaklıklara sürtüyor; elini uzatınca avucuna yaslanıyor.'],
      [N, 'Tüylerinden tuhaf bir koku geliyor. Deniz değil, sokak değil: benzin. Sağ arka patisinde siyah, yapışkan bir leke var.'],
      [N, 'Kayıkhanedeki benzin kokusu aklına geliyor; aynı koku.'],
      ['ali', 'Gelince yıkayacaktım ama vakit olmadı. Kar suyu sevmez. Bir keresinde hortumu görünce çatıya çıktı, itfaiye çağırdık.'],
      [N, 'Kar patisini yalamaya çalışıyor, tadını beğenmeyip başını sallıyor. Leke hâlâ orada; biraz daha yalarsa gidecek.']],
      ipucu: 'Bir sokak kedisinin patisinde kalan şey, onu kimin taşıdığını gösterebilir.',
      choices: [
        { t: 'Lekeyi bir pamuğa al, poşetle. “Bu bende dursun.”', to: 'd2e', set: 'd1_benzin_al' },
        { t: 'Ali’den lekenin fotoğrafını çekmesini iste, kayda geçsin.', to: 'd2e', set: 'd1_benzin_ali' },
        { t: '“Yıkayalım onu. Kar’ın derdi yeter.”', to: 'd2e', set: 'd1_benzin_yika' }] },

    d1: { set: 'sariyer_barinak', mood: 'safak', on: ['ali', 'fikriye'], lines: [
      [N, 'Otuzlarında, kıvırcık saçlı, önlüğü çamurlu bir adam. Hortumu kapatıp elini önlüğüne siliyor ve sana uzatıyor.'],
      ['ali', 'Ali. Buranın veterineri, temizlikçisi, şoförü, bazen de kazın avukatı. Fikriye Teyze dün gece aradı, her şeyi anlattı.'],
      ['ali', 'Sultan’ın fotoğraflarına baktım. Bir şey göstermem lazım, gelin.'],
      [N, 'Kedi bölmesinin en sonundaki kafeste beyaz, uzun tüylü bir dişi kedi yatıyor. Bir gözü mavi, bir gözü kehribar.'],
      [N, 'Bir an kalbin duruyor. Sonra kedinin sol kulağının ucundaki düz kesiği görüyorsun: kısırlaştırılmış sokak kedisi işareti.'],
      ['ali', 'Kar. Cumartesi sabahı Kilyos’tan belediye ekibi getirdi. Sultan değil ama Sultan’ın kardeşi olabilir. Fikriye Teyze annesini Rumelifeneri’nden tanıyor.'],
      [N, 'Ali masadaki çip okuyucuyu gösteriyor. “Sultan’ın çip numarasını verirsen ulusal kayda sorgu atarım” diyor. “Ama sorgu, son okuyan cihaza bir bildirim gönderir.”']],
      ipucu: 'Bir soru sormak, soru sorduğunu da duyurmak demek olabilir.',
      choices: [
        { t: '“Sorgula. Ne olursa olsun.”', to: 'd1b', set: 'cip_sorgu', guven: { ali: +1 }, delil: 'cip' },
        { t: '“Bekle. Kimse soru sorduğumuzu bilmesin.”', to: 'd1b', set: 'cip_gec', guven: { ali: +1, tolga: +1 } }] },

    d1b: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Sonuç bir dakikada geliyor: Sultan’ın çipi pazarı pazartesiye bağlayan gece, 01.20’de Rumelifeneri’nde okunmuş. Okutan cihaz bir klinik değil: “Gulf Pets İthalat İhracat.”', 'cip_sorgu'],
      ['ali', 'Gulf Pets. Bu firmanın adı geçen yıl kaçak papağan dosyasında geçmişti. Kediyi kaçıranlar onu satmak istiyor olabilir.', 'cip_sorgu'],
      [N, 'Ali çip okuyucuyu çekmeceye geri koyuyor. “Akıllıca” diyor. “Ama bir gün bakmamız gerekecek.”', 'cip_gec'],
      [N, 'Tam o sırada kapıdan bir adam koşarak giriyor, kucağında bir battaniye var. Battaniyenin içinde arka bacağı kanlar içinde bir tekir.'],
      ['ali', 'Araba çarpmış. Hemen masaya. Sen, buraya gel. Başını tut, gözünü ayırma.'],
      [N, 'Ameliyat masasının başındasın. Ali dikiş iğnesini alıyor; kedi titriyor, sen de.']],
      ipucu: 'Bazen yapabileceğin tek şey yanında kalmaktır.',
      choices: [
        { t: 'Kedinin başını tut, onunla konuş.', to: 'd2b', set: 'ali_yardim', guven: { ali: +2 }, adim: 'k4_barinak.ameliyat' },
        { t: 'Başın dönüyor. Duvara yaslan, ama elini çekme.', to: 'd2b', set: 'ali_izle', guven: { ali: +1 }, adim: 'k4_barinak.ameliyat' }] },

    d2b: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Kediye ne dediğini bilmiyorsun. Sarıyer’i, mamayı, Fikriye Teyze’yi anlatıyorsun. Kedi gözlerini kapatıp sakinleşiyor.', 'ali_yardim'],
      [N, 'Gözlerin kararıyor ama elin kedinin sırtında kalıyor. Ali ara ara “İyi gidiyorsun” diyor; sana mı kediye mi, belli değil.', 'ali_izle'],
      [N, 'Kırk dakika sonra Ali eldivenlerini çıkarıyor. Kedi uyuyor, bacağı sarılı.'],
      ['ali', 'İyi bir elin varmış. Barınakta böyle eller az bulunur.'],
      ['ali', 'Bir ad lazım ona. Buraya gelen her hayvana ilk elini tutan ad koyar. Kural.']],
      ipucu: 'Bir ad, bir hayvanı birine bağlar.',
      choices: [
        { t: '“Fırtına. O gece gibi.”', to: 'd2x', set: 'tekir_firtina', guven: { ali: +1 } },
        { t: '“Simit. Cebimdeki simit gibi.”', to: 'd2x', set: 'tekir_simit', guven: { ali: +1 } }] },

    d2x: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Ali kafesin üstüne bir kâğıt yapıştırıp “Fırtına” yazıyor. Kedi uykusunda bir kulağını oynatıyor.', 'tekir_firtina'],
      [N, 'Ali kafesin üstüne bir kâğıt yapıştırıp “Simit” yazıyor. “Hatice bunu duymasın” diyor. “Kıskanır.”', 'tekir_simit'],
      [N, 'Ali eldivenlerini çöpe atıp seni bölmelere götürüyor.']],
      next: 'd1x' },

    d2e: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Ali çekmecede dünden kalma bir simit buluyor, ikiye bölüp yarısını sana veriyor. Bir de plastiğinde bir dilim kaşar.'],
      ['ali', 'Barınak menüsü. Bugünün spesiyali.'],
      [N, 'Neden veteriner olduğunu soruyorsun. Ali simidini çiğnerken düşünüyor.'],
      ['ali', 'Babam Rumelifeneri’nde balıkçıydı. Teknenin altında hep bir kedi olurdu. Babam ölünce o kedi bir hafta iskeleden ayrılmadı.'],
      ['ali', 'Ben de o kediye bakmak için okudum galiba. O öldü, ben hâlâ bakıyorum.'],
      [N, 'Avludan bir kaz çığlığı geliyor, arkasından bir postacının küfrü.'],
      ['ali', 'Hatice yine iş başında. Bir dakika, kurtarmam lazım. Koridordaki panoya bak bu arada, Kar’ın kâğıdı orada bir yerde.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Çok güzel.', y: 1, ifade: 'gulumse', cevap: 'Güzel değil, inatçı. Babamdan kalma.' }, { t: '(simidini uzat)', y: 0, cevap: 'Yok, sen ye. Ben kaşara razıyım.' }, { t: 'Biraz hüzünlü.', y: -1, cevap: 'Biraz. Barınak biraz hüzünlüdür.' }] }],
      next: 'g4ara' },

    g4ara: { set: 'hastane', on: [], lines: [
      [N, 'Muayene odasının önündeki koridor bomboş. Avludan Hatice’nin sesi gelmeye devam ediyor.']],
      ipucu: 'Panoda her kedinin bir kâğıdı var. Kâğıtlar nereden geldiklerini söyler.',
      oyun: { tur: 'ara', soru: 'Ali dönmeden Kar’ın kâğıdını bul.', gerek: 2, hak: 4, noktalar: [
        { yer: 'ilan', ad: 'Duvardaki kâğıtlar', t: 'Duvara iliştirilmiş kâğıtların arasında Kar’ın giriş kâğıdı: “Kilyos, cumartesi sabah yedi. Plaj otoparkında, beyaz, üstü açık bir arabanın yanında bulundu.”' },
        { yer: 'islak', ad: 'Turuncu desenli zemin', t: 'Turuncu desenin üstünde, duvar dibine itilmiş bir battaniye duruyor. Uzun, beyaz tüylerle kaplı; tuz kokuyor.' },
        { yer: 'saat', ad: 'Duvar paneli', bos: true, t: 'Paneldeki saat üç saattir dokuzu gösteriyor. Barınakta zaman da biraz yorgun.' },
        { yer: 'serit', ad: 'Mavi şerit', bos: true, t: 'Duvardaki mavi şerit köpek bölmesine gidiyor. Bir köpek de burnunu sürte sürte onu takip etmiş.' },
        { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Zemin yeni silinmiş. Ali’nin çizme izleri kapıya kadar gidiyor.' }] },
      choices: [
        { t: 'Kar’ın kâğıdını buldun.', to: 'd2c', sonuc: 'tamam', set: 'g4_kar_dosya', adim: 'k4_barinak.dosya' },
        { t: 'Koridorda eli boş kaldın.', to: 'd2c', set: 'g4_dosya_yok' }] },

    d2c: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Ali saçında bir kaz tüyüyle dönüyor. Elindeki kâğıdı görünce kaşlarını kaldırıyor.', 'g4_kar_dosya'],
      ['ali', 'Kilyos’ta beyaz, üstü açık bir araba. Kar oradan geldiyse Sultan da oradan geçmiş olabilir. Burnu iyidir bu kızın.', 'g4_kar_dosya'],
      [N, 'Ali saçında bir kaz tüyüyle dönüyor. “Panoda bir şey var mıydı?” diye soruyor, cevabını beklemeden Kar’ın kafesine gidiyor.', 'g4_dosya_yok'],
      [N, 'Cebindeki pamuğu kokluyorsun. Tekne benzini; iki zamanlı motorların yağlı benzini. Bir araba bunu yakmaz, ama bir bot yakar.', 'd1_benzin_al'],
      [N, 'Ali lekenin fotoğrafını Kar’ın dosyasına iliştirmiş. Altına el yazısıyla not düşmüş: “İki zamanlı yağ. Tekne.”', 'd1_benzin_ali'],
      [N, 'Kar yıkanmış, havluya sarılı. Mis gibi kokuyor; patisindeki lekeden eser yok. Neyin lekesi olduğunu artık bilemeyeceksin.', 'd1_benzin_yika'],
      [N, 'Avlunun ortasında barınağın kaplumbağası Şimşek, on dakikadır bir marul yaprağına doğru yürüyor. Daha yarı yolda.'],
      [N, 'Telefonun titriyor. Tolga yazıyor.']],
      next: 'g4sohbet' },

    g4sohbet: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Ali kaplumbağanın zafer fotoğrafını çekerken sen ekrana bakıyorsun.']],
      ipucu: 'Tolga kısa yazar ama her kelimesini tartar.',
      oyun: { tur: 'sohbet', kim: 'tolga', soru: 'Tolga yazıyor.', akis: [
        ['tolga', 'Necmi’nin adresini buldum. Rumelifeneri, fenerin arkasında taş bir ev.'],
        ['tolga', 'Kayıt açtırdım ama sessiz. Begüm Hanım bilmiyor.', 'k2_tolga_anlat'],
        ['tolga', 'Bana bot hikâyesi anlattın. Ben de bulduğumu söylüyorum. Ödeştik.', 'k2_tolga_sakla'],
        { secenek: [
          { t: 'Yarın sabah altıda oradayım. Gel.', y: 1, sonuc: 'plan', cevap: [['tolga', 'Altıda. Kahveyi ben getiririm.'], ['tolga', 'Antihistaminiği de.']] },
          { t: 'Tek gitmek istiyorum.', y: -1, sonuc: 'tek', cevap: [['tolga', 'Tamam.']] }] },
        ['tolga', 'Dikkatli ol.'] ] },
      choices: [
        { t: 'Tolga’yla sabah altıya sözleştin.', to: 'd2d', sonuc: 'plan', set: 'g4_tolga_plan', guven: { tolga: +1 } },
        { t: 'Tolga’ya tek gideceğini yazdın.', to: 'd2d', set: 'g4_tolga_tek' }] },

    d2d: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Ali kaşını kaldırıyor. “Komiser mi?” “Komiser yardımcısı.” “Hı” diyor Ali. “Yardımcı olsun bakalım.”', 'g4_tolga_plan'],
      [N, 'Telefonu cebine koyuyorsun. Ekranda hâlâ “Tamam” yazıyor. Tek kelimeyle bütün bir gece küsülebiliyor.', 'g4_tolga_tek'],
      [N, 'Avlunun kapısında aynı marka montlarla bir aile beliriyor. Anne telefonunu uzatıyor; ekranda Sultan.'],
      [N, '“Bu kediyi sahiplenmek istiyoruz” diyor. “Instagram’da gördük, kayıp diyorlar, belki buradadır.”'],
      ['ali', 'Burada Sultan yok hanımefendi. Ama üç bacaklı bir köpeğimiz var, adı Kaptan. Sultan’dan daha iyi fotoğraf verir.'],
      [N, 'Küçük çocuk Kaptan’ı görünce babasının bacağına sarılıyor, sonra Kaptan’ın boynuna. Anne formu imzalıyor.']],
      next: 'd2p' },

    d2p: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Hatice’den kurtulan postacı bir zarfı masaya bırakıp kaçıyor. Kırmızı damgalı: elektrik idaresi, son ihtar.'],
      [N, 'Ali zarfı açmadan çekmeceye koymaya çalışıyor. Çekmece aynı renk zarflarla dolu; kapanmıyor.'],
      ['ali', 'Cuma kesiyorlarmış. Kafeslerin ısıtıcısı, buzdolabındaki aşılar. Bir şey bulurum. Hep bulurum.'],
      [N, 'Telefonunda Sultan’ın hesabı açık. Bir milyon takipçi. Ali’nin sesi rahat ama elleri zarfı buruşturuyor.'],
      [N, 'Avluda Hatice postacının düşürdüğü kalemi gagasıyla alıp Ali’nin ayaklarının dibine bırakıyor, sonra tıslayıp uzaklaşıyor. Ali kalemi alıp önlüğünün cebine koyuyor.']],
      ipucu: 'Bir barınağın borcu senin sorunun değil. Ama elinde bir milyon kişiye ulaşan bir telefon var.',
      choices: [
        { t: 'Kendi kartınla faturanın bir kısmını öde.', to: 'd2y', set: 'd2_fatura_ode' },
        { t: 'Sultan’ın hesabından barınağın bağış numarasını paylaş.', to: 'd2y', set: 'd2_fatura_paylas' },
        { t: '“Begüm Hanım’a söyleyeceğim. O öder.”', to: 'd2y', set: 'd2_fatura_begum' }] },

    d2y: { set: 'sariyer_barinak', mood: 'gece', on: ['ali', 'fikriye'], lines: [
      [N, 'Akşamüstü Fikriye Teyze kırk kafese kırk kutu dağıtmış, torbası bomboş dönüyor. Ali’yi görünce kaşlarını çatıyor.'],
      ['fikriye', 'Doktor, dün yine kedilere kuru mama vermişsin. Kırk yıldır söylüyorum, ıslak mama.'],
      ['ali', 'Teyzeciğim, kırk yıl önce ben doğmamıştım.'],
      ['fikriye', 'Ben doğmuştum. Islak mama.'],
      [N, 'Ali sana dönüp çaresizce omuz silkiyor. Fikriye Teyze bastonunu bankın kenarına dayıyor.'],
      ['fikriye', 'Sen söyle evladım. Kim haklı?']],
      ipucu: 'İki inatçı arasında taraf tutmak, ikisinden birinin hafızasına yazılmak demek.',
      choices: [
        { t: '“Fikriye Teyze haklı. Islak mama.”', to: 'd3', set: 'mama_fikriye', guven: { fikriye: +1 } },
        { t: '“Doktor haklı. O veteriner sonuçta.”', to: 'd3', set: 'mama_ali', guven: { ali: +1, fikriye: -1 } },
        { t: '“Kediler karar versin.” Bir kâse kuru, bir kâse ıslak koy.', to: 'd3', set: 'mama_kedi', guven: { fikriye: +1, ali: +1 } }] },

    d3: { set: 'sariyer_barinak', mood: 'gece', on: ['ali', 'fikriye'], lines: [
      [N, 'Fikriye Teyze zafer kazanmış gibi bastonunu yere vuruyor. Ali gülerek termosu açıyor.', 'mama_fikriye'],
      [N, 'Fikriye Teyze “Gençler hep birbirini tutar” diye homurdanıyor. Ali sana göz kırpıyor.', 'mama_ali'],
      [N, 'Kediler iki kâseye de koşuyor. Fikriye Teyze ile Ali aynı anda “Gördün mü?” diyor.', 'mama_kedi'],
      [N, 'Köpekler susmuş. Ağacın altındaki bankta Ali termostan çay dolduruyor, Fikriye Teyze yanınıza oturuyor.'],
      ['fikriye', 'Bir fikrim var. Kar’ı yalıya götürelim. Sultan’ın hesabından bir fotoğrafını paylaşalım: Sultan döndü.'],
      ['fikriye', 'Takipçiler susar, gazeteler susar. Kaçıranlar da şaşırır. Şaşıran insan hata yapar.'],
      ['ali', 'Kar bir oyuncak değil teyzeciğim. Daha iki gün önce sokaktaydı. Bir yalının avizesi onu korkutur.'],
      [N, 'Kar kafesinden başını uzatıp ikisine de bakıyor. Sonra sana.'],
      [N, 'Fikriye Teyze de Ali de cevabı senden bekliyor.']],
      ipucu: 'Bir sokak kedisini bir yalıya götürmek bir yalan başlatır. Bir yalan ise kaçıranları şaşırtabilir.',
      choices: [
        { t: '“Yapalım. Kar’ı yalıya götürelim.”', to: 'd3b', set: 'k4_kar_yali', guven: { fikriye: +1, takip: +1, ali: -1 },
          buyuk: 'Kar, Sultan’ın yerine yalıya gitti.' },
        { t: '“Kar burada kalsın. Başka bir yol buluruz.”', to: 'd3b', set: 'k4_kar_kal', guven: { ali: +2 },
          buyuk: 'Kar’ı barınakta bıraktın; Sultan’ın yerine kimse geçmeyecek.' }] },

    d3b: { set: 'sariyer_barinak', mood: 'gece', on: ['ali'], lines: [
      [N, 'Ali bir süre susuyor, sonra kafesi açıp Kar’ı bir taşıma çantasına koyuyor. Kar itiraz etmiyor, çantanın içinden sana bakıyor.', 'k4_kar_yali'],
      ['ali', 'Onu korkutmayın. Avizenin altına koymayın. Bir şey olursa beni arayın, gece de olsa.', 'k4_kar_yali'],
      [N, 'Ali bardağını sana uzatıyor, gözleri gülüyor. Fikriye Teyze homurdanıyor ama kendi bardağını da uzatıyor.', 'k4_kar_kal'],
      ['ali', 'Teşekkür ederim. Herkes fotoğraf için gelir buraya. İlk defa biri bir kedi için hayır dedi.', 'k4_kar_kal'],
      [N, 'Barınağın kapısında Hatice karanlıkta beyaz bir gölge gibi duruyor. Sen geçerken paçanı çekmiyor, yalnızca bir adım arkandan yürüyor.']],
      next: 'd3x' },

    d3x: { set: 'sokak', mood: 'gece', on: ['ali'], lines: [
      [N, 'Ali seni barınağın eski, beyaz minibüsüyle yalıya bırakıyor. Kapısında bir pati izi var, her virajda arkadaki kafes askıları şıngırdıyor.'],
      ['ali', 'Sultan’ı bulunca bir muayeneye getir. Fırtınada denize düşmediyse bile korkmuştur. Korku kedide yara gibi kalır.'],
      [N, 'Radyoda eski bir şarkı çalıyor. Ali sesi biraz açıyor, sonra kısıyor, sonra yine açıyor.'],
      ['ali', 'Bir de sen. Sen de muayeneye gel. Şaka. Ya da değil.'],
      [N, 'Yalının kapısına vardığınızda Ali motoru durdurmuyor ama ellerini direksiyondan da çekmiyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Gelirim.', y: 1, ifade: 'gulumse', cevap: 'Randevu defterime yazdım bile.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Veteriner değil misin?', y: -1, cevap: 'İnsan da bir hayvan sayılır. Biyolojik olarak.' }] }],
      next: 'd3y' },

    d3y: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Yalının kapısının önünde üç araba, kameralar, flaşlar. Bir muhabir mikrofonunu camdan içeri uzatıyor: “Sultan nerede? Begüm Hanım neden döndü?”'],
      [N, 'Başka bir muhabir bağırıyor: “Manolya kasımda açar mı?” Arkadaki kameraman gülüyor.', 'k2_foto_eski'],
      [N, 'Başka bir muhabir telefonunu kaldırıyor: “Sultan dinleniyor yazmışsınız. Ne kadar dinlenecek?”', 'k2_foto_durust'],
      [N, 'Kar’ın çantasını montunun altına saklıyorsun; çantanın içinden küçük bir hırıltı geliyor.', 'k4_kar_yali'],
      [N, 'Başını eğip iskele kapısına koşuyorsun. Nihat Bey orada, elinde bir fenerle bekliyor.']],
      next: 'd4' },

    d4: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Salonda Begüm Hanım altı bavulun arasında, Sultan’ın kadife yatağını yanına çekmiş oturuyor; elinde kırmızı tasmanın tokası.'],
      ['begum', 'Kim? Bana yalnızca bunu söyle. Kim?'],
      ['begum', 'Dolabı kim biliyordu? Sultan’ın fırtınada dolaba girdiğini bu evden başka kim bilir?', 'k1_can_anlat'],
      ['begum', 'Kayıttaki Can’dı, değil mi? Söyle. Benim yeğenim, benim kedim.', 'k3_kamera_begum'],
      [N, 'Nihat Bey kapının yanında dimdik duruyor. Gözleri yerde.'],
      [N, 'Can’ın iPhone’u, bot, altın saat, kasketli adam: hepsi dilinin ucunda. Begüm Hanım’ın elleri titriyor.']],
      ipucu: 'Bir kadına bütün gerçeği söylemek onu yıkar; söylememek ise bir gün onu daha çok yıkar.',
      choices: [
        { t: 'Gerçeği söyle. iPhone, bot, saat, kasket. Hepsini.', to: 'd4b', set: 'k4_begum_gercek', guven: { begum: -1, takip: +1 },
          buyuk: 'Begüm Hanım, yeğeninin ne yaptığını senden öğrendi.' },
        { t: '“Benim hatam Begüm Hanım. Bulacağım. Söz.”', to: 'd4b', set: 'k4_begum_soz', guven: { begum: +2 },
          buyuk: 'Begüm Hanım’a Can’dan söz etmedin, yalnızca söz verdin.' }] },

    d4b: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Anlatıyorsun. Begüm Hanım dinliyor, yüzü hiç değişmiyor. Bitince uzun bir süre susuyor, sonra acı acı gülüyor.', 'k4_begum_gercek'],
      ['begum', 'Kırk madde yazdım. Kedi için. Yeğen için bir tane bile yazmadım.', 'k4_begum_gercek'],
      [N, 'Begüm Hanım elini uzatıp senin elini tutuyor. Avucu buz gibi.', 'k4_begum_soz'],
      ['begum', 'Senin hatan değil. Fırtınaydı. Pencereydi. Bul onu, yeter.', 'k4_begum_soz'],
      [N, 'Kar çantasından çıkıp halıyı koklamaya başlıyor. Begüm Hanım onu görünce nefesini tutuyor, sonra yavaşça bırakıyor.', 'k4_kar_yali'],
      ['begum', 'Bu o değil. Ama… gelsin. Gelsin buraya.', 'k4_kar_yali'],
      [N, 'Nihat Bey bir şey söylemeden salondan çıkıyor. Arka kapı açılıp kapanıyor.']],
      next: 'd4c' },

    d4c: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      [N, 'Begüm Hanım bavullarından birini açıyor. İçinde elbise değil, Sultan’ın bütün oyuncakları var; Paris’e bile götürmüş.'],
      ['begum', 'Can on yaşındayken bu yalıda saklambaç oynardık. Hep aynı dolaba saklanırdı. Ben de hep bulamamış gibi yapardım.'],
      ['begum', 'Belki yine bulamamış gibi yapmamı istiyor. Ama bu sefer saklanan o değil.'],
      [N, 'Tüylü bir fareyi alıp Sultan’ın boş yatağına koyuyor.'],
      ['begum', 'Bu gece Sultan’ın odasında sen yat. Kapı aralık kalsın. Belki döner.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Bulacağız.', y: 1, guven: { begum: +1 }, cevap: 'Bulacaksın. Ben bulamam, ben ağlarım.' }, { t: '(fareyi düzelt)', y: 0 }, { t: 'Can’ı mı diyorsunuz?', y: -1, cevap: 'Can’ı demiyorum. Hiçbir şey demiyorum.' }] }],
      next: 'd5' },

    d5: { set: 'iskele', mood: 'gece', son: true, on: ['nihat'], lines: [
      [N, 'İskelenin ucunda Nihat Bey fenerini söndürmüş, karanlıkta kuzeye bakıyor. Ceketinin cebinden bir saklama kabının kenarı görünüyor.'],
      [N, 'Seni duyunca dönmüyor. “Bu gece rüzgâr poyraz” diyor. “Kuzeyden gelen her şeyi buraya getirir.”'],
      [N, 'Telefonuna bakıyorsun. Saat dokuzu geçmiş; fidyenin süresi bir saat önce doldu. “sultan_bizde_72” tam 20.01’de tek satır yazmış: “Hanımefendi dönmüş. Süre uzadı. Yeni günü biz söyleriz.”'],
      [N, 'Ali’den bir mesaj geliyor: “Elektrik ödendi, cumaya kadar değil, ayın sonuna kadar. Sen ödedin, biliyorum. Kafes ısıtıcısına senin adını yazdım.”', 'd2_fatura_ode'],
      [N, 'Ali’den bir mesaj geliyor: “Dört saatte üç yüz bağış. Biri bir kamyon mama yolladı. Hatice postacıları kovalamaktan yoruldu.”', 'd2_fatura_paylas'],
      [N, 'Begüm Hanım’a barınağın faturasını söylediğinde bir şey demedi. Ama Ali’den mesaj geliyor: “Biri bütün yılı peşin ödemiş. İmza yok, yalnızca bir taç ve bir kedi.”', 'd2_fatura_begum'],
      [N, 'Telefonun titriyor. Tolga’dan bir fotoğraf: fenerin arkasında, rüzgârın yonttuğu taş bir ev. Kapısında boş bir kedi kafesi.', 'g4_tolga_plan'],
      [N, 'Kartvizitin arkasındaki adresi bir kez daha okuyorsun: Rumelifeneri, taş ev, mahzen.', 'g4_tolga_tek']],
      gelecek: 'Pire Necmi: Rumelifeneri’nde taş bir ev, bir mahzen dolusu kiralık kedi, kırmızı bir teknenin altındaki eski bir hikâye ve Kilyos’ta üstü açık beyaz bir araba.' }
  }
};
