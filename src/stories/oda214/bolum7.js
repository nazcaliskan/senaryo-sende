import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 7: "Şafak Seferi"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Cumartesi şafağı Kadıköy iskelesinde Ekin. İlk vapurda Ekin her şeyi anlatır: annesi, babası, kayıt, fırın. Ters köşe: gittiği
// gecenin üçüncü gecesi Nurten Abla onu Kuzguncuk'ta kız kardeşi Saniye Hanım'ın evine yerleştirdi. İhbarcıyı biliyor, söylemez.
// "Sen kimi seçtin?" Dönüşte iskelede Haydar Bey. Öğleden sonra Sarp, akşam Ilgaz. 03:17'de pansiyon yazılır; 04:31 Haydar Bey düşer.
// Mekânlar: iskele, vapur, vapur_guverte, sokak (çarşı), kafe (kantin), oda.
// Okunan önceki bayraklar: k1_gece_atki / _durdur / _birak, k1_madde_yalan, k4_haydar_dogru, k5_kutu_ac, k6_zarf_hemen / _sakla,
//   k6_su_sir_tut / _gruba, e2d (5. bölüm, Haydar "Kızmadım" dedi: e2c_*).
// Büyük kararlar: k7_kalp_sarp / k7_kalp_ilgaz / k7_kalp_kimse (g5), k7_iskele_it / k7_iskele_birlikte / k7_iskele_kacir (g6).
// Genişletme (2026-12): g7hamur Remzi Usta'nın kedisi kaçtı (g7_hamur_bul / _goster / _birak -> g7, g9) · g9h Haydar Bey'in gece mesajı,
//   k7_iskele_* okunur (g7_haydar_ara / _foto / _uyu -> g11).

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 'o7_vapur', ad: 'Şafak seferi', alt: 'İlk vapur, Ekin ve yirmi dakikalık bir deniz. Sonra iskele.',
      adimlar: [{ id: 'kamera', ad: 'Ekin’i kameradan koru' }, { id: 'cep', ad: 'Vapurda düşenleri topla' }, { id: 'dinle', ad: 'Ekin’i sonuna kadar dinle' }],
      gerek: 2,
      odul: { guven: { ekin: +1 }, not: 'Ekin sana daha çok güveniyor · ipucu: fırına sabah beşte dünden kalan ekmek almaya kim gelir?' } }],
  onceki: [
    ['“Babama” zarfını fırının kapısında Haydar Bey’e verdin. Üç kere okudu.', 'k6_zarf_hemen'],
    ['“Babama” zarfı montunun iç cebinde. Ekin hazır olana kadar.', 'k6_zarf_sakla'],
    ['Su’nun Moda Kahve’deki sırrını tuttun.', 'k6_su_sir_tut'],
    ['Su’nun sırrını gruba yazdın. Su gruptan çıktı.', 'k6_su_gruba'],
    ['Kuzey Gecesi’nde Fısıltı Kutusu Sarp’ın sırrını yazdı. Aynada sarı bir kılıf vardı.'],
    ['Gece 03:40: “Yarın sabah altıda. Kadıköy iskelesi. İlk vapur. Yalnız gel. E.”']],
  nodes: {
    g7soguk: { set: 'iskele', mood: 'safak', soguk: true, lines: [
      [N, 'Sabah altıya beş var. Kadıköy iskelesinde, gişenin önünde gri kapüşonlu biri bekliyor; elinde iki kâğıt bardak.'],
      [N, 'Bardakların birinin üstüne tükenmezle küçük bir kaktüs çizilmiş, şapkası yamuk.'],
      [N, 'Kapüşonlu başını kaldırıyor. Saçları kısa, kendi kesmiş gibi.']],
      next: 'g00' },

    g00: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 7 · Şafak Seferi', soru: 'Taksiciye ne diyeceksin?', lines: [
      [N, 'Saat beşi yirmi geçe kampüsün kapısında bir taksiye biniyorsun. Şoför yaşlı, radyosu açık; Radyo Kuzey değil, eski şarkılar.'],
      [N, '“Kadıköy iskelesi” diyorsun. Şoför dikiz aynasından bakıyor. “İlk vapur mu?” diyor. “İlk vapura ya âşıklar biner ya borçlular.”'],
      [N, 'Boş yollardan iniyorsunuz. Şoför direksiyonu tek eliyle çeviriyor, öbür eliyle radyonun sesini kısıyor.'],
      [N, '“Kırk yıl önce ben de bindim” diyor. “Bir kıza bir şey söyleyecektim. Söyledim. Evlendik. Sonra borçlandık. İkisi de oldu yani.” Kendi şakasına kendi gülüyor.'],
      [N, 'Telefonunda Ekin’in mesajı açık: “Yalnız gel.” Saat beşi otuz beş geçiyor.']],
      ipucu: 'Bir yabancı sana bir soru soruyor. Cevabın kimseye bir şey değiştirmez; ama kendine ne söylediğini duyarsın.',
      choices: [
        { t: '“Ben ikisi de değilim. Bir oda arkadaşı.”', to: 'g0', set: 'g00_oda' },
        { t: '“Belki ikisi de.”', to: 'g0', set: 'g00_ikisi' },
        { t: 'Gülümse, cama bak. Bir şey deme.', to: 'g0', set: 'g00_sus' }] },

    g0: { set: 'iskele', mood: 'safak', on: ['ekin'], soru: 'Ekin karşında. Ne yapacaksın?', lines: [
      [N, 'Şoför “Oda arkadaşı” diye tekrarlıyor. “O da bir borçtur” diyor, iskelenin önünde frene basarken. Para üstünü almıyor.', 'g00_oda'],
      [N, 'Şoför kahkahayı basıyor. “En zoru o” diyor. “Hayırlı seferler.” Para üstünü almıyor.', 'g00_ikisi'],
      [N, 'Şoför bir şey sormuyor. İskelenin önünde durunca radyonun sesini açıyor; eski bir şarkı, bir vapur düdüğü.', 'g00_sus'],
      [N, 'Karşındaki Ekin; iki hafta önce gece dördü on iki geçe 214’ün kapısından çıkan Ekin. Saçlarını kendi kesmiş, ensesi açıkta, biraz da zayıflamış.'],
      [N, 'Boynunda senin atkın var. İki haftada üstüne un kokusu sinmiş.', 'k1_gece_atki'],
      [N, 'Ayakkabısında yeni bir bağcık var, kahverengi, diğerinden farklı. Sırt çantasının fermuarında bir anahtarlık sallanıyor: plastik, minik bir kaktüs.'],
      ['ekin', 'Geldin. Yalnız geldin. Biliyordum.'],
      [N, 'Bardaklardan kaktüs çizili olanı sana uzatıyor. Çay, tek şekerli; nasıl içtiğini unutmamış.'],
      ['ekin', 'İlk vapur altıda kalkıyor. Karaköy’e gidip döneceğiz. Yirmi dakika gidiş, yirmi dakika dönüş. Sorabileceğin her şeyi sor. Sonra iskelede ayrılırız.']],
      ipucu: 'Ekin iki haftadır kimseye dokunmadı. İlk hareketin ona çok şey söyler.',
      choices: [
        { t: 'Bardağı alma. Ona sarıl.', to: 'g0b', set: 'g0_saril', guven: { ekin: +1 } },
        { t: 'Bardağı al: “Neredeydin, Ekin?”', to: 'g0b', set: 'g0_sor' },
        { t: '“Profesör iyi. Üç günde bir, bir bardak.”', to: 'g0b', set: 'g0_profesor', guven: { ekin: +1 } }] },

    g0b: { set: 'iskele', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Ekin donup kalıyor, kolları iki yanında. Sonra bardaklar ikinizin arasında sıkışırken o da sarılıyor; çay biraz dökülüyor, ikiniz de umursamıyorsunuz.', 'g0_saril'],
      [N, 'Ekin vapurun kapısına bakıyor. “Vapurda” diyor. “Hepsini vapurda anlatacağım. Söz.”', 'g0_sor'],
      [N, 'Ekin burnundan kısa bir gülüşle gülüyor. “Fazla değil” diyor. “Biliyordum sen sularsın.”', 'g0_profesor'],
      [N, 'Vapurun düdüğü çalıyor. Martılar havalanıyor. Ekin kapüşonunu başına çekip seni kolundan tutarak içeri sokuyor.'],
      [N, 'İçerisi yarı boş. Birkaç balıkçı, uykulu bir çift, bir de kulaklıklı bir öğrenci. Öğrencinin gözü Ekin’de.']],
      next: 'g1' },

    g1: { set: 'vapur', mood: 'safak', on: ['ekin'], sure: 8, soru: 'Öğrenci telefonunu kaldırıyor. Ne yapacaksın?', lines: [
      [N, 'Kulaklıklı öğrenci telefonunu yavaşça kaldırıyor. Kamerası Ekin’e dönük, üstünde kampüsün sweatshirt’ü var.'],
      [N, 'Ekin görüyor. Yüzünü cama çeviriyor, kapüşonunu biraz daha aşağı çekiyor. Elleri kucağında birbirini sıkıyor.'],
      [N, 'Fısıltı’nın her gönderisi bir yerden başlıyordu. Bu da bir yer.']],
      ipucu: 'Bir telefon, bir kamera, bir fotoğraf. Birkaç saniyen var.',
      choices: [
        { t: 'Kalk, öğrenciyle Ekin’in arasına otur. Sırtını kameraya dön.', to: 'g1b', set: 'g1_arasi', guven: { ekin: +1 }, adim: 'o7_vapur.kamera' },
        { t: 'Öğrenciye git: “Sil onu. Şimdi. Önümde.”', to: 'g1b', set: 'g1_sil', adim: 'o7_vapur.kamera' },
        { t: 'Bir şey yapma. Donup kal.', to: 'g1b', set: 'g1_bos', varsayilan: true }] },

    g1b: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Öğrencinin kamerası artık senin sırtını görüyor. Bir süre bekliyor, sonra telefonu indiriyor. Ekin cama değil sana bakıyor.', 'g1_arasi'],
      [N, 'Öğrenci kızarıyor. “Sadece manzara...” diyor. Sonra galeriyi açıp önünde siliyor. “Silinenler”den de. Ekin iç çekiyor, uzun.', 'g1_sil'],
      [N, 'Öğrenci bir fotoğraf çekiyor, ekranına bakıyor, sonra kulaklığını takıp gözlerini kapatıyor. Belki bir şey olmayacak. Belki olacak.', 'g1_bos'],
      [N, 'Vapur iskeleden ayrılıyor. Ekin ayağa kalkıp seni kolundan çekiyor.'],
      ['ekin', 'Güverteye çıkalım. Burada duvarların kulağı yok ama telefonların var.']],
      next: 'g2' },

    g2: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], soru: 'Ekin anlatıyor. Ne yapacaksın?', lines: [
      [N, 'Güverte boş ve rüzgârlı. Haydarpaşa’nın arkasından güneş yükseliyor; deniz turuncu, sonra gri.'],
      ['ekin', 'Annem şubatta hastalandı. Böbrek. Haftada üç gün diyaliz. Babam mart başında fabrikadan çıkarıldı. Kırk iki yaşında, “yaşlı” dediler.'],
      ['ekin', 'Burs bana yetiyordu. Onlara yetmiyordu. Nisanda bir gece oturdum, hesap yaptım. Sabah öğrenci işlerine gittim. Kaydı dondurdum.'],
      [N, 'Ekin korkuluğa yaslanıyor. Rüzgâr kısa saçlarını hiç kıpırdatmıyor; kısa saçın avantajı.'],
      ['ekin', 'Remzi Usta’nın fırını dokuz yaşımda okuduğum bir kitaptaki fırına benziyordu. Kapıya ilan asmıştı, “gece ustası aranıyor”. Girdim. Bir hafta sonra beni geçti dedi, inanma, yalan.']],
      ipucu: 'Ekin bunu ilk kez yüksek sesle söylüyor. Senin yüzün onun aynası.',
      choices: [
        { t: 'Bir şey deme. Elini korkulukta onun elinin yanına koy.', to: 'g2b', set: 'g2_el', guven: { ekin: +1 }, adim: 'o7_vapur.dinle' },
        { t: '“Neden kimseye söylemedin? Bana bile?”', to: 'g2b', set: 'g2_neden' },
        { t: '“Babanın fabrikası... Babanın da fırında çalıştığını biliyor muydun?”', to: 'g2b', set: 'g2_baba' }] },

    g2b: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], soru: 'Ekin’in iki haftası. Ne soracaksın?', lines: [
      [N, 'Ekin elini senin elinin üstüne kaydırıyor. Avucu nasırlı; hamurun nasırı. “Devam ediyorum” diyor.', 'g2_el'],
      ['ekin', 'Çünkü söyleseydim yalanım bir kişiye daha bulaşacaktı. Sen de yalan söyleyecektin. Babama, müdüre, herkese. Söyledin de zaten, değil mi?', 'g2_neden'],
      ['ekin', 'Ne? Babam mı? Hiç söylemedi. Ne zaman?', 'g2_baba'],
      [N, 'Ekin cevabı beklemeden denize dönüyor. Bir martı vapurla yarışıyor.', 'g2_baba'],
      ['ekin', 'Gittiğim gece fırına gittim. İki gece arka odada, un çuvallarının arasında uyudum. Üçüncü gece fırından yurdu aradım. Danışmayı.'],
      [N, 'Bir an anlamıyorsun: danışma, gece üç, Nurten Abla.'],
      ['ekin', 'Nurten Abla taksi tutup geldi. Beni Kuzguncuk’taki kız kardeşinin evine götürdü. Saniye Hanım. On yıldır kimseyle konuşmayan Saniye Hanım. Raporuna da yalnızca saati yazdı.']],
      ipucu: 'Bütün bu zaman boyunca bir kişi her şeyi biliyordu.',
      choices: [
        { t: '“Nurten Abla mı? Bana çay koyup çay koyup hiçbir şey demedi!”', to: 'g3', set: 'g2b_nurten', guven: { nurten: +1 } },
        { t: '“Saniye Hanım seninle konuşuyor mu?”', to: 'g3', set: 'g2b_saniye', guven: { ekin: +1 } },
        { t: 'Gül, ağlamaya yakın: “Herkes biliyormuş, bir ben bilmiyormuşum.”', to: 'g3', set: 'g2b_gul' }] },

    g3: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], soru: 'İhbarcıyı soracak mısın?', lines: [
      ['ekin', 'Demedi çünkü ben istedim. Nurten Abla bir kere söz verdi mi taş olur.', 'g2b_nurten'],
      ['ekin', 'Konuşuyor. Bana değil, Hamur’a benzeyen kedisine. Ama ben de dinliyorum. Akşamları bana çorba koyuyor, iki kâse. Biri hep fazla.', 'g2b_saniye'],
      ['ekin', 'Biliyordun aslında. Hep biliyordun. Sadece sormadın. Birinci madde.', 'g2b_gul'],
      [N, 'Karaköy yaklaşıyor. Ekin kapüşonunu indiriyor.'],
      ['ekin', 'Fısıltı Kutusu’na beni yazan kişiyi biliyorum. Bir sabah beşte fırına dünden kalan ekmek almaya geldi. Beni gördü, ben onu gördüm. Telefonunu indirdi. Korktu.'],
      ['ekin', 'Korkan birini yazmam. O beni yazdı, ben onu yazmayacağım. Bunu bil, yeter.'],
      [N, 'Sabah beşte bayat ekmek. Esenyurt’tan iki otobüs bir metrobüs. Pembe bir kılıf.', 'k6_su_sir_tut'],
      [N, 'Sabah beşte bayat ekmek. Grupta yazdığın mesaj. Pembe bir kılıf.', 'k6_su_gruba']],
      ipucu: 'Ekin bir ismi saklıyor. Onu söylemeye zorlarsan söylemez; ama seni de bir daha eskisi gibi görmez.',
      choices: [
        { t: '“Kim? Söyle Ekin. Hakkın bu.”', to: 'g3b', set: 'g3_zorla', guven: { ekin: -1 } },
        { t: '“Tamam. Bilmem gerekmiyor.”', to: 'g3b', set: 'g3_birak', guven: { ekin: +1 } },
        { t: '“Sanırım ben de biliyorum.”', to: 'g3b', set: 'g3_biliyorum' }] },

    g3b: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], soru: '“Babama” zarfına ne olacak?', lines: [
      ['ekin', 'Hayır. Yalvarsan da hayır. O ismi söylersem ben de Fısıltı olurum.', 'g3_zorla'],
      [N, 'Ekin başını sallıyor. “İşte bu yüzden sana yazdım” diyor.', 'g3_birak'],
      [N, 'Ekin sana bakıyor, uzun. “Biliyorsan da söyleme” diyor. “Bana söyleme. Kimseye söyleme. O kendi söyleyecek. Bir gün.”', 'g3_biliyorum'],
      ['ekin', 'Zarfı verdin mi?', 'k6_zarf_hemen'],
      [N, '“Verdim” diyorsun. “O sabah. Fırının kapısında. Üç kere okudu.” Ekin korkuluğu iki eliyle tutuyor.', 'k6_zarf_hemen'],
      ['ekin', 'Zarf sende mi hâlâ?', 'k6_zarf_sakla'],
      [N, 'Montunun iç cebinden çıkarıyorsun. Köşesi biraz ezilmiş; günlerdir kalbinin üstünde taşıyorsun.', 'k6_zarf_sakla']],
      ipucu: 'Bir zarf, bir baba ve bir iskele. Kim kime ne verecek?',
      choices: [
        { t: 'Zarfı Ekin’e geri ver: “Bunu sen vermelisin.”', to: 'g4', if: 'k6_zarf_sakla', set: 'g3b_geri', guven: { ekin: +1 } },
        { t: 'Zarfı cebine geri koy: “Ben veririm. Sen hazır olunca.”', to: 'g4', if: 'k6_zarf_sakla', set: 'g3b_tut' },
        { t: '“Ne yazdın ona?”', to: 'g4', if: 'k6_zarf_hemen', set: 'g3b_ne' },
        { t: '“Haydar Bey kızmadı. Bana öyle söyledi.”', to: 'g4', set: 'g3b_kizmadi', guven: { ekin: +1 } }] },

    g4: { set: 'vapur', mood: 'safak', on: ['ekin'], lines: [
      [N, 'Ekin zarfı alıyor, uzun süre bakıyor. Sonra çantasının iç gözüne koyuyor, fermuarı iki kere çekip açıyor, çekip kapatıyor.', 'g3b_geri'],
      [N, 'Ekin başını sallıyor. “Peki” diyor. “Sen ver. Ben arkanda dururum. Belki.”', 'g3b_tut'],
      ['ekin', 'Yalan söylediğimi. Utandığımı. Bir de, onu her pazar sekizi on geçe aradığımda sesinin bana iyi geldiğini.', 'g3b_ne'],
      [N, 'Ekin gözlerini kapatıyor. “Kızmadı mı?” diyor. “Bunu bekliyordum ama duymak başka.”', 'g3b_kizmadi'],
      [N, 'Karaköy’de inmeden aynı vapurla geri dönüyorsunuz. İçeri girerken bir dalga vapuru sallıyor; Ekin’in çantasının fermuarı açılıyor, içindekiler koltukların arasına dağılıyor.']],
      ipucu: 'Bir çantadan neler düşer? Ekin’in iki haftası.',
      oyun: { tur: 'ara', soru: 'Ekin’in çantasından düşenleri topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_sira', ad: 'Saksı yeşilliği', t: 'Saksıdaki yaprakların arasına kaktüs anahtarlık düşmüş. Arkasında minik harflerle: “Prof.”' },
          { yer: 'koridor', ad: 'Merdiven', t: 'Merdivenin basamağında dönüş bileti. Arkasına bir not yazılmış: “Söyle.”' },
          { yer: 'sag_sira', ad: 'Koltuklar', t: 'Koltuğun minderinde bir mandalina. Kabuğuna tükenmezle “S.H.” yazılmış. Saniye Hanım’ın.' },
          { yer: 'can', ad: 'Mor lamba', bos: true, t: 'Mor lambanın altında yalnızca bir martı tüyü var.' },
          { yer: 'saat', ad: 'Hoparlör', bos: true, t: 'Hoparlörden kaptanın sesi geliyor: “Kadıköy’e dönüyoruz.” Burada çantadan düşmüş bir şey yok.' }],
        sonucMetni: { tamam: 'Anahtarlık, bilet, mandalina. Ekin hepsini çantasına koyup mandalinayı ikiye bölüyor.', eksik: 'Vapur bir dalgaya daha biniyor. Kalanları Ekin topluyor.' } },
      choices: [
        { t: 'Ekin’in düşenlerini topladın.', to: 'g5', sonuc: 'tamam', set: 'g4_tam', adim: 'o7_vapur.cep' },
        { t: 'Birkaçını topladın.', to: 'g5', set: 'g4_yarim' }] },

    g5: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], soru: 'Sen kimi seçtin?', lines: [
      [N, 'Ekin mandalinanın yarısını sana veriyor. “S.H.” yazan kabuk ikinizin arasında, koltuğun üstünde.', 'g4_tam'],
      [N, 'Ekin dönüş biletini cebine koyuyor, arkasındaki “Söyle” yazısını sana göstermeden.'],
      ['ekin', 'Nurten Abla her akşam Saniye Hanım’ı arıyor, ben de duyuyorum. Bir radyocu var, bir de Sivaslı bir çocuk. İkisi de danışmaya inip seni soruyormuş.'],
      ['ekin', 'Benden dört gün sonra beni değil, seni sormaya başlamışlar. Nurten Abla bunu çok komik buluyor.'],
      [N, 'Ekin sana uzun uzun, rahat bir yüzle bakıyor; iki haftadır ilk kez.'],
      ['ekin', 'Sen kimi seçtin?']],
      ipucu: 'Ekin soruyor çünkü biri hep seni beklerken diğeri hep seni dinliyor. Bu cevap ikisine de ulaşacak.',
      choices: [
        { t: '“Sarp. Gece sesini dinlerken uyuyorum artık.”', to: 'g5b', set: 'k7_kalp_sarp', guven: { sarp: +1 },
          buyuk: 'Ekin’e Sarp’ı seçtiğini söyledin.' },
        { t: '“Ilgaz. Sekiz yıldır. Kendime bile söyleyemedim.”', to: 'g5b', set: 'k7_kalp_ilgaz', guven: { ilgaz: +1 },
          buyuk: 'Ekin’e Ilgaz’ı seçtiğini söyledin.' },
        { t: '“Kimseyi. Şu an bir oda arkadaşı seçtim, o kadar.”', to: 'g5b', set: 'k7_kalp_kimse', guven: { ekin: +1 },
          buyuk: 'Ekin’e kimseyi seçmediğini söyledin. Önce oda arkadaşını seçtin.' }] },

    g5b: { set: 'vapur_guverte', mood: 'safak', on: ['ekin'], lines: [
      ['ekin', 'Sarp. Ona iki yıl her gece şarkı istedim, sen bir ayda sesini dinlemeye başladın. Haksızlık. Ama iyi.', 'k7_kalp_sarp'],
      ['ekin', 'Sivaslı çocuk. Kaşında yara izi var, değil mi? Saniye Hanım’ın kapısına iki simit bırakmış biri geçen hafta. Ben onu tahmin ettim.', 'k7_kalp_ilgaz'],
      [N, 'Ekin gülüyor; ilk kez, sesli. “Oda arkadaşı” diyor. “Dördüncü madde gibi. Kısa ve zor.”', 'k7_kalp_kimse'],
      [N, 'Kadıköy iskelesi görünüyor. Ekin korkuluğa yaslanıp iskeleye bakıyor ve gülüşü yüzünde donuyor.'],
      [N, 'İskelenin ucunda, bir bankta, takım elbiseli bir adam martılara simit atıyor. Her simidi üçe bölerek.']],
      next: 'g6' },

    g6: { set: 'iskele', mood: 'safak', on: ['ekin', 'haydar'], soru: 'Ekin babasını görüyor. Ne yapacaksın?', lines: [
      [N, 'Vapur yanaşıyor. Halat atılıyor, iskele köprüsü iniyor. Ekin kımıldamıyor.'],
      ['ekin', 'Her sabah burada. Vardiyadan çıkınca yokuşun başından görüyorum. Üç metre. Bir kere bile yürüyemedim.'],
      [N, 'Haydar Bey başını kaldırmıyor. Vapurdan inenlere bakmıyor; martılara bakıyor. Kızını beklemiyor gibi; yalnızca beklenecek yerin burası olduğunu biliyor.'],
      [N, 'Ekin’in parmakları senin koluna geçiyor, sıkı. Arkanızdan yolcular inmeye başlıyor, siz yerinizden kıpırdamıyorsunuz.'],
      [N, 'Vapurun görevlisi “İnecek misiniz?” diye soruyor. Üç metre.']],
      ipucu: 'Bu sabah ya üç metre yürünecek ya da yürünmeyecek. Ne yaparsan Ekin hep hatırlayacak.',
      choices: [
        { t: 'Ekin’in elini bırak, sırtına dokun: “Git.”', to: 'g6b', set: 'k7_iskele_it', guven: { ekin: -1 },
          buyuk: 'Ekin’i iskelede babasına doğru ittin.' },
        { t: 'Elini sıkı tut: “Birlikte yürüyelim. Ben yanındayım.”', to: 'g6b', set: 'k7_iskele_birlikte', guven: { ekin: +1 },
          buyuk: 'İskelede Ekin’le birlikte, babasına kadar yürüdün.' },
        { t: '“Hazır değilsen yürüme. Arka taraftan çıkalım.”', to: 'g6b', set: 'k7_iskele_kacir', guven: { ekin: +1 },
          buyuk: 'Ekin’i iskelede babasından kaçırdın.' }] },

    g6b: { set: 'iskele', mood: 'safak', on: ['ekin', 'haydar?!k7_iskele_kacir'], lines: [
      [N, 'Ekin bir an sana bakıyor; bu bakış sana kızıyor ve teşekkür ediyor, ikisi aynı anda. Sonra koşuyor. Üç metre koşarak bir saniye sürüyor.', 'k7_iskele_it'],
      [N, 'Ekin’in eli elinin içinde. Bir adım, iki adım. Yedinci adımda Haydar Bey başını kaldırıyor. Sekizinci adımda Ekin duruyor ve Haydar Bey ayağa kalkıyor.', 'k7_iskele_birlikte'],
      [N, 'Arka kapıdan, kalabalığın içinden çıkıyorsunuz. Ekin bir kez bile dönüp bakmıyor. Haydar Bey simidinin son parçasını atıyor. Martı kapıyor.', 'k7_iskele_kacir'],
      ['haydar', 'Saçın kısa olmuş.', '!k7_iskele_kacir'],
      [N, 'Ekin ağlamaya başlıyor; sessizce, sonra sesli. Haydar Bey ellerini nereye koyacağını bilmiyor, sonra biliyor.', '!k7_iskele_kacir'],
      ['haydar', 'Kızmadım. Söylediler mi sana? Kızmadım.', '!k7_iskele_kacir'],
      [N, 'Ekin seni sokağın köşesinde bırakıyor. “Saniye Hanım bekler” diyor. “Teşekkür ederim. Bunu yaptığın için. Bir gün ben yürürüm. Kendim.”', 'k7_iskele_kacir']],
      next: 'g6c' },

    g6c: { set: 'iskele', on: ['haydar', 'ekin?!k7_iskele_kacir'], soru: 'Haydar Bey ve Ekin. Ne yapacaksın?', lines: [
      [N, 'Haydar Bey bir elini Ekin’in ensesine, kısa saçlarının üstüne koymuş. Martılar başlarının üstünde dönüyor.', '!k7_iskele_kacir'],
      [N, 'Montunun iç cebinde “Babama” yazan zarf duruyor.', 'g3b_tut'],
      [N, 'Zarf artık Ekin’in çantasında. Ne zaman çıkacağını o bilecek.', 'g3b_geri'],
      [N, 'Sokağın köşesinden iskeleye bakıyorsun. Haydar Bey hâlâ bankta, martılara simit atıyor. Fırının kepengi kalkıyor; Remzi Usta seni görüp elini kaldırıyor.', 'k7_iskele_kacir'],
      [N, 'Vapur iskeleden ayrılıyor, bir sonraki seferine.']],
      ipucu: 'Bazen yapılacak en iyi şey oradan ayrılmaktır. Bazen de son bir şeyi vermek.',
      choices: [
        { t: 'Zarfı çıkar, Haydar Bey’e uzat: “Ekin’den.”', to: 'g7hamur', if: 'g3b_tut', set: 'g6c_zarf', guven: { ekin: +1 } },
        { t: 'Sessizce iskeleden ayrıl. Onları yalnız bırak.', to: 'g7hamur', set: 'g6c_ayril', guven: { ekin: +1 } },
        { t: 'Remzi Usta’nın fırınına git, iki simit al, birini Ekin’e götür.', to: 'g7hamur', set: 'g6c_simit' }] },

    // Ek sahne (yan karakter, komik): Remzi Usta'nın kedisi Hamur kaçtı. Karşılığı g7'de, Sarp'ın yanında.
    g7hamur: { set: 'sokak', soru: 'Hamur kaçmış. Ne yapacaksın?', lines: [
      [N, 'Haydar Bey zarfı açmadan ceketinin cebine koyuyor. “Ekin’den” diye tekrarlıyor. Eli zarfın üstünde kalıyor.', 'g6c_zarf'],
      [N, 'İskeleden ayrılırken arkana bakmıyorsun. Martıların sesi sokağın sonuna kadar peşinden geliyor.', 'g6c_ayril'],
      [N, 'Fırından iki simit alıyorsun. Remzi Usta paranı almıyor. İskeleye döndüğünde birini Haydar Bey’in yanına, banka bırakıyorsun.', 'g6c_simit'],
      [N, 'Fırının önünde Remzi Usta’nın torununu görüyorsun; on iki yaşında, elinde boş bir mama kabı.'],
      [N, '“Hamur kaçtı” diyor. “Sabahki kalabalıkta kapı açık kaldı. Dedem fırını bırakamıyor, ben de bulamıyorum.”'],
      [N, 'Sokağın sonundaki balıkçı tezgâhının altında beyaz bir şey kıpırdıyor. Aynı anda telefonun titriyor; Sarp: “Çarşıdayım. Beş dakikan var mı?”']],
      ipucu: 'Fırının kedisi kalabalıktan kaçtı. Kalabalığı oraya getiren fotoğrafta sen vardın.',
      choices: [
        { t: 'Balıkçıya koş, tezgâhın altına eğil.', to: 'g7', set: 'g7_hamur_bul' },
        { t: 'Çocuğa tezgâhı göster, Sarp’a yetiş.', to: 'g7', set: 'g7_hamur_goster' },
        { t: 'Sarp’a “Geliyorum” yaz. Yürü.', to: 'g7', set: 'g7_hamur_birak' }] },

    g7: { set: 'sokak', on: ['sarp'], soru: 'Sarp’a ne diyeceksin?', lines: [
      [N, 'Hamur’u tezgâhın altından çekip çıkarıyorsun; pençesi koluna takılıyor. Balıkçı “Kedi de balık sever, ne yapacaksın” diye gülüyor.', 'g7_hamur_bul'],
      [N, 'Öğlen Kadıköy çarşısında Sarp’la karşılaşıyorsun. Elinde kuru temizlemeden yeni çıkmış, naylonlu bir ceket.'],
      [N, 'Sarp ceketi senden bir adım uzak tutuyor. “Neden balık kokuyorsun?” diyor, gülmemeye çalışarak.', 'g7_hamur_bul'],
      [N, 'Telefonuna Moda’dan bir mesaj düşüyor: “Buldum! Balıkçıdaymış.” Bir de kedi fotoğrafı.', 'g7_hamur_goster'],
      [N, 'Telefonuna Moda’dan bir mesaj düşüyor: “Hamur hâlâ yok.” Cevap yazamadan Sarp yanına geliyor.', 'g7_hamur_birak'],
      ['sarp', 'Babamın ofisinde toplantı var. Şubattaki iş. Bu ceketi giymem lazım. Dört kere kalmış biri olarak toplantıya giriyorum.'],
      [N, 'Ceketin naylonunu çıkarıyor. Elleri hafif titriyor. Kravatı boynunda gevşek, bağlanmamış.'],
      ['sarp', 'Kravat bağlamayı bilmiyorum. Babam hep bağlardı. Bugün kendisine sormak istemedim.']],
      ipucu: 'Sarp bugün bir toplantıya giriyor; ama aklı başka bir yerde.',
      choices: [
        { t: 'Kravatını bağla. Yavaş yavaş.', to: 'g7b', set: 'g7_kravat', guven: { sarp: +1 } },
        { t: '“Bağlama. Açık yaka git. Sen olarak git.”', to: 'g7b', set: 'g7_acik', guven: { sarp: +1 } },
        { t: '“Ekin’i gördüm. İyi.”', to: 'g7b', set: 'g7_ekin' }] },

    g7b: { set: 'sokak', on: ['sarp'], lines: [
      [N, 'Kravatı bağlarken ellerin onun boğazının hemen altında. Sarp nefesini tutuyor. Düğüm biraz yamuk oluyor; Sarp aynaya bakmadan “Mükemmel” diyor.', 'g7_kravat'],
      [N, 'Sarp kravatı çıkarıp cebine sokuyor. Gömleğin ilk düğmesini açıyor. “Sen olarak” diye tekrarlıyor. “Bunu radyoda çalarım.”', 'g7_acik'],
      ['sarp', 'Gördün mü? İyi mi? Saçlarını kesmiş mi? Biliyordum keser.', 'g7_ekin'],
      [N, 'Sarp gitmeden yanağına çok hızlı bir öpücük konduruyor; o kadar hızlı ki gerçekten oldu mu emin olamıyorsun.', 'k7_kalp_sarp'],
      [N, 'Sarp kalabalığın içinde kayboluyor. Telefonun titriyor; Nurten Abla.']],
      next: 'g8' },

    g8: { set: 'sokak', on: ['nurten'], soru: 'Nurten Abla’ya ne diyeceksin?', lines: [
      ['nurten', 'Gördün onu. Biliyorum. Saniye aradı. Saniye bana on yıldır ilk kez telefon açtı, biliyor musun? Sırf “geldi, gitti, iyi” demek için.'],
      [N, 'Nurten Abla’nın sesi titriyor. Camın arkasındaki Nurten Abla değil bu.'],
      ['nurten', 'Bana kızgın mısın? Sana çay koyup sustum. İki hafta.']],
      ipucu: 'Nurten Abla on iki yıldır bu kapının bekçisi. İlk kez birinin onu affetmesini istiyor.',
      choices: [
        { t: '“Kızgın değilim Abla. Teşekkür ederim.”', to: 'g9', set: 'g8_tesekkur', guven: { nurten: +1 } },
        { t: '“Biraz kızgınım. Ama çay iyiydi.”', to: 'g9', set: 'g8_kizgin' },
        { t: '“Saniye Hanım’a bir gün çorba götürebilir miyim?”', to: 'g9', set: 'g8_saniye', guven: { nurten: +1 } }] },

    g9: { set: 'iskele', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
      [N, 'Nurten Abla gülüyor, burnunu çekerek. “Çay iyidir” diyor. “Gel bu akşam. Bir bardak daha.”', 'g8_kizgin'],
      [N, 'Nurten Abla bir süre susuyor. “Götür” diyor sonra. “Kapıyı açmaz. Ama kâse ertesi hafta yıkanmış olur.”', 'g8_saniye'],
      [N, 'Akşam rıhtımda Ilgaz’la buluşuyorsunuz. Elinde iki karton bardak salep, üstlerine tarçın serpilmiş.'],
      ['ilgaz', 'Barış odaya gelmiş. Ben yokken. Eşyalarını almış. Masama yeni bir şarj aleti bırakmış. Bir de not.'],
      [N, 'Not: “Şarj aleti için. Diğer her şey için de borçluyum. B.”'],
      ['ilgaz', 'Diğer her şey ne? Ben artık soru sormaktan korkuyorum.'],
      [N, 'Ilgaz sana daha yakın duruyor; kutudan beri aranızda duran ince cam yok gibi. Ya da en azından bu gece yok.', 'k5_kutu_ac'],
      [N, 'Ilgaz kolundaki kırmızı çizgiyi görüyor. “Kedi mi?” diyor. Sen anlatırken ilk kez bu akşam gülüyor; Hamur’un balıkçıdaki hâlini iki kere anlattırıyor.', 'g7_hamur_bul'],
      [N, 'Ilgaz telefonunu gösteriyor: balıkçıdaki Hamur’un fotoğrafı ona da gelmiş. Remzi Usta’nın torunu bütün Moda’ya yollamış, altına “Bulundu!!” yazarak.', 'g7_hamur_goster'],
      [N, 'Ilgaz salebi uzatıyor. Kendi bardağını bir kere bile içmemiş; ellerini ısıtmak için tutuyor.']],
      ipucu: 'Ilgaz korkuyor ve bunu ilk kez söylüyor.',
      choices: [
        { t: 'Ilgaz’ın soğuk elini kendi bardağının etrafına al.', to: 'g9b', set: 'g9_el', guven: { ilgaz: +1 } },
        { t: '“Soru sormaktan korkma. Ben cevap vermekten korkmuyorum.”', to: 'g9b', set: 'g9_soru', guven: { ilgaz: +1 } },
        { t: '“Barış yarın döner. Konuşursunuz.”', to: 'g9b', set: 'g9_baris' }] },

    g9b: { set: 'iskele', on: ['ilgaz'], lines: [
      [N, 'Ilgaz’ın elleri buz gibi. Bardağın etrafında, senin ellerinin arasında yavaş yavaş ısınıyor. Hiçbiriniz salebi içmiyor.', 'g9_el'],
      ['ilgaz', 'Peki. Sana bir şey sorayım o zaman. Ama bugün değil. Bir gün. Söz mü?', 'g9_soru'],
      ['ilgaz', 'Döner. Barış hep döner. Ama bu sefer ben kapıyı açar mıyım, bilmiyorum.', 'g9_baris'],
      [N, 'Ilgaz’ın omzu omzuna değiyor. Ekin’e vapurda söylediğin isim aklında; Ilgaz’ın bilmediği tek şey o.', 'k7_kalp_ilgaz'],
      [N, 'Rıhtımın ışıkları yanıyor. Martılar uyumaya çekiliyor.']],
      next: 'g9h' },

    // Ek sahne (iskele kararının karşılığı): Haydar Bey'in gece mesajı. Karşılığı g11'de, pansiyonun telefonunda.
    g9h: { set: 'iskele', mood: 'gece', soru: 'Haydar Bey’e ne yapacaksın?', lines: [
      [N, 'Rıhtımdan kalkarken telefonun titriyor. Haydar Bey yazmış; harfleri tek parmakla, tek tek basılmış.'],
      [N, '“Koştu bana evladım. Sen mi ittin? İttiysen Allah razı olsun.”', 'k7_iskele_it'],
      [N, '“Sekiz adım. Saydım. Yanında sen vardın. Allah razı olsun.”', 'k7_iskele_birlikte'],
      [N, '“Bugün de gelmedi. Yarın yine iskeleye çıkacağım. Simit aldım.”', 'k7_iskele_kacir'],
      [N, 'Mesajın altında “yazıyor” bir görünüp bir kayboluyor. İskelenin arkasında, pansiyonun ikinci katında tek bir pencere yanıyor.']],
      ipucu: 'Haydar Bey bu gece uyumayacak. Ona bıraktığın son şey, sabaha kadar elinde kalabilir.',
      choices: [
        { t: 'Ara. Sesini duy.', to: 'g9c', set: 'g7_haydar_ara' },
        { t: 'Profesör’ün fotoğrafını yolla: “Ekin’in kaktüsü. İyi geceler.”', to: 'g9c', set: 'g7_haydar_foto' },
        { t: 'Yaz: “Uyuyun Haydar Bey. Yarın konuşuruz.”', to: 'g9c', set: 'g7_haydar_uyu' }] },

    g9c: { set: 'apartman', mood: 'gece', on: ['nurten'], soru: 'Nurten Abla’ya ne diyeceksin?', lines: [
      [N, 'Gece yarısına doğru yurda dönüyorsun. Nurten Abla danışmada, bulmacası önünde. Bu sefer camı sonuna kadar açık.'],
      ['nurten', 'Gel. Sana bir şey vereceğim. Ekin vermemi istedi, bu sabah Saniye aradığında.'],
      [N, 'Avucuna bir anahtar bırakıyor. Etiketinde 214 yazıyor. Ekin’in anahtarı.'],
      ['nurten', 'Hiç kaybolmamıştı. İlk gün sana “kaybettim” demiş. Kapıyı açık bırakmak için. Sen gelince kapı kapalı olmasın diye.'],
      [N, 'Anahtar avucunda ılık. Bir aydır o kapının neden hep açık olduğunu düşünmemiştin.'],
      ['nurten', 'Sekiz harf. Bir yere ait olmak. Aklıma gelmiyor.']],
      ipucu: 'Nurten Abla bulmacada takıldı. Belki doğru kelime sende.',
      choices: [
        { t: '“Yerleşik, Abla. Sekiz harf.”', to: 'g10', set: 'g9c_yerlesik', guven: { nurten: +1 } },
        { t: '“Bilmiyorum Abla. Ama anahtar için teşekkürler.”', to: 'g10', set: 'g9c_bilmem' },
        { t: 'Anahtarı göğsüne bastır. “Ev” de, bir şey sorma.', to: 'g10', set: 'g9c_ev', guven: { nurten: +1 } }] },

    g10: { set: 'oda', mood: 'gece', soru: 'Bu gönderiye ne yapacaksın?', lines: [
      [N, 'Nurten Abla saymaya başlıyor, parmaklarıyla. “Sekiz” diyor. “Sığıyor.” Bu sefer silmiyor.', 'g9c_yerlesik'],
      [N, 'Nurten Abla “Ev üç harf” diyor. “Ama olsun.” Kalemi bırakıp sana bakıyor; gözleri dolu.', 'g9c_ev'],
      [N, 'Gece üçü on yedi geçe. 214’te telefonun titriyor.'],
      [N, 'Fısıltı Kutusu: Haydar Bey’in köy gazetesindeki kupürünün fotoğrafı. “Köyümüzün Gururuna Tam Burs.” Altında: “Bursun gururu okumuyor. Herkes biliyor, babası hariç herkes. Babası bu hafta Kadıköy’de, iskelenin arkasındaki bir pansiyonda. Herkez bilsin.”'],
      [N, 'Bu gönderide bir tuhaflık var. “Düzenlendi” yazmıyor. Cümleler sakin, telaşsız. Ve içinde “herkes” iki kez geçiyor, ikisi de doğru yazılmış. Yalnızca son satırda “Herkez” var.'],
      [N, 'Yorumlarda biri köyün adını yazmış. Biri Haydar Bey’in pansiyonunun fotoğrafını koymuş.']],
      ipucu: 'Bu gönderiyi iki kişi yazmış gibi. Biri sakin, biri telaşlı.',
      choices: [
        { t: 'Haydar Bey’i ara. Gece de olsa.', to: 'g11', set: 'g10_haydar', guven: { ekin: +1 } },
        { t: 'Barış’a yaz: “Bunu sen yazmadın. Ama attın. Kim yazdı?”', to: 'g11', set: 'g10_baris', guven: { baris: +1 } },
        { t: 'Gönderinin ekran görüntüsünü al, Ilgaz’a at: “İki kişi yazmış.”', to: 'g11', set: 'g10_ilgaz', guven: { ilgaz: +1 } }] },

    g11: { set: 'oda', mood: 'gece', son: true, lines: [
      [N, 'Haydar Bey açmıyor. Bir kez daha arıyorsun. Kapalı değil; çalıyor, çalıyor.', 'g10_haydar'],
      [N, 'Mesaj gidiyor, bir dakika sonra “görüldü” oluyor. Barış yazıyor... siliyor... yazıyor. Sonra hiçbir şey.', 'g10_baris'],
      [N, 'Ilgaz bir dakika içinde cevap veriyor: “Gördüm. Ben de fark ettim. Uyuma, sabah konuşalım.”', 'g10_ilgaz'],
      [N, 'Saat dördü otuz bir geçe telefonun çalıyor. Bilmediğin bir sabit hat.'],
      [N, '“Huzur Pansiyon’dan arıyorum. Haydar Bey’in yakını mısınız? Numaranız ceketinin cebinden çıktı.”'],
      [N, '“Haydar Bey merdivende düştü. Telefonunu elinden bırakmıyordu. Ambulans geldi, götürüyorlar.”'],
      [N, '“Ekranında bir kaktüs fotoğrafı açıktı” diyor görevli. “Sizin yolladığınız.”', 'g7_haydar_foto'],
      [N, '“Son konuştuğu siz olmuşsunuz” diyor görevli. “Gece yarısı, dört dakika.”', 'g7_haydar_ara'],
      [N, '“Telefonunda yarım bir mesaj var size” diyor görevli. “Uyuyamadım evladım, yazıyor. Gönderememiş.”', 'g7_haydar_uyu']],
      gelecek: 'Bir ambulans iskelenin arkasından çıkıyor. Ekin’in haberi yok.' }
  }
};
