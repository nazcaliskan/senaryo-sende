import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Dört Dakikada Kapındayım · Bölüm 10: "Son Teslimat" (final). Sonlar sonlar.js'te, bu dosya nodes'a yayar.
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Büyük kararlar:
//   k10_reklam_evet (if unlu) / k10_burak_evet (if burak_kapisi) / k10_ikisi_ret   Kapıda'nın öğlen teklifleri
//   k10_koop / k10_okul / k10_ikisi (if k2_anne_dogru ve anne>=4)               saat üç mü, saat beş mi
// Sonları açan bayraklar (koşullar tek bayrak okuduğu için birden çok koşul tek bayrakta toplanır):
//   son_mahalle  j3'te kooperatife imza atarken: k7_santral_evet ve !k8_kamera_askiya (j3m kolları)
//   son_mert / son_selin  j4'te: 7. bölümde onu seçtin ve kalp >= 4
//   e_ayni_yagmur  j6b'de (k10_burak_evet ve k8_kamera_askiya değilse) cemo>=3
// Mini oyunlar: g10kanit Burak'a sahadan bir şey göster (kanıt) · g10sohbet metrobüste Tuba (sohbet).

export const cast = {};

// j3: saat üç mü, saat beş mi. Dört kol aynı sahneyi paylaşır; yalnızca seçenekler değişir.
const j3Satirlar = [
  [N, 'Saat üç. Lezzet Durağı’nın arka masasında kooperatifin ana sözleşmesi duruyor, yanında Tuba’nın getirdiği turuncu bir Kapıda kalemi. “Hatıra” diyor Tuba.'],
  [N, 'On iki lokanta var, yedi kurucu ortak lazım. Altı imza atılmış: Cemo, Rahim, iki eski Kapıda kuryesi, Ali ve Nazmi Usta. Yedinci satır boş.'],
  [N, 'Kerem kapının yanında, yeşil çantasıyla duruyor. Karakolda onun için tanıklık ettiğini duymuş. Cemo ona bir çay koymuş.', 'k9_kerem_savun'],
  [N, 'Cemo masanın başında. Eylemden sonra seninle konuşmuyor ama yine de çağırmış. Kalemi uzatırken gözlerine bakmıyor.', 'k8_kamera_askiya'],
  ['cemo', 'Yedinci satır senin kardeşim. Ama saat beşte okulun son günü, biliyorum. İmzadan sonra noter, sicil, yemek var. Akşama kadar sürer.'],
  [N, 'Telefonunda üniversitenin mesajı duruyor: “Kayıt yenileme son gün, saat 17.00.” Kampüs buradan bir saat.'],
  [N, 'Annen sabah bir mazeret dilekçesi yazmış, çantasında. “Sen imzanı at” diyor. “Okula ben koşarım.”', 'k2_anne_dogru']];
const j3Ipucu = 'Bir masada imza, şehrin öbür ucunda bir kayıt. Hangisini seçersen öbürünü kimin taşıyacağını da seçiyorsun.';
const j3Secenek = (mahalle, dogru) => [
  { t: 'Kalemi al, yedinci satıra imzanı at.', to: 'j3b', set: mahalle ? ['k10_koop', 'son_mahalle'] : 'k10_koop', guven: { cemo: +2 },
    buyuk: 'Kooperatifin yedinci ortağı oldun. Saat beşi kaçırdın.' },
  { t: '“Abi, okula gidiyorum. Kerem imzalasın.”', to: 'j3b', set: 'k10_okul', guven: { anne: +1 }, if: 'k9_kerem_savun',
    buyuk: 'Okula gittin. Yedinci satırda Kerem’in adı var.' },
  { t: '“Abi, okula gidiyorum. Yedinci satırı Tuba imzalasın.”', to: 'j3b', set: 'k10_okul', guven: { anne: +1 }, if: '!k9_kerem_savun',
    buyuk: 'Okula gittin. Yedinci satırda Tuba’nın adı var.' },
  ...(dogru ? [{ t: 'İmzanı at, dilekçeyi annene ver: “Koş anne.”', to: 'j3b', set: mahalle ? ['k10_ikisi', 'son_mahalle'] : 'k10_ikisi', guven: { anne: +1, cemo: +1 }, if: 'anne>=4',
    buyuk: 'İmzayı sen attın, okula annen koştu. İkiniz birden.' }] : [])];
const j3Dugum = (mahalle, dogru) => ({ set: 'kafe', on: ['cemo', 'nazmi', 'tuba'], lines: j3Satirlar, ipucu: j3Ipucu, choices: j3Secenek(mahalle, dogru) });

