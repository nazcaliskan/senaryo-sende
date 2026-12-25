import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 3: "Perde Açılırken"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Cumartesi. Anneannenin son iki kuralı (ikiz fincanlar; cezvenin kahvesi soğuyana kadar cezvenindir). Saat beşte yokuşta Ece
// taşınacağını söyler. Gösteride salon yalnızca Defne'yi dinler; gösteri durdurulur; kuliste Defne'nin dileği kurumuş.
// Kese ve termos geri gelir. Yeşil kapının önünde iki fincan, iki eski arkadaş; siyah bir araba ve Lâl Hanım.
// Mekânlar: oda, sokak, gazino (konferans salonu, kulis), bahce (Nermin'in bahçesi, gece).
// Okunan önceki bayraklar: k1_ece_*, k1_dilek_*, k2_anne_*, k2_ece_*.
// Büyük kararlar:
//   k3_ece_gitme / k3_ece_git          Ece taşınacağını söyleyince (c2)
//   k3_defne_ortak / k3_defne_zorla    kuliste Defne'den kese ve termosu nasıl alırsın (c5)
// Küçük bayraklar: anne_geliyor; isik_kesti / yazi_perdede / alarm (bu bölümde okunur).
// Mini oyunlar: f3sira program (sıra) · f3ara perde arkası (ara) · c4 süreli karar.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] }
};

