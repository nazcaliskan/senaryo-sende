import { N } from '../_ortak.js';

// Fincandaki Büyü · Mini dizi · Bölüm 3: "Okul Gösterisi" (final)
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: sabah anneannenin son kuralı -> okul yolu (plan ve Kaan) -> okul bahçesinde "ben" diyemeyen Defne ->
// kulis, Ece'yle son konuşma -> gösteri başlar, Defne'nin dileği salonu ele geçirir -> gösteriyi durdurma bulmacası
// ("gösteride" kelimesi) -> karanlık kuliste kese ve termos -> yeşil kapıda Saniye ile Nermin -> son karar.
// Son karar yeşil kapının önünde verilir; Ece'nin solosu yokuşun başındaki salondan duyulur.
// Kural (bu bölümde açılır): cezvede pişen kahve soğuyana kadar cezvenindir. Kurumuş bir dilek, iki ikiz fincan
// aynı cezvenin kahvesiyle doldurulup dileğin kelimeleri söylenerek aynı anda ters çevrilince çözülür ve bedelini geri verir.
//
// Sonlar (hepsi bu bölümde ve index.js'teki `sonlar` sözlüğünde; e1-e4 eski kısa hikâyenin kimlik, ad, ödül ve türüyle):
//   e1 Söylenmeyenler (klasik)       Ece'ye her şeyi anlattıysan (ece_her_sey): dilek dilemeden salona koşarsın.
//   e2 Kelimesi Kelimesine (klasik)   her zaman açık: termosu dökersin, cezveyi anneannene geri verirsin.
//   e3 Müzikal (sapma)               her zaman açık: bütün mahalle şarkı söylesin, gösteri hiç bitmesin.
//   e4 İnce Ayar (klasik)            anneannen geldiyse (anne_geliyor): Saniye ile Nermin fincanları birlikte çevirir.
//   e5 Telvede İki Harf (klasik, YENİ) kaan>=4: Kaan'la fincanları çevirirsin; Nermin özgür kalır.
//   e6 Hiç Gitmesin (karanlik, YENİ)  her zaman açık: anneannenin elli yıl önceki dileğini Ece için tekrarlarsın.
//
// YENİ MEKÂN GEREKİYOR: okul — kulis, sigorta panosu, ışık kabini, projeksiyon perdesi. Şimdilik salon 'gazino', okul bahçesi 'bahce'.
// Karakterler: nermin bu bölümün cast'ında (2. bölümdekiyle aynı).
//
// Önceki bölümlerden okunan bayraklar: dilek_ses, pencere, anne_ayar, tasinma_acik, ece_biliyor, foto_sende, kaan_pesinde, duet,
// hepsini_yazdi (1. bölüm); olmaz, sahte_cezve, nermin_sozu, ceket, kaan_neden, anne_kelime, anneye_kizdi, sarildi, defne_takas,
// ece_kalkan, sustu, dilek_titreme, dilek_korku, dileksiz, defneye_yazdi, izi_sildi, kaana_gosterdi, geri_aldi, kabin,
// nermine_soz, bulusma_fikri, kaan_sorgu, anneye_anlatti, kaana_yazdi, eceye_yazdi (2. bölüm).
// Bu bölümün bayrakları: anne_geliyor / tek_basina, kaanla_plan / eceyle_plan / yalniz_plan, kahve_sozu / boncuk / flort_kacti,
// defne_ben / dolap, ece_her_sey / ece_habersiz / gitme_dedi, isik_kesti / yazi_perdede / alarm, zorla / defne_ortak / kaanla_aldi,
// fincan_bizde, ozur_yazi / ozur_sen / kapi_sustu, ve son kararın bayrakları (son_*).

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] }
};

const sonNodes = {
  e1: { odul: { ad: 'Büyüsüz Fincan' }, end: 'klasik', ad: 'Söylenmeyenler', set: 'gazino', on: ['ece'], t: 'Termosu Kaan’a bırakıp yokuşu koşarak çıkıyorsun. Salonun arka kapısından giriyorsun. Ece sahnede, mikrofonun önünde, salon ona değil Defne’ye dönük. Kimse dinlemiyor. Sen dinliyorsun. Şarkı bitince sahneye çıkıyor, onu kulise çekiyorsun. Karton ayın önünde her şeyi bir kere daha söylüyorsun; adını söyleyemiyorsan kâğıda yazıyorsun, yazamadığını gözlerinle söylüyorsun. “Gitme demeyeceğim” diyorsun. “Git. Ama bil.” Ece önce donuyor, sonra ağlıyor, sonra gülüyor. Sabaha kadar balkonda, kolilerin arasında konuşuyorsunuz. Pazar sabahı kamyonet yokuşu inerken Ece pencereden bir şey uzatıyor: sıradan, beyaz, kulpu biraz eğri bir fincan. “Bunun büyüsü yok” diyor. “Sadece her pazar aynı saatte kahve içelim diye.” Her pazar saat on birde telefon çalıyor. İki kısa, bir uzun. Termos ne oldu, yeşil kapı ne oldu, onu Kaan’dan öğreniyorsun: Nermin Hanım o gece çizginin üstünde sabaha kadar beklemiş ve sabah içeri girerken ilk kez gülümsemiş. Bazı dilekler bir gece daha bekleyebilir. Bazı arkadaşlıklar bekleyemez.' },
  e2: { odul: { ad: 'Kırk Beşlik Karne' }, end: 'klasik', ad: 'Kelimesi Kelimesine', set: 'oda', mood: 'normal', on: ['anne', 'ece'], t: 'Termosun kapağını açıp kahveyi yeşil kapının önündeki toprağa döküyorsun. Buhar bir an yükseliyor, sonra kayboluyor. Kimse bir şey demiyor. Gösteri o gece Defne’nin sesiyle bitiyor; salon onu dinliyor, sen Ece’yi. Ertesi sabah kesenin içinde cezve, iki fincan ve bir boşluk yok artık. Cezveyi anneannene geri veriyorsun. Anneannen onu camlı dolabın en üst rafına, Nermin’in fotoğrafının yanına koyuyor. Pazartesi Nurhan Hoca gösteri karmaşasında kaybolan kâğıtlar yüzünden matematik sınavını yeniden yaptırıyor. Bu sefer kafanda tek bir cevap yok. Kırk beş alıyorsun. Kırk beşin hepsi senin. Anneannen karneye bakıp göz kırpıyor: “Büyünün en zoru, kullanmamaktır.” Hayır kelimesi hâlâ yok. Ama bir gün, Ece’nin pazar telefonunda, ağzından kendiliğinden bir “olmaz” çıkıyor ve ikiniz de gülmekten ölüyorsunuz. Yokuşun sonundaki yeşil kapı hâlâ kapalı. Ama her sabah okul yolunda önünden geçerken Nermin Hanım’a el sallıyorsun ve o da sana sallıyor. Anneannen bir gün sana bir mektup veriyor, zarfı kapalı: “Bunu ona sen götür.” Büyüsüz bir mektup. En zoru.' },
  e3: { odul: { ad: 'Nota Tacı', aks: 'tac' }, end: 'sapma', ad: 'Müzikal', set: 'sokak', mood: 'disko', on: ['ece'], t: 'Fincanları termosla dolduruyorsun ve yokuşa dönüp bağırıyorsun: “Bu gece bütün mahalle şarkı söylesin, gösteri hiç bitmesin!” Kelimesi kelimesine. Salonun camları açılıyor ve Ece’nin solosu sokağa dökülüyor. Bakkal, postacı, simitçi, karşı apartmandaki huysuz teyze, hepsi aynı koreografide. Nermin Hanım bastonunu tef gibi sallayarak bahçe kapısının önünde dans ediyor; çizgiyi geçmiyor ama artık umursamıyor. Gösteri bitmiyor. Pazartesi bitmiyor. Defne sonsuza kadar sunucu ve “herkes yalnızca beni dinlesin” dileği gösteriyle birlikte büyüyor: Defne her sabah mahalleye günün programını şarkıyla anons ediyor. Hayatın artık bir müzikal. Kimse düz konuşamıyor, sen dahil. Hayır diyemiyorsun ama “la la la” diyebiliyorsun ve bu yetiyor. Nurhan Hoca’nın yeniden sınavını şarkı söyleyerek çözüyorsun. Şaşırtıcı biçimde doksan alıyorsun. Anneannen balkonda, mor hırkasıyla, ikinci sesi tutuyor. Ece İzmir’e taşınmıyor; taşınamıyor değil, taşınmak istemiyor, çünkü bir müzikalin ortasında kimse sahneden inmez. Bir gün Kaan seni bir şarkının ortasında öpmeye kalkıyor; tam o anda bütün mahalle nakarata giriyor ve ikiniz de gülmekten devam edemiyorsunuz.' },
  e4: { odul: { ad: 'Sönmüş Nota' }, end: 'klasik', ad: 'İnce Ayar', set: 'gazino', mood: 'normal', on: ['anne', 'ece'], t: 'Anneannen bir fincanı alıyor, Nermin Hanım ötekini. Termosun kahvesi iki fincana eşit bölünüyor. Anneannen gözlüğünü hırkasının ucuyla siliyor. İkisi aynı anda, elli yıl önceki cümleyi söylüyor, bu sefer geri almak için: “Nermin hiç gitmesin.” Fincanlar dönüyor. Telve tabaklara akıyor. Nermin Hanım bahçe kapısındaki beyaz çizginin üstünden geçiyor. Bir adım. İki. Anneannen bir şey söylemek için ağzını açıyor ve elli yıldır bulamadığı kelime geliyor: “Özür dilerim.” Nermin Hanım cevap vermiyor; koluna giriyor. Yokuşu birlikte çıkıyorlar. Salona girdiklerinde Defne sahnede, mikrofonun başında; babaannesinin kapıdan girdiğini görüyor. Nermin Hanım ona bakıyor. Yalnızca ona. Defne mikrofonu Ece’ye uzatıyor: “Onu dinleyin.” Salon yalnızca Defne’yi dinliyor ve Defne Ece’yi dinletiyor. Ece kendi sesiyle söylüyor: biraz titrek, biraz detone, tamamen gerçek. Salon ayakta alkışlıyor. Sen en ön sıradasın, cebinde boş bir fincanla. Gösteriden sonra iki yaşlı kadın kulisteki karton ayın önünde oturup elli yıl önceki şarkıyı söylüyor; biri birinci ses, öteki ikinci. Yüksek yerde ikisinin de sesi çatlıyor. Kimse büyü yapmıyor. Kimse buna gerek duymuyor.' },
  e5: { odul: { ad: 'Mineli Fincan' }, end: 'klasik', ad: 'Telvede İki Harf', set: 'sokak', mood: 'sihir', on: ['kaan'], t: 'Kaan bir fincanı alıyor, sen ötekini. Parmakların kulpta, onunkiler seninkinin yanında. “Nermin gitsin” diyorsunuz aynı anda. “Nereye isterse.” Fincanları ters çeviriyorsunuz. Nermin Hanım bahçe kapısından çıkıyor; önce yokuşun başına, anneannenin penceresinin altına kadar yürüyor, sonra pencereye bir taş atıyor, on altı yaşındaki gibi. Ertesi hafta Kaan babaannesini İzmir’e, denizi görmeye götürüyor. Ece’nin yeni evinin iki sokak ötesine. Bir hafta sonra Kaan geri dönüyor. Sana bir kavanoz deniz kumu, bir de mineli fincanlardan birini getiriyor; Nermin Hanım yollamış, “Kese boş kalmasın” diye. Kaan seni bahçedeki banka çağırıyor. “Benimle bir kahve içer misin?” diye soruyor. “Büyüsüz. Sade. Senin ortan, benim sadem.” Hayır diyemiyorsun. Ama zaten demeyecektin. Telveye bakıyorsun: iki harf, yan yana, aralarında çiziksiz küçük bir kalp. Cezvenin sapındaki çizikli kalbin yanına, bir akşam, anneannenin izniyle, çakıyla iki harf daha kazıyorsunuz. Bu sefer kimse kalbi çizmiyor.' },
  e6: { odul: { ad: 'Kırık Kulp' }, end: 'karanlik', ad: 'Hiç Gitmesin', set: 'sokak', mood: 'gece', on: ['nermin'], t: 'Termosu fincana boşaltıyorsun. Nermin Hanım’ın yüzü bembeyaz oluyor; ne yapacağını senden önce anlıyor. “Yapma” diyor. Fincana eğiliyorsun: “Ece hiç gitmesin.” Kelimesi kelimesine. Pazar sabahı kamyonetin lastiği patlıyor. Pazartesi bilet kayboluyor. Salı Ece’nin babası yolda kalıyor. Ailesi bir ay sonra gidiyor; Ece teyzesinin yanında kalıyor. Kalıyor ve sana her gün gülümsüyor ve her gün biraz daha az konuşuyor. Bir sabah onu okul yolunda, eczanenin önünde bekliyorsun. Gelmiyor. Evine gidiyorsun. Balkonda, kolilerin hâlâ açılmamış olduğu yerde oturmuş, yokuşun başına bakıyor. Bir pencereden bakar gibi. Telve kuruduğunda senden bir kelime daha almış: “Git.” Ece’ye bir gün git diyebilmek isteyeceksin. Diyemeyeceksin. Mineli fincanın kulpu o gece kendiliğinden kırılıyor. Anneannen kırık kulbu avucuna koyuyor ve hiçbir şey demiyor. Söyleyecek kelimesi yok. Senin de. Yokuşun sonunda Nermin Hanım hâlâ çizginin üstünde bekliyor. Şimdi yokuşun başında da biri bekliyor. Mahalle artık iki pencerelik.' }
};

