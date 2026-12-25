import { N } from '../_ortak.js';
import { kadro } from './kadro.js';
import { sonlar } from './sonlar.js';

// Hırsız Simit Bıraktı · Bölüm 10 (sezon finali): "Parola: Simit"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Gece on bir, Saffet'in bodrumu. Hüsnü'nün tezgâhında ekip: Necati Kaya'nın eski telsizleri, parola "simit". Ilgaz'ın reçetesi.
// Bodrumda Leyla: altı gerçek taş, "Behram'ın raporu", örtülü Olympia, bir bidon. Kedi yedinci taşı getirir; Leyla "dün akşam yedi
// koymuştum" diye ağzından kaçırır. Suçlama, yangın, karakolda sabaha karşı ve sabah dokuzda rapor.
// Mekânlar: sokak (kuyumcunun sokağı, eczane), mahzen (bodrum), resmi_daire (karakol).
// Okunan önceki bayraklar: k1_*, k2_*, k3_*, k4_*, k5_*, k6_*, k7_*, k8_*, k9_*, delil_* ve ölçerler.
// Büyük kararlar: k10_nuri_asagi / k10_nuri_yukari (z1b) · k10_suc_behram / _leyla / _telsiz / _sus (z4a, z4b) ·
//   k10_leyla_yakala / k10_tas_kurtar (z5x) · k10_son_* (z_rapor_l, z_rapor_bos; yalnızca açılmış sonlar).
// Son kapıları bu bölümün sahnelerinde konur; her kapı kararı bir gizli sayaç da artırır (kp_*), çünkü yol testi son bölümde
// bayrakları değil ölçerleri ayırt eder:
//   kapi_mahalle (z1m: k2_gani_dinle ya da k1_yangin_kalabalik, cemil>=3)   -> e2 Mahalle Usulü
//   kapi_kaya    (z1z: k9_kerem_tanik, zeynep>=4)                             -> e8 Babanın Telsizi (yalnızca Leyla suçlanınca)
//   kapi_kedi    (z1e: k3_kutu_ac, kedinin yolundan girmek)                   -> e3 Tekir Dosyası
//   kapi_ilgaz   (z2a: k9_ilgaz_bende, ilgaz>=4)                              -> e7 İki Kişilik Nöbet (yalnızca Leyla suçlanınca)
//   kapi_tam     (z7t: Leyla suçlandı + egri_s + kopya_siparis + ayakkabi ya da lavanta) -> e5 Tam Rapor
//   Telsizle bütün ekipler (z4a: k3_baskin_ekip ya da k4_mudur_sus) -> e4 · Behram'ı suçlamak -> e6 · e1 her zaman açık.
// Mini oyunlar: g10sira bodrumdan önce halkalar (sıra) · z5x süreli karar.

export const cast = { leyla: kadro.leyla, kirkor: kadro.kirkor, selin: kadro.selin, mudur: kadro.mudur, kerem: kadro.kerem, behram: kadro.behram, gani: kadro.gani };

