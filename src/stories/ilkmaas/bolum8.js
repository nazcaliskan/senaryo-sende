import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 8: "Kanarya Susunca"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k8_tuzak_kur / k8_tuzak_yok / k8_gercek_ver (if k7_tolga_kabul)   Kanarya tuzağı
//   k8_gece_kaan / k8_gece_arda / k8_gece_ekip                         Yirmi beşinci yıl gecesinde kiminle
// Önceki bölümlerden okunanlar: k7_tolga_*, k7_mektup_*, k6_defne_kefil / k6_defne_sus, k5_nurten_*.
// Delil: kanarya (k8, yalnızca tuzak kurulduysa).
// Mini oyunlar: g8ara gazinoda Brif'i bul (ara) · k7 süreli karar.
// Genişletme (2026-12, yalnızca bayrak, güven değişmez): k0s Selma'nın gözlüğü (g8_gozluk_* -> k5) · k1u USB kayboluyor
//   (g8_usb_defne / _sessiz -> k4) · k1k Kaan'ın annesi arıyor (g8_kaananne_* -> k2b) · k3n Nurten Abla'nın e-Devlet şifresi (g8_nurten_edevlet / _defne -> k6) · k5s annenin şalına çay dökülüyor (g8_sal_yika / _birak -> k6).

export const cast = {};

