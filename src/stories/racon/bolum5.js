import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 5: "Kırk Bir Yıl Önce"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: üst kat, gece yarısı (Kadir Baba kırk bir yıl önceki kâğıt oyununu anlatmaya başlar, yarıda keser; Rüstem'i
//   aramak) -> arka sokak, sabah (nane şekeri kâğıtlarının izi, Körfez Vapurları bileti) -> vestiyer (Saniye'nin defterinde
//   yırtık sayfa, şeker kâğıdı) -> mahzen (Nejat: senetler Mavi Körfez'e devredilmiş; sandıkta sigorta etiketi) ->
//   üst kat (Tahsin envanter tutmaya gelir; "kâtip her belgenin suretini saklar") -> salon (Şahin Reis kızını almaya gelir)
//   -> boş sahne, akşam (Mualla Hanım'ın plağının arka yüzü: "Mavi Körfez"; Leyla'yla dans) -> arka sokak, gece
//   (Rüstem'in pusulası: "halaya sor") -> vestiyer, karanlık (Saniye telefonda: "Yeter. Kırk bir yıl yetti.").
// Bölüm sonu (son: true): Saniye karanlıkta Mualla'nın kürküne sarılmış, telefonda biriyle konuşuyor; seni görüyor.
//   Kapının altından Ferit'in davetiyesi kayıyor: yarın akşam Beyaz Körfez'de yemek.
//
// Mekânlar: gazino_ust, sokak, gazino, mahzen. YENİ MEKÂN YOK. YENİ KARAKTER YOK.
// Önceki bölümlerden okunan bayraklar: kadire_ferit / kadire_tahsin / kadire_sus, tespih_vestiyerde / tespih_sahinde /
//   tespih_boynunda, rustem_yalniz / rustem_seker / rustem_teslim, saniye_sabah / saniye_mualla / saniye_anahtar,
//   saniye_nazik / saniye_dert / saniye_para, nejat_guven / nejat_suclu / nejat_sus, ferit_kayik / ferit_ret / ferit_leyla,
//   ferit_kiskanc, leyla_yarisi / leyla_ferit / ceket_leylada, leylayi_tuttu, kova_zinciri, leyla_sarki, cevdet_dost,
//   tahsin_oyun, makas_acik; delil: vestiyer_defteri.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   arama_sahin / arama_sessiz / arama_leyla      Rüstem'i kiminle aradın
//   bilet_kadir / bilet_cepte / bilet_iskele      Körfez bileti
//   seker_alindi / defter_sayfasi / kurk_soruldu  vestiyer (seker_alindi: seker_kagidi; defter_sayfasi: vestiyer_defteri ikinci şans)
//   senet_alindi / nejat_casus / nejat_rahat      mahzen (senet_alindi: senet_devri)
//   tahsin_suret / tahsin_tehdit / tahsin_dost    üst katta Tahsin
//   sahine_kafa / sahine_soz / sahine_teslim      Şahin Reis Leyla'yı almaya gelince
//   dans / sarki_soyledi / kapiyi_izledi          boş sahne
//   pusula_kadir / pusula_leyla / pusula_sakli    Rüstem'in pusulası
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

export const bolum5 = {
  start: 'f1',
  nodes: {
    // ---------- Üst kat: Kadir Baba'nın hikâyesi ----------
    f1: { set: 'gazino_ust', bolum: 'Bölüm 5 · Kırk Bir Yıl Önce', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Rüstem kayıp. Çuhanın üstünde köşesi çentikli bir maça kızı. Kadir Baba da az önce “Bunu ben işaretledim” dedi.'],
      [N, 'Şimdi anlatacak. Ama tam ortasında susacak, ve susması anlattığından ağır gelecek.'],
      [N, 'Açık pencereden soğuk giriyor. Kadir Baba pencereyi kapatmıyor; Rüstem’in çıktığı yolu açık tutmak ister gibi.'],
      [N, 'Maça kızının karşısına oturuyor. Kâğıda elini uzatmıyor.'],
      ['kadir', 'Otuz yaşındaydım. Hamaldım. İskelede çuval taşırdım, akşam buraya gelir arka masada bir çay içerdim. Mualla’yı dinlemek için. Bütün iskele onu dinlemeye gelirdi.'],
      ['kadir', 'Hüsnü zengindi, ön masada otururdu. Bir gece bana çay ısmarladı. Neden dedim. Aynı şarkıda ağlıyoruz dedi. O geceden sonra ikimiz aynı şarkıda ağlayan iki adam olduk. Biri zengin, biri hamal.'],
      [N, 'Bunu anlatırken gülümsüyor. On iki yılda onu böyle gülerken bir kere görmüştün: iskelede, okuma bildiğini söylediğin sabah.'],
      ['kadir', 'Mualla’nın bir sözleşmesi vardı. Borcu vardı. İkisi de bir adamın elindeydi. Ambar o adamındı. İskele de. O adamın adını bu salonda kimse yüksek sesle söylemezdi.'],
      [N, 'Avucundaki tek cevizi masada yuvarlıyor. Ceviz maça kızının kenarına çarpıp duruyor.'],
      ['kadir', 'Kara Cemil. O kuş dün onu tanıdı. Kırk bir yıldır bir kuşun hafızası benimkinden temiz kalmış.', 'kadire_ferit'],
      ['kadir', 'Bu masada o adamla oynadık. Hüsnü, ben ve o. Hüsnü tespihini ortaya koydu. Bende bir şey yoktu. Ben de elimi koydum.'],
      ['kadir', 'Ve bu kâğıdı ben işaretledim. Tırnağımla. Kimse görmeden. Maça kızı kimdeyse o kazanacaktı. Bende olacaktı.'],
      [N, 'Sesi düz, ama sağ başparmağı kırk bir yıl sonra hâlâ işaret parmağının tırnağına sürtünüyor.'],
      ['kadir', 'Neden işaretledim diye soracaksın. Sorma. Onu ben söylemem. Söylemesi gereken biri var. Kırk bir yıldır söylemedi. Ben de söylemedim.'],
      [N, 'Kalkıp pencereye gidiyor. Aşağıda arka sokak, yağmur borusu, ıslak taşlar. Bir yerde bir köpek havlıyor.'],
      ['kadir', 'Rüstem’i bul. Kendi mi gitti, aldılar mı, bilmiyorum. İkisi de kötü ama birinden geri dönülür. Şahin yedi günü sayıyor. Yeğenim kaybolduysa ilk bana bakar.'],
      [N, 'Paltosunu giymiş, şapkası elinde, sana bakıyor. Rüstem’i kiminle arayacaksın?']],
      ipucu: 'Bir kaybı herkese duyurmak onu hem aratır hem büyütür. Sessizce aramak onu küçük tutar ama yalnız bırakır. Yanına aldığın kişi, bu arayışın kime ait olacağını belirler.',
      choices: [
        { t: '“Şahin Reis’e haber verelim. Racon bunu ister. Saklarsak bozarız.”', to: 'f1r', set: 'arama_sahin', guven: { sahin: +1, kadir: -1 } },
        { t: '“Kimseye söylemeyelim Baba. Ben ve Hilmi. Sabaha kadar.”', to: 'f1r', set: 'arama_sessiz', guven: { kadir: +1 } },
        { t: '“Leyla’yı uyandırıyorum. Bu yokuşta benden iyi bakan biri varsa o.”', to: 'f1r', set: 'arama_leyla', guven: { leyla: +1 } }] },

    f1r: { set: 'gazino_ust', mood: 'gece', on: ['kadir', 'leyla?arama_leyla'], lines: [
      [N, 'Kadir Baba telefonu kaldırıp Şahin Reis’i yine ezberden arıyor. Kısa konuşuyor: “Yeğenim kayıp. Senin evinde değilse, kimsenin evinde değil.”', 'arama_sahin'],
      [N, 'Kapatınca ahizeye bakıyor. “Yirmi yıl. İki gecede iki telefon.” Şapkasını takıyor.', 'arama_sahin'],
      [N, 'Kadir Baba kapıda uyuyan adamı ayağının ucuyla dürtüyor. Adam sıçrıyor. “Hilmi’ye söyle, arabayı arka sokağa getirsin. Farları yakmasın.”', 'arama_sessiz'],
      [N, 'Leyla’nın kapısını çalıyorsun, hemen açılıyor. Uyumamış. Elinde kitap, seni görünce kapatıyor.', 'arama_leyla'],
      ['leyla', 'Rüstem mi? Pencereden mi? Bekle, ayakkabılarımı giyeyim. Bu sefer elimde taşımayacağım.', 'arama_leyla'],
      [N, 'Kadir Baba Leyla’ya, sonra sana bakıyor. Bir şey demiyor ama gözünün kenarında bir şey gülüyor.', 'arama_leyla'],
      [N, 'Merdiven penceresinden bakıyorsun: kapıdaki iki adam sırt sırta, biri öbürüne sigara uzatıyor. Kimin adamı kime uzatıyor, seçemiyorsun. Belki artık fark etmiyor.'],
      [N, 'Maça kızı aklından çıkmıyor. Kırk bir yıl, bir tırnak, bir kadın. Ve onu söylemesi gereken biri. Kim?']],
      next: 'f2' },

    // ---------- Arka sokak: iz ----------
    f2: { set: 'sokak', mood: 'yagmur', on: ['leyla?arama_leyla'], lines: [
      [N, 'Arka sokakta ince, sinsi bir yağmur başlamış. Taşlar parlıyor.'],
      [N, 'Yağmur borusunun dibinde çamurda bir ayakkabı izi, pervazdakinin eşi. Burnu iskeleye dönük.'],
      [N, 'Leyla fenerle yere bakıp eğiliyor. Parmaklarında ıslak, buruşuk, yeşil bir kâğıt: nane şekeri kâğıdı.', 'arama_leyla'],
      [N, 'Hilmi arabayı farları sönük bekletiyor. Fener ışığında yerde yeşil bir kâğıt parlıyor: nane şekeri kâğıdı.', 'arama_sessiz'],
      [N, 'Şahin Reis’in iki adamı sokağın iki ucunu tutmuş. Biri sana yerden aldığı yeşil kâğıdı gösteriyor: nane şekeri.', 'arama_sahin'],
      [N, 'On adım aşağıda bir eşikte bir tane daha. Çeşmenin taşında bir tane daha, özenle konmuş gibi. Kâğıtlar yokuştan iniyor.'],
      [N, 'Fırının kepengi yarı açık. Hamur yoğuran çırak siz sormadan söylüyor: “Gece biri koştu buradan. Ayakkabısının biri bağsızdı. Islık çalıyordu.”'],
      [N, 'Islık. Rüstem korkunca ıslık çalar. Hep aynı şarkı, hep yanlış.'],
      [N, 'Küçükken saklambaçta da böyleydi. Kaybetmek istemezdi ama bulunmak isterdi. Arkasında şeker kâğıtları bırakırdı.'],
      [N, 'Dün kilitli odada onunla nane şekeri paylaşmıştın. Şimdi aynı kâğıtlar tam olarak sana yol gösteriyor.', 'rustem_seker'],
      [N, 'Dün sana kasayı anlatmıştı. Şimdi kâğıtları yalnızca senin anlayacağın dilde bırakmış.', 'rustem_yalniz'],
      [N, 'Onu teslime razı olmuştun. Belki bu yüzden kaçtı. Ama yine de iz bırakmış. Kime?', 'rustem_teslim'],
      [N, 'Son kâğıt iskelenin merdiveninin başında. Sonrası deniz.'],
      [N, 'Demir korkuluğa ıslak, katlı bir karton sıkıştırılmış. Bir vapur bileti: KÖRFEZ VAPURLARI. Bugün, saat 03.10, kalkış Eski Ambar İskelesi.'],
      [N, 'Eski Ambar İskelesi. O iskeleye tarifede hiçbir vapur uğramaz. Ama biri bilet kesmiş.'],
      [N, 'Arkasına kurşun kalemle aceleyle eğri bir dümen çizilmiş. Rüstem zaten resim yapamazdı.'],
      [N, 'Yağmur biletin mürekkebini akıtıyor. Ne yapıyorsun?']],
      ipucu: 'Bu bilet ya bir kanıt ya bir yem. Kimin eline geçtiği, onu kimin okuyacağını; kimin okuduğu da Rüstem’in kime ait olacağını belirler.',
      choices: [
        { t: 'Bileti Kadir Baba’ya götür: “Yeğenin bir vapura binmiş.”', to: 'f2r', set: 'bilet_kadir', guven: { kadir: +1 } },
        { t: 'Bileti kuru bir mendile sar, iç cebine koy; kimseye gösterme', to: 'f2r', set: 'bilet_cepte', guven: { kadir: -1, leyla: +1 } },
        { t: 'İskeleye in; sabah ilk vapurun gişecisine bileti göster', to: 'f2r', set: 'bilet_iskele', guven: { sahin: +1 } }] },

    f2r: { set: 'sokak', mood: 'yagmur', on: ['kadir?bilet_kadir', 'leyla?arama_leyla'], lines: [
      [N, 'Kadir Baba bileti arabanın tavan lambasının altında okuyor. Katlayıp cüzdanına, maça kızının yanına koyuyor. “Körfez” diyor sadece. Arabanın içi soğuyor.', 'bilet_kadir'],
      ['kadir', 'Kendi bindiyse bir sebebi var. Bindirdilerse bir bedeli var. İkisini de ben öderim.', 'bilet_kadir'],
      [N, 'Bileti mendile sarıp iç cebine koyuyorsun. Sözleşmenin, cevizin yanına. Cebin arşive döndü; yakında numara vermen lazım.', 'bilet_cepte'],
      [N, 'Leyla gördü, bir şey demedi. Ama yokuşta elini bir an senin cebinin üstüne koydu.', 'bilet_cepte'],
      [N, 'Sabah altıda gişe açılıyor. Yaşlı gişeci bileti görünce yüzü değişiyor: “Bu bizim değil. Beyaz Körfez’in. Özel sefer. Bunları ben kesmem; kaptan keser.”', 'bilet_iskele'],
      ['nejat', 'Bana bakma evladım, ben bir şey bilmem. Ama Beyaz Körfez gece gelir gece gider. Çarkçısı bizim mahalleden. Adı Yusuf.', 'bilet_iskele'],
      [N, 'Gişenin yanında simidini alan Nejat bilete bakıp gözünü kaçırıyor, gişeciyi dirseğiyle dürtüyor.', 'bilet_iskele'],
      [N, 'Yağmur diniyor, tabela sönüyor, gün ağarıyor. Yedi günün ikincisi başladı.'],
      [N, 'Yedi günün ikincisi. Rüstem kayıp, kâğıtlar kayıp, ve elinde bir vapur bileti var.']],
      next: 'f3' },

    // ---------- Vestiyer: Saniye ----------
    f3: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Saat dokuzda Saniye Hanım vestiyeri açıyor. Tam dokuz. Bir şeyin saat gibi olması bugünlerde insanı rahatlatıyor.'],
      [N, 'On bir numarada lacivert mendil asılı. Saniye Hanım geçerken parmağının ucuyla dokunuyor; mezar taşına dokunur gibi.', 'tespih_vestiyerde'],
      [N, 'Eğilince boynundaki tespih tezgâha değiyor. Saniye Hanım: “Ağır mı? Kehribar hafiftir. Ağır olan taşıyanın aklındakidir.”', 'tespih_boynunda'],
      [N, 'On bir numara boş. Saniye Hanım yine de her sabahki gibi askıya bakıyor.', 'tespih_sahinde'],
      [N, 'Tezgâhta fincan, yanında kâğıdına sarılı şeker. Bu sefer ışık iyi: kâğıdın köşesinde mavi bir dümen ve etrafında küçük harfler.'],
      [N, 'Dün Ferit kahvesinin şekerini kâğıdıyla cebine koymuştu. Aynı kâğıt şimdi Saniye Hanım’ın tezgâhında.', 'ferit_kayik'],
      [N, 'Dün Ferit kahvesinin şekerini kâğıdıyla cebine atmıştı. Bu şekerin kâğıdı da hiç açılmamış.', '!ferit_kayik'],
      [N, 'Cevdet gagasıyla bir leblebi kabuğunu çevirip duruyor. Saniye Hanım’la Cevdet bu binanın iki saati.'],
      [N, 'Saniye Hanım defterini dünün sayfasında açıyor. Sonraki sayfa yok. Dikiş yerinde kırpıntılar; biri onu cetvelle, dikkatle koparmış.'],
      ['saniye', 'Çay döktüm dedim ya. O sayfa yırtıldı. Kırk bir yıldır bir sayfa yırtmadım. Dün yırttım. Kendi elimle.', 'saniye_anahtar'],
      ['saniye', 'Vapurları yazmam dedim. Yazmadım. Ama dün gece kapıdan biri girdi. Onu yazmam gerekirdi. Yazmadım. Defterimin namusu bir sayfa eksildi.', 'saniye_sabah'],
      ['saniye', 'Mualla Hanım’ı sordun dün. Gece rüyama girdi. Kürkünü istedi. Ben de dolabı açtım, kürkü havalandırdım. Bahar değil, biliyorum. Ama istedi.', 'saniye_mualla'],
      [N, 'İki gece önce Saniye Hanım’a para uzatmıştın. Bakışında hâlâ o soğukluk var. “Yine mi para evladım?” Gülümsemesi kırık.', 'saniye_para'],
      [N, 'İki gece önce Mualla Hanım’ın kürkünü sormuştun. Saniye Hanım bugün çayı sen istemeden koyuyor.', 'saniye_nazik'],
      [N, 'Defterini kapatıp elinin altında tutuyor, gözü kapıda. Bir kapının açılmasını bekliyor gibi. Ya da hiç açılmamasını.'],
      [N, 'Şeker tezgâhta, defter elinin altında, dolapta beyaz kürk. Neye uzanıyorsun?'],
      [N, 'Bir dakika, toparla: şeker Ferit’in vapurlarından, defterden bir sayfa koparılmış, kürk her bahar havalandırılıyor. Bu kadın bir şey saklıyor ama kimden, kimin için?']],
      ipucu: 'Kırk bir yıllık bir vestiyerde her şeyin bir askısı var. Senin uzandığın şey, Saniye Hanım’ın hangi askısını boşaltacağını belirler.',
      choices: [
        { t: 'Şekeri kâğıdıyla al: “Bunu hiç kullanmıyorsunuz. Kimin şekeri bu?”', to: 'f3r', set: 'seker_alindi', delil: 'seker_kagidi', guven: { kadir: +1 } },
        { t: '“Defterinizi açın Saniye Hanım. Barış gecesinin sayfasını göreyim.”', to: 'f3r', set: 'defter_sayfasi', delil: 'vestiyer_defteri', guven: { sahin: +1 }, if: '!delil_vestiyer_defteri' },
        { t: '“Kürkü giyen son kişi kimdi Saniye Hanım? Mualla Hanım’dan sonra?”', to: 'f3r', set: 'kurk_soruldu', guven: { leyla: +1 } }] },

    f3r: { set: 'gazino', on: ['saniye'], lines: [
      [N, 'Şekeri alıyorsun. Saniye Hanım’ın eli havada kalıyor, uzanmıyor. Kâğıtta mavi bir dümen, altında: KÖRFEZ VAPURLARI.', 'seker_alindi'],
      ['saniye', 'Vapurda verirler. Birine bir şey verirler, o da sana verir. Kırk bir yıldır kimin şekerini kimin cebine koyduğunu kim sorar evladım?', 'seker_alindi'],
      [N, 'Gözünü kaçırmıyor ama elleri defterin zaten düz kapağını düzeltmeye başlıyor.', 'seker_alindi'],
      [N, 'Saniye Hanım defteri yeniden açıyor. Barış gecesinin sayfası yerinde: “14. Kadir Bey’in sağ kolunun ceketi. 00.20: yeğeni Rüstem Bey aldı. 00.25: geri astı. Yakasını içe kıvırmış.”', 'defter_sayfasi'],
      ['saniye', 'O gece göstermedim. Bugün gösteriyorum. Rüstem kayıpmış. Kayıp bir adamın yerine bir sayfa konuşsun.', 'defter_sayfasi'],
      [N, 'Saniye Hanım dolaba bakıyor; kürkün yakası karanlıkta beyaz bir hilal. “Kimse. Kırk bir yıldır kimse. Bir tek...”', 'kurk_soruldu'],
      ['saniye', 'Bir tek benim ağabeyim bir kere omzuna almıştı. O gece. Mualla Hanım gittikten sonra. Kürkü askıdan aldı, omzuna koydu, sonra yere attı. Ben aldım, geri astım. Ağabeyimi bir daha görmedim.', 'kurk_soruldu'],
      [N, 'Ağabeyim. Bunu söyler söylemez dudaklarını kapatıyor. Bu tezgâhta kırk bir yıldır hiç söylenmemiş bir kelime.', 'kurk_soruldu'],
      [N, 'Saniye Hanım fincanını tabağa ters kapatıyor. Fal için değil, kapı kapatır gibi.'],
      [N, 'Kapı zili. Saniye Hanım irkiliyor. Nejat mahzenden sesleniyor: “Evladım, aşağı gel. Bir kâğıt geldi. Okuyorum ama anlayamıyorum.”']],
      next: 'f4' },

    // ---------- Mahzen: Nejat'ın kâğıdı ----------
    f4: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Mahzende gaz yağı kasası yerinde, dokuz şişe. Taş dolu Mavi Körfez sandıkları köşede.'],
      [N, 'Şalterin üstünde artık toz yok. Barış gecesinden beri kaç el değdi, kimse bilmiyor.'],
      [N, 'Nejat bir fıçıya oturmuş, elinde mührü kırık resmî bir zarf. Kâğıdın kenarını buruşturup duruyor.'],
      ['nejat', 'Noterden. Bu sabah geldi. Diyor ki senetlerim artık Tahsin Bey’de değilmiş. Bir ay önce devredilmiş. Kime? Mavi Körfez’e.'],
      [N, 'Zarfın pulu yamuk, Nejat düzeltmeye çalışmış. Korkan adam her şeyi düzeltmeye çalışır, en çok da düzelmeyecekleri.'],
      [N, 'Kâğıdı alıyorsun. Kuru, resmî dil: alacaklı değişikliği. Eski alacaklı Tahsin, yeni alacaklı Mavi Körfez Gayrimenkul. Gazinonun rehni de onlarla gitmiş.'],
      ['nejat', 'Yani Yakamoz artık onun. O beyaz takımlının. Ben yalnızca içinde oturuyorum. Kiracı bile değilim. Misafirim.'],
      [N, 'Dün Nejat’a güvendiğini söylemiştin. Bugün bu kâğıdı ilk sana gösteriyor.', 'nejat_guven'],
      [N, 'Dün Nejat’ı sıkıştırmıştın. Kâğıdı yine sana veriyor ama elini hemen çekiyor.', 'nejat_suclu'],
      [N, 'Dün Nejat’a sus demiştin. Susmuş. Kâğıdı kimseye göstermemiş, yalnızca sana.', 'nejat_sus'],
      [N, 'Taş dolu sandıklardan birinin yanında beyaz, yeni bir etiket: bir sigorta şirketinin adı, bir numara, SİGORTALIDIR, değer hanesinde bir rakam.'],
      [N, 'Rakamı iki kere okuyorsun. Bu bir ambar dolusu taşın değeri değil abi. Bir ambar dolusu halının, ipeğin, gümüşün değeri.'],
      ['nejat', 'Taşa sigorta mı yapılır? Halam derdi ki, Nejat, insanlar en çok değersiz şeyleri sigortalatır. Değerli şeyleri saklarlar.'],
      [N, 'Nejat kâğıdı geri isteyecek gibi elini uzatıp vazgeçiyor. Eli titriyor.'],
      [N, 'Toparla: sandıklar taş dolu, ama kâğıt üstünde halı, ipek, gümüş diye sigortalanmış. Ambar yanınca sigorta bu rakamı kime ödeyecek? Sandıkların sahibine. Mavi Körfez’e. Yani Ferit’e, valla başka kime.'],
      ['nejat', 'Ne yapayım ben şimdi? Ben bir gazinocuyum. Kırk yıl masa kurdum, masa topladım. Bana kimse ne yapacağımı söylemedi. Herkes ne yapmayacağımı söyledi.']],
      ipucu: 'Bu adamın elinde artık hiçbir şey yok; bir kâğıttan başka. O kâğıdı ona ne yaptırarak geri verdiğin, Nejat’ı bir tanığa, bir gözcüye ya da yalnızca rahatlamış bir adama çevirir.',
      choices: [
        { t: 'Noter kâğıdını katlayıp cebine koy: “Bu bende kalsın Nejat. Masaya ben getireceğim.”', to: 'f4r', set: 'senet_alindi', delil: 'senet_devri', guven: { kadir: +1 } },
        { t: '“Ferit’e git. Borcunu konuşmak istediğini söyle. Gözün kulağın ol.”', to: 'f4r', set: 'nejat_casus', guven: { sahin: +1 } },
        { t: 'Kâğıdı ona geri ver, elini omzuna koy: “Bu gazino senin. Kâğıt ne derse desin.”', to: 'f4r', set: 'nejat_rahat', guven: { leyla: +1 } }] },

    f4r: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Kâğıt cebinde. Nejat fıçıda geri yaslanıyor. “Al. Bende kalsa kaybederdim. Ben her şeyi kaybederim.”', 'senet_alindi'],
      [N, 'Nejat bembeyaz oluyor, sonra yavaş yavaş renk geliyor. “Göz. Kulak. Kırk yıldır bu salonda göz kulak oldum. Bir kere de işe yarasın.”', 'nejat_casus'],
      ['nejat', 'Ama korkarsam? Korkunca terlerim. O beyaz takımlı terimi görür.', 'nejat_casus'],
      [N, '“Terle Nejat. Borçlu adam terler. Terlemezsen şüphelenir.” Nejat iki gecede ilk kez kahkaha atıyor. Terlemekte üstüne yoktur.', 'nejat_casus'],
      [N, 'Kâğıdı geri veriyorsun. Nejat önlüğünün cebine koyuyor, elini omzunda hissedince başını eğiyor.', 'nejat_rahat'],
      ['nejat', 'Benim gazinom. Kimse bunu kırk yıldır söylemedi. Halam bile. Halam derdi ki, Nejat, gazino kimsenin değildir, gazino sahnenindir.', 'nejat_rahat'],
      [N, 'Nejat sandığın kapağını avucuyla, usulca kapatıyor. “Taşlar iskelenin dibinden. Çocukken bunlarla kale yapardık.”'],
      [N, 'Etiketin numarasını aklına yazıyorsun. Bir rakam, bir şirket, bir tarih: yangından altı gün önce.'],
      [N, 'Merdivenden Kadir Baba’nın adamı: “Tahsin Bey geldi. Şahin Reis yolladı. Üst katta. Seni istiyor.”']],
      next: 'f5' },

    // ---------- Üst kat: Tahsin ----------
    f5: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin üst katta, çuhanın başında. Önünde siyah meşin defteri ve odadaki bütün eşyaların listesi.'],
      [N, 'Şahin Reis onu envanter tutsun diye yollamış: yedi gün gazinonun her şeyi sayılacak. Tahsin sayıyor; belki saymak iyi geldiği için.'],
      [N, 'Tahsin’in yelek zincirinde makas yok. O gece istendiğinden beri Şahin Reis’te.', 'makas_acik'],
      [N, 'Purosunu ısırıyor. Kalemi bir rakama başlamış, bitirmemiş.'],
      ['tahsin', 'Kâtip sayar evladım. Bir şeyi korkutan şey sayılamamasıdır. Bir bina yandı. Kaç sandık yandı? Kaç taş? Kaç kâğıt? Bilmiyorum. Kırk yılda ilk kez bir hesabı bilmiyorum.'],
      ['tahsin', 'Rüstem kaybolmuş. Duydum. Kaybolmadı. Kaybettirildi. Biri bana da bir pusula yolladı bu sabah. Bir kâğıt kayık. Ağzında tek kelime: “Sus.”'],
      [N, 'Duvardaki fotoğrafta garsonların arasında, elinde tepsi, gözü ön masada on yaşında bir çocuk. Camda Tahsin’in yansıması onun üstüne biniyor. Tahsin görmüyor, sen görüyorsun.'],
      [N, 'Tahsin cebinden peçeteden bir kayık çıkarıp çuhaya koyuyor. Ferit’in kayığıyla tıpatıp aynı katlanmış.'],
      [N, 'Senin cebindeki kayıkla da aynı. Aynı harfler, başka cümleler.', 'ferit_kayik'],
      ['tahsin', 'Zarfımı almıştın. Hâlâ sende mi? Belki bir gün o zarfın sana ne kadara mal olduğunu konuşuruz.', 'tahsin_oyun'],
      ['tahsin', 'Rüstem sana kasayı anlattı mı? Anlattı. Biliyorum. Rüstem her şeyi anlatır; anlatmadığı şeyi de yüzünden okursun.', 'rustem_yalniz'],
      [N, 'Tahsin gözlüğünü çıkarıp masaya koyuyor. Seni bulanık görüyor ama bakmaktan vazgeçmiyor.'],
      ['tahsin', 'Kâtip her belgenin bir suretini saklar. Bunu ağabeyim bile bilmez. Kâtiplerin kendi kasası vardır. Ambarın kasasından ne çıktıysa, bir sureti bir yerde duruyor. Belki. Belki yanmıştır.'],
      [N, 'Puronun ucunda dişlerinin izi derin ve yeni. Bu gece çok ısırmış.'],
      [N, 'Tahsin bir kapı aralıyor ama ardını söylemiyor. Ne yapıyorsun?']],
      ipucu: 'Korkan bir kâtip ya hesap verir ya hesap sorar ya da birine sığınır. Senin sesinin tonu, Tahsin’in hangi kapıyı sana açacağını ya da hangisini kapatacağını belirler.',
      choices: [
        { t: '“Sureti istiyorum Tahsin Bey. Yedi gün dolmadan.”', to: 'f5r', set: 'tahsin_suret', guven: { sahin: +1 } },
        { t: 'Kâğıttan kayığı ezip önüne at: “Rüstem’e bir şey olursa, ilk sizi ararım.”', to: 'f5r', set: 'tahsin_tehdit', guven: { kadir: +1, sahin: -1 } },
        { t: '“Siz de korkuyorsunuz. İkimiz de aynı adamdan. Bir çay içelim mi?”', to: 'f5r', set: 'tahsin_dost', guven: { leyla: +1 } }] },

    f5r: { set: 'gazino_ust', on: ['tahsin'], lines: [
      [N, 'Tahsin kâğıda bir yedi yazıp altını çiziyor. “Yedi gün dolmadan. Kâtibin en sevdiği şey son tarihtir. Peki. Düşüneceğim. Düşünmek bedava değil ama.”', 'tahsin_suret'],
      [N, 'Ezilmiş kayık çuhada. Tahsin: “Sen de onlara benziyorsun. İki ailenin bütün erkekleri korkunca bağırır.” Ama kalemi tutan eli titriyor.', 'tahsin_tehdit'],
      ['tahsin', 'Rüstem’e bir şey olmayacak. Olursa, ilk ben ölürüm. Bu hesabı da bil.', 'tahsin_tehdit'],
      [N, 'Tahsin kısa, kuru bir ses çıkarıyor; gülüş de olabilir. “Çay. Kırk yıldır kimse bana çay teklif etmedi. Hep ben ısmarladım.”', 'tahsin_dost'],
      [N, 'Çay geliyor. Tahsin bardağı iki eliyle tutuyor. Bir süre konuşmuyorsunuz. Sonra bardağa bakarak bir şey söylüyor.', 'tahsin_dost'],
      ['tahsin', 'Babam beni hiç sevmedi. Ağabeyimi sevdi. Ben hesabı sevdim; hesap beni sevdi. Sonra bir adam geldi, dedi ki hesap seni zengin edecek. Hesap beni bu odaya getirdi.', 'tahsin_dost'],
      [N, 'Aşağıdan kapı, ağır adımlar ve bütün binayı dolduran o kalın ses: “Leyla!”'],
      [N, 'Tahsin gözlüğünü takıp yine kâtip oluyor. “Ağabeyim. Kızını almaya geldi.”']],
      next: 'f6' },

    // ---------- Salon: Şahin Reis ----------
    f6: { set: 'gazino', on: ['sahin', 'leyla'], lines: [
      [N, 'Salonun ortasında, paltosu sırtında, arkasında iki adamla Şahin Reis. Leyla merdivenin bir basamak yukarısında; babasıyla aynı boyda durmak için.'],
      [N, 'Rüstem’in kaybolduğunu ona sen haber vermiştin. Bunu bilerek geldi.', 'arama_sahin'],
      [N, 'Rüstem’in kaybolduğunu senden değil, sokaktaki adamlarından duydu. Yüzü o yüzden daha sert.', 'arama_sessiz'],
      ['sahin', 'Bir adam kayboldu. Bir ambar yandı. Bir vapur gece geldi, gece gitti. Kızım bu binada kalmayacak.'],
      ['leyla', 'Kefilim baba. Kefil, kefil olduğu kişinin yanından ayrılmaz. Sen öğrettin.'],
      ['sahin', 'Ben sana kefaleti öğrettim. Ateşi öğretmedim. Dün sabah ateşin içine yürüyordun.'],
      [N, 'Dün Leyla’yı ateşin önünden sen çekmiştin. Şahin Reis’in kızgınlığının bir köşesinde bir borç duruyor.', 'leylayi_tuttu'],
      [N, 'Dün iki ailenin adamlarını aynı kovaya sen dizmiştin. Şahin Reis zincirin sonundaydı. Bugün sana öyle bakıyor.', 'kova_zinciri'],
      [N, 'Leyla’nın omzunda senin ceketin. Şahin Reis kızının omzunda karşı tarafın sağ kolunun ceketini görüyor. Yüzündeki bütün çizgiler derinleşiyor.', 'ceket_leylada'],
      [N, 'Dün Leyla’ya Ferit’i sormuştun. Leyla bir an sana bakıp gözünü çekiyor. Yarası taze.', 'leyla_ferit'],
      [N, 'Şahin Reis bir sandalyeyi çevirip oturuyor. Sahnenin önündeki, Mualla Hanım’a en yakın masaya.'],
      ['sahin', 'Ferit denen adam bu sabah bana geldi. Kızınızı yemeğe davet etmek istiyorum dedi. Kırk bir yıllık bir hesabı kapatmak istiyorum dedi. Hangi hesap dedim. Babanızın hesabı dedi.'],
      [N, 'Leyla basamağın kenarını tutuyor, parmak boğumları beyaz. Bağırmıyor. Ama gitmiyor da.'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor. Kararını vermiş.'],
      ['sahin', 'Leyla benimle geliyor. Sen de, Kadir’in sağ kolu, bir şey söyleyeceksen şimdi söyle. Yedi gün bitmeden bir daha kızımın yanında sesini duymayacağım.'],
      [N, 'Leyla basamakta, babası salonun ortasında. İkisi de sana bakıyor. Ne diyorsun?']],
      ipucu: 'Bir babanın karşısında kızını savunmak, ona meydan okumak ya da ona söz vermek; üçü de aynı cümleyle başlar. Ama Şahin Reis yalnızca birini affeder, biriyle pazarlık eder, birini hiç unutmaz.',
      choices: [
        { t: '“Leyla’yı götüremezsiniz Reis. Kendisi kalmak istiyor. Bu kez sözü o söyler.”', to: 'f6r', set: 'sahine_kafa', guven: { leyla: +1, sahin: -1 } },
        { t: '“Söz veriyorum Reis. Bu yedi gün kızınızın tek saçına zarar gelmeyecek.”', to: 'f6r', set: 'sahine_soz', guven: { sahin: +1 } },
        { t: 'Leyla’ya dön: “Babanla git. Yedi gün sonra masada görüşürüz.”', to: 'f6r', set: 'sahine_teslim', guven: { sahin: +1, leyla: -1 } }] },

    f6r: { set: 'gazino', on: ['sahin', 'leyla'], lines: [
      [N, 'Adamları bir adım öne çıkıyor. Şahin Reis elini kaldırıp durduruyor. Sana, sonra kızına uzun uzun bakıyor.', 'sahine_kafa'],
      ['sahin', 'Annen de böyleydi. Sözü kendi söylerdi. Peki. Kal. Ama kapıdaki adam benim adamım. Her gece kapında olacak.', 'sahine_kafa'],
      [N, 'Leyla merdivenden inmiyor. Babası kapıya yürürken arkasından “Baba” diyor. Şahin Reis kapıda duruyor, dönmüyor: “Akşam yemeğini yiyin. İkiniz de.”', 'sahine_kafa'],
      [N, 'Şahin Reis elini uzatıyor, sıkıyorsun. Kuru, sert, yaşlı bir denizcinin nasırlı avucu.', 'sahine_soz'],
      ['sahin', 'Yirmi yıl önce bu salonda bir adam bana söz verdi. Sözünü tuttu. Ben tutmadım. Sen tutarsan, iki adamın sözünü birden tutmuş olursun.', 'sahine_soz'],
      [N, 'Kim o adam diye soramıyorsun; Şahin Reis kapıda. Leyla merdivende kalıyor.', 'sahine_soz'],
      [N, 'Leyla’nın yüzünde bir şey kapanıyor, merdivenden iniyor. Yanından geçerken omzu omzuna değmiyor; özenle değmiyor. Babasının arkasından çıkıyor.', 'sahine_teslim'],
      [N, 'Kapıda duruyor, dönmüyor. “Ceketin” diyor sadece, ceketini sandalyenin arkasına asıp gidiyor.', 'sahine_teslim'],
      [N, 'Salon boşalıyor. Cevdet tek ayak üstünde, Leyla’nın gittiği kapıya bakıyor.', 'sahine_teslim'],
      [N, 'Öğleden sonra gazino sessiz. Denizin ortasında hâlâ beyaz bir nokta. Beyaz Körfez gitmiyor, dinleyici gibi bekliyor.']],
      next: 'f6b' },

    // ---------- Salon, akşamüstü: Komiser Halit ----------
    f6b: { set: 'gazino', on: ['halit', 'nejat'], lines: [
      [N, 'Akşamüstü kapı açılıyor. Fötr, kulakta kalem, koltuk altında termos: Komiser Halit.'],
      [N, 'Komiser tabureye oturup şapkasını dizine koyuyor. Nejat çay getirmeye davranıyor; Komiser termosunu gösteriyor. Kendi çayını içer.'],
      ['halit', 'İtfaiyenin ilk bulguları geldi. Resmî değil. Resmî olanı bir hafta sürer. Ama itfaiye amiri benim eski komşum. Kahvesini benim evimde içer.'],
      ['halit', 'Yangın tek yerden başlamamış. Üç yerden. Aynı anda. Kapının dibinden, sandıkların arasından, bir de arka pencerenin altından. Üç yer, üç şişe. Lambayla bir ilgisi yok.'],
      [N, 'Üç yer, üç şişe. Mahzendeki kasada da üç yuva boş. Nejat’ın tepsisinde bardak tınlıyor.'],
      [N, 'Ambardan aldığın yarı erimiş şişe aklında. Üç şişeden biri.', 'ambara_girdi'],
      [N, 'İskelede Komiser’e Ferit’in vapurunu yazdırmıştın. Defterini açıp gösteriyor: “Beyaz Körfez. Yazıldı.” Altında yeni bir satır: “Seyir defteri istendi. Henüz gelmedi.”', 'ferit_polise'],
      ['halit', 'Yirmi yıl önce de bu salonda bir tutanak yazdım. Bir masa devrildi, bir adam yaralandı, kimse şikâyetçi olmadı. Ama tutanakta bir şey yazdım ki kimse okumadı. Yerde bir iskambil kâğıdı vardı. Biri onu birinin yüzüne fırlatmıştı.'],
      [N, 'Yüzün değişmiş olmalı. Komiser kalemini alıp ucunu diliyle ıslatıyor.'],
      ['halit', 'Bir şey biliyorsun. Söylemek zorunda değilsin. Ben de sormak zorunda değilim. Ama emekliliğime bir yıl var ve ben bu semtte bir dosyayı yarım bırakmadan gitmek istemiyorum.'],
      [N, 'Cebinde maça kızı, aklında sigorta etiketinin numarası, Komiser’in kalemi kâğıtta. Ne veriyorsun?']],
      ipucu: 'Bir polise verdiğin şey bir daha senin olmaz; ama başka bir kapıyı açar. Neyi verdiğin, bu yaşlı adamın hangi dosyayı açacağını belirler.',
      choices: [
        { t: 'Sigorta etiketinin numarasını söyle: “Taşa sigorta yapılmış Komiserim. Yangından altı gün önce.”', to: 'f6c', set: 'halite_sigorta', guven: { sahin: +1 } },
        { t: 'Maça kızını tezgâha koy: “Yirmi yıl önce yere düşen kâğıt bu muydu?”', to: 'f6c', set: 'halite_kart', guven: { kadir: -1 } },
        { t: '“Bir şey bilmiyorum Komiserim. Bildiğim gün ilk size gelirim.”', to: 'f6c', set: 'halit_bekle', guven: { kadir: +1 } }] },

    f6c: { set: 'gazino', on: ['halit'], lines: [
      [N, 'Komiser numarayı her rakamı iki kere kontrol ederek yazıyor. “Sigortacılar polisten hızlı koşar, paranın kokusunu alırlar. Bakarız.”', 'halite_sigorta'],
      ['halit', 'Poliçenin bir sureti sigortacıda olur, bir sureti de alıcıda. Alıcı kimse onun yanında. Ama alıcının kapısını ben çalarsam kapı kapanır. Sen çalarsan belki aralanır.', 'halite_sigorta'],
      [N, 'Komiser kâğıda dokunmadan eğilip köşedeki çentiğe uzun uzun bakıyor. Sonra şapkasını takıyor.', 'halite_kart'],
      ['halit', 'Bu değil. O kâğıt kupa ikilisiydi. Ama aynı desteden. Aynı arka yüz, aynı yıpranmışlık. Demek ki deste hâlâ bir yerde duruyor. Kırk bir yıllık bir deste.', 'halite_kart'],
      [N, 'Kadir Baba’nın kâğıdını bir polisin önüne koydun. Bu haber yokuşun başına senden önce varacak. Hem de genelde yanlış kişiye.', 'halite_kart'],
      [N, 'Komiser başını sallıyor: “İyi. Bilmeyen adam iyi uyur. Ama sen uyumuyorsun, gözünden belli.” Termosunu alıyor.', 'halit_bekle'],
      [N, 'Kapıda Cevdet’e bakıyor. “Yirmi yıl önce de buradaydın. Tanığım sensin aslında. Bir konuşsan.”'],
      [N, 'Cevdet konuşmuyor. Komiser çıkıyor. Kapının camı önce kızıla, sonra mora dönüyor.']],
      next: 'f7' },

    // ---------- Boş sahne: plak ----------
    f7: { set: 'gazino', mood: 'gece', on: ['leyla', 'nejat'], lines: [
      [N, 'Akşam salon karanlık, tek bir sahne ışığı yanık. Nejat unutmuş ya da bilerek açık bırakmış.'],
      [N, 'Pikabın yanında Mualla Hanım’ın plak kabı. Barış gecesi karanlıkta çalan plak.'],
      [N, 'Leyla sahnenin kenarında, ayakkabıları çıkık, bacakları sarkıyor. Plağın arka yüzüne bakıyor.', '!sahine_teslim'],
      [N, 'Leyla gitti, ama sahnenin kenarı onu bekliyor gibi. Sonra kapı açılıyor, Leyla giriyor. Yokuşu yürüyerek çıkmış. “Ayakkabılarımı unuttum” diyor. Ayakkabıları ayağında.', 'sahine_teslim'],
      [N, 'Leyla plağı ışığa tutuyor. Arka etikette el yazısıyla şarkının adı. Okuyor, yüzü kıpırdamıyor.'],
      ['leyla', '“Mavi Körfez.” Bu şarkının adı Mavi Körfez’miş. Annem söylerdi. Hep ilk dörtlüğünü. Gerisini bilmezdi. Babam ona bu şarkıyı söyleme derdi; neden, söylemezdi.'],
      [N, 'Mavi Körfez. Bir şirketin adı, sahte sözleşmenin alıcısı, yangının sahibi. Ve kırk bir yıl önce bu sahnede söylenmiş bir şarkı. Ne alaka?'],
      [N, 'Barış gecesi uydurduğun dizeyi Leyla hatırlıyor; dudaklarında dolaşıyor.', 'leyla_sarki'],
      ['nejat', 'Halamın en sevdiği şarkıydı. Son gece de bunu söyledi. Son kez. Sonra herkes ayağa kalktı. Ben dokuz yaşındaydım. Sahnenin altından izledim.'],
      [N, 'Nejat plağı koyuyor. Önce hışırtı, sonra ud, sonra bir ses. Kırk bir yıllık, biraz çatlak, biraz deniz kokan bir ses.'],
      [N, 'Cevdet tüylerini kabartıp şarkıya ilk notadan, hiç şaşırmadan ıslıkla katılıyor.'],
      [N, 'Cevdet şarkının ortasında sana dönüp başını sallıyor, tempo tutar gibi.', 'cevdet_dost'],
      [N, 'Kapının camından bir gölge geçiyor. Kimse dikkat etmiyor.'],
      [N, 'Leyla sahneden inip ışığın çemberinde duruyor, bir kolunu açıyor; şarkının ritmine.'],
      [N, 'Sahne ışığı yorgunluğunu siliyor. Sahne insanı birkaç yaş genç gösterir; Mualla Hanım da bilirmiş.'],
      ['leyla', 'Annem bu şarkıda dans ederdi. Mutfakta. Babam görmesin diye. Bir kere gördü. Bir şey demedi. Mutfaktan çıktı.'],
      [N, 'Nakarat. Leyla’nın kolu havada, gözü sende. Nejat pikabın başında, sırtı size dönük; bilerek. Ne yapıyorsun?']],
      ipucu: 'Bir şarkı herkese başka bir şey hatırlatır. Senin ona ne yaptığın, Leyla’ya bu şarkıyı bundan sonra kimle hatırlayacağını söyler.',
      choices: [
        { t: 'Işık çemberine gir, Leyla’nın havada kalan elini tut', to: 'f7r', set: 'dans', guven: { leyla: +1 } },
        { t: 'Nakaratı mırıldan; kırık sesinle, Cevdet’le birlikte', to: 'f7r', set: 'sarki_soyledi', guven: { leyla: +1, kadir: -1 } },
        { t: 'Kapıya dön, karanlık sokağa bak: “Biri dinliyor Leyla.”', to: 'f7r', set: 'kapiyi_izledi', guven: { kadir: +1, leyla: -1 } }] },

    f7r: { set: 'gazino', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Elini tutuyorsun. Parmakları kendiliğinden yerleşiyor. Işığın çemberi küçük; ikinizden başkasına yer yok.', 'dans'],
      [N, 'Dans etmeyi bilmiyorsun, Leyla biliyor. Adımları o atıyor: bir, iki, bir, iki. Nejat burnunu çekiyor ama dönmüyor.', 'dans'],
      ['leyla', 'Ayağıma bastın. İki kere. Annem de babamın ayağına basardı. Babam hiç söylemezdi.', 'dans'],
      [N, 'Nakaratı mırıldanıyorsun. Sesin berbat, biliyorsun. Leyla gülmeye başlıyor, sonra katılıyor. Cevdet ikinizden yüksek söylüyor. Üçlü koro, biri tüylü.', 'sarki_soyledi'],
      ['leyla', 'Sözler yanlış. Hepsi. Ama melodiyi tutturdun. Annem de sözleri hep yanlış söylerdi.', 'sarki_soyledi'],
      [N, 'Kapıya dönüyorsun. Leyla’nın kolu yavaşça iniyor. Sokakta bir sigaranın ucu, bir gölge. Gölge hızla köşeyi dönüyor.', 'kapiyi_izledi'],
      ['leyla', 'Haklısın. Hep biri dinliyor. Bu şehirde iki kişi bir şarkıda bile yalnız kalamıyor.', 'kapiyi_izledi'],
      [N, 'Son dizede Mualla Hanım’ın sesi kırılıyor. Plakta çizik mi, sesin kendisi mi? Leyla başını o kırık sese çeviriyor.'],
      ['leyla', 'Burada ağlamış. Duyuyor musun? Son dizede. Kimse duymamış bunu. Kırk bir yıl.'],
      [N, 'Plak bitiyor, iğne son çizgide dönüyor. Hışırtı. Kimse kaldırmıyor.'],
      [N, 'Sonra kapı hızlı hızlı üç kere vuruluyor. Nejat açıyor, kimse yok. Eşikte katlanmış, ıslak bir kâğıt.']],
      next: 'f8' },

    // ---------- Arka sokak: pusula ----------
    f8: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Açıyorsun: defterden koparılmış kareli bir sayfa. Eğri, aceleci harfler. Rüstem’in yazısı.'],
      [N, 'Sokağa çıkıyorsun. Kapıyı vuran gitmiş. Yokuşta büyük ayakkabılı bir çocuk koşuyor; birinin yolladığı bir çocuk.'],
      [N, 'Sokak lambasının altında okuyorsun: “Kuzum. Beni arama. İyiyim. Şimdilik. Kasadan çıkan kâğıtlar Tahsin’de değil artık. Tahsin birine emanet etti. Halaya sor. Hala her şeyi bilir. Nane şekerlerini topla, yere çöp atmak ayıp. R.”'],
      [N, 'Halaya sor. Kimin halası? Rüstem’in halası yok. Nejat’ın halası Mualla Hanım ise kırk bir yıldır yok.'],
      [N, 'Kareli sayfa, kurşun kalem, cetvelle dikkatle koparılmış bir kenar. Tanıdık geliyor.'],
      [N, 'Bu sabah Saniye Hanım’ın defterinde cetvelle koparılmış bir sayfanın izini görmüştün.', 'saniye_anahtar'],
      [N, 'Dün Rüstem kasayı anlatmıştı: Tahsin kâğıtları saklamış. Şimdi onları da elinden çıkarmış. Bir kâtip kâğıdı kime emanet eder?', 'rustem_yalniz'],
      [N, 'Kulağında Ferit’in sesi: babamın da böyle bir sağ kolu olsaydı. Ferit’in babası, kırk bir yıl ve bir hala.', 'ferit_ret'],
      [N, 'Leyla omzunun üstünden okuyor. “Hala. Bu şehirde herkesin bir halası var. Ama herkesin halası her şeyi bilmez.”'],
      [N, 'Kâğıdın kenarında bir leke. Kâğıt ıslanıp kurumuş, yine ıslanmış. Bir gemide yazılmış gibi.'],
      [N, 'İmzanın yanında yine o eğri dümen, biletteki gibi. Rüstem bir şeyi iki kere çizdiyse ona bakmanı istiyordur.'],
      ['leyla', 'Bunu kime göstereceksin? Kadir Baba’ya gösterirsen yeğeninin hâlâ yaşadığını bilir. Ama başkası da bilir. Kimseye göstermezsen, bu kâğıt yalnızca ikimizin olur.'],
      [N, 'Yokuşun başında bir araba farlarını yakmadan duruyor. Kâğıt elinde. Ne yapıyorsun?']],
      ipucu: 'Bir pusula yalnızca okunmaz; kime gösterildiğiyle bir mektuba ya da bir tuzağa dönüşür. Kimin bildiği, Rüstem’i kimin arayacağını ve kimin bekleyeceğini belirler.',
      choices: [
        { t: 'Kadir Baba’ya yolla: “Yeğenin yaşıyor Baba. Sabret.”', to: 'f8r', set: 'pusula_kadir', guven: { kadir: +1 } },
        { t: 'Pusulayı Leyla’nın avucuna kapat: “Senin elin benimkinden temiz. Sende dursun.”', to: 'f8r', set: 'pusula_leyla', guven: { leyla: +1 } },
        { t: 'Pusulayı katla, ayakkabının içine, tabanın altına koy', to: 'f8r', set: 'pusula_sakli', guven: { sahin: +1 } }] },

    f8r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Pusulayı Hilmi’ye veriyorsun. Yarım saat sonra eli boş dönüyor: “Baba okudu. Bir şey demedi. Pencereye döndü.”', 'pusula_kadir'],
      [N, 'Pusulayı Leyla’nın avucuna koyuyorsun. Avucunu kapatıp bir an göğsüne bastırıyor, sonra sözleşmenin durduğu iç cebine koyuyor.', 'pusula_leyla'],
      ['leyla', 'İki gecedir cebime koyduğum her kâğıt bir ateş. Bu da öyle. Ama bunu ben taşırım.', 'pusula_leyla'],
      [N, 'Ayakkabını çıkarıp pusulayı tabanın altına koyuyorsun. Leyla kahkahasını bastırıyor: “Ayakkabı boyacısı. Her şeyi ayakkabıda saklar.”', 'pusula_sakli'],
      [N, 'Rüzgâr dönüyor, yangın yerinin ıslak kül kokusu geliyor. Leyla burnunu kırıştırıyor: “Bu koku bir hafta çıkmaz.”'],
      [N, 'Yokuştaki araba farlarını yakıp gidiyor. Kimin olduğunu göremiyorsun. İçeri giriyorsunuz.'],
      [N, 'Nejat ışıkları tek tek söndürüyor. Avizeyi en sona bırakıyor, bir an bakıyor, bir daha göremeyecekmiş gibi.'],
      [N, 'Gece yarısı Leyla odasına çıkıyor. Kapıda dönüp bir şey diyecek oluyor, vazgeçiyor. “İyi geceler.” İki kelime ama yirmi yılın selamından uzun.']],
      next: 'f9' },

    // ---------- Vestiyer, karanlık: bölüm sonu ----------
    f9: { set: 'gazino', mood: 'gece', on: ['saniye'], son: true, lines: [
      [N, 'Uyuyamıyorsun, salona iniyorsun. Avizenin altında yalnızca ay ışığı.'],
      [N, 'Vestiyerden alçak, kırık bir ses. Tezgâhın altındaki eski, siyah telefon. Herkesin bozuk sandığı telefon.'],
      [N, 'Parmak uçlarına basarak yaklaşıyorsun. Tezgâhın arkasında bir beyazlık: Saniye Hanım, omzunda Mualla Hanım’ın kürkü.'],
      [N, 'Kürk ona büyük, yakası çenesinde. Ahizeyi iki eliyle kulağına bastırıyor.'],
      [N, 'Telefonun bantlı kablosu tezgâhın altında kıvrılıyor. Nejat bile bozuk sanıyordu.'],
      [N, 'Kürkün astarı bir yerinden kabarık. Saniye Hanım’ın sol eli hep orada, bir şeyi saklar gibi.'],
      ['saniye', 'Yeter. Duyuyor musun beni? Yeter artık. Kırk bir yıl yetti. O çocuğu bırak. O çocuk bir şey bilmiyor.'],
      [N, 'Öbür uçtaki sesin kelimelerini seçemiyorsun, yalnızca tonunu: sakin, nazik, sabırlı. Bir çocuğa bir şeyi ikinci kez anlatan ses.'],
      ['saniye', 'Babanın hesabı benim hesabım değil. Hiç olmadı. Ben bu kapıda bir askıyı karıştırmadım. Sen benim defterimi karıştırdın.'],
      [N, 'Tespih on bir numarada asılı. Saniye Hanım konuşurken eli mendile dokunup çekiliyor.', 'tespih_vestiyerde'],
      [N, 'Saniye Hanım’ın gözü boynundaki tespihe gidiyor. Seni görmüş mü? Görmemiş.', 'tespih_boynunda'],
      [N, 'Cebindeki şeker kâğıdı hışırdıyor. Mavi dümen, Körfez Vapurları.', 'seker_alindi'],
      [N, 'Saniye Hanım başını sallıyor, sonra neredeyse kendine: “Annen de böyle konuşurdu. Sabırla. Sabırla insanı boğardı.”'],
      [N, 'Bir adım daha atıyorsun, tahta gıcırdıyor. Saniye Hanım başını kaldırıyor. Gözlüğü yok, seni bulanık görüyor. Ama görüyor.'],
      [N, 'Öbür uçtaki ses hâlâ konuşurken ahizeyi yavaşça yerine koyuyor: klik.'],
      ['saniye', 'Uyumadın mı evladım?'],
      [N, 'Sesi sabahki gibi. Ama kürk omzunda, gözleri ıslak.'],
      [N, 'Tam o anda kapının altından bir zarf kayıyor. Krem rengi, kalın, mühürlü. Mumun üstünde bir dümen.'],
      [N, 'Kapıyı açıyorsun, sokak boş. İskelede uzaklaşan bir motor, denizin ortasında ay ışığında beyaz bir vapurun karaltısı.'],
      [N, 'Zarfı açıyorsun ve içinden bir davetiye çıkıyor: “Yarın akşam sekizde, Beyaz Körfez’de. Kehribar gecesini babamın tarafından dinlemek isterseniz. Leyla Hanım da davetlidir. F.”'],
      [N, 'Saniye Hanım davetiyeye bakıp kürkün yakasını çenesinin altında sıkıyor. Kırk bir yıldır kimse ona soru sormaya cesaret edemedi. Sen edecek misin?']],
      gelecek: 'Gelecek bölümde: Beyaz Körfez’de bir akşam yemeği. Ferit kırk bir yıl önceki kâğıt oyununu babasının tarafından anlatıyor, Leyla’nın sandalyesini çekiyor ve sana bir kâğıt uzatıyor. Kadir Baba ise o masaya gitmeni istemiyor.' }
  }
};
