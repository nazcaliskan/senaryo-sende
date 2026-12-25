import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 9: "Kazandaki Kül"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: apartman (merdiven, bahçe kapısı), mahzen (kazan dairesi), resmi_daire (karakol), ev (7 numara).
// KARAKTERLER: lal, kaya, nalan, ferruh, remzi, gulseren, burak, ezgi.
// Okunan önceki bayraklar: k8_gece_lal / k8_gece_kaya / k8_gece_yalniz, k8_merdiven_sus / k8_merdiven_sor / k8_merdiven_kayit,
//   k7_selim_yuz / k7_selim_kayit / k7_selim_nalan, k7_remzi_kefil, burak_tanik, k6_oy_ferruh / k6_oy_lal / k6_oy_sen.
// Büyük kararlar: k9_kazan_nalan / k9_kazan_yalniz / k9_kazan_kaya (i0), k9_kul_al / k9_kul_selim / k9_kul_kayit (i1).
// Küçük bayraklar: selim_tut / selim_birak, plan_toplanti / plan_karakol, g9_sira_dogru / g9_sira_karisik, son_lal / son_kaya / son_kendin.
// Delil: yanik_fatura (yalnızca k9_kul_al yolunda).

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  gorevler: [
    { id: 'a9_kul', ad: 'Kazandaki kül', alt: 'Gece ikide kazan yanıyor. İçinde altı yıllık faturalar var.',
      adimlar: [{ id: 'kazan', ad: 'Kazan dairesine in' }, { id: 'sira', ad: 'Yarınki toplantıyı hazırla' }], gerek: 2,
      odul: { guven: { lal: +1 }, not: 'Lal sana daha çok güveniyor · sezon ipucu: yarın lobide bir isim söyleyeceksin.' } }],
  onceki: [
    ['Karanlık merdivende Ferruh Bey’i dinledin. “Ver şunu” dediğini söyledi.', 'k8_merdiven_sus'],
    ['Ferruh Bey’in yüzüne sığınaktaki cümleyi söyledin. Kapısını sertçe kapattı.', 'k8_merdiven_sor'],
    ['Ferruh Bey’i karanlık merdivende gizlice kaydettin.', 'k8_merdiven_kayit'],
    ['O gece Lal’in yanına oturdun.', 'k8_gece_lal'],
    ['O gece balkonda Kaya’nın kadehini aldın.', 'k8_gece_kaya'],
    ['O gece yalnız kaldın, kayıtların başında.', 'k8_gece_yalniz'],
    ['Savcılık keşfinde iki ses aynı çıktı. Ferruh Bey’in bastonuna el konuldu.']],
  nodes: {
    g9soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
      [N, 'Eski bir kazanın demir kapağı açık. İçinde kâğıtlar kıvrılıyor, kenarları önce kahverengiye, sonra siyaha dönüyor.'],
      [N, 'Bir faturanın köşesi alevden kaçıp küllüğe düşüyor. Mavi mürekkeple yazılmış iki kelime hâlâ okunuyor: “Denetlendi. F.”'],
      [N, 'Bir el o köşeyi tekrar ateşe itmek için uzanıyor.']],
      next: 'i0' },

    i0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 9 · Kazandaki Kül', on: ['lal', 'kaya'], lines: [
      [N, 'Gece iki. Kazan dairesinin bacasından çıkan duman bahçeyi doldurmuş. Merdivenin başındasın; terlikler, pijama ve telefonunun feneri.'],
      [N, 'Lal yanında, dedesinin kapısının önünden kalkmış. Gözleri merdivenin dibinde, yüzü bembeyaz.', 'k8_gece_lal'],
      [N, 'Kaya balkondan koşarak gelmiş, elinde hâlâ boş kadeh. “Yanık kâğıt” diyor. “Bu koku kâğıt.”', 'k8_gece_kaya'],
      [N, 'Kulaklığını boynuna atıp merdivene çıkmışsın. Yanında kimse yok; bütün bina uyuyor gibi.', 'k8_gece_yalniz'],
      [N, 'Bahçede kediler çamların altından bacaya bakıyor; hiçbiri miyavlamıyor.'],
      [N, 'Aşağıdan bir ses geliyor: bir kazan kapağının gıcırtısı ve bir adamın alçak sesle küfretmesi. Ferruh Bey’in sesi değil, daha genç.'],
      [N, 'Komiser apartmanın önünde, arabasında uyuyor olabilir. Ya da olmayabilir.']],
      ipucu: 'Aşağı nasıl indiğin, aşağıda kimi bulacağını ve kimin seni bulacağını belirler.',
      choices: [
        { t: 'Komiseri ara. Merdivenin başında bekle, kim çıkarsa gör.', to: 'i0b', set: 'k9_kazan_nalan', adim: 'a9_kul.kazan', guven: { nalan: +2 },
          buyuk: 'Kazana inmeden önce komiseri aradın.' },
        { t: 'Tek başına in. Feneri kapat.', to: 'i0b', set: 'k9_kazan_yalniz', adim: 'a9_kul.kazan', guven: { gulseren: +1 },
          buyuk: 'Kazan dairesine tek başına, karanlıkta indin.' },
        { t: '“Kaya, benimle gel.” Birlikte inin.', to: 'i0b', set: 'k9_kazan_kaya', adim: 'a9_kul.kazan', guven: { kaya: +2 },
          buyuk: 'Kazan dairesine Kaya’yla birlikte indin.' }] },

    i0b: { set: 'mahzen', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Komiser ikinci çalışta açıyor; sesi önce uykulu, sonra bir saniyede uyanık. “Kıpırdama” diyor. “İki dakika.” Sonra yine de iniyorsun, yavaşça, basamakları sayarak.', 'k9_kazan_nalan'],
      [N, 'Feneri kapatıp karanlıkta iniyorsun. Kulağın önden gidiyor: ateşin çıtırtısı, kâğıt hışırtısı, iki ayrı nefes. Aşağıda iki kişi var.', 'k9_kazan_yalniz'],
      [N, 'Kaya önden iniyor, sen arkasından. Kaya merdivenin ortasında dönüp “Bir şey olursa koşacağım, bilgin olsun” diyor. Koşmuyor.', 'k9_kazan_kaya'],
      [N, 'Kazan dairesinin kapısı aralık. İçeride turuncu bir ışık titriyor.']],
      next: 'i0c' },

    i1: { set: 'mahzen', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Merdiven sarı bir ışıkla doluyor. Aşağıda bir an her şey duruyor; sonra biri daha hızlı kâğıt koparmaya başlıyor.', 'ampul_yak'],
      [N, 'Karanlıkta on üç basamak sayıyorsun. On dördüncüde ayağın boşluğa basıyor; duvara tutunup duruyorsun. Necdet Bey’in düştüğü basamak.', 'ampul_karanlik'],
      [N, 'Kazanın önünde Selim Aksoy diz çökmüş, kucağındaki kalın bir klasörden sayfaları koparıp ateşe atıyor. Jöleli saçıyla hiç uyuşmayan, çizgili bir pijama üstü giymiş.'],
      [N, 'Kapının yanında Ferruh Bey duruyor. Bastonsuz, bir eli duvarda, öbüründe bir el feneri. Feneri sana çeviriyor.'],
      ['ferruh', 'Yedi numara. Siz uyumaz mısınız? Kızımın kocası kışlık hazırlık yapıyor. Eski kâğıtlar.'],
      [N, 'Selim seni görünce donuyor. Elindeki sayfa ateşin kenarında kıvrılmaya başlamış; köşesinde mavi mürekkep.'],
      ['ferruh', 'Selim, devam et. Yedi numara bize bir şey yapamaz. Bir ses kurgucusu bir kazanı durduramaz.'],
      [N, 'Klasörün sırtında Necdet Bey’in el yazısı okunuyor: “Asansör Bakım 2019-2024.” Dolaptaki dört parmaklık boşluk.']],
      ipucu: 'Ateşin içinde bir kâğıt, kapının önünde bir adam, cebinde bir telefon. Yalnızca birine yetişebilirsin.',
      choices: [
        { t: 'Küllüğe atıl. Yarım yanmış kâğıdı ateşin altından çek.', to: 'i1b', set: 'k9_kul_al', delil: 'yanik_fatura', guven: { nalan: +1 },
          buyuk: 'Kazanın ateşinden yarım yanmış bir faturayı çektin.' },
        { t: 'Selim’in önüne geç, kapıyı arkandan kapat. Kimse çıkmasın.', to: 'i1b', set: 'k9_kul_selim', guven: { gulseren: +1, remzi: +1 },
          buyuk: 'Kazan dairesinin kapısını kapatıp Selim’i içeride tuttun.' },
        { t: 'Kaydı başlat. “Selim Bey, kayınpederiniz size ne dedi?”', to: 'i1b', set: 'k9_kul_kayit', guven: { kaya: +1 },
          buyuk: 'Kazanın önünde Selim’i kayda aldın.' }] },

    i1b: { set: 'mahzen', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Küllüğe atılıyorsun. Ateşin sıcağı yüzüne vuruyor; parmakların kâğıdın kenarına değince yanıyor ama bırakmıyorsun.', 'k9_kul_al'],
      [N, 'Kâğıdın yarısı kurtuluyor: “Yükselen Asansör Ltd. Şti. Mart 2022. Aylık bakım.” Altında mavi mürekkeple “Denetlendi. F.”', 'k9_kul_al'],
      [N, 'Kapıyı arkandan kapatıp sırtını dayıyorsun. Selim üstüne yürüyor, seni omzuyla itiyor ama kapı açılmıyor. Arkanda klasörün son sayfaları alev alıyor.', 'k9_kul_selim'],
      [N, 'Kazanın içinde altı yıllık fatura kül oluyor. Ama Selim burada, Ferruh Bey burada ve kapı kapalı.', 'k9_kul_selim'],
      [N, 'Telefonun kırmızı ışığı yanıyor. Selim ateşe bakıp konuşmaya başlıyor; bir an kameraya baktığının farkında değil.', 'k9_kul_kayit'],
      ['ferruh', 'Selim, sus.', 'k9_kul_kayit'],
      [N, 'Selim susmuyor. “Kayınpederim yak dedi” diyor. “O gün lobide biri bana teknisyenleri sordu, kayınpederim o akşam ‘hemen yak’ dedi.”', 'k7_selim_yuz'],
      [N, 'Kazanın kapağı açık kaldıkça sıcak dalga dalga yüzüne vuruyor; kâğıt kokusu boğazına yapışıyor.'],
      [N, 'Ferruh Bey feneri yere bırakıp duvara dayanıyor. Bastonsuz bacakları titriyor.']],
      next: 'i1c' },

    i1c: { set: 'mahzen', mood: 'gece', on: ['ferruh'], lines: [
      ['ferruh', 'Necdet düştü. Düştü. Ben itmedim. Klasörü istedim, vermedi. “Altı yıl” dedi. “Altı yıl beni kandırdın Ferruh.” Kandırmadım. Kızım için yaptım.'],
      ['ferruh', 'Klasörü çektim, o da çekti. Merdivenin başındaydık. Sonra klasör elimde kaldı, Necdet merdivenin dibindeydi. Ampulü ben gevşettim. Karanlık olsun istedim.'],
      [N, 'Ferruh Bey bunu kimseye değil, kazana söylüyor. Selim’in elleri dizlerinin üstünde, ateşe bakıyor.'],
      [N, 'Merdivenden koşan ayak sesleri ve bir telsiz cızırtısı duyuluyor. Komiser kapıda, nefes nefese, elinde fener.', 'k9_kazan_nalan'],
      [N, 'Merdivenden koşan ayak sesleri. Remzi Efendi, pijamasıyla, elinde kazan dairesinin yedek anahtarı. Arkasından komiser.', 'k7_remzi_kefil'],
      [N, 'Kazanın içinde son sayfalar kıvrılıyor. Selim ellerini dizlerinden kaldırmıyor; avuçları isli.'],
      [N, 'Kazanın kapağının önünde ince bir kül yığını birikiyor; kimse ona bakmıyor.'],
      [N, 'Ferruh Bey’in nefesi hırıltılı. Kırk yıllık merdivenin dibinde, bastonsuz, ilk kez yaşlı görünüyor.'],
      [N, 'Komiser bütün konuşmayı duymamış. Kapıdan girip önce ateşe, sonra Ferruh Bey’e bakıyor. Senden bir cümle bekliyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Kızınız için mi?', y: 0, cevap: 'Kızım için. Her şey kızım için.' }, { t: '(kaydı açık tut)', y: 0 }, { t: 'Yalan söylüyorsunuz.', y: 0, cevap: 'Sesim yükseldi mi? Yükselmedi.' }] }],
      ipucu: 'Komiserin ilk duyacağı cümle, bu gecenin tutanağına girecek ilk cümle olacak.',
      choices: [
        { t: '“Komiserim, Selim klasörü yaktı. Ferruh Bey merdiveni anlattı.”', to: 'i1n', set: 'selim_tut', guven: { nalan: +1 } },
        { t: 'Bir şey söyleme. Komiser kendi görsün. Sen kenara çekil.', to: 'i1n', set: 'selim_birak' }] },

    i1n: { set: 'apartman', mood: 'safak', on: ['nalan', 'gulseren'], lines: [
      [N, 'Şafak. Apartmanın önünde iki polis arabası, mavi ışıkları sessizce dönüyor. Moda’nın sokakları boş; yalnızca bir simitçi ve iki kedi.'],
      [N, 'Selim kelepçeli, arka koltukta. Ferruh Bey kelepçesiz, bir memurun koluna girmiş; avukatı yolda. “İfade için” diyor komiser, “şimdilik.”'],
      ['nalan', 'Selim yaktığını kabul ediyor. Ölümü bilmediğini söylüyor. Ferruh Bey kazanda söylediklerini “şok” diye geri alacak, bilirim. Avukatı gelince sesi değişir.'],
      [N, 'Gülseren Hanım penceresinde, sabahlığıyla, kucağında Necdet adlı sarı kedi. Seninle göz göze geliyor ve başını bir kez sallıyor.'],
      [N, 'Yanık parmaklarına bakan komiser bir şey demeden arabasından ilk yardım çantasını getiriyor.', 'k9_kul_al'],
      [N, 'Bir taksi duruyor. İçinden siyah gözlüklü bir kadın iniyor: Defne, Ferruh Bey’in kızı. Babasının koluna değil, polis arabasının kapısına koşuyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'O zaman yetmez mi?', y: 0, cevap: 'Yetmez. Delil lazım. Sende ne varsa.' }, { t: '(Gülseren Hanım’a bak)', y: 0 }, { t: 'Siz ne düşünüyorsunuz?', y: 1, cevap: 'Benim ne düşündüğüm dosyaya girmez. Ama düşünüyorum.' }] }],
      next: 'i1y' },

    i1k: { set: 'resmi_daire', mood: 'safak', on: ['kaya', 'lal'], lines: [
      [N, 'Sabah beş. Karakolun bekleme salonunda bir sıra plastik sandalye, bir otomat ve sessize alınmış bir televizyon var. İfaden alınacak; sıra bekliyorsun.'],
      [N, 'Lal kapıdan koşarak giriyor, saçları dağınık; arkasında pijamasının üstüne montunu geçirmiş Kaya. Lal yanına oturup elini avucunun içine alıyor.'],
      ['lal', 'Dedemin klasörünü yakıyorlarmış. Altı yıl biriktirdiği her şeyi. Bir saat geç kalsan hiçbir şey kalmayacakmış.'],
      ['kaya', 'Kalmadı zaten. Ama adamın kendisi konuştu. Bir hâkim bir kazanın önünde konuştu. Bunu kimse yakamaz.'],
      [N, 'Televizyonda sabah haberleri başlıyor. Alt yazıda “Moda’da bir apartmanda yönetici ölümü” yazıyor. Lal başını çeviriyor.'],
      [N, 'Kaya otomattan iki çay alıp birini sana veriyor. “Koşmadım” diyor. “Fark ettin mi?”', 'k9_kazan_kaya']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Yetiştik ama.', y: 1, cevap: 'Yetiştiniz. Biliyorum. Teşekkür ederim.' }, { t: '(elini sık)', y: 0 }, { t: 'Bir kısmı kurtuldu.', y: 0, cevap: 'Bir kısmı. Dedem bir kısmıyla da yetinirdi.' }] }],
      next: 'i2' },

    i2: { set: 'resmi_daire', mood: 'safak', on: ['nalan'], lines: [
      [N, 'Sabah yedi. Karakol. Hiç uyumadın. Komiser önüne bir çay ve bir simit koyuyor.'],
      ['nalan', 'Laboratuvar erken çalıştı. Bastonun pirinç ucunun içinde sığınağın beton tozu ve mavi bir iplik var. Necdet Bey’in ceketi mavi.'],
      [N, 'Komiserin masasındaki sardunyada yeni bir yaprak çıkmış. Komiser saksıyı biraz pencereye çeviriyor.'],
      [N, 'Komiser raporu masaya bırakıp bir süre üstüne bakıyor. Sonra simidinden bir parça koparıp sana uzatıyor; yemediğini fark edince kendi ağzına atıyor.'],
      ['nalan', 'Avukat bir kat malikleri toplantısı istiyor. Ferruh Bey lobide “açıklama” yapacakmış. Bir hâkim son kez bir salona çıkmak istiyor.'],
      ['nalan', 'Ya lobide yaparız, herkesin önünde, ya da burada, karakolda, kapalı kapı. Hangisi?'],
      [N, 'Lobide herkes duyar; Ferruh Bey de konuşmaya alışkın. Karakolda ise kural komiserin.']],
      ipucu: 'Bir hâkim sahneyi sever. Ona sahne verirsen sen de sahnede olursun.',
      choices: [
        { t: '“Lobide olsun. Necdet Bey son sözünü o lobide söyledi.”', to: 'i2b', set: 'plan_toplanti', guven: { lal: +1, gulseren: +1 } },
        { t: '“Karakolda olsun. Bir hâkime sahne vermeyelim.”', to: 'i2b', set: 'plan_karakol', guven: { nalan: +1 } }] },

    i2b: { set: 'resmi_daire', mood: 'safak', on: ['nalan'], lines: [
      ['nalan', 'Peki. Lobide. Ama ben yönetirim. Ve sen konuşacaksın kulak. Bir haftadır herkesi dinleyen sendin.', 'plan_toplanti'],
      ['nalan', 'Akıllıca. Burada sandalyeler benim, zil de benim. Ama yine de sen konuşacaksın kulak.', 'plan_karakol'],
      ['nalan', 'Elindeki her şeyi sırayla anlatman lazım. Bir avukat bir boşluk bulursa oradan çıkar. Bu gece sıranı kur.'],
      [N, 'Koridorda Remzi Efendi, kasketi elinde, sıra bekliyor; seni görünce kasketi başına geri koyuyor.'],
      [N, 'Komiser kalkarken kapıda bir an duruyor. “Bir de” diyor, “yanlış bir isim söylersen, o kapıyı bir daha açamam.”']],
      next: 'i2k' },

    i2c: { set: 'apartman', on: ['remzi', 'gulseren'], lines: [
      [N, 'Öğleden sonra apartmanın önünde Remzi Efendi bahçe kapısını boyuyor. Gülseren Hanım yanında bir sandalyede, kedilere mama dağıtıyor; artık saklamıyor.'],
      ['gulseren', 'Yarın lobide bir isim söyleyeceksin, duydum. Halit derdi ki kaptan dümeni bırakmadan önce rüzgârı dinler. Sen de dinle.'],
      ['remzi', 'Kazanın küllerini ben temizlerim dedim, komiser izin vermedi. İyi ki vermedi.', 'k7_remzi_kefil'],
      ['remzi', 'Karakolda bir gece kaldım. Kimse benim için gelmedi. Hatice geldi. Neyse, geçti.', 'k7_tutun_git'],
      [N, 'Merdivende Defne oturuyor, üçüncü katla dördüncü kat arasında. Lal bir basamak aşağısında. İkisi konuşmuyor ama yan yana oturuyorlar.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Dinliyorum.', y: 1, cevap: 'Aferin. Rüzgâr da seni dinlesin.' }, { t: '(kediye mama ver)', y: 0 }, { t: 'Rüzgâr çok bu binada.', y: 0, cevap: 'Kırk yıldır. Alıştık.' }] }],
      next: 'i2e' },

    i2e: { set: 'apartman', on: ['lal'], lines: [
      [N, 'Merdivenden çıkarken Defne’yle Lal’in yanından geçiyorsun. Defne siyah gözlüklerini çıkarmış; gözleri şiş, makyajı akmış.'],
      [N, 'Defne alçak sesle bir şey söylüyor. Kulağın istemeden yakalıyor: “Babam bana hiç hayır demedi. Selim’in borçlarını da hiç sormadı. Ben de hiç sormadım.”'],
      ['lal', 'Dedem de bana hiç hayır demezdi. Bir kere dedi, polise git dedi. Ben de inatçı ihtiyar dedim.'],
      [N, 'Merdivenin ışığı otuz saniyede bir sönüyor; Defne her seferinde elini uzatıp yeniden yakıyor.'],
      [N, 'Defne başını Lal’in omzuna yaslamıyor; ikisi de dimdik oturuyor. Ama Defne’nin eli Lal’in elinin yanında, basamağın üstünde duruyor.'],
      ['lal', 'Senin suçun değil. Benim de değil. Ama bunu kimse bize söylemeyecek, biliyorsun.'],
      [N, 'Lal başını kaldırıp seni görüyor. Bir şey söyleyecek gibi oluyor, sonra gözleriyle merdivenin yukarısını gösteriyor: git, bunu biz konuşalım.']],
      ipucu: 'İki kadın bir basamakta oturuyor. Birinin babası, ötekinin dedesi için. Aralarına girip girmemek senin elinde.',
      choices: [
        { t: 'Durup Defne’ye bir şey söyle: “Başınız sağ olsun. Sizin için de.”', to: 'i2f', set: 'defne_konus', guven: { lal: +1 } },
        { t: 'Lal’in gözünü dinle. Sessizce yukarı çık.', to: 'i2f', set: 'defne_birak', guven: { lal: +1 } }] },

    i2f: { set: 'apartman', on: ['hulusi'], lines: [
      [N, 'Defne şaşırıp sana bakıyor, sonra başını sallıyor. “Kimse bana söylemedi bunu” diyor. “Siz söylediniz.” Lal’in elini tutuyor, bu sefer gerçekten.', 'defne_konus'],
      [N, 'Yukarı çıkarken arkandan Lal’in sesi geliyor; ne dediğini duymuyorsun. Ama Defne gülüyor, ağlarken.', 'defne_birak']],
      next: 'i2m' },

    i2h: { set: 'apartman', on: ['hulusi'], lines: [
      [N, 'Yukarıda, Hulusi on bir numaranın kapısındaki “Satılık” ilanını söküyor. Bant inatçı; ilanın yarısı kapıda kalıyor.'],
      ['hulusi', 'Komşu! İlan iptal. Satıcı karakolda, alıcı belli değil, komisyon yandı. Kazanla birlikte.'],
      ['hulusi', 'Bir şey diyeyim mi? Yirmi yıldır bu semtte ev satarım. İlk kez bir evi satamadığıma seviniyorum. Garip.'],
      [N, 'Hulusi ilanın kalan yarısını katlayıp cebine koyuyor. Sonra on iki numaranın kapısına bakıp bir şey diyecek oluyor ve vazgeçiyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Garip ama güzel.', y: 1, cevap: 'Güzel mi? Bilmem. Garip.' }, { t: '(bandı çek)', y: 0 }, { t: 'Komisyonun yandı yani.', y: 0, cevap: 'Yandı. Kül oldu. Neyse.' }] }],
      next: 'i2d' },

    i2d: { set: 'apartman', on: ['burak', 'ezgi'], lines: [
      [N, 'Dokuz numaranın kapısı açık. Burak aynanın karşısında, dar bir takımın içinde kravat bağlamaya çalışıyor. Ezgi bir dosya hazırlıyor.'],
      ['burak', 'Yarın konuşacağım. O gece duyduğum her şeyi. “Necdet, ver şunu.” “Seni bilirim.” Ezgi yazdı, ben ezberledim.', 'burak_tanik'],
      ['ezgi', 'Ezberden konuşma Burak. Hatırladığın gibi konuş. Ezber yalan gibi durur.', 'burak_tanik'],
      ['burak', 'Yarın lobiye gelirim ama konuşmam. Ezgi öyle istiyor. Ben de korkuyorum hâlâ.', 'burak_rahat'],
      [N, 'Ezgi’nin dosyasının kapağında düzgün bir etiket var: “Yükselen Asansör · sıralı.” Necdet Bey’in yazısına benzetmeye çalışmış.'],
      [N, 'Ezgi dosyayı kapatıp sana uzatıyor: Yükselen Asansör’ün bütün sicil kayıtları, düzgünce sıralanmış.']],
      next: 'i2z' },

    g9sira: { set: 'ev', on: ['lal'], lines: [
      [N, 'Burak’ın düğümü yamuk ama sağlam. Aynada kendine bakıp “Olmuş,” diyor, şaşırarak.', 'kravat_birlikte'],
      [N, 'Burak kravatı çıkarıp dosyanın üstüne bırakıyor. “Necdet Bey gibi,” diyor. Ezgi ilk kez gülüyor.', 'kravat_yok'],
      [N, 'Kapıyı kapatırken içeriden Ezgi’nin “Dur, ver şunu,” dediğini duyuyorsun. Sonra ikisinin de güldüğünü.', 'kravat_ezgi'],
      [N, 'Akşam dairende masaya her şeyi diziyorsun. Lal karşında, dedesinin yeşil defteriyle. “Dedem de toplantıdan önce böyle yapardı” diyor.']],
      ipucu: 'Önce sebep, sonra gece, sonra ses, en son ateş. Bir avukat atlanan halkadan girer.',
      oyun: { tur: 'sira', soru: 'Yarın lobide anlatacaklarını sırala.', hata: 3, kartlar: [
        'Dört yüz bin lira ve Yükselen Asansör.',
        'Necdet Bey’in on bir otuz sekiz mesajı.',
        'Gevşetilmiş ampul ve boş raf.',
        'On bir elli iki: kapı zili kaydı.',
        'Bastonun sesi ve ucundaki iplik.',
        'Kazandaki kül.'] },
      choices: [
        { t: 'Yarının sırasını kurdun.', to: 'i3', sonuc: 'dogru', set: 'g9_sira_dogru', adim: 'a9_kul.sira', guven: { lal: +1 } },
        { t: 'Sıra kafanda karıştı.', to: 'i3', set: 'g9_sira_karisik' }] },

    i3: { set: 'ev', mood: 'gece', on: ['lal', 'kaya', 'remzi'], lines: [
      [N, 'Gece. Masada bir hafta: bir mesaj, bir ampul, bir raf, bir kayıt, bir baston, bir kül.'],
      [N, 'Kapı çalıyor. Remzi Efendi elinde bir tepsi çayla geliyor, arkasından Kaya. Kaya’nın elinde bir kravat var, kendisine değil, sana.'],
      ['kaya', 'Yarın lobide konuşacaksın. Kravat lazım. Teyzemin kocasının. Bir kere bir mahkemede takmış.'],
      ['lal', 'Ben de yarın dedemin zilini getireceğim. Ne olursa olsun, toplantıyı o açsın.'],
      [N, 'Kaya kravatı sallıyor. “Teyzemin kocası o davayı kaybetmişti ama,” diyor. “Kravat suçsuz.”'],
      [N, 'Remzi Efendi çayları dağıtıp kapının yanında duruyor. Herkes sana bakıyor; bu gece de bir şey söylemen gerek.']],
      ipucu: 'Son geceyi kiminle geçirdiğin, yarın kimin gözünün sende olacağını belirler.',
      choices: [
        { t: 'Lal’le balkona çık. Dedesinden konuşun.', to: 'i3b', set: 'son_lal', guven: { lal: +1 } },
        { t: 'Kaya’nın kravatı bağlamasına izin ver. Biraz uzun sürsün.', to: 'i3b', set: 'son_kaya', guven: { kaya: +1 } },
        { t: 'Kulaklığı tak. Herkesi kibarca gönder. Delillerle yalnız kal.', to: 'i3b', set: 'son_kendin', guven: { nalan: +1 } }] },

    i3b: { set: 'ev', mood: 'gece', son: true, on: ['lal', 'kaya'], lines: [
      [N, 'Balkonda Lal dedesinin zilini dizine koymuş. “Bu zil yirmi iki yıl toplantı açtı” diyor. “Yarın bir toplantı daha açacak. Sonra emekli olsun.”', 'son_lal'],
      [N, 'Kaya kravatı boynuna geçirip düğümü yavaş yavaş atıyor. Parmakları bir an yakanda duruyor. “Yamuk oldu” diyor, düzeltmiyor.', 'son_kaya'],
      [N, 'Herkes gidince kulaklığı takıyorsun. Necdet Bey’in sesi: “Şahit ol.” Bir hafta önce neye şahit olacağını bilmiyordun. Şimdi biliyorsun.', 'son_kendin'],
      [N, 'Lal balkondan inerken on iki numaranın kapısına bakıyor. Hulusi’nin kartvizitini yırtıp atmış; parçalar paspasın kenarında.', 'lal_satma'],
      [N, 'Lal kapıda Hulusi’nin kartvizitini parmaklarının arasında çeviriyor; ne atıyor ne arıyor.', 'lal_sen'],
      [N, 'Lal kapıda dedesinin zilini bir kez çalıyor. “Satarım,” diyor. “Ama zil benimle gelir.”', 'lal_sat'],
      [N, 'Masada zil, kravat ve kulaklık yan yana duruyor. Remzi Efendi’nin çay tepsisi kapının yanında unutulmuş.'],
      [N, 'Yarın saat altıda lobide bir isim söyleyeceksin. Doğru isim, ama yetmeyen bir zincir de olabilir. Ya da yanlış bir isim.']],
      gelecek: 'Yarın son toplantı. Necdet Bey’in zili bir kez daha çalacak ve sen ayağa kalkacaksın.' },

    // ---- genişletme (2026-12): şafakta muhabir, Lal'in dairesi, belediyenin geri getirdiği kediler
    i1y: { set: 'sokak', mood: 'safak', on: ['hulusi'], soru: 'Muhabire ne diyorsun?', lines: [
      [N, 'Polis arabalarının arkasına beyaz bir minibüs yanaşıyor. Yan kapısından bir kameraman ve elinde mikrofon tutan genç bir kadın iniyor.'],
      [N, 'Arkalarında Hulusi var, ceketini düzeltiyor. “Ben aradım,” diyor sana, gururla. “Moda’da böyle bir şey olur da kimse bilmez mi?”'],
      [N, 'Muhabir mikrofonu yüzüne uzatıyor. “Kazan dairesine ilk inen sizmişsiniz. Bir hâkim mi? Ne gördünüz?” Kameranın kırmızı ışığı yanıyor.'],
      [N, 'Komiser arabanın kapısında, telsizle konuşuyor. Sana bakıyor ama bir şey demiyor.']],
      ipucu: 'Kamera bu sabah her şeyi ister. Ama yarın lobide konuşacak olan sensin, kamera değil.',
      choices: [
        { t: '“Soruşturma sürüyor. Komisere sorun.” Kameradan çekil.', to: 'i1y2', set: 'muhabir_nalan', guven: { nalan: +1 } },
        { t: '“Bir apartman yöneticisi dört yüz bin lirayı sordu. Cevabı merdivende verildi.”', to: 'i1y2', set: 'muhabir_konus' },
        { t: 'Hulusi’yi kameranın önüne it. “Hulusi Bey anlatsın, o aradı.”', to: 'i1y2', set: 'muhabir_hulusi' }] },

    i1y2: { set: 'sokak', mood: 'safak', on: ['hulusi'], lines: [
      [N, 'Muhabir hayal kırıklığıyla mikrofonu indiriyor. Komiser arabanın yanından sana başıyla küçük bir selam veriyor.', 'muhabir_nalan'],
      [N, 'Muhabirin gözleri parlıyor. Cümlen sabah haberlerine giriyor; komiser arabaya binmeden “Bir daha yapma kulak,” diyor, ama sesi kızgın değil, yorgun.', 'muhabir_konus'],
      [N, 'Hulusi kameraya dönüp üç dakika konuşuyor; iki kez “Moda’nın anahtarı” diyor. Muhabir sonunda kameramana “kes” işareti yapıyor.', 'muhabir_hulusi'],
      [N, 'Hulusi minibüsün arkasından el sallıyor, sonra telefonunu çıkarıp kendi videosunu çekmeye başlıyor.'],
      [N, 'Minibüs gidiyor. Kaldırımda bir kedi kameranın bıraktığı kablo parçasını kokluyor.']],
      next: 'i1k' },

    i2k: { set: 'apartman', on: ['lal'], soru: 'Lal’e ne diyorsun?', lines: [
      [N, 'Karakoldan dönerken Lal on iki numaranın kapısında duruyor, elinde Hulusi’nin bir kartviziti.'],
      [N, '“Hulusi sabah aradı,” diyor. “Dedemin dairesine şimdiden iki alıcı varmış. Fiyat iyi. Klinik borcumu kapatırım, yeni bir yer tutarım.”'],
      [N, 'Kartvizitin arkasına Hulusi tükenmezle bir rakam yazmış, sonra üstünü çizip daha büyüğünü yazmış.'],
      [N, '“Ama dedemin yeşil defterleri, zili, kırk yıllık merdiveni,” diyor ve kartvizite bakıyor. “Sen olsan ne yapardın?”']],
      ipucu: 'Lal’in kararı onun kararı. Ama bu soruyu sana sordu; cevabın da onda kalacak.',
      choices: [
        { t: '“Satma. Henüz değil. Bu merdiveni bir kez daha çık.”', to: 'i2c', set: 'lal_satma', guven: { lal: +1 } },
        { t: '“Bunu sen bilirsin Lal. Hangisini seçersen yanındayım.”', to: 'i2c', set: 'lal_sen' },
        { t: '“Sat. Her basamakta onu görürsün yoksa.”', to: 'i2c', set: 'lal_sat' }] },

    i2m: { set: 'sokak', on: ['gulseren'], soru: 'Kâğıdı kim imzalıyor?', lines: [
      [N, 'Belediye minibüsü bir kez daha apartmanın önünde. Bu sefer kafesler dolu değil, boşaltılmak üzere: içlerinde iki kedi.'],
      [N, 'Görevli bir kâğıt uzatıyor. “Şikâyet geri çekilmiş,” diyor. “Şikâyet eden kişi şu an karakoldaymış. Yönetimden biri imzalasın, teslim edelim.”'],
      [N, 'Görevli kalemi uzatırken soruyor: “Bu binada kaç kedi var, sayan var mı?” Pencereden Gülseren Hanım’ın sesi geliyor: “On dört!”'],
      [N, 'Kafeslerden birinin küpesinde kedinin adı yazılı: “Hâkim.” Gülseren Hanım’ın kendi koyduğu ad. Pencereden bastonunu sallıyor.']],
      ipucu: 'İmza küçük bir şey. Ama bu apartmanda kimin adının hangi kâğıtta durduğu bir haftadır her şey.',
      choices: [
        { t: 'İmzala. “Yönetici olarak teslim alıyorum.”', to: 'i2h', set: 'kedi_imza_sen', if: 'k6_oy_sen' },
        { t: 'Kalemi Gülseren Hanım’a götür. “Sizin kedileriniz, sizin imzanız.”', to: 'i2h', set: 'kedi_imza_gulseren', guven: { gulseren: +1 } },
        { t: '“Lal Hanım yönetici. Onu çağırayım.”', to: 'i2h', set: 'kedi_imza_lal', if: 'k6_oy_lal' }] },

    i0c: { set: 'mahzen', mood: 'gece', soru: 'Ne yapıyorsun?', lines: [
      [N, 'Merdivenin yarısında elini duvara götürüp ampulü arıyorsun. Ampul yerinde ama yanmıyor. Parmaklarının arasında duyunda bir tur boşluk var.'],
      [N, 'Biri onu yine gevşetmiş. Bir hafta önceki gibi.'],
      [N, 'Aşağıdan kâğıt hışırtısı geliyor, bir de ateşin çıtırtısı. Işığı yakarsan aşağıdakiler seni görür. Yakmazsan sen onları göremezsin.']],
      ipucu: 'Işık seni görünür kılar. Karanlık seni saklar ama düşürür de.',
      choices: [
        { t: 'Ampulü sık. Merdiven aydınlansın.', to: 'i1', set: 'ampul_yak' },
        { t: 'Karanlıkta in, basamakları say.', to: 'i1', set: 'ampul_karanlik' }] },

    i2z: { set: 'apartman', on: ['burak', 'ezgi'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Burak aynanın karşısında kravatı dördüncü kez çözüyor. Düğüm her seferinde ya çok kısa ya çok uzun kalıyor.'],
      ['burak', 'Hayatımda iki kere kravat taktım. Biri düğünümüz, biri kripto konferansı. İkisinde de Ezgi bağladı.'],
      [N, 'Ezgi dosyadan başını kaldırmadan “Bu sefer kendin bağla,” diyor. “Yarın da kendin konuşacaksın.”']],
      ipucu: 'Bir düğüm. Burak yarın lobide kendini nasıl hissedeceğini bu akşam bu aynada öğrenecek.',
      choices: [
        { t: 'Arkasına geç, ellerini tut, düğümü birlikte at.', to: 'g9sira', set: 'kravat_birlikte' },
        { t: '“Kravatsız git. Necdet Bey kravat takmazdı.”', to: 'g9sira', set: 'kravat_yok' },
        { t: 'Ezgi’ye göz kırp, çık. Bu onların işi.', to: 'g9sira', set: 'kravat_ezgi' }] }
  }
};
