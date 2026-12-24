import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 1: "Kirayla Gelen Felaket"
// Kanon: docs/SANDIK_KANON.md
// Mekânlar: ev (Kadıköy'deki eski dairen), sokak (kamyonet), kuzguncuk (mahalle), kuzguncuk_oda (çocukluk odan), kafe (kahvehane), bahce (bostan), kuzguncuk/gece (balkon).
// KARAKTERLER: tahsin, nuran, cevdet, oguz, hayriye, semih.
// Bu bölümün bayrakları:
//   koli_anne / koli_baba / koli_kendin       ilk koliyi kime verdin
//   cevdet_selam / cevdet_mesafe              bakkalda Muhtar Cevdet
//   oguz_yardim / oguz_laf                    bostanda Oğuz
//   aday_destek / aday_soru / aday_saka       balkondaki ilan

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 's1_donus', ad: 'Baba evine dönüş', alt: 'Kira üç katına çıktı, kolilerin Kuzguncuk yolunda. Mahalleye yeniden karış.',
      adimlar: [{ id: 'son_tur', ad: 'Eski evde unuttuğunu bul' }, { id: 'necati', ad: 'Necati amcanın telefonunu düzelt' }, { id: 'bostan', ad: 'Bostanda bir fide dik' }], gerek: 2,
      odul: { guven: { baba: +1 }, not: 'Baban sana daha çok güveniyor · sezon ipucu: babanın defterinde teslim edilemeyen bir zarf var.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g1soguk, balkondan ilan), eski evde son tur (g1ara), Cevdet'e süreli karar (a2),
    // babanla kapı kapı mahalle turu (g1tahsin, uzun konuşma).
    g1soguk: { set: 'kuzguncuk', mood: 'gece', soguk: true, lines: [
      [N, 'Akşam. Kuzguncuk. Bir balkonda bir kepçe ve bir tencere kapağı.'],
      [N, 'Altmış dokuz yaşında, emekli bir postacı tencere kapağına kepçeyle vuruyor. Bütün pencereler açılıyor.'],
      [N, '“Kuzguncuk! Ben, Tahsin! Muhtar adayıyım!” Bir martı bile susuyor.'],
      [N, 'Bu balkonun altına varmak için önce Kadıköy’deki evinin anahtarını teslim etmen gerekecek.']],
      next: 'a0' },

    g1ara: { set: 'apartman', mood: 'safak', lines: [
      [N, 'Kapıdan çıkmadan son kez dönüp bakıyorsun. Üç yıl. Boş bir salon, bir kalorifer, bir pencere. Bir şey unuttun. Hep bir şey unutursun.']],
      ipucu: 'Taşınırken en son prize, pervaza ve kaloriferin arkasına bakılır.',
      oyun: { tur: 'ara', soru: 'Eski evden çıkmadan unuttuğunu bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'telefon', ad: 'Yerdeki şarj aleti', t: 'Prizde unutulmuş bir şarj aleti. Kablosu bantlı, ucu dişlenmiş. Üç yıldır bununla yaşadın. Cebine.' },
          { yer: 'pencere', ad: 'Pervazdaki fesleğen', t: 'Annenin üç yıl önce verdiği fesleğen. Kurumuş. Ama bir dalı hâlâ yeşil. Annen bunu görecek. Göreceğini biliyorsun.' },
          { yer: 'kalorifer', ad: 'Kaloriferin arkası', t: 'Kaloriferin arkasına düşmüş bir zarf. Babanın el yazısı: “Yeni evin hayırlı olsun.” Hiç açmamışsın. Şimdi de açmıyorsun.' },
          { yer: 'lambader', ad: 'Lambader', bos: true, t: 'Ev sahibinin lambaderi. “Demirbaş” diye etiketlenmiş. Ampulü bile demirbaş.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının altında üç yıllık toz ve bir tane kaybolmuş küpe. Senin değil. Ferhat Bey’in sorunu.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Pencerenin üstündeki minik ampuller. Bir yılbaşı taktın, bir daha sökmedin. Ferhat Bey bunu da depozitodan keser.' }],
        sonucMetni: { tamam: 'Şarj aleti cebinde, fesleğen kolunun altında, babanın zarfı çantanda. Kapıyı kapatıyorsun. Üç yıl, bir tık.', eksik: 'Aşağıdan korna. Baban gelmiş. Ne unuttuysan Ferhat Bey’e kaldı.' } },
      choices: [
        { t: 'Eski evde unuttuklarını buldun.', to: 'a1', sonuc: 'tamam', adim: 's1_donus.son_tur' },
        { t: 'Eski evde bir şeyler unuttun.', to: 'a1' }] },

    g1tahsin: { set: 'kuzguncuk', on: ['tahsin'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hepsini mi biliyorsun?', y: 1, ifade: 'saskin', cevap: 'Hepsini. Köpeklerini bile.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Abartma baba.', y: -1, cevap: 'Abartmıyorum. Eksik söylüyorum.' }] },
      { satir: 9, secenekler: [{ t: 'Çok güzel baba.', y: 1, ifade: 'gulumse', cevap: 'Güzel değil. Postacılık.' }, { t: '(sus)', y: 0 }, { t: 'Muhtarlık başka iş.', y: -1, cevap: 'Aynı iş. Kapıyı bilmek.' }] }], lines: [
      [N, 'Baban önde yürüyor. Her kapının önünde bir saniye duruyor. Ne zile basıyor ne kapıya dokunuyor. Sadece duruyor.'],
      ['tahsin', 'Şu yeşil kapı. On yedi numara. Ayten Hanım. Kırk yıl oğlundan mektup bekledi. Almanya’dan. Her ay geldi.'],
      [N, '“Her ay mı?” diyorsun. Baban başını sallıyor, bıyığının altından gülüyor.'],
      ['tahsin', 'Her ay. Bir ay gelmedi, ben kendim yazdım. Oğlunun ağzından. Üç satır. Ayten Hanım hâlâ bilmez.'],
      [N, '“Baba, bu suç değil mi?” diyorsun. Baban yürümeye devam ediyor.'],
      ['tahsin', 'Postacılıkta en büyük suç kapıyı çalıp elin boş dönmektir. Gerisi teferruat.'],
      [N, 'Bir sonraki kapı. Mavi. Önünde bir kedi uyuyor. Baban kediye eğiliyor, kedi gözünü açıp kapatıyor.'],
      ['tahsin', 'Bu kedi otuz yaşında. Kedi otuz yaşında olmaz diyorlar. Bu oluyor. Yirmi iki numaranın kedisi. Adı Pul.'],
      [N, '“Pul mu?” diyorsun. “Posta pulu gibi?”'],
      ['tahsin', 'Ben koydum adını. Bir sabah zarfın üstüne yapışmış uyuyordu. Kapı kapı dolaşınca insan herkesin kedisini de bilir.'],
      [N, 'Baban duruyor. Yokuşun başında. Aşağıda iskele, karşıda deniz, ortada otuz sekiz yıllık bir mahalle.'],
      ['tahsin', 'Muhtar dediğin ne ki? Kapıyı bilen adam. Ben bütün kapıları bilirim. Bir de kimin hangi gün ağladığını.']],
      next: 'a3c' },

    a0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 1 · Kirayla Gelen Felaket', on: [], lines: [
      [N, 'Kadıköy. Sabah yedi. Kolilerin ortasındasın.'],
      [N, 'Ev sahibinin mesajı hâlâ ekranda: “Kira 45 bin. Olmuyorsa çıkış 1 Nisan. İyi günler. 🌷”'],
      [N, 'Lale emojisi. Kira üç katı, bir de lale.'],
      [N, 'Otuz bir yaşındasın. Bir yazılım şirketinde proje yöneticisisin. Proje yönetiyorsun. Kendi hayatını yönetemedin.'],
      [N, 'Kapının önünde bir korna. Bir kez. İki kez. Üçüncüsü uzun. Bu kornayı tanıyorsun.']],
      next: 'a0b' },

    a0b: { set: 'ev', mood: 'safak', on: [], lines: [
      [N, 'Kapı çalıyor. Korna değil. Zil. Ev sahibi Ferhat Bey. Elinde bir dosya, bir metre, bir el feneri.'],
      [N, 'Ferhat Bey selam vermeden içeri giriyor. Duvarlara feneri tutuyor. Bir çivi deliği buluyor. Küçük. Bir takvim asmıştın.'],
      [N, 'Ferhat Bey deliği ölçüyor. Metreyle. İki milimetre. Dosyasına bir şey yazıyor.'],
      [N, 'Sonra banyo. Fayansın kenarında bir leke. Sonra mutfak. Ocağın altında bir yanık. On yıllık. Sen taşınmadan önce de vardı.'],
      [N, 'Ferhat Bey dosyayı kapatıyor. Gülümsüyor. “Depozitodan düşeriz” diyor. “İki ay kira. Bir de delik.”'],
      [N, 'Dışarıda korna. Üçüncü kez. Uzun. Baban sabırsız.']],
      ipucu: 'Bir ev sahibi, bir delik, bir depozito. Tartışmak bir sabah, bırakmak bir ders.',
      choices: [
        { t: '“O yanık benden önce vardı. Fotoğrafı bende.”', to: 'a0c', set: 'depozito_tartis', guven: { anne: +1 } },
        { t: 'Anahtarları uzat. “Hayırlı olsun Ferhat Bey.”', to: 'a0c', set: 'depozito_birak', guven: { baba: +1 } }] },

    a0c: { set: 'ev', mood: 'safak', on: [], lines: [
      [N, 'Telefonunu çıkarıyorsun. Üç yıl önceki fotoğraf. Taşındığın gün. Ocağın altında aynı yanık. Tarihli. Ferhat Bey bakıyor. Gözlüğünü indiriyor. Dosyasından bir satır siliyor. “Delik kalsın” diyor. “Delik gerçek.”', 'depozito_tartis'],
      [N, 'Anahtarları uzatıyorsun. Ferhat Bey alıyor. Saymıyor bile. “Hayırlı olsun” diyor. Kime? Kendine. Yeni kiracı kırk beşten girecek.', 'depozito_birak'],
      [N, 'Son bir kez boş eve bakıyorsun. Üç yıl. Bir kanepe izi, bir halı izi, duvarda delik. Bir hayat iki milimetre.'],
      [N, 'Merdivenden iniyorsun. Apartmanın kapısında komşu teyze. “Gidiyor musun?” diyor. “Kira” diyorsun. Teyze başını sallıyor. Bilir. Herkes bilir.']],
      next: 'a0d' },

    a0d: { set: 'apartman', mood: 'safak', on: [], lines: [
      [N, 'Apartmanın girişi. Posta kutuları. Seninkinin üstünde hâlâ adın yazıyor. Bantla yapıştırılmış, kenarı kalkmış.'],
      [N, 'Bandı çekiyorsun. Adın elinde kalıyor. Küçük bir kâğıt parçası. Cebine koyuyorsun. Neden bilmiyorsun.'],
      [N, 'Komşu teyze “Bir dakika dur” diyor. İçeri giriyor. Çıkıyor. Elinde bir saksı. Bir sardunya, yarısı kurumuş.'],
      [N, 'Teyze “Bunu sen sularsın” diyor. “Benim dizim çıkmıyor artık balkona.” Saksıyı kucağına bırakıyor. Tartışma yok.'],
      [N, 'Telefonun titriyor. Apartman grubu. Yönetici yazmış: “Üçüncü kattaki kiracımız bugün ayrılıyor. Aidat borcu yoktur. Teşekkürler.”'],
      [N, 'Altına biri yazıyor: “Yeni kiracı kim? Köpeği var mı?” Kimse sana iyi yolculuklar demiyor. Üç yılın grup karşılığı bu.'],
      [N, 'Kapıyı itiyorsun. Elinde sardunya, cebinde adın. Dışarıda korna. Dördüncü kez. Bu sefer melodili.']],
      next: 'g1ara' },

    a1: { set: 'sokak', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Kaldırımda eski, mavi bir kamyonet. Kasasında bir kanepe, bağlı. Kanepenin üstünde annen. Oturmuş. Termostan çay içiyor.'],
      ['nuran', 'Günaydın! Kanepe sağlam mı diye test ediyorum.'],
      [N, 'Direksiyonda baban. Tahsin. Altmış dört yaşında. Otuz sekiz yıl postacı. Kırk gün önce emekli oldu.'],
      ['tahsin', 'Kamyoneti manav Hikmet’ten aldım. Akşama getireceğiz. Freni biraz sert. Sen biraz yumuşak ol.'],
      [N, 'Koliler iniyor. Baban her koliye bakıyor. Üstündeki yazıyı okuyor. Yüksek sesle. Otuz sekiz yıllık alışkanlık.'],
      ['tahsin', '“Mutfak.” “Kitaplar.” “Kırılacak.” “Eski sevgilinin kazağı, ATMA.” Bu ne?'],
      [N, 'Annen kanepeden iniyor. İlk koliyi kim taşıyacak? İkisi de uzanıyor. İkisi de altmışın üstünde. İkisi de “ben taşırım” diyor.']],
      ipucu: 'Bu evde kim neyi taşır, kim kime yaslanır, bunu bu sabah öğreneceksin.',
      choices: [
        { t: 'Koliyi annene ver. Hafif olanı.', to: 'a1b', set: 'koli_anne', guven: { anne: +1 } },
        { t: 'Koliyi babana ver. “Postacı koliyi taşır.”', to: 'a1b', set: 'koli_baba', guven: { baba: +1 } },
        { t: 'İkisini de oturt. Hepsini kendin taşı.', to: 'a1b', set: 'koli_kendin' }] },

    a1b: { set: 'sokak', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Annen koliyi alıyor. “Kırılacak” yazanı. Gülümsüyor. Kamyonete yürüyor. Koli kırılmıyor. Annen kırılmaz.', 'koli_anne'],
      [N, 'Baban koliyi kaldırıyor. Beli bir şey söylüyor. Baban duymazdan geliyor. “Otuz sekiz yıl” diyor. “Bir koliye mi yenileceğim?”', 'koli_baba'],
      [N, 'Kırk koli. Tek başına. Merdiven, kaldırım, kasa. Annen ve baban kanepede çay içiyor. Annen bir simit uzatıyor. Kırkıncı kolide.', 'koli_kendin'],
      [N, 'Kamyonet kalkıyor. Freni sert. Gerçekten sert. Annen kasada, kanepede, termosu tutuyor.'],
      [N, 'Köprü. Boğaz. Sabah güneşi. Baban radyoyu açıyor. Bir haber: “Yerel seçimlere otuz gün kaldı.”'],
      [N, 'Baban radyonun sesini açıyor. Sonra kısıyor. Sonra tekrar açıyor. Bıyığı kıpırdıyor. Bir şey düşünüyor.']],
      next: 'a1e' },

    a1e: { set: 'sokak', mood: 'safak', on: ['tahsin', 'nuran'], tepki: [{ satir: 4, secenekler: [{ t: 'Eşya mısın anne?', y: 1, ifade: 'kahkaha', cevap: 'Kırk iki yıllık eşya!' }, { t: '(polise gülümse)', y: 0 }, { t: 'Anne, in artık.', y: -1, cevap: 'İnmem. Kanepe benim.' }] }], lines: [
      [N, 'Üsküdar yokuşu. Kamyonet öksürüyor. Bir kez. İki kez. Yokuşun ortasında duruyor.'],
      [N, 'Baban el frenini çekiyor. Fren gıcırdıyor. Arkada bir otobüs. Otobüsün arkasında on araba. Hepsi korna çalıyor.'],
      [N, 'Bir trafik polisi yürüyerek geliyor. Düdüğü ağzında. Kanepeye bakıyor. Annene bakıyor. Düdüğü çıkarıyor.'],
      [N, 'Polis “Kasada yolcu taşınmaz hanımefendi” diyor. Annen çayını bırakmıyor.'],
      ['nuran', 'Yolcu değilim evladım. Eşyayım. Kanepeyle beraber taşınıyorum.'],
      [N, 'Polis bir an düşünüyor. Yönetmelikte eşya hakkında bir şey yok. Annen bir gözleme uzatıyor. Polis alıyor. Yönetmelik yumuşuyor.'],
      ['tahsin', 'Memur bey, bu kamyonet benden yaşlı. İtersek kalkar.'],
      [N, 'İnip itiyorsun. Polis de itiyor. Otobüs şoförü inip o da itiyor. Kamyonet hırıldıyor, sonra çalışıyor.'],
      [N, 'Polis düdüğünü çalıyor. Bu sefer yol açmak için. Annen kasadan el sallıyor. Bütün yokuş el sallıyor.']],
      next: 'a1c' },

    a1c: { set: 'sokak', mood: 'safak', on: ['nuran'], lines: [
      [N, 'Köprü. Trafik. Kamyonet duruyor. Annen kasada, kanepede. Bütün köprü ona bakıyor.'],
      [N, 'Yan şeritte bir minibüs. Camdan bir teyze sarkıyor. “Kanepe satılık mı?” Annen “değil” diyor. “Ama gözlemem var.” Termostan bir gözleme uzatıyor. Teyze alıyor. Trafik açılıyor.'],
      [N, 'Bir motorlu kurye yanınıza geliyor. Kanepeye bakıyor. Bir fotoğraf çekiyor. Gidiyor. Bir saat sonra bir hesapta: “İstanbul’da sabah: köprüde kanepede çay içen teyze.” On bin beğeni.'],
      [N, 'Baban dikiz aynasından bakıyor. “Annen ünlü oldu” diyor. “Kırk iki yıl bekledi.”'],
      [N, 'Annen kasadan cama vuruyor. Sen camı açıyorsun. Annen bağırıyor: “Yorumlara bak! Kanepemi beğenmişler!”'],
      [N, 'Yorumlara bakıyorsun. “Teyze bizim de annemiz olur musun?” “Kanepenin kumaşı nereden?” “Bu trafik cezası değil mi?”'],
      [N, 'Baban radyoyu yine açıyor. Seçim haberi bitmiş. Şimdi bir şarkı çalıyor. Baban eşlik ediyor. Sözleri yanlış. Bütün sözleri yanlış.'],
      [N, 'Anadolu yakası. Beylerbeyi. Çengelköy tabelası. Sonra küçük, ahşap bir tabela: “Kuzguncuk.” Kalbin bir şey yapıyor. Otuz bir yaşında, kolilerle, eve dönüyorsun.']],
      next: 'a2' },

    a2: { sure: 8, set: 'kuzguncuk', on: ['cevdet', 'hayriye'], lines: [
      [N, 'Kuzguncuk. Ahşap evler, mor salkım, bir cami bir kilise yan yana. Çocukluğun.'],
      [N, 'Kamyonet sokağa giremiyor. Dar. Koliler kaldırımda. Bütün mahalle pencerede.'],
      [N, 'Köşede bakkal. “Cevdet Market · 1989.” Kapıda Muhtar Cevdet. On sekiz yıldır muhtar. Elinde kehribar tespih.'],
      ['cevdet', 'Tahsin! Hoş geldin. Çocuk mu döndü? Kira mı? Herkes dönüyor. İstanbul kimseye yetmiyor.'],
      [N, 'Cevdet koliye bakıyor. “ATMA” yazanına. Gülüyor. Tespih şıkırdıyor.'],
      [N, 'Pencereden Hayriye Teyze. Yetmiş beş yaşında. Mahallenin en eski seçmeni. Kedisi kucağında.'],
      ['hayriye', 'Tahsin’in çocuğu! Büyümüş! Evlendin mi? Etmedin mi? Neden?']],
      ipucu: 'Muhtar Cevdet bu mahallenin on sekiz yıllık anahtarı. İlk selamın ileride kapıyı kimin açacağını belirleyebilir.',
      choices: [
        { t: 'Cevdet’in elini sık. “Muhtarım, yine size emanetiz.”', to: 'a2b', set: 'cevdet_selam', guven: { oy: +1 } },
        { t: 'Başınla selam ver, kolileri taşımaya devam et.', to: 'a2b', set: 'cevdet_mesafe', varsayilan: true, guven: { baba: +1 } }] },

    a2b: { set: 'kuzguncuk', on: ['cevdet', 'tahsin'], lines: [
      [N, 'Cevdet elini sıkıyor. İki eliyle. Bir seçim tokalaşması. “Ne lazımsa” diyor. “Bakkal da benim, muhtarlık da.”', 'cevdet_selam'],
      [N, 'Cevdet arkandan bakıyor. Tespih bir an duruyor. Sonra tekrar şıkırdıyor.', 'cevdet_mesafe'],
      [N, 'Baban Cevdet’in önünden geçerken duruyor. Dükkânın camına bakıyor. Camda bir afiş: “CEVDET YİNE CEVDET. Hizmet Süreklidir.”'],
      [N, 'Baban afişe uzun uzun bakıyor. Bir postacı bakışı. Bir zarfın adresini okur gibi.'],
      ['tahsin', 'On sekiz yıl. Hizmet süreklidir. Süreklidir de, hizmet nerede?'],
      [N, 'Cevdet duymuyor. Ya da duyup duymazdan geliyor. Tespih şıkırdıyor.'],
      [N, 'Annen kamyonetten iniyor. Cevdet’e bir gözleme uzatıyor. Cevdet alıyor. Isırmıyor. Kâğıda sarıp tezgâhın altına koyuyor.'],
      [N, 'Annen fısıldıyor: “Hiç yemez. Kırk yıldır. Herkesin gözlemesini alır, kimseninkini yemez.”']],
      next: 'a2c' },

    a2c: { set: 'kuzguncuk', on: ['hayriye'], tepki: [{ satir: 4, secenekler: [{ t: 'Evlendim teyze!', y: 1, ifade: 'kahkaha', cevap: 'Yalancı! Yüzük yok!' }, { t: '(koliyi kaldır)', y: 0 }, { t: 'Sırası değil teyze.', y: -1, cevap: 'Her zaman sırası.' }] }], lines: [
      [N, 'Kolileri taşımak. Kuzguncuk’un sokakları merdivenli. Kamyonet aşağıda, ev yukarıda. Kırk koli. Altmış basamak.'],
      [N, 'Üç çocuk geliyor. On yaşlarında. “Biz taşırız” diyorlar. “Karşılığında Wi-Fi şifresi.” Pazarlık. İki koli bir şifre.'],
      [N, 'Bir koli açılıyor merdivende. “Kitaplar.” Kitaplar basamaklardan yuvarlanıyor. Bir çocuk birini yakalıyor. “Proje Yönetimi 101” okuyor. “Sıkıcı” diyor.'],
      [N, 'Hayriye Teyze’nin kedisi Bülbül bir kolinin üstüne oturuyor. Kalkmıyor. Koli artık Bülbül’ün.'],
      ['hayriye', 'Bülbül seçti o koliyi. Orada kalsın. Sen de söyle bakalım, evlendin mi?'],
      [N, 'Bülbül’ü kolisiyle beraber kaldırıyorsun. Bülbül itiraz etmiyor. Bir taht gibi taşınıyor. Hayriye Teyze alkışlıyor.'],
      [N, 'Altmışıncı basamak. Evin kapısı. Annen kapıda. Elinde bir bardak ayran. “İlk taşınma ayranı” diyor. “Gelenek.” Hiç böyle bir gelenek yoktu.']],
      next: 'a2e' },

    a2e: { set: 'kuzguncuk', on: ['hayriye'], lines: [
      [N, 'Üç çocuk kapıda bekliyor. Kollarını kavuşturmuşlar. Pazarlık pazarlıktır. Yirmi koli, on şifre.'],
      [N, 'Annen modemin arkasına bakıyor. Bir etiket. Şifre babanın koyduğu. Annen yüksek sesle okuyor: “Postaci Tahsin bin dokuz yüz seksen altı.”'],
      [N, 'Çocuklar birbirine bakıyor. Sonra gülmekten merdivene oturuyorlar. Biri şifreyi yazarken tekrar tekrar okuyor. Postacı. Tahsin.'],
      [N, 'Beş dakika sonra yan evin çocuğu bağlanıyor. Sonra fırının çırağı. Sonra kahvehanenin televizyonu.'],
      [N, 'Hayriye Teyze pencereden sesleniyor. “Benim kedi kamerası da bağlandı! Postacı Tahsin! Ne güzel şifre!”'],
      ['hayriye', 'Bülbül’ün tasmasında kamera var. Torunum taktı. Gece nereye gidiyor diye. Şimdi Tahsin’in internetinden yayın yapıyor.'],
      [N, 'Yarım saat sonra internet yavaşlıyor. Bütün sokak bir modemin üstünde. Babanın adıyla.']],
      next: 'a3' },

    a3: { set: 'kuzguncuk_oda', on: ['nuran'], lines: [
      [N, 'Çocukluk odan. Hiç değişmemiş. Duvarda bir futbolcu posteri, sararmış. Yatağın üstünde bir oyuncak ayı.'],
      [N, 'Ayının bir gözü yok. Hep yoktu.'],
      ['nuran', 'Odanı bozmadım. Baban “misafir odası yapalım” dedi. Ben “çocuk döner” dedim. Döndün.'],
      [N, 'Annen yatağın kenarına oturuyor. Önlüğünde un. Mutfaktan bir koku. Gözleme.'],
      ['nuran', 'Bir şey söyleyeyim mi? Babanı bu kırk günde tanıyamadım. Sabah altıda kalkıyor. Giyiniyor. Kapıya kadar gidiyor. Sonra hatırlıyor. Emekli.'],
      ['nuran', 'Dün bütün mahallenin posta kutularına baktı. Boşlar mı diye. Kimse istemedi.'],
      [N, 'Pencereden baban görünüyor. Bahçede. Elinde bir kâğıt. Bir şey yazıyor. Siliyor. Yazıyor.']],
      next: 'a3d' },

    a3d: { set: 'kuzguncuk_oda', on: ['nuran'], lines: [
      [N, 'Annen mutfağa dönüyor. Koliler odanın ortasında. Dolabın kapağını açıyorsun. Yer açmak için.'],
      [N, 'Dolapta senin kıyafetlerin yok. Bir postacı çantası var. Deri, eskimiş, askısı yamalı. Bir çiviye asılı.'],
      [N, 'Çantanın içinde bir zarf. Pulu yapışık, adresi silik. Babanın teslim edemediği son mektup bu olmalı.'],
      [N, 'Çantanın dibinde bir defter. Kalın, mavi kapaklı, lastikli. Kapakta babanın el yazısı: “Teslimat Defteri. 1986.”'],
      [N, 'Rastgele bir sayfa açıyorsun. Tarih, adres, ad. Bir de küçük notlar. “Kapı zili bozuk, arka kapıdan.” “Köpeği var, adı Paşa, sever.”'],
      [N, 'Bir sayfada bir not, kırmızı kalemle: “Bakkal Cevdet. Yine aynı şirketten zarf. Ayda bir. İmzayı hep kendi atıyor.”'],
      [N, 'Merdivende ayak sesi. Baban. Defteri çantaya koyuyorsun. Dolabın kapağı gıcırdıyor. Baban hep bu gıcırtıyı duyardı.'],
      ['nuran', 'Çocuk! Gözleme soğuyor! Babanın çantasını da karıştırma, otuz sekiz yılı orada!']],
      next: 'a3f' },

    a3f: { set: 'kuzguncuk', on: ['tahsin', 'nuran'], tepki: [{ satir: 6, secenekler: [{ t: 'Google’a sor baba.', y: 1, ifade: 'kahkaha', cevap: 'Sordum. Reklam çıktı.' }, { t: '(gözleme al)', y: 0 }, { t: 'Neden soruyorsun?', y: -1, ifade: 'saskin', cevap: 'Hiç. Merak.' }] }], lines: [
      [N, 'Balkon. Küçük bir masa, üç tabure, bir tepsi gözleme. Aşağıda sokak. Karşıda Hayriye Teyze’nin penceresi. Perde aralık.'],
      [N, 'Annen gözlemeleri üçgen kesiyor. Hep üçgen keserdi. Kare kesene küserdi.'],
      [N, 'Baban yemiyor. Tabağındaki gözlemeyi çatalla bölüyor, birleştiriyor, yeniden bölüyor.'],
      ['nuran', 'Tahsin, ye. Soğudu. Kırk gündür böyle. Lokmayı sayıyor.'],
      [N, 'Baban çatalı bırakıyor. Sana dönüyor. Ciddi. Postacı ciddiyeti. İmza isteyecek gibi.'],
      ['tahsin', 'Sen internetçisin. Bir şey sorayım. Muhtar nasıl olunur? Nereye başvurulur? Yaş sınırı var mı?'],
      ['tahsin', 'Merak ediyorum sadece. Bir arkadaş için.'],
      [N, 'Annen çayını yarıda bırakıyor. Bardak tabağa çarpıyor. Kırk iki yıldır bu adamın bir arkadaşı olmadı.'],
      [N, 'Karşı pencerede perde kapanıyor. Hayriye Teyze duydu. Bu mahallede bir şeyi Hayriye Teyze duyduysa, akşama herkes duyar.']],
      next: 'a3b' },

    a3b: { set: 'kuzguncuk', on: ['tahsin'], lines: [
      [N, 'Öğle. Baban seni mahalleye çıkarıyor. “Gel, yeniden tanıştırayım.” Sanki unuttun.'],
      [N, 'Fırın. Fırıncı Hamdi seni görünce bir simit fırlatıyor. Havada yakalıyorsun. Çocukken de yakalardın.'],
      [N, 'Kilise. Papaz kapıda, bir süpürge. Babana “Tahsin efendi” diyor. Baban ona “peder” diyor. Otuz yıllık bir selam.'],
      [N, 'Cami. İmam kapıda, bir kedi besliyor. Kediler kiliseden camiye geçiyor, camiden kiliseye. Kuzguncuk kedileri mezhep tanımaz.'],
      [N, 'Her kapıda baban duruyor. Kapıya bakıyor. Posta kutusuna. Boş. Elini kaldırıyor, kutuya dokunuyor. İndiriyor.'],
      ['tahsin', 'Otuz sekiz yıl. Bu kutuların hepsine bir şey koydum. Şimdi kimse mektup yazmıyor. Faturalar bile telefona geliyor.'],
      [N, 'Bakkalın önünden geçiyorsunuz. Cevdet içeride, tezgâhta. Önünde kalın bir defter: “Veresiye.” Bir kadın bir şey alıyor. Cevdet deftere bir şey yazıyor. Kadın gülümsüyor. Cevdet gülümsüyor. Baban bakıyor.'],
      [N, 'Baban yürürken bir kapının önünde duruyor. Yerde bir reklam broşürü. Eğilip alıyor. Katlıyor. Kapının aralığına itiyor. Teslim edildi.'],
      [N, '“Alışkanlık” diyor. Sonra sana bakıyor. “Gülme. Otuz sekiz yıl kolay bırakılmıyor.”']],
      next: 'g1tahsin' },

    a3c: { set: 'iskele', on: ['tahsin'], lines: [
      [N, 'İskele. Baban bir simit alıyor. Yarısını martılara. Otuz sekiz yıl, her sabah.'],
      ['tahsin', 'Son günüm buradaydı. Kırk gün önce. Son mektup. Bir adres. Bulamadım. Bir ev yıkılmış, yerinde otopark.'],
      [N, 'Baban simidinin kalanını da martıya atıyor. Martı yakalıyor.'],
      ['tahsin', 'Otuz sekiz yıl. İlk defa bir mektubu teslim edemedim. Son günümde. Mektup hâlâ çantamda.'],
      [N, 'Bir vapur yanaşıyor. Baban vapura bakıyor. Yolcular iniyor. Hepsi telefonuna bakıyor. Kimse mektup taşımıyor.'],
      [N, 'Baban sana dönüyor. “Hadi” diyor. “Kahvehaneye. Seni göstereyim.”']],
      next: 'a3e' },

    a3e: { set: 'iskele', on: ['tahsin'], tepki: [{ satir: 4, secenekler: [{ t: 'Haklısın baba.', y: 1, ifade: 'gulumse', cevap: 'Martının da gururu var.' }, { t: '(kıza omuz silk)', y: 0 }, { t: 'At bir tane daha baba.', y: -1, ifade: 'kizgin', cevap: 'Atmam. Prensip.' }] }], lines: [
      [N, 'Tam kalkarken iskelenin ucunda bir kız görüyorsun. Yirmilerinde. Bir tripod, bir halka ışık, bir telefon. Martıları çekiyor.'],
      [N, 'Kız babanın simit attığını görüyor. Telefonu çeviriyor. Bir an. Martı simidi havada yakalıyor. Kız “Ay!” diyor.'],
      [N, 'Kız yaklaşıyor. Gülümseyerek. “Amca, bir daha atar mısın? Işık kaçtı.”'],
      [N, 'Baban kıza bakıyor. Sonra martıya. Sonra simidin kalanına.'],
      ['tahsin', 'Kızım, martı iki kere yemez. Bir kere atılır. Gerisi rol olur.'],
      [N, 'Kız gülüyor. Tripodunu topluyor. Giderken telefonuna bir şey söylüyor: “Kuzguncuk’un yerlileri çok otantik, arkadaşlar.”'],
      [N, 'Baban arkasından bakıyor. Bıyığını sıvazlıyor. “Otantik” diyor. “Otuz sekiz yıl kapı çaldım, otantik olduk.”'],
      [N, 'Bankta bir broşür unutulmuş. Kızın tripodunun altından düşmüş. Üstünde bir kahve fincanı ve tek kelime: “Yakında.”']],
      next: 'a4' },

    a4: { set: 'kafe', on: ['tahsin', 'semih'], lines: [
      [N, 'Öğleden sonra. Kahvehane. Duvarda bir televizyon, bir saat, bir Beşiktaş takvimi. Baban seni çay içmeye getirmiş. Yani göstermeye.'],
      ['tahsin', 'Bizimki! Yazılımcı! Bilgisayar!'],
      [N, 'Masalarda okey. Kimse başını kaldırmıyor. Sonra biri kaldırıyor. “Benim telefonu da bir yapar mı?” Telefon uzatılıyor. Ekranı kırık.'],
      [N, 'Köşede bir genç. On altı yaşında. Kulaklıklı. Kahvecinin oğlu Semih. Telefonuyla baban konuşurken çekiyor.'],
      ['semih', 'Tahsin amca, bir şey söylesene. TikTok için. “Emekli postacı ne düşünüyor?”'],
      ['tahsin', 'Ne düşünüyorum? Söyleyeyim. Bu mahallenin her kapısını bilirim. Kim kime mektup yazar, kim borçlu, kimin oğlu askerde. On sekiz yıldır muhtar kim? Bir kere kapımı çalmadı.'],
      [N, 'Kahvehane susuyor. Okey taşları havada. Kahveci tezgâhın arkasında bardağı kurulamayı bırakıyor.'],
      [N, 'Semih kaydı durduruyor. Gözleri parlıyor. “Amca” diyor. “Bu iyiydi.”']],
      next: 'a4c' },

    a4c: { set: 'kafe', on: ['tahsin', 'semih'], lines: [
      [N, 'Kırık ekranlı telefon hâlâ önünde. Sahibi Necati amca. Seksen bir yaşında. Gözlüğü alnında.'],
      [N, 'Necati amca telefonu açıyor. Ekranda yazılar karınca kadar. “Torunum büyüttü” diyor. “Sonra gitti, küçüldü.”'],
      [N, 'Arkada bir masa susuyor. Okey taşları duruyor. Bütün kahvehane yazılımcının ne yapacağını bekliyor.'],
      ['semih', '{ad}, dur. Bunu da çekiyorum. “Yazılımcı kahvede canlı destek.”'],
      ['tahsin', 'Yapar o. Bilgisayar okudu. Dört yıl. Ben ödedim.']],
      ipucu: 'Kahvehane bakıyor. Küçük bir iyilik bu mahallede büyük bir laf olur; küçük bir ret de öyle.',
      choices: [
        { t: 'Telefonu al. Yazıları büyüt, rehberi düzelt, çay söyle.', to: 'a4d', set: 'telefon_tamir', adim: 's1_donus.necati', guven: { oy: +1, baba: +1 } },
        { t: '“Amca, ben proje yöneticisiyim. Tamirci değilim.”', to: 'a4d', set: 'telefon_ret', guven: { oy: -1 } }] },

    a4d: { set: 'kafe', on: ['tahsin', 'semih'], lines: [
      [N, 'Ayarlar. Yazı boyutu. Sonuna kadar. Necati amcanın ekranında artık üç kelime sığıyor. Necati amca okuyor. Yüksek sesle. “GÜNAYDIN.”', 'telefon_tamir'],
      [N, 'Necati amca gözlüğünü indiriyor. “Yıllardır okuyamıyordum bunu” diyor. Kimden geldiğine bakıyor. Kızından. Üç aylık bir mesaj.', 'telefon_tamir'],
      [N, 'Arkadaki masadan bir telefon uzanıyor. Sonra bir tane daha. On dakikada önünde yedi telefon. Yedi şarj kablosu. Hiçbiri birbirine uymuyor.', 'telefon_tamir'],
      [N, 'Necati amca telefonunu cebine koyuyor. Kahvehane eski hâline dönüyor. Biri “Proje neymiş?” diye soruyor. Kimse cevap vermiyor.', 'telefon_ret'],
      [N, 'Baban çayını karıştırıyor. Kaşık bardağa üç kez değiyor. Üçüncüsü sert.', 'telefon_ret'],
      [N, 'Semih bir şey yazıyor telefonuna. Hızlı. Başparmakları uçuyor. Sonra ekranı baban için çeviriyor. “Videon yüklendi amca. Bak.”']],
      next: 'a4b' },

    a4b: { tel: { ad: 'Kuzguncuk Dayanışma 🌳', tur: 'grup' }, set: 'kuzguncuk', on: ['hayriye', 'semih'], lines: [
      ['semih', 'Video yükledim. Tahsin amca konuşuyor. Bakın.'],
      ['hayriye', 'Tahsin! Kahvede ne bağırdın? Kedim korktu.'],
      [N, 'Fırıncı Hamdi: “Doğru söylüyor. Cevdet bir kere kapımı çalmadı. Bir kere. Bayramda bile.”'],
      [N, 'Kahveci Rıza: “Kahvemde siyaset yok arkadaşlar.” Bir dakika sonra: “Ama Tahsin haklı.”'],
      [N, 'Bilinmeyen bir numara: “Gruba katılan yeni üye: CevdetMarket.” Grup susuyor. Üç saniye. Sonra Hayriye Teyze bir kedi çıkartması atıyor.'],
      ['hayriye', 'Cevdet, sen de mi buradaydın? On sekiz yıldır mı?'],
      [N, 'CevdetMarket yazıyor: “Hayırlı akşamlar komşular. Bakkal dokuza kadar açık. Taze ekmek var. 🙂” Grup susuyor yine. Sonra biri: “Ekmek kaç?” Cevdet: “Kampanya. 5 lira.” Kampanya. Bir gece önce 8 liraydı.'],
      [N, 'Necati amca yazıyor. Büyük harflerle. “TAHSİN’İN ÇOCUĞU TELEFONUMU YAPTI. YAZILAR KOCAMAN. OY TAHSİNE.”', 'telefon_tamir'],
      [N, 'Necati amcanın kızı gruba katılıyor. Üç ay sonra ilk mesajı: “Babam neden büyük harfle yazıyor?”', 'telefon_tamir'],
      [N, 'Grupta biri yazıyor: “Tahsin’in çocuğu kahvede tamir yapmıyormuş. Büyük adam olmuş.” Altına üç gülen yüz.', 'telefon_ret']],
      next: 'a4e' },

    a4e: { set: 'kuzguncuk', on: ['cevdet'], lines: [
      [N, 'Annenden bir mesaj geliyor: “Ekmek al. Bakkaldan. Cevdet’ten. Başka yer yok.”'],
      [N, 'Cevdet Market. Kapıda zil. Raflarda her şey var. Her şeyin üstünde bir fiyat. Fiyatların üstünde başka bir fiyat. Yapışkanlar üst üste.'],
      [N, 'Ekmek beş lira. Etiketin altından eski etiket görünüyor. Sekiz.'],
      ['cevdet', 'Hoş geldin kampanya müdürü. Duydum. Bütün mahalle duydu. Ekmek benden. Kampanya.'],
      [N, 'Cevdet ekmeği poşete koyuyor. Para almıyor. Tespihi tezgâhın üstünde. Yanında kalın bir defter. Veresiye.'],
      [N, 'Tezgâhın arkasında bir duvar takvimi. Bostan fotoğrafı. Altında yaldızlı harflerle bir şirket adı: “Kuzguncuk Yapı. Geleceği Birlikte İnşa Ediyoruz.”'],
      ['cevdet', 'Babana söyle. Ben ona saygı duyarım. Otuz sekiz yıl mektubumu getirdi. Ama muhtarlık postacılığa benzemez. Kapı çalmakla olmuyor.'],
      [N, 'Kapının zili çalıyor. Bir çocuk sakız alıyor. Cevdet deftere yazıyor. Çocuğun adını. Sakızı. Bir de bir tarih.'],
      [N, 'Ekmeği alıp çıkıyorsun. Kapıda dönüp bakıyorsun. Cevdet takvime bakıyor. Uzun uzun. Bir sayfayı çeviriyor. Daha ayın ortası.']],
      next: 'a5' },

    a5: { set: 'bahce', on: ['oguz'], lines: [
      [N, 'Akşamüstü. Bostan. Kuzguncuk’un ortasında, iki sokağın arasında koca bir yeşil. Marul, domates, bir incir ağacı, yüz yıllık.'],
      [N, 'Çocukken burada saklambaç oynardın. Şimdi bir tel örgü var. Tel örgüde bir tabela: “Kentsel Yenileme Alanı. İzinsiz Girmek Yasaktır.”'],
      [N, 'Tel örgünün dibinde küçük bir tabela daha, yere düşmüş: “Kuzguncuk Yapı.” Altında rezidans çizimi. Çizimde incir ağacı yok.'],
      [N, 'Tel örgünün içinde biri. Otuzlarında, sakallı, elleri toprak. Bir kazma. Yasak alanda domates fidesi dikiyor.'],
      ['oguz', 'Ne bakıyorsun? Zabıta mısın?'],
      [N, 'Zabıta olmadığını söylüyorsun. Adam kazmasını bırakmıyor.'],
      ['oguz', 'Oğuz. Marangozum. Bu bostan yüz yıllık. Belediye “yenileme” dedi, tel çekti. Neyi yeniliyorlar? İnciri mi?'],
      [N, 'Oğuz bir fideyi uzatıyor. Toprağı dökülüyor. Tel örgünün deliğinden.']],
      ipucu: 'Bostan bu mahallenin kalbi ve şimdilik kimsenin değil. Oğuz’la nasıl tanıştığın, ileride kimin yanında toprağa çökeceğini belirler.',
      choices: [
        { t: 'Deliğin içinden geç. Fideyi al, dik.', to: 'a5b', set: 'oguz_yardim', adim: 's1_donus.bostan', guven: { oguz: +2 } },
        { t: '“Yasakmış ama. Başın derde girecek.”', to: 'a5b', set: 'oguz_laf', guven: { oguz: -1 } }] },

    a5b: { set: 'bahce', on: ['oguz'], lines: [
      [N, 'Tel örgüden geçiyorsun. Montun takılıyor. Yırtılıyor. Oğuz gülüyor. İlk defa.', 'oguz_yardim'],
      [N, 'Fideyi dikiyorsun. Toprak soğuk. Oğuz su döküyor. “Çocukken burada saklambaç oynardın” diyor. “Seni hatırlıyorum. Hep incirin arkasına saklanırdın. Hep bulurduk.”', 'oguz_yardim'],
      ['oguz', 'Başım zaten dertte. Bu mahallede herkesin başı dertte. Sadece bilmiyorlar.', 'oguz_laf'],
      [N, 'Oğuz arkasını dönüyor. Kazmaya devam ediyor. Sen tel örgünün dışında kalıyorsun.', 'oguz_laf'],
      [N, 'Uzaktan bir ses. Balkonlardan. Bir erkek sesi. Bağırıyor. Tanıdık.'],
      [N, 'Oğuz kazmayı bırakıyor. “Bu senin baban değil mi?”']],
      next: 'a5c' },

    a5c: { set: 'bahce', on: ['oguz'], tepki: [{ satir: 3, secenekler: [{ t: 'İncir de mi ölçülür?', y: 1, ifade: 'gulumse', cevap: 'Ölçerler. Her şeyi ölçerler.' }, { t: '(incire dokun)', y: 0 }, { t: 'Belki park yaparlar.', y: -1, ifade: 'kizgin', cevap: 'Park! Bu zaten park!' }] }], lines: [
      [N, 'Ses kesiliyor. Belki rüzgâr. Oğuz bir şey göstermek istiyor. İncir ağacının dibine yürüyor.'],
      [N, 'Ağacın gövdesinde turuncu bir sprey işareti. Bir ok, bir rakam. On iki.'],
      [N, 'Toprakta dört delik. Dörtgen. Bir ölçüm aletinin ayak izleri gibi.'],
      ['oguz', 'Geçen hafta geldiler. Gece. Fenerle. Sabah baktım, ağaca numara vurmuşlar. Ağaca. Yüz yaşında ağaca on iki numara.'],
      [N, 'Oğuz eliyle işareti siliyor. Sprey çıkmıyor. Avucunun içi turuncu oluyor.'],
      ['oguz', 'Kim olduklarını bilmiyorum. Ama bir şey biliyorum. Gece ölçen adam gündüz yalan söyler.'],
      [N, 'Ses yeniden başlıyor. Bu sefer daha yüksek. Kelimeler seçiliyor. “Kuzguncuklular!”']],
      next: 'a6' },

    a6: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran', 'hayriye'], tepki: [{ satir: 4, secenekler: [{ t: 'Oy sana baba!', y: 1, ifade: 'kahkaha', cevap: 'Duydunuz mu? İlk oy geldi!' }, { t: '(yüzünü kapat)', y: 0 }, { t: 'Baba, in aşağı!', y: -1, ifade: 'saskin', cevap: 'İnmem! Kampanya başladı!' }] }], lines: [
      [N, 'Akşam. Sokağa koşuyorsun. Bütün pencereler açık.'],
      [N, 'Baban balkonda. Üçüncü kat. Elinde annenin çorba kepçesi. Mikrofon gibi tutuyor.'],
      ['tahsin', 'Kuzguncuklular! Ben Tahsin! Otuz sekiz yıl kapınızı çaldım! Şimdi bir şey isteyeceğim!'],
      [N, 'Annen arkasında. Elinde bir tencere kapağı. Ne yapacağını bilmiyor.'],
      ['tahsin', 'Muhtar adayıyım! Otuz gün sonra sandık! Oyunuzu bana verin! Mektubunuzu ben getirdim, muhtarlığınızı da ben getireyim!'],
      [N, 'Bir saniye sessizlik. Sonra Hayriye Teyze’nin penceresinden alkış. Tek kişilik.'],
      [N, 'Bakkalın kapısında Cevdet. Tespih durmuş.'],
      [N, 'Semih’in telefonu havada. Kırmızı nokta. Canlı.'],
      [N, 'Baban aşağı bakıyor. Seni görüyor. Kepçeyi sana doğru uzatıyor.'],
      ['tahsin', 'Kampanya müdürüm de geldi! Yazılımcı! Bilgisayar!']],
      ipucu: 'Babanın kepçesi sana uzanıyor. Ne dersen de, otuz gün boyunca bu mahalle seni bu cümleyle hatırlayacak.',
      choices: [
        { t: 'Kepçeyi kap. “Kuzguncuk, Tahsin’e oy!”', to: 'a6b', set: 'aday_destek', guven: { baba: +2, oy: +1 } },
        { t: 'Merdivenleri koş. “Baba, ne demek muhtar? Bir konuşalım!”', to: 'a6b', set: 'aday_soru', guven: { anne: +1 } },
        { t: 'Gül. “Babam şaka yapıyor! Emeklilik sendromu!”', to: 'a6b', set: 'aday_saka', guven: { baba: -2 } }] },

    a6b: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Kepçeyi kapıyorsun. Bağırıyorsun. Sesin titriyor ama bağırıyorsun. Hayriye Teyze ikinci kez alkışlıyor. Bu sefer iki pencere daha katılıyor.', 'aday_destek'],
      [N, 'Merdivenleri çıkıyorsun. Mutfak. Baban kepçeyi bırakmamış. “Konuşacak bir şey yok” diyor. “Kırk gündür konuşuyorum. Duvarlarla. Bu sefer mahalleyle konuşacağım.”', 'aday_soru'],
      [N, 'Gülüyorsun. Mahalle de gülüyor. Baban gülmüyor. Balkondan çekiliyor. Kepçeyi masaya bırakıyor. Bir ses. Metal, tahtada.', 'aday_saka'],
      [N, 'Annen mutfakta. Gözleme açıyor. Gece dokuzda. Gerildiği zaman hamur açar.'],
      ['nuran', 'Otuz gün. Otuz gün bu adamı evde nasıl tutacaktım? Şimdi sokakta tutacağız. Belki daha iyi.'],
      [N, 'Telefonun titriyor. Semih. Bir video linki. Başlık: “Emekli postacı balkondan aday oldu 😭”'],
      [N, 'İzlenme: iki bin. Bir saat sonra: on bin.'],
      [N, 'Ve bir yorum, en üstte. Kullanıcı adı: CevdetMarket1989. “Saygılar Tahsin abi. Seçimde görüşürüz. 🙂”'],
      [N, 'Gülen yüz. Tespih sesi kadar.']],
      gelecek: 'Aday olmak bir kepçeyle olmuyor: ilçe seçim kurulunda bir memur, bir dilekçe, bir vesikalık ve babanın on dokuz yaşındaki diploması; karşıda da bir kahve zinciriyle gelen genç bir aday.' }
  }
};
