import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 5: "Altın Günü"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: ev (Sabahat Teyze’nin salonu ve mutfağı), resmi_daire (telefonda), kuzguncuk (dizi seti), apartman (merdiven, kapı).
// KARAKTERLER: sabahat, kuzey, rustem, duru, fusun.
// Okunan önceki bayraklar: k2_teyze_dogru, k4_panel_foto / k4_panel_bak, k1_tel_oyna, k3_izin_duru, masa_kuzey / masa_duru / masa_orta.
// Büyük kararlar: k5_gun_itiraf / k5_gun_sahte / k5_gun_ertele (e0b), k5_hat_kur / k5_hat_duru / k5_hat_yok (e5d).
// Küçük bayraklar: set_yagmur / set_isik / set_kos, g5_set_uv / g5_set_bos, g5_teyzeler_kabul / g5_teyzeler_kusku, fusun_saril / fusun_soru,
//   kapi_sen / kapi_sabahat / kapi_fusun.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 'c5_gun', ad: 'Altın günü', alt: 'On iki kadın, kırkıncı yıl ve boş bir kese.',
      adimlar: [{ id: 'set', ad: 'Setin altınlarına bak' }, { id: 'teyzeler', ad: 'Saadet Hanım’ı ikna et' }, { id: 'kapi', ad: 'Kapıdaki kargocuyu karşıla' }], gerek: 2,
      odul: { guven: { sabahat: +1 }, not: 'Sabahat Teyze sana daha çok güveniyor · sezon ipucu: sahte kargocunun telefonunda bir adres yazıyor: Kat 9.' } }],
  onceki: [
    ['Kurye altınları vapurda boşalttı ve iskeleye atladı.'],
    ['Santral ekranının videosunu çektin: Kat 9, Netiş, bir hat beklemede.', 'k4_panel_foto'],
    ['Santral ekranını ezberledin, Hakan’ı korudun.', 'k4_panel_bak'],
    ['Asansördeki kibar adam Duru’ya hırkasını, sana kanaryanı sordu.'],
    ['Savcı Bey altın gününün tarihini ve Saadet Hanım’ın adını biliyor.']],
  nodes: {
    g5soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Bir masanın üstünde bordo bir kese duruyor; ağzı kurdeleyle bağlı. Bir el keseden bir çeyrek çıkarıp dişlerinin arasına götürüyor.'],
      [N, 'Diş çeyreğin kenarına bir iz bırakıyor. Altın yumuşaktır; diş izi kalır. Bu çeyrek de iz tutuyor ama kalbi pirinç.'],
      [N, 'Kapı zili çalıyor. Bir kez, kısa ve kibar.']],
      next: 'e0' },

    e0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 5 · Altın Günü', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Cumartesi sabahı yedi. Huzur Apartmanı, üçüncü kat. Sabahat Teyze’nin masasında yine börekler var ama bu sabah kimse yemiyor.'],
      [N, 'Masanın ortasında boş bordo kese duruyor. Saat ikide on iki kadın gelecek; Saadet Hanım’ın kırkıncı yılı.'],
      ['sabahat', 'Kırk yıl. Kırk yıl bir kere bile kese boş gelmedi. Bir kere bile.'],
      [N, 'Sabahat Teyze çarşamba akşamı Saadet Hanım’a her şeyi anlatmıştı. Saadet Hanım ağlamış, sonra “Cumartesi diğerlerine de söyle” demiş.', 'k2_teyze_dogru'],
      ['kuzey', 'Üç yol var babaanne. Ya doğruyu söylersin. Ya ben setten sahte çeyrek getiririm, bir gün idare eder. Ya da ertelersin, su kesintisi dersin.'],
      [N, 'Sabahat Teyze sana bakıyor. Kırk yıllık bir gün, on iki kadın ve senin bir cümlen.']],
      ipucu: 'Sabahat Teyze’nin on iki kadına ne söyleyeceği, bu kadınların bir gün senin için ne yapacağını belirler.',
      choices: [
        { t: '“Doğruyu söyleyin teyze. Hepsine, bir kere. Siz değil, bir dolandırıcı utansın.”', to: 'e0c', set: 'k5_gun_itiraf', guven: { sabahat: +2 },
          buyuk: 'Sabahat Teyze’ye altın gününde doğruyu söyletmeye karar verdin.' },
        { t: '“Setin sahte altınları. Bir gün idare eder. Sonra gerçeklerini bulacağız.”', to: 'e0c', set: 'k5_gun_sahte', guven: { kuzey: +1, sabahat: -1 },
          buyuk: 'Altın gününe sahte altın koymaya karar verdin.' },
        { t: '“Erteleyin. Su kesintisi. Rüstem rahat çalışsın.”', to: 'e0c', set: 'k5_gun_ertele', guven: { rustem: +2, sabahat: -1 },
          buyuk: 'Kırkıncı yıl altın gününü ertelettin.' }] },

    e0c: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Sabahat Teyze bir süre kıpırdamıyor, sonra bir kez başını sallıyor. “Doğru” diyor. “Ben utanmayacağım. Utansın o.”', 'k5_gun_itiraf'],
      [N, 'Sabahat Teyze’nin dudakları inceliyor. “Kırk yılda ikinci yalanım” diyor. “Olsun. Bir günlük.” Kuzey setteki aksesuarcıyı arıyor.', 'k5_gun_sahte'],
      [N, 'Sabahat Teyze telefonu alıp Saadet’i arıyor. “Saadet, su kesik” diyor. Telefonu kapatıp yüzünü buruşturuyor. “Saadet inanmadı. Kırk yıldır su kesilmedi bu binada.”', 'k5_gun_ertele'],
      [N, 'Kuzey telefonunu kapatıp sana dönüyor. “Rüstem bir şey istedi” diyor. “Mor ışıklı bir fener. Bizim sette var. Gel, birlikte alalım.”']],
      next: 'e0d' },

    e0d: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Tuşlu telefon masada bir kez titriyor. Bir mesaj: “Sabahat Hanım, altın gününüz kutlu olsun. Saadet Hanım’a selamlar. Kuryemiz bugün uğrayabilir.”'],
      ['sabahat', 'Benim günüme selam yolluyor. Kırk yıl kimse selam yollamadı, şimdi bir dolandırıcı yolluyor.'],
      [N, 'Kuzey elindeki börek tepsisini masaya bırakıp telefonu alıyor. “Kurye bugün mü?” diyor. “Kadınlar buradayken mi?”'],
      [N, 'Mesajın altında imleç yanıp sönüyor. Cevap yazarsan biri gelecek; yazmazsan belki yine gelecek.'],
      [N, 'Sabahat Teyze gözlüğünü takıp mesajı bir kez daha okuyor. “Saadet’in adını nereden biliyor?” diyor, kimseye değil.'],
      [N, 'Börek tepsisinden yükselen buhar telefonun ekranını buğuluyor. Kuzey ekranı kolunun yeniyle siliyor ve telefonu yeniden babaannesinin önüne koyuyor.']],
      ipucu: 'Bir mesaj kapıyı açar ya da kapatır. Ne yaptığın, öğleden sonra zilin çalıp çalmayacağını değiştirebilir.',
      choices: [
        { t: 'Sabahat Teyze olarak yaz: “Teşekkürler oğlum. Kuryeyi ikide bekliyorum.”', to: 'e1', set: 'c5_sms_yem', guven: { rustem: +1 } },
        { t: 'Mesajın ekran görüntüsünü Rüstem’e yolla, cevap yazma.', to: 'e1', set: 'c5_sms_rustem' },
        { t: 'Mesajı sil. Bugün o adam bu evde yok.', to: 'e1', set: 'c5_sms_sil', guven: { sabahat: +1 } }] },

    e1: { set: 'resmi_daire', on: ['rustem'], lines: [
      [N, 'Rüstem telefonda; sesi bir arabanın içinden geliyor, arkada telsiz ve bir simitçi.'],
      ['rustem', 'Bir şey daha. Bu çeteler altın günlerini sever. Bugün kapıya biri gelebilir, kargocu kılığında. Ben saat birden itibaren apartmanın altındayım. Kimse kahramanlık yapmasın.'],
      ['rustem', 'Mor ışıklı fener de lazım. Sahte altının üstüne bir işaret koyacağız, ileride lazım olur.'],
      ['rustem', 'Videoyu savcıya gösterdim. Pazartesi saat on dörtte dokuzuncu kata arama izni çıkıyor. İki gün dayanın.', 'k4_panel_foto'],
      ['rustem', 'Savcı “bir ekran görüntüsü yok mu” diyor. Yok. Pazartesiye bir şey bulmam lazım. Bir isim, bir liste, bir şey.', 'k4_panel_bak'],
      ['rustem', 'Mesajın görüntüsünü aldım. Kurye gelirse ikide gelir; bunlar dakiktir, çağrı merkezi gibi çalışırlar.', 'c5_sms_rustem'],
      ['rustem', 'Bir de şunu bil: Sabahat Hanım adına cevap yazmışsın. İyi. Çağırdığın adamı ben karşılarım.', 'c5_sms_yem']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kahramanlık yok.', y: 1, cevap: 'Aferin. Bir kere de söz dinle.' }, { t: '(not al)', y: 0 }, { t: 'Kargocu mu?', y: 0, cevap: 'Kargocu. Her zaman kargocu.' }] }],
      next: 'e1b' },

    e1b: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Kuzguncuk’taki setin girişinde bir adam elinde telsizle duruyor; set amiri. Kuzey’i görünce kaşlarını çatıyor.'],
      [N, 'Kuzey’i dün gelmediği için işten çıkarmıştı. Şimdi kapıda, kollarını kavuşturmuş.', 'c3_set_atla'],
      [N, 'Kuzey dün sabah beşte setteydi; amir onu görünce başıyla selam veriyor ama gözü senin üstünde. “Sette yabancı istemem” diyor.', '!c3_set_atla'],
      [N, 'Kuzey’in yüzü gergin. Fener içeride, aksesuarcının masasında; amirin izni olmadan kimse bir şey çıkaramaz.'],
      [N, 'Yağmur makinesinin hortumu ayaklarınızın dibinden geçiyor. Biri “Sessizlik, çekiyoruz!” diye bağırıyor; amir sesini alçaltıyor.']],
      ipucu: 'Kapıda bir amir var ve Kuzey ona bir şey borçlu. Ne yaptığın, Kuzey’in bu işte kalıp kalmayacağını değiştirebilir.',
      choices: [
        { t: 'Amire doğruyu anlat: “Babaannesi dolandırıldı, polisle çalışıyoruz. Bir fener lazım.”', to: 'e2', set: 'c5_amir_dogru', guven: { kuzey: +1 } },
        { t: '“Kuzey bu hafta benim yüzümden aksadı. Kızacaksanız bana kızın.”', to: 'e2', set: 'c5_amir_sen', guven: { kuzey: +1 } },
        { t: 'Kuzey’e bırak. Bir adım geri çekil, bu onun işi ve onun amiri.', to: 'e2', set: 'c5_amir_kuzey' }] },

    e2: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Amir bir süre susuyor, sonra telsizini indiriyor. “Polis mi?” diyor. “Fenerin parasını kesmeyeceğim. Kuzey, pazartesi gel.”', 'c5_amir_dogru'],
      [N, 'Amir sana bakıp gülüyor. “Herkes başkasının suçunu üstlenmez” diyor. “Gir. Ama dokunduğunuz her şeyi geri koyun.”', 'c5_amir_sen'],
      [N, 'Kuzey amirle iki dakika konuşuyor. Amir başını sallıyor; Kuzey dönerken “Pazartesiye kadar deneme süresi” diye fısıldıyor.', 'c5_amir_kuzey'],
      [N, 'Kuzguncuk, öğleye doğru. Taş merdivenli bir sokakta bir dizi seti kurulmuş: kablolar, kamyonlar ve yapay bir yağmur makinesi. Gündüz sahnesi gece gibi çekiliyor; kepenklere siyah bezler gerilmiş.'],
      [N, 'Kuzey bir ışık kutusunu açıp sana mor camlı bir fener uzatıyor. Sonra aksesuarcının masasını gösteriyor: bir kutu sahte çeyrek, bir kutu sahte bilezik.'],
      ['kuzey', 'Aksesuarcı her sahte parçaya mor ışıkta görünen bir harf yazar. S. Bir gece biri gerçek sanıp evine götürmüş, o günden beri.'],
      [N, 'Aşağıdan biri bağırıyor: “Kuzey! Gölge!” Kuzey koşarken “Beş dakika” diyor. Setin dibinde, kutuların arasında yalnız kalıyorsun.']],
      next: 'g5ara' },

    g5ara: { set: 'kuzguncuk', mood: 'gece', lines: [
      [N, 'Mor feneri yakıp setin dibine bakıyorsun.']],
      ipucu: 'Mor ışık gerçeği değil, işareti gösterir. Duvarın dibine ve toprağa bak.',
      oyun: { tur: 'ara', soru: 'Kuzey dönmeden setin dibine bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'duvar', ad: 'Saksıların dibi', t: 'Duvar dibindeki saksıların arasında bir ışık çantası. Mor fenerin altında bir bant parlıyor: “Sahte altın: S. Mor ışıkta.”' },
          { yer: 'zemin', ad: 'Taş döşeme', t: 'Taşların arasında bir çeyrek. Diş izi tutuyor ama mor ışıkta kenarında küçük bir “S” beliriyor.' },
          { yer: 'kapi', ad: 'Kemerli kapı', bos: true, t: 'Kemerli kapının arkasında bir figüran uyuyor. Kostümü damat. Rolü cesetmiş.' },
          { yer: 'pencere', ad: 'Pencere kepengi', bos: true, t: 'Kepengin üstüne siyah bez gerilmiş. Kenarından gün ışığı sızıyor; set gece sanıyor ama değil.' },
          { yer: 'sacak', ad: 'Balkon', bos: true, t: 'Balkondan yapay yağmur damlıyor. Bir kedi altında oturmuş, ıslanmayı reddediyor.' }] },
      choices: [
        { t: 'Setin altınlarının işaretini gördün.', to: 'e2b', sonuc: 'tamam', set: 'g5_set_uv', adim: 'c5_gun.set', guven: { rustem: +1 } },
        { t: 'Setin dibinde bir şey görmedin.', to: 'e2b', set: 'g5_set_bos' }] },

    e2b: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      ['kuzey', 'Fenere mi baktın? Gördün demek. S. Bu harf ileride işe yarar, Rüstem öyle dedi.', 'g5_set_uv'],
      ['kuzey', 'Bir şey bulamadın mı? Sette her şey yalandır zaten. Burada tek gerçek şey balkonun altındaki kedi.', 'g5_set_bos'],
      [N, 'Yağmur makinesi bir an sana doğru dönüyor; bir operatör hata yapmış. Su yağmaya başlıyor, yirmi metrelik bir yağmur, ortasında sen.'],
      [N, 'Kuzey ışık direğinin yanında duruyor. Bir lambayı çevirse yağmurun içinde parlayacaksın. Yağmur seni bekliyor.']],
      ipucu: 'Yapay bir yağmurun altında ne yaptığın, Kuzey’in seni nasıl hatırlayacağını belirler.',
      choices: [
        { t: 'Yağmurun altında kal. Kuzey’e doğru bir adım at.', to: 'e2c', set: 'set_yagmur', guven: { kuzey: +2 } },
        { t: '“Bu ışık kimin? Bana çevir.” Kuzey’in ışığında dur.', to: 'e2c', set: 'set_isik', guven: { kuzey: +1, duru: +1 } },
        { t: 'Kaç. Bir şemsiye bul. Kuzey’i de çek.', to: 'e2c', set: 'set_kos', guven: { kuzey: +1 } }] },

    e2c: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Bir adım atıyorsun; Kuzey de bir adım atıyor. İkiniz yirmi metrelik bir yağmurun ortasında duruyorsunuz. Biri “Kes!” diye bağırıyor, kimse kesmiyor.', 'set_yagmur'],
      [N, 'Kuzey lambayı çevirip ışığı sana veriyor. Yağmur damlaları ışıkta altın gibi parlıyor. “Gölgesiz” diyor. “İlk kez birini gölgesiz çektim.”', 'set_isik'],
      [N, 'Bir şemsiye kapıp Kuzey’in kolundan çekiyorsun. Şemsiye ikinize küçük; ikiniz de yarı ıslak, yarı kuru, gülerek setin dışına koşuyorsunuz.', 'set_kos'],
      [N, 'Kuzey cebinden telefonunu çıkarıyor. Saat on bir buçuk. “Babaanneme yetişelim” diyor. “Börekler bizi bekler, kadınlar beklemez.”'],
      [N, 'Kuzey sahte çeyrek kutusunu koltuğunun altına alıyor.', 'k5_gun_sahte'],
      [N, 'Çıkarken amir Kuzey’in omzuna vuruyor. “Suçunu üstlenen biri olsun hep yanında” diyor; sana göz kırpıyor.', 'c5_amir_sen']],
      next: 'e3' },

    e3: { set: 'ev', mood: 'safak', on: ['sabahat', 'duru'], lines: [
      [N, 'Sabahat Teyze’nin mutfağı unla kaplı. Duru’nun saçında un, önlüğünde un; elinde oklava. Sabahtan beri Sabahat Teyze’nin yanında.'],
      ['duru', 'Sabahat Teyze bana yufka açmayı öğretiyor. Üç tane yırttım. Dördüncüyü yırtmadım, onu ben açmadım.'],
      [N, 'Duru bir anda sesini değiştiriyor ve Sabahat Teyze oluyor: “Kızım, oklava bir el uzantısıdır, sopa değil.” Sabahat Teyze kahkahayı basıyor; elindeki un havaya savruluyor.'],
      ['sabahat', 'Bu kız benim sesimi benden iyi yapıyor. Telefonda kırk yedi dakika beni oynamış, öyle mi? Bir de fasulyeyi benim tarifimle anlatmış.'],
      [N, 'Sabahat Teyze Duru’nun yanağındaki unu siliyor. Bir annenin, bir babaannenin el hareketi.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Dördüncüsü güzel.', y: 1, cevap: 'Değil mi? Bana yakışıyor.' }, { t: '(un al)', y: 0 }, { t: 'Sen yufkadan anlamazsın.', y: -1, cevap: 'Anlamam. Ama oynarım.' }] }],
      next: 'e3a' },

    e3a: { set: 'ev', mood: 'safak', on: ['duru'], lines: [
      [N, 'Duru oklavayı bırakıp telefonunu gösteriyor. Ekranda bir ilan: “Netiş Çağrı Hizmetleri. Tecrübeli, sesi güzel temsilci aranıyor. Pazartesi başlangıç.”'],
      [N, 'Hamdi Abi’nin büfesindeki gazetede dolma kalemle daire içine alınmış ilanın aynısı. Bu sefer internette.', 'c4_ilan_al'],
      [N, 'Hamdi Abi’ye bıraktığın gazetenin fotoğrafındaki ilanın aynısı. Bu sefer internette.', 'c4_ilan_hamdi'],
      ['duru', 'Bu ilan bana bakıyor. Sesi güzel, tecrübeli. İkisi de benim. Başvursam? Dokuzuncu kata içeriden bakarız.'],
      [N, 'Duru’nun yanağında hâlâ un var. Sesi şakacı ama gözleri ciddi; bütün gece düşünmüş gibi.'],
      [N, 'Sabahat Teyze mutfağın kapısından başını uzatıyor. “Ne fısıldaşıyorsunuz? Yufka soğuyor” diyor ve geri çekiliyor.'],
      [N, 'Oklava tezgâhtan yuvarlanıp yere düşüyor. Duru eğilip almıyor; telefonu bırakmadan sana bakıyor.']],
      ipucu: 'Duru dokuzuncu kata girmek istiyor. Ne dediğin, pazartesi orada kimin kulağında kimin sesi olacağını değiştirebilir.',
      choices: [
        { t: '“Başvur. Ama ben her an kulağında olacağım.”', to: 'e3b', set: 'c5_duru_basvur', guven: { duru: +1 } },
        { t: '“Duru, bu adam asansörde kanaryayı sordu. Tehlikeli.”', to: 'e3b', set: 'c5_duru_tehlike' },
        { t: '“Önce Rüstem’e soralım. Bir plan olmadan girme.”', to: 'e3b', set: 'c5_duru_plan', guven: { rustem: +1 } }] },

    e3b: { set: 'apartman', on: ['fusun'], lines: [
      [N, 'Sabahat Teyze seni ikinci kata yolluyor: Füsun Hanım’ın ödünç vereceği on iki çay bardağını alacaksın.'],
      [N, 'Füsun Hanım kapıyı açıyor. Bardaklar bir tepside, hepsi parlatılmış. Kendisi lacivert elbisesini giymiş ama ayakkabısını giymemiş.'],
      ['fusun', 'Bugün bir şey söyleyeceğim. Hepsinin önünde. Belki. Söylemezsem kimse bilmez, ama ben bilirim.'],
      ['fusun', 'Merdivende bana “Buradayım” demiştin. Hâlâ orada mısın?', 'c3_fusun_sen'],
      [N, 'Füsun Hanım tepsiyi sana uzatırken eli bardakları birbirine vurduruyor. İnce, cam bir ses.'],
      [N, 'Kapının arkasında bir çift ayakkabı duruyor; lacivert, alçak topuklu, hiç giyilmemiş gibi parlak.']],
      ipucu: 'Füsun Hanım iki yıldır bir şey taşıyor. Ne dediğin, bunu bugün kimin önünde bırakacağını değiştirebilir.',
      choices: [
        { t: '“Söyleyin Füsun Hanım. Ben salonda yanınızda olurum.”', to: 'e4', set: 'c5_fusun_cesaret', guven: { sabahat: +1 } },
        { t: '“Kimseye söylemek zorunda değilsiniz.”', to: 'e4', set: 'c5_fusun_sakla' },
        { t: 'Bir şey söyleme. Ayakkabılarını kapının önüne koy, bekle.', to: 'e4', set: 'c5_fusun_ayakkabi' }] },

    e4: { set: 'apartman', on: ['fusun', 'duru'], lines: [
      [N, 'Saat bir buçuk. Merdiven boşluğu kızarmış tereyağı kokuyor. Kadınlar birer birer geliyor; ellerinde tepsiler, çantalarında gözlükler.'],
      [N, 'Saadet Hanım bastonuyla merdivenin başında duruyor. Seksenine yakın, keskin bakışlı bir kadın. Seni süzüyor.'],
      [N, 'Füsun Hanım ikinci katın kapısında, lacivert elbisesi ve kırmızı rujuyla. Bugün yukarı çıkmaya hazırlanıyor ama bir türlü çıkamıyor.']],
      next: 'g5kanit' },

    g5kanit: { set: 'apartman', on: ['duru'], lines: [
      [N, 'Saadet Hanım bastonunu korkuluğa dayıyor. “Sen kimsin evladım?” diyor. “Manevi torun mu? Bu yaşta kimse manevi torun edinmez.”']],
      ipucu: 'Saadet Hanım bir yabancıya değil, bir isme güvenir. Telefonunda kimin adı var?',
      oyun: { tur: 'kanit', kim: 'duru', soru: 'Saadet Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'rehber', ad: 'Telefon rehberin', t: 'Rehberde “Sabahat Teyze” yazıyor, bir kalp de var.', sonuc: 'dogru', tepki: 'Saadet Hanım telefonuna bakıyor. “Sabahat Teyze” yazıyor, yanında bir kalp. Saadet Hanım gözlüğünü çıkarıyor. “Tamam” diyor. “Gir.”' },
        { id: 'yaka', ad: 'Kargoyol yaka kartı', t: 'İşyerinin kartı.', sonuc: 'yanlis', tepki: 'Saadet Hanım kartı görünce bastonunu kaldırıyor. “Kargocu mu? Kargocular yalan söyler” diyor. Füsun Hanım aşağıdan “Hep yarın derler!” diye ekliyor.' },
        { id: 'yufka', ad: 'Duru’nun yırtık yufkası', t: 'Üçüncü yufka.', sonuc: 'komik', tepki: 'Saadet Hanım yırtık yufkaya bakıp gülmeye başlıyor. “Bunu sen mi açtın?” diye soruyor Duru’ya. “Gel kızım, ben sana öğreteyim.”' }] },
      choices: [
        { t: 'Saadet Hanım seni içeri aldı.', to: 'e5', sonuc: 'dogru', set: 'g5_teyzeler_kabul', adim: 'c5_gun.teyzeler', guven: { sabahat: +1 } },
        { t: 'Saadet Hanım Duru’yu kucakladı.', to: 'e5', sonuc: 'komik', set: 'g5_teyzeler_yufka', guven: { duru: +1 } },
        { t: 'Saadet Hanım hâlâ kuşkulu.', to: 'e5', set: 'g5_teyzeler_kusku' }] },

    e5: { set: 'ev', on: ['sabahat', 'fusun', 'duru', 'kuzey'], lines: [
      [N, 'Saat ikiye on var. Sabahat Teyze’nin salonu: on iki kadın, on iki fincan, otuz altı börek. Bir de duvarda dört yüz on iki gelin.'],
      [N, 'Sabahat Teyze ayağa kalkıyor. “Arkadaşlar” diyor. “Bu ay kese boş. Bir adam savcıyım dedi, ben de verdim. Kırk yılda ilk kez kandırıldım.” Salon susuyor.', 'k5_gun_itiraf'],
      [N, 'Sabahat Teyze keseyi açıp çeyrekleri masaya döküyor. Saadet Hanım bir tanesini dişliyor; diş izi kalıyor. Kimse bir şey anlamıyor. Sabahat Teyze yüzünü çeviriyor.', 'k5_gun_sahte'],
      [N, 'Su kesintisine rağmen hepsi gelmiş. Saadet Hanım musluğu açıyor, su akıyor. “Sabahat” diyor sadece. Sabahat Teyze oturup ellerini kucağına koyuyor.', 'k5_gun_ertele'],
      [N, 'Fincanlar tabaklarında, kimse kıpırdamıyor. Sonra köşeden, Füsun Hanım’ın sandalyesinden bir ses geliyor.']],
      next: 'e5c' },

    e5c: { set: 'ev', on: ['sabahat', 'fusun'], sure: 10, lines: [
      ['fusun', 'İki yıl önce. Beni de aradılar. Polisim dediler, hesabın terör soruşturmasında dediler. Bir kargocu geldi, kırk bin lira verdim. Kimseye söylemedim.'],
      ['fusun', 'Kızıma söylemedim, Sabahat’e söylemedim. Bel seksen iki derim ya, seksen altı. Onu da söylemedim. Bu da öyle bir şey işte.'],
      [N, 'Füsun Hanım ellerini yüzüne kapatıyor. Ruju fincanın kenarında kalmış. Sabahat Teyze ona doğru bir adım atıyor, sonra duruyor.'],
      [N, 'Füsun Hanım konuşurken gözü bir an sana kayıyor. Merdivende ona söylediğin gibi salonda, onun yanındasın.', 'c5_fusun_cesaret'],
      [N, 'Merdivende ona “Kimseye söylemek zorunda değilsiniz” demiştin. Yine de söyledi; kimse zorlamadan.', 'c5_fusun_sakla']],
      ipucu: 'İki yıllık bir sır ortaya çıktığında ilk dokunuş da ilk soru kadar önemlidir.',
      choices: [
        { t: 'Bir şey söyleme. Sabahat Teyze’nin elini Füsun Hanım’ın eline koy.', to: 'e5d', set: 'fusun_saril', varsayilan: true, guven: { sabahat: +1 } },
        { t: '“Füsun Hanım, o kargocunun yüzünü hatırlıyor musunuz?”', to: 'e5d', set: 'fusun_soru', guven: { rustem: +2 } }] },

    e5d: { set: 'ev', on: ['sabahat', 'fusun', 'duru'], lines: [
      [N, 'Sabahat Teyze’nin elini alıp Füsun Hanım’ın eline koyuyorsun. İki el: biri iğne izli, biri menekşe kokulu. Füsun Hanım hıçkırarak gülüyor.', 'fusun_saril'],
      ['fusun', 'Hatırlıyorum tabii. Sol kaşında yara izi vardı. Yeleğinde bir kargo yazısı. Bir de çok kibardı, ayakkabılarını çıkardı.', 'fusun_soru'],
      ['duru', 'Bir fikrim var. Bir telefon zinciri. Biri sizi savcıyım diye ararsa kapatmadan önce Sabahat Teyze’yi ararsınız. O da bir sonrakini. En sonunda da biri polisi.'],
      ['sabahat', 'Altın Günü Hattı. Kırk yıldır her ay birbirimizi arıyoruz zaten. Bundan sonra bir sebebi olur.'],
      [N, 'Saadet Hanım bir kalem uzatıyor. Defterin arka sayfasında boş bir satır var; zincirin en ucuna bir isim yazılacak.']],
      ipucu: 'Zincirin ucuna kimin adının yazılacağı, bu hattın sesinin kimin sesi olacağını belirler.',
      choices: [
        { t: 'Kalemi al. Kendi numaranı yaz. “Zincirin ucunda bir çağrı merkezcisi olsun.”', to: 'e6', set: 'k5_hat_kur', guven: { duru: +1, sabahat: +1 },
          buyuk: 'Altın Günü Hattı’nın ucuna kendi numaranı yazdın.' },
        { t: 'Kalemi Duru’ya uzat: “Bu senin fikrin.”', to: 'e6', set: 'k5_hat_duru', guven: { duru: +2 },
          buyuk: 'Altın Günü Hattı’nı Duru’ya bıraktın.' },
        { t: '“Bu iş polisin. Zincirin ucuna Rüstem’i yazalım.”', to: 'e6', set: 'k5_hat_yok', guven: { rustem: +1 },
          buyuk: 'Altın Günü Hattı’nın ucuna Rüstem’i yazdırdın.' }] },

    e6: { set: 'apartman', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Saat ikiyi bir geçe zil çalıyor; bir kez, kısa ve kibar. Salonda on iki kadın aynı anda susuyor.'],
      [N, 'Kapı deliğinde kargo yeleği giymiş bir adam var. Sol kaşında bir yara izi; elinde boş bir koli. Yeleğin üstünde Kargoyol yazıyor.'],
      [N, 'Füsun Hanım’ın eli Sabahat Teyze’nin kolunda kasılıyor. Rüstem merdivenin altında bekliyor; kimse kapıyı açmazsa adam gidecek.'],
      [N, 'Sabah Sabahat Teyze adına yazdığın mesaj aklında: “Kuryeyi ikide bekliyorum.” Saat ikiyi bir geçiyor. Gelen o.', 'c5_sms_yem'],
      [N, 'Sabah mesajı silmiştin. Adam yine de gelmiş; bunlar cevap beklemez, takvime bakar.', 'c5_sms_sil']],
      ipucu: 'Kapıyı kimin açtığı, o kapının ardındaki adama kimin yüzünü göstereceğini belirler.',
      choices: [
        { t: 'Kapıyı sen aç. Kargoyol’dansın. “Hangi şubeden geldin arkadaş?”', to: 'e6b', set: 'kapi_sen', adim: 'c5_gun.kapi', guven: { rustem: +1 } },
        { t: 'Sabahat Teyze açsın. Kendi kapısı.', to: 'e6b', set: 'kapi_sabahat', adim: 'c5_gun.kapi', guven: { sabahat: +2 } },
        { t: 'Füsun Hanım’a bak. İki yıl bekledi.', to: 'e6b', set: 'kapi_fusun', adim: 'c5_gun.kapi', guven: { sabahat: +1, rustem: -1 } }] },

    e6b: { set: 'apartman', mood: 'gergin', on: ['rustem', 'fusun'], lines: [
      [N, 'Kapıyı açıyorsun. Adam bir an rahatlıyor: bir genç, bir komşu. Sonra uzattığın Kargoyol kartını görüyor ve yüzü değişiyor. “Yanlış kapı” diyor.', 'kapi_sen'],
      [N, 'Sabahat Teyze kapıyı açıyor. Adam “Sabahat Hanım, Savcı Bey’in selamı var” diyor. Sabahat Teyze “Ben de sana bir selam vereyim” diyor ve kapıyı ardına kadar açıyor.', 'kapi_sabahat'],
      [N, 'Füsun Hanım dimdik, tek adım bile duraksamadan kapıya yürüyor. Adamın yüzüne bakıp “Ayakkabılarını çıkar evladım” diyor. Adam donup kalıyor; tanımış.', 'kapi_fusun'],
      [N, 'Merdivenden iki sivil polis çıkıyor. Adam koşmaya çalışıyor; Rüstem bir alt sahanlıkta, elinde bir dürüm, yolunu kesiyor.'],
      ['rustem', 'Kırk ikinci fotoğrafın bir yüzü oldu. Hoş geldin. Adın ne? Söyleme, birazdan kendin söylersin.'],
      [N, 'Polis adamın telefonunu alıyor. Ekranda bir not: “Teslim noktası: Kat 9.”']],
      next: 'g5sahanlik' },

    g5sahanlik: { set: 'apartman', mood: 'gergin', on: ['rustem', 'fusun', 'sabahat'], lines: [
      [N, 'Merdiven boşalıyor. Sahanlıkta Rüstem, Füsun Hanım ve Sabahat Teyze kalıyor. Bir de yarım kalmış bir dürüm.'],
      ['rustem', 'Füsun Hanım, iki yıl önceki dosyanız bende var. Kırk bin. Kimse şikâyet etmediği için kapanmıştı. Şimdi açıyorum.'],
      ['fusun', 'Açın. Bir de bir şey yazın dosyaya. Belim seksen altı. Seksen iki değil. Yazın onu da.'],
      [N, 'Rüstem gülmeden defterine yazıyor: “Bel seksen altı.” Sabahat Teyze gülüyor, sonra Füsun Hanım da.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Seksen altı da güzel.', y: 1, cevap: 'Güzel tabii. Seksen iki yalan.' }, { t: '(gül)', y: 1 }, { t: 'Bu dosyaya girmez.', y: -1, cevap: 'Girer. Her şey girer.' }] }],
      next: 'e6c' },

    e6c: { set: 'apartman', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Polis arabası kapıda beklerken sahte kargocunun telefonu Rüstem’in cebinde çalmaya başlıyor. Ekranda tek kelime: Savcı.'],
      [N, 'Rüstem telefonu çıkarıp sana uzatıyor. “Kargocu sustu” diyor. “Ama telefonu konuşabilir.”'],
      ['rustem', 'Açarsan sesini çıkarma. Açmazsan da bir şey olmaz. Ama kırk saniye çalarsa şüphelenir.'],
      [N, 'Telefon avucunda titriyor. Kapıda Duru, hırkasının düğmesini parmaklarının arasında çeviriyor.'],
      [N, 'Salondan Sabahat Teyze’nin sesi geliyor: “Kim arıyor? O mu?” Salondaki çay kaşıklarının sesi bir anda kesiliyor.']],
      ipucu: 'Savcı Bey kuryesini arıyor. Ne yaptığın, onun pazartesiye kadar ne bileceğini değiştirir.',
      choices: [
        { t: 'Aç ve sus. Dinle.', to: 'e7', set: 'c5_tel_dinle', guven: { rustem: +1 } },
        { t: 'Telefonu Duru’ya ver. Kargocunun sesini yapabilir mi?', to: 'e7', set: 'c5_tel_duru', guven: { duru: +1 } },
        { t: 'Çalsın. Kimse açmasın. Bırak Savcı Bey kuryesini merak etsin.', to: 'e7', set: 'c5_tel_birak' }] },

    e7: { set: 'ev', mood: 'gece', son: true, on: ['sabahat', 'fusun', 'kuzey', 'duru'], lines: [
      [N, 'Akşam. Kadınlar gitmedi. Börekler bitti; ikinci demlik, üçüncü demlik. Füsun Hanım’ın kızı haberi duyup gelmiş, annesinin yanında oturuyor.'],
      [N, 'Duru köşede Saadet Hanım’la yufka açıyor; Kuzey salonun lambasını değiştirmiş, gölgesiz bir ışık veriyor. Sabahat Teyze defterin arka sayfasındaki zinciri okuyor.'],
      [N, 'Sahte çeyrekler hâlâ masada. Saadet Hanım birini mor ışığa tutup “S” harfini görüyor ve gülümsüyor. “Sabahat” diyor. “Senin harfin.”', 'k5_gun_sahte'],
      [N, 'Rüstem’den bir mesaj: “Sahte kargocu konuştu. Netiş, dokuzuncu kat. Pazartesi saat on dört. Ama içeride birinin olması lazım. Biri liste görsün.”'],
      [N, 'Duru mesajı omzunun üstünden okuyor. Bir şey diyecek gibi oluyor, sonra hırkasının düğmesiyle oynuyor.'],
      [N, 'Sonra telefonunu açıp sana gösteriyor: Netiş’e başvurusu gitmiş. “Sesi güzel” kutusuna bir tik atmış.', 'c5_duru_basvur'],
      [N, 'Kargocunun telefonunu açıp sustuğun kırk saniye aklında. Hattın öbür ucunda kibar ses yalnızca “Alo? Teslim oldu mu?” demişti; sonra bekleme müziği.', 'c5_tel_dinle'],
      [N, 'Duru kargocunun sesiyle “Teslim tamam abi” demişti; Savcı Bey “Aferin” deyip kapatmıştı. Rüstem bu sefer gerçekten gülmüştü.', 'c5_tel_duru'],
      [N, 'Kargocunun telefonu akşama kadar on bir kez çaldı. Kimse açmadı. On ikincide sustu.', 'c5_tel_birak'],
      [N, 'Füsun Hanım kapıda ayakkabılarını giyerken sana bakıyor. Öğlen kapının önüne koyduğun ayakkabılar bunlar.', 'c5_fusun_ayakkabi'],
      ['duru', 'Tehlikeli dedin, biliyorum. Ama sen de çantayı açtın, telefonu açtın. Sıra bende.', 'c5_duru_tehlike'],
      ['duru', 'Rüstem’e sordum. “Bir planla gir” dedi. Plan sensin.', 'c5_duru_plan'],
      [N, 'Kuzey lambanın altında, set amirinden bir mesaj okuyor: “Pazartesi gel.” Sana gösterip gülümsüyor.', 'c5_amir_dogru']],
      gelecek: 'Pazartesi saat on dört. Dokuzuncu katta bir liste var ve birinin onu görmesi lazım. Duru hırkasını giymiş bile.' }
  }
};
