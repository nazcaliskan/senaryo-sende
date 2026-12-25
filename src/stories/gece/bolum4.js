import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 4: "Yabancının İzi"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// İkinci haftanın ilk günü: basamaktaki yabancı iz ve dehliz, Tayfun'un gelişi ve teklifi, tapuda 1951 şerhi (satış 15 Kasım
// sabahına, yalıda notere kaldı), Nermin'in odasındaki demir kapak ("Halamın kapısı"), kutunun çift dibindeki 1971 notu,
// Feride'nin sofrası ve annesinin Çengelköy kutusu (L. 1969), Kerem'in annesinin tatlısı.
// Bitiş: Nermin salondayken bahçenin altından aceleci yirmi bir vuruş ve keski sesi (`son: true`).
// Mekânlar: mahzen, yali, resmi_daire, kuzguncuk_oda, iskele.
// Büyük kararlar: k4_tayfun_al / k4_tayfun_ret / k4_tayfun_oyun (d2, Tayfun'un parası),
//   k4_not_nermin / k4_not_salih / k4_not_sakla (d6, çift dipteki not).
// Okunanlar: k1_soz_alay, k2_mektup_kerem, k3_sir_*, k3_tapu_*.

export const bolum4 = { start: 'g4soguk',
  onceki: [
    ['Nermin’e sırrını saklayacağına söz verdin.', 'k3_sir_tut'],
    ['Nermin’e Feride’yi getireceğini söyledin.', 'k3_sir_feride'],
    ['Nermin’e saklanmayı bırakmasını söyledin.', 'k3_sir_cik'],
    ['Kerem’e ev sahibinin yaşadığını söyledin.', 'k3_tapu_dur'],
    ['Tapuyu arayıp sahte bir itirazla imzayı geciktirdin.', 'k3_tapu_oyala'],
    ['İmza sabahı Nermin otuz yıl sonra ilk kez salona çıktı.'],
    ['Herkes yukarıdayken biri üçüncü basamağa bastı. Yokuşta siyah bir araba durdu.']],
  gorevler: [
    { id: 'g4_iz', ad: 'Yabancının izi', alt: 'Biri dehlizden girip üçüncü basamağa bastı. Ev satılmadan önce kim olduğunu bul.',
      adimlar: [{ id: 'iz', ad: 'İzi incele' }, { id: 'serh', ad: 'Tapudaki eski kaydı gör' }, { id: 'kutu', ad: 'Kutunun dibine bak' },
        { id: 'kutu2', ad: 'Feride’nin annesinin kutusunu aç' }, { id: 'kapak', ad: 'Nermin’in odasındaki kapağı sor' }], gerek: 3,
      odul: { not: 'İpucu: bu evde kızlar üçüncü basamağa basmaz. Basan biri bu evin kızı değil.' } }],
  nodes: {
  g4soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısı. Nermin salonda, piyanonun yanında, senden iki adım ötede duruyor.'],
    [N, 'Yine de aşağıdan yirmi bir vuruş geliyor. Bu kez aralar eşit değil.'],
    [N, 'Nermin’in yüzündeki ifadeyi hiç unutmayacaksın.']],
    next: 'd1' },

  d1: { set: 'mahzen', mood: 'gergin', bolum: 'Bölüm 4 · Yabancının İzi', on: ['salih', 'nermin'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Hemen, hadi.', y: 1, cevap: 'Üçüncüye dikkat.' }, { t: '(kapıyı tut)', y: 0 }, { t: 'Kim bu adam?', y: -1, cevap: 'Sonra. Önce o.' }] }],
    lines: [
    [N, 'Pazartesi sabahı, saat altı. Yokuştaki siyah arabanın kapısı kapanıyor; ayak sesleri bahçe kapısına doğru geliyor.'],
    [N, 'Salih Nermin’i kolundan tutmadan, yalnızca yanında yürüyerek merdivene götürüyor. Üçüncüyü atlıyorlar.'],
    ['salih', 'Aşağı. Sürgüyü çek. Ben gelmeden açma.'],
    [N, 'Sürgünün sesini duyunca üçüncü basamağa dönüyorsun. İz hâlâ orada: tuzla beyazlamış, iri bir erkek tabanı.'],
    [N, 'Ayakkabı kırk dört, kırk beş numara. Tabanı balık kılçığı desenli; bir tekne ayakkabısı. Basamağın üstünde hafif bir tıraş losyonu kokusu var.'],
    [N, 'Mavi daire yeni çizilmiş. Salih’in kutusunda yalnızca beyaz tebeşir var.'],
    [N, 'Bir hafta önce bu basamağa sen basmıştın. Bu sefer basan sen değilsin.', 'k1_basamak_bas']],
    ipucu: 'İzi kaydedersen elinde bir şey olur. Peşine düşersen bir yer bulursun. Kapatırsan zaman kazanırsın.',
    choices: [
      { t: 'İzin yanına parmağını koy, fotoğrafını çek.', to: 'd1b', set: 'izi_cekti', adim: 'g4_iz.iz', guven: { sir: +1 } },
      { t: 'Dehlize gir, kürek sesinin gittiği yere.', to: 'd1b', set: 'dehlize_girdi', adim: 'g4_iz.iz' },
      { t: 'İzi bir bezle sil. Tayfun görmesin.', to: 'd1b', set: 'izi_sildi', guven: { salih: +1 } }] },

  d1b: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Fotoğrafı çekiyorsun. Parmağının yanında iz kocaman duruyor; bu adam senden bir baş uzun olmalı.', 'izi_cekti'],
    [N, 'Mavi dairenin de fotoğrafını çekiyorsun. Daire basamağı tam ortalamış; biri ölçüp çizmiş.', 'izi_cekti'],
    [N, 'Dehlizin ağzı mahzenin öbür köşesinde, eski fıçıların arkasında. İçeri iki adım atınca ayağın ıslak bir halata takılıyor.', 'dehlize_girdi'],
    [N, 'Halat temiz kesilmiş. Taşta yeni bir motor yağı lekesi var. Dehlizin ucunda deniz şıpırdıyor; kürek sesi çoktan gitmiş.', 'dehlize_girdi'],
    [N, 'Bezle izi siliyorsun. Tuz kolay çıkmıyor, mavi tebeşir parmaklarına bulaşıyor.', 'izi_sildi'],
    [N, 'Bu mavi tanıdık. Geçen perşembe gecesi kayıkhanenin duvarında, 3,20 yazan dairenin yanında gördüğün mavi.'],
    [N, 'Yukarıda zil değil, kapı tokmağı çalıyor. Üç kere, sabırsızca.']],
    next: 'd2' },

  d2: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih', 'kerem'], soru: 'Tayfun’un teklifine ne diyeceksin?',
    tepki: [{ satir: 1, secenekler: [{ t: 'Hoş geldiniz.', y: 1, cevap: 'Hoş bulduk. Ev sizi sevmiş, belli.' }, { t: '(elini sık)', y: 0 }, { t: 'Erken geldiniz.', y: -1, cevap: 'Ben her yere erken gelirim. Huyum.' }] }],
    lines: [
    [N, 'Kapıda kır saçlı, deve tüyü paltolu bir adam duruyor. Elinde gümüş bir çakmak; açıp kapatıyor ama hiç yakmıyor.'],
    ['tayfun', 'Siz {ad} olmalısınız. Bir hafta evime göz kulak oldunuz. Teşekkür ederim. Tayfun Sabuncuzade.'],
    [N, 'Arkasında Kerem, dosyalarıyla. Yüzü bembeyaz.'],
    ['tayfun', 'İmza ertelendi. Tapuda bir şerh çıktı, 1951’den. Bizim avukat “bir haftada kaldırırız” diyor. Satış on dört kasım akşamı, burada, noterle.'],
    ['kerem', 'Tayfun Bey, belki iki hafta ertelesek...', 'k3_tapu_dur'],
    ['tayfun', 'Bir avukat aramış tapuyu. Nermin Hanım’ın vekiliymiş. Otuz yıldır kayıp birinin vekili. İlginç bir ülkeyiz.', 'k3_tapu_oyala'],
    [N, 'Salonda dolaşıyor, piyanonun kapağını parmağının ucuyla kaldırıp bırakıyor.'],
    ['tayfun', 'Bir hafta daha kalın. Mahzene kilit taktırıyorum, anahtarın biri sizde. Gece bir şey duyarsanız bana haber verin. Zarfın içinde iki haftalık ücret var.']],
    ipucu: 'Bu zarf yalnızca para değil. Kimin bekçisi olacağını soruyor.',
    choices: [
      { t: 'Zarfı al: “Kalırım. Haber veririm.”', to: 'd2b', set: 'k4_tayfun_al', guven: { salih: -1, nermin: -1 },
        buyuk: 'Tayfun’un parasını aldın. Artık onun bekçisisin.' },
      { t: 'Zarfı geri it: “Ben Salih Usta’nın yanında kalırım. Paranız sizde kalsın.”', to: 'd2b', set: 'k4_tayfun_ret', guven: { salih: +1 },
        buyuk: 'Tayfun’un parasını geri çevirdin.' },
      { t: 'Zarfı al ama ona tek kelime söylemeyeceğini aklına yaz.', to: 'd2b', set: 'k4_tayfun_oyun', guven: { sir: +1 },
        buyuk: 'Tayfun’un parasını aldın ama ona çalışmayacaksın.' }] },

  d2b: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih', 'kerem'], lines: [
    ['tayfun', 'Güzel. Anlaştık. Bekçinin kulağı kapıda olur, değil mi Salih Usta?', 'k4_tayfun_al'],
    [N, 'Salih başını kaldırmıyor. Kapı pervazına tutunan eli bembeyaz.', 'k4_tayfun_al'],
    ['tayfun', 'Salih Usta’nın yanında. Peki. O zaman kilidin anahtarı yalnızca bende kalır.', 'k4_tayfun_ret'],
    [N, 'Salih bir şey söylemiyor ama sırtı biraz dikleşiyor.', 'k4_tayfun_ret'],
    ['tayfun', 'Güzel. Para herkesin dilini çözer. Sizinkini de çözer, görürsünüz.', 'k4_tayfun_oyun'],
    [N, 'Zarfı cebine koyarken Salih’e bakıyorsun. Salih bakışını yakalıyor; bir şey anlıyor mu, belli değil.', 'k4_tayfun_oyun'],
    ['tayfun', 'Bu arada mahzende kedi varmış. Babam söylerdi. Gece yirmi bir kere miyavlarmış. Ben inanmam.'],
    [N, 'Çakmağını kapatıp cebine koyuyor. Yirmi biri nereden biliyor?']],
    next: 'g4tayfun' },
  // Eklenen sahne (gizem): basamaktaki iz Tayfun'un mu?
  g4tayfun: { set: 'yali', mood: 'gergin', on: ['tayfun'], soru: 'Tayfun’un neyine bakacaksın?', lines: [
    [N, 'Tayfun paltosunu çıkarıp sandalyenin arkasına asıyor. Basamaktaki iz aklında: kırk dört, kırk beş numara, tıraş losyonu.'],
    [N, 'Tayfun senden kısa. Ayakları da küçük görünüyor; parlak, bağcıklı, şehir ayakkabıları.'],
    [N, 'Paltosunu düzeltmek için yanına bir adım atsan kokusunu alırsın. Eğilsen tabanını görürsün.']],
    ipucu: 'Bir iz bir adamı gösterir. Ama hangi adamı?',
    choices: [
      { t: 'Yere düşen peçeteyi almak için eğil, tabanına bak.', to: 'g4tayfun2', set: 'g4_taban' },
      { t: 'Paltoyu askıya sen as, kokuyu al.', to: 'g4tayfun2', set: 'g4_koku' }] },
  g4tayfun2: { set: 'yali', mood: 'gergin', on: ['tayfun'], lines: [
    [N, 'Ayakkabıların tabanı düz ve deri; balık kılçığı yok. Kırk bir numara, belki kırk iki. Basamağa basan bu ayak değil.', 'g4_taban'],
    [N, 'Paltoda pahalı, ağır bir parfüm var, tütünle karışık. Basamağın üstündeki o hafif losyon kokusu değil.', 'g4_koku'],
    [N, 'Tayfun senin baktığını fark ediyor. Çakmağını açıp kapatırken gülümsüyor; neye baktığını bilmeden.'],
    [N, 'Basamağa basan adam bu değil. Ama bu adam, basan adamı tanıyor olabilir.']],
    next: 'd2c' },

  d2c: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Salih Usta bilir.', y: 1, cevap: 'Bilir. Bilmediği şey yok. Söylemediği çok.' }, { t: '(Salih’e bak)', y: 0 }, { t: 'Siz söyleyin.', y: -1, cevap: 'Ben mi? Ben o gece Ankara’daydım. Çocuktum.' }] }],
    lines: [
    [N, 'Tayfun pencerenin önüne geçip bahçeye bakıyor. Gözü kuru havuzda, sonra kayıkhanede.'],
    ['tayfun', 'Salih Usta, o gece kayıkhanenin kapısını kim açık bıraktı? Hep merak ederim.'],
    [N, 'Salih cevap vermiyor. Elindeki tepsi örtüsünü katlıyor, açıyor, yeniden katlıyor.'],
    ['tayfun', 'Babam Necdet hiç bağırmazdı, biliyor musunuz? Bu evde herkes bağırırdı, o bağırmazdı. Bağırmayan adamdan korkulur.'],
    ['tayfun', 'Babam üç yıl önce öldü. Kâğıtlarını karıştırırken bu evin bir sürü hikâyesini öğrendim. Kedi, yirmi bir, kızlar. Hepsi masal.'],
    [N, 'Çakmağın kapağı açılıp kapanıyor. Tık, tık.'],
    ['salih', 'Masalsa niye bu kadar merak ediyorsunuz, Tayfun Bey?']],
    ipucu: 'Salih ilk kez birine karşı çıktı. Onun yanında mı duracaksın, aranızda mı?',
    choices: [
      { t: 'Salih’in yanına geç, sus.', to: 'd2d', set: 'salih_yaninda4', guven: { salih: +1 } },
      { t: 'Araya gir: “Tayfun Bey, tapuya geç kalıyoruz.”', to: 'd2d', set: 'araya_girdi', guven: { kerem: +1 } },
      { t: 'Tayfun’a sor: “Babanız size başka ne anlattı?”', to: 'd2d', set: 'tayfunu_yokla', guven: { sir: +1 } }] },

  d2d: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih', 'kerem'], lines: [
    [N, 'Salih’in yanına geçiyorsun. Tayfun ikinize birden bakıyor, gülümsüyor.', 'salih_yaninda4'],
    ['tayfun', 'Bekçiler birbirini kollar. Anlıyorum.', 'salih_yaninda4'],
    ['kerem', 'Evet, evet. Tapu. Saat on bir. Memur bekletmez.', 'araya_girdi'],
    [N, 'Kerem’in sesi biraz fazla yüksek çıkıyor. Tayfun onu süzüyor, sonra paltosunu ilikliyor.', 'araya_girdi'],
    ['tayfun', 'Başka ne mi? Bu evin bir kâğıdı varmış. Kızlarla ilgili. Babam onu bütün ömrü boyunca aradı.', 'tayfunu_yokla'],
    [N, 'Söyler söylemez pişman oluyor; yüzü bir an kapanıyor. “Masal” diye ekliyor.', 'tayfunu_yokla'],
    [N, 'Tayfun kapıdan çıkarken mahzen kapısının önünde duruyor. Islak bir iz arıyor gibi yere bakıyor.'],
    [N, 'Salih arkasından kapıyı kapatıyor. Kendi eliyle, yavaşça.']],
    next: 'd3' },

  d3: { set: 'resmi_daire', bolum: 'Tapu', on: ['kerem'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Kim yazmış?', y: 1, cevap: 'Bir kadın. Saadet Hanım. Bak.' }, { t: '(eğil, oku)', y: 0 }, { t: 'Bana ne şerhten.', y: -1, cevap: 'Sana ne değil. Hepimize ne.' }] }],
    lines: [
    [N, 'Öğlen Kerem seni tapu müdürlüğüne götürüyor. Koridor kalabalık, bekleme salonu çay ve toner kokuyor.'],
    ['kerem', 'Şerhi görmek istedim. Memur arşivden eski defteri çıkardı. Bak.'],
    [N, 'Sararmış defterde, mürekkeple: “1951. Saadet Hanım vasiyeti gereğince taşınmaz kız evlatta kalır. Erkek evlat oturur, tasarruf edemez.”'],
    [N, 'Kenarda kurşun kalemle bir not daha: “1971. Malik değişikliği talebi. Vasiyetin aslı ibraz edilmediğinden reddedildi.”'],
    ['kerem', 'Yani bu ev kızdan kıza geçiyormuş. Nermin kayıp olunca Tayfun Bey’e kaldı. Ama şerh duruyor. Vasiyetin aslı yokmuş; Tayfun Bey’in avukatı “aslı yoksa şerh kalkar” diyor.'],
    ['kerem', 'Mektubu da hatırlıyorum. Taklit imzayı. Bütün bunlar aynı evin hikâyesi.', 'k2_mektup_kerem'],
    [N, 'Koridorun ucunda Tayfun’un avukatı telefonla konuşuyor. Kerem dosyayı göğsüne bastırıyor.']],
    ipucu: 'Bu kâğıdın bir kopyası, bir avukatın ağzından bir cümle ya da Kerem’in güveni. Birini alabilirsin.',
    choices: [
      { t: 'Memurdan şerhin onaylı bir kopyasını iste.', to: 'd3b', set: 'serh_kopya', delil: 'serh', adim: 'g4_iz.serh', guven: { iz: +1 } },
      { t: 'Avukatın yanına yaklaş, telefonunu dinle.', to: 'd3b', set: 'avukat_dinle', delil: 'serh', adim: 'g4_iz.serh', guven: { sir: +1 } },
      { t: 'Kerem’i kenara çek: “Bu satış olmamalı. Biliyorsun.”', to: 'd3b', set: 'kerem_cek', delil: 'serh', guven: { kerem: +1 } }] },

  d3b: { set: 'resmi_daire', on: ['kerem'], lines: [
    [N, 'Memur söylenerek fotokopiyi çekiyor, mührü basıyor. Kâğıt hâlâ sıcak.', 'serh_kopya'],
    [N, 'Avukat sırtı sana dönük konuşuyor: “Aslı yoksa kalkar. Aslı varsa... Orhan Bey bakıyor. Evin içinde bir yerde olmalı.”', 'avukat_dinle'],
    [N, 'Orhan Bey. Alıcının mimarı. Neden bir mimar evin içinde bir kâğıt arıyor?', 'avukat_dinle'],
    ['kerem', 'Biliyorum. Ama komisyonla annem deniz görecek. Bir hafta. Bir hafta düşüneyim.', 'kerem_cek'],
    [N, 'Kerem’in gözleri doluyor, çabucak siliyor. “Toz” diyor. Tapuda toz yok.', 'kerem_cek'],
    ['kerem', 'Tayfun Bey’in mimarı yarın geliyormuş. Kayıkhaneyi görmek istiyor. Ben tutamam onu.']],
    next: 'd3c' },

  d3c: { set: 'sokak', on: ['kerem'], lines: [
    [N, 'Dönüşte Kerem’in arabasında sessizce oturuyorsunuz. Radyoda eski bir şarkı çalıyor, Kerem kapatıyor.'],
    ['kerem', 'Bu sabah salonda o kadını gördüm. Beyaz saçlı. Pencerenin önünde. Gördüm, değil mi?', 'k3_tapu_dur'],
    ['kerem', 'Bu sabah salonda birini gördüm sandım. Pencerenin önünde. Sonra yoktu. Uykusuzluk herhalde.', '!k3_tapu_dur'],
    [N, 'Bir kırmızı ışıkta duruyorsunuz. Kerem direksiyonu iki eliyle tutuyor.'],
    ['kerem', 'Babam emlakçıydı. İlk büyük satışını yapamadan öldü. Ceketi o yüzden bende.'],
    ['kerem', 'Ben bu satışı yaparsam annem denizi görecek. Yapmazsam... Yapmazsam annem yine arka sokağı görecek.'],
    [N, 'Telefonu çalıyor. Ekranda “Annem” yazıyor. Kerem açıp hoparlöre veriyor; kadın yanındaki arkadaşla konuşmak istiyor.']],
    ipucu: 'Kerem doğru olanı biliyor ama bedelini ödemekten korkuyor. Ona ne söylersen, o bedeli kimin ödeyeceği değişir.',
    choices: [
      { t: '“Annene başka bir yol buluruz. Yalan üstüne ev kurulmaz.”', to: 'd3d', set: 'kerem_yol', guven: { kerem: +1 } },
      { t: '“Sen kendi işine bak. Ben de kendi işime.”', to: 'd3d', set: 'kerem_is', guven: { kerem: -1 } },
      { t: 'Telefona eğil: “Merhaba teyze. Ben Kerem’in arkadaşıyım.”', to: 'd3d', set: 'g4_nazan' }] },

  d3d: { set: 'sokak', on: ['kerem'], lines: [
    ['kerem', 'Buluruz. Biz. Güzel kelime. Uzun zamandır kimse bana “biz” demedi.', 'kerem_yol'],
    ['kerem', 'Haklısın. Herkes kendi işine. Ben de öyle yapacağım.', 'kerem_is'],
    [N, 'Kadının sesi ince, nefesi kısa. “Kerem’e iyi bak” diyor. “Karanlıktan korkar, kimseye söylemez.” Kerem kulaklarına kadar kızarıyor.', 'g4_nazan'],
    [N, 'Kadın “Seni bir gün yemeğe beklerim” diye kapatıyor. Işık yeşile dönmüş; arkadan korna çalıyor.', 'g4_nazan'],
    [N, 'Yalının önünde bir çilingir arabası duruyor. Usta mahzen kapısına parlak, yeni bir asma kilit takıyor.'],
    [N, 'Salih kenarda duruyor. Kilit kapandığında bir şey söylemiyor; yalnızca gözlerini kapatıyor.'],
    [N, 'Çilingir kutusunu toplarken sana dönüp göz kırpıyor. Kilidin üç anahtarı varmış; Tayfun Bey iki tane saymış.'],
    [N, 'Anahtarın biri cebinde. Soğuk ve hafif.', 'k4_tayfun_al'],
    [N, 'Anahtarın biri cebinde. Bunu Tayfun’a kullanmayacaksın.', 'k4_tayfun_oyun'],
    [N, 'Anahtar sende değil. Tayfun’un cebinde.', 'k4_tayfun_ret']],
    next: 'g4anahtar' },
  // Eklenen sahne (komplikasyon): çilingirin üçüncü anahtarı.
  g4anahtar: { set: 'yali', on: ['salih'], soru: 'Üçüncü anahtarı ne yapacaksın?', lines: [
    [N, 'Çilingir üçüncü anahtarı avucuna bırakıp arabasına biniyor. Faturayı Tayfun Bey’e yollayacakmış.'],
    [N, 'Anahtar yeni, keskin dişli. Tayfun’un bilmediği tek anahtar bu.'],
    [N, 'Salih bahçe kapısında, sırtı sana dönük. Kilide değil, kayıkhaneye bakıyor.']],
    ipucu: 'Bir anahtarın kimde olduğunu bilen kişi, kapının kime açılacağına karar verir.',
    choices: [
      { t: 'Anahtarı Salih’in avucuna koy.', to: 'g4anahtar2', set: 'g4_salih_anahtar' },
      { t: 'Anahtarı çorabının içine sakla.', to: 'g4anahtar2', set: 'g4_yedek' }] },
  g4anahtar2: { set: 'yali', on: ['salih'], lines: [
    [N, 'Salih anahtarı tartıyor, cebine koymuyor. Kulübenin önündeki saksının altına gömüyor. “Tayfun Bey sayar” diyor. “Saksıyı saymaz.”', 'g4_salih_anahtar'],
    [N, 'Anahtar çorabının içinde, bileğinin kemiğine değiyor. Yürürken her adımda orada olduğunu biliyorsun.', 'g4_yedek'],
    [N, 'Akşam olurken mahzenin yeni kilidi güneşte parlıyor. Salih bir kere eliyle yokluyor, sonra kulübesine çekiliyor.'],
    [N, 'Yokuşun başında siyah araba hâlâ duruyor. Motoru çalışıyor ama içinden kimse inmiyor.']],
    next: 'd4' },

  d4: { set: 'mahzen', mood: 'gece', bolum: 'Akşam', on: ['nermin'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Bir hafta yeter.', y: 1, cevap: 'Yetmez. Ama olsun.' }, { t: '(başını salla)', y: 0 }, { t: 'Sonra ne olacak?', y: -1, cevap: 'Sonra bir hafta daha. Hep öyle oldu.' }] }],
    lines: [
    [N, 'Akşam mahzen kapısında yeni, parlak bir asma kilit var. Salih kilidi açmıyor; arka bahçeden, kayıkhanedeki demir kapıdan dolaşıyorsunuz.'],
    [N, 'Nermin’in odası bu kez farklı. Tezgâh duruyor, yün yumakları torbalara doldurulmuş.'],
    ['nermin', 'Bir hafta daha. Hep bir hafta daha. Yine de iyi. Bir hafta, bir haftadır.'],
    ['nermin', 'Sırrımı tuttun. Biliyorum. Salih söyledi; kimse gelmedi.', 'k3_sir_tut'],
    ['nermin', 'Feride’ye söyledin mi? Söyleme. Söyle. Bilmiyorum.', 'k3_sir_feride'],
    ['nermin', 'Çık dedin. İşte, çıktım. Bir sabah. Biri de hemen arkamdan girdi.', 'k3_sir_cik'],
    [N, 'Odanın köşesinde, duvarın dibinde, paslı bir demir kapak var. Üstüne bir halı örtülmüş; halı yerinden kaymış.'],
    ['nermin', 'Halamın kapısı. Babam öyle derdi. Leman halam. On yedi yaşında iskeleden düşmüş, amcam görmüş. Ben hiç tanımadım.']],
    ipucu: 'Demir kapak otuz yıldır kapalı. Nermin ona dokunulmasından hoşlanmıyor.',
    choices: [
      { t: '“Halanı anlat. Ne biliyorsan.”', to: 'd4b', set: 'lemani_sordu', adim: 'g4_iz.kapak' },
      { t: 'Kapağın kulpunu tut, çek.', to: 'd4b', set: 'kapak_dene', adim: 'g4_iz.kapak', guven: { nermin: -1 } },
      { t: 'Halıyı kapağın üstüne geri ört.', to: 'd4b', set: 'kapak_ort', guven: { nermin: +1 } }] },

  d4b: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Fotoğrafı bile yok. Salondaki boş çerçeve onunmuş, amcam kaldırtmış. Bir de babam her on dört kasımda içerdi. O gece hiç konuşmazdı.', 'lemani_sordu'],
    [N, 'Kulpu çekiyorsun. Kapak kıpırdamıyor; öbür yandan kilitli. Kapağın altından soğuk, eski bir hava geliyor.', 'kapak_dene'],
    ['nermin', 'Bırak. Ben de denedim. Öbür yanda ne olduğunu bilmek istemiyorum.', 'kapak_dene'],
    [N, 'Halıyı düzeltiyorsun. Nermin bir süre halıya bakıyor, sonra ellerini dizlerine koyup oturuyor.', 'kapak_ort'],
    ['nermin', 'Sağ ol. Bazı kapılar kapalı durunca daha iyi uyuyorum.', 'kapak_ort'],
    ['nermin', 'Kutuya bakar mısın? Üçüncü basamaktakine. Bu sabah adam ona bastı. Kâğıtlarıma bir şey oldu mu, bilmek istiyorum.']],
    next: 'd5' },

  d5: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Üçüncü basamağın kapağını kaldırıyorsun. Lokum kutusu yerinde, kâğıtlar yerinde. Ama kutu yamuk oturuyor.'],
    [N, 'Kutuyu çıkarınca dibinin tıkırdadığını fark ediyorsun. İki katlı bir dip bu.'],
    [N, 'Çakının ucuyla alt tahtayı kaldırıyorsun. Altında katlanmış, kenarları ufalanmış bir kâğıt var. Kurşun kalem, eski bir el.'],
    [N, '“İsmail, gidiyorum. Senet sarnıçta. Kızlara basamağı öğret. L.”'],
    [N, 'İsmail, Salih’in babası. L, Leman. Ve bir “senet”. Tapudaki şerhin aslı olabilir mi?']],
    ipucu: 'Bu notu kime götürürsen, sonraki günlerde o seninle birlikte arayacak.',
    choices: [
      { t: 'Notu Nermin’e götür. Halasının yazısı.', to: 'd6', set: 'k4_not_nermin', delil: 'l_notu', adim: 'g4_iz.kutu', guven: { iz: +1, nermin: +1 },
        buyuk: 'Leman’ın notunu Nermin’e verdin.' },
      { t: 'Notu Salih’e götür. Babasının adı yazıyor.', to: 'd6', set: 'k4_not_salih', delil: 'l_notu', adim: 'g4_iz.kutu', guven: { iz: +1, salih: +1 },
        buyuk: 'Leman’ın notunu Salih’e verdin.' },
      { t: 'Notu kimseye gösterme. Cebine koy.', to: 'd6', set: 'k4_not_sakla', delil: 'l_notu', adim: 'g4_iz.kutu', guven: { iz: +1 },
        buyuk: 'Leman’ın notunu kendine sakladın.' }] },

  d6: { set: 'mahzen', mood: 'gece', on: ['nermin?k4_not_nermin', 'salih?k4_not_salih'], lines: [
    [N, 'Nermin notu mumun yanına tutuyor. Parmağı L harfinin üstünde duruyor.', 'k4_not_nermin'],
    ['nermin', 'Halam. Düşmemiş. Gitmiş. “Gidiyorum” yazmış, düşen insan yazmaz.', 'k4_not_nermin'],
    ['nermin', 'Kızlara basamağı öğret. Biz o kızlarız. Ben basamıyorum çünkü babam... Belki halam da basamıyordu.', 'k4_not_nermin'],
    [N, 'Salih notu gözlüğünü takarak okuyor. İki kere. Sonra eli titriyor.', 'k4_not_salih'],
    ['salih', 'İsmail. Babam. Babam ölürken “o kızlar basmaz” demişti. Hangi kızlar diye sormamıştım.', 'k4_not_salih'],
    ['salih', 'Babamın defteri var. Kulübede, sandığın dibinde. Elli yıllık. Hiç açmadım.', 'k4_not_salih'],
    [N, 'Notu cebine koyuyorsun. Kâğıt avucunda bir yük gibi duruyor.', 'k4_not_sakla'],
    [N, 'Kimse bilmiyor. Sarnıç, senet, Leman. Bunu bilen tek canlı sensin. Bir de bu sabah basamağa basan adam, belki.', 'k4_not_sakla'],
    [N, 'Sarnıç. Bu bahçede su nereden toplanırdı? Aklına kuru havuz geliyor; ızgarası paslı, ortası kuru.']],
    next: 'd7' },

  d7: { set: 'kuzguncuk_oda', mood: 'gece', bolum: 'Gece', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Çok güzel kokuyor.', y: 1, cevap: 'Annemin tarifi. İlk kez kendim yaptım.' }, { t: '(otur)', y: 0 }, { t: 'Zahmet etmeseydin.', y: -1, cevap: 'Etmedim. Ama sen öyle san.' }] }],
    lines: [
    [N, 'Feride akşam yemeğe çağırıyor. Masada zeytinyağlı pırasa, sıcak ekmek, ortada bir tepsi irmik helvası.'],
    ['feride', 'Annem her kasım bunu yapardı. Tepsiyi bitirmeden kalkmazdık.'],
    ['feride', 'Bugün yokuşta kır saçlı, paltolu bir adam gördüm. Bahçe duvarına uzun uzun baktı. Kimdi o?'],
    ['feride', 'Nermin yaşıyor. Otuz yıl. Hâlâ inanamıyorum. Bugün pencereden ilk kez bir şey görmeden yalıya baktım.', 'k3_sir_feride'],
    ['feride', 'Sen bir şey saklıyorsun. Yüzünden okuyorum. Ama sormayacağım.', 'k3_sir_tut'],
    ['feride', 'Biri yaşıyor orada, değil mi? Sen bana söyledin, ben inanamadım.', 'k3_sir_cik'],
    [N, 'Yemekten sonra Feride annesinin odasındaki sandığa yürüyor. “Bunu sana göstereceğim” diyor. “Bir kutu var. Annem Çengelköy kutusu derdi.”']],
    next: 'g4helva' },
  // Eklenen sahne (gündelik komedi): tepsi bitmeden kalkılmaz.
  g4helva: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], soru: 'İkinci tabağı yiyecek misin?', lines: [
    [N, 'Sandığa gitmeden Feride dönüp tabağına ikinci bir kat helva koyuyor. Tepside hâlâ yarısı duruyor.'],
    ['feride', 'Kural kural. Tepsi bitmeden kalkılmaz. Annem kapıyı kilitlerdi.'],
    [N, 'Midende yer kalmadı. Feride kaşığı uzatmış, gözleri gülüyor.']],
    ipucu: 'Bazı kurallar yalnızca bir evin içinde anlam taşır.',
    choices: [
      { t: 'Kaşığı al, bitir.', to: 'g4ara', set: 'g4_helva' },
      { t: '“Yarına kalsın, Feride. Söz, gelip bitiririm.”', to: 'g4ara', set: 'g4_yarin' }] },

  // Mini oyun (ara): Feride'nin annesinin odası.
  g4ara: { set: 'kuzguncuk_oda', mood: 'gece', on: [], lines: [
    [N, 'Feride kutuyu ararken sen odaya bakıyorsun. Annesinin eşyaları otuz yıllık bir düzenle duruyor.']],
    ipucu: 'Bir kadın sırrını en çok kendi elinin değdiği yerlere saklar.',
    oyun: { tur: 'ara', soru: 'Feride’nin annesi ne saklıyormuş?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'sandik', ad: 'Ahşap raf', t: 'Ahşap rafın alt gözünde “Çengelköy” yazılı teneke bir kutu. İçinde eski bir fotoğraf: on altı yaşlarında bir kız, arkasında “L. 1969”.' },
        { yer: 'tablo', ad: 'Duvardaki tablo', t: 'Tablonun arkasına sıkıştırılmış bir kırmızı kurdele. Kurdelenin bir yeri ip izi gibi ezilmiş.' },
        { yer: 'kilim', ad: 'Kırmızı abajur', t: 'Abajurun dibinde eski bir kirkit. Sapında L harfi kazınmış.' },
        { yer: 'afis', ad: 'Lambader', bos: true, t: 'Lambaderin direğine eski bir konser bileti bantlanmış: piyano resitali, 1994. Köşesinde Feride’nin yazısı: “ben de çalacağım.”' },
        { yer: 'zemin', ad: 'Koltuk', bos: true, t: 'Koltuğun önündeki tahta gıcırdıyor. Feride “orası hep gıcırdar” diyor, “annem de oraya basmazdı”.' },
        { yer: 'kiris', ad: 'Duvar lambası', bos: true, t: 'Duvar lambasının camında annesinin parmak izleri hâlâ duruyor. Kimse silmeye kıyamamış.' }],
      sonucMetni: { tamam: 'Bir fotoğraf, bir kurdele, bir kirkit. Hepsinde aynı harf: L.', eksik: 'Feride kutuyu buldu; gerisine bakmaya vakit kalmadı.' } },
    choices: [
      { t: 'Annenin sırrının ucunu buldun.', to: 'd7b', sonuc: 'tamam', set: 'l_buldu', adim: 'g4_iz.kutu2', guven: { iz: +1 } },
      { t: 'Kutuyu Feride’yle birlikte açtın.', to: 'd7b', set: 'l_yarim' }] },

  d7b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride fotoğrafı ışığa tutuyor. Kızın yüzü Feride’nin yüzü gibi; ama kız ondan yirmi yaş genç.', 'l_buldu'],
    [N, 'Feride kutudan fotoğrafı çıkarıyor. Arkasında “L. 1969” yazıyor.', 'l_yarim'],
    ['feride', 'Annemin gençliği bu. Ama annemin adı Sevim’di. L kim?'],
    ['feride', 'Annem sol bileğinde bir iz saklardı. İnce, eski bir ip izi. Sorunca “bir kapı kapandı üstüme” derdi. Hangi kapı, hiç söylemedi.'],
    [N, 'Cebindeki notu hatırlıyorsun. L. Bir kapı. Bir sarnıç.', 'k4_not_sakla'],
    [N, 'Nermin’in odasındaki demir kapağı hatırlıyorsun. Halamın kapısı.']],
    ipucu: 'Feride’ye bir isim söylemek, ona bir anne vermek de olabilir, bir anneyi almak da.',
    choices: [
      { t: '“Leman diye birini duydun mu hiç?”', to: 'd8', set: 'feride_l', guven: { feride: +1 } },
      { t: 'Fotoğrafı sakla: “Bunu Nermin’e göstermek istiyorum.”', to: 'd8', set: 'foto_nermin', guven: { nermin: +1 } },
      { t: 'Bir şey söyleme. Feride’nin elini tut.', to: 'd8', set: 'feride_el4', guven: { feride: +1 } }] },

  d8: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem'], lines: [
    ['feride', 'Leman. Yalının kızlarından biri. Mahalle “denize düştü” der. Annem bu hikâyeyi duyunca odadan çıkardı.', 'feride_l'],
    [N, 'Feride fotoğrafı sana uzatıyor. “Götür” diyor. “Ama geri getir.”', 'foto_nermin'],
    [N, 'Feride’nin eli soğuk. Elini çekmiyor; bir süre ikiniz de fotoğrafa bakıyorsunuz.', 'feride_el4'],
    [N, 'Kapı çalıyor. Kerem, elinde bir kutu tatlıyla. Feride’yi görünce duraksıyor.'],
    ['kerem', 'Annem yolladı. Bir şey getirmeden kapıya gitme der. İrmik helvası.'],
    [N, 'Kerem bir paket daha çıkarıyor, senin adın yazılı. “Telefonda konuştunuz ya” diyor. “Annem sana ayrı yaptı.”', 'g4_nazan']],
    next: 'd8c' },

  d8c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Aynı tatlı!', y: 1, cevap: 'Aynı. Tarçın çizgisi bile.' }, { t: '(tepsilere bak)', y: 0 }, { t: 'Herkes bunu yapar.', y: -1, cevap: 'Böyle yapmaz. Çizgiler annemindir.' }] }],
    lines: [
    [N, 'Kerem’in kutusundaki helva masadaki tepsiyle aynı. Aynı biçim, üstünde aynı tarçın çizgileri.'],
    ['feride', 'Bunu annen nereden öğrendi?'],
    [N, 'İkinci tabağı zor bitirmiştin. Kutuya bakınca midene bir sızı giriyor; Feride gülmemek için dudağını ısırıyor.', 'g4_helva'],
    [N, 'Yarına bıraktığın tepsi masada duruyor. Şimdi yanında bir kutu daha var.', 'g4_yarin'],
    ['kerem', 'Gençliğinde Çengelköy’de bir komşusundan. Bir fırtına gecesi öğretmiş. Annem hep öyle anlatır.'],
    [N, 'Feride bir şey diyecek, demiyor. Tatlı kutusunu Kerem’in elinden alıp kendi tepsisinin yanına koyuyor. İkisi yan yana, aynı.'],
    ['feride', 'Annenin adı ne?'],
    ['kerem', 'Nazan. Neden?'],
    [N, 'Feride omuz silkiyor. “Hiç” diyor. Ama Kerem gidene kadar iki tepsiden gözünü ayırmıyor.']],
    route: [['k4_tayfun_ret', 'g4mesaj_k'], ['', 'g4mesaj_t']] },

  // Mini oyun (sohbet): Tayfun'un parasını aldıysan Tayfun, almadıysan Kerem yazıyor.
  g4mesaj_t: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Yalıya döndüğünde telefon titriyor. Tayfun Sabuncuzade.']],
    ipucu: 'Parasını aldığın adam şimdi karşılığını istiyor. Ona ne söylediğin, onun ne bildiğini değiştirir.',
    oyun: { tur: 'sohbet', kim: 'tayfun', soru: 'Tayfun yazıyor.', akis: [
      ['tayfun', 'İyi akşamlar. Kilit yerinde mi?'],
      { secenek: [
        { t: 'Yerinde.', y: 0, cevap: [['tayfun', 'Güzel. Ses var mı?']] },
        { t: 'Gece ses geldi. Bahçeden.', y: -1, sonuc: 'kotu', cevap: [['tayfun', 'Bahçeden. Not ettim.']] },
        { t: 'Size neden hesap vereyim?', y: 1, sonuc: 'iyi', cevap: [['tayfun', 'Çünkü zarfı aldınız.']] }] },
      ['tayfun', 'Yarın Orhan Bey geliyor. Mimarımız. Ona her yeri gösterin. Kayıkhaneyi de.'],
      { secenek: [
        { t: 'Gösteririm.', y: 0, cevap: [['tayfun', 'Teşekkür ederim.']] },
        { t: 'Kayıkhane kilitli.', y: 1, cevap: [['tayfun', 'Salih Usta’da anahtar vardır. Hep vardı.']] }] }],
      sonucMetni: { iyi: 'Tayfun “iyi geceler” yazmıyor. Mesajlar orada bitiyor.', orta: 'Tayfun bir saat sonra bir başparmak gönderiyor.', kotu: 'Tayfun: “Teşekkür ederim. Çok yardımcı oldunuz.”' } },
    choices: [
      { t: 'Tayfun’a bir şey vermedin.', to: 'd8b', sonuc: 'iyi', set: 'tayfun_bos', guven: { sir: +1 } },
      { t: 'Tayfun’a bahçedeki sesi söyledin.', to: 'd8b', sonuc: 'kotu', set: 'tayfun_bildi', guven: { nermin: -1 } },
      { t: 'Tayfun’la yazıştın.', to: 'd8b', set: 'tayfun_yazisti' }] },

  g4mesaj_k: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Yalıya döndüğünde telefon titriyor. Kerem.']],
    ipucu: 'Kerem bugün bir şeyi fark etti. Ona nasıl cevap verdiğin, yarın kimin yanında duracağını değiştirir.',
    oyun: { tur: 'sohbet', kim: 'kerem', soru: 'Kerem yazıyor.', akis: [
      ['kerem', 'tayfun bey zarfı geri çevirdiğini söyledi'],
      ['kerem', 'kızgın değil. ama sana güvenmiyor artık'],
      { secenek: [
        { t: 'Sen güveniyor musun?', y: 1, cevap: [['kerem', 'bilmiyorum. galiba evet. bu kötü bir şey mi']] },
        { t: 'Güvenmesin.', y: 0, cevap: [['kerem', 'tamam ama dikkat et']] },
        { t: 'Sana ne?', y: -1, cevap: [['kerem', 'haklısın']] }] },
      ['kerem', 'yarın orhan bey geliyor. mimar. kayıkhaneyi soruyor hep'],
      { secenek: [
        { t: 'Yanımda dur yarın.', y: 1, cevap: [['kerem', 'dururum. ışık tutarım']] },
        { t: 'Gelsin, bakalım.', y: 0, cevap: [['kerem', 'tamam']] }] }],
      sonucMetni: { iyi: 'Kerem bir fener emojisi gönderiyor.', orta: 'Kerem “iyi geceler” yazıyor.', kotu: 'Kerem çevrimdışı.' } },
    choices: [
      { t: 'Kerem’le yazıştın.', to: 'd8b', sonuc: 'iyi', set: 'kerem_yanimda', guven: { kerem: +1 } },
      { t: 'Telefonu bıraktın.', to: 'd8b', set: 'kerem_sustu4' }] },

  d8b: { set: 'yali', mood: 'gece', bolum: 'Gece yarısı', on: ['nermin'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Buradayım.', y: 1, cevap: 'Biliyorum. Bu yüzden çıktım.' }, { t: '(yanına otur)', y: 0 }, { t: 'Aşağıda daha güvenli.', y: -1, cevap: 'Aşağısı artık güvenli değil.' }] }],
    lines: [
    [N, 'Gece yarısına on dakika kala Nermin kayıkhaneden dolaşıp salona çıkıyor. Bu kez piyanonun yanına oturuyor.'],
    ['nermin', 'Bugün dokumadım. Tezgâhın başına oturamadım. Adamın ayak sesi kulağımda.'],
    [N, 'Fotoğrafı ona uzatıyorsun. Nermin fotoğrafa uzun süre bakıyor. “Bu yüzü tanıyorum” diyor. “Ama nereden?”', 'foto_nermin'],
    ['nermin', 'Halamın notu cebimde. Sarnıç. Bu bahçede sarnıç olduğunu bilmiyordum. Otuz yıl, ayağımın altında.', 'k4_not_nermin'],
    ['nermin', 'Salih babasının defterini açmış. Ağlamış. Ben otuz yıldır Salih’i ağlarken görmedim.', 'k4_not_salih'],
    ['nermin', 'Bir şey saklıyorsun. Ben de saklarım. Sorun değil. Ama elin cebinde duruyor.', 'k4_not_sakla']],
    ipucu: 'Saat on ikiye az kaldı. Onun yanında kalmak da, aşağıya bakmak da bir şey söyler.',
    choices: [
      { t: 'Nermin’in yanında kal.', to: 'd9', set: 'nermin_kal', guven: { nermin: +1 } },
      { t: 'Salih’i çağır.', to: 'd9', set: 'salih_cagir4', guven: { salih: +1 } },
      { t: 'Piyanonun teline elini koy, bekle.', to: 'd9', set: 'tele_el', guven: { sir: +1 } }] },

  d9: { set: 'yali', mood: 'gece', on: ['nermin', 'salih?salih_cagir4'], delil: 'aceleci_vurus', son: true, lines: [
    [N, 'Yanında kalıyorsun. Nermin sana bakmıyor ama nefesi yavaşlıyor.', 'nermin_kal'],
    [N, 'Salih kulübeden koşarak geliyor, kapı eşiğinde nefes nefese duruyor.', 'salih_cagir4'],
    [N, 'Elini tele koyuyorsun. Tel soğuk, gergin, hareketsiz.', 'tele_el'],
    [N, 'Saat on ikiyi vuruyor. Ve aşağıdan, yerin altından, vuruşlar başlıyor.'],
    [N, 'Mahzenden değil. Bahçenin altından. Ve aralar eşit değil; biri acele ediyor, şaşırıyor, yeniden başlıyor.'],
    ['nermin', 'Bu ben değilim. Ben buradayım.'],
    [N, 'Yirmi birinci vuruştan sonra nota çalmıyor. Onun yerine derinden, taşa vurulan bir keskinin sesi geliyor.'],
    [N, 'Nermin’in eli koluna yapışıyor. Otuz yıldır kimseye dokunmamış bir el.']],
    gelecek: 'Biri Nermin’in sesini taklit ediyor. Ve bahçenin altında bir şey kazıyor.' }
} };
