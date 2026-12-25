import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 9: "Oyma Sandalye"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: sokak, gazino, gazino_ust, gazino_bahce. KARAKTERLER: nejat, saniye, tahsin, sahin, rustem, kadir, leyla, ferit.
// Gün 6. Okunan önceki bayraklar: k2_nejat_koru, k3_zarf_al, k6_rustem_kurtar, k6_kart_*, k7_kasa_birlikte, k7_yusuf_soz,
//   k8_saniye_tanik / _kal / _tuzak, k8_leyla_gel, masaya_davet.
// Büyük kararlar: k9_tahsin_kefil / k9_tahsin_sahin (j3), k9_mualla_soyle / k9_mualla_sakla (j6).
// Küçük bayraklar (sonra okunur): riza_defter (Kaptan Rıza'nın asıl defteri), rustem_son_evet, rustem_tanik, cevdet_dost.
// Kaptan Rıza anlatıcı ağzından.

export const cast = {};

export const bolum9 = {
  start: 'j0',
  gorevler: [
    { id: 'r9_masa', ad: 'Masa kuruluyor', alt: 'Ezana bir gün var. Gazino artık Ferit’in. Tanıklarını ve kâğıtlarını topla.',
      adimlar: [{ id: 'kapi', ad: 'Gazinoya gir' }, { id: 'tahsin', ad: 'Tahsin’in itirafını dinle' }, { id: 'bahce', ad: 'İki reisi aynı sofraya oturt' },
        { id: 'salon', ad: 'Salonda Ferit’in hazırlığını bul' }], gerek: 3,
      odul: { guven: { sahin: +1 }, not: 'Şahin Reis sana daha çok güveniyor · ipucu: tanık getirmek, kâğıt getirmekten zordur.' } }],
  onceki: [
    ['Kumru Ada’da Mualla Hanım’ı buldun. Ambarın tapusu onun adına.'],
    ['Leyla seninle adaya geldi.', 'k8_leyla_gel'],
    ['Leyla’yı iskelede bıraktın.', 'k8_leyla_kal'],
    ['Saniye Hanım ezanda masada konuşacak.', 'k8_saniye_tanik'],
    ['Saniye Hanım adada kaldı, defterini sana verdi.', 'k8_saniye_kal'],
    ['Saniye Hanım Ferit’i gazinoya çağırdı.', 'k8_saniye_tuzak']],
  nodes: {
    j0: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Sabaha karşı dört. Barış masasının başına oyma, maun bir sandalye konmuş. Sırtına bir dümen oyulmuş.'],
      [N, 'Kapı açılıyor ve krem rengi takım elbiseli biri içeri giriyor.'],
      [N, 'Sandalyenin önüne bir iskambil kâğıdı bırakıyor.'],
      [N, 'Ondan önce bütün bir gün var.']],
      next: 'j1' },

    j1: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 9 · Oyma Sandalye', lines: [
      [N, 'Sabah yedi. Yokuşun başındaki kahvehanenin camına bir kara tahta dayanmış. Tebeşirle üç sütun çizilmiş: “KADİR”, “ŞAHİN”, “FERİT”. Altlarında çentikler var; en uzunu Ferit’in altında.'],
      [N, 'Kahveci seni görünce önlüğünü siliyor. “Yarın ezanda kim kalkar masadan, mahalle bahis tutuyor” diyor. “Sen de bir çentik atar mısın? İçeriden bilen biri.”'],
      [N, 'Tebeşiri uzatıyor. İçerideki masalardan dört adam başını kaldırıp bakıyor.']],
      ipucu: 'Bu tahtayı yarın bütün yokuş okuyacak.',
      choices: [
        { t: 'Tebeşiri al, dördüncü bir sütun çiz: “BARIŞ.” Altına bir çentik at.', to: 'j1b', set: 'bahis_baris' },
        { t: 'Tahtayı eline al, süngerle sil.', to: 'j1b', set: 'bahis_sil' },
        { t: '“Ben bahse girmem abi.” Yürü.', to: 'j1b', set: 'bahis_yok' }] },

    j1b: { set: 'sokak', mood: 'safak', on: ['nejat?k2_nejat_koru'], lines: [
      [N, 'Kahveci yeni sütuna bakıp başını kaşıyor. İçeriden biri kalkıp gelip BARIŞ’ın altına bir çentik daha atıyor. Sonra bir tane daha.', 'bahis_baris'],
      [N, 'Tahtayı siliyorsun. Kahveci itiraz etmiyor; içeriden biri “Haklı” diyor. Tahta kapkara kalıyor.', 'bahis_sil'],
      [N, 'Arkandan tebeşirin tahtada gıcırdadığını duyuyorsun. Biri Ferit’in altına bir çentik daha atmış.', 'bahis_yok'],
      [N, 'Sabah sekiz. Yakamoz’un ön kapısına pirinç bir kilit vurulmuş. Üstündeki levhada “Mavi Körfez Gayrimenkul. İzinsiz girilmez.” yazıyor.'],
      [N, 'Kapının önünde Ferit’in bir adamı duruyor. Elinde bir anahtar halkası, ağzında bir kürdan.'],
      ['nejat', 'Arka kapının anahtarı hâlâ bende. Kırk yıllık kilit. Ferit onu bilmiyor.', 'k2_nejat_koru'],
      [N, 'Nejat’ı göremiyorsun. Gazinosunu kaybedince ortadan kaybolmuş; kimse nereye gittiğini bilmiyor.', 'k2_nejat_ver'],
      [N, 'Adam kürdanı dişlerinin arasında çevirip kahvehanenin tahtasına bakıyor, sonra sana. Bahsi kimin kazanacağını hesaplıyor gibi.']],
      ipucu: 'Kilidi kırarsan Ferit’e savaş ilan edersin. Arka kapı sessizdir, ama ona bir dost lazım.',
      choices: [
        { t: 'Hilmi’den bir levye iste ve kilidi kır.', to: 'j2', set: 'kilidi_kirdi', adim: 'r9_masa.kapi', guven: { kadir: +1 } },
        { t: 'Nejat’la arka kapıdan gir.', to: 'j2', set: 'arka_kapi', adim: 'r9_masa.kapi', if: 'k2_nejat_koru' },
        { t: 'Ferit’in adamına git: “Ev sahibin misafir bekliyor. Anahtarı ver.”', to: 'j2', set: 'ferit_adami', adim: 'r9_masa.kapi' }] },

    j2: { set: 'gazino', mood: 'gergin', on: ['saniye?k8_saniye_tanik', 'saniye?k8_saniye_tuzak'], lines: [
      [N, 'Kilit levyenin altında çatırdayarak açılıyor. Ferit’in adamı bir şey demeden telefon kulübesine koşuyor.', 'kilidi_kirdi'],
      [N, 'Arka kapı inleyerek açılıyor. Nejat eşikte durup gazinosuna bakıyor, gözleri doluyor.', 'arka_kapi'],
      [N, 'Adam bir süre düşünüyor, sonra anahtarı sana atıyor. “Ev sahibi kibar adamdır” diyor. “Kibar adama kibar cevap.”', 'ferit_adami'],
      [N, 'Salon değişmiş. Tezgâhlar cilalanmış, perdeler yıkanmış. Barış masası yeniden kurulmuş ve başına oyma, maun bir sandalye konmuş.'],
      [N, 'Sandalyenin sırtında oyma bir dümen var. Kara Cemil’in sandalyesi bu; Ferit babasının yerini hazırlamış.'],
      ['saniye', 'Dokuzda buradayım evladım. Kırk bir yıldır öyle. Defterim de yanımda.', 'k8_saniye_tanik'],
      ['saniye', 'Geldim. Ferit gece gelecek. Kürkün astarına bakacak. Ben de tezgâhın arkasında olacağım.', 'k8_saniye_tuzak'],
      [N, 'Vestiyer boş. Saniye Hanım’ın kareli defteri senin çantanda.', 'k8_saniye_kal'],
      [N, 'Sahnenin üstündeki tabelanın “Yakamoz” yazısının üstüne beyaz bir bez gerilmiş. Bezde mavi harflerle “Mavi Körfez Gazinosu” yazıyor.']],
      next: 'j2t' },

    j2t: { set: 'gazino', mood: 'gergin', on: ['nejat?arka_kapi'], lines: [
      ['nejat', 'Kırk yıl halamın adıyla açtım bu kapıyı. Bir gecede adını değiştirmiş.', 'arka_kapi'],
      [N, 'Bezin bir ucu çivilenmiş, öbür ucu iple bağlanmış. Bir çekişte iner.'],
      [N, 'Ferit gelip tabelasına bakınca ne göreceğini sen seçeceksin.']],
      ipucu: 'Bezi indirirsen Ferit’e kendi ev sahipliğini yediremezsin. Bırakırsan masaya onun gazinosunda oturursun.',
      choices: [
        { t: 'İpi çöz ve bezi indir.', to: 'j2p', set: 'tabela_indi', guven: { kadir: +1 } },
        { t: 'Bezi bırak. Tabelanın kavgası ezandan sonra.', to: 'j2p', set: 'tabela_kaldi' }] },

    j2p: { set: 'gazino', mood: 'gergin', on: [], lines: [
      [N, 'Bez yere süzülüyor; altından eski, solmuş harfler çıkıyor: Yakamoz.', 'tabela_indi'],
      [N, 'Sahnenin yanında pikabın kapağı açık. Üstünde yeni bir plak duruyor, iğne başında bekliyor. Kabın üstünde el yazısıyla tek satır: “Ezan bitince.”'],
      [N, 'Plağın etiketini okuyorsun: “Mavi Körfez. Mualla.” Ferit ezanda, masa kurulurken bu şarkıyı çaldıracak.']],
      ipucu: 'Barış gecesi karanlıkta da bir plak çalmıştı. Ferit bunu biliyor.',
      choices: [
        { t: 'Plağı kabıyla birlikte al, ceketinin içine sakla.', to: 'j2q', set: 'plak_al' },
        { t: 'Plağı raftaki başka bir plakla değiştir, kabını bırak.', to: 'j2q', set: 'plak_degis' },
        { t: 'Dokunma. Ferit’in neyi çalacağını bilmek de bir şeydir.', to: 'j2q', set: 'plak_kal' }] },

    j2q: { set: 'gazino', mood: 'gergin', on: [], lines: [
      [N, 'Plak ceketinin altında soğuk ve ağır. Pikabın kolu boşlukta duruyor.', 'plak_al'],
      [N, 'Raftan tozlu bir oyun havası plağı çekiyorsun. Mavi Körfez’in kabına onu koyup pikaba yerleştiriyorsun. Asıl plak rafın arkasında.', 'plak_degis'],
      [N, 'Pikabın kapağını kapatıyorsun. İğne plağın başında, ezanı bekliyor. Ferit’in neyi çalacağını artık biliyorsun.', 'plak_kal'],
      [N, 'Mutfak kapısında yaşlı bir garson, Yaşar Abi, önlüğünü katlıyor. Kırk yıl bu salonda tepsi taşımış. Yanında bir karton kutu: bir çay ocağı, bir fotoğraf, bir tespih.'],
      [N, '“Ferit Bey yeni garsonlar getirdi” diyor. “Bana ‘Siz dinlenin’ dedi. Kırk yıl dinlenmedim, şimdi nasıl dinlenirim?”']],
      ipucu: 'Yaşar Abi bu salonun bütün gecelerini gördü. Yarın da görmek istiyor.',
      choices: [
        { t: '“Önlüğünü katlama Yaşar Abi. Ezanda masanın çayını sen getireceksin.”', to: 'j2s', set: 'yasar_kal' },
        { t: 'Kutuyu kucakla: “Gel, kapıya kadar taşıyayım.”', to: 'j2s', set: 'yasar_tasi' }] },

    j2s: { set: 'gazino', mood: 'gergin', on: [], lines: [
      [N, 'Yaşar Abi önlüğünü yeniden açıp beline bağlıyor. Çay ocağını kutudan çıkarıp mutfağın rafına, eski yerine koyuyor. “Ferit Bey sorarsa” diyor, “ben hiç gitmedim.”', 'yasar_kal'],
      [N, 'Kutuyu kapıya kadar taşıyorsun. Kutunun içindeki tespih her adımda tıkırdıyor; Yaşar Abi’nin kırk yıllık bahşiş tespihi.', 'yasar_tasi'],
      [N, 'Yaşar Abi eşikte durup salona son bir kez bakıyor. “Kırk yıl” diyor. Sonra kutuyu senden alıp yokuşa yürüyor.', 'yasar_tasi']],
      next: 'j2r' },

    j2r: { route: [['k7_yusuf_soz', 'j2k'], ['k6_rustem_kurtar', 'j2k'], ['', 'j3']] },

    j2k: { set: 'gazino', mood: 'gergin', on: [], lines: [
      [N, 'Kapıdan beyaz bıyıklı yaşlı bir adam giriyor. Beyaz Körfez’in kaptanı; bileğinde solmuş bir çapa dövmesi var.'],
      [N, 'Kaptan Rıza kırk yıl önce Kara Cemil’in de kaptanıymış. Koltuğunun altında deri kaplı kalın bir defter taşıyor.'],
      [N, '“Yusuf sözünü tuttuğunuzu söyledi” diyor. “Oğluna kimse dokunmadı. Ben de kendi sözümü tutayım.”', 'k7_yusuf_soz'],
      [N, '“Rüstem’i filikaya siz indirmişsiniz” diyor. “O çocuğun ambarda bağlı durmasına ben de razı değildim. Ama sesimi çıkaramadım.”', 'k6_rustem_kurtar'],
      [N, 'Defteri açıp bir sayfayı gösteriyor. Kendi el yazısıyla: “05.35 Eski Ambar İskelesi. Armatör emri. 05.48 ayrılış.” Asıl seyir defteri bu.']],
      ipucu: 'Asıl defter masaya gelirse kimse “tadilat” diyemez. Kaptanı masaya getirmek daha da zor.',
      choices: [
        { t: 'Defteri al: “Sağ olun Kaptan.”', to: 'j3', set: 'riza_defter', delil: 'seyir_defteri' },
        { t: '“Ezanda defteri siz getirin. Masaya kendi elinizle koyun.”', to: 'j3', set: ['riza_defter', 'kaptan_davet'], delil: 'seyir_defteri', guven: { sahin: +1 } }] },

    j3: { set: 'gazino_ust', mood: 'gergin', on: ['tahsin'], soru: 'Tahsin’i ne yapacaksın?', lines: [
      [N, 'Üst katta Tahsin masanın planını çiziyor. Ferit onu sandalyeleri dizmesi için yollamış.'],
      ['tahsin', 'Zarfım hâlâ sende mi? Sakla. Belki bir gün bana geri verirsin.', 'k3_zarf_al'],
      ['tahsin', 'Işıklar sönünce ipi makasımla kestim. İki öksürük, on bir saniye. Tespihi lavabo koridorunda Rüstem’e verdim. Taneyi senin cebine o koydu.'],
      ['tahsin', 'İki ailenin imzasını ben attım. Ağabeyimin S’sini kırk yıldır ben yazarım. Kadir’in K’sindeki noktayı bilmiyordum.'],
      [N, 'Kalemini bırakıp ellerine bakıyor.'],
      ['tahsin', 'Hep arka masadaydım. Ferit bana ön masayı gösterdi. Poliçeyi de bana imzalatmak istedi; imzalamadım, suretini sakladım. Kasadaki kâğıtların asıllarını da Saniye’ye verdim.'],
      [N, 'Tahsin ceketinin cebinden yirmi yıllık purosunu çıkarıyor. Bir süre parmaklarının arasında çeviriyor. “Ateşin var mı?” diye soruyor, kendi sorusuna şaşırarak.']],
      ipucu: 'Tahsin konuştu. Onu ezanda tanık yaparsan sözünü tutman gerekir. Ağabeyine verirsen hesap evin içinde görülür.',
      choices: [
        { t: '“Ezanda bunu masada anlat. Ben senin için konuşacağım.”', to: 'j3a', set: 'k9_tahsin_kefil', adim: 'r9_masa.tahsin', delil: 'puro_makasi',
          buyuk: 'Tahsin’e kefil oldun. Ezanda kendi ağzıyla konuşacak.' },
        { t: 'Kapıyı aç ve Şahin Reis’i çağır.', to: 'j3a', set: 'k9_tahsin_sahin', adim: 'r9_masa.tahsin', guven: { sahin: +1 },
          buyuk: 'Tahsin’i ağabeyine teslim ettin. Tahsin artık masada susacak.' }] },

    j3a: { set: 'gazino_ust', mood: 'gergin', on: ['tahsin'], lines: [
      [N, 'Tahsin purosunu hâlâ tutuyor; gözü senin elinde.']],
      ipucu: 'O puro yirmi yıldır bir sevinç günü bekliyor. Bugün o gün mü?',
      choices: [
        { t: 'Bir kibrit çak, purosunu yak.', to: 'j3b', set: 'puro_yak' },
        { t: '“Ezandan sonra yak Tahsin Bey. O zaman bir sebebi olur.”', to: 'j3b', set: 'puro_bekle' }] },

    j3b: { set: 'gazino_ust', mood: 'gergin', on: ['tahsin', 'sahin'], lines: [
      [N, 'Puro ilk çekişte öksürtüyor. Tahsin gözleri yaşararak gülüyor; yirmi yıllık tütün odayı acı bir kokuyla dolduruyor.', 'puro_yak'],
      [N, 'Tahsin purosunu cebine geri koyuyor. “Ezandan sonra” diyor. “Bir sebebi olursa.”', 'puro_bekle'],
      [N, 'Tahsin çantasından imzasız bir poliçe sureti çıkarıp sana veriyor. “Bunu da al” diyor. “Ferit’in imzalattıramadığı kâğıt.”', 'k9_tahsin_kefil'],
      [N, 'Şahin Reis kapıda beliriyor. Kardeşine bakıyor; Tahsin ayağa kalkıp gözlüğünü çıkarıyor.'],
      [N, 'Şahin Reis odadaki dumanı koklayıp kardeşinin elindeki puroya bakıyor. “Yaktın mı sonunda?” diyor. Sesinde yirmi yıl önceki bir şaka var.', 'puro_yak'],
      ['sahin', 'Babam seni arka masaya oturttu Tahsin. Ben de izin verdim. Kırk yıl.'],
      ['sahin', 'Ezanda konuşacaksın. Konuşmazsan da ben senin yerine konuşmayacağım.', 'k9_tahsin_kefil'],
      ['sahin', 'Konağa dön. Ezandan sonra seninle ben konuşacağım. Masada değil.', 'k9_tahsin_sahin'],
      [N, 'Tahsin başını eğip ağabeyinin yanından geçiyor. Kapıda bir an duruyor, sonra merdivenden iniyor.']],
      next: 'j3r' },

    j3r: { route: [['k9_tahsin_kefil', 'j3p'], ['', 'j5']] },

    j3p: { set: 'gazino_ust', mood: 'gergin', on: ['sahin'], lines: [
      [N, 'Elindeki suret, yangından altı gün önceki poliçenin kendisi. Ferit’in adı yazılmış, Tahsin’in imza hanesi boş bırakılmış.'],
      ['sahin', 'Kardeşim imzalamamış. Bu kadarını da yapmamış demek.']],
      delil: 'sigorta_policesi', next: 'j5' },

    j5: { set: 'gazino', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Aşağıda Rüstem bekliyor. Bileği alçıda, yüzü hâlâ morarık; hastaneden kaçıp gelmiş.'],
      ['rustem', 'Kuzum, borcumu ödemeye geldim. Ezanda ne dersen arkandayım.', 'k6_rustem_kurtar'],
      ['rustem', 'Kuzum, beni ambarda bıraktın ama ben seni bırakmayacağım. Bak, bir yol var.', 'k6_police_al'],
      ['rustem', 'Nejat’ı hırsız diye ver. Şalteri o indirdi, kimse karşı çıkmaz. Ferit’i de sonra dayım sessizce halleder. Herkes kurtulur.'],
      ['rustem', 'Ortaklığımız duruyor, değil mi? Elimi sıkmıştın.', 'k2_rustem_evet']],
      ipucu: 'Rüstem’in yolu kolay. Ama kolay yol masada birinin önlüğünü çıkarmasına mal olur.',
      choices: [
        { t: 'Elini sık: “Anlaştık. Ezanda Nejat.”', to: 'j5b', set: 'rustem_son_evet', guven: { kadir: -1 } },
        { t: '“Hayır. Ezanda doğruyu sen söyleyeceksin. Vapuru da, şişeleri de.”', to: 'j5b', set: 'rustem_tanik', guven: { kadir: +1 } },
        { t: '“Hiçbir şey söyleme Rüstem. Ne sana ne bana.”', to: 'j5b', set: 'rustem_ret2' }] },

    j5b: { set: 'gazino', mood: 'gergin', on: ['rustem', 'kadir'], lines: [
      [N, 'Rüstem gülüyor, sargılı eliyle omzuna vuruyor. “Bilirdim” diyor.', 'rustem_son_evet'],
      [N, 'Rüstem uzun süre konuşmuyor. Sonra başını sallıyor. “Söylerim. Dayımın yüzüne bakarak.”', 'rustem_tanik'],
      [N, 'Rüstem omuz silkip bir nane şekeri açıyor. Kâğıdını bu sefer yere atmıyor, cebine koyuyor.', 'rustem_ret2'],
      [N, 'Kadir Baba arka bahçeden sesleniyor. Bahçe gazinonun değil; Nejat’ın annesinin tapusunda. Ferit’in kilidi oraya vurulamamış.'],
      ['kadir', 'Gel {evlat}. Şahin de geliyor. Yirmi yıl sonra bir sofraya oturacağız.']],
      next: 'j6' },

    j6: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Akşam. Arka bahçede bir asma, altında küçük bir masa. Üstünde bir ekmek, bir tabak peynir ve bir sürahi su var.'],
      [N, 'İki reis daha oturmadan duvarın üstünden sarman bir kedi atlıyor, peynirin en büyük dilimini kapıp asmanın dibine kaçıyor. İki reis aynı anda “Hey!” diye bağırıyor.']],
      ipucu: 'Yirmi yıldır aynı şeye bağırmamış iki adam bir kediye bağırdı.',
      choices: [
        { t: 'Kedinin peşinden asmanın altına eğil.', to: 'j6k', set: 'kedi_kov' },
        { t: 'Gül, kalan peyniri iki tabağa böl.', to: 'j6k', set: 'kedi_birak' }] },

    j6k: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], soru: 'Mualla Hanım’ı söyleyecek misin?', lines: [
      [N, 'Asmanın altında kedi peyniri bırakıp sana tıslıyor. Arkandan Şahin Reis’in kısa, boğuk bir kahkahası geliyor; Kadir Baba da gülüyor. İkisi gülerken birbirine bakmıyor.', 'kedi_kov'],
      [N, 'Peyniri iki tabağa bölüyorsun. Şahin Reis “Kedi de bu bahçenin” diyor. Kadir Baba “Nejat’ın annesinindi” diyor. İkisi aynı anda susuyor, sonra oturuyor.', 'kedi_birak'],
      [N, 'Şahin Reis ekmeği bölüp yarısını Kadir Baba’ya uzatıyor. Kadir Baba alıp bir süre elinde tutuyor.', 'k7_kasa_birlikte'],
      [N, 'İki reis masanın iki ucunda oturuyor. Ekmek ortada duruyor; kimse ilk dilimi kesmiyor.', 'k7_kasa_sen'],
      ['sahin', 'Ezanda Ferit Kadir’i hilekâr diye masaya koyacak. Ben de o zaman ne diyeceğimi bilmiyorum.'],
      ['kadir', 'Yemin ettim Şahin. Babana.'],
      [N, 'Cebinde Mualla Hanım’ın tapusu ya da fotoğrafı var. Kadir Baba sana bakıyor ve bir şey istemiyor; bekliyor.']],
      ipucu: 'Söylersen kırk bir yıllık yemin bozulur ama yirmi yıllık kavga biter. Saklarsan yemin kalır, kavga da.',
      choices: [
        { t: '“Reis, Mualla Hanım yaşıyor. Ambar onun adına. Kadir Baba hileyi onun için yaptı.”', to: 'j6b', set: 'k9_mualla_soyle', adim: 'r9_masa.bahce', guven: { sahin: +2, kadir: -1 },
          buyuk: 'Mualla Hanım’ın sırrını Şahin Reis’e söyledin. Kadir Baba’nın yemini bozuldu.' },
        { t: 'Bir şey söyleme. Ekmeği kes ve iki tabağa böl.', to: 'j6b', set: 'k9_mualla_sakla', adim: 'r9_masa.bahce', guven: { kadir: +1, sahin: -1 },
          buyuk: 'Kadir Baba’nın yeminini korudun. Şahin Reis masaya bilmeden oturacak.' }] },

    j6b: { set: 'gazino_bahce', mood: 'gece', on: ['kadir', 'sahin'], lines: [
      [N, 'Şahin Reis bir an donup kalıyor. Sonra gülmeye başlıyor; gülerken gözleri doluyor.', 'k9_mualla_soyle'],
      ['sahin', 'Yirmi yıl. Bir kadın için. Babam da sen de. Ben de bunu bilmeden sana yumruk attım.', 'k9_mualla_soyle'],
      ['kadir', 'Yeminimi sen bozdun {evlat}. Ama hafifledim. Kırk bir yıl sonra ilk kez.', 'k9_mualla_soyle'],
      [N, 'İki reis ekmeklerini yiyor. Konuşmuyorlar. Şahin Reis bir kez Kadir Baba’ya bakıp bir şey soracak gibi oluyor, sonra vazgeçiyor.', 'k9_mualla_sakla'],
      ['sahin', 'Bir şey biliyorsunuz. İkiniz de. Peki. Ezanda bileceğim.', 'k9_mualla_sakla'],
      [N, 'Kalkarken Şahin Reis bahçe kapısında Kadir Baba’nın elini sıkıyor. Yirmi yıl sonra ilk kez.'],
      [N, 'Asmanın dibindeki sarman kedi peynirini bitirmiş, iki reisin bıraktığı sandalyelerin arasında uyuyor.', 'kedi_birak'],
      [N, 'Şahin Reis kapıdan çıkarken senin dizlerindeki toprağa bakıyor, gülmemeye çalışarak. “Kediyi tuttun mu bari?” diyor.', 'kedi_kov']],
      next: 'j6c' },

    j6c: { set: 'gazino_bahce', mood: 'gece', on: ['halit', 'sahin'], lines: [
      [N, 'Bahçe kapısında Komiser Halit beliriyor. Şapkasını çıkarıp iki reise ayrı ayrı selam veriyor.'],
      ['halit', 'Kahvedeki tahtayı gördüm. “Barış” diye bir sütun açmışlar. Ben de bir çentik attım. Yazdım. Hayatımda ilk bahsim.', 'bahis_baris'],
      ['halit', 'Haber vereyim: sigorta şirketi yarın öğlen ödeme yapacak. Ezandan sonra beş saat. Para çıkarsa Ferit de çıkar.'],
      ['sahin', 'Ezandan sonra bir şey kalmaz Halit. Ya o masada biter ya hiç bitmez.'],
      [N, 'Kadir Baba Komiser’e bir bardak su uzatıyor. Halit alıp içiyor; yirmi yılda ilk kez aynı masadan bir şey alıyor.'],
      [N, 'Komiser şapkasını takıp gidiyor. Kapıda dönüp sana bakıyor; yarın kapıda olup olmayacağını sana sormuş gibi.']],
      next: 'j7' },

    j7: { set: 'gazino_bahce', mood: 'gece', on: ['leyla'], tepki: [{ satir: 1, secenekler: [{ t: 'Avrupa mı?', y: 1, cevap: 'Floransa. Yine.' }, { t: '(bilete bak)', y: 0 }, { t: 'Babana kendin söyle.', y: -1, cevap: 'Söyledim. Dinlemedi. Hiç dinlemez.' }] }], lines: [
      [N, 'Leyla bahçe kapısının dışında bekliyor. Elinde bir vapur bileti var.'],
      ['leyla', 'Babam beni yarın masadan sonra öğle vapuruyla Avrupa’ya yolluyor. “Bu semtte sana yer yok” diyor.'],
      ['leyla', 'Adada senin yanında olmak isterdim. Ama bıraktın. Şimdi de bırakacak mısın?', 'k8_leyla_kal'],
      [N, 'Bileti parmaklarının arasında katlayıp açıyor.']],
      ipucu: 'Leyla bir cevap bekliyor ve bu cevap ezanda kapıya kadar seninle gelecek.',
      choices: [
        { t: '“Kal.”', to: 'j7r', set: 'kal_dedi', guven: { leyla: +1 } },
        { t: '“Git. Burası seni de yakar.”', to: 'j7r', set: 'git_dedi', guven: { leyla: -1 } },
        { t: '“Birlikte gidelim. Ezandan sonra.”', to: 'j7r', set: 'birlikte_gidelim', guven: { leyla: +1 } }] },

    j7r: { route: [['k2_nejat_ver', 'j7n'], ['', 'j7l']] },

    j7l: { set: 'gazino_bahce', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla bileti ikiye yırtıp yarısını cebine koyuyor.', 'kal_dedi'],
      [N, 'Leyla başını sallıyor, bileti çantasına koyuyor. Gözünü kaçırıyor.', 'git_dedi'],
      [N, 'Leyla bileti sana uzatıyor. “Sende dursun” diyor. “Ezandan sonra.”', 'birlikte_gidelim'],
      [N, 'Nejat bahçe kapısında belirip Leyla’ya bir hırka uzatıyor. “Gece serin” diyor. Leyla hırkayı alıp omzuna atıyor.']],
      next: 'j8' },

    j7n: { set: 'iskele', mood: 'gece', on: ['nejat'], lines: [
      [N, 'Leyla bileti ikiye yırtıp yarısını cebine koyuyor.', 'kal_dedi'],
      [N, 'Leyla başını sallıyor, bileti çantasına koyuyor. Gözünü kaçırıyor.', 'git_dedi'],
      [N, 'Leyla bileti sana uzatıyor. “Sende dursun” diyor. “Ezandan sonra.”', 'birlikte_gidelim'],
      [N, 'Gazinoya dönerken iskelenin bankında birini görüyorsun. Nejat; önlüğü hâlâ üstünde, yanında açılmamış bir şişe. Bütün gün burada oturmuş.'],
      ['nejat', 'Beni bir kere verdin. Sonra gazinomu Ferit aldı. Şimdi kimse beni aramıyor, ben de kimseyi.'],
      [N, 'Şişenin kapağı hâlâ mühürlü. Nejat elini üstünde tutuyor ama açmıyor.']],
      ipucu: 'Nejat bu gece ya bir şişeyle ya biriyle kalacak.',
      choices: [
        { t: 'Şişeyi alıp denize at. “Kalk Nejat. Yarın masada lazımsın.”', to: 'j8', set: 'nejat_kaldir' },
        { t: 'Yanına otur. Bir şey deme.', to: 'j8', set: 'nejat_otur' }] },

    j8: { set: 'gazino', mood: 'gece', on: [], lines: [
      [N, 'Şişe bir kez parlayıp suya gömülüyor. Nejat bir an sana kızacak gibi oluyor, sonra kalkıp önlüğünü düzeltiyor ve seninle yokuşu çıkıyor.', 'nejat_kaldir'],
      [N, 'Bir saat yan yana oturuyorsunuz. Nejat sonunda şişeyi bankın altına bırakıp kalkıyor. “Halam olsa bunu açmazdı” diyor.', 'nejat_otur'],
      [N, 'Gece yarısı salona dönüyorsun. Masa yerinde, oyma sandalye başında. Ama bir şey değişmiş gibi.'],
      [N, 'Mutfakta bir ışık yanıyor. Yaşar Abi yarının bardaklarını tek tek parlatıp tepsiye diziyor.', 'yasar_kal'],
      [N, 'Mutfak karanlık. Rafta çay ocağının yeri boş; tozun içinde yuvarlak bir iz kalmış.', 'yasar_tasi']],
      ipucu: 'Ferit masayı kendi istediği gibi kurmuş. Sandalyelere, örtüye, sahnenin önüne bak.',
      oyun: { tur: 'ara', soru: 'Ferit masayı nasıl kurdu?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Oyma sandalye', t: 'Basamakların başındaki oyma sandalyenin altına bir fotoğraf iliştirilmiş: genç Mualla Hanım, sahnede. Arkasında “Cemil’e. Bir gece için.” yazıyor.' },
          { yer: 'ortu', ad: 'Sahnedeki örtü', t: 'Sahneye kurulan masanın örtüsü bir karış kaydırılmış. Tespihin konacağı yer artık tam oyma sandalyenin önünde.' },
          { yer: 'ayak', ad: 'Sahnenin önü', t: 'Sahnenin önünde Kadir Baba’nın sandalyesi sırtı kapıya dönecek şekilde çevrilmiş. Kadir Baba sırtını hiç kapıya vermez.' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdenin yanına yeni bir ayna asılmış. İçinde yorgun bir yüz görüyorsun; senin yüzün.' },
          { yer: 'mum', ad: 'Sahne ışıkları', bos: true, t: 'Sahne ışıkları yeni takılmış, hiçbiri yakılmamış.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parke cilalanmış. Ayakkabıların kayıyor.' }],
        sonucMetni: { tamam: 'Ferit masayı kendi babası için kurmuş: tespih onun önünde, Kadir Baba’nın sırtı kapıda.', eksik: 'Salonun ışıkları kendiliğinden sönüyor; Ferit zamanlayıcı taktırmış.' } },
      choices: [
        { t: 'Masayı düzelttin.', to: 'j8b', sonuc: 'tamam', adim: 'r9_masa.salon', set: 'masayi_duzeltti' },
        { t: 'Masayı olduğu gibi bıraktın.', to: 'j8b', set: 'masa_ferit' }] },

    j8b: { set: 'gazino', mood: 'gece', on: [], lines: [
      [N, 'Örtüyü bir karış geri çekip Kadir Baba’nın sandalyesini kapıya dönük yerine çeviriyorsun. Fotoğrafı cebine koyuyorsun.', 'masayi_duzeltti'],
      [N, 'Masa Ferit’in kurduğu gibi kalıyor. Karanlıkta oyma sandalyenin dümeni seçiliyor.', 'masa_ferit'],
      [N, 'Salondan çıkıp yokuşa baktığında kahvehanenin tahtası ışıkta seçiliyor. BARIŞ’ın altında on yedi çentik var; Ferit’i geçmiş.', 'bahis_baris'],
      [N, 'Kahvehanenin tahtası hâlâ kapkara. Biri ortasına küçük harflerle yazmış: “Ezanı bekleyin.”', 'bahis_sil'],
      [N, 'Kafesten bir kanat sesi geliyor. Cevdet bütün gün aç kalmış; yem kabı boş, tünekte tüyleri kabarmış.']],
      ipucu: 'Cevdet bu salonda kırk yılın tanığı. Onu aç bırakmak da bir seçim.',
      choices: [
        { t: 'Cevdet’e leblebi ve su ver.', to: 'j8c', set: 'cevdet_dost', toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Kafesin örtüsünü kapat ve çık.', to: 'j8c', set: 'kafes_ortulu' }] },

    j8c: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Cevdet leblebiyi alıp alnını parmaklarına dayıyor. Sonra karanlığa doğru bir kez “Mualla” diyor.', 'cevdet_dost'],
      [N, 'Merdivenden ağır adımlar iniyor. Kadir Baba, elinde iki bardak çay. Birini sana uzatıp barış masasının yanındaki sandalyeye, kendi sandalyesine değil, oturuyor.'],
      ['kadir', 'Kırk bir yıl önce bu salonda bir gece bitti. Yarın biri daha bitecek. Bu sefer sırtımı nereye vereceğimi sen söyle.', 'k9_mualla_soyle'],
      ['kadir', 'Yeminimi tuttun. Sağ ol. Yarın ne olursa olsun, sırtımı nereye vereyim, sen söyle.', 'k9_mualla_sakla']],
      ipucu: 'Kadir Baba ilk kez yerini sana soruyor.',
      choices: [
        { t: '“Kapıya bak Baba. Yarın kim girerse ilk sen gör.”', to: 'j8d', set: 'kadir_kapiya' },
        { t: '“Sırtını bana ver. Yarın önce ben konuşurum.”', to: 'j8d', set: 'kadir_arkada' }] },

    j8d: { set: 'gazino', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba başını sallayıp çayını bitiriyor. Sonra üst kata çıkmıyor; merdivenin dibindeki karanlıkta, kapıyı gören basamağa oturuyor.', 'kadir_kapiya'],
      [N, 'Kadir Baba bir süre sana bakıyor. “Sen konuş” diyor. “Ben dinlerim. Kırk bir yıl konuştum, dinlemedim.” Çay bardağını masaya bırakıp üst kata çıkıyor.', 'kadir_arkada']],
      next: 'j9' },

    j9: { set: 'gazino', mood: 'gece', on: ['ferit', 'saniye?k8_saniye_tuzak'], son: true, lines: [
      [N, 'Sabaha karşı dört. Kapı açılıyor ve Ferit içeri giriyor. Yalnız; elinde bir şemsiye.'],
      [N, 'Ferit doğruca vestiyere yürüyor. Kürkün askısına uzanıyor; Saniye Hanım tezgâhın arkasından ayağa kalkıyor ve ikisi kırk yıl sonra yüz yüze geliyor.', 'k8_saniye_tuzak'],
      ['saniye', 'Astarda bir şey yok çocuk. Ben buradayım.', 'k8_saniye_tuzak'],
      [N, 'Ferit oyma sandalyenin önüne bir iskambil kâğıdı koyuyor. Kenarları yanık, köşesi çentikli bir maça kızı.', 'k6_kart_ferit'],
      [N, 'Ferit oyma sandalyenin önüne bir maça kızı koyuyor. Senin vapurda çentik attığın kâğıt; kenarları yanmamış.', 'k6_kart_blof'],
      [N, 'Ferit oyma sandalyenin önüne bir kupa ikilisi koyuyor. Yirmi yıl önce Kadir Baba’nın yüzüne fırlatılan kâğıdın eşi.', 'k6_kart_sakla'],
      ['ferit', 'Ezanda bu masada bir hırsız, bir hilekâr ve bir ev sahibi olacak.'],
      [N, 'Merdivenin dibindeki karanlıktan iki cevizin birbirine sürtünme sesi geliyor. Ferit başını çeviriyor, kimseyi göremiyor. Bir an elindeki şemsiyeyi sıkıyor.', 'kadir_kapiya'],
      [N, 'Ferit sahnenin üstüne bakıyor. Tabelanın bezi yerde, altından eski harfler görünüyor: Yakamoz. Bir an duruyor, sonra bir şey demiyor.', 'tabela_indi'],
      [N, 'Ferit pikabın kapağını açıyor. Plak yok. Bir an kıpırdamadan duruyor, sonra kapağı yavaşça kapatıyor.', 'plak_al'],
      [N, 'Ferit pikabın kapağını açıp kaba bakıyor: “Mavi Körfez.” Gülümsüyor. İçindekinin bir oyun havası olduğunu yalnızca sen biliyorsun.', 'plak_degis'],
      [N, 'Ferit pikabın kapağını açıp iğneyi plağın başına getiriyor. “Ezan bitince” diyor kendi kendine.', 'plak_kal'],
      [N, 'Mutfaktan çay ocağının sesi geliyor. Ferit dönüp bakıyor; Yaşar Abi tepsiyle kapıda duruyor. “Çay, Ferit Bey?” Ferit bir an ne diyeceğini bilemiyor.', 'yasar_kal'],
      [N, 'Ferit gülümseyip kapıdan çıkıyor. Denizde, adaların tarafından, küçük bir motorun feneri yaklaşıyor.', 'masaya_davet']],
      gelecek: 'Ezana bir saat var. Herkes masaya geliyor ve tespih son kez ortaya konacak.' }
  }
};
