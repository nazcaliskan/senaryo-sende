import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 1: "Olağanüstü Toplantı"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: ev (7 numara, koliler), apartman (Lale Apartmanı lobisi, merdiven), mahzen (sığınağa inen merdiven).
// KARAKTERLER: remzi, hulusi, gulseren, ferruh, burak, ezgi, kaya, necdet.
// Büyük kararlar: k1_kayit_ac / k1_soru_sor / k1_sus (a3), k1_kapi_ac / k1_kapi_delik / k1_kapi_kulaklik (a5b, süreli).
// Küçük bayraklar: gelis_kurabiye / gelis_kulaklik / gelis_sessiz, kedi_evet / kedi_hayir / kedi_cekimser,
//   airbnb_savun / airbnb_necdet / airbnb_saka, gece_kaya / gece_gulseren / gece_remzi, mesaj_dinle / mesaj_cevap / mesaj_birak.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'a1_toplanti', ad: 'Yeni komşu, ilk toplantı', alt: 'İki gün önce taşındın. Bu gece on iki daire aynı lobide. Kulağını açık tut.',
      adimlar: [{ id: 'lobi', ad: 'Toplantıdan önce lobiyi kolaçan et' }, { id: 'kayit', ad: 'Necdet Bey’in sözlerini kayda al' }, { id: 'grup', ad: 'Apartman grubunda kendini tanıt' }, { id: 'mesaj', ad: 'Gece gelen sesli mesajı dikkatle dinle' }], gerek: 3,
      odul: { guven: { remzi: +1 }, not: 'Remzi Efendi sana daha çok güveniyor · sezon ipucu: bu apartmanda iki baston var, biri hiç ses etmez.' } }],
  nodes: {
    g1soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on bir elli iki. Bir kapı zili kamerasının siyah beyaz görüntüsünde karanlık bir merdiven var.'],
      [N, 'Biri yukarı çıkıyor. Yüzü görünmüyor ama koltuğunun altında kalın bir şey taşıdığı belli. Her adımında mermerden aynı ses geliyor: tık, tık.'],
      [N, 'Görüntü kararıyor, ses bir süre daha devam ediyor. Bu sesi tanıman için önce bu apartmana taşınman gerekecek.']],
      next: 'a0' },

    a0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 1 · Olağanüstü Toplantı', lines: [
      [N, 'Moda’daki Lale Apartmanı’nın yedi numarasına taşınalı iki gün oldu. Salonda on dört koli, bir yatak ve henüz kurmadığın bir mikrofon standı duruyor.'],
      [N, 'Reklam ve podcast kurgusu yapıyorsun. İşin, insanların duymadığı sesleri temizlemek: bir nefesi, bir yutkunmayı, arkadan geçen bir motosikleti.'],
      [N, 'Kapının altından bir kâğıt atılmış. Mavi tükenmez kalemle, düzgün bir el yazısıyla yazılmış: “Olağanüstü kat malikleri toplantısı. Salı, saat 21.00, lobi. Gündem ekte. Yönetici Necdet.”'],
      [N, 'Ekte beş madde var: asansör, kediler, dört numaradaki kısa süreli kiralama, elektrik faturası. Beşinci maddenin yanında yalnızca “Diğer” yazıyor.'],
      [N, 'Saat dokuza on var. Annenin Eskişehir’den yolladığı kurabiye kutusu mutfak tezgâhında bekliyor. Kulaklığın da her zamanki gibi boynunda.']],
      ipucu: 'Bir apartmana ilk kez nasıl girdiğini komşuların uzun süre hatırlar.',
      choices: [
        { t: 'Annenin kurabiyelerini bir tabağa diz, toplantıya ikram götür.', to: 'a0h', set: 'gelis_kurabiye', guven: { gulseren: +1, remzi: +1 } },
        { t: 'Kulaklığını boynunda bırak, telefonu kayda hazır tut.', to: 'a0h', set: 'gelis_kulaklik', guven: { nalan: +1 } },
        { t: 'Elini kolunu sallayarak in, arka sıraya otur.', to: 'a0h', set: 'gelis_sessiz' }] },

    a0h: { set: 'ev', mood: 'gece', on: ['hulusi'], lines: [
      [N, 'Kapıdan çıkarken telefonun çalıyor. Daireyi sana kiralayan emlakçı Hulusi arıyor; arkadan bir televizyon ve bir çay kaşığı sesi geliyor.'],
      ['hulusi', 'Komşu, kusura bakma bu saatte. Toplantıya iniyorsun değil mi? Necdet Bey’i kızdırma, adam aidatı kuruşu kuruşuna sayar.'],
      ['hulusi', 'Bir de şu anahtar meselesi. Sana iki anahtar verdim, değil mi? Teslim tutanağına öyle yazdım. Sonra biri “üç tane vardı” derse başım ağrır.'],
      [N, '“İki tane” diyorsun. Avucunda iki anahtar var; biri dairenin, biri apartman kapısının.'],
      ['hulusi', 'Tamam, iki. Bu binada anahtar hep dert olur. Sığınağın bile iki anahtarı var, biri yöneticide, biri kimde bilen yok. Neyse, hayırlı toplantılar.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kızdırmam, merak etme.', y: 1, cevap: 'Aferin. Ben de komisyonumu rahat yerim.' }, { t: '(iç çek)', y: 0 }, { t: 'Neden kızdırayım ki?', y: -1, cevap: 'Kızdırırsın. Herkes bir kere kızdırır.' }] }],
      next: 'a0b' },

    a0b: { set: 'apartman', mood: 'gece', on: ['remzi'], lines: [
      [N, 'Mermer merdivenlerin ortası elli yılda çukurlaşmış. İkinci katın sahanlığında kapıcı Remzi Efendi seni durduruyor; elindeki tepside on dört çay bardağı var.'],
      ['remzi', 'Hoş geldin yedi numara. Toplantıya girmeden bir iki şey bil, sonra yanlış yere oturma.'],
      [N, '“Yanlış yer mi var?” diye soruyorsun.'],
      ['remzi', 'Olmaz mı? Ferruh Bey’in sandalyesine kimse oturmaz. Emekli hâkimdir, denetim kurulu başkanıdır. Her sabah beşte bastonuyla iner, ekmeğini alır. Ben onun sesiyle uyanırım.'],
      ['remzi', 'Gülseren Hanım’ın da bastonu var ama ucu lastik, ses etmez. Kediler ürkmesin diye taktırdı. O gelir, duymazsın. Ferruh Bey gelir, bütün bina duyar.'],
      [N, 'Remzi Efendi tepsiyi bir elinden ötekine alıyor ve gözü bir an en üst kata kayıyor.'],
      ['remzi', 'Bu gece toplantı uzun sürer. Necdet Bey bir şey anlatacak, iki gündür hesap kitap yapıyor. Sen bir şey duyarsan duymamış gibi yap. Bu apartmanda öyle yaşanır.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Saat gibi adam.', y: 1, cevap: 'Saat de onu örnek alır.' }, { t: '(başını salla)', y: 0 }, { t: 'Beşte mi? Yazık sana.', y: -1, cevap: 'Alıştım. Kırk yıl oldu.' }] }],
      next: 'g1ara' },

    g1ara: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Lobide henüz kimse yok. Sandalyeler iki sıra dizilmiş, masanın üstünde pirinç bir zil duruyor. Toplantıya on dakika var; boş bir odayı dinlemek senin için alışkanlık.']],
      ipucu: 'Bir apartmanın hikâyesi aidat çizelgesinde, kapıcının telefonunda ve yanan ampullerde yazılıdır.',
      oyun: { tur: 'ara', soru: 'Toplantıdan önce lobiyi kolaçan et.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'kalorifer', ad: 'Aidat çizelgesi', t: 'Şöminenin yanında aidat çizelgesi asılı. On bir numaranın karşısına her ay aynı not düşülmüş: “Denetlendi. F.”' },
          { yer: 'telefon', ad: 'Raftaki telefon', t: 'Remzi Efendi’nin eski telefonu şömine rafında şarjda. Ekranda yarım kalmış bir not var: “İkinci anahtar kimde, Necdet Bey’e sor.”' },
          { yer: 'isik', ad: 'Ampul kutuları', t: 'Duvardaki alçı süslemenin dibinde boş ampul kutuları yığılı. Merdivenin bütün ampulleri yeni değişmiş; sığınağa inen merdiveninki de.' },
          { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Alçı pervazın tozunda pati izleri var. Kediler de toplantıya katılmak istiyor belli ki.' },
          { yer: 'lambader', ad: 'Gümüş şamdan', bos: true, t: 'Şamdanın dibinde küçük bir etiket var: “Yönetim malıdır. Taşımayınız. N.”' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halıda bir çay lekesi var. Birisi üstüne özenle bir sandalye çekmiş.' }] },
      choices: [
        { t: 'Lobiyi kolaçan ettin.', to: 'a1', sonuc: 'tamam', adim: 'a1_toplanti.lobi', guven: { remzi: +1 } },
        { t: 'Lobide oyalandın.', to: 'a1', set: 'g1_lobi_yarim' }] },

    a1: { set: 'apartman', mood: 'gece', on: ['gulseren', 'ferruh', 'kaya'], lines: [
      [N, 'İlk gelen iki numaradan Gülseren Hanım oluyor. Yetmiş bir yaşında, lacivert hırkalı, boynunda kedi resimli bir madalyon taşıyan ufak tefek bir kadın.'],
      ['gulseren', 'Yeni kiracı sen misin? Kedilere karşı mısın? Karşıysan şimdiden söyle evladım, bir daha selam vermem.'],
      [N, 'Ardından merdivenden tık tık sesleri geliyor. Ferruh Bey takım elbisesiyle iniyor, pirinç uçlu bastonu her basamakta mermere vuruyor. Ağzındaki piponun vişne kokusu ondan önce lobiye giriyor.'],
      ['ferruh', 'İyi akşamlar. Yedi numara siz misiniz? Hoş geldiniz. Toplantılarımız biraz uzun sürer, kusura bakmayın.'],
      [N, 'Kapıdan dört numaranın kiracısı Kaya giriyor. Yirmilerinin sonunda, gülümsemesi hazır, elinde iki Norveçlinin bavul fişleri. Seni görünce göz kırpıyor.'],
      ['kaya', 'Yeni komşu! Sonunda bu binada yaşı altmışın altında biri daha var.'],
      [N, 'Kurabiye tabağını uzatıyorsun. Gülseren Hanım iki tane alıp birini cebine koyuyor, “kediler için” diyor.', 'gelis_kurabiye']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kedileri severim.', y: 1, cevap: 'Aferin. Kaçını tanırsın göreceğiz.' }, { t: '(gülümse)', y: 0 }, { t: 'Alerjim var aslında.', y: -1, cevap: 'Alerji geçer. Kedi kalır.' }] },
        { satir: 5, secenekler: [{ t: 'Hoş bulduk.', y: 1, cevap: 'Toplantıdan sonra bende bir içki var.' }, { t: '(göz devir)', y: 0 }, { t: 'Sen de mi buradasın?', y: -1, cevap: 'Maalesef. Teyzemin evi.' }] }],
      next: 'a1e' },

    a1e: { set: 'apartman', mood: 'gece', on: ['burak', 'ezgi'], lines: [
      [N, 'Dokuz numaradan Burak’la Ezgi geliyor. Burak’ın saçında tadilattan kalma alçı tozu var; Ezgi elindeki dizüstünü kapatmadan yanına oturuyor.'],
      ['burak', 'Elektrik faturası konusu açılınca bize bakacaklar, biliyorum. Tadilat yapıyoruz diye her şey bizden.'],
      ['ezgi', 'Kimse sana bakmıyor Burak. Sen bakılmasını istiyormuş gibi davranıyorsun.'],
      [N, 'Burak sesini alçaltıp sana dönüyor. Bir şey soracak gibi oluyor ama Ezgi’nin bakışını görünce vazgeçiyor.'],
      ['burak', 'Sen üçüncü kattasın, değil mi? Gece bir uğultu duyuyor musun? Duymuyorsun. Tamam, iyi.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Duyuyorum aslında.', y: 0, cevap: 'Kazandır o. Kazan.' }, { t: '(omuz silk)', y: 0 }, { t: 'Ne uğultusu?', y: 1, cevap: 'Hiç. Boş ver. Hiç.' }] }],
      next: 'a1b' },

    a1b: { set: 'apartman', mood: 'gece', on: ['necdet', 'gulseren', 'ferruh'], lines: [
      [N, 'Son olarak Necdet Bey iniyor. Altmış sekiz yaşında, uzun boylu, gri yelekli bir adam. Elinde yeşil kaplı bir defter ve üç kalem var: mavi, kırmızı, kurşun.'],
      [N, 'Masaya oturup zile bir kez basıyor. Lobi hemen susuyor; yirmi iki yıldır bu zile alışmışlar.'],
      ['necdet', 'Hoş geldiniz arkadaşlar. Birinci madde asansör, yüz seksen bin lira. Teklif dosyası masada, okuyan çıkmaz, biliyorum. Ertelendi.'],
      ['necdet', 'İkinci madde kediler. Bahçede on dört kedi besleniyor ve belediyeye şikâyet gitmiş. Kediler bahçede beslenmeye devam etsin diyenler el kaldırsın.'],
      [N, 'Gülseren Hanım sana dönüp bakıyor. Bütün eller havada sayılırken onun bakışı yalnızca seninkinin üstünde.']],
      ipucu: 'Gülseren Hanım iki numarada oturur ve pencereden her şeyi görür. Kimin elini kaldırdığını da.',
      choices: [
        { t: 'Elini kaldır. Kediler kalsın.', to: 'a2', set: 'kedi_evet', guven: { gulseren: +2 } },
        { t: 'Elini indirme bile. Kural kuraldır.', to: 'a2', set: 'kedi_hayir', guven: { gulseren: -1, nalan: +1 } },
        { t: '“Çekimserim. Yeni geldim, kedileri tanımıyorum.”', to: 'a2', set: 'kedi_cekimser' }] },

    a2: { set: 'apartman', mood: 'gece', on: ['necdet', 'kaya', 'gulseren'], lines: [
      [N, 'Elini kaldırıyorsun. Oylama senin elinle yediye altı bitiyor; kediler kazanıyor. Gülseren Hanım madalyonunu öpüyor.', 'kedi_evet'],
      [N, 'Elin dizinde kalıyor. Kediler bir oyla kaybediyor. Gülseren Hanım sana bir şey demiyor ama kucağındaki mama paketini sıkıyor.', 'kedi_hayir'],
      [N, '“Çekimser” diyorsun. Gülseren Hanım “Kediler de seni tanımıyor zaten” diye mırıldanıyor. Oylama berabere kalıyor, Necdet Bey kurşun kalemle bir soru işareti koyuyor.', 'kedi_cekimser'],
      ['necdet', 'Üçüncü madde dört numara. Kaya Bey, teyzenizin dairesini gecelik kiraya veriyorsunuz. Yönetim planımız buna izin vermiyor. Bavul sesinden uyuyamayan komşularımız var.'],
      [N, 'Kaya gülümsemesini bozmadan sandalyesinde dikleşiyor. “Necdet Bey, misafirlerim çok sessiz” diyor. Arkadan Gülseren Hanım “Norveççe sessizler” diye ekliyor.'],
      ['necdet', 'Yeni komşumuz da üçüncü katta, tam dört numaranın üstünde oturuyor. Sizce ne yapalım?'],
      [N, 'Bütün başlar sana dönüyor. Kaya’nın gülümsemesi bir an duruyor.']],
      ipucu: 'Kaya bu apartmanda kimseye borçlu kalmaz. İyiliğe de kötülüğe de.',
      choices: [
        { t: '“Önce bir konuşalım. Belediyeye gitmeden bir yolu vardır.”', to: 'a2b', set: 'airbnb_savun', guven: { kaya: +1 } },
        { t: '“Haklısınız. İki gecedir merdivende bavul tekerleği dinliyorum.”', to: 'a2b', set: 'airbnb_necdet', guven: { kaya: -1, nalan: +1 } },
        { t: '“Kaya, bana da bir gece indirim yapar mısın? Taşınma beni bitirdi.”', to: 'a2b', set: 'airbnb_saka', guven: { kaya: +1, gulseren: +1 } }] },

    a2b: { set: 'apartman', mood: 'gergin', on: ['necdet', 'ferruh'], lines: [
      [N, 'Necdet Bey gözlüğünün üstünden sana bakıp “Konuşalım o zaman” diyor ve deftere bir not düşüyor. Kaya sandalyesinin altından sana başparmağını kaldırıyor.', 'airbnb_savun'],
      [N, 'Kaya sana dönüp alçak sesle “Bavul tekerleği, öyle mi?” diyor. Gülmüyor. Necdet Bey kırmızı kalemle bir satırı çiziyor.', 'airbnb_necdet'],
      [N, 'Lobi gülüyor; Necdet Bey bile dudağının kenarıyla gülümsüyor. Kaya “Sana komşu indirimi” diyor. Konu kapanmıyor ama sertliği gidiyor.', 'airbnb_saka'],
      [N, 'Dördüncü madde elektrik faturası; ortak alanın faturası geçen yılın üç katı gelmiş. Burak hemen “uğultu bizden değil” diyor, kimse ona sormamıştı. Ezgi masanın altından ayağına basıyor.'],
      ['necdet', 'Beşinci madde. Diğer. Yedek akçe hesabımızda dört yüz bin lira eksik var.'],
      [N, 'Lobide çay kaşıkları bile susuyor. Ferruh Bey bastonunu iki dizinin arasına alıyor.'],
      ['necdet', 'Yarın sabah bu eksiğin nereden çıktığını açıklayacağım. Kimin imzası varsa, denetim kurulu da dahil, herkes hesap verecek.'],
      [N, 'Ferruh Bey ayağa kalkıp “Usule aykırı” demeye hazırlanırken Necdet Bey elini kaldırıyor ve soru sormak isteyen var mı diye lobiye bakıyor. Gözü bir an sende duruyor.']],
      ipucu: 'Necdet Bey bu cümleyi bir kere söyleyecek. Onu kaydeden, sonra unutmaz.',
      choices: [
        { t: 'Telefonun kayıt tuşuna bas: “Necdet Bey, denetim kurulunda kimler var?”', to: 'a3b', set: 'k1_kayit_ac', delil: 'tutanak', adim: 'a1_toplanti.kayit', guven: { nalan: +1 },
          buyuk: 'Necdet Bey’in sözlerini kayda aldın.' },
        { t: 'Elini kaldır: “Faturalar şu an nerede duruyor?”', to: 'a3b', set: 'k1_soru_sor', guven: { remzi: +1 },
          buyuk: 'Toplantıda faturaların yerini sordun. Herkes duydu.' },
        { t: 'Bir şey sorma. Daha iki günlük kiracısın.', to: 'a3b', set: 'k1_sus',
          buyuk: 'O gece lobide sustun.' }] },

    a3b: { set: 'apartman', mood: 'gergin', on: ['necdet', 'ferruh'], lines: [
      [N, 'Kayıt başlıyor. Necdet Bey defterini açıp okur gibi cevap veriyor.', 'k1_kayit_ac'],
      ['necdet', 'Denetim kurulu başkanı altı yıldır Ferruh Bey. Bakım faturalarını o onaylar, ben öderim. Kurul toplanmadı, imzaları tek başına attı. Yarın hepsini göstereceğim.', 'k1_kayit_ac'],
      [N, 'Necdet Bey kalemiyle tavanı, sonra yeri gösteriyor. “Aşağıda” diyor. “Sığınaktaki dolapta, kilit altında.” Ferruh Bey başını çevirip sana bakıyor.', 'k1_soru_sor'],
      [N, 'Kimse bir şey sormuyor. Necdet Bey bir an bekliyor, sonra defterini kapatıyor; birinin ayağa kalkmasını ummuş gibi.', 'k1_sus'],
      ['ferruh', 'Necdet, bunu yarına bırakalım. Yeni komşumuzu ilk gecesinde korkutmayalım. Toplantıyı kapatıyorum, usulen.'],
      [N, 'Zile Necdet Bey değil Ferruh Bey basıyor. İnsanlar sandalyelerini toplarken Necdet Bey yeşil defteri koltuğunun altına sıkıştırıp merdivene yöneliyor.'],
      [N, 'Kapıda durup Remzi Efendi’ye bir şey söylüyor. Kulağın yalnızca son kelimeyi yakalıyor: “anahtar.” Remzi Efendi başını sallıyor, tepsiyi bırakmadan.']],
      next: 'a3c' },

    a3c: { set: 'apartman', mood: 'gergin', on: ['ferruh'], lines: [
      [N, 'Asansör o gece nasılsa çalışıyor; Remzi Efendi akşamüstü elinde bir tornavidayla kabinin içindeydi. Üç kat merdivene üşenip biniyorsun, son anda Ferruh Bey de giriyor. Kabin vişneli tütün kokuyor.'],
      ['ferruh', 'Bir şey söyleyeyim mi? Otuz bir yıl kürsüde oturdum. Yalan söyleyen insanın sesi bir buçuk ton yükselir. Siz ses işi yapıyormuşsunuz, bilirsiniz.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bilirim, evet.', y: 1, cevap: 'O hâlde iyi anlaşırız.' }, { t: '(sus)', y: 0 }, { t: 'Bunu neden bana dediniz?', y: -1, cevap: 'Sohbet ediyoruz, yedi numara.' }] }],
      next: 'a4' },

    a4: { set: 'apartman', mood: 'gece', on: ['kaya', 'gulseren', 'remzi'], lines: [
      [N, 'Asansör üçüncü katta duruyor. Ferruh Bey iyi geceler dileyip kapıyı tutuyor; sen inerken bastonu kabinin zeminine bir kez vuruyor.'],
      [N, 'Sahanlıkta seni üç ayrı davet bekliyor. Kaya bir kat aşağıdan elindeki şarap şişesini sallıyor.'],
      ['kaya', 'Gel bir kadeh iç. Bu binada ilk gece tek başına uyunmaz, ben denedim.'],
      [N, 'Merdivenin dibinden Gülseren Hanım sesleniyor; elinde bir poşet mama var, bahçeye çıkacak.'],
      ['gulseren', 'Bahçeye iniyorum evladım. Kedilerle tanışmak isteyen gelsin. Gece beslerim, belediye uyurken.'],
      [N, 'Remzi Efendi de boş tepsiyle merdivenden çıkıyor. Cebinde aidat makbuz koçanı var; bu ayın parasını hâlâ ödemediğini hatırlıyorsun.']],
      ipucu: 'Bu gece kimin yanında olduğun, yarın kimin sana kapısını açacağını belirler.',
      choices: [
        { t: 'Kaya’nın şarabına evet de.', to: 'a4b', set: 'gece_kaya', guven: { kaya: +1 } },
        { t: 'Gülseren Hanım’la bahçeye çık, kedileri besle.', to: 'a4b', set: 'gece_gulseren', guven: { gulseren: +1 } },
        { t: 'Remzi Efendi’ye aidatını nakit öde, makbuzunu al.', to: 'a4b', set: 'gece_remzi', guven: { remzi: +2 } }] },

    a4b: { set: 'apartman', mood: 'gece', on: ['kaya', 'gulseren', 'remzi'], lines: [
      [N, 'Kaya’nın dairesi teyzesinin eşyalarıyla dolu ama kapının arkasında bir anahtar kutusu, duvarda Wi-Fi şifresi asılı. Balkonda iki kadeh içiyorsunuz.', 'gece_kaya'],
      ['kaya', 'Necdet Bey iyi adam aslında, ama her şeyi deftere yazıyor. Misafirlerimin plakalarını bile. Bu gece dört yüz bin dedi ya, kimse uyumaz.', 'gece_kaya'],
      [N, 'Bahçede on dört kedi Gülseren Hanım’ın etrafında halka oluyor. Her birinin bir adı var; en huysuzunun adı Necdet.', 'gece_gulseren'],
      ['gulseren', 'Necdet Bey’e benzediği için. Kurallı, cimri, iyi kalpli. Sakın kendisine söyleme.', 'gece_gulseren'],
      [N, 'Remzi Efendi parayı iki kez sayıp makbuzu kesiyor, imzasını özenle atıyor. Para cebine değil, ceketinin iç cebindeki zarfa giriyor.', 'gece_remzi'],
      ['remzi', 'Necdet Bey bugün bana “Remzi, bu hesabı ben kapatmazsam kimse kapatmaz” dedi. Hiç böyle konuşmazdı.', 'gece_remzi'],
      [N, 'Dairene döndüğünde saat on biri geçiyor ve telefonun çalıyor. Annen Eskişehir’den, her gece olduğu gibi görüntülü arıyor.']],
      next: 'a4c' },

    a4c: { set: 'ev', mood: 'gece', lines: [
      [N, 'Annen ekranın yarısında kolileri görüyor. “Hâlâ açmadın mı?” diyor. “Kurabiyeleri komşulara verdin mi bari?”'],
      [N, 'Ona toplantıyı anlatıyorsun: kediler, bavullar, bir de yöneticinin dört yüz bin lira eksik dediği an. Annen bir süre susuyor.'],
      [N, '“Para olan yerde kavga olur” diyor. “Sen yeni geldin, karışma. Aidatını öde, selamını ver, kapını kilitle.”'],
      [N, 'Kapıya bakıyorsun. Kilidi iki kere çevirmişsin, farkında bile değilsin.']],
      ipucu: 'Annene ne kadar anlattığın, bir gün onun buraya gelip gelmeyeceğini belirler.',
      choices: [
        { t: '“Merak etme anne, karışmam.”', to: 'a4d', set: 'anne_gecistir' },
        { t: '“Anne, yönetici yarın bana bir şey gösterecekmiş galiba.”', to: 'a4d', set: 'anne_anlat', guven: { gulseren: +1 } }] },

    a4d: { set: 'ev', mood: 'gece', lines: [
      [N, 'Annen “Aferin” diyor ve kapatmadan önce yemek yiyip yemediğini üç kez soruyor.', 'anne_gecistir'],
      [N, 'Annen kaşlarını çatıyor. “Ne gösterecekmiş? Sen kimsenin işine şahit olma” diyor, sonra yine de “ama bir şey olursa ara” diye ekliyor.', 'anne_anlat'],
      [N, 'Telefonu kapattığın anda ekranda bir bildirim beliriyor; biri seni apartman grubuna eklemiş.']],
      next: 'g1grup' },

    g1grup: { set: 'ev', mood: 'gece', lines: [
      [N, 'Grubun adı “Lale Apt. Sakinleri.” On iki daire, on dokuz kişi ve profil fotoğrafı bir kedi olan bir hesap.']],
      ipucu: 'Bir apartman grubunda en çok yazana değil, en kısa yazana bak. İmzasına da.',
      oyun: { tur: 'sohbet', kim: 'necdet', grup: true, baslik: 'Lale Apt. Sakinleri', soru: 'Apartman grubuna eklendin. Kendini tanıt.', akis: [
        ['gulseren', 'Kedilerim adına teşekkür ederim komşular. Yeni komşumuza da hoş geldin.'],
        ['kaya', 'Misafirlerim yarın sabah gidiyor. Sessizce. Söz.'],
        ['burak', 'Faturadaki uğultu bizden değil arkadaşlar, tekrar söylüyorum'],
        { secenek: [
          { t: 'Merhaba, yedi numara. Ses kurgucusuyum, gürültü olursa ben duyarım.', y: 1, cevap: [['necdet', 'Hoş geldiniz. Yarın sekizde lobide olursanız sevinirim.']] },
          { t: 'Burak, uğultu bodrumdan geliyor ama.', y: 0, sonuc: 'ugultu', cevap: [['burak', 'Bodrumda bir şey yok ya. Kazan o.']] },
          { t: 'Selam.', y: -1, cevap: [['gulseren', 'Selam kısa olmuş evladım.']] }] },
        ['ferruh', 'Toplantı tutanağını yarın ben yazarım. Kimse yorulmasın. F.'],
        ['necdet', 'Tutanağı ben yazacağım Ferruh Bey. Yirmi iki yıldır olduğu gibi.'],
        { secenek: [
          { t: 'Kalp at.', y: 1, cevap: [['remzi', '👍']] },
          { t: 'Bir şey yazma.', y: 0 },
          { t: '“Kavga etmeyin ya.”', y: -1, cevap: [['ferruh', 'Kavga etmiyoruz efendim. Usul tartışıyoruz. F.']] }] }],
        sonucMetni: { iyi: 'Necdet Bey mesajını kalp ile işaretliyor. Grupta ilk kez biri sana “siz” diye yazdı.', orta: 'Grup bir süre sessiz kalıyor, sonra Gülseren Hanım bir kedi fotoğrafı atıyor.', kotu: 'Kimse cevap vermiyor. Ekranın kararıyor.' } },
      choices: [
        { t: 'Apartman grubunda kendini tanıttın.', to: 'a4e', sonuc: 'iyi', adim: 'a1_toplanti.grup', guven: { remzi: +1 } },
        { t: 'Burak’a uğultuyu sordun.', to: 'a4e', sonuc: 'ugultu', set: 'g1_ugultu', adim: 'a1_toplanti.grup' },
        { t: 'Grubu okudun.', to: 'a4e', set: 'g1_grup_oku' }] },

    a4e: { set: 'ev', mood: 'gece', on: ['gulseren'], lines: [
      [N, 'Sigara içmediğin hâlde balkona çıkıyorsun; yeni bir evde insan balkonsuz uyuyamıyor. Aşağıda bahçe karanlık, yalnızca bodrumun dar penceresinden sarı bir ışık sızıyor.'],
      [N, 'Çamların altında bir gölge kıpırdıyor. Gülseren Hanım, elinde mama kabıyla kedilerin arasında. Seni görünce başını kaldırıyor.'],
      ['gulseren', 'Uyumadın mı evladım? Ben bu saatte hiç uyumam. On dört ağzı doyurmak kolay mı?'],
      ['gulseren', 'Bak, sığınakta ışık yanıyor. Necdet Bey yine hesap kitap yapıyor herhalde. O adam gece yarısı bile kuruş sayar.'],
      [N, 'Işık bir an titriyor, sonra sabit kalıyor. İçeri girip kapıyı kapatıyorsun.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kolay gelsin.', y: 1, cevap: 'Sağ ol. Sen de üşüme.' }, { t: '(el salla)', y: 0 }, { t: 'Bu saatte bahçede mi?', y: -1, cevap: 'Senin balkonda ne işin var?' }] }],
      next: 'a5' },

    a5: { set: 'ev', mood: 'gece', delil: 'sesli_mesaj', lines: [
      [N, 'Saat on biri otuz sekiz geçiyor. Kolilerin arasında, kulaklığın kulağında bir deterjan reklamını temizliyorsun; reklamdaki kadın her cümleden önce nefes alıyor.'],
      [N, 'Telefona bilinmeyen bir numaradan kırk iki saniyelik bir sesli mesaj düşüyor. Açınca Necdet Bey’in sesi geliyor; alçak, sanki birini uyandırmaktan korkuyor.'],
      ['necdet', 'Komşu, ben Necdet. Yarın sabah sekizde lobiye gel. Yeni gelen sensin, kimseyle bağın yok. Şahit ol.'],
      ['necdet', 'İkinci anahtarın kimde olduğunu kimse bilmiyor sanıyor. Şimdi aşağı iniyorum, klasörü alacağım.'],
      [N, 'Mesajın son iki saniyesinde arkadan bir ses geliyor. Çok kısa, neredeyse hiç.']],
      ipucu: 'Son iki saniyede bir ses var. Onu kimse duymamış olabilir, ama sen duyabilirsin.',
      choices: [
        { t: 'Mesajı kurgu programına at, son iki saniyeyi büyüt.', to: 'a5b', set: 'mesaj_dinle', adim: 'a1_toplanti.mesaj', guven: { nalan: +1 } },
        { t: 'Cevap yaz: “Tamam Necdet Bey, sekizde lobideyim.”', to: 'a5b', set: 'mesaj_cevap', guven: { remzi: +1 } },
        { t: 'Telefonu ters çevir. Sabah konuşursunuz.', to: 'a5b', set: 'mesaj_birak' }] },

    a5b: { set: 'ev', mood: 'gece', sure: 10, lines: [
      [N, 'Dalga formunda iki küçük diken beliriyor. Yavaşlatınca metalik, keskin bir tıkırtı duyuyorsun; mermere vuran bir şeyin sesi, topuk değil.', 'mesaj_dinle'],
      [N, 'Mesajın altında iki gri tik var. Cevap gelmiyor. Saat geç, Necdet Bey yatmıştır diye düşünüyorsun.', 'mesaj_cevap'],
      [N, 'Telefonu ters çevirip reklama dönüyorsun. Kadın yine nefes alıyor, sen yine siliyorsun.', 'mesaj_birak'],
      [N, 'Saat on bir elli iki. Merdiven boşluğundan bir ses geliyor: tık, tık. Biri aşağıdan yukarı, acele etmeden çıkıyor.'],
      [N, 'Ses senin katına yaklaşıyor. Otomatik ışık yanmıyor; yürüyen her kimse karanlıkta yürüyor.']],
      ipucu: 'Bu sesin sahibi bir gün sana o gece ne gördüğünü soracak. Ne kadar gördüğün de önemli olacak.',
      choices: [
        { t: 'Kapıyı aç, ışık düğmesine bas.', to: 'a6', set: 'k1_kapi_ac', guven: { nalan: +1 },
          buyuk: 'O gece kapını açtın. Merdivendeki biri seni gördü.' },
        { t: 'Kapı deliğinden bak, nefesini tut.', to: 'a6', set: 'k1_kapi_delik',
          buyuk: 'O gece kapı deliğinden baktın.' },
        { t: 'Kulaklığı geri tak. Gece yarısı merdiveni seni ilgilendirmez.', to: 'a6', set: 'k1_kapi_kulaklik', varsayilan: true,
          buyuk: 'O gece kulaklığını taktın ve hiçbir şey duymadın.' }] },

    a6: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Kapıyı açıp düğmeye basıyorsun. Sarı ışık yanınca yukarıdan, bir kat üstten, bastonun hızlandığını duyuyorsun.', 'k1_kapi_ac'],
      [N, 'Korkuluktan yukarı baktığında bir saniyeliğine koyu renk bir hırkanın ucunu ve bir kolun altında sıkıştırılmış kalın bir şeyi görüyorsun. Sonra bir kapı kapanıyor.', 'k1_kapi_ac'],
      [N, 'Kapı deliğinin bombeli camında karanlıktan başka bir şey yok. Ses kapının önünden geçiyor, bir an duruyor, sonra yukarı devam ediyor.', 'k1_kapi_delik'],
      [N, 'Geçerken durduğunu fark ediyorsun. Biri senin kapının önünde bir saniye dinlemiş.', 'k1_kapi_delik'],
      [N, 'Kulaklıktaki reklam sesi merdiveni tamamen bastırıyor. Kadın nefes alıyor, sen siliyorsun. Saat yarımı geçiyor.', 'k1_kapi_kulaklik'],
      [N, 'Saat bire doğru dört numaradaki Norveçliler bavullarını toplamaya başlıyor. Tekerlek sesleri, bir kahkaha, bir kapı. Sonra bina susuyor.'],
      [N, 'Necdet Bey’in sesi kafanda dönüp duruyor: “Şahit ol.” Mesajı bir kez daha açıyorsun, sonra telefonu yastığın altına koyuyorsun.'],
      [N, 'Neye şahit olacağını bilmeden, kolilerin arasında, ışığı açık bırakarak uyuyakalıyorsun.']],
      next: 'a7' },

    a7: { set: 'mahzen', mood: 'gergin', son: true, on: ['remzi', 'gulseren'], lines: [
      [N, 'Sabah yedi on. Bodrumdan bir erkek çığlığı yükseliyor ve bütün katları dolduruyor. Pijamanla, terliklerinle merdivenden iniyorsun.'],
      [N, 'Sığınağa inen dar merdivenin dibinde Remzi Efendi diz çökmüş. Önünde Necdet Bey yüzüstü yatıyor; gözlüğü iki basamak yukarıda, yeşil defteri yok.'],
      ['remzi', 'Necdet Bey! Necdet Bey, kalk! Işık yanmıyordu, ben dedim bu ampul yanmış...'],
      [N, 'Gülseren Hanım merdivenin başında elini ağzına kapatmış duruyor. Arkasında kapılar birer birer açılıyor.'],
      ['gulseren', 'Ben dün akşam söyledim, bu merdiven bir gün birini öldürecek. Söyledim ben.'],
      [N, 'Ezgi telefonda ambulansa adres veriyor, Burak eşofmanıyla duvara yaslanmış. Kaya en arkada, saçları dağınık, yüzü bembeyaz.'],
      [N, 'En son Ferruh Bey iniyor. Saat yediyi on geçiyor ama o takım elbiseli, kravatlı ve tıraşlı. Bastonu basamağa vurmadan, yavaşça yaklaşıyor.'],
      [N, 'Başını kaldırıp yanmayan ampule bakıyorsun. Necdet Bey sekizde lobide olmanı istemişti. Saat sekize elli dakika var.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Dokunma Remzi Efendi.', y: 1, cevap: 'Dokunmuyorum. Dokunmuyorum.' }, { t: '(yanına diz çök)', y: 0 }, { t: 'Ambulans çağırın!', y: 0, cevap: 'Aradım. Aradım ya.' }] }],
      gelecek: 'Herkes kaza diyecek. Ama telefonundaki kırk iki saniye başka bir şey söylüyor.' }
  }
};
