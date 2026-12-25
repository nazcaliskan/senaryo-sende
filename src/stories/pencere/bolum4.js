import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 4: "Açılmamış Mektuplar" (ekim)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: apartman/gece (yedi numara), sokak/gergin (mühürlü kapı), kafe/gergin ve kafe/kafe (Telve), resmi_daire (belediye),
//   sokak/gece (lodos).
// KARAKTERLER: anne (Annen, Nuran), ege, nermin, bayram, husnu, defne, deniz, aras, memur.
// Büyük kararlar: k4_mektup_ac / k4_mektup_ege / k4_mektup_kapali (d2: on iki mektup), k4_itiraz / k4_itiraz_yok (d5: mühre itiraz).
// Okunan önceki bayraklar: k3_ege_git, k3_konser, k3_nota_ver, k2_oy_hayir, k2_oy_evet.
// Mini oyunlar: g4ara (belediyenin bekleme salonu), g4aras (gece Aras yazıyor).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] },
  defne: { ad: 'Defne', renk: 0x2a2a30, sac: 0x0e0a08, ek: ['ceket', 'pantolon', 'uzun'] },
  memur: { ad: 'Belediye Memuru', renk: 0x5a6070, sac: 0x2a2a2a, ek: ['kravat'] }
};

export const bolum4 = {
  start: 'd0',
  gorevler: [
    { id: 'p4_mektup', ad: 'Altmış gün', alt: 'Kapıda kırmızı bir mühür var. Kimin başvurduğunu bulmadan kimse bu binayı kurtaramaz.',
      adimlar: [{ id: 'belediye', ad: 'Belediyede dosyaya bak' }, { id: 'itiraz', ad: 'İtiraz defterini aç' }, { id: 'aras', ad: 'Gece Aras’la yazış' }], gerek: 2,
      odul: { guven: { nermin: +1 }, not: 'Nermin Hanım sana biraz daha güveniyor.' } }],
  onceki: [
    ['Konser yerine Ege’yle son vapura bindin.', 'k3_ege_git'],
    ['Ege’nin biletini geri verdin, konsere gittin.', 'k3_konser'],
    ['Şarkının sonunu Aras’a gönderdin. Şarkı ilk kez bitti.', 'k3_nota_ver'],
    ['Şarkının sonunu kendine sakladın. Şarkı yine sustu.', 'k3_nota_sakla'],
    ['Kapıya kırmızı mühürlü bir kâğıt asıldı: riskli yapı, altmış gün içinde tahliye.']],
  nodes: {
    d0: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı. Kapının önünde bir kadın duruyor; paltosunu yanlış iliklemiş.'],
      [N, 'Elinde lastikle bağlı on iki zarf var. Hepsinin üstünde senin adın.'],
      [N, 'Hiçbiri açılmamış.'],
      [N, 'Geçen hafta da bu kapının önüne kadar gelmiş, zile basamamıştı.']],
      next: 'd1' },

    d1: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 4 · Açılmamış Mektuplar', on: ['anne'], lines: [
      [N, 'Annen kapıda. Eskişehir’den dört saat yol yapmış; elinde bir bavul, bir de lastikle bağlı on iki zarf.'],
      ['anne', 'Geçen hafta da geldim. Merdivende durdum, zile basamadım. Döndüm. Bu sefer döndürmesinler diye gece geldim.'],
      ['anne', 'Ege’nin mektupları. Dört yıl boyunca bizim adrese geldi. Hepsini sakladım. Açmadım.'],
      [N, 'Annen zarfları sana uzatmıyor; göğsüne bastırıyor. Gözlüğünün arkasında gözleri kırmızı.'],
      ['anne', 'Baban Almanya’dan dokuz yıl mektup yazdı. Her birinde “bir yıl daha” dedi. Gelmedi. Ben bir daha bir mektubun seni bekletmesini istemedim.'],
      [N, 'Mutfakta çay koyuyorsun. Annen kaşığı bardağın içinde saat yönünde çeviriyor; sen küçükken de hep böyle yapardı.']],
      ipucu: 'Annen dört yıl bir şey sakladı. Ona nasıl davrandığın, bu evde onun yerinin ne olacağını belirler.',
      choices: [
        { t: 'Kalk, annene sarıl.', to: 'd2', set: 'anne_sarildi', guven: { nermin: +1 } },
        { t: '“Babaannemin kutusunu sen mi sakladın?”', to: 'd2', set: 'anne_kutu' },
        { t: '“Dört yıl, anne. Dört yıl.”', to: 'd2', set: 'anne_soguk' }] },

    d2: { set: 'apartman', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen bir an kıpırdamıyor, sonra kollarını sana dolayıp sırtına iki kere vuruyor. Yıllardır yapmadığı bir şey.', 'anne_sarildi'],
      ['anne', 'Kutuyu Saniye bana verdi, ölmeden önce. “Bir gün gelirse eşyalarının arasına koy” dedi. Ben de koydum. Açmadım onu da.', 'anne_kutu'],
      ['anne', 'Biliyorum. Dört yıl. Ben de dokuz yıl bekledim. Bilmemek beklemekten iyidir sandım.', 'anne_soguk'],
      [N, 'Annen zarfları sonunda masaya bırakıyor. Lastik eskimiş; en üstteki zarfın köşesinde Lizbon damgası var.'],
      [N, 'Ege şimdi bu binada, aşağıda bir yerde. Dört yıl önce ne yazdığını hiç öğrenmedin. Şimdi elinin altında.']],
      soru: 'On iki mektubu ne yapacaksın?',
      ipucu: 'Açarsan dört yılın cevabı senin olur. Ege’ye geri verirsen cevabı ondan duyarsın. Kapalı tutarsan geçmiş kapalı kalır.',
      choices: [
        { t: 'İlkini aç. Sonra hepsini, sırayla.', to: 'd2a', set: 'k4_mektup_ac', guven: { ege: +1 },
          buyuk: 'Ege’nin on iki mektubunu açtın.' },
        { t: 'Zarfları açmadan Ege’ye geri götür.', to: 'd2b', set: 'k4_mektup_ege', guven: { ege: +1 },
          buyuk: 'Mektupları açmadan Ege’ye geri verdin.' },
        { t: 'Lastiği yeniden bağla, teneke kutunun yanına koy.', to: 'd2c', set: 'k4_mektup_kapali', guven: { aras: +1 },
          buyuk: 'Ege’nin mektuplarını açmadın.' }] },

    d2a: { set: 'apartman', mood: 'gece', on: ['anne'], lines: [
      [N, 'İlk mektup kısa: “Babam konuşamıyor. Gözleriyle bir şey soruyor; sanırım seni. Bekle beni.”'],
      [N, 'Altıncısı bir pencere çizimi; kenarında bir makara. Onuncusu: “Cevap gelmiyor. Haklısın. Ben gittim.” On ikincisi tek satır: “Bina dediğin yaşar.”'],
      ['anne', 'Bir tanesini ben okusaydım her şey değişir miydi?'],
      [N, 'Cevap vermiyorsun. Mektupları sırayla dizip lastiği yeniden bağlıyorsun. Gece üçte bitiyor.']],
      next: 'd2z' },

    d2b: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Sabah yedide Ege’yi arıyorsun. On dakika sonra Telve’nin önünde, elinde karton bir kahveyle bekliyor; uykulu. Zarfları görünce kahve elinde donuyor.'],
      ['ege', 'Açmamışsın. Hiçbirini.'],
      [N, '“Annem saklamış” diyorsun. “Ben bugün öğrendim. Ne yazdığını senden duymak istiyorum.”'],
      ['ege', 'Babam konuşamıyordu. Ben de konuşamadım. Hepsi bu. On iki kere “bekle” yazdım, bir kere bile “gel” yazamadım.']],
      next: 'd2z' },

    d2c: { set: 'apartman', mood: 'gece', on: ['anne'], lines: [
      [N, 'Zarfları kutunun yanına koyuyorsun. Annen bir şey demiyor; yalnızca başını sallıyor.'],
      ['anne', 'Bazen bir zarfı kapalı tutmak da bir cevaptır. Ben dokuz yıl açtım, bir şey değişmedi.'],
      [N, 'Pencereden bakıyorsun. Karşıda yeşil perde aralık; Aras piyanonun başında, uyumamış.']],
      next: 'd2z' },

    d2z: { set: 'apartman', mood: 'safak', on: ['anne'], lines: [
      [N, 'Sabah mutfağa girdiğinde annen bavulu çoktan boşaltmış. Tezgâhta sekiz kavanoz, iki tepsi çiğ börek ve bir torba haşhaşlı çörek var.'],
      [N, 'Buzdolabının kapısı kapanmıyor. Annen senin yoğurtlarını kapının önüne dizmiş, yerlerine kendi kavanozlarını koymuş.'],
      ['anne', 'Ne yiyorsun sen burada? Dolapta üç yumurta, bir de kurumuş limon. Saniye görse ağlardı.'],
      [N, 'Kavanozların kapaklarına tarih yazılmış. Birinin üstünde annenin el yazısıyla “Saniye’nin tarifi” yazıyor; annen onu dolabın en arkasına itiyor.'],
      ['anne', 'Böreklerin yarısını komşulara dağıt. Kalanı akşama ısıtırım.']],
      ipucu: 'Annenin börekleri bu binada kapı açar. Kime götürdüğün, o kapının arkasındakinin aklında kalır.',
      choices: [
        { t: 'Bir tepsiyi Telve’ye indir, Deniz’e.', to: 'd3', set: 'p4_borek_deniz', guven: { deniz: +1 } },
        { t: 'Bir tabak Hüsnü Efendi’ye, bir tabak Bayram Bey’e.', to: 'd3', set: 'p4_borek_husnu', guven: { nermin: +1 } },
        { t: 'Hiçbirine dokunma. “Anne, yoğurtlarım nerede?”', to: 'd3', set: 'p4_borek_yok' }] },

    d3: { set: 'sokak', mood: 'gergin', on: ['nermin', 'bayram', 'ege'], lines: [
      [N, 'Sabah dokuz. Apartmanın bütün sakinleri mühürlü kapının önünde. Üniversiteli ikizler valizlerini çoktan toplamış.'],
      [N, 'Hüsnü Efendi annenin böreğini ağzına atıp bıyığını siliyor. Bayram Bey tabağı iki eliyle tutuyor, kimseye vermiyor.', 'p4_borek_husnu'],
      ['nermin', 'Herkes sakin olsun. Altmış gün var. İtiraz hakkımız on beş gün. Bugün bir defter açıyorum; itiraz edecek olan imzalasın.'],
      [N, 'Bayram Bey kapının yanında, şapkası elinde. Gözü merdivenin altındaki bodrum penceresinde. Pencerenin camı fırtınadan beri çatlak.'],
      ['bayram', 'Susan mürettebat gemiyi batırır. Bunu denizde öğrendim.'],
      [N, 'Bayram Bey kalabalığın arasından geçip senin sıcak su torbanı eline tutuşturuyor. Yıkanmış, katlanmış. Bir şey söylemiyor.', 'p3_bayram_torba'],
      ['ege', 'Şirket bu mühürden ancak dün haberdar oldu. Başvuruyu kim yaptıysa, bizden önce davranmış.']],
      ipucu: 'Herkes başka bir yere bakıyor. Kime soru sorduğun, kimin sana ne söyleyeceğini belirler.',
      choices: [
        { t: 'Nermin Hanım’ın defterine ilk imzayı at.', to: 'd3b', set: 'itiraz_nermin', adim: 'p4_mektup.itiraz', guven: { nermin: +1 } },
        { t: '“Bayram Bey, bodrumda ne var?”', to: 'd3b', set: 'bodrum_sordu' },
        { t: '“Ege, başvuruyu şirket yapmadıysa kim yaptı?”', to: 'd3b', set: 'ege_sorgu' }] },

    d3b: { set: 'sokak', mood: 'gergin', on: ['husnu'], lines: [
      [N, 'Nermin Hanım defterin ilk satırına adını yazmanı izliyor. “Bir kiracının ilk imzası” diyor. “Bu binada ilk kez.”', 'itiraz_nermin'],
      [N, 'Kalabalık dağılırken Hüsnü Efendi kapının önündeki paspası silkeliyor. Gözü sürekli bodrumun penceresinde.'],
      ['husnu', 'Fırtına gecesi bodrum su aldı. Ben sabaha kadar kova taşıdım. Kimseye söylemedim; Nermin Hanım telaşlanır diye.'],
      ['husnu', 'Bodrumun anahtarı üç kişide. Bende, Nermin Hanım’da, bir de Nermin Hanım’dan önceki yöneticide. Kırk yıl önce. Anahtarı dairesinde bırakmış, kimse almamış.'],
      [N, '“Hangi daire?” diye soruyorsun. Hüsnü Efendi bıyığını sıvazlıyor, bir an düşünüyor.'],
      ['husnu', 'Bir numara. Ama o daire şimdi Bayram Bey’in. Kaptan oraya taşınalı otuz yıl oldu. Anahtar hâlâ oradadır, çivisinde.'],
      [N, 'Hüsnü Efendi kırmızı kapaklı defterini açıp yeni bir sayfaya bir şey yazıyor: “Mühür. Kim?” Altına hiçbir isim yazmıyor.']],
      ipucu: 'Bodrumun anahtarı üç kişide. Hüsnü Efendi’ye ne söylediğin, bu anahtarlar hakkında kime ne anlatacağını belirler.',
      choices: [
        { t: '“Bunu şimdilik kimseye söyleme, Hüsnü Efendi.”', to: 'd3c', set: 'p4_husnu_sir' },
        { t: '“Bayram Bey’e sorsak mı?”', to: 'd3c', set: 'p4_husnu_bayram' }] },

    d3c: { set: 'apartman', mood: 'apartman', on: ['husnu'], lines: [
      [N, 'Hüsnü Efendi defteri kapatıp merdivenin altındaki kapıcı dairesine giriyor. Kapıyı açık bırakıyor; içeride yerde iki koli, birinin üstünde “Kitaplar” yazıyor.'],
      ['husnu', 'Bina boşalırsa kapıcı da boşalır. Kırk yıldır bu merdivenin altında yatıyorum.'],
      ['husnu', 'Fenerbahçe’de bir site kapıcı arıyormuş. Yeğenim söyledi. Asansörlü, havuzlu. Ben havuz bilmem.'],
      [N, 'Elinde yeğeninin yazdığı bir kâğıt var; üstünde bir telefon numarası. Kâğıdı katlayıp açıyor, yine katlıyor.']],
      ipucu: 'Hüsnü Efendi bir şey sormuyor ama cevap bekliyor. Ne dediğin, bu binanın kapısında kimin duracağını belirler.',
      choices: [
        { t: '“Kolileri aç, Hüsnü Efendi. Bu bina boşalmayacak.”', to: 'd4', set: 'p4_husnu_kal', guven: { nermin: +1 } },
        { t: '“Numarayı sakla. Ne olur ne olmaz.”', to: 'd4', set: 'p4_husnu_numara' },
        { t: '“Gel, itiraz dilekçesini birlikte yazalım. Senin adın da olsun.”', to: 'd4', set: 'p4_husnu_dilekce', guven: { nermin: +1 } }] },

    d4: { set: 'kafe', mood: 'gergin', on: ['defne', 'deniz'], lines: [
      [N, 'Hüsnü Efendi başını iki yana sallıyor. “Kaptana soru sorulmaz” diyor. “Kaptan anlatır.”', 'p4_husnu_bayram'],
      [N, 'Bayram Bey cevap vermiyor. Şapkasını takıp kapısına dönüyor; anahtarları belinde şıngırdıyor.', 'bodrum_sordu'],
      [N, 'Ege omuz silkiyor. “Belediye söylemez” diyor. “Ama bina için yapılmış. Tek bir daire için değil.”', 'ege_sorgu'],
      [N, 'Annenin böreği Telve’nin vitrininde, küçük bir kartla: “Eskişehir’den. Satılık değil.”', 'p4_borek_deniz'],
      [N, 'Öğle üzeri Telve’de krem takım elbiseli, elinde tablet olan bir kadın oturuyor. Siyah saçları sıkı bir topuz; Deniz’e bir sütlü kahve söylemiş.'],
      ['defne', 'Defne Aksoy. Ege’nin ortağıyım. Mühürlü binalar ucuzlar; bunu herkes bilir. Size yeni bir liste getirdim.'],
      ['defne', 'Zemin kat projede lobi olacak. Kafenin yeri. Cezveleriniz çok güzel, bir tanesini lobide sergileriz belki.'],
      [N, 'Deniz kahveyi koyarken cezvenin dibi tezgâha çarpıyor. Babaannesinin çentikli cezvesi.']],
      ipucu: 'Defne bir rakamla geldi. Ona nasıl davrandığın, onun sana nasıl davranacağını belirler.',
      choices: [
        { t: '“Başvuruyu siz mi yaptırdınız?”', to: 'd4b', set: 'defne_sordu' },
        { t: '“Lobide cezve mi? Deniz’i de mi sergileyeceksiniz?”', to: 'd4b', set: 'defne_alay', guven: { deniz: +1 } },
        { t: 'Deniz’in elinden cezveyi al, duvardaki yerine as.', to: 'd4b', set: 'cezve_as', guven: { deniz: +1 } }] },

    d4b: { set: 'kafe', mood: 'gergin', on: ['defne', 'deniz'], lines: [
      ['defne', 'Hayır. Biz başvursaydık bina bize daha pahalıya kalırdı. Ama bundan sonra her şey daha ucuz. Hesap makineleri incinmez.', 'defne_sordu'],
      [N, 'Defne gülümsüyor, tableti kapatıyor. “Esprili” diyor. “Ege söylemişti.”', 'defne_alay'],
      [N, 'Cezveyi duvara asıyorsun. Deniz bir şey söylemiyor; ama tezgâhın altında elini bir an elinin üstüne koyuyor.', 'cezve_as'],
      [N, 'Defne parasını masaya bırakıp çıkıyor. Kapının zili uzun süre sallanıyor.'],
      ['deniz', 'On bir yıl. Bir lobi. Bir de bana cezvelerimi sergileme izni. Bu akşam toplantı var, değil mi? Gelirim. Bu sefer ben konuşacağım.']],
      next: 'd4c' },

    d4c: { set: 'sokak', mood: 'sokak', on: ['aras'], lines: [
      [N, 'Telve’den çıkınca Aras’ı karşı binanın kapısında buluyorsun. Elinde bakımevinden gelen bir zarf, kolunun altında dedesinin hırkası.'],
      ['aras', 'Dün gece şarkı bitti. Sabah dedem beni ilk kez adımla çağırdı. Hemşire ağladı, ben ağlamadım.', 'k3_nota_ver'],
      ['aras', 'Dört notayı kimse sormadı. Ben de sormadım. Ama dedem sordu: “Sonu kimde?”', 'k3_nota_sakla'],
      ['aras', 'Konserde arka sırada bir sandalye boştu. Hüsnü Efendi “Vapurdaymış” dedi. Sormadım.', 'k3_ege_git'],
      ['aras', 'Bakımevi yarın bir aile toplantısı istiyor. Ailem dediğim dedemle ben. Biri daha olsa iyi olurmuş, öyle yazmışlar.'],
      [N, 'Aras zarfı sana uzatmıyor, ama katlamıyor da. Hırkanın kolu sokağa sarkıyor.']],
      ipucu: 'Aras bir şey istemiyor gibi yapıyor. Yanında olmak, dedesinin seni nasıl tanıyacağını belirler.',
      choices: [
        { t: '“Yarın seninle gelirim.”', to: 'd5', set: 'p4_bakimevi', guven: { aras: +1 } },
        { t: '“Yarın belediyedeyim. Ama akşam ararım.”', to: 'd5', set: 'p4_bakimevi_yok' },
        { t: 'Hırkanın kolunu düzelt, katla, koluna ver. “Önce dedeni giydir.”', to: 'd5', set: 'p4_hirka', guven: { aras: +1 } }] },

    d5: { set: 'kafe', mood: 'kafe', on: ['nermin', 'ege', 'deniz', 'aras'], lines: [
      [N, 'Akşam sekiz. Telve’de yine masalar birleştirilmiş. İkizler korkudan titriyor; “bina çökerse” diyor biri, öbürü elini tutuyor.'],
      ['ege', 'Önce doğruyu bilelim. Bilirkişi, karot testi. Bina gerçekten riskliyse kimse içinde kalmamalı. Değilse itiraz kazanır.'],
      ['nermin', 'İtiraz on beş gün. Bilirkişi ücreti peşin. Kâmil Bey’in vekiliyim, yedi numara adına da imza atabilirim; ama kiracının fikrini sorarım.'],
      ['deniz', 'Ben imzalarım. On bir yıldır bu binanın altında kahve pişiriyorum, tavan bir kere düştü, o da kiracının küvetinden.'],
      ['aras', 'Dükkân adına ben de. Ama dairemin satışı dondu; tapuda şerh var. Ne gidebiliyorum ne kalabiliyorum.'],
      [N, 'Kapının yanında Hüsnü Efendi kolilerini açmış, kitaplarını Telve’nin rafına dizmiş. Herkes bunu görüyor ama kimse bir şey söylemiyor.', 'p4_husnu_kal'],
      [N, 'Herkes sana bakıyor. İtirazı biri başlatmalı; Nermin Hanım’ın defteri senin önünde açık.']],
      soru: 'Mühre itirazı sen mi başlatacaksın?',
      ipucu: 'İtiraz etmek binayı kurtarmaz ama zaman kazandırır. Etmemek, belki gerçeği kabul etmektir.',
      choices: [
        { t: '“İtiraz ediyoruz. Ben başlatıyorum.”', to: 'd5a', set: 'k4_itiraz', guven: { nermin: +1, deniz: +1 },
          buyuk: 'Mühre itirazı sen başlattın.' },
        { t: '“Ege haklı. Önce bilirkişi. İtiraz etmeyelim.”', to: 'd5b', set: 'k4_itiraz_yok', guven: { ege: +1, nermin: -1 },
          buyuk: 'İtiraz etmedin. Bilirkişiyi bekleyeceksin.' }] },

    d5a: { set: 'kafe', mood: 'kafe', on: ['nermin', 'ege'], lines: [
      [N, 'Defterin ilk satırına adını yazıyorsun. Deniz ikinci, Aras üçüncü. Nermin Hanım kendi adını en alta, büyük harflerle yazıyor.'],
      [N, 'Hüsnü Efendi defterin kenarına, satır olmayan bir yere kendi adını yazıyor. “Malik değilim” diyor. “Ama kapıcıyım.”', 'p4_husnu_dilekce'],
      ['ege', 'Bilirkişi ücretini şirket ödesin. Ortağıma ben söylerim. Hiç değilse bu kadarını yapayım.'],
      [N, 'Nermin Hanım Ege’ye uzun uzun bakıyor. “Saniye senin gibi bir çocuğu severdi” diyor sonunda.']],
      next: 'd5c' },

    d5b: { set: 'kafe', mood: 'kafe', on: ['nermin', 'deniz'], lines: [
      [N, 'Nermin Hanım defteri kapatıyor. İkizler rahatlıyor, Deniz cezveyi tezgâha bırakıp mutfağa giriyor.'],
      ['nermin', 'Bilirkişi baharda. Altmış gün kışın biter. Bekleriz. Ama beklerken bu binada kim kalır, onu da göreceğiz.'],
      [N, 'Ege sana bakıyor; teşekkür etmiyor ama gözü yumuşuyor. Deniz mutfaktan çıkmıyor.']],
      next: 'd5c' },

    d5c: { set: 'apartman', mood: 'gece', on: ['anne'], lines: [
      [N, 'Eve döndüğünde annen salonda, teneke kutunun başında oturuyor. Babaannenin yaldızlı bardaklarını yıkamış, pervaza dizmiş.'],
      ['anne', 'Saniye bu bardakları her yılbaşı bir tane alırdı. Biri kırılmış. Hangi yılınki, biliyor musun?'],
      [N, 'Annen kırık bardağın parçalarını bir mendile sarmış. Gözü karşı pencerede; yeşil perde aralık, Aras piyanonun başında.'],
      ['anne', 'O çocuk. O yaz her akşam penceredeydi. Bacağı alçıdaydı. Sen her gün ona bir not asardın, ben de görmezden gelirdim. Saniye görmezden gelmezdi.'],
      ['anne', 'Bir şey söyleyeyim mi? Burada kal. Bu binada. Ben dokuz yıl beklediğim yerde kalamadım.']],
      ipucu: 'Annen sana bir şey söylüyor ki kendine söyleyemedi. Ne cevap verdiğin, onun burada kalıp kalmayacağını belirler.',
      choices: [
        { t: '“Sen de kal, anne. Bir süre.”', to: 'd5d', set: 'p4_anne_kal', guven: { nermin: +1 } },
        { t: '“Sen dön, anne. Ben buradayım.”', to: 'd5d', set: 'p4_anne_don' }] },

    d5d: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Gece yarısına doğru merdivende kırmızı bir nokta duvardan duvara kayıyor. Ege elinde lazerli bir metreyle basamaklara oturmuş, defterine rakam yazıyor.'],
      ['ege', 'Uyuyamadım. Bina ölçmek bana iyi gelir. Kolonların arası, kat yükseklikleri, duvar kalınlığı.'],
      ['ege', 'Bodrumun kapısındaki duvar öbürlerinden on iki santim kalın. Biri bir ara burayı güçlendirmiş, ama kayda geçirmemiş.'],
      [N, 'Ege metrenin ucunu sana uzatıyor. Bodrum kapısına kadar dört basamak var; kapının altından soğuk bir hava geliyor.']],
      ipucu: 'Ege ölçüyle konuşur. Ona nasıl yardım ettiğin, bu binayı nasıl gördüğünü belirler.',
      choices: [
        { t: 'Metrenin ucunu tut, bodrum kapısına kadar in.', to: 'd6', set: 'p4_ege_olcum', guven: { ege: +1 } },
        { t: '“Gece yarısı bunu sana kim ölçtürüyor, Ege?”', to: 'd6', set: 'p4_ege_kim' },
        { t: '“Gece yarısı ölçü mü olur? Git yat.”', to: 'd6', set: 'p4_ege_ret', guven: { ege: -1 } }] },

    d6: { set: 'resmi_daire', mood: 'resmi_daire', on: ['memur'], lines: [
      [N, 'Sabah erkenden Aras’la bakımevindesin. Muammer Bey seni görünce Aras’a dönüp “Bu Saniye’nin torunu” diyor; bir saat boyunca başka bir şey söylemiyor.', 'p4_bakimevi'],
      [N, 'Öğleye doğru belediyedesin. Bekleme salonu kalabalık; sıra makinesinden çıkan kâğıtta 214 yazıyor, ekranda 171.', 'p4_bakimevi'],
      [N, 'Ertesi sabah belediyedesin. Bekleme salonu kalabalık; sıra makinesinden çıkan kâğıtta 214 yazıyor, ekranda 171.', '!p4_bakimevi'],
      [N, 'Kimin başvurduğunu öğrenmek için bir dilekçe vermen lazım. Ama önce sıranı beklemen.']],
      next: 'g4ara' },

    g4ara: { set: 'resmi_daire', mood: 'resmi_daire', lines: [
      [N, 'Kırk üç kişi önünde. Salonda bakacak çok şey var.']],
      ipucu: 'Belediyede her şey bir yere yazılır: panolara, panjurlara, sıra kâğıtlarına.',
      oyun: { tur: 'ara', soru: 'Bekleme salonunda işine yarayacak bir şey var mı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tabela', ad: 'Duyuru panosu', t: 'Panoda bir ilan: “Riskli yapı itirazları on beş gün içinde. Bilirkişi ücreti peşin.” Altını biri çizmiş.' },
          { yer: 'panjur', ad: 'Vezne panjuru', t: 'Panjurun kenarına bilirkişi listesi iğnelenmiş. Bir ismin yanına kalemle “iyi adam” yazılmış.' },
          { yer: 'sira', ad: 'Bekleme sırası', t: 'Bir sıranın altında düşürülmüş bir başvuru fişi. Senin binanın adı ve bir saat: 07.40.' },
          { yer: 'islak', ad: 'Islak zemin', bos: true, t: 'Biri çayını dökmüş. Kimse silmemiş.' },
          { yer: 'zemin', ad: 'Zemin', bos: true, t: 'Mermer zeminde yüzlerce ayak izi. Hepsi aynı gişeye gidiyor.' }],
        sonucMetni: { tamam: 'Bir ilan, bir liste, bir saat. Başvuru sabahın erken saatinde yapılmış.', eksik: 'Ekranda numaran yanıyor. Gişeye koşuyorsun.' } },
      choices: [
        { t: 'Salonda ipuçlarını buldun.', to: 'd6c', sonuc: 'tamam', set: 'g4_liste_tam', adim: 'p4_mektup.belediye' },
        { t: 'Numaran geldi.', to: 'd6c', set: 'g4_liste_eksik' }] },

    d6c: { set: 'resmi_daire', mood: 'resmi_daire', lines: [
      [N, 'Ekranda numaran yanarken yanındaki yaşlı kadın koluna dokunuyor. Elinde bir form var; gözlüğünü evde unutmuş, “Ada, parsel” yazan kutuları göremiyor.'],
      [N, 'Kadının numarası seninkinden bir sonraki. Gişedeki memur ikinizin de numarasını ikinci kez okuyor.'],
      [N, 'Kadın formu sana uzatıyor. Elleri titriyor; kâğıdın köşesi buruşmuş.']],
      ipucu: 'Memur salonu izliyor. Ne yaptığın, gişede ona nasıl görüneceğini değiştirebilir.',
      choices: [
        { t: 'Formu birlikte doldurun, sonra ikiniz gişeye gidin.', to: 'd7', set: 'p4_teyze_yardim' },
        { t: '“Bir dakika, teyze.” Önce gişeye koş.', to: 'd7', set: 'p4_teyze_sonra' }] },

    d7: { set: 'resmi_daire', mood: 'resmi_daire', on: ['memur'], delil: 'dilekce', lines: [
      [N, 'Memur formu sana geri verirken teyzeye çay getirtiyor. “Formu siz doldurdunuz, gördüm” diyor. “Oturun.”', 'p4_teyze_yardim'],
      [N, 'Memur arkandaki kadına bakıp iç çekiyor. “Önce siz” diyor sana, sesi kuru.', 'p4_teyze_sonra'],
      ['memur', 'Başvuranın adını veremem. Kanun. Ama size bunu söyleyebilirim: başvuru fırtınanın ertesi sabahı yedi kırkta yapılmış. Elden. Bütün bina için.'],
      ['memur', 'Ekinde bir fotoğraf var. Bodrumun dibinden çekilmiş bir kolon. Fotoğrafı çeken kişi bodruma girebilen biri.'],
      [N, 'Fırtınanın ertesi sabahı yedi kırk. Gece bodrumun penceresinde bir el feneri görmüştün. Bodrumun anahtarı üç kişide; Hüsnü Efendi öyle demişti.', 'g4_liste_tam'],
      [N, 'Festival sabahı merdivende kayan o plastik dosya aklına geliyor: antetli bir köşe, bir kere ıslanıp kurumuş kâğıtlar.', 'p3_bayram_dosya'],
      ['memur', 'Bir şey daha. Başvuran malik. Kiracı değil. Bunu söylediğimi kimseye söylemeyin.'],
      ['memur', 'Teyzeye yardım ettiniz, ben de bir şey söyleyeyim. Form önce kurşun kalemle doldurulmuş, sonra üstünden mürekkeple geçilmiş. Eski usul biri.', 'p4_teyze_yardim']],
      ipucu: 'Memur kuralı biraz esnetti. Ona nasıl karşılık verdiğin, bir dahaki sefere ne kadar yardım edeceğini belirler.',
      choices: [
        { t: '“Teşekkür ederim. Kimse duymadı.”', to: 'd8', set: 'memur_guldu' },
        { t: '“Malik mi? O zaman adını da söyleyin!”', to: 'd8', set: 'memur_kizdi' }] },

    d8: { set: 'sokak', mood: 'gece', on: ['deniz', 'husnu'], lines: [
      [N, 'Akşam lodos çıkıyor. Sokak bir tünel gibi uğulduyor; ipin üstündeki makaralar ciyak ciyak bağırıyor.'],
      [N, 'Pencerene vardığında makaran yerinden çıkmış, pervazda sallanıyor. Bir rüzgârla ip kopuyor ve sarı mandal sokağın ortasına uçuyor.'],
      [N, 'Aşağıda Telve’nin kapısı açılıyor. Deniz havada dönen mandalı tek eliyle yakalıyor ve yukarı bakıyor.'],
      ['deniz', 'Yakaladım! Bu mandal yere düşmez. Bütün sokak bilir bunu.'],
      ['husnu', 'Makara pas. İp çürük. Ben yarın bağlarım, kalın bir halatla. Ya da Aras bağlasın, ipin öbür ucu onun.']],
      ipucu: 'İpi kimin bağladığı, bundan sonra o ipte ne gidip geleceğini belirler.',
      choices: [
        { t: 'Mandalı Deniz’den al, Aras’a götür: “Birlikte bağlayalım.”', to: 'd8a', set: 'ip_aras', guven: { aras: +1 } },
        { t: 'Hüsnü Efendi’ye bırak. Kalın halatla bağlasın.', to: 'd8a', set: 'ip_husnu' },
        { t: 'Mandal Deniz’de kalsın. “Sende dursun bir süre.”', to: 'd8a', set: 'ip_kopuk', guven: { deniz: +1 } }] },

    d8a: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Lodos Telve’nin tentesini bir yelken gibi şişiriyor. Festival günü Paşa’nın sarkıttığı köşe yırtılmış; bez her rüzgârda cama vuruyor.', 'p3_pasa_sen'],
      [N, 'Lodos Telve’nin tentesini bir yelken gibi şişiriyor. Köşesinden yırtılmış bez her rüzgârda cama vuruyor.', '!p3_pasa_sen'],
      ['deniz', 'On bir yıllık tente. Bu gece giderse yarın sabah kahveye yağmur yağar.'],
      [N, 'Deniz tentenin kolunu çevirmeye çalışıyor ama kol sıkışmış. Saçları yüzüne yapışıyor, elleri kayıyor.'],
      ['deniz', 'Bırakayım mı? Belki giderse yenisini alırım. Hiç değilse adını doğru yazarlar.']],
      ipucu: 'Deniz yardım istemez ama kolu tek başına çeviremiyor. Ne yaptığın, Telve’nin yarınki hâlini değiştirir.',
      choices: [
        { t: 'Kolun öbür ucuna asıl, birlikte çevirin.', to: 'd8b', set: 'p4_tente_yardim', guven: { deniz: +1 } },
        { t: 'Hüsnü Efendi’nin kapısını çal, ipini getirsin.', to: 'd8b', set: 'p4_tente_husnu' },
        { t: '“Bırak gitsin. Yenisini birlikte seçeriz.”', to: 'd8b', set: 'p4_tente_birak', guven: { deniz: +1 } }] },

    d8b: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Tente gıcırdayarak toplanıyor. Deniz kolu bırakıp avuçlarına bakıyor, sonra sana; ikinizin de elleri pas içinde.', 'p4_tente_yardim'],
      [N, 'Hüsnü Efendi pijamasıyla gelip tenteyi cama bir iple bağlıyor. Sabaha kadar her rüzgârda bir kere tık ediyor.', 'p4_tente_husnu'],
      [N, 'Bir rüzgârla tente kolundan kurtulup sokağın ortasına iniyor. Deniz arkasından bakıp gülüyor; uzun zamandır ilk kez.', 'p4_tente_birak'],
      [N, 'Sokağın ucuna kadar koşup Aras’la ipi kalın düğümle bağlıyorsunuz. Aras düğümü üç kere çekip deniyor; parmakları soğuktan kızarmış.', 'ip_aras'],
      [N, 'Eve girerken bodrumun penceresi lodosla açılıp kapanıyor. Her çarpışta çatlak cam biraz daha zangırdıyor.'],
      [N, 'Pencereyi kapatmak için eğildiğinde iç pervazda bir şey parlıyor: kırmızı bir kurdeleye bağlı, eski, uzun bir anahtar. Islak.'],
      [N, 'Hüsnü Efendi bodrumun anahtarı üç kişide demişti. Bu hangisi?']],
      ipucu: 'Bir anahtar buldun. Kime verdiğin, bu binada kimin neyi sakladığını sonra görmeni değiştirir.',
      choices: [
        { t: 'Anahtarı cebine koy.', to: 'g4aras', set: 'p4_anahtar_sende' },
        { t: 'Kapıcı dairesinin kapısındaki çiviye as.', to: 'g4aras', set: 'p4_anahtar_husnu', guven: { nermin: +1 } },
        { t: 'Nermin Hanım’ın posta kutusuna at. Bakalım kime soracak.', to: 'g4aras', set: 'p4_anahtar_nermin' }] },

    g4aras: { set: 'apartman', mood: 'gece', on: ['aras'], lines: [
      [N, 'Gece yarısı telefonun titriyor. Aras yazıyor; ip olmadığı için ilk kez telefondan.']],
      ipucu: 'Aras ip olmadan konuşmayı bilmiyor. Ona nasıl yazdığın, bir sonraki işaretini belirler.',
      oyun: { tur: 'sohbet', kim: 'aras', soru: 'Aras yazıyor.', akis: [
        ['aras', 'ip koptu. tuhaf. on yedi yıldır ilk kez'],
        ['aras', 'mandalı deniz yakalamış. hep o yakalar zaten', 'ip_kopuk'],
        ['aras', 'dairemin satışı dondu. şerh var. ne gidebiliyorum ne kalabiliyorum'],
        { secenek: [
          { t: 'O zaman kal.', y: 1, cevap: [['aras', 'kalmak için bir sebep lazım'], ['aras', 'belki vardır']] },
          { t: 'Deden ne diyor?', y: 0, cevap: [['aras', 'dedem her gece nermin diye uyuyor']] },
          { t: 'Sana bir şey söylemeyeceğim.', y: -1, cevap: [['aras', 'tamam']] }] },
        ['aras', 'yeni bir işaret. ip yokken'],
        ['aras', 'lamba bir kere yanarsa: bekle demek'],
        { secenek: [
          { t: 'Üç kere yanarsa?', y: 1, cevap: [['aras', 'iyi geceler'], ['aras', 'ya da gel. sen seç']] },
          { t: 'Anladım.', y: 0 }] }],
        sonucMetni: { iyi: 'Karşıda lamba bir kere yanıp sönüyor. Bekle.', orta: 'Karşıda lamba sönüyor.', kotu: 'Aras çevrimdışı oluyor.' } },
      choices: [
        { t: 'Aras’la yazıştın.', to: 'd9', sonuc: 'iyi', set: 'aras_kal', adim: 'p4_mektup.aras', guven: { aras: +1 } },
        { t: 'Aras’la kısa yazıştın.', to: 'd9', set: 'aras_sitem' }] },

    d9: { set: 'apartman', mood: 'gece', son: true, on: ['ege'], lines: [
      [N, 'Merdivende bir bavul tekerleği takırdıyor. Kapını aralayıp bakıyorsun: Ege, iki numaranın kapısında, anahtarı kilide sokuyor.'],
      ['ege', 'Şirket iki numarayı geçen ay aldı. Dairenin bana kalacağını bu sabah söylediler. Bundan sonra burada oturacağım. Komşuyuz.'],
      ['ege', 'Dün gece ölçtüğümüz duvarı yazdım. On iki santim. Bunu bilirkişiye ben götüreceğim.', 'p4_ege_olcum'],
      [N, 'Telefonun titriyor. Aras: “Toplantı bitti. Dedem seni sordu. Gelmedin dedim, ‘Gelir’ dedi.”', 'p4_bakimevi_yok'],
      [N, 'Ege kapıyı açmadan önce sana dönüyor. Mektuplar elinde.', 'k4_mektup_ege'],
      [N, 'Ege kapıyı açmadan önce sana dönüyor. “Mektupları okudun mu?” diye soruyor. Başını sallıyorsun. Ege başka bir şey sormadan içeri giriyor.', 'k4_mektup_ac'],
      [N, 'Kapı kapanıyor. Bodrumun kapısının altından ince bir ışık sızıyor; biri bu saatte aşağıda.'],
      [N, 'Elini cebine atıyorsun. Kırmızı kurdeleli anahtar hâlâ orada. Aşağıdaki kim olursa olsun, bu anahtar olmadan girmiş.', 'p4_anahtar_sende'],
      [N, 'Kapıcı dairesinin çivisi boş. Kırmızı kurdeleli anahtarı biri almış.', 'p4_anahtar_husnu'],
      [N, 'Nermin Hanım’ın posta kutusunun kapağı aralık. İçi boş.', 'p4_anahtar_nermin']],
      gelecek: 'Kasım geliyor. Bodrumda tebeşirle işaretlenmiş bir çatlak, bir banka reklamı ve kırılan bir kalça.' }
  }
};
