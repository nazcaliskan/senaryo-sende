import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 5: "Kar Tatili"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen), apartman (mumlu merdiven boşluğu), sokak (karlı yokuş), kafe (köşedeki kahveci).
// KARAKTERLER: yigit, bulent, ceren, arda, selin (telefonda).
// Okunan önceki bayraklar: k1_tweet_at, k3_dm_ozur / _sil / _yok, k4_post_isimli / _isimsiz / _yok, k4_ara_ceren,
//   k2_teklif_red / _dusun / _metin, kaan_kayit, konser_evet / konser_hayir.
// Büyük kararlar: k5_yigit_itiraf / k5_yigit_inkar / k5_yigit_sir (e0), k5_ceren_soyle / k5_ceren_sakla (e1b).
// Genişletme (2026-12): e1t Tophane'deki teyzenin kombisi yine durdu, görüntülü tamir (g5_teyze_tut / g5_teyze_yigit -> e1b).
// Sonraki bölümlerin okuduğu küçük bayraklar: ceren_bilir (k5_ceren_soyle ile), selin_kar_ara / selin_kar_sessiz,
//   kar_ceren / kar_arda / kar_ucu, nota_sen / nota_sus / nota_ceren, g5_pasa_iz.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 'k5_kar', ad: 'Kar tatili', alt: 'İstanbul bir metre karın altında, elektrikler gidip geliyor. Kimse bir yere gidemiyor; sırlar da.',
      adimlar: [{ id: 'yigit', ad: 'Yiğit’e cevap ver' }, { id: 'soz', ad: 'Yiğit’e bir söz ver' }, { id: 'nota', ad: 'Arda’nın parçasına bir son bul' }, { id: 'pasa', ad: 'Paşa’yı bul' }],
      gerek: 3,
      odul: { guven: { yigit: +1 }, not: 'Yiğit sana daha çok güveniyor · sezon ipucu: o hesaba senden başka biri de girebiliyor.' } }],
  onceki: [
    ['Gaz gecesinde ilk Ceren’i aradın. Beş dakikada geldi.', 'k4_ara_ceren'],
    ['Gaz gecesinde ilk 187’yi aradın. Ceren yine de geldi.', 'k4_ara_187'],
    ['Kaan Bey’in telefon konuşmasını kaydettin.', 'kaan_kayit'],
    ['Gaz gecesini IsıPlus’ın adıyla yazdın. Ceren’in telefonu susmadı.', 'k4_post_isimli'],
    ['Gaz gecesini isim vermeden yazdın.', 'k4_post_isimsiz'],
    ['Gaz gecesini yazmadın. Ceren sana teşekkür etti.', 'k4_post_yok'],
    ['Yiğit laptopunun ekranını gördü. “Bu sizin hesabınız mı?” diye sordu.']],
  nodes: {
    g5soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Beş katlı bir apartmanın her sahanlığında bir mum yanıyor. Komşular battaniyelere sarınmış, basamaklarda oturuyor.'],
      [N, 'Üçüncü katta bir çello çalıyor. Altı aydır her gece aynı notada duran parça yine o notaya geliyor ve yay tellerin üstünde, havada kalıyor.'],
      [N, 'Beş kat boyunca kimse nefes almıyor. Biri bu sessizliği bozacak, ama önce bir çırağa bir cevap vermen gerekiyor.']],
      next: 'e0' },

    e0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 5 · Kar Tatili', on: ['yigit'], soru: 'Yiğit’e ne diyeceksin?', lines: [
      [N, 'Yiğit karşında duruyor, boyoz poşeti hâlâ elinde. Sorusu ortada asılı kalmış: “Bu sizin hesabınız mı?”'],
      ['yigit', 'Ötzi’yi de siz yazdınız. Kombiniz o gece ölmüştü. Ben aptal mıyım, şimdi mi anlıyorum?', 'k1_tweet_at'],
      ['yigit', 'Bana özür yazan sizdiniz. “Ustandan benim yerime özür dile” diyen. Bizim banyoda, bizim yanımızda.', 'k3_dm_ozur'],
      ['yigit', 'Videoyu siz sildiniz. Bana bir kelime yazmadan.', 'k3_dm_sil'],
      ['yigit', 'Mesajımı gördünüz. Ustamın kombisini tamir ettiği evde oturup mesajımı gördünüz.', 'k3_dm_yok'],
      [N, 'Yiğit’in gözleri doluyor. Kızgın değil, şaşkın. Bir hayranlık, bir hayal kırıklığı ve on dokuz yaşın bütün ağırlığı aynı yüzde.'],
      [N, 'Dışarıda kar hızlanmış, pencerenin pervazı beyazlamış. Cevabını bekliyor.']],
      ipucu: 'Yiğit bu cevabı hiç unutmayacak. Ustasına ne zaman, nasıl söyleyeceği de buna bağlı.',
      choices: [
        { t: '“Evet, benim. Ustana kendim söyleyeceğim. Ama önce sana söylemem lazımdı.”', to: 'e0a', set: 'k5_yigit_itiraf', guven: { yigit: +2 }, adim: 'k5_kar.yigit',
          buyuk: 'Yiğit’e gerçeği söyledin. Artık o da biliyor.' },
        { t: '“Evet. Ama Ceren’e söyleme. Bir hafta ver, kendim söyleyeceğim.”', to: 'e0a', set: 'k5_yigit_sir', guven: { yigit: +1 }, adim: 'k5_kar.yigit',
          buyuk: 'Yiğit’ten bir sır tutmasını istedin.' },
        { t: '“Hayır. Ben de takip ediyorum, panel açık kalmış, o kadar.”', to: 'e0a', set: 'k5_yigit_inkar', guven: { yigit: -1, hesap: +1 },
          buyuk: 'Yiğit’e yalan söyledin. Yiğit bunu unutmayacak.' }] },

    e0a: { set: 'ev', mood: 'gece', on: ['yigit'], lines: [
      [N, 'Yiğit uzun süre bir şey demiyor. Sonra boyoz poşetini masaya bırakıp oturuyor. “Kendiniz söyleyin” diyor. “Ben söylersem ustam ikimizi birden kovar.”', 'k5_yigit_itiraf'],
      ['yigit', 'Ama söyleyin. Ustam yalandan, yarım tamirden daha çok nefret eder.', 'k5_yigit_itiraf'],
      [N, 'Yiğit ellerini dizlerine koyup yere bakıyor. “Bir hafta” diyor. “Ustama yalan söylemem ama susarım. Bir hafta susarım.”', 'k5_yigit_sir'],
      [N, 'Yiğit sana bakıyor, sonra ekrana, sonra yine sana. “Tamam” diyor yavaşça. “Panel açık kalmış.” Kapıya yürürken poşeti götürmeyi unutuyor.', 'k5_yigit_inkar'],
      ['yigit', 'Siz bilirsiniz. Ben de takip ediyorum zaten. Takipten çıkmam lazım galiba.', 'k5_yigit_inkar'],
      [N, 'Yiğit gidiyor. Merdivenden inen adımları her basamakta biraz daha yavaşlıyor. Kar camın önünde yatay yağıyor.']],
      next: 'e0b' },

    e0b: { set: 'ev', mood: 'safak', lines: [
      [N, 'Sabah pencereden baktığında İstanbul bembeyaz. Bir gecede bir metre kar yağmış, arabalar yokuşta kar yığınlarına dönmüş.'],
      [N, 'Telefonunda valilikten bir mesaj var: okullar tatil, toplu taşıma kısıtlı, zorunlu olmadıkça dışarı çıkmayın. Arda’dan da bir mesaj: “Konser ertelendi. Salonun çatısı çökmüş, şaka değil.”'],
      [N, 'Yokuşun dibinde, karın içinde yarısı gömülü eski, beyaz bir minibüs duruyor. Kapısındaki kırmızı harflerden yalnızca “...emal Is...” görünüyor.'],
      [N, 'Elektrik bir gidip bir geliyor. Kombi her seferinde öksürüp yeniden yanıyor, Ceren’in taktığı elektrot görevini yapıyor.'],
      [N, 'Annen arıyor; İzmir’de televizyon İstanbul’un karını gösteriyormuş. “Ekmeğin var mı? Kombin çalışıyor mu? O usta kız iyi mi?” Annen Ceren’i hiç görmeden sevmeye başlamış.'],
      [N, '“İyi anne” diyorsun. “Galiba.” Annen “Galiba ne demek?” diye soruyor ama hat kesiliyor.']],
      next: 'e0c' },

    e0c: { set: 'apartman', on: ['bulent'], lines: [
      [N, 'Merdiven boşluğu buz gibi. Sahanlıkta Bülent Abi üst üste iki bere takmış, elinde bir çuval tuzla her kapının önüne bir avuç bırakıyor.'],
      ['bulent', 'Tuz! Herkese bir avuç! Belediye vermez, ben veririm.'],
      [N, 'Tam tuzunu alırken telefonun titriyor. Selin arıyor, hem de bu saatte; Selin sabah onda bile uyanmış olmaz.'],
      [N, 'Selin takvimine “Salı” yazmıştı. Bugün salı.', 'k2_teklif_dusun'],
      [N, 'Birkaç gün önce ona “hayır” demiştin ve Selin o günden beri hiç aramamıştı. Şimdi arıyor.', 'k2_teklif_red'],
      [N, 'Bülent Abi sana bakıp “Açsana” diyor. “Kar günü arayan kötü haber vermez.”']],
      ipucu: 'Selin bugün bir şeyle boğuşuyor. Dinlemezsen başkası dinler.',
      choices: [
        { t: 'Aç. Merdivende, Bülent Abi’nin yanında konuş.', to: 'e0e', set: 'selin_kar_ara', guven: { selin: +1 } },
        { t: 'Reddet ve yaz: “Karda kaldık, sonra konuşalım.”', to: 'e0e', set: 'selin_kar_sessiz', guven: { selin: -1 } }] },

    e0e: { set: 'apartman', on: ['selin', 'bulent'], lines: [
      ['selin', 'Uyandırmadım, değil mi? Dinle. Ajansta işler kötü. Müdürüm bugün kararını verecek, ben ya kalacağım ya gideceğim.', 'selin_kar_ara'],
      ['selin', 'IsıPlus’tan biri dün gece bir metin yolladı, gaz kaçağıyla ilgili. Atmadım. Atmayacağım. Sadece bilmeni istedim.', 'selin_kar_ara'],
      [N, '“Sakın atma Selin” diyorsun. Selin bir süre susuyor, sonra “Biliyorum” diyor. “Biliyorum.” Sesinde yorgun bir şey var.', 'selin_kar_ara'],
      [N, 'Mesajı gönderiyorsun. Selin çevrimiçi oluyor, bir şey yazmaya başlıyor, yazmayı bırakıyor. Sonra yalnızca bir “tamam” geliyor.', 'selin_kar_sessiz'],
      [N, 'Bülent Abi pencereden yokuşa bakıp çuvalı bırakıyor.'],
      ['bulent', 'Bak bak. Ceren Usta’nın minibüsü gömülmüş. Kıza bir kürek lazım, bir de bir akıl. Akıl bende, kürek sende.'],
      [N, 'Bülent Abi cebine bir avuç tuz daha koyuyor. “Yolda lazım olur” diyor.']],
      next: 'e1' },

    e1: { set: 'sokak', mood: 'safak', on: ['ceren', 'arda'], lines: [
      [N, 'Yokuşu diz boyu karın içinde, her üç adımda bir kayarak iniyorsun. Minibüsün camı buğulanmış; içeride biri motoru çalıştırmaya çalışıyor.'],
      [N, 'Ceren. Tulumunun üstüne iki mont giymiş, bir eldiveni ağzında, öbürü direksiyonda. Camı indiriyor; dudakları morarmış.'],
      ['ceren', 'Sabah altıda çıktım. Tophane’de yaşlı bir teyzenin kombisi durmuş. Döndüm, minibüs burada kaldı. Yiğit telefonu açmıyor.'],
      [N, 'Arkandan Arda geliyor, elinde bir kürek, başında kulaklarını kapatan tüylü bir şapka. “Bülent Abi verdi” diyor küreği göstererek. “Şapka benim.”'],
      [N, 'Ceren minibüsten iniyor ve neredeyse düşüyor; Arda kolundan tutuyor. Ellerinin titremesi karın soğuğundan fazlası.'],
      [N, 'Önce Ceren’in ısınması lazım. Bu karda Tophane’ye dönemez; minibüs de bugün bir yere gitmez.']],
      ipucu: 'Bu kar günü kimin evinde geçecek? Kapı kimin için açılacak?',
      choices: [
        { t: '“Ceren bende kalsın. Kombim onun eseri, bari onu ısıtsın.”', to: 'e1a', set: 'kar_ceren', guven: { ceren: +1 } },
        { t: '“Arda’nın evi daha sıcak, piyanonun yanı rahat. Ben de gelirim.”', to: 'e1a', set: 'kar_arda', guven: { arda: +1 } },
        { t: '“Üçümüz Arda’da toplanalım. Bir piyano, bir çello, bir usta. Kar tatili.”', to: 'e1a', set: 'kar_ucu', guven: { ceren: +1, arda: +1 } }] },

    e1a: { set: 'sokak', mood: 'safak', on: ['ceren', 'arda'], lines: [
      [N, 'Önce minibüsü kurtarmak lazım, yolun ortasında duruyor. Arda kürekle tekerleklerin önünü açıyor, sen arkadan omuz veriyorsun, Ceren direksiyonda.'],
      [N, 'Bülent Abi’nin tuzunu cebinden çıkarıp tekerleklerin önüne serpiyorsun. Ceren aynadan bakıp “Tuz mu o?” diye bağırıyor. “Bülent Abi’nin” diyorsun. Ceren gülüyor, ilk kez bu sabah.'],
      ['ceren', 'Şimdi! Üç deyince! Bir, iki...'],
      [N, 'Minibüs bir metre ilerleyip kaldırımın kenarına yanaşıyor. Arda küreğe yaslanıp nefes nefese kalmış; tüylü şapkası kayıp bir gözünü kapatmış.'],
      ['arda', 'Bu benim hayatımın ilk ağır işi. Ellerim konsere çıkamayabilir.'],
      ['ceren', 'Elleriniz iyi. Sadece kürek tutmayı bilmiyorlar.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Sen de çello tutamazsın.', y: 1, ifade: 'gulumse', cevap: 'Doğru. Ama denemem.' }, { t: '(gül)', y: 0 }, { t: 'Hadi, donuyoruz.', y: -1, cevap: 'Haklısınız, yürüyün.' }] }],
      next: 'g5kizak' },

    g5kizak: { set: 'sokak', mood: 'safak', on: ['bulent', 'arda', 'ceren'], lines: [
      [N, 'Yokuşun başında Bülent Abi beliriyor, elinde boş tuz çuvalı ve boynunda bir trafik düdüğü. Çocuklar fırının tepsilerine oturmuş aşağı kayıyor.'],
      ['bulent', 'Çocuklar! Fırın tepsisiyle kayılmaz! O tepsi Fırıncı Hasan’ın!'],
      ['arda', 'Bülent Abi, ben de bir kere kaysam?'],
      [N, 'Bülent Abi bir an düşünüp düdüğü cebine koyuyor. “Bir kere” diyor. Arda tepsiye oturup iki metre kayıyor, sonra yan yatıp kar yığınına gömülüyor.'],
      ['ceren', 'Minibüs de böyle kayıyordu. Minibüs kimseyi sevmez.'],
      [N, 'Ceren gülerken telefonuna bakıyor. Yiğit’ten mesaj yok. Senin telefonun ise titriyor: Yiğit sana yazıyor.']],
      next: 'g5sohbet' },

    g5sohbet: { set: 'sokak', mood: 'safak', on: ['yigit'], lines: [
      [N, 'Kahveciye yürürken mesajları okuyorsun. Ceren önde yürüyor, Arda şapkasındaki karı silkeliyor.']],
      ipucu: 'Yiğit kimseye yalan söylemez, ama susmayı bilir. Ne kadar susacağını sen belirliyorsun.',
      oyun: { tur: 'sohbet', kim: 'yigit', soru: 'Yiğit yazıyor. Cevap ver.', akis: [
        ['yigit', 'ustam telefonu açmıyor. yanında mısınız'],
        ['yigit', 'dün gece gerçeği söylediniz. teşekkürler. kötü oldum ama teşekkürler', 'k5_yigit_itiraf'],
        ['yigit', 'bir hafta dediniz. saymaya başladım', 'k5_yigit_sir'],
        ['yigit', 'panel açık kalmış dediniz. inanmadım ama tamam', 'k5_yigit_inkar'],
        { secenek: [
          { t: 'Yanımda. Minibüsü kurtardık, iyi.', y: 1, cevap: [['yigit', 'iyi. ustam iyiyse ben de iyiyim']] },
          { t: 'Unutmadım Yiğit. Söyleyeceğim.', y: 0, cevap: [['yigit', 'unutmayın zaten. ben de unutmuyorum']] },
          { t: 'Yiğit, şimdi değil.', y: -1, cevap: [['yigit', 'hep şimdi değil. ustamın babası da hep şimdi değil dermiş']] }] },
        ['yigit', 'ustama bugün söyleyecek misiniz'],
        { secenek: [
          { t: 'Bugün söyleyeceğim. Karda.', y: 1, sonuc: 'soz', cevap: [['yigit', 'tamam. ben yokum o zaman. kar tatili']] },
          { t: 'Biraz daha zaman lazım.', y: -1, sonuc: 'bekle', cevap: [['yigit', 'tamam. ustama yalan söylemem ama susarım']] }] }],
        sonucMetni: { soz: 'Yiğit bir kardan adam fotoğrafı yolluyor; kardan adamın elinde bir boru anahtarı var.', bekle: 'Yiğit çevrimdışı oluyor.' } },
      choices: [
        { t: 'Yiğit’e bugün söyleyeceğine söz verdin.', to: 'e1d', sonuc: 'soz', set: 'g5_yigit_soz', guven: { yigit: +1 }, adim: 'k5_kar.soz' },
        { t: 'Yiğit’ten zaman istedin.', to: 'e1d', sonuc: 'bekle', set: 'g5_yigit_bekle' },
        { t: 'Yiğit’le yazıştın.', to: 'e1d', set: 'g5_yigit_bekle' }] },

    e1d: { set: 'kafe', mood: 'safak', on: ['ceren', 'arda'], lines: [
      [N, 'Köşedeki kahveci açık. Elektrik var ama espresso makinesi soğuk; kahveci sütü tüpün üstünde ısıtıyor. Camlar buğulu, bir çocuk buğuya parmağıyla bir kardan adam çizmiş.'],
      [N, 'Üç salep geliyor, bol tarçınlı. Ceren bardağa iki eliyle sarılıyor ve parmakları yavaş yavaş kızarıyor.'],
      ['arda', 'Konser ertelendi. Belki iyi oldu. Hazır değildim zaten.'],
      ['ceren', 'Hazır olunca ne değişecek?'],
      ['arda', 'Bilmiyorum. Hocam “hazır olunca çalarsın” derdi. Öldüğünde hâlâ hazır değildim.'],
      [N, 'Ceren salebinden bir yudum alıp Arda’ya bakıyor. “Babam da öyle derdi” diyor. “‘Hazır olunca söylerim.’ Sonra bir defter bıraktı.”'],
      [N, 'Kahvecinin televizyonunda haberler var, sesi kısık. Alt yazıda “Cihangir’de gaz kaçağı: yetkili servis mi, yetkisiz müdahale mi?” geçiyor. Ceren ekrana bakmıyor.', 'k4_post_isimli'],
      [N, 'Kahveci üç kurabiye bırakıyor, “Kar günü ikramı” diyor. Arda kurabiyesini ikiye bölüp yarısını Ceren’in tabağına koyuyor; Ceren fark ediyor ama bir şey demiyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Belki hiç hazır olunmaz.', y: 1, cevap: 'O zaman şimdi çalarım.', guven: { arda: +1 } }, { t: '(salebini iç)', y: 0 }, { t: 'Yine de çalarsın.', y: 0, cevap: 'Kolay söylüyorsun.' }] }],
      next: 'e1t' },

    // Ek sahne (yan karakter): Tophane'deki teyzenin kombisi yine durdu; Ceren gidemiyor. Karşılığı e1b'de.
    e1t: { set: 'kafe', mood: 'safak', on: ['ceren'], soru: 'Teyzenin kombisi için ne yapacaksın?', lines: [
      [N, 'Ceren’in telefonu çalıyor. Tophane’deki teyze; sabahki kombi yine durmuş. Arkada bir televizyon ve bir kanaryanın sesi.'],
      ['ceren', 'Teyze, yol kapalı, gelemem. Görüntülü arayalım, siz telefonu kombiye tutun. Tutamıyor musunuz? Eliniz titriyor, tamam.'],
      [N, 'Ceren telefonu sana çeviriyor. Ekranda bir kombinin alt kapağı görünüyor, sonra tavan, sonra bir kanarya kafesi. Teyze telefonu tutamıyor; kanarya her sallantıda biraz daha yüksek sesle ötüyor.'],
      ['ceren', 'Birinin telefonu bu tarafta, düzgün tutması lazım. Ben ellerimle anlatacağım, o göstersin.'],
      [N, 'Kahveci tezgâhın arkasından boynunu uzatıp ekrana bakıyor. Arda salebini bırakmış, bir kanaryaya bir Ceren’in ellerine bakıyor. Kimse konuşmuyor; yalnızca kanarya.']],
      ipucu: 'Ceren’in elleri bugün bir başkasının telefonunda çalışacak. Kimin elinde, sen seçiyorsun.',
      choices: [
        { t: 'Telefonu sen tut. Ceren’in ellerini kadraja al.', to: 'e1b', set: 'g5_teyze_tut', guven: { ceren: +1 } },
        { t: '“Yiğit Tophane’ye yakın oturuyor. Onu arayalım.”', to: 'e1b', set: 'g5_teyze_yigit', guven: { yigit: +1 } }] },

    e1b: { set: 'ev', mood: 'gece', on: ['ceren'], soru: 'Ceren’e söyleyecek misin?', lines: [
      [N, 'Akşam oluyor. Kar hâlâ yağıyor ve elektrik bir saattir yok. Ceren tulumunu çıkarmış, senin bir kazağını giymiş; kazak ona büyük, kollarını iki kez kıvırmış.', 'kar_ceren'],
      [N, 'Akşam oluyor. Arda’nın salonunda piyanonun yanında oturuyorsunuz. Elektrik bir saattir yok; Arda mum aramak için bütün çekmeceleri karıştırıyor, Ceren sobanın önünde ellerini ısıtıyor.', '!kar_ceren'],
      [N, 'Öğlenki görüntülü aramadan sonra Tophane’deki teyze bir kanarya fotoğrafı yollamış: “Kombi yandı. Ellerine sağlık kızım, sana da, telefonu tutan eve de.” Ceren fotoğrafı sana gösterip gülüyor.', 'g5_teyze_tut'],
      [N, 'Yiğit öğlen karın içinde Tophane’ye yürümüş. Bir saat önce yazmış: “Ustam, basıncı bir buçuğa getirdim. Kanarya da iyi.” Ceren mesajı üç kez okuyor. “Çırağım büyüyor” diyor, kendi kendine. Sonra telefonu ters çeviriyor.', 'g5_teyze_yigit'],
      [N, 'Ceren konuşmaya başlıyor; sana değil, pencereden kara bakarak.'],
      ['ceren', 'Babamın defteri kırk yılı yazıyor. Her kombi, her adres. Ben ilk yılımda dükkânı batırdım. Bir video yüzünden. Bilmiyorum, belki video değil, ben batırdım.'],
      ['ceren', 'Babam olsa o gün parçayı bulurdu. Ben bulamadım. Bir de çekip koymuşlar internete, bütün şehir güldü.'],
      [N, 'Ceren kollarını dizlerine dolayıp yere bakıyor. Elektrik yok, oda yalnızca karın yansıttığı ışıkla aydınlanıyor.'],
      [N, 'Günlerdir boğazında duran cümleyi söylemek için belki tek fırsatın bu. Ya da hiç söylememek için.']],
      ipucu: 'Bazı gerçekler karanlıkta daha kolay söylenir. Ama daha kolay duyulmaz.',
      choices: [
        { t: '“Ceren, o videoyu paylaşan hesap benim. Sekiz ay önce. Bilmiyordum ama paylaştım.”', to: 'e1c', set: ['k5_ceren_soyle', 'ceren_bilir'], guven: { ceren: -1, yigit: +1 },
          buyuk: 'Ceren’e karanlıkta söyledin. Artık biliyor.' },
        { t: '“Dükkânı batırmadın. Hâlâ açık. Sen açık tutuyorsun.”', to: 'e1c', set: 'k5_ceren_sakla', guven: { ceren: +1 },
          buyuk: 'Ceren’e bir teselli verdin, gerçeği değil.' }] },

    e1c: { set: 'ev', mood: 'gece', on: ['ceren'], lines: [
      [N, 'Ceren önce hiçbir şey demiyor. Sonra başını kaldırıp sana bakıyor; yüzünde ne öfke ne şaşkınlık var, yalnızca yorgunluk.', 'k5_ceren_soyle'],
      ['ceren', 'Sen. Kombimi tamir ettiğim ev. Kahve yaptığın gün. Defteri gösterdiğim gün.', 'k5_ceren_soyle'],
      ['ceren', 'Şimdi bir şey söyleme. Elektrik gelince giderim. O zamana kadar bir şey söyleme.', 'k5_ceren_soyle'],
      [N, 'Ceren ellerini dizlerinden çözüp pencereye dönüyor. Aranızdaki bir metre birden çok uzun geliyor.', 'k5_ceren_soyle'],
      [N, 'Ceren bir süre susuyor. Sonra sana bakmadan gülümsüyor. “Babam olsa sana çay koyardı” diyor. “Lafını beğendiği insana çay koyardı.”', 'k5_ceren_sakla'],
      [N, 'Söylemediğin cümle boğazında kalıyor. Ceren’in teşekkürü onu biraz daha derine itiyor.', 'k5_ceren_sakla'],
      [N, 'Merdiven boşluğundan sesler geliyor; kapılar açılıyor, fenerler yanıyor. Bülent Abi’nin düdüğü: “Herkes merdivene! Toplantı var!”'],
      [N, 'Arda bir kutu mumla ve çellosuyla sahanlığa çıkıyor. “Merdiven boşluğunun akustiği iyi” diyor. “Mermer.”']],
      next: 'e1e' },

    e1e: { set: 'apartman', mood: 'gece', on: ['arda', 'bulent'], lines: [
      [N, 'Mumları sen dağıtıyorsun, her sahanlığa bir tane. Birinci katta iki numaranın teyzesi kapıda: “Oğlum, kızım, kim olursan ol, bir mum da bana.”'],
      [N, 'İkinci katta bir çocuk kapı aralığından bakıyor; elindeki tabletin şarjı yüzde dört. Mumu verince tableti kapatıp mumun ışığına bakmaya başlıyor.'],
      [N, 'Ceren en alt basamakta oturuyor, sırtı duvara dayalı, senden olabildiğince uzakta. Ama gitmemiş.', 'k5_ceren_soyle'],
      [N, 'Ceren arkandan geliyor, elinde bir çakmak; her mumu sen koyduktan sonra o yakıyor.', 'k5_ceren_sakla'],
      ['bulent', 'Arkadaşlar, bu bir bina toplantısı değil. Ama madem toplandık, gündem: kar.'],
      [N, 'Kimse gündemi tartışmıyor. Arda üçüncü katın sahanlığında, senin kapının önündeki sandalyede çellosunu dizlerinin arasına alıyor.']],
      next: 'e2' },

    e2: { set: 'apartman', mood: 'gece', on: ['arda', 'ceren'], sure: 10, soru: 'Parçanın sonunu kim bulacak?', lines: [
      [N, 'Arda çalmaya başlıyor. Altı aydır duvarın arkasından duyduğun parça mermer merdivende bambaşka çınlıyor; beş kat aşağı, beş kat yukarı.'],
      [N, 'Komşular nefeslerini tutuyor. Parça o notaya yaklaşıyor, yaklaşıyor.'],
      [N, 'Ve o notada duruyor. Yay tellerin üstünde, havada. Arda gözlerini kapatmış, bekliyor.'],
      [N, 'Ceren’in elinde bir boru anahtarı var; farkında olmadan merdiven korkuluğuna hafif hafif vuruyor.']],
      ipucu: 'Hocası “birine çalarsın, o zaman bitirirsin” demişti.',
      choices: [
        { t: 'Bir nota mırıldan. Hiç bilmediğin, uydurduğun bir nota.', to: 'e2b', set: 'nota_sen', guven: { arda: +2 }, adim: 'k5_kar.nota' },
        { t: 'Ceren’in anahtarına bak, fısılda: “Bir ritim?”', to: 'e2b', set: 'nota_ceren', guven: { ceren: +1, arda: +1 }, adim: 'k5_kar.nota' },
        { t: 'Sus. Bekle. Sessizlik de bir son olabilir.', to: 'e2b', set: 'nota_sus', varsayilan: true }] },

    e2b: { set: 'apartman', mood: 'gece', on: ['arda', 'ceren'], lines: [
      [N, 'Sesin önce titrek çıkıyor, sonra bir notaya oturuyor. Arda gözlerini açıyor, yayı o notaya indiriyor ve parça devam ediyor. Bir ölçü, iki ölçü; sonra gerçekten bitiyor.', 'nota_sen'],
      [N, 'Ceren anahtarla korkuluğa üç kez vuruyor, sonra bir kez daha. Arda gülümseyip yayı o ritme indiriyor; parça bir boru sesiyle bitiyor.', 'nota_ceren'],
      [N, 'Kimse kıpırdamıyor. Sessizlik uzuyor, sonra Arda yayı indiriyor. “Belki de sonu buydu” diyor. Kimse alkışlamaya cesaret edemiyor, ta ki iki numaradaki teyze başlayana kadar.', 'nota_sus'],
      [N, 'Sonra beş kat birden alkışlıyor. Bülent Abi düdüğünü çalıyor; kimse neden diye sormuyor.'],
      [N, 'Arda yayı kılıfına koyarken sana bir nota kâğıdı uzatıyor. Son ölçünün yanına kurşun kalemle bir şey yazmış: “Sonu bir merdivende bulundu.”'],
      [N, 'Tam o sırada bir çığlık yükseliyor. Bülent Abi: “Paşa! Paşa nerede?”']],
      next: 'e2d' },

    e2d: { set: 'apartman', mood: 'gece', on: ['bulent'], lines: [
      [N, 'On iki daire, on iki fener. Herkes Paşa’yı arıyor: çatı kapısı, kömürlük, iki numaranın balkonu.'],
      ['bulent', 'Kaçırdılar! Biliyordum! Önce elektrik, sonra kedi!'],
      [N, 'Kimse kimin kaçırdığını sormuyor. Fenerini alıp merdiveni kendin taramaya başlıyorsun.']],
      next: 'g5ara' },

    g5ara: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Elektrik yok, girişteki şömine yıllardır soğuk. Bir kedi bu gece en sıcak yeri bulur. Az önce sıcak olan neresiydi?']],
      ipucu: 'Paşa sıcak sever. Az önce merdivende en sıcak şey neydi?',
      oyun: { tur: 'ara', soru: 'Karanlık merdivende Paşa’nın izini sür.', gerek: 2, hak: 2, noktalar: [
        { yer: 'hali', ad: 'Post halı', t: 'Girişteki post halıda gri kedi tüyleri var; dışarıya değil, merdivene, üçüncü katın sahanlığına doğru gidiyor.' },
        { yer: 'kalorifer', ad: 'Şömine', t: 'Şömine buz gibi; yıllardır yakılmamış. Paşa burada değil. Az önce sıcak olan başka bir şeydi.' },
        { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervazda kar var ama pati izi yok. Paşa dışarı çıkacak kadar deli değil.' },
        { yer: 'vazo', ad: 'Aslan kabartması', bos: true, t: 'Alçı aslanın arkasındaki boşluğa bakıyorsun. Kedi sığmaz, biliyorsun, yine de bakıyorsun.' },
        { yer: 'telefon', ad: 'Şömine rafı', bos: true, t: 'Şömine rafında birinin telefonu duruyor, feneri tavana bakıyor. Tavanda kedi yok.' },
        { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Alçı süslemenin altındaki düğmeye basıyorsun. Elektrik yok, biliyorsun.' }],
        sonucMetni: { tamam: 'Tüyler üçüncü kata gidiyor. Az önce orada bir çello çalıyordu.', eksik: 'Kömürlüğün kapısını açıyorsun: kömür, örümcek ağı, kedi yok.' } },
      choices: [
        { t: 'Paşa’nın izini buldun.', to: 'e2f', sonuc: 'tamam', set: 'g5_pasa_iz', adim: 'k5_kar.pasa', guven: { yigit: +1 } },
        { t: 'Paşa’yı yanlış yerde aradın.', to: 'e2f', set: 'g5_pasa_yok' }] },

    e2f: { set: 'apartman', mood: 'gece', on: ['ceren', 'bulent'], lines: [
      [N, 'Feneri üçüncü katın sahanlığına çeviriyorsun. Arda’nın sandalyesinin dibinde çello kutusu açık duruyor; içindeki kadife hâlâ sıcak. Kadifenin üstünde gri bir yumak.', 'g5_pasa_iz'],
      [N, 'Kömürlükten çıkarken alnına bir örümcek ağı yapışıyor. Tam o sırada Ceren yukarıdan sesleniyor: “Burada!”', 'g5_pasa_yok'],
      [N, 'Paşa çello kutusunun içinde, kadifenin üstünde kıvrılmış uyuyor. Gözlerini açıp bütün apartmana bakıyor, esniyor ve dönüp yine uyuyor.'],
      ['bulent', 'Çellonun içi mi? Benim kedim müzisyen mi oldu?'],
      ['ceren', 'Kombi dolabı, çello kutusu. Bu kedi sıcak olan her yere girer.'],
      [N, 'Bülent Abi kediyi kutudan alıp göğsüne bastırıyor. Arda kutuyu kapatmıyor, “Bu gecelik onun” diyor.'],
      [N, 'Komşular mumlarını alıp birer birer kapılarına çekiliyor. Ceren de yokuşun aşağısındaki minibüse bakmak için iniyor. Sahanlıkta Arda’yla yalnız kalıyorsun.']],
      next: 'e2g' },

    e2g: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Arda sandalyesinde oturuyor, çello kılıfı yanında, Paşa’nın bıraktığı tüyleri kadifeden tek tek topluyor.'],
      ['arda', 'On iki yıl. On iki yıl o notada durdum. Bu gece bir merdivende bitti.', 'nota_sen'],
      ['arda', 'On iki yıl. Bu gece bir boru anahtarıyla bitti. Hocam bunu duysa ne derdi, bilmiyorum.', 'nota_ceren'],
      ['arda', 'Bu gece de bitmedi. Ama ilk defa durduğum yerde biri benimle birlikte bekledi.', 'nota_sus'],
      [N, 'Mum yarıya inmiş, alevi kapı aralığından gelen hava ile eğiliyor. Arda nota kâğıdını dizinin üstünde düzeltiyor.'],
      ['arda', 'Şimdi ne olacak, onu bilmiyorum. Parça bitince insan ne yapar?']],
      ipucu: 'Arda bir soru sordu ama cevabı bir parça değil.',
      choices: [
        { t: 'Yanındaki basamağa otur. “Baştan çalarsın. Bu sefer sonuna kadar.”', to: 'e2h', set: 'arda_merdiven', guven: { arda: +1 } },
        { t: '“İyi geceler Arda. Mum bitmeden yat.”', to: 'e2h', set: 'arda_iyigece' }] },

    e2h: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Yanına oturuyorsun. Arda bir süre bir şey demiyor, sonra başını duvara yaslıyor. Mum sönene kadar orada kalıyorsunuz; konuşmadan, merdivenin soğuğunu birlikte paylaşarak.', 'arda_merdiven'],
      [N, 'Arda gülümseyip “İyi geceler” diyor. Kapısını kapatırken bir an duraksıyor ama dönmüyor.', 'arda_iyigece'],
      [N, 'Kendi kapına girerken aşağıdan, yokuştan, bir motorun öksürerek çalıştığını duyuyorsun.']],
      next: 'e2c' },

    e2c: { set: 'ev', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Sabah yedide elektrik geliyor. Kombi öksürüp yanıyor. Ceren gece bir ara gitmiş; kapının altından itilmiş yağlı parmak izli bir kâğıt duruyor: “Kombiniz çalışıyor. Ben dükkâna gidiyorum.”', 'k5_ceren_soyle'],
      [N, 'Kâğıdın altına bir şey daha yazmış, sonra karalamış. Karalamanın altından yalnızca iki kelime okunuyor: “Neden sen.”', 'k5_ceren_soyle'],
      [N, 'Sabah yedide elektrik geliyor. Ceren kapını çalıyor, elinde fırından yeni çıkmış bir ekmek. Buzdolabını açıp üç şey buluyor: yumurta, domates ve annenin gönderdiği bir kavanoz peynir.', 'k5_ceren_sakla'],
      [N, 'Ceren menemen yapıyor, soğansız. “Babamın tarifi” diyor. Tavayı ortaya koyup iki çatal bırakıyor. Dışarıda güneş karın üstünde parlıyor.', 'k5_ceren_sakla'],
      [N, 'Telefonun bir kez titriyor. Sonra beş kez. Sonra yirmi kez. Bildirimlerin hepsi @KiraciGunlugu’ndan.']],
      next: 'e3' },

    e3: { set: 'ev', mood: 'safak', son: true, on: [], lines: [
      [N, 'Hesabını açıyorsun. En üstte bir saat önce atılmış bir tweet var. Senin atmadığın bir tweet.'],
      [N, '“Bu hafta Cihangir’de bir binada gaz kaçtı. Sebep yetkisiz müdahale. Bağımsız ustalara kombinizi emanet etmeyin. Yetkili servis, gönül rahatlığı. #IsıPlus #reklam”'],
      [N, 'Altında beyaz minibüsün bir fotoğrafı var. Kırmızı harfler net okunuyor: “Usta Kemal Isı · Kızı Ceren.”'],
      [N, 'Hesabın şifresini bilen bir kişi daha var. Ve dün onunla konuştun.', 'selin_kar_ara'],
      [N, 'Hesabın şifresini bilen bir kişi daha var. Ve dün onu aramadın.', 'selin_kar_sessiz'],
      [N, 'Mutfaktan Ceren’in telefonunun titrediğini duyuyorsun. Bir kez, iki kez. Sonra çay bardağının tezgâha bırakıldığı sesi.', 'k5_ceren_sakla']],
      gelecek: 'Ceren tweet’i okuyor, Selin’le bir kahvecide yüzleşiyorsun ve bir haftada otuz sahte şikâyet aynı yerden geliyor.' }
  }
};
