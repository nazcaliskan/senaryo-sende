import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 9: "Rozetsiz"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Rozetsiz çaylak, izinli Zeynep, alçılı Cemil: Liman Kafe'nin arka odası karargâh. Selin ve Tarık gelir (Karaköy'deki posta
// kutusu, topuzlu ve lavanta kokulu bir kadın). Gece karakol arşivinde 2004 Fenerkapı depo yangını: Komiser Necati Kaya'nın
// dosyası ve Leyla Aksoy'un kayık ş'li daktilo raporu. Cihangir'de Leyla'yla akşam yemeği ve bir iş teklifi. Taş kuyunun başında
// Ilgaz. Kerem gelir. Gece yarısı Leyla'dan bir mesaj: yarın on birde Saffet'in bodrumu, Nuri Bey'i de getir, yalnız gel.
// Mekânlar: kafe (Liman Kafe), resmi_daire (karakol arşivi), apartman (Leyla'nın Cihangir'deki evi), kuzguncuk (taş kuyu).
// Okunan önceki bayraklar: k3_tarik_*, k4_leyla_ortak, k4_mudur_*, k5_selin_*, k7_yangin_teselli, k8_kirkor_*, k8_sermet_kurtar,
//   k8_vedat_yakala, k8_kutu_*.
// Büyük kararlar: k9_leyla_oyna / k9_leyla_kirkor (j4x) · k9_ilgaz_bende / k9_ilgaz_sonra (j6) · k9_kerem_tanik / k9_kerem_git (j7).
// Mini oyunlar: g9ara Leyla'nın salonu (ara) · g9sohbet Zeynep arşivden yazıyor (sohbet).
// Genişletme (2026-12): j1f karargâhın siparişi (g9_ayran -> j1a, g9_ihlamur -> j1a, j5b) · j1k Karaköy posta kutusu
//   (g9_zarf_* -> j2, j4x) · j1s cezaevinde Saffet (g9_saffet_tarik -> j8) · j2c nöbetçi Cem (g9_cem_* -> j3, j3c) ·
//   j3k Kirkor'un ilacı (g9_kirkor_* -> j5b) · j5c Leyla'nın çöp torbası (g9_cop_* -> j5b).

export const cast = { leyla: kadro.leyla, selin: kadro.selin, kirkor: kadro.kirkor, mudur: kadro.mudur, kerem: kadro.kerem };

