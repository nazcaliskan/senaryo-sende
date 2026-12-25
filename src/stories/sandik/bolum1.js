import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 1: "Kirayla Gelen Felaket"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Kadıköy'deki daireden çıkış, kamyonetle Kuzguncuk'a dönüş, çocukluk odası, babanla kapı kapı tur, kahvehane, bostan, balkondan ilan.
// Mekânlar: ev, apartman (safak), sokak (safak), kuzguncuk, kuzguncuk_oda, iskele, kafe, bahce, kuzguncuk/gece.
// Büyük kararlar: k1_donus_kalici / k1_donus_gecici (a3), k1_aday_destek / k1_aday_soru / k1_aday_saka (a6).
// Sonraki bölümlerin okuduğu küçük bayraklar: telefon_tamir, oguz_yardim, zarf_sordu.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 's1_donus', ad: 'Baba evine dönüş', alt: 'Kira üç katına çıktı, kolilerin Kuzguncuk yolunda. Mahalleye yeniden karış.',
      adimlar: [{ id: 'son_tur', ad: 'Eski evde unuttuğunu bul' }, { id: 'necati', ad: 'Necati amcanın telefonunu düzelt' }, { id: 'bostan', ad: 'Bostanda bir fide dik' }], gerek: 2,
      odul: { guven: { baba: +1 }, not: 'Baban sana daha çok güveniyor · ipucu: babanın çantasında teslim edilmemiş bir zarf var.' } }],
  nodes: {
    g1soguk: { set: 'kuzguncuk', mood: 'gece', soguk: true, lines: [
      [N, 'Akşam dokuz. Kuzguncuk’ta üçüncü kattaki bir balkonda altmış dört yaşında bir adam, elinde çorba kepçesiyle korkuluğa yaslanmış duruyor.'],
      [N, 'Kepçeyi tencere kapağına üç kez vuruyor. Sokaktaki bütün pencereler birer birer açılıyor.'],
      [N, '“Kuzguncuk! Ben Tahsin! Muhtar adayıyım!” Bakkalın önündeki adamın elindeki tespih bir an duruyor.'],
      [N, 'O balkonun altına gelmeden önce bu sabah Kadıköy’deki evinin anahtarını teslim etmen gerekiyor.']],
      next: 'a0' },

    a0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 1 · Kirayla Gelen Felaket', lines: [
      [N, 'Sabah yedi. Kadıköy’deki dairende kolilerin arasında oturuyorsun; ev sahibinin mesajı hâlâ ekranda duruyor.'],
      [N, '“Kira kırk beş bin. Olmuyorsa çıkış bir Nisan. İyi günler.” Mesajın sonuna bir de lale koymuş.'],
      [N, 'Otuz bir yaşındasın, Levent’te bir yazılım şirketinde proje yöneticisisin. Üç yıldır bu evde oturuyorsun ve bir kere bile geç ödemedin.'],
      [N, 'Kapı çalıyor. Ev sahibi Ferhat Bey elinde bir metre ve bir el feneriyle içeri giriyor, selam vermeden duvarları taramaya başlıyor.'],
      [N, 'Bir çivi deliği bulup ölçüyor, sonra ocağın altındaki eski yanığa feneri tutuyor. “Bunları depozitodan düşeriz” diyor. “Siz anlayışlı birisiniz.”'],
      [N, 'Aşağıdan bir korna sesi geliyor. Bir kez, iki kez.']],
      ipucu: 'Bu evden ne alıp ne bırakacağın, nasıl biri olarak döndüğünü de söyler.',
      choices: [
        { t: '“O yanık ben taşınmadan önce de vardı. Fotoğrafı bende.”', to: 'a0c', set: 'depozito_tartis', guven: { anne: +1 } },
        { t: 'Anahtarları uzat: “Hayırlı olsun Ferhat Bey.”', to: 'a0c', set: 'depozito_birak', guven: { sehir: -1 } }] },

    a0c: { set: 'ev', mood: 'safak', lines: [
      [N, 'Telefonunda üç yıl önce taşındığın gün çektiğin fotoğrafı açıyorsun. Aynı yanık, aynı yerde. Ferhat Bey defterini sessizce kapatıyor.', 'depozito_tartis'],
      [N, 'Depozitonun yarısını kurtarıyorsun. Annen bunu duyunca “benim çocuğum” diyecek, biliyorsun.', 'depozito_tartis'],
      [N, 'Ferhat Bey anahtarları alıyor, saymıyor bile. Kapıyı arkandan kendisi kapatıyor.', 'depozito_birak'],
      [N, 'Korna üçüncü kez çalıyor, bu sefer uzun uzun. Bu kornayı tanıyorsun. Çıkmadan son bir tur atman lazım.']],
      next: 'g1ara' },

    g1ara: { set: 'apartman', mood: 'safak', lines: [
      [N, 'Boş salon sana bambaşka bir yer gibi geliyor. Taşınırken hep bir şey unutursun; bu sefer unutmamaya karar veriyorsun.']],
      ipucu: 'Taşınırken en son rafa, pervaza ve şöminenin içine bakılır.',
      oyun: { tur: 'ara', soru: 'Eski evden çıkmadan unuttuğunu bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'telefon', ad: 'Şömine rafı', t: 'Kablosu bantlı şarj aleti şömine rafında, mumların arasında kalmış. Üç yıl bununla idare ettin; cebine atıyorsun.' },
          { yer: 'pencere', ad: 'Duvar pervazı', t: 'Pervazın üstünde annenin verdiği fesleğen. Kurumuş ama bir dalı hâlâ yeşil. Annen bunu görünce bir şey demeyecek, ama görecek.' },
          { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin ızgarasının arkasına düşmüş bir zarf. Üstünde babanın el yazısı var: “Yeni evin hayırlı olsun.” Hiç açmamışsın.' },
          { yer: 'lambader', ad: 'Gümüş şamdan', bos: true, t: 'Ferhat Bey’in gümüş şamdanı. Altında “demirbaş” yazan bir etiket var.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının altında toz ve sana ait olmayan bir küpe. Bu da Ferhat Bey’in sorunu.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Bir yılbaşı alçı süslemeye doladığın minik ampuller hâlâ orada. Sökmeye üşeniyorsun; depozitodan kessinler.' }],
        sonucMetni: { tamam: 'Şarj aleti cebinde, fesleğen kolunun altında, babanın zarfı çantanda. Kapıyı çekiyorsun.', eksik: 'Aşağıdan korna geliyor. Ne unuttuysan Ferhat Bey’e kaldı.' } },
      choices: [
        { t: 'Eski evde unuttuklarını buldun.', to: 'a1', sonuc: 'tamam', adim: 's1_donus.son_tur', set: 'g1_ev_tamam' },
        { t: 'Eski evde bir şeyler kaldı.', to: 'a1', set: 'g1_ev_eksik' }] },

    a1: { set: 'sokak', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Kaldırımda manav Hikmet’ten ödünç alınmış mavi bir kamyonet bekliyor. Kasasına bir kanepe bağlanmış, kanepenin üstünde annen oturuyor.'],
      ['nuran', 'Günaydın! Kanepe sağlam mı diye bakıyorum. Sağlam.'],
      [N, 'Direksiyonda baban var. Otuz sekiz yıl postacılık yaptı, kırk gün önce emekli oldu ve o günden beri pek konuşmuyor.'],
      [N, 'Baban kolilerin üstündeki yazıları tek tek, yüksek sesle okuyor: “Mutfak.” “Kitaplar.” Sonra birinde duruyor: “Eski kazaklar, atma.”'],
      ['tahsin', 'Kim atacaktı ki bunları?'],
      [N, 'Annenle baban aynı anda en ağır koliye uzanıyor. İkisinin de belinden ses geliyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Annem atar.', y: 1, ifade: 'gulumse', cevap: 'Annen her şeyi atar. Beni atamadı.' }, { t: '(gül)', y: 0 }] }],
      ipucu: 'Bu evde kimin neyi taşıdığı önemlidir.',
      choices: [
        { t: 'Hafif koliyi annene ver.', to: 'a1b', set: 'koli_anne', guven: { anne: +1 } },
        { t: '“Postacı koliyi taşır baba.” Koliyi babana ver.', to: 'a1b', set: 'koli_baba', guven: { baba: +1 } },
        { t: 'İkisini de kanepeye oturt, hepsini kendin taşı.', to: 'a1b', set: 'koli_kendin', guven: { anne: +1, baba: -1 } }] },

    a1b: { set: 'sokak', mood: 'safak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Annen “kırılacak” yazan koliyi alıp kamyonete yürüyor. Bir şey kırılmıyor; annen zaten hiçbir şeyi kırmaz.', 'koli_anne'],
      [N, 'Baban koliyi kaldırırken beli bir şey söylüyor, o duymazdan geliyor. “Otuz sekiz yıl” diye mırıldanıyor.', 'koli_baba'],
      [N, 'Kırk koliyi tek başına taşıyorsun. Baban kanepede çayını içip seni izliyor ve bir kere bile “ver” demiyor.', 'koli_kendin']],
      next: 'a1c' },

    a1c: { set: 'sokak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Üsküdar yokuşunun ortasında kamyonet öksürüp duruyor. Arkanızda bir otobüs, otobüsün arkasında on araba birikiyor.'],
      [N, 'Yürüyerek gelen bir trafik polisi kasadaki anneni gösteriyor. Kasada yolcu taşınmazmış.'],
      ['nuran', 'Yolcu değilim evladım. Kanepeyle birlikte taşınıyorum, eşya sayılırım.'],
      [N, 'Polis ne diyeceğini bilemiyor. Baban camdan uzanıp sana bakıyor; kontak anahtarı elinde.'],
      ['tahsin', 'Kamyonet benden yaşlı. İtersek kalkar.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne, lütfen!', y: 0, cevap: 'Ne var? Kanun kanundur.' }, { t: 'Hahaha!', y: 1, ifade: 'kahkaha' }] }],
      ipucu: 'Yokuşun ortasında kimin işini yaptığın kimin gözünde büyüyeceğini belirler.',
      choices: [
        { t: 'İn ve kamyoneti it. Polisi de çağır.', to: 'a1d', set: 'kamyonet_it', guven: { baba: +1 } },
        { t: 'Polise dön: “Annemi ben indiririm, siz trafiği açın.”', to: 'a1d', set: 'kamyonet_anne', guven: { anne: +1 } }] },

    a1d: { set: 'sokak', on: ['tahsin', 'nuran'], lines: [
      [N, 'Sen itiyorsun, polis itiyor, sonunda otobüs şoförü de inip itiyor. Kamyonet hırıldayarak çalışınca bütün yokuş alkışlıyor.', 'kamyonet_it'],
      [N, 'Anneni kasadan indiriyorsun. Annen polise bir gözleme uzatıyor; polis yarısını yemeden düdüğünü çalıp yolu açıyor.', 'kamyonet_anne'],
      [N, 'Köprüde bir motokurye yanınızda yavaşlayıp kanepedeki annenin fotoğrafını çekiyor. Akşama kadar o fotoğraf bin kişiye ulaşacak.'],
      [N, 'Baban radyoyu açıyor. Spiker yerel seçimlere otuz gün kaldığını söylüyor. Baban sesi açıyor, sonra kısıyor, sonra yeniden açıyor.']],
      next: 'a2' },

    a2: { set: 'kuzguncuk', on: ['cevdet', 'hayriye', 'tahsin'], sure: 8, lines: [
      [N, 'Kuzguncuk’un dar sokağına kamyonet girmiyor. Kolileri kaldırımda indiriyorsunuz; bütün mahalle pencerelerden sizi izliyor.'],
      [N, 'Köşedeki bakkalın tabelasında “Cevdet Market · 1989” yazıyor. Kapıda on sekiz yıldır muhtar olan Cevdet duruyor, elinde kehribar bir tespih.'],
      ['cevdet', 'Tahsin! Hoş geldin. Çocuk mu döndü? Kira, değil mi? Herkes dönüyor, İstanbul kimseye yetmiyor.'],
      [N, 'Karşı pencereden yetmiş beş yaşındaki Hayriye Teyze sesleniyor; kucağında gri bir kedi var.'],
      ['hayriye', 'Tahsin’in çocuğu! Ne kadar büyümüşsün. Evlendin mi? Etmedin mi? Neden?'],
      [N, 'Cevdet sana elini uzatıyor. Baban bir adım geride, gözünü bakkalın camındaki afişe dikmiş.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kira, evet.', y: 0, cevap: 'Bilirim. Ben de kiracıyım, dükkân benim ama.' }, { t: '(gülümse)', y: 1 }] }],
      ipucu: 'Bu mahallede ilk tokalaşmayı herkes görür.',
      choices: [
        { t: 'Cevdet’in elini sık: “Muhtarım, yine size emanetiz.”', to: 'a2b', set: 'cevdet_selam', guven: { oy: +1, baba: -1 } },
        { t: 'Başınla selam verip kolileri taşımaya devam et.', to: 'a2b', set: 'cevdet_mesafe', guven: { baba: +1 }, varsayilan: true }] },

    a2b: { set: 'kuzguncuk', on: ['cevdet', 'tahsin', 'nuran'], lines: [
      [N, 'Cevdet elini iki eliyle sıkıyor. “Ne lazımsa” diyor, “bakkal da benim, muhtarlık da.”', 'cevdet_selam'],
      [N, 'Cevdet arkandan bakıyor. Tespihin şıkırtısı bir an kesiliyor, sonra yine başlıyor.', 'cevdet_mesafe'],
      [N, 'Baban camdaki afişi okuyor: “Cevdet · Hizmet Süreklidir.”'],
      ['tahsin', 'On sekiz yıldır sürekli. Hizmetin kendisini gören yok ama.'],
      [N, 'Annen Cevdet’e sıcak bir gözleme uzatıyor. Cevdet teşekkür edip gözlemeyi kâğıda sarıyor ve cebine koyuyor.'],
      [N, 'Annen kulağına eğiliyor: “Kırk yıldır böyle. Herkesin gözlemesini alır, kimseninkini yemez.”']],
      next: 'a2c' },

    a2c: { set: 'kuzguncuk', on: ['hayriye', 'nuran'], lines: [
      [N, 'Evin kapısı altmış basamak yukarıda. Üç çocuk kolileri taşımayı teklif ediyor; karşılığında Wi-Fi şifresini istiyorlar.'],
      [N, 'Annen modemin arkasındaki etiketi yüksek sesle okuyor: “Postacı Tahsin 1986.” Çocuklar gülmekten merdivene oturuyor.'],
      ['hayriye', 'Benim Bülbül’ün tasmasındaki kamera da bağlandı! Torunum taktı, gece nereye gidiyor diye.'],
      [N, 'Yarım saat sonra bütün sokak babanın adıyla internete giriyor. Bülbül de en üstteki koliye kurulmuş, inmiyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kediye kamera mı?', y: 0, cevap: 'Ne olmuş? Bu mahallede herkesin bir kamerası var.' }, { t: 'Çok iyi fikir.', y: 1 }] }],
      next: 'a2d' },

    a2d: { set: 'kuzguncuk', on: ['hayriye'], lines: [
      [N, 'Son koliyi kapıya bırakırken Hayriye Teyze pencereden yarı beline kadar sarkıyor.'],
      ['hayriye', 'Soruma cevap vermedin ama. Evlendin mi?'],
      [N, 'Sokaktaki herkes bir anda işini bırakıp sana bakıyor. Fırıncı Hamdi bile tepsiyi elinde tutup bekliyor.']],
      ipucu: 'Hayriye Teyze’ye verilen cevap akşama bütün mahallenin cevabı olur.',
      choices: [
        { t: '“Evlenmedim teyzeciğim. Sıra gelmedi.”', to: 'a3', set: 'hayriye_durust', guven: { oy: +1 } },
        { t: '“Bülbül evlendi mi teyze? Önce o.”', to: 'a3', set: 'hayriye_saka', guven: { anne: +1 } }] },

    a3: { set: 'kuzguncuk_oda', on: ['nuran'], soru: 'Annene ne diyeceksin?', lines: [
      [N, 'Hayriye Teyze “sıra gelir” diyerek pencereyi kapatıyor. Akşama kadar mahallede herkes senin bekâr olduğunu öğrenecek.', 'hayriye_durust'],
      [N, 'Hayriye Teyze kahkahayı basıyor. “Bülbül kısır” diyor, “sen değilsin ama.” Annen merdivende gülmemek için dudağını ısırıyor.', 'hayriye_saka'],
      [N, 'Çocukluk odan hiç değişmemiş. Duvarda sararmış bir futbolcu posteri, yatağın üstünde tek gözlü bir ayı duruyor.'],
      ['nuran', 'Odanı bozmadım. Baban “misafir odası yapalım” dedi, ben “çocuk döner” dedim. Döndün işte.'],
      [N, 'Annen yatağın kenarına oturup önlüğündeki unu silkeliyor. Sana bakmadan soruyor.'],
      ['nuran', 'Bir şey soracağım, doğru söyle. Geçici mi geldin, yoksa kalacak mısın?'],
      [N, 'Tam o sırada telefonun titriyor. Müdürün Kaan yazmış: “Pazartesi Levent’teyiz, ofise dönüş kesinleşti. Hazır mısın?”']],
      ipucu: 'Bu cevabı annen bir kenara yazacak. Müdürün de.',
      choices: [
        { t: '“Kalıcı anne. En azından uzun bir süre buradayım.”', to: 'a3b', set: 'k1_donus_kalici', guven: { anne: +1 },
          buyuk: 'Annene bu eve kalmaya geldiğini söyledin.' },
        { t: '“İki ay anne. Ev bulana kadar.”', to: 'a3b', set: 'k1_donus_gecici', guven: { sehir: +1 },
          buyuk: 'Annene en fazla iki ay kalacağını söyledin.' }] },

    a3b: { set: 'kuzguncuk_oda', on: ['nuran'], lines: [
      [N, 'Annen başını sallıyor ve bir süre pencereye bakıyor. “Tamam” diyor, “o zaman perdeleri de yıkarım.”', 'k1_donus_kalici'],
      [N, 'Annen “iki ay iyidir” diyor. Kalkıp ayının kulağını düzeltiyor, sonra kapıya yürüyor.', 'k1_donus_gecici'],
      ['nuran', 'Babana dikkat et. Kırk gündür sabah altıda kalkıyor, giyiniyor, kapıya kadar gidiyor. Sonra gidecek yeri olmadığını hatırlıyor.'],
      [N, 'Annen mutfağa dönünce dolabı açıyorsun. Kıyafetlerinin yerinde babanın deri postacı çantası asılı duruyor.']],
      next: 'a3c' },

    a3c: { set: 'kuzguncuk_oda', lines: [
      [N, 'Çantanın içinde lastikli, mavi kapaklı bir defter var. Kapağında babanın el yazısıyla “Teslim Defteri” yazıyor.'],
      [N, 'Sayfalarda tarihler, adresler, adlar ve küçük notlar var: “Zil bozuk, arka kapıdan.” “Köpek iyi, sahibi değil.”'],
      [N, 'Defterin arasından sararmış bir zarf kayıyor. Üstünde “Üsküdar Tapu Müdürlüğü” yazıyor; köşesine kırmızı kalemle bir not düşülmüş: “Teslim edilmedi. T.”'],
      [N, 'Merdivende babanın ayak sesleri duyuluyor.']],
      ipucu: 'Otuz sekiz yıl kapı çalmış bir adamın tek teslim etmediği zarf.',
      choices: [
        { t: 'Zarfı deftere koy, dolabı kapat. Bir şey görmemiş ol.', to: 'a3f', set: 'zarf_gizli' },
        { t: 'Zarfı elinde tut. Baban kapıdan girince sor.', to: 'a3d', set: 'zarf_sordu', guven: { baba: -1 } }] },

    a3d: { set: 'kuzguncuk_oda', on: ['tahsin'], lines: [
      [N, 'Baban kapıda duruyor ve zarfı elinde görünce yüzü bir anda değişiyor. Bir şey demeden zarfı alıp çantaya geri koyuyor.'],
      ['tahsin', 'Postacının çantası karıştırılmaz. Bunu sana küçükken de söylemiştim.'],
      [N, '“Tapu Müdürlüğü ne baba?” diye soruyorsun. Baban çantanın kayışını omzuna asıyor.'],
      ['tahsin', 'Bir gün anlatırım. Bugün değil. Gözleme soğuyor, gel.']],
      next: 'a3f' },

    a3f: { set: 'kuzguncuk', on: ['tahsin', 'nuran'], lines: [
      [N, 'Öğle yemeğini balkonda yiyorsunuz. Annen gözlemeyi üçgen kesiyor; kare kesene hayatı boyunca küstü.'],
      [N, 'Baban tabağındaki gözlemeyi çatalla bölüp birleştiriyor, sonra yeniden bölüyor.'],
      ['nuran', 'Tahsin, ye artık. Kırk gündür böyle, lokmayı sayıyor.'],
      [N, 'Baban çatalı bırakıp sana dönüyor. Bir imza isteyecekmiş gibi ciddi.'],
      ['tahsin', 'Sen bilgisayardan anlarsın. Muhtar nasıl olunur? Nereye başvurulur? Yaş sınırı var mı?'],
      ['tahsin', 'Bir arkadaş için soruyorum.'],
      [N, 'Annen çay bardağını tabağına biraz sert koyuyor. Karşı pencerede Hayriye Teyze’nin perdesi kıpırdıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Ye baba.', y: 1, cevap: 'Yiyorum, yiyorum.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Bir babanın “arkadaşım için” dediği soru kimin sorusudur?',
      choices: [
        { t: 'Telefonu çıkar, ciddi ciddi anlat: “Dilekçe, kimlik, iki vesikalık.”', to: 'a3g', set: 'muhtar_anlat', guven: { baba: +1 } },
        { t: '“Hangi arkadaş baba?” deyip gülümse.', to: 'a3g', set: 'muhtar_takil', guven: { anne: +1 } }] },

    a3g: { set: 'kuzguncuk', on: ['tahsin', 'nuran'], lines: [
      [N, 'Baban bir peçeteye not alıyor: dilekçe, kimlik, iki vesikalık, ikametgâh. Peçeteyi katlayıp gömleğinin cebine koyuyor.', 'muhtar_anlat'],
      [N, 'Baban cevap vermiyor. Bıyığının altından bir gülümseme geçiyor, ama çabuk geçiyor.', 'muhtar_takil'],
      ['nuran', 'Bu adamın kırk iki yıldır bir arkadaşı olmadı. Ben bilirim.'],
      [N, 'Baban kalkıp ceketini alıyor. “Gel” diyor, “sana mahalleyi yeniden göstereyim.”']],
      next: 'g1tahsin' },

    g1tahsin: { set: 'kuzguncuk', on: ['tahsin'], lines: [
      [N, 'Baban önden yürüyor ve her kapının önünde bir saniye duruyor; ne zile basıyor ne kapıya dokunuyor.'],
      ['tahsin', 'Şu yeşil kapı on yedi numara, Ayten Hanım. Kırk yıl Almanya’daki oğlundan mektup bekledi. Her ay geldi.'],
      [N, 'Bir an duraksıyor. “Bir ay gelmedi” diyor. “O ay ben yazdım, oğlunun ağzından, üç satır.”'],
      ['tahsin', 'Ayten Hanım hâlâ bilmez. Postacılıkta en büyük suç kapıyı çalıp eli boş dönmektir. Gerisi teferruat.'],
      [N, 'Yokuşun başında duruyorsunuz. Aşağıda iskele, karşıda deniz var.'],
      ['tahsin', 'Muhtar dediğin nedir ki? Kapıyı bilen adam. Ben bütün kapıları bilirim.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Her ay mı?', y: 0, cevap: 'Her ay. Otuz sekiz yıl.' }, { t: 'Vay be.', y: 1 }] }],
      ipucu: 'Babanın yazdığı mektubu kimse bilmiyor. Şimdi sen biliyorsun.',
      choices: [
        { t: '“Baba, bu suç değil mi?”', to: 'a3e', set: 'mektup_suc', guven: { baba: -1 } },
        { t: '“Ayten Hanım’ın kapısını sen bilirsin. Muhtar bilmez.”', to: 'a3e', set: 'mektup_anla', guven: { baba: +1 } }] },

    a3e: { set: 'iskele', on: ['tahsin', 'deniz'], lines: [
      ['tahsin', 'Suçsa da benim suçum. Ayten Hanım o ay da güldü.', 'mektup_suc'],
      [N, 'Baban bir şey demiyor ama yürürken koluna giriyor. Kırk gündür ilk defa birine dokunuyor.', 'mektup_anla'],
      [N, 'İskelede baban bir simit alıp yarısını martılara atıyor. Otuz sekiz yıldır her sabah böyle yapıyormuş.'],
      [N, 'İskelenin ucunda yirmili yaşlarında bir kadın, halka ışıklı bir tripodla kendini çekiyor. Martının simidi havada kaptığı anı yakalıyor.'],
      ['deniz', 'Amca, bir daha atar mısınız? Işık kaçtı.'],
      ['tahsin', 'Kızım, martı iki kere yemez. Bir kere atılır, gerisi rol olur.'],
      [N, 'Kadın gülüp tripodunu kapatıyor, sonra sana dönüyor. Keten ceketinin cebinden bir kartvizit çıkarıyor.'],
      ['deniz', 'Ben Deniz. İskelenin oradaki kafe benim. Siz de mi buralısınız?']],
      ipucu: 'İlk cümlen Deniz’in aklında kalacak.',
      choices: [
        { t: '“Buralıyım. Sen değilsin galiba.”', to: 'a3h', set: 'deniz_ilk_takil', guven: { deniz: +1 } },
        { t: '“Babamı çekmeden önce bir sorsaydın keşke.”', to: 'a3h', set: 'deniz_ilk_sert', guven: { baba: +1, deniz: -1 } }] },

    a3h: { set: 'iskele', on: ['deniz', 'tahsin'], lines: [
      ['deniz', 'Beş yıldır buradayım. Kiralar ucuzken geldim. Şimdi ucuz değil, belki biraz da benim yüzümden.', 'deniz_ilk_takil'],
      ['deniz', 'Haklısınız, pardon. Sildim bile.', 'deniz_ilk_sert'],
      [N, 'Kartvizitte adının altında bir slogan yazıyor: “Kuzguncuk’u Kuzguncuklulara.” Deniz el sallayıp iskelenin öbür ucuna yürüyor.'],
      [N, 'Baban kartvizite bakıp bıyığını sıvazlıyor. “Kuzguncuk’u bana sorsun” diyor. “Ben kapılarını bilirim.”']],
      next: 'a4' },

    a4: { set: 'kafe', on: ['tahsin', 'semih'], lines: [
      [N, 'Kahvehanede okey taşlarının sesi hiç kesilmiyor. Baban kapıdan girer girmez seni masalara gösteriyor.'],
      ['tahsin', 'Bizimki döndü! Bilgisayarcı!'],
      [N, 'Köşede kahvecinin on altı yaşındaki oğlu Semih telefonla babanı çekiyor. “Amca, TikTok için bir şey söylesene” diyor.'],
      ['tahsin', 'Bu mahallenin her kapısını bilirim. Kim kime mektup yazar, kim kimden borç alır, hepsini. Muhtar biliyor mu? Bilmiyor.'],
      [N, 'Kahvehane bir an susuyor. Seksen bir yaşındaki Necati amca kırık ekranlı telefonunu önüne bırakıyor.'],
      [N, '“Yazılar karınca gibi” diyor. “Kızım yazıyor mu, okuyamıyorum.”']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Bravo baba!', y: 1, cevap: 'Daha başlamadım.' }, { t: 'Baba, yavaş.', y: 0 }] }],
      ipucu: 'Bu kahvehanede bir telefonu düzeltmek, bir afiş asmaktan daha çok konuşulur.',
      choices: [
        { t: 'Telefonu al. Yazıları büyüt, rehberi düzelt.', to: 'a4d', set: 'telefon_tamir', guven: { oy: +1, baba: +1 }, adim: 's1_donus.necati' },
        { t: '“Amca, ben proje yöneticisiyim, tamirci değilim.”', to: 'a4d', set: 'telefon_ret', guven: { sehir: +1, baba: -1 } }] },

    a4d: { set: 'kafe', on: ['tahsin', 'semih'], lines: [
      [N, 'Yazı boyutunu sonuna kadar açıyorsun. Necati amca kızının üç ay önce attığı mesajı ilk kez okuyor ve gözlüğünü çıkarıp siliyor.', 'telefon_tamir'],
      [N, 'On dakika içinde önünde yedi telefon birikiyor. Baban çayını yudumlarken gülümsüyor, saklamaya da çalışmıyor.', 'telefon_tamir'],
      [N, 'Necati amca telefonunu cebine koyuyor. Baban kaşığı bardağa üç kez vuruyor; üçüncüsü sert.', 'telefon_ret'],
      ['semih', 'Video yükledim. Mahalle grubuna da attım. Bakın, şimdi kopar.']],
      next: 'g1grup' },

    g1grup: { set: 'kuzguncuk', on: ['semih', 'tahsin'], lines: [
      [N, 'Telefonun art arda titriyor. Kuzguncuk Komşuları grubu babanın videosuyla uyanmış.']],
      ipucu: 'Mahalle grubunda yazılan her şey ertesi sabah fırında konuşulur.',
      oyun: { tur: 'sohbet', kim: 'hayriye', grup: true, baslik: 'Kuzguncuk Komşuları', soru: 'Babanın videosu mahalle grubuna düştü.', akis: [
        ['hayriye', 'Tahsin kahvede ne bağırdı öyle? Bülbül korktu.'],
        ['semih', 'teyze bağırmadı, konuştu. iki bin izlenme oldu'],
        ['hayriye', 'Tahsin’in çocuğu da orada mı? Söylesin bakalım, babası ne yapıyor?'],
        { secenek: [
          { t: 'Babam sadece mahalleyi anlattı Hayriye Teyze.', y: 1, cevap: [['hayriye', 'Mahalleyi ben de anlatırım. Ama kahvede bağırmam.']] },
          { t: 'Bilmiyorum, ben de şimdi gördüm.', y: 0, cevap: [['semih', 'ama sen de oradaydın ya']] },
          { t: 'Emeklilik işte teyzeciğim, geçer.', y: -1, cevap: [['hayriye', 'Emeklilik geçmez evladım. Ben yirmi yıldır emekliyim.']] }] },
        ['semih', 'gruba yeni biri katıldı'],
        ['cevdet', 'Hayırlı akşamlar komşular. Bakkal dokuza kadar açık. Taze ekmek var.'],
        { secenek: [
          { t: 'Hoş geldiniz muhtarım.', y: 0, cevap: [['cevdet', 'Hoş bulduk. On sekiz yıldır buradayım zaten.']] },
          { t: 'Bu grupta ekmek reklamı yasak değil miydi?', y: 1, cevap: [['hayriye', 'Yasaktı. Ben koymuştum o kuralı.'], ['cevdet', 'Peki Hayriye Hanım.']] }] }],
        sonucMetni: { iyi: 'Grup senin tarafında. Hayriye Teyze bir kalp atıyor.', orta: 'Grup biraz karıştı ama kimse kimseye küsmedi.', kotu: 'Hayriye Teyze sana ayrıca sesli mesaj atıyor; dört dakika.' } },
      choices: [
        { t: 'Mahalle grubunu yatıştırdın.', to: 'a4e', sonuc: 'iyi', set: 'g1_grup_iyi', guven: { oy: +1 } },
        { t: 'Grup kendi hâlinde kaynadı.', to: 'a4e', set: 'g1_grup_kaynadi' }] },

    a4e: { set: 'kuzguncuk', on: ['cevdet'], lines: [
      [N, 'Annen ekmek istiyor, bakkaldan. Kuzguncuk’ta başka bakkal yok.'],
      [N, 'Cevdet Market’in raflarında her şeyin fiyatı yeni etiketle yazılmış; yeni etiketlerin altından eskileri görünüyor.'],
      ['cevdet', 'Hoş geldin kampanya müdürü. Duydum, bütün mahalle duydu. Ekmek benden.'],
      [N, 'Tezgâhın arkasındaki duvar takviminde bostanın fotoğrafı var. Altında yaldızlı harflerle bir şirket adı yazıyor: Kuzguncuk Yapı.'],
      ['cevdet', 'Babana söyle, ona saygım büyük. Otuz sekiz yıl mektubumu getirdi. Ama muhtarlık postacılık değil.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kampanya mı?', y: 0, cevap: 'Daha değil mi? Olur.' }, { t: '(gülümse)', y: 1 }] }],
      ipucu: 'Bedava ekmeğin bir bedeli var mı?',
      choices: [
        { t: 'Parayı tezgâha bırak: “Ekmeğin parasını veririm muhtarım.”', to: 'a4f', set: 'ekmek_ode', guven: { baba: +1 } },
        { t: '“Sağ olun.” Ekmeği al, takvimin fotoğrafını çek.', to: 'a4f', set: 'ekmek_bedava', guven: { oy: -1 } }] },

    a4f: { set: 'kuzguncuk', on: ['cevdet'], lines: [
      [N, 'Cevdet parayı alıyor ama tezgâhın altındaki kalın deftere bir şey yazıyor. Kimin adını yazdığını göremiyorsun.', 'ekmek_ode'],
      [N, 'Telefonunu indirirken Cevdet’in seni izlediğini fark ediyorsun. Bir şey demiyor, tespihi parmaklarının arasında dönmeye devam ediyor.', 'ekmek_bedava'],
      [N, 'Kapıdan çıkarken dönüp bakıyorsun. Cevdet takvimin önünde duruyor, uzun uzun bostanın fotoğrafına bakıyor.'],
      [N, 'Yokuşun başında kapüşonlu bir genç kaldırıma oturmuş, seni izliyor. Göz göze gelince başını telefonuna eğiyor.']],
      next: 'a4x' },

    a4x: { set: 'kuzguncuk', lines: [
      [N, 'Yokuştan inerken kapüşonlu genç de kalkıyor. Üç adım arkanda yürüyor; sen durunca o da bir vitrine bakıyor.'],
      [N, 'Fırının önünde dönüyorsun. Yirmi beşlerinde biri; elinde iş eldiveni, poşetinde bakkalın ekmeklerinden on tane.'],
      [N, 'Göz göze gelince “Pardon” diyor ve bakkalın yanındaki dar kapıya yürüyor. O kapının ne zili var ne isimliği, yalnızca bir asma kilit.'],
      [N, 'Kilidi açarken bir an omzunun üstünden sana bakıyor.']],
      ipucu: 'Bu mahallede herkes birini izliyor. Kimin seni izlediğini bilmek ileride işine yarar.',
      choices: [
        { t: '“Kolay gelsin. Bu kapı nereye çıkıyor?”', to: 'a4y', set: 'kapusonlu_sor' },
        { t: 'Bir şey deme. Kapının numarasını aklına yaz.', to: 'a4y', set: 'kapusonlu_numara' },
        { t: '“Bir kişi için on ekmek çok değil mi?” diye takıl.', to: 'a4y', set: 'kapusonlu_ekmek', guven: { anne: +1 } }] },

    a4y: { set: 'kuzguncuk', lines: [
      [N, 'Genç kilidi açık bırakıp “Depo” diyor. “Ben bakıyorum depoya.” Kapı arkasından kapanıyor; içeriden dar bir merdivenin gıcırtısı geliyor.', 'kapusonlu_sor'],
      [N, 'Kapının üstünde paslı bir numara var: 14/1. Bakkal 14 numara. Telefonuna not ediyorsun.', 'kapusonlu_numara'],
      [N, 'Genç poşete bakıp ilk kez gülümsüyor. “Yukarıda kalabalığız” diyor, sonra yüzü ciddileşip kapıyı kapatıyor.', 'kapusonlu_ekmek'],
      [N, 'Yokuşun dibinde bostanın yeşili görünüyor.']],
      next: 'a5' },

    a5: { set: 'bahce', on: ['oguz'], lines: [
      [N, 'Akşamüstü bostanın önünden geçiyorsun. Çocukken saklambaç oynadığın bu yeşil alanın etrafına şimdi bir tel örgü çekilmiş.'],
      [N, 'Telin üstünde belediyenin tabelası var: “Kentsel yenileme alanı. Girilmez.” Yere düşmüş küçük bir tabelada da “Kuzguncuk Yapı” yazıyor.'],
      [N, 'Tel örgünün içinde sakallı, elleri topraklı biri domates fidesi dikiyor.'],
      ['oguz', 'Ne bakıyorsun? Zabıta mısın?'],
      [N, 'Zabıta olmadığını söylüyorsun. Adam kazmasını bırakmadan adını söylüyor: Oğuz, marangoz.'],
      ['oguz', 'Bu bostan yüz yıllık. Belediye “yenileme” deyip tel çekti. Domatesi neyle yenileyecekler, merak ediyorum.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Değilim!', y: 0, cevap: 'İyi. Zabıtaya da domates vermem.' }, { t: 'Belki?', y: -1 }] }],
      ipucu: 'Bir tel örgünün iki tarafı vardır. Hangisinde durduğunu Oğuz unutmaz.',
      choices: [
        { t: 'Teldeki delikten geç, fideyi al, dik.', to: 'a5b', set: 'oguz_yardim', guven: { oguz: +2 }, adim: 's1_donus.bostan' },
        { t: '“Burası yasakmış ama. Başın derde girecek.”', to: 'a5b', set: 'oguz_laf', guven: { oguz: -1 } }] },

    a5b: { set: 'bahce', on: ['oguz'], lines: [
      [N, 'Delikten geçerken montun tele takılıp yırtılıyor. Oğuz ilk kez gülüyor ve fideyi sana uzatıyor.', 'oguz_yardim'],
      ['oguz', 'Çocukken burada saklanırdın, incirin arkasına. Hep seni ilk ben bulurdum.', 'oguz_yardim'],
      ['oguz', 'Başım zaten dertte. Bu mahallede herkesin başı dertte, sadece haberleri yok.', 'oguz_laf'],
      [N, 'Oğuz arkasını dönüyor. Sen tel örgünün dışında kalıyorsun.', 'oguz_laf']],
      next: 'a5c' },

    a5c: { set: 'bahce', on: ['oguz'], lines: [
      [N, 'Oğuz bostanın ortasındaki yaşlı incire gidiyor. Gövdesine turuncu boyayla bir ok ve “12” sıkılmış.'],
      ['oguz', 'Geçen hafta gece geldiler, fenerle ölçtüler. Sabah baktım, ağaca numara vurmuşlar.'],
      [N, 'Avucuyla boyayı silmeye çalışıyor ama boya çıkmıyor, eli turuncu oluyor.'],
      ['oguz', 'Kim olduklarını bilmiyorum. Ama gece ölçen adam gündüz yalan söyler.'],
      [N, 'Tam o sırada balkonlardan tanıdık bir ses yükseliyor: “Kuzguncuklular!”']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kim geldi?', y: 0, cevap: 'Fener tutan kimse.' }, { t: 'Ağaca mı?', y: 1, cevap: 'Ağaca. Yüz yaşındaki ağaca.' }] }],
      next: 'a6' },

    a6: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran', 'hayriye'], soru: 'Balkonun altında ne yapacaksın?', lines: [
      [N, 'Sokağa koştuğunda baban üçüncü kattaki balkonda, elinde annenin çorba kepçesi, mikrofon gibi tutuyor.'],
      ['tahsin', 'Kuzguncuklular! Otuz sekiz yıl kapınızı çaldım. Şimdi sizden bir şey isteyeceğim.'],
      ['nuran', 'Tahsin, in aşağı! Komşular yemekte!'],
      ['tahsin', 'Muhtar adayıyım! Otuz gün sonra sandık var. Mektubunuzu ben getirdim, muhtarlığınızı da ben getireyim!'],
      [N, 'Bir an kimse ses çıkarmıyor. Sonra Hayriye Teyze’nin penceresinden tek kişilik bir alkış geliyor; bakkalın önünde Cevdet’in tespihi duruyor.'],
      [N, 'Semih telefonunu havaya kaldırmış, canlı yayında. Baban aşağıda seni görüp kepçeyi sana doğru uzatıyor.'],
      ['tahsin', 'Kampanya müdürüm de geldi! Söyle bakalım, haklı mıyım?']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Anne, bırak!', y: 0, cevap: 'Bırakırsam düşer bu adam.' }, { t: '(donup kal)', y: 0 }] }],
      ipucu: 'Babanın yüzü bu balkonda ya açılacak ya kapanacak.',
      choices: [
        { t: '“Kuzguncuk, Tahsin’e oy!” diye bağır.', to: 'a6b', set: 'k1_aday_destek', guven: { baba: +2, oy: +1 },
          buyuk: 'Balkonun altında babanın kampanya müdürü oldun.' },
        { t: 'Merdivenleri koş: “Baba, ne muhtarı? Bir konuşalım.”', to: 'a6b', set: 'k1_aday_soru', guven: { anne: +1 },
          buyuk: 'Babanın ilanını sokakta değil, mutfakta konuşmak istedin.' },
        { t: 'Gülerek: “Babam şaka yapıyor! Emeklilik işte!”', to: 'a6b', set: 'k1_aday_saka', guven: { baba: -2, oy: -1 },
          buyuk: 'Bütün mahallenin önünde babanın adaylığını şakaya vurdun.' }] },

    a6b: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran'], son: true, lines: [
      [N, 'Sesin titriyor ama bağırıyorsun. Hayriye Teyze ikinci kez alkışlıyor, ona fırıncı Hamdi de katılıyor. Baban kepçeyi göğsüne bastırıyor.', 'k1_aday_destek'],
      [N, 'Mutfakta baban kepçeyi bırakmıyor. “Konuşacak bir şey yok” diyor. “Otuz sekiz yıl başkalarının mektubunu taşıdım, şimdi kendi mektubumu yazıyorum.”', 'k1_aday_soru'],
      [N, 'Mahalle gülüyor, baban gülmüyor. Kepçeyi masaya bırakıp yatak odasına giriyor ve kapıyı yavaşça kapatıyor.', 'k1_aday_saka'],
      ['tahsin', 'Yarın sabah dokuzda seçim kurulu açılıyor. Sekiz buçukta kapıdayız. Postacı geç kalmaz.', 'k1_aday_destek'],
      ['tahsin', 'Sen gelmek zorunda değilsin. Ama gelirsen dosyayı sen taşırsın.', 'k1_aday_soru'],
      [N, 'Gece yarısı yatak odasının kapısının altından ışık sızıyor. Baban yatmamış; bir şeyler yazıyor, siliyor, yeniden yazıyor.', 'k1_aday_saka'],
      [N, 'Annen mutfakta gece dokuzda hamur açıyor. Gerildiği zaman hep hamur açar.'],
      ['nuran', 'Otuz gün. Bu adamı otuz gün evde nasıl tutacaktım bilmiyordum. Şimdi sokakta tutacağız, belki daha iyi.'],
      [N, 'Gece yarısı Semih bir link atıyor. Video iki saatte on bin kez izlenmiş: “Emekli postacı balkondan aday oldu.”'],
      [N, 'En üstteki yorum CevdetMarket1989 hesabından: “Saygılar Tahsin abi. Sandıkta görüşürüz.” Yanında bir gülen yüz.'],
      [N, 'Pencereden bakkalın üstüne bakıyorsun. Deponun camında bir ışık yanıyor; öğlenki genç perdeyi aralayıp balkonunuza bakıyor.', 'kapusonlu_sor'],
      [N, 'Telefonundaki nota bir daha bakıyorsun: 14/1. Zili olmayan bir kapı, ışığı yanan bir pencere.', 'kapusonlu_numara'],
      [N, 'Annen ekmeği keserken “Cevdet akşamüstü Hayriye’ye ekmek kalmadı demiş” diyor. Kapüşonlu gencin poşetindeki on ekmek aklına geliyor. “Yukarıda kalabalığız” demişti.', 'kapusonlu_ekmek']],
      gelecek: 'Aday olmak bir kepçeyle olmuyor: seçim kurulunda bir memur, bir dilekçe, bir vesikalık; bakkalda da babanın otuz yıllık veresiye borcu.' }
  }
};
