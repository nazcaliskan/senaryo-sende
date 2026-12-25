import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 1: "Basma Sakın"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/GECE_KANON.md
// İlk akşam: Salih'in kuralı, Kerem ve satış, piyano, gece yarısı yirmi bir vuruş, mahzen merdiveni, şafakta tepsi,
// üçüncü basamağın altındaki kutu. Sesli bölüm: eski kayıtlı cümleler aynen korundu (ses arşivi).
// Mekânlar: yali, mahzen, kuzguncuk_oda (Feride'nin ahşap evi).
// Büyük kararlar: k1_soz_ver / k1_soz_sor / k1_soz_alay (a1, Salih'in kuralı),
//   k1_basamak_bas / k1_basamak_atla / k1_basamak_geri (a5, gece yarısı merdivende; süreli).
// Bölüm içi küçük bayraklar (sonraki bölümler okumaz): satisi_sordu, kerem_yaka, piyano_caldi, oda_bakti, mutfak_bakti,
//   el_salladi, ust_kat, tel_buldu, feride_kapi, feride_hatta, yolunu_kesti, cay_koydu, salihi_izledi, kereme_anlatti,
//   kereme_yalan, kerem_davet, basamagi_kaldirdi, feride_tanik, iz_birakmadi.

export const bolum1 = { ad: 'Basma Sakın', start: 'g1soguk',
  gorevler: [
    { id: 'g1_yali', ad: 'Bir hafta, bir kural', alt: 'Bir hafta boş bir yalıda kalacaksın. Para peşin. Tek kural: mahzene inme. Üçüncü basamağa basma.',
      adimlar: [{ id: 'kural', ad: 'Kurala söz ver' }, { id: 'salon', ad: 'Yalıyı tanı' }, { id: 'feride', ad: 'Komşunla yazış' },
        { id: 'tel', ad: 'Piyanonun sırrına bak' }, { id: 'salih', ad: 'Bekçinin güvenini kazan' }], gerek: 3,
      odul: { not: 'İpucu: bu evde biri her gece yirmi bir kere vuruyor. Sayıyı unutma.' } }],
  nodes: {
  g1soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısı, dar ve dik bir mahzen merdiveni. Üçüncü basamağın üstünde tebeşirle çizilmiş bir çarpı var.'],
    [N, 'Aşağıdan bir vuruş geliyor; tam yirmi bir kere, hiç şaşmadan. Sonra yukarıdaki boş salonda bir piyano tuşu kendi kendine çalıyor.'],
    [N, 'Bu akşam bir bekçi sana tek bir kural söyleyecek. Sen de ona bir cevap vereceksin.']],
    next: 'a1' },

  a1: { set: 'yali', mood: 'gece', bolum: 'Bölüm 1 · Basma Sakın', on: ['salih', 'kerem'], soru: 'Salih’in kuralına ne diyeceksin?',
    tepki: [{ satir: 4, secenekler: [{ t: 'Bir hafta, tamam.', y: 1, cevap: 'Harika. Bir hafta göz açıp kapayıncaya kadar geçer.' }, { t: '(başını salla)', y: 0 }, { t: 'Neden ben?', y: -1, cevap: 'İlana bir tek sen cevap verdin de ondan.' }] }],
    lines: [
    [N, 'Olay şu: ilanda “bir hafta boş bir yalıda kal, para peşin” yazıyordu. Sen de aradın. Şimdi bekçi anahtarları avucuna bırakıyor ama en paslısını geri çekiyor.'],
    [N, 'Arkanda koca kapı kapanıyor. Sabuncuzade Yalısı’nın taşlığındasın; tuz, rutubet ve nereden geldiği belli olmayan bir lavanta kokusu.'],
    [N, 'Salih ellisinde ama altmış gösteriyor. İri, ağır, bıyığı tütünden sararmış. Gözünü senden kaçırıyor.'],
    [N, 'Kerem de satışı yapan emlakçı. Genç, ceketi bir beden büyük, dosyayı kalkan gibi göğsüne bastırmış.'],
    ['kerem', 'Kısaca: ev satılıyor. Yedi gün sonra pazartesi sabahı tapuda imza. Sigorta o güne kadar evde biri kalsın diyor.'],
    ['kerem', 'O biri de sensin işte. Kalorifer var, sıcak su var, internet yok. Ama manzara var, manzara internetten iyidir.'],
    [N, 'Salih’in gözü merdiven altındaki alçak, koyu yeşil kapıda.'],
    ['salih', 'Her odaya girebilirsin. Yalnız mahzene inme.'],
    [N, 'Paslı anahtarı iç cebine koyup düğmeyi ilikliyor. Eli bir süre düğmenin üstünde kalıyor.'],
    ['salih', 'İnecek olursan da üçüncü basamağa basma.']],
    ipucu: 'Salih’e ne dersen de, iki hafta boyunca aynı adamla yaşayacaksın. Değişecek olan, sana ne kadarını anlatacağı.',
    choices: [
      { t: '“Söz. İnmeyeceğim.”', to: 'a1b', set: 'k1_soz_ver', adim: 'g1_yali.kural', guven: { salih: +1 },
        buyuk: 'Salih’e söz verdin. Salih verilen sözü unutmaz.' },
      { t: 'Gözlerinin içine bak: “Neden?”', to: 'a1b', set: 'k1_soz_sor',
        buyuk: 'Salih’e kuralın nedenini sordun. Cevap vermedi ama aklına yazdı.' },
      { t: 'Gül: “Ne var aşağıda, hayalet mi?”', to: 'a1b', set: 'k1_soz_alay', guven: { kerem: +1, salih: -1, basamak: +1 },
        buyuk: 'Salih’in kuralına güldün. Ev bunu duydu.' }] },

  a1b: { set: 'yali', mood: 'gece', on: ['salih', 'kerem'], lines: [
    [N, 'Salih başını hafifçe eğiyor, omzundan yük kalkmış gibi.', 'k1_soz_ver'],
    ['salih', 'Sözünün eri ol. Bu evde sözünü tutanlara bir şey olmaz.', 'k1_soz_ver'],
    [N, 'Salih uzun uzun yüzüne bakıyor. Cevap verecek sanıyorsun, vermiyor.', 'k1_soz_sor'],
    ['salih', 'Bazı soruların cevabı insanın sırtına biner. Bir haftalık iş için değmez.', 'k1_soz_sor'],
    [N, 'Kerem kahkahayı basıyor, Salih gülmüyor ve kahkaha taş duvarlarda utana utana sönüyor.', 'k1_soz_alay'],
    ['salih', 'Hayalet olsa iyiydi. Hayaletin karnı acıkmaz.', 'k1_soz_alay'],
    [N, 'Salih çıkıyor, ayak sesleri bahçede uzaklaşıyor. Az sonra iskelenin yanındaki kulübenin kapısı gıcırdıyor.'],
    [N, 'Kapı kapanmadan Salih’in kendi kendine mırıldandığını duyuyorsun: “Biri daha.” Ne demek şimdi bu?'],
    ['kerem', 'Kusura bakma. Salih Usta otuz yıldır burada bekçi. Eve o alışmış, ev ona değil. Gel, salonu göstereyim. Piyanoyu görünce hak vereceksin.']],
    next: 'a2' },

  a2: { set: 'yali', mood: 'gece', on: ['kerem'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Ya da ne?', y: 1, cevap: 'Hiç. Salih Usta siliyordur. Kesin o.' }, { t: '(piyanoya bak)', y: 0 }, { t: 'Korktun mu?', y: -1, cevap: 'Ben mi? Yok canım. Emlakçı korkmaz.' }] }],
    lines: [
    [N, 'Salon Boğaz’a bakan upuzun bir oda. Kadife perdeleri güveler yemiş, afiyet olsun.'],
    [N, 'Her şey beyaz örtülerin altında. Bir tek köşedeki siyah piyano açıkta ve üstünde bir zerre toz yok.'],
    ['kerem', 'Garip, değil mi? Her yer toz, piyano tertemiz. Salih Usta siliyordur herhalde. Ya da...'],
    [N, 'Cümleyi bitirmiyor ama piyanodan çaktırmadan bir adım uzaklaşıyor.'],
    [N, 'Halılar sarılıp duvara dizilmiş. Bir tek piyanonun önündeki koyu kırmızı küçük halı serili, hem de yepyeni.'],
    ['kerem', 'Aslında anlatmam yasak. Ama bir hafta burada yaşayacaksın, bil. Bu evin bir hikâyesi var. Emlakçılar hikâyeli evi sevmez.'],
    [N, 'Dışarıda vapur düdük çalıyor. Kerem önce saatine, sonra sana bakıyor.']],
    ipucu: 'Kerem gitmeden ondan bir şey alabilirsin: bir bilgi, bir yakınlık ya da kulağında kalacak bir ses.',
    choices: [
      { t: 'Sor: “Bu ev neden otuz yıl boş kaldı?”', to: 'a2a', set: 'satisi_sordu' },
      { t: 'Ceketinin yakasını düzelt: “Bu kadar gergin olma.”', to: 'a2b', set: 'kerem_yaka', guven: { kerem: +1 } },
      { t: 'Piyanonun başına geç, tuşlara dokun.', to: 'a2c', set: 'piyano_caldi' }] },

  a2a: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    ['kerem', 'Kısa cevap: satılamazdı. Tapu bir kızın adına. Nermin Sabuncuzade. Otuz yıl önce bir kasım gecesi kaybolmuş.'],
    ['kerem', 'Ölmüş değil, kaybolmuş. Cesedi bulunmayanın evi kimseye kalmaz, hukuk böyle.'],
    [N, 'Kerem dosyasını göğsüne bastırıyor.'],
    ['kerem', 'Geçen ay mahkeme gaiplik kararı verdi. Yani devlet “bu kız yok” diyor. Kuzeni Tayfun Bey mirasçı oldu. Satış da benim ilk büyük işim.'],
    ['kerem', 'Tayfun Bey otuz yılda bu yalıya bir kere gelmedi. Evi ilk kez benim telefonumda gördü. “Şu yeşil kapı ne?” dedi. “Mahzen” dedim. “Betonlarız” dedi.'],
    ['kerem', 'Pazartesi tapudayız. O zamana kadar ev sakin dursun, tek istediğim bu.'],
    [N, '“Sakin” derken gözü mahzen kapısında. Kendini de ikna etmeye çalışıyor belli ki.']],
    next: 'g1ara' },

  a2b: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Elini uzatıyorsun; Kerem önce irkiliyor, sonra kıpırdamıyor. Yaka düzeliyor, kulakları kızarıyor.'],
    ['kerem', 'Gergin miyim? Değilim. Yani biraz. İlk büyük satışım. Bir de... kimse bana evde karşıma sen çıkacaksın dememişti.'],
    [N, 'Ne demek istediğini soracakken dosyaya gömülüyor. Bir kâğıt düşüyor, ikiniz birden eğiliyorsunuz, kafalar az kalsın çarpışıyor.'],
    ['kerem', 'Sigortanın bulduğu kişiyi kastettim. Yani evde kalacak kişiyi. Yani seni. Tamam. Ben artık susuyorum.'],
    [N, 'Yerdeki kâğıt tapunun fotokopisi. Malik hanesinde bir kadın adı yazıyor: Nermin Sabuncuzade.'],
    ['kerem', 'Otuz yıl önce bir kasım gecesi kaybolmuş. Geçen ay mahkeme gaiplik kararı verdi. Kuzeni Tayfun Bey mirasçı oldu. Pazartesi tapudayız.'],
    ['kerem', 'Bir şey olursa ara. Gece yarısı bile olsa. Hele gece yarısıysa.']],
    next: 'g1ara' },

  a2c: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Kapak sessizce kalkıyor. Tuşlar sararmış ama hepsi yerinde. Parmaklarını aşağıdan yukarı gezdiriyorsun.'],
    [N, 'Her tuş biraz akortsuz ama ses veriyor. Ortadaki bir tuş hariç: iniyor, kalkıyor, çıt yok.'],
    ['kerem', 'O tuş hep öyleymiş. Akortçu getirdik, içine baktı, “Ben bu tuşa dokunmam” dedi. Parasını bile almadan gitti.'],
    [N, 'Bir daha basıyorsun. Bu sefer içeriden, çok derinden, metal bir şeyin gerildiğini duyar gibisin.'],
    ['kerem', 'Neyse. Sen çalabiliyorsun demek. Güzel. Bu ev biraz müziği hak ediyor.'],
    [N, 'Kapağı kapatırken parmağın o tuşta kalıyor. Öbürlerinden soğuk; altından cereyan geçiyor sanki.'],
    ['kerem', 'Tapu bir kızın adına. Otuz yıl önce bir kasım gecesi kaybolmuş. Geçen ay mahkeme gaiplik kararı verdi. Pazartesi tapudayız.']],
    next: 'g1ara' },

  // Mini oyun (ara): Kerem gitmeden salona bak.
  g1ara: { set: 'yali', mood: 'gece', lines: [
    [N, 'Kerem dosyalarını arabaya taşıyor. Salon bir dakikalığına senin.']],
    ipucu: 'Boş evde toz olur. Tozun olmadığı yerlere bak.',
    oyun: { tur: 'ara', soru: 'Bu salon gerçekten otuz yıldır boş mu?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'mum', ad: 'Kordonun dibindeki mum', t: 'Kırmızı kordonun dibinde yarısına kadar yanmış bir mum. Fitili taze. Otuz yıldır boş bir evde kim mum yakar?' },
        { yer: 'hali', ad: 'Eşikteki halı', t: 'Eşiğe serilmiş halının düğümleri yeni, renkleri canlı. Bu halı otuz yıllık değil, en fazla birkaç aylık.' },
        { yer: 'sol_pencere', ad: 'Karşı odadaki cam', t: 'Karşı odadaki perdenin arkasında, camın tozunda bir avuç izi var, içeriden. Biri burada durup denize bakmış.' },
        { yer: 'sandalye', ad: 'Kordon direği', bos: true, t: 'Kordon direğine Kerem’in dosyası yaslanmış. Kapağında kırmızı harflerle yazıyor: “Acil satılık.”' },
        { yer: 'sag_pencere', ad: 'Açık kapı', bos: true, t: 'Açık kapının ardından yan evin penceresi görünüyor. Bir perde kıpırdıyor, sonra duruyor.' },
        { yer: 'parke', ad: 'Parke', bos: true, t: 'Parke her adımda gıcırdıyor. Bu evde gizlice yürümek için evi çok iyi bilmek lazım.' }],
      sonucMetni: { tamam: 'Taze bir fitil, yeni bir halı, camda bir avuç izi. Bu ev boş değil.', eksik: 'Kerem kapıdan sesleniyor. Tur yarım kalıyor.' } },
    choices: [
      { t: 'Salonu tanıdın.', to: 'a3', sonuc: 'tamam', set: 'salon_tam', adim: 'g1_yali.salon' },
      { t: 'Salona şöyle bir baktın.', to: 'a3', set: 'salon_yarim' }] },

  a3: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Kerem gidiyor, farları yokuşta kayboluyor ve ev bir anda büyüyor.'],
    [N, 'Bir hafta, yedi gece. Parmaklarınla sayıyorsun, çocukken korkunca yaptığın gibi.'],
    [N, 'Akşam iniyor. Karşı kıyıda lambalar tek tek yanıyor, bu kıyıda yanan tek pencereler seninkiler.'],
    [N, 'Bir de yandaki ahşap evin üst kat penceresi. Perdenin arkasında bir yüz var; bakar bakmaz perde kapanıyor.'],
    [N, 'Mutfaktan suyunu alıp dönüyorsun ve kapıda kalıyorsun: piyanonun taburesi dışarı çekilmiş. Az önce öyle miydi? Emin değilsin.'],
    [N, 'Yatmadan evi bir tanıman lazım. Ne de olsa bir haftalığına senin evin, öyle dediler.']],
    ipucu: 'Bu evin her köşesi bir şey saklıyor. Hangisini açarsan, gece yarısı aklına o gelecek.',
    choices: [
      { t: 'Üst kattaki kapalı odaya çık.', to: 'a3a', set: 'oda_bakti', delil: 'kupur' },
      { t: 'Mutfağa in, kendine bir çay demle.', to: 'a3b', set: 'mutfak_bakti', delil: 'bardak' },
      { t: 'Pencereden yan evdeki yüze el salla.', to: 'a3c', set: 'el_salladi', guven: { feride: +1 } }] },

  a3a: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Merdivenin sonundaki kapı sıkışmış, omuzlayınca açılıyor. Bir genç kız odası; otuz yıl önce nasıl bırakıldıysa öyle.'],
    [N, 'Aynanın önündeki saç fırçasında birkaç tel saç var. Bembeyaz.'],
    [N, 'Komodindeki şiir kitabını açınca arasından sararmış bir gazete kupürü kayıp yere düşüyor.'],
    [N, '“Sabuncuzade Yalısı’nın kızı Nermin Hanım kayıp. En son mahzene indiği görüldü. Deniz taranıyor.” Tarih: on beş kasım.'],
    [N, 'Kupürün arkasında eğik, titiz bir kurşun kalem yazısı. Tek kelime: “Aramayın.”']],
    next: 'a3d' },

  a3b: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Mutfak taş zeminli ve buz gibi. Köşede eski bir ocak, öbür köşede vızır vızır çalışan yepyeni bir buzdolabı.'],
    [N, 'Lavabonun yanında iki ince belli çay bardağı ters duruyor. İkisi de ıslak.'],
    [N, 'Kerem ev yıllardır boş demişti. Boş evde bulaşık da yıkanıyormuş demek.'],
    [N, 'Bardaklardan birinin dibinde ince, kırmızı bir iz. Ruj değil; halıcıların iplik boyadığı kök boya gibi.'],
    [N, 'Su kaynarken bahçeye bakıyorsun. Salih’in kulübesinde ışık var; bir gölge pencereden geçip bu yana bakıyor.']],
    next: 'a3d' },

  a3c: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Elini kaldırıyorsun. Bir süre hiçbir şey olmuyor, sonra perde aralanıyor.'],
    [N, 'Otuzlarında, koyu uzun saçlı bir kadın. El sallamıyor; fincanını şerefe der gibi kaldırıyor.'],
    [N, 'Sonra parmağıyla senin evini, aşağıyı, yerin altını gösteriyor. Ve yavaşça başını iki yana sallıyor.'],
    [N, 'Perde kapanıyor. Bir dakika sonra telefonuna kayıtsız bir numaradan mesaj geliyor.'],
    [N, '“Ben Feride. Yan evdeyim. Kerem numaranı verdi, ona kızma. Gece bir ses duyarsan korkma. Ama inme. Kapım açık.”']],
    next: 'a3d' },

  a3d: { set: 'yali', mood: 'gece', bolum: 'Gece 23.00', on: [], lines: [
    [N, 'Saat on bir. Yukarıdaki yataklar sana yabancı bakıyor; sen salondaki kanepeye battaniye seriyorsun.'],
    [N, 'Gece ev başka konuşuyor: tahta çıtırdıyor, pervazlar ıslık çalıyor, deniz gündüzkünden yakın.'],
    [N, 'Üst katta bir kapı kendi kendine, kibarca tık diye kapanıyor. Rüzgâr, diyorsun. Rüzgâr kapıyı bu kadar kibar kapatmaz ama.']],
    ipucu: 'Gece ilk sesin peşine düşmek de, düşmemek de bir alışkanlığın başlangıcıdır.',
    choices: [
      { t: 'Kalk, üst kata çık. Kapılara bak.', to: 'a3e', set: 'ust_kat' },
      { t: 'Battaniyeyi başına çek.', to: 'a3e', set: 'battaniye' }] },

  a3e: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Üst kattaki bütün kapılar kapalı, kızın odası da. Kapı kolunu tutuyorsun; kol hâlâ ılık.', 'ust_kat'],
    [N, 'Battaniyeyi başına çekiyorsun. Battaniye de lavanta kokuyor.', 'battaniye'],
    [N, 'Bahçenin ucunda Salih’in kulübesinin ışığı yanıyor. Bilmek garip şekilde iyi geliyor. Sonra o da sönüyor.']],
    next: 'g1mesaj' },

  // Mini oyun (sohbet): gece yarısına bir dakika kala Feride.
  g1mesaj: { set: 'yali', mood: 'gece', lines: [
    [N, 'On bir elli dokuz. Telefon titriyor.']],
    ipucu: 'Feride otuz yıldır bu evi pencereden izliyor. Ona ne yazdığın, sana ne kadarını anlatacağını değiştirir.',
    oyun: { tur: 'sohbet', kim: 'feride', soru: 'Yan evden Feride yazıyor.', akis: [
      ['feride', 'Uyumadın. Salonun ışığı yanık.', 'el_salladi'],
      ['feride', 'Ben yan evdeki. Feride. Numaranı Kerem verdi. Salonun ışığı yanık, uyumadığını biliyorum.', '!el_salladi'],
      ['feride', 'Bir dakika sonra başlar.'],
      { secenek: [
        { t: 'Ne başlar?', y: 0, cevap: [['feride', 'Dinlersen duyarsın.']] },
        { t: 'Korkutmaya mı çalışıyorsun?', y: -1, cevap: [['feride', 'Hayır. Ben korkmamaya çalışıyorum. Otuz yıldır.']] },
        { t: 'Sen de mi duyuyorsun?', y: 1, cevap: [['feride', 'Her gece.'], ['feride', 'Kimseye söylemedim. Sana söylüyorum.']] }] },
      ['feride', 'Sayma. Sayarsan uyuyamazsın.'],
      { secenek: [
        { t: 'Kaç kere?', y: 1, cevap: [['feride', 'Yirmi bir. Hiç şaşmaz.']] },
        { t: 'Saymam. Uyurum.', y: 0, cevap: [['feride', 'Uyuyamazsın. Kimse uyuyamadı.']] },
        { t: 'Saçmalık bu.', y: -1, cevap: [['feride', 'Peki.']] }] },
      ['feride', 'Bir şey olursa kapım açık. Ama inme.']],
      sonucMetni: { iyi: 'Saat gece yarısı. Ekran karardığı anda aşağıdan bir ses geliyor.', orta: 'Feride “görüldü” bırakıyor. Saat gece yarısı.', kotu: 'Feride yazmayı bırakıyor. Yan evin son ışığı da sönüyor.' } },
    choices: [
      { t: 'Feride’yle yazıştın.', to: 'a4', sonuc: 'iyi', set: 'feride_yazisti', adim: 'g1_yali.feride' },
      { t: 'Telefonu kapattın.', to: 'a4', set: 'feride_sustu' }] },

  a4: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Aşağıdan boğuk, ritimli bir ses geliyor. Tak. Tak. Tak. Biri bir şeye vuruyor, acele etmeden, sayarak.'],
    [N, 'Ses ayaklarının altından geliyor; döşemeden geçip kemiklerine kadar çıkıyor.'],
    [N, 'Sen de sayıyorsun: sekiz, dokuz, on. Aralar hiç değişmiyor. Makine değil bu, kalp de değil. Bir insanın sabrı.'],
    [N, 'Tam yirmi bir vuruş. Sonra kesiliyor ve sessizlik kulağını çınlatıyor.'],
    [N, 'Ve köşedeki piyanonun bir tuşu kendi kendine basılıyor. Uzun, temiz, tek bir nota.'],
    [N, 'Akşam sana cevap vermeyen o ortadaki tuş. Başka birine tertemiz cevap veriyor.', 'piyano_caldi'],
    [N, 'Kupürün arkasındaki o tek kelime aklına geliyor: Aramayın.', 'oda_bakti'],
    [N, 'Gözünün önüne mutfaktaki iki ıslak bardak geliyor. Biri kimin içindi?', 'mutfak_bakti'],
    [N, 'Telefonunun ekranında Feride’nin mesajı hâlâ açık duruyor: Kapım açık.', 'el_salladi'],
    [N, 'Kalkıyorsun, parke buz gibi. Gözün üç yerde: yeşil kapıda, yan evin karanlık penceresinde, piyanonun kapağında.']],
    ipucu: 'Aşağı inersen sesin kaynağına, piyanoya bakarsan notanın nasıl çaldığına, komşuya gidersen bu evin geçmişine yaklaşırsın.',
    choices: [
      { t: 'Feneri al, mahzene in.', to: 'a5', set: 'dogrudan_indi' },
      { t: 'Önce piyanonun kapağını kaldır, içine bak.', to: 'a4p', set: 'piyanoya_bakti' },
      { t: 'Yan eve koş, Feride’nin kapısını çal.', to: 'a6', set: 'feride_kosu', guven: { feride: +1 } }] },

  a4p: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Piyanonun kapağını kaldırıyorsun. Teller, çekiçler, keçeler. Karanlık bir orman.'],
    [N, 'Fenerle bakınca ortadaki tuşun çekicinde bir şey görüyorsun: piyano telinden ince, paslı, çekice düğümlenmiş bir tel.'],
    [N, 'Tel aşağı iniyor, piyanonun tabanındaki delikten parkeye, iğne deliği kadar bir yarığa giriyor.'],
    [N, 'Teli hafifçe çekiyorsun. Gergin. Öbür ucu aşağıda bir yere bağlı.'],
    [N, 'Tam o an tel parmaklarının arasında titriyor. Biri aşağıdan dokundu.'],
    [N, 'Elini çekiyorsun, çekiç yerine oturuyor. Telin geçtiği tahtada binlerce kez sürtünmekten parlamış ince bir oluk var.']],
    ipucu: 'Tel bir yere gidiyor. Ucunu izlersen yalnız kalırsın; birini çağırırsan bir tanığın olur.',
    choices: [
      { t: 'Telin gittiği yere, mahzene in.', to: 'a5', set: 'tel_buldu', adim: 'g1_yali.tel', delil: 'piyano_teli', guven: { iz: +1 } },
      { t: 'Teli bırak, Feride’nin kapısını çal.', to: 'a6', set: 'tel_buldu', adim: 'g1_yali.tel', delil: 'piyano_teli', guven: { iz: +1, feride: +1 } }] },

  a6: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Tek başımayım.', y: 1, cevap: 'Bu gece değilsin.' }, { t: '(içeri gir)', y: 0 }, { t: 'Sana ne?', y: -1, ifade: 'kizgin', cevap: 'Haklısın. Bana ne. Yine de gir.' }] }],
    lines: [
    [N, 'Sen daha çalmadan kapı açılıyor. Feride yün hırkaya sarınmış, saçlar dağınık, gözler uykusuz.'],
    ['feride', 'O yalıda mı kalıyorsun? Tek başına mı? Gel içeri. Kapıyı kapat.'],
    [N, 'Ev kitap, kâğıt ve soğumuş çay kokuyor. Pencerenin önünde yalıya dönük tek bir sandalye var.'],
    ['feride', 'Otuz yıl önce o evin kızı bir gece mahzene indi, bir daha çıkmadı. Ben sekiz yaşındaydım. O gece de bu penceredeydim.'],
    ['feride', 'O günden beri her gece yarısı aynı ses gelir. Salih de her sabah elinde tepsiyle yalıya girer, eli boş çıkar. Kime, hiç sormadım.'],
    ['feride', 'Teli mi buldun? O piyanoyu Nermin çalardı. Hep o notayı. Akşamları babasına “buradayım” demek için.', 'tel_buldu'],
    [N, 'Feride çekmeceden bir el feneri çıkarıp avucuna bırakıyor.'],
    ['feride', 'İneceksin, biliyorum. Bari karanlıkta inme.']],
    ipucu: 'Feride kapıya kadar gelir, aşağı inmez. Ondan ne istediğin, yarın sana nasıl bakacağını değiştirir.',
    choices: [
      { t: '“Kapıya kadar gel. Yeter.”', to: 'a5', set: 'feride_kapi', guven: { feride: +1 } },
      { t: '“Telefonu kapatma. Sesini duyayım.”', to: 'a5', set: 'feride_hatta' },
      { t: 'Feneri al, teşekkür et, tek başına git.', to: 'a5', set: 'feride_tesekkur' }] },

  a5: { set: 'mahzen', mood: 'gece', on: [], soru: 'Üçüncü basamağa basacak mısın?', lines: [
    [N, 'Mahzen kapısının kilidi yok. Menteşeler gıcırdamıyor bile; biri özenle yağlamış.'],
    [N, 'Kapının iç yüzünde tırnakla kazınmış bir çocuk çizimi: kare, üçgen, bir kapı ve kapının içinde tek bir nokta.'],
    [N, 'Merdivenin başındasın. Fener titriyor, aşağıdan soğuk, tuzlu hava geliyor.'],
    [N, 'Birinci basamak, ikinci. Üçüncünün tahtası öbürlerinden yeni ve üstünde tebeşirle bir çarpı var.'],
    [N, 'Aşağıdan çok hafif bir fısıltı geliyor. Kelimeleri seçemiyorsun ama aynı cümle dua gibi dönüp duruyor.'],
    [N, 'Salih’e söz vermiştin. Ayağın ikinci basamakta havada kalıyor.', 'k1_soz_ver'],
    [N, 'Teli izleyerek geldin. Tel duvardan çıkıp merdivenin yanından aşağı iniyor ve karanlıkta kayboluyor.', 'tel_buldu'],
    [N, 'Arkanda, kapının ağzında Feride duruyor. Bir adım bile içeri girmiyor.', 'feride_kapi'],
    [N, 'Telefon kulağında. Feride hiçbir şey söylemiyor, yalnızca nefes alıyor.', 'feride_hatta']],
    sure: 8, ipucu: 'Basamak bir şey bekliyor. Basarsan aşağıdaki seni duyar; atlarsan onun gibi inersin.',
    choices: [
      { t: 'Üçüncü basamağa bütün ağırlığınla bas.', to: 'a5bas', set: 'k1_basamak_bas', guven: { nermin: -1, basamak: +1 },
        buyuk: 'Üçüncü basamağa bastın. Aşağıda biri bunu duydu.' },
      { t: 'Üçüncüyü atla, sese doğru in.', to: 'a5atla', set: 'k1_basamak_atla', delil: 'tebesir',
        buyuk: 'Üçüncü basamağı atlayıp mahzene indin.' },
      { t: 'Geri çık, kapıyı kapat. Sabahı bekle.', to: 'a5geri', set: 'k1_basamak_geri', varsayilan: true, guven: { salih: +1 },
        buyuk: 'O gece mahzene inmedin. Kapının öbür yanındaki nefesi dinledin.' }] },

  a5bas: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Ayağını üçüncü basamağa koyup bütün ağırlığını veriyorsun. Tahta hafifçe çöküyor.'],
    [N, 'Çok derinden ince bir zil sesi geliyor. Bir kere.'],
    [N, 'Tahtaya parmak boğumunla vuruyorsun. Tok değil, boş bir ses. Altında boşluk var.'],
    [N, 'Fısıltı kesiliyor. Aşağıda bir şey devriliyor, sonra çıplak ayak sesleri hızla uzaklaşıyor.'],
    [N, 'Yukarıda mahzen kapısı yavaşça, gıcırtısız kapanıyor. Tık.'],
    [N, 'Sabaha kadar gözün yeşil kapıda. Bir ara uyukluyorsun; uyanınca altından sızan soğuk kesilmiş. Biri öbür tarafta bir şeyi kapatmış.']],
    next: 'a7' },

  a5atla: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Üçüncüyü atlıyorsun. Dördüncü gıcırdıyor, ses duvarlarda büyüyor ve fısıltı anında kesiliyor.'],
    [N, 'Aşağıdasın. Eski fıçılar, üst üste sandalyeler, örtülü bir ayna. Arka duvar yekpare taş.'],
    [N, 'Kimse yok ama hava kıpırdıyor. Duvarın dibinden gelen ince bir esinti fenerin alevini yana yatırıyor.'],
    [N, 'Esintinin geldiği yerde aralık yok. Avucunu taşa koyuyorsun. Taş ılık.'],
    [N, 'Kasım gecesi, deniz dibinde bir taş ılık olmaz. Ya öbür tarafta bir şey ısınıyor, ya biri ona uzun süre yaslanmış.'],
    [N, 'Üçüncüyü yine atlayıp koşa koşa çıkıyorsun. Kapı kilitli değil, salon boş. Ama battaniyen yerde; sen kanepede bırakmıştın.']],
    next: 'a7' },

  a5geri: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Ayağını geri çekiyorsun. İkinci, birinci, kapı. Kilit yok, arkasına bir sandalye dayıyorsun.'],
    [N, 'Fısıltı kesiliyor. Yerine başka bir ses geliyor: kapının öbür yüzünde, çok yakında, biri derin derin nefes alıyor.'],
    [N, 'Nefes uzaklaşıyor. Biri aşağı iniyor ve adımlarını sayıyorsun: bir, iki, boşluk, dört.'],
    [N, 'Üçüncüye basmıyor.']],
    next: 'a7' },

  a7: { set: 'yali', mood: 'safak', bolum: 'Şafak', on: ['salih'], delil: 'tepsi',
    tepki: [{ satir: 1, secenekler: [{ t: 'Duydum.', y: 1, cevap: 'Bilirim. Yüzünden belli.' }, { t: '(sus)', y: 0 }, { t: 'Neyi?', y: -1, cevap: 'Hiç. Eski ev konuşur.' }] }],
    lines: [
    [N, 'Şafak vakti kilitte anahtar dönüyor. Salih elinde üstü örtülü bakır bir tepsiyle giriyor; seni görünce duraksamıyor bile.'],
    ['salih', 'Gece bir şey duydun mu diye sormayacağım. Duydun. Herkes duyar.'],
    [N, 'Örtünün altından belli: bir tas çorba, bir dilim ekmek, ince belli bir bardak, katlanmış bir kâğıt. Tek kişilik.'],
    [N, 'Salih mahzen kapısını açıp iniyor. Birinci, ikinci, üçüncüyü atlıyor. Ama atlarken eğilip orada bir şey yapıyor.'],
    [N, 'Biraz sonra çıkıyor. Tepsi aşağıda kalmış; elinde dörde katlanmış başka bir kâğıt var.'],
    ['salih', 'Tebeşir silinmiş. Basmışsın.', 'k1_basamak_bas'],
    ['salih', 'Aşağıdaydın. Dördüncü basamak söyledi.', 'k1_basamak_atla'],
    ['salih', 'Kapıya sandalye dayamışsın. İyi etmişsin.', 'k1_basamak_geri'],
    ['salih', 'Tepsi her sabah iner {kh}. Otuz yıldır. Sorma.']],
    ipucu: 'Salih’in yolunu kesersen kızar ama bir şey söyler. Susarsan ondan bir şey kazanırsın.',
    choices: [
      { t: 'Yolunu kes: “Tepsi kime gidiyor, Salih Usta?”', to: 'a7a', set: 'yolunu_kesti', guven: { salih: -1 } },
      { t: 'Bir şey sorma. Ona bir bardak çay koy.', to: 'a7b', set: 'cay_koydu', adim: 'g1_yali.salih', guven: { salih: +1 } },
      { t: 'Bir şey deme. Pencereden onu izle.', to: 'a7c', set: 'salihi_izledi' }] },

  a7a: { set: 'yali', mood: 'safak', on: ['salih'], lines: [
    [N, 'Kapının önüne geçiyorsun. Salih durup sana tepeden bakıyor.'],
    ['salih', 'Bir kediye gidiyor. Mahzende bir kedi var. Yaşlı. Gözleri görmüyor.'],
    [N, 'Yalan, biliyorsun. O da bildiğini biliyor.'],
    ['salih', 'Kedi çorba içmez mi dersin? Bu evin kedisi içer.']],
    next: 'a8' },

  a7b: { set: 'yali', mood: 'safak', on: ['salih'], lines: [
    [N, 'Mutfaktan iki bardak çay getiriyorsun, birini uzatıyorsun. Salih önce bardağa, sonra sana bakıyor.'],
    ['salih', 'Otuz yıldır bu evde bana kimse çay koymadı.'],
    ['salih', 'Öğlen çarşıya inerim. İki saat yokum. Ev sana emanet. Ev, {kh}. Mahzen değil.'],
    [N, 'Bardağı yıkarken fark ediyorsun: Salih çay içerken bir kere bile mahzen kapısına sırtını dönmedi.']],
    next: 'a8' },

  a7c: { set: 'yali', mood: 'safak', on: ['salih'], lines: [
    [N, 'Perdenin arkasına geçiyorsun. Salih bahçeye çıkıyor, elinde yalnızca o küçük kâğıt var.'],
    [N, 'Kulübenin kapısında okuyor. Gözlüğünü takıp bir daha okuyor.'],
    [N, 'Kâğıdı gömleğinin cebine, tam kalbinin üstüne koyup denize bakıyor. Omuzları sarsılıyor.'],
    [N, 'Sonra dönüp doğrudan senin pencerene bakıyor. Perdeyi bırakıyorsun ama geç.']],
    next: 'a8' },

  a8: { set: 'yali', mood: 'gergin', bolum: 'Öğle', on: [], lines: [
    [N, 'Öğlen Salih elinde fileyle yokuştan iniyor. Telefonun çalıyor; arayan Kerem.'],
    ['kerem', 'Günaydın! Yani tünaydın. Gece nasıldı? Rahat uyudun mu? Lütfen evet de.'],
    ['kerem', 'Bu arada alıcının mimarı bu hafta gelecekmiş. Mahzeni görmek istiyor; eskiden kayıkhaneye açılan bir kapı varmış.'],
    [N, 'Kerem’in sesi neşeli ama bir şey bekliyor. Sen susunca o da susuyor.']],
    ipucu: 'Kerem’e anlattığın şey ona hem yük olur hem yakınlık. Anlatmadığın yalnızca senin kalır.',
    choices: [
      { t: 'Her şeyi anlat: ses, nota, tepsi.', to: 'a8a', set: 'kereme_anlatti', guven: { kerem: +1 } },
      { t: '“Her şey yolunda. Sadece borular.”', to: 'a8b', set: 'kereme_yalan' },
      { t: '“Bu gece gel de kendin dinle.”', to: 'a8c', set: 'kerem_davet', guven: { kerem: +1 } }] },

  a8a: { set: 'yali', mood: 'gergin', on: [], lines: [
    [N, 'Anlatıyorsun. Kerem bir kere bile sözünü kesmiyor.'],
    ['kerem', 'Kızın kaybolduğu gece polis Salih Usta’yı üç gün tutmuş. Dosyada yazıyor. Delil yok diye bırakmışlar.'],
    ['kerem', 'Ben Salih Usta’yı severim, ilk gün bana simit getirdi. Ama bu hafta kapını kilitle. Ciddiyim.'],
    [N, 'Telefonu kapatınca kulübenin bacasına bakıyorsun. Salih çarşıda ama baca tütüyor.']],
    next: 'a9' },

  a8b: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Borular! Biliyordum. Eski evler gece konuşur. Bizim evdekiler horlardı.'],
    [N, 'Kerem rahatlıyor, gülüyor. Kapatıyorsun.'],
    [N, 'Tam o an salonda, güpegündüz, o tek nota çalıyor. Kısa, kuru, biri öksürmüş gibi.']],
    next: 'a9' },

  a8c: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Bu gece mi? Ben mi? Gece yarısı mı? Olur. Yani... olur.'],
    ['kerem', 'Bir şartla: mahzene ben inmem. Kapıda ışık tutarım. Herkesin bir yeteneği var, benimki ışık tutmak.'],
    [N, 'Telefonu kapatınca gülümsediğini fark ediyorsun. Bu evde ilk kez.']],
    next: 'a9' },

  a9: { set: 'mahzen', mood: 'gergin', bolum: 'İkindi', on: [], lines: [
    [N, 'Gün ışığı merdivenden ancak iki basamak iniyor ve tam üçüncüde bitiyor.'],
    [N, 'Salih bu sabah tam burada eğilmişti. Tahtanın duvar tarafında tırnak sığacak kadar bir aralık var; çivi yok.'],
    [N, 'Kerem’in lafı kulağında: polis Salih’i üç gün tutmuş.', 'kereme_anlatti'],
    [N, 'Salih’in dönmesine bir saat var, belki daha az.']],
    ipucu: 'Ne yaparsan yap, tahta kalkacak. Değişen, yanında kimin olacağı ve geride ne bırakacağın.',
    choices: [
      { t: 'Tırnaklarını aralığa sok, tahtayı kaldır.', to: 'a10', set: 'basamagi_kaldirdi', guven: { salih: -1 } },
      { t: 'Feride’yi çağır. Birlikte kaldırın.', to: 'a9b', set: 'feride_tanik', guven: { feride: +1 } },
      { t: 'Bir bıçağın ucuyla, iz bırakmadan kaldır.', to: 'a10', set: 'iz_birakmadi', guven: { salih: +1 } }] },

  a9b: { set: 'mahzen', mood: 'gergin', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Bugün açık.', y: 1, cevap: 'Görüyorum. İnanamıyorum ama görüyorum.' }, { t: '(feneri uzat)', y: 0 }, { t: 'Hiç merak etmedin mi?', y: -1, cevap: 'Her gün ettim. Korktum.' }] }],
    lines: [
    [N, 'Beş dakika sonra Feride kapıda. Elinde fener ve tornavida var, hırkasını yanlış iliklemiş.'],
    ['feride', 'Otuz yıldır bu kapının önünden geçiyorum. Bir kere açık görmedim.'],
    ['feride', 'Lavanta kokuyor. Otuz yıl sonra hâlâ. Ben ışığı tutarım, sen kaldır.']],
    next: 'a10' },

  a10: { set: 'mahzen', mood: 'gergin', on: ['feride?feride_tanik'], delil: 'basamak_notu', son: true, lines: [
    [N, 'Tahta beklediğinden hafif çıkıyor. Bu bir basamak değil, bir kapak. Altında taşa oyulmuş küçük bir boşluk var.'],
    [N, 'Boşlukta boyası dökülmüş bir lokum kutusu duruyor. Tahtanın altına bağlı ince bir tel duvara gidiyor: basan teli çekiyor, tel de aşağıda bir zil çaldırıyor.'],
    [N, 'Kutuda bir deste kâğıt var. En üstteki yeni, öbürleri sararmış.'],
    [N, '“Yeni gelen bastı. Neden bastı? Adı ne?”', 'k1_basamak_bas'],
    [N, '“Yeni gelen basmadı. İyi. Adı ne?”', '!k1_basamak_bas'],
    [N, 'Not Salih’e yazılmış. Salih bu sabah okumuş, cevap yazmamış. Adını o vermemiş.'],
    ['feride', 'Bu Salih’in yazısı değil. Salih kendi adını bile kocaman büyük harflerle yazar.', 'feride_tanik'],
    [N, 'Kutuda ucu yeni açılmış, avuç içi kadar kısalmış bir kurşun kalem var. Aşağıda, mahzenin dibinde bir şey kıpırdıyor.']],
    gelecek: 'Aşağıdaki kişi senin adını soruyor. Kutuya ne yazacaksın?' }
} };
