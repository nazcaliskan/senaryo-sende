import { N } from '../_ortak.js';

// Telve Yalan Söylemez · 1. sezon · Bölüm 3: "Perde Açılırken"
// SEZON UZATMASI: Son karar ve sonlar 10. bölüme taşındı. c8 artık `son: true`: Lâl Hanım gümüş cezvesiyle gelir,
// termosu soğutur, Gümüş Fincan Gazinosu'nun kartını bırakır; Ece telefonda "Kamyonet gelmeyecek. Ben bir şey yaptım."
// Sonlar (e1-e6) artık bolum10.js'te ve index.js'teki `sonlar` sözlüğünde.
// YENİ KARAKTER: lal (Lâl Hanım, gümüş cezvenin bekçisi) bu bölümün cast'ında.
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: sabah anneannenin son kuralı -> okul yolu (plan ve Kaan) -> okul bahçesinde "ben" diyemeyen Defne ->
// kulis, Ece'yle son konuşma -> gösteri başlar, Defne'nin dileği salonu ele geçirir -> gösteriyi durdurma bulmacası
// ("gösteride" kelimesi) -> karanlık kuliste kese ve termos -> yeşil kapıda Saniye ile Nermin -> Lâl Hanım gelir (son: true).
// Kural (bu bölümde açılır): cezvede pişen kahve soğuyana kadar cezvenindir. Kurumuş bir dilek, iki ikiz fincan
// aynı cezvenin kahvesiyle doldurulup dileğin kelimeleri söylenerek aynı anda ters çevrilince çözülür ve bedelini geri verir.
//
// Sonlar: mini dizi sürümünde bu bölümdeydi; şimdi 10. bölümde (bolum10.js), aynı kimlik, ad, ödül ve türle.
//
// YENİ MEKÂN GEREKİYOR: okul — kulis, sigorta panosu, ışık kabini, projeksiyon perdesi. Şimdilik salon 'gazino', okul bahçesi 'bahce'.
// Karakterler: nermin bu bölümün cast'ında (2. bölümdekiyle aynı).
//
// Önceki bölümlerden okunan bayraklar: dilek_ses, pencere, anne_ayar, tasinma_acik, ece_biliyor, foto_sende, kaan_pesinde, duet,
// hepsini_yazdi (1. bölüm); olmaz, sahte_cezve, nermin_sozu, ceket, kaan_neden, anne_kelime, anneye_kizdi, sarildi, defne_takas,
// ece_kalkan, sustu, dilek_titreme, dilek_korku, dileksiz, defneye_yazdi, izi_sildi, kaana_gosterdi, geri_aldi, kabin,
// nermine_soz, bulusma_fikri, kaan_sorgu, anneye_anlatti, kaana_yazdi, eceye_yazdi (2. bölüm).
// Bu bölümün bayrakları: anne_geliyor / tek_basina, kaanla_plan / eceyle_plan / yalniz_plan, kahve_sozu / boncuk / flort_kacti,
// defne_ben / dolap, ece_her_sey / ece_habersiz / gitme_dedi, isik_kesti / yazi_perdede / alarm, zorla / defne_ortak / kaanla_aldi,
// fincan_bizde, ozur_yazi / ozur_sen / kapi_sustu, ve son kararın bayrakları (son_*).

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] }
};

