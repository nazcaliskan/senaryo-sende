import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 10: "Mühür Kalkınca" (sezon finali, 2026-12 yeniden yazım)
// Bu bölümde `son: true` düğümü YOK; bölüm sezonun sonlarıyla (`end`) biter.
// Bahçede sofra, mühür kalkar (vasiyet: "Yalı Hatice'nindir") -> Nevzat'ın 1984 kâğıdı (BÜYÜK) -> yanmış yalının içinde icra memuru,
// tedbir dilekçesi (BÜYÜK) -> mahzen: sandığın ikinci dibinde 1986 evlatlık kâğıdı (anahtar + demir_kapi ile demir kapı: gizli son)
// -> iskele, akşam: Nevzat "Bu ev satılacak mı?", Selim -> gece yarısı: sonların kapıları hesaplanır (g_* delilleri) -> son seçim.
//
// Sonların kilitleri (yalnızca son seçimde görünür; hesap n1..n4 düğümlerinde):
//   s_kalfa   (!kagit_kul ya da k3_rifat_mektup) ve hatice>=4            -> delil g_kalfa
//   s_hala    k9_kenan_teslim ve muzeyyen>=3                             -> delil g_hala
//   s_imza    k6_selim_dinle ve selim>=4                                 -> delil g_imza
//   s_kuller  kagit_kul ya da k9_perihan_anlas ya da m_fiyat ya da hatice<=1 -> delil g_kuller
//   s_varis   her zaman açık
//   s_deniz   gizli: anahtar + demir_kapi ile mahzende demir kapı açılır
// Büyük kararlar: k10_kagit_yirt / k10_kagit_dosya, k10_dilekce_hatice / k10_dilekce_sen / k10_dilekce_perihan, son seçim (k10_son_*).

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] },
  memur: { ad: 'Nurten Hanım', renk: 0x5a5048, sac: 0x3a2a20, ek: ['topuz'] }
};