export const bolum10 = { set: 'sokak', start: 'z0',
  onceki: [
    ['Leyla gece yarısı yazdı: “Yedi gerçek taşı buldum. Saffet’in bodrumu. Nuri Bey’i de getir. Yalnız gel.”'],
    ['Leyla’nın teklifini düşüneceğini söyledin.', 'k9_leyla_oyna'],
    ['Leyla’nın yüzüne Kirkor’un adını söyledin.', 'k9_leyla_kirkor'],
    ['Taş kuyunun başında Ilgaz’a “Ben de” dedin.', 'k9_ilgaz_bende'],
    ['Ilgaz’a cevabını bu geceden sonraya bıraktın.', 'k9_ilgaz_sonra'],
    ['Kerem’i tanık olarak savcılığa çağırdın.', 'k9_kerem_tanik'],
    ['Kerem’in tanıklığını geri çevirdin.', 'k9_kerem_git']],
  gorevler: [
    { id: 'e10_simit', ad: 'Parola: simit', alt: 'Bir bodrum, yedi taş, bir eksper. Yukarıda bütün mahalle bekliyor.',
      adimlar: [{ id: 'ekip', ad: 'Ekibi tezgâhta topla' }, { id: 'giris', ad: 'Bodruma bir yol seç' }, { id: 'halka', ad: 'Halkaları sırala' },
        { id: 'isim', ad: 'Bir isim söyle' }], gerek: 3,
      odul: { not: 'Bu gece kimin yanında durduysan, sabah raporun altında o var.' } }],
  nodes: {

  z0: { set: 'mahzen', mood: 'gergin', soguk: true, lines: [
    [N, 'Taş bir merdiven. Bir gaz lambası, bir kadife kutu, bir bidon.'],
    [N, 'Cebinde bir telsiz bir kez cızırdıyor. Yukarıda biri tek bir kelimeyi bekliyor.'],
    [N, 'Kelime simit.']],
    next: 'z1' },

  z1: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 10 · Parola: Simit', on: ['husnu', 'cemil', 'zeynep', 'nuri'], lines: [
    [N, 'Saat dokuz. Çınaraltı’nın dar sokağı; ıslak arnavut kaldırımı, gece yarısı bile yanan pencereler. Kuyumcunun vitrinindeki tahtada tebeşirden bir kedi.'],
    [N, 'Hüsnü’nün tezgâhının önünde bir kalabalık var, ama kimse kalabalık olduğunu belli etmiyor. Herkes simit almaya gelmiş gibi.'],
    [N, 'Cemil Amir taburede, alçılı bacağı uzatılmış. Zeynep sivil, yakası kalkık. Cebinden üç eski, bantlı el telsizi çıkarıyor.'],
    ['zeynep', 'Babamın ekibinden kalma. Karakolun frekansında değil. Yalnızca bizim. Cemil Amir’in, benim, bir de seninki.'],
    ['cemil', 'Necati’nin telsizleri. Pilleri yeni. Hüsnü aldı, parasını almadı. Otuz yıldır bu mahallenin parasını almıyor, nasıl zengin olmadı anlamıyorum.'],
    ['husnu', 'Zengin oldum Cemil. Bak, herkes burada.']],
    tepki: [{ satir: 5, secenekler: [{ t: 'Herkes burada.', y: 1, cevap: 'Herkes. Bir tek simit yetmiyor.' }, { t: '(telsizi al)', y: 0 }] }],
    next: 'z1h' },

  z1h: { set: 'sokak', mood: 'gece', on: ['husnu', 'nuri', 'kirkor?k8_kirkor_soz', 'tarik?k3_tarik_dayi', 'selin?k5_selin_ortak', 'gani?k2_gani_dinle'], lines: [
    [N, 'Kirkor Usta Nuri Amca’nın yanında, beli bükük, çayını iki eliyle tutuyor. Üç gün önce ölüydü.', 'k8_kirkor_soz'],
    [N, 'Kirkor karakolun arka odasında; dosyası delil odasında. Nöbetçi memur ona tavla öğretiyormuş.', 'k8_kirkor_dosya&!kirkor_nuri'],
    [N, 'Kirkor Nuri Amca’nın evinde, pencerenin arkasında; dosyası delil odasında. Bu gece kapıdan çıkmayacağına söz verdi.', 'k8_kirkor_dosya&kirkor_nuri'],
    [N, 'Tarık Hüsnü’nün önlüğüyle tezgâhın arkasında, han avlusunun kapısına bakan köşede simit satıyor; nöbette.', 'k3_tarik_dayi'],
    [N, 'Selin bir sokak lambasının altında, telefonu elinde. Kayıt yapmıyor; yalnızca orada, şahit olarak.', 'k5_selin_ortak'],
    [N, 'Gani motorunu köşeye çekmiş. Sepette hurda değil, kırmızı bir yangın tüpü var.', 'k2_gani_dinle'],
    [N, 'Nuri Amca takım elbisesi ve kravatıyla, koltuğunun altında içinde lup, cımbız ve eğe olan ceviz bir kutu.']],
    next: 'z1r' },

  z1r: { route: [['k2_gani_dinle', 'z1m'], ['k1_yangin_kalabalik', 'z1m'], ['', 'z1n']] },

  z1m: { set: 'sokak', mood: 'gece', on: ['husnu', 'cemil'], soru: 'Hüsnü mahalleyi uyandırsın mı?', lines: [
    ['husnu', 'Evlat, bir şey söyleyeyim. O gece kovamı elimden aldın. Bu mahalle seni sever.', 'k1_yangin_kalabalik'],
    ['husnu', 'Gani de geldi. Kimse çağırmadı, kendi geldi. Kalabalık ona bakmıştı, sen ona bakmıştın.', 'k2_gani_dinle'],
    ['husnu', 'İstersen bütün yokuşu uyandırırım. Sabah dokuzda herkes kuyumcunun önünde olur. Bir mahalle şahit olur.']],
    ipucu: 'Bir mahalle şahit olursa rapor başka türlü yazılır. Ama mahalleyi çağırmak için o mahallenin amirine güvenmen lazım.',
    choices: [
      { t: '“Uyandır Hüsnü Abi. Sabah herkes orada olsun.”', to: 'z1b', if: 'cemil>=3', set: 'kapi_mahalle', guven: { cemil: +1, kp_mahalle: +1 }, adim: 'e10_simit.ekip' },
      { t: '“Bu gece sessiz olsun Hüsnü Abi.”', to: 'z1b', set: 'mahalle_sus', adim: 'e10_simit.ekip' }] },

  z1n: { set: 'sokak', mood: 'gece', on: ['husnu', 'cemil'], soru: 'Hüsnü’ye ne diyeceksin?', lines: [
    ['husnu', 'Kalabalık yok bu gece evlat. Mahalle bir şey olduğunu biliyor ama kimse kapıdan çıkmıyor. Gani bile gelmedi.', 'k2_gani_gozalti'],
    ['husnu', 'Yokuş uyuyor. İyi de, kötü de. Ben buradayım ama.']],
    ipucu: 'Bu gece mahalle seninle değil. Yine de birinin yanında durması gerek.',
    choices: [
      { t: '“Sen yeter Hüsnü Abi.”', to: 'z1b', set: 'husnu_yeter', guven: { cemil: +1 }, adim: 'e10_simit.ekip' },
      { t: '“Telsizi aç, bekle.”', to: 'z1b', set: 'husnu_bekle', adim: 'e10_simit.ekip' }] },

  z1b: { set: 'sokak', mood: 'gece', on: ['nuri', 'kirkor?k8_kirkor_soz', 'cemil', 'zeynep'], soru: 'Nuri Amca seninle inecek mi?', lines: [
    ['zeynep', 'Plan basit. Sen iniyorsun. Leyla seni bekliyor. Biz yukarıdayız. Telsiz açık. Bir kelime dersen ineriz.'],
    ['cemil', 'Simit. Simit dersen ineriz. Bodrumda kimse simit demez.'],
    [N, 'Nuri Amca bastonunu yere bir kez vuruyor.'],
    ['nuri', 'O kadın beni de çağırdı. Taşları tanısın diye. Ben de gelirim. Seksen yaşındayım, bir bodrumdan korkacak değilim.'],
    ['kirkor', 'Nuri, gitme. O kadın seni bir sebeple çağırdı. Sebebini ben biliyorum, sen bilmiyorsun.', 'k8_kirkor_soz'],
    ['cemil', 'Nuri’yi bir bodruma sokmak... Benim bacağım tutsa ben inerdim. Sen bilirsin çaylak.', 'k8_kirkor_dosya']],
    ipucu: 'Nuri Amca taşları senden iyi tanır ve o kadını da tanıyabilir. Ama o merdiven seksen yaşında bir adam için kısa değil.',
    choices: [
      { t: '“Benimle gelin Nuri Amca. Bir adım arkamda.”', to: 'z1c', set: 'k10_nuri_asagi', guven: { cemil: +1 },
        buyuk: 'Nuri Amca’yı bodruma, bir adım arkana aldın.' },
      { t: '“Siz yukarıda kalın. Taşları ben getiririm.”', to: 'z1c', set: 'k10_nuri_yukari', guven: { zeynep: +1 },
        buyuk: 'Nuri Amca’yı yukarıda bıraktın. Taşları sen getireceksin.' }] },

  z1c: { set: 'sokak', mood: 'gece', on: ['nuri', 'zeynep'], lines: [
    [N, 'Nuri Amca başını sallayıp ceviz kutuyu sana uzatıyor. “Sen taşı” diyor; kendisi yalnızca bastonunu taşıyacak.', 'k10_nuri_asagi'],
    ['nuri', 'Peki evlat. Ama bir taş getirirsen önce bana göster.', 'k10_nuri_yukari'],
    [N, 'Zeynep telsizini kemerine takıyor, sonra bir an duruyor. Telefonuna bakıyor.']],
    next: 'z1zr' },

  z1zr: { route: [['k9_kerem_tanik', 'z1z'], ['', 'z1e']] },

  z1z: { set: 'sokak', mood: 'gece', on: ['zeynep'], soru: 'Kerem’i çağıracak mısın?', lines: [
    ['zeynep', 'Kerem bu sabah altı saat ifade verdi. Ben koridorda bekledim. İçeri girmedim. Çıkınca bana bir şişe ayran uzattı.', 'k9_kerem_tanik'],
    ['zeynep', 'Kerem’i geri çevirmişsin. Bütün gün aramadı. Akşam tek satır yazdı: “Yokuşun dibindeyim.”', 'k9_kerem_git'],
    ['zeynep', 'Şimdi arabasında, yokuşun dibinde. Gelmek istiyor. Ben istemiyorum. Galiba istiyorum.'],
    [N, 'Zeynep’in elinde telsiz. Bir an bırakmak istemiyor gibi tutuyor.']],
    ipucu: 'Bir ağabeyi bu gece bir telsizin başına koymak altı yıllık bir kapıyı açar. Ama o kapıyı Zeynep’in sana ne kadar güvendiği açar.',
    choices: [
      { t: '“Arayın komiserim. Telsizi Kerem Bey tutsun, siz merdiveni.”', to: 'z1e', if: 'zeynep>=4', set: 'kapi_kaya', guven: { zeynep: +1, kp_kaya: +1 } },
      { t: '“Bu gece onu karıştırmayalım komiserim.”', to: 'z1e', set: 'kerem_disari' }] },

  z1e: { set: 'sokak', mood: 'gece', on: ['cemil', 'kerem?kapi_kaya'], soru: 'Bodruma nereden gireceksin?', lines: [
    [N, 'Zeynep numarayı çeviriyor. İki dakika sonra Kerem yokuşu çıkıyor; Zeynep ona bir telsiz uzatıyor. Kardeşler birbirine bakmadan yan yana duruyor.', 'kapi_kaya'],
    [N, 'Leyla seni arka kapıdan, otuz yıldır gıcırdayan kapıdan bekliyor.'],
    [N, 'Han avlusunun da bir kapısı var ve Tarık’ın anahtarı cebinde: BODRUM. O kapıdan girersen Leyla’nın beklemediği bir yerden çıkarsın.', 'k3_tarik_dayi'],
    [N, 'Bir de çıkmazdaki fırının kırık penceresi var, kedinin kutusu. Oradan kuyumcunun bodrumuna kedi boyunda bir havalandırma uzanıyor.', 'k3_kutu_ac'],
    ['cemil', 'Arka kapı gıcırdar çaylak. Leyla kapının sesini duyunca hazır olur. Ama hazır olan biri de bazen rahatlar. Rahatlayan konuşur.']],
    ipucu: 'Gıcırdayan kapı seni haber verir. Başka bir kapı ya da başka bir yol, onu hazırlıksız yakalar.',
    choices: [
      { t: 'Arka kapıdan, gıcırdayan kapıdan gir', to: 'z2r', set: 'giris_arka', adim: 'e10_simit.giris' },
      { t: 'Han avlusundaki bodrum kapısını Tarık’ın anahtarıyla aç', to: 'z2r', if: 'k3_tarik_dayi', set: 'giris_han', guven: { cemil: +1 }, adim: 'e10_simit.giris' },
      { t: 'Çıkmaza in: kedinin yolundan, havalandırmadan sürün', to: 'z2r', if: 'k3_kutu_ac', set: ['giris_kedi', 'kapi_kedi'], guven: { kp_kedi: +1 }, adim: 'e10_simit.giris' }] },

  z2r: { route: [['k9_ilgaz_bende', 'z2a'], ['', 'z2b']] },

  z2a: { set: 'sokak', mood: 'gece', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    [N, 'Yirmi dakikan var; ayakların seni eczaneye götürüyor. Kırık camda hâlâ o karton: Açığız. Gece de.'],
    [N, 'Ilgaz tezgâhın arkasında, önünde yüzden fazla kâğıt kayık. Dün gece kuyunun başında ona “ben de” demiştin.'],
    ['ilgaz', 'Bütün gün katladım. Sayma. Kırk yedide bıraktım saymayı.'],
    [N, 'Tezgâhta bir reçete. Hasta adı: Çaylak. İlaç: Dön. Doz: Bir kere, gece yarısından önce. Kaşe yok, imza var.'],
    ['ilgaz', 'Ben burada olacağım. Nöbet. Biri dönerse kapıyı açacak biri lazım.']],
    ipucu: 'Bu reçete bir söz istiyor. Ilgaz’ın gözünde ne kadar yer edindiysen, o kadarını verebilirsin.',
    choices: [
      { t: 'Ilgaz’ın alnına, gözlüğünün hemen üstüne bir öpücük kondur: “Kapıyı açık bırak. Raporu birlikte yazarız.”', to: 'z3', if: 'ilgaz>=4', set: 'kapi_ilgaz', guven: { ilgaz: +1, kp_ilgaz: +1 } },
      { t: 'Elini sık: “Bir şey olursa Zeynep’e söyle.”', to: 'z3', set: 'ilgaz_veda' }] },

  z2b: { set: 'sokak', mood: 'gece', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    [N, 'Yirmi dakikan var; ayakların seni eczaneye götürüyor. Ilgaz tezgâhın arkasında, önünde kâğıt kayıklar.'],
    ['ilgaz', 'Bu geceden sonra demiştin. Gece daha bitmedi. Ben bekliyorum.', 'k9_ilgaz_sonra'],
    ['ilgaz', 'Fenerin pili yeni mi? Yeni. Kalemin? Düz tut. Raporu sen yazacaksın, herkes öyle diyor.'],
    [N, 'Ilgaz kâğıt kayıklardan birini senin cebine koyuyor. Cebine batmıyor.']],
    ipucu: 'Ilgaz bekliyor. Bu gece bir şey söylemezsen sabah da söylemek zor olur.',
    choices: [
      { t: '“Sabah ilk sana geleceğim.”', to: 'z3', set: 'ilgaz_sabah', guven: { ilgaz: +1 } },
      { t: 'Gülümse, kapıdan çık.', to: 'z3', set: 'ilgaz_gulumse' }] },

  z3: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?k10_nuri_asagi'], lines: [
    [N, 'Arka kapıyı ittiğinde o uzun, yaşlı gıcırtı yükseliyor. Arka odadan taş merdiven aşağı iniyor.', 'giris_arka'],
    [N, 'Han avlusunda toprağa gömülmüş gibi alçak bir demir kapı. Tarık’ın anahtarı bir takılıp dönüyor. Kapı gıcırdamıyor; biri yakın zamanda yağlamış.', 'giris_han'],
    [N, 'Fırının kırık penceresi, boş karton, duvarın dibinde kedi boyunda karanlık bir delik. Feneri ağzına alıp sürünüyorsun; önünde iki yeşil göz yol gösteriyor.', 'giris_kedi'],
    [N, 'Bodrum: kemerli taş tavan, fıçılar, raflarda kırmızı etiketli rehin kutuları. Taş basamağın üstünde bir gaz lambası ve açık, yeşil bir kadife kutu; içinde altı büyük, sisli taş.'],
    [N, 'Sandığın başında Leyla: lacivert pardösü, yakasında lale broş, sargılı eli fuların içinde, topuzu yerinde. Fıçıların arasında gri bir örtüyle örtülü ağır, dikdörtgen bir şey.'],
    [N, 'Sandığın dibinde yeşil plastik bir bidon. Kapağı açık. Benzin kokusu lavantanın altından sızıyor.', 'k9_leyla_kirkor'],
    [N, 'Sandığın dibinde yeşil plastik bir bidon. Kapağı kapalı.', 'k9_leyla_oyna']],
    next: 'z3x' },

  z3x: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?k10_nuri_asagi'], lines: [
    ['leyla', 'Geldin. Arka kapı gıcırdadı, duydum. Saffet otuz yılda bir kere bile yağlamadı.', 'giris_arka'],
    ['leyla', 'Avludan geldin. Akıllı çaylak. O kapıyı ben dün yağlattım. Senin için değil. Ama ne güzel bir tesadüf.', 'giris_han'],
    ['leyla', 'Kedinin yolu. Bir polis kedinin yolundan geldi. Bunu kitabıma yazacağım.', 'giris_kedi'],
    ['leyla', 'Nuri Bey. Hoş geldiniz. Gelin, bakın. Saniye Hanım’ın evini kurtaracak taşlar.', 'k10_nuri_asagi'],
    [N, 'Cebindeki telsiz bir kez cızırdıyor. Zeynep yukarıda düğmeye bir kere basmış: buradayız. Leyla duyuyor, gülümsüyor, bir şey demiyor.']],
    next: 'z3n' },

  z3n: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?k10_nuri_asagi'], lines: [
    ['leyla', 'Altı taş. Gerdanlığın gerçek taşları. Behram’ın adamları burada saklamış, Saffet’in bodrumunda. Yedinciyi bulamadım.'],
    ['nuri', 'Gerçek. Bahçe var. Bu taşlar kırk yıl önce Kapalıçarşı’da kesilmiş. Bu kesimi Fahri Bey yapardı. Fahri Aksoy. Zincirli’nin üst katında.', 'k10_nuri_asagi'],
    ['nuri', 'Fahri Bey’in bir kızı vardı. Topuzlu, ciddi. Babasının dizinin dibinde otururdu. Büyümüş.', 'k10_nuri_asagi'],
    [N, 'Bir taşı ışığa tutuyorsun. Nuri Amca’nın dersi aklında: ışık, kenar, nefes. Nefesini üflüyorsun; buğu bir anda kayboluyor. Gerçek.', 'k10_nuri_yukari'],
    [N, 'Leyla sandığın üstüne daktiloyla yazılmış üç sayfa koyuyor. Başlık: Olay Raporu. Altında boş bir imza yeri ve senin adın.'],
    ['leyla', 'Raporu ben yazdım. Senin yerine. Behram Tuna, Yedi Taş’ın başı. Taşlar onun saklattığı bodrumda bulundu. Daktilosu da. Sen yalnızca imzalayacaksın.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Behram mı?', y: 0, cevap: 'Behram. Her şeyi o aldı, her taşı o istedi.' }, { t: '(kutuya bak)', y: 0 }] }],
    next: 'z3b' },

  z3b: { set: 'mahzen', mood: 'gergin', on: ['leyla'], soru: 'Rapora ne yapacaksın?', lines: [
    ['leyla', 'Rozetini geri alırsın. Müdür seni öper. Ben de sigortaya dört milyonun yarısını kurtarırım. Herkes kazanır, bir tek Behram kaybeder.'],
    ['leyla', 'Ortağım. Bunu birlikte bitirelim. Hep böyle konuşmuştuk.', 'k4_leyla_ortak'],
    [N, 'Leyla siyah, ağır bir dolma kalem uzatıyor; kapağında küçük, yeşil bir taş. Raporun ilk satırına bakıyorsun. Ş, ş, ş; hepsi bir saç teli yukarıda.']],
    ipucu: 'Bu kadın sana bir kalem uzattı. Kalemi alabilirsin, kalemin sahibine bakabilirsin ya da örtünün altına.',
    choices: [
      { t: 'Kalemi alma. Fıçılara yürü, örtüyü kaldır.', to: 'z4', set: 'daktilo_buldu', delil: 'daktilo', guven: { zeynep: +1 } },
      { t: 'Broşa bak: “Bu laleyi Kirkor Usta mı taktı, yoksa babanız mı?”', to: 'z4', set: 'bros_sor', guven: { cemil: +1 } },
      { t: 'Kalemi al, kâğıdın üstünde tut: “Okuyayım önce Leyla Hanım.”', to: 'z4', set: 'rapor_kabul' }] },

  z4: { set: 'mahzen', mood: 'gergin', on: ['leyla'], lines: [
    [N, 'Örtüyü çekiyorsun: yeşil, ağır, eski bir Olympia. Ş tuşunun sapı bir parmak eğik. Gövdenin kenarında pirinç bir levha: F. Aksoy. Zincirli Han, kat iki. Kutuda bir kese lavanta.', 'daktilo_buldu'],
    ['leyla', 'Babamın. Evet. Behram’a satmıştım yıllar önce. Eşyalar dolaşır.', 'daktilo_buldu'],
    ['leyla', 'Kirkor. Babam. İkisi de aynı çarşının adamı. İkisi de öldü. Biri gerçekten, biri yalandan.', 'bros_sor'],
    [N, 'Leyla kendi söylediğini duyuyor: biri yalandan. Kirkor’un ölmediğini bildiğini ağzından kaçırdı.', 'bros_sor'],
    ['leyla', 'Oku. Okumak iyidir. Babam derdi ki imzalamadan önce oku. Yaşlılar okumaz ama. Hiçbiri okumadı.', 'rapor_kabul'],
    [N, 'Köşede, fıçıların arasında bir kıpırtı. Tekir. Ağzında yeşil, büyük, sisli bir şey parlıyor. Kedi Leyla’nın ayaklarının dibinden geçip ağzındakini senin botunun ucuna bırakıyor: yedinci taş.']],
    next: 'z4x' },

  z4x: { set: 'mahzen', mood: 'gergin', on: ['leyla'], lines: [
    ['leyla', 'Kedi. Bu kedi bir haftadır kutumdan taş çalıyor. Dün akşam yedi koymuştum. Sabah altı kalmıştı.'],
    [N, 'Leyla bir an susuyor. Dün akşam yedi koymuştum. Behram’ın adamları saklamıştı, ben buldum demişti. Taşları kutuya kendisi koymuş.'],
    [N, 'Leyla önce kediye, sonra sana, sonra yeşil bidona bakıyor. Gülümsemesi yerinde; gözleri bir şey hesaplıyor.'],
    [N, 'Telsiz cebinde sessiz. Kafanda her şey diziliyor: cam, toz, yedi kâğıt, bir mühür, bir defter, bir koku, bir çift ayakkabı, bir rafın izi, yirmi yıllık bir rapor.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Yedi mi koydunuz?', y: 0, cevap: 'Leyla cevap vermiyor. Kalemi kapatıyor.' }, { t: '(taşı al)', y: 0 }] }],
    next: 'z4r' },

  z4r: { route: [['k3_baskin_ekip', 'z4a'], ['k4_mudur_sus', 'z4a'], ['', 'z4b']] },

  z4a: { set: 'mahzen', mood: 'gergin', on: ['leyla'], soru: 'Kimin adını söyleyeceksin?', lines: [
    [N, 'Bir isim söylersen bir şey biter. Söylemezsen başka bir şey başlar. Telsizin öbür düğmesi karakolun frekansına açılıyor; müdür bu gece uyumuyor.']],
    ipucu: 'Elindeki halkalar bir ismi gösteriyor. Ama bu bodrumda yanlış isim de, hiç isim de, çok fazla gürültü de bir son yazar.',
    choices: [
      { t: '“Raporunuz doğru Leyla Hanım. Behram Tuna.” Kalemi kâğıda koy.', to: 'ep_e6', set: 'k10_suc_behram', guven: { zeynep: -1 },
        buyuk: 'Bodrumda Behram Tuna’nın adını imzaladın.' },
      { t: '“Yedi Taş’ın başı sizsiniz. Kirkor Usta’nın çekmecesinde sizin arşiv damganız var.”', to: 'z5', if: 'delil_kopya_siparis', set: 'k10_suc_leyla', guven: { zeynep: +1 }, adim: 'e10_simit.isim',
        buyuk: 'Bodrumda Leyla Aksoy’un adını söyledin.' },
      { t: '“Yedi Taş’ın başı sizsiniz. Yirmi yıl önce aynı ş’yle bir depo raporu imzaladınız.”', to: 'z5', if: 'delil_eski_rapor', set: 'k10_suc_leyla', guven: { zeynep: +1 }, adim: 'e10_simit.isim',
        buyuk: 'Bodrumda Leyla Aksoy’un adını söyledin.' },
      { t: 'Telsizin öbür düğmesine bas: “Merkez! Bütün ekipler! Kuyumcunun bodrumu, hava desteği!”', to: 'ep_e4', set: 'k10_suc_telsiz', guven: { cemil: -1 },
        buyuk: 'Bodrumdan bütün ekipleri çağırdın.' },
      { t: 'Hiçbir şey söyleme. Taşları kutuya koy, kutuyu kapat, telsize “simit” de.', to: 'z5s', set: 'k10_suc_sus',
        buyuk: 'Bodrumda hiçbir isim söylemedin.' }] },

  z4b: { set: 'mahzen', mood: 'gergin', on: ['leyla'], soru: 'Kimin adını söyleyeceksin?', lines: [
    [N, 'Bir isim söylersen bir şey biter. Söylemezsen başka bir şey başlar. Telsiz yalnızca Hüsnü’nün tezgâhına açık.']],
    ipucu: 'Elindeki halkalar bir ismi gösteriyor. Ama bu bodrumda yanlış isim de, hiç isim de bir son yazar.',
    choices: [
      { t: '“Raporunuz doğru Leyla Hanım. Behram Tuna.” Kalemi kâğıda koy.', to: 'ep_e6', set: 'k10_suc_behram', guven: { zeynep: -1 },
        buyuk: 'Bodrumda Behram Tuna’nın adını imzaladın.' },
      { t: '“Yedi Taş’ın başı sizsiniz. Kirkor Usta’nın çekmecesinde sizin arşiv damganız var.”', to: 'z5', if: 'delil_kopya_siparis', set: 'k10_suc_leyla', guven: { zeynep: +1 }, adim: 'e10_simit.isim',
        buyuk: 'Bodrumda Leyla Aksoy’un adını söyledin.' },
      { t: '“Yedi Taş’ın başı sizsiniz. Yirmi yıl önce aynı ş’yle bir depo raporu imzaladınız.”', to: 'z5', if: 'delil_eski_rapor', set: 'k10_suc_leyla', guven: { zeynep: +1 }, adim: 'e10_simit.isim',
        buyuk: 'Bodrumda Leyla Aksoy’un adını söyledin.' },
      { t: 'Hiçbir şey söyleme. Taşları kutuya koy, kutuyu kapat, telsize “simit” de.', to: 'z5s', set: 'k10_suc_sus',
        buyuk: 'Bodrumda hiçbir isim söylemedin.' }] },

  z5: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'nuri?k10_nuri_asagi'], lines: [
    [N, 'Leyla bir süre susuyor. Gaz lambası kıpırdıyor. Sonra gülüyor: kahkaha değil, yorgun, neredeyse rahatlamış bir gülüş. Gözlüğünü çıkarıp sandığın üstüne bırakıyor.'],
    ['leyla', 'Babamın dükkânı Zincirli’nin üst katındaydı. Bir sabah kepenk kapandı. Borç. Bir banka, bir emlakçı, bir noter. Babam taşlarını sattı, sonra öldü.'],
    ['leyla', 'O gün bir şey öğrendim. Bu şehir yaşlıları zaten öldürüyor. Yavaş. Ben yalnızca hızlandırdım. Payımı da taşla aldım; babamın sattığı taşları topluyordum.'],
    ['leyla', 'Melahat Hanım’ın raporunu yangından bir hafta önce yazmıştım. Oturulamaz. Fark ettin mi? Fark ettin.'],
    ['nuri', 'Fahri’nin kızı. Saniye’nin evini mi istedin? Saniye bir bayram sana şeker vermişti. Babanın elini tutuyordun.', 'k10_nuri_asagi'],
    ['leyla', 'Hatırlıyorum Nuri Bey. Bu yüzden son ev sizinkiydi. En son. En sevdiğim.', 'k10_nuri_asagi']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Hızlandırdınız mı?', y: 0, cevap: 'Hızlandırdım. Kimse yavaşlatmadı.' }, { t: '(sus)', y: 0 }] }],
    next: 'z5b' },

  z5b: { set: 'mahzen', mood: 'gergin', on: ['leyla'], lines: [
    ['leyla', 'Necati Kaya’yı soracaksın. Kapıyı ben kilitlemedim. Ama raporu ben yazdım. Kaza. Kimse sormadı. Yirmi yıl kimse sormadı.'],
    ['leyla', 'Kirkor mu? Biliyordum saklar o. Çarşının adamları her şeyi saklar.', 'k8_kirkor_dosya'],
    ['leyla', 'Kirkor bir gün beni mahkemede görecek, değil mi? Fincanın kulbunu söyleyecek. Babam da öyle çevirirdi.', 'k8_kirkor_soz'],
    [N, 'Leyla ayağıyla yeşil bidonu deviriyor. Benzin kokusu lavantayı bir saniyede boğuyor. Gaz lambasını sargısız eliyle alıyor.'],
    ['leyla', 'Bu dükkân otuz yıldır ayakta. Yarın yok.'],
    [N, 'Lamba elinden kayıyor. Bilerek. Benzin bir anda alev alıyor; yerden duvar gibi kalkıp fıçılara, rehin kutularına yürüyor.'],
    [N, 'Leyla merdivene koşuyor. Telsize “Simit!” diye bağırıyorsun. Yukarıda bir kapı çarpıyor.']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Yirmi yıl.', y: 0, cevap: 'Yirmi yıl. Kızı bile sormadı.' }, { t: '(Zeynep’i düşün)', y: 1 }] }],
    next: 'z5x' },

  z5x: { set: 'mahzen', mood: 'yangin', on: ['leyla', 'nuri?k10_nuri_asagi'], soru: 'Ne yapacaksın?', lines: [
    [N, 'Nuri Amca alevle senin arandaki tek adımda, bastonunu kaldırmış duruyor. Bir adım arkanda, demiştin.', 'k10_nuri_asagi'],
    [N, 'Kutu basamakta, daktilo fıçıların arasında. Kedi bir fıçının üstünde, tüyleri kabarmış. Leyla’nın pardösüsü merdivende bir kanat gibi açılıyor.']],
    sure: 8, ipucu: 'Leyla merdivende, taşlar alevin içinde. İkisine birden koşamazsın.',
    choices: [
      { t: 'Merdivene atıl, Leyla’nın pardösüsüne yapış', to: 'z6', set: 'k10_leyla_yakala', guven: { cemil: +1 },
        buyuk: 'Yanan bodrumda Leyla’yı kendi ellerinle yakaladın.' },
      { t: 'Geri dön: alevin içinden taşları ve daktiloyu çıkar', to: 'z6b', set: 'k10_tas_kurtar', varsayilan: true, guven: { zeynep: +1 },
        buyuk: 'Yanan bodrumdan taşları ve daktiloyu çıkardın.' }] },

  z6: { set: 'mahzen', mood: 'yangin', on: ['leyla', 'cemil'], lines: [
    [N, 'Merdivene atılıyorsun, alev ensende. Parmakların pardösünün kemerini yakalıyor. Leyla dönüyor; topuzu çözülmüş. Gözlerinde ne korku var ne öfke, yalnızca tutmayan bir hesap.'],
    ['leyla', 'Bırak. Bu bodrum yanıyor. İkimiz de yanarız.'],
    [N, 'Merdivenin başında bir gölge: Cemil Amir. Değneksiz, iki kolunu açmış, kapıyı duvar gibi tutuyor.'],
    ['cemil', 'Hanımefendi. Gece vardiyası. Buyurun.'],
    [N, 'Hüsnü bodruma bir kova su boşaltıyor, bir kova daha. Gani yangın tüpüyle iniyor; kutuyu ve daktiloyu kucaklayıp çıkarıyor. Kedi omzunda.', 'k2_gani_dinle'],
    [N, 'Hüsnü bodruma bir kova su boşaltıyor, bir kova daha. Zeynep kutuyu kucaklıyor; daktiloyu Hüsnü’yle birlikte merdivenden sürükleyip çıkarıyorlar. Kedi Zeynep’in omzunda.', 'k2_gani_gozalti']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Bırakmam.', y: 1, cevap: 'Leyla bir an susuyor. Sonra gülüyor: “Babam da bırakmazdı.”' }, { t: '(sıkı tut)', y: 0 }] }],
    next: 'z6c' },

  z6b: { set: 'mahzen', mood: 'yangin', on: ['zeynep', 'leyla'], lines: [
    [N, 'Alevin içine geri dönüyorsun. Kutuyu kapıyorsun, yedi taşıyla. Daktiloyu kucaklıyorsun; metal ellerini yakıyor, bırakmıyorsun. Kedi omzuna sıçrıyor.'],
    [N, 'Nuri Amca’nın koluna giriyorsun: bir kolunda kutu, öbüründe daktilo, omzunda kedi. Bunu nasıl taşıdığını hiç hatırlamayacaksın.', 'k10_nuri_asagi'],
    [N, 'Merdivenin başında Zeynep var ve Leyla’nın bileğinde kelepçe. Leyla üçüncü basamakta ezik bir kâğıt kayığa basıp kaymış; Ilgaz’ın kayıklarından biri, cebinden düşmüş.']],
    next: 'z6c' },

  z6c: { set: 'sokak', mood: 'gece', on: ['leyla', 'ilgaz', 'zeynep'], lines: [
    [N, 'Yukarıda Hüsnü’nün kovası, itfaiye sireni aynı anda. Bodrumdan duman yılan gibi çıkıyor. Sokak: soğuk hava, deniz kokusu, pencerelerde yüzler.'],
    [N, 'Leyla ekip arabasının arka koltuğunda, camın arkasından sana bakıyor; topuzu çözük. İlk kez bir şey eksik görünüyor.'],
    [N, 'Ilgaz ilk yardım çantasıyla eczanenin kapısında. Seni görünce çantayı bırakıp koşuyor. Avuçların yanık.'],
    ['ilgaz', 'Bu yanığı tanırım. Biri bir şeyi bırakmamış.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Bırakmadım.', y: 1, cevap: 'Biliyorum. Ver ellerini.' }, { t: '(ellerini uzat)', y: 1 }] }],
    next: 'g10sira' },

  // Mini oyun (sıra): karakolda raporun halkaları.
  g10sira: { set: 'resmi_daire', mood: 'gece', on: ['zeynep', 'cemil'], lines: [
    [N, 'Saat dört buçuk. İfade odası: aynı masa, aynı eğik takvim, aynı floresan. Zeynep önüne boş bir kâğıt koyuyor.'],
    ['zeynep', 'Raporu sabah yazacaksın. Ama önce halkaları sırala. Avukatlar bir halkanın yerini bulamazsa zinciri kırar.']],
    ipucu: 'Önce kâğıtlar vardı, yıllar önce. Cam taş ancak kesildikten sonra gerçeğinin yerine geçebilir. Yangın en son.',
    oyun: { tur: 'sira', soru: 'Yedi Taş’ın zincirini baştan sona sırala.', hata: 3,
      kartlar: ['Rehin formlarının arkasına satış vaadi yazılıyor', 'Taşçıya cetvelli fotoğraflarla yedi cam ısmarlanıyor', 'Takımın taşları eksperin stüdyosunda camla değişiyor', 'Kuyumcunun vitrini içeriden kırılıyor', 'Eksperin bürosu yanıyor, daktilo raftan kalkıyor'],
      sonucMetni: { dogru: 'Beş halka, bir zincir. Zeynep kâğıdın kenarına bir ok çiziyor, iki kez.', yanlis: 'Halkalar birbirine giriyor. Zeynep kâğıdı sana geri itiyor: “Sabah bir daha.”' } },
    choices: [
      { t: 'Halkaları sıraladın.', to: 'z7', sonuc: 'dogru', set: 'g10_zincir', guven: { zeynep: +1 }, adim: 'e10_simit.halka' },
      { t: 'Halkalar karıştı.', to: 'z7', set: 'g10_karisik' }] },

  z7: { set: 'resmi_daire', mood: 'gece', on: ['zeynep', 'cemil', 'husnu'], lines: [
    [N, 'Masada yedi zümrütlü kadife kutu, yanında eğik ş tuşlu yeşil daktilo, bir lokum kutusunun fotoğrafı, mavi bir defter.'],
    [N, 'Cemil Amir pervaza yaslanmış. İnce belli bardağını masaya koyuyor. Hüsnü tepsiyle giriyor; bardağa bakıyor, doldurmuyor.'],
    ['cemil', 'Bekle Hüsnü. Daha erken.'],
    [N, 'Zeynep defterini açıyor. İlk sayfada iki kere altı çizili: Sermet. Altına yeşil kalemle bir isim daha yazıyor ve bu sefer çizmiyor.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Ne zaman dolacak amirim?', y: 1, cevap: 'Sabah. Sabah dolar.' }, { t: '(bardağa bak)', y: 0 }] }],
    next: 'z7r' },

  z7r: { route: [['!delil_egri_s', 'z_rapor_l'], ['!delil_kopya_siparis', 'z_rapor_l'], ['delil_ayakkabi', 'z7t'], ['delil_lavanta', 'z7t'], ['', 'z_rapor_l']] },

  z7t: { set: 'resmi_daire', mood: 'gece', on: ['zeynep'], soru: 'Raporu nasıl yazacaksın?', lines: [
    ['zeynep', 'Taşçının damgası. Yedi kâğıdın ş’si. Bir koku ya da bir çift ayakkabı. Hepsi elinde. Avukatların parmak sokacağı bir boşluk yok.'],
    [N, 'Kalemi cebinden çıkarıyorsun; Ilgaz’ın çevirdiği gibi, düz.']],
    ipucu: 'Bu sefer bütün halkalar elinde. Hepsini yazmak bütün gece sürer.',
    choices: [
      { t: '“Hepsini yazacağım komiserim. Tek bir halka eksik kalmayacak.”', to: 'z_rapor_l', set: 'kapi_tam', guven: { zeynep: +1, kp_tam: +1 } },
      { t: '“Sabah yazarım. Şimdi uyumak lazım.”', to: 'z_rapor_l', set: 'rapor_sabah' }] },

  z5s: { set: 'mahzen', mood: 'gergin', on: ['leyla', 'zeynep', 'cemil'], lines: [
    [N, 'Yedi taşı kutuya dizip kapatıyorsun. Leyla izliyor, bir şey demiyor. Telsize alçak sesle “simit” diyorsun. Sipariş verir gibi.'],
    ['leyla', 'Hiçbir şey söylemedin. Akıllı çaylak. Söylemeyen kaybetmez. Ama kazanmaz da.'],
    [N, 'Leyla raporunu sandığın üstünden alıp katlıyor, pardösüsünün cebine koyuyor. Bidona bakmıyor bile.'],
    ['leyla', 'Komiserim. Cemil Bey. Taşları bulduk. Çaylakla birlikte. Behram’ın taşları. Raporu yarın birlikte yazarız.'],
    ['zeynep', 'Leyla Hanım, bu gece karakola geleceksiniz. İfadeniz için. Taşları bulan sizsiniz. Usulen.'],
    [N, 'Leyla merdivenden çıkıyor. Arkasında bir lavanta kokusu ve yeşil bidonun hiç açılmamış kapağı kalıyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Kazanmak istemiyorum.', y: 0, cevap: 'Herkes ister çaylak. Bazıları söylemez.' }, { t: '(kutuyu kapat)', y: 0 }] }],
    next: 'z_rapor_bos' },

  z_rapor_l: { set: 'sokak', mood: 'safak', on: ['cemil', 'nuri', 'zeynep', 'mudur'], soru: 'Raporu nasıl yazacaksın?', lines: [
    [N, 'Saat dokuz, kuyumcunun önü. On gün önce bu kaldırımda yarım bir simit vardı; bu sabah bir kedi oturuyor.'],
    [N, 'Bütün yokuş burada: Hüsnü, Gani, Şükran Hanım elinde menekşesiyle, Melahat Teyze Selin’in koluna girmiş. Hüsnü sabaha kadar kapı kapı dolaşmış.', 'kapi_mahalle'],
    [N, 'Müdür Hikmet arabasından iniyor. Sana, Zeynep’e bakıp başını sallıyor. Bu sefer bir cümle istemiyor.'],
    ['cemil', 'Ne yazacaksın çaylak? Her rapor bir seçimdir. Ama bu sefer seçim senin, avukatların değil.'],
    ['nuri', 'Ne yazarsan yaz evlat. Ama Saniye’nin bileziği bir daha o vitrine konmasın.']],
    ipucu: 'Bu gece verdiğin sözler, açtığın kapılar burada. Raporu kimin yanında yazacağını seç.',
    choices: [
      { t: 'Hepsini yaz: cam, toz, taşçı, ş, ayakkabı. Leyla Aksoy’un adını ilk sayfaya koy.', to: 'ep_e5', if: 'kapi_tam', set: 'k10_son_tam',
        buyuk: 'Raporu eksiksiz yazdın; Leyla Aksoy’un adı ilk sayfada.' },
      { t: 'Raporu bu gece, eczanede, Ilgaz’ın yanında yaz', to: 'ep_e7', if: 'kapi_ilgaz', set: 'k10_son_ilgaz',
        buyuk: 'Raporu eczanede, Ilgaz’ın yanında yazdın.' },
      { t: 'Raporu Zeynep’le yaz; ilk sayfaya 2004 dosyasını koy', to: 'ep_e8', if: 'kapi_kaya', set: 'k10_son_kaya',
        buyuk: 'Raporu Zeynep’le yazdın; Necati Kaya’nın dosyası yeniden açıldı.' },
      { t: 'Kalemi bırak. Mahalleyi Hüsnü’nün taburelerine oturt, herkesin önünde konuş.', to: 'ep_e2', if: 'kapi_mahalle', set: 'k10_son_mahalle',
        buyuk: 'Raporu bütün mahallenin önünde, Hüsnü’nün taburelerinde anlattın.' },
      { t: 'Raporun altına bir tanık daha ekle: kırık vitrinin önünde patisini yalayan tekir', to: 'ep_e3', if: 'kapi_kedi', set: 'k10_son_kedi',
        buyuk: 'Raporun altına bir pati izi ekledin.' },
      { t: 'Yalnızca kesin olanı yaz. Gerisi savcının işi.', to: 'ep_e1', set: 'k10_son_kural',
        buyuk: 'Raporu kurala göre, yalnızca kesin olanla yazdın.' }] },

  z_rapor_bos: { set: 'sokak', mood: 'safak', on: ['cemil', 'nuri', 'leyla', 'mudur'], soru: 'Raporu nasıl yazacaksın?', lines: [
    [N, 'Saat dokuz, kuyumcunun önü. Leyla da burada: müdürün yanında, topuzu yerinde, basına taşları nasıl bulduğunu anlatıyor.'],
    [N, 'Bodrumda sen bir şey demedin, o da demedi. İkiniz de neyi bildiğinizi biliyorsunuz. Ama sessizlik delil değildir.'],
    ['cemil', 'Ne yazacaksın çaylak? Bazen bir rapor bir başlangıçtır. Bazen bir son.'],
    ['nuri', 'Ne yazarsan yaz evlat. Ama Saniye’nin bileziği bir daha o vitrine konmasın.']],
    ipucu: 'Bir ismi söylemedin. Geriye kalan kapılardan birini seç.',
    choices: [
      { t: 'Kalemi bırak. Mahalleyi Hüsnü’nün taburelerine oturt, herkesin önünde konuş.', to: 'ep_e2', if: 'kapi_mahalle', set: 'k10_son_mahalle',
        buyuk: 'Raporu bütün mahallenin önünde, Hüsnü’nün taburelerinde anlattın.' },
      { t: 'Raporun altına bir tanık daha ekle: kırık vitrinin önünde patisini yalayan tekir', to: 'ep_e3', if: 'kapi_kedi', set: 'k10_son_kedi',
        buyuk: 'Raporun altına bir pati izi ekledin.' },
      { t: 'Yalnızca kesin olanı yaz. Gerisi savcının işi.', to: 'ep_e1', set: 'k10_son_kural',
        buyuk: 'Raporu kurala göre, yalnızca kesin olanla yazdın.' }] },

  // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
  ep_e1: { set: 'sokak', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Kalem kâğıtta. Yazdığın her satır doğru; yazmadığın her satır da.'],
    [N, 'İlk gece Nuri Amca’ya kelepçe takmıştın. Kanun kanundur demiştin.', 'k1_nuri_kelepce'],
    [N, 'İlk gece Nuri Amca’yı kelepçesiz, kolunda götürmüştün.', 'k1_nuri_emanet'],
    [N, 'İlk gece bileziği Nuri Amca’ya bırakmıştın.', 'k1_nuri_birak'],
    [N, 'Müdürün karşısında taşların cam olduğunu söylemiştin.', 'k4_mudur_karsi'],
    [N, 'Müdürün “takım bulundu” yalanına susmuştun.', 'k4_mudur_sus'],
    [N, 'Mektup kutusunu müdüre vermiştin; dosyanın yarısı Kerem’in çekmecesinde kaldı.', 'k8_kutu_mudur'],
    [N, 'Bodrumda hiçbir isim söylemedin.', 'k10_suc_sus'],
    [N, 'Bodrumda Leyla’nın adını söyledin ama kâğıda yazmadın.', 'k10_suc_leyla']],
    next: 'e1' },

  ep_e2: { set: 'sokak', mood: 'safak', on: ['husnu', 'cemil'], lines: [
    [N, 'Hüsnü taburelerini kaldırıma diziyor. Yokuşun bütün pencereleri açık.'],
    [N, 'Yangın gecesi Hüsnü’nün kovasını elinden almıştın.', 'k1_yangin_kalabalik'],
    [N, 'Kalabalık Gani’yi isterken sen Gani’yi dinlemiştin. Gani bu sabah ön sırada.', 'k2_gani_dinle'],
    [N, 'Mahallenin istediği adamı, Gani’yi gözaltına almıştın. Gani bu sabah en arkada, kollarını kavuşturmuş.', 'k2_gani_gozalti'],
    [N, 'Tarık’a bir el uzatmıştın; bu sabah Hüsnü’nün önlüğüyle çay dağıtıyor.', 'k3_tarik_dayi'],
    [N, 'Tarık’ı delillerle konuşturmuştun; bu sabah kalabalığın kenarında, gözü yerde.', 'k3_tarik_delil'],
    [N, 'Selin’e yedi adresi göstermiştin. Kayıt cihazı bu sabah açık.', 'k5_selin_ortak'],
    [N, 'Selin’i dışarıda tutmuştun. Bu sabah da kalabalığın dışında, ama burada.', 'k5_selin_sus']],
    next: 'e2' },

  ep_e3: { set: 'sokak', mood: 'sihir', on: ['cemil', 'zeynep'], lines: [
    [N, 'Tekir kırık vitrinin önünde patisini yalıyor. Bir pati izi kâğıdın altında, mürekkeple.'],
    [N, 'İlk gece çıkmazda diz çöküp elini uzatmıştın; avucuna bir anahtar bırakmıştı.', 'delil_anahtar'],
    [N, 'İlk gece onu telsizle kuşatmaya çalışmıştın. Affetmiş.', '!delil_anahtar'],
    [N, 'Kedinin kutusunu açmıştın. Cemil Amir’in düdüğü o günden beri boynunda.', 'k3_kutu_ac'],
    [N, 'Bu gece kedinin yolundan, havalandırmadan sürünerek girdin.', 'giris_kedi'],
    [N, 'Yanan bodrumda taşları ve daktiloyu çıkarmıştın. Kedi omzundaydı.', 'k10_tas_kurtar'],
    [N, 'Yanan bodrumda Leyla’yı yakalamıştın. Kedi Gani’nin omzundaydı.', 'k10_leyla_yakala&k2_gani_dinle'],
    [N, 'Yanan bodrumda Leyla’yı yakalamıştın. Kedi Zeynep’in omzundaydı.', 'k10_leyla_yakala&!k2_gani_dinle']],
    next: 'e3' },

  ep_e4: { set: 'mahzen', mood: 'gergin', on: ['leyla'], lines: [
    [N, 'Telsiz bütün frekanslarda cızırdıyor. Yukarıda sirenler, bir helikopter.'],
    [N, 'Barınakta da bütün ekipleri çağırmıştın. Görüntüler o sabah her kanaldaydı.', 'k3_baskin_ekip'],
    [N, 'Müdürün yalanına susmuştun. Bu gece müdür sana bütün ekipleri yolluyor.', 'k4_mudur_sus'],
    [N, 'Leyla’ya noteri söylemiştin. Her şeyi senden bir adım önce duyuyordu.', 'k6_leyla_soyle'],
    [N, 'Leyla’ya noter konusunda yalan söylemiştin. Bu gece de bir adım önde.', 'k6_leyla_yalan'],
    [N, 'Leyla’nın teklifini düşüneceğini söylemiştin. Gülümsüyor.', 'k9_leyla_oyna'],
    [N, 'Leyla’nın yüzüne Kirkor’un adını söylemiştin. Bidon çoktan açıktı.', 'k9_leyla_kirkor']],
    next: 'e4' },

  ep_e5: { set: 'sokak', mood: 'safak', on: ['zeynep', 'cemil', 'nuri', 'ilgaz'], lines: [
    [N, 'Rapor dokuz sayfa. Müdür dokuz sayfayı da ayakta okuyor.'],
    [N, 'İlk gece camın başına diz çökmüştün. Kırıklar kaldırımdaydı.', 'delil_cam_disarida'],
    [N, 'Taşçının dosyasını almıştın; Kirkor bu sabah mahkemeye gitmek için takım elbisesini ütülüyor.', 'k8_kirkor_dosya'],
    [N, 'Yangın merdiveninde Leyla’nın ayakkabılarına bakmıştın.', 'k7_yangin_ayakkabi'],
    [N, 'Noterin zarfını koklamıştın; lavanta.', 'delil_lavanta'],
    [N, 'Mektup kutusunu Zeynep’e vermiştin; elli dört zarf delil odasında mühürlü.', 'k8_kutu_zeynep'],
    [N, 'Mektup kutusunu Ilgaz’ın kasasına koymuştun; elli dört zarf sabaha kadar eczanede kaldı.', 'k8_kutu_ilgaz'],
    [N, 'Mektup kutusunu müdüre vermiştin; Kerem geri getirdi.', 'k8_kutu_mudur']],
    next: 'e5' },

  ep_e6: { set: 'mahzen', mood: 'gece', on: ['leyla'], lines: [
    [N, 'Kalem kâğıtta. Behram Tuna. İmza. Leyla kâğıdı alıp katlıyor.'],
    [N, 'Eksperle gizli bir ortaklık kurmuştun. Bu gece ortaklığın imzasını attın.', 'k4_leyla_ortak'],
    [N, 'Eksperin ortaklık teklifini geri çevirmiştin. Yine de onun raporunu imzaladın.', 'k4_leyla_zeynep'],
    [N, 'Yangın gecesi Leyla’nın yanında oturmuştun. “Bunu unutmam” demişti.', 'k7_yangin_teselli'],
    [N, 'Yangın merdiveninde ayakkabılarına bakmıştın. Bildiğin halde imzaladın.', 'k7_yangin_ayakkabi'],
    [N, 'Kirkor’a söz vermiştin; usta bir gün o kadının yüzüne bakacaktı. O gün gelmeyecek.', 'k8_kirkor_soz'],
    [N, 'Taşçının dosyası elindeydi. Masaya koymadın.', 'k8_kirkor_dosya'],
    [N, 'Cihangir’de teklifini düşüneceğini söylemiştin. Düşündün.', 'k9_leyla_oyna'],
    [N, 'Cihangir’de yüzüne Kirkor’un adını söylemiştin. Yine de onun kalemiyle imzaladın.', 'k9_leyla_kirkor']],
    next: 'e6' },

  ep_e7: { set: 'kafe', mood: 'safak', on: ['ilgaz'], lines: [
    [N, 'Eczanenin tezgâhında iki tabure, bir termos, kâğıt kayıklardan bir filo.'],
    [N, 'Kedinin kutusunu bırakıp onun kaydının başına oturmuştun, bir gece yarısı.', 'k3_kutu_birak'],
    [N, 'Camı kırılan gece kamerayı açık bırakıp nöbeti onunla tutmuştun.', 'k7_kamera_acik'],
    [N, 'Camı kırılan gece kamerayı kapatmıştın. Onu korumak için. Biliyor.', 'k7_kamera_kapat'],
    [N, 'Taş kuyunun başında “Ben de” demiştin.', 'k9_ilgaz_bende'],
    [N, 'Mektup kutusunu onun kasasına emanet etmiştin.', 'k8_kutu_ilgaz'],
    [N, 'Mektup kutusunu ona değil, Zeynep’e vermiştin. Kasası boş kaldı; kayıklarla doldurdu.', 'k8_kutu_zeynep'],
    [N, 'Mektup kutusunu müdüre vermiştin. Ilgaz o gece bir şey demedi.', 'k8_kutu_mudur']],
    next: 'e7' },

  ep_e8: { set: 'resmi_daire', mood: 'safak', on: ['zeynep', 'kerem'], lines: [
    [N, 'Zeynep 2004 dosyasını masaya koyuyor. Kapağında babasının adı.'],
    [N, 'Kerem’i Zeynep’e sormuştun, bir gece arabada. Aranızda sır kalmamıştı.', 'k5_zeynep_sor'],
    [N, 'Zeynep’in ağabeyini bildiğini ondan saklamıştın. Yine de bu sabah senin yanında.', 'k5_zeynep_sakla'],
    [N, 'Noteri izlemiştin; Kerem çantayı geri itmişti.', 'k6_noter_takip'],
    [N, 'Noteri yakalamıştın; çantasındaki gerçek zümrüt bu sabah delil odasında.', 'k6_noter_yakala'],
    [N, 'Kerem’i tanık olarak çağırmıştın. Altı saat ifade verdi.', 'k9_kerem_tanik'],
    [N, 'Bodrumda Leyla’nın adını söyledin. Yirmi yıllık bir rapor bu sabah yalan çıktı.', 'k10_suc_leyla']],
    next: 'e8' },

  e1: { ...sonlar.e1 },
  e2: { ...sonlar.e2 },
  e3: { ...sonlar.e3 },
  e4: { ...sonlar.e4 },
  e5: { ...sonlar.e5 },
  e6: { ...sonlar.e6 },
  e7: { ...sonlar.e7 },
  e8: { ...sonlar.e8 }
} };
