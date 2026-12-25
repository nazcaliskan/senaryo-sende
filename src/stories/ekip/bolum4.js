import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 4: "Sahte Parıltı"
// Yapı: karakol (müdür, basın, Sermet'in ifadesi, Avukat Kerem, Tarık) -> yokuş (Nuri Amca'nın taşçılığı, yeni kapı) ->
//   Liman Kafe (Ilgaz'la çay borcu; Leyla'nın ortaklık teklifi) -> balıkçı barınağı (Deniz Yıldızı, seyir defteri, Vedat) ->
//   barınak gece (Sermet'in çağrısı).
// Bitiş (`son: true`): Sermet'in arabası mendireğin ucunda, motor çalışıyor, kapı açık, koltukta beyaz bir lilyum ve kadife
//   kesede bir cam taş. Sermet yok.
//
// MEKÂNLAR: resmi_daire (karakol), kuzguncuk (yokuş), kafe (sahildeki Liman Kafe), sariyer_barinak (balıkçı barınağı).
// YENİ KARAKTERLER (kadro.js): mudur (Emniyet Müdürü Hikmet Sezer), kerem (Avukat Kerem; Zeynep'in ağabeyi, burada açıklanmaz),
//   vedat (Bereli Vedat, tekneci). leyla, gani 2. bölümden.
// Gizli ipuçları (açıklanmaz): müdürün odasında lavanta oda spreyi (kırmızı ringa); Leyla lavanta kolonyası kokar; Sermet "takım
//   üç kasaya girdi: benimki, Saffet'inki, bir de sigortanınki" der; Vedat'ın beresinden Liman Kafe fişi (17.50) çıkar.
//
// Önceki bölümlerden okunan bayraklar: operasyon, kayit_aldi, yuzuk, saffet_dondu, tarik_delil, tarik_dayi, nuri_gozalti,
//   rehin_kurtardi, ilgaz_soz, ilgaz_bekle, ilgaz_yakin, eksper_ortak, eksper_resmi, kutu_acildi, dudugu_aldi, yalniz, anlatti.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   mudur_karsi / mudur_uyum          basına "takım bulundu" denirken ne yapıldı
//   sermet_teklif / sermet_sikistir   Sermet'le nasıl konuşuldu
//   tarik_husnu / tarik_karakol       Tarık nereye yerleşti
//   nuri_usta / nuri_kapi             Nuri Amca'ya taşı kesen el soruldu mu, yoksa kapısı mı takıldı
//   ilgaz_acik / ilgaz_is             kafedeki ilk buluşma
//   leyla_ortak / leyla_zeynep        Leyla'nın gizli ortaklık teklifi
//   tekne_ara / tekne_bekle           Deniz Yıldızı'na nasıl girildi
//   vedat_kovala / cemil_yardim       mendirekte ne yapıldı
//   sermet_cemil / sermet_zeynep / sermet_yalniz   Sermet'in gece çağrısı kime söylendi
// Deliller: yedi_adres.
// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk (mendirekte fener, yere yığılan amir); görev e4_parilti, yan e4_yan.
//   d2 bölündü -> g4kanit (kanıt): Sermet’e ne gösteriyorsun (sabah raporu her yolda, cam taş doğru) -> g4_sermet_cam / g4_sermet_kapali (d2b’de) -> d2k (d2’nin kararı)
//   d4b -> g4sira (sıra, iş adımları): Nuri Amca’nın taşa bakma dersi -> g4_tas_dersi / g4_tas_karisik (5. bölüm f2’de lupla) -> d5
//   d5 bölündü -> g4ara (ara, kafe plakası): Ilgaz gelmeden Liman Kafe’de onun izleri -> g4_ilgaz_iz / g4_ilgaz_yok (d5m’de) -> d5m
//   d8 süreli karar (8 sn, varsayılan cemil_yardim). Uzun konuşma: d2b (Sermet, Cemil, Kerem, Zeynep). Telefondaki Hüsnü ve Sermet satırları anlatıcıya alındı.

export const cast = { mudur: kadro.mudur, kerem: kadro.kerem, vedat: kadro.vedat, leyla: kadro.leyla, gani: kadro.gani };

