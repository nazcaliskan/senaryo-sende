import { N } from '../_ortak.js';
import { komiser, lale, fehime } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 8: "Kalem İzi" (salı)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: apartman/safak ve apartman/gece (Moda), iskele/iskele (Karaköy), kafe/safak (Lodos Sahaf, Cihangir), sokak/safak
//   (Kadıköy çarşısı), iskele/safak (Kadıköy iskelesi), resmi_daire/gergin.
// KARAKTERLER: metin, kemal, lale (Lale Sonay), fehime, nazli, komiser, ece (telefonda), sevim (telefonda).
// Büyük kararlar: k8_fehime_tanik / k8_fehime_birak (h5: Fehime Teyze tanıklık edecek mi), k8_cagir / k8_bekle (h7: Nazlı’yı şimdi mi çağırmalı).
// Okunan önceki bayraklar: k7_haber_hayri, k7_haber_soru, k7_haber_yok, k7_sakla, zarf_actin, zarf_bekle, zarf_komisere, k6_opus,
//   sevim_oda_evet, sevim_oda_komiser, sevim_oda_hayir.
// Mini oyunlar: g8ara (sahafta 2004), g8kanit (Fehime Teyze’nin güveni).

export const cast = { komiser, lale, fehime };

export const bolum8 = {
  start: 'h0',
  gorevler: [
    { id: 'v8_iz', ad: 'Kalem izi', alt: 'Şehir bir katil buldu. Sen hâlâ yirmi iki yıl önce gömülen bir romanın izindesin.',
      adimlar: [{ id: 'sahaf', ad: 'Sahafta 2004’ü bul' }, { id: 'fehime', ad: 'Fehime Teyze’yi konuştur' }, { id: 'iz', ad: 'Kalem izini oku' }], gerek: 2,
      odul: { guven: { komiser: +1 }, not: 'Komiser Feride sana biraz daha güveniyor.' } }],
  onceki: [
    ['Kaptan Hayri’yi katil diye yazdın.', 'k7_haber_hayri'],
    ['Herkes kaptanı katil diye yazarken sen bir soru yazdın.', 'k7_haber_soru'],
    ['Savcının hikâyesini yazmadın.', 'k7_haber_yok'],
    ['Nazlı ifadesinde ölü kaptanı katil yaptı: “Ölüler kendilerini savunamaz.”']],
  nodes: {
    h0: { set: 'resmi_daire', mood: 'gergin', soguk: true, lines: [
      [N, 'Bir masa lambasının altında boş bir kâğıt duruyor. Biri kâğıdın üstünde kurşun kalemin yan yüzünü yavaşça gezdiriyor.'],
      [N, 'Grinin içinden bastırılarak yazılmış iri, yuvarlak harfler beliriyor: “Perşembe. 23.29.”'],
      [N, 'Sonra bir kelime daha çıkıyor: “Kadın.”'],
      [N, 'On iki saat önce kapında sıcak bir simit vardı.']],
      next: 'h1' },

    h1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 8 · Kalem İzi', on: ['metin'], lines: [
      [N, 'Salı, sabah yedi. Kapıyı açtığında Metin karşında; elinde dumanı tüten bir poşet simit, sağ avucunda yeni bir sargı var.'],
      [N, 'Basamağın kenarına tebeşirle bir şey çizilmiş: eğri bacalı küçük bir vapur ve yanında iki kısa çizgi: düdüğün iki kısa çalışı.'],
      ['metin', 'Bu sefer zile bastım. Gördün mü? Bir kere bastım, kaçmadım.'],
      [N, 'Kendi cümlesine gülüyor ama gözü yerde. Pazar gecesi bu basamakta bir saat oturan adam şimdi içeri girmeye cesaret edemiyor.']],
      ipucu: 'Metin kapında. Onu içeri almak, aranızdaki şeyin adını koymak gibi.',
      choices: [
        { t: '“Gel içeri. Çay koyayım.”', to: 'h1a', set: 'metin_iceri', guven: { metin: +1 } },
        { t: '“Basamağa ne çizdin?”', to: 'h1b', set: 'tebesir_sordun' },
        { t: '“Pazar gecesi neden söylemedin? Beni çok korkuttun.”', to: 'h1b', set: 'metin_kizdin' }] },

    h1a: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Metin içeri girip panonun önünde duruyor. Kendi adını Fikret’in fotoğrafının yanında, kırmızı iğneyle iliştirilmiş görüyor.'],
      ['metin', 'Ben de mi şüpheliyim? Fikret’le aynı sırada?'],
      [N, 'Ona iki şekerli bir çay koyuyorsun. “Ben şekersiz içerim” diyor, sonra bardağı kaldırıp yine de içiyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Fikret’le aynı sırada.', y: 1, ifade: 'kahkaha', cevap: 'Onur duydum.' }, { t: '(gülümse)', y: 0 }, { t: 'Herkes şüpheli.', y: -1, cevap: 'Tamam. Ben de seni yazarım.' }] }],
      next: 'h2' },

    h1b: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      ['metin', 'Rıza Kaptan’ın düdüğü. İki kısa. Kızını iskelede görünce çalardı; biri iskeleye, biri ona. Babam anlatırdı.', 'tebesir_sordun'],
      ['metin', 'Korkutmak istemedim. Kapında oturduğumu bilmeni istemedim, o kadar. Bir dahaki sefere zile basarım, söz.', 'metin_kizdin'],
      [N, 'Simitleri mutfak tezgâhına bırakıyor. Poşetin içinde, en dipte, bir de ince belli bardak var; Kemal Usta’nın büfesinden.']],
      next: 'h2' },

    h2: { set: 'apartman', mood: 'safak', on: ['metin'], lines: [
      [N, 'Telefonunda bütün sitelerin manşeti aynı: “Katil son vapurun kaptanı.” Kıyı Haber’in manşetinin altında senin adın var.', 'k7_haber_hayri'],
      [N, 'Telefonunda bütün sitelerin manşeti aynı: “Katil son vapurun kaptanı.” Kıyı Haber’de yalnızca senin soru işaretli başlığın duruyor; altında yüzlerce yorum.', 'k7_haber_soru'],
      [N, 'Telefonunda bütün sitelerin manşeti aynı: “Katil son vapurun kaptanı.” Kıyı Haber hiçbir şey yazmamış; Tarık Abi sabahtan beri telefonunu açmıyor.', 'k7_haber_yok'],
      ['metin', 'Kaptan perşembe gecesi on biri otuz sekizde köşkteydi. Telsizle bağırıyordu. Ben güverteden duydum. Bunu kimse sormadı bana.'],
      ['metin', 'Senin adını gördüm o manşetin altında. Kemal Usta bu sabah bana çay koymadı. Sana da koymayacak.', 'k7_haber_hayri'],
      ['metin', 'Yazının altına bir yorum yazdım. Adımı koymadım. “Kaptan köşkten hiç inmedi.” Kimse inanmadı ama.', 'k7_haber_soru'],
      [N, 'Metin sargılı elini masaya koyuyor. Kemal Usta’yı görmen lazım; Kaptan’ın zarfı ondaydı.']],
      next: 'h3' },

    h3: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Karaköy iskelesinde Kemal Usta yine iskele babasının dibinde, termosuyla oturuyor. Nilüfer Hanım hâlâ Hasköy’de; kalasın yeri bomboş.'],
      [N, 'Fikret pazardan beri ortada yok. Kemal Usta’nın simit poşeti el değmemiş.'],
      ['kemal', 'Manşeti gördüm. Kaptan kimseyi öldürmedi. On altı yıl onunla aynı vapurda çalıştım, bir sinek öldürmedi.'],
      ['kemal', 'Senin yazdığını da gördüm. Otur yine de. Çay ayrı, haber ayrı.', 'k7_haber_hayri'],
      [N, 'Kemal Usta önlüğünün cebine elini sokuyor. Kaptan’ın zarfı hâlâ orada; düğmesi ilikli.', 'zarf_bekle'],
      ['kemal', 'Kaptan gelmedi. Artık açabiliriz.', 'zarf_bekle']],
      ipucu: 'Kemal Usta perşembe gecesi de, bugün de çok şey gördü. Neyi sorduğun, kimin aklanacağını belirler.',
      choices: [
        { t: 'Kaptan’ın zarfını Kemal Usta’yla birlikte aç.', to: 'h3a', set: 'kemalle_okudun', delil: 'sozlesme_2004', if: 'zarf_bekle' },
        { t: '“Usta, perşembe gecesi Kaptan’a çay götürdün mü?”', to: 'h3b', set: 'kemal_hayri' },
        { t: '“Vakıf. Sevim Hanım ne yapacak, bir şey duydun mu?”', to: 'h3c', set: 'kemal_vakif' }] },

    h3a: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Zarfın içinden noterlik kâğıdı çıkıyor: Beyoğlu 14. Noterliği, 12 Mart 2004. Nazlı Erk, Son Vapur romanının bütün haklarını Cemal Ulubay’a devrediyor. Tanık: Hayri Kaya.'],
      [N, 'Kaptan’ın notu iliştirilmiş: “Bu kâğıdı yirmi iki yıl sakladım. Tanık oldum; tanıklık etmedim.” Altta küçük bir not daha var: “Lodos Yayınları. Yarışma nüshası geri çekildi.”'],
      ['kemal', 'Lodos. Cihangir’de bir sahaf var bu adla. Yayınevi kapanınca kitapçı olmuş.']],
      next: 'h3d' },

    h3b: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      ['kemal', 'Götürdüm. On bir yirmi beşte. Cemal Bey’in çayından sonra. Kaptan dümendeydi, telsizin başında. Bardağı aldı, teşekkür etti.'],
      ['kemal', 'O gece bardağını bana geri getirmedi. İlk kez. Köşkte kaldı. Pervazda, yanında seyir defteri açıktı.'],
      [N, 'On bir yirmi beşte dümende olan bir adam, on bir otuzda salonda bir yapımcıyı öldüremez.']],
      next: 'h3d' },

    h3c: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      ['kemal', 'Sevim Hanım Suat Bey’e gitmiş. “Vakıf benim payımdan kurulsun” demiş. “Başkanı da o kadın olsun. Kocam öyle istemiş.”'],
      ['kemal', 'O kadın dediği senarist. Sevim Hanım ona da bir şans veriyor. Bu vapurda herkes birine bir şans veriyor.'],
      [N, 'Kemal Usta termosun kapağını kapatıp başını sallıyor. “Benim adım da ilk sırada” diyor. “Hayatımda ilk kez bir şeyin başındayım.”']],
      next: 'h3d' },

    h3d: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Kalkarken Kemal Usta sana bir adres yazıyor: Cihangir, Lodos Sahaf. “Lale Hanım” diyor. “Eskiden editördü. Nazlı’nın romanını o okumuş, ilk.”'],
      [N, 'Rıhtımın ucunda bir martı iniyor ama iki ayağı var. Kemal Usta bakıp başını sallıyor; Fikret değil.'],
      [N, 'Gişenin camına bir görevli afiş yapıştırmaya uğraşıyor; rüzgâr afişin köşesini durmadan kaldırıyor. “Nilüfer Hanım’ın son seferi. Perşembe, 23.15. Veda.”']],
      soru: 'Rüzgâr afişi kaldırıyor. Ne yapıyorsun?',
      ipucu: 'Son sefer herkesin olacak. Afişi kim astıysa, o gece oraya bakar.',
      choices: [
        { t: 'Köşesini tut, görevliyle birlikte as.', to: 'h3e', set: 'v8_afis_as' },
        { t: 'Afişin fotoğrafını çekip panona gönder.', to: 'h3e', set: 'v8_afis_foto' }] },

    h3e: { set: 'iskele', mood: 'iskele', on: ['kemal'], lines: [
      [N, 'Afişi dört köşesinden bantlıyorsunuz. Kemal Usta uzaktan bakıp “Eğri oldu” diyor, ama yanına gelip bir bant da o yapıştırıyor.', 'v8_afis_as'],
      [N, 'Fotoğrafı çekiyorsun. Ekranda afiş ve camda kendi yüzün üst üste görünüyor; arkanda Kemal Usta termosunu kapatıyor.', 'v8_afis_foto'],
      ['kemal', 'Son sefere ben de binerim. Çay ocağını kurarım. On altı yılın son çayı.']],
      next: 'h4' },

    h4: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Cihangir’in dik bir sokağında, bir merdivenin dibinde küçük bir sahaf. Kapının üstünde solmuş harflerle “Lodos” yazıyor; içeride kâğıt ve toz kokusu var. Tezgâhın üstünde tekir bir kedi uyuyor.'],
      [N, 'Tezgâhın arkasında altmışlarında, kızıla boyanmış kısa saçlı bir kadın kitap ciltliyor. Gözlüğünü burnunun ucuna indirip sana bakıyor.'],
      ['lale', 'Gazeteci. Seni bekliyordum. Kemal Usta aradı. Nazlı’yı soracaksın.'],
      ['lale', 'Ben Lale. Yirmi iki yıl önce Lodos Yayınları’nın editörüydüm. Şimdi kitapların cesetlerini satıyorum.'],
      [N, 'Camlı bir rafın ortasında koyu yeşil, sırtı bomboş bir cilt duruyor. Üstünde ne ad var ne başlık. Rafın yanındaki duvarda raptiyeyle tutturulmuş solgun bir kartpostal duruyor.']],
      next: 'g8ara' },

    g8ara: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      ['lale', 'Bak bakalım. Bu dükkânda her şey bir yerde duruyor. Yirmi iki yıldır kimse bir şeyi yerinden oynatmadı.']],
      ipucu: 'Bir sahafta en eski şey en arkadadır. En önemli şey ise en göz önünde.',
      oyun: { tur: 'ara', soru: 'Sahafta 2004’ten ne kalmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masada sırtı boş, koyu yeşil bir cilt. İçinde hiç sayfa yok; bir romanın kapağı için ciltletilmiş ve hiç doldurulmamış.' },
          { yer: 'tezgah', ad: 'Gri sandalye', t: 'Gri sandalyenin üstünde lastikle bağlı bir dosya: “İlk Roman Yarışması 2004.” En üstte bir e-posta çıktısı var. Gönderen: sonvapur2004.' },
          { yer: 'duvar', ad: 'Beyaz duvar', t: 'Beyaz duvara iğnelenmiş eski bir kartpostal: Karaköy iskelesi, 1960’lar. Arkasında küçük, dik bir yazı var.' },
          { yer: 'tablo', ad: 'Duvardaki çerçeve', bos: true, t: 'Çerçevede bir yayınevi logosu: rüzgârda eğilmiş bir mum. Altında “1998-2006” yazıyor.' },
          { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Kanepenin üstünde bir kedi uyuyor. Lale Hanım “Müşteri değil, ortak” diyor.' }],
        sonucMetni: { tamam: 'Bir boş cilt, bir e-posta adresi, bir kartpostal. Yirmi iki yıl önce burada bir roman doğmuş ve gömülmüş.', eksik: 'Lale Hanım gözlüğünü indiriyor. “Yeter” diyor. “Gel, ben anlatayım.”' } },
      choices: [
        { t: 'Sahafta 2004’ü buldun.', to: 'h4b', sonuc: 'tamam', set: 'g8_sahaf_tam', delil: 'eposta_2004', adim: 'v8_iz.sahaf' },
        { t: 'Sahafa şöyle bir baktın.', to: 'h4b', set: 'g8_sahaf_yarim' }] },

    h4b: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Dosyadaki e-posta adresi gözünün önünde duruyor: sonvapur2004. Perşembe akşamı seni son vapura çağıran e-posta da aynı adresten gelmişti.', 'g8_sahaf_tam'],
      ['lale', 'Nazlı romanı yarışmaya e-postayla yolladı. On yedi yaşındaydı babası öldüğünde, on sekizinde bitirdi. Sonra bir gün sırılsıklam geldi, daktilo sayfalarını elden getirdi.'],
      ['lale', 'Romanı kabul ettik. Basacaktık. Yapım şirketinden biri dizi hakkı için okumak istedi. Cemal Ulubay. Genç, uzun paltolu.'],
      ['lale', 'Son bölümü okuyunca bembeyaz oldu. Nazlı’ya sordu: “Bu defter kısmını kim anlattı sana?” Nazlı “Kimse” dedi, “hayal ettim.”'],
      [N, 'Lale Hanım cildi raftan alıp sana uzatıyor. Ağırlığı yok; içi bomboş.'],
      ['lale', 'Kapıdan çıkarken bana döndü. “Bu kız iyi yazıyor” dedi. “Çok iyi. Bu yüzden yayımlanamaz.”']],
      ipucu: 'Lale Hanım yirmi iki yıldır bunu anlatacak birini bekliyormuş. Ne sorduğun, hangi kâğıdı sana vereceğini belirler.',
      choices: [
        { t: '“Noterde ne oldu?”', to: 'h4c', set: 'lale_sozlesme' },
        { t: '“Romanın son bölümünde ne vardı?”', to: 'h4d', set: 'lale_bolum' },
        { t: '“Duvardaki kartpostalı kim yazdı?”', to: 'h4e', set: 'lale_mektup', delil: 'ilk_cumle' }] },

    h4c: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      ['lale', 'Beyoğlu’nda bir noterin koridorundaydım. Nazlı içeride imza attı. Cemal’in yanında genç, gözlüklü bir avukat vardı. Bir de apoletli bir kaptan; hiç sesini çıkarmadı.'],
      ['lale', 'Kaptan imzasını atarken tarihi bile yazamadı, eli titriyordu. Ben bağırdım. Ertesi gün kovuldum. Yayınevi iki yıl sonra kapandı.'],
      [N, 'Genç, gözlüklü avukat Suat Demirel. Sesini çıkarmayan kaptan Hayri Kaya.']],
      next: 'h4f' },

    h4d: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      ['lale', 'Kaptanın son gecesi. Nazlı onun yolcu defterinin son sayfasını hayal edip yazmıştı. Ezberimde hâlâ.'],
      ['lale', '“Bu gece bir genç adam vapuru satın aldı. Fırtınayı da satın aldığını sanıyor. Kızım iskelede bekliyor. Ona söyleyin; bitmedi, durdu.”'],
      [N, 'Cemal o sayfayı okuyunca bembeyaz olmuş. Çünkü o defter gerçekti ve o gece onun paltosunun altındaydı.']],
      next: 'h4f' },

    h4e: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Hanım kartpostalı duvardan indirip çeviriyor. Küçük, dik bir yazı: “Son vapur kimseyi beklemez; ben bekleyeceğim, kitabım çıkana kadar. Nazlı. Nisan 2004.”'],
      ['lale', 'Babası hikâyelerin sonuna nokta ile virgülü birlikte koyarmış. Nazlı da öyle yapar. Cümlenin ortasında bir nefes. Bitmedi, durdu.'],
      [N, 'Romanın ilk cümlesi, Rıza Kaptan’ın sözü, perşembe gecesinin e-postası. Hepsi aynı elden, aynı işaretle.']],
      next: 'h4f' },

    h4f: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Lale Hanım boş cildi tezgâhın üstüne bırakıyor. Parmaklarıyla sırtını okşuyor; deri, yirmi iki yılda yumuşamış.'],
      ['lale', 'Bunu Nazlı’nın kitabı için ciltlettim. Kapakta adı en büyük harfle olacaktı. Hiç dolmadı.'],
      ['lale', 'Sana vereyim mi? Belki bir gün sen doldurursun. Ya da o doldurur. Ya da hiç kimse.'],
      [N, 'Cildi açınca boş sayfaların yerinde tek bir şey duruyor: kurumuş, kâğıt gibi incelmiş beyaz bir karanfil. Sapına ince bir ip bağlanmış.'],
      ['lale', 'Onu Nazlı koydu, daktilo sayfalarını getirdiği gün. “Babamın cenazesinden” dedi. “Kaptan Hayri getirmişti. Kitabın içinde dursun.”'],
      ['lale', 'Bir şey daha. Nazlı’yı yazarken onu bir canavar gibi yazma. On yedi yaşında bir kızdı ve babasını bekliyordu.']],
      ipucu: 'Lale Hanım sana bir şey emanet etmek istiyor. Almak, bir hikâyenin sonunu üstlenmek gibi.',
      choices: [
        { t: 'Cildi al. “Bir gün dolacak.”', to: 'h4g', set: 'v8_cilt_aldin', guven: { nazli: +1 } },
        { t: '“Sizde kalsın. Ben onu dolduracak kişi değilim.”', to: 'h4g', set: 'v8_cilt_birak' }] },

    h4g: { set: 'kafe', mood: 'safak', on: ['lale'], lines: [
      [N, 'Cildi koltuğunun altına alıyorsun. Kedi tezgâhtan atlayıp seni kapıya kadar geçiriyor.', 'v8_cilt_aldin'],
      [N, 'Lale Hanım cildi camlı rafa, eski yerine koyuyor. Kedi tezgâha atlayıp onun bıraktığı boşluğa kıvrılıyor.', 'v8_cilt_birak'],
      [N, 'Kurumuş karanfil tezgâhın üstünde kalmış. Lale Hanım ona bakıyor, sonra sana.'],
      ['lale', 'Yarın Hayri’nin cenazesi. Bunu biri ona geri götürmeli. Ben gidemem; Nazlı beni görünce ağlar, ben de ağlarım.']],
      soru: 'Kurumuş karanfili ne yapıyorsun?',
      ipucu: 'Yirmi iki yıllık bir çiçek kimin elinde olursa, ona bir şey hatırlatır.',
      choices: [
        { t: 'Bir zarfa koyup cebine al.', to: 'h5', set: 'v8_kuru_karanfil' },
        { t: '“Sizde kalsın, Lale Hanım. Sizin hatıranız.”', to: 'h5', set: 'v8_karanfil_lale' }] },

    h5: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Öğleden sonra Kadıköy çarşısındasın, Güneşlibahçe Sokağı’nda. Bir manav tezgâhının arkasında Fehime Teyze, kızının tezgâhında mandalina diziyor.'],
      ['fehime', 'Gazeteci. Gel, bak, bunlar Rize’den. Kızım satıyor, ben diziyorum. Ben vapurda uyurum ama burada hiç uyumam.'],
      [N, 'Mandalinaları piramit gibi diziyor, her birini avucunda bir tur çevirip yerine koyuyor. Gözü bir an senin yüzüne, bir an tezgâha gidiyor.'],
      [N, 'Polise “Uyuyordum” demişti. Ama perşembe gecesi kucağındaki filesine biri dokunsa uyanırdı.'],
      [N, 'Tezgâhın öbür ucundan kızı geliyor, elleri belinde. “Gazeteci misiniz? Annemi rahat bırakın. Polis de geldi, siz de geldiniz; müşteri kaçıyor.”']],
      soru: 'Fehime Teyze’nin kızı seni kovuyor. Ne yapıyorsun?',
      ipucu: 'Bir tezgâhın sahibi, kimin müşteri kimin dert olduğunu hemen anlar.',
      choices: [
        { t: '“İki kilo mandalina. En iyisinden.”', to: 'h5k', set: 'v8_kiz_aldin' },
        { t: '“Gazeteciyim ama annenizi korumaya geldim.”', to: 'h5k', set: 'v8_kiz_dur' },
        { t: 'Bir şey deme. Kızın öğle arasını bekle.', to: 'h5k', set: 'v8_kiz_bekle' }] },

    h5k: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Kız iki kiloyu tartıyor, üstüne bir tane fazla atıyor. Yüzü yumuşuyor. “Annem hep sizi anlatıyor zaten” diyor ve kasaya dönüyor.', 'v8_kiz_aldin'],
      [N, 'Kız kaşlarını çatıyor. “Herkes korumaya gelir” diyor. “Sonra annem gazetede çıkar.” Yine de bir adım geri çekiliyor.', 'v8_kiz_dur'],
      [N, 'Kırk dakika bekliyorsun. Kız sonunda önlüğünü çıkarıp karşıdaki köfteciye gidiyor. Fehime Teyze sana göz kırpıyor.', 'v8_kiz_bekle']],
      next: 'g8kanit' },

    g8kanit: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      ['fehime', 'Bir şey mi soracaksın evladım? Sorma da göster. Ben laftan çok şeye inanırım.']],
      ipucu: 'Fehime Teyze bir şeyi kaybetti. Onu bulan birine kapısını açar.',
      oyun: { tur: 'kanit', kim: 'fehime', soru: 'Fehime Teyze’ye ne gösteriyorsun?', esyalar: [
        { id: 'mandalina', ad: 'Kaptan’ın mandalinası', t: 'Adli Tıp’ın raporunda: Kaptan’ın sağ cebinde kurumuş bir mandalina.', sonuc: 'dogru', tepki: 'Fehime Teyze’nin elleri duruyor. “On ikinci” diyor. “Merdivende Kaptan’ın ceketine düşmüştü. Demek yanında götürmüş.”' },
        { id: 'kart', ad: 'Komiser’in kartviziti', t: 'Komiser Feride Aksoy, Kadıköy Emniyeti.', sonuc: 'yanlis', tepki: 'Fehime Teyze karta bakıp tezgâha geri dönüyor. “Polis bana bir kere sordu” diyor. “Bir kere yeter.”' },
        { id: 'simit', ad: 'Metin’in simidi', t: 'Sabah kapında bıraktığı poşetten kalan son simit.', sonuc: 'komik', tepki: 'Fehime Teyze simide bakıyor. “Makinistin mi?” diyor. “Kızardı mı verirken?” Gülümsüyor.' }],
        sonucMetni: { dogru: 'Fehime Teyze tezgâhın arkasından çıkıp seni bir tabureye oturtuyor.', yanlis: 'Fehime Teyze bir süre susuyor. Sonra yine de bir tabure çekiyor.', komik: 'Fehime Teyze gülerek bir tabure çekiyor.' } },
      choices: [
        { t: 'Fehime Teyze’nin güvenini kazandın.', to: 'h5b', sonuc: 'dogru', set: 'mandalina_anlattin', adim: 'v8_iz.fehime' },
        { t: 'Fehime Teyze yine de oturttu.', to: 'h5b', set: 'mandalina_aldin' }] },

    h5b: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      ['fehime', 'Uyumuyordum. Bir göz açık uyurum ben. Fırtına başlayınca yazar kadın kalktı. Lavaboya dedi ama lavaboya gitmedi.'],
      ['fehime', 'Salonun arka kapısından çıktı. Yağmura, güverteye. Altı, yedi dakika sonra döndü, sırılsıklam. Peçeteyle sildi kendini, peçeteyi dört kere katladı, cebine koydu.'],
      [N, 'Fehime Teyze bir mandalinayı avucunda sıkıyor. Kabuğundan acı bir koku yükseliyor.'],
      ['fehime', 'Polise söylemedim. Kimseyi yakmak istemedim, evladım. Kızım dedi ki “Anne, sen karışma.” Ben de karışmadım. Ama Kaptan’ı öldü diye katil yaptılar.'],
      ['fehime', 'Söyle bana. Ben bunu kime anlatayım? Anlatırsam o kadına ne olur? Anlatmazsam Kaptan’a ne olur?']],
      soru: 'Fehime Teyze’ye ne diyorsun?',
      ipucu: 'Bir tanık bir dosyayı değiştirir. Ama yaşlı bir kadını bir davanın ortasına koymak da bir seçim.',
      choices: [
        { t: '“Komiser’e anlatın. Gerekirse herkesin önünde.”', to: 'h5c', set: 'k8_fehime_tanik', delil: 'fehime_tanik', guven: { komiser: +1 },
          buyuk: 'Fehime Teyze tanıklık etmeye razı oldu.' },
        { t: '“Kimseye anlatmayın. Bunu ben hallederim. Siz karışmayın.”', to: 'h5d', set: 'k8_fehime_birak', guven: { fikret: +1 },
          buyuk: 'Fehime Teyze’yi davanın dışında tuttun.' }] },

    h5c: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      ['fehime', 'Peki. Kaptan’ın hatırına. Yirmi yıl bana her perşembe “Hoş geldin Fehime Hanım” dedi. Bir kere de ben ona bir şey diyeyim.'],
      [N, 'Fehime Teyze önlüğünü çıkarıp katlıyor. Kızına seslenip tezgâhı ona bırakıyor; Komiser’e kendisi gidecekmiş.'],
      [N, 'Kızı itiraz etmiyor. Mandalina poşetini sana uzatırken “Annemi yalnız bırakmayın” diyor.', 'v8_kiz_aldin'],
      [N, 'Kızı arkandan bağırıyor: “Gazeteye çıkarsa sizi bulurum!” Fehime Teyze elini sallıyor, dönüp bakmıyor.', 'v8_kiz_dur']],
      next: 'h6' },

    h5d: { set: 'sokak', mood: 'safak', on: ['fehime'], lines: [
      [N, 'Fehime Teyze uzun uzun yüzüne bakıyor, sonra başını sallıyor. Bir mandalina alıp avucuna bırakıyor.'],
      ['fehime', 'Al. Bu da senin payın. Martıya da ver birini, tek ayaklıya. O da benim gibi; her şeyi görür, kimseye söylemez.']],
      next: 'h6' },

    h6: { set: 'iskele', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Kadıköy iskelesinin önünde bir çiçekçi var. Nazlı tezgâhın önünde duruyor; kollarının arasında bir kucak beyaz karanfil.'],
      ['nazli', 'Yarın cenaze. Babamın cenazesine Hayri bir kucak beyaz karanfil getirmişti. Yirmi iki yıl önce. Ben de getireceğim.'],
      [N, 'Karanfillerin sapını dört kez katlanmış bir peçeteyle sarıyor. Siyah, ince kazağı yine paltosunun altında.'],
      [N, 'Lale Hanım’ın tezgâhında bıraktığın kuru karanfil aklına geliyor. Söylemiyorsun.', 'v8_karanfil_lale'],
      ['nazli', 'Komiser sana güveniyor. Benimle konuşurken bile senin adını anıyor. Yarın sen de gelecek misin?']],
      ipucu: 'Nazlı sana karanfillerini gösteriyor. Ne söylediğin, onun yarın sana nasıl bakacağını belirler.',
      choices: [
        { t: '“sonvapur2004. Bu adresi hâlâ kullanıyor musun?”', to: 'h6a', set: 'nazliya_eposta', if: 'delil_eposta_2004', guven: { nazli: -1 } },
        { t: '“Bir tanık var. Perşembe gecesi güverteye çıktığını gören biri.”', to: 'h6b', set: 'fehimeyi_soyledin', if: 'k8_fehime_tanik', guven: { nazli: -2 } },
        { t: 'Bir karanfil al, onunkilerin arasına koy.', to: 'h6c', set: 'karanfil_aldin', guven: { nazli: +1 } },
        { t: 'Cebindeki kuru karanfili ona uzat.', to: 'h6d', set: 'v8_karanfil_verdin', if: 'v8_kuru_karanfil' }] },

    h6d: { set: 'iskele', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı zarfı açıp kurumuş karanfile bakıyor. Bir süre hiç kıpırdamıyor; çiçekçinin radyosu bir şarkıyı bitirip öbürüne geçiyor.'],
      ['nazli', 'Lale’de miydi bu? Yirmi iki yıl. Ben atıldığını sanıyordum.'],
      [N, 'Kuru karanfili taze olanların tam ortasına yerleştiriyor, sapını peçetesinin altına sıkıştırıyor. Teşekkür etmiyor. Ama gitmeden önce bir kere omzuna dokunuyor.']],
      next: 'h7' },

    h6a: { set: 'iskele', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı yüzünü kaldırıp gülümsüyor. İlk kez bu kadar uzun gülümsüyor.'],
      ['nazli', 'Romanımın adı ve bitirdiğim yıl. O adresi yirmi iki yıldır açmadım. Biri açmış demek.'],
      [N, 'Cevap beklemiyor. Karanfilleri göğsüne bastırıp iskeleye yürüyor.']],
      next: 'h7' },

    h6b: { set: 'iskele', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Nazlı’nın yüzünde hiçbir şey kıpırdamıyor. Yalnızca karanfillerden biri elinden kayıp yere düşüyor.'],
      ['nazli', 'Fehime Hanım. Bir göz açık uyur. Biliyordum. Herkes bir şey görür bu vapurda.'],
      [N, 'Yere düşen karanfili almıyor. Arkasını dönüp kalabalığın arasında kayboluyor.']],
      next: 'h7' },

    h6c: { set: 'iskele', mood: 'safak', on: ['nazli'], lines: [
      [N, 'Bir karanfil alıp onunkilerin arasına koyuyorsun. Nazlı bir an duruyor, sonra çiçekçiden bir tane daha alıp seninkinin yanına ekliyor.'],
      ['nazli', 'Biri senin için, biri benim için. Kaptan hangisini hak etti, bilmiyorum.']],
      next: 'h7' },

    h7: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], adim: 'v8_iz.iz', delil: 'kalem_izi', lines: [
      [N, 'Akşam yedi. Komiser seni emniyetin laboratuvarına çağırıyor. Masa lambasının altında Kaptan’ın seyir defterinden boş bir sayfa duruyor; yırtılan sayfanın hemen altındaki.'],
      ['komiser', 'Laborant fotoğrafını çekti, iki hafta demişlerdi, iki günde çıkardılar. Ama ben bir kere de eski usul görmek istiyorum.'],
      [N, 'Komiser bir kurşun kalemi yan yatırıp sana uzatıyor. Laborant masanın öbür ucunda, eldivenleriyle bekliyor.']],
      soru: 'Kalem izini nasıl okuyorsun?',
      ipucu: 'Bir yazıyı kendi elinle açmak, onu okumaktan başkadır.',
      choices: [
        { t: 'Kalemi al, sayfanın üstünde kendin gezdir.', to: 'h7r', set: 'v8_iz_sen' },
        { t: '“Delile ben dokunmayayım.” Fotoğrafa bak.', to: 'h7r', set: 'v8_iz_foto' }] },

    h7r: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Kalemin yan yüzü kâğıdın üstünde hışırdıyor. Grinin içinden iri, yuvarlak harfler bir bir çıkıyor; en son yazılan iki kelimede kalem neredeyse kâğıdı yırtmış.', 'v8_iz_sen'],
      [N, 'Laborant fotoğrafı ışıklı panoya asıyor. Harfler gri bir sisin içinden okunuyor; Komiser eliyle bir satırı gösteriyor.', 'v8_iz_foto'],
      [N, '“Perşembe. 23.29. Fırtına. Güvertede bir kadın. Şemsiyesiz. Arka kapıdan çıktı, sürgülü kapıya yürüdü. Girdi.”'],
      [N, '“23.34. Aynı kadın çıktı. Arka kapıya. Islak.” Altında, iki kere üstünden geçilmiş iki kelime: “Rıza’nın kızı.”'],
      ['komiser', 'Kaptan on biri yirmi dokuzda köşkteydi. Katil değil, tanıktı. Ve tanıklığını yazdı, sonra yırttı.'],
      [N, 'Elin grafitten simsiyah olmuş. Komiser bir peçete uzatıyor; peçeteyi katlamadan, buruşturup çöpe atıyorsun.', 'v8_iz_sen'],
      ['komiser', 'Senarist pazar gecesi Karaköy’de olduğunu söyledi, sonra Hasköy’de olduğunu. Bana yalan söyledi; size de.', 'k7_sakla'],
      ['komiser', 'Şimdi bir karar vereceğim, sizin de fikrinizi istiyorum. Onu bu gece çağırayım mı, yoksa bekleyeyim mi?']],
      soru: 'Komiser’e ne diyorsun?',
      ipucu: 'Şimdi çağırırsan Nazlı her şeyi bilerek gelir. Beklersen son seferde, geçen perşembeki yerinde olur.',
      choices: [
        { t: '“Şimdi çağırın. Her saat bir yalan daha demek.”', to: 'h7a', set: 'k8_cagir',
          buyuk: 'Nazlı’nın hemen çağrılmasını istedin.' },
        { t: '“Bekleyin. Son seferde, geçen perşembeki yerinde.”', to: 'h7b', set: 'k8_bekle', guven: { komiser: +1 },
          buyuk: 'Son sefere kadar beklemeyi seçtin.' }] },

    h7a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser', 'nazli'], lines: [
      [N, 'Bir saat sonra Nazlı geliyor; bu sefer yanında bir avukat var. Komiser fotoğrafı masaya koyuyor.'],
      ['nazli', 'Kaptan beni korumak için yazdı onu. Katil olduğunu biliyordu; benim üstüme bir gölge düşsün istedi, sonra kendi itiraf edecekti. Edemedi.'],
      [N, 'Avukat bir şey fısıldıyor. Nazlı başka tek kelime etmiyor. Yarım saat sonra çıkıp gidiyor.'],
      ['komiser', 'Şimdi biliyor ki biliyoruz. Bundan sonra her adımını hesaplayacak.']],
      next: 'h7c' },

    h7b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      ['komiser', 'Bekleyeceğim. Nilüfer Hanım emekliye ayrılıyor; perşembe gecesi son seferini yapacak. Karaköy, yirmi üçü on beş.'],
      ['komiser', 'Savcıdan izin alacağım. Herkes geçen perşembeki yerinde olacak. Aynı saat, aynı salon, aynı çay.'],
      [N, 'Komiser fotoğrafı dosyasına koyuyor. “Senarist de gelecek” diyor. “Gelmezse zaten cevabımızı almış oluruz.”'],
      ['komiser', 'Karaköy’de afişi asmışlar bile. Biri eğri asmış; sabah gördüm.', 'v8_afis_as']],
      next: 'h7c' },

    h7c: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Gece Moda’daki eve dönüyorsun. Panonun ortasına kalem izinin fotoğrafını iğneliyorsun; “Rıza’nın kızı” iki kere çizilmiş.'],
      [N, 'Balkonda Metin oturuyor; sabah gitmiş, akşam yine gelmiş. Elinde iki gazoz, omzunda bir battaniye.', 'metin_iceri'],
      [N, 'Telefonun titriyor. Ece arıyor. Bir de Tarık Abi’den bir mesaj: “Yarın cenaze vapurunda ol. Yazmasan da ol.”']],
      ipucu: 'Bu gece yanında kim olduğu, yarın cenazede yanında kimin duracağını belirleyebilir.',
      choices: [
        { t: 'Balkona çık, battaniyenin yarısını al.', to: 'h8', set: 'metinle_kaldin', guven: { metin: +1 } },
        { t: 'Ece’nin telefonunu aç.', to: 'h8', set: 'ece_aradin8', guven: { ece: +1 } },
        { t: 'Telefonu sessize al, panonun önünde yalnız yaz.', to: 'h8', set: 'yalniz_yazdin' }] },

    h8: { set: 'apartman', mood: 'gece', on: ['metin', 'ece'], lines: [
      [N, 'Battaniyenin altında omuz omuza oturuyorsunuz. Metin gazozunun kapağını parmağında çeviriyor. “Kaptan bana ilk düdüğü on iki yaşımda çaldırmıştı” diyor. “Sonra bir simit almıştı.”', 'metinle_kaldin'],
      ['ece', 'Yarın Nazlı Abla’nın yanına oturacağım. Cenazede. Biri yanında olmalı, ne yaptıysa yaptı. Yeni ayakkabı aldım bu arada. Topuksuz.', 'ece_aradin8'],
      [N, 'Panoya bakıp saatleri bir kez daha yazıyorsun: 23.22, 23.29, 23.31, 23.34, 23.50. Bir kadın, bir kapı, bir telefon, bir mesaj.', 'yalniz_yazdin'],
      [N, 'Gece yarısını yirmi geçe telefon bir kez daha çalıyor. Sevim Hanım.']],
      next: 'h9' },

    h9: { set: 'apartman', mood: 'gece', son: true, on: ['sevim'], lines: [
      ['sevim', 'Seni bekledim, ama bekleyemedim. Odayı açtım. Yalnız.', '!sevim_oda_evet'],
      ['sevim', 'Gel. Şimdi. Söz verdin; birlikte açacaktık. Kapının önünde oturuyorum, açmadım.', 'sevim_oda_evet'],
      ['sevim', 'Masanın üstünde kahverengi, deri kaplı bir defter var, kapağına bir çapa kazınmış. Yanında lastikle bağlı yirmi iki zarf. Her biri bir yıl. Hepsinin üstünde aynı ad: Nazlı Erk.', '!sevim_oda_evet'],
      ['sevim', 'Sonuncusu geçen perşembeye ait. Üstüne büyük harflerle yazmış: “BU AKŞAM VAPURDA YÜZÜNE SÖYLEYECEĞİM.”', '!sevim_oda_evet'],
      [N, 'Sevim’in sesi titremiyor ama nefesi kesik kesik. Bebek’teki evin bir odasında yirmi iki yıllık bir sessizlik açılmış.'],
      ['sevim', 'Gel. Bebek. Kapı açık.']],
      gelecek: 'Yirmi iki gönderilmemiş mektup, bir kaptanın son sayfası ve bir cenaze vapuru.' }
  }
};
