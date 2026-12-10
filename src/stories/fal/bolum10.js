import { N } from '../_ortak.js';

// Telve Yalan Söylemez · 1. sezon · Bölüm 10: "Telve Kurumadan" (sezon finali)
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: Ocak yokuşta açılır; anneannenin yeri -> Defne kendi dileğini anlatır -> elli yıllık gizem: kalbi kim çizdi, sayfayı
// kim yırttı -> Ece'nin yedinci kelimesi ve "yeter" -> Kaan -> Lâl Hanım'ın son teklifi -> Nermin'in mutfağında son cezve ->
// yeşil kapının önünde son karar.
// Gizemin çözümü: kalbin ortasındaki çizik, defterin yırtık sayfası, Saniye'nin bedel satırı: Leman (gümüş, 1974, "Saniye ile
// Nermin hiç barışmasın"). Programdaki kurşun kalem çiziği: Saniye'nin kendisi. Nermin'in dileği: "Saniye beni hiç unutmasın."
//
// Sonlar (hepsi burada ve index.js'teki `sonlar` sözlüğünde; e1-e6 eski kimlik, ad, ödül ve türle, metinleri sezona göre yeniden):
//   e1 Söylenmeyenler (klasik)        ece_bilir (bu bölümde, Ece'nin "yeter"inden sonra) ise.
//   e2 Kelimesi Kelimesine (klasik)    her zaman açık: kahveyi toprağa dökersin, hiçbir şey dilemezsin.
//   e3 Müzikal (sapma)                her zaman açık.
//   e4 İnce Ayar (klasik)             anne_yaninda (bu bölümde, anneanne bakır masasına oturursa) ise.
//   e5 Telvede İki Harf (klasik)      kaan>=4 ise.
//   e6 Hiç Gitmesin (karanlik)        her zaman açık.
//   e7 Kelimeye Kelime (buruk, YENİ)  lal_anlasma (bu bölümde) ise: Leman'ın adını söylersin, karşılığında kendi adını verirsin;
//                                     bütün şişeler sahiplerine döner.
// Not (test için): yalnızca bu bölümde konan ve son kararı açan bayrakların seçenekleri kendi düğümlerinde en sonda durur.
//
// Mekânlar: sokak (yokuş, yeşil kapının önü), oda (Nermin'in mutfağı), bahce ve gazino (yalnızca sonlarda).
// Karakterler (bu bölümün cast'ı): nermin, arda, lal, hoca.
//
// Önceki bölümlerden okunan bayraklar: yelek_giy, yelek_anneye, terlik_cepte, defne_konussun, defne_sus, defne_birlikte,
//   ece_ben_yaninda, ece_arda_yaninda, ece_mert, lale_soz, lale_hesap, lale_ret, kuzum_sisesi, yirtik_kayit, eli_bos,
//   kaanla_yokus, kaana_not2, kaan_bekle2, adimla_seslen, kuzum_geri, anneye_sitem, hoca_yaninda, hoca_ortada, opucuk,
//   cumartesiden_sonra, hayir_dedin, adimi_geri, orta_kalsin, arda_cesaret, soylenmeyen, defneyi_gosterdi, suc_bende,
//   anneye_leman, lal_leman, mert_parola, boncuk, yirtik_sayfa, program_al, negatif_al.
// Bu bölümün bayrakları: anne_arkada / anne_yaninda; defne_affet / defne_ceza / defne_ben_iste; suclu_anne / suclu_nermin /
//   suclu_leman / suclu_kanit; ece_git_de / ece_kal_de / ece_bilir; kaan_yanimda / kaan_masada; lal_yok / lal_ocaga / lal_anlasma;
//   cezve_defne / cezve_anne / cezve_sen; ve son kararın bayrakları (son_*).

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] },
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

