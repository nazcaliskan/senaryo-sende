import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 9: "Kına Gecesi"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Kına gecesi avluda; damat kapıda; ceviz ağacının altında Barış, kapıda Nehir; Efe "Aşk nasıl bir şey?" diye soruyor.
// Zeytinlikte yüzleşme: vekâletname, kayınvalide, koyu gözlük. Sır açılıyor (Facebook'u kim açtı), şahit seçiliyor.
// Haluk Bey'in unutulan dilekçesi: Hüsnü'nün raporu yok.
// Mekânlar: bahce (avlu, zeytinlik, gece), ev (gece), kafe (kahvehane, gece).
// Büyük kararlar: k9_an_baris / k9_an_nehir / k9_an_aile (i1), k9_yuz_belge / k9_yuz_kayit / k9_yuz_baba / k9_yuz_sus (i2).
// Sonraki bölümlerin okuduğu bayraklar: turan_itiraf, sahit_baba, sahit_gonul, sahit_sen, g9_kina_usul.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Turan Amca’nın teklifini reddettin.', 'k8_rusvet_red'],
    ['Turan Amca’nın elini sıktın; telefonun her şeyi kaydetti.', 'k8_rusvet_oyun'],
    ['Turan Amca’yla anlaştın. Yarın nikâh saatinde nöbetçi noterde imza var.', 'k8_rusvet_kabul'],
    ['Muayeneye babaannenin yanında sen girdin.', 'k8_refakat_sen'],
    ['Muayeneye Gönül Hala’yı soktun.', 'k8_refakat_gonul'],
    ['Muayeneye Hüsnü Kaptan girdi.', 'k8_refakat_husnu'],
    ['Vekâletname 14 Mart 2021’de, babaannen hastanede gözleri bantlıyken imzalanmış.']],
  gorevler: [
    { id: 'r9_kina', ad: 'Kına gecesi', alt: 'Babaannenin kınası yakılacak. Bu gece bir de Turan Amca’yla konuşulacak.',
      adimlar: [{ id: 'kina', ad: 'Kınayı usulüyle yak' }, { id: 'ask', ad: 'Efe’nin sorusunu cevapla' }, { id: 'sahit', ad: 'Şahidi seç' }], gerek: 2,
      odul: { set: 'r9_kina_tam', not: 'Kına tuttu · ipucu: yarın Fikret Bey iki rapor isteyecek.' } }],
  nodes: {
    g9soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Bir avluda kırmızı kurdeleler asılı; bakır bir tepside on iki mum yanıyor.'],
      [N, 'Kapıda lacivert ceketli bir gölge beliriyor. Bir teyze bağırıyor: “Damat burada!”'],
      [N, 'Kına gecesine damat girmez. Cezası var.']],
      next: 'i0' },

    i0: { set: 'bahce', mood: 'gece', bolum: 'Bölüm 9 · Kına Gecesi', on: ['nebahat', 'nehir', 'gonul'], lines: [
      [N, 'Babaannenin avlusu köyün bütün kadınlarıyla dolu. Asmanın altına sedir kurulmuş, babaannen ortada; başında kırmızı, işlemeli bir duvak.'],
      [N, 'Annen bir köşede kına hamurunu karıştırıyor. Gönül Hala tepsiye mumları diziyor; elindeki çizik bandın altında.'],
      [N, 'Gönül Hala muayeneden beri annesinin yanından ayrılmıyor. Saatin çizili olduğu kâğıdı çantasında taşıyor.', 'k8_refakat_gonul'],
      [N, 'Hüsnü’nün kahvehanede okeyde kazandığı paralar sedirin üstünde bir mendile sarılı duruyor; babaannen hepsini kına tepsisine koymuş.', 'k8_refakat_husnu'],
      [N, 'Doksan iki yaşındaki Zehra Teyze bastonunu yere vuruyor. “Tepsiyi kim taşıyacak?” diyor. “Gelinin en sevdiği taşır.”'],
      ['gonul', 'Ben taşımak isterdim. Ama hak etmedim galiba.', 'gonul_dost'],
      ['gonul', 'Ben taşımak isterdim. Ama hak etmedim galiba.', 'k7_zarf_gonul'],
      ['nehir', 'Ben bu köyün muhtarıyım. Ama bu gece sadece misafirim.'],
      [N, 'Babaannen kimseye bakmıyor; ellerini kucağında kavuşturmuş, bekliyor.']],
      ipucu: 'Tepsiyi taşıyan kişi bu gecenin ilk şarkısında gelinin yanında olur.',
      choices: [
        { t: 'Tepsiyi sen al. Mumlar yanarken babaannenin etrafında dön.', to: 'i0b', set: 'tepsi_sen', guven: { nebahat: +1 } },
        { t: '“Nehir taşısın. Bu nikâhı o kurdu.”', to: 'i0b', set: 'tepsi_nehir', guven: { nehir: +1 } },
        { t: '“Gönül Hala taşısın. Bu bayram en çok o değişti.”', to: 'i0b', set: 'tepsi_gonul', guven: { baba: +1 } }] },

    i0b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'nehir', 'gonul'], lines: [
      [N, 'Tepsiyi alıyorsun; mumların sıcaklığı yüzüne vuruyor. Kadınlar türküye başlıyor ve sen babaannenin etrafında yavaşça dönüyorsun.', 'tepsi_sen'],
      [N, 'Nehir tepsiyi alırken bir an duraksıyor. Sonra kadınların arasından geçip babaannenin önünde diz çöküyor.', 'tepsi_nehir'],
      ['nebahat', 'Kızım, sen benim kızım gibisin. Bilesin.', 'tepsi_nehir'],
      [N, 'Gönül Hala tepsiyi titreyen elleriyle alıyor. Annesinin etrafında dönerken mumlardan biri sönüyor; Gönül Hala durup yeniden yakıyor.', 'tepsi_gonul'],
      ['nebahat', 'Sönen mumu yakmak, yakmaktan zordur Gönül. Aferin.', 'tepsi_gonul'],
      [N, 'Zehra Teyze elini kaldırıyor; türkü kesiliyor.'],
      ['nebahat', 'Kınanın usulünü söyle bakalım. Ben de unuttum. Neredeyse altmış yıl oldu.']],
      next: 'g9sira' },

    g9sira: { set: 'bahce', mood: 'gece', on: ['nebahat'], lines: [
      [N, 'Zehra Teyze bastonunu yere vuruyor. “Kınanın sırası şaşarsa kına tutmaz” diyor. “Gelin de tutmaz.”']],
      ipucu: 'Önce mumlar yanar. Tepsi gelinin etrafında döner. Gelin avucunu açmaz, avucuna altın konunca açar. Sonra kına. En son avuç kırmızı bezle bağlanır.',
      oyun: { tur: 'sira', soru: 'Kınayı usulüyle yak.', hata: 2,
        kartlar: ['Tepsideki mumları yak', 'Tepsiyi gelinin etrafında döndür', 'Avucuna altın koy, gelin avucunu açsın', 'Kınayı avucuna koy', 'Avucu kırmızı bezle bağla'],
        sonucMetni: { dogru: 'Beş adım. Zehra Teyze başını sallıyor: “Bu gençlerden biri biliyormuş.”', yanlis: 'Altın konmadan gelin avucunu açmaz. Babaannen yumruğunu sıkıp gülüyor: “Açmam.”' } },
      choices: [
        { t: 'Kına usulüyle yakıldı.', to: 'i0c', sonuc: 'dogru', set: 'g9_kina_usul', adim: 'r9_kina.kina' },
        { t: 'Usul karıştı.', to: 'i0c', set: 'g9_kina_karisik' }] },

    i0c: { set: 'bahce', mood: 'gece', on: ['nebahat', 'anne', 'gonul'], lines: [
      [N, 'Altın avuca konunca babaannen yumruğunu açıyor. Kına avucun ortasına bir halka gibi oturuyor; kadınlar zılgıt çekiyor.', 'g9_kina_usul'],
      [N, 'Babaannen yumruğunu açmıyor. Zehra Teyze avucuna bir altın sıkıştırınca gülerek açıyor; kına biraz kenara kayıyor ama kimse aldırmıyor.', 'g9_kina_karisik'],
      [N, 'Annen kına kâsesini bırakıp babaannenin yanına oturuyor. Bu bayramda ilk kez kimseye yemek uzatmıyor.'],
      ['anne', 'Anne, ben otuz yıldır gelininim. Sana bir kere bile anne demedim. Hep Nebahat Hanım dedim.'],
      ['nebahat', 'Biliyorum Sevda. Ben de sana bir kere bile sarma tarifini eksiksiz vermedim. Bir şeyi hep sakladım.'],
      ['anne', 'Neyi?'],
      ['nebahat', 'Yaprağı kaynatmadan önce limon. Yarın sana söylerim. Nikâhtan sonra.'],
      [N, 'Annen ağlamaya başlıyor. Gönül Hala da. Kapıdan bir erkek öksürüğü geliyor; damat sabredememiş.']],
      next: 'i0d' },

    i0d: { set: 'bahce', mood: 'gece', on: ['husnu', 'nebahat', 'haluk'], lines: [
      [N, 'Hüsnü kapının eşiğinde duruyor. Lacivert yeleğini giymiş, kasketi elinde. Kadınlar ona “Çık!” diye bağırıyor.'],
      ['husnu', 'Elli dokuz yıldır bu kapının önündeyim hanımlar. Bir dakika daha durursam ne olur?'],
      [N, 'Zehra Teyze bastonuyla eşiği gösteriyor: “Cezası avuca kına. Gelinle aynı kına.” Hüsnü avucunu açıp uzatıyor.'],
      [N, 'Haluk Bey babasının arkasında duruyor. Bir şey söylemek istiyor ama kalabalık onu susturuyor.'],
      ['haluk', 'Baba, ben Turan Bey’le konuştuğum şeyi sana anlatmalıyım.', 'haluk_soyle'],
      ['husnu', 'Biliyorum oğlum. Barış anlattı. Yarın konuşalım. Bu gece kına gecesi.', 'haluk_soyle'],
      [N, 'Barış kapının diğer yanında duruyor. Dedesinin avucuna kına sürülürken sana bakıyor; sonra ceviz ağacının altına yürüyor.'],
      [N, 'Kadınlar Hüsnü’yü kapıdan kovuyor. Zehra Teyze “Damat kahvehaneye!” diye bağırıyor: “Tıraşı orada olur.”']],
      next: 'i0e' },

    i0e: { set: 'kafe', mood: 'gece', on: ['husnu', 'baba', 'haluk'], lines: [
      [N, 'Köy kahvehanesinde masalar kenara itilmiş. Ortada bir sandalye, sandalyede Hüsnü; boynunda bir havlu.'],
      [N, 'Hasan Amca köpük fırçasını kaptırmıyor. “Damat tıraşı oğlun işidir” diyor. “Ya da oğul gibi birinin.”'],
      [N, 'Haluk Bey usturayı eline alıp bırakıyor. Baban kapının yanında duruyor, ellerini ceplerine sokmuş.'],
      ['husnu', 'Oğlum, korkma. Ben yetmiş yıldır tıraş oluyorum. Bir kere de sen kes.'],
      ['haluk', 'Elim titrer baba.'],
      [N, 'Herkes sana bakıyor. Usturayı kime uzatacağın, bu gecenin en çok konuşulan şeyi olacak.']],
      ipucu: 'Bir damadı kim tıraş ederse, ertesi gün nikâhta onun yanında durur.',
      choices: [
        { t: 'Usturayı Haluk Bey’e uzat: “Titresin. Babanız bekliyor.”', to: 'i0f', set: 'tiras_haluk', guven: { baris: +1 } },
        { t: 'Babana uzat: “Baba, sen kes. Yarın onun da oğlu olacaksın.”', to: 'i0f', set: 'tiras_baba', guven: { baba: +1 } },
        { t: 'Fırçayı kendin al: “Ben yaparım.”', to: 'i0f', set: 'tiras_sen', guven: { nebahat: +1, kacis: +1 } }] },

    i0f: { set: 'kafe', mood: 'gece', on: ['husnu', 'baba', 'haluk'], lines: [
      [N, 'Haluk Bey usturayı alıyor. Eli gerçekten titriyor; ama babasının yanağına değdiği anda duruyor.', 'tiras_haluk'],
      ['husnu', 'Annen öldüğünde sen beni tıraş etmiştin. Hatırlıyor musun? Ben unutmadım.', 'tiras_haluk'],
      [N, 'Haluk Bey bir şey diyemiyor. Tıraşı bitirdiğinde havluyu babasının omzuna kendisi koyuyor.', 'tiras_haluk'],
      [N, 'Baban usturaya bir süre bakıyor, sonra alıyor. Gümrükte pasaport damgalar gibi dikkatli, yavaş.', 'tiras_baba'],
      ['baba', 'Bu yüzü annem elli dokuz yıl bekledi. Bari temiz olsun.', 'tiras_baba'],
      [N, 'Köpüğü fırçayla sürüyorsun. Hüsnü gözlerini kapatıyor. Kahvehanedekiler nefesini tutuyor; ustura yanağa ilk değdiğinde Hasan Amca “Kan yok!” diye bağırıyor.', 'tiras_sen'],
      ['husnu', 'Torunum gibi oldun artık. Nebo bunu duyunca ağlar.', 'tiras_sen'],
      [N, 'Tıraş bitince Hüsnü aynaya bakıp kasketini düzeltiyor. Barış kapıda; dedesinin yüzüne bakıp gülüyor ve avluya geri yürüyor.'],
      [N, 'Avluya döndüğünde Nehir kapıya doğru yürüyor; muhtarlıktan bir telefon gelmiş. Gitmeden önce bir kez dönüp bakıyor.']],
      next: 'i1' },

    i1: { set: 'bahce', mood: 'gece', on: ['baris', 'nehir'], soru: 'Bu gece kimin yanına gideceksin?', lines: [
      [N, 'Avluda türküler devam ediyor. Ceviz ağacının altında Barış tek başına oturuyor, avucundaki kınaya bakıyor.'],
      [N, 'Avlunun kapısında Nehir anahtarlarını çıkarmış; traktörüne yürümek üzere. Bir an durup geri dönüyor.'],
      [N, 'Sedirin üstünde babaannen yanındaki boşluğa vuruyor; sana yer açmış.'],
      [N, 'Bu gece üç yerin var ve yalnızca birine gidebilirsin.']],
      ipucu: 'Bu gece kimin yanına gidersen, yarın ağacın altında yanında kim olacak, o da belli olur.',
      choices: [
        { t: 'Ceviz ağacına yürü, Barış’ın yanına otur.', to: 'i1b', set: 'k9_an_baris', guven: { baris: +1 }, if: 'baris>=4',
          buyuk: 'Kına gecesinde ceviz ağacının altında Barış’ın yanına oturdun.' },
        { t: 'Avlunun kapısına yürü, Nehir’e “Gitme” de.', to: 'i1b', set: 'k9_an_nehir', guven: { nehir: +1 }, if: 'nehir>=4',
          buyuk: 'Kına gecesinde Nehir’e “Gitme” dedin.' },
        { t: 'Babaannenin yanına git, sedire otur.', to: 'i1b', set: 'k9_an_aile', guven: { nebahat: +1 },
          buyuk: 'Kına gecesini babaannenin yanında geçirdin.' }] },

    i1b: { set: 'bahce', mood: 'gece', on: ['baris?k9_an_baris', 'nehir?k9_an_nehir', 'nebahat?k9_an_aile'], lines: [
      [N, 'Barış’ın yanına oturuyorsun. Kınalı avucunu açıyor; senin de avucunda Nehir’in sürdüğü küçük bir halka var.', 'k9_an_baris'],
      ['baris', 'Tokyo uçuşum on gün sonra. Hayatımda ilk kez gitmek istemiyorum.', 'k9_an_baris'],
      ['baris', 'Dedem elli dokuz yıl bekledi. Ben o kadar sabırlı değilim.', 'k9_an_baris'],
      [N, 'Barış kınalı avucunu senin avucunun üstüne koyuyor. İki halka üst üste geliyor.', 'k9_an_baris'],
      [N, 'Nehir’in yanına gidiyorsun. “Gitme” diyorsun. Nehir anahtarı bir süre elinde tutuyor, sonra cebine koyuyor.', 'k9_an_nehir'],
      ['nehir', 'Muhtarlıkta bir arıza var. Ama arıza bekler. Dört yıldır bekliyor.', 'k9_an_nehir'],
      ['nehir', 'Ben bu köye kalmak için gelmedim. Sonra kaldım. Sen de öyle mi yapacaksın?', 'k9_an_nehir'],
      [N, 'Nehir avlu duvarına yaslanıyor. Omzu omzuna değiyor; ikiniz de çekilmiyorsunuz.', 'k9_an_nehir'],
      [N, 'Babaannenin yanına oturuyorsun. Babaannen kınalı elini dizine koyuyor; kına hâlâ ıslak, pantolonuna bulaşıyor.', 'k9_an_aile'],
      ['nebahat', 'Sen benim kaçışımın şoförüsün. Yarın da sen süreceksin. Bozkurt’u süsleyin.', 'k9_an_aile'],
      ['nebahat', 'Herkes birine gitti bu gece. Sen bana geldin. Bunu unutmam.', 'k9_an_aile'],
      [N, 'Avlunun öbür ucundan biri sizi izliyor.', '!k9_an_aile']],
      route: [['k9_an_baris', 'i1e'], ['k9_an_nehir', 'i1e'], ['', 'i1c']] },

    i1e: { set: 'bahce', mood: 'gece', on: ['nehir?k9_an_baris', 'baris?k9_an_nehir'], lines: [
      [N, 'Nehir avlu kapısında durmuş, ceviz ağacına bakıyor. Göz göze geliyorsunuz. Nehir başını hafifçe eğip traktörüne yürüyor.', 'k9_an_baris'],
      [N, 'Ceviz ağacının altında Barış oturmuş, size bakıyor. Göz göze geliyorsunuz. Barış avucundaki kınaya bakıp gülümsüyor; biraz buruk.', 'k9_an_nehir'],
      [N, 'Bu gece bir kapı açıldı; bir başkası da yavaşça kapandı. Belki ileride açılır, belki açılmaz.']],
      ipucu: 'Seçmek, bir başkasını seçmemek demek. Ona nasıl davrandığın yarın ağacın altında da hatırlanacak.',
      choices: [
        { t: 'Gidip konuş: “Bir şey değişmedi. Yarın yine yanımda ol.”', to: 'i1c', set: 'an_dost', guven: { baris: +1, nehir: +1 } },
        { t: 'Başınla selam ver. Bir şey deme.', to: 'i1c', set: 'an_selam' }] },

    i1c: { set: 'ev', mood: 'gece', on: ['efe'], lines: [
      [N, 'Efe odanın penceresinde oturmuş, telefonu kapalı, avucunda kına yok. Avludaki türküleri dinliyor.'],
      ['efe', 'Babam bu gece aradı. Bu sefer o aradı. “Nikâhı izleyeceğim” dedi.', 'g7_efe_aradi'],
      ['efe', 'Babamı aramadım. Bu gece de aramayacağım. Ama telefon elimde.', 'g7_efe_erteledi'],
      ['efe', 'Sana bir şey soracağım. Gülme. Aşk nasıl bir şey? Gerçekten soruyorum.'],
      ['efe', 'Annemle babam âşık mıydı? Babaannemle dedem? Babaannemle kaptan? Hepsi aynı şey mi?'],
      [N, 'Efe telefonunu dizine koyuyor. Kırk bin takipçisi olan biri değil şimdi; on yedi yaşında bir çocuk.']],
      next: 'g9kanit' },

    g9kanit: { set: 'ev', mood: 'gece', on: ['efe'], lines: [
      ['efe', 'Yayın yok. Göster bana bir şey.']],
      ipucu: 'Aşkı anlatamazsın, ama elli dokuz yıl bekleyen bir mektup, iki dakikadan uzun süren bir arama ya da bu gecenin bir fotoğrafı onu gösterir.',
      oyun: { tur: 'kanit', kim: 'efe', soru: 'Efe’ye ne gösteriyorsun?', esyalar: [
        { id: 'avuc', ad: 'Bu gecenin fotoğrafı', t: 'Telefonunda: babaannenin kınalı avucu, Hüsnü’nün nasırlı avucunun üstünde.', sonuc: 'dogru', tepki: 'Efe fotoğrafa uzun uzun bakıyor. “İkisinin eli de buruşuk” diyor. “Ama birbirini tutuyor.”' },
        { id: 'mektup', delil: 'mektup', sonuc: 'dogru', tepki: 'Efe mektubu okuyor. “Elli dokuz yıl sonra cevap mı verdi? Ben üç dakikada cevap vermeyene küsüyorum.”' },
        { id: 'kina', ad: 'Kınalı avucun', t: 'Nehir’in sürdüğü küçük halka.', sonuc: 'komik', tepki: 'Efe avucuna bakıp gülüyor. “Bu aşk mı, kına mı?”' },
        { id: 'pasa', ad: 'Paşa’nın videosu', t: 'Yüz binlerce izlenme.', sonuc: 'yanlis', tepki: 'Efe kaşını kaldırıyor. “Bu bir koç.”' }] },
      choices: [
        { t: 'Efe bir şey anladı.', to: 'i1f', sonuc: 'dogru', set: 'g9_ask_cevap', adim: 'r9_kina.ask', guven: { efe: +1 } },
        { t: 'Efe’nin sorusu havada kaldı.', to: 'i1f', set: 'g9_ask_bos' }] },

    i1f: { set: 'bahce', mood: 'gece', on: ['gonul'], lines: [
      [N, 'Su almak için avluya çıkınca karanlık köşede Gönül Hala’yı görüyorsun. Elinde katlanmış bir kâğıt var; parmakları kâğıdı yırtmak üzere.'],
      ['gonul', 'Abim bunu iki gün önce verdi. Vasi dilekçesi. Altında benim adım var, imzam yok. Bu gece imzalamamı istedi.'],
      ['gonul', 'Annem kınasını yaktırırken bana baktı. Bir kere bile sormadı elimdeki çiziği. Sormadı.'],
      [N, 'Gönül Hala kâğıdı sana uzatıyor. Ne yapacağını yine sana soruyor; ama bu sefer sesinde bir cevap var zaten.']],
      ipucu: 'Gönül Hala’nın elinde annesinin aklı hakkında bir kâğıt var. Ne yapılacağına o karar verecek; senin sözün yalnızca ona cesaret verir.',
      choices: [
        { t: '“Yırt hala. Sen yırt.”', to: 'i1g', set: 'dilekce_yirt', guven: { nebahat: +1 } },
        { t: '“Sakla. Yarın Fikret Bey’e Turan Amca’nın ne istediğini gösteririz.”', to: 'i1g', set: 'dilekce_sakla', guven: { nehir: +1 } },
        { t: '“Annene götür. Bu kâğıdı o görsün.”', to: 'i1g', set: 'dilekce_anne', guven: { baba: +1 } }] },

    i1g: { set: 'bahce', mood: 'gece', on: ['gonul', 'nebahat'], lines: [
      [N, 'Gönül Hala kâğıdı dört parçaya yırtıp kuyunun kovasına atıyor. Sonra ellerini birbirine silip kınaya geri dönüyor.', 'dilekce_yirt'],
      [N, 'Gönül Hala kâğıdı katlayıp çantasının iç cebine koyuyor. “Yarın” diyor. “Herkesin önünde.”', 'dilekce_sakla'],
      [N, 'Gönül Hala kâğıdı annesine götürüyor. Babaannen gözlüğünü takıp okuyor, sonra kâğıdı kına tepsisinin altına koyuyor ve kızının elini tutuyor.', 'dilekce_anne'],
      ['gonul', 'Kırk yıl sonra ilk defa doğru bir şey yaptım galiba. Bir de Saniye Teyze’ye söylemedim. İki doğru.'],
      [N, 'Avludan yeniden türkü sesi yükseliyor. Efe’nin odasının ışığı hâlâ yanıyor.']],
      next: 'i1d' },

    i1d: { set: 'ev', mood: 'gece', on: ['efe', 'baba'], lines: [
      [N, 'Efe’nin odasına döndüğünde Efe babasına bir mesaj yazmış bile. Kısa. Telefonu ters çevirip yüzünü pencereye dönmüş.', 'g9_ask_cevap'],
      ['efe', 'Tamam. Anladım galiba. Yarın kamerayı ben tutacağım. Ama bu sefer kendim için.', 'g9_ask_cevap'],
      [N, 'Efe’nin odasına döndüğünde Efe kulaklığını takmış. “Belki yaşlanınca anlarım” diyor, omuz silkerek.', 'g9_ask_bos'],
      [N, 'Kapı açılıyor. Baban elinde bir el feneriyle duruyor; yüzü ciddi.'],
      ['baba', 'Abim zeytinlikte. Fenerle. Kocazeytin’in altına bir şeyler götürüyor. Gel.', 'yuzles_bu_gece'],
      ['baba', 'Abim zeytinlikte. Annem “Gidin, konuşun” dedi. Sana söylediklerini bana da söyledi.', 'yuzles_babaanne'],
      ['baba', 'Abim zeytinlikte. Seni çağırıyor. “Yeğenimle konuşacağım” diyor.', 'yuzles_sonra'],
      ['baba', 'Abim zeytinlikte. Bir şey arıyor. Gel.', '!yuzles_bu_gece']],
      next: 'i2' },

    i2: { set: 'bahce', mood: 'gece', on: ['turan', 'baba'], soru: 'Turan Amca’nın karşısına neyle çıkacaksın?', lines: [
      [N, 'Zeytinlikte, Kocazeytin’in dibinde Turan Amca bir fenerin ışığında oturuyor. Önünde bir şişe rakı, yanında Turanoil’in eski etiketleri.'],
      ['turan', 'Geldiniz. İyi. Yeğenim, yarın sabah noterde masa hazır. Unutmadın, değil mi?', 'k8_rusvet_kabul'],
      ['turan', 'Kardeşim. Yeğenim. Oturun. Bu ağacın altında babam bana zeytin budamayı öğretti.', '!k8_rusvet_kabul'],
      [N, 'Baban ayakta duruyor. Abisine bakıyor ama yanına oturmuyor.'],
      [N, 'Paşa zeytinliğin karanlığında bir yerde meliyor. Turan Amca sesin geldiği yöne bakıp yüzünü buruşturuyor.', 'k7_pasa_kacir'],
      [N, 'Turan Amca’nın cebinden noterin kâğıtları görünüyor; yarın sabah için hazırlanmış, imzasız.', 'k8_rusvet_oyun'],
      [N, 'Turan Amca kardeşine dönüp gülümsüyor. “Annem zarfı okumuş” diyor. “Gönül’ün işi.” Gülümsemesi tutmuyor.', 'k7_zarf_gonul'],
      ['baba', 'Abi, annem bir şeyler biliyor. Ben de biliyorum. Sen anlat.', 'baba_bilir'],
      [N, 'Cebinde ne var, telefonunda ne var, biliyorsun. Bu ağacın altında hangisini çıkaracağın her şeyi değiştirecek.']],
      ipucu: 'Yüzleşmenin bir tek doğru yolu yok. Ama elinde ne varsa, Turan Amca’nın ne söyleyeceğini o belirler.',
      choices: [
        { t: 'Kâtibin notunu çıkar: “14 Mart, on altı kırk. Babaannem gözleri bantlı, Balıkesir’deydi. O masada kim vardı?”', to: 'i2b', set: ['k9_yuz_belge', 'turan_itiraf'], guven: { baba: +1, nebahat: +1 }, if: 'delil_vekalet',
          buyuk: 'Zeytinlikte Turan Amca’nın karşısına vekâletnameyle çıktın.' },
        { t: 'Telefonu çıkar, kaydı oynat: Turan Amca’nın kendi sesi.', to: 'i2b', set: ['k9_yuz_kayit', 'turan_itiraf'], guven: { baba: +1 }, if: 'k8_rusvet_oyun',
          buyuk: 'Zeytinlikte Turan Amca’ya kendi sesini dinlettin.' },
        { t: 'Hiçbir şey çıkarma: “Baba, sen konuş. O senin abin.”', to: 'i2b', set: ['k9_yuz_baba', 'turan_itiraf'], if: 'baba>=4',
          buyuk: 'Yüzleşmeyi babana bıraktın; baban abisinin karşısına geçti.' },
        { t: 'Hiçbir şey çıkarma: “Baba, sen konuş. O senin abin.”', to: 'i2b', set: 'k9_yuz_baba', if: 'baba<=3',
          buyuk: 'Yüzleşmeyi babana bıraktın.' },
        { t: 'Bir şey deme. Rakı bardağını al, otur.', to: 'i2b', set: 'k9_yuz_sus', guven: { vasi: +1 },
          buyuk: 'Zeytinlikte Turan Amca’yla yüzleşmedin.' }] },

    i2b: { set: 'bahce', mood: 'gece', on: ['turan', 'baba'], lines: [
      [N, 'Turan Amca’nın elinden bardak kayıp toprağa düşüyor. “Kâtip mi söyledi?” diyor. “Hatırlamaz sanıyordum.”', 'k9_yuz_belge'],
      ['baba', 'Kimdi abi? Annemin yerine o masaya kimi oturttun?', 'k9_yuz_belge'],
      ['turan', 'Kayınvalidemi. Rahmetli. Annemle aynı boyda. Koyu gözlük taktırdım, konuşmadı. İmzayı bir hafta çalıştık.', 'k9_yuz_belge'],
      [N, 'Kayıt gecenin içinde yankılanıyor: “Zeytinliğin yarısı senin. Bu noter işini unut.” Turan Amca kendi sesini duyunca irkiliyor.', 'k9_yuz_kayit'],
      ['turan', 'Beni kaydettin. Elimi sıktın, gülümsedin, kaydettin. Bana çekmişsin.', 'k9_yuz_kayit'],
      [N, 'Sonra yüzünü ellerine gömüp anlatmaya başlıyor: vekâletname, noter, kayınvalidesi, koyu gözlük. Her şeyi.', 'k9_yuz_kayit'],
      [N, 'Baban abisinin yanına, ağacın dibine, toprağa oturuyor.', 'k9_yuz_baba'],
      ['baba', 'Abi, gümrükte bir müdür bana rüşvet teklif ettiğinde seni aradım. “Yapma” dedin. “Bizim ailede eğri iş yapılmaz” dedin.', 'k9_yuz_baba'],
      [N, 'Turan Amca kardeşine bakıyor ve ağlamaya başlıyor. “Kayınvalidem” diyor. “Koyu gözlük. Ben yaptım Necati. Ben.”', 'turan_itiraf'],
      [N, 'Turan Amca bir şey söylemiyor. Feneri alıp kalkıyor. “Mahkeme konuşsun” diyor ve ağaçların arasında kayboluyor.', '!turan_itiraf'],
      [N, 'Baban yerinden kalkmıyor. Ağacın gövdesine elini koyup uzun süre öyle duruyor.']],
      next: 'i2c' },

    i2c: { set: 'bahce', mood: 'gece', on: ['baba', 'turan?turan_itiraf'], lines: [
      ['turan', 'Yarın nikâha geleceğim. Ön sıraya oturmayacağım. Ama geleceğim. Annemin yüzüne bakacağım.', 'turan_itiraf'],
      [N, 'Turan Amca gidiyor. Baban sana dönüyor; yüzü kırk yıl yaşlanmış gibi.', 'turan_itiraf'],
      [N, 'Zeytinlikte baban ile ikiniz kalıyorsunuz. Ağacın dallarından ay ışığı süzülüyor.', '!turan_itiraf'],
      ['baba', 'Kırk yıl. Ben bu adamı kırk yıl abim bildim.'],
      ['baba', 'Annem bunu nasıl duyacak? Kim söyleyecek? Ben söyleyemem.'],
      [N, 'Avludan babaannenin sesi geliyor; birine bağırıyor. Sonra Turan Amca’nın adı geçiyor.']],
      ipucu: 'Bu haberi babaannene kimin söyleyeceği, yarın sabah onun kime sarılacağını belirler.',
      choices: [
        { t: '“Ben söylerim baba. Sen yanımda dur.”', to: 'i2d', set: 'haber_sen', guven: { nebahat: +1, baba: +1 } },
        { t: '“Sen söyle baba. O senin annen, Turan senin abin.”', to: 'i2d', set: 'haber_baba', guven: { baba: +1 } },
        { t: '“Bu gece kimse söylemesin. Nikâhtan sonra.”', to: 'i2d', set: 'haber_yok' }] },

    i2d: { set: 'bahce', mood: 'gece', on: ['baba'], lines: [
      [N, 'Baban başını sallıyor. Zeytinlikten avluya kadar yan yana yürüyorsunuz; hiç konuşmadan.', 'haber_sen'],
      [N, 'Baban derin bir nefes alıyor. “Peki” diyor. “Kırk yıldır bir şey söylemedim. Bu sefer söylerim.”', 'haber_baba'],
      [N, 'Baban sana bakıyor, sonra yere. “Nikâhtan sonra” diyor. “Peki. Annem yarın gülsün.”', 'haber_yok'],
      [N, 'Avlunun kapısına vardığınızda içerisi karışmış. Turan Amca sizden önce varmış ve bağırıyor.']],
      next: 'i3' },

    i3: { set: 'ev', mood: 'gece', on: ['nebahat', 'baba', 'anne', 'gonul', 'turan'], soru: 'Facebook’u senin açtığını herkes duydu. Ne diyeceksin?', lines: [
      [N, 'Avluda herkes toplanmış. Turan Amca kapının önünde, yüzü kıpkırmızı. Bir eliyle sana işaret ediyor.'],
      [N, 'Gözleri kızarmış. Zeytinlikte söylediklerinin öfkesini başka birine yöneltmek istiyor.', 'turan_itiraf'],
      ['turan', 'Bu kadar laf ediyorsunuz ama bunu kimse söylemedi! Annemi o Facebook’a kim soktu? Bu kaçışı kim başlattı?'],
      ['baba', 'Biliyorum abi. Tesiste söyledi bana. İlk gün.', 'k1_not_goster'],
      [N, 'Baban bunu söylerken sana bakmıyor; ama yanına gelip duruyor.', 'k1_not_goster'],
      [N, 'Herkes sana dönüyor. Annen ağzını kapatıyor; baban sana uzun uzun bakıyor. Bunu ilk kez duyuyor.', '!k1_not_goster'],
      [N, 'Babaannen sedirde dimdik oturuyor. Kınalı avucunu dizine koymuş, senin ne diyeceğini bekliyor.']],
      ipucu: 'Bu sırrın sahibi sensin. Nasıl taşıdığın herkesin sana bakışını değiştirecek.',
      sure: 10,
      choices: [
        { t: '“Evet. Ben açtım. Yine olsa yine açardım.”', to: 'i3b', set: 'sir_sahiplen', guven: { nebahat: +1, baba: +1 } },
        { t: 'Gül: “Amca, ben sadece şifre koydum. Kaçmayı babaannem kendi öğrendi.”', to: 'i3b', set: 'sir_gul', guven: { efe: +1 } },
        { t: 'Babaannene bak. Bırak o konuşsun.', to: 'i3b', set: 'sir_babaanne', guven: { nebahat: +1 }, varsayilan: true }] },

    i3b: { set: 'ev', mood: 'gece', on: ['nebahat', 'turan', 'anne', 'baba'], lines: [
      [N, 'Kimse bir şey demiyor. Sonra babaannen gülümsüyor ve başını sallıyor; terzinin bir dikişi onayladığı gibi.', 'sir_sahiplen'],
      [N, 'Avlunun yarısı gülüyor. Turan Amca gülmüyor. Babaannen de gülüyor; sonra elini kaldırıp herkesi susturuyor.', 'sir_gul'],
      ['nebahat', 'Torunum bir kapı açtı. Ben yürüdüm. Kimse beni yürütmedi. Elli dokuz yıl önce birileri kapıyı kilitledi; bu sefer kimse kilitleyemedi.'],
      ['nebahat', 'Turan, sen de bir kapı açtın. Benim gözlerim kapalıyken. Bunu da unutmayacağım.', 'turan_itiraf'],
      [N, 'Turan Amca başını eğiyor ve avludan çıkıyor. Gönül Hala arkasından bakıyor; bir adım atıyor, sonra duruyor.'],
      [N, 'Baban annesinin yanına oturup kulağına bir şey fısıldıyor. Babaannen gözlerini kapatıyor, bir süre öyle kalıyor.', 'haber_baba'],
      [N, 'Babaannenin yanına diz çöküp zeytinlikte olanları anlatıyorsun. Babaannen dinliyor, sonra elini başına koyuyor.', 'haber_sen'],
      ['nebahat', 'Biliyordum. Bir anne bilir. Ama birinin söylemesini bekledim.', 'haber_sen'],
      ['nebahat', 'Yarın şahit lazım. İki şahit. Biri Hüsnü’nün, biri benim. Benimkini sen seç.']],
      ipucu: 'Şahit imza atar. Ama aslında bir aileyi bir kâğıda bağlar.',
      choices: [
        { t: '“Babam olsun. Annesinin nikâhına o şahit olsun.”', to: 'i4', set: 'sahit_baba', guven: { baba: +2 }, adim: 'r9_kina.sahit' },
        { t: '“Gönül Hala olsun. Bu bayram en çok o değişti.”', to: 'i4', set: 'sahit_gonul', adim: 'r9_kina.sahit' },
        { t: '“Ben olayım. Facebook’u açan, imzayı da atsın.”', to: 'i4', set: 'sahit_sen', guven: { nebahat: +1 }, adim: 'r9_kina.sahit' }] },

    i4: { set: 'ev', mood: 'gece', on: ['haluk', 'baris', 'husnu', 'gonul?dilekce_sakla'], son: true, lines: [
      [N, 'Baban gözlerini kırpıştırıyor. “Ben mi?” diyor. Annen dirseğiyle dürtüyor: “Sen tabii Necati. Kim olacak?”', 'sahit_baba'],
      [N, 'Gönül Hala elini ağzına götürüp ağlamaya başlıyor. Babaannen kollarını açıyor; Gönül Hala annesine sarılıyor.', 'sahit_gonul'],
      [N, 'Babaannen gülümsüyor. “Sen başlattın, sen bitireceksin” diyor. Baban omzuna bir kez vuruyor; gümrük memuru usulü.', 'sahit_sen'],
      [N, 'Gece ikiyi geçiyor. Kapıda Haluk Bey beliriyor; elinde telefonu, yüzü bembeyaz.'],
      [N, 'Ekranda nikâh memuru Fikret Bey’den bir mesaj var: “Yarınki nikâh için iki dilekçe aldım. Biri gelin, biri damat hakkında. Damadın raporu da masada olmalı.”'],
      ['haluk', 'Ben yazdım. Cunda’da, öfkeyle. Sonra geri çekmeyi unuttum. Barış, ben…'],
      ['baris', 'Dedemin aklı hakkında. Baba, dedem bugün kahvehanede okeyde dört el üst üste kazandı.'],
      [N, 'Gönül Hala bunu duyunca çantasının iç cebine elini atıyor; Turan Amca’nın vasi dilekçesi hâlâ orada.', 'dilekce_sakla'],
      ['gonul', 'Fikret Bey’e yarın iki kâğıt göstereceğim. Biri bu. Herkes görsün kim neyi kimin hakkında yazdı.', 'dilekce_sakla'],
      [N, 'Hüsnü sedirde oturuyor, kınalı avucuna bakıyor. Sonra başını kaldırıp sana bakıyor; bir kaptanın fırtına öncesi bakışıyla.'],
      ['husnu', 'Yarın on birde ben o ağacın altında olacağım. Raporla ya da raporsuz. Elli dokuz yıl bekledim. Bir saat daha beklemem.'],
      [N, 'Haluk Bey birkaç saat önce babasını tıraş etmişti. Şimdi aynı babanın aklı hakkında yazdığı dilekçeye bakıyor.', 'tiras_haluk'],
      [N, 'Barış kapıdan çıkıp avluya iniyor. Haluk Bey arkasından bakıyor; telefonun ekranı elinde yanıp sönüyor.'],
      [N, 'Fikret Bey saat on birde gelecek. İki rapor isteyecek. Birinin raporu var, ötekinin yok.', 'rapor_temiz'],
      [N, 'Fikret Bey saat on birde gelecek. İki rapor isteyecek. Babaanneninki bile bayramdan sonraya kaldı.', 'rapor_supheli']],
      gelecek: 'Nikâh sabahı: raporsuz bir damat, belki pişman bir oğul, bir sandalye ve altı yüz yaşında bir ağacın altında elli dokuz yıllık bir “evet”.' }
  }
};
