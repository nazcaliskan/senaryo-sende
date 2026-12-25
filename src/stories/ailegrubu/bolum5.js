import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 5: "İskelede Gece Yarısı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Pazartesi gecesi iskelede Ege; cumartesi Necla Abla'nın gazinosunda telefonsuz bekârlığa veda; gece biri yedi yıllık mektubu ağzından kaçırır.
// Mekânlar: sokak (gece), iskele (gece), gazino (disko), sokak (şafak, fırın), ev.
// KARAKTERLER: ege, sevim, onur, selin, anne, alaz, anneanne, baba, kemal.
// Okunan önceki bayraklar: d4_ege_kal / d4_ege_neden / d4_ege_onur, k3_mesaj_ustlen, k3_selin_kac, k2_gece_alaz, oy_kemal, k4_kemal_soyle, sarki_ege / sarki_alaz / sarki_aile, k1_foto_alaz.
// Büyük kararlar: k5_iskele_git / k5_iskele_sevim (e0), k5_mektup_sor / k5_mektup_bekle (e6).
// Sonraki bölümlerin okuduğu küçük bayraklar: ege_anneanne (Ege anneannede kaldı), e5_dans_ege / e5_dans_alaz.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 'a5_veda', ad: 'Telefonsuz gece', alt: 'Selin’in bekârlığa vedası senin elinde. Kural tek: kimse telefona dokunmayacak.',
      adimlar: [{ id: 'sepet', ad: 'Bütün telefonları sepete topla' }, { id: 'dogruluk', ad: 'Doğruluk sorusundan sağ çık' }, { id: 'sabah', ad: 'Sabah annenin haberini karşıla' }], gerek: 2,
      odul: { guven: { selin: +1 }, not: 'Selin sana daha çok güveniyor · ipucu: eski odada bir kutu var.' } }],
  onceki: [
    ['Babana Kemal Bey’in unu yarı fiyatına verdiğini gösterdin.', 'k4_kemal_soyle'],
    ['Kemal Bey’in sırrını sakladın.', 'k4_kemal_sakla'],
    ['Turgut Dayı’nın borcunu herkesin önünde söyledin.', 'k4_dayi_soyle'],
    ['Dayının sırrını sakladın; imza bir hafta ertelendi.', 'k4_dayi_sakla']],
  nodes: {
    g5soguk: { set: 'gazino', mood: 'disko', soguk: true, lines: [
      [N, 'Gece biri on yedi geçe. Kırmızı kadife bir duvarın önünde telefonsuz bir masa. Telefonlar hasır bir sepette.'],
      [N, 'Sepetin dışında tek bir telefon var. Ekranı yanıyor.'],
      [N, 'Önizlemede bir cümlenin yarısı: “Yedi yıldır o mektup bende…”']],
      next: 'e0' },

    e0: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 5 · İskelede Gece Yarısı', on: [], soru: 'Ege iskelede. Kim gidecek?', lines: [
      [N, 'Pazartesi gecesi, on biri yirmi geçe. Apartmanın önündeki basamakta oturuyorsun, telefon elinde.'],
      [N, 'Ege yazdı: Kuzguncuk’ta, iskelede. Son otobüs yirmi dakika sonra kalkıyor. Hava serin, rüzgâr denizden geliyor.'],
      [N, 'Sevim Hanım’ın son mesajı hâlâ grupta: “Bu sefer yayın yok. Sadece anneyim.” Altında hiç kalp yok.'],
      [N, 'Ege sana yazdı, annesine değil. Ama annesi şu an Moda’da, iki sokak ötede, oğlunun nerede olduğunu bilmeden oturuyor.', 'd4_ege_kal'],
      [N, 'Ege sana yazdı. Annesinin bildiğini söyledi ama nerede olduğunu kimseye söylemedi.', '!d4_ege_kal']],
      ipucu: 'Ege’ye bu gece kim ulaşırsa, onun yanında o kalacak. Sen mi, annesi mi?',
      choices: [
        { t: 'Son otobüse koş. Kuzguncuk’a git.', to: 'e1g', set: 'k5_iskele_git', guven: { ege: +1 },
          buyuk: 'Gece yarısı Ege’nin yanına gittin.' },
        { t: 'Sevim Hanım’a yaz: “Ege Kuzguncuk iskelesinde. Size ihtiyacı var.”', to: 'e1s', set: 'k5_iskele_sevim', guven: { aile: +1 },
          buyuk: 'Ege’nin yerini annesine söyledin. O gece Ege’yi annesi buldu.' }] },

    e1g: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Otobüsten iskeleye kadar koşuyorsun. Ege en uçtaki banka oturmuş; yanında bakkalın son simidi bir kâğıda sarılı.'],
      ['ege', 'Geldin. Gelmeyeceğini düşünmüştüm?'],
      [N, 'Simidi ikiye bölüp yarısını sana uzatıyor. Karşıda Ortaköy’ün ışıkları suda titriyor.'],
      ['ege', 'Annem zarfı açmış. Ağlamış. Beni aradı, açmadım. Babam da aradı. Babam hiç aramaz.'],
      [N, 'Rüzgâr kulaklığının kablosunu omzuna dolamış. Ege kabloyu çözmeye uğraşıyor, beceremiyor; sen çözüyorsun.'],
      ['ege', 'Bu gece nereye gideceğimi bilmiyorum. Eve gidersem soru, Onur’a gidersem soru.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Geldim tabii.', y: 1, ifade: 'gulumse', cevap: 'Tabii mi? Peki.' }, { t: '(yanına otur)', y: 0 }] }],
      ipucu: 'Ege’nin bu gece bir yatağa, bir de soru sormayan birine ihtiyacı var.',
      choices: [
        { t: '“Anneanneme gidelim. Yokuşun başında. Soru sormaz, kolonya döker.”', to: 'e2', set: 'ege_anneanne', guven: { ege: +1, aile: +1 } },
        { t: '“Annene git Ege. Yayın yok, dedi. Ona bir şans ver.”', to: 'e2', set: 'ege_anne', guven: { aile: +1 } },
        { t: '“Sabaha kadar burada otururuz. Sonra düşünürsün.”', to: 'e2', set: 'ege_iskele', guven: { ege: +1 } }] },

    e1s: { set: 'iskele', mood: 'gece', on: ['sevim', 'ege'], lines: [
      [N, 'Sevim Hanım beş dakikada cevap yazıyor: “Neredesin? Seni de alıyorum.” Yirmi dakika sonra beyaz, ezik bir araba apartmanın önünde duruyor.'],
      [N, 'Sevim Hanım makyajsız, üstünde bir hırka var. Araba lavanta kokuyor. Yol boyunca telefonu çantasında; bir kez bile çıkarmıyor.'],
      ['sevim', 'Babasının ameliyatını yayınladım diye herkes kızdı. Ama Ege Berlin’den izledi. Hemşirenin adını sordu. Başka türlü soramazdı.'],
      [N, 'İskelenin önünde duruyor ama arabadan inmiyor. Ege’yi en uçtaki bankta görüyor ve sana dönüyor.'],
      ['sevim', 'Sen git. Ben buradan el sallarım. Yanına ilk ben gidersem kaçar.'],
      [N, 'Ege seni görünce ayağa kalkıyor, sonra arkanda, arabanın camında utangaç utangaç el sallayan annesini görüyor.'],
      ['ege', 'Annemi mi getirdin?'],
      [N, 'Ege kulaklığını çıkarıp boynuna asıyor. Kızgın mı, rahatlamış mı, yüzünden anlaşılmıyor.']],
      ipucu: 'Ege annesinin el salladığı arabaya bakıyor. Ona ne söyleyeceksin?',
      choices: [
        { t: '“Seni bulmak için yayın açmadı. Git, bin.”', to: 'e2', set: 'ege_anne', guven: { aile: +1 } },
        { t: '“Kızma. Seni yalnız bırakmak istemedim.”', to: 'e2', set: 'ege_anneanne', guven: { ege: +1 } },
        { t: '“Haklısın, sana sormalıydım.”', to: 'e2', set: 'ege_iskele', guven: { ege: -1, selin: +1 } }] },

    e2: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Yokuşu çıkıp anneannenin kapısını çalıyorsunuz. Anneannen gecenin birinde hiçbir şey sormadan sedire bir yatak seriyor, Ege’nin avucuna kolonya döküyor.', 'ege_anneanne'],
      [N, 'Mutfak masasındaki mavi defteri hızlıca çekmeceye koyuyor. Ege fark etmiyor; sen ediyorsun.', 'ege_anneanne'],
      [N, 'Ege arabaya biniyor. Sevim Hanım oğluna sarılmıyor; yalnızca elini tutuyor ve arabayı çalıştırıyor. Moda’daki evin ışığı sabaha kadar yanık kalıyor.', 'ege_anne'],
      [N, 'İskelede sabaha kadar oturuyorsunuz. Ege iki kez uyukluyor, başı omzuna düşüyor, ikisinde de özür dileyip kalkıyor. Şafakta ilk vapuru izliyorsunuz.', 'ege_iskele'],
      [N, 'Ertesi sabah Onur aile grubuna yazıyor: “Kardeşim döndü. Kalıyor. Kimse bir şey sormasın efendim.”'],
      [N, 'Selin özelden yazıyor: “Cumartesi. Necla Abla’nın gazinosu. Ege müzik masasında. Sen sepetten sorumlusun.”']],
      next: 'e2b' },

    e2b: { set: 'kuzguncuk', on: ['anneanne', 'ege'], lines: [
      [N, 'Salı sabahı anneannen kahvaltıya çağırıyor. Bahçedeki masada beyaz peynir, erik reçeli ve Karaca Fırını’ndan gelmiş bir somun var.'],
      [N, 'Ege sedirde uyumuş. Saçı dağınık, yüzünde yastığın izi; anneannenin ona verdiği dedenin hırkası üstünde.', 'ege_anneanne'],
      [N, 'Ege babasıyla gelmiş. Babası kapıda anneannenin elini öpüyor, sonra oğluna dönüp “Bir çay koyayım mı oğlum?” diyor. Yedi yıldır sorduğu ilk soru bu.', 'ege_anne'],
      [N, 'Ege iskeleden doğruca gelmiş, gözleri uykusuz. Anneannen ona bir şey sormadan iki yumurta kırıyor.', 'ege_iskele'],
      ['anneanne', 'Bu çocuk lokum sevmiyor, biliyorum. Reçel ye.'],
      [N, 'Ege reçeli ekmeğine sürerken sana bakıyor. Bahçe kapısından Selin’in sesi geliyor; vedanın listesini getirmiş.'],
      ['ege', 'Cumartesi çalarım. Ama bir şartla: ilk şarkıyı sen seçeceksin?']],
      ipucu: 'Cumartesi gecesi kimin şarkısıyla başlarsa, o gece onun gecesi olur.',
      choices: [
        { t: '“Taraf B, dördüncü şarkı. Yine.”', to: 'e2c', set: 'e2_ege_sarki', guven: { ege: +1 } },
        { t: '“Selin seçsin. Onun gecesi.”', to: 'e2c', set: 'e2_selin_sarki', guven: { selin: +1 } },
        { t: '“Anneannem seçsin.”', to: 'e2c', set: 'e2_anneanne_sarki', guven: { aile: +1 } }] },

    e2c: { set: 'kuzguncuk', on: ['anneanne', 'ege', 'selin'], lines: [
      [N, 'Ege gülüyor. Telefonunun notlarına yazıyor, sonra siliyor, sonra kâğıda yazıp cebine koyuyor.', 'e2_ege_sarki'],
      [N, 'Selin bahçeye girince Ege soruyu ona soruyor. Selin bir an duraksıyor. “Benim şarkım yok” diyor. “Hiç olmadı.” Sonra listesine bir soru işareti koyuyor.', 'e2_selin_sarki'],
      [N, 'Anneannen hiç düşünmeden söylüyor: “Hikmet’in çaldığı bir şey vardı. Adını bilmem. Mırıldanırım.” Mırıldanıyor; Ege kulağını yaklaştırıp dinliyor.', 'e2_anneanne_sarki'],
      [N, 'Selin listesini masaya koyuyor. Gizem, iki kuzen, annen, Sevim Hanım, Defne. Bir de en altta küçük harflerle bir isim: “Alaz?”'],
      ['selin', 'Fotoğrafçı aile bireyi değildir. Sözleşmede yazıyor. Ama vedaya gelirse bir şey olmaz, değil mi?'],
      [N, 'Selin bunu sana soruyor ama cevabı beklemeden listeyi katlayıp çantasına koyuyor.']],
      next: 'e2t' },

    e2t: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Bahçe kapısı gıcırdıyor. Turgut Dayı elinde bir poşet simitle duruyor; kravatı yok, gömleğinin yakası açık.'],
      [N, 'Sana bakmıyor. Simitleri masaya bırakıp gitmek için dönüyor. Anneannen “Otur” diyor, “Kaçma” demiyor ama öyle söylüyor.', 'k4_dayi_soyle'],
      [N, 'Masaya oturmadan önce senin yanından geçerken avucuna katlanmış bir kâğıt bırakıyor. “Banka bir ay erteledi” yazıyor. “Sağ ol.”', 'k4_dayi_sakla'],
      ['turgut', 'Bülent Bey yine aradı. Teklif hâlâ masada, diyor. Ben bir şey demedim.'],
      [N, 'Anneannen simidin birini ikiye bölüyor. Yarısını Turgut Dayı’ya uzatıyor, öbür yarısı elinde kalıyor; kime vereceğini bilmiyor gibi.']],
      ipucu: 'Dayın bu sofraya gelmek için cesaret topladı. Ona nasıl bir yer açacağın onun bir sonraki adımını belirler.',
      choices: [
        { t: 'Kendi sandalyeni dayına ver, sen ayakta dur.', to: 'e3', set: 'e2_dayi_otur' },
        { t: '“Bülent Bey’e bir daha aramamasını söyle dayı.”', to: 'e3', set: 'e2_dayi_sert' },
        { t: 'Anneannenin elindeki simit yarısını al ve sus.', to: 'e3', set: 'e2_dayi_sus' }] },

    e3: { set: 'gazino', mood: 'disko', on: ['selin', 'anne', 'sevim'], lines: [
      [N, 'Cumartesi gecesi, Moda sahilindeki eski gazino. Sahibi Necla Abla’nın saçları kırmızı, kolunda on iki bilezik var; kafesinde papağan değil bir saksı duruyor.'],
      [N, 'Kapıda hasır bir sepet var. Selin üstüne bir kâğıt yapıştırmış: “Burası telefonsuz bölge. Yanlış mesaj yok. İhlal eden şarkı söyler.”'],
      ['selin', 'Herkes telefonunu koysun. Annem dahil. Özellikle annem.'],
      ['anne', 'Ben mi? Ben hiç telefona bakıyor muyum?'],
      [N, 'Annen telefonunu sepete koyuyor, sonra ikinci telefonunu çantasından çıkarıp onu da koyuyor. Herkes kahkahayı basıyor.'],
      [N, 'Sevim Hanım gülerek telefonunu bırakıyor. Ama çantası hâlâ biraz şişkin.']],
      next: 'e3s' },

    e3s: { set: 'gazino', mood: 'disko', on: ['selin', 'anne'], lines: [
      [N, 'Kapıdan otuz kişilik bir kalabalık giriyor. Önlerinde beyaz pelerinli, başında tüylü şapka olan yedi yaşında bir çocuk.'],
      [N, 'Necla Abla defterini açıp bakıyor ve bileziklerini şakırdatarak alnına vuruyor. Salonu aynı geceye iki kere vermiş: bir veda, bir sünnet eğlencesi.'],
      ['selin', 'Bu tabloda yoktu. Bu hiçbir tabloda yoktu.'],
      [N, 'Sünnet çocuğunun babası davul zurnayı kapıda bekletiyor. Annen seninle Selin’in arasında bakıp duruyor.']],
      ipucu: 'İki kutlama, bir salon. Kimin gecesinin küçüleceğine sen karar veriyorsun.',
      choices: [
        { t: '“Salonu ikiye bölelim. Ortaya bir paravan, müzik ortak.”', to: 'g5ara', set: 'e3_salon_bol' },
        { t: 'Sünnetçilere bahçeyi öner: “Davul açıkta daha güzel çalar.”', to: 'g5ara', set: 'e3_salon_bahce' },
        { t: '“Biz gidelim, sizin çocuğun gecesi.” Selin’e dön: “Plan B?”', to: 'g5ara', set: 'e3_salon_ver' }] },

    g5ara: { set: 'gazino', mood: 'disko', lines: [
      [N, 'Sepette yedi telefon var ama masada on kişi oturuyor. Selin sana bakıp kaşını kaldırıyor: “Eksik var.”']],
      ipucu: 'Telefon saklayan insan onu hep eline yakın bir yere koyar. Bir de kendisinin oturmadığı bir yere.',
      oyun: { tur: 'ara', soru: 'Saklanan telefonları bul ve sepete koy.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnenin kenarında Sevim Hanım’ın telefonu, kamerası açık. Kayıt düğmesine basılmamış; bastırmadan kapatıyorsun.' },
          { yer: 'mum', ad: 'Sahne ışıkları', t: 'Sahne ışıklarının arkasına yaslanmış bir telefon. Onur’un. Ekranında bir veteriner forumu açık: “Kedi alerjisi ve düğün.”' },
          { yer: 'sandalye', ad: 'Basamaklar', t: 'Sahnenin basamağında, bir minderin altında annenin üçüncü telefonu. Üçüncü!' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdenin yanında Necla Abla’nın gençlik fotoğrafı asılı. Saçları o zaman da kırmızıymış.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede bir bilezik parlıyor. Necla Abla’nın on üçüncüsü mü?' }],
        sonucMetni: { tamam: 'Sepet doldu. Selin sepetin kapağını kapatıp üstüne oturuyor.', eksik: 'Selin iç geçiriyor. “Bu ailede telefonu olmayan kimse yok” diyor.' } },
      choices: [
        { t: 'Telefonları topladın.', to: 'e3k', sonuc: 'tamam', adim: 'a5_veda.sepet', set: 'g5_sepet' },
        { t: 'Bir iki telefon kaçtı.', to: 'e3k', set: 'g5_sepet_eksik' }] },

    e3k: { set: 'gazino', mood: 'disko', on: ['sevim', 'anne'], lines: [
      [N, 'Sevim Hanım limonatasını alıp yanına geliyor. Gazinonun gürültüsünde sesini yükseltmek zorunda kalıyor.'],
      ['sevim', 'O sesli mesajı senin attığına hiç inanmadım biliyor musun? Ama annen için yaptın. Bunu sevdim, bir yandan da sevmedim.', 'k3_mesaj_ustlen'],
      ['sevim', 'Annen o gün özür diledi ya. Ben kırk yıldır kimseden özür duymadım. Kocamdan bile.', 'k3_mesaj_ozur'],
      [N, 'Masanın öbür ucunda annen sizi izliyor. Cam bezi sepette, telefonları gibi; elleri boşta, ne yapacağını bilmiyor.'],
      ['sevim', 'Bu gece bir şey yapalım mı? İki anne, bir şarkı. Ama biri bizi sahneye itmeli.']],
      ipucu: 'İki anne bir sahneye çıkmak istiyor ama ilk adımı kimse atmıyor.',
      choices: [
        { t: 'İkisini de kolundan tutup sahneye götür.', to: 'e3p', set: 'e3_anne_sahne' },
        { t: 'Sevim Hanım’a: “Annemi siz çağırın. Benden duyarsa kaçar.”', to: 'e3p', set: 'e3_anne_sevim' },
        { t: '“Bu gece Selin’in gecesi. Siz oturun, ben size limonata getireyim.”', to: 'e3p', set: 'e3_anne_otur' }] },

    e3p: { set: 'gazino', mood: 'disko', on: ['anne', 'sevim', 'ege'], lines: [
      [N, 'Paravanın öbür tarafında davul çalıyor. Ege iki müziği birbirine uydurmaya çalışıyor; bir süre sonra annen ve Sevim Hanım zurnayla halaya kalkıyor.', 'e3_salon_bol'],
      [N, 'Bahçeden davul sesi geliyor. Sünnetçilerin babası arada bir pencereden başını uzatıp “Bir şey lazım mı abla?” diye soruyor.', 'e3_salon_bahce'],
      [N, 'Salondan çıkmak üzereyken çocuğun babası yolunuzu kesiyor. “Ayıp olur, kalın” diyor. Sünnetçiler masaları birleştiriyor; Selin’in vedası otuz kişi büyüyor.', 'e3_salon_ver'],
      [N, 'İkisini kolundan tutup sahneye çıkarıyorsun. Sevim Hanım bir mikrofonu alıyor, annen ötekini; ikisi de sana “Sakın kaçma” diye bakıyor.', 'e3_anne_sahne'],
      [N, 'Sevim Hanım annenin masasına gidip elini uzatıyor. Annen bir saniye bakıyor, sonra kalkıyor. Kimse onları itmiyor.', 'e3_anne_sevim'],
      [N, 'Annenle Sevim Hanım limonatalarını bitirmeden kalkmıyor. Sonunda Necla Abla ikisini birden kolundan tutup sahneye çekiyor.', 'e3_anne_otur'],
      [N, 'Pistin kenarında Necla Abla bileziklerini şakırdatıp ışıkları kısıyor. Gece asıl şimdi başlıyor.']],
      next: 'e4' },

    e4: { set: 'gazino', mood: 'disko', on: ['ege', 'anne', 'sevim', 'selin'], lines: [
      [N, 'Ege ses masasında. Necla Abla’nın rahmetli kocasının gitarını akort ediyor; kulaklığı boynunda.'],
      [N, 'İlk şarkıyı annenle Sevim Hanım düet söylüyor. İkisi de sözleri yanlış biliyor ve ikisi de aynı yerleri yanlış biliyor.'],
      [N, 'Sonra doğruluk mu cesaret mi başlıyor. Şişe dönüyor, Selin’de duruyor. Selin doğruluk diyor ve hepsi sana bakıyor; soru senin.'],
      [N, 'Selin şişeyi bir daha çeviriyor ve bu sefer şişe sende duruyor.'],
      ['selin', 'Doğruluk. Ege mi, Alaz mı?'],
      [N, 'Masada çıt çıkmıyor. Ses masasında Ege’nin elindeki pena duruyor. Kapının yanında, kimsenin fark etmediği bir anda Alaz belirmiş; Sevim Hanım onu gizlice davet etmiş.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Bu soru yasak!', y: -1, cevap: 'Telefon yasak. Soru serbest.' }, { t: '(şişeye bak)', y: 0 }] }],
      ipucu: 'Bu soru bu masada sorulmasa iyiydi. Ama soruldu ve iki kişi duydu.',
      choices: [
        { t: '“Ege.”', to: 'e4b', set: 'dc_ege', adim: 'a5_veda.dogruluk', guven: { ege: +1, alaz: -1 } },
        { t: '“Alaz.”', to: 'e4b', set: 'dc_alaz', adim: 'a5_veda.dogruluk', guven: { alaz: +1, ege: -1 } },
        { t: '“Cesaret alıyorum.” Kalk ve mikrofonu al.', to: 'e4b', set: 'dc_cesaret', adim: 'a5_veda.dogruluk', guven: { selin: +1 } }] },

    e4b: { set: 'gazino', mood: 'disko', on: ['ege', 'alaz', 'selin'], lines: [
      [N, 'Ege penayı masaya bırakıyor. Bir şey çalmıyor; yalnızca sana bakıyor. Kapıda Alaz makinesini omzuna geri asıyor.', 'dc_ege'],
      [N, 'Kapıdaki Alaz bir adım atıyor, sonra duruyor. Kulakları kızarıyor. Ses masasında Ege gitarın tellerini teker teker susturuyor.', 'dc_alaz'],
      [N, 'Mikrofonu alıp “Bir Bahar Akşamı”nı söylüyorsun. Sesin titriyor, notalar yanlış. Annen ayağa kalkıp sana eşlik ediyor; Necla Abla bileziklerini şakırdatıyor.', 'dc_cesaret'],
      [N, 'Ege gitarı alıyor ve ilk dans şarkısını çalıyor. Taraf B, dördüncü şarkı.', 'sarki_ege'],
      [N, 'Ege gitarı alıyor ve bir kemençe ezgisini gitara uyduruyor. Alaz kapıda gülüyor.', 'sarki_alaz'],
      [N, 'Ege gitarı alıyor ve Bir Bahar Akşamı’nı çalıyor. Annen babanın yerine Necla Abla’yı dansa kaldırıyor.', 'sarki_aile'],
      [N, 'Şarkının ortasında Ege’nin bakışı bir an Selin’e kayıyor. Selin gözlerini kaçırıyor ve kalem kapağını arıyor; çantası sepette.']],
      next: 'e4c' },

    e4c: { set: 'gazino', mood: 'disko', on: [], lines: [
      [N, 'Lavaboya giderken vestiyerin karanlığında bir tüylü şapka görüyorsun. Sünnet çocuğu montların arasına saklanmış, pelerinine sarılmış.'],
      [N, 'Adı Emir. Yarın sabah hastaneye gideceğini biliyor. “Acıyacak mı?” diye soruyor. “Herkes gülüyor ama kimse söylemiyor.”'],
      [N, 'Elinde ezilmiş bir parça lokum var; bütün akşam saklamış. Şapkasının tüyü bir montun cebine takılmış.'],
      [N, 'Dışarıdan babasının sesi geliyor: “Emir! Pasta kesiliyor!” Emir montların arasına biraz daha gömülüyor.']],
      ipucu: 'Bir çocuğun korkusu bu gecenin en küçük meselesi. Belki de en dürüstü.',
      choices: [
        { t: 'Yanına çömel: “Biraz acır. Sonra geçer. Ben de korkmuştum, söyleyeyim mi neyden?”', to: 'e5', set: 'e4_emir_dogru' },
        { t: '“Gel, seni Ege’nin ses masasına oturtalım. Bir şarkıyı sen seç.”', to: 'e5', set: 'e4_emir_muzik' },
        { t: 'Babasına seslen: “Burada!”', to: 'e5', set: 'e4_emir_baba' }] },

    e5: { set: 'gazino', mood: 'disko', on: ['alaz', 'ege'], lines: [
      [N, 'Gece yarısına doğru pist doluyor. Alaz sana bir anlık fotoğraf uzatıyor: Ege’nin çaldığı an, sen de kenarda.'],
      ['alaz', 'Sevim Hanım beni çağırdı. Bir fotoğraf diye. Ben fotoğrafçı değilim bu gece, misafirim. Dans eder misin?'],
      [N, 'Ses masasında Ege gitarı bırakıp sana doğru bakıyor. Elinde ikinci bir pena var, onu parmaklarının arasında çeviriyor.'],
      [N, 'Pistin kenarında Selin tek başına oturuyor. Telefonu sepetin dışında, dizinin üstünde ters duruyor.']],
      ipucu: 'Bir dans bir şey söylemez. Ama bu gece herkes bir şey söylemek için bahane arıyor.',
      choices: [
        { t: 'Alaz’la dans et.', to: 'e5b', set: 'e5_dans_alaz', guven: { alaz: +1 } },
        { t: 'Ses masasına git, Ege’nin yanına otur.', to: 'e5b', set: 'e5_dans_ege', guven: { ege: +1 } },
        { t: 'Selin’in yanına otur.', to: 'e5b', set: 'e5_selin', guven: { selin: +1 } }] },

    e5b: { set: 'gazino', mood: 'disko', on: ['alaz', 'ege', 'selin'], lines: [
      [N, 'Alaz iyi dans edemiyor. İkinci şarkıda ayağına basıyor, özür diliyor, üçüncüde yine basıyor. “Bankada dans dersi yoktu” diyor.', 'e5_dans_alaz'],
      [N, 'Ege kulaklığın bir tarafını sana uzatıyor. İçinde bir kayıt çalıyor: bir okul bahçesi, bir zil, uzak çocuk sesleri.', 'e5_dans_ege'],
      ['ege', 'Lisenin bahçesi. Gitmeden önce kaydettim. Kimseye dinletmedim?', 'e5_dans_ege'],
      [N, 'Selin seni görünce telefonunu hızla çantasına sokuyor. “Gizem’e yazıyordum” diyor. “Önemli değil.” Ama ekranı kapatamadan elinden düşürüyor.', 'e5_selin'],
      [N, 'Emir pistin kenarında pastasını yiyor. Göz göze gelince sana başparmağını kaldırıyor; korkuyor, ama artık yalnız korkmuyor.', 'e4_emir_dogru'],
      [N, 'Emir ses masasında Ege’nin kucağında oturmuş, kulaklığı başında. Bir şarkıyı bitirmeden ötekini açıyor; Ege hiç itiraz etmiyor.', 'e4_emir_muzik'],
      [N, 'Emir babasının kucağında, pelerini yerde sürünüyor. Pasta kesilirken yüzünü babasının omzuna gömüyor.', 'e4_emir_baba'],
      [N, 'Saat biri on yedi geçe telefonun cebinde titriyor. Sepete koymayı unuttuğun tek telefon senin telefonun.', 'g5_sepet_eksik'],
      [N, 'Saat biri on yedi geçe sepetin yanından geçerken bir ekran yanıyor. Selin’in telefonu, sepetin dışında.', '!g5_sepet_eksik']],
      next: 'e6' },

    e6: { set: 'gazino', mood: 'disko', on: ['selin'], soru: 'Mektubu Selin’e soracak mısın?', lines: [
      [N, 'Selin’den Gizem’e bir mesaj. Yanlışlıkla sana gitmiş. Önizlemede okuyorsun.'],
      [N, 'Selin’den bir mesaj: “Gizem, ona söylemem lazım. Yedi yıldır o mektup bende. Ege’nin mektubu. Açmadım bile. Kutunun içinde, eski odamda.”'],
      [N, 'Bir saniye sonra mesajın yerinde gri bir satır beliriyor: “Bu mesaj silindi.”'],
      [N, 'Pistin öbür ucunda Selin telefonuna bakıyor. Yüzü bembeyaz. Başını kaldırıyor ve gözleri seni buluyor.'],
      [N, 'Yedi yıl önceki gece aklına geliyor. Ege’nin gittiği sabah Selin hayatında bir kez kahvaltı hazırlamıştı. Yumurtalar fazla pişmişti.']],
      ipucu: 'Selin her şeyi gördüğünü biliyor. Şimdi mi konuşacaksınız, yoksa ona söz verdiği günü mü bekleyeceksin?',
      choices: [
        { t: 'Pisti geç, Selin’in kolundan tut: “Hangi mektup abla? Şimdi.”', to: 'e6b', set: 'k5_mektup_sor', guven: { selin: -1, ege: +1, koz: +1 },
          buyuk: 'Mektubu Selin’e o gece sordun. Selin sırrını hazır olmadan söylemek zorunda kaldı.' },
        { t: 'Telefonunu sepete koy ve ona başınla işaret et: hazır olunca.', to: 'e6b', set: 'k5_mektup_bekle', guven: { selin: +2 },
          buyuk: 'Mektubu sormadın. Selin’e kendi zamanını verdin.' }] },

    e6b: { set: 'gazino', mood: 'disko', on: ['selin', 'ege'], lines: [
      [N, 'Selin’in eli titriyor. Arkanızda müzik çalıyor; kimse duymuyor ama Ege ses masasından sizi görüyor.', 'k5_mektup_sor'],
      ['selin', 'Ege’nin mektubu. Sana yazmıştı. Yedi yıl önce. Vermedim.', 'k5_mektup_sor'],
      ['selin', 'Yarın. Benim eski odamda. Kutuyu açacağım ama bu gece değil. Lütfen.', 'k5_mektup_sor'],
      [N, 'Ege ses masasından kalkıp yanınıza geliyor. Selin’e bakıyor. “Vermedin, değil mi?” diyor. Selin cevap vermiyor; vermemesi cevap oluyor.', 'k5_mektup_sor'],
      [N, 'Selin sana bakıyor. Gözleri doluyor ama ağlamıyor. Telefonunu kalkıp sepete koyuyor ve kapağını kapatıyor.', 'k5_mektup_bekle'],
      [N, 'Sonra pistin ortasına gidip seni dansa kaldırıyor. İki kardeş, yanlış adımlarla. Kimse bir şey sormuyor.', 'k5_mektup_bekle'],
      [N, 'Gece dörtte gazino kapanıyor. Necla Abla sandalyeleri masalara kaldırırken telefonları sahiplerine tek tek dağıtıyor.']],
      next: 'e6c' },

    e6c: { set: 'gazino', mood: 'disko', on: ['selin'], lines: [
      [N, 'Hesabı sormak için tezgâha gidiyorsun. Necla Abla defterine bakıp başını sallıyor: “Ödendi. Dün sabah. Nakit.”'],
      [N, 'Paravanı katlarken Necla Abla gülüyor: “Sünnetçiler seneye de gelecekmiş. Sizinle beraber, aynı gece.”', 'e3_salon_bol'],
      [N, 'Bahçede sünnetçilerin bıraktığı davul tokmağı duruyor. Necla Abla onu da kayıp eşya kutusuna atıyor.', 'e3_salon_bahce'],
      [N, 'Emir’in babası çıkarken Selin’e “Sizin de bir Emir’iniz olsun” demiş. Selin bunu tabloya yazmadı ama yüzü kızardı.', 'e3_salon_ver'],
      [N, 'Kimin ödediğini söylemiyor. “Söz verdim” diyor. “Bıyıklı bir beyefendi. Kaşında un vardı ama ben bir şey görmedim.”'],
      [N, 'Selin arkanda montunu giyiyor. Hesabı kendisi ödeyecekti; cüzdanı elinde, tablosunda “Gazino: ödenecek” satırı hâlâ kırmızı.'],
      ['selin', 'Ne kadar tuttu? Söyleyin, bölüşürüz. Bana kimse bir şey ısmarlamaz, bilirsiniz.']],
      ipucu: 'Biri bu geceyi sessizce hediye etti. Sırrını korumak mı, teşekkür etmek mi?',
      choices: [
        { t: 'Selin’e: “Ödendi abla. Kim ödedi, sabah anlarsın.”', to: 'e7', set: 'e6_hesap_ima' },
        { t: 'Necla Abla’ya bahşişi sen bırak, Selin’e hiçbir şey söyleme.', to: 'e7', set: 'e6_hesap_sus' },
        { t: '“Babam ödemiş abla.”', to: 'e7', set: 'e6_hesap_soyle' }] },

    e7: { set: 'sokak', mood: 'safak', on: ['baba', 'kemal?oy_kemal'], lines: [
      [N, 'Eve dönerken yol fırının önünden geçiyor. Şafak sökmek üzere; ışık yanıyor.'],
      [N, 'Camdan içeri bakıyorsun. Baban ile Kemal Bey un çuvallarının üstüne oturmuşlar, ellerinde çay bardağı. Kemal Bey bir şey anlatıyor, baban gülüyor.', 'oy_kemal'],
      [N, 'Camdan bakıyorsun. Baban tek başına hamurun başında. Tezgâhta bir kâğıt duruyor: “Bedava. Bu seferlik. K.” Yanında bir çuval un.', '!oy_kemal'],
      [N, 'Baban ikisinin de yarı fiyata anlaştığını sana sonradan anlatacak. Kemal Bey tam fiyat istemiyor, baban bedava istemiyor.', 'k4_kemal_soyle'],
      [N, 'Defterdeki satırın yanında yeni bir işaret var: “Selin’in salon kaporası” yazısının yanına bir tik atılmış. Ödendi.'],
      [N, 'Telefonuna Turgut Dayı’dan bir mesaj düşüyor: “Bülent Bey’in numarasını sildim. Sandalye için sağ ol.” Saat beşte uyanık olan tek kişi o değil.', 'e2_dayi_otur'],
      [N, 'Telefonuna Turgut Dayı’dan bir mesaj düşüyor: “Bülent Bey’i aramadım. Ama o beni aradı. Açmadım.” Sonunda bir nokta var, başka bir şey yok.', 'e2_dayi_sert'],
      [N, 'Telefonuna Turgut Dayı’dan bir mesaj düşüyor; bir simit fotoğrafı, yarısı yenmiş. Altında yazı yok.', 'e2_dayi_sus']],
      next: 'g5sohbet' },

    g5sohbet: { set: 'ev', lines: [
      [N, 'Sabah altıda daha yatağa girmişken telefonun titriyor. Annen yazıyor; büyük harflerle değil ama üç ünlemle.']],
      ipucu: 'Annenin bu sabah bir planı yok. Senin olabilir.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen sabah altıda yazıyor.', akis: [
        ['anne', 'uyandın mı!!!'],
        ['anne', 'düğün salonu iflas etmiş. sahibi kapatıp gitmiş. kapora gitti'],
        { secenek: [
          { t: 'Anne sakin ol, bir yol bulacağız.', y: 1, cevap: [['anne', 'sakinim. camları siliyorum']] },
          { t: 'Ne? Kaç para?', y: 0, cevap: [['anne', 'babanın fırınının yarısı kadar']] },
          { t: 'Uyuyorum anne.', y: -1, cevap: [['anne', 'uyuma!!!']] }] },
        ['anne', 'selin’e sen söyle. ben söyleyemem'],
        { secenek: [
          { t: 'Ben söylerim.', y: 1, cevap: [['anne', 'sen benim akıllı çocuğumsun']] },
          { t: 'Beraber söyleyelim.', y: 1 }] },
        ['ben', 'Geliyorum.']] },
      choices: [
        { t: 'Annenin sabahını karşıladın.', to: 'e8', sonuc: 'iyi', adim: 'a5_veda.sabah', guven: { aile: +1 } },
        { t: 'Annene kısa cevaplar verdin.', to: 'e8', sonuc: 'kotu', set: 'g5_anne_kisa' },
        { t: 'Annene cevap verdin.', to: 'e8', adim: 'a5_veda.sabah', set: 'g5_anne_cevap' }] },

    e8: { set: 'ev', on: ['selin'], son: true, lines: [
      [N, 'Selin’e yazmana gerek kalmıyor. Kapıda beliriyor; dün geceki elbisesiyle, gözlerinin altı mor.'],
      ['selin', 'Duydum. Salon gitti. Düğüne yetmiş altı gün.'],
      [N, 'Selin mutfağa bakıyor. Baban sabah fırından dönmüş, kaşında un, çayını koyuyor. Selin ona bakıp bir şey anlıyor ve babasının yanağını öpüyor.', 'e6_hesap_ima'],
      [N, 'Selin cüzdanını masaya koyuyor. “Gazinonun hesabını kim ödedi bilmiyorum” diyor. “Tabloya yazamıyorum, sinir oluyorum.”', 'e6_hesap_sus'],
      [N, 'Baban kapıdan girince Selin yerinden kalkıyor. “Gazino” diyor, başka bir şey diyemiyor. Baban bıyığını sıvazlayıp “Hangi gazino?” diyor.', 'e6_hesap_soyle'],
      [N, 'Selin buzdolabındaki kâğıdın “Panik yok” satırının üstünü çiziyor. Altına bir şey yazmıyor.'],
      ['selin', 'Bugün benim eski odama gel. Bir kutu var. Söz verdim.', 'k5_mektup_bekle'],
      ['selin', 'Bugün benim eski odama gel. Kutuyu açacağız. Ege de bilsin istiyorsan söyle.', 'k5_mektup_sor']],
      gelecek: 'Eski odada kutu açılmak üzereyken telefon çalacak. Rıza Usta arıyor ve sesi titriyor.' }
  }
};