const sonNodes = {
  e1: { odul: { ad: 'Büyüsüz Fincan' }, end: 'klasik', ad: 'Söylenmeyenler', set: 'sokak', mood: 'safak', on: ['ece'], t: 'Cezveyi anneannenin kucağına bırakıp masadan kalkıyorsun. Ocak arkandan bir şey söylüyor; duymuyorsun. Ece kaldırımda, babasının yanında, telefonu kapanmış, yüzü ıslak. Elini tutuyorsun ve yokuşu birlikte çıkıyorsunuz, fenerlerin ışığından uzağa. Bütün gece balkonda, Mert’in kalesinin önünde, kolilerin arasında oturuyorsunuz. Sana söylemediğin her şeyi söylüyorsun; doğum günü gecesini, telveyi, hayır kelimesini, bir hafta boyunca adını söyleyemediğin günleri. Ece bir kere bile sözünü kesmiyor. Sonra Ece sana yedinci kelimeyi bir kere daha söylüyor, bu sefer yeter’siz, yalnızca söylemek için: kardeşim. Pazar sabahı kamyonet geliyor; lastiği patlamıyor, motoru stop etmiyor. “Gitme demeyeceğim” diyorsun. “Git. Ama bil.” Ece pencereden sıradan, beyaz, kulpu biraz eğri bir fincan uzatıyor. “Bunun büyüsü yok. Sadece her pazar aynı saatte kahve içelim diye.” Mert’in terliğini kalesinin kapısına geri takıyorsun. Her pazar saat on birde telefon çalıyor. İki kısa, bir uzun. Ocak’ın o gece ne karar verdiğini Kaan’dan öğreniyorsun: bakır cezve sahibine, anneannene geri verilmiş; Nermin Hanım çizginin üstünde sabaha kadar beklemiş, Saniye yanında, iki hasır sandalye. Kimse bir şey dilememiş. Bazı dilekler bir gece daha bekleyebilir. Bazı arkadaşlıklar bekleyemez.' },
  e2: { odul: { ad: 'Kırk Beşlik Karne' }, end: 'klasik', ad: 'Kelimesi Kelimesine', set: 'oda', mood: 'normal', on: ['anne'], t: 'Cezvedeki kahveyi yeşil kapının önündeki toprağa döküyorsun. Buhar bir an yükseliyor, limon ağacının yapraklarına değiyor, sonra kayboluyor. Yedi masada kimse kıpırdamıyor. Sonra Nurhan Hoca cep defterine bir şey yazıyor ve yüksek sesle okuyor: “Bakır bu gece dilemedi. Borç dileyerek değil, dilemeyerek kapanır.” Lâl Hanım fincanını tabağına vuruyor. Tık. Ocak kapanıyor. Ertesi sabah cezveyi anneannene geri veriyorsun. Anneannen onu camlı dolabın en üst rafına, üstü çizili programın yanına koyuyor; sonra programı alıp çiziği silgiyle siliyor. Pazartesi Nurhan Hoca büyüsüz sınavın sonuçlarını dağıtıyor. Kırk beş. Kırk beşin hepsi senin. Anneannen karneye bakıp göz kırpıyor: “Büyünün en zoru, kullanmamaktır.” Kuzum demiyor artık; adınla sesleniyor, her gün biraz daha kolay. Hayır kelimen yerinde. Bir gün Ece’nin pazar telefonunda Ece’ye hayır diyorsun ve ikiniz de gülmekten ölüyorsunuz. Yokuşun sonundaki yeşil kapı hâlâ kapalı. Ama her sabah okul yolunda önünden geçerken Nermin Hanım’a el sallıyorsun; çizginin üstünde, yanında artık bir hasır sandalye daha var. Bir gün anneannen sana kapalı bir zarf veriyor: “Bunu ona sen götür.” Büyüsüz bir mektup. Zarfın arkasında anneannenin titrek yazısıyla tek bir kelime: Özür. En zoru.' },
  e3: { odul: { ad: 'Nota Tacı', aks: 'tac' }, end: 'sapma', ad: 'Müzikal', set: 'sokak', mood: 'disko', on: ['ece'], t: 'Fincanı bakır kahveyle dolduruyorsun, yokuşa dönüp bağırıyorsun: “Bu gece bütün mahalle şarkı söylesin, Ocak hiç bitmesin!” Kelimesi kelimesine. Yokuşun bütün pencereleri açılıyor ve mahalle nakarata giriyor. Bakkal, simitçi, karşı apartmanın huysuz teyzesi, hepsi aynı koreografide. Yedi masa dans eden yedi masaya dönüşüyor; Arda pirinç cezveyi tef gibi çalıyor, Nurhan Hoca döküm cezveyle ritim tutuyor, Lâl Hanım ilk defa birinci sesi bırakıp ikinci sesi tutuyor. Nermin Hanım çizginin içinde, bastonunu havaya kaldırarak dans ediyor; çizgiyi geçmiyor ama artık umursamıyor. Ocak bitmiyor. Pazar bitmiyor. Defne sonsuza kadar sunucu: her sabah mahalleye günün programını şarkıyla anons ediyor ve dileği de gösteriyle birlikte büyüyor. Kimse düz konuşamıyor, sen dahil. Hayır diyebiliyorsun ama yalnızca bir nakaratın içinde ve bu yetiyor. Nurhan Hoca’nın sınavını şarkı söyleyerek çözüyorsun; şaşırtıcı biçimde doksan alıyorsun. Anneannen balkonda, mor hırkasıyla, ikinci sesi tutuyor; kuzum diyemiyor ama nakaratta adını söylüyor. Ece İzmir’e taşınmıyor; taşınamıyor değil, taşınmak istemiyor, çünkü bir müzikalin ortasında kimse sahneden inmez. Bir gece Kaan seni bir şarkının ortasında öpmeye kalkıyor; tam o anda bütün mahalle nakaratın yüksek yerine giriyor ve ikiniz de gülmekten devam edemiyorsunuz.' },
  e4: { odul: { ad: 'Sönmüş Nota' }, end: 'klasik', ad: 'İnce Ayar', set: 'sokak', mood: 'sihir', on: ['anne', 'nermin'], t: 'Fincanları anneannenle Nermin Hanım’a uzatıyorsun. Biri mineli, biri mineli. İkiz. Defne cezvedeki kahveyi iki fincana tam yarı yarıya bölüyor. Anneannen gözlüğünü hırkasının ucuyla siliyor. İkisi aynı anda, elli yıl önceki cümleyi söylüyor, bu sefer geri almak için: “Nermin hiç gitmesin.” Fincanlar dönüyor. Telve tabaklara akıyor. Nermin Hanım hasır sandalyeden kalkıyor ve beyaz çizginin üstünden geçiyor. Bir adım. İki. Kimse düşmüyor. Anneannen bir şey söylemek için ağzını açıyor ve elli yıldır bulamadığı kelime geliyor: “Özür dilerim.” Sonra bir kelime daha geliyor, sana dönerek: “Kuzum.” Nermin Hanım cevap vermiyor; koluna giriyor. Cezvede bir dolum daha var. Nermin Hanım kendi fincanını dolduruyor, kendi cümlesini geri alıyor: “Saniye beni hiç unutmasın.” Fincan dönüyor. Ve ağzından elli yıllık bir kelime çıkıyor: “Elveda.” Gülüyor. “Değil” diyor. “Hoş geldin, Saniye.” İki kadın gümüş masaya dönüyor. Saniye, Lâl Hanım’a bakıyor; elli yılda ilk defa. Fincansız, cezvesiz, büyüsüz, yalnızca bir ad söylüyor: “Leman. Gel otur.” Lâl Hanım ağlıyor. Sabaha kadar üç kadın yeşil kapının önünde, üç hasır sandalyede, elli yıl önceki şarkıyı söylüyor; biri birinci ses, biri ikinci, biri yalnızca dinliyor. Yüksek yerde üçünün de sesi çatlıyor. Kimse büyü yapmıyor. Kimse buna gerek duymuyor.' },
  e5: { odul: { ad: 'Mineli Fincan' }, end: 'klasik', ad: 'Telvede İki Harf', set: 'bahce', mood: 'normal', on: ['kaan'], t: 'Kaan bir fincanı alıyor, sen ötekini. Parmakların kulpta, onunkiler seninkinin yanında. “Nermin gitsin” diyorsunuz aynı anda. “Nereye isterse.” Fincanları ters çeviriyorsunuz. Nermin Hanım çizginin üstünden geçiyor; önce yokuşun başına, anneannenin penceresinin altına kadar yürüyor, sonra Kaan’ın sana verdiği çakıl taşını senin avucundan alıp pencereye atıyor, on altı yaşındaki gibi. Pencere açılıyor. Ertesi hafta Kaan babaannesini İzmir’e, denizi görmeye götürüyor; Ece’nin yeni evinin iki sokak ötesine. Bir hafta sonra Kaan geri dönüyor; bir kavanoz deniz kumu getiriyor, bir de cebinde küçük bir cam şişe. Boş. Etiketi gümüş mürekkeple: Kelimeye kelime değil. Hediye. L. Kaan seni okul bahçesindeki çınarın altındaki banka çağırıyor. Ağzını açıyor ve bir hafta sonra ilk defa adını söylüyor. Bir kere. Sonra bir daha. “Benimle bir kahve içer misin? Büyüsüz. Sade. Senin ortan, benim sadem.” Hayır diyebilirsin artık. Demiyorsun. Defne o akşam kendi fincanını kesendeki boş yuvaya bırakıyor: “Kese boş kalmasın.” Telveye bakıyorsun: iki harf, yan yana, aralarında çiziksiz küçük bir kalp. Cezvenin sapındaki çizikli kalbin yanına, bir akşam, anneannenin izniyle, çakıyla iki harf daha kazıyorsunuz. Bu sefer kimse kalbi çizmiyor.' },
  e6: { odul: { ad: 'Kırık Kulp' }, end: 'karanlik', ad: 'Hiç Gitmesin', set: 'sokak', mood: 'gece', on: ['nermin'], t: 'Bakır kahveyi fincana boşaltıyorsun. Nermin Hanım’ın yüzü bembeyaz oluyor; ne yapacağını senden önce anlıyor. “Yapma” diyor çizginin içinden. Anneannen kolunu tutmaya uzanıyor. Fincana eğiliyorsun: “Ece hiç gitmesin.” Kelimesi kelimesine. Ece’nin yeter’i bir kelimelik bir rüzgâr gibi geçip gidiyor; pirinç bekletiyordu, bakır kilitliyor. Pazar sabahı kamyonetin lastiği patlıyor. Pazartesi bilet kayboluyor. Salı Ece’nin babası otoyolun girişinde yine yolda kalıyor. Annesi bir ay sonra Mert’i alıp kesin dönüyor İzmir’e; Ece babasıyla kalıyor. Kalıyor ve sana her gün gülümsüyor ve her gün biraz daha az konuşuyor. Bir sabah onu okul yolunda, eczanenin önünde bekliyorsun. Gelmiyor. Evine gidiyorsun. Balkonda, kolilerin hâlâ açılmamış olduğu yerde, Mert’in kapısız kalesinin içinde oturmuş, yokuşun dibine bakıyor. Bir pencereden bakar gibi. Telve kuruduğunda senden bir kelime daha almış: git. Gümüşün rafında yeni bir şişe. Ece’ye bir gün git diyebilmek isteyeceksin. Diyemeyeceksin. Mineli fincanın kulpu o gece kendiliğinden kırılıyor. Anneannen kırık kulbu avucuna koyuyor ve hiçbir şey demiyor. Kuzum diyemiyor; adını da söylemiyor. Yokuşun sonunda Nermin Hanım hâlâ çizginin üstünde bekliyor. Şimdi yokuşun dibinde de biri bekliyor. Mahalle artık iki pencerelik.' },
  e7: { odul: { ad: 'Adsız Şişe' }, end: 'buruk', ad: 'Kelimeye Kelime', set: 'gazino', mood: 'gece', on: ['lal', 'anne'], t: 'Bakır kahveyi fincana dolduruyorsun. Fincanın üstüne eğiliyorsun ve elli yıldır kimsenin söylemediği bir adı söylüyorsun: “Leman adını geri alsın.” Kelimesi kelimesine. Gümüş masadaki kadın bir an kıpırdamıyor. Sonra ağzını açıyor ve elli yıl sonra kendi adını söylüyor: “Leman.” Bir kere. Bir daha. Ağlayarak gülüyor. Sonra sana dönüyor ve kelimeye kelime olan son takası yapıyorsun. “Bütün şişeler sahiplerine” diyorsun. “Karşılığında benim adım.” Lâl Hanım, Leman, bir süre sana bakıyor. Sonra başını eğiyor. Gece yarısı gazinonun mahzeninde on binlerce şişenin mantarı aynı anda atıyor. Bütün şehirde, karanlık odalarda, insanlar uykularında elli yıl önce kaybettikleri bir kelimeyi söylüyor. Anne. Dön. Lütfen. Kal. Anneannen “Özür dilerim” diyor Nermin’e, sonra sana dönüp “Kuzum” diyor. Nermin Hanım ilk defa “Elveda” diyor ve çizginin üstünden geçip yokuşu çıkıyor. Defne “Ben” diyor ve kendine şaşırıyor. Kaan senin adını söylemeye çalışıyor; gelmiyor. Artık kimse söyleyemiyor. Gümüşün rafında tek bir şişe kalıyor: senin adın, gümüş mürekkeple, Leman’ın kendi eliyle yazılmış. Bundan sonra herkes sana başka bir adla sesleniyor. Anneannen kuzum diyor. Kaan Orta diyor. Ece kardeşim diyor. Mert telefonda parola diyor. Leman her ay gazinoda bir şarkı söylüyor; ilk sırada bir sandalye hep boş, üstünde bir kart: Adı olmayan için. Bir adın kaç adla değişebileceğini öğreniyorsun. Hepsi seninkinden biraz eksik. Hepsi seninkinden biraz fazla.' }
};

