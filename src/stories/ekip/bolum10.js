import { N } from '../_ortak.js';
import { kadro } from './kadro.js';
import { sonlar } from './sonlar.js';

// Gece Vardiyası · Bölüm 10: "Gece Vardiyası" (sezon finali)
// Bu bölümde `son: true` düğümü YOK; bölüm sezonun gerçek sonlarıyla (`end`) biter.
// Yapı: Çınaraltı (21.00; ekip Hüsnü'nün tezgâhında, kim aşağı inecek, nereden girilecek) -> eczanenin önü (Ilgaz) -> kuyumcunun
//   bodrumu (23.00; Leyla, altı gerçek zümrüt, örtülü daktilo, kedi yedinci taşı getirir) -> SUÇLAMA -> bodrumda yangın ->
//   kuyumcunun önü (09.00; rapor).
//
// ÇÖZÜM: Yedi Taş'ın başı Eksper Leyla Aksoy. Babası Fahri Aksoy Zincirli Han'da taş tüccarıydı; iflas edip öldü. Leyla yirmi iki yıl
//   başkalarının evlerine değer biçti; altı yıldır yalnız yaşayan, rehin borçlu yaşlıların evlerini sigorta dosyalarından seçip
//   kuyumcuların boş rehin formlarının arkasına babasının Olympia'sıyla satış vaadi yazdırdı (kayık ş), Noter Cengiz'e onaylattı,
//   Sermet'e aldırdı, Behram'a sattırdı. Direnen evler yandı; ekspertiz "oturulamaz" yazdı. Payını taşla aldı. Zümrüt takım teminat
//   için stüdyosunda iki gece kalınca yedi taşı Kirkor'un camlarıyla değiştirdi. Saffet'in sahte soygunu dikkati çekince Saffet'i
//   ve Sermet'i polise verdi; Sermet konuşacakken onu Vedat'a kaldırttı; arşivini yakıp daktiloyu kaldırdı. Finalde altı gerçek taşı ve
//   daktiloyu Saffet'in bodrumuna koyup Behram'ı suçlatmak, çaylağı da tanık yapmak ister.
// Kilit deliller: kopya_siparis (8), eski_rapor (9), egri_s (5/6/7), ayakkabi (7) ya da lavanta (6), daktilo (10, isteğe bağlı).
// KIRMIZI RİNGALAR: Behram Tuna (alıcı), Müdür Hikmet (Leyla'nın kullandığı golf arkadaşı), Kerem (mektupların başladığı yıl).
//
// SONLAR (hepsi burada; aynı kimlik, ad, ödül, son türü sonlar.js'te):
//   e5 Tam Rapor (klasik)            Leyla suçlandı + egri_s + kopya_siparis + (ayakkabi ya da lavanta) -> rapor_tam
//   e7 İki Kişilik Nöbet (klasik, yeni)   Leyla suçlandı + ilgaz>=4 (rapor_tam ya da rapor_l)
//   e2 Mahalle Usulü (klasik)        cemil>=3, her rapor düğümünde
//   e1 Kural Kuraldır (karanlik)     her rapor düğümünde
//   e3 Tekir Dosyası (sapma)         kutu_acildi (3. bölüm), her rapor düğümünde
//   e4 Dev Operasyon (komik)         bodrumda telsizle bütün ekipler
//   e6 Yanlış Taş (buruk, yeni)      bodrumda Behram suçlanırsa
//
// MEKÂNLAR: sokak (Çınaraltı; eczanenin önü; sabah kuyumcunun önü), mahzen (kuyumcunun bodrumu; yangında 'yangin'),
//   resmi_daire (karakol, sabaha karşı Leyla'nın ifadesi). Sonlar: e1/e2/e3/e5 sokak, e4 mahzen 'disko', e6 mahzen, e7 kafe.
// YENİ KARAKTER: yok.
//
// Önceki bölümlerden okunan bayraklar: kutu_acildi, kedi_dost, cekmece_ara, foto_bak, tarik_ekip, tarik_uzak, kirkor_nuri,
//   kirkor_koru, ilgaz_itiraf, ilgaz_erte, kerem_tanik, kerem_git, mudur_ara, selin_ekip, siparis_aldi, kirkor_tarif,
//   ayakkabi_bakti, zarf_kokla, leyla_ortak, nuri_yanina, dudugu_aldi, operasyon, zeynep_guven.
// Bu bölümün bayrakları: nuri_asagi / nuri_yukari, giris_arka / giris_han / giris_kedi, ilgaz_soz2 / ilgaz_veda,
//   daktilo_buldu / bros_sor / rapor_kabul, leyla_suclandi, behram_suclandi, sessiz_kaldi, operasyon_final,
//   leyla_yakala / nuri_kurtar, rapor_tam / rapor_kural / rapor_mahalle / rapor_kedi / rapor_ilgaz.

export const cast = { leyla: kadro.leyla, kirkor: kadro.kirkor, selin: kadro.selin, mudur: kadro.mudur, kerem: kadro.kerem, behram: kadro.behram, gani: kadro.gani };

