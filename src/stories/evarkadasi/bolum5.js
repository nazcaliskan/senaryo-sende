import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 5: "Kırmızı Damga"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Cuma. Noter ihtarnamesi: ihtiyaç nedeniyle 31 Aralık'ta tahliye, "4. maddeye aykırı üçüncü kişiye kullandırma". Mahalle
// gruplarında Kaan'ın kayıp ilanı. Moda'da Av. Leyla Aksoy (Umut'un kuzeni; yalnızca anlatıcı ağzından): TÜFE sınırı, ihtiyaç
// samimi olmalı, arabuluculuk dava şartı, izinsiz giriş konut dokunulmazlığı. Nevzat Bey'in anahtarlığında kırmızı ip boş.
// Gece Arka Oda: Ece'nin şarkısı. Karşı kaldırımda bir arabanın flaşı; Tolga'nın mesajı.
// Mekânlar: ev, avukat_burosu, sokak, apartman, kafe (Fincan; Arka Oda gece).
// Önceki bölümlerden okunanlar: k4_kaan_sakla / k4_kaan_aile, k4_hulya_yaz / k4_hulya_sus, k3_kira_imza / k3_kira_ret,
//   k1_ege_ortak / k1_ege_ret.
// Büyük kararlar: k5_avukat_dogru / k5_avukat_gizle (e2), k5_nevzat_anlat / k5_nevzat_sakla (e4).
// Genişletme (2026-12): g5fatura posta kutusunda üç katına çıkmış elektrik faturası (g5_fatura_goster / g5_fatura_sakla -> e4d) ·
// e4k Kaan'ın annesine taslak mesajı (g5_mesaj_gonder / g5_mesaj_bekle -> e7) · e4f Sevim Abla'nın cumartesi çift vardiyası
// (g5_vardiya_gir / _ret / _ege -> e5_r) · e2k Leyla'nın kedisi Tarçın, bir gecelik emanet
// (g5_kedi_al / g5_kedi_ret -> g5fatura, e4d).
// Mini oyunlar: g5sohbet Kaan yazıyor (sohbet) · g5kanit Saniye Teyze'ye ne gösteriyorsun (kanıt).

export const cast = {};

