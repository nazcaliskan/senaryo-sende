import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 1: "Basma Sakın"
// Eski kısa hikâyenin (src/stories/gece.js) tohumundan: bir haftalık bekçilik, Salih'in kuralı, gece yarısı
// yirmi bir vuruş, kendi kendine çalan nota, komşu Feride. Yeni: emlakçı Kerem, tapu/satış takvimi (yedinci günün sabahı imza).
// Bitiş: üçüncü basamağın altındaki teneke kutu ve taze not: "Yeni gelen basmadı. İyi. Adı ne?" (`son: true`).
// YENİ KARAKTER (index.js cast'ında): kerem (Emlakçı Kerem). Mekânlar: yali, mahzen, kuzguncuk_oda (Feride'nin ahşap evi).
// Bayraklar (sonraki bölümler okur):
//   kurali_sordu / soz_verdi / alay_etti        Salih'in kuralına cevap
//   satisi_sordu / kerem_yaka / piyano_caldi    Kerem'le salonda (piyano_caldi: ses vermeyen tuş)
//   oda_bakti / mutfak_bakti / el_salladi       ilk akşam (kupür, ıslak bardaklar, Feride'nin mesajı)
//   ilk_gece_indi / ilk_gece_komsu / tel_buldu  gece yarısı nereye gidildi; piyanodaki tel bulundu mu
//   atladi / carpiya_bakti / geri_cikti         ilk gece merdivende
//   geri_dondu / feridede_kaldi / nermini_sordu Feride'nin evinde
//   yolunu_kesti / cay_koydu / salihi_izledi    şafakta tepsi
//   kereme_anlatti / kereme_yalan / kerem_davet Kerem'in telefonu
//   basamagi_kaldirdi / feride_tanik / iz_birakmadi   basamağı nasıl kaldırdın
// Güven: salih, feride, kerem (iliskiler), iz (gizli: kilit delil sayacı, başlangıç 0).