const k8Satir = [
      [N, 'Tolga dönüyor, seni görünce irkiliyor. Sonra gülüyor. “Kızım aradı” diyor. “Milano’dan.” Kızım dedi. Yeğenim değil.', 'teras_ac'],
      [N, 'Geri çekiliyorsun. Salona döndüğünde Selma Hanım sana bakıyor; terasın kapısına bakıyor; bir şey demiyor.', 'teras_cekil'],
      [N, 'Defne pistin öbür ucundan telefonuna bakıp başını kaldırıyor. Kaşlarını bir kez kaldırıyor. Anladı.', 'teras_defne'],
      [N, 'Pazartesi sabahı Defne’nin telefonuna Ozan’dan bir fotoğraf geliyor. Parlak’ın hafta sonu Feride Hanım’a gönderdiği final taslağının son karesi.'],
      [N, 'Ters çevrilmiş bir telefonun ekranı aydınlanıyor. Altında: “Beşinci dakika senin.” C. Yalnızca Tolga’ya verilen kare.', 'k8_tuzak_kur'],
      ['defne', 'Kanarya sustu.', 'k8_tuzak_kur'],
      [N, 'Kum saati. “Bekle. Gör.” Sizin gerçek son kareniz. Kimse tuzak kurmadığı için kimse bunun nereden gittiğini bilmiyor.', 'k8_tuzak_yok'],
      [N, 'Ekranda sizin gerçek son kareniz var. Senin gönderdiğin. Defne fotoğrafa bakıp yüzünü sana çeviriyor. Bir şey sormuyor.', 'k8_gercek_ver'],
      [N, 'Final ve tapudaki mülakat yedi gün sonra. Aynı sabah.']];

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Tolga’nın Parlak teklifini kabul ettin. Cem Parlak’ın kartviziti cebinde.', 'k7_tolga_kabul'],
    ['Tolga’ya düşünüyormuş gibi yaptın. Son sürümü soracak.', 'k7_tolga_oyna'],
    ['Tolga’nın teklifini geri çevirdin.', 'k7_tolga_ret'],
    ['Annene, babana söylemesini söyledin. O gece kapının arkasından “Kırk bir yıl” sesi geldi.', 'k7_mektup_soyle'],
    ['Annenin sırrını sakladın. Mektup kutunun dibinde.', 'k7_mektup_sakla'],
    ['Kaan iki hafta izinde. Dosya Tolga’da. Defne bir tuzak önerdi: kanarya.']],
  gorevler: [
    { id: 'i8_kafes', ad: 'Kanaryanın kafesi', alt: 'Dört son kare, dört el. Parlak hangisini gösterirse onu kim aldıysa o.',
      adimlar: [{ id: 'tuzak', ad: 'Son kareleri hazırla' }, { id: 'nurten', ad: 'Nurten Abla’yla konuş' }, { id: 'kaan', ad: 'Kaan’ı gör' }, { id: 'brif', ad: 'Gazinoda Brif’i bul' }], gerek: 3,
      odul: { not: 'Kafes kuruldu. Şimdi kanaryanın susmasını bekleyeceksin.' } }],
  nodes: {
    g8soguk: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Karaköy’de eski bir gazino. Masalarda beyaz örtüler, sahnede kimsesiz bir mikrofon.'],
      [N, 'Sahnede, perdenin dibinden iki sarı göz bakıyor. Arka kapı aralık; dışarıdan biri alçak sesle konuşuyor.']],
      next: 'k0' },

    k0: { set: 'ofis', bolum: 'Bölüm 8 · Kanarya Susunca', on: ['defne', 'tolga'], lines: [
      [N, 'Pazartesi sabahı. Defne masasında; bütün yapışkan notları turuncu olmuş. “Diğer renkler bitti” diyor, kimse sormadan.'],
      [N, 'Defne hiç gitmedi aslında. Kefil olduğun günden beri her sabah senden on dakika önce geliyor.', 'k6_defne_kefil'],
      [N, 'Defne bir haftalık uzaklaştırmadan döndü. İlk iş, Nurten Abla’ya bir kutu lokum bıraktı.', 'k6_defne_sus'],
      [N, 'Tolga artık Kaan’ın masasında oturuyor. Kaan’ın bilgisayarı, Kaan’ın şifresi. Sabah herkese simit dağıttı; kupasını da Kaan’ın masasına taşımış.'],
      ['tolga', 'Final tarihi kesinleşti: ayın on dokuzu, pazartesi. Selma Hanım son kareyi seçecek. Sizden dört kapanış istiyorum.'],
      [N, 'Öğle arası Defne’yle merdiven boşluğundasınız. Defne bir kâğıda dört kare çizmiş.'],
      ['defne', 'A, kum saati: “Bekle. Gör.” B, Kemal Amca’nın tavlası: “Ömür beklemekle geçer.” C, ters telefonun ekranı aydınlanıyor: “Beşinci dakika senin.” D, bardağın yanında bir tilki: “Demini bekle, dostunu bekle.”'],
      ['defne', 'Gerçek dosya bir USB’de, sende. Ekranda “Final_Gercek_v9” görünecek, şifresi ikimizde. Herkese en yeni sürüm diye başka bir kare göndeririz. C’yi yalnızca Tolga’ya.'],
      [N, 'Tolga sana yemekte son sürümü sormuştu. Bu tuzak ona cevap vermenin en temiz yolu.', 'k7_tolga_oyna'],
      [N, 'Cebinde Cem Parlak’ın kartviziti var. Tolga’ya söz verdin.', 'k7_tolga_kabul']],
      ipucu: 'Bir tuzak kurarsan biri yakalanır. Kurmazsan kimse yakalanmaz, kimse de suçsuz çıkmaz.',
      choices: [
        { t: '“Kuralım. C yalnızca Tolga’ya.”', to: 'k0b', set: 'k8_tuzak_kur', guven: { defne: +1 }, adim: 'i8_kafes.tuzak',
          buyuk: 'Kanarya tuzağını kurdun. Parlak hangi kareyi gösterirse, onu kim aldıysa o.' },
        { t: '“Kurmayalım. Gerçek dosyayı koruyalım, yeter.”', to: 'k0b', set: 'k8_tuzak_yok', adim: 'i8_kafes.tuzak',
          buyuk: 'Tuzak kurmadın. Dosyayı korudun ama kimse yakalanmayacak.' },
        { t: 'Defne’ye evet de. Akşam Tolga’ya gerçek son kareyi ver.', to: 'k0b', set: 'k8_gercek_ver', if: 'k7_tolga_kabul', guven: { defne: -2 },
          buyuk: 'Gerçek son kareyi Tolga’ya verdin. Artık Parlak’ın elindeki senin işin.' }] },

    k0b: { set: 'ofis', on: ['defne', 'tolga'], lines: [
      [N, 'Dört dosya hazırlıyorsunuz. A Nurten Abla’nın klasörüne, B Selma Hanım’a, D Arda’ya, storyboard için. C’yi Tolga’ya.', 'k8_tuzak_kur'],
      [N, 'Tolga dosyayı açıp ekrana bakıyor. “Beşinci dakika senin” diyor, yüksek sesle. “Bu iyi. Bu çok iyi.” Kimseye göstermiyor.', 'k8_tuzak_kur'],
      [N, 'Defne kâğıdı katlayıp cebine koyuyor. “Peki” diyor. “Ama USB senden ayrılmasın.”', 'k8_tuzak_yok'],
      [N, 'Defne’ye evet diyorsun. Dört dosya hazırlanıyor. Akşam herkes çıkınca USB’deki gerçek son kareyi Tolga’nın e-postasına gönderiyorsun. Elin titremiyor; bu seni korkutuyor.', 'k8_gercek_ver'],
      [N, 'Tolga bir dakika sonra cevap yazıyor: “Aferin çırak.”', 'k8_gercek_ver'],
      [N, 'Öğleden sonra Nurten Abla masasında iki çıktıya bakıyor, iki farklı son sayfa. Seni yanına çağırıyor.']],
      next: 'k0s' },

    // Ek sahne (gündelik, komik): Selma Hanım gözlüğünü arıyor. Karşılığı k5'te, gazinonun sahnesinde.
    k0s: { set: 'ofis', on: ['selma'], soru: 'Selma Hanım’a ne diyeceksin?', lines: [
      [N, 'Nurten Abla’nın masasına giderken Selma Hanım odasından çıkıyor; terlikleriyle masadan masaya dolaşıp çekmeceleri tek tek açıp kapatıyor. Kimsenin çekmecesini sormadan açmaz; bugün açıyor.'],
      ['selma', 'Gözlüğüm. Cuma gecesi konuşmamı okuyacağım, gözlüğüm yok. Yirmi beş yılda ilk kez kayboldu. Birisi almış olmalı.'],
      [N, 'Gözlüğü başının üstünde, gümüş saçlarının arasında duruyor. Tolga masasından görüyor, bir şey demiyor; gülmemek için kupasına eğiliyor. Nurten Abla örgüsünü bırakıp tavana bakıyor.']],
      ipucu: 'Bazen en zor iş, patrona gözlüğünün başında olduğunu söylemektir.',
      choices: [
        { t: '“Selma Hanım… başınızda.”', to: 'k1', set: 'g8_gozluk_soyle' },
        { t: 'Bir şey deme; çekmecesinden yedek gözlüğü bul, uzat', to: 'k1', set: 'g8_gozluk_yedek' }] },

    k1: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Bunlar ne evladım? Biri kum saati, biri tavla. Hangisi son?'],
      [N, 'Nurten Abla’nın babası Zonguldak’ta madenciymiş. Kanaryanın ne olduğunu ondan iyi bilen yok bu ofiste.'],
      [N, 'Nurten Abla’nın mavi dosyası çekmecesinden çalınmıştı. Seni o gece aradığında kimseye söylemediğini söylemişti; sen de onu korumuştun.', 'k5_nurten_gizli'],
      [N, 'Nurten Abla’yı Selma Hanım’ın kapısına sen götürmüştün. O günden beri Selma Hanım’la her sabah bir çay içiyorlar.', 'k5_nurten_selma']],
      ipucu: 'Nurten Abla bir şeyi fark etti. Ona doğruyu söylemek, onu bu işin içine almak demek.',
      choices: [
        { t: '“Kanarya Nurten Abla. Sana anlatacağım.”', to: 'k1b', set: 'nurten_ortak', adim: 'i8_kafes.nurten' },
        { t: '“Hata olmuş Nurten Abla. Ben hallederim.”', to: 'k1b', set: 'nurten_bilmesin' }] },

    k1b: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Kanarya mı? Babam ocağa kanaryayla inerdi. Kuş susunca herkes yukarı koşardı.', 'nurten_ortak'],
      [N, 'Nurten Abla çıktıları kendi çekmecesine koyup kilitliyor, anahtarı boynundaki zincire geri asıyor. “Benden çıkmaz” diyor.', 'nurten_ortak'],
      [N, 'Nurten Abla çıktılara bir kez daha bakıyor, sonra sana. “Peki” diyor. Ama gözlüğünü indirip bir süre daha bakıyor.', 'nurten_bilmesin'],
      [N, 'Masana döndüğünde Tolga yanına geliyor, sesini alçaltıyor.']],
      next: 'k1c' },

    k1c: { set: 'ofis', on: ['tolga'], lines: [
      ['tolga', 'Çarşamba akşam Levent’e çıkıyorum. Cem’le bir kahve. Gel istersen, tanış. Bir şey kaybetmezsin.', 'k7_tolga_kabul'],
      ['tolga', 'Düşündün mü? Çarşamba akşam Levent’e çıkıyorum. Cem’le bir kahve. Gel, bir bak, sonra karar ver.', 'k7_tolga_oyna'],
      ['tolga', 'Hayır dedin, saygı duyarım. Ama çarşamba akşam beni bir saat idare et; Selma Hanım sorarsa ajanstaydım de.', 'k7_tolga_ret'],
      [N, 'Tolga kupasını masana koyuyor, kulpunu sana çeviriyor. Bunu ilk kez yapıyor.'],
      [N, 'Çarşamba akşamı Arda eski terzi dükkânını boyayacak. Yardıma ihtiyacı var, ama istemez.']],
      ipucu: 'Tolga seni bir yere çağırıyor. Ne cevap verdiğin, onun sana ne kadar güvendiğini değiştirir.',
      choices: [
        { t: '“Gelirim abi.”', to: 'k1d', set: 'levent_git' },
        { t: '“Çarşamba Arda’ya söz verdim. Dükkânını boyayacağız.”', to: 'k1d', set: 'levent_arda', guven: { arda: +1 } },
        { t: '“Bilmiyorum abi. Söylerim.”', to: 'k1d', set: 'levent_belki' }] },

    k1d: { set: 'kafe', mood: 'gece', on: ['arda'], lines: [
      [N, 'Çarşamba akşamı Levent’teki bir kafede Cem Parlak’ı uzaktan görüyorsun; gri takım, telefonu elinde. Tolga onunla konuşurken hiç gülmüyor. Sen masaya oturmadan bahane bulup çıkıyorsun.', 'levent_git'],
      [N, 'Tolga “Peki” diyor, biraz kırgın. Çarşamba akşamı eski terzi dükkânında Arda’yla duvarları boyuyorsunuz. Turuncu.', 'levent_arda'],
      [N, 'Çarşamba akşamı Tolga sana bir daha sormuyor. Sen de Arda’nın dükkânına iniyorsun; Arda duvarları boyuyor.', 'levent_belki'],
      [N, 'Arda’nın yanağında bir turuncu leke var. Söylemiyorsun. Fermuar fırçalardan birini kapıp kaçıyor.', '!levent_git'],
      ['arda', 'Bu duvar kurursa her şey kurur. Benim teorim bu.', '!levent_git'],
      [N, 'Gece yarısına doğru Kaan’dan bir mesaj geliyor: “Karaköy’deyim. Yarın bir çay?”']],
      next: 'k1u' },

    // Ek sahne (komplikasyon): USB kayboluyor. Karşılığı k4'te, Defne'yle provada.
    k1u: { set: 'ofis', on: ['defne'], soru: 'USB’yi kaybettiğini Defne’ye söyleyecek misin?', lines: [
      [N, 'Perşembe sabahı çantanı açıyorsun. Gerçek dosyanın durduğu USB yok. Ceketin cepleri boş, masanın çekmecesi boş, annenin koyduğu saklama kabının altı bile boş.'],
      [N, 'Yazıcının üstünde Brif uyuyor; yazıcı sabah ısındığından beri yerinden kalkmamış. Kuyruğunun ucu bir şeyle oynuyor gibi kıpırdıyor.'],
      [N, 'Defne Demlik’te, kapı aralık. Bir dakika sonra seni görecek. Finale on bir gün var; o USB’de haftaların emeği var.']],
      ipucu: 'Bir USB, bir kedi ve bir ortak. Söylersen Defne’nin yüzü değişir; söylemezsen kendi yüzün.',
      choices: [
        { t: 'Defne’ye hemen söyle: “USB yok. Birlikte arayalım.”', to: 'k1v', set: 'g8_usb_defne' },
        { t: 'Bir şey deme. Yazıcının altına eğil, sessizce ara', to: 'k1v', set: 'g8_usb_sessiz' }] },

    k1v: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Defne bir saniye bembeyaz oluyor. Sonra yazıcıya yürüyüp Brif’i iki eliyle kaldırıyor: USB kedinin karnının altında, sıcacık.', 'g8_usb_defne'],
      ['defne', 'Bundan sonra bu boynumda. Nurten Abla usulü.', 'g8_usb_defne'],
      [N, 'Yazıcının altında, toz yumağının içinde buluyorsun. Brif bir kez esneyip öbür tarafına dönüyor. Defne kapıdan seni izliyor.', 'g8_usb_sessiz']],
      next: 'k1k' },

    // Ek sahne (yan karakter): Kaan'ın annesi arıyor. Karşılığı k2b'de, rıhtımda.
    k1k: { set: 'ofis', on: [], soru: 'Kaan’ın annesine ne diyeceksin?', lines: [
      [N, 'Öğlen telefonun çalıyor. Bilmediğin bir numara. “Kaan’ın annesiyim” diyor bir kadın, sesi çekingen. “Numaranızı ofisin santralinden aldım.”'],
      [N, '“Oğlum evde duramıyor. Sabah altıda kalkıp tavaları yıkıyor, iki kez. Ofiste ne oldu, bana söylemiyor. Siz söyler misiniz?”'],
      [N, 'Arkada bir tava cızırdıyor. Kadın bir şey daha diyecek, vazgeçiyor. Sonra “Menemen yapıyorum” diyor, “ama kimse yemiyor.”']],
      ipucu: 'Bir anne oğlunu soruyor. Ne kadarını anlatacağın, Kaan’ın o akşam sana nasıl bakacağını değiştirir.',
      choices: [
        { t: '“Kaan iyi bir lider teyze. Döndüğünde yerini bulacak. Ben öyle biliyorum.”', to: 'k2', set: 'g8_kaananne_guven' },
        { t: '“Bunu Kaan’dan duymanız daha iyi teyze. Ama yalnız değil, bunu bilin.”', to: 'k2', set: 'g8_kaananne_mesafe' }] },

    k2: { set: 'sokak', mood: 'gece', on: ['kaan'], adim: 'i8_kafes.kaan', lines: [
      [N, 'Akşam Karaköy rıhtımında Kaan bir bankta oturuyor. Siyah ceketi yok, lacivert kazağı var. İzinde olan bir adam gibi değil, işsiz kalmış bir adam gibi.'],
      ['kaan', 'Annemin menemenine iki kere gittim. Babam bir kere güldü. Sayıyorum.'],
      ['kaan', 'Ofiste ne oluyor? Tolga son kareyi soruyor mu?'],
      [N, 'Kaan bir şey sezmiş. Yüzünde o tanıdık, kırmızı kalemli ifade var.']],
      sure: 10,
      ipucu: 'Kaan izinde ama aklı ofiste. Ona ne söylediğin, final günü yanında durup durmayacağını belirler.',
      choices: [
        { t: 'Kanaryayı anlat.', to: 'k2b', set: 'kaan_tuzak_soyle', guven: { kaan: +1 } },
        { t: '“Sen dinlen. Biz hallediyoruz.”', to: 'k2b', set: 'kaan_tuzak_sakla' },
        { t: 'Bir şey diyemiyorsun.', to: 'k2b', set: 'kaan_tuzak_sus', varsayilan: true }] },

    k2b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan dinliyor, bir kez bile sözünü kesmeden. Sonunda bir şey diyor: “Kanaryayı Defne mi buldu?” Başını sallıyorsun. “İyi” diyor. “Ben bulsam beni de şüpheli yaparlardı.”', 'kaan_tuzak_soyle'],
      [N, 'Kaan gülümsüyor, biraz kırgın. “Halledin” diyor. “Ben menemen sayarım.”', 'kaan_tuzak_sakla'],
      [N, 'Kaan bir süre bekliyor. Sonra başını sallıyor; sorusunu geri almış gibi.', 'kaan_tuzak_sus'],
      [N, 'Gerçek son kare elinden çıktı. Kaan’ın yüzüne bakamıyorsun.', 'k8_gercek_ver'],
      ['kaan', 'Annem seni aramış. Ne dediysen, bu sabah bana kahvaltı hazırladı. Otuz bir yaşındayım.', 'g8_kaananne_guven'],
      ['kaan', 'Annem seni aramış. “Kibar ama ağzı sıkı” dedi. Onun dilinde iltifat bu.', 'g8_kaananne_mesafe'],
      ['kaan', 'Cuma gecesi yirmi beşinci yıl kutlaması var. Selma Hanım beni de çağırdı. Gelirsem on dakika gelirim.']],
      next: 'k3' },

    k3: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Eve döndüğünde baban mutfak masasında çiziyor. Annen karşısında oturmuş, kıpırdamamaya çalışıyor.', 'k7_mektup_soyle'],
      [N, 'Çizimde annen var: topuzu, saklama kapları, kapaklarındaki sarı notlar. Annen kâğıda bakıp “Burnumu büyük yapmışsın” diyor. Baban gülüyor.', 'k7_mektup_soyle'],
      ['baba', 'Kırk bir yıl sonra bir mektup yazacağım. Aynı dergiye. Hâlâ çıkıyormuş.', 'k7_mektup_soyle'],
      [N, 'Eve döndüğünde mutfakta ışık yanıyor. Baban yalnız, gazetenin kenarına değil, boş bir kâğıda çiziyor. Seni görünce kâğıdı çevirmiyor.', 'k7_mektup_sakla'],
      ['baba', 'Annen uyudu. Ben de bir şey deniyorum. Kenar değil, ortası.', 'k7_mektup_sakla'],
      [N, 'Kâğıdın üstünde bir kırlangıç var. Annenin sakladığı mektubun pulundaki kırlangıç gibi. Baban onu nereden biliyor, soramıyorsun.', 'k7_mektup_sakla']],
      ipucu: 'Baban kırk yıldır bir zarfı kapalı tuttu. Bu gece o zarfı sen de açabilirsin.',
      choices: [
        { t: '“Gönder baba. Yarın sabah postaneye ben götürürüm.”', to: 'k3b', set: 'baba_gonder', guven: { anne: +1 } },
        { t: '“Birlikte çizelim. Ben sloganını yazarım.”', to: 'k3b', set: 'baba_birlikte' },
        { t: 'Bir çay koy, yanına otur. Bir şey sorma.', to: 'k3b', set: 'baba_ev' }] },

    k3b: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Baban zarfı yazıp sana uzatıyor. Pulunu kendisi yapıştırıyor; postacı titizliğiyle, köşeye tam oturtarak.', 'baba_gonder'],
      [N, 'Babanın çiziminin altına bir satır yazıyorsun. Baban okuyup gülüyor, bıyığı saklayamıyor. “Reklamcı” diyor. “Bizim evde.”', 'baba_birlikte'],
      [N, 'Baban çizerken sen çayını içiyorsun. Gece yarısı annen kapıda beliriyor, ikinize bakıp bir şey demeden geri yatıyor.', 'baba_ev'],
      [N, 'Annen sabah kahvaltıda bir kutu uzatıyor. İçinde lacivert bir şal var; dedenin Kurtuluş’taki terzi dükkânının kutusu.'],
      ['anne', 'Nişan gecemde bunu taktım. Cuma gecesi sen tak. Bir gece de annenin şalıyla otur.']],
      next: 'k3n' },

    // Ek sahne (yan karakter): Nurten Abla ve e-Devlet. Karşılığı k6'da, gazinoda.
    k3n: { set: 'ofis', on: ['nurten'], soru: 'Nurten Abla’ya nasıl yardım edeceksin?', lines: [
      [N, 'Cuma sabahı Nurten Abla masasında, gözlüğü burnunun ucunda, telefonuna kızıyor. Ekranda e-Devlet: “Şifreniz hatalı.” Dördüncü kez.'],
      ['nurten', 'Yirmi altı yıldır herkesin maaşını hesaplıyorum, kendi emekliliğimi hesaplayamıyorum. Şifre istiyor. Ben şifre bilmem, ben bin dokuz yüz yedi bilirim.'],
      [N, 'Masanın kenarında bir kâğıt: yedi farklı şifre denemesi, hepsinin üstü çizili. En altta “Brif123”. Onun da üstü çizili, yanına bir soru işareti konmuş.'],
      [N, 'Demlik’ten Defne’nin sesi geliyor; provaya çağırıyor. Nurten Abla telefonu sana doğru itiyor, biraz utanarak.']],
      ipucu: 'Nurten Abla yardım istemez. Ama bu sabah istiyor.',
      choices: [
        { t: 'Yanına otur: “Şifreyi yenileyelim. Kimliğin yanında mı?”', to: 'k4', set: 'g8_nurten_edevlet' },
        { t: '“Defne bu işlerde benden iyi. Öğlen birlikte bakın.”', to: 'k4', set: 'g8_nurten_defne' }] },

    k4: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Cuma öğleden sonra Defne’yle Demlik’te sunumun provasını yapıyorsunuz. Tolga yok; “Levent’te bir işim var” deyip erken çıktı.'],
      [N, 'Defne’nin boynunda ince bir zincir, ucunda USB. Arada bir eliyle yokluyor.', 'g8_usb_defne'],
      ['defne', 'Dün yazıcının altında ne arıyordun? Söyleme. Bulduysan yeter.', 'g8_usb_sessiz'],
      [N, 'Defne bir ara sayfaları bırakıp pencereye yürüyor. Köprünün üstünde balıkçılar, aşağıda bir vapur yanaşıyor.'],
      ['defne', 'Bir şey soracağım. Finalde her şey iyi giderse Selma Hanım ikimizden birini alacak. Ben olursam bana kızar mısın?'],
      ['defne', 'Babam “Eczane seni bekler” diyor. Beklesin. Ama ben bu masada kalmak istiyorum. Bunu sana söylemek istedim, arkandan değil.']],
      ipucu: 'Defne rakibin de, ortağın da. Ona ne söylediğin, final günü nasıl yan yana duracağınızı belirler.',
      choices: [
        { t: '“Kızmam. Sen olursan sevinirim.”', to: 'k4b', set: 'defne_sevinirim', guven: { defne: +1 } },
        { t: '“Ben de kalmak istiyorum Defne. Bunu da arkandan söylemiyorum.”', to: 'k4b', set: 'defne_ben_de' },
        { t: '“Önce finali atlatalım.”', to: 'k4b', set: 'defne_once' }] },

    k4b: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Defne bir an sana bakıyor, sonra gülüyor. “Yalancı” diyor. “Ama güzel yalan.”', 'defne_sevinirim'],
      [N, 'Defne başını sallıyor. “İyi” diyor. “Temiz rakip. Seksen altı basamaktaki gibi.”', 'defne_ben_de'],
      [N, 'Defne sayfalarını topluyor. “Final” diyor. “Doğru. Önce o.”', 'defne_once'],
      [N, 'Akşam annenin lacivert şalını omzuna alıp Karaköy’e iniyorsun. Gazinonun ışıkları sokağa vuruyor.']],
      next: 'k5' },

    k5: { set: 'gazino', mood: 'gece', on: ['selma', 'nurten', 'tolga', 'defne'], lines: [
      [N, 'Cuma gecesi, Karaköy’de eski bir gazino. Kavanoz Reklam yirmi beş yaşında. Masalarda beyaz örtüler, duvarda Arda’nın çizdiği bir afiş: kocaman bir kavanoz, içinde yüzlerce küçük kâğıt.'],
      [N, 'Selma Hanım sahneye çıkıp cebinden sararmış bir kâğıt çıkarıyor. Yirmi beş yıl önce kavanoza attığı ilk kâğıt.'],
      [N, 'Selma Hanım okumadan önce gözlüğünü başının üstünden indiriyor ve kalabalığın arasında seni bulup göz kırpıyor.', 'g8_gozluk_soyle'],
      [N, 'Selma Hanım yedek gözlüğünü takıyor; öbürü hâlâ başının üstünde. Salonun yarısı gülüyor, Selma Hanım neden güldüklerini bilmiyor.', 'g8_gozluk_yedek'],
      ['selma', '“Kimse bunu okumayacak.” Bunu yazmışım. Yanılmışım. Herkes okudu.'],
      [N, 'Salon alkışlıyor. Nurten Abla gözlerini peçeteyle siliyor. Tolga masasında, alkışlamıyor; telefonuna bakıyor.'],
      [N, 'Kapıcı bir kutu getiriyor: Brif. Selma Hanım kediyi de getirtmiş. Kutu açılır açılmaz Brif sahneye fırlayıp perdenin dibinde kayboluyor.'],
      ['nurten', 'Kedi! Kedi kaçtı! Şimdi bütün gece onu arayacağız.']],
      next: 'k5s' },

    // Ek sahne: annenin şalına çay dökülüyor. Karşılığı k6'da, Arda'nın yanında.
    k5s: { set: 'gazino', mood: 'gece', on: ['nurten'], soru: 'Şalı ne yapacaksın?', lines: [
      [N, 'Brif’in peşine düşen bir garson tepsisiyle sana çarpıyor. Bir bardak çay annenin lacivert şalının ucuna dökülüyor.'],
      [N, 'Garson bembeyaz. “Kusura bakmayın, ben öderim” diyor. Kırk yıllık şalın parası ödenmez; bunu ikiniz de biliyorsunuz.'],
      ['nurten', 'Soğuk suyla, hemen. Ovma, bastır. Annem öyle yapardı. Zonguldak’ta kömür lekesi çıkarırdı, çay ne ki.']],
      ipucu: 'Annenin nişan şalı. Ya hemen kurtarmaya koşarsın ya da bir çay lekesiyle gecenin tadını çıkarırsın.',
      choices: [
        { t: 'Tuvalete koş, soğuk suyla bastır', to: 'g8ara', set: 'g8_sal_yika' },
        { t: '“Bırakın, kurusun. Bizim evde çay lekesi ayıp değil.”', to: 'g8ara', set: 'g8_sal_birak' }] },

    g8ara: { set: 'gazino', mood: 'gece', lines: [
      [N, 'Garsonlar tepsilerle geçiyor, müzik başlıyor. Brif bu salonda bir yerde.']],
      ipucu: 'Bir kedi sıcak, karanlık ve yemek kokan yerleri sever.',
      oyun: { tur: 'ara', soru: 'Brif’i bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'sandalye', ad: 'Basamaklar', t: 'Basamağın üstünde boş bir hellim tabağı. Yalanmış. Brif buradan geçmiş.' },
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnede, perdenin dibinde iki sarı göz parlıyor. Brif, yarım hellimle.' },
          { yer: 'ayak', ad: 'Sahnenin önü', t: 'Sahnenin önündeki kenara gri tüyler takılmış. İz doğru.' },
          { yer: 'mum', ad: 'Sahne ışıkları', bos: true, t: 'Sahne ışıklarından biri yanıp sönüyor. Kediyle bir ilgisi yok, ama güzel.' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdeye Arda’nın afişi iğnelenmiş; kavanozun dibinde minik bir tilki var. Kimse fark etmemiş.' },
          { yer: 'zemin', ad: 'Pist', bos: true, t: 'Pistin ortasında bir terlik. Selma Hanım’ın. Sahibi yalınayak dans ediyor.' }],
        sonucMetni: { tamam: 'Brif perdenin dibinde, hellimle. Nurten Abla onu kucaklıyor.', eksik: 'Brif kendisi çıkıyor, Selma Hanım’ın kucağına atlıyor.' } },
      choices: [
        { t: 'Brif’i buldun.', to: 'k6', sonuc: 'tamam', set: 'g8_brif_bulundu', adim: 'i8_kafes.brif' },
        { t: 'Brif kendisi çıktı.', to: 'k6', set: 'g8_brif_kendi' }] },

    k6: { set: 'gazino', mood: 'disko', on: ['defne', 'nurten', 'arda', 'kaan'], lines: [
      [N, 'Brif Nurten Abla’nın kucağında uyuyor. Müzik değişiyor; ışıklar renk renk dönüyor.', 'g8_brif_bulundu'],
      [N, 'Brif Selma Hanım’ın kucağına yerleşmiş. Müzik değişiyor; ışıklar renk renk dönüyor.', 'g8_brif_kendi'],
      [N, 'Kapı açılıyor. Kaan. Siyah ceket, on dakika diyen bir yüz. Selma Hanım onu görünce başıyla selamlıyor.'],
      [N, 'Arda afişin yanında, elinde bir bardak, sana bakıyor. Annenin lacivert şalını fark etmiş; gülümsüyor.'],
      [N, 'Şal hâlâ nemli ama leke çıkmış. Nurten Abla uzaktan başparmağını kaldırıyor.', 'g8_sal_yika'],
      [N, 'Şalın ucundaki çay lekesi kurumuş, küçük bir bulut gibi. Arda uzaktan işaret ediyor, dudaklarıyla söylüyor: “Ona bir tilki çizerim.”', 'g8_sal_birak'],
      [N, 'Nurten Abla telefonunu havaya kaldırıp sana sallıyor. “İki yıl!” diye bağırıyor müziğin üstünden. “Emekliliğime iki yıl varmış. e-Devlet söyledi!”', 'g8_nurten_edevlet'],
      [N, 'Nurten Abla Defne’nin koluna girmiş. Öğlen e-Devlet’i birlikte çözmüşler. “Bu kız şifre bile hatırlıyor” diyor herkese.', 'g8_nurten_defne'],
      [N, 'Defne pistin kenarında Nurten Abla’yı dansa kaldırmaya çalışıyor. Nurten Abla “Brif” diyor, kucağını gösteriyor. Defne sana el sallıyor.'],
      [N, 'Şarkı yavaşlıyor. Herkesin bir yeri var. Seninki neresi?']],
      ipucu: 'Bu gece kiminle olduğun, finalden sonra kiminle olacağını da sezdirir.',
      choices: [
        { t: 'Kaan’ın yanına git. On dakikası var.', to: 'k6b', set: 'k8_gece_kaan', guven: { kaan: +2 },
          buyuk: 'Yirmi beşinci yıl gecesini Kaan’la geçirdin. On dakika, belki biraz fazla.' },
        { t: 'Arda’nın yanına git. Afişin altına.', to: 'k6b', set: 'k8_gece_arda', guven: { arda: +2 },
          buyuk: 'Yirmi beşinci yıl gecesini Arda’yla geçirdin. Afişin altında, bir tilkinin yanında.' },
        { t: 'Defne’yle Nurten Abla’nın yanına git. Ekiple dans et.', to: 'k6b', set: 'k8_gece_ekip', guven: { defne: +1 },
          buyuk: 'Yirmi beşinci yıl gecesini ekiple geçirdin. Kimseyi seçmedin, herkesi seçtin.' }] },

    k6b: { set: 'gazino', mood: 'disko', lines: [
      [N, 'Kaan elini uzatıyor; dans etmiyorsunuz, yalnızca yan yana duruyorsunuz. Müzik bitince Kaan saatine bakıyor. On dakika geçmiş. Gitmiyor.', 'k8_gece_kaan'],
      ['kaan', 'Kalemimi Selma Hanım’dan geri alacağım. Finalden sonra.', 'k8_gece_kaan'],
      [N, 'Arda bardağını bırakıp afişin köşesini gösteriyor; kavanozun dibindeki minik tilkiyi. “Kimse fark etmedi” diyor. “Sen hariç.”', 'k8_gece_arda'],
      ['arda', 'Terzi dükkânının anahtarını aldım. Turuncuya boyayacağım. Bir masa da sana. Yalnızca bir masa.', 'k8_gece_arda'],
      [N, 'Defne bir kolundan, Nurten Abla öbüründen tutuyor. Brif ortada, kucakta. Nurten Abla yirmi altı yıldır ilk kez dans ettiğini söylüyor.', 'k8_gece_ekip'],
      ['defne', 'Ortak. Bunu hiç söylemiyorum ama, iyi ki merdivende yarışmadın. Ya da yarıştın, hatırlamıyorum.', 'k8_gece_ekip'],
      [N, 'Göz ucuyla Tolga’yı görüyorsun. Masasından kalkıp terasa çıkıyor. Elinde telefonu.']],
      next: 'k7' },

    k7: { set: 'gazino', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Terasın kapısı aralık kalmış. Tolga korkuluğa yaslanmış, sırtı sana dönük.'],
      [N, 'Sesi alçak ama gece sessiz: “Cem. Son sürüm bende. Kapanış karesi değişti, daha iyi. Yolluyorum.”'],
      [N, '“Elif’in okulu... Evet. Biliyorum. Sen hep aynısın.” Bir sessizlik. “Ben de.”'],
      [N, 'Tolga telefonu kapatıp bir süre denize bakıyor.']],
      ipucu: 'Tolga’yı duydun. Şimdi ne yapacağın onun bunu bilip bilmeyeceğini belirler.',
      choices: [
        { t: 'Kapıyı aç. “Abi, iyi misin?”', to: 'k8r', set: 'teras_ac' },
        { t: 'Geri çekil. Kimseye bir şey deme.', to: 'k8r', set: 'teras_cekil' },
        { t: 'Defne’ye mesaj at: “Kanarya ötüyor.”', to: 'k8r', set: 'teras_defne', guven: { defne: +1 } }] },

    k8r: { route: [['k8_tuzak_kur', 'k8k'], ['', 'k8']] },
    k8: { set: 'ofis', son: true, on: ['defne'], lines: k8Satir, gelecek: 'Gelecek bölümde: Selma Hanım kavanozun dibinden on yıllık bir kâğıt çekiyor. Cem Parlak bir gece Köşe Kahve’de sana bir teklif yapıyor: pazartesi sus.' },
    k8k: { set: 'ofis', son: true, on: ['defne'], delil: 'kanarya', lines: k8Satir, gelecek: 'Gelecek bölümde: Selma Hanım kavanozun dibinden on yıllık bir kâğıt çekiyor. Cem Parlak bir gece Köşe Kahve’de sana bir teklif yapıyor: pazartesi sus.' }
  }
};