export const sonlar = sonNodes;

export const bolum3 = {
  start: 'c1',
  nodes: {
    c1: { set: 'oda', bolum: 'Bölüm 3 · Okul Gösterisi', mood: 'safak', on: ['anne'], lines: [
      [N, 'Gösteri günü sabahı. Yastığının yanındaki kese bomboş, ağzı açık, içi tersine dönmüş. Bütün gece ona bakmışsın.'],
      [N, 'Bu gece rüyanda bir fincan gördün. İçinde telve değil, bir yokuş vardı. Yokuşun sonunda bir kapı. Kapının önünde iki kız. Biri sana el sallıyordu. Hangisi olduğunu göremeden uyandın.'],
      [N, 'Mutfaktan çaydanlığın düdüğü geliyor. Anneannen masanın başında, önünde dokuz zeytin çekirdeği. Bu sabah çekirdekleri dizmemiş. Avucunda tutuyor.'],
      [N, 'Dün gece kapısını çalıp her şeyi anlattın. Anneannen sabaha kadar uyumamış. Gözlüğü masanın üstünde, camları ilk defa kirli.', 'anneye_anlatti'],
      [N, 'Dün gece Kaan’a yazdın. Sabaha karşı cevabı geldi: “Babaannem bütün gece pencerede oturdu. Kapıyı kilitledi, anahtarı bana verdi. Defne’ye gitmeyeyim diye.”', 'kaana_yazdi'],
      [N, 'Dün gece Ece geldi, sabaha kadar kaldı. Mutfak masasında uyuyakaldı. Gidince yanağında masa örtüsünün deseni vardı. Gülmedin. Gülemedin.', 'eceye_yazdi'],
      ['anne', 'Gel otur. Dinle. Elli yıldır kimseye söylemediğim bir kural var. Annemden duydum, hiç işime yaramadı. Belki sana yarar.'],
      ['anne', 'Kurumuş bir dilek ters çevirmekle dönmez. Ama iki ikiz fincan aynı cezvenin kahvesiyle doldurulur da dileğin kelimeleri söylenerek aynı anda ters çevrilirse, çözülür. Bedelini de geri verir.'],
      [N, 'Anneannen bunu söylerken sesi bir öğretmen gibi. Kural sayar gibi. Ama elleri çekirdekleri sıkıyor, avucunun içinde dokuz küçük taş gibi.'],
      ['anne', 'Elli yıldır bir fincanım vardı, bir de cezvem. İkinci fincan hep yokuşun sonundaydı. Şimdi üçü de aynı evde. Bir başkasının evinde.'],
      [N, 'Anneannen çekirdeklerden birini masaya bırakıyor. Sonra bir tane daha. Dokuz tane diziyor. Bu sefer elleri titremiyor.'],
      ['anne', 'Özür. Bulmuştun. Elli yıldır ağzımın ucunda duruyor. Bir fincan döner de geri gelirse, ilk kime söyleyeceğimi biliyorum.', 'anne_kelime'],
      ['anne', 'Kızgınlığın geçti mi? Geçmesin. Biraz kal kızgın. Bana iyi geliyor. Elli yıldır kimse bana kızmadı.', 'anneye_kizdi'],
      [N, 'Anneannen hırkasının cebinden bir şey çıkarıyor. Dün gece sarıldığında omzuna düşen bir saç tokası. “Unuttun” diyor. Unutmamıştın. Bırakmıştın.', 'sarildi'],
      [N, 'Ağzını açıyorsun, kelimeler sıraya giriyor. Hayır yine yok. Bir de bir ad yok; en sevdiğin adlardan biri. Yerlerinde iki boşluk. Dilin ikisinin arasında gidip geliyor.', 'dilek_titreme'],
      [N, 'Ağzını açıyorsun, kelimeler sıraya giriyor. Hayır yine yok. Bir de bir ad yok; en sevdiğin adlardan biri. Yerlerinde iki boşluk. Dilin ikisinin arasında gidip geliyor.', 'dilek_korku'],
      [N, 'Telefonunda Nurhan Hoca’dan bir mesaj var. Okulun bütün öğrencilerine giden bir mesaj: “Gösteri bu akşam yedide. Herkes yerinde olsun.” Altında, yalnızca sana, ikinci bir satır: “Cuma sınavını unutma.”', 'hepsini_yazdi'],
      [N, 'Pencereden yokuşun sonuna bakıyorsun. Yeşil kapı. Anneannen de bakıyor. İkiniz aynı yere bakıyorsunuz ve ikiniz de aynı şeyi düşünüyorsunuz. Bu akşam.']],
      ipucu: 'Anneanneni bu akşama çağırırsan elli yıllık bir kapıyı aralarsın. Onu evde bırakırsan yükü yalnız taşırsın.',
      choices: [
        { t: 'Anneannenin elini tut: “Bu akşam benimle gel. Nermin Hanım’ın kapısına.”', to: 'c1b', set: 'anne_geliyor', guven: { anne: +1 }, toast: 'Anneannen gözlüğünü sildi.' },
        { t: 'Kalk: “Bunu ben çözeceğim anneanne. Sen evde kal.”', to: 'c1b', set: 'tek_basina', guven: { anne: -1 } }] },

    c1b: { set: 'oda', mood: 'safak', on: ['anne'], lines: [
      [N, 'Anneannen elini çekmiyor. Uzun bir süre öyle kalıyor. Sonra başını sallıyor, bir kere, kısa.', 'anne_geliyor'],
      ['anne', 'Elli yıldır o yokuştan inmedim. Aşağıdaki fırına bile karşı kaldırımdan giderim. Bu akşam ineceğim. Ama koluma girersen.', 'anne_geliyor'],
      [N, 'Anneannen itiraz etmiyor. Bu, itiraz etmesinden daha ağır geliyor. Çekirdekleri tek tek tabağa geri koyuyor.', 'tek_basina'],
      ['anne', 'Peki kuzum. Ben de elli yıl önce kimseye sormadım. Bak ne oldu. Ama sen benden akıllısın. Belki senin yalnızlığın benimkine benzemez.', 'tek_basina'],
      [N, 'Mutfağın penceresinden yokuşa güneş vuruyor. Simitçi tezgâhını açıyor, bakkal kepengi kaldırıyor, bir kedi çöp kutusunun üstünde gerinip esniyor. Gösteri günü her gün gibi başlıyor. Bu en tuhafı.'],
      [N, 'Kapıdan çıkarken anneannen arkandan sesleniyor. “Kuzum. Defne o termosu boşuna taşımıyor. Cezvede pişen kahve soğuyana kadar cezvenindir.”'],
      [N, 'Anneannen bir şey daha söylüyor, sesi alçak. “Bir fincan, bir dilek, kuzum. Termosta ne kadar kahve varsa o kadar dilek. Sabah bir fincan pişirdiyse, bir dilek kaldı demektir.”'],
      [N, 'Ayakkabını giyerken durup düşünüyorsun. Defne’nin termosu. Bahçedeki bank. Fincana dökülen kahve. İlk günden beri gözünün önündeydi.']],
      next: 'c2' },

    c2: { set: 'sokak', bolum: 'Sabah · Okul yolu', on: ['kaan', 'ece'], lines: [
      [N, 'Eczanenin önünde iki kişi bekliyor. Ece, atkısı burnunda. Kaan, ceketi ilikli, saçı yine aynaya bakmadan taranmış. Aralarında bir metre. İkisi de seni görünce aynı anda doğruluyor.'],
      [N, 'Kaan elini kaldırıyor. Bileğinde boncuk yok. Yerinde ince bir iz.'],
      ['kaan', 'Babaanneme verdim. Bu gece kapıda dursun diye. Bir de, uğur getirsin diye. Ben uğura inanmam ama o inanır.'],
      [N, 'Kaan’ın ceketinin cebinde senin üşüdüğün gece hışırdayan nane şekerleri. Bir tane çıkarıp sana uzatıyor. Hiçbir şey sormadan.', 'ceket'],
      [N, 'Kaan sana bakarken bir şey tartıyor. Dün akşam bahçe kapısında sorduğun soru aranızda duruyor. Gözlerini kaçırmıyor ama yaklaşmıyor da.', 'kaan_sorgu'],
      [N, 'Alüminyum cezve hâlâ mutfakta. Kaan’a bir şey vermedin. Kaan bunu biliyor mu? Biliyor. Gözlerinden anlıyorsun; sadece hiçbir şey demiyor.', 'sahte_cezve'],
      [N, 'Ece’nin elinde iki simit. Birini sana uzatıyor, her sabah olduğu gibi. Bu sabah son kez olduğunu ikiniz de söylemiyorsunuz. Simidin susamları parmaklarına yapışıyor.'],
      ['ece', 'Plan lazım. Defne’nin elinde cezve, iki fincan ve bir dilek var. Bizim elimizde bir nane şekeri.'],
      [N, 'Kaan cebinden katlanmış bir kâğıt çıkarıyor. Gösteri programı. Defne’nin el yazısıyla dakikalar, saniyeler. Kapanış şarkısı: yedi kırk iki. Altı çizili. Bir yanında küçük bir fincan çizimi.', 'kaana_yazdi'],
      [N, 'Ece’nin bakışı bir an sana, bir an Kaan’a gidip geliyor. Bir şey anlıyor. Gülümsemiyor ama dudağının kenarı kıpırdıyor.'],
      [N, 'Yokuştan bir otobüs iniyor. Üçünüz de aynı anda başınızı çevirip bakıyorsunuz. Nermin Hanım’ın binemediği otobüsler. Ece’nin pazar sabahı binmeyeceği, çünkü kamyonetle gidecekleri. Kaan’ın her gün izlediği.'],
      [N, 'Defne’nin dileği gösteride başlayacak. Kelimesi kelimesine: gösteride. Akşam yedide. On iki saatiniz var. Ve kimin yanında yürüyeceğine karar vermen gerekiyor.']],
      ipucu: 'Planı kiminle kurarsan, en zor anda elin onun elinde olur. Yalnız kurmak da bir plandır.',
      choices: [
        { t: 'Kaan’a dön: “Defne’yi en iyi sen tanıyorsun. Planı birlikte kuralım.”', to: 'c2b', set: 'kaanla_plan', guven: { kaan: +1 } },
        { t: 'Ece’nin koluna gir: “Sen ve ben. Her zamanki gibi.”', to: 'c2b', set: 'eceyle_plan', guven: { ece: +1 } },
        { t: 'İkisine de bak: “Önce ben Defne’yle konuşacağım. Yalnız.”', to: 'c2b', set: 'yalniz_plan', guven: { defne: +1 } }] },

    c2b: { set: 'sokak', on: ['kaan', 'ece'], lines: [
      ['kaan', 'Defne’nin bir alışkanlığı var. Her şeyi kronometreyle tutar. Gösteri programı onun için kutsal. Program bozulursa Defne de bozulur.', 'kaanla_plan'],
      [N, 'Kaan bunu söylerken defterinin arka sayfasına salonun bir çizimini yapıyor. Sahne, kabin, kulis, sigorta panosu. Kalemi senin elinin yanında duruyor.', 'kaanla_plan'],
      ['ece', 'Ben solo söyleyeceğim. Sen kuliste olacaksın. Defne sahnenin önünde. Arada on adım var. On adımda her şey olur.', 'eceyle_plan'],
      [N, 'Ece planı parmaklarıyla sayıyor. On parmak. Her biri bir adım. Son parmağı senin avucuna koyuyor ve bırakmıyor.', 'eceyle_plan'],
      [N, 'Kaan bir şey diyecek gibi oluyor, sonra başını sallıyor. Ece kaşlarını kaldırıyor ama itiraz etmiyor. “Yalnız” diyorsun. İkisi de bu kelimeyi beğenmiyor.', 'yalniz_plan'],
      [N, 'Sokağın köşesinde simitçi tezgâhını kuruyor. Bir tepsi simit, bir demlik çay. Sizi görünce el sallıyor. Pazartesi ona da hayır diyemediğin için bir simit borcun var. Bunu hatırlayınca gülüyorsun.'],
      [N, 'Ece önden yürüyor, okulun kapısına. Biraz fazla hızlı. Yokuşun ortasında sen ve Kaan kalıyorsunuz. Arada bir metre değil, yarım metre.'],
      ['kaan', 'Bir şey diyeceğim. Bu gece her şey biterse, ya da her şey başlarsa, ki hangisi bilmiyorum...'],
      [N, 'Cümlesi yarıda kalıyor. Boncuğun olmadığı bileğini ovuşturuyor. Eli ne yapacağını bilmiyor.']],
      ipucu: 'Kaan cümlesini sana bırakıyor. Tamamlarsan bir söz verirsin; şakaya vurursan Ece’ye yetişirsin.',
      choices: [
        { t: 'Cümlesini tamamla: “Bu gece her şey bitince, benimle bir kahve iç. Büyüsüz.”', to: 'c3', set: 'kahve_sozu', guven: { kaan: +1 }, toast: 'Kaan’ın kulakları kızardı.' },
        { t: 'Cebindeki bağcık parçasını boş bileğine bağla, bir şey söyleme', to: 'c3', set: 'boncuk', guven: { kaan: +1 } },
        { t: 'Gül: “Önce hayatta kalalım.” Ve Ece’ye yetiş.', to: 'c3', set: 'flort_kacti', guven: { ece: +1 } }] },

    c3: { set: 'bahce', bolum: 'Öğle · Okul bahçesi', on: ['defne'], lines: [
      [N, 'Kaan’ın kulakları kızarıyor. “İçerim” diyor. “Sade. Seninki orta. Anlaşamayacağız.” Sesi yine bunun tam tersini söylüyor.', 'kahve_sozu'],
      [N, 'Ece’nin karton ayın önünde verdiği bağcık parçası. Kaan’ın bileğine bağlıyorsun. Kaan bağcığa bakıyor. Bir şey söylemiyor. Söylemesine gerek yok.', 'boncuk'],
      [N, 'Ece’ye yetişip koluna giriyorsun. Arkada Kaan’ın ayak sesleri yavaşlıyor. Ece kulağına fısıldıyor: “Sen kaçınca çok tatlı oluyorsun.”', 'flort_kacti'],
      [N, 'Öğle arası. Defne çınarın altındaki bankta değil. Bankın önünde ayakta, termosuyla. Kesen omzunda asılı; bordo kadifeye bakınca midende bir şey burkuluyor.'],
      [N, 'Bahçe bugün başka. Çınarın dallarına kâğıttan yıldızlar asılmış; dekor ekibi sabah erkenden gelip asmış. Bir tanesi senin elinden çıktı, hayır diyemediğin pazartesiden. Rüzgârda dönüp duruyor.'],
      [N, 'Ece’nin kâğıt uçağı hâlâ dalda. Kimse indirmemiş. Kuyruğu yağmurdan biraz yumuşamış ama yerinde.'],
      [N, 'Defne’nin çevresinde birkaç öğrenci var, gösteriyle ilgili bir şey soruyorlar. Defne cevap veriyor ama tuhaf cevap veriyor.'],
      ['defne', 'Sunucu sizinle konuşan kişi. Program sizinle konuşan kişinin elinde. Saat yedide herkes yerinde olsun. Sizinle konuşan kişi geç kalanı sevmez.'],
      [N, 'Öğrenciler birbirine bakıyor. Biri kıkırdıyor. Defne’nin yüzü kızarıyor. Ağzını açıyor, bir kelime için. Kelime gelmiyor. Elleriyle göğsünü gösteriyor. Ben, demek istiyor. Diyemiyor.'],
      [N, 'Dün gece telve kurudu. Herkes yalnızca beni dinlesin. Fincan Defne’nin ağzından o gün en çok kullandığı kelimeyi aldı. Ben.'],
      [N, 'Bir çocuk Defne’ye “Sen kimsin ya?” diye şaka yapıyor. Defne ağzını açıyor. Kapatıyor. Yine açıyor. “Gösterinin sunucusu” diyor sonunda, sanki bir başkasından bahsediyormuş gibi.'],
      [N, 'Öğrenciler dağılıyor. Defne yalnız kalıyor. Sana bakıyor. Gözlerinde ilk defa bir korku var. Kendi kendine bir yabancıya dönüşmenin korkusu.'],
      ['defne', 'Biliyorsun. Değil mi? Hayır diyemeyen biri, ben diyemeyen biriyle karşı karşıya. Ne komik. Bu kişi gülmüyor ama.'],
      [N, 'Telvede Defne’nin sorusuna cevap yazmıştın. Neden diye. O da cevap vermişti. Bir kere birinin bana bakmasını istiyorum.', 'defneye_yazdi'],
      [N, 'Pazartesi bankta onun sorusuna soruyla cevap vermiştin. Fincanını verir misin diye. Defne bugün o soruyu hatırlıyor gibi, gözü kesenin bağına gidiyor.', 'defne_takas'],
      [N, 'Pazartesi ona arkanı dönüp yürümüştün. Defne bugün de aynısını yapmanı bekliyor gibi duruyor. Ayakları bir adım geri.', 'sustu']],
      ipucu: 'Defne’nin kaybettiği kelimeyi söylersen ona bir ayna tutarsın. Dolabını açarsan bir sır bulursun ama Defne’yi kaybedersin.',
      choices: [
        { t: 'Yumuşakça söyle: “Ben. Senden ben’i aldı. Biliyorum, çünkü benden de bir şey aldı.”', to: 'c3b', set: 'defne_ben', guven: { defne: +1 }, toast: 'Defne termosunu indirdi.' },
        { t: 'Ders zili çalınca Defne’nin dolabını aç, keseyi ara', to: 'c3b', set: 'dolap', guven: { defne: -1 } }] },

    c3b: { set: 'bahce', on: ['defne'], lines: [
      [N, 'Defne termosunu banka bırakıyor. İki elini dizlerine koyup oturuyor. Bir süre konuşmuyor.', 'defne_ben'],
      ['defne', 'Bu kişi bunu fark etmedi. Bütün gün herkes “sen” dedi, bu kişi cevap veremedi. Bir insan kendine ne der, ben diyemeyince? Bilmiyorsun, değil mi.', 'defne_ben'],
      [N, 'Ben dedi. Bir an. Ağzından kayıp çıktı ve Defne ikiniz de duymamış gibi yapıyor. Sonra fark ediyor, eliyle ağzını kapatıyor. Gözleri doluyor. Bir kere. Fincan bile bilmiyor her şeyi.', 'defne_ben'],
      [N, 'Defne bir süre bahçeye bakıyor. Kâğıttan yıldızlara, dala takılı uçağa, kendi bankına. “Babaannem bu gece gelemez” diyor. “Kapıdan çıkamaz. Bu kişi bunu bile bile dileği tuttu. Bütün salon baksın, bir o bakmasın. Ne garip.”', 'defne_ben'],
      ['defne', 'Akşam. Kulis. Bu kişi seni bekleyecek. Söz vermiyor. Ama bekleyecek.', 'defne_ben'],
      [N, 'Zil çalıyor. Koridor boşalıyor. Defne’nin dolabının kilidi kırık; herkes bilir, kimse dokunmaz. Kapağı açıyorsun.', 'dolap'],
      [N, 'Kese yok. Termos yok. Ama dolabın kapağının iç yüzüne bir fotoğraf yapıştırılmış. Bahçe kapısının önünde Nermin Hanım ve küçük bir kız. Kız bir mikrofon gibi bir tahta kaşık tutuyor. Nermin Hanım ona değil, yokuşun başına bakıyor.', 'dolap'],
      [N, 'Fotoğrafın altında çocuk el yazısıyla: “Bir gün bana da bakacak.” Kapağı kapatıyorsun. Arkanda Defne duruyor. Hiçbir şey demiyor. Bu sefer yüzü taş gibi.', 'dolap'],
      [N, 'Merdivenden inerken Defne’nin termosunun banka bırakılmadığını fark ediyorsun. Yanından hiç ayırmıyor. Kesenin de. Peki fincanlar? Termosla birlikte sallanan çantasının içinde, ince ince tıkırdıyorlar.'],
      [N, 'Öğleden sonra dersleri bir rüya gibi geçiyor. Biyoloji öğretmeni sana soru sormuyor. Nurhan Hoca koridorda seni görüyor, cuma günkü sınavı hatırlatmak için ağzını açıyor, sonra yüzüne bakıp vazgeçiyor.'],
      [N, 'Saat beş. Gösteriye iki saat var. Ayakların seni okuldan çıkarıp yokuş aşağı götürüyor. Ne yapacağını bilmeden.']],
      next: 'c3c' },

    c3c: { set: 'sokak', bolum: 'Saat beş · Yeşil kapı', on: ['nermin'], lines: [
      [N, 'Yeşil kapının önü. Gün daha batmamış; limon ağacının gölgesi kapının çubuklarına vuruyor, bahçenin toprağına çizgili bir hasır gibi seriliyor.'],
      [N, 'Nermin Hanım hasır sandalyede oturuyor. Kucağında bir örgü, şişler hareketsiz. Bileğinde iki mavi boncuk; biri eski, biri bu sabah Kaan’ın bileğinden gelmiş.'],
      ['nermin', 'Geldin. Kaan söylemişti, gelir demişti. Ben gelmez demiştim. İkimizden biri hep yanılıyor.'],
      [N, 'Sözünü hatırlıyor. Bahçeden çıkaracağım demiştin. Nermin Hanım örgüsünü yere bırakıyor ve bu sözü bir şal gibi omzuna alıyor.', 'nermine_soz'],
      [N, 'Yüz yüze dedin. Nermin Hanım saçını taramış, topuzunu yeni bir tokayla tutturmuş. Bir randevuya hazırlanır gibi. Elli yıl geç kalmış bir randevuya.', 'bulusma_fikri'],
      [N, 'Dün akşam Kaan’ı sorguladığını hatırlıyor. Bir kaşını kaldırıyor. “Torunum bütün gece odasında defterine bir şey çizdi” diyor. “Sabah gördüm. Hep aynı şey. Bir fincan ve bir yüz. Yüz senin.”', 'kaan_sorgu'],
      [N, 'Olmaz demiştin Kaan’a. Nermin Hanım bunu biliyor, gülüyor. “Saniye de böyle derdi” diyor. “Hayır demez, olmaz derdi. Aynı inat.”', 'olmaz'],
      [N, 'Mutfaktaki alüminyum cezveyi biliyor. Kaan anlatmış. Kızmıyor. “İyi ettin” diyor. “Sahibi olmayan bir eşyayı kimseye verme. Ben de çok istedim, kimse vermedi.”', 'sahte_cezve'],
      ['nermin', 'O gösteri gecesi Saniye kulisteydi. Ben sahnenin önündeydim. Bavulum yanımda. Trene yetişemeyeceğimi o an anladım. Kapıyı açtım, dışarı çıkamadım. Kapı açıktı ama ben çıkamıyordum.'],
      ['nermin', 'Fincanımı ona fırlattım. Fincan döndü, geri geldi. O zaman anladım, artık bu fincan da kaçamıyordu. İkimiz aynı şeyin esiriydik.'],
      [N, 'Nermin Hanım parmağıyla bahçe kapısının önündeki beyaz çizgiyi gösteriyor. Toprakta, kendi kendine oluşmuş, her sabah durduğu yer.'],
      [N, 'Bahçenin bir köşesinde eski bir radyo duruyor, kablosu duvara sarılı. Kapalı. Nermin Hanım onun hiç açılmadığını söylüyor. “O şarkı orada da çalar” diyor. “Açmasam da.”'],
      ['nermin', 'Bu gece bu çizginin üstünde bekleyeceğim. Saat kaçta olursa. Ben beklemeyi bilirim.'],
      [N, 'Sokağın başından okul zilinin sesi geliyor. Gösteri için son çağrı. Nermin Hanım örgüsünü yeniden alıyor. Şişler bu kez hareket ediyor.']],
      next: 'c4' },

    c4: { set: 'gazino', bolum: 'Kulis · Gösteriden önce', on: ['ece'], lines: [
      [N, 'Kulis. Aynanın etrafındaki ampullerin hepsi bu sefer yanıyor; biri değiştirmiş. Ece aynanın önünde, saçını tutturmaya çalışıyor. Tokası üç kere düşüyor.'],
      [N, 'Ece’nin üstünde annesinin genç kızlıktan kalma lacivert elbisesi. Biraz büyük. Bel kısmını bir çengelli iğneyle toplamış. İğnenin ucu dışarıda; kimse görmesin diye ceketini üstüne almış.'],
      ['ece', 'Gösteriden sonra hiçbir şey söyleme bana. Ne güzeldi, ne kötüydü, hiçbir şey. Sabah kamyonet geliyor. Ben arkama bakmadan bineceğim. Bakarsam binmem.'],
      [N, 'Ece dün gece mutfak masanızda uyuyakaldı. Bu sabah kalkınca sana yalnızca “Hazırım” dedi. Hazır değil. Aynadaki yüzü bunu söylüyor.', 'eceye_yazdi'],
      [N, 'Ece’nin adını söylemek istiyorsun. Boşluk. Ece aynada sana bakıyor. “Bana neden adımla seslenmiyorsun iki gündür?” diye soruyor. Cevap veremiyorsun.', 'dilek_titreme'],
      [N, 'Ece’nin adını söylemek istiyorsun. Boşluk. Ece aynada sana bakıyor. “Adımı mı unuttun?” diyor gülerek. Gülüşü yarıda kalıyor.', 'dilek_korku'],
      [N, 'Ece’nin dünyanın en güzel sesi hâlâ boğazında. Sabah çay demlerken mırıldanmış, mutfak penceresi çatlamış. Gülerek anlatıyor. Gözleri gülmüyor.', 'dilek_ses'],
      [N, 'Ece seçmede yarıda bıraktığı şarkıyı bu gece yedek solist olarak, koronun içinden, tek bir kıtada söyleyecek. Bir kıta. Ona bir şarkı gibi geliyor.', 'kaan_pesinde'],
      [N, 'Kulisin köşesinde, karton ayın arkasında, çay ocağı kaynıyor. Biri gösteri için çay demlemiş. Ocağın üstündeki demlik tıkırdıyor. Kokusu kulise yayılıyor, tozun ve makyajın kokusuna karışıyor.'],
      [N, 'Ece taşınacağını o ilk gece, fincanla senin bildiğini öğrenmişti. Bunu bir kere bile sana kızarak söylemedi. Bu gece de söylemiyor. Ama aynada bakışı bir saniye fazla kalıyor.', 'tasinma_acik'],
      [N, 'Ece tokasını sonunda tutturuyor. Aynadan sana dönüyor. Dudakları kıpırdıyor. Bir şey sormak istiyor ve sen o soruyu biliyorsun. Neden hep sen bana bir şeyler söylemedin?']],
      ipucu: 'Bu gece Ece’ye ne söylersen, o yarın sabah kamyonete onunla binecek. Gerçeği, sessizliği ya da bir isteği.',
      choices: [
        { t: 'Her şeyi anlat: fincanı, dilekleri, anneanneni, Nermin Hanım’ı, kaybettiğin kelimeleri', to: 'c4b', set: 'ece_her_sey', guven: { ece: +1 }, toast: 'Ece tokasını çıkarıp avucuna aldı.' },
        { t: 'Hiçbir şey söyleme. Sadece saçını düzelt: “Gösteriye odaklan.”', to: 'c4b', set: 'ece_habersiz' },
        { t: 'Sor: “Gitmesen olmaz mı?”', to: 'c4b', set: 'gitme_dedi', guven: { ece: -1 }, toast: 'Ece bunu unutmayacak.' }] },

    c4b: { set: 'gazino', on: ['ece'], lines: [
      [N, 'Anlatıyorsun. Doğum günü gecesini, telveyi, hayır kelimesini, yeşil kapıyı, elli yıllık bir dileği. Ece aynanın önünde, bir kere bile sözünü kesmeden dinliyor.', 'ece_her_sey'],
      ['ece', 'Yani, kelimesi kelimesine, beni o kadar seviyorsun ki benim için bir kelime kaybettin. Bunu sen mi söyledin, ben mi uydurdum?', 'ece_her_sey'],
      [N, 'Ece bir süre susuyor. Sonra aynaya dönüp tokasını yeniden takıyor. Elleri titremiyor. “Tamam” diyor. “Şimdi her şeyi biliyorum. Bilmek, korkmaktan daha az korkunç.”', 'ece_her_sey'],
      [N, 'Ece seni ilk kez kucaklamıyor. Alnını alnına dayıyor. Öyle kalıyorsunuz. Arkadan biri “Beş dakika!” diye bağırıyor.', 'ece_her_sey'],
      [N, 'Saçının arkadan kayan tutamını düzeltiyorsun. Ece aynada sana bakıyor, gözlerini kısıyor. Bir şey var, biliyor. Sormuyor. Bu gece sormamayı seçiyor. Senin gibi.', 'ece_habersiz'],
      ['ece', 'Tamam. Odaklandım. Bak, odaklandım. Gözlerim böyle odaklanıyor.', 'ece_habersiz'],
      [N, 'Ece dönüyor. Gözleri bir an kocaman açılıyor, sonra kısılıyor. Ağzı açılıyor. Bir şey söyleyecek ve söylemiyor. Tokayı yere atıyor.', 'gitme_dedi'],
      ['ece', 'Bunu bana neden şimdi soruyorsun? Kamyonete on beş saat kala. Bunu sorma hakkın yoktu. Sen de biliyorsun.', 'gitme_dedi'],
      [N, 'Ece’nin sesi titriyor ve bu sefer şarkıdan değil. Kulisin kapısı açılıyor. Defne başını uzatıyor, kulaklığında ışık yanıyor.', 'gitme_dedi'],
      [N, 'Salondan bir zil sesi. Beş dakika. Koridorda koşuşturma, birinin “Kostümüm nerede?” diye bağırışı, bir kahkaha. Kulisin perdesi rüzgârla kabarıp iniyor.'],
      [N, 'Defne kulisin kapısında. Elinde program. Kese omzunda değil artık. Nerede? Termos elinde, kapağı açık. Buhar yükseliyor.'],
      ['defne', 'Gösteri başlıyor. Yerlerinize. Saat yedi. Gösteride.']],
      next: 'c4a' },

    c4a: { set: 'gazino', bolum: 'Perde arkası · Yedi’ye beş var', on: ['kaan'], lines: [
      [N, 'Perdenin arkası toz ve ter kokuyor. Kalın kumaşın öbür yanından salonun uğultusu geliyor. Sandalye gıcırtıları, bir bebek, birinin öksürüğü, kapıdan giren soğuk.'],
      [N, 'Kaan kabinden inmiş, perdenin kenarında duruyor. Elinde bir el feneri, ışığı yere dönük. Seni görünce feneri kapatıyor. Karanlıkta yalnızca gözleri.'],
      ['kaan', 'Bir şey söyleyeceğim ve sonra sahneye gideceğim, yani ışığa. Sana söylemem gereken şey kabinde söylenmez.'],
      ['kaan', 'Buraya cezve için geldim. Bunu biliyorsun. Ama yarın cezve kimdeyse kimde olsun, ben yine bu okula geleceğim. Yine o yokuştan çıkacağım. Simitçinin önünden geçerken yine yavaşlayacağım.'],
      [N, 'Kaan bunu söylerken sesi titremiyor. Bir şeyi çok kere prova etmiş birinin sesi değil bu. Bir şeyi ilk defa söyleyen birinin sesi. Sana bakarken gözlerini kırpmıyor.'],
      [N, 'Kaan’ın bileğinde senin bağladığın bağcık. Parmağıyla düğümünü yokluyor. Sağlam.', 'boncuk'],
      [N, 'Kaan kahve sözünü hatırlatmıyor. Ama ceketinin cebinden iki şeker çıkarıp avucuna koyuyor. Biri sade için, biri orta için. Şakası bu.', 'kahve_sozu'],
      [N, 'Kaan yokuşta yarım bıraktığı cümleyi bu kez de bitirmiyor. Bitirmesini beklediğini sana göstermiyorsun. Ama ikiniz de biliyorsunuz.', 'flort_kacti'],
      [N, 'Salondan biri perdenin önünden geçiyor, kumaş dalgalanıyor, bir şerit ışık ikinizin yüzüne vuruyor. Kaan gözlerini kısmıyor. Işık geçiyor. Karanlık geri geliyor. Daha yakın.'],
      [N, 'Kaan bir an daha bekliyor. Sonra eğiliyor ve alnını omzuna dayıyor. Bir saniye. Bir nefes. Sonra çekiliyor, feneri yakıyor ve kabinin merdivenine yürüyor.'],
      [N, 'Perdenin öbür yanında salon susuyor. Defne’nin topuk sesleri sahnenin ortasına doğru gidiyor. Mikrofon cızırdıyor. Bir nefes.']],
      next: 'c5' },

    c5: { set: 'gazino', bolum: 'Gösteri · Saat yedi', mood: 'gergin', on: ['defne', 'ece', 'kaan?kaanla_plan'], lines: [
      [N, 'Salon dolu. Ön sırada öğretmenler, arkada veliler, en arkada ayakta duran kardeşler. Kapının yanında Nurhan Hoca bir programı yelpaze gibi sallıyor. Bir dede elinde kamerayla koridorda duruyor, kırmızı ışığı yanıyor.'],
      [N, 'Salon dolu. Perde açılıyor. Defne sahnenin önüne çıkıyor, mikrofonu alıyor. “Hoş geldiniz” diyor.'],
      [N, 'Ve bir şey oluyor. Salondaki bütün başlar aynı anda, aynı açıyla Defne’ye dönüyor. Bir ayçiçeği tarlası gibi. Kimse kıpırdamıyor. Bir bebeğin ağlaması bile yarıda kesiliyor.'],
      [N, 'Defne programı okuyor. Her kelimesi salonun içinde altın bir iplik gibi geziniyor. Koro sahneye çıkıyor, söylemeye başlıyor. Kimse duymuyor. Bütün gözler hâlâ Defne’de. Koro ağzını açıp kapatıyor, sessiz bir akvaryum gibi.'],
      [N, 'Şiir okuyan çocuk sözleri kolunun içinden okuyor. Kimse dinlemiyor. Skeçteki iki öğrenci birbirine bağırıyor. Kimse dinlemiyor. Defne aralarda tek bir cümle söylüyor ve salon gülüyor, alkışlıyor, ağlıyor.'],
      [N, 'Yalnızca Defne. Kelimesi kelimesine. Herkes. Yalnızca. Onu.'],
      [N, 'Kulisin aralığından Defne’nin yüzünü görüyorsun. Gülümsüyor ama gülümsemesi yerinde durmuyor. Bin kişi ona bakıyor ve o kimsenin gözünde kendini bulamıyor. Bakışlar ona değil, dileğe yapışmış.'],
      [N, 'Defne sahnenin önünde bir an susuyor. Salon da susuyor. Defne öksürüyor. Salon kıpırdamıyor, öksürüğü bile dinliyor. Defne’nin eli mikrofonun sapında beyazlıyor.'],
      [N, 'Ön sırada Nurhan Hoca, şiir yazdığı programı dizinin üstünde unutmuş, ağzı hafif açık, Defne’ye bakıyor. Müzik öğretmeni de. Kapının yanındaki dede kamerasını Defne’ye çeviriyor, kırmızı ışık yanıyor.'],
      [N, 'Sen dinleyebiliyorsun. Dilek gösteriyi izleyenler için. Sen izlemiyorsun; kulisin perdesinin arkasındasın. Bir de, kabinde, Kaan’ın gözleri seninkileri arıyor.'],
      [N, 'Ece’nin dünyanın en güzel sesi bile bu dileğin altında boğulacak. Dilek dileğe karşı. Daha yeni olan kazanıyor.', 'dilek_ses'],
      [N, 'Kapanış şarkısına yirmi dakika var. Ece kulisin karanlığında, elinde mikrofon, sana bakıyor. Kimse onu dinlemeyecek. Sen dinleyeceksin. Yetecek mi?'],
      [N, 'Gösteride. Defne bu kelimeyi seçti. Gösteri sürdükçe dilek sürüyor. Peki gösteri durursa?']],
      ipucu: 'Dilek yalnızca gösteride geçerli. Gösteriyi durdurmanın birden çok yolu var; her biri salonda başka bir iz bırakır.',
      choices: [
        { t: 'Kaan’a işaret ver, sigorta panosuna koş, salonun ışıklarını kes', to: 'c5b', set: 'isik_kesti', guven: { kaan: +1 } },
        { t: 'Projeksiyonun bilgisayarına koş, perdeye kocaman yaz: “ARA”', to: 'c5b', set: 'yazi_perdede', guven: { defne: +1 } },
        { t: 'Koridordaki yangın alarmının camını kır', to: 'c5b', set: 'alarm', guven: { anne: -1 } }] },

    c5b: { set: 'gazino', mood: 'gece', on: ['defne'], lines: [
      [N, 'Sigorta panosunun kapağı paslı. Kaan kabinden inip yanında bitiyor, kolunu kapağa dayayıp açıyor. Ana şalter. İkiniz birden indiriyorsunuz.', 'isik_kesti'],
      [N, 'Salon kapkaranlık. Bir saniye sessizlik. Sonra bin kişinin aynı anda nefes alışı. Biri “Ne oluyor?” diye soruyor ve yanındaki ona cevap veriyor. Birbirlerini duyuyorlar. Gösteri durdu.', 'isik_kesti'],
      [N, 'Kabinin merdivenini ikişer ikişer çıkıyorsun. Kapı kilitli değil. İçeride projeksiyon makinesinin fanı vınlıyor, ekranı mavi.', 'yazi_perdede'],
      [N, 'Projeksiyonun bilgisayarı kabinin köşesinde. Klavyeye yazıyorsun, büyük harflerle: ARA. Perdede kocaman, beyaz, beş metrelik üç harf beliriyor.', 'yazi_perdede'],
      [N, 'Söylersen olur, yazarsan gider. Salon yazıyı okuyor. Kimse dinlemiyor ama herkes okuyor. Ara. Kelimesi kelimesine. Gösteriye ara verildi. Başlar yavaş yavaş Defne’den ayrılıyor, birbirine dönüyor.', 'yazi_perdede'],
      [N, 'Koridor boş. Duvarda kırmızı kutu, üstünde “Yalnızca acil durumda” yazıyor. Bu bir acil durum mu? Kelimesi kelimesine, evet.', 'alarm'],
      [N, 'Alarmın camı parmaklarının arasında kırılıyor. Zil bütün okulu sarıyor. Bin kişi aynı anda ayağa kalkıyor, kapılara doğru akıyor. Gösteri durdu. Biri parmağını kesti. Sen.', 'alarm'],
      [N, 'Kalabalık bahçeye dökülürken herkes birbirine bağırıyor, birbirini duyuyor. Dilek gösteride geçerliydi. Gösteri yok. Elinden bir damla kan, bahçenin taşlarına düşüyor.', 'alarm'],
      [N, 'Salonda bir anlığına herkes kendisi oluyor. Nurhan Hoca ön sırada, yanındakine “Ben ne yapıyordum az önce?” diye soruyor. Bir anne kucağındaki çocuğa ilk kez bakıyor gibi bakıyor. Müzik öğretmeni gözlüğünü çıkarıp siliyor.'],
      [N, 'Birileri gülüyor. Birileri söyleniyor. Kimse ne olduğunu bilmiyor ama herkes bir şeyin geçtiğini biliyor. Bir sarhoşluktan uyanır gibi.'],
      [N, 'Karanlıkta kulisin kapısı bir kere açılıp kapanıyor. Karton ayın arkasından bir ses. Bir hıçkırık. Defne.'],
      [N, 'Sesin geldiği yere yürüyorsun. Karton ayın arkası. Telefonunun ışığını yakıyorsun. Işık önce gümüş kenarlı aya vuruyor, sonra yere.'],
      [N, 'Kuliste, aynanın önünde, yere oturmuş. Kucağında kese. Yanında termos. Kulaklığı boynunda, ışığı sönük. Fincanların biri elinde, ters çevrilmiş. İşe yaramamış.'],
      ['defne', 'Çevirdim. Çevirdim, çevirdim. Telve kurumuş. Dönmüyor. Bu kişi... Ben... Kimse bana bakmıyordu zaten. Bana değil, dileğe bakıyorlardı. Babaannem gelmedi bile. Gelemez.'],
      [N, 'Kuliste aynanın ampulleri sönük; yalnızca acil çıkış tabelasının yeşil ışığı var. Defne’nin yüzü yeşil, gözleri kırmızı. Termosun buharı ikinizin arasında yükseliyor.'],
      [N, 'Defne ben dedi. Bir kere. Ağlarken. Fincanın bilmediği yerler var. Kendi dileğini geri almak için fincanı ters çeviriyor ve geri alamıyor. Senin elli yıl önce anneannenin yaptığı gibi.']],
      ipucu: 'Kese Defne’nin kucağında, termos yanında. Nasıl alırsan al, bu kapıdan bir şeyle çıkacaksın. Defne’yi yanına alırsan iki fincanın ikisi de seninle gelir.',
      choices: [
        { t: 'Keseyi kucağından çek al, termosu kap, kapıya koş', to: 'c6', set: ['zorla', 'fincan_bizde'], guven: { defne: -1 } },
        { t: 'Yanına diz çök: “Birlikte bozalım. Senin fincanın, benim fincanım. Babaannen kapıda bekliyor.”', to: 'c6', if: 'defne>=3', set: ['defne_ortak', 'fincan_bizde'], guven: { defne: +1 }, toast: 'Defne termosu sana uzattı.' },
        { t: 'Kaan’ın uzanan elini tut; keseyi ikiniz alın, Defne’ye bir şey söylemeden', to: 'c6', if: 'kaan>=4', set: ['kaanla_aldi', 'fincan_bizde'], guven: { kaan: +1 } }] },

    c6: { set: 'sokak', bolum: 'Gece · Yokuş', mood: 'gece', on: ['kaan?kaanla_plan', 'anne?anne_geliyor'], lines: [
      [N, 'Yokuş aşağı koşuyorsun. Kese göğsüne bastırılı, termos elinde, sıcaklığı avucunu yakıyor. Cezvede pişen kahve soğuyana kadar cezvenindir. Ne kadar zaman? On dakika? Beş?'],
      [N, 'Defne arkanda kaldı. Kapıda “Bekle” diye bağırdı. Beklemedin. Sesi yokuşun başında kayboldu.', 'zorla'],
      [N, 'Defne yanında koşuyor, kurdelesi çözülmüş, saçı yüzünde. Termosu sana o verdi. “Daha sıcak” diyor nefes nefese. “Sabah koydum. Babaannemin cezve fincanı gibi bir termos.”', 'defne_ortak'],
      [N, 'Kaan’ın eli hâlâ elinde. Bırakmayı unuttunuz. Yokuşun virajında ayağın kayıyor; Kaan seni tutuyor, kesenin bağı ikinizin parmaklarına dolanıyor.', 'kaanla_aldi'],
      [N, 'Kaan yanında. Defterine çizdiği salon planı işe yaradı. Şimdi başka bir plan çiziyor kafasında, gözleri yokuşun sonunda.', 'kaanla_plan'],
      [N, 'Ece kulisin kapısına kadar seninle koştu. Orada durdu. “On adım” dedi. “Senin on adımın yokuşta. Benimki sahnede. Kapanış şarkısı benim, dinleyen olmasa da.” Sonra karanlığa geri döndü.', 'eceyle_plan'],
      [N, 'Yokuşun asfaltı ıslak. Akşam bir yağmur geçmiş; sen salondayken. Lambaların ışığı su birikintilerinde ikiye katlanıyor. Her adımda bir lamba ayağının altında kırılıyor.'],
      [N, 'Anneannen yokuşun ortasında, sokak lambasının altında duruyor. Mor hırkası, terlikleri, bir eli duvarda. Elli yıl sonra ilk kez bu yokuşu iniyor. Koluna girmeni bekliyor.', 'anne_geliyor'],
      [N, 'Anneannenin penceresi yokuşun başında aydınlık. Perde aralık. Bir gölge. Gelmedi. Sen gelme demiştin.', 'tek_basina'],
      [N, 'Yokuşun ortasındaki bakkal kepengini indirmiş, ama içeride ışık yanıyor. Bakkal camın arkasından sana bakıyor, bir şey anlamış gibi başını sallıyor. Mahalle uyumuyor. Mahalle bekliyor.'],
      [N, 'Ve yokuşun sonunda yeşil kapı. Kapının arkasında, bahçenin içinde, beyaz çizginin tam üstünde, bastonuna yaslanmış Nermin Hanım. Bileğinde iki mavi boncuk.']],
      next: 'c7' },

    c7: { set: 'sokak', bolum: 'Yeşil kapı', mood: 'gece', on: ['nermin', 'anne?anne_geliyor'], lines: [
      [N, 'Anneannen kapının önünde duruyor. Nermin Hanım kapının arkasında. Aralarında yeşil boyalı demir çubuklar ve elli yıl.', 'anne_geliyor'],
      ['nermin', 'Saniye. Hâlâ hırka giyiyorsun. Hâlâ mor.', 'anne_geliyor'],
      [N, 'Anneannen hırkasının önünü kapatıyor. Elli yıl sonra ilk cümle bir hırka hakkında. Bu kadar basit. Bu kadar zor.', 'anne_geliyor'],
      ['anne', 'Nermin. Hâlâ bastonsuz durabiliyorsun. Bırak onu.', 'anne_geliyor'],
      [N, 'Anneannenin yüzünde bir şey kırılıyor, sonra yeniden toparlanıyor. Bir fincanın kenarındaki çatlak gibi; dökmez ama hep oradadır.', 'anne_geliyor'],
      [N, 'Nermin Hanım bastonu bırakıyor. Bir an sallanıyor. Anneannen elini çubukların arasından uzatıyor. Nermin Hanım tutuyor. İki el, bir kapı, elli yıl.', 'anne_geliyor'],
      [N, 'Anneannen bir şey söylemek istiyor. Dudakları o kelimenin şeklini alıyor. Bir kere. İki kere. Ses yok. Nermin Hanım bekliyor. Elli yıldır beklediği gibi.', 'anne_geliyor'],
      [N, 'Nermin Hanım kapının arkasında. Gözleri senin arkana, yokuşun başına bakıyor. Bir pencereye. Kimse gelmiyor.', 'tek_basina'],
      [N, 'Anneanneni evde bırakmıştın. Şimdi yokuşun başına, onun penceresine bakıyorsun. Perde bir kere kıpırdıyor. Belki rüzgâr. Belki değil.', 'tek_basina'],
      ['nermin', 'Saniye gelmedi. Tabii. Gelseydi şaşırırdım. Elli yıl sonra şaşırmak, kalbe iyi gelmez.', 'tek_basina'],
      [N, 'Kapıda verdiğin sözü hatırlıyorsun. Sizi bu bahçeden çıkaracağım. Nermin Hanım da hatırlıyor; gözü termosta.', 'nermine_soz'],
      [N, 'Yüz yüze konuşun demiştin. İşte. Kapının iki yanında.', 'bulusma_fikri'],
      [N, 'Kaan biraz geride duruyor. Babaannesine yaklaşmıyor. Bu an onun değil, biliyor. Ama elleri ceplerinde değil artık; yanında, hazır, bir şey tutmaya.'],
      [N, 'Yokuşun başından, salonun açık pencerelerinden, bir ses yükseliyor. Bir mikrofon. Bir müzik. Gösteri yeniden başlamış. Ve dilek onunla birlikte uyanıyor; salon yine yalnızca birini dinleyecek.'],
      [N, 'İki kadın bir süre konuşmuyor. Sonra Nermin Hanım gülüyor. Önce sessiz, sonra yüksek. Anneannen de gülüyor. Neye güldüklerini bilmiyorsun. Elli yıl önceki bir şakaya belki. Merdivenin altındaki hademeye. Bir şarkının çatlak yerine.', 'anne_geliyor'],
      ['nermin', 'Biliyor musun Saniye, ben o gün Ankara’ya gitmek istemiyordum zaten. Babam istiyordu. Sen dilek tutmasaydın, ben ağlayarak gidecektim. Kaldım. Ağlayarak kaldım.', 'anne_geliyor'],
      ['anne', 'Seni burada bıraktım. Kelimesi kelimesine. Ben de kaldım, Nermin. O yokuşun başında. Bir adım bile inemedim. Ben senden özgür değildim.', 'anne_geliyor'],
      [N, 'Nermin Hanım torununu soruyor. Kaan’ı değil, Defne’yi. “Defne nerede?” Sesi bir an titriyor. “O kız bana hep bir şey söylemek ister de ben hep pencereye bakarım. Bilirim. Bildiğim için bakarım.”'],
      [N, 'Bahçenin limon ağacından bir limon düşüyor, çizginin üstüne yuvarlanıyor, çizgiyi geçiyor, kapının önünde, kaldırımda duruyor. Nermin Hanım ona bakıyor. Limon geçebiliyor. O geçemiyor.'],
      [N, 'Termos elinde ılık. Daha sıcak değil. Kese açık; iki mineli fincan, bir bakır cezve. Yeterli kahve bir dolum için. İki fincan, bir dönüş, bir dilek.']],
      ipucu: 'Anneannenin kelimesi elli yıldır kayıp. Yazdırırsan kendi eliyle söyler; senin ağzından çıkarsa Nermin onu senden duyar.',
      choices: [
        { t: 'Anneannene kalemini uzat: “Söyleyemiyorsan yaz. Yazarsan gider.”', to: 'c8', if: 'anne_geliyor', set: 'ozur_yazi', guven: { anne: +1 }, toast: 'Anneannen kâğıdı katladı.' },
        { t: 'Nermin Hanım’a dön: “Anneannem diyemiyor. Ben diyeyim. Özür dilerim.”', to: 'c8', set: 'ozur_sen', guven: { kaan: +1 } },
        { t: 'Hiçbir şey söyleme, termosun kapağını aç', to: 'c8', set: 'kapi_sustu', guven: { ece: +1 } }] },

    c8: { set: 'sokak', mood: 'sihir', on: ['nermin', 'anne?anne_geliyor', 'kaan?fincan_bizde'], lines: [
      [N, 'Anneannen kalemi alıyor. Gösteri programının arkasına titrek harflerle bir kelime yazıyor. Katlıyor. Çubukların arasından uzatıyor. Nermin Hanım açıyor. Okuyor. Gözlüğü yok; okumuyor, biliyor.', 'ozur_yazi'],
      [N, 'Özür dilerim, diyorsun. Senin ağzından, anneannenin yerine. Nermin Hanım sana bakıyor, sonra anneannene, sonra yine sana. “Saniye de böyle derdi” diyor. “Hiçbir zaman demedi ama böyle derdi.”', 'ozur_sen'],
      [N, 'Termosun kapağını açıyorsun. Kimse bir şey demiyor. Buhar yükseliyor, çubukların arasından bahçeye süzülüyor. Limon ağacının yaprakları kıpırdıyor.', 'kapi_sustu'],
      [N, 'Cezveyi keseden çıkarıyorsun. Bakır, yokuşun lambasının altında kızıl parlıyor. İçi boş ama hâlâ ılık. Sabah Defne’nin elinde pişmiş kahvenin kokusu duruyor.'],
      [N, 'Kese açık. Sapında S ve N harfleri, aralarında çizikli kalp. İki fincan yan yana, kulpları birbirine dönük, iki eski arkadaş gibi.'],
      [N, 'Yokuşun başından Ece’nin sesi geliyor. Kapanış şarkısı. Gösteri yeniden başladı, dilek de. Ama sen salonda değilsin. Buradan duyuyorsun. Kendi sesi, titrek, çatlak yere yaklaşıyor.'],
      [N, 'Termosun içinden bir tıkırtı geliyor. Fincanlar keseden çıkarken birbirine değiyor, porselenin porselene değişi. İki fincan, elli yıl sonra ilk kez aynı yerde. Biri ötekine bir şey söylüyor gibi.'],
      [N, 'Ve aklının bir köşesinde, en karanlık köşesinde, bir cümle bekliyor. Anneannenin elli yıl önce söylediği. Bir kere söylesen Ece pazar sabahı kamyonete binemez. Kelimesi kelimesine.'],
      [N, 'Elinde tuttuğun termosun ağırlığı değişiyor. Belki kahve soğudukça hafifliyor. Belki sen ağırlaşıyorsun. Gece yarısına daha çok var ama yokuşun bütün lambaları bir an titreşiyor.'],
      [N, 'Kaan yanında. Termosu tutan eline bakıyor, yüzüne bakmıyor. Ne seçersen seç senin yanında kalacağını söylemiyor. Gösteriyor.', 'kaan>=4'],
      [N, 'Nermin Hanım’ın gözleri termosta değil, senin yüzünde. Elli yıl önce bir kızın yüzünde gördüğü bir şeyi arıyor. Bir dileğin kelimelerini tartan bir yüz.'],
      [N, 'Anneannen Nermin’in elini bırakmadan sana dönüyor. Seçimin, diyor gözleri. Cezvenin sahibi sensin.', 'anne_geliyor'],
      [N, 'Defne de burada. Yokuşu seninle indi. Babaannesine yaklaşmıyor. Kapıdan üç adım geride, kurdelesini parmağına dolayarak bekliyor. Nermin Hanım onu görüyor. Bir şey diyecek. Demiyor. Ama gözlerini ondan ayırmıyor.', 'defne_ortak'],
      [N, 'Yokuşun başında kalan Defne’yi düşünüyorsun. Elinden kese çekilirken parmakları nasıl açıldı. Hiç direnmedi. Bunu şimdi fark ediyorsun.', 'zorla'],
      [N, 'Termos ılık. Soğumak üzere. Bir dolum. Bir dönüş. Bir dilek ya da hiç. Yokuşun başında Ece nakaratın yüksek yerine geliyor. Ve duruyor. Bekliyor.']],
      ipucu: 'Bu son karar. Fincanı kime verirsen, elli yıllık hikâyenin sonunu o yazar. Kendi ağzınla dilersen, bedelini de sen ödersin.',
      choices: [
        { t: 'Fincanları anneannenle Nermin Hanım’a ver: elli yıllık dileği birlikte çevirsinler', to: 'e4', if: 'anne_geliyor', set: 'son_ince', guven: { anne: +1 } },
        { t: 'Bir fincanı Kaan’a uzat: “Birlikte çevirelim. Nermin gitsin, nereye isterse.”', to: 'e5', if: 'kaan>=4', set: 'son_kaan', guven: { kaan: +1 } },
        { t: 'Termosu bırak, yokuşu koşarak çık, Ece’ye yetiş', to: 'e1', if: 'ece_her_sey', set: 'son_ece', guven: { ece: +1 } },
        { t: 'Yokuşa dön, fincana bağır: “Bu gece bütün mahalle şarkı söylesin, gösteri hiç bitmesin!”', to: 'e3', set: 'son_muzikal' },
        { t: 'Termosu toprağa dök. Cezveyi anneannene geri ver. Hiçbir şey dileme.', to: 'e2', set: 'son_birak', guven: { anne: +1 } },
        { t: 'Fincana eğil ve fısılda: “Ece hiç gitmesin.”', to: 'e6', set: 'son_gitmesin', guven: { ece: -2 } }] },

    ...sonNodes
  }
};
