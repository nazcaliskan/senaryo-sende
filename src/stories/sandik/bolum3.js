import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 3: "Afiş Gecesi"
// Mekânlar: sokak (Üsküdar matbaası), kuzguncuk/gece (afiş asma), iskele/gece (Deniz'le karşılaşma), sokak/gergin (sabotaj), kuzguncuk/safak (gözleme tezgâhı), kafe.
// KARAKTERLER: tahsin, nuran, semih, deniz, cevdet, hayriye.
// Okunan: foto_ciddi / foto_gulen, ekip_semih / ekip_anne, deniz_tebrik / deniz_igne.
// Bu bölümün bayrakları:
//   afis_cok / afis_az                    matbaada kaç afiş
//   iskele_yardim / iskele_rekabet        gece iskelede Deniz
//   intikam_var / intikam_yok             yırtılan afişlerin cevabı

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Babanın adaylık dosyası kabul edildi. Vesikalıkta kaşlar çatık.'],
    ['Bakkal Cevdet’e babanın üç yüz kırk lira borcunu kapattın.', 'borc_ode'],
    ['Vapurda babanın yanında durdun. İlk konuşmasını yaptı.', 'vapur_prova'],
    ['Rakip aday Deniz’in QR kodlu lansmanına gittin.'],
    ['Bostanda Oğuz’la bir masa çaktın.', 'masa_yardim'],
    ['Odanda bir Excel açtın: “Tahsin Kampanya.”']],
  gorevler: [
    { id: 's3_afis', ad: 'Afiş gecesi', alt: 'Yüz afiş, bir rulo bant, bir gece. Sabah Kuzguncuk babanın yüzüyle uyanacak. Ya da yırtık yüzüyle.',
      adimlar: [{ id: 'yer', ad: 'Son afişi doğru yere as' }, { id: 'intikam', ad: 'Yırtılan afişlere yırtarak cevap verme' }, { id: 'tezgah', ad: 'Annenin tezgâhını zabıtadan kurtar' }], gerek: 2,
      odul: { guven: { oy: +1 }, not: 'Oyların biraz arttı · sezon ipucu: gece afiş yırtanların biri bakkalın üst katına giriyor.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g3soguk, yırtık afiş), son afişin yeri (g3ara), mutfakta annenle uzun konuşma
    // (g3anne), zabıtaya süreli karar (c4c).
    g3soguk: { set: 'kuzguncuk', mood: 'gece', soguk: true, lines: [
      [N, 'Gece üç. Bir duvar. Bir afişin yarısı yırtık. Kalan yarıda bir bıyık ve bir göz.'],
      [N, 'Göz sana bakıyor. Bıyık dimdik. Altında yarım bir yazı: “Kapını bilen a...”'],
      [N, 'Yokuşun başında bir kova sesi, bir fırça, bir ıslık. Biri yeniden asıyor.'],
      [N, 'Bu duvara varmak için önce bir matbaada kaç afiş basılacağına karar vermen gerekecek.']],
      next: 'c0' },

    g3ara: { set: 'sokak', mood: 'gece', on: ['semih'], lines: [
      ['semih', 'Son afiş. Son bant. Nereye asıyoruz? Sabah herkesin göreceği bir yer olsun ama kimse gece söküp atmasın.']],
      ipucu: 'Gece kimsenin bakmadığı, sabah herkesin geçtiği yer. Bir de bir komşunun gözü üstünde olan yer.',
      oyun: { tur: 'ara', soru: 'Son afişi asacak doğru yeri bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'golge', ad: 'Duvarın gölgesi', t: 'Sokağın dibindeki duvar. Gece karanlık, kimse görmez. Sabah fırına giden herkes buradan geçer. Babanın bıyığı tam göz hizasında.' },
          { yer: 'pencere', ad: 'Karşı pencere', t: 'Pencereden bir teyze: “Asın yavrum. Ben bakarım. Kim yırtarsa terliği yer.” Bu duvar artık korunuyor.' },
          { yer: 'araba', ad: 'Brandalı araba', bos: true, t: 'Brandanın altından bir horlama. Arabada biri uyuyor. Afişi bırakıp yavaşça geri çekiliyorsun.' },
          { yer: 'rogar', ad: 'Rögar kapağı', bos: true, t: 'Rögar kapağına afiş mi? Belediye zaten bakmıyor. Seçmen de bakmaz.' },
          { yer: 'kaldirim', ad: 'Kaldırım', bos: true, t: 'Kaldırıma yapıştırırsan sabah herkes babanın yüzüne basar. Semih: “Bu bir metafor olur ama kötü bir metafor.”' }],
        sonucMetni: { tamam: 'Son afiş asıldı. Bir duvar, bir teyze, bir bıyık. Sabah fırın kuyruğu babanla göz göze gelecek.', eksik: 'Bant bitti. Son afiş çuvalda kaldı. Semih onu odasına asacak.' } },
      choices: [
        { t: 'Son afişi doğru yere astın.', to: 'c2', sonuc: 'tamam', adim: 's3_afis.yer' },
        { t: 'Son afiş çuvalda kaldı.', to: 'c2' }] },

    g3anne: { set: 'kuzguncuk_oda', on: ['nuran'], tepki: [
      { satir: 3, secenekler: [{ t: 'Haklısın anne.', y: 1, cevap: 'Tabii haklıyım. Hamuru ben açıyorum.' }, { t: '(hamur çal)', y: 0, ifade: 'kahkaha' }, { t: 'Gözleme oy getirmez.', y: -1, cevap: 'Getirir. Görürsün.' }] },
      { satir: 9, secenekler: [{ t: 'Sen de aday ol.', y: 1, ifade: 'gulumse', cevap: 'Olmam. Bir evde bir muhtar yeter.' }, { t: '(sus)', y: 0 }, { t: 'Babam bilmiyor mu?', y: -1, ifade: 'saskin', cevap: 'Bilir. Bilmezden gelir.' }] }], lines: [
      [N, 'Annen hamuru açıyor. Oklava gidip geliyor, hamur inceliyor, inceliyor, ışığı geçirecek kadar.'],
      ['nuran', 'Bütün gece afiş astınız. Ben de bütün gece hamur yoğurdum. Bakalım hangisi daha çok oy getirecek.'],
      [N, '“Afiş yırtılıyor anne” diyorsun. “Gözleme yırtılmaz.”'],
      ['nuran', 'Gözleme yırtılmaz, yenir. Yenen şey unutulmaz. Afişe bakan unutur, gözleme yiyen unutmaz.'],
      [N, 'Annen bir avuç peynir serpiyor. Ölçmüyor. Kırk yıldır ölçmüyor. Her seferinde aynı.'],
      ['nuran', 'Baban otuz sekiz yıl kapı çaldı. Ben otuz sekiz yıl o kapıların arkasından gözleme dağıttım. Kimse bilmez.'],
      [N, '“Nasıl yani?” diyorsun. Annen hamuru katlıyor, kenarlarını bastırıyor.'],
      ['nuran', 'Bir ev yas tutuyorsa baban mektubu getirirdi, ben de bir tabak gözleme. Ertesi gün. Kimse kimden geldiğini sormazdı.'],
      [N, 'Annen gülüyor. Sonra unlu elini yüzüne götürüyor. Yanağında bir un izi kalıyor. Söylemiyorsun.'],
      ['nuran', 'Bu mahallede oy pusulası yok, gözleme tabağı var. Hangi kapıya kaç tabak gittiyse o kadar oy.'],
      [N, 'Sac ısınıyor. İlk gözleme düşüyor. Cızırtı bütün evi dolduruyor. Baban yukarıdan sesleniyor: “Kokusu geldi!”'],
      ['nuran', 'Hadi, al şu tepsiyi. İskeleye. Bugün tezgâh kuruyoruz. Zabıta yasak derse desin, gözleme yasak değil.']],
      next: 'c3g' },

    c0: { set: 'sokak', bolum: 'Bölüm 3 · Afiş Gecesi', on: ['semih', 'tahsin'], lines: [
      [N, 'Afiş bir yüzdür. Bir yüz bir duvara asılınca sahibinin değil, sokağın olur.'],
      [N, 'Üsküdar. Bir arka sokak. “Doğan Matbaa · Düğün Davetiyesi, Kartvizit, Seçim.”'],
      [N, 'Matbaacı Doğan Bey seçimleri sever. Seçim zamanı makineleri gece gündüz çalışır. Duvarda yirmi yılın afişleri. Kazananlar, kaybedenler. Hepsi gülümsüyor.'],
      [N, 'Semih’in tasarımı ekranda. Babanın vesikalığı, mor fon, kocaman harfler.', 'foto_gulen'],
      [N, 'Ekranda babanın gülen fotoğrafı. Bir gözü kapalı. Doğan Bey bakıyor. “Bu adam göz mü kırpıyor?” diyor. “Seçim afişinde göz kırpılmaz.” Semih “kırpılır” diyor. “Viral olur.”', 'foto_gulen'],
      [N, 'Ekranda babanın ciddi fotoğrafı. Doğan Bey bakıyor. “Bu adam beni cezalandıracak gibi bakıyor” diyor. “Bunu sevdim. Muhtar dediğin böyle bakar.”', 'foto_ciddi'],
      ['tahsin', 'Kaç tane basalım?'],
      [N, 'Doğan Bey bir fiyat söylüyor. Yüz afiş bir fiyat. Beş yüz afiş daha az fiyat, tanesi. Ama bütçe bir. Excel’in kırmızı hücresi.']],
      ipucu: 'Bütçe tek, duvar çok. Çokluk mu, isabet mi? Mahalle ikisini de fark eder.',
      choices: [
        { t: '“Beş yüz. Kuzguncuk’ta bakmadık duvar kalmasın.”', to: 'c0b', set: 'afis_cok', guven: { oy: +1 } },
        { t: '“Yüz. Ama her biri doğru yere.” Babanın defterini aç.', to: 'c0b', set: 'afis_az', guven: { baba: +1 } }] },

    c0b: { set: 'sokak', on: ['semih', 'tahsin'], lines: [
      [N, 'Makine çalışıyor. Bir ses. Tak tak tak. Afişler birer birer düşüyor. Baban her birini alıp bakıyor. Kendi yüzü. Beş yüz kere.', 'afis_cok'],
      [N, 'Makine çalışıyor. Yüz afiş. Baban defterini açmış. Bir liste: “Hamdi’nin fırın camı. Hayriye’nin bahçe duvarı. Kilisenin panosu, papaz izin verir, 1998’de mektubunu kurtardım.”', 'afis_az'],
      [N, 'Doğan Bey bir rulo bant uzatıyor. Bedava. “Seçim hediyesi” diyor. “Her adaya bir rulo veririm. Cevdet’e de verdim. Cevdet üç rulo aldı.”'],
      [N, 'Afişler bir çuvala giriyor. Semih çuvalı omzuna alıyor. Baban kapıda dönüyor. Duvardaki yirmi yılın afişlerine bakıyor.'],
      ['tahsin', 'Benimki de buraya asılır mı?'],
      [N, 'Doğan Bey bir afişi alıp duvara bantlıyor. En üste. Kazananların yanına. “Şimdilik” diyor. “Kazanırsan kalır.”']],
      next: 'c0d' },

    c0d: { set: 'sokak', on: ['semih', 'tahsin'], tepki: [{ satir: 3, secenekler: [{ t: 'Pedala bas baba!', y: 1, ifade: 'kahkaha', cevap: 'Basıyorum! Fren nerede?' }, { t: '(simitçiye koş)', y: 0 }, { t: 'İn o bisikletten!', y: -1, ifade: 'kizgin', cevap: 'Postacı bisikletten inmez!' }] }], lines: [
      [N, 'Matbaanın önünde eski bir bisiklet. Zincirli, sepetli, kırmızı. Doğan Bey’in çırağının. Semih bisiklete bakıyor. Sonra babana.'],
      ['semih', 'Amca. Bir çekim. Bisiklet, çuval, sen. “Postacı geri döndü.” Bir milyon izlenme. Garanti.'],
      [N, 'Baban bisiklete biniyor. Otuz yıl önce bırakmıştı. Bisiklet sallanıyor. Baban sallanıyor. Semih “Motor!” diyor.'],
      ['tahsin', 'Tutun! Kimse tutmasın! Ben tutarım!'],
      [N, 'Yokuş aşağı. Çarşının ortasından. Bir simit tezgâhına doğru. Simitçi tezgâhı çekiyor. Son anda. Baban bir kasa domatesin önünde duruyor. Ayağıyla.'],
      [N, 'Manav domatese bakıyor. Domates sağlam. Manav babana bakıyor. “Kepçe amca!” diyor. Bir domates hediye ediyor. Seçim domatesi.'],
      [N, 'Semih videoyu izliyor. Baban kadrajdan çıkmış. Videoda yalnızca bir domates kasası ve bir çığlık var. “Yine de paylaşırım” diyor.']],
      next: 'c0c' },

    c0c: { set: 'vapur', on: ['semih', 'tahsin'], lines: [
      [N, 'Vapur. Bir çuval afiş. Güvertede yağmur başlıyor. Çuval ıslanıyor.'],
      [N, 'Semih çuvalı kucaklıyor. Montunu üstüne atıyor. Baban şemsiyesini açıyor, çuvalın üstüne tutuyor. Kendisi ıslanıyor.'],
      ['tahsin', 'Kırk yıl mektupları böyle taşıdım. Kendim ıslanırım, mektup ıslanmaz.'],
      [N, 'Bir yolcu çuvala bakıyor. Bir afiş ucu görünüyor. Babanın yüzü. Yolcu babana bakıyor. Sonra afişe. “Siz misiniz?” diyor. Baban başını sallıyor. Islak.'],
      [N, 'Yolcu bir afiş istiyor. Evine asacakmış. Baban bir tane veriyor. Sonra bir kadın. Sonra bir öğrenci. Kuzguncuk iskelesine varmadan on afiş gidiyor. Üsküdar’a, Beşiktaş’a, Kadıköy’e.'],
      ['semih', 'Amca, bunlar Kuzguncuk’ta oy veremez.'],
      ['tahsin', 'Olsun. Duvarlarına assınlar. Belki bir gün buraya taşınırlar. Kira inerse.']],
      next: 'c0f' },

    c0f: { set: 'kafe', mood: 'gece', on: ['semih', 'tahsin'], tepki: [{ satir: 5, secenekler: [{ t: 'Anlaştık ortaklar!', y: 1, ifade: 'kahkaha', cevap: 'Sözleşme yazalım mı?' }, { t: '(şifreyi yaz)', y: 0 }, { t: 'Bu şantaj!', y: -1, cevap: 'Hayır, bu piyasa.' }] }], lines: [
      [N, 'Akşam dokuz. Kahvehane. Islak çuval masanın üstünde. Afişler bir sobanın önünde, ipe asılı. Çamaşır gibi kuruyor. Kırk tane baba yüzü, ipte.'],
      [N, 'Kapıda üç çocuk. Taşınma günündeki üç çocuk. Kollar kavuşturulmuş. Ortadaki konuşuyor. Kısa boylu, sert bakışlı. Şirketin müdürü o.'],
      [N, 'Çocuk “Afiş asacakmışsınız” diyor. “Ekip lazım. Biz varız. Ama fiyatımız arttı.”'],
      [N, '“Beş gigabayt” diyor çocuk. “Bir de adaylıkta bize söz. Bostana kale direği.”'],
      [N, 'Baban çocuğa bakıyor. Ciddi. Bir müzakere. Elini uzatıyor. Çocuk sıkıyor. Bir seçim tokalaşması. İki eliyle.'],
      ['semih', 'Tamam ama siz on yaşındasınız. Gece yarısına kadar kalamazsınız.'],
      [N, 'Ortadaki çocuk saatine bakıyor. Plastik, dijital. “On bire kadar” diyor. “Annem öyle dedi. Sonra Bülbül’e bakıyoruz, o da bizim ekipte.”'],
      ['tahsin', 'Kurumuş afişleri toplayın. Pul gibi düz tutun. Kıvrılırsa mektup olmaz, buruşuk olur.']],
      next: 'c1' },

    c1: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran', 'semih'], lines: [
      [N, 'Gece on. Afiş gecesi. Kuzguncuk sessiz. Sadece bir bant sesi: cırrr.'],
      [N, 'Annen önde. Elinde bir tepsi gözleme. Her duvarın sahibine bir tane. İzin parası.'],
      [N, 'Fırıncı Hamdi’nin camı. Annen gözlemeyi uzatıyor. Hamdi camı açıyor. Afiş yapışıyor.'],
      [N, 'Hayriye Teyze’nin bahçe duvarı. Hayriye Teyze pencerede. “Kedimin görmediği yere as” diyor. “Kedim ciddi yüzlerden korkar.”'],
      [N, 'Kilisenin panosu. Papaz kapıda. Baban selam veriyor. Papaz gülümsüyor. “1998” diyor sadece. Pano açılıyor.'],
      [N, 'Semih bir duvara tırmanıyor. Afişi en yükseğe yapıştırıyor. İniyor. Telefonla çekiyor. “Drone çekimi gibi oldu” diyor. Drone yok.'],
      [N, 'Baban her afişten sonra geri çekiliyor. Bakıyor. Düzeltiyor. Bir milim sağa. Bir milim sola. Otuz sekiz yıl zarfların pulunu da böyle düz yapıştırdı.']],
      next: 'c1c' },

    c1c: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'cevdet'], tepki: [{ satir: 5, secenekler: [{ t: 'İyi geceler muhtarım.', y: 1, ifade: 'gulumse', cevap: 'Size de. Afişler düz olmuş.' }, { t: '(afişi düzelt)', y: 0 }, { t: 'Tespihiniz eksik.', y: -1, ifade: 'saskin', cevap: 'Eksik değil. Sayısı değişti.' }] }], lines: [
      [N, 'Bakkalın önü. Kepenk yarıya kadar inik. İçeride bir lamba yanıyor. Tezgâhın üstünde Cevdet. Gözlüklü. Tespihini dizmiş.'],
      [N, 'Cevdet taneleri bir ipe geçiriyor. Tek tek. Sayıyor. Dudakları kıpırdıyor. Otuz iki. Otuz üç. Duruyor. Tezgâhın altına bakıyor.'],
      [N, 'Cebindeki kehribar taneyi hatırlıyorsun. Bostanda bulduğun. Elini cebine sokuyorsun. Tane orada. Küçük, yuvarlak, delikli.'],
      [N, 'Baban da görüyor. Kepengin aralığından. Bir şey demiyor. Afişi bakkalın yan duvarına yapıştırıyor. Bir milim sağa.'],
      [N, 'Cevdet başını kaldırıyor. Kepengin aralığından göz göze geliyorsunuz. Cevdet gözlüğünü çıkarıyor.'],
      ['cevdet', 'Tahsin. Gece yarısı afiş. Gençlik. Ben de ilk sene böyle yapardım. Sonra yorulursun.'],
      ['tahsin', 'Postacı yorulmaz Cevdet. Yorulursa mektup kalır.'],
      [N, 'Cevdet tespihini ipe bağlıyor. Düğümlüyor. Bir tanesi eksik kalmış. Kepengi sonuna kadar indiriyor. Gürültüyle.']],
      next: 'c1b' },

    c1b: { set: 'kuzguncuk', mood: 'gece', on: ['semih'], tepki: [{ satir: 3, secenekler: [{ t: 'Bant hırsızı!', y: 1, ifade: 'kahkaha', cevap: 'Bülbül! Geri ver!' }, { t: '(Bülbül’ü kovala)', y: 0 }, { t: 'Bırak, kedi bu.', y: -1, cevap: 'Kampanya bandı ama!' }] }], lines: [
      [N, 'Gece yarısına doğru. Sokağın köşesinde bir gölge. Bir genç. Telefonu kulağında. Sizi izliyor. Cevdet’in yeğeni Selçuk.'],
      [N, 'Selçuk telefonda fısıldıyor. Her afişten sonra. “Bir tane daha. Fırının camı.”'],
      [N, 'Bülbül bir duvarın üstünde. Bandın rulosunu görüyor. Atlıyor. Rulo ağzında. Kaçıyor.'],
      ['semih', 'Bülbül bandı kaptı! Son ruloydu!'],
      [N, 'Kovalamaca. Bülbül çatıya. Semih duvara. Bant çatıdan sokağa yuvarlanıyor, açılarak. Bir şerit. Elli metre. Sokak bir hediye paketi gibi.'],
      [N, 'Selçuk köşede gülüyor. Sonra kendini tutuyor. Telefona: “Bir kedi... boş ver.” Kayboluyor.']],
      next: 'c1d' },

    c1d: { set: 'sokak', mood: 'gece', on: ['semih'], tepki: [{ satir: 3, secenekler: [{ t: 'Kira bile ucuz kalır!', y: 1, ifade: 'kahkaha', cevap: 'Kira da bant da seçimde uçar.' }, { t: '(parayı say)', y: 0 }, { t: 'Sus, adam duyacak.', y: -1, ifade: 'utangac', cevap: 'Duysun. Utansın.' }] }], lines: [
      [N, 'Bant bitti. Elli metresi sokakta, hediye paketi. Gece yarısı. Bakkal kapalı. Mahallede açık tek yer: yokuşun dibindeki büfe.'],
      [N, 'Büfe. Bir buzdolabı, bir ayçekirdeği askısı, bir televizyon. Büfeci on dokuz yaşında. Kulaklıklı. Deniz’in turuncu afişi buzdolabının üstünde.'],
      [N, 'Semih bant istiyor. Büfeci rafı gösteriyor. Bir rulo. Etiketinde fiyat yok. Büfeci fiyatı söylüyor. Üç katı.'],
      ['semih', 'Bu bant mı, kira mı?'],
      [N, 'Büfeci omuz silkiyor. “Seçim tarifesi” diyor. “Yarım saat önce Cevdet abinin yeğeni beş rulo aldı. Biri kaldı. Arz talep.”'],
      [N, 'Semih cebini boşaltıyor. Bozukluklar, bir otobüs kartı, bir sakız. Sen de cebini boşaltıyorsun. Kehribar tanesi tezgâha yuvarlanıyor. Büfeci bakıyor. “Bu ne? Para mı?”'],
      [N, 'Taneyi geri alıyorsun. Parayı tamamlıyorsun. Bant elinde. Son rulo. Büfeci kulaklığını takıyor. “Deniz abla da gelirse ona fiyat daha yüksek” diyor. “O hep ödüyor.”']],
      next: 'g3ara' },

    c2: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece yarısı. İskele. Son afiş için. İskelenin panosu mahallenin en görünür yeri. Vapur bekleyen herkes bakar.'],
      [N, 'Panonun önünde biri. Bir merdiven, bir kova tutkal, bir rulo afiş. Deniz. Keten ceket yok. Eşofman, saçları toplanmış, eli tutkallı.'],
      ['deniz', 'Ah. Sen. Pano dolu sayılır. Yarısı benim. Yarısı...'],
      [N, 'Panonun yarısında Deniz’in afişleri. Turuncu, QR kodlu. Öbür yarısında Cevdet. On sekiz yıllık gülüşüyle. Bir boşluk kalmış. Bir afişlik.'],
      [N, 'Deniz merdivenden iniyor. Tutkallı eliyle yüzüne düşen saçı itiyor. Yanağı tutkal oluyor. Fark etmiyor.'],
      ['deniz', 'Boşluk bir tane. Ya sen ya ben. Taş kağıt makas mı?'],
      [N, 'Deniz bir eliyle tutkal fırçasını sallıyor. Tutkal damlıyor. Ayakkabına. Ayakkabın artık panoya yapışık.']],
      ipucu: 'Gece yarısı, bir iskelede, bir rakiple bir boşluk. Nasıl paylaştığın, bu yarışın tonunu belirler.',
      choices: [
        { t: 'Boşluğa onun afişini as. Sonra babanınkini Cevdet’inkinin yarısının üstüne.', to: 'c2b', set: 'iskele_yardim', guven: { deniz: +2 } },
        { t: '“Taş kağıt makas.” Oyna.', to: 'c2b', set: 'iskele_rekabet', guven: { deniz: +1 } }] },

    c2b: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz’in afişini boşluğa yapıştırıyorsun. Deniz bir an bakıyor. Sonra kahkahayı basıyor. Babanın afişini Cevdet’in alnının üstüne yapıştırıyorsun. Cevdet’in sadece tespihi görünüyor.', 'iskele_yardim'],
      ['deniz', 'Bu kötü bir şey mi, iyi bir şey mi bilmiyorum. Ama çok komik.', 'iskele_yardim'],
      [N, 'Taş, kağıt, makas. Sen taş. Deniz kağıt. Deniz kazanıyor. Afişini yapıştırıyor. Sonra bir afişini geri söküyor. Senin afişini koyuyor yerine. “Kağıt taşı sarar” diyor. “Ben de sardım.”', 'iskele_rekabet'],
      [N, 'İskele boş. Bir martı. Son vapur gitmiş. Deniz merdivenin basamağına oturuyor. Tutkallı ellerine bakıyor.'],
      ['deniz', 'Biliyor musun, ben Kuzguncuk’ta doğmadım. Beş yıl önce geldim. Kira ucuzdu. Şimdi pahalı. Benim yüzümden belki. Kafeler, influencerlar. Ben bunu düzeltmek için aday oldum. Ya da kendimi affettirmek için.'],
      [N, 'Uzaktan bir ses. Yokuştan. Bir şey yırtılıyor. Kâğıt. Uzun bir cırrrr. Sonra bir tane daha.'],
      [N, 'Deniz ayağa kalkıyor. “Bu ne?” Siz koşuyorsunuz.']],
      next: 'c3' },

    c3: { set: 'sokak', mood: 'gergin', on: ['semih', 'tahsin'], lines: [
      [N, 'Yokuşta üç gölge. Kapüşonlu. Ellerinde maket bıçağı. Duvardan duvara koşuyorlar. Afişler iniyor. Babanın yüzü yere düşüyor. Bir kere. On kere.'],
      [N, 'Semih köşeden çıkıyor. Bağırıyor. Gölgeler dağılıyor. Biri düşüyor. Kalkıyor. Kaçarken bir şey düşürüyor.'],
      [N, 'Bir anahtarlık. Üstünde bir logo: “Cevdet Market · 1989.”'],
      [N, 'Baban yokuşun başında. Pijamasının üstüne montu. Uyuyamamış. Afişlerin yarısı yerde. Ayağının dibinde kendi yüzü, ikiye bölünmüş.'],
      [N, 'Baban eğiliyor. Afişin iki parçasını alıyor. Birleştiriyor. Bakıyor. Bir şey demiyor.'],
      ['semih', 'Amca, bu Cevdet’in yeğeni Selçuk. Kesin. Anahtarlık onun. Gidip onlarınkini yırtalım. Hepsini. Şimdi.'],
      [N, 'Semih maket bıçağını yerden almış. Gölgelerden biri düşürmüş. Sana uzatıyor. Baban sana bakıyor.']],
      ipucu: 'Yırtılan bir afiş bir afiştir. Ama cevabın, bu mahallenin seni nasıl bir aday ailesi olarak hatırlayacağını belirler.',
      choices: [
        { t: '“Yırtmıyoruz. Yenisini asıyoruz. Bu gece.”', to: 'c3b', set: 'intikam_yok', adim: 's3_afis.intikam', guven: { baba: +1, oy: +1 } },
        { t: 'Bıçağı al. “Bir tanesi. Bakkalın camındaki.”', to: 'c3b', set: 'intikam_var', guven: { oy: -1 } }] },

    c3b: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'semih'], lines: [
      [N, 'Bıçağı yere bırakıyorsun. Çuvalda kalan afişler. Gece ikide yeniden asıyorsunuz. Baban her birini bir milim düzeltiyor. Semih bandı kesiyor. Saat dört.', 'intikam_yok'],
      [N, 'Bakkalın camı. Cevdet’in gülüşü. Bıçak bir çizgi çiziyor. Cevdet’in yüzü ikiye ayrılıyor. Hayriye Teyze’nin penceresinde bir perde kıpırdıyor.', 'intikam_var'],
      [N, 'Baban senin elindeki bıçağa bakıyor. Bir şey demiyor. Arkasını dönüyor. Eve yürüyor.', 'intikam_var'],
      [N, 'Sabah. Ezan. Bir kuş. Yokuşun başında bir köpek, yerdeki afişlerden birinin üstünde uyuyor. Babanın yüzü köpeğin altında. Köpek huzurlu.']],
      next: 'c3f' },

    c3f: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'semih', 'deniz?iskele_yardim', 'oguz?masa_yardim'], lines: [
      [N, 'Saat üç. Sokak lambası titriyor. Yokuşun başından bir ses. Bir kova. Bir merdiven.'],
      [N, 'Deniz. Eşofmanıyla, tutkal kovasıyla. Merdiveni sırtında. Yanağında hâlâ tutkal. “İskelede bana yer açtın” diyor. “Ben de sana tutkal açayım.”', 'iskele_yardim'],
      [N, 'Telefonuna bir mesaj geliyor. Deniz: “Duydum. Rezalet. Benim bandım kaldı, kapının önüne bıraktım. Bu rekabet değil.” Kapıda bir rulo bant. Turuncu.', 'iskele_rekabet'],
      [N, 'Yokuştan bir el feneri. Oğuz. Omzunda bir merdiven, belinde çekiç. “Masaya yardım eden afişe yardım görür” diyor. Merdiveni duvara dayıyor.', 'masa_yardim'],
      [N, 'Oğuz yukarıda, sen aşağıda. Afiş yukarı gidiyor. Bant yukarı gidiyor. Bir kere ellerin değiyor. Oğuz bir şey demiyor. Bant yapışıyor.', 'masa_yardim'],
      [N, 'Baban köşede, yırtık afişleri topluyor. Birini çuvala değil, cebine koyuyor. Kendi yüzü ortadan bölünmüş. Saklıyor.'],
      ['semih', 'Bu bir kampanya değil artık. Bu bir dizi. Ben de yönetmeniyim.'],
      [N, 'Uzaktan ezan. Sabahın ilk sesi. Duvarlar yeniden doldu. Birkaç afiş yamuk. Baban yamukları görüyor. Bu sefer düzeltmiyor. Yorgun.']],
      next: 'c3c' },

    c3c: { set: 'kuzguncuk_oda', on: ['nuran'], lines: [
      [N, 'Sabah altı. Mutfak. Annen hamur açıyor. Saat altıda. Bir kilo un. İki kilo. Üç.'],
      ['nuran', 'Afiş yırtılır. Gözleme yırtılmaz. Yırtılırsa da yenir.'],
      [N, 'Annen seni yardıma çağırıyor. Hamuru açıyorsun. Yırtılıyor. Annen gülüyor. “Proje yöneticisi” diyor. “Bir hamuru yönetemiyorsun.”'],
      [N, 'Pencereden baban görünüyor. Bahçede. Elinde yırtık afişler. Birini bir masaya koymuş, bantla yapıştırıyor. Yüzünün iki yarısını birleştiriyor. Dikkatle.'],
      [N, 'Annen pencereden bakıyor. Hamurdan elini çekmeden. “Kırk iki yıl” diyor. “Hiçbir şeyi atmaz bu adam. Yırtık bir zarfı bile.”']],
      next: 'g3anne' },

    c3g: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin'], lines: [
      [N, 'Bahçe. Baban bir tabureye oturmuş. Önünde masa. Masada yırtık afişler. Bant, makas, bir de büyüteç. Pul yapıştırıcısı.'],
      [N, 'Yanına oturuyorsun. Baban bir yarım yüzü sana uzatıyor. “Tut” diyor. Öbür yarısını yanına koyuyor. Bantlıyor. Bir yüz yeniden oluyor. Yamuk.'],
      ['tahsin', 'Cevdet’i ilk gördüğümde bakkalın çırağıydı. On dört yaşında. Ona mektup getirirdim. Annesinden. Sivas’tan.'],
      [N, 'Baban bandı dişiyle koparıyor. Bir afiş daha. Bir yüz daha.'],
      ['tahsin', 'Her mektubu kapıda okurdu. Yüksek sesle. Benim önümde. Sonra katlayıp önlüğünün cebine koyardı.'],
      [N, 'Baban afişi elinde tutuyor. Kendi yüzüne bakıyor. Ortasında bir bant izi.'],
      ['tahsin', 'Şimdi bir maket bıçağı gönderiyor. Yeğeniyle. Mektup gelmiyor diye mi değişti insanlar?'],
      [N, 'Cevap vermiyorsun. Baban da beklemiyor. Bir sonraki yarım yüzü uzatıyor. Tutuyorsun.']],
      next: 'c3d' },

    c3d: { tel: { ad: 'Kuzguncuk Dayanışma 🌳', tur: 'grup' }, set: 'kuzguncuk', mood: 'safak', on: ['hayriye', 'cevdet'], lines: [
      [N, 'Sabah yedi. Grup. Fırıncı Hamdi bir fotoğraf atıyor. Yerde yırtık afişler. “Bu ne ayıp?”'],
      ['hayriye', 'Gece kapüşonlular vardı. Gördüm. Biri Selçuk’tu. Yürüyüşünden tanırım.'],
      ['cevdet', 'Komşular, yeğenim bütün gece evdeydi. Ben de evdeydim. Kınıyorum.'],
      [N, 'Kahveci Rıza: “Cevdet abi, Selçuk sabaha karşı kahveye geldi, elinde maket bıçağı vardı, çay içti.” Grup susuyor.'],
      ['cevdet', 'Maket bıçağı... ekmek kesmek için.'],
      [N, 'Hayriye Teyze bir gülen yüz atıyor. Sonra bir tane daha. Sonra bir ekmek. Sonra bir bıçak. Hayriye Teyze emojiyi yeni öğrendi.']],
      next: 'c4' },

    c4: { set: 'kuzguncuk', mood: 'safak', on: ['nuran', 'hayriye', 'cevdet'], lines: [
      [N, 'Sabah sekiz. İskelenin önü. Annen bir tezgâh kurmuş. Bir sac, bir tahta, bir tencere peynir. Bir karton: “Tahsin’in Gözlemesi · Bedava · Oy Yok, Afiyet Var.”'],
      [N, 'Kuyruk. Vapur bekleyenler. İşe gidenler. Öğrenciler. Annen açıyor, katlıyor, çeviriyor. Bir gözleme bir dakika.'],
      [N, 'Hayriye Teyze kuyruğun başında. Kedisi kucağında. Bir gözleme alıyor. Isırıyor. Gözlerini kapatıyor.'],
      ['hayriye', 'Nuran. Kırk yıldır senin gözlemeni yerim. Oyumu kocana vermem. Sana veririm. Ama sen aday değilsin.'],
      [N, 'Bakkalın kapısında Cevdet. Camdaki afişine bakıyor.', 'intikam_var'],
      [N, 'Cevdet camdaki yırtık afişe bakıyor. Sonra iskeleye. Sonra sana. Gülümsüyor. Telefonunu çıkarıyor. Bir fotoğraf çekiyor. Afişin.', 'intikam_var'],
      [N, 'Bakkalın kapısında Cevdet. Duvarlarda babanın afişleri. Yeniden asılmış. Düz. Bir milim bile eğri değil. Cevdet bir afişe yaklaşıyor. Bakıyor. Elini kaldırıyor. İndiriyor. Bakkala giriyor.', 'intikam_yok']],
      next: 'c4b' },

    c4b: { set: 'iskele', on: ['nuran', 'deniz'], tepki: [{ satir: 2, secenekler: [{ t: 'Afiyet olsun!', y: 1, ifade: 'gulumse', cevap: 'Annen bir dahi.' }, { t: '(peynir ekle)', y: 0 }, { t: 'Rakibe gözleme mi?', y: -1, cevap: 'Gözlemenin rakibi olmaz.' }] }], lines: [
      [N, 'Sabah dokuz. Tezgâhın önünde bir turist grubu. Japon. Rehberin elinde bir bayrak. Hepsi gözleme istiyor. Annen kırk gözleme açıyor.'],
      [N, 'Kuyrukta Deniz. Spor kıyafetli. Koşudan dönmüş. Bir gözleme istiyor. Annen bir an duruyor. Rakip aday. Sonra en iyisini veriyor. Bol peynirli.'],
      ['deniz', 'Bu gözleme... bu benim kafemdeki her şeyden iyi. Nuran Hanım, tarifi satar mısınız?'],
      ['nuran', 'Satmam kızım. Ama öğretirim. Salı günleri. Bedava. Oy yok.'],
      [N, 'İmam kuyruğa giriyor. Arkasından papaz. İkisi bir gözlemeyi bölüşüyor. Japon turistler fotoğraf çekiyor. Rehber bir şey anlatıyor. “Kuzguncuk’ta dinler bir gözlemeyi paylaşır.” Turistler alkışlıyor.'],
      [N, 'Kuyruğun sonunda Selçuk. Başı önde. Bir gözleme istiyor. Annen bakıyor. Bir şey demiyor. Gözlemeyi uzatıyor. Selçuk alıyor. Parasını vermek istiyor. Annen almıyor. Selçuk gidiyor. Kızarmış.']],
      next: 'c4c' },

    c4c: { sure: 10, set: 'iskele', on: ['nuran', 'tahsin'], lines: [
      [N, 'Saat on. Kuyruk hâlâ uzun. Bir beyaz minibüs yanaşıyor. Kapısında bir yazı: “Zabıta.”'],
      [N, 'İki memur iniyor. Biri genç, biri tombul. Tombul olan bir kâğıt okuyor. “İzinsiz tezgâh. Kaldırılması gerekiyor. Şikâyet var.”'],
      [N, 'Annen sacı çevirmeyi bırakmıyor. Bir gözleme pişiyor. Kokusu minibüsün içine kadar giriyor.'],
      ['nuran', 'Satmıyorum evladım. Bedava. Bedavaya izin mi lazım?'],
      [N, 'Genç memur kâğıda bakıyor. Bedava hakkında bir şey yok. Tombul memur gözlemeye bakıyor. O da bir şey demiyor.'],
      [N, 'Genç memur alçak sesle söylüyor: “Şikâyet muhtarlıktan geldi teyze. Sabah sekiz buçukta.” Baban bakkala bakıyor. Bakkalın kapısı kapalı.'],
      ['tahsin', 'On sekiz yılda bir kere kapımı çalmadı. Ama zabıtanın numarasını biliyor.']],
      ipucu: 'Bir sac, bir zabıta ve bir şikâyet. Ayak direrseniz mahalle görür; çekilirseniz başka bir kapı açılır.',
      choices: [
        { t: 'Kuyruğa dön. “Kim bu gözlemeyi kaldırsın istiyor? El kaldırsın!”', to: 'c4d', set: 'zabita_dir', adim: 's3_afis.tezgah', guven: { oy: +1 } },
        { t: '“Tamam memur bey. Tezgâh kalkıyor. Gözleme kapı kapı gidiyor.”', to: 'c4d', set: 'zabita_kapi', varsayilan: true, guven: { anne: +1, baba: +1 } }] },

    c4d: { set: 'iskele', on: ['nuran', 'tahsin'], lines: [
      [N, 'Kimse el kaldırmıyor. Kuyruk susuyor. Sonra Japon turistlerden biri el kaldırıyor. Yanlış anlamış. Rehber elini indiriyor. Bütün iskele gülüyor.', 'zabita_dir'],
      [N, 'Tombul memur saatine bakıyor. “On dakika teyze” diyor. “On dakika görmedim.” Gözlemesini alıp minibüse biniyor. Genç memur da.', 'zabita_dir'],
      [N, 'Sacı kaldırıyorsunuz. Annen gözlemeleri bir sepete diziyor. Baban sepeti alıyor. Kapı kapı. Otuz sekiz yıllık rotası.', 'zabita_kapi'],
      [N, 'Baban ilk kapıyı çalıyor. Kapı açılıyor. Baban gözlemeyi uzatıyor. “Postacı Tahsin” diyor. “Bu sefer mektup değil.” Kapıdaki kadın gülüyor. Sepet hafifliyor.', 'zabita_kapi'],
      [N, 'Zabıta minibüsü uzaklaşıyor. Bakkalın camında bir perde aralanıyor. Kapanıyor.'],
      ['nuran', 'Ben kırk yıldır kimseye şikâyet etmedim. Bu da bana bir şey öğretti. Şikâyet bir telefon kadar ucuz.']],
      next: 'c4e' },

    c4e: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye'], tepki: [{ satir: 5, secenekler: [{ t: 'Bülbül dedektif!', y: 1, ifade: 'kahkaha', cevap: 'Dedektif değil, gezgin!' }, { t: '(kediyi sev)', y: 0 }, { t: 'Kedi ne anlar teyze?', y: -1, ifade: 'kizgin', cevap: 'Senden çok anlar!' }] }], lines: [
      [N, 'Öğleye doğru. Merdivenli sokak. Üç çocuk bir basamakta oturmuş. Ellerinde bir kâğıt. Bir rapor.'],
      [N, 'Müdür çocuk raporu okuyor. “Seksen iki afiş ayakta. On sekiz yamuk. Üç tanesini köpek yedi. Bir tanesini Hamdi amca fırın camından içeri aldı, ekmeklerin üstüne koydu.”'],
      [N, 'İkinci çocuk ekliyor: “Selçuk abi sabah bakkalın arkasında ağladı. Biz gördük. Bir şey demedik.” Üçüncü çocuk başını sallıyor. Ciddi.'],
      [N, 'Hayriye Teyze’nin penceresi açılıyor. Elinde Bülbül. Bülbül’ün boynunda tasma. Tasmada küçük, siyah bir kamera.'],
      ['hayriye', 'Bu kedi gece yine kaçtı. Sabah dörtte geldi. Patileri çamur. Bostanın çamuru. Ben o çamuru tanırım.'],
      ['hayriye', 'Torunum diyor kamerası doldu. Ne çektiyse. Bülbül bir şey gördü. Gözlerinden belli.'],
      [N, 'Bülbül esniyor. Uzun, dişli bir esneme. Sonra pencerenin pervazına uzanıyor. Kamera güneşte parlıyor.'],
      [N, 'Müdür çocuk raporuna bir satır ekliyor. Kalemi dilinin ucunda. “Bülbül: şüpheli.”']],
      next: 'c5' },

    c5: { set: 'kafe', on: ['semih', 'tahsin'], son: true, lines: [
      [N, 'Öğlen. Kahvehane. Semih telefonunu masaya koyuyor. Bir video. Gece. Afiş asma. Rap fonda: “Kapını bilen adam, kapını çalan adam.”'],
      [N, 'İzlenme: yüz bin. Yorumlar: “bu amca benim dedem gibi”, “gözleme teyzeye oy”, “Kuzguncuk’a taşınmak istiyorum”, “kira kaç?”'],
      [N, 'Ve bir video daha. Cevdet’in hesabından. Yırtık bir afiş. Bakkalın camı. Başlık: “Rakiplerimizin seviyesi bu. Biz hizmete devam.” Yüz yirmi bin izlenme.', 'intikam_var'],
      [N, 'Kahvehane bölünmüş. Yarısı bir videoyu izliyor, yarısı öbürünü. Okey taşları masada, kimse oynamıyor.', 'intikam_var'],
      [N, 'Ve bir video daha. Cevdet’in hesabından. Bakkalın önü. Cevdet gülümsüyor. “Gençler afiş yırtmış, kınıyorum. Ben kimsenin afişine dokunmam.” Altında yorumlar: “Selçuk senin yeğenin değil mi abi?” Cevdet videoyu bir saat sonra siliyor.', 'intikam_yok'],
      [N, 'Baban videoyu izliyor. Semih’in telefonunda. Kendi yüzü. Gece. Bir milim sağa, bir milim sola.'],
      ['tahsin', 'Bu adam kim? Ben miyim?'],
      [N, 'Kahveci bir çay koyuyor babanın önüne. Bedava. İlk defa kırk yılda. “Muhtarım” diyor. Şaka mı ciddi mi, belli değil.'],
      [N, 'Telefonun titriyor. Bilinmeyen numara. Bir mesaj: “Cuma akşamı kahvehanede açık oturum. Üç aday. Mahalle soracak. Katılım zorunlu değil ama katılmayan kaybeder. —Muhtarlık.”']],
      gelecek: 'Kahvehane münazarası: üç aday, otuz okey masası, bir televizyonsuz akşam; Hayriye Teyze’nin tek bir sorusu ve babanın kâğıdından okuyamadığı bir cevap.' }
  }
};