export const bolum9 = {
  start: 'j0',
  onceki: [
    ['Rumelikavağı’ndaki yanık evde elli dört daktilolu mektup buldun. Kimliğin müdürün masasında.'],
    ['Taşçının sipariş dosyasını aldın; arkasında Aksoy Ekspertiz’in damgası var.', 'k8_kirkor_dosya'],
    ['Kirkor’un dosyasını almadın; usta bir gün tanıklık edecek.', 'k8_kirkor_soz'],
    ['Yanan evde Sermet’i kurtardın.', 'k8_sermet_kurtar'],
    ['Yanan evden Vedat’ın peşine düşüp onu yakaladın.', 'k8_vedat_yakala'],
    ['Mektup kutusunu Zeynep’e verdin.', 'k8_kutu_zeynep'],
    ['Mektup kutusunu Ilgaz’ın kasasına emanet ettin.', 'k8_kutu_ilgaz'],
    ['Mektup kutusunu müdüre verdin; müdür Kerem’e uzattı.', 'k8_kutu_mudur']],
  gorevler: [
    { id: 'e9_rozetsiz', ad: 'Rozetsiz', alt: 'Ne rozet var ne telsiz. Ama bir arşiv, bir posta kutusu ve bir akşam yemeği daveti var.',
      adimlar: [{ id: 'ekip', ad: 'Arka odada ekibi topla' }, { id: 'arsiv', ad: 'Yirmi yıllık dosyayı bul' }, { id: 'salon', ad: 'Leyla’nın salonuna bak' },
        { id: 'kuyu', ad: 'Taş kuyuda Ilgaz’ı dinle' }], gerek: 3,
      odul: { guven: { zeynep: +1 }, not: 'Zeynep sana daha çok güveniyor · ipucu: bir daktilo yirmi yıl aynı harfte tökezler.' } }],
  nodes: {

  j0: { set: 'kafe', soguk: true, lines: [
    [N, 'Bir kafenin arka odası. Masada bir harita, kırmızı iplik, yedi raptiye ve ince belli üç bardak.'],
    [N, 'Duvarda bir fotoğraf asılı; altına biri tebeşirle bir soru işareti çizmiş.'],
    [N, 'Rozetin yok. Ama bu odada herkes senin için burada.']],
    next: 'j1' },

  j1: { set: 'kafe', bolum: 'Bölüm 9 · Rozetsiz', on: ['cemil', 'zeynep', 'ilgaz?k8_kutu_ilgaz'], lines: [
    [N, 'Öğlen. Liman Kafe’nin arka odası. Kafenin sahibi Cemil Amir’in eski bir dostu; odayı “ekibe” vermiş. Ekip: bir alçılı amir, izinli bir komiser ve sen.'],
    ['cemil', 'Rapor diyor ki bacağımı kıpırdatmayacakmışım. Bacağım kıpırdamıyor. Ağzım kıpırdıyor.'],
    ['zeynep', 'İznim on beş gün. Kurala göre bu odada olmamam lazım. Kahve getirdim, kurala göre değil.'],
    [N, 'Ilgaz kapıdan giriyor, kucağında yeşil bir lokum kutusu. Eczanenin kasasından çıkmış; bir köşesi hâlâ kararmış.', 'k8_kutu_ilgaz'],
    [N, 'Mektup kutusu karakolun delil odasında, Zeynep’in imzasıyla mühürlü. Fotoğrafları Zeynep’in telefonunda.', 'k8_kutu_zeynep'],
    [N, 'Mektup kutusu Kerem’de. Elinde yalnızca son bir fotoğraf var: elli dört zarfın üst üste duruşu.', 'k8_kutu_mudur']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ağzınız sağlam amirim.', y: 1, ifade: 'kahkaha', cevap: 'Otuz bir yıldır. Bir tek o emekli olmadı.' }, { t: '(haritaya bak)', y: 0 }] }],
    next: 'j1f' },

  // Ek sahne (gündelik, komik): karargâhın siparişi. Ayran j1a'da Zeynep'e, ıhlamur j5b'de Ilgaz'a döner.
  j1f: { set: 'kafe', on: ['cemil', 'zeynep'], soru: 'Ne içeceksin?', lines: [
    [N, 'Kafenin sahibi Rıfat Abi kapıdan başını uzatıyor, elinde sipariş defteri. “Karargâh bedava” diyor. “Ama bir şey içmeyen karargâh olmaz.”'],
    ['cemil', 'Bana çay. İnce belli. Bardağı kendim getirdim.'],
    ['zeynep', 'Kahve. Şekersiz. İki tane; biri yedek.'],
    [N, 'Rıfat Abi sana bakıyor. Dışarıdaki masada okey oynayan üç emekliden biri “Bunlar polis mi ya?” diye fısıldıyor, öteki “Rozetleri yok” diyor.']],
    ipucu: 'Küçük bir sipariş. Ama bu odada herkes birbirinin ne içtiğini bilir.',
    choices: [
      { t: '“Ayran. Bir şişe, soğuk.”', to: 'j1a', set: 'g9_ayran' },
      { t: '“Ihlamur. Eczanenin önünde içtiğim gibi olsun.”', to: 'j1a', set: 'g9_ihlamur' }] },

  j1a: { set: 'kafe', on: ['cemil', 'zeynep', 'selin'], soru: 'Selin’i içeri alacak mısın?', lines: [
    [N, 'Ayran gelince Zeynep şişeye bir süre bakıyor. “Babam her dosyadan sonra bundan içerdi” diyor. “Tek dikişte.” Kahvesini kenara itiyor.', 'g9_ayran'],
    [N, 'Rıfat Abi ıhlamuru getirip “Tarifini eczacıdan aldım” diyor. Cemil Amir bıyığının altından gülüyor; Zeynep görmemiş gibi yapıyor.', 'g9_ihlamur'],
    [N, 'Kapı çalınıyor. Selin; kırmızı montu ıslak, kolunun altında bir dosya.'],
    ['selin', 'Söz vermiştim, yazmadım. Ama artık bir şey yazmadan duramayacağım. Ne buldunuz?', 'k5_selin_ortak'],
    ['selin', 'Beni dışarıda tutmuştunuz. Ben de kendi işime baktım. Bir şey buldum. Kapıyı açın.', 'k5_selin_sus'],
    ['selin', 'O gazete kupürü. Yirmi yıl önce sahte faturayı bulan eksper. Adını gazetenin arşivinden çıkardım: Leyla Aksoy.'],
    [N, 'Zeynep kahvesini masaya bırakıyor. Cemil Amir bıyığını sıvazlıyor. Kimse bir şey demiyor.']],
    ipucu: 'Selin ya içeride bir şahit ya dışarıda bir manşet olacak.',
    choices: [
      { t: '“Selin’i içeri alın. Bu oda yanarsa bir şahidimiz olsun.”', to: 'j1b', set: 'selin_ekip', guven: { zeynep: -1 }, adim: 'e9_rozetsiz.ekip' },
      { t: '“Selin dışarıda beklesin. Henüz değil.”', to: 'j1b', set: 'selin_disarda', guven: { zeynep: +1 }, adim: 'e9_rozetsiz.ekip' }] },

  j1b: { set: 'kafe', on: ['cemil', 'zeynep', 'selin'], lines: [
    [N, 'Selin bir sandalye çekip oturuyor, kayıt cihazını masaya koyup kapatıyor. “Şahit” diyor. “Gazeteci değil.”', 'selin_ekip'],
    [N, 'Selin dosyayı masaya bırakıp çıkıyor. “Kapıdayım” diyor. “Bir gün açarsınız.”', 'selin_disarda']],
    next: 'j1b2' },

  j1b2: { set: 'kafe', on: ['cemil', 'zeynep', 'tarik'], lines: [
    [N, 'Arka kapıdan Tarık giriyor. Deri ceketi yok; Hüsnü’nün önlüğü üstünde.'],
    ['tarik', 'Bir şey hatırladım. Dayım bir kere beni Karaköy’e yolladı. Eski bir apartman, üçüncü kat, isimsiz bir posta kutusu. Bir zarf bıraktım.'],
    ['tarik', 'Merdivende bir kadına çarptım. Topuzlu. Lavanta kokuyordu. “Teşekkürler oğlum” dedi. Çok kibar.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Yüzünü gördün mü?', y: 0, cevap: 'Gözlüğü vardı. Koyu. Ama sesini hatırlarım.' }, { t: '(Zeynep’e bak)', y: 0 }] }],
    next: 'j1c' },

  j1c: { set: 'kafe', on: ['tarik', 'cemil'], lines: [
    ['tarik', 'Bir de bu. Dayımın dükkânının bodrum anahtarı. Han avlusuna açılan kapının. Sana borcum var. Sen bana bir el uzatmıştın.', 'k3_tarik_dayi'],
    [N, 'Tarık masaya kırmızı etiketli bir anahtar bırakıyor. Etikette Saffet’in el yazısıyla tek kelime: BODRUM.', 'k3_tarik_dayi'],
    [N, 'Tarık bir şey daha diyecek gibi oluyor, vazgeçiyor. O gece sorgu odasında ona delilleri dizmiştin; bunu unutmamış.', 'k3_tarik_delil'],
    ['cemil', 'Karaköy, üçüncü kat. Vedat da aynı yeri söyledi. Zarflar oraya geliyor, oradan gidiyor.', 'k8_vedat_yakala'],
    ['cemil', 'Sermet hastaneden ifade verdi. Takım iki gece eksperin stüdyosunda kalmış. Şimdi bir de Karaköy.', 'k8_sermet_kurtar']],
    next: 'j1d' },

  j1d: { set: 'kafe', on: ['cemil', 'zeynep', 'tarik'], lines: [
    [N, 'Zeynep haritanın üstüne yedi raptiye diziyor; kıyı boyunca yedi ev. Kırmızı ipi raptiyelerden geçirip ucunu masanın ortasında boş bırakıyor.'],
    ['zeynep', 'İpin ucu bir yere bağlanmalı. Altı yıl, yedi ev, elli dört mektup. Hepsi tek bir elden çıkıyor.'],
    ['cemil', 'Bir el ki bir eksperin stüdyosuna, bir taşçının kapısına, bir posta kutusuna uzanıyor. Ben bu eli tanıyorum galiba. Söylemek istemiyorum.'],
    [N, 'Kimse ismi söylemiyor. Ama herkes masanın ortasındaki boş ipe bakıyor.'],
    ['tarik', 'Ben söylerim. Topuzlu kadın.'],
    ['zeynep', 'Topuz bir delil değil Tarık. Bize bir kâğıt lazım. Babamın dosyası belki.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Tek bir el.', y: 1, cevap: 'Tek. Ve bu el yangından korkmuyor.' }, { t: '(ipe bak)', y: 0 }] }, { satir: 4, secenekler: [{ t: 'Sus Tarık.', y: -1, cevap: 'Tarık susuyor ama gülümsüyor.' }, { t: '(Tarık’a gülümse)', y: 1 }] }],
    next: 'j1k' },

  // Ek sahne (gizem): Karaköy'deki isimsiz posta kutusu. Zarf j2'de, Leyla'nın masasında (j4x) karşılık bulur.
  j1k: { set: 'apartman', on: ['tarik'], soru: 'Zarfı ne yapacaksın?', lines: [
    [N, 'Öğleden sonra üç. Karaköy’de eski bir apartman. Tarık önden çıkıyor; üçüncü katta, merdiven başında isimsiz, pirinç bir posta kutusu.'],
    ['tarik', 'Bu. Dayım bir kere anahtarını vermişti, ben de kopyasını yaptırdım. Kızma. Kuryeyim ben, her şeyin kopyası bende.'],
    [N, 'Kutuda tek bir zarf var: kahverengi, pulsuz, isimsiz, ağzı kapalı. Kâğıdın içinden lavanta kokusu sızıyor. Tarık burnunu çekiyor: “İşte bu koku.”'],
    [N, 'Zarfın köşesine kurşun kalemle tek kelime yazılmış: “Salı.” Bugün pazar. Aşağıdan kapının gıcırtısı geliyor; biri merdivene adım atıyor.']],
    ipucu: 'Zarfı alırsan içini okursun ama sahibi postasının gelmediğini anlar. Bırakırsan o bilmez, sen de az bilirsin.',
    choices: [
      { t: 'Zarfı al, cebine koy, Tarık’la çatı katına çık, adımlar geçene kadar bekle', to: 'j1s', set: 'g9_zarf_aldi' },
      { t: 'Zarfı ışığa tutup fotoğrafını çek, kutuya geri koy, merdivenden ağır ağır in', to: 'j1s', set: 'g9_zarf_birakti' }] },

  // Ek sahne (komplikasyon + yan karakter): rozetsiz cezaevi görüşü. Saffet'in dayılığı j8'de karşılık bulur.
  j1s: { set: 'resmi_daire', on: ['saffet', 'tarik'], soru: 'Saffet’ten ne isteyeceksin?', lines: [
    [N, 'Saat beş. Cezaevinin görüş salonu. Rozetin olmadığı için kapıdaki deftere Tarık’ın kuzeni diye yazıldın. Tarık gülmemek için dudağını ısırıyor.'],
    [N, 'Camın arkasında Saffet. Gömleği ilk kez ütüsüz. Ahizeyi kaldırıyor, sana değil Tarık’a bakıyor.'],
    ['saffet', 'Rozetsiz gelmişsin. Demek seni de yaktılar. Hoş geldin.'],
    ['saffet', 'Dükkânın bodrumunun iki anahtarı vardı. Biri bu çocukta. Ötekini geçen ay bir hanıma verdim. Dükkânı benim yerime “değerlendirecekmiş”.'],
    [N, 'Tarık başını önüne eğiyor. Saffet camın arkasından onun ensesine bakıyor; bir şey söyleyecek, söylemiyor.']],
    ipucu: 'Saffet ya bir isim verir ya bir yeğen kazanır. İkisini birden vermez.',
    choices: [
      { t: '“Tarık’a ben sahip çıkarım Saffet Bey. Siz de bir kere ona sahip çıkın.”', to: 'j1s2', set: 'g9_saffet_tarik' },
      { t: '“Anahtarı kime verdiniz? Yüzünü gördünüz mü?”', to: 'j1s2', set: 'g9_saffet_sor' }] },

  j1s2: { set: 'resmi_daire', on: ['saffet', 'tarik'], lines: [
    [N, 'Saffet ahizeyi Tarık’a uzatmasını istiyor. Tarık alıyor. Saffet bir şey söylüyor; Tarık’ın kulakları kızarıyor.', 'g9_saffet_tarik'],
    ['saffet', 'Yüz yoktu. Eldiven, koyu gözlük, eşarp. Ama ayakkabıları boyalıydı, bağcıkları bağlıydı. Benim o gece giydiğim gibi.', 'g9_saffet_sor'],
    [N, 'Görüş süresi doluyor. Memur ahizeleri topluyor; Saffet kalkarken parmağıyla camı iki kez tıklatıyor. Tarık da aynı yere, camın bu yüzüne, iki kez tıklatıyor.']],
    next: 'j2' },

  j2: { set: 'kafe', on: ['cemil', 'zeynep'], soru: 'Arşive ne zaman gireceksin?', lines: [
    ['zeynep', 'Yirmi yıl önce Fenerkapı’da bir depo yangını. Babamın dosyası. Karakol arşivinde, bodrumda. Kurala göre ben giremem.'],
    ['cemil', 'Kurala göre ben de giremem. Ama anahtarım var. Otuz bir yıldır kimse benden geri istemedi.'],
    ['zeynep', 'Ya da sabah yedide Halit Bey açar. Babamın eski arkadaşı, arşiv memuru. Usulüyle.'],
    [N, 'Zeynep zarfı eldivenle açıyor. İçinde daktiloyla tek satır: “Saffet’in bodrumu salıya temizlensin.” Ş’ler kayık.', 'g9_zarf_aldi'],
    [N, 'Zarfın fotoğrafını büyütüyorsunuz. Işıkta içerideki satırın yalnızca gölgesi seçiliyor; bir kelime, belki “bodrum”.', 'g9_zarf_birakti']],
    ipucu: 'Gece girersen kimse bilmez; sabah girersen biri bilir ama sorun olmaz.',
    choices: [
      { t: '“Bu gece amirim. Siz anahtarı getirin, ben merdiveni.”', to: 'j2c', set: 'cemil_yol', guven: { cemil: +1 } },
      { t: '“Sabah yedide komiserim. Halit Bey’i arayın.”', to: 'j2c', set: 'zeynep_yol', guven: { zeynep: +1 } }] },

  // Ek sahne (gündelik, komik): nöbetçi memur Cem Parlak. Cevap j3'te ve j3c'de geri döner.
  j2c: { set: 'resmi_daire', mood: 'gece', on: [], soru: 'Cem’e ne diyeceksin?', lines: [
    [N, 'Gece ikiyi beş geçiyor. Karakolun arka kapısı. Cemil Amir arabada bekliyor; anahtar sende.', 'cemil_yol'],
    [N, 'Sabah yediye on var. Halit Bey gecikiyor; karakolun bodrum kapısının önünde, elinde iki simitle bekliyorsun.', 'zeynep_yol'],
    [N, 'Merdivende nöbetçi memur Cem Parlak beliriyor, elinde yarısı yenmiş bir tost. Seni görünce tost havada kalıyor.'],
    [N, '“Rozetin yok kardeşim” diyor. “Müdür seni bu binada görürse ikimizi de yazar. Burada ne işin var?”']],
    ipucu: 'Cem iyi çocuktur ama ağzı gevşektir. Doğruyu söylersen sana bekçi olur; yalan söylersen yalanın dolaşır.',
    choices: [
      { t: '“Doğrusunu söyleyeyim Cem: arşive iniyorum. Sen beni görmedin.”', to: 'j3', set: 'g9_cem_dogru' },
      { t: '“Cemil Amir’in ilaçlarını almaya geldim. Dolabında unutmuş.”', to: 'j3', set: 'g9_cem_yalan' }] },

  j3: { set: 'resmi_daire', mood: 'gece', delil: 'eski_rapor', on: ['cemil', 'zeynep'], lines: [
    [N, 'Karakolun bodrumu. Cemil Amir koltuk değneğiyle merdivenin başında bekliyor; anahtarı sana atıyor.', 'cemil_yol'],
    [N, 'Sabah yedi. Halit Bey, beyaz bıyıklı, gözlüklü, arşivin kapısını açıyor. “Necati’nin kızı” diyor Zeynep’e. “Büyümüşsün.”', 'zeynep_yol'],
    [N, 'Halit Bey rafların arasında yol gösteriyor. “Necati bu dosyayı kapatmak istemezdi” diyor. “Kapatan o değildi.”', 'zeynep_yol'],
    [N, 'Merdivenin başında Cem tostunu bitirip nöbete geçiyor. Biri gelirse öksürecek; söz verdi.', 'g9_cem_dogru'],
    [N, 'Yukarıdan Cem’in sesi geliyor, telefonda biriyle: “Cemil Amir’in ilacı arşivde mi duruyor abi?” Acele etmen lazım.', 'g9_cem_yalan'],
    [N, 'Raflar tozlu, kâğıt ve rutubet kokuyor. 2004, Fenerkapı. Kalın, kahverengi bir dosya; kapağında soluk bir isim: Komiser Necati Kaya.'],
    [N, 'İçinde kırk sayfalık daktilolu bir eksper raporu. “Yangın kaza sonucu çıkmıştır.” Her ş satırdan bir saç teli yukarıda.'],
    [N, 'Son sayfada küçük bir not: “Bu rapor, babam Fahri Aksoy’dan kalan daktiloyla yazılmıştır.” İmza: Leyla Aksoy.'],
    [N, 'Dosyanın arka kapağında bir arşiv kartı. İki hafta önce dosya çıkarılmış. İsteyen: Müdür Hikmet Sezer. Geri koyan da o.']],
    next: 'g9sohbet' },

  // Mini oyun (sohbet): Zeynep dosyayı okuyor; telefondan yazıyor.
  g9sohbet: { set: 'resmi_daire', mood: 'gece', lines: [
    [N, 'Zeynep dosyanın fotoğraflarını istiyor. Gönderiyorsun. Bir dakika sonra telefonun titriyor.']],
    ipucu: 'Zeynep babasının dosyasını ilk kez okuyor. Ona ne yazdığın, yarın nasıl uyanacağını belirler.',
    oyun: { tur: 'sohbet', kim: 'zeynep', soru: 'Zeynep yazıyor.', akis: [
      ['zeynep', 'Okuyorum.'],
      ['zeynep', 'Babam ihbar üzerine girmiş. Depoda biri olduğu ihbarı.'],
      ['zeynep', 'Kapı içeriden kilitliymiş. Raporda bu yok.'],
      { secenek: [
        { t: 'Rapor yalan söylüyor.', y: 1, cevap: [['zeynep', 'Yirmi yıldır.']] },
        { t: 'Yanınıza geleyim mi?', y: 1, cevap: [['zeynep', 'Hayır.'], ['zeynep', 'Evet.'], ['zeynep', 'Hayır. Burada kal.']] },
        { t: 'Yarın konuşuruz komiserim.', y: 0, cevap: [['zeynep', 'Yarın.']] }] },
      ['zeynep', 'Bu ş harfi.'],
      ['zeynep', 'Yedi kâğıtta, mektuplarda, babamın dosyasında. Aynı daktilo.'],
      { secenek: [
        { t: 'Aynı el.', y: 1, cevap: [['zeynep', 'Aynı el.'], ['zeynep', 'Babamı öldüren yangının raporunu yazan el.']] },
        { t: 'Henüz kanıt değil.', y: 0, cevap: [['zeynep', 'Biliyorum. Ama ben biliyorum.']] }] }],
      sonucMetni: { iyi: 'Zeynep bir süre yazmıyor. Sonra tek kelime: “Ayran.” Babasının dosyadan sonra içtiği şey.', orta: 'Zeynep çevrimdışı. Son görülme: şimdi.', kotu: 'Zeynep okuyor. Cevap yok.' } },
    choices: [
      { t: 'Zeynep’le yazıştın.', to: 'j3b', sonuc: 'iyi', set: 'g9_zeynep_iyi', guven: { zeynep: +1 }, adim: 'e9_rozetsiz.arsiv' },
      { t: 'Zeynep sustu.', to: 'j3b', set: 'g9_zeynep_kisa', adim: 'e9_rozetsiz.arsiv' }] },

  j3b: { set: 'resmi_daire', mood: 'gece', on: ['mudur'], soru: 'Müdürü arayacak mısın?', lines: [
    [N, 'Arşiv kartının fotoğrafını çekiyorsun. Müdür Hikmet iki hafta önce bu dosyayı neden istedi? Ve neden geri koydu?'],
    [N, 'Telefonunda müdürün numarası. Kimliğini aldığı günden beri hiç aramadın.']],
    ipucu: 'Müdür ya bir şey saklıyor ya bir şeyden korkuyor. Şimdi ararsan hangisi olduğunu duyarsın.',
    choices: [
      { t: 'Müdürü şimdi ara: “Bu dosyayı iki hafta önce kim için istediniz?”', to: 'j3c', set: 'mudur_ara', guven: { zeynep: +1 } },
      { t: 'Kartın fotoğrafını sakla, müdürü sonraya bırak', to: 'j3c', set: 'mudur_bekle', guven: { cemil: +1 } }] },

  j3c: { set: 'resmi_daire', mood: 'gece', on: ['mudur'], lines: [
    ['mudur', 'Sen mi? Rozetsiz bir çaylak beni arıyor. Peki. Bir hanımefendi istedi. Kariyerimde çok yardımı oldu. Okusun diye değil, saklasın diye istedi.', 'mudur_ara'],
    ['mudur', 'Ben geri koydum. Ben ev yakmam çaylak. Golf oynarım, terfi isterim, torunumun okulunu öderim. Ev yakmam.', 'mudur_ara'],
    ['mudur', 'Bana bir kere karşı geldin, kameraya bakıp. Şimdi bir kere daha geliyorsun. Peki. Bilmek istemiyorum. Ama bilmem lazım galiba.', 'k4_mudur_karsi'],
    [N, 'Fotoğrafı saklıyorsun. Müdür bu dosyayı bir hanımefendi için istedi ve geri koydu. Bu bir hata mı, bir vicdan mı, sonra öğrenirsin.', 'mudur_bekle'],
    [N, 'Cem’den bir mesaj: “Nöbet defterine bir şey yazmadım. Bir tost borçlusun.”', 'g9_cem_dogru'],
    [N, 'Cem’den bir mesaj: “Kusura bakma, nöbet defterine yazdım: ‘Cemil Amir’in ilacı alındı.’ Müdür defteri okur mu bilmem.”', 'g9_cem_yalan'],
    [N, 'Telefonuna bir mesaj düşüyor. Leyla Aksoy: “Bu akşam sekizde Cihangir’de yemek. Konuşmamız lazım. Adresi atıyorum.”']],
    next: 'j3k' },

  // Ek sahne (yan karakter): ölü sayılan ustanın ilacı. Karşılığı j5b'de Ilgaz'ın ağzından.
  j3k: { set: 'kuzguncuk', on: ['kirkor', 'nuri'], soru: 'Kirkor Usta’ya ne diyeceksin?', lines: [
    [N, 'Akşamüstü. Cihangir’e gitmeden yokuşa uğruyorsun. Mavi evin mutfağında Kirkor Usta ile Nuri Amca tavla oynuyor; Hüsnü kapıda simit satıyor.'],
    ['kirkor', 'On yıldır ölüyüm evlat. Ölü adamın reçetesi olmaz. Kalp hapım dün bitti.'],
    ['nuri', 'Eczaneye git diyorum, gitmiyor. Ölü adam eczaneye girerse kayda geçer, diyor.'],
    [N, 'Kirkor zarı atıyor, düşeş geliyor; gülmüyor. Avucunda boş bir ilaç şeridi, katlanıp açılmaktan yumuşamış.'],
    ['nuri', 'Kırk yıl önce de böyleydi. Hasta olur, söylemezdi. Taşın tozu ciğerine dolar, o yine keserdi.'],
    [N, 'Kirkor bu tavla için karakoldaki odasından izin koparıp gelmiş; nöbetçi memur kapıda çay içiyor.', 'kirkor_koru']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ölü değilsiniz usta.', y: 1, cevap: 'Kâğıtta ölüyüm. Bu memlekette kâğıt kazanır.' }, { t: '(şeride bak)', y: 0 }] }],
    ipucu: 'Bu adam yarından sonra tanık olacak. Ama önce bu geceyi çıkarması lazım.',
    choices: [
      { t: 'Ilgaz’ı ara: “Bir hastam var. Kaydı yok, kalbi var.”', to: 'j4', set: 'g9_kirkor_ilac' },
      { t: '“Yarından sonra usta. Önce sizi diriltelim, sonra reçete yazdırırız.”', to: 'j4', set: 'g9_kirkor_sonra' }] },

  j4: { set: 'apartman', on: ['leyla'], lines: [
    [N, 'Akşam sekiz. Cihangir, eski bir apartmanın dördüncü katı. Her sahanlıkta küçük bir vazo, içinde kuru lavanta dalları.'],
    [N, 'Kapının paspasında bir çift ayakkabı: boyalı, bağcıkları bağlı. Leyla kapıyı açıyor; eli hâlâ sargılı, topuzu yerinde.'],
    ['leyla', 'Hoş geldin. Enginar yaptım. Babamın sevdiği yemek. Otur.'],
    [N, 'Salonda sarkaçlı bir saat, kitap dolu raflar. Köşedeki çalışma masasının üstü bomboş; ne bir kâğıt var ne bir kalem.'],
    ['leyla', 'Sana bir teklifim var. Sigortada bir yer açılıyor; benim yanımda. Polislik sana yazık. Rozetini de geri vermeyecekler.'],
    ['leyla', 'Ortaklığımız güzel gitti. Bunu resmîleştirelim.', 'k4_leyla_ortak'],
    ['leyla', 'Yangın gecesi yanımda oturan tek kişi sendin. Bunu unutmam.', 'k7_yangin_teselli']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Ellerinize sağlık.', y: 0, cevap: 'Tek elime. Öbürü izinli.' }, { t: '(masaya bak)', y: 0 }] }],
    next: 'j4x' },

  j4x: { set: 'apartman', on: ['leyla'], soru: 'Leyla’ya ne diyeceksin?', lines: [
    [N, 'Leyla enginarı tabağına koyuyor. Çatalın sapını parmaklarının arasında çeviriyor, sana bakıyor.'],
    ['leyla', 'Dünden beri postam gelmedi. Olur bazen, değil mi? Mektuplar da kaybolur.', 'g9_zarf_aldi'],
    [N, 'Konsolun üstünde kahverengi, pulsuz bir zarf duruyor; ağzı açılmış. Dün Karaköy’de fotoğrafını çektiğin zarf.', 'g9_zarf_birakti'],
    ['leyla', 'Bir de bir şey merak ediyorum. Bu dosyada senden başka kim kaldı? Zeynep Hanım izinde, Cemil Bey alçıda. Sen ve...?']],
    ipucu: 'Bu kadın sana bir kapı açıyor. Ya kapıdan girer gibi yaparsın, ya da elindeki tek ismi masaya koyarsın.',
    choices: [
      { t: 'Su bardağını kaldır: “Teklifinizi düşüneceğim Leyla Hanım. Enginar çok güzel.”', to: 'j4b', set: 'k9_leyla_oyna', guven: { zeynep: -1 },
        buyuk: 'Leyla’nın teklifini düşüneceğini söyledin. Seni artık kendinden biliyor.' },
      { t: 'Çatalını bırak: “Kirkor Usta size selam söyledi.”', to: 'j4b', set: 'k9_leyla_kirkor', guven: { zeynep: +1 },
        buyuk: 'Leyla’nın yüzüne Kirkor’un adını söyledin. Artık senden şüpheleniyor.' }] },

  j4b: { set: 'apartman', on: ['leyla'], lines: [
    ['leyla', 'Düşün. Acele yok. İyi şeyler acele etmez. Babam derdi.', 'k9_leyla_oyna'],
    [N, 'Leyla gülümsüyor. Sargılı elini masanın üstünde bir an seninkine dokunduruyor. Eli serin.', 'k9_leyla_oyna'],
    [N, 'Leyla’nın çatalı tabağa değmeden duruyor. Sonra gülümsüyor; gülümseme bir saniye gecikiyor.', 'k9_leyla_kirkor'],
    ['leyla', 'Kirkor öldü çaylak. On yıl önce. Cenazesine çarşıdan tek ben gittim. Kim söyledi sana bu saçmalığı?', 'k9_leyla_kirkor'],
    [N, 'Kirkor’un cenazesinde tabut boştu. İçinde iki tuğla vardı. Ona gelen tek kişi Leyla’ymış.', 'k9_leyla_kirkor'],
    ['leyla', 'Tatlı getireyim. Babamın tarifi, irmik helvası.'],
    [N, 'Leyla mutfağa gidiyor. Sarkaçlı saat tıkırdıyor. Salon birkaç dakikalığına senin.']],
    next: 'g9ara' },

  // Mini oyun (ara): Leyla mutfaktayken salona bak.
  g9ara: { set: 'apartman', lines: [
    [N, 'Mutfaktan kaşık sesi. Saat sekiz kırk.']],
    ipucu: 'Bir evde insanın en çok sakladığı şey en göz önündedir. Şömineye, kabartmaya, rafa bak.',
    oyun: { tur: 'ara', soru: 'Leyla mutfaktayken salonda ne var?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin mermerinde soluk bir dikdörtgen. Otuz iki santime yirmi sekiz. Yanık bürodaki şöminede de aynısı vardı.' },
        { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının arkasında çerçeveli eski bir fotoğraf: Zincirli Han, bir ustanın dizinin dibinde topuzlu bir kız. Altında: “Babamla, Zincirli, 1979.”' },
        { yer: 'telefon', ad: 'Raftaki telefon', t: 'Şömine rafının yanındaki prizde ikinci bir telefon şarj oluyor. Ucuz, eski bir model. Ön ödemeli bir hat.' },
        { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervazın üstünde bir kedi heykelciği duruyor; bir çatıdan ötekine atlamaya hazır.' },
        { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının tüyleri tarakla taranmış gibi düz. Bu evde hiçbir şey yamuk durmuyor.' }],
      sonucMetni: { tamam: 'Şöminede bir daktilonun yeri, bir fotoğrafta çarşı çocuğu, prizde ikinci bir telefon.', eksik: 'Mutfakta kaşık sesi kesiliyor. Leyla dönüyor.' } },
    choices: [
      { t: 'Salonu taradın.', to: 'j5', sonuc: 'tamam', set: 'g9_salon_tam', guven: { zeynep: +1 }, adim: 'e9_rozetsiz.salon' },
      { t: 'Salona şöyle bir baktın.', to: 'j5', set: 'g9_salon_yarim' }] },

  j5: { set: 'apartman', on: ['leyla'], lines: [
    [N, 'Leyla elinde iki tabakla dönüyor. İrmik helvası, üstünde tarçın. Tabağı önüne koyarken gözü bir an vazoya kayıyor.'],
    ['leyla', 'Babam Zincirli’de taş keserdi. Ben dizinin dibinde büyüdüm. Sonra dükkân kapandı. Borç. Sonra babam öldü. On dört yaşındaydım.'],
    ['leyla', 'Bir kapı vuruşu vardı çarşıda. Bir uzun, iki kısa. Kimse bilmez artık.'],
    [N, 'Helvanın tadı tatlı ve ağır. Leyla kendi tabağına dokunmuyor.'],
    ['leyla', 'Zeynep Hanım’ın babasını tanırdım. Necati Bey. İyi bir polisti. Çok soru sorardı.'],
    [N, 'Leyla bunu söylerken gülümsüyor. Sarkaçlı saat dokuzu vuruyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Başınız sağ olsun.', y: 0, cevap: 'Kırk yıl oldu. Sağ oldu baş.' }, { t: '(sus, dinle)', y: 1 }] }],
    next: 'j5c' },

  // Ek sahne: kapıdaki çöp torbası. j5b'de Ilgaz'ın sorusu buna göre değişir.
  j5c: { set: 'apartman', on: ['leyla'], soru: 'Çöp torbasını ne yapacaksın?', lines: [
    [N, 'Kapıda Leyla elinde bağlı bir çöp torbasıyla duruyor. “Ayıp olmasın” diyor, “inerken şunu da bırakır mısın? Kapıcı bu saatte uyur.”'],
    [N, 'Torba hafif. İçinde camlar birbirine değip şıngırdıyor. Torbanın ağzından tanıdık bir koku yükseliyor; sahanlıklardaki kuru dalların kokusu.'],
    [N, 'Paspasta boyalı ayakkabılar yan yana duruyor, bağcıkları bağlı. Leyla kapıyı sen merdivene inene kadar kapatmıyor.']],
    ipucu: 'Bir kadın sana çöpünü verdi. Ya bir misafir gibi atarsın ya bir polis gibi bakarsın.',
    choices: [
      { t: 'Torbayı al; apartmanın dibinde, sokak lambasının altında ağzını aç', to: 'j5b', set: 'g9_cop_bakti' },
      { t: 'Torbayı kapının önündeki konteynere at, arkana bakmadan yürü', to: 'j5b', set: 'g9_cop_atti' }] },

  j5b: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Saat on. Apartmanın kapısından çıkıyorsun. Kaldırımda Ilgaz bekliyor, gri kazağıyla, elinde bir nane tableti kutusu.'],
    ['ilgaz', 'Zeynep söyledi nerede olduğunu. Lavanta kokusu adamın midesini bulandırır. Nane iyi gelir.'],
    [N, 'Bir tablet alıyorsun. Birlikte yokuşa doğru yürüyorsunuz; konuşmadan, aynı adımla.'],
    ['ilgaz', 'Yüzün beyaz. Lavantadan değil. Ne gördün orada?'],
    [N, 'Mavi evin önündeki taş kuyunun kenarına oturuyorsunuz. Yokuş karanlık; yalnızca Hüsnü’nün evinin penceresinde ışık var.'],
    [N, 'Torbada üç boş kolonya şişesi var. Ilgaz birini lambaya tutuyor. “Bizim eczanenin etiketi” diyor. “Üçü de bu hafta.”', 'g9_cop_bakti'],
    ['ilgaz', 'Konteynerden cam sesi geldi. Şişe miydi o? Neyse. Bakmadıysan bakmamışsındır.', 'g9_cop_atti'],
    ['ilgaz', 'Kirkor Usta’nın ilacını bıraktım. Ölü bir adama ilk kez ilaç verdim. Defterime “misafir” yazdım.', 'g9_kirkor_ilac'],
    ['ilgaz', 'Bu arada Nuri Amca uğradı, bir arkadaşı için reçetesiz kalp ilacı istedi. Verdim. Kime olduğunu sormadım.', 'g9_kirkor_sonra'],
    ['ilgaz', 'Rıfat Abi de öğlen aradı, “karargâh ıhlamur istiyor” dedi. Tarifimi verdim. Ilık olacak, sakın kaynamayacak.', 'g9_ihlamur']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Bir masa. Bir iz.', y: 1, cevap: 'Bir iz. Sizin işiniz hep izler.' }, { t: 'Hiçbir şey.', y: -1, cevap: 'Hiçbir şey görmeyen bu kadar sessiz yürümez.' }] }],
    next: 'j6' },

  j6: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    ['ilgaz', 'Bir şey söyleyeceğim. Bir kere söyleyeceğim, sonra rafları düzeltmeye dönerim.'],
    ['ilgaz', 'İlk gece sokağa ıhlamurla çıktım. Bütün sokak bir vitrine bakıyordu. Sen kalemi ters tutuyordun. O günden beri her gece raf düzeltiyorum.'],
    ['ilgaz', 'Raflar düzgün. Ben düzeltiyorum yine de. Çünkü elimi bir şeyle meşgul etmezsem sana yazacağım.'],
    [N, 'Ilgaz gözlüğünü çıkarıyor, elinde tutuyor. Gözlüksüz yüzünü ilk kez görüyorsun.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ters tutuyordum, evet.', y: 1, ifade: 'gulumse', cevap: 'Hâlâ arada bir tutuyorsun. Ben bakıyorum.' }, { t: '(sus)', y: 0 }] }],
    ipucu: 'Ilgaz bir kere söyledi. Ya şimdi cevap verirsin ya da bir sözü yarına bırakırsın.',
    choices: [
      { t: 'Gözlüğünü elinden al, katla, kuyunun kenarına bırak: “Ben de. İlk geceden beri.”', to: 'j6b', set: 'k9_ilgaz_bende', guven: { ilgaz: +1 }, adim: 'e9_rozetsiz.kuyu',
        buyuk: 'Taş kuyunun başında Ilgaz’a “Ben de” dedin.' },
      { t: 'Elini tut: “Yarın geceden sonra Ilgaz. Her şeyi yarından sonra söyleyeceğim.”', to: 'j6b', set: 'k9_ilgaz_sonra', adim: 'e9_rozetsiz.kuyu',
        buyuk: 'Ilgaz’a cevabını yarın geceden sonraya bıraktın.' }] },

  j6b: { set: 'kuzguncuk', mood: 'gece', on: ['ilgaz', 'kerem'], lines: [
    [N, 'Ilgaz bir şey söylemiyor. Başını omzuna yaslıyor. Yokuşta bir martı bağırıyor; ikiniz de kıpırdamıyorsunuz.', 'k9_ilgaz_bende'],
    ['ilgaz', 'Yarından sonra. Peki. Ben beklemeyi bilirim. Eczacıyım. Gece nöbetinde herkes sonunda gelir.', 'k9_ilgaz_sonra'],
    [N, 'Yokuşun dibinde bir arabanın farları sönüyor. Bir kapı kapanıyor. Lacivert takımlı biri yukarı yürüyor: Kerem Kaya.'],
    [N, 'Kerem’in kolunun altında yeşil bir lokum kutusu.', 'k8_kutu_mudur']],
    next: 'j7' },

  j7: { set: 'kuzguncuk', mood: 'gece', on: ['kerem', 'ilgaz'], soru: 'Kerem’e ne diyeceksin?', lines: [
    ['kerem', 'Bunu müdür bana verdi. Hukuki inceleme dedi. İnceledim. Altı yıl önceki ilk mektubu okudum. Benim Tuna Yapı’ya girdiğim gün yazılmış.', 'k8_kutu_mudur'],
    ['kerem', 'Herkes beni sanacaktı. Ben de bunu biliyordum. Al. Benim değil.', 'k8_kutu_mudur'],
    ['kerem', 'Zeynep’i aradım. Açmadı. Altı yıldır açmıyor. Sana söyleyeceğim.'],
    ['kerem', 'Tuna Yapı’nın bütün kâğıtlarını ben hazırladım. Kim gönderdi, nasıl geldi, hangi zarfla. Yarın savcılığa gidip anlatabilirim. Tanık olarak.'],
    [N, 'Kerem’in kaşlarının arasındaki çizgi derin. Doğru söylüyor.']],
    ipucu: 'Bu adam Zeynep’in ağabeyi. Tanık olursa dosya güçlenir; ama Zeynep o koridorda olacak.',
    choices: [
      { t: '“Yarın sabah savcılıkta olun Kerem Bey. Zeynep sizinle gelmeyecek. Ben geleceğim.”', to: 'j8', set: 'k9_kerem_tanik', guven: { zeynep: +1 },
        buyuk: 'Kerem’i tanık olarak savcılığa çağırdın.' },
      { t: '“Gidin Kerem Bey. Bu dosyaya bir Kaya daha girmesin.”', to: 'j8', set: 'k9_kerem_git', guven: { cemil: +1 },
        buyuk: 'Kerem’in tanıklığını geri çevirdin. Bu dosyada bir Kaya kaldı.' }] },

  j8: { set: 'kuzguncuk', mood: 'gece', son: true, on: ['kerem', 'ilgaz'], lines: [
    ['kerem', 'Dokuzda. Gelirim. Zeynep’e söyle... Bir şey söyleme. Ben söylerim.', 'k9_kerem_tanik'],
    [N, 'Kerem başını sallıyor. Yokuştan aşağı iniyor. Arabanın kapısını açmadan bir kez dönüp karanlık pencerelere bakıyor.', 'k9_kerem_git'],
    [N, 'Gece yarısı. Telefonun titriyor. Leyla Aksoy.'],
    [N, '“Yedi gerçek taşı buldum. Saffet’in bodrumunda. Behram’ın adamları saklamış. Yarın gece on bir. Nuri Bey’i de getir, taşları tanısın. Yalnız gel.”'],
    [N, 'Ilgaz mesajı omzunun üstünden okuyor. Bir şey söylemiyor. Yalnızca kuyunun kenarındaki gözlüğünü takıyor.'],
    [N, 'Telefonun yine titriyor. Zeynep: “Ben de gördüm. Yalnız gitmeyeceksin. Babamın telsizleri bende.”'],
    [N, 'Bir mesaj daha, Tarık’tan: “Dayım cezaevinden aradı. İlk kez ‘oğlum’ dedi. Yarın ne yapacaksan ben de varım.”', 'g9_saffet_tarik']],
    gelecek: 'Yarın gece on bir. Bir bodrum, yedi taş, bir eksper. Rozetin yok ama bu mahallenin bir parolası var.' }
  }
};
