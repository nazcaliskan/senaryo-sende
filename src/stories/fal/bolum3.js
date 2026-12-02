import { N } from '../_ortak.js';

// Sihr-i Fincan · 1. sezon · Bölüm 3: "Perde Açılırken"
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
  start: 'c1',
  nodes: {
    c1: { set: 'oda', bolum: 'Bölüm 3 · Perde Açılırken', mood: 'safak', on: ['anne'], lines: [
      [N, 'Gösteri gününün sabahı. Yastığının yanındaki kese bomboş, ağzı açık, içi tersine dönmüş duruyor ve sen bütün gece ona bakmışsın, sanki bakarsan içi yeniden dolacakmış gibi.'],
      [N, 'Rüyanda bir fincan gördün; içinde telve değil, bir yokuş vardı. Yokuşun sonunda bir kapı, kapının önünde de iki kız duruyordu ve biri sana el sallıyordu. Hangisi olduğunu göremeden uyandın, rüyalar da en heyecanlı yerde reklama giriyor.'],
      [N, 'Mutfaktan çaydanlığın düdüğü geliyor. Anneannen masanın başında, önünde dokuz zeytin çekirdeği var, ama bu sabah onları dizmemiş, avucunda sıkıca tutuyor.'],
      [N, 'Dün gece kapısını çalıp her şeyi anlattın ve anneannen sabaha kadar uyumamış. Gözlüğü masanın üstünde duruyor ve camları ilk kez kirli; bu evde bundan daha büyük bir kriz işareti olamaz.', 'anneye_anlatti'],
      [N, 'Dün gece Kaan’a yazmıştın ve sabaha karşı cevabı geldi: “Babaannem bütün gece pencerede oturdu. Kapıyı kilitledi, anahtarı bana verdi. Defne’ye gitmeyeyim diye.”', 'kaana_yazdi'],
      [N, 'Dün gece Ece geldi ve sabaha kadar kaldı, mutfak masasında uyuyakaldı. Gidince yanağında masa örtüsünün deseni vardı; gülmedin, gülemedin, ama aklının bir köşesine yazdın.', 'eceye_yazdi'],
      ['anne', 'Gel otur. Dinle. Elli yıldır kimseye söylemediğim bir kural var. Annemden duydum, hiç işime yaramadı. Belki sana yarar.'],
      ['anne', 'Kurumuş bir dilek ters çevirmekle dönmez. Ama iki ikiz fincan aynı cezvenin kahvesiyle doldurulur da dileğin kelimeleri söylenerek aynı anda ters çevrilirse, çözülür. Bedelini de geri verir.'],
      [N, 'Anneannen bunu söylerken sesi bir öğretmen gibi, kural sayar gibi çıkıyor. Ama elleri avucundaki dokuz küçük taş gibi çekirdekleri sıkıyor.'],
      ['anne', 'Elli yıldır bir fincanım vardı, bir de cezvem. İkinci fincan hep yokuşun sonundaydı. Şimdi üçü de aynı evde. Bir başkasının evinde.'],
      [N, 'Anneannen çekirdeklerden birini masaya bırakıyor, sonra bir tane daha, ve dokuzunu da sıraya diziyor. Bu sefer elleri titremiyor.'],
      ['anne', 'Özür. Bulmuştun. Elli yıldır ağzımın ucunda duruyor. Bir fincan döner de geri gelirse, ilk kime söyleyeceğimi biliyorum.', 'anne_kelime'],
      ['anne', 'Kızgınlığın geçti mi? Geçmesin. Biraz kal kızgın. Bana iyi geliyor. Elli yıldır kimse bana kızmadı.', 'anneye_kizdi'],
      [N, 'Anneannen hırkasının cebinden dün gece sarıldığında omzuna düşen saç tokasını çıkarıp “Unuttun” diyor. Unutmamıştın; bırakmıştın, ve anneannen bunu çok iyi biliyor.', 'sarildi'],
      [N, 'Ağzını açıyorsun ve kelimeler sıraya giriyor, ama hayır yine yok. Bir de bir ad yok, en sevdiğin adlardan biri; yerlerinde iki boşluk var ve dilin ikisinin arasında gidip geliyor.', 'dilek_titreme'],
      [N, 'Ağzını açıyorsun ve kelimeler sıraya giriyor, ama hayır yine yok. Bir de bir ad eksik, en sevdiğin adlardan biri; dilin iki boşluğun arasında, kaybolmuş bir turist gibi gidip geliyor.', 'dilek_korku'],
      [N, 'Telefonunda Nurhan Hoca’nın bütün okula gönderdiği bir mesaj var: “Gösteri bu akşam yedide. Herkes yerinde olsun.” Altında, yalnızca sana, ikinci bir satır: “Cuma sınavını unutma.” Kıyamet kopsa Nurhan Hoca sınavı ertelemez.', 'hepsini_yazdi'],
      [N, 'Pencereden yokuşun sonuna, yeşil kapıya bakıyorsun; anneannen de bakıyor. İkiniz aynı yere bakıp aynı şeyi düşünüyorsunuz: bu akşam.']],
      ipucu: 'Anneanneni bu akşama çağırırsan elli yıllık bir kapıyı aralarsın. Onu evde bırakırsan yükü yalnız taşırsın.',
      choices: [
        { t: 'Anneannenin elini tut: “Bu akşam benimle gel. Nermin Hanım’ın kapısına.”', to: 'c1b', set: 'anne_geliyor', guven: { anne: +1 }, toast: 'Anneannen gözlüğünü sildi.' },
        { t: 'Kalk: “Bunu ben çözeceğim anneanne. Sen evde kal.”', to: 'c1b', set: 'tek_basina', guven: { anne: -1 } }] },

    c1b: { set: 'oda', mood: 'safak', on: ['anne'], lines: [
      [N, 'Anneannen elini çekmiyor; uzun süre öyle kalıyor, sonra kısa ve tek bir kez başını sallıyor.', 'anne_geliyor'],
      ['anne', 'Elli yıldır o yokuştan inmedim. Aşağıdaki fırına bile karşı kaldırımdan giderim. Bu akşam ineceğim. Ama koluma girersen.', 'anne_geliyor'],
      [N, 'Anneannen itiraz etmiyor ve bu, itiraz etmesinden daha ağır geliyor. Çekirdekleri tek tek tabağa geri koyuyor.', 'tek_basina'],
      ['anne', 'Peki kuzum. Ben de elli yıl önce kimseye sormadım. Bak ne oldu. Ama sen benden akıllısın. Belki senin yalnızlığın benimkine benzemez.', 'tek_basina'],
      [N, 'Mutfağın penceresinden yokuşa güneş vuruyor. Simitçi tezgâhını açıyor, bakkal kepengi kaldırıyor, bir kedi çöp kutusunun üstünde gerinip esniyor; gösteri günü her gün gibi başlıyor ve en tuhafı da bu. Dünya, senin cezven çalındı diye simit fiyatını değiştirmiyor.'],
      [N, 'Kapıdan çıkarken anneannen arkandan sesleniyor: “Kuzum. Defne o termosu boşuna taşımıyor. Cezvede pişen kahve soğuyana kadar cezvenindir.”'],
      [N, 'Sonra daha alçak bir sesle bir şey daha ekliyor: “Bir fincan, bir dilek, kuzum. Termosta ne kadar kahve varsa o kadar dilek. Sabah bir fincan pişirdiyse, bir dilek kaldı demektir.”'],
      [N, 'Ayakkabını giyerken durup düşünüyorsun: Defne’nin termosu, bahçedeki bank, fincana dökülen kahve. İlk günden beri gözünün önündeydi ve sen onu sıradan bir kahve merakı sanmıştın.']],
      next: 'c2' },

    c2: { set: 'sokak', bolum: 'Sabah · Okul yolu', on: ['kaan', 'ece'], lines: [
      [N, 'Eczanenin önünde iki kişi bekliyor: atkısı burnuna kadar çekili Ece ve ceketi ilikli, saçı yine aynaya bakmadan taranmış Kaan. Aralarında bir metre var ve ikisi de seni görünce aynı anda doğruluyor, provalı gibi. Belli ki sen gelmeden önce birbirlerine ne diyeceklerini pek bulamamışlar.'],
      [N, 'Kaan elini kaldırıyor; bileğinde boncuk yok, yerinde yalnızca ince bir iz kalmış.'],
      ['kaan', 'Babaanneme verdim. Bu gece kapıda dursun diye. Bir de, uğur getirsin diye. Ben uğura inanmam ama o inanır.'],
      [N, 'Kaan’ın ceketinin cebinde senin üşüdüğün gece hışırdayan nane şekerleri var. Birini çıkarıp hiçbir şey sormadan sana uzatıyor.', 'ceket'],
      [N, 'Kaan sana bakarken bir şeyi tartıyor; dün akşam bahçe kapısında sorduğun soru aranızda duruyor. Gözlerini kaçırmıyor, ama yaklaşmıyor da.', 'kaan_sorgu'],
      [N, 'Alüminyum cezve hâlâ mutfakta ve Kaan’a hiçbir şey vermedin. Kaan bunu biliyor mu? Biliyor; gözlerinden anlıyorsun, sadece hiçbir şey demiyor.', 'sahte_cezve'],
      [N, 'Ece’nin elinde iki simit var ve birini her sabahki gibi sana uzatıyor. Bunun son sabah olduğunu ikiniz de söylemiyorsunuz; simidin susamları parmaklarına yapışıyor.'],
      ['ece', 'Plan lazım. Defne’nin elinde cezve, iki fincan ve bir dilek var. Bizim elimizde bir nane şekeri.'],
      [N, 'Kaan cebinden katlanmış bir gösteri programı çıkarıyor; Defne’nin el yazısıyla dakikalar, saniyeler. Kapanış şarkısı yedi kırk ikide ve altı çizili, yanına küçük bir fincan çizilmiş.', 'kaana_yazdi'],
      [N, 'Ece’nin bakışı bir sana, bir Kaan’a gidip geliyor ve bir şey anlıyor. Gülümsemiyor, ama dudağının kenarı kıpırdıyor; Ece’nin dudağının kenarı her zaman ondan önce konuşur.'],
      [N, 'Yokuştan bir otobüs iniyor ve üçünüz aynı anda başınızı çevirip bakıyorsunuz. Nermin Hanım’ın binemediği otobüsler, Ece’nin kamyonetle gidecekleri için pazar sabahı binmeyeceği otobüsler, Kaan’ın her gün izlediği otobüsler.'],
      [N, 'Defne’nin dileği kelimesi kelimesine gösteride, yani akşam yedide başlayacak. On iki saatiniz var ve kimin yanında yürüyeceğine karar vermen gerekiyor.']],
      ipucu: 'Planı kiminle kurarsan, en zor anda elin onun elinde olur. Yalnız kurmak da bir plandır.',
      choices: [
        { t: 'Kaan’a dön: “Defne’yi en iyi sen tanıyorsun. Planı birlikte kuralım.”', to: 'c2b', set: 'kaanla_plan', guven: { kaan: +1 } },
        { t: 'Ece’nin koluna gir: “Sen ve ben. Her zamanki gibi.”', to: 'c2b', set: 'eceyle_plan', guven: { ece: +1 } },
        { t: 'İkisine de bak: “Önce ben Defne’yle konuşacağım. Yalnız.”', to: 'c2b', set: 'yalniz_plan', guven: { defne: +1 } }] },

    c2b: { set: 'sokak', on: ['kaan', 'ece'], lines: [
      ['kaan', 'Defne’nin bir alışkanlığı var. Her şeyi kronometreyle tutar. Gösteri programı onun için kutsal. Program bozulursa Defne de bozulur.', 'kaanla_plan'],
      [N, 'Kaan bunu söylerken defterinin arka sayfasına salonun bir çizimini yapıyor: sahne, kabin, kulis, sigorta panosu. Kalemi senin elinin hemen yanında duruyor.', 'kaanla_plan'],
      ['ece', 'Ben solo söyleyeceğim. Sen kuliste olacaksın. Defne sahnenin önünde. Arada on adım var. On adımda her şey olur.', 'eceyle_plan'],
      [N, 'Ece planı parmaklarıyla sayıyor, on parmak, her biri bir adım. Son parmağını senin avucuna koyuyor ve bırakmıyor.', 'eceyle_plan'],
      [N, 'Kaan bir şey diyecek gibi olup başını sallıyor, Ece kaşlarını kaldırıyor ama itiraz etmiyor. “Yalnız” diyorsun ve ikisi de bu kelimeyi hiç beğenmiyor.', 'yalniz_plan'],
      [N, 'Sokağın köşesinde simitçi tezgâhını kurmuş, bir tepsi simit ve bir demlik çay. Sizi görünce el sallıyor; pazartesi ona da hayır diyemediğin için bir simit borcun var ve bunu hatırlayınca gülüyorsun.'],
      [N, 'Ece önden, biraz fazla hızlı yürüyerek okulun kapısına gidiyor. Yokuşun ortasında sen ve Kaan kalıyorsunuz; aranızda bir metre değil, yarım metre var.'],
      ['kaan', 'Bir şey diyeceğim. Bu gece her şey biterse, ya da her şey başlarsa, ki hangisi bilmiyorum...'],
      [N, 'Cümlesi yarıda kalıyor. Boncuğun olmadığı bileğini ovuşturuyor; eli ne yapacağını bilmiyor, sahibi de pek bilmiyor.']],
      ipucu: 'Kaan cümlesini sana bırakıyor. Tamamlarsan bir söz verirsin; şakaya vurursan Ece’ye yetişirsin.',
      choices: [
        { t: 'Cümlesini tamamla: “Bu gece her şey bitince, benimle bir kahve iç. Büyüsüz.”', to: 'c3', set: 'kahve_sozu', guven: { kaan: +1 }, toast: 'Kaan’ın kulakları kızardı.' },
        { t: 'Cebindeki bağcık parçasını boş bileğine bağla, bir şey söyleme', to: 'c3', set: 'boncuk', guven: { kaan: +1 } },
        { t: 'Gül: “Önce hayatta kalalım.” Ve Ece’ye yetiş.', to: 'c3', set: 'flort_kacti', guven: { ece: +1 } }] },

    c3: { set: 'bahce', bolum: 'Öğle · Okul bahçesi', on: ['defne'], lines: [
      [N, 'Kaan’ın kulakları kızarıyor. “İçerim. Sade. Seninki orta. Anlaşamayacağız” diyor ve sesi yine bunun tam tersini söylüyor.', 'kahve_sozu'],
      [N, 'Ece’nin karton ayın önünde verdiği bağcık parçasını Kaan’ın boş bileğine bağlıyorsun. Kaan bağcığa bakıyor ve bir şey söylemiyor; söylemesine gerek yok.', 'boncuk'],
      [N, 'Ece’ye yetişip koluna giriyorsun ve arkada Kaan’ın ayak sesleri yavaşlıyor. Ece kulağına fısıldıyor: “Sen kaçınca çok tatlı oluyorsun.”', 'flort_kacti'],
      [N, 'Öğle arasında Defne çınarın altındaki bankta oturmuyor, önünde ayakta, elinde termosuyla duruyor. Senin kesen omzunda asılı; bordo kadifeyi görünce midende bir şey burkuluyor.'],
      [N, 'Bahçe bugün başka; çınarın dallarına dekor ekibinin sabah erkenden astığı kâğıttan yıldızlar sallanıyor. Bir tanesi senin elinden çıktı, hayır diyemediğin o pazartesiden kalma, ve rüzgârda dönüp duruyor.'],
      [N, 'Ece’nin kâğıt uçağı hâlâ dalda, kimse indirmemiş. Kuyruğu yağmurdan biraz yumuşamış ama yerinde duruyor; bu okulda en sağlam şey o uçak olabilir. Belki de bir gün müdür onu okulun maskotu ilan eder.'],
      [N, 'Defne’nin çevresinde gösteriyle ilgili bir şeyler soran birkaç öğrenci var. Defne cevap veriyor, ama çok tuhaf cevap veriyor.'],
      ['defne', 'Sunucu sizinle konuşan kişi. Program sizinle konuşan kişinin elinde. Saat yedide herkes yerinde olsun. Sizinle konuşan kişi geç kalanı sevmez.'],
      [N, 'Öğrenciler birbirine bakıyor, biri kıkırdıyor ve Defne’nin yüzü kızarıyor. Bir kelime için ağzını açıyor ama kelime gelmiyor; elleriyle göğsünü gösteriyor, ben demek istiyor ve diyemiyor.'],
      [N, 'Dün gece telve kurudu: herkes yalnızca beni dinlesin. Fincan Defne’nin ağzından o gün en çok kullandığı kelimeyi aldı: ben.'],
      [N, 'Bir çocuk Defne’ye şakayla “Sen kimsin ya?” diye soruyor. Defne ağzını açıp kapatıyor, yeniden açıyor ve sonunda bir başkasından bahsediyormuş gibi “Gösterinin sunucusu” diyor.'],
      [N, 'Öğrenciler dağılıyor ve Defne yalnız kalıyor. Sana bakıyor ve gözlerinde ilk kez bir korku var; kendi kendine bir yabancıya dönüşmenin korkusu.'],
      ['defne', 'Biliyorsun. Değil mi? Hayır diyemeyen biri, ben diyemeyen biriyle karşı karşıya. Ne komik. Bu kişi gülmüyor ama.'],
      [N, 'Telvede Defne’ye neden diye sormuştun, o da bir kere birinin bana bakmasını istiyorum diye cevap vermişti.', 'defneye_yazdi'],
      [N, 'Pazartesi bankta onun sorusuna fincanını verir misin diye bir soruyla cevap vermiştin. Defne bugün o soruyu hatırlıyor gibi; gözü kesenin bağına gidiyor.', 'defne_takas'],
      [N, 'Pazartesi ona arkanı dönüp yürümüştün. Defne bugün de aynısını yapmanı bekliyor gibi, ayakları bir adım geride duruyor.', 'sustu']],
      ipucu: 'Defne’nin kaybettiği kelimeyi söylersen ona bir ayna tutarsın. Dolabını açarsan bir sır bulursun ama Defne’yi kaybedersin.',
      choices: [
        { t: 'Yumuşakça söyle: “Ben. Senden ben’i aldı. Biliyorum, çünkü benden de bir şey aldı.”', to: 'c3b', set: 'defne_ben', guven: { defne: +1 }, toast: 'Defne termosunu indirdi.' },
        { t: 'Ders zili çalınca Defne’nin dolabını aç, keseyi ara', to: 'c3b', set: 'dolap', guven: { defne: -1 } }] },

    c3b: { set: 'bahce', on: ['defne'], lines: [
      [N, 'Defne termosunu banka bırakıp iki elini dizlerine koyarak oturuyor ve bir süre konuşmuyor.', 'defne_ben'],
      ['defne', 'Bu kişi bunu fark etmedi. Bütün gün herkes “sen” dedi, bu kişi cevap veremedi. Bir insan kendine ne der, ben diyemeyince? Bilmiyorsun, değil mi.', 'defne_ben'],
      [N, 'Ben dedi, bir an; ağzından kayıp çıktı ve Defne ikiniz de duymamış gibi yapıyor. Sonra fark edip eliyle ağzını kapatıyor ve gözleri doluyor, bir kere. Demek fincan bile her şeyi bilmiyor.', 'defne_ben'],
      [N, 'Defne bir süre bahçeye, kâğıttan yıldızlara, dala takılı uçağa, kendi bankına bakıyor. “Babaannem bu gece gelemez. Kapıdan çıkamaz. Bu kişi bunu bile bile dileği tuttu. Bütün salon baksın, bir o bakmasın. Ne garip.”', 'defne_ben'],
      ['defne', 'Akşam. Kulis. Bu kişi seni bekleyecek. Söz vermiyor. Ama bekleyecek.', 'defne_ben'],
      [N, 'Zil çalıyor ve koridor boşalıyor. Defne’nin dolabının kilidi kırık; herkes bilir ama kimse dokunmaz. Kapağı açıyorsun ve kalbin kulaklarında atıyor.', 'dolap'],
      [N, 'Kese yok, termos yok. Ama dolabın kapağının iç yüzüne bir fotoğraf yapıştırılmış: bahçe kapısının önünde Nermin Hanım ve mikrofon gibi bir tahta kaşık tutan küçük bir kız. Nermin Hanım kıza değil, yokuşun başına bakıyor.', 'dolap'],
      [N, 'Fotoğrafın altında çocuk el yazısıyla “Bir gün bana da bakacak” yazıyor. Kapağı kapattığında Defne arkanda duruyor; hiçbir şey demiyor ve bu sefer yüzü taş gibi.', 'dolap'],
      [N, 'Merdivenden inerken Defne’nin termosu banka hiç bırakmadığını fark ediyorsun; yanından ayırmıyor, keseyi de. Peki fincanlar? Termosla birlikte sallanan çantasının içinde ince ince tıkırdıyorlar.'],
      [N, 'Öğleden sonraki dersler bir rüya gibi geçiyor. Biyoloji öğretmeni sana soru sormuyor; Nurhan Hoca koridorda cuma sınavını hatırlatmak için ağzını açıyor, sonra yüzüne bakıp vazgeçiyor. Demek o bile ara sıra merhamet ediyor.'],
      [N, 'Saat beş ve gösteriye iki saat var. Ayakların seni okuldan çıkarıp ne yapacağını bilmeden yokuş aşağı götürüyor. Bacakların bir karar vermiş, sana da sonradan haber verecekler herhâlde.']],
      next: 'c3c' },

    c3c: { set: 'sokak', bolum: 'Saat beş · Yeşil kapı', on: ['nermin'], lines: [
      [N, 'Yeşil kapının önüne geliyorsun. Gün henüz batmamış; limon ağacının gölgesi kapının çubuklarına vuruyor ve bahçenin toprağına çizgili bir hasır gibi seriliyor. Havada limon ve ıslak toprak kokusu var, bir de çok eski bir bekleyişin kokusu.'],
      [N, 'Nermin Hanım hasır sandalyede, kucağındaki örgünün şişleri hareketsiz oturuyor. Bileğinde iki mavi boncuk var; biri eski, öteki bu sabah Kaan’ın bileğinden gelmiş.'],
      ['nermin', 'Geldin. Kaan söylemişti, gelir demişti. Ben gelmez demiştim. İkimizden biri hep yanılıyor.'],
      [N, 'Sözünü hatırlıyor, bahçeden çıkaracağım demiştin. Nermin Hanım örgüsünü yere bırakıp bu sözü bir şal gibi omzuna alıyor.', 'nermine_soz'],
      [N, 'Yüz yüze demiştin. Nermin Hanım saçını taramış, topuzunu yeni bir tokayla tutturmuş, bir randevuya hazırlanır gibi; elli yıl geç kalmış bir randevuya.', 'bulusma_fikri'],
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
      [N, 'Kulisteki aynanın etrafındaki ampullerin bu sefer hepsi yanıyor; biri değiştirmiş. Ece aynanın önünde saçını tutturmaya çalışıyor ve tokası üç kez düşüyor, toka da en az Ece kadar heyecanlı.'],
      [N, 'Ece’nin üstünde annesinin genç kızlığından kalma, biraz büyük gelen lacivert bir elbise var. Bel kısmını bir çengelli iğneyle toplamış ve iğnenin ucu dışarıda kaldığı için kimse görmesin diye ceketini üstüne almış.'],
      ['ece', 'Gösteriden sonra hiçbir şey söyleme bana. Ne güzeldi, ne kötüydü, hiçbir şey. Sabah kamyonet geliyor. Ben arkama bakmadan bineceğim. Bakarsam binmem.'],
      [N, 'Ece dün gece sizin mutfak masanızda uyuyakaldı ve bu sabah kalkınca yalnızca “Hazırım” dedi. Hazır değil; aynadaki yüzü bunu açıkça söylüyor.', 'eceye_yazdi'],
      [N, 'Ece’nin adını söylemek istiyorsun ama yerinde bir boşluk var. Ece aynadan sana bakıp “Bana neden adımla seslenmiyorsun iki gündür?” diye soruyor ve cevap veremiyorsun.', 'dilek_titreme'],
      [N, 'Ece’nin adını söylemek istiyorsun ama yerinde bir boşluk var. Ece aynadan sana bakıp gülerek “Adımı mı unuttun?” diyor; gülüşü yarıda kalıyor.', 'dilek_korku'],
      [N, 'Ece’nin dünyanın en güzel sesi hâlâ boğazında. Sabah çay demlerken mırıldanmış ve mutfak penceresi çatlamış; bunu gülerek anlatıyor, ama gözleri gülmüyor.', 'dilek_ses'],
      [N, 'Ece seçmede yarıda bıraktığı şarkıyı bu gece yedek solist olarak, koronun içinden, tek bir kıtada söyleyecek. Bir kıta, ama ona koca bir şarkı gibi geliyor.', 'kaan_pesinde'],
      [N, 'Kulisin köşesinde, karton ayın arkasında biri gösteri için çay demlemiş; ocağın üstündeki demlik tıkırdıyor ve kokusu tozun ve makyajın kokusuna karışarak kulise yayılıyor.'],
      [N, 'Ece taşınacağını o ilk gece, senin fincanla bildiğini öğrenmişti ve bunu bir kez bile sana kızarak söylemedi. Bu gece de söylemiyor, ama aynadaki bakışı bir saniye fazla kalıyor.', 'tasinma_acik'],
      [N, 'Ece tokasını sonunda tutturup aynadan sana dönüyor ve dudakları kıpırdıyor. Bir şey sormak istiyor ve sen o soruyu biliyorsun: neden bana hep bir şeyleri söylemedin?']],
      ipucu: 'Bu gece Ece’ye ne söylersen, o yarın sabah kamyonete onunla binecek. Gerçeği, sessizliği ya da bir isteği.',
      choices: [
        { t: 'Her şeyi anlat: fincanı, dilekleri, anneanneni, Nermin Hanım’ı, kaybettiğin kelimeleri', to: 'c4b', set: 'ece_her_sey', guven: { ece: +1 }, toast: 'Ece tokasını çıkarıp avucuna aldı.' },
        { t: 'Hiçbir şey söyleme. Sadece saçını düzelt: “Gösteriye odaklan.”', to: 'c4b', set: 'ece_habersiz' },
        { t: 'Sor: “Gitmesen olmaz mı?”', to: 'c4b', set: 'gitme_dedi', guven: { ece: -1 }, toast: 'Ece bunu unutmayacak.' }] },

    c4b: { set: 'gazino', on: ['ece'], lines: [
      [N, 'Anlatıyorsun: doğum günü gecesini, telveyi, hayır kelimesini, yeşil kapıyı, elli yıllık bir dileği. Ece aynanın önünde bir kez bile sözünü kesmeden dinliyor.', 'ece_her_sey'],
      ['ece', 'Yani, kelimesi kelimesine, beni o kadar seviyorsun ki benim için bir kelime kaybettin. Bunu sen mi söyledin, ben mi uydurdum?', 'ece_her_sey'],
      [N, 'Ece bir süre susuyor, sonra aynaya dönüp tokasını yeniden takıyor ve elleri titremiyor. “Tamam. Şimdi her şeyi biliyorum. Bilmek, korkmaktan daha az korkunç.”', 'ece_her_sey'],
      [N, 'Ece seni bu sefer kucaklamıyor, alnını alnına dayıyor ve öyle kalıyorsunuz. Arkadan biri “Beş dakika!” diye bağırıyor, tam da en güzel yerde.', 'ece_her_sey'],
      [N, 'Ece’nin arkadan kayan saç tutamını düzeltiyorsun. Ece aynadan sana bakıp gözlerini kısıyor; bir şey olduğunu biliyor ama sormuyor, bu gece sormamayı seçiyor, tıpkı senin gibi.', 'ece_habersiz'],
      ['ece', 'Tamam. Odaklandım. Bak, odaklandım. Gözlerim böyle odaklanıyor.', 'ece_habersiz'],
      [N, 'Ece dönüyor; gözleri bir an kocaman açılıyor, sonra kısılıyor. Ağzı açılıyor, bir şey söyleyecekken söylemiyor ve tokayı yere atıyor.', 'gitme_dedi'],
      ['ece', 'Bunu bana neden şimdi soruyorsun? Kamyonete on beş saat kala. Bunu sorma hakkın yoktu. Sen de biliyorsun.', 'gitme_dedi'],
      [N, 'Ece’nin sesi titriyor ve bu sefer şarkıdan değil. Kulisin kapısı açılıyor ve kulaklığında ışık yanan Defne başını içeri uzatıyor.', 'gitme_dedi'],
      [N, 'Salondan beş dakika zili geliyor. Koridorda koşuşturma, birinin “Kostümüm nerede?” diye bağırışı, bir kahkaha; kulisin perdesi rüzgârla kabarıp iniyor.'],
      [N, 'Defne elinde programla kulisin kapısında duruyor. Kese artık omzunda değil, nerede? Termos elinde, kapağı açık ve buhar yükseliyor.'],
      ['defne', 'Gösteri başlıyor. Yerlerinize. Saat yedi. Gösteride.']],
      next: 'c4a' },

    c4a: { set: 'gazino', bolum: 'Perde arkası · Yedi’ye beş var', on: ['kaan'], lines: [
      [N, 'Perdenin arkası toz ve ter kokuyor. Kalın kumaşın öbür yanından salonun uğultusu geliyor: sandalye gıcırtıları, bir bebek, birinin öksürüğü ve kapıdan içeri süzülen soğuk.'],
      [N, 'Kaan kabinden inmiş, perdenin kenarında, elinde ışığı yere dönük bir el feneriyle duruyor. Seni görünce feneri kapatıyor ve karanlıkta yalnızca gözleri kalıyor.'],
      ['kaan', 'Bir şey söyleyeceğim ve sonra sahneye gideceğim, yani ışığa. Sana söylemem gereken şey kabinde söylenmez.'],
      ['kaan', 'Buraya cezve için geldim. Bunu biliyorsun. Ama yarın cezve kimdeyse kimde olsun, ben yine bu okula geleceğim. Yine o yokuştan çıkacağım. Simitçinin önünden geçerken yine yavaşlayacağım.'],
      [N, 'Kaan bunu söylerken sesi titremiyor; bir şeyi çok kez prova etmiş birinin değil, bir şeyi ilk kez söyleyen birinin sesi bu. Sana bakarken gözlerini bir kez bile kırpmıyor.'],
      [N, 'Kaan’ın bileğinde senin bağladığın bağcık duruyor; parmağıyla düğümünü yokluyor, sağlam.', 'boncuk'],
      [N, 'Kaan kahve sözünü hatırlatmıyor, ama ceketinin cebinden iki şeker çıkarıp avucuna koyuyor; biri sade için, biri orta için. Şakası bu ve tam da onun şakası.', 'kahve_sozu'],
      [N, 'Kaan yokuşta yarım bıraktığı cümleyi bu kez de bitirmiyor. Bitirmesini beklediğini ona belli etmiyorsun, ama ikiniz de biliyorsunuz.', 'flort_kacti'],
      [N, 'Biri perdenin önünden geçince kumaş dalgalanıyor ve bir şerit ışık ikinizin yüzüne vuruyor. Kaan gözlerini kısmıyor; ışık geçiyor, karanlık geri geliyor, ama bu sefer daha yakın.'],
      [N, 'Kaan bir an daha bekliyor, sonra eğilip alnını bir saniyeliğine, bir nefeslik süre omzuna dayıyor. Sonra çekiliyor, feneri yakıyor ve kabinin merdivenine yürüyor.'],
      [N, 'Perdenin öbür yanında salon susuyor. Defne’nin topuk sesleri sahnenin ortasına doğru gidiyor, mikrofon cızırdıyor ve bir nefes duyuluyor.']],
      next: 'c5' },

    c5: { set: 'gazino', bolum: 'Gösteri · Saat yedi', mood: 'gergin', on: ['defne', 'ece', 'kaan?kaanla_plan'], lines: [
      [N, 'Salon tıklım tıklım: ön sırada öğretmenler, arkada veliler, en arkada ayakta duran kardeşler. Kapının yanında Nurhan Hoca bir programı yelpaze gibi sallıyor, koridorda bir dede kırmızı ışığı yanan kamerasıyla duruyor, torununun her saniyesini arşivlemeye kararlı. Havada parfüm, ter ve heyecan kokusu birbirine karışmış.'],
      [N, 'Perde açılıyor ve Defne sahnenin önüne çıkıp mikrofonu alıyor. “Hoş geldiniz” diyor.'],
      [N, 'Ve bir şey oluyor: salondaki bütün başlar aynı anda, aynı açıyla Defne’ye dönüyor, bir ayçiçeği tarlası gibi. Kimse kıpırdamıyor, bir bebeğin ağlaması bile yarıda kesiliyor.'],
      [N, 'Defne programı okuyor ve her kelimesi salonun içinde altın bir iplik gibi geziniyor. Koro sahneye çıkıp söylemeye başlıyor ama kimse duymuyor; bütün gözler hâlâ Defne’de ve koro sessiz bir akvaryum gibi ağzını açıp kapatıyor.'],
      [N, 'Şiir okuyan çocuk sözleri kolunun içinden okuyor ve kimse dinlemiyor; skeçteki iki öğrenci birbirine bağırıyor ve kimse dinlemiyor. Defne aralarda tek bir cümle söylüyor ve salon gülüyor, alkışlıyor, ağlıyor.'],
      [N, 'Yalnızca Defne; kelimesi kelimesine, herkes, yalnızca, onu.'],
      [N, 'Kulisin aralığından Defne’nin yüzünü görüyorsun. Gülümsüyor ama gülümsemesi yerinde durmuyor; bin kişi ona bakıyor ve o hiçbirinin gözünde kendini bulamıyor, çünkü bakışlar ona değil, dileğe yapışmış.'],
      [N, 'Defne sahnenin önünde bir an susuyor ve salon da susuyor. Defne öksürüyor; salon kıpırdamıyor, öksürüğünü bile dinliyor. Defne’nin eli mikrofonun sapında beyazlıyor.'],
      [N, 'Ön sırada Nurhan Hoca, şiir yazdığı programı dizinin üstünde unutmuş, ağzı hafif açık Defne’ye bakıyor; müzik öğretmeni de öyle. Kapının yanındaki dede kamerasını Defne’ye çeviriyor ve kırmızı ışık yanıyor; torunu kimdi, artık hatırlamıyor bile.'],
      [N, 'Sen dinleyebiliyorsun, çünkü dilek gösteriyi izleyenler için ve sen izlemiyorsun, kulisin perdesinin arkasındasın. Bir de kabinde Kaan’ın gözleri seninkileri arıyor.'],
      [N, 'Ece’nin dünyanın en güzel sesi bile bu dileğin altında boğulacak; dilek dileğe karşı ve daha yeni olan kazanıyor.', 'dilek_ses'],
      [N, 'Kapanış şarkısına yirmi dakika var. Ece kulisin karanlığında, elinde mikrofonla sana bakıyor; onu kimse dinlemeyecek, yalnızca sen dinleyeceksin. Yetecek mi?'],
      [N, 'Gösteride; Defne bu kelimeyi seçti. Gösteri sürdükçe dilek sürüyor. Peki ya gösteri durursa?']],
      ipucu: 'Dilek yalnızca gösteride geçerli. Gösteriyi durdurmanın birden çok yolu var; her biri salonda başka bir iz bırakır.',
      choices: [
        { t: 'Kaan’a işaret ver, sigorta panosuna koş, salonun ışıklarını kes', to: 'c5b', set: 'isik_kesti', guven: { kaan: +1 } },
        { t: 'Projeksiyonun bilgisayarına koş, perdeye kocaman yaz: “ARA”', to: 'c5b', set: 'yazi_perdede', guven: { defne: +1 } },
        { t: 'Koridordaki yangın alarmının camını kır', to: 'c5b', set: 'alarm', guven: { anne: -1 } }] },

    c5b: { set: 'gazino', mood: 'gece', on: ['defne'], lines: [
      [N, 'Sigorta panosunun kapağı paslı. Kaan kabinden inip yanında bitiyor, kolunu kapağa dayayıp açıyor; ana şalteri ikiniz birden indiriyorsunuz.', 'isik_kesti'],
      [N, 'Salon kapkaranlık oluyor. Bir saniyelik sessizlikten sonra bin kişi aynı anda nefes alıyor; biri “Ne oluyor?” diye soruyor ve yanındaki ona cevap veriyor. Birbirlerini duyuyorlar; gösteri durdu.', 'isik_kesti'],
      [N, 'Kabinin merdivenini ikişer ikişer çıkıyorsun ve kapı kilitli değil. İçeride projeksiyon makinesinin fanı vınlıyor, ekran mavi.', 'yazi_perdede'],
      [N, 'Projeksiyonun bilgisayarı kabinin köşesinde duruyor. Klavyeye büyük harflerle ARA yazıyorsun ve perdede beş metrelik, kocaman, beyaz üç harf beliriyor.', 'yazi_perdede'],
      [N, 'Söylersen olur, yazarsan gider. Salon yazıyı okuyor; kimse dinlemiyor ama herkes okuyor. Ara, kelimesi kelimesine; gösteriye ara verildi ve başlar yavaş yavaş Defne’den ayrılıp birbirine dönüyor.', 'yazi_perdede'],
      [N, 'Koridor boş. Duvardaki kırmızı kutunun üstünde “Yalnızca acil durumda” yazıyor. Bu bir acil durum mu? Kelimesi kelimesine, kesinlikle evet.', 'alarm'],
      [N, 'Alarmın camı parmaklarının arasında kırılıyor ve zil bütün okulu sarıyor. Bin kişi aynı anda ayağa kalkıp kapılara akıyor; gösteri durdu. Biri parmağını kesti: sen.', 'alarm'],
      [N, 'Kalabalık bahçeye dökülürken herkes birbirine bağırıyor ve birbirini duyuyor; dilek gösteride geçerliydi ve gösteri yok. Elinden bir damla kan bahçenin taşlarına düşüyor.', 'alarm'],
      [N, 'Salonda bir anlığına herkes kendisi oluyor. Nurhan Hoca ön sırada yanındakine “Ben ne yapıyordum az önce?” diye soruyor, bir anne kucağındaki çocuğa ilk kez görüyormuş gibi bakıyor, müzik öğretmeni gözlüğünü çıkarıp siliyor.'],
      [N, 'Birileri gülüyor, birileri söyleniyor. Kimse ne olduğunu bilmiyor ama herkes bir şeyin geçtiğini biliyor, bir sarhoşluktan uyanır gibi. Arka sıralarda biri telefonuna bakıp son yarım saatte neden hiç mesaj atmadığını anlamaya çalışıyor.'],
      [N, 'Karanlıkta kulisin kapısı bir kez açılıp kapanıyor ve karton ayın arkasından bir ses geliyor; bir hıçkırık. Defne.'],
      [N, 'Sesin geldiği yere, karton ayın arkasına yürüyüp telefonunun ışığını yakıyorsun. Işık önce gümüş kenarlı aya, sonra yere vuruyor.'],
      [N, 'Defne kuliste, aynanın önünde yere oturmuş; kucağında kese, yanında termos, kulaklığı boynunda ve ışığı sönük. Fincanlardan biri elinde ters çevrilmiş, ama işe yaramamış.'],
      ['defne', 'Çevirdim. Çevirdim, çevirdim. Telve kurumuş. Dönmüyor. Bu kişi... Ben... Kimse bana bakmıyordu zaten. Bana değil, dileğe bakıyorlardı. Babaannem gelmedi bile. Gelemez.'],
      [N, 'Kulisteki aynanın ampulleri sönük; yalnızca acil çıkış tabelasının yeşil ışığı var. Defne’nin yüzü yeşil, gözleri kırmızı ve termosun buharı ikinizin arasında yükseliyor.'],
      [N, 'Defne ben dedi, bir kez, ağlarken; fincanın bilmediği yerler var. Kendi dileğini geri almak için fincanı ters çeviriyor ve geri alamıyor, tıpkı elli yıl önce anneannenin yaşadığı gibi.']],
      ipucu: 'Kese Defne’nin kucağında, termos yanında. Nasıl alırsan al, bu kapıdan bir şeyle çıkacaksın. Defne’yi yanına alırsan iki fincanın ikisi de seninle gelir.',
      choices: [
        { t: 'Keseyi kucağından çek al, termosu kap, kapıya koş', to: 'c6', set: ['zorla', 'fincan_bizde'], guven: { defne: -1 } },
        { t: 'Yanına diz çök: “Birlikte bozalım. Senin fincanın, benim fincanım. Babaannen kapıda bekliyor.”', to: 'c6', if: 'defne>=3', set: ['defne_ortak', 'fincan_bizde'], guven: { defne: +1 }, toast: 'Defne termosu sana uzattı.' },
        { t: 'Kaan’ın uzanan elini tut; keseyi ikiniz alın, Defne’ye bir şey söylemeden', to: 'c6', if: 'kaan>=4', set: ['kaanla_aldi', 'fincan_bizde'], guven: { kaan: +1 } }] },

    c6: { set: 'sokak', bolum: 'Gece · Yokuş', mood: 'gece', on: ['kaan?kaanla_plan', 'anne?anne_geliyor'], lines: [
      [N, 'Kese göğsüne bastırılı, termos elinde, yokuş aşağı koşuyorsun ve sıcaklık avucunu yakıyor. Cezvede pişen kahve soğuyana kadar cezvenindir; ama ne kadar zaman, on dakika mı, beş mi?'],
      [N, 'Defne arkanda kaldı. Kapıda “Bekle” diye bağırdı, sen beklemedin ve sesi yokuşun başında kayboldu.', 'zorla'],
      [N, 'Defne yanında koşuyor; kurdelesi çözülmüş, saçı yüzünde. Termosu sana o verdi ve nefes nefese “Daha sıcak. Sabah koydum. Babaannemin cezve fincanı gibi bir termos” diyor.', 'defne_ortak'],
      [N, 'Kaan’ın eli hâlâ elinde, bırakmayı unuttunuz. Yokuşun virajında ayağın kayıyor ve Kaan seni tutuyor; kesenin bağı ikinizin parmaklarına dolanıyor.', 'kaanla_aldi'],
      [N, 'Kaan yanında; defterine çizdiği salon planı işe yaradı ve şimdi kafasında başka bir plan çiziyor, gözleri yokuşun sonunda.', 'kaanla_plan'],
      [N, 'Ece kulisin kapısına kadar seninle koşup orada durdu. “On adım. Senin on adımın yokuşta. Benimki sahnede. Kapanış şarkısı benim, dinleyen olmasa da” dedi ve karanlığa geri döndü.', 'eceyle_plan'],
      [N, 'Yokuşun asfaltı ıslak; sen salondayken bir yağmur geçmiş. Lambaların ışığı su birikintilerinde ikiye katlanıyor ve her adımda bir lamba ayağının altında kırılıyor. Ayakkabıların su alıyor, ama şu an bunu dert edecek bir kelimen bile yok.'],
      [N, 'Anneannen yokuşun ortasında, sokak lambasının altında, mor hırkası ve terlikleriyle, bir eli duvarda duruyor. Elli yıl sonra bu yokuşu ilk kez iniyor ve koluna girmeni bekliyor.', 'anne_geliyor'],
      [N, 'Yokuşun başında anneannenin penceresi aydınlık, perde aralık ve arkasında bir gölge var. Gelmedi; sen gelme demiştin.', 'tek_basina'],
      [N, 'Yokuşun ortasındaki bakkal kepengini indirmiş ama içeride ışık yanıyor; camın arkasından sana bakıp bir şey anlamış gibi başını sallıyor. Mahalle uyumuyor, mahalle bekliyor.'],
      [N, 'Ve yokuşun sonunda yeşil kapı. Kapının arkasında, bahçenin içinde, beyaz çizginin tam üstünde bileğinde iki mavi boncukla, bastonuna yaslanmış Nermin Hanım duruyor.']],
      next: 'c7' },

    c7: { set: 'sokak', bolum: 'Yeşil kapı', mood: 'gece', on: ['nermin', 'anne?anne_geliyor'], lines: [
      [N, 'Anneannen kapının önünde, Nermin Hanım kapının arkasında duruyor; aralarında yeşil boyalı demir çubuklar ve elli yıl var.', 'anne_geliyor'],
      ['nermin', 'Saniye. Hâlâ hırka giyiyorsun. Hâlâ mor.', 'anne_geliyor'],
      [N, 'Anneannen hırkasının önünü kapatıyor. Elli yıl sonraki ilk cümle bir hırka hakkında; bu kadar basit, bu kadar zor.', 'anne_geliyor'],
      ['anne', 'Nermin. Hâlâ bastonsuz durabiliyorsun. Bırak onu.', 'anne_geliyor'],
      [N, 'Anneannenin yüzünde bir şey kırılıp yeniden toparlanıyor, bir fincanın kenarındaki çatlak gibi; dökmez ama hep oradadır.', 'anne_geliyor'],
      [N, 'Nermin Hanım bastonu bırakıyor ve bir an sallanıyor. Anneannen elini çubukların arasından uzatıyor, Nermin Hanım tutuyor; iki el, bir kapı, elli yıl.', 'anne_geliyor'],
      [N, 'Anneannen bir şey söylemek istiyor ve dudakları o kelimenin şeklini alıyor; bir kez, iki kez, ama ses yok. Nermin Hanım elli yıldır beklediği gibi bekliyor.', 'anne_geliyor'],
      [N, 'Nermin Hanım kapının arkasında, gözleri senin arkana, yokuşun başına, bir pencereye bakıyor; kimse gelmiyor.', 'tek_basina'],
      [N, 'Anneanneni evde bırakmıştın ve şimdi yokuşun başına, onun penceresine bakıyorsun. Perde bir kez kıpırdıyor; belki rüzgâr, belki değil.', 'tek_basina'],
      ['nermin', 'Saniye gelmedi. Tabii. Gelseydi şaşırırdım. Elli yıl sonra şaşırmak, kalbe iyi gelmez.', 'tek_basina'],
      [N, 'Kapıda verdiğin sözü, sizi bu bahçeden çıkaracağım dediğini hatırlıyorsun; Nermin Hanım da hatırlıyor ve gözü termosta.', 'nermine_soz'],
      [N, 'Yüz yüze konuşun demiştin ve işte, kapının iki yanındalar.', 'bulusma_fikri'],
      [N, 'Kaan biraz geride duruyor ve babaannesine yaklaşmıyor; bu anın onun olmadığını biliyor. Ama elleri artık ceplerinde değil, yanında, bir şey tutmaya hazır.'],
      [N, 'Yokuşun başından, salonun açık pencerelerinden bir ses yükseliyor: bir mikrofon, bir müzik. Gösteri yeniden başlamış ve dilek onunla birlikte uyanıyor; salon yine yalnızca birini dinleyecek.'],
      [N, 'İki kadın bir süre konuşmuyor, sonra Nermin Hanım önce sessiz, sonra yüksek sesle gülüyor ve anneannen de gülüyor. Neye güldüklerini bilmiyorsun; belki elli yıl önceki bir şakaya, merdivenin altındaki hademeye, bir şarkının çatlak yerine.', 'anne_geliyor'],
      ['nermin', 'Biliyor musun Saniye, ben o gün Ankara’ya gitmek istemiyordum zaten. Babam istiyordu. Sen dilek tutmasaydın, ben ağlayarak gidecektim. Kaldım. Ağlayarak kaldım.', 'anne_geliyor'],
      ['anne', 'Seni burada bıraktım. Kelimesi kelimesine. Ben de kaldım, Nermin. O yokuşun başında. Bir adım bile inemedim. Ben senden özgür değildim.', 'anne_geliyor'],
      [N, 'Nermin Hanım torununu, Kaan’ı değil, Defne’yi soruyor: “Defne nerede?” Sesi bir an titriyor. “O kız bana hep bir şey söylemek ister de ben hep pencereye bakarım. Bilirim. Bildiğim için bakarım.”'],
      [N, 'Bahçedeki limon ağacından bir limon düşüp çizginin üstüne yuvarlanıyor, çizgiyi geçiyor ve kapının önünde, kaldırımda duruyor. Nermin Hanım ona bakıyor; limon geçebiliyor, o geçemiyor.'],
      [N, 'Termos elinde ılık, artık daha sıcak değil. Kese açık; iki mineli fincan, bir bakır cezve ve bir dolumluk kahve. İki fincan, bir dönüş, bir dilek.']],
      ipucu: 'Anneannenin kelimesi elli yıldır kayıp. Yazdırırsan kendi eliyle söyler; senin ağzından çıkarsa Nermin onu senden duyar.',
      choices: [
        { t: 'Anneannene kalemini uzat: “Söyleyemiyorsan yaz. Yazarsan gider.”', to: 'c8', if: 'anne_geliyor', set: 'ozur_yazi', guven: { anne: +1 }, toast: 'Anneannen kâğıdı katladı.' },
        { t: 'Nermin Hanım’a dön: “Anneannem diyemiyor. Ben diyeyim. Özür dilerim.”', to: 'c8', set: 'ozur_sen', guven: { kaan: +1 } },
        { t: 'Hiçbir şey söyleme, termosun kapağını aç', to: 'c8', set: 'kapi_sustu', guven: { ece: +1 } }] },

    c8: { set: 'sokak', mood: 'sihir', on: ['nermin', 'anne?anne_geliyor', 'kaan?fincan_bizde', 'lal'], son: true, lines: [
      [N, 'Anneannen kalemi alıp gösteri programının arkasına titrek harflerle bir kelime yazıyor, katlıyor ve çubukların arasından uzatıyor. Nermin Hanım açıyor ve okuyor; gözlüğü yok, okumuyor, biliyor.', 'ozur_yazi'],
      [N, 'Anneannenin yerine, kendi ağzından “Özür dilerim” diyorsun. Nermin Hanım önce sana, sonra anneannene, sonra yine sana bakıyor. “Saniye de böyle derdi. Hiçbir zaman demedi ama böyle derdi.”', 'ozur_sen'],
      [N, 'Termosun kapağını açıyorsun ve kimse bir şey demiyor. Buhar yükselip çubukların arasından bahçeye süzülüyor, limon ağacının yaprakları kıpırdıyor.', 'kapi_sustu'],
      [N, 'Cezveyi keseden çıkarıyorsun; bakır, yokuşun lambası altında kızıl kızıl parlıyor. İçi boş ama hâlâ ılık ve sabah Defne’nin elinde pişmiş kahvenin kokusu duruyor.'],
      [N, 'Kese açık; sapında S ve N harfleri, aralarında çizikli kalp. İki fincan yan yana, kulpları birbirine dönük, iki eski arkadaş gibi.'],
      [N, 'Yokuşun başından Ece’nin sesi geliyor, kapanış şarkısı. Gösteri yeniden başladı, dilek de; ama sen salonda değilsin, buradan duyuyorsun. Kendi sesi, titrek, çatlak yere yaklaşıyor.'],
      [N, 'Fincanlar keseden çıkarken birbirine değiyor ve termosun yanından porselenin porselene değdiği bir tıkırtı geliyor. İki fincan, elli yıl sonra ilk kez aynı yerde; biri ötekine bir şey söylüyor gibi.'],
      [N, 'Ve aklının en karanlık köşesinde bir cümle bekliyor, anneannenin elli yıl önce söylediği. Bir kez söylesen Ece pazar sabahı kamyonete binemez; kelimesi kelimesine.'],
      [N, 'Elindeki termosun ağırlığı değişiyor; belki kahve soğudukça hafifliyor, belki sen ağırlaşıyorsun. Gece yarısına daha çok var, ama yokuşun bütün lambaları bir an titreşiyor.'],
      [N, 'Kaan yanında, termosu tutan eline bakıyor, yüzüne bakmıyor. Ne seçersen seç yanında kalacağını söylemiyor, gösteriyor.', 'kaan>=4'],
      [N, 'Nermin Hanım’ın gözleri termosta değil, senin yüzünde; elli yıl önce bir kızın yüzünde gördüğü bir şeyi arıyor, bir dileğin kelimelerini tartan bir yüzü.'],
      [N, 'Anneannen Nermin’in elini bırakmadan sana dönüyor; gözleri seçimin senin olduğunu söylüyor, cezvenin sahibi sensin.', 'anne_geliyor'],
      [N, 'Defne de burada, yokuşu seninle indi ama babaannesine yaklaşmıyor; kapıdan üç adım geride, kurdelesini parmağına dolayarak bekliyor. Nermin Hanım onu görüyor, bir şey diyecek gibi oluyor ama demiyor; gözlerini ondan ayırmıyor.', 'defne_ortak'],
      [N, 'Yokuşun başında kalan Defne’yi düşünüyorsun; elinden kese çekilirken parmakları nasıl açıldı, hiç direnmedi. Bunu şimdi fark ediyorsun.', 'zorla'],
      [N, 'Termos ılık, soğumak üzere. Bir dolum, bir dönüş; bir dilek ya da hiçbir şey. Yokuşun başında Ece nakaratın yüksek yerine geliyor, duruyor ve bekliyor.'],
      [N, 'Termosun kapağını çeviriyorsun ve kahve iki fincana akıyor, önce birine, sonra ötekine, tam yarı yarıya. Buhar iki ince iplik gibi yükselip yukarıda birbirine dolanıyor.'],
      [N, 'Fincanları kaldırıyorsun; kulpları parmaklarının arasında ılık. Ağzını açıyorsun ve dilin bir cümlenin ilk kelimesine dokunuyor.'],
      [N, 'Ve tam o anda yokuşun dibinden ağır, eski, öksürür gibi bir motor sesi geliyor. Siyah, uzun burunlu bir araba köşeyi dönüp yeşil kapının önünde duruyor; farları sönüyor, motor susuyor. Mahallede böyle bir araba en son bir düğün konvoyunda görülmüştü, o da yanlış sokağa girmişti.'],
      [N, 'Arka kapı açılıyor ve kaldırıma önce bir baston değil, ince, sivri topuklu bir ayakkabı iniyor; sonra kürk yakalı, uzun, gece mavisi bir palto, sonra bir kadın.'],
      [N, 'Uzun boylu ve dimdik; saçları gümüş, sıkı bir topuzda, topuzun yanında solgun bir orkide var. Boynundaki ince zincirin ucunda avuç içi kadar, parlak, gümüş bir cezve sallanıyor.'],
      ['lal', 'İyi akşamlar. Geç kalmadım, değil mi? Elli yıldır hiçbir yere geç kalmadım.'],
      [N, 'Kadın zincirdeki cezveyi iki parmağıyla kaldırıp ağzını yokuşa çeviriyor. Bütün sokak lambaları aynı anda bir kez titreşip kısılıyor ve elindeki fincanlar bir anda buz kesiyor.'],
      [N, 'Kahvenin buharı yarı yolda kesiliyor; fincanın içinde kahvenin yüzü kararıp donuk bir aynaya dönüyor. Parmakların porselene yapışacak kadar üşüyor.'],
      ['lal', 'Cezvede pişen kahve soğuyana kadar cezvenindir. Soğudu işte. Artık kimsenin değil. Elli yıllık bir hesap, sabahtan kalma bir termosla kapanmaz, {kh}.'],
      ['nermin', 'Sen. Sen hâlâ yaşıyor musun?'],
      ['lal', 'Yaşıyorum Nermin. Şarkı da söylüyorum. Sen hâlâ o çizginin üstünde duruyorsun, görüyorum. Yorulmadın mı?'],
      [N, 'Anneannen kadına bakıyor ve yüzündeki bütün kan çekiliyor. Nermin’in elini bırakmıyor, aksine daha sıkı tutuyor, elli yılın ortasına üçüncü biri girmiş gibi.', 'anne_geliyor'],
      ['lal', 'Saniye. Hırkan hâlâ mor. Kelimen de hâlâ bende, biliyorsun. Hiç sormadın. Elli yılda bir kere bile sormadın.', 'anne_geliyor'],
      [N, 'Yokuşun başında anneannenin penceresi aydınlık. Kadın başını kaldırıp oraya bakıyor ve eğilip selam verir gibi yapıyor; perde kıpırdamıyor.', 'tek_basina'],
      [N, 'Kadın sana dönüyor; gözleri kahverengi değil, neredeyse gümüş. Yüzüne bir telvenin içine bakar gibi bakıyor ve aradığını bulmuş gibi hafifçe gülümsüyor.'],
      ['lal', 'Hayır diyemiyorsun, değil mi? Biliyorum. O kelime benim rafımda. Yanında iki tane daha var. Biri bir ad. Biri ben.'],
      [N, 'Kadın palto cebinden krem rengi, kenarları yaldızlı bir kart çıkarıp donmuş fincanın tabağına bırakıyor. Üstünde kabartma harflerle Gümüş Fincan Gazinosu yazıyor, altında sahil yolunda bir adres.'],
      [N, 'Kartın arkasına elle küçük bir kalp çizilmiş ve ortasından bir çizik geçiyor; cezvenin sapındaki kalbin aynısı.'],
      ['lal', 'Yarın akşam. Ocak toplanıyor. Cezveni getir. Ya da getirme; o zaman Ocak sana gelir. Hangisi daha kibar, sen karar ver.'],
      [N, 'Kadın arabaya biniyor. Kapı kapanmadan önce anneannenin radyosundaki nakaratı mırıldanıyor; yüksek yere geliyor ve tam orada, kusursuz, hiç çatlamadan tutuyor. Bazı insanlar en dramatik çıkışı bile vokal gösterisine çevirir.'],
      [N, 'Araba yokuşun dibinde kayboluyor ve lambalar yeniden parlıyor. Fincanların içinde kahve değil, hiç ıslak olmamış gibi simsiyah, kuru bir telve var artık.'],
      [N, 'Ve yokuşun başından, salonun açık pencerelerinden gelen ses kesiliyor. Ece’nin sesi nakaratın yüksek yerinde, tam orada; bir nota yarıda kalıyor ve geri gelmiyor.'],
      [N, 'Cebindeki telefon titriyor ve ekranda Ece’nin adı yanıyor. Açıyorsun; bir nefes, uzakta bir alkış, sonra Ece’nin fısıltısı: “Kamyonet gelmeyecek. Ben bir şey yaptım.”'],
      [N, 'Ve gece, tam bu cümlenin ortasında, devam edecek.']],
      gelecek: 'Gelecek bölümde: Raftaki Şişeler. Sahil yolunda bir gazino, rafında kayıp kelimeler. Ve Ece’nin sana söylemediği bir dilek.' },

  }
};
