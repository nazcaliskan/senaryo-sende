import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 3: "Kuyruk"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: apartman/gece (sabah dört buçuk), sokak/gece (fırının önündeki kuyruk), mahzen/yangin (Hamdi Fırını’nın bodrumu, taş fırın),
//   kafe/safak (fırın, açılış), sokak/safak (belediye aracı), kafe (öğlen, un çuvalları), ofis (Uykum Yatak, prova), ev/gece, apartman/gece.
// KARAKTERLER: hamdi, gamze, anne, mujgan; berk (videoda).
// Okunan önceki bayraklar: ekmek_*, reklam_*, ucu_*, tram_*, izin_*.
// Bu bölümün bayrakları:
//   rol_hamur / rol_tezgah                fırında hangi işe girdiğin
//   uc_fikir / imza_torba / kural_bir     kuyruğa ne sattığınız (uc_fikir 10. bölümde komik sona açılır)
//   ucu_sakla / ucu_git / ucu_sahip       belediye aracı (7. bölümde geri döner)
//   gamze_un / gamze_saka                 Gamze’nin kaşındaki un
//   sahte_bildir / sahte_video / sahte_yaz   sahte resmi hesap (5. bölümde geri döner)

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   g3soguk soğuk açılış (taş fırın, kuyruk, beyaz araç) -> c0 · g3ara bodrumda maya ve elek bul (ara)
//   g3kanit görevlilere Ucu'nun ısırmadığını göster (kanıt) · c4c süreli karar (varsayılan: götürsünler)
//   g3doruk köşede Doruk (uzun konuşma). Yeni bayraklar (sonraki bölümler kullanmaz): g3_doruk_video / g3_doruk_pamuk / g3_doruk_cay
export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Tramvayda yedi yaşında bir çocuk seni tanıdı. Kırk telefon kalktı.'],
    ['Necdet Bey yatağının üstünden bir reklam teklif etti: “Ucunu da yedin mi? Uykunu yeme.”'],
    ['İskelede Tuna Ergin diye biri siyah bir kartvizit uzattı. Arkasında: Maslak, kat on dört.'],
    ['Gece Gamze yazdı: fırının önünde kuyruk var. Biri fırını adıyla birlikte satın almak istiyor.']],
  gorevler: [
    { id: 'e3_firin', ad: 'Fırını ayakta tut', alt: 'Sabah dörtte bir kuyruk, bir taş fırın, bir belediye aracı. Fırın bugün batmasın.',
      adimlar: [{ id: 'maya', ad: 'Usta’nın mayasını bul' }, { id: 'ekmek', ad: 'Ekmeği bölme' }, { id: 'ucu', ad: 'Ucu’yu savun' }, { id: 'gamze', ad: 'Gamze’nin yanında ol' }], gerek: 3,
      odul: { guven: { gamze: +1 }, not: 'Gamze sana daha çok yakın · sezon ipucu: şikâyet Maslak’tan gelmiş. Kat on dört kimin?' } },
    { id: 'e3_yan', ad: 'Köşede bir çay', yan: true, alt: 'Doruk kuyruğu bırakıp sana geldi.',
      adimlar: [{ id: 'cay', ad: 'Doruk’a çay sözü ver' }],
      odul: { not: 'Bir çay sözü verdin. Doruk sözleri not alır.' } }],
  nodes: {
    g3soguk: { set: 'mahzen', mood: 'yangin', soguk: true, lines: [
      [N, 'Kızıl ağızlı bir taş fırın. Uzun bir kürek altı somunu birden içeri sürüyor. Bir kıvılcım uçuyor, tonozlu tavana kadar.'],
      [N, 'Yukarıda, kepengin ardında yetmiş kişi bir ağızdan bağırıyor. Ne bağırdıklarını biliyorsun. Senin cümlen.'],
      [N, 'Sokağın köşesinde beyaz bir araç bekliyor. Yanında belediye arması. Arkasındaki kafes boş. Henüz.'],
      [N, 'Saat dört buçuk. Alarm çalıyor.']],
      next: 'c0' },
    c0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 3 · Kuyruk', on: [], lines: [
      [N, 'Sabah dört buçuk. Merdiven boşluğu karanlık. Otomatik ışık seni beklemiyor, hep geç yanar.'],
      [N, 'Ayakkabılarını elinde taşıyorsun. Annenin notu hâlâ kapıda: “Sessiz kalk.” Sessiz kalkıyorsun. Kapı gıcırdıyor. Her zaman gıcırdar.'],
      [N, 'Paspastan bir gölge kalkıyor. Ucu. Gerinip arkandan geliyor. Kimse ona sormadı, kimse ona söylemedi. O biliyor.'],
      [N, 'İkinci katta Şükran Teyze’nin kapısının altından ışık sızıyor. Sabahın dört buçuğunda Şükran Teyze de uyanık. Şükran Teyze hep uyanık.']],
      next: 'c1' },

    c1: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Beşiktaş Çarşı. Gece hâlâ gece. Balıkçılar daha gelmemiş. Ama fırının sokağı dolu.'],
      [N, 'Yetmiş kişi. Belki seksen. Kamp sandalyeleri, battaniyeler, termoslar. Bir çadır. Çadırın üstünde karton: “UCUNU DA YİYECEĞİM.”'],
      [N, 'Bir genç kuyruğun başında telefonla canlı yayın yapıyor. “Arkadaşlar şu an saat dört kırk, fırın kapalı, biz buradayız, bu tarih.” İzleyici sayısı: iki bin.'],
      [N, 'Bir adam kuyruğa çay satıyor. Tepsi yok, termostan plastik bardağa. Bardağı on lira. Kuyruktakiler alıyor. Kimse neden on lira diye sormuyor.'],
      [N, 'Bir kadın üç yaşındaki kızını kucağında tutuyor, battaniyeye sarmış. Neden burada olduğunu soruyorsun içinden. Kız uyuyor. Kadın uyumuyor.'],
      [N, 'Sonra biri seni görüyor. Bir fısıltı yayılıyor kuyrukta, bir kibrit gibi. Biri ayağa kalkıyor. Sonra bir başkası.'],
      [N, 'Ve birden yetmiş kişi bir ağızdan: “U-CU-NU-DA-YE-DİM! U-CU-NU-DA-YE-DİM!”'],
      [N, 'Ucu kuyruğun önüne geçiyor. Kuyruk yarılıyor. Biri simidini uzatıyor, biri poğaçasını, biri peynirli börek. Ucu hepsini kibarca kokluyor, sadece simidi alıyor.'],
      [N, 'Fırının yan kapısı aralanıyor. Gamze’nin başı. Seni görüyor. Elini sallıyor, hızlı. “Gel! Çabuk! Yan kapıdan!”']],
      next: 'c2' },

    c2: { set: 'mahzen', mood: 'yangin', on: ['hamdi', 'gamze'], tepki: [{ satir: 1, secenekler: [{ t: 'Kolay gelsin usta.', y: 1, ifade: 'gulumse', cevap: 'Kolay değil. Ama gelsin.' }, { t: '(fırına bak)', y: 0 }, { t: 'Bu kuyruk benim suçum.', y: -1, cevap: 'Suç değil. Bela. Farkı var.' }] }], lines: [
      [N, 'Merdiven aşağı iniyor. Taş basamaklar, ortaları çukurlaşmış. Kırk beş yıllık ayak. Aşağıda sıcak bir hava yüzüne çarpıyor.'],
      ['hamdi', 'Geldin demek. Ekmeğin ucunu yiyen geldi. Ben de sabah dörtten beri ucunu yiyecek ekmek yapıyorum.'],
      [N, 'Bodrum. Tonozlu tavan, kireçli duvarlar. Ortada taş fırın. Ağzı kızıl, içi beyaz bir ateş. Duvarda kürekler. Uzun, tahta, uçları yanık.'],
      [N, 'Bir hamur makinesi dönüyor. Eski, yeşile boyanmış, bir köşesinde “Made in Italy 1981” yazıyor. Her dönüşte bir kere öksürüyor.']],
      next: 'g3ara' },

    // Mini oyun (ara): Hamdi Usta bir şey istiyor. Bodrumda maya ve elek bul.
    g3ara: { set: 'mahzen', mood: 'yangin', on: ['hamdi'], lines: [
      ['hamdi', 'Madem geldin, boş durma. Bana ekşi mayayı getir. Bir de eleği. İkisi de burada. Bulamazsan bulmamışsındır.']],
      ipucu: 'Kırk beş yıllık bir bodrumda her şeyin bir yeri var. En kıymetlisi en yükseğe konur.',
      oyun: { tur: 'ara', soru: 'Hamdi Usta ekşi mayayla eleği istiyor. Bodrumda bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'sol_raf', ad: 'Üst raf', t: 'Rafın en üstünde bir cam kavanoz. Kırk beş yıllık ekşi maya. Etiketinde silik bir el yazısı: “Dokunma. Saniye.”' },
          { yer: 'kemer_yani', ad: 'Duvardaki çivi', t: 'Kemerin yanındaki çivide bir elek. Kenarı tel tel tamir edilmiş. Kırk beş yıl elemiş, hâlâ eliyor.' },
          { yer: 'mum', ad: 'Mumun yanı', t: 'Mumun yanında solmuş bir fotoğraf: genç Hamdi Usta, yanında başörtülü bir kadın. Arkasında: “Saniye’yle, 1979.”' },
          { yer: 'sandik', ad: 'Sandık', bos: true, t: 'Sandıkta eski bir hamur makinesinin parçası. “Made in Italy 1981.” Sana bir şey demiyor. Hamdi Usta’ya da demez.' },
          { yer: 'sag_raf', ad: 'Sağ raf', bos: true, t: 'Uzun, ağır kürekler. Birine dokunuyorsun. Hamdi Usta arkandan: “O benim.” Hepsi onun.' },
          { yer: 'zemin', ad: 'Taş zemin', bos: true, t: 'Taşlar sıcak. Fırın tam üstünde. Kaşların yanacak gibi. Hamdi Usta gülüyor, ilk defa.' }],
        sonucMetni: { tamam: 'Hamdi Usta kavanozu iki eliyle alıyor. Etikete bakmıyor. Bakmasına gerek yok.', eksik: 'Hamdi Usta kendisi alıyor. “Bulamazsan bulmamışsındır” diyor. Kızmıyor. Not alıyor.' } },
      choices: [
        { t: 'Usta’nın mayasını ve eleğini buldun.', to: 'c2c', sonuc: 'tamam', adim: 'e3_firin.maya' },
        { t: 'Bodrumda kayboldun. Usta kendisi aldı.', to: 'c2c' }] },

    c2c: { set: 'mahzen', mood: 'yangin', on: ['hamdi', 'gamze'], lines: [
      ['hamdi', 'Ben günde altı yüz ekmek yaparım. Altı yüz. Kırk beş yıl. Mahalleye yeter. Dün öğleden sonra bin dört yüz sattık. Akşam üstü un bitti.'],
      ['gamze', 'Bugün üç bin istiyorlar. Telefonla bile sipariş veren var. Biri Ankara’dan aradı. Ankara’ya ekmek mi göndereyim?'],
      ['hamdi', 'Ekmek gönderilmez. Ekmek alınır. Gelen alır.'],
      [N, 'Hamdi Usta küreği fırının ağzına sürüyor. Altı somun birden. Kürek geri çekilirken bir kıvılcım uçuyor, yere düşmeden sönüyor.'],
      [N, 'Gamze’nin kolunda un, saçında un, kaşında yine un. Bugün sol değil, sağ kaşında. Yer değiştirmiş.'],
      ['gamze', 'Birinin hamurun başına, birinin tezgâha geçmesi lazım. Ben ikisini birden yapamıyorum. Babam da ikisini birden yapmamı istiyor.'],
      ['hamdi', 'İstemiyorum. Bekliyorum. Farkı var.']],
      ipucu: 'Bir fırın, iki iş. Hangisine girdiğin, sabahın sonunda kimin yanında duracağını belirler.',
      choices: [
        { t: 'Kolları sıva. “Usta, hamuru göster.”', to: 'c2b', set: 'rol_hamur', guven: { hamdi: +1 } },
        { t: '“Ben tezgâha geçeyim. Kuyruğu ben tanıyorum, beni tanıyorlar.”', to: 'c2b', set: 'rol_tezgah', guven: { gamze: +1 } }] },

    c2b: { set: 'mahzen', mood: 'yangin', on: ['hamdi', 'gamze'], lines: [
      [N, 'Hamdi Usta sana bir önlük atıyor. Önlük bir zamanlar beyazmış. Şimdi kırk beş yıllık bir haritası var: yanıklar, unlar, bir de kahve lekesi, Kıbrıs’a benziyor.', 'rol_hamur'],
      [N, 'Hamuru tartıyorsun. Beş yüz gram. Kesiyorsun. Yuvarlıyorsun. Hamdi Usta seyrediyor. Hiçbir şey demiyor. Sonra bir şey diyor: “Bastırma. Okşa.”', 'rol_hamur'],
      [N, 'Okşuyorsun. Hamur avucunda dönüyor, bir kedi gibi. Hamdi Usta başını sallıyor. Bir kere. Kırk beş yıllık bir onay, tek hareket.', 'rol_hamur'],
      ['hamdi', 'Muhasebeci misin? Belli. Rakamla yaşayan insan hamura hesap sorar. Hamur hesap vermez. Hamur zaman ister.', 'rol_hamur'],
      [N, 'Gamze sana bir bone uzatıyor, mavi, plastik. “Saçın görünmesin” diyor. “Ördekler görünsün ama. Ördekler satıyor.” Pijama üstünü giymeni istiyor. Getirmişsin, nedense.', 'rol_tezgah'],
      [N, 'Gamze tezgâhın arkasında sana yer açıyor. Hesap makinesi, kasa, bir defter. Defterin kenarında yine kira. Yine iki kırmızı soru işareti. Bugün üç tane.', 'rol_tezgah'],
      ['gamze', 'Kasayı ben tutarım, sen yüzünle dur. İnsanlar seni görünce sabırlı oluyor. Garip ama öyle.', 'rol_tezgah'],
      [N, 'Saat beşe beş var. Hamdi Usta ilk tepsiyi rafa diziyor. Kırk somun. Buğu tavana çıkıyor. Yukarıda kepengin arkasında yetmiş kişi.'],
      ['hamdi', 'Açın kızım. Allah bereket versin. Bereket vermezse de rezil etmesin.']],
      next: 'c3' },

    c3: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Sabah beş. Kepenk kalkıyor. Bir alkış. Bir kahkaha. Bir de yetmiş tane telefon ışığı.'],
      [N, 'İlk müşteri çadırdaki genç. Uykusuz, mutlu. “Bir ekmek” diyor. “Ama sadece ucunu.” Gamze ona bakıyor. Sen ona bakıyorsun.'],
      [N, '“Ucunu kopartıp verseniz” diyor genç. “Ben ucunu yiyeceğim. Kalanı lazım değil. Videoyu çekeceğim.”'],
      [N, 'İkinci müşteri: “İki uç.” Üçüncü: “Bir ekmek ama torbası yeşil olsun, eski torba, videodaki.” Dördüncü: “İmzalı torba var mı?”'],
      [N, 'Hamdi Usta merdivenin başında. Önlüğü unlu. Sesini duyuyorsun, alçak, tehlikeli: “Ekmek bölünmez.”'],
      ['hamdi', 'Ekmek bölünmez. Bölünürse sofrada bölünür. Fırında bölünmez. Kırk beş yıldır bir ekmeği ikiye bölüp satmadım.'],
      ['gamze', 'Baba, kira üç kat oldu. Ev sahibi dün akşam aradı. “Fırın meşhur olmuş, kira da meşhur olsun” dedi.'],
      [N, 'Kuyruk bekliyor. Telefonlar kayıtta. Gamze sana bakıyor. Hamdi Usta sana bakıyor. Bir de kuyruğun başındaki genç. Ne yapacaksınız?']],
      ipucu: 'Bir kuyruk, bir ilke, bir kira. Ne sattığınız, bu fırının adının bir gün neye dönüşeceğini belirler.',
      choices: [
        { t: '“Uçları ayrı satalım. Kalanını ekmek kadayıfı yaparız, hiçbir şey çöpe gitmez.”', to: 'c3b', set: 'uc_fikir', guven: { gamze: +1, hamdi: -1 } },
        { t: '“Torbaları imzalarım. Ekmek bütün kalır, torba benden.”', to: 'c3b', set: 'imza_torba', adim: 'e3_firin.ekmek' },
        { t: '“Herkes bir ekmek. Bütün. Kişi başı bir. Usta haklı.”', to: 'c3b', set: 'kural_bir', guven: { hamdi: +1 }, adim: 'e3_firin.ekmek' }] },

    c3b: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gamze bıçağı alıyor. Ekmeğin ucunu kesiyor, kâğıda sarıyor, bir kurdeleyle bağlıyor. “Uç: on beş lira” yazıyor bir kartona. Kuyruk çığlık atıyor.', 'uc_fikir'],
      [N, 'Kalan ekmekler bir kasada birikiyor. Hamdi Usta onlara bakıyor, uçları kopuk, ağzı açık, yüz tane. Bir şey demiyor. Kasayı alıp aşağı iniyor. Aşağıdan bir şeker kokusu yükselmeye başlıyor.', 'uc_fikir'],
      [N, 'Bir saat sonra Hamdi Usta bir tepsiyle çıkıyor. Ekmek kadayıfı. Şerbetli, kaymaksız. Tepsiyi tezgâha bırakıyor. “Bunu da satın” diyor. “Ama bunu ben icat etmedim. Annem etti.”', 'uc_fikir'],
      [N, 'Bir kalem alıyorsun. Torbaların üstüne yazıyorsun. Adını. Sonra bir ördek çiziyorsun. Sonra bir ördek daha. Kuyruk ördekleri istiyor.', 'imza_torba'],
      [N, 'Yüzüncü torbada bilek ağrıyor. İki yüzüncüde ördekler tavuğa benziyor. Kimse şikâyet etmiyor. Bir kadın tavuğu çerçeveleteceğini söylüyor.', 'imza_torba'],
      [N, 'Hamdi Usta bir torbayı alıp inceliyor. Yeşil harflerin altında senin adın. “Kırk beş yıl sonra bir isim daha” diyor. Ne demek istediğini anlamıyorsun. O da açıklamıyor.', 'imza_torba'],
      [N, 'Kartona yazıyorsun: “Kişi başı bir ekmek. Bütün. Ekmek bölünmez. Hamdi Usta.” Kuyruk homurdanıyor. Sonra sakinleşiyor. Biri “Doğru” diyor. Biri “Saygı” diyor.', 'kural_bir'],
      [N, 'Çadırdaki genç ekmeğini alıyor, bütün. Dışarıda, kameranın önünde ucunu koparıp yiyor. Kendisi. “Asıl tören bu” diyor. Yetmiş kişi aynısını yapıyor, birer birer.', 'kural_bir'],
      [N, 'Hamdi Usta merdivenin başında. Bir kere gülümsüyor. Görüyorsun. Gamze görmüyor. Söylesen inanmaz.', 'kural_bir'],
      [N, 'Saat yedi. İkinci tepsi bitti. Üçüncü fırında. Kuyruk sokağın başına kadar uzamış, bir de köşeyi dönmüş.']],
      next: 'c3c' },

    c3c: { set: 'sokak', mood: 'safak', on: ['doruk'], tepki: [{ satir: 0, secenekler: [{ t: 'Sen de mi geldin?', y: 1, ifade: 'gulumse', cevap: 'Hikâye neredeyse ben oradayım.' }, { t: '(ekmek uzat)', y: 0 }, { t: 'Kamera kapalı kalsın.', y: -1, cevap: 'Kapalı. Pamuk sadece dinliyor.' }] }], lines: [
      ['doruk', 'Kuyruğu duydum, koştum. Kanalın yorumlarında biri yazmış: “Fırın ölüyor, Doruk nerede?” Doruk burada.'],
      [N, 'Doruk kuyruğun boyunca yürüyor. Pamuk önde. Herkese aynı soruyu soruyor: “Neden buradasınız?”'],
      [N, 'Takım elbiseli bir adam: “Ben de bugün işe gitmedim. Migren.” Göz kırpıyor. Arkasındaki: “Ben de.” Onun arkasındaki: “Ben de.” Kuyrukta on iki migren var.'],
      [N, 'Kucağında kızıyla bekleyen kadın: “Kızım videoyu görünce güldü. Üç aydır gülmüyordu. Hastanedeydik. Ona bu ekmekten alacağım, söz verdim.”'],
      [N, 'Doruk mikrofonu indiriyor. Bir an kadına bakıyor. Sonra kuyruğun başına, tezgâha koşuyor. Gamze’ye bir şey söylüyor. Gamze bir somunu kâğıda sarıp kadına götürüyor. Sırasız. Kimse itiraz etmiyor.'],
      [N, 'Doruk yanına geliyor. Nefes nefese. “Bunu çekmedim” diyor. “Bunu çekmeyeceğim. Bazı şeyler kanala girmez.”'],
      [N, 'Ve kuyruğun sonunda, köşede, beyaz bir araç duruyor. Yan tarafında belediye arması. Altında: “Sokak Hayvanları Birimi.”']],
      next: 'c4' },

    c4: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'İki görevli iniyor. Turuncu yelek, eldiven, ellerinde bir kafes ve bir halka. Biri bir kâğıda bakıyor, öbürü etrafa.'],
      [N, '“Şikâyet var” diyor kâğıttaki. “Fırının önünde kalabalık yapan sarı bir köpek. Bir kişiyi ısırmış.”'],
      [N, 'Ucu fırının önünde, kuyruğun ortasında, bir çocuğun elinden simit yiyor. Çocuk gülüyor. Kimse ısırılmamış. Ucu dün bile kimseyi ısırmamış, bir ekmeği almış, o kadar.'],
      ['gamze', 'Isırmış mı? Kimi? Bu köpek dört yıldır bu kapıda yatıyor. Babam ona her sabah bir sıcak verir, kenardan. Isırsaydı babamı ısırırdı.'],
      [N, 'Görevli kâğıda bakıyor. “Şikâyetçi adını vermemiş. Telefonla gelmiş. Numara Sarıyer santralinden… yok, Maslak. Ayazağa.”'],
      [N, '“Kurallar böyle” diyor öbürü. “Şikâyet varsa alırız, gözlem yaparız, bir hafta barınakta kalır. Sonra yerine bırakırız. Ya da sahiplenen olursa veririz.”']],
      next: 'g3kanit' },

    // Mini oyun (kanıt): görevlilere Ucu'nun kimseyi ısırmadığını göster. (Kafese girip girmeyeceğine sonra sen karar verirsin.)
    g3kanit: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Görevlilerden biri kâğıdı katlıyor. “Bir kanıtınız varsa” diyor, yorgun. “Sabahın beşi. Ben de bir şey görmek isterim.”']],
      ipucu: 'Görevli bir köpeğin iyi olduğunu kendi gözüyle görmek ister. Ona göster.',
      oyun: { tur: 'kanit', soru: 'Görevliye Ucu’nun kimseyi ısırmadığını göster.',
        esyalar: [
          { id: 'cocuk', ad: 'Simit yiyen çocuk', t: 'Kuyruğun ortasında, bir çocuğun elinden simit yiyor. Çocuk gülüyor.', sonuc: 'dogru', tepki: 'Görevli çocuğa bakıyor. Çocuk simidin ikinci yarısını Ucu’ya veriyor. Ucu kibarca alıyor. Görevli kâğıdına yazıyor: “Isırma gözlenmedi.”' },
          { id: 'video', ad: 'İskele videosu', t: 'Dört milyon izlenme. Köpek ekmeği alıyor. Kimseyi ısırmıyor.', sonuc: 'dogru', tepki: 'Görevli videoyu izliyor, sonra bir daha. Gülmemeye çalışıyor, başaramıyor. Arkadaşına dönüyor: “Bu köpek mi ısırmış?”' },
          { id: 'kupe', ad: 'Sarı küpe: 3417', t: 'Belediyenin küpesi. Aşıları yapılmış demek.', sonuc: 'yanlis', tepki: 'Görevli: “Küpe zaten bizim. Bizim küpe bizim kâğıdı yenemez.”' },
          { id: 'kagit', ad: 'Boynundaki kâğıt', t: 'Kurşun kalemle: “Adı Ucu.” Şükran Teyze’nin yazısı.', sonuc: 'komik', tepki: 'Görevli kâğıdı okuyor. “Ucu” diyor. “Şu ucunu da yedim’deki mi?” Kuyruk bir ağızdan: “EVEEET!”' }],
        sonucMetni: { dogru: 'Görevli kâğıdına bir satır ekliyor. Kural yine kural. Ama kâğıtta artık bir yalan eksik.', yanlis: 'Görevli omuz silkiyor. “Kural böyle.” Ucu kafese bakmaya devam ediyor.', komik: 'Kuyruk gülüyor, görevli gülüyor, Ucu kuyruğunu sallıyor. Kafes hâlâ orada ama kimse ona bakmıyor.' } },
      choices: [
        { t: 'Görevliye Ucu’nun kimseyi ısırmadığını gösterdin.', to: 'c4c', sonuc: 'dogru', adim: 'e3_firin.ucu' },
        { t: 'Kuyruğu güldürdün. Kafes hâlâ orada.', to: 'c4c', sonuc: 'komik' },
        { t: 'Gösterdiğin şey işe yaramadı.', to: 'c4c' }] },

    c4c: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Ucu başını kaldırıyor. Kafese bakıyor. Sana bakıyor. Kulağındaki sarı küpe sallanıyor. Üç bin dört yüz on yedi. Ne yapacaksın?']],
      ipucu: 'Bir kafes, bir isimsiz şikâyet, bir sarı küpe. Ne yaptığın, bu köpeğin bir hafta sonra kimin elinde olacağını belirler.',
      sure: 10,
      choices: [
        { t: 'Ucu’yu yan kapıdan fırının bodrumuna sok. “Burada köpek yok.”', to: 'c4b', set: 'ucu_sakla', guven: { hamdi: +1 } },
        { t: 'Bırak götürsünler. Kurallar kurallar. Barınağın adresini al.', to: 'c4b', set: 'ucu_git', varsayilan: true },
        { t: '“O benim köpeğim. Bende yatıyor. Sahibiyim.”', to: 'c4b', set: 'ucu_sahip', guven: { anne: -1 } }] },

    c4b: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Ucu’nun boynundaki kâğıda tutup yan kapıya çekiyorsun. Ucu itiraz etmiyor. Merdivenden aşağı, fırının sıcağına iniyor, un çuvallarının arasına kıvrılıyor.', 'ucu_sakla'],
      [N, 'Görevliler kuyruğa bakıyor. Kuyruk görevlilere bakıyor. Yetmiş kişi birden: “Ne köpeği?” Görevli kâğıdı katlıyor. “Yarın yine geliriz” diyor. Pek inanmadan.', 'ucu_sakla'],
      [N, 'Görevli halkayı nazikçe geçiriyor. Ucu direnmiyor. Kafese giriyor, oturuyor, sana bakıyor. Kuyruk yuhalıyor. Biri “Ucu’ya özgürlük!” diye bağırıyor.', 'ucu_git'],
      [N, 'Görevli sana bir kâğıt uzatıyor. “Sarıyer Geçici Bakımevi. Bir hafta. Sahiplenmek isterseniz başvuru yapılır.” Kâğıdın köşesinde küçük bir yazı: “Başvuru: bir.” Biri senden önce başvurmuş.', 'ucu_git'],
      [N, '“Sahibiyim” diyorsun. Görevli kaşını kaldırıyor. “Çipi var mı? Kaydı? Belediye küpesi var, demek sahipsiz kaydında.” Cebinden bir form çıkarıyor. “O zaman sahiplenme başvurusu yaparsınız. Ev adresi, ev sahibinin izni.”', 'ucu_sahip'],
      [N, 'Formu dolduruyorsun. Ev adresi: annenin evi. Ev sahibi: annen. İzni: henüz yok. Görevli Ucu’yu bırakıyor. “Bir hafta içinde onaylatın. Yoksa alırız.”', 'ucu_sahip'],
      [N, 'Formun üstünde bir not, görevlinin kurşun kalemi: “Aynı köpeğe ikinci başvuru.” İlki kimin? Görevli omuz silkiyor. “Bir şirket. Maslak’tan.”', 'ucu_sahip'],
      [N, 'Araç gidiyor. Kuyruk sakinleşiyor. Gamze kolunu bir an koluna değdiriyor. Sonra çekiyor. Tezgâh bekliyor.'],
      [N, 'Maslak. Ayazağa. Bu kelimeyi bir yerde gördün. Siyah bir kartvizitin arkasında. Kat on dört.']],
      next: 'g3doruk' },

    // Köşede Doruk: uzun, karşılıklı konuşma.
    g3doruk: { set: 'sokak', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Araç köşeyi dönüp kayboluyor. Doruk yanına geliyor, Pamuk koltuğunun altında, kapalı. Bugün mikrofon dinleniyor.'],
      ['doruk', 'Bunu çekmedim. Görevlileri. Ucu’yu. Çekebilirdim. Yorumlar “Doruk nerede” diye yanıyor. Doruk burada. Ama çekmiyor.'],
      ['doruk', 'Babam vapurda çaycıydı, otuz yıl. Bir gün dedi ki, oğlum, herkes denize bakar, sen insanlara bak. Ben de mikrofon aldım.'],
      [N, 'Doruk Pamuk’u okşuyor. Mikrofon bir kedi yavrusu gibi duruyor koltuğunun altında. Tüyleri sabah nemiyle kabarmış.'],
      ['doruk', 'Ama bu dik video beni yiyor. Benim videom değil. Benim kadrajım değil. Biri bizim sabahımızı çalmış ve kimse sormuyor kim.'],
      ['doruk', 'Bir de... şey. Yüzünde un var. Burnunda. Söyleyeyim dedim. Gamze söylemez, onun kaşında da var.'],
      [N, 'Burnunu siliyorsun. Un burnundan yanağına geçiyor. Doruk gülüyor. Sabahın beşinde, kuyruğun dibinde, ilk defa rahat gülüyor.'],
      ['doruk', 'Neyse. Ben kuyruğa döneyim. Annemler kuyruktaymış bu arada. Annem değil yani. Bütün anneler.']],
      tepki: [
        { satir: 2, secenekler: [{ t: 'Baban haklıymış.', y: 1, ifade: 'gulumse', cevap: 'Haklıydı. Haklı olduğunu hiç bilmedi. Çay koymaktan vakti olmadı.' }, { t: '(sessizce dinle)', y: 0 }, { t: 'Denize de bak ama.', y: 0, ifade: 'saskin', cevap: 'Bakıyorum. Deniz de bana bakıyor. Ama mikrofon tutmuyor.' }] },
        { satir: 5, secenekler: [{ t: 'Neden söylemez?', y: 1, ifade: 'utangac', cevap: 'Çünkü un ona yakışıyor. Bunu da söylemem.' }, { t: '(burnunu sil)', y: 0 }, { t: 'Söylemeseydin.', y: -1, ifade: 'kizgin', cevap: 'Söyleyecektim. Kurgusuz yayın.' }] }],
      ipucu: 'Doruk sana bir şey sormadı. Ama bir şey bekliyor. Belki bir soru, belki bir çay.',
      choices: [
        { t: '“Dik videoyu sen çekmedin. Biliyorum.”', to: 'g3doruk2', set: 'g3_doruk_video', guven: { doruk: +1 } },
        { t: '“Pamuk’u bir kere de ben tutayım.”', to: 'g3doruk2', set: 'g3_doruk_pamuk' },
        { t: '“Kuyruk dağılınca bir çay? Vapurda değil. Kara üstünde.”', to: 'g3doruk2', set: 'g3_doruk_cay', adim: 'e3_yan.cay' }] },

    g3doruk2: { set: 'sokak', mood: 'safak', on: ['doruk'], lines: [
      ['doruk', 'Biliyor musun? Bunu bana kimse demedi. Herkes “sen mi yükledin” diyor. Sen ilk “sen yüklemedin” diyensin.', 'g3_doruk_video'],
      [N, 'Doruk bir şey daha diyecek gibi oluyor, demiyor. Pamuk’u öbür koltuğunun altına geçiriyor. Elleri bir şey yapmak istiyor.', 'g3_doruk_video'],
      ['doruk', 'Pamuk’u kimseye vermem. Berk’e bile vermem. Al. Ama tüylerini okşa, sıkma. Mikrofon da hamur gibidir. Hamdi Usta’dan öğrendim, beş dakika önce.', 'g3_doruk_pamuk'],
      [N, 'Pamuk elinde. Hafif, sıcak, tüylü. Ağzına götürüp “Hayatta en büyük pişmanlığınız?” diye soruyorsun. Doruk “sus, uğursuzluk” diyor ama gülüyor.', 'g3_doruk_pamuk'],
      ['doruk', 'Kara üstünde. Tamam. Vapurda kimse kimseyi tanımaz demiştim, yalan çıktı. Karada belki tutar.', 'g3_doruk_cay'],
      [N, 'Doruk telefonuna bir şey yazıyor. Görmek istemiyorsun ama görüyorsun: “Çay. Kara. Ekmek.”', 'g3_doruk_cay'],
      [N, 'Kuyruktan biri Doruk’a sesleniyor. Doruk koşarken bir kere dönüyor, el sallıyor. Pamuk havada bir an daha görünüyor.']],
      next: 'c5' },

    c5: { set: 'kafe', on: ['gamze', 'hamdi'], lines: [
      [N, 'Sabah dokuz. Un bitti. Kepenk yarıya iniyor. Kartona yazıyorsunuz: “Bugünlük bu kadar. Yarın beşte.” Kuyruk dağılıyor, homurdanarak, ama dağılıyor.'],
      [N, 'Un çuvallarının üstüne oturuyorsun. Gamze yanına. İkiniz de beyazsınız. Bir fırın iki hayaleti.'],
      ['gamze', 'Ben mimardım biliyor musun? Altı yıl. Levent’te bir büroda. Bir AVM’nin otoparkını çizdim. Dört kat. Hâlâ rüyamda dönüyorum o rampalarda.'],
      ['gamze', 'Annem öldü, iki yıl önce. Babam tek başına kaldı. Bir sabah aradı, “Gamze, hamur oturmadı” dedi. Kırk beş yılda ilk defa. Ertesi gün istifa ettim.'],
      [N, 'Gamze cebinden katlanmış bir kâğıt çıkarıyor. Bir e-posta çıktısı. Antetli. “Altın Başak Unlu Mamuller.” İstanbul’da yüz kırk şube.'],
      ['gamze', 'Dün akşam geldi. “Hamdi Fırını” adını ve tarifini istiyorlar. Dört milyon. Babam yırttı. Ben çıktısını aldım. Bir kopyası hep bende durur.'],
      ['gamze', 'Dört milyon. Kira üç kat. Hamur makinesi kırk yaşında. Babam altmış yedi. Ben ne yapacağım?'],
      [N, 'Merdivenin dibinden Hamdi Usta’nın sesi, fırına konuşuyor: “Sen de mi yoruldun? Sen de mi?” Fırın cevap vermiyor. Taşlar çıtırdıyor.'],
      [N, 'Gamze’ye dönüyorsun. Sağ kaşında un. Bugün hiç silinmedi. Ne yapacaksın?']],
      ipucu: 'Bir kaşta un, bir elde dört milyonluk bir kâğıt. Ne yaptığın, bu kızın sana bir daha ne zaman bir şey anlatacağını belirler.',
      choices: [
        { t: 'Elini uzat. Kaşındaki unu yavaşça sil. Hiçbir şey söyleme.', to: 'c5b', set: 'gamze_un', guven: { gamze: +1 }, adim: 'e3_firin.gamze' },
        { t: '“Kaşında un var. Üç gündür. Artık marka oldu, silme.”', to: 'c5b', set: 'gamze_saka', adim: 'e3_firin.gamze' }] },

    c5b: { set: 'kafe', on: ['gamze', 'hamdi'], lines: [
      [N, 'Parmağın kaşına değiyor. Un kalkıyor. Gamze kıpırdamıyor. Bir saniye. İki. Sonra gözlerini kırpıyor, yüzünü çeviriyor. “Ellerin de unlu” diyor. “Daha çok sürdün.”', 'gamze_un'],
      [N, 'Gamze gülüyor. İlk defa. Gerçekten. Başını çuvala dayıyor, gülüyor. “Marka” diyor. “Kaştaki un. Patentini alayım.” Gülüşü bir yerde takılıyor. Kâğıda bakıyor.', 'gamze_saka'],
      [N, 'Hamdi Usta merdivenden çıkıyor. Elinde iki ekmek. Sıcak. Kendisi için ayırdıklarından. Birini sana, birini Gamze’ye.'],
      ['hamdi', 'Yiyin. Ucundan başlayın. Gerisini düşünmeyin bugün. Kırk beş yıl düşündüm, bir şey olmadı. Bir gün düşünmeseniz bir şey olmaz.'],
      [N, 'Bodrumdan bir havlama. Sonra bir tane daha. Ucu, un çuvallarının arasından. Hamdi Usta merdivene doğru bağırıyor: “Sen de ye! Sen de!”', 'ucu_sakla'],
      [N, 'Telefonun titriyor. Saat dokuz otuz. Müjgan Hanım: “Sekiz buçuk geçeli bir saat oldu. Muhasebe katı sizi bekliyor. Bu kez gerçekten.”']],
      next: 'c6' },

    c6: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'On bir. Merter. Muhasebe katı. Ellerinde hâlâ un var. Klavyeye her bastığında tuşlar beyazlıyor.'],
      [N, 'Pazarlamadan üç kişi masanın etrafında. Ellerinde kumaş örnekleri. Altı tane lacivert, sarı ördekli pijama. Ördeklerin altı farklı büyüklükte.', 'reklam_evet'],
      [N, '“Hangisi orijinal ördek?” diye soruyorlar. Biri cetvelle ölçüyor. Biri videoyu yakınlaştırmış. Necdet Bey “ördek ölçüsü hassas bir konu” demiş.', 'reklam_evet'],
      [N, 'Masanın üstünde bir zarf. İçinde bir tutanak. “Personelin ... tarihinde mazeretsiz işe gelmemesi.” Boşluğa elle yazılmış: “pazartesi.” Altında boş bir imza yeri.', 'reklam_hayir'],
      [N, 'Müjgan Hanım masanın yanında duruyor. Kahve kupası. Bakiye. Gözü ellerinde.'],
      ['mujgan', 'Un mu bu?'],
      [N, 'Başını sallıyorsun. Müjgan Hanım bir saniye düşünüyor. Sonra çantasından ıslak mendil çıkarıp masaya bırakıyor. Hiçbir şey söylemeden.'],
      ['mujgan', 'Dört yüz on iki faturanın üç yüz on biri hâlâ bekliyor. Bugün yüz tanesi. Sonra sabah beşte nereye gidiyorsanız oraya gidin.'],
      [N, 'Gidiyor. Kapısı yine açık. Telefonu masasında, ekranı aşağıda. Bir kere titriyor. Müjgan Hanım çevirip bakıyor. Ağzının kenarı kıpırdıyor. Sonra kıpırdamıyor.']],
      next: 'c6b' },

    c6b: { set: 'ofis', mood: 'gece', on: ['mujgan'], lines: [
      [N, 'Akşam yedi. Yüz faturanın doksan yedisi bitti. Üçü inatçı. Kat boşalmış, sadece Müjgan Hanım’ın ışığı yanıyor.'],
      [N, 'Müjgan Hanım odasından çıkıyor. Elinde bir dosya. Üstünde: “Reklam çekimi · Sarıyer · Bütçe.”'],
      ['mujgan', 'Yarın sabah altıda Sarıyer’desiniz. Çekim. Necdet Bey bütçeyi muhasebeye bağladı. Yani bana. Yani size.'],
      ['mujgan', 'Siz oynuyorsunuz. Ben harcamaları imzalıyorum. Bir martı kiralanırsa bile fişi olacak.', 'reklam_evet'],
      ['mujgan', 'Siz oynamıyorsunuz, biliyorum. Necdet Bey bir benzerini buldu. Bir oyuncu. Ördekli. Siz de benimle geliyorsunuz. Harcamaları kontrol edeceğiz. Kendinizi izleyeceksiniz.', 'reklam_hayir'],
      [N, 'Müjgan Hanım dosyayı masana bırakıyor. Kapıda duruyor. “Bir de” diyor. “Ellerinizdeki un. Güzel kokuyor.” Gidiyor. Bunu neden söylediğini düşünüyorsun, bütün yol.']],
      next: 'c7' },

    c7: { set: 'ev', mood: 'gece', on: ['anne'], tepki: [{ satir: 1, secenekler: [{ t: 'Ne aldın anne?', y: 0, cevap: 'Göreceksin. Gurur duyacaksın.' }, { t: 'Sen ne tatlısın.', y: 1, ifade: 'gulumse', cevap: 'Tatlı değilim. Destekçiyim.' }, { t: 'Yine mi alışveriş?', y: -1, cevap: 'Bu alışveriş değil, yatırım.' }] }], lines: [
      [N, 'Akşam dokuz. Ev. Annen salonda, gözlüğü burnunda, telefonu elinde. Seni görünce gülümsüyor. Çok gülümsüyor. Tehlikeli bir gülümseme.'],
      ['anne', 'Sana bir sürprizim var. Destek oldum. Bir anne olarak. Bir öğretmen olarak. Bir takipçi olarak.'],
      [N, 'Telefonunu çeviriyor. Bir sipariş ekranı. “@ucunudayedim.resmi · Resmi Tişört · Lacivert · Sarı Ördek Baskılı · 349 TL · Kargo Bedava.” Ödendi.'],
      ['anne', 'Senin hesabın. Resmi hesabın. Yüz yirmi bin takipçi! Ben de takip ettim. Bir de beğendim. Hepsini beğendim.'],
      [N, '“Anne” diyorsun. “O benim hesabım değil.” Annenin yüzü önce anlamıyor. Sonra anlıyor. Sonra kızarıyor.'],
      ['anne', 'Değil mi? Nasıl değil? Senin fotoğrafın var. Ördeklerin var. Ekmeğin var. Köpeğin bile var.'],
      [N, 'Hesaba giriyorsun. Yüz yirmi bin takipçi. Tişört. Kupa. Bez çanta. Bir de en üstte sabitlenmiş bir gönderi: “Ucunu da Yedim Viral Olma Akademisi. Üç haftada fenomen ol. 2.999 TL. Son on kontenjan.”'],
      [N, 'Yorumlarda insanlar teşekkür ediyor. “Sizi örnek alıyorum.” “Kursa kaydoldum, heyecanlıyım.” Bir öğrenci: “Harçlığımla aldım, umarım değer.”'],
      ['anne', 'Üç yüz kırk dokuz lira. Üç yüz kırk dokuz liram gitti. Ama asıl o çocuk. Harçlığıyla almış. Harçlığıyla!'],
      [N, 'Annen telefonu sana uzatıyor. Ellerin hâlâ unlu. Ekranda bir sahte sen, gülümsüyor. Ne yapacaksın?']],
      ipucu: 'Senin yüzünle başkası para topluyor. Ne yaptığın, bu hesabın arkasındakilerin seni nasıl göreceğini belirler: bir engel mi, bir fırsat mı.',
      choices: [
        { t: 'Hesabı şikâyet et. Annene de, Doruk’a da, herkese şikâyet ettir.', to: 'c7b', set: 'sahte_bildir', guven: { anne: +1 } },
        { t: 'Kendi telefonunu aç. İlk videonu çek: “O hesap benim değil.”', to: 'c7b', set: 'sahte_video', guven: { doruk: +1 } },
        { t: 'Hesaba mesaj at: “Kimsiniz siz?”', to: 'c7b', set: 'sahte_yaz' }] },

    c7b: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Şikâyet et. Sahte hesap. Kimliğe bürünme. Gönder. Annen de gönderiyor. Teyzen de. Teyzenin bütün altın günü. Kırk iki şikâyet.', 'sahte_bildir'],
      [N, 'Yarım saat sonra bir bildirim: “İncelemelerimiz sonucunda bu hesabın topluluk kurallarını ihlal etmediğini tespit ettik.” Annen telefona bakıyor. “Kurallar mı?” diyor. “Hangi kurallar? Ben de bir kuralım!”', 'sahte_bildir'],
      [N, 'Telefonu yüzüne tutuyorsun. Ellerin titriyor, ses kayıtta. “Merhaba. Ben. Videodaki. O resmi hesap benim değil. Ben hiçbir şey satmıyorum. Ben sadece…” Duruyorsun. “Ekmek almaya çıkmıştım.”', 'sahte_video'],
      [N, 'Yüklüyorsun. Bir saatte iki yüz bin izlenme. Yorumlar: “Asıl o!” “Peki tişört nerede satılıyor o zaman?” “Kanıtla.” Kanıtla. Kendin olduğunu kanıtla.', 'sahte_video'],
      [N, 'Hesaba yazıyorsun: “Kimsiniz siz?” Bir dakika. İki. Cevap: “Biz resmi hesabız. Siz kimsiniz?”', 'sahte_yaz'],
      [N, 'Yazıyorsun: “Videodaki benim.” Cevap hemen: “Herkes öyle diyor. Kanıtınız var mı? Ama tişört almak isterseniz size yüzde yirmi indirim.”', 'sahte_yaz'],
      [N, 'Annen gözlüğünü çıkarıyor. Bir süre siyah ekrana bakıyor. Sonra bir şey söylüyor, yavaşça, bir öğretmen gibi.'],
      ['anne', 'Biri senin cümleni çalmış. Cümle çalmak en kötü hırsızlıktır. Ben otuz yıl kopya yakaladım. Bu da kopya. Ama büyük kopya.']],
      next: 'c8' },

    c8: { set: 'ev', mood: 'gece', on: ['anne'], son: true, lines: [
      [N, 'Gece on bir buçuk. Sahte hesap yeni bir şey paylaşıyor. Bir video.'],
      [N, 'İskele. Sabah. Ördekler. Ama bu açı farklı. Soldan. Dik. Doruk’un sırtı kadrajda.'],
      [N, 'Video uzun. Yayınlanmış her şeyden uzun. Köpek ekmeği alıyor, bitmiyor. Sen köpeğe bakıyorsun, bitmiyor. Dört saniye daha var. Kimsenin görmediği dört saniye.'],
      [N, 'O dört saniyede kameraya dönüyorsun ve sesini duyuyorsun. Kendi sesini. Hiç hatırlamadığın bir cümle: “Bunu kimse görmesin.” Sonra kayıt kesiliyor.'],
      [N, 'Altında yazı: “Yayınlanmamış sahneler. Devamı akademide.”'],
      [N, 'Annen arkandan bakıyor. Bir süre. “Kim çekti bunu?” diyor. Cevabı bilmiyorsun. Ama o sabah iskelede, solda, dik bir telefonla duran birini hatırlıyorsun. Hayal meyal.']],
      gelecek: 'Sarıyer’de gün doğumu, kumun üstünde bir yatak, ördekli bir pijama; bir de çekim arasında yere düşen bir telefon.' }
  }
};