export const bolum10 = {
  // GÖREVLER VE MİNİ OYUNLAR: m0 soğuk açılış · m3k memura dilekçe için belge (kanıt; vasiyet her yolda var)
  //   m5 iskelede Nevzat'ın sorusu (süreli; varsayılan: cevap verme). Mahzende tepki çipleri.
  start: 'm0',
  onceki: [
    ['Kenan’la şafakta karakola gittin. Her şeyi anlattı.', 'k9_kenan_teslim'],
    ['Kenan’ı Rıfat’ın kulübesinde sakladın.', 'k9_kenan_sakla'],
    ['Perihan’ı polise ihbar ettin.', 'k9_perihan_ihbar'],
    ['Perihan’la anlaştın. Senin için çalışıyor.', 'k9_perihan_anlas'],
    ['Perihan’ı sofradan gönderdin.', 'k9_perihan_kov'],
    ['Bahçede sofra kuruldu. Babaannen “Açın şu mührü” dedi.']],
  gorevler: [
    { id: 'y10_miras', ad: 'Mühür kalkınca', alt: 'Vasiyet okunacak. Yalı kimin, sofrada kim kalacak?',
      adimlar: [{ id: 'vasiyet', ad: 'Vasiyeti dinle' }, { id: 'dilekce', ad: 'Tedbir dilekçesini imzalat' }, { id: 'sandik', ad: 'Sandığın ikinci dibine bak' }],
      gerek: 2, odul: { guven: { hatice: +1 }, not: 'Hatice sana bir sabah çayı borçlu olduğunu söyledi.' } }],
  nodes: {
    m0: { set: 'bahce', mood: 'normal', soguk: true, lines: [
      [N, 'Mührün kırmızı mumu bıçağın ucunda çatlıyor.'],
      [N, 'Zarfın içinden iki sayfa çıkıyor. Babaannenin el yazısı, tarih 23 Eylül 2004.'],
      [N, 'Masadaki herkes nefesini tutuyor. Köşedeki boş sandalye bile.']],
      next: 'm1' },

    m1: { set: 'bahce', bolum: 'Bölüm 10 · Mühür Kalkınca', mood: 'normal', on: ['muzeyyen', 'hatice', 'kenan', 'nevzat'], lines: [
      [N, 'Hatice ilk satırı titrek bir sesle okuyor.', 'j_zarf_hatice'],
      [N, 'Kenan ilk satırı okurken boğazını iki kere temizliyor.', 'j_zarf_kenan'],
      [N, 'İlk satırı sen okuyorsun.', 'j_zarf_sen'],
      [N, '“Yalı kimin? Benim değil. Bunu bu sofrada, herkesin önünde söylemek istedim.”'],
      ['muzeyyen', 'Dur. Gerisini herkes duymasın. Önce sen karar ver: kim duyacak, kim yazacak?'],
      [N, 'Komiser Tuncay yalının duvarına yaslanmış, defteri cebinde. Nevzat masanın ucunda, Selim kapının oradan izliyor.']],
      ipucu: 'Vasiyetin geri kalanı ya resmî olur ya aile arasında kalır ya da herkesin olur.',
      choices: [
        { t: '“Komiser Bey tutanağa yazsın.”', to: 'm2', set: 'm_tutanak', adim: 'y10_miras.vasiyet', guven: { muzeyyen: +1 } },
        { t: '“Yalnızca aile.” Nevzat’la Selim’i bahçe kapısına kadar geçir.', to: 'm2', set: 'm_aile', adim: 'y10_miras.vasiyet', guven: { hatice: +1 } },
        { t: '“Herkes otursun. Nevzat Bey de, Selim de.”', to: 'm2', set: 'm_herkes', adim: 'y10_miras.vasiyet', guven: { selim: +1 } }] },

    m2: { set: 'bahce', mood: 'normal', on: ['muzeyyen', 'hatice', 'kenan'], lines: [
      [N, '“Tapu 12 Kasım 1984’ten beri Rıfat’ın. Rıfat’tan sonra kızı Saliha’nın, Saliha’dan sonra Hatice’nin. Yalı Hatice’nindir.”'],
      [N, '“Hatice’nin babası Cevdet’tir. Bunu bir mektuptan değil, benden duysun.”'],
      [N, 'Hatice başını kaldırmıyor. Bunu Rıfat’ın zarfından zaten biliyordu; ama Hanımının ağzından ilk kez duyuyor.', 'k4_zarf_ac'],
      [N, 'Hatice’nin elleri masanın kenarını kavrıyor. Kırk yıl sonra bunu ilk kez Hanımının ağzından duyuyor.', 'k4_zarf_kapali'],
      [N, 'Mahzende yakılan mektup bunu söylemeye çalışmıştı. Babaannen külüne rağmen söylüyor.', 'kagit_kul'],
      [N, '“Piyano Hatice’nin. Çalmasın, tozunu alsın. Defterlerim yakılsın. Kandilli’deki payım Kenan’ın. Kenan bir gün bir şey batıracak; o gün bu pay ona yetsin.”'],
      ['kenan', 'Batırdım babaanne. Erken batırdım.'],
      ['muzeyyen', 'Biliyorum oğlum. Ben de erken yazdım.'],
      [N, 'Son satır Nevzat’a: “Bir eylül sana yazmazsam ya ölmüşümdür ya artık istemiyorumdur. İkisinde de kâğıdımı getir, bir sofraya koy.”']], next: 'm2b' },

    m2b: { set: 'bahce', mood: 'normal', on: ['muzeyyen', 'nevzat'], lines: [
      [N, 'Nevzat kırk yıllık kâğıdı masanın ortasına bırakıyor. Altında babaannenin imzası ve “Yalı bir gün satılırsa ilk teklif Nevzat Arslan’a” paragrafı var.'],
      ['nevzat', 'Getirdim Müzeyyen. Okumadan getirdim.'],
      ['muzeyyen', 'Kırk yıl sonra bir kere de olsa sözünü tuttun Nevzat.'],
      [N, 'Babaannen kâğıdı sana uzatıyor. “Sen bilirsin” diyor. “Bu evin kâğıtlarını artık sen tutuyorsun.”'],
      [N, 'Kâğıt mahkemede Nevzat’ın aleyhine kullanılabilir. Ya da burada, bu sofrada bitebilir.']],
      ipucu: 'Yırtarsan kırk yıl burada kapanır. Dosyaya koyarsan bir mahkeme onu okuyacak.',
      choices: [
        { t: 'Kâğıdı ikiye yırt ve Nevzat’ın önüne koy.', to: 'm2e', set: 'k10_kagit_yirt', guven: { muzeyyen: +1, hatice: +1 }, toast: 'Nevzat iki yarıyı katlayıp cebine koydu.',
          buyuk: 'Babaannenin kırk yıllık kâğıdını yırttın. O hesap bu sofrada kapandı.' },
        { t: 'Kâğıdı dosyaya koy: “Bunu bir hâkim okusun.”', to: 'm2e', set: 'k10_kagit_dosya', guven: { selim: +1, kenan: +1 }, toast: 'Nevzat başını salladı. Şaşırmadı.',
          buyuk: 'Babaannenin kâğıdını mahkeme dosyasına koydun. Nevzat’ın kırk yılı bir hâkimin önüne gidecek.' }] },

    m2e: { set: 'bahce', mood: 'normal', on: ['hatice', 'kenan'], lines: [
      [N, 'Sofra kalkarken yangından kurtardığın şeye bakıyorsun. Vasiyet okundu; artık neyin kime ait olduğu belli, ama kimse ilk adımı atmıyor.'],
      [N, 'Babaannenin defterleri çimenin üstünde kurumuş. Vasiyet açık: “Defterlerim yakılsın.” Ateşten kurtardığın şeyi şimdi ateşe vermen isteniyor.', 'k7_kurtar_defter'],
      [N, 'Dedenin portresi bahçe duvarına dayalı. Yüzü kararmış tuvalin ortasında hâlâ sakin.', 'k7_kurtar_portre'],
      [N, 'Piyano çimenin üstünde. Vasiyete göre Hatice’nin: çalmasın, tozunu alsın.', 'k7_kurtar_piyano'],
      [N, 'Tapu cebinde. Malik hanesinde Rıfat’ın adı; vasiyetten sonra Hatice’nin olacak.', 'k7_kurtar_tapu'],
      [N, 'Hatice tabakları topluyor, Kenan sandalyeleri. İkisi de bir an durup sana bakıyor.']],
      ipucu: 'Yangından kurtulan tek şeyin bu evde nerede duracağı, evin yeniden nasıl kurulacağını da gösterir.',
      choices: [
        { t: 'Yanmış salonun duvarına, eski yerine koy.', to: 'm2f', set: 'm_esya_salon' },
        { t: 'Hatice’ye ver: “Bu evin ilk eşyası senden başlasın.”', to: 'm2f', set: 'm_esya_hatice' },
        { t: 'Mahzene indir. Yangının uğramadığı tek yer orası.', to: 'm2f', set: 'm_esya_mahzen' },
        { t: 'Defterleri sobaya at. Vasiyet vasiyettir.', to: 'm2f', if: 'k7_kurtar_defter', set: 'm_esya_yak' }] },

    m2f: { set: 'bahce', mood: 'normal', on: ['hatice', 'kenan'], lines: [
      [N, 'Kenan’la birlikte kurumuş duvarın önüne taşıyorsunuz. Kül kokan salonda kırk yıllık tek şey o; odanın bütün boşluğu ona bakıyor.', 'm_esya_salon'],
      [N, 'Hatice bir an duraksıyor, sonra iki eliyle alıyor. “Bunu ben taşırım” diyor. Kimse ona yardım etmeye kalkmıyor.', 'm_esya_hatice'],
      [N, 'Mahzenin serinliği yüzüne vuruyor. Düğün şaraplarının yanına bırakıyorsun; kırk yıl orada bekleyen şeylerin arasına bir tane daha.', 'm_esya_mahzen'],
      [N, 'Defterler kulübenin sobasında tek tek tutuşuyor. Babaannen pencereden duman görmüyor; görse de bir şey demezdi.', 'm_esya_yak'],
      [N, 'Saat üçe geliyor, güneş karşı kıyıya dönmüş. Yokuştan icra memurunun arabası çıkıyor.']], next: 'm3' },

    m3: { set: 'yali', bolum: 'Yanmış yalı · 15.00', mood: 'gece', on: ['memur'], lines: [
      [N, 'Öğleden sonra icra memuru Nurten Hanım yanmış salonda, avizenin iskeletinin yanında duruyor.'],
      ['memur', 'Ev olay yeri ama banka dosyası yürüyor. İpotek ölü bir adamın vekâletiyle konmuş, bunu biliyoruz. Bir hâkimin “dur” demesi lazım.'],
      ['memur', 'Tedbir dilekçesini birinin imzalaması gerek. Malik ya da mirasçı.'],
      [N, 'Vasiyete göre yalı Hatice’nin. Ama Hatice kırk yıl bir kâğıda imza atmadı.']], next: 'm3k' },

    m3k: { set: 'yali', mood: 'gece', on: ['memur'], lines: [
      [N, 'Nurten Hanım dilekçenin ekine bir belge istiyor.']],
      ipucu: 'İpoteğin geçersizliğini gösteren her şey işe yarar. Vasiyet zaten elinde.',
      oyun: { tur: 'kanit', kim: 'memur', soru: 'Dilekçenin ekine ne koyuyorsun?', esyalar: [
        { id: 'vasiyet', ad: 'Vasiyet', t: '“Yalı Hatice’nindir.”', sonuc: 'dogru', tepki: 'Nurten Hanım vasiyetin fotokopisini çekiyor. “Mirasçı belli. Gerisi hâkimin.”' },
        { id: 'vekalet', delil: 'vekalet', ad: 'Ölü adamın vekâleti', sonuc: 'dogru', tepki: 'Nurten Hanım vekâletin tarihine bakıp başını iki yana sallıyor. “Bunu gören hâkim beş dakika bile düşünmez.”' },
        { id: 'tekerlek', ad: 'Piyanonun tekerleği', if: 'k7_kurtar_piyano', sonuc: 'komik', tepki: 'Nurten Hanım tekerleği eline alıp tartıyor. “Menkul. Listeye yazayım mı?”' },
        { id: 'odeme', ad: 'Rıfat’ın ödeme defteri', sonuc: 'yanlis', tepki: '“Bu başka bir borç” diyor Nurten Hanım, ama defteri bir süre elinden bırakmıyor.' }],
        sonucMetni: { dogru: 'Dilekçe hazır.', yanlis: 'Ek eksik kaldı.', komik: 'Nurten Hanım ilk kez gülüyor.' } },
      choices: [
        { t: 'Dilekçenin eki hazır.', to: 'm3b', sonuc: 'dogru', set: 'm_ek_tamam', guven: { muzeyyen: +1 } },
        { t: 'Ek eksik kaldı.', to: 'm3b', set: 'm_ek_eksik' }] },

    m3b: { set: 'yali', mood: 'gece', on: ['memur', 'hatice'], lines: [
      [N, 'Hatice salonun kapısında duruyor. Önlüğü yok, elleri ne yapacağını bilmiyor.'],
      [N, 'Elleri sonunda boynundaki ince zincire gidiyor. Kırk yıl önce bir gece Hanımının onun avucuna bıraktığı zincir.', 'i_kiz_zincir'],
      [N, 'Kurtardığın şey Hatice’nin kollarında; bırakacak yer arıyor ama bırakmıyor.', 'm_esya_hatice'],
      [N, 'Perihan’ın akşam yazdığı dilekçe dosyanın en üstünde. İlk sayfada ölü adamın vekâleti ve Kenan’ın fotoğrafları var.', 'k9_perihan_anlas'],
      ['memur', 'Kim imzalıyor?']],
      ipucu: 'Hatice imzalarsa ev onun olur, kâğıtta da. Sen imzalarsan yük senin olur.',
      choices: [
        { t: 'Kalemi Hatice’ye uzat: “Senin evin. Senin adın.”', to: 'm4', set: 'k10_dilekce_hatice', adim: 'y10_miras.dilekce', guven: { hatice: +1 },
          buyuk: 'Tedbir dilekçesini Hatice imzaladı. Kırk yılda attığı ilk imza kendi evi içindi.' },
        { t: 'Kalemi sen al: “Ben imzalıyorum. Hatice’ye bu yük yeter.”', to: 'm4', set: 'k10_dilekce_sen', adim: 'y10_miras.dilekce', guven: { muzeyyen: +1, hatice: -1 },
          buyuk: 'Tedbir dilekçesini sen imzaladın. Yalının bütün kâğıtları artık senin üstünde.' },
        { t: 'Perihan’ın dilekçesini olduğu gibi ver.', to: 'm4', if: 'k9_perihan_anlas', set: 'k10_dilekce_perihan', adim: 'y10_miras.dilekce', guven: { kenan: +1 },
          buyuk: 'Perihan’ın yazdığı dilekçeyi verdin. Kirli bir el yalıyı temiz bir kâğıtla kurtarmaya çalışıyor.' }] },

    m4: { set: 'mahzen', bolum: 'Mahzen · 18.00', mood: 'gergin', on: ['hatice'], tepki: [
      { satir: 4, secenekler: [{ t: 'Dedem haklıymış.', y: 1, cevap: 'İkisi de haklıymış.' }, { t: '(sus)', y: 0 }, { t: 'Neden imzalamadı?', y: -1, cevap: 'İmzaladı. Bak. Babam imzalamamış.' }] }],
      lines: [
      [N, 'Ateş mahzene inmemiş. Sandık yerinde, kapağı açık. Vasiyette “ikinci kâğıt mahzende, sandığın ikinci dibinde” yazıyordu.'],
      [N, 'Sandığın tabanını kaldırınca altından ikinci bir dip çıkıyor. İçinde iki kâğıt var.'],
      [N, 'Birincisi 17 Mart 1986 tarihli bir noter kâğıdı. Müzeyyen Karahanlı, Hatice’yi evlat edinmek istiyor. Kendi imzası var; Hatice’nin ve ailesinin haneleri boş.'],
      [N, 'İkincisi babaannenin notu: “Rıfat okudu, yırtmadı, geri verdi. ‘Kızım kimsenin evlatlığı olmaz. Bu evin kızıysa kendi ayağıyla olur’ dedi.”'],
      ['hatice', 'Kırk yıl bana “kızım” demedi diye kibrinden sanıyordum.'],
      [N, 'Notun son satırı: “Cevdet ‘Müzeyyen bilmez’ yazmış. Bildim. Hep bildim.”']], next: 'm4r' },

    m4r: { route: [['anahtar', 'm4r2'], ['', 'm4c']] },
    m4r2: { route: [['demir_kapi', 'm4d'], ['', 'm4c']] },

    m4c: { set: 'mahzen', mood: 'gergin', on: ['hatice'], lines: [
      [N, 'İki kâğıt elinde. Hatice’nin gözü kâğıtta, babaannen yukarıda, kulübede bekliyor.']],
      ipucu: 'Bu kâğıdı kime verirsen kırk yılın sözü ona geçer.',
      choices: [
        { t: 'Hatice’ye ver.', to: 'm4s', set: 'm_evlat_hatice', adim: 'y10_miras.sandik', guven: { hatice: +1 } },
        { t: 'Babaanneye götür.', to: 'm4s', set: 'm_evlat_babaanne', adim: 'y10_miras.sandik', guven: { muzeyyen: +1 } },
        { t: 'İkinci dibe geri koy.', to: 'm4s', set: 'm_evlat_sandik', adim: 'y10_miras.sandik', guven: { kenan: +1 } }] },

    m4d: { set: 'mahzen', mood: 'gergin', on: ['hatice'], lines: [
      [N, 'Boynundaki anahtar sıcak. Mahzenin dibindeki demir kapının çapası, anahtarın başındaki çapayla aynı.'],
      [N, 'Kapının ardından hafif bir uğultu geliyor. Kırk yıldır bir motor rölantide bekliyor gibi.']],
      ipucu: 'Bu kapı yukarıdaki hiçbir hesabı kapatmaz. Ama başka bir şey açar.',
      choices: [
        { t: 'Hatice’ye ver.', to: 'm4s', set: 'm_evlat_hatice', adim: 'y10_miras.sandik', guven: { hatice: +1 } },
        { t: 'Babaanneye götür.', to: 'm4s', set: 'm_evlat_babaanne', adim: 'y10_miras.sandik', guven: { muzeyyen: +1 } },
        { t: 'Anahtarı demir kapının kilidine sok.', to: 'x_deniz', set: 'k10_son_deniz', guven: { hatice: +1 },
          buyuk: 'Demir kapıyı açtın. Yukarıdaki her şey yukarıda kaldı.' }] },

    m4s: { set: 'bahce', mood: 'gece', on: ['selim'], lines: [
      [N, 'Mahzenden çıktığında hava kararmış; bahçe kapısında Selim bekliyor. Elinde katlanmış, mavi mürekkeple yazılmış bir sayfa var.'],
      [N, 'Vahap’ın el yazısı. Bilirkişinin önünde söylediklerini kendi eliyle yazmış, altını imzalamış.', 'f_vahap_soz'],
      [N, 'Selim’in eline bakıyorsun; sayfanın altında babasının imzası da var. “Satırı ben yazdırdım. N. A.”', 'j_nevzat_vahap'],
      ['selim', 'Babam bu akşam iskelede seni bekliyor. Bunu ona göstermeden önce sana göstermek istedim.']],
      ipucu: 'Bu sayfa Selim’in babasını da bağlıyor. Onunla ne yapacağın Selim’e kim olduğunu da söyler.',
      choices: [
        { t: 'Sayfayı Selim’in eline geri koy: “Bunu baban görsün, sen ver.”', to: 'm4t', set: 'm_sayfa_selim' },
        { t: 'Sayfayı al, Perihan’ın dosyasına ekle.', to: 'm4t', set: 'm_sayfa_dosya' },
        { t: '“Bunu kimse görmesin Selim. Babanı bir kâğıtla yenmek istemiyorum.”', to: 'm4t', set: 'm_sayfa_sakla' }] },

    m4t: { set: 'bahce', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim sayfayı dikkatle katlayıp gömleğinin cebine koyuyor. “Veririm” diyor. “Hayatımda ilk kez ona bir şey vereceğim.”', 'm_sayfa_selim'],
      [N, 'Sayfa Perihan’ın dosyasının en üstünde. Selim dosyaya bakıyor, sonra sana; gözlerinde bir rahatlama var, bir de yorgunluk.', 'm_sayfa_dosya'],
      [N, 'Selim bir süre susuyor. Sonra sayfayı ikiye katlayıp senin ceketinin cebine koyuyor. “Sende dursun” diyor. “Kimse görmesin ama dursun.”', 'm_sayfa_sakla'],
      [N, 'İskelede bir bastonun tahtaya vuruşu duyuluyor. Selim babasının sesini tanıyıp başını o yana çeviriyor.']], next: 'm5' },

    m5: { set: 'iskele', bolum: 'İskele · Akşam', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Akşam iskelede Nevzat seni bekliyor. Babaya, çakıyla kazınmış küçük bir N harfinin üstüne mor bir mektup destesi bırakmış.'],
      [N, 'Nevzat’ın elinde Selim’in verdiği mavi mürekkepli sayfa var. Katlarını açıp kapatıyor; oğlundan aldığı ilk şey.', 'm_sayfa_selim'],
      [N, 'Bu öğlen sofraya bahçeden gelmişti. Şimdi iskelede, yalının en uç tahtasında duruyor.', 'j_nevzat_davet'],
      ['nevzat', 'Siz verin. Ben veremem.'],
      [N, 'Destenin ipini tanıyorsun; gazinonun kasasında görmüştün.', 'k6_kasa_mektup'],
      ['nevzat', 'Bir şey soracağım, sonra bir daha bu iskeleye gelmeyeceğim. Bu ev satılacak mı?']],
      ipucu: 'Bu sorunun cevabı Nevzat’ın kırk yılını kapatır. Ya da yeniden açar.',
      sure: 12,
      choices: [
        { t: '“Hayır. Bu ev satılmayacak.”', to: 'm6', set: 'm_satilmaz', guven: { selim: +1, hatice: +1 } },
        { t: '“Hatice’ye sorun. Ev onun.”', to: 'm6', set: 'm_haticeye', guven: { hatice: +1 } },
        { t: '“Ne kadar veriyorsunuz?”', to: 'm6', set: 'm_fiyat', guven: { kenan: +1, hatice: -1 } },
        { t: 'Cevap verme. Suya bak.', to: 'm6', set: 'm_sus', varsayilan: true }] },

    m6: { set: 'iskele', mood: 'gece', on: ['nevzat', 'selim'], lines: [
      ['nevzat', 'Güzel. Müzeyyen’in torunu olduğun belli.', 'm_satilmaz'],
      ['nevzat', 'Haklısın. Kırk yıl yanlış kapıyı çalmışım.', 'm_haticeye'],
      [N, 'Nevzat sekiz haneli bir rakam söylüyor ve kartını babanın üstüne bırakıyor.', 'm_fiyat'],
      [N, 'Nevzat bir süre bekleyip bastonuna yaslanarak yokuşa yürüyor.', 'm_sus'],
      [N, 'Nevzat gidince Selim iskelenin ucunda beliriyor.'],
      ['selim', 'Yarın sabah dokuzda Kadıköy, öğlen savcılık. Babamın karşısına oturacağım. Gelir misin?'],
      [N, 'Selim cevap beklemeden yokuşa çıkıyor. Gece yarısına az kaldı. Kenan iskeleye inip yanına oturuyor.']], next: 'n1' },

    // ---------- Sonların kapıları: her kapı bir delil (g_*) olarak defterde görünür ----------
    n1: { route: [['!kagit_kul', 'n1b'], ['k3_rifat_mektup', 'n1b'], ['', 'n2']] },
    n1b: { route: [['hatice>=4', 'n1c'], ['', 'n2']] },
    n1c: { set: 'iskele', mood: 'gece', delil: 'g_kalfa', lines: [
      [N, 'Kulübenin penceresinde Hatice’nin lambası yanıyor. Hatice’nin kim olduğunu söyleyen kâğıt hâlâ yerinde.']], next: 'n2' },
    n2: { route: [['k9_kenan_teslim', 'n2b'], ['', 'n3']] },
    n2b: { route: [['muzeyyen>=3', 'n2c'], ['', 'n3']] },
    n2c: { set: 'iskele', mood: 'gece', delil: 'g_hala', lines: [
      [N, 'Kenan’ın ifadesi bir tutanakta duruyor. Babaannen kulübede, Hatice’nin lambasının ışığında uyuyor.']], next: 'n3' },
    n3: { route: [['k6_selim_dinle', 'n3b'], ['', 'n4']] },
    n3b: { route: [['selim>=4', 'n3c'], ['', 'n4']] },
    n3c: { set: 'iskele', mood: 'gece', delil: 'g_imza', lines: [
      [N, 'Selim’in arabasının farları yokuşun başında hâlâ yanıyor. Bekliyor.']], next: 'n4' },
    n4: { route: [['kagit_kul', 'n4c'], ['k9_perihan_anlas', 'n4c'], ['m_fiyat', 'n4c'], ['hatice<=1', 'n4c'], ['', 'son']] },
    n4c: { set: 'iskele', mood: 'gece', delil: 'g_kuller', lines: [
      [N, 'Cebinde bir kibrit kutusu var; Hatice’nin hastanede verdiği kutu. Babanın üstünde Nevzat’ın kartı duruyor.', 'm_fiyat'],
      [N, 'Cebinde Hatice’nin hastanede verdiği kibrit kutusu duruyor. “Lazım olur” demişti.', '!m_fiyat']], next: 'son' },

    son: { set: 'iskele', bolum: 'Gece yarısı · Tahliyeye 4 gün', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Kenan paslı halkaya bir ip dolayıp Rıfat’ın düğümünü bağlıyor. Önce bir kere, sonra altından, sonra kendi içinden.'],
      ['kenan', 'Rıfat Efendi bunu bana sekiz yaşında öğretmişti. Seni sudan çıkardığı gün.'],
      ['kenan', 'Yarın sabah çayı kim demleyecek?'],
      [N, 'Bu soru bir çaydanlıktan büyük. Bu evin yarınını sen seçeceksin.']],
      ipucu: 'Açılan kapılar senin kararlarından çıktı. Kilitli olanlar da.',
      choices: [
        { t: 'Ateşi yak, çaydanlığı taşın üstüne koy. Herkesi sofraya çağır.', to: 'x_hala', if: 'delil_g_hala', set: 'k10_son_sofra',
          buyuk: 'Sabah çayını sen koydun ve herkesi aynı sofraya çağırdın.' },
        { t: 'Vasiyeti kulübenin eşiğine bırak. Kararı Hatice versin.', to: 'x_kalfa', if: 'delil_g_kalfa', set: 'k10_son_kalfa',
          buyuk: 'Son kararı Hatice’ye bıraktın.' },
        { t: 'Selim’in farlarına doğru yürü: “Yarın seninle geliyorum.”', to: 'x_imza', if: 'delil_g_imza', set: 'k10_son_selim',
          buyuk: 'Selim’le savcılığa gitmeyi seçtin.' },
        { t: 'Nevzat’ın kartını al, telefonu çıkar.', to: 'x_kuller', if: 'delil_g_kuller', set: 'k10_son_sat',
          buyuk: 'Yalıyı satmayı seçtin.' },
        { t: '“Yarın herkes evine gitsin. Bu evi ben beklerim.”', to: 'x_varis', set: 'k10_son_yalniz',
          buyuk: 'Herkesi gönderip yalıyı tek başına beklemeyi seçtin.' }] },

    // ---------- Sonlardan önce: oyuncunun kararlarını adıyla anan satırlar ----------
    x_hala: { set: 'bahce', bolum: 'Sabah', mood: 'safak', on: ['muzeyyen', 'hatice', 'kenan'], lines: [
      [N, 'Mahzende Kenan’ın bileğini tutup “Bu ev yalanla ayakta durmaz” demiştin. Sofra o gün kurulmaya başladı.', 'kagit_sende'],
      [N, 'Kâğıtları mahzende Hatice’ye vermiştin. Bu sabah çayı o demliyor.', 'kagit_haticede'],
      [N, 'Kenan’ın borcuna kefil olmuştun. Bu sabah Kenan defteri açıp ilk satırı senin adınla yazıyor.', 'k4_borc_ustlen'],
      [N, 'Şafakta Kenan’la karakola gitmiştin. Kenan bu sabah sofraya temiz bir yüzle oturuyor.'],
      [N, 'Babaannenin kırk yıllık kâğıdını yırtmıştın. Nevzat’ın sandalyesi boş; kimse onu beklemiyor.', 'k10_kagit_yirt'],
      [N, 'Tedbir dilekçesini Hatice imzalamıştı. Masanın başına oturmadan önce tapunun fotokopisini bir kere okşuyor.', 'k10_dilekce_hatice'],
      [N, 'Yangından babaannenin defterlerini kurtarmıştın. Vasiyette “yakın” yazıyordu; babaannen bu sabah onları ateşe kendi eliyle atıyor.', 'k7_kurtar_defter']], next: 's_hala' },

    x_kalfa: { set: 'bahce', bolum: 'Sabah', mood: 'safak', on: ['hatice'], lines: [
      [N, 'Kâğıtları mahzende Hatice’ye vermiştin. O gün kendi hayatının kararını ilk kez kendisi vermişti.', 'kagit_haticede'],
      [N, 'Dedenin mektubunu yakmıştın. Ama 1984’te Rıfat’la yapılan anlaşma yüzünden ikinci bir nüsha Kuzguncuk’ta bekliyordu.', 'kagit_kul'],
      [N, 'Kuzguncuk’ta Hatice’ye zarfı açmasını söylemiştin. Rıfat’ın sesini bir kere daha duymuştu.', 'k4_zarf_ac'],
      [N, 'Kuzguncuk’ta Hatice’ye zarfı açmamasını söylemiştin. Gerçeği Hanımının ağzından duydu.', 'k4_zarf_kapali'],
      [N, 'Yangın gecesi komisere kimsenin adını vermemiştin. Hatice bunu biliyor.', 'k7_suphe_yok'],
      [N, 'Komisere adını vermiştin. Hatice yine de vasiyeti eşikten alıp sana bir çay koyuyor. Bir şey demiyor.', 'k7_suphe_hatice'],
      [N, 'Dedenin portresini yangından sen kurtarmıştın. Hatice onu kulübenin duvarına asıyor.', 'k7_kurtar_portre'],
      [N, 'Tedbir dilekçesini Hatice imzalamıştı. Kırk yılın ilk imzası.', 'k10_dilekce_hatice'],
      [N, 'Sabah eşikte vasiyet yok. Kulübenin lambası sabaha kadar yanmış.']], next: 's_kalfa' },

    x_imza: { set: 'iskele', bolum: 'Sabah', mood: 'safak', on: ['selim'], lines: [
      [N, 'İskelede Selim’e “Bana yardım et” demiştin. Bugün o sana yardım ediyor, sen ona.', 'k1_selim_inan'],
      [N, 'İskelede Selim’i göndermiştin. Yine de geri geldi.', 'k1_selim_kov'],
      [N, 'Tespitte imzasını atarken gözlerine bakmıştın. Ne demek istediğini o gün okumuştun.', 'e_selime_bak'],
      [N, 'Tarabya’daki kasadan Perihan’ın dekontlarını sen almıştın. Bugün savcının masasında duruyorlar.', 'k6_kasa_dekont'],
      [N, 'Tarabya’daki kasadan babaannenin mektuplarını almıştın. Selim onları sormuyor; onlar babaannenin.', 'k6_kasa_mektup'],
      [N, 'Kırk yıl önce dedenin çizdiği çizgi, satırın sonradan yazıldığını bilirkişiye söylüyor.', 'k3_senet_ciz'],
      [N, 'Babaannenin kâğıdını mahkeme dosyasına koymuştun. Nevzat’ın kırk yılı bugün bir savcının önünde.', 'k10_kagit_dosya'],
      [N, 'Selim’in arabası sabah sekizde bahçe kapısında.']], next: 's_imza' },

    x_kuller: { set: 'mahzen', bolum: 'Gece', mood: 'gece', on: ['kenan'], lines: [
      [N, 'Mahzende dedenin mektubunu yakmıştın. Bu gece vasiyet de aynı mumun üstünde.', 'kagit_kul'],
      [N, 'Perihan’la anlaşmıştın. Satış sözleşmesini o yazıyor.', 'k9_perihan_anlas'],
      [N, 'Nevzat’a fiyat sormuştun. Kartı cebinde.', 'm_fiyat'],
      [N, 'Komisere Hatice’nin adını vermiştin. Hatice bu gece sana bakmıyor.', 'k7_suphe_hatice'],
      [N, 'Kenan’ın borcunu ona bırakmıştın. Satıştan sonra borcu kapanacak; teşekkür etmiyor.', 'k4_borc_kenan'],
      [N, 'Kenan’ı kulübede saklamıştın. Bekir hâlâ dışarıda ve parasını bekliyor.', 'k9_kenan_sakla'],
      [N, 'Kibrit bir kere çakıyor.']], next: 's_kuller' },

    x_varis: { set: 'yali', bolum: 'Gece', mood: 'gece', on: [], lines: [
      [N, 'Selim’i iskeleden de, kapıdan da göndermiştin.', 'k6_selim_sil'],
      [N, 'Komisere Hatice’nin adını vermiştin. Hatice kendi evine dönüyor.', 'k7_suphe_hatice'],
      [N, 'Kenan’ı kulübede saklamıştın. Bu sabah Kandilli’ye, babaannenin payına gidiyor.', 'k9_kenan_sakla'],
      [N, 'Şafakta Kenan’la karakola gitmiştin. Kenan ifadesinden sonra Kandilli’ye, kendi hayatına gidiyor.', 'k9_kenan_teslim'],
      [N, 'Tedbir dilekçesini sen imzalamıştın. Bütün kâğıtlar senin üstünde, bütün yük de.', 'k10_dilekce_sen'],
      [N, 'Perihan’ı sofradan göndermiştin. Bundan sonra avukatın da sensin.', 'k9_perihan_kov'],
      [N, 'Yangından piyanoyu kurtarmıştın. Yanmış salonda tek başına duruyor, kimse çalmıyor.', 'k7_kurtar_piyano'],
      [N, 'Gece yarısı yanmış salonda tek başına oturuyorsun.']], next: 's_varis' },

    x_deniz: { set: 'mahzen', mood: 'sualti', on: ['hatice'], lines: [
      [N, 'Hatice’nin anahtarını hastanede boynuna takmıştın. Mahzende ilk gece demir kapıya bakmıştın. İkisi bu gece buluşuyor.'],
      [N, 'Demir kapı gıcırdayarak açılıyor. Ardında dar bir tünel ve suyun kokusu var.']], next: 's_deniz' },

    // ---------- Sonlar (sonlar.js ile aynı kimlik, ad ve ödül) ----------
    s_hala: { ...sonlar.s_hala },
    s_imza: { ...sonlar.s_imza },
    s_kalfa: { ...sonlar.s_kalfa },
    s_kuller: { ...sonlar.s_kuller },
    s_varis: { ...sonlar.s_varis },
    s_deniz: { ...sonlar.s_deniz }
  }
};
