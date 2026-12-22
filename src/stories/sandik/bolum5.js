import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 5: "Bostan"
// Mekânlar: kuzguncuk/safak (Hayriye'nin penceresi), vapur (Kadıköy-Kuzguncuk), ofis (Kuzguncuk Yapı), ofis/gergin (merdiven), bahce/gece (bostan), kuzguncuk_oda/gece.
// KARAKTERLER: hayriye, murat, cevdet, oguz, deniz, tahsin.
// Okunan: mun_durust / mun_saldiri / mun_espri, oguz_yardim, tavla_yen.
// Bu bölümün bayrakları:
//   kamera_al / kamera_birak            Bülbül'ün tasma kamerası (al: delil foto)
//   plan_foto / plan_birak              Murat'ın masasındaki taslak (foto: delil plan)
//   gece_yakin / gece_dost              bostanda Oğuz'la
//   baba_bilsin / baba_bilmesin         babana anlatmak

export const cast = {};

export const bolum5 = {
  start: 'e0',
  nodes: {
    e0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 5 · Bostan', on: ['hayriye'], lines: [
      [N, 'Sabah yedi. Hayriye Teyze’nin penceresi. Bir çay, bir tablet. Torununun tableti.'],
      [N, 'Hayriye Teyze seni camdan çağırmıyor. Bir sepet sarkıtıyor. İple. Sepette bir not: “Yukarı gel. Kimseye söyleme. Bülbül bir şey çekmiş.”'],
      [N, 'Merdiven. Hayriye Teyze’nin salonu. Dantel, kristal, duvarda kocasının fotoğrafı. Bülbül fotoğrafın altında, koltukta. Bir dedektif gibi uzanmış.'],
      ['hayriye', 'Torunum bunu Bülbül’e taktı. Kayboluyormuş. Ben de “kedi kaybolmaz, gezer” dedim. Bak ne gezmiş.'],
      [N, 'Ekranda gece. Yeşil, titrek bir görüntü. Bülbül’ün gözünden. Tel örgü. Bir delik. Bülbül delikten geçiyor.'],
      [N, 'Bostan. İncir. İki adam. Bir fener. Bir tripod. Bir ölçüm aleti. Biri konuşuyor. Ses yok. Ama biri tespih sallıyor. Kehribar. Fenerin ışığında parlıyor.'],
      [N, 'Sonra Bülbül bir böcek görüyor. Görüntü böceğe dönüyor. Böcek kaçıyor. Bülbül kovalıyor. Video bitiyor.'],
      ['hayriye', 'Bu Cevdet’in tespihi. Kırk yıldır o tespihi bilirim. Annesinden kaldı. İstersen al bu videoyu. Ama Bülbül’ün adını koy bir yere. Hak etti.']],
      ipucu: 'Bir kedinin gözünden çekilmiş bir gece. Bir delil, bir sır, ya da bir komşunun emaneti.',
      choices: [
        { t: '“Alıyorum Hayriye Teyze. Bülbül’ün adıyla.”', to: 'e0f', set: 'kamera_al', delil: 'foto', guven: { oy: +1 } },
        { t: '“Kediyi bu işe karıştırmayalım. Sizde kalsın.”', to: 'e0f', set: 'kamera_birak' }] },

    e0f: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye'], tepki: [{ satir: 3, secenekler: [{ t: 'Çok romantik teyze.', y: 1, ifade: 'gulumse', cevap: 'Romantik değil. İncir yapışkandı.' }, { t: '(fotoğrafa bak)', y: 0 }, { t: 'İncir mi yüzük mü?', y: -1, ifade: 'kahkaha', cevap: 'İkisi de. Biri yenir, biri kalır.' }] }], lines: [
      [N, 'Hayriye Teyze tableti kucağına alıyor. Duvardaki fotoğrafa bakıyor. Bıyıklı, gözlüklü bir adam. Elinde bir incir. Gülüyor.'],
      ['hayriye', 'Kocam İsmail. Bana o bostanda evlenme teklif etti. İncirin altında. Yüzük yoktu. Bir incir uzattı. İçine yüzük koymaya çalışmış, sığmamış.'],
      [N, 'Hayriye Teyze gülüyor. Sonra gülmesi yavaşça bitiyor. Bülbül kucağına çıkıyor. Hayriye Teyze kedinin sırtını sıvazlıyor.'],
      ['hayriye', 'Yüzüğü sonra aldı. Ama ben inciri sakladım. Kurudu. Hâlâ çekmecede. Altmış yıllık bir incir.'],
      [N, 'Hayriye Teyze çekmeceyi açıyor. Bir mendil. Mendilin içinde kapkara, taş gibi bir incir. Sana gösteriyor. Dokundurmuyor.'],
      ['hayriye', 'O ağaç giderse bu incir neyin hatırası olur? Bir otoparkın mı?']],
      next: 'e0b' },

    e0b: { set: 'vapur', on: [], lines: [
      [N, 'Videoyu telefonuna atıyorsun. Hayriye Teyze tableti kapatıyor. Bülbül pencerede, tasması ışıldıyor. Bir dedektif kedi.', 'kamera_al'],
      [N, 'Hayriye Teyze başını sallıyor. “Sen bilirsin” diyor. Tableti çekmeceye koyuyor. Kilitliyor. “Burada dursun. Lazım olursa gel.”', 'kamera_birak'],
      [N, 'Vapur. Kuzguncuk’tan Kadıköy’e, oradan bir otobüs, Ataşehir. Deniz’in kartvizitindeki adres.'],
      [N, 'Güvertede martılar. Bir simitçi. Bir çay. Telefonunda iş e-postaları. Kırk tane. Proje yöneticisisin hâlâ. Bir haftadır izinde. Müdürün yazıyor: “Ne zaman dönüyorsun?”'],
      [N, 'Cevap yazmıyorsun. Telefonu cebine koyuyorsun. Boğaz. Kız Kulesi. Bir martı simidini kapıyor.']],
      next: 'e0d' },

    e0d: { set: 'vapur', on: ['aysen'], tepki: [{ satir: 4, secenekler: [{ t: 'Şifreyi değiştirdi!', y: 1, ifade: 'kahkaha', cevap: 'Ben de onu soracaktım.' }, { t: '(çayını uzat)', y: 0 }, { t: 'Mesai dışı soru yok.', y: -1, cevap: 'Haklısınız. Ben de yorgunum.' }] }], lines: [
      [N, 'Vapurun iç salonu. Pencere kenarında tanıdık bir gözlük. Bir dosya, bir termos. Ayşen Hanım. Seçim kurulunun Ayşen Hanım’ı. İşe gidiyor.'],
      [N, 'Ayşen Hanım seni tanıyor. Bir an. Gözlüğünü indiriyor. Yanındaki boş koltuğu gösteriyor. “Oturun” diyor. “Mesai dokuzda başlıyor. Şimdi insanım.”', 'aysen_sabir'],
      [N, 'Ayşen Hanım seni tanıyor. Bir an. Kaşları kalkıyor. Sonra dosyasına dönüyor. Ama yanındaki çantasını kaldırıp koltuğu boşaltıyor. Sessiz bir davet.', 'aysen_israr'],
      [N, 'Oturuyorsun. Çay ocağından iki çay geliyor. Ayşen Hanım parasını veriyor. İkisinin de. “Ben ısmarlıyorum” diyor. “Rüşvet değil. Vapur.”'],
      ['aysen', 'Babanız şifresini değiştirdi mi? Sorayım dedim.'],
      [N, 'Ayşen Hanım çayını karıştırıyor. Pencereden Kız Kulesi geçiyor. Sesi alçalıyor. Resmi değil artık.'],
      ['aysen', 'Size bir şey söyleyeyim. Kanun söyler, ben değil. Seçmen listeleri askıya çıktı. İtiraz süresi üç gün. Kimse bakmaz. Bakan kazanır.'],
      [N, 'Vapur Kadıköy’e yanaşıyor. Ayşen Hanım kalkıyor. Dosyasını alıyor. Kapıda dönmüyor. Gözlüğünü yeniden takıyor. Mesai başladı.']],
      next: 'e0x' },

    e0x: { set: 'ofis', on: [], lines: [
      [N, 'Ataşehir. Plaza. Turnike. Bir güvenlik görevlisi. “Kime geldiniz?” Murat Bey diyorsun. “Randevu?” Yok. “Ne iş?” Uygulama.'],
      [N, 'Güvenlik bir listeye bakıyor. Bir telefon. Bekliyorsun. Lobi beyaz, mermer, bir şelale. Kuzguncuk’taki bostanın suyu bu şelalede mi akıyor diye düşünüyorsun. Saçma. Ama düşünüyorsun.'],
      [N, 'Yanında bir kurye. Elinde bir pizza. Güvenlik ona da aynı soruları soruyor. Kurye “pizza” diyor. Güvenlik “ne pizza?” diyor. Kurye “uygulama” diyor. İkiniz göz göze geliyorsunuz.'],
      [N, 'Güvenlik telefonu kapatıyor. Size bir kart veriyor. “Misafir.” Kuryeye de. Asansöre aynı anda biniyorsunuz. Kurye otuz ikiye basıyor. Sen de. Kurye sana bakıyor. “Murat Bey mi?” diyor. “Her gün pizza söyler. Bahşiş vermez.”'],
      [N, 'Asansör çıkıyor. Bir müzik. Bossa nova. Otuz ikinci kat. Kapı açılıyor. Turuncu bir koridor. Kurye önden çıkıyor. “Kolay gelsin” diyor. “Bahşiş vermezse bana da söyle.”']],
      next: 'e1' },

    e1: { set: 'ofis', on: ['murat'], lines: [
      [N, 'Ataşehir. Bir kule. Otuz ikinci kat. “Kuzguncuk Yapı · Geleceği İnşa Ediyoruz.” Lobide bir maket. Cam, beyaz, havuzlu.'],
      [N, 'Maketin altında bir yazı: “Kuzguncuk Rezidans · Yakında.” Maketin ortasında bir ağaç. Plastik. İncir mi? Değil. Palmiye.'],
      [N, 'Sekreter sana bakıyor. Bir yazılımcı olduğunu söylüyorsun. “Uygulama” diyorsun. “Emlak uygulaması.” Sekreter gülümsüyor. “Murat Bey uygulama sever.”'],
      [N, 'Murat Bey. Ellilerinde, lacivert takım, turuncu bir kravat, beyaz dişler. Masasında bir kutu baklava. Kapağı açık.'],
      ['murat', 'Uygulama! Harika. Bir uygulama lazım. Daireleri satmak için. Kırk sekiz daire. Hepsi deniz manzaralı. Baklava?'],
      [N, 'Murat Bey bir telefon alıyor. Kalkıyor. Pencereye yürüyor. Sırtı sana dönük. “Evet, evet, Cevdet abi... seçimden sonra...”'],
      [N, 'Masada bir dosya. Açık. Bir kâğıt. Bir harita. Kuzguncuk. Bostanın yeri kırmızıyla çizilmiş. Üstünde: “48 daire · otopark · onay: muhtarlık kaşesi.” Kaşe yeri boş.']],
      ipucu: 'Bir kâğıt, bir masa, bir sırt. Ne yapacağın, ileride bu kâğıdın kimin elinde olacağını belirler.',
      choices: [
        { t: 'Telefonu çıkar. Sessiz. Bir fotoğraf.', to: 'e1b', set: 'plan_foto', delil: 'plan', guven: { oy: +1 } },
        { t: 'Dokunma. Baklavadan bir tane al. Gülümse.', to: 'e1b', set: 'plan_birak' }] },

    e1b: { set: 'ofis', mood: 'gergin', on: ['murat', 'cevdet'], lines: [
      [N, 'Telefon. Sessiz mod. Kamera. Bir fotoğraf. Murat Bey dönüyor. Telefonu indiriyorsun. “Kızımın mesajı” diyorsun. Kızın yok.', 'plan_foto'],
      [N, 'Baklavayı ısırıyorsun. Fıstıklı. Çok iyi. Murat Bey dönüyor, gülümsüyor. Dosyayı kapatıyor. Fark etmeden.', 'plan_birak'],
      [N, 'Kapı açılıyor. Sekreter: “Murat Bey, Cevdet Bey geldi.”'],
      [N, 'Kalbin duruyor. Cevdet seni tanır. Kuzguncuk’ta herkes herkesi tanır.'],
      [N, 'Murat Bey “bir dakika” diyor. Sen “lavabo” diyorsun. Koridor. Cevdet’in sesi asansörden. Tespihin sesi. Şıkır şıkır.'],
      [N, 'Yangın merdiveni. Otuz iki kat. Aşağı. Koşuyorsun. Yirmi beşinci katta nefesin kesiliyor. On beşincide bacakların titriyor. Zeminde bir güvenlik görevlisi. “İyi misiniz?” “Spor” diyorsun.']],
      next: 'e1i' },

    e1i: { set: 'sokak', on: [], lines: [
      [N, 'Plazanın kapısı. Nefes nefese çıkıyorsun. Kaldırımda pizza kuryesi. Motorunun üstünde. Kaskı elinde. Sigara içmiyor, sakız çiğniyor.'],
      [N, 'Kurye seni görüyor. “Bahşiş verdi mi?” diye soruyor. Hayır diyorsun. Kurye başını sallıyor. “Bilirdim. Otuz iki kat, sıfır bahşiş. Adam palmiye satıyor.”'],
      [N, 'Kurye ikinci kaskı uzatıyor. “Metroya bırakayım” diyor. “Merdivenden indin, yüzünden belli. Otuz iki kat insanı bitirir.”'],
      [N, 'Motor Ataşehir’in caddelerinde. Kasklar çarpışıyor her frende. Kurye trafikte konuşuyor. Kesik kesik. “Kepçe amcanın videosunu izledim. Babam da postacıydı. Sivas’ta.”'],
      [N, 'Metro girişinde duruyor. Kaskı geri alıyor. “Babana söyle” diyor. “Kuryeler de oy veriyor. Kuzguncuk’ta oturmuyorum ama orada çok sipariş taşıyorum. Kapıları ben de bilirim.”']],
      next: 'e1c' },

    e1c: { set: 'sokak', on: [], lines: [
      [N, 'Ataşehir’in caddesi. Bacakların hâlâ titriyor. Bir büfe. Bir ayran. Bir bank.'],
      [N, 'Telefonda fotoğraf. Kırk sekiz daire, otopark, kaşe yeri boş.', 'plan_foto'],
      [N, 'Telefonda hiçbir şey yok. Ama aklında bir maket. Plastik bir palmiye. Ve Cevdet’in asansörden gelen tespih sesi.', 'plan_birak'],
      [N, 'Deniz’e yazıyorsun: “Gittim. Akşam anlatırım.” Üç nokta. Yazıyor. Siliyor. Yazıyor: “Kafeye gel. Arka kapıdan. Murat’ın adamları sabah geldi, menüye baktılar.”'],
      [N, 'Metro. Vapur. Kuzguncuk. Akşam olmuş. İskelede Semih seni bekliyor. “Abi, nereye kayboldun? Tahsin amca seni arıyor. Kapı kapı dolaşıyor. Senin için.”'],
      [N, 'Uzakta bostanın feneri yanıyor. Biri orada. Kazma sesi.']],
      next: 'e1e' },

    e1e: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin'], tepki: [{ satir: 5, secenekler: [{ t: 'Baba, ağlıyor musun?', y: 1, ifade: 'utangac', cevap: 'Göz yaşarır. Rüzgâr.' }, { t: '(kartpostala bak)', y: 0 }, { t: 'Seni arıyordum!', y: -1, ifade: 'kizgin', cevap: 'Ben de seni. Bulduk birbirimizi.' }] }], lines: [
      [N, 'Kuzguncuk. Akşam. Merdivenli sokağın ortasında bir kapı aralık. Kapının önünde baban. Elinde gözlemeler, sırtında bir çanta. Postacı çantası.'],
      [N, 'Kapıda yaşlı bir kadın. Elinde sararmış bir kartpostal. Babana gösteriyor. 1991. Almanya’dan. Oğlundan. “Bunu sen getirmiştin” diyor.'],
      [N, 'Baban kartpostala bakıyor. Arkasını çeviriyor. El yazısını tanıyor. Pulu tanıyor. “Köln” diyor. “Yağmurlu bir salıydı.”'],
      [N, 'Kadın gülüyor. “Oğlum geçen ay döndü” diyor. “Emekli oldu. Şimdi içeride. Oy verecek. Sana.” İçeriden bir erkek sesi: “Anne, kim o?” Kadın: “Postacı!”'],
      [N, 'Baban sana dönüyor. Seni yeni görüyor. Gözlemelerden birini uzatıyor. Sıcak değil artık.'],
      ['tahsin', 'Kapı kapı dolaşıyorum. Seni arıyorum diye. Sonra unuttum seni aradığımı. Her kapı bir hikâye anlatıyor.'],
      [N, 'Kadın kapıyı kapatmadan önce kartpostalı babanın cebine sokuyor. “Sende dursun” diyor. “Sen getirdin. Sen götür.”']],
      next: 'e1d' },

    e1d: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Akşam. Rota Coffee’nin arka kapısı. Deniz kapıyı açıyor. Mutfak. Bir espresso makinesi, bir bulaşık yığını. Deniz önlüklü. Kendi kafesinde bulaşık yıkıyor.'],
      ['deniz', 'Elemanlarım istifa etti. Yatırımcı “maliyet” dedi. Ben de bulaşıkçıyım artık. Ve adayım. İkisi birden.'],
      [N, 'Ofisi anlatıyorsun. Maket. Palmiye. Kırk sekiz daire. Murat Bey’in telefonu. “Cevdet abi.”'],
      [N, 'Deniz bulaşığı bırakıyor. Ellerini önlüğüne siliyor. Duvara yaslanıyor. Neon tabelası kapalı. “Kuzguncuk’u Kuzguncuklulara.” Karanlıkta harfler gri.'],
      ['deniz', 'Bu kafenin parasını onlar verdi. Benim sloganımın altında onların rezidansı. Ben bir reklam panosuymuşum.'],
      [N, 'Deniz bir fincan uzatıyor. Kahve değil. Ihlamur. “Kafede ıhlamur satmıyoruz” diyor. “Ben kendime yapıyorum. Gece. Kimse görmeden.”']],
      next: 'e1f' },

    e1f: { set: 'kafe', mood: 'gergin', on: ['deniz'], lines: [
      [N, 'Arka kapıda bir gölge. Bir araba. Motoru çalışıyor. Kapı vuruluyor. İki kere. Kibar ama sert.'],
      [N, 'Deniz kapının camından bakıyor. Yüzü değişiyor. Fısıldıyor: “Murat’ın adamı. Lacivert takım. Her hafta gelir.”'],
      [N, 'Lacivert takım. Parlak ayakkabı. Kablosuz kulaklık. Seçim kurulunda Cevdet’in dosyasını taşıyan adam. Aynı adam.'],
      [N, 'Deniz sana espresso makinesinin arkasını gösteriyor. Dar bir boşluk. Bir çuval kahve çekirdeği, bir paspas, bir yer. Kapı bir daha vuruluyor.']],
      ipucu: 'Bir makinenin arkası, bir lacivert takım. Saklanırsan bir şey duyarsın; görünürsen biri seni hatırlar.',
      choices: [
        { t: 'Makinenin arkasına geç. Nefesini tut.', to: 'e1g', set: 'kafe_saklan', guven: { deniz: +1 } },
        { t: 'Saklanma. Ihlamurunu al, kapının yanında dur.', to: 'e1g', set: 'kafe_goster', guven: { oy: +1 } }] },

    e1g: { set: 'kafe', mood: 'gergin', on: ['deniz'], lines: [
      [N, 'Çuvalın üstüne çömeliyorsun. Kahve kokusu. Kapı açılıyor. Bir ses. “Deniz Hanım, Murat Bey yarın sizi bekliyor. Kampanya bütçesi konuşulacak. Seçimden sonra kira da konuşulacak.”', 'kafe_saklan'],
      [N, 'Deniz “Gelmeyeceğim” diyor. Ses gülüyor. “Gelirsiniz” diyor. “Kira bir konuşmadır.” Kapı kapanıyor. Paspas burnunda. Hapşırmamak için yanağını ısırıyorsun.', 'kafe_saklan'],
      [N, 'Kapı açılıyor. Lacivert takım seni görüyor. Bir an. Sonra telefonunu kaldırıyor. Bir fotoğraf. Flaşlı. “Postacının çocuğu” diyor. “Murat Bey seni seviyor. Uygulama.”', 'kafe_goster'],
      [N, 'Adam Deniz’e bir zarf uzatıyor. “Yarın onda. Kampanya bütçesi.” Kapı kapanıyor. Deniz zarfı açmadan çöpe atıyor. Sonra çöpten alıp çekmeceye koyuyor. “Delil” diyor. “Belki.”', 'kafe_goster'],
      [N, 'Araba uzaklaşıyor. Deniz kapıya yaslanıyor. Ihlamur soğumuş. İkiniz aynı anda nefes veriyorsunuz.'],
      ['deniz', 'Git. Bostana git. Oğuz orada olur. Bu gece kimse yalnız kalmasın.']],
      next: 'e2' },

    e2: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Gece. Bostan. Tel örgünün deliği. Oğuz içeride. Bir fener, bir kazma, bir şişe çay.'],
      [N, 'Ona anlatıyorsun. Ofis. Maket. Palmiye. Kırk sekiz daire.'],
      [N, 'Oğuz bir şey demiyor. İncir ağacına yürüyor. Gövdesine elini koyuyor.'],
      ['oguz', 'Bu ağaç yüz yirmi yıllık. Bir Rum bahçıvan dikmiş. Adı Yorgo. Torunu hâlâ Atina’da, her yıl bir incir istiyor. Ben kargoyla gönderiyorum.'],
      [N, 'Fenerin ışığında toprağa çakılmış kazıklar. Turuncu. Ölçüm kazıkları. Yirmi tane. Biri incirin dibinde.'],
      [N, 'Oğuz o kazığı söküyor. Bir hamlede. Elinde tutuyor. Sonra sana uzatıyor.'],
      ['oguz', 'Bunu sök. Biri bunu söken ilk kişi olsun. Ben söktüm diye kimse yeniden çakmaz. Herkes söktü diye çakmazlar.'],
      [N, 'Kazıkları söküyorsunuz. Yirmi tane. Bir saat. Elleriniz toprak. Ay incirin üstünde.']],
      ipucu: 'Bir gece, bir bostan, bir marangoz. Oğuz’a ne kadar yaklaştığın, bu hikâyenin sonunda incirin altında kimin olacağını belirleyebilir.',
      choices: [
        { t: 'İncirin dibine otur. Oğuz’un yanına. Omzun omzuna.', to: 'e2b', set: 'gece_yakin', guven: { oguz: +2 } },
        { t: 'Kazıkları topla. “Yarın sabah bunları muhtarlığa götürelim.”', to: 'e2b', set: 'gece_dost', guven: { oguz: +1, oy: +1 } }] },

    e2b: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Oturuyorsun. Oğuz da. Omzun omzunda. Toprak kokusu. Oğuz bir şey söylemiyor. Bir incir yaprağı düşüyor. Oğuz alıyor, sana veriyor. “Hediye” diyor. “Bir yaprak. Pahalı bir şey değil.”', 'gece_yakin'],
      ['oguz', 'Çocukken incirin arkasına saklanırdın. Ben hep seni bulurdum. Bunu kimseye söylemedim. Hep ilk seni arardım.', 'gece_yakin'],
      [N, 'Kazıkları bir çuvala dolduruyorsun. Oğuz gülüyor. “Muhtarlığa mı?” diyor. “Cevdet’in masasına mı? İyi fikir. Kazık kazığa.”', 'gece_dost'],
      [N, 'Telefonun titriyor. Deniz. “Ofise gittin mi? Bir şey buldun mu? Bu gece uyuyamıyorum.”'],
      [N, 'Oğuz ekrana bakıyor. Deniz’in adını görüyor. Bir şey demiyor. Kazmasını alıyor.']],
      next: 'e2c' },

    e2c: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Bir motor sesi. Farlar kapalı. Tel örgünün öbür tarafında iki gölge. Bir fener yanıyor. Oğuz kendi fenerini söndürüyor. Bir hamlede.'],
      [N, 'Oğuz seni kolundan çekiyor. İncirin arkası. Yirmi beş yıl sonra yine incirin arkasındasın. Saklambaç. Bu sefer gerçek.'],
      [N, 'Gölgeler deliğe geliyor. Biri fısıldıyor: “Kazıklar nerede?” Öteki: “Sökmüşler.” Birincisi küfrediyor. “Murat Bey bunu duymasın.”'],
      [N, 'Bir şıkırtı. Kehribar. Tespih. Gölgelerden biri tespih çekiyor. Sinirli, hızlı. Bir tane eksik. Ritim aksıyor.'],
      [N, 'Ağacın dalında bir çift göz. Yeşil. Bülbül. Tasmasında kırmızı ışık. Yanıp sönüyor. Gölgeler kırmızı ışığı görüyor. “Kamera!” diye fısıldıyor biri.', 'kamera_al'],
      [N, 'Ağacın dalında bir çift göz. Yeşil. Bülbül. Bir dal kırılıyor altında. Çıt. Gölgeler irkiliyor. “Kim var?”', 'kamera_birak'],
      [N, 'Fener sönüyor. Ayak sesleri. Araba farsız gidiyor. Oğuz nefesini bırakıyor. Sen de. Bülbül ağaçtan iniyor. Kuyruğu dik. Sanki bir iş bitirmiş.'],
      ['oguz', 'Hâlâ incirin arkasına saklanıyorsun. Hâlâ bulunuyorsun. Ama bu sefer bulan ben değildim. Az kalsın.']],
      next: 'e2x' },

    e2x: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Gece iki. Bostandan eve yürüyorsun. Ellerin toprak. Montun yırtık. Bir çuval kazık sırtında.', 'gece_dost'],
      [N, 'Gece iki. Bostandan eve yürüyorsun. Ellerin toprak. Avucunda bir incir yaprağı.', 'gece_yakin'],
      [N, 'Köşede bir polis aracı. Yavaşlıyor. Cam iniyor. İki polis. Biri genç, biri değil. Ellerine bakıyorlar. Sonra yüzüne.'],
      [N, 'Yaşlı polis soruyor: “Bu saatte toprak ellerle nereden geliyorsunuz?” Bostan diyorsun. “Bostan yasak” diyor polis. “Tel örgü var.”'],
      [N, 'Genç polis telefonuna bakıyor. Bir video. Balkon, kepçe. “Kepçe amcanın çocuğu değil mi bu?” diyor. Yaşlı polis bakıyor. Gülümsüyor. “Babana söyle” diyor. “Ben de oy veriyorum ona. Kırk yıl önce bana bir kartpostal getirmişti. Annemden. Askerdeydim.”'],
      [N, 'Polis aracı gidiyor. Yaşlı polis camdan sesleniyor: “Ellerini yıka! Seçim zamanı toprak kötü görünür!”']],
      next: 'e2y' },

    e2y: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Caminin avlusu. Bir çeşme. Bir lamba. Ellerini yıkıyorsun. Toprak suya karışıyor, kahverengi bir iz bırakıp gidiyor.'],
      [N, 'Avlunun kapısında imam. Elinde bir kap mama. Kedilere getirmiş. Gece ikide. Sana bir kalıp sabun uzatıyor. Zeytinyağlı.'],
      [N, 'İmam bir şey sormuyor. Ellerine bakıyor. Sonra bostanın olduğu tarafa. Başını sallıyor. “Kiliseden peder de soruyordu” diyor. “Bostan ne olacak diye. İkimiz de dua ediyoruz. Ayrı ayrı. Aynı şey için.”'],
      [N, 'Kediler kiliseden camiye doğru geliyor. Mama kabını görüyorlar. İmam kabı bırakıyor. Kediler mezhep tanımadan yiyor.']],
      next: 'e3' },

    e3: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Gece ikide eve giriyorsun. Ellerin toprak. Mutfağın ışığı yanık. Baban masada. Defteri açık. Gözlüğü burnunda.'],
      ['tahsin', 'Neredeydin? Bostanda mı? Ellerin toprak.'],
      [N, 'Babana bakıyorsun. Altmış dört yaşında. Bir hafta önce balkondan bağırdı. Şimdi bir rezidansla, bir müteahhitle, bir on sekiz yıllık muhtarla yarışıyor. Bilmeden.'],
      [N, 'Baban cebinden bir kartpostal çıkarıyor. Köln, 1991. Defterin arasına koyuyor. Sayfayı buluyor. Tarih aynı. Kendi el yazısı: “Teslim edildi. Annesi ağladı.”'],
      [N, 'Defterin kenarında o zarf. Tapu Müdürlüğü. Hâlâ açılmamış.']],
      ipucu: 'Babana her şeyi anlatmak onu bir savaşa sokar. Anlatmamak onu bir savaşın ortasında yalnız bırakır.',
      choices: [
        { t: 'Anlat. Maketi, planı, kazıkları, palmiyeyi.', to: 'e3c', set: 'baba_bilsin', guven: { baba: +2 } },
        { t: '“Oğuz’a yardım ettim, domates dikiyoruz.” Yat.', to: 'e3c', set: 'baba_bilmesin' }] },

    e3c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      [N, 'Mutfağın kapısında annen. Gecelikli. Saçı açık. Elinde iki bardak. Ihlamur. Kokusundan belli.'],
      ['nuran', 'Gece ikide ne fısıldaşıyorsunuz? Bütün ev duyuyor. Duvarlar bu evde kâğıttan.'],
      [N, 'Annen bardakları masaya koyuyor. Birini sana, birini babana. Kendine yok. Kendi bardağını hiç koymaz.'],
      [N, 'Annen ellerine bakıyor. Toprak izi tırnaklarında kalmış. Bir şey demiyor. Önlüğünün cebinden bir mendil çıkarıp uzatıyor.'],
      ['nuran', 'Cevdet’in annesini tanırdım. Sivas’tan gelirdi her yaz. Oğluna “kimsenin hakkını yeme” derdi. Kapıda. Ben duydum.'],
      [N, 'Annen kapıdan çıkarken duruyor. Arkasını dönmeden söylüyor: “Ne yapacaksanız sabah yapın. Gece verilen karar sabah pişman eder.”']],
      next: 'e3b' },

    e3b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin'], son: true, lines: [
      [N, 'Anlatıyorsun. Baban dinliyor. Gözlüğünü çıkarıyor. Siliyor. Takıyor. Bitince bir süre konuşmuyor.', 'baba_bilsin'],
      ['tahsin', 'Kırk sekiz daire. Palmiye. Bostanda. Otuz sekiz yıl o bostanın önünden geçtim. Her sabah bir incir koparırdım. Kimse kızmazdı. Yorgo’nun torunu bana kart atardı, Atina’dan.', 'baba_bilsin'],
      [N, 'Baban zarfa bakıyor. Tapu Müdürlüğü. Eli uzanıyor. Duruyor. Bir postacı başkasının zarfını açmaz. Otuz sekiz yıl açmadı.', 'baba_bilsin'],
      [N, 'Baban başını sallıyor. “Domates iyi” diyor. “Oğuz iyi çocuk.” Defterini kapatıyor. Ama zarfı defterin dışında bırakıyor. Masanın üstünde. Bir gece boyu.', 'baba_bilmesin'],
      [N, 'Yatağına uzanıyorsun. Tavanda bir çatlak. Çocukken bir haritaya benzetirdin. Şimdi bir tel örgüye benziyor.'],
      [N, 'Telefon. Semih. Gece üçte. “Abi bak.” Bir ekran görüntüsü. Seçmen listesi. İnternette yayınlanmış. Bakkalın adresi: Kuzguncuk, Cevdet Market, üst kat. Kayıtlı seçmen: kırk bir kişi.'],
      [N, 'Semih: “Bakkalın üstünde bir oda var. Ben bilirim, depo. Kırk bir kişi bir depoda mı yaşıyor?”']],
      gelecek: 'Kırk bir hayalet: bir bakkalın deposunda yaşayan kırk bir seçmen, bir postacının kapı kapı defteri ve itiraz için sadece üç günlük bir süre.' }
  }
};