export const bolum4 = { set: 'resmi_daire', start: 'g4soguk',
  onceki: [
    ['Sabah dokuzda Nuri Amca kuyumcunun önünde gerdanlığa baktı: yedi taşın yedisi cam.'],
    ['Kedinin peşinden çıkmaza gittin. Kutuda yüzükler, saat, bir düdük.', 'kutu_acildi'],
    ['Cemil Amir’in iki yıllık kayıp düdüğünü cebine koydun.', 'dudugu_aldi'],
    ['Ilgaz’ın elini bir an tuttun: “Bu bitince. Söz.”', 'ilgaz_soz'],
    ['Ilgaz’a “Sonra” dedin ve koştun.', 'ilgaz_bekle'],
    ['Tarık’a delilleri tek tek dizdin; o da anlattı.', 'tarik_delil'],
    ['Tarık’ın yanına çömeldin: “Saffet seni harcadı.”', 'tarik_dayi']],
  gorevler: [
    { id: 'e4_parilti', ad: 'Sahte parıltı', alt: 'Takım bulundu ama taşlar cam. Müdür basına gülümsüyor, Sermet bir avukat bekliyor. Gerçek taşların izini sür.',
      adimlar: [{ id: 'sermet', ad: 'Sermet’i konuştur' }, { id: 'tas', ad: 'Nuri Amca’dan taş dersi al' }, { id: 'tekne', ad: 'Deniz Yıldızı’na gir' },
        { id: 'mudur', ad: 'Müdürün karşısında dur' }, { id: 'gece', ad: 'Sermet’in çağrısını birine söyle' }], gerek: 3,
      odul: { set: 'e4_parilti', guven: { cemil: +1 }, not: 'Cemil Amir cebindeki boş bardağı masaya koydu. “Dibine bir parmak çay” dedi. “Daha dolmadı. Ama başladı.”' } },
    { id: 'e4_yan', ad: 'Liman Kafe', yan: true, alt: 'Bir çay borcu, bir kâğıt kayık, bir eczacı. İş mi, başka bir şey mi?',
      adimlar: [{ id: 'iz', ad: 'Ilgaz’ın masasını bul' }, { id: 'cay', ad: 'Ilgaz’a ne olduğunu söyle' }, { id: 'tarik', ad: 'Tarık’a bir yer bul' }], gerek: 2,
      odul: { not: 'Liman Kafe’nin tahtasına biri yazmış: “Eczacının çayı ödendi. Polis ödedi.”' } }],
  nodes: {

  g4soguk: { set: 'sariyer_barinak', mood: 'gece', soguk: true, lines: [
    [N, 'Gece. Bir balıkçı barınağı. Mendireğin taşlarında bir fener yuvarlanıyor, ışığı denize dönüyor.'],
    [N, 'Bıyıklı bir amir yerde, şapkası iki adım ötede. Bir tekne motoru karanlıkta uzaklaşıyor.'],
    [N, 'Bir telefon titriyor. Tanıdık, jöleli bir ses: “Bir saat ver bana.”'],
    [N, 'Bundan önce bir basın toplantısı, bir ifade odası ve bir kâğıt kayık var. Sabah. Karakol.']],
    next: 'd1' },

  d1: { set: 'resmi_daire', bolum: 'Bölüm 4 · Sahte Parıltı', on: ['mudur', 'zeynep', 'cemil'], lines: [
    [N, 'Basın toplantısına on dakika var. Müdürün masasında Nuri Amca’nın cam dediği yedi taş duruyor ve müdür birazdan kameraların önünde onlara zümrüt diyecek. Yüzü kızarmadan.'],
    [N, 'Saat bir, karakolun üst katı, müdürün odası. Kalın halı, ağır perde, sarı avize. Karakolun birinci sınıf kompartımanı.'],
    [N, 'Odada tatlı, sabunumsu bir koku var. Pencerenin pervazında mor kapaklı bir oda spreyi duruyor: lavanta.'],
    [N, 'Duvarda çerçeveli fotoğraflar: müdür valiyle, müdür kurdele keserken, müdür golf sahasında iri, gülen bir adamla. Adamın yüzü tanıdık ama çıkaramıyorsun.'],
    [N, 'Kadife kutu masanın ortasında, açık. Taşlar öğleden sonra güneşinde hâlâ yeşil, hâlâ pırıl pırıl; bir yalan bu kadar güzel parlamamalı.'],
    [N, 'Uykusuzluğun üçüncü günü, göz kapakların kum torbası. Üniformanı sabah Hüsnü’nün karısı ütüledi, yakan bıçak gibi. Mahallenin desteği, kolalı.'],
    [N, 'Masada gazeteler. Manşet: Çınaraltı’nda dev operasyon, helikopter kalktı. Fotoğrafta helikopterin gölgesi Hüsnü’nün tezgâhına düşmüş, Hüsnü kameraya simit uzatıyor.', 'operasyon'],
    ['cemil', 'Helikopter senin, simit Hüsnü’nün. Ben de ortada bıyık olarak çıkmışım. Hayırlı olsun çaylak.', 'operasyon'],
    ['mudur', 'Oturun. Hayır, oturmayın, vakit yok.'],
    ['mudur', 'Aşağıda dört kanal var. Ben konuşacağım. Komiser yanımda duracak. Sen de arkada duracaksın {ad}.'],
    ['mudur', 'Kameralar seni çekecek. Cebinden küpe çıkan çaylak, iki gün sonra takımı bulan çaylak oldu. Herkes böyle hikâyeleri sever.'],
    ['zeynep', 'Müdürüm, takımı bulmadık. Takımın kabuğunu bulduk. Yedi taş kayıp.'],
    ['mudur', 'Bilirkişi raporu gelene kadar kayıp değil komiserim. Bir seksen yaşında simit müşterisinin gözü bilirkişi değildir.'],
    [N, 'Müdür bunu söylerken taşlardan birine parmağının ucuyla, sevgiyle, bir kedinin başını okşar gibi dokunuyor. Sonra elini çekip mendiliyle siliyor.'],
    ['mudur', 'Senin hakkındaki rapor masamda duruyor. Bodrum, küpe, bekçinin videosu. O rapor bugün yırtılabilir de, savcılığa da gidebilir.'],
    ['mudur', 'Aşağıda tek bir cümle söyleyeceksin. “Zümrüt takım bulunmuştur.” Gerisini ben hallederim.'],
    [N, 'Zeynep pencereden dışarı bakıyor ve yüzünde hiçbir şey yok. Kalemin kapağını dişlerinin arasında tutuyor; bir kez sıkıyor ve plastik çıtlıyor.'],
    [N, 'Cemil Amir golf fotoğrafına bakıyor, bıyığı kıpırdamıyor. Elleri arkada, ilk gece pencerelere baktığı gibi.'],
    [N, 'Aşağıdan bir kameramanın “Ses geliyor mu?” diye bağırdığını duyuyorsun; merdivenlerde ayak sesleri var. Müdür ceketini ilikliyor.']],
    ipucu: 'Bir cümle bir raporu yırtar ya da yırtmaz. Komiserin gözü sende; amirinin gözü duvardaki fotoğrafta.',
    choices: [
      { t: '“Taşlar cam müdürüm. Kameraya bakıp yalan söyleyemem.”', to: 'd1b', set: 'mudur_karsi', adim: 'e4_parilti.mudur', guven: { zeynep: +1 } },
      { t: 'Başını eğ: “Bilirkişi raporu gelene kadar susarım müdürüm.”', to: 'd1b', set: 'mudur_uyum', adim: 'e4_parilti.mudur', guven: { cemil: +1, zeynep: -1 } }] },

  d1b: { set: 'resmi_daire', on: ['mudur', 'zeynep', 'cemil'], lines: [
    [N, 'Müdür ceketinin ikinci düğmesinde duruyor ve sana uzun uzun bakıyor; bir çaylağa değil, arıza veren bir makineye bakar gibi.', 'mudur_karsi'],
    ['mudur', 'Peki. O zaman aşağı inmeyeceksin. Bugünden sonra masa başısın. Dosya yok, ekip yok, sokak yok.', 'mudur_karsi'],
    ['mudur', 'Komiser, sen benimle geliyorsun. Taşlar hakkında tek kelime yok.', 'mudur_karsi'],
    [N, 'Zeynep müdürün arkasından çıkarken, müdür görmeden sana bir göz kırpıyor. O kadar kısa ki gerçekten oldu mu emin değilsin.', 'mudur_karsi'],
    ['cemil', 'Masa başı dedi. Ama hangi masa demedi. Benim masam sokaktadır çaylak.', 'mudur_karsi'],
    [N, 'Aşağıda flaşlar patlıyor. Müdürün arkasında, Zeynep’in yanında duruyorsun. Kadife kutu masada açık; flaşlar taşlara vurdukça yedi yeşil göz kırpıyor.', 'mudur_uyum'],
    [N, 'Müdür “Zümrüt takım bulunmuştur” diyor. Senden istediği cümleyi kendisi söyledi, sana susmak kaldı. Susmak da rol. Ama senaryo hiç hoşuna gitmiyor.', 'mudur_uyum'],
    [N, 'Bir muhabir “Taşlar gerçek mi?” diye bağırıyor. Müdür gülümsüyor ve Zeynep’in çenesinde bir kas atıyor.', 'mudur_uyum'],
    ['cemil', 'Bazen susmak da polisliktir çaylak. Ama susarken neyi duyduğunu unutma.', 'mudur_uyum'],
    ['zeynep', 'Ben bu fotoğrafta yokum. Unutma bunu.', 'mudur_uyum'],
    [N, 'Merdivenin dibinde Hüsnü gazetecilere bedava çay dağıtıyor, herkese “Çaylak bizim” diyor. Bir muhabir not alıyor. Mahallenin basın sözcüsü belli oldu.'],
    [N, 'Cemil Amir koridorda seni kolundan çekip sesini alçaltıyor.'],
    ['cemil', 'Müdürün duvarındaki golfçüyü tanıdın mı? Ben tanıdım. Behram Tuna. Tuna Yapı.'],
    ['cemil', 'Sahildeki maketin kulelerini kim yapacak sanıyorsun? Sermet satar, Behram diker. Müdür de onunla golf oynar. Bu memlekette herkes bir şey oynar.'],
    [N, 'İfade odasının kapısından nöbetçi memur başını uzatıyor. “Sermet Karan avukatını beklemeden konuşmak istiyor. Yalnız çaylakla, diyor.”'],
    [N, 'Cemil Amir kaşlarını kaldırıyor, sonra ince belli bardağını cebinden çıkarıp sana uzatıyor; boş.'],
    ['cemil', 'Al bunu. Adam çay isterse sen koy. Çayı koyan sorar.']], next: 'd2' },

  d2: { set: 'resmi_daire', bolum: 'İfade Odası · 15.00', on: ['sermet', 'cemil'], lines: [
    [N, 'İfade odası: aynı masa, aynı eğik takvim, aynı titreyen floresan. Üç gecede üç kere oturdun, her seferinde başka tarafta.'],
    [N, 'Sermet Karan karşında: kravatı, kemeri, bağcıkları emanette. Jölesi dağılmış, bir tutam saç alnına düşmüş. İlk defa gerçek bir insana benziyor.'],
    [N, 'Parmağı çıplak; mühür yüzük delil poşetinde, Zeynep’in masasında. Parmakta yüzüğün yeri beyaz, ince bir halka gibi duruyor.', 'yuzuk'],
    [N, 'Yüzüğü emanete alınmış. Parmağında yalnızca beyaz, ince bir halka kalmış; güneş görmemiş bir deri.', '!yuzuk'],
    ['sermet', 'Çay var mı? Kuyumcu Saffet sabahtan beri ağlıyor, karakolun bütün çayını o içti.'],
    [N, 'Cemil Amir’in bardağını masaya koyup termostan dolduruyorsun. Sermet bardağa bakıyor ve bir şey hatırlamış gibi gülümsüyor.'],
    ['sermet', 'İnce belli. Cemil Abi’nin bardağı bu. Otuz yıldır cebinde taşır. Çocukken ondan korkardık.'],
    ['sermet', 'Bana “Kömür” diyenlere bir şey demezdi. Ama bir kere babamın çuvalını yokuşta taşıdı. Bunu kimseye söyleme.'],
    [N, 'Cemil Amir kapının yanında sırtını duvara vermiş duruyor ve hiçbir şey söylemiyor; yalnızca şapkasını biraz daha yana itiyor.'],
    ['sermet', 'Sabah Saffet her şeyi anlattı, biliyorum. Takım bende, senetler bende, rehin formları bende. Evet. Hepsi doğru.', 'saffet_dondu'],
    ['sermet', 'Sabah yüzüğümü aldılar. Taş yuvasına oturdu. Kimse bir şey söylemedi, söylemeye gerek yoktu. Evet. Hepsi doğru.', 'yuzuk'],
    ['sermet', 'Ama sen ve ben biliyoruz ki bu bir hikâyenin yalnızca kapağı.'],
    ['sermet', 'Nuri’nin taşçı gözü sabah ne dedi? Cam. Ben o kutuyu açtığımda da camdı sanıyorsun, değil mi?'],
    ['sermet', 'Değildi. Takım bana geldiğinde gerçekti. Kendi gözümle, kendi lupumla baktım. Ben ömrümde cama dört milyon borç silmem.'],
    [N, 'Sermet çayından bir yudum alıyor ve bardağı iki eliyle, avucundaki sıcaklığı saklamak ister gibi tutuyor.'],
    ['sermet', 'Takım iki ayda üç kasaya girdi çıktı. Benimki, Saffet’inki, bir de sigortanınki. Hangisinde camlaştı, sen bul. Bu senin işin.'],
    ['sermet', 'Benim işim şu: Ben bir halkayım çaylak. Zincir benim değil. Yokuştaki altı ev de benim değil. Ben yalnızca kâğıtları taşıdım.'],
    ['sermet', 'Yedi taş. Yedi ev. Benim payım bir taştı, o da parmağımdaydı. Gerisini sor bakalım, kim aldı.'],
    [N, 'Sermet boş bardağı parmağıyla itecek gibi oluyor, itmiyor.'],
    ['sermet', 'Ama sen bana önce bir şey göster çaylak. Elinde ne var? Elin boşsa ben de boşum.']], next: 'g4kanit' },

  // Mini oyun (kanıt): Sermet’e ne gösteriyorsun? Sabah raporu her yolda, cam taş üçüncü bölümün sonunda elde.
  g4kanit: { set: 'resmi_daire', on: ['sermet', 'cemil'], lines: [
    [N, 'Cemil Amir bardağını cebinden çıkarıp masaya koyuyor. Boş. Sermet bardağa bakıyor, sonra sana.']],
    ipucu: 'Sermet kendi payının ne olduğunu sanıyor. Ona payının ne çıktığını göster.',
    oyun: { tur: 'kanit', kim: 'sermet', soru: 'Sermet’e ne gösteriyorsun?', esyalar: [
      { id: 'rapor', ad: 'Sabah raporu', t: 'Kuyumcunun önü, 09.00: “Gerdanlığın yedi taşı cam.” Nuri Amca’nın gözüyle.', sonuc: 'dogru', tepki: 'Sermet raporu okuyor. Bir kere. Bir daha. “Cam” diyor. “Benim payım cam mıydı?” Parmağı yüzüğün olmadığı yere gidiyor.' },
      { id: 'tas', delil: 'cam_tas', sonuc: 'dogru', tepki: 'Taşları masaya diziyorsun. Sermet birini ışığa tutuyor ve gülmeye başlıyor; kötü bir gülüş. “Yedi ev için yedi cam” diyor. “Kimse bana söylemedi.”' },
      { id: 'icra', ad: 'İcra kâğıdı', t: 'Dört milyon. Sermet’in adı en üstte.', sonuc: 'yanlis', tepki: 'Sermet kâğıdı geri itiyor. “Bunu bütün mahalle biliyor çaylak. Simitçi bile.”' },
      { id: 'kask', delil: 'kask', sonuc: 'komik', tepki: 'Kırık vizörü masaya koyuyorsun. Sermet bakıyor: “Benim motorum yok. Ben jöle sürerim, kask sürmem.”' }],
      sonucMetni: { dogru: 'Sermet bardağı kendine çekiyor. Boş bardağa bakarak konuşmaya hazırlanıyor.', yanlis: 'Sermet arkasına yaslanıyor. Avukatını bekleyen bir adamın rahatlığıyla.', komik: 'Sermet saçını düzeltiyor. Avukatını bekliyor.' } },
    choices: [
      { t: 'Sermet payının cam olduğunu öğrendi.', to: 'g4kanit_iyi', sonuc: 'dogru', set: 'g4_sermet_cam', adim: 'e4_parilti.sermet' },
      { t: 'Sermet kapandı.', to: 'g4kanit_kotu', set: 'g4_sermet_kapali' }] },

  g4kanit_iyi: { set: 'resmi_daire', on: ['sermet', 'cemil'], lines: [
    ['sermet', 'Bana kâğıtlar geldi dedim ya. Kâğıt gönderen taşı da göndermiş demek. Camını.'],
    [N, 'Cemil Amir bardağı cebine geri koymuyor. Masada bırakıyor. Sermet’in önünde.']], next: 'd2k' },

  g4kanit_kotu: { set: 'resmi_daire', on: ['sermet', 'cemil'], lines: [
    ['sermet', 'Gördün mü? Elin boş. Avukatım geliyor, onun eli dolu.'],
    [N, 'Cemil Amir bardağını cebine geri koyuyor. Bir şey demiyor.']], next: 'd2k' },

  d2k: { set: 'resmi_daire', on: ['sermet', 'cemil'], lines: [
    [N, 'Bunu söyledikten sonra kapıya bakıyor, sanki arkasında biri dinliyormuş gibi; sesini alçaltıyor.'],
    ['sermet', 'Avukatım yolda. Tuna Yapı’nın avukatı. Ben avukat istemedim, gönderdiler. Bu ne demek, biliyor musun?'],
    ['sermet', 'Benim de bir patronum var demek. Avukat gelmeden bana bir şey teklif edecek misin, yoksa yine o yüzük hikâyesini mi anlatacaksın?']],
    ipucu: 'Korkan bir adam ya korunmak ister ya köşeye sıkışınca ısırır. Hangisini seçersen, o kapıyı ancak onun açtığı kadar açarsın.',
    choices: [
      { t: '“İsim ver Sermet. Bir isim. Seni korumaya alırım.”', to: 'd2b', set: 'sermet_teklif', guven: { cemil: +1 } },
      { t: '“Kâğıt taşıyan kimseyi yakmaz. Senin kâğıdın bir adamın kapısını yaktı.”', to: 'd2b', set: 'sermet_sikistir', guven: { zeynep: +1 } }] },

  d2b: { set: 'resmi_daire', on: ['sermet', 'cemil', 'kerem', 'zeynep'], lines: [
    [N, 'Cam taşlar masada duruyor. Sermet her cümlede onlara bir bakış atıyor, bir borç senedine bakar gibi.', 'g4_sermet_cam'],
    [N, 'Sermet her cümleden önce kapıya bakıyor. Avukatını bekliyor; sana değil, kapıya konuşuyor.', 'g4_sermet_kapali'],
    [N, 'Sermet gülüyor; bu sefer kısa ve yorgun bir gülüş.', 'sermet_teklif'],
    ['sermet', 'Beni koruyacaksın. Sen. Kimliği bir gece cebinden alınmış bir çaylak. Senin elinde ben, bir bardak çaydan daha çabuk soğurum.', 'sermet_teklif'],
    ['sermet', 'Ama dinle. Bu gece barınağa bak. Deniz Yıldızı diye bir tekne var. Mavi boyalı, pruvasında yarım bir yıldız.', 'sermet_teklif'],
    ['sermet', 'Sabahki bereli adamın teknesi. Adı Vedat. Ben ona kutuyu verecektim, o da kutuyu birine götürecekti. Kime, ben de bilmem. Hiç bilmedim.', 'sermet_teklif'],
    [N, 'Sermet’in yüzü bir an seğiriyor. Bardağı masaya bırakıyor ve elleri boş kalınca ne yapacağını bilemiyor.', 'sermet_sikistir'],
    ['sermet', 'Kapıyı ben yakmadım. Tarık yaktı. Kâğıt yansın dedim, kapı yansın demedim.', 'sermet_sikistir'],
    ['sermet', 'Bana kâğıtlar geldi, ben de dedim ki... Neyse.', 'sermet_sikistir'],
    [N, '“Kâğıtlar geldi.” Sermet bunu kimin gönderdiğini söylemeden ağzını kapatıyor; sonra elini havadaki bir sineği kovar gibi sallıyor.', 'sermet_sikistir'],
    ['sermet', 'Vedat’a sor. Sabahki bereli. Barınakta, Deniz Yıldızı. O bilir kime ne gittiğini. Ben yalnızca kapıyı çalarım.', 'sermet_sikistir'],
    [N, 'Kapı çalınıyor. Nöbetçi memur kapıyı aralıyor; arkasında lacivert takım elbiseli, otuz beşlerinde, elinde ince bir evrak çantası olan bir adam var.'],
    [N, 'Adamın saçları koyu kestane ve kaşlarının arasında düşünürken derinleşen bir çizgi var. Bu çizgiyi daha önce bir yerde gördün.'],
    ['kerem', 'İyi günler. Avukat Kerem. Müvekkilim avukatsız ifade vermeyecek. Bu görüşme burada biter.'],
    [N, 'Arkasında, koridorda Zeynep duruyor. Avukatın sesini duyunca adımı yarıda kalıyor ve elindeki dosyayı göğsüne bastırıyor.'],
    ['zeynep', 'Avukat Bey.'],
    ['kerem', 'Komiserim.'],
    [N, 'İkisi birbirine iki saniye bakıyor; bir selamlaşmaya göre fazla, bir kavgaya göre az. Sonra Zeynep dönüp koridorda hızla uzaklaşıyor.'],
    [N, 'Avukat Kerem kaşlarının arasındaki çizgiyle sana dönüyor; sesi kibar, gözleri yorgun.'],
    ['kerem', 'Müvekkilim saat altıda adli kontrolle serbest. Dosyada tutuklama için yeterli bir şey yok. Bunu siz de biliyorsunuz.'],
    [N, 'Sermet ayağa kalkarken boş bardağı sana doğru itiyor; dibinde bir yaprak çay kalmış.'],
    ['sermet', 'Teşekkür ederim çaylak. Uzun zamandır kimse bana çay koymamıştı.'],
    [N, 'Cemil Amir bardağı alıyor ve cebine koymadan önce dibindeki yaprağa, sonra sana bakıyor; fal bakmıyor, ama bakmadığı da söylenemez.'],
    ['cemil', 'Altıda çıkacak. Gece barınağa gideceğiz. Ama önce bir çocuğu bir yere yerleştirmemiz lazım.']], next: 'd3' },

  d3: { set: 'resmi_daire', bolum: 'Karakolun Avlusu · 15.40', on: ['tarik', 'cemil'], lines: [
    [N, 'Karakolun arka avlusu: çöp bidonları, kurumuş sardunyalar, duvara dayalı bisiklet. Sabah pencereden atlayıp kaçtığın avlu.'],
    [N, 'Tarık plastik sandalyede, elinde bir poşet: diş fırçası, tişört, eczane damgalı bir ilaç. Ilgaz göndermiş, kutunun altında el yazısı: “uyu biraz.”'],
    [N, 'Savcı onu adli kontrolle, haftada üç gün imzayla bırakmış. Ama gidecek yeri yok: Saffet’in evi mühürlü, dükkân mühürlü, motor delil.'],
    ['tarik', 'Bana kimse kızmıyor. En kötüsü bu. Dayım bağırsa, Sermet Abi tehdit etse bilirim ne yapacağımı.'],
    ['tarik', 'Herkes bana yalnızca bakıyor.'],
    [N, 'Sabah delilleri tek tek masaya dizdiğinde Tarık’ın bacağı durmuştu. Şimdi yine titriyor, ama bu sefer soğuktan.', 'tarik_delil'],
    ['tarik', 'Delillerini topladın, anlattım. Şimdi ne olacak? Bir delil gibi bir dolaba mı konacağım?', 'tarik_delil'],
    [N, 'Sabah ona harcanacak biri olmadığını söylemiştin. Tarık o cümleyi bir yerde saklamış; sana bakarken hâlâ ona tutunuyor.', 'tarik_dayi'],
    ['tarik', 'Harcanacak biri değilmişim. Peki ne yapacak biriyim? Onu söylemedin.', 'tarik_dayi'],
    ['cemil', 'Önce bir şey söyleyeceksin oğlum. Sabahki bereli adam. Barınaktaki.'],
    ['tarik', 'Vedat Abi. Sarıyer’den gelir, teknesi barınakta. Sermet Abi’nin her işine o koşar.'],
    ['tarik', 'Bir kere teknesinde bir defter gördüm. Kalın, mavi kapaklı, ıslanmasın diye naylona sarılı. Sayfalarında adresler vardı. Yanlarında yeşil boncuk gibi noktalar.'],
    ['tarik', 'Bana “bunlar benim balık yerlerim” dedi. Balık yerine benzemiyordu. Bir tanesi Nuri Amca’nın sokağıydı.'],
    [N, 'Tarık bunu söyleyince başını eğip ellerinin sırtına, yara bandının altındaki kesiğe bakıyor.'],
    ['tarik', 'O kapı yanarken içeride biri olsaydı...'],
    [N, 'Cümleyi bitirmiyor. Cemil Amir yanına çömelip bir süre öyle duruyor; avluda bir serçe bisikletin zincirine konuyor.'],
    ['cemil', 'Bu çocuğu bir yere koymamız lazım çaylak. Karakolda koruma altında tutarsak güvende, ama yalnız. Hüsnü’ye verirsek mahallede, ama gözümüzün önünde değil.'],
    ['cemil', 'Hüsnü’nün evinde Nuri Amca da kalıyor. Bunu da düşün.']],
    ipucu: 'Duvarlar korur ama konuşturmaz. Bir sofra konuşturur ama korumaz. Tarık’ın bildiği her şey nereye konduğuna bağlı.',
    choices: [
      { t: 'Hüsnü’nün evine yerleştir: “Yemeğini Nuri Amca’yla ye. Özrünü de orada dile.”', to: 'd3b', set: 'tarik_husnu', adim: 'e4_yan.tarik', guven: { cemil: +1 } },
      { t: 'Karakolda, nöbetçinin gözünün önünde tut: “Bu gece dışarısı sana göre değil.”', to: 'd3b', set: 'tarik_karakol', adim: 'e4_yan.tarik', guven: { zeynep: +1 } }] },

  d3b: { set: 'resmi_daire', on: ['tarik', 'cemil'], lines: [
    [N, 'Tarık’ın yüzü önce bembeyaz oluyor; Nuri Amca’yla aynı sofra. Sonra başını sallayıp poşetini kucağına alıyor.', 'tarik_husnu'],
    ['tarik', 'Bana kapıyı açmazsa ne yaparım?', 'tarik_husnu'],
    ['cemil', 'Açar. Hüsnü’nün evinde kapıyı Nuri açmaz, Hüsnü’nün karısı açar. O da kimseyi kapıda bırakmaz. Gel.', 'tarik_husnu'],
    [N, 'Tarık’a nöbetçi odasının yanında yatak açılıyor: asker battaniyesi, yastık, kapıda sandalye. Nöbetçi memur sandalyeye gazetesini koyuyor. Nöbet gazeteyle tutulur.', 'tarik_karakol'],
    ['tarik', 'Burası hücre değil, değil mi?', 'tarik_karakol'],
    ['cemil', 'Hücre olsa kapısı kilitli olurdu. Bunun kapısı açık. Sen açık kapıdan çıkmayacak kadar akıllısın, değil mi?', 'tarik_karakol'],
    [N, 'Tarık yatağın kenarına oturup ilaç kutusunu açıp kapatıyor. Ilgaz’ın el yazısına bakıp ilk kez, küçücük gülümsüyor.', 'tarik_karakol'],
    [N, 'Avludan çıkarken telefonun titriyor: Hüsnü. Arkasında çekiç sesleri ve Gani’nin kalın, öksürüklü kahkahası var.'],
    [N, 'Hüsnü: “Evlat, yokuşa gel. Gani hurdadan bir kapı bulmuş. Ceviz! Nuri Amca’nın kapısına takıyoruz. Bir de adam taşlardan bahsediyor, durmadan. Sen anlarsın.”'],
    [N, 'Cemil Amir başıyla gitmeni işaret edip minibüsün kapısını açıyor.'],
    ['cemil', 'Ben savcılığa uğrayayım. Vedat diye bir isim, Deniz Yıldızı diye bir tekne. Bakalım kâğıtta ne çıkacak. Akşam dokuzda barınakta buluşuruz.']], next: 'd4' },

  d4: { set: 'kuzguncuk', bolum: 'Yokuş · 16.30', on: ['nuri', 'gani', 'husnu'], lines: [
    [N, 'Yokuşun başındaki mavi ev. Öğleden sonra güneşi incir ağacının yapraklarından süzülüp kararmış duvarlara benek benek düşüyor.'],
    [N, 'Kapının yerindeki kara delik bugün boş değil. Hurdacı Gani’nin motorunun sepetinde koca, eski bir ceviz kapı var, üstünde buzlu cam ve oyma bir lale.'],
    ['gani', 'Feriköy’de bir konak yıkıldı dün. Kapıyı moloza atacaklardı. Ben dedim, bu kapı bir eve lazım.'],
    ['gani', 'Parasını isteyen olursa söyle, Gani çaldı derler. Alışığım.'],
    [N, 'Hüsnü menteşeleri yağlarken Gani’ye çay uzatıyor. Dün birbirini suçlayan iki adam bugün aynı kapıyı tutuyor. Barış antlaşması menteşeyle imzalanıyor.'],
    [N, 'Nuri Amca kuyunun kenarındaki taburede, bastonunu dizine yaslamış; elindeki çay bardağını güneşe tutup içindeki çayın rengine bakıyor.'],
    [N, 'Bileğinde bilezik yok. Saniye’nin bileziği hâlâ karakolun emanetinde, bir poşetin içinde, bir numaranın altında.', 'nuri_gozalti'],
    ['nuri', 'Bileziğimi ne zaman vereceksiniz {evlat}? Kolum ona alışmış. Gece uyurken elimi arıyorum.', 'nuri_gozalti'],
    [N, 'Nuri Amca’nın yanında siyah beyaz bir fotoğraf: yangından senin çıkardığın düğün fotoğrafı. Kenarları kararmış, yüzler sağlam.', 'rehin_kurtardi'],
    ['nuri', 'Saniye’yi senin elinle geri aldım. Bunu unutmam.', 'rehin_kurtardi'],
    ['nuri', 'Gel otur. Sabah sana cam dedim. Sen de bana bakıp “nereden biliyorsun” demedin. Ayıp olmasın, anlatayım.'],
    ['nuri', 'On iki yaşında Kapalıçarşı’ya çırak girdim. Zincirli Han’ın üst katı. Ustam bana önce taş değil, cam kestirdi. Üç yıl cam.'],
    ['nuri', '“Camı iyi kesmeyen taşı bozar” derdi. Haklıydı. Ben camı da taşı da kestim. Kırk yıl.'],
    [N, 'Nuri Amca avucunu açıyor. Ortada Ilgaz’ın sargısı. Parmak uçlarında yüzlerce incecik beyaz çizgi. Eski kesikler. Taşçı eli.'],
    ['nuri', 'O gerdanlıktaki camlar sıradan cam değil. Kurşunlu cam. Yeşilini kendi karmış. Kenarlarını elle, çarkta tek tek dönmüş.'],
    ['nuri', 'Bir kenarı da azıcık eğik bırakmış. Bilerek. Ustalar öyle yapar, imza gibi. Kendi işini tanısın diye.'],
    ['nuri', 'O eğik kenarı ben bir yerden bilirim. Ama kimin elinden olduğunu söylersem, yaşlı bir adamın başını yakarım. Belki de ölmüş bir adamın adını boşuna anarım.'],
    [N, 'Gani çekici, Hüsnü yağdanlığı bırakıyor. Yokuşta bir sessizlik açılıyor. Kapı tek menteşede asılı, rüzgârda kendi kendine sallanıyor.']],
    ipucu: 'Bir isim bir dosyayı açar. Bir kapı bir evi kapatır. Nuri Amca ikisinden birini bugün sana verecek, öbürünü saklayacak.',
    choices: [
      { t: 'Yanına diz çök: “Kimin eli Nuri Amca? Sadece adını söyle, gerisini ben taşırım.”', to: 'd4b', set: 'nuri_usta' },
      { t: 'Ceketini çıkar, kapının öbür kanadını tut: “Önce kapı. İsim beklesin.”', to: 'd4b', set: 'nuri_kapi', guven: { cemil: +1 } }] },

  d4b: { set: 'kuzguncuk', on: ['nuri', 'gani', 'husnu'], lines: [
    [N, 'Nuri Amca sana uzun uzun bakıyor, sonra gözünü kapının buzlu camındaki laleye çeviriyor.', 'nuri_usta'],
    ['nuri', 'Kirkor. Zincirli Han’ın alt katında. Bir zamanlar bütün çarşının sahte taşını o keserdi, gerçeğini de o. Film setlerine, tiyatrolara, bir de...', 'nuri_usta'],
    ['nuri', 'Bir de bilmemesi gereken insanlara. On yıl önce öldü dediler. Cenazesine gitmedim. Kimse gitmedi. Garip değil mi?', 'nuri_usta'],
    ['nuri', 'Ölmediyse bu camı o kesmiştir. Öldüyse de çırağı kesmiştir. Ama o çarşıya ben seni götürmeden girme {evlat}. Seni orada yerler.', 'nuri_usta'],
    [N, 'Defterine Kirkor yazıp altını çiziyorsun. Nuri Amca kalemine bakıp başını sallıyor; düz tutuyorsun.', 'nuri_usta'],
    [N, 'Ceketini taburenin üstüne atıp kapının öbür kanadını omuzluyorsun; ceviz ağır, eski ve kokulu. Gani menteşeyi oturtuyor, Hüsnü vidayı çeviriyor.', 'nuri_kapi'],
    [N, 'Üç adam, bir çaylak, bir kapı. Ter alnından gözüne akıyor; tuzlu ve sıcak. Akademide marangozluk dersi de yoktu.', 'nuri_kapi'],
    [N, 'Kapı yerine oturuyor. Gani itiyor ve kapı hiç gıcırdamadan açılıyor; yokuştaki pencerelerden bir alkış yükseliyor.', 'nuri_kapi'],
    ['nuri', 'Bu kapı gıcırdamıyor. Saffet’inki gibi değil. Kimse gizlice açamaz bunu, her açılışında herkes görür.', 'nuri_kapi'],
    ['nuri', 'İsim mi istiyordun? Bekletsin dedin. Bekletmeyeceğim. Kirkor. Kapalıçarşı. Öldü diyorlar. Ben inanmadım.', 'nuri_kapi'],
    [N, 'Hüsnü kapının eşiğine nazar için bir avuç tuz serpiyor. Gani kahkahayı basıyor, Hüsnü kızıyor, Nuri Amca gülüyor.'],
    [N, 'Bir an yokuş eski yokuş oluyor. Sonra Nuri Amca notun çakıldığı boş çiviye bakıyor. Kimse sökmemiş. “Dursun” diyor. “Unutmayayım.”'],
    [N, 'Telefonun titriyor; bir mesaj, kayıtlı isim: Ilgaz.'],
    [N, '“Çay borcun var. Söz vermiştin. Bugün saat beş buçuk, Liman Kafe. Eczanenin önünde değil. Kalemi düz tut.”', 'ilgaz_soz'],
    [N, '“Sabah sonra dedin. Şimdi sonra. Saat beş buçuk, Liman Kafe. Gelmezsen anlarım, gelirsen de anlarım.”', 'ilgaz_bekle'],
    [N, '“Bir çay borcun var. Saat beş buçuk, Liman Kafe. Eczanenin önünde değil. Kalemi düz tut.”', '!ilgaz_soz'],
    [N, 'Mesajı iki kez okuyorsun. Nuri Amca gözlüğü olmadan bile ekranı okuyormuş gibi sana bakıp gülümsüyor; seksen yaşında bir adamın sinsi gülümsemesi.'],
    ['nuri', 'Saniye’yle ilk buluşmamızda ben bir saat erken gittim. O bir saat geç geldi. Kırk iki yıl o bir saati konuştuk. Git hadi.']], next: 'g4sira' },

  // Mini oyun (sıra, iş adımları): Nuri Amca taşa bakmayı öğretir.
  g4sira: { set: 'kuzguncuk', on: ['nuri', 'gani', 'husnu'], lines: [
    [N, 'Nuri Amca cebinden yeşil bir cam parçası çıkarıyor, gerdanlığınkine benzer. Avucuna koyuyor.'],
    ['nuri', 'Taşa bakmak acele iş değil. Lupa en son gelirsin; çıplak göz görmeden lup bir şey göstermez.'],
    ['nuri', 'Nefesi ışıktan sonra üflersin. Işık yoksa buğuyu göremezsin. Cam buğuyu tutar, taş hemen bırakır.'],
    ['nuri', 'Dişe vurmak en son, her şeyden sonra. Usta dişini en son kullanır. Önce ışığa tutar, dönüp kenarına bakar.']],
    ipucu: 'Nuri Amca sırayı sondan anlattı: diş en son, lup dişten önce, nefes ışıktan sonra. Işıkta kenar dönülür.',
    oyun: { tur: 'sira', soru: 'Nuri Amca’nın taşa bakma dersini sırayla yap.', hata: 3,
      kartlar: ['Taşı ışığa tut', 'Döndür, kenarına bak', 'Nefesini üfle, buğuyu say', 'Lupla dibine bak', 'Dişine hafifçe vur'],
      sonucMetni: { dogru: 'Nuri Amca camı avucundan alıyor. “Taş kesiciden çırak olmaz” diyor. “Ama polis olur.”', yanlis: 'Nuri Amca camı dişine vuruyor, gülüyor. “Önce lup, sonra diş. Diş bir kere kırılır, evlat.”' } },
    choices: [
      { t: 'Nuri Amca’nın dersini doğru yaptın.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_tas_dersi', adim: 'e4_parilti.tas' },
      { t: 'Dersin sırası karıştı.', to: 'g4sira_kotu', set: 'g4_tas_karisik' }] },

  g4sira_iyi: { set: 'kuzguncuk', on: ['nuri', 'gani', 'husnu'], lines: [
    ['husnu', 'Bu çaylak bir gün simitten de anlar. Susamın sahtesi var mı Nuri Amca?'],
    ['nuri', 'Her şeyin sahtesi var Hüsnü. Bir tek simidin yok.']], next: 'd5' },

  g4sira_kotu: { set: 'kuzguncuk', on: ['nuri', 'gani', 'husnu'], lines: [
    ['gani', 'Ben de karıştırırdım. Ama ben hurdacıyım, her şey benim için demir.'],
    [N, 'Nuri Amca camı cebine koyuyor. “Bir dahaki sefere” diyor. Bir dahaki sefer olacağını biliyor gibi.']], next: 'd5' },

  d5: { set: 'kafe', bolum: 'Liman Kafe · 17.30', on: ['ilgaz'], lines: [
    [N, 'Barınağa inen merdivenin başında küçük bir kafe: Liman Kafe. Kapıda çan, ahşap masalar, duvarda eski bir vapur saati. Kahve, tarçın ve deniz kokuyor.'],
    [N, 'Ilgaz daha gelmemiş. On dakika erkencisin. Erken gelen biri bekler; bekleyen biri bakar.']], next: 'g4ara' },

  // Mini oyun (ara): Ilgaz gelmeden kafede onun izleri.
  g4ara: { set: 'kafe', on: [], lines: [
    [N, 'Kapının çanı arkanda bir kere çalıp susuyor. Kafede iki balıkçı, bir kedi, bir de sen.']],
    ipucu: 'Bir müdavim kafede üç yerde iz bırakır: oturduğu yerde, içtiği şeyde ve emanet bıraktığı şeyde.',
    oyun: { tur: 'ara', soru: 'Ilgaz gelmeden kafede onun izlerini bul.', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'tabure', ad: 'Bar taburesi', t: 'Taburenin altında katlanmış bir ilaç prospektüsü. Arkasına kalemle çay hesabı tutulmuş: “Eczacı, üç çay.”' },
        { yer: 'menu', ad: 'Menü tahtası', t: 'Tahtanın köşesinde küçük harflerle: “Eczacıya ıhlamur. Şekersiz değil, iki şekerli.”' },
        { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında bir termos. Üstüne bantla yapıştırılmış: “Nöbetçi.” Ilgaz’ın termosu, emanet.' },
        { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Eski bir balıkçı teknesi resmi. Teknenin adı silinmiş. Bu sahilde herkes bir şeyin adını siliyor.' },
        { yer: 'fanus', ad: 'Pasta fanusu', bos: true, t: 'Fanusta dünden kalma bir revani. Kedi de ona bakıyor. Kedi kazanacak.' },
        { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarda bir kayıp kedi afişi. Afişteki kedi şu an senin ayağının dibinde oturuyor.' }],
      sonucMetni: { tamam: 'Bar taburesine oturmuyorsun; o onun yeri. Yanındakine oturuyorsun ve iki şekerli bir ıhlamur söylüyorsun.', eksik: 'Cam kenarındaki bir masaya oturuyorsun. Kedi gelip ayağına yaslanıyor. En azından biri seni buldu.' } },
    choices: [
      { t: 'Ilgaz’ın yerini ve çayını buldun.', to: 'd5m', sonuc: 'tamam', set: 'g4_ilgaz_iz', adim: 'e4_yan.iz' },
      { t: 'Kafede Ilgaz’ın izini bulamadın.', to: 'd5m', set: 'g4_ilgaz_yok' }] },

  d5m: { set: 'kafe', on: ['ilgaz'], lines: [
    [N, 'Ilgaz geliyor. İki şekerli ıhlamuru görünce duruyor, sonra gülüyor. “Tahtayı okumuşsun” diyor. “Polis gibi.”', 'g4_ilgaz_iz'],
    [N, 'Ilgaz geliyor. Seni cam kenarında, kedinin yanında bulunca gülüyor. “Benim taburem orada” diyor. “Ama burası da olur.”', 'g4_ilgaz_yok'],
    [N, 'Ilgaz cam kenarındaki masaya geçiyor. Önlük yok, kolları sıvalı yeşil bir kazak. Gözlüksüz yüzü daha genç. Seni görünce gözlüğü takıyor, zırhı geri giyer gibi.'],
    ['ilgaz', 'Erkencisin. Gelmezsin diye bir de kraker getirdim. Yalnız yersem bu kadar kraker ayıp olurdu.'],
    [N, 'Masanın üstünde bir paket kraker, iki boş fincan ve bir eczane fişinden katlanmış küçük, kâğıttan bir kayık var.'],
    ['ilgaz', 'Bekleyince elim boş durmuyor. Gece nöbetinde de böyle. Sabaha kadar eczanede bir filo birikir.'],
    [N, 'Kayığı parmağınla itiyorsun ve masanın üstünde, bir çay lekesinin kıyısında yan yatıyor; ilk deniz kazan.'],
    ['ilgaz', 'Batırdın. İlk buluşmada bir eczacının kayığını batıran kişi... Not ediyorum.'],
    [N, 'İlk buluşma. Kelime masanın üstünde bir an asılı kalıyor ve Ilgaz da onu duyuyor; garson kız tam o sırada gelip ikinizi de kurtarıyor.'],
    ['ilgaz', 'İki çay. Biri demli. Öbürü... Bu kişi şekersiz kahveye alıştırılmış, ona da demli.'],
    [N, 'Ilgaz sana bakıp kaşını kaldırıyor. Zeynep’in kahvesini bildiğine şaşırıyorsun; bu mahallede eczacılar her şeyi biliyor, bir de fazlasını.'],
    [N, 'Sabah yokuşta Ilgaz’ın elini tutmuştun; bir saniye, belki iki. İkiniz de o saniyeleri masanın altında bir yerde saklıyorsunuz.', 'ilgaz_soz'],
    [N, 'Sabah yokuştan koşarak inmiş, “Sonra Ilgaz” demiştin. Ilgaz bunu söylemiyor ama ilk iki dakika sana fazla dikkatli bakıyor.', 'ilgaz_bekle'],
    [N, 'İlk gece kuyunun başında omuz omuza kayıt izlemiştiniz. Ilgaz yine aynı omzunu sana çeviriyor.', 'ilgaz_yakin'],
    ['ilgaz', 'Ben bu mahallede, eczanenin üstünde büyüdüm. Babaannem eczacıydı. Reçetesiz ilaç vermezdi ama reçetesiz çay verirdi.'],
    ['ilgaz', 'Hasta gelince önce “Bu gece kim uyuyamadı?” diye sorardı. İlacı ona göre verirdi. Ben de soruyorum. Bu gece kim uyuyamadı?'],
    [N, 'Çaylar kalın, kulplu bardaklarda geliyor. Ilgaz iki şeker atıp kaşığı bardağa hiç vurmadan karıştırıyor. Eczacı hassasiyeti.'],
    ['ilgaz', 'Mahallede herkes seni konuşuyor. Kimi “çaylak bodrumda yakalandı” diyor, kimi “çaylak takımı buldu”. Hangisini düzelteyim?'],
    [N, 'Camın dışında bir martı korkuluğa konup kafasını yana yatırarak size bakıyor. Ilgaz’ın gözlüğünün camında batan güneşin turuncusu kıpırdıyor.']],
    ipucu: 'Bir soru bir masayı ikiye böler: iş masası ya da başka bir şey. Ilgaz hangisini seçtiğini unutmayacak.',
    choices: [
      { t: 'Kayığı düzelt, gözüne bak: “İkisini de düzeltme. Bu bir randevu mu, onu söyle.”', to: 'd5b', set: 'ilgaz_acik', adim: 'e4_yan.cay', guven: { ilgaz: +1 } },
      { t: 'Defterini çıkar: “Eczanenin kamerası kayıtları kaç gün tutuyor?”', to: 'd5b', set: 'ilgaz_is', adim: 'e4_yan.cay', guven: { zeynep: +1 } }] },

  d5b: { set: 'kafe', on: ['ilgaz', 'leyla'], lines: [
    [N, 'Ilgaz bardağını bırakıyor ve kulaklarının ucu kızarıyor; gözlüğü bunu saklamaya yetmiyor.', 'ilgaz_acik'],
    ['ilgaz', 'Bir eczacıya böyle soru sorulmaz. Biz her şeyi prospektüsle söyleriz. Yan etkileri, dozu, hangi saatte alınacağı.', 'ilgaz_acik'],
    ['ilgaz', 'Evet. Randevu. Yan etkileri bilinmiyor. Günde bir kez, akşamüstü, tok karnına.', 'ilgaz_acik'],
    [N, 'Kâğıt kayığı alıp masanın ortasına, ikinizin arasına koyuyor; bu sefer kayık dimdik duruyor.', 'ilgaz_acik'],
    [N, 'Ilgaz bir an duruyor, sonra gülümsüyor; ama gülümseme bir şeyi yutar gibi yarıda kalıyor.', 'ilgaz_is'],
    ['ilgaz', 'Otuz gün. Sonra kendi üstüne kaydeder. Patron otuz bir gün olsun diye bir türlü para vermiyor.', 'ilgaz_is'],
    ['ilgaz', 'Senin işin bitmiyor, değil mi? Tamam. Ben de nöbetçiyim zaten. İkimiz de her saat nöbetteyiz.', 'ilgaz_is'],
    [N, 'Kâğıt kayığı cebine koyuyor. Bunu yaparken görüyorsun ve bir şeyi kaçırdığını hissediyorsun.', 'ilgaz_is'],
    [N, 'Kapının çanı çalıyor ve içeri önce bir koku giriyor: keskin, temiz, yazlık bir koku. Lavanta kolonyası.'],
    [N, 'Sonra Eksper Leyla Aksoy giriyor; topuzu sıkı, gözlüğü burnunun ucunda, elinde deri bir çanta. Sizi görünce kaşları gözlüğünün üstüne tırmanıyor.'],
    ['leyla', 'Çaylak! Bütün mahalle seni arıyor, sen burada çay içiyorsun. Ben de öyle yaparım. Oturabilir miyim? Oturuyorum.'],
    [N, 'Leyla cevap beklemeden bir sandalye çekip garsona el kaldırıyor ve sormadan önüne sade bir kahve geliyor; buranın müdavimi.'],
    ['leyla', 'Telefonumda adın hâlâ Çaylak diye kayıtlı. Değiştirmeye kıyamadım. Gece fotoğrafların bu dosyayı kurtardı.', 'eksper_ortak'],
    ['leyla', 'Usulcü polis. Resmî yazın geldi, teşekkür ederim. Nadir görülen bir şey. Saklıyorum, çerçeveleteceğim.', 'eksper_resmi'],
    [N, 'Ilgaz gözlüğünü düzeltiyor ama bir şey söylemiyor. Krakerin paketini açıp bir tane alıyor, yemiyor, elinde kırıyor.'],
    ['leyla', 'Sabahki haberi duydum. Nuri Bey taşlara cam demiş. Sigorta şirketi bayıldı. Dört milyonluk poliçe, yedi parça şişe.'],
    ['leyla', 'Beni tuttular. Gerçek taşları bulmam için. Polis bulursa dosya savcılığa gider, taşlar yıllarca emanette kalır. Ben bulursam şirkete döner.'],
    [N, 'Kahvesinden bir yudum alıyor ve fincanı tabağına koyarken kulpu tam saat üçü göstersin diye parmağıyla tabağın kenarını hizalıyor.'],
    ['leyla', 'Teklifim şu. Bir şey bulursan önce bana söyle. Komiserine sonra. Senin komiserin dürüst, ama dürüst insanlar yavaştır. Sigortanın elleri polisinkinden uzundur.'],
    ['leyla', 'Karşılığında ben de sana bulduğum her şeyi veririm. Hem ben Sermet’i yirmi yıldır tanırım. Sen tanımazsın.'],
    [N, 'Leyla gözlüğünün üstünden seni tartıyor. İlk günkü ters ifade gitmiş, yerinde sıcak, neredeyse anaç bir ilgi. Bu kadar hızlı ısınan ilgi insanı biraz üşütür.'],
    [N, 'Ilgaz kırdığı krakerin kırıntılarını avucunda topluyor. Masanın altında dizin onun dizine değiyor ve ikiniz de çekmiyorsunuz.']],
    ipucu: 'Bir ortak hız kazandırır. Bir komiser omuz verir. Sırrı kiminle paylaştığını bu dosya hatırlayacak.',
    choices: [
      { t: 'Elini uzat: “Anlaştık Leyla Hanım. Aramızda kalsın.”', to: 'd6', set: 'leyla_ortak', guven: { zeynep: -1 } },
      { t: '“Ne bulursam Komiser Zeynep’e götürürüm. İsterseniz siz de gelin.”', to: 'd6', set: 'leyla_zeynep', guven: { zeynep: +1 } }] },

  d6: { set: 'kafe', on: ['ilgaz', 'leyla'], lines: [
    [N, 'Leyla elini sıkıyor; avucu kuru, serin, sıkı. Kolonyasının kokusu bir süre senin parmaklarında kalıyor.', 'leyla_ortak'],
    ['leyla', 'Güzel. Akıllı çaylak. Bir şey bulunca beni ara, gece gündüz. Ben de uyumam zaten.', 'leyla_ortak'],
    [N, 'Ilgaz kâğıt kayığı parmağıyla ters çeviriyor; bir şey diyecek gibi oluyor, demiyor.', 'leyla_ortak'],
    [N, 'Leyla bir an duraklıyor, sonra gülümsüyor; geniş, rahat, hiç bozulmayan bir gülümseme.', 'leyla_zeynep'],
    ['leyla', 'Usulcü. Biliyordum. Peki. Komiserinle de konuşurum. Ama dikkatli ol çaylak, herkes senin kadar düz değil.', 'leyla_zeynep'],
    [N, 'Ilgaz’ın omuzları bir parmak iniyor; masanın altında dizi hâlâ dizine değiyor.', 'leyla_zeynep'],
    [N, 'Leyla kalkıyor, hesap istemeden masaya para bırakıyor. Çan çalıyor. Kolonya kokusu bir süre masada asılı kalıyor.'],
    [N, 'Ilgaz pencereden onun gidişine bakıyor. Sahil yolunda Leyla telefonunu kulağına götürüyor ve yürürken başını bir kez bile çevirmiyor.'],
    ['ilgaz', 'Lavanta. Bir eczacı kokuları unutmaz. Bu mahallede o kolonyayı bir tek iki kişi alır. Biri o, öbürü emekli bir öğretmen hanım.'],
    ['ilgaz', 'Ben bu kadını sevmedim. Bunu sana kıskançlıktan söylemiyorum. Kıskançlıktan söyleseydim başka türlü söylerdim.'],
    [N, 'Ilgaz bunu söyleyip gözlüğünü çıkarıyor ve camını kazağının ucuyla siliyor; silerken sana bakmıyor.'],
    ['ilgaz', 'Neyse. Gece nöbetim var. Sen de barınağa iniyorsun, değil mi? Yüzünden belli.'],
    [N, 'Kalkarken Ilgaz cebinden küçük bir şey çıkarıp avucuna bırakıyor: kâğıttan, minik bir kayık. Öbüründen daha küçük, daha dikkatli katlanmış.'],
    ['ilgaz', 'Bu batmaz. Ceketinin cebinde dursun. Barınak kaygandır, dikkat et.'],
    [N, 'Çan çalıyor. Ilgaz dışarıda bir kere dönüp el sallıyor. Kayığı iç cebine, rozetin durduğu yere koyuyorsun.'],
    [N, 'Saat dokuza üç saat var. Cemil Amir’den mesaj: “Savcılık Vedat diye birini tanıyor. Kaçakçılık, iki dosya, ikisinde de beraat. Dokuzda barınakta. Feneri unutma.” İki beraat. Ya çok masum ya avukatı çok iyi.']], next: 'd7' },

  d7: { set: 'sariyer_barinak', bolum: 'Balıkçı Barınağı · 21.00', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Barınak gece başka bir yer: iki sokak lambası, inatçı bir ampul, suyun üstünde titreyen sarı yollar. Tekneler birbirine sürtünüyor, ağlar yosun ve mazot kokuyor.'],
    [N, 'Sabah burada kimliksiz, silahsız, ağların arkasına çömelmiştin. Şimdi kimliğin cebinde, silahın belinde; ama dizlerin aynı yeri hatırlıyor.'],
    [N, 'Sabahki operasyonun izleri hâlâ burada: helikopterin kaldırdığı kum, unutulmuş bir şerit. Balıkçılar seni görünce gülüyor. Artık barınağın folklorundasın.', 'operasyon'],
    [N, 'Cemil Amir mendireğin dibindeki bir tahta kasanın üstüne oturmuş, elindeki ikisi de boş iki ince belli bardağı bir kâğıt peçeteyle siliyor.'],
    ['cemil', 'Deniz Yıldızı en sonda. Mavi tekne, pruvasında yarım yıldız. Işığı sönük, kimse yok. Balıkçılar Vedat’ı akşamdan beri görmemiş.'],
    ['cemil', 'Arama kararımız yok. Savcı sabaha çıkarır dedi. Sabaha kadar bu tekne üç kere boşalır.'],
    [N, 'Deniz Yıldızı: küçük, eski, ahşap bir balıkçı teknesi. Kamaranın kapısı aralık. Pruvadaki yıldızın yarısı boyanmış, yarısı yarım kalmış.'],
    [N, 'Yandaki teknede yaşlı bir balıkçı ağ örüyor. Kimse sormadan: “Vedat iyi denizcidir. Balık tutmaz ama. Hiç tutmadı.” Ağına geri eğiliyor.'],
    ['cemil', 'Bir de şu var çaylak. Biz buraya gelirken sahil yolunda bir siyah araba durdu, sonra gitti. Plakasını alamadım. Gözlerim artık gece eskisi gibi görmüyor.'],
    ['cemil', 'Ne diyorsun? Usul mü, yol mu?']],
    ipucu: 'Usulsüz bir arama bir defteri bugün verir, yarın bir avukata. Bekleyen göz bir yüzü görür ama defteri kaçırabilir.',
    choices: [
      { t: 'Kamaranın aralık kapısına yürü: “Kapı açıksa usul de açıktır amirim.”', to: 'd7b', set: 'tekne_ara', adim: 'e4_parilti.tekne', guven: { cemil: +1, zeynep: -1 } },
      { t: 'Kasaların arkasına çömel: “Bekleyelim. Sahibi gelirse kapıyı o açsın.”', to: 'd7b', set: 'tekne_bekle', adim: 'e4_parilti.tekne', guven: { zeynep: +1 } }] },

  d7b: { set: 'sariyer_barinak', mood: 'gece', on: ['cemil', 'vedat'], delil: 'yedi_adres', lines: [
    [N, 'Güverteye adım atıyorsun, tekne yana yatıp doğruluyor. Kamarada bir masa, bir ranza, ıslak battaniye, çaydanlık. Duvarda raptiyeli bir deniz haritası.', 'tekne_ara'],
    [N, 'İki saat bekliyorsunuz. Sonra bereli, iri, hızlı bir gölge geliyor, kamaradan bir çanta alıp kapıyı aralık bırakıp gidiyor.', 'tekne_bekle'],
    ['cemil', 'Sahibi kapıyı açtı, bıraktı. Usul de açık bıraktı demek. Hadi.', 'tekne_bekle'],
    [N, 'Güverteye atlıyorsun. Masada çaydanlık, duvarda deniz haritası. Çanta gitmiş ama ranzanın altında naylona sarılı bir şey kalmış.', 'tekne_bekle'],
    [N, 'Feneri haritaya tutuyorsun: Boğaz’ın iki yakası. Kıyı boyunca yedi raptiye, altısı yeşil, biri kırmızı. Kırmızı olan Çınaraltı’nda, yokuşun başında.'],
    [N, 'Masanın çekmecesinde naylona sarılı, mavi kapaklı kalın bir defter var; Tarık’ın anlattığı defter. Kapağına tükenmez kalemle bir yıldız çizilmiş.'],
    [N, 'Sayfaları çeviriyorsun: rüzgâr, akıntı, yakıt. Sonra bir liste: yedi adres, yanlarında tarih ve küçük yeşil birer nokta.'],
    [N, 'Sarıyer, Yalıboyu Sokak, on dört. Rumelikavağı, İskele Arkası, üç. Beykoz, Paşabahçe, yirmi bir. Kandilli, Kule Sokak, beş. Anadoluhisarı, Göksu, on bir. Fenerkapı, Liman Yolu, iki.'],
    [N, 'Yedinci satır: Çınaraltı, ada yüz on iki, parsel dokuz. Nuri Uysal. Tarih yarın. Noktası yok.'],
    ['cemil', 'Altı nokta yeşil. Biri boş. Yeşil nokta ne demek, sence?'],
    [N, 'Altı nokta yeşil; gerdanlıkta yedi taş vardı. Defteri ışığa tutuyorsun ve kalbin bir anda gırtlağına çıkıyor.'],
    ['cemil', 'Taş, değil mi? Her ev bir taş. Biri bu evleri zümrütle ödemiş ya da zümrütle ödenmiş.'],
    ['cemil', 'Sermet dedi ya, yedi taş yedi ev. Adam ağzından kaçırmamış. Bize söylemiş. Korkudan.'],
    [N, 'Defterin arka kapağına bir kâğıt yapışmış. Daktiloyla: “Sıradaki: Çınaraltı. İş bitince haber ver.” Bir şey tuhaf. Fenerin ışığında bakınca görüyorsun: “İş”teki ş satırdan bir saç teli yukarı kaymış. Şimdilik sadece tuhaf.'],
    [N, 'Arkanda mendirekte ağır bir ayak sesi duruyor. Dönüyorsun. Fener bir bereye, bir yüze, iri kırmızı ellere çarpıyor: bereli Vedat, elinde halat.'],
    ['vedat', 'Benim teknemde ne arıyorsun polis?'],
    [N, 'Cevap vermene fırsat kalmıyor; Vedat halatı bırakıp mendireğin ucuna doğru koşmaya başlıyor. Cemil Amir arkandan bağırarak ayağa fırlıyor.'],
    [N, 'Mendireğin betonu yosunlu, kaygan ve karanlık. Cemil Amir’in ilk adımında bir şey kayıyor: bir ses, bir küfür, sonra sert bir düşüş.']],
    next: 'd8' },

  d8: { set: 'sariyer_barinak', mood: 'gergin', on: ['cemil', 'vedat'], sure: 8, lines: [
    [N, 'Cemil Amir mendireğin dibinde, ıslak betonun üstünde, bir dizi bükülmüş yatıyor; şapkası iki adım ötede, suyun kenarında. Belini tutuyor.'],
    ['cemil', 'Bir şeyim yok! Koş! Koş çaylak, dedim!'],
    [N, 'Bir şeyi var, sesinden belli. Bıyığının altında dişlerini sıkıyor; eli belinden kalçasına kayıyor ve orada kalıyor.'],
    [N, 'Vedat mendireğin ucuna koşuyor, orada motorlu bir kayık bağlı. Kırk adım. Fenerin ışığı sırtında zıplıyor: lacivert mont, bere, iri omuzlar. Bu yolu karanlıkta çok koşmuş biri.'],
    [N, 'Kafanda ilk gece çıkmazda Cemil Amir’in bağırışı çınlıyor: tek başına nereye gidiyorsun?']],
    ipucu: 'Kaçan bir adamın bir şeyi geride kalır. Yere düşen bir adamın da. Hangisini toplarsan, gecenin geri kalanı ona göre şekillenir.',
    choices: [
      { t: 'Vedat’ın peşinden mendireğin ucuna koş', to: 'd8b', set: 'vedat_kovala' },
      { t: 'Feneri bırak, Cemil Amir’in yanına diz çök', to: 'd8b', set: 'cemil_yardim', varsayilan: true, guven: { cemil: +1 } }] },

  d8b: { set: 'sariyer_barinak', mood: 'gece', on: ['cemil', 'vedat?vedat_kovala'], lines: [
    [N, 'Koşuyorsun. Botların yosunda kayıyor, bir kere elin betona çarpıyor ve kalkıyorsun. Vedat kayığın ipine eğilmiş, düğümü çözmeye çalışıyor.', 'vedat_kovala'],
    [N, 'Arkasından atılıyorsun. Parmakların önce montunun yakasına, sonra beresine değiyor ve bere elinde kalıyor.', 'vedat_kovala'],
    [N, 'Vedat bir kere dönüp bakıyor: kırk beşlerinde, kırlaşmış kısa saç, kulağında küpe. Gözünde korku yok. Sadece yarım kalmış bir işin sıkıntısı.', 'vedat_kovala'],
    ['vedat', 'Bereyi sakla polis. Kışın lazım olur.', 'vedat_kovala'],
    [N, 'Kayığa atlamıyor. Mendirekten başının üstüne kara suya dalıyor. Bir dakika sonra çok uzakta bir motor öksürüp Karadeniz’e doğru kayboluyor.', 'vedat_kovala'],
    [N, 'Bereyi fenerin ışığına tutuyorsun; ıslak, yün, tuz kokuyor. İç astarında bir cep var ve cepte katlanmış, ıslanmamış bir kâğıt.', 'vedat_kovala'],
    [N, 'Bir kafe fişi: Liman Kafe, bugün, on yedi elli. Bir sade kahve, bir su. Senin Ilgaz’la çay içtiğin saat.', 'vedat_kovala'],
    [N, 'Vedat sen o masadayken oradaydı; ya da o masaya bakan bir yerde. Fişi poşete koyarken parmakların soğuktan değil, başka bir şeyden titriyor.', 'vedat_kovala'],
    [N, 'Feneri betona bırakıp Cemil Amir’in yanına çömeliyorsun. Uzaktan bir motor sesi geliyor, sonra kayboluyor; bırakıyorsun.', 'cemil_yardim'],
    ['cemil', 'Kaçtı. Kaçsın. Deniz onu bir gün geri getirir. Deniz herkesi geri getirir.', 'cemil_yardim'],
    [N, 'Cemil Amir’in koluna girip kaldırıyorsun, bütün ağırlığı omzunda. Otuz bir yıl, omuzda tartılınca ağır geliyor.', 'cemil_yardim'],
    ['cemil', 'Hanım otuz yıldır “emekli ol” der. Ben de her sene “seneye” derim. Bu gece eve gidince sesimi çıkarmayacağım. Sen de söyleme.', 'cemil_yardim'],
    [N, 'Şapkasını suyun kenarından alıp başına koyuyorsun, biraz yana kayık, olması gerektiği gibi. Teşekkür etmiyor, başını sallıyor. Bu daha fazlası.', 'cemil_yardim'],
    [N, 'Minibüse kadar yürümeniz yirmi dakika sürüyor. Cemil Amir arka koltuğa uzanıp bacağını kapının dışına sarkıtıyor.'],
    ['cemil', 'Ambulans çağırma. Sabah Ilgaz’a giderim, bir krem verir. Sen de Zeynep’i ara, defteri anlat. Ben biraz gözümü kapatayım.'],
    [N, 'Saat bire geliyor ve barınak boşalmış; kulübenin önündeki ampul hâlâ yanıyor. Defter cebinde, ağırlığı bir taş gibi.'],
    [N, 'Telefonun çalıyor; kayıtlı olmayan bir numara. Bodrum gecesinden beri kayıtlı olmayan numaralardan korkuyorsun; bunun bir fobi adı olmalı.'],
    [N, 'Açıyorsun. Bir nefes, bir rüzgâr sesi; sonra tanıdık, jöleli bir ses, bu sefer yorgun ve alçak.'],
    [N, 'Sermet: “Çaylak. Benim. Sermet. Altıda çıktım, kimseye gitmedim. Gidecek kimsem yok zaten.”'],
    [N, '“Barınaktayım. Mendireğin öbür ucunda, arabanın içinde. Seni gördüm. Vedat’ı da gördüm.”'],
    [N, '“Konuşacağım. Ama yalnız seninle. Saat iki. Bir saat ver bana, düşüneyim, sonra her şeyi anlatacağım. Bana mektup yazanı da.”']],
    next: 'd9' },

  d9: { set: 'sariyer_barinak', bolum: 'Barınak · 01.10', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Telefon kapanıyor, karanlık birden yaklaşıyor. Mendireğin öbür ucunda, kayaların dibinde farları kapalı bir araba seçer gibi oluyorsun. İçinde kimse kıpırdamıyor.'],
    [N, 'Mektup yazanı da, dedi. Mektup. Bu kelimeyi defterin arka kapağındaki daktilolu kâğıtla yan yana koyuyorsun: Sıradaki: Çınaraltı.'],
    [N, 'Yine bir gece, yine kayıtlı olmayan bir numara, yine “yalnız gel”. Bu mahallede bazı cümleler fazla sık tekrar ediyor.'],
    [N, 'Üç gece önce aynı cümleye inanıp bir bodruma inmiştin ve cebinden bir küpe çıkmıştı. Bu sefer bodrum yok, ama deniz var; deniz bodrumdan daha derin.', 'yalniz'],
    [N, 'Üç gece önce aynı cümleyi birine göstermiştin ve o biri on dakika geç kalmıştı. On dakika, bir bodrumda bir ömür.', '!yalniz'],
    [N, 'Cebindeki kâğıt kayığa dokunuyorsun, Ilgaz’ın katladığı, batmayan kayık. Kenarı ezilmiş ama yerinde. Bir an onu aramayı düşünüyorsun. Sadece sesini duymak için.'],
    [N, 'Aramıyorsun. Bu saatte bir çaylağın eczacıyı araması, yarın bütün mahallenin konuşacağı ikinci hikâye olur; birincisi zaten yeterince büyük.'],
    [N, 'Barınağın ağzındaki sokak lambası bir sönüp bir yanıyor ve her sönüşünde mendireğin öbür ucu biraz daha uzaklaşıyor gibi.'],
    [N, 'Minibüsün arka koltuğunda Cemil Amir gözlerini kapatmış; uyuyor mu, dinliyor mu, belli değil. Elleri karnının üstünde, şapkası yüzünde.'],
    [N, 'Zeynep’in numarası telefonunda. Bu saatte uyanık, her zaman uyanık; ama sabah koridorda avukatı görünce yüzünün nasıl kapandığını hatırlıyorsun.'],
    [N, 'Bir de kulağında Sermet’in sesi var: yorgun, korkmuş. Bu adamı ilk kez korkmuş duydun ve korkmuş insanlar ya gerçeği söyler ya da kaçar.']],
    ipucu: 'Sermet yalnız seni istiyor. Bu gece yanında kim olursa, yarın sabah anlatacağın hikâyeye o da tanık olacak.',
    choices: [
      { t: 'Cemil Amir’in şapkasını kaldır: “Amirim, uyanık mısınız? Bir saat sonra yanımda olun.”', to: 'd10', set: 'sermet_cemil', adim: 'e4_parilti.gece', guven: { cemil: +1 } },
      { t: 'Zeynep’i ara: “Sermet konuşmak istiyor. Siz barınağın ağzında bekleyin.”', to: 'd10', set: 'sermet_zeynep', adim: 'e4_parilti.gece', guven: { zeynep: +1 } },
      { t: 'Kimseyi uyandırma. Bu sefer Sermet’in yüzüne yalnız bak.', to: 'd10', set: 'sermet_yalniz', adim: 'e4_parilti.gece', guven: { zeynep: -1, cemil: -1 } }] },

  d10: { set: 'sariyer_barinak', bolum: 'Mendireğin Ucu · 02.00', mood: 'gece', on: ['cemil?sermet_cemil', 'zeynep?sermet_zeynep'], son: true, lines: [
    [N, 'Cemil Amir şapkayı yüzünden çekiyor; uyumuyormuş. Bacağını dikkatle minibüsten indirip belini tutarak doğruluyor.', 'sermet_cemil'],
    ['cemil', 'Topal bir amirle bir çaylak. Mendireğin ucuna kadar yürürüz. Yavaş yürürüz ama yürürüz.', 'sermet_cemil'],
    [N, 'Zeynep ikinci çalışta açıyor, sesi hiç uykulu değil. Yirmi dakika sonra bir ekip arabasının farları barınağın ağzında sönüyor.', 'sermet_zeynep'],
    ['zeynep', 'Ben burada duruyorum. Telsiz açık. Bu sefer on dakika geç kalmayacağım.', 'sermet_zeynep'],
    [N, 'Kimseyi uyandırmıyorsun. Telefonunu sessize alıyorsun; şarj yüzde yirmi bir. Bu sefer sayıyorsun.', 'sermet_yalniz'],
    [N, 'Saat iki. Mendireğin ucuna yürüyorsun. Rüzgâr dönmüş, artık denizden değil karadan esiyor; yanık bir şey kokmuyor, yalnızca tuz.'],
    [N, 'Mendireğin en ucunda siyah, uzun, temiz bir araba. Sermet’in arabası. Sabah karakolun önünde avukatı kapısını açmıştı.'],
    [N, 'Motor çalışıyor. Farlar yanık ama denize dönük; ışık suyun üstünde iki uzun, beyaz yol açıyor ve karanlıkta bitiyor.'],
    [N, 'Sürücü kapısı ardına kadar açık ve kapı uyarısı ince ince ötüyor: bip, bip, bip. Arabada kimse yok.'],
    [N, 'Feneri içeri tutuyorsun. Kimse yok. Kontakta anahtar, kül tablasında filtresi ısırılmış tek bir sigara.'],
    [N, 'Sürücü koltuğunda tek dal beyaz lilyum. Nuri Amca’nın bastonuyla yokuştan aşağı ittiği çiçeklerin aynısı.'],
    [N, 'Lilyumun yanında ağzı ipek bir kordonla bağlı, küçük, koyu yeşil, kadife bir kese var.'],
    [N, 'Eldivenle keseyi açıyorsun, avucuna yeşil, temiz, pırıl pırıl bir taş düşüyor. İçinde bahçe yok. Nuri Amca’nın sesi: temiz zümrüt yalan söyler. Cam.'],
    [N, 'Kapının dibinde betonda iki ıslak iz: bir ayakkabı ucu, sürüklenmiş bir topuk. Mendireğin kenarına kadar gidip suyun başında bitiyor.'],
    [N, 'Denize bakıyorsun; su simsiyah. Çok uzakta, Karadeniz’e doğru, ışıksız bir teknenin motor sesi bir an duyulup kayboluyor.'],
    ['cemil', 'Çaylak. Bu bir kaçış değil. Kaçan adam lilyum bırakmaz.', 'sermet_cemil'],
    ['zeynep', 'Kimse bir şeye dokunmasın. Bu artık bir kayıp vakası. Belki daha kötüsü.', 'sermet_zeynep'],
    [N, 'Telefonun titriyor; Sermet’in numarasından bir mesaj, gönderilme saati bir elli dokuz. Mesajda tek bir kelime var: “Geç.”', 'sermet_yalniz'],
    [N, 'Cam taşı avucunda sıkıyorsun. Kenarlarından biri azıcık eğik; bilerek. Ustalar öyle yapar, imza gibi.'],
    [N, 'Biri sana bir şey gösteriyor. Kimin parmağında, kimin defterinde, kimin denizinde olursa olsun, bu taşlar bir yerde birleşiyor.'],
    [N, 'Arabanın kapı uyarısı ötmeye devam ediyor: bip, bip, bip. Kapatacak kimse yok.']],
    gelecek: 'Gelecek bölümde: Müdür, Sermet’in kaçtığını açıklıyor. Defterdeki yedi adresin altısı, yanmış evler. İlk durak Sarıyer; Ilgaz o gün izinli.' }
} };
