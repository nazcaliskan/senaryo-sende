import { N } from '../_ortak.js';

// Fincandaki Büyü · 1. sezon · Bölüm 10: "Fincandaki Büyü" (sezon finali)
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
    m1: { set: 'sokak', bolum: 'Bölüm 10 · Fincandaki Büyü', mood: 'gece', on: ['lal', 'nermin', 'anne'], lines: [
      [N, 'Bir hafta önce gece yarısını bir geçe bir kapının eşiğinde bir cezve aldın. Bu gece bir kapının önünde, yedi masanın ortasında, onu geri vermen ya da elinde tutman gerekiyor.'],
      [N, 'Yokuşun sonu. Yeşil kapının önü. Yedi masa yarım daire olmuş. Her masada bir fener, her fenerin ışığında bir cezve. Bakır masası boş; ortada, kapıya en yakın. Senin yerin.'],
      [N, 'Masaların ardında mahalle. Bakkal kepenginin önünde tabureyle, simitçi balkonda, karşı apartmanın pencereleri dolu. Kimse konuşmuyor. Herkes bir haftadır bir şey olduğunu biliyordu. Bu gece ne olduğunu görecekler.'],
      [N, 'Yeleği giymişsin. Omuzlarından düşüyor. Son düğme açık. Lâl Hanım gümüş masasından ona bakıyor ve bir şey hatırlıyor; elli yıl önce başka bir kızın omuzlarında başka bir gece.', 'yelek_giy'],
      [N, 'Yelek anneannenin omuzlarında. Bütün düğmeleri ilikli. Ocak onu tanıyor; garsonlardan biri başını eğiyor, Arda’nın annesi elini kalbine koyuyor. Bakırın eski sahibi geri gelmiş.', 'yelek_anneye'],
      [N, 'Cebinde Mert’in terliği. Mavi, çocuk numarası. Ucu cebinden taşıyor. Ece kaldırımdan görüyor ve eliyle ağzını kapatıyor. Gülmemek için mi, ağlamamak için mi, belli değil.', 'terlik_cepte'],
      [N, 'Kesen kucağında. Cezve yuvasında. Senin fincanın yuvasında, telvesi kuru; anneannenin dün geceki dileği. Öbür yuva boş. Defne’nin fincanı yedinci masada, Nermin Hanım’ın önünde.'],
      [N, 'Cam cezvenin başındaki kişi fenerini masaya koyuyor. Yaşlı bir adam. Gözlükleri kalın, elleri ince. Cezvesi camdan, içi boş, fenerin ışığını yedi renge bölüyor. Elli yıldır gelmeyen cam. Bu gece gelmiş.'],
      [N, 'Toprak cezvenin başındaki kadın mendilini açıyor. Kırık parçalar. Bir cezvenin üç parçası. Masaya diziyor, bir yapboz gibi. Kırıldı demişti Lâl Hanım. Kırılmış ama gelmiş. Kimse sormuyor kim kırdı.'],
      [N, 'Arda pirinç masasında, önlüğüyle. Annesi arkasında, elinde termos. Arda sana bakıyor. Gülüşü yana kaymıyor bu gece. Düz. Bir haftada büyümüş bir çocuğun yüzü. Bir kere başını sallıyor: buradayım.'],
      [N, 'Lâl Hanım ayağa kalkıyor. Gümüş cezveyi zincirinden çıkarıp masasının ortasına koyuyor. Tık. Yedi masada fincanlar tabaklara vuruyor. Tık. Pencerelerden kaşıklar bardaklara. Tık.'],
      ['lal', 'Ocak, yedinci gece. Bakır cezve ocaktan düşmüştü. Yedi gün verildi. Bakırın sahibi geldi. Borcunu kapatacak mı, cezvesini mi bırakacak? Ama önce, Ocak’ın bir sorusu var. Bakırın eski sahibine.'],
      [N, 'Lâl Hanım anneannene bakıyor. Elli yıl sonra ilk defa doğrudan. Anneannen bakışı geri çevirmiyor.'],
      ['lal', 'Saniye. Bakırın eski sahibi. Bu gece Ocak’ta yerin var. Torununun yanında mı oturacaksın, arkasında mı duracaksın? Elli yıl önce arkada durmayı seçmiştin. Hep arkada.'],
      [N, 'Anneannen gümüş masaya bakmıyor. Yedinci masaya bakıyor. Çizginin içindeki hasır sandalyeye. Nermin Hanım da ona bakıyor. Arada yedi masa, bir çizgi, elli yıl. Ve iki kadının arasından geçen bakış iki yabancının bakışı değil.'],
      [N, 'Anneannen sana bakıyor. Gözlüğünü çıkarmıyor. Sabahtan beri sana kaç kere adınla seslendi, saymadın. Şimdi bir şey bekliyor. Senden.', 'adimla_seslen'],
      [N, 'Anneannen sana bakıyor. Kuzum’u geri alacağına söz vermiştin. Söz verme demişti, tut. Elini uzatıyor şimdi. Tutmanı bekliyor.', 'kuzum_geri'],
      [N, 'Anneannen sana bakıyor. Bu sabah ona kızmıştın. Yalnız yaptığı için. Bu gece yalnız yapmak istemiyor. Gözleri bunu söylüyor. Ağzı söyleyemiyor.', 'anneye_sitem']],
      ipucu: 'Anneanneni arkanda tutarsan Ocak bakırın tek sahibini görür; yanına oturtursan elli yıllık bir yer geri verilir, son kararda onun da eli olur.',
      choices: [
        { t: '“Arkamda dur anneanne. Bu gece benim.”', to: 'm1b', set: 'anne_arkada', guven: { kaan: +1 } },
        { t: 'Bakır masasına ikinci bir sandalye çek: “Yanıma otur. Elli yıl arkada durdun.”', to: 'm1b', set: 'anne_yaninda', guven: { anne: +1 }, toast: 'Anneannen oturdu. Yelek gıcırdadı.' }] },

    m1b: { set: 'sokak', mood: 'gece', on: ['anne', 'defne', 'lal'], lines: [
      [N, 'Anneannen arkana geçiyor. Elini omzuna koyuyor. Bir hafta önce kapının eşiğinde durduğu gibi. Ocak bunu görüyor. Bakır tek elde.', 'anne_arkada'],
      [N, 'İkinci bir sandalye çekiyorsun. Anneannen bir an duruyor. Sonra oturuyor. Bakır masasında iki kişi. Lâl Hanım bunu görünce bir şey diyecek, demiyor. Nermin Hanım çizginin içinden gülümsüyor.', 'anne_yaninda'],
      [N, 'Nurhan Hoca döküm masasından ayağa kalkıyor. Cep defterini açıyor. “Ocak’ın tutanağı için” diyor. “Bakır, sahibi ve eski sahibiyle. Not edildi.” Bir şey daha yazıyor, altını çiziyor.'],
      [N, 'Nurhan Hoca’ya yanımda dur demiştin. Cep defterinin altı çizili kelimesi. Nurhan Hoca döküm cezvesini masasından alıp bakır masasının yanına, senin yanına koyuyor. Ocak bir an uğulduyor.', 'hoca_yaninda'],
      [N, 'Nurhan Hoca’ya ortada dur demiştin. Terazi. Nurhan Hoca masasından kıpırdamıyor. Ama cep defterinin kapağına senin adını yazıyor, büyük harflerle. Unutmamak için.', 'hoca_ortada'],
      ['lal', 'Ocak’ın tek yasası. Büyü herkesin önünde yapılmaz. Bir hafta önce bir okul salonunda dört yüz kişinin önünde bir dilek tutuldu. Dileyen burada mı?'],
      [N, 'Yedinci masanın arkasından Defne kalkıyor. Çizginin dışında, babaannesinin karşısında. Kronometresi bileğinde. Kurdele yok saçında. Bir hafta önce her şeyi kazanan kız. Bu gece hiçbir şey istemeyen.'],
      [N, 'Defne’ye konuş demiştin. Defne kronometresine basıyor. Üç dakika. Sayılar akıyor.', 'defne_konussun'],
      [N, 'Defne’ye yanımda dur demiştin, ben konuşacağım. Defne sana bakıyor. Sonra Ocak’a. “Bu kişi… ben… yine de bir cümle söyleyeceğim” diyor. “Bir cümle. Sonra o konuşur.”', 'defne_sus'],
      [N, 'Defne’yle birlikte konuşacaktınız. Bir program gibi. Defne kâğıdı çıkarıyor, ikiye bölünmüş sütunlar. Birini sana uzatıyor. İlk cümle onun.', 'defne_birlikte'],
      ['defne', 'Dileyen bu kişi. Ben. Defne Aksoy. Fincan ailesinden. Babaannemin fincanıyla, bakır cezvenin kahvesiyle. Herkes yalnızca beni dinlesin dedim. Gösteride.'],
      ['defne', 'Neden dediğimi bilmiyordum o gece. Şimdi biliyorum. Bir kişi beni dinlesin istedim. Dört yüz kişi dinledi. O kişi gelmedi. Bu gece çizginin içinde oturuyor. Beni dinliyor. Dört yüz kişiden daha çok.'],
      [N, 'Defne’nin sesi titremiyor. Ben kelimesi iki kere ağzından çıktı. Bir haftadır ilk defa, kızmadan, ağlamadan. Nermin Hanım çizginin içinden torununa bakıyor. Gözlerini ondan bir kere bile ayırmıyor.'],
      [N, 'Ocak’ın ilk gecesi Defne’yi göstermiştin. Cezveyi benden Defne aldı. Defne bu gece sana bakıyor ve başını sallıyor; doğruydu, diyor gözleri. Doğruyu söyleyeni Ocak her zaman sevmez. Ben de sevmedim. Şimdi seviyorum.', 'defneyi_gosterdi'],
      [N, 'Ocak’ın ilk gecesi suçu üstlenmiştin. Defne bu gece onu senden geri alıyor. Bir haftalık bir borcu kapatır gibi.', 'suc_bende'],
      [N, 'Defne konuşmayı bitirince kronometresine bakıyor. İki dakika kırk bir saniye. Üç dakikaya on dokuz saniye var. Defne o on dokuz saniyeyi kullanmıyor. Babaannesine bakıyor. Nermin Hanım da ona. On dokuz saniye boyunca kimse konuşmuyor. Ocak dinliyor.'],
      ['lal', 'Ocak dileyeni duydu. Bakırın sahibine soruyorum. Cezve onun. Ocak’ın yasası çiğnendi. Dileyen için ne istiyorsun?']],
      ipucu: 'Defne’nin dileği seni de Ocak’ın önüne getirdi. Affedersen yasayı yumuşatırsın; ceza istersen yasayı korursun; Lâl Hanım’dan onun kelimesini istersen bir takası başlatırsın.',
      choices: [
        { t: '“Affediyorum. Cezve benim, af da benim.”', to: 'm2', set: 'defne_affet', guven: { defne: +1 } },
        { t: '“Yasa yasadır. Ocak ne derse.”', to: 'm2', set: 'defne_ceza', guven: { anne: +1, defne: -1 } },
        { t: 'Lâl Hanım’a dön: “Onun ben’ini geri verin. Şimdi. Ocak’ın önünde.”', to: 'm2', set: 'defne_ben_iste', guven: { defne: +1, kaan: +1 } }] },

    m2: { set: 'sokak', mood: 'gece', on: ['lal', 'hoca', 'nermin'], lines: [
      [N, 'Affediyorsun. Ocak bir an susuyor. Sonra Arda pirinç masasından bir kere tabağına vuruyor. Tık. Nurhan Hoca da. Tık. Lâl Hanım bakıyor, bekliyor; sonra o da vuruyor. Tık. Af kabul edildi.', 'defne_affet'],
      [N, 'Ocak ne derse diyorsun. Lâl Hanım başını sallıyor. “Ocak der ki” diyor, “dileyen bir yıl Ocak’ın kâtibi olsun. Nurhan’ın yanında. Defteri tutsun.” Defne kronometresini durduruyor. “Bu kişi… ben… zaten her şeyi yazarım” diyor. Bir ceza gibi değil.', 'defne_ceza'],
      [N, 'Lâl Hanım bir süre sana bakıyor. Sonra çantasından bir şişe çıkarıyor. Ben. D. Defne’ye uzatıyor. “Kelimeye kelime” diyor. “Ne vereceksin?” Defne bir an düşünüyor. “Bu kişi” diyor. “Bu kişi kelimesini veriyorum.” Şişe açılıyor.', 'defne_ben_iste'],
      [N, 'Defne ağzını açıyor. “Ben” diyor. Sonra bir daha. “Ben.” Gülüyor. Babaannesine dönüyor. “Ben, babaanne. Ben buradayım.” Nermin Hanım’ın gözleri doluyor.', 'defne_ben_iste'],
      ['hoca', 'Ocak’ın tutanağı için bir soru daha var. Döküm hatırlar ki herkes unutabilsin. Elli yıl önce bu defterden bir sayfa yırtıldı. Bir kalbin ortası çizildi. Bir bedel satırı sonradan yazıldı. Ocak kimin yaptığını bilmiyor. Bakırın sahibi biliyor mu?'],
      [N, 'Yedi masa sana dönüyor. Kalbin ortasındaki çizik. Yırtık sayfa. Eğik, sivri bir bedel satırı. Bir programın üstündeki kurşun kalem çizgisi. Bir hafta boyunca topladığın her şey kafanda yerine oturuyor.'],
      [N, 'Kartın arkasındaki kalp. Gümüş mürekkep. Elli yıl önce bir cezvenin sapındaki çiziğin aynısı.'],
      [N, 'Ocak defterindeki yırtık. Kenarında gümüş leke ve kahverengi bir saç teli.', 'yirtik_sayfa'],
      [N, 'Bodrumdaki program. Fotoğraflar: Leman Sarraf. Çiziksiz. Anneannenin programındaki çizik bir evde atılmış, sonradan.', 'program_al'],
      [N, 'Kulisin negatifi. Aynanın önünde ağlayan kız, avucunda zincirli küçük bir cezve.', 'negatif_al'],
      [N, 'Defterinin arasında mahzenden aldığın sayfa. Gümüş · Leman · 1974. Saniye ile Nermin hiç barışmasın. Bedel: Leman.', 'yirtik_kayit'],
      [N, 'Mahzende hiçbir şeye dokunmamıştın. Ezberlemiştin. Fanusun altındaki sayfanın her kelimesi şimdi gözlerinin önünde.', 'eli_bos'],
      [N, 'Lâl Hanım kıpırdamıyor. Gümüş cezvenin başında. Gözleri sende. Bekliyor. Elli yıl. Biri bulsun diye.']],
      ipucu: 'Ocak bir ad bekliyor. Bir haftada topladığın her şey bir yöne çıkıyor; ama yanlış bir ad da söyleyebilirsin. Kanıtın varsa masaya koy.',
      choices: [
        { t: '“Anneannem. Programdaki çizgiyi o çekti.”', to: 'm2b', set: 'suclu_anne', guven: { anne: -1 } },
        { t: '“Nermin Hanım. O gece kuliste fincanını fırlatan oydu.”', to: 'm2b', set: 'suclu_nermin', guven: { defne: -1 } },
        { t: 'Gümüş masaya dön: “Leman.”', to: 'm2b', set: 'suclu_leman', guven: { anne: +1, kaan: +1 } },
        { t: 'Yırtık sayfayı defterinden çıkar, Nurhan Hoca’nın döküm masasına koy', to: 'm2b', if: 'delil_leman_kaydi', set: ['suclu_leman', 'suclu_kanit'], guven: { anne: +1, kaan: +1 }, toast: 'Nurhan Hoca sayfayı defterine yerleştirdi.' }] },

    m2b: { set: 'sokak', mood: 'gece', on: ['lal', 'anne', 'hoca'], lines: [
      [N, 'Anneannen diyorsun. Ocak dönüp ona bakıyor. Anneannen başını sallıyor. “Programdaki çizgi benim” diyor. “Doğru. Ama kalp benim değil. Sayfa benim değil.” Yarı doğru bir cevap. Yarım puan.', 'suclu_anne'],
      [N, 'Nermin Hanım diyorsun. Nermin Hanım çizginin içinden gülüyor. “Fincanımı fırlattım, evet” diyor. “Ama gümüş kalemim olmadı hiç. Bende yalnızca fincan vardı.” Yedinci masada fincan tıkırdıyor.', 'suclu_nermin'],
      [N, 'Yanlış ad Ocak’ın içinde bir süre dolaşıyor. Sonra Lâl Hanım ayağa kalkıyor. Kimse bir şey sormadan. “Yeter” diyor; pirinç değil, yalnızca bir kelime. “Ben yaptım. Elli yıl. Kimse bulamazsa ben söylerim. Söyleyemem ama söylerim.”', '!suclu_leman'],
      [N, 'Leman. Kelime yokuşta bir taş gibi duruyor. Yedi masa susuyor. Pencerelerdeki kaşıklar susuyor. Lâl Hanım’ın eli gümüş cezvenin üstünde. Gözleri kapalı.', 'suclu_leman'],
      [N, 'Nurhan Hoca sayfayı alıyor. Ocak defterini açıyor. 1974. Yırtığın iki yanı birbirine değiyor. Elli yıl sonra. Kâğıdın lifleri birbirine kavuşuyor gibi. Nurhan Hoca okuyor, yüksek sesle. Gümüş. Leman. Hiç barışmasın. Bedel: Leman.', 'suclu_kanit'],
      ['lal', 'Evet. Leman. Kalbi ben çizdim. Sayfayı ben yırttım. Saniye’nin bedel satırını ben yazdım. Barışmasınlar dedim. Kelimesi kelimesine. Ve barışmadılar.'],
      [N, 'Lâl Hanım bunu söylerken sesi kusursuz değil. Nakaratın yüksek yerini çatlamadan geçen ses, şimdi tek bir cümlede iki kere çatlıyor. Kimse fark etmemiş gibi yapıyor. Herkes fark ediyor.'],
      ['lal', 'Ama bu hafta bir şey oldu. Saniye yokuşu indi. Nermin’in mutfağına girdi. Bir dilek tuttu, onu uyandırdı. Barışmak değil bu, dileğim bozulmadı. Ama bir kapıdan girmek. Fincan barışmayı bilir. Kapıdan girmeyi bilmez.'],
      [N, 'Anneannen gümüş masaya bakıyor. Lâl Hanım’a. Elli yıl sonra ilk defa doğrudan. Bir şey söylemiyor. Ama bakıyor. Lâl Hanım bunu görüyor ve elleri titriyor.'],
      [N, 'Dün akşam anneannene Leman’ı sormuştun. Gülmemeliydik demişti. Şimdi o kadına bakarken yüzünde aynı cümle var. Söyleyemiyor. Özür kelimesi gümüşün rafında.', 'anneye_leman'],
      [N, 'Pazar gecesi gazinoda bu kadına olmaz demiştin. Cuma gecesi adını söylemiştin. Bu gece Ocak’ın önünde. Bir haftada üç kere aynı kadına aynı şeyi söylemenin üç ayrı yolu.', 'lal_leman'],
      [N, 'Nurhan Hoca Ocak defterini kapatıyor. Elinin altında tutuyor. “Elli yıl” diyor, kimseye değil. “Annem bu sayfanın eksik olduğunu bilerek öldü. Ben bilerek unuttum. Şimdi tam.” Cep defterine bir şey yazıyor: Tam. Altını çiziyor.', 'suclu_kanit'],
      [N, 'Nurhan Hoca Ocak defterini açık tutuyor. Yırtık yerde parmağı. “Sayfa hâlâ eksik” diyor. “Ama artık kimin yırttığını biliyoruz. Bazen bilmek, bulmaktan önce gelir.” Cep defterine yazıyor. Altını çizmiyor.', '!suclu_kanit'],
      [N, 'Kaldırımda Ece bir adım öne çıkıyor. Babası elini omzundan çekiyor. Ece yarım dairenin içine yürüyor, pirinç masasının önüne. Arda ayağa kalkıyor.']],
      next: 'm3' },

    m3: { set: 'sokak', bolum: 'Yeter', mood: 'gece', on: ['ece', 'arda'], lines: [
      [N, 'Ece yarım dairenin ortasında duruyor. Senin boş sandalyenin olduğu yerde, bir hafta önce. Atkısı yok. Saçı açık. Lacivert elbise değil; eşofman, mont, ayağında spor ayakkabı. Yarın sabah yola çıkacak birinin kıyafeti.'],
      [N, 'Ece cebinden iki kâğıt çıkarıyor. Biri katlı, üstünde kendi el yazısıyla tek kelime: Yeter. Öbürü Köpük’ün fişi: saat on yedi on bir, ücret alınmadı. İkisini pirinç masasının üstüne koyuyor, Arda’nın cezvesinin yanına.'],
      ['ece', 'Pirinç adına bir dilek var. Benim. Bir hafta önce Köpük’te. Taşınmamız ertelensin dedim. Bu gece bitireceğim. Ocak’ın önünde. Herkes duysun.'],
      [N, 'Ece’nin elinde telefonu. Ekranda Mert. Kalesinin içinden bakıyor. Ece telefonu kaldırıyor, Ocak’a çeviriyor. Mert yedi masayı görüyor, fenerleri, cezveleri. Ağzı açık kalıyor.', 'ece_mert'],
      [N, 'Ece yanında kimin olacağını sormuştu. Ben demiştin. Ece şimdi sana bakıyor. Yalnızca sana. Yarım dairenin ortasında bir sahne, bir kız, bir mikrofon yok. Ama seçmedeki gibi: yüksek yerde bana bak.', 'ece_ben_yaninda'],
      [N, 'Ece yanında kimin olacağını sormuştu. Arda olsun demiştin. Arda pirinç masasından kalkıp Ece’nin yanına geliyor. Önlüğü üstünde. Elini uzatmıyor. Yanında duruyor.', 'ece_arda_yaninda'],
      [N, 'Ece kaldırımdaki babasına bakıyor. Sonra sana. Sonra derin bir nefes alıyor; bir önceki dizenin sonunda alınan gizli nefes. Defne’nin öğrettiği.'],
      ['ece', 'Söylenmemiş yedi kelimem vardı. Altısını söyledim. Bir tanesi kaldı. Bir haftadır ağzımda. Pirinç onu almasın diye şimdi söyleyeceğim.'],
      [N, 'Ece’nin söylenmemiş altı kelimesini o gece odasında saymıştın. Korkuyorum. İzmir’i sevmiyorum. Mert’in kalesi. Şimdi yedincisi.', 'soylenmeyen'],
      ['ece', 'Kardeşim.'],
      [N, 'Ece sana bakıyor. Bir kelime. Bir haftadır, belki on yıldır. İlkokulda iki kısa bir uzun zil şifresini uydurduğunuzdan beri. Simit, tost, büyük yarı. Hepsinin bir adı varmış. Söylenmemiş.'],
      ['ece', 'Sen benim kardeşimsin. Hiç demedim. Herkes biliyordu, ben demedim. Pirinç bunu almasın. Bunu sana veriyorum. Al.'],
      [N, 'Mert telefonun ekranından bağırıyor: “Parola?” Ece gülüyor; ağlıyor, gülüyor. Telefona iki kere vuruyor, sonra bir kere uzun. Mert de vuruyor kendi tarafından.', 'ece_mert'],
      [N, 'Arda Ece’nin yanında. Ece kelimeyi söyleyince Arda başını eğiyor. Gülümsüyor. Kendi söyleyemediği bir şey var; Ece onun da kelimesini biliyor gibi, ona dönüp bir an bakıyor.', 'ece_arda_yaninda'],
      [N, 'Arda’ya kantinde cümlesini bitir demiştin. Arda bitirmişti. Fincanı ben tuttum. Ece şimdi pirinç masasına dönüyor. Arda’nın kırmızı kurdeleli cezvesine. Sonra Arda’ya.', 'arda_cesaret'],
      ['ece', 'Yeter.'],
      [N, 'Pirinç masasındaki cezve bir kere tıngırdıyor. Kırmızı kurdele çözülüp yere düşüyor. Ve yokuşun dibinde, Ece’nin apartmanının önünde, bir arabanın motoru kendiliğinden çalışıyor. Farları yanıyor.'],
      [N, 'Yokuşun pencerelerinden bir uğultu geliyor. Bakkal camın arkasından alkışlıyor; tek başına, sonra karşı apartmandan biri katılıyor, sonra simitçi. Tık değil. Gerçek alkış. Ocak’ta alkış yoktur. Mahalle bunu bilmiyor.'],
      [N, 'Ece’nin babasının telefonu çalıyor. Kaldırımda açıyor. Dinliyor. “İzmir” diyor. “Yarın sabah. İş… evet. Evet.” Telefonu kapatıp kızına bakıyor. Gülüyor. Bir haftadır ilk defa.'],
      [N, 'Ece bir şey kaybetti mi? Ağzını açıp kapatıyor. Deniyor. Kardeşim. Ben. Sen. Hayır. Yeter. Hepsi yerinde. Pirinç bir şey bulamamış. Söylenmeyen kalmamış. Ece dönüp sana bakıyor.'],
      [N, 'Ece’nin yüzünde bir hafta. Koliler, bir kamyonet, bir kırık fincan, bir otoyol, bir kale. Hepsi şimdi bir gülümsemenin içinde, yarım, ıslak. Ece’nin gülüşü bir akora dönmüyor. Kendi sesi. Kısık, titrek, gerçek.'],
      ['ece', 'Peki sen? Senin söylemediğin bir şey var mı? Bana. Bu gece. Yarın sabah gidiyorum.']],
      ipucu: 'Ece yarın gidiyor. Git dersen ona izin verirsin; kal dersen bir hafta önceki soruyu yinelersin; söylemediğin her şeyi söylemeye söz verirsen bu gecenin bir kısmı onun olur.',
      choices: [
        { t: '“Git, Ece. Git ve her pazar ara.”', to: 'm4', set: 'ece_git_de', guven: { ece: +1 } },
        { t: '“Kal.”', to: 'm4', set: 'ece_kal_de', guven: { ece: -1 } },
        { t: '“Var. Çok şey var. Bu gece hepsini söyleyeceğim. Bekle beni.”', to: 'm4', set: 'ece_bilir', guven: { ece: +1 }, toast: 'Ece serçe parmağını kaldırdı.' }] },

    m4: { set: 'sokak', mood: 'gece', on: ['kaan', 'ece'], lines: [
      [N, 'Git diyorsun. Ece başını sallıyor. Gözleri dolu ama gülüyor. “Her pazar” diyor. “Saat on bir. İki kısa, bir uzun.” Babasının yanına dönüyor. Bir kere arkasına bakıyor. Bir kere yeter.', 'ece_git_de'],
      [N, 'Kal diyorsun. Ece donup kalıyor. Kulisteki gibi. Gitmesen olmaz mı. Bir hafta sonra aynı soru, bu sefer tek kelime. “Bunu bana neden şimdi söylüyorsun?” diyor. “Yeter dedim. Bitti. Sen yeter demedin mi hâlâ?”', 'ece_kal_de'],
      [N, 'Ece serçe parmağını kaldırıyor. Seninkine doluyor. İlkokuldaki gibi. “Bekliyorum” diyor. “Bu gece. Balkonda. Kolilerin arasında. Ocak bitince gel. Ne olursa olsun.”', 'ece_bilir'],
      [N, 'Kaan yarım dairenin arkasından çıkıp bakır masasının yanına geliyor. Senin yanına. Bir hafta önce bir bahçede, bir bankın üstünde, bu cezveyi bir günlüğüne istemişti. Şimdi cezveye bakmıyor. Sana bakıyor.'],
      [N, 'İskelede onu öpmüştün. Kaan bu gece Ocak’ın ortasında elini masanın üstüne, senin elinin yanına koyuyor. Herkesin önünde. Bir haftanın bütün saklanmalarından sonra.', 'opucuk'],
      [N, 'Cumartesiden sonra demiştin. Bugün cumartesi. Gece yarısına bir saat var. Kaan saatine bakıyor, sonra sana. “Bir saat” diyor. “Kelimesi kelimesine.”', 'cumartesiden_sonra'],
      [N, 'İskelede ona hayır demiştin. Kaan bu gece yanına geliyor ama elini cebinde tutuyor. Hayırına saygı. Ama yanında. Bir parmak mesafe.', 'hayir_dedin'],
      [N, 'Kaan’ın ceketinin cebinde katlı bir kâğıt. Senin notun. Açmamış. Eli cebinin üstünde, göğsünde.', 'kaana_not2'],
      [N, 'Kaan’ın bileğinde bağcık. Ece’nin bağcığının yarısı. Senin avucunda öbür yarısı. Bir hafta önce kopan bir bağcık. İki bilek. Bir düğüm bekliyor.', 'boncuk'],
      [N, 'Kaan bir haftadır bu yokuşta yürüdüğün her yeri biliyor. Simitçinin camı, eczanenin önü, bakkalın basamağı, fırının yarı yolu, iskelenin ucu. Hepsini defterine çizdi. Defterin ilk sayfasında soru. Son sayfasında, biliyorsun, bir yüz.'],
      ['kaan', 'Ne yapacağını bilmiyorum. Bilmek istemiyorum. Ne yaparsan yap, sonra yanında olacağım. Adını söyleyemesem de. Orta. Bunu bil yeter. Yani… yeter demiyorum. Pirinç değilim.'],
      [N, 'Adını geri alacağız demiştin. Kaan bunu hatırlatmıyor. Ama gözü gümüş masada, Lâl Hanım’ın kadife kutusunda. Bir şişe. K. Senin adın.', 'adimi_geri'],
      [N, 'Orta kalsın demiştin. Kaan sana Orta diyor ve gülümsüyor. Kalsın. Bir haftada bir ad bulmuş, bir adı kaybetmiş. Hangisi daha çok senin, artık bilmiyor.', 'orta_kalsin']],
      ipucu: 'Kaan yanında durmak istiyor. Onu masaya oturtursan son kararda onun da eli olur; arkanda tutarsan kararı yalnız verirsin ama yalnız değilsin.',
      choices: [
        { t: 'Bağcığın iki yarısını onun bileğinde birbirine bağla: “Masaya otur.”', to: 'm5', set: 'kaan_masada', guven: { kaan: +1 }, toast: 'Düğüm sıkı.' },
        { t: '“Arkamda dur. Elini omzuma koy. Yeter.”', to: 'm5', set: 'kaan_yanimda', guven: { kaan: +1, anne: +1 } }] },

    m5: { set: 'sokak', mood: 'gece', on: ['lal', 'kaan', 'anne'], lines: [
      [N, 'Bağcığın iki yarısını Kaan’ın bileğinde birleştiriyorsun. Bir düğüm. Sıkı. Ece kaldırımdan görüyor ve bir şey fısıldıyor; dudaklarından okuyorsun: bağladın. Kaan bakır masasına, senin yanına oturuyor.', 'kaan_masada'],
      [N, 'Kaan arkana geçiyor. Elini omzuna koyuyor. Anneannenin elinin yanına. İki el bir omuzda. Biri elli yaşında bir ağırlık, biri bir haftalık.', 'kaan_yanimda'],
      [N, 'Ece arabanın yanında. Babası bagajı açıyor, kapatıyor, açıyor. Bu sefer kapanıyor. Ece arabanın kapısına yaslanmış, yarım daireye bakıyor. Gitmeden önce görmek istiyor. Her şeyi.'],
      [N, 'Nurhan Hoca cep defterinden başını kaldırıyor. Arda’ya bakıyor, sonra Ece’ye. Sonra kendi kendine gülümsüyor; bir ıslık duymuş gibi. Kimse ıslık çalmıyor. Cep defterine bir dize yazıyor. Kimseye göstermiyor.'],
      [N, 'Lâl Hanım ayağa kalkıyor. Kadife kutuyu masanın ortasına koyuyor. Açıyor. Şişeler fenerlerin ışığında parlıyor. Özür. Kuzum. Elveda. Senin adın. Ben, eğer hâlâ oradaysa. Ve boş bir yuva. L.'],
      ['lal', 'Ocak’ın kararı için son bir şey. Borç. Elli yıllık bir hiç, dedim. Bir gösteri. Bir bahçe kapısı. Bakırın sahibi bu gece borcunu kapatacak mı? Ve nasıl?'],
      ['lal', 'Teklifim masada. Cezveyi gönüllü verirsen, Kaan’ın kelimesi ona döner, Nermin’in çizgisi silinir. Ya da. Başka bir şey.'],
      [N, 'Kutunun içindeki şişelere bakıyorsun. Bir haftada bu şişelerin her biri bir yüze dönüştü. Özür, anneannenin gözlüğünü silişi. Kuzum, bir mutfak masasında uzanan bir el. Elveda, çizginin üstünde bekleyen bir kadın. Senin adın, iskelenin ucunda bir boşluk.'],
      [N, 'Ve boş yuva. L. Elli yıldır hiç dolmamış bir yer. Bir fotoğrafın kenarındaki yarım kız. Bir aynanın önünde, kendi kendini çeken bir kız. Bir kere de ben olayım.'],
      [N, 'Lâl Hanım bir süre susuyor. Gümüş cezveyi eline alıyor. Bir kızın negatifteki gibi. Avucunda.'],
      ['lal', 'Ya da adımı söylersin. Bakırla. Leman adını geri alsın. Dört kelime. Ve ben de karşılığında bu kutudaki her şişeyi sahibine veririm. Kelimeye kelime. Ama gümüş hiçbir şeyi bedava geri vermez. Bir kelime ister. Senden. En değerlisini.'],
      [N, 'Mahzende Leman’a söz vermiştin. Söyleyeceğim. Ama herkesin kelimesi sahibine dönecek. Hepsi. Lâl Hanım bunu hatırlatıyor; gözleri senin dudaklarında.', 'lale_soz'],
      [N, 'Mahzende önce anlatmasını istemiştin. Herkesin önünde. Anlattı. Şimdi sıra sende.', 'lale_hesap'],
      [N, 'Mahzende Leman’a hayır demiştin. Adını kendin bul. Lâl Hanım bulamadı. Elli yıl. Bu gece yine soruyor. Hayır diyebilirsin. Bir kere dedin.', 'lale_ret'],
      [N, 'Kuzum şişesi cebinde. Mahzenden aldın. Bir şişe. Açılmadan bir şey yapmıyor. Kelimeye kelime.', 'kuzum_sisesi'],
      [N, 'Anneannen sana bakıyor. Kaan’ın eli omzunda ya da masanın üstünde. Nermin Hanım çizginin içinde. Ece kaldırımda. Yedi masa. Bir mahalle. Herkes bekliyor.']],
      ipucu: 'Lâl Hanım’ın son teklifi masada. Reddedersen gümüşü kendi rafında bırakırsın; Ocak’a bırakırsan kararı terazinin eline verirsin; anlaşırsan bir adı söyleyip kendi bir kelimeni vermeye razı olursun.',
      choices: [
        { t: '“Hayır. Cezve benim. Kelimeler sahiplerinin. Pazarlık yok.”', to: 'm6', set: 'lal_yok', guven: { anne: +1 } },
        { t: '“Ocak karar versin. Bakır bu gece yalnızca dinleyecek.”', to: 'm6', set: 'lal_ocaga', guven: { defne: +1 } },
        { t: 'Lâl Hanım’ın elini tut: “Anlaştık. Adını söyleyeceğim. Bedelini ben öderim.”', to: 'm6', set: 'lal_anlasma', guven: { kaan: +1, anne: +1 }, toast: 'Lâl Hanım’ın eli soğuktu. Sonra ısındı.' }] },

    m6: { set: 'oda', bolum: 'Nermin’in mutfağı · Son cezve', mood: 'sihir', on: ['nermin', 'anne', 'defne'], lines: [
      [N, 'Hayır. Lâl Hanım başını sallıyor. “Saniye’nin torunu” diyor. “Hayırı geri almış, iyi kullanıyor.” Kutuyu kapatmıyor ama. Açık bırakıyor. Masada.', 'lal_yok'],
      [N, 'Ocak karar versin. Nurhan Hoca cep defterine yazıyor. Arda başını sallıyor. Lâl Hanım kutuyu kapatıp masanın ortasına itiyor. Terazinin ortasına.', 'lal_ocaga'],
      [N, 'Lâl Hanım’ın elini tutuyorsun. Soğuk. Sonra ısınıyor. Lâl Hanım sana bakıyor. Elli yıl önce bir kulis aynasının önünde ağlayan bir kızın gözleriyle. “Bedelini sen ödersin” diyor. “Biliyorum. Ben de ödemiştim.”', 'lal_anlasma'],
      [N, 'Nermin Hanım çizginin içinden sana bakıyor. Sonra anneannene. Sonra Lâl Hanım’a. Üç kadın, elli yıl, bir yokuş. Hiçbiri bir şey söylemiyor. Fener ışığında üçünün de yüzü aynı yaşta görünüyor bir an. On altı.'],
      ['nermin', 'Bir karar vermeden önce bir cezve lazım. Bakır. Taze. Ocak’ta karar sıcak kahveyle verilir. Benim mutfağımda ocak var. Kim pişirecek?'],
      [N, 'Nermin Hanım’ın mutfağı. Dün gece anneannenin dileğini tuttuğu yer. Bu gece kapısı açık, mutfağın penceresi yokuşa bakıyor. Pencereden yedi masa, fenerler, mahalle.'],
      [N, 'Kesen masada. Bakır cezve ocağın başında. Bir kaşık kahve, bir kaşık şeker, bir fincan su. Bu sefer bir fincan değil. Cezve ağzına kadar. Bir hafta önce bir dilek için pişirdin. Bu gece bir karar için.'],
      [N, 'Defne mutfağın kapısında, babaannesinin arkasında. Kronometresini çıkarıp tezgâhın üstüne koyuyor. “Kahve üç dakikada pişer” diyor. “Soğuması on iki dakika. Bu kişi… ben… saydım. Bir haftadır her kahveyi saydım.”'],
      [N, 'Kim pişirecek? Anneannen dün gece pişirdi; kelimesini kaybetti. Defne bir hafta önce pişirdi; ben’ini kaybetti. Sen yaş günü gecesi pişirdin; hayırını kaybettin, bir hafta sonra geri aldın.'],
      [N, 'Mutfağın kapısında Lâl Hanım duruyor. İçeri girmiyor. Bir haftadır her kapıyı açan kadın bu kapının eşiğinde kalıyor. Nermin Hanım ona bakıyor. Bir şey demiyor. Ama mutfağın ikinci sandalyesini kapıya doğru çeviriyor.'],
      [N, 'Lâl Hanım sandalyeye bakıyor. Oturmuyor. Ama eşikte de durmuyor; bir adım içeri atıyor. Elli yıl sonra Nermin’in mutfağında. Gümüş cezve boynunda, zincirinde. Avucunda değil artık.'],
      [N, 'Anneannen ocağın yanında, mutfak tezgâhına yaslanmış. Dün gece burada oturuyordu, bir fincanın başında, tek başına. Bu gece mutfak dolu. Defne, Kaan, sen, Nermin, Lâl. Bir haftada bir mutfak dolmuş.'],
      [N, 'Cezve ısınıyor. Bakırın kokusu değişiyor. Eski bir kitabın, yağmurdan sonra toprağın kokusu. Bir hafta önce senin mutfağında. Bu gece Nermin Hanım’ın mutfağında. Aynı koku.']],
      ipucu: 'Cezveyi kim pişirirse kahve soğuyana kadar ona ait olur. Defne’ye verirsen fincan ailesi karar verir; anneannene verirsen eski sahibi; kendin pişirirsen son sözü sen söylersin.',
      choices: [
        { t: 'Cezveyi Defne’ye uzat: “Fincan ailesi pişirsin. Hiç dinlenmeyen.”', to: 'm7', set: 'cezve_defne', guven: { defne: +1 } },
        { t: 'Anneannenin eline ver: “Bakırın eski sahibi. Son kez.”', to: 'm7', set: 'cezve_anne', guven: { anne: +1 } },
        { t: 'Cezvenin sapını kendin tut. S ve N’nin, çizik kalbin üstünden.', to: 'm7', set: 'cezve_sen', guven: { kaan: +1 } }] },

    m7: { set: 'sokak', bolum: 'Yeşil kapı · Son karar', mood: 'sihir', on: ['nermin', 'anne', 'kaan', 'lal'], lines: [
      [N, 'Defne cezveyi alıyor. İki eliyle. Bir kuş tutar gibi. Ocağın başında duruyor, köpüğü izliyor. Köpük kabarıyor, tam taşacakken duruyor. Defne tutmuyor. Bakır tutuyor.', 'cezve_defne'],
      [N, 'Anneannen cezveyi alıyor. Elleri titremiyor. Bir haftadır titremiyor. Köpüğü izliyor; tam taşacakken cezveyi ocaktan kaldırıyor. Elli yıllık bir el. Bir saniye bile geç kalmıyor.', 'cezve_anne'],
      [N, 'Sapı kendin tutuyorsun. Parmaklarının altında S ve N. Aralarında çizikli kalp. Köpük kabarıyor. Bir hafta önce biri onu tutuyordu sanmıştın. Bu sefer sen tutuyorsun. Bakırın ılıklığı avucunda.', 'cezve_sen'],
      [N, 'Cezveyi ocaktan alırken mutfağın penceresinden yokuşa bakıyorsun. Fenerler. Masalar. Pencerelerde yüzler. Bir hafta önce bu yokuşta yalnızca iki pencere birbirine bakıyordu. Bu gece bütün yokuş bir pencere.'],
      [N, 'Nermin Hanım mutfağın kapısını açık tutuyor. Herkes çıkıyor. Nermin Hanım en son çıkıyor, kapıyı kapatmıyor. Bahçeyi yürüyor, hasır sandalyesine dönüyor. Çizginin içine. Bir adım. Bekliyor.'],
      [N, 'Cezveyi bakır masasına getiriyorsunuz. Yeşil kapının önüne. Kahve sıcak. Buhar fenerlerin ışığında yükseliyor. Cezvede pişen kahve soğuyana kadar cezvenindir. Ne kadar zaman? On dakika? Beş?'],
      [N, 'Yokuşun başında, anneannenin penceresinde radyo açık. Annen açmış olmalı. Nakarat. Yüksek yere yaklaşıyor. Yokuşun sonunda bahçedeki eski radyo da açık, kırmızı ışığı yanık. Aynı şarkı. İki radyo. Elli yıl. Bu gece ikisi aynı anda aynı nakaratta.'],
      [N, 'Masada iki mineli fincan. Seninki ve Defne’ninki. İkiz. Defne yedinci masadan kendi fincanını getirip seninkinin yanına koymuş. Kulpları birbirine dönük. İki eski arkadaş gibi.'],
      [N, 'Kesenin içinde senin fincanın, anneannenin dün geceki telvesiyle. Telveyi bir peçeteyle siliyorsun. Kurumuş telve silinince dilek gitmez. Ama fincan boşalır. Bir fincan, bir dilek. Boş bir fincan, bir dilek daha.'],
      [N, 'Kaan’ın elinde Defne’nin kronometresi. On iki dakika. Sayılar geriye akıyor. On bir elli dokuz. On bir elli sekiz. Bir haftanın son dakikaları bir bileğin üstünde.'],
      [N, 'Yarım dairede herkes bekliyor. Anneannen. Nermin Hanım. Kaan. Ece, kaldırımda, babasının yanında, bir arabanın farları arkasında yanık. Lâl Hanım, gümüş cezvenin başında. Nurhan Hoca, cep defteri elinde. Arda, çözülmüş kırmızı kurdeleyle.'],
      [N, 'Anneannen yanında oturuyor. Bakır masasında. Elini masanın üstüne, fincanlardan birinin yanına koyuyor. Elli yıl önce bu fincanlardan biri onun elindeydi.', 'anne_yaninda'],
      [N, 'Kaan’ın bileğinde düğümlü bağcık. Masanın üstünde, eli senin elinin yanında. Bir hafta önce bu cezveyi istemişti. Şimdi yalnızca bekliyor.', 'kaan_masada'],
      [N, 'Ece serçe parmağını kaldırıyor kaldırımdan. Bekliyorum. Balkonda. Kolilerin arasında. Arabanın farları yanıyor.', 'ece_bilir'],
      [N, 'Lâl Hanım’ın kadife kutusu açık. Boş yuva. L. Anlaşmanın sıcaklığı hâlâ avucunda.', 'lal_anlasma'],
      [N, 'Bir hafta önce bu cezveyi aldığın gece anneannen üç şey saymıştı. Bir fincan, bir dilek. Kelimesi kelimesine. Telve kurumadan ters çevir. Üç şey dedi ama ikisini saydı demiştin. Bu hafta yedi tane öğrendin. Belki on. Hepsi şimdi bu masada.'],
      [N, 'Doğum günü gecesi fincana söylediğin cümle aklına geliyor. Bir haftadır onun bedelini ödüyorsun. Hayır kelimen gitti, geldi. Bir dilek bir hafta sürer mi? Bir dilek elli yıl sürer mi? Bu gece ikisini de biliyorsun.'],
      [N, 'Ve aklının bir köşesinde, en karanlık köşesinde, bir cümle bekliyor. Anneannenin elli yıl önce söylediği. Bir kere söylesen Ece yarın sabah o arabaya binemez. Kelimesi kelimesine.'],
      [N, 'Kese kucağında, boş. İlk gece anneannen onu yatağının üstüne bırakmıştı; astarında iki yuva, birinde bir fincan, öteki boş. Kadifenin çukuru hâlâ bir fincan biçiminde. Bu gece iki fincan masada, kese boş. Bir hafta önce tersiydi.'],
      [N, 'Kronometre Kaan’ın bileğinde akıyor. Dokuz dakika. Sekiz elli dokuz. Kahvenin buharı inceliyor. Bir karar bekliyor. Kaan kronometreye değil, sana bakıyor. Sayıları sen say der gibi. Ben yalnızca yanındayım, kararın senin, sonrası ikimizin der gibi.'],
      [N, 'Kahve buharı yükseliyor. Yokuşun bütün lambaları bir an titreşiyor. Pencerelerdeki kaşıklar susuyor. Nermin Hanım çizginin içinde, hasır sandalyesinde, sana bakıyor. Elli yıl önce bir kızın yüzünde gördüğü bir şeyi arıyor. Bir dileğin kelimelerini tartan bir yüz.']],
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