export const bolum3 = {
  start: 'f3soguk',
  onceki: [
    ['Anneannen 1974’te “Nermin hiç gitmesin” dediğini anlattı. O gece “özür” kelimesini kaybetti.'],
    ['Anneanneni dinledin ve ona sarıldın.', 'k2_anne_saril'],
    ['Anneannene kızdın.', 'k2_anne_kiz'],
    ['Ece için ikinci dileği tuttun. Artık onun adını söyleyemiyorsun.', 'k2_ece_dile'],
    ['Ece için dilek tutmadın. Şarkıyı kendi sesiyle söyleyecek.', 'k2_ece_dileme'],
    ['Provada ışıklar yarım saniye söndü. Cezve çantandan kayboldu.']],
  gorevler: [
    { id: 'f3_perde', ad: 'Perde açılmadan', alt: 'Defne’nin dileği bu akşam yedide tutulacak. Cezveyi, keseyi ve Ece’nin şarkısını kurtar.',
      adimlar: [{ id: 'kural', ad: 'Anneannenin son kurallarını öğren' }, { id: 'ece', ad: 'Saat beşte Ece’yi dinle' }, { id: 'program', ad: 'Programı sırala' },
        { id: 'perde', ad: 'Perdenin arkasını tara' }, { id: 'kese', ad: 'Keseyi geri al' }],
      gerek: 4,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor · ipucu: kahve soğuyana kadar cezvenindir.' } }],
  nodes: {
    f3soguk: { set: 'gazino', mood: 'gergin', soguk: true, lines: [
      [N, 'Perde açılıyor. Salonda üç yüz kişi var.'],
      [N, 'Sahnede bir kız konuşuyor ve üç yüz kişi yalnızca onu duyuyor. Koro şarkı söylüyor, kimse duymuyor.'],
      [N, 'Kulisin karanlığında biri bir fincanı ters çeviriyor. Telve kıpırdamıyor.']],
      next: 'c1' },

    c1: { set: 'oda', mood: 'safak', bolum: 'Bölüm 3 · Perde Açılırken', on: ['anne'], lines: [
      [N, 'Cumartesi sabahı. Anneannen gece hiç uyumamış; mutfakta, boş kesenin başında oturuyor.'],
      [N, 'Önünde iki tabak var. Birinde dokuz zeytin çekirdeği. Ötekinde yalnızca senin fincanın.'],
      ['anne', 'Cezveyi Defne aldı. Biliyorum. Nermin’in torunu.'],
      ['anne', 'Kızma ona. Elli yıl önce ben de bir şey aldım, sormadan.', 'k2_anne_saril'],
      ['anne', 'Kızgınsın, biliyorum. Bana da kız, ona da. Ama önce beni dinle.', 'k2_anne_kiz'],
      [N, 'Gözlüğünü hırkasının ucuyla siliyor. Bu sefer uzun uzun.'],
      ['anne', 'İki kuralı daha var. Kurumuş bir dilek ancak şöyle çözülür: iki ikiz fincan, aynı cezvenin kahvesiyle doldurulur. Dileğin kelimeleri söylenir. İkisi aynı anda ters çevrilir.'],
      ['anne', 'Bir de cezvede pişen kahve soğuyana kadar cezvenindir. Termosa koyarsan termosta ne kadar kahve varsa o kadar dilek taşırsın.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Defne mi?!', y: 0, cevap: 'Defne. Biliyorum.' }, { t: '(sus)', y: 0 }, { t: 'Nereden biliyorsun?', y: 1, cevap: 'Bakır kokusu onun evinden geliyor.' }] }],
      next: 'c1b' },

    c1b: { set: 'oda', mood: 'safak', on: ['anne'], soru: 'Anneanneni gösteriye çağıracak mısın?', adim: 'f3_perde.kural', lines: [
      [N, 'Telefonun titriyor. Defne: “Saat yedide perde açılıyor. Bu kişi ön sırada bir koltuk ayırdı. Senin için. Anneannen için de.”'],
      [N, 'Anneannen mesajı okumuyor, ama yüzünden okuduğunu anlıyorsun.'],
      ['anne', 'Ben o salona elli yıldır girmedim. O sahnede şarkı yarım kaldı.'],
      [N, 'Pencereden yokuşa bakıyor. Yeşil kapının önünde, hasır sandalyede biri oturuyor. Bu kadar uzaktan bile mavi bir örgü seçiliyor.']],
      ipucu: 'Elli yıldır yokuştan inmeyen biri bu akşam bir salona girebilir mi?',
      choices: [
        { t: '“Gel anneanne. Yanımda otur.”', to: 'c1c', set: 'anne_geliyor', guven: { anne: +1 } },
        { t: '“Sen evde kal. Ben hallederim.”', to: 'c1c', guven: { anne: -1 }, set: 'tek_basina' }] },

    c1c: { set: 'oda', mood: 'safak', on: ['anne'], lines: [
      ['anne', 'Gelirim. Ama arka sırada otururum. Ön sıra Nermin’indi.', 'anne_geliyor'],
      [N, 'Anneannen dolaptan eski bir ayakkabı çıkarıyor. Tozunu hırkasının koluyla siliyor.', 'anne_geliyor'],
      ['anne', 'Peki. Ben buradan dinlerim. Bu evden her şey duyulur.', 'tek_basina'],
      [N, 'Anneannen radyoyu açıyor. Nakarat başlıyor. Bu sefer sesi kısmıyor, sonuna kadar dinliyor.', 'tek_basina'],
      [N, 'Öğle olmadan kapı çalıyor. Kaan. Elinde bir poşet simit, yakası yine içe kıvrık.']],
      next: 'c1d' },

    c1d: { set: 'sokak', on: ['kaan'], soru: 'Kaan’a ne diyeceksin?', lines: [
      ['kaan', 'Defne’ye gittim. Kapıyı açmadı. Cezve onda, biliyorum. Ben de bilmiyordum, yemin ederim.'],
      [N, 'Boncuk saat yönünde dönüyor. Kaan bunu fark edip elini cebine sokuyor.'],
      ['kaan', 'Babaannem dün gece hiç uyumadı. Pencereden yokuşu seyretti. Saniye Hanım’ın ışığı yanıyormuş, o da biliyormuş.'],
      [N, 'Simit poşetini uzatıyor. İçinde iki simit var; birinin ortası koparılmış.'],
      ['kaan', 'Bu akşam ön sırada olacağım. Defne bir şey yaparsa, ben de bir şey yaparım. Ne yapacağımı bilmiyorum ama.'],
      [N, 'Kapının arkasından anneannenin terlik sesi geliyor. Duruyor. Dinliyor.'],
      ['kaan', 'Bir de... dün akşam ışıklar söndüğünde çantana uzanan ben değildim. Bunu bil.'],
      [N, 'Neden bunu söylüyor? Kimse ona sormadı.']],
      ipucu: 'Kaan bir şeyi söylemeden önce söylüyor. Bu bazen itiraftır.',
      choices: [
        { t: '“Kimse sana sormadı, Kaan.”', to: 'c1e', guven: { kaan: -1 }, set: 'kaan_sustu3' },
        { t: '“Biliyorum. Akşam yanımda otur.”', to: 'c1e', guven: { kaan: +1 } }] },

    c1e: { set: 'sokak', on: ['kaan'], lines: [
      [N, 'Kaan’ın kulakları kızarıyor. Bir şey söyleyecek, vazgeçiyor. “Haklısın” diyor ve yokuştan iniyor.', 'kaan_sustu3'],
      [N, 'Kaan gülümsüyor. İlk defa boncuk duruyor. “Ön sırada, yanında” diyor ve yokuştan iniyor.', '!kaan_sustu3'],
      [N, 'Öğleden sonra Kaan’dan bir mesaj geliyor: “Saat beşte Ece seni yokuşta bekliyormuş. Bana da sordu nerede olduğunu.”']],
      next: 'f3not' },

    // Eklenen sahne (gizem): kapının altından gümüş mürekkepli bir not.
    f3not: { set: 'oda', on: ['anne'], soru: 'Notu anneannene gösterecek misin?', lines: [
      [N, 'Kaan gittikten sonra kapının altında katlanmış bir kâğıt buluyorsun. Az önce orada yoktu, zil de çalmadı.'],
      [N, 'Kâğıtta tek satır var, gümüş mürekkeple, eğik ve sivri bir el yazısıyla: “Bu akşam bütün salon tek bir kişiyi dinleyecek. Sen dinleme.”'],
      [N, 'Mürekkep hâlâ ıslak. Parmağının ucu gümüşe boyanıyor.'],
      ['anne', 'Kim geldi kapıya? Ayak sesi duydum.'],
      [N, 'Terlik sesi mutfaktan koridora doğru geliyor.']],
      ipucu: 'Bu yazıyı tanıyan biri olabilir. Ya da tanımak onu korkutabilir.',
      choices: [
        { t: 'Notu anneanneme göster.', to: 'f3not2', set: 'f3_not_anne', guven: { anne: +1 } },
        { t: 'Notu cebine koy. “Kimse yok, anneanne.”', to: 'f3not2', set: 'f3_not_cep' }] },

    f3not2: { set: 'oda', on: ['anne'], lines: [
      [N, 'Anneannen kâğıdı gözlüğünün altından okuyor. Mürekkebe dokunmamak için kenarından tutuyor.', 'f3_not_anne'],
      ['anne', 'Bu el yazısını bir yerden biliyorum. Nereden, çıkaramıyorum. Elli yıl çok uzun.', 'f3_not_anne'],
      [N, 'Kâğıdı katlayıp cebine geri koyuyor. “Atma” diyor. “Bir gün lazım olur.”', 'f3_not_anne'],
      [N, 'Anneannen kapıya bakıyor, sonra sana. Hiçbir şey sormuyor ama kapıyı iki kere kilitliyor.', 'f3_not_cep'],
      [N, 'Cebindeki kâğıt bütün gün olduğundan ağır geliyor.', 'f3_not_cep']],
      next: 'c2' },

    c2: { set: 'sokak', on: ['ece'], soru: 'Ece taşınıyor. Ona ne diyeceksin?', adim: 'f3_perde.ece', lines: [
      [N, 'Saat beş. Ece yokuşun başında, annesinin lacivert elbisesini giymiş. Elbise ona biraz büyük; yakasındaki düğmelerden biri eksik, yerine çengelli iğne takılmış.'],
      ['ece', 'Gösteriden önce söylemem lazım. Sonra cesaretim kalmaz.'],
      ['ece', 'Taşınıyoruz. İzmir’e. Babamın işi orada. Pazar sabahı kamyonet geliyor. Yarın.'],
      [N, 'Biliyordun. Fincan sana o gece söylemişti. Ama Ece’nin ağzından duymak başka.', 'k1_dilek_sinav'],
      [N, 'Adını söyleyip ona sarılmak istiyorsun. Ad gelmiyor. Yalnızca “Sen” diyorsun.', 'k2_ece_dile'],
      ['ece', 'Deniz gören bir oda varmış. Annem fotoğrafını attı. Ben bakamadım.'],
      [N, 'Ece elbisenin çengelli iğnesini açıp kapatıyor. Gözleri senin gözlerinde. Bir şey bekliyor. Belki bir cümle. Belki bir izin.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Ne?', y: 0, cevap: 'İzmir. Duydun.' }, { t: '(sarıl)', y: 1 }] }],
      ipucu: 'Ece bir şey bekliyor. Söyleyeceğin şey bir dilek gibi kalabilir.',
      choices: [
        { t: '“Gitme.”', to: 'c2b', set: 'k3_ece_gitme', guven: { ece: +1 },
          buyuk: 'Ece’ye “Gitme” dedin. Bu kelime onunla birlikte bir yere gidecek.' },
        { t: '“Git. Deniz gören odaya. Ben buradayım, her pazar.”', to: 'c2b', set: 'k3_ece_git', guven: { ece: +1 },
          buyuk: 'Ece’ye “Git” dedin. Gitmesine sen izin verdin.' }] },

    c2b: { set: 'sokak', on: ['ece'], lines: [
      [N, 'Ece bir an hiç kıpırdamıyor. Sonra gülüyor; gülerken ağlıyor.', 'k3_ece_gitme'],
      ['ece', 'Bunu bir kere söylemen yetiyordu. Bir kere. Tamam.', 'k3_ece_gitme'],
      [N, 'Ece burnunu çekiyor. Başını sallıyor ama gözlerini kaçırıyor.', 'k3_ece_git'],
      ['ece', 'Her pazar. Saat on birde. İki kısa bir uzun. Söz mü?', 'k3_ece_git'],
      [N, 'Sonra telefonuna bakıyor. Bir mesaj var, okumadan cebine sokuyor.'],
      ['ece', 'Kulise erken gitmem lazım. Sesimi ısıtacağım. Sen salonda ol, tamam mı?'],
      [N, 'Yokuştan aşağı iniyor. Okula değil, sahil yoluna doğru. Arkasından seslenmek istiyorsun; kalabalığın içinde kayboluyor.'],
      [N, 'Kaldırımda bir şey parlıyor: elbisenin eksik düğmesi. Cebine koyuyorsun.']],
      next: 'f3ecanne' },

    // Eklenen sahne (komplikasyon): Ece'nin annesi arıyor.
    f3ecanne: { set: 'sokak', on: [], soru: 'Ece’nin annesine ne diyeceksin?', lines: [
      [N, 'Telefonun çalıyor. Ece’nin annesi. Arkasından koli bandının cırtlak sesi geliyor.'],
      [N, 'Ece’nin telefonu kapalıymış. Kamyonetçi aramış, saatler karışmış, Ece’nin hemen eve gelip kendi kolisini bantlaması lazımmış.'],
      [N, 'Ece cezveyi biliyor. Bu saatte bir fincana bir şey söylemeye gidiyor olabilir.', 'k1_ece_anlat'],
      [N, 'Ece yokuştan inerken telefonuna bakıp okumadığı o mesajı cebine sokmuştu.']],
      ipucu: 'Ece’yi korursan yalnız kalır. Söylersen birileri peşine düşer.',
      choices: [
        { t: '“Benimle, sesini ısıtıyor. Gösteriden sonra gelir.”', to: 'c2c', set: 'f3_ece_ortu' },
        { t: '“Sahil yoluna indi. Ben bulurum.”', to: 'c2c', guven: { ece: -1 } }] },

    c2c: { set: 'sokak', on: [], soru: 'Ece’nin peşinden gidecek misin?', lines: [
      [N, 'Sahil yolu kalabalık. Ece’nin lacivert elbisesi bir an simitçinin arabasının arkasında görünüyor, sonra kayboluyor.'],
      [N, 'Saat beşi on geçiyor. Gösteriye iki saat var. Kulise gideceğini söylemişti.'],
      [N, 'Köşede, sahil yolunun çarşıya döndüğü yerde camında köpük bulutu çizili küçük bir kafe var. Ece’nin elbisesinin eteği kapıdan içeri kayıyor.'],
      [N, 'Kafenin camından içerisi görünmüyor. Yalnızca rafların ışıltısı. Yüzlerce fincan.'],
      [N, 'Telefonun titriyor. Defne: “Altıda kulisteyim. Bu kişi seni bekliyor. Cezven de.”']],
      ipucu: 'Bir yanda Ece, bir yanda cezven. İkisine birden yetişemezsin.',
      choices: [
        { t: 'Kafeye yürü, camdan bak.', to: 'c2d', guven: { ece: +1 }, set: 'kopuk_gordu' },
        { t: 'Okula koş. Cezveyi Defne’den almak lazım.', to: 'f3sira', guven: { defne: +1 } }] },

    c2d: { set: 'sokak', on: [], lines: [
      [N, 'Camın arkasında Ece bir masada tek başına oturuyor. Önünde küçük bir fincan.'],
      [N, 'Tezgâhın arkasında kıvırcık saçlı bir çocuk, kızıl kahverengi önlüğüyle bir cezveyi ateşten alıyor. Cezvenin sapında kırmızı bir kurdele var.'],
      [N, 'Ece fincana eğiliyor. Dudakları kıpırdıyor. Ne dediğini duyamıyorsun.'],
      [N, 'Kapıya uzanıyorsun ama Ece kalkıyor, arka kapıdan çıkıyor. Duvardaki saat on biri yedi geçe durmuş.'],
      [N, 'Ece bir şey diledi. Neyi dilediğini bilmiyorsun. Saat beşi on bir geçiyor.']],
      next: 'f3sira' },

    // Mini oyun (sıra): Defne'nin programı.
    f3sira: { set: 'gazino', lines: [
      [N, 'Saat yediye çeyrek var. Salonun kapısında Defne’nin elle yazdığı program asılı. Kronometreyle çizilmiş gibi düzgün.'],
      [N, 'Defne’nin dileği programın neresinde tutulacak? Sırayı bilirsen zamanı bilirsin.']],
      ipucu: 'Sunucu her şeyi açar ve kapatır. Kapanış her zaman en sonda.',
      oyun: { tur: 'sira', soru: 'Bu akşamın programını sırala.', hata: 3,
        kartlar: ['Sunucunun açılış konuşması', 'Koro', 'Şiir dinletisi', 'Skeç', 'Kapanış şarkısı'] },
      choices: [
        { t: 'Programı ezberledin.', to: 'f3papyon', sonuc: 'dogru', adim: 'f3_perde.program', set: 'program_bildi' },
        { t: 'Programa göz gezdirdin.', to: 'f3papyon', guven: { defne: -1 } }] },

    // Eklenen sahne (yan karakter): korodaki çocuğun kopan papyonu.
    f3papyon: { set: 'gazino', on: [], soru: 'Çocuğa yardım edecek misin?', lines: [
      [N, 'Salon kapısının dibinde koro kıyafetli küçük bir oğlan basamağa oturmuş ağlıyor. Papyonu elinde, lastiği kopmuş.'],
      [N, 'Annesi işten çıkamamış, öğretmeni sahnede. Papyonsuz çıkarsa onu en arkaya koyacaklarmış; en arkadan da annesine gelecek videoda görünmezmiş.'],
      [N, 'İçeriden Kaan el sallıyor. Perdenin açılmasına beş dakika var ve Defne kulise girdi bile.'],
      [N, 'Cebinde sınav kâğıtlarından kalma bir ataş var.']],
      ipucu: 'Beş dakika ya bir çocuğa yeter ya bir cezveye.',
      choices: [
        { t: 'Diz çök, papyonu ataşla tuttur.', to: 'c3', set: 'f3_papyon' },
        { t: 'Ataşı çocuğa ver, Kaan’ın yanına koş.', to: 'c3', guven: { kaan: +1 } }] },

    c3: { set: 'gazino', mood: 'gergin', on: ['defne', 'kaan', 'anne?anne_geliyor'], lines: [
      [N, 'Saat yedi. Perde açılıyor. Defne sahnenin ortasında, bordo kurdelesi saçında, elinde mikrofon.'],
      [N, 'Kaan ön sırada. Seni görünce yanındaki koltuktan çantasını alıyor.'],
      [N, 'Cebindeki not aklına geliyor: “Sen dinleme.” Ama Defne mikrofona eğilince onu dinlememek elinde değil.'],
      ['defne', 'İyi akşamlar. Bu kişi bu gece sizin sunucunuz.'],
      [N, 'Salon susuyor. Ama sıradan bir susma değil. Üç yüz kişinin başı aynı anda Defne’ye dönüyor, aynı anda kalıyor.'],
      [N, 'Koro sahneye çıkıyor ve söylemeye başlıyor. Ağızlar açılıyor, kapanıyor. Ses yok. Salon yalnızca Defne’nin nefesini duyuyor.'],
      ['kaan', 'Dileğini tuttu. Kelimesi kelimesine. Herkes yalnızca onu dinliyor.'],
      [N, 'Kaan’ın sesini duyuyorsun, çünkü Defne şu an susuyor. Defne ağzını açınca Kaan’ın sesi de gidiyor.'],
      [N, 'Anneannen en arka sırada, kapının yanında oturuyor. Ellerini dizinin üstünde kenetlemiş.', 'anne_geliyor']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Nasıl durduracağız?', y: 0, cevap: 'Bilmiyorum. Perdenin arkasına bak.' }, { t: '(Defne’ye bak)', y: 0 }] }],
      next: 'c3b' },

    c3b: { set: 'gazino', mood: 'gergin', on: ['defne', 'kaan'], lines: [
      [N, 'Şiir dinletisinde çocuklar mikrofona eğilip sessizce ağlıyor. Skeçte bir çocuk düşüyor ve kimse gülmüyor; düşüşü duyan yok.'],
      [N, 'Ardından kapanış geliyor. Ece mikrofonun önünde değil. Salonda yok.'],
      [N, 'Defne mikrofona “Kapanış şarkısı” diyor. Kendi sesi salonda çınlıyor. Elindeki kâğıtta Ece’nin adı yazıyor; Defne kâğıda bakıyor, sonra boş mikrofona.'],
      [N, 'Kronometreye bakıyorsun. Kapanıştan önce dört dakika var. Ece dört dakika istemişti.', 'program_bildi'],
      ['kaan', 'Ece nerede? Saat beşte yokuştaydı.'],
      [N, 'Defne kulise doğru dönüyor. Yüzü bembeyaz. Dileğin ne kadar büyük olduğunu şimdi anlamış gibi.'],
      [N, 'Arka sırada anneannen başını eğmiş. Dudakları kıpırdıyor; bir şarkının sözlerini sayıyor gibi.', 'anne_geliyor'],
      [N, 'Kaan sana dönüp perdenin arkasını gösteriyor. Sesi duyulmuyor ama ne dediği belli: “Git.”']],
      next: 'f3ara' },

    // Mini oyun (ara): perde arkası.
    f3ara: { set: 'gazino', lines: [
      [N, 'Perdenin arkası karanlık. Halatlar, kartondan bir ay, eski dekorlar. Bir yerden bu salonu susturman lazım.']],
      ipucu: 'Bir dileği durduramazsın. Ama dinleyenleri başka bir şeye çevirebilirsin.',
      oyun: { tur: 'ara', soru: 'Perde arkasında salonu Defne’den ayıracak bir şey bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'duvar', ad: 'Sigorta panosu', t: 'Sahne perdesinin arkasında gri bir pano. Ana şalter en üstte. Bu salonun bütün ışığı burada.' },
          { yer: 'mum', ad: 'Projeksiyon', t: 'Sahne ışıklarının yanında bir projeksiyon makinesi. Kablosu bağlı. Perdeye yazı yansıtabilir.' },
          { yer: 'sandalye', ad: 'Yangın alarmı', t: 'Basamakların yanında kırmızı bir kutu: “Yangında camı kırınız.”' },
          { yer: 'ortu', ad: 'Sahne', bos: true, t: 'Sahnenin kenarında koronun unuttuğu nota kâğıtları.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede beyaz tebeşirle sahne işaretleri. Biri tam ortada: D.' }],
        sonucMetni: { tamam: 'Bir şalter, bir projektör, bir alarm. Üç kapı, ama birini açabilirsin.', eksik: 'Karanlıkta bir halat ayağına dolanıyor. Vakit daralıyor.' } },
      choices: [
        { t: 'Perdenin arkasını taradın.', to: 'c4', sonuc: 'tamam', adim: 'f3_perde.perde', set: 'perde_tarandi' },
        { t: 'Karanlıkta el yordamıyla ilerledin.', to: 'c4', guven: { kaan: +1 } }] },

    c4: { set: 'gazino', mood: 'gergin', on: ['defne'], sure: 10, soru: 'Salonu nasıl susturacaksın?', lines: [
      [N, 'Defne sahnenin ortasında yeniden konuşmaya başlıyor. “Bu kişi...” diyor ve salon nefesini tutuyor.'],
      [N, 'Elinin altında şalter, projeksiyonun düğmesi ve alarmın camı var. Hepsi birden yetişmez.']],
      ipucu: 'Işık, yazı ya da gürültü. Hangisi bir dileğin sesini bastırır?',
      choices: [
        { t: 'Şalteri indir.', to: 'c4b', set: 'isik_kesti', guven: { kaan: +1 } },
        { t: 'Perdeye yaz: “Kapanışı Ece söyleyecek.”', to: 'c4b', set: 'yazi_perdede', guven: { ece: +1 } },
        { t: 'Alarmın camını kır.', to: 'c4b', set: 'alarm', varsayilan: true, guven: { defne: -1 } }] },

    c4b: { set: 'gazino', mood: 'gece', on: ['defne'], lines: [
      [N, 'Salon kapkaranlık oluyor. Üç yüz kişi aynı anda Defne’den kopuyor; biri öksürüyor, biri gülüyor, koro birden şarkının ortasından sesli devam ediyor.', 'isik_kesti'],
      [N, 'Perdede kocaman harfler beliriyor: “Kapanışı Ece söyleyecek.” Salon okuyor. Okumak, dinlemek değil. Bakışlar Defne’den kayıyor.', 'yazi_perdede'],
      [N, 'Alarm çalıyor ve üç yüz kişi Defne’yi bırakıp kapılara koşuyor. Kimse yanmıyor. Herkes birbirine bağırıyor, herkes duyuluyor.', 'alarm'],
      [N, 'Koronun en önünde ataşlı papyonuyla o küçük oğlan var. Herkesten yüksek söylüyor.', 'f3_papyon'],
      [N, 'Papyonu kendi takmaya çalışmış çocuk; boynunda yamuk duruyor. Yine de en önde, bağıra bağıra söylüyor.', '!f3_papyon'],
      [N, 'Müdür yardımcısı mikrofonu alıp gösterinin durdurulduğunu söylüyor. On beş dakika ara.'],
      [N, 'Salon uğulduyor. İnsanlar birbirine ne olduğunu soruyor; kimse cevap veremiyor, ama herkes birbirini duyuyor.'],
      [N, 'Defne kulise kaçıyor. Arkasından gidiyorsun.']],
      next: 'c5' },

    c5: { set: 'gazino', on: ['defne', 'kaan'], soru: 'Defne’den keseyi nasıl alacaksın?', lines: [
      [N, 'Kulisteki aynanın önünde Defne oturuyor. Mineli fincan elinde, ters çevrilmiş. Tabağın üstünde telve kıpırdamıyor.'],
      ['defne', 'Çevirdim. Hemen çevirdim. Kurumuştu.'],
      [N, 'Masada bakır cezve, yanında senin kesen ve gümüş kapaklı bir termos duruyor. Termostan buhar sızıyor.'],
      ['defne', 'Bu kişi bir kere dinlenmek istedi. Bir kere bakılsın istedi. Herkes baktı. Babaannem yine pencereye baktı.'],
      [N, '“Ben” diyemiyor. Bunu her cümlesinde sen de duyuyorsun. Dileğin bedeli oymuş: en çok söylediği kelime.'],
      [N, 'Kaan kapıda duruyor. Kuzenine bir adım atıyor, sonra duruyor.'],
      ['kaan', 'Defne. Ver şunu. Lütfen.'],
      [N, 'Defne termosa uzanıyor. Kesenin ipini parmağına dolamış.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Neden yaptın?', y: 0, cevap: 'Bir kere bakılsın diye.' }, { t: '(yanına diz çök)', y: 1 }, { t: 'Ver onu!', y: -1, cevap: 'Al. Al hepsini.' }] }],
      ipucu: 'Defne’nin elinde cezven var ama gözünde başka bir şey. Hangisini alacaksın?',
      choices: [
        { t: 'Yanına otur: “Birlikte çözelim. Dileğin de, benimki de.”', to: 'c5b', set: ['k3_defne_ortak', 'fincan_bizde'], adim: 'f3_perde.kese', guven: { defne: +2 },
          buyuk: 'Defne’ye ortaklık teklif ettin. Kese elinizde, ama ikinizin.' },
        { t: 'Keseyi ve termosu elinden çek al.', to: 'c5b', set: ['k3_defne_zorla', 'fincan_bizde'], adim: 'f3_perde.kese', guven: { defne: -2, kaan: -1 },
          buyuk: 'Keseyi ve termosu Defne’nin elinden zorla aldın.' }] },

    c5b: { set: 'gazino', on: ['defne', 'kaan'], lines: [
      [N, 'Defne bir süre sana bakıyor. Sonra ipi parmağından çözüyor ve keseyi ikinizin arasına, masaya bırakıyor.', 'k3_defne_ortak'],
      ['defne', 'Ortak. Peki. Bu kişi daha önce hiç kimseyle ortak olmadı.', 'k3_defne_ortak'],
      [N, 'Termosu çekiyorsun. Defne bırakmıyor, sonra bırakıyor. Kesenin ipi parmağını kesiyor; bir damla kan.', 'k3_defne_zorla'],
      ['defne', 'Al. Zaten senin. Hep birinin.', 'k3_defne_zorla'],
      [N, 'Cezveyi eline alıyorsun. Ilık. İçinde hâlâ kahvenin kokusu var.'],
      ['kaan', 'Termosta kahve var. Cezvenin kahvesi. Soğumadan...'],
      [N, 'Anneannenin kuralı aklında: kahve soğuyana kadar cezvenindir. Termosun kapağına elini koyuyorsun. Sıcak.']],
      next: 'c5c' },

    c5c: { set: 'gazino', on: ['defne'], soru: 'Defne’ye ne diyeceksin?', lines: [
      [N, 'Defne aynanın kenarına sıkıştırılmış bir fotoğrafı çekip alıyor. Küçük bir kız, bahçede, limon ağacının altında. Arkasında pencereye bakan yaşlı bir kadın.'],
      ['defne', 'Dolabımda dururdu. Arkasına yazmıştım: Bir gün bana da bakacak.'],
      ['defne', 'Yedi yaşındaydım. Babaannem pencereye bakıyordu. Hep bakıyor. Yokuşun başına.'],
      [N, 'Yokuşun başı senin evin. Anneannenin penceresi.'],
      ['defne', 'Bu kişi bir gün kendinden “ben” diye söz edebilecek mi? Sen biliyor musun?'],
      [N, 'Fotoğrafı sana uzatmıyor, ama saklamıyor da. Aynada ikinizin yüzü yan yana.']],
      ipucu: 'Defne kendi bedelini soruyor. Ona umut da verebilirsin, gerçeği de.',
      choices: [
        { t: '“Bir yolu vardır. Birlikte buluruz.”', to: 'c6', guven: { defne: +1 }, set: 'defneye_umut' },
        { t: '“Bilmiyorum. Önce Ece’nin şarkısı.”', to: 'c6', guven: { ece: +1 } }] },

    c6: { set: 'gazino', on: ['ece', 'defne', 'kaan'], lines: [
      [N, 'Arada kulis kapısı açılıyor. Ece içeri giriyor. Gözleri kıpkırmızı, saçları rüzgârdan dağılmış.'],
      ['ece', 'Neredeydim, sorma. Sahil yolunda yürüdüm. Bir kafede oturdum. Sonra döndüm.'],
      [N, 'Ece telefonunu açıyor. Annesinden on iki cevapsız arama ama tek bir kızgın mesaj yok. Sana bakıp “Sağ ol” diyor, başka bir şey demiyor.', 'f3_ece_ortu'],
      [N, 'Ece telefonunu açıyor. Annesinin mesajı: “Arkadaşın söyledi, sahildeymişsin. Gösteriden sonra konuşacağız.” Ece telefonu ters çevirip masaya koyuyor.', '!f3_ece_ortu'],
      [N, 'Ece’nin üstünden kahve kokusu geliyor. Ama bakır değil. Başka, keskin, eski bir koku.'],
      [N, 'Defne başını kaldırıp Ece’ye bakıyor. Sonra mikrofonu ona uzatıyor.'],
      ['defne', 'Kapanış. Senin. Dört dakika değil. Ne kadar istersen.'],
      [N, 'Ece mikrofonu alıyor. Sana bakıyor.']],
      next: 'c6b' },

    c6b: { set: 'gazino', on: ['ece'], soru: 'Ece sahnede. Ne yapacaksın?', lines: [
      [N, 'Gösteri yeniden başlıyor. Defne sahnenin kenarında, sesi gitmiş gibi susuyor. Salon artık herkesi duyuyor.'],
      [N, 'Ece ilk notayı veriyor. Elleri titremiyor. Mikrofonu iki eliyle değil, tek eliyle tutuyor.', 'k2_ece_dile'],
      [N, 'Ece’nin elleri titriyor. Mikrofonu iki eliyle tutuyor ve titremeyi saklamıyor.', 'k2_ece_dileme'],
      [N, 'Sesi altın gibi. Salonun camları ince ince titriyor.', 'k1_dilek_ses'],
      [N, 'Yüksek yere geliyor. Gözleri salonda seni arıyor ve buluyor.', 'k3_ece_gitme'],
      [N, 'Yüksek yere geliyor. Gözlerini kapatıyor. Kimseye bakmıyor.', 'k3_ece_git'],
      [N, 'Anneannen arka sırada ayağa kalkıyor. Dudakları nakarata eşlik ediyor.', 'anne_geliyor']],
      ipucu: 'Ece en zor yerde. Ona nasıl eşlik edeceğine sen karar ver.',
      choices: [
        { t: 'Masaya vur: iki kısa, bir uzun.', to: 'c6c', guven: { ece: +1 } },
        { t: 'Sessizce dinle. Bu şarkı onun.', to: 'c6c', guven: { ece: +1, defne: +1 }, set: 'sessiz_dinle' }] },

    c6c: { set: 'gazino', on: ['ece'], lines: [
      [N, 'Yüksek yerde sesi çatlıyor. Ece durmuyor. Çatlağın içinden geçip devam ediyor ve salon ayağa kalkıyor.'],
      [N, 'Defne’nin gözleri yaşlı. Sessizce alkışlıyor; tek eliyle, öbür elini dizinin üstüne kapatarak.', 'sessiz_dinle'],
      [N, 'Ece sahneden iniyor, sana sarılıyor ve kulağına “Yarın” diyor. Neyin yarın olduğunu söylemiyor.'],
      [N, 'Kaan termosu koltuğunun altına sıkıştırıyor. “Yokuş” diyor. “Babaannem bahçede bekliyor.”']],
      next: 'f3mudur' },

    // Eklenen sahne (gündelik komedi): müdür yardımcısı termosu açtırmak istiyor.
    f3mudur: { set: 'gazino', on: ['kaan'], soru: 'Müdür yardımcısına ne diyeceksin?', lines: [
      [N, 'Kulis koridorunda müdür yardımcısı önünüzü kesiyor. Elinde telsiz, alnı terden parlıyor.'],
      [N, 'Şalterle oynayanı, alarmı çalanı, ses sistemini bozanı arıyor. Gözü Kaan’ın koltuğunun altındaki termosa takılıyor.'],
      [N, 'Kuliste çay ocağı kullanmak yasakmış. Termosu açıp içine bakmak istiyor.'],
      ['kaan', 'Hocam, o şey...'],
      [N, 'Kaan’ın sesi inceliyor. Boncuk saat yönünde dönmeye başladı bile.']],
      ipucu: 'Kapak açılırsa buhar kaçar. Ama yalan da bir kelimedir.',
      choices: [
        { t: '“Anneannemin ilacı. Sıcak içmesi lazım.”', to: 'f3mudur2', set: 'f3_ilac' },
        { t: '“Kahve. Açmadan koklayın isterseniz.”', to: 'f3mudur2', guven: { kaan: +1 } }] },

    f3mudur2: { set: 'gazino', on: ['kaan'], lines: [
      [N, 'Müdür yardımcısı bir sana, bir termosa bakıyor. “Geçmiş olsun” deyip kenara çekiliyor.', 'f3_ilac'],
      [N, 'Kapıdan çıkınca Kaan gülmemek için dudağını ısırıyor. “İlaç ha” diyor. “Anneannen duysa seni yokuştan aşağı yuvarlar.”', 'f3_ilac'],
      [N, 'Müdür yardımcısı burnunu termosun kapağına yaklaştırıyor. Bir an gözleri doluyor.', '!f3_ilac'],
      [N, 'Annesinin de bakır cezvesi varmış. Termosu Kaan’ın koluna geri sıkıştırıp tek kelime etmeden yürüyor.', '!f3_ilac']],
      next: 'c6d' },

    c6d: { set: 'sokak', mood: 'gece', on: ['kaan'], soru: 'Termosu kim taşıyacak?', lines: [
      [N, 'Yokuşu Kaan’la çıkıyorsunuz. Termos aranızda, bir onun kolunda, bir seninkinde.'],
      ['kaan', 'Kelimesi kelimesine. Babaannem hep böyle derdi, ben de masal sanırdım.'],
      ['kaan', 'Elli yıl önce anneannen bir cümle kurdu. Şimdi aynı cümleyi geri alacağız. Aynı kelimelerle.'],
      [N, 'Kaan duruyor. Eczanenin kararmış camında yansımanıza bakıyor. Arkanızda kimse yok, yine de bakıyor.'],
      ['kaan', 'Biri bizi izliyor gibi geliyor bazen. Sana da öyle geliyor mu?'],
      [N, 'Sokak lambası bir yanıp bir sönüyor. Yokuşun dibinde bir motor sesi var, sonra kesiliyor.'],
      ['kaan', 'Termosu sen taşı. Senin cezven, senin kahven. Ben arkandan gelirim.']],
      ipucu: 'Termosta ne kadar kahve varsa o kadar dilek. Kimin elinde olduğu önemli.',
      choices: [
        { t: 'Termosu al, göğsüne bastır.', to: 'c7', guven: { anne: +1 } },
        { t: '“Birlikte taşıyalım.” Termosun bir kulpunu ona ver.', to: 'c7', guven: { kaan: +1 } }] },

    c7: { set: 'bahce', mood: 'gece', on: ['nermin', 'kaan', 'anne?anne_geliyor', 'defne?k3_defne_ortak'], soru: 'Fincanları kim tutacak?', lines: [
      [N, 'Yeşil kapının önü. Limon ağacının altında Nermin Hanım hasır sandalyesinde oturuyor. Önündeki beyaz çizgi ay ışığında parlıyor.'],
      [N, 'Anneannen yokuşun ortasında duruyor. Elli yıldır inmediği yokuşu kolunda senin elinle inmiş.', 'anne_geliyor'],
      [N, 'Anneannen burada değil. Yokuşun başındaki evin penceresinde bir ışık yanıyor.', 'tek_basina'],
      [N, 'Kaan termosun kapağını açıyor. Buhar yükseliyor. Kesendeki fincanı çıkarıyorsun; Defne’nin fincanı da senin avucunda.', 'k3_defne_zorla'],
      [N, 'Defne arkanızdan yokuşu çıkmış. Mineli fincanı kendi elinden sana uzatıyor.', 'k3_defne_ortak'],
      ['nermin', 'İki fincan. Aynı cezve. Aynı kelimeler. Saniye biliyordu bunu. Hep biliyordu.'],
      [N, 'Anneannen çizginin bir adım önünde duruyor. Nermin Hanım sandalyesinden kalkıyor. Aralarında bir karış.', 'anne_geliyor'],
      ['nermin', 'Saniye. Geç kaldın.', 'anne_geliyor'],
      [N, 'Anneannen ağzını açıyor. Bir kelime arıyor, bulamıyor. “Kusura bakma” diyor. Sonra susuyor.', 'anne_geliyor'],
      [N, 'İki fincan elinde. İkisini de doldurman lazım. Ama iki fincanı kim çevirecek?']],
      ipucu: 'Elli yıllık bir dileği kimin elinin çözmesi gerektiğini düşün.',
      choices: [
        { t: 'Birini Kaan’a ver, birini kendin tut.', to: 'c8', guven: { kaan: +1 }, set: 'fincan_kaan' },
        { t: 'Birini anneanneme, birini Nermin Hanım’a ver.', to: 'c8', if: 'anne_geliyor', guven: { anne: +1 }, set: 'fincan_iki_kadin' },
        { t: 'Birini Defne’ye ver. Dilek onun da.', to: 'c8', guven: { defne: +1 }, if: 'k3_defne_ortak' }] },

    c8: { set: 'sokak', mood: 'sihir', on: ['nermin', 'kaan', 'lal'], son: true, lines: [
      [N, 'Anneannen fincanı iki eliyle alıyor. Nermin Hanım’ınki çizginin içinden uzanıyor. Elli yıl sonra ilk kez aynı kahveye bakıyorlar.', 'fincan_iki_kadin'],
      [N, 'Termosu fincanlara boşaltırken yokuşun dibinde siyah, eski bir araba duruyor. Farları sönük.'],
      [N, 'Arabadan uzun boylu, gümüş saçlı bir kadın iniyor. Elinde küçük, parlak bir gümüş cezve.'],
      [N, 'Kadın cezvesini kaldırıyor. Termos elinde buz kesiyor. Fincanlardaki kahve bir anda soğuyor; artık cezvenin değil.'],
      ['lal', 'Elli yıllık hesap bir termosla kapanmaz, çocuk.'],
      [N, 'Kadın anneannenin yüzüne bakıyor. Sesi alçak, sakin: “Kelimen hâlâ bende, Saniye.”', 'anne_geliyor'],
      [N, 'Kadın senin eline bir kart bırakıyor. Siyah, kenarları gümüş: “Gümüş Fincan Gazinosu.” Sonra arabasına binip gidiyor.'],
      [N, 'Kartın üstündeki yazı, sabah kapının altından giren notun yazısı: eğik, sivri, gümüş.', 'f3_not_cep'],
      [N, 'Kadının parmak uçları gümüş mürekkepli. Anneannenin sabah söylediği aklına geliyor: “Bu el yazısını bir yerden biliyorum.”', 'f3_not_anne'],
      [N, 'Kaan kartı görünce bir adım geri çekiliyor. Boncuğu saat yönünde dönüyor. Arabanın arkasından bakıyor, bir şey söylemiyor.'],
      [N, 'Uzakta, okulun açık penceresinden Ece’nin sesi geliyor. Bir kere daha söylüyor. Yüksek yere geliyor ve tam orada kesiliyor.']],
      gelecek: 'Gelecek bölümde: Raftaki Şişeler. Kaybolan her kelime bir yerde duruyor.' }
  }
};