export const sonlar = sonNodes;

export const bolum10 = {
  start: 'm1',
  nodes: {
    m1: { set: 'sokak', bolum: 'Bölüm 10 · Telve Kurumadan', mood: 'gece', on: ['lal', 'nermin', 'anne'], lines: [
      [N, 'Bir hafta önce gece yarısı bir cezve aldın. Bu gece yedinci gece: ya geri vereceksin ya elinde tutacaksın.'],
      [N, 'Yokuşun sonu, yeşil kapının önü. Yedi masa yarım daire olmuş, her masada bir fener ve bir cezve. Ortadaki, kapıya en yakın bakır masası boş. Orası senin yerin.'],
      [N, 'Arkada bütün mahalle: bakkal taburesinde, simitçi balkonda, pencereler tıklım tıklım. Kimse konuşmuyor. Bir haftadır bir şey olduğunu herkes biliyordu, bu gece ne olduğunu görecekler.'],
      [N, 'Yeleği giymişsin. Omuzlarından düşüyor ve son düğmesi açık. Lâl Hanım gümüş masasından ona bakıyor ve bir şey hatırlıyor, elli yıl önce başka bir kızın omuzlarında, başka bir geceyi.', 'yelek_giy'],
      [N, 'Yelek anneannenin omuzlarında ve bütün düğmeleri ilikli. Ocak onu tanıyor. Garsonlardan biri başını eğiyor, Arda’nın annesi elini kalbine koyuyor, çünkü bakırın eski sahibi geri gelmiş.', 'yelek_anneye'],
      [N, 'Cebinde Mert’in mavi, çocuk numarası terliği var ve ucu cebinden taşıyor. Ece kaldırımdan görüp eliyle ağzını kapatıyor. Gülmemek için mi, ağlamamak için mi, belli değil, muhtemelen ikisi birden.', 'terlik_cepte'],
      [N, 'Kesen kucağında, cezve yuvasında. Senin fincanın da yuvasında, telvesi kuru, anneannenin dün geceki dileğiyle. Öbür yuva boş, çünkü Defne’nin fincanı yedinci masada, Nermin Hanım’ın önünde duruyor.'],
      [N, 'Cam cezvenin başındaki kişi fenerini masaya koyuyor: kalın gözlüklü, ince yaşlı bir adam. Cezvesi camdan, içi boş, fenerin ışığını yedi renge bölüyor. Elli yıldır gelmeyen cam bu gece gelmiş.'],
      [N, 'Toprak cezvenin başındaki kadın mendilini açıp kırık bir cezvenin üç parçasını yapboz gibi diziyor. Kırık ama gelmiş. Kimse kim kırdı diye sormuyor.'],
      [N, 'Arda önlüğüyle pirinç masasında, annesi arkasında termosla. Arda’nın gülüşü bu gece yana kaymıyor, düz. Bir haftada büyümüş. Başını sallıyor: buradayım.'],
      [N, 'Lâl Hanım ayağa kalkıp gümüş cezveyi zincirinden çıkarıyor ve masasının ortasına koyuyor, tık. Yedi masada fincanlar tabaklara vuruyor, tık. Pencerelerden de kaşıklar bardaklara vuruyor, tık.'],
      ['lal', 'Ocak, yedinci gece. Bakır cezve ocaktan düşmüştü. Yedi gün verildi. Bakırın sahibi geldi. Borcunu kapatacak mı, cezvesini mi bırakacak? Ama önce, Ocak’ın bir sorusu var. Bakırın eski sahibine.'],
      [N, 'Lâl Hanım anneannene bakıyor, elli yıl sonra ilk defa doğrudan. Anneannen de bakışı geri çevirmiyor.'],
      ['lal', 'Saniye. Bakırın eski sahibi. Bu gece Ocak’ta yerin var. Torununun yanında mı oturacaksın, arkasında mı duracaksın? Elli yıl önce arkada durmayı seçmiştin. Hep arkada.'],
      [N, 'Anneannen gümüşe değil, yedinci masaya, çizginin içindeki hasır sandalyeye bakıyor. Nermin Hanım da ona. Arada yedi masa, bir çizgi, elli yıl. Ama bu bakış iki yabancının bakışı değil.'],
      [N, 'Anneannen sana bakıyor ve gözlüğünü çıkarmıyor. Sabahtan beri sana kaç kere adınla seslendi, saymadın. Şimdi bir şey bekliyor, senden.', 'adimla_seslen'],
      [N, 'Anneannen sana bakıyor. Kuzum’u geri alacağına söz vermiştin ve o da söz verme, tut demişti. Şimdi elini uzatıyor ve tutmanı bekliyor.', 'kuzum_geri'],
      [N, 'Anneannen sana bakıyor. Bu sabah her şeyi yalnız yaptığı için ona kızmıştın. Bu gece yalnız yapmak istemiyor, gözleri bunu söylüyor ama ağzı söyleyemiyor.', 'anneye_sitem']],
      ipucu: 'Anneanneni arkanda tutarsan Ocak bakırın tek sahibini görür. Yanına oturtursan elli yıllık bir yer geri verilir, son kararda onun da eli olur.',
      choices: [
        { t: '“Arkamda dur anneanne. Bu gece benim.”', to: 'm1b', set: 'anne_arkada', guven: { kaan: +1 } },
        { t: 'Bakır masasına ikinci bir sandalye çek: “Yanıma otur. Elli yıl arkada durdun.”', to: 'm1b', set: 'anne_yaninda', guven: { anne: +1 }, toast: 'Anneannen oturdu. Yelek gıcırdadı.' }] },

    m1b: { set: 'sokak', mood: 'gece', on: ['anne', 'defne', 'lal'], lines: [
      [N, 'Anneannen arkana geçip elini omzuna koyuyor, bir hafta önce kapının eşiğinde durduğu gibi. Ocak bunu görüyor: bakır tek elde.', 'anne_arkada'],
      [N, 'İkinci bir sandalye çekiyorsun. Anneannen bir an durup oturuyor. Bakır masasında artık iki kişi var. Lâl Hanım bir şey diyecek oluyor, demiyor. Nermin Hanım çizginin içinden gülümsüyor.', 'anne_yaninda'],
      [N, 'Nurhan Hoca cep defterini açıyor. “Ocak tutanağı: bakır, sahibi ve eski sahibiyle. Not edildi.” Altını çiziyor. Altı çizilmemiş not, Nurhan Hoca için not değildir.'],
      [N, 'Nurhan Hoca’ya yanımda dur demiştin, cep defterinin altı çizili kelimesi bu. Nurhan Hoca döküm cezvesini masasından alıp bakır masasının yanına, senin yanına koyuyor ve Ocak bir an uğulduyor.', 'hoca_yaninda'],
      [N, 'Nurhan Hoca’ya ortada dur demiştin, terazi gibi. Nurhan Hoca masasından kıpırdamıyor, ama unutmamak için cep defterinin kapağına senin adını büyük harflerle yazıyor.', 'hoca_ortada'],
      ['lal', 'Ocak’ın tek yasası. Büyü herkesin önünde yapılmaz. Bir hafta önce bir okul salonunda dört yüz kişinin önünde bir dilek tutuldu. Dileyen burada mı?'],
      [N, 'Yedinci masanın arkasından Defne kalkıyor. Çizginin dışında, babaannesinin karşısında, bileğinde kronometresi, saçında kurdele yok. Bir hafta önce her şeyi kazanan kız bu gece hiçbir şey istemiyor.'],
      [N, 'Defne’ye konuş demiştin. Defne kronometresine basıyor. Üç dakika, ve sayılar akmaya başlıyor.', 'defne_konussun'],
      [N, 'Defne’ye yanımda dur, ben konuşacağım demiştin. Defne önce sana, sonra Ocak’a bakıyor. “Bu kişi… ben… yine de bir cümle söyleyeceğim” diyor, “bir cümle, sonra o konuşur.”', 'defne_sus'],
      [N, 'Defne’yle birlikte, bir program gibi konuşacaktınız. Defne ikiye bölünmüş sütunlarıyla kâğıdı çıkarıp birini sana uzatıyor. İlk cümle onun, Defne sırayı her zaman önceden bölüştürür.', 'defne_birlikte'],
      ['defne', 'Dileyen bu kişi. Ben. Defne Aksoy. Fincan ailesinden. Babaannemin fincanıyla, bakır cezvenin kahvesiyle. Herkes yalnızca beni dinlesin dedim. Gösteride.'],
      ['defne', 'Neden dediğimi bilmiyordum o gece. Şimdi biliyorum. Bir kişi beni dinlesin istedim. Dört yüz kişi dinledi. O kişi gelmedi. Bu gece çizginin içinde oturuyor. Beni dinliyor. Dört yüz kişiden daha çok.'],
      [N, 'Defne’nin sesi titremiyor. Ben kelimesi iki kere ağzından çıktı, bir haftadır ilk defa, kızmadan, ağlamadan. Nermin Hanım çizginin içinden torununa bakıyor ve gözlerini ondan bir kere bile ayırmıyor.'],
      [N, 'Ocak’ın ilk gecesi Defne’yi göstermiştin. Defne bu gece sana bakıp başını sallıyor: doğruydu. Doğruyu söyleyeni Ocak her zaman sevmez. O da sevmemişti. Şimdi seviyor.', 'defneyi_gosterdi'],
      [N, 'Ocak’ın ilk gecesi suçu üstlenmiştin. Defne bu gece onu senden geri alıyor, bir haftalık bir borcu kapatır gibi.', 'suc_bende'],
      [N, 'Defne bitirince kronometreye bakıyor: iki dakika kırk bir saniye. On dokuz saniye kalmış. Kullanmıyor. Babaannesine bakıyor, Nermin Hanım da ona. On dokuz saniye kimse konuşmuyor. Ocak dinliyor.'],
      ['lal', 'Ocak dileyeni duydu. Bakırın sahibine soruyorum. Cezve onun. Ocak’ın yasası çiğnendi. Dileyen için ne istiyorsun?']],
      ipucu: 'Defne’nin dileği seni de Ocak’ın önüne getirdi. Affedersen yasayı yumuşatırsın. Ceza istersen yasayı korursun. Lâl Hanım’dan onun kelimesini istersen bir takası başlatırsın.',
      choices: [
        { t: '“Affediyorum. Cezve benim, af da benim.”', to: 'm2', set: 'defne_affet', guven: { defne: +1 } },
        { t: '“Yasa yasadır. Ocak ne derse.”', to: 'm2', set: 'defne_ceza', guven: { anne: +1, defne: -1 } },
        { t: 'Lâl Hanım’a dön: “Onun ben’ini geri verin. Şimdi. Ocak’ın önünde.”', to: 'm2', set: 'defne_ben_iste', guven: { defne: +1, kaan: +1 } }] },

    m2: { set: 'sokak', mood: 'gece', on: ['lal', 'hoca', 'nermin'], lines: [
      [N, 'Affediyorsun ve Ocak bir an susuyor. Sonra Arda pirinç masasından tabağına bir kere vuruyor, tık, Nurhan Hoca da vuruyor, tık. Lâl Hanım bakıp bekliyor, sonunda o da vuruyor, tık. Af kabul edildi.', 'defne_affet'],
      [N, 'Ocak ne derse diyorsun. Lâl Hanım başını sallıyor: “Ocak der ki: dileyen bir yıl Ocak’ın kâtibi olsun, Nurhan’ın yanında, defteri tutsun.” Defne kronometreyi durduruyor: “Bu kişi… ben… zaten her şeyi yazarım.” Ceza gibi durmuyor. Defne’ye sorsan terfi.', 'defne_ceza'],
      [N, 'Lâl Hanım çantasından bir şişe çıkarıyor, etiketinde Ben ve D. Defne’ye uzatıyor: “Kelimeye kelime. Ne vereceksin?” Defne bir an düşünüyor: “Bu kişi. Bu kişi kelimesini veriyorum.” Şişe açılıyor.', 'defne_ben_iste'],
      [N, 'Defne ağzını açıp “Ben” diyor, sonra bir daha, “Ben.” Gülüyor ve babaannesine dönüyor: “Ben, babaanne. Ben buradayım.” Nermin Hanım’ın gözleri doluyor.', 'defne_ben_iste'],
      ['hoca', 'Ocak’ın tutanağı için bir soru daha var. Döküm hatırlar ki herkes unutabilsin. Elli yıl önce bu defterden bir sayfa yırtıldı. Bir kalbin ortası çizildi. Bir bedel satırı sonradan yazıldı. Ocak kimin yaptığını bilmiyor. Bakırın sahibi biliyor mu?'],
      [N, 'Yedi masa sana dönüyor. Kalbin ortasındaki çizik, yırtık sayfa, eğik sivri bir bedel satırı, kurşun kalem çizgisi. Bir haftada topladığın her şey kafanda yerine oturuyor.'],
      [N, 'Kartın arkasındaki kalp gümüş mürekkeple çizilmiş, elli yıl önce bir cezvenin sapındaki çiziğin aynısı.'],
      [N, 'Ocak defterindeki yırtığın kenarında gümüş bir leke ve kahverengi bir saç teli var.', 'yirtik_sayfa'],
      [N, 'Bodrumdaki programda Fotoğraflar: Leman Sarraf yazıyor ve üstünde çizik yok. Demek anneannenin programındaki çizik sonradan, bir evde atılmış.', 'program_al'],
      [N, 'Kulisin negatifinde aynanın önünde ağlayan bir kız var ve avucunda zincirli küçük bir cezve tutuyor.', 'negatif_al'],
      [N, 'Defterinin arasında mahzenden aldığın sayfa duruyor: Gümüş, Leman, 1974. Saniye ile Nermin hiç barışmasın. Bedel: Leman.', 'yirtik_kayit'],
      [N, 'Mahzende hiçbir şeye dokunmamış, her şeyi ezberlemiştin. Fanusun altındaki sayfanın her kelimesi şimdi gözlerinin önünde. Ezber, cebe sığmayan tek delil.', 'eli_bos'],
      [N, 'Lâl Hanım gümüş cezvenin başında kıpırdamadan duruyor, gözleri sende. Bekliyor. Elli yıldır biri bulsun diye bekliyor.']],
      ipucu: 'Ocak bir ad bekliyor. Bir haftada topladığın her şey bir yöne çıkıyor. Ama yanlış bir ad da söyleyebilirsin. Kanıtın varsa masaya koy.',
      choices: [
        { t: '“Anneannem. Programdaki çizgiyi o çekti.”', to: 'm2b', set: 'suclu_anne', guven: { anne: -1 } },
        { t: '“Nermin Hanım. O gece kuliste fincanını fırlatan oydu.”', to: 'm2b', set: 'suclu_nermin', guven: { defne: -1 } },
        { t: 'Gümüş masaya dön: “Leman.”', to: 'm2b', set: 'suclu_leman', guven: { anne: +1, kaan: +1 } },
        { t: 'Yırtık sayfayı defterinden çıkar, Nurhan Hoca’nın döküm masasına koy', to: 'm2b', if: 'delil_leman_kaydi', set: ['suclu_leman', 'suclu_kanit'], guven: { anne: +1, kaan: +1 }, toast: 'Nurhan Hoca sayfayı defterine yerleştirdi.' }] },

    m2b: { set: 'sokak', mood: 'gece', on: ['lal', 'anne', 'hoca'], lines: [
      [N, 'Anneannen diyorsun ve Ocak dönüp ona bakıyor. Anneannen başını sallıyor: “Programdaki çizgi benim, doğru. Ama kalp benim değil, sayfa benim değil.” Yarı doğru bir cevap bu, yarım puan.', 'suclu_anne'],
      [N, 'Nermin Hanım diyorsun ve Nermin Hanım çizginin içinden gülüyor. “Fincanımı fırlattım, evet” diyor, “ama hiç gümüş kalemim olmadı, bende yalnızca fincan vardı.” Yedinci masada fincan tıkırdıyor.', 'suclu_nermin'],
      [N, 'Yanlış ad Ocak’ın içinde dolaşıyor. Sonra Lâl Hanım ayağa kalkıp tek kelime söylüyor: yeter. Bu pirinç değil. “Ben yaptım. Elli yıl. Kimse bulamazsa ben söylerim. Söyleyemem ama söylerim.”', '!suclu_leman'],
      [N, 'Leman. Kelime yokuşta bir taş gibi duruyor. Yedi masa susuyor, pencerelerdeki kaşıklar susuyor. Lâl Hanım’ın eli gümüş cezvenin üstünde ve gözleri kapalı.', 'suclu_leman'],
      [N, 'Nurhan Hoca sayfayı alıp Ocak defterini 1974’te açıyor. Yırtığın iki yanı elli yıl sonra birbirine değiyor. Yüksek sesle okuyor: Gümüş. Leman. Hiç barışmasın. Bedel: Leman.', 'suclu_kanit'],
      ['lal', 'Evet. Leman. Kalbi ben çizdim. Sayfayı ben yırttım. Saniye’nin bedel satırını ben yazdım. Barışmasınlar dedim. Kelimesi kelimesine. Ve barışmadılar.'],
      [N, 'Lâl Hanım bunu söylerken sesi kusursuz değil. Nakaratın yüksek yerini çatlamadan geçen ses şimdi tek bir cümlede iki kere çatlıyor. Kimse fark etmemiş gibi yapıyor, ama herkes fark ediyor.'],
      ['lal', 'Ama bu hafta bir şey oldu. Saniye yokuşu indi. Nermin’in mutfağına girdi. Bir dilek tuttu, onu uyandırdı. Barışmak değil bu, dileğim bozulmadı. Ama bir kapıdan girmek. Fincan barışmayı bilir. Kapıdan girmeyi bilmez.'],
      [N, 'Anneannen gümüş masaya, Lâl Hanım’a bakıyor, elli yıl sonra ilk defa doğrudan. Bir şey söylemiyor ama bakıyor. Lâl Hanım bunu görüyor ve elleri titriyor.'],
      [N, 'Dün akşam anneannene Leman’ı sormuştun ve o, gülmemeliydik demişti. Şimdi o kadına bakarken yüzünde aynı cümle var ama söyleyemiyor, çünkü özür kelimesi gümüşün rafında duruyor.', 'anneye_leman'],
      [N, 'Pazar gecesi gazinoda bu kadına olmaz demiştin, cuma gecesi adını söylemiştin, bu gece de Ocak’ın önündesin. Bir haftada aynı kadına aynı şeyi söylemenin üç ayrı yolunu bulmuşsun.', 'lal_leman'],
      [N, 'Nurhan Hoca defteri kapatıyor. “Elli yıl. Annem bu sayfanın eksik olduğunu bilerek öldü. Ben bilerek unuttum. Şimdi tam.” Cep defterine “Tam” yazıp altını çiziyor.', 'suclu_kanit'],
      [N, 'Nurhan Hoca defteri açık tutuyor, parmağı yırtıkta. “Sayfa hâlâ eksik. Ama kimin yırttığını artık biliyoruz. Bazen bilmek bulmaktan önce gelir.” Yazıyor. Bu sefer altını çizmiyor.', '!suclu_kanit'],
      [N, 'Kaldırımda Ece bir adım öne çıkıyor, babası elini omzundan çekiyor. Ece yarım dairenin içine, pirinç masasının önüne yürüyor ve Arda ayağa kalkıyor.']],
      next: 'm3' },

    m3: { set: 'sokak', bolum: 'Yeter', mood: 'gece', on: ['ece', 'arda'], lines: [
      [N, 'Ece yarım dairenin ortasında. Atkı yok, saçı açık. Lacivert elbise değil, eşofman, mont, spor ayakkabı. Yarın sabah yola çıkacak birinin kıyafeti.'],
      [N, 'Ece cebinden iki kâğıt çıkarıyor: birinde kendi yazısıyla tek kelime, Yeter. Öbürü Köpük’ün fişi, on yedi on bir, ücret alınmadı. İkisini Arda’nın cezvesinin yanına koyuyor.'],
      ['ece', 'Pirinç adına bir dilek var. Benim. Bir hafta önce Köpük’te. Taşınmamız ertelensin dedim. Bu gece bitireceğim. Ocak’ın önünde. Herkes duysun.'],
      [N, 'Ece’nin telefonunda Mert, kalesinin içinden bakıyor. Ece telefonu Ocak’a çeviriyor. Mert yedi masayı, fenerleri görüyor, ağzı açık kalıyor. Sekiz yaşında biri için kaleden çıkmaya değer bir manzara.', 'ece_mert'],
      [N, 'Ece yanında kim olsun diye sormuştu, sen ben demiştin. Şimdi sadece sana bakıyor. Ne sahne var ne mikrofon. Ama gözleri seçmedeki gibi: yüksek yerde bana bak.', 'ece_ben_yaninda'],
      [N, 'Ece yanında kimin olacağını sormuştu ve sen Arda olsun demiştin. Arda pirinç masasından kalkıp önlüğüyle Ece’nin yanına geliyor. Elini uzatmıyor, sadece yanında duruyor.', 'ece_arda_yaninda'],
      [N, 'Ece kaldırımdaki babasına, sonra sana bakıyor ve derin bir nefes alıyor. Bir önceki dizenin sonunda alınan, Defne’nin öğrettiği o gizli nefes.'],
      ['ece', 'Söylenmemiş yedi kelimem vardı. Altısını söyledim. Bir tanesi kaldı. Bir haftadır ağzımda. Pirinç onu almasın diye şimdi söyleyeceğim.'],
      [N, 'Ece’nin söylenmemiş altı kelimesini o gece odasında saymıştın: korkuyorum, İzmir’i sevmiyorum, Mert’in kalesi ve ötekiler. Şimdi sıra yedincisinde.', 'soylenmeyen'],
      ['ece', 'Kardeşim.'],
      [N, 'Ece sana bakıyor. Tek kelime. Bir haftadır, belki ilkokuldan, iki kısa bir uzun şifresinden beri. Simit, tost, büyük yarı. Meğer hepsinin bir adı varmış. Hiç söylenmemiş.'],
      ['ece', 'Sen benim kardeşimsin. Hiç demedim. Herkes biliyordu, ben demedim. Pirinç bunu almasın. Bunu sana veriyorum. Al.'],
      [N, 'Mert telefonun ekranından “Parola?” diye bağırıyor. Ece hem ağlıyor hem gülüyor. Telefona iki kere kısa, bir kere uzun vuruyor, Mert de kendi tarafından vuruyor.', 'ece_mert'],
      [N, 'Arda Ece’nin yanında. Ece kelimeyi söyleyince başını eğip gülümsüyor. Onun da söyleyemediği bir şey var ve Ece onun kelimesini de biliyor gibi, bir an ona dönüp bakıyor.', 'ece_arda_yaninda'],
      [N, 'Arda’ya kantinde cümlesini bitir demiştin ve Arda bitirmişti: fincanı ben tuttum. Ece şimdi pirinç masasına, Arda’nın kırmızı kurdeleli cezvesine, sonra Arda’ya dönüyor.', 'arda_cesaret'],
      ['ece', 'Yeter.'],
      [N, 'Pirinç masasındaki cezve bir kere tıngırdıyor ve kırmızı kurdele çözülüp yere düşüyor. Yokuşun dibinde, Ece’nin apartmanının önünde, bir arabanın motoru kendiliğinden çalışıyor ve farları yanıyor.'],
      [N, 'Pencerelerden bir uğultu. Bakkal camın arkasında tek başına alkışlıyor, sonra karşı apartman, sonra simitçi. Tık değil, gerçek alkış. Ocak’ta alkış olmaz, ama mahallenin haberi yok.'],
      [N, 'Ece’nin babasının telefonu çalıyor ve kaldırımda açıp dinliyor. “İzmir” diyor, “yarın sabah. İş… evet. Evet.” Telefonu kapatıp kızına bakıyor ve bir haftadır ilk defa gülüyor.'],
      [N, 'Ece bir şey kaybetti mi? Ağzını açıp kapatıyor ve deniyor: kardeşim, ben, sen, hayır, yeter. Hepsi yerinde. Pirinç alacak bir şey bulamamış, çünkü söylenmeyen kalmamış. Ece dönüp sana bakıyor.'],
      [N, 'Ece’nin yüzünde bir hafta var: koliler, kamyonet, kırık fincan, otoyol, kale. Hepsi yarım, ıslak bir gülüşün içinde. Gülüşü akora dönmüyor. Kendi sesi: kısık, titrek, gerçek.'],
      ['ece', 'Peki sen? Senin söylemediğin bir şey var mı? Bana. Bu gece. Yarın sabah gidiyorum.']],
      ipucu: 'Ece yarın gidiyor. Git dersen ona izin verirsin. Kal dersen bir hafta önceki soruyu yinelersin. Söylemediğin her şeyi söylemeye söz verirsen bu gecenin bir kısmı onun olur.',
      choices: [
        { t: '“Git, Ece. Git ve her pazar ara.”', to: 'm4', set: 'ece_git_de', guven: { ece: +1 } },
        { t: '“Kal.”', to: 'm4', set: 'ece_kal_de', guven: { ece: -1 } },
        { t: '“Var. Çok şey var. Bu gece hepsini söyleyeceğim. Bekle beni.”', to: 'm4', set: 'ece_bilir', guven: { ece: +1 }, toast: 'Ece serçe parmağını kaldırdı.' }] },

    m4: { set: 'sokak', mood: 'gece', on: ['kaan', 'ece'], lines: [
      [N, 'Git diyorsun ve Ece başını sallıyor, gözleri dolu ama gülüyor. “Her pazar” diyor, “saat on bir, iki kısa, bir uzun.” Babasının yanına dönüyor ve bir kere arkasına bakıyor. Bir kere yeter.', 'ece_git_de'],
      [N, 'Kal diyorsun. Ece kulisteki gibi donuyor. “Bunu bana neden şimdi söylüyorsun? Yeter dedim, bitti. Sen hâlâ yeter demedin mi?”', 'ece_kal_de'],
      [N, 'Ece serçe parmağını kaldırıp ilkokuldaki gibi seninkine doluyor. “Bekliyorum” diyor, “bu gece, balkonda, kolilerin arasında. Ocak bitince gel, ne olursa olsun.”', 'ece_bilir'],
      [N, 'Kaan arkadan çıkıp bakır masasının yanına, senin yanına geliyor. Bir zamanlar bu cezveyi bir günlüğüne istemişti. Şimdi cezveye bakmıyor. Sana bakıyor.'],
      [N, 'İskelede onu öpmüştün. Kaan bu gece Ocak’ın ortasında, herkesin önünde, elini masanın üstüne, senin elinin yanına koyuyor. Bir haftalık saklanmacanın ardından bu, onun için bir ilan sayılır.', 'opucuk'],
      [N, 'Cumartesiden sonra demiştin ve bugün cumartesi, gece yarısına bir saat var. Kaan saatine, sonra sana bakıyor: “Bir saat. Kelimesi kelimesine.” Bir haftadır bu adam saat tutuyormuş, belli.', 'cumartesiden_sonra'],
      [N, 'İskelede ona hayır demiştin. Kaan bu gece yanına geliyor ama elini cebinde tutuyor, hayırına saygıyla. Yanında, bir parmak mesafede.', 'hayir_dedin'],
      [N, 'Kaan’ın ceketinin cebinde katlı bir kâğıt duruyor, senin notun. Açmamış ve eli cebinin üstünde, göğsünde.', 'kaana_not2'],
      [N, 'Kaan’ın bileğinde Ece’nin bağcığının yarısı var, öbür yarısı senin avucunda. Bir hafta önce kopan bir bağcık, iki bilek ve bekleyen bir düğüm.', 'boncuk'],
      [N, 'Kaan bu hafta yürüdüğün her yeri biliyor: simitçinin camı, eczanenin önü, bakkalın basamağı, fırının önü, iskelenin ucu. Hepsini defterine çizdi. İlk sayfada bir soru var. Son sayfada, biliyorsun, bir yüz.'],
      ['kaan', 'Ne yapacağını bilmiyorum. Bilmek istemiyorum. Ne yaparsan yap, sonra yanında olacağım. Adını söyleyemesem de. Orta. Bunu bil yeter. Yani… yeter demiyorum. Pirinç değilim.'],
      [N, 'Adını geri alacağız demiştin. Kaan bunu hatırlatmıyor ama gözü gümüş masada, Lâl Hanım’ın kadife kutusunda. Orada bir şişe var, üstünde K, içinde senin adın.', 'adimi_geri'],
      [N, 'Orta kalsın demiştin. Kaan sana Orta diyor ve gülümsüyor, kalsın. Bir haftada bir ad bulmuş, bir adı kaybetmiş. Hangisinin daha çok senin olduğunu artık o da bilmiyor.', 'orta_kalsin']],
      ipucu: 'Kaan yanında durmak istiyor. Onu masaya oturtursan son kararda onun da eli olur. Arkanda tutarsan kararı yalnız verirsin ama yalnız değilsin.',
      choices: [
        { t: 'Bağcığın iki yarısını onun bileğinde birbirine bağla: “Masaya otur.”', to: 'm5', set: 'kaan_masada', guven: { kaan: +1 }, toast: 'Düğüm sıkı.' },
        { t: '“Arkamda dur. Elini omzuma koy. Yeter.”', to: 'm5', set: 'kaan_yanimda', guven: { kaan: +1, anne: +1 } }] },

    m5: { set: 'sokak', mood: 'gece', on: ['lal', 'kaan', 'anne'], lines: [
      [N, 'Bağcığın iki yarısını Kaan’ın bileğinde sıkı bir düğümle birleştiriyorsun. Ece kaldırımdan görüp bir şey fısıldıyor ve dudaklarından okuyorsun: bağladın. Kaan bakır masasına, senin yanına oturuyor.', 'kaan_masada'],
      [N, 'Kaan arkana geçip elini omzuna, anneannenin elinin yanına koyuyor. Bir omuzda iki el var. Biri elli yıllık bir ağırlık, öbürü bir haftalık.', 'kaan_yanimda'],
      [N, 'Ece arabanın yanında. Babası bagajı açıyor, kapatıyor, yine açıyor ve bu sefer kapanıyor. Ece arabanın kapısına yaslanmış yarım daireye bakıyor. Gitmeden önce her şeyi görmek istiyor.'],
      [N, 'Nurhan Hoca başını kaldırıp Arda’ya, Ece’ye bakıyor. Bir ıslık duymuş gibi gülümsüyor. Kimse ıslık çalmıyor. Cep defterine bir dize yazıp kimseye göstermiyor.'],
      [N, 'Lâl Hanım ayağa kalkıp kadife kutuyu masanın ortasına koyuyor ve açıyor. Şişeler fenerlerin ışığında parlıyor: özür, kuzum, elveda, senin adın, eğer hâlâ oradaysa ben, ve boş bir yuva, L.'],
      ['lal', 'Ocak’ın kararı için son bir şey. Borç. Elli yıllık bir hiç, dedim. Bir gösteri. Bir bahçe kapısı. Bakırın sahibi bu gece borcunu kapatacak mı? Ve nasıl?'],
      ['lal', 'Teklifim masada. Cezveyi gönüllü verirsen, Kaan’ın kelimesi ona döner, Nermin’in çizgisi silinir. Ya da. Başka bir şey.'],
      [N, 'Kutudaki şişelere bakıyorsun. Her biri bu hafta bir yüze dönüştü. Özür: anneannenin gözlük silişi. Kuzum: mutfak masasında uzanan bir el. Elveda: çizgide bekleyen bir kadın. Senin adın: iskelenin ucunda bir boşluk.'],
      [N, 'Ve boş yuva, L. Elli yıldır hiç dolmamış bir yer. Bir fotoğrafın kenarındaki yarım kız, bir aynanın önünde kendi kendini çeken bir kız. Bir kere de ben olayım diyen.'],
      [N, 'Lâl Hanım bir süre susuyor, sonra gümüş cezveyi negatifteki o kız gibi avucuna alıyor.'],
      ['lal', 'Ya da adımı söylersin. Bakırla. Leman adını geri alsın. Dört kelime. Ve ben de karşılığında bu kutudaki her şişeyi sahibine veririm. Kelimeye kelime. Ama gümüş hiçbir şeyi bedava geri vermez. Bir kelime ister. Senden. En değerlisini.'],
      [N, 'Mahzende Leman’a söz vermiştin: söyleyeceğim, ama herkesin kelimesi sahibine dönecek, hepsi. Lâl Hanım bunu hatırlatıyor. Gözleri senin dudaklarında.', 'lale_soz'],
      [N, 'Mahzende ondan önce anlatmasını istemiştin, herkesin önünde. Anlattı. Şimdi sıra sende.', 'lale_hesap'],
      [N, 'Mahzende Leman’a hayır, adını kendin bul demiştin. Lâl Hanım elli yıldır bulamadı ve bu gece yine soruyor. Hayır diyebilirsin, bir kere dedin zaten.', 'lale_ret'],
      [N, 'Mahzenden aldığın kuzum şişesi cebinde. Açılmadıkça hiçbir şey yapmayan bir şişe bu. Kelimeye kelime.', 'kuzum_sisesi'],
      [N, 'Anneannen sana bakıyor. Kaan’ın eli ya omzunda ya masanın üstünde, Nermin Hanım çizginin içinde, Ece kaldırımda. Yedi masa ve bir mahalle. Herkes bekliyor.']],
      ipucu: 'Lâl Hanım’ın son teklifi masada. Reddedersen gümüşü kendi rafında bırakırsın. Ocak’a bırakırsan kararı terazinin eline verirsin. Anlaşırsan bir adı söyleyip kendi bir kelimeni vermeye razı olursun.',
      choices: [
        { t: '“Hayır. Cezve benim. Kelimeler sahiplerinin. Pazarlık yok.”', to: 'm6', set: 'lal_yok', guven: { anne: +1 } },
        { t: '“Ocak karar versin. Bakır bu gece yalnızca dinleyecek.”', to: 'm6', set: 'lal_ocaga', guven: { defne: +1 } },
        { t: 'Lâl Hanım’ın elini tut: “Anlaştık. Adını söyleyeceğim. Bedelini ben öderim.”', to: 'm6', set: 'lal_anlasma', guven: { kaan: +1, anne: +1 }, toast: 'Lâl Hanım’ın eli soğuktu. Sonra ısındı.' }] },

    m6: { set: 'oda', bolum: 'Nermin’in mutfağı · Son cezve', mood: 'sihir', on: ['nermin', 'anne', 'defne'], lines: [
      [N, 'Hayır diyorsun ve Lâl Hanım başını sallıyor. “Saniye’nin torunu hayırını geri almış” diyor, “iyi de kullanıyor.” Ama kutuyu kapatmıyor, masada açık bırakıyor.', 'lal_yok'],
      [N, 'Ocak karar versin diyorsun. Nurhan Hoca cep defterine yazıyor, Arda başını sallıyor. Lâl Hanım kutuyu kapatıp masanın ortasına, terazinin tam ortasına itiyor.', 'lal_ocaga'],
      [N, 'Lâl Hanım’ın elini tutuyorsun. Önce soğuk, sonra ısınıyor. Sana elli yıl önce kulis aynasında ağlayan bir kızın gözleriyle bakıyor. “Bedelini sen ödersin. Biliyorum. Ben de ödemiştim.”', 'lal_anlasma'],
      [N, 'Nermin Hanım önce sana, sonra anneannene, sonra Lâl Hanım’a bakıyor. Üç kadın, elli yıl, bir yokuş. Kimse konuşmuyor. Fener ışığında üçü de bir an aynı yaşta görünüyor: on altı.'],
      ['nermin', 'Bir karar vermeden önce bir cezve lazım. Bakır. Taze. Ocak’ta karar sıcak kahveyle verilir. Benim mutfağımda ocak var. Kim pişirecek?'],
      [N, 'Nermin Hanım’ın mutfağı, anneannenin dün gece dileğini tuttuğu yer. Bu gece kapısı açık ve penceresi yokuşa bakıyor. Pencereden yedi masa, fenerler ve bütün mahalle görünüyor.'],
      [N, 'Kesen masada, bakır cezve ocakta. Bir kaşık kahve, bir kaşık şeker, ama bu sefer cezve ağzına kadar su. İlk gece bir dilek için pişirdin. Bu gece bir karar için.'],
      [N, 'Defne mutfak kapısında. Kronometresini tezgâha koyuyor. “Kahve üç dakikada pişer, on iki dakikada soğur. Bu kişi… ben… saydım. Bir haftadır her kahveyi saydım.” Kimse şüphe etmiyor.'],
      [N, 'Kim pişirecek? Anneannen dün gece pişirdi ve kelimesini kaybetti. Defne bir hafta önce pişirdi ve ben’ini kaybetti. Sen yaş günü gecesi pişirdin, hayırını kaybettin ve bir hafta sonra geri aldın.'],
      [N, 'Lâl Hanım kapıda duruyor ama girmiyor. Bir haftadır her kapıyı açan kadın bu eşikte kalıyor. Nermin Hanım bir şey demiyor. Ama ikinci sandalyeyi kapıya doğru çeviriyor.'],
      [N, 'Lâl Hanım sandalyeye bakıyor ve oturmuyor, ama eşikte de kalmıyor, bir adım içeri atıyor. Elli yıl sonra Nermin’in mutfağında. Gümüş cezve boynunda, zincirinde. Artık avucunda değil.'],
      [N, 'Anneannen ocağın yanında, tezgâha yaslanmış. Dün gece burada bir fincanın başında tek başına oturuyordu. Bu gece mutfak dolu, Defne, Kaan, sen, Nermin ve Lâl. Bir haftada bir mutfak dolmuş.'],
      [N, 'Cezve ısınıyor ve bakırın kokusu değişiyor. Eski bir kitabın ve yağmurdan sonra toprağın kokusu bu. Bir hafta önce senin mutfağındaydı, bu gece Nermin Hanım’ın mutfağında, ve koku aynı.']],
      ipucu: 'Cezveyi kim pişirirse kahve soğuyana kadar ona ait olur. Defne’ye verirsen fincan ailesi karar verir. Anneannene verirsen eski sahibi. Kendin pişirirsen son sözü sen söylersin.',
      choices: [
        { t: 'Cezveyi Defne’ye uzat: “Fincan ailesi pişirsin. Hiç dinlenmeyen.”', to: 'm7', set: 'cezve_defne', guven: { defne: +1 } },
        { t: 'Anneannenin eline ver: “Bakırın eski sahibi. Son kez.”', to: 'm7', set: 'cezve_anne', guven: { anne: +1 } },
        { t: 'Cezvenin sapını kendin tut. S ve N’nin, çizik kalbin üstünden.', to: 'm7', set: 'cezve_sen', guven: { kaan: +1 } }] },

    m7: { set: 'sokak', bolum: 'Yeşil kapı · Son karar', mood: 'sihir', on: ['nermin', 'anne', 'kaan', 'lal'], lines: [
      [N, 'Defne cezveyi bir kuş tutar gibi iki eliyle alıyor. Ocağın başında durup köpüğü izliyor. Köpük kabarıyor ve tam taşacakken duruyor. Defne tutmuyor, bakır tutuyor.', 'cezve_defne'],
      [N, 'Anneannen cezveyi alıyor ve elleri titremiyor, bir haftadır titremiyor. Köpüğü izliyor ve tam taşacakken cezveyi ocaktan kaldırıyor. Elli yıllık bir el, bir saniye bile geç kalmıyor.', 'cezve_anne'],
      [N, 'Sapı kendin tutuyorsun. Parmaklarının altında S ve N, aralarında çizikli kalp. Köpük kabarıyor. Bir hafta önce onu biri tutuyor sanmıştın, bu sefer tutan sensin ve bakırın ılıklığı avucunda.', 'cezve_sen'],
      [N, 'Cezveyi ocaktan alırken pencereden yokuşa bakıyorsun: fenerler, masalar, pencerelerde yüzler. Elli yıl bu yokuşta iki pencere birbirine bakmıştı. Bu gece bütün yokuş tek bir pencere.'],
      [N, 'Nermin Hanım mutfağın kapısını açık tutuyor ve herkes çıkıyor. En son o çıkıyor ve kapıyı kapatmıyor. Bahçeyi yürüyüp hasır sandalyesine, çizginin içine dönüyor. Bir adım uzakta, bekliyor.'],
      [N, 'Cezveyi bakır masasına getiriyorsunuz. Buhar fenerlerin ışığında yükseliyor. Kahve soğuyana kadar cezvenindir. Ne kadar? On dakika mı, beş mi?'],
      [N, 'Yokuşun başında anneannenin penceresinde radyo açık, annen açmış olmalı. Yokuşun sonunda bahçedeki eski radyo da açık. Aynı şarkı, iki radyo, elli yıl. Bu gece ikisi aynı anda aynı nakaratta.'],
      [N, 'Masada iki mineli fincan var, seninki ve Defne’ninki, ikiz. Defne kendi fincanını yedinci masadan getirip seninkinin yanına koymuş. Kulpları iki eski arkadaş gibi birbirine dönük.'],
      [N, 'Kesede senin fincanın var, anneannenin dünkü telvesiyle. Telveyi peçeteyle siliyorsun. Kurumuş telve silinince dilek gitmez ama fincan boşalır. Boş fincan, bir dilek daha demek.'],
      [N, 'Kaan’ın elinde Defne’nin kronometresi var, on iki dakikaya kurulu, ve sayılar geriye akıyor: on bir elli dokuz, on bir elli sekiz. Bir haftanın son dakikaları bir bileğin üstünde akıp gidiyor.'],
      [N, 'Herkes bekliyor: anneannen, Nermin Hanım, Kaan. Ece kaldırımda babasının yanında, arkada bir arabanın farları. Lâl Hanım gümüşün başında, Nurhan Hoca defteriyle, Arda çözülmüş kırmızı kurdelesiyle.'],
      [N, 'Anneannen yanında, bakır masasında oturuyor ve elini masanın üstüne, fincanlardan birinin yanına koyuyor. Elli yıl önce bu fincanlardan biri onun elindeydi.', 'anne_yaninda'],
      [N, 'Kaan’ın bileğinde düğümlü bağcık var ve eli masanın üstünde, senin elinin yanında. Bir hafta önce bu cezveyi istemişti. Şimdi yalnızca bekliyor.', 'kaan_masada'],
      [N, 'Ece kaldırımdan serçe parmağını kaldırıyor: bekliyorum, balkonda, kolilerin arasında. Arabanın farları hâlâ yanıyor.', 'ece_bilir'],
      [N, 'Lâl Hanım’ın kadife kutusu açık ve boş yuva, L, orada duruyor. Anlaşmanın sıcaklığı hâlâ avucunda.', 'lal_anlasma'],
      [N, 'Cezveyi aldığın gece anneannen üç şey demiş, ikisini saymıştı: bir fincan bir dilek, kelimesi kelimesine, telve kurumadan ters çevir. Bu hafta yedi kural öğrendin, belki on. Hepsi şimdi bu masada.'],
      [N, 'Doğum günü gecesi fincana söylediğin cümle aklına geliyor. Bir haftadır bedelini ödüyorsun, hayırın gidip geldi. Bir dilek bir hafta mı sürer, elli yıl mı? Bu gece ikisinin de cevabını biliyorsun.'],
      [N, 'Ve aklının bir köşesinde, en karanlık köşesinde, bir cümle bekliyor. Anneannenin elli yıl önce söylediği bir cümle. Bir kere söylesen Ece yarın sabah o arabaya binemez, kelimesi kelimesine.'],
      [N, 'Kese kucağında, boş. İlk gece astarında iki yuva vardı: biri dolu, biri boş. Bu gece iki fincan masada, kese bomboş. Tam tersi.'],
      [N, 'Kronometre Kaan’ın bileğinde akıyor: dokuz dakika, sekiz elli dokuz. Buhar inceliyor. Kaan kronometreye değil sana bakıyor. Karar senin, sonrası ikimizin der gibi.'],
      [N, 'Buhar yükseliyor, yokuşun lambaları titreşiyor, pencerelerdeki kaşıklar susuyor. Nermin Hanım hasır sandalyesinden sana bakıyor. Elli yıl önce bir kızın yüzünde gördüğü şeyi arıyor: kelimeleri tartan bir yüz.']],
      ipucu: 'Bu son karar. Kahve soğumadan. Fincanı kime verirsen elli yıllık hikâyenin sonunu o yazar. Kendi ağzınla dilersen bedelini de sen ödersin. Hiçbir şey dilememek de bir karar.',
      choices: [
        { t: 'Fincanları anneannenle Nermin Hanım’a uzat: elli yıllık dilekleri birlikte çevirsinler', to: 'e4', if: 'anne_yaninda', set: 'son_ince', guven: { anne: +1 } },
        { t: 'Bir fincanı Kaan’a uzat: “Birlikte çevirelim. Nermin gitsin, nereye isterse.”', to: 'e5', if: 'kaan>=4', set: 'son_kaan', guven: { kaan: +1 } },
        { t: 'Cezveyi anneannenin kucağına bırak, masadan kalk, Ece’ye yürü', to: 'e1', if: 'ece_bilir', set: 'son_ece', guven: { ece: +1 } },
        { t: 'Fincanı doldur, Lâl Hanım’a dön: “Leman adını geri alsın.”', to: 'e7', if: 'lal_anlasma', set: 'son_leman', guven: { anne: +1 } },
        { t: 'Yokuşa dön, fincana bağır: “Bu gece bütün mahalle şarkı söylesin, Ocak hiç bitmesin!”', to: 'e3', set: 'son_muzikal' },
        { t: 'Kahveyi toprağa dök. Hiçbir şey dileme.', to: 'e2', set: 'son_birak', guven: { anne: +1 } },
        { t: 'Fincana eğil ve fısılda: “Ece hiç gitmesin.”', to: 'e6', set: 'son_gitmesin', guven: { ece: -2 } }] },

    ...sonNodes
  }
};
