import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 7: "Gömülü Fikirler"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k7_tolga_kabul / k7_tolga_oyna / k7_tolga_ret   Tolga'nın Parlak teklifi
//   k7_mektup_soyle / k7_mektup_sakla               Annenin kırk bir yıllık sırrı: babana söylemek ya da saklamak
// Önceki bölümlerden okunanlar: k6_kupa_*, k6_defne_kefil / k6_defne_sus, k5_kaan_sir_tut / k5_kaan_sir_soyle, k2_kpss_basvur, delil_kupa.
// Delil: gazoz (g0b, Mezarlık'ta Tolga'nın eski kâğıdı).
// Mini oyunlar: g2 süreli karar · g7kanit annene göster (kanıt).

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Kupa fotoğrafını Kaan’a gönderdin.', 'k6_kupa_kaan'],
    ['Kupa fotoğrafını Tolga’ya gösterdin. “Evimde çay içmek yasak mı?” dedi.', 'k6_kupa_tolga'],
    ['Kupa fotoğrafını kimseye göstermedin; telefonunda duruyor.', 'k6_kupa_sakla'],
    ['Defne için kefil oldun. Klavyende sarı bir not var: “Borç.”', 'k6_defne_kefil'],
    ['Mavi dosya Defne’nin çekmecesinden çıktı ve Defne bir haftalığına evine gönderildi.', 'k6_defne_sus'],
    ['Kaan gece Mezarlık’ı açacağını yazdı.']],
  gorevler: [
    { id: 'i7_mezar', ad: 'Gömülü fikirler', alt: 'Mezarlık’ın dibinde on yıllık kâğıtlar var. Bir de yeni bir teklif.',
      adimlar: [{ id: 'mezar', ad: 'Mezarlık’ı aç' }, { id: 'nurten', ad: 'Nurten Abla’nın şüphesini dinle' }, { id: 'eczane', ad: 'Moda’daki eczaneye git' }, { id: 'anne', ad: 'Annene bu işin senin olduğunu göster' }], gerek: 3,
      odul: { not: 'Kimse senin yerine bir şeyi çözmüyor. Ama artık yalnız değilsin.' } }],
  nodes: {
    g7soguk: { set: 'ofis', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on bir. Bir çekmece halının ortasında, ters çevrilmiş. Yüzlerce kâğıt etrafa saçılmış.'],
      [N, 'Bir el kurşun kalemle yazılmış eski bir kâğıdı tutuyor. Kâğıt titriyor. Ya da el.']],
      next: 'g0' },

    g0: { set: 'ofis', mood: 'gece', bolum: 'Bölüm 7 · Gömülü Fikirler', on: ['kaan'], adim: 'i7_mezar.mezar', lines: [
      [N, 'Pazartesi gecesi. Kaan Mezarlık’ı halıya boşaltmış. Kâğıtları üç yığına ayırıyor: stajyerlerinki, ekibinki, bir de en dipten çıkan, üstünde “K.” yazan sararmış bir zarf.'],
      ['kaan', 'On yıldır biriktiriyorum. Hiç böyle açmamıştım.'],
      [N, 'Brif yazıcının üstünden inip kâğıtların arasında dolaşmaya başlıyor. Kaan onu kovmuyor.'],
      ['kaan', 'Nereden başlayalım?']],
      ipucu: 'Her yığının bir geçmişi var. Hangisini açtığın, bu gece ne öğreneceğini belirler.',
      choices: [
        { t: 'Ekibin yığını. Tolga’nın kâğıtları.', to: 'g0b', set: 'mezar_tolga', delil: 'gazoz' },
        { t: 'Stajyerlerin yığını.', to: 'g0b', set: 'mezar_sen', guven: { kaan: +1 } },
        { t: 'En dipteki “K.” zarfı.', to: 'g0b', set: 'mezar_kaan', guven: { kaan: +1 } }] },

    g0b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Tolga’nın kâğıtları arasından geçen marttan bir tane çıkıyor. Bir maden suyu markası için: “Her yudum bir mola.” Kaan’ın kırmızı kalemiyle: “Satmaz.”', 'mezar_tolga'],
      ['kaan', 'O müşteriyi kaybettik. Üç ay sonra Parlak bir gazoz reklamı yaptı. Aynı cümle. Kimse bağlamadı.', 'mezar_tolga'],
      [N, 'Her stajyer kâğıdının arkasında Kaan’ın kurşun kalemle yazdığı birkaç kelime var: “Üçüncü fikri bekle.” Ağlayarak çıkan stajyerinkinde: “Ama ben alırdım.”', 'mezar_sen'],
      ['kaan', 'Kimseye göstermedim. Önlerine kırmızısını koydum, arkasına bunu yazdım. Saçma.', 'mezar_sen'],
      [N, 'Zarfın içinden on yıl önceki bir stajyer kâğıdı çıkıyor. Kaan’ın el yazısı: “Çay bekler. Sen de bekle.” Üstüne yeşil mürekkeple: “Bana satamadın. S.”', 'mezar_kaan'],
      ['kaan', 'O cümleyi Selma Hanım’dan aldım. Arkasını çevir.', 'mezar_kaan'],
      [N, 'Kâğıdın arkasında yine yeşil mürekkep: “Fikir iyi. Sen henüz değil. Bekle.”', 'mezar_kaan'],
      [N, 'Saat gece yarısına yaklaşıyor. Kaan halıda, kâğıtların ortasında oturuyor; gözlüğünü çıkarmış, ilk kez yorgun görünüyor.'],
      ['kaan', 'İlk gün senin kâğıdını çizerken elim titredi. Bunu bilmeni istedim.']],
      ipucu: 'Kaan bu gece hiç olmadığı kadar açık. Bunu nasıl karşıladığın, ikinizin arasındaki mesafeyi değiştirir.',
      choices: [
        { t: 'Yanına otur. Omzunu omzuna yasla.', to: 'g0c', set: 'gece_yasla', guven: { kaan: +1 } },
        { t: '“Benimki de titredi. Kalemi tutarken.”', to: 'g0c', set: 'gece_soz' },
        { t: '“Geç oldu Kaan. Yarın konuşuruz.”', to: 'g0c', set: 'gece_ayril', guven: { kaan: -1 } }] },

    g0c: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Bir süre böyle oturuyorsunuz. Brif kucağına çıkıyor, sekiz yıldır kimsenin kucağına çıkmayan kedi. Kaan gülüyor, sesini çıkarmadan.', 'gece_yasla'],
      [N, 'Kaan sana bakıyor. “Biliyorum” diyor. “Kâğıdın köşesi kırışıktı.”', 'gece_soz'],
      [N, 'Kaan başını sallayıp kâğıtları toplamaya başlıyor. “Haklısın” diyor. Sesi biraz kısık.', 'gece_ayril'],
      [N, 'Çıkarken Kaan Tolga’nın masasının önünde duruyor. Çekmece kilitli. Kaan anahtar deliğine bakıyor, sonra sana.'],
      ['kaan', 'Yarın sabah erken geleceğim.', 'k6_kupa_kaan'],
      [N, 'Kaan başını sallayıp ışığı kapatıyor.', '!k6_kupa_kaan']],
      next: 'g2' },

    g2: { set: 'ofis', on: ['selma', 'kaan', 'tolga', 'nurten'], lines: [
      [N, 'Salı sabahı, saat dokuz. Ofise girdiğinde herkes ayakta.'],
      [N, 'Kaan Tolga’nın masasının başında, çekmece açık. Selma Hanım kapıda. Tolga onun arkasında, elinde simit poşeti, yüzü kıpkırmızı.', 'k6_kupa_kaan'],
      ['tolga', 'Benim çekmecemi mi karıştırıyorsun Kaan? On dört yıllık arkadaşın çekmecesini?', 'k6_kupa_kaan'],
      [N, 'Kaan Selma Hanım’ın odasından çıkıyor. Arkasından Selma Hanım. Kaan’ın yüzünde dün geceden hiçbir şey kalmamış.', '!k6_kupa_kaan'],
      ['selma', 'Kaan dün bana Cem Parlak’ın teklifini anlattı. Teklif açıkken bu dosyada duramaz.', 'k5_kaan_sir_soyle'],
      ['selma', 'Cem Parlak dün beni aradı. Kaan’a bir teklif yaptığını, teklifin açık olduğunu söyledi. Kaan bana söylememişti.', 'k5_kaan_sir_tut'],
      [N, 'Kaan bir an sana bakıyor. O bakışta bir soru var: sen mi söyledin?', 'k5_kaan_sir_tut'],
      ['selma', 'Kaan iki hafta izinde. Benim kararım. Herkes işine.']],
      sure: 8,
      ipucu: 'Bu ofiste bir karar verildi. Senin o anda ne yaptığın, Kaan’ın gözünde kalacak.',
      choices: [
        { t: '“Selma Hanım, Kaan’ın suçu yok.”', to: 'g2b', set: 'kaan_savun', guven: { kaan: +1 } },
        { t: 'Kaan’ın yanına git, çantasını taşı.', to: 'g2b', set: 'kaan_cik', guven: { kaan: +1 } },
        { t: 'Bir şey diyemiyorsun.', to: 'g2b', set: 'kaan_sus', varsayilan: true }] },

    g2b: { set: 'ofis', on: ['selma', 'kaan', 'nurten'], lines: [
      [N, 'Selma Hanım sana bakıyor. “Biliyorum” diyor. “Suçlu değil. Ama şu an bu dosyada da olmamalı.”', 'kaan_savun'],
      [N, 'Kaan’ın çantasını alıp merdivenin başına kadar taşıyorsun. Kaan çantayı alırken “Ben söylemedim” diyor, “sen de söylemedin, biliyorum.”', 'kaan_cik'],
      [N, 'Kaan merdivenden iniyor. Seksen altı basamağı tek başına. Kimse arkasından bakmıyor; herkes bakıyor.', 'kaan_sus'],
      [N, 'Öğleden sonra Selma Hanım seni odasına çağırıyor. Fesleğenin yaprakları sararmış.'],
      ['selma', 'On yıl önce Tolga’yı Parlak’tan ben geri çağırdım. Utanıyordu. Bunu bilmen gerek.'],
      ['selma', 'Final günü Feride Hanım bir isim duymaya gelecek. Ya o ismi sen söylersin ya ben. Ben söylersem yanılmam, çünkü kanıtsız söylemem.'],
      [N, 'Selma Hanım masasındaki kalemliğe bakıyor. İçinde Kaan’ın kırmızı keçeli kalemi var. Kaan’a geri vermemiş.'],
      ['selma', 'Bu kalemi bir süre sen sakla. Finalden sonra sahibine verirsin. Ya da vermezsin.']],
      ipucu: 'Selma Hanım sana Kaan’ın kalemini uzatıyor. Onu nasıl aldığın, Selma Hanım’ın aklında kalacak.',
      choices: [
        { t: 'Kalemi al. “Finalden sonra veririm.”', to: 'g3', set: 'kalem_al', guven: { kaan: +1 } },
        { t: '“Bunu Kaan’a şimdi götürsem?”', to: 'g3', set: 'kalem_simdi' },
        { t: '“Bu kalem sizde kalsın Selma Hanım.”', to: 'g3', set: 'kalem_selma' }] },

    g3: { set: 'ofis', on: ['selma'], lines: [
      [N, 'Kalemi ceketinin iç cebine koyuyorsun. Kapağı dişlerden ezik, Kaan’ın on yıllık alışkanlığı.', 'kalem_al'],
      ['selma', 'Şimdi götürürsen yeniden yazmaya başlar. İki hafta yazmasın. Bekleyecek.', 'kalem_simdi'],
      [N, 'Selma Hanım kalemi kalemliğe geri koyuyor. “Peki” diyor. “Ama sahibi sorarsa nerede olduğunu sen söyle.”', 'kalem_selma'],
      [N, 'Akşamüstü Galata Köprüsü’nde Kaan’ı görüyorsun. Tolga’yla korkuluğun önünde duruyorlar. Kaan bir kâğıt uzatıyor; sunumun şifresi.'],
      [N, 'Tolga kâğıdı alıp cebine koyuyor, Kaan’ın omzuna vuruyor. Kaan omzunu çekmiyor, ama yüzü taş gibi. Sonra ikisi ters yönlere yürüyor.'],
      [N, 'Kaan seni görüyor. Yanına gelmiyor, yalnızca bir kez başını sallıyor.']],
      next: 'g4' },

    g4: { set: 'ofis', on: ['nurten'], adim: 'i7_mezar.nurten', lines: [
      [N, 'Nurten Abla öğle arası örgüsünü bırakıp seni mutfağa çekiyor. Çaydanlığın altını kısıyor ki sesi bastırsın.'],
      ['nurten', 'Ben bir şey demiyorum ama Tolga geçen ay avans istedi. Selma Hanım vermedi. Bir hafta sonra hesabına dışarıdan para yattı. Ben maaş dökümünden gördüm.'],
      ['nurten', 'Dün de bana kurdeleli bir şekerci kutusu getirdi. Yirmi altı yılda ilk kez.'],
      [N, 'Nurten Abla çekmecesinin anahtarını artık yeleğinin cebinde değil, boynundaki zincirde taşıyor.']],
      ipucu: 'Nurten Abla korkuyor. Ona ne dediğin, final günü yanında durup durmayacağını belirler.',
      choices: [
        { t: '“Kutuyu açma Nurten Abla. Bana ver.”', to: 'g4b', set: 'nurten_kutu' },
        { t: '“Selma Hanım’a söyle. Ben de yanında olurum.”', to: 'g4b', set: 'nurten_selmaya' },
        { t: '“Kimseye söyleme. Ben hallederim.”', to: 'g4b', set: 'nurten_ben' }] },

    g4b: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      [N, 'Nurten Abla kutuyu çekmecesinden çıkarıp sana veriyor. Kurdeleyi çözmüyorsun; kutu senin masanın altına gidiyor.', 'nurten_kutu'],
      ['nurten', 'Selma Hanım biliyor zaten. Ben ona her şeyi söylerim, sonunda.', 'nurten_selmaya'],
      ['nurten', 'Sen mi halledeceksin evladım? Sen daha deneme süresindesin.', 'nurten_ben'],
      [N, 'Mutfağın kapısında Tolga beliriyor, elinde kupası. Kupayı yıkayıp kurulamaya başlıyor; her şeyi duymuş olabilir, hiçbir şeyi duymamış da olabilir.'],
      ['tolga', 'Çırak, öğlen bana müsait misin? Karaköy’de bir balıkçı var. Ben ısmarlıyorum.']],
      next: 'g5' },

    g5: { set: 'sokak', on: ['tolga'], lines: [
      [N, 'Karaköy’de küçük bir balıkçı. Tolga denize bakan masaya oturuyor, iki levrek söylüyor, sana sormadan. Rakı yok, öğle vakti.'],
      ['tolga', 'Finalden sonra Parlak’a geçiyorum. Kreatif direktör olarak. Cem on yıl bekledi, ben de bekledim.'],
      ['tolga', 'Seni de götürmek istiyorum. Çırak olarak, kadrolu. İki kat maaş. Deneme süresi falan yok.'],
      [N, 'Tolga cebinden bir kartvizit çıkarıp masaya koyuyor. Cem Parlak. Arkasına kalemle bir telefon numarası yazılmış.'],
      ['tolga', 'O fotoğrafı unut çırak. Bir kupa bir şey kanıtlamaz. Bu teklif ama gerçek.', 'k6_kupa_tolga'],
      ['tolga', 'Benden bir tek şey istiyor Cem. Finalde hangi sürüm son olacak, onu bilmek. Sen bilirsin.', 'k6_kupa_tolga'],
      [N, 'Tolga levreğin kılçığını ayıklarken elleri titremiyor. Ama kartvizite bakmıyor.']],
      ipucu: 'İki kat maaş, kadro, deneme yok. Ve bir de istenen şey. Bu masada verdiğin cevap, final günü nerede oturacağını belirler.',
      choices: [
        { t: 'Kartviziti cebine koy. “Düşünüyorum değil abi. Geliyorum.”', to: 'g5b', set: 'k7_tolga_kabul',
          buyuk: 'Tolga’nın teklifini kabul ettin. Cem Parlak’ın numarası cebinde.' },
        { t: 'Kartviziti al. “Düşüneceğim.” Gözünü Tolga’dan ayırma.', to: 'g5b', set: 'k7_tolga_oyna', guven: { kaan: +1 },
          buyuk: 'Tolga’ya düşünüyormuş gibi yaptın. Artık sana bir şey soracak.' },
        { t: 'Kartviziti ona geri it. “Hayır abi.”', to: 'g5b', set: 'k7_tolga_ret',
          buyuk: 'Tolga’nın teklifini geri çevirdin. Kartvizit masada kaldı.' }] },

    g5b: { set: 'sokak', on: ['tolga'], lines: [
      [N, 'Tolga gülümsüyor, ilk kez rahatlamış gibi. “Bilirdim” diyor. “Sen de benim gibisin. Hızlı olan kazanır.”', 'k7_tolga_kabul'],
      ['tolga', 'Kimseye söyleme. Finalden sonra birlikte gideriz. Elif’in okulu, senin kadron. Herkes kazanır.', 'k7_tolga_kabul'],
      [N, 'Tolga başını sallıyor. “Düşün” diyor. “Ama çok düşünme. Bir de bana bir şey söyle: final sunumunun son hâli kimde?”', 'k7_tolga_oyna'],
      [N, 'Tolga kartvizite bakıyor, almıyor. Garsona hesabı işaret ediyor.', 'k7_tolga_ret'],
      ['tolga', 'Saygı duyarım. Ben senin yaşında hayır diyemedim. Elif’e de söyleme, kızar bana.', 'k7_tolga_ret'],
      [N, 'Elif. Tolga yeğenim demedi bu sefer. Kendisi de fark etmedi.'],
      [N, 'Ofise dönerken Köşe Kahve’nin önünde Arda’yı görüyorsun. Kafenin önündeki tabureye oturmuş, önlüğü dizinde, katlanmış.']],
      next: 'g6' },

    g6: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda’nın yanında bir koli var. İçinde çizim defterleri, kalemler, bir de Fermuar’ın mama kabı.'],
      ['arda', 'Parlak beni attı. Kaynak_K klasörüne giriş kaydım çıkmış. Bir de kafe sahibine haber vermişler, burası da Parlak’ın müşterisiymiş. Kafe de çıkarıyor.', 'delil_kupa'],
      ['arda', 'Parlak’ın işini bıraktım. Kafe sahibi de duymuş, Parlak’ın kahvecisiymiş burası. Ay sonuna kadar buradayım.', '!delil_kupa'],
      [N, 'Arda kulağının arkasındaki kalemi alıp kolinin üstüne bir tilki çiziyor. Bu sefer tilki kulaklarını aşağı indirmiş.'],
      ['arda', 'Kafenin arkasında boş bir dükkân var. Eskiden terziymiş. Bazen orayı düşünüyorum. Kahve ve çizim. Saçma.']],
      ipucu: 'Arda işini kaybetti. Bir kısmı senin yüzünden olabilir. Ona ne söylediğin, onunla kalan bağı belirler.',
      choices: [
        { t: '“Benim yüzümden. Özür dilerim Arda.”', to: 'g6b', set: 'arda_ozur', guven: { arda: +1 } },
        { t: '“Saçma değil. O dükkânı birlikte görelim.”', to: 'g6b', set: 'arda_dukkan', guven: { arda: +1 } },
        { t: '“Bir iş bulursun. Sen iyisin.”', to: 'g6b', set: 'arda_teselli' }] },

    g6b: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'Senin yüzünden değil. Ben girdim. Ama özür dilediğin için sağ ol, alışık değilim.', 'arda_ozur'],
      [N, 'Arda bir an şaşırıyor, sonra kolinin üstündeki tilkinin kulaklarını yukarı çeviriyor. “Yarın akşam” diyor. “Anahtarı kafe sahibinden alırım.”', 'arda_dukkan'],
      [N, 'Arda başını sallıyor. “İyiyim” diyor. “Hep iyiyim. Sorun da bu zaten.”', 'arda_teselli'],
      [N, 'Telefonun titriyor. Defne: “Moda’ya gelebilir misin? Babamın eczanesi. Bir şey göstermem lazım.”']],
      next: 'g7' },

    g7: { set: 'sokak', on: ['defne'], adim: 'i7_mezar.eczane', lines: [
      [N, 'Moda’da, deniz kenarına inen bir yokuşta küçük bir eczane. Vitrinde yeşil bir haç. Defne beyaz önlükle tezgâhın arkasında; baban burada değil, ilaç deposuna gitmiş.'],
      [N, 'Defne bir haftadır burada. Evine gönderildiğinden beri babasının eczanesinde çalışıyor.', 'k6_defne_sus'],
      [N, 'Defne öğle arası buraya babasına yardıma geliyormuş. Selma Hanım’a da söylemiş.', 'k6_defne_kefil'],
      ['defne', 'Babam reçetelere küçük işaretler koyar. Her kopyaya farklı. Biri sahte reçete getirirse hangi kopyadan çıktığını bilir.'],
      ['defne', 'Biz de bunu yapabiliriz. Final sunumunun son karesini dört farklı yaparız. Herkese başka bir tane veririz. Parlak hangisini gösterirse, onu kim aldıysa o.'],
      [N, 'Defne bir reçete gösteriyor. Köşesinde, neredeyse görünmeyen bir nokta var.'],
      ['defne', 'Buna kanarya derler. Madende kanarya susarsa gaz var demektir.']],
      ipucu: 'Defne bir tuzak öneriyor. Ona nasıl cevap verdiğin, bu planın kimin planı olacağını belirler.',
      choices: [
        { t: '“Yapalım. Ama sürümleri ben dağıtırım.”', to: 'g7b', set: 'kanarya_ben' },
        { t: '“Yapalım. Birlikte.”', to: 'g7b', set: 'kanarya_birlikte', guven: { defne: +1 } },
        { t: '“Önce bir düşüneyim Defne.”', to: 'g7b', set: 'kanarya_dusun' }] },

    g7b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Defne başını sallıyor. “Senin elinden çıksın” diyor. “Benim adım zaten bir çekmeceden çıktı.”', 'kanarya_ben'],
      [N, 'Defne reçeteyi kapatıp sana bir yapışkan not uzatıyor. Turuncu. “Ortak.”', 'kanarya_birlikte'],
      [N, 'Defne omuz silkiyor. “Düşün” diyor. “Ama final iki hafta sonra.”', 'kanarya_dusun'],
      [N, 'Eczanenin kapısı açılıyor, yaşlı bir adam reçetesini uzatıyor. Defne ilacı ararken “Babam bu işi on beş yıldır yapıyor” diyor. “Ben on beş gün dayanamam.”'],
      [N, 'Kapı bir kez daha açılıyor; Defne’nin babası, elinde ilaç kolisiyle. Gözlüklü, yorgun, kızının kaşlarını taşıyan bir adam. Seni görünce koliyi tezgâha bırakıyor.'],
      [N, '“Ajanstan mı?” diye soruyor. Başını sallıyorsun. “Kızım sizden söz ediyor” diyor. “Bir tek siz kalmış onun tarafında.”', 'k6_defne_kefil'],
      [N, '“Ajanstan mı?” diye soruyor. Başını sallıyorsun. Adam bir şey demiyor; koliyi açıp ilaçları raflara dizmeye başlıyor.', 'k6_defne_sus'],
      [N, 'Defne babasının arkasından sana bakıyor. Bu bakışta bir rica var: bir şey söyleme.'],
      [N, 'Akşam eve döndüğünde mutfakta ışık yanıyor. Annen masada, önünde açık bir karton kutu.']],
      next: 'g7kanit' },

    g7kanit: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Kutunun üstünde babanın el yazısıyla “R. Eski.” yazıyor. İçinde çizimler var; yüzlerce. Annen dolabı temizlerken bulmuş.'],
      ['anne', 'Senin bu reklam işin de bunun gibi mi? Bir kutuda biter mi?'],
      ['anne', 'Bana bu işin senin işin olduğunu göster. Ben anlayayım.']],
      ipucu: 'Annen bir kanıt istiyor. Kâğıt değil, bir şey.',
      oyun: { tur: 'kanit', kim: 'anne', soru: 'Annene ne gösteriyorsun?', esyalar: [
        { id: 'bardak', ad: 'Feride Hanım’ın bardağı', t: '“Bir şeyin başı olsun.”', sonuc: 'dogru', tepki: 'Annen bardağı alıp ışığa tutuyor. “Rize işi” diyor. “Sana bunu verdilerse sana güvenmişler.”' },
        { id: 'not', ad: 'Defne’nin “Ortak.” notu', t: 'Turuncu bir yapışkan not.', sonuc: 'dogru', tepki: 'Annen notu okuyup gülümsüyor. “Rakibin sana ortak diyorsa” diyor, “sen bir şey yapmışsın.”' },
        { id: 'bordro', ad: 'Bordro', t: 'Deneme süresi: 1/3.', sonuc: 'yanlis', tepki: 'Annen bordroya bakıp başını sallıyor. “Para değil benim sorduğum” diyor.' },
        { id: 'kpss', ad: 'KPSS kitabı', t: 'Turuncu, hiç açılmamış.', sonuc: 'komik', tepki: 'Annen kitaba bakıp kahkahayı basıyor. “Bunu bana mı gösteriyorsun? Yazık bu kitaba.”' }] },
      choices: [
        { t: 'Annen anladı.', to: 'g8', sonuc: 'dogru', set: 'g7_anne_anladi', guven: { anne: +1 }, adim: 'i7_mezar.anne' },
        { t: 'Annen güldü.', to: 'g8', sonuc: 'komik', set: 'g7_anne_gul' },
        { t: 'Annen sustu.', to: 'g8', set: 'g7_anne_sus' }] },

    g8: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen kutudan bir zarf çıkarıyor. İçinde bir mektup var, pulunda bir kırlangıç. Bir mizah dergisinin antetli kâğıdı.'],
      ['anne', 'Kırk bir yıl önce. Nişanlıydık. Bu mektup geldi; derginin sözleşmesi. İstanbul’a gidecekti, çizer olacaktı.'],
      ['anne', 'Postayı ben aldım. Babana vermedim. Sakladım. Korktum; bir çizerin karısı ne yer, nerede oturur, bilmiyordum.'],
      [N, 'Annen mektubu masaya koyuyor. Elleri titremiyor; annen ağlamaz. Ama mektuba bakmıyor.'],
      ['anne', 'Baban bilmiyor. Kırk bir yıldır. Ben de seni kapılardan uzak tuttum belki. Bilmiyorum.']],
      ipucu: 'Annen sana kırk bir yıllık bir sır verdi. Onu kime taşıdığın, bu evin sonunu değiştirir.',
      choices: [
        { t: '“Babama söylemen lazım anne. Ya da ben söylerim.”', to: 'g8b', set: 'k7_mektup_soyle', guven: { anne: -1 },
          buyuk: 'Annene, babana söylemesi gerektiğini söyledin. Bu evde bir kapı açılacak.' },
        { t: 'Mektubu zarfına koy. “Bu senin sırrın anne. Benimle kalır.”', to: 'g8b', set: 'k7_mektup_sakla', guven: { anne: +1 },
          buyuk: 'Annenin sırrını sakladın. Baban hâlâ bilmiyor.' }] },

    g8b: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Annen uzun süre bir şey demiyor. Sonra mektubu kutuya geri koyup kutuyu kucağına alıyor. “Bu akşam” diyor. “Ben söylerim. Sen odana git.”', 'k7_mektup_soyle'],
      [N, 'Kapının arkasından önce hiçbir ses gelmiyor. Sonra babanın sesi, bir kez, alçak: “Kırk bir yıl.” Sonra yine sessizlik.', 'k7_mektup_soyle'],
      [N, 'Annen mektubu zarfına koyup kutunun en dibine yerleştiriyor. “Sağ ol” diyor. Sonra kutuyu dolaba geri kaldırıyor.', 'k7_mektup_sakla'],
      [N, 'Baban mutfağa giriyor, çaydanlığı ocağa koyuyor. Kutunun yerini fark ediyor mu, bilmiyorsun.', 'k7_mektup_sakla'],
      [N, 'Telefonuna dayından bir mesaj geliyor: “Mülakat belli oldu. Ayın on dokuzu, saat 10.00. Hayati Bey bekliyor.”', 'k2_kpss_basvur'],
      [N, 'Ayın on dokuzu. Yalınkat’ın final sunumunun günü. Sunum saat on birde.', 'k2_kpss_basvur']],
      next: 'g9' },

    g9: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Gece yarısına doğru Selma Hanım’dan herkese bir e-posta geliyor.'],
      [N, '“Kaan iki hafta izinde. Yalınkat dosyasını bundan sonra Tolga yönetecek. Kaan sunumun şifresini bu akşam Tolga’ya teslim etti.”'],
      [N, '“Defne pazartesi dönüyor.”', 'k6_defne_sus'],
      [N, 'Arkasından Tolga’dan bir mesaj geliyor, yalnızca sana: “Hayırlı olsun bize çırak. İlk işimiz: final sunumunun son sürümü.”'],
      [N, 'Defne’nin reçetesindeki küçük nokta aklından çıkmıyor. Kanarya.']],
      gelecek: 'Gelecek bölümde: dört farklı son kare, dört farklı el. Kavanoz’un yirmi beşinci yılı bir gazinoda kutlanıyor ve terasta biri telefonda “Son sürüm bende” diyor.' }
  }
};