export const bolum10 = { set: 'sokak', start: 'z1', nodes: {

  z1: { set: 'sokak', bolum: 'Bölüm 10 · Gece Vardiyası', mood: 'gece', on: ['cemil', 'zeynep', 'husnu', 'nuri'], lines: [
    [N, 'Saat dokuz. Çınaraltı’nın dar sokağı. On gün önce bu sokağa ilk kez girdiğinde telsiz cızırdıyordu ve senin sicil numaranı okuyordu.'],
    [N, 'Bu gece telsiz yok. Rozet yok. Sicil numaran bir müdürün çekmecesinde. Sokak aynı sokak; ıslak arnavut kaldırımı, sokak lambaları, pencerelerde gece üçte bile yanan ışıklar.'],
    [N, 'Kuyumcunun vitrinine çakılan tahta yerinde. Tebeşir kedi silinmiş, biri yeniden çizmiş, bu sefer kuyruğunun ucu kıvrık.'],
    [N, 'Hüsnü’nün tezgâhının başında bir kalabalık. Bir kalabalık ki kimse kalabalık olduğunu belli etmiyor. Herkes bir simit almaya gelmiş gibi.'],
    [N, 'Cemil Amir tezgâhın yanında, tahta bir taburede. Bastonu dizinde. Raporlu bir amir. Ceketinin iç cebinde ince belli bardağı; cebin şişliğinden belli.'],
    [N, 'Zeynep sivil, montunun yakası kalkık. İzinli bir komiser. Kemerinde telsiz yok, ama cebinde Cemil Amir’in eski el telsizi var; yirmi yıllık, gri, bantlı.'],
    ['zeynep', 'Bu telsiz karakolun frekansında değil. Yalnızca bizim. Cemil Amir’in, benim, bir de seninki. Üç tane. Babamın ekibinden kalma.'],
    ['cemil', 'Necati’nin telsizleri. Pilleri yeni. Hüsnü aldı. Parasını almadı. Hüsnü bu mahallenin bütün parasını almadı otuz yıldır, nasıl zengin olmadı anlamıyorum.'],
    ['husnu', 'Zengin oldum Cemil. Bak, herkes burada.'],
    [N, 'Nuri Amca takım elbisesiyle, kravatıyla. Bastonu elinde. Ceviz kutu koltuğunun altında; içinde lup, cımbız, eğe.'],
    [N, 'Kirkor Usta Nuri Amca’nın yanında, beli bükük, şapkası başında. Bir hafta önce ölüydü. Bu gece bir simitçinin tezgâhının yanında, bir bardak çayı iki eliyle tutuyor.', 'kirkor_nuri'],
    [N, 'Kirkor Usta karakoldan gelmiş. Nöbetçi memur onu arabayla bırakmış, “ölü dediğin böyle tavla oynamaz” diyerek. Nuri Amca’nın yanında, bir bardak çayı iki eliyle tutuyor.', 'kirkor_koru'],
    [N, 'Tarık tezgâhın arkasında, Hüsnü’nün önlüğünü takmış. Simit satıyor. Han avlusunun kapısına bakan köşede. Nöbette.', 'tarik_ekip'],
    [N, 'Tarık burada değil. Hüsnü’nün evinde. Ama bıraktığı kırmızı etiketli anahtar cebinde: BODRUM. Han avlusuna açılan kapının anahtarı.', 'tarik_uzak'],
    [N, 'Selin bir sokak lambasının altında, telefonu elinde. Kayıt yapmıyor. Yalnızca orada. Şahit.', 'selin_ekip'],
    [N, 'Sabah savcılıkta Kerem ifade verdi. Altı saat. Zeynep koridorda bekledi, içeri girmedi. Kerem çıktığında birbirlerine bir şişe ayran uzattılar; Hüsnü getirmiş.', 'kerem_tanik'],
    [N, 'Kerem gitti. Zeynep sabah ona bir mesaj attı, bir kelime: Ayran. Cevap gelmedi. Zeynep telefonu çantasının dibine koydu.', 'kerem_git'],
    [N, 'Müdür Hikmet öğlen Zeynep’i aradı. “Bu gece bir şey olacaksa bilmek istemiyorum” dedi. Sonra on dakika sonra yeniden aradı: “Bilmek istiyorum.”', 'mudur_ara'],
    [N, 'Leyla’nın çekmecesindeki anahtarın fotoğrafı telefonunda. ARKA. Saffet’in el yazısı. Bu gece o kapı açık olacak. Leyla’nın anahtarıyla.', 'cekmece_ara'],
    [N, 'Leyla’nın rafındaki fotoğraf aklında. Babamla, Zincirli, 1979. Bir uzun, iki kısa. Bu gece bodrumun kapısında o işaret çalınacak, biliyorsun.', 'foto_bak'],
    ['zeynep', 'Plan basit. Sen iniyorsun. Leyla seni bekliyor. Biz yukarıdayız. Telsiz açık. Bir kelime dersen ineriz. Kelimeyi şimdi seçelim.'],
    ['cemil', 'Simit. Simit dersen ineriz. Bodrumda kimse simit demez.'],
    ['husnu', 'Ben derim. Ben her yerde simit derim. Ama bu gece demem, söz.'],
    [N, 'Nuri Amca bastonunu yere vuruyor. Bir kere.'],
    ['nuri', 'O kadın beni de çağırdı. Taşları tanısın diye. Ben de gelirim. Seksen yaşındayım, bir bodrumdan korkacak değilim.'],
    ['kirkor', 'Nuri, gitme. Taşları ben de tanırım. Ben kestim. Ben yukarıda beklerim, sen de bekle. O kadın seni bir sebeple çağırdı. Sebebini ben biliyorum, sen bilmiyorsun.']],
    ipucu: 'Leyla Nuri Amca’yı istedi. Onu götürürsen Leyla’nın istediği oyunu oynarsın ama bir ustanın gözü yanında olur. Bırakırsan oyunu bozarsın ama yalnız inersin.',
    choices: [
      { t: '“Benimle gelin Nuri Amca. Bir adım arkamda.”', to: 'z1b', set: 'nuri_asagi', guven: { cemil: +1 } },
      { t: '“Siz Kirkor Usta’yla yukarıda kalın. Taşları ben getiririm.”', to: 'z1b', set: 'nuri_yukari', guven: { zeynep: +1 } }] },

  z1b: { set: 'sokak', mood: 'gece', on: ['nuri', 'cemil', 'zeynep'], lines: [
    [N, 'Nuri Amca başını sallıyor. Ceviz kutuyu sana uzatıyor; “sen taşı” diyor. Kendisi yalnızca bastonunu taşıyacak.', 'nuri_asagi'],
    ['kirkor', 'Peki Nuri. Bir adım arkasında. Ama bir adım. İki adım değil.', 'nuri_asagi'],
    [N, 'Nuri Amca bir süre sana bakıyor. Sonra ceviz kutuyu Kirkor Usta’nın kucağına bırakıyor. Kirkor kutunun kapağındaki laleyi okşuyor.', 'nuri_yukari'],
    ['nuri', 'Peki {evlat}. Ama bir taş getirirsen önce bana göster. Kirkor’a değil. Kirkor yalan söylemez ama kırk yıldır benden önce konuşur.', 'nuri_yukari'],
    [N, 'Şimdi nereden gireceğine karar vermen lazım. Leyla seni arka kapıdan bekliyor. Gıcırdayan kapıdan. Otuz yıldır gıcırdayan.'],
    [N, 'Han avlusunun kapısı var. Tarık’ın anahtarı cebinde. O kapıdan girersen Leyla’nın beklemediği bir yerden çıkarsın.', 'tarik_uzak'],
    [N, 'Bir de çıkmazdaki fırının kırık penceresi var. Kedinin kutusunun durduğu pencere. Oradan yerin altına, sokağın altına, kuyumcuya giden kedi boyunda bir havalandırma.', 'kutu_acildi'],
    [N, 'Kedi boyunda. Senin boyunda değil. Ama tamirden geçmemiş bir han havalandırmasının bir insanı ne kadar sıkıştıracağını kimse bilmiyor.', 'kutu_acildi'],
    ['cemil', 'Arka kapı gıcırdar çaylak. Leyla kapının sesini duyunca hazır olur. Ama hazır olan biri de bazen rahatlar. Rahatlayan konuşur.'],
    [N, 'Köşede, çıkmazın ağzında tekir oturuyor. Kuyruğunun ucu kıvrık. Sana bakıyor, sonra fırının penceresine, sonra yine sana.']],
    ipucu: 'Beklenen kapı Leyla’yı rahatlatır. Beklenmeyen kapı onu şaşırtır. Kedinin yolu ise hiç kimsenin aklına gelmez; senin bile.',
    choices: [
      { t: 'Arka kapıdan, gıcırdayan kapıdan gir', to: 'z2', set: 'giris_arka', guven: { cemil: +1 } },
      { t: 'Han avlusundaki bodrum kapısını Tarık’ın anahtarıyla aç', to: 'z2', if: 'tarik_uzak', set: 'giris_han', guven: { zeynep: +1 } },
      { t: 'Çıkmaza in: kedinin yolundan, havalandırmadan sürün', to: 'z2', if: 'kutu_acildi', set: 'giris_kedi', guven: { cemil: +1 } }] },

  z2: { set: 'sokak', bolum: 'Nöbetçi Eczane · 22.40', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'İnmeden önce yirmi dakikan var. Ayakların seni eczaneye götürüyor. Yeşil ışık yanıyor; bu gece nöbetçi Ilgaz’ın eczanesi.'],
    [N, 'Kırık kapı camının yerinde hâlâ Hüsnü’nün kartonu. Açığız. Gece de. Altına biri, bir çocuk eliyle, bir kedi çizmiş.'],
    [N, 'Ilgaz tezgâhın arkasında. Önlüğü üstünde, gözlüğü burnunun ucunda. Önünde bir kâğıt kayık filosu. Sayısını bilmiyorsun. Yüz, belki daha fazla.'],
    ['ilgaz', 'Bütün gün katladım. Sayma. Kırk yedide bıraktım saymayı.'],
    [N, 'Dün gece kuyunun başında “ben de” demiştin. Ilgaz bugün bütün gün bu iki kelimeyi kayıklara katlamış gibi. Her kayığın içinde biraz.', 'ilgaz_itiraf'],
    [N, 'Dün gece “yarın geceden sonra” demiştin. Ilgaz bugün bütün gün saate bakmış; her kayık bir dakika.', 'ilgaz_erte'],
    [N, 'Ilgaz tezgâhın arkasından çıkıyor. Önüne geliyor. Ceketinin yakasını düzeltiyor; düzeltilecek bir şey yok, yine de düzeltiyor.'],
    ['ilgaz', 'Fenerin pili yeni mi? Yeni. Nane tabletin? Var. Kalemin?'],
    [N, 'Cebinden kalemini çıkarıyorsun. Ilgaz kalemi alıp çeviriyor, ucu sana dönük. Sonra yeniden çeviriyor, düz.'],
    ['ilgaz', 'İlk gece ters tutuyordun. Bu gece düz tut. Raporu sen yazacaksın. Herkes öyle diyor.'],
    ['ilgaz', 'Ben burada olacağım. Nöbet. Bir yaralı gelirse eczacı lazım. Bir de... Biri dönerse, kapıyı açacak biri lazım.'],
    [N, 'Eczanenin içi alkol, ıhlamur, kâğıt kokuyor. Lavanta yok. Ilgaz bütün şişeleri rafın en arkasına itmiş.'],
    [N, 'Tezgâhın üstünde, kayıkların arasında, bir kâğıt. Ilgaz’ın el yazısıyla bir reçete. Hasta adı: Çaylak. İlaç: Dön. Doz: Bir kere, gece yarısından önce. Altında kaşe yok; imza var.'],
    [N, 'Saat on bire yirmi var. Hüsnü’nün tezgâhından Cemil Amir’in sesi geliyor; birine bir şey anlatıyor, bir keçi hikâyesi, kimse inanmıyor.']],
    ipucu: 'Ilgaz bir şey söylemedi ama bir şey bekliyor. Bir söz bu geceye bir ağırlık bağlar, bir veda ise bir hafiflik. Hangisiyle ineceğini seç.',
    choices: [
      { t: 'Ilgaz’ın alnına, gözlüğünün hemen üstüne bir öpücük kondur: “Kapıyı açık bırak.”', to: 'z3', set: 'ilgaz_soz2', guven: { ilgaz: +1 } },
      { t: 'Elini sık: “Bir şey olursa Zeynep’e söyle. Kutu kasada kalsın.”', to: 'z3', set: 'ilgaz_veda', guven: { zeynep: +1 } }] },

  z3: { set: 'mahzen', bolum: 'Kuyumcunun Bodrumu · 23.00', mood: 'gergin', on: ['leyla', 'nuri?nuri_asagi'], lines: [
    [N, 'Ilgaz bir şey söylemiyor. Gözlüğünü düzeltiyor. Kâğıt kayıklardan birini alıp ceketinin cebine, öbürünün yanına koyuyor. Artık iki tane.', 'ilgaz_soz2'],
    [N, 'Ilgaz elini sıkıyor. Bırakmıyor. Bir saniye fazla. Sonra bırakıyor ve tezgâhın arkasına dönüyor. Arkası sana dönük, rafları düzeltiyor.', 'ilgaz_veda'],
    [N, 'Dükkânın arka sokağı. Kepenk inik, mühür kepengin üstünde. Arka kapı aralık. Kapıyı ittiğinde gıcırdıyor; uzun, ince, yaşlı bir gıcırtı. Otuz yıldır gıcırdar.', 'giris_arka'],
    [N, 'Arka odanın masasında tozun içinde dikdörtgen bir iz. İlk tuzak gecesindeki iz. Kimse silmemiş.', 'giris_arka'],
    [N, 'Han avlusu. Bir dut ağacı yok burada; bir incir var, kuru. Avlunun dibinde, toprağa gömülmüş gibi alçak bir demir kapı. Tarık’ın anahtarı kilitte bir kez takılıyor, sonra dönüyor.', 'giris_han'],
    [N, 'Kapı gıcırdamıyor. Yağlanmış. Biri bu kapıyı yakın zamanda yağlamış. Arkasında taş bir koridor, koridorun ucunda bodrumun öbür yüzü.', 'giris_han'],
    [N, 'Çıkmaz. Fırının kırık penceresi. Kedinin kutusu boş; yavrular büyümüş, gitmiş. Pencerenin içinde, duvarın dibinde, kedi boyunda karanlık bir delik.', 'giris_kedi'],
    [N, 'Ceketini çıkarıyorsun. Feneri ağzına alıyorsun. Delik dar, nemli, eski. Dirseklerinle sürünüyorsun. Bir yerde omuzların sıkışıyor, nefesini verip geçiyorsun. Önünde iki yeşil göz. Kedi yol gösteriyor.', 'giris_kedi'],
    [N, 'Havalandırma bir fıçının arkasında bitiyor. Bodrumun içine, kimsenin bakmadığı bir köşeye, tozun ve örümcek ağının arasından çıkıyorsun.', 'giris_kedi'],
    [N, 'Bodrum. Kemerli taş tavan, duvar diplerinde fıçılar, raflarda kırmızı etiketli kutular. Rehin, rehin, rehin. On gün önce burada kilitli kalmıştın.'],
    [N, 'Kömürle yazılmış yazı duvarda. Bu han yüz yıldır ayakta. Altında tebeşirle: Ama yarın yok. Biri tebeşir yazının altına, yeni, bir çizgi çekmiş.'],
    [N, 'Ortadaki sandığın üstünde bir gaz lambası yanıyor. Lambanın yanında koyu yeşil kadife bir kutu, açık. İçinde altı taş. Yeşil, büyük, ışığın içinde sisli. Bahçeli.'],
    [N, 'Sandığın başında Leyla. Lacivert bir pardösü, lale broş yakasında. Sargılı eli fuların içinde. Topuzu yerinde. Ayakkabıları boyalı.'],
    [N, 'Fıçıların arasında, duvarın dibinde, gri bir örtüyle örtülmüş bir şey duruyor. Ağır, dikdörtgen. Bir ayakkabı kutusundan biraz büyük.'],
    [N, 'Sandığın ayağının dibinde yeşil, plastik bir bidon. Kapağı kapalı. Etiketi yok.'],
    ['leyla', 'Geldin. Arka kapı gıcırdadı, duydum. Otuz yıldır gıcırdar. Saffet bir kere bile yağlamadı.', 'giris_arka'],
    ['leyla', 'Avludan geldin. Akıllı çaylak. O kapıyı ben dün yağlattım. Senin için değil. Ama ne güzel bir tesadüf.', 'giris_han'],
    [N, 'Leyla bir an kıpırdamıyor. Fıçının arkasından, tozun içinden, örümcek ağıyla birlikte çıktığını görüyor. Yüzünden ilk kez bir şey geçiyor; bir şaşkınlık, bir saniyelik.', 'giris_kedi'],
    ['leyla', 'Kedinin yolu. Bir polis kedinin yolundan geldi. Bunu kitabıma yazacağım.', 'giris_kedi'],
    ['leyla', 'Nuri Bey. Hoş geldiniz. Sizi görmek ne güzel. Gelin, bakın. Saniye Hanım’ın evini kurtaracak taşlar.', 'nuri_asagi'],
    ['leyla', 'Nuri Bey gelmedi mi? Yazık. Taşlara bakacak bir göz lazımdı. Ama senin gözün de iyidir. Gel.', 'nuri_yukari'],
    [N, 'Bodrum lavanta kokuyor. Rutubetin, eski kâğıdın, fıçıların kokusunun üstünde. Bir çamaşır dolabı yerin altında.'],
    [N, 'Cebindeki telsiz bir kez cızırdıyor, sonra susuyor. Yukarıda Zeynep düğmeye bir kez basıp bırakmış. Buradayız, demek. Simit demeni bekliyoruz.'],
    [N, 'Leyla telsizin cızırtısını duyuyor. Gülümsüyor. Bir şey demiyor. Duymazdan gelmek de bir cevap; pahalı bir cevap.']],
    next: 'z3b' },

  z3b: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?nuri_asagi'], lines: [
    ['leyla', 'Altı taş. Gerdanlığın gerçek taşları. Behram’ın adamları burada saklamış, Saffet’in bodrumunda. Saffet Behram’a çalışıyordu, biliyor muydun? Ben öğrendim.'],
    ['leyla', 'Yedinci yok. Yedinciyi bulamadım. Belki Behram’ın parmağında. Belki müdürünkinde.'],
    [N, 'Nuri Amca kutunun yanına eğiliyor. Lup gözünde. Taşlardan birini cımbızla kaldırıyor, ışığa tutuyor.', 'nuri_asagi'],
    ['nuri', 'Gerçek. Bahçe var. Otlar, sis. Bu taşlar kırk yıl önce Kapalıçarşı’da kesilmiş. Bu kesimi Fahri Bey yapardı. Fahri Aksoy. Zincirli’nin üst katında.', 'nuri_asagi'],
    [N, 'Nuri Amca lupu indirip Leyla’ya bakıyor. Uzun uzun. Lupun bıraktığı halka gözünün çevresinde kırmızı.', 'nuri_asagi'],
    ['nuri', 'Fahri Bey’in bir kızı vardı. Topuzlu, ciddi. Babasının dizinin dibinde otururdu, elinde bir taş. Büyümüş.', 'nuri_asagi'],
    [N, 'Kutuya eğiliyorsun. Taşlardan birini ışığa tutuyorsun. Nuri Amca’nın dediği gibi. İçinde bahçe var. Bu taş yalan söylemiyor.', 'nuri_yukari'],
    [N, 'Telsiz cebinde. Kimse simit demedi daha. Yukarıda Nuri Amca, Kirkor’un yanında, bastonuna dayanıyor; biliyorsun.', 'nuri_yukari'],
    [N, 'Leyla sandığın üstüne bir kâğıt koyuyor. Daktilo. Üç sayfa. Başlık: Olay Raporu. Altında boş bir imza yeri.'],
    ['leyla', 'Raporu ben yazdım. Senin yerine. Sen yalnızca imzalayacaksın. Behram Tuna, Yedi Taş’ın başı. Taşlar bodrumunda bulundu. Daktilosu da.'],
    [N, 'Leyla örtülü şeyi gösteriyor. Fıçıların arasındaki. Örtünün altı.'],
    ['leyla', 'Behram’ın daktilosu. Yıllardır mektupları onunla yazmış. Ben buldum. Saffet’in bodrumunda. Polis yarın sabah burada bulacak. Sen bulacaksın.'],
    ['leyla', 'Rozetini geri alırsın. Müdür seni öper. Ben de sigortaya dört milyonun yarısını kurtarırım. Herkes kazanır. Bir tek Behram kaybeder. Behram zaten hep kazanıyordu.'],
    [N, 'Leyla kâğıdı sana doğru itiyor. Kalemini uzatıyor. Siyah, ağır, pahalı bir dolma kalem. Kapağında küçük, yeşil bir taş.'],
    [N, 'Raporun ilk satırına bakıyorsun. Daktilo. İşbu rapor. Yangının. Taşların. Şüpheli.'],
    [N, 'Ş. Ş. Ş. Hepsi satırdan bir saç teli yukarıda. Tökezleyen aynı tuş. Leyla ustadan aldığını, tuşun düzeldiğini söylemişti. Düzelmemiş.']],
    ipucu: 'Leyla sana bir rapor, bir kalem ve bir örtü uzatıyor. Örtünün altına bakmak, broşu sormak ya da kalemi almak: her biri bu bodrumdaki havayı başka türlü değiştirir.',
    choices: [
      { t: 'Kalemi alma. Fıçılara yürü, örtüyü kaldır', to: 'z4', set: 'daktilo_buldu', delil: 'daktilo', guven: { zeynep: +1 } },
      { t: 'Broşa bak: “Bu laleyi Kirkor Usta mı taktı, yoksa babanız mı?”', to: 'z4', set: 'bros_sor', guven: { cemil: +1 } },
      { t: 'Kalemi al, kâğıdın üstünde tut: “Okuyayım önce Leyla Hanım.”', to: 'z4', set: 'rapor_kabul', guven: { ilgaz: +1 } }] },

  z4: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?nuri_asagi'], lines: [
    [N, 'Örtünün kenarını tutuyorsun. Leyla bir şey söylemiyor. Çekiyorsun.', 'daktilo_buldu'],
    [N, 'Yeşil, ağır, eski bir Olympia. Metal gövdesi çizik, tuşları sararmış. Ş tuşunun sapı bir parmak eğik; biri onu yıllar önce bir masaya çarpmış, kimse düzeltmemiş.', 'daktilo_buldu'],
    [N, 'Tabanında, gövdenin kenarında, bir pirinç levha. Kazınmış harfler: F. Aksoy. Zincirli Han, kat iki.', 'daktilo_buldu'],
    [N, 'Kutusunun içinde, makaranın yanında, küçük bir bez kese. Lavanta. Yıllardır makineyle birlikte yaşayan bir koku.', 'daktilo_buldu'],
    [N, 'Behram’ın daktilosu. Babasının adı yazan bir levhayla. Leyla bunu biliyor. Senin gördüğünü de biliyor.', 'daktilo_buldu'],
    ['leyla', 'Babamın. Evet. Behram’a satmıştım yıllar önce. Ne tuhaf, değil mi? Eşyalar dolaşır.', 'daktilo_buldu'],
    [N, 'Leyla elini broşuna götürüyor. Sargısız eliyle, sol eliyle. Laleyi parmaklarının arasında tutuyor.', 'bros_sor'],
    ['leyla', 'Kirkor. Babam. İkisi de aynı çarşının adamı. İkisi de öldü. Biri gerçekten, biri yalandan.', 'bros_sor'],
    ['leyla', 'Bu taşı babam kesti. Son taşıydı. Ölmeden bir hafta önce. Ben de bir ustaya taktırdım. Ölü bir ustaya. Bir broş. Lale. Babamın dükkânının tabelasındaki lale.', 'bros_sor'],
    [N, 'Leyla bunu söylüyor ve kendi söylediğini duyuyor. Bu sefer duyuyor. Ölü bir ustaya. Kirkor’un ölmediğini bildiğini ağzından kaçırıyor; yüzünde bir şey kapanıyor.', 'bros_sor'],
    [N, 'Kalemi alıyorsun. Ağır. Kapağındaki yeşil taş lambanın ışığında bir an parlıyor. İçinde, ışığa tutunca, bir bahçe.', 'rapor_kabul'],
    ['leyla', 'Oku. Okumak iyidir. Babam derdi ki imzalamadan önce oku. Yaşlılar okumaz ama. Hiçbiri okumadı.', 'rapor_kabul'],
    [N, 'Yaşlılar okumaz. Nuri Amca’nın sesi ilk geceden: Okusam imzalar mıydım kızım? Leyla bunu bir gerçek gibi söylüyor; bir hava durumu gibi.', 'rapor_kabul'],
    [N, 'Bodrumun köşesinde, fıçıların arasında, bir şey kıpırdıyor. Taşın üstünde hafif, yumuşak bir ses. İki yeşil göz.'],
    [N, 'Tekir. Kuyruğunun ucu kıvrık. Ağzında bir şey parlıyor; yeşil, büyük, ışığın içinde sisli.'],
    [N, 'Kedi sandığın yanından geçiyor, Leyla’nın ayaklarının dibinden, senin önüne geliyor. Ağzındaki şeyi ayaklarının dibine, botunun ucuna bırakıyor. Bir zümrüt.'],
    [N, 'Yedinci taş. Taşın yüzeyinde kedinin dişlerinden kalan iki minik iz. Işığa tutmana gerek yok; içinde bahçe olduğunu biliyorsun.'],
    [N, 'İlk gece avucuna bir anahtar bırakmıştı. Bu gece bir taş bırakıyor. Sonra oturup sana bakıyor; bir hediye vermiş gibi.', 'kedi_dost'],
    [N, 'İlk gece telsize “tekir, orta boy” diye anons ettiğin kedi. Bu gece senin ayağının dibine bir taş bırakıyor. Affetmiş gibi değil; yalnızca işini yapmış gibi.', 'telsiz_panik'],
    ['leyla', 'Kedi. Bu kedi bir haftadır kutumdan taş çalıyor. Dün akşam yedi koymuştum. Sabah altı kalmıştı. Havalandırmayı tıkattım, yine geldi.'],
    [N, 'Leyla bunu söylüyor ve bir an susuyor. Dün akşam yedi koymuştum. Behram’ın adamları saklamıştı, ben buldum demişti. Taşları kutuya kendisi koymuş.'],
    [N, 'Kedi bir yalanın içinden bir taş çıkarıp ayağının dibine bırakmış. Bu kediye bir rozet borçlusun.'],
    [N, 'Leyla kediye bakıyor. Sonra sana. Sonra yeşil, plastik bidona. Sonra yeniden sana. Yüzündeki gülümseme yerinde. Ama gözlerinde bir şey hesaplıyor.'],
    [N, 'Cebindeki telsiz sessiz. Simit demedin daha. Kelimenin ucunda duruyorsun.'],
    [N, 'Kafanda her şey diziliyor. Kaldırımdaki cam. Tozlu kadife. Yedi kâğıt, bir mühür, bir defter. Bir zarfın kokusu. Bir çift temiz ayakkabı. Bir raftaki iz. Bir taşçının dosyası. Yirmi yıllık bir raporun ş’leri.'],
    [N, 'Bir de bir isim. Söylersen bu bodrumda bir şey biter. Söylemezsen başka bir şey başlar.']],
    ipucu: 'Leyla’nın raporunda bir isim var; senin raporunda başka biri olabilir. Delillerin yetmezse doğru isim de seni korumaz. Bir de telsiz var: bütün şehri çağırabilir, ama şehir kimin için gelecek?',
    choices: [
      { t: '“Raporunuz doğru Leyla Hanım. Behram Tuna.” Kalemi kâğıda koy.', to: 'e6', set: 'behram_suclandi', guven: { cemil: -1 } },
      { t: '“Yedi Taş’ın başı sizsiniz. Kirkor Usta’nın çekmecesinde sizin arşiv damganız var.”', to: 'z5', if: 'delil_kopya_siparis', set: 'leyla_suclandi', guven: { zeynep: +1 } },
      { t: '“Yedi Taş’ın başı sizsiniz. Yirmi yıl önce aynı ş’yle bir depo raporu imzaladınız.”', to: 'z5', if: 'delil_eski_rapor', set: 'leyla_suclandi', guven: { cemil: +1 } },
      { t: 'Telsize eğil: “Merkez! Bütün ekipler! Kuyumcunun bodrumu, Yedi Taş, hava desteği!”', to: 'e4', set: 'operasyon_final', guven: { cemil: -1 } },
      { t: 'Hiçbir şey söyleme. Taşları kutuya koy, kutuyu kapat, telsize “simit” de', to: 'z5s', set: 'sessiz_kaldi', guven: { zeynep: +1 } }] },

  z5: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?nuri_asagi'], lines: [
    [N, 'Leyla bir süre hiçbir şey söylemiyor. Gaz lambasının alevi kıpırdıyor. Kedi sandığın üstüne sıçrayıp altı taşın yanına oturuyor.'],
    [N, 'Sonra Leyla gülüyor. Kahkaha değil. Yorgun, uzun, neredeyse rahatlamış bir gülüş. Gözlüğünü çıkarıyor. Silmiyor. Katlayıp sandığın üstüne bırakıyor.'],
    ['leyla', 'Kirkor. Ölü bir adam. Bir kutu fotoğraf. Biliyordum, saklar o. Babam da saklardı. Çarşının adamları her şeyi saklar.', 'siparis_aldi'],
    ['leyla', 'Necati Kaya’nın dosyası. Arşivde. Hikmet’e onu almasını ben söyledim, okusun diye değil, kaybolsun diye. Hikmet geri koydu. Hikmet’in en büyük kusuru bu: Her şeyi geri koyar.'],
    ['leyla', 'Yirmi iki yıl başkalarının evlerine değer biçtim çaylak. Her evin bir rakamı vardır. Her yaşlının bir rakamı vardır. Her yangının.'],
    ['leyla', 'Babamın dükkânı Zincirli’nin üst katındaydı. Bir sabah kepenk kapandı. Borç. Bir banka, bir emlakçı, bir noter. Babam taşlarını sattı, sonra öldü. Ben on dört yaşındaydım.'],
    ['leyla', 'O gün bir şey öğrendim. Bu şehir yaşlıları zaten öldürüyor. Yavaş. Ben yalnızca hızlandırdım. Ve payımı taşla aldım. Babamın satmak zorunda kaldığı taşları geri topluyordum.'],
    [N, 'Leyla sandığın üstündeki altı taşa bakıyor. Sonra kedinin ağzından düşen yedinciye. Elini uzatmıyor.'],
    ['leyla', 'Melahat Hanım’ın evi yanarken ben arkada, sahilde, arabadaydım. Raporu bir hafta önce yazmıştım. Oturulamaz. Gelecek zamanla. Fark ettin mi? Fark ettin.'],
    ['nuri', 'Fahri’nin kızı. Saniye’nin evini mi istedin? Saniye sana bir bayram şeker vermişti. Hatırlıyor musun? Babanın elini tutuyordun.', 'nuri_asagi'],
    [N, 'Leyla Nuri Amca’ya bakıyor. Bir an, yalnızca bir an, yüzünden on dört yaşında bir kız geçiyor. Sonra kapanıyor.', 'nuri_asagi'],
    ['leyla', 'Hatırlıyorum Nuri Bey. Bu yüzden son ev sizinkiydi. En son. En sevdiğim.', 'nuri_asagi'],
    [N, 'Leyla ayağıyla yeşil bidonu deviriyor. Kapak açılıyor. Keskin, ağır bir koku taşın üstüne yayılıyor. Benzin. Lavantayı bir saniyede boğuyor.'],
    [N, 'Leyla gaz lambasını sandığın üstünden alıyor. Sargısız eliyle. Alevin üstüne eğiliyor; yüzü aşağıdan aydınlanıyor.'],
    ['leyla', 'Bu han yüz yıldır ayakta. Ama yarın yok. Biri bunu duvara yazmış. Haklıymış.'],
    [N, 'Lamba Leyla’nın elinden kayıyor. Bilerek. Cam taşa çarpıp kırılıyor. Benzin bir anda alev alıyor; yerden bir duvar gibi kalkıyor, fıçıların arasına, rafların dibine, kırmızı etiketli kutuların üstüne.'],
    [N, 'Bodrum bir saniyede turuncu. Taş tavan alevin ışığıyla bir kubbe gibi açılıyor. Rehin kutuları birer birer tutuşuyor. Rehin, rehin, rehin.'],
    ['nuri', '{evlat}! Kapıya!', 'nuri_asagi'],
    [N, 'Nuri Amca alevle senin arandaki tek adımda duruyor. Bastonunu kaldırmış, gözlerini kısmış. Bir adım arkanda dedin. Bir adım.', 'nuri_asagi'],
    [N, 'Leyla merdivene, arka kapıya doğru koşuyor. Pardösüsü alevin ışığında bir kanat gibi açılıyor. Topuzu, ilk kez, bozuluyor.'],
    [N, 'Telsiz cebinde. “Simit” diye bağırıyorsun. Yukarıda bir kapı çarpıyor; Cemil Amir’in bastonunun ve Zeynep’in botlarının sesi taş merdivende.']],
    ipucu: 'Leyla merdivende, alev arkanda. Bir yanında kaçan bir kadın, öbür yanında yanan bir oda ve içindeki her şey. İkisini birden tutamazsın.',
    choices: [
      { t: 'Merdivene atıl, Leyla’nın pardösüsüne yapış', to: 'z6', set: 'leyla_yakala', guven: { cemil: +1 } },
      { t: 'Geri dön: alevin içinden taşları ve daktiloyu çıkar', to: 'z6b', set: 'nuri_kurtar', guven: { zeynep: +1, ilgaz: +1 } }] },

  z5s: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?nuri_asagi'], lines: [
    [N, 'Taşları kutuya diziyorsun. Altısını. Sonra kedinin bıraktığını, yedinciyi. Kutunun kapağını kapatıyorsun. Leyla seni izliyor, hiçbir şey söylemiyor.'],
    [N, 'Telsize “simit” diyorsun. Alçak, sakin, bir sipariş verir gibi.'],
    [N, 'Yukarıda bir kapı çarpıyor. Cemil Amir’in bastonu taş basamaklarda. Zeynep’in botları. Bir de Hüsnü’nün sesi, kimse onu çağırmamış: “Ben de geliyorum!”'],
    ['leyla', 'Hiçbir şey söylemedin. Akıllı çaylak. Söylemeyen kaybetmez.'],
    ['leyla', 'Ama kazanmaz da.'],
    [N, 'Leyla raporunu sandığın üstünden alıp katlıyor, pardösüsünün cebine koyuyor. Kalemini kapatıyor. Bidona bakmıyor bile.'],
    [N, 'Zeynep merdivenin başında. Cemil Amir arkasında. Bodruma iniyorlar. Leyla onlara gülümsüyor; kafedeki gibi, hastanedeki gibi, asansördeki gibi.'],
    ['leyla', 'Komiserim. Cemil Bey. Taşları bulduk. Çaylakla birlikte. Behram’ın taşları. Raporu yarın birlikte yazarız.'],
    [N, 'Zeynep sana bakıyor. Sen bir şey söylemiyorsun. Zeynep anlıyor; bir şey söylemediğini, neden söylemediğini, ne bildiğini. Kalemin kapağını dişliyor.'],
    ['zeynep', 'Leyla Hanım, bu gece karakola geleceksiniz. İfadeniz için. Taşları bulan sizsiniz. Usulen.'],
    ['leyla', 'Usulen. Tabii. Ben usulü severim.'],
    [N, 'Leyla merdivenden çıkıyor. Arkasından bir lavanta kokusu, bir de yeşil bidonun hiç açılmamış kapağı kalıyor.']], next: 'z7' },

  z6: { set: 'mahzen', mood: 'yangin', on: ['leyla', 'cemil'], lines: [
    [N, 'Merdivene atılıyorsun. Alev ensende. Parmakların pardösünün kemerine değiyor, kayıyor, sonra yakalıyor. Leyla dönüyor.'],
    [N, 'Bir an yüz yüzesiniz. Alevin ışığında. Topuzu çözülmüş, saçları omzuna dökülmüş. Gözlerinde ne korku var ne öfke. Yalnızca bir hesap; tutmayan bir hesap.'],
    ['leyla', 'Bırak. Bu bodrum yanıyor. İkimiz de yanarız.'],
    [N, 'Bırakmıyorsun. Leyla seni itmeye çalışıyor; sargılı eli ilk kez işe yarıyor, göğsüne vuruyor. Sonra merdivenin başında bir gölge. Cemil Amir. Bastonu yok; iki kolunu açmış, kapıyı bir duvar gibi tutuyor.'],
    ['cemil', 'Hanımefendi. Gece vardiyası. Buyurun.'],
    [N, 'Arkanda, alevin içinden, Zeynep Nuri Amca’yı kolundan çekerek çıkarıyor. Nuri Amca bastonunu bırakmamış. Ceviz kutuyu da. Öksürüyor, gülüyor, yine öksürüyor.', 'nuri_asagi'],
    [N, 'Hüsnü bodruma bir kova su boşaltıyor, sonra bir kova daha. Gani yangın tüpüyle iniyor. Kutu sandığın üstünde, daktilo fıçıların arasında; Gani ikisini de kucaklayıp çıkarıyor. Kedi omzunda.']], next: 'z6c' },

  z6b: { set: 'mahzen', mood: 'yangin', on: ['leyla', 'zeynep'], lines: [
    [N, 'Geri dönüyorsun. Alevin içine. Nuri Amca rafların arasında, bastonunu kaldırmış, rehin kutularının üstüne düşen kıvılcımları söndürmeye çalışıyor. Seksen yaşında bir adam, bir bastonla, bir yangına karşı.', 'nuri_asagi'],
    [N, 'Bodrumda kimse yok. Alev rafları yalıyor. Kutu sandığın üstünde, daktilo fıçıların arasında. Kedi bir fıçının üstünde, tüyleri kabarmış, kıpırdamıyor.', 'nuri_yukari'],
    [N, 'Kutuyu kapıyorsun. Yedi taş. Daktilo ağır; kucaklıyorsun, metal gövde alevin sıcağıyla ellerini yakıyor. Bırakmıyorsun. Kedi omzuna sıçrıyor.'],
    [N, 'Nuri Amca’nın koluna giriyorsun. Kutu bir kolunda, daktilo öbür kolunda, kedi omzunda, Nuri Amca koltuğunun altında. Bunu nasıl taşıdığını hiç hatırlamayacaksın.', 'nuri_asagi'],
    [N, 'Merdivenin başında Zeynep. Leyla’nın bileğinde kelepçe. Leyla’yı yakalayan sen değilsin. Merdivenin üçüncü basamağında Leyla’nın ayağı bir şeye basmış; topuğu kaymış, düşmüş.'],
    [N, 'Basamakta bir kâğıt kayık. Ezik. Ilgaz’ın kayıklarından biri, cebinden düşmüş. Leyla’nın boyalı, kusursuz ayakkabısının topuğu onun üstünde kaymış.']], next: 'z6c' },

  z6c: { set: 'mahzen', mood: 'yangin', on: ['leyla', 'cemil', 'zeynep', 'ilgaz'], lines: [
    [N, 'Yukarıda Hüsnü’nün kovası, Gani’nin yangın tüpü, itfaiyenin sireni. Hepsi aynı anda. Bodrumun kapısından duman bir yılan gibi çıkıyor.'],
    [N, 'Sokağa çıkıyorsun. Nefes. Soğuk hava. Deniz kokusu. Arnavut kaldırımı ayaklarının altında ıslak.'],
    [N, 'Sokak dolu. Pencerelerde yüzler. Biri video çekiyor. Biri dua ediyor. İlk gecenin yangınının aynısı. Ama bu sefer kimse kaçmıyor.'],
    [N, 'Leyla ekip arabasının arka koltuğunda. Zeynep’in eski telsizinden çağırdığı tek bir ekip. Müdür Hikmet arabanın yanında, mendili elinde, Leyla’ya bakmıyor.', 'mudur_ara'],
    [N, 'Leyla ekip arabasının arka koltuğunda. Camın arkasından sana bakıyor. Topuzu çözük. Saçları dağınık. İlk kez bir şey eksik görünüyor.'],
    [N, 'Ilgaz eczanenin kapısında. Elinde ilk yardım çantası. Seni görüyor. Çantayı yere bırakıyor. Koşuyor.'],
    [N, 'Ellerin yanık. Avuçların. Bir pardösünün kemeri, bir daktilonun metali; bir şeyi bırakmamanın bedeli. Ilgaz ellerini avuçlarına alıp bakıyor.'],
    ['ilgaz', 'Bu yanığı ben tanırım. Biri bir şeyi bırakmamış.']],
    next: 'z7' },

  z7: { set: 'resmi_daire', bolum: 'Karakol · 04.30', mood: 'gece', on: ['zeynep', 'cemil'], lines: [
    [N, 'Karakolun ifade odası. Aynı masa, aynı eğik takvim, aynı titreyen floresan. On günde bu masanın üç tarafına oturdun. Bu gece dördüncü tarafında, kapının yanında, ayaktasın.'],
    [N, 'Masada yeşil kadife bir kutu, içinde yedi zümrüt. Yanında bir daktilo; yeşil, ağır, ş tuşu eğik. Daktilonun yanında bir lokum kutusu. Bir mavi defter. Bir yırtık zarf köşesi.', 'leyla_suclandi'],
    [N, 'Masada yeşil kadife bir kutu, içinde yedi zümrüt. Taşları bulan kişinin ifadesi alınıyor. Usulen.', 'sessiz_kaldi'],
    [N, 'Leyla karşıda oturuyor. Gözlüğü yok. Saçları omzunda. Sargılı eli masanın üstünde. Avukatı yok; istemiyor.', 'leyla_suclandi'],
    [N, 'Leyla karşıda oturuyor. Topuzunu yeniden toplamış. Gözlüğü burnunun ucunda. Sakin, kibar, yardımsever. Bir tanık.', 'sessiz_kaldi'],
    [N, 'Cemil Amir kapının pervazına yaslanmış. Bastonu yok; Nuri Amca geri almış. Ceketinin cebinden ince belli bardağını çıkarıp masaya koyuyor.'],
    [N, 'Hüsnü bir tepsiyle giriyor. Saat dört buçuk, ama Hüsnü tezgâhını hiç kapatmamış. Cemil Amir’in bardağına bakıyor. Doldurmuyor. Cemil Amir’e bakıyor.'],
    ['cemil', 'Bekle Hüsnü. Daha erken.'],
    [N, 'Zeynep masanın başında. Önünde yeşil kalemli defteri. Defteri açmıyor. Sana bakıyor.'],
    ['zeynep', 'Müdür dokuzda kuyumcunun önünde olacak. Basın da. Selin Doğan da. Bütün mahalle.'],
    ['zeynep', 'Kimliğin onda. Ama raporu sen yazacaksın. Bunu müdüre ben söyledim. İlk kez bir şeyi ona söyledim, sormadan.'],
    [N, 'Kalemi cebinden çıkarıyorsun. Ilgaz’ın çevirdiği gibi, düz. Ucunu boş bir kâğıda koyuyorsun.'],
    [N, 'Leyla bir kere başını kaldırıp sana bakıyor. Bir şey söyleyecek gibi oluyor. Kalemini düz tut, belki. Söylemiyor. Gözünü masadaki ince belli bardağa çeviriyor.', 'leyla_suclandi'],
    [N, 'Saat beşe geliyor. Pencereden avlu görünüyor; kurumuş sardunyalar, eski bisiklet. Gökyüzünün kenarı griye dönüyor. Bir martı avlunun duvarına konuyor.'],
    [N, 'Zeynep defterini sonunda açıyor. İlk sayfada, iki kez altı çizilmiş tek bir kelime: Sermet. Altına yeşil kalemle bir kelime daha yazıyor. Çizmiyor. Bir kere yeter.', 'leyla_suclandi'],
    [N, 'Yazmıyorsun daha. Önce sabah olsun. Her şeyin başladığı yerde.']],
    route: [['sessiz_kaldi', 'z_rapor_bos'], ['!delil_egri_s', 'z_rapor_l'], ['!delil_kopya_siparis', 'z_rapor_l'], ['delil_ayakkabi', 'z_rapor_tam'], ['delil_lavanta', 'z_rapor_tam'], ['', 'z_rapor_l']] },

  z_rapor_tam: { set: 'sokak', bolum: 'Sabah Raporu · 09.00', mood: 'safak', on: ['zeynep', 'cemil', 'nuri', 'husnu', 'ilgaz'], lines: [
    [N, 'Saat dokuz. Kuyumcunun önü. On gün önce bu kaldırımda bir yarım simit vardı. Bu sabah kaldırımda bir kedi oturuyor.'],
    [N, 'Bütün mahalle burada. Hüsnü tezgâhıyla, Nuri Amca bastonuyla, Kirkor Usta şapkasıyla, Gani motoruyla, fırıncının çırağı, bakkalın karısı, Şükran Hanım bir saksı menekşeyle. Melahat Teyze Selin’in koluna girmiş. Tarık önlüğüyle.'],
    [N, 'Ilgaz eczanenin kapısında. Önlüğü üstünde. Ellerin sargılı; Ilgaz’ın sargısı. Sıkı değil. Parmak uçların dışarıda.'],
    [N, 'Elinde rapor formu. Ve bu sefer, ilk kez, her satıra ne yazacağını biliyorsun. Halkalar tek tek yerine oturuyor.'],
    [N, 'Bir. Kırıklar kaldırımda. Vitrin içeriden kırıldı. Bir yalan içeriden başladı.'],
    [N, 'İki. Kadifedeki toz. Takım o gece vitrinde değildi. Yedi taşı iki ay önce bir eksperin stüdyosunda camla değiştirildi.'],
    [N, 'Üç. Bir taşçının çekmecesi. Yedi cam taşın siparişi ve cetvelli fotoğraflar. Arkalarında Aksoy Ekspertiz’in arşiv damgası.'],
    [N, 'Dört. Yedi satış vaadi, yedi rehin formunun arkasında. Hepsinde aynı ş, satırdan bir saç teli yukarıda. Elli dört mektupta, bir yanık büronun rafında, yirmi yıllık bir depo raporunda. Aynı daktilo.'],
    [N, 'Beş. Bir noterin çekmecesindeki zarfın kokusu. Elli dört mektubun, bir eczacının rafındaki şişelerin, bir bodrumun kokusu.', 'delil_lavanta'],
    [N, 'Beş. Bir merdivende bir çift temiz ayakkabı. Yanan bir bürodan dumanın içinden geçtiğini söyleyen ama geçmemiş bir kadın.', 'delil_ayakkabi'],
    [N, 'Altısı Kirkor’un, yedisi Sermet’in, sekizi Vedat’ın, dokuzu Behram’ın ve Kerem’in. Onu bir kedinin. Ama ilk beşi senin. Bir avukatın parmaklarını sokacağı bir boşluk yok.'],
    ['cemil', 'Ne yazacaksın çaylak? Her rapor bir seçimdir. Ama bu sefer seçim senin, avukatların değil.'],
    ['nuri', 'Ne yazarsan yaz {evlat}. Ama Saniye’nin bileziği bir daha o vitrine konmasın.'],
    [N, 'Müdürün arabası köşede. Müdür Hikmet iniyor. Mendili cebinde. Sana bakıyor, sonra Zeynep’e. Başını sallıyor ve bekliyor. Bu sefer bir cümle istemiyor.'],
    [N, 'Hüsnü tezgâhından bir bardak çay doldurup Cemil Amir’e uzatıyor. Cemil Amir bardağı almıyor; cebinden kendi ince belli bardağını çıkarıp uzatıyor. Hüsnü onu ağzına kadar dolduruyor.'],
    ['cemil', 'Bardak doldu çaylak. Şimdi sıra sende.'],
    [N, 'Kalemi doğru tutuyorsun. Ucunu kâğıda koyuyorsun.']],
    ipucu: 'Bütün halkalar elinde. Hepsini yazarsan bu sabah herkesin sabahı olur. Ama başka bir rapor yazmayı seçmek de hâlâ elinde.',
    choices: [
      { t: 'Hepsini yaz: cam, toz, taşçı, ş, ayakkabı. Leyla Aksoy’un adını ilk sayfaya koy.', to: 'e5', set: 'rapor_tam', guven: { zeynep: +1, cemil: +1 } },
      { t: 'Raporu bu gece, eczanede, Ilgaz’ın yanında yaz', to: 'e7', if: 'ilgaz>=4', set: 'rapor_ilgaz', guven: { ilgaz: +1 } },
      { t: 'Yalnızca kesin olanı yaz. Gerisi savcının işi.', to: 'e1', set: 'rapor_kural', guven: { zeynep: +1 } },
      { t: 'Kalemi bırak. Mahalleyi Hüsnü’nün taburelerine oturt, herkesin önünde konuş.', to: 'e2', if: 'cemil>=3', set: 'rapor_mahalle', guven: { cemil: +1 } },
      { t: 'Raporun altına bir tanık daha ekle: kırık vitrinin önünde patisini yalayan tekir', to: 'e3', if: 'kutu_acildi', set: 'rapor_kedi', guven: { cemil: +1 } }] },

  z_rapor_l: { set: 'sokak', bolum: 'Sabah Raporu · 09.00', mood: 'safak', on: ['zeynep', 'cemil', 'nuri', 'husnu', 'ilgaz'], lines: [
    [N, 'Saat dokuz. Kuyumcunun önü. On gün önce bu kaldırımda bir yarım simit vardı. Bu sabah kaldırımda bir kedi oturuyor.'],
    [N, 'Bütün mahalle burada. Hüsnü tezgâhıyla, Nuri Amca bastonuyla, Kirkor Usta şapkasıyla, Gani motoruyla. Ilgaz eczanenin kapısında, önlüğüyle.'],
    [N, 'Elinde rapor formu. Boş satırlar. Yazacakların var, ama bir şeyler eksik. Bir halka. Leyla’nın avukatlarının parmaklarını sokacağı bir boşluk.'],
    [N, 'Belki taşçının çekmecesindeki dosyayı almadın; yalnızca bir anı dinledin. Belki bir zarfın kokusuna, bir merdivendeki ayakkabıya bakmadın. Bir tek halka eksikse zincir kopar.'],
    [N, 'Leyla ekip arabasının arka koltuğunda. Avukatı yolda. Bu sefer bir değil, üç avukat. Biri sabah Karaköy’den bir uçakla gelmiş.'],
    ['cemil', 'Ne yazacaksın çaylak? Her rapor bir seçimdir. Kimse her şeyi yazamaz.'],
    ['nuri', 'Ne yazarsan yaz {evlat}. Ama Saniye’nin bileziği bir daha o vitrine konmasın.'],
    [N, 'Hüsnü bir bardak çayı Cemil Amir’e uzatıyor. Cemil Amir kendi ince belli bardağını çıkarıyor. Hüsnü dolduruyor. Cemil Amir bardağa bakıyor ama içmiyor. Vaka çözüldü mü, emin değil.'],
    [N, 'Kalemi doğru tutuyorsun. Ucunu kâğıda koyuyorsun.']],
    ipucu: 'Elindeki delillerin yetmediği yerde ya kurala ya mahalleye ya bir kediye ya da bir eczacıya yaslanırsın.',
    choices: [
      { t: 'Raporu bu gece, eczanede, Ilgaz’ın yanında yaz', to: 'e7', if: 'ilgaz>=4', set: 'rapor_ilgaz', guven: { ilgaz: +1 } },
      { t: 'Yalnızca kesin olanı yaz. Gerisi savcının işi.', to: 'e1', set: 'rapor_kural', guven: { zeynep: +1 } },
      { t: 'Kalemi bırak. Mahalleyi Hüsnü’nün taburelerine oturt, herkesin önünde konuş.', to: 'e2', if: 'cemil>=3', set: 'rapor_mahalle', guven: { cemil: +1 } },
      { t: 'Raporun altına bir tanık daha ekle: kırık vitrinin önünde patisini yalayan tekir', to: 'e3', if: 'kutu_acildi', set: 'rapor_kedi', guven: { cemil: +1 } }] },

  z_rapor_bos: { set: 'sokak', bolum: 'Sabah Raporu · 09.00', mood: 'safak', on: ['zeynep', 'cemil', 'nuri', 'husnu'], lines: [
    [N, 'Saat dokuz. Kuyumcunun önü. Bütün mahalle burada. Leyla da burada; müdürün yanında, topuzu yerinde, bir basın mensubuna taşların nasıl bulunduğunu anlatıyor.'],
    [N, 'Bodrumda hiçbir şey söylemedin. Leyla da söylemedi. İkiniz de neyi bildiğinizi biliyorsunuz. Bir sessizlik bir delil değildir.'],
    [N, 'Elinde rapor formu. Boş satırlar. Leyla’nın adını yazarsan elinde neyin olduğunu bilmiyorsun. Yazmazsan bir isim eksik kalıyor; en büyük isim.'],
    ['cemil', 'Ne yazacaksın çaylak? Bazen bir rapor bir başlangıçtır. Bazen bir son.'],
    ['nuri', 'Ne yazarsan yaz {evlat}. Ama Saniye’nin bileziği bir daha o vitrine konmasın.'],
    [N, 'Leyla anlatmayı bitirip sana dönüyor. Gülümsüyor. Kalemini düz tut, diyor bakışı.'],
    [N, 'Kalemi doğru tutuyorsun. Ucunu kâğıda koyuyorsun.']],
    ipucu: 'İsimsiz bir rapor bir dosyayı kapatır, bir mahalle ise bir dosyayı hiç kapatmaz. Bir kedi de bazen bir isim kadar konuşur.',
    choices: [
      { t: 'Yalnızca kesin olanı yaz. Gerisi savcının işi.', to: 'e1', set: 'rapor_kural', guven: { zeynep: +1 } },
      { t: 'Kalemi bırak. Mahalleyi Hüsnü’nün taburelerine oturt, herkesin önünde konuş.', to: 'e2', if: 'cemil>=3', set: 'rapor_mahalle', guven: { cemil: +1 } },
      { t: 'Raporun altına bir tanık daha ekle: kırık vitrinin önünde patisini yalayan tekir', to: 'e3', if: 'kutu_acildi', set: 'rapor_kedi', guven: { cemil: +1 } }] },

  e1: { ...sonlar.e1, t: 'Raporu kurala göre yazıyorsun. Yalnızca kesin olanı. Vitrini Tarık kırdı, Nuri Amca’nın kapısını Tarık yaktı. Rumelikavağı’ndaki evi Vedat yaktı. Noter Cengiz kimseyi görmeden yedi mührü bastı. Sermet kâğıtları taşıdı, Behram evleri aldı. Bileziği kırık camdan Nuri Amca aldı. Gerisi savcının işi. Müdür raporu beğeniyor, kimliğini geri veriyor. Öğleden sonra üç avukat geliyor; “Hanımefendi” diye birinin varlığı “ispatsız bir mahalle söylentisi” olarak dosyada kalıyor. Leyla Aksoy bir hafta sonra yeni bir büro açıyor, Nişantaşı’nda; kapısında yine pirinç bir tabela. Yokuştaki altı evin dosyası kapalı kalıyor. Nuri Amca hırsızlıktan ertelenmiş bir ceza alıyor; tapusu ona kalıyor ama bir kış sonra mavi evin anahtarını taş kuyunun kenarına bırakıp Hüsnü’nün evine taşınıyor. Bir ay sonra Sarıyer’de, Melahat Teyze’nin boşluğunda ilk kule yükseliyor. Kirkor Usta bir sabah yeniden ölüyor; bu sefer cenazesine bütün çarşı gidiyor. Tekir kedi bir sabah çıkmazdan çıkıp gidiyor. Cemil Amir raporu imzalarken yüzüne bakmıyor: “Doğru olanı yaptın çaylak. Ama doğru olan her zaman iyi gelmez.” İnce belli bardağı yarım kalıyor. Jenerik akarken fonda hüzünlü bir bağlama çalıyor.' },

  e2: { ...sonlar.e2, t: 'Kalemi bırakıyorsun. Hüsnü taburelerini kaldırıma diziyor; Saffet’i, Kerem’i, Behram’ı, müdürü, Noter Cengiz’i, Sermet’in tekerlekli sandalyesini, bütün mahallenin gözü önünde aynı sıraya oturtuyorsunuz. Herkes kendi halkasını anlatıyor. Saffet sigorta ihbarını o sabah geri çekiyor. Behram yedi parselin satışını iptal ettiriyor, Melahat Teyze’nin boşluğuna kendi parasıyla beyaz, cumbalı bir ev yaptırmaya söz veriyor. Şükran Hanım yedi dosyanın yedisine de kırmızı etiket yapıştırıyor. Leyla’nın adı raporda bir kez geçiyor, kenarda; mahallenin söylediği, savcının ise duyduğu bir isim. Selin Doğan haberi ertesi sabah yazıyor; manşette bir ş harfi. Bilezik Nuri Amca’da kalıyor; karşılığında o da her sabah dükkânın yeni camını silecek. Zeynep raporu okuyunca kalemini kapatıp uzun süre pencereden dışarı bakıyor, sonra imzalıyor. Ilgaz o akşam eczanenin önüne iki tabure koyuyor. Cemil Amir sırtına vuruyor: “Bu mahallede polislik böyle yapılır.” Ekip minibüsünde çaylar tazeleniyor. Son sahne: herkes aynı sofrada.' },

  e3: { ...sonlar.e3, t: 'Raporun altına iki imza atılıyor: seninki ve bir pati izi. Davayı çözen, mahallenin tekir kedisi çıkıyor. Kedi aylardır Saffet’in bodrumundaki rehin kutularından, bir haftadır da Leyla’nın kadife kutusundan parlak ne bulursa çıkmazdaki karton kutuya taşımış: üç yüzük, bir kol saati, kırmızı etiketli bir arka kapı anahtarı, zümrüt küpenin ikizi, gerdanlığın yedinci taşı ve Cemil Amir’in iki yıldır kayıp olan düdüğü. Yüzükler ve saat, yokuştaki altı yaşlının rehinleri çıkıyor; sahiplerine birer birer geri veriliyor. Müdür dosyayı okuyunca gözlüğünü çıkarıp uzun süre tavana bakıyor, sonra havalandırma deliğinin fotoğrafını istiyor ve fotoğrafı görünce gülmemek için öksürüyor. Leyla Aksoy’un üç avukatı her şeye itiraz ediyor ama bir kedinin ifadesine nasıl itiraz edileceğini bilemiyorlar. Kirkor Usta kediye cam bir mama kabı kesiyor, kenarlarından biri eğik. Ertesi gün kedi ekibe “fahri iz sürücü” olarak atanıyor, Cemil Amir düdüğünü bir daha boynundan çıkarmıyor. Dizi polisiyeden çıkıp belgesele dönüyor: Mahallenin Kedileri, her salı.' },

  e4: { ...sonlar.e4, set: 'mahzen', t: 'On dakika içinde kuyumcunun önünde altı ekip, bir helikopter, iki itfaiye aracı, bir bomba imha robotu ve bir canlı yayın aracı var. Projektörler dar sokağı gündüze çeviriyor, Hüsnü’nün tezgâhı bir sahne gibi aydınlanıyor. Bodrumun kapısı canlı yayında kırılıyor. İçeride zümrüt yok, daktilo yok, Leyla yok. Yalnızca bir tekir kedi var; ağzında yeşil bir taş, kameraya bakıyor. Leyla telsizin ilk cızırtısında han avlusundaki kapıdan, kendi yağlattığı kapıdan, çıkıp gitmiş; kutuyu ve daktiloyu da almış. Kedinin ağzındaki taş cam çıkıyor; kenarlarından biri eğik. Canlı yayının sunucusu kediyi kucağına alıp kameraya “İşte operasyonun kahramanı” diyor; kedi sunucuyu tırmalıyor ve görüntü o akşam bütün kanallarda dönüyor. Ertesi sabahın manşeti: “Dev operasyonla kedi yakalandı.” Müdür Hikmet seni arşive veriyor. Arşivde en azından 2004 dosyası var. Bir de eski, gri bir karakol daktilosu. Onun ş tuşu tökezlemiyor.' },

  e5: { ...sonlar.e5, t: 'Rapor dokuz sayfa sürüyor ve müdür dokuz sayfayı da ayakta okuyor. Kaldırımdaki cam, tozlu kadife, bir taşçının çekmecesindeki damga, yedi kâğıdın, elli dört mektubun ve yirmi yıllık bir raporun aynı yerden tökezleyen ş’si, bir merdivende bir çift temiz ayakkabı. Öğlene kadar Leyla Aksoy kundaklama, sahtecilik, kişiyi hürriyetinden yoksun kılma ve dolandırıcılıktan tutuklanıyor; avukatları ikinci duruşmada çekiliyor. Yedi zümrüt gerdanlığa geri dönüyor, gerdanlık sigortaya, dört milyon Saffet’in senetlerine değil, yedi evin sahiplerine ayrılan bir fona. Yokuştaki ve kıyıdaki yedi evin dosyası yeniden açılıyor; Melahat Teyze’nin boşluğuna beyaz, cumbalı bir ev çiziliyor, bu sefer maviye boyanacak. Noter, Vedat, Sermet ve Behram birer birer konuşuyor; Kerem tanık sandalyesinde kardeşinin yüzüne bakarak. Kirkor Usta’nın camları müzeye gidiyor, eğik kenarlarıyla. Tarık her şeyi anlatıyor ve bir gün bunun için sana teşekkür edecek. Zeynep kimliğini masaya bırakırken yalnızca “İyi yazmışsın” diyor; Cemil Amir ince belli bardağını ağzına kadar doldurup sana uzatıyor. Akşam Nuri Amca, bileğinde Saniye’nin bileziği, ceviz kapının önünde bir simidi ikiye bölüyor. Yarısı sana. Ilgaz’ın termosundaki çay hâlâ sıcak ve bu sefer taş kuyunun kenarında içiliyor. Tekir kedi kapının eşiğinde uyuyor. Gece vardiyan başlamak üzere.' },

  e6: { ...sonlar.e6, t: 'Kalemi kâğıda koyuyorsun. Behram Tuna. İmza. Leyla kâğıdı alıp katlıyor, sana teşekkür ediyor ve bidonun kapağını hiç açmadan merdivenden çıkıyor. Sabah dokuzda kuyumcunun önünde müdür seni kucaklıyor, kimliğini geri veriyor; flaşlar patlıyor. Behram aynı gün gözaltına alınıyor, Saffet’in bodrumunda bulunan daktilo onun aleyhine delil oluyor. Behram mahkemede “Ben alıcıyım” diye bağırıyor; kimse dinlemiyor. Kerem davadan çekiliyor, Zeynep seninle bir daha aynı masada kahve içmiyor. Bir ay sonra Leyla’nın yeni bürosunun açılışına bir davetiye geliyor. Zarfın içinde bir kart ve küçük, yeşil, temiz bir taş. Kenarlarından biri eğik. Kartta daktiloyla yazılmış tek satır: “Teşekkürler ortağım.” Ş harfi satırdan bir saç teli yukarıda. Taşı avucunda tutuyorsun. Temiz zümrüt yalan söyler. Kıyıda bir ev daha yanıyor; bu sefer Fenerkapı’da. Gece vardiyan uzun.' },

  e7: { ...sonlar.e7, t: 'Raporu o gece eczanede yazıyorsun. Tezgâhın arkasında iki tabure, bir termos, kâğıt kayıklardan bir filo. Ilgaz her sayfayı senden önce okuyor, bir eczacının titizliğiyle virgülleri düzeltiyor, bir yerde “burada bir ş eksik” deyip gülüyor. Gece biri kapıyı çalıyor: bir taksi şoförü baş ağrısı için. Ilgaz ilacını veriyor, sen rapora bir satır daha ekliyorsun. Sabah dokuzda rapor müdürün masasında; Leyla Aksoy’un adı ilk sayfada. Avukatlar bir şeyleri dağıtıyor, bir şeyleri dağıtamıyor; dava uzun sürecek ama Leyla’nın kapısındaki pirinç tabela sökülüyor. Kimliğin geri geliyor. Bir hafta sonra yeni nöbet çizelgesi asılıyor; senin gece vardiyan Ilgaz’ın nöbetiyle aynı günlere denk geliyor. Cemil Amir bunu kimin ayarladığını söylemiyor. Her gece üçte devriyen eczanenin önünden geçiyor; kapı açık, termos dolu. Nuri Amca bir sabah ikinizi tezgâhın arkasında uyuyakalmış buluyor, üstünüze Saniye’nin ördüğü bir şal örtüp çıkıyor. Hüsnü bütün mahalleye anlatıyor. Kimse inanmamış gibi yapıyor. Tezgâhın üstündeki kâğıt kayıklardan birinin içinde, Ilgaz’ın el yazısıyla iki kelime: Kapı açık.' }
} };