const G = 'bahce';

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Ece her şeyi anlattı: tıp fakültesini bıraktı, bir buçuk yıldır Gece Fırını’nda çalışıyor. Kaan onun kardeşi.'],
    ['Kaan’ı evde saklamaya karar verdin.', 'k4_kaan_sakla'],
    ['Kaan’a bir hafta verdin. Ailesi onun iyi olduğunu öğrenecek.', 'k4_kaan_aile'],
    ['Gece Hülya Hanım’a gizlice yazdın: “Kaan iyi, güvende.”', 'k4_hulya_yaz'],
    ['Ece annesine “Bende değil” dedi. Sen bu yalana dokunmadın.', 'k4_hulya_sus']],
  gorevler: [
    { id: 'e5_damga', ad: 'Kim, ne zaman, hangi anahtar', alt: 'Noterden bir ihtar geldi. Avukatın sorusu basit: bu eve kim, ne zaman, hangi anahtarla giriyor?',
      adimlar: [{ id: 'kanit', ad: 'Avukata dosyayı götür' }, { id: 'saniye', ad: 'Saniye Teyze’ye ayakkabıyı sor' }, { id: 'anahtar', ad: 'Anahtarlığa bak' },
        { id: 'kaan', ad: 'Kaan’ı yalnız bırakma' }], gerek: 3,
      odul: { guven: { nevzat: +1 }, not: 'Nevzat Bey sana daha çok güveniyor.' } }],
  nodes: {
    g5soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısına on var. Lale Apartmanı’nın karşı kaldırımında siyah bir araba duruyor, farları kapalı.'],
      [N, 'Camdan bir telefon uzanıyor. Üçüncü katın penceresine doğru tutuluyor. Bir flaş patlıyor.'],
      [N, 'Pencerenin arkasında, kanepede, gri kapüşonlu bir genç uyuyor.']],
      next: 'e0' },

    e0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 5 · Kırmızı Damga', on: ['ece', 'kaan'], lines: [
      [N, 'Sabah yedi. Noterden gelen zarfı Ece’yle mutfak masasında açıyorsunuz. Kâğıdın köşesinde kırmızı bir damga var.'],
      [N, 'İhtarname. Ev sahibinin ihtiyacı nedeniyle daire 31 Aralık’ta boşaltılacak. Altında bir madde daha: “Kiralananın sözleşmenin dördüncü maddesine aykırı olarak üçüncü kişiye kullandırılması.”'],
      ['ece', 'Üçüncü kişi. Kaan. Biliyorlar. Nasıl biliyorlar?'],
      [N, 'Ece’nin telefonuna mahalle grubundan bir kayıp ilanı düşüyor: Kaan’ın dershane fotoğrafı, “Kaan Demir, 17 yaşında, Bursa.” Altına biri yazmış: “Bu çocuk iskelede simit alıyordu.”'],
      [N, 'İlanın en altında el yazısı gibi bir not var: “Bir arkadaşından iyi olduğunu öğrendik. Kaan’ım, yalnızca eve dön.”', 'k4_hulya_yaz'],
      [N, 'Kaan kanepede doğruluyor, telefona uzanıyor. Ece telefonu hızla ters çeviriyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sakin ol, Ece.', y: 1, cevap: 'Sakinim. Sakin olmak zorundayım.' }, { t: '(ihtarı oku)', y: 0 }] }],
      next: 'e0b' },

    e0b: { set: 'ev', mood: 'safak', on: ['ece', 'kaan'], soru: 'Avukata kiminle gideceksin?', lines: [
      ['ece', '“Bir arkadaşından” mı? Hangi arkadaş? Kaan, sen mi yazdın?', 'k4_hulya_yaz'],
      ['kaan', 'Ben yazmadım. Yemin ederim. Telefonum çatıda kaldı.', 'k4_hulya_yaz'],
      [N, 'Ece bir an sana bakıyor. Sonra başını iki yana sallayıp unutmaya çalışıyor; şu an bunun zamanı yok.', 'k4_hulya_yaz'],
      [N, 'Bir haftanın üçüncü günü. Kaan hâlâ ailesine yazmadı. İlan ise çoktan herkese ulaştı.', 'k4_kaan_aile'],
      [N, 'Umut kapıda beliriyor; ihtarı duvardan duymuş. “Kuzenim avukat” diyor. “Leyla. Moda’da küçük bir büro. Bugün öğleden sonra bakabilir.”'],
      [N, 'Ece uykusuz, Kaan evden çıkamıyor; Umut ise kuzeninin yanında rahat konuşur. Biri gelecek, biri Kaan’la kalacak.']],
      ipucu: 'Avukata kiminle gittiğin, o masada hangi gerçeklerin konuşulacağını değiştirir.',
      choices: [
        { t: '“Ece, birlikte gidelim. Sözleşmede ikimizin adı var.”', to: 'e1k', set: 'avukat_ece', guven: { ece: +1 } },
        { t: '“Umut, sen gel. Kuzenin, sen konuşursun.”', to: 'e1k', set: 'avukat_umut', guven: { umut: +1 } },
        { t: '“Ben giderim. Tek başıma. Siz Kaan’la kalın.”', to: 'e1k', set: 'avukat_tek', guven: { kaan: +1 } }] },

    e1k: { set: 'ev', mood: 'safak', on: ['kaan'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Kapıdan çıkarken Kaan battaniyesini omzuna almış, koridorda duruyor. Ateşi düşmüş ama yüzü hâlâ solgun.'],
      ['kaan', 'Bir şey soracağım. Dördüncü madde. Üçüncü kişi. O benim, değil mi? Ev benim yüzümden gidiyor.'],
      [N, 'Yerdeki halının kenarını ayağıyla düzeltiyor. Cevabı biliyor gibi; yine de senden duymak istiyor.']],
      ipucu: 'Kaan kendini bir yük gibi görüyor. Ne dersen onu bu evde ya tutar ya da kapıya doğru iter.',
      choices: [
        { t: '“Senin yüzünden değil. O adam bu evi zaten otel yapacaktı.”', to: 'e2_r', set: 'kaan_rahat', guven: { kaan: +1 } },
        { t: '“Evet, madde o. Ama çözeceğiz. Sen yalnızca iyileş.”', to: 'e2_r', set: 'kaan_dogru' }] },

    e2_r: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Kaan başını sallıyor, battaniyeye biraz daha sarılıyor. “Tamam” diyor. Bu sefer inanmış gibi.', 'kaan_rahat'],
      [N, 'Kaan “Tamam” diyor ama gözü kapıda kalıyor. Arkandan kapıyı kendisi kilitliyor; bir kez.', 'kaan_dogru'],
      [N, 'Moda’da eski bir apartmanın birinci katında Av. Leyla Aksoy’un bürosu. Leyla kırkına yakın, kısa saçlı, hızlı konuşan bir kadın; masasının köşesinde turuncu bir kedi uyuyor.'],
      [N, 'Ece hiç uyumadan gelmiş. Leyla onun unlu tırnaklarına bakıyor, bir şey sormadan önüne su koyuyor.', 'avukat_ece'],
      [N, 'Umut kuzenine sarılıyor. Leyla onun kulaklığını çekip “Hâlâ mı?” diyor. Umut kızarıyor.', 'avukat_umut'],
      [N, 'Tek başınasın. Leyla bir taburedeki dosyaları kaldırınca kedi homurdanıyor. “Otur” diyor. “Umut senden bahsetti. Duvar komşusu.”', 'avukat_tek']],
      next: 'e2' },

    e2: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Leyla ihtarı okurken kaşları yavaş yavaş kalkıyor. Sonra kâğıdı masaya bırakıp parmağıyla üç yere vuruyor.'],
      [N, '“Kira artışı yasal sınırı geçemez” diyor. “İhtiyaç da samimi olmalı; bu adamın evi Fenerbahçe’de havuzlu bir sitede. Bir de önce arabuluculuk var, masaya oturmadan kimse kimseyi çıkaramaz.”'],
      ['ece', 'Ya dördüncü madde? Üçüncü kişi?', 'avukat_ece'],
      ['umut', 'Leyla, dördüncü madde ne demek tam olarak?', 'avukat_umut']],
      next: 'e2b' },

    e2b: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], soru: 'Leyla soruyor: “Evde başka biri kalıyor mu?”', lines: [
      [N, 'Leyla kalemi bırakıp sana bakıyor. “Dördüncü madde ciddi” diyor. “Evde sizden başka biri kalıyor mu? Bana doğruyu söyleyin. Yalanı mahkemede ben öğrenirsem, sizi koruyamam.”'],
      [N, 'Kedi kalkıp masanın üstünde geriniyor. Kimse konuşmuyor.'],
      [N, 'Kaan’ı anlatırsan bir avukat bilecek; Ece’nin sırrı bir dosyaya girecek. Anlatmazsan dosya eksik kalacak.']],
      ipucu: 'Avukatın her şeyi bilmesi seni korur ama sırrı büyütür. Bir şeyi saklarsan o sır ileride masada patlayabilir.',
      choices: [
        { t: '“Evet. Ece’nin on yedi yaşındaki kardeşi. Hasta, saklanıyor. Her şeyi anlatacağım.”', to: 'e2r', set: 'k5_avukat_dogru', adim: 'e5_damga.kanit',
          buyuk: 'Leyla’ya Kaan’ı anlattın. Avukatın artık her şeyi biliyor.' },
        { t: '“Hayır. Bir misafir geldi gitti, o kadar.”', to: 'e2r', set: 'k5_avukat_gizle', adim: 'e5_damga.kanit',
          buyuk: 'Leyla’dan Kaan’ı sakladın. Dosyada bir boşluk var.' }] },

    e2r: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], lines: [
      [N, 'Leyla dinliyor, not alıyor. Sonra kalemin ucunu dişliyor. “Tamam” diyor. “Bu bir misafir değil, kayıp ilanı olan bir çocuk. Ama bir çocuğu soğuktan korumak suç değil.”', 'k5_avukat_dogru'],
      [N, '“Çocuğun ailesine er geç haber verilecek” diyor. “Ben buna göre hazırlanırım. Siz de hazırlanın.”', 'k5_avukat_dogru'],
      [N, 'Leyla sana uzun uzun bakıyor. “Peki” diyor. Kalemiyle dosyaya bir soru işareti çiziyor. “Misafirse misafir.”', 'k5_avukat_gizle'],
      [N, '“Bir de ek protokol imzalamışsınız” diyor Leyla. “Otuz iki bin. Bu bizim elimizi biraz zayıflatır. Ama imzanız bir kira artışı, tahliye değil.”', 'k3_kira_imza'],
      [N, '“İmzalamamışsınız, iyi yapmışsınız” diyor Leyla. “Ama adamı kızdırmışsınız. Kızgın ev sahibi acele eder. Acele eden hata yapar.”', 'k3_kira_ret'],
      [N, 'Leyla ayağa kalkıyor. “Asıl mesele şu” diyor. “Biri sizin evinize sizin izniniz olmadan giriyorsa bu konut dokunulmazlığının ihlali. Suç.”'],
      [N, '“Bana üç şey getirin: kim, ne zaman, hangi anahtarla. Bir de ev sahibinin verdiği vekâletnameye bakın. Yeğen hangi yetkiyle imza atıyor?”']],
      next: 'e2k' },

    // Ek sahne (yan karakter): Leyla bir gece için kedisini emanet etmek istiyor. Karşılığı g5fatura ve e4d'de.
    e2k: { set: 'avukat_burosu', mood: G, on: ['ece?avukat_ece', 'umut?avukat_umut'], soru: 'Leyla’nın kedisini alacak mısın?', lines: [
      [N, 'Leyla sizi kapıya kadar geçiriyor, sonra duruyor. Gözü masadaki turuncu kedide.'],
      [N, '“Bir ricam var” diyor. “Bu gece Ankara’ya uçuyorum, sabah duruşmam var, yarın akşam dönerim. Bu kedi bir gece yalnız kalırsa perdeyi yer.”'],
      [N, '“Sizden ücret almıyorum, Umut’un hatırına. Ama Tarçın’a bir gece bakarsanız ödeşiriz.” Kedi adını duyunca kuyruğunu bir kez sallıyor.']],
      ipucu: 'Bir kedi bir avukatla aranızdaki hesabı kapatır. Evdeki birine de iyi gelebilir.',
      choices: [
        { t: '“Alırız. Evde bir hasta var, ona da iyi gelir.”', to: 'g5sohbet', set: 'g5_kedi_al' },
        { t: '“Kusura bakmayın, evde zaten yeterince misafir var.”', to: 'g5sohbet', set: 'g5_kedi_ret' }] },

    // Mini oyun (sohbet): avukattan dönerken Kaan yazıyor.
    g5sohbet: { set: 'sokak', mood: G, lines: [
      [N, 'Moda’dan yokuş aşağı yürürken telefonun titriyor. Kaan sana ilk kez yazıyor.']],
      ipucu: 'Kaan kendi ilanını gördü. Ona ne yazarsan, bu akşam kapıyı kime açacağını o belirler.',
      oyun: { tur: 'sohbet', kim: 'kaan', soru: 'Kaan evden yazıyor. Cevap ver.', akis: [
        ['kaan', 'ilanı gördüm. iskelede simit alıyormuşum. doğru. susamlı'],
        ['kaan', 'fotoğraf kötü. dershane fotoğrafı. o çocuk ben değilim artık'],
        { secenek: [
          { t: 'Değilsin. Ateşin düştü mü?', y: 1, cevap: [['kaan', 'otuz yedi sekiz. ablam iki saatte bir ölçüyor. doktor değilim diyor, ölçüyor']] },
          { t: 'İlana bakma. Kafana takma.', y: 0, cevap: [['kaan', 'bakmıyorum. ilan bana bakıyor']] },
          { t: 'Annene bir mesaj at artık.', y: -1, cevap: [['kaan', 'atacağım. bugün değil'], ['kaan', 'sen de mi babam gibisin']] }] },
        ['kaan', 'bi şey diycem. mutfaktaki saksının yerini değiştirdim. sulamak için. pardon'],
        ['kaan', 'saksının altında toprağın dairesi var. biri hep oynatıyormuş. ben ilk değilim'],
        { secenek: [
          { t: 'Kapıyı kimseye açma. Ben gelene kadar.', y: 1, cevap: [['kaan', 'açmam. söz. tık tık gelirse hiç açmam']] },
          { t: 'Saksıyı bırak, uyu.', y: 0, cevap: [['kaan', 'uyuyamıyorum. buzdolabı fa diyor']] }] }],
        sonucMetni: { iyi: 'Kaan eğri bir saksı çiziyor. Altına: “söz.”', orta: 'Kaan bir başparmak atıyor. Kaan başparmak atmaz.', kotu: 'Kaan çevrimdışı. Sonra çevrimiçi. Sonra yine dışı.' } },
      choices: [
        { t: 'Kaan’a evde yalnız olmadığını hissettirdin.', to: 'g5fatura', sonuc: 'iyi', set: 'g5_kaan_yazdi', guven: { kaan: +1 }, adim: 'e5_damga.kaan' },
        { t: 'Kaan’a sert yazdın.', to: 'g5fatura', sonuc: 'kotu', set: 'g5_kaan_kus' },
        { t: 'Kaan’a kısaca yazdın.', to: 'g5fatura', set: 'g5_kaan_kisa' }] },

    // Ek sahne (karışıklık): posta kutusunda elektrik faturası. Karşılığı e4d'de, salonda.
    g5fatura: { set: 'apartman', mood: G, on: [], soru: 'Faturayı ne yapacaksın?', lines: [
      [N, 'Tarçın taşıma çantasının içinden posta kutularına homurdanıyor.', 'g5_kedi_al'],
      [N, 'Apartmanın girişinde posta kutularının önünde duruyorsun. Altı numaranın kapağı yine aralık; kilidi zorlanmış gibi.'],
      [N, 'İçinde tek bir zarf var: elektrik faturası. Geçen ay dokuz yüz liraydı. Bu ay iki bin sekiz yüz kırk.'],
      [N, 'Çatıya çekilmiş uzatma kablosu, kamp lambası, üç hafta yanmış küçük bir ısıtıcı. Kaan’ın borç listesinde yazmayan tek kalem bu.']],
      ipucu: 'Bu borcun sahibi belli. Kime gösterdiğin, onun kendini nasıl göreceğini değiştirir.',
      choices: [
        { t: 'Faturayı akşam salondaki masaya koy. Kaan görsün.', to: 'g5kanit', set: 'g5_fatura_goster' },
        { t: 'Faturayı çantana at. Sessizce kendin öde.', to: 'g5kanit', set: 'g5_fatura_sakla' }] },

    // Mini oyun (kanıt): merdivende Saniye Teyze.
    g5kanit: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      [N, 'Merdiveni çıkarken Saniye Teyze’yi ikinci kat sahanlığında, taburesinde buluyorsun. Gözü elindeki dosyada.'],
      ['saniye', 'Elinde ne var öyle sıkı sıkı? Göster bakayım. Kırk yıldır bu merdivende ne geçtiyse bilirim.'],
      [N, 'Saniye Teyze gözlüğünü topuzundan indirip burnuna takıyor. Paşa bir basamak yukarıda oturmuş, bekliyor.']],
      ipucu: 'Saniye Teyze yüzleri değil sesleri hatırlar. Ona bir ses gösterecek bir şey ver.',
      oyun: { tur: 'kanit', kim: 'saniye', soru: 'Saniye Teyze’ye ne gösteriyorsun?',
        esyalar: [
          { id: 'makosen', delil: 'makosen', sonuc: 'dogru', tepki: 'Saniye Teyze fotoğrafa uzun bakıyor. “Sivri burun. Topukta demir. Bu ayakkabı salı sabahları bu merdivende tık tık eder.”' },
          { id: 'koku', delil: 'koku', sonuc: 'dogru', tepki: 'Nane sakızı, biberli parfüm. Saniye Teyze burnunu kırıştırıyor. “Bu koku merdivende kalır. Salı öğlene kadar kalır.”' },
          { id: 'kavanoz', delil: 'kavanoz', sonuc: 'yanlis', tepki: '“Reçel mi? Reçelin hırsızını ben biliyorum. O başka hikâye.”' },
          { id: 'kapusonlu', delil: 'kapusonlu', sonuc: 'yanlis', tepki: '“O çocuk mu? O çocuk tık tık yapmaz. O çocuk pıt pıt yapar. Gece dörtte, yumuşak.”' },
          { id: 'pasa', ad: 'Paşa’nın fotoğrafı', t: 'Geçen hafta çektin. Paşa uyuyor, bir patisi havada.', sonuc: 'komik', tepki: '“Paşa her şeyi bilir ama konuşmaz” diyor Saniye Teyze. “Benim gibi. Ben de konuşmam. Yazarım.”' }],
        sonucMetni: { dogru: 'Saniye Teyze defterini göğsüne bastırıyor. Bir şey biliyor.', yanlis: 'Saniye Teyze başını sallıyor. “O değil. Sen yanlış merdivende arıyorsun.”', komik: 'Paşa fotoğrafına bakıp esniyor.' } },
      choices: [
        { t: 'Saniye Teyze ayakkabıyı tanıdı.', to: 'g5kanit_iyi', sonuc: 'dogru', set: 'g5_saniye_ayakkabi', adim: 'e5_damga.saniye' },
        { t: 'Saniye Teyze’ye yanlış şeyi gösterdin.', to: 'g5kanit_kotu', set: 'g5_saniye_bos' }] },

    g5kanit_iyi: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      ['saniye', 'Ben bunu yazarım. Saat saat. Ama sana şimdi okumam. Defter kendi zamanında konuşur.'],
      [N, 'Saniye Teyze yukarıyı gösteriyor. “Nevzat geldi” diyor. “Anahtarlığı da yanında. Bu sefer Tolga’ya vermemiş.”']],
      next: 'e4' },

    g5kanit_kotu: { set: 'apartman', mood: G, on: ['saniye'], lines: [
      ['saniye', 'Koş koş. Üçüncü kat seni bekliyor. Nevzat beklemeyi sever, bekletmeyi sevmez.'],
      [N, 'Saniye Teyze kapısını kapatıyor. Paşa bir basamak daha yukarı çıkıp sana bakıyor.']],
      next: 'e4' },

    e4: { set: 'ev', mood: G, on: ['nevzat'], lines: [
      [N, 'Nevzat Bey balkonda, sardunyaların başında. Elinde bir su şişesi, cebinde o şişko anahtarlık. Akşamüstü olmuş; güneş çekiliyor.'],
      ['nevzat', 'Ben bir şey imzaladım mı, evladım? Tolga bir kâğıt getirdi geçen ay. “Vergi amca, aidat amca.” Gözlüğüm yoktu. İmzaladım.'],
      [N, 'Anahtarlığı masaya koyuyor. Her anahtarın halkasında renkli bir ip var: kırmızı, mavi, yeşil, sarı.'],
      ['nevzat', 'Melahat bağlamıştı bunları. Kırmızı altı numaranın yedeği. Mavi beş. Yeşil bodrum. Sarı posta kutusu. Ben karıştırırım diye.'],
      [N, 'Sarı ipte bir anahtar var. Yeşilde de, mavide de. Kırmızı ipin ucu boş. Halka açık. Anahtar yok.'],
      ['nevzat', 'Tolga her hafta alır bunu. Posta kutusuna bakar, getirir. İyi çocuktur. Salı, perşembe.']],
      tepki: [{ satir: 5, secenekler: [{ t: '(kırmızı ipe bak)', y: 0 }, { t: 'Salı, perşembe mi?', y: 0, cevap: 'Salı, perşembe. Neden sordun?' }] }],
      next: 'e4b' },

    e4b: { set: 'ev', mood: G, on: ['nevzat'], soru: 'Kırmızı ip boş. Nevzat Bey’e söyleyecek misin?', delil: 'anahtar', adim: 'e5_damga.anahtar', lines: [
      [N, 'Leyla’nın üç sorusunun cevabı bu masada duruyor: salı ve perşembe sabahları, sivri burunlu bir makosen ve kırmızı ipteki anahtar.'],
      [N, 'Nevzat Bey bir şey fark etmeden şişeden sardunyalara su döküyor. Mırıldanıyor; Melahat Hanım’ın bulaşık yıkarken uydurduğu bir şarkı.'],
      [N, 'Bu adama, yeğeninin Melahat Hanım’ın evini yabancılara gizlice gezdirdiğini söylemek tek cümle. Ama o cümle bir daha geri alınmaz.']],
      ipucu: 'Nevzat Bey gerçeği bilirse yeğeniyle yüzleşir, belki çok erken. Bilmezse bir süre daha Tolga’ya inanır, ama sen elinde bir koz tutarsın.',
      choices: [
        { t: '“Nevzat Bey, kırmızı ip boş. Altı numaranın anahtarı Tolga’da.”', to: 'e4r', set: 'k5_nevzat_anlat', guven: { nevzat: +1 },
          buyuk: 'Nevzat Bey’e kırmızı ipin boş olduğunu söyledin. Yeğenine artık başka bakıyor.' },
        { t: 'Bir şey deme. Kırmızı ipin fotoğrafını çek, anahtarlığı ona geri ver.', to: 'e4r', set: 'k5_nevzat_sakla',
          buyuk: 'Nevzat Bey’e söylemedin. Boş ipin fotoğrafı yalnızca sende.' }] },

    e4r: { set: 'ev', mood: G, on: ['nevzat'], lines: [
      [N, 'Nevzat Bey anahtarlığı alıp kırmızı ipi parmaklarının arasında çeviriyor. Uzun uzun. Sonra telefonunu çıkarıp Tolga’yı arıyor.', 'k5_nevzat_anlat'],
      ['nevzat', 'Melahat derdi ki Nevzat, sen insanlara fazla inanırsın. Ben de derdim ki inanmazsam ne kalır? Şimdi... şimdi bilmiyorum.', 'k5_nevzat_anlat'],
      [N, 'Fotoğrafı çekip anahtarlığı Nevzat Bey’e uzatıyorsun. Cebine koyuyor, hiçbir şey anlamadan. “Kırmızıyı Melahat seçmişti” diyor. “En önemli kapı diye.”', 'k5_nevzat_sakla'],
      [N, 'Nevzat Bey bastonunu alıp kapıya yürüyor. Kapıda dönüp sardunyalara bir daha bakıyor.', 'k5_nevzat_sakla'],
      [N, 'Nevzat Bey gidince Ece ve Kaan’la salonda, yerde oturuyorsunuz. Ortada bir dosya.']],
      next: 'e4d' },

    e4d: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], soru: 'Dosyayı nerede saklayacaksınız?', lines: [
      [N, 'Leyla’nın üç sorusunu bir kâğıda yazıyorsunuz: kim, ne zaman, hangi anahtarla. Altına bildiklerinizi diziyorsunuz.'],
      [N, 'Banyodaki makosen izinin fotoğrafı. Saniye Teyze’nin salı on biri beşi. Zarfın arkasındaki not. Boş kırmızı ip. Fincan’da duyduğun “günlüğü iki bin beş yüz” lafı.'],
      [N, 'Kaan masadaki elektrik faturasını görüp eline alıyor. Hiçbir şey demeden cebinden borç listesini çıkarıyor, en alta yazıyor: “Elektrik, iki bin sekiz yüz kırk.”', 'g5_fatura_goster'],
      [N, 'Çantanın dibindeki fatura aklına geliyor. Ece masanın öbür ucunda, bundan habersiz; Kaan da.', 'g5_fatura_sakla'],
      [N, 'Tarçın masanın ortasına, tam dosyanın üstüne yatıyor. Kaan bugün ilk kez gülüyor; kedi onun dizine geçip orada kalıyor.', 'g5_kedi_al'],
      [N, 'Leyla’dan bir mesaj geliyor: kediyi alt kattaki komşuya bırakmış, perdenin yarısı gitmiş. Altında gülen bir surat.', 'g5_kedi_ret'],
      [N, 'Kaan mesajı görünce “Kedi mi vardı?” diye soruyor. “Bir dahakine alalım. Ben bakarım. Mamasını yemem, söz.”', 'g5_kedi_ret'],
      [N, 'Ece kediyi Kaan’ın dizinden almıyor. “Kedi uyurken ateş düşer” diyor. “Tıpta yok ama doğru.”', 'g5_kedi_al'],
      ['kaan', 'Ben de yazayım. Salı sabahları tık tık. Kapı açılıyor. Klik klik. Ben gördüm.'],
      ['ece', 'Sen hiçbir yere yazılmıyorsun. Senin adın bir dosyada geçerse polis seni Bursa’ya götürür.'],
      [N, 'Kaan kalemi bırakıyor. Ece dosyayı kapatıyor. Bu evde bu dosyayı kimsenin bulamayacağı bir yer lazım; Tolga’nın anahtarı varken.']],
      ipucu: 'Tolga’nın bu evin anahtarı var. Dosyayı nereye koyduğun, onun eline geçip geçmeyeceğini belirler.',
      choices: [
        { t: 'Dosyayı Umut’a ver: “Senin evinde dursun.”', to: 'e4e', set: 'dosya_umut', guven: { umut: +1 } },
        { t: 'Dosyayı Saniye Teyze’ye götür: “Defterinizin yanında dursun.”', to: 'e4e', set: 'dosya_saniye' },
        { t: 'Dosyayı çantana koy. Her yere seninle gelsin.', to: 'e4e', set: 'dosya_sende' }] },

    e4e: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Umut dosyayı alıp mikrofonlarının arasına, en üst rafa koyuyor. “Burada kimse bir şey aramaz” diyor. “Her şey kablo.”', 'dosya_umut'],
      [N, 'Saniye Teyze dosyayı dikiş makinesinin çekmecesine koyuyor, üstüne bir kumaş topu bırakıyor. “Kırk yıllık çekmece” diyor. “Benden başkası açamaz.”', 'dosya_saniye'],
      [N, 'Dosyayı çantana koyup çantayı omzuna asıyorsun. Ağır değil ama omzunda hissediyorsun.', 'dosya_sende']],
      next: 'e4k' },

    // Ek sahne (önceki karar): Kaan annesine gönderilmemiş bir mesaj yazdı. Karşılığı e7'de, gece.
    e4k: { set: 'ev', mood: 'gece', on: ['kaan'], soru: 'Kaan mesajı göndersin mi?', lines: [
      [N, 'Ece hazırlanmak için odasına girince Kaan telefonunu sana uzatıyor. Ekranda yazılmış ama gönderilmemiş bir mesaj var.'],
      [N, '“Anne iyiyim. Yemek yiyorum. Arama.” Alıcı: Annem. Kaan’ın başparmağı gönder tuşunun hemen üstünde bekliyor.'],
      ['kaan', 'Ablam bilmesin. Sadece yaşadığımı bilsin. Yeri yazmadım. Üç kere yazdım, üç kere sildim. Ne dersin?'],
      [N, 'Kaan’ın annesi bir arkadaştan haber aldı zaten. Ama oğlunun kendi cümlesi başka bir şey.', 'k4_hulya_yaz'],
      [N, 'Bir haftanın üçüncü günü. Kaan sözünü tutmaya çalışıyor; yarısını.', 'k4_kaan_aile']],
      ipucu: 'Bu mesaj bir annenin uykusunu geri getirir. Ama gönderilen her mesajın bir cevabı olur.',
      choices: [
        { t: '“Gönder. Annen bunu hak ediyor.”', to: 'e4f', set: 'g5_mesaj_gonder', guven: { kaan: +1 } },
        { t: '“Bekle. Önce Ece’yle konuş.”', to: 'e4f', set: 'g5_mesaj_bekle' }] },

    // Ek sahne (gündelik): Fincan'da Sevim Abla cumartesi çift vardiya istiyor. Karşılığı e5_r'de, Ege'de.
    e4f: { set: 'kafe', mood: 'gece', on: ['ege'], soru: 'Sevim Abla’ya ne diyeceksin?', lines: [
      [N, 'Akşam Fincan’a uğruyorsun. Kapanışa yarım saat var. Ege tezgâhta, önlüğünün cebinde katlanmış bir kâğıt.'],
      [N, 'Sevim Abla seni kasanın arkasına çağırıyor. Elinde vardiya çizelgesi var, kalemi kulağının arkasında. Dede makinesi arkada homurdanıyor, kimse ona bakmıyor.'],
      [N, '“Dün yoktun, bugün öğleden sonra yoktun” diyor. “Cumartesi çift vardiya lazım. Sabah yediden gece on bire. Girersen bir şey demem, girmezsen derim.”'],
      [N, 'Çift vardiya iki yevmiye demek; kira zarfına iyi gelir. Ama cumartesi dosya, Leyla ve kanepedeki Kaan da seni bekliyor.']],
      ipucu: 'Para mı, zaman mı? Sevim Abla ikisini birden vermiyor. Ege bu konuşmayı duyuyor.',
      choices: [
        { t: '“Girerim Sevim Abla. Para lazım.”', to: 'e5_r', set: 'g5_vardiya_gir' },
        { t: '“Giremem. Evde bir hasta var, kusura bakmayın.”', to: 'e5_r', set: 'g5_vardiya_ret' },
        { t: '“Ege’yle bölüşsek? Sabahı biri, akşamı öbürü.”', to: 'e5_r', set: 'g5_vardiya_ege', guven: { ege: +1 } }] },

    e5_r: { set: 'kafe', mood: 'gece', on: ['ege'], lines: [
      [N, 'Bugün öğlen ön jüri vardı. Sen avukattaydın; Ege ikinizin paftasını tek başına sundu.', 'k1_ege_ortak'],
      [N, 'Bugün öğlen ön jüri vardı. Ege kendi projesini tek başına sundu. Sen de kendininkini, sabah, aceleyle.', 'k1_ege_ret'],
      ['ege', 'Nuran Hoca gözlüğünü taktı. Sonra çıkardı. Sonra yine taktı. Ne demek bu bilmiyorum. Geçtik galiba.', 'k1_ege_ortak'],
      ['ege', 'Nuran Hoca bana “Ortağın nerede?” dedi. Ortağım yok dedim. Gözlüğünü taktı.', 'k1_ege_ret'],
      ['ege', 'Cumartesi çift mi aldın? Ben de akşamcıyım. Kahveler senden, patatesler benden.', 'g5_vardiya_gir'],
      [N, 'Sevim Abla çizelgede adının üstünü çiziyor. Ege bunu görüyor, kaşlarını kaldırıyor; bir şey sormuyor.', 'g5_vardiya_ret'],
      ['ege', 'Bölüştük demek. Sabahı ben alayım. Sen sabah insanı değilsin, biliyorum.', 'g5_vardiya_ege']],
      next: 'e5' },

    e5: { set: 'kafe', mood: 'gece', on: ['ege'], soru: 'Ege’ye ne diyeceksin?', lines: [
      [N, 'Kâğıdı açıp tezgâha koyuyor. Babasından bir mesajın çıktısı: “Mezun olunca dükkâna dönüyorsun. Konuştuk.”'],
      ['ege', 'Konuşmadık. O konuştu. Ben dönmeyeceğim. Buna bugün karar verdim, jüriden çıkarken.'],
      [N, 'Ege kâğıdı buruşturup çöpe atıyor, ıskalıyor. Sonra eğilip yerden alıyor ve yine atıyor. Bu sefer giriyor.'],
      ['ege', 'Bu gece Arka Oda’da canlı müzik var. Gece Fırını’nın yanında. Ece söylüyormuş, Cemal Abi söyledi. Gelir misin?']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Aferin sana!', y: 1, cevap: 'Değil mi? Babama söylemedim daha ama.' }, { t: 'Emin misin?', y: -1, cevap: 'Değilim. Ama karar verdim.' }] }],
      ipucu: 'Ege bugün hayatıyla ilgili bir karar verdi. Bu gece kiminle nerede olacağın da bir karar.',
      choices: [
        { t: '“Gelirim. Birlikte gidelim.”', to: 'e6', set: 'ege_birlikte', guven: { ege: +1 } },
        { t: '“Gelirim. Umut’u da çağıralım.”', to: 'e6', set: 'ege_umut' }] },

    e6: { set: 'kafe', mood: 'gece', on: ['ece', 'ege', 'umut?ege_umut'], lines: [
      [N, 'Arka Oda küçük, loş, sigara dumanı yerine ekmek kokuyor. Duvarda tek bir mikrofon, önünde bir tabure.'],
      [N, 'Ece taburede. Saçlarını açmış, üstünde fırının önlüğü yok. Gitarist bir akor basıyor, Ece gözlerini kapatıyor.'],
      ['ege', 'Bu bizim Ece mi? Fırındaki Ece? Kayıp kart hattındaki Ece?'],
      [N, 'Umut kapıda bekliyor. Ege’yle bakışıyorlar, başlarıyla selamlaşıyorlar. İkisi de senin iki yanına oturuyor.', 'ege_umut'],
      [N, 'Sesi kısık ve sıcak: “Gece yoğurduğum her şey sabah ekmek olur. Bir tek ben hamur kalırım.”'],
      [N, 'Kapının yanında gri bir kapüşonlu. Kaan evde durmamış. Şarkının ritmini ağzıyla tutuyor, çok alçak sesle.'],
      [N, 'Son kıtada Ece gözlerini açıyor: “Kırk iki basamak, otuz dokuzu kırık.” Kaan’ın şarkısı. Kaan donup kalıyor.'],
      [N, 'Alkış. Gitarist Kaan’ı görüp yanına gidiyor. Kaan’ın elini sıkıp bir kâğıda numarasını yazıyor: “Kahon çalarsın, sana bir tane bulurum.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Şşş!', y: 0, cevap: 'Tamam, tamam. Susuyorum.' }, { t: 'Bizim Ece.', y: 1, cevap: 'Vay be.' }] }],
      next: 'e6b' },

    e6b: { set: 'kafe', mood: 'gece', on: ['ece', 'ege', 'umut?ege_umut'], soru: 'Ece sana bakıyor. Ne yapacaksın?', lines: [
      [N, 'Ece taburenin üstünden Kaan’ı görüyor. Yüzü önce korkuyla, sonra başka bir şeyle doluyor. Gülümsüyor.'],
      [N, 'Ama Kaan’ın burada, herkesin önünde olması tehlikeli. Mahalle gruplarında yüzü dolaşıyor. Bir masada biri telefonunu kaldırmış, fotoğraf çekiyor.'],
      [N, 'Gitarist mikrofonu Kaan’a doğru uzatıyor: “Bir de sen söyle!” Kaan sana bakıyor.']],
      ipucu: 'Kaan’ın ilk sahnesi olabilir bu. Ya da yüzünün bir fotoğrafa daha girdiği gece.',
      choices: [
        { t: 'Kaan’a başını salla: “Çık. Bir şarkı.”', to: 'e6r', set: 'kaan_sahne', guven: { kaan: +1 } },
        { t: 'Kaan’ın kolunu tut: “Bu gece değil. Fotoğraf çekiyorlar.”', to: 'e6r', set: 'kaan_gizle', guven: { ece: +1 } },
        { t: 'Mikrofonu kendin al: “Ben söylerim, o ritim tutsun.”', to: 'e6r', set: 'sen_sahne' }] },

    e6r: { set: 'kafe', mood: 'gece', on: ['ece', 'ege', 'umut?ege_umut'], soru: 'Şarkı sürerken kimin yanındasın?', lines: [
      [N, 'Kaan taburede. Sesi çatlıyor, sonra açılıyor. Otuz dokuzuncu notada bilerek bozuyor. Bütün Arka Oda gülüyor ve alkışlıyor.', 'kaan_sahne'],
      [N, 'Kaan kapüşonunu indiriyor, başıyla “tamam” diyor. Ece taburenin üstünden sana bakıp teşekkür eder gibi gözlerini kırpıyor.', 'kaan_gizle'],
      [N, 'Sesin titriyor. Kaan arkadan ağzıyla ritmi tutuyor, Ece mikrofonun öbür yanından ikinci sesi alıyor. Kötü ama güzel.', 'sen_sahne'],
      [N, 'Şarkı bitmeden Ege elini masanın üstünde seninkinin yanına koyuyor. Dokunmuyor. Bekliyor.'],
      [N, 'Öbür yanında Umut kulaklığını çıkarmış. Gözünü sahneden ayırmadan, çok alçak sesle şarkıya eşlik ediyor.', 'ege_umut']],
      ipucu: 'İki yanında iki kişi var. Bir elin hareketi bir cümleden çok şey söyler.',
      choices: [
        { t: 'Ege’nin elini tut.', to: 'e7', set: 'ege_el', guven: { ege: +1 } },
        { t: 'Umut’un omzuna yaslan.', to: 'e7', if: 'ege_umut', set: 'umut_el', guven: { umut: +1 } },
        { t: 'Ellerini kucağında tut. Şarkıyı dinle.', to: 'e7', set: 'el_yok' }] },

    e7: { set: 'sokak', mood: 'gece', son: true, on: [], lines: [
      [N, 'Ege elini çekmiyor, şarkı bitince bile. Avucu Sevim Abla’nın dede makinesi gibi, hiç beklenmedik bir anda ısınıyor.', 'ege_el'],
      [N, 'Umut’un omzu bir an kaskatı kesiliyor, sonra gevşiyor. Şarkının sonuna kadar kımıldamıyor.', 'umut_el'],
      [N, 'Gece yarısına on var. Hep birlikte eve yürüyorsunuz. Kaan önde, kahonu varmış gibi parmaklarıyla kendi bacağına ritim tutuyor.'],
      [N, 'Apartmanın karşı kaldırımında siyah bir araba duruyor. Farları kapalı. Siz yaklaşınca bir flaş patlıyor ve araba hızla uzaklaşıyor.'],
      [N, 'Telefonuna bir mesaj düşüyor. Tolga’dan: “Misafiriniz çok yetenekli. Sözleşmenin dördüncü maddesini bir daha okuyun.”'],
      [N, 'Mesajın altında iki fotoğraf. Birinde Kaan, apartmanın kapısında. Öbüründe senin salonun; kanepede Kaan’ın battaniyesi, sehpada ilaçları.'],
      [N, 'İkinci fotoğrafın saati bugün, öğlen on iki. Sen avukattaydın. Biri kırmızı ipli anahtarla bir kez daha içeri girmiş.'],
      [N, 'Kapıyı açtığınızda Tarçın perdenin dibinde, nöbetçi gibi oturuyor. Perde yerinde. Kaan kediyi kucaklayıp “Bekçimiz” diyor; kimse gülmüyor, çünkü doğru.', 'g5_kedi_al'],
      [N, 'Merdivende telefonundan elektrik faturasını ödüyorsun. İki bin sekiz yüz kırk lira. Ekranda kalan bakiyeye bakmamaya çalışıyorsun.', 'g5_fatura_sakla'],
      [N, 'Kaan’ın telefonu bir kez titriyor. Annesinden tek satır: “Neredesin?” Kaan cevap yazmıyor. Eve girince numarayı bir kâğıda yazıp buzdolabına asıyor.', 'g5_mesaj_gonder'],
      [N, 'Eve girince Kaan taslağı silmeden telefonunu kapatıyor. Annesinin numarasını bir kâğıda yazıp buzdolabına asıyor. “Yarın” diyor. “Belki.”', 'g5_mesaj_bekle'],
      [N, 'Bir mesaj daha geliyor. Annenden: “Bilet aldım. Salı sabah sekizde Harem’deyim. Börek getiriyorum. Beni karşıla.”']],
      gelecek: 'Annen dört poşetle geliyor. Aynı gün kira zarfı çekmeceden kayboluyor. Ve evde kaybolan her şey için herkes aynı kişiye bakıyor: Kaan’a.' }
  }
};
