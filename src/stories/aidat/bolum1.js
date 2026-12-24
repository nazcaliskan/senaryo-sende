import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 1: "Olağanüstü Toplantı"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/AIDAT_KANON.md
// Mekânlar: ev (7 numara, koliler), apartman (Lale Apartmanı lobisi, merdiven), mahzen (sığınağa inen merdiven).
// KARAKTERLER: hulusi (telefonda), remzi, necdet, gulseren, ferruh, burak, ezgi, kaya.
// Ölçerler: nalan, gulseren, remzi (güven), lal, kaya (kalp).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   gelis_kurabiye / gelis_kulaklik / gelis_sessiz    toplantıya nasıl gittin
//   kedi_evet / kedi_hayir / kedi_cekimser            kedi oylaması
//   airbnb_savun / airbnb_necdet / airbnb_saka        Kaya'nın kaçak Airbnb'si
//   toplanti_kayit / toplanti_soru / toplanti_sus     400 bin açıklanınca (kayıt: delil tutanak)
//   gece_kaya / gece_gulseren / gece_remzi            toplantıdan sonra
//   mesaj_dinle / mesaj_cevap / mesaj_birak           Necdet'in 23.38 sesli mesajı (dinle: delil sesli_mesaj)
//   kapi_ac / kapi_delik / kapi_kulaklik              23.53 merdivendeki ses

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'a1_toplanti', ad: 'Yeni komşu, ilk toplantı', alt: 'İki gün önce taşındın. Bu gece on iki daire bir lobide. Kulağını açık tut.',
      adimlar: [{ id: 'lobi', ad: 'Toplantıdan önce lobiyi kolaçan et' }, { id: 'kayit', ad: 'Toplantıyı kaydet' }, { id: 'grup', ad: 'Apartman grubunda kendini tanıt' }, { id: 'mesaj', ad: 'Gece gelen sesli mesajı dinle' }], gerek: 3,
      odul: { guven: { remzi: +1 }, not: 'Remzi Efendi sana daha çok güveniyor · sezon ipucu: bu apartmanda iki baston var, biri ses etmez.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g1soguk, 23.52 kamera kaydı), merdivende Remzi Efendi'yle uzun konuşma
    // (g1remzi; iki bastonun sesi), lobiyi kolaçan et (g1ara), apartman grubu (g1grup, sohbet), gece sesine süreli karar (a5b).
    g1soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on bir elli iki. Bir kapı zili kamerasının siyah beyaz görüntüsü. Karanlık bir merdiven.'],
      [N, 'Biri yukarı çıkıyor. Yüzü görünmüyor. Koltuğunun altında kalın bir şey var. Her adımda bir ses: tık. Tık. Tık.'],
      [N, 'Görüntü titriyor, sonra kararıyor. Geriye yalnızca ses kalıyor. Mermer, metal ve acele etmeyen biri.'],
      [N, 'Bu sesi tanımak için önce bu apartmana taşınman ve ilk toplantına kurabiyeyle gitmen gerekecek.']],
      next: 'a0' },

    g1remzi: { set: 'apartman', mood: 'gece', on: ['remzi'], tepki: [
      { satir: 3, secenekler: [{ t: 'Not aldım.', y: 1, ifade: 'gulumse', cevap: 'Aferin. Not alan kazanır.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Ben her yere otururum.', y: -1, cevap: 'Otur. Sonra görürsün.' }] },
      { satir: 9, secenekler: [{ t: 'Otuz yedi kuruş!', y: 1, ifade: 'kahkaha', cevap: 'Otuz yedi! Çay bile olmaz!' }, { t: 'Düzenli adammış.', y: 0 }, { t: 'Cimrilik bu.', y: -1, cevap: 'Cimri değil, bankacı. Fark var.' }] }], lines: [
      [N, 'Remzi Efendi seni merdivenin başında durduruyor. Elinde bir çay tepsisi, tepside on dört bardak. Yirmi iki yıldır sayıyı hiç şaşırmamış.'],
      ['remzi', 'Dur bakalım yedi numara. Toplantıya girmeden bu apartmanı bir öğren. Yoksa yanlış yere oturursun.'],
      [N, '“Yanlış yer mi var?” diyorsun.'],
      ['remzi', 'Var tabii. Gülseren Hanım’ın sandalyesi kedi tüyü. Ferruh Bey’in sandalyesine kimse oturmaz. Hâkimdi. Hâlâ hâkim.'],
      [N, '“Ferruh Bey kim?” diyorsun. Remzi Efendi sesini alçaltıyor. Tepsideki bardaklar bile susuyor gibi.'],
      ['remzi', 'On bir numara. Denetim kurulu. Sabah beşte kalkar, bastonla iner, ekmeğini alır. Tık, tık, tık. Saat gibi. Ben onunla uyanırım.'],
      [N, '“Gülseren Hanım da bastonlu değil mi?” diyorsun. Kulağın her şeyi not alıyor, sen istemesen de.'],
      ['remzi', 'Onunki ses etmez. Kauçuk. Kediler ürkmesin diye taktırdı. Gülseren Hanım gelir, anlamazsın. Ferruh Bey gelir, bütün apartman anlar.'],
      [N, '“Peki Necdet Bey?” diyorsun.'],
      ['remzi', 'Necdet Bey kuruşu kuruşuna. Benim maaşı bile kuruşlu yatırır. Dokuz bin dört yüz on iki lira otuz yedi kuruş. Otuz yedi kuruşu ne yapayım?'],
      [N, 'Gülüyorsun. Remzi Efendi de gülüyor. Sonra bir an duruyor, yukarı bakıyor. En üst kata.'],
      ['remzi', 'Bu gece toplantı uzun sürer. Sen kurabiyeni ye. Bir şey duyarsan da duymamış ol. Bu apartmanda öyle yaşanır.']],
      next: 'a0c' },

    g1ara: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Lobide henüz kimse yok. Sandalyeler dizili, bir masa, bir lambader. Toplantıya on dakika var. Bir ses kurgucusu boş odayı da dinler.']],
      ipucu: 'Bir apartmanın bütün hikâyesi aidat çizelgesinde, kapıcının telefonunda ve elektrik faturasındadır.',
      oyun: { tur: 'ara', soru: 'Toplantıdan önce lobiyi kolaçan et.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'kalorifer', ad: 'Aidat çizelgesi', t: 'Kaloriferin üstünde aidat çizelgesi. Her ay, her daire. On bir numaranın karşısında hep aynı not: “Denetlendi. F.”' },
          { yer: 'telefon', ad: 'Yerdeki telefon', t: 'Şarja takılı bir telefon, Remzi Efendi’nin. Ekranda yarım bir mesaj: “Necdet Bey: Sığınağın ikinci anahtarı kimde?”' },
          { yer: 'isik', ad: 'Işık zinciri', t: 'Pencerenin üstünde minik ampuller, gece gündüz yanıyor. Necdet Bey toplantıda elektrik faturasını soracak. Belli.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencereden bahçe görünüyor. On dört çift kedi gözü sana bakıyor. Biri esniyor. Toplantıyı önemsemiyor.' },
          { yer: 'lambader', ad: 'Lambader', bos: true, t: 'Lambaderin ampulü yanık. Remzi Efendi: “Yarın değiştiririm.” Yirmi iki yıldır yarın.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının altında bir kabarıklık. Kaldırıyorsun. Bir terlik. Hayır, bir kedi. Kedi sana küsüyor.' }],
        sonucMetni: { tamam: 'Bir imza, bir anahtar sorusu, yanan ampuller. Toplantı başlamadan not dosyan doldu.', eksik: 'Kapı açılıyor, Gülseren Hanım giriyor. Kolaçan bitti, kediler kazandı.' } },
      choices: [
        { t: 'Lobiyi kolaçan ettin.', to: 'a1', sonuc: 'tamam', adim: 'a1_toplanti.lobi' },
        { t: 'Lobide oyalandın.', to: 'a1' }] },

    g1grup: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonun titriyor. Biri seni bir gruba eklemiş: “Lale Apt. Sakinleri.” On iki daire, on dokuz kişi, bir de bir kedinin profil fotoğrafı.']],
      ipucu: 'Bir apartman grubunda en çok yazan değil, en kısa yazan dikkat çeker. İmzasına bak.',
      oyun: { tur: 'sohbet', kim: 'necdet', grup: true, baslik: 'Lale Apt. Sakinleri', soru: 'Apartman grubuna eklendin. Kendini tanıt.', akis: [
        ['gulseren', 'Kedilerim adına teşekkür ederim komşular. Yeni komşumuza da hoş geldin.'],
        ['kaya', 'Norveçli misafirlerim sessiz olacaklarına söz verdi. Ama Norveççe söz verdiler.'],
        ['burak', 'Asansöre yüz seksen bin mi? Ben bir videoyla tamir ederim.'],
        ['necdet', 'Arkadaşlar, yarın sabah yedek akçe hesabını gruba atacağım. Kuruşu kuruşuna.'],
        ['ferruh', 'Grup yazışmalarında usule uyalım. Bu konular toplantıda konuşulur. F.'],
        { secenek: [
          { t: 'Necdet Bey, ben de görmek isterim hesabı.', y: 1, cevap: [['necdet', 'Yedi numara meraklıymış. İyi. Yarın sabah sekizde lobide ol.']] },
          { t: 'Merhaba! Yedi numara. Ses kurgucusuyum.', y: 0, cevap: [['gulseren', 'Hoş geldin yavrum. Kurabiyeler çok güzeldi.'], ['kaya', 'Ses mi? Bizim partiler o zaman sana dert.']] },
          { t: 'Ferruh Bey haklı, grup sakin olsun.', y: -1, cevap: [['ferruh', 'Teşekkür ederim. Yeni komşu usul biliyor.'], ['gulseren', 'Yavrum, sen de mi?']] }] },
        ['burak', 'Bu arada bodrumdaki uğultu benim değil. Söyleyeyim de.'],
        ['kaya', 'Kimse sormadı Burak.'],
        { secenek: [
          { t: 'Uğultu ne o zaman?', y: 1, sonuc: 'ugultu', cevap: [['burak', 'Kazan. Eski kazan. Kesin kazan.'], ['remzi', 'Kazan ağustosta yanmaz Burak Bey.']] },
          { t: 'Ben uyuyorum, iyi geceler.', y: 0, cevap: [['gulseren', 'İyi geceler yavrum. Kapını kilitle.']] },
          { t: 'Bodruma yarın birlikte bakalım.', y: 1, cevap: [['necdet', 'Bodruma ben bakacağım. Kimse inmesin.']] }] }],
        sonucMetni: { iyi: 'Grup seni sevdi. Gülseren Hanım bir kedi fotoğrafı gönderdi. Sonra bir tane daha. Sonra on iki tane.', orta: 'Grup seni fark etti. Bir kişi “Hoş geldin” yazdı, iki kişi “Kim bu?”', kotu: 'Ferruh Bey’in mesajının altında senin onayın duruyor. Gülseren Hanım çevrimdışı oldu.', ugultu: 'Kazan ağustosta yanmaz. Peki bodrumda ne uğulduyor?' } },
      choices: [
        { t: 'Apartman grubunda kendini tanıttın.', to: 'a5', sonuc: ['iyi', 'ugultu'], adim: 'a1_toplanti.grup' },
        { t: 'Apartman grubunu okudun.', to: 'a5' }] },

    a0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 1 · Olağanüstü Toplantı', on: [], lines: [
      [N, 'Bu apartmanda bu gece biri ölecek. Ama senin şu an tek derdin koliler.'],
      [N, 'Moda, Lale Apartmanı, yedi numara. İki gün önce taşındın. Salonda on dört koli, bir yatak, bir mikrofon standı ve duvara yaslanmış, henüz kurulmamış bir ses kabini.'],
      [N, 'Mesleğin ses kurgusu. Podcast, reklam, bazen bir belgesel. Kulağın herkesin duymadığını duyar. Bir kaydın arkasındaki buzdolabı uğultusunu, bir nefesin bir kelimeden önce titrediğini, bir sandalyenin üçüncü saniyede gıcırdadığını.'],
      [N, 'Bu yüzden bu daireyi tuttun. Arka cephe, sessiz, ağaçlı. Emlakçı Hulusi “sessizlik garantili” demişti. Yarım saattir üst kattan matkap sesi geliyor.'],
      [N, 'Telefonun çalıyor. Emlakçı Hulusi. Hulusi her telefonda bir şey satar, bu sefer bir tavsiye satıyor.'],
      ['hulusi', 'Kardeşim, bu akşam saat dokuzda lobide olağanüstü toplantı var. Git. Yeni kiracı gitmezse aidat zammını sana yazarlar, benden söylemesi. Ha bir de, yöneticiyle tartışma. Necdet Bey. Tartışanın kombisi bozuluyor o apartmanda.'],
      [N, 'Kapının altından bir kâğıt kayıyor. El yazısı, düzgün, dolmakalem. “Olağanüstü Kat Malikleri Kurulu. Salı 21.00. Lobi. Gündem: 1. Asansör. 2. Kediler. 3. Dördüncü daire. 4. Elektrik. 5. Diğer. Katılmayan, alınan kararları kabul etmiş sayılır. Yönetici Necdet.”'],
      [N, 'Kâğıdın altına biri kurşun kalemle eklemiş: “5. Diğer’e dikkat.” Başka bir el yazısı. Titrek, yaşlı.'],
      [N, 'Saat sekiz buçuk. Kapının önünde kapıcı Remzi Efendi’nin sesi: “Yedi numara! Hoş geldiniz! Çöp saat sekizde, kendiniz indirmeyin, ben alırım!” Sonra ayak sesleri uzaklaşıyor.'],
      [N, 'Yarım saat var. Kolilerin birinde annenin gönderdiği kurabiyeler. Ötekinde kulaklığın. Bir de Hulusi’nin “tartışma” uyarısı kulağında.']],
      ipucu: 'Bir apartmana ilk nasıl girdiğin, komşuların seni ne olarak hatırlayacağını belirler. Bu apartmanda hatırlanmak önemli olacak.',
      choices: [
        { t: 'Annenin kurabiyelerini bir tabağa diz, toplantıya ikram götür.', to: 'a0b', set: 'gelis_kurabiye', guven: { gulseren: +1, remzi: +1 } },
        { t: 'Kulaklığını boynuna as, telefonu kayda hazır tut. Alışkanlık.', to: 'a0b', set: 'gelis_kulaklik' },
        { t: 'Hiçbir şey götürme. Arkada otur, kimseyle göz göze gelme.', to: 'a0b', set: 'gelis_sessiz' }] },

    a0b: { set: 'apartman', mood: 'gece', on: ['remzi'], lines: [
      [N, 'Merdivenden iniyorsun. Lale Apartmanı’nın merdivenleri mermer, ortaları elli yılda çukurlaşmış. Her sahanlıkta bir saksı, her saksıda yorgun bir kauçuk. Işık otomatik, kırk saniye yanıyor, sonra sönüyor. Dördüncü sahanlıkta karanlıkta kalıyorsun.'],
      [N, 'Lobi. Eski bir avize, yarısı yanıyor. Duvarda posta kutuları, numaralı. Bir köşede asansör, kapısında “Arızalı. Bakım Bekleniyor.” yazıyor. Kâğıdın tarihi geçen yıl.'],
      [N, 'Ortada iki sıra plastik sandalye. Önde bir masa, masanın üstünde bir zil. Otel resepsiyonlarındaki gibi. Bir de yeşil kapaklı, kalın bir defter.'],
      [N, 'Remzi Efendi kapının yanında, elinde bir tepsi çay. Altmışlarında, kasketli, bıyıklı, Sivas şivesiyle konuşuyor. Seni görünce gülümsüyor.'],
      ['remzi', 'Yedi numara! Kurabiye mi getirdin? Allah razı olsun. Bu apartmanda yirmi iki yıldır kimse bir şey getirmedi toplantıya. Bir tek ben çay getiririm.', 'gelis_kurabiye'],
      [N, 'Remzi Efendi kurabiye tabağını alıp masanın yanındaki sehpaya koyuyor. Bir tane alıyor, ağzına atıyor. Gözlerini kapatıyor. “Ana eli” diyor. Hemen bir arkadaşın oldu.', 'gelis_kurabiye'],
      ['remzi', 'Yedi numara! Kulaklık mı o? Müzik mi dinleyeceksin toplantıda? Dinle dinle. Ben dinlerdim, iyi olur.', 'gelis_kulaklik'],
      [N, 'Remzi Efendi kulaklığına bakıp gülüyor. “Benim oğlan da takar” diyor. “Askerde.” Sonra çayını uzatıyor.', 'gelis_kulaklik'],
      [N, 'Remzi Efendi sana bir çay uzatıyor, bir şey demeden. Sen en arka sandalyeye oturuyorsun. Remzi Efendi göz ucuyla bakıyor. Yeni gelenler hep arkaya oturur. Hep de sonra öne geçerler. Kapıcılar bilir.', 'gelis_sessiz'],
      [N, 'Komşular birer birer geliyor. Hepsini ilk defa görüyorsun. Ve hepsi, ilk defa, seni süzüyor.']],
      next: 'g1remzi' },

    a0c: { set: 'apartman', mood: 'gece', on: ['hulusi', 'remzi'], lines: [
      [N, 'Lobide ilk karşılaştığın kişi Emlakçı Hulusi. Toplantıya davetli değil. Ama burada. Elinde bir dosya, yüzünde bir gülümseme. Hulusi her toplantıda bulunur, çünkü her toplantıda bir daire satılır, bir daire kiralanır, bir kiracı kızar.'],
      ['hulusi', 'Hoş geldin komşu! Yani müşterim. Yani komşum oldun artık. Daire nasıl? Güneş alıyor mu? Ben sana söylemiştim, güneş alır.'],
      [N, 'Daire güneş almıyor. Karşıdaki apartmanın duvarına bakıyor. Hulusi bunu biliyor. Sen de biliyorsun. Hulusi “güneş” derken akşam güneşini kastediyor, o da karşı apartmanın camından yansıyan, on beş dakika.'],
      ['hulusi', 'Bak sana bir tavsiye. Bu apartmanda üç kural var. Bir: Necdet Bey’le aidat tartışma. İki: Gülseren Hanım’ın kedisine pisi deme, adları var. Üç: Ferruh Bey’in önünden geçerken başını eğ. Hâkim o. Emekli ama hâkim.'],
      [N, 'Remzi Efendi bir tepsiyle geliyor. Çay. İnce belli bardaklar, her birinin yanında iki şeker. Toplantılarda Remzi Efendi çay dağıtır, yirmi iki yıldır. Hulusi bir bardak kapıyor, üç şeker atıyor, dördüncüyü cebine koyuyor.'],
      ['remzi', 'Hoş geldin evladım. Yedi numara değil mi? Çöp akşam yedide. Kapının önüne, poşet bağlı. Kediler poşet açar, Gülseren Hanım’a söylemeyin ama.'],
      [N, 'Remzi Efendi altmış dört yaşında. Gri bıyık, bir kasket, bir yelek. Elleri çatlak, ama bardakları tutuşu bir garson kadar zarif. Sivas aksanı var, “evladım” derken bir “ğ” ekliyor araya.'],
      ['hulusi', 'Remzi Efendi, toplantıda komisyonumu da konuşacak mıyız? Asansör ihalesine ben bir firma önermiştim.'],
      ['remzi', 'Hulusi Bey, sen her şeyden komisyon alırsın. Asansör de mi?'],
      ['hulusi', 'Asansör de bir taşıttır Remzi Efendi. Taşıtın da komisyonu olur.'],
      [N, 'Remzi Efendi bir şey diyecek, demiyor. Tepsiyle uzaklaşıyor. Hulusi sana göz kırpıyor. “Bu akşam bir şey olacak” diyor. “Necdet Bey’in yüzüne baktım, kırmızıydı. Bankacılar kırmızı olunca biri batar.”']],
      next: 'g1ara' },

    a1: { set: 'apartman', mood: 'gece', on: ['gulseren', 'ferruh', 'kaya'], lines: [
      [N, 'İlk gelen Gülseren Hanım. İki numara, giriş katı. Yetmiş bir yaşında, lacivert bir hırka, boynunda bir kedi madalyonu. Bastonunun ucu kauçuk, yere bastıkça ses çıkarmıyor. Hırkasında kedi tüyleri.'],
      ['gulseren', 'Yeni kiracı sen misin? Yedi numara? Kedilere karşı mısın? Kedilere karşıysan şimdiden söyle.'],
      [N, 'Daha cevap vermeden Gülseren Hanım ön sıraya oturuyor. Çantasından bir paket kedi maması çıkarıyor, kucağına koyuyor. Toplantıya mama ile gelmiş. Kanıt olarak.'],
      [N, 'Sonra Ferruh Bey. On bir numara, en üst kat. Yetmiş beş yaşında, emekli hâkim. Takım elbiseli, papyonlu, ceketinin cebinde bir pipo. Bastonunun ucu pirinç. Mermerde her adımında tık, tık. Herkes susuyor o gelince.'],
      ['ferruh', 'İyi akşamlar. Gündem maddesi beş “diğer” ne demek, biri açıklayacak mı? Usule aykırı. Gündem belirsiz olmaz.'],
      [N, 'Ferruh Bey ikinci sıraya oturuyor, bastonunu dizlerinin arasına koyuyor. Ceketinden hafif bir vişne kokusu geliyor. Pipo tütünü. Kokusu sana kadar uzanıyor.'],
      [N, 'Sonra dokuz numaradan bir çift. Burak ve Ezgi. Otuzlarında. Burak eşofmanlı, telefonu elinde, ekranında kırmızı yeşil grafikler. Ezgi takım elbiseli, işten yeni gelmiş, yüzünde “bugün olmasın” ifadesi. Matkap sesinin sahibi bunlar.'],
      [N, 'En son dört numaradan Kaya. Yirmi dokuz yaşında, gülümsemesi hazır, saçı dağınık ama özenle dağınık. Elinde bir şişe şarap. Toplantıya şarapla gelmiş. Herkese “akşamlar” diyor, sana göz kırpıyor.'],
      ['kaya', 'Yeni komşu! Ben Kaya. Teyzemin dairesinde kalıyorum. Yani, kalıyorum. Bazen misafirlerim oluyor. Çok misafirperverim.'],
      [N, 'Gülseren Hanım “misafir” kelimesini duyunca burnundan soluyor. Ferruh Bey bastonunu bir kere yere vuruyor. Tık. Kaya gülümsemeye devam ediyor.'],
      [N, 'Ve tam saat dokuzda, ne bir dakika önce ne bir dakika sonra, merdivenden yönetici iniyor.']],
      next: 'a1c' },

    a1c: { set: 'apartman', mood: 'gece', on: ['burak', 'ezgi', 'kaya'], lines: [
      [N, 'Lobide bir oturma savaşı. On iki daire, on dört sandalye, bir de Gülseren Hanım’ın kendi getirdiği kadife puf. Herkesin yıllardır bir yeri var. Sen yenisin. Yerin yok.'],
      [N, 'Burak ve Ezgi geliyor. Dokuz numara. Burak’ın saçında beyaz toz, tadilattan. Ezgi’nin kucağında bir laptop, açık, ekranda bir dilekçe. Ezgi toplantıda da çalışacak, belli. Burak sana el sallıyor, sonra tozlu elini pantolonuna siliyor.'],
      ['burak', 'Pardon. Mutfak kırıyorum. Gürültü olursa söyle. Yani söyleme, çünkü bitmesi lazım. Ama söyle.'],
      ['ezgi', 'Burak üç aydır mutfak kırıyor. Mutfak hâlâ yerinde. Ne kırdığını ben de bilmiyorum.'],
      [N, 'Burak gülüyor, gergin. Telefonu titriyor, bakıyor, rengi değişiyor, telefonu ters çeviriyor. Ezgi bunu görüyor. Bir şey demiyor. Dilekçesine dönüyor.'],
      [N, 'Sonra kapı açılıyor. İki kişi giriyor. Uzun boylu, sarışın, sırt çantalı, bavullu. İngilizce konuşuyorlar. Biri lobiye bakıyor, bir toplantı, on beş kişi, bir apartman yöneticisi. “Is this the check-in?” diyor.'],
      [N, 'Bütün lobi Kaya’ya dönüyor. Kaya kanepeden fırlıyor. “Kuzenlerim!” diyor. “Norveç’ten! Teyzemin tarafı!” Norveçliler Kaya’ya bakıyor. Kaya onlara bakıyor, gözleriyle bir şey söylüyor. Norveçliler anlıyor. “Yes. Cousins” diyor biri.'],
      ['kaya', 'Onları yukarı çıkarıp hemen geliyorum. Başlamayın sakın.'],
      [N, 'Kaya bavulları alıp merdivene koşuyor. Norveçliler arkasından. Asansör yok, bozuk. Dördüncü kata bavullarla. Lobi sessiz. Sonra Ezgi konuşuyor, ekranından başını kaldırmadan.'],
      ['ezgi', 'Kuzen. Bu ay altıncı kuzen. Kaya’nın teyzesi dünyanın her yerinde akraba bırakmış.'],
      [N, 'Burak gülüyor. Ezgi gülmüyor. Bir kapı açılıyor yukarıda, en üstte. Ağır, yavaş ayak sesleri iniyor. Ve bir ses. Tık. Tık. Her basamakta. Metal mermere. Kulağın dikiliyor. Alışkanlık.']],
      next: 'a1b' },

    a1b: { set: 'apartman', mood: 'gece', on: ['necdet', 'gulseren', 'ferruh'], lines: [
      [N, 'Necdet Bey. On iki numara, en üst kat, Ferruh Bey’in karşı dairesi. Altmış sekiz yaşında, emekli bankacı. İnce, uzun, gri saçları jöleli. Gözlüğü burnunun ucunda. Ceketinin cebinde üç kalem: mavi, kırmızı, kurşun.'],
      [N, 'Masaya oturuyor. Yeşil defteri açıyor. Zile bir kere basıyor. Ding. Lobi susuyor. Yirmi iki yıldır yönetici. Yirmi iki yıldır bu zile basıyor.'],
      ['necdet', 'Toplantı açılmıştır. Yeter sayı var. Yedi numaradaki yeni komşumuzu da aramızda görmekten memnunuz. Aidatınız ayın beşinde, IBAN kapıda yazılı, nakit Remzi Efendi’ye. Makbuzsuz para vermeyin.'],
      [N, 'Bu bir karşılama değil, bir bilgilendirme. Necdet Bey sana bakıp başıyla selam veriyor, sonra deftere geçiyor.'],
      ['necdet', 'Birinci madde, asansör. Teklif yüz seksen bin lira. Daire başına on beş bin. Oylamaya sunuyorum.'],
      [N, 'Kıyamet kopuyor. Gülseren Hanım “Ben giriş katındayım, asansöre binmem, neden ödeyeyim?” diyor. Burak “Yüz seksen bin mi? Bir önceki teklif seksen bindi!” diyor. Ferruh Bey “Usulen üç teklif alınması gerekir” diyor.'],
      [N, 'Necdet Bey zile basıyor. Ding. “Erteliyorum” diyor. “İkinci madde. Kediler.” Gülseren Hanım ayağa kalkıyor, bastonu elinde, kauçuk ucu sessizce yere değiyor.'],
      ['necdet', 'Bahçede ve merdiven boşluğunda on dört kedi besleniyor. Kediler posta kutularına tüy bırakıyor, sığınağın kapısını tırmalıyor. Bir daha beslenirse ceza yazılacak. İki numara bilir.'],
      ['gulseren', 'On dört değil, on üç! Pamuk geçen ay vefat etti. Saygı gösterin! Bu kediler bu apartmanın sakinleri, sizden önce buradaydılar!'],
      ['necdet', 'Kediler kat maliki değil, Gülseren Hanım. Oylamaya sunuyorum. Kedilerin bahçede beslenmesine izin verenler?'],
      [N, 'Gülseren Hanım elini kaldırıyor, sonra sana dönüyor. Gözleri bir soru. Yeni komşu, oyun ne?']],
      ipucu: 'İki numara bu apartmanın gözü. Onun tarafını tutmak ya da tutmamak, ilerde sana ne anlatacağını belirler.',
      choices: [
        { t: 'Elini kaldır. Kediler kalsın.', to: 'a2', set: 'kedi_evet', guven: { gulseren: +2 } },
        { t: 'Elini indir. Kurallar kurallar.', to: 'a2', set: 'kedi_hayir', guven: { gulseren: -1 } },
        { t: '“Çekimserim. Yeni geldim, kedileri tanımıyorum.”', to: 'a2', set: 'kedi_cekimser' }] },

    a2: { set: 'apartman', mood: 'gece', on: ['necdet', 'kaya', 'gulseren'], lines: [
      [N, 'Elini kaldırıyorsun. Gülseren Hanım sana dönüp gülümsüyor, kocaman. Sonra kedi madalyonunu öpüyor. Oylama altıya altı bitiyor. Necdet Bey kararı erteliyor. Gülseren Hanım bunu zafer sayıyor.', 'kedi_evet'],
      [N, 'Elini indiriyorsun. Gülseren Hanım sana bakıyor, uzun uzun. Bir şey söylemiyor. Ama kucağındaki mama paketini sıkıyor. Oylama altıya altı bitiyor. Erteleniyor. Gülseren Hanım seni not ediyor, belli.', 'kedi_hayir'],
      [N, '“Çekimserim” diyorsun. Necdet Bey kaşını kaldırıyor, deftere bir şey yazıyor. Gülseren Hanım “Tanırsın” diyor. “Yakında. Pamuk da seni tanısın isterdim.” Oylama erteleniyor.', 'kedi_cekimser'],
      ['necdet', 'Üçüncü madde. Dördüncü daire. Komşularımızdan şikâyet var. Dördüncü dairede her hafta farklı insanlar kalıyor. Bavullu. Gece ikide şarkı söyleyen. Bu bir otel değil.'],
      [N, 'Herkes Kaya’ya dönüyor. Kaya şarap şişesini kucağına alıyor, bebek gibi. Gülümsemesi hiç düşmüyor.'],
      ['kaya', 'Necdet Bey, onlar arkadaşlarım. Ben çok sosyal biriyim. Arkadaşlarım da çok. Yabancı arkadaşlarım da. Bir de bavulla gelmeyi seviyorlar, ne yapayım.'],
      ['necdet', 'Arkadaşların sana günlük üç bin lira ödüyor, Kaya. İlanın internette. Fotoğrafında bu lobinin avizesi var. Belediyeye ve vergi dairesine yazı yazacağım. Bu hafta.'],
      [N, 'Kaya’nın gülümsemesi bir milim kayıyor. Sadece bir milim. Sonra geri geliyor. Sana dönüyor. Kurtar beni, der gibi. Ya da yanımda ol. Bir göz kırpma daha.']],
      ipucu: 'Kaya bir yardım istiyor. Bu toplantıda kimin yanında oturduğun, gece kimin kapısını çalacağını belirler.',
      choices: [
        { t: '“Necdet Bey, belki önce konuşmak lazım. Belediye çok sert.”', to: 'a2b', set: 'airbnb_savun', guven: { kaya: +1 } },
        { t: '“Haklısınız. Ben de taşındığımdan beri bavul sesi duyuyorum.”', to: 'a2b', set: 'airbnb_necdet', guven: { kaya: -1 } },
        { t: '“Kaya, bir gece de bize oda verir misin? Bütçem kalmadı.”', to: 'a2b', set: 'airbnb_saka', guven: { kaya: +1 } }] },

    a2b: { set: 'apartman', mood: 'gece', on: ['necdet', 'kaya', 'burak', 'ezgi'], lines: [
      [N, 'Necdet Bey sana bakıyor. Gözlüğünün üstünden. Bir bankacının kredi başvurusuna bakışı. “Konuştuk, yedi numara” diyor. “İki yıldır konuşuyoruz.” Kaya sana masanın altından başparmağını kaldırıyor.', 'airbnb_savun'],
      [N, 'Kaya sana döner dönmez gülümsemesini sana da yöneltiyor. Ama bu sefer gözleri gülmüyor. “Bavul sesi” diyor, alçak sesle. “Not ettim.” Necdet Bey başıyla sana teşekkür ediyor.', 'airbnb_necdet'],
      [N, 'Lobide bir kahkaha patlıyor. Burak gülüyor, Remzi Efendi gülüyor, Gülseren Hanım bile kıkırdıyor. Kaya kahkahayı basıyor, “Sana bedava!” diyor. Necdet Bey zile basıyor. Ding. Ama dudağının kenarı kıpırdamış.', 'airbnb_saka'],
      ['necdet', 'Dördüncü madde. Elektrik. Ortak alan elektrik faturası son üç ayda üç katına çıktı. Merdiven ışığı aynı. Bahçe lambası aynı. Ama sayaç dönüyor. Gece. Özellikle gece.'],
      ['necdet', 'Sığınaktan bir uğultu geliyor. Ben duydum. Remzi Efendi duydu. Sığınakta bir şey çalışıyor. Kimin ne çalıştırdığını öğreneceğim.'],
      [N, 'Burak birden telefonunu kapatıyor. Ezgi ona bakıyor. Uzun, soğuk, “eve gidince konuşacağız” bakışı. Burak tavana bakıyor.'],
      ['burak', 'Belki kalorifer kazanıdır abi. Eski kazan. Çok elektrik yer o.'],
      ['necdet', 'Kalorifer kazanı doğalgazla çalışır, Burak. Ağustostayız. Kapalı.'],
      [N, 'Ezgi gözlerini kapatıyor. Burak bir şey diyecek, demiyor. Necdet Bey deftere bir not düşüyor, kırmızı kalemle. Kırmızı kalemi ilk defa kullanıyor bu gece.'],
      [N, 'Sonra yeşil defteri kapatıyor. Gözlüğünü çıkarıyor. Siliyor. Takıyor. Lobi susuyor. Bir şey geliyor, herkes seziyor.']],
      next: 'a3' },

    a3: { set: 'apartman', mood: 'gergin', on: ['necdet', 'ferruh'], lines: [
      ['necdet', 'Beşinci madde. Diğer.'],
      [N, 'Ferruh Bey doğruluyor. “Usule aykırı” demeye hazırlanıyor. Necdet Bey elini kaldırıyor, onu durduruyor. Yirmi iki yıllık yönetici, otuz yıllık hâkimi bir el hareketiyle susturuyor.'],
      ['necdet', 'Apartmanın yedek akçesi. Yirmi yıldır biriktirdiğimiz para. Çatı, kazan, deprem güçlendirmesi için. Hesapta altı yüz bin lira olması gerekiyordu. Geçen hafta bankaya baktım. İki yüz bin lira var.'],
      [N, 'Lobi donuyor. Gülseren Hanım’ın elinden mama paketi kayıyor, yere düşüyor, mamalar saçılıyor. Kimse eğilip toplamıyor.'],
      ['necdet', 'Dört yüz bin lira yok. Ben harcamadım. Her kuruşu bu deftere yazdım. Ama faturalar var. Ödenmiş faturalar. Benim imzam yok altlarında. Başka imzalar var.'],
      ['ferruh', 'Necdet, ne ima ediyorsun? Faturalar denetlendi. Her yıl. Denetim kurulu imzaladı.'],
      ['necdet', 'Biliyorum Ferruh. Denetim kurulu imzaladı. Yarın sabah sekizde, bu lobide, her şeyi açıklayacağım. Faturaları, imzaları, kimin cebine ne gittiğini. Denetim kurulu da dahil, imzası olan herkes hesap verecek.'],
      [N, 'Ferruh Bey ayağa kalkıyor. Bastonunu yere vuruyor. Tık. Sesi lobide yankılanıyor, mermerden duvara, duvardan avizeye.'],
      ['ferruh', 'Bu bir hakarettir. Otuz bir yıl hâkimlik yaptım. Ben imzamı bilerek atarım. Yarın sabah sekizde burada olacağım, Necdet. Avukatımla.'],
      [N, 'Ferruh Bey merdivene yürüyor. Asansör bozuk. Tık, tık, tık. Beş kat. Her basamakta bir tık. Ses yukarı doğru uzaklaşıyor, sonra bir kapı kapanıyor. Bütün apartman o kapının sesini duyuyor.'],
      [N, 'Necdet Bey zile basıyor. Ding. “Toplantı kapanmıştır” diyor. Ama kimse kalkmıyor. Herkes birbirine bakıyor. Dört yüz bin lira. Yarın sabah sekiz. Bir lobi dolusu şüphe.'],
      [N, 'Telefonun elinde. Kayıt uygulaması açık. Kırmızı tuş parmağının altında. Necdet Bey defterini toplarken herkes bir şey fısıldıyor.']],
      ipucu: 'Bu toplantının ne söylediği yarın çok önemli olacak. Ama sen bir yabancısın; ne yaparsan yap, herkes görecek.',
      choices: [
        { t: 'Kırmızı tuşa bas. Necdet Bey’e son soruyu sorarken kaydet: “Denetim kurulu kim?”', to: 'a3b', set: 'toplanti_kayit', adim: 'a1_toplanti.kayit', delil: 'tutanak' },
        { t: 'Elini kaldır: “Necdet Bey, faturalar şu an nerede?”', to: 'a3b', set: 'toplanti_soru' },
        { t: 'Hiçbir şey sorma. Bu senin kavgan değil. Henüz.', to: 'a3b', set: 'toplanti_sus' }] },

    a3b: { set: 'apartman', mood: 'gergin', on: ['necdet', 'remzi'], lines: [
      [N, 'Kaydı başlatıyorsun. Soruyorsun. Necdet Bey sana bakıyor, defterini açıyor, bir sayfayı gösteriyor, yüksek sesle okuyor.', 'toplanti_kayit'],
      ['necdet', 'Denetim kurulu. Altı yıldır başkanı Ferruh Bey. Üyesi ben değilim, yönetici denetçi olamaz. Diğer üye Gülseren Hanım’dı, iki yıl önce istifa etti, gözleri görmüyor diye. Faturaları tek başına Ferruh Bey imzaladı. Kayıtlara geçsin.', 'toplanti_kayit'],
      [N, 'Kaydı durduruyorsun. Kırk yedi saniye. Necdet Bey’in sesi telefonunda, net, mikrofon gibi. Ses kurgucusu olarak buna temiz kayıt dersin.', 'toplanti_kayit'],
      [N, 'Elini kaldırıyorsun. Bütün lobi sana dönüyor. Necdet Bey bir an düşünüyor. Sonra parmağıyla aşağıyı, yeri gösteriyor.', 'toplanti_soru'],
      ['necdet', 'Sığınakta. Dolapta. Kilitli. Anahtarı bende. Bir de ikinci anahtar var, ama onun kimde olduğunu... yarın söylerim. Sabah sekizde.', 'toplanti_soru'],
      [N, 'Ferruh Bey’in gittiği yöne bakıyor bunu söylerken. Merdivenin karanlığına. Kimse bir şey demiyor. Sığınak. Dolap. İkinci anahtar.', 'toplanti_soru'],
      [N, 'Bir şey sormuyorsun. Komşular dağılıyor, fısıldaşarak. Necdet Bey yeşil defterini koltuğunun altına alıyor. Yanından geçerken sana bakıyor. Bir şey söyleyecek gibi. Söylemiyor. Merdivene yürüyor.', 'toplanti_sus'],
      [N, 'Remzi Efendi çay bardaklarını topluyor. Gülseren Hanım’ın döktüğü mamaları süpürüyor. Gözlerinde bir korku var. Yirmi iki yıllık kapıcı. Aidat parasını o topluyor. Dört yüz bin lira kaybolmuşsa ilk sorulacak kişi o.'],
      ['remzi', 'Ben bir şey bilmem. Ben aidat toplarım, makbuz veririm. Necdet Bey her ay sayar. Kuruşu kuruşuna. Benim elim temizdir.'],
      [N, 'Bunu kimseye söylemiyor aslında. Kendine söylüyor. Sonra tepsiyi alıp bodrum kata, kendi dairesine iniyor. Sığınağın kapısının hemen yanındaki daireye.']],
      next: 'a3c' },

    a3c: { set: 'apartman', mood: 'gergin', on: ['ferruh'], lines: [
      [N, 'Toplantı dağılıyor. Asansör tamir edilmiş, Remzi Efendi’nin elinde bir tornavida. Binmek istiyorsun, üç kat, koliler yordu. Kapı kapanırken bir baston araya giriyor. Ferruh Bey. “Müsaade var mı?” Var.'],
      [N, 'Asansör küçük. İki kişi, bir baston. Ferruh Bey’in vişneli pipo kokusu kabini dolduruyor. Tatlı, ağır, eski. Ferruh Bey on bir numaraya basıyor. Sen yediye. Asansör kalkıyor. Sonra ikinci ile üçüncü kat arasında duruyor.'],
      [N, 'Işık titriyor. Sönmüyor. Ferruh Bey hiç kıpırdamıyor. Bastonunun ucunu kabinin zeminine vuruyor, bir kere. Pirinç uç. Kulağın bunu bir yere kaydediyor. Tınısı ince, keskin, uzun.'],
      ['ferruh', 'Telaşlanmayın. Bu asansör kırk yıldır her toplantıdan sonra durur. Yorulur. Biz de yorulduk.'],
      ['ferruh', 'Yeni komşu. Ne iş yaparsınız?'],
      [N, 'Ses kurgucusu olduğunu söylüyorsun. Reklam sesleri. Podcast. Ferruh Bey kaşlarını kaldırıyor. İlgilenmiş gibi. “Ses” diyor. “İlginç. Ben kırk yıl ses dinledim. Mahkemede. Sanıkların sesini. Yalan söyleyenin sesi bir buçuk ton yükselir. Bilir misiniz?”'],
      [N, 'Bilmiyorsun. Ferruh Bey gülümsüyor. İnce, beyaz bıyığının altından. “Siz kayıt yapıyor muydunuz toplantıda?” diyor. Sesi yumuşak. Gözleri değil.'],
      ['ferruh', 'Denetim kurulu altı yıldır benim. Necdet Bey heyecanlı adamdır. Bankacılar rakamları sever, insanları sevmez. Yarın her şey açıklığa kavuşur. Merak etmeyin.'],
      [N, 'Asansör sarsılıyor. Tekrar kalkıyor. Üçüncü katta kapı açılıyor. Ferruh Bey bastonuyla kapıyı tutuyor, sana yol veriyor. Bir centilmen. “İyi geceler” diyor. “Bu apartmanda geceler sessizdir. Kulaklarınızı dinlendirin.”'],
      [N, 'Kapı kapanıyor. Asansör yukarı çıkıyor. Sen sahanlıkta duruyorsun. Kabinde vişne kokusu kalmış, sahanlıkta da. Bir de o ses. Pirinç, mermer. Kulağın onu bir dosyaya koyuyor. Adını henüz bilmediğin bir dosyaya.']],
      next: 'a4' },

    a4: { set: 'apartman', mood: 'gece', on: ['kaya', 'gulseren', 'remzi'], lines: [
      [N, 'Toplantıdan sonra merdivende üç kişi seni bekliyor. Daha doğrusu, üçü de seni yakalamaya çalışıyor.'],
      [N, 'Kaya birinci sahanlıkta, kapısının önünde. Şarap şişesini açmış, iki kadeh tutuyor. “Yeni komşuya hoş geldin içkisi” diyor. “Bir de dedikodu. Bu apartmanın bütün sırlarını bilirim. Kapı zilimde kamera var.”'],
      [N, 'Gülseren Hanım giriş katında, kendi kapısının önünde. Elinde bir poşet, poşette kedi maması. “Bahçeye çıkacaktım” diyor. “Ama tek başıma korkuyorum artık. Bir yardım eder misin? Beş dakika. Kedileri de tanırsın.”', 'kedi_evet'],
      [N, 'Gülseren Hanım giriş katında, kendi kapısının önünde. Elinde bir poşet, kedi maması. Sana bakıyor, kararsız. Kedilere oy vermedin ama yine de soruyor: “Beş dakika yardım eder misin? Tek başıma korkuyorum artık.”', '!kedi_evet'],
      [N, 'Remzi Efendi de bodrum katın merdiveninde. Elinde bir makbuz koçanı. “Yedi numara, aidatınızı şimdi alsam? Necdet Bey yarın hesap istiyor. Bütün aidatlar elimde olsun. Lütfen.” Sesi yalvarır gibi.'],
      [N, 'Üç kapı. Bir şarap, bir mama poşeti, bir makbuz koçanı. Hangisine gidersen, bu gece onunla biraz daha fazla şey konuşacaksın.']],
      ipucu: 'Bu gece kiminle konuştuğun, yarın sabah kimin sana ilk geleceğini belirler. Herkes yarın birine ihtiyaç duyacak.',
      choices: [
        { t: 'Kaya’nın şarabına evet de.', to: 'a4b', set: 'gece_kaya', guven: { kaya: +1 } },
        { t: 'Gülseren Hanım’la bahçeye çık, kedileri besle.', to: 'a4b', set: 'gece_gulseren', guven: { gulseren: +1 } },
        { t: 'Remzi Efendi’ye aidatını nakit öde, makbuzunu al.', to: 'a4b', set: 'gece_remzi', guven: { remzi: +2 } }] },

    a4b: { set: 'apartman', mood: 'gece', on: ['kaya', 'gulseren', 'remzi'], lines: [
      [N, 'Kaya’nın dairesi. Teyzesinin eşyaları, ama her yerde Kaya izleri: kapıda anahtar kutusu, duvarda “Wi-Fi şifresi” yazan çerçeve, banyoda tek kullanımlık şampuanlar. Bir otel odası gibi.', 'gece_kaya'],
      ['kaya', 'Necdet Bey iyi adam aslında. Ama bir defteri var, her şeyi yazıyor. Benim misafirlerimin plakalarını bile. Belediyeye yazarsa teyzemin dairesi kapanır. Ben de sokakta kalırım.', 'gece_kaya'],
      ['kaya', 'Ferruh Bey’e dikkat et ama. O adam bana geçen ay merdivende “seni hapse atardım” dedi. Neden? Selam vermedim diye. Emekli hâkim ama hâlâ emekli olmamış.', 'gece_kaya'],
      [N, 'Kaya telefonunu gösteriyor. Kapı zili kamerasının uygulaması. Merdiven boşluğunu görüyor, birinci kattan ikinci kata kadar. “Bütün apartman buradan geçer” diyor. “Bir gün işine yarar.”', 'gece_kaya'],
      [N, 'Bahçe. Arka cephe, iki çam ağacı, bir çöp konteyneri, bir sürü göz. Karanlıkta parlayan, yeşil, sarı gözler. Gülseren Hanım tek tek isimlerini söylüyor: Şerbet, Kontes, Paşa Bey, Fıstık, Necdet.', 'gece_gulseren'],
      ['gulseren', 'Necdet adını ben koydum ona. En huysuzu. Bana tıslar. Ama karnı acıkınca gelir. Yönetici gibi.', 'gece_gulseren'],
      ['gulseren', 'Bu apartmanda herkesin bir sırrı var, yedi numara. Ben hepsini bilirim. Penceremden. Kim kaçta girdi, kim kaçta çıktı. Ferruh Bey gece yarısı merdivende dolaşır, uyuyamaz. Burak’la Ezgi her gece kavga eder. Kaya’nın misafirleri sabaha karşı gelir.', 'gece_gulseren'],
      [N, 'Remzi Efendi aidatını sayıyor. İki kere. Makbuz yazıyor, dolmakalemle, yavaş yavaş, harf harf. Sonra makbuzu sana uzatıyor, parayı bir zarfa koyuyor. Zarfın üstüne “Ağustos” yazıyor.', 'gece_remzi'],
      ['remzi', 'Allah razı olsun. Herkes böyle olsa. Bak, bu zarfta on bir dairenin aidatı var. Bir tek Kaya vermedi. Yarın Necdet Bey sayacak. Kuruşu kuruşuna. Benim elim temiz.', 'gece_remzi'],
      ['remzi', 'Ama bir şey söyleyeyim mi? Sığınaktan gerçekten bir uğultu geliyor. Gece. Ben kapının yanında yatıyorum, duyuyorum. Necdet Bey bana inanmadı önce. Sonra o da duydu.', 'gece_remzi'],
      [N, 'Saat on bire geliyor. Yukarı çıkıyorsun. Merdivenin ışığı her sahanlıkta söner, yanar. Beşinci katta, en üstte, bir kapının aralığından bir ışık sızıyor. Necdet Bey’in kapısı. Uyumuyor.']],
      next: 'a4c' },

    a4c: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Dairene dönüyorsun. Koliler. Annenin telefonu, görüntülü, Eskişehir’den. Annen her gece on birde arar, “yedin mi?” der. Yemedin. “Yerim” diyorsun. Annen kameradan kolilere bakıyor.'],
      [N, 'Annen kolilerden birinin üstündeki yazıyı okuyor: “MUTFAK - KIRILACAK.” “Hâlâ açmadın mı?” diyor. İki gün oldu. Annen iki saatte açardı. Kapatıyorsun, “bir toplantı vardı” diyerek. “Ne toplantısı?” “Apartman.” Annen bir şey diyecek. “Aidatını öde” diyor sadece. Kapatıyor.'],
      [N, 'Sessizlik. Ama sessizlik değil. Senin için bir apartman sessiz olmaz. Bir apartman bir orkestradır. Kulaklığını takmadan oturuyorsun yatağın kenarına. Gözlerini kapatıyorsun. Dinliyorsun. Meslek hastalığı.'],
      [N, 'Altta, dokuz numarada, bir matkap. Gece on bir. Kısa, kesik, sonra bir küfür, Burak’ın. Sonra Ezgi’nin sesi, alçak, kızgın. Matkap duruyor.'],
      [N, 'Yanda, dördüncü katta, iki kişi İngilizce gülüyor. Bir şişe açılıyor. Kaya’nın kuzenleri. Bir de Kaya’nın sesi, “guys, guys, quiet, neighbors.”'],
      [N, 'Aşağıda, giriş katında, bir kapı gıcırdıyor. Gülseren Hanım’ın kapısı. Sonra çok hafif bir ses, kauçuk bir şeyin mermere değmesi. Pıt. Pıt. Sonra miyavlamalar. Bahçe kapısı.'],
      [N, 'Yukarıda, en üst katta, iki kapı. Biri açılıyor, kapanıyor. Biri hiç açılmıyor. Asansör bir kere çalışıyor, iniyor, duruyor. Kimse binmemiş gibi. Ya da biri binmiş, inmemiş.'],
      [N, 'Ve bodrumdan, çok uzaktan, kalorifer dairesinden bir uğultu. Eski bir kazan. Ağustosta yanmaz. Ama bir şey uğulduyor. Bir fan belki. Bir motor. Bir makine.'],
      [N, 'Telefonuna not alıyorsun, alışkanlık: “23.20. 9’da matkap. 4’te parti. 2 bahçeye çıktı, kauçuk. Asansör boş. Bodrumda motor?” Not dosyasının adı: “Lale Apt. Ses Haritası.” Neden yaptığını bilmiyorsun. Yaptın.']],
      next: 'g1grup' },

    a5: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Daire. Saat on biri otuz sekiz geçiyor. Kolilerin arasında, yatağın kenarında, kulaklığın kulağında. Bir reklam kurgusunu bitirmeye çalışıyorsun. Bir deterjan reklamı. Kadın üçüncü saniyede çok derin nefes alıyor. Siliyorsun.'],
      [N, 'Telefonun titriyor. Bilinmeyen bir numara. Bir sesli mesaj. Kırk iki saniye.'],
      [N, 'Necdet Bey’in sesi. Fısıldıyor. Bir merdiven boşluğunda gibi, yankılı.'],
      [N, 'Necdet Bey diyor ki: “Yedi numara. Numaranı Remzi’den aldım, kusura bakma. Yarın sekizde lobiye erken gel. Yedi buçuk. Sana bir şey göstereceğim. Yeni gelen sensin, kimseyle bağın yok. Şahit ol. İkinci anahtarın kimde olduğunu kimse bilmiyor sanıyor. Ama ben biliyorum. Şimdi aşağı iniyorum, klasörü alacağım.”'],
      [N, 'Mesaj bitiyor. Kırk iki saniye. Necdet Bey’in sesi gidiyor ama bir ses kalıyor. Mesajın en sonunda, son iki saniyede, bir tık. Ya da iki tık. Uzaktan. Belki merdivende. Belki bir anahtar. Belki bir şey.'],
      [N, 'Kulaklık kulağında. Ses programı açık. Bu mesajı programa atıp dalga formuna bakabilirsin. Mesleğin bu. Ya da Necdet Bey’e cevap yazarsın, “Tamam, gelirim” diye. Ya da telefonu kapatırsın, yarın sabah nasıl olsa görüşeceksin.']],
      ipucu: 'Bir mesajın arkasında başka bir mesaj olabilir. Kulağın bunu duyabilir, ama dinlemeye karar vermen lazım.',
      choices: [
        { t: 'Mesajı programa at. Son iki saniyeyi büyüt, temizle, tekrar dinle.', to: 'a5b', set: 'mesaj_dinle', adim: 'a1_toplanti.mesaj', delil: 'sesli_mesaj' },
        { t: 'Cevap yaz: “Tamam Necdet Bey, yedi buçukta lobideyim.”', to: 'a5b', set: 'mesaj_cevap', guven: { nalan: +1 } },
        { t: 'Telefonu kapat. Deterjan reklamına dön. Yarın konuşursunuz.', to: 'a5b', set: 'mesaj_birak' }] },

    a5b: { sure: 10, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Mesajı ses programına atıyorsun. Dalga formu ekranda. Necdet Bey’in sesi kalın yeşil bir şerit. Sonunda iki küçük diken. Büyütüyorsun. Gürültüyü temizliyorsun. Tekrar dinliyorsun.', 'mesaj_dinle'],
      [N, 'Tık. Tık. Metalik, keskin, yankılı. Mermerin üstünde bir şey. Bir topuk değil, topuk daha boğuk olur. Bir anahtar da değil, anahtar şıngırdar. Bu tek bir noktadan çıkan, sert, ritmik bir ses. Bir bastonun ucu gibi.', 'mesaj_dinle'],
      [N, 'Sesi bir dosyaya kaydediyorsun. Adını “Necdet_2338_tik” koyuyorsun. Alışkanlık. Henüz neden kaydettiğini bilmiyorsun.', 'mesaj_dinle'],
      [N, 'Yazıyorsun: “Tamam Necdet Bey, yedi buçukta lobideyim.” Gönder. İki gri tik. Mavi olmuyor. Necdet Bey okumuyor. Aşağı iniyorum demişti. Sığınakta telefon çekmez belki.', 'mesaj_cevap'],
      [N, 'Telefonu ters çeviriyorsun. Deterjan reklamına dönüyorsun. Kadın yine nefes alıyor. Yine siliyorsun. Ama Necdet Bey’in fısıltısı kulağında kalıyor: “İkinci anahtarın kimde olduğunu kimse bilmiyor sanıyor.”', 'mesaj_birak'],
      [N, 'Saat on biri elli üç geçiyor. Kulaklığı çıkarmışsın. Daire sessiz. Üst kattaki matkap çoktan durmuş. Bir tek buzdolabının uğultusu.'],
      [N, 'Sonra merdivende bir ses. Ayak sesleri. Yavaş, ağır, yukarı doğru çıkan. Ve her adımda bir tık. Tık. Tık. Senin katının sahanlığından geçiyor. Kapının tam önünden.'],
      [N, 'Merdiven ışığı yanmıyor. Otomatik ışık. Biri düğmeye basmadan, karanlıkta çıkıyor. Karanlıkta merdiven çıkan biri. Gece yarısına yedi dakika kala.'],
      [N, 'Kapının önündesin. Elin kapı kolunda. Gözün kapının deliğinde. Ses bir kat yukarıda şimdi. Tık. Tık.']],
      ipucu: 'Gece yarısı merdivendeki biri. Ne kadar yaklaşacağın, ne göreceğini ve kimin seni göreceğini belirler.',
      choices: [
        { t: 'Kapıyı aç, ışık düğmesine bas.', to: 'a6', set: 'kapi_ac' },
        { t: 'Kapı deliğinden bak. Nefesini tut.', to: 'a6', set: 'kapi_delik' },
        { t: 'Kulaklığı geri tak. Gece yarısı merdiven kimseyi ilgilendirmez.', to: 'a6', set: 'kapi_kulaklik', varsayilan: true }] },

    a6: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kapıyı açıyorsun. Işık düğmesine basıyorsun. Merdiven aydınlanıyor, sarı, zayıf. Kimse yok. Ama yukarıdan ses geliyor. Tık. Tık. Biri bir kat yukarıda, sonra iki. Işık onu da aydınlatmış olmalı ama sen göremiyorsun, merdiven boşluğu dar.', 'kapi_ac'],
      [N, 'Merdiven korkuluğundan yukarı bakıyorsun. Bir şey görüyorsun, bir saniye: bir hırkanın ucu, koyu renk. Bir kolun altında dikdörtgen, kalın bir şey. Sonra köşeyi dönüyor, kayboluyor.', 'kapi_ac'],
      [N, 'Kapı deliğinden bakıyorsun. Karanlık. Zifiri. Bir şey geçiyor, bir gölge, karanlığın içinde daha koyu bir karanlık. Sadece bir an. Hiçbir şey seçemiyorsun. Ama sesi duyuyorsun, tam kapının önünde. Tık. Tık. Ve bir nefes. Ağır, yaşlı bir nefes.', 'kapi_delik'],
      [N, 'Kulaklığı takıyorsun. Ses kesiliyor. Deterjan reklamı. Kadının nefesi. Merdivendeki tık sesleri kulaklığın arkasında bir yerde kayboluyor. Ama bir an, kulaklığın kenarından, bir kapının kapanma sesi sızıyor. Yukarıdan.', 'kapi_kulaklik'],
      [N, 'İki kat yukarıda bir kapı kapanıyor. Yavaşça, ama kilitlenirken iki kere tıkırdıyor. En üst kat. Beşinci kat. On bir ya da on iki numara. Ferruh Bey’in kapısı mı, Necdet Bey’in kapısı mı? Karşılıklılar. Ses ikisinden de gelebilir.'],
      [N, 'Sonra sessizlik. Uzun bir sessizlik. Buzdolabının uğultusu. Uzaktan bir vapur düdüğü, Kadıköy iskelesinden. Bir kedi miyavlıyor bahçede. Necdet adlı kedi belki.'],
      [N, 'Telefonuna bakıyorsun. Necdet Bey’e attığın mesaj hâlâ iki gri tik.', 'mesaj_cevap'],
      [N, 'Yatağa uzanıyorsun. Uyuyamıyorsun. Yarın yedi buçukta lobide olacaksın. Necdet Bey sana bir şey gösterecek. Bir klasör. Bir anahtar. Bir imza.', '!mesaj_birak'],
      [N, 'Yatağa uzanıyorsun. Uyuyamıyorsun. Yarın sabah sekizde toplantının devamı var. Necdet Bey her şeyi açıklayacak. Bir klasör. Bir anahtar. Bir imza.', 'mesaj_birak'],
      [N, 'Saat üç gibi uyuyorsun. Rüyanda bir zil sesi. Ding. Ding. Ding. Biri zile basıp duruyor ve toplantı hiç kapanmıyor.']],
      next: 'a6b' },

    a6b: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Uyuyamıyorsun. Saat birdir. Tavana bakıyorsun. Necdet Bey’in sesi kafanda: “İkinci anahtarın kimde olduğunu kimse bilmiyor sanıyor.” Bir de o tık. Kulağın onu tekrar tekrar çalıyor, kendiliğinden.'],
      [N, 'Saat bir yirmi. Dördüncü katta parti bitiyor. Norveçliler merdivenden iniyor, yukarı çıkıyor, bir şey unutmuşlar. Kaya’nın fısıltısı. Bir kapı.'],
      [N, 'Saat iki. Sessizlik. Gerçek sessizlik. Moda’nın uzaktan deniz sesi. Bir vapur düdüğü, son sefer. Bir martı, uykusunda bağırıyor.'],
      [N, 'Saat üç. Bir köpek havlıyor, sokakta. Bir taksi duruyor, biri iniyor, kapı kapanıyor. Başka bir apartman. Senin değil.'],
      [N, 'Saat dört buçuk. Bir kuş. Sonra iki. Sonra bir sürü. Moda’nın kuşları sabahı İstanbul’un geri kalanından erken başlatır.'],
      [N, 'Saat beş buçuk. Aşağıdan bir süpürge. Remzi Efendi. Merdivenleri süpürüyor. Her sabah beş buçukta. Fırçanın sesi mermerde, ritmik, bir davul gibi. Kat kat çıkıyor. Senin kapının önünden geçiyor. Bir an duruyor. Sonra devam ediyor.'],
      [N, 'Saat altı. Simitçi. “Simiiit!” Sokaktan. Sesi tenor. Her sabah aynı nota. Bir reklamda kullanılabilir, düşünüyorsun. Uyumadın. Gözlerin yanıyor.'],
      [N, 'Saat altı kırk. Remzi Efendi’nin ayak sesleri yine. Bu sefer aşağı. Merdivenden, giriş katına, oradan bodruma. Sığınağa giden merdiven. Elinde bir şey tıngırdıyor, anahtarlar. Remzi Efendi her sabah kazan dairesini kontrol eder.'],
      [N, 'Saat yedi. Ayak sesleri durmuş. Bir şey olmuyor. Sonra kapı gıcırtısı, sığınağın demir kapısı. Bir sessizlik. Uzun. Beş saniye. Altı. Yedi.'],
      [N, 'Ve sonra.']],
      next: 'a7' },

    a7: { set: 'mahzen', mood: 'gergin', on: ['remzi', 'gulseren'], son: true, lines: [
      [N, 'Sabah yedi on. Bir çığlık. Erkek çığlığı. Aşağıdan, bodrumdan, merdiven boşluğundan yukarı tırmanıyor, bütün katları dolduruyor.'],
      [N, 'Yataktan fırlıyorsun. Pijamanla, terliklerinle merdivenden iniyorsun. Diğer kapılar da açılıyor. Burak eşofmanlı, Ezgi bornozlu, Kaya yarı uykulu, saçı her zamankinden dağınık.'],
      [N, 'Bodrum kat. Remzi Efendi’nin dairesinin yanında, sığınağa inen dar, beton bir merdiven. Merdivenin tepesindeki ampul sönük. Remzi Efendi merdivenin başında, elinde bir el feneri, yüzü bembeyaz. Fener aşağıyı aydınlatıyor.'],
      [N, 'Merdivenin dibinde, beton zeminde, biri yatıyor. Gri saçlar. Bir gözlük, iki metre ötede, camı kırık. Ceketinin cebinde üç kalem: mavi, kırmızı, kurşun.'],
      [N, 'Necdet Bey. Gözleri açık. Kıpırdamıyor.'],
      ['remzi', 'Necdet Bey! Necdet Bey! Çöpleri alırken gördüm... Kapı açıktı, sığınağın kapısı... Necdet Bey, kalk!'],
      [N, 'Remzi Efendi aşağı inmeye çalışıyor, ayakları titriyor. Biri onu tutuyor, Burak. “Dokunmayın” diyor Ezgi. “Hiçbir şeye dokunmayın. Polisi arayın.” Hukuk bürosunda çalışmanın verdiği refleks.'],
      [N, 'Gülseren Hanım giriş katından iniyor, bastonu sessiz, hırkası pijamasının üstünde. Merdivenin başına geliyor, aşağı bakıyor. Elini ağzına götürüyor. Kedi madalyonunu sıkıyor.'],
      ['gulseren', 'Allahım. Allahım. Düşmüş. Ampul yanmamış, düşmüş. Kaç kere söyledim o ampulü değiştirin diye.'],
      [N, 'Ampul. Merdivenin tepesinde, tavana vidalı duy. Ampul içinde, sönük. Yanmış gibi duruyor. Herkes ampule bakıyor, sonra aşağıya, sonra birbirine.'],
      [N, 'Sen ise başka bir şeye bakıyorsun. Necdet Bey’in yanında, beton zeminde, hiçbir şey yok. Yeşil defter yok. Bir klasör yok. Necdet Bey dün gece sesli mesajında “aşağı iniyorum, klasörü alacağım” demişti.', 'mesaj_dinle'],
      [N, 'Sen ise başka bir şeye bakıyorsun. Necdet Bey’in yanında, beton zeminde, hiçbir şey yok. Elleri boş. Dün gece yarısı merdivende biri tık tık yukarı çıkmıştı. Karanlıkta.', '!mesaj_dinle'],
      [N, 'Uzaktan siren sesi. Sonra bir tane daha. Moda’nın dar sokaklarında yankılanıyor.'],
      [N, 'Ferruh Bey merdivenden iniyor. Takım elbiseli. Saat yedi on beşte, takım elbiseli. Papyonu bağlı. Bastonu elinde. Tık, tık, tık. Merdivenin başında duruyor, aşağı bakıyor. Yüzünde hiçbir şey yok.'],
      ['ferruh', 'Zavallı Necdet. Bu ampulü kaç kere yazdım deftere. Kaç kere. Kazaydı. Bariz bir kaza.'],
      [N, 'Kaza. Ferruh Bey bunu herkesten önce söylüyor. Daha polis gelmeden. Daha kimse sormadan.'],
      [N, 'Ve saat yedi buçuk. Necdet Bey sana bir şey gösterecekti. Lobide. Şimdi sadece bir merdiven, bir ampul ve bir sessizlik var.']],
      gelecek: 'Komiser Nalan geliyor ve “kaza” diyor; ama sen merdivenin tepesindeki ampulü yerinden oynatınca o ampul yanıyor.' }
  }
};