export const bolum3 = {
  start: 'f3soguk',
  onceki: [
    ['Defne cezveni ve fincanını aldı. Gösteride herkes yalnızca onu dinleyecek.'],
    ['Nermin Hanım’a onu bahçeden çıkaracağına söz verdin.', 'nermine_soz'],
    ['Anneannen elli yıldır söyleyemediği kelimeyi sonunda söyledi: özür.', 'anne_kelime'],
    ['Ece’nin sesi için “hiç titremesin” dedin. Ses titremedi. Hiç.', 'dilek_titreme'],
    ['Ece’ye büyü yapmadın: “Senin sesine büyü lazım değil.”', 'dileksiz'],
    ['Gece Kaan’a yazdın: “Cezve gitti. Defne.”', 'kaana_yazdi']],
  gorevler: [
    { id: 'f3_perde', ad: 'Perde açılırken', alt: 'Cezve Defne’de, gösteri yedide, kamyonet sabah. Bir gün, bir dilek, iki fincan.',
      adimlar: [{ id: 'plan', ad: 'Biriyle plan kur' }, { id: 'defne', ad: 'Defne’nin kaybını bul' }, { id: 'ece', ad: 'Ece’ye bir söz ver' },
        { id: 'program', ad: 'Gösterinin programını hatırla' }, { id: 'perde', ad: 'Perde arkasında yol bul' }, { id: 'kese', ad: 'Keseyi geri al' }], gerek: 4,
      odul: { guven: { ece: +1 }, not: 'Ece bunu beğendi · ipucu: bir dilek, kendi kelimelerinin sınırında biter.' } }],
  nodes: {
    f3soguk: { set: 'gazino', mood: 'gergin', soguk: true, lines: [
      [N, 'Saat yedi. Salon tıklım tıklım. Perde açılıyor ve yüzlerce kişi aynı anda susuyor.'],
      [N, 'Herkes aynı yöne, tek bir kıza bakıyor. Kimse başka bir şey duymuyor. Kimse başka bir şey duyamıyor.'],
      [N, 'Sahnenin kenarında bir termos. İçinde kahve, hâlâ sıcak.'],
      [N, 'On iki saat önce kese yastığının yanında bomboştu. Sen de tavana bakıyordun.']],
      next: 'c1' },

    // Uzun, karşılıklı konuşma: saat beşte yokuşta Ece ve annesinin elbisesi.
    f3ece: { set: 'sokak', mood: 'normal', on: ['ece'], tepki: [
      { satir: 3, secenekler: [{ t: 'Sana yakışır.', y: 1, cevap: 'Yakışır. Büyük ama yakışır. Annem de öyle dedi.' }, { t: '(elbiseye bak)', y: 0 }, { t: 'Gerçekten büyük.', y: -1, ifade: 'kizgin', cevap: 'Biliyorum! Söyleme.' }] },
      { satir: 9, secenekler: [{ t: 'Bakmam.', y: 1, cevap: 'Bakarsın. Biliyorum bakarsın.' }, { t: '(sus)', y: 0 }, { t: 'Ağlarsan ağla.', y: -1, cevap: 'Kolaysa sen ağla. Sahnede.' }] }],
      lines: [
      [N, 'Yokuşun ortasında Ece. Elinde askıda lacivert bir elbise, naylonu rüzgârda şişiyor.'],
      ['ece', 'Annemin. On yedi yaşındayken giymiş. Bana büyük. Çengelli iğneyle toplayacağım, kimse görmeyecek.'],
      [N, '“Ben görürüm” diyorsun.'],
      ['ece', 'Sen görürsün. Sen her şeyi görürsün zaten. Bu ara biraz fazla görüyorsun.'],
      [N, 'Naylonun içinden elbisenin yakası görünüyor. Bir düğmesi eksik.'],
      ['ece', 'Sabah kamyonet geliyor. Annem kolileri numaralamış. Benim odam yedi numara. Ben de yedi numarayım artık.'],
      [N, '“Deniz gören oda” diyorsun.'],
      ['ece', 'Deniz gören oda. Herkes bunu söylüyor, sanki deniz bir arkadaşmış.'],
      [N, 'Yokuştan bir kamyonet iniyor, ikiniz de duvara yapışıyorsunuz. Ece kamyonetin arkasından uzun uzun bakıyor.'],
      ['ece', 'Gösteride bana bakma. Bakarsan ağlarım. Ağlarsam sesim çatlar.'],
      [N, 'Naylon yüzüne yapışıyor, Ece üfleyerek itiyor. Gülüyorsunuz, ikiniz birden, gereksiz yere uzun.'],
      ['ece', 'Söz ver. Bakmayacaksın. Bu ara herkese evet diyorsun. Bana da de.']],
      ipucu: 'Ece senden bir söz istiyor. Bu akşam salonda nereye bakacağın, ikinizin son gecesini değiştirir.',
      choices: [
        { t: '“Söz. Bakmayacağım. Gözlerimi kapatırım.”', to: 'f3ece2', set: 'f3_ece_soz', adim: 'f3_perde.ece' },
        { t: '“Olmaz. Bakacağım. En önden bakacağım.”', to: 'f3ece2', set: 'f3_ece_bak', guven: { ece: +1 } },
        { t: '“Dur. Bir düğmen eksik. Benimkini al.”', to: 'f3ece2', set: 'f3_ece_dugme', adim: 'f3_perde.ece', guven: { ece: +1 } }] },

    f3ece2: { set: 'sokak', mood: 'normal', on: ['ece'], lines: [
      ['ece', 'Gözlerini kapatırsan ben de kapatırım. İkimiz de karanlıkta. Tamam. Anlaştık.', 'f3_ece_soz'],
      ['ece', 'Olmaz mı? Sen hayır diyemiyorsun ama olmaz diyorsun. Hile bu. Ama tamam. Bak.', 'f3_ece_bak'],
      [N, 'Ece burnunu çekiyor ve elbisenin askısını daha sıkı tutuyor.', 'f3_ece_bak'],
      [N, 'Ceketinin düğmesini koparıp avucuna koyuyorsun. Ece düğmeye bakıyor, sonra sana. Sesi çıkmıyor.', 'f3_ece_dugme'],
      ['ece', 'Senin düğmen benim elbisemde. İzmir’e de gider bu. Biliyorsun değil mi?', 'f3_ece_dugme'],
      [N, 'Ece yokuşun yukarısına, okula doğru yürüyor. Elbise arkasında bir bayrak gibi dalgalanıyor.']],
      next: 'c3c' },

    // Mini oyun (sıra): perde açılmadan Defne’nin programı.
    f3sira: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Yedi’ye on var. Defne’nin programını genel provada gördün. Gösteriyi durdurmak için önce sırasını bilmelisin.']],
      ipucu: 'Genel provayı hatırla. Önce kim çıktı, en son ne geldi?',
      oyun: { tur: 'sira', soru: 'Gösterinin programı. Sırayla.', hata: 2, kartlar: ['Koro', 'Kolunda yazılı bir şiir', 'Repliğin unutulduğu skeç', 'Kapanış şarkısı'],
        sonucMetni: { dogru: 'Koro, şiir, skeç, kapanış. Defne’nin programı kafanda. Şimdi nerede bozulacağını biliyorsun.', yanlis: 'Program kafanda karışıyor. Neyse ki perde arkasında bir kopyası asılı.' } },
      choices: [
        { t: 'Programı hatırladın.', to: 'c4a', sonuc: 'dogru', adim: 'f3_perde.program' },
        { t: 'Programa duvardan baktın.', to: 'c4a' }] },

    // Mini oyun (ara): perde arkasında gösteriyi durdurmanın yolları.
    f3ara: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Perde arkasında üç dakikan var. Defne’nin dileği gösteride geçerli. Gösteriyi durdurmanın bir yolu olmalı.']],
      ipucu: 'Bir gösteriyi ne durdurur? Işık, yazı, bir zil. Perde arkasında hepsi bir yerde duruyor.',
      oyun: { tur: 'ara', soru: 'Perde arkasında gösteriyi ne durdurabilir?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'duvar', ad: 'Kadife duvar', t: 'Kadife duvarın dibinde paslı bir kapak: sigorta panosu. Üstünde “dokunmayın” yazıyor. Kalın harflerle.' },
          { yer: 'mum', ad: 'Masadaki mum', t: 'Mumun yanında projeksiyonun bilgisayarı. Ekran açık, şifresiz. Perdeye ne yazılsa salon görür.' },
          { yer: 'sandalye', ad: 'Sandalye', t: 'Sandalyenin arkasından koridor görünüyor. Duvarda kırmızı bir yangın alarmı, camı ince.' },
          { yer: 'ortu', ad: 'Masa örtüsü', bos: true, t: 'Örtünün üstünde karton ayın gümüş boyası. Kurumamış. Parmağın gümüş oluyor.' },
          { yer: 'ayak', ad: 'Masanın ayağı', bos: true, t: 'Masanın ayağında o eski sakız. Bu okulda bazı şeyler hiç değişmiyor.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede biri tebeşirle bir çarpı çizmiş. Sunucunun duracağı yer. Defne’nin yeri.' }],
        sonucMetni: { tamam: 'Bir şalter, bir perde, bir alarm. Üç yol, tek gece. Hangisini seçeceksin?', eksik: 'Salonun ışıkları kararıyor. Perde açılmak üzere.' } },
      choices: [
        { t: 'Perde arkasında yol buldun.', to: 'c5', sonuc: 'tamam', adim: 'f3_perde.perde' },
        { t: 'Perdenin arkasından salona baktın.', to: 'c5' }] },

    c1: { set: 'oda', bolum: 'Bölüm 3 · Perde Açılırken', mood: 'safak', on: ['anne'], lines: [
      [N, 'Gösteri günü. Sabah. Kese yastığının yanında bomboş, ağzı açık. Cezve yok, çünkü Defne aldı. Bütün gece keseye bakmışsın, bakınca dolacakmış gibi.'],
      [N, 'Rüyanda bir fincan gördün, içinde telve değil bir yokuş vardı. Yokuşun sonunda iki kız. Biri el sallıyordu. Hangisi, göremeden uyandın. Rüyalar da en heyecanlı yerde reklama giriyor.'],
      [N, 'Mutfakta çaydanlık ötüyor. Anneannen masada, önünde dokuz zeytin çekirdeği. Ama bu sabah dizmemiş, avucunda sıkıyor.'],
      [N, 'Dün gece kapısını çalıp her şeyi anlattın, anneannen sabaha kadar uyumamış. Gözlüğünün camları ilk kez kirli. Bu evde bundan büyük kriz işareti olmaz.', 'anneye_anlatti'],
      [N, 'Dün gece Kaan’a yazmıştın ve sabaha karşı cevabı geldi: “Babaannem bütün gece pencerede oturdu. Kapıyı kilitledi, anahtarı bana verdi. Defne’ye gitmeyeyim diye.”', 'kaana_yazdi'],
      [N, 'Dün gece Ece geldi ve sabaha kadar kaldı, mutfak masasında uyuyakaldı. Gidince yanağında masa örtüsünün deseni vardı. Gülmedin, gülemedin, ama aklının bir köşesine yazdın.', 'eceye_yazdi'],
      ['anne', 'Gel otur. Dinle. Elli yıldır kimseye söylemediğim bir kural var. Annemden duydum, hiç işime yaramadı. Belki sana yarar.'],
      ['anne', 'Kurumuş bir dilek ters çevirmekle dönmez. Ama iki ikiz fincan aynı cezvenin kahvesiyle doldurulur da dileğin kelimeleri söylenerek aynı anda ters çevrilirse, çözülür. Bedelini de geri verir.'],
      [N, 'Anneannen bunu söylerken sesi bir öğretmen gibi, kural sayar gibi çıkıyor. Ama elleri avucundaki dokuz küçük taş gibi çekirdekleri sıkıyor.'],
      ['anne', 'Elli yıldır bir fincanım vardı, bir de cezvem. İkinci fincan hep yokuşun sonundaydı. Şimdi üçü de aynı evde. Bir başkasının evinde.'],
      [N, 'Anneannen çekirdeklerden birini masaya bırakıyor, sonra bir tane daha, ve dokuzunu da sıraya diziyor. Bu sefer elleri titremiyor.'],
      ['anne', 'Özür. Bulmuştun. Elli yıldır ağzımın ucunda duruyor. Bir fincan döner de geri gelirse, ilk kime söyleyeceğimi biliyorum.', 'anne_kelime'],
      ['anne', 'Kızgınlığın geçti mi? Geçmesin. Biraz kal kızgın. Bana iyi geliyor. Elli yıldır kimse bana kızmadı.', 'anneye_kizdi'],
      [N, 'Anneannen hırkasının cebinden dün gece sarıldığında omzuna düşen saç tokasını çıkarıp “Unuttun” diyor. Unutmamıştın. Bırakmıştın, ve anneannen bunu çok iyi biliyor.', 'sarildi'],
      [N, 'Ağzını açıyorsun ve kelimeler sıraya giriyor, ama hayır yine yok. Bir de bir ad yok, en sevdiğin adlardan biri. Yerlerinde iki boşluk var ve dilin ikisinin arasında gidip geliyor.', 'dilek_titreme'],
      [N, 'Ağzını açıyorsun ve kelimeler sıraya giriyor, ama hayır yine yok. Bir de bir ad eksik, en sevdiğin adlardan biri. Dilin iki boşluğun arasında, kaybolmuş bir turist gibi gidip geliyor.', 'dilek_korku'],
      [N, 'Nurhan Hoca bütün okula yazmış: “Gösteri bu akşam yedide. Herkes yerinde olsun.” Altında sadece sana: “Cuma sınavını unutma.” Kıyamet kopsa sınavı ertelemez bu kadın.', 'hepsini_yazdi'],
      [N, 'Pencereden yokuşun sonuna, yeşil kapıya bakıyorsun. Anneannen de bakıyor. İkiniz aynı yere bakıp aynı şeyi düşünüyorsunuz: bu akşam.']],
      ipucu: 'Anneanneni bu akşama çağırırsan elli yıllık bir kapıyı aralarsın. Onu evde bırakırsan yükü yalnız taşırsın.',
      choices: [
        { t: 'Anneannenin elini tut: “Bu akşam benimle gel. Nermin Hanım’ın kapısına.”', to: 'c1b', set: 'anne_geliyor', guven: { anne: +1 }, toast: 'Anneannen gözlüğünü sildi.' },
        { t: 'Kalk: “Bunu ben çözeceğim anneanne. Sen evde kal.”', to: 'c1b', set: 'tek_basina', guven: { anne: -1 } }] },

    c1b: { set: 'oda', mood: 'safak', on: ['anne'], lines: [
      [N, 'Anneannen elini çekmiyor. Uzun süre öyle kalıyor, sonra kısa ve tek bir kez başını sallıyor.', 'anne_geliyor'],
      ['anne', 'Elli yıldır o yokuştan inmedim. Aşağıdaki fırına bile karşı kaldırımdan giderim. Bu akşam ineceğim. Ama koluma girersen.', 'anne_geliyor'],
      [N, 'Anneannen itiraz etmiyor ve bu, itiraz etmesinden daha ağır geliyor. Çekirdekleri tek tek tabağa geri koyuyor.', 'tek_basina'],
      ['anne', 'Peki kuzum. Ben de elli yıl önce kimseye sormadım. Bak ne oldu. Ama sen benden akıllısın. Belki senin yalnızlığın benimkine benzemez.', 'tek_basina'],
      [N, 'Yokuşa güneş vuruyor. Simitçi tezgâhını açıyor, bakkal kepengi kaldırıyor. Gösteri günü her gün gibi başlıyor. Senin cezven çalındı diye dünya simit fiyatını değiştirmiyor.'],
      [N, 'Kapıdan çıkarken anneannen arkandan sesleniyor: “Kuzum. Defne o termosu boşuna taşımıyor. Cezvede pişen kahve soğuyana kadar cezvenindir.”'],
      [N, 'Sonra daha alçak bir sesle bir şey daha ekliyor: “Bir fincan, bir dilek, kuzum. Termosta ne kadar kahve varsa o kadar dilek. Sabah bir fincan pişirdiyse, bir dilek kaldı demektir.”'],
      [N, 'Ayakkabını giyerken durup düşünüyorsun: Defne’nin termosu, bahçedeki bank, fincana dökülen kahve. İlk günden beri gözünün önündeydi ve sen onu sıradan bir kahve merakı sanmıştın.']],
      next: 'c2' },

    c2: { set: 'sokak', bolum: 'Sabah · Okul yolu', on: ['kaan', 'ece'], lines: [
      [N, 'Eczanenin önünde iki kişi: atkısı burnunda Ece, saçı yine aynasız taranmış Kaan. Arada bir metre. Seni görünce ikisi aynı anda doğruluyor. Sen gelmeden birbirlerine diyecek pek bir şey bulamamışlar belli.'],
      [N, 'Kaan elini kaldırıyor. Bileğinde boncuk yok, yerinde yalnızca ince bir iz kalmış.'],
      ['kaan', 'Babaanneme verdim. Bu gece kapıda dursun diye. Bir de, uğur getirsin diye. Ben uğura inanmam ama o inanır.'],
      [N, 'Kaan’ın ceketinin cebinde senin üşüdüğün gece hışırdayan nane şekerleri var. Birini çıkarıp hiçbir şey sormadan sana uzatıyor.', 'ceket'],
      [N, 'Kaan sana bakarken bir şeyi tartıyor. Dün akşam bahçe kapısında sorduğun soru aranızda duruyor. Gözlerini kaçırmıyor, ama yaklaşmıyor da.', 'kaan_sorgu'],
      [N, 'Alüminyum cezve hâlâ mutfakta ve Kaan’a hiçbir şey vermedin. Kaan bunu biliyor mu? Biliyor. Gözlerinden anlıyorsun, sadece hiçbir şey demiyor.', 'sahte_cezve'],
      [N, 'Ece’nin elinde iki simit var ve birini her sabahki gibi sana uzatıyor. Bunun son sabah olduğunu ikiniz de söylemiyorsunuz. Simidin susamları parmaklarına yapışıyor.'],
      ['ece', 'Plan lazım. Defne’nin elinde cezve, iki fincan ve bir dilek var. Bizim elimizde bir nane şekeri.'],
      [N, 'Kaan cebinden katlanmış bir gösteri programı çıkarıyor. Defne’nin el yazısıyla dakikalar, saniyeler. Kapanış şarkısı yedi kırk ikide ve altı çizili, yanına küçük bir fincan çizilmiş.', 'kaana_yazdi'],
      [N, 'Ece’nin bakışı bir sana, bir Kaan’a gidip geliyor ve bir şey anlıyor. Gülümsemiyor, ama dudağının kenarı kıpırdıyor. Ece’nin dudağının kenarı her zaman ondan önce konuşur.'],
      [N, 'Yokuştan bir otobüs iniyor, üçünüz aynı anda bakıyorsunuz. Nermin Hanım’ın binemediği otobüsler. Ece’nin pazar sabahı binmeyeceği otobüsler.'],
      [N, 'Defne’nin dileği kelimesi kelimesine gösteride, yani akşam yedide başlayacak. On iki saatiniz var ve kimin yanında yürüyeceğine karar vermen gerekiyor.']],
      ipucu: 'Planı kiminle kurarsan, en zor anda elin onun elinde olur. Yalnız kurmak da bir plandır.',
      choices: [
        { t: 'Kaan’a dön: “Defne’yi en iyi sen tanıyorsun. Planı birlikte kuralım.”', to: 'c2b', set: 'kaanla_plan', adim: 'f3_perde.plan', guven: { kaan: +1 } },
        { t: 'Ece’nin koluna gir: “Sen ve ben. Her zamanki gibi.”', to: 'c2b', set: 'eceyle_plan', adim: 'f3_perde.plan', guven: { ece: +1 } },
        { t: 'İkisine de bak: “Önce ben Defne’yle konuşacağım. Yalnız.”', to: 'c2b', set: 'yalniz_plan', guven: { defne: +1 } }] },

    c2b: { set: 'sokak', on: ['kaan', 'ece'], lines: [
      ['kaan', 'Defne’nin bir alışkanlığı var. Her şeyi kronometreyle tutar. Gösteri programı onun için kutsal. Program bozulursa Defne de bozulur.', 'kaanla_plan'],
      [N, 'Kaan bunu söylerken defterinin arka sayfasına salonun bir çizimini yapıyor: sahne, kabin, kulis, sigorta panosu. Kalemi senin elinin hemen yanında duruyor.', 'kaanla_plan'],
      ['ece', 'Ben solo söyleyeceğim. Sen kuliste olacaksın. Defne sahnenin önünde. Arada on adım var. On adımda her şey olur.', 'eceyle_plan'],
      [N, 'Ece planı parmaklarıyla sayıyor, on parmak, her biri bir adım. Son parmağını senin avucuna koyuyor ve bırakmıyor.', 'eceyle_plan'],
      [N, 'Kaan bir şey diyecek gibi olup başını sallıyor, Ece kaşlarını kaldırıyor ama itiraz etmiyor. “Yalnız” diyorsun ve ikisi de bu kelimeyi hiç beğenmiyor.', 'yalniz_plan'],
      [N, 'Sokağın köşesinde simitçi tezgâhını kurmuş, bir tepsi simit ve bir demlik çay. Sizi görünce el sallıyor. Pazartesi ona da hayır diyemediğin için bir simit borcun var ve bunu hatırlayınca gülüyorsun.'],
      [N, 'Ece önden, biraz fazla hızlı yürüyerek okulun kapısına gidiyor. Yokuşun ortasında sen ve Kaan kalıyorsunuz. Aranızda bir metre değil, yarım metre var.'],
      ['kaan', 'Bir şey diyeceğim. Bu gece her şey biterse, ya da her şey başlarsa, ki hangisi bilmiyorum...'],
      [N, 'Cümlesi yarıda kalıyor. Boncuğun olmadığı bileğini ovuşturuyor. Eli ne yapacağını bilmiyor, sahibi de pek bilmiyor.']],
      ipucu: 'Kaan cümlesini sana bırakıyor. Tamamlarsan bir söz verirsin. Şakaya vurursan Ece’ye yetişirsin.',
      choices: [
        { t: 'Cümlesini tamamla: “Bu gece her şey bitince, benimle bir kahve iç. Büyüsüz.”', to: 'c3', set: 'kahve_sozu', guven: { kaan: +1 }, toast: 'Kaan’ın kulakları kızardı.' },
        { t: 'Cebindeki bağcık parçasını boş bileğine bağla, bir şey söyleme', to: 'c3', set: 'boncuk', guven: { kaan: +1 } },
        { t: 'Gül: “Önce hayatta kalalım.” Ve Ece’ye yetiş.', to: 'c3', set: 'flort_kacti', guven: { ece: +1 } }] },

    c3: { set: 'bahce', bolum: 'Öğle · Okul bahçesi', on: ['defne'], lines: [
      [N, 'Kaan’ın kulakları kızarıyor. “İçerim. Sade. Seninki orta. Anlaşamayacağız” diyor ve sesi yine bunun tam tersini söylüyor.', 'kahve_sozu'],
      [N, 'Ece’nin karton ayın önünde verdiği bağcık parçasını Kaan’ın boş bileğine bağlıyorsun. Kaan bağcığa bakıyor ve bir şey söylemiyor. Söylemesine gerek yok.', 'boncuk'],
      [N, 'Ece’ye yetişip koluna giriyorsun ve arkada Kaan’ın ayak sesleri yavaşlıyor. Ece kulağına fısıldıyor: “Sen kaçınca çok tatlı oluyorsun.”', 'flort_kacti'],
      [N, 'Öğle arasında Defne çınarın altındaki bankta oturmuyor, önünde ayakta, elinde termosuyla duruyor. Senin kesen omzunda asılı. Bordo kadifeyi görünce midende bir şey burkuluyor.'],
      [N, 'Bahçe bugün başka. Çınarın dallarında kâğıttan yıldızlar. Birini sen yaptın, hayır diyemediğin o pazartesiden kalma. Rüzgârda dönüp duruyor.'],
      [N, 'Ece’nin kâğıt uçağı hâlâ dalda, kimse indirmemiş. Kuyruğu yağmurdan biraz yumuşamış ama yerinde duruyor. Bu okulda en sağlam şey o uçak olabilir. Belki de bir gün müdür onu okulun maskotu ilan eder.'],
      [N, 'Defne’nin çevresinde gösteriyle ilgili bir şeyler soran birkaç öğrenci var. Defne cevap veriyor, ama çok tuhaf cevap veriyor.'],
      ['defne', 'Sunucu sizinle konuşan kişi. Program sizinle konuşan kişinin elinde. Saat yedide herkes yerinde olsun. Sizinle konuşan kişi geç kalanı sevmez.'],
      [N, 'Öğrenciler birbirine bakıyor, biri kıkırdıyor ve Defne’nin yüzü kızarıyor. Bir kelime için ağzını açıyor ama kelime gelmiyor. Elleriyle göğsünü gösteriyor, ben demek istiyor ve diyemiyor.'],
      [N, 'Dün gece telve kurudu: herkes yalnızca beni dinlesin. Fincan Defne’nin ağzından o gün en çok kullandığı kelimeyi aldı: ben.'],
      [N, 'Bir çocuk Defne’ye şakayla “Sen kimsin ya?” diye soruyor. Defne ağzını açıp kapatıyor, yeniden açıyor ve sonunda bir başkasından bahsediyormuş gibi “Gösterinin sunucusu” diyor.'],
      [N, 'Öğrenciler dağılıyor ve Defne yalnız kalıyor. Sana bakıyor ve gözlerinde ilk kez bir korku var. Kendi kendine bir yabancıya dönüşmenin korkusu.'],
      ['defne', 'Biliyorsun. Değil mi? Hayır diyemeyen biri, ben diyemeyen biriyle karşı karşıya. Ne komik. Bu kişi gülmüyor ama.'],
      [N, 'Telvede Defne’ye neden diye sormuştun, o da bir kere birinin bana bakmasını istiyorum diye cevap vermişti.', 'defneye_yazdi'],
      [N, 'Pazartesi bankta onun sorusuna fincanını verir misin diye bir soruyla cevap vermiştin. Defne bugün o soruyu hatırlıyor gibi. Gözü kesenin bağına gidiyor.', 'defne_takas'],
      [N, 'Pazartesi ona arkanı dönüp yürümüştün. Defne bugün de aynısını yapmanı bekliyor gibi, ayakları bir adım geride duruyor.', 'sustu']],
      ipucu: 'Defne’nin kaybettiği kelimeyi söylersen ona bir ayna tutarsın. Dolabını açarsan bir sır bulursun ama Defne’yi kaybedersin.',
      choices: [
        { t: 'Yumuşakça söyle: “Ben. Senden ben’i aldı. Biliyorum, çünkü benden de bir şey aldı.”', to: 'c3b', set: 'defne_ben', adim: 'f3_perde.defne', guven: { defne: +1 }, toast: 'Defne termosunu indirdi.' },
        { t: 'Ders zili çalınca Defne’nin dolabını aç, keseyi ara', to: 'c3b', set: 'dolap', guven: { defne: -1 } }] },

    c3b: { set: 'bahce', on: ['defne'], lines: [
      [N, 'Defne termosunu banka bırakıp iki elini dizlerine koyarak oturuyor ve bir süre konuşmuyor.', 'defne_ben'],
      ['defne', 'Bu kişi bunu fark etmedi. Bütün gün herkes “sen” dedi, bu kişi cevap veremedi. Bir insan kendine ne der, ben diyemeyince? Bilmiyorsun, değil mi.', 'defne_ben'],
      [N, 'Ben dedi, bir an. Ağzından kayıp çıktı ve Defne ikiniz de duymamış gibi yapıyor. Sonra fark edip eliyle ağzını kapatıyor ve gözleri doluyor, bir kere. Demek fincan bile her şeyi bilmiyor.', 'defne_ben'],
      [N, 'Defne bahçeye, yıldızlara, kendi bankına bakıyor. “Babaannem bu gece gelemez. Kapıdan çıkamaz. Bu kişi bunu bile bile diledi. Bütün salon baksın, bir o bakmasın. Ne garip.”', 'defne_ben'],
      ['defne', 'Akşam. Kulis. Bu kişi seni bekleyecek. Söz vermiyor. Ama bekleyecek.', 'defne_ben'],
      [N, 'Zil çalıyor ve koridor boşalıyor. Defne’nin dolabının kilidi kırık. Herkes bilir ama kimse dokunmaz. Kapağı açıyorsun ve kalbin kulaklarında atıyor.', 'dolap'],
      [N, 'Kese yok, termos yok. Ama kapağın içinde bir fotoğraf: bahçe kapısında Nermin Hanım ve tahta kaşığı mikrofon gibi tutan küçük bir kız. Nermin Hanım kıza değil, yokuşun başına bakıyor.', 'dolap'],
      [N, 'Fotoğrafın altında çocuk el yazısıyla “Bir gün bana da bakacak” yazıyor. Kapağı kapattığında Defne arkanda duruyor. Hiçbir şey demiyor ve bu sefer yüzü taş gibi.', 'dolap'],
      [N, 'Merdivenden inerken Defne’nin termosu banka hiç bırakmadığını fark ediyorsun. Yanından ayırmıyor, keseyi de. Peki fincanlar? Termosla birlikte sallanan çantasının içinde ince ince tıkırdıyorlar.'],
      [N, 'Öğleden sonra dersler rüya gibi geçiyor. Nurhan Hoca cuma sınavını hatırlatacak oluyor, yüzüne bakıp vazgeçiyor. O bile ara sıra merhamet ediyormuş.'],
      [N, 'Saat beş ve gösteriye iki saat var. Ayakların seni okuldan çıkarıp ne yapacağını bilmeden yokuş aşağı götürüyor. Bacakların bir karar vermiş, sana da sonradan haber verecekler herhâlde.']],
      next: 'f3ece' },

    c3c: { set: 'sokak', bolum: 'Saat beş · Yeşil kapı', on: ['nermin'], lines: [
      [N, 'Yeşil kapının önündesin. Limon ağacının gölgesi kapı çubuklarına vuruyor. Limon ve ıslak toprak kokusu. Bir de çok eski bir bekleyişin kokusu.'],
      [N, 'Nermin Hanım hasır sandalyede, kucağındaki örgünün şişleri hareketsiz oturuyor. Bileğinde iki mavi boncuk var. Biri eski, öteki bu sabah Kaan’ın bileğinden gelmiş.'],
      ['nermin', 'Geldin. Kaan söylemişti, gelir demişti. Ben gelmez demiştim. İkimizden biri hep yanılıyor.'],
      [N, 'Sözünü hatırlıyor, bahçeden çıkaracağım demiştin. Nermin Hanım örgüsünü yere bırakıp bu sözü bir şal gibi omzuna alıyor.', 'nermine_soz'],
      [N, 'Yüz yüze demiştin. Nermin Hanım saçını taramış, topuzunu yeni bir tokayla tutturmuş, bir randevuya hazırlanır gibi. Elli yıl geç kalmış bir randevuya.', 'bulusma_fikri'],
      [N, 'Dün akşam Kaan’ı sorguladığını hatırlıyor ve bir kaşını kaldırıyor. “Torunum bütün gece odasında defterine bir şey çizdi. Sabah gördüm. Hep aynı şey. Bir fincan ve bir yüz. Yüz senin.”', 'kaan_sorgu'],
      [N, 'Kaan’a olmaz dediğini biliyor ve gülüyor. “Saniye de böyle derdi. Hayır demez, olmaz derdi. Aynı inat.” Bu ailede inat, cezveden bile daha eski bir miras.', 'olmaz'],
      [N, 'Mutfaktaki alüminyum cezveyi biliyor, Kaan anlatmış, ama kızmıyor. “İyi ettin. Sahibi olmayan bir eşyayı kimseye verme. Ben de çok istedim, kimse vermedi.”', 'sahte_cezve'],
      ['nermin', 'O gösteri gecesi Saniye kulisteydi. Ben sahnenin önündeydim. Bavulum yanımda. Trene yetişemeyeceğimi o an anladım. Kapıyı açtım, dışarı çıkamadım. Kapı açıktı ama ben çıkamıyordum.'],
      ['nermin', 'Fincanımı ona fırlattım. Fincan döndü, geri geldi. O zaman anladım, artık bu fincan da kaçamıyordu. İkimiz aynı şeyin esiriydik.'],
      [N, 'Nermin Hanım parmağıyla bahçe kapısının önündeki, toprakta kendi kendine oluşmuş, her sabah durduğu yerdeki beyaz çizgiyi gösteriyor.'],
      [N, 'Bahçenin bir köşesinde, kablosu duvara sarılı eski bir radyo duruyor, kapalı. Nermin Hanım onun hiç açılmadığını söylüyor: “O şarkı orada da çalar. Açmasam da.”'],
      ['nermin', 'Bu gece bu çizginin üstünde bekleyeceğim. Saat kaçta olursa. Ben beklemeyi bilirim.'],
      [N, 'Sokağın başından okul zilinin sesi geliyor, gösteri için son çağrı. Nermin Hanım örgüsünü yeniden alıyor ve şişler bu kez hareket ediyor.']],
      next: 'c4' },

    c4: { set: 'gazino', bolum: 'Kulis · Gösteriden önce', on: ['ece'], lines: [
      [N, 'Kulisteki aynanın etrafındaki ampullerin bu sefer hepsi yanıyor. Biri değiştirmiş. Ece aynanın önünde saçını tutturmaya çalışıyor ve tokası üç kez düşüyor, toka da en az Ece kadar heyecanlı.'],
      [N, 'Ece’nin üstünde annesinin gençliğinden kalma, biraz büyük lacivert bir elbise. Belini çengelli iğneyle toplamış, iğne görünmesin diye ceketini üstüne almış.'],
      ['ece', 'Gösteriden sonra hiçbir şey söyleme bana. Ne güzeldi, ne kötüydü, hiçbir şey. Sabah kamyonet geliyor. Ben arkama bakmadan bineceğim. Bakarsam binmem.'],
      [N, 'Ece dün gece sizin mutfak masanızda uyuyakaldı ve bu sabah kalkınca yalnızca “Hazırım” dedi. Hazır değil. Aynadaki yüzü bunu açıkça söylüyor.', 'eceye_yazdi'],
      [N, 'Ece’nin adını söylemek istiyorsun ama yerinde bir boşluk var. Ece aynadan sana bakıp “Bana neden adımla seslenmiyorsun iki gündür?” diye soruyor ve cevap veremiyorsun.', 'dilek_titreme'],
      [N, 'Ece’nin adını söylemek istiyorsun ama yerinde bir boşluk var. Ece aynadan sana bakıp gülerek “Adımı mı unuttun?” diyor. Gülüşü yarıda kalıyor.', 'dilek_korku'],
      [N, 'Ece’nin dünyanın en güzel sesi hâlâ boğazında. Sabah çay demlerken mırıldanmış ve mutfak penceresi çatlamış. Bunu gülerek anlatıyor, ama gözleri gülmüyor.', 'dilek_ses'],
      [N, 'Ece seçmede yarıda bıraktığı şarkıyı bu gece yedek solist olarak, koronun içinden, tek bir kıtada söyleyecek. Bir kıta, ama ona koca bir şarkı gibi geliyor.', 'kaan_pesinde'],
      [N, 'Kulisin köşesinde, karton ayın arkasında biri gösteri için çay demlemiş. Ocağın üstündeki demlik tıkırdıyor ve kokusu tozun ve makyajın kokusuna karışarak kulise yayılıyor.'],
      [N, 'Ece taşınacağını o ilk gece, senin fincanla bildiğini öğrenmişti ve bunu bir kez bile sana kızarak söylemedi. Bu gece de söylemiyor, ama aynadaki bakışı bir saniye fazla kalıyor.', 'tasinma_acik'],
      [N, 'Ece tokasını sonunda tutturup aynadan sana dönüyor ve dudakları kıpırdıyor. Bir şey sormak istiyor ve sen o soruyu biliyorsun: neden bana hep bir şeyleri söylemedin?']],
      sure: 10,
      ipucu: 'Bu gece Ece’ye ne söylersen, o yarın sabah kamyonete onunla binecek. Gerçeği, sessizliği ya da bir isteği.',
      choices: [
        { t: 'Her şeyi anlat: fincanı, dilekleri, anneanneni, Nermin Hanım’ı, kaybettiğin kelimeleri', to: 'c4b', set: 'ece_her_sey', guven: { ece: +1 }, toast: 'Ece tokasını çıkarıp avucuna aldı.' },
        { t: 'Hiçbir şey söyleme. Sadece saçını düzelt: “Gösteriye odaklan.”', to: 'c4b', set: 'ece_habersiz', varsayilan: true },
        { t: 'Sor: “Gitmesen olmaz mı?”', to: 'c4b', set: 'gitme_dedi', guven: { ece: -1 }, toast: 'Ece bunu unutmayacak.' }] },

    c4b: { set: 'gazino', on: ['ece'], lines: [
      [N, 'Anlatıyorsun: doğum günü gecesini, telveyi, hayır kelimesini, yeşil kapıyı, elli yıllık bir dileği. Ece aynanın önünde bir kez bile sözünü kesmeden dinliyor.', 'ece_her_sey'],
      ['ece', 'Yani, kelimesi kelimesine, beni o kadar seviyorsun ki benim için bir kelime kaybettin. Bunu sen mi söyledin, ben mi uydurdum?', 'ece_her_sey'],
      [N, 'Ece bir süre susuyor, sonra aynaya dönüp tokasını yeniden takıyor ve elleri titremiyor. “Tamam. Şimdi her şeyi biliyorum. Bilmek, korkmaktan daha az korkunç.”', 'ece_her_sey'],
      [N, 'Ece seni bu sefer kucaklamıyor, alnını alnına dayıyor ve öyle kalıyorsunuz. Arkadan biri “Beş dakika!” diye bağırıyor, tam da en güzel yerde.', 'ece_her_sey'],
      [N, 'Ece’nin arkadan kayan saç tutamını düzeltiyorsun. Ece aynadan sana bakıp gözlerini kısıyor. Bir şey olduğunu biliyor ama sormuyor, bu gece sormamayı seçiyor, tıpkı senin gibi.', 'ece_habersiz'],
      ['ece', 'Tamam. Odaklandım. Bak, odaklandım. Gözlerim böyle odaklanıyor.', 'ece_habersiz'],
      [N, 'Ece dönüyor. Gözleri bir an kocaman açılıyor, sonra kısılıyor. Ağzı açılıyor, bir şey söyleyecekken söylemiyor ve tokayı yere atıyor.', 'gitme_dedi'],
      ['ece', 'Bunu bana neden şimdi soruyorsun? Kamyonete on beş saat kala. Bunu sorma hakkın yoktu. Sen de biliyorsun.', 'gitme_dedi'],
      [N, 'Ece’nin sesi titriyor ve bu sefer şarkıdan değil. Kulisin kapısı açılıyor ve kulaklığında ışık yanan Defne başını içeri uzatıyor.', 'gitme_dedi'],
      [N, 'Salondan beş dakika zili geliyor. Koridorda koşuşturma, birinin “Kostümüm nerede?” diye bağırışı, bir kahkaha. Kulisin perdesi rüzgârla kabarıp iniyor.'],
      [N, 'Defne elinde programla kulisin kapısında duruyor. Kese artık omzunda değil, nerede? Termos elinde, kapağı açık ve buhar yükseliyor.'],
      ['defne', 'Gösteri başlıyor. Yerlerinize. Saat yedi. Gösteride.']],
      next: 'f3sira' },

    c4a: { set: 'gazino', bolum: 'Perde arkası · Yedi’ye beş var', on: ['kaan'], lines: [
      [N, 'Perdenin arkası toz ve ter kokuyor. Kalın kumaşın öbür yanından salonun uğultusu geliyor: sandalye gıcırtıları, bir bebek, birinin öksürüğü ve kapıdan içeri süzülen soğuk.'],
      [N, 'Kaan kabinden inmiş, perdenin kenarında, elinde ışığı yere dönük bir el feneriyle duruyor. Seni görünce feneri kapatıyor ve karanlıkta yalnızca gözleri kalıyor.'],
      ['kaan', 'Bir şey söyleyeceğim ve sonra sahneye gideceğim, yani ışığa. Sana söylemem gereken şey kabinde söylenmez.'],
      ['kaan', 'Buraya cezve için geldim. Bunu biliyorsun. Ama yarın cezve kimdeyse kimde olsun, ben yine bu okula geleceğim. Yine o yokuştan çıkacağım. Simitçinin önünden geçerken yine yavaşlayacağım.'],
      [N, 'Kaan bunu söylerken sesi titremiyor. Bir şeyi çok kez prova etmiş birinin değil, bir şeyi ilk kez söyleyen birinin sesi bu. Sana bakarken gözlerini bir kez bile kırpmıyor.'],
      [N, 'Kaan’ın bileğinde senin bağladığın bağcık duruyor. Parmağıyla düğümünü yokluyor, sağlam.', 'boncuk'],
      [N, 'Kaan kahve sözünü hatırlatmıyor, ama ceketinin cebinden iki şeker çıkarıp avucuna koyuyor. Biri sade için, biri orta için. Şakası bu ve tam da onun şakası.', 'kahve_sozu'],
      [N, 'Kaan yokuşta yarım bıraktığı cümleyi bu kez de bitirmiyor. Bitirmesini beklediğini ona belli etmiyorsun, ama ikiniz de biliyorsunuz.', 'flort_kacti'],
      [N, 'Biri perdenin önünden geçince kumaş dalgalanıyor ve bir şerit ışık ikinizin yüzüne vuruyor. Kaan gözlerini kısmıyor. Işık geçiyor, karanlık geri geliyor, ama bu sefer daha yakın.'],
      [N, 'Kaan bir an daha bekliyor, sonra eğilip alnını bir saniyeliğine, bir nefeslik süre omzuna dayıyor. Sonra çekiliyor, feneri yakıyor ve kabinin merdivenine yürüyor.'],
      [N, 'Perdenin öbür yanında salon susuyor. Defne’nin topuk sesleri sahnenin ortasına doğru gidiyor, mikrofon cızırdıyor ve bir nefes duyuluyor.']],
      next: 'f3ara' },

    c5: { set: 'gazino', bolum: 'Gösteri · Saat yedi', mood: 'gergin', on: ['defne', 'ece', 'kaan?kaanla_plan'], lines: [
      [N, 'Salon tıklım tıklım: önde öğretmenler, arkada veliler, en arkada ayakta kardeşler. Kapıda bir dede kamerasıyla, torununun her saniyesini çekmeye kararlı.'],
      [N, 'Perde açılıyor ve Defne sahnenin önüne çıkıp mikrofonu alıyor. “Hoş geldiniz” diyor.'],
      [N, 'Ve bir şey oluyor: salondaki bütün başlar aynı anda, aynı açıyla Defne’ye dönüyor, bir ayçiçeği tarlası gibi. Kimse kıpırdamıyor, bir bebeğin ağlaması bile yarıda kesiliyor.'],
      [N, 'Defne programı okuyor, her kelimesi salonda altın bir iplik gibi geziniyor. Koro çıkıp söylüyor, kimse duymuyor. Bütün gözler Defne’de. Koro akvaryumdaki balıklar gibi ağız açıp kapatıyor.'],
      [N, 'Şiir okuyan çocuğu kimse dinlemiyor. Skeçteki ikiliyi kimse dinlemiyor. Defne aralarda tek cümle söylüyor, salon gülüyor, alkışlıyor, ağlıyor.'],
      [N, 'Yalnızca Defne. Kelimesi kelimesine, herkes, yalnızca, onu.'],
      [N, 'Kulisin aralığından Defne’yi görüyorsun. Gülümsüyor ama gülümseme yerinde durmuyor. Bin kişi ona bakıyor, hiçbirinin gözünde kendini bulamıyor. Bakışlar ona değil, dileğe yapışmış.'],
      [N, 'Defne sahnenin önünde bir an susuyor ve salon da susuyor. Defne öksürüyor. Salon kıpırdamıyor, öksürüğünü bile dinliyor. Defne’nin eli mikrofonun sapında beyazlıyor.'],
      [N, 'Ön sırada Nurhan Hoca ağzı açık Defne’ye bakıyor. Kapıdaki dede kamerayı Defne’ye çevirmiş. Torunu kimdi, hatırlamıyor bile.'],
      [N, 'Sen dinleyebiliyorsun, çünkü dilek gösteriyi izleyenler için ve sen izlemiyorsun, kulisin perdesinin arkasındasın. Bir de kabinde Kaan’ın gözleri seninkileri arıyor.'],
      [N, 'Ece’nin dünyanın en güzel sesi bile bu dileğin altında boğulacak. Dilek dileğe karşı ve daha yeni olan kazanıyor.', 'dilek_ses'],
      [N, 'Kapanış şarkısına yirmi dakika var. Ece kulisin karanlığında, elinde mikrofonla sana bakıyor. Onu kimse dinlemeyecek, yalnızca sen dinleyeceksin. Yetecek mi?'],
      [N, 'Gösteride. Defne bu kelimeyi seçti. Gösteri sürdükçe dilek sürüyor. Peki ya gösteri durursa?']],
      ipucu: 'Dilek yalnızca gösteride geçerli. Gösteriyi durdurmanın birden çok yolu var. Her biri salonda başka bir iz bırakır.',
      choices: [
        { t: 'Kaan’a işaret ver, sigorta panosuna koş, salonun ışıklarını kes', to: 'c5b', set: 'isik_kesti', guven: { kaan: +1 } },
        { t: 'Projeksiyonun bilgisayarına koş, perdeye kocaman yaz: “ARA”', to: 'c5b', set: 'yazi_perdede', guven: { defne: +1 } },
        { t: 'Koridordaki yangın alarmının camını kır', to: 'c5b', set: 'alarm', guven: { anne: -1 } }] },

    c5b: { set: 'gazino', mood: 'gece', on: ['defne'], lines: [
      [N, 'Sigorta panosunun kapağı paslı. Kaan kabinden inip yanında bitiyor, kolunu kapağa dayayıp açıyor. Ana şalteri ikiniz birden indiriyorsunuz.', 'isik_kesti'],
      [N, 'Salon kapkaranlık oluyor. Bir saniyelik sessizlikten sonra bin kişi aynı anda nefes alıyor. Biri “Ne oluyor?” diye soruyor ve yanındaki ona cevap veriyor. Birbirlerini duyuyorlar. Gösteri durdu.', 'isik_kesti'],
      [N, 'Kabinin merdivenini ikişer ikişer çıkıyorsun ve kapı kilitli değil. İçeride projeksiyon makinesinin fanı vınlıyor, ekran mavi.', 'yazi_perdede'],
      [N, 'Projeksiyonun bilgisayarı kabinin köşesinde duruyor. Klavyeye büyük harflerle ARA yazıyorsun ve perdede beş metrelik, kocaman, beyaz üç harf beliriyor.', 'yazi_perdede'],
      [N, 'Söylersen olur, yazarsan gider. Salon yazıyı okuyor. Kimse dinlemiyor ama herkes okuyor. Ara, kelimesi kelimesine. Gösteriye ara verildi ve başlar yavaş yavaş Defne’den ayrılıp birbirine dönüyor.', 'yazi_perdede'],
      [N, 'Koridor boş. Duvardaki kırmızı kutunun üstünde “Yalnızca acil durumda” yazıyor. Bu bir acil durum mu? Kelimesi kelimesine, kesinlikle evet.', 'alarm'],
      [N, 'Alarmın camı parmaklarının arasında kırılıyor ve zil bütün okulu sarıyor. Bin kişi aynı anda ayağa kalkıp kapılara akıyor. Gösteri durdu. Biri parmağını kesti: sen.', 'alarm'],
      [N, 'Kalabalık bahçeye dökülürken herkes birbirine bağırıyor ve birbirini duyuyor. Dilek gösteride geçerliydi ve gösteri yok. Elinden bir damla kan bahçenin taşlarına düşüyor.', 'alarm'],
      [N, 'Salonda bir anlığına herkes kendine geliyor. Nurhan Hoca yanındakine “Ben ne yapıyordum az önce?” diyor. Müzik öğretmeni gözlüğünü çıkarıp siliyor.'],
      [N, 'Biri gülüyor, biri söyleniyor. Kimse ne olduğunu bilmiyor ama bir şeyin geçtiğini herkes biliyor. Sarhoşluktan uyanır gibi.'],
      [N, 'Karanlıkta kulisin kapısı bir kez açılıp kapanıyor ve karton ayın arkasından bir ses geliyor. Bir hıçkırık. Defne.'],
      [N, 'Sesin geldiği yere, karton ayın arkasına yürüyüp telefonunun ışığını yakıyorsun. Işık önce gümüş kenarlı aya, sonra yere vuruyor.'],
      [N, 'Defne kuliste, aynanın önünde yere oturmuş. Kucağında kese, yanında termos, kulaklığı boynunda ve ışığı sönük. Fincanlardan biri elinde ters çevrilmiş, ama işe yaramamış.'],
      ['defne', 'Çevirdim. Çevirdim, çevirdim. Telve kurumuş. Dönmüyor. Bu kişi... Ben... Kimse bana bakmıyordu zaten. Bana değil, dileğe bakıyorlardı. Babaannem gelmedi bile. Gelemez.'],
      [N, 'Kulisteki aynanın ampulleri sönük. Yalnızca acil çıkış tabelasının yeşil ışığı var. Defne’nin yüzü yeşil, gözleri kırmızı ve termosun buharı ikinizin arasında yükseliyor.'],
      [N, 'Defne ben dedi, bir kez, ağlarken. Fincanın bilmediği yerler var. Kendi dileğini geri almak için fincanı ters çeviriyor ve geri alamıyor, tıpkı elli yıl önce anneannenin yaşadığı gibi.']],
      ipucu: 'Kese Defne’nin kucağında, termos yanında. Nasıl alırsan al, bu kapıdan bir şeyle çıkacaksın. Defne’yi yanına alırsan iki fincanın ikisi de seninle gelir.',
      choices: [
        { t: 'Keseyi kucağından çek al, termosu kap, kapıya koş', to: 'c6', set: ['zorla', 'fincan_bizde'], adim: 'f3_perde.kese', guven: { defne: -1 } },
        { t: 'Yanına diz çök: “Birlikte bozalım. Senin fincanın, benim fincanım. Babaannen kapıda bekliyor.”', to: 'c6', if: 'defne>=3', set: ['defne_ortak', 'fincan_bizde'], adim: 'f3_perde.kese', guven: { defne: +1 }, toast: 'Defne termosu sana uzattı.' },
        { t: 'Kaan’ın uzanan elini tut; keseyi ikiniz alın, Defne’ye bir şey söylemeden', to: 'c6', if: 'kaan>=4', set: ['kaanla_aldi', 'fincan_bizde'], adim: 'f3_perde.kese', guven: { kaan: +1 } }] },

    c6: { set: 'sokak', bolum: 'Gece · Yokuş', mood: 'gece', on: ['kaan?kaanla_plan', 'anne?anne_geliyor'], lines: [
      [N, 'Kese göğsüne bastırılı, termos elinde, yokuş aşağı koşuyorsun ve sıcaklık avucunu yakıyor. Cezvede pişen kahve soğuyana kadar cezvenindir. Ama ne kadar zaman, on dakika mı, beş mi?'],
      [N, 'Defne arkanda kaldı. Kapıda “Bekle” diye bağırdı, sen beklemedin ve sesi yokuşun başında kayboldu.', 'zorla'],
      [N, 'Defne yanında koşuyor. Kurdelesi çözülmüş, saçı yüzünde. Termosu sana o verdi ve nefes nefese “Daha sıcak. Sabah koydum. Babaannemin cezve fincanı gibi bir termos” diyor.', 'defne_ortak'],
      [N, 'Kaan’ın eli hâlâ elinde, bırakmayı unuttunuz. Yokuşun virajında ayağın kayıyor ve Kaan seni tutuyor. Kesenin bağı ikinizin parmaklarına dolanıyor.', 'kaanla_aldi'],
      [N, 'Kaan yanında. Defterine çizdiği salon planı işe yaradı ve şimdi kafasında başka bir plan çiziyor, gözleri yokuşun sonunda.', 'kaanla_plan'],
      [N, 'Ece kulisin kapısına kadar seninle koşup orada durdu. “On adım. Senin on adımın yokuşta. Benimki sahnede. Kapanış şarkısı benim, dinleyen olmasa da” dedi ve karanlığa geri döndü.', 'eceyle_plan'],
      [N, 'Yokuş ıslak, sen içerideyken yağmur geçmiş. Lambalar su birikintilerinde ikiye katlanıyor. Ayakkabıların su alıyor. Bunu dert edecek kelimen bile yok.'],
      [N, 'Anneannen yokuşun ortasında, sokak lambasının altında, mor hırkası ve terlikleriyle, bir eli duvarda duruyor. Elli yıl sonra bu yokuşu ilk kez iniyor ve koluna girmeni bekliyor.', 'anne_geliyor'],
      [N, 'Yokuşun başında anneannenin penceresi aydınlık, perde aralık ve arkasında bir gölge var. Gelmedi. Sen gelme demiştin.', 'tek_basina'],
      [N, 'Yokuşun ortasındaki bakkal kepengini indirmiş ama içeride ışık yanıyor. Camın arkasından sana bakıp bir şey anlamış gibi başını sallıyor. Mahalle uyumuyor, mahalle bekliyor.'],
      [N, 'Ve yokuşun sonunda yeşil kapı. Kapının arkasında, bahçenin içinde, beyaz çizginin tam üstünde bileğinde iki mavi boncukla, bastonuna yaslanmış Nermin Hanım duruyor.']],
      next: 'c7' },

    c7: { set: 'sokak', bolum: 'Yeşil kapı', mood: 'gece', on: ['nermin', 'anne?anne_geliyor'], lines: [
      [N, 'Anneannen kapının önünde, Nermin Hanım kapının arkasında duruyor. Aralarında yeşil boyalı demir çubuklar ve elli yıl var.', 'anne_geliyor'],
      ['nermin', 'Saniye. Hâlâ hırka giyiyorsun. Hâlâ mor.', 'anne_geliyor'],
      [N, 'Anneannen hırkasının önünü kapatıyor. Elli yıl sonraki ilk cümle bir hırka hakkında. Bu kadar basit, bu kadar zor.', 'anne_geliyor'],
      ['anne', 'Nermin. Hâlâ bastonsuz durabiliyorsun. Bırak onu.', 'anne_geliyor'],
      [N, 'Anneannenin yüzünde bir şey kırılıp yeniden toparlanıyor, bir fincanın kenarındaki çatlak gibi. Dökmez ama hep oradadır.', 'anne_geliyor'],
      [N, 'Nermin Hanım bastonu bırakıyor ve bir an sallanıyor. Anneannen elini çubukların arasından uzatıyor, Nermin Hanım tutuyor. İki el, bir kapı, elli yıl.', 'anne_geliyor'],
      [N, 'Anneannen bir şey söylemek istiyor ve dudakları o kelimenin şeklini alıyor. Bir kez, iki kez, ama ses yok. Nermin Hanım elli yıldır beklediği gibi bekliyor.', 'anne_geliyor'],
      [N, 'Nermin Hanım kapının arkasında, gözleri senin arkana, yokuşun başına, bir pencereye bakıyor. Kimse gelmiyor.', 'tek_basina'],
      [N, 'Anneanneni evde bırakmıştın ve şimdi yokuşun başına, onun penceresine bakıyorsun. Perde bir kez kıpırdıyor. Belki rüzgâr, belki değil.', 'tek_basina'],
      ['nermin', 'Saniye gelmedi. Tabii. Gelseydi şaşırırdım. Elli yıl sonra şaşırmak, kalbe iyi gelmez.', 'tek_basina'],
      [N, 'Kapıda verdiğin sözü, sizi bu bahçeden çıkaracağım dediğini hatırlıyorsun. Nermin Hanım da hatırlıyor ve gözü termosta.', 'nermine_soz'],
      [N, 'Yüz yüze konuşun demiştin ve işte, kapının iki yanındalar.', 'bulusma_fikri'],
      [N, 'Kaan biraz geride duruyor ve babaannesine yaklaşmıyor. Bu anın onun olmadığını biliyor. Ama elleri artık ceplerinde değil, yanında, bir şey tutmaya hazır.'],
      [N, 'Yokuşun başından, salonun açık pencerelerinden bir ses yükseliyor: bir mikrofon, bir müzik. Gösteri yeniden başlamış ve dilek onunla birlikte uyanıyor. Salon yine yalnızca birini dinleyecek.'],
      [N, 'İki kadın bir süre susuyor. Sonra Nermin Hanım önce sessizce, sonra kahkahayla gülüyor. Anneannen de gülüyor. Neye? Belki elli yıllık bir şakaya. Belki bir şarkının çatlak yerine.', 'anne_geliyor'],
      ['nermin', 'Biliyor musun Saniye, ben o gün Ankara’ya gitmek istemiyordum zaten. Babam istiyordu. Sen dilek tutmasaydın, ben ağlayarak gidecektim. Kaldım. Ağlayarak kaldım.', 'anne_geliyor'],
      ['anne', 'Seni burada bıraktım. Kelimesi kelimesine. Ben de kaldım, Nermin. O yokuşun başında. Bir adım bile inemedim. Ben senden özgür değildim.', 'anne_geliyor'],
      [N, 'Nermin Hanım torununu, Kaan’ı değil, Defne’yi soruyor: “Defne nerede?” Sesi bir an titriyor. “O kız bana hep bir şey söylemek ister de ben hep pencereye bakarım. Bilirim. Bildiğim için bakarım.”'],
      [N, 'Bahçedeki limon ağacından bir limon düşüp çizginin üstüne yuvarlanıyor, çizgiyi geçiyor ve kapının önünde, kaldırımda duruyor. Nermin Hanım ona bakıyor. Limon geçebiliyor, o geçemiyor.'],
      [N, 'Termos elinde ılık, artık daha sıcak değil. Kese açık. İki mineli fincan, bir bakır cezve ve bir dolumluk kahve. İki fincan, bir dönüş, bir dilek.']],
      ipucu: 'Anneannenin kelimesi elli yıldır kayıp. Yazdırırsan kendi eliyle söyler. Senin ağzından çıkarsa Nermin onu senden duyar.',
      choices: [
        { t: 'Anneannene kalemini uzat: “Söyleyemiyorsan yaz. Yazarsan gider.”', to: 'c8', if: 'anne_geliyor', set: 'ozur_yazi', guven: { anne: +1 }, toast: 'Anneannen kâğıdı katladı.' },
        { t: 'Nermin Hanım’a dön: “Anneannem diyemiyor. Ben diyeyim. Özür dilerim.”', to: 'c8', set: 'ozur_sen', guven: { kaan: +1 } },
        { t: 'Hiçbir şey söyleme, termosun kapağını aç', to: 'c8', set: 'kapi_sustu', guven: { ece: +1 } }] },

    c8: { set: 'sokak', mood: 'sihir', on: ['nermin', 'anne?anne_geliyor', 'kaan?fincan_bizde', 'lal'], son: true, lines: [
      [N, 'Anneannen kalemi alıp gösteri programının arkasına titrek harflerle bir kelime yazıyor, katlıyor ve çubukların arasından uzatıyor. Nermin Hanım açıyor ve okuyor. Gözlüğü yok, okumuyor, biliyor.', 'ozur_yazi'],
      [N, 'Anneannenin yerine, kendi ağzından “Özür dilerim” diyorsun. Nermin Hanım önce sana, sonra anneannene, sonra yine sana bakıyor. “Saniye de böyle derdi. Hiçbir zaman demedi ama böyle derdi.”', 'ozur_sen'],
      [N, 'Termosun kapağını açıyorsun ve kimse bir şey demiyor. Buhar yükselip çubukların arasından bahçeye süzülüyor, limon ağacının yaprakları kıpırdıyor.', 'kapi_sustu'],
      [N, 'Cezveyi keseden çıkarıyorsun. Bakır, yokuşun lambası altında kızıl kızıl parlıyor. İçi boş ama hâlâ ılık ve sabah Defne’nin elinde pişmiş kahvenin kokusu duruyor.'],
      [N, 'Kese açık. Sapında S ve N harfleri, aralarında çizikli kalp. İki fincan yan yana, kulpları birbirine dönük, iki eski arkadaş gibi.'],
      [N, 'Yokuşun başından Ece’nin sesi geliyor, kapanış şarkısı. Gösteri yeniden başladı, dilek de. Ama sen salonda değilsin, buradan duyuyorsun. Kendi sesi, titrek, çatlak yere yaklaşıyor.'],
      [N, 'Fincanlar keseden çıkarken birbirine değiyor ve termosun yanından porselenin porselene değdiği bir tıkırtı geliyor. İki fincan, elli yıl sonra ilk kez aynı yerde. Biri ötekine bir şey söylüyor gibi.'],
      [N, 'Ve aklının en karanlık köşesinde bir cümle bekliyor, anneannenin elli yıl önce söylediği. Bir kez söylesen Ece pazar sabahı kamyonete binemez. Kelimesi kelimesine.'],
      [N, 'Elindeki termosun ağırlığı değişiyor. Belki kahve soğudukça hafifliyor, belki sen ağırlaşıyorsun. Gece yarısına daha çok var, ama yokuşun bütün lambaları bir an titreşiyor.'],
      [N, 'Kaan yanında, termosu tutan eline bakıyor, yüzüne bakmıyor. Ne seçersen seç yanında kalacağını söylemiyor, gösteriyor.', 'kaan>=4'],
      [N, 'Nermin Hanım’ın gözleri termosta değil, senin yüzünde. Elli yıl önce bir kızın yüzünde gördüğü bir şeyi arıyor, bir dileğin kelimelerini tartan bir yüzü.'],
      [N, 'Anneannen Nermin’in elini bırakmadan sana dönüyor. Gözleri seçimin senin olduğunu söylüyor, cezvenin sahibi sensin.', 'anne_geliyor'],
      [N, 'Defne de burada ama babaannesine yaklaşmıyor. Kapıdan üç adım geride, kurdelesini parmağına doluyor. Nermin Hanım bir şey diyecek oluyor, demiyor. Gözünü ondan ayırmıyor.', 'defne_ortak'],
      [N, 'Yokuşun başında kalan Defne’yi düşünüyorsun. Elinden kese çekilirken parmakları nasıl açıldı, hiç direnmedi. Bunu şimdi fark ediyorsun.', 'zorla'],
      [N, 'Termos ılık, soğumak üzere. Bir dolum, bir dönüş. Bir dilek ya da hiçbir şey. Yokuşun başında Ece nakaratın yüksek yerine geliyor, duruyor ve bekliyor.'],
      [N, 'Termosun kapağını çeviriyorsun ve kahve iki fincana akıyor, önce birine, sonra ötekine, tam yarı yarıya. Buhar iki ince iplik gibi yükselip yukarıda birbirine dolanıyor.'],
      [N, 'Fincanları kaldırıyorsun. Kulpları parmaklarının arasında ılık. Ağzını açıyorsun ve dilin bir cümlenin ilk kelimesine dokunuyor.'],
      [N, 'Tam o an yokuşun dibinden öksürür gibi eski bir motor sesi. Siyah, uzun burunlu bir araba yeşil kapının önünde duruyor. Farlar sönüyor. Bu mahallede böyle araba en son bir düğün konvoyunda görülmüştü, o da yanlış sokağa girmişti.'],
      [N, 'Arka kapı açılıyor ve kaldırıma önce bir baston değil, ince, sivri topuklu bir ayakkabı iniyor. Sonra kürk yakalı, uzun, gece mavisi bir palto, sonra bir kadın.'],
      [N, 'Uzun boylu ve dimdik. Saçları gümüş, sıkı bir topuzda, topuzun yanında solgun bir orkide var. Boynundaki ince zincirin ucunda avuç içi kadar, parlak, gümüş bir cezve sallanıyor.'],
      ['lal', 'İyi akşamlar. Geç kalmadım, değil mi? Elli yıldır hiçbir yere geç kalmadım.'],
      [N, 'Kadın zincirdeki cezveyi iki parmağıyla kaldırıp ağzını yokuşa çeviriyor. Bütün sokak lambaları aynı anda bir kez titreşip kısılıyor ve elindeki fincanlar bir anda buz kesiyor.'],
      [N, 'Kahvenin buharı yarı yolda kesiliyor. Fincanın içinde kahvenin yüzü kararıp donuk bir aynaya dönüyor. Parmakların porselene yapışacak kadar üşüyor.'],
      ['lal', 'Cezvede pişen kahve soğuyana kadar cezvenindir. Soğudu işte. Artık kimsenin değil. Elli yıllık bir hesap, sabahtan kalma bir termosla kapanmaz, {kh}.'],
      ['nermin', 'Sen. Sen hâlâ yaşıyor musun?'],
      ['lal', 'Yaşıyorum Nermin. Şarkı da söylüyorum. Sen hâlâ o çizginin üstünde duruyorsun, görüyorum. Yorulmadın mı?'],
      [N, 'Anneannen kadına bakıyor ve yüzündeki bütün kan çekiliyor. Nermin’in elini bırakmıyor, aksine daha sıkı tutuyor, elli yılın ortasına üçüncü biri girmiş gibi.', 'anne_geliyor'],
      ['lal', 'Saniye. Hırkan hâlâ mor. Kelimen de hâlâ bende, biliyorsun. Hiç sormadın. Elli yılda bir kere bile sormadın.', 'anne_geliyor'],
      [N, 'Yokuşun başında anneannenin penceresi aydınlık. Kadın başını kaldırıp oraya bakıyor ve eğilip selam verir gibi yapıyor. Perde kıpırdamıyor.', 'tek_basina'],
      [N, 'Kadın sana dönüyor. Gözleri kahverengi değil, neredeyse gümüş. Yüzüne bir telvenin içine bakar gibi bakıyor ve aradığını bulmuş gibi hafifçe gülümsüyor.'],
      ['lal', 'Hayır diyemiyorsun, değil mi? Biliyorum. O kelime benim rafımda. Yanında iki tane daha var. Biri bir ad. Biri ben.'],
      [N, 'Kadın palto cebinden krem rengi, kenarları yaldızlı bir kart çıkarıp donmuş fincanın tabağına bırakıyor. Üstünde kabartma harflerle Gümüş Fincan Gazinosu yazıyor, altında sahil yolunda bir adres.'],
      [N, 'Kartın arkasına elle küçük bir kalp çizilmiş ve ortasından bir çizik geçiyor. Cezvenin sapındaki kalbin aynısı.'],
      ['lal', 'Yarın akşam. Ocak toplanıyor. Cezveni getir. Ya da getirme; o zaman Ocak sana gelir. Hangisi daha kibar, sen karar ver.'],
      [N, 'Kadın arabaya biniyor. Kapı kapanmadan nakaratı mırıldanıyor, yüksek yeri hiç çatlamadan tutuyor. Bazıları en dramatik çıkışı bile konsere çevirir.'],
      [N, 'Araba yokuşun dibinde kayboluyor ve lambalar yeniden parlıyor. Fincanların içinde kahve değil, hiç ıslak olmamış gibi simsiyah, kuru bir telve var artık.'],
      [N, 'Ve yokuşun başından, salonun açık pencerelerinden gelen ses kesiliyor. Ece’nin sesi nakaratın yüksek yerinde, tam orada. Bir nota yarıda kalıyor ve geri gelmiyor.'],
      [N, 'Cebindeki telefon titriyor ve ekranda Ece’nin adı yanıyor. Açıyorsun. Bir nefes, uzakta bir alkış, sonra Ece’nin fısıltısı: “Kamyonet gelmeyecek. Ben bir şey yaptım.”'],
      [N, 'Ve gece, tam bu cümlenin ortasında, devam edecek.']],
      gelecek: 'Gelecek bölümde: Raftaki Şişeler. Sahil yolunda bir gazino, rafında kayıp kelimeler. Ve Ece’nin sana söylemediği bir dilek.' },

  }
};
