import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 10 (sezon finali): "Telve Kurumadan"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Ocak yokuşta, yeşil kapının önünde. Defne kendi dileğini anlatır, Ocak karar verir. Gizem: kalbin ortasını kim çizdi,
// sayfayı kim yırttı (kanıt). Ece yedinci kelimeyi söyler ve "yeter" der. Kaan, Arda, Leman, anneanne ve Nermin.
// Son: Nermin'in mutfağında son cezve; yalnızca açılmış sonlar arasından.
// Mekânlar: sokak (yokuş), bahce (yeşil kapı), oda (Nermin'in mutfağı) ve sonların mekânları.
// Okunan önceki bayraklar: k1_ece_*, k1_dilek_ses, k2_anne_*, k2_ece_*, k3_ece_*, k3_defne_*, k4_lal_*, k5_hoca_*,
//   k5_arda_*, k6_kaan_*, k6_anne_*, k7_lale_*, k7_kaan_*, k8_anne_*, k8_lal_*, k9_ece_*, k9_lale_*, yirtik_kayit.
// Büyük kararlar: k10_defne_affet / k10_defne_ceza (m2), k10_son_* (m9; yalnızca açılmış sonlar).
// Son kapıları bu bölümün sahnelerinde konur; her kapı kararı gizli bir sayaç da artırır (kp_*), çünkü yol testi son bölümü
// yalnızca ölçerlerle ayıklar:
//   kapi_ece (m4g: k9_ece_ben + ece>=4) -> e1 · kapi_gitmesin (m4k: k3_ece_gitme) -> e6 · kapi_kaan (m5g: k6_kaan_affet + kaan>=4) -> e5
//   kapi_muzik (m6g: k5_arda_evet ya da k1_dilek_ses + arda>=4) -> e3 · kapi_leman (m7g: k9_lale_soz + k8_lal_leman) -> e7
//   kapi_ayar (m8g: doğru suçlama + k8_anne_iceri + anne>=4) -> e4 · e2 her zaman açık.
// Mini oyunlar: m3kanit kalbi kim çizdi (kanıt) · m9 süreli karar değil, son seçim.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] },
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const sonlar = {
  e1: { end: 'klasik', ad: 'Söylenmeyenler', set: 'sokak', mood: 'safak', on: ['ece'], odul: { ad: 'Büyüsüz Fincan' },
    ipucu: 'En yakın arkadaşının elini en zor anda sen tutarsan.',
    t: 'Cezveyi anneannenin kucağına bırakıp masadan kalkıyorsun. Ocak arkandan bir şey söylüyor; duymuyorsun. Ece kaldırımda, babasının yanında, yüzü ıslak. Elini tutuyorsun ve yokuşu birlikte çıkıyorsunuz, fenerlerin ışığından uzağa. Bütün gece balkonda, Mert’in kalesinin önünde, kolilerin arasında oturuyorsunuz. Ona söylemediğin her şeyi söylüyorsun: doğum günü gecesini, telveyi, hayır kelimesini. Ece bir kere bile sözünü kesmiyor. Sonra yedinci kelimeyi bir kere daha söylüyor, bu sefer yeter’siz, yalnızca söylemek için: kardeşim. Pazar sabahı kamyonet geliyor; lastiği patlamıyor, motoru stop etmiyor. “Gitme demeyeceğim” diyorsun. “Git. Ama bil.” Ece pencereden sıradan, beyaz, kulpu biraz eğri bir fincan uzatıyor. “Bunun büyüsü yok. Her pazar aynı saatte kahve içelim diye.” Her pazar saat on birde telefon çalıyor. İki kısa, bir uzun. Ocak’ın o gece ne karar verdiğini Kaan’dan öğreniyorsun: bakır cezve anneannene geri verilmiş, kimse bir şey dilememiş. Bazı dilekler bir gece daha bekleyebilir. Bazı arkadaşlıklar bekleyemez.' },
  e2: { end: 'klasik', ad: 'Kelimesi Kelimesine', set: 'oda', mood: 'normal', on: ['anne'], odul: { ad: 'Kırk Beşlik Karne' },
    ipucu: 'Elinde son bir dilek varken dilememeyi seçersen.',
    t: 'Cezvedeki kahveyi yeşil kapının önündeki toprağa döküyorsun. Buhar bir an yükseliyor, limon ağacının yapraklarına değiyor, sonra kayboluyor. Yedi masada kimse kıpırdamıyor. Sonra Nurhan Hoca defterine bir şey yazıp yüksek sesle okuyor: “Bakır bu gece dilemedi. Borç dileyerek değil, dilemeyerek kapanır.” Lâl Hanım fincanını tabağına vuruyor. Tık. Ocak kapanıyor. Ertesi sabah cezveyi anneannene geri veriyorsun. Anneannen onu camlı dolabın en üst rafına, üstü çizili programın yanına koyuyor; sonra programı alıp çiziği silgiyle siliyor. Pazartesi Nurhan Hoca büyüsüz sınavın sonuçlarını dağıtıyor. Kırk beş. Kırk beşin hepsi senin. Anneannen kâğıda bakıp göz kırpıyor: “Büyünün en zoru, kullanmamaktır.” Kuzum diyemiyor; adınla sesleniyor, her gün biraz daha kolay. Yokuşun sonundaki yeşil kapı hâlâ kapalı ama her sabah önünden geçerken Nermin Hanım’a el sallıyorsun; çizginin üstünde, yanında artık bir hasır sandalye daha var. Bir gün anneannen sana kapalı bir zarf veriyor: “Bunu ona sen götür.” Zarfın arkasında anneannenin titrek yazısıyla tek bir kelime: Özür. En zoru.' },
  e3: { end: 'sapma', ad: 'Müzikal', set: 'sokak', mood: 'disko', on: ['ece'], odul: { ad: 'Nota Tacı', aks: 'tac' },
    ipucu: 'İlk dileğin bir ses olursa ya da bir kafede bir yürüyüşe evet dersen.',
    t: 'Fincanı bakır kahveyle dolduruyor, yokuşa dönüp bağırıyorsun: “Bu gece bütün mahalle şarkı söylesin, Ocak hiç bitmesin!” Kelimesi kelimesine. Yokuşun bütün pencereleri açılıyor ve mahalle nakarata giriyor. Bakkal, simitçi, karşı apartmanın huysuz teyzesi, hepsi aynı koreografide. Yedi masa dans eden yedi masaya dönüşüyor; Arda pirinç cezveyi tef gibi çalıyor, Nurhan Hoca döküm cezveyle ritim tutuyor, Lâl Hanım ilk defa birinci sesi bırakıp ikinci sesi tutuyor. Nermin Hanım çizginin içinde, bastonunu havaya kaldırarak dans ediyor; çizgiyi geçmiyor ama artık umursamıyor. Ocak bitmiyor. Pazar bitmiyor. Defne her sabah mahalleye günün programını şarkıyla anons ediyor. Kimse düz konuşamıyor, sen de. Hayır diyebiliyorsun ama yalnızca bir nakaratın içinde, ve bu yetiyor. Nurhan Hoca’nın sınavını şarkı söyleyerek çözüyorsun; doksan alıyorsun. Ece İzmir’e taşınmıyor; taşınamadığından değil, bir müzikalin ortasında kimse sahneden inmediği için. Bir gece Kaan seni bir şarkının ortasında öpmeye kalkıyor; tam o anda bütün mahalle yüksek yere giriyor ve ikiniz de gülmekten devam edemiyorsunuz.' },
  e4: { end: 'klasik', ad: 'İnce Ayar', set: 'sokak', mood: 'sihir', on: ['anne', 'nermin'], odul: { ad: 'Sönmüş Nota' },
    ipucu: 'İki eski arkadaşı aynı odaya sokar ve gerçeği doğru kişiye söyletirsen.',
    t: 'Fincanları anneannenle Nermin Hanım’a uzatıyorsun. İkisi de mineli. İkiz. Cezvedeki kahveyi iki fincana tam yarı yarıya bölüyorsun. Anneannen gözlüğünü hırkasının ucuyla siliyor. İkisi aynı anda elli yıl önceki cümleyi söylüyor, bu sefer geri almak için: “Nermin hiç gitmesin.” Fincanlar dönüyor. Telve tabaklara akıyor. Nermin Hanım hasır sandalyeden kalkıyor ve beyaz çizginin üstünden geçiyor. Bir adım. İki. Kimse düşmüyor. Anneannen ağzını açıyor ve elli yıldır bulamadığı kelime geliyor: “Özür dilerim.” Sonra bir kelime daha, sana dönerek: “Kuzum.” Nermin Hanım cevap vermiyor; koluna giriyor. Cezvede bir dolum daha var. Nermin Hanım kendi fincanını dolduruyor, kendi cümlesini geri alıyor: “Saniye beni hiç unutmasın.” Fincan dönüyor ve ağzından elli yıllık bir kelime çıkıyor: “Elveda.” Gülüyor. “Değil” diyor. “Hoş geldin, Saniye.” İki kadın gümüş masaya dönüyor. Saniye elli yılda ilk defa Lâl Hanım’a bakıyor ve fincansız, büyüsüz, yalnızca bir ad söylüyor: “Leman. Gel otur.” Sabaha kadar üç kadın yeşil kapının önünde, üç hasır sandalyede, elli yıl önceki şarkıyı söylüyor. Yüksek yerde üçünün de sesi çatlıyor. Kimse büyü yapmıyor. Kimse buna gerek duymuyor.' },
  e5: { end: 'klasik', ad: 'Telvede İki Harf', set: 'bahce', mood: 'normal', on: ['kaan'], odul: { ad: 'Mineli Fincan' },
    ipucu: 'Seni satan birini affeder ve onu yanında tutarsan.',
    t: 'Kaan bir fincanı alıyor, sen ötekini. Parmakların kulpta, onunkiler seninkinin yanında. “Nermin gitsin” diyorsunuz aynı anda. “Nereye isterse.” Fincanları ters çeviriyorsunuz. Nermin Hanım çizginin üstünden geçiyor; önce yokuşun başına, anneannenin penceresinin altına kadar yürüyor, sonra Kaan’ın sana verdiği çakıl taşını avucundan alıp pencereye atıyor, on altı yaşındaki gibi. Pencere açılıyor. Ertesi hafta Kaan babaannesini İzmir’e, denizi görmeye götürüyor. Döndüğünde bir kavanoz deniz kumu getiriyor, bir de cebinde küçük, boş bir cam şişe. Etiketi gümüş mürekkeple: “Kelimeye kelime değil. Hediye. L.” Kaan seni okul bahçesindeki çınarın altındaki banka çağırıyor. Ağzını açıyor ve bir hafta sonra ilk defa adını söylüyor. Bir kere. Sonra bir daha. “Benimle bir kahve içer misin? Büyüsüz. Senin ortan, benim sadem.” Hayır diyebilirsin artık. Demiyorsun. Defne o akşam kendi fincanını kesendeki boş yuvaya bırakıyor: “Kese boş kalmasın.” Telveye bakıyorsun: iki harf, yan yana, aralarında çiziksiz küçük bir kalp. Cezvenin sapındaki çizik kalbin yanına, bir akşam, anneannenin izniyle, çakıyla iki harf daha kazıyorsunuz. Bu sefer kimse kalbi çizmiyor.' },
  e6: { end: 'karanlik', ad: 'Hiç Gitmesin', set: 'sokak', mood: 'gece', on: ['nermin'], odul: { ad: 'Kırık Kulp' },
    ipucu: 'Birine “gitme” der ve o kelimeyi hiç geri almazsan.',
    t: 'Bakır kahveyi fincana boşaltıyorsun. Nermin Hanım’ın yüzü bembeyaz oluyor; ne yapacağını senden önce anlıyor. “Yapma” diyor çizginin içinden. Anneannen kolunu tutmaya uzanıyor. Fincana eğiliyorsun: “Ece hiç gitmesin.” Kelimesi kelimesine. Ece’nin yeter’i bir rüzgâr gibi geçip gidiyor; pirinç bekletiyordu, bakır kilitliyor. Pazar sabahı kamyonetin lastiği patlıyor. Pazartesi bilet kayboluyor. Salı Ece’nin babası otoyolun girişinde yine yolda kalıyor. Annesi bir ay sonra Mert’i alıp kesin dönüyor İzmir’e; Ece babasıyla kalıyor. Kalıyor ve sana her gün gülümsüyor ve her gün biraz daha az konuşuyor. Bir sabah onu okul yolunda, eczanenin önünde bekliyorsun. Gelmiyor. Evine gidiyorsun. Balkonda, kolilerin hâlâ açılmamış olduğu yerde, Mert’in kapısız kalesinin içinde oturmuş, yokuşun dibine bakıyor. Telve kuruduğunda senden bir kelime daha almış: git. Ece’ye bir gün git diyebilmek isteyeceksin. Diyemeyeceksin. Mineli fincanın kulpu o gece kendiliğinden kırılıyor. Anneannen kırık kulbu avucuna koyuyor ve hiçbir şey demiyor. Yokuşun sonunda Nermin Hanım hâlâ çizginin üstünde bekliyor. Şimdi yokuşun dibinde de biri bekliyor.' },
  e7: { end: 'buruk', ad: 'Kelimeye Kelime', set: 'gazino', mood: 'gece', on: ['lal', 'anne'], odul: { ad: 'Adsız Şişe' },
    ipucu: 'Kimsenin adıyla seslenmediği birine adıyla seslenir ve sözünü tutarsan.',
    t: 'Bakır kahveyi fincana dolduruyorsun. Fincanın üstüne eğiliyor ve elli yıldır kimsenin söylemediği bir adı söylüyorsun: “Leman adını geri alsın.” Kelimesi kelimesine. Gümüş masadaki kadın bir an kıpırdamıyor. Sonra ağzını açıyor ve elli yıl sonra kendi adını söylüyor: “Leman.” Bir kere. Bir daha. Ağlayarak gülüyor. Sonra sana dönüyor ve kelimeye kelime olan son takası yapıyorsun. “Bütün şişeler sahiplerine” diyorsun. “Karşılığında benim adım.” Leman bir süre sana bakıyor, sonra başını eğiyor. Gece yarısı gazinonun mahzeninde binlerce şişenin mantarı aynı anda atıyor. Bütün şehirde, karanlık odalarda, insanlar uykularında yıllar önce kaybettikleri bir kelimeyi söylüyor. Anne. Dön. Lütfen. Kal. Anneannen “Özür dilerim” diyor Nermin’e, sonra sana dönüp “Kuzum” diyor. Nermin Hanım ilk defa “Elveda” diyor ve çizginin üstünden geçip yokuşu çıkıyor. Defne “Ben” diyor ve kendine şaşırıyor. Kaan senin adını söylemeye çalışıyor; gelmiyor. Artık kimse söyleyemiyor. Gümüşün rafında tek bir şişe kalıyor: senin adın, Leman’ın kendi eliyle yazılmış. Bundan sonra herkes sana başka bir adla sesleniyor. Anneannen kuzum diyor. Kaan Orta diyor. Ece kardeşim diyor. Leman her ay gazinoda bir şarkı söylüyor; ilk sırada bir sandalye hep boş, üstünde bir kart: Adı olmayan için.' }
};