// GÖREVLER VE MİNİ OYUNLAR: g1soguk soğuk açılış (gece yarısı, üçüncü basamakta çarpı) -> a1
//   a2a / a2b / a2c -> g1ara Kerem gitmeden salona bak (ara; yalı plakası) -> a3
//   a3d -> g1mesaj gece yarısına bir dakika kala Feride yazıyor (sohbet) -> a4 · a5 süreli karar (varsayılan: geri çık)
//   a7a / a7b / a7c -> g1salih bahçede Salih ve güller (uzun konuşma) -> g1salih2 -> a8
//   Yeni bayraklar (sonraki bölümler kullanmaz): g1_salih_kiz / g1_salih_gul / g1_salih_kalp
export const bolum1 = { ad: 'Basma Sakın', start: 'g1soguk',
  gorevler: [
    { id: 'g1_yali', ad: 'Bir hafta, bir kural', alt: 'Bir hafta boş bir yalıda kalacaksın. Para peşin. Tek kural: mahzene inme. Üçüncü basamağa basma.',
      adimlar: [{ id: 'kural', ad: 'Kurala söz ver' }, { id: 'salon', ad: 'Yalıyı tanı' }, { id: 'feride', ad: 'Komşunla yazış' },
        { id: 'tel', ad: 'Piyanonun sırrına bak' }, { id: 'tebesir', ad: 'Çarpıya yakından bak' }, { id: 'salih', ad: 'Bekçinin güvenini kazan' }], gerek: 3,
      odul: { guven: { feride: +1 }, not: 'Feride bunu beğendi · ipucu: bu evde biri her gece yirmi bir kere vuruyor. Sayıyı unutma.' } }],
  nodes: {
  g1soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısı. Dar, dik bir merdiven. On üç basamak. Üçüncüsünde tebeşirle çizilmiş bir çarpı.'],
    [N, 'Aşağıdan bir vuruş geliyor. Bir daha. Yirmi bir kere, hiç şaşmadan.'],
    [N, 'Sonra tek bir nota. Kimse piyanonun başında değilken.'],
    [N, 'Bu sabah bir bekçi sana bir kural söyleyecek. Bir tane. Ve sen ona söz vereceksin. Belki.']],
    next: 'a1' },

  // Mini oyun (ara): Kerem gitmeden salona bak.
  g1ara: { set: 'yali', mood: 'gece', lines: [
    [N, 'Kerem dosyalarını arabaya taşıyor. Salon bir dakikalığına senin. Otuz yıldır boş bir evin otuz yıldır boş olup olmadığına bak.']],
    ipucu: 'Boş evde toz olur. Tozun olmadığı yerlere bak.',
    oyun: { tur: 'ara', soru: 'Bu salon gerçekten otuz yıldır boş mu?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'mum', ad: 'Masadaki mum', t: 'Masadaki mum yarısına kadar yanmış. Fitili kararmış ama taze. Otuz yıldır boş bir evde kim mum yakar?' },
        { yer: 'hali', ad: 'Bordo halı', t: 'Halının saçakları el dokuması, düğümleri yeni, renkleri canlı. Bu halı otuz yıllık değil. Belki otuz günlük.' },
        { yer: 'sol_pencere', ad: 'Boğaz’a bakan cam', t: 'Camın tozunda bir avuç izi. İçeriden. Biri burada durup Boğaz’a bakmış. Yakın zamanda.' },
        { yer: 'sandalye', ad: 'Sandalye', bos: true, t: 'Sandalyede Kerem’in dosyası. Kapağında kırmızı harflerle: “Acil satılık. Fiyat konuşulur.”' },
        { yer: 'sag_pencere', ad: 'Sağdaki cam', bos: true, t: 'Sağdaki camdan yan ev görünüyor. Bir perde kıpırdıyor, sonra duruyor.' },
        { yer: 'parke', ad: 'Parke', bos: true, t: 'Parke her adımda gıcırdıyor. Bu evde gizlice yürümek imkânsız. Ya da çok iyi bilmek lazım.' }],
      sonucMetni: { tamam: 'Taze bir fitil, yeni bir halı, camda bir avuç izi. Bu ev boş değil. Ya da her gece biraz doluyor.', eksik: 'Kerem kapıdan sesleniyor. Tur yarım kalıyor.' } },
    choices: [
      { t: 'Salonu tanıdın.', to: 'a3', sonuc: 'tamam', adim: 'g1_yali.salon' },
      { t: 'Salona şöyle bir baktın.', to: 'a3' }] },

  // Mini oyun (sohbet): gece yarısına bir dakika kala Feride.
  g1mesaj: { set: 'yali', mood: 'gece', lines: [
    [N, 'Saat on bir elli dokuz. Telefon titriyor. Kayıtsız bir numara, ama artık kayıtsız değil.']],
    ipucu: 'Feride otuz yıldır bu evi pencereden izliyor. Ona ne yazdığın, sana ne kadarını söyleyeceğini değiştirir.',
    oyun: { tur: 'sohbet', kim: 'feride', soru: 'Yan evden Feride yazıyor.', akis: [
      ['feride', 'Uyumadın. Salonun ışığı yanık.', 'el_salladi'],
      ['feride', 'Ben yan evdeki. Feride. Kerem numaranı verdi. Uyumadın, salonun ışığı yanık.', '!el_salladi'],
      ['feride', 'Bir dakika sonra başlar.'],
      { secenek: [
        { t: 'Ne başlar?', y: 0, cevap: [['feride', 'Dinlersen duyarsın.'], ['feride', 'Dinlemezsen de duyarsın.']] },
        { t: 'Korkutmaya mı çalışıyorsun?', y: -1, cevap: [['feride', 'Hayır. Korkmamaya çalışıyorum. Otuz yıldır.']] },
        { t: 'Sen de mi duyuyorsun?', y: 1, cevap: [['feride', 'Her gece.'], ['feride', 'Kimseye söylemedim. Sana söylüyorum.']] }] },
      ['feride', 'Sayma. Sayarsan uyuyamazsın.'],
      { secenek: [
        { t: 'Kaç kere?', y: 1, cevap: [['feride', 'Yirmi bir.'], ['feride', 'Hiç şaşmaz.']] },
        { t: 'Saymam. Uyurum.', y: 0, cevap: [['feride', 'Uyuyamazsın. Kimse uyuyamadı.']] },
        { t: 'Saçmalık bu.', y: -1, cevap: [['feride', 'Peki.']] }] },
      ['feride', 'Bir şey olursa kapım açık. Ama inme.'],
      { secenek: [
        { t: 'İnmem. Söz.', y: 1, cevap: [['feride', 'Salih’e de öyle demişsindir.']] },
        { t: 'İyi geceler, Feride.', y: 0 }] }],
      sonucMetni: { iyi: 'Saat gece yarısı. Telefon karardığı anda aşağıdan bir ses geliyor.', orta: 'Feride “görüldü” bırakıyor. Saat gece yarısı.', kotu: 'Feride yazmayı bırakıyor. Yan evin son ışığı da sönüyor.' } },
    choices: [
      { t: 'Feride’yle yazıştın.', to: 'a4', sonuc: 'iyi', adim: 'g1_yali.feride' },
      { t: 'Telefonu kapattın.', to: 'a4' }] },

  // Uzun, karşılıklı konuşma: şafaktan sonra bahçede Salih.
  g1salih: { set: 'bahce', mood: 'safak', on: ['salih'], tepki: [
    { satir: 3, secenekler: [{ t: 'Hep dönmüşsün.', y: 1, cevap: 'Döndüm. Bu ev çağırır. Sen de döneceksin, bak.' }, { t: '(sus)', y: 0 }, { t: 'Sıkıcı bir hayat.', y: -1, ifade: 'kizgin', cevap: 'Sıkıcı. Ama sessiz. Sessiz olan iyidir.' }] },
    { satir: 9, secenekler: [{ t: 'Sorarım.', y: 1, cevap: 'Sor. Bir tane.' }, { t: '(başını salla)', y: 0 }, { t: 'Neden bir tane?', y: -1, cevap: 'Çünkü iki soru bir hikâye olur. Ben hikâye anlatmam.' }] }],
    lines: [
    [N, 'Güneş yalının saçağına değiyor. Salih bahçede, elinde bir makas. Gülleri budamıyor, yalnızca bakıyor.'],
    ['salih', 'Babam bu gülleri dikti. Ben buduyorum. Otuz yıldır.'],
    [N, '“Hiç gitmedin mi buradan?” diyorsun.'],
    ['salih', 'Gittim. Askere. Döndüm. Bir de hastaneye. Döndüm.'],
    [N, 'Makası çimlerin üstüne bırakıyor. Elini bir an kalbinin üstüne koyuyor, alışkanlık gibi, sonra çekiyor.'],
    ['salih', 'Gece ses duydun. Yüzünden belli. Sorma. Eski ev konuşur.'],
    [N, '“Yirmi bir kere” diyorsun. “Saydım.”'],
    ['salih', 'Saymışsın. Ben de sayardım. Sonra bıraktım.'],
    [N, 'Bir gülün dibindeki toprağı ayağıyla düzeltiyor. Toprak zaten düz.'],
    ['salih', 'Kerem Bey öğlen arayacak. Ona ne dersen de. Bir şey sor bana. Bir tane.'],
    [N, 'İskelenin direğine bir martı konuyor. Salih martıya bakıyor, sana değil.'],
    ['salih', 'Cevap vermezsem kızma. Sor.']],
    ipucu: 'Salih az konuşur. Ona soracağın tek soru, bu evde ona nasıl biri olarak görüneceğini değiştirir.',
    choices: [
      { t: '“Bu evin kızı. Kaybolan. Kimdi?”', to: 'g1salih2', set: 'g1_salih_kiz' },
      { t: '“Güllerin adı var mı?”', to: 'g1salih2', set: 'g1_salih_gul', adim: 'g1_yali.salih', guven: { salih: +1 } },
      { t: '“Kalbin iyi mi, Salih Usta?”', to: 'g1salih2', set: 'g1_salih_kalp', adim: 'g1_yali.salih', guven: { salih: +1 } }] },

  g1salih2: { set: 'bahce', mood: 'safak', on: ['salih'], lines: [
    [N, 'Salih uzun süre susuyor. Makası yerden alıp bir dalın ucunu kesiyor, ilk kez.', 'g1_salih_kiz'],
    ['salih', 'Bir kızdı. Bu güllere sabah su verirdi. Sonra vermedi. Gerisini sorma.', 'g1_salih_kiz'],
    ['salih', 'Var. Bu Nermin Hanım’ın. Bu annemin. Şunun adını kimse koymadı. Sen koy istersen.', 'g1_salih_gul'],
    [N, 'Salih’in bıyığının altında bir şey kıpırdıyor. Gülümseme değil, olabilir de.', 'g1_salih_gul'],
    ['salih', 'Doktor kötü diyor. Ben iyi diyorum. Hangimize inanırsın?', 'g1_salih_kalp'],
    [N, 'Salih cevabını beklemiyor. Bir gülü kesip sana uzatıyor, dikeniyle birlikte.', 'g1_salih_kalp'],
    [N, 'Salih yokuşa doğru yürüyor. Elinde boş bir file. Yalı arkanda, sessiz.']],
    next: 'a8' },

  a1: { bolum: 'Bölüm 1 · Basma Sakın', mood: 'gece', on: ['salih', 'kerem'], lines: [
    [N, 'Olay şu: ilanda “bir hafta boş bir yalıda kal, para peşin” yazıyordu. Sen de aradın. Şimdi bekçi anahtarları avucuna bırakıyor ama en paslısını geri çekiyor.'],
    [N, 'Para lazım, ev boş, bir hafta ne olacak ki? Klasik son sözler, biliyorsun. Yine de geldin.'],
    [N, 'Arkanda koca kapı kapanıyor. Sabuncuzade Yalısı’nın taşlığındasın; tuz, rutubet ve nereden geldiği belli olmayan bir lavanta kokusu.'],
    ['kerem', 'Salih Usta, o da yalının anahtarı. Bir hafta bütün anahtarlar {ad}’da kalacak, öyle konuştuk ya.'],
    ['salih', 'Siz konuştunuz. Ben konuşmadım.'],
    [N, 'Ağır ağır konuşuyor, her kelimeyi tartıp veriyor.'],
    [N, 'Salih ellisinde ama altmış gösteriyor. İri, ağır, bıyığı tütünden sararmış. Gözünü senden kaçırıyor.'],
    [N, 'Kerem de satışı yapan emlakçı. Genç, ceketi bir beden büyük, dosyayı kalkan gibi göğsüne bastırmış.'],
    ['kerem', 'Kısaca: ev satılıyor. Yedi gün sonra pazartesi sabahı tapuda imza. Sigorta o güne kadar evde biri kalsın diyor.'],
    ['kerem', 'O biri de sensin işte. Kalorifer var, sıcak su var, internet yok. Ama manzara var, manzara internetten iyidir.'],
    [N, 'Kerem kendi esprisine gülüyor, Salih gülmüyor. Sen de gülemiyorsun, boğazına tuz kaçmış gibi.'],
    [N, 'Salih’in gözü merdiven altındaki alçak, koyu yeşil kapıda.'],
    ['salih', 'Her odaya girebilirsin. Yalnız mahzene inme.'],
    [N, 'Paslı anahtarı iç cebine koyup düğmeyi ilikliyor. Eli bir süre düğmenin üstünde kalıyor.'],
    ['salih', 'İnecek olursan da üçüncü basamağa basma.'],
    [N, 'Kerem’in gülümsemesi donuyor. Bu lafı daha önce duymuş belli ki, ama bu kadar ciddisini ilk kez.'],
    [N, 'Bir haftalık iş, boş bir ev, tek bir kural. Valla bir haftalık iş için kural biraz ağır.']],
    ipucu: 'Salih’e ne dersen de, bir hafta boyunca aynı adamla konuşacaksın; yalnızca sana bakışı değişecek.',
    choices: [
      { t: 'Gözlerinin içine bakarak sor: “Neden?”', to: 'a1b', set: 'kurali_sordu', guven: { salih: -1 } },
      { t: '“Söz. İnmeyeceğim.”', to: 'a1b', set: 'soz_verdi', adim: 'g1_yali.kural', guven: { salih: +1 } },
      { t: 'Gül: “Ne var aşağıda, hayalet mi?”', to: 'a1b', set: 'alay_etti', guven: { kerem: +1, salih: -1 } }] },

  a1b: { mood: 'gece', on: ['salih', 'kerem'], lines: [
    [N, 'Salih uzun uzun yüzüne bakıyor. Cevap verecek sanıyorsun, vermiyor.', 'kurali_sordu'],
    ['salih', 'Bazı soruların cevabını bilen, o cevapla yaşamak zorunda kalır {kh}. Sen burada bir haftalıksın. Bir hafta için değmez.', 'kurali_sordu'],
    [N, 'Salih başını hafifçe eğiyor, omzundan yük kalkmış gibi.', 'soz_verdi'],
    ['salih', 'Sözünün eri ol. Bu evde sözünü tutanlara bir şey olmaz.', 'soz_verdi'],
    [N, 'Kerem kahkahayı basıyor, Salih gülmüyor ve kahkaha taş duvarlarda utana utana sönüyor.', 'alay_etti'],
    ['salih', 'Hayalet olsa iyiydi. Hayaletin karnı acıkmaz.', 'alay_etti'],
    [N, 'Kerem omuz silkiyor; yarı özür, yarı “oh be”.'],
    [N, 'Salih çıkıyor, ayak sesleri bahçede uzaklaşıyor. Az sonra iskelenin yanındaki kulübenin kapısı gıcırdıyor.'],
    [N, 'Kapı kapanmadan Salih’in kendi kendine mırıldandığını duyuyorsun: “Biri daha.” Ne demek şimdi bu?'],
    [N, 'Biri daha ne? Bekçi mi, kurban mı, misafir mi? Sormaya fırsat kalmıyor, kapı kapanıyor.'],
    ['kerem', 'Kusura bakma. Salih Usta otuz yıldır burada bekçi. Eve o alışmış, ev ona değil. Gel, salonu göstereyim. Piyanoyu görünce hak vereceksin.']],
    next: 'a2' },

  a2: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Salon Boğaz’a bakan upuzun bir oda. Kadife perdeleri güveler yemiş, afiyet olsun.'],
    [N, 'Her şey beyaz örtülerin altında. Bir tek köşedeki siyah piyano açıkta ve üstünde bir zerre toz yok.'],
    ['kerem', 'Garip, değil mi? Her yer toz, piyano tertemiz. Salih Usta siliyordur herhalde. Ya da...'],
    [N, 'Cümleyi bitirmiyor ama piyanodan çaktırmadan bir adım uzaklaşıyor.'],
    ['kerem', 'Üst katta yatak odaları, aşağıda mutfak. En aşağıda da işte...'],
    [N, 'Parmağıyla yeşil kapıyı gösteriyor ama kapıya bakmıyor.'],
    ['kerem', 'Aslında anlatmam yasak. Ama bir hafta burada yaşayacaksın, bil. Bu evin bir hikâyesi var. Emlakçılar hikâyeli evi sevmez.'],
    [N, 'Duvarda solmuş fotoğraflar. Bir tanesinin yeri boş; duvarda sadece çerçevenin açık renkli izi kalmış.'],
    [N, 'Halılar sarılıp duvara dizilmiş. Bir tek piyanonun önündeki koyu kırmızı küçük halı serili, hem de yepyeni.'],
    [N, 'Dışarıda vapur düdük çalıyor. Kerem önce saatine, sonra sana bakıyor.']],
    ipucu: 'Kerem sana üç şeyden birini bırakabilir: bir bilgi, bir yakınlık ya da gece yarısına kadar kulağında kalacak bir ses.',
    choices: [
      { t: 'Sor: “Bu ev neden otuz yıl boş kaldı? Neden şimdi satılıyor?”', to: 'a2a', set: 'satisi_sordu' },
      { t: 'Ceketinin yakasını düzelt: “Bu kadar gergin olmana gerek yok.”', to: 'a2b', set: 'kerem_yaka', guven: { kerem: +1 } },
      { t: 'Piyanonun başına geç, tuşlara dokun.', to: 'a2c', set: 'piyano_caldi' }] },

  a2a: { mood: 'gece', on: ['kerem'], lines: [
    ['kerem', 'Kısa cevap: satılamazdı. Tapu bir kızın adına. Nermin Sabuncuzade. Otuz yıl önce bir kasım gecesi kaybolmuş.'],
    ['kerem', 'Ölmüş değil, kaybolmuş. Cesedi bulunmayanın evi kimseye kalmaz, hukuk böyle.'],
    ['kerem', 'Geçen ay mahkeme gaiplik kararı verdi. Yani devlet “bu kız yok” diyor. Kuzeni Tayfun Bey mirasçı oldu. Satış da benim ilk büyük işim.'],
    [N, 'Kerem dosyasını göğsüne bastırıyor. “Gaiplik” kelimesinde sesi biraz inceliyor.'],
    ['kerem', 'Tayfun Bey otuz yılda bu yalıya bir kere gelmedi. Evi ilk kez benim telefonumda gördü. “Şu yeşil kapı ne?” dedi. “Mahzen” dedim. “Betonlarız” dedi.'],
    ['kerem', 'Pazartesi tapudayız. O zamana kadar ev sakin dursun, tek istediğim bu.'],
    [N, '“Sakin” derken gözü mahzen kapısında. Kendini de ikna etmeye çalışıyor belli ki.'],
    ['kerem', 'Bir de şu: mahalle konuşur. Biri sana hayalet hikâyesi anlatırsa gülümse, dinleme. Satılık evin hayaleti olmaz, tesisatı olur.']],
    next: 'g1ara' },

  a2b: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Elini uzatıyorsun; Kerem önce irkiliyor, sonra kıpırdamıyor. Yaka düzeliyor, kulakları kızarıyor.'],
    ['kerem', 'Gergin miyim? Değilim. Yani biraz. İlk büyük satışım. Bir de... kimse bana evde karşıma sen çıkacaksın dememişti.'],
    [N, 'Ne demek istediğini soracakken dosyaya gömülüyor. Bir kâğıt düşüyor, ikiniz birden eğiliyorsunuz, kafalar az kalsın çarpışıyor.'],
    ['kerem', 'Sigortanın bulduğu kişiyi kastettim. Yani evde kalacak kişiyi. Yani seni. Tamam. Ben artık susuyorum.'],
    [N, 'Susmuyor tabii. Gidene kadar iki kere daha yakasını yokluyor.'],
    ['kerem', 'Bir şey olursa ara. Gece yarısı bile olsa. Hele gece yarısıysa.'],
    [N, 'Çıkarken bir daha dönüp bakıyor. Sana mı, arkandaki yeşil kapıya mı, anlamıyorsun.']],
    next: 'g1ara' },

  a2c: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Kapak sessizce kalkıyor. Tuşlar sararmış ama hepsi yerinde. Parmaklarını aşağıdan yukarı gezdiriyorsun.'],
    [N, 'Her tuş biraz akortsuz ama ses veriyor. Ortadaki bir tuş hariç: iniyor, kalkıyor, çıt yok.'],
    ['kerem', 'O tuş hep öyleymiş. Akortçu getirdik, içine baktı, “Ben bu tuşa dokunmam” dedi. Parasını bile almadan gitti.'],
    [N, 'Bir daha basıyorsun. Bu sefer içeriden, çok derinden, metal bir şeyin gerildiğini duyar gibisin.'],
    ['kerem', 'Neyse. Sen çalabiliyorsun demek. Güzel. Bu ev biraz müziği hak ediyor.'],
    [N, 'Kapağı kapatırken parmağın o tuşta kalıyor. Öbürlerinden soğuk; altından cereyan geçiyor sanki.']],
    next: 'g1ara' },

  a3: { mood: 'gece', on: [], lines: [
    [N, 'Kerem gidiyor, farları yokuşta kayboluyor ve ev bir anda büyüyor.'],
    [N, 'Bir hafta, yedi gece. Parmaklarınla sayıyorsun, çocukken korkunca yaptığın gibi.'],
    [N, 'Akşam iniyor. Karşı kıyıda lambalar tek tek yanıyor, bu kıyıda yanan tek pencereler seninkiler.'],
    [N, 'Bir de yandaki ahşap evin üst kat penceresi. Perdenin arkasında bir yüz var; bakar bakmaz perde kapanıyor.'],
    [N, 'Duvardaki saat yıllar önce durmuş. Ama duvarların içinde bir şey arada bir tıkırdıyor.'],
    [N, 'Mutfaktan suyunu alıp dönüyorsun ve kapıda kalıyorsun: piyanonun taburesi dışarı çekilmiş. Az önce öyle miydi? Emin değilsin.'],
    [N, 'Yatmadan evi bir tanıman lazım. Ne de olsa bir haftalığına senin evin, öyle dediler.']],
    ipucu: 'Bu evin her köşesi bir şey saklıyor. Hangisini açarsan, gece yarısı neye kulak vereceğin de değişir.',
    choices: [
      { t: 'Üst kattaki kapalı odaya çık.', to: 'a3a', set: 'oda_bakti', delil: 'kupur' },
      { t: 'Mutfağa in, kendine bir çay demle.', to: 'a3b', set: 'mutfak_bakti', delil: 'bardak' },
      { t: 'Pencereden yan evdeki yüze el salla.', to: 'a3c', set: 'el_salladi', guven: { feride: +1 } }] },

  a3a: { mood: 'gece', on: [], lines: [
    [N, 'Merdivenin sonundaki kapı sıkışmış, omuzlayınca açılıyor. Bir genç kız odası; otuz yıl önce nasıl bırakıldıysa öyle.'],
    [N, 'Duvarda Kasım 1996’da kalmış bir takvim. On dördünün etrafına kurşun kalemle daire çizilmiş.'],
    [N, 'Her yer toz. Bir tek tuvalet masasının taburesi tertemiz. Biri her gece gelip oturuyor gibi.'],
    [N, 'Aynanın önündeki saç fırçasında birkaç tel saç var. Bembeyaz.'],
    [N, 'Komodindeki şiir kitabını açınca arasından sararmış bir gazete kupürü kayıp yere düşüyor.'],
    [N, '“Sabuncuzade Yalısı’nın kızı Nermin Hanım kayıp. En son mahzene indiği görüldü. Deniz taranıyor.” Tarih: on beş kasım.'],
    [N, 'Kupürün arkasında eğik, titiz bir kurşun kalem yazısı. Tek kelime: “Aramayın.”'],
    [N, 'Yazı parlak. Kurşun kalem otuz yılda solar, bu solmamış. Yani biri bunu yakında yazmış. Belki bu hafta.'],
    [N, 'Kapıyı kapatırken tabure hafifçe dönüyor, biri az önce kalkmış gibi. Ama oda boştu. Boş.']],
    next: 'a3d' },

  a3b: { mood: 'gece', on: [], lines: [
    [N, 'Mutfak taş zeminli ve buz gibi. Köşede eski bir ocak, öbür köşede vızır vızır çalışan yepyeni bir buzdolabı.'],
    [N, 'Lavabonun yanında iki ince belli çay bardağı ters duruyor. İkisi de ıslak.'],
    [N, 'Kerem ev yıllardır boş demişti. Boş evde bulaşık da yıkanıyormuş demek.'],
    [N, 'Bardaklardan birinin dibinde ince, kırmızı bir iz. Ruj değil; halıcıların iplik boyadığı kök boya gibi.'],
    [N, 'Su kaynarken bahçeye bakıyorsun. Salih’in kulübesinde ışık var; bir gölge pencereden geçip bu yana bakıyor.'],
    [N, 'Çayını dolaptan aldığın üçüncü bardağa koyuyorsun. Öbürlerine dokunasın gelmiyor.'],
    [N, 'Kapı arkasındaki önlüğün cebinde bir avuç kırmızı yün kırpıntısı var. Tertemiz, güve bile uğramamış.']],
    next: 'a3d' },

  a3c: { mood: 'gece', on: [], lines: [
    [N, 'Elini kaldırıyorsun. Bir süre hiçbir şey olmuyor, sonra perde aralanıyor.'],
    [N, 'Otuzlarında, koyu uzun saçlı bir kadın. El sallamıyor; fincanını şerefe der gibi kaldırıyor.'],
    [N, 'Sonra parmağıyla senin evini, aşağıyı, yerin altını gösteriyor. Ve yavaşça başını iki yana sallıyor.'],
    [N, 'Perde kapanıyor. Bir dakika sonra telefonuna kayıtsız bir numaradan mesaj geliyor.'],
    [N, '“Ben Feride. Yan evdeyim. Kerem numaranı verdi, ona kızma. Gece bir ses duyarsan korkma. Ama inme. Kapım açık.”'],
    [N, 'Ne gülücük var ne selam. Kocaman bir nokta.'],
    [N, '“İnme” yazmış ama nedenini yazmamış. Sanki ineceğini çoktan biliyor.'],
    [N, '“Ne sesi?” diye yazıyorsun. Okunuyor, cevap yok. Yan evin bütün ışıkları bir anda sönüyor.']],
    next: 'a3d' },

  a3d: { mood: 'gece', bolum: 'Gece 23.00', on: [], lines: [
    [N, 'Saat on bir. Yukarıdaki yataklar sana yabancı bakıyor; sen salondaki kanepeye battaniye seriyorsun.'],
    [N, 'Işıkları tek tek söndürüyorsun, her düğmede karanlık biraz yaklaşıyor. Salonun lambasına elin gitmiyor, yanık kalsın.'],
    [N, 'Gece ev başka konuşuyor: tahta çıtırdıyor, pervazlar ıslık çalıyor, deniz gündüzkünden yakın.'],
    [N, 'Üst katta bir kapı kendi kendine, kibarca tık diye kapanıyor. Rüzgâr, diyorsun. Rüzgâr kapıyı bu kadar kibar kapatmaz ama.'],
    [N, 'Şebeke tek çizgi, saat on bir kırk. Kitabı açıyorsun, harfler yerinde durmuyor.'],
    [N, 'Bahçenin ucunda Salih’in kulübesinin ışığı yanıyor. Bilmek garip şekilde iyi geliyor. Sonra o da sönüyor.'],
    [N, 'On bir elli dokuz. Kitabı kapatmıyorsun; kapatırsan bir şey bekliyormuşsun gibi olacak.']],
    next: 'g1mesaj' },

  a4: { mood: 'gece', on: [], lines: [
    [N, 'Gece yarısı. Kitabın aynı satırını beşinci kez okuyorsun.'],
    [N, 'Aşağıdan boğuk, ritimli bir ses geliyor. Tak. Tak. Tak. Biri bir şeye vuruyor, acele etmeden, sayarak.'],
    [N, 'Ses ayaklarının altından geliyor; döşemeden geçip kemiklerine kadar çıkıyor.'],
    [N, 'Sen de sayıyorsun: sekiz, dokuz, on. Aralar hiç değişmiyor. Makine değil bu, kalp de değil. Bir insanın sabrı.'],
    [N, 'Tam yirmi bir vuruş. Sonra kesiliyor ve sessizlik kulağını çınlatıyor.'],
    [N, 'Ve köşedeki piyanonun bir tuşu kendi kendine basılıyor. Uzun, temiz, tek bir nota.'],
    [N, 'Akşam sana cevap vermeyen o ortadaki tuş. Başka birine tertemiz cevap veriyor.', 'piyano_caldi'],
    [N, 'Kupürün arkasındaki o tek kelime aklına geliyor: Aramayın.', 'oda_bakti'],
    [N, 'Gözünün önüne mutfaktaki iki ıslak bardak geliyor. Biri kimin içindi?', 'mutfak_bakti'],
    [N, 'Telefonunun ekranında Feride’nin mesajı hâlâ açık duruyor: Kapım açık.', 'el_salladi'],
    [N, 'Nota sönünce ev öyle susuyor ki kendi nefesini başkasınınki sanıyorsun.'],
    [N, 'Kalkıyorsun, parke buz gibi. Gözün üç yerde: yeşil kapıda, yan evin karanlık penceresinde, piyanonun kapağında.']],
    ipucu: 'Aşağı inersen sesin kaynağına, komşuya gidersen hikâyenin başına, piyanoya bakarsan notanın nasıl çaldığına yaklaşırsın.',
    choices: [
      { t: 'Feneri al, mahzene in.', to: 'a5', set: 'ilk_gece_indi' },
      { t: 'Yan evdeki komşunun kapısını çal.', to: 'a6', set: 'ilk_gece_komsu', guven: { feride: +1 } },
      { t: 'Piyanonun kapağını kaldır, içine bak.', to: 'a4p', set: 'piyanoya_bakti' }] },

  a4p: { mood: 'gece', on: [], lines: [
    [N, 'Piyanonun kapağını kaldırıyorsun. Teller, çekiçler, keçeler. Karanlık bir orman.'],
    [N, 'Fenerle bakınca ortadaki tuşun çekicinde bir şey görüyorsun: piyano telinden ince, paslı, çekice düğümlenmiş bir tel.'],
    [N, 'Tel aşağı iniyor, piyanonun tabanındaki delikten parkeye, iğne deliği kadar bir yarığa giriyor.'],
    [N, 'Teli hafifçe çekiyorsun. Gergin. Öbür ucu aşağıda bir yere bağlı.'],
    [N, 'Eski konaklarda hizmetçi çanı telleri olurdu; ipi çektin mi aşağıda çan çalardı. Bu da öyle. Yalnız ters: aşağıdan yukarıyı çalıyor.'],
    [N, 'Tam o an tel parmaklarının arasında titriyor. Biri aşağıdan dokundu.'],
    [N, 'Elini çekiyorsun, çekiç yerine oturuyor. Telin geçtiği tahtada binlerce kez sürtünmekten parlamış ince bir oluk var.']],
    ipucu: 'Tel bir yere gidiyor. Ucunu izlersen yalnız kalırsın; birini çağırırsan bir tanığın olur.',
    choices: [
      { t: 'Telin gittiği yere, mahzene in.', to: 'a5', set: ['ilk_gece_indi', 'tel_buldu'], adim: 'g1_yali.tel', delil: 'piyano_teli', guven: { iz: +1 } },
      { t: 'Teli bırak, koşup komşunun kapısını çal.', to: 'a6', set: ['ilk_gece_komsu', 'tel_buldu'], adim: 'g1_yali.tel', delil: 'piyano_teli', guven: { iz: +1, feride: +1 } }] },

  a5: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Mahzen kapısının kilidi yok. Menteşeler gıcırdamıyor bile; biri özenle yağlamış.'],
    [N, 'Kapının iç yüzünde tırnakla kazınmış bir çocuk çizimi: kare, üçgen, bir kapı ve kapının içinde tek bir nokta.'],
    [N, 'Merdivenin başındasın. Fener titriyor, aşağıdan soğuk, tuzlu hava geliyor.'],
    [N, 'Birinci basamak, ikinci. Üçüncünün tahtası öbürlerinden yeni ve üstünde tebeşirle bir çarpı var.'],
    [N, 'Birinci ve ikinci ayak ayak aşınmış. Üçüncü hiç aşınmamış.'],
    [N, 'Aşağıdan çok hafif bir fısıltı geliyor. Kelimeleri seçemiyorsun ama aynı cümle dua gibi dönüp duruyor.'],
    [N, 'Teli izleyerek geldin. Tel duvardan çıkıp merdivenin yanından aşağı iniyor ve karanlıkta kayboluyor.', 'tel_buldu'],
    [N, 'Salih’e söz vermiştin. Ayağın ikinci basamakta havada kalıyor.', 'soz_verdi']],
    sure: 8, ipucu: 'Basamak bir şey bekliyor. Üstünden geçersen aşağıdakini, eğilirsen basamağın kendisini tanırsın.',
    choices: [
      { t: 'Üçüncü basamağı atla, sese doğru yürü.', to: 'a5a', set: 'atladi' },
      { t: 'Basamağa eğil, tebeşir çarpısına yakından bak.', to: 'a5b', set: 'carpiya_bakti', adim: 'g1_yali.tebesir', delil: 'tebesir' },
      { t: 'Geri çık, kapıyı kapat. Sabahı bekle.', to: 'a5c', set: 'geri_cikti', varsayilan: true, guven: { salih: +1 } }] },

  a5a: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Üçüncüyü atlıyorsun. Dördüncü gıcırdıyor, ses duvarlarda büyüyor ve fısıltı anında kesiliyor.'],
    [N, 'Aşağıdasın. Eski fıçılar, üst üste sandalyeler, örtülü bir ayna. Arka duvar yekpare taş.'],
    [N, 'Kimse yok ama hava kıpırdıyor. Duvarın dibinden gelen ince bir esinti fenerin alevini yana yatırıyor.'],
    [N, 'Esintinin geldiği yerde aralık yok. Avucunu taşa koyuyorsun. Taş ılık.'],
    [N, 'Kasım gecesi, deniz dibinde bir taş ılık olmaz. Ya öbür tarafta bir şey ısınıyor, ya biri ona uzun süre yaslanmış.'],
    [N, 'Duvarın dibinde kısa, temiz kesilmiş kırmızı bir yün ipliği. Fenerde nar tanesi gibi parlıyor.'],
    [N, 'Yukarıda mahzen kapısı yavaşça, gıcırtısız kapanıyor. Tık.'],
    [N, 'Üçüncüyü yine atlayıp koşa koşa çıkıyorsun. Kapı kilitli değil, salon boş. Ama piyanonun kapağı kapalı; sen açık bırakmıştın.', 'piyanoya_bakti'],
    [N, 'Üçüncüyü yine atlayıp koşa koşa çıkıyorsun. Kapı kilitli değil, salon boş. Ama battaniyen yerde; sen kanepede bırakmıştın.', '!piyanoya_bakti'],
    [N, 'Ya bu evde senden başka biri dolaşıyor ya ev kapılarını kendi kapatıyor. Hangisi daha kötü, bilemedin.'],
    [N, 'Sabaha kadar gözün yeşil kapıda. Bir ara uyukluyorsun; uyanınca altından sızan soğuk kesilmiş. Biri öbür tarafta bir şeyi kapatmış.']],
    next: 'a7' },

  a5b: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Diz çöküp feneri yaklaştırıyorsun. Tebeşir taze, parmağında beyaz toz kalıyor. Biri bu çarpıyı bugün yeniden çizmiş.'],
    [N, 'Çarpının altında, tahtaya çakıyla oyulmuş yüzlerce minik çentik var. Beşerli beşerli.'],
    [N, 'Saymaya başlıyorsun, otuzda bırakıyorsun. Bir ucundan öbürüne sıra sıra. Hapishane duvarı gibi.'],
    [N, 'Tahtaya parmak boğumunla vuruyorsun. Tok değil, boş bir ses. Altında boşluk var.'],
    [N, 'Fısıltı bir an yükseliyor ve bu sefer son iki kelimeyi seçiyorsun: “...bir gün daha.”'],
    [N, 'Ses tam orada susuyor. Biri senin duyduğunu duymuş gibi.'],
    [N, 'Bir gün daha. Kim gün sayar? Mahpuslar, hastalar, bir de bekleyenler.'],
    [N, 'Ve bu merdivenin altında biri, otuz yıldır her gün bir çentik atıyor olabilir mi? Yok artık, diyorsun. Ama sayı tutmuyor değil.'],
    [N, 'Geri geri çıkıp kapıya sırtını dayıyorsun. Kalbine yavaşla diyorsun, dinlemiyor.']],
    next: 'a7' },

  a5c: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Ayağını geri çekiyorsun. İkinci, birinci, kapı. Kilit yok, arkasına bir sandalye dayıyorsun.'],
    [N, 'Sandalye bir işe yaramaz, biliyorsun. İnsan bazen mobilyadan medet umuyor işte.'],
    [N, 'Salih’e verdiğin sözü tuttun ve bu bile göğsünü hafifletiyor. Aşağıda ne varsa bu gece senin derdin değil.', 'soz_verdi'],
    [N, 'Fısıltı kesiliyor. Yerine başka bir ses geliyor: kapının öbür yüzünde, çok yakında, biri derin derin nefes alıyor.'],
    [N, 'Ellerin terliyor. Nefes uzaklaşıyor, biri aşağı iniyor ve sayıyorsun: bir, iki... boşluk... dört.'],
    [N, 'Üçüncüye basmıyor.'],
    [N, 'Kim olursa olsun bu merdiveni karanlıkta senden iyi biliyor. Basamakları saymıyor, ayakları sayıyor.'],
    [N, 'Sabaha kadar kanepedesin; gözün sandalyede, sandalye kapıda.']],
    next: 'a7' },

  a6: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Sen daha çalmadan kapı açılıyor. Feride yün hırkaya sarınmış, saçlar dağınık, gözler uykusuz.'],
    ['feride', 'O yalıda mı kalıyorsun? Tek başına mı? Gel içeri. Kapıyı kapat.'],
    [N, 'Bahçe duvarını aşarken ayağın otların arasındaki bir patikaya takılıyor. Biri bu duvarı yıllardır, her gün aynı yerden geçiyor.'],
    [N, 'Ev kitap, kâğıt ve soğumuş çay kokuyor. Masada açık sözlük, yarım bir çeviri. Pencerenin önünde yalıya dönük tek bir sandalye.'],
    ['feride', 'Çevirmenim. Gece çalışırım. Yani gece uyuyamam, o yüzden çalışırım.'],
    [N, 'Sana çay koyuyor. Eli titremiyor ama fincanı bırakırken bir saniye fazla tutuyor.'],
    ['feride', 'Otuz yıl önce o evin kızı bir gece mahzene indi, bir daha çıkmadı. Ben sekiz yaşındaydım. O gece de bu penceredeydim.'],
    ['feride', 'O günden beri her gece yarısı aynı ses gelir. Salih de her sabah elinde tepsiyle yalıya girer, eli boş çıkar. Kime, hiç sormadım.'],
    [N, 'Feride yalıya bakıyor. Salonun ışığı yanıyor. Sen çıkarken söndürmüştün.'],
    ['feride', 'Teli mi buldun? O piyanoyu Nermin çalardı. Hep o notayı. Akşamları babasına “buradayım” demek için.', 'tel_buldu'],
    [N, 'Sesi sakin ama fincanı tutan parmak uçları bembeyaz. Bu hikâyeyi kendine çok anlatmış, birine ilk kez anlatıyor.']],
    ipucu: 'Feride sana bu gece ya bir yol, ya bir yastık, ya bir hikâye verebilir. Hangisini istediğin, ona senin hakkında bir şey söyler.',
    choices: [
      { t: 'Kalk: “Tepsinin kime gittiğini öğreneceğim.”', to: 'a6a', set: 'geri_dondu' },
      { t: '“Bu gece burada kalabilir miyim?”', to: 'a6b', set: 'feridede_kaldi', guven: { feride: +1 } },
      { t: '“Nermin’i anlat. Bildiğin her şeyi.”', to: 'a6c', set: 'nermini_sordu' }] },

  a6a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir şey demeden kapıyı açıyor, eşikte durup seni izliyor.'],
    [N, 'Yalıya dönüyorsun, salonun ışığı sönmüş. Düğme kapalı. Biri açmış, biri kapatmış.'],
    [N, 'Mahzen kapısının önünde küçük, çıplak bir ayak izi var. Islak. Topuğu kapıya dönük.'],
    [N, 'Sen bakarken iz kuruyor. Önce parmak uçları, sonra topuk.'],
    [N, 'Kasımda ıslak ayak. Dışarıda yağmur yok, bahçe kupkuru. Bu ayak denizden çıkmış.'],
    [N, 'Feride’nin penceresine bakıyorsun. O da sana bakıyor; avucunu cama dayamış.'],
    [N, 'Telefon titriyor. Feride: “Ben buradayım. Uyumuyorum. Sen de uyuma.” Bu sefer nokta bile yok.']],
    next: 'a7' },

  a6b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir an duraksıyor, sonra kanepeye battaniyeyle yastık getiriyor. Yastık dolap kokuyor; bu eve uzun zamandır misafir gelmemiş.'],
    ['feride', 'Kanepe kısa, ayakların dışarıda kalır. Ama burada kimse sana tepsi getirmez, söz.'],
    [N, 'Işığı söndürmüyor, çevirisine dönüyor. Evdeki tek ses kalemin hışırtısı.'],
    [N, 'Gözlerin kapanırken kalem duruyor. Feride sandalyesini pencereye çevirip yalıyı izliyor.'],
    [N, 'Bir ara uyanıyorsun, Feride hâlâ pencerede, fısıldıyor: “Yine yandı.” Sana değil.'],
    [N, 'Şafakta battaniyeni düzeltirken eli yanağına değiyor. Gözünü açtığında çoktan mutfağa kaçmış.'],
    ['feride', 'Kahvaltı yok, kusura bakma, ben sadece kahve içerim. Bir de... git artık. Salih altıda gelir. Burada olduğunu görmesin.'],
    [N, 'Kapıda bir şey daha diyecek, saçını kulağının arkasına atıp vazgeçiyor. “Akşam yine gel” demiyor. Ama kapıyı da hemen kapatmıyor.']],
    next: 'a7' },

  a6c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Her şeyi bilen yok. Bildiğim kadarını anlatırım.'],
    ['feride', 'On dokuz yaşındaydı. Uzun boylu, çekingen. Annesinden kalma bir tezgâhta halı dokurdu. Yalıda halı dokuyan kız, düşünsene.'],
    ['feride', 'Bana piyano öğretirdi. Tek bir şarkı. Hâlâ çalarım. Başka hiçbir şey çalamam.'],
    [N, 'Gülümsüyor ama gülümseme yarı yolda kalıyor.'],
    ['feride', 'Şarkı söylerken utanırdı, gözünü kapatırdı. Ama piyanonun başında başka biri olurdu. Daha cesur. Sanki tuşların arasında başka bir kız saklıyordu.'],
    ['feride', 'O kasım gecesi fırtına vardı. Babası bağırıyordu, sesi buraya geliyordu. Sonra bir kapı çarptı. Sonra hiç. Sabah polis geldi.'],
    [N, 'Konuşurken gözü bir kere bile yalıdan ayrılmıyor.'],
    ['feride', 'Gerisi başka gece. Bak, senin ışığın yanıyor.'],
    [N, 'Dönüp bakıyorsun. Yalının salonu aydınlık. O ışığı sen söndürmüştün.'],
    [N, 'Feride kapıyı açıyor. Yalının ışığı çimenlere sarı bir halı gibi serilmiş.'],
    ['feride', 'Bir şey daha. O kızın en sevdiği çiçek lavantaydı. Yalı hâlâ lavanta kokuyorsa, o koku otuz yıldır nereden geliyor? Bir düşün.']],
    next: 'a7' },

  a7: { set: 'yali', bolum: 'Şafak', mood: 'gece', on: ['salih'], delil: 'tepsi', lines: [
    [N, 'Şafak. Boğaz’ın üstünde gri bir ışık, martılar bile uyanmamış.'],
    [N, 'Gece ne olduysa olsun, sabah her şey yerinde. Evler sabahları iyi yalan söyler.'],
    [N, 'Kilitte anahtar dönüyor. Salih elinde üstü örtülü bakır bir tepsiyle giriyor.'],
    [N, 'Seni görünce duraksamıyor bile. Selam yok, geçip gidiyor.'],
    [N, 'Örtünün altından belli: bir tas çorba, bir dilim ekmek, ince belli bir bardak, katlanmış bir kâğıt. Tek kişilik.'],
    [N, 'Örtünün kenarına bir dal lavanta iliştirilmiş. Kasımda lavanta, ne alaka?'],
    [N, 'Salih mahzen kapısını açıp iniyor. Birinci, ikinci, üçüncüyü atlıyor. Ama atlarken eğilip orada bir şey yapıyor.'],
    [N, 'Biraz sonra çıkıyor. Örtünün altındaki kâğıt gitmiş, yerinde dörde katlanmış başka bir kâğıt var.'],
    [N, 'Tepsi aşağıda kalıyor. Salih kapının ağzında dizlerini ovuyor. Otuz yıldır her sabah bu merdiven, her sabah aynı basamağı atlıyor.'],
    ['salih', 'Aşağıdaydın.', 'ilk_gece_indi'],
    ['salih', 'Söz vermiştin.', 'soz_verdi'],
    ['salih', 'Feride Hanım’a gitmişsin. İyi etmişsin. Feride Hanım’ın kapısı herkese açıktır. Ağzı da.', 'ilk_gece_komsu'],
    ['salih', 'Gece bir şey duydun mu diye sormayacağım. Duydun. Herkes duyar. Duyduğunu bana anlatma, kimseye anlatma. En çok da kendine anlatma.'],
    ['salih', 'Tepsi her sabah iner {kh}. Otuz yıldır. Sorma.']],
    ipucu: 'Salih’in yolunu kesersen kızar ama bir şey söyler. Susarsan, ondan bir şey kazanırsın; ne olduğunu sonra anlarsın.',
    choices: [
      { t: 'Yolunu kes: “Tepsi kime gidiyor, Salih Usta?”', to: 'a7a', set: 'yolunu_kesti', guven: { salih: -1 } },
      { t: 'Bir şey sorma. Ona bir bardak çay koy.', to: 'a7b', set: 'cay_koydu', adim: 'g1_yali.salih', guven: { salih: +1 } },
      { t: 'Bir şey deme. Pencereden onu izle.', to: 'a7c', set: 'salihi_izledi' }] },

  a7a: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Tepsinin kenarını tutuyorsun, Salih bırakmıyor. İkiniz de tepsiye yapışmış öyle kalıyorsunuz.'],
    ['salih', 'Bir kediye gidiyor. Mahzende bir kedi var. Yaşlı. Gözleri görmüyor.'],
    [N, 'Yalan, biliyorsun. O da bildiğini biliyor. Bırakıyorsun.'],
    ['salih', 'Kedi çorba içmez mi dersin? Bu evin kedisi içer.'],
    [N, 'Bıyığının altında bir şey kıpırdıyor. Gülümseme değil; otuz yıl önceki bir gülümsemenin hatırası.'],
    [N, 'Kapıda duruyor, arkasını dönmeden konuşuyor.'],
    ['salih', 'Üçüncü basamağa basma dedim. Kaldır demedim. Kaldırma da demedim. Ama ben demedim diye sen de yapma.'],
    [N, 'Kapı kapanıyor. Elini koklayınca çorba değil, lavanta kokusu alıyorsun.']],
    next: 'g1salih' },

  a7b: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Mutfaktan iki bardak çay getiriyorsun, birini uzatıyorsun. Salih önce bardağa, sonra sana bakıyor.'],
    [N, 'Oturmuyor. Kapının yanında üç yudumda içip bardağı sessizce bırakıyor.'],
    ['salih', 'Otuz yıldır bu evde bana kimse çay koymadı.'],
    [N, 'Bir şey daha diyecek gibi bıyığını sıvazlıyor. Vazgeçiyor.'],
    ['salih', 'Öğlen çarşıya inerim. İki saat yokum. Ev sana emanet. Ev, {kh}. Mahzen değil.'],
    [N, 'Çıkarken şapkasını hafifçe kaldırıyor. Dünden beri ilk selam.'],
    [N, 'Bardağı yıkarken fark ediyorsun: Salih çay içerken bir kere bile mahzen kapısına sırtını dönmedi.']],
    next: 'g1salih' },

  a7c: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Perdenin arkasına geçiyorsun. Salih tepsiyi mutfakta bırakıp bahçeye çıkıyor, elinde sadece o küçük kâğıt.'],
    [N, 'Kulübenin kapısında okuyor. Gözlüğünü takıp bir daha okuyor.'],
    [N, 'Kâğıdı gömleğinin cebine, tam kalbinin üstüne koyup denize bakıyor.'],
    [N, 'Omuzları sarsılıyor. Ağlıyor mu gülüyor mu, buradan çıkaramıyorsun.'],
    [N, 'Bir kâğıt parçası adamı ancak iki türlü böyle sarsar: ya çok güzel bir haber, ya çok eski bir yara.'],
    [N, 'Dönüp doğrudan senin pencerene bakıyor. Perdeyi bırakıyorsun ama geç.'],
    [N, 'Az sonra kulübenin bacası tütüyor. Kâğıdı mı yaktı, ısınıyor mu, bilemiyorsun. Bütün sabah dışarı çıkmıyor.']],
    next: 'g1salih' },

  a8: { set: 'yali', bolum: 'Öğle', mood: 'gergin', on: [], lines: [
    [N, 'Öğlen Salih elinde fileyle yokuştan iniyor. Köşeyi döner dönmez yalı konuşmaya başlıyor: borular, camlar, kendi ayak seslerin.'],
    [N, 'Telefonun çalıyor. Arayan Kerem.'],
    ['kerem', 'Günaydın! Yani tünaydın. Gece nasıldı? Rahat uyudun mu? Lütfen evet de.'],
    ['kerem', 'Bu arada alıcının mimarı bu hafta gelecekmiş. Mahzeni görmek istiyor, eskiden kayıkhaneye açılan bir kapı varmış. Haberin var mı?'],
    [N, 'Mahzendeki taşın ılıklığı hâlâ avucunda gibi.', 'atladi'],
    [N, 'Basamağın altındaki o boş ses hâlâ kulağında.', 'carpiya_bakti'],
    [N, 'Gece gözünü kırpmadın, gözlerin yanıyor. Gündüz bakınca gece olanlar hem rüya gibi uzak, hem yara gibi yakın.'],
    [N, 'Piyanonun önündeki kırmızı halının kenarında küçük, beyaz bir düğüm var. Kerem konuşurken gözün ondan ayrılmıyor.'],
    [N, 'Kerem’in sesi neşeli ama bir şey bekliyor. Sen susunca o da susuyor.']],
    ipucu: 'Kerem’e anlattığın şey ona hem yük olur hem yakınlık. Anlatmadığın ise yalnızca senin olur.',
    choices: [
      { t: 'Her şeyi anlat: ses, nota, tepsi.', to: 'a8a', set: 'kereme_anlatti', guven: { kerem: +1 } },
      { t: '“Her şey yolunda. Sadece borular.”', to: 'a8b', set: 'kereme_yalan' },
      { t: '“Bu gece gel de kendin dinle.”', to: 'a8c', set: 'kerem_davet', guven: { kerem: +1 } }] },

  a8a: { set: 'yali', mood: 'gergin', on: [], lines: [
    [N, 'Anlatıyorsun. Kerem bir kere bile sözünü kesmiyor, sadece nefesi geliyor.'],
    ['kerem', 'Tamam. Bunu söylemem doğru mu bilmiyorum ama satış bitene kadar aramızda kalsın.'],
    ['kerem', 'Kızın kaybolduğu gece polis Salih Usta’yı üç gün tutmuş. Dosyada yazıyor. Delil yok diye bırakmışlar.'],
    ['kerem', 'İfadesinde tek bir cümle varmış: kızı mahzene kendisi indirmiş. Gerisini söylememiş. Üç gün boyunca.'],
    [N, 'Hattın öbür ucunda Kerem yutkunuyor, duyuyorsun.'],
    ['kerem', 'Ben Salih Usta’yı severim, ilk gün bana simit getirdi. Ama sevmek başka, bilmek başka. Bu hafta kapını kilitle. Emlakçın olarak değil, şey olarak... Neyse. Kilitle işte.'],
    [N, 'Pencereden bakıyorsun. Kulübenin kapısı kapalı ama bacası tütüyor. Oysa Salih çarşıdaydı.']],
    next: 'a8d' },

  a8b: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Borular! Biliyordum. Eski evler gece konuşur. Bizim evdekiler horlardı.'],
    [N, 'Kerem rahatlıyor, gülüyor. Kapatıyorsun.'],
    [N, 'Tam o an salonda, güpegündüz, o tek nota çalıyor. Kısa, kuru. Biri öksürmüş gibi.'],
    [N, 'Piyanoya bakıyorsun. Kimse yok. Ortadaki tuş gözünün önünde yavaşça yukarı kalkıyor.'],
    [N, 'Kerem’e yalan söyledin ve ev duydu. Kibarca öksürdü.']],
    next: 'a8d' },

  a8c: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Bu gece mi? Ben mi? Gece yarısı mı? Olur. Yani... olur. Şarap getiririm. Sesler şarap sever mi?'],
    ['kerem', 'Ciddiyim, gelirim. Bir şartla: mahzene ben inmem. Kapıda ışık tutarım. Herkesin bir yeteneği var, benimki ışık tutmak.'],
    [N, 'Telefonu kapatınca gülümsediğini fark ediyorsun. Bu evde ilk kez.'],
    [N, 'Sonra mahzen kapısına bakıyorsun. Gülümseme yerinde, içi boşalıyor.'],
    [N, 'Bu gece o sesi yine duyacaksın ama bu sefer yanında biri olacak. Bu daha mı az korkutucu, daha mı çok? Bilmiyorsun.']],
    next: 'a8d' },

  a8d: { set: 'bahce', bolum: 'Bahçe', on: [], lines: [
    [N, 'Kapıyı açınca deniz havası yüzüne çarpıyor. Martılar iskele direklerine dizilmiş, tek tek sana bakıyor.'],
    [N, 'Mahzene inmeden önce bu eve bir de dışarıdan bakmak istiyorsun.'],
    [N, 'Gündüz bahçe masum: yabani otlar, eski taş havuz, kurumuş çeşme, ortada yaşlı bir gül ağacı. Dalları taze budanmış.'],
    [N, 'Otuz yıldır bırakılmış bir bahçe, bir tek o gül hariç. Ona biri her gün bakıyor.'],
    [N, 'Bahçenin dibinde, sahil duvarına yaslı taş bir kemer: kayıkhane. Demir kapı paslı ama menteşeler parlak. Önündeki çakıllar ezile ezile patika olmuş.'],
    [N, 'Kapı içeriden kilitli. Anahtar deliğinden sadece karanlık, bir de su sesi.'],
    [N, 'Yalının deniz tarafında, toprağın hemen üstünde, parmaklıklı küçük bir pencere görüyorsun. Parmaklığa kırmızı bir yün ipliği dolanmış.'],
    [N, 'Pencere kayıkhaneyle mahzen arasında. Ama içeriden mahzenin o tarafında pencere görmemiştin, orada sadece taş vardı.', 'atladi'],
    [N, 'Kulübenin aralık kapısından bakıyorsun: sedir, soba, duvarda Kasım 1996’da kalmış bir takvim.'],
    [N, 'Sedirde açık bir dikiş kutusu. İçinde iğne iplik yok, düğüm düğüm kırmızı yün yumakları var.'],
    [N, 'Salih bir saate döner, belki erken.']],
    next: 'a9' },

  a9: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Mahzen kapısı. Gündüz bile merdivenin dibi görünmüyor, feneri yakıyorsun.'],
    [N, 'Birinci, ikinci, önünde üçüncü: yeni tahta, tebeşir çarpısı. Salih bu sabah tam burada eğilmişti.'],
    [N, 'Tahtanın duvar tarafında tırnak sığacak bir aralık var. Çivi yok, tahta sadece yerine oturtulmuş.'],
    [N, 'Kenarda kurşun kalemle çizilmiş küçük bir ok aşağıyı gösteriyor.'],
    [N, 'İçinden bir ses Salih’i tekrarlıyor: basma. Öbür ses diyor ki: kaldırmak basmak değil ki. İkincisi sana daha çok benziyor.'],
    [N, 'Gün ışığı ancak iki basamak iniyor ve tam üçüncüde bitiyor. Biri sınırı oraya çizmiş gibi.'],
    [N, 'Salih’in dönmesine bir saat var, belki az. Kerem’e göre fırının önünde hep bir sigara yakarmış. Umarım bugün de canı çeker.'],
    [N, 'Kerem’in lafı kulağında: polis Salih’i üç gün tutmuş.', 'kereme_anlatti']],
    ipucu: 'Ne yaparsan yap, tahta kalkacak. Değişen, yanında kimin olacağı ve geride ne bırakacağın.',
    choices: [
      { t: 'Tırnaklarını aralığa sok, tahtayı kaldır.', to: 'a10', set: 'basamagi_kaldirdi', guven: { salih: -1 } },
      { t: 'Feride’yi çağır. Birlikte kaldırın.', to: 'a9b', set: 'feride_tanik', guven: { feride: +1 } },
      { t: 'Bir bıçağın ucuyla, iz bırakmadan kaldır.', to: 'a10', set: 'iz_birakmadi' }] },

  a9b: { set: 'mahzen', mood: 'gergin', on: ['feride'], lines: [
    [N, 'Beş dakika sonra Feride kapıda. Elinde fener, tornavida, hırkası yanlış iliklenmiş.'],
    ['feride', 'Otuz yıldır bu kapının önünden geçiyorum. Bir kere açık görmedim.'],
    [N, 'Eşikte ayağını birinci basamağa koyup çekiyor, yine koyuyor.'],
    [N, 'Aşağıdan gelen havayı koklayıp gözlerini kapatıyor.'],
    ['feride', 'Lavanta. Hâlâ. Otuz yıl sonra hâlâ.'],
    ['feride', 'Ben buradan tutarım. Işığı. Sen kaldır.'],
    [N, 'Sesi bir an çocuk sesine dönüyor. Sekiz yaşında bir kızla otuz sekiz yaşında bir kadın aynı feneri tutuyor.'],
    ['feride', 'Annem buna hiç inanmazdı, ben de inanmam. Ama söyleyeyim: bu evde her kuşakta bir kız kaybolurmuş, derdi annem. Neyse, boş ver.'],
    [N, 'Fener omzunun üstünden üçüncü basamağa düşüyor. Tornavidayı aralığa sokuyorsun.']],
    next: 'a10' },

  a10: { set: 'mahzen', mood: 'gergin', on: ['feride?feride_tanik'], delil: 'basamak_notu', son: true, lines: [
    [N, 'Tahta beklediğinden hafif. Tahta değil bu, kapak. Yıllardır bir şeyin üstünü örten bir kapak.'],
    [N, 'Altında taşa oyulmuş, ayakkabı kutusu kadar bir boşluk var.'],
    [N, 'Kaldırırken kenarı taşa sürtüyor, tebeşir çarpısının bir kolu siliniyor.', 'basamagi_kaldirdi'],
    [N, 'Bıçağın ucu tahtayı tüy gibi kaldırıyor, tebeşire dokunmuyorsun bile. Kimse anlamaz. Herhalde.', 'iz_birakmadi'],
    [N, 'Feride arkanda nefesini tutuyor ama feneri tutan eli artık titremiyor. Korku bir yerden sonra meraka dönüyor.', 'feride_tanik'],
    [N, 'Elinde fener, kulağında kalbin. Yukarıda kimse yok, aşağıda da yok. Olmamalı yani.', '!feride_tanik'],
    [N, 'Boşlukta boyası dökülmüş eski bir lokum kutusu var.'],
    [N, 'Kutunun yanından ince bir tel geçiyor, tahtanın altına bağlı, duvara gidiyor. Basamağa basan teli çeker, tel de aşağıda bir şey çaldırır.'],
    [N, 'Olay şu: basamak düpedüz bir kapı zili. Basmayan “gelmedim” der, basan aşağıdakine “geliyorum” der.'],
    [N, 'Piyanodaki tel geliyor aklına. Bu ev tellerle dolu ve konuşuyor. Kendi kendine değil, biriyle.', 'tel_buldu'],
    [N, 'Kapağı açıyorsun. Menteşe paslı ama ses yok. Bu evde her şey yağlanmış, ses çıkmasın diye.'],
    [N, 'İçinde bir deste kâğıt. En üstteki yeni, öbürleri sararmış, kenarları ufalanmış.'],
    [N, 'Kâğıt ılık. Bir avucun ılıklığı. Birkaç saat önce biri yazmış, katlamış.'],
    [N, 'En üstte eğik, titiz bir kurşun kalem yazısı: “Yeni gelen basmadı. İyi.”'],
    [N, 'Altında, kâğıdı neredeyse yırtacak kadar bastırarak: “Adı ne?”'],
    [N, 'Altına cevap için boşluk bırakılmış. Kutuda ucu yeni açılmış bir kurşun kalem var.'],
    [N, 'Kalem avuç içi kadar kısa; yıllardır aça aça kullanılmış.'],
    [N, 'Kupürdeki “Aramayın” yazısı geliyor aklına. Aynı eğim, aynı titizlik.', 'oda_bakti'],
    ['feride', 'Bu Salih’in yazısı değil. Salih kendi adını bile kocaman büyük harflerle yazar.', 'feride_tanik'],
    [N, 'Alttaki sararmış kâğıtların hepsinde aynı yazı, hepsi kısa birer soru. Birini okumaya kalmadan bahçe kapısında bir menteşe gıcırdıyor.'],
    [N, 'Bir şeyi çakıyorsun: not sana değil, Salih’e yazılmış. Salih bu sabah eğildiğinde okumuş ama cevap yazmamış. Adını o vermemiş.'],
    [N, 'Yani aşağıdaki kişi seni soruyor. Adını. Senin adını. Sırtından aşağı bir soğuk iniyor.'],
    [N, 'Aşağıda, mahzenin dibinde bir şey kıpırdıyor. Belki fare, belki rüzgâr. Belki de adını bekleyen biri.']],
    gelecek: 'Gelecek bölüm: Duvarın Ardındaki Ses. Kutuya adını yazarsan biri onu okuyacak. Yazmazsan da öğrenecek.' }
} };