// j6: son kapı. Burak'ın işini aldıysan ya da eylemi askıya aldıysan "Aynı Yağmurda" kapalı (j6a).
const j6Satirlar = [
  [N, 'Gece yarısına doğru herkes dağılıyor. Volkan bebeği Esra’ya verip Cemo’ya sarılıyor, Hülya Komiser kaktüsünü koltuğunun altına alıyor.'],
  [N, 'Lokantanın önüne çıkıyorsun. Kurtuluş Caddesi’nden turuncu çantalı bir kurye geçiyor; kırmızı ışıkta duruyor, kaldırıma çıkmıyor.'],
  [N, 'Annen yanına gelip buzdolabından söktüğü notu çıkarıyor: “Kaskını tak, aklını da tak.” Altına yeni bir satır eklemiş: “Ve kalbini.”'],
  [N, 'Cemo’nun kaskındaki yazı aklında: Yavaş git. Bu masadakiler bir telefon uzağında, ama bazı kapılar ancak gerçekten yakın olduğun birine açılır.', 'gorev_k10_son'],
  [N, 'Son bir teslimat kaldı. Kendine. Nereye götüreceksin?']];
const j6Ipucu = 'Hangi kapıların açık olduğunu bu gece değil, bütün sezon boyunca verdiğin kararlar belirledi.';
const j6Secenek = yagmur => [
  ...(yagmur ? [{ t: 'Alçı çıkınca Fıstık’a bin. Sandık, mahalle, Cemo. Aynı yağmurda, herkesle.', to: 'x_ayni_yagmur', set: 'son_yagmur', if: 'cemo>=3' }] : []),
  { t: 'Cihangir. Yedinci kat. Mert seslenmeden kapıda ol.', to: 'x_yedinci', set: 'son_sec_mert', if: 'son_mert' },
  { t: 'Feriköy. Gece nöbeti. Camda “Gerçekten.”', to: 'x_nobet', set: 'son_sec_selin', if: 'son_selin' },
  { t: 'Santral sandalyesi. Programın ilk satırı: “Her siparişe bir kurye çorbası.”', to: 'x_mahalle', set: 'son_sec_koop', if: 'son_mahalle' },
  { t: 'Pazartesi çekim var. Kapıcık kostümü seni bekliyor.', to: 'x_kapicik', set: 'son_sec_reklam', if: 'k10_reklam_evet' },
  { t: 'Pazartesi dokuz. Yirmi ikinci kat. Beyaz spor ayakkabılar.', to: 'x_bes_yildiz', set: 'son_sec_burak', if: 'k10_burak_evet' },
  { t: 'Kampüs. Otobüs. Defterin kenarında bir cümle. Yoldan in.', to: 'x_kayit', set: 'son_sec_okul' }];

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Annene tehdidi söyledin, gece nöbetini bırakıp Saadet Hanım’ın yanına geldi.', 'k9_anne_soyle'],
    ['Annenden tehdidi sakladın. Hastanede sivil polisleri görünce sana kırıldı.', 'k9_anne_sakla'],
    ['Karakol koridorunda Kerem için tanıklık ettin.', 'k9_kerem_savun'],
    ['Kerem’i kanuna bıraktın.', 'k9_kerem_kanun'],
    ['“Savcı Kemal” üç gencin sırayla okuduğu bir metinmiş. Esenyurt’taki daire boşaltıldı.'],
    ['Cuma: saat üçte kooperatif, saat beşte kayıt, akşam Saadet Hanım’ın açıklaması.']],
  gorevler: [
    { id: 'k10_son', ad: 'Son teslimat', alt: 'Bugün herkes senden bir şey istiyor. Akşam olmadan kime ne vereceğini seç.',
      adimlar: [{ id: 'anne', ad: 'Annenle sabahı konuş' }, { id: 'burak', ad: 'Kapıda’nın odasından çık' }, { id: 'tuba', ad: 'Tuba’nın oylamasına katıl' }], gerek: 2,
      odul: { not: 'Akşam masada sana bir yer ayrıldı.' } }],
  nodes: {
    g10soguk: { set: 'kafe', soguk: true, lines: [
      [N, 'Turuncu bir Kapıda kalemi bir kâğıdın üstünde duruyor. Kâğıdın başlığında “Mahalle Kuryesi Motorlu Kurye Kooperatifi. Ana sözleşme.” yazıyor.'],
      [N, 'Altı imza atılmış. Yedinci satır boş, kalemin ucu tam o satırın üstünde.']],
      next: 'j0' },

    j0: { set: 'ev', bolum: 'Bölüm 10 · Son Teslimat', on: ['anne'], lines: [
      [N, 'Cuma sabahı sokaktan tanıdık bir öksürük geliyor. Pencereden bakıyorsun: Fıstık kaldırımın kenarında duruyor, aynası da farı da yeni.'],
      [N, 'Fıstık geçen hafta Burak’ın beş bin lirasıyla tamir edilmişti. Usta getirip bırakmış; çamurluğunda hiçbir çıkartma yok.', 'k6_fon_imza'],
      [N, 'Lezzet Durağı’ndaki kumbaradan altı bin lira çıkmış, usta da iki yüz lira indirim yapmış. Fıstık’ın çamurluğunda Tuba’nın yapıştırdığı kanatlı bir kristal küre var.', 'k6_fon_ret'],
      [N, 'Annen mutfakta kahvaltı hazırlıyor. Bu hafta ikinci kez nöbet bıraktı ve hiç pişman görünmüyor.', 'k9_anne_soyle'],
      [N, 'Annen mutfakta, sırtı sana dönük. Salıdan beri az konuşuyor. Çayını önüne koyarken elini bir an omzunda tutuyor, sonra çekiyor.', 'k9_anne_sakla'],
      ['anne', 'Saat beşte okulda mısın? Son gün bugün.']],
      ipucu: 'Annen bir soru soruyor ama asıl bir söz bekliyor.',
      choices: [
        { t: '“Olacağım anne.”', to: 'j0b', set: 'saat_bes_evet', guven: { anne: +1 }, adim: 'k10_son.anne' },
        { t: '“Bilmiyorum anne. Saat üçte kooperatifin imzası var.”', to: 'j0b', set: 'saat_bes_bilmem', guven: { anne: +1 }, adim: 'k10_son.anne' },
        { t: '“Sanmıyorum anne.”', to: 'j0b', set: 'saat_bes_hayir', adim: 'k10_son.anne' }] },

    j0b: { set: 'ev', on: ['anne'], lines: [
      ['anne', 'Olacaksan ol. Olmayacaksan da söyle. Bu evde bir daha sessizlik istemiyorum.', 'saat_bes_evet'],
      [N, 'Annen başını sallıyor. “Bilmemek dürüst bir cevap” diyor. “Ama akşama bilirsin.”', 'saat_bes_bilmem'],
      [N, 'Annen bir süre susuyor. “Babanın istediği köprüydü” diyor. “Benim istediğim sensin. Köprü olmasa da olur.”', 'saat_bes_hayir'],
      ['anne', 'Beni korumak istedin, biliyorum. Ama bir daha bir şey sakladığında polisi değil, beni çağır.', 'k9_anne_sakla'],
      [N, 'Telefonun titriyor. Saadet Hanım: “Öğleden önce bir uğra. Söz vermiştim, sana bir şey göstereceğim.”']],
      next: 'j0c' },

    j0c: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Seksen iki basamak. Saadet Hanım kapıyı zincirsiz açıyor; ilk defa. Salonun sehpasında eski, kahverengi kapaklı bir defter duruyor, köşeleri yıpranmış.'],
      ['saadet', 'Rauf’un defteri. Üniversitede ders verirken tutardı. Bir problemi nasıl çözeceğini bilmediği günler sayfanın kenarına küçük bir kuş çizermiş.'],
      [N, 'Defteri açıyorsun. Sayfalar formüllerle, oklarla, el yazısıyla dolu. Bazı sayfaların kenarında gerçekten küçük kuşlar var; bazı sayfalarda üç dört tane.'],
      ['saadet', 'Bilgisayar okuyormuşsun, Nazmi Usta söyledi. Rauf bunu sana verirdi. Kuşlar da dahil.'],
      [N, 'Pamuk defterin üstüne atlayıp kıvrılıyor. Saadet Hanım gözlüğünün üstünden seni izliyor.']],
      ipucu: 'Bir defter bir ödevdir, bir hatıradır ya da bir söz. Hangisi olacağını sen seçersin.',
      choices: [
        { t: 'Defteri al, göğsüne bastır. “Bitireceğim hocam.”', to: 'j0d', set: 'defter_al', guven: { saadet: +1, anne: +1 } },
        { t: '“Sizde kalsın hocam. Ben gelip okurum.”', to: 'j0d', set: 'defter_kalsin', guven: { saadet: +1 } },
        { t: 'Bir sayfa aç, oradaki kuşları say.', to: 'j0d', set: 'defter_kus' }] },

    j0d: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım başını sallıyor. “Söz verme” diyor. “Rauf hiç söz vermezdi. Sadece bitirirdi.” Defteri çantana koyarken Pamuk itiraz edercesine miyavlıyor.', 'defter_al'],
      [N, 'Saadet Hanım gülümsüyor. “O zaman her gün gelmek zorundasın” diyor. “Çorba bahanesi bitti, defter bahanesi başladı.”', 'defter_kalsin'],
      [N, 'Sayfada beş kuş var. Altında Rauf’un el yazısıyla tek bir satır: “Bugün çözemedim. Yarın.” Saadet Hanım satırı ezbere biliyor; sen okumadan söylüyor.', 'defter_kus'],
      [N, 'Kapıdan çıkarken Saadet Hanım zarfı uzatıyor. Üstünde “À demain” yazıyor. Merdivenin başında Cemo’nun kornası çalıyor; öğlen Kapıda’da bir toplantın var.']],
      next: 'j1' },

    j1: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Yirmi ikinci kattasın. Burak bu sefer yalnız değil; yanında kırmızı gözlüklü bir pazarlama müdürü oturuyor.'],
      [N, 'Pazarlama müdürü ekranda bandajlı Kapıcık’ı, alçılı bileğini ve Mecidiyeköy’ü açıyor. “Gerçek kurye, gerçek hikâye” diyor. “Reklam yüzümüz ol.”', 'unlu'],
      [N, 'Burak önüne bir dosya koyuyor: analist işi, maaşlı ve sigortalı. “Senin gibi sahayı bilen biri lazım” diyor.', 'burak_kapisi'],
      [N, 'Burak üç aylık pilot sigortanın altı aya çıkarıldığını, bütün Türkiye’ye yayılacağını söylüyor. “Eylem olmasaydı bir yıl daha düşünürlerdi” diyor. Bunu ilk kez yüksek sesle söylüyor.', 'k8_burak_pazarlik'],
      [N, 'Burak sana yalnızca bir kâğıt uzatıyor: kapanan hesabının yeniden açılması için bir form. “Hiçbir şey vaat edemem” diyor.', '!burak_kapisi'],
      ['burak', 'Ama önce bir şey göstermeni istiyorum. Sahadan. Neden bu kadar uğraştığını anlamak istiyorum.']],
      next: 'g10kanit' },

    g10kanit: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak bekliyor. Yanındaki kadın da.']],
      ipucu: 'Burak tablolara inanır. Ona tablonun arkasındakini göster.',
      oyun: { tur: 'kanit', kim: 'burak', soru: 'Burak’a sahadan ne gösteriyorsun?', esyalar: [
        { id: 'liste', delil: 'liste', sonuc: 'dogru', tepki: 'Burak çöpten çıkan listeyi görünce bir an kıpırdamıyor. “Bunu ben yazmadım” diyor. Sonra “Ama ben attım” diye ekliyor.' },
        { id: 'kayit', delil: 'kayit', sonuc: 'dogru', tepki: 'Burak on dört dakikalık kaydın ilk saniyelerini dinliyor. “Kurye kılığında” cümlesinde gözlerini kapatıyor.' },
        { id: 'kask', ad: 'Çatlak kaskın', t: 'Arkasında “Yavaş, Fıstık.”', sonuc: 'komik', tepki: 'Pazarlama müdürü kaskın fotoğrafını çekiyor. “Bu çok iyi” diyor. Burak ona dönüp “Hayır” diyor.' }] },
      choices: [
        { t: 'Burak bir şey anladı.', to: 'j1b', sonuc: 'dogru', set: 'g10_burak_anladi', adim: 'k10_son.burak' },
        { t: 'Burak tablosuna döndü.', to: 'j1b', set: 'g10_burak_yok', adim: 'k10_son.burak' }] },

    j1b: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak dosyayı kapatıp sana bakıyor. “Ne seçersen seç” diyor. “Sen bu odadan çıkınca ben de bir şeyi değiştireceğim.”', 'g10_burak_anladi'],
      [N, 'Burak başını sallayıp saatine bakıyor. “On dakikam var” diyor.', 'g10_burak_yok'],
      [N, 'Eylemi kamerada askıya aldığın için hesabın kurumsal hesaba yükseltilmişti. Burak bunu hatırlatıyor: “Sen zaten bizdensin.”', 'k8_kamera_askiya'],
      [N, 'Kâğıtlar masada duruyor. Kapıda bir cevap bekliyor.']],
      ipucu: 'Kapıda sana bir yüz ya da bir masa veriyor. İkisini de almazsan elinde kalan şey senin olur.',
      choices: [
        { t: 'Pazarlama müdürünün elini sık. “Reklam yüzünüz olurum. Ama senaryoyu ben okurum.”', to: 'j2', set: 'k10_reklam_evet', guven: { puan: +2 }, if: 'unlu',
          buyuk: 'Kapıda’nın reklam yüzü oldun. Kanatlı bir kostüm seni bekliyor.' },
        { t: 'Burak’ın dosyasını imzala. Analist, maaş, sigorta.', to: 'j2', set: 'k10_burak_evet', guven: { puan: +2, cemo: -2 }, if: 'burak_kapisi',
          buyuk: 'Yirmi ikinci katta bir masan var artık. Mahalle bunu duyacak.' },
        { t: '“Teşekkürler. İkisi de bana göre değil.” Kalk.', to: 'j2', set: 'k10_ikisi_ret', guven: { cemo: +1 },
          buyuk: 'Kapıda’nın iki teklifini de geri çevirdin. Elin boş çıktın, ama kendi elinle.' }] },

    j2: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Pazarlama müdürü sana çekim takvimini veriyor: pazartesi sabah kostüm provası. Asansörde kostümün fotoğrafına bakıp gülmemeye çalışıyorsun.', 'k10_reklam_evet'],
      [N, 'Burak kâğıdı alıp “Pazartesi dokuzda” diyor. Asansörde Cemo’ya ne diyeceğini düşünüyorsun.', 'k10_burak_evet'],
      [N, 'Aşağıda Cemo motorunun yanında bekliyor. Yüzüne bakınca hiçbir şey sormuyor. “Çorba soğumadan” diyor.', 'k10_ikisi_ret'],
      ['cemo', 'Duydum kardeşim, herkes duydu. Senin işin. Ama saat üçte masada seni bekleyen bir sandalye var, onu da bil.', 'k10_burak_evet'],
      [N, 'Cemo’nun motorunun arkasında Kurtuluş’a dönüyorsunuz. Metrobüs durağında Tuba bekliyor; telefonu elinde, yazıyor.']],
      next: 'g10sohbet' },

    g10sohbet: { set: 'sokak', lines: [
      [N, 'Tuba bir yandan yanında duruyor, bir yandan sana mesaj atıyor.']],
      ipucu: 'Tuba’nın her oylaması bir şakadır. Bu seferki değil.',
      oyun: { tur: 'sohbet', kim: 'tuba', soru: 'Tuba yazıyor.', akis: [
        ['tuba', 'kooperatifin adı için oylama yapıyorum'],
        ['tuba', 'seçenekler: mahalle kuryesi, tuba getir, kanatlı küre'],
        { secenek: [
          { t: 'Mahalle Kuryesi. Adı belli zaten.', y: 1, sonuc: 'iyi', cevap: [['tuba', 'tamam. ama logoda küre olacak'], ['tuba', 'pazarlık yok']] },
          { t: 'Tuba Getir, tabii ki.', y: 1, sonuc: 'iyi', cevap: [['tuba', 'biliyordum. dayım kabul etmeyecek ama tarihe geçtin']] },
          { t: 'Tuba, şimdi sırası değil.', y: -1, sonuc: 'kotu', cevap: [['tuba', 'her zaman sırası. burçlar beklemez']] }] },
        ['tuba', 'bir de akşam saadet hoca bir şey açıklayacakmış. dayım heyecandan üç tencere çorba yaptı'] ] },
      choices: [
        { t: 'Tuba’yla güldün.', to: 'j3r', sonuc: 'iyi', set: 'g10_tuba_iyi', adim: 'k10_son.tuba' },
        { t: 'Tuba’yı geçiştirdin.', to: 'j3r', set: 'g10_tuba_kotu' }] },

    // Saat üç: kooperatif. Hangi kolun açılacağını önceki kararlar belirler.
    j3r: { route: [['k8_kamera_askiya', 'j3xr'], ['k7_santral_evet', 'j3mr'], ['', 'j3xr']] },
    j3mr: { route: [['k2_anne_dogru', 'j3m_d'], ['', 'j3m_y']] },
    j3xr: { route: [['k2_anne_dogru', 'j3x_d'], ['', 'j3x_y']] },
    j3m_d: j3Dugum(true, true),
    j3m_y: j3Dugum(true, false),
    j3x_d: j3Dugum(false, true),
    j3x_y: j3Dugum(false, false),

    j3b: { set: 'kafe', on: ['cemo', 'nazmi', 'tuba'], lines: [
      [N, 'Turuncu Kapıda kalemiyle yedinci satıra adını yazıyorsun. Nazmi Usta kepçeyi tencereye üç kere vuruyor, Cemo ilk kez gülümseyerek sana bakıyor.', 'k10_koop'],
      [N, 'Kalemi bırakıp kapıya koşuyorsun. Cemo arkandan bağırıyor: “Koş kardeşim! Kırmızıda geçme ama!”', 'k10_okul'],
      [N, 'İmzanı atıyorsun. Annen dilekçeyi çantasına koyup çıkıyor; Rahim onu motorunun arkasına alıyor. Annen kaskı kendi takıyor, bu sefer kimse ona yardım etmiyor.', 'k10_ikisi'],
      [N, 'Saat beşe yedi var. Öğrenci işlerinin önündesin, nefes nefese. Memur “Son gün, son saat” diyor.', 'k10_okul'],
      [N, 'Saat beşte annen arıyor: “Yetiştim. Dilekçe girdi, kaydın yenilendi. Rahim kaskını bana verdi, bana çok büyük.”', 'k10_ikisi'],
      [N, 'Akşama doğru telefonuna bir mesaj geliyor.']],
      route: [['k7_aksam_mert', 'j4m'], ['k7_aksam_selin', 'j4s'], ['', 'j4a']] },

    j4m: { set: 'apartman', on: ['mert'], lines: [
      [N, 'Mert lokantanın önünde bekliyor, elinde bir kulaklık. “Oyunun jeneriği bitti” diyor. “Dinler misin?”'],
      [N, 'Jenerikte ses efektlerinin arasında senin adın geçiyor. Mert dinlerken senin yüzünü izliyor.'],
      ['mert', 'Yemekten sonra çatıya gelir misin? Bu sefer kayıt yok. Sadece şehir.']],
      ipucu: 'Bu soruya verdiğin cevap gecenin nerede biteceğini belirler.',
      choices: [
        { t: '“Gelirim. Seslenmeden.”', to: 'j5', set: 'son_mert', guven: { mert: +1 }, if: 'mert>=4' },
        { t: '“Bakarız Mert. Bugün çok uzun bir gün.”', to: 'j5', set: 'mert_bakariz' }] },

    j4s: { set: 'sokak', on: ['selin'], lines: [
      [N, 'Selin kliniğin önünde, nöbet önlüğüyle duruyor. Yağmur annende, Fıstık İki tezgâhta uyuyor.'],
      ['selin', 'Yemekten sonra kliniğe uğrar mısın? Kahve makinesi yine bozuldu. Bilerek bozmadım. Belki biraz.']],
      ipucu: 'Bir kapı bu gece açık kalacak. Gidip gitmemek sana kalmış.',
      choices: [
        { t: '“Uğrarım. Kahveyi ben yaparım.”', to: 'j5', set: 'son_selin', guven: { selin: +1 }, if: 'selin>=4' },
        { t: '“Bu gece yorgunum Selin. Yarın.”', to: 'j5', set: 'selin_yarin' }] },

    j4a: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen evde, dikiş makinesinin başında akşam için en güzel elbisesini düzeltiyor.'],
      ['anne', 'Saadet Hoca beni de çağırmış. Ne giyeceğimi bilemedim. Babanın sevdiği maviyi giyiyorum.']],
      ipucu: 'Annenle bir an daha.',
      choices: [
        { t: '“Çok yakışmış anne.”', to: 'j5', set: 'anne_mavi', guven: { anne: +1 } },
        { t: 'Annene sarıl.', to: 'j5', set: 'anne_saril', guven: { anne: +1 } }] },

    j5: { set: 'kafe', mood: 'gece', on: ['saadet', 'nazmi', 'cemo', 'anne'], lines: [
      [N, 'Akşam sekiz. Lezzet Durağı’nın masaları birleştirilmiş. Volkan bebeğiyle, Hülya Komiser kaktüsüyle, Nermin Teyze de bigudisiz gelmiş. Saadet Hanım masanın başında ayakta duruyor.'],
      [N, 'Cemo masanın öbür ucunda oturuyor. Sen kapının yanındaki masaya geçiyorsun.', 'k8_kamera_askiya'],
      [N, 'Volkan verdiği ifade sayesinde davada tanık olarak geçiyor. Esra yanında, bebek kucağında.', 'k6_volkan_polis'],
      [N, 'Volkan kanaldan gelen son mesajla beyaz Doblo’yu yakalatmış. Hülya Komiser ona “kahramanımız” diyor, Volkan kızarıyor.', 'k6_volkan_icerde'],
      ['saadet', 'Rauf’un ikramiyesinin yarısıyla bir sandık kuruyorum: Rauf Bey Dayanışma Sandığı. Kazaya uğrayan mahalle kuryeleri için.'],
      [N, 'Bankadan çektiği iki yüz binin yarısı bu; kalanı hâlâ hesabında. “O gün bankada beni durduran olmasa bu sandığa bir kuruş kalmazdı” diyor ve sana bakıyor.', 'k4_banka_memur'],
      ['saadet', 'Öbür yarısıyla Nermin’le Paris’e gidiyoruz. Kırk yıldır konuşmuyorduk, şimdi bavul hazırlıyoruz.'],
      [N, 'Nermin Teyze ağlıyor. Nazmi Usta kepçeyi tencereye üç kere vuruyor; bu sefer ne demek olduğunu herkes biliyor.']],
      ipucu: 'Sandığın anahtarı birine verilecek. Anahtarı kim taşırsa sandık onun eliyle açılır.',
      choices: [
        { t: '“Anahtarı ben taşırım Saadet Hanım.”', to: 'j5b', set: 'sandik_emin', guven: { saadet: +1 } },
        { t: '“Anahtar Cemo abinin hakkı. Altı yıl, Hakan’ın adına.”', to: 'j5b', set: 'sandik_cemo', guven: { cemo: +1 } },
        { t: '“Önce Paris’i anlatın.”', to: 'j5b', set: 'sandik_paris', guven: { saadet: +1 } }] },

    j5b: { set: 'kafe', mood: 'gece', on: ['saadet', 'cemo'], lines: [
      [N, 'Saadet Hanım anahtarı avucuna koyuyor, yanına da 1987 yazan bileziği. “Rauf’un ilk bileziği” diyor. “Sende dursun.”', 'sandik_emin'],
      [N, 'Cemo anahtarı kaskının iç tarafına, “Hakan. Yavaş git.” yazısının yanına bantlıyor. Kimse bir şey demiyor.', 'sandik_cemo'],
      [N, 'Saadet Hanım gülüyor. “Eyfel’e çıkacağız” diyor. Nermin Teyze “Bigudilerimi de götürürüm” deyince masa kahkahaya boğuluyor.', 'sandik_paris']],
      route: [['k10_burak_evet', 'j6a'], ['k8_kamera_askiya', 'j6a'], ['', 'j6b']] },

    j6a: { set: 'sokak', mood: 'gece', lines: j6Satirlar, ipucu: j6Ipucu, choices: j6Secenek(false) },
    j6b: { set: 'sokak', mood: 'gece', lines: j6Satirlar, ipucu: j6Ipucu, choices: j6Secenek(true) },

    // Epiloglar: oyuncunun büyük kararlarına adıyla gönderme yapar, sonra sona geçer.
    x_ayni_yagmur: { set: 'sokak', mood: 'gece', on: ['cemo'], lines: [
      [N, 'Bankada Saadet Hanım’ın arkasında durup susmuştun. Bugün o sandığın anahtarı bu yüzden bu kadar ağır.', 'k4_banka_izle'],
      [N, 'Bankada müdürü çağırtmıştın. Saadet Hanım o gün sana kızdı, bugün o kızgınlığın her kuruşu için teşekkür ediyor.', 'k4_banka_memur'],
      [N, 'İskelede kameraya bakmayı kabul ettiğin gece Cemo’nun omzundaki yük yarıya inmişti.', 'k4_sozcu_evet'],
      [N, 'Mikrofonu Cemo’ya verdiğin gece altı yıllık bir kurye ilk kez dinlendi.', 'k8_kamera_cemo'],
      [N, 'Kamerada alçını göstermiştin. O görüntü şimdi bir tutanakta, sigortanın ilk sayfasında duruyor.', 'k8_kamera_kol'],
      [N, 'Burak’ın beş bin lirasını geri itmiştin. Fıstık mahallenin kumbarasıyla döndü.', 'k6_fon_ret'],
      [N, 'Burak’ın kâğıdına kusur bende diye imza atmıştın. O imza bir dosyada duruyor, ama sandığın ilk sayfasında da senin adın var.', 'k6_fon_imza'],
      [N, 'Saadet Hanım’a o çarşamba gerçeği söylemiştin. O gün ağladı, bugün bir sandık kurdu.', 'k5_ankara_soyle'],
      [N, 'Yağmur başlıyor. Cemo motorunu çalıştırıyor.']],
      next: 'e_ayni_yagmur' },

    x_yedinci: { set: 'apartman', mood: 'gece', on: ['mert'], lines: [
      [N, 'O pazartesi akşamı Cihangir’i seçmiştin. Mert’in şarkısında hâlâ senin gülüşün var.', 'k7_aksam_mert'],
      [N, 'Saat üçte kooperatife imza atıp saat beşi kaçırdın. Mert “Kaçırılan şeylerin de bir sesi var” diyor.', 'k10_koop'],
      [N, 'Saat beşte okula koşmuştun. Mert seni kampüsün kapısında, kaskını tutarak bekledi.', 'k10_okul'],
      [N, 'Kerem için tanıklık ettiğin gece Mert de karakolun koridorundaydı. Bir şey demeden yanında oturdu.', 'k9_kerem_savun'],
      [N, 'Kapıda’nın iki teklifini de geri çevirmiştin. Mert “İyi ki” diyor, başka bir şey demiyor.', 'k10_ikisi_ret'],
      [N, 'Yedi kat merdiven, sayılmadan.']],
      next: 'e_yedinci' },

    x_nobet: { set: 'sokak', mood: 'gece', on: ['selin'], lines: [
      [N, 'O pazartesi akşamı Selin’i seçmiştin. Annen Yağmur’u kucağına aldığından beri evde kedi tüyü eksik olmuyor.', 'k7_aksam_selin'],
      [N, 'Annene tehdidi söylediğin sabah Selin bütün gün telefonunu elinden bırakmamıştı.', 'k9_anne_soyle'],
      [N, 'Annenden tehdidi saklamıştın. Selin öğrenince sana tek bir şey söyledi: “Bana saklama.”', 'k9_anne_sakla'],
      [N, 'Kapıda’nın iki teklifini de geri çevirdin. Selin “Benim nöbetim de maaşsız sayılır” deyip gülüyor.', 'k10_ikisi_ret'],
      [N, 'Kooperatife imza atmıştın. Kliniğin mama siparişleri artık Mahalle Kuryesi’yle geliyor.', 'k10_koop'],
      [N, 'Kliniğin ışığı yanıyor. Gerçekten.']],
      next: 'e_nobet' },

    x_mahalle: { set: 'kafe', mood: 'gece', on: ['cemo', 'nazmi', 'tuba'], lines: [
      [N, 'Dilekçeye ilk gün imza atmıştın. Cemo o kâğıdı kooperatifin ilk dosyasına, en öne koydu.', 'k1_dilekce_imza'],
      [N, 'Dilekçeye ilk gün imza atmamıştın. Cemo bunu gülerek hatırlatıyor: “En geç gelen en uzun kalır.”', 'k1_dilekce_ret'],
      [N, 'Santral sandalyesine oturduğun gün mandallı ipte otuz sipariş vardı. Şimdi üç yüz.', 'k7_santral_evet'],
      [N, 'Burak’la kendi sesiyle pazarlık etmiştin. Kooperatifin kuryeleri de o sigortadan yararlanıyor.', 'k8_burak_pazarlik'],
      [N, 'Kerem’i savunmuştun. Kooperatifin en hızlı kuryesi o, çünkü burada kabul oranı yok.', 'k9_kerem_savun'],
      [N, 'Kerem’i kanuna bırakmıştın. Davası sürüyor. Bir gün lokantanın kapısında beliriyor, yeşil çantası elinde; Cemo ona çay koyuyor.', 'k9_kerem_kanun'],
      [N, 'Telefon çalıyor. Santrali açıyorsun.']],
      next: 'e_mahalle' },

    x_kapicik: { set: 'ofis', on: ['burak', 'tuba'], lines: [
      [N, 'Bandajlı Kapıcık’ın ekran görüntüsünü paylaştığın gün Kapıda seni hiç sevmemişti. Şimdi yüzünü reklam panolarına basıyor.', 'k5_kaza_paylas'],
      [N, 'Kamerada alçını gösterdiğin görüntü ajansın ilk sunumunda. Senin izin vermediğin tek sahne o.', 'k8_kamera_kol'],
      [N, 'Kaptan Kurye rozetini ilk gün kabul etmiştin. Kostümün göğsüne de bir rozet dikmişler.', 'k3_kaptan_evet'],
      [N, 'Burak’a ilk gün hayır demiştin. Çekimde arka sırada oturup sana başparmağını kaldırıyor.', 'k3_kaptan_ret'],
      [N, 'Kostümün kafası on bir kilo. Tuba kanatlardan birini düzeltiyor.']],
      next: 'e_kapicik' },

    x_bes_yildiz: { set: 'ofis', on: ['burak'], lines: [
      [N, 'İskelede Burak’a Ali’yle Rahim’in adını vermiştin. İkisinin de hesabı o hafta kapanmıştı.', 'isim_ver'],
      [N, 'Kamerada eylemi askıya almıştın. O cümle Burak’ın sunumunda, kırmızı bir kutunun içinde duruyor.', 'k8_kamera_askiya'],
      [N, 'Burak’ın sözleşmesini daha önce de imzalamıştın. Bu ikinci imza.', 'k8_burak_imza'],
      [N, 'Burak’ın kâğıdına kusur bende diye imza atmıştın. O dosya şimdi senin masanın çekmecesinde.', 'k6_fon_imza'],
      [N, 'Kerem’i kanuna bırakmıştın. Duruşma tarihi takviminde, haritanın hemen yanında.', 'k9_kerem_kanun'],
      [N, 'Lezzet Durağı’nın önünden geçerken Nazmi Usta kepçeyi tencereye bir kere vuruyor.']],
      next: 'e_bes_yildiz' },

    x_kayit: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Annene kaydını dondurduğunu o cuma gecesi söylemiştin. Bugün kayıt formunu ikiniz birlikte doldurdunuz.', 'k2_anne_dogru'],
      [N, 'Annen kaydını dondurduğunu bir taburcu masasında öğrenmişti. Bugün formu sen dolduruyorsun, annen yalnızca imzanın yanına tarih atıyor.', 'k2_anne_yalan'],
      [N, 'Saat beşe koşmak için kooperatifin yedinci satırını başkasına bıraktın.', 'k10_okul'],
      [N, 'Kooperatife imza atıp saat beşi kaçırdın. Bir mazeret dilekçesi, bir dönem gecikme. Okul seni bekledi.', 'k10_koop'],
      [N, 'İmzayı sen attın, okula annen koştu. Rahim’in kocaman kaskı hâlâ annenin dolabında.', 'k10_ikisi'],
      [N, 'Santrale oturmamıştın. Alçı çıkınca Kapıda’ya döndün, haftada üç akşam.', 'k7_santral_hayir'],
      [N, 'Otobüs geliyor. Biniyorsun.']],
      next: 'e_kayit' },

    ...sonlar
  }
};