export const bolum10 = {
  start: 'm0',
  onceki: [
    ['Nermin Hanım’ın dileği açıldı: “Saniye beni hiç unutmasın.” Bedeli elveda.'],
    ['Ece yeter derken elini sen tutacaksın.', 'k9_ece_ben'],
    ['Ece yeter derken elini Arda tutacak.', 'k9_ece_arda'],
    ['Leman’a söz verdin: Ocak’ta adını geri vereceksin.', 'k9_lale_soz'],
    ['Leman’ın isteğini geri çevirdin.', 'k9_lale_ret'],
    ['Ocak yokuşa geldi.']],
  gorevler: [
    { id: 't10_ocak', ad: 'Telve kurumadan', alt: 'Bakırın iki borcu var: Saniye’nin dileği ve Defne’ninki. Bu gece kapanacak.',
      adimlar: [{ id: 'defne', ad: 'Defne için karar ver' }, { id: 'kalp', ad: 'Kalbi kimin çizdiğini göster' }, { id: 'ece', ad: 'Ece’nin yeter’inde yanında ol' },
        { id: 'son', ad: 'Son cezveyi pişir' }],
      gerek: 3,
      odul: { not: 'Bu gece kimin yanında durduysan, son fincan onun.' } }],
  nodes: {
    m0: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Yokuşta yedi masa. Yedi fener. Her masada bir cezve.'],
      [N, 'Bir el bakır cezveyi ocağa koyuyor. Kahve kabarmaya başlıyor.'],
      [N, 'Kahve soğuyana kadar cezvenindir. Kronometre on iki dakika gösteriyor.']],
      next: 'm1' },

    m1: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 10 · Telve Kurumadan', on: ['hoca', 'lal', 'nermin', 'anne'], lines: [
      [N, 'Yeşil kapının önünde yedi masa yarım daire. Bakır masada sen ve anneannen. Gümüşte Lâl Hanım, pirinçte Arda ve annesi, dökümde Nurhan Hoca.'],
      [N, 'Cam masada yaşlı bir adam, toprak masada kırık bir cezveyi mendilde tutan bir kadın. Yedinci masada Defne ve mineli fincanı.'],
      [N, 'Nermin Hanım çizginin içinde, hasır sandalyesinde. Ellerinde yarım mavi örgü.'],
      ['hoca', 'Ocak açıldı. Bakırın iki açık borcu var. Saniye’nin dileği, 1974. Defne’nin dileği, geçen cumartesi.'],
      ['hoca', 'Döküm bu gece bakırın yanında. Söz verdim.', 'k5_hoca_guven'],
      ['hoca', 'Döküm bu gece tarafsız. Defter ne diyorsa o.', 'k5_hoca_kac'],
      ['lal', 'Gece yarısına kadar kapanmazsa bakır gümüşün emanetine geçer. Kural.'],
      [N, 'Anneannen yanında, yeleğinin düğmelerini tek tek yokluyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'İkisi de bu gece.', y: 0, cevap: 'İkisi de.' }, { t: '(cezveye dokun)', y: 1 }] }],
      next: 'm2' },

    m2: { set: 'sokak', mood: 'gece', on: ['defne', 'hoca', 'nermin'], soru: 'Defne için ne istiyorsun?', adim: 't10_ocak.defne', lines: [
      [N, 'Defne yedinci masadan kalkıyor. Kronometreyi masaya koyuyor: iki dakika kırk bir saniye.'],
      ['defne', 'Bu kişi bir dilek tuttu. Herkes yalnızca bu kişiyi dinlesin. Babaannem bir kere bana baksın diye.'],
      ['defne', 'Bu kişi bir salonu susturdu. Bir arkadaşın şarkısını aldı. Kendi kelimesini kaybetti.'],
      [N, 'Kulisteki ortaklık teklifin aklında. Defne sana bakıyor; bir ortağa bakar gibi.', 'k3_defne_ortak'],
      [N, 'Kuliste kesenin ipi parmağını kesmişti. Defne o parmağı şimdi kronometrenin üstüne bastırıyor.', 'k3_defne_zorla'],
      [N, 'Nermin Hanım örgüyü kucağına bırakıyor. Torununa bakıyor. Pencereye değil.'],
      ['hoca', 'Ocak bakırın sözünü dinler. Bu dileğin borcu nasıl kapansın?']],
      ipucu: 'Defne bir hata yaptı ve bedelini ödüyor. Ocak sana soruyor: ceza mı, af mı?',
      choices: [
        { t: '“Affedilsin. Bedelini zaten ödedi.”', to: 'm2b', set: 'k10_defne_affet', guven: { defne: +2 },
          buyuk: 'Ocak’ta Defne’nin affedilmesini istedin.' },
        { t: '“Bir yıl Ocak’ın kâtibi olsun. Herkesin kelimesini o yazsın.”', to: 'm2b', set: 'k10_defne_ceza', guven: { defne: -1, anne: +1 },
          buyuk: 'Ocak’ta Defne’ye bir yıl kâtiplik cezası verdirdin.' }] },

    m2b: { set: 'sokak', mood: 'gece', on: ['defne', 'nermin'], lines: [
      [N, 'Defne kronometreyi durduruyor. Nermin Hanım çizginin içinden elini uzatıyor; Defne o ele yürüyor.', 'k10_defne_affet'],
      ['nermin', 'Torunum. Sana bakıyorum. Elli yıldır yanlış pencereye bakıyormuşum.', 'k10_defne_affet'],
      [N, 'Defne Nurhan Hoca’nın defterini alıyor. Bir yıl boyunca bütün kayıtları o tutacak. Kalemini açıyor.', 'k10_defne_ceza'],
      ['defne', 'Peki. Bu kişi yazar. Herkesin kelimesini. Kendi kelimesini de bir gün.', 'k10_defne_ceza'],
      ['hoca', 'Bir borç daha var. 1974. Ama önce bir soru. Kalbin ortasını kim çizdi? Defterin sayfasını kim yırttı?'],
      [N, 'Yedi masa sana dönüyor. Bakır masanın sahibi sensin; soruyu sen cevaplayacaksın.']],
      next: 'm3kanit' },

    // Mini oyun (kanıt): kalbi kim çizdi?
    m3kanit: { set: 'sokak', mood: 'gece', on: ['hoca', 'lal', 'anne', 'nermin'], lines: [
      ['hoca', 'Göster. Ocak delil ister.']],
      ipucu: 'Bedel satırının el yazısı, sayfanın kenarındaki mürekkep, kuliste ağlayan kız. Hepsi aynı ele çıkıyor.',
      oyun: { tur: 'kanit', kim: 'hoca', soru: 'Kalbin ortasını kim çizdi?', esyalar: [
        { id: 'leman', ad: 'Leman Sarraf', t: 'Fotoğrafları çeken kız. Gümüşün bekçisi.', sonuc: 'dogru', tepki: 'Lâl Hanım ayağa kalkıyor. Gümüş cezve elinden masaya düşüyor. Tık.' },
        { id: 'sayfa', delil: 'leman_kaydi', sonuc: 'dogru', tepki: 'Yırtık sayfayı defterin yırtık kenarına koyuyorsun. Tam oturuyor. Nurhan Hoca sayfayı yüksek sesle okuyor.' },
        { id: 'negatif', delil: 'negatif', sonuc: 'dogru', tepki: 'Kulisteki kız, avucunda zincirli gümüş cezve. Ocak susuyor.' },
        { id: 'saniye', ad: 'Saniye', t: 'Anneannen. Programdaki çiziği o attı.', sonuc: 'yanlis', tepki: 'Anneannen başını eğiyor. “Programı ben çizdim” diyor. “Kalbi değil.”' },
        { id: 'nermin', ad: 'Nermin', t: 'Fincanı fırlatan kız.', sonuc: 'yanlis', tepki: 'Nermin Hanım gülüyor. “Ben o sabah bavulumun kilidiyle uğraşıyordum” diyor.' }] },
      choices: [
        { t: 'Leman’ı gösterdin.', to: 'm3b', sonuc: 'dogru', adim: 't10_ocak.kalp', set: 'k10_suc_leman', guven: { anne: +1 } },
        { t: 'Yanlış kişiyi gösterdin.', to: 'm3y', set: 'k10_suc_yanlis', guven: { anne: -1 } }] },

    m3b: { set: 'sokak', mood: 'gece', on: ['lal', 'anne', 'nermin'], lines: [
      ['lal', 'Ben çizdim. Kulisteki çay ocağında gümüşe kahve koydum. İkisi barışmasın, dedim. Hiç.'],
      ['lal', 'Fotoğrafları ben çekerdim. Bir kere de ben olayım dedim. Gülmüştünüz.'],
      [N, 'Anneannen Lâl Hanım’a bakıyor. Elli yıl sonra ilk defa. Nermin Hanım da.'],
      ['anne', 'Gülmüştük. Gülmemeliydik.'],
      [N, 'Ocak susuyor. Pencerelerdeki kaşık sesleri bile susuyor.'],
      [N, 'Fanustan aldığın sayfa defterin yırtık kenarına tam oturuyor. Nurhan Hoca okuyor: “Gümüş · Leman · 1974 · Saniye ile Nermin hiç barışmasın. Bedel: Leman.”', 'yirtik_kayit']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gülmüştük...', y: 0 }, { t: '(Leman’a bak)', y: 1 }] }],
      next: 'm4' },

    m3y: { set: 'sokak', mood: 'gece', on: ['lal', 'anne', 'nermin'], lines: [
      [N, 'Ocak mırıldanıyor. Lâl Hanım gülümsüyor; bir şey demiyor. Eksik söyleyen biri, eksik bir soruya cevap vermez.'],
      ['anne', 'Programı ben çizdim. Kalbi değil. Ama kimse inanmaz, biliyorum.'],
      ['nermin', 'Ben inanırım, Saniye.'],
      [N, 'Nurhan Hoca defteri kapatıyor. 1974 sayfası yine yarım. Yırtık kenar rüzgârda kıpırdıyor.']],
      next: 'm4' },

    m4: { set: 'sokak', mood: 'gece', on: ['ece', 'arda'], adim: 't10_ocak.ece', lines: [
      [N, 'Ece kaldırımdan kalkıp pirinç masasına yürüyor. Babası kaldırımda; telefonun hoparlöründe Mert nefes nefese bekliyor.'],
      ['ece', 'Yedinci kelime. Sana. Bir haftadır söyleyemiyorum.'],
      ['ece', 'Kardeşim. Sen benim kardeşimsin.'],
      ['ece', 'Yeter.'],
      [N, 'Ece’nin elini sen tutuyorsun. Avucu buz gibi, sonra ısınıyor.', 'k9_ece_ben'],
      [N, 'Ece’nin elini Arda tutuyor. Sen bir adım ötedesin; Ece yeter derken sana bakıyor.', 'k9_ece_arda'],
      [N, 'Pirinç cezvenin sapındaki kırmızı kurdele kendi kendine çözülüyor. Arda’nın annesi fincanı çeviriyor. Telvede hiçbir şey yok. Pirinç eli boş kaldı.'],
      [N, 'Ece’nin babasının telefonu çalıyor. İzmir. İş tamam. Yarın sabah yola çıkıyorlar.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kardeşim.', y: 1, cevap: 'Biliyordum.' }, { t: '(sarıl)', y: 1 }] }],
      next: 'm4r' },

    m4r: { route: [['k9_ece_ben', 'm4g'], ['', 'm4h']] },

    // Kapı: e1 (Söylenmeyenler)
    m4g: { set: 'sokak', mood: 'gece', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Ece’nin eli hâlâ elinde. Yarın sabah kamyonet gelecek ve bu sefer kimse onu durdurmayacak.'],
      [N, 'Doğum günü gecesi ona cezveyi anlatmıştın. Bir hafta boyunca bu sırrı birlikte taşıdınız.', 'k1_ece_anlat'],
      [N, 'Doğum günü gecesi cezveyi ondan saklamıştın. Bu gece her şeyi biliyor.', 'k1_ece_sakla'],
      ['ece', 'Bir şey söyle. Ne olursa.']],
      ipucu: 'Ece’ye ne dersen, bu gecenin sonu onunla biter.',
      choices: [
        { t: '“Git. Ama bil.”', to: 'm4h', if: 'ece>=4', set: 'kapi_ece', guven: { ece: +1, kp_ece: +1 } },
        { t: 'Elini bırak. “Babana git.”', to: 'm4h', guven: { ece: -1 } }] },

    m4h: { route: [['k3_ece_gitme', 'm4k'], ['', 'm5r']] },

    // Kapı: e6 (Hiç Gitmesin)
    m4k: { set: 'sokak', mood: 'gece', on: ['ece', 'nermin'], soru: 'Bakır kahveye ne yapacaksın?', lines: [
      [N, 'Ece babasının yanına yürürken bakır cezvedeki kahve kabarıyor. Cezve senin. Kahve hâlâ sıcak.'],
      [N, 'Gösteri günü yokuşta ona “Gitme” demiştin. O kelime ağzında, hâlâ sıcak.'],
      [N, 'Bir fincan, bir dilek. Ece yarın gidecek. Bir cümle yetiyor.'],
      ['nermin', 'Sakın. Ben bu cümleyle elli yıl bu bahçede kaldım.']],
      ipucu: 'Bir cümle birini sonsuza kadar tutabilir. Ama tutulan insan ne olur?',
      choices: [
        { t: 'Cezveyi ocaktan alma. Kahve soğumasın.', to: 'm5r', set: 'kapi_gitmesin', guven: { kp_gitmesin: +1, ece: -1 } },
        { t: 'Cezveyi ocaktan çek. “Hayır.”', to: 'm5r', guven: { anne: +1 } }] },

    m5r: { route: [['k6_kaan_affet', 'm5g'], ['', 'm5n']] },

    // Kapı: e5 (Telvede İki Harf)
    m5g: { set: 'bahce', mood: 'gece', on: ['kaan'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Kaan bakır masanın yanına geliyor. Bileğinde boş ip, cebinde Ece’nin bağcığının bir yarısı. Öbür yarısı sende.'],
      [N, 'Arka merdivende onu affetmiştin. O günden beri sana Orta diyor.'],
      [N, 'İskelede onu öpmüştün.', 'k7_kaan_opucuk'],
      [N, 'İskelede ona cevabını bu geceye bırakmıştın.', 'k7_kaan_bekle'],
      [N, 'İskelede ona hayır demiştin.', 'k7_kaan_hayir'],
      ['kaan', 'Bağcığın iki yarısını birleştirelim mi? Bir şey bağlayalım.']],
      ipucu: 'Bir bağcık, iki yarı. Bir şey bağlamak, bir şeye söz vermek.',
      choices: [
        { t: 'İki yarıyı birleştir, bileğine bağla.', to: 'm6r', if: 'kaan>=4', set: 'kapi_kaan', guven: { kaan: +1, kp_kaan: +1 } },
        { t: '“Sonra Kaan. Önce bu gece.”', to: 'm6r', guven: { kaan: -1 } }] },

    m5n: { set: 'bahce', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan Nermin Hanım’ın sandalyesinin arkasında duruyor. Seninle göz göze gelince başını eğiyor.'],
      [N, 'Arka merdivende ona kızmıştın. Kızgınlığın hâlâ yerinde. O da bunu biliyor.'],
      [N, 'Bağcığın bir yarısı sende. Öbür yarısı Kaan’da değil. Kimseye bağlanmamış.'],
      ['kaan', 'İyi şanslar, Orta. Bu gece de sana öyle diyeceğim.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Sağ ol.', y: 1, cevap: 'Rica ederim.' }, { t: '(başını salla)', y: 0 }] }],
      next: 'm6r' },

    m6r: { route: [['k5_arda_evet', 'm6g'], ['k1_dilek_ses', 'm6g'], ['', 'm7r']] },

    // Kapı: e3 (Müzikal)
    m6g: { set: 'sokak', mood: 'gece', on: ['arda', 'ece'], soru: 'Arda’nın şarkısına katılacak mısın?', lines: [
      [N, 'Arda pirinç cezveyi masadan alıp parmaklarıyla vuruyor. Bir ritim. Teneke ateşinin ritmi.'],
      [N, 'Ece’nin sesinde senin ilk dileğinden kalan altın bir ışıltı var. Bir notası havada asılı kalıyor.', 'k1_dilek_ses'],
      [N, 'Perşembe yürüyüşü hiç olmadı. Ama Arda bu gece yanında yürüyor gibi.', 'k5_arda_evet'],
      ['arda', 'Bu gece kimse ağlamasın. Bir şarkı söyleyelim mi? Bütün yokuş?']],
      ipucu: 'Bir şarkı bir geceyi uzatabilir. Belki sonsuza kadar.',
      choices: [
        { t: '“Bütün yokuş! Pencereler açılsın!”', to: 'm7r', if: 'arda>=4', set: 'kapi_muzik', guven: { arda: +1, kp_muzik: +1 } },
        { t: '“Bu gece değil, Arda.”', to: 'm7r', guven: { anne: +1 } }] },

    m7r: { route: [['k9_lale_soz', 'm7g'], ['', 'm7n']] },

    // Kapı: e7 (Kelimeye Kelime)
    m7g: { set: 'sokak', mood: 'gece', on: ['lal'], soru: 'Leman’a verdiğin sözü tutacak mısın?', lines: [
      [N, 'Lâl Hanım gümüş masada. Önünde iki boş fincan. Mahzende ona söz vermiştin.'],
      [N, 'Kuliste ağlayan kıza acımıştın.', 'k7_lale_acima'],
      [N, 'Kuliste ağlayan kıza öfkelenmiştin. Yine de söz verdin.', 'k7_lale_ofke'],
      [N, 'Gazinoda ona adıyla seslenmiştin. Elli yılda ilk kez.', 'k8_lal_leman'],
      ['lal', 'Bakırın bir dileği kaldı. Ben sözünü tutmanı istemiyorum. Yalnızca bekliyorum.']],
      ipucu: 'Bir ad için bir dilek. Belki bir ad için bir ad.',
      choices: [
        { t: '“Bekle. Söz verdim. Sana adını geri vereceğim.”', to: 'm8r', if: 'k8_lal_leman', set: 'kapi_leman', guven: { kp_leman: +1, defne: +1 } },
        { t: '“Sözümü geri alıyorum.”', to: 'm8r', guven: { anne: +1 } }] },

    m7n: { set: 'sokak', mood: 'gece', on: ['lal'], lines: [
      [N, 'Lâl Hanım gümüş masada. Fincanlarından birini tabağa kapatıyor. Tık.'],
      [N, 'Mahzende ona hayır demiştin. Bu gece de kimseden bir şey istemiyor.'],
      [N, 'Gümüş cezveyi göğsüne bastırıyor. Nakaratın ilk dizesini kimse duymadan mırıldanıyor.'],
      ['lal', 'Ben yalnızca dinlemeye geldim. Elli yıldır yaptığım gibi.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Dinle o zaman.', y: 0 }, { t: '(başını eğ)', y: 1 }] }],
      next: 'm8r' },

    m8r: { route: [['k10_suc_leman', 'm8a'], ['', 'm9']] },
    m8a: { route: [['k8_anne_iceri', 'm8g'], ['', 'm9']] },

    // Kapı: e4 (İnce Ayar)
    m8g: { set: 'bahce', mood: 'gece', on: ['anne', 'nermin'], soru: 'İki fincanı kime vereceksin?', lines: [
      [N, 'Anneannen çizginin önünde. Nermin Hanım sandalyesinden kalkmış. Aralarında bir karış. Hastanedeki iki sandalye gibi.'],
      [N, 'Hastanede anneanneni o odaya sen sokmuştun.'],
      [N, 'Yokuşu onunla koluna girerek inmiştin.', 'k6_anne_indir'],
      [N, 'Yokuşun yarısını kendi başına inmesine izin vermiştin.', 'k6_anne_birak'],
      ['anne', 'İkiz fincanlar. Aynı cezvenin kahvesi. Aynı kelimeler. Biliyordum. Hep biliyordum.'],
      ['nermin', 'Saniye. Bu sefer ikimiz.']],
      ipucu: 'Elli yıllık bir dileği onu tutanların eli çözer.',
      choices: [
        { t: 'Fincanları ikisine ver.', to: 'm9', if: 'anne>=4', set: 'kapi_ayar', guven: { anne: +1, kp_ayar: +1 } },
        { t: 'Fincanları kendinde tut.', to: 'm9', guven: { anne: -1 } }] },

    m9: { set: 'oda', mood: 'sihir', on: ['anne'], soru: 'Son fincanı ne yapacaksın?', adim: 't10_ocak.son', lines: [
      [N, 'Gece yarısına on iki dakika. Nermin Hanım’ın mutfağında bakır cezve ocakta. Kahve kabarıyor, tam taşacakken duruyor.'],
      ['anne', 'Telve kurumadan karar vermen lazım. Bu sefer cezve senin, karar senin.'],
      [N, 'Ece kaldırımda, elini tutmanı bekliyor.', 'kapi_ece'],
      [N, 'Cezvedeki kahvenin üstünde bir kelime titriyor: gitme.', 'kapi_gitmesin'],
      [N, 'Kaan bileğindeki bağcığa bakıyor. İki fincan masada.', 'kapi_kaan'],
      [N, 'Pencereden Arda’nın ritmi geliyor. Yokuşun bütün pencereleri açık.', 'kapi_muzik'],
      [N, 'Lâl Hanım gümüş masada bekliyor. İki boş fincan.', 'kapi_leman'],
      [N, 'Anneannen ve Nermin Hanım kapının önünde, iki fincan bekliyor.', 'kapi_ayar'],
      [N, 'Kronometre işliyor. Telve kurumadan.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Biliyorum.', y: 1, cevap: 'Biliyorsun.' }, { t: '(cezveye bak)', y: 0 }] }],

      ipucu: 'Bu gece yalnızca açtığın kapılar arasından seçebilirsin.',
      choices: [
        { t: 'Cezveyi anneannenin kucağına bırak. Ece’nin yanına git.', to: 'ep_e1', if: 'kapi_ece', set: 'k10_son_ece', buyuk: 'Son gece cezveyi bırakıp Ece’nin yanına gittin.' },
        { t: 'Fincanları anneannenle Nermin Hanım’a ver.', to: 'ep_e4', if: 'kapi_ayar', set: 'k10_son_ayar', buyuk: 'Elli yıllık dileği iki eski arkadaşın eline verdin.' },
        { t: 'Bir fincanı Kaan’a ver, ötekini sen tut.', to: 'ep_e5', if: 'kapi_kaan', set: 'k10_son_kaan', buyuk: 'Son fincanı Kaan’la birlikte çevirdin.' },
        { t: 'Yokuşa bağır: “Bütün mahalle şarkı söylesin!”', to: 'ep_e3', if: 'kapi_muzik', set: 'k10_son_muzik', buyuk: 'Son dileğinle bütün mahalleyi bir şarkıya soktun.' },
        { t: 'Fincana eğil: “Leman adını geri alsın.”', to: 'ep_e7', if: 'kapi_leman', set: 'k10_son_leman', buyuk: 'Son dileğini Leman’ın adı için tuttun.' },
        { t: 'Fincana eğil: “Ece hiç gitmesin.”', to: 'ep_e6', if: 'kapi_gitmesin', set: 'k10_son_gitmesin', buyuk: 'Son dileğinle Ece’yi buraya bağladın.' },
        { t: 'Kahveyi toprağa dök. Dileme.', to: 'ep_e2', set: 'k10_son_dileme', buyuk: 'Son gece bakır cezveyle hiçbir şey dilemedin.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_e1: { set: 'sokak', mood: 'safak', on: ['ece'], lines: [
      [N, 'Kaldırımda Ece. Yüzü ıslak.'],
      [N, 'Doğum günü gecesi ona cezveyi anlatmıştın. Şahidin oydu.', 'k1_ece_anlat'],
      [N, 'Doğum günü gecesi cezveyi ondan saklamıştın. Bu gece hepsini anlatacaksın.', 'k1_ece_sakla'],
      [N, 'Onun için ikinci dileği tutmuş, adını kaybetmiştin.', 'k2_ece_dile'],
      [N, 'Onun için dilek tutmamıştın. Şarkıyı kendi sesiyle söyledi.', 'k2_ece_dileme'],
      [N, 'Gösteri günü yokuşta ona “Git” demiştin.', 'k3_ece_git'],
      [N, 'Gösteri günü yokuşta ona “Gitme” demiştin. Bu gece o kelimeyi geri alıyorsun.', 'k3_ece_gitme'],
      [N, 'Yeter derken elini sen tuttun.', 'k9_ece_ben']],
      next: 'e1' },

    ep_e2: { set: 'bahce', mood: 'gece', on: ['anne'], lines: [
      [N, 'Kahve toprağa akıyor. Buhar limon ağacına değiyor.'],
      [N, 'İlk dileğinde kelimelerini tartmıştın. Bu gece hiç kelime kullanmıyorsun.', 'k1_dilek_dikkatli'],
      [N, 'İlk dileğinle sınavın bütün cevaplarını istemiştin. Bu sınavın cevabı dilememek.', 'k1_dilek_sinav'],
      [N, 'İlk dileğinle Ece’nin sesini istemiştin. Bu gece kimsenin sesini değiştirmiyorsun.', 'k1_dilek_ses'],
      [N, 'Lâl Hanım’ın ilk teklifini geri çevirmiştin.', 'k4_lal_ret'],
      [N, 'Lâl Hanım’a “Düşüneceğim” demiştin. Düşündün.', 'k4_lal_dusun'],
      [N, 'Ocak’ta Defne’yi affettirmiştin.', 'k10_defne_affet'],
      [N, 'Ocak’ta Defne’ye kâtiplik cezası verdirmiştin.', 'k10_defne_ceza']],
      next: 'e2' },

    ep_e3: { set: 'sokak', mood: 'disko', on: ['ece', 'arda'], lines: [
      [N, 'Yokuşun bütün pencereleri açılıyor.'],
      [N, 'İlk dileğin Ece’nin sesiydi. O ses bu gece bütün mahallenin.', 'k1_dilek_ses'],
      [N, 'Arda’nın perşembe yürüyüşüne evet demiştin. Yürüyüş bu gece bir dansa dönüyor.', 'k5_arda_evet'],
      [N, 'Arda’yı Ece’ye yönlendirmiştin. İkisi şimdi aynı nakaratta.', 'k5_arda_ece'],
      [N, 'Ece yeter derken elini sen tutmuştun.', 'k9_ece_ben'],
      [N, 'Ece yeter derken elini Arda tutmuştu.', 'k9_ece_arda'],
      [N, 'Ocak’ta Defne’yi affettirmiştin. Bu gece sunucu yine o.', 'k10_defne_affet'],
      [N, 'Defne’nin kâtipliği bir şarkıyla başlıyor.', 'k10_defne_ceza']],
      next: 'e3' },

    ep_e4: { set: 'sokak', mood: 'sihir', on: ['anne', 'nermin'], lines: [
      [N, 'İki fincan, iki eski arkadaş.'],
      [N, 'Anneannen 1974’ü anlattığında ona sarılmıştın.', 'k2_anne_saril'],
      [N, 'Anneannen 1974’ü anlattığında ona kızmıştın. Bu gece yanındasın.', 'k2_anne_kiz'],
      [N, 'Yokuşu onunla koluna girerek inmiştin.', 'k6_anne_indir'],
      [N, 'Yokuşun yarısını kendi başına inmesine izin vermiştin.', 'k6_anne_birak'],
      [N, 'Hastanede onu Nermin’in odasına sen sokmuştun.', 'k8_anne_iceri'],
      [N, 'Ocak’ta kalbi çizenin Leman olduğunu sen göstermiştin.', 'k10_suc_leman']],
      next: 'e4' },

    ep_e5: { set: 'bahce', mood: 'normal', on: ['kaan'], lines: [
      [N, 'Kaan’ın parmakları kulpta, seninkinin yanında.'],
      [N, 'Kart yalanını yüzüne söylemiştin.', 'k4_kaan_yuzles'],
      [N, 'Kart yalanını görmüş ve susmuştun.', 'k4_kaan_izle'],
      [N, 'Arka merdivende onu affetmiştin.', 'k6_kaan_affet'],
      [N, 'İskelede onu öpmüştün.', 'k7_kaan_opucuk'],
      [N, 'İskelede cevabını bu geceye bırakmıştın. Cevap bu.', 'k7_kaan_bekle'],
      [N, 'İskelede ona hayır demiştin. Bu gece başka bir şey diyorsun.', 'k7_kaan_hayir']],
      next: 'e5' },

    ep_e6: { set: 'sokak', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Bakır kahve fincanda. Nermin Hanım çizginin içinden bakıyor.'],
      [N, 'Gösteri günü yokuşta Ece’ye “Gitme” demiştin.', 'k3_ece_gitme'],
      [N, 'Onun için ikinci dileği tutmuş, adını kaybetmiştin.', 'k2_ece_dile'],
      [N, 'Yeter derken elini Arda tutmuştu. Sen bir adım ötedeydin.', 'k9_ece_arda'],
      [N, 'Yeter derken elini sen tutmuştun. Şimdi bırakmıyorsun.', 'k9_ece_ben'],
      [N, 'Lâl Hanım’a “Düşüneceğim” demiştin. Gümüş düşünmeyi sever.', 'k4_lal_dusun'],
      [N, 'Ocak’ta yanlış kişiyi göstermiştin. Bu gece hiçbir şey yerine oturmadı.', 'k10_suc_yanlis']],
      next: 'e6' },

    ep_e7: { set: 'gazino', mood: 'gece', on: ['lal', 'anne'], lines: [
      [N, 'Gümüş masada Leman, önünde iki boş fincan.'],
      [N, 'Kuliste ağlayan kıza acımıştın.', 'k7_lale_acima'],
      [N, 'Kuliste ağlayan kıza öfkelenmiştin. Yine de buradasın.', 'k7_lale_ofke'],
      [N, 'Gazinoda ona adıyla seslenmiştin.', 'k8_lal_leman'],
      [N, 'Mahzende ona söz vermiştin.', 'k9_lale_soz'],
      [N, 'Lâl Hanım’ın ilk teklifine hayır demiştin. Bu gece kendi isteğinle veriyorsun.', 'k4_lal_ret'],
      [N, 'Kaan senin adını vermişti. Şimdi sen de veriyorsun.', 'k6_kaan_affet']],
      next: 'e7' },

    ...sonlar
  }
};
