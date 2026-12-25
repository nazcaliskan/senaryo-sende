import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 6: "Beş Milyonluk Kedi"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Çarşamba: avukat Selim Bey ve sigorta poliçesi, Levent'te sigorta şirketi, asansörde eksper, Can'ın "İzmir" hikâyesi,
// Lara'nın bulduğu Gulf Pets ilanı, barınakta Dr. Ali'nin karantina planı, yalıda akşam yemeği, kırk maddenin yırtıldığı gece.
// Mekânlar: avukat_burosu, ofis (gündüz, gergin), sokak, kafe, sariyer_barinak/safak, vapur/gece, yali/gece.
// Büyük kararlar: k6_gulf_ifsa / k6_gulf_sessiz (f1d, süreli), k6_para_hazir / k6_para_yok (g6sofra).
// Sonraki bölümlerin okuduğu küçük bayraklar: g6_odeme_dondu, g6_plan_dogru, gece_ali / gece_tolga / gece_begum.

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Pire Necmi’ye söz verdin: adı geçmeyecek. Sana her şeyi anlattı.', 'k5_necmi_anlas'],
    ['Pire Necmi’nin ifadesini Tolga aldı. Necmi sana küs.', 'k5_necmi_tolga'],
    ['Can’ın arabasından beyaz bir tüy aldın.', 'k5_tuy_al'],
    ['Can’ın arabasındaki tüyün fotoğrafını Tolga’ya gönderdin.', 'k5_tuy_foto'],
    ['Kar’ın fotoğrafını “Sultan döndü” diye paylaştın. Kaçıranlar inanmadı.', 'paylasim_kar'],
    ['Necmi: Sultan’ı pazar gecesi iki yabancı tarttı, pazartesi bir tekne Anadolu yakasına götürdü.']],
  gorevler: [
    { id: 'k6_sigorta', ad: 'Beş milyonluk kedi', alt: 'Can neden fidyeyle yetinmiyor? Paranın izini sür.',
      adimlar: [{ id: 'police', ad: 'Poliçeyi bul' }, { id: 'odeme', ad: 'Ödemeyi durdur' }, { id: 'plan', ad: 'Dr. Ali’yle planı kur' }], gerek: 2,
      odul: { guven: { begum: +1 }, not: 'Begüm Hanım sana daha çok güveniyor · ipucu: kalın bir sis düdüğü yalnızca bir fenerde öter.' } }],
  nodes: {
    g6soguk: { set: 'ofis', mood: 'gergin', soguk: true, lines: [
      [N, 'Bir asansör yirmi sekizinci kattan aşağı iniyor. İçinde bir eksper, Begüm Hanım ve sen varsınız.'],
      [N, 'Eksper telefonunda bir ses kaydı açıyor. Önce kalın, uzun bir sis düdüğü, sonra metal bir sürgü, en son iki heceli bir miyav: mi, yav.'],
      [N, 'Begüm Hanım asansörün aynasına tutunuyor.'],
      [N, 'Bu kaydı duymadan önce bir avukatın dosyasında bir yeğenin imzasını görmen gerekecek.']],
      next: 'f0' },

    f0: { set: 'avukat_burosu', bolum: 'Bölüm 6 · Beş Milyonluk Kedi', on: ['begum'], lines: [
      [N, 'Sabah dokuz, Nişantaşı. Mermer, deri koltuklar ve derin bir sessizlik. Begüm Hanım’ın kırk yıllık avukatı Selim Bey seksenlerinde; gözlüğü zincirli, çorapları tek renk, bordo.'],
      [N, 'Selim Bey kalın bir dosyayı masaya bırakıp gözlüğünü takıyor.'],
      [N, '“İki hafta önce” diyor, “Sultan Mahmut adına beş milyonluk bir hayat ve kaçırılma sigortası yapılmış. Lehdar sizsiniz Begüm Hanım. Başvuruyu yapan da imzalayan da yeğeniniz Can, sizin eski vekâletinizle.”'],
      ['begum', 'Benim vekâletimle mi? O vekâleti on yıl önce kolyem için vermiştim. Hâlâ geçerli mi?'],
      [N, 'Selim Bey başını sallıyor. Sigortada bir madde var: kaçırılan hayvan yetmiş iki saat içinde bulunmazsa şirket ödüyor.'],
      ['begum', 'Biliyordum. Kayıttaki o saat… Bilmek istemiyordum, o kadar.', 'k4_begum_gercek'],
      ['begum', 'Can mı? Benim Can’ım mı? Selim, sen yanlış okuyorsun. Gözlüğünü sil.', 'k4_begum_soz']],
      ipucu: 'Bir kâğıdın kopyası, bir gün bir kapıyı açar.',
      choices: [
        { t: '“Selim Bey, bir kopyasını alabilir miyim? Vekâletnameyle birlikte.”', to: 'f0b', set: 'sigorta_kopya', guven: { begum: +1 }, delil: 'sigorta', adim: 'k6_sigorta.police' },
        { t: '“Sigorta şirketine gidelim. Ödeme talebi yapılmış mı?”', to: 'f0b', set: 'sigorta_sor', guven: { tolga: +1 }, delil: 'sigorta', adim: 'k6_sigorta.police' }] },

    f0b: { set: 'avukat_burosu', on: ['begum'], lines: [
      [N, 'Selim Bey fotokopi makinesine kendisi gidiyor. Makine gıcırdıyor. İki kopyadan birini sana uzatıyor. “Avukat değilsin” diyor, “ama bu kâğıdı bir avukat gibi sakla.”', 'sigorta_kopya'],
      [N, 'Selim Bey telefonu açıp sigorta şirketini arıyor, yarım dakika dinleyip kapatıyor. “Talep dün yapılmış” diyor. “Yarın akşam ödeniyor.”', 'sigorta_sor'],
      [N, 'Begüm Hanım çantasını kucağına bastırıyor. “Levent” diyor. “Hemen.”'],
      [N, 'Selim Bey kapıya kadar geliyor. Bordo çorabının birini sana gösterir gibi bacak bacak üstüne atıyor, sonra kapıyı açıyor.'],
      ['begum', 'Selim tek renk çorap giyer. Kırk yıldır. Hayatında bir kere bile karıştırmadı. Bir kere de ben karıştırsam ne olur?']],
      next: 'f0c' },

    f0c: { set: 'ofis', on: ['begum'], lines: [
      [N, 'Levent’te yirmi sekizinci kattaki sigorta şirketinde müdür kravatını düzeltip ekranına bakıyor.'],
      [N, '“Talep usule uygun” diyor. “Yetmiş iki saat dolunca sistem kendi öder. Elimde bir şüphe belgesi olmadan durduramam.”'],
      ['begum', 'Bir şüphe belgesi mi? Ben kendim bir şüpheyim. Bakın bana.'],
      [N, 'Müdür gülümsemeye çalışıyor ama ekranından gözünü ayırmıyor. Ona bir şey göstermen lazım.']],
      next: 'g6kanit' },

    g6kanit: { set: 'ofis', on: ['begum'], lines: [
      [N, 'Müdür bekliyor, Begüm Hanım bekliyor. Çantandaki her şeyi aklından geçiriyorsun.']],
      ipucu: 'Bir sigortacıyı ikna eden şey bir duygu değil, iki tarihin aynı olmasıdır.',
      oyun: { tur: 'kanit', kim: 'begum', soru: 'Müdüre ne gösteriyorsun?', esyalar: [
        { id: 'saat', ad: 'Mesajlardaki saatler', t: 'Fidye notunun yetmiş iki saati ile poliçenin yetmiş iki saati aynı dakikada bitiyor.', sonuc: 'dogru', tepki: 'Müdür iki tarihi alt alta yazıyor. Kalemi duruyor.' },
        { id: 'police', delil: 'sigorta', sonuc: 'dogru', tepki: 'Müdür imzaya bakıyor, sonra başvuru tarihine. “Kaçırılmadan iki hafta önce” diyor alçak sesle.' },
        { id: 'tuy', delil: 'tuy', sonuc: 'dogru', tepki: 'Müdür tüye bakıp yutkunuyor. “Lehdarın yeğeninin arabasında mı?” diyor.' },
        { id: 'tasma', ad: 'Sultan’ın altın tasması', t: 'Begüm Hanım’ın çantasından çıkan altın, taşlı tasma.', sonuc: 'yanlis', tepki: 'Müdür tasmaya bakıyor. “Bu sigortalı mı?” diye soruyor. Begüm Hanım tasmayı hemen geri alıyor.' },
        { id: 'kar', ad: 'Kar’ın fotoğrafı', t: 'Barınaktaki Sultan benzeri.', sonuc: 'komik', tepki: 'Müdür fotoğrafa uzun uzun bakıyor. “Kedi bulunmuş o zaman?” diyor. “Hayır” diyorsun. Kimse gülmüyor.' }] },
      choices: [
        { t: 'Ödeme incelemeye alındı.', to: 'f0c2', sonuc: 'dogru', set: 'g6_odeme_dondu', guven: { begum: +1 }, adim: 'k6_sigorta.odeme' },
        { t: 'Ödeme saati işlemeye devam ediyor.', to: 'f0c2', set: 'g6_odeme_acik' }] },

    f0c2: { set: 'ofis', on: ['begum'], lines: [
      [N, 'Müdür ekranında bir kutucuğu işaretliyor; kutu griye dönüyor. Begüm Hanım ne olduğunu anlamıyor ama gri olmasından hoşlanıyor.', 'g6_odeme_dondu'],
      [N, 'Müdürün ekranında bir sayaç işliyor: otuz bir saat, on dört dakika. Begüm Hanım sayaca bakmamak için pencereden dışarı bakıyor.', 'g6_odeme_acik'],
      [N, 'Begüm Hanım çantasını koluna takıp kalkıyor. “Asansör” diyor. “Bu binada her şey yavaş.”']],
      next: 'f0d' },

    f0d: { set: 'ofis', mood: 'gergin', on: ['begum'], lines: [
      [N, 'Asansörde kısa boylu, gözlüklü, elinde şerit metre olan bir adam size katılıyor: şirketin eksperi. Kapı kapanınca etrafına bakıyor, kamera yok.'],
      [N, 'Eksper sesini alçaltıp telefonunu uzatıyor. Can’ın hasar talebine eklediği bir ses kaydı: “Kedinin kaçırıldığı yerden kanıt” diye.'],
      [N, 'Önce kalın, uzun bir sis düdüğü. Sonra metal bir kapının sürgüsü. En son iki heceli bir miyav: mi, yav.'],
      [N, '“Ben Kilyosluyum” diyor eksper. “O düdüğü bilirim. Rumelifeneri’ninki ince öter. Bu kalın. Bu Anadolu Feneri.”'],
      ['begum', 'Onun sesi. Sultan böyle miyavlar. Bütün kediler tek heceli, o iki heceli.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Yaşıyor demek.', y: 1, guven: { begum: +1 }, cevap: 'Yaşıyor. Yaşıyor.' }, { t: '(elini tut)', y: 1, cevap: 'Bırakma. Asansör bitene kadar bırakma.' }, { t: 'Kayıt eski olabilir.', y: -1, cevap: 'Söyleme. Söyleme bunu.' }] }],
      next: 'f0e' },

    f0e: { set: 'ofis', mood: 'gergin', on: ['begum'], lines: [
      [N, 'Asansör zemin katta duruyor. Eksper kapı açılmadan düğmeye basıp kapıyı kapalı tutuyor.'],
      [N, '“Bu kaydı size dinlettiğimi kimse bilmemeli” diyor. “Dosya benim değil, müdürün. Üç çocuğum var, biri üniversitede.”'],
      [N, 'Şerit metreyi iki eliyle sıkıyor. Gözlüğünün arkasında gözleri kapıya kayıyor. Asansörün düğmesinin üstündeki parmağı beyazlamış.'],
      [N, 'Begüm Hanım ona bir şey söylemek için ağzını açıyor, sonra kapatıyor. Kırk yıldır kimseye “Lütfen” dememiş; şimdi de diyemiyor.'],
      [N, '“Kayıt dosyada duruyor. Kaybolmaz. Ama benim adım bir yerde geçerse ben kaybolurum.”']],
      ipucu: 'Bir tanık seni korkarak yardım etti. Onu nasıl koruyacağın, yarın onun yerine kimin konuşacağını belirler.',
      choices: [
        { t: '“Adınız hiçbir yerde geçmeyecek. Söz.”', to: 'f0y', set: 'f0_eksper_soz' },
        { t: '“Tolga’ya sadece adınızı vereceğim. Tanık olarak korur sizi.”', to: 'f0y', set: 'f0_eksper_tolga' },
        { t: 'Kaydı kendi telefonuna gönderttir, sonra bir şey söylemeden in.', to: 'f0y', set: 'f0_eksper_kayit' }] },

    f0y: { set: 'sokak', on: ['begum'], lines: [
      [N, 'Levent’ten çıkınca Begüm Hanım yürümek istiyor. Topuklularıyla, Nişantaşı’na kadar, kırk dakika.'],
      [N, 'Bir pastanenin önünde telefonu bip ediyor. “can.b.official bir hikâye paylaştı.” Begüm Hanım ekranı sana uzatıyor. “Bunu nasıl açıyorum?”'],
      [N, 'Hikâyede Can bir şezlongda, elinde kokteyl. Altında “İzmir’de güzel bir gün” yazıyor. Arka planda, kumun ucunda bir tabelanın yarısı görünüyor: “…lyos Kumsal Büfe.”']],
      ipucu: 'Bir teyzeye yeğeninin yalanını göstermek ile bir polise göstermek aynı şey değil.',
      choices: [
        { t: 'Ekran görüntüsünü al, Tolga’ya gönder. Begüm Hanım’a “Güzel” de.', to: 'f0z', set: 'kilyos_tolga', guven: { tolga: +1 } },
        { t: 'Gözlüğünü çantasından çıkarıp ona ver. “Kendiniz bakın.”', to: 'f0z', set: 'kilyos_begum', guven: { begum: +1 } }] },

    f0z: { set: 'sokak', on: ['begum'], lines: [
      [N, 'İki dakika sonra Tolga’dan cevap geliyor: “Kilyos 3 numaralı şamandıra. Plaj kayıtlarına bakıyorum. Hapşu.” Mesajla hapşıran tek polis.', 'kilyos_tolga'],
      [N, 'Begüm Hanım gözlüğünü takıyor, ekranı yaklaştırıyor, tabelayı okuyor. Uzun bir süre bir şey demiyor.', 'kilyos_begum'],
      ['begum', 'İzmir. On yaşında da İzmir derdi. Bahçede saklanır, “İzmir’deyim” derdi.', 'kilyos_begum'],
      [N, 'Begüm Hanım bir pet shop’un vitrininde duruyor. İçeride altın, taşlı, kadife tasmalar var. Gözü en alt raftaki sade, kırmızı, deri bir tasmaya takılıyor.'],
      ['begum', 'Ona hep pahalısını aldım. Belki o hiç istemedi. Şunu alalım. Döndüğünde bunu takarız.'],
      [N, 'Kasiyer tasmayı paketlerken Begüm Hanım ilk kez fiyatını sormuyor.']],
      next: 'f0w' },

    f0w: { set: 'sokak', on: ['begum'], lines: [
      [N, 'Pet shop’un yanındaki küçük çorapçının vitrininde yüzlerce çorap asılı: çizgili, puantiyeli, üstünde kedi resmi olanlar.'],
      ['begum', 'Selim kırk yıldır tek renk giyer. Bordo. Bir kere de hayatında karışık bir çorap giysin istiyorum. Bugün bize iyilik yaptı.'],
      [N, 'Begüm Hanım vitrine eğiliyor, eldivenli parmağıyla camda üç çiftin üstüne dokunuyor. Sonra sana bakıyor.'],
      [N, 'Çorapçı kadın tezgâhın arkasından kalkıyor, Begüm Hanım’ı tanıyınca gözlüklerini çıkarıp siliyor. “Sultan’ın annesi” diye fısıldıyor. “Bizim dükkâna.”'],
      ['begum', 'Sen seç. Ben seçersem yine bordo alırım, biliyorum.']],
      ipucu: 'Bir çift çorap kırk yıllık bir alışkanlığı bozabilir. Ya da bozmayabilir; o da bir cevap.',
      choices: [
        { t: 'Üstünde kedi patisi olan, rengârenk bir çift.', to: 'f1', set: 'f0_corap_kedi' },
        { t: 'Bir teki bordo, bir teki lacivert.', to: 'f1', set: 'f0_corap_tek' },
        { t: 'Bordo. “Selim Bey böyle mutlu.”', to: 'f1', set: 'f0_corap_bordo' }] },

    f1: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Öğlen pembe kafede Lara’nın gözleri şiş; ağlamış. Lady Fıstık kucağında, yüzü sana dönük.'],
      ['lara', 'Gece uyumadım. Bütün evcil hayvan ilan sitelerini taradım. Yabancıları da.'],
      [N, 'Telefonunu masaya bırakıyor. Ekranda Arapça ve İngilizce bir ilan: “Beyaz Van. Tek göz mavi, tek göz kehribar. Ünlü. DXB teslim.” Altında bir kod: ANF-04.'],
      ['lara', 'İlanı veren Gulf Pets. Fotoğraf Sultan’ın kendi hesabından, geçen bahardan. Manolyalı olan.'],
      [N, 'Lara’nın sesi titriyor ama gözleri kuru.'],
      ['lara', 'Ben Sultan’ı hiç sevmedim. Ama kimse bir kediyi kargo gibi satamaz.']],
      ipucu: 'Bir rakibe teşekkür etmek bazen bir savaşı bitirir.',
      choices: [
        { t: '“Sağ ol Lara. Sultan dönünce ilk fotoğrafı Fıstık’la çekeceğiz.”', to: 'f1b', set: 'lara_baris', guven: { takip: +2 } },
        { t: '“Bunu neden şimdi söylüyorsun? Gece arasaydın.”', to: 'f1b', set: 'lara_kavga', guven: { takip: -1 } }] },

    f1b: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Lara ağlarken gülüyor, Lady Fıstık’ı yüzüne kaldırıyor. “Duydun mu? Sultan’la fotoğraf. Sekiz yıllık rekabet bitti.” Fıstık tıslıyor.', 'lara_baris'],
      [N, 'Lara bir saniye sana bakıyor, sonra telefonunu alıp çantasına koyuyor. “Gece aradım” diyor. “Açmadın.”', 'lara_kavga'],
      [N, 'Lara’nın arabasıyla sahil yolundan Sarıyer’e dönüyorsunuz: Bebek, Arnavutköy, Rumelihisarı. Boğaz sağında parlıyor.']],
      next: 'f1d' },

    f1d: { set: 'sokak', on: ['lara'], sure: 10, lines: [
      [N, 'Rumelihisarı’nda trafik kilitleniyor. Lara bir elini direksiyondan çekip telefonunu kaldırıyor. Gulf Pets’in ilanının ekran görüntüsü açık.'],
      ['lara', 'Sekiz yüz bin kişi var bende. Paylaşırsam bir saatte bütün Türkiye görür. Bu adamlar korkar.'],
      [N, 'Parmağı “paylaş” düğmesinin üstünde duruyor. Korkan adamlar ise kaçar.']],
      ipucu: 'Bir sırrı herkese söylemek kaçıranları korkutur; saklamak onları izlemeni sağlar.',
      choices: [
        { t: '“Paylaş. Herkes görsün.”', to: 'f1e', set: 'k6_gulf_ifsa', guven: { takip: +2, tolga: -1 },
          buyuk: 'Gulf Pets’in ilanını Lara’yla bütün Türkiye’ye gösterdin.' },
        { t: '“Paylaşma. Bilmediğimizi sansınlar. İzi kaybetmeyelim.”', to: 'f1e', set: 'k6_gulf_sessiz', guven: { tolga: +1 },
          buyuk: 'Gulf Pets’in ilanını sakladın; izini sessizce sürdün.' },
        { t: 'Bir şey deme. Yola bak.', to: 'f1e', set: ['k6_gulf_sessiz', 'g6_lara_kendi'], varsayilan: true,
          buyuk: 'Lara paylaşmak üzereydi; sen susup yola baktın.' }] },

    f1e: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Lara basıyor. Bir dakikada bin beğeni, beş dakikada yirmi bin. Bildirimler yağmur gibi yağıyor; on dakika sonra Gulf Pets’in sayfası kapanıyor.', 'k6_gulf_ifsa'],
      [N, 'Yarım saat içinde bir haber sitesi manşet atıyor: “SULTAN SATILIK MI?” Can’ın hesabı silinmiş.', 'k6_gulf_ifsa'],
      [N, 'Lara parmağını çekiyor. Telefonu karanlık ekranıyla kucağına bırakıyor. “Peki” diyor. “Ama ANF-04 ne demek, onu bulacağız.”', 'k6_gulf_sessiz'],
      [N, 'Lara bir süre sana bakıyor, sonra kendisi karar veriyor ve telefonunu kapatıyor. “Sen susunca ben de susarım” diyor. “Bir kere.”', 'g6_lara_kendi'],
      [N, 'Telefonun çalıyor. Fikriye Teyze arabanın hoparlörüne bağlanıyor: “Evladım, gruptan Saadet Hanım Yeniköy’de beyaz bir kedi gördü!”'],
      [N, 'Yeniköy’deki kedi bir Ankara kedisi çıkıyor; iki gözü de yeşil. Lara arabada ağlıyor, bu sefer kendine.'],
      ['lara', 'Sana bir şey itiraf edeyim mi? Fıstık’ın ilk yüz bin takipçisini satın aldım. Herkes alıyordu. Sultan’ınki gerçekti, ben kıskandım.'],
      ['lara', 'Kimse bilmiyor. Bilsinler mi sence?']],
      ipucu: 'Bir sırrı tutmak birini korur; açıklamak onu özgür bırakabilir.',
      choices: [
        { t: '“Sende kalsın. Önemli olan şimdi ne yaptığın.”', to: 'f2', set: 'lara_sir_tut', guven: { takip: +1 } },
        { t: '“Söyle. Bu gece herkes dürüst olsun.”', to: 'f2', set: 'lara_sir_ac', guven: { takip: +1 } }] },

    f2: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Lara gözlerini silip burnunu çekiyor. “Teşekkür ederim” diyor. “Kimseye söylemedim, bir tek sana.” Seni barınağın kapısında bırakıyor.', 'lara_sir_tut'],
      [N, 'Lara arabada bir video kaydedip paylaşıyor: “Ben de yalan söyledim.” Bir saatte takipçisi düşüyor, sonra iki katına çıkıyor. Seni barınağın kapısında bırakıyor.', 'lara_sir_ac'],
      [N, 'Akşamüstü barınakta Ali kafeslerin arasında. Ona eksperin kaydını dinletiyorsun: sis düdüğü, sürgü, iki heceli miyav.'],
      ['ali', 'O sürgüyü tanıyorum. Anadolu Feneri’nde eski bir karantina binası var, otuzlarda yapılmış. Stajımı orada yaptım. Kapıları metal, sürgülü.'],
      ['ali', 'Bina kapalı görünür ama arkasında bir iskele var. Gemiden indirilen hayvanları oraya alırlardı. Kaçakçılar için mükemmel.'],
      [N, 'Kodu söylüyorsun: ANF-04. Ali önce anlamıyor, sonra yüzü değişiyor.', 'k6_gulf_sessiz'],
      ['ali', 'ANF. Anadolu Feneri. Dördüncü kafes. Karantinada kafesler numaralı.', 'k6_gulf_sessiz'],
      [N, 'Ali bir karton kutuyu yırtıp arkasına kalemle kötü bir harita çiziyor: kayalar, bina, iskele, bir kapı.']],
      next: 'g6sira' },

    g6sira: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      ['ali', 'Planı sen yaz. Ben hep kediden başlarım. Kediden başlanmaz.'],
      [N, 'Ali kalemi sana veriyor.']],
      ipucu: 'Önce yaklaş, sonra sessizce aç, sonra içeri gir. Kediyi en son, çipini okuttuktan sonra al.',
      oyun: { tur: 'sira', soru: 'Karantina planını sırala.', hata: 3, kartlar: [
        'Kayalıktan yürüyerek yaklaş', 'Sürgüyü yağla', 'Kapıyı sessizce aç', 'Çipi okut, doğru kedi mi bak', 'Havluya sar, çıkar'],
        sonucMetni: { dogru: 'Ali kartonu katlayıp önlüğünün cebine koyuyor. “Bu planı ben yapsam kedi bizi kurtarırdı” diyor.', yanlis: 'Ali okları siliyor, yeniden çiziyor. Karton griye dönüyor.' } },
      choices: [
        { t: 'Planı doğru kurdun.', to: 'f2b', sonuc: 'dogru', set: 'g6_plan_dogru', guven: { ali: +1 }, adim: 'k6_sigorta.plan' },
        { t: 'Plan karıştı.', to: 'f2b', set: 'g6_plan_karisik' }] },

    f2b: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Ali önlüğünün cebine bir çip okuyucu, bir kutu mama ve bir havlu koyuyor. “Kedi kurtarma çantası” diyor. “Her zaman hazır.”'],
      ['ali', 'Bir şey diyeceğim. Bu iş bitince sen buradan gidiyorsun, değil mi? Yalı, bakıcılık, başka bir şehir, başka bir kedi.'],
      [N, 'Ali cevabını beklemeden Kaptan’ın kafesini açıyor ve üç bacaklı köpeği kucağına alıyor; Kaptan’ı alan aile ertesi gün geri getirmiş, çocuk ağlamış.'],
      ['ali', 'Bazıları geri gelir. Ben de buna alıştım. Yine de sorayım dedim.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Belki gitmem.', y: 1, ifade: 'gulumse', guven: { ali: +1 }, cevap: 'Belki. Ben de belki derim, sonra kalırım.' }, { t: '(Kaptan’ı sev)', y: 0 }, { t: 'Önce Sultan.', y: -1, cevap: 'Tabii. Önce Sultan.' }] }],
      next: 'f2x' },

    f2x: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Barınaktan Sarıyer’e, oradan son vapurla yalıya dönüyorsun. Güvertede beş kişi var: bir balıkçı, iki öğrenci, bir teyze ve sen.'],
      [N, 'Karşı kıyıda, Anadolu Feneri’nin olduğu yerde, karanlığın içinde kırmızı bir ışık yanıp sönüyor.'],
      [N, 'Teyze yanına oturup telefonunu gösteriyor: Fikriye Teyze’nin grubu. “Bakıcı sensin, değil mi?” diyor. “Bu gece iki yüz kişi senin için dua ediyor.”'],
      [N, 'Çantasından iğneli, mavi bir nazar boncuğu çıkarıyor; ortasına küçük bir kedi patisi işlenmiş. “Kızlardan biri yaptı” diyor. “Kedinin üstüne takılacak. O bulunana kadar sen tak.”'],
      [N, 'Eksperden mesaj geliyor, tek satır: “Kaydı sildirmediniz, değil mi?” Ellerinin titrediği yazısından belli.', 'f0_eksper_soz'],
      [N, 'Tolga’dan mesaj geliyor: “Eksperin adını tanık listesine gizli koydum. Korkmasın. Adamın sesi telefonda bile titriyordu.”', 'f0_eksper_tolga'],
      [N, 'Telefonunda eksperin kaydı duruyor. Bir kez daha dinliyorsun: kalın düdük, sürgü, mi, yav. Artık bu kayıt sende de var.', 'f0_eksper_kayit']],
      ipucu: 'Bir nazar boncuğu bir şeyi korumaz belki. Ama kime takıldığı, iki yüz teyzeye kimin için dua ettiklerini söyler.',
      choices: [
        { t: 'Boncuğu montunun yakasına tak.', to: 'f2z', set: 'f2_nazar_sen' },
        { t: '“Begüm Hanım’a götüreyim. Onun daha çok ihtiyacı var.”', to: 'f2z', set: 'f2_nazar_begum' },
        { t: 'Boncuğu Sultan’ın yeni kırmızı tasmasına iliştir.', to: 'f2z', set: 'f2_nazar_tasma' }] },

    f2z: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      [N, 'Yalının salonunda Begüm Hanım’ın telefonu çalıyor. Ekranda kalpli bir ad var: “Canım.” Üç çalış, dört. Begüm Hanım hoparlörü açıyor.'],
      ['can', 'Teyzeciğim, İzmir’deyim, çok güzel burası. Bir şey diyeceğim, ufak bir para lazım. Ufak. Yarına kadar.'],
      ['can', 'Bir de sigortadan saçma bir yazı geldi. İnceleme diyorlar. Sen bir şey mi dedin?', 'g6_odeme_dondu'],
      ['can', 'Bir de Sultan meselesi. Polis yok, değil mi? Bak, polis olursa çok kötü olur. Benim için değil, kedi için.', 'g6_odeme_acik'],
      [N, 'Begüm Hanım telefonu dizine bırakıp sana bakıyor. Ne diyeceğini senden bekliyor.']],
      ipucu: 'Can’a bildiğini söylemek onu ürkütür; susmak onu rahatlatır.',
      choices: [
        { t: 'Başını salla: “Söyleyin. Bildiğinizi söyleyin.”', to: 'f2v', set: 'can_uyarildi', guven: { begum: +1 } },
        { t: 'Başını iki yana salla. “Bir şey demeyin.”', to: 'f2v', set: 'can_habersiz', guven: { tolga: +1 } }] },

    f2v: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      ['begum', 'Can. Kilyos’taki şezlongun güzel mi? Üç numaralı şamandıranın yanındaki?', 'can_uyarildi'],
      [N, 'Hattın öbür ucunda uzun bir sessizlik oluyor. Sonra telefon kapanıyor. Begüm Hanım ekrana bakıp gülüyor, gözleri dolu.', 'can_uyarildi'],
      ['begum', 'Para yok Can. Kendin kazan. Hadi, iyi geceler.', 'can_habersiz'],
      [N, 'Can bir şey diyecek oluyor ama Begüm Hanım telefonu kapatıyor. Sonra elleri titreyerek telefonu ters çeviriyor.', 'can_habersiz'],
      [N, 'Kapıdan Nihat Bey giriyor. Arkasından mendilini burnuna bastırmış Tolga.']],
      next: 'g6sofra' },

    g6sofra: { set: 'yali', mood: 'gece', on: ['begum', 'tolga', 'nihat'], lines: [
      [N, 'Uzun masada üç tabak var. Tolga içeri girmek istemedi; Begüm Hanım “Yemek yemeyen polis evimde nöbet tutamaz” dedi.'],
      [N, 'Nihat Bey çorbayı dağıtıyor. Tolga’nınkine tarçın koymuyor; Tolga fark etmiyor ama sen fark ediyorsun.'],
      ['tolga', 'Kaçıranlar yarın son kez yazacak. Parayı isteyecekler. Benim önerim: para yok, takip var.'],
      ['begum', 'Benim önerim: Sultan var, para da var. İki milyon benim için bir sezon şapka.'],
      ['nihat', 'Hanımefendi, şapka kutusu… Kutuyu ben hazırlarım, isterseniz.'],
      [N, 'Herkes kaşığını bırakıp sana bakıyor. Kararı sana bıraktılar.']],
      ipucu: 'Parayı hazırlamak Can’a bir kapı açar; hazırlamamak Sultan’a bir risk.',
      choices: [
        { t: '“Parayı hazırlayın. Ama çantayı ben taşırım.”', to: 'g6sofra2', set: 'k6_para_hazir', guven: { begum: +1 },
          buyuk: 'Fidye parasını hazırlattın; çantayı sen taşıyacaksın.' },
        { t: '“Tolga haklı. Para yok, takip var.”', to: 'g6sofra2', set: 'k6_para_yok', guven: { tolga: +1, begum: -1 },
          buyuk: 'Fidyeyi ödememeye karar verdin; takip var.' }] },

    g6sofra2: { set: 'yali', mood: 'gece', on: ['begum', 'tolga', 'nihat'], lines: [
      [N, 'Begüm Hanım Nihat Bey’e dönüyor. “Bankayı ara” diyor. “Sabah ilk iş. Çantayı da sen seç. Çirkin olsun.”', 'k6_para_hazir'],
      ['tolga', 'Tamam. Ama çanta senin omzunda olursa ben bir adım arkanda olurum. Söz.', 'k6_para_hazir'],
      [N, 'Begüm Hanım kaşığını tabağa bırakıyor. “Polis haklıysa bir kere de polis haklı olsun” diyor. “Bir kere.”', 'k6_para_yok'],
      ['tolga', 'Teşekkür ederim. Bir de çorba için. Tarçın yoktu, değil mi?', 'k6_para_yok'],
      [N, 'Nihat Bey başını eğiyor. “Tarçına alerjiniz var efendim. Dün mendilinizden anladım.”']],
      next: 'f2m' },

    f2m: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Yemekten sonra mutfakta Nihat Bey bulaşıkları elde yıkıyor. Makine var ama kullanmıyor; kırk yıldır kullanmamış.'],
      [N, 'Kurulamak için havluyu alıyorsun. Bir süre ikiniz de konuşmuyorsunuz; yalnızca tabakların sesi.'],
      ['nihat', 'Bir şey rica edebilir miyim? Sultan Bey’i bulursanız… bana ilk siz söyler misiniz? Hanımefendiden önce değil. Ama kimseden sonra da değil.'],
      [N, 'Elleri köpüklü suyun içinde duruyor. Sana bakmıyor.']],
      ipucu: 'Bir söz, kimin önce bileceğini belirler.',
      choices: [
        { t: '“Söz Nihat Bey. İlk siz duyacaksınız.”', to: 'f3', set: 'nihat_ilk', guven: { nihat: +1 } },
        { t: '“İlk Begüm Hanım duymalı. Kusura bakmayın.”', to: 'f3', set: 'nihat_ikinci', guven: { begum: +1 } }] },

    f3: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Gece. Begüm Hanım salonda, önünde çerçevesinden çıkardığı kırk maddelik liste. Yüksek sesle okuyor, madde madde.'],
      ['begum', 'Madde kırk: Sultan Bey yalıdan çıkmaz, hiçbir koşulda. Yedi yıl. Bir gün bile bahçeye çıkmadı.'],
      ['begum', 'Ben onu korudum sandım. Hapsetmişim.'],
      [N, 'Kâğıdı ikiye yırtıyor, sonra dörde, sonra sekize. Parçalar halıya düşüyor.'],
      [N, 'Nihat Bey parçaları tek tek topluyor. Birini avucunda tutuyor; kendi el yazısıyla eklediği madde on yedi, Mozart.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Korudunuz.', y: 1, guven: { begum: +1 }, cevap: 'Bilmiyorum artık.' }, { t: '(parçaları topla)', y: 0 }, { t: 'Belki biraz.', y: -1, guven: { begum: -1 }, cevap: 'Biraz değil. Çok.' }] }],
      next: 'g6gece' },

    g6gece: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Gece yarısı herkes bir yerde. Barınakta bir veteriner nöbette, kapının önündeki arabada bir komiser yardımcısı, yukarıda yırtılmış bir listenin başında bir kadın.'],
      [N, 'Telefonuna üç mesaj düşüyor. Ali: “Nöbetteyim, çay var.” Tolga: “Kapıdayım. Kahve yok.” Begüm Hanım’ın kapısının altından da ışık sızıyor.'],
      [N, 'Yukarıdan Begüm Hanım sana bir fotoğraf iletiyor; Selim Bey göndermiş. Masasının altında iki ayak, rengârenk, kedi patili çoraplar. Altında: “Kırk yılda bir.” Begüm Hanım üç gülen surat eklemiş.', 'f0_corap_kedi'],
      [N, 'Yukarıdan Begüm Hanım sana bir fotoğraf iletiyor; Selim Bey göndermiş. İki ayak, bir teki bordo, bir teki lacivert. Altında: “Sekreterim bayıldı. Ben de az kalsın.”', 'f0_corap_tek'],
      [N, 'Yukarıdan Begüm Hanım sana Selim Bey’in mesajını iletiyor: “Bordo için teşekkürler. Siz beni tanırsınız.” Altına kendisi yazmış: “Tanıyoruz. Kırk yıldır.”', 'f0_corap_bordo'],
      [N, 'Bu gece nerede olacaksın?']],
      ipucu: 'Bir gecenin nerede geçtiği, bir hikâyenin kiminle biteceğini belirleyebilir.',
      choices: [
        { t: 'Barınağa git. Ali’nin nöbetine, bir termos çayla.', to: 'f3b', set: 'gece_ali', guven: { ali: +2 } },
        { t: 'Kapının önündeki arabaya in. Tolga’ya bir kahve götür.', to: 'f3b', set: 'gece_tolga', guven: { tolga: +2 } },
        { t: 'Yukarı çık, Begüm Hanım’ın kapısını çal.', to: 'f3b', set: 'gece_begum', guven: { begum: +2 } }] },

    f3b: { set: 'yali', mood: 'gece', son: true, on: ['nihat'], lines: [
      [N, 'Ali bir kafesin önünde yere oturmuş, kucağında uyuyan bir köpek var. Termosu açıyorsun; Ali başını omzuna yaslıyor. “Yarın gelirim” diyor. “Nereye olursa.”', 'gece_ali'],
      [N, 'Tolga arabanın camını indiriyor, kahveyi alıyor, bir yudum içip “Tarçınsız” diyor. Sonra gece boyunca hiç hapşırmadan yanında oturuyor.', 'gece_tolga'],
      [N, 'Begüm Hanım kapıyı açıyor, makyajsız, saçları dağınık. Seni içeri alıp Sultan’ın bebeklik fotoğraflarını gösteriyor. Sabaha kadar hiçbiri “Sultan” demiyor; hep “o”.', 'gece_begum'],
      [N, 'Montunun yakasındaki mavi boncuk gece boyunca bir kez bile düşmüyor. Sabah Fikriye Teyze’nin grubunda bir fotoğrafı dönüyor: “Bakıcı taktı!”', 'f2_nazar_sen'],
      [N, 'Begüm Hanım boncuğu gecelik cebine iliştirmiş. Kırk maddelik listenin yırtık parçalarının yanında, komodinde duruyor.', 'f2_nazar_begum'],
      [N, 'Salonda, Sultan’ın boş yatağının üstünde yeni kırmızı tasma duruyor. Tokasının yanında küçük, mavi bir boncuk sallanıyor.', 'f2_nazar_tasma'],
      [N, 'Sabaha karşı beşte yalının iskelesinden kürek sesleri geliyor. Nihat Bey’in odasının kapısı aralık, yatağı yapılmamış.']],
      gelecek: 'Güzellik yarışması: Harbiye’de bir kedi şovu, kızıl bir peruk, bir yeğen, Dubai’den bir alıcı ve sabaha karşı kuzeye kürek çeken bir uşak.' }
  }
};
